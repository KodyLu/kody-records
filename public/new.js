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
  $('t').value = draft.text || '';
  document.querySelector('[name=who][value=diary]').checked = true;
  write();
}
function write() {
  $('h').textContent = now.list ? 'Edit B-Side' : 'New B-Side'; $('post').textContent = now.list ? 'Save' : 'Post'; $('out').hidden = !!now.list; $('err').textContent = '';
  $('el').hidden = !now.en; $('en').value = now.en || '';
  show('w'); typed(); draw();
}
// What goes out to everyone in Chinese goes out in English. "Only me" stays as it is.
const chinese = t => /\p{Script=Han}/u.test(t), forAll = () => document.querySelector('[name=who]:checked').value === 'diary';
const grow = t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 4 + 'px'; };
function typed() {
  const t = $('t'), n = 280 - t.value.length;
  grow(t); grow($('en'));
  $('zh').hidden = !!now.en || !forAll() || !chinese(t.value);
  $('n').textContent = n <= 60 ? n + ' left' : '';
  if (!now.list) keep.set(t.value ? { id: now.id, text: t.value } : null);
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
  $('disc').setAttribute('aria-label', now.pic ? 'Change photo' : 'Add a photo'); $('rm').hidden = !now.pic;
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
  try { swap(await shrink(f)); } catch { $('err').textContent = 'This phone can’t open that photo. Try another one.'; }
  lock(false);
};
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
    if (now.en && $('en').value.trim()) doc.en = $('en').value.trim();
    if (p) doc.photos = [{ asset: p.asset, ...(p.sm ? { sm: p.sm } : {}), w: p.w, h: p.h, cap: '', n: 1 }];
    const { data } = await call(`doc/${list}/${now.id}`, 'PUT', JSON.stringify(doc));
    // Moved between Everyone and Only me: it must not stay in the first place as well.
    if (now.list && now.list !== list) await call(`doc/${now.list}/${now.id}`, 'DELETE');
    Object.assign(now, { list, date: doc.date, at: doc.at, local, en: data?.en || '' }); keep.set(null);
    for (const x of now.old?.splice(0) || []) for (const id of [x.asset, x.sm]) if (id) call('photo/' + id, 'DELETE').catch(() => {});
    record($('d-disc'), '');
    if (list === 'diary' && !now.en && chinese(body)) putOut(body); else sent(body, list === 'private' ? 'mine' : 'out');
  } catch (x) {
    if (x?.code === 'signed_out') { $('e').textContent = 'You’ve been signed out. Sign in and press Post again. Everything is still here.'; show('f'); }
    else $('err').textContent = 'That didn’t send. Everything is still here, so try again.';
  }
  lock(false);
};
// How it went. A line in Chinese is saved at once, but only goes out when it is in English: that isn't called out before it is.
function sent(body, how) {
  const en = how === 'out' && now.en;
  $('d-h').textContent = { mine: 'Kept for you.', out: 'It’s out.', soon: 'Almost out.', late: 'Saved, but not out yet.' }[how];
  $('d-t').textContent = en || body; $('d-was').textContent = en ? body : ''; $('d-was').hidden = !en;
  $('d-n').textContent = { soon: 'Putting it into English takes about half a minute. You can close this: it goes out by itself.', late: 'It couldn’t be put into English just now. The site keeps trying, and it goes out by itself when that works.' }[how] || '';
  $('d-n').hidden = !$('d-n').textContent;
  $('go').hidden = how !== 'late'; $('go').onclick = () => putOut(body);
  $('see').hidden = how !== 'out'; $('see').href = '/b-sides/' + now.id.slice(-6);
  show('done'); $('d-h').focus();
}
async function putOut(body) {
  const mine = now, here = () => now === mine && !$('done').hidden; // another one may have been started meanwhile
  sent(body, 'soon');
  // A phone that goes to sleep drops the first request. By the second the site has usually finished.
  for (let i = 0; i < 2 && !mine.en; i++) try { mine.en = (await call('english/' + mine.id, 'POST', undefined, 150)).data?.en || ''; } catch (x) { if (x?.code) break; }
  if (here()) sent(body, mine.en ? 'out' : 'late');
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
