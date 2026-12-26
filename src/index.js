// Kody Records on Cloudflare Workers.
// Pages come from /public. Everything the owner adds, photo files included, lives in one SQLite store (a Durable Object), so a deploy has nothing else to set up.
// One owner, one password (the ADMIN_PASSWORD secret). Private diary entries only ever leave the server for the owner.
// Visitors can do three things: post a letter, which waits in 'inbox' until the owner moves it to 'letters'; send a drawn record label, which waits in 'demos' until
// the owner moves it to 'bootlegs'; and give NASA a treat, which adds one to a number.
// Apart from that, the site writes down each visit for the owner: see "the visitors' log".

import { DurableObject } from 'cloudflare:workers';
import { filed, follow as keepUp, homeless, shelf, shelve } from './shelf.js';

const LISTS = ['tracklists', 'records', 'posts', 'photos', 'diary', 'private', 'tour', 'letters', 'inbox', 'bootlegs', 'demos'];
const HIDDEN = "('private', 'inbox', 'demos')"; // lists that only the owner may read
const FOREIGN = "('inbox', 'letters', 'demos', 'bootlegs', 'diary', 'records', 'posts', 'photos', 'tour')"; // lists whose Chinese is put into English
const VISITORS = ['inbox', 'letters', 'demos', 'bootlegs']; // those that visitors wrote
const PAGES = ['records', 'posts', 'photos', 'tour']; // those of them that keep their English piece by piece, see `pieces`
const DAY = 86400, STAY = 30 * DAY;
const KEPT = 90; // days a visit stays in the visitors' log
const QUIET = 10 * 60e3, AGAIN = [2, 5, 15, 60]; // between two emails about letters, in milliseconds; and when one couldn't be sent, the minutes before each new try
// Claude, who puts the Chinese into English, is told when something new came in: these are the least minutes between two calls, longer for what visitors send, since each
// call uses some of the owner's Claude plan; the most calls in a day; and the minutes before each new call when something is still waiting.
const GAP = { owner: 3, visitor: 15 }, CALLS = 40, REMIND = [15, 60, 360, 1440];
const PASS = 3 * 3600e3; // how long the pass in a call works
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
// The key for the weekly backup: with it a request may read what the owner reads, and nothing else. Every write asks for the owner's own sign-in.
// It is made from the password, so a new password also ends the old key.
const backupKey = env => sign(env, 'backup');
async function mayRead(req, env) {
  const m = (req.headers.get('authorization') || '').match(/^Bearer ([0-9a-f]{64})$/);
  return (m && ready(env) && same(m[1], await backupKey(env))) || isOwner(req, env);
}
const cookie = (url, value, age) => `kody=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${age}${url.protocol === 'https:' ? '; Secure' : ''}`;
async function session(env, url) {
  const until = String(Math.floor(Date.now() / 1000) + STAY);
  return cookie(url, until + '.' + await sign(env, 'session:' + until), STAY);
}

export class Store extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS docs (list TEXT NOT NULL, id TEXT NOT NULL, data TEXT NOT NULL, PRIMARY KEY (list, id))');
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS tries (ip TEXT PRIMARY KEY, n INTEGER NOT NULL, since INTEGER NOT NULL)');
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS files (id TEXT NOT NULL, part INTEGER NOT NULL, data BLOB NOT NULL, PRIMARY KEY (id, part))');
    ctx.storage.sql.exec('CREATE TABLE IF NOT EXISTS visits (id TEXT PRIMARY KEY, at INTEGER NOT NULL, data TEXT NOT NULL, pages TEXT NOT NULL)');
    ctx.storage.sql.exec('CREATE INDEX IF NOT EXISTS visits_at ON visits (at)');
    if (ctx.storage.kv.get('call') && this.todo()) ctx.waitUntil(this.wake(Date.now())); // so nothing can be left waiting, however it got here
  }
  rows(sql, ...values) { return this.ctx.storage.sql.exec(sql, ...values).toArray(); }
  // How often one network may do something in a day. Turned-away requests write nothing, and old rows, addresses included, go after a day.
  allow(who, most) {
    const now = Math.floor(Date.now() / 1000);
    this.rows('DELETE FROM tries WHERE since < ?', now - DAY);
    if ((this.rows('SELECT n FROM tries WHERE ip = ?', who)[0]?.n || 0) >= most) return false;
    this.rows('INSERT INTO tries (ip, n, since) VALUES (?, 1, ?) ON CONFLICT (ip) DO UPDATE SET n = n + 1', who, now);
    return true;
  }
  treat(net) {
    if (!this.allow('treat:' + net, 60)) return 0;
    return this.rows(`INSERT INTO docs (list, id, data) VALUES ('tracklists', 'treats', '{"n":1}')
      ON CONFLICT (list, id) DO UPDATE SET data = json_object('n', coalesce(json_extract(data, '$.n'), 0) + 1) RETURNING json_extract(data, '$.n') AS n`)[0].n;
  }
  async letter(net, data, site) {
    if (this.rows("SELECT count(*) AS n FROM docs WHERE list = 'inbox'")[0].n >= 200) return 'full';
    if (!this.allow('letter:' + net, 5)) return 'wait';
    this.rows("INSERT INTO docs (list, id, data) VALUES ('inbox', ?, ?)", crypto.randomUUID(), JSON.stringify(data));
    // The rest happens in the alarm below, so the visitor never waits for it. Emails about letters that come close together are sent as one.
    // A new letter also brings forward a try that was put off.
    const { kv } = this.ctx.storage;
    kv.put('site', site);
    await this.wake(this.mailDue());
    await this.english(data, 'inbox');
    return '';
  }
  mailDue() { return Math.max(Date.now(), (this.ctx.storage.kv.get('mailed')?.on || 0) + QUIET); }
  async wake(at) {
    const set = await this.ctx.storage.getAlarm();
    if (set === null || set > at) await this.ctx.storage.setAlarm(at);
  }
  // Call this after something was saved: what is in Chinese waits for its English, the photo of a B-Side for its place in an album, and Claude hears about it, if the owner has set that up (`wake` below).
  async english(data, list) {
    const { kv } = this.ctx.storage;
    if (!(lacking(list, data) || (list === 'diary' && homeless(data))) || !kv.get('call')) return;
    const now = Date.now(), c = kv.get('called') || {}, at = Math.max(now + 20e3, (c.on || 0) + GAP[VISITORS.includes(list) ? 'visitor' : 'owner'] * 60e3); // what is saved in one go is told in one go
    kv.put('called', { ...c, n: 0, next: c.next > now ? Math.min(c.next, at) : at });
    await this.wake(kv.get('called').next);
  }
  async alarm() {
    for (const at of [await this.notify(), await this.tell()]) if (at) await this.wake(at);
  }
  todo() { return this.untranslated().length + shelf(this, forVisitors).waiting.length; } // how much there is for Claude to do
  // Tells Claude that something waits for its English, or a photo for its album. Returns when to do that again, in case it is still waiting then.
  async tell() {
    const { kv } = this.ctx.storage, to = kv.get('call'), c = kv.get('called') || {}, now = Date.now(), day = Math.floor(now / 864e5);
    if (!to || !this.todo()) return 0;
    if (c.next > now) return c.next;
    const today = c.day === day ? c.today : 0, n = (c.n || 0) + 1;
    let next = now + (REMIND[n - 1] || REMIND.at(-1)) * 60e3, why = '';
    if (today >= CALLS) next = (day + 1) * 864e5;
    else try { await callClaude(to, this.pass()); } catch (e) { why = String(e.message || e).slice(0, 300); console.error('Claude wasn’t told:', why); }
    kv.put('called', { n, on: now, next, day, today: today + 1, why });
    return next;
  }
  // The pass goes with a call and lets Claude see what waits and give it its English (`fill`). It can't change or read anything else, and stops working by itself.
  pass() {
    const { kv } = this.ctx.storage, was = kv.get('pass');
    if (was?.until > Date.now() + PASS / 2) return was.key;
    const key = hex(crypto.getRandomValues(new Uint8Array(32)));
    kv.put('pass', { key, until: Date.now() + PASS });
    return key;
  }
  passes(key) { const p = this.ctx.storage.kv.get('pass'); return !!p && p.until > Date.now() && same(p.key, key); }
  // Where to call Claude, given by the owner: the address and the token of a scheduled task. They are tried first, are never sent back out, and aren't in backups.
  async setCall(to) {
    const { kv } = this.ctx.storage;
    if (!to) { for (const k of ['call', 'called', 'pass']) kv.delete(k); return ''; }
    try { await callClaude(to, this.pass()); } catch (e) { return String(e.message || e).slice(0, 300); }
    kv.put('call', to);
    kv.put('called', { n: 1, on: Date.now(), next: Date.now() + REMIND[0] * 60e3, day: Math.floor(Date.now() / 864e5), today: 1, why: '' });
    if (this.todo()) await this.wake(kv.get('called').next);
    return '';
  }
  // How long the English usually takes, as the pages say it. Without a call that works, Claude looks once an hour.
  usually() { const { kv } = this.ctx.storage; return kv.get('call') && !kv.get('called')?.why ? 'a few minutes' : 'about an hour'; }
  calling() { return { usually: this.usually(), called: !!this.ctx.storage.kv.get('call') }; }
  // Everything that has no English yet, for whoever writes it. `has` is the English that is there already, so that the rest can sound the same.
  waiting() {
    const { kv } = this.ctx.storage, c = kv.get('called');
    const l = this.untranslated().map(({ list, id, data }) => {
      const x = JSON.parse(data), rec = x.rec && this.rows("SELECT data FROM docs WHERE list = 'records' AND id = ?", x.rec)[0];
      return { id, list, ...(x.to ? { to: x.to } : {}), ...(rec ? { record: JSON.parse(rec.data).title } : {}), ...(x.eng?.length ? { has: x.eng.map(e => e.slice(0, 2)) } : {}), pieces: wanting(list, x) };
    });
    return { waiting: l, call: kv.get('call') ? { on: c?.on || 0, next: c?.next || 0, today: c?.today || 0, why: c?.why || '' } : null };
  }
  // Gives something its English, as pairs: [the Chinese, the English]. It only fills in what has none yet. English that is there, the owner's or not, and the Chinese stay as
  // they are, and a pair whose Chinese was changed in the meantime does nothing. Returns how many fitted, and what still waits.
  fill(id, pairs) {
    const told = new Map(pairs); let n = 0;
    for (const { list, id: at, data } of this.untranslated().filter(r => r.id === id)) {
      const x = JSON.parse(data), now = { ...x }, fits = wanting(list, x).filter(p => told.has(p.zh));
      n += fits.length;
      if (PAGES.includes(list)) now.eng = [...(x.eng || []), ...fits.map(p => [p.zh, told.get(p.zh)])];
      else for (const p of fits) if (p.what === 'name') Object.assign(now, { name: clip(told.get(p.zh), 80), signed: x.name }); else now.en = told.get(p.zh);
      if (fits.length) this.rows('UPDATE docs SET data = ? WHERE list = ? AND id = ?', JSON.stringify(now), list, at);
      if (fits.length && list === 'diary') this.keepUp(at, list, x);
    }
    return { filled: n, left: this.untranslated().filter(r => r.id === id).flatMap(r => wanting(r.list, JSON.parse(r.data))) };
  }
  // Something of Kody's with the photos that belong to it, as they are now.
  page(id) {
    return this.rows("SELECT list, id, data FROM docs WHERE list IN ('records', 'posts', 'tour', 'photos') AND (id = ?1 OR (list = 'photos' AND json_extract(data, '$.rec') = ?1))", id).map(r => ({ ...r, data: JSON.parse(r.data) }));
  }
  // The owner's own words for some of the pieces on a page. An empty one waits for Claude again.
  async reword(id, pairs) {
    for (const { list, id: at, data } of this.page(id)) {
      const mine = new Map(pairs), eng = (data.eng || []).filter(([zh, en, own]) => !mine.has(zh) || (own && mine.get(zh) === en));
      for (const { zh } of pieces(data)) {
        const en = mine.get(zh), was = (data.eng || []).find(e => e[0] === zh);
        if (en && !eng.some(e => e[0] === zh)) eng.push(was && was[1] === en ? was : [zh, en, 1]);
      }
      const now = { ...data, eng };
      if (JSON.stringify(now) !== JSON.stringify(data)) this.rows('UPDATE docs SET data = ? WHERE list = ? AND id = ?', JSON.stringify(now), list, at);
      await this.english(now, list);
    }
    return this.page(id);
  }
  untranslated() { return this.rows(`SELECT list, id, data FROM docs WHERE list IN ${FOREIGN}`).filter(r => lacking(r.list, JSON.parse(r.data))); }
  // Tells the owner about the letters that came since the last email and are still waiting. Returns when to look again, if there is a reason to.
  async notify() {
    const { kv } = this.ctx.storage;
    const l = this.rows("SELECT data FROM docs WHERE list = 'inbox' AND json_extract(data, '$.at') > ? ORDER BY json_extract(data, '$.at')", kv.get('mailed')?.upto || 0).map(r => JSON.parse(r.data));
    if (!l.length) return 0;
    if (this.mailDue() > Date.now()) return this.mailDue();
    try {
      await this.env.MAIL.send(newMail(l, kv.get('site'), this.env));
      kv.put('mailed', { upto: l.at(-1).at, on: Date.now() });
      kv.delete('unsent');
      return 0;
    } catch (e) {
      console.error('No email about new letters:', e.code || '', e);
      const n = (kv.get('unsent')?.n || 0) + 1;
      kv.put('unsent', { n, on: Date.now(), code: e.code || '', why: String(e.message || e).slice(0, 300) });
      return Date.now() + (AGAIN[n - 1] || AGAIN.at(-1)) * 60e3;
    }
  }
  // How the last email went: when one was last accepted for sending, and what went wrong since. And how many things aren't in English yet.
  async mail() {
    const { kv } = this.ctx.storage;
    return { sent: kv.get('mailed')?.on || 0, unsent: kv.get('unsent') || null, next: await this.ctx.storage.getAlarm(), chinese: this.untranslated().length || null };
  }
  // Adds a page to a visit, or starts a new one. Addresses are only counted in memory, to stop a flood, and never stored.
  visit(net, id, data, page) {
    const now = Date.now();
    if (!this.hour || now - this.hour.from > 3600e3) this.hour = { from: now, n: new Map() };
    const once = (who, most) => { const n = (this.hour.n.get(who) || 0) + 1; this.hour.n.set(who, n); return n <= most; };
    if (!once(net, 300)) return;
    const was = this.rows('SELECT pages FROM visits WHERE id = ?', id)[0];
    if (was) {
      const l = JSON.parse(was.pages);
      if (l.length < 100 && l.at(-1) !== page) this.rows('UPDATE visits SET pages = ? WHERE id = ?', JSON.stringify([...l, page]), id);
      return;
    }
    if (!once('new:' + net, 40) || this.rows('SELECT count(*) AS n FROM visits WHERE at > ?', now - DAY * 1e3)[0].n >= 2000) return;
    this.rows('DELETE FROM visits WHERE at < ?', now - KEPT * DAY * 1e3);
    this.rows('INSERT INTO visits (id, at, data, pages) VALUES (?, ?, ?, ?)', id, now, JSON.stringify(data), JSON.stringify([page]));
    const { kv } = this.ctx.storage, all = kv.get('visits') || { n: 0, since: now };
    kv.put('visits', { ...all, n: all.n + 1 });
  }
  log() {
    this.rows('DELETE FROM visits WHERE at < ?', Date.now() - KEPT * DAY * 1e3);
    const l = this.rows('SELECT at, data, pages FROM visits ORDER BY at DESC LIMIT 3000');
    return { ...(this.ctx.storage.kv.get('visits') || { n: 0, since: 0 }), days: KEPT, visits: l.map(v => ({ at: v.at, ...JSON.parse(v.data), pages: JSON.parse(v.pages) })) };
  }
  async label(net, data) {
    if (this.rows("SELECT count(*) AS n FROM docs WHERE list = 'demos'")[0].n >= 100) return 'full';
    if (!this.allow('label:' + net, 5)) return 'wait';
    this.rows("INSERT INTO docs (list, id, data) VALUES ('demos', ?, ?)", crypto.randomUUID(), JSON.stringify(data));
    await this.english(data, 'demos');
    return '';
  }
  // B-Sides with a photo and the albums, see shelf.js. One call is one transaction.
  shelf() { return shelf(this, forVisitors); }
  shelve(id, want) { return this.ctx.storage.transactionSync(() => shelve(this, id, want, forVisitors)); }
  keepUp(id, list, was) { this.ctx.storage.transactionSync(() => keepUp(this, id, list, was, forVisitors)); }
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
  return json({ ok: true }, 200, { 'set-cookie': await session(env, url) });
}

// ---------- from visitors ----------
const netOf = req => network(req.headers.get('cf-connecting-ip') || 'local');
const tidy = t => String(t ?? '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, '');
async function letter(req, env) {
  if (+req.headers.get('content-length') > 8000) return json({ error: 'bad_data' }, 400);
  const x = await req.json().catch(() => null);
  if (!x || typeof x !== 'object' || typeof x.body !== 'string' || !['kody', 'nasa'].includes(x.to)) return json({ error: 'bad_data' }, 400);
  if (x.web) return json({ ok: true }); // a field people can't see: only a robot fills it in
  const body = tidy(x.body).replace(/\n{3,}/g, '\n\n').trim(), name = tidy(x.name).replace(/\s+/g, ' ').trim();
  if (!body || body.length > 500 || name.length > 40) return json({ error: 'bad_data' }, 400);
  if (/https?:|www\.|\[url/i.test(body + ' ' + name)) return json({ error: 'link' }, 400);
  const no = await store(env).letter(netOf(req), { to: x.to, name, body, at: Date.now() }, new URL(req.url).origin);
  return no ? json({ error: no }, 429) : json({ ok: true });
}
// ---------- from Chinese into English ----------
// The site is in English, but letters and the names under them may be in Chinese, and so may anything the owner writes. The site doesn't translate: it keeps what is in
// Chinese away from visitors until it has its English, and Claude writes that, see `tell`, `waiting` and `fill` in the store. `body` stays what was written and `en` is the
// English, which is what everyone reads. `name` is the name in English and `signed` the one that was written. Visitors are only ever sent the English; the owner gets both.
// `own` means that the owner wrote that English, so it stays whatever happens to the Chinese. "Only me" B-Sides stay as they are.
const HAN = /\p{Script=Han}/u;
const chineseName = x => !x.signed && HAN.test(x.name || ''), chineseLetter = x => !x.en && HAN.test(x.body || ''); // no English yet
const chinese = x => chineseName(x) || chineseLetter(x);
// What visitors get of something: null if it has no English yet.
function forVisitors(x) {
  if (chineseLetter(x)) return null;
  const { en, own, signed, filed: _, ...rest } = x;
  return { ...rest, ...(en ? { body: en } : {}), ...(chineseName(x) ? { name: '' } : {}) };
}
// A B-Side as it is about to be saved, next to what was there. English the owner changed becomes theirs. New Chinese under the site's own English gets new English.
function settle({ en, own, ...x }, was) {
  if (!en || typeof en !== 'string' || !HAN.test(x.body || '')) return x;
  const theirs = own || was?.own || (was && was.en !== en);
  return was && was.body !== x.body && !theirs ? x : { ...x, en, ...(theirs ? { own: true } : {}) };
}
// A record, an A-Side, a tour stop or a photo says several things: a title, a story, captions. `eng` holds their English as pairs, [the Chinese, the English], with a
// third item, 1, where the owner wrote the English. A story goes paragraph by paragraph. So changing one thing leaves the English of everything else alone.
const chunks = body => String(body ?? '').split(/(\s*\[photo \d+\]\s*|\n\s*\n)/); // every other one is what stands between two paragraphs
const pieces = x => {
  const l = [['title', x.title], ...chunks(x.body).filter((_, i) => i % 2 === 0).map(t => ['text', t.trim()]), ['back of the sleeve', x.line], ['place', x.loc], ['place', x.place?.name], ['with whom', x.with], ['about a song', x.song?.w],
    ...[x, ...(Array.isArray(x.photos) ? x.photos : [])].flatMap(p => [['caption', p?.cap], ['description of a photo', p?.alt]])];
  return [...new Map(l.filter(([, t]) => typeof t === 'string' && HAN.test(t)).map(([what, zh]) => [zh, { what, zh }])).values()];
};
const missing = x => { const has = new Set((x.eng || []).map(e => e[0])); return pieces(x).filter(p => !has.has(p.zh)); };
// The same for anything: what it is, and the Chinese that has no English yet.
const wanting = (list, x) => PAGES.includes(list) ? missing(x) : [chineseLetter(x) && { what: list === 'diary' ? 'b-side' : 'letter', zh: x.body }, chineseName(x) && { what: 'name', zh: x.name }].filter(Boolean);
const lacking = (list, x) => PAGES.includes(list) ? missing(x).length > 0 : chinese(x);
// What visitors get of one of these: null while its title or its story has no English yet. A caption that has none yet is left out.
function inItsEnglish({ eng, ...x }) {
  const has = new Map((eng || []).map(e => [e[0], e[1]])), say = t => typeof t === 'string' && HAN.test(t) ? has.get(t) || '' : t;
  const body = chunks(x.body), told = body.map((t, i) => i % 2 ? t : t.replace(t.trim(), say));
  if ((x.title && !say(x.title)) || told.some((t, i) => !t.trim() && body[i].trim())) return null;
  const photo = p => p && typeof p === 'object' ? { ...p, ...('cap' in p ? { cap: say(p.cap) } : {}), ...('alt' in p ? { alt: say(p.alt) } : {}) } : p, out = photo(x);
  for (const k of ['title', 'line', 'loc', 'with']) if (k in x) out[k] = say(x[k]);
  if (x.body) out.body = told.join('');
  if (x.place) out.place = { ...x.place, name: say(x.place.name) };
  if (x.song) out.song = { ...x.song, w: say(x.song.w) };
  if (Array.isArray(x.photos)) out.photos = x.photos.map(photo);
  return out;
}
// Something of these as it is about to be saved, next to what was there: the English of whatever stayed the same is kept.
function keepEnglish({ eng, ...x }, was) {
  const all = [...(was?.eng || []), ...(Array.isArray(eng) ? eng.filter(e => Array.isArray(e) && typeof e[0] === 'string' && typeof e[1] === 'string' && e[1]) : [])];
  const kept = pieces(x).map(p => all.find(e => e[0] === p.zh)).filter(Boolean);
  return kept.length ? { ...x, eng: kept } : x;
}
// Whether a request carries the pass that went with a call to Claude (`pass` in the store).
async function mayFill(req, env) {
  const key = req.headers.get('x-pass') || '';
  return /^[0-9a-f]{64}$/.test(key) && ready(env) && await store(env).passes(key);
}
async function callClaude({ url, token }, pass) {
  const r = await fetch(url, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'anthropic-version': '2023-06-01', 'anthropic-beta': 'experimental-cc-routine-2026-04-01', 'content-type': 'application/json' }, body: JSON.stringify({ text: `pass: ${pass}` }), signal: AbortSignal.timeout(20e3) });
  if (!r.ok) throw new Error(`Claude answered ${r.status}`);
}
const CALL = /^https:\/\/api\.anthropic\.com\/v1\/claude_code\/routines\/[\w-]+\/fire$/;
// The official English name of a song, an album or a singer: the one on Apple Music in Australia, where Kody listens. '' when it is in Chinese there, or isn't there: then it
// stays in Chinese. Claude asks for these through /api/english.
async function officialName(kind, zh, who) {
  if (/^[孙孫]燕姿$/.test(zh)) return 'Stefanie Sun'; // Apple calls her Yanzi Sun, Kody doesn't
  const read = async (shop, l) => (await applePage(`${shop}/search?` + new URLSearchParams({ term: (kind === 'artist' ? zh : `${zh} ${who}`).trim().slice(0, 120), ...(l ? { l } : {}) }))).flatMap(x => x.items || [])
    .map(x => ({ kind: x.contentDescriptor?.kind, id: idOf(x), t: String(x.title || named(x.titleLinks)), a: named(x.subtitleLinks) })).filter(x => x.id && x.t && (kind === 'artist') === (x.kind === 'artist') && /^(artist|song|album)$/.test(x.kind));
  const bare = t => t.replace(/\s*[([（【].*$| - (Single|EP)$/g, '').trim(), same = t => bare(t).toLowerCase() === bare(zh).toLowerCase();
  // The same things in Chinese, simplified and traditional: that tells which of the ones in Australia is the one in the text.
  const [here, ...chinese] = await Promise.all([read('au'), read('cn', 'zh-Hans-CN'), read('us', 'zh-Hans-CN'), read('us', 'zh-Hant-TW')]), all = [...here, ...chinese.flat()];
  const theirs = new Set(all.filter(x => who && x.a.includes(who)).map(x => x.id)), ids = new Set(all.filter(x => same(x.t)).map(x => x.id));
  const best = x => (theirs.has(x.id) ? 0 : 4) + (/[([（【]/.test(x.t) ? 2 : 0) + (/\blive\b|instrumental|现场|現場/i.test(x.t) ? 5 : 0) + (x.kind === kind ? 0 : 1); // by the right singer, the studio version, and a song where a song is meant
  const t = bare(here.filter(x => ids.has(x.id)).sort((a, b) => best(a) - best(b))[0]?.t || '');
  return HAN.test(t) ? '' : t;
}
// Whether something offered as English is still in Chinese. Titles that stay in Chinese are fine: a piece that is nothing else, or in quotation marks.
const stillChinese = (en, { what, zh }) => what === 'name' ? HAN.test(en) : en !== zh && HAN.test(en.replace(/[“《]([^“”《》\n]{1,40})[”》]/g, (all, x) => zh.includes(x) ? '' : all));

// The email about new letters. It only ever goes to the owner. What visitors wrote is shown as plain text.
const esc = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const LATER = 'This one isn’t in English yet. Claude puts it into English before you can put it up.';
function newMail(l, site, env) {
  const who = x => (x.name || 'A secret admirer') + (x.signed ? ` (${x.signed})` : ''), to = x => x.to === 'nasa' ? 'NASA' : 'Kody', one = l.length === 1, link = site + '/admin#fan-mail';
  const title = one ? `A letter for ${to(l[0])}` : `${l.length} new letters`, note = `Only you can see ${one ? 'it' : 'them'} until you put ${one ? 'it' : 'them'} up.`;
  const card = x => `<div style="background:#ffffff;border:2px solid #26140c;padding:18px 20px;margin:0 0 16px"><p style="margin:0 0 10px;font-size:20px;font-weight:800">Dear ${to(x)},</p>
<p style="margin:0;font-size:17px;line-height:1.55;white-space:pre-wrap;word-break:break-word">${esc(x.en || x.body).replace(/\n/g, '<br>')}</p>${chineseLetter(x) ? `<p style="margin:14px 0 0;font-size:15px;line-height:1.5"><strong>${LATER}</strong></p>` : ''}<p style="margin:18px 0 0;border-top:2px solid #26140c;padding-top:10px;font-weight:800">${esc(who(x))}</p>${x.en ? `<p style="margin:14px 0 0;font-size:15px;line-height:1.6;color:#6b5146;word-break:break-word"><strong style="color:#26140c">As it was written</strong><br><span lang="zh">${esc(x.body).replace(/\n/g, '<br>')}</span></p>` : ''}</div>`;
  return {
    from: { email: env.MAIL_FROM || 'fan-mail@kody.lu', name: 'Kody Records' }, to: env.MAIL_TO || 'me@kody.lu', subject: one ? `${title}, from ${who(l[0])}` : title,
    text: `${l.map(x => `Dear ${to(x)},\n\n${x.en || x.body}\n\n${who(x)}${x.en ? `\n\nAs it was written:\n${x.body}` : chineseLetter(x) ? `\n\n${LATER}` : ''}`).join('\n\n----------\n\n')}\n\n----------\n\n${note}\nOpen Fan Mail: ${link}\n`,
    html: `<!DOCTYPE html><html lang="en"><body style="margin:0;background:#fff3d9"><div style="max-width:520px;margin:0 auto;padding:28px 18px;color:#26140c;font-family:'Hanken Grotesk',Helvetica,Arial,sans-serif">
<h1 style="margin:0 0 18px;font-size:30px;line-height:1.1">${title}</h1>${l.map(card).join('')}<p style="margin:0 0 18px;font-size:16px;line-height:1.5">${note}</p>
<a href="${esc(link)}" style="display:inline-block;background:#26140c;color:#ffffff;padding:13px 22px;font-weight:800;text-decoration:none">Open Fan Mail</a></div></body></html>`,
  };
}

// A label arrives as pen lines, never as a picture: [colour, thickness, x, y, x, y, …], whole numbers only. Anything else is turned away, and what is kept is
// copied number by number, so nothing but a drawing can get in. The colours, thicknesses and limits are the same in the page.
const INKS = ['#26140c', '#ffffff', '#d9435f', '#f28b9d', '#f0a832', '#5f8f4e', '#2f6d96', '#8f7fd6'], PAPERS = ['#fff3d9', '#f9b4c0', '#a8d5ec', '#ffe3a6', '#cfe3c0', '#26140c'], NIBS = [5, 12, 28];
const RUBBER = INKS.length; // a line in the colour of the paper
const upTo = (v, most) => Number.isInteger(v) && v >= 0 && v <= most;
function drawing(x) {
  if (!upTo(x.paper, PAPERS.length - 1) || !Array.isArray(x.lines) || !x.lines.length || x.lines.length > 400) return null;
  let points = 0, ink = false;
  for (const l of x.lines) {
    if (!Array.isArray(l) || l.length < 4 || l.length % 2 || (points += l.length / 2 - 1) > 3000) return null;
    if (!l.every((v, i) => upTo(v, i > 1 ? 400 : i ? NIBS.length - 1 : RUBBER))) return null;
    ink ||= l[0] !== RUBBER;
  }
  return ink ? { paper: x.paper, lines: x.lines.map(l => [...l]) } : null;
}
async function label(req, env) {
  if (+req.headers.get('content-length') > 40000) return json({ error: 'bad_data' }, 400);
  const x = await req.json().catch(() => null);
  if (!x || typeof x !== 'object') return json({ error: 'bad_data' }, 400);
  if (x.web) return json({ ok: true });
  const title = tidy(x.title).replace(/\s+/g, ' ').trim(), name = tidy(x.name).replace(/\s+/g, ' ').trim(), art = drawing(x);
  if (!art || !title || title.length > 40 || name.length > 40) return json({ error: 'bad_data' }, 400);
  if (/https?:|www\.|\[url/i.test(title + ' ' + name)) return json({ error: 'link' }, 400);
  const no = await store(env).label(netOf(req), { title, name, ...art, at: Date.now() });
  return no ? json({ error: no }, 429) : json({ ok: true });
}
// The label as a picture. Until the owner says yes, only the owner can open it. The lines are checked again here, since an import can bring them too.
async function labelPicture(req, env, id) {
  const l = await rows(env, "SELECT list, data FROM docs WHERE list IN ('bootlegs', 'demos') AND id = ?", id), up = l.find(r => r.list === 'bootlegs'), row = up || (await mayRead(req, env) ? l[0] : null);
  const art = row && drawing(JSON.parse(row.data));
  if (!art) return new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } });
  const paper = PAPERS[art.paper], half = v => Math.round(v * 5) / 10; // the middle of two points
  const path = ([, , ...p]) => {
    let d = `M${p[0]} ${p[1]}`; const n = p.length;
    if (n < 4) return d + 'h.01';
    for (let i = 2; i < n - 2; i += 2) d += `Q${p[i]} ${p[i + 1]} ${half(p[i] + p[i + 2])} ${half(p[i + 1] + p[i + 3])}`;
    return d + `L${p[n - 2]} ${p[n - 1]}`;
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400"><path fill="${paper}" d="M0 0h400v400H0z"/><g fill="none" stroke-linecap="round" stroke-linejoin="round">${
    art.lines.map(l => `<path stroke="${l[0] === RUBBER ? paper : INKS[l[0]]}" stroke-width="${NIBS[l[1]]}" d="${path(l)}"/>`).join('')}</g></svg>`;
  return new Response(svg, { headers: { 'content-type': 'image/svg+xml', 'x-content-type-options': 'nosniff', 'content-security-policy': "default-src 'none'; sandbox", 'cache-control': up ? 'public, max-age=3600' : 'private, no-store' } });
}
async function treat(req, env) {
  const n = await store(env).treat(netOf(req));
  return n ? json({ n }) : json({ error: 'full' }, 429);
}

// ---------- the visitors' log ----------
// For the owner only: when someone came, from which country and region, on what, from which site, and the pages they opened. No address, no name, nothing that
// tells two visits by the same person apart from two people. The page sends its own address once it has been looked at for a moment, which most robots never do.
const ROBOT = /(?<!cu)bot\b|bot[\/_-]|crawl|spider|slurp|preview|headless|lighthouse|pagespeed|facebookexternalhit|embedly|python|curl|wget|axios|node|scan|monitor|uptime/i;
const APPS = [[/MicroMessenger/i, 'WeChat'], [/Instagram/i, 'Instagram'], [/xhsdiscover|xiaohongshu/i, 'Xiaohongshu'], [/Weibo/i, 'Weibo'], [/FBAN|FBAV/, 'Facebook'], [/BytedanceWebview|musical_ly/i, 'TikTok']];
async function visit(req, env, url) {
  if (+req.headers.get('content-length') > 2000) return json({ error: 'bad_data' }, 400);
  const x = await req.json().catch(() => null), ua = req.headers.get('user-agent') || '';
  if (!x || typeof x !== 'object' || !/^[0-9a-f-]{36}$/.test(x.id) || typeof x.at !== 'string' || !x.at.startsWith('/')) return json({ error: 'bad_data' }, 400);
  if (!ua || ROBOT.test(ua) || await mayRead(req, env)) return json({ ok: true });
  // Only a page the site really has is written down, under the site's own name for it, so nobody can leave words here.
  const c = await preview(env, x.at.slice(0, 200));
  if (!c) return json({ error: 'bad_data' }, 400);
  const own = c.path.slice(1), page = c.missing ? 'A page that’s gone' : c.title !== HOME.title ? c.title : own ? own[0].toUpperCase() + own.slice(1) : 'Front page';
  let host = ''; try { host = new URL(x.from).hostname.replace(/^(www|m)\./, ''); } catch {}
  const from = APPS.find(([k]) => k.test(ua))?.[1] || (host !== url.hostname && /^[a-z0-9.-]{3,60}$/.test(host) ? host : ''), cf = req.cf || {};
  await store(env).visit(netOf(req), x.id, {
    country: /^[A-Z]{2}$/.test(cf.country) ? cf.country : '', region: clip(tidy(cf.region), 60),
    on: ['phone', 'tablet'].includes(x.on) ? x.on : 'computer', from,
  }, clip(page, 90));
  return json({ ok: true });
}

async function api(req, env, url) {
  const path = url.pathname.slice(5), write = req.method !== 'GET';
  if (write && req.headers.get('origin') !== url.origin) return json({ error: 'origin' }, 403);
  if (path === 'login' && req.method === 'POST') return login(req, env, url);
  if (path === 'logout' && req.method === 'POST') return json({ ok: true }, 200, { 'set-cookie': cookie(url, '', 0) });

  if (path === 'letter' && req.method === 'POST') return letter(req, env);
  if (path === 'label' && req.method === 'POST') return label(req, env);
  if (path === 'treat' && req.method === 'POST') return treat(req, env);
  if (path === 'visit' && req.method === 'POST') return visit(req, env, url);

  if (path === 'page' && !write) {
    const c = await preview(env, url.searchParams.get('at') || '/');
    return c ? json(head(c, url)) : json({ error: 'not_found' }, 404);
  }

  const owner = await isOwner(req, env);
  // /new asks this each time it opens. The answer renews the sign-in, so a phone that posts at least once a month stays signed in.
  if (path === 'me' && !write) return json({ owner }, 200, owner ? { 'set-cookie': await session(env, url) } : {});
  if (path === 'all' && !write) {
    // Only the editing page asks for the owner's view. The site itself gets what every visitor gets, whoever is signed in.
    const mine = url.searchParams.has('edit') && (owner || await mayRead(req, env));
    const found = await rows(env, `SELECT list, id, data FROM docs${mine ? '' : ' WHERE list NOT IN ' + HIDDEN}`);
    const out = { owner: mine, tracklists: [], records: [], posts: [], photos: [], diary: [], private: [], tour: [], letters: [], bootlegs: [], ...(mine ? { inbox: [], demos: [], ...await store(env).calling() } : {}) }, gone = new Set(); // still waiting for English
    for (const r of found) {
      let data = JSON.parse(r.data);
      if (!mine && ['letters', 'bootlegs', 'diary'].includes(r.list)) data = forVisitors(data);
      if (!mine && PAGES.includes(r.list) && !(data = inItsEnglish(data))) { gone.add(r.id); continue; }
      if (!data) continue;
      if (r.list === 'bootlegs' && !mine) delete data.lines; // visitors get the picture instead, one at a time
      out[r.list]?.push({ id: r.id, data });
    }
    if (gone.size) out.photos = out.photos.filter(p => !gone.has(p.data.rec)); // a record's photos wait with it
    return json(out);
  }
  if (path === 'backup-key' && !write) return owner ? json({ key: await backupKey(env) }) : json({ error: 'signed_out' }, 401);
  if (path === 'visits' && !write) return owner || await mayRead(req, env) ? json(await store(env).log()) : json({ error: 'signed_out' }, 401);
  if (path === 'mail' && !write) return owner || await mayRead(req, env) ? json(await store(env).mail()) : json({ error: 'signed_out' }, 401);
  // For whoever writes the English, which is Claude: with the pass from a call, or signed in as the owner. GET /api/english lists what waits, the backup key may read that too.
  // GET /api/english?song=…&by=… (or album, or artist) gives an official name. PUT /api/english/<id> with [[the Chinese, the English], …] fills in what has none yet.
  if (path === 'english' && !write || path.startsWith('english/') && req.method === 'PUT') {
    if (!(owner || await mayFill(req, env)) && (write || !await mayRead(req, env))) return json({ error: 'signed_out' }, 401);
    if (write) {
      const l = await req.json().catch(() => null), id = path.slice(8);
      if (!Array.isArray(l) || !l.length || l.length > 500 || !l.every(e => Array.isArray(e) && e.length === 2 && e.every(t => typeof t === 'string' && t.trim() && t.length < 20000))) return json({ error: 'bad_data' }, 400);
      const { waiting } = await store(env).waiting(), pairs = l.map(([zh, en]) => [zh, tidy(en).trim()]);
      const no = waiting.filter(w => w.id === id).flatMap(w => w.pieces).filter(p => pairs.some(([zh, en]) => zh === p.zh && (!en || stillChinese(en, p))));
      return no.length ? json({ error: 'still_chinese', pieces: no }, 400) : json(await store(env).fill(id, pairs));
    }
    const kind = ['song', 'album', 'artist'].find(k => url.searchParams.get(k));
    if (!kind) return json(await store(env).waiting());
    try { return json({ name: await officialName(kind, url.searchParams.get(kind).slice(0, 80), (url.searchParams.get('by') || '').slice(0, 80)) }); }
    catch (e) { console.error(e); return json({ error: 'no_search' }, 502); }
  }
  if (/^(albums|artists|cover)(\/|$)/.test(path) && !write) {
    if (!owner && !await mayRead(req, env)) return json({ error: 'signed_out' }, 401);
    const q = k => url.searchParams.get(k) || '', id = (path.match(/^albums\/(\d{1,15})$/) || [])[1];
    return path === 'cover' ? artwork(q('u'), !!q('big')) : id ? albumSongs(id, q('c')) : path === 'artists' ? artists(q('q')) : albums(q('q'));
  }
  if (path === 'songs' && !write) return owner || await mayRead(req, env) ? songs(url.searchParams.get('q') || '') : json({ error: 'signed_out' }, 401);
  // B-Sides whose photo has no place in an album yet, and the tracks there are.
  if (path === 'shelf' && !write) return owner || await mayFill(req, env) || await mayRead(req, env) ? json(await store(env).shelf()) : json({ error: 'signed_out' }, 401);
  if (!write) return json({ error: 'not_found' }, 404);
  const spot = path.match(/^shelf\/([A-Za-z0-9-]{1,63})$/);
  if (spot && req.method === 'POST' && (owner || await mayFill(req, env))) {
    const want = await req.json().catch(() => null);
    const x = want && typeof want === 'object' ? await store(env).shelve(spot[1], want) : { error: 'bad_data' };
    return json(x, x.error ? { not_found: 404, filed: 409 }[x.error] || 400 : 200);
  }
  if (!owner) return json({ error: 'signed_out' }, 401);

  if (path === 'songs/follow' && req.method === 'POST') {
    const { from } = await req.json().catch(() => ({}));
    if (typeof from !== 'string' || !PLAYLIST.test(from)) return json({ error: 'no_playlist' }, 400);
    try { const data = await follow(env, from); return data ? json({ data }) : json({ error: 'changed' }, 409); }
    catch (e) { console.error(e); return json({ error: 'no_playlist', why: String(e.message || e).slice(0, 200) }, 502); }
  }
  if (path === 'photo' && req.method === 'POST') {
    const file = await req.arrayBuffer(), top = new Uint8Array(file.slice(0, 3));
    if (file.byteLength > 10e6 || top[0] !== 0xff || top[1] !== 0xd8 || top[2] !== 0xff) return json({ error: 'not_a_jpeg' }, 400);
    const id = crypto.randomUUID();
    await store(env).save(id, file);
    return json({ id });
  }
  let m = path.match(/^photo\/([0-9a-f-]{36})$/);
  if (m && req.method === 'DELETE') { await rows(env, 'DELETE FROM files WHERE id = ?', m[1]); return json({ ok: true }); }

  // Where to call Claude. An empty body forgets it.
  if (path === 'call' && req.method === 'PUT') {
    const x = await req.json().catch(() => null), to = x && { url: String(x.url || '').trim(), token: String(x.token || '').trim() };
    if (to && (!CALL.test(to.url) || !/^[\x21-\x7e]{20,500}$/.test(to.token))) return json({ error: 'bad_data' }, 400);
    const why = await store(env).setCall(to);
    return why ? json({ error: 'no_answer', why }, 502) : json({ ok: true, usually: await store(env).usually() });
  }
  // The owner's own English for the pieces of a page.
  m = path.match(/^english\/([A-Za-z0-9-]{1,64})$/);
  if (m && req.method === 'POST') {
    const mine = await req.json().catch(() => null);
    if (!Array.isArray(mine) || mine.length > 500 || !mine.every(e => Array.isArray(e) && e.length === 2 && e.every(t => typeof t === 'string' && t.length < 20000))) return json({ error: 'bad_data' }, 400);
    return json({ docs: await store(env).reword(m[1], mine.map(([zh, en]) => [zh, en.trim()])) });
  }

  m = path.match(/^doc\/([a-z]+)\/([A-Za-z0-9-]{1,64})$/);
  if (m && LISTS.includes(m[1])) {
    if (req.method === 'DELETE') { await rows(env, 'DELETE FROM docs WHERE list = ? AND id = ?', m[1], m[2]); return json({ ok: true }); }
    if (req.method === 'PUT') {
      const text = await req.text();
      let data; try { data = JSON.parse(text); } catch {}
      if (text.length > 500000 || !data || typeof data !== 'object' || Array.isArray(data)) return json({ error: 'bad_data' }, 400);
      let side; // a B-Side as it was
      if (['diary', 'private'].includes(m[1])) {
        const was = (await rows(env, "SELECT data FROM docs WHERE list IN ('diary', 'private') AND id = ?", m[2]))[0];
        side = was && JSON.parse(was.data);
        data = settle(data, side);
        if (filed(side)) data.filed = side.filed;
      }
      if (PAGES.includes(m[1])) {
        const was = (await rows(env, 'SELECT data FROM docs WHERE list = ? AND id = ?', m[1], m[2]))[0];
        data = keepEnglish(data, was && JSON.parse(was.data));
      }
      await rows(env, 'INSERT INTO docs (list, id, data) VALUES (?, ?, ?) ON CONFLICT (list, id) DO UPDATE SET data = excluded.data', m[1], m[2], JSON.stringify(data));
      if (filed(side)) await store(env).keepUp(m[2], m[1], side);
      if (FOREIGN.includes(`'${m[1]}'`)) await store(env).english(data, m[1]);
      return json({ ok: true, data, usually: await store(env).usually() });
    }
  }
  return json({ error: 'not_found' }, 404);
}

// ---------- finding songs and albums ----------
// For the studio only: Apple Music's own pages, asked from here so the page itself talks to nobody but Apple's player.
// The songs, albums and artists come from the data inside those pages, as the songs chart does further down. Apple's older open search (itunes.apple.com) turns
// this site away more often than not, so it is only asked when a page can't be read.
function songPath(s) { // the same in the page
  const m = String(s ?? '').match(/^(?:.*?https?:\/\/(?:embed\.|geo\.)?(?:music|itunes)\.apple\.com\/)?(?:([a-z]{2})\/)?(album|song)\/(?:([^\/?#\s]+)\/)?(?:id)?(\d+)\/?(?:\?([^#\s]*))?/s);
  if (!m) return null;
  const i = new URLSearchParams(m[5] || '').get('i'), slug = (m[3] || '-').replace(/[^\w%.~-]/g, '') || '-';
  if (m[2] === 'album' && !/^\d+$/.test(i || '')) return null;
  return `${m[1] || 'us'}/${m[2]}/${slug}/${m[4]}${m[2] === 'album' ? '?i=' + i : ''}`;
}
async function apple(ask) {
  const get = () => fetch('https://itunes.apple.com/' + ask, { signal: AbortSignal.timeout(6000), cf: { cacheTtlByStatus: { '200-299': 86400, '300-599': 0 }, cacheEverything: true } });
  let r = await get();
  if (!r.ok) { await new Promise(go => setTimeout(go, 700)); r = await get(); } // Apple turns some searches away and answers the next
  if (!r.ok) throw new Error('Apple answered ' + r.status);
  return (await r.json()).results || [];
}
async function applePage(path) {
  const r = await fetch('https://music.apple.com/' + path, { headers: { 'user-agent': 'Mozilla/5.0', 'accept-language': 'en' }, signal: AbortSignal.timeout(9000) });
  if (!r.ok) throw new Error('Apple Music answered ' + r.status);
  const parts = sectionsIn(await r.text());
  if (!parts) throw new Error('Nothing to read on the page');
  return parts;
}
const lookFor = q => applePage('au/search?' + new URLSearchParams({ term: q.slice(0, 120) }));
const itemsOf = (parts, kind, ends) => parts.filter(x => x.itemKind === kind && String(x.id).endsWith(ends)).flatMap(x => x.items || []);
const named = l => (l || []).map(x => x.title).filter(Boolean).join(', ');
// Apple calls her Yanzi Sun, Kody calls her Stefanie Sun. Every other name and title stays as Apple writes it, in Chinese too.
const herName = a => String(a || '').replace(/\bYanzi Sun\b|[孙孫]燕姿/gi, 'Stefanie Sun');
const shopIn = u => String(u || '').match(/com\/([a-z]{2})\//)?.[1] || 'au';
const artOf = x => { const u = String(x.artwork?.dictionary?.url || '').replace(/\{w\}x\{h\}[a-z]{2}\.(?:\{f\}|jpg)$/, '100x100bb.jpg'); return ART_AT.test(u) ? { art: u } : {}; };
const idOf = x => x.contentDescriptor?.identifiers?.storeAdamID;
async function songsAtApple(q) {
  const u = songPath(q), id = u && (u.match(/\?i=(\d+)$/) || u.match(/(\d+)$/))[1];
  if (u) return (await applePage(`${u.slice(0, 2)}/song/${id}`)).filter(x => x.itemKind === 'songDetailHeader').flatMap(x => x.items || []).map(x => ({ u: songPath(x.contentDescriptor?.url), t: x.title, a: herName(x.artists), al: x.album, ...artOf(x) })).filter(x => x.u && x.t);
  return itemsOf(await lookFor(q), 'trackLockup', '- song').slice(0, 8).map(x => ({ u: songPath(x.contentDescriptor?.url), t: x.title, a: herName(named(x.subtitleLinks)), ...artOf(x) })).filter(x => x.u && x.t);
}
async function songs(q) {
  try { return json(await songsAtApple(q)); } catch (e) { console.error(e); }
  const u = songPath(q), id = u && (u.match(/\?i=(\d+)$/) || u.match(/(\d+)$/))[1];
  const ask = u ? 'lookup?' + new URLSearchParams({ id, country: u.slice(0, 2) }) : 'search?' + new URLSearchParams({ term: q.slice(0, 120), country: 'au', media: 'music', entity: 'song', limit: '8' });
  try {
    const found = await apple(ask);
    return json(found.filter(x => x.kind === 'song').map(x => ({ u: songPath(x.trackViewUrl), t: x.trackName, a: herName(x.artistName), al: x.collectionName, ...(ART_AT.test(x.artworkUrl100) ? { art: x.artworkUrl100 } : {}) })).filter(x => x.u));
  } catch (e) { console.error(e); return json({ error: 'no_search' }, 502); }
}

// Albums for the music wall. c is the country's shop an album was found in, art the address of its cover at Apple.
const ART_AT = /^https:\/\/is\d+-ssl\.mzstatic\.com\/image\/thumb\/[\w./-]+\/100x100bb\.jpg$/;
const headOf = parts => { // the top of an album's page
  const x = parts.find(x => x.itemKind === 'containerDetailHeaderLockup')?.items?.[0], m = String(x?.quaternaryTitle || '').match(/^(?:(.*?)\s*·\s*)?(\d{4})$/);
  return x && { t: x.title, a: herName(named(x.subtitleLinks)), y: m?.[2] || '', g: m?.[1] || '', n: x.trackCount || 0, ...artOf(x) };
};
async function albumsAtApple(link, c, q) {
  if (link) { const x = headOf(await applePage(`${c}/album/${link}`)); return x?.art ? [{ id: +link, c, ...x }] : []; }
  return itemsOf(await lookFor(q), 'squareLockup', '- album').slice(0, 8).map(x => ({ id: +idOf(x), c: shopIn(x.contentDescriptor?.url), t: named(x.titleLinks), a: herName(named(x.subtitleLinks)), y: '', g: '', n: x.trackCount || 0, ...artOf(x) })).filter(x => x.id && x.t && x.art);
}
// Artists with the portrait Apple Music shows for them.
async function artists(q) {
  try { return json(itemsOf(await lookFor(q), 'bubbleLockup', '- artist').slice(0, 8).map(x => ({ id: +idOf(x), t: '', a: herName(x.title), ...artOf(x) })).filter(x => x.id && x.a && x.art)); }
  catch (e) { console.error(e); return json({ error: 'no_search' }, 502); }
}
async function albums(q) {
  const link = q.match(/https?:\/\/(?:geo\.)?(?:music|itunes)\.apple\.com\/(?:([a-z]{2})\/)?album\/(?:[^\/?#\s]+\/)?(?:id)?(\d+)/), c = link ? link[1] || 'us' : 'au';
  try { return json(await albumsAtApple(link?.[2], c, q)); } catch (e) { console.error(e); }
  const ask = link ? 'lookup?' + new URLSearchParams({ id: link[2], country: c }) : 'search?' + new URLSearchParams({ term: q.slice(0, 120), country: c, media: 'music', entity: 'album', limit: '8' });
  try {
    const found = await apple(ask);
    return json(found.filter(x => x.collectionType === 'Album' && ART_AT.test(x.artworkUrl100)).map(x => ({ id: x.collectionId, c, t: x.collectionName, a: herName(x.artistName), y: String(x.releaseDate || '').slice(0, 4), g: x.primaryGenreName || '', n: x.trackCount || 0, art: x.artworkUrl100 })));
  } catch (e) { console.error(e); return json({ error: 'no_search' }, 502); }
}
// What the back of an album says: year, genre and its songs in order.
async function albumSongs(id, c) {
  try {
    const parts = await applePage(`${/^[a-z]{2}$/.test(c) ? c : 'au'}/album/${id}`), { y, g } = headOf(parts) || {};
    const tr = parts.filter(x => x.itemKind === 'trackLockup' && String(x.id).startsWith('track-list')).flatMap(x => x.items || []).sort((a, b) => a.discNumber - b.discNumber || a.trackNumber - b.trackNumber).map(x => x.title).filter(Boolean);
    if (tr.length) return json({ y, g, tr });
  } catch (e) { console.error(e); }
  try {
    const found = await apple('lookup?' + new URLSearchParams({ id, entity: 'song', country: /^[a-z]{2}$/.test(c) ? c : 'au', limit: '200' }));
    return json({ tr: found.filter(x => x.kind === 'song').sort((a, b) => a.discNumber - b.discNumber || a.trackNumber - b.trackNumber).map(x => x.trackName) });
  } catch (e) { console.error(e); return json({ error: 'no_search' }, 502); }
}
async function artwork(u, big) {
  if (!ART_AT.test(u)) return json({ error: 'not_found' }, 404);
  try {
    const r = await fetch(u.replace(/100x100bb\.jpg$/, big ? '1200x1200bb.jpg' : '160x160bb.jpg'), { signal: AbortSignal.timeout(9000) });
    if (!r.ok || !/^image\/jpeg/.test(r.headers.get('content-type') || '')) throw new Error('Apple answered ' + r.status);
    return new Response(r.body, { headers: { 'content-type': 'image/jpeg', 'x-content-type-options': 'nosniff', 'cache-control': 'private, max-age=3600' } });
  } catch (e) { console.error(e); return json({ error: 'no_cover' }, 502); }
}

// ---------- the songs chart follows a playlist ----------
// tracklists/songs keeps the address of a public Apple Music playlist in `from`. The site reads it a few times a day (triggers in wrangler.jsonc) and whenever the
// owner asks in the studio. Apple has no open service for this, so the songs come from the data inside the playlist's own page. If the page can't be read or looks
// different one day, the last list stays up. `at` is when it was last read, `id` the song at Apple and `art` where its cover came from, so only new songs are looked up.
// A song has two pictures, `sm` for the page and `asset` for when it is opened, and what the back of its sleeve says: al (album), y (year), g (genre), ms (length), by (writers).
// A visit to this code may fetch fifty things at most, so when many songs are new, their years and big pictures come in over a few readings. Until then the small picture stands in.
const PLAYLIST = /^https:\/\/music\.apple\.com\/[a-z]{2}\/playlist\/(?:[^\/?#\s]+\/)?pl\.[\w.-]{5,80}/;
const COVER = /^https:\/\/is\d+-ssl\.mzstatic\.com\/image\/thumb\/[\w.\/%-]+\/\{w\}x\{h\}[a-z]{2}\.\{f\}$/;
function sectionsIn(html) {
  const at = html.indexOf('id="serialized-server-data"'), from = html.indexOf('>', at) + 1, to = html.indexOf('</script>', from);
  if (at < 0 || to < 0) return null;
  const j = JSON.parse(html.slice(from, to));
  return (Array.isArray(j) ? j : j?.data || []).flatMap(x => x?.data?.sections || []);
}
function songsIn(html) {
  return (sectionsIn(html) || []).filter(x => x.itemKind === 'trackLockup').flatMap(x => x.items || []).map(x => {
    let t = tidy(x.title).trim().replace(/\bYanzi Sun\b/g, 'Stefanie Sun'), a = herName(tidy(x.artistName).trim());
    if (t.length > 60) t = t.replace(/\s*[(\[]feat\.[^)\]]*[)\]]/i, ''); // some songs name forty guests
    if (a.length > 70) { const l = a.split(', '); if (l.length > 3) a = l.slice(0, 3).join(', ') + ' and more'; }
    const u = x.artwork?.dictionary?.url, id = String(x.contentDescriptor?.identifiers?.storeAdamID || ''), al = tidy(x.tertiaryLinks?.[0]?.title).trim(), ms = Math.round(+x.duration) || 0;
    let by = tidy(x.composer).trim();
    const pens = by.split(/, | & /);
    if (pens.length > 4) by = pens.slice(0, 3).join(', ') + ' and more';
    return { t: clip(t, 120), a: clip(a, 120), ...(/^\d{1,20}$/.test(id) ? { id } : {}), ...(al ? { al: clip(al.length > 90 ? al.replace(/\s*[(\[]feat\.[^)\]]*[)\]]/i, '') : al, 120) } : {}), ...(ms > 0 && ms < 36e5 ? { ms } : {}), ...(by ? { by: clip(by, 120) } : {}), ...(COVER.test(u) ? { art: u } : {}) };
  }).filter(x => x.t).slice(0, 25);
}
async function about(shop, id) {
  try {
    const r = await fetch(`https://music.apple.com/${shop}/song/${id}`, { headers: { 'user-agent': 'Mozilla/5.0', 'accept-language': 'en' }, signal: AbortSignal.timeout(15000) });
    if (!r.ok) throw new Error('Apple answered ' + r.status);
    // The page is long and the head comes first, so the rest is never fetched.
    const it = r.body.getReader(), read = new TextDecoder();
    let head = '';
    while (head.length < 6e4 && !head.includes('</head>')) { const { done, value } = await it.read(); if (done) break; head += read.decode(value, { stream: true }); }
    it.cancel().catch(() => {});
    const y = head.match(/music:release_date" content="(\d{4})-/)?.[1], kinds = JSON.parse(head.match(/"genre":(\["[^\]]*\])/)?.[1] || '[]'), g = clip(tidy(kinds.find(k => k !== 'Music')), 60);
    if (!y) throw new Error('No date on the page');
    return { y, ...(g ? { g } : {}) };
  } catch (e) { console.error('No year or genre', e); return null; }
}
async function follow(env, link) {
  const read = async () => (await rows(env, "SELECT data FROM docs WHERE list = 'tracklists' AND id = 'songs'"))[0]?.data, text = await read(), was = JSON.parse(text || '{}');
  const from = (link || was.from || '').match(PLAYLIST)?.[0];
  if (!from) return null;
  const r = await fetch(from, { headers: { 'user-agent': 'Mozilla/5.0', 'accept-language': 'en' }, signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error('Apple answered ' + r.status);
  const found = songsIn(await r.text());
  if (!found.length) throw new Error('No songs on the page');
  const old = Array.isArray(was.list) ? was.list : [], made = [], facts = new Map(old.filter(q => q.id && q.y).map(q => [q.id, { y: q.y, ...(q.g ? { g: q.g } : {}) }]));
  // The playlist doesn't say when a song came out or what kind it is. The head of the song's own page does. Without it those two lines stay away until the next reading.
  const shop = from.match(/com\/([a-z]{2})\//)[1], bare = found.filter(x => x.id && !facts.has(x.id));
  let left = 48 - found.filter(x => x.art && !old.some(q => q.art === x.art && q.sm)).length;
  const ask = bare.slice(0, left >> 1); // two each, since Apple answers with the page's full address first
  left -= ask.length * 2;
  await Promise.all(ask.map(async x => { const f = await about(shop, x.id); if (f) facts.set(x.id, f); }));
  const get = async (art, px) => {
    try {
      const p = await fetch(art.replace('{w}x{h}', `${px}x${px}`).replace('{f}', 'jpg'), { signal: AbortSignal.timeout(9000) }), file = p.ok ? await p.arrayBuffer() : null, top = new Uint8Array(file?.slice(0, 2) || 0);
      if (!file || file.byteLength > 2e6 || top[0] !== 0xff || top[1] !== 0xd8) throw new Error('Apple answered ' + p.status);
      const id = crypto.randomUUID();
      await store(env).save(id, file);
      made.push(id);
      return id;
    } catch (e) { console.error('No cover', e); return null; } // it is asked for again next time
  };
  let big = left;
  const list = await Promise.all(found.map(async ({ art, ...x }) => {
    const y = { ...x, ...facts.get(x.id) };
    if (!art) return y;
    const have = old.find(q => q.art === art && q.sm), whole = have && have.asset !== have.sm ? have.asset : null, more = !whole && big-- > 0;
    const [sm, l] = await Promise.all([have ? have.sm : get(art, 300), more ? get(art, 800) : whole]);
    return sm || l ? { ...y, asset: l || sm, sm: sm || l, w: 800, h: 800, art } : y;
  }));
  // Fetching takes a few seconds. If the owner changed the chart meanwhile, that wins.
  const away = async ids => { for (const id of ids) await rows(env, 'DELETE FROM files WHERE id = ?', id); };
  if (await read() !== text) { await away(made); return null; }
  const data = { from, at: Date.now(), list }, kept = new Set(list.flatMap(x => [x.asset, x.sm]));
  await rows(env, "INSERT INTO docs (list, id, data) VALUES ('tracklists', 'songs', ?) ON CONFLICT (list, id) DO UPDATE SET data = excluded.data", JSON.stringify(data));
  await away([...new Set(old.flatMap(x => [x.asset, x.sm]))].filter(id => id && !kept.has(id)));
  return data;
}

// A photo is public once something public uses it. Any other photo, such as one in a private diary entry, is only for the owner.
// Letters and labels come from visitors, so what they say never counts.
async function photo(req, env, ctx, id) {
  // The covers in The Listening Room are the same for everybody, so Cloudflare keeps a copy near the visitor. Only those: a photo of Kody's can be taken back.
  const near = new Request(new URL('/_blob/' + id, req.url)), kept = await caches.default.match(near);
  if (kept) return kept;
  // One question to the store for both the rule and the picture. Two would double the wait for visitors far away from it.
  const used = "EXISTS (SELECT 1 FROM docs WHERE list NOT IN ('private', 'inbox', 'letters', 'bootlegs', 'demos') AND instr(data, ?1))";
  const cover = "EXISTS (SELECT 1 FROM docs WHERE list = 'tracklists' AND id IN ('wall', 'artists', 'songs') AND instr(data, ?1))";
  let parts = await rows(env, `SELECT data, ${cover} AS cover FROM files WHERE id = ?1 AND ${used} ORDER BY part`, id);
  const open = parts.length > 0;
  if (!open && await mayRead(req, env)) parts = await rows(env, 'SELECT data FROM files WHERE id = ? ORDER BY part', id);
  if (!parts.length) return new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } });
  // What is under an id never changes: a new picture gets a new one. So browsers may keep it.
  const out = new Response(new Blob(parts.map(x => x.data)), { headers: { 'content-type': 'image/jpeg', 'x-content-type-options': 'nosniff', 'cache-control': open ? 'public, max-age=31536000, immutable' : 'private, no-store' } });
  if (open && parts[0].cover) ctx.waitUntil(caches.default.put(near, out.clone()));
  return out;
}

// ---------- link previews ----------
// Apps that show a preview read only the page's head and run no scripts, so each address gets its own title, text and picture here.
const ALBUMS = {
  'somewhere-else': ['Somewhere Else', 'Places I’ve been, and places I’m still thinking about.'],
  'planet-nasa': ['Planet NASA', 'Her world. I just pay the bills.'],
  'little-things': ['Little Things', 'Nothing extraordinary. Just things I want to remember.'],
  'in-good-company': ['In Good Company', 'The people who make anywhere feel like home.'],
};
// Chat apps keep a picture by its address, so a new drawing needs a new number here.
const ART = '?v=8';
const HOME = { title: 'Kody Records', text: 'One human, one dog, zero apologies.', path: '/', img: '/thumb.jpg' + ART, w: 1200, h: 630, alt: 'Kody and NASA the border collie driving a pink car' };
const MONTHS = 'January February March April May June July August September October November December'.split(' ');
const day = s => { const [y, m, d] = String(s || '').split('-'); return d ? `${+d} ${MONTHS[m - 1]} ${y}` : ''; };
const clip = (t, n) => { const l = [...String(t || '').replace(/\s+/g, ' ').trim()]; return l.length > n ? l.slice(0, n).join('').replace(/\s\S{0,15}$/, '') + '…' : l.join(''); };
const words = p => String(p.body || '').replace(/\s*\[photo \d+\]\s*/g, ' ').trim();
const slug = t => String(t || '').normalize('NFKD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 50).replace(/^-|-$/g, ''); // the same in the page
const sleeve = (id, alt) => ({ img: `/cards/${id}.jpg${ART}`, w: 1200, h: 630, alt });
// The small copy (900 pixels at most) keeps the picture under the size WhatsApp accepts.
function cover(x, title) {
  const w = +x.w || 1, h = +x.h || 1, k = x.sm ? Math.min(1, 900 / Math.max(w, h)) : 1;
  return { img: '/_blob/' + (x.sm || x.asset), w: Math.round(w * k), h: Math.round(h * k), alt: x.alt || x.cap || title };
}

// What one address shows when it is shared. null: no such page. missing: the page exists, but the record is gone.
// Private B-Sides are never looked up, so their addresses say nothing.
async function preview(env, path) {
  const [a, b, more] = path.slice(1).split('/'), album = Object.hasOwn(ALBUMS, a) && ALBUMS[a];
  if (more !== undefined) return null;
  if (!b) {
    if (album) {
      const mine = (await rows(env, "SELECT data FROM docs WHERE list = 'tracklists' AND id = ?", a))[0];
      return { title: album[0], text: (mine && JSON.parse(mine.data).en) || album[1], path: '/' + a, ...sleeve(a, album[0] + ' album cover') };
    }
    if (a === 'a-sides') return { title: 'A-Sides', text: 'The longer ones. Best played loud.', path: '/a-sides', ...sleeve(a, 'A pink record labelled A-Sides') };
    if (a === 'b-sides') return { title: 'B-Sides', text: 'One line each, sometimes with a photo.', path: '/b-sides', ...sleeve(a, 'A pink record labelled B-Sides') };
    if (a === 'nasa-on-tour') return { title: 'NASA on Tour', text: 'Where she’s been, and what she did there.', path: '/nasa-on-tour', ...sleeve(a, 'A tour poster: NASA the border collie leaning out of a pink car') };
    if (a === 'fan-mail') return { title: 'Fan Mail', text: 'Write to Kody, or go straight to NASA.', path: '/fan-mail', ...sleeve(a, 'NASA the border collie carrying a letter in her mouth') };
    if (a === 'bootlegs') return { title: 'Bootlegs', text: 'Draw a record label. If Kody says yes, it gets pressed.', path: '/bootlegs', ...sleeve(a, 'NASA the border collie drawing on a record label with a pen in her mouth') };
    if (a === 'crate') return { title: 'The Crate', text: 'Every record in one box. Flick through until something looks right.', path: '/crate', ...sleeve(a, 'A wooden crate full of records') };
    if (a === 'music-wall') return { title: 'The Listening Room', text: 'Records that knew me before you did.', path: '/music-wall', ...sleeve(a, 'Picture frames on a pink wall, with NASA the border collie sitting under them') };
    if (a === 'top-artists') return { title: 'The Carpool', text: 'Everyone who has sung me home.', path: '/top-artists', ...sleeve('music-wall', 'Picture frames on a pink wall, with NASA the border collie sitting under them') };
    if (a === 'top-songs') return { title: 'Still Humming', text: 'It changes when I do.', path: '/top-songs', ...sleeve('music-wall', 'Picture frames on a pink wall, with NASA the border collie sitting under them') };
    if (a === 'credits') return { title: 'Credits', text: 'Who did what on this record.', path: '/credits', ...sleeve(a, 'A black record on a pink sleeve, signed Kody on the label') };
    return ['', 'home', 'about', 'albums', 'contact'].includes(a) ? { ...HOME, path: a === 'home' ? '/' : '/' + a } : null;
  }
  const gone = { ...HOME, missing: true };
  // A month of B-Sides, /b-sides/december-2026: made from their dates, as in the page.
  const [, name, year] = (a === 'b-sides' && b.match(/^([a-z]+)-(\d{4})$/)) || [], m = MONTHS.findIndex(x => x.toLowerCase() === name);
  if (m >= 0) {
    const l = (await rows(env, "SELECT data FROM docs WHERE list = 'diary' AND substr(json_extract(data, '$.date'), 1, 7) = ?", `${year}-${String(m + 1).padStart(2, '0')}`)).map(x => forVisitors(JSON.parse(x.data))).filter(Boolean);
    return l.length ? { title: `${MONTHS[m]} ${year}`, text: `A month of B-Sides, ${l.length} track${l.length > 1 ? 's' : ''}.`, path, ...sleeve('b-sides', 'A pink record labelled B-Sides') } : gone;
  }
  // A month of letters or labels, /fan-mail/december-2026. Which month a day belongs to depends on the visitor's own clock, so the ends are taken wide.
  const post = { 'fan-mail': ['letters', 'Letters to Kody and NASA.', 'NASA the border collie carrying a letter in her mouth'], bootlegs: ['bootlegs', 'Record labels drawn by visitors.', 'NASA the border collie drawing on a record label with a pen in her mouth'] };
  if (Object.hasOwn(post, a)) {
    const [, word, y] = b.match(/^([a-z]+)-(\d{4})$/) || [], n = MONTHS.findIndex(x => x.toLowerCase() === word), [list, text, alt] = post[a];
    if (n < 0) return null;
    const l = await rows(env, "SELECT 1 FROM docs WHERE list = ? AND json_extract(data, '$.at') >= ? AND json_extract(data, '$.at') < ? LIMIT 1", list, Date.UTC(y, n, 1) - 14 * 36e5, Date.UTC(y, n + 1, 1) + 12 * 36e5);
    return l.length ? { title: `${MONTHS[n]} ${y}, ${a === 'bootlegs' ? 'Bootlegs' : 'Fan Mail'}`, text, path, ...sleeve(a, alt) } : gone;
  }
  if (album && b === 'loose-photos') {
    const l = await rows(env, `SELECT data FROM docs p WHERE list = 'photos' AND json_extract(data, '$.album') = ?
      AND NOT EXISTS (SELECT 1 FROM docs r WHERE r.list = 'records' AND r.id = json_extract(p.data, '$.rec')) ORDER BY json_extract(data, '$.at') LIMIT 1`, a);
    return l.length ? { title: 'Loose photos', text: album[0], path, ...cover(inItsEnglish(JSON.parse(l[0].data)), album[0]) } : gone;
  }
  const list = album ? 'records' : { 'a-sides': 'posts', 'b-sides': 'diary' }[a];
  if (!list) return null;
  const found = (await rows(env, 'SELECT id, data FROM docs WHERE list = ? AND substr(id, -6) = ?', list, b.slice(-6)))[0];
  if (!found) return gone;
  const p = (list === 'diary' ? forVisitors : inItsEnglish)(JSON.parse(found.data)), at = (dir, name) => `/${dir}/${[slug(name), found.id.slice(-6)].filter(Boolean).join('-')}`;
  if (!p) return gone; // it isn't in English yet
  if (list === 'records') {
    const home = Object.hasOwn(ALBUMS, p.album) ? p.album : a, name = ALBUMS[home][0];
    const l = (await rows(env, "SELECT data FROM docs WHERE list = 'photos' AND json_extract(data, '$.rec') = ? ORDER BY json_extract(data, '$.at')", found.id)).map(x => inItsEnglish(JSON.parse(x.data)));
    const pic = l.find(x => x.asset === p.cover) || l[0];
    return { title: p.title || name, text: clip(p.body, 160) || [name, p.place?.name, day(p.date)].filter(Boolean).join(', '), path: at(home, p.title), ...(pic ? cover(pic, p.title) : sleeve(home, name + ' album cover')) };
  }
  const pic = Array.isArray(p.photos) && p.photos.find(x => x?.asset), line = words(p);
  if (list === 'posts') return { title: p.title || 'A-Side', text: clip(line, 160) || `A-Side, ${day(p.date)}`, path: at(a, p.title), ...(pic ? cover(pic, p.title) : sleeve(a, 'A pink record labelled A-Sides')) };
  return { title: p.title || clip(line, 90) || 'B-Side', text: ['B-Side', day(p.date)].filter(Boolean).join(', '), path: at(a, p.title || line), ...(pic ? cover(pic, p.title || clip(line, 90)) : sleeve(a, 'A pink record labelled B-Sides')) };
}
// Only a request knows the site's own domain, and previews need full addresses.
const head = (c, url) => ({
  title: c.title === HOME.title ? c.title : c.title + ' | ' + HOME.title,
  url: url.origin + c.path,
  tags: {
    description: c.text, 'og:type': c.path === '/' ? 'website' : 'article', 'og:title': c.title, 'og:description': c.text, 'og:url': url.origin + c.path,
    'og:image': url.origin + c.img, 'og:image:width': String(c.w), 'og:image:height': String(c.h), 'og:image:alt': String(c.alt || c.title),
  },
});

async function page(req, env, url) {
  // If the store can't answer, the page still opens, with the site's own preview.
  const c = await preview(env, url.pathname).catch(e => { console.error(e); return HOME; });
  if (!c) return null;
  const h = head(c, url), front = url.pathname === '/';
  const found = await env.ASSETS.fetch(front ? req : new Request(url.origin + '/', { method: req.method }));
  const out = new HTMLRewriter()
    .on('head > title', { element(e) { e.setInnerContent(h.title); } })
    .on('head > link[rel="canonical"]', { element(e) { e.setAttribute('href', h.url); } })
    .on('head > meta', { element(e) { const v = h.tags[e.getAttribute('property') || e.getAttribute('name')]; if (v !== undefined) e.setAttribute('content', v); } })
    .transform(new Response(found.body, { status: c.missing ? 404 : found.status, headers: found.headers }));
  if (!front) out.headers.delete('etag'); // the file is the same for every address, what is written into it isn't
  return out;
}

export default {
  // Set off by the clock (triggers in wrangler.jsonc).
  async scheduled(event, env) {
    try { const d = await follow(env); console.log(d ? `The songs chart has ${d.list.length} songs` : 'The songs chart follows no playlist'); }
    catch (e) { console.error('The songs chart stays as it was:', e); }
  },
  async fetch(req, env, ctx) {
    const url = new URL(req.url), read = req.method === 'GET' || req.method === 'HEAD';
    try {
      if (url.pathname.startsWith('/api/')) return await api(req, env, url);
      const m = url.pathname.match(/^\/_blob\/([0-9a-f-]{36})$/);
      if (m && read) return await photo(req, env, ctx, m[1]);
      const q = url.pathname.match(/^\/_label\/([A-Za-z0-9-]{1,64})$/);
      if (q && read) return await labelPicture(req, env, q[1]);
      // The one address where the site can be edited: the same page, for the signed-in owner only.
      if (/^\/(admin|studio)\/?$/i.test(url.pathname) && req.method === 'GET') {
        const to = !await isOwner(req, env) ? '/login' : url.pathname === '/admin' ? '' : '/admin';
        if (to) return new Response(null, { status: 302, headers: { location: to, 'cache-control': 'no-store' } });
        const found = await env.ASSETS.fetch(new Request(url.origin + '/')), page = new Response(found.body, found);
        page.headers.set('cache-control', 'no-store'); page.headers.delete('etag'); page.headers.set('x-robots-tag', 'noindex');
        return page;
      }
      // The car radio made room for the music wall.
      if (url.pathname === '/radio' && read) return Response.redirect(url.origin + '/music-wall', 301);
      const found = read && await page(req, env, url);
      if (found) return found;
      // A mistyped page address goes home.
      if (req.method === 'GET' && (req.headers.get('accept') || '').includes('text/html')) return Response.redirect(url.origin + '/', 302);
      return new Response('Not found', { status: 404 });
    } catch (e) {
      console.error(e);
      return json({ error: 'server' }, 500);
    }
  },
};
