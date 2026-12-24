// Kody Records on Cloudflare Workers.
// Pages come from /public. Posts, diary entries and photo details live in D1; photo files live in KV.
// One owner, one password (the ADMIN_PASSWORD secret). Private diary entries only ever leave the server for the owner.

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

let made = false;
async function tables(env) {
  if (made) return;
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS docs (list TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, PRIMARY KEY (list, id))'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS tries (ip TEXT PRIMARY KEY, n INTEGER NOT NULL, since INTEGER NOT NULL)'),
  ]);
  made = true;
}

// One home or phone line owns a whole IPv6 /64, so its addresses count as one.
function network(ip) {
  if (!ip.includes(':')) return ip;
  const [a, b] = ip.split('::'), head = a ? a.split(':') : [], tail = b ? b.split(':') : [];
  const all = b === undefined ? head : [...head, ...Array(Math.max(0, 8 - head.length - tail.length)).fill('0'), ...tail];
  return all.slice(0, 4).map(x => x.replace(/^0+(?=.)/, '')).join(':');
}

async function login(req, env, url) {
  if (!ready(env)) return json({ error: 'not_set_up' }, 503);
  const ip = network(req.headers.get('cf-connecting-ip') || 'local'), now = Math.floor(Date.now() / 1000);
  // Count the attempt first, so parallel guesses can't slip past the limits: 10 per network and 200 in all, every 15 minutes.
  const count = who => env.DB.prepare(`INSERT INTO tries (ip, n, since) VALUES (?1, 1, ?2) ON CONFLICT (ip) DO UPDATE SET
    n = CASE WHEN since < ?2 - 900 THEN 1 ELSE n + 1 END, since = CASE WHEN since < ?2 - 900 THEN ?2 ELSE since END RETURNING n`).bind(who, now).first();
  if ((await count(ip)).n > 10 || (await count('*')).n > 200) return json({ error: 'wait' }, 429);
  const { password } = await req.json().catch(() => ({}));
  if (typeof password !== 'string' || !same(await sign(env, 'try:' + password), await sign(env, 'try:' + env.ADMIN_PASSWORD))) return json({ error: 'wrong' }, 401);
  await env.DB.prepare('DELETE FROM tries WHERE ip = ?1 OR since < ?2').bind(ip, now - DAY).run();
  const until = String(now + STAY);
  return json({ ok: true }, 200, { 'set-cookie': cookie(url, until + '.' + await sign(env, 'session:' + until), STAY) });
}

async function api(req, env, url) {
  const path = url.pathname.slice(5), write = req.method !== 'GET';
  if (write && req.headers.get('origin') !== url.origin) return json({ error: 'origin' }, 403);
  await tables(env);
  if (path === 'login' && req.method === 'POST') return login(req, env, url);
  if (path === 'logout' && req.method === 'POST') return json({ ok: true }, 200, { 'set-cookie': cookie(url, '', 0) });

  const owner = await isOwner(req, env);
  if (path === 'all' && !write) {
    const { results } = await env.DB.prepare(`SELECT list, id, data FROM docs${owner ? '' : " WHERE list <> 'private'"}`).all();
    const out = { owner, tracklists: [], records: [], posts: [], photos: [], diary: [], private: [] };
    for (const r of results) out[r.list]?.push({ id: r.id, data: JSON.parse(r.data) });
    return json(out);
  }
  if (!write) return json({ error: 'not_found' }, 404);
  if (!owner) return json({ error: 'signed_out' }, 401);

  if (path === 'photo' && req.method === 'POST') {
    const file = await req.arrayBuffer(), top = new Uint8Array(file.slice(0, 3));
    if (file.byteLength > 10e6 || top[0] !== 0xff || top[1] !== 0xd8 || top[2] !== 0xff) return json({ error: 'not_a_jpeg' }, 400);
    const id = crypto.randomUUID();
    await env.PHOTOS.put(id, file);
    return json({ id });
  }
  let m = path.match(/^photo\/([0-9a-f-]{36})$/);
  if (m && req.method === 'DELETE') { await env.PHOTOS.delete(m[1]); return json({ ok: true }); }

  m = path.match(/^doc\/([a-z]+)\/([A-Za-z0-9-]{1,64})$/);
  if (m && LISTS.includes(m[1])) {
    if (req.method === 'DELETE') { await env.DB.prepare('DELETE FROM docs WHERE list = ? AND id = ?').bind(m[1], m[2]).run(); return json({ ok: true }); }
    if (req.method === 'PUT') {
      const text = await req.text();
      let data; try { data = JSON.parse(text); } catch {}
      if (text.length > 500000 || !data || typeof data !== 'object' || Array.isArray(data)) return json({ error: 'bad_data' }, 400);
      await env.DB.prepare('INSERT INTO docs (list, id, data) VALUES (?, ?, ?) ON CONFLICT (list, id) DO UPDATE SET data = excluded.data').bind(m[1], m[2], JSON.stringify(data)).run();
      return json({ ok: true });
    }
  }
  return json({ error: 'not_found' }, 404);
}

// A photo is public once something public uses it. Any other photo, such as one in a private diary entry, is only for the owner.
async function photo(req, env, id) {
  await tables(env);
  const open = await env.DB.prepare("SELECT 1 FROM docs WHERE list <> 'private' AND instr(data, ?) LIMIT 1").bind(id).first();
  const file = (open || await isOwner(req, env)) && await env.PHOTOS.get(id, 'stream');
  if (!file) return new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } });
  return new Response(file, { headers: { 'content-type': 'image/jpeg', 'x-content-type-options': 'nosniff', 'cache-control': open ? 'public, max-age=86400' : 'private, no-store' } });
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
      // The address to remember: straight to the studio, or to the sign-in page first.
      if (/^\/(admin|studio)\/?$/i.test(url.pathname) && req.method === 'GET') return new Response(null, { status: 302, headers: { location: await isOwner(req, env) ? '/#studio' : '/login', 'cache-control': 'no-store' } });
      // A mistyped page address goes home.
      if (req.method === 'GET' && (req.headers.get('accept') || '').includes('text/html')) return Response.redirect(url.origin + '/', 302);
      return new Response('Not found', { status: 404 });
    } catch (e) {
      console.error(e);
      return json({ error: 'server' }, 500);
    }
  },
};
