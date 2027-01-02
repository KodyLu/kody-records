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
// Without a photo it is a record with an empty label; the site draws its cover.
const svg = x => `<svg viewBox="0 0 400 400" aria-hidden="true">${x}</svg>`;
// The record is the page's: dark coffee, pale grooves broken in two opposite places. With a photo, the photo is the sleeve, and the label of the record that shows at its side, as in the page (sleeved and pdisc). The label is as large on every record of the site.
const coffee = '<circle class="wax" cx="200" cy="200" r="195" stroke="#2e1810" stroke-width="5.5"/><path fill="none" stroke="#d9b99f" stroke-width="2.5" stroke-linecap="round" d="M339.0 95.3A174 174 0 0 1 121.0 355.0M61.0 304.7A174 174 0 0 1 279.0 45.0M346.5 128.5A163 163 0 0 1 155.1 356.7M53.5 271.5A163 163 0 0 1 244.9 43.3M288.8 63.3A163 163 0 0 1 319.2 88.8M111.2 336.7A163 163 0 0 1 80.8 311.2M326.0 115.0A152 152 0 0 1 138.2 338.9M74.0 285.0A152 152 0 0 1 261.8 61.1M321.5 145.9A133 133 0 0 1 167.8 329.0M78.5 254.1A133 133 0 0 1 232.2 71.0M270.5 87.2A133 133 0 0 1 298.8 111.0M129.5 312.8A133 133 0 0 1 101.2 289.0M298.7 128.3A122 122 0 0 1 146.5 309.7M101.3 271.7A122 122 0 0 1 253.5 90.3M297.1 146.2A111 111 0 0 1 163.9 305.0M102.9 253.8A111 111 0 0 1 236.1 95.0M263.7 109.1A111 111 0 0 1 278.5 121.5M136.3 290.9A111 111 0 0 1 121.5 278.5"/><circle cx="200" cy="200" r="92" fill="#d6e7d1"/>';
// The label of a B-Side, in the covers' drawing: one line across it, and the red dot.
const line = '<clipPath id="lab"><circle cx="200" cy="200" r="92"/></clipPath><path clip-path="url(#lab)" stroke="#4a2a1b" stroke-width="5.5" d="M100 232H300"/>', dot = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="#d8613c"/>`;
function record(el, empty) {
  el.classList.toggle('sleeved', !!now.pic);
  if (now.pic) {
    el.innerHTML = `<span class="rec">${svg(coffee)}<img alt="">${svg(dot(200, 200))}</span><img alt="">`;
    el.querySelectorAll('img').forEach(i => { i.src = now.pic.url; });
  } else {
    el.innerHTML = `<span class="rec">${svg(coffee + line + (empty ? dot(252, 168) : dot(200, 200)))}</span>${empty}`;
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
