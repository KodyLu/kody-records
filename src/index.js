// Kody Records on Cloudflare Workers.
// Pages come from /public. Everything the owner adds, photo files included, lives in one SQLite store (a Durable Object), so a deploy has nothing else to set up.
// One owner, one password (the ADMIN_PASSWORD secret). Private diary entries only ever leave the server for the owner.

import { DurableObject } from 'cloudflare:workers';

const LISTS = ['tracklists', 'records', 'posts', 'photos', 'diary', 'private'];
const DAY = 86400, STAY = 30 * DAY;
const enc = new TextEncoder();

const json = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...headers } });
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');

async function sign(env, text) {
  const key = await crypto.subtle.importKey('raw', enc.encode('kody-records:' + env.ADMIN_PASSWORD), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, enc.encode(text)));
}
// Both sides are HMACs of equal length, so the comparison leaks nothing about the password.
function same(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
const ready = env => typeof env.ADMIN_PASSWORD === 'string' && env.ADMIN_PASSWORD.length >= 10;

async function isOwner(req, env) {
  if (!ready(env)) return false;
  const m = (req.headers.get('cookie') || '').match(/(?:^|;\s*)kody=(\d+)\.([0-9a-f]{64})(?:;|$)/);
  return !!m && +m[1] > Date.now() / 1000 && same(m[2], await sign(env, 'session:' + m[1]));
}
const cookie = (url, value, age) => `kody=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${age}${url.protocol === 'https:' ? '; Secure' : ''}`;

export class Store extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS docs (list TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, PRIMARY KEY (list, id))');
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS tries (ip TEXT PRIMARY KEY, n INTEGER NOT NULL, since INTEGER NOT NULL)');
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS files (id TEXT NOT NULL, part INTEGER NOT NULL, data BLOB NOT NULL, PRIMARY KEY (id, part))');
  }
  rows(sql, ...values) { return this.ctx.storage.sql.exec(sql, ...values).toArray(); }
  // A row holds at most 2 MB, so a photo is kept in 1 MB parts. One call is one transaction: a photo is saved whole or not at all.
  save(id, file) {
    for (let at = 0, part = 0; at < file.byteLength; at += 1e6, part++) this.ctx.storage.sql.exec('INSERT INTO files (id, part, data) VALUES (?, ?, ?)', id, part, file.slice(at, at + 1e6));
  }
}
const store = env => env.STORE.get(env.STORE.idFromName('kody-records'));
const rows = (env, sql, ...values) => store(env).rows(sql, ...values);

// One home or phone line owns a whole IPv6 /64, so its addresses count as one.
function network(ip) {
  if (!ip.includes(':')) return ip;
  const [a, b] = ip.split('::'), head = a ? a.split(':') : [], tail = b ? b.split(':') : [];
  const all = b === undefined ? head : [...head, ...Array(Math.max(0, 8 - head.length - tail.length)).fill('0'), ...tail];
  return all.slice(0, 4).map(x => x.replace(/^0+(?=.)/, '')).join(':');
}

async function login(req, env, url) {
  if (!ready(env)) return json({ error: env.ADMIN_PASSWORD ? 'too_short' : 'not_set_up' }, 503);
  const ip = network(req.headers.get('cf-connecting-ip') || 'local'), now = Math.floor(Date.now() / 1000);
  // Count the attempt first, so parallel guesses can't slip past the limits: 10 per network and 200 in all, every 15 minutes.
  const count = async who => (await rows(env, `INSERT INTO tries (ip, n, since) VALUES (?1, 1, ?2) ON CONFLICT (ip) DO UPDATE SET
    n = CASE WHEN since < ?2 - 900 THEN 1 ELSE n + 1 END, since = CASE WHEN since < ?2 - 900 THEN ?2 ELSE since END RETURNING n`, who, now))[0].n;
  if (await count(ip) > 10 || await count('*') > 200) return json({ error: 'wait' }, 429);
  const { password } = await req.json().catch(() => ({}));
  if (typeof password !== 'string' || !same(await sign(env, 'try:' + password), await sign(env, 'try:' + env.ADMIN_PASSWORD))) return json({ error: 'wrong' }, 401);
  await rows(env, 'DELETE FROM tries WHERE ip = ?1 OR since < ?2', ip, now - DAY);
  const until = String(now + STAY);
  return json({ ok: true }, 200, { 'set-cookie': cookie(url, until + '.' + await sign(env, 'session:' + until), STAY) });
}

async function api(req, env, url) {
  const path = url.pathname.slice(5), write = req.method !== 'GET';
  if (write && req.headers.get('origin') !== url.origin) return json({ error: 'origin' }, 403);
  if (path === 'login' && req.method === 'POST') return login(req, env, url);
  if (path === 'logout' && req.method === 'POST') return json({ ok: true }, 200, { 'set-cookie': cookie(url, '', 0) });

  const owner = await isOwner(req, env);
  if (path === 'all' && !write) {
    // Only the editing page asks for the owner's view. The site itself gets what every visitor gets, whoever is signed in.
    const mine = owner && url.searchParams.has('edit');
    const found = await rows(env, `SELECT list, id, data FROM docs${mine ? '' : " WHERE list <> 'private'"}`);
    const out = { owner: mine, tracklists: [], records: [], posts: [], photos: [], diary: [], private: [] };
    for (const r of found) out[r.list]?.push({ id: r.id, data: JSON.parse(r.data) });
    return json(out);
  }
  if (!write) return json({ error: 'not_found' }, 404);
  if (!owner) return json({ error: 'signed_out' }, 401);

  if (path === 'photo' && req.method === 'POST') {
    const file = await req.arrayBuffer(), top = new Uint8Array(file.slice(0, 3));
    if (file.byteLength > 10e6 || top[0] !== 0xff || top[1] !== 0xd8 || top[2] !== 0xff) return json({ error: 'not_a_jpeg' }, 400);
    const id = crypto.randomUUID();
    await store(env).save(id, file);
    return json({ id });
  }
  let m = path.match(/^photo\/([0-9a-f-]{36})$/);
  if (m && req.method === 'DELETE') { await rows(env, 'DELETE FROM files WHERE id = ?', m[1]); return json({ ok: true }); }

  m = path.match(/^doc\/([a-z]+)\/([A-Za-z0-9-]{1,64})$/);
  if (m && LISTS.includes(m[1])) {
    if (req.method === 'DELETE') { await rows(env, 'DELETE FROM docs WHERE list = ? AND id = ?', m[1], m[2]); return json({ ok: true }); }
    if (req.method === 'PUT') {
      const text = await req.text();
      let data; try { data = JSON.parse(text); } catch {}
      if (text.length > 500000 || !data || typeof data !== 'object' || Array.isArray(data)) return json({ error: 'bad_data' }, 400);
      await rows(env, 'INSERT INTO docs (list, id, data) VALUES (?, ?, ?) ON CONFLICT (list, id) DO UPDATE SET data = excluded.data', m[1], m[2], JSON.stringify(data));
      return json({ ok: true });
    }
  }
  return json({ error: 'not_found' }, 404);
}

// A photo is public once something public uses it. Any other photo, such as one in a private diary entry, is only for the owner.
async function photo(req, env, id) {
  const open = (await rows(env, "SELECT 1 FROM docs WHERE list <> 'private' AND instr(data, ?) LIMIT 1", id)).length > 0;
  const parts = open || await isOwner(req, env) ? await rows(env, 'SELECT data FROM files WHERE id = ? ORDER BY part', id) : [];
  if (!parts.length) return new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } });
  return new Response(new Blob(parts.map(x => x.data)), { headers: { 'content-type': 'image/jpeg', 'x-content-type-options': 'nosniff', 'cache-control': open ? 'public, max-age=86400' : 'private, no-store' } });
}

// Link previews need the picture's full address, and only a request knows the site's own domain.
async function home(req, env, url) {
  const page = await env.ASSETS.fetch(req);
  return new HTMLRewriter().on('meta[property="og:image"]', { element(e) { e.setAttribute('content', url.origin + '/thumb.jpg'); } }).transform(page);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    try {
      if (url.pathname.startsWith('/api/')) return await api(req, env, url);
      if (url.pathname === '/') return home(req, env, url);
      const m = url.pathname.match(/^\/_blob\/([0-9a-f-]{36})$/);
      if (m && req.method === 'GET') return await photo(req, env, m[1]);
      // The one address where the site can be edited: the same page, for the signed-in owner only.
      if (/^\/(admin|studio)\/?$/i.test(url.pathname) && req.method === 'GET') {
        const to = !await isOwner(req, env) ? '/login' : url.pathname === '/admin' ? '' : '/admin';
        if (to) return new Response(null, { status: 302, headers: { location: to, 'cache-control': 'no-store' } });
        const found = await env.ASSETS.fetch(new Request(url.origin + '/')), page = new Response(found.body, found);
        page.headers.set('cache-control', 'no-store'); page.headers.delete('etag'); page.headers.set('x-robots-tag', 'noindex');
        return page;
      }
      // A mistyped page address goes home.
      if (req.method === 'GET' && (req.headers.get('accept') || '').includes('text/html')) return Response.redirect(url.origin + '/', 302);
      return new Response('Not found', { status: 404 });
    } catch (e) {
      console.error(e);
      return json({ error: 'server' }, 500);
    }
  },
};
