// ---------- from B-Sides to the albums ----------
// Every B-Side with a photo that everyone can read also gets a place in one of the four albums. Which one, and on which track, takes someone who looks at the
// photo and reads the line, so the site only keeps count of the ones that wait and does the filing once it is told where.
// What goes into the album is a record of its own with its own copy of the photo: deleting one never breaks the other. `filed` on the B-Side says it has been done,
// so a record that Kody moves, rewrites or deletes stays that way. It holds the line the record got, which may be empty.
// s is the store, and told(x) gives what visitors read of a B-Side, null while it has no English or its photo hasn't been looked at (look.js).
const TRACKS = { // what an album has until Kody edits its tracks, the same as in the page
  'somewhere-else': ['Travel', 'Cities', 'Landscapes', 'Life in Australia', 'Streets around the world'],
  'planet-nasa': ['Puppy days', 'Growing up', 'Now'],
  'little-things': ['Coffee', 'Dinners', 'Light through the window', 'Favourite objects', 'Concerts', 'Everyday snaps'],
  'in-good-company': ['Me', 'Friends', 'Family', 'Get-togethers', 'Moments worth remembering'],
};
const HAN = /\p{Script=Han}/u;
const doc = (s, list, id) => { const x = s.rows('SELECT data FROM docs WHERE list = ? AND id = ?', list, id)[0]; return x && JSON.parse(x.data); };
const put = (s, list, id, data) => s.rows('INSERT INTO docs (list, id, data) VALUES (?, ?, ?) ON CONFLICT (list, id) DO UPDATE SET data = excluded.data', list, id, JSON.stringify(data));
const photoOf = x => (Array.isArray(x.photos) ? x.photos : []).find(p => p?.asset);
const tracksOf = (s, album) => { const l = doc(s, 'tracklists', album)?.tracks; return Array.isArray(l) ? l : TRACKS[album].map((name, i) => ({ id: String(i), name })); };
const line = (x, told) => String(told(x)?.body || '').trim();
// A song that Apple only has in Chinese stays in Chinese in an English line. A record asks for the English of any Chinese in it, so it is told that this is it.
const asItIs = (body, x) => { const { eng, ...r } = x, l = body.split(/\n\s*\n/).map(t => t.trim()).filter(t => HAN.test(t)); return { ...r, body, ...(l.length ? { eng: l.map(t => [t, t]) } : {}) }; };

// A copy of a photo under new ids, or null if the photo is gone.
function copy(s, p) {
  const one = id => {
    if (!id || !s.rows('SELECT 1 FROM files WHERE id = ? LIMIT 1', id).length) return null;
    const to = crypto.randomUUID();
    s.rows('INSERT INTO files (id, part, data) SELECT ?, part, data FROM files WHERE id = ?', to, id);
    return to;
  };
  const asset = one(p.asset), sm = asset && one(p.sm);
  return asset && { asset, ...(sm ? { sm } : {}), w: p.w, h: p.h };
}
const erase = (s, p) => { for (const id of [p.asset, p.sm]) if (id) s.rows('DELETE FROM files WHERE id = ?', id); };

export const filed = x => typeof x?.filed === 'string';
export const homeless = x => !filed(x) && !!photoOf(x);
export function unshelved(s, told) {
  return s.rows("SELECT id, data FROM docs WHERE list = 'diary' AND json_extract(data, '$.filed') IS NULL").map(r => ({ id: r.id, x: JSON.parse(r.data) }))
    .filter(({ x }) => homeless(x) && told(x)).map(({ id, x }) => ({ id, date: x.date, text: line(x, told), ...(x.loc ? { loc: x.loc } : {}), ...(HAN.test(x.body || '') ? { written: x.body } : {}), photo: '/_blob/' + (photoOf(x).sm || photoOf(x).asset) }));
}
export const shelf = (s, told) => ({ waiting: unshelved(s, told), albums: Object.fromEntries(Object.keys(TRACKS).map(a => [a, tracksOf(s, a).map(t => t.name)])) });

// want: { album, track, add, title, alt, place }. track is a track's name. One that isn't there is only added with add: true, so a slip of the pen makes no new track.
export function shelve(s, id, want, told) {
  const x = doc(s, 'diary', id), p = x && photoOf(x), text = t => typeof t === 'string' ? t.replace(/\s+/g, ' ').trim() : '';
  if (!p || !told(x)) return { error: 'not_found' };
  if (filed(x)) return { error: 'filed' };
  const { album } = want, title = text(want.title), alt = text(want.alt), track = text(want.track);
  if (!Object.hasOwn(TRACKS, album) || !title || title.length > 80 || HAN.test(title + alt + track) || alt.length > 300 || !track || track.length > 40) return { error: 'bad_data' };
  const { name, lat, lng } = want.place || {}, place = album === 'somewhere-else' && text(name) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? { name: text(name).slice(0, 80), lat: +lat, lng: +lng } : null;
  const l = tracksOf(s, album);
  let on = l.find(t => t.name.toLowerCase() === track.toLowerCase());
  if (!on && want.add !== true) return { error: 'no_track', tracks: l.map(t => t.name) };
  if (!s.rows("SELECT 1 FROM docs WHERE list = 'records' AND id = ?", 's' + id).length) {
    const pic = copy(s, p), at = Date.now();
    if (!pic) return { error: 'no_photo' };
    if (!on) { on = { id: 't' + at.toString(36), name: track }; put(s, 'tracklists', album, { ...doc(s, 'tracklists', album), tracks: [...l, on] }); }
    put(s, 'records', 's' + id, asItIs(line(x, told), { title, date: x.date, at: x.at || at, album, track: String(on.id), ...(place ? { place } : x.loc ? { loc: x.loc } : {}) }));
    put(s, 'photos', 'p' + id, { album, rec: 's' + id, ...pic, cap: '', ...(alt ? { alt } : {}), date: x.date, at: x.at || at });
  }
  put(s, 'diary', id, { ...x, filed: line(x, told) });
  return { ok: true, record: 's' + id };
}

// After a B-Side that has been filed was saved, or got its English. "Only me" takes the photo out of the album too. A new photo goes there as well, and so does a new line, unless the
// record says something else by now. What Kody deleted from the album stays deleted.
// A photo that nobody has looked at doesn't go there. looked: somebody just has, so the album gets the photo as it is now.
export function follow(s, id, list, was, told, looked) {
  const x = doc(s, list, id), pic = doc(s, 'photos', 'p' + id), rec = doc(s, 'records', 's' + id);
  if (!x || !filed(x)) return;
  if (list === 'private') {
    const gone = (list, id) => s.rows('DELETE FROM docs WHERE list = ? AND id = ?', list, id);
    if (pic) { gone('photos', 'p' + id); erase(s, pic); }
    const empty = rec && !s.rows("SELECT 1 FROM docs WHERE list = 'photos' AND json_extract(data, '$.rec') = ? LIMIT 1", 's' + id).length;
    if (empty) gone('records', 's' + id);
    if (pic || empty) { const { filed: _, ...rest } = x; put(s, list, id, rest); } // if everyone may read it again, it is filed again
    return;
  }
  const p = photoOf(x), old = photoOf(was);
  if (pic && p && !x.wait && (looked || (old && p.asset !== old.asset))) {
    const fresh = copy(s, p);
    if (fresh) {
      const { sm, alt, ...rest } = pic; put(s, 'photos', 'p' + id, { ...rest, ...fresh }); erase(s, pic);
      if (rec?.cover === pic.asset) { rec.cover = fresh.asset; put(s, 'records', 's' + id, rec); }
    }
  }
  const now = line(x, told);
  if (told(x) && now !== x.filed) {
    if (rec?.body === x.filed) put(s, 'records', 's' + id, asItIs(now, rec));
    put(s, list, id, { ...x, filed: now });
  }
}
