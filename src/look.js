// ---------- a look before a photo goes out ----------
// A B-Side with a photo waits until Claude has looked at the photo: for the city it was taken in, and for faces, number plates, addresses and the like that shouldn't be public.
// `wait` on a B-Side means that a photo on it hasn't been looked at, and visitors get nothing of it. `seen` holds the photos that have been. The site sets both itself, whatever the page
// sends, so a new photo, or an "Only me" B-Side that opens up, always waits first.
// When something was covered or cut off, the B-Side gets the new picture and the one that was posted goes to the hidden list 'originals', under the id of the B-Side.
// `loc` is the city. `near`, on a photo, is where it was taken, to a tenth of a degree. Only the owner's side ever gets that, and it goes once the photo has been looked at.
// s is the store.
const doc = (s, list, id) => { const x = s.rows('SELECT data FROM docs WHERE list = ? AND id = ?', list, id)[0]; return x && JSON.parse(x.data); };
const put = (s, list, id, data) => s.rows('INSERT INTO docs (list, id, data) VALUES (?, ?, ?) ON CONFLICT (list, id) DO UPDATE SET data = excluded.data', list, id, JSON.stringify(data));
const photos = x => (Array.isArray(x?.photos) ? x.photos : []).filter(p => p?.asset);
const assets = x => photos(x).map(p => p.asset);
const erase = (s, p) => { for (const id of [p.asset, p.sm]) if (id) s.rows('DELETE FROM files WHERE id = ?', id); };
const tenth = v => Math.round(v * 10) / 10;
const spot = n => Array.isArray(n) && n.length === 2 && n.every(Number.isFinite) && Math.abs(n[0]) <= 90 && Math.abs(n[1]) <= 180 ? n.map(tenth) : null;
const withPhotos = (x, change) => Array.isArray(x.photos) ? { ...x, photos: x.photos.map(p => p?.asset ? change(p) : p) } : x;
const keepOriginals = (s, id, l) => l.length ? put(s, 'originals', id, { list: l }) : s.rows("DELETE FROM docs WHERE list = 'originals' AND id = ?", id);

export const held = x => !!x?.wait;

// A B-Side as it is about to be saved in 'diary' or 'private'.
export function hold(s, list, id, data) {
  const pub = doc(s, 'diary', id), was = pub || doc(s, 'private', id), kept = doc(s, 'originals', id)?.list || [];
  const ok = new Set([...(pub?.seen || []), ...(doc(s, 'private', id)?.seen || []), ...(pub && !pub.wait ? assets(pub) : [])]);
  let { wait: _, seen: __, loc, ...x } = data;
  // A page that was open since before the photo was looked at still has the old one.
  x = withPhotos(x, ({ near, ...p }) => {
    const o = kept.find(o => o.asset === p.asset), now = o && photos(was).find(q => q.asset === o.of);
    if (now) return { ...p, asset: now.asset, sm: now.sm, w: now.w, h: now.h };
    const at = !ok.has(p.asset) && spot(near);
    return at ? { ...p, near: at } : p;
  });
  const has = assets(x), seen = has.filter(a => ok.has(a));
  const gone = kept.filter(o => !has.includes(o.of));
  if (gone.length) { gone.filter(o => !has.includes(o.asset)).forEach(o => erase(s, o)); keepOriginals(s, id, kept.filter(o => has.includes(o.of))); }
  if (was) loc = assets(was).join() === has.join() ? was.loc : ''; // the pages don't know about it: it stays for as long as the photo does
  if (has.length && typeof loc === 'string' && loc) x.loc = loc;
  return { ...x, ...(seen.length ? { seen } : {}), ...(list === 'diary' && seen.length < has.length ? { wait: 1 } : {}) };
}
// After a B-Side was deleted from one of its two lists. Moving it to the other one saves it there first.
export function forget(s, id) {
  if (doc(s, 'diary', id) || doc(s, 'private', id)) return;
  for (const o of doc(s, 'originals', id)?.list || []) erase(s, o);
  keepOriginals(s, id, []);
}

export const unseen = s => ({ waiting: s.rows("SELECT id, data FROM docs WHERE list = 'diary' AND json_extract(data, '$.wait') = 1").map(r => {
  const x = JSON.parse(r.data), new_ = photos(x).filter(p => !x.seen?.includes(p.asset));
  return { id: r.id, posted: x.local || x.date, text: x.en || x.body || '', ...(x.en ? { written: x.body } : {}), photos: new_.map(({ asset, w, h, near, alt }) => ({ asset, w, h, ...(near ? { near } : {}), ...(alt ? { alt } : {}) })) };
}) });

// want: { photos: { <the photo that was looked at>: true, or { asset, sm, w, h } for the picture that takes its place }, loc: the city }. Every photo on it needs one.
// Something that is out already can get another picture in the same way. back: true puts the photos back that were posted.
export function looked(s, id, want) {
  const x = doc(s, 'diary', id), text = t => typeof t === 'string' ? t.replace(/\s+/g, ' ').trim().slice(0, 80) : '';
  if (!x || !assets(x).length) return { error: 'not_found' };
  let kept = doc(s, 'originals', id)?.list || [];
  const told = want.back === true ? Object.fromEntries(kept.map(({ of, ...o }) => [of, o])) : want.photos;
  const fits = p => p === true || (p && typeof p === 'object' && [p.asset, p.sm].every((a, i) => (i && !a) || (/^[0-9a-f-]{36}$/.test(a) && s.rows('SELECT 1 FROM files WHERE id = ? LIMIT 1', a).length)) && p.w > 0 && p.h > 0);
  if (!told || typeof told !== 'object' || !Object.keys(told).length || !Object.values(told).every(fits)) return { error: 'bad_data' };
  if (Object.keys(told).some(a => !assets(x).includes(a)) || assets(x).some(a => !told[a] && !x.seen?.includes(a) && x.wait)) return { error: 'changed' }; // Kody has put another photo there since
  const { wait: _, ...now } = withPhotos(x, ({ near, ...p }) => {
    const t = told[p.asset];
    if (!t || t === true) return p;
    const first = kept.find(o => o.of === p.asset);
    if (want.back === true) kept = kept.filter(o => o !== first);
    else if (first) first.of = t.asset;
    else kept.push({ asset: p.asset, ...(p.sm ? { sm: p.sm } : {}), w: p.w, h: p.h, of: t.asset });
    if (first) erase(s, p); // a picture that was made here: only the one that was posted is kept
    const { sm, ...rest } = p;
    return { ...rest, asset: t.asset, ...(t.sm ? { sm: t.sm } : {}), w: +t.w, h: +t.h };
  });
  now.seen = assets(now);
  if (typeof want.loc === 'string') { if (text(want.loc)) now.loc = text(want.loc); else delete now.loc; }
  put(s, 'diary', id, now); keepOriginals(s, id, kept);
  return { ok: true, data: now, was: x };
}
