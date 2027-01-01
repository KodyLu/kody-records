// The "New Record" page (/press), made to sit on the phone's Home Screen: choose photos, say a word about them or don't, Send. Claude makes the records (see src/press.js).
// The photos go as they are, with the day and the place inside, in small parts. They are kept on the phone until every part has arrived, so a lost connection or a closed app loses nothing.
const $ = id => document.getElementById(id);
const show = id => { for (const x of ['f', 'w', 'off']) $(x).hidden = x !== id; };
const PART = 524288, MOST = 60, LARGEST = 30e6; // the same in src/press.js
const call = async (path, method = 'GET', body, wait = 60) => {
  const r = await fetch('/api/' + path, { method, body, signal: AbortSignal.timeout(wait * 1000) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw { code: j.error || 'unavailable', status: r.status, ...j };
  return j;
};
const make = (tag, set = {}, ...kids) => { const e = Object.assign(document.createElement(tag), set); e.append(...kids.filter(Boolean)); return e; };
const many = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;

// ---------- kept on the phone ----------
// Two drawers: what is to be sent, and the photos themselves, one by one so that only one is ever in memory. If the phone has no room, they stay in memory and the page says so.
const spare = { parcels: new Map(), photos: new Map() };
let base;
const db = () => base ||= new Promise((ok, no) => {
  const r = indexedDB.open('press', 1);
  r.onupgradeneeded = () => { r.result.createObjectStore('parcels'); r.result.createObjectStore('photos'); };
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
}).catch(e => { base = null; throw e; });
const drawer = async (name, mode, act) => {
  const t = (await db()).transaction(name, mode), q = act(t.objectStore(name));
  return new Promise((ok, no) => { t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error || new Error('no room')); });
};
const keep = {
  put: (name, key, x) => drawer(name, 'readwrite', s => s.put(x, key)),
  get: async (name, key) => spare[name].get(key) ?? await drawer(name, 'readonly', s => s.get(key)),
  all: async name => [...spare[name].values(), ...await drawer(name, 'readonly', s => s.getAll()).catch(() => [])],
  async drop(x) {
    for (let k = 0; k < x.photos.length; k++) { spare.photos.delete(x.id + '/' + k); await drawer('photos', 'readwrite', s => s.delete(x.id + '/' + k)).catch(() => {}); }
    spare.parcels.delete(x.id); await drawer('parcels', 'readwrite', s => s.delete(x.id)).catch(() => {});
  },
};

// ---------- choosing ----------
let chosen = [], busy = false; // chosen: [{ file, mini, taken, placed }]
const words = { get() { try { return JSON.parse(localStorage.getItem('press')) || {}; } catch { return {}; } }, set(x) { try { x ? localStorage.setItem('press', JSON.stringify(x)) : localStorage.removeItem('press'); } catch {} } };
const grow = () => { const t = $('note'); t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; };
const typed = () => { const x = { note: $('note').value, loc: $('loc').value, date: $('date').value }; words.set(Object.values(x).some(Boolean) ? x : null); $('date').classList.toggle('none', !x.date); grow(); };
$('note').oninput = $('loc').oninput = $('date').oninput = typed;
const cross = '<svg viewBox="0 0 12 12" aria-hidden="true"><path stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M1.500 1.500l9 9M10.500 1.500l-9 9"/></svg>';
const plus = '<svg viewBox="0 0 60 60" aria-hidden="true"><path stroke="currentColor" stroke-width="7" stroke-linecap="round" d="M30 10v40M10 30h40"/></svg>';
function draw() {
  $('empty').hidden = !!chosen.length; $('pics').hidden = !chosen.length; $('send').disabled = busy || !chosen.length;
  $('pics').replaceChildren(...chosen.map((c, i) => make('li', {}, c.mini ? make('img', { src: c.mini, alt: `Photo ${i + 1}` }) : make('span', { className: 'no', textContent: c.file.name || 'Photo' }),
    make('button', { type: 'button', className: 'x', ariaLabel: `Take photo ${i + 1} out`, innerHTML: `<i>${cross}</i>`, disabled: busy, onclick: () => { chosen.splice(i, 1); draw(); } }))),
    ...(chosen.length && chosen.length < MOST ? [make('li', {}, make('button', { type: 'button', id: 'more', ariaLabel: 'Add more photos', innerHTML: plus, disabled: busy, onclick: () => $('file').click() }))] : []));
  const bare = chosen.filter(c => !c.placed).length, undated = chosen.filter(c => !c.taken).length;
  $('tell').textContent = !chosen.length ? '' : !bare && !undated ? `${many(chosen.length, 'photo')}, with the day and the place inside.`
    : `${many(chosen.length, 'photo')}. ${[undated && !$('date').value && `${undated} without a day`, bare && !$('loc').value.trim() && `${bare} without a place`].filter(Boolean).join(', ')}`.replace(/ $/, '') + (bare && !$('loc').value.trim() ? '. To send the place along, tap Options in the photo picker and turn on Location, or type it below.' : '');
}
$('loc').onchange = $('date').onchange = () => { typed(); draw(); };
$('empty').onclick = () => $('file').click();
$('file').onchange = async () => {
  const l = [...$('file').files]; $('file').value = '';
  if (!l.length || busy) return;
  $('err').textContent = ''; lock(true, 'Photos…');
  const room = MOST - chosen.length, big = l.filter(f => f.size > LARGEST || !f.size).length;
  for (const file of l.filter(f => f.size && f.size <= LARGEST).slice(0, room)) { chosen.push({ file, mini: await small(file), ...await notes(file) }); draw(); }
  if (big) $('err').textContent = `${many(big, 'photo')} can’t go from here: over 30 MB, or empty.`;
  else if (l.length > room) $('err').textContent = `${MOST} at a time. Send these, then the rest.`;
  lock(false);
};
// A little picture for the list, redrawn, so it carries no notes. Null when this browser can't open the photo; it is sent all the same.
async function small(f) {
  const from = URL.createObjectURL(f), im = new Image();
  try {
    im.src = from; await im.decode();
    const c = document.createElement('canvas'), w = im.naturalWidth, h = im.naturalHeight, a = Math.min(w, h); c.width = c.height = 240;
    c.getContext('2d').drawImage(im, (w - a) / 2, (h - a) / 2, a, a, 0, 0, 240, 240);
    return c.toDataURL('image/jpeg', .72);
  } catch { return null; } finally { URL.revokeObjectURL(from); im.src = ''; }
}
// Whether the photo says when and where it was taken. Only to tell Kody: Claude reads the real thing. Works for JPG and HEIC, as in new.js.
async function notes(f) {
  const out = { taken: false, placed: false };
  try {
    const u = new Uint8Array(await f.arrayBuffer()), v = new DataView(u.buffer);
    for (let i = u.indexOf(69); i >= 0 && i < u.length - 20; i = u.indexOf(69, i + 1)) {
      if (v.getUint32(i) !== 0x45786966 || v.getUint16(i + 4) !== 0) continue; // "Exif" and two zeros
      const t = i + 6, le = v.getUint16(t) === 0x4949;
      if (!le && v.getUint16(t) !== 0x4d4d) continue;
      const n16 = o => v.getUint16(t + o, le), n32 = o => v.getUint32(t + o, le);
      if (n16(2) !== 42) continue;
      const find = (at, tag) => { for (let k = 0, n = n16(at); k < n; k++) if (n16(at + 2 + k * 12) === tag) return at + 2 + k * 12 + 8; return 0; };
      const more = find(n32(4), 0x8769), gps = find(n32(4), 0x8825);
      out.taken = !!(more && find(n32(more), 0x9003)); out.placed = !!(gps && find(n32(gps), 2));
      return out;
    }
  } catch {}
  return out;
}

// ---------- sending ----------
function lock(on, say) { busy = on; $('send').textContent = on ? say : 'Send'; for (const x of ['note', 'loc', 'date']) $(x).disabled = on; draw(); }
const stamp = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}T${z(d.getHours())}:${z(d.getMinutes())}`; };
$('w').onsubmit = async e => {
  e.preventDefault(); if (busy || !chosen.length) return;
  document.activeElement?.blur(); $('err').textContent = ''; lock(true, 'Keeping…');
  const x = { id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), at: Date.now(), local: stamp(), note: $('note').value.trim(), loc: $('loc').value.trim(), date: $('date').value,
    mini: chosen.find(c => c.mini)?.mini || '', photos: chosen.map(({ file: f }) => ({ name: f.name, type: f.type, size: f.size })) };
  navigator.storage?.persist?.().catch(() => {});
  try {
    let room = true;
    for (let k = 0; k < chosen.length; k++) {
      const b = await chosen[k].file.arrayBuffer(), key = x.id + '/' + k;
      if (room) try { await keep.put('photos', key, b); continue; } catch { room = false; }
      spare.photos.set(key, chosen[k].file); x.loose = true;
    }
    if (!x.loose) try { await keep.put('parcels', x.id, x); } catch { x.loose = true; }
    if (x.loose) spare.parcels.set(x.id, x);
  } catch { await keep.drop(x); lock(false); $('err').textContent = 'The phone wouldn’t hand over one of these. Nothing was sent. Choose them again.'; return; }
  chosen = []; $('note').value = $('loc').value = $('date').value = ''; typed(); lock(false);
  await list(); $('sent').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); pump();
};
// One after the other, oldest first. Without a connection it tries again by itself: after 2 seconds, then less and less often, and at once when the phone is back online or the app is opened.
let pumping = false, again, tries = 0, trouble = '', far = {}; // far: how much of each parcel has arrived, in bytes
const gone = new Set(); // taken back while it was on its way
async function pump() {
  if (pumping) return;
  pumping = true; clearTimeout(again); let next = false;
  try {
    for (;;) {
      const x = (await keep.all('parcels')).filter(x => !x.no && !gone.has(x.id)).sort((a, b) => a.at - b.at)[0];
      if (!x) break;
      try { await send(x); tries = 0; trouble = ''; } catch (e) {
        if (gone.has(x.id)) continue;
        if (e?.status === 401) { trouble = 'out'; show('f'); $('e').textContent = 'You’ve been signed out. Sign in and it carries on. Everything is still here.'; break; }
        if (e?.status === 400) { x.no = true; if (spare.parcels.has(x.id)) spare.parcels.set(x.id, x); else await keep.put('parcels', x.id, x).catch(() => spare.parcels.set(x.id, x)); continue; }
        trouble = 'line'; next = true; break;
      }
    }
  } finally { pumping = false; }
  if (next) again = setTimeout(pump, [2, 5, 15, 30, 60][Math.min(tries++, 4)] * 1000);
  list();
}
async function send(x) {
  let { state, got } = await call('press/' + x.id, 'PUT', JSON.stringify({ ...x, photos: x.photos }));
  if (state === 'coming') {
    far[x.id] = 0;
    for (const [k, p] of x.photos.entries()) {
      const have = new Set(got[k] || []), all = Math.ceil(p.size / PART); let file;
      for (let n = 0; n < all; n++) {
        if (gone.has(x.id)) throw { code: 'gone' };
        if (!have.has(n)) { file ||= new Blob([await keep.get('photos', x.id + '/' + k)]); await call(`press/${x.id}/${k}/${n}`, 'PUT', file.slice(n * PART, (n + 1) * PART), 90); trouble = ''; tries = 0; }
        far[x.id] += Math.min(PART, p.size - n * PART); bar(x);
      }
    }
    if (gone.has(x.id)) throw { code: 'gone' };
    await call(`press/${x.id}/sent`, 'POST');
  }
  await keep.drop(x); delete far[x.id];
  await list(true);
}
function bar(x) {
  const e = document.querySelector(`[data-id="${x.id}"]`); if (!e) return;
  const all = x.photos.reduce((a, p) => a + p.size, 0);
  e.querySelector('progress').value = far[x.id] / all; e.querySelector('.st').textContent = sending(x);
}
const sending = x => x.no ? 'This one didn’t go through' : trouble === 'line' ? 'Waiting for a connection' : `Sending, ${Math.floor(100 * (far[x.id] || 0) / x.photos.reduce((a, p) => a + p.size, 0))}%`;
addEventListener('online', () => { tries = 0; pump(); });

// ---------- what became of it ----------
// Claude looks at these hours, in Taipei (the scheduled task in Kody's project). Shown on the phone's own clock.
const HOURS = [0, 6, 9, 12, 15, 18, 21];
function nextLook(now = Date.now()) {
  const day = Math.floor((now + 8 * 36e5) / 864e5) * 864e5 - 8 * 36e5;
  const at = [...HOURS, 24].map(h => day + h * 36e5).find(t => t > now), d = new Date(at);
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
}
let there = [];
const when = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
async function list(fresh) {
  const mine = (await keep.all('parcels')).sort((a, b) => b.at - a.at), ids = new Set(mine.map(x => x.id));
  if (fresh) try { there = (await call('press')).parcels; } catch {}
  const row = (x, st, su, more = []) => { const e = make('li', {}, x.mini ? make('img', { className: 'pic', src: x.mini, alt: '' }) : make('span', { className: 'pic' }), make('div', {}, make('div', { className: 'st', textContent: st }), su && make('div', { className: 'su two', textContent: su })), ...more); e.dataset.id = x.id; return e; };
  const about = x => [when(x.at), many(x.photos.length, 'photo'), x.note].filter(Boolean).join(', '), back = (x, say) => make('div', { className: 'acts' }, make('button', { type: 'button', className: 'plain', textContent: say, onclick: () => takeBack(x) }));
  $('list').replaceChildren(
    ...mine.map(x => { const e = row(x, sending(x), x.no ? 'Take it back and send the photos again.' : trouble === 'line' ? (x.loose ? 'Keep this open. The phone has no room to hold on to them.' : 'Nothing is lost. It carries on by itself, or when you next open this.') : about(x),
      [back(x, 'Take back')]); if (!x.no) e.children[1].append(make('progress', { max: 1, value: (far[x.id] || 0) / x.photos.reduce((a, p) => a + p.size, 0), ariaLabel: 'How much has arrived' })); return e; }),
    ...there.filter(x => !ids.has(x.id) && !gone.has(x.id)).map(x => x.state === 'up'
      ? row({ ...x, mini: x.records[0]?.cover ? '/_blob/' + x.records[0].cover : x.mini }, x.records.length > 1 ? `Out, as ${x.records.length} records` : 'It’s out', '', [make('div', { className: 'wide' }, ...x.records.map(r => make('a', { href: r.path, target: '_blank', rel: 'noopener', textContent: r.title || 'See it' })))])
      : x.state === 'asked' ? row(x, 'Claude has a question', x.why + ' Answer in the project.', [back(x, 'Take back')])
      : x.state === 'coming' ? row(x, 'Only part of this arrived', 'The rest is on the phone it was sent from.', [back(x, 'Take back')])
      : row(x, `Waiting. Claude looks at ${nextLook()}`, about(x), [back(x, 'Take back')])));
  $('sent').hidden = !$('list').children.length;
}
async function takeBack(x) {
  if (!confirm('Take this back? It won’t become a record. The photos stay in your own library.')) return;
  gone.add(x.id);
  try { await call('press/' + x.id, 'DELETE'); await keep.drop(x); there = there.filter(y => y.id !== x.id); }
  catch { gone.delete(x.id); $('err').textContent = 'That didn’t work just now. Try again.'; $('err').scrollIntoView({ block: 'center' }); }
  list(); pump();
}
$('out').onclick = async () => { if (busy) return; try { await call('logout', 'POST'); there = []; show('f'); } catch { $('err').textContent = 'That didn’t sign out. Try again.'; } };

// ---------- opening ----------
// Without a connection it opens all the same on a phone that was signed in before: photos can be chosen, and go once there is one.
const was = { get: () => { try { return localStorage.getItem('press-in') === '1'; } catch { return false; } }, set: on => { try { on ? localStorage.setItem('press-in', '1') : localStorage.removeItem('press-in'); } catch {} } };
window.signedIn = () => { $('p').value = ''; $('e').textContent = ''; trouble = ''; was.set(true); ready(); };
function ready() {
  const x = words.get(); $('note').value = x.note || ''; $('loc').value = x.loc || ''; $('date').value = x.date || '';
  show('w'); typed(); draw(); list(true); pump();
}
async function open() {
  try { (await call('me', 'GET', undefined, 15)).owner ? window.signedIn() : (was.set(false), show('f')); } catch { was.get() ? ready() : show('off'); }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden && !$('w').hidden) { tries = 0; list(true); pump(); } });
$('retry').onclick = open;
open();
