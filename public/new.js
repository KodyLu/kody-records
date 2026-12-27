// The "New B-Side" page (/new), made to sit on the phone's Home Screen: one line, one photo, Post.
// It saves the same way as the studio does, so what is posted here can be edited there. Without the password it shows only the sign-in.
const $ = id => document.getElementById(id);
const show = id => { for (const x of ['f', 'w', 'done', 'off']) $(x).hidden = x !== id; scrollTo(0, 0); };
const call = async (path, method = 'GET', body, wait = 60) => {
  const r = await fetch('/api/' + path, { method, body, signal: AbortSignal.timeout(wait * 1000) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw { code: j.error || 'unavailable' };
  return j;
};

// ---------- what is being written ----------
// The line is kept on the phone until it is posted, so closing the app loses nothing. The id is kept with it, so posting twice can't make two.
const newId = () => 'k' + Date.now().toString(36);
const keep = { get() { try { return JSON.parse(localStorage.getItem('b-side')) || {}; } catch { return {}; } }, set(x) { try { x ? localStorage.setItem('b-side', JSON.stringify(x)) : localStorage.removeItem('b-side'); } catch {} } };
let now, busy = false, left = 0; // now: { id, pic, list, date, at, local, en, old }. list is where it was saved, once it has been.
function start(draft = {}) {
  if (now?.pic?.url) URL.revokeObjectURL(now.pic.url);
  now = { id: draft.id || newId(), pic: null };
  $('t').value = draft.text || ''; $('en').value = draft.en || '';
  document.querySelector('[name=who][value=diary]').checked = true;
  write();
}
function write() {
  $('h').textContent = now.list ? 'Edit B-Side' : 'New B-Side'; $('post').textContent = now.list ? 'Save' : 'Post'; $('out').hidden = !!now.list; $('err').textContent = '';
  if (now.list) $('en').value = now.en || '';
  show('w'); typed(); draw();
}
// What goes out to everyone in Chinese goes out in English. "Only me" stays as it is.
const chinese = t => /\p{Script=Han}/u.test(t), forAll = () => document.querySelector('[name=who]:checked').value === 'diary';
const hint = () => { $('look').hidden = !(now.pic && forAll()); }; // a photo for everyone is looked at first
const grow = t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 4 + 'px'; };
function typed() {
  const t = $('t'), n = 280 - t.value.length;
  $('el').hidden = !forAll() || !(now.en || chinese(t.value));
  grow(t); grow($('en')); hint();
  $('n').textContent = n <= 60 ? n + ' left' : '';
  if (!now.list) keep.set(t.value ? { id: now.id, text: t.value, en: $('en').value } : null);
}
$('t').oninput = $('en').oninput = () => { $('err').textContent = ''; typed(); };
for (const x of document.querySelectorAll('[name=who]')) x.onchange = typed;

// ---------- the record ----------
// Without a photo it is the coloured record the site will show: the colour comes from the id, as in the page.
const wax = ['#f28b9d', '#a8d5ec', '#f6cf9c', '#5a3220', '#f9b4c0', '#2f6d96'];
const colour = id => wax[[...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 6];
const rings = (l, c, o) => l.map(r => `<circle cx="200" cy="200" r="${r}" fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width="1.4"/>`).join('');
const shine = '<g fill="#fff" opacity=".16"><path d="M200 200L59 65A196 196 0 0 1 118 24z"/><path d="M200 200L341 335A196 196 0 0 1 282 376z"/></g>';
const svg = x => `<svg viewBox="0 0 400 400" aria-hidden="true">${x}</svg>`, hole = '<circle cx="200" cy="200" r="7" fill="#26140c"/>';
// With a photo: a black record with the photo as its big label, the same as black and flexi in the page.
const black = `<circle cx="200" cy="200" r="196" fill="#26140c" stroke="#7d5744" stroke-width="1.6"/><g fill="none" stroke="#4a3025" stroke-width="1.2">${[188, 180, 172, 164, 156].map(r => `<circle cx="200" cy="200" r="${r}"/>`).join('')}</g><g fill="#fff" opacity=".05"><path d="M200 200L52.7 71.9A195.2 195.2 0 0 1 136.4 15.4zM200 200L347.3 328.1A195.2 195.2 0 0 1 263.6 384.6z"/><path d="M200 200L62.0 62.0A195.2 195.2 0 0 1 123.7 20.3zM200 200L338.0 338.0A195.2 195.2 0 0 1 276.3 379.7z"/><path d="M200 200L71.9 52.7A195.2 195.2 0 0 1 111.4 26.1zM200 200L328.1 347.3A195.2 195.2 0 0 1 288.6 373.9z"/><path d="M200 200L82.5 44.1A195.2 195.2 0 0 1 99.5 32.7zM200 200L317.5 355.9A195.2 195.2 0 0 1 300.5 367.3z"/></g>`;
function record(el, empty) {
  if (now.pic) {
    el.innerHTML = svg(black) + '<img alt="">' + svg('<circle cx="200" cy="200" r="146" fill="none" stroke="#fff3d9" stroke-width="3"/><circle cx="200" cy="200" r="6" fill="#26140c" stroke="#fff" stroke-width="2.5"/>');
    el.querySelector('img').src = now.pic.url;
  } else {
    const c = colour(now.id), dark = c === '#5a3220' || c === '#2f6d96';
    el.innerHTML = svg(`<circle cx="200" cy="200" r="198" fill="${c}"/>${rings([184, 168, 152, 136, 120, 104], dark ? '#fff' : '#26140c', .3)}${shine}<circle cx="200" cy="200" r="80" fill="#fff"/>${empty ? '' : hole}`) + empty;
  }
}
function draw() {
  record($('disc'), '<span class="pick"><svg viewBox="0 0 60 60" aria-hidden="true"><path stroke="currentColor" stroke-width="9" d="M30 4v52M4 30h52"/></svg>Photo</span>');
  $('disc').setAttribute('aria-label', now.pic ? 'Change photo' : 'Add a photo'); $('rm').hidden = !now.pic; hint();
}
$('disc').onclick = () => { if (!busy) $('file').click(); };
$('rm').onclick = () => { if (!busy) swap(null); };
function swap(pic) {
  const was = now.pic;
  if (was?.asset) (now.old ||= []).push(was); // uploaded already: deleted once the B-Side no longer uses it
  if (was?.url) URL.revokeObjectURL(was.url);
  now.pic = pic; draw();
}
$('file').onchange = async () => {
  const f = $('file').files[0]; $('file').value = '';
  if (!f || busy) return;
  lock(true, 'Photo…'); $('err').textContent = '';
  try { const [pic, near] = await Promise.all([shrink(f), spot(f)]); swap({ ...pic, near }); } catch { $('err').textContent = 'This phone can’t open that photo. Try another one.'; }
  lock(false);
};
// Where a photo was taken, from the notes inside the file, to a tenth of a degree. That is some ten kilometres: enough to find the city, not the street. Nothing in the photo that is
// uploaded says it, since redrawing drops the notes. Works for JPG and HEIC. null when the phone left the place out.
async function spot(f) {
  try {
    const u = new Uint8Array(await f.arrayBuffer()), v = new DataView(u.buffer);
    for (let i = u.indexOf(69); i >= 0 && i < u.length - 20; i = u.indexOf(69, i + 1)) {
      if (v.getUint32(i) !== 0x45786966 || v.getUint16(i + 4) !== 0) continue; // "Exif" and two zeros
      const t = i + 6, le = v.getUint16(t) === 0x4949;
      if (!le && v.getUint16(t) !== 0x4d4d) continue;
      const n16 = o => v.getUint16(t + o, le), n32 = o => v.getUint32(t + o, le);
      if (n16(2) !== 42) continue;
      const find = (at, tag) => { for (let k = 0, n = n16(at); k < n; k++) if (n16(at + 2 + k * 12) === tag) return at + 2 + k * 12 + 8; return 0; };
      const gps = find(n32(4), 0x8825); if (!gps) return null;
      const g = n32(gps), side = tag => { const at = find(g, tag); return at ? String.fromCharCode(v.getUint8(t + at)) : ''; };
      const deg = tag => { const at = find(g, tag); if (!at) return NaN; const o = n32(at); return [0, 1, 2].reduce((d, k) => d + (n32(o + k * 8) / (n32(o + k * 8 + 4) || 1)) / 60 ** k, 0); };
      const at = [deg(2) * (side(1) === 'S' ? -1 : 1), deg(4) * (side(3) === 'W' ? -1 : 1)].map(d => Math.round(d * 10) / 10);
      return at.every(Number.isFinite) && at.some(Boolean) ? at : null;
    }
  } catch {}
  return null;
}
// Two sizes, like the studio: 2200 pixels, and 900 for lists and link previews. Redrawing also drops where the photo was taken.
async function shrink(f) {
  const from = URL.createObjectURL(f), im = new Image();
  try {
    im.src = from; await im.decode();
    const at = async (most, q) => {
      const k = Math.min(1, most / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
      c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height);
      const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', q)); if (!blob) throw 0;
      return { blob, w: c.width, h: c.height };
    };
    const big = await at(2200, .86), mini = Math.max(big.w, big.h) > 900 ? (await at(900, .8)).blob : null;
    return { ...big, mini, url: URL.createObjectURL(mini || big.blob) };
  } finally { URL.revokeObjectURL(from); }
}

// ---------- posting ----------
const label = () => now.list ? 'Save' : 'Post';
function lock(on, say) { busy = on; $('post').disabled = on; $('post').textContent = on ? say : label(); $('t').readOnly = $('en').readOnly = on; }
// The date and time on this phone's clock, such as 2026-12-25T23:40: the site shows it as it is, wherever the visitor is.
const stamp = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}T${z(d.getHours())}:${z(d.getMinutes())}`; };
$('w').onsubmit = async e => {
  e.preventDefault(); if (busy) return;
  const body = $('t').value.trim(), list = document.querySelector('[name=who]:checked').value, p = now.pic;
  $('err').textContent = '';
  if (!body && !p) { $('err').textContent = 'It’s silent. Write something or add a photo.'; return; }
  document.activeElement?.blur(); lock(true, now.list ? 'Saving…' : 'Posting…');
  try {
    if (p && !p.asset) p.asset = (await call('photo', 'POST', p.blob)).id;
    if (p?.mini && !p.sm) try { p.sm = (await call('photo', 'POST', p.mini)).id; } catch {}
    const local = now.local || stamp(), doc = { title: '', date: now.date || local.slice(0, 10), body, at: now.at || Date.now(), local };
    const en = $('el').hidden ? '' : $('en').value.trim();
    if (en && chinese(body)) Object.assign(doc, { en }, now.list ? {} : { own: true }); // typed before it was ever saved: it is Kody's own
    if (p) doc.photos = [{ asset: p.asset, ...(p.sm ? { sm: p.sm } : {}), ...(p.near ? { near: p.near } : {}), w: p.w, h: p.h, cap: '', n: 1 }];
    const { data } = await call(`doc/${list}/${now.id}`, 'PUT', JSON.stringify(doc));
    // Moved between Everyone and Only me: it must not stay in the first place as well.
    if (now.list && now.list !== list) await call(`doc/${now.list}/${now.id}`, 'DELETE');
    Object.assign(now, { list, date: doc.date, at: doc.at, local, en: data?.en || '', wait: !!data?.wait }); keep.set(null);
    for (const x of now.old?.splice(0) || []) for (const id of [x.asset, x.sm]) if (id) call('photo/' + id, 'DELETE').catch(() => {});
    record($('d-disc'), '');
    sent(body, list === 'private' ? 'mine' : now.wait || (!now.en && chinese(body)) ? 'soon' : 'out');
  } catch (x) {
    if (x?.code === 'signed_out') { $('e').textContent = 'You’ve been signed out. Sign in and press Post again. Everything is still here.'; show('f'); }
    else $('err').textContent = 'That didn’t send. Everything is still here, so try again.';
  }
  lock(false);
};
// How it went. Everything is saved at once. A line in Chinese only goes out when it has its English, which Claude writes unless Kody already did, and a photo once Claude has looked at it.
function sent(body, how) {
  const en = how !== 'mine' && now.en, foreign = how === 'soon' && !now.en && chinese(body);
  $('d-h').textContent = { mine: 'Kept for you.', out: 'It’s out.', soon: 'Saved. Not out yet.' }[how];
  $('d-t').textContent = en || body; $('d-was').textContent = en ? body : ''; $('d-was').hidden = !en;
  $('d-n').textContent = how === 'soon' ? `Claude ${[now.wait && 'checks the photo', foreign && 'puts it into English'].filter(Boolean).join(' and ')}, usually within 6 hours. Then it goes out by itself, with the time you posted it. You can close this.` : '';
  $('d-n').hidden = how !== 'soon';
  $('go').hidden = !foreign; $('go').onclick = () => { write(); $('en').focus(); };
  $('see').hidden = how !== 'out'; $('see').href = '/b-sides/' + now.id.slice(-6);
  show('done'); $('d-h').focus();
}
$('again').onclick = () => { start(); $('t').focus(); };
$('fix').onclick = write;
$('out').onclick = async () => { if (busy) return; try { await call('logout', 'POST'); show('f'); } catch { $('err').textContent = 'That didn’t sign out. Try again.'; } };
// Coming back to a finished one later: open on a new one, as the icon says.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) left = Date.now();
  else if (!$('done').hidden && Date.now() - left > 60000) start();
});

// ---------- opening ----------
window.signedIn = () => { $('p').value = ''; now ? write() : start(keep.get()); };
async function open() {
  try { (await call('me')).owner ? window.signedIn() : show('f'); } catch { show('off'); }
}
$('retry').onclick = open;
open();
