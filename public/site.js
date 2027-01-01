// Gives the page its storage: the same small interface it was written against, backed by this site's own /api.
{
  // Editing happens at /admin only. Everywhere else the page is the visitor's, even for a signed-in owner.
  const editing = location.pathname === '/admin';
  if (editing && !location.hash) history.replaceState(null, '', '#studio');
  let all = null, subs = [];
  const call = async (path, method = 'GET', body, asked) => {
    const r = await (asked || fetch('/api/' + path, { method, body }));
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw { code: j.error || 'unavailable' };
    return j;
  };
  // The page's head has already asked for what visitors see (window.early). If that failed, it is asked for again until there is an answer: after a second, then after
  // five, and less and less often up to every five minutes. Coming back to the page, or back online, asks right away. Meanwhile the page says what is going on (onstuck).
  const pause = ms => new Promise(go => {
    const from = Date.now(), end = () => { clearTimeout(t); removeEventListener('online', now); document.removeEventListener('visibilitychange', now); go(); };
    const now = () => { if (!document.hidden && Date.now() - from > 3000) end(); }, t = setTimeout(end, ms);
    addEventListener('online', now); document.addEventListener('visibilitychange', now);
  });
  // A browser that has been here before keeps what visitors got last time (`kept`), and the page is drawn from that at once. The answer from the store follows,
  // and only the lists that are different by then are drawn again. Never in the studio, and nothing is kept there: this is only what every visitor is sent.
  const kept = {
    key: 'kody-records-all',
    get() { try { const j = JSON.parse(localStorage.getItem(this.key)); return j && j.v === 1 && j.all && Array.isArray(j.all.records) ? j.all : null; } catch { return null; } },
    set(j) { try { localStorage.setItem(this.key, JSON.stringify({ v: 1, all: j })); } catch { try { localStorage.removeItem(this.key); } catch {} } },
  };
  if (!editing) all = kept.get();
  const before = !!all;
  const load = (async () => {
    for (let n = 0; ; n++) {
      try {
        const j = await (editing ? call('all?edit') : call('all', 'GET', undefined, n ? undefined : window.early));
        if (!editing) kept.set(j);
        if (!before) return (all = j);
        const was = all; all = j;
        for (const k in j) if (Array.isArray(j[k]) && JSON.stringify(j[k]) !== JSON.stringify(was[k])) tell(k);
        return j;
      }
      catch { if (n && !before) { window.claude.stuck = true; window.claude.onstuck?.(); } }
      await pause(n ? Math.min(300e3, 5e3 * 2 ** (n - 1)) * (.8 + Math.random() * .4) : 1000);
    }
  })();
  const ready = before ? Promise.resolve() : load;
  const key = p => p.startsWith('data/users/') ? 'private' : p;
  const snap = k => ({ docs: (all[k] || []).map(x => ({ id: x.id, data: () => x.data })), metadata: { fromCache: false } });
  const tell = k => subs.filter(s => s.k === k).forEach(s => s.next(snap(k)));
  const doc = (k, id) => ({
    async set(data) { const r = await call(`doc/${k}/${id}`, 'PUT', JSON.stringify(data)); all[k] = [...all[k].filter(x => x.id !== id), { id, data: r.data || data }]; tell(k); },
    async delete() { await call(`doc/${k}/${id}`, 'DELETE'); all[k] = all[k].filter(x => x.id !== id); tell(k); },
  });
  const collection = p => {
    const k = key(p);
    return {
      doc: id => doc(k, id),
      add: data => doc(k, crypto.randomUUID()).set(data),
      onSnapshot(next) { ready.then(() => { subs.push({ k, next }); next(snap(k)); }); },
    };
  };
  const owner = () => editing ? load.then(j => j.owner) : Promise.resolve(false); // the site itself is the visitor's, whoever is signed in

  // The visitors' log (README.md). A page counts once it has been on screen for a moment, so flicking past isn't a visit to each one.
  // A visit lasts until half an hour passes without a new page. Its number is random, stays in this tab, and says nothing about who it is.
  // A browser that has opened the studio is Kody's and is never counted again, signed in or not.
  const mine = { get on() { try { return !!localStorage.getItem('kody-records-mine'); } catch { return false; } }, set() { try { localStorage.setItem('kody-records-mine', '1'); } catch {} } };
  if (editing) load.then(j => { if (j.owner) mine.set(); });
  let told = '', soon = 0, visit = {};
  try { visit = JSON.parse(sessionStorage.getItem('kody-records-visit')) || {}; } catch {}
  const shown = () => {
    const at = location.pathname, now = Date.now(), ua = navigator.userAgent;
    if (document.hidden || at === told) return; // hidden: a page the browser opened in advance, or a tab in the background
    told = at;
    if (!visit.id || now - visit.at > 30 * 60e3) visit = { id: crypto.randomUUID() };
    visit.at = now;
    try { sessionStorage.setItem('kody-records-visit', JSON.stringify(visit)); } catch {}
    const on = /iPhone|iPod|Android.*Mobile/.test(ua) ? 'phone' : /iPad|Android/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1) ? 'tablet' : 'computer';
    call('visit', 'POST', JSON.stringify({ id: visit.id, at, on, from: document.referrer.slice(0, 300) })).catch(() => {});
  };
  const seen = () => { clearTimeout(soon); if (!editing && !location.hash && !navigator.webdriver && !mine.on) soon = setTimeout(shown, 1500); };
  document.addEventListener('visibilitychange', seen);
  const kit = {
    db: { collection, doc: p => { const i = p.lastIndexOf('/'); return doc(key(p.slice(0, i)), p.slice(i + 1)); } },
    user: { canEdit: owner, id: async () => (await owner()) ? 'owner' : null },
    // The things a visitor can send. Kept apart from db, which only the owner can write to.
    mail: { letter: x => call('letter', 'POST', JSON.stringify(x)), label: x => call('label', 'POST', JSON.stringify(x)), reply: x => call('reply', 'POST', JSON.stringify(x)), treat: () => call('treat', 'POST') },
    songs: q => call('songs?q=' + encodeURIComponent(q)),
    albums: { find: q => call('albums?q=' + encodeURIComponent(q)), artists: q => call('artists?q=' + encodeURIComponent(q)), songs: (id, c) => call(`albums/${id}?c=${c}`), cover: (u, big) => '/api/cover?u=' + encodeURIComponent(u) + (big ? '&big=1' : '') },
    assets: { upload: blob => call('photo', 'POST', blob), delete: id => call('photo/' + id, 'DELETE') },
  };
  // paths: visitors get real addresses (/planet-nasa/…); the studio keeps everything on /admin, after a #.
  window.claude = { use: async name => kit[name] || null, paths: !editing, seen };

  // The studio page's own buttons, and the way out of editing. Nothing on the visitors' site links to the studio: the owner types /admin.
  window.claude.desk = {
    done: () => { location.href = '/' + (location.hash === '#studio' ? '' : location.hash); },
    visits: () => call('visits'),
    // Saves the owner's own English for the pieces of a page, as pairs: [the Chinese, the English].
    english: async (id, pairs) => {
      const { docs } = await call('english/' + id, 'POST', JSON.stringify(pairs));
      for (const k of new Set(docs.map(d => d.list))) { all[k] = all[k].map(x => { const d = docs.find(d => d.list === k && d.id === x.id); return d ? { id: x.id, data: d.data } : x; }); tell(k); }
    },
    // Has the songs chart follow a playlist, and reads it now.
    follow: async from => { const { data } = await call('songs/follow', 'POST', JSON.stringify({ from })); all.tracklists = [...all.tracklists.filter(x => x.id !== 'songs'), { id: 'songs', data }]; tell('tracklists'); },
    backup: b => { if (!b.busy) backup(b); },
    // The key is asked for inside the copy itself: Safari only lets a page copy while it still counts as a tap.
    key: async b => {
      if (b.busy) return;
      b.busy = true;
      const say = b.textContent, key = call('backup-key').then(j => j.key);
      key.catch(() => {});
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'text/plain': key.then(k => new Blob([k], { type: 'text/plain' })) })]);
        b.textContent = 'Copied';
      } catch { b.textContent = 'Couldn’t copy. Try again'; }
      setTimeout(() => { b.textContent = say; b.busy = false; }, 2500);
    },
    signout: async () => { await call('logout', 'POST').catch(() => {}); location.href = /[?&]app\b/.test(location.search) ? '/login?app' : '/'; },
  };

  // ---------- backup: every photo at full size, every text as a .txt file, and data.json with the lot ----------
  const table = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
  const crc = u => { let c = ~0; for (let i = 0; i < u.length; i++) c = table[(c ^ u[i]) & 255] ^ (c >>> 8); return ~c >>> 0; };
  function zip() {
    const parts = [], index = [], text = new TextEncoder(), used = new Set(); let at = 0;
    const now = new Date(), stamp = [now.getHours() << 11 | now.getMinutes() << 5 | now.getSeconds() >> 1, now.getFullYear() - 1980 << 9 | now.getMonth() + 1 << 5 | now.getDate()];
    const pack = list => { const v = new DataView(new ArrayBuffer(list.reduce((n, [s]) => n + s, 0))); let o = 0; for (const [s, x] of list) { s === 2 ? v.setUint16(o, x, true) : v.setUint32(o, x, true); o += s; } return v.buffer; };
    return {
      add(path, data) {
        const dot = path.lastIndexOf('.'); let p = path;
        for (let i = 2; used.has(p.toLowerCase()); i++) p = path.slice(0, dot) + ' ' + i + path.slice(dot);
        used.add(p.toLowerCase());
        const u = typeof data === 'string' ? text.encode(data) : new Uint8Array(data), name = text.encode(p);
        const same = [[2, 20], [2, 0x800], [2, 0], [2, stamp[0]], [2, stamp[1]], [4, crc(u)], [4, u.length], [4, u.length], [2, name.length], [2, 0]];
        parts.push(pack([[4, 0x04034b50], ...same]), name, new Blob([u]));
        index.push(pack([[4, 0x02014b50], [2, 20], ...same, [2, 0], [2, 0], [2, 0], [4, 0], [4, at]]), name);
        at += 30 + name.length + u.length;
        return p;
      },
      done() {
        const size = index.reduce((n, x) => n + x.byteLength, 0), n = index.length / 2;
        return new Blob([...parts, ...index, pack([[4, 0x06054b50], [2, 0], [2, 0], [2, n], [2, n], [4, size], [4, at], [2, 0]])], { type: 'application/zip' });
      },
    };
  }
  const safe = t => String(t || '').replace(/[\u0000-\u001f\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60).replace(/[. ]+$/, '') || 'Untitled';
  async function backup(b) {
    b.busy = true;
    try {
      const j = await call('all?edit'), z = zip(), jobs = [], rows = k => j[k].map(x => ({ ...x.data, id: x.id }));
      const kinds = (rows('tracklists').find(x => x.id === 'genres') || {}).list || [{ id: 'slow', name: 'Slow songs' }, { id: 'dog', name: 'Dog problems' }]; // the starters, as in the page
      const genre = p => (p.genres || []).map(g => (kinds.find(x => x.id === g) || {}).name).filter(Boolean).join(', ');
      const page = (p, more = []) => [p.title, p.date, (p.place && p.place.name) || p.loc, p.with && `With: ${p.with}`, genre(p) && `Genre: ${genre(p)}`, ...more, p.song && p.song.t && `Song: ${[p.song.t, p.song.a, p.song.w].filter(Boolean).join(', ')}`, p.line && `On the back: ${p.line}`, '', p.body].filter(x => x !== undefined && x !== null && x !== false).join('\n') + '\n';
      const english = p => p.eng && p.eng.length ? `\nIn English:\n${p.eng.map(e => e[1]).join('\n\n')}\n` : ''; // what is above it is as it was typed
      const recs = new Map(rows('records').map(x => [x.id, x]));
      const folder = x => `Albums/${safe(x.album)}/${safe([x.date, x.title].filter(Boolean).join(' '))} (${x.id.slice(-4)})`;
      for (const x of recs.values()) z.add(folder(x) + '/about.txt', page(x) + english(x));
      for (const p of rows('photos')) jobs.push([(recs.has(p.rec) ? folder(recs.get(p.rec)) : `Albums/${safe(p.album)}/Loose photos`) + `/${safe([p.date, p.cap].filter(Boolean).join(' ') || 'photo')}.jpg`, p.asset]);
      for (const [k, dir] of [['posts', 'A-Sides'], ['diary', 'B-Sides'], ['private', 'B-Sides, only me'], ['tour', 'NASA on Tour'], ['letters', 'Fan Mail'], ['inbox', 'Fan Mail, waiting']]) for (let p of rows(k)) {
        if (dir.startsWith('Fan Mail')) p = { ...p, title: `To ${p.to === 'nasa' ? 'NASA' : 'Kody'}, from ${p.name || 'a secret admirer'}`, date: new Date(+p.at || 0).toISOString().slice(0, 10) };
        const name = `${dir}/${safe([p.date, p.title || p.body].filter(Boolean).join(' '))}`;
        z.add(name + '.txt', page(p.en ? { ...p, body: p.en } : p) + (p.en ? `\nAs it was written:\n${p.body}\n` : '') + (p.signed ? `\nSigned: ${p.signed}\n` : '') + english(p));
        for (const q of p.photos || []) jobs.push([`${name}, photo ${q.n}.jpg`, q.asset]);
      }
      for (const [k, dir] of [['replies', 'Replies'], ['queue', 'Replies, waiting']]) for (const p of j[k] ? rows(k) : []) {
        const on = [...rows('posts'), ...rows('diary'), ...rows('private')].find(x => x.id === p.of);
        z.add(`${dir}/${safe([new Date(+p.at || 0).toISOString().slice(0, 10), p.name || 'Anonymous'].join(' '))}.txt`, `Under: ${on ? on.title || on.en || on.body : 'something that is gone'}\n\n${p.en || p.body}\n\n${p.name || 'Anonymous'}\n` + (p.en ? `\nAs it was written:\n${p.body}\n` : '') + (p.signed ? `\nSigned: ${p.signed}\n` : ''));
      }
      for (const [k, dir] of [['bootlegs', 'Bootlegs'], ['demos', 'Bootlegs, waiting']]) for (const x of rows(k)) {
        const r = await fetch('/_label/' + x.id).catch(() => null);
        if (r && r.ok) z.add(`${dir}/${safe([x.title, x.name && 'by ' + x.name].filter(Boolean).join(' '))}.svg`, await r.arrayBuffer());
      }
      const bio = rows('tracklists').find(x => x.id === 'bio');
      if (bio && bio.txt) z.add('Bio.txt', bio.txt + '\n');
      const c = rows('tracklists').find(x => x.id === 'credits');
      if (c) z.add('Credits.txt', (c.rows || []).map(x => `${x.role}: ${x.name}`).join('\n') + `\n\n${c.end || ''}\n`);
      const fed = rows('tracklists').find(x => x.id === 'treats');
      if (fed) z.add('Treats.txt', `NASA has had ${+fed.n || 0} treats.\n`);
      const wall = rows('tracklists').find(x => x.id === 'wall');
      if (wall) {
        z.add('Music Wall.txt', (wall.list || []).map(q => [[q.t, q.a, q.line].filter(Boolean).join(', '), [q.y, q.g].filter(Boolean).join(', '), ...(q.tr || []).map((t, i) => `  ${i + 1}. ${t}`)].filter(Boolean).join('\n')).join('\n\n') + '\n');
        for (const q of wall.list || []) jobs.push([`Music Wall/${safe([q.t, q.a].filter(Boolean).join(', ') || 'album')}.jpg`, q.asset]);
      }
      for (const [id, name] of [['artists', 'Top Artists'], ['songs', 'Top Songs']]) {
        const l = (rows('tracklists').find(x => x.id === id) || {}).list || [];
        if (l.length) z.add(name + '.txt', l.map((q, i) => `${i + 1}. ${[q.t, q.a, q.n && q.n + ' plays'].filter(Boolean).join(', ')}`).join('\n') + '\n');
        l.forEach((q, i) => { if (q.asset) jobs.push([`${name}/${String(i + 1).padStart(2, '0')} ${safe([q.t, q.a].filter(Boolean).join(', '))}.jpg`, q.asset]); });
      }
      j.files = {}; // photo id -> its place in the .zip, so Import can put it all back
      const lost = []; let n = 0;
      for (const [path, id] of jobs) {
        b.textContent = `Packing photo ${++n} of ${jobs.length}`;
        try { const r = await fetch('/_blob/' + id); if (!r.ok) throw 0; j.files[id] = z.add(path, await r.arrayBuffer()); } catch { lost.push(path); }
      }
      z.add('data.json', JSON.stringify(j, null, 1));
      if (lost.length) z.add('MISSING PHOTOS.txt', 'These photos could not be downloaded this time:\n' + lost.join('\n') + '\n');
      const a = document.createElement('a'), d = new Date();
      a.href = URL.createObjectURL(z.done()); a.download = `kody-records ${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}.zip`;
      a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
      b.textContent = lost.length ? `Backed up, but ${lost.length} photo${lost.length > 1 ? 's' : ''} missing. Try again` : 'Backed up. Download another';
    } catch { b.textContent = 'Backup didn’t finish. Try again'; }
    b.busy = false;
  }
}
