// ---------- photos on their way to becoming records ----------
// /press sends photos here exactly as the phone has them, with the day and the place inside, because Claude needs both to file them. Nothing has been covered yet, so they are kept
// well away from everything else: in two tables of their own, never in `docs` or `files`. What visitors get is made from those two alone, so nothing here can turn up in /api/all,
// under /_blob, in a preview or in the sitemap. Only the signed-in owner and the backup key can read it, and every address of it is asked for under /api/press.
// Claude turns a parcel into records the usual way (pack.py and put.py, which draw every photo anew and leave its notes out) and then says here what became of it.
// A parcel: { id, at, state, note, loc, date, local, mini, photos: [{ k, name, type, size }], why, records }. state: coming (not all of it is here yet), waiting, asked (Claude has a question), up.
// s is the store.
export const PART = 524288, MOST = 60, LARGEST = 30e6; // bytes sent at a time; photos in a parcel; bytes in a photo, as the store can hand over 32 MB at once
const DAY = 864e5, KEEP = 14, ROW = 90, LEFT = 30; // days: the photos after they went up, the line that says so, and a parcel that never arrived whole
const text = (t, n) => typeof t === 'string' ? t.trim().slice(0, n) : '';
const one = (s, id) => { const r = s.rows('SELECT * FROM parcels WHERE id = ?', id)[0]; return r && { id: r.id, at: r.at, state: r.state, ...JSON.parse(r.data) }; };
const put = (s, { id, at, state, ...data }) => s.rows('INSERT INTO parcels (id, at, state, data) VALUES (?, ?, ?, ?) ON CONFLICT (id) DO UPDATE SET state = excluded.state, data = excluded.data', id, at, state, JSON.stringify(data));
const parts = p => Math.ceil(p.size / PART), long = (p, n) => Math.min(PART, p.size - n * PART);

export function tables(sql) {
  sql.exec('CREATE TABLE IF NOT EXISTS parcels (id TEXT PRIMARY KEY, at INTEGER NOT NULL, state TEXT NOT NULL, data TEXT NOT NULL)');
  sql.exec('CREATE TABLE IF NOT EXISTS parcel_files (id TEXT NOT NULL, k INTEGER NOT NULL, part INTEGER NOT NULL, data BLOB NOT NULL, PRIMARY KEY (id, k, part))');
}
// Which parts of each photo are here, so a phone that lost its connection carries on from there.
function got(s, x) {
  const have = {};
  for (const r of s.rows('SELECT k, part FROM parcel_files WHERE id = ?', x.id)) (have[r.k] ||= []).push(r.part);
  return have;
}
// Says what is coming. Saying it twice changes nothing.
export function announce(s, id, want) {
  const was = one(s, id);
  if (was) return { state: was.state, got: was.state === 'coming' ? got(s, was) : {} };
  const l = Array.isArray(want?.photos) ? want.photos : [];
  if (!l.length || l.length > MOST || !l.every(p => Number.isInteger(p?.size) && p.size > 0 && p.size <= LARGEST)) return { error: 'bad_data' };
  const mini = typeof want.mini === 'string' && want.mini.length < 60000 && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(want.mini) ? want.mini : '';
  put(s, { id, at: Date.now(), state: 'coming', note: text(want.note, 2000), loc: text(want.loc, 80), date: /^\d{4}-\d\d-\d\d$/.test(want.date) ? want.date : '', local: text(want.local, 16), mini,
    photos: l.map((p, k) => ({ k, name: text(p.name, 120), type: text(p.type, 40), size: p.size })) });
  return { state: 'coming', got: {} };
}
export function part(s, id, k, n, file) {
  const x = one(s, id), p = x?.photos[k];
  if (!p) return { error: 'not_found' };
  if (x.state !== 'coming') return { ok: true }; // all here already: a part that was sent twice
  if (n >= parts(p) || file.byteLength !== long(p, n)) return { error: 'bad_data' };
  s.rows('INSERT INTO parcel_files (id, k, part, data) VALUES (?, ?, ?, ?) ON CONFLICT (id, k, part) DO UPDATE SET data = excluded.data', id, k, n, file);
  return { ok: true };
}
export function arrived(s, id) {
  const x = one(s, id);
  if (!x) return { error: 'not_found' };
  if (x.state !== 'coming') return { ok: true, state: x.state };
  const have = got(s, x);
  if (x.photos.some(p => (have[p.k]?.length || 0) < parts(p))) return { error: 'missing', got: have };
  put(s, { ...x, state: 'waiting' });
  return { ok: true, state: 'waiting' };
}
// What is still to be done, all of it, and the newest of what is up.
export const parcels = s => ({ parcels: s.rows("SELECT id FROM parcels WHERE state != 'up' UNION ALL SELECT id FROM (SELECT id FROM parcels WHERE state = 'up' ORDER BY at DESC LIMIT 12)").map(r => one(s, r.id)).sort((a, b) => b.at - a.at) });
export const original = (s, id, k) => s.rows('SELECT data FROM parcel_files WHERE id = ? AND k = ? ORDER BY part', id, k).map(r => r.data);
// Claude says how it went: { state: 'asked', why } or { state: 'up', records: [{ title, path, cover }] }, or 'waiting' to have it looked at again.
export function pressed(s, id, want) {
  const x = one(s, id);
  if (!x) return { error: 'not_found' };
  if (x.state === 'coming' || !['waiting', 'asked', 'up'].includes(want?.state)) return { error: 'bad_data' };
  const { why: _, records: __, upAt: ___, ...y } = x;
  if (want.state === 'asked' && !(y.why = text(want.why, 400))) return { error: 'bad_data' };
  if (want.state === 'up') {
    y.records = (Array.isArray(want.records) ? want.records : []).slice(0, MOST).map(r => ({ title: text(r?.title, 200), path: /^\/[a-z0-9/-]+$/.test(r?.path) ? r.path : '', cover: /^[0-9a-f-]{36}$/.test(r?.cover) ? r.cover : '' })).filter(r => r.path);
    if (!y.records.length) return { error: 'bad_data' };
    y.upAt = Date.now();
  }
  put(s, { ...y, state: want.state });
  return { ok: true };
}
export function drop(s, id) {
  s.rows('DELETE FROM parcel_files WHERE id = ?', id); s.rows('DELETE FROM parcels WHERE id = ?', id);
  return { ok: true };
}
// On the clock. What waits or has a question is never touched, however old it is.
export function sweep(s, now = Date.now()) {
  let n = 0;
  for (const { id } of s.rows("SELECT id FROM parcels WHERE state IN ('up', 'coming')")) {
    const x = one(s, id), age = (now - (x.upAt || x.at)) / DAY;
    if (age > (x.state === 'up' ? ROW : LEFT)) { drop(s, id); n++; }
    else if (x.state === 'up' && age > KEEP && !x.swept) { s.rows('DELETE FROM parcel_files WHERE id = ?', id); put(s, { ...x, mini: '', swept: 1 }); n++; }
  }
  return n;
}
