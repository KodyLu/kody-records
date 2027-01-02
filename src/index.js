// Kody Records on Cloudflare Workers.
// Pages come from /public. Everything the owner adds, photo files included, lives in one SQLite store (a Durable Object), so a deploy has nothing else to set up.
// One owner, one password (the ADMIN_PASSWORD secret). Private diary entries only ever leave the server for the owner.
// Visitors can do four things: post a letter, which waits in 'inbox' until the owner moves it to 'letters'; send a drawn record label, which waits in 'demos' until
// the owner moves it to 'bootlegs'; reply to an A-Side or a B-Side, which waits in 'queue' until the owner moves it to 'replies'; and give NASA a treat, which adds one to a number.
// Apart from that, the site writes down each visit for the owner: see "the visitors' log".

import { DurableObject } from 'cloudflare:workers';
import DRAWN from './drawn.js';
import { forget, held, hold, looked, unseen } from './look.js';
import { announce, arrived, drop, original, parcels, part, PART, pressed, sweep, tables } from './press.js';

const LISTS = ['tracklists', 'records', 'posts', 'photos', 'diary', 'private', 'tour', 'letters', 'inbox', 'bootlegs', 'demos', 'replies', 'queue'];
const HIDDEN = "('private', 'inbox', 'demos', 'queue', 'originals')"; // lists that only the owner may read. 'originals' is not in LISTS: only the site itself writes it, see look.js
const FOREIGN = "('inbox', 'letters', 'demos', 'bootlegs', 'queue', 'replies', 'diary', 'records', 'posts', 'photos', 'tour')"; // lists whose Chinese is put into English
const PAGES = ['records', 'posts', 'photos', 'tour']; // those of them that keep their English piece by piece, see `pieces`
const ELSEWHERE = /^\s*(INSERT INTO|UPDATE|DELETE FROM) (tries|visits|files|parcels|parcel_files)\b/; // writes that leave docs as it is
const DAY = 86400, STAY = 30 * DAY;
const KEPT = 90; // days a visit stays in the visitors' log
const QUIET = 10 * 60e3, AGAIN = [2, 5, 15, 60]; // between two emails about letters, in milliseconds; and when one couldn't be sent, the minutes before each new try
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
    tables(ctx.storage.sql);
    for (const k of ['call', 'called', 'pass', 'chinese']) ctx.storage.kv.delete(k); // from when the site could call Claude, or did the translating
  }
  // The last reading of the weather (readSky): kept beside docs, so a new one doesn't drop the copy in memory.
  sky(now) { if (now) this.ctx.storage.kv.put('sky', now); return this.ctx.storage.kv.get('sky') || null; }
  // Every change to docs has to come through here: it also drops the copy in memory, see `everyone`. Only a write that names another table leaves it alone.
  rows(sql, ...values) {
    if (!/^\s*SELECT\b/.test(sql) && !ELSEWHERE.test(sql)) this.kept = null;
    return this.ctx.storage.sql.exec(sql, ...values).toArray();
  }
  // Everything visitors may ask about, read once and then kept in memory until something changes or the store goes to sleep. Cloudflare counts every row that is looked
  // at, five million a day on the free plan, and the site stops when they are used up. So what each photo or page view needs is looked up here and never searched for in docs.
  // `open` holds the photos that something public uses. Any other photo, such as one in a private B-Side or one that nobody has looked at, is only for the owner.
  // Letters, labels and replies come from visitors, so what they say never counts. Not to be called inside a transaction: if that is undone, this would stay.
  everyone() {
    if (this.kept) return this.kept;
    const docs = {}, open = new Set(), covers = new Set();
    for (const { list, id, data } of this.rows(`SELECT list, id, data FROM docs WHERE list NOT IN ${HIDDEN}`)) {
      const x = JSON.parse(data), ids = data.match(/[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}/g) || [];
      (docs[list] ||= []).push({ id, data: x });
      if (['letters', 'bootlegs', 'replies'].includes(list) || (list === 'diary' && x.wait != null)) continue; // wait: see look.js
      for (const i of ids) open.add(i);
      if (list === 'tracklists' && ['wall', 'artists', 'songs'].includes(id)) for (const i of ids) covers.add(i);
    }
    return (this.kept = { docs, open, covers, all: '' });
  }
  // The whole site as visitors get it, ready to send.
  all() { const k = this.everyone(); return (k.all ||= JSON.stringify(sorted(Object.entries(k.docs).flatMap(([list, l]) => l.map(x => ({ list, ...x }))), false))); }
  // The same with a mark that changes with what is in it. Whoever names the marks of the copies they have gets only the mark when one of them is still right.
  allNew(have) {
    const body = this.all(), k = this.everyone();
    if (!k.mark) { let a = 0x811c9dc5, b = 0x1000193; for (let i = 0; i < body.length; i++) { const c = body.charCodeAt(i); a = Math.imul(a ^ c, 0x01000193); b = Math.imul(b ^ c, 0x5bd1e995) ^ (b >>> 15); } k.mark = body.length.toString(36) + '-' + (a >>> 0).toString(36) + (b >>> 0).toString(36); }
    return have.includes(k.mark) ? { mark: k.mark } : { mark: k.mark, body };
  }
  photo(id) {
    const { open, covers } = this.everyone();
    return open.has(id) ? { cover: covers.has(id), parts: this.rows('SELECT data FROM files WHERE id = ? ORDER BY part', id).map(x => x.data) } : null;
  }
  find(path, lang) { return find(this.everyone().docs, path, lang); }
  map() { return atlas(this.everyone().docs); }
  // How often one network may do something in a day. Turned-away requests write nothing, and old rows, addresses included, go after a day.
  allow(who, most) {
    const now = Math.floor(Date.now() / 1000);
    this.rows('DELETE FROM tries WHERE since < ?', now - DAY);
    if ((this.rows('SELECT n FROM tries WHERE ip = ?', who)[0]?.n || 0) >= most) return false;
    this.rows('INSERT INTO tries (ip, n, since) VALUES (?, 1, ?) ON CONFLICT (ip) DO UPDATE SET n = n + 1', who, now);
    return true;
  }
  treat(net) {
    // Ten a day each is kept by the visitor's own browser. This only stops a machine: a thousand a day from one network is far more than a houseful or an office of people give.
    if (!this.allow('treat:' + net, 1000)) return 0;
    const was = this.kept, { n } = this.rows(`INSERT INTO docs (list, id, data) VALUES ('tracklists', 'treats', '{"n":1}')
      ON CONFLICT (list, id) DO UPDATE SET data = json_object('n', coalesce(json_extract(data, '$.n'), 0) + 1) RETURNING json_extract(data, '$.n') AS n`)[0];
    // A treat only changes this number, so the copy in memory can stay.
    const till = was?.docs.tracklists?.find(x => x.id === 'treats');
    if (till) { till.data = { n }; was.all = was.mark = ''; this.kept = was; }
    return n;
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
    return '';
  }
  // A reply to an A-Side or a B-Side. It has to be one that visitors can see.
  reply(net, data) {
    const { docs } = this.everyone(), on = l => (docs[l] || []).find(x => x.id === data.of)?.data, a = on('posts'), b = on('diary');
    if (!(a && inItsEnglish(a)) && !(b && forVisitors(b))) return 'gone';
    if (this.rows("SELECT count(*) AS n FROM docs WHERE list = 'queue'")[0].n >= 200) return 'full';
    if (!this.allow('reply:' + net, 10)) return 'wait';
    this.rows("INSERT INTO docs (list, id, data) VALUES ('queue', ?, ?)", crypto.randomUUID(), JSON.stringify(data));
    return '';
  }
  // The replies go with the A-Side or B-Side they are under, unless it only moved between "Everyone" and "Only me".
  unreply(of) {
    if (!this.rows("SELECT 1 FROM docs WHERE list IN ('posts', 'diary', 'private') AND id = ?", of).length) this.rows("DELETE FROM docs WHERE list IN ('replies', 'queue') AND json_extract(data, '$.of') = ?", of);
  }
  mailDue() { return Math.max(Date.now(), (this.ctx.storage.kv.get('mailed')?.on || 0) + QUIET); }
  async wake(at) {
    const set = await this.ctx.storage.getAlarm();
    if (set === null || set > at) await this.ctx.storage.setAlarm(at);
  }
  async alarm() {
    const at = await this.notify();
    if (at) await this.wake(at);
  }
  // Everything that has no English yet, for whoever writes it. `has` is the English that is there already, so that the rest can sound the same.
  waiting() {
    return { waiting: this.untranslated().map(({ list, id, data }) => {
      const x = JSON.parse(data), rec = x.rec && this.rows("SELECT data FROM docs WHERE list = 'records' AND id = ?", x.rec)[0];
      const on = x.of && this.rows("SELECT data FROM docs WHERE list IN ('posts', 'diary') AND id = ?", x.of)[0], under = on && JSON.parse(on.data);
      return { id, list, ...(x.to ? { to: x.to } : {}), ...(under ? { under: clip(under.title || under.en || under.body, 300) } : {}), ...(rec ? { record: JSON.parse(rec.data).title } : {}), ...(x.eng?.length ? { has: x.eng.map(e => e.slice(0, 2)) } : {}), pieces: wanting(list, x) };
    }) };
  }
  // Gives something its English, as pairs: [the Chinese, the English]. It only fills in what has none yet. English that is there, the owner's or not, and the Chinese stay as
  // they are, and a pair whose Chinese was changed in the meantime does nothing. Returns how many fitted, and what still waits.
  fill(id, pairs) {
    const told = new Map(pairs); let n = 0;
    for (const { list, id: at, data } of this.untranslated().filter(r => r.id === id)) {
      const x = JSON.parse(data), now = { ...x }, fits = wanting(list, x).filter(p => told.has(p.zh));
      n += fits.length;
      if (PAGES.includes(list)) now.eng = [...(x.eng || []), ...fits.map(p => [p.zh, told.get(p.zh)])];
      else for (const p of fits) if (p.what === 'name') Object.assign(now, { name: clip(told.get(p.zh), 80), signed: x.name });
        else if (p.what === 'title of a drawing') Object.assign(now, { title: clip(told.get(p.zh), 80), titled: x.title });
        else now.en = told.get(p.zh);
      if (fits.length) this.rows('UPDATE docs SET data = ? WHERE list = ? AND id = ?', JSON.stringify(now), list, at);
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
    return '';
  }
  // B-Sides whose photo nobody has looked at yet, see look.js.
  unseen() { return unseen(this); }
  // Photos from /press, see press.js.
  parcel(what, ...x) { return this.ctx.storage.transactionSync(() => ({ announce, part, arrived, parcels, original, pressed, drop, sweep })[what](this, ...x)); }
  looked(id, want) {
    return this.ctx.storage.transactionSync(() => looked(this, id, want));
  }
  // Photo files that nothing points to any more, not even a hidden list: what is left when a photo gets a new picture.
  unused() {
    const all = this.rows('SELECT data FROM docs').map(r => r.data).join('\n');
    return this.rows('SELECT id, sum(length(data)) AS bytes FROM files GROUP BY id').filter(f => !all.includes(f.id));
  }
  // Saves a B-Side, and says what it is now.
  side(list, id, data) {
    return this.ctx.storage.transactionSync(() => {
      const x = hold(this, list, id, data);
      this.rows('INSERT INTO docs (list, id, data) VALUES (?, ?, ?) ON CONFLICT (list, id) DO UPDATE SET data = excluded.data', list, id, JSON.stringify(x));
      return x;
    });
  }
  unside(list, id) { this.ctx.storage.transactionSync(() => { this.rows('DELETE FROM docs WHERE list = ? AND id = ?', list, id); forget(this, id); }); }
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
async function reply(req, env) {
  if (+req.headers.get('content-length') > 8000) return json({ error: 'bad_data' }, 400);
  const x = await req.json().catch(() => null);
  if (!x || typeof x !== 'object' || typeof x.body !== 'string' || typeof x.of !== 'string' || !/^[A-Za-z0-9-]{1,64}$/.test(x.of)) return json({ error: 'bad_data' }, 400);
  if (x.web) return json({ ok: true });
  const body = tidy(x.body).replace(/\n{3,}/g, '\n\n').trim(), name = tidy(x.name).replace(/\s+/g, ' ').trim();
  if (!body || body.length > 500 || name.length > 40) return json({ error: 'bad_data' }, 400);
  if (/https?:|www\.|\[url/i.test(body + ' ' + name)) return json({ error: 'link' }, 400);
  const no = await store(env).reply(netOf(req), { of: x.of, name, body, at: Date.now() });
  return no ? json({ error: no }, no === 'gone' ? 404 : 429) : json({ ok: true });
}
// ---------- from Chinese into English ----------
// The site is in English, but letters and the names under them may be in Chinese, and so may anything the owner writes. The site doesn't translate: it keeps what is in
// Chinese away from visitors until it has its English, and Claude writes that, see `waiting` and `fill` in the store. `body` stays what was written and `en` is the
// English, which is what everyone reads. `name` is the name in English and `signed` the one that was written; on a drawn label, `title` and `titled` are the same two.
// Visitors are only ever sent the English; the owner gets both.
// `own` means that the owner wrote that English, so it stays whatever happens to the Chinese. "Only me" B-Sides stay as they are.
const HAN = /\p{Script=Han}/u;
const chineseName = x => !x.signed && HAN.test(x.name || ''), chineseLetter = x => !x.en && HAN.test(x.body || ''); // no English yet
const chineseTitle = x => Array.isArray(x.lines) && !x.titled && HAN.test(x.title || ''); // of a drawn label
const chinese = x => chineseName(x) || chineseLetter(x) || chineseTitle(x);
// What visitors get of something: null if it has no English yet, or a photo that nobody has looked at.
function forVisitors(x) {
  if (chineseLetter(x) || chineseTitle(x) || held(x)) return null;
  const { en, own, signed, titled, filed: _, seen: __, ...rest } = x; // `filed` is from when B-Sides were also put into the albums; backups may still have it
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
  const l = [['title', x.title], ...chunks(x.body).filter((_, i) => i % 2 === 0).map(t => ['text', t.trim()]), ['back of the sleeve', x.line], ['place', x.loc], ['place', x.place?.name], ['with whom', x.with],
    ...[x, ...(Array.isArray(x.photos) ? x.photos : [])].flatMap(p => [['caption', p?.cap], ['description of a photo', p?.alt]])];
  return [...new Map(l.filter(([, t]) => typeof t === 'string' && HAN.test(t)).map(([what, zh]) => [zh, { what, zh }])).values()];
};
const missing = x => { const has = new Set((x.eng || []).map(e => e[0])); return pieces(x).filter(p => !has.has(p.zh)); };
// The same for anything: what it is, and the Chinese that has no English yet.
const wanting = (list, x) => PAGES.includes(list) ? missing(x) : [chineseLetter(x) && { what: list === 'diary' ? 'b-side' : x.of ? 'reply' : 'letter', zh: x.body }, chineseTitle(x) && { what: 'title of a drawing', zh: x.title }, chineseName(x) && { what: 'name', zh: x.name }].filter(Boolean);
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
  if (Array.isArray(x.photos)) out.photos = x.photos.map(photo);
  return out;
}
// Everything by list, as the pages want it: all of it for the owner (mine), and for visitors only what they may read.
function sorted(found, mine) {
  const out = { owner: mine, tracklists: [], records: [], posts: [], photos: [], diary: [], private: [], tour: [], letters: [], bootlegs: [], replies: [], ...(mine ? { inbox: [], demos: [], queue: [] } : {}) }, gone = new Set(); // still waiting for English
  for (const { list, id, data: x } of found) {
    let data = x;
    if (!mine && ['letters', 'bootlegs', 'replies', 'diary'].includes(list)) data = forVisitors(data);
    if (!mine && PAGES.includes(list) && !(data = inItsEnglish(data))) { gone.add(id); continue; }
    if (!data) continue;
    if (list === 'bootlegs' && !mine) { const { lines: _, ...rest } = data; data = rest; } // visitors get the picture instead, one at a time
    out[list]?.push({ id, data });
  }
  if (gone.size) out.photos = out.photos.filter(p => !gone.has(p.data.rec)); // a record's photos wait with it
  if (!mine) { const up = new Set([...out.posts, ...out.diary].map(x => x.id)); out.replies = out.replies.filter(r => up.has(r.data.of)); } // and replies are only seen where what they are under is
  return out;
}
// Something of these as it is about to be saved, next to what was there: the English of whatever stayed the same is kept.
function keepEnglish({ eng, ...x }, was) {
  const all = [...(was?.eng || []), ...(Array.isArray(eng) ? eng.filter(e => Array.isArray(e) && typeof e[0] === 'string' && typeof e[1] === 'string' && e[1]) : [])];
  const kept = pieces(x).map(p => all.find(e => e[0] === p.zh)).filter(Boolean);
  return kept.length ? { ...x, eng: kept } : x;
}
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
  const card = x => `<div style="background:#ffffff;border-radius:20px;padding:20px 22px;margin:0 0 16px"><p style="margin:0 0 10px;font-size:20px;font-weight:600">Dear ${to(x)},</p>
<p style="margin:0;font-size:17px;line-height:1.55;white-space:pre-wrap;word-break:break-word">${esc(x.en || x.body).replace(/\n/g, '<br>')}</p>${chineseLetter(x) ? `<p style="margin:14px 0 0;font-size:15px;line-height:1.5"><strong>${LATER}</strong></p>` : ''}<p style="margin:18px 0 0;border-top:1px solid #e6ddd3;padding-top:12px;font-weight:600">${esc(who(x))}</p>${x.en ? `<p style="margin:14px 0 0;font-size:15px;line-height:1.6;color:#75645a;word-break:break-word"><strong style="color:#26140c">As it was written</strong><br><span lang="zh">${esc(x.body).replace(/\n/g, '<br>')}</span></p>` : ''}</div>`;
  // the covers' line, from edge to edge, with the red dot above it: a table and borders, since mail programs leave drawings out
  const line = '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse"><tr><td style="height:64px;padding:0 34px 14px 0;border-bottom:3px solid #4a2a1b;vertical-align:bottom;text-align:right;font-size:0;line-height:0"><span style="display:inline-block;width:18px;height:18px;border-radius:50%;background:#d8613c"></span></td></tr></table>';
  return {
    from: { email: env.MAIL_FROM || 'fan-mail@kody.lu', name: 'Kody Records' }, to: env.MAIL_TO || 'me@kody.lu', subject: one ? `${title}, from ${who(l[0])}` : title,
    text: `${l.map(x => `Dear ${to(x)},\n\n${x.en || x.body}\n\n${who(x)}${x.en ? `\n\nAs it was written:\n${x.body}` : chineseLetter(x) ? `\n\n${LATER}` : ''}`).join('\n\n----------\n\n')}\n\n----------\n\n${note}\nOpen Fan Mail: ${link}\n`,
    html: `<!DOCTYPE html><html lang="en"><body style="margin:0;background:#f6f1ea">${line}<div style="max-width:520px;margin:0 auto;padding:26px 18px 36px;color:#26140c;font-family:'Allo',Helvetica,Arial,sans-serif">
<h1 style="margin:0 0 18px;font-size:30px;line-height:1.1;font-weight:600">${title}</h1>${l.map(card).join('')}<p style="margin:0 0 18px;font-size:16px;line-height:1.5">${note}</p>
<a href="${esc(link)}" style="display:inline-block;background:#26140c;color:#ffffff;border-radius:99px;padding:13px 26px;font-weight:600;text-decoration:none">Open Fan Mail</a></div></body></html>`,
  };
}

// The cover of a Bootleg, called a label here because that is what it was at first, arrives as pen lines, never as a picture: [colour, thickness, x, y, x, y, …], in whole numbers, or in tenths where it was drawn with the board zoomed in. Anything else is turned away, and what is kept is
// copied number by number, so nothing but a drawing can get in. The colours, thicknesses and limits are the same in the page. A drawing keeps the place of a colour
// in the list, so a new one goes at the end and none ever moves; the empty place is the eraser.
const INKS = ['#26140c', '#ffffff', '#d9435f', '#f28b9d', '#f0a832', '#5f8f4e', '#2f6d96', '#8f7fd6', null, '#7e4a2c', '#ffd94a', '#a6cf6b', '#7cc4ea', '#2a9d8f', '#9a928a', '#f6c9a5', '#8e2338'], PAPERS = ['#fff3d9', '#f9b4c0', '#a8d5ec', '#ffe3a6', '#cfe3c0', '#26140c', '#ffffff', '#dccff5', '#f9c79f', '#d9435f', '#24405c', '#3f6b4f'], NIBS = [5, 12, 28];
const WAXES = 6; // visitors could pick a colour for the record itself until January 2027. Every record is black now, and the number is only kept so that older drawings stay valid
const RUBBER = 8; // a line in the colour of the paper
const upTo = (v, most) => Number.isInteger(v) && v >= 0 && v <= most;
const place = v => typeof v === 'number' && v >= 0 && v <= 400 && Math.round(v * 10) / 10 === v;
function drawing(x) {
  if (!upTo(x.paper, PAPERS.length - 1) || !upTo(x.wax ?? 0, WAXES - 1) || !Array.isArray(x.lines) || !x.lines.length || x.lines.length > 400) return null;
  let points = 0, ink = false;
  for (const l of x.lines) {
    if (!Array.isArray(l) || l.length < 4 || l.length % 2 || (points += l.length / 2 - 1) > 3000) return null;
    if (!l.every((v, i) => i > 1 ? place(v) : upTo(v, i ? NIBS.length - 1 : INKS.length - 1))) return null;
    ink ||= l[0] !== RUBBER;
  }
  return ink ? { paper: x.paper, ...(x.wax ? { wax: x.wax } : {}), lines: x.lines.map(l => [...l]) } : null;
}
async function label(req, env) {
  if (+req.headers.get('content-length') > 60000) return json({ error: 'bad_data' }, 400);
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
  const paper = PAPERS[art.paper], half = v => Math.round(v * 50) / 100; // the middle of two points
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

async function api(req, env, url, ctx) {
  const path = url.pathname.slice(5), write = req.method !== 'GET';
  if (write && req.headers.get('origin') !== url.origin) return json({ error: 'origin' }, 403);
  if (path === 'login' && req.method === 'POST') return login(req, env, url);
  if (path === 'logout' && req.method === 'POST') return json({ ok: true }, 200, { 'set-cookie': cookie(url, '', 0) });

  if (path === 'letter' && req.method === 'POST') return letter(req, env);
  if (path === 'reply' && req.method === 'POST') return reply(req, env);
  if (path === 'label' && req.method === 'POST') return label(req, env);
  if (path === 'treat' && req.method === 'POST') return treat(req, env);
  if (path === 'visit' && req.method === 'POST') return visit(req, env, url);

  if (path === 'weather' && !write) return weather(env);
  if (path === 'page' && !write) {
    const c = await preview(env, url.searchParams.get('at') || '/', url.searchParams.get('lang'));
    return c ? json(head(c, url)) : json({ error: 'not_found' }, 404);
  }

  // What every visitor gets is large, and the store can be far away. So a copy lies near the visitor and another in the browser, and the store is only asked if they are still right.
  if (path === 'all' && !write && !url.searchParams.has('edit')) {
    const bare = t => (t || '').replace(/^W\/|"/g, ''), theirs = bare(req.headers.get('if-none-match'));
    const key = new Request(url.origin + '/api/all'), near = await caches.default.match(key).catch(() => null), ours = bare(near?.headers.get('x-mark'));
    const { mark, body } = await store(env).allNew([theirs, ours].filter(Boolean));
    const headers = { 'content-type': 'application/json', 'cache-control': 'private, no-cache', etag: `"${mark}"` };
    if (mark === theirs) return new Response(null, { status: 304, headers });
    if (body === undefined) return new Response(near.body, { headers });
    ctx?.waitUntil(caches.default.put(key, new Response(body, { headers: { 'content-type': 'application/json', 'cache-control': 'public, max-age=604800', 'x-mark': mark } })).catch(() => {}));
    return new Response(body, { headers });
  }

  const owner = await isOwner(req, env);
  // /new asks this each time it opens. The answer renews the sign-in, so a phone that posts at least once a month stays signed in.
  if (path === 'me' && !write) return json({ owner }, 200, owner ? { 'set-cookie': await session(env, url) } : {});
  if (path === 'all' && !write) {
    // Only the editing page asks for the owner's view. The site itself gets what every visitor gets, whoever is signed in.
    const mine = url.searchParams.has('edit') && (owner || await mayRead(req, env));
    if (!mine) return new Response(await store(env).all(), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
    return json(sorted((await rows(env, 'SELECT list, id, data FROM docs')).map(r => ({ ...r, data: JSON.parse(r.data) })), true));
  }
  if (path === 'backup-key' && !write) return owner ? json({ key: await backupKey(env) }) : json({ error: 'signed_out' }, 401);
  if (path === 'visits' && !write) return owner || await mayRead(req, env) ? json(await store(env).log()) : json({ error: 'signed_out' }, 401);
  if (path === 'mail' && !write) return owner || await mayRead(req, env) ? json(await store(env).mail()) : json({ error: 'signed_out' }, 401);
  // For whoever writes the English, which is Claude. GET /api/english lists what waits, the backup key may read that too.
  // GET /api/english?song=…&by=… (or album, or artist) gives an official name. PUT /api/english/<id>, signed in as the owner, with [[the Chinese, the English], …] fills in what has none yet.
  if (path === 'english' && !write || path.startsWith('english/') && req.method === 'PUT') {
    if (!owner && (write || !await mayRead(req, env))) return json({ error: 'signed_out' }, 401);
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
  if (path === 'unused' && !write) return owner || await mayRead(req, env) ? json(await store(env).unused()) : json({ error: 'signed_out' }, 401);
  // B-Sides whose photo is still to be looked at. The owner's sign-in says how that went, see look.js.
  if (path === 'look' && !write) return owner || await mayRead(req, env) ? json(await store(env).unseen()) : json({ error: 'signed_out' }, 401);
  if (path === 'press' || path.startsWith('press/')) return press(req, env, path.slice(6), owner);
  if (!write) return json({ error: 'not_found' }, 404);
  const look = path.match(/^look\/([A-Za-z0-9-]{1,63})$/);
  if (look && req.method === 'POST' && owner) {
    const want = await req.json().catch(() => null);
    const x = want && typeof want === 'object' ? await store(env).looked(look[1], want) : { error: 'bad_data' };
    return json(x, x.error ? { not_found: 404, changed: 409 }[x.error] || 400 : 200);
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

  // The owner's own English for the pieces of a page.
  m = path.match(/^english\/([A-Za-z0-9-]{1,64})$/);
  if (m && req.method === 'POST') {
    const mine = await req.json().catch(() => null);
    if (!Array.isArray(mine) || mine.length > 500 || !mine.every(e => Array.isArray(e) && e.length === 2 && e.every(t => typeof t === 'string' && t.length < 20000))) return json({ error: 'bad_data' }, 400);
    return json({ docs: await store(env).reword(m[1], mine.map(([zh, en]) => [zh, en.trim()])) });
  }

  m = path.match(/^doc\/([a-z]+)\/([A-Za-z0-9-]{1,64})$/);
  if (m && LISTS.includes(m[1])) {
    if (req.method === 'DELETE') {
      if (['diary', 'private'].includes(m[1])) await store(env).unside(m[1], m[2]);
      else await rows(env, 'DELETE FROM docs WHERE list = ? AND id = ?', m[1], m[2]);
      if (['posts', 'diary', 'private'].includes(m[1])) await store(env).unreply(m[2]);
      return json({ ok: true });
    }
    if (req.method === 'PUT') {
      const text = await req.text();
      let data; try { data = JSON.parse(text); } catch {}
      if (text.length > 500000 || !data || typeof data !== 'object' || Array.isArray(data)) return json({ error: 'bad_data' }, 400);
      if (['diary', 'private'].includes(m[1])) {
        const was = (await rows(env, "SELECT data FROM docs WHERE list IN ('diary', 'private') AND id = ?", m[2]))[0];
        data = settle(data, was && JSON.parse(was.data));
        delete data.filed;
      }
      if (PAGES.includes(m[1])) {
        const was = (await rows(env, 'SELECT data FROM docs WHERE list = ? AND id = ?', m[1], m[2]))[0];
        data = keepEnglish(data, was && JSON.parse(was.data));
      }
      if (['diary', 'private'].includes(m[1])) data = await store(env).side(m[1], m[2], data);
      else await rows(env, 'INSERT INTO docs (list, id, data) VALUES (?, ?, ?) ON CONFLICT (list, id) DO UPDATE SET data = excluded.data', m[1], m[2], JSON.stringify(data));
      return json({ ok: true, data });
    }
  }
  return json({ error: 'not_found' }, 404);
}

// Photos on their way to becoming records, see press.js. The backup key may read them; only the owner's own sign-in sends, answers or deletes.
async function press(req, env, path, owner) {
  const write = req.method !== 'GET', [, id, k, n] = path.match(/^([A-Za-z0-9-]{1,40})(?:\/(\d{1,2}|sent|said)(?:\/(\d{1,3}))?)?$/) || [], ask = (...x) => store(env).parcel(...x);
  if (!owner && (write || !await mayRead(req, env))) return json({ error: 'signed_out' }, 401);
  const say = x => json(x, x.error ? { not_found: 404, missing: 409 }[x.error] || 400 : 200), body = () => req.json().catch(() => null);
  if (!path && !write) return json(await ask('parcels'));
  if (!id) return json({ error: 'not_found' }, 404);
  if (k === undefined && req.method === 'PUT') return say(await ask('announce', id, await body()));
  if (k === undefined && req.method === 'DELETE') return say(await ask('drop', id));
  if (k === 'sent' && req.method === 'POST') return say(await ask('arrived', id));
  if (k === 'said' && req.method === 'POST') return say(await ask('pressed', id, await body()));
  if (/^\d+$/.test(k || '') && n !== undefined && req.method === 'PUT') {
    if (+req.headers.get('content-length') > PART) return json({ error: 'bad_data' }, 400);
    return say(await ask('part', id, +k, +n, await req.arrayBuffer()));
  }
  if (/^\d+$/.test(k || '') && n === undefined && !write) {
    const l = await ask('original', id, +k);
    // Handed over as a file to save, never as something a browser would open.
    return l.length ? new Response(new Blob(l), { headers: { 'content-type': 'application/octet-stream', 'content-disposition': 'attachment', 'x-content-type-options': 'nosniff', 'cache-control': 'private, no-store' } }) : json({ error: 'not_found' }, 404);
  }
  return json({ error: 'not_found' }, 404);
}

// ---------- finding songs and albums ----------
// For the studio only: Apple Music's own pages, asked from here so the page itself talks to nobody but this site.
// The songs, albums and artists come from the data inside those pages, as the songs chart does further down. Apple's older open search (itunes.apple.com) turns
// this site away more often than not, so it is only asked when a page can't be read.
function songPath(s) { // the clean address of one song, from a link or from Apple's own data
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

// A photo is public once something public uses it, see `everyone` in the store.
async function photo(req, env, ctx, id) {
  // The covers in The Listening Room are the same for everybody, so Cloudflare keeps a copy near the visitor. Only those: a photo of Kody's can be taken back.
  const near = new Request(new URL('/_blob/' + id, req.url)), kept = await caches.default.match(near);
  if (kept) return kept;
  // One question to the store for both the rule and the picture. Two would double the wait for visitors far away from it.
  const open = await store(env).photo(id);
  const parts = open ? open.parts : await mayRead(req, env) ? (await rows(env, 'SELECT data FROM files WHERE id = ? ORDER BY part', id)).map(x => x.data) : [];
  if (!parts.length) return new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } });
  // What is under an id never changes: a new picture gets a new one. So browsers may keep it.
  const out = new Response(new Blob(parts), { headers: { 'content-type': 'image/jpeg', 'x-content-type-options': 'nosniff', 'cache-control': open ? 'public, max-age=31536000, immutable' : 'private, no-store' } });
  if (open?.cover) ctx.waitUntil(caches.default.put(near, out.clone()));
  return out;
}

// ---------- link previews ----------
// Apps that show a preview read only the page's head and run no scripts, so each address gets its own title, text and picture here.
// An album is filed under its id for good. Its address comes from its name, as in the page, and addresses with the id or an earlier name lead there.
const ALBUMS = {
  'somewhere-else': ['Cloud Nine', 'Places I’ve been, and places I’m still thinking about.'],
  'planet-nasa': ['Planet NASA', 'Her world. I just pay the bills.'],
  'little-things': ['Sunny Side', 'Nothing extraordinary. Just things I want to remember.'],
  'in-good-company': ['Pillow Fort', 'The people who make anywhere feel like home.'],
};
// Chat apps keep a picture by its address, so a new drawing needs a new number here.
const ART = '?v=34';
const HOME = { title: 'Kody Records', text: 'Small days, pressed on vinyl.', path: '/', img: '/thumb.jpg' + ART, w: 1200, h: 630, alt: 'Kody and NASA the border collie driving a car drawn in one line' };
const MONTHS = 'January February March April May June July August September October November December'.split(' ');
const day = s => { const [y, m, d] = String(s || '').split('-'); return d ? `${+d} ${MONTHS[m - 1]} ${y}` : ''; };
const clip = (t, n) => { const l = [...String(t || '').replace(/\s+/g, ' ').trim()]; return l.length > n ? l.slice(0, n).join('').replace(/\s\S{0,15}$/, '') + '…' : l.join(''); };
const words = p => String(p.body || '').replace(/\s*\[photo \d+\]\s*/g, ' ').trim();
const slug = t => String(t || '').normalize('NFKD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 50).replace(/^-|-$/g, ''); // the same in the page
const roadTo = id => slug(ALBUMS[id][0]);
const albumAt = s => Object.keys(ALBUMS).find(id => roadTo(id) === s) || (Object.hasOwn(ALBUMS, s) ? s : null);
const sleeve = (id, alt) => ({ img: `/cards/${id}.jpg${ART}`, w: 1200, h: 630, alt });
// The small copy (900 pixels at most) keeps the picture under the size WhatsApp accepts.
function cover(x, title) {
  const w = +x.w || 1, h = +x.h || 1, k = x.sm ? Math.min(1, 900 / Math.max(w, h)) : 1;
  return { img: '/_blob/' + (x.sm || x.asset), w: Math.round(w * k), h: Math.round(h * k), alt: x.alt || x.cap || title };
}

// A record, an A-Side or a B-Side with a drawing has a share picture of its own: the title, and the drawing on a line right across. They are made by a tool, which lists them in drawn.js
// with a mark of the title on each. One without a drawing yet, or with a title that has changed since, shows its photo, and without a photo the cover of where it belongs.
const mark = t => { let h = 2166136261; for (const c of String(t)) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0; return h.toString(36); };
function drawn(key, title) {
  const d = Object.hasOwn(DRAWN, key) && DRAWN[key];
  return d && d[0] === mark(title) ? { img: `/cards/r/${key}.png?v=${d[1]}`, w: 1200, h: 630, alt: `${title}: a small drawing in one line, with a red dot` } : null;
}

// What one address shows when it is shared. null: no such page. missing: the page exists, but the record is gone.
// Private B-Sides are never looked up, so their addresses say nothing.
// An A-Side that keeps its Chinese (`cn`) has a second address, the same with ?lang=zh, whose preview is in Chinese: a link shared from the Chinese page opens in Chinese.
async function preview(env, path, lang) {
  const [first, b, more] = path.slice(1).split('/'), a = albumAt(first) || first, album = Object.hasOwn(ALBUMS, a) && ALBUMS[a];
  if (more !== undefined) return null;
  if (!b && !album) {
    if (a === 'a-sides') return { title: 'A-Sides', text: 'The longer ones. Best played loud.', path: '/a-sides', ...sleeve(a, 'The A-Sides cover: one line that writes two rows, and a red full stop') };
    if (a === 'b-sides') return { title: 'B-Sides', text: 'One line each, sometimes with a photo.', path: '/b-sides', ...sleeve(a, 'The B-Sides cover: one line that writes a few strokes, and a red full stop') };
    if (a === 'nasa-on-tour') return { title: 'NASA on Tour', text: 'Where she’s been, and what she did there.', path: '/nasa-on-tour', ...sleeve(a, 'A tour poster: NASA the border collie at the window of a car drawn in one line') };
    if (a === 'fan-mail') return { title: 'Fan Mail', text: 'Write to Kody, or go straight to NASA.', path: '/fan-mail', ...sleeve(a, 'NASA the border collie carrying a letter in her mouth') };
    if (a === 'bootlegs') return { title: 'Bootlegs', text: 'Draw a record cover. If Kody says yes, it gets pressed.', path: '/bootlegs', ...sleeve(a, 'NASA the border collie drawing a record cover with a pen in her mouth') };
    if (a === 'on-location') return { title: 'On Location', text: 'Every record, on the map where it was made.', path: '/on-location', ...sleeve(a, 'A folded map drawn in one line, with a pin on it and a red dot in the pin') };
    if (a === 'crate') return { title: 'The Crate', text: 'Every record on one shelf. Flick through until something looks right.', path: '/crate', ...sleeve(a, 'A box of records on a line, with a red dot beside it') };
    if (a === 'music-wall') return { title: 'The Listening Room', text: 'Records that knew me before you did.', path: '/music-wall', ...sleeve(a, 'Picture frames in the shape of a heart, and NASA the border collie, drawn in one line, holding it by a string like a balloon') };
    if (a === 'top-artists') return { title: 'The Carpool', text: 'Everyone who has sung me home.', path: '/top-artists', ...sleeve(a, 'A ring of empty frames on a line, with a small car on the road and a red dot at the top') };
    if (a === 'top-songs') return { title: 'Still Humming', text: 'It changes when I do.', path: '/top-songs', ...sleeve(a, 'A line that hums along, passes three empty sleeves and goes up into a note with a red dot') };
    if (a === 'release-calendar') return { title: 'Release Calendar', text: 'Every day of the year that has a record, and what was pressed on it.', path: '/release-calendar', ...sleeve(a, 'A line that goes up and round as the leaf of a calendar, with a red dot for one of the days') };
    const year = a.match(/^year-end-(\d{4})$/)?.[1];
    if (year || a === 'year-end') { // a page for each year that has a record; /year-end is the newest
      const y = year || (await rows(env, "SELECT max(substr(json_extract(data, '$.date'), 1, 4)) AS y FROM docs WHERE list = 'records' AND json_extract(data, '$.date') GLOB '[0-9][0-9][0-9][0-9]-*'"))[0]?.y;
      if (!y || !(await rows(env, "SELECT 1 FROM docs WHERE list = 'records' AND json_extract(data, '$.date') LIKE ? LIMIT 1", y + '-%')).length) return null;
      return { title: `Year-End Chart ${y}`, text: `${y}, counted up: the records, the towns and the busiest month.`, path: '/year-end-' + y, ...sleeve('year-end', 'The months of a year as one line in steps, with a red dot on the highest') };
    }
    if (a === 'credits') return { title: 'Credits', text: 'Who did what on this record.', path: '/credits', ...sleeve(a, 'Kody drawn in one line on a record sleeve, with a red dot for a sun and the record sliding out') };
    return ['', 'home', 'about', 'albums', 'contact'].includes(a) ? { ...HOME, path: a === 'home' ? '/' : '/' + a } : null;
  }
  if (!album && !['a-sides', 'b-sides', 'fan-mail', 'bootlegs'].includes(a)) return null;
  return store(env).find(path, lang);
}
// The addresses that need the store. docs is what `everyone` keeps there: the public lists, as they were saved.
function find(docs, path, lang) {
  const [first, b] = path.slice(1).split('/'), a = albumAt(first) || first, album = Object.hasOwn(ALBUMS, a) && ALBUMS[a], of = list => docs[list] || [];
  const early = (x, y) => (x.data.at ?? 0) - (y.data.at ?? 0);
  if (!b) return { title: album[0], text: of('tracklists').find(x => x.id === a)?.data.en || album[1], path: '/' + roadTo(a), ...sleeve(a, album[0] + ' album cover') };
  const gone = { ...HOME, title: 'Skipped a groove', missing: true };
  const post = { 'fan-mail': ['Letters to Kody and NASA.', 'NASA the border collie carrying a letter in her mouth'], bootlegs: ['Record covers drawn by visitors.', 'NASA the border collie drawing a record cover with a pen in her mouth'] };
  if (Object.hasOwn(post, a)) {
    const [text, alt] = post[a];
    // One letter on a page of its own, /fan-mail/letter-9810f8: only from 'letters', the ones the owner has put up. One still waiting in 'inbox' is not found.
    const [, six] = (a === 'fan-mail' && b.match(/^letter-(.{6})$/)) || [];
    if (six) { const l = of('letters').find(x => x.id.slice(-6) === six), v = l && forVisitors(l.data);
      return v ? { title: `A letter to ${v.to === 'nasa' ? 'NASA' : 'Kody'}`, text, path: '/fan-mail/letter-' + six, ...sleeve(a, alt) } : gone; }
    return null;
  }
  if (album && b === 'loose-photos') {
    const recs = new Set(of('records').map(x => x.id)), l = of('photos').filter(x => x.data.album === a && !recs.has(x.data.rec)).sort(early);
    return l.length ? { title: 'Loose photos', text: album[0], path: `/${roadTo(a)}/loose-photos`, ...cover(inItsEnglish(l[0].data), album[0]) } : gone;
  }
  const list = album ? 'records' : { 'a-sides': 'posts', 'b-sides': 'diary' }[a];
  if (!list) return null;
  const found = of(list).find(x => x.id.slice(-6) === b.slice(-6));
  if (!found) return gone;
  const six = found.id.slice(-6);
  const p = (list === 'diary' ? forVisitors : inItsEnglish)(found.data), at = (dir, name) => `/${dir}/${[slug(name), found.id.slice(-6)].filter(Boolean).join('-')}`;
  if (!p) return gone; // it isn't in English yet
  if (list === 'records') {
    const home = Object.hasOwn(ALBUMS, p.album) ? p.album : a, name = ALBUMS[home][0];
    const l = of('photos').filter(x => x.data.rec === found.id).sort(early).map(x => inItsEnglish(x.data));
    const pic = l.find(x => x.asset === p.cover) || l[0];
    return { title: p.title || name, text: clip(p.body, 160) || [name, p.place?.name, day(p.date)].filter(Boolean).join(', '), path: at(roadTo(home), p.title), day: p.date, spot: p.loc || p.place?.name, ...(drawn(six, p.title) || (pic ? cover(pic, p.title) : sleeve(home, name + ' album cover'))) };
  }
  const pic = Array.isArray(p.photos) && p.photos.find(x => x?.asset), line = words(p);
  if (list === 'posts' && lang === 'zh' && typeof found.data.cn?.body === 'string' && found.data.cn.body.trim()) { const cn = found.data.cn, t = String(cn.title || p.title);
    return { title: t, text: clip(cn.body.replace(/\s+/g, ''), 80), path: at(a, p.title) + '?lang=zh', day: p.date, ...(drawn(six + 'zh', t) || (pic ? cover(pic, t) : sleeve(a, 'The A-Sides cover: one line that writes two rows, and a red full stop'))) }; }
  if (list === 'posts') return { title: p.title || 'A-Side', text: clip(line, 160) || `A-Side, ${day(p.date)}`, path: at(a, p.title), day: p.date, ...(drawn(six, p.title) || (pic ? cover(pic, p.title) : sleeve(a, 'The A-Sides cover: one line that writes two rows, and a red full stop'))) };
  return { title: p.title || clip(line, 90) || 'B-Side', text: ['B-Side', day(p.date)].filter(Boolean).join(', '), path: at(a, p.title || line), day: p.date, ...(drawn(six, p.title || clip(line, 90)) || (pic ? cover(pic, p.title || clip(line, 90)) : sleeve(a, 'The B-Sides cover: one line that writes a few strokes, and a red full stop'))) };
}
// Every address a visitor can open, for /sitemap.xml: the pages, the albums, and each record, A-Side and B-Side that `find` would show them, with its day.
// Whatever `find` keeps back (a private B-Side, a record not in English yet) is not listed either, because each address comes from `find` itself.
function atlas(docs) {
  const of = list => docs[list] || [], out = ['/', ...Object.keys(ALBUMS).map(id => '/' + roadTo(id)), '/a-sides', '/b-sides', '/crate', '/release-calendar', ...[...new Set(of('records').map(x => String(x.data.date || '').slice(0, 4)).filter(y => /^\d{4}$/.test(y)))].sort().map(y => '/year-end-' + y), '/on-location', '/nasa-on-tour', '/music-wall', '/top-artists', '/top-songs', '/fan-mail', '/bootlegs', '/credits'].map(path => ({ path }));
  const day = x => /^\d{4}-\d\d-\d\d/.test(x.data.date || '') ? x.data.date.slice(0, 10) : undefined;
  for (const [list, dir] of [['records', x => Object.hasOwn(ALBUMS, x.data.album) && roadTo(x.data.album)], ['posts', () => 'a-sides'], ['diary', () => 'b-sides']]) for (const x of of(list)) {
    const d = dir(x);
    const at = d && find(docs, `/${d}/${x.id.slice(-6)}`);
    if (at && !at.missing) out.push({ path: at.path, day: day(x) });
  }
  return out;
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

// What a search engine is told about a page, in its own format (schema.org): the site on the front page, and for a record, an A-Side or a B-Side its title, text, picture, day and town.
// It is data in the head, not a script that runs.
function card(c, h) {
  const d = c.path === '/' ? { '@type': 'WebSite', name: HOME.title, url: h.url, description: c.text }
    : /^\d{4}-\d\d-\d\d/.test(c.day || '') ? { '@type': 'BlogPosting', headline: c.title, description: c.text, image: [h.tags['og:image']], datePublished: c.day.slice(0, 10), url: h.url, mainEntityOfPage: h.url,
      author: { '@type': 'Person', name: 'Kody' }, publisher: { '@type': 'Organization', name: HOME.title }, ...(c.spot ? { contentLocation: { '@type': 'Place', name: String(c.spot) } } : {}) } : null;
  return d && `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...d }).replace(/</g, '\\u003c')}</script>`;
}
async function page(req, env, url) {
  // If the store can't answer, the page still opens, with the site's own preview.
  const c = await preview(env, url.pathname, url.searchParams.get('lang')).catch(e => { console.error(e); return HOME; });
  if (!c) return null;
  const h = head(c, url), front = url.pathname === '/', ld = !c.missing && card(c, h);
  const found = await env.ASSETS.fetch(front ? req : new Request(url.origin + '/', { method: req.method }));
  const out = new HTMLRewriter()
    .on('head > title', { element(e) { e.setInnerContent(h.title); if (ld) e.after(ld, { html: true }); } })
    .on('head > link[rel="canonical"]', { element(e) { e.setAttribute('href', h.url); } })
    .on('head > meta', { element(e) { const v = h.tags[e.getAttribute('property') || e.getAttribute('name')]; if (v !== undefined) e.setAttribute('content', v); } })
    .transform(new Response(found.body, { status: c.missing ? 404 : found.status, headers: found.headers }));
  if (!front) out.headers.delete('etag'); // the file is the same for every address, what is written into it isn't
  return out;
}

// ---------- the weather on the road ----------
// The front page's road has the weather of the city Kody lives in: clear, cloud, overcast, fog, rain, storm or snow. It is what was measured at the city's two airports
// (their METAR reports, from the US Aviation Weather Center, no key, nothing of the visitor's in the question), not a model's guess: one of those once had it raining here on a dry day.
// Read seven times a day with the songs chart (triggers in wrangler.jsonc) and kept in the store until the next reading. No report means fair weather, never rain.
// There is no haze: Kody didn't want it on the road, so mist and haze (BR, HZ) are left out and only real fog counts.
const AIRPORTS = ['ZUUU', 'ZUTF']; // Chengdu: Shuangliu, the nearer one, is asked first
function skyOf(metar) {
  // Only what is happening now: what comes after NOSIG, BECMG, TEMPO or RMK is a forecast or a remark. VC is only near the airport and RE is over, so both are passed by.
  const t = String(metar).split(/\s(?:NOSIG|BECMG|TEMPO|RMK)\b/)[0].split(/\s+/), now = t.map(x => x.match(/^([+-]?)(?:SH|TS|FZ|DR|BL)?((?:DZ|RA|SN|SG|PL|GR|GS|UP)+)$|^([+-]?)TS$/)).filter(Boolean);
  const how = l => l.some(x => x[0][0] === '+') ? 'heavy' : l.every(x => x[0][0] === '-') ? 'light' : '';
  const storm = now.filter(x => x[0].includes('TS')), snow = now.filter(x => /SN|SG/.test(x[2])), rain = now.filter(x => /DZ|RA|PL|GR|GS|UP/.test(x[2]));
  if (storm.length) return ['storm', storm.some(x => x[0][0] === '+' || /GR/.test(x[2])) ? 'heavy' : ''];
  if (snow.length) return ['snow', how(snow)];
  if (rain.length) return ['rain', rain.every(x => /^[+-]?(?:FZ)?DZ$/.test(x[0])) ? 'light' : how(rain)];
  if (t.some(x => /^(?:FZ)?FG$/.test(x))) return ['fog', ''];
  if (t.some(x => /^(?:OVC|VV)/.test(x))) return ['overcast', ''];
  if (t.some(x => /^(?:SCT|BKN)/.test(x))) return ['cloud', ''];
  return t.some(x => /^FEW/.test(x)) ? ['cloud', 'light'] : ['clear', ''];
}
async function readSky(env) {
  let sky = '', much = '';
  for (let go = 0; go < 2 && !sky; go++) try {
    const r = await fetch(`https://aviationweather.gov/api/data/metar?ids=${AIRPORTS}&hours=2&format=json`, { headers: { 'user-agent': 'weather-reader/1.0' }, signal: AbortSignal.timeout(8000) });
    if (r.status !== 200) throw new Error('The airports answered ' + r.status);
    const all = (await r.json()).filter(x => x.rawOb && Date.now() / 1e3 - x.obsTime < 7200).sort((a, b) => b.obsTime - a.obsTime), last = AIRPORTS.map(a => all.find(x => x.icaoId === a)).find(Boolean);
    if (!last) throw new Error('No new report');
    [sky, much] = skyOf(last.rawOb);
  } catch (e) { console.error('No weather from the airports:', e); }
  const now = { sky, much, at: Date.now() };
  await store(env).sky(now);
  return now;
}
async function weather(env) {
  // The first visit ever does the reading itself. The longest wait between two readings is six hours: anything older than seven means one was missed, and then it is fair.
  const now = await store(env).sky() || await readSky(env), old = Date.now() - now.at > 7 * 36e5;
  return json({ sky: old ? '' : now.sky, much: old ? '' : now.much });
}

// ---------- a song for each album and each artist ----------
// An album on the wall and an artist on the chart each play half a minute of one song when a visitor lifts them out (README, "Hearing a song"). In tracklists/wall and
// tracklists/artists, `id` is the album or the artist at Apple Music, for the link under the name, and `pid` the song there. The studio brings `id` along when one is picked
// from Apple and drops both when the name changes. Whatever is missing is found here on the songs chart's clock, a few at a time: an album plays its first song of two
// minutes or more, an artist the first of the songs named on the back that Apple has under their name, or else the first song on their page there.
const flat = s => String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
const bare = s => String(s || '').replace(/\s*[(\[][^)\]]*[)\]]/g, '').trim();
const by = (a, b) => { a = flat(herName(a)); b = flat(herName(b)); return !a || (!!b && (a.includes(b) || b.includes(a))); };
async function tuneFor(kind, x) {
  let { id, pid } = x;
  if (kind === 'wall') {
    if (!id) {
      const l = itemsOf(await lookFor(`${x.a || ''} ${bare(x.t)}`.trim()), 'squareLockup', '- album').map(i => ({ id: idOf(i), t: named(i.titleLinks), a: named(i.subtitleLinks) })).filter(i => i.id && by(x.a, i.a));
      id = (l.find(i => flat(i.t) === flat(x.t)) || l.find(i => flat(bare(i.t)) === flat(bare(x.t))))?.id;
    }
    if (id) {
      const tr = (await applePage(`au/album/${id}`)).filter(p => p.itemKind === 'trackLockup' && String(p.id).startsWith('track-list')).flatMap(p => p.items || []).filter(idOf).sort((a, b) => a.discNumber - b.discNumber || a.trackNumber - b.trackNumber);
      pid = idOf(tr.find(i => i.duration >= 120000) || tr[0] || {});
    }
  } else {
    if (!id) id = idOf(itemsOf(await lookFor(x.t), 'bubbleLockup', '- artist').find(i => flat(herName(i.title)) === flat(herName(x.t))) || {});
    if (id) {
      for (const want of (x.tr || []).slice(0, 2)) {
        const hit = itemsOf(await lookFor(`${x.t} ${bare(want)}`), 'trackLockup', '- song').find(i => idOf(i) && flat(bare(i.title)) === flat(bare(want)) && named(i.subtitleLinks) && by(x.t, named(i.subtitleLinks)));
        if (hit) { pid = idOf(hit); break; }
      }
      pid ||= idOf((await applePage(`au/artist/${id}`)).filter(p => p.itemKind === 'artistFeaturedContentAndTracks').flatMap(p => p.items || []).flatMap(i => i.tracks || []).find(idOf) || {});
    }
  }
  const ok = v => /^\d{1,20}$/.test(v || '') ? String(v) : '';
  return { id: ok(String(id || '')), pid: ok(String(pid || '')) };
}
async function tunes(env, most = 4) {
  let found = 0;
  for (const kind of ['wall', 'artists']) {
    const read = async () => (await rows(env, "SELECT data FROM docs WHERE list = 'tracklists' AND id = ?", kind))[0]?.data, name = x => `${x.t || ''}|${x.a || ''}`, got = new Map();
    const lacking = (JSON.parse(await read() || '{}').list || []).filter(x => !(x.pid && x.id) && String(x.t || '').trim()), from = lacking.length && new Date().getUTCHours() % lacking.length;
    for (const x of [...lacking.slice(from), ...lacking.slice(0, from)]) { // not always the same few first, should Apple not have one of them
      if (found >= most) break;
      found++;
      try { got.set(name(x), await tuneFor(kind, x)); } catch (e) { console.error(e); }
    }
    if (![...got.values()].some(v => v.id || v.pid)) continue;
    const data = JSON.parse(await read() || '{}'); // looking takes a few seconds: only what is still missing is filled in, on the list as it is now
    let n = 0;
    for (const x of data.list || []) { const v = got.get(name(x)); if (!v) continue; if (v.id && !x.id) { x.id = v.id; n++; } if (v.pid && !x.pid && (x.id || '') === v.id) { x.pid = v.pid; n++; } }
    if (n) await rows(env, "UPDATE docs SET data = ? WHERE list = 'tracklists' AND id = ?", JSON.stringify(data), kind);
  }
  return found;
}

export default {
  // Set off by the clock (triggers in wrangler.jsonc).
  async scheduled(event, env) {
    try { const w = await readSky(env); console.log(`The weather: ${w.sky || 'not known'} ${w.much}`); } catch (e) { console.error('The weather stays as it was:', e); }
    try { const n = await store(env).parcel('sweep'); if (n) console.log(`Cleared ${n} parcels from /press`); } catch (e) { console.error('Nothing cleared from /press:', e); }
    try { const n = await tunes(env); if (n) console.log(`Looked for a song for ${n} albums or artists`); } catch (e) { console.error('No songs found for the albums and artists:', e); }
    try { const d = await follow(env); console.log(d ? `The songs chart has ${d.list.length} songs` : 'The songs chart follows no playlist'); }
    catch (e) { console.error('The songs chart stays as it was:', e); }
  },
  async fetch(req, env, ctx) {
    const url = new URL(req.url), read = req.method === 'GET' || req.method === 'HEAD';
    try {
      if (url.pathname.startsWith('/api/')) return await api(req, env, url, ctx);
      const m = url.pathname.match(/^\/_blob\/([0-9a-f-]{36})$/);
      if (m && read) return await photo(req, env, ctx, m[1]);
      const q = url.pathname.match(/^\/_label\/([A-Za-z0-9-]{1,64})$/);
      if (q && read) return await labelPicture(req, env, q[1]);
      // The one address where the site can be edited: the same page, for the signed-in owner only.
      if (/^\/(admin|studio)\/?$/i.test(url.pathname) && req.method === 'GET') {
        const to = !await isOwner(req, env) ? '/login' : url.pathname === '/admin' ? '' : '/admin';
        if (to) return new Response(null, { status: 302, headers: { location: to + url.search, 'cache-control': 'no-store' } });
        const found = await env.ASSETS.fetch(new Request(url.origin + '/')), of = (name, to) => ({ element(e) { e.setAttribute(name, to); } });
        // It has an icon and a name of its own on the Home Screen. Opening it renews the sign-in, as /new does.
        const page = new HTMLRewriter().on('link[rel="manifest"]', of('href', '/studio.webmanifest')).on('link[rel="apple-touch-icon"]', of('href', '/studio-180.png?v=10'))
          .on('link[rel="apple-touch-startup-image"]', { element(e) { e.setAttribute('href', e.getAttribute('href').replace('/start/', '/desk/')); } })
          .on('meta[name="apple-mobile-web-app-title"]', of('content', 'Studio')).on('head > title', { element(e) { e.setInnerContent('Studio, Kody Records'); } }).transform(new Response(found.body, found));
        page.headers.set('cache-control', 'no-store'); page.headers.delete('etag'); page.headers.set('x-robots-tag', 'noindex'); page.headers.append('set-cookie', await session(env, url));
        return page;
      }
      // For search engines: every public address, written out from the store each time it is asked for, and kept for an hour.
      if (url.pathname === '/sitemap.xml' && read) {
        const l = await store(env).map(), esc = t => t.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
        return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${l.map(x => `<url><loc>${esc(url.origin + encodeURI(x.path))}</loc>${x.day ? `<lastmod>${x.day}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`,
          { headers: { 'content-type': 'application/xml; charset=utf-8', 'x-content-type-options': 'nosniff', 'cache-control': 'public, max-age=3600' } });
      }
      // The car radio made room for the music wall.
      if (url.pathname === '/radio' && read) return Response.redirect(url.origin + '/music-wall', 301);
      if (url.pathname === '/listening-room' && read) return Response.redirect(url.origin + '/music-wall', 302);
      // The months had pages of their own once. An old link to one, /planet-nasa/april-2022, leads to the album or list it was in.
      const [, up, word] = url.pathname.match(/^\/([a-z-]+)\/([a-z]+)-\d{4}\/?$/) || [];
      if (up && read && MONTHS.some(x => x.toLowerCase() === word) && (albumAt(up) || ['a-sides', 'b-sides', 'fan-mail', 'bootlegs'].includes(up))) return Response.redirect(url.origin + '/' + (albumAt(up) ? roadTo(albumAt(up)) : up), 302);
      // An album's address changes with its name. Links people already have lead on to the new one. Not for good (302), because a name can also change back.
      const [, was, rest] = url.pathname.match(/^\/([a-z-]+)(\/.*)?$/) || [], id = was && albumAt(was);
      if (id && read && was !== roadTo(id)) return new Response(null, { status: 302, headers: { location: url.origin + '/' + roadTo(id) + (rest || '') + url.search, 'cache-control': 'no-store' } });
      const found = read && await page(req, env, url);
      if (found) return found;
      // A mistyped page address gets the page too, which shows that the needle skipped (`lost` in the page), and says 404 to whoever asked.
      // Not an address with a dot in it: that is something looking for a file, and gets the short answer below.
      if (req.method === 'GET' && (req.headers.get('accept') || '').includes('text/html') && !url.pathname.includes('.')) {
        const found = await env.ASSETS.fetch(new Request(url.origin + '/')), h = head({ ...HOME, title: 'Skipped a groove', path: '/' }, url);
        const out = new HTMLRewriter().on('head > title', { element(e) { e.setInnerContent(h.title); } }).transform(new Response(found.body, { status: 404, headers: found.headers }));
        out.headers.delete('etag'); out.headers.set('cache-control', 'no-store'); out.headers.set('x-robots-tag', 'noindex');
        return out;
      }
      return new Response('Not found', { status: 404 });
    } catch (e) {
      console.error(e);
      // The owner and the backup key are told what went wrong, such as a limit of Cloudflare's that is used up. Nobody else is.
      return json({ error: 'server', ...(await mayRead(req, env).catch(() => false) ? { why: String(e?.message || e).slice(0, 300) } : {}) }, 500);
    }
  },
};
