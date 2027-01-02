// Made by build-worker.py from index.html.
{
const $=i=>document.getElementById(i), main=$('main');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const T='font-family="Allo,PingFang SC,sans-serif" font-weight="800"';

/* ---------- Sleeve art ---------- */
const both=g=>`${g}<g transform="scale(-1 1)">${g}</g>`;
const sideInk={a:['#e1d9f2','#9c90ba'],b:['#d6e7d1','#8aa886']}; // A-Sides and B-Sides have one colour each, as the albums do
const albumInk={'somewhere-else':['#cfe6f0','#7ea3b3'],'planet-nasa':['#dcc3b0','#a5856f'],'little-things':['#f8d3d6','#bd8d95'],'in-good-company':['#f3d2ac','#bd925f']};
const dotAt=Object.fromEntries(Object.entries(albumInk).map(([k,v])=>[k,`--a:${v[0]};--n:${v[1]}`])); // the albums in the calendar and the charts
// The four albums and the two sides are one series: a pale ground in the colour of the page it opens (a deeper one at night, .al-g) and small type. Nothing here has an id, because a page can hold a cover more than once.
// One line runs in at the left of every cover and out at the right, at the same height on all six, and each has one red dot of the same size: the sun, NASA's ball, the lamp in the fort, a full stop.
const lineArt=([d,x,y],w=5.5,r=17)=>`<path fill="none" stroke="#4a2a1b" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/><circle cx="${x}" cy="${y}" r="${r}" fill="#d8613c"/>`;
const ground=([d,n])=>`<path class="al-g" style="--d:${d};--n:${n}" d="M0 0h400v400H0z"/>`;
const art={
'somewhere-else':lineArt(['M0 260H112C74 260 62 206 104 194C96 150 142 128 166 146C186 96 262 104 266 158C312 150 334 214 300 244C292 254 282 260 268 260H400',292,104]),
'planet-nasa':lineArt(['M0 260H112C78 252 62 214 78 200C92 192 98 226 126 230C130 190 160 172 167 136C165 108 184 90 206 94C224 97 236 108 240 120L266 130C276 136 272 150 260 152C246 156 236 158 229 164C238 196 238 226 234 260H400M184 101C160 104 150 126 156 148C174 148 190 132 192 112',310,240]),
'little-things':lineArt(['M0 260H112A88 88 0 0 1 288 260H400',200,240]),
'in-good-company':lineArt(['M0 260H84L208 82M192 82L316 260H400M200 94C198 160 184 222 158 260M200 94C202 160 216 222 242 260',200,240])};
const sideArt={a:lineArt(['M0 260C60 260 36 136 86 136L92.5 135.2L98.8 132.8L104.4 129L109.1 124L112.7 118.2L115.1 112L116.2 105.8L116.2 100L115.1 95L113 91.2L110.4 88.8L107.4 88L104.4 88.8L101.8 91.2L99.7 95L98.6 100L98.6 105.8L99.7 112L102.1 118.2L105.7 124L110.4 129L116 132.8L122.3 135.2L128.8 136L135.3 135.2L141.6 132.8L147.2 129L151.9 124L155.5 118.2L157.9 112L159 105.8L159 100L157.9 95L155.8 91.2L153.2 88.8L150.2 88L147.2 88.8L144.6 91.2L142.5 95L141.4 100L141.4 105.8L142.5 112L144.9 118.2L148.5 124L153.2 129L158.8 132.8L165.1 135.2L171.6 136L178.1 135.2L184.4 132.8L190 129L194.7 124L198.3 118.2L200.7 112L201.8 105.8L201.8 100L200.7 95L198.6 91.2L196 88.8L193 88L190 88.8L187.4 91.2L185.3 95L184.2 100L184.2 105.8L185.3 112L187.7 118.2L191.3 124L196 129L201.6 132.8L207.9 135.2L214.4 136L220.9 135.2L227.2 132.8L232.8 129L237.5 124L241.1 118.2L243.5 112L244.6 105.8L244.6 100L243.5 95L241.4 91.2L238.8 88.8L235.8 88L232.8 88.8L230.2 91.2L228.1 95L227 100L227 105.8L228.1 112L230.5 118.2L234.1 124L238.8 129L244.4 132.8L250.7 135.2L257.2 136L263.7 135.2L270 132.8L275.6 129L280.3 124L283.9 118.2L286.3 112L287.4 105.8L287.4 100L286.3 95L284.2 91.2L281.6 88.8L278.6 88L275.6 88.8L273 91.2L270.9 95L269.8 100L269.8 105.8L270.9 112L273.3 118.2L276.9 124L281.6 129L287.2 132.8L293.5 135.2L300 136C362 136 352 190 200 194S28 260 86 260L92.6 259.2L98.8 256.8L104.4 253L109.2 248L112.8 242.2L115.2 236L116.4 229.8L116.3 224L115.2 219L113.2 215.2L110.5 212.8L107.5 212L104.5 212.8L101.8 215.2L99.8 219L98.7 224L98.6 229.8L99.8 236L102.2 242.2L105.8 248L110.6 253L116.2 256.8L122.4 259.2L129 260L135.6 259.2L141.8 256.8L147.4 253L152.2 248L155.8 242.2L158.2 236L159.4 229.8L159.3 224L158.2 219L156.2 215.2L153.5 212.8L150.5 212L147.5 212.8L144.8 215.2L142.8 219L141.7 224L141.6 229.8L142.8 236L145.2 242.2L148.8 248L153.6 253L159.2 256.8L165.4 259.2L172 260L178.6 259.2L184.8 256.8L190.4 253L195.2 248L198.8 242.2L201.2 236L202.4 229.8L202.3 224L201.2 219L199.2 215.2L196.5 212.8L193.5 212L190.5 212.8L187.8 215.2L185.8 219L184.7 224L184.6 229.8L185.8 236L188.2 242.2L191.8 248L196.6 253L202.2 256.8L208.4 259.2L215 260L221.6 259.2L227.8 256.8L233.4 253L238.2 248L241.8 242.2L244.2 236L245.4 229.8L245.3 224L244.2 219L242.2 215.2L239.5 212.8L236.5 212L233.5 212.8L230.8 215.2L228.8 219L227.7 224L227.6 229.8L228.8 236L231.2 242.2L234.8 248L239.6 253L245.2 256.8L251.4 259.2L258 260H400',322,240]),b:lineArt(['M0 260H110L111.6 258.6L118.9 254.4L125.4 247.7L130.9 239L135.2 228.9L138 218L139.3 207.1L139.3 197L137.9 188.3L135.6 181.6L132.5 177.4L129 176L125.5 177.4L122.4 181.6L120.1 188.3L118.7 197L118.7 207.1L120 218L122.8 228.9L127.1 239L132.6 247.7L139.1 254.4L146.4 258.6L154 260L161.6 258.6L168.9 254.4L175.4 247.7L180.9 239L185.2 228.9L188 218L189.3 207.1L189.3 197L187.9 188.3L185.6 181.6L182.5 177.4L179 176L175.5 177.4L172.4 181.6L170.1 188.3L168.7 197L168.7 207.1L170 218L172.8 228.9L177.1 239L182.6 247.7L189.1 254.4L196.4 258.6L204 260L211.6 258.6L218.9 254.4L225.4 247.7L230.9 239L235.2 228.9L238 218L239.3 207.1L239.3 197L237.9 188.3L235.6 181.6L232.5 177.4L229 176L225.5 177.4L222.4 181.6L220.1 188.3L218.7 197L218.7 207.1L220 218L222.8 228.9L227.1 239L232.6 247.7L239.1 254.4L246.4 258.6L254 260H400',310,240])};
// The round label in the middle of a record: the cover's own drawing, larger, with a heavier line. [scale, x, y]: the point of the cover that sits at the middle.
const labelAt={'somewhere-else':[1.3,200,186],'planet-nasa':[1.27,211,178],'little-things':[1.5,200,207],'in-good-company':[1.3,200,180],a:[1.05,190,176],b:[1.3,200,208]};
const labelArt=k=>{const [z,x,y]=labelAt[k];return `${ground(sideInk[k]||albumInk[k])}<g transform="translate(200 200) scale(${z}) translate(${-x} ${-y})">${(sideArt[k]||art[k]).replace('stroke-width="5.5"',`stroke-width="${k=='a'?8:10}"`).replace('r="17"','r="22"')}</g>`};
// The tracks of an album have small covers of the same kind, by the id of the track. A track that has none yet gets a hill.
const trackLines={
't1a2bbb265a1':['M0 276H44L150 116L210 206L254 150L350 276H400',300,96],
't1a2bc1e5eb3':['M0 276H56V232Q56 214 76 210L112 204L150 152Q156 144 168 144H244Q254 144 260 152L296 204L326 210Q344 214 344 232V276H400M92 276A28 28 0 0 1 148 276M252 276A28 28 0 0 1 308 276',84,96],
't1a2c7799f66':['M0 276H125L148 189L82 137L166 133L196 56L226 133L310 137L244 189L267 276H400',330,80],
't1a2c779a775':['M0 276H44V190H108V112H172V212H222V72H288V276H400',344,100],
't1a2c779adaf':['M0 246Q50 160 100 246T200 246T300 246T400 246',284,112],
't1a2c779b3e2':['M0 276H112V192M288 192V276H400M40 158Q96 212 144 170Q180 138 200 84Q220 138 256 170Q304 212 360 158',200,230],
't1a2c779bc59':['M0 276H60V130M60 234H340M84 234Q84 190 120 190T156 234V204Q156 184 176 184H316Q340 184 340 208V276H400',276,104],
't1a2c779c2cd':['M0 276H90C190 276 226 250 212 210C198 176 156 196 172 228C188 258 246 232 270 180M200 130L346 70L300 204L262 152ZM346 70L262 152',92,112],
't1a2bbbf3b48':['M0 276H60C130 276 150 236 128 200C108 170 70 186 76 220C84 262 196 260 234 152M286 68A58 58 0 1 1 285 68z',286,212],
't1a2bbf8e9d8':['M0 276H96Q68 250 66 190H334Q332 250 304 276H400M44 190H356M146 108A28 28 0 1 1 145 108zM204 66A18 18 0 1 1 203 66z',262,130],
't1a2bbff7a1c':['M0 276H84C82 200 74 130 92 76C128 84 152 106 162 124Q200 114 238 124C248 106 272 84 308 76C326 130 318 200 316 276H400M144 184V192M256 184V192',200,232],
't1a2bc1b912b':['M0 276H116L84 190H316L284 276H400',200,136],
't1a2bc334f3e':['M0 276H110C310 276 320 84 200 84S90 276 290 276H400',200,184],
't1a2c779c8c2':['M0 276H400M226 76A82 82 0 1 0 284 190A72 72 0 0 1 226 76z',308,112],
't1a2c779cf03':['M0 276H92L200 104L308 276H400M128 220Q200 262 272 220',200,78],
't1a2c779d4e7':['M0 130Q66 150 92 276Q150 60 210 276Q246 160 286 276H400',338,243],
't1a2c779db19':['M0 276H50A98 98 0 0 1 246 276M154 276A98 98 0 0 1 350 276H400',200,246],
't1a2c779e120':['M0 276H56V164Q56 142 78 142H128L152 104H248L272 142H322Q344 142 344 164V276H400M200 154A54 54 0 1 1 199 154z',200,208],
'5':['M0 276H80V84H320V276H400M80 236L148 168L202 222L240 186L320 250',262,136],
't1a2bbb63eef':['M0 276H182V216C118 226 84 176 110 136C110 84 176 58 206 84C252 60 306 98 292 146C316 192 272 226 218 216V276H400',228,146],
't1a2bbf67cfd':['M0 276H64A136 136 0 0 1 336 276H400M108 250A96 96 0 0 1 152 186',200,108],
't1a2bbfea522':['M0 276H100V180H300V276H400M100 180L46 144M300 180L354 144',200,108],
't1a2bc34964c':['M0 276H400M200 276V124M200 240C140 240 108 206 104 160C158 162 196 190 200 240M200 204C204 154 242 130 296 128C294 178 258 206 200 204',200,94],
't1a2bc395d5e':['M0 276H96C156 276 140 240 190 222L170 112L270 62L300 172L190 222M170 112L300 172M270 62L190 222M190 276H400',92,112],
't1a2c779e6f1':['M0 244H400M24 244L112 124Q200 236 288 124L376 244M112 124V284M288 124V284',200,100],
't1a2bc3da215':['M0 276H400M184 240V92L296 64V122L184 150',156,244],
't1a2c779edf3':['M0 276H84L158 200H122L176 146H146L200 92L254 146H224L278 200H242L316 276H400',200,62],
't1a2c779f40d':['M0 276H400M66 276V120H334V276M66 124L200 212L334 124',200,212],
't1a2bbbe2449':['M0 276H88V176L200 80L312 176V276H400M58 200L88 176M342 200L312 176',200,206],
't1a2bbf60984':['M0 180H58A58 58 0 0 1 174 180A58 58 0 0 1 58 180M174 180Q200 154 226 180A58 58 0 0 1 342 180A58 58 0 0 1 226 180M342 180H400',200,252],
't1a2c023ee95':['M0 276H52V140Q130 116 200 154Q270 116 348 140V276H400M200 154V276M52 276Q130 246 200 276Q270 246 348 276',200,90],
't1a2c144f8fe':['M0 276H72V188H328V276H400M72 222Q104 256 136 222T200 222T264 222T328 222M200 188V136',200,96],
't1a2c77a1d9f':['M0 276H110V184M290 184V276H400M200 92L346 154L200 216L54 154zM346 154V212',346,240]};
const trackCover=(a,t)=>`<svg class="t-c" viewBox="0 0 400 400" aria-hidden="true">${ground(albumInk[a.id])}${lineArt(trackLines[t.id]||['M0 276H80Q200 110 320 276H400',200,140],11,27)}</svg>`;
const albums=[
{id:'somewhere-else',kd:'KD–001',name:'Cloud Nine',about:'On faraway places',en:'Places I’ve been, and places I’m still thinking about.',c:'var(--c1)',t:'var(--ink)',h:'#cfe6f0',tracks:['Travel','Cities','Landscapes','Life in Australia','Streets around the world']},
{id:'planet-nasa',kd:'KD–002',name:'Planet NASA',about:'A planet of NASA’s own',en:'Her world. I just pay the bills.',c:'var(--c2)',t:'var(--ink)',h:'#dcc3b0',tracks:['Puppy days','Growing up','Now']},
{id:'little-things',kd:'KD–003',name:'Sunny Side',about:'On the small details of life',en:'Nothing extraordinary. Just things I want to remember.',c:'var(--c3)',t:'var(--ink)',h:'#f8d3d6',tracks:['Coffee','Dinners','Light through the window','Favourite objects','Concerts','Everyday snaps']},
{id:'in-good-company',kd:'KD–004',name:'Pillow Fort',about:'On people and companionship',en:'The people who make anywhere feel like home.',c:'var(--c4)',t:'var(--ink)',h:'#f3d2ac',tracks:['Me','Friends','Family','Get-togethers','Moments worth remembering']}];
// Track names and album text can be edited in the page; what is above is the starting point.
for(const a of albums){a.tracks=a.tracks.map((name,i)=>({id:String(i),name}));a.first={tracks:a.tracks,about:a.about,en:a.en}}
const trackName=(a,id)=>a.tracks.find(t=>t.id===String(id))?.name;
const arrow=d=>`<svg viewBox="0 0 22 18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" d="${d<0?'M10 1L2 9l8 8M2 9h20':'M12 1l8 8-8 8M20 9H0'}"/></svg>`;

// An album's cover: the drawing, its name, and its number unless a sticker lies there.
const cover=(a,no=true)=>`<svg class="cover" viewBox="0 0 400 400" role="img" aria-label="${a.name} cover"><path class="al-g" style="--d:${albumInk[a.id][0]};--n:${albumInk[a.id][1]}" d="M0 0h400v400H0z"/>${art[a.id]}<g font-family="Allo,sans-serif" fill="#26140c"><text x="28" y="372" font-size="21" font-weight="700">${a.name}</text>${no?`<text x="372" y="371" text-anchor="end" font-size="14" font-weight="600" opacity=".7">${a.kd}</text>`:''}</g></svg>`;
// vinyl centred on (cx,cy), radius r. The label is .46 of that on every record of the site, as it is on the wall
// the rim of a record of radius r, which shows once NASA has an award (award, below). A hair of the record stays outside it, or a blue rim is lost on a blue page
const rim=(cx,cy,r,w=.022)=>`<circle class="e-rim" cx="${cx}" cy="${cy}" r="${(r*(.988-w/2)).toFixed(2)}" stroke-width="${(r*w).toFixed(2)}"/>`;
const vinyl=(cx,cy,r,l,k='',top='Kody Records',wax='#26140c',cut='#4a3025')=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${wax}"/>${[.94,.86,.78,.7,.62,.54].map(f=>`<circle cx="${cx}" cy="${cy}" r="${r*f}" fill="none" stroke="${cut}" stroke-width="1.2"/>`).join('')}${rim(cx,cy,r)}
<g fill="#fff" opacity=".13"><path d="M${cx} ${cy}L${cx-r*.72} ${cy-r*.69}A${r} ${r} 0 0 1 ${cx-r*.42} ${cy-r*.9}z"/><path d="M${cx} ${cy}L${cx+r*.72} ${cy+r*.69}A${r} ${r} 0 0 1 ${cx+r*.42} ${cy+r*.9}z"/></g>
<g><circle cx="${cx}" cy="${cy}" r="${r*.46}" fill="${l}"/><path fill="#26140c" opacity=".16" d="M${cx-r*.46} ${cy}a${r*.46} ${r*.46} 0 0 0 ${r*.92} 0z"/><text x="${cx}" y="${cy-r*.14}" text-anchor="middle" font-family="Allo,PingFang SC,sans-serif" font-weight="800" font-size="${r*.066}" fill="#26140c">${top}</text><text x="${cx}" y="${cy+r*.2}" text-anchor="middle" font-family="Allo,sans-serif" font-weight="800" font-size="${r*.09}" fill="#26140c">${k}</text></g><circle cx="${cx}" cy="${cy}" r="${r*.03}" fill="#fff"/>`;
const albumDisc=a=>lacArt(labelArt(a.id),200,200,200);
const lp=a=>`<div class="lp"><span class="disc">${albumDisc(a)}</span>${cover(a)}</div>`;
const pickOf=(id,n)=>[...String(id)].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7)%n;
// a record with a printed label, for a sleeve that is open
const lac=(...v)=>`<svg class="lac" viewBox="0 0 400 400" aria-hidden="true">${vinyl(200,200,200,...v)}</svg>`;
// The sleeve of what has no photo: one thing, whole and in the middle, on a plain colour, like the covers of the four albums. What is written picks it where a word fits (a game gets the gamepad); the rest goes by id. Each has two colours to stand on, by id as well, so a sleeve never changes.
const things={
bubble:['#f9b4c0','#a8d5ec','',`<path fill="#fff6ea" d="M136 104h128a62 62 0 0 1 62 62v30a62 62 0 0 1-62 62h-62l-46 44c-5 5-12 1-11-6l5-38h-14a62 62 0 0 1-62-62v-30a62 62 0 0 1 62-62z"/><circle cx="146" cy="181" r="15" fill="#d9435f"/><circle cx="200" cy="181" r="15" fill="#f0a832"/><circle cx="254" cy="181" r="15" fill="#2f6d96"/>`],
pad:['#8f7fd6','#bfe3cf','games?|gaming|gamers?|teammates?',`<path fill="none" stroke="#26140c" stroke-width="9" stroke-linecap="round" d="M200 142c0-34 34-22 34-52"/><path fill="#fff6ea" d="M134 136h132c46 0 66 38 76 92 7 40-4 66-28 66-26 0-34-46-62-46h-104c-28 0-36 46-62 46-24 0-35-26-28-66 10-54 30-92 76-92z"/><path fill="#26140c" d="M128 164h22v20h20v22h-20v20h-22v-20h-20v-22h20z"/><circle cx="262" cy="172" r="12" fill="#f0a832"/><circle cx="286" cy="195" r="12" fill="#d9435f"/><circle cx="262" cy="218" r="12" fill="#2f6d96"/><circle cx="238" cy="195" r="12" fill="#f28b9d"/><path stroke="#26140c" stroke-width="8" stroke-linecap="round" d="M192 170h16"/>`],
cup:['#a8d5ec','#f28b9d','coffees?|latte|espresso|flat white|caf[eé]s?|cappuccino|tea|matcha|caffeine',`<circle cx="194" cy="204" r="122" fill="#fff6ea"/><circle cx="194" cy="204" r="98" fill="#f1dfc6"/><path fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" d="M250 148l42-42"/><circle cx="194" cy="204" r="82" fill="#fff"/><circle cx="194" cy="204" r="67" fill="#7a4526"/><path fill="#f6cf9c" d="M194 248c-60-34-48-78-22-78 12 0 19 8 22 16 3-8 10-16 22-16 26 0 38 44-22 78z"/>`],
tape:['#f0a832','#a8d5ec','songs?|sing(s|ing)?|sang|sung|music|albums?|concerts?|lyrics|playlists?|karaoke|chorus',`<rect x="68" y="112" width="264" height="176" rx="18" fill="#5a3220"/><rect x="88" y="130" width="224" height="112" rx="10" fill="#fff6ea"/><path fill="#f28b9d" d="M88 152h224v12H88z"/><path fill="#d9435f" d="M88 164h224v8H88z"/><rect x="118" y="182" width="164" height="46" rx="23" fill="#26140c"/><g fill="#fff6ea"><circle cx="143" cy="205" r="15"/><circle cx="257" cy="205" r="15"/></g><g fill="#26140c"><circle cx="143" cy="205" r="6"/><circle cx="257" cy="205" r="6"/></g><path fill="#7a4a30" d="M126 288l12-32h124l12 32z"/>`],
phones:['#f28b9d','#f6cf9c','listen(s|ing|ed)?|headphones?|loud|noise|quiet|podcasts?',`<path fill="none" stroke="#26140c" stroke-width="22" stroke-linecap="round" d="M96 232v-24a104 104 0 0 1 208 0v24"/><rect x="72" y="204" width="54" height="98" rx="25" fill="#2f6d96"/><rect x="274" y="204" width="54" height="98" rx="25" fill="#2f6d96"/><rect x="112" y="196" width="28" height="114" rx="14" fill="#fff6ea"/><rect x="260" y="196" width="28" height="114" rx="14" fill="#fff6ea"/>`],
cloud:['#2f6d96','#8f7fd6','rain(s|ing|y|ed)?|clouds?|cloudy|weather|storms?|umbrellas?',`<path fill="#fff6ea" d="M126 226a50 50 0 0 1-4-100 74 74 0 0 1 140-14 58 58 0 0 1 14 114z"/><g fill="#a8d5ec"><path d="M140 250c12 18 17 26 17 35a17 17 0 0 1-34 0c0-9 5-17 17-35z"/><path d="M200 270c12 18 17 26 17 35a17 17 0 0 1-34 0c0-9 5-17 17-35z"/><path d="M260 250c12 18 17 26 17 35a17 17 0 0 1-34 0c0-9 5-17 17-35z"/></g>`],
bone:['#5a3220','#f0a832','nasa|dogs?|pupp(y|ies)|border collies?|walkies|paws?|treats?|barks?|fetch',`<g transform="rotate(-32 200 200)"><path fill="#fff6ea" d="M130 172h140c-6-30 8-48 30-48 22 0 34 18 30 38 18 4 28 18 28 38s-10 34-28 38c4 20-8 38-30 38-22 0-36-18-30-48H130c6 30-8 48-30 48-22 0-34-18-30-38-18-4-28-18-28-38s10-34 28-38c-4-20 8-38 30-38 22 0 36 18 30 48z"/><path fill="none" stroke="#f1dfc6" stroke-width="9" stroke-linecap="round" d="M138 212h96"/></g>`],
bowl:['#d9435f','#bfe3cf','eat(s|ing|en)?|ate|dinners?|lunch|breakfast|noodles?|hungry|hotpot|hot pot|rice|cook(s|ing|ed)?|food|snacks?|delicious',`<path stroke="#5a3220" stroke-width="11" stroke-linecap="round" d="M250 184L306 78M276 188L336 92"/><path fill="#f6cf9c" d="M92 200c0-34 30-52 56-46 14-22 58-24 74-2 34-10 78 10 86 48z"/><g fill="none" stroke="#eab07a" stroke-width="7" stroke-linecap="round"><path d="M122 192c4-18 22-22 34-12M164 190c4-22 32-26 44-8M222 190c8-16 30-16 42 0"/></g><path fill="#fff6ea" d="M72 196h256c0 58-34 92-74 106v14H146v-14c-40-14-74-48-74-106z"/><path fill="#2f6d96" d="M76 216h248l-5 20H81z"/>`],
moon:['#1c3350','#5a3220','sleep(s|ing|y)?|asleep|slept|naps?|nights?|midnight|tired|dreams?|bed|insomnia|awake|moon',`<path fill="#ffe3a6" d="M226 84a118 118 0 1 0 92 168A98 98 0 0 1 226 84z"/><path fill="none" stroke="#26140c" stroke-width="7" stroke-linecap="round" d="M132 208c6 10 20 10 26 0M152 246c10 8 22 6 28-2"/><circle cx="124" cy="234" r="10" fill="#f9b4c0"/><g fill="#fff6ea"><path d="M286 118l7 19 19 7-19 7-7 19-7-19-19-7 19-7z"/><circle cx="318" cy="196" r="6"/><circle cx="252" cy="186" r="5"/></g>`]};
for(const t of Object.values(things))t[2]=t[2]&&new RegExp(`\\b(?:${t[2]})\\b`,'i');
const ownArt={'planet-nasa':['bone'],'somewhere-else':['cloud','moon'],'little-things':['cup','tape','phones','bowl','pad'],'in-good-company':['bubble']};
const sketch=id=>{const p=[...got.posts,...got.pub,...got.priv,...got.records,...got.tour].find(x=>x.id==id),says=p?`${p.title||''} ${p.body||''}`:'',l=Object.values(things),t=l.find(t=>t[2]&&t[2].test(says))||(k=>things[k[pickOf(id,k.length)]])(ownArt[kinOf(p||{})]);return`<path fill="${t[pickOf(id+'c',2)]}" d="M0 0h400v400H0z"/>${t[3]}`};
// Which album's layout the sleeve of an A-Side without a photo borrows, by what it says; the post itself is in no album. Everyday things look like Sunny Side.
const hints=[['planet-nasa',/\b(?:nasa|dogs?|pupp(?:y|ies)|collies?|walkies|paws?|barks?|fetch)\b/i],['in-good-company',/\b(?:friends?|famil(?:y|ies)|mum|mom|dad|parents?|grand(?:ma|pa)|sister|brother|party|birthday|together|students?|classmates?|miss you)\b/i],['somewhere-else',/\b(?:trips?|travel(?:s|led|ling)?|flights?|fly|flew|airports?|planes?|trains?|hotels?|beach|sea|city|cities|street|rain(?:s|ing|y|ed)?|clouds?|weather|storms?|sky|brisbane|australia)\b/i]];
const kinOf=x=>(hints.find(([,r])=>r.test(`${x.title||''} ${x.body||''}`))||['little-things'])[0];
const thing=id=>{const m=/^<path fill="([^"]+)"[^>]*>/.exec(sketch(id));return{bg:m[1],pic:sketch(id)}};
const art0=id=>`<svg viewBox="0 0 400 400" aria-hidden="true">${sketch(id)}</svg>`,drawnDisc=x=>isLine(x)?sideDisc('b'):lacArt(sketch(x.id),200,200,170); // its sleeve, and its record
// Everything Kody posts stands in a list like this: its photo is the sleeve, or drawn art when it has none, and the record shows at the side: black, with the same picture as its label.
const sleeved=(x,img)=>`<div class="lp"><span class="disc">${img?pdisc(img):drawnDisc(x)}</span><div class="cover sleeve">${framed(x,img,true)}</div></div>`;
const sleeveOf=p=>sleeved(p,small(pics(p)[0])); // of an A-Side or a B-Side
// A photo becomes a cover: every record has the same layout as the albums' own covers, on the ground of its album (the styles are at .ph). An A-Side or a B-Side is on the colour of its side.
const groundOf=(id,b)=>{const[d,n]=albumInk[id]||sideInk[b?'b':'a'];return`--gd:${d};--gn:${n};`};
// Which part of the photo to keep, where the middle would cut off a head (across and down, in %). By the last six characters of the record's id.
const aims={'747258':'50 80','7cd99e':'50 100','f28b1a':'50 92','83c013':'50 72','b9728a':'50 100','c984bc':'50 92','dcbd17':'50 80','f7d26a':'6 38','bf8448':'50 62','fcc009':'50 4','54a0da':'50 3','b0be6e':'8 50','f25846':'50 100','ade097':'50 72','4dee74':'50 22','27fbd9':'50 0','ede004':'90 50','469ea2':'60 10','7387d7':'50 60','88afc0':'50 25','7b6b14':'50 20','2eacd9':'70 30','e54e56':'50 28','46d0b6':'50 10','9f7aa0':'75 50','f30312':'50 18','ae4dc5':'50 18','9fef38':'50 22','4kh4wv':'50 62','8b6f83':'50 5','d9411d':'50 12','e8bbf3':'50 22','db76db':'50 65','d45f9e':'50 15','f39b6c':'50 25','14b4fb':'50 22','6e8f55':'30 50','aed167':'30 50','519a86':'50 25','6f5ef9':'50 22','3cd8ff':'50 100','63651d':'100 50','4ed38b':'0 60','daa783':'4 50','effc44':'50 92','e973c4':'0 50','7246b0':'0 50','edb7eb':'0 50','050f0b':'50 20','d08b8a':'50 100'};

// The words on a cover. A B-Side has no title, so its own line is used. One with no photo has the line where the photo would be, larger when it is short.
const wordsOn=x=>String(x.title||(x.body?bare(x):'')||'').replace(/\s+/g,' ').trim()||(isB(x)?'B-Side':'Untitled');
const lineOn=t=>{const n=[...t].reduce((n,c)=>n+(c>'\u2e7f'?2:1),0);return`<span class="w tx ${n>48?'sm':n>20?'md':''}"><span>${esc(t)}</span></span>`};
// The line of the albums' covers runs under the photo of every record, with the red dot somewhere on it: where, comes from the record's id. The second one is for small sleeves, which have no words.
const horizon=id=>{const x=70+[...String(id)].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7)%171;return`<svg class="hz" viewBox="0 0 400 400"><g><path d="M0 332H400"/><circle cx="${x}" cy="332" r="12"/></g><g><path d="M0 362H400"/><circle cx="${x+20}" cy="362" r="22"/></g></svg>`};
function framed(x,img,lazy){
  const stop=got.tour.some(t=>t.id==x.id),line=!img&&isLine(x),t=line?'B-Side':wordsOn(x),no=stop||!lazy?'':catNo(x),th=img||line?null:thing(x.id),f=aims[x.id.slice(-6)]; // on its own page a sticker lies where the number is
  return`<span class="ph Lu" aria-hidden="true" style="${groundOf(stop?'planet-nasa':x.album,isB(x))}${f?`--f:${f.replace(/\d+/g,'$&%')};`:''}">${line?lineOn(wordsOn(x)):th?`<span class="w" style="background:${th.bg}"><svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">${th.pic}</svg></span>`:`<span class="w"><img ${lazy?'loading="lazy" ':''}alt="" src="/_blob/${esc(img)}"></span>`}${horizon(x.id)}<span class="cp${t.length>26?' cp-l':''}"><b>${esc(t)}</b>${no?`<u>${no}</u>`:''}</span></span>`}
const dm=s=>{const[y,m,d]=String(s||'').split('-');return d?`${+d} ${(months[m-1]||'').slice(0,3)}`:''};
// a black record. The thin lighter edge of the one in a list keeps it visible on dark backgrounds
const grooves=[186,172,158,144,130,116,102].map(r=>`<circle cx="200" cy="200" r="${r}" fill="none" stroke="#4a3025" stroke-width="1.6"/>`).join(''),gleam='<g fill="none" stroke="#fff" stroke-opacity=".13" stroke-width="96"><path d="M96 92a150 150 0 0 1 58-35"/><path d="M304 308a150 150 0 0 1-58 35"/></g>';
const black=`<circle cx="200" cy="200" r="197" fill="#26140c" stroke="#7d5744" stroke-width="1.6"/>${grooves}${rim(200,200,197)}${gleam}`;
// Rows that show two at a time (a letter needs a phone's whole width, so there it is one), and four for a town under the map. The button under a row says how many more there are and brings the next; at the end it goes back to the start.
// rolled is how far each row on the page has been moved, so that Back, and a change to the page, leave it where it was.
let rolled={};
const moreOf=(left,k,one='record')=>left>0?`${left} more ${k?'from '+k:one+(left>1?'s':'')}`:'Rewind';
const rowOf=(k,l,name,{kind='shelf',list='',one='record',side='',four,lone}={})=>{const per=four?4:lone||kind=='letters'||kind=='reel'?1:2,pages=Math.ceil(l.length/4);
  // lone: one at a time in the middle, with the edges of its neighbours at either side, and a pair of arrows under it
  if(lone)return l.length?`<div class="haul"><ul class="${kind} strip one" data-strip="${side}${k||'x'}" data-from="${k}" data-one="${one}"${list?` data-list="${list}"`:''}${name||k?` aria-label="${name||k}"`:''}>${l.join('')}</ul>${l.length>1?`<div class="on-w pn"><button data-roll="-1" aria-label="Previous ${one}">${arrow(-1)}</button><span class="at"></span><button data-roll="1" aria-label="Next ${one}">${arrow(1)}</button></div>`:''}</div>`:'';if(four&&l.length==5)return`<ul class="shelf"${name||k?` aria-label="${name||k}"`:''}>${l.join('')}</ul>`;return l.length?`<div class="haul"><ul class="${kind} strip${four?' four':''}"${four?` style="--two:${pages*2};--all:${pages*4}"`:''} data-strip="${side}${k||'x'}" data-from="${k}" data-one="${one}"${list?` data-list="${list}"`:''}${name||k?` aria-label="${name||k}"`:''}>${l.join('')}</ul>${l.length>per?`<div class="on-w"><button class="btn line" data-on><span>${moreOf(l.length-per,k,one)}</span>${arrow(1)}</button></div>`:''}</div>`:''};
const isFour=b=>b.classList.contains('four'),isOne=b=>b.classList.contains('one');
const stepOf=b=>{const c=b.children,n=isFour(b)?4:1;return c[n]?(c[n].offsetLeft-c[0].offsetLeft)/n:0};
// how many are on screen, the first one that is, and the last one that can be the first
// The photos of a record are not equally wide, so their row goes by where each one lies: reelStops is where the row stops for each, and seenTo is the last one that is whole on screen when it lies at x.
const isReel=b=>b.classList.contains('reel');
const reelStops=b=>{const c=[...b.children],o=c[0].offsetLeft,mid=getComputedStyle(c[0]).scrollSnapAlign=='center',max=b.scrollWidth-b.clientWidth;return c.map(l=>Math.max(0,Math.min(max,mid?l.offsetLeft-b.offsetLeft+(l.offsetWidth-b.clientWidth)/2:l.offsetLeft-o)))};
const seenTo=(b,x)=>[...b.children].findLastIndex(l=>l.offsetLeft-b.offsetLeft+l.offsetWidth<=x+b.clientWidth+2);
const rowAt=b=>{if(isReel(b)){const at=reelStops(b),x=b.scrollLeft,n=at.length-1,i=at.reduce((m,r,k)=>Math.abs(r-x)<Math.abs(at[m]-x)-1?k:m,0),end=at.findIndex(r=>seenTo(b,r)>=n);return{per:Math.max(1,seenTo(b,x)-i+1),end:end<0?n:end,i}}const w=stepOf(b)||1;if(isOne(b)){const max=b.scrollWidth-b.clientWidth,end=Math.max(0,Math.min(b.children.length-1,Math.ceil(max/w-.05)));return{per:1,end,i:b.scrollLeft>=max-2?end:Math.max(0,Math.min(end,Math.round(b.scrollLeft/w)))}}if(isFour(b)){const end=Math.max(0,Math.ceil(b.children.length/4)-1)*4;return{per:4,end,i:Math.max(0,Math.min(end,Math.round(b.scrollLeft/w/4)*4))}}const per=Math.max(1,Math.round(b.clientWidth/w)),end=Math.max(0,b.children.length-per);return{per,end,i:Math.max(0,Math.min(end,Math.round(b.scrollLeft/w)))}};
function rollSay(b){const{per,end,i}=rowAt(b),pn=isOne(b)&&b.nextElementSibling;if(pn){const n=b.children.length,t=`${i>=end?n:i+1} of ${n}`,a=pn.querySelector('.at');pn.hidden=!end; // on a wide screen the last few are on screen together, and the row ends there
if(a.textContent!=t)a.textContent=t;pn.firstChild.disabled=i<=0;pn.lastChild.disabled=i>=end;jumpSay(b,i>=end?n-1:i);return}const w=b.nextElementSibling?.querySelector('[data-on]');if(!w)return;w.parentNode.hidden=!end;const t=moreOf(b.children.length-per-i,b.dataset.from,b.dataset.one);if(w.firstChild.textContent!=t){w.firstChild.textContent=t;w.classList.toggle('end',i>=end)}}
// The years in an album, or on the A-Sides or B-Sides, the newest first. Each goes to the newest record of its year, and the one that is looked at is marked. from is how many tiles come before the records.
const jumps=(l,from)=>{const at=new Map;l.forEach((x,i)=>{const y=/^\d{4}/.exec(x.date||'')?.[0];if(y&&!at.has(y))at.set(y,i+from)});return at.size<2?'':`<nav class="jump" aria-label="Jump to a year">${[...at].map(([y,i],k)=>`<button data-to="${i}"${k?'':' aria-current="true"'}>${y}</button>`).join('')}</nav>`};
function jumpSay(b,i){const n=b.closest('.wrap')?.querySelector('.jump');if(!n)return;const l=[...n.children],on=l.findLast(x=>+x.dataset.to<=i)||l[0];if(on.hasAttribute('aria-current'))return;l.forEach(x=>x===on?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'));if(n.scrollWidth>n.clientWidth)n.scrollTo({left:on.offsetLeft-(n.clientWidth-on.offsetWidth)/2,behavior:calm()?'instant':'smooth'});
  n.scrollTo({left:on.offsetLeft-(n.clientWidth-on.offsetWidth)/2,behavior:calm()?'instant':'smooth'})}
// A far year is reached with a short run at the end, so that the covers in between are not all loaded on the way.
// The same above the dates of the tour: the year that is being read.
// The strip at the top of a phone with the clock on it, and what shows when a page is pulled down past its top, take the colour that lies along the top of the page: the page's own tint, going over into the paper as it is read on.
let skyWas='';
function skyTop(e){const pair=$('pair'),sec=(pair?pair.children[sideOf(pair)]||pair:main).querySelector('section'),rgb=v=>/^rgba\(.*, 0\)$|^transparent$/.test(v)?null:v.match(/[\d.]+/g)?.slice(0,3).map(x=>v.startsWith('color(')?x*255:+x),paper=rgb(getComputedStyle(document.body).backgroundColor);if(!paper)return;
  const cs=sec&&getComputedStyle(sec),dlg=[...document.querySelectorAll('dialog[open]')].pop(),early=root.classList.contains('opening')||!$('intro').hidden,c=!early&&cs&&(rgb(cs.backgroundColor)||rgb(cs.backgroundImage.match(/(?:rgba?|color)\([^()]*\)/)?.[0]||'transparent'))||paper,t=Math.min(1,Math.max(0,scrollY)/360);
  // What lies over the whole page counts instead: the opening, an album or a photo with a ground of its own, and the shade behind a window (23, 19, 15 at 45 in 100).
  let now=c.map((x,k)=>x+(paper[k]-x)*t);if(dlg){const g=dlg.id=='view'?$('v-bg'):dlg.id=='al'?$('al-bg'):null;now=g?rgb(getComputedStyle(g).backgroundColor)||now:now.map((x,k)=>x+([23,19,15][k]-x)*.451)}
  const v=`rgb(${now.map(Math.round).join(', ')})`;if(edit&&!dlg){const bar=document.querySelector('.ed');if(bar)bar.style.backgroundColor=v}if(v==skyWas)return;const anew=!skyWas;skyWas=v;if(!dlg)root.style.backgroundColor=v;
  // An iPhone looks at the band again when it is a new one, not when it only changes its colour. Over a window it has to lie in the same top layer.
  let b=$('clock');if(!e||anew){const n=b.cloneNode();n.removeAttribute('popover');b.replaceWith(n);b=n;if(dlg&&b.showPopover){b.popover='manual';b.showPopover()}}b.style.backgroundColor=v;
  const m=document.querySelector('meta[data-night]');if(!m)return;m.content=v;if(anew)m.replaceWith(m.cloneNode())}
new MutationObserver(()=>topAgain()).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
addEventListener('scroll',skyTop,{passive:true});
window.topAgain=()=>{skyWas='';skyTop()}; // the script in the head sets the colour of the paper again once a page has loaded

function jumpTo(e){const b=e.closest('.wrap').querySelector('.strip.one');if(!b)return;const to=+e.dataset.to,d=to-rowAt(b).i;rollStop(b);if(Math.abs(d)>4)b.scrollTo({left:restOf(b,to-Math.sign(d)*3),behavior:'instant'});rollTo(b,to)}
// Where a row lies when i comes first
const restOf=(b,i)=>isReel(b)?reelStops(b)[i]??0:Math.max(0,Math.min(b.scrollWidth-b.clientWidth,i*stepOf(b)));
// On a phone the calendar shows one month at a time and goes sideways; the month it is at is kept, so that opening a day or coming back does not lose it. It opens at the month we are in.
const monthAt=g=>g.scrollWidth>g.clientWidth+4?Math.round(g.scrollLeft/(g.scrollWidth/12)):-1;
function monthSay(g){const i=monthAt(g);if(i>=0)rolled.month=i;main.querySelectorAll('[data-mo]').forEach(b=>+b.dataset.mo==i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}
function monthBack(){const g=main.querySelector('.cal-g');if(!g)return;const x=$('mo-'+(rolled.month??+today().slice(5,7)-1));if(g.scrollWidth>g.clientWidth+4)g.scrollTo({left:x.offsetLeft-g.offsetLeft,behavior:'instant'});monthSay(g)}
addEventListener('resize',()=>{const g=main.querySelector('.cal-g');if(g)monthBack()});
function rollBack(){monthBack();main.querySelectorAll('[data-strip]').forEach(b=>{const i=rolled[b.dataset.strip];if(i)b.scrollTo({left:restOf(b,i),behavior:'instant'});rollSay(b)});turnSet('songs');turnSet('artists')}
// The next ones, or the ones before. The page moves the row itself: a snap that is on meanwhile would pull against it.
const pageOf=(b,by,i=rowAt(b).i)=>{const{per,end}=rowAt(b);if(isReel(b)){const at=reelStops(b);if(by>0)return Math.min(end,Math.max(i+1,seenTo(b,at[i])+1));const k=at.findIndex((r,j)=>j<i&&seenTo(b,r)>=i-1);return k<0?Math.max(0,i-1):k}return by>0?Math.min(end,(Math.floor(i/per)+1)*per):Math.max(0,(Math.ceil(i/per)-1)*per)};
const rollStop=b=>{if(b?.raf){cancelAnimationFrame(b.raf);b.raf=0;b.style.scrollSnapType=''}};
function rollTo(b,i){rollStop(b);const from=b.scrollLeft,way=restOf(b,i)-from,t0=performance.now(),end=()=>{b.raf=0;b.scrollLeft=from+way;b.style.scrollSnapType=''};if(calm()||Math.abs(way)<1)return end();
  b.style.scrollSnapType='none';const step=t=>{const k=Math.min(1,Math.max(0,(t-t0)/420));if(k==1||!b.isConnected)return end();b.scrollLeft=from+way*(1-(1-k)**3);b.raf=requestAnimationFrame(step)};b.raf=requestAnimationFrame(step)}
function rollOn(w){const b=w.closest('.on-w').previousElementSibling,{end,i}=rowAt(b);rollTo(b,i<end?pageOf(b,1):0)}
// A-Sides of one genre stand in rows by year, the newest first. One alone is shown large.
// The A-Sides and the B-Sides, under each other, the newest first, a card for each year. In the studio they stay in a row.
// A list of sleeves stays short however many there are: the newest few, with a button for more, or one year at a time, chosen above it as in The Crate. What was chosen is kept (listAt), so coming back from a record finds the list as it was left.
const listAt={},rowsIn={},fewRows=8;
const yearNav=(k,ys)=>`<nav class="jump" aria-label="Choose a year">${['',...ys].map(y=>`<button data-only="${y}" data-k="${k}"${y==listAt[k].y?' aria-current="true"':''}>${y||'All'}</button>`).join('')}</nav>`;
const sleeveRows=(l,h,line,more,row=p=>`<li><a href="#${h}-${esc(p.id)}">${sleeveOf(p)}<strong>${esc(line(p))}</strong><span>${more(p)}</span></a></li>`,k=h,one=['record','records'])=>{const yr=p=>(p.date||'').slice(0,4),ys=[...new Set(l.map(yr))],at=listAt[k]??={y:'',n:fewRows};if(at.y&&!ys.includes(at.y))Object.assign(at,{y:'',n:fewRows});
  rowsIn[k]=()=>{const m=l.filter(p=>!at.y||yr(p)==at.y),end=m.length-at.n<4?m.length:at.n,left=m.length-end; // a button for two or three more is not worth it
    return`<ul class="rows">${m.slice(0,end).map(row).join('')}</ul>${left>0?`<button class="btn line" data-plus="${k}">${left} more ${one[+(left>1)]}</button>`:''}`};
  return`${ys.length>1?yearNav(k,ys):''}<div class="sl-rows" data-rows="${k}">${rowsIn[k]()}</div>`};
function rowsAgain(k,from=0){const b=main.querySelector(`[data-rows="${k}"]`);if(!b)return;b.innerHTML=links(rowsIn[k]());const l=[...b.querySelectorAll('li')].slice(from);if(!still())l.slice(0,10).forEach((e,i)=>e.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:300,delay:i*24,easing:'cubic-bezier(.2,.8,.3,1)',fill:'backwards'}));return l[0]}
main.addEventListener('click',e=>{const b=e.target.closest('[data-only],[data-plus]');if(!b)return;
  if(b.dataset.plus){const k=b.dataset.plus,was=listAt[k].n;listAt[k].n+=20;rowsAgain(k,was)?.querySelector('a,button')?.focus({preventScroll:true});return}
  const{only:y,k}=b.dataset;if(listAt[k].y==y)return;Object.assign(listAt[k],{y,n:fewRows});for(const x of b.parentNode.children)x===b?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current');rowsAgain(k)});
const byYear=(l,tile,add='',side='')=>{const y=[...new Set(l.map(m=>m.k.slice(0,4)))];if(l.length==1&&!add)return`<ul class="shelf solo">${tile(l[0])}</ul>`;return y.length?y.map((y,i)=>rowOf(y,[...(i||!add?[]:[add]),...l.filter(m=>m.k.startsWith(y)).map(tile)],'',{side})).join(''):rowOf('',add?[add]:[])};

const homeOf=x=>x.album; // where a record is found. With gone, where to go once it is deleted
const inTrack=(a,l)=>{if(track!==null&&!trackName(a,track))track=null;return track===null?l:l.filter(x=>String(x.track)===track)};
const recTile=x=>`<li><a href="#rec-${esc(x.id)}">${sleeved(x,coverSm(x))}<h3 class="zh">${esc(x.title)}</h3>${tag(catNo(x),plural(photosOf(x).length,'photo'))}${x.date?`<span class="meta">${day(x.date)}</span>`:''}</a></li>`;

// the record of what has a photo: black, with the photo as its label
const pdisc=(img,lazy=true,src='/_blob/'+esc(img))=>`<span class="pdisc"><svg viewBox="0 0 400 400" aria-hidden="true">${black}<circle cx="200" cy="200" r="92" fill="#fff6ea"/></svg><img ${lazy?'loading="lazy" ':''}alt=""${src==face?' class="me-l"':''} src="${src}"><i></i></span>`;
// the same with a drawn cover: the label shows the part of it around (x,y), r far each way
const lacArt=(pic,x,y,r)=>`<span class="pdisc"><svg viewBox="0 0 400 400" aria-hidden="true">${black}<circle cx="200" cy="200" r="92" fill="#fff6ea"/></svg><svg class="inlay" viewBox="${x-r} ${y-r} ${2*r} ${2*r}" aria-hidden="true">${pic}</svg><i></i></span>`;
const isB=x=>got.pub.includes(x)||got.priv.includes(x),isLine=x=>isB(x)&&!pics(x).length;
const plus='<svg viewBox="0 0 60 60" aria-hidden="true"><path stroke="currentColor" stroke-width="9" d="M30 4v52M4 30h52"/></svg>';
const addSleeve=(kind,t)=>`<li><button class="new" data-write="${kind}"><div class="lp"><span class="disc">${lacArt('',200,200,170)}</span><div class="cover sleeve">${plus}</div></div><strong>${t}</strong></button></li>`;

/* ---------- data ---------- */
let db=null,assets=null,edit=false,uid=null,state='wait',side='a',cur=0,track=null,shown=[],at=0,editing=null,asking=null,busy=false;
const got={lists:[],records:[],posts:[],photos:[],pub:[],priv:[],tour:[],letters:[],inbox:[],bootlegs:[],demos:[],replies:[],queue:[]};
let mail=null; // what visitors can send: a letter, a label, a treat
const near=(a,n)=>albums[(albums.indexOf(a)+n+4)%4];
const byDate=(a,b)=>(b.date||'').localeCompare(a.date||'')||(b.at||0)-(a.at||0);
const diary=()=>[...got.pub,...got.priv].sort(byDate);
const months='January February March April May June July August September October November December'.split(' ');
const dayWhole=s=>day(s).replaceAll(' ','\u00a0');
const day=s=>{const[y,m,d]=String(s||'').split('-');return d?`${+d} ${months[m-1]} ${y}`:''};
// The date and time on the clock where Kody is, such as 2026-12-25T23:40.
const clockNow=(at=Date.now())=>{const d=new Date(at),z=n=>String(n).padStart(2,'0');return`${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}T${z(d.getHours())}:${z(d.getMinutes())}`};
// How long ago something was put up, counted in the visitor's own days.
const pressed=at=>{const a=new Date(at),b=new Date(),n=Math.max(0,Math.round((Date.UTC(b.getFullYear(),b.getMonth(),b.getDate())-Date.UTC(a.getFullYear(),a.getMonth(),a.getDate()))/864e5)),ago=(k,w)=>`Pressed ${k} ${w}${k>1?'s':''} ago`;
  return n<1?'Pressed today':n<2?'Pressed yesterday':n<14?ago(n,'day'):n<60?ago(Math.floor(n/7),'week'):n<365?ago(Math.min(11,Math.round(n/30.4)),'month'):ago(Math.floor(n/365),'year')};
const today=()=>clockNow().slice(0,10);
// The visitors' log, for the studio on kody.lu only: {n, since, days, visits: [{at, country, region, on, from, pages}]}, newest first. log.n is how many visits are on the page.
const log={d:null,off:false,n:10},dayOf=at=>clockNow(at).slice(0,10);
const landOf=v=>{try{return v.country&&v.country!='XX'?new Intl.DisplayNames('en',{type:'region'}).of(v.country).replace(' SAR China',''):'Somewhere'}catch{return v.country}};
const cameFrom=v=>[v.region,landOf(v)].filter((x,i,l)=>x&&l.indexOf(x)==i).join(', ');
function openLog(){log.n=10;window.claude.desk.visits().then(d=>{log.d=d;log.off=false},()=>{log.off=true}).then(()=>{if(['studio','visitors'].includes(where()))render()})}
// B-Sides say the weekday and the time too. The time is kept as Kody's own clock read when it was posted ('local'), so it is the same for visitors everywhere.
// It only shows while it belongs to the date: a B-Side dated to another day has no time. The first one was posted before times were kept.
const weekday=s=>{const d=new Date(s+'T00:00Z');return isNaN(d)?'':['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d.getUTCDay()]};
const localOf=p=>p?.local||{kmy2furev:'2026-12-25T11:37'}[p?.id]||'';
const clock=p=>{const m=/^(\d{4}-\d\d-\d\d)T(\d\d:\d\d)$/.exec(localOf(p));return m&&m[1]==p.date?m[2]:''};
const hour=p=>[weekday(p.date),clock(p)].filter(Boolean).join(', '); // Friday, 23:40
const when=p=>[[weekday(p.date),day(p.date)].filter(Boolean).join(' '),clock(p)].filter(Boolean).join(', '); // Friday 25 December 2026, 23:40
const whenShort=p=>when(p).replace(/^(\w{3})\w*( \d+ \w{3})\w*/,'$1$2'); // Fri 25 Dec 2026, 23:40
const note=()=>state=='wait'?'Dropping the needle…':state=='slow'?'Nothing to play just yet. Trying again…':state=='off'?'Can’t connect just now. Try again in a moment.':'';

/* ---------- addresses ---------- */
// On kody.lu every page has its own address, so a shared link brings its own title and picture: /planet-nasa/studio-session-789e85.
// The last six characters find the record, so a new title never breaks an old link. In the studio and in the Claude preview the same pages are #rec-….
const web=!!window.claude?.paths,tail=id=>String(id).slice(-6),is=(x,id)=>x.id==id||(web&&id.length==6&&tail(x.id)==id);
const slug=t=>String(t||'').normalize('NFKD').replace(/[\u0300-\u036f'’]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,50).replace(/^-|-$/g,''); // the same in worker/src/index.js
// An album keeps its id for good, since everything in it is filed under that. Its address comes from its name, and the id still opens it, so a new name breaks no link.
const roadTo=a=>slug(a.name),albumBy=s=>albums.find(a=>roadTo(a)==s)||albums.find(a=>a.id==s);
// Which page a link or the address bar points to: home, planet-nasa, rec-…, post-…, day-…
function where(u=location,full=''){
  if(full)return web?full.replace(/^(rec|post|day|note)-(?!loose-).*(.{6})$/,'$1-$2'):full;
  if(!web||u.hash.length>1){const h=pastMonth(u.hash.slice(1)||'home');return web?h.replace(/^(rec|post|day|note)-(?!loose-).*(.{6})$/,'$1-$2'):h}
  const[p,b]=u.pathname.slice(1).split('/'),al=albumBy(p)?.id,a=al||p;
  return!b?a||'home':a=='fan-mail'&&/^letter-.{6}$/.test(b)?'note-'+tail(b):(al||['a-sides','b-sides',...leaves].includes(a))&&mixAt(b)?a:b=='loose-photos'?'rec-loose-'+a:({'a-sides':'post-','b-sides':'day-'}[a]||'rec-')+tail(b)}
const url=h=>web?address(h):'#'+h;
function address(h){ // the public one, also from the studio
  const nt=h.match(/^note-(.+)$/);if(nt){const x=got.letters.find(q=>is(q,nt[1]));return x?'/fan-mail/letter-'+tail(x.id):null} // a letter that is up: /fan-mail/letter-9810f8
  const[,k,id]=h.match(/^(rec|post|day)-(.+)$/)||[];if(!k){const a=albums.find(q=>q.id==h);return h=='home'?'/':'/'+(a?roadTo(a):h)}
  const x=k=='rec'?findRecord(id):(k=='post'?got.posts:got.pub).find(p=>is(p,id));if(!x)return null;
  return`/${k=='rec'?roadTo(albums.find(a=>a.id==x.album)||albums[0]):k=='post'?'a-sides':'b-sides'}/${x.loose?'loose-photos':[slug(x.title||(k=='day'?bare(x):'')),tail(x.id)].filter(Boolean).join('-')}`}
const links=s=>web?s.replace(/href="#([^"]+)"/g,(m,h)=>`href="${url(h)||'/'}"`):s;
function go(h,swap){if(own)visit(url(h)||'/',swap||where(null,h)==where());else location.hash=h}

/* ---------- the way back ---------- */
// Every page that is opened gets a place in the browser's history: {id, up}. up is the place it was opened from, and is missing when someone came straight from a shared link.
// Leaving a page writes down how far it was scrolled, so our Back and the phone's own both return to that very spot.
// The next or previous record takes the place of the one before it, so Back always leads out, however many were flicked through.
const own=web||!!window.claude?.desk,newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
let genre=null,want=null; // the genre chosen on A-Sides, and the one a link there asks for
let spots={},entry='',hold=null,leaving=0;try{spots=JSON.parse(sessionStorage.getItem('kody-records-spots'))||{}}catch{}
function visit(u,swap){history[swap?'replaceState':'pushState'](swap?history.state:{id:newId(),up:entry},'',u);render()}
function keep(){if(!own||!entry||!last)return;delete spots[entry];spots[entry]={h:last,y:Math.round(scrollY),track,genre,cur,side,dig:{seed:dig.seed,q:dig.q,h:dig.h,home:dig.home},fan,seen:{...seen},rolled:{...rolled},map:{...atlas},tour:{...tour}};
  for(const k of Object.keys(spots).slice(0,-60))delete spots[k];try{sessionStorage.setItem('kody-records-spots',JSON.stringify(spots))}catch{}}
addEventListener('pagehide',keep);
for(const t of['wheel','touchmove'])addEventListener(t,()=>{hold=null},{passive:true});
// The page above this one, for when there is nothing to go back to. The front page has none.
const walls=['music-wall','top-artists','top-songs'];
const parentOf=h=>h.startsWith('note-')?'fan-mail':h.startsWith('rec-')?(x=>x?homeOf(x):'home')(findRecord(h.slice(4))):h.startsWith('post-')?boxOf(got.posts.find(x=>is(x,h.slice(5))),false,'a'):h.startsWith('day-')?boxOf(diary().find(x=>is(x,h.slice(4)))):h=='nasa-on-tour'?'planet-nasa':albums.some(a=>a.id==h)||['a-sides','b-sides','credits','fan-mail','bootlegs','crate','release-calendar','on-location',...walls,'visitors','replies'].includes(h)||yearOf(h)!=null?(own&&!web?'studio':'home'):'';
const before=()=>own?history.state?.up:'';
function leave(){if(Date.now()-leaving<500)return;leaving=Date.now();history.go(history.state.photo?-2:-1)} // an open photo has a place of its own
function up(h){if(before()&&spots[before()]?.h==h)leave();else go(h,true)}
$('back-b').onclick=()=>{if(before())leave();else go(parentOf(where())||'home',true)};
// Browsers share what the page's head says, not only the address bar, so the head follows along.
// While the page is behind another tab, its tab says that she is waiting. The real title (`leftAt`) comes back with the visitor.
let leftAt=null;if(web)document.addEventListener('visibilitychange',()=>{if(document.hidden){if(leftAt==null){leftAt=document.title;document.title='NASA is waiting by the door'}}else if(leftAt!=null){document.title=leftAt;leftAt=null}});
const canon=document.querySelector('link[rel=canonical]');let told=canon?new URL(canon.href).pathname:'';
function settle(h){
  const u=url(h);if(!web||!u)return;
  if(location.pathname+location.hash!=u)history.replaceState(history.state,'',u+location.search);
  const zh=cnIs()?'&lang=zh':'';if(u+zh==told)return;told=u+zh;
  fetch('/api/page?at='+encodeURIComponent(u)+zh).then(r=>r.ok?r.json():null).then(p=>{if(!p||told!=u+zh)return;if(leftAt!=null)leftAt=p.title;else document.title=p.title;canon.href=p.url;
    for(const k in p.tags)document.querySelector(`meta[property="${k}"],meta[name="${k}"]`)?.setAttribute('content',p.tags[k])}).catch(()=>{})}

/* ---------- pages ---------- */
const none=t=>`<p>${note()||t}</p>`;
// While a side has nothing on it: NASA next to a record player that is still warming up, or in front of a gramophone that only crackles.
const seated=(held='')=>`<g class="tail">${pelt('#6e422c','M-44.9 134.4C-63.5 138.6-85.4 131.3-93.1 113.5-99.7 96.8-93.1 80.1-81.1 70.7-79.4 73.3-78.9 74.9-77.8 77-73.4 72.8-67.9 70.7-61.3 71.3-62.4 73.9-62.4 76-61.9 78-57.5 76.5-53.1 76.5-48.2 78.6-52.6 89.5-54.8 96.8-52.6 104.1-50.4 112.5-46 116.6-39.4 118.7z',3.2)}${pelt('#4f2d1e','M-44.9 134.4C-63.5 138.6-85.4 131.3-93.1 113.5-96.4 104.1-95.8 94.7-92 86.4-88.7 106.2-72.3 121.9-42.7 125z',2.1)}${strand('#c0916b','M-83.3 81.2C-84.9 85.3-85.4 88.5-85.4 91.6M-67.9 81.2C-69.6 84.3-70.1 86.9-70.1 89.5',2.1)}</g>${pelt('#e9dfd6','M18.5 78.3C23.1 98.4 23.1 118.5 24.3 139.9L40.4 139.9C41.6 133.2 38.1 127.8 33.5 126.5 33.5 111.8 34.6 98.4 33.5 78.3z',3.7)}${pelt('#6e422c','M-39.1 31.5C-57.6 55.6-66.8 91.7-61.1 139.9L9.3 139.9C20.8 111.8 23.1 71.7 15 31.5z',3.7)}${pelt('#fffdfa','M-34.5-15.3C-57.6 3.4-71.4 28.9-74.9 50.3-70.3 50.3-66.8 49.6-63.4 47.6-64.5 56.9-62.2 65-58.8 71.7-54.1 69.6-50.7 67-47.8 63-44.9 71.7-40.3 78.3-34.5 83-31.1 78.3-28.8 74.3-27 70.3-13.8 86.4 .1 97.1 12.7 102.4 15 98.4 16.2 95.7 17.3 91.7 27.7 91.7 35.8 82.4 38.1 69 39.3 55.6 34.6 42.2 27.7 31.5z',3.7)}${strand('#e9dfd6','M13.9 63.6C15.6 69.6 17.3 73.7 20.2 77M27.7 56.9C28.9 62.3 28.9 66.3 27.7 71',2.5)}${pelt('#6e422c','M-31.1 89C-17.2 78.3 4.7 78.3 10.4 89 10.4 97.1 8.1 103.8 3.5 109.1L-1.1 105.1-4.6 111.8-9.2 106.4-13.8 110.4C-21.9 115.8-29.9 106.4-31.1 89z',2.5)}${pelt('#fffdfa','M-8 109.1C-3.4 114.5 4.7 113.1 11.6 102.4 11.6 111.8 11.6 119.8 11.6 126.5 17.3 127.8 20.8 133.2 19.7 139.9L-6.9 139.9C-5.7 129.2-5.7 118.5-8 109.1z',3.7)}${pelt('#4f2d1e','M-57.6 139.9C-64.5 111.8-50.7 86.4-31.1 87.7-11.5 89-6.9 111.8-16.1 129.2L-18.4 139.9z',3.7)}${pelt('#fffdfa','M-28.8 127.8L-14.9 127.8C-8 127.8-4.6 133.2-5.1 139.9L-36.8 139.9C-37.4 132.5-34.5 127.8-28.8 127.8z',3.7)}${strand('#cdbfb3','M-16.1 133.2L-16.1 138.5M-9.7 133.2L-9.7 138.5',1.9)}${strand('#cdbfb3','M8.1 133.2L8.1 138.5M14.5 133.2L14.5 138.5',1.9)}${strand('#cdbfb3','M30 133.2L30 138.5M36.4 133.2L36.4 138.5',1.9)}<g transform="translate(0 5.3) scale(1.126)">${held}${pup()}</g>`;
// The same from the front
const sitting=()=>`${pelt('#6e422c','M-28.3 26.2C-37.1 45.7-51.7 65.2-48.8 92.5-46.8 101.3-37.1 103.3-24.4 103.3L24.4 103.3C37.1 103.3 46.8 101.3 48.8 92.5 51.7 65.2 37.1 45.7 28.3 26.2z',2.9)}${pelt('#4f2d1e','M-46.8 70.1C-51.7 84.7-50.8 95.5-46.8 98.4-41 102.3-32.2 102.3-21.5 102.3-29.3 95.5-40 84.7-46.8 70.1z',2)}${pelt('#fffdfa','M-50.8 106.2C-51.7 98.4-46.8 95.5-40 95.5L-29.3 95.5C-24.4 96.4-22.4 101.3-22.4 106.2z',2.9)}${pelt('#4f2d1e','M46.8 70.1C51.7 84.7 50.8 95.5 46.8 98.4 41 102.3 32.2 102.3 21.5 102.3 29.3 95.5 40 84.7 46.8 70.1z',2)}${pelt('#fffdfa','M50.8 106.2C51.7 98.4 46.8 95.5 40 95.5L29.3 95.5C24.4 96.4 22.4 101.3 22.4 106.2z',2.9)}${pelt('#fffdfa','M-37.1 19.3C-44.9 33-38.1 40.8-40 49.6-35.1 49.6-32.2 48.6-29.3 46.7-30.3 54.5-27.3 59.3-22.4 63.2L-22.4 100.3C-24.4 101.3-25.4 104.2-24.4 107.2L-3.9 107.2-2 79.8 2 79.8 3.9 107.2 24.4 107.2C25.4 104.2 24.4 101.3 22.4 100.3L22.4 63.2C27.3 59.3 30.3 54.5 29.3 46.7 32.2 48.6 35.1 49.6 40 49.6 38.1 40.8 44.9 33 37.1 19.3z',2.9)}${strand('#e9dfd6','M0 65.2L0 92.5M-10.7 45.7C-10.2 49.6-8.8 52.5-6.8 54.5M10.7 45.7C10.2 49.6 8.8 52.5 6.8 54.5',2)}${strand('#cdbfb3','M-17.6 102.8L-17.6 106.2M-11.7 102.8L-11.7 106.2M-40 102.3L-40 105.2M-34.2 102.3L-34.2 105.2',1.5)}${strand('#cdbfb3','M17.6 102.8L17.6 106.2M11.7 102.8L11.7 106.2M40 102.3L40 105.2M34.2 102.3L34.2 105.2',1.5)}${herFace()}`;
// An address with nothing at it: the needle skipped. NASA sits there with a scratched record in her mouth and no idea how it got there.
const lostArt=()=>`<svg viewBox="-128 -74 256 222" role="img" aria-label="NASA the border collie sitting with a scratched record in her mouth">${seated(`<g transform="translate(70 24) rotate(-14)"><circle r="35" fill="#26140c"/><g fill="none" stroke="#4a3025" stroke-width="1.200"><circle r="30"/><circle r="25.500"/><circle r="21"/><circle r="16.500"/></g><circle r="11.500" fill="#f28b9d"/><circle r="2.200" fill="#26140c"/><path fill="none" stroke="#fff3d9" stroke-width="2" stroke-linecap="round" d="M9-31l5 7-3 5 6 7"/></g>`)}</svg>`;
const isLost=h=>web&&!albums.some(a=>a.id==h)&&!/^(rec|post|day|note)-/.test(h)&&!['home','about','albums','contact','blog','diary','a-sides','b-sides','credits','nasa-on-tour','on-location','crate','release-calendar','studio','visitors',...leaves,...walls].includes(h)&&yearOf(h)==null;
const idles={
a:()=>`<svg viewBox="11 0 326 226" role="img" aria-label="NASA the border collie sitting next to a record player that is still warming up"><path fill="#a8d5ec" d="M78 212a118 118 0 1 1 184 0z"/><g transform="translate(112 109.500) scale(.97)">${sitting()}</g>
<rect x="186" y="104" width="122" height="78" rx="9" fill="#f28b9d"/><rect x="195" y="113" width="104" height="69" rx="4" fill="#f9b4c0"/><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M214 162c-8-9 8-15 0-24s8-15 0-24"/><path d="M236 162c-8-9 8-15 0-24s8-15 0-24"/><path d="M258 162c-8-9 8-15 0-24s8-15 0-24"/></g>
<path fill="#d9435f" d="M186 180h122l6 8v18a6 6 0 0 1-6 6H186a6 6 0 0 1-6-6v-18z"/><path fill="#b8324c" d="M180 188h134v5H180z"/><ellipse cx="238" cy="180" rx="46" ry="8" fill="#26140c"/><ellipse cx="238" cy="179.500" rx="15" ry="2.800" fill="#fff3d9"/><path fill="none" stroke="#fff3d9" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M299 176v-11l-24-3"/><circle cx="198" cy="202" r="4.500" fill="#fff3d9"/><circle cx="212" cy="202" r="4.500" fill="#fff3d9"/><path stroke="#fff3d9" stroke-width="3" stroke-linecap="round" d="M262 199h36M262 205h36"/><path stroke="currentColor" stroke-width="5" stroke-linecap="round" d="M14 214.500h312"/></svg>`,
b:()=>`<svg viewBox="11 0 326 226" role="img" aria-label="NASA the border collie listening to a gramophone that only crackles"><path fill="#eab07a" d="M78 212a118 118 0 1 1 184 0z"/><g transform="translate(108 100) scale(.8)">${seated()}</g>
<path fill="#c98518" d="M206 62C232 92 262 104 292 104c14 0 20 8 20 20v49h-14v-45c0-5-3-8-8-8-32 0-60 12-84 32z"/><ellipse cx="206" cy="107" rx="15" ry="46" fill="#f0a832"/><ellipse cx="205" cy="107" rx="9.500" ry="37" fill="#6b3a22"/><ellipse cx="280" cy="176" rx="42" ry="6.500" fill="#26140c"/><ellipse cx="280" cy="175.500" rx="13" ry="2.200" fill="#f28b9d"/><path fill="#7e4a2c" d="M241 181h78a5 5 0 0 1 5 5v14a5 5 0 0 1-5 5H241a5 5 0 0 1-5-5V186a5 5 0 0 1 5-5z"/><path fill="#5a3220" d="M230 203h100v9H230zM232 178h96v6h-96z"/><path fill="none" stroke="#5a3220" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" d="M324 193h9v-10"/>
<g fill="none" stroke="#26140c" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"><path d="M184 82l-7 3 3 6-8 3"/><path d="M182 108h-7l-1 6-7-1"/><path d="M185 132l-7-2-2 6-7-2"/></g><path stroke="currentColor" stroke-width="5" stroke-linecap="round" d="M14 214.500h312"/></svg>`};
const idle=(k,t,plain)=>note()||plain?none(t):`<figure class="idle">${idles[k]()}<figcaption>${t}</figcaption></figure>`;
const photosOf=rec=>got.photos.filter(p=>p.rec==rec.id||(rec.loose&&p.album==rec.album&&!got.records.some(x=>x.id==p.rec))).sort((a,b)=>(a.at||0)-(b.at||0));
const recordsOf=id=>{const l=got.records.filter(x=>x.album==id),z={id:'loose-'+id,loose:true,album:id,title:'Loose photos',date:'',body:''};return photosOf(z).length?[...l,z]:l};
const findRecord=id=>got.records.find(x=>is(x,id))||albums.map(a=>recordsOf(a.id).find(x=>x.id==id)).find(Boolean);
// Each photo is kept twice: full size, and a small copy (sm) for grids and covers.
const small=x=>x?.sm||x?.asset;
const coverSm=rec=>{const l=photosOf(rec);return small(l.find(p=>p.asset==rec.cover)||l[0])};
const coverOf=rec=>{const l=photosOf(rec);return(l.find(p=>p.asset==rec.cover)||l[0])?.asset};
// Photos inside a post or an entry are kept in it, so a private entry's photos are only listed for Kody. [photo 2] in the text marks where photo 2 goes.
const pics=p=>Array.isArray(p?.photos)?p.photos.filter(x=>x?.asset).map(x=>({asset:String(x.asset),...(x.sm?{sm:String(x.sm)}:{}),w:+x.w||1,h:+x.h||1,cap:String(x.cap||''),...(x.alt?{alt:String(x.alt)}:{}),n:+x.n||0})):[];
// A photo can carry a description (alt) for screen readers and search engines. It is never shown on the page; without one, the caption does the job.
const sees=x=>String(x?.alt||x?.cap||'');
const bare=p=>pics(p).length?p.body.replace(/\s*\[photo \d+\]\s*/g,' ').trim():p.body;
// Long lines end after a whole word.
const dots3=t=>t.replace(/[\s.,:;–-]+$/,'')+'…',cut=(t,n)=>t.length>n?dots3(t.slice(0,n).replace(/\s\S{0,15}$/,'')):t;
// The same for a title that has more words than its lines hold. The styles alone would cut in the middle of a word.
const fit=l=>l.forEach(e=>{e.textContent=e.full??=e.textContent;const w=e.full.split(' '),over=()=>e.scrollHeight>e.clientHeight+8;while(over()&&w.length>1){w.pop();e.textContent=dots3(w.join(' '))}if(w.length<2)e.textContent=e.full}),fitAll=()=>fit(document.querySelectorAll('.along strong,.latest strong,.dig-c h2 span'));
const ratio=x=>Math.min(3,Math.max(.4,(+x.w/+x.h)||1));
const thumb=(x,i)=>`<button data-view="${i}" style="--r:${ratio(x)}" aria-label="View photo ${esc(sees(x)||day(x.date)||i+1)}"><img loading="lazy" alt="${esc(sees(x))}" src="/_blob/${esc(small(x))}">${x.cap?`<span>${esc(x.cap)}</span>`:''}</button>`;
function written(p){shown=pics(p);if(!shown.length)return`<div class="text">${esc(p.body)}</div>`;const put=new Set();
  const text=p.body.split(/\[photo (\d+)\]/).map((t,i)=>{if(i%2==0)return t.trim()?`<div class="text">${esc(t.trim())}</div>`:'';
    const k=shown.findIndex(x=>x.n==t),x=shown[k];if(!x||put.has(k))return'';put.add(k);return`<button class="pic" data-view="${k}" aria-label="View photo ${esc(sees(x)||k+1)}"><img loading="lazy" width="${x.w}" height="${x.h}" style="width:auto" alt="${esc(sees(x))}" src="/_blob/${esc(x.asset)}">${x.cap?`<span>${esc(x.cap)}</span>`:''}</button>`}).join('');
  const rest=shown.map((x,i)=>put.has(i)?'':thumb(x,i)).join('');return text+(rest?`<div class="grid">${rest}</div>`:'')}
const count=id=>recordsOf(id).length;
// Catalogue numbers, in the order things were added, so a new one never changes an old one: KD–002–01 in an album, KD–A01, KD–B01.
// A private B-Side has none: a gap in the numbers would tell visitors it is there.
const noOf=x=>{const l=x.album?got.records.filter(y=>y.album==x.album):got.posts.includes(x)?got.posts:got.pub;return[...l].sort((a,b)=>(a.at||0)-(b.at||0)||(a.id<b.id?-1:1)).indexOf(x)+1};
const catNo=x=>{const n=noOf(x),a=x.album&&albums.find(q=>q.id==x.album);return!n?a?a.kd:'':`${a?a.kd+'–':got.posts.includes(x)?'KD–A':'KD–B'}${String(n).padStart(2,'0')}`};
// How long an A-Side takes to read, written like the length of a song: 230 words, or 350 Chinese characters, a minute, and four seconds a photo.
const runs=p=>{let han=0;const w=(bare(p).replace(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g,()=>(han++,' ')).match(/[\p{L}\p{N}][^\s]*/gu)||[]).length,t=Math.max(5,Math.round(w/230*60+han/350*60+pics(p).length*4));return`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`};
// An A-Side can have genres: it keeps their ids, and the names are in tracklists/genres, so a new name shows everywhere at once.
// These two are only offered in the studio until Kody saves a list. Visitors see a genre once an A-Side has it.
const genres0=[{id:'slow',name:'Slow songs'},{id:'dog',name:'Dog problems'}];
const genres=()=>{const l=got.lists.find(x=>x.id=='genres')?.list;return Array.isArray(l)?l.map(g=>({id:String(g?.id||''),name:String(g?.name||'').trim()})).filter(g=>g.id&&g.name):genres0};
const idsOf=p=>Array.isArray(p?.genres)?p.genres.map(String):[],genresOf=p=>genres().filter(g=>idsOf(p).includes(g.id));
// The months had pages of their own once. An old link to one, /planet-nasa/april-2022, leads on to the album or list it was in.
const mixAt=b=>{const[,m]=b.match(/^([a-z]+)-\d{4}$/)||[];return months.some(x=>x.toLowerCase()==m)};
// Where a B-Side or an A-Side is found.
const boxOf=(p,gone,side='')=>(side||'b')+'-sides';
const pastMonth=h=>{const[,a]=h.match(/^(a?mix|mail|boot|set-.+)-\d{4}-\d{2}$/)||[];return a?{amix:'a-sides',mix:'b-sides',mail:'fan-mail',boot:'bootlegs'}[a]||a.slice(4):h};
const tag=(a,b)=>`<span class="meta tag"><b>${a}</b>${b?`<span>${b}</span>`:''}</span>`;
// the drive home: scenery loops past, the car bounces, notes drift off behind it
const twice=(w,x)=>x+`<g transform="translate(${w} 0)">${x}</g>`;
const tree=`<path fill="#4a2a1b" d="M92 420c4-90-2-150-10-196h13c10 60 16 120 15 196z"/><path fill="#8f7fd6" d="M88 118c50-8 96 24 92 62 22 30-8 60-46 52-24 20-66 16-82-2-40 4-62-30-40-58-6-38 34-62 76-54z"/><path fill="#b3a6ea" d="M80 134c40-10 74 10 78 38-30-14-50-6-66 4-22-14-44-10-56 2-2-24 16-42 44-44z"/>`;
const face=$('kody').getAttribute('src'); // Kody's portrait is kept once, in the head of the page
// NASA, drawn from her photos: chocolate brown, a thin white line from her nose over her head to an all-white neck, white chest, belly and feet, a brown tail with no white tip,
// brown-pink nose, amber eyes, and a few long fine hairs by each ear. pelt() is a patch of coat (the outline rounds off the tips of the hair), strand() a line. Every part turns about the point in its own style.
const pelt=(c,d,w)=>`<path fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" d="${d}"/>`,strand=(c,d,w)=>`<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
// Her head from the side. What is in her mouth and how her eyes are can be swapped; the scarf lies under her ruff, a hat behind the near ear. The treat counter takes this apart again (rigUp), by class and order.
const farEar=`<g class="ear r" style="transform-origin:15.8px -24.2px">${pelt('#4f2d1e','M6.6-29.2C9.1-43.5 17.5-53.6 25.9-56.1 29.7-56.5 30.9-53.6 31.3-49.4 32.2-39.3 30.1-28.4 25-20z',2.5)}</g>`,chest=`${pelt('#fffdfa','M-36.3 13.6C-42.2 22-44.7 30.4-44.7 37.1-41.3 36.3-38.8 35.4-36.3 33.8-37.1 39.6-36.3 45.5-34.6 51.4L33.4 51.4C36.8 44.7 31.8 33.8 22.5 26.2z',2.5)}${strand('#e9dfd6','M20.8 43C21.7 45.5 21.7 48 20.8 50.1',1.7)}`,ruff=`${pelt('#6e422c','M-5.2-33.4C15.8-36 31.8-24.2 34.3-8.2 36.4 1 35.5 13.6 27.6 22.8 23.4 27.9 19.2 30.4 15.4 32.5 14.5 37.1 12 40.5 9.1 42.6 4.9 40.9 1.9 38.4-.2 35.9-3.5 40.1-8.1 42.6-12.3 43.4-14.9 40.1-16.5 36.7-17.4 33.3-22.4 35.9-28.3 36.7-33.3 35.9-32.5 31.7-32.5 28.3-31.7 25.8-35.9 25.8-39.6 24.1-42.2 21.6-38 17.4-37.5 9.4-38 1-38.8-20-26.2-32.6-5.2-33.4z',2.5)}${pelt('#4f2d1e','M-38.4-9.9C-37.1 5.2-38 17-41.7 21.6-39.2 23.7-35.9 25.4-31.2 25.4-32.5 28.3-32.5 31.7-32.9 35.4-28.3 36.3-22.4 35.4-17.4 32.9-16.1 36.7-14.9 39.6-12.3 43-8.1 42.2-3.9 39.6-.2 35.4 1.9 38 4.9 40.5 9.1 42.2 11.6 40.1 13.7 37.1 15 32.5-1 30.4-25.4 24.5-38.4-9.9z',2.5)}`;
const maw=`<path class="maw" fill="#6b2a30" d="M18.3 18.2C25.9 22 44.4 22 53.6 17L51.9 19.1C46.5 32.9 24.2 33.3 18.3 18.2z"/><path class="jaw" fill="#fffdfa" d="M18.3 17.8C24.2 32.9 46.5 32.5 51.9 18.6 53.6 21.2 49.4 32.9 35.5 33.3 25.9 32.9 20 26.2 18.3 17.8z"/>`,lolling=`<path class="tongue" fill="#ee8d9c" d="M34.3 24.5C37.6 22 44.4 21.6 46.9 23.7 49.4 32.1 49.8 40.5 44.8 42.2 38.9 43.4 35.1 33.8 34.3 24.5z"/><path class="crease" fill="none" stroke="#d87386" stroke-width="1.3" stroke-linecap="round" d="M41.4 27C43.1 30.4 43.9 33.3 43.9 36.3"/>`,shutMouth=`<path fill="#fffdfa" d="M18.3 17.8C24.2 22.8 41 22.8 52.8 17.8 51.9 22 44.4 26.2 36 26.6 26.7 26.2 20.8 22.8 18.3 17.8z"/>`;
const snout=`<path fill="#fffdfa" d="M1.5-34.9C4.9-35.5 7.4-35.1 9.9-34.5 19.2-30.1 24.2-23.4 26.7-15 28.8-9.1 33.4-6.6 39.3-5.3 47.7-3.6 57-2.4 59.5 1.8 61.6 6.9 59.9 12.3 55.3 15.7 45.2 22.8 30.9 24.1 20.8 21.6 16.6 19.5 16.6 14.4 18.3 8.6 20 2.7 19.6-3.2 17.9-9.9 15.4-20 10.8-29.2 1.5-34.9z"/>${strand('#a4837b','M58.2 14C49.4 21.6 31.8 23.7 18.3 18.2',1.5)}<path fill="#96625a" d="M52.3-.3C54.4-3.6 61.6-3.2 63.7 .6 64.9 5.6 60.7 9.4 56.5 8.6 53.2 7.3 51.1 3.1 52.3-.3z"/><ellipse cx="58.2" cy="0" rx="2.9" ry="1.1" fill="#bd918a"/>`,eyeOpen=`<path fill="#2b1810" d="M2.8-4C4-9.1 7-11.2 10.3-11.2 13.7-10.8 15.8-7.8 16.6-4.5 15-.7 12.4 .6 9.5 .6 6.1 .6 4-1.5 2.8-4z"/><circle cx="9.7" cy="-5.3" r="4.5" fill="#a9682f"/><circle cx="9.7" cy="-5.5" r="3.1" fill="#170d09"/><circle cx="11.2" cy="-7.2" r="1.3" fill="#fff"/>`,eyeShut=`${strand('#2b1810','M3.2-5.3C5.7-1.1 13.3-1.1 15.8-5.3',2.5)}`;
const nearEar=`<g class="ear" style="transform-origin:-19.5px -18.3px">${pelt('#4f2d1e','M-32.1-13.3L-35.4-15.8-33.8-19.2-38-22.5-34.6-25.9C-36.3-37.6-32.1-50.2-23.7-56.1-19.9-58.6-17-57-14.9-53.6-8.6-43.5-6-33.4-6.9-24.2z',2.5)}<path fill="#94655a" d="M-23.3-48.6C-17.8-42.7-14-35.1-12.8-27.6-17-27.6-21.2-25.9-24.5-23.4-27-32.6-27-41.8-23.3-48.6z"/>${pelt('#6e422c','M-6.5-24.2C-11.1-27.6-15.3-28-18.6-25.9-20.3-24.2-22-23.4-24.9-22.5-26.2-20-28.3-18.3-31.7-16.6L-26.2-3.2-1-11.6z',1.7)}<g class="wisp" style="transform-origin:-32.9px -16.6px"><path fill="#80503a" d="M-22-16.6C-31.2-23.4-42.2-20.8-48-8.2-44.7-11.6-42.2-12.9-40.1-12.9-42.2-9.5-43-6.6-43-2.4-38.8-9.9-31.2-13.3-22-16.6z"/><path fill="#b58767" d="M-27-17.9C-36.3-20.8-43-16.6-48-8.2-43.8-12.9-37.1-16.2-27-17.9zM-27.9-15.4C-36.3-14.5-40.5-9.9-43-2.4-39.6-7.8-35.4-12.4-27.9-15.4z"/>${strand('#b58767','M-32.1-22.1C-38.8-24.6-45.5-22.5-50.6-15.8',.8)}</g></g>`;
const headWith=(mouth,eye,hat)=>ruff+mouth+snout+eye+(hat?`<g class="topper">${hat}</g>`:'')+nearEar;
const profile=({scarf='',hat='',mouth=maw+lolling,eye=eyeOpen}={})=>`<g class="dog">${farEar}${chest}${scarf}${headWith(mouth,eye,hat)}</g>`,nasa=profile();
// What she wears on special days (README.md has the list). Each is what the page says of her, what she says first, and the hat from the side and from the front.
// From Chinese New Year's Eve to the Lantern Festival it is the red scarf with the animal of that year on her head (zodiac); on the Lantern Festival itself she asks for tangyuan.
// A new hat is drawn round 0 0, the middle of where it rests on her head, about 26 wide and upwards from there. hat1() is a hat that looks the same from both sides, hat2() a pair of ears or horns on a band.
const hatAt=(x,front)=>`<g class="hat"><g transform="${front?'translate(0 -35) scale(1.12)':'translate(4 -33) rotate(5)'}">${x}</g></g>`,hat1=x=>[hatAt(x),hatAt(x,1)];
const hat2=(e,band,mid='')=>{const b=`<path fill="none" stroke="${band}" stroke-width="4" stroke-linecap="round" d="M-15 0C-6-4 6-4 15 0"/>`;return[hatAt(`<g transform="translate(11 1)" style="filter:brightness(.88)">${e}</g><g transform="translate(0 0)">${e}</g>${mid}${b}`),hatAt(`<g transform="translate(-10 0)">${e}</g><g transform="translate(10 0) scale(-1 1)">${e}</g>${mid}${b}`,1)]};
const crownHat='<path fill="#e3ab3a" d="M-13 0L-15-17-7-8 0-21 7-8 15-17 13 0z"/><path fill="#c98f22" d="M-13 0h26l.300-4.500h-26.600z"/><circle cy="-9" r="2.600" fill="#d9304a"/><circle cx="-8.500" cy="-5.500" r="1.700" fill="#a8d5ec"/><circle cx="8.500" cy="-5.500" r="1.700" fill="#a8d5ec"/><circle cx="-15" cy="-17" r="2" fill="#fff0c4"/><circle cy="-21" r="2" fill="#fff0c4"/><circle cx="15" cy="-17" r="2" fill="#fff0c4"/>';
// The twelve animals, from the rat: the year less four, in twelves.
const zodiac=[['mouse ears',...hat2('<circle cy="-11" r="10" fill="#9a9aa5"/><circle cy="-11" r="6" fill="#f9b4c0"/>','#d9304a')],
['ox horns',...hat2('<path fill="#f3e6c8" stroke="#a88a5c" stroke-width="1.300" stroke-linejoin="round" d="M-6 0C-13-10-12-22-3-29-4-19-1-10 6-3z"/><path fill="#a88a5c" d="M-8.500-22.500C-7.500-25-5.500-27.500-3-29-3.400-26-3.400-23-3-20.500z"/>','#d9304a')],
['tiger ears',...hat2('<circle cy="-9" r="9.500" fill="#f0913a"/><circle cy="-8" r="5" fill="#fff3d9"/><path fill="none" stroke="#26140c" stroke-width="2.400" stroke-linecap="round" d="M-7-14l3 3M-1-18v4M6-15l-3 3"/>','#d9304a')],
['rabbit ears',...hat2('<path fill="#fff" d="M-4 0C-10-20-9-42-2-52 4-42 5-20 4 0z"/><path fill="#e0596c" d="M-2-8C-5-22-4.500-36-2-44 .500-36 1-22 1.500-8z"/>','#d9304a')],
['dragon horns',...hat2('<path fill="none" stroke="#e3ab3a" stroke-width="4.500" stroke-linecap="round" stroke-linejoin="round" d="M0 0C-1-9-4-17-9-25M-2.500-10l-8-3M-5.500-18l5-7"/>','#3f9a5a','<path fill="#3f9a5a" d="M-5-2l2.500-7 2.500 5 2.500-6 2.500 8z"/>')],
['a small snake for a hat',...hat1('<path fill="none" stroke="#5aa55c" stroke-width="7" stroke-linecap="round" d="M-12-2C-12-9 12-9 12-2"/><path fill="none" stroke="#4a8f4d" stroke-width="7" stroke-linecap="round" d="M-8-8C-6-13 8-13 8-8"/><path fill="none" stroke="#5aa55c" stroke-width="6" stroke-linecap="round" d="M3-12C7-19-1-20 2-27"/><ellipse cx="4" cy="-29" rx="6.500" ry="4.800" fill="#5aa55c"/><circle cx="6.500" cy="-30.500" r="1.300" fill="#26140c"/><path fill="none" stroke="#d9304a" stroke-width="1.400" stroke-linecap="round" d="M10-28.500l5 .500M15-28l2.500-2M15-28l2.500 1.500"/>')],
['horse ears',...hat2('<path fill="#d9a066" d="M-5 0C-7-11-4-21 1-28 5-20 6-9 5 0z"/><path fill="#f7dcc0" d="M-2-4C-3-12-1.500-18 1-22 3-17 3-10 2.500-4z"/>','#d9304a','<path fill="#fff6e6" d="M-3-1C-8-12-3-22 6-22 2-17 5-12 10-9 6-8 7-4 11-1z"/>')],
['goat horns',...hat2('<path fill="none" stroke="#a88a5c" stroke-width="9" stroke-linecap="round" d="M2-1C0-15-13-21-17-11-19-4-12 0-9-6"/><path fill="none" stroke="#f3e6c8" stroke-width="6.400" stroke-linecap="round" d="M2-1C0-15-13-21-17-11-19-4-12 0-9-6"/><path fill="none" stroke="#a88a5c" stroke-width="1.300" stroke-linecap="round" d="M-1.500-9l6-2M-6-15l3.500-5M-13-17v-6"/>','#d9304a')],
['monkey ears',...hat2('<circle cx="-3" cy="-7" r="9.500" fill="#8a5a3a"/><circle cx="-3" cy="-7" r="5.800" fill="#f2c9a0"/>','#d9304a')],
['a rooster’s comb',...hat1('<path fill="#d9304a" d="M-11 0C-15-9-10-15-5-10-7-19 0-23 3-14 5-21 13-19 10-10 14-12 16-5 12 0z"/><path fill="#a32238" d="M-11 0C-4-3 5-3 12 0z"/>')],
['a crown',...hat1(crownHat)],
['pig ears',...hat2('<path fill="#f7a9b8" d="M-8 0C-11-10-9-18 0-20 6-14 7-6 6 0z"/><path fill="#e0798f" d="M-4.500-3C-6-10-4.500-14.500 0-16 2.500-11.500 3-6.500 2.500-3z"/>','#d9304a')]];
// Hats sit between her ears, the scarf goes under her ruff. The second drawing is the hat seen from the front.
// Chinese New Year's Day, month and day, from 2027 to 2060. Browsers have a Chinese calendar of their own, but it puts 2027 and 2030 a day late.
const newYears='206 126 213 203 123 211 131 219 208 128 215 204 124 212 201 122 210 130 217 206 126 214 202 123 211 201 219 208 128 215 204 124 212 202'.split(' ');
// The other days that move, month and day, for the same years: the Mid-Autumn Festival, the Dragon Boat Festival, Qixi, the Double Ninth, Qingming and the winter solstice (as the days fall in China).
// Laba is the eighth day of the twelfth month, so it is listed by the lunar year it ends, from 2026: nearly always in the January after, once (2041) on 30 December.
const feastDays=Object.fromEntries(Object.entries({moon:'915 1003 922 912 1001 919 908 927 916 1004 924 913 1002 920 910 928 917 1005 925 915 1004 922 911 930 919 907 926 916 1005 924 913 1002 921 909',
boat:'609 528 616 605 624 612 601 620 610 530 618 607 527 614 603 622 611 531 619 608 529 615 604 623 613 601 620 610 530 617 606 625 614 603',
qixi:'808 826 816 805 824 812 801 820 810 828 817 807 826 814 803 822 811 731 819 808 827 816 805 823 812 801 820 810 829 817 806 825 814 802',
ninth:'1008 1026 1016 1005 1024 1012 1001 1020 1009 1027 1017 1007 1026 1014 1003 1022 1011 1029 1018 1008 1027 1016 1005 1024 1013 1030 1020 1009 1028 1017 1007 1025 1014 1002',
clear:'405 404 404 405 405 404 404 405 405 404 404 405 405 404 404 404 405 404 404 404 405 404 404 404 405 404 404 404 405 404 404 404 405 404',
solstice:'1222 1221 1221 1222 1222 1221 1221 1222 1222 1221 1221 1222 1222 1221 1221 1222 1222 1221 1221 1222 1222 1221 1221 1222 1222 1221 1221 1221 1222 1221 1221 1221 1222 1221'}).map(([k,v])=>[k,v.split(' ')]));
const labas='115 104 122 111 101 120 108 127 116 105 123 112 102 121 110 1230 118 107 125 114 103 122 111 101 120 109 127 116 105 124 112 102 121 111'.split(' ');
// Which day it is, by the visitor's own date. A day of its own comes before the long ones it falls in: Chinese New Year's Eve and Day before everything but her birthday and the turn of the year,
// then the festivals that last a day, then Easter, the days round the Dragon Boat and Mid-Autumn Festivals, the rest of the New Year fortnight, and December.
// Australia's are Queensland's: the King's Birthday is the first Monday of October there. The Melbourne Cup is the first Tuesday of November.
const occasion=(d=new Date())=>{const y=d.getFullYear(),m=d.getMonth()+1,dd=d.getDate(),md=m*100+dd,i=y-2027,off=q=>q?Math.round((Date.UTC(y,m-1,dd)-Date.UTC(y,Math.floor(q/100)-1,q%100))/864e5):NaN,of=k=>off(+feastDays[k][i]),n=off(+newYears[i]),
  nth=(mo,wd)=>mo*100+1+(wd-new Date(y,mo-1,1).getDay()+7)%7,laba=+labas[i]<1200&&+labas[i]==md||+labas[i+1]>1200&&+labas[i+1]==md,
  a=y%19,b=Math.floor(y/100),c=y%100,h=(19*a+b-Math.floor(b/4)-Math.floor((b-Math.floor((b+8)/25)+1)/3)+15)%30,l=(32+2*(b%4)+2*Math.floor(c/4)-h-c%4)%7,k=Math.floor((a+11*h+22*l)/451),easter=off(Math.floor((h+l-7*k+114)/31)*100+(h+l-7*k+114)%31+1);
  return md==403?'birthday':md==325?'kody':md==409?'bow':md==1231||md==101?'newyear':n==-1||n==0?'spring':of('clear')==0?'clear':of('solstice')==0?'solstice':laba?'laba':of('boat')==0?'boat':of('qixi')==0?'qixi':of('moon')==0?'moon':of('ninth')==0?'ninth'
    :md==126?'ausday':md==425?'anzac':md==nth(11,2)?'cup':md==nth(10,1)?'king':md==1031?'boo':easter>=-2&&easter<=1?'easter':Math.abs(of('boat'))<=1?'boat':Math.abs(of('moon'))<=1?'moon':n==14?'lantern':n>0&&n<14?'spring':m==12?'xmas':''};
const wear={
kody:['with a birthday cake on her head','Cake for Kody?',...hat1('<path fill="#f7a9b8" d="M-13 0v-12C-13-15-10-16-7-16h14c3 0 6 1 6 4V0C5 2-5 2-13 0z"/><path fill="#fff6e6" d="M-13-12C-13-15-10-16-7-16h14c3 0 6 1 6 4v3c-2 3-4 3-6 0-2 3-5 3-7 0-2 3-5 3-7 0-2 3-4 3-6 0z"/><rect x="-1.500" y="-25" width="3" height="9" rx="1" fill="#a8d5ec"/><path fill="#f2c230" d="M0-32C3-29 3-26 0-25-3-26-3-29 0-32z"/>')],
bow:['with a bow on her head','Fancy?',...hat1('<path fill="#d9435f" d="M0-8C-5-16-14-17-16-10-17-3-13 1-8 0-5-1-2-4 0-8 2-4 5-1 8 0 13 1 17-3 16-10 14-17 5-16 0-8z"/><path fill="#a32238" d="M-9-11C-7-9-5-8-3-8-5-7-7-5-9-4zM9-11C7-9 5-8 3-8 5-7 7-5 9-4z"/><circle cy="-8" r="3.600" fill="#a32238"/>')],
clear:['in a willow wreath','Qingtuan?',...hat1('<path fill="none" stroke="#5a8f48" stroke-width="3" stroke-linecap="round" d="M-16 0C-6-5 6-5 16 0"/><ellipse cx="-14.0" cy="-2.0" rx="5" ry="2.200" fill="#6fae5a" transform="rotate(-55 -14.0 -2.0)"/><ellipse cx="-9.0" cy="-5.0" rx="5" ry="2.200" fill="#8cc474" transform="rotate(-30 -9.0 -5.0)"/><ellipse cx="-3.0" cy="-6.5" rx="5" ry="2.200" fill="#6fae5a" transform="rotate(-70 -3.0 -6.5)"/><ellipse cx="3.0" cy="-6.5" rx="5" ry="2.200" fill="#8cc474" transform="rotate(-110 3.0 -6.5)"/><ellipse cx="9.0" cy="-5.0" rx="5" ry="2.200" fill="#6fae5a" transform="rotate(-150 9.0 -5.0)"/><ellipse cx="14.0" cy="-2.0" rx="5" ry="2.200" fill="#8cc474" transform="rotate(-125 14.0 -2.0)"/><ellipse cx="-12.0" cy="2.0" rx="5" ry="2.200" fill="#8cc474" transform="rotate(40 -12.0 2.0)"/><ellipse cx="12.0" cy="2.0" rx="5" ry="2.200" fill="#6fae5a" transform="rotate(140 12.0 2.0)"/><ellipse cx="-6.0" cy="-1.0" rx="5" ry="2.200" fill="#6fae5a" transform="rotate(20 -6.0 -1.0)"/><ellipse cx="6.0" cy="-1.0" rx="5" ry="2.200" fill="#8cc474" transform="rotate(160 6.0 -1.0)"/>')],
boat:['with a zongzi on her head','Zongzi?',...hat1('<path fill="#6c9a4a" d="M0-27L16 0C6 3.500-6 3.500-16 0z"/><path fill="#4f7a37" d="M0-27L16 0C11 1.800 6 2.700 1 2.900z"/><path fill="none" stroke="#f3e6c8" stroke-width="2" stroke-linecap="round" d="M-10-10C-3-7.500 3-7.500 10-10M-4.500-19.500C-1.500-18.500 1.500-18.500 4.500-19.500M0-27C2-17 2-7 1 2.500"/>')],
qixi:['with a magpie on her head','Magpies?',...hat1('<path fill="#2f4f7a" d="M-7-11L-25-19-23-13-8-5z"/><ellipse cx="0" cy="-9" rx="10.500" ry="7.500" fill="#26201e"/><ellipse cx="3.500" cy="-5.500" rx="6" ry="3.800" fill="#fff"/><path fill="#2f4f7a" d="M-7-11C-2-14.500 4-13.500 6-9.500-1-8-5-8.500-7-11z"/><circle cx="9.500" cy="-15.500" r="5.500" fill="#26201e"/><path fill="#e3ab3a" d="M14-17l7 2-7 1.800z"/><circle cx="11" cy="-16.500" r="1.200" fill="#fff"/><path fill="none" stroke="#26201e" stroke-width="1.400" stroke-linecap="round" d="M-1-2v2.500M4-2v2.500"/>')],
ninth:['with a chrysanthemum on her head','Hill walk?',...hat1('<ellipse cx="0" cy="-23" rx="3.300" ry="8.500" fill="#f7d560" transform="rotate(0 0 -13)"/><ellipse cx="0" cy="-23" rx="3.300" ry="8.500" fill="#f2c230" transform="rotate(30 0 -13)"/><ellipse cx="0" cy="-23" rx="3.300" ry="8.500" fill="#f7d560" transform="rotate(60 0 -13)"/><ellipse cx="0" cy="-23" rx="3.300" ry="8.500" fill="#f2c230" transform="rotate(90 0 -13)"/><ellipse cx="0" cy="-23" rx="3.300" ry="8.500" fill="#f7d560" transform="rotate(120 0 -13)"/><ellipse cx="0" cy="-23" rx="3.300" ry="8.500" fill="#f2c230" transform="rotate(150 0 -13)"/><ellipse cx="0" cy="-23" rx="3.300" ry="8.500" fill="#f7d560" transform="rotate(180 0 -13)"/><ellipse cx="0" cy="-23" rx="3.300" ry="8.500" fill="#f2c230" transform="rotate(210 0 -13)"/><ellipse cx="0" cy="-23" rx="3.300" ry="8.500" fill="#f7d560" transform="rotate(240 0 -13)"/><ellipse cx="0" cy="-23" rx="3.300" ry="8.500" fill="#f2c230" transform="rotate(270 0 -13)"/><ellipse cx="0" cy="-23" rx="3.300" ry="8.500" fill="#f7d560" transform="rotate(300 0 -13)"/><ellipse cx="0" cy="-23" rx="3.300" ry="8.500" fill="#f2c230" transform="rotate(330 0 -13)"/><circle cy="-13" r="5.500" fill="#e3972a"/><path fill="#6fae5a" d="M-3 0C-9 1-13-2-14-6-9-7-5-5-3 0zM3 0C9 1 13-2 14-6 9-7 5-5 3 0z"/>')],
solstice:['with a dumpling on her head','Dumplings?',...hat1('<path fill="#fff6e6" stroke="#d8c7a0" stroke-width="1.300" stroke-linejoin="round" d="M-16 0C-15-11-7-17 0-17S15-11 16 0C6 3.500-6 3.500-16 0z"/><path fill="#fff6e6" stroke="#d8c7a0" stroke-width="1.300" stroke-linejoin="round" d="M-11-11C-9-18-6-15-5-18-3-21-1-17 0-20 1-17 3-21 5-18 6-15 9-18 11-11 4-14-4-14-11-11z"/><path fill="none" stroke="#d8c7a0" stroke-width="1.300" stroke-linecap="round" d="M-6-13l-1 4M0-14.500v4.500M6-13l1 4"/>')],
laba:['in a bowl for a hat','Congee?',...hat1('<path fill="#c22f45" d="M-15 0C-15-13-8-18 0-18S15-13 15 0z"/><path fill="#a32238" d="M-5.500-17.500h11l-1-4h-9z"/><path fill="none" stroke="#e3ab3a" stroke-width="3" stroke-linecap="round" d="M-16 0C-6 2 6 2 16 0"/><path fill="none" stroke="#e0596c" stroke-width="2" stroke-linecap="round" d="M-9-9C-7-12-4-14-1-14.500"/>')],
ausday:['in a cork hat','Snag?',...hat1('<path fill="#b58a56" d="M-11-2C-11-14-7-18 0-18S11-14 11-2z"/><path fill="#6b4a2a" d="M-11-7.500C-4-5.500 4-5.500 11-7.500L11-3.500C4-1.500-4-1.500-11-3.500z"/><path fill="none" stroke="#c9a06a" stroke-width="5.500" stroke-linecap="round" d="M-23-1C-9 3.500 9 3.500 23-1"/><path fill="none" stroke="#6b4a2a" stroke-width="1" d="M-20 1v7M-10 3.500v7M0 4.500v7M10 3.500v7M20 1v7"/><rect x="-22" y="8" width="4.400" height="5.500" rx="1.300" fill="#e0b98a" stroke="#a8763f" stroke-width=".800"/><rect x="-12" y="10.5" width="4.400" height="5.500" rx="1.300" fill="#e0b98a" stroke="#a8763f" stroke-width=".800"/><rect x="-2" y="11.5" width="4.400" height="5.500" rx="1.300" fill="#e0b98a" stroke="#a8763f" stroke-width=".800"/><rect x="8" y="10.5" width="4.400" height="5.500" rx="1.300" fill="#e0b98a" stroke="#a8763f" stroke-width=".800"/><rect x="18" y="8" width="4.400" height="5.500" rx="1.300" fill="#e0b98a" stroke="#a8763f" stroke-width=".800"/>')],
easter:['with an Easter egg on her head','Eggs?',...hat1('<path fill="#a8d5ec" d="M0-28C8-28 13-15 13-8 13-1 7 3 0 3S-13-1-13-8C-13-15-8-28 0-28z"/><path fill="none" stroke="#f28b9d" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round" d="M-12.500-9l4.200 4 4.200-4 4.100 4 4.100-4 4.200 4 4.200-4"/><circle cx="-5" cy="-17" r="2" fill="#fff0c4"/><circle cx="4" cy="-20" r="2" fill="#fff0c4"/><circle cx="6" cy="-13.500" r="1.600" fill="#fff0c4"/><path fill="#fff" opacity=".5" d="M-7-22C-5-25-3-26.500-1-27-4-24.500-5.500-22-6.500-19z"/>')],
anzac:['with a poppy on her head','Biscuit?',...hat1('<circle cx="-6" cy="-10" r="7" fill="#d9304a"/><circle cx="6" cy="-10" r="7" fill="#d9304a"/><circle cx="0" cy="-16" r="7" fill="#c22f45"/><circle cx="0" cy="-5" r="7" fill="#e0596c"/><circle cy="-10.500" r="4" fill="#26140c"/><circle cy="-10.500" r="1.500" fill="#4a3025"/><path fill="#6fae5a" d="M8-1C13-1 16-4 16-8 12-8 9-5 8-1z"/>')],
king:['in a crown','Corgis?',...hat1(crownHat)],
cup:['in a fascinator','Giddy-up?',...hat1('<path fill="none" stroke="#26140c" stroke-width="1.800" stroke-linecap="round" d="M3-6C1-18 6-27 14-32M5-6C7-17 13-22 21-23M2-6C-2-16-1-24 3-30"/><circle cx="14" cy="-32" r="2" fill="#d9435f"/><circle cx="21" cy="-23" r="2" fill="#d9435f"/><circle cx="3" cy="-30" r="2" fill="#d9435f"/><ellipse cx="1" cy="-3.500" rx="13" ry="5" transform="rotate(-10 1 -3.500)" fill="#d9435f"/><ellipse cx="1" cy="-4.500" rx="9" ry="3" transform="rotate(-10 1 -4.500)" fill="#e0596c"/><circle cx="-5" cy="-8" r="5" fill="#f9b4c0"/><circle cx="-5" cy="-8" r="2.200" fill="#f28b9d"/>')],
newyear:['in a top hat','Midnight?',`<g class="hat"><g transform="translate(4 -33) rotate(5)"><path fill="#2b1f1c" d="M-12-3L-13.500-33C-5-36 5-36 13.500-33L12-3z"/><path fill="#46342e" d="M-13.500-33C-5-36 5-36 13.500-33-5-30.500-5-30.500-13.500-33z"/><path fill="#e3ab3a" d="M-12.300-10C-4-8 4-8 12.300-10L12-3.500C4-1.500-4-1.500-12-3.500z"/><path fill="none" stroke="#2b1f1c" stroke-width="5" stroke-linecap="round" d="M-19-1.500C-7 1.500 7 1.500 19-1.500"/><path fill="none" stroke="#6b5347" stroke-width="1.400" stroke-linecap="round" d="M-8-28v14"/></g></g>`,
`<g class="hat"><g transform="translate(0 -35) scale(1.12)"><path fill="#2b1f1c" d="M-12-3L-13.500-33C-5-36 5-36 13.500-33L12-3z"/><path fill="#46342e" d="M-13.500-33C-5-36 5-36 13.500-33-5-30.500-5-30.500-13.500-33z"/><path fill="#e3ab3a" d="M-12.300-10C-4-8 4-8 12.300-10L12-3.500C4-1.500-4-1.500-12-3.500z"/><path fill="none" stroke="#2b1f1c" stroke-width="5" stroke-linecap="round" d="M-19-1.500C-7 1.500 7 1.500 19-1.500"/><path fill="none" stroke="#6b5347" stroke-width="1.400" stroke-linecap="round" d="M-8-28v14"/></g></g>`],
boo:['in a witch’s hat','Boo?',`<g class="hat"><g transform="translate(4 -33) rotate(5)"><path fill="#4b3a86" d="M-12-2C-10-20-4-36 5-50 9-52 13-50 15-46 11-46 8-44 7-40 10-28 12-14 13-2z"/><path fill="#3a2c6a" d="M7-40C10-28 12-14 13-2L7-1C8-14 8-28 7-40z"/><path fill="#f0913a" d="M-11.600-9C-4-6.500 5-6.500 12.600-9L13-2.500C5 0-5 0-12-2.500z"/><path fill="#ffd98f" d="M-2.500-8.500h6v6h-6z"/><path fill="none" stroke="#4b3a86" stroke-width="5.500" stroke-linecap="round" d="M-22-1C-8 3 8 3 22-1"/></g></g>`,
`<g class="hat"><g transform="translate(0 -35) scale(1.12)"><path fill="#4b3a86" d="M-12-2C-10-20-4-36 5-50 9-52 13-50 15-46 11-46 8-44 7-40 10-28 12-14 13-2z"/><path fill="#3a2c6a" d="M7-40C10-28 12-14 13-2L7-1C8-14 8-28 7-40z"/><path fill="#f0913a" d="M-11.600-9C-4-6.500 5-6.500 12.600-9L13-2.500C5 0-5 0-12-2.500z"/><path fill="#ffd98f" d="M-2.500-8.500h6v6h-6z"/><path fill="none" stroke="#4b3a86" stroke-width="5.500" stroke-linecap="round" d="M-22-1C-8 3 8 3 22-1"/></g></g>`],
moon:['in rabbit ears','Mooncake?',`<g class="hat"><g transform="translate(4 -33) rotate(5)"><path fill="#efe6dd" d="M3-2C-1-20 3-42 11-52 16-42 14-20 10-2z"/><path fill="#fff" d="M-8-2C-14-22-12-46-5-57 1-46 1-22-1-2z"/><path fill="#f9b4c0" d="M-6.500-10C-9.500-24-8.500-40-5-49-2.500-40-2.500-24-3.500-10z"/><path fill="none" stroke="#f28b9d" stroke-width="4" stroke-linecap="round" d="M-13-1C-4-4 6-4 15-1"/></g></g>`,
`<g class="hat"><g transform="translate(0 -35) scale(1.12)"><path fill="#fff" d="M-15 0C-22-20-21-42-14-53-8-42-7-20-8 0z"/><path fill="#f9b4c0" d="M-13.500-8C-17-22-16.500-36-14-45-11.500-36-11-22-11.500-8z"/><path fill="#fff" d="M15 0C22-20 21-42 14-53 8-42 7-20 8 0z"/><path fill="#f9b4c0" d="M13.500-8C17-22 16.500-36 14-45 11.500-36 11-22 11.500-8z"/><path fill="none" stroke="#f28b9d" stroke-width="4" stroke-linecap="round" d="M-17 1C-7-3 7-3 17 1"/></g></g>`],
xmas:['in a Santa hat','Ho ho?',`<g class="hat"><g transform="translate(-8 -6) rotate(-5 12 -27)"><path fill="#c22f45" d="M-11-27C-9-44 0-58 13-62 25-65 37-58 42-45 36-49 31-49 27-46 28-39 27-32 24-24z"/><path fill="#a32238" d="M27-46C22-43 17-42 12-43 17-38 21-31 22-24l3-1C28-32 28-39 27-46z"/><path fill="none" stroke="#e0596c" stroke-width="2" stroke-linecap="round" d="M-3-38C0-47 6-54 14-57"/><circle cx="43" cy="-41" r="6.500" fill="#fff"/><path fill="none" stroke="#e3d8cf" stroke-width="1.300" stroke-linecap="round" d="M40-37c2 2 5 2 7 0"/><path fill="none" stroke="#e3d8cf" stroke-width="10.500" stroke-linecap="round" d="M5-28.500C12-29 18-27.500 24-24"/><path fill="none" stroke="#fff" stroke-width="9.500" stroke-linecap="round" d="M5-29.300C12-29.800 18-28.300 24-24.800"/></g></g>`,
`<g class="hat"><path fill="#c22f45" d="M-17-32C-15-49-6-62 8-65 22-67 33-58 37-43 31-47 25-48 20-46 20-41 19-36 17-31z"/><path fill="#a32238" d="M20-46C15-46 10-46 5-48 10-43 13-37 14-31h3C19-36 20-41 20-46z"/><path fill="none" stroke="#e0596c" stroke-width="2" stroke-linecap="round" d="M-9-43C-6-51 0-57 8-59"/><circle cx="38" cy="-38" r="6.500" fill="#fff"/><path fill="none" stroke="#e3d8cf" stroke-width="1.300" stroke-linecap="round" d="M35-34c2 2 5 2 7 0"/><path fill="none" stroke="#e3d8cf" stroke-width="11.500" stroke-linecap="round" d="M-14-32C-5-36 5-36 14-32"/><path fill="none" stroke="#fff" stroke-width="10.500" stroke-linecap="round" d="M-14-33C-5-37 5-37 14-33"/></g>`],
birthday:['in a party hat','Cake?',`<g class="hat"><g transform="translate(-6 -6) rotate(-5 12 -27)"><path fill="#a8d5ec" d="M-7-27L17-73 25-23C15-31 4-32-7-27z"/><path fill="#f28b9d" d="M-1.300-38L3.900-48C10-50.500 16-49.500 21-47.500L22.800-36.500C15-40.500 7-41-1.300-38zM8.600-57L12.800-65C15-66 16.500-66 18.300-65L19.700-56C16-58 12-58.200 8.600-57z"/><path fill="#26140c" opacity=".1" d="M17-73L25-23C22-25.500 19-27.500 15-29z"/><path fill="none" stroke="#e3ab3a" stroke-width="4" stroke-linecap="round" d="M2-29.500C10-31.500 18-28.500 25-23"/><g fill="#fff0c4"><circle cx="17" cy="-73" r="5"/><circle cx="12" cy="-76" r="3.200"/><circle cx="22" cy="-76" r="3.200"/><circle cx="17" cy="-79" r="3.200"/><circle cx="12.500" cy="-70" r="3.200"/><circle cx="21.500" cy="-70" r="3.200"/></g></g></g>`,
`<g class="hat"><path fill="#a8d5ec" d="M-15-32L0-77 15-32C6-37-6-37-15-32z"/><path fill="#f28b9d" d="M-11.300-43L-7.700-54C-3-56.500 3-56.500 7.700-54L11.300-43C4-46.500-4-46.500-11.300-43zM-4.700-63L-2-71h4L4.700-63C2-64.500-2-64.500-4.700-63z"/><path fill="#26140c" opacity=".1" d="M0-77L15-32C12-34 9-35 5-35.500z"/><path fill="none" stroke="#e3ab3a" stroke-width="4" stroke-linecap="round" d="M-14-33C-6-37.500 6-37.500 14-33"/><g fill="#fff0c4"><circle cy="-77" r="5"/><circle cx="-5" cy="-80" r="3.200"/><circle cx="5" cy="-80" r="3.200"/><circle cy="-83" r="3.200"/><circle cx="-4.500" cy="-74" r="3.200"/><circle cx="4.500" cy="-74" r="3.200"/></g></g>`],
spring:['in a red scarf','Feast?',`<g class="scarf"><path fill="#a32238" d="M-16 37C-28 34-38 41-46 39-52 38-56 35-60 36l-3 11c5-1 8 3 15 3 10 0 20-6 31-1z"/><path fill="#d9304a" d="M-16 38C-26 40-30 48-38 52-43 54-47 53-51 55l2 11c5-2 9-1 15-4 9-4 12-11 21-12z"/><path fill="#d9304a" d="M-24 34C-12 41 20 44 37 38c3 4 3 9 2 13C20 57-12 55-26 48c-1-5 0-10 2-14z"/><path fill="none" stroke="#a32238" stroke-width="1.800" stroke-linecap="round" d="M4 49c10 1 20 1 28-1"/><g stroke="#ffd98f" stroke-width="2.200" stroke-linecap="round"><path d="M-56 37l-3 10M-46 55l2 10"/></g></g>`]};
// What she has on today, or nothing: {label, word, hat, front, scarf, lift}. lift is how far her speech bubble moves up to clear the hat.
// The lunar year turns on its own day, not on 1 January: on the eve she still wears last year's animal, and on the day itself the old one flies off and the new one lands, once, in the first seconds of the visit.
const animals=['Rat','Ox','Tiger','Rabbit','Dragon','Snake','Horse','Goat','Monkey','Rooster','Dog','Pig'];
function cnyOff(d=new Date()){const y=d.getFullYear(),q=+newYears[y-2027];return q?Math.round((Date.UTC(y,d.getMonth(),d.getDate())-Date.UTC(y,Math.floor(q/100)-1,q%100))/864e5):NaN}
var handAt=0;function handover(){handAt||=performance.now();const t=(performance.now()-handAt)/1000;return t<3.6?+t.toFixed(2):-1}
const outfit=(o=occasion())=>{const w=wear[o=='lantern'?'spring':o];if(!w)return null;if(w!=wear.spring)return{label:w[0],word:w[1],hat:w[2],front:w[3],scarf:'',lift:{xmas:-14,newyear:-14,birthday:-34}[o]??-38};
  const at=cnyOff(),i=(new Date().getFullYear()+8+(at<0?11:0))%12,z=zodiac[i],was=zodiac[(i+11)%12],ho=at==0&&!calm()?handover():-1,swap=(a,b)=>ho<0?b:`<g class="hat-old" style="--ho:${ho}s">${a}</g><g class="hat-new" style="--ho:${ho}s">${b}</g>`;return{label:`${w[0]} and ${z[0]}`,word:o=='lantern'?'Tangyuan?':at==0?`Year of the ${animals[i]}!`:w[1],hat:swap(was[1],z[1]),front:swap(was[2],z[2]),scarf:w[2],lift:-38}};
const pup=(o={})=>{const f=outfit();return profile({scarf:f?.scarf,hat:f?.hat,...o})};
// NASA looking straight at you. Hats go on in front of her ears.
const herFace=()=>`${both(`<g class="ear" style="transform-origin:-31.2px -18.6px">${pelt('#4f2d1e','M-14.4-28.2C-22.4-41-33.6-49.8-43.2-51.8-47.2-52.2-48.4-49-48.4-44.2-48.8-37-48-31.4-46-25.8L-48.8-24.2-44-20.2-45.2-17-40-13.8-33.6-6.6z',2.4)}<path fill="#94655a" d="M-23.2-31.4C-28.8-38.6-35.2-43.4-41.2-45.4-42-35.4-40-25.8-35.2-17.8-32.8-23.4-28.8-28.2-23.2-31.4z"/>${pelt('#6e422c','M-13.6-29C-18.4-30.6-22.4-30.2-24.8-28.2-25.6-25.8-28-24.2-30.8-22.6-31.6-19.4-32.8-17-35.2-13.8L-33.6-5-12-17z',1.6)}</g>`)}${pelt('#6e422c','M0-33.8C20-34.6 33.6-25.8 37.2-9 39.2 .6 42.4 7 47.6 11.8 45.2 14.2 42.8 15 40.4 15.4 42 19.8 43.2 23.4 43.6 27.4 38.8 27.8 35.2 27 32 25.8 31.2 30.2 29.2 33.8 26 36.6 21.6 34.6 18.4 32.2 16 29.4 8 31.8-8 31.8-16 29.4-18.4 32.2-21.6 34.6-26 36.6-29.2 33.8-31.2 30.2-32 25.8-35.2 27-38.8 27.8-43.6 27.4-43.2 23.4-42 19.8-40.4 15.4-42.8 15-45.2 14.2-47.6 11.8-42.4 7-39.2 .6-37.2-9-33.6-25.8-20-34.6 0-33.8z',2.4)}${both(`${pelt('#4f2d1e','M-36.4-6.6C-38.8 1.4-42.4 7-47.2 11.8-44.8 13.8-42.4 14.6-40 15-41.6 19.8-42.8 23.4-43.2 27-38.4 27.4-35.2 26.6-31.6 25.4-30.8 29.8-29.2 33.4-26 36.2-22.4 34.2-20 31.8-18 29-23.2 19-32 7.8-36.4-6.6z',2.4)}`)}${both(frontWisp)}<path fill="#fffdfa" d="M-10.4 19C-9.6 30.2-5.6 35 0 35 5.6 35 9.6 30.2 10.4 19z"/><path fill="#6b2a30" d="M-8 19.8C-7.2 28.6-4.4 31.8 0 31.8 4.4 31.8 7.2 28.6 8 19.8z"/><path class="tongue" fill="#ee8d9c" d="M-5.2 25.4C-3.2 23.4-1.2 23.8 0 24.6 1.2 23.8 3.2 23.4 5.2 25.4 4.8 29.8 2.8 31.8 0 31.8-2.8 31.8-4.8 29.8-5.2 25.4z"/><path fill="#fffdfa" d="M-6.8-34.8C-2.8-35.2 1.1-35.2 4.8-34.8 4.4-23.4 1.2-17 1.6-9 2-2.6 8.8-1.8 13.6 3 20.8 10.2 18.4 23.8 7.2 23.8 3.6 23.8 1.2 22.2 0 20.2-1.2 22.2-3.6 23.8-7.2 23.8-18.4 23.8-20.8 10.2-13.6 3-8.8-1.8-2-2.6-2-9-2-17-6-23.4-6.8-34.8z"/>${strand('#a4837b','M0 11.8L0 17.4C-1.6 22.2-8 22.6-10.8 18.6M0 17.4C1.6 22.2 8 22.6 10.8 18.6',1.4)}<path fill="#96625a" d="M-7.6 4.2C-7.2 .6-3.6 .2 0 .2 3.6 .2 7.2 .6 7.6 4.2 8 8.6 3.6 12.6 0 12.6-3.6 12.6-8 8.6-7.6 4.2z"/><ellipse cx="-1.2" cy="3" rx="3.6" ry="1.3" fill="#bd918a"/><g class="eyes"><path fill="#2b1810" d="M-23.2-5.8C-22-10.6-19.2-12.6-16-12.6-12.8-12.2-10.8-9.4-10-6.2-11.6-2.6-14-1.4-16.8-1.4-20-1.4-22-3.4-23.2-5.8z"/><circle cx="-16.6" cy="-7" r="4.3" fill="#a9682f"/><circle cx="-16.6" cy="-7.2" r="3" fill="#170d09"/><circle cx="-15.2" cy="-8.8" r="1.3" fill="#fff"/><path fill="#2b1810" d="M10.4-5.8C11.6-10.6 14.4-12.6 17.6-12.6 20.8-12.2 22.8-9.4 23.6-6.2 22-2.6 19.6-1.4 16.8-1.4 13.6-1.4 11.6-3.4 10.4-5.8z"/><circle cx="17" cy="-7" r="4.3" fill="#a9682f"/><circle cx="17" cy="-7.2" r="3" fill="#170d09"/><circle cx="18.4" cy="-8.8" r="1.3" fill="#fff"/></g>`,frontWisp=`<g class="wisp" style="transform-origin:-40px -15.4px"><path fill="#80503a" d="M-29.6-15.4C-38.4-21.8-48.8-19.4-54.4-7.4-51.2-10.6-48.8-11.8-46.8-11.8-48.8-8.6-49.6-5.8-49.6-1.8-45.6-9-38.4-12.2-29.6-15.4z"/><path fill="#b58767" d="M-34.4-16.6C-43.2-19.4-49.6-15.4-54.4-7.4-50.4-11.8-44-15-34.4-16.6zM-35.2-14.2C-43.2-13.4-47.2-9-49.6-1.8-46.4-7-42.4-11.4-35.2-14.2z"/>${strand('#b58767','M-39.2-20.6C-45.6-23-52-21-56.8-14.6',.7)}</g>`;
const headOn=()=>herFace()+(outfit()?.front||'');
const ahead=()=>`<g transform="translate(5 0)">${both(`${pelt('#fffdfa','M-31.2 23C-38.4 30.2-41.6 39-42.4 51.8L0 51.8 0 23z',2.4)}${strand('#e9dfd6','M-24 39.8C-25.2 42.2-25.6 44.6-25.6 47',1.6)}`)}</g>${outfit()?.scarf||''}<g transform="translate(5 0)">${headOn()}</g>`;
// And not looking at you: the same head as in the wind, turned round, nose up, eyes and mouth shut.
const away=()=>{const f=outfit(),turn=q=>`<g transform="translate(14 0) scale(-1 1)">${q}</g>`;return turn(farEar+chest)+(f?.scarf||'')+turn(`<g transform="rotate(-13 0 24)">${headWith(shutMouth,eyeShut,f?.hat)}</g>`)};
const sidesOf={a:'A-Sides',b:'B-Sides'};
const sideCover=k=>`<svg viewBox="0 0 400 400" role="img" aria-label="${sidesOf[k]} cover, ${k=='a'?'two lines of writing':'a few strokes of writing'} and a full stop">${ground(sideInk[k])}${sideArt[k]}<g font-family="Allo,sans-serif" fill="#26140c"><text x="28" y="372" font-size="21" font-weight="700">${sidesOf[k]}</text><text x="372" y="371" text-anchor="end" font-size="14" font-weight="600" opacity=".7">KD–${k.toUpperCase()}</text></g></svg>`;
const sideDisc=k=>lacArt(labelArt(k),200,200,200);
// The two on one sleeve, inside a button that turns it over (turnSides, below)
const twoSides=k=>`<span class="lp flips" data-shows="${k}"><span class="disc">${sideDisc(k)}</span><span class="turnover"><span><span class="sleeve">${sideCover(k)}</span><span class="back"></span></span></span></span>`;
// Between midnight and five she is asleep at the window: the same head, eyes and mouth shut, resting on her paws. A tap only makes her turn over.
// The weather on the road is the weather where Kody is: the site's own server asks for it (worker/src/index.js, `weather`) and says rain, snow or neither.
// In the rain the sky dulls, it comes down past the car, and NASA has a small umbrella over her at the window. In snow it snows, whatever the season.
let weather='',much='',weatherAt=0;
try{const[w,m,t]=JSON.parse(localStorage.getItem('kody-records-sky'));if(Date.now()-t<36e5){weather=w;much=m}}catch{}// the last answer, so the sky doesn't change colour as the page opens
const weatherGo=()=>{if(!web||Date.now()-weatherAt<6e5)return;weatherAt=Date.now();fetch('/api/weather').then(r=>r.ok?r.json():null).then(j=>{const w=['cloud','overcast','fog','rain','storm','snow'].includes(j?.sky)?j.sky:'',m=w&&['light','heavy'].includes(j?.much)?j.much:'';if(j?.sky)try{localStorage.setItem('kody-records-sky',JSON.stringify([w,m,Date.now()]))}catch{}if(w!=weather||m!=much){weather=w;much=m;lights();sky()}}).catch(()=>{})};
const rainy=()=>weather=='rain'||weather=='storm',brolly=()=>rainy()?`<g class="brolly" transform="translate(${outfit()?-30:0} ${outfit()?-10:0})"><path fill="none" stroke="#3f2316" stroke-width="4" stroke-linecap="round" d="M12-20V-118"/><path fill="#f28b9d" d="M-46-76C-46-104-22-120 12-120s58 16 58 44c-8-7-17-7-23 0-7-8-17-8-23 0-6-8-16-8-23 0-7-7-17-7-24 0-7-7-15-7-23 0z"/><path fill="#d9435f" d="M-11-76C-10-98-2-112 12-120c14 8 22 22 23 44-7-8-17-8-23 0-6-8-16-8-23 0z" opacity=".55"/><circle cx="12" cy="-121" r="4" fill="#3f2316"/></g>`:'';
const rainFall=(n,o)=>rainy()?`<g class="rain" stroke-width="3" stroke-linecap="round" opacity="${o}">${Array.from({length:n=Math.round(n*(much=='light'?.45:much=='heavy'?1.7:1))},(_,i)=>`<path style="--x:${Math.round(20+i*(700/n)+(i*37)%23)}px;--d:${-((i*53)%100)/100}s;--t:${(.62+(i*29)%30/100).toFixed(2)}s" d="M0 0l-8 26"/>`).join('')}</g>`:'';
// Cloud: a few white clouds cross the sky. Overcast: more of them, grey, under a dull sky. Fog lies over the whole road. A storm is rain with lightning.
const cloudsUp=()=>{const n=weather=='cloud'&&much=='light'?1:{cloud:3,overcast:5,storm:5,rain:4,snow:2}[weather];return n?`<g class="clouds">${[[28,1.1,-22,70],[104,.8,-58,96],[62,1.25,-4,84],[140,.7,-88,110],[14,.9,-44,90]].slice(0,n).map(([y,z,d,t])=>`<g style="--y:${y}px;--d:${d}s;--t:${t}s"><path transform="scale(${z})" d="M26 52a22 22 0 0 1-3-44 34 34 0 0 1 63-10 27 27 0 0 1 43 17 19 19 0 0 1-2 37z"/></g>`).join('')}</g>`:''};
const murk=front=>weather=='fog'?`<g class="murk" fill="none" stroke="#fff" stroke-width="26" stroke-linecap="round">${front?'<path opacity=".6" d="M40 338h150M250 338h330"/><path opacity=".45" d="M330 300h270"/>':'<path opacity=".6" d="M70 70h210M340 70h70"/><path opacity=".55" d="M250 122h330"/><path opacity=".6" d="M30 176h180M490 176h90"/><path opacity=".5" d="M20 236h90M560 236h50"/>'}</g>`:'';
const bolt=()=>weather=='storm'?'<path class="flash" fill="#ffe08a" d="M92 92h50l-22 42h30l-68 86 20-60H72z"/>':'';
const dozy=()=>new Date(Date.now()+288e5).getUTCHours()<5,garb=()=>occasion()+(dozy()?' asleep':'')+(weather?' '+weather+much:'');
const asleepHead=()=>pup({mouth:shutMouth,eye:eyeShut});
const heads=()=>`<g class="po side-on">${brolly()}${pup()}</g><g class="po doze">${brolly()}${asleepHead()}</g><g class="po front"><g class="dog">${ahead()}</g></g><g class="po snub"><g class="dog">${away()}</g></g>`;
const dressed=()=>outfit()?', '+outfit().label:'';
// Kody in profile at the wheel, after the avatar: fluffy dark brown hair, big black glasses, pill eye, blush, grey T-shirt; singing.
const kody=`<path fill="#6f6460" d="M-40 110c-2-30 4-48 26-54h26c18 5 26 24 28 54z"/><path fill="#f2ab88" d="M-15 28h26l1 27c-7 8-20 8-28 0z"/><path fill="#e39a78" d="M-8 42c5 5 12 7 19 7v7c-8 0-15-6-19-14z"/><path fill="none" stroke="#4b413f" stroke-width="5" stroke-linecap="round" d="M-17 56c7 9 21 9 29 0"/>
<g class="driver"><path fill="#ffd2ae" d="M-12-12h49c3 8 3 14 2 20 3 3 6 6 5 9-1 2-4 3-5 4 1 3 1 5 0 7 1 3 0 6-3 7-2 9-13 14-26 14C-6 49-16 39-16 25z"/>
<path fill="#7a2f3d" d="M38 29c-6-1-11 1-12 5 2 6 9 6 11 1z"/><path fill="#ee7f94" d="M29 36c2-2 5-2 7 0-2 3-5 3-7 0z"/>
<path fill="#2b1f1c" d="M44-2C51-20 45-40 28-48c2-4 5-6 9-7-8-3-15-1-20 2C6-61-14-60-27-51c-4-2-9-2-13 0 3 2 4 4 4 7C-47-36-53-22-52-7c-3 2-6 3-9 3 3 4 6 6 10 7 1 11 5 20 12 27 0-3 0-5 1-7 3 7 8 11 14 13-1-5 0-10 2-14C-25 15-22 6-14 5c5 0 7 4 8 9C0 10 4 3 5-5c3 5 6 8 10 10 3-4 5-9 5-14 3 4 7 7 11 9 2-4 3-8 2-12 4 3 8 6 11 10z"/>
<path fill="#46342e" d="M-42-28C-30-48-8-55 13-49-3-46-20-36-29-14c-6-4-11-9-13-14zM20-43c13 5 20 16 21 29-6-10-12-20-21-29zM-46-4c2 9 5 17 10 24 0-8 1-15 4-21-6 1-10 0-14-3z"/><path fill="#6b5347" d="M-25-41c10-6 20-8 31-6-12 4-20 12-24 21-4-4-7-9-7-15z"/><path fill="none" stroke="#46342e" stroke-width="2" stroke-linecap="round" d="M-8-34C0-27 4-19 5-9M9-37c6 6 10 13 11 23"/>
<path fill="#ffc3a0" d="M-22 17c0-7 4-10 9-10s8 4 7 10-5 10-9 10-7-4-7-10z"/><path fill="none" stroke="#e39a78" stroke-width="2.200" stroke-linecap="round" d="M-17 15c4-3 7-1 6 4"/><ellipse cx="13" cy="30" rx="7.500" ry="4.200" fill="#ffab98"/>
<rect x="15" y="-1" width="22" height="22" rx="7" fill="#fff" fill-opacity=".25" stroke="#17110f" stroke-width="2.800"/><path fill="none" stroke="#17110f" stroke-width="2.800" stroke-linecap="round" d="M15 8-10 11"/><rect x="25" y="3.500" width="6" height="13" rx="3" fill="#2b1f1c"/></g>`;
// Kody's signature, measured from the one written by hand: where the pen was at even moments, one stroke from the K to the tail of the y, and how thick the ink is there.
// Only what the pen has been over is drawn, so nothing shows ahead of it where the line crosses itself. It is written once, the first time it is seen.
const strokes='2474 422 36 2489 394 38 2491 357 46 2473 317 61 2430 296 79 2375 316 85 2319 355 83 2256 404 78 2184 465 72 2100 538 64 2008 625 57 1909 722 52 1808 826 49 1706 931 47 1606 1036 46 1505 1142 45 1405 1249 44 1306 1356 43 1208 1465 42 1111 1574 40 1016 1685 37 922 1797 35 831 1911 34 741 2026 33 654 2143 32 570 2262 31 488 2383 30 409 2506 30 334 2630 30 267 2753 32 213 2873 36 177 2988 42 159 3094 53 160 3192 73 210 3267 96 298 3297 100 395 3290 89 495 3252 74 600 3194 61 713 3124 50 829 3043 44 944 2955 40 1056 2862 39 1165 2765 38 1272 2665 37 1376 2563 36 1477 2457 34 1574 2350 33 1666 2242 32 1747 2136 32 1816 2036 32 1864 1938 34 1886 1842 41 1869 1751 56 1792 1701 65 1695 1684 65 1590 1684 64 1474 1702 62 1352 1740 57 1227 1794 51 1100 1859 46 978 1932 44 866 2012 49 771 2096 57 695 2180 65 638 2264 72 624 2356 85 671 2434 104 754 2480 114 855 2499 111 970 2503 100 1096 2491 85 1232 2467 69 1371 2436 58 1513 2400 52 1653 2363 47 1793 2325 45 1930 2288 48 2061 2256 51 2184 2238 58 2297 2240 65 2399 2263 69 2484 2307 69 2536 2382 71 2557 2469 81 2592 2550 96 2663 2600 101 2754 2589 92 2842 2547 84 2927 2485 76 3006 2409 69 3079 2326 62 3136 2239 58 3173 2147 62 3174 2055 68 3123 1978 73 3044 1928 77 2950 1902 81 2850 1892 83 2748 1892 82 2650 1910 88 2563 1948 113 2485 2000 142 2511 2049 135 2611 2056 98 2724 2047 86 2848 2022 82 2981 1988 75 3119 1950 66 3260 1914 57 3401 1879 50 3540 1845 47 3672 1811 49 3792 1783 54 3899 1764 60 3999 1767 63 4044 1838 52 4010 1929 45 3947 2016 42 3876 2107 40 3812 2208 40 3750 2304 43 3694 2390 52 3678 2482 77 3731 2545 92 3818 2506 79 3900 2442 67 3985 2361 57 4075 2264 46 4167 2157 39 4258 2044 34 4347 1928 32 4435 1811 31 4522 1694 31 4607 1575 31 4691 1456 31 4775 1336 32 4859 1216 37 4942 1096 42 5024 976 47 5105 854 52 5183 731 58 5257 606 63 5326 480 68 5392 359 72 5459 243 75 5455 256 75 5388 372 72 5319 492 67 5247 616 62 5176 743 58 5107 872 53 5040 1001 48 4977 1133 43 4919 1267 38 4868 1402 34 4823 1536 35 4788 1665 37 4764 1784 42 4761 1895 53 4787 1994 73 4843 2076 94 4924 2132 103 5022 2163 101 5132 2171 91 5250 2158 80 5376 2128 73 5507 2082 68 5638 2023 66 5767 1956 62 5894 1885 57 6020 1813 51 6144 1744 46 6262 1681 45 6368 1626 50 6466 1583 60 6560 1572 76 6631 1620 77 6639 1706 69 6614 1791 66 6581 1876 69 6562 1966 78 6574 2058 101 6639 2130 119 6738 2167 119 6852 2192 112 6978 2216 101 7108 2244 90 7234 2281 82 7349 2334 77 7448 2405 74 7531 2496 70 7598 2601 63 7652 2719 55 7691 2848 48 7716 2986 42 7727 3129 39 7727 3274 38 7718 3420 37 7703 3565 37 7683 3710 37 7657 3854 37 7625 3996 36 7588 4137 36 7544 4277 36 7494 4414 38 7437 4548 39 7370 4676 42 7294 4795 45 7210 4901 48 7122 4990 51 7031 5059 54 6932 5102 58 6829 5112 67 6729 5094 76 6636 5049 82 6552 4980 82 6479 4892 81 6417 4788 80 6368 4670 78 6333 4541 73 6314 4405 63 6311 4263 53 6323 4119 44 6351 3977 36 6393 3837 32 6448 3702 30 6515 3572 29 6593 3448 29 6679 3331 28 6772 3218 29 6872 3111 29 6976 3009 29 7084 2911 30 7196 2817 30 7311 2726 31 7426 2639 32 7541 2557 32 7655 2479 32 7767 2407 32 7877 2339 32 7984 2275 31 8090 2216 30 8192 2161 28 8291 2110 26 8386 2063 24 8478 2019 21 8564 1980 18 8643 1944 15 8714 1914 13'.split(' ').map(Number);
const ink=(()=>{const q=[];for(let i=0;i<strokes.length;i+=3)q.push([strokes[i]/10,strokes[i+1]/10,strokes[i+2]/20+2.5]);
  const between=(a,b,c,d)=>(9*(b+c)-a-d)/16,l=q.flatMap((b,i)=>{const c=q[i+1],a=q[i-1]||b,d=q[i+2]||c;return c?[b,b.map((_,k)=>between(a[k],b[k],c[k],d[k]))]:[b]}),n=x=>+x.toFixed(1);
  const dot=([x,y,r])=>{r=n(r);return`M${n(x-r)} ${n(y)}a${r} ${r} 0 1 0 ${n(2*r)} 0a${r} ${r} 0 1 0 ${n(-2*r)} 0z`};
  const to=(a,b)=>{const x=b[0]-a[0],y=b[1]-a[1],h=Math.hypot(x,y);if(!h)return'';const at=(p,k)=>n(p[0]-y/h*p[2]*k)+' '+n(p[1]+x/h*p[2]*k);return`M${at(a,1)}L${at(b,1)} ${at(b,-1)} ${at(a,-1)}z`};
  const bits=l.slice(1).map((b,i)=>dot(l[i])+to(l[i],b));
  return f=>{if(!f)return'';const x=Math.min(f,1)*bits.length,i=Math.min(Math.floor(x),bits.length-1),a=l[i],b=a.map((v,k)=>v+(l[i+1][k]-v)*(x-i));return bits.slice(0,i).join('')+dot(a)+to(a,b)+dot(b)}})();
let wrote=0,writing=false;
// The sleeve of the opening, with the whole portrait on it, a little smaller than the sleeve so the corner is free for the signature. Below the picture the shirt is drawn on.
const portrait=`<svg class="face" viewBox="0 0 552 552" role="img" aria-label="Cartoon portrait of Kody: messy dark brown hair, black glasses and a grey T-shirt">${$('kody').parentNode.firstElementChild.innerHTML}</svg><img class="me-p" alt="" src="${face}">`;
const autograph=(id='sig',d='')=>`<svg class="sig" id="${id}" viewBox="0 0 886 528" role="img" aria-label="Signed, Kody"><path${d?` d="${d}"`:' id="ink"'} fill="#fff"/></svg>`;
// The credits have the same cover and the same record as Kody on the front page, with the signature already on it.
const signedCover=()=>`<span class="mine-too">${portrait}${autograph('sig-c',ink(1))}</span>`;
const sign=()=>{if(calm())wrote=1;$('ink')?.setAttribute('d',ink(wrote))};
const pen=new IntersectionObserver(l=>{if(writing||wrote||!$('intro').hidden||!l.some(x=>x.isIntersecting))return;writing=true;pen.disconnect();let was=0;
  const step=t=>{wrote=Math.min(1,wrote+(was?Math.min(50,t-was):0)/3400);was=t;sign();if(wrote<1)requestAnimationFrame(step);else writing=false};setTimeout(()=>requestAnimationFrame(step),250)},{threshold:.4});
// The sky follows the visitor's own clock.
// The moon over the car is tonight's own: how far it is through its 29.53 days, counted from the new moon of 6 January 2000. Lit on the right while it grows, as in the north.
// A new moon is still drawn as a thin one, so there is something to see and to tap.
const lunar=()=>((Date.now()/864e5-10962.76)/29.530588853%1+1)%1,fullMoon=()=>Math.cos(2*Math.PI*lunar())<-.97;
const moonlit=()=>{const p=lunar(),c=Math.min(.8,Math.cos(2*Math.PI*p)),x=320,y=186,R=158,grow=p<.5,rx=(R*Math.abs(c)).toFixed(1);
  return `<path class="orb" d="M${x} ${y-R}A${R} ${R} 0 0 ${grow?1:0} ${x} ${y+R}A${rx} ${R} 0 0 ${(c>0)==grow?0:1} ${x} ${y-R}z" clip-path="url(#o-top)"/><clipPath id="o-top"><path d="M0 0h640v328H0z"/></clipPath>`}; // cut off behind the car, which it would show under
// The hour is the sun's over Chengdu, where Kody lives: a red sky from a little before sunrise or sunset to a little after, and only when the sky is clear enough to have one.
const phase=()=>hourOver(Date.now(),!!weather&&weather!='cloud');
// Night pressing: the whole site goes dark when the visitor's device does. The button turns it off or on, and that is remembered until it is pressed back to what the device uses. The sky keeps to the clock.
const root=document.documentElement,choice={key:'kody-records-lights',v:'',get(){try{return localStorage.getItem(this.key)||''}catch{return this.v}},set(v){this.v=v;try{v?localStorage.setItem(this.key,v):localStorage.removeItem(this.key)}catch{}}};
const system=matchMedia('(prefers-color-scheme: dark)'),isNight=()=>choice.get()?choice.get()=='1':system.matches;
function lights(){root.dataset.sun=phase();const on=isNight(),m=document.querySelector('meta[data-night]');root.classList.toggle('night',on);if(m){m.dataset.day??=m.content;m.content=on?m.dataset.night:m.dataset.day}skyWas='';skyTop();
  document.querySelectorAll('[data-lights]').forEach(b=>{b.setAttribute('aria-pressed',on);b.lastChild.textContent='Night pressing: '+(on?'on':'off');b.setAttribute('aria-label','Night pressing')})}
function flick(){const on=!root.classList.contains('night');choice.set(on==system.matches?'':on?'1':'0');document.startViewTransition&&!calm()?document.startViewTransition(lights).finished.finally(()=>{topAgain();setTimeout(topAgain,350)}):lights()}
const stars=[[60,60,3],[112,150,2.4],[44,236,2.6],[520,46,2.6],[596,120,3],[556,214,2.2],[150,34,2],[470,92,2]];
// The car (drawn after Kody’s own), its lights and NASA’s speech bubble: on the front page and on the tour poster.
const car=beam=>`${beam?`<path class="nite" fill="#fff3d0" opacity=".4" d="${beam}"/>`:''}<g class="car"><path fill="#3a3336" d="M102 368C160 306 218 268 290 265h32c56 2 88 40 126 103z"/><path fill="var(--pane,#fff1e6)" d="M182 368v-44c30-28 62-44 108-46v90zM304 368v-90h16c42 1 70 34 110 90z"/>
<g transform="translate(350 321) scale(.68)">${kody}</g><path fill="none" stroke="#26140c" stroke-width="5" stroke-linecap="round" d="M391 338l14 27"/><path fill="none" stroke="#ffd2ae" stroke-width="9" stroke-linecap="round" d="M372 366l20-18"/>
<path fill="var(--body,#2c2c31)" fill-rule="evenodd" d="M34 478C22 450 18 410 24 378c1-8 2-14 0-22 22-2 44-6 62-14C138 318 200 258 290 253h34c60 2 96 46 142 103 62 0 116 6 142 24 8 8 13 30 13 62l-4 30c-1 5-4 8-9 8H44c-5 0-8 1-10-2zM108 364h332C400 308 368 272 320 271h-30C222 273 166 304 108 364z"/><path fill="var(--body,#2c2c31)" d="M290 268h14v100h-14z"/>
<path fill="none" stroke="#d5d8de" stroke-width="3.500" stroke-linejoin="round" d="M108 365C166 304 222 272 290 270h30c48 1 82 38 121 95z"/>
<path fill="var(--sill,#1a1a1d)" d="M25 446h596l-4 26c-1 5-4 8-9 8H44c-5 0-8-2-10-6-4-9-7-18-9-28z"/>
<path fill="none" stroke="var(--seam,#5c5d65)" stroke-width="3.500" stroke-linecap="round" d="M62 384C220 376 420 376 566 388M297 384v56M318 396h24M204 396h24"/>
<path fill="#e0483a" d="M23 374h13a5 5 0 0 1 5 5v46a5 5 0 0 1-5 5H21c-2-20-1-38 2-56z"/><path fill="#fff6dd" d="M578 382h32c4 5 6 10 8 17h-30v40a5 5 0 0 1-10 0z"/>
<g class="pet" id="pet" role="button" tabindex="0" aria-label="Say hi to NASA, the brown border collie${dressed()}${dozy()?', fast asleep':''}"><g transform="translate(226 319) rotate(-3) scale(.92)"><g class="tilt">${heads()}</g></g></g><g class="paws" fill="#fff"><path d="M204 362c0-9 24-9 25 0v8c0 8-25 8-25 0zM236 362c0-9 24-9 25 0v8c0 8-25 8-25 0z"/></g></g>
${[138,510].map(x=>`<circle cx="${x}" cy="468" r="52" fill="var(--sill,#1a1a1d)"/><circle cx="${x}" cy="468" r="46" fill="#0e0e10"/><g class="wheel" style="transform-origin:${x}px 468px"><circle cx="${x}" cy="468" r="33" fill="none" stroke="#e3e5e9" stroke-width="4"/>${[0,72,144,216,288].map(a=>`<path fill="none" stroke="#e3e5e9" stroke-width="5" stroke-linecap="round" d="M${x} 468L${x-8} 437M${x} 468L${x+8} 437" transform="rotate(${a} ${x} 468)"/>`).join('')}<circle cx="${x}" cy="468" r="7" fill="#e3e5e9"/></g>`).join('')}`;
// The bubble moves up to make room for a hat.
const woof=()=>`<g transform="translate(0 ${outfit()?.lift||0})"><g class="say" id="say"><path fill="#fff" d="M74 172h112a22 22 0 0 1 22 22v18a22 22 0 0 1-22 22h-4l14 28-40-28H74a22 22 0 0 1-22-22v-18a22 22 0 0 1 22-22z"/><text x="130" y="213" text-anchor="middle" ${T} font-size="26" fill="#26140c">Woof!</text></g></g>`;
// Petals in spring and leaves in autumn, by the visitor's own calendar, as in the north. Snow only falls when it snows where Kody is.
const falling=()=>{const m=Math.floor((new Date().getMonth()+1)%12/3);return weather=='snow'?['#fff',1,much=='heavy'?18:much=='light'?7:12]:weather&&weather!='cloud'?null:m==1?['#a99be0',0,5]:m==3?['#dd8a45',0,5]:null};
const drift=()=>{const d=falling();return d?`<g class="drift" fill="${d[0]}">${[[40,60,0,9],[430,230,-9.1,10.500],[176,120,-6.4,8.500],[600,150,-8.3,9],[306,40,-7.7,12],[118,210,-3.1,11],[486,90,-2.2,8],[250,300,-1.2,10],[660,20,-0.600,10],[368,180,-4.3,9.500],[540,250,-5.6,11.500],[720,280,-10.200,12],[80,-60,-5,10],[210,-90,-2.6,11],[340,-40,-9,9.500],[450,-80,-6.1,12],[570,-50,-3.5,10],[690,-90,-7.2,9]].slice(0,d[2]).map(([x,y,t,z],i)=>`<g style="--x:${x}px;--y:${y}px;--d:${t}s;--t:${z}s">${d[1]?`<circle r="${5+i%3}"/>`:`<ellipse rx="${7+i%2}" ry="4" transform="rotate(${i*47})"/>`}</g>`).join('')}</g>`:''};
// The front page's own sleeve: one plain ground, one circle, the car on its line. The ground goes with the hour, the circle is the sun or the moon as it stands, and the weather is the weather where Kody is.
const drive=()=>{const now=phase(),n=now=='night',wx={cloud:'under a few clouds',overcast:'under a grey sky',fog:'through the fog',rain:'through the rain',storm:'through a thunderstorm',snow:'through the snow'}[weather]||(n?'under the moon':now=='dusk'?'at sunset':now=='dawn'?'at sunrise':'in the sun');
return`<figure class="road moving" id="road" data-phase="${now}" data-wear="${garb()}"${weather?` data-w="${weather}"`:''}><svg viewBox="0 0 640 388" role="group" aria-label="A black car driving ${wx}, with Kody in glasses at the wheel and NASA the brown border collie leaning out of the back window">${n?(weather&&weather!='cloud'?'':`<g class="orb">${stars.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`)+moonlit():'<circle class="orb" cx="320" cy="186" r="158" clip-path="url(#o-top)"/><clipPath id="o-top"><path d="M0 0h640v328H0z"/></clipPath>'}<circle data-sky cx="320" cy="186" r="158" fill="none" pointer-events="all"/>${murk()}${bolt()}${cloudsUp()}
<path class="lane" d="M70 366h500"/>
<g transform="translate(86 -12) scale(.735)">${car(n||weather=='fog'||weather=='storm'?'M606 386L820 340V470L590 436z':'')}${dozy()?`<g class="zs" fill="currentColor" ${T}>${[[262,238,20,0],[282,212,26,-1.2],[306,182,32,-2.4]].map(([x,y,z,d])=>`<text x="${x}" y="${y}" font-size="${z}" style="--d:${d}s">z</text>`).join('')}</g>`:''}</g>
<g transform="translate(150 -52) scale(.86)" fill="currentColor"><path class="note" style="--d:0s" d="M452 196v-54l46-12v54a14 11 0 1 1-8-10v-26l-30 8v44a14 11 0 1 1-8-4z"/></g>${drift()}${rainFall(20,.9)}${murk(true)}<g transform="translate(44 -68) scale(.95)">${woof()}</g></svg><span class="sr" role="status" id="said"></span><div class="ctl"><a class="rb" href="#music-wall"><svg viewBox="0 0 22 20" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M1.500 1.500h10.500v10.500H1.500zM16 1.500h4.500V6H16zM16 10h4.500v8.500H16zM1.500 16H12v2.500H1.500z"/></g></svg>The Listening Room</a></div></figure>`};
// The newest A-Side or B-Side. What is in the albums stays there (Kody's choice). Private ones and ones still without English never count, so Kody sees what visitors see.
// With neither, the band only keeps NASA's button.
// An A-Side keeps the place for a week after it was added, whatever B-Sides come after it: it is the longer read, and there are fewer of them.
const newestSide=()=>{const by=(a,b)=>(b.at||0)-(a.at||0),a=got.posts.filter(p=>!muted(p)).sort(by)[0];return a&&Date.now()-(+a.at||0)<7*864e5?a:[...got.posts,...got.pub].filter(p=>!muted(p)).sort(by)[0]};
function fresh(){
  const seen=p=>!muted(p),l=[...got.posts.filter(seen).map(p=>({at:p.at,href:'post-'+p.id,kind:'A-Side',name:p.title,date:p.date,pic:()=>sleeveOf(p)})),
    ...got.pub.filter(seen).map(p=>({at:p.at,href:'day-'+p.id,kind:'B-Side',name:p.title||cut(bare(p),110)||day(p.date),date:p.date,pic:()=>sleeveOf(p)}))].sort((a,b)=>(b.at||0)-(a.at||0)),lead=newestSide()?.id,x=l.find(q=>q.href=='post-'+lead||q.href=='day-'+lead)||l[0],
    acts='<div class="acts"><button class="btn" data-pick>NASA picks</button></div>';
  return x?`<section class="latest" aria-label="Latest pressing"><div class="wrap on"><a href="#${esc(x.href)}">${x.pic()}<div><h2>Latest pressing</h2><strong>${esc(x.name)}</strong><span>${x.at?x.kind:`${x.kind}, ${day(x.date)}`}</span>${x.at?`<span data-pressed="${+x.at}">${pressed(+x.at)}</span>`:''}</div></a>${acts}</div></section>`:state!='ok'?'':edit?`<section class="latest"><div class="wrap on"><div><h2>Latest pressing</h2><p>Your next A-Side or B-Side shows up here. Until then, visitors only see ${got.records.length?'NASA’s button':'the rest of the page'}.</p></div>${got.records.length?acts:''}</div></section>`:got.records.length?`<section class="latest bare" aria-label="NASA picks"><div class="wrap">${acts}</div></section>`:''}
// Places on the map: a record can carry {name,lat,lng}, chosen by Kody. The map runs from 84° north to 57° south.
const onMap=(lat,lng)=>[(lng+180)/3.6,(84-lat)/360*1200/4.7];
const placeOf=x=>{const p=x?.place,a=+p?.lat,b=+p?.lng;return p&&isFinite(a)&&isFinite(b)?{name:String(p.name||''),lat:a,lng:b}:null};
// Each city has one button, however many records were made there, and tapping it brings them up in a row. The city with the most records comes first, and of those with as many the one with the newest record. Cities too close together on the map share a pin, which counts them and narrows the buttons down to its own.
let atlas={town:'',pin:''}; // the city that is open, and the shared pin that is on
// Records outside Cloud Nine only say the city (loc). Its spot is the one another record has, or this list, or else the city list, and then only if a single city has that name: nothing is guessed.
const spotsBy={chongqing:[29.56,106.55]};
let looked=new Map(),seeking=false; // cities looked up in the list; null for a name that several share, or none
function locSpots(){const m=new Map(Object.entries(spotsBy).map(([k,[lat,lng]])=>[k,{lat,lng}]));for(const x of got.records){const p=placeOf(x);if(p?.name)m.set(flat(p.name.trim()),{lat:p.lat,lng:p.lng})}return new Map([...looked,...m])}
async function findSpots(l){if(seeking)return;seeking=true;const all=await loadCities();seeking=false;if(!all.length)return;for(const n of l){const f=all.filter(c=>c.at(-1)==n);looked.set(n,f.length==1?{lat:f[0][2],lng:f[0][3]}:null)}if(where()=='on-location')render()}
function townsOf(all,at=placeOf){const l=[];for(const x of all){const p=at(x);if(!p)continue;const n=p.name.trim(),t=l.find(t=>t.name.toLowerCase()==n.toLowerCase()&&Math.hypot(t.lat-p.lat,t.lng-p.lng)<2);t?t.l.push(x):l.push({...p,name:n,key:`${n} ${p.lat} ${p.lng}`,l:[x]})}return l.sort((a,b)=>b.l.length-a.l.length)}
function world(a,all){
  const l=townsOf(all),w=Math.min(1240,innerWidth*.9),pins=[];
  if(!l.length&&!edit)return'';
  for(const t of l){const[x,y]=onMap(t.lat,t.lng),near=pins.find(k=>Math.hypot(k.x-x,(k.y-y)*.47)*w/100<28);near?near.l.push(t):pins.push({x,y,l:[t]})}
  return`<section class="world"><div class="wrap"><h2>On the map</h2>${l.length?'':'<p style="margin-bottom:14px">Choose a place when you make or edit a record, and it gets a pin here.</p>'}<div class="map"><i class="lands" role="img" aria-label="World map"></i>${pinsOf(pins,l)}</div>${townsUnder(pins,l)}</div></section>`}
const pinOn=pins=>pins.find(k=>k.l[1]&&k.l[0].key==atlas.pin),townOn=l=>l.find(t=>t.key==atlas.town),opens=(t,open)=>`data-town="${esc(t.key)}" aria-expanded="${t==open}"`;
const pinsOf=(pins,l)=>{const pin=pinOn(pins),open=townOn(l);return pins.map(k=>{const at=`style="left:${k.x}%;top:${k.y}%"`,t=k.l[0];return k.l[1]?`<button class="pin many${k.l.includes(open)?' on':''}" ${at} data-pin="${esc(t.key)}" aria-pressed="${k.l[0]==pin?.l[0]}" aria-label="${k.l.length} places around ${esc(t.name)}"><i>${k.l.length}</i></button>`:`<button class="pin" ${at} ${opens(t,open)} title="${esc(t.name)}" aria-label="${esc(t.name)}, ${plural(t.l.length,'record')}"><i></i></button>`}).join('')};
// Under a map are the countries, the one with the most records first, and under the one that is tapped its places. A country with one place opens that place at once, and with a single country there are only its places.
// Which country a spot lies in: the boxes cover the ones the records are from so far, well inside their borders. Anything else asks the list of cities for the nearest, once.
const landBoxes=[['AU',-44,-11,112,154.5],['NZ',-48,-34,166,179],['JP',31,41.5,130.9,146],['JP',41.5,45.5,139.5,146],['SG',1.2,1.47,103.6,104.05],['CN',23.4,41.5,99,119.5],['CN',21.6,23.4,108.5,117.5],['CN',25.5,40,119.5,122.5]],landsAsked=new Map();
function landCode(t){const k=`${t.lat} ${t.lng}`,b=landBoxes.find(b=>t.lat>=b[1]&&t.lat<=b[2]&&t.lng>=b[3]&&t.lng<=b[4]);if(b)return b[0];if(!landsAsked.has(k)){landsAsked.set(k,'');loadCities().then(l=>{let d=1e9,c='';for(const x of l){const q=Math.hypot(x[2]-t.lat,(x[3]-t.lng)*Math.cos(t.lat*Math.PI/180));if(q<d){d=q;c=x[1]}}if(c){landsAsked.set(k,c=='HK'||c=='MO'?'CN':c);render()}})}return landsAsked.get(k)}
const landName=c=>{try{return c?new Intl.DisplayNames('en',{type:'region'}).of(c):'Elsewhere'}catch{return c||'Elsewhere'}};
const landsIn=l=>{const m=new Map();for(const t of l){const c=landCode(t);m.has(c)||m.set(c,[]);m.get(c).push(t)}return[...m].map(([c,l])=>({c,l,n:l.reduce((n,t)=>n+t.l.length,0)})).sort((a,b)=>b.n-a.n)};
let townsHere=[];const townsUnder=(pins,l,four)=>{townsHere=l;const open=townOn(l),lands=landsIn(pinOn(pins)?.l||l),on=lands.length>1?lands.find(q=>q.l[1]&&q.c===atlas.land):lands[0],say=(name,n)=>`aria-label="${esc(name)}, ${plural(n,'record')}"><b>${esc(name)}</b><span>${n}</span></button></li>`;return`${l.length?`<div class="towns">${lands.length>1?`<ul class="locs" aria-label="Countries">${lands.map(q=>`<li><button ${q.l[1]?`data-land="${q.c}" aria-expanded="${q==on}"`:opens(q.l[0],open)} ${say(landName(q.c),q.n)}`).join('')}</ul>`:''}${on?`<ul class="locs in${on.l.length>10&&!atlas.rest?' few':''}" aria-label="Places">${on.l.map(t=>`<li><button ${opens(t,open)} ${say(t.name,t.l.length)}`).join('')}${on.l.length>10&&!atlas.rest?`<li class="rest"><button data-rest>${on.l.length-8} more</button></li>`:''}</ul>`:''}</div><div class="there">${open?`<h3>${esc(open.name)}</h3>`+rowOf(esc(open.name),open.l.map(recTile),'',{side:'in-',four:four&&open.l.length>2}):''}</div>`:''}<p class="src">Map: Natural Earth. Place names: <a href="https://www.geonames.org" target="_blank" rel="noopener">GeoNames</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</p>`};
// On Location: every record that says where it was made. It opens drawn in to where the records are, so it grows as they spread, and can be dragged and zoomed, out to the whole world. A small pin at the foot of the page leads here (Kody's choice: nowhere else).
// A scene is a view: the middle of what shows and how wide that is, on the 1000 by 470 of the map. atlas.at is the one that was chosen by hand, and is kept with the page for Back.
let sites=[],scene=null;const nearest=12,mapW=()=>Math.min(1240,innerWidth*.9),mapAr=()=>mapW()<700?.95:.42,widest=()=>Math.max(1000,470/mapAr()),spotOn=t=>[(t.lng+180)/.36,(84-t.lat)/.3];
const reined=v=>{const w=Math.max(nearest,Math.min(widest(),v.w)),in1=(c,size,all)=>size>=all?all/2:Math.max(size/2,Math.min(all-size/2,c));return{w,x:in1(v.x,w,1000),y:in1(v.y,w*mapAr(),470)}};
const framing=(l,least=24)=>{const[a,b]=[0,1].map(i=>{const q=l.map(t=>spotOn(t)[i]),lo=Math.min(...q),hi=Math.max(...q);return{mid:(lo+hi)/2,span:hi-lo}});
  // If the buttons, at the top right, would lie on one of them, everything goes below the buttons.
  const W=mapW(),H=W*mapAr(),v=reined({x:a.mid,y:b.mid,w:Math.max(least,a.span*1.35,b.span*1.35/mapAr())}),under=v=>{const k=W/v.w;return l.some(t=>{const[x,y]=spotOn(t);return(x-v.x)*k+W/2>W-170&&(y-v.y)*k+H/2<78})};if(!under(v))return v;
  const w=Math.max(least,a.span*1.35,b.span*1.25*W/(H-66)),moved=by=>reined({x:a.mid,y:b.mid-by*w/W,w});let by=33;while(by<H*.3&&under(moved(by)))by+=12;return moved(by)};
const boxOn=v=>{const h=v.w*mapAr();return[v.x-v.w/2,v.y-h/2,v.w,h].map(n=>n.toFixed(3)).join(' ')},isWhole=v=>v.w>widest()-1;
const pinsAt=v=>{const W=mapW(),H=W*mapAr(),k=W/v.w,pins=[];for(const t of sites){const[a,b]=spotOn(t),x=(a-v.x)*k+W/2,y=(b-v.y)*k+H/2,near=pins.find(p=>Math.hypot(p.x-x,p.y-y)<28);near?near.l.push(t):pins.push({x,y,l:[t]})}return pins};
function pinned(v){const W=mapW(),H=W*mapAr(),pins=pinsAt(v).filter(p=>p.x>-20&&p.x<W+20&&p.y>-20&&p.y<H+20);
  // A name goes beside its pin, on whichever side it is clear of the others and of the buttons, and is left out where there is no room. The row under the map has them all.
  const taken=[[W-146,0,W,58],...pins.map(p=>[p.x-14,p.y-14,p.x+14,p.y+14])],names=pins.filter(p=>!p.l[1]).map(p=>{const w=p.l[0].name.length*7.6+4,c=[['17px',17,0],['calc(-100% - 17px)',-17-w,0],['-50%',-w/2,24],['-50%',-w/2,-24]].map(([dx,a,b])=>({dx,b,box:[p.x+a,p.y+b-7,p.x+a+w,p.y+b+7]})).find(({box:b})=>b[0]>4&&b[1]>4&&b[2]<W-4&&b[3]<H-4&&!taken.some(q=>b[0]<q[2]&&b[2]>q[0]&&b[1]<q[3]&&b[3]>q[1]));if(!c)return'';taken.push(c.box);return`<span aria-hidden="true" style="--dx:${c.dx};left:${(p.x/W*100).toFixed(2)}%;top:calc(${(p.y/H*100).toFixed(2)}% + ${c.b}px)">${esc(p.l[0].name)}</span>`}).join('');
  return names+pinsOf(pins.map(p=>({...p,x:p.x/W*100,y:p.y/H*100})),sites)}
const zooms=v=>[['in','Zoom in',v.w<=nearest,'<path d="M10 3v14M3 10h14"/>'],['out','Zoom out',isWhole(v),'<path d="M3 10h14"/>'],['all',isWhole(v)?'Back to the records':'See the whole world',false,isWhole(v)?'<path d="M10 18.500c-3-4-6-6.500-6-10.500a6 6 0 0 1 12 0c0 4-3 6.500-6 10.500zM10 7.900v.2"/>':'<path d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM2 10h16M10 2c-5 5-5 11 0 16 5-5 5-11 0-16z"/>']].map(([k,t,off,d])=>`<button data-zoom="${k}" aria-label="${t}" title="${t}"${off?' disabled':''}><svg viewBox="0 0 20 20" aria-hidden="true">${d}</svg></button>`).join('');
const riverWide=v=>Math.min(1.6,.3+mapW()/v.w*.15).toFixed(2);
function area(){
  const spots=locSpots(),at=x=>{const p=placeOf(x);if(p)return p;const n=String(x.loc||'').trim(),q=n&&spots.get(flat(n));return q?{name:n,...q}:null},
    lost=[...new Set(got.records.filter(x=>!placeOf(x)&&x.loc).map(x=>flat(String(x.loc).trim())))].filter(n=>n&&!spots.has(n));if(lost.length)findSpots(lost);
  sites=townsOf([...got.records].sort(byDate),at);const n=sites.reduce((n,t)=>n+t.l.length,0),head=`<h1>On Location</h1><p>${n?`${plural(n,'record')}, ${plural(sites.length,'place')}.`:note()||'No record says where it was made yet.'}</p>`;
  if(!n)return`<section class="world area"><div class="wrap">${head}</div></section>`;
  const v=scene=atlas.at?reined(atlas.at):framing(sites);
  return`<section class="world area"><div class="wrap">${head}<div class="map${isWhole(v)?' whole':''}" style="--ar:${(1/mapAr()).toFixed(4)};--r:${riverWide(v)}px"><svg class="terrain" viewBox="${boxOn(v)}" preserveAspectRatio="none" aria-hidden="true"></svg><div class="pins">${pinned(v)}</div><div class="zoom" role="group" aria-label="Zoom">${zooms(v)}</div></div>${townsUnder(pinsAt(v),sites,true)}</div></section>`}
// The land and the rivers are two files, fetched the first time the map is opened.
let lands='';const chart=()=>{const c=main.querySelector('.terrain');if(!c)return;if(lands){c.innerHTML=lands;return}
  const get=u=>fetch((web?'/':'')+u).then(r=>r.ok?r.text():Promise.reject()).then(t=>t.match(/<path[^>]+>/)[0]);Promise.all([get('land.svg').catch(()=>get('world.svg')),get('rivers.svg').catch(()=>'')]).then(l=>{lands=l.join('');chart()}).catch(()=>{})};
// Moving the map changes only the map. Once it rests, the page as it now is counts as drawn, so the next render leaves it alone.
let zooming=0,resting=0;
function showView(v){const m=main.querySelector('.area .map');if(!m)return false;scene=atlas.at=reined(v);const z=m.querySelector('.zoom'),was=z.contains(document.activeElement)&&document.activeElement.dataset.zoom;
  m.classList.toggle('whole',isWhole(scene));m.style.setProperty('--r',riverWide(scene)+'px');m.querySelector('.terrain').setAttribute('viewBox',boxOn(scene));
  if(m.matches('.held')&&!m.querySelector('.were')){const p=m.querySelector('.pins');p.className='were';p.insertAdjacentHTML('afterend','<div class="pins"></div>')} // a phone may lose a finger when what it came down on goes away, so that stays, unseen, until the finger lifts
  m.querySelector('.pins').innerHTML=pinned(scene);
  const html=zooms(scene);if(z.dataset.now!=html){z.dataset.now=html;z.innerHTML=html;if(was)(z.querySelector(`[data-zoom=${was}]:enabled`)||z.querySelector('button:enabled')).focus({preventScroll:true})}return true}
const mapRests=()=>{if(where()=='on-location')drawn=links(area())};
function glideTo(to){cancelAnimationFrame(zooming);const a=scene,b=reined(to),q=Math.log(b.w/a.w),t0=performance.now();if(calm()){showView(b);mapRests();return}
  const step=now=>{const t=Math.min(1,Math.max(0,(now-t0)/420)),e=t<.5?4*t*t*t:1-Math.pow(2-2*t,3)/2,w=a.w*Math.exp(q*e),u=Math.abs(q)<.01?e:(w-a.w)/(b.w-a.w);
    if(!showView(t<1?{w,x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u}:b))return;if(t<1)zooming=requestAnimationFrame(step);else mapRests()};zooming=requestAnimationFrame(step)}
// The spot of the map that was under (x0, y0) comes to lie under (x1, y1), with the map f times as wide as before.
function movedBy(f,x0,y0,x1=x0,y1=y0){const b=main.querySelector('.area .map').getBoundingClientRect(),w=Math.max(nearest,Math.min(widest(),scene.w*f)),k=scene.w/b.width,j=w/b.width,mx=b.left+b.width/2,my=b.top+b.height/2;return{w,x:scene.x+(x0-mx)*k-(x1-mx)*j,y:scene.y+(y0-my)*k-(y1-my)*j}}
const zoomTo=k=>glideTo(k=='all'?isWhole(scene)?framing(sites):{...scene,w:widest()}:{...scene,w:scene.w*(k=='in'?.45:2.2)});
{const hands=new Map;let panned=false,tap={t:0},due=0,pinch=1;const mapOf=e=>e.target.closest?.('.area .map');
const mean=()=>{const l=[...hands.values()],x=l.reduce((n,h)=>n+h.x,0)/l.length,y=l.reduce((n,h)=>n+h.y,0)/l.length;return{x,y,d:l[1]?Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y):0}};
const grab=m=>{panned=true;m.classList.add('held');for(const id of hands.keys())try{m.setPointerCapture(id)}catch{}};
const paint=()=>{due||=requestAnimationFrame(()=>{due=0;if(scene)showView(scene)})},soon=()=>{clearTimeout(resting);resting=setTimeout(mapRests,200)};
main.addEventListener('pointerdown',e=>{if(e.isPrimary){hands.clear();panned=false}const m=mapOf(e);if(!m||e.button||e.target.closest('.zoom')||!hands.size&&byEdge(e)||hands.size>1)return;cancelAnimationFrame(zooming);hands.set(e.pointerId,{x:e.clientX,y:e.clientY});if(hands.size>1)grab(m)});
main.addEventListener('pointermove',e=>{const h=hands.get(e.pointerId),m=h&&main.querySelector('.area .map');if(!m)return;
  if(!panned){if(Math.hypot(e.clientX-h.x,e.clientY-h.y)<7)return;grab(m);h.x=e.clientX;h.y=e.clientY;return}
  const a=mean();h.x=e.clientX;h.y=e.clientY;const b=mean();scene=reined(movedBy(a.d&&b.d?a.d/b.d:1,a.x,a.y,b.x,b.y));paint()});
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{const h=hands.get(e.pointerId);if(!h)return;hands.delete(e.pointerId);if(hands.size)return;main.querySelector('.held')?.classList.remove('held');main.querySelector('.were')?.remove();
  if(panned)return soon();if(t=='pointercancel'||e.target.closest?.('button'))return;
  const again=e.timeStamp-tap.t<320&&Math.hypot(tap.x-e.clientX,tap.y-e.clientY)<30;tap=again?{t:0}:{t:e.timeStamp,x:e.clientX,y:e.clientY};if(again)glideTo(movedBy(.45,e.clientX,e.clientY))});
main.addEventListener('click',e=>{if(panned&&e.detail&&mapOf(e)){e.stopPropagation();e.preventDefault()}},true); // the end of a drag is not a tap on the pin under it
main.addEventListener('touchmove',e=>{if(e.touches.length>1&&mapOf(e)&&e.cancelable)e.preventDefault()},{passive:false});
// A trackpad pinches with ctrl and the wheel, and in Safari with events of its own. The plain wheel goes on scrolling the page.
const zoomAt=(f,e)=>{cancelAnimationFrame(zooming);scene=reined(movedBy(f,e.clientX,e.clientY));paint();soon()};
main.addEventListener('wheel',e=>{if(!(e.ctrlKey||e.metaKey)||!mapOf(e))return;e.preventDefault();zoomAt(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.01),e)},{passive:false});
for(const t of['gesturestart','gesturechange'])main.addEventListener(t,e=>{if(!mapOf(e))return;e.preventDefault();if(t=='gesturestart'){pinch=1;return}if(!hands.size)zoomAt(pinch/e.scale,e);pinch=e.scale},{passive:false})}
// Opens a city or shuts it again, or does the same with a shared pin, and leaves the rest of the page as it is.
// On Location a shared pin draws the map in until its cities come apart, and a city that is out of sight comes into it.
function roam(b){const{town,pin,land}=b.dataset,onPin=b.classList.contains('pin'),t=document.createElement('template'),far=where()=='on-location';
  if(far&&pin!==undefined){const k=pinsAt(scene).find(k=>k.l[0].key==pin),v=k&&framing(k.l,nearest);if(v&&v.w<scene.w*.8){glideTo(v);return}}
  if(land!==undefined){atlas.land=atlas.land===land?null:land;atlas.town='';atlas.rest=false}else if(town!==undefined){atlas.town=atlas.town==town?'':town;if(onPin)atlas.pin='';if(atlas.town&&atlas.land!=null){const l=townsHere,t=l.find(t=>t.key==town),c=t&&landCode(t);if(t&&c!==atlas.land){atlas.land=l.some(x=>x!=t&&landCode(x)===c)?c:null;atlas.rest=false}}}else{atlas.pin=atlas.pin==pin?'':pin;atlas.town='';rolled['town-x']=0}
  const html=links(far?area():pages.album(albums.find(a=>a.id==where())));t.innerHTML=html;const at=k=>[main.querySelector(k),t.content.querySelector(k)],[now,then]=at('.map'),[row,next]=at('.towns'),[old,there]=at('.there');
  [...now.querySelectorAll('.pin')].forEach((x,i)=>{const y=then.querySelectorAll('.pin')[i];if(y)for(const k of['class','aria-pressed','aria-expanded'])if(y.hasAttribute(k))x.setAttribute(k,y.getAttribute(k))});
  const l=row.querySelectorAll('button[data-town]'),m=next.querySelectorAll('button[data-town]');
  if(l.length==m.length&&[...l].every((x,i)=>x.dataset.town==m[i].dataset.town))l.forEach((x,i)=>x.setAttribute('aria-expanded',m[i].getAttribute('aria-expanded')));else{const held=row.contains(document.activeElement)&&document.activeElement.dataset.town;row.replaceWith(next);if(held)[...next.querySelectorAll('[data-town]')].find(x=>x.dataset.town==held)?.focus({preventScroll:true})}
  old.replaceWith(there);drawn=html;rollBack();discsGo();
  if(land!==undefined){main.querySelector(`[data-land="${land}"]`)?.focus({preventScroll:true});if(far)glideTo(framing(atlas.land==null?sites:sites.filter(t=>landCode(t)===land)))}
  if(!atlas.town)return;
  if(far){const q=sites.find(t=>t.key==atlas.town),[x,y]=spotOn(q),h=scene.w*mapAr();if(Math.abs(x-scene.x)>scene.w*.46||Math.abs(y-scene.y)>h*.46)glideTo({...scene,x,y})}
  const r=there.getBoundingClientRect(),low=r.bottom+(innerWidth<761?110:20)-innerHeight,room=r.top-90,by=room<0?room:low>0?Math.min(low,room):0;if(by)scrollBy({top:by,behavior:calm()?'instant':'smooth'})}
// The inner sleeve. Kody can edit it in the page; it is kept in tracklists/credits.
const credits0={rows:[['Executive producer','NASA'],['Vocals','Kody Lu, uninvited'],['Words and photographs','Kody Lu'],['Head of disagreements','NASA']],end:'All treats reserved for NASA.'};
const credits=()=>{const x=got.lists.find(l=>l.id=='credits');return Array.isArray(x?.rows)?{rows:x.rows.map(q=>[String(q?.role??''),String(q?.name??'')]),end:String(x.end||'')}:credits0};
const bio0=`Part linguist, part driver’s-seat pop star. Studied applied linguistics at UQ, learned everything else from Lady Gaga, Stefanie Sun and a border collie named NASA.\n\nKody Records is a small collection of days worth playing again.`;
const bio=()=>String(got.lists.find(l=>l.id=='bio')?.txt||'').trim()||bio0;

/* ---------- one record: its back, sharing it, and what comes next ---------- */
// The back of a sleeve: the date, where (a place on the map, or loc), who came along (with) and one line. Only what Kody filled in is printed. Without a line, a record repeats the text that is under it.
const bars=id=>{let x=0,o='';for(let i=0;x<96;i++){const w=1+pickOf(id+i,3);if(i%2==0)o+=`<path d="M${x} 0h${w}v30h-${w}z"/>`;x+=w+(i%2?.6:0)}return`<svg viewBox="0 0 98 30" preserveAspectRatio="none" aria-hidden="true">${o}</svg>`};
const backRows=x=>[['Recorded',day(x.date)],['Where',placeOf(x)?.name||x.loc],['With',x.with],['Length',got.posts.includes(x)&&runs(x)]].filter(q=>q[1]).map(q=>q.map(String));
const turning='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" d="M4 11a8 8 0 0 1 14-4.500L20 9M20 3.500V9h-5.500M20 13a8 8 0 0 1-14 4.500L4 15M4 20.500V15h5.500"/></svg>';
// What a page opens with: front lies on the sleeve, rec is the record that comes out of it, and peep waits behind the sleeve. It is written with the record out (slid); render puts it in first when the page has just been opened.
const gate=({front,rec,back,stuck='',peep=''})=>`<div class="lp gate slid${picked?.h==where()?' pickd':''}"><button class="turnover" data-turn aria-label="Turn it over"><i class="al-rec"><span class="al-disc">${rec}</span>${peep}</i><span><span class="sleeve">${front}<span class="cue">${turning}</span></span>${back}</span></button><p class="sr" role="status"></p>${stuck}${sticker()}</div>`;
const faceOf=(x,img)=>({front:framed(x,img),rec:img?pdisc(img,false):drawnDisc(x)});
const jacket=(x,img,cat,n,line,stuck)=>{const t=String(x.line||line||x.title||day(x.date));return gate({...faceOf(x,img),stuck,back:`<span class="back"><span><em${t.length>44?' class="long"':''}>${esc(t)}</em>${backRows(x).map(([a,b])=>`<i><span>${a}</span><span>${esc(b)}</span></i>`).join('')}<small><span>Kody Records<br>${esc(cat)}${n?', '+plural(n,'photo'):''}</span>${bars(x.id)}</small></span></span>`})};
// The back of an album is a list of what is on it, like the backs in The Listening Room. The list is set when it is turned over, to fit (songList).
let listed=[];
const listBack=(name,by,rows,l,no)=>{listed=l;return`<span class="back sheet"><span><em>${esc(name)}</em>${by?`<span class="by">${esc(by)}</span>`:''}<span class="al-rows">${rows.filter(Boolean).map(t=>`<span>${esc(t)}</span>`).join('')}</span><span class="trk"></span><small><span>Kody Records<br>${no}</span>${bars(no)}</small></span></span>`};
const yearsOf=l=>{const y=l.map(x=>(x.date||'').slice(0,4)).filter(Boolean).sort();return!y.length?'':y[0]==y.at(-1)?y[0]:`${y[0]}–${y.at(-1)}`};
// Claude writes the English of what is in Chinese (README.md), and looks seven times a day.
const foreign=p=>!p.priv&&!p.en&&han(p.body),waits=p=>edit&&!p.priv&&(!!p.wait||foreign(p)); // waits: a B-Side that visitors can't see yet, since it isn't in English or its photo hasn't been looked at
const waitNote=p=>`<p class="notyet" role="status">Saved, but only you can see it so far. Claude ${[p.wait&&'checks the photo',foreign(p)&&'puts it into English'].filter(Boolean).join(' and ')}, usually within 6 hours, and then it’s out.</p>`;
// Records, A-Sides, tour stops and captions are typed in Chinese or English, and visitors read them in English. `eng` holds the English piece by piece (README.md). The studio shows them as typed.
const pieces=x=>[...new Map([['title',x.title],...String(x.body??'').split(/\s*\[photo \d+\]\s*|\n\s*\n/).map(t=>['text',t.trim()]),['line',x.line],['place',x.loc],['place',x.place?.name],['with',x.with],...[x,...(Array.isArray(x.photos)?x.photos:[])].flatMap(q=>[['cap',q?.cap],['alt',q?.alt]])].filter(([,t])=>typeof t=='string'&&han(t)).map(([what,zh])=>[zh,{what,zh}])).values()];
const inEng=(x,zh)=>(x.eng||[]).find(e=>e[0]==zh)?.[1]||'',untold=x=>pieces(x).filter(q=>!inEng(x,q.zh));
const parts=x=>[x,...(got.records.includes(x)?photosOf(x):[])],muted=x=>edit&&untold(x).some(q=>['title','text'].includes(q.what)); // muted: visitors can't see it yet
const engNote=x=>{if(!edit||x.loose)return'';const all=parts(x),wait=all.some(q=>untold(q).length);return wait?`<p class="notyet">${muted(x)?`Saved, but only you can see it so far. Claude puts it into English, usually within 6 hours, and then it’s out.`:`Some of it isn’t in English yet, so visitors don’t see that part. Claude does it, usually within 6 hours.`}</p>`:all.some(q=>pieces(q).length)?'<p class="notyet">Visitors read this in English.</p>':''};
const engButtons=x=>{if(!edit||x.loose)return'';const all=parts(x);return all.some(q=>pieces(q).length)?`<button class="btn line" data-reword="${esc(x.id)}">${all.some(q=>untold(q).length)?'Write the English myself':'Edit the English'}</button>`:''};
const lineOf=p=>p.title||cut(bare(p),90)||day(p.date);
// Everything, for NASA to pick from: the four albums, then A-Sides, then B-Sides.
const playlist=()=>[...albums.flatMap(a=>recordsOf(a.id).sort(byDate).map(x=>({h:'rec-'+x.id,g:a.name,t:x.title}))),...got.posts.map(p=>({h:'post-'+p.id,g:'A-Sides',t:p.title})),...diary().map(p=>({h:'day-'+p.id,g:'B-Sides',t:lineOf(p)}))];
const spotIn=(l,h)=>{const[,k,id]=h.match(/^(rec|post|day|note)-(.+)$/)||[];return k?l.findIndex(q=>q.h.startsWith(k+'-')&&is({id:q.h.slice(k.length+1)},id)):-1};
// What lies on either side of an opened one. The records run through the four albums, one after the other. A-Sides and B-Sides each have a run of their own, by when they were put up, the newest first, and never lead into an album or into each other (Kody's choice).
const isSide=h=>/^(post|day)-/.test(h);
const sideRun=()=>{const at=new Map([...got.posts.map(p=>['post-'+p.id,p.at]),...diary().map(p=>['day-'+p.id,p.at])]);const kind=where().split('-')[0];return playlist().filter(q=>isSide(q.h)&&q.h.startsWith(kind+'-')).sort((a,b)=>(at.get(b.h)||0)-(at.get(a.h)||0))}; // since 1 January 2027 an A-Side only has A-Sides beside it and a B-Side only B-Sides (Kody's choice)
const letterRun=()=>[...got.letters].sort((a,b)=>(+b.at||0)-(+a.at||0)).map(x=>({h:'note-'+x.id,g:'Fan Mail',t:x.name||'A secret admirer'})); // the letters that are up, newest first
const beside=()=>where().startsWith('note-')?letterRun():spotIn(crateRun(),where())>=0?crateRun():isSide(where())?sideRun():playlist().filter(q=>!isSide(q.h));
function neighbour(n){const l=beside(),i=spotIn(l,where());return i<0?null:l[i+n]}
const nth=()=>{const l=beside(),q=l[spotIn(l,where())],own=!q?[]:l==run||isSide(q.h)?l:l.filter(z=>z.g==q.g);return own.length>1?`${own.indexOf(q)+1} of ${own.length}`:''};
const along=bareTop=>{const l=beside(),i=spotIn(l,where()),q=l[i],a=l[i-1],z=l[i+1];if(!q||l.length<2)return'';
  const to=(x,d)=>`<a href="#${esc(x.h)}"${d>0?' class="fwd"':''}><span>${d<0?arrow(-1):''}${x.g==q.g?(d<0?'Previous':'Next'):`<i class="sr">${d<0?'Previous':'Next'}, in</i>${esc(x.g)}`}${d>0?arrow(1):''}</span><strong class="zh">${esc(x.t)}</strong></a>`;
  return`<nav class="along${bareTop?' bare':''}" aria-label="More records"><div class="wrap">${a?to(a,-1):''}${nth()?`<p${[a,z].some(x=>x&&x.g!=q.g&&x.g.length>9)?' class="far"':''}>${nth()}</p>`:''}${z?to(z,1):q.h.startsWith('note-')?'':`<button class="fwd" data-pick><span>That was the last one</span><strong>Let NASA pick</strong></button>`}</div></nav>`};
// The foot of an A-Side. It turns over to the B-Side with the same number, going round again when there are fewer of those.
const otherSide=p=>{const l=[...got.pub].sort((a,b)=>noOf(a)-noOf(b)),q=l[(noOf(p)-1)%l.length];return q?'day-'+q.id:'b-sides'};
const endOfA=p=>`<button class="fin" data-over="${esc(otherSide(p))}">${twoSides('a')}<span><strong>End of Side A.</strong><u>Flip it over.</u></span></button>`;
// The turntable an A-Side is read on. The numbers are the arm's angles: at the rim, how far it swings to the label, and at rest (in the styles).
const armOf=(len,k)=>{const d=`M${-14*k} 0H${len-9*k}`,tip=`<path d="M${len-13*k} ${-4.500*k}h${15*k}v${9*k}h${-15*k}z"/>`;
  return`<g class="arm"><g class="drop" opacity=".28"><path fill="none" stroke="#26140c" stroke-width="${4.500*k}" stroke-linecap="round" d="${d}"/>${tip}</g><path fill="none" stroke="#26140c" stroke-width="${6.500*k}" stroke-linecap="round" d="${d}"/><path fill="none" stroke="#f4efe9" stroke-width="${3.600*k}" stroke-linecap="round" d="${d}"/><path stroke="#26140c" stroke-width="${11*k}" d="M${-19*k} 0h${10*k}"/><g fill="#26140c">${tip}</g></g><circle r="${7.500*k}" fill="#26140c"/><circle r="${3*k}" fill="#f6cf9c"/>`};
const sideA=(x,y,q)=>`<g class="plate"><g transform="translate(${x-q} ${y-q}) scale(${q/200})">${black}<circle cx="200" cy="200" r="92" fill="#fff6ea"/><svg x="111" y="111" width="178" height="178" viewBox="0 0 400 400">${labelArt('a')}</svg><circle cx="200" cy="200" r="7" fill="#fff6ea"/></g></g>`;
const spinner=p=>`<div class="spin rest" id="spin" aria-hidden="true"><div class="wrap"><p><strong class="zh" id="s-n">Side A</strong><span id="s-t">Scroll to play</span></p><svg class="thin" viewBox="0 0 164 64">${sideA(66,62,52)}<g transform="translate(152 12)">${armOf(82,.8)}</g></svg>
<svg class="full" viewBox="0 0 240 200">${sideA(98,100,84)}<circle cx="208" cy="40" r="19" fill="currentColor" opacity=".1"/><circle cx="212" cy="172" r="8" fill="currentColor" opacity=".16"/><g transform="translate(208 40)">${armOf(104,1)}</g></svg></div></div>`;
const shareB=p=>p.priv||!(web||window.claude?.desk)?'':'<button class="btn line share" data-share><svg viewBox="0 0 18 22" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" d="M9 14V2M4.500 6L9 1.800 13.500 6M5 10H2v10.500h14V10h-3"/></svg>Share</button>';
async function share(b){const h=where(),x=playlist()[spotIn(playlist(),h)],link=location.origin+(address(h)||'/')+(cnIs()?'?lang=zh':'');if(!x)return;
  if(navigator.share)try{return await navigator.share({title:x.t,url:link})}catch(e){if(e?.name=='AbortError')return}
  const was=b.innerHTML;if(b.t)return;b.style.width=b.getBoundingClientRect().width+'px';try{await navigator.clipboard.writeText(link);b.textContent='Copied'}catch{b.textContent='Try again'}b.t=setTimeout(()=>{b.innerHTML=was;b.style.width='';b.t=0},2000)}
// NASA picks: any record, A-Side or B-Side but the one that is open, and from the crate only what stands in it, with a note stuck to its sleeve.
const reasons=['Smelled right.','It was the closest one.','She sat on it first.','She won’t say why.','It fell over when she ran past.','She thought it was food.','You looked at another one, so no.','She buried this one once.'];
// On this day: a record pressed on today's date in an earlier year comes first, once each, under a Reissue note. After those she picks as she always does.
const reissued=new Set(),dateOfPick=q=>q.h.startsWith('rec-')&&findRecord(q.h.slice(4))?.date||'',reissues=l=>{const t=today();return l.filter(q=>{const d=dateOfPick(q);return d.slice(5)==t.slice(5)&&d.slice(0,4)<t.slice(0,4)&&!reissued.has(q.h)})};
// Release Calendar: the days of one year, and on each the records pressed on that date in any year. A tap on a day lays its records out under its month.
// Year-End Chart: one year counted up from the records as they stand, a page for each year that has any.
let calDay='';
const datedRecords=()=>albums.flatMap(a=>recordsOf(a.id)).filter(x=>!x.loose&&/^\d{4}-\d\d-\d\d$/.test(x.date||'')),townOf=x=>String(placeOf(x)?.name||x.loc||'').trim(),bigNo=n=>n.toLocaleString('en-GB');
const calRow=x=>`<li><a href="#rec-${esc(x.id)}"><span class="lp"><span class="disc">${coverSm(x)?pdisc(coverSm(x)):drawnDisc(x)}</span><span class="cover sleeve">${coverSm(x)?`<img alt="" loading="lazy" src="/_blob/${esc(coverSm(x))}">`:'<span class="no-pic"></span>'}</span></span><span><b>${esc(x.title||'Untitled')}</b><small>${[day(x.date),esc(townOf(x))].filter(Boolean).join(', ')}</small></span></a></li>`;
const chartYears=()=>[...new Set(datedRecords().map(x=>x.date.slice(0,4)))].sort().reverse(),yearOf=h=>{const m=String(h).match(/^year-end(?:-(\d{4}))?$/),y=m&&(m[1]||chartYears()[0]);return m&&(state!='ok'||chartYears().includes(y))?y||'':null};
const ranked=(l,of)=>{const m=new Map();for(const x of l){const k=of(x);if(k)m.set(k,(m.get(k)||0)+1)}return[...m].sort((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(b[0]))};
let picked=null,reason=Math.floor(Math.random()*reasons.length);
function nasaPicks(){const l=(where()=='crate'||outOf()?crateList():playlist()).filter(q=>!q.h.includes('-loose-')),i=spotIn(l,where()),pool=l.filter((q,k)=>k!=i),old=reissues(pool),q=old[Math.floor(Math.random()*old.length)]||pool[Math.floor(Math.random()*pool.length)]||l[0];if(!q)return;if(old.includes(q))reissued.add(q.h);
  reason=(reason+1+Math.floor(Math.random()*(reasons.length-1)))%reasons.length;const h=where(null,q.h);picked=old.includes(q)?{h,why:`On this day, ${dateOfPick(q).slice(0,4)}.`,re:true}:{h,why:reasons[reason]};if(h==where())render();else go(q.h,i>=0)}
const nasaHead=()=>`<svg viewBox="-54 -66 122 122" aria-hidden="true">${pup()}</svg>`;
const sticker=()=>picked?.h==where()?`<button class="sticker" data-pick>${nasaHead()}<span><span>${picked.re?'Reissue':'NASA picks'}</span><strong>${esc(picked.why)}</strong><u>Pick again</u></span></button>`:'';
const disk=p=>jacket(p,small(pics(p)[0]),p.priv?'B-Side, only me':catNo(p),pics(p).length,cut(bare(p).replace(/\s+/g,' ').trim(),140),sticky(p.priv?pickOf(p.id,9):noOf(p)+3));
// The small print under them: from 2026 to the visitor's own year.
const years=()=>{const y=new Date().getFullYear();return y>2026?'2026–'+y:'2026'};
// The label's books, at the foot of every page. Only what visitors can see is counted; the last two never change.
function books(){const n=got.records.length,ph=got.photos.length+[...got.posts,...got.pub,...got.tour.filter(t=>!t.off)].reduce((k,p)=>k+pics(p).length,0),w=(k,t)=>k?plural(k,t):'';
  $('years').textContent=years();{const n=new Date(),day=Math.round((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(2026,11,31))/864e5)+1;$('since').textContent=day>0?`Open since 31 December 2026. Day ${day.toLocaleString('en')}.`:''}
  $('so-far').textContent=state=='ok'?[w(n,'record'),w(got.posts.length,'A-Side'),w(got.pub.length,'B-Side'),w(ph,'photo'),hung().length&&w(hung().length,'album')+' worn thin',chartOf('artists').length&&w(chartOf('artists').length,'artist')+' in the carpool','1 dog','0 apologies'].filter(Boolean).map(x=>x.replace(' ','\u00a0').replace('-','\u2060-\u2060')).join(', '):''}

/* ---------- stickers that peel ---------- */
// Every record wears one: what it says, and what turns up underneath. The four albums and the credits have their own;
// everything else takes the next one along by its number, so neighbours differ and new records get theirs by themselves.
const decal=(d,fill,ink,lines,ring='')=>`<path d="${d}" fill="${fill}"/>${ring?`<path d="${d}" fill="none" stroke="${ring}" stroke-width="2.500" transform="scale(.88)"/>`:''}<g fill="${ink}" text-anchor="middle" ${T}>${lines.map(([t,y,z])=>`<text y="${y}" font-size="${z}">${t}</text>`).join('')}</g>`;
const cuts={round:'M-56 0a56 56 0 1 0 112 0a56 56 0 1 0-112 0z',oval:'M-59 0a59 42 0 1 0 118 0a59 42 0 1 0-118 0z',tag:'M-48-39h96a9 9 0 0 1 9 9v60a9 9 0 0 1-9 9h-96a9 9 0 0 1-9-9v-60a9 9 0 0 1 9-9z',
  burst:'M'+[...Array(36)].map((_,i)=>{const a=i*Math.PI/18,q=i%2?50:58;return`${(q*Math.cos(a)).toFixed(1)} ${(q*Math.sin(a)).toFixed(1)}`}).join('L')+'z'};
// How far a shape reaches in a direction: where the peeling starts.
const reach={round:()=>56,burst:()=>57,oval:(x,y)=>Math.hypot(59*x,42*y),tag:(x,y)=>54*Math.abs(x)+36*Math.abs(y)};
const pawAt=(x,y,k,a,c)=>`<g fill="${c}" transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M0-2c9 0 17 9 17 17 0 9-9 9-17 6-8 3-17 3-17-6C-17 7-9-2 0-2z"/><ellipse cx="-19" cy="-5" rx="6" ry="8" transform="rotate(-24 -19 -5)"/><ellipse cx="-7" cy="-15" rx="6" ry="8.500"/><ellipse cx="7" cy="-15" rx="6" ry="8.500"/><ellipse cx="19" cy="-5" rx="6" ry="8" transform="rotate(24 19 -5)"/></g>`;
const quaver=(x,y,k,c)=>`<path fill="${c}" transform="translate(${x} ${y}) scale(${k})" d="M0 0v-42h7c1 11 14 13 12 28-3-8-7-9-12-10V2a11 8 0 1 1-7-2z"/>`;
const disc0=(x,y,q,l)=>`<g transform="translate(${x} ${y})"><circle r="${q}" fill="#26140c"/><g fill="none" stroke="#5a3d30" stroke-width="1.200"><circle r="${q*.87}"/><circle r="${q*.74}"/><circle r="${q*.61}"/><circle r="${q*.48}"/></g><circle r="${q*.34}" fill="${l}"/><circle r="${q*.05}" fill="#fff"/></g>`;
const stickers={
'somewhere-else':['oval',decal(cuts.oval,'#fff6ea','#2f6d96',[['Imported',4,17.5]],'#d9435f'),'Imported','#fff6ea',`<g transform="rotate(-12)" fill="none" stroke="#2f6d96"><circle r="44" stroke-width="4"/><circle r="37" stroke-width="1.600"/><path fill="#fff6ea" stroke-width="3" d="M-53-11H53v22H-53z"/></g><g transform="rotate(-12)" fill="#2f6d96"><text y="6" text-anchor="middle" ${T} font-size="16">ADMITTED</text><path d="M-2-33c3 0 4 3 4 6v5l12 7v4L2-14v5l4 3v3l-8-2-8 2v-3l4-3v-5l-12 3v-4l12-7v-5c0-3 1-6 4-6z" transform="translate(2 -1) scale(.8)"/></g>`,'One dog.|Zero plans.'],
'in-good-company':['burst',decal(cuts.burst,'#ffe3a6','#26140c',[['2 for 1',5,20.5]],'#d9435f'),'2 for 1','#a8d5ec',`<g transform="translate(-21 -6) scale(.62)">${kody}</g><g transform="translate(15 20) scale(.5)"><path fill="#fff" d="M-34 50h67v40h-67z"/>${nasa}</g>`,'Not sold|separately.'],
'little-things':['round',decal(cuts.round,'#d9435f','#fff',[['Handle',-14,19],['with',4,16],['care',24,19]],'#fff'),'Handle with care','#fff6ea',`<g fill="none" stroke="#a8653c" stroke-linecap="round"><path stroke-width="7" opacity=".8" d="M-6-38a34 34 0 1 1-24 60"/><path stroke-width="4" opacity=".55" d="M-33 14A34 34 0 0 1-16-34"/><path stroke-width="1.500" opacity=".6" d="M-3-44a40 40 0 1 1-30 67"/></g><g fill="#a8653c"><circle cx="-38" cy="-26" r="4"/><circle cx="-30" cy="-38" r="2.500"/><circle cx="-42" cy="34" r="3"/></g>${pawAt(2,-6,.8,14,'#a8653c')}`,'Whoops.'],
'planet-nasa':['tag',decal(cuts.tag,'#ffe3a6','#26140c',[['$9.99',13,31]])+`<path fill="#d9435f" d="M-48-39h96a9 9 0 0 1 9 9v10H-57v-10a9 9 0 0 1 9-9z"/><text y="-24.500" text-anchor="middle" font-family="Allo,sans-serif" font-weight="800" font-size="12" fill="#fff">Kody Records</text>`,'$9.99','#2f6d96',`<g fill="#fff"><circle cx="-30" cy="-32" r="2"/><circle cx="26" cy="-38" r="2.500"/><circle cx="40" cy="26" r="2"/><circle cx="-8" cy="-22" r="1.500"/></g>${pawAt(-34,26,.42,64,'#f9b4c0')}${pawAt(-12,4,.42,64,'#f9b4c0')}${pawAt(12,18,.42,72,'#f9b4c0')}${pawAt(36,-3,.42,72,'#f9b4c0')}`,'Nobody here|but us records.'],
credits:['tag',decal(cuts.tag,'#fff','#26140c',[['Not for',-2,22],['sale',22,22]])+'<path fill="#a8d5ec" d="M-48-39h96a9 9 0 0 1 9 9v7H-57v-7a9 9 0 0 1 9-9z"/>','Not for sale','#f9b4c0',`<path fill="none" stroke="#d9435f" stroke-width="13" d="M-64-26Q0 8 64-26"/><circle cy="-5" r="7" fill="none" stroke="#c98518" stroke-width="4"/><circle cy="24" r="25" fill="#e3ab3a"/><circle cy="24" r="21" fill="none" stroke="#b98420" stroke-width="1.800"/><text y="30" text-anchor="middle" ${T} font-size="13.500" fill="#26140c">NASA</text>`,'All of it is hers.'],
pool:[
['burst',decal(cuts.burst,'#ffe3a6','#26140c',[['Staff',-5,22],['pick',17,22]],'#a8653c'),'Staff pick','#a8d5ec',pawAt(0,-2,1.7,-10,'#5a3220'),'Signed, the staff.'],
['round',decal(cuts.round,'#d9435f','#fff',[['Do not',-5,21],['peel',17,21]],'#fff'),'Do not peel','#f28b9d',`<g transform="translate(-20 14) scale(1.02)"><path fill="#fff" d="M-34 50h67v10h-67z"/>${nasa}</g>`,'We talked|about this.'],
['oval',decal(cuts.oval,'#bfe3cf','#26140c',[['Mint',-3,22],['condition',14,15]],'#26140c'),'Mint condition','#bfe3cf',`${disc0(0,0,44,'#f28b9d')}<path fill="none" stroke="#bfe3cf" stroke-width="3" stroke-linejoin="round" d="M46-20L30-15l-4 8-10 2"/><g transform="translate(26 -14) rotate(38)"><rect x="-20" y="-7.500" width="40" height="15" rx="7.500" fill="#ffd2ae"/><rect x="-7" y="-7.500" width="14" height="15" fill="#f2ab88"/></g><g transform="translate(-20 24) rotate(-30)"><rect x="-20" y="-7.500" width="40" height="15" rx="7.500" fill="#ffd2ae"/><rect x="-7" y="-7.500" width="14" height="15" fill="#f2ab88"/></g>`,'Mostly.'],
['round',decal(cuts.round,'#5a3220','#fff',[['Contains',-16,16.500],['dog',5,20],['hair',25,20]],'#f6cf9c'),'Contains dog hair','#fff3d9',`<g fill="none" stroke-linecap="round" stroke-width="1.900">${[...Array(46)].map((_,i)=>{const a=i*2.4,q=6+i*.95,x=q*Math.cos(a),y=q*Math.sin(a);return`<path stroke="${['#70442c','#5d3521','#a8653c','#70442c','#d8c3b0'][i%5]}" d="M${x.toFixed(1)} ${y.toFixed(1)}q${(12*Math.cos(a*1.7)).toFixed(1)} ${(12*Math.sin(a*1.7)).toFixed(1)} ${(23*Math.cos(a*1.7+.6)).toFixed(1)} ${(23*Math.sin(a*1.7+.6)).toFixed(1)}"/>`}).join('')}</g>`,'Told you.'],
['burst',decal(cuts.burst,'#f28b9d','#26140c',[['Free',-16,20],['treat',4,20],['inside',21,16]],'#fff'),'Free treat inside','#a8d5ec',`<g transform="rotate(-24)"><g transform="scale(1.900)"><path fill="#e0a15f" stroke="#a8653c" stroke-width="1.600" stroke-linejoin="round" d="M-12-5a7 7 0 1 0-8 5 7 7 0 1 0 8 5h13l-3-3 4-2-3-2 3-3z"/></g></g><g fill="#c98645"><circle cx="20" cy="4" r="3.500"/><circle cx="31" cy="-9" r="2.500"/><circle cx="28" cy="15" r="2"/><circle cx="40" cy="4" r="3"/><circle cx="16" cy="-14" r="2"/><circle cx="36" cy="-24" r="2.200"/></g>`,'Somebody|got here first.'],
['oval',decal(cuts.oval,'#2f6d96','#fff',[['As sung',-3,19],['in the car',14,14.500]],'#a8d5ec'),'As sung in the car','#ffd9a6',`<g transform="translate(-14 2) scale(.84)">${kody}</g>${quaver(33,2,.5,'#26140c')}${quaver(43,24,.4,'#26140c')}`,'Windows up.|Still heard it.'],
['round',decal(cuts.round,'#e3ab3a','#26140c',[['Limited',-15,17.500],['to 1',6,21],['copy',24,17.500]],'#26140c'),'Limited to 1 copy','#f9b4c0',`${disc0(-4,2,45,'#ffe3a6')}<g fill="#f9b4c0"><circle cx="38" cy="-32" r="15"/><circle cx="22" cy="-42" r="12"/><circle cx="46" cy="-14" r="11"/></g><g fill="#26140c"><circle cx="34" cy="-30" r="2.500"/><circle cx="44" cy="-20" r="1.800"/><circle cx="26" cy="-42" r="2"/></g>`,'She ate|the other one.'],
['tag',decal(cuts.tag,'#f0a832','#26140c',[['Now',-10,18],['$5',25,34]]),'Now $5','#fff6ea',`<g transform="rotate(-9)"><path fill="#f9b4c0" d="M-42-28h84a6 6 0 0 1 6 6v44a6 6 0 0 1-6 6h-84a6 6 0 0 1-6-6v-44a6 6 0 0 1 6-6z"/><text y="-8" text-anchor="middle" ${T} font-size="14" fill="#26140c">Was</text><text y="21" text-anchor="middle" ${T} font-size="28" fill="#26140c">$4</text></g>`,'You saw nothing.'],
['round',decal(cuts.round,'#8f7fd6','#fff',[['Play it',-5,20],['loud',17,22]],'#fff'),'Play it loud','#ffe3a6',`<g transform="translate(-10 13) scale(.84)"><path fill="#fff" d="M-34 50h67v10h-67z"/>${nasa}<path fill="none" stroke="#d9435f" stroke-width="6" stroke-linecap="round" d="M-8-2C-14-24-6-38 4-41"/><rect x="-18" y="-10" width="20" height="28" rx="9" fill="#d9435f"/><rect x="-13" y="-5" width="10" height="18" rx="5" fill="#a92f48"/></g>`,'She asked|for these.']]};
const sticky=(k,corner='br')=>{const[cut,skin,says,bg,pic,line]=typeof k=='number'?stickers.pool[((k%9)+9)%9]:stickers[k];
  return`<button class="peel ${corner}" data-cut="${cut}" data-line="${line.replace('|',' ')}" aria-expanded="false" aria-label="A sticker: ${says}. Peel it off" style="--tilt:${cut=='round'||cut=='burst'?-10:-6}deg"><span class="under" aria-hidden="true"><svg viewBox="-60 -60 120 120"><defs><clipPath id="pk-u"><circle r="55"/></clipPath></defs><circle r="59" fill="#fff"/><circle r="55" fill="${bg}"/><g clip-path="url(#pk-u)">${pic}</g></svg><em>${line.replace('|','<br>')}</em></span>
<svg class="skin" viewBox="-60 -60 120 120" aria-hidden="true"><defs><clipPath id="pk-a"><path/></clipPath><clipPath id="pk-b"><path/></clipPath><linearGradient id="pk-g" gradientUnits="userSpaceOnUse"><stop stop-color="#bda88b"/><stop offset=".3" stop-color="#fff9ef"/><stop offset="1" stop-color="#e4d6c0"/></linearGradient></defs><g clip-path="url(#pk-a)"><path d="${cuts[cut]}" transform="translate(0 2)" fill="#26140c" opacity=".25"/>${skin}</g><g class="flap"><g class="cast" opacity=".22"><path clip-path="url(#pk-b)" d="${cuts[cut]}" fill="#26140c"/></g><g class="turned"><path clip-path="url(#pk-b)" d="${cuts[cut]}" fill="url(#pk-g)"/></g></g></svg></button><p class="sr" role="status"></p>`};
// On the album covers it sits bottom right, clear of the words along the top and of the round thing in the middle. NASA waits behind her own.
const peek=`<span class="peek" aria-hidden="true"><svg viewBox="-34 -66 104 118"><g transform="translate(9 -4) rotate(22) scale(.9)"><path fill="#fff" d="M-34 48H33C34 62 24 78 4 92L-44 100z"/>${nasa}</g></svg></span>`;

/* ---------- the crate ---------- */
// Everything anyone has pressed here, the newest at the front, and the big covers at the back so the box is never empty.
// Each stands there the way it does in a list, a sleeve with its record at the side.
// What stands in the crate: the records of the four albums, and nothing else.
const crateList=()=>albums.flatMap(a=>recordsOf(a.id).filter(x=>!x.loose).map(x=>({h:'rec-'+x.id,date:x.date,at:x.at,k:coverSm(x),c:`${catNo(x)}, ${a.name}`,g:a.name,t:x.title,x,s:()=>sleeved(x,coverSm(x))}))).sort(byDate);
// The crate as a small sign, for the button under the albums on the first page.
const crateSign='<svg viewBox="0 0 30 26" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round"><path d="M6 11V4.500h11V11M20.500 11l1-7.500 4 .6-.9 6.900M11.500 4.500V1.500H17"/><path d="M1.500 11h27v13.500h-27zM1.500 17.700h27"/></g></svg>';
// It is shuffled anew each time someone walks in (seed), until a year is picked (only): then just that part stands in the box, newest first.
// h is the sleeve in front, and home the one that was in front of the shuffle when the part was picked. Those four are kept with the page, for Back.
const dig={pos:0,to:0,all:[],l:[],raf:0,n:-1,seed:0,q:'',h:'',home:''};
const newDeal=(seed=-1)=>({seed,q:'',h:'',home:''}); // newest first, until it is shuffled
// Every sleeve draws a number of its own from the seed, so one that is added later doesn't move the rest.
const lot=(h,seed)=>{let n=seed;for(const c of h)n=Math.imul(n^c.charCodeAt(0),16777619);n=Math.imul(n^n>>>15,2246822507);return(n^n>>>13)>>>0};
// Searching the crate: every word typed has to be somewhere in what a record says about itself: its title and text, the city, its album and track, the month and year, its number.
const lowly=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").toLowerCase();
// The crate can be searched in Chinese for where a record was made: each place on the site with its Chinese name, and the province or country people would type.
const zhPlaces={brisbane:'布里斯班 昆士兰 澳洲 澳大利亚',chengdu:'成都 四川 中国',chongqing:'重庆 中国',dali:'大理 云南 中国',fujisawa:'藤泽 藤沢 日本',kyoto:'京都 日本',mianyang:'绵阳 四川 中国',aba:'阿坝 四川 中国','aireys inlet':'艾雷斯湾 大洋路 维多利亚 澳洲 澳大利亚',
allenview:'昆士兰 澳洲 澳大利亚','banks peninsula':'班克斯半岛 新西兰',bazhong:'巴中 四川 中国',beechmont:'昆士兰 澳洲 澳大利亚','byron bay':'拜伦湾 澳洲 澳大利亚',deyang:'德阳 四川 中国','fingal head':'芬格尔角 澳洲 澳大利亚',garze:'甘孜 四川 中国',
'glass house mountains':'玻璃屋山 昆士兰 澳洲 澳大利亚',guangzhou:'广州 广东 中国','hong kong':'香港','jollys lookout':'昆士兰 澳洲 澳大利亚','lake tekapo':'特卡波湖 蒂卡波湖 新西兰','lake wyaralong':'昆士兰 澳洲 澳大利亚',lijiang:'丽江 云南 中国',melbourne:'墨尔本 维多利亚 澳洲 澳大利亚',
'milford sound':'米尔福德峡湾 新西兰',mooloolaba:'穆卢拉巴 阳光海岸 昆士兰 澳洲 澳大利亚','mount alford':'昆士兰 澳洲 澳大利亚','port campbell':'坎贝尔港 大洋路 维多利亚 澳洲 澳大利亚',queenstown:'皇后镇 新西兰',redcliffe:'雷德克利夫 昆士兰 澳洲 澳大利亚',shangluo:'商洛 陕西 中国',
sydney:'悉尼 澳洲 澳大利亚','tamborine mountain':'谭伯连山 坦伯林山 昆士兰 澳洲 澳大利亚','twelve apostles':'十二门徒 十二使徒岩 大洋路 维多利亚 澳洲 澳大利亚','wellington point':'惠灵顿角 昆士兰 澳洲 澳大利亚',"ya'an":'雅安 四川 中国',singapore:'新加坡',suining:'遂宁 四川 中国'};
const saysOf=q=>q.say??=(x=>{const a=albums.find(b=>b.id==x.album),[y,m]=String(x.date||'').split('-');return lowly([x.title,x.body,x.loc,x.place?.name,x.where,zhPlaces[lowly(x.loc)],zhPlaces[lowly(x.place?.name)],x.line,q.c,a&&trackName(a,x.track),months[m-1],y].filter(Boolean).join(' '))})(q.x);
const foundIn=(all,t)=>{const w=lowly(t).split(/\s+/).filter(Boolean);return all.filter(q=>w.every(k=>saysOf(q).includes(k)))};
let seekOn=false; // the search field is out
const dealt=(all,d)=>d.q?foundIn(all,d.q):d.seed<0?all:all.map(q=>[lot(q.h,d.seed),q]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]);
function packCrate(){dig.all=crateList();dig.l=dealt(dig.all,dig)}
// A sleeve that was pulled out of the crate has the crate's own next to it, in the order they stand there, and leads back into it. This is how that crate was left, or null.
const outOf=()=>{const s=own&&spots[before()];return s?.h=='crate'&&s.dig?.seed?s.dig:null};
let run=null; // those sleeves, for as long as a page is up
const crateRun=()=>run??=(d=>d?dealt(crateList(),d):[])(outOf());
const backBtn=(h,name)=>`<a class="btn" data-up href="#${outOf()?'crate':h}">Back to ${outOf()?'The Crate':name}</a>`;
const digMost=()=>Math.max(0,dig.l.length-1);
const crateSlots=()=>dig.l.map((q,i)=>{const[d,n]=albumInk[q.x.album]||['#f6cf9c','#a8763a'];return`<a href="#${esc(q.h)}" data-n="${i}" tabindex="-1" aria-hidden="true" draggable="false" data-k="${esc(q.k||'')}" style="--gd:${d};--gn:${n}" hidden></a>`}).join('');
// The years above the shelf.
const ageOf=q=>/^\d{4}-\d\d/.test(q?.date||'')?q.date.slice(0,7):'',inAge=k=>!!k&&dig.all.some(q=>ageOf(q).startsWith(k));
function ageLine(){const ys=[...new Set(dig.all.map(q=>ageOf(q).slice(0,4)).filter(Boolean))].sort();
  return ys.length<2&&!dig.all.length?'':`<nav class="ages${seekOn?' q':''}" id="ages" aria-label="Find a record"><div class="age-b"><button data-shuffle aria-label="Shuffle"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" d="M2.500 7H6c5.500 0 6.500 10 12 10h3M2.500 17H6c2 0 3.400-1.300 4.500-3M13.500 10c1.100-1.700 2.500-3 4.500-3h3M18 3.500L21.500 7 18 10.500M18 13.500l3.500 3.500-3.500 3.500"/></svg></button><button data-seek aria-label="Search the crate" aria-expanded="${seekOn}"><svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"><circle class="s0" cx="10.500" cy="10.500" r="6"/><path class="s0" d="M15 15l5.500 5.500"/><path class="s1" d="M5 5l14 14M19 5L5 19"/></g></svg></button></div>${ys.length>1?`<div class="tabs age-y" role="group" aria-label="Year">${[...ys].reverse().map(y=>`<button data-ym="${y}" aria-pressed="false">${y}</button>`).join('')}</div>`:''}<div class="tabs mons" role="group" aria-label="Month">${months.map(n=>`<button data-ym="" aria-pressed="false" disabled>${n[0]}</button>`).join('')}</div><div class="seek"><input id="seek" type="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="40" placeholder="Title or city" aria-label="Search the crate" value="${esc(dig.q)}"><output id="seek-n" for="seek">${dig.q?dig.l.length:''}</output></div></nav>`}
// The year and the month of the record in front are marked, and written on the box with its title. The months are twelve letters, and one with nothing in it is pale.
// The box itself, out of flat boards. Measures are hundredths of a sleeve; y goes up and z comes nearer. Its front is on a layer of its own above the records: in one space with them, a browser can lose it while they fall.
const crateOf=near=>{const u=n=>`calc(var(--s)*${(n/100).toFixed(4)})`,at=(x,y,z)=>`translate3d(${u(x)},${u(-y)},${u(z)})`,
  face=(c,w,h,t,more='')=>`<i class="k-fc ${c}" style="width:${u(w)};height:${u(h)};transform:${t}">${more}</i>`,
  board=(c,x,y,z,w,h,d,more='')=>face(c+' k-sd',d,h,at(x,y+h,z)+' rotateY(-90deg)')+face(c+' k-sd',d,h,at(x+w,y+h,z)+' rotateY(-90deg)')+face(c+' k-tp',w,d,at(x,y+h,z)+' rotateX(90deg)')+face(c+' k-fr',w,h,at(x,y+h,z+d),more);
  const W=116,B=-64,F=40,T=4,H=52,x=-W/2,D=F-B;
  return near?board('k-bx f0',x,0,F-T,W,H,T,'<svg class="k-ln" viewBox="0 0 300 129" preserveAspectRatio="none" aria-hidden="true"><rect x="108" y="16" width="84" height="25" rx="12.5"/><path fill="none" stroke="#4a2a1b" stroke-width="3" d="M0 28.500H108A12.500 12.500 0 0 1 120.500 16H179.500A12.500 12.500 0 0 1 192 28.500H300M108 28.500A12.500 12.500 0 0 0 120.500 41H179.500A12.500 12.500 0 0 0 192 28.500"/><circle cx="248" cy="18.500" r="8.500" fill="#d8613c"/></svg><span class="k-tag"><b class="k-t"></b><span class="k-d"></span></span>')
    :face('k-fo',W,D,at(x,0,B)+' rotateX(90deg)')+board('k-bx k-in',x,0,B,W,H,T)+board('k-bx',x,0,B+T,T,H,D-T)+board('k-bx',x+W-T,0,B+T,T,H,D-T)};
function showAge(){const x=dig.l[dig.n],k=ageOf(x),y=k.slice(0,4),M=main.querySelector('.mons'),T=main.querySelector('.k-t');if(T){T.parentNode.hidden=!x;T.textContent=x?tight(x.t):'';T.nextSibling.textContent=k?`${months[k.slice(5)-1]} ${y}`:''}const at=dig.goal?ageOf(dig.l[dig.to])||k:k,Y=at.slice(0,4);if(!at||!M)return;
  if(M.dataset.y!=Y){M.dataset.y=Y;[...M.querySelectorAll('button')].forEach((b,m)=>{b.dataset.ym=Y+'-'+String(m+1).padStart(2,'0');b.disabled=!inAge(b.dataset.ym);b.setAttribute('aria-label',`${months[m]} ${Y}`)})}
  for(const b of main.querySelectorAll('.dig [data-ym]'))b.setAttribute('aria-pressed',b.dataset.ym==Y||b.dataset.ym==at)}
// Goes to the first record of a year or a month, and puts a shuffled crate in order for it. From far away only the last few flick past.
function ymTo(k){if(dig.seed>0||dig.q){dig.seed=-1;dig.q='';seekShown(false);repack()}const n=dig.l.findIndex(q=>ageOf(q).startsWith(k));if(n<0)return;if(Math.abs(n-dig.pos)>7)dig.pos=n+(n>dig.pos?-7:7);digTo(n,true);showAge()}
// The search field takes the place of the years. What is typed leaves only the sleeves that say it, newest first; emptied or put away, the crate is as it was left.
function seekShown(on){seekOn=on;const n=$('ages');if(!n)return;n.classList.toggle('q',on);n.querySelector('[data-seek]').setAttribute('aria-expanded',on);n.querySelector('[data-seek]').setAttribute('aria-label',on?'Close the search':'Search the crate');if(!on){$('seek').value='';$('seek-n').textContent=''}}
function seekFor(t){t=t.trim().slice(0,40);if(t==dig.q)return;if(t&&!dig.q)dig.home=dig.h;dig.h=t?'':dig.home;dig.q=t;repack();if($('seek-n'))$('seek-n').textContent=t?dig.l.length:''}
main.addEventListener('input',e=>{if(e.target.id=='seek')seekFor(e.target.value)});
main.addEventListener('keydown',e=>{if(e.target.id!='seek')return;if(e.key=='Enter')e.target.blur();else if(e.key=='Escape'){seekFor('');seekShown(false);main.querySelector('[data-seek]')?.focus()}});
function repack(){drawn=links(pages.crate());const b=$('bin').firstElementChild;b.querySelectorAll(':scope>a').forEach(a=>a.remove());b.lastElementChild.insertAdjacentHTML('beforebegin',links(crateSlots()));
  placeCrate();if(!calm()){const n=dig.to;dig.pos=digMost()>n?Math.min(digMost(),n+3):Math.max(0,n-.34);digTo(n)}}
// Every record stands on the shelf with its spine out. The one that is looked at (pos, or a place between two while it moves) comes up a little, and its sleeve is above the shelf. Only what is on the screen is there, and only the sleeves next to it are made.
function stand(){const b=$('bin');if(!b)return;
  b.querySelectorAll('.box>a').forEach((a,i)=>{const d=i-dig.pos,u=Math.abs(d),on=d<5.6&&d>-5.5;if(a.hidden==on)a.hidden=!on;if(!on)return;if(!a.near&&u<10){a.near=true;a.insertAdjacentHTML('afterbegin',`<span class="k-fl">${links(dig.l[i].s())}<i class="k-bk"></i></span>`)}
    a.style.setProperty('--at',d.toFixed(3));a.style.setProperty('--u',u.toFixed(3))});
  const n=Math.max(0,Math.min(digMost(),Math.round(dig.pos)));if(n!=dig.n){dig.n=n;digText()}}
function digText(){const q=dig.l[dig.n],c=$('dig-t');showAge();if(!q&&c&&dig.q){c.className='none';c.innerHTML='<p class="meta">Nothing filed under that</p><h2>NASA checked twice.</h2>';$('dig-a').disabled=$('dig-z').disabled=true}if(!q||!c)return;dig.h=q.h;c.className='';c.innerHTML=links(`<p class="sr">${esc(q.t)}, ${esc(q.c)}</p><a class="btn" href="#${esc(q.h)}" data-pull>Pull it out</a>`);$('dig-a').disabled=!dig.n;$('dig-z').disabled=dig.n==digMost();
  $('bin').querySelectorAll('.box>a').forEach((a,i)=>{a.classList.toggle('front',i==dig.n);a.classList.toggle('k-gone',i<dig.n)})}
function digTo(n,goal=false){dig.goal=goal;dig.to=Math.max(0,Math.min(digMost(),n));cancelAnimationFrame(dig.raf);if(calm()){dig.pos=dig.to;return stand()}let was=performance.now();
  const step=t=>{const k=1-Math.exp(-Math.min(50,t-was)/95);was=t;dig.pos+=(dig.to-dig.pos)*k;if(Math.abs(dig.to-dig.pos)<.002)dig.pos=dig.to;stand();if(dig.pos!=dig.to&&$('bin'))dig.raf=requestAnimationFrame(step)};dig.raf=requestAnimationFrame(step)}
function placeCrate(){if(!$('bin')){cancelAnimationFrame(dig.raf);return}dig.n=-1;const at=dig.l.findIndex(q=>q.h==dig.h);dig.pos=dig.to=Math.max(0,at);stand();}

/* ---------- the music wall ---------- */
// Kody's favourite albums, kept in tracklists/wall as {list: [{asset, sm, w, h, t: album, a: artist, line}]}, in the order they hang.
// Empty frames keep the places that are left.
const places=25; // for songs
const sheet=x=>{const y=String(x.y||'').trim().slice(0,40),g=String(x.g||'').trim().slice(0,60),tr=(Array.isArray(x.tr)?x.tr:[]).map(t=>String(t).trim().slice(0,160)).filter(Boolean).slice(0,80);return{...(y?{y}:{}),...(g?{g}:{}),...(tr.length?{tr}:{})}}; // released, genre, songs: what the back of the sleeve says
const onWall=x=>(Array.isArray(x?.list)?x.list:[]).filter(q=>q?.asset).map(q=>({asset:String(q.asset),...(q.sm?{sm:String(q.sm)}:{}),...(q.xs?{xs:String(q.xs)}:{}),w:+q.w||1,h:+q.h||1,t:String(q.t||''),a:String(q.a||''),line:String(q.line||''),...(/^\d{1,20}$/.test(q.id||'')?{id:String(q.id)}:{}),...(/^\d{1,20}$/.test(q.pid||'')?{pid:String(q.pid)}:{}),...sheet(q)}));
const hung=()=>onWall(got.lists.find(l=>l.id=='wall'));
// The charts beside it, tracklists/artists and tracklists/songs: {list: [{t: name, a: artist of a song, n: plays, asset, sm, w, h}]}, number one first. All but t can be missing.
// A song has al (album), y (released), g (genre), ms (its length) and by (who wrote it), all from Apple.
// An artist also has what the back says: from, first (album and year), g (genre), tr (known for) and on (what Kody plays), the last two as lists of songs.
const aboutOf=x=>{const f=k=>String(x[k]||'').trim().slice(0,120),l=sheet({tr:x.on}).tr;return{...(f('from')?{from:f('from')}:{}),...(f('first')?{first:f('first')}:{}),...sheet({y:x.y,g:x.g,tr:x.tr}),...(l?{on:l}:{}),...(f('al')?{al:f('al')}:{}),...(+x.ms>0?{ms:Math.round(+x.ms)}:{}),...(f('by')?{by:f('by')}:{})}};
const onChart=x=>(Array.isArray(x?.list)?x.list:[]).filter(q=>q?.t).map(q=>({t:String(q.t),...(q.a?{a:String(q.a)}:{}),...(+q.n>0?{n:Math.round(+q.n)}:{}),...(/^\d{1,20}$/.test(q.id||'')?{id:String(q.id)}:{}),...(/^\d{1,20}$/.test(q.pid||'')?{pid:String(q.pid)}:{}),...(q.asset?{asset:String(q.asset),...(q.sm?{sm:String(q.sm)}:{}),w:+q.w||1,h:+q.h||1}:{}),...aboutOf(q)}));
const songsFrom=()=>String(got.lists.find(l=>l.id=='songs')?.from||''); // the playlist the songs follow, read by the server (src/index.js); empty when Kody picks them
const chartOf=k=>onChart(got.lists.find(l=>l.id==k)),hangs=x=>x.id=='wall'?onWall(x.data):x.id=='artists'||x.id=='songs'?onChart(x.data):null;
// The three pages together, and what each one is called. The switch at the top keeps the plain words: Albums, Artists, Songs.
const room='The Listening Room',chartName={wall:'Worn Thin',artists:'The Carpool',songs:'Still Humming'};
// The frames make a heart: a small one for up to 25 albums, wider ones for up to 40 and 41. The first albums get the big frames, the rest follow row by row. More than that go in rows under it.
const heart=(rows,big)=>{const cols=rows[0].length,taken=(r,c)=>big.some(([y,x])=>r>=y&&r<y+2&&c>=x&&c<x+2),at=[...big];
  rows.forEach((l,r)=>[...l].forEach((q,c)=>q=='X'&&!taken(r+1,c+1)&&at.push([r+1,c+1])));
  return{cols,big:big.length,n:at.length,spot:i=>{const[r,c]=at[i]||[rows.length+2+Math.floor((i-at.length)/cols),(i-at.length)%cols+1],n=i<big.length?2:1;return`${r}/${c}/span ${n}/span ${n}`}}};
const hearts=[heart(['XX..XX','XXXXXX','XXXXXX','XXXXXX','XXXXXX','.XXXX.','..XX..'],[[1,1],[1,5],[3,3]]),heart(['.XX..XX.','XXXXXXXX','XXXXXXXX','XXXXXXXX','.XXXXXX.','.XXXXXX.','..XXXX..','...XX...'],[[1,2],[1,6]]),heart(['XXX..XXX','XXXXXXXX','XXXXXXXX','XXXXXXXX','XXXXXXXX','.XXXXXX.','..XXXX..','...XX...'],[[1,2],[1,6],[4,4]])];
const heartFor=n=>hearts.find(h=>n<=h.n)||hearts.at(-1);
const noCover=big=>`<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="#fff6ea" d="M0 0h100v100H0z"/><g fill="none" stroke="#26140c" stroke-opacity=".2" stroke-width="${big?1:1.8}"><circle cx="50" cy="50" r="34"/>${big?'<circle cx="50" cy="50" r="29"/><circle cx="50" cy="50" r="24"/><circle cx="50" cy="50" r="19"/>':''}<circle cx="50" cy="50" r="12"/></g><circle cx="50" cy="50" r="${big?1.6:2.4}" fill="#26140c" fill-opacity=".3"/></svg>`;
const wallFloor=()=>`<div class="floor"><svg viewBox="0 0 300 200" aria-hidden="true"><g transform="rotate(-9 90 196)"><path fill="#2f6d96" d="M43 104h74a9 9 0 0 1 9 9v74a9 9 0 0 1-9 9H43a9 9 0 0 1-9-9V113a9 9 0 0 1 9-9z"/><circle cx="80" cy="150" r="30" fill="#a8d5ec"/></g><g transform="rotate(-4 90 196)"><path fill="#ffe3a6" d="M61 100h78a9 9 0 0 1 9 9v78a9 9 0 0 1-9 9H61a9 9 0 0 1-9-9V109a9 9 0 0 1 9-9z"/><path fill="#d9435f" d="M52 160c30-26 60-26 96 0v27a9 9 0 0 1-9 9H61a9 9 0 0 1-9-9z"/><circle cx="118" cy="128" r="13" fill="#f0a832"/></g><g transform="translate(224 87) scale(.78)">${seated()}</g></svg></div>`;

const tight=t=>String(t??'').replace(/ (?=[:：/&])/g,'\u00a0'); // a colon never starts a line
// The artists as cards in a ring, seven of them at a time, which keep upright while it turns. The one at the top lies large in the middle, with the name under it. However many there are, the next comes in at the bottom while another leaves.
// Drawn with the first at the top, like the songs below; turnSet puts it where it was.
function ringOf(l){const n=l.length;return n?`<div class="rg"><div class="st" role="group" aria-label="The artists">${l.map((x,i)=>`<button data-star="${i}" tabindex="-1" aria-hidden="true"><span class="pcx"><i>${x.asset?`<img class="r-cut" alt="" ${Math.min(i,n-i)<5?'src':'data-far'}="/_blob/${esc(small(x))}">`:''}</i></span></button>`).join('')}</div><p class="cf-t" aria-live="polite"></p>${n>1?`<div class="on-w pn"><button data-nudge="-1" aria-label="Previous artist">${arrow(-1)}</button><span class="at"></span><button data-nudge="1" aria-label="Next artist">${arrow(1)}</button></div>`:''}</div>`:''}
// The songs in the order of the playlist: a pile of covers, with the one that is looked at on top and two more at either side. It goes round, so the last one lies beside the first.
// The page is always drawn with the first on top, and turnSet puts the pile where it was. Covers further on get their picture when they come near.
const long=ms=>{const s=Math.round(ms/1000);return`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
// Under it the whole chart, a row for each song. The row of the song that is on top of the pile lies under glass.
const rowList=l=>`<ol class="ls" aria-label="The whole chart">${l.map((x,i)=>`<li><button data-row="${i}"><span class="n">${i+1}</span><span class="c"><i>${x.asset?`<img alt="" loading="lazy" src="/_blob/${esc(small(x))}">`:''}</i></span><span><b>${esc(tight(x.t))}</b>${x.a?`<span class="a">${esc(x.a)}</span>`:''}</span><span class="t">${x.ms?long(x.ms):''}</span></button></li>`).join('')}</ol>`;
function tuneList(l){const n=l.length;return`<div class="cf"><div class="st" role="group" aria-label="The songs">${l.map((x,i)=>`<button data-tune="${i}" aria-label="${esc([x.t,x.a].filter(Boolean).join(', '))}"><span class="pcx"><i>${x.asset?`<img alt="" ${Math.min(i,n-i)<4?'src':'data-far'}="/_blob/${esc(small(x))}">`:''}</i></span></button>`).join('')}</div><p class="cf-t" aria-live="polite"></p>${n>1?`<div class="on-w pn"><button data-nudge="-1" aria-label="Previous song">${arrow(-1)}</button><span class="at"></span><button data-nudge="1" aria-label="Next song">${arrow(1)}</button></div>`:''}</div>`}
// Two songs that change places move apart on the way until they only just touch, and only then does the other one lie on top, so that neither jumps in front.
// Both turn the same way: p is the one that is on top, or a place between two while it moves.
const spins={songs:{p:0,raf:0},artists:{p:0,raf:0}},turnBox=k=>main.querySelector(k=='songs'?'.cf':'.rg'),turnKind=e=>{const b=e.closest?.('.cf,.rg');return b?b.matches('.cf')?'songs':'artists':''},cardsIn=b=>[...b.querySelectorAll('[data-tune],[data-star]')];
const turnStop=k=>{cancelAnimationFrame(spins[k].raf);spins[k].raf=0},round=(v,n)=>((v%n)+n)%n;
function turnSet(k,p=spins[k].p){const box=turnBox(k);if(!box)return;const l=cardsIn(box),n=l.length;if(!n)return;const P=spins[k].p=round(p,n),top=Math.round(P)%n,song=k=='songs',list=chartOf(k);
  l.forEach((b,i)=>{const d=round(i-P+n/2,n)-n/2,a=Math.abs(d),far=a<4.6&&b.querySelector('[data-far]');if(far){far.src=far.dataset.far;far.removeAttribute('data-far')}
    if(song){b.style.cssText=a>2.7?'visibility:hidden':`transform:translateX(${(d*27+(a<1?Math.sign(d)*33*Math.sin(Math.PI*a)**2:0)).toFixed(2)}%) scale(${(1-a*.17).toFixed(4)});z-index:${99-Math.round(a*20)};opacity:${Math.min(1,(2.7-a)/.6).toFixed(3)};--dim:${(a*.09).toFixed(3)}`;b.tabIndex=i==top?0:-1;return}
    ringPut(b,list[i],d,a,n)});
  if(!song){if(!(P%1))midAhead(P);if(box.top!==top)l.forEach((b,i)=>{const on=i==top;if(on==b.classList.contains('mid'))return;const had=document.activeElement==b;b.classList.toggle('mid',on);b.tabIndex=on?0:-1;on?b.removeAttribute('aria-hidden'):b.setAttribute('aria-hidden','true');if(had&&!on)l[top].focus({preventScroll:true})})}
  if(song)main.querySelectorAll('[data-row]').forEach((b,i)=>{const on=i==top;if(on!=b.hasAttribute('aria-current'))on?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')});
  if(box.top===top)return;const first=box.top===undefined;box.top=top;const x=list[top]||{},by=song?x.a:x.from;box.querySelector('.cf-t').innerHTML=`<b>${esc(tight(x.t))}</b>${by?`<span>${esc(by)}</span>`:''}`;if(!first&&!still())box.querySelector('.cf-t').animate([{opacity:.2},{opacity:1}],{duration:240,easing:'ease-out'});if(!song)l[top].setAttribute('aria-label',x.t||'');const at=box.querySelector('.at');if(at)at.textContent=`${top+1} of ${n}`}
// Everyone in the ring is there once: the one whose turn it is lies large in the middle, the next six in order stand round it, three on either side. From one place to the next the next one comes in as the one in the middle goes out to the other side, and far from the middle one leaves at the bottom as another arrives. d is how many places a card is away. The next ones stand on the left, so that going on turns the ring clockwise.
const ringN=n=>Math.max(1,Math.min(6,n-1));
function ringPut(b,x,d,a,n){if(n>7&&a>=3.5){b.style.cssText='visibility:hidden';return}
  const h=Math.PI/ringN(n),o=Math.min(1,a),t=a<1?0:h*(2*a-1),sx=a<1?(Math.sin(a*Math.PI/2)+a)/2*Math.sin(h):Math.sin(t),cy=a<1?(1-Math.cos(a*Math.PI/2)+a)/2*Math.cos(h):Math.cos(t);
  b.style.cssText=`transform:translate(${(-Math.sign(d)*sx*1.92/1.7*100).toFixed(2)}%,${((1.45-cy*1.9)/1.7*100).toFixed(2)}%) scale(${(1-o*.58/1.7).toFixed(4)});z-index:${40-Math.round(a*10)};opacity:${n>7?Math.min(1,(3.5-a)/.45).toFixed(3):1};--o:${o.toFixed(3)}`;
  ringPic(b,x,1-o)}
// The small cards show a closer cut. On the way to the middle the view opens up, little by little, to the whole picture, the same one that is on the sleeve when it is opened. cutAt says where in the whole picture a cut lies (left, top, side, as parts of its width; a cut with added background is larger than the picture), by the name of the cut. For one that isn't here the two pictures fade into each other.
const cutAt={"972bfd74-a210-4184-812c-0181aa370f96":[-0.186,-0.194,1.371],"e8f5fead-d382-4a87-a149-55bd4996e666":[-0.165,-0.195,1.311],"95e7c233-7060-4440-9da6-2e0b860d68ca":[0.08,0.085,0.818],"ae721043-2c8b-4cde-a18a-4dafe2e3ec02":[0.241,0,0.558],"30731066-c10f-4dc2-bcec-f2f86e8fbfa5":[0.095,0.061,0.85],"2d3acbf7-7148-467c-bf8c-bb3e3f8d31d5":[0.04,0,0.761],"2cb7035b-5e92-421b-863a-dbbb6d534c7a":[-0.088,-0.088,1.088],"33779863-628b-476c-9d0c-c95f4bb86d50":[0.094,0.068,0.853],"d4825266-5258-4ace-bf3a-b7fe8fa2877b":[-0.03,-0.06,1.06],"b67c0b29-28a0-46ad-9027-a1ccd312ccec":[-0.023,0,1.098],"7cfef048-47e1-41ea-a990-21f4f28e4553":[0,0.046,0.91],"a9164c54-6529-4a02-88f9-fa3d58f6f0a1":[0.036,0,0.899],"3040642a-aa67-4bbb-acea-775540abdb05":[0.17,0.048,0.621],"1dea85b6-7173-4151-8e15-a84fb611a226":[0.173,0,0.631],"ed8115f1-69cf-4cb1-bbbd-8405c5336110":[0.15,0.069,0.702],"a8cc73c9-5fbf-4c01-b5f4-a8e00fe8bf0b":[0.114,0.071,0.852],"bbf7fcba-38d6-432c-baf9-be4ab704d85c":[0.093,0,0.907],"08466c08-63cd-44e9-bc99-461359b77427":[0,0,0.944],"b8cd3c10-83a4-4da5-a3b4-af464e17fa39":[0.172,0,0.653],"63d3778f-857c-44b6-b71b-f18728defffd":[-0.009,0,1.057],"2fa09063-3532-428d-a381-e2d1d49e3075":[0.081,0.044,0.798],"38884dcb-03f0-4ad7-bb60-1b84dec91be7":[0.254,0,0.52],"5f2624ac-9e0b-4923-af59-98b6f844700f":[0.023,0,0.964],"806ffff1-50c5-4596-95b4-259b0550e44f":[0.014,0.013,0.951],"1cba70e0-2e8a-4e95-b7c2-ffc648a1c923":[0.023,0.014,0.952],"f21e387f-6c8e-4d82-a0de-6a2a0c46fec0":[0.095,0,0.85],"73ba8719-8fd8-4c6b-bdb9-056a1d60a71d":[0.183,0.04,0.552],"bedfc979-085f-49b0-812c-897d79eec4ee":[0.11,0,0.827],"25921877-027f-44c9-a24c-47fcba539adf":[0.058,0.003,0.841],"7c0d6f59-236d-42c5-aada-a5a7d9d94580":[0.124,0,0.762],"77bbbe28-169f-4fb0-9571-9cf45272fe78":[-0.01,0,1.06],"bcbda2ff-91b6-40b4-b292-5c9ac2dfc74b":[0.192,0.261,0.615],"11d484a0-bab6-4fd0-a6c9-7dddce3527f5":[0.229,0,0.585],"734a05d3-82f1-41e1-94f4-cd8f58b8de38":[0.147,0,0.707],"fa044084-d4be-423f-9fd6-54e2cbae5f83":[0.219,0.128,0.604]};
function ringPic(b,x,t){const i=b.querySelector('i'),face=i.querySelector('.r-cut');let w=i.querySelector('.r-all');
  if(t>0&&!w&&wholeIs(x)){w=wholes.get(x.asset).m.cloneNode();w.className='r-all';i.append(w);b.open=b.seen&&!still()?0:1;if(!b.open){const t0=performance.now(),go=q=>{b.open=Math.min(1,Math.max(.001,(q-t0)/300));if(!b.isConnected)return;ringPic(b,x,b.near);if(b.open<1)requestAnimationFrame(go)};requestAnimationFrame(go)}}
  b.near=t;b.seen=t>0;if(!w)return;t*=b.open;if(!(t>0)){w.style.cssText='visibility:hidden';if(face)face.style.cssText='';return}
  const f=cutAt[x.sm];if(!f){w.style.cssText=`opacity:${Math.max(0,Math.min(1,(t-.2)/.6)).toFixed(3)}`;return}
  const[X,Y,S]=[f[0]*(1-t),f[1]*(1-t),f[2]+(1-f[2])*t],put=(a,c,z)=>`transform:translate(${((a-X)/S*100).toFixed(2)}%,${((c-Y)/S*100).toFixed(2)}%) scale(${(z/S).toFixed(4)})`;
  const o=Math.min(1,t/.2),in1=f[0]>=0&&f[1]>=0&&f[0]+f[2]<=1&&f[1]+f[2]<=1; // a cut from inside the whole picture shrinks away from the edges: the whole one is solid underneath, and the cut fades off it
  w.style.cssText=put(0,0,1)+(in1?'':`;opacity:${o.toFixed(3)}`);if(face)face.style.cssText=put(...f)+(in1?`;z-index:1;opacity:${(1-o).toFixed(3)}`:'')}
// The whole pictures of the one in the middle and the ones beside it are fetched and unpacked ahead; until one is there, its closer cut stands in.
const wholes=new Map;
function wholeOf(x){if(!x?.asset)return null;let w=wholes.get(x.asset);if(!w){const m=new Image;m.alt='';m.src='/_blob/'+x.asset;w={m,ok:false};wholes.set(x.asset,w);m.decode().then(()=>{w.ok=true;if(turnBox('artists')&&!spins.artists.raf)turnSet('artists')},()=>wholes.delete(x.asset))}return w}
const wholeIs=x=>!!(x?.asset&&wholes.get(x.asset)?.ok);
function midAhead(at=spins.artists.p){const b=$('pair');if(!b||sideOf(b)!=1)return;const l=chartOf('artists'),n=l.length,few=navigator.connection?.saveData;if(n)for(const d of few?[0]:[0,1,-1,2,-2])wholeOf(l[round(Math.round(at)+d,n)])}
function turnTo(k,to){turnStop(k);if(k=='artists')midAhead(to);const g=spins[k],from=g.p,way=to-from;if(calm()||Math.abs(way)<.002)return turnSet(k,to);const ms=Math.min(900,(k=='songs'?380:300)+Math.abs(way)*100),t0=performance.now(),step=t=>{const q=Math.min(1,Math.max(0,(t-t0)/ms));turnSet(k,q==1?to:from+way*(1-(1-q)**3));g.raf=q<1?requestAnimationFrame(step):0};g.raf=requestAnimationFrame(step)}
const turnBy=(k,d)=>turnTo(k,Math.round(spins[k].p)+d);
// A tap on a card: the one on top opens, any other comes to the top, the short way round.
function turnTap(k,i){const n=cardsIn(turnBox(k)).length,d=Math.round(round(i-Math.round(spins[k].p)+n/2,n)-n/2);if(d)return turnBy(k,d);turnStop(k);turnSet(k,i);takeDown(i,k)}
// A row opens its song where it is, and the song goes back into its row. The pile follows along, and the page stays where it was.
main.addEventListener('click',e=>{const r=e.target.closest?.('[data-row]');if(!r||aloft)return;const i=+r.dataset.row;turnStop('songs');turnSet('songs',i);takeDown(i,'songs',true)});
// A finger turns them. It is caught on the way down, so that the three pages beside each other don't move along with it. The ring goes with the finger from wherever it is held: round its middle, up and down as well, and for a finger that crosses the middle the one that lies there goes along, and below it the cards at the bottom do.
let turnHold=null;const settleTurn=k=>turnTo(k,Math.round(spins[k].p));
main.addEventListener('touchstart',e=>{const b=e.target.closest?.('.cf .st,.rg .st');if(!b||tow?.on||gliding||edge?.mine)return;e.stopPropagation();tow=null;if(e.touches.length>1){if(turnHold)settleTurn(turnHold.k);turnHold=null;return}
  const t=e.touches[0],k=turnKind(b),r=b.getBoundingClientRect();turnHold={k,x:t.clientX,y:t.clientY,on:false,moving:!!spins[k].raf,pt:e.timeStamp,v:0,ring:k=='artists',mid:b.querySelector('button').offsetWidth*.5,cx:r.left+r.width/2,cy:r.top+b.querySelector('button').offsetWidth*2.3/1.7};turnStop(k)},{capture:true,passive:true});
main.addEventListener('touchmove',e=>{const h=turnHold;if(!h)return;const t=e.touches[0],dx=t.clientX-h.x,dy=t.clientY-h.y,X=t.clientX,Y=t.clientY;
  if(!h.on){if(Math.hypot(dx,dy)<6)return;const rx=h.x-h.cx,ry=h.y-h.cy,along=Math.abs(dy*rx-dx*ry),out=Math.abs(dx*rx+dy*ry);h.round=h.ring&&along>out&&Math.hypot(rx,ry)>h.mid;h.way=h.ring&&ry>h.mid?-1:1;if((!h.round&&Math.abs(dx)<=Math.abs(dy))||!e.cancelable){turnHold=null;settleTurn(h.k);return}h.on=true;h.px=X;h.py=Y}
  e.preventDefault();e.stopPropagation();const g=spins[h.k];let d;
  if(h.round){const a=Math.atan2(Y-h.cy,X-h.cx)-Math.atan2(h.py-h.cy,h.px-h.cx);d=Math.hypot(X-h.cx,Y-h.cy)<36?0:Math.atan2(Math.sin(a),Math.cos(a))*ringN(cardsIn(turnBox(h.k)).length)/(2*Math.PI)}else d=h.ring?h.way*(X-h.px)/96:-(X-h.px)/130;
  const dt=e.timeStamp-h.pt;if(dt>0){h.v=h.v*.4+d/dt*.6;h.pt=e.timeStamp}if(Math.abs(d)>.001)h.last=Math.sign(d);h.px=X;h.py=Y;turnSet(h.k,g.p+d)},{capture:true,passive:false});
main.addEventListener('touchend',e=>{const h=turnHold;if(!h)return;turnHold=null;const p=spins[h.k].p;if(!h.on){if(h.moving||p%1){e.preventDefault();settleTurn(h.k)}return}
  e.stopPropagation();const v=e.timeStamp-h.pt>90?0:h.v,most=h.k=='songs'?3:7;let at=Math.round(p+Math.max(-most,Math.min(most,v*(h.k=='songs'?195:330))));if(h.ring&&h.last*(at-p)<0&&Math.abs(at-p)>.1)at+=h.last; // it never swings back against the finger, unless it was hardly moved
  turnTo(h.k,Math.abs(v)>.0023&&at==Math.round(p)?(v>0?Math.ceil(p):Math.floor(p)):at)},{capture:true,passive:false});
main.addEventListener('touchcancel',()=>{if(turnHold)settleTurn(turnHold.k);turnHold=null},true);
main.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key],k=d&&turnKind(e.target);if(!k)return;e.preventDefault();if(!e.target.matches('[data-tune]'))return turnBy(k,d);turnStop(k);turnSet(k,Math.round(spins[k].p)+d);const l=cardsIn(turnBox(k));l[Math.round(spins[k].p)%l.length].focus({preventScroll:true})});
// Every record in a list turns as on the music wall, but only while it is on screen. This too goes by the clock.
const discEye=new IntersectionObserver(l=>l.forEach(x=>discGo(x.target,x.isIntersecting)));
function discGo(d,on){const e=d.firstElementChild;if(!e||e.classList.contains('on')==on)return;if(on)e.style.animationDelay=`-${Math.round((performance.now()+d.late)%5000)}ms`;e.classList.toggle('on',on)}
const inSight=e=>{const r=e.getBoundingClientRect();return r.right>0&&r.left<innerWidth&&r.bottom>0&&r.top<innerHeight};
function discsGo(fresh){if(fresh)discEye.disconnect();const l=[...main.querySelectorAll('.lp:not(.gate) .disc')].filter(d=>d.late===undefined&&!d.closest('.box')),seen=l.map(inSight);l.forEach((d,i)=>{d.late=i%7*700;discGo(d,seen[i]);discEye.observe(d)})}

const dayTile=p=>`<li><a href="#day-${esc(p.id)}">${sleeveOf(p)}<h3 class="zh line">${esc(lineOf(p))}</h3>${tag(catNo(p),clock(p))}<span class="meta">${waits(p)?'Not out yet':day(p.date)}</span></a></li>`;
const postTile=p=>`<li><a href="#post-${esc(p.id)}">${sleeveOf(p)}<h3 class="zh">${esc(p.title)}</h3>${tag(catNo(p),runs(p))}<span class="meta">${day(p.date)}</span>${genresOf(p).length?`<span class="meta">${esc(genresOf(p).map(g=>g.name).join(', '))}</span>`:''}</a></li>`;
const pages={
calendar(){const m=new Map(),t=today().slice(5),len=[31,29,31,30,31,30,31,31,30,31,30,31];for(const x of datedRecords().sort(byDate)){const k=x.date.slice(5);m.has(k)||m.set(k,[]);m.get(k).push(x)}
  return`<section class="cal"><div class="wrap"><p class="meta">KD–365</p><h1>Release Calendar</h1><p class="lede">${m.size?`${plural(m.size,'day')} of the year ${m.size==1?'has':'have'} a record. Tap one to see what was pressed on it.`:'No record has a date yet.'}</p><p class="cal-k">${albums.map(a=>`<span><i style="${dotAt[a.id]}"></i>${esc(a.name)}</span>`).join('')}</p><nav class="cal-j" aria-label="Months">${months.map((n,i)=>`<button type="button" data-mo="${i}" aria-label="${n}">${n.slice(0,3)}</button>`).join('')}</nav>
<div class="cal-g">${months.map((n,i)=>{const mm=String(i+1).padStart(2,'0'),open=calDay.slice(0,2)==mm&&m.get(calDay);return`<section id="mo-${i}"><h2>${n}</h2><ol>${Array.from({length:len[i]},(_,d)=>{const k=mm+'-'+String(d+1).padStart(2,'0'),l=m.get(k),a=l&&albums.find(q=>q.id==l[0].album);return`<li>${l?`<button type="button" data-cal="${k}"${k==t?' class="now"':''} aria-pressed="${calDay==k}" style="${dotAt[a?.id]||dotAt['little-things']}" aria-label="${d+1} ${n}, ${plural(l.length,'record')}">${d+1}${l.length>1?`<i>${l.length}</i>`:''}</button>`:`<span${k==t?' class="now"':''}>${d+1}</span>`}</li>`}).join('')}</ol>${open?`<ul class="cal-t" id="cal-t">${open.map(calRow).join('')}</ul>`:''}</section>`}).join('')}</div></div></section>`},
yearEnd(y){const l=datedRecords().filter(x=>x.date.startsWith(y)).sort(byDate),ys=chartYears(),now=today(),soFar=y==now.slice(0,4)&&now.slice(5)<'12-25';if(!l.length)return`<section class="yec"><div class="wrap"><h1>Year-End Chart</h1>${none('')}</div></section>`;
  const towns=ranked(l,townOf),byMo=months.map((n,i)=>l.filter(x=>+x.date.slice(5,7)==i+1).length),top=Math.max(...byMo),als=albums.map(a=>{const q=l.filter(x=>x.album==a.id),tr=ranked(q,x=>trackName(a,x.track))[0];return{a,n:q.length,tr}}).filter(q=>q.n).sort((p,q)=>q.n-p.n),photos=l.reduce((n,x)=>n+photosOf(x).length,0),days=new Set(l.map(x=>x.date)).size,
    sidesA=got.posts.filter(p=>String(p.date||'').startsWith(y)).length,sidesB=got.pub.filter(p=>String(p.date||'').startsWith(y)).length,bar=(n,of)=>Math.max(3,Math.round(n/of*100)),treatsN=y==ys[0]?treats():0;
  return`<section class="yec"><div class="wrap"><p class="meta">KD–${esc(y)}</p><h1>Year-End Chart</h1><p class="lede">${esc(y)}${soFar?' so far':''}, counted up.</p>${ys.length>1?`<nav class="jump" aria-label="Years">${ys.map(q=>`<a href="#year-end-${q}"${q==y?' aria-current="page"':''}>${q}</a>`).join('')}</nav>`:''}
<div class="yec-n"><div><b>${bigNo(l.length)}</b><span>${l.length==1?'record':'records'} pressed</span></div><div><b>${bigNo(photos)}</b><span>${photos==1?'photo':'photos'}</span></div><div><b>${bigNo(towns.length)}</b><span>${towns.length==1?'town':'towns'}</span></div><div><b>${bigNo(days)}</b><span>${days==1?'day':'days'} worth keeping</span></div></div>
<div class="yec-c">${towns.length?`<div><h2>Most played towns</h2><ol class="yec-b">${towns.slice(0,5).map(([n,c],i)=>`<li style="--w:${bar(c,towns[0][1])}"><span class="no">${i+1}</span><b>${esc(n)}</b><u>${c}</u><i></i></li>`).join('')}</ol></div>`:''}
<div><h2>Month by month</h2><div class="yec-m" role="img" aria-label="${months.map((n,i)=>`${n} ${byMo[i]}`).join(', ')}">${byMo.map((c,i)=>`<div${c==top?' class="peak"':''} style="--w:${c/top*100}">${c||''}<i></i>${months[i][0]}</div>`).join('')}</div><p class="note">Busiest: ${months.filter((n,i)=>byMo[i]==top).join(' and ')}, with ${plural(top,'record')}.</p></div>
<div><h2>Album by album</h2><ol class="yec-b">${als.map((q,i)=>`<li style="--w:${bar(q.n,als[0].n)};${dotAt[q.a.id]}"><span class="no">${i+1}</span><b>${esc(q.a.name)}</b><u>${q.n}</u><i></i>${q.tr?`<small>Mostly ${esc(q.tr[0])}, ${q.tr[1]}</small>`:''}</li>`).join('')}</ol></div>
<div><h2>First and last</h2><div class="yec-2"><div><p>First pressing</p><ul class="cal-t" style="margin:0">${calRow(l[l.length-1])}</ul></div>${l.length>1?`<div><p>${soFar?'Latest':'Last'} pressing</p><ul class="cal-t" style="margin:0">${calRow(l[0])}</ul></div>`:''}</div></div></div>
${sidesA||sidesB||treatsN?`<h2>Also</h2><div class="yec-n">${sidesA?`<div><b>${bigNo(sidesA)}</b><span>${sidesA==1?'A-Side':'A-Sides'}</span></div>`:''}${sidesB?`<div><b>${bigNo(sidesB)}</b><span>${sidesB==1?'B-Side':'B-Sides'}</span></div>`:''}${treatsN?`<div><b>${bigNo(treatsN)}</b><span>treats for NASA, all\u00a0told</span></div>`:''}</div>`:''}
<div class="acts" style="margin-top:38px"><a class="btn" href="#release-calendar">Release Calendar</a><a class="btn line" href="#crate">The Crate</a></div></div></section>`},
trio(){return`<div class="pair-h trio"><div class="wrap"><div role="group" aria-label="Choose a page"><button data-slide="0">Albums</button><button data-slide="1">Artists</button><button data-slide="2">Songs</button></div></div></div><div class="slides pair" id="pair">${[pages.wall(),pages.stars(),pages.chart()].map(p=>`<div>${p.replace(/ (srcset|src|href)="(?=\/_blob\/)/g,' data-$1="')}</div>`).join('')}</div>`},
stars(){const l=chartOf('artists');
return`<section class="pressed"><div class="wrap"><h1>${chartName.artists}</h1><p>${l.length?'<span class="ln">Everyone who has sung me home.</span> <span class="ln">Tap a face, they don’t bite.</span>':note()||'Nobody in the car yet.'}</p>${edit?`<div class="acts"><button class="btn" data-hang="artists">${l.length?'Edit the artists':'Add artists'}</button></div>`:''}${ringOf(l)}</div></section>`},
chart(){const l=chartOf('songs').slice(0,places),live=l.length&&songsFrom();
return`<section class="chart"><div class="wrap"><h1>${chartName.songs}</h1><p>${l.length?'<span class="ln">'+(live?'It changes when I do.':'I can’t get these out of my head.')+'</span> <span class="ln">Tap one to read the label.</span>':note()||'Nothing stuck in my head yet.'}</p>${edit?`<div class="acts"><button class="btn" data-hang="songs">${l.length?'Edit the songs':'Add songs'}</button></div>`:''}${l.length?`<div class="cfl">${tuneList(l)}${rowList(l)}</div>`:''}</div></section>`},
wall(){const l=hung(),bare=!l.length,h=heartFor(l.length);shown=[];
return`<section class="gallery"><div class="wrap"><h1>${chartName.wall}</h1><p>${bare?note()||'The frames are up. The records are still in the post.':'Records that knew me before you did.'}</p>${edit?`<div class="acts"><button class="btn" data-hang>${bare?'Add albums':'Edit the albums'}</button></div>`:''}
<div class="hang"><ul style="--n:${h.cols}">${bare&&state=='wait'?'':[...l,...Array(Math.max(0,h.n-l.length)).fill({})].map((x,i)=>`<li${i<h.big?' class="big"':''} style="grid-area:${h.spot(i)}"><button class="frame" data-lift="${i}" aria-label="${!x.asset?'An empty frame':esc([x.t,x.a].filter(Boolean).join(', ')||'An album')}">${!x.asset?noCover(i<h.big):`<img${i>9?' loading="lazy"':''} alt=""${i<h.big&&x.xs&&small(x)!=x.xs?` srcset="/_blob/${esc(x.xs)} 240w, /_blob/${esc(small(x))} 640w" sizes="20vw"`:''} src="/_blob/${esc(i>=h.big&&x.xs||small(x))}">`}</button></li>`).join('')}</ul></div></div>${wallFloor()}</section>`},
lost(){return`<section class="lost"><div class="wrap">${lostArt()}<p class="meta">KD–404</p><h1>Skipped a groove</h1><p>Nothing is pressed at this address. NASA says she hasn’t seen it.</p><div class="acts"><a class="btn" href="#home">Back to the front page</a>${got.records.length?'<button class="btn line" data-pick>NASA picks</button>':''}</div></div></section>`},
crate(){if(state=='wait')return`<section class="dig"><div class="dig-h wrap"><h1>The Crate</h1></div><div class="wrap" style="padding:20px var(--g)">${none('')}</div></section>`;packCrate();
const ages=ageLine(); // a sleeve is made when it comes near the front (stand): hundreds at once are slow
return`<section class="dig"><div class="dig-h wrap${ages?' aged':''}"><h1>The Crate</h1>${ages}</div><div class="stage" id="bin"><div class="box">${crateSlots()}<div class="ledge">${crateOf()}</div></div><div class="box k-nr" aria-hidden="true">${crateOf(1)}</div></div>
${dig.all.length?`<div class="dig-c"><button id="dig-a" data-dig="-1" aria-label="Previous record">${arrow(-1)}</button><div class="dig-m"><div id="dig-t" aria-live="polite"></div><button class="btn line" data-pick>NASA picks</button></div><button id="dig-z" data-dig="1" aria-label="Next record">${arrow(1)}</button></div>`:`<div class="wrap bare-c">${none('Nothing to dig through yet. NASA is guarding the empty crate.')}</div>`}</section>`},
studio(){
  const top='<section class="top" style="background:var(--pink)"><div class="wrap"><h1>The studio</h1></div></section><section class="page"><div class="wrap">',end='</div></section>',desk=window.claude?.desk;
  if(!edit)return top+(state=='wait'?'<p>Dropping the needle…</p>':none('This room is for Kody. NASA has asked for a key too.')+'<a class="btn" href="#home">Back to the records</a>')+end;
  const many=(l,w)=>l?l+' '+w+(l>1?'s':''):'None yet',left=(q,up)=>q?`<b>${q} waiting</b>`:up||'None yet';
  // a row is one button or link: what it is, and how it stands. The ones that say how they are getting on change their own words, so they hold nothing but words.
  const go=(h,n,t='')=>`<li><a href="#${h}"><span>${n}</span><i>${t}</i></a></li>`,act=(d,n,t='')=>`<li><button ${d}><span>${n}</span><i>${t}</i></button></li>`,say=(d,n)=>`<li><button data-desk="${d}">${n}</button></li>`;
  const box=(h,l)=>`<section><h2>${h}</h2><ul>${l.filter(Boolean).join('')}</ul></section>`,tile=(d,pic,n)=>`<li><button ${d} aria-label="New ${n}">${pic}<strong>${n}</strong></button></li>`,plus=k=>`<span class="st-p" style="${groundOf('',k)}" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span>`;
  return`${top}<h2 class="sr">Make something new</h2><ul class="st-n">${tile('data-write="blog"',plus(false),'A-Side')}${tile('data-write="diary"',plus(true),'B-Side')}${albums.map(a=>tile(`data-write="record" data-al="${a.id}"`,lp(a),a.name)).join('')}</ul>
<div class="st-g">${box('Visitors',[go('fan-mail','Fan Mail',left(waiting().length,got.letters.length&&got.letters.length+' up')),go('bootlegs','Bootlegs',left(demos().length,got.bootlegs.length&&got.bootlegs.length+' up')),go('replies','Replies',left(queued().length,got.replies.length&&got.replies.length+' up')),desk?.visits&&go('visitors','Visits',log.d?`${log.d.visits.filter(v=>dayOf(v.at)==today()).length} today, ${log.d.n} in all`:'')])}${box('Pages',[go('a-sides','A-Sides',got.posts.length||'None yet'),go('b-sides','B-Sides',diary().length||'None yet'),go('nasa-on-tour','NASA on Tour',many(stops().length,'stop')),go('music-wall',room,many(hung().length,'album')),act('data-credits','Credits')])}${box('Words',[act('data-bio','Bio'),...albums.map(a=>act(`data-tl="edit" data-al="${a.id}" aria-label="Edit ${a.name}"`,a.name,'Lines and tracks')),act('data-genres','Genres',genres().length||'None yet')])}${box('Files',[act('data-import','Import','A packed file or a backup'),desk&&say('backup','Download a backup'),desk&&say('key','Copy the weekly backup key'),desk&&say('signout','Sign out')])}</div>
<p class="st-t">To edit or delete something, open it. The buttons are on its page.</p>${end}`},
replies(){const top='<section class="top" style="background:var(--pink)"><div class="wrap"><h1>Replies</h1></div></section><section class="page"><div class="wrap">',end='</div></section>',l=queued(),up=[...got.replies].sort((a,b)=>b.at-a.at);
if(!edit)return top+(state=='wait'?'<p>Dropping the needle…</p>':none('This room is for Kody. NASA has asked for a key too.'))+end;
return`${top}<div class="says"><h2>${l.length?l.length+' waiting':'Waiting'} for you</h2>${l.length?`<ol>${l.map(x=>saying(x,{on:true,more:`${unread(x)?'':`<button class="btn" data-ok="${esc(x.id)}">Put it up</button>`}${reword(x)}<button class="btn line" data-bin="${esc(x.id)}">Delete</button>`})).join('')}</ol>${l.length>4?'<div class="acts"><button class="btn line" data-bin="queue">Delete all that are waiting</button></div>':''}`:'<p>Nobody has said anything new. Replies land here first, and only you can see them.</p>'}<h2 style="margin-top:44px">Up on the site</h2>${up.length?`<ol>${up.map(x=>saying(x,{on:true,more:mySay(x)})).join('')}</ol>`:'<p>Nothing up yet. Replies you say yes to go under their A-Side or B-Side.</p>'}</div>${end}`},
visitors(){
  const top='<section class="top" style="background:var(--pink)"><div class="wrap"><h1>Visitors</h1></div></section><section class="page"><div class="wrap">',end='</div></section>',d=log.d;
  if(state=='wait'||(edit&&!d&&!log.off))return top+'<p>Dropping the needle…</p>'+end;
  if(!edit||!d)return top+none(edit?'The log won’t open just now. Try again in a moment.':'This room is for Kody. NASA has asked for a key too.')+end;
  const l=d.visits,now=today(),week=new Date();week.setHours(0,0,0,0);week.setDate(week.getDate()-6);
  const best=k=>{const m=new Map();for(const v of l)for(const x of new Set(k(v)))m.set(x,(m.get(x)||0)+1);return[...m].sort((a,b)=>b[1]-a[1]).slice(0,5)};
  const chart=(t,rows)=>`<div><h2>${t}</h2><dl class="notes">${rows.map(([x,n])=>`<div><dt>${esc(x)}</dt><dd>${n}</dd></div>`).join('')}</dl></div>`;
  let was='';const days=l.slice(0,log.n).map(v=>{const k=dayOf(v.at),h=k==was?'':`${was?'</ol>':''}<h3>${k==now?'Today':weekday(k)+' '+day(k)}</h3><ol>`,p=v.pages,more=p.length-8;was=k;
    return`${h}<li><time datetime="${new Date(v.at).toISOString()}">${clockNow(v.at).slice(11)}</time><strong>${esc(cameFrom(v))}</strong><span>On a ${v.on}${v.from?`, from ${esc(v.from)}`:''}</span><p>${esc(p.slice(0,8).join(', '))}${more>0?` and ${more} more`:''}</p></li>`}).join('');
  return`${top}<dl class="sums">${[['Today',l.filter(v=>dayOf(v.at)==now).length],['Last 7 days',l.filter(v=>v.at>=+week).length],[d.since?`Since ${day(dayOf(d.since)).replace(' '+now.slice(0,4),'')}`:'In all',d.n]].map(([t,n])=>`<div><dt>${t}</dt><dd>${n.toLocaleString('en')}</dd></div>`).join('')}</dl>
${l.length?`<div class="tops">${chart('Where from',best(v=>[landOf(v)]))}${chart('Most opened',best(v=>v.pages))}</div><div class="log"><h2>Latest visits</h2>${days}</ol>${l.length>log.n?'<div class="acts"><button class="btn line" data-older>Show earlier visits</button></div>':''}</div>`:`<p style="margin-top:34px">${d.n?`Nobody in the last ${d.days} days.`:'Nobody yet. NASA is watching the door.'}</p>`}
<p style="margin-top:44px">Only you can see this page. Your own visits aren’t counted on a phone or computer where you’ve opened the studio. Places are a guess, and a VPN changes them. No names or IP addresses are kept, and each visit is deleted after ${d.days} days.</p>${end}`},
credits(){const c=credits();return`<section class="open" style="--c:var(--pink);--t:var(--ink);flex:1"><div class="wrap">${gate({front:signedCover(),rec:pdisc('',false,face),peep:peek,stuck:sticky('credits','bl'),back:`<span class="back sheet"><span><em>Credits</em><span class="facts">${c.rows.map(([a,b])=>`<span><b>${esc(a)}</b><span>${esc(b)}</span></span>`).join('')}</span><small><span>Kody Records${c.end?'<br>'+esc(c.end):''}</span>${bars('credits')}</small></span></span>`})}
<div><h1>Credits</h1><dl class="notes">${c.rows.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>${c.end?`<p style="margin-top:18px">${esc(c.end)}</p>`:''}<div class="acts"><button class="btn line" data-intro>Play the intro</button>${edit?'<button class="btn line" data-credits>Edit credits</button>':''}</div></div></div></section>`},
home(){const a=albums[cur],d=diary();/* the newest side is not listed again when Latest pressing has it */const newest=newestSide()?.id,othersA=got.posts.filter(p=>p.id!=newest),twoA=(othersA.length?othersA:got.posts).slice(0,1),restA=got.posts.length-twoA.length-(othersA.length&&othersA.length<got.posts.length?1:0),others=d.filter(p=>p.id!=newest),two=(others.length?others:d).slice(0,1),rest=d.length-two.length-(others.length&&others.length<d.length?1:0);return`<section class="me" id="about-s"><h1 class="sr">Kody Records</h1>${closedSign()}${slimRow()}<div class="wrap"><div class="signed"><div class="lp"><span class="disc">${pdisc('',false,face)}</span><div class="cover sleeve">${portrait}${autograph()}</div></div></div><h2><span>Kody</span> <span>Lu</span></h2><div class="bio">${bio().split(/\n\s*\n/).map(x=>`<p>${esc(x.trim()).replace(/\n/g,'<br>')}</p>`).join('')}<div class="now"><a class="btn" href="mailto:me@kody.lu">Say hello</a><a class="btn line" href="#planet-nasa">Meet NASA</a></div>${spinRow()}</div></div></section>
<section class="crate on" id="albums-list" aria-label="Albums" style="--c:${a.c};--t:${a.t}"><h2 class="shelf-h">Albums</h2><div class="arrows"><button data-go="-1" aria-label="Previous album">${arrow(-1)}</button><button data-go="1" aria-label="Next album">${arrow(1)}</button></div>
<div class="belt" id="belt">${albums.map((x,i)=>`<a href="#${x.id}" draggable="false" data-i="${i}" class="${i==cur?'act':''}">${lp(x)}<div class="txt"><p class="cat">${x.kd}${count(x.id)?`, ${count(x.id)} record${count(x.id)>1?'s':''}`:''}</p><h2>${x.name}</h2><p>${esc(x.about)}</p></div></a>`).join('')}</div><div class="dip"><a class="btn" href="#crate">${crateSign}Dig in the crate</a></div></section>
<div class="outnow">${fresh()}${drive()}</div>
<section class="flip" id="flip" data-side="${side}"><div class="wrap"><button class="both" data-flip tabindex="-1" aria-hidden="true">${twoSides(side)}</button>
<div class="sides"><div class="side" data-s="a" ${side=='a'?'':'inert'}><h2><button data-flip tabindex="-1">A-Sides</button></h2>${got.posts.length?`<ul class="rows">${twoA.map(p=>`<li><a href="#post-${esc(p.id)}">${sleeveOf(p)}<strong>${esc(p.title)}</strong><span>${day(p.date)}</span></a></li>`).join('')}</ul>`:idle('a','The first A-Side isn’t out yet. It’s still warming up.')}<div class="acts"><button class="btn line" data-flip>Flip to B-Sides</button>${got.posts.length?`<a class="btn" href="#a-sides">${restA>0?plural(restA,'more A-Side'):'All A-Sides'}</a>`:''}</div></div>
<div class="side" data-s="b" ${side=='b'?'':'inert'}><h2><button data-flip tabindex="-1">B-Sides</button></h2>${d.length?`<ul class="rows">${two.map(p=>`<li><a href="#day-${esc(p.id)}">${sleeveOf(p)}<strong>${esc(p.title||cut(bare(p),120)||day(p.date))}</strong><span>${day(p.date)}</span></a></li>`).join('')}</ul>`:idle('b','Nothing on the flip side yet, just crackle.')}<div class="acts"><button class="btn line" data-flip>Flip to A-Sides</button>${d.length?`<a class="btn" href="#b-sides">${rest>0?plural(rest,'more B-Side'):'All B-Sides'}</a>`:''}</div></div></div></div></section>
${fans()}
<section class="contact" id="contact-s" aria-label="Contact"><div class="order"><svg viewBox="0 0 44 32" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><circle cx="8" cy="7" r="5"/><circle cx="8" cy="25" r="5"/><path d="M12 10l28 14M12 22L40 8"/></g></svg><h2>Email me</h2><a class="addr" id="addr" href="mailto:me@kody.lu">me@kody.lu</a><div class="acts"><a class="btn" href="mailto:me@kody.lu">Write an email</a><button class="btn line" data-copy>Copy email</button></div></div></section>`},
album(a){const all=recordsOf(a.id).sort(byDate),l=inTrack(a,all);
return`<section class="open" style="--c:${a.c};--t:${a.t}"><div class="wrap on">${gate({front:cover(a,false),rec:albumDisc(a),peep:a.id=='planet-nasa'?peek:'',stuck:sticky(a.id),back:listBack(a.name,a.en,[plural(all.length,'record'),plural(all.reduce((n,x)=>n+photosOf(x).length,0),'photo'),yearsOf(all)],a.tracks.map(t=>t.name),a.kd)})}<div><p class="cat">${a.kd}</p><h1>${a.name}</h1>${a.en?`<p class="big">${esc(a.en)}</p>`:''}
${a.tracks.length||edit?`<ol class="tracks${edit?' mine':''}">${a.tracks.map((t,i)=>`<li><button data-track="${esc(t.id)}" aria-pressed="${track===t.id}">${trackCover(a,t)}<i>${i<Math.ceil(a.tracks.length/2)?'A'+(i+1):'B'+(i+1-Math.ceil(a.tracks.length/2))}</i>${esc(t.name)}<span>${all.filter(x=>String(x.track)===t.id).length||''}</span></button></li>`).join('')}${edit?'<li><button data-tl="new"><i>+</i>Add a track</button></li>':''}</ol>`:''}${edit?'<div class="acts"><button class="btn line" data-tl="">Edit tracks and text</button></div>':''}</div></div></section>
<section class="shots"><div class="wrap"><div class="bar"><h2>${track===null?'Records':esc(trackName(a,track))}</h2>${track===null?'':'<button class="btn line" data-track="all">Show all</button>'}</div>
${l.length?'':none(edit?'Nothing pressed yet. Make a record for a trip, a night or a good week, then fill it with photos.':'Nothing pressed yet. NASA says it’s coming along.')}
${jumps(l,edit?1:0)}${(t=>t.length==1?`<ul class="shelf solo">${t[0]}</ul>`:rowOf('',t,'Records',{lone:true,side:a.id+(track??'')}))([...(edit?[addSleeve('record','New record')]:[]),...l.map(recTile)])}<nav class="turn" aria-label="More albums"><a href="#${near(a,-1).id}">${arrow(-1)}${near(a,-1).name}</a><a href="#${near(a,1).id}">${near(a,1).name}${arrow(1)}</a></nav></div></section>${a.id=='somewhere-else'?world(a,all):a.id=='planet-nasa'?tourBand()+yardBand():''}${a.id=='planet-nasa'&&mail?`<section class="fans">${counter('<button class="btn line" data-mail="nasa">Write to NASA</button>')}</section>`:''}`},
record(id){const x=findRecord(id),a=x&&albums.find(b=>b.id==x.album);if(!a){shown=[];if(web&&state=='ok')return pages.lost();return`<section class="page"><div class="wrap">${none('That record isn’t here. Someone must have borrowed it.')}<a class="btn" data-up href="#home">Back to the albums</a></div></section>`}
shown=photosOf(x);
const ltd=!x.loose&&rareIs();return`<section class="open${ltd?' rare':''}" style="--c:${a.c};--t:${a.t}${ltd?`;--hue:${rareHue()}deg`:''}"><div class="wrap on">${jacket(x,coverSm(x),catNo(x),shown.length,cut(x.body.replace(/\s+/g,' ').trim(),140)||a.en,sticky(x.loose?a.kd.at(-1)*2:noOf(x)+a.kd.at(-1)*2))}<div><p class="cat">${catNo(x)}, ${a.name}</p><h1 class="zh">${esc(x.title)}</h1>${ltd?'<p class="ltd"><span>Limited pressing</span>Coloured vinyl, today only.</p>':''}<p class="meta">${[esc(placeOf(x)?.name||x.loc||''),esc(trackName(a,x.track)||''),day(x.date).replace(/ /g,'\u00a0')].filter(Boolean).join(', ')}</p>${x.body?`<p class="text">${esc(x.body)}</p>`:''}${engNote(x)}
<div class="acts">${backBtn(homeOf(x),'the album')}${muted(x)?'':shareB(x)}${x.loose?'':'<button class="btn line" data-another>Play another</button>'}${engButtons(x)}${edit&&!x.loose?`<button class="btn line" data-write="record" data-id="${esc(x.id)}">Edit</button><button class="btn line" data-del="record" data-id="${esc(x.id)}">Delete</button>`:''}</div></div></div></section>
<section class="shots"><div class="wrap"><div class="bar"><h2>Photos</h2>${edit&&!x.loose?'<button class="btn" data-add>Add photos</button>':''}</div>
${shown.length>1?rowOf('',shown.map((p,i)=>`<li style="--r:${ratio(p)}">${thumb(p,i)}</li>`),'Photos',{kind:'reel',one:'photo'}):shown.length?`<div class="grid">${thumb(shown[0],0)}</div>`:none(edit?'A very quiet record. Give it some photos.':'A very quiet record. No photos yet.')}</div></section>${along()}`},
tour(){const l=stops(),years=[...new Set(l.map(t=>t.date.slice(0,4)))],off=edit?got.tour.filter(t=>t.off&&homeRecs().some(x=>x.id==t.rec)):[];
shown=l.filter(t=>!t.x&&pics(t)[0]).map(t=>({...pics(t)[0],cap:[stopName(t),t.body.replace(/\.$/,'')].filter(Boolean).join('. '),date:t.date,stop:t.id}));
const sum=q=>{const past=q.filter(t=>t.date<=today()),rest=past.filter(t=>!t.x&&!pics(t)[0]).length;return[plural(q.length,'stop'),rest&&plural(rest,'rest day')].filter(Boolean).join(', ')};
return`<section class="tour">${poster('h1',l.length?`<p class="last">${tourYears(l)}</p>`:'')}<i class="hill"></i></section>
<section class="dates"><div class="wrap" id="dates" data-v="${tour.view}">${edit?'<div class="acts"><button class="btn" data-stop="">Add a stop</button></div>':''}${l.length?`<div class="tabs" role="group" aria-label="Show the tour as"><button data-tv="list" aria-pressed="${tour.view=='list'}">Dates</button><button data-tv="cal" aria-pressed="${tour.view=='cal'}">Calendar</button></div>${tourRows(l,years,sum)}<div class="tcal" id="cal">${calendar(l)}</div>`:`<div class="legs">${none(edit?'No stops yet. Add the first one, or make a Planet NASA record and it joins the tour by itself.':'No dates yet. NASA is still negotiating the treats.')}</div>`}
${off.length?`<div class="offtour"><h2>Off the tour</h2><ul class="desk">${off.map(t=>`<li><strong>${esc(homeRecs().find(x=>x.id==t.rec).title)}</strong><button class="btn line" data-back="${esc(t.id)}">Put back</button></li>`).join('')}</ul></div>`:''}
<div class="turn"><a data-up href="#planet-nasa">${arrow(-1)}Planet NASA</a></div></div></section>`},
pair(){return`<div class="pair-h"><div class="wrap"><div role="group" aria-label="Choose a page"><button data-slide="0">Fan Mail</button><button data-slide="1">Bootlegs</button></div></div></div><div class="slides pair" id="pair"><div>${pages.mail()}</div><div>${pages.bootlegs()}</div></div>`},
// A letter on a page of its own, all of it: /fan-mail/letter-9810f8. Only the ones that are up have one.
letter(id){const x=got.letters.find(q=>is(q,id)),back='<a class="btn" data-up href="#fan-mail">Back to Fan Mail</a>';if(!x&&web&&state=='ok')return pages.lost();if(!x)return`<section class="page"><div class="wrap">${state=='wait'?'':none('That letter isn’t here. NASA may have eaten it.')}${back}</div></section>`;
const run=letterRun(),at=run.findIndex(q=>q.h=='note-'+x.id),pane=n=>{const y=run[at+n]&&got.letters.find(q=>'note-'+q.id==run[at+n].h);return y?`<div class="pane nb" data-n="${n}" aria-hidden="true" inert>${card(y)}</div>`:''},sheet=sheetOf(),card=y=>{const c=postcard({...y,id:''});return sheet.long.has(y.id)?c.replace('class="letter','class="letter long'):c}; // the letters before and after look round the edges, as the records do
return`<section class="wall note" data-note><div class="wrap"><h1 class="sr">A letter to ${x.to=='nasa'?'NASA':'Kody'}</h1><div class="leaves3">${pane(-1)}<div class="pane">${card(x)}</div>${pane(1)}</div><div class="acts">${shareB({})}${mail?`<button class="btn" data-mail${x.to=='nasa'?'="nasa"':''}>Write a letter</button>`:''}</div></div></section>${along(true)}`},
mail(){const l=got.letters,wait=edit?waiting():[];
return`<section class="hail"><div class="wrap"><div><h1>Fan Mail</h1><p>Write to Kody, or go straight to NASA.</p>${mail||state=='wait'?'<div class="acts"><button class="btn" data-mail>Write a letter</button></div>':''}</div>${courier()}</div></section>
<section class="wall"><div class="wrap">${edit?`<h2>${wait.length?wait.length+' waiting':'Waiting'} for you</h2>${wait.length?`<ul class="letters" data-list="inbox">${some('inbox',wait,x=>postcard(x,'li',`${unread(x)?'':`<button class="btn" data-ok="${esc(x.id)}">Put it up</button>`}${reword(x)}<button class="btn line" data-bin="${esc(x.id)}">Delete</button>`))}${wait.length>4?'<div class="acts"><button class="btn line" data-bin="all">Delete all that are waiting</button></div>':''}`:'<ul class="letters"></ul><p>The mailbag is empty. New letters land here first, and only you can see them.</p>'}<h2 style="margin-top:52px">On the wall</h2>`:''}
${l.length?wallOf('mail'):none(edit?'Nothing up yet. Letters you say yes to go here.':'No letters up yet. Yours could be the first.')+(mail&&!edit?`<div class="first">${blank}</div>`:'')}</div></section>`},
bootlegs(){const l=got.bootlegs,wait=edit?demos():[];
return`<section class="hail boot"><div class="wrap"><div><h1>Bootlegs</h1><p>Draw a cover. If Kody says yes, it gets pressed.</p>${mail||state=='wait'?'<div class="acts"><button class="btn" data-draw>Draw a cover</button></div>':''}</div>${scribe()}</div></section>
<section class="wall"><div class="wrap">${edit?`<h2>${wait.length?wait.length+' waiting':'Waiting'} for you</h2>${wait.length?`<ul class="pressings" data-list="demos">${some('demos',wait,x=>pressing(x,`${unread(x)?'':`<button class="btn" data-ok="${esc(x.id)}">Press it</button>`}${reword(x)}<button class="btn line" data-bin="${esc(x.id)}">Delete</button>`))}${wait.length>4?'<div class="acts"><button class="btn line" data-bin="demos">Delete all that are waiting</button></div>':''}`:'<p>Nothing on the desk. New covers land here first, and only you can see them.</p>'}<h2 style="margin-top:52px">Pressed</h2>`:''}
${l.length?(edit?wallOf('boot'):bootRows()):none(edit?'Nothing pressed yet. Covers you say yes to go here.':'Nothing pressed yet. Yours could be the first.')+(mail&&!edit?`<div class="first">${unpressed()}</div>`:'')}</div></section>`},
blog(){const used=genres().filter(g=>got.posts.some(p=>idsOf(p).includes(g.id)));if(state=='ok'&&!used.some(g=>g.id==genre))genre=null;const l=genre?got.posts.filter(p=>idsOf(p).includes(genre)):got.posts;
return`<section class="top" style="background:var(--sa)"><div class="wrap"><div><h1>A-Sides</h1><p>The longer ones. Best played loud.</p></div></div></section><section class="page"><div class="wrap">${got.posts.length?'':idle('a','The first A-Side isn’t out yet. It’s still warming up.',edit)}${used.length&&got.posts.length>1?`<div class="picks" role="group" aria-label="Genres"><button data-genre="" aria-pressed="${!genre}">All</button>${used.map(g=>`<button data-genre="${esc(g.id)}" aria-pressed="${genre==g.id}">${esc(g.name)}<span>${got.posts.filter(p=>idsOf(p).includes(g.id)).length}</span></button>`).join('')}</div>`:''}${edit?'<div class="acts"><button class="btn line" data-genres>Edit genres</button></div>':''}${!edit?(l.length?sleeveRows([...l].sort(byDate),'post',p=>p.title,p=>[day(p.date),runs(p),...genresOf(p).map(g=>esc(g.name))].join(', '),undefined,'post',['A-Side','A-Sides']):''):genre?byYear(l.map(p=>({k:p.date||'',p})),({p})=>postTile(p),edit?addSleeve('blog','New A-Side'):''):jumps([...got.posts].sort(byDate),edit?1:0)+(t=>t.length==1?`<ul class="shelf solo">${t[0]}</ul>`:rowOf('',t,'A-Sides',{one:'track',lone:true,side:'a'}))([...(edit?[addSleeve('blog','New A-Side')]:[]),...[...got.posts].sort(byDate).map(postTile)])}</div></section>`},
post(id){const p=got.posts.find(x=>is(x,id));if(!p&&web&&state=='ok')return pages.lost();if(!p)return`<section class="page"><div class="wrap">${none('That A-Side isn’t here. Very limited edition.')}<a class="btn" data-up href="#a-sides">Back to A-Sides</a></div></section>`;
return`<section class="open" style="--c:var(--sa);--t:var(--ink)"><div class="wrap on">${jacket(p,small(pics(p)[0]),catNo(p),pics(p).length,'',sticky(noOf(p)+7))}<div><p class="cat">${catNo(p)}, ${runs(p)}</p><h1 class="zh"${cnIs()&&cnOf(p)?' lang="zh-Hans"':''}>${esc(cnIs()&&cnOf(p)?cnOf(p).title:p.title)}</h1><p class="meta">${day(p.date)}</p>${genresOf(p).length?`<div class="picks" role="group" aria-label="Genres">${genresOf(p).map(g=>`<a href="#a-sides" data-g="${esc(g.id)}">${esc(g.name)}</a>`).join('')}</div>`:''}${engNote(p)}<div class="acts">${backBtn(boxOf(p,false,'a'),'A-Sides')}${muted(p)?'':shareB(p)}${cnOf(p)?`<button class="btn line" data-cn lang="${cnIs()?'en':'zh-Hans'}">${cnIs()?'English':'中文'}</button>`:''}${engButtons(p)}${edit?`<button class="btn line" data-write="blog" data-id="${esc(p.id)}">Edit</button><button class="btn line" data-del="blog" data-id="${esc(p.id)}">Delete</button>`:''}</div></div></div></section><section class="page read">${spinner(p)}<article><div id="groove"${cnIs()&&cnOf(p)?' class="cn" lang="zh-Hans"':''}>${written(cnIs()&&cnOf(p)?{...p,body:cnOf(p).body}:p)}</div>${endOfA(p)}</article></section>${repliesUnder(p)}${along()}`},
diary(){const mine=edit?got.priv:[];return`<section class="top" style="background:var(--sb)"><div class="wrap"><div><h1>B-Sides</h1><p>One line each, sometimes with a photo.</p></div></div></section><section class="page"><div class="wrap">${got.pub.length||mine.length?'':idle('b',edit?'One line, and a photo if you have one. Each becomes its own record.':'Nothing on the flip side yet, just crackle.',edit)}${edit?jumps([...got.pub].sort(byDate),1):''}${!edit?got.pub.length?sleeveRows([...got.pub].sort(byDate),'day',p=>p.title||cut(bare(p),280)||day(p.date),p=>waits(p)?'Not out yet':[day(p.date),clock(p)].filter(Boolean).join(', '),undefined,'day',['B-Side','B-Sides']):'':(t=>!t.length?'':t.length==1?`<ul class="shelf solo">${t[0]}</ul>`:rowOf('',t,'B-Sides',{one:'track',lone:true,side:'b'}))([...(edit?[addSleeve('diary','New B-Side')]:[]),...[...got.pub].sort(byDate).map(dayTile)])}${mine.length?`<h2>Only me</h2><ul class="shelf">${[...mine].sort(byDate).map(p=>`<li><a href="#day-${esc(p.id)}">${sleeveOf(p)}<h3 class="zh">${esc(p.title||cut(bare(p),90)||day(p.date))}</h3><span class="meta">${whenShort(p)}</span></a></li>`).join('')}</ul>`:''}</div></section>`},
day(id){const p=diary().find(x=>is(x,id));if(!p&&web&&state=='ok')return pages.lost();if(!p)return`<section class="page"><div class="wrap">${none('That B-Side isn’t here. Probably down the back of the crate.')}<a class="btn" data-up href="#b-sides">Back to B-Sides</a></div></section>`;
const long=p.title||bare(p).length>280,line=p.title||(long?'':bare(p)),more=long?written(p):written({...p,body:pics(p).map(x=>`[photo ${x.n}]`).join('')});
return`<section class="open" style="--c:var(--sb);--t:var(--ink)"><div class="wrap on">${disk(p)}<div><p class="cat">${p.priv?'B-Side, only me':catNo(p)}</p><h1 class="zh${line.length>40?' long':''}">${esc(line||day(p.date))}</h1><p class="meta">${[line?when(p):hour(p),esc(p.loc||'')].filter(Boolean).join(', ')}</p>${edit&&p.zh?`<div class="was"><b>As you wrote it</b><span${tongue(p.zh)}>${esc(p.zh)}</span></div>`:''}${waits(p)?waitNote(p):''}<div class="acts">${backBtn(boxOf(p),'B-Sides')}${edit&&foreign(p)?`<button class="btn line" data-write="diary" data-id="${esc(p.id)}" data-to="w-en">Write the English myself</button>`:waits(p)?'':shareB(p)+(mail&&!edit&&!p.priv?'<button class="btn" data-answer>Post your reply</button>':'')}${edit?`<button class="btn line" data-write="diary" data-id="${esc(p.id)}">Edit</button><button class="btn line" data-del="diary" data-id="${esc(p.id)}">Delete</button>`:''}</div></div></div></section>${long||shown.length?`<section class="page"><article>${more}</article></section>`:''}${repliesUnder(p)}${along(!(long||shown.length||upOn(p).length))}`}};

/* ---------- Fan mail ---------- */
const posted={mail:{list:'letters',up:'fan-mail',name:'Fan Mail',one:'letter'},boot:{list:'bootlegs',up:'bootlegs',name:'Bootlegs',one:'cover'}};
// What is up of one kind, newest first: the letters one at a time, the covers four to a page. The studio has them under each other, with room for its buttons.
const wallOf=kind=>{const q=posted[kind],l=[...got[q.list]].sort((a,b)=>(+b.at||0)-(+a.at||0)),to=t=>l.filter(x=>x.to==t),both=kind=='mail'&&to('nasa').length&&to('kody').length,show=both&&fan!='all'?to(fan):l,list=kind=='mail'?'letters':'pressings',
  own=x=>edit?`<button class="btn line" data-down="${esc(x.id)}">Take it down</button>${reword(x)}<button class="btn line" data-bin="${esc(x.id)}">Delete</button>`:'',tile=x=>kind=='mail'?postcard(x,'li',own(x)):pressing(x,own(x));
  return`${both?`<div class="tabs" role="group" aria-label="Show letters to">${[['all','All'],['kody','To Kody'],['nasa','To NASA']].map(([t,n])=>`<button data-fan="${t}" aria-pressed="${fan==t}">${n}</button>`).join('')}</div>`:''}${edit||show.length==1?`<ul class="${list}${edit?'':' solo'}${kind=='mail'&&!edit?' mailrow':''}" data-list="${q.list}">${some(q.list,show,tile)}`:rowOf('',show.map(tile),q.name,{kind:kind=='mail'?list+' mailrow':list,list:q.list,one:q.one,lone:true,side:kind})}`};
// A letter is {to: kody or nasa, name, body, at}. New ones wait in inbox, which only Kody can read; a yes moves the letter to letters, which everyone can.
// Claude puts Chinese letters, the Chinese titles of labels, and Chinese names under both into English. Visitors only get the English.
// The studio gets it all: body as it was written with en for its English, and name in English with signed for how it was written. A label has title and titled in the same way.
let fan='all';
const han=t=>/\p{Script=Han}/u.test(t||'');
const reword=x=>x.signed||x.titled||x.en||han(x.name)||han(x.body)||x.lines&&han(x.title)?`<button class="btn line" data-reword="${esc(x.id)}" aria-label="${unread(x)?'Write it in English myself':'Edit the English'}">${unread(x)?'Write it myself':'Edit'}</button>`:'';
const unread=x=>edit&&(x.lines?!x.titled&&han(x.title):!x.en&&han(x.body)); // no English yet
// So that a Chinese text gets Chinese letterforms and line breaks, and the right voice when it is read out.
const tongue=t=>han(t)&&!/[\u3040-\u30ff\uac00-\ud7af]/.test(t)?' lang="zh"':'';
const signed=(x,none)=>`${esc(x.name||none)}${edit&&x.signed?` <span${tongue(x.signed)}>(${esc(x.signed)})</span>`:''}`;
const waiting=()=>got.inbox.filter(x=>!got.letters.some(y=>y.id==x.id));
const teeth=(()=>{const w=100,h=120,r=13,c=Math.PI*r/2,L=2*(w+h-4*r)+4*c,n=36,sides=[[r,0,1,0,w-2*r],[w,r,0,1,h-2*r],[w-r,h,-1,0,w-2*r],[0,h-r,0,-1,h-2*r]],turns=[[w-r,r,-90],[w-r,h-r,0],[r,h-r,90],[r,r,180]];return[...Array(n)].map((_,i)=>{let d=i*L/n;for(let k=0;;k++){const[x,y,a,b,l]=sides[k];if(d<l)return[x+a*d,y+b*d];d-=l;if(d<c){const[p,q,t]=turns[k],o=(t+d/c*90)*Math.PI/180;return[p+r*Math.cos(o),q+r*Math.sin(o)]}d-=c}}).map(p=>p.map(v=>+v.toFixed(2)))})();
// Both of them in profile, the way stamps do it.
const stamp=(to,edge='#fff')=>`<svg class="stamp" viewBox="0 0 100 120" aria-hidden="true"><path fill="${to=='nasa'?'#a8d5ec':'#f28b9d'}" d="M13 0h74a13 13 0 0 1 13 13v94a13 13 0 0 1-13 13H13a13 13 0 0 1-13-13V13a13 13 0 0 1 13-13z"/><g fill="${edge}">${teeth.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.700"/>`).join('')}</g><svg x="10" y="10" width="80" height="100" viewBox="0 0 80 100"><path fill="#fff3d9" d="M8 0h64a8 8 0 0 1 8 8v84a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8z"/>${to=='nasa'?`<g transform="translate(35 62) scale(.66)"><path fill="#fff" d="M-34 50h67v10h-67z"/>${nasa}</g>`:`<g transform="translate(39 58) scale(.76)">${kody}</g>`}<path fill="${to=='nasa'?'#a8d5ec':'#f28b9d'}" fill-rule="evenodd" d="M-1-1h82v102H-1zM8 0h64a8 8 0 0 1 8 8v84a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8z"/></svg></svg>`;
const mark=at=>{const d=new Date(+at||Date.now());return`<svg class="mark" viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="45" r="43" fill="#fff" fill-opacity=".86"/><g fill="none" stroke="#26140c" stroke-width="1.300"><circle cx="45" cy="45" r="42.500" stroke-width="2.600"/><circle cx="45" cy="45" r="37.500"/><circle cx="45" cy="45" r="33"/></g><g fill="#26140c" text-anchor="middle" font-family="Allo,sans-serif" font-weight="800"><text x="45" y="44" font-size="16.500">${d.getDate()} ${months[d.getMonth()].slice(0,3)}</text><text x="45" y="59" font-size="14">${d.getFullYear()}</text></g></svg>`};
const dear=to=>`Dear ${to=='nasa'?'NASA':'Kody'},`;
// Lists grow, pages don't: the newest come first, a few at a time, and a long letter is folded until it is opened.
const few={letters:6,inbox:6,bootlegs:10,demos:6},seen={...few},opened=new Set();
const some=(k,l,item)=>`${l.slice(0,seen[k]).map(item).join('')}</ul>${l.length>seen[k]?`<div class="acts"><button class="btn line" data-more="${k}">Show more</button></div>`:''}`;
// How much of a letter fits before the fold. A Chinese character takes the room of two letters, a line break that of a whole line.
function brief(t,most=230){let n=0,i=0;for(const c of t){n+=c=='\n'?34:c>'\u2e7f'?2:1;if(n>most)break;i+=c.length}
  if(t.length-i<40&&n<most*1.25||i>=t.length)return t;const a=t.slice(0,i),w=a.lastIndexOf(' ');return(w>i*.7?a.slice(0,w):a).trimEnd()+'…'}
const letterText=(x,all)=>{const t=x.en||x.body;return`<p class="say"${tongue(t)}>${esc(all?t:brief(t))}</p>`};
const asWritten=(x,all)=>edit&&x.en?`<div class="was"><b>As it was written</b><span${tongue(x.body)}>${esc(all?x.body:brief(x.body))}</span></div>`:'';
const isUp=x=>!!x.id&&got.letters.some(q=>q.id==x.id); // a letter visitors can see is all there on the wall, and scrolls on its sheet
const folded=x=>{const on=opened.has(x.id);if(isUp(x)&&!edit)return letterText(x,true);return letterText(x,on)+([x.en,x.body].every(t=>!t||brief(t)==t)?'':`<button class="fold" data-fold="${esc(x.id)}" aria-expanded="${on}">${on?'Fold it up':'Read the rest'}</button>`)};
const postcard=(x,tag='div',more='')=>`<${tag} class="letter"${x.id?` data-item="${esc(x.id)}" tabindex="-1"`:''}><div><div class="frank">${stamp(x.to,'currentColor')}${mark(x.at)}</div><h3>${dear(x.to)}</h3>${x.id?folded(x):letterText(x,true)}</div><p class="by"><strong>${signed(x,'A secret admirer')}</strong></p>${asWritten(x,!x.id||opened.has(x.id))}${x.id&&!x.front&&unread(x)?'<p class="notyet">Not in English yet, so it can’t go up. Claude does it, usually within 6 hours.</p>':''}${more?`<div class="acts">${more}</div>`:''}</${tag}>`;
const blank='<button class="letter blank" data-mail="nasa" aria-label="Write the first letter"><span class="frank">'+stamp('nasa','currentColor')+'</span><strong>Dear NASA,</strong><i></i><i></i><i></i><span class="by">Your name here</span></button>';
// NASA brings the post: the letter sits between her jaws, so it is drawn before her upper lip.
const letterInMouth='<g transform="translate(24 16) rotate(9) scale(.82)"><path fill="#fff" stroke="#26140c" stroke-width="1.400" stroke-linejoin="round" d="M5 0h48a5 5 0 0 1 5 5v28a5 5 0 0 1-5 5H5a5 5 0 0 1-5-5V5a5 5 0 0 1 5-5z"/><path fill="none" stroke="#26140c" stroke-width="1.400" stroke-linejoin="round" d="M0 0l29 21L58 0"/><circle cx="29" cy="21" r="6.500" fill="#d9435f"/><circle cx="29" cy="21" r="1.600" fill="#fff"/></g>';
const courier=()=>`<svg viewBox="-58 -64 144 124" role="img" aria-label="NASA the border collie with a letter in her mouth${dressed()}"><path fill="#fff" d="M-34 50h67l.9 4a5 5 0 0 1-4.900 6H-31a5 5 0 0 1-4.900-6z"/>${pup({mouth:maw+letterInMouth})}</svg>`;

/* ---------- Replies ---------- */
// What visitors say under an A-Side or a B-Side: {of: its id, name, body, at}. New ones wait in queue, which only Kody can read; a yes moves them to replies. Chinese and its English are kept as in a letter.
const queued=()=>got.queue.filter(x=>!got.replies.some(y=>y.id==x.id)),upOn=p=>got.replies.filter(x=>x.of==p.id).sort((a,b)=>a.at-b.at);
const sayTo=(h=where())=>h.startsWith('post-')?got.posts.find(x=>is(x,h.slice(5))):h.startsWith('day-')?got.pub.find(x=>is(x,h.slice(4))):null;
const mySay=x=>`<button class="btn line" data-down="${esc(x.id)}">Take it down</button>${reword(x)}<button class="btn line" data-bin="${esc(x.id)}">Delete</button>`;
const labels=['#d9435f','#f28b9d','#f0a832','#5f8f4e','#2f6d96','#8f7fd6'];
function saying(x,{more='',on}={}){const t=x.en||x.body,a=on&&got.posts.find(p=>p.id==x.of),p=on&&(a||diary().find(p=>p.id==x.of));
  return`<li${x.id?` data-item="${esc(x.id)}" tabindex="-1"`:''}><i aria-hidden="true" style="--k:${labels[[...(x.signed||x.name||'')].reduce((n,c)=>n+c.codePointAt(0),0)%labels.length]}"></i><div><p class="by"><strong>${signed(x,'Anonymous')}</strong><time datetime="${new Date(+x.at||0).toISOString()}">${day(dayOf(+x.at||0))}</time></p>${on?`<p class="on">${p?`Under <a href="#${a?'post':'day'}-${esc(p.id)}">${esc(cut(lineOf(p),70))}</a>`:'Under something that is gone'}</p>`:''}<p class="say"${tongue(t)}>${esc(t)}</p>${asWritten(x,true)}${unread(x)?'<p class="notyet">Not in English yet, so it can’t go up. Claude does it, usually within 6 hours.</p>':''}${more?`<div class="acts">${more}</div>`:''}</div></li>`}
const repliesUnder=p=>{const l=upOn(p);return l.length?`<section class="page"><div class="says"><h2>Replies<span>${l.length}</span></h2><ol>${l.map(x=>saying(x,{more:edit?mySay(x):''})).join('')}</ol></div></section>`:''};

/* ---------- Bootlegs ---------- */
// A bootleg is a record cover drawn by a visitor: {title, name, at, paper, wax, lines}. No picture is ever sent, only where the pen went:
// each line is [colour, thickness, x, y, x, y, …] in whole numbers from 0 to 400. The server checks every number and draws the cover itself, at /_label/id: until December 2026 these were round labels, which is why that word is still in the code.
// New ones wait in demos, which only Kody can read; a yes moves them to bootlegs. inks, papers, nibs and penTo are the same in worker/src/index.js.
// A drawing keeps the place of a colour in these lists, so a new one goes at the end and none ever moves. inkRow and paperRow are the order on the board.
const inks=['#26140c','#ffffff','#d9435f','#f28b9d','#f0a832','#5f8f4e','#2f6d96','#8f7fd6',null,'#7e4a2c','#ffd94a','#a6cf6b','#7cc4ea','#2a9d8f','#9a928a','#f6c9a5','#8e2338'],inkNames=['Black','White','Red','Pink','Orange','Green','Blue','Purple','','Brown','Yellow','Light green','Light blue','Teal','Grey','Peach','Dark red'],inkRow=[0,14,1,15,9,16,2,3,4,10,11,5,13,12,6,7];
const papers=['#fff3d9','#f9b4c0','#a8d5ec','#ffe3a6','#cfe3c0','#26140c','#ffffff','#dccff5','#f9c79f','#d9435f','#24405c','#3f6b4f'],paperNames=['Cream','Pink','Sky blue','Yellow','Mint','Black','White','Lilac','Peach','Red','Navy','Forest green'],paperRow=[6,0,3,8,1,7,2,4,11,9,10,5],nibs=[5,12,28];
const rubber=8; // the empty place in inks: its lines have the colour of the paper
const demos=()=>got.demos.filter(x=>!got.bootlegs.some(y=>y.id==x.id));
const bootNo=x=>{const i=[...got.bootlegs].sort((a,b)=>(a.at||0)-(b.at||0)||(a.id<b.id?-1:1)).indexOf(x);return i<0?'':`KD–X${String(i+1).padStart(2,'0')}`};
const bootVinyl=`${black}<circle cx="200" cy="200" r="92" fill="#fff6ea"/>`;
const bootDisc=x=>pdisc('',true,'/_label/'+esc(x.id)).replace(/(<svg[^>]*>).*?<\/svg>/s,(m,a)=>a+bootVinyl+'</svg>');
const ownDisc=()=>`<span class="pdisc on"><svg viewBox="0 0 400 400" aria-hidden="true">${bootVinyl}</svg><canvas width="280" height="280"></canvas><i></i></span>`; // with the drawing that isn't sent yet
const pressing=(x,more='')=>{
  return`<li data-item="${esc(x.id)}" tabindex="-1"><button class="dub" data-wax aria-label="${esc(x.title)}, take a closer look"><div class="lp"><span class="disc">${bootDisc(x)}</span><div class="cover sleeve"><img loading="lazy" alt="" src="/_label/${esc(x.id)}"></div></div></button><h3 class="zh">${esc(x.title)}</h3>${edit&&x.titled?`<span class="meta"${tongue(x.titled)}>(${esc(x.titled)})</span>`:''}<span class="meta">${bootNo(x)?`<b>${bootNo(x)}</b>, `:''}${signed(x,'Anonymous')}</span>${x.at?`<span class="meta">${day(dayOf(x.at))}</span>`:''}${unread(x)?'<p class="notyet">Not in English yet, so visitors can’t see it. Claude writes it within 6 hours or so.</p>':''}${more?`<div class="acts">${more}</div>`:''}</li>`};
const bootRows=()=>{const l=[...got.bootlegs].sort((a,b)=>(+b.at||0)-(+a.at||0)).map(x=>({...x,date:x.at?dayOf(x.at):''}));return sleeveRows(l,'','','',x=>`<li data-item="${esc(x.id)}" tabindex="-1"><button class="dub wax-r" data-wax aria-label="${esc(x.title)}, take a closer look"><span class="lp"><span class="disc">${bootDisc(x)}</span><span class="cover sleeve"><img loading="lazy" alt="" src="/_label/${esc(x.id)}"></span></span><strong class="zh">${esc(x.title)}</strong><span>${[bootNo(got.bootlegs.find(b=>b.id==x.id)),esc(x.name||'Anonymous'),x.date&&dayWhole(x.date)].filter(Boolean).join(', ')}</span></button></li>`,'boot',['Bootleg','Bootlegs'])};
const unpressed=()=>`<button class="dub none" data-draw><div class="lp"><span class="disc">${lacArt('<path fill="#fff3d9" d="M0 0h400v400H0z"/>',200,200,200)}</span><div class="cover sleeve">Your cover here</div></div></button>`;
// NASA at work: the pen is in her mouth, so it is drawn before her upper lip.
const penInMouth='<g transform="translate(20 17) rotate(3)"><path fill="#d9435f" d="M0-5h46v10H0z"/><path fill="#a92f48" d="M0 1.500h46V5H0z"/><path fill="#fff" d="M30-5h5v10h-5z"/><path fill="#26140c" d="M46-5l10 2.500v5L46 5z"/><path fill="#d9435f" d="M56-2l6 2-6 2z"/></g>';
const scribe=()=>`<svg viewBox="-50 -66 212 126" role="img" aria-label="NASA the border collie drawing a record cover with a pen in her mouth${dressed()}"><path fill="#fff" d="M-34 50h67l.9 4a5 5 0 0 1-4.900 6H-31a5 5 0 0 1-4.900-6z"/>
<g transform="translate(127 20)"><circle r="33.500" fill="#26140c"/><g fill="none" stroke="#5a3d30" stroke-width=".9"><circle r="30.500"/><circle r="27"/><circle r="23.500"/><circle r="20"/><circle r="16.500"/></g><circle r="12.900" fill="#fff3d9"/></g><path fill="#fff3d9" d="M61-16h62a5 5 0 0 1 5 5v62a5 5 0 0 1-5 5H61a5 5 0 0 1-5-5v-62a5 5 0 0 1 5-5z"/><g transform="translate(98 14)"><g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.600"><path stroke="#2f6d96" d="M-2-22c5-4 11-2 13 2 3 5-2 9-8 9s-9-6-5-11zM12-17c5 0 9 3 9 6"/><path stroke="#d9435f" d="M-15 5c-5-6-13-3-11 3 1 4 6 7 9 9"/><path stroke="#5f8f4e" d="M2 20c3-5 5 3 8-2s5 3 8-3"/></g></g>
${pup({mouth:maw+penInMouth})}</svg>`;

/* ---------- Treats ---------- */
// The number is kept in tracklists/treats. The record behind NASA changes colour as she sells more.
// The levels are the American ones for real records, a thousand times smaller. From 1,000 on, every further 1,000 is one more platinum.
const discs=[[500,'gold','#e3ab3a','#b98420'],...[1,2,3,4,5,6,7,8,9].map(k=>[k*1000,(k>1?k+'×\u00a0':'')+'platinum','#c9d1d8','#98a4ae']),[10000,'diamond','#a8d5ec','#6fb4d8']];
const most=()=>occasion()=='birthday'?20:10,plenty=()=>most()>10?'Twenty is plenty, even on her birthday.':'Ten is plenty. She’ll be hungry again tomorrow.',fed={n:0,out:0},ate={key:'kody-records-treats',get n(){try{const[d,n]=(localStorage.getItem(this.key)||'').split(' ');return d==today()?+n||0:0}catch{return this.v||0}},set n(v){this.v=v;try{localStorage.setItem(this.key,today()+' '+v)}catch{}}};
const treats=()=>Math.max(fed.n,+got.lists.find(l=>l.id=='treats')?.n||0)+fed.out;
const plate=n=>discs.filter(d=>n>=d[0]).at(-1)||[0,'','#26140c','#4a3025'];
// Every record on the site wears a thin rim in the colour of NASA's award. Until the number is here they are plain. If she goes up while the page is open, they all turn together.
let rose=0,met=false; // met: the number has been here before
function award(){const[,name,wax,cut]=plate(state=='wait'?0:treats()),was=root.dataset.award||'';$('t-wax')?.setAttribute('fill',wax);$('t-cut')?.setAttribute('stroke',cut);const again=met;met=state!='wait';if(name==was)return;
  if(again){root.classList.add('rising');clearTimeout(rose);rose=setTimeout(()=>root.classList.remove('rising'),1600)}
  if(name){root.dataset.award=name;root.style.setProperty('--edge',wax)}else{delete root.dataset.award;root.style.removeProperty('--edge')}}
const tally=n=>{const now=plate(n)[1],next=discs.find(d=>n<d[0]);return state!='ok'?note():!n?'Nobody has given her one yet. She has noticed.':`${now?`Certified ${now}. `:''}${next?`${(next[0]-n).toLocaleString('en')}\u00a0more and she goes ${next[1]}.`:'She would still like another.'}`};
const number=n=>`<b>${state!='ok'?'–':n.toLocaleString('en')}</b> ${n==1?'treat':'treats'} so far`;
const bone='<path fill="#e0a15f" stroke="#a8653c" stroke-width="1.600" d="M-12-5a7 7 0 1 0-8 5 7 7 0 1 0 8 5h24a7 7 0 1 0 8-5 7 7 0 1 0-8-5z"/>';
// Whoever has given her a treat is in the NASA Fan Club. The card is theirs alone: its number is the treat that got them in, and it counts what this browser has given since (`club`, kept in the browser only).
// It is drawn twice from one list: as a drawing on the page, and on a canvas for the picture to keep, where the page's own fonts can be used.
const club={key:'kody-records-fan',get v(){try{return JSON.parse(localStorage.getItem(this.key))||{}}catch{return this.w||{}}},set v(x){this.w=x;try{localStorage.setItem(this.key,JSON.stringify(x))}catch{}}};
const fanOf=()=>{let v=club.v;if(!v.no&&state=='ok'&&ate.n>0){v={no:treats(),n:ate.n,since:today()};club.v=v}return v}; // someone who had already given some today, before there were cards
const fanUp=n=>{const v=club.v;club.v={no:v.no||n,n:(v.n||0)+1,since:v.since||today()};$('feed')?.querySelector('[data-club]')?.removeAttribute('hidden')};
// The card goes up with what its owner has given, in the colours of her own records: plain, then gold, platinum and diamond. Each level: from how many, the title, the card, the record and its grooves.
const ranks=[[100,'Executive producer','#c6e4f4','#a8d5ec','#6fb4d8'],[50,'Tour manager','#dfe5ea','#c9d1d8','#98a4ae'],[10,'Backing vocals','#f4d68c','#e3ab3a','#b98420'],[1,'Roadie','#f9b1bd','#26140c','#4a3025']];
function fanCard(){const v=fanOf(),D='"Allo",sans-serif',B='"Allo",sans-serif',day=new Date((v.since||today())+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
  const rank=ranks.find(x=>(v.n||0)>=x[0])||ranks.at(-1);
  const art=`<defs><clipPath id="fc-in"><rect width="640" height="400" rx="30"/></clipPath><clipPath id="fc-o"><path d="M340 40h300v286H340z"/></clipPath></defs><g clip-path="url(#fc-in)"><path fill="${rank[2]}" d="M0 0h640v400H0z"/>
<g clip-path="url(#fc-o)"><circle cx="518" cy="206" r="138" fill="${rank[3]}"/><g fill="none" stroke="${rank[4]}" stroke-width="1.600">${[131,124,117,110].map(q=>`<circle cx="518" cy="206" r="${q}"/>`).join('')}</g><circle cx="518" cy="206" r="101" fill="#fff0c4"/><g transform="translate(508 224) scale(1.650)"><path fill="#fff" d="M-34 50h67v20h-67z"/>${pup()}</g></g>
<path fill="#3a2015" d="M0 326h640v74H0z"/><path fill="#7e4a2c" d="M0 318h640v8H0z"/><g transform="translate(596 363) scale(1.15)">${bone}</g></g>`;
  const text=[[40,74,15,B,800,'#7e4a2c','KODY RECORDS PRESENTS',2.4],[38,122,37,D,800,'#26140c','NASA Fan Club'],[40,176,15,B,800,'#7e4a2c','MEMBER NO.',2.4],[38,226,48,D,800,'#26140c',(+v.no||0).toLocaleString('en')],[40,262,17,B,700,'#26140c',rank[1]],[40,288,17,B,500,'#26140c',`${(v.n||0).toLocaleString('en')} ${v.n==1?'treat':'treats'} given since ${day}`],[40,371,17,B,700,'#ffe3a6','kody.lu']];
  return{art,text,alt:`NASA Fan Club card. Member number ${(+v.no||0).toLocaleString('en')}, ${text[4][6]}, ${text[5][6]}.`,
    svg:`<svg viewBox="0 0 640 400" role="img" aria-label="NASA Fan Club card">${art}${text.map(([x,y,z,f,w,c,t,l])=>`<text x="${x}" y="${y}" font-size="${z}" font-family='${f}' font-weight="${w}" fill="${c}"${l?` letter-spacing="${l}"`:''}>${esc(t)}</text>`).join('')}</svg>`}}
function fanShow(){const c=fanCard();$('fc-card').innerHTML=c.svg;$('fc-card').querySelector('svg').setAttribute('aria-label',c.alt);$('fc').showModal()}
async function fanSave(){const{art,text}=fanCard(),k=2,c=document.createElement('canvas');c.width=640*k;c.height=400*k;const x=c.getContext('2d'),im=new Image();
  im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" width="${640*k}" height="${400*k}">${art}</svg>`);
  try{await im.decode();await Promise.all([document.fonts.load('800 40px "Allo"'),document.fonts.load('700 17px "Allo"'),document.fonts.load('500 17px "Allo"'),document.fonts.load('800 17px "Allo"')]).catch(()=>{});x.drawImage(im,0,0);
    for(const[a,b,z,f,w,col,t,l]of text){x.font=`${w} ${z*k}px ${f}`;x.fillStyle=col;try{x.letterSpacing=(l||0)*k+'px'}catch{}x.fillText(t,a*k,b*k)}
    const blob=await new Promise(z=>c.toBlob(z,'image/png')),file=new File([blob],'nasa-fan-club.png',{type:'image/png'});
    if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[file]}))try{return await navigator.share({files:[file]})}catch(e){if(e?.name=='AbortError')return}
    const u=URL.createObjectURL(blob),link=document.createElement('a');link.href=u;link.download=file.name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}catch{}}
const counter=(more='')=>{const n=treats(),[,,wax,cut]=plate(n),full=ate.n>=most();return`<div class="feed" id="feed"><button class="scene" data-treat tabindex="-1" aria-hidden="true"><svg viewBox="0 0 560 330"><defs><clipPath id="t-top"><path d="M0-40h560v366H0z"/></clipPath></defs><g clip-path="url(#t-top)"><circle id="t-wax" cx="215" cy="196" r="184" fill="${wax}"/><g id="t-cut" fill="none" stroke="${cut}" stroke-width="1.600">${[176,168,160,152].map(q=>`<circle cx="215" cy="196" r="${q}"/>`).join('')}</g><circle cx="215" cy="196" r="143" fill="#fff0c4"/></g>
<g clip-path="url(#t-top)"><g class="ttail" id="t-tail">${pelt('#6e422c','M118 329.2C79.9 338.2 35.1 322.5 19.4 284.4 6 248.6 19.4 212.7 44.1 192.6 47.4 198.2 48.6 201.5 50.8 206 59.8 197 71 192.6 84.4 193.7 82.2 199.3 82.2 203.8 83.3 208.2 92.2 204.9 101.2 204.9 111.3 209.4 102.3 232.9 97.8 248.6 102.3 264.2 106.8 282.2 115.8 291.1 129.2 295.6z',6.7)}${pelt('#4f2d1e','M118 329.2C79.9 338.2 35.1 322.5 19.4 284.4 12.7 264.2 13.8 244.1 21.7 226.2 28.4 268.7 62 302.3 122.5 309z',4.5)}${strand('#c0916b','M39.6 215C36.2 223.9 35.1 230.6 35.1 237.4M71 215C67.6 221.7 66.5 227.3 66.5 232.9',4.5)}</g><g transform="translate(212 200) scale(2.35)"><path fill="#fff" d="M-34 50h67v8h-67z"/><g class="nod" id="t-nod">${pup()}</g></g></g><path class="sill" d="M-2000 324h5000v10h-5000z"/>
<g transform="translate(212 200) scale(2.554) translate(-226 -319)" fill="#fff" stroke="#e3d8cf" stroke-width="1.300"><path d="M204 362c0-9 24-9 25 0v8c0 8-25 8-25 0zM236 362c0-9 24-9 25 0v8c0 8-25 8-25 0z"/><path fill="none" stroke-linecap="round" d="M212 369v5M220 369v5M244 369v5M252 369v5"/></g>
<g transform="translate(410 194)"><path fill="#fff" fill-opacity=".55" d="M8 18h94c8 6 12 14 12 26v66c0 10-4 14-14 14H10c-10 0-14-4-14-14V44c0-12 4-20 12-26z"/>${[[24,108,-8],[62,110,6],[90,100,-62],[36,90,18],[70,88,-14],[18,76,64],[50,70,4],[88,68,24],[34,54,-24],[68,52,10]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})">${bone}</g>`).join('')}<path fill="none" stroke="#fff" stroke-width="5" d="M8 18h94c8 6 12 14 12 26v66c0 10-4 14-14 14H10c-10 0-14-4-14-14V44c0-12 4-20 12-26z"/><path fill="#fff" d="M20 66h70a6 6 0 0 1 6 6v20a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6V72a6 6 0 0 1 6-6z"/><text x="55" y="88" text-anchor="middle" ${T} font-size="18" fill="#26140c">Treats</text>
<g class="lid" id="t-lid"><path fill="#d9435f" d="M2 2h106a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5H2a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z"/><circle cx="55" cy="-6" r="9" fill="#d9435f"/></g></g><g id="t-fly"></g></svg></button>
<div class="till"><h2 id="t-n">${number(n)}</h2><button class="btn" id="t-go" data-treat${full?' disabled':''}>${full?'Full for today':'Give NASA a treat'}</button><p id="t-line" role="status">${full?plenty():tally(n)}</p><div class="acts">${more}<button class="btn line" data-club${fanOf().no?'':' hidden'}>Fan club card</button><button class="btn line" id="t-tips" type="button" data-tips${full?'':' hidden'}>Tips: belly rubs</button></div></div></div>`};
// On the front page: her counter, and next to it the newest letter and the newest Bootleg, side by side. The empty cover always stays, for whoever is next.
// The newest letter and the newest cover on the front page, one behind the other and both as tall. A letter opens on its own page, a cover where it is.
const slipMail=x=>{const c=`<span class="w"><strong>${x?dear(x.to):'Dear NASA,'}</strong><span class="say"${x?tongue(x.en||x.body):''}>${x?esc((x.en||x.body).replace(/^\s*dear\b[^\n]{0,30}\n/i,'').replace(/\s+/g,' ').trim()):'Nobody has written yet. She checks the mat every morning.'}</span><small>${x?signed(x,'A secret admirer'):'Be the first'}</small></span><span class="frank">${stamp(x?x.to:'nasa','currentColor')}${x?mark(x.at):''}</span>`;return x?`<a class="slip" data-list="front" href="#fan-mail">${c}</a>`:mail?`<button class="slip" data-mail="nasa">${c}</button>`:''};
const slipBoot=b=>b?`<a class="slip boot" href="#bootlegs"><span class="dub"><span class="lp"><span class="disc">${bootDisc(b)}</span><span class="cover sleeve"><img loading="lazy" alt="" src="/_label/${esc(b.id)}"></span></span></span><span class="w"><strong>${esc(b.title)}</strong><small>${signed(b,'Anonymous')}</small><small>${bootNo(b)||''}</small></span></a>`:mail?`<button class="slip boot" data-draw><span class="w"><strong>Your cover here</strong><small>Nobody has drawn one yet.</small></span></button>`:'';
const fans=()=>{if(!mail&&state!='wait')return'';return`<section class="fans duo">${counter()}<div class="post-in"><div><div class="tabs" role="group" aria-label="Choose what to see"><button data-slide="0">Fan Mail</button><button data-slide="1">Bootlegs</button></div><div class="slides" id="post">
<div>${slipMail(got.letters[0])}<div class="acts"><button class="btn" data-mail>Write a letter</button><a class="btn line" href="#fan-mail">See all</a></div></div>
<div>${slipBoot(got.bootlegs[0])}<div class="acts"><button class="btn" data-draw>Draw a cover</button><a class="btn line" href="#bootlegs">See all</a></div></div></div></div></div></section>`};

/* ---------- NASA on Tour ---------- */
// A stop is {title: where, body: what she did, date, photos: one at most}. Every dated Planet NASA record is a stop by itself.
// Editing such a stop saves its words under rec (the record's id) and keeps the record's cover; off takes it off the tour.
const homeRecs=()=>got.records.filter(x=>x.album=='planet-nasa');
function stops(){const own=got.tour.map(t=>({...t,x:homeRecs().find(q=>q.id==t.rec)})),used=new Set(own.filter(t=>t.x).map(t=>t.rec));
  return[...own.filter(t=>!t.off),...homeRecs().filter(x=>x.date&&!used.has(x.id)).map(x=>({id:'rec-'+x.id,rec:x.id,x,title:x.title,body:x.body.replace(/\s+/g,' ').trim(),date:x.date,at:Math.max(0,...photosOf(x).map(p=>+p.at||0))}))].filter(t=>t.date).sort(byDate)}
const tour={view:'list',month:''};
const moon='<svg viewBox="0 0 60 60" aria-hidden="true"><path fill="currentColor" d="M37 8a23 23 0 1 0 16 33A25 25 0 0 1 37 8z"/></svg>';
const lockup=`<svg class="l2" viewBox="0 0 600 331" aria-hidden="true"><g ${T}><text style="letter-spacing:-.025em" x="-8" y="170" font-size="228">NASA</text><text style="letter-spacing:-.025em" x="-2.800" y="328" font-size="189.500">on Tour</text></g></svg><svg class="l1" viewBox="0 0 792 102" aria-hidden="true"><text style="letter-spacing:-.025em" x="-4.700" y="99" ${T} font-size="133">NASA on Tour</text></svg>`;
// The stops are a list like the A-Sides and the B-Sides: the newest few with a button for more, or one year, each year under its own head.
function tourRows(l,ys,sum){const at=listAt.tour??={y:'',n:fewRows},yr=t=>t.date.slice(0,4);if(at.y&&!ys.includes(at.y))Object.assign(at,{y:'',n:fewRows});
  rowsIn.tour=()=>{const m=l.filter(t=>!at.y||yr(t)==at.y),end=m.length-at.n<4?m.length:at.n,left=m.length-end,up=m.slice(0,end);
    return ys.filter(y=>up.some(t=>yr(t)==y)).map(y=>`<div class="leg"><div class="l-h"><h2>${y}</h2><p>${sum(l.filter(t=>yr(t)==y))}</p></div><ol>${up.filter(t=>yr(t)==y).map(stopRow).join('')}</ol></div>`).join('')+(left>0?`<button class="btn line" data-plus="tour">${left} more stop${left>1?'s':''}</button>`:'')};
  return`${ys.length>1?yearNav('tour',ys):''}<div class="legs" data-rows="tour">${rowsIn.tour()}</div>`}
const tourYears=l=>{const y=l.map(t=>t.date.slice(0,4)).sort();return!y.length?'':y[0]==y.at(-1)?y[0]:y[0]+' to '+y.at(-1)};
// The top of the poster: big type, and the car rolling over a small planet.
// Stars keep to the sides of the car, clear of the words; the outer ones only show on wide screens, and not beside the band's text.
const dots=l=>l.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('');
const daySky=`<g class="daylight" fill="#fff">${[[-262,236,1.5,1],[20,262,.62,0],[500,246,.8,0],[700,300,1.3,1],[880,216,1.1,1]].map(([x,y,z,w])=>`<path${w?' class="wide"':''} transform="translate(${x} ${y}) scale(${z})" d="M26 52a22 22 0 0 1-3-44 34 34 0 0 1 63-10 27 27 0 0 1 43 17 19 19 0 0 1-2 37z"/>`).join('')}</g>`;
const nightSky=`<g class="nite" fill="#fff"><g class="wide">${dots([[-330,196,2.6],[-250,330,2],[-196,238,1.8],[-130,392,2.4],[-300,428,1.8]])}</g>${dots([[-66,280,2],[-24,356,2.4],[34,262,2.6],[76,322,1.8],[128,272,2],[498,262,2.2],[548,318,1.8],[596,268,2.6]])}<g class="wide">${dots([[668,342,2],[720,226,2.6],[796,300,1.8],[846,400,2.4],[900,236,2],[960,340,2.6]])}</g></g>`;
const poster=(tag,more='')=>`<div class="wrap"><div class="bill"><p>Kody Records presents</p><${tag} aria-label="NASA on Tour">${lockup}</${tag}>${more}</div>
<div class="road moving bus" id="bus"><svg viewBox="8 244 622 270" role="group" aria-label="NASA the brown border collie leaning out of the back of the black car, with Kody at the wheel"><defs></defs>${daySky}${nightSky}${car('M606 386L840 342V474L590 436z')}${woof()}</svg><span class="sr" role="status" id="said"></span></div></div>`;
const shot=(t,i)=>{const p=t.x?photosOf(t.x).length&&{asset:coverSm(t.x)}:pics(t)[0],img=(p||t.x)&&sleeved(t.x||t,p?small(p):''),name=esc(t.title||day(t.date));
  return t.x?`<a class="shot" href="#rec-${esc(t.x.id)}" aria-label="Open the record ${esc(t.x.title)}">${img}</a>`:p?`<button class="shot" data-view="${i}" aria-label="View the photo, ${name}">${img}</button>`:t.date>today()?'<span class="shot soon"><span>Coming<br>up</span></span>':`<span class="shot rest">${moon}${t.title?'<span>Rest day</span>':''}</span>`};
const stopName=t=>t.title||(t.date>today()?'To be announced':'Rest day');
const stopRow=t=>{const[,m,d]=t.date.split('-'),own=t.x?-1:shown.findIndex(p=>p.stop==t.id),mine=edit&&got.tour.find(q=>q.id==t.id);
  return`<li class="stop" id="stop-${esc(t.id)}"><time datetime="${esc(t.date)}"><b>${+d}</b>${months[m-1].slice(0,3)}</time><div><h3 class="zh">${esc(stopName(t))}</h3><p>${esc(t.body||(t.date>today()?'':'Nothing on record.'))}</p>${mine?engNote(mine):''}${edit?`<div class="acts"><button class="btn line" data-stop="${esc(t.id)}" aria-label="Edit ${esc(stopName(t))}, ${day(t.date)}">Edit</button>${mine?engButtons(mine):''}</div>`:''}</div>${shot(t,own)}</li>`};
// One month at a time, and only months with a stop in them. Each stop is a small record with its photo on it.
function calendar(l=stops()){const all=[...new Set(l.map(t=>t.date.slice(0,7)))].sort();if(!all.length)return'';const mon=all.includes(tour.month)?tour.month:all.filter(m=>m<=today().slice(0,7)).at(-1)||all[0];
  const at=all.indexOf(mon),[y,m]=mon.split('-').map(Number),lead=(new Date(y,m-1,1).getDay()+6)%7,n=new Date(y,m,0).getDate();
  const cell=d=>{const iso=`${mon}-${String(d).padStart(2,'0')}`,q=l.filter(t=>t.date==iso);if(!q.length)return`<td${iso==today()?' class="now-d"':''}>${d}</td>`;
    const t=q.find(z=>z.x||pics(z)[0])||q[0],p=t.x?coverSm(t.x):small(pics(t)[0]);
    return`<td><button data-jump="${esc(t.id)}" class="${p||t.x?'':iso>today()?'soon':'rest'}" aria-label="${day(iso)}, ${esc(q.map(stopName).join(' and '))}">${p?`<img alt="" src="/_blob/${esc(p)}">`:t.x?art0(t.x.id):iso>today()?'':moon}<span>${d}</span></button></td>`};
  const cells=[...Array(lead).fill('<td></td>'),...Array.from({length:n},(_,i)=>cell(i+1))];while(cells.length%7)cells.push('<td></td>');
  return`<div class="c-h"><button data-month="${all[at-1]||''}" aria-label="Earlier month"${at?'':' disabled'}>${arrow(-1)}</button><h2 aria-live="polite">${months[m-1]}<span>${y}</span></h2><button data-month="${all[at+1]||''}" aria-label="Later month"${at<all.length-1?'':' disabled'}>${arrow(1)}</button></div>
<table><thead><tr>${['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'].map(w=>`<th scope="col" abbr="${w}">${w.slice(0,1)}</th>`).join('')}</tr></thead><tbody>${Array.from({length:cells.length/7},(_,i)=>`<tr>${cells.slice(i*7,i*7+7).join('')}</tr>`).join('')}</tbody></table>`}
// Fetch, in Planet NASA: fling the ball with a finger and she brings it back. One time in five she keeps it, until she is asked. How many times is kept in the browser.
const lob={mode:'wait',bx:215,by:192,vx:0,vy:0,a:0,dx:85,dir:1,t:0,drag:null,on:0,last:0,get n(){try{return+localStorage.getItem('kody-records-fetch')||0}catch{return this.m||0}},set n(v){this.m=v;try{localStorage.setItem('kody-records-fetch',v)}catch{}}};
const quips=['She would like it noted.','Again.','Same ball, new joy.','She let you win.','No notes.','Personal best.'];
const yardLine=()=>lob.mode=='keep'?'Hers now. Tap her and ask nicely.':!lob.n?'Fling the ball. She takes it from there.':`Fetched ${lob.n.toLocaleString('en')} ${lob.n==1?'time':'times'}. ${quips[lob.n%quips.length]}`;
const yardBand=()=>`<section class="yard" id="yard"><h2>Fetch</h2><p id="y-line" aria-live="polite">${yardLine()}</p><svg viewBox="0 0 520 250" id="y-svg" role="img" aria-label="NASA on the grass with a tennis ball"><path class="grass" d="M-2000 204h5000v60h-5000z"/>
<g id="y-dog" transform="translate(${lob.dx} 94.600) scale(${lob.dir} 1)"><svg x="-75" width="150" height="119.400" viewBox="-205 -75 270 215" overflow="visible">${runner().replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg><rect x="-80" y="-10" width="160" height="130" fill="none" pointer-events="all"/></g>
<g id="y-ball" transform="translate(${lob.bx} ${lob.by})"><circle r="34" fill="none" pointer-events="all"/><g id="y-spin"><circle r="13" fill="#d9e36a"/><path fill="none" stroke="#fff" stroke-width="2.200" stroke-linecap="round" d="M-11-6C-4-3-4 4-10 8M11-6C4-3 4 4 10 8"/></g></g></svg></section>`;
const yardDraw=()=>{$('y-dog')?.setAttribute('transform',`translate(${lob.dx.toFixed(1)} 94.600) scale(${lob.dir} 1)`);$('y-ball')?.setAttribute('transform',`translate(${lob.bx.toFixed(1)} ${lob.by.toFixed(1)})`);$('y-spin')?.setAttribute('transform',`rotate(${lob.a.toFixed(0)})`)};
const yardSay=()=>{if($('y-line'))$('y-line').textContent=yardLine()};
function yardStep(now){const dt=Math.min(.034,(now-lob.last)/1000||0);lob.last=now;if(!$('yard')){lob.on=0;lob.mode='wait';lob.bx=215;lob.by=192;lob.dx=85;lob.dir=1;return}
  const floor=192,mouth=()=>lob.dx+lob.dir*66,run=(to,v=430)=>{const d=to-lob.dx;if(Math.abs(d)<v*dt){lob.dx=to;return true}lob.dir=d>0?1:-1;lob.dx+=lob.dir*v*dt;return false};let going=false;
  if(lob.mode=='fly'){lob.t+=dt;lob.vy+=1500*dt;lob.bx+=lob.vx*dt;lob.by+=lob.vy*dt;lob.a+=lob.vx*dt*2.2;
    if(lob.by>floor){lob.by=floor;lob.vy=Math.abs(lob.vy)>140?-lob.vy*.55:0;lob.vx*=lob.vy?.8:.94;if(Math.abs(lob.vx)<8)lob.vx=0}
    if(lob.bx>505){lob.bx=505;lob.vx=-Math.abs(lob.vx)*.5}if(lob.bx<150){lob.bx=150;lob.vx=Math.abs(lob.vx)*.5}if(lob.by<-400){lob.by=-400;lob.vy=0}
    if(lob.t>.28){going=true;run(lob.bx-66);if(Math.abs(mouth()-lob.bx)<20&&lob.by>132){lob.mode='back';lob.keep=lob.n>0&&Math.random()<.2}}}
  else if(lob.mode=='back'){going=true;const home=run(85,330);lob.bx=mouth();lob.by=147;if(home){lob.n++;if(lob.keep){lob.mode='keep';lob.dir=-1;lob.bx=mouth()}else{lob.mode='drop';lob.dir=1;lob.bx=mouth();lob.vx=150;lob.vy=-160}yardSay()}}
  else if(lob.mode=='drop'){lob.vy+=1500*dt;lob.bx+=lob.vx*dt;lob.by+=lob.vy*dt;lob.a+=lob.vx*dt*2.2;if(lob.by>floor){lob.by=floor;lob.vy=Math.abs(lob.vy)>140?-lob.vy*.4:0;lob.vx*=.6;if(!lob.vy&&Math.abs(lob.vx)<12){lob.vx=0;lob.mode='wait'}}}
  $('y-dog')?.classList.toggle('go',going);yardDraw();if(lob.mode=='wait'||lob.mode=='keep'){lob.on=0;return}requestAnimationFrame(yardStep)}
const yardGo=()=>{if(!lob.on){lob.on=1;lob.last=performance.now();requestAnimationFrame(yardStep)}};
const yardAt=e=>{const m=$('y-svg').getScreenCTM().inverse();return[m.a*e.clientX+m.c*e.clientY+m.e,m.b*e.clientX+m.d*e.clientY+m.f]};
main.addEventListener('pointerdown',e=>{if(!e.target.closest?.('#y-ball')||lob.mode!='wait')return;e.preventDefault();
  if(calm()){lob.n++;if($('y-line'))$('y-line').textContent=`She fetched it. Take her word for it. That makes ${lob.n.toLocaleString('en')}.`;return}
  const[x,y]=yardAt(e);lob.drag={id:e.pointerId,l:[[performance.now(),x,y]]};lob.mode='hold';try{$('y-ball').setPointerCapture(e.pointerId)}catch{}$('y-ball').classList.add('held')});
addEventListener('pointermove',e=>{const d=lob.drag;if(!d||d.id!=e.pointerId||!$('y-svg'))return;const[x,y]=yardAt(e);lob.bx=Math.max(120,Math.min(505,x));lob.by=Math.min(192,y);d.l.push([performance.now(),lob.bx,lob.by]);if(d.l.length>6)d.l.shift();yardDraw()});
const yardLet=e=>{const d=lob.drag;if(!d||d.id!=e.pointerId)return;lob.drag=null;$('y-ball')?.classList.remove('held');const a=d.l[0],b=d.l.at(-1),dt=Math.max(.016,(b[0]-a[0])/1000);let vx=(b[1]-a[1])/dt,vy=(b[2]-a[2])/dt;
  if(Math.hypot(vx,vy)<140||performance.now()-b[0]>120){vx=520;vy=-470}const k=Math.min(1,1300/Math.hypot(vx,vy));lob.vx=Math.max(220,vx*k);lob.vy=Math.min(-120,vy*k);lob.t=0;lob.mode='fly';yardGo()};
addEventListener('pointerup',yardLet);addEventListener('pointercancel',yardLet);
main.addEventListener('click',e=>{if(lob.mode=='keep'&&e.target.closest?.('#y-dog')){lob.mode='drop';lob.dir=1;lob.bx=lob.dx+66;lob.by=147;lob.vx=150;lob.vy=-160;if($('y-line'))$('y-line').textContent='Fine.';yardGo()}});
const tourBand=()=>{const l=stops().filter(t=>t.date<=today()),t=l[0];if(!t&&!stops().length&&!edit)return'';return`<section class="tour band">${poster('h2',`${t?`<p class="last">${esc(stopName(t))}, ${dayWhole(t.date)}</p>`:''}<a class="btn" href="#nasa-on-tour">See all dates</a>`)}<i class="hill"></i></section>`};

// Opening a record: the sleeve that was tapped grows into its place on the next page, and shrinks back on the way home. Only transform and opacity move.
let from=null,swiped=false;
addEventListener('popstate',e=>{swiped=!!e.hasUAVisualTransition}); // the phone already animated a swipe back
const ease='cubic-bezier(.3,.7,.1,1)',still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const out=l=>{const d=l.querySelector('.disc,.al-disc');return d?new DOMMatrix(getComputedStyle(d).transform).e/(d.offsetWidth||l.offsetWidth*.94)*100:0};
const fade=(l,ms=360,delay=0,y=0)=>[...l].forEach(x=>x.animate([{opacity:0,...(y?{transform:`translateY(${y}px)`}:{})},{opacity:1,...(y?{transform:'none'}:{})}],{duration:ms,delay,easing:'ease-out',fill:'backwards'}));
const slip=(l,a,b,ms,fill='none')=>l.querySelector('.al-disc')?.animate([{transform:`translateX(${a}%)`},{transform:`translateX(${b}%)`}],{duration:ms,easing:ease,fill});
// Where a box goes when the sleeve in it is to lie on another place: r is that place, n the box and s the sleeve, as they are now.
const onto=(r,n,s)=>{const k=r.width/s.width;return`translate(${r.left-n.left-k*(s.left-n.left)}px,${r.top-n.top-k*(s.top-n.top)}px) scale(${k})`};
main.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"],a[href^="/"]'),l=a?.querySelector('.lp');from=l&&(!a.dataset.i||(!dragged&&+a.dataset.i==cur))?{h:where(a),r:l.getBoundingClientRect(),out:out(l),rad:radAt(l),belt:!!a.dataset.i,lid:l.closest('#bin')?lidOf():null}:null});
// The corners of a sleeve that is scaled on its way, drawn so that they look the same at both ends: rad is how round they look at home, where it is wide across.
function cornersGo(sleeve,rad,wide,home,o){if(!(wide>0))return;const far=rad*sleeve.offsetWidth/wide;for(const e of[sleeve,...sleeve.querySelectorAll(':scope>:is(img,svg,.ph),.Lu>.w')]){const k=[{borderRadius:far*(e.matches('.w')?.87:1)+'px'},{borderRadius:getComputedStyle(e).borderTopLeftRadius}];e.animate(home?k.reverse():k,o)}}
const radAt=l=>{const c=l.querySelector('.cover'),w=c?.getBoundingClientRect().width;return w?radOf(c,c.offsetWidth)*w/c.offsetWidth:0};
function grow(f,crate,x,top){const l=main.querySelector('.open .gate'),sec=main.querySelector('.open');if(!l)return;const ms=f.belt?520:f.lid?560:460;
  if(f.lid){main.after(f.lid);f.lid.animate([{opacity:1},{opacity:1,offset:.5},{opacity:0}],{duration:260,fill:'forwards'}).finished.finally(()=>f.lid.remove())}
  l.classList.add('fly');if(crate){crate.removeAttribute('id');const b=crate.querySelector('.belt');b.removeAttribute('id');crate.classList.add('ghost');crate.style.top=top+'px';crate.style.width='100%';sec.prepend(crate);b.scrollLeft=x;crate.animate([{opacity:1},{opacity:0}],{duration:200,easing:'ease-out',fill:'forwards'}).finished.then(()=>crate.remove(),()=>{})}
  else sec.animate([{backgroundColor:getComputedStyle(document.body).backgroundColor},{}],{duration:260});
  l.querySelectorAll('img').forEach(i=>{i.loading='eager';i.decoding='sync'});
  l.style.transformOrigin='0 0';
  l.animate([{transform:onto(f.r,l.getBoundingClientRect(),l.querySelector('.sleeve').getBoundingClientRect())},{transform:'none'}],{duration:ms,easing:ease}).finished.then(()=>{l.classList.remove('fly');l.style.transformOrigin=''},()=>{});
  cornersGo(l.querySelector('.sleeve'),f.rad,f.r.width,false,{duration:ms,easing:ease});slip(l,f.out,0,320);
  fade(l.querySelectorAll('.cue'),260,200);fade([...sec.querySelectorAll('.wrap>div:not(.lp)')],380,110,14);fade(sec.querySelectorAll('.beside'),300,260);fade([...main.children].filter(q=>q!=sec),380,160)}
// A sleeve that was just opened lands with its record in it, and then the record comes out.
let opening=false; // until then, and until there is something to show
function slideOut(ms){const l=main.querySelector('.open .gate');if(l)setTimeout(()=>l.classList.add('slid'),ms)}
// Going back does what the music wall does when a sleeve is hung up again: the record goes in, the sleeve shrinks into its place on the page it was opened from, and there the record comes out.
// The page that is left lies on top until then and fades. It keeps its own nodes, so nothing is loaded twice; what moving them would reset is put back.
const popOut=e=>e?.animate([{translate:-slid0+'%'},{translate:'0%'}],{duration:380,easing:ease});
function takeAway(aside){document.querySelector('.going')?.remove();const g=document.createElement('div'),box=document.createElement('div'),l=main.querySelector('.open .gate'),rows=[...main.querySelectorAll('[data-strip]')].map(b=>[b,b.scrollLeft]),disc=l.querySelector('.al-disc>*'),t=disc?.getAnimations()[0]?.currentTime;
  g.className='going';g.inert=true;g.setAttribute('aria-hidden','true');box.style.top=main.getBoundingClientRect().top+'px';box.append(...main.childNodes);box.querySelectorAll('[id]:not(svg *)').forEach(e=>e.removeAttribute('id'));const under=document.createElement('i');under.style.top=Math.max(0,parseFloat(box.style.top))+'px';g.append(under,box);main.after(g);
  if(aside!==null){box.style.transform=`translateX(${aside}px)`;under.style.display='none'}for(const[b,x]of rows)b.scrollLeft=x;const a=disc?.getAnimations()[0];if(a&&t)a.currentTime=t;return g}
// The sleeve on this page that opens h. Is it further along in its row, the row goes there first.
function placeFor(h){const l=[...main.querySelectorAll('a[href]')].filter(a=>where(a)==h).map(a=>a.querySelector('.lp:not(.gate)')).filter(Boolean),seen=q=>{const r=q.querySelector('.cover').getBoundingClientRect(),y=(r.top+r.bottom)/2,x=(r.left+r.right)/2;return r.width&&y>66&&y<innerHeight&&x>0&&x<innerWidth};
  if($('bin'))return l.find(q=>q.closest('.front'));if($('belt')&&albums[cur]?.id==h)l.unshift($('belt').children[cur].firstElementChild);
  return l.find(seen)||l.find(q=>{const b=q.closest('[data-strip]');if(!b)return;const{per}=rowAt(b),i=[...b.children].indexOf(q.closest('li'));b.scrollLeft=Math.floor(i/per)*per*stepOf(b);return seen(q)})}
function goHome(g,h){const l=g.querySelector('.gate'),sleeve=l.querySelector('.sleeve'),back=l.classList.contains('over'),t=placeFor(h),to=t?.querySelector('.cover').getBoundingClientRect(),gone=(e,ms,delay=0)=>e.animate([{opacity:getComputedStyle(e).opacity},{opacity:0}],{duration:ms,delay,easing:'ease-out',fill:'both'}),sec=l.closest('.open');
  main.querySelectorAll('.lp img').forEach(m=>{if(inSight(m)){m.loading='eager';m.decoding='sync'}});
  // where the sleeve lies with its front up, whichever side is up now
  l.classList.add('atonce');l.classList.remove('over');const n=l.getBoundingClientRect(),s=sleeve.getBoundingClientRect();if(back)l.classList.add('over');l.offsetWidth;l.classList.remove('atonce');l.offsetWidth;
  // its colour and the shade over it go onto a sheet of their own behind it, which can fade: a background with a gradient can't
  const sheet=document.createElement('i');sheet.style.cssText='position:absolute;inset:0;z-index:-1';sheet.style.background=getComputedStyle(sec).background;sec.style.position='relative';sec.style.isolation='isolate';sec.style.background='none';sec.prepend(sheet);
  gone(g.firstChild,260);gone(sheet,260);
  for(const e of[...g.lastChild.children].filter(e=>e!=sec))gone(e,260);for(const e of sec.querySelectorAll('.wrap>:not(.gate)'))gone(e,180);for(const e of sec.children)if(!e.contains(l)&&e!=sheet)gone(e,180);
  if(s.bottom<66||s.top>innerHeight){setTimeout(()=>g.remove(),270);return}
  l.turn=(l.turn||0)+1;l.classList.add('fly','tuck');if(back){l.classList.add('sealed');l.classList.remove('over');facing(l)}
  if(!t){gone(l,240,200);l.animate([{transform:'none'},{transform:onto({left:s.left+s.width*.1,top:s.top+s.height*.1,width:s.width*.8},n,s)}],{duration:320,delay:120,easing:'ease-in',fill:'forwards'}).finished.finally(()=>g.remove());return}
  const seat=t.closest('.k-fl')||t,lid=seat!=t&&lidOf();if(lid){g.after(lid);lid.animate([{opacity:0},{opacity:1}],{duration:170,easing:'ease-out',fill:'backwards'})}
  const rad=radAt(t);seat.style.visibility='hidden';const late=back?160:140;cornersGo(sleeve,rad,to.width,true,{duration:back?500:440,delay:late,easing:'cubic-bezier(.5,0,.2,1)',fill:'forwards'});
  l.animate([{transform:'none'},{transform:onto(to,n,s)}],{duration:back?500:440,delay:late,easing:'cubic-bezier(.5,0,.2,1)',fill:'forwards'}).finished.finally(()=>{seat.style.visibility='';if(lid)lid.remove();if(t.isConnected)popOut(t.querySelector('.disc'));g.remove()})}
let last='',drawn='',rise=false;
// The frames go up one after another, from the top, all at the same pace however many there are, and swing on their nail for a moment.
// They start when the first few have their pictures, and a frame whose picture isn't there yet holds up those after it. After two and a half seconds the rest go up as they are, and their pictures come in when they arrive.
const swing=[{opacity:0,transform:'translateY(-34px) rotate(-7deg)',easing:'cubic-bezier(.3,.6,.4,1)'},{opacity:1,transform:'translateY(0) rotate(4.5deg)',offset:.42,easing:'ease-in-out'},{transform:'translateY(0) rotate(-2.4deg)',offset:.66,easing:'ease-in-out'},{transform:'translateY(0) rotate(1deg)',offset:.85,easing:'ease-in-out'},{opacity:1,transform:'none'}];
async function hangUp(){if(still())return;const l=[...main.querySelectorAll('.hang li')].map(l=>[l,l.offsetTop,l.offsetLeft]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]).map(q=>q[0]),step=Math.min(60,2100/l.length),t0=performance.now(),enough=new Promise(r=>setTimeout(r,2500));
  const ready=l.map(x=>{x.style.opacity=0;const m=x.querySelector('img');if(!m)return;m.loading='eager';return m.decode().catch(()=>{})});await Promise.race([Promise.all(ready.slice(0,6)),enough]);let next=t0+80;
  for(const[i,x]of l.entries()){await Promise.race([ready[i],enough]);const now=performance.now(),at=Math.max(next,now);next=at+step;x.style.opacity='';x.animate(swing,{duration:950,delay:at-now,fill:'backwards'})}}
// In The Listening Room a picture that takes its time comes in softly.
main.addEventListener('load',e=>{const m=e.target;if(m.matches?.('#pair :is(img:not(.r-all),image)')&&!still())m.animate([{opacity:0},{opacity:1}],{duration:320,easing:'ease-out'})},true);
const eye=new IntersectionObserver(l=>l.forEach(x=>x.target.classList.toggle('away',!x.isIntersecting))); // the drive rests while it is off screen
// The newest letter opens out of its card on the front page into its place on the wall, and folds back into it. The browser takes a picture of the page before and after and moves the letter from one to the other; where it can't, the page just changes.
let unfolding=false;const firstUp={};
const onShow=e=>{const r=e?.getBoundingClientRect();return r&&r.width&&r.bottom>70&&r.top<innerHeight-60&&r.right>20&&r.left<innerWidth-20?e:null};
const paper=(h,side,id)=>{if(side=='a-sides'||side=='b-sides'){const a=main.querySelector(`#flip [data-s=${side[0]}] .rows a`);return onShow(h=='home'?a?.querySelector('.cover'):[...main.querySelectorAll('.sl-rows a')].find(x=>where(x)==id)?.querySelector('.cover'))}const boot=side=='bootlegs';return h=='home'?onShow(main.querySelector(boot?'a.slip.boot .cover':'a.slip:not(.boot)')):h==side?onShow(boot?main.querySelector('.pressings .cover'):id?[...main.querySelectorAll('.mailrow>.letter')].find(e=>e.dataset.item==id):main.querySelector('.mailrow>.letter')):main.querySelector('.note .pane:not(.nb) .letter')};
// Every other change of page moves too: one that leads further comes in from the right over the page before, going back takes it away again, and the bar at the foot, the menu and the foot of the page change it softly in place.
// A sleeve that is opened or put back has its own way (grow, goHome), and so have a swipe and the places on the front page, which scroll.
const homey=h=>['home','albums','contact','about'].includes(h),gated=h=>albums.some(a=>a.id==h)||/^(rec|post|day)-/.test(h);let via='';
document.addEventListener('click',e=>{via=e.target.closest?.('#tabs,#menu,footer,header .logo')?'soft':''},true);
// Takes the picture, lets f change the page, and plays kind. one and two are the same thing before and after.
function turnPage(kind,f,one,two){unfolding=true;const k=['turns','t-'+kind],name=kind=='letter'?'letter':'pill';root.classList.remove('t-letter','t-push','t-back','t-soft','t-swap');root.classList.add(...k);if(one)one.style.viewTransitionName=name;let b=null;
  const t=document.startViewTransition(()=>{if(one)one.style.viewTransitionName='';try{if($('menu').open&&kind!='swap')$('menu').close();f()}finally{unfolding=false}b=one&&two?.();if(b)b.style.viewTransitionName=name}),me=turnPage.now=t;
  t.ready.catch(()=>{});t.updateCallbackDone.catch(()=>{});t.finished.catch(()=>{}).then(()=>{if(b)b.style.viewTransitionName='';if(turnPage.now==me&&!unfolding)root.classList.remove(...k)})}
const canTurn=()=>!unfolding&&!still()&&!!document.startViewTransition&&!document.hidden;
function unfold(){const h=where(),was=last,note=x=>x.startsWith('note-');if(!was||was==h||swiped||pulledTo!==null||shift||state!='ok'||!canTurn()||homey(was)&&homey(h)||document.querySelector('dialog[open]:not(#menu)'))return false;
  const at=history.state?.id,back=own&&at!=entry&&spots[at]?.h==h||parentOf(was)==h;if(from?.h==h&&gated(h)||back&&main.querySelector('.open .gate'))return false;
  const two=[h,was].find(x=>x=='a-sides'||x=='b-sides');root.classList.toggle('t-small',!!two);if(two&&(h=='home'||was=='home')){if(was=='home')firstUp[two]=where(main.querySelector(`#flip [data-s=${two[0]}] .rows a`)||main);const id=firstUp[two],one=paper(was,two,id);if(id&&one&&!$('menu').open){turnPage('letter',render,one,()=>paper(h,two,id));return true}}
  const side=[h,was].find(x=>leaves.includes(x));if(side&&(h=='home'||was=='home'||note(was)&&h=='fan-mail')){const id=note(was)?got.letters.find(x=>is(x,was.slice(5)))?.id:'',one=paper(was,side,id);if(one&&!$('menu').open){turnPage('letter',render,one,()=>paper(h,side,id));return true}}
  turnPage(via||(back?'back':'push'),render);via='';return true}
// A choice on a page, such as whose letters to show, changes what is under it without moving the page.
function swap(f,pill){const one=pill&&!main.querySelector('.sliding')&&main.querySelector(pill);if(canTurn())turnPage('swap',f,one||null,()=>main.querySelector(pill));else f()}
// The page a sleeve is taken from stays a moment while the sleeve grows, and melts away.
function melt(id){const b=behindOf.get(id);if(!b||still())return;const g=document.createElement('div'),box=document.createElement('div');g.className='going'+(b.y>60?' past':'');g.inert=true;g.setAttribute('aria-hidden','true');box.style.top=b.top-b.y+'px';box.append(...b.nodes);g.append(box);main.after(g);for(const[e,x]of b.rows)e.scrollLeft=x;
  g.animate([{opacity:1},{opacity:0}],{duration:240,easing:'ease-out',fill:'forwards'}).finished.finally(()=>{if(box.contains(b.nodes[0]))box.replaceChildren();g.remove()})}
function render(){if(web&&location.pathname=='/listening-room')history.replaceState(history.state,'','/music-wall'); // a page that was there for a day
  if(unfold())return;if($('menu').open&&!unfolding&&last&&where()!=last)lower($('menu'));run=null;award();const aside=pulledTo,step=shift;pulledTo=shift=null;if(aside!==null){if(slidOff)swiped=true;slidOff=false}
  const g=where(),h={blog:'a-sides',diary:'b-sides'}[g]||g, a=albums.find(x=>x.id==h), moved=h!=last;
  let spot=null; // set when this is a page to come back to, not one that was just opened
  const before0=entry;
  if(own){if(!history.state?.id)history.replaceState({id:newId()},'');const id=history.state.id;if(id!=entry){keep();entry=id;spot=spots[id]?.h==h?spots[id]:null}}
  if(spot&&!last){({cur,side,fan}=spot);Object.assign(tour,spot.tour);Object.assign(seen,spot.seen)}
  if(moved&&!spot&&leaves.includes(h)){Object.assign(seen,few);opened.clear()}
  if(moved&&h=='crate'&&(own||!dig.seed))Object.assign(dig,spot?.dig?.seed?{q:'',...spot.dig}:newDeal());if(moved)seekOn=h=='crate'&&!!dig.q;
  if(moved){rolled={...spot?.rolled};atlas={town:'',pin:'',...spot?.map};track=spot?spot.track:null;genre=spot?spot.genre||null:h=='a-sides'?want:null}want=null;if(picked&&picked.h!=h)picked=null;
  const go=moved&&last&&!still()&&!swiped,f=go&&from?.h==h?from:null,was=moved?albums.findIndex(x=>x.id==last):-1,left=go&&!f&&last;if(moved){opening=!spot&&!swiped&&!step&&!still();quietTill=performance.now()+700}from=null;swiped=false;
  let crate=f?.belt?main.querySelector('.crate'):null;const sx=crate?.querySelector('.belt').scrollLeft,top=crate?.getBoundingClientRect().top;
  if(was>=0&&!a)cur=was;
  const html=links(a?pages.album(a):h.startsWith('rec-')?pages.record(h.slice(4)):h.startsWith('day-')?pages.day(h.slice(4)):h.startsWith('note-')?pages.letter(h.slice(5)):h=='a-sides'?pages.blog():h.startsWith('post-')?pages.post(h.slice(5)):h=='b-sides'?pages.diary():h=='credits'?pages.credits():h=='nasa-on-tour'?pages.tour():leaves.includes(h)?pages.pair():h=='on-location'?area():h=='crate'?pages.crate():h=='release-calendar'?pages.calendar():yearOf(h)!=null?pages.yearEnd(yearOf(h)):walls.includes(h)?(web&&previewsGo(),pages.trio()):h=='studio'?pages.studio():h=='visitors'&&own&&!web?pages.visitors():h=='replies'&&own&&!web?pages.replies():isLost(h)?pages.lost():pages.home());
  const same=html===drawn,old=!same&&left&&(spot||parentOf(last)==h)&&main.querySelector('.open .gate')?takeAway(aside):null;if(aside!==null)putDown();if(moved&&own)behindOf.delete(entry);if(!same){if(moved&&last&&!old&&!step&&history.state?.up==before0&&before0&&before0!=entry){leaveUnder(before0);if(crate)crate=crate.cloneNode(true)}main.innerHTML=drawn=html;chart();if(opening)main.querySelector('.open .gate')?.classList.remove('slid');discsGo(true);for(const i of['road','bus'])if($(i))eye.observe($(i));if($('sig')){sign();if(!writing&&!wrote)pen.observe($('sig'))}settleSticker();deal()}
  {const inA=x=>albums.some(a=>a.id==x)?'albums':x;document.querySelectorAll('#menu-l a').forEach(n=>[inA(h),h.startsWith('post-')?'a-sides':h.startsWith('day-')?'b-sides':h.startsWith('rec-')?inA(findRecord(h.slice(4))?.album):walls.includes(h)?'music-wall':h].includes(where(n))?n.setAttribute('aria-current','page'):n.removeAttribute('aria-current'))}
  if(opening&&state!='wait'){opening=false;slideOut(f?400:220)}
  $('stuck').hidden=state!='slow';
  if(!same){place();fitAll();rollBack();longMail()}
  if(state=='ok'&&cnIs()&&!main.querySelector('[data-cn]'))history.replaceState(history.state,'',location.pathname+location.hash);if($('slim')){slimAt=null;slimSay()}titleDrop(moved);if($('road'))weatherGo();
  if($('ns')){spinSay();firstGo()}else spinStop();if(state=='ok'&&(moved||!partied))party();
  lay();bring();skyTop();
  if(step&&moved&&main.querySelector('.open .gate'))carry(step);
  else if(f&&main.querySelector('.open .gate')){if(!crate)melt(before0);scrollTo(0,0);grow(f,crate,sx,top)}else if(old){scrollTo(0,spot?.y||0);goHome(old,left)}
  if(spot)hold=spot.y;else if(moved){hold=null;const o={behavior:same&&homey(last)&&!still()?'smooth':'auto'};if(h=='contact'||h=='albums')$(h=='contact'?'contact-s':'albums-list').scrollIntoView(o);else if(last&&!step)scrollTo({top:0,...o})}
  {const near=same&&homey(last)&&homey(h)&&!still();last=h;if(hold!==null)scrollTo({top:hold,behavior:near?'smooth':'auto'})}if(hold!==null){if(state!='wait')hold=null}
  {const m=document.querySelector('#menu-l [aria-current]'),w=m?where(m):h,t=h=='albums'?'albums':['home','crate','music-wall'].includes(w)?w:w=='albums'?'albums':'menu';document.querySelectorAll('#tabs>*').forEach(e=>{const on=e.dataset.tab==t;e.classList.toggle('on',on);on&&e.href?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current')})}
  {const n=nowOn(h);$('now-b').hidden=!n;$('now-b').lastChild.textContent=n;$('now-b').setAttribute('aria-label',`${n}. Back to the top`)}
  $('say-b').hidden=!mail||edit||!h.startsWith('post-')||!sayTo(); // a B-Side is short: its button is beside Share
  $('back-b').hidden=!parentOf(h)&&!(h=='studio'&&before());document.querySelector('header').classList.toggle('sub',!$('back-b').hidden);
  if(moved)rise=h=='music-wall'&&!spot;if(rise&&state!='wait'){rise=false;hangUp()}
  ttlAll();settle(h);books();needle();window.claude?.seen?.();
  if(moved&&own&&!web&&['studio','visitors'].includes(h))openLog();
}
// Which part of the collection this page belongs to, for "Now on" at the top.
const nowOn=h=>yearOf(h)!=null?'Year-End Chart':h.startsWith('note-')?'Fan Mail':h.startsWith('post-')?'A-Sides':h.startsWith('day-')?'B-Sides':h.startsWith('rec-')?albums.find(a=>a.id==findRecord(h.slice(4))?.album)?.name||'':albums.find(a=>a.id==h)?.name||{'a-sides':'A-Sides','b-sides':'B-Sides','nasa-on-tour':'NASA on Tour','fan-mail':'Fan Mail',bootlegs:'Bootlegs',crate:'The Crate','release-calendar':'Release Calendar','on-location':'On Location','music-wall':room,'top-artists':room,'top-songs':room,credits:'Credits',visitors:'Visitors',replies:'Replies'}[h]||'';
addEventListener('hashchange',render);
$('hop').onclick=e=>{e.preventDefault();$('main').scrollIntoView();$('main').focus({preventScroll:true})}; // not an address: the part after # is a page here
if(own){
  history.scrollRestoration='manual';addEventListener('popstate',()=>{leaving=0;if($('view').open&&!history.state?.photo)$('view').close();if($('al').open&&!history.state?.photo)hangBack();render()});
  if(web)document.querySelectorAll('header a[href^="#"],footer a[href^="#"],#tabs a').forEach(a=>a.href=url(where(a)));
  document.addEventListener('click',e=>{const a=e.target.closest(web?'a[href^="/"],a[href^="#"]:not(#hop)':'a[href^="#"]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();if('up' in a.dataset)up(where(a));else if(where(a)!=where())visit(a.getAttribute('href')[0]=='#'?url(where(a))||'/':a.href,!!a.closest('.along,.shots .turn'))});
}

/* ---------- pages side by side: Fan Mail and Bootlegs, and the music wall with its two charts ---------- */
// The addresses of one set open the same page, each at its own side. Going across swaps the address without a new place in the history, so Back still leads out.
const leaves=['fan-mail','bootlegs'];let post=0,landing=0; // post is the side shown on the front page
const deckOf=h=>[leaves,walls].find(l=>l.includes(h));
const slides=()=>$('pair')||$('post');
const sized=new ResizeObserver(()=>{const b=slides();if(!b||!main.contains(b))return;if(b.wide!=b.clientWidth){b.wide=b.clientWidth;if(!tow?.on&&!gliding)b.scrollTo({left:sideOf(b)*b.wide,behavior:'instant'})}if(b.id=='pair')tall(b)}); // photos, typefaces and turning the phone change how tall a side is
// The three pages of The Listening Room hold a hundred pictures. The page on screen gets its own first, and the others follow when those are in, the nearest first.
// A swipe doesn't wait for that. With a data saver on, the others only come with the swipe.
let bringing=null;
const pictures=x=>{const l=[...x.querySelectorAll('[data-src],[data-href]')];for(const e of l)for(const k of['srcset','src','href'])if(e.dataset[k]){e.setAttribute(k,e.dataset[k]);delete e.dataset[k]}return l};
const arrived=l=>Promise.all(l.filter(e=>e.getBoundingClientRect().top<innerHeight*1.5).map(e=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=e.getAttribute('src')||e.getAttribute('href')})));
async function bring(){const b=$('pair'),me=bringing={};if(!b?.querySelector('[data-src],[data-href]'))return;const i=sideOf(b);
  for(const x of[...b.children].map((x,k)=>[Math.abs(k-i),x]).sort((p,q)=>p[0]-q[0]).map(q=>q[1])){if(bringing!=me||!b.isConnected)return;await arrived(pictures(x));if(navigator.connection?.saveData)return}}
const bringAll=()=>{const b=$('pair');if(b){bringing=null;pictures(b)}};
const sideOf=b=>b.id=='pair'?Math.max(0,deckOf(where())?.indexOf(where())??0):post;
const across=b=>b.clientWidth?Math.max(0,Math.min(b.children.length-1,b.scrollLeft/b.clientWidth)):0;
function tall(b){if(b.scrollTop)b.scrollTop=0;const p=across(b),i=Math.floor(p),x=b.children[i],y=b.children[i+1]||x;b.style.height=Math.round(x.offsetHeight*(1-p+i)+y.offsetHeight*(p-i))+'px'}
function glide(b){const p=across(b),i=Math.round(p);b.parentNode.style.setProperty('--p',p.toFixed(3));if(b.id=='pair')tall(b);
  main.querySelectorAll('[data-slide]').forEach(x=>{const on=String(+x.dataset.slide==i);if(x.getAttribute('aria-pressed')!=on)x.setAttribute('aria-pressed',on)});return i}
const wake=(b,i)=>{[...b.children].forEach((x,k)=>{x.inert=k!=i});if(b.id=='pair'&&i==1&&!spins.artists.raf)turnSet('artists')};
function lay(){const b=slides();if(!b)return;if(tow?.on&&b.dataset.on)return;const i=gliding?gliding.to:sideOf(b);if(gliding&&b.dataset.on)return;const late=!!gliding;stay();tow=null;clearTimeout(landing);if(late)landing=setTimeout(docked,140);if(!b.dataset.on){b.dataset.on=1;b.wide=b.clientWidth;for(const z of b.closest('.fans')?[b.closest('.fans')]:[b.previousElementSibling,b])swipeFrom(z);sized.disconnect();for(const x of b.children)sized.observe(x)}
  if(Math.abs(across(b)-i)>.01)b.scrollTo({left:i*b.clientWidth,behavior:'instant'});wake(b,i);glide(b)}
// The page does the last stretch itself. Left to the browser, an iPhone could come to rest between two sides, because their heights change on the way.
let gliding=null;
const stay=()=>{if(gliding)cancelAnimationFrame(gliding.raf);gliding=null};
function slideTo(i){const b=slides();if(!b)return;bringAll();stay();clearTimeout(landing);i=Math.max(0,Math.min(b.children.length-1,i));b.style.scrollSnapType='none';const from=b.scrollLeft,way=i*b.clientWidth-from,done=()=>{gliding=null;b.scrollLeft=i*b.clientWidth;glide(b);docked()};
  if(calm()||Math.abs(way)<1)return done();
  const ms=Math.min(420,220+Math.abs(way)*.4),g=gliding={to:i,raf:0},t0=performance.now(),step=t=>{if(gliding!=g)return;if(!b.isConnected)return stay();const k=Math.min(1,Math.max(0,(t-t0)/ms));if(k==1)return done();b.scrollLeft=from+way*(1-(1-k)**3);g.raf=requestAnimationFrame(step)};g.raf=requestAnimationFrame(step)}
function docked(){const b=slides();if(!b||tow?.on||gliding)return;const p=across(b),i=Math.round(p);if(Math.abs(p-i)*b.clientWidth>1.5)return slideTo(i);b.style.scrollSnapType='';wake(b,i);if(b.id=='post'){post=i;return}
  const l=deckOf(where()),h=l?.[i];if(!h||where()==h)return;
  const bar=b.previousElementSibling,y=bar.getBoundingClientRect().top+scrollY-(document.querySelector('.ed:not([hidden])')?.offsetHeight||0);
  history.replaceState(history.state,'',url(h));last=h;hold=null;render();if(scrollY>y)scrollTo({top:y,behavior:'instant'})}
// A finger on a row stops it where it is. In here the row is moved by the page too, so that the row and the sides never both answer: it goes first, and once it can go no further a swipe turns to the other side.
main.addEventListener('touchstart',e=>rollStop(e.target.closest?.('[data-strip]')),{passive:true});
// A finger moves the sides from anywhere in the block: the sides, the names above them, and on the front page NASA with her treats.
// One swipe goes one side further, never two, and always ends on a whole one. Up and down is left to the page.
let tow=null;
function swipeFrom(zone){
  zone.addEventListener('touchstart',e=>{const b=slides(),t=e.touches[0],n=main.querySelector('[data-slide]').getBoundingClientRect();
    if(tow?.on){letGo(0);return}
    tow=!b||edge||e.touches.length>1||e.target.closest(rails)||(!b.contains(e.target)&&n.top>innerHeight)?null:{x:t.clientX,y:t.clientY,on:false,row:e.target.closest('[data-strip]')}},{passive:true});
  zone.addEventListener('touchmove',e=>{const b=slides();if(gripped&&!tow?.on)tow=null;if(!tow||!b)return;const t=e.touches[0];
    if(!tow.on){const dx=t.clientX-tow.x,dy=t.clientY-tow.y;if(Math.hypot(dx,dy)<6)return;if(Math.abs(dx)<=Math.abs(dy)||!e.cancelable){tow=null;return}
      const q=tow.row;if(q&&(dx<0?q.scrollLeft<q.scrollWidth-q.clientWidth-2:q.scrollLeft>2)){q.style.scrollSnapType='none';Object.assign(tow,{on:true,x:t.clientX,was:rowAt(q).i,from:q.scrollLeft,at:e.timeStamp,d:0})}
      else{tow.row=null;const side=gliding?gliding.to:Math.round(across(b));stay();clearTimeout(landing);bringAll();Object.assign(tow,{on:true,x:t.clientX,side,from:b.scrollLeft,at:e.timeStamp,d:0});b.style.scrollSnapType='none'}}
    e.preventDefault();tow.d=t.clientX-tow.x;if(tow.row){tow.row.scrollLeft=tow.from-tow.d;return}const w=b.clientWidth;b.scrollLeft=Math.max((tow.side-1)*w,Math.min((tow.side+1)*w,tow.from-tow.d))},{passive:false});
  zone.addEventListener('touchend',e=>{if(!tow?.on){tow=null;return}const d=tow.d,quick=Math.abs(d)/(e.timeStamp-tow.at||1)>.35;letGo(Math.abs(d)>innerWidth*.18||(quick&&Math.abs(d)>16)?-Math.sign(d):0)});
  zone.addEventListener('touchcancel',()=>{if(tow?.on)letGo(0);tow=null})}
const letGo=by=>{const{row,was,side}=tow;tow=null;if(row)rollTo(row,by?pageOf(row,by,was):was);else slideTo(side+by)};
main.addEventListener('scroll',e=>{const b=e.target;if(b.classList?.contains('cal-g'))return monthSay(b);if(b.dataset?.strip){rolled[b.dataset.strip]=rowAt(b).i;rollSay(b)}if(b!=slides())return;glide(e.target);if(gliding||tow?.on)return;clearTimeout(landing);landing=setTimeout(docked,140)},true);

// Shows more of one list, or folds one letter, and leaves the rest of the page as it is, so no picture has to load again.
function redo(k,id){const t=document.createElement('template'),html=links(pages.pair()),at=q=>q.querySelector(`[data-list=${k}]`);t.innerHTML=html;const a=at(main),z=at(t.content),end=q=>q.nextElementSibling?.querySelector('[data-more]')?q.nextElementSibling:null;
  if(id)a.querySelector(`[data-item="${id}"]`).replaceWith(z.querySelector(`[data-item="${id}"]`));
  else{const more=end(z);if(!more)end(a)?.remove();a.append(...[...z.children].slice(a.children.length))}
  discsGo();  drawn=html}

/* ---------- the needle on an A-Side ---------- */
// It touches down when the text comes up, follows the reading, and lifts when the last line has been on screen.
// A text that fits on the screen has nothing to scroll, so it plays by the clock instead, for as long as it takes to read.
const groove={h:'',t:0,secs:0,timer:0,name:''};
function needle(){const s=$('spin'),t=$('groove');clearTimeout(groove.timer);if(!s||!t){groove.h='';return}
  if(groove.h!=last){const p=got.posts.find(x=>is(x,last.slice(5)));if(!p)return;const[m,z]=runs(p).split(':');Object.assign(groove,{h:last,t:0,secs:m*60+ +z,name:p.title})}
  const b=t.getBoundingClientRect(),v=innerHeight,y=scrollY,end=Math.min(b.bottom+y-v*.86,root.scrollHeight-v),start=Math.max(0,Math.min(b.top+y-v*.62,end));let k;
  if(end-start>v*.3)k=(y-start)/(end-start);
  else{if(!groove.t&&b.top<v*.8&&state=='ok')groove.t=Date.now();k=b.bottom<v*.3?1:groove.t?Math.max(.001,(Date.now()-groove.t)/1000/Math.min(60,groove.secs)):0;if(groove.t&&k<1)groove.timer=setTimeout(needle,200)}
  k=Math.max(0,Math.min(1,k));const over=k>=.995,at=Math.round(k*groove.secs),c=n=>`${Math.floor(n/60)}:${String(n%60).padStart(2,'0')}`,say=over?'End of Side A':k?`${c(at)} of ${c(groove.secs)}`:'Scroll to play',name=k?groove.name:'Side A';
  if(k&&!over)s.style.setProperty('--p',k.toFixed(4));s.classList.toggle('rest',!k||over);if($('s-t').textContent!=say)$('s-t').textContent=say;if($('s-n').textContent!=name)$('s-n').textContent=name;main.querySelector('.fin')?.classList.toggle('ready',over)}
addEventListener('scroll',needle,{passive:true});addEventListener('resize',needle);main.addEventListener('load',needle,true); // photos make the text longer as they come in

/* ---------- swiping between records ---------- */
// Follows a sleeve while it turns, so its front is there only when it faces this way, also when it is turned again halfway.
const facing=(l,s=l.querySelector('.turnover>span'))=>{const look=()=>{if(!s.isConnected)return;l.classList.toggle('behind',new DOMMatrix(getComputedStyle(s).transform).a<.1);if(s.getAnimations().length)requestAnimationFrame(look)};look()};
// Turns a sleeve over or back. A record behind it slides in first and is gone before anything turns, and is there again only when the sleeve has stopped.
const atRest=el=>Promise.allSettled(el.getAnimations().map(a=>a.finished)),nextFrames=n=>new Promise(d=>{const f=()=>n--?requestAnimationFrame(f):d();f()});
/* ---------- the records on either side ---------- */
// The open sleeve lies in the middle of three, and the other two look round the edge. p says how far along they are: 0 is at rest, 1 has the one before in the middle, -1 the one after.
// A swipe moves all three with the finger. Then the page of the next one is drawn, its sleeve lies down exactly where it had come to, and it goes on from there, so nothing flashes and nothing loads twice.
const album=()=>albums.find(a=>a.id==where()),besideOf=n=>{const a=album();return a?{h:near(a,n).id}:neighbour(n)};
function faceAt(h){const a=albums.find(q=>q.id==h);if(a)return{front:cover(a,false),rec:albumDisc(a)};if(h.startsWith('rec-')){const x=findRecord(h.slice(4));return x&&faceOf(x,coverSm(x))}
  const p=h.startsWith('post-')?got.posts.find(x=>is(x,h.slice(5))):h.startsWith('day-')?diary().find(x=>is(x,h.slice(4))):null;if(p)return faceOf(p,small(pics(p)[0]));
  return null}
const tileBeside=(n,{front,rec},h)=>`<${h?`a href="#${esc(h)}" draggable="false"`:'button type="button"'} class="beside" data-n="${n}" tabindex="-1" aria-hidden="true"><i class="al-rec"><span class="al-disc">${rec}</span></i><span class="sleeve">${front}</span></${h?'a':'button'}>`;
let three=null,threeAl=null; // {box, l: the open sleeve, on: {-1, 1}, L, R: how far the others are, w: how wide a sleeve is}
const small3=.82,slid0=44; // slid0 is --po, for what is moved from here
// What an item at p looks like: where it lies, how big it is, and how far its record is out.
const lies=(t,p)=>`translateX(${((p<0?-p*t.L:p*t.R)).toFixed(2)}px) scale(${1-(1-small3)*Math.min(1,Math.abs(p))})`,comes=p=>`translateX(${slid0*Math.max(0,1-Math.abs(p))}%)`;
function layOut(t){for(const n of[-1,1]){const e=t.on[n];if(e){Object.assign(e.style,{width:t.w+'px',height:t.w+'px',left:t.x+'px',top:t.y+'px',transform:lies(t,n)})}}return t}
function deal(){const l=main.querySelector('.open .gate');main.querySelectorAll('.beside').forEach(e=>e.remove());three=null;if(!l)return;const box=l.parentNode,on={};
  for(const n of[-1,1]){const h=besideOf(n)?.h,f=h&&faceAt(h);if(!f)continue;box.insertAdjacentHTML('beforeend',links(tileBeside(n,f,h)));on[n]=box.lastElementChild}
  if(!on[-1]&&!on[1])return;const gw=l.offsetWidth,narrow=innerWidth<=760,s=parseFloat(getComputedStyle(l).getPropertyValue('--s'))||0.723,w=gw*s,gap=gw*.052;
  three=layOut({box,l,on,w,x:l.offsetLeft,y:l.offsetTop+(l.offsetHeight-w)/2,L:-gap-small3*w,R:narrow?gw+gap:box.offsetWidth-l.offsetLeft+gap,pitch:Math.min(innerWidth*.8,420)});l.style.transformOrigin='';clearTimeout(soonGet);soonGet=setTimeout(fetchAhead,700)}
// The covers two further on, and the first photos of the next page, are fetched before anyone asks for them. Not with a data saver on.
let soonGet=0;const ahead0=new Set;
function fetchAhead(){if(navigator.connection?.saveData||album())return;const l=[];for(const n of[1,-1,2,-2]){const h=besideOf(n)?.h,x=h?.startsWith('rec-')&&findRecord(h.slice(4)),p=h?.startsWith('post-')?got.posts.find(q=>is(q,h.slice(5))):h?.startsWith('day-')?diary().find(q=>is(q,h.slice(4))):null;if(x){l.push(coverSm(x));if(Math.abs(n)==1)l.push(...photosOf(x).slice(0,2).map(small))}else if(p)l.push(small(pics(p)[0]))}
  for(const id of l)if(id&&!ahead0.has(id)){ahead0.add(id);new Image().src='/_blob/'+id}}
const rests=t=>t===threeAl?[$('al-cap')]:[...t.box.querySelectorAll(':scope>div:not(.gate)'),...[...main.children].filter(q=>!q.contains(t.l)&&inSight(q))],trims=t=>t.l.querySelectorAll('.cue,.peel,.sticker,.peek');
// Lays the three out at p while a finger holds them. A sleeve that shows its back only gives a little: it is turned to its front first.
function hold3(t,p){t.p=p;const l=t.l,k=l.on?.3:1;if(!t.held){t.held=true;l.classList.add(t===threeAl?'out':'slid');t.box.classList.add('hauling');t.fades=rests(t);t.trims=[...trims(t)];l.style.transformOrigin='0 50%';l.getAnimations().forEach(a=>a.finish())}
  l.style.transform=lies(t,p*k);if(!l.on)l.querySelector('.al-disc').style.transform=comes(p);for(const n of[-1,1]){const e=t.on[n];if(!e)continue;e.style.transform=lies(t,n+p);e.querySelector('.al-disc').style.transform=comes(n+p)}
  if(!l.on){for(const e of t.fades)e.style.opacity=Math.max(0,1-2*Math.abs(p));for(const e of t.trims)e.style.opacity=Math.max(0,1-4*Math.abs(p))}}
function free3(t){if(!t.held)return;t.held=false;t.l.style.transform=t.l.style.transformOrigin='';t.l.querySelector('.al-disc').style.transform='';for(const e of[...t.fades,...t.trims])e.style.opacity='';for(const n of[-1,1])if(t.on[n]){t.on[n].style.transform=lies(t,n);t.on[n].querySelector('.al-disc').style.transform=''}t.box.classList.remove('hauling')}
// Goes from p to rest. outAt is how far the record of the sleeve that leaves was out, when it wasn't all the way.
function settle3(t,p,ms,easing,left=0,outAt=null){const l=t.l,go3=(e,at,to,from)=>{const o={duration:ms,easing};e.animate([{transform:lies(t,at)},{transform:lies(t,to)}],o);e.querySelector('.al-disc').animate([{transform:from??comes(at)},{transform:comes(to)}],o)};
  l.style.transformOrigin='0 50%';t.box.classList.add('hauling');const run=t.run=(t.run||0)+1;go3(l,p,0);for(const n of[-1,1])if(t.on[n])go3(t.on[n],n+p,n,n==-left&&outAt!==null?`translateX(${outAt}%)`:null);
  setTimeout(()=>{if(t.run==run&&!t.held){t.box.classList.remove('hauling');l.style.transformOrigin=''}},ms+30)}
function putBack3(t){const p=t.p*(t.l.on?.3:1),q=t.l.on,f=t.fades.map(e=>[e,e.style.opacity]).concat(t.trims.map(e=>[e,e.style.opacity]));free3(t);if(still())return;if(q){t.l.style.transformOrigin='0 50%';t.l.animate([{transform:lies(t,p)},{transform:'none'}],{duration:280,easing:ease}).finished.then(()=>{t.l.style.transformOrigin=''},()=>{});return}settle3(t,p,320,ease);for(const[e,o]of f)if(o!=='')e.animate([{opacity:o},{opacity:1}],{duration:240,easing:'ease-out'})}
// Turns the sleeve to its front again, and waits until it lies there.
async function faceUp(t){const l=t.l;if(l.on){if(t===threeAl)said(false);else{const b=l.querySelector('.turnover');b.setAttribute('aria-label','Turn it over');l.querySelector('.sr').textContent=''}turnOver(l,false)}const t0=performance.now();while(l.isConnected&&l.classList.contains('sealed')&&performance.now()-t0<1300)await nextFrames(1)}
// What the three look like now, for the page that comes after. The pictures go along as they are.
function pack3(t,n){const time=e=>e?.querySelector('.al-disc>*')?.getAnimations()[0]?.currentTime,parts=e=>e&&{front:[...e.querySelector('.sleeve').children].filter(q=>!q.matches('.cue')),rec:e.querySelector('.al-disc>*'),at:time(e)};return{n,p:t.p||0,out:t.held?null:out(t.l),mid:parts(t.on[n]),side:parts(t.l)}}
function unpack(t,k){const put=(e,q)=>{if(!e||!q)return;const s0=e.querySelector('.sleeve'),cue=s0.querySelector('.cue');s0.replaceChildren(...q.front,...cue?[cue]:[]);if(q.rec){e.querySelector('.al-disc').replaceChildren(q.rec);const a=q.rec.getAnimations()[0];if(a&&q.at)a.currentTime=q.at}};put(t.l,k.mid);put(t.on[-k.n],k.side)}
let shift=null,stepping=false; // what the next page takes over from this one
async function stepTo(n){const t=three,to=besideOf(n)?.h;if(!to||stepping)return;const d=outOf();if(d&&beside()==run)d.h=to;if(!t||still()){if(t)free3(t);return go(to,true)}
  if(t.l.on||t.l.classList.contains('sealed')){stepping=true;if(t.held)putBack3(t);await faceUp(t);stepping=false;if(three!==t)return;t.p=0}
  const r=t.l.getBoundingClientRect(),sec=t.box.closest('.open');if(!t.held)t.p=0;shift={...pack3(t,n),y:r.bottom>90&&r.top<innerHeight-40?scrollY:0,bg:getComputedStyle(sec).backgroundColor};go(to,true)}
function carry(k){const t=three,sec=main.querySelector('.open');scrollTo(0,k.y);if(!t)return;unpack(t,k);const flick=k.p!=0,ms=flick?400:480;settle3(t,k.n+k.p,ms,flick?'cubic-bezier(.2,.7,.2,1)':'cubic-bezier(.45,.05,.15,1)',k.n,k.out);
  if(getComputedStyle(sec).backgroundColor!=k.bg)sec.animate([{backgroundColor:k.bg},{}],{duration:ms*.8,easing:'ease-out'});fade(rests(t),300,flick?70:170);fade(t.l.querySelectorAll('.cue,.peek'),200,ms-140)}
// One finger, or the mouse on a sleeve. Up and down is left to the page (touch-action).
let haul=null,hauled=false;
// A finger on the record. Held still on a record that is out and turning, a finger (or the mouse) stops it, as it would a real one. Moved round, the record turns with it, backwards too, and let go it picks up speed again.
// A swipe or a scroll moves sooner than the record takes to stop, so neither is in its way. Only the record of an opened page and Kody's own on the front page do this: the ones in lists are links.
let scratch=null,rubbed=0;
main.addEventListener('pointerdown',e=>{if(scratch){clearTimeout(scratch.t);if(scratch.on)return;scratch=null}if(!e.isPrimary||e.button||calm())return;const d=e.target.closest('.gate.slid:not(.tuck):not(.over) .al-disc,.signed .disc');if(!d||d.closest('.beside'))return;
  const a=d.firstElementChild?.getAnimations().find(a=>a.animationName=='spin'),r=d.getBoundingClientRect();if(!a||Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)>r.width/2)return;
  const s=scratch={d,a,id:e.pointerId,x:e.clientX,y:e.clientY,on:false,v:0};
  s.t=setTimeout(()=>{if(scratch!=s||!d.isConnected)return;const r=d.getBoundingClientRect();s.cx=r.left+r.width/2;s.cy=r.top+r.height/2;s.ang=Math.atan2(s.y-s.cy,s.x-s.cx);s.per=+a.effect?.getComputedTiming().duration||5000;
    try{s.at=(+a.currentTime||0)%s.per+s.per*1e4;a.playbackRate=1;a.pause()}catch{scratch=null;return}s.on=true;s.pt=performance.now();haul=null;edge=null;d.classList.add('rub');getSelection()?.removeAllRanges()},230)});
addEventListener('pointermove',e=>{const s=scratch;if(!s||e.pointerId!=s.id)return;if(!s.on){if(Math.hypot(e.clientX-s.x,e.clientY-s.y)>8){clearTimeout(s.t);scratch=null}return}
  const ang=Math.atan2(e.clientY-s.cy,e.clientX-s.cx);let da=ang-s.ang;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;s.ang=ang;const dt=e.timeStamp-s.pt;s.pt=e.timeStamp;if(dt>0)s.v=s.v*.5+da/dt*.5;
  s.at+=da/(2*Math.PI)*s.per;try{s.a.currentTime=s.at}catch{}});
for(const k of['pointerup','pointercancel'])addEventListener(k,e=>{const s=scratch;if(!s||e.pointerId!=s.id)return;clearTimeout(s.t);scratch=null;if(!s.on)return;rubbed=performance.now();s.d.classList.remove('rub');
  // it comes away at the speed of the finger, and is back at its own within a second
  const from=Math.max(-4,Math.min(4,e.timeStamp-s.pt>90?0:s.v*s.per/(2*Math.PI))),t0=performance.now();
  const up=now=>{if(!s.d.isConnected||scratch?.a==s.a)return;const k=Math.min(1,(now-t0)/900),rate=from+(1-from)*(1-(1-k)**3);try{s.a.playbackRate=Math.abs(rate)<.02?.02:rate;if(!k)s.a.play()}catch{return}if(k<1)requestAnimationFrame(up);else s.a.playbackRate=1};up(t0)});
document.addEventListener('touchmove',e=>{if(scratch?.on&&e.cancelable)e.preventDefault()},{capture:true,passive:false});
addEventListener('contextmenu',e=>{if(scratch&&e.target.closest?.('.al-disc,.signed .disc'))e.preventDefault()});
// A record's title lands a letter at a time when the record is opened, and is plain text again once the last one is down. If the page is drawn again meanwhile, it carries on from where it was.
var titleAt=null;
function titleDrop(moved){const h=main.querySelector('.open h1'),here=where();if(moved)titleAt=h&&web&&!calm()?{h:here,t:performance.now()}:null;if(!h||!titleAt||titleAt.h!=here||h.children.length)return;
  const t=h.textContent,past=performance.now()-titleAt.t,n=[...t].length;if(!t.trim()||n>48||past>160+n*34+440){titleAt=null;return}
  let i=0;h.setAttribute('aria-label',t);h.style.setProperty('--o',-Math.round(past)+'ms');h.innerHTML=t.split(/(\s+)/).map(w=>/^\s*$/.test(w)?w&&' ':`<span class="w" aria-hidden="true">${[...w].map(c=>`<span class="ch" style="--i:${i++}">${esc(c)}</span>`).join('')}</span>`).join('');
  h.lastElementChild?.lastElementChild?.addEventListener('animationend',()=>{if(h.isConnected&&h.querySelector('.ch')){h.textContent=t;h.removeAttribute('aria-label')}titleAt=null},{once:true})}
// Pulling the front page down: a record comes out of the top and turns faster the further it is pulled. Letting go sends it back up.
var tug={y0:null,d:0,a:0,on:0};
function pullEl(){let e=$('pull');if(!e){e=document.createElement('div');e.id='pull';e.setAttribute('aria-hidden','true');e.innerHTML=`<svg viewBox="0 0 400 400">${black}<circle cx="200" cy="200" r="92" fill="#f28b9d"/><path fill="#fff6ea" d="M150 196h100v8H150z"/><circle cx="200" cy="200" r="10" fill="#26140c"/></svg>`;document.body.append(e)}return e}
function pullStep(){if(!tug.on)return;const e=pullEl();tug.a=(tug.a+tug.d*.22)%360;e.style.transform=`translate(-50%,${tug.d.toFixed(1)}px)`;e.firstChild.style.transform=`rotate(${tug.a.toFixed(1)}deg)`;requestAnimationFrame(pullStep)}
addEventListener('touchstart',e=>{tug.y0=where()=='home'&&scrollY<=0&&e.touches.length==1&&!calm()&&!document.querySelector('dialog[open]')&&!$('intro')?e.touches[0].clientY:null},{passive:true});
addEventListener('touchmove',e=>{if(tug.y0==null)return;const d=scrollY>0?0:Math.max(0,e.touches[0].clientY-tug.y0);tug.d=Math.min(150,d*.55);if(tug.d>2&&!tug.on){tug.on=1;requestAnimationFrame(pullStep)}},{passive:true});
function pullEnd(){tug.y0=null;if(!tug.on)return;tug.on=0;const e=pullEl(),from=e.style.transform;tug.d=0;e.style.transform='translate(-50%,0)';e.animate([{transform:from},{transform:'translate(-50%,0)'}],{duration:460,easing:'cubic-bezier(.3,1.45,.5,1)'});e.firstChild.animate([{},{transform:`rotate(${(tug.a+220).toFixed(1)}deg)`}],{duration:460,easing:'ease-out'})}
addEventListener('touchend',pullEnd,{passive:true});addEventListener('touchcancel',pullEnd,{passive:true});
// Her tail at the treat jar wags for a while after each treat, and faster the more she has had today.
var tailT=0;
function tailGo(){const t=$('t-tail');if(!t)return;t.style.setProperty('--wag',Math.max(.1,.36-.026*ate.n).toFixed(3)+'s');t.classList.add('on');clearTimeout(tailT);tailT=setTimeout(()=>$('t-tail')?.classList.remove('on'),2600)}
// One record a day is a limited pressing, on coloured vinyl: which one, and in what colour, comes from the date, so everyone finds the same one.
function rareHere(){const l=playlist().filter(q=>q.h.startsWith('rec-')&&!q.h.includes('-loose-')).map(q=>q.h).sort();return l.length?l[pickOf('limited '+today(),l.length)]:''}
function rareIs(){const h=rareHere();return!!h&&where(null,h)==where()}
function rareHue(){return[0,140,200,260,320][pickOf('colour '+today(),5)]}
// Midnight on New Year's Eve, by the visitor's own clock: whoever has the site open then, or opens it in the half hour after, gets fireworks over the whole page and the new year in big figures. Once a visit; a tap ends it.
var nyT=0;
function nyWatch(){if(!web)return;const n=new Date(),y=n.getFullYear(),next=new Date(y+1,0,1),ms=next-n;clearTimeout(nyT);
  if(n.getMonth()==0&&n.getDate()==1&&n.getHours()==0&&n.getMinutes()<30)return newYear(y);if(ms<2e9)nyT=setTimeout(nyWatch,ms+150)}
function newYear(y){let seen;try{seen=sessionStorage.getItem('ny')==y;sessionStorage.setItem('ny',y)}catch{}if(seen||$('ny')||document.hidden)return;
  const o=document.createElement('div');o.id='ny';o.setAttribute('role','status');o.innerHTML=`<canvas aria-hidden="true"></canvas><div><b>Happy New Year</b><span>${y}</span><small>From Kody and NASA</small></div>`;document.body.append(o);requestAnimationFrame(()=>o.classList.add('on'));
  const end=()=>{o.classList.remove('on');setTimeout(()=>o.remove(),650)};o.onclick=end;setTimeout(end,calm()?6000:14000);if(calm())return;
  const c=o.firstChild,x=c.getContext('2d'),k=Math.min(2,devicePixelRatio||1),inks=['#f28b9d','#ffe3a6','#a8d5ec','#d9435f','#fff6ea','#f6b26b'],bits=[],ups=[];let W=0,H=0,last=performance.now(),due=0,t0=last;
  const size=()=>{W=o.clientWidth;H=o.clientHeight;c.width=W*k;c.height=H*k;x.setTransform(k,0,0,k,0,0)};size();
  const step=now=>{if(!o.isConnected)return;if(o.clientWidth!=W||o.clientHeight!=H)size();const dt=Math.min(.05,(now-last)/1000);last=now;x.clearRect(0,0,W,H);
    if(now>due&&now-t0<12000){due=now+260+Math.random()*420;ups.push({x:W*(.12+Math.random()*.76),y:H+10,vy:-(H*.9+Math.random()*H*.35),to:H*(.14+Math.random()*.32),ink:inks[Math.floor(Math.random()*inks.length)]})}
    for(let i=ups.length-1;i>=0;i--){const u=ups[i];u.y+=u.vy*dt;x.fillStyle=u.ink;x.fillRect(u.x-1.5,u.y,3,14);if(u.y<=u.to){ups.splice(i,1);const n=46+Math.floor(Math.random()*30),sp=110+Math.random()*130;for(let j=0;j<n;j++){const a=j/n*Math.PI*2,v=sp*(.55+Math.random()*.6);bits.push({x:u.x,y:u.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,ink:Math.random()<.2?'#fff6ea':u.ink})}}}
    for(let i=bits.length-1;i>=0;i--){const b=bits[i];b.vx*=1-1.4*dt;b.vy=b.vy*(1-1.4*dt)+150*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt*.62;if(b.life<=0){bits.splice(i,1);continue}x.globalAlpha=Math.min(1,b.life*1.6);x.fillStyle=b.ink;x.beginPath();x.arc(b.x,b.y,2.4,0,7);x.fill()}
    x.globalAlpha=1;requestAnimationFrame(step)};requestAnimationFrame(step)}
addEventListener('visibilitychange',()=>{if(!document.hidden)nyWatch()});setTimeout(nyWatch,1500);
// The tips jar: a tap and she comes and rolls over.
addEventListener('click',e=>{if(!e.target.closest?.('[data-tips]'))return;if(calm())tellTill('She rolled over. Take her word for it.');else trick('roll')});
// What falls on the road, petals or leaves or snow, gets out of the way of a finger or the mouse.
var shooT=0;
addEventListener('pointermove',e=>{const road=e.target.closest?.('#road');if(!road||shooT||calm())return;shooT=requestAnimationFrame(()=>{shooT=0;const sv=road.querySelector('svg'),k=sv?(sv.viewBox.baseVal.width||640)/sv.getBoundingClientRect().width:1;
  for(const p of road.querySelectorAll('.drift g>*')){const b=p.getBoundingClientRect(),dx=b.left+b.width/2-e.clientX,dy=b.top+b.height/2-e.clientY,d=Math.hypot(dx,dy);if(d>64||!d)continue;const push=((64-d)*.7+16)*k;p.style.translate=`${(dx/d*push).toFixed(1)}px ${(dy/d*push).toFixed(1)}px`;clearTimeout(p.shoo);p.shoo=setTimeout(()=>p.style.translate='',700)}})},{passive:true});
// An A-Side that was written in Chinese first keeps that text beside the English one (`cn`: its title and body), and a button on its page turns the page to it and back. The page opens in English.
// Which of the two is showing is in the address (?lang=zh), so a link copied or shared from the Chinese page opens in Chinese, and Back and Forward remember it.
function cnIs(){return web&&new URLSearchParams(location.search).get('lang')=='zh'}
function cnOf(p){const c=p?.cn;return c&&typeof c.body=='string'&&c.body.trim()?{title:String(c.title||p.title),body:c.body}:null}
addEventListener('click',e=>{if(!e.target.closest?.('[data-cn]'))return;history.replaceState(history.state,'',location.pathname+(cnIs()?'':'?lang=zh')+location.hash);titleAt=null;const y=scrollY;render();scrollTo(0,y)});
// A viewer that closes hands the focus back to what opened it, and a phone then draws the focus ring round that, as if it had been reached with the keyboard. After a tap the focus is let go instead; after keys it stays, ring and all.
var byKeys=false;addEventListener('keydown',()=>{byKeys=true;document.documentElement.classList.remove('byhand')},true);addEventListener('pointerdown',()=>{byKeys=false;document.documentElement.classList.add('byhand')},true);
document.addEventListener('close',e=>{if(!e.target.matches?.('dialog')||byKeys)return;setTimeout(()=>{const a=document.activeElement;if(a&&a!=document.body&&!a.matches('input,textarea,select,[contenteditable]')&&!document.querySelector('dialog[open]'))a.blur()},0)},true);
main.addEventListener('click',e=>{if(e.target.closest?.('.slip:not(.boot)'))fan='all'},true); // the newest letter is the first one there
// On the wall every letter is on a sheet of one size too, and one that needs more scrolls on it.
function longMail(){for(const e of main.querySelectorAll('.mailrow>.letter')){const d=e.firstElementChild;e.classList.toggle('long',e.classList.contains('long')?d.scrollHeight-22>d.clientHeight+1:d.scrollHeight>d.clientHeight+1)}}
addEventListener('resize',longMail);document.fonts?.ready.then(longMail);
// The page of a letter: the open one lies between the one before and the one after, whose edges show. A finger moves all three; let go, they slide on, and the next page is drawn with its letter exactly where it had come to.
// Every letter is on the same sheet, so most turns move nothing under it. One longer than the sheet makes the box taller, and that height goes with the slide itself: once they have stopped nothing moves again.
// Every letter lies on a sheet of the same size (Kody's choice), so nothing on the page moves when one is turned to the next. One that needs more than the sheet is `long`: what is written scrolls inside the sheet, above the name that stays put, and fades at the foot until the end is reached.
let sheetWas=null;
function sheetOf(){const key=innerWidth+'/'+innerHeight+'/'+got.letters.map(x=>x.id+(x.en||x.body||'').length).join();if(sheetWas?.key==key)return sheetWas;
  const box=document.createElement('section');box.className='wall note';box.style.cssText='position:absolute;left:0;right:0;top:0;visibility:hidden;pointer-events:none';box.innerHTML=`<div class="wrap"><div class="leaves3"><i style="display:block;height:var(--sheet)"></i><div style="--sheet:auto">${got.letters.map(x=>`<div class="pane" data-of="${esc(x.id)}" style="margin-bottom:20px">${postcard({...x,id:''})}</div>`).join('')}</div></div></div>`;
  main.append(box);const h=box.querySelector('i').offsetHeight,long=new Set;for(const e of box.querySelectorAll('.pane'))if(e.firstElementChild.offsetHeight>h+1)long.add(e.dataset.of);box.remove();return sheetWas={key,h,long}}
main.addEventListener('scroll',e=>{const l=e.target.parentNode;if(l?.classList?.contains('long'))l.classList.toggle('end',e.target.scrollTop+e.target.clientHeight>=e.target.scrollHeight-6)},{capture:true,passive:true});
const trioOf=()=>{const b=main.querySelector('.leaves3');return b&&{b,step:b.offsetWidth+12,panes:[...b.querySelectorAll('.pane')]}};
const trioAt=(t,p)=>{const to=t.panes.find(e=>+e.dataset.n==(p<0?1:-1)),mid=t.panes.find(e=>!e.dataset.n),k=Math.min(1,Math.abs(p));t.b.style.height=p&&to?(16+mid.offsetHeight+(to.offsetHeight-mid.offsetHeight)*k).toFixed(1)+'px':'';for(const e of t.panes){const n=+e.dataset.n||0;e.style.transform=`translateX(${(p*t.step).toFixed(1)}px)`;e.style.opacity=n?.55+.45*Math.max(0,Math.min(1,-n*p)):1-.45*Math.min(1,Math.abs(p))}};
let noteBusy=false;
function turnNote(n,p0=0){const t=trioOf(),q=neighbour(n);if(!t||noteBusy)return;if(!q||!t.panes.some(e=>+e.dataset.n==n)){if(p0)slideNote(t,p0,0,260);else if(q)go(q.h,true);return}
  if(still()){swiped=true;return visit(url(q.h),true)}noteBusy=true;slideNote(t,p0,-n,Math.round(200+180*Math.abs(-n-p0))).then(()=>{const y=scrollY;swiped=true;visit(url(q.h),true);noteBusy=false;scrollTo(0,y)})}
function slideNote(t,from,to,ms){let t0=0;return new Promise(done=>{const f=now=>{t0||=now;const k=Math.min(1,(now-t0)/ms),e=1-Math.pow(1-k,3);trioAt(t,from+(to-from)*e);k<1?requestAnimationFrame(f):done()};requestAnimationFrame(f)})}
{let sw=null;main.addEventListener('touchstart',e=>{sw=e.touches.length==1&&!noteBusy&&e.target.closest?.('.leaves3')?{x:e.touches[0].clientX,y:e.touches[0].clientY,t:trioOf(),on:false,p:0,at:performance.now()}:null},{passive:true});
 main.addEventListener('touchmove',e=>{if(!sw)return;const c=e.touches[0],dx=c.clientX-sw.x,dy=c.clientY-sw.y;if(!sw.on){if(Math.abs(dy)>10&&Math.abs(dy)>=Math.abs(dx)){sw=null;return}if(Math.abs(dx)<8||String(getSelection()))return;sw.on=true;sw.x=c.clientX;return}
   let p=dx/sw.t.step;if(!sw.t.panes.some(q=>+q.dataset.n==(p<0?1:-1)))p*=.25;sw.p=Math.max(-1,Math.min(1,p));trioAt(sw.t,sw.p)},{passive:true});
 const end=()=>{if(!sw)return;const w=sw;sw=null;if(!w.on)return;const fast=performance.now()-w.at<260&&Math.abs(w.p)>.06;if(Math.abs(w.p)>.22||fast)turnNote(w.p<0?1:-1,w.p);else slideNote(w.t,w.p,0,240)};
 main.addEventListener('touchend',end,{passive:true});main.addEventListener('touchcancel',end,{passive:true});
 main.addEventListener('click',e=>{const a=e.target.closest?.('.along a');if(!a||!main.querySelector('.leaves3')||e.metaKey||e.ctrlKey||still())return;e.preventDefault();e.stopPropagation();const r=main.querySelector('.leaves3').getBoundingClientRect();if(r.bottom<120||r.top>innerHeight-80)scrollTo({top:0,behavior:'instant'});turnNote(a.classList.contains('fwd')?1:-1)},true)}
// The title of every other page folds into the bar beside the back button, word by word, as the page is scrolled, and grows back on the way down.
// A title that is too long for that, or that is drawn, goes under the bar and comes up in it on one line. The page's own title stays where it is; what moves is a copy on top.
var ttlNow=null,ttlSheet=null,ttlT=[];
function ttlOff(){$('ttl')?.remove();ttlNow?.h?.classList.remove('ttl-h');ttlNow=null;ttlSheet?.replaceSync('');$('now-b').classList.remove('in')}
function ttlTitle(){const hs=[...main.querySelectorAll('h1')],w=document.documentElement.clientWidth;return hs.length>1?hs.find(h=>{const r=h.closest('.slides>*')?.getBoundingClientRect();return r&&r.left<w/2&&r.right>w/2}):hs[0]}
const ttlName=h=>h.querySelector('svg')&&nowOn(where())||[...h.childNodes].map(n=>n.nodeName=='BR'?' ':n.textContent).join('').trim();
function ttlLay(){ttlOff();const bar=document.querySelector('header'),h=bar.classList.contains('sub')&&ttlTitle();if(!h)return;
  const y=scrollY,bk=$('back-b').getBoundingClientRect(),H=bar.offsetHeight,tabs=$('tabs').getBoundingClientRect(),r=h.getBoundingClientRect(),x0=bk.right+12,mid=bk.top+bk.height/2,room=(tabs.top<H?tabs.left:document.documentElement.clientWidth)-16-x0;const slight=room<110;
  const box=document.createElement('div'),cs=getComputedStyle(h),size=parseFloat(cs.fontSize),name=ttlName(h),words=[];
  box.id='ttl';box.setAttribute('aria-hidden','true');let plain=!slight&&!calm()&&r.width>2&&![...h.children].some(c=>c.nodeName!='BR');
  if(plain)for(const t of h.childNodes)if(t.nodeType==3)for(const m of t.data.matchAll(/\S+/g)){const g=document.createRange();g.setStart(t,m.index);g.setEnd(t,m.index+m[0].length);const c=g.getClientRects();if(c.length!=1)plain=false;words.push({t:m[0],x:c[0]?.left,y:c[0]?.top+y,w:c[0]?.width,h:c[0]?.height})}
  const gap=size*.26,full=words.reduce((n,o)=>n+o.w,0)+gap*(words.length-1),k=Math.min(20/size,room/full);if(!words.length||words.length>6||k*size<15)plain=false;
  const top=r.top+y,bottom=r.bottom+y;ttlNow={h,box,kids:h.children.length,plain,name,w:innerWidth,top,left:r.left,end:plain?Math.max(40,words.at(-1).y+words.at(-1).h/2-mid):Math.max(40,Math.min(bottom-H,document.documentElement.scrollHeight-innerHeight-10))};
  if(plain){const from=Math.max(0,Math.min(top-H-64,ttlNow.end-90)),end=ttlNow.end,N=20;let tx=x0,css='';const inks=`font:${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily};letter-spacing:${cs.letterSpacing}`;
    words.forEach((o,i)=>{const e=document.createElement('i');e.textContent=o.t;e.style.cssText=inks+`;line-height:${o.h}px`;box.append(e);const x1=tx;tx+=(o.w+gap)*k;
      css+=`@keyframes ttl-${i}{${Array.from({length:N+1},(_,j)=>{const p=j/N,e=p*p*(3-2*p),s=from+p*(end-from);z=1+(k-1)*e;return`${(p*100).toFixed(1)}%{transform:translate(${(o.x+e*(x1-o.x)).toFixed(2)}px,${((j==N?mid:Math.max(mid,o.y+o.h/2-s))-o.h*z/2).toFixed(2)}px) scale(${z.toFixed(4)})}`}).join('')}}#ttl>i:nth-child(${i+1}){animation-name:ttl-${i},ttl-in}`});
    const own=!!window.CSSStyleSheet&&!!document.adoptedStyleSheets,line=own&&CSS.supports('animation-timeline','scroll()')&&CSS.supports('animation-range','0px 100px');if(!own){ttlNow.plain=false}else{
    if(!ttlSheet){ttlSheet=new CSSStyleSheet();document.adoptedStyleSheets=[...document.adoptedStyleSheets,ttlSheet]}ttlNow.from=from;ttlNow.line=line;
    const how=line?`animation-duration:auto;animation-timeline:scroll(root);animation-range:${from.toFixed(1)}px ${end.toFixed(1)}px`:'animation-duration:1s;animation-play-state:paused;animation-delay:calc(var(--f,0)*-1s)';
    ttlSheet.replaceSync(css+`@keyframes ttl-in{0%{opacity:0}.1%,100%{opacity:1}}@keyframes ttl-out{0%{opacity:1}.1%,100%{opacity:0}}#ttl>i,.ttl-h{animation-timing-function:linear;animation-fill-mode:both;${how}}.ttl-h{animation-name:ttl-out!important}`);h.classList.add('ttl-h')}}
  if(!ttlNow.plain){box.replaceChildren();const b=document.createElement('b');b.textContent=slight?'':name;b.style.cssText=`left:${x0}px;top:${mid-22}px;max-width:${room}px`;box.append(b)}
  document.body.append(box);$('now-b').hidden=false;$('now-b').setAttribute('aria-label',name+'. Back to the top');ttlSay()}
function ttlSay(){const f=ttlNow;if(f){const on=scrollY>=f.end-(f.plain?14:0);$('now-b').classList.toggle('in',on);$('now-b').tabIndex=on?0:-1;{const e=$('s-n');if(e)e.style.display=on&&!!f.box.textContent&&e.textContent.trim()==f.name?'none':''}if(!f.plain)f.box.firstChild.classList.toggle('in',on);else if(!f.line){const p=Math.max(0,Math.min(.9999,(scrollY-f.from)/(f.end-f.from)));f.box.style.setProperty('--f',p);f.h.style.setProperty('--f',p)}}}
// Measured again once a page has come to rest, and whenever its title has moved.
function ttlCheck(){const h=document.querySelector('header').classList.contains('sub')?ttlTitle():null;if(!h){if(ttlNow)ttlOff();return ttlSay()}if(h.querySelector('.ch')||main.getAnimations().length||main.style.transform)return;const r=h.getBoundingClientRect();if(!ttlNow||ttlNow.h!=h||ttlNow.w!=innerWidth||Math.abs(r.top+scrollY-ttlNow.top)>1||Math.abs(r.left-ttlNow.left)>1||ttlNow.name!=ttlName(h)||ttlNow.kids!=h.children.length)ttlLay()}
function ttlAll(){ttlT.forEach(clearTimeout);ttlLay();ttlT=[300,800,1600,2600].map(t=>setTimeout(ttlCheck,t))}
addEventListener('scroll',ttlSay,{passive:true});addEventListener('resize',ttlCheck);document.fonts?.ready.then(()=>ttlCheck());main.addEventListener('scroll',e=>{if(e.target.id=='pair'){clearTimeout(ttlT[4]);ttlT[4]=setTimeout(ttlCheck,120)}},{capture:true,passive:true});
// The front page's top folds away as the page is scrolled: the portrait and the name travel into a slim bar that stays put, and come back out on the way down.
var slimAt=null;
function slimRow(){return`<div id="slim"><i class="sp"></i><i class="sn"></i><button type="button" aria-haspopup="dialog" tabindex="-1">Menu<svg viewBox="0 0 26 20" aria-hidden="true"><path stroke="currentColor" stroke-width="3.4" d="M0 3h26M0 10h26M0 17h26"/></svg></button></div>`}
// Where the browser can tie an animation to the scroll itself, the whole trip is handed to it as keyframes, so it runs as smoothly as the scrolling does: the portrait and the words are fixed on the screen and the keyframes say where each is at every step of the way.
var slimSheet=null;
function slimLay(sec,lp,nms){const m=slimAt;m.css=!!(window.CSSStyleSheet&&document.adoptedStyleSheets&&CSS.supports?.('animation-timeline','scroll()')&&CSS.supports('animation-range','0px 100px'));sec.classList.toggle('slimmed',m.css);if(!m.css)return;
  if(!slimSheet){slimSheet=new CSSStyleSheet();document.adoptedStyleSheets=[...document.adoptedStyleSheets,slimSheet]}
  const N=32,all=[[lp,m.lp,'a'],...nms.map((x,i)=>[x,m.nms[i],'n'+i])],range=`animation-timeline:scroll(root);animation-range:0px ${m.end.toFixed(1)}px`;
  slimSheet.replaceSync(all.map(([x,o,n])=>`@keyframes slim-${n}{${Array.from({length:N+1},(_,i)=>{const p=i/N,e=p*p*(3-2*p);return`${(p*100).toFixed(3)}%{transform:translate(${(e*(o.tx-o.x)).toFixed(2)}px,${((1-e)*(o.y-p*m.end)+e*o.ty).toFixed(2)}px) scale(${(1+(o.k-1)*e).toFixed(4)})${o.dip?`;opacity:${Math.max(0,Math.abs(2*e-1)*2-1).toFixed(2)}`:''}}`}).join('')}}.me.slimmed:not(.atrest) .slim-${n}{position:fixed;left:${o.x.toFixed(2)}px;top:0;width:${o.w.toFixed(2)}px;animation:slim-${n} linear both,slim-ink linear both;${range}}`).join('')+`.me.slimmed #slim::before,.me.slimmed #slim button{animation:slim-bg linear both;${range}}`);
  all.forEach(([x,,n])=>x.classList.add('slim-'+n))}
function slimSay(){const b=$('slim');if(!b)return;const sec=b.parentNode,lp=sec.querySelector('.signed .lp'),nms=[...sec.querySelectorAll('h2>span')],h2=nms[0]?.parentNode;if(!lp||!h2)return;
  if(document.querySelector('.ed')){b.hidden=true;return}
  const clear=x=>{x.style.position=x.style.left=x.style.top=x.style.width=x.style.transform=x.style.opacity=x.style.animation=''};
  if(!slimAt||slimAt.w!=innerWidth){sec.classList.remove('slimmed');[lp,...nms].forEach(clear);lp.parentNode.style.minHeight=h2.style.minHeight='';const hw=document.querySelector('header .wrap')?.getBoundingClientRect(),hp=parseFloat(getComputedStyle(document.querySelector('header .wrap')).paddingLeft)||0;if(hw?.width)b.style.paddingLeft=b.style.paddingRight=hw.left+hp+'px';const y=scrollY,a=lp.getBoundingClientRect(),p=b.querySelector('.sp').getBoundingClientRect(),n=b.querySelector('.sn').getBoundingClientRect();if(!a.width)return;let tx=n.left;
    slimAt={w:innerWidth,lp:{x:a.left,y:a.top+y,w:a.width,k:p.width/a.width,tx:p.left,ty:p.top},nms:nms.map((x,i)=>{const c=x.getBoundingClientRect(),k=n.height/c.height,o={x:c.left,y:c.top+y,w:c.width,k,tx,ty:n.top,dip:i>0&&c.top>nms[0].getBoundingClientRect().bottom-4};tx+=(c.width+c.height*.26)*k;return o}),end:Math.max(110,a.bottom+y-b.offsetHeight)};
    lp.parentNode.style.minHeight=a.height+'px';h2.style.minHeight=h2.getBoundingClientRect().height+'px';slimLay(sec,lp,nms)}
  sec.classList.toggle('atrest',scrollY<=2); // at the very top they lie in the page, so that they come along when it is pulled down
  const m=slimAt,p=Math.min(1,Math.max(0,scrollY/m.end)),e=p*p*(3-2*p),on=p>=1;if(m.css){b.classList.toggle('on',on);b.lastChild.tabIndex=on?0:-1;return}sec.style.setProperty('--p',Math.max(0,(e-.35)/.65).toFixed(3));b.classList.toggle('on',on);b.lastChild.tabIndex=on?0:-1;
  for(const[x,o]of[[lp,m.lp],...nms.map((x,i)=>[x,m.nms[i]])]){if(on){x.style.position='fixed';x.style.left=o.tx+'px';x.style.top=o.ty+'px';x.style.width=o.w+'px';x.style.transform=`scale(${o.k})`;x.style.opacity=''}
    else{x.style.position=x.style.left=x.style.top=x.style.width='';x.style.transform=e?`translate(${(e*(o.tx-o.x)).toFixed(1)}px,${(e*(o.ty+scrollY-o.y)).toFixed(1)}px) scale(${(1+(o.k-1)*e).toFixed(4)})`:'';x.style.opacity=o.dip&&e?Math.max(0,Math.abs(2*e-1)*2-1).toFixed(2):''}}}
addEventListener('scroll',slimSay,{passive:true});addEventListener('resize',()=>{if(slimAt&&slimAt.w==innerWidth)return;slimAt=null;slimSay()}); // a phone's address bar hiding is a resize too, and changes nothing here
addEventListener('click',e=>{const b=e.target.closest?.('#slim');if(!b)return;if(e.target.closest('button'))menuUp();else scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
addEventListener('click',e=>{if(performance.now()-rubbed<350){e.stopImmediatePropagation();e.preventDefault()}},true);
const byEdge=e=>e.pointerType!='mouse'&&e.clientX<=edgeWide; // from there a swipe goes back
main.addEventListener('pointerdown',e=>{hauled=false;if(!e.isPrimary||e.button||!three||stepping||!e.target.closest('.open')||e.target.closest('.peel')||byEdge(e)&&!$('back-b').hidden||e.pointerType=='mouse'&&!e.target.closest('.gate,.beside'))return;haul={t:three,x:e.clientX,y:e.clientY,v:0}});
$('al').addEventListener('pointerdown',e=>{hauled=false;if(!e.isPrimary||e.button||!threeAl||!aloft||aloft.busy||aloft.shut||byEdge(e)||e.target.closest('.ring'))return;haul={t:threeAl,x:e.clientX,y:e.clientY,v:0}});
addEventListener('pointermove',e=>{const h=haul;if(!h||!e.isPrimary)return;const t=h.t;if(!t.l.isConnected){haul=null;return}
  if(!h.on){const dx=e.clientX-h.x,dy=e.clientY-h.y;if(Math.hypot(dx,dy)<8)return;if(Math.abs(dx)<=Math.abs(dy)){haul=null;return}h.on=hauled=true;h.x=e.clientX;h.px=e.clientX;h.pt=e.timeStamp;getSelection()?.removeAllRanges()}
  const gone=e.timeStamp-h.pt;if(gone>0){h.v=h.v*.4+(e.clientX-h.px)/gone*.6;h.px=e.clientX;h.pt=e.timeStamp}h.d=e.clientX-h.x;h.raf||=requestAnimationFrame(()=>{h.raf=0;if(haul==h)hold3(t,tugAt(t,h.d))})});
const tugAt=(t,d)=>{const p=Math.max(-1,Math.min(1,d/t.pitch));return t.on[p>0?-1:1]?p:p*.25};
for(const k of['pointerup','pointercancel'])addEventListener(k,e=>{const h=haul;if(!h||!e.isPrimary)return;haul=null;if(!h.on)return;cancelAnimationFrame(h.raf);const t=h.t;if(!t.l.isConnected)return;hold3(t,tugAt(t,h.d));
  const v=e.timeStamp-h.pt>90?0:h.v,n=h.d<0?1:-1,far=Math.abs(h.d)>t.pitch*.22&&v*h.d>=-.02*Math.abs(h.d),fast=Math.abs(v)>.3&&v*h.d>0&&Math.abs(h.d)>14;
  if(k=='pointerup'&&t.on[n]&&(far||fast))t===threeAl?nextAlbum(n):stepTo(n);else putBack3(t)});
for(const o of[main,$('al')])o.addEventListener('dragstart',e=>{if(e.target.closest('.gate,.beside,#al-held'))e.preventDefault()});
addEventListener('click',e=>{if(!hauled||!e.detail)return;hauled=false;e.stopImmediatePropagation();e.preventDefault()},true); // the end of a swipe is not a tap

// Two fingers on a trackpad do the same as one on glass: what is under the pointer goes along with them, sleeves, the albums on the front page, a letter, the ring or the pile of songs. The first stretch is enough for one step, and what the trackpad sends after that as it runs out is let go by, until a new swipe makes it faster again. Without this a browser takes a swipe to the right for a way back, and one to the left does nothing at all.
let wheelRun=null;
const wheelKind=e=>{const q=e.target.closest?.bind(e.target);if(!q||q('#bin,.map,input,textarea'))return null;if(q('#al'))return threeAl&&aloft&&!aloft.busy&&!aloft.shut?{t:threeAl}:null;if(q('#view'))return!$('view').leaving&&(!risen||risen.s<1.05)?{view:1,c:at}:null;if(q('dialog'))return null;const k=q('.st')&&turnKind(e.target);if(k)return{k};if(q('#belt')&&!grab)return{belt:$('belt'),c:cur};if(q('.strip,.slides,.jump,.yrs,.cal-g'))return null;if(q('.leaves3'))return noteBusy?null:{note:trioOf()};return three&&!stepping&&q('.open')?{t:three}:null};
function wheelRest(){const w=wheelRun;wheelRun=null;if(!w||w.done)return;if(w.k)return settleTurn(w.k);wheelStep(w,w.t?.12:.08)}
// One step if it went far enough, and otherwise back to where it was.
function wheelStep(w,far){const n=w.d<0?1:-1,go=w.has(n)&&Math.abs(w.d)>=w.size*far;if(w.view)return $('view').open&&vTo(go?w.c+n:w.c,still()?'instant':'smooth');if(w.belt){slide(go?w.c+n:w.c);setTimeout(()=>{if(wheelRun?.belt!=w.belt||wheelRun.done)w.belt.classList.remove('drag')},450);return}if(w.note){if(!w.note.b.isConnected)return;return go?turnNote(n,w.p):slideNote(w.note,w.p,0,240)}if(!w.t.l.isConnected)return;if(go)return w.t===threeAl?nextAlbum(n):stepTo(n);if(w.t.held)putBack3(w.t)}
addEventListener('wheel',e=>{if(e.ctrlKey||haul||turnHold)return;const z=e.deltaMode?30:1,dx=e.deltaX*z,dy=e.deltaY*z,a=Math.abs(dx);let w=wheelRun;
  if(w?.done){if(a<=Math.abs(dy)&&Math.abs(dy)>4)return;const gap=e.timeStamp-w.last;w.last=e.timeStamp;if(gap>(a<=w.low+2?600:250)||a>w.low*2+8&&e.timeStamp-w.at>380)w=wheelRun=null;else{e.preventDefault();w.low=Math.min(w.low,a);return}}
  if(!w){if(a<1||a<Math.abs(dy)*1.5)return;const g=wheelKind(e);if(!g)return;w={...g,d:0,p:0};if(!w.k){w.has=w.view?n=>!!strip[w.c+n]:w.t?n=>!!w.t.on[n]:w.belt?n=>w.c+n>=0&&w.c+n<4:n=>w.note.panes.some(q=>+q.dataset.n==n);w.size=w.view?vUnit():w.t?w.t.pitch:w.belt?w.belt.children[1].offsetLeft-w.belt.children[0].offsetLeft:w.note.step;if(w.view)e.preventDefault();if(!w.has(dx>0?1:-1))return}else turnStop(w.k);if(w.belt){w.belt.classList.add('drag');w.from=w.belt.scrollLeft}wheelRun=w}
  else if(!w.k&&Math.abs(w.d)<12&&Math.abs(dy)>a){clearTimeout(w.end);return wheelRest()}
  e.preventDefault();clearTimeout(w.end);w.end=setTimeout(wheelRest,150);if(w.k)return turnSet(w.k,spins[w.k].p+(w.k=='artists'?-dx/96:dx/130));
  w.d-=dx;if(!still()){if(w.t)hold3(w.t,tugAt(w.t,w.d));else if(w.view){if(risen)setDown();vDrag(w.c,w.d)}else if(w.belt)w.belt.scrollLeft=w.from-w.d;else{w.p=Math.max(-1,Math.min(1,w.d/w.size))*(w.has(w.d<0?1:-1)?1:.25);trioAt(w.note,w.p)}}
  const far=w.t?.3:.18;if(Math.abs(w.d)>=w.size*far&&w.has(w.d<0?1:-1)){w.done=true;w.at=w.last=e.timeStamp;w.low=a;clearTimeout(w.end);wheelStep(w,far)}},{passive:false});

/* ---------- a swipe from the left edge ---------- */
// It goes back, as on a phone: the page follows the finger, with the page before it underneath, and a sleeve then goes home to its place there. In a window it closes the window.
// An iPhone has a swipe of its own at the very edge. It is held off there, so that the two never both go back; should it win all the same, this one gets a touchcancel and lets go.
const edgeWide=36,edgeOwn=24;let edge=null,pulledTo=null,slidOff=false,lastPop=0;const behindOf=new Map; // the pages that were left for a further one, as they were, by their place in the history
addEventListener('popstate',()=>{lastPop=performance.now()});
function leaveUnder(id){behindOf.set(id,{nodes:[...main.childNodes],rows:[...main.querySelectorAll('[data-strip],.belt,#pair,#post')].map(b=>[b,b.scrollLeft]),y:spots[id]?.y||0,top:main.getBoundingClientRect().top+scrollY});for(const k of[...behindOf.keys()].slice(0,-4))behindOf.delete(k)}
const shifts=()=>[main,document.querySelector('footer'),$('ttl'),document.querySelector('header')].filter(Boolean);
function pickUp(){const u=document.createElement('div'),box=document.createElement('div'),b=behindOf.get(history.state?.up);u.className='beneath';u.inert=true;u.setAttribute('aria-hidden','true');u.append(box,document.createElement('i'));main.after(u);
  if(b){box.style.top=b.top-b.y+'px';/* the top of the front page follows the scrolling, and what scrolls now is the page on top: under it, it is held as it was left */if(b.y>0){u.classList.add('past');u.style.setProperty('--at',Math.min(.9999,b.y/(slimAt?.end||1)).toFixed(4))}box.append(...b.nodes);for(const[e,x]of b.rows)e.scrollLeft=x;const d=outOf();if(d&&d.h!=dig.h){Object.assign(dig,d);box.innerHTML=links(pages.crate());b.nodes=[...box.childNodes];placeCrate()}}document.documentElement.classList.add('lifted')}
function putDown(){document.querySelector('.beneath')?.remove();document.documentElement.classList.remove('lifted');for(const e of shifts()){e.style.transform='';e.getAnimations().forEach(a=>a.cancel())}}
const dirty=d=>busy||d.touched||d.id=='dw'&&(art1.lines.length||art1.now);
document.addEventListener('input',e=>{const d=e.target.closest?.('dialog');if(d)d.touched=true},true);document.addEventListener('close',e=>{e.target.touched=false},true);
const alParts=()=>[...$('al').querySelectorAll('.al-top,.al-b')];
function dragTo(d){const g=edge,k=d/innerWidth;g.d=d;
  if(g.kind=='page'){for(const e of shifts())e.style.transform=`translateX(${d}px)`;const i=document.querySelector('.beneath>i');if(i)i.style.opacity=.16*(1-k)}
  else if(g.kind=='al'){held.style.transform=`translateX(${d}px)`;$('al-bg').style.opacity=1-.7*k;for(const e of alParts())e.style.opacity=Math.max(0,1-2.5*k);for(const e of $('al-s').querySelectorAll('.beside'))e.style.opacity=Math.max(0,1-6*k)}
  else g.dlg.style.transform=`translateX(${g.stuck?d*.12:d}px)`}
const alClean=()=>{held.style.transform='';for(const e of[$('al-bg'),...alParts(),...$('al-s').querySelectorAll('.beside')])e.style.opacity=''};
function letBack(g){const d=g.d,o={duration:240,easing:ease};if(g.kind=='page'){const l=shifts().map(e=>e.animate([{transform:`translateX(${d}px)`},{transform:'none'}],o));for(const e of shifts())e.style.transform='';const u=document.querySelector('.beneath');g.busy=true;edge=g;Promise.allSettled(l.map(a=>a.finished)).then(()=>{if(edge==g)edge=null;if(pulledTo!==null||!u?.isConnected)return;const b=behindOf.get(history.state?.up);if(b){b.rows=b.rows.map(([e])=>[e,e.scrollLeft]);u.firstChild.replaceChildren()}putDown()})}
  else if(g.kind=='al'){alClean();held.animate([{transform:`translateX(${d}px)`},{transform:'none'}],o)}else{g.dlg.style.transform='';g.dlg.animate([{transform:`translateX(${g.stuck?d*.12:d}px)`},{transform:'none'}],o)}}
function goOut(g){const d=g.d,w=innerWidth,o={duration:Math.max(120,240*(1-d/w)),easing:'cubic-bezier(.2,.6,.3,1)',fill:'forwards'};
  if(g.kind=='al')return hangBack();
  if(g.kind=='dlg'){const a=g.dlg.animate([{transform:`translateX(${d}px)`},{transform:`translateX(${w}px)`}],still()?{...o,duration:1}:o);a.finished.finally(()=>{g.dlg.close();g.dlg.style.transform='';a.cancel()});return}
  const back=x=>{pulledTo=x;$('back-b').click();setTimeout(()=>{if(pulledTo===x){pulledTo=null;slidOff=false;putDown()}},900)},s=main.querySelector('.open .gate .sleeve')?.getBoundingClientRect();
  if(s&&!still()&&s.bottom>66&&s.top<innerHeight)return back(d);
  slidOff=true;const l=shifts().map(e=>e.animate([{transform:`translateX(${d}px)`},{transform:`translateX(${w}px)`}],still()?{...o,duration:1}:o));l[0].finished.finally(()=>{for(const e of shifts())e.style.transform=`translateX(${w}px)`;back(w)})}
const scroller=e=>{for(;e&&e!=document.body&&e!=document.documentElement;e=e.parentElement)if(e.scrollHeight>e.clientHeight+1&&/auto|scroll/.test(getComputedStyle(e).overflowY))return e;return document.scrollingElement};
let coast=0;
const rails='#tabs,#menu-l,.pair-h [role=group],.tabs,.jump,.names'; // the rows of choices a finger can be moved along
let gripped=false; // a finger is moving along one of them, or down the song chart, which lets a swipe through until then
document.addEventListener('touchstart',e=>{cancelAnimationFrame(coast);if(edge?.busy)return;if(e.touches.length>1){const g=edge;edge=null;if(g?.on)letBack(g);return}edge=null;
  const t=e.touches[0],dlg=[...document.querySelectorAll('dialog[open]')].pop();if(t.clientX>edgeWide||risen||!$('intro').hidden||!dlg&&$('back-b').hidden||e.target.closest('#pad,input,textarea,select,.peel,'+rails)||dlg&&dlg.id=='al'&&(!aloft||aloft.shut||aloft.busy))return;
  const mine=t.clientX<=edgeOwn&&e.cancelable;if(!mine&&e.target.closest('[data-strip],.stage,.cf .st,.rg .st'))return;if(mine)e.preventDefault();
  edge={x:t.clientX,y:t.clientY,py:t.clientY,at:e.timeStamp,t0:performance.now(),mine,el:e.target,v:0,d:0,kind:!dlg?'page':dlg.id=='al'?'al':'dlg',dlg,stuck:dlg&&dlg.id!='al'&&dirty(dlg)}},{capture:true,passive:false});
document.addEventListener('touchmove',e=>{if(gripped&&edge&&!edge.on&&!edge.busy)edge=null;const g=edge;if(!g||g.busy)return;const t=e.touches[0],dx=t.clientX-g.x,dy=t.clientY-g.y;
  if(!g.on&&!g.scroll){if(Math.hypot(dx,dy)<8)return;if(dx>Math.abs(dy)&&(g.mine||e.cancelable)){g.on=true;g.x=t.clientX;g.px=t.clientX;g.pt=e.timeStamp;haul=null;if(g.kind=='page')pickUp()}else if(g.mine){g.scroll=scroller(g.el);g.pt=e.timeStamp}else{edge=null;return}}
  if(e.cancelable)e.preventDefault();const gone=e.timeStamp-g.pt;
  if(g.scroll){const d=t.clientY-g.py;g.scroll.scrollTop-=d;if(gone>0)g.v=g.v*.4+d/gone*.6;g.py=t.clientY;g.pt=e.timeStamp;hold=null;return}
  if(gone>0){g.v=g.v*.4+(t.clientX-g.px)/gone*.6;g.px=t.clientX;g.pt=e.timeStamp}dragTo(Math.max(0,t.clientX-g.x))},{capture:true,passive:false});
document.addEventListener('touchend',e=>{const g=edge;if(!g||g.busy)return;edge=null;
  if(g.scroll){let v=e.timeStamp-g.pt>90?0:g.v,was=performance.now();const on=now=>{const dt=now-was;was=now;g.scroll.scrollTop-=v*dt;v*=.996**dt;if(Math.abs(v)>.03)coast=requestAnimationFrame(on)};if(Math.abs(v)>.1)coast=requestAnimationFrame(on);return}
  if(!g.on){if(g.mine&&e.timeStamp-g.at<700){const o={bubbles:true,cancelable:true,composed:true,view:window,detail:1,clientX:g.x,clientY:g.y};(document.elementFromPoint(g.x,g.y)||g.el).dispatchEvent(new MouseEvent('click',o))}return}
  const v=e.timeStamp-g.pt>90?0:g.v;if(lastPop>g.t0||g.stuck||!(v>.35&&g.d>20||g.d>innerWidth*.28&&v>-.1))return letBack(g);goOut(g)},{capture:true});
document.addEventListener('touchcancel',()=>{const g=edge;if(!g||g.busy)return;edge=null;if(g.on)letBack(g)},{capture:true});

// A tap where there is nothing, in the coloured part of an opened page, goes back: from the back of the sleeve to its front, and from the front to the page before, like the button at the top. What lies close to a word or a button is not nothing, so a tap that just misses one does no harm, and neither does the second of two quick taps.
let quietTill=0;
const nearTo=(r,x,y,by=12)=>r.width&&x>r.left-by&&x<r.right+by&&y>r.top-by&&y<r.bottom+by;
function emptyAt(o,x,y){const l=o.querySelector('.gate'),shows=q=>getComputedStyle(q).visibility!='hidden';
  if([...l.querySelectorAll('.sleeve,.al-disc,.back,.peek,.peel,.sticker')].some(q=>shows(q)&&nearTo(q.getBoundingClientRect(),x,y,4)))return false;
  if([...o.querySelectorAll('a,button:not(.turnover),input,img,.wrap>div:not(.gate) svg')].some(q=>!l.contains(q)&&shows(q)&&nearTo(q.getBoundingClientRect(),x,y)))return false;
  const w=document.createTreeWalker(o,NodeFilter.SHOW_TEXT),g=document.createRange();for(let t;t=w.nextNode();){if(l.contains(t)||!t.data.trim()||!shows(t.parentNode))continue;g.selectNodeContents(t);if([...g.getClientRects()].some(b=>nearTo(b,x,y)))return false}
  return true}
main.addEventListener('click',e=>{const o=e.detail&&e.target.closest('.open:has(.gate)');if(!o||!getSelection().isCollapsed)return;const l=o.querySelector('.gate'),b=l.querySelector('.turnover'),empty=emptyAt(o,e.clientX,e.clientY);
  if(!empty){if(!e.target.closest('a,button')&&nearTo(l.querySelector('.al-disc').getBoundingClientRect(),e.clientX,e.clientY,0)&&!l.on)b.click();return} // the record turns the sleeve over as well
  e.stopImmediatePropagation();e.preventDefault();if(performance.now()<quietTill)return;if(l.on)b.click();else if(!$('back-b').hidden)$('back-b').click()},true);
async function turnOver(l,on){quietTill=performance.now()+700;const n=l.turn=(l.turn||0)+1,s=l.querySelector('.turnover>span'),d=l.querySelector('.disc,.al-disc');l.on=on;
  if(on){if(d){l.classList.add('tuck');await atRest(d);if(l.turn!=n)return;l.classList.add('sealed');await nextFrames(2);if(l.turn!=n)return}l.classList.add('over');facing(l)}
  else{l.classList.remove('over');facing(l);if(d){await atRest(s);await nextFrames(1);if(l.turn==n)l.classList.remove('sealed','tuck')}}}
// The sleeve of A-Sides and B-Sides: the record goes in, the sleeve turns over, and the record of the other side comes out. Once it has turned, the other cover is the front, so that it lies flat like every other sleeve (see .turnover in the styles for why). want says which side it should show; if that has changed on the way, it turns once more.
async function turnSides(l,want){if(l.busy)return;l.busy=true;const s=l.querySelector('.turnover>span'),d=l.querySelector('.disc'),[front,back]=s.children;
  while(l.isConnected&&l.dataset.shows!=want()){const k=l.dataset.shows=want();if(!calm()){l.classList.add('tuck');await atRest(d);l.classList.add('sealed');back.innerHTML=sideCover(k);await nextFrames(2);l.classList.add('over');facing(l);await atRest(s)}
    front.innerHTML=sideCover(k);d.querySelector('.inlay').innerHTML=labelArt(k);l.classList.add('flat');l.classList.remove('over','behind');await nextFrames(2);back.innerHTML='';l.classList.remove('flat','sealed','tuck')}
  l.busy=false}
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const middle=i=>{const b=$('belt'),s=b.children[i];return s.offsetLeft-b.offsetLeft+s.offsetWidth/2-b.clientWidth/2};
const slide=i=>$('belt').scrollTo({left:middle((i+4)%4),behavior:calm()?'instant':'smooth'});
function place(){placeCrate();const b=$('belt');if(b){b.scrollTo({left:middle(cur),behavior:'instant'});follow()}}
// Size, record and caption follow the finger instead of switching at the halfway point.
function follow(){const b=$('belt');if(!b)return;const x=b.scrollLeft,m=albums.map((_,i)=>middle(i)),step=m[1]-m[0]||1;
  [...b.children].forEach((a,i)=>{const k=Math.max(0,1-Math.abs(m[i]-x)/step),l=a.firstElementChild;l.style.transform=`translateX(${(-47*slid0/100+1.5)*k}%) scale(${.82+.18*k})`;l.firstElementChild.style.transform=`translateX(${3+(slid0-3)*k}%)`;a.lastElementChild.style.opacity=Math.max(0,2*k-1)})}
function pick(i){if(i==cur)return;cur=i;const a=albums[i],s=$('albums-list');s.style.setProperty('--c',a.c);s.style.setProperty('--t',a.t);
  [...$('belt').children].forEach((x,k)=>x.classList.toggle('act',k==i))}
main.addEventListener('click',e=>{const a=e.target.closest('[data-g]');if(a)want=a.dataset.g}); // before the page it leads to is drawn
main.addEventListener('scroll',e=>{if(e.target.id!='belt')return;follow();const b=e.target,n=albums.map((_,i)=>Math.abs(middle(i)-b.scrollLeft));pick(n.indexOf(Math.min(...n)))},true);
let grab=null,dragged=false;
main.addEventListener('pointerdown',e=>{dragged=false;const b=e.target.closest('.belt');if(b&&e.pointerType=='mouse'&&!e.button)grab={b,x:e.clientX,l:b.scrollLeft,c:cur}});
addEventListener('pointermove',e=>{if(!grab)return;const d=e.clientX-grab.x;if(Math.abs(d)>6){dragged=true;grab.b.classList.add('drag')}if(dragged)grab.b.scrollLeft=grab.l-d});
addEventListener('pointerup',e=>{if(!grab)return;const g=grab,d=e.clientX-g.x;grab=null;if(!dragged)return;slide(Math.abs(d)>50&&cur==g.c?Math.max(0,Math.min(3,g.c-Math.sign(d))):cur);setTimeout(()=>g.b.classList.remove('drag'),450)});
main.addEventListener('click',e=>{const a=e.target.closest('.belt a');if(!a)return;if(dragged||+a.dataset.i!=cur){e.preventDefault();if(!dragged)slide(+a.dataset.i)}});
// Peeling: the sticker folds over a line. x,y is the way back to the edge it was lifted from, t how far the line is from the middle.
// This side of the line is still stuck down; the other side is drawn mirrored on top, showing the back of the paper.
function crease(b,x,y,t){const far=(k,s)=>`${(x*k-y*s).toFixed(1)} ${(y*k+x*s).toFixed(1)}`,q=(i,v)=>b.querySelector(i).setAttribute(...v),m=[1-2*x*x,-2*x*y,-2*x*y,1-2*y*y].map(v=>v.toFixed(4)).join(' ');
  b.fold={x,y,t};q('#pk-a path',['d',`M${far(t,-200)}L${far(t,200)}L${far(-300,200)}L${far(-300,-200)}z`]);q('#pk-b path',['d',`M${far(t,-200)}L${far(t,200)}L${far(300,200)}L${far(300,-200)}z`]);
  q('.turned',['transform',`matrix(${m} ${(2*t*x).toFixed(1)} ${(2*t*y).toFixed(1)})`]);q('.cast',['transform',`matrix(${m} ${(2*t*x+1.5).toFixed(1)} ${(2*t*y+4).toFixed(1)})`]);
  const g=b.querySelector('#pk-g'),e=edgeOf(b,x,y);for(const[k,v]of[['x1',x*t],['y1',y*t],['x2',x*Math.max(e,t+1)],['y2',y*Math.max(e,t+1)]])g.setAttribute(k,v.toFixed(1))}
const edgeOf=(b,x,y)=>reach[b.dataset.cut](x,y),lift=b=>[b.classList.contains('bl')?.6:-.6,.8]; // the corner that always stands up a little
const rested=b=>{const[x,y]=lift(b);crease(b,x,y,edgeOf(b,x,y)*.8);b.classList.remove('pull')};
function settleSticker(){const b=main.querySelector('.peel');if(b)rested(b)}
function bend(b,x,y,a,z,ms,then){cancelAnimationFrame(b.raf);if(calm())return then();const was=performance.now(),step=n=>{const k=Math.min(1,(n-was)/ms),e=k<.5?2*k*k:1-2*(1-k)*(1-k);if(!b.isConnected)return;crease(b,x,y,a+(z-a)*e);k<1?b.raf=requestAnimationFrame(step):then()};b.raf=requestAnimationFrame(step)}
const tellSticker=(b,on)=>{b.setAttribute('aria-expanded',on);b.setAttribute('aria-label',on?'Stick it back on':b.dataset.says);b.nextElementSibling.textContent=on?'Under the sticker: '+b.dataset.line:''};
function peelOff(b){const{x,y,t}=b.fold,e=edgeOf(b,x,y);b.dataset.says??=b.getAttribute('aria-label');b.busy=true;b.classList.add('pull');
  bend(b,x,y,t,-e*.96,120+260*Math.max(0,(t+e)/(2*e)),()=>{crease(b,x,y,300);b.classList.replace('pull','open-s');b.closest('.lp')?.classList.add('out');tellSticker(b,true);b.busy=false;
    if(!calm())b.querySelector('.skin').animate([{opacity:0},{opacity:0,offset:.4},{opacity:1}],{duration:420})})}
function stickBack(b){b.busy=true;b.classList.remove('open-s');b.closest('.lp')?.classList.remove('out');tellSticker(b,false);
  setTimeout(()=>{const[x,y]=lift(b),e=edgeOf(b,x,y);bend(b,x,y,e,e*.8,160,()=>{rested(b);b.busy=false})},calm()?0:300)}
let pull=null,pulled=0;
main.addEventListener('pointerdown',e=>{const b=e.target.closest('.peel');if(!b||e.button||!e.isPrimary||b.busy)return;b.setPointerCapture(e.pointerId);cancelAnimationFrame(b.raf);pull={b,x:e.clientX,y:e.clientY,k:120/b.offsetWidth,off:b.classList.contains('open-s'),far:false}});
main.addEventListener('pointermove',e=>{const p=pull;if(!p||p.off||!e.isPrimary)return;const b=p.b,mx=(e.clientX-p.x)*p.k,my=(e.clientY-p.y)*p.k,m=Math.hypot(mx,my);if(!p.far&&m<9)return;p.far=true;b.classList.add('pull');
  // the drawing is tilted, so the finger's way across it is turned back by as much
  const a=-parseFloat(b.style.getPropertyValue('--tilt'))*Math.PI/180,x=-(mx*Math.cos(a)-my*Math.sin(a))/(m||1),y=-(mx*Math.sin(a)+my*Math.cos(a))/(m||1),z=edgeOf(b,x,y);crease(b,x,y,Math.max(-z*.9,z-m*.72))});
for(const t of['pointerup','pointercancel'])main.addEventListener(t,e=>{const p=pull;if(!p||!e.isPrimary)return;pull=null;if(!p.far)return;pulled=Date.now();const b=p.b,{x,y,t:at}=b.fold,z=edgeOf(b,x,y);
  if(at<z*.35&&t=='pointerup')peelOff(b);else bend(b,x,y,at,z,200,()=>rested(b))});
main.addEventListener('click',e=>{const b=e.target.closest('.peel');if(!b||b.busy||Date.now()-pulled<350)return;b.classList.contains('open-s')?stickBack(b):peelOff(b)});
main.addEventListener('click',e=>{const a=e.target.closest('.beside,.along a,.shots .turn a');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const n=a.dataset.n?+a.dataset.n:a.matches('.fwd,.turn a:last-child')?1:-1;const to=besideOf(n)?.h;if(!to||where(null,to)!=where(a))return;e.preventDefault();stepTo(n)});
addEventListener('keydown',e=>{if(document.querySelector('dialog[open]')||e.altKey||e.metaKey||e.ctrlKey||e.target.id=='seek')return;const n={ArrowLeft:-1,ArrowRight:1,...($('bin')?{ArrowUp:-1,ArrowDown:1}:{})}[e.key];if(!n)return;if($('bin')){e.preventDefault();return digTo(Math.round(dig.to)+n)}if(besideOf(n))return stepTo(n);if($('belt')){e.preventDefault();slide(cur+n)}});
document.fonts?.ready.then(()=>fitAll());
addEventListener('resize',()=>{main.querySelectorAll('.reel').forEach(rollSay);if(aloft)songList(albumAt(aloft.i).tr||[]);fitAll();place();deal();if(aloft)dealAl();if($('view').open){vTo(at,'instant');vLean()}});
// Digging: a finger or the mouse pulls sleeves forward, a flick goes through several, and it always settles on one.
let digging=null,dug=false,rest=0,aging=null;
main.addEventListener('pointerdown',e=>{dug=false;if(e.button||!e.isPrimary||!e.target.closest('#bin'))return;cancelAnimationFrame(dig.raf);dig.goal=false;digging={x:e.clientX,y:e.clientY,p:dig.pos,from:Math.round(dig.to),z:70,v:0,last:0,lt:e.timeStamp}});
addEventListener('pointermove',e=>{const g=digging;if(!g||!e.isPrimary)return;const dx=g.x-e.clientX,dy=e.clientY-g.y;if(!g.ax){if(Math.max(Math.abs(dx),Math.abs(dy))<7)return;g.ax=Math.abs(dy)>Math.abs(dx)?'y':'x'}const d=g.ax=='y'?dy:dx;dug=true;$('bin')?.classList.add('drag');
  const dt=e.timeStamp-g.lt;if(dt>0){g.v=.6*(d-g.last)/g.z/dt+.4*g.v;g.last=d;g.lt=e.timeStamp}
  let p=g.p+d/g.z;const m=digMost();if(p<0)p=Math.max(-.3,p*.3);if(p>m)p=Math.min(m+.3,m+(p-m)*.3);dig.pos=p;stand()});
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{const g=digging;if(!g||!e.isPrimary)return;digging=null;$('bin')?.classList.remove('drag');if(!$('bin'))return;const v=e.timeStamp-g.lt>90?0:g.v;let to=Math.round(dig.pos+v*170);const d=dig.pos-g.from;if(dug&&to==g.from&&Math.abs(d)>.16)to+=Math.sign(d);digTo(dug?to:Math.round(dig.to))});
main.addEventListener('wheel',e=>{if(!e.target.closest('#bin')||e.ctrlKey)return;const m=digMost(),d=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode?30:1)/60;if((d<0&&dig.pos<=0)||(d>0&&dig.pos>=m))return;e.preventDefault();cancelAnimationFrame(dig.raf);dig.goal=false;dig.pos=Math.max(0,Math.min(m,dig.pos+Math.max(-1,Math.min(1,d))));dig.to=Math.round(dig.pos);stand();clearTimeout(rest);rest=setTimeout(()=>digTo(Math.round(dig.pos)),110)},{passive:false});
// A copy of the front of the box, where it is now. A sleeve that flies out of the box or into it goes behind this.
const lidOf=()=>{const b=$('bin');if(!b)return null;const r=b.getBoundingClientRect(),g=document.createElement('div'),d=document.createElement('div'),e=document.createElement('div');g.className='k-over';d.className='dig';e.className='stage';g.inert=true;Object.assign(g.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px'});e.append(b.querySelector('.k-nr').cloneNode(true));d.append(e);g.append(d);return g};
main.addEventListener('click',e=>{const a=e.target.closest('.box>a');if(a&&(dug||+a.dataset.n!=dig.n)){e.preventDefault();from=null;if(!dug)digTo(+a.dataset.n);return}
  if(e.target.closest('[data-pull]')){const l=$('bin').querySelector('.front .lp'),q=dig.l[dig.n];from={h:where(null,q.h),r:l.getBoundingClientRect(),out:out(l),rad:radAt(l),belt:false,lid:lidOf()}}});
$('menu-l').innerHTML=links([['home','Home','#f28b9d',''],['about','About','#fff0c4',''],['albums','Albums','#a8d5ec',''],['crate','The Crate','#f6e9c6',''],['nasa-on-tour','NASA on Tour','#a8d5ec',''],['a-sides','A-Sides','#e1d9f2',''],['b-sides','B-Sides','#d6e7d1',''],['fan-mail','Fan Mail','#f9b4c0',''],['bootlegs','Bootlegs','#f6cf9c',''],['music-wall','The Listening Room','#ffe3a6',''],['release-calendar','Release Calendar','#a8d5ec',''],['year-end','Year-End Chart','#f6cf9c',''],['credits','Credits','#f28b9d',''],['contact','Contact','#f9b4c0','']].map(([h,n,c,k])=>`<li><a href="#${h}" style="--h:${c}">${n}<span>${k}</span></a></li>`).join(''));
$('now-b').onclick=()=>scrollTo({top:0,behavior:calm()?'auto':'smooth'});$('menu-b').onclick=document.querySelector('#tabs button').onclick=()=>menuUp();
// On a phone every window is a sheet that comes up from the foot. A finger that pulls it down takes it along, and letting go far enough or fast enough puts it away. One with something written in it gives a little and comes back; that one is closed with its button.
const menuUp=()=>{$('menu').showModal();$('menu-l').parentNode.scrollTop=0};
const narrow=matchMedia('(max-width:760px)');let pulling=null;
const sheetAt=(d,y)=>{d.style.transform=y?`translateY(${y.toFixed(1)}px)`:'';d.style.setProperty('--dim',Math.max(0,1-y/d.offsetHeight).toFixed(3))};
function lower(d,y=0,v=0){if(busy||!d?.open||d.leaving)return;if(d.id=='view')return putBack();if(d.id=='al'||still()){sheetAt(d,0);d.close();return}if(!narrow.matches){d.leaving=true;d.style.setProperty('--dim',0);d.animate([{},{opacity:0,transform:'translateY(-10px)'}],{duration:170,easing:'ease-in',fill:'forwards'}).finished.finally(()=>{d.leaving=false;if(d.open)d.close();d.getAnimations().forEach(a=>a.cancel());sheetAt(d,0)});return}
  d.leaving=true;const h=d.offsetHeight+10,ms=Math.max(140,Math.min(280,v>.3?(h-y)/v:280)),t0=performance.now(),go=t=>{const k=Math.min(1,Math.max(0,(t-t0)/ms));sheetAt(d,y+(h-y)*(1-(1-k)**2));if(k<1&&d.open)return requestAnimationFrame(go);d.leaving=false;if(d.open)d.close();sheetAt(d,0)};requestAnimationFrame(go)}
function sheetBack(d,y){const t0=performance.now(),go=t=>{if(pulling?.d===d&&pulling.on||d.leaving)return;const k=Math.min(1,Math.max(0,(t-t0)/320));sheetAt(d,y*(1-k)**3);if(k<1)requestAnimationFrame(go)};requestAnimationFrame(go)}
for(const d of document.querySelectorAll('dialog:not(#al,#view)')){const bar=document.createElement('i');bar.className='grab';bar.setAttribute('aria-hidden','true');d.prepend(bar);
  d.addEventListener('touchstart',e=>{const t=e.touches[0],el=e.target;if(pulling?.on){const g=pulling;pulling=null;sheetBack(d,g.y);return}pulling=null;if(!narrow.matches||d.leaving||e.touches.length>1||t.clientX<=edgeWide)return;
    if(el!=bar){if(el.closest('#pad,input,textarea,select,'+rails.replace('#menu-l,','')))return;const q=scroller(el);if(d.scrollTop>0||q!=d&&d.contains(q)&&q.scrollTop>0)return}
    pulling={d,x0:t.clientX,y0:t.clientY,py:t.clientY,pt:e.timeStamp,v:0,y:0,on:false,stuck:dirty(d)}},{passive:true});
  d.addEventListener('touchmove',e=>{const g=pulling;if(!g||g.d!=d)return;const t=e.touches[0],dy=t.clientY-g.y0;
    if(!g.on){if($('menu-l').classList.contains('sliding')||dy<=0||dy<Math.abs(t.clientX-g.x0)||!e.cancelable){pulling=null;return}g.on=true;d.getAnimations().forEach(a=>a.finish());if(d.contains(document.activeElement)&&document.activeElement.matches('input,textarea'))document.activeElement.blur()}
    e.preventDefault();const gone=e.timeStamp-g.pt;if(gone>0){g.v=g.v*.4+(t.clientY-g.py)/gone*.6;g.py=t.clientY;g.pt=e.timeStamp}const y=Math.max(0,dy);g.y=g.stuck?70*(1-Math.exp(-y/180)):y;sheetAt(d,g.y)},{passive:false});
  const off=e=>{const g=pulling;if(!g||g.d!=d)return;pulling=null;if(!g.on)return;const v=e.timeStamp-g.pt>90?0:g.v;if(e.type=='touchend'&&!g.stuck&&(v>.5||g.y>Math.min(170,d.offsetHeight*.3)&&v>-.2))lower(d,g.y,v);else sheetBack(d,g.y)};
  d.addEventListener('touchend',off);d.addEventListener('touchcancel',off);
  // a tap on the darkened page around a window puts it away, and does nothing else; one with something written in it only gives a little
  const around=e=>{const r=d.getBoundingClientRect();return e.target==d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)};let began=false;
  d.addEventListener('pointerdown',e=>{began=around(e)});d.addEventListener('click',e=>{const on=began;began=false;if(!on||!around(e)||d.leaving)return;if(!dirty(d))lower(d);else if(narrow.matches&&!still())sheetBack(d,26)})}
// An opened photo comes out of its place on the page and goes back there. Two fingers or two taps make it larger, one finger then moves it, and pulling it down puts it away.
// While it moves it is a copy that lies over the row of photos (up); the row itself waits underneath.
let risen=null,emptied=null;
const phMid=r=>[r.left+r.width/2,r.top+r.height/2];
const upAt=()=>{risen.e.style.transform=`translate(${risen.x.toFixed(2)}px,${risen.y.toFixed(2)}px) scale(${risen.s.toFixed(4)})`};
const shade=k=>{$('v-bg').style.opacity=k;$('view').style.setProperty('--say',Math.max(0,k*2-1))};
function phLift(){if(risen)return risen;if(vRaf||vPos!=at)vTo(at,'instant');const a=$('v-belt').children[at]?.firstElementChild;if(!a)return null;const r=a.getBoundingClientRect();if(!r.width)return null;const e=a.cloneNode(true);e.className='v-up';e.querySelector('img').loading='eager';
  Object.assign(e.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});$('view').append(e);$('v-belt').classList.add('up');vLean();const[cx,cy]=phMid(r);return risen={e,w:r.width,h:r.height,r,cx,cy,x:0,y:0,s:1}}
function setDown(){if(!risen)return;risen.e.remove();risen=null;$('v-belt').classList.remove('up');shade(1)}
function phGlideTo(x,y,s,then,ms=300){const u=risen,from=u.e.style.transform||'none';u.x=x;u.y=y;u.s=s;upAt();u.a?.cancel();u.a=u.e.animate([{transform:from},{transform:u.e.style.transform}],{duration:still()?1:ms,easing:'cubic-bezier(.2,.8,.25,1)'});u.a.finished.then(()=>{if(risen===u){u.a=null;then?.()}},()=>{})}
const phReach=(u,s)=>{const k=ratioOf(strip[at]);return[Math.max(0,(Math.min(u.w,u.h*k)*s-innerWidth)/2),Math.max(0,(Math.min(u.h,u.w/k)*s-innerHeight)/2)]};
// how far the larger photo may go: to its own edges
function held2(u,x,y,s){const[a,b]=phReach(u,s),oy=b?innerHeight/2-u.cy:0;return[Math.max(-a,Math.min(a,x)),Math.max(oy-b,Math.min(oy+b,y))]}
function phSettle(x=risen.x,y=risen.y){if(risen.s<1.06)return phGlideTo(0,0,1,setDown);const s=Math.min(4,risen.s),k=s/risen.s;phGlideTo(...held2(risen,x*k,y*k,s),s)}
function zoomTap(px,py){const u=phLift();if(!u)return;if(u.s>1.05){shade(1);return phGlideTo(0,0,1,setDown)}const s=Math.max(2.4,Math.min(4,innerHeight/u.h));$('view').style.setProperty('--say',0);phGlideTo(...held2(u,(u.cx-px)*(s-1),(u.cy-py)*(s-1),s),s)}
const frameFor=i=>{const b=main.querySelector(`[data-view="${i}"]`),r=b?.querySelector('img')?.getBoundingClientRect();return r&&r.width&&r.bottom>0&&r.top<innerHeight&&r.right>8&&r.left<innerWidth-8?{b,r}:null};
// the photo as it lies on the page: as large as its frame there, and cut off where the frame cuts it
const laid=(u,f)=>{const k=Math.max(f.r.width/u.w,f.r.height/u.h),[x,y]=phMid(f.r),cx=Math.max(0,(u.w-f.r.width/k)/2),cy=Math.max(0,(u.h-f.r.height/k)/2),c=parseFloat(getComputedStyle(f.b).borderTopLeftRadius)||parseFloat(getComputedStyle(f.b.querySelector('img')).borderTopLeftRadius)||0;return{transform:`translate(${x-u.cx}px,${y-u.cy}px) scale(${k})`,clipPath:`inset(${cy}px ${cx}px round ${c/k}px)`}};
const whole='inset(0px 0px round 20px)',hideHome=f=>{if(emptied)emptied.style.visibility='';emptied=f?.b||null;if(emptied)emptied.style.visibility='hidden'};
function takeOut(){const v=$('view');v.leaving=false;shade(1);if(still())return;const f=frameFor(at),u=phLift();if(!u)return;hideHome(f);const o={duration:360,easing:'cubic-bezier(.2,.85,.25,1)'};
  $('v-bg').animate([{opacity:0},{opacity:1}],{duration:260});for(const c of v.querySelectorAll('.cap,.v-top'))c.animate([{opacity:0},{opacity:0,offset:.5},{opacity:1}],{duration:380});
  u.a=u.e.animate(f?[laid(u,f),{transform:'none',clipPath:whole}]:[{transform:'scale(.9)',opacity:0},{transform:'none',opacity:1}],o);u.a.finished.then(()=>{if(risen===u&&u.a){u.a=null;if(u.s==1&&!u.y&&!u.x&&!hand)setDown()}},()=>{})}
function putBack(){const v=$('view');if(!v.open||v.leaving)return;const b=main.querySelector('.reel');if(b){const{per,i}=rowAt(b);if(at<i||at>=i+per)b.scrollTo({left:restOf(b,at),behavior:'instant'})}
  const u=still()?null:phLift();if(!u){v.close();return}v.leaving=true;const now=getComputedStyle(u.e).transform,f=frameFor(at);hideHome(f);u.a?.cancel();const o={duration:300,easing:'cubic-bezier(.3,.7,.2,1)',fill:'forwards'},t=now=='none'?'none':now;
  $('v-bg').animate([{opacity:getComputedStyle($('v-bg')).opacity},{opacity:0}],{...o,duration:240});for(const c of v.querySelectorAll('.cap,.v-top'))c.animate([{opacity:getComputedStyle(c).opacity},{opacity:0}],{...o,duration:120});
  u.e.animate(f?[{transform:t,clipPath:whole},laid(u,f)]:[{transform:t,opacity:1},{transform:`translate(${u.x}px,${u.y+60}px) scale(${u.s*.8})`,opacity:0}],o).finished.finally(()=>{if(v.open)v.close()})}
$('view').addEventListener('close',()=>{const v=$('view');v.leaving=false;hand=null;setDown();hideHome(null);for(const e of[$('v-bg'),...v.querySelectorAll('.cap,.v-top')])e.getAnimations().forEach(a=>a.cancel())});
$('view').addEventListener('cancel',e=>{e.preventDefault();putBack()});
let hand=null,phTapped={t:0};
{const v=$('view'),two=e=>{const[a,b]=e.touches;return{d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)||1,x:(a.clientX+b.clientX)/2,y:(a.clientY+b.clientY)/2}},soft=(z,lo,hi)=>z<lo?lo-(lo-z)*.4:z>hi?hi+(z-hi)*.4:z;
 const hold=()=>{if(!risen?.a)return;const m=new DOMMatrix(getComputedStyle(risen.e).transform);risen.a.cancel();risen.a=null;risen.x=m.e;risen.y=m.f;risen.s=m.a;upAt()};
 const pinch=e=>{const u=phLift();if(!u)return;hold();const p=two(e);hand={kind:'pinch',d0:p.d,mx:p.x,my:p.y,x:u.x,y:u.y,s:u.s}};
 const pan=(x,y,t)=>{hold();hand={kind:'pan',x0:x,y0:y,x:risen.x,y:risen.y,px:x,py:y,pt:t,vx:0,vy:0}};
 const track=(x,y,t)=>{const g=hand,d=t-g.pt;if(d>0){g.vx=g.vx*.4+(x-g.px)/d*.6;g.vy=g.vy*.4+(y-g.py)/d*.6;g.px=x;g.py=y;g.pt=t}};
 const panTo=(x,y)=>{const g=hand,nx=g.x+x-g.x0,ny=g.y+y-g.y0,[a,b]=held2(risen,nx,ny,risen.s);risen.x=a+(nx-a)*.35;risen.y=b+(ny-b)*.35;upAt()};
 const letGo=t=>{const g=hand,rest=t-g.pt>90;phSettle(risen.x+(rest?0:g.vx*160),risen.y+(rest?0:g.vy*160))};
 v.addEventListener('touchstart',e=>{if(v.leaving||edge?.on){hand=null;return}if(e.target.closest('.cap,.v-top'))return;if(e.touches.length==2){e.preventDefault();pinch(e);return}if(e.touches.length>2)return;const t=e.touches[0];
  if(risen&&risen.s>1.05){pan(t.clientX,t.clientY,e.timeStamp);return}hand={kind:'wait',x0:t.clientX,y0:t.clientY,px:t.clientX,py:t.clientY,pt:e.timeStamp,vx:0,vy:0}},{passive:false});
 v.addEventListener('touchmove',e=>{const g=hand;if(!g||v.leaving)return;
  if(g.kind=='pinch'){e.preventDefault();if(e.touches.length<2)return;const p=two(e),s=soft(g.s*p.d/g.d0,1,4),k=s/g.s;risen.s=s;risen.x=p.x-risen.cx-(g.mx-risen.cx-g.x)*k;risen.y=p.y-risen.cy-(g.my-risen.cy-g.y)*k;upAt();shade(s<1?Math.max(.2,1-(1-s)*2):1);if(s>1)v.style.setProperty('--say',Math.max(0,1-(s-1)*4));return}
  const t=e.touches[0],dx=t.clientX-g.x0,dy=t.clientY-g.y0;track(t.clientX,t.clientY,e.timeStamp);
  if(g.kind=='wait'){if(Math.hypot(dx,dy)<5){if(dy>Math.abs(dx)&&e.cancelable)e.preventDefault();return}if(dy>Math.abs(dx)*1.2&&e.cancelable&&!edge?.on&&phLift()){hold();g.kind='down';g.y0=t.clientY;g.x0=t.clientX}else if(Math.abs(dx)>Math.abs(dy)&&e.cancelable&&!edge?.on&&g.x0>edgeWide){if(risen)setDown();g.kind='side';g.x0=t.clientX;vStop();g.from=at;g.lag=(at-vPos)*vUnit()}else{hand=null;return}}
  e.preventDefault();if(g.kind=='side'){g.d=t.clientX-g.x0+g.lag;return vDrag(g.from,g.d)}if(g.kind=='pan')panTo(t.clientX,t.clientY);
  else{const y=t.clientY-g.y0;risen.x=t.clientX-g.x0;risen.y=y>0?y:y*.3;risen.s=1-Math.min(.4,Math.max(0,y)/900);upAt();shade(Math.max(.1,1-Math.max(0,y)/360))}},{passive:false});
 const off=e=>{const g=hand;if(!g||v.leaving)return;
  if(g.kind=='pinch'){if(e.touches.length>=2)return;hand=null;if(risen.s<.78)return putBack();shade(1);if(risen.s>1.05)v.style.setProperty('--say',0);if(e.touches.length==1&&risen.s>1.05)return pan(e.touches[0].clientX,e.touches[0].clientY,e.timeStamp);return phSettle()}
  if(e.touches.length)return;const t=e.changedTouches[0];
  if(g.kind=='side'){hand=null;const v=e.timeStamp-g.pt>90?0:g.vx,n=g.d<0?1:-1,go=e.type=='touchend'&&strip[g.from+n]&&(Math.abs(g.d)>vUnit()*.22&&v*g.d>=-.02*Math.abs(g.d)||Math.abs(v)>.3&&v*g.d>0);return vTo(g.from+(go?n:0),calm()?'instant':'smooth')}
  if(g.kind=='down'){hand=null;if(e.type=='touchend'&&(risen.y>110||g.vy>.45&&risen.y>12&&e.timeStamp-g.pt<90))return putBack();shade(1);return phGlideTo(0,0,1,setDown)}
  const near=Math.hypot(t.clientX-g.x0,t.clientY-g.y0)<12;
  if(near&&e.type=='touchend'&&e.timeStamp-phTapped.t<320&&Math.hypot(t.clientX-phTapped.x,t.clientY-phTapped.y)<40){phTapped={t:0};hand=null;e.preventDefault();return zoomTap(t.clientX,t.clientY)}
  if(near)phTapped={t:e.timeStamp,x:t.clientX,y:t.clientY};if(g.kind=='pan')letGo(e.timeStamp);hand=null};
 v.addEventListener('touchend',off);v.addEventListener('touchcancel',off);
 // with a mouse: two clicks, then drag
 let byTouch=0;v.addEventListener('touchend',()=>{byTouch=performance.now()},true);
 v.addEventListener('dblclick',e=>{if(performance.now()-byTouch<700||v.leaving||!e.target.closest('#v-belt .mid span,.v-up'))return;zoomTap(e.clientX,e.clientY)});
 v.addEventListener('pointerdown',e=>{if(e.pointerType!='mouse'||e.button||!risen||risen.s<1.05||e.target.closest('.cap,.v-top'))return;e.preventDefault();pan(e.clientX,e.clientY,e.timeStamp);hand.mouse=true;v.setPointerCapture(e.pointerId)});
 v.addEventListener('pointermove',e=>{if(!hand?.mouse)return;track(e.clientX,e.clientY,e.timeStamp);panTo(e.clientX,e.clientY)});
 for(const t of['pointerup','pointercancel'])v.addEventListener(t,e=>{if(!hand?.mouse)return;letGo(e.timeStamp);hand=null});
 addEventListener('resize',()=>{if(risen&&!v.leaving){hand=null;setDown()}})}
// On a phone the tabs make room: reading on folds them up into the one that is open, and going back up, or a tap, brings them out again.
{const bar=$('tabs'),fold=on=>{if(on==bar.classList.contains('small'))return;const l=[...bar.children].filter(e=>e.dataset.tab),i=l.findIndex(e=>e.classList.contains('on'));bar.style.setProperty('--cols',l.map((_,k)=>k==Math.max(0,i)?'minmax(0,1fr)':'minmax(0,0fr)').join(' '));bar.classList.toggle('small',on)};
 let was=scrollY,sum=0,path=location.pathname;
 addEventListener('scroll',()=>{const y=Math.max(0,scrollY),d=y-was;was=y;if(path!=location.pathname||!narrow.matches){path=location.pathname;sum=0;fold(false);return}if(bar.classList.contains('sliding'))return;
  const end=document.documentElement.scrollHeight-innerHeight;const icon=fromIcon();if(y<(icon?60:24)||y>end-30){sum=0;fold(false);return}if(Math.abs(d)>400)return;sum=Math.sign(d)==Math.sign(sum)?sum+d:d;if(sum>(icon?36:16))fold(true);else if(sum<(icon?-14:-40))fold(false)},{passive:true});
 addEventListener('click',e=>{if(bar.classList.contains('small')&&bar.contains(e.target)){e.preventDefault();e.stopImmediatePropagation();sum=0;fold(false)}},true);
 bar.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))fold(false)})}
// The box for a reply does the same at any width: gone while reading on, back on the way up and at the end.
{const b=$('say-b'),gone=on=>{if(on!=b.classList.contains('gone'))b.inert=b.classList.toggle('gone',on)};let was=scrollY,sum=0,path=location.pathname;
 addEventListener('scroll',()=>{const y=Math.max(0,scrollY),d=y-was;was=y;const end=document.documentElement.scrollHeight-innerHeight;if(path!=location.pathname||y<60||y>end-30){path=location.pathname;sum=0;gone(false);return}if(Math.abs(d)>400)return;sum=Math.sign(d)==Math.sign(sum)?sum+d:d;if(sum>36)gone(true);else if(sum<-14)gone(false)},{passive:true})}
// A finger that is held down and moved along a row of choices takes a drop of glass with it, and letting go picks the one it is on. Off the row, the drop goes home and nothing is picked. A plain tap is left alone, except that the bar at the foot sends its drop across.
// The glass is made of copies of the row: one lies under it with a hole where the drop is, one is in the middle of the drop, a little larger, and a few thin rings towards the rim, each larger than the last, bend what is under the edge.
// Along the menu it is a plain bar that goes up and down. A swipe scrolls the menu, so there the finger has to rest for a moment first; then the menu moves on by itself when the finger comes to its top or foot. The song chart does the same with the page, under a pane of glass as wide as the chart, and letting go opens the song.
{let run=null,drop=null,swallow=0;const RINGS=7;
 const pill=(x,y,w,h,r)=>{r=Math.max(0,Math.min(r,w/2,h/2));const n=v=>v.toFixed(2),c=(a,b)=>`a${n(r)} ${n(r)} 0 0 1 ${n(a)} ${n(b)}`;return`M${n(x+r)} ${n(y)}h${n(w-2*r)}${c(r,r)}v${n(h-2*r)}${c(-r,r)}h${n(2*r-w)}${c(-r,-r)}v${n(2*r-h)}${c(r,-r)}z`};
 const spring=(o,to,k,d,dt)=>{for(let i=0;i<4;i++){const s=dt/4;o.v+=((to-o.x)*k-o.v*d)*s;o.x+=o.v*s}};
 const at=(r,x,y)=>{const b=r.box.getBoundingClientRect(),o=r.tall?24:64;if(y<b.top-o||y>b.bottom+o||x<b.left-o||x>b.right+o)return null;
  let best=null,d=1/0;for(const i of r.items){const q=i.getBoundingClientRect(),k=r.tall?Math.max(q.top-y,y-q.bottom,0):Math.max(q.left-x,x-q.right,0);if(k<d){d=k;best=i}}return best};
 const copy=(i,q,weight)=>{const e=document.createElement('span'),c=getComputedStyle(i);for(const n of i.childNodes)e.append(n.cloneNode(true));
  for(const k of['display','placeContent','placeItems','gap','padding','fontFamily','fontSize','lineHeight','letterSpacing','textAlign','whiteSpace'])e.style[k]=c[k];
  if(c.display=='block')Object.assign(e.style,{display:'grid',placeContent:'center'});
  Object.assign(e.style,{left:q.x+'px',top:q.y+'px',width:q.w+'px',height:q.h+'px',fontWeight:weight});
  const from=i.querySelectorAll('svg');e.querySelectorAll('svg').forEach((v,n)=>{const d=getComputedStyle(from[n]);Object.assign(v.style,{display:d.display,width:d.width,height:d.height,fill:d.fill=='none'?'none':'currentColor',stroke:d.stroke=='none'?'none':'currentColor',strokeWidth:d.strokeWidth,strokeLinecap:d.strokeLinecap,strokeLinejoin:d.strokeLinejoin})});
  e.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));return e};
 const tidy=d=>{if(d.done)return;d.done=true;d.lens.remove();d.box.classList.remove('sliding','raised');d.items.forEach(x=>x.classList.remove('at'));if(drop===d)drop=null};
 const make=r=>{const{box,items}=r,old=drop;if(old)tidy(old);
  const b=box.getBoundingClientRect(),d=drop={box,items,tall:r.tall,left:b.left+box.clientLeft,home:r.from||items[0],lift:{x:0,v:0},born:performance.now(),q:new Map};
  for(const i of items){const q=i.getBoundingClientRect();d.q.set(i,{x:q.left-d.left,y:q.top-b.top-box.clientTop,w:q.width,h:q.height})}
  const s=d.q.get(r.tall?r.now||d.home:d.home);d.to=d.home;d.pos={x:r.tall?s.y+s.h/2:s.x+s.w/2,v:0};d.w={x:s.w,v:0};if(old?.box===box)d.pos=old.pos;
  const l=d.lens=document.createElement('div');l.className='lens';l.setAttribute('aria-hidden','true');l.inert=true;d.body=document.createElement('i');l.append(d.body);
  if(r.list){d.rim=document.createElement('b');l.append(d.rim)}
  if(!r.tall){const c=getComputedStyle(d.home),other=items.find(i=>i!==d.home)||d.home,row=(cls,w)=>{const o=document.createElement('div'),n=document.createElement('div');o.className=cls;n.append(...items.map(i=>copy(i,d.q.get(i),w)));o.append(n);return o};
   d.r=parseFloat(c.borderTopLeftRadius)||0;l.style.setProperty('--rest',r.from?c.backgroundColor:'transparent');
   d.base=row('flat',getComputedStyle(other).fontWeight);d.rings=[...Array(RINGS+1)].map(()=>row('bent',c.fontWeight));d.rim=document.createElement('b');l.prepend(d.base);l.append(...d.rings,d.rim)}
  box.append(l);box.classList.add('sliding');d.last=performance.now();paint(d);requestAnimationFrame(()=>{if(!d.done&&!d.free)box.classList.add('raised')});requestAnimationFrame(t=>step(d,t));return d};
 // where the drop wants to be: under the finger, or on the choice it was let go on
 const aim=d=>{const r=d.free?null:run,q=d.q.get(d.to);if(!r||!r.now)return d.tall?q.y+q.h/2:q.x+q.w/2;
  const a=d.q.get(d.items[0]),z=d.q.get(d.items[d.items.length-1]);if(d.tall)return Math.max(a.y+a.h/2,Math.min(z.y+z.h/2,r.y-d.box.getBoundingClientRect().top));
  return Math.max(a.x+a.w/2-5,Math.min(z.x+z.w/2+5,inBox(d,r.x)))};
 // the row is a little larger while it is held, so a place on the screen is not quite the same place in it
 const inBox=(d,x)=>{const b=d.box.getBoundingClientRect();return(x-b.left)*d.box.offsetWidth/(b.width||1)-d.box.clientLeft};
 const paint=d=>{const q=d.q.get(d.to),l=Math.max(0,d.lift.x);
  if(d.rim&&d.tall){const h=q.h-6+14*l,side=5-11*l;for(const e of[d.body,d.rim])Object.assign(e.style,{left:side+'px',right:side+'px',height:h+'px',transform:`translateY(${(d.pos.x-h/2).toFixed(2)}px)`});d.lens.style.setProperty('--up',Math.min(1,.5+l/2).toFixed(3));return}
  if(d.tall){Object.assign(d.body.style,{width:'',height:q.h+'px',transform:`translateY(${(d.pos.x-q.h/2).toFixed(2)}px)`});return}
  const pull=still()?0:Math.min(.24,Math.abs(d.pos.v)/5200)*Math.min(1,l),w=(d.w.x+Math.min(26,d.w.x*.24)*l)*(1+pull),h=(q.h+12*l)*(1-pull*.3),x=d.pos.x-w/2,y=q.y+(q.h-h)/2,cx=d.pos.x,cy=q.y+q.h/2,r=d.r+(h/2-d.r)*Math.min(1,l*1.5),rim=Math.min(13,h*.22),hole=pill(x,y,w,h,r);
  d.base.style.clipPath=`path(evenodd,"M-60 -60h${Math.round(d.box.offsetWidth+120)}v${Math.round(d.box.offsetHeight+120)}h-${Math.round(d.box.offsetWidth+120)}z${hole}")`;
  for(const e of[d.body,d.rim])Object.assign(e.style,{width:w+'px',height:h+'px',borderRadius:r+'px',transform:`translate(${x.toFixed(2)}px,${y.toFixed(2)}px)`});
  d.lens.style.setProperty('--up',Math.min(1,l).toFixed(3));
  d.rings.forEach((e,i)=>{const o=rim*i/RINGS,n=rim*(i+1)/RINGS+.3,t=i<RINGS?1-(i+.5)/RINGS:0,k=1+l*(.1+.42*t*t),cut=a=>pill(x+a,y+a,w-2*a,h-2*a,r-a);
   e.style.clipPath=i<RINGS?`path(evenodd,"${cut(o)}${cut(n)}")`:`path("${cut(o)}")`;e.firstChild.style.transform=`translate(${(cx*(1-k)).toFixed(2)}px,${(cy*(1-k)).toFixed(2)}px) scale(${k.toFixed(4)})`})};
 const step=(d,t)=>{if(d.done)return;if(!d.box.isConnected)return tidy(d);const dt=Math.min(.034,Math.max(.001,(t-d.last)/1e3));d.last=t;
  if(!d.free&&run){const i=run.now||d.home;if(i!==d.to){d.to=i;if(d.tall)d.items.forEach(x=>x.classList.toggle('at',x===run.now))}if(d.tall)creep(run,d)}
  const to=aim(d),up=d.free&&(d.slow||Math.abs(d.pos.x-to)<d.q.get(d.to).w*.45)?0:1;
  if(still()){d.pos.x=to;d.pos.v=0;d.w.x=d.q.get(d.to).w;d.lift.x=up}else{if(d.free||d.tall)spring(d.pos,to,d.free?420:900,d.free?34:52,dt);else{/* under the finger: what it was away from it at first is gone in a moment, and then it stays there */d.off??=d.pos.x-to;d.off*=Math.exp(-dt/.028);const x=to+d.off;d.pos.v=d.pos.v*.7+(x-d.pos.x)/dt*.3;d.pos.x=x}spring(d.w,d.q.get(d.to).w,420,34,dt);spring(d.lift,up,520,34,dt)}
  paint(d);if(d.free&&t>d.keep&&Math.abs(d.pos.x-to)<.5&&Math.abs(d.pos.v)<12&&Math.abs(d.lift.x)<.02&&Math.abs(d.lift.v)<.4||d.free&&t>d.keep+1500)return tidy(d);requestAnimationFrame(t=>step(d,t))};
 const creep=(r,d)=>{if(r.list){const f=$('tabs').getBoundingClientRect(),foot=(f.height&&f.top>innerHeight/2?Math.min(innerHeight,f.top):innerHeight)-50,v=r.y<110?-Math.min(10,(110-r.y)/5):r.y>foot?Math.min(10,(r.y-foot)/5):0;if(v){scrollBy({top:v,behavior:'instant'});r.now=at(r,r.x,r.y)}return}const m=$('menu-l').parentNode,b=m.getBoundingClientRect(),up=b.top+46-r.y,down=r.y-(b.bottom-46),v=up>0?-Math.min(9,up/4):down>0?Math.min(9,down/4):0;if(v&&m.scrollHeight>m.clientHeight+1){m.scrollTop+=v;r.now=at(r,r.x,r.y)}};
 const begin=r=>{r.on=gripped=true;clearTimeout(r.t);try{r.box.setPointerCapture(r.id)}catch{}r.now=at(r,r.x,r.y);r.drop=make(r);if(r.tall)r.now?.classList.add('at')};
 const free=(d,to,keep=0)=>{d.to=to;d.free=true;d.keep=performance.now()+keep;d.box.classList.remove('lifted')};
 const end=(r,pick)=>{run=null;gripped=false;clearTimeout(r.t);if(!r.on)return;const d=r.drop,i=pick?r.now:null,go=i&&(r.tall||i!==r.from);
  if(r.tall)tidy(d);else free(d,i||d.home,go&&i.dataset.slide?430:0);if(go)i.click()};
 addEventListener('pointerdown',e=>{if(run){if(e.pointerId!=run.id)end(run,false);return}const box=!e.button&&e.isPrimary&&e.target.closest?.(rails+',.ls');if(!box||box.classList.contains('small'))return;
  const items=[...box.querySelectorAll('a,button:not(:disabled)')],r=run={box,items,id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,tall:box.matches('#menu-l,.ls'),list:box.matches('.ls'),from:items.find(x=>x.matches('.on,[aria-pressed=true],.jump>[aria-current]')),on:false};swallow=0;
  r.t=setTimeout(()=>run===r&&begin(r),r.list?260:r.tall?320:130)},true);
 addEventListener('pointermove',e=>{const r=run;if(!r||e.pointerId!=r.id)return;r.x=e.clientX;r.y=e.clientY;if(!r.on){const dx=Math.abs(r.x-r.x0),dy=Math.abs(r.y-r.y0);if(r.tall){if(Math.hypot(dx,dy)>8){clearTimeout(r.t);run=null}}else if(dx>3&&dx>dy)begin(r);return}r.now=at(r,r.x,r.y)},true);
 addEventListener('pointerup',e=>{const r=run;if(!r||e.pointerId!=r.id)return;r.x=e.clientX;r.y=e.clientY;if(r.on){swallow=performance.now()+400;r.now=at(r,r.x,r.y)}
  else if((r.box.id=='tabs'||r.box.matches('.mons'))&&!still()){const i=at(r,r.x,r.y);if(i&&i!==r.from&&i.dataset.tab!='menu')free(make(r),i)}end(r,true)},true);
 addEventListener('pointercancel',e=>{if(run&&e.pointerId==run.id)end(run,false)},true);
 // the browser's own click at the end of a slide would pick a second time
 addEventListener('click',e=>{if(e.isTrusted&&performance.now()<swallow&&e.detail){swallow=0;e.preventDefault();e.stopImmediatePropagation()}},true);
 addEventListener('touchmove',e=>{if(run?.on&&e.cancelable)e.preventDefault()},{passive:false,capture:true});
 addEventListener('dragstart',e=>{if(e.target.closest?.(rails+',.ls'))e.preventDefault()});addEventListener('contextmenu',e=>{if(run?.on&&e.target.closest?.(rails+',.ls'))e.preventDefault()})}
// A tab that is already open goes back to where it starts.
$('tabs').addEventListener('click',e=>{const a=e.target.closest('a');if(!a||where(a)!=where())return;e.preventDefault();e.stopPropagation();const o={behavior:still()?'auto':'smooth'};if(where(a)=='albums')$('albums-list').scrollIntoView(o);else scrollTo({top:0,...o})});
$('menu').addEventListener('click',e=>{const a=e.target.closest('#menu-l a');if(!a||where(a)!=where())return;lower($('menu'));const to=where(a),o={behavior:still()?'auto':'smooth'};if(to=='albums'||to=='contact')$(to=='albums'?'albums-list':'contact-s').scrollIntoView(o);else scrollTo({top:0,...o})});

/* ---------- actions ---------- */
let tl=null;
const cross='<svg viewBox="0 0 20 20" aria-hidden="true"><path stroke="currentColor" stroke-width="3" d="M3 3l14 14M17 3L3 17"/></svg>',chev=d=>`<svg viewBox="0 0 20 20" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="3" d="${d<0?'M3 14l7-8 7 8':'M3 6l7 8 7-8'}"/></svg>`;
function trackRows(){$('t-rows').innerHTML=tl.rows.map((t,i)=>`<div class="t-row"><input id="t-${i}" data-i="${i}" maxlength="80" aria-label="Track ${i+1}" value="${esc(t.name)}"><button type="button" data-mv="-1" data-i="${i}" aria-label="Move up" ${i?'':'disabled'}>${chev(-1)}</button><button type="button" data-mv="1" data-i="${i}" aria-label="Move down" ${i<tl.rows.length-1?'':'disabled'}>${chev(1)}</button><button type="button" data-mv="0" data-i="${i}" aria-label="Remove track">${cross}</button></div>`).join('')}
function addTrack(){tl.rows.push({id:'t'+Date.now().toString(36)+tl.rows.length,name:''});trackRows();$('t-'+(tl.rows.length-1)).focus()}
function openTracks(al,fresh,vals){const a=albums.find(x=>x.id==al);tl={al,rows:(vals?.rows||a.tracks).map(t=>({...t}))};$('t-h').textContent='Edit '+a.name;for(const k of['about','en'])$('t-'+k).value=vals?.[k]??a[k];$('t-err').textContent='';trackRows();$('tl').showModal();if(fresh)addTrack()}
$('t-rows').oninput=e=>{tl.rows[e.target.dataset.i].name=e.target.value};
$('t-rows').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,m=+b.dataset.mv,[t]=tl.rows.splice(i,1);if(m)tl.rows.splice(i+m,0,t);trackRows()};
$('t-new').onclick=addTrack;
$('t-rows').onkeydown=e=>{if(e.key=='Enter'&&!e.isComposing&&e.target.tagName=='INPUT'){e.preventDefault();addTrack()}};
$('t-form').onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;$('t-save').disabled=true;
  try{await db.doc('tracklists/'+tl.al).set({tracks:tl.rows.map(t=>({id:t.id,name:t.name.trim()})).filter(t=>t.name),about:$('t-about').value.trim(),en:$('t-en').value.trim()});$('tl').close()}catch(x){$('t-err').textContent=why(x)}
  busy=false;$('t-save').disabled=false};
let songs=null,catalogue=null;
const moves=(i,n,what)=>`<button type="button" data-mv="-1" aria-label="Move ${what} up" ${i?'':'disabled'}>${chev(-1)}</button><button type="button" data-mv="1" aria-label="Move ${what} down" ${i<n-1?'':'disabled'}>${chev(1)}</button><button type="button" data-mv="0" aria-label="Remove ${what}">${cross}</button>`;
/* the music wall */
let mw=null;
function wallRows(){if(mw.kind!='wall')return rankRows();$('mw-n').textContent=mw.list.length?`They hang in this order, in the shape of a heart. The first ${heartFor(mw.list.length).big==2?'two':'three'} get the big frames.`:'Choose as many covers as you like at once. You can name and move them afterwards.';
  $('mw-rows').innerHTML=mw.list.map((x,i)=>{const n=`album ${i+1}`;return`<div class="hung" data-i="${i}"><img alt="" src="/_blob/${esc(small(x))}"><input data-f="t" maxlength="120" aria-label="Title of ${n}" placeholder="Album" value="${esc(x.t)}"><input data-f="a" maxlength="120" aria-label="Artist of ${n}" placeholder="Artist" value="${esc(x.a)}"><input data-f="line" maxlength="160" aria-label="Your line about ${n}" placeholder="Why it’s here (optional)" value="${esc(x.line)}"><strong>No. ${i+1}</strong>${moves(i,mw.list.length,n)}<details${mw.open==x.asset?' open':''}><summary>What the back says</summary><div><input data-f="y" maxlength="40" aria-label="Year ${n} came out" placeholder="Year" value="${esc(x.y)}"><input data-f="g" maxlength="60" aria-label="Genre of ${n}" placeholder="Genre" value="${esc(x.g)}"><textarea data-f="tr" maxlength="9000" aria-label="Songs on ${n}, one on each line" placeholder="Songs, one on each line">${esc((x.tr||[]).join('\n'))}</textarea>${catalogue?'<button type="button" class="btn line" data-look>Find these for me</button><p class="meta" role="status" style="grid-column:1/-1"></p>':''}</div></details></div>`}).join('')}
// The charts use the same form with fewer fields: a name, a song's artist, and how often it was played.
// While the songs follow a playlist there is nothing to arrange here.
function followed(){const on=mw.kind=='songs'&&!!mw.from.trim(),at=got.lists.find(l=>l.id=='songs')?.at;$('mw-pl').hidden=mw.kind!='songs'||!window.claude?.desk?.follow;
  $('mw-rows').hidden=$('mw-find').hidden=on;$('mw-blank').hidden=on||mw.kind=='wall';$('mw-add').parentNode.style.display=on||!assets?'none':'';if(on)$('mw-n').textContent=`The songs come from this playlist, in its order, and are read again seven times a day.${at&&mw.from.trim()==songsFrom()?` Last read: ${new Date(at).toLocaleString('en-GB',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}. Save to read it now.`:''} To pick the songs yourself, empty the link.`;return on}
$('mw-from').oninput=e=>{mw.from=e.target.value;$('mw-err').textContent='';wallRows()};
function rankRows(){const song=mw.kind=='songs';$('mw-err').textContent='';$('mw-n').textContent=!song?'They go round in this order, beginning with the first.':mw.list.length>places?`Only the first ${places} are shown on the page.`:'They are listed in this order, without numbers.';
  $('mw-rows').innerHTML=mw.list.map((x,i)=>{const n=`number ${i+1}`;return`<div class="hung rank" data-i="${i}">${x.asset?`<img alt="" src="/_blob/${esc(small(x))}">`:'<i></i>'}<input data-f="t" maxlength="120" aria-label="Name of ${n}" placeholder="${song?'Song':'Artist'}" value="${esc(x.t)}">${song?`<input data-f="a" maxlength="120" aria-label="Artist of ${n}" placeholder="Artist" value="${esc(x.a)}"><input data-f="n" inputmode="numeric" maxlength="7" aria-label="Plays of ${n}" placeholder="Plays (optional)" value="${esc(x.n)}">`:''}<strong>No. ${i+1}</strong>${moves(i,mw.list.length,n)}${song?'':`<details${mw.open==x?' open':''}><summary>What the back says</summary><div class="one-col">${[['from','Where they’re from'],['first','First album and its year'],['g','Genre']].map(([f,p])=>`<input data-f="${f}" maxlength="${f=='g'?60:120}" aria-label="${p}, ${n}" placeholder="${p}" value="${esc(x[f])}">`).join('')}${[['tr','Known for: songs, one on each line'],['on','What you play: songs, one on each line']].map(([f,p])=>`<textarea data-f="${f}" maxlength="3000" aria-label="${p}, ${n}" placeholder="${p}">${esc((x[f]||[]).join('\n'))}</textarea>`).join('')}</div></details>`}</div>`}).join('');followed()}
$('mw-blank').onclick=()=>{if(busy)return;mw.list.push({t:'',a:''});wallRows();$('mw-rows').lastElementChild.querySelector('input').focus()};
function openWall(v,kind='wall'){const l=kind=='wall'?hung():chartOf(kind);mw={kind,list:(v||l).map(x=>({...x})),was:l,fresh:[],from:kind=='songs'?songsFrom():''};$('mw-from').value=mw.from;$('mw-h').textContent='Edit the '+(kind=='wall'?'albums':kind);$('mw-err').textContent='';$('mw-files').value='';wallRows();albumFinder();followed();$('mw').showModal()}
// Find an album by name, or by its Apple Music link: the cover and what the back says come with it.
const backOf=async x=>{let b={};try{b=await catalogue.songs(x.id,x.c)}catch{}const y=b.y||x.y,g=b.g||x.g;return{...(y?{y}:{}),...(g?{g}:{}),...(b.tr?.length?{tr:b.tr}:{})}};
function albumFinder(){const el=$('mw-find');if(!catalogue||!assets){el.innerHTML='';return}
  el.innerHTML=`<input type="search" autocomplete="off" maxlength="600" aria-label="Find ${{wall:'an album',artists:'an artist',songs:'a song'}[mw.kind]}" placeholder="${{wall:'Album and artist, or its Apple Music link',artists:'Artist',songs:'Song and artist'}[mw.kind]}"><div class="hits"></div><p class="meta" role="status" style="margin-top:6px">${{wall:'The cover, the year and the songs come with it.',artists:'Their portrait from Apple Music comes with it. What the back says is yours to write.',songs:'The cover comes with it.'}[mw.kind]}</p>`;
  const[q,hits,say]=el.children,tell=x=>{say.textContent=x};let mine=0,t=0,found=[];
  const run=async()=>{const v=q.value.trim(),my=++mine;hits.innerHTML='';tell('');if(v.length<2)return;tell('Looking…');let l=null;try{l=mw.kind=='songs'?(await songs(v)).filter(x=>x.art):mw.kind=='artists'?await catalogue.artists(v):await catalogue.find(v)}catch{}if(my!=mine)return;
    found=l||[];tell(l?l.length?'':mw.kind=='wall'?'Nothing found. Try adding the artist, or paste the album’s Apple Music link.':'Nothing found. Try another spelling, or add it without a picture.':'Search isn’t answering just now. Try again in a moment, or add the cover from your photos.');
    hits.innerHTML=found.map((x,i)=>`<button type="button" data-i="${i}"><img alt="" src="${esc(catalogue.cover(x.art))}"><span><strong>${esc(mw.kind=='artists'?x.a:x.t)}</strong>${esc((mw.kind=='artists'?[x.t,x.y]:mw.kind=='songs'?[x.a,x.al]:[x.a,x.y,x.n&&plural(x.n,'song')]).filter(Boolean).join(', '))}</span></button>`).join('')};
  q.oninput=()=>{clearTimeout(t);mine++;t=setTimeout(run,/https?:/.test(q.value)?0:450)};
  q.onkeydown=e=>{if(e.key=='Enter'&&!e.isComposing){e.preventDefault();clearTimeout(t);run()}};
  hits.onclick=async e=>{const b=e.target.closest('button'),me=mw;if(!b||busy)return;const x=found[b.dataset.i],rank=me.kind!='wall',name=me.kind=='artists'?x.a:x.t;busy=true;$('mw-save').disabled=true;hits.querySelectorAll('button').forEach(k=>k.disabled=true);tell(`Bringing in ${name}…`);
    try{const[r,more]=await Promise.all([fetch(catalogue.cover(x.art,true)),rank?{}:backOf(x)]);if(!r.ok)throw 0;const p=await shrink(await r.blob()),u=await send(p,!rank);me.fresh.push(...Object.values(u));const at=x.id&&me.kind!='songs'?{id:String(x.id)}:{};me.list.push(rank?{...u,w:p.w,h:p.h,t:name,a:me.kind=='songs'?x.a:'',...at}:{...u,w:p.w,h:p.h,t:x.t,a:x.a,line:'',...more,...at});wallRows();q.value='';hits.innerHTML='';tell(`${name} is ${rank?`number ${me.list.length}`:'at the end of the list'}.${rank||more.tr?'':' Its songs didn’t come through, so add them under “What the back says”.'}`)}
    catch{tell('That cover didn’t come through. Try again.');hits.querySelectorAll('button').forEach(k=>k.disabled=false)}
    busy=false;$('mw-save').disabled=false}}
async function lookUp(b){const x=mw.list[b.closest('.hung').dataset.i],say=b.nextElementSibling,v=[x.t,x.a].filter(s=>s.trim()).join(' ');if(!v){say.textContent='Write the album’s name first.';return}
  b.disabled=true;say.textContent='Looking…';let l=null;try{l=await catalogue.find(v)}catch{}const f=l?.[0],more=f&&await backOf(f);
  if(!f){b.disabled=false;say.textContent=l?'Nothing found under that name.':'Search isn’t answering just now. Try again in a moment.';return}
  Object.assign(x,more);if(!x.a.trim())x.a=f.a;if(f.id){x.id=String(f.id);delete x.pid}mw.open=x.asset;const i=mw.list.indexOf(x);wallRows();const r=$('mw-rows').children[i];if(r){r.querySelector('[role=status]').textContent=`From ${f.t}, ${f.a}. Change anything that’s off.`;r.querySelector('[data-look]').focus()}}
$('mw-rows').oninput=e=>{const x=mw.list[e.target.closest('.hung').dataset.i],f=e.target.dataset.f;if(f)x[f]=f=='tr'||f=='on'?e.target.value.split('\n'):e.target.value;if(f=='t'||f=='a'){delete x.id;delete x.pid}};
$('mw-rows').onclick=e=>{const k=e.target.closest('[data-look]');if(k)return lookUp(k);const b=e.target.closest('[data-mv]');if(!b||busy)return;const i=+b.closest('.hung').dataset.i,m=+b.dataset.mv,[x]=mw.list.splice(i,1);
  if(m)mw.list.splice(i+m,0,x);else if(mw.fresh.includes(x.asset)){mw.fresh=mw.fresh.filter(a=>a!=x.asset&&a!=x.sm&&a!=x.xs);drop(x)}
  wallRows();const l=$('mw-rows').children[m?i+m:Math.min(i,mw.list.length-1)];(l?.querySelector(`[data-mv="${m}"]:not(:disabled)`)||l?.querySelector('[data-mv]:not(:disabled)'))?.focus()};
$('mw-rows').onkeydown=e=>{if(e.key=='Enter'&&e.target.dataset.f&&e.target.tagName=='INPUT')e.preventDefault()};
$('mw-files').onchange=async()=>{const fs=[...$('mw-files').files],me=mw,bad=[];if(!fs.length||busy)return;busy=true;$('mw-save').disabled=true;$('mw-err').textContent='';let n=0;
  for(const f of fs){$('mw-add').textContent=`Uploading ${++n} of ${fs.length}`;let q;try{q=await shrink(f)}catch{bad.push(f.name+' (this browser can’t open it, so save it as a JPG first)');continue}
    try{const u=await send(q,me.kind=='wall');me.fresh.push(...Object.values(u));me.list.push({...u,w:q.w,h:q.h,t:'',a:'',line:''});wallRows()}catch{bad.push(f.name+' (upload failed)')}}
  busy=false;$('mw-save').disabled=false;$('mw-add').textContent='Add covers from your photos';$('mw-files').value='';if(bad.length)$('mw-err').textContent='Not uploaded: '+bad.join(', ')};
$('mw').addEventListener('close',()=>{mw.fresh.splice(0).forEach(drop)}); // cancelled: don't keep covers nobody will see
$('mw-form').onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;$('mw-save').disabled=true;const me=mw,kept=new Set(me.list.map(x=>x.asset));
  if(followed()){$('mw-save').textContent='Reading the playlist';try{await window.claude.desk.follow(me.from.trim());$('mw').close()}catch(x){$('mw-err').textContent=x?.code=='no_playlist'?'That playlist can’t be read. Use the link of a public Apple Music playlist, or try again in a moment.':why(x)}$('mw-save').textContent='Save';busy=false;$('mw-save').disabled=false;return}
  if(me.kind!='wall'){const i=me.list.findIndex(x=>!x.t.trim());if(i>=0){$('mw-err').textContent=`Number ${i+1} needs a name.`;$('mw-rows').children[i].querySelector('input').focus();busy=false;$('mw-save').disabled=false;return}}
  try{await db.doc('tracklists/'+me.kind).set({list:me.kind!='wall'?onChart({list:me.list.map(x=>({...x,t:x.t.trim(),a:String(x.a||'').trim(),n:String(x.n??'').replace(/\D/g,'')}))}):me.list.map(({asset,sm,xs,w,h,t,a,line,big,id,pid,...rest})=>({asset,...(sm?{sm}:{}),...(xs?{xs}:{}),w,h,t:t.trim(),a:a.trim(),line:line.trim(),big,...(id?{id}:{}),...(pid?{pid}:{}),...sheet(rest)}))});me.fresh=[];$('mw').close();me.was.filter(x=>x.asset&&!kept.has(x.asset)).forEach(drop)}catch(x){$('mw-err').textContent=why(x)}
  busy=false;$('mw-save').disabled=false};
/* a tour stop */
let st=null;
function stopPic(){const p=st.pics[0];$('u-row').innerHTML=p?`<div class="w-ph one"><img alt="" src="/_blob/${esc(small(p))}"><button type="button">Remove photo</button><input maxlength="300" aria-label="Description, not shown on the page" placeholder="What’s in the photo (optional, not shown)" value="${esc(p.alt)}"></div>`:'';$('u-add').textContent='Add a photo';$('u-add').parentNode.style.display=p?'none':''}
function openStop(id){const t=id?stops().find(x=>x.id==id):null;if(id&&!t)return;st={t,pics:t?pics(t):[],fresh:[]};
  $('u-h').textContent=t?'Edit this stop':'New stop';$('u-date').value=t?.date||today();$('u-title').value=t?.title||'';$('u-body').value=(t?.body||'').slice(0,200);$('u-err').textContent='';$('u-file').value='';
  $('u-pw').hidden=!!t?.x||!assets;$('u-rec').hidden=!t?.x;$('u-del').hidden=!t;$('u-del').textContent=t?.x?'Take off the tour':'Delete';stopPic();$('ts').showModal()}
$('u-row').onclick=e=>{if(!e.target.closest('button')||busy)return;const[x]=st.pics.splice(0,1);if(st.fresh.includes(x.asset)){st.fresh=[];drop(x)}stopPic()};
$('u-row').oninput=e=>{st.pics[0].alt=e.target.value};
$('u-file').onchange=async()=>{const f=$('u-file').files[0],me=st;if(!f||busy)return;busy=true;$('u-save').disabled=true;$('u-err').textContent='';$('u-add').textContent='Uploading';let q;
  try{q=await shrink(f);const u=await send(q);me.fresh=Object.values(u);me.pics=[{...u,w:q.w,h:q.h,cap:'',n:1}]}catch{$('u-err').textContent=q?'That photo didn’t upload. Try again.':'This browser can’t open that photo. Save it as a JPG first.'}
  busy=false;$('u-save').disabled=false;$('u-file').value='';stopPic()};
$('ts').addEventListener('close',()=>{st.fresh.splice(0).forEach(drop)});
const stopKey=t=>got.tour.some(x=>x.id==t?.id)?t.id:'t'+Date.now().toString(36);
const stopDoc=(o={})=>({title:$('u-title').value.trim(),body:$('u-body').value.replace(/\s+/g,' ').trim(),date:$('u-date').value,at:st.t?.at||Date.now(),...(st.t?.x?{rec:st.t.x.id}:st.pics.length?{photos:st.pics.map(x=>described({...x,cap:''},x.alt))}:{}),...o});
$('u-form').onsubmit=async e=>{e.preventDefault();if(busy)return;const p=stopDoc(),old=st.t&&!st.t.x?pics(st.t):[];
  if(!p.date){$('u-err').textContent='Pick a date first.';return}
  if(!p.title&&!p.body&&!p.photos&&!p.rec){$('u-err').textContent='Add where she was, what she did, or a photo.';return}
  busy=true;$('u-save').disabled=true;
  try{const id=stopKey(st.t);await db.doc('tour/'+id).set(p);st.fresh=[];$('ts').close();old.filter(x=>x.asset!=p.photos?.[0]?.asset).forEach(drop)}catch(x){$('u-err').textContent=why(x)}
  busy=false;$('u-save').disabled=false};
$('u-del').onclick=async()=>{const t=st.t;if(busy||!t)return;
  if(!t.x)return ask('Delete this stop?',async()=>{await db.doc('tour/'+t.id).delete();$('ts').close();for(const p of pics(t))await drop(p)},pics(t).length?'Its photo will be deleted too. This can’t be undone.':undefined);
  busy=true;try{const{x,id,...d}=t;await db.doc('tour/'+stopKey(t)).set({title:d.title,body:d.body,date:d.date,at:d.at||Date.now(),rec:x.id,off:true});$('ts').close()}catch(z){$('u-err').textContent=why(z)}busy=false};
let gn=null;
function genreRows(){$('g-rows').innerHTML=gn.map((g,i)=>`<div class="t-row"><input id="g-${i}" data-i="${i}" maxlength="40" aria-label="Genre ${i+1}" placeholder="Like Slow songs" value="${esc(g.name)}">${moves(i,gn.length,'genre')}</div>`).join('')}
function openGenres(v){gn=(v||genres()).map(g=>({...g}));$('g-err').textContent='';genreRows();$('gn').showModal()}
const newGenre=name=>({id:'g'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),name}),sameGenre=(l,name)=>l.find(g=>g.name.toLowerCase()==name.toLowerCase());
$('g-rows').oninput=e=>{gn[e.target.dataset.i].name=e.target.value};
$('g-rows').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.parentNode.firstChild.dataset.i,m=+b.dataset.mv,[t]=gn.splice(i,1);if(m)gn.splice(i+m,0,t);genreRows()};
$('g-new').onclick=()=>{gn.push(newGenre(''));genreRows();$('g-'+(gn.length-1)).focus()};
$('g-rows').onkeydown=e=>{if(e.key=='Enter'&&!e.isComposing&&e.target.tagName=='INPUT'){e.preventDefault();$('g-new').click()}};
$('g-form').onsubmit=async e=>{e.preventDefault();if(busy)return;const list=gn.map(g=>({id:g.id,name:g.name.trim()})).filter(g=>g.name);
  if(list.some((g,i)=>sameGenre(list,g.name)!=g)){$('g-err').textContent='Two genres have the same name.';return}
  busy=true;$('g-save').disabled=true;try{await db.doc('tracklists/genres').set({list});$('gn').close()}catch(x){$('g-err').textContent=why(x)}
  busy=false;$('g-save').disabled=false};
// In the A-Side's own form: tick the ones there are, or type a new one. A new one joins the list when the A-Side is saved.
function genreChips(){$('w-genre').innerHTML=[...genres(),...editing.made].map(g=>`<label><input type="checkbox" value="${esc(g.id)}"${editing.genres.has(g.id)?' checked':''}><span>${esc(g.name)}</span></label>`).join('')}
$('w-genre').onchange=e=>{editing.genres[e.target.checked?'add':'delete'](e.target.value)};
function addGenre(){const name=$('w-gn').value.trim().replace(/\s+/g,' ');$('w-gn').value='';if(!name)return;let g=sameGenre([...genres(),...editing.made],name);if(!g)editing.made.push(g=newGenre(name));editing.genres.add(g.id);genreChips()}
$('w-ga').onclick=()=>{addGenre();$('w-gn').focus()};$('w-gn').onkeydown=e=>{if(e.key=='Enter'&&!e.isComposing){e.preventDefault();addGenre()}};
let cr=null;
function creditRows(){$('c-rows').innerHTML=cr.map(([a,b],i)=>`<div class="t-row cr"><input id="c-a${i}" data-i="${i}" data-k="0" maxlength="80" aria-label="Role ${i+1}" placeholder="Role" value="${esc(a)}"><input id="c-b${i}" data-i="${i}" data-k="1" maxlength="160" aria-label="Name ${i+1}" placeholder="Who did it" value="${esc(b)}"><button type="button" data-mv="-1" data-i="${i}" aria-label="Move up" ${i?'':'disabled'}>${chev(-1)}</button><button type="button" data-mv="1" data-i="${i}" aria-label="Move down" ${i<cr.length-1?'':'disabled'}>${chev(1)}</button><button type="button" data-mv="0" data-i="${i}" aria-label="Remove credit">${cross}</button></div>`).join('')}
function openCredits(v){const c=v||credits();cr=c.rows.map(x=>[...x]);$('c-end').value=c.end;$('c-err').textContent='';creditRows();$('cr').showModal()}
$('c-rows').oninput=e=>{cr[e.target.dataset.i][e.target.dataset.k]=e.target.value};
$('c-rows').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,m=+b.dataset.mv,[t]=cr.splice(i,1);if(m)cr.splice(i+m,0,t);creditRows()};
$('c-new').onclick=()=>{cr.push(['','']);creditRows();$('c-a'+(cr.length-1)).focus()};
$('c-form').onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;$('c-save').disabled=true;
  try{await db.doc('tracklists/credits').set({rows:cr.map(([a,b])=>({role:a.trim(),name:b.trim()})).filter(x=>x.role||x.name),end:$('c-end').value.trim()});$('cr').close()}catch(x){$('c-err').textContent=why(x)}
  busy=false;$('c-save').disabled=false};
/* import: a .zip with data.json (the same lists as a backup, plus files: photo id -> path) and the photos. It only ever adds. */
let pack=null,packSeen=[];
const say0=$('i-say').textContent,plural=(l,w)=>l+' '+(l==1?w:w=='reply'?'replies':w+'s'),andList=l=>l.length>1?l.slice(0,-1).join(', ')+' and '+l.at(-1):l[0]||'';
function packClear(){pack=null;packSeen.splice(0).forEach(u=>URL.revokeObjectURL(u));$('i-file').value='';$('i-l').innerHTML='';$('i-err').textContent='';$('i-say').textContent=say0;$('i-save').hidden=true;$('i-pick').hidden=false;$('i-x').textContent='Cancel'}
async function unzip(file){
  const view=async(a,b)=>new DataView(await file.slice(a,b).arrayBuffer()),from=Math.max(0,file.size-65557),end=await view(from,file.size);
  let e=end.byteLength-22;while(e>=0&&end.getUint32(e,true)!=0x06054b50)e--;if(e<0)throw 0;
  const at=end.getUint32(e+16,true),dir=await view(at,at+end.getUint32(e+12,true)),list=new Map(),text=new TextDecoder();
  for(let o=0;o+46<=dir.byteLength&&dir.getUint32(o,true)==0x02014b50;){const n=dir.getUint16(o+28,true);
    list.set(text.decode(new Uint8Array(dir.buffer,o+46,n)),{how:dir.getUint16(o+10,true),size:dir.getUint32(o+20,true),at:dir.getUint32(o+42,true)});o+=46+n+dir.getUint16(o+30,true)+dir.getUint16(o+32,true)}
  return async path=>{const x=list.get(path);if(!x)return null;const h=await view(x.at,x.at+30),a=x.at+30+h.getUint16(26,true)+h.getUint16(28,true),b=file.slice(a,a+x.size);
    if(x.how==0)return b;if(x.how!=8)throw 0;return new Response(b.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob()}}
$('i-file').onchange=async()=>{const f=$('i-file').files[0];if(!f||busy)return;packClear();$('i-n').textContent=f.name;$('i-say').textContent='Looking inside…';
  try{
    const open=await unzip(f),j=JSON.parse(await(await open('data.json')).text()),files=j.files&&typeof j.files=='object'?j.files:{};
    const have={records:got.records,posts:got.posts,photos:got.photos,diary:got.pub,private:got.priv,tour:got.tour,letters:got.letters,inbox:got.inbox,bootlegs:got.bootlegs,demos:got.demos,replies:got.replies,queue:got.queue,tracklists:got.lists},fresh={};let old=0;
    for(const k in have){fresh[k]=(Array.isArray(j[k])?j[k]:[]).filter(x=>x&&/^[A-Za-z0-9-]{1,64}$/.test(x.id)&&x.data&&typeof x.data=='object'&&(!['records','photos'].includes(k)||albums.some(a=>a.id==x.data.album))).filter(x=>!have[k].some(y=>y.id==x.id)||(old++,false))}
    if(fresh.private.length&&!uid)throw 0;
    pack={open,files,fresh};
    const own=new Map(fresh.records.map(x=>[x.id,fresh.photos.filter(p=>p.data.rec==x.id)])),rest=new Map();
    for(const p of fresh.photos)if(!own.has(p.data.rec)){const k=p.data.rec||p.data.album;rest.set(k,[...(rest.get(k)||[]),p])}
    const thumb=async id=>{try{const b=id&&files[id]&&await open(files[id]);if(b){const u=URL.createObjectURL(new Blob([b],{type:'image/jpeg'}));packSeen.push(u);return`<img alt="" src="${u}">`}}catch{}return'<i></i>'};
    const line=async(id,name,...bits)=>`<li>${await thumb(id)}<div><strong>${esc(name)}</strong><span>${esc(bits.filter(Boolean).join(', '))}</span></div></li>`,ph=l=>l?plural(l,'photo'):'',alb=id=>albums.find(a=>a.id==id)?.name||'',rows=[];
    for(const x of fresh.records)rows.push(await line(x.data.cover||own.get(x.id)[0]?.data.asset,x.data.title||'Untitled',alb(x.data.album),day(x.data.date),ph(own.get(x.id).length)));
    for(const[k,l]of rest){const t=got.records.find(q=>q.id==k);rows.push(await line(l[0].data.asset,(t?t.title:alb(l[0].data.album))+'',t?'More photos for this record':'Loose photos',ph(l.length)))}
    for(const[k,w]of[['posts','A-Side'],['diary','B-Side'],['private','B-Side, only me'],['tour','Tour stop'],['letters','Letter'],['inbox','Letter, waiting for you'],['bootlegs','Bootleg'],['demos','Bootleg, waiting for you'],['replies','Reply'],['queue','Reply, waiting for you']])for(const x of fresh[k]){const p={...x.data,body:String(x.data.body??'')},q=pics(p);rows.push(await line(q[0]?.asset,p.title||bare(p).slice(0,90)||w.split(',')[0],w,day(p.date),ph(q.length)))}
    for(const x of fresh.tracklists)rows.push(await line(hangs(x)?.find(p=>p.asset)?.asset||'',x.id=='bio'?'Bio':x.id=='credits'?'Credits':chartName[x.id]?chartName[x.id]:x.id=='treats'?'NASA’s treats':x.id=='genres'?'Genres':alb(x.id)||x.id,x.id=='treats'?'The number so far':hangs(x)?plural(hangs(x).length,{wall:'album',artists:'artist',songs:'song'}[x.id]):'Your saved text'));
    $('i-l').innerHTML=rows.join('');const was=old?` ${old==1?'One thing is':old+' things are'} already on the site, so ${old==1?'it stays':'they stay'} as ${old==1?'it is':'they are'}.`:'';
    $('i-say').textContent=rows.length?'This is what will be added.'+was:'There’s nothing new in this file.'+was;
    $('i-save').hidden=!rows.length;$('i-save').textContent='Add to the site'
  }catch{pack=null;$('i-say').textContent=say0;$('i-err').textContent='That file can’t be read. Choose the .zip as it was sent, without unpacking it.'}};
$('i-form').onsubmit=async e=>{e.preventDefault();if(busy||!pack)return;busy=true;$('i-save').disabled=true;$('i-err').textContent='';$('i-pick').hidden=true;
  const{open,files,fresh}=pack,all=fresh.photos.length+['posts','diary','private','tour'].reduce((n,k)=>n+fresh[k].reduce((m,x)=>m+pics(x.data).length,0),0)+fresh.tracklists.reduce((n,x)=>n+(hangs(x)||[]).filter(p=>p.asset).length,0),lost=[],covers=new Map();let n=0,done=0;
  const photo=async(id,wall)=>{$('i-save').textContent=`Adding photo ${++n} of ${all}`;const b=files[id]&&await open(files[id]);if(!b){lost.push(id);return null}
    const head=new Uint8Array(await b.slice(0,65536).arrayBuffer()),q=await shrink(b),plain=head[0]==255&&head[1]==216&&b.size<9e6&&Math.max(q.w0,q.h0)<=2200&&!new TextDecoder('latin1').decode(head).includes('Exif\0');
    return{...await send(plain?{...q,blob:new Blob([b],{type:'image/jpeg'})}:q,wall),w:q.w,h:q.h}};
  try{
    for(const x of fresh.records){const{cover,...d}=x.data;await db.doc('records/'+x.id).set(d);done++}
    for(const x of fresh.photos){const u=await photo(x.data.asset);if(!u)continue;const{sm,...d}=x.data;try{await db.doc('photos/'+x.id).set({...d,...u})}catch(z){await drop(u);throw z}done++;covers.set(x.data.asset,u.asset)}
    for(const x of fresh.records)if(covers.has(x.data.cover))await db.doc('records/'+x.id).set({...x.data,cover:covers.get(x.data.cover)});
    for(const k of['posts','diary','private','tour'])for(const x of fresh[k]){const mine=[],d={...x.data},l=pics(d);
      try{for(const p of l){const u=await photo(p.asset);if(u)mine.push(described({cap:p.cap,n:p.n,...u},p.alt))}
        delete d.photos;if(mine.length)d.photos=mine;await(k=='private'?db.collection('data/users/'+uid).doc(x.id):db.doc(k+'/'+x.id)).set(d);done++}catch(z){for(const u of mine)await drop(u);throw z}}
    for(const k of['letters','inbox','bootlegs','demos','replies','queue'])for(const x of fresh[k]){await db.doc(k+'/'+x.id).set(x.data);done++}
    for(const x of fresh.tracklists){const mine=[];
      try{for(const p of hangs(x)||[]){const{sm,xs,asset,...d}=p,u=asset?await photo(asset,x.id=='wall'):null;if(u||x.id!='wall')mine.push({...d,...u})}
        await db.doc('tracklists/'+x.id).set(hangs(x)?{list:mine,...(x.id=='songs'&&x.data.from?{from:x.data.from}:{})}:x.data);done++}catch(z){for(const u of mine)await drop(u);throw z}}
    const f=fresh,sum=[[f.records.length,'record'],[f.posts.length,'A-Side'],[f.diary.length+f.private.length,'B-Side'],[f.tour.length,'tour stop'],[f.letters.length+f.inbox.length,'letter'],[f.bootlegs.length+f.demos.length,'bootleg'],[f.replies.length+f.queue.length,'reply'],[all-lost.length,'photo'],[f.tracklists.length,'text']].filter(x=>x[0]).map(x=>plural(...x));
    $('i-say').textContent=`Done. Added ${andList(sum)}.`+(lost.length?` ${plural(lost.length,'photo')} couldn’t be found in the file.`:'');$('i-save').hidden=true;$('i-x').textContent='Close';pack=null
  }catch(z){$('i-err').textContent=(z?.code=='quota_exceeded'?'Storage is full. ':z?.code=='signed_out'?'You’ve been signed out. Sign in again, then import the same file. ':'It stopped part of the way. Choose the same file again to add the rest. ')+(done?'What was added so far is on the site.':'Nothing was added.');$('i-save').hidden=true;$('i-pick').hidden=false;$('i-file').value='';$('i-n').textContent='None chosen yet';pack=null}
  busy=false;$('i-save').disabled=false};
$('b-form').onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;$('b-save').disabled=true;
  try{const txt=$('b-txt').value.trim();await db.doc('tracklists/bio').set({txt:txt==bio0?'':txt});$('bio').close()}catch(x){$('b-err').textContent=why(x)}
  busy=false;$('b-save').disabled=false};
const here=()=>where().startsWith('rec-')?findRecord(where().slice(4)):null;
const listOf=kind=>kind=='blog'?got.posts:kind=='record'?got.records:diary();
const words={blog:['A-Side','Title','Text'],record:['record','Name','Notes (optional)'],diary:['B-Side','Title','One line']};
let cities=null;const flat=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").toLowerCase();
const land=c=>{try{return new Intl.DisplayNames('en',{type:'region'}).of(c)}catch{return c}};
const loadCities=()=>cities??=fetch('/cities.json').then(r=>r.ok?r.json():Promise.reject()).then(l=>l.map(c=>[...c,flat(c[0])])).catch(()=>{cities=null;return[]});
function pinDown(){const p=editing.place;$('w-pin').style.display=p?'':'none';if(p){const[x,y]=onMap(p.lat,p.lng);$('w-pin').style.left=x+'%';$('w-pin').style.top=y+'%'}}
let asked=0;
async function hits(){const q=flat($('w-place').value.trim()),me=++asked;if(q.length<2){$('w-hits').innerHTML='';return}const l=await loadCities();if(me!=asked)return;
  $('w-hits').innerHTML=[...l.filter(c=>c[4].startsWith(q)).slice(0,6),...l.filter(c=>!c[4].startsWith(q)&&c[4].includes(' '+q)).slice(0,6)].slice(0,6).map(c=>`<button type="button" data-n="${esc(c[0])}" data-la="${+c[2]}" data-ln="${+c[3]}">${esc(c[0])}, ${esc(land(c[1]))}</button>`).join('')}
$('w-place').oninput=()=>{if(!editing.place?.hand)editing.place=null;pinDown();hits()};
$('w-place').onkeydown=e=>{const b=$('w-hits').firstElementChild;if(e.key=='Enter'&&!e.isComposing&&b){e.preventDefault();b.click()}};
$('w-hits').onclick=e=>{const b=e.target.closest('button');if(!b)return;asked++;$('w-place').value=b.dataset.n;editing.place={lat:+b.dataset.la,lng:+b.dataset.ln};$('w-hits').innerHTML='';pinDown();$('w-place').focus()};
$('w-map').onclick=e=>{const r=$('w-map').getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;asked++;$('w-hits').innerHTML='';editing.place={lat:+(84-y*470*.3).toFixed(2),lng:+(x*360-180).toFixed(2),hand:true};pinDown()};
const described=({alt,...x},t)=>{const v=String(t||'').trim();return v?{...x,alt:v}:x};
// The English of a B-Side written in Chinese. "Only me" ones stay as they are.
function english(){const b=editing.kind=='diary'&&!$('w-priv').value,p=editing.was,on=b&&(!!p?.en||han($('w-body').value));$('w-el').style.display=on?'':'none';$('w-zh').style.display=b&&!on?'':'none';$('w-look').style.display=b?'':'none';$('w-bl').textContent=on?'As you wrote it':words[editing.kind][2]}
$('w-priv').onchange=english;$('w-body').addEventListener('input',()=>{if(editing.kind=='diary')english()});
const extra=['loc','with','line']; // what the back of a sleeve says
// What the form asks depends on the album: its tracks, and a spot on the map for Cloud Nine. A record that is there already can move to another album.
function albumRows(want){const show=(i,on)=>$(i).style.display=on?'':'none',rec=editing.kind=='record',a=albums.find(x=>x.id==editing.album),map=rec&&a.id=='somewhere-else';
  show('w-al',rec&&editing.id);show('w-kl',rec&&a.tracks.length);show('w-pw',map);show('w-lol',!map);if(!rec)return;
  $('w-album').innerHTML=albums.map(x=>`<option value="${x.id}">${x.name}</option>`).join('');$('w-album').value=a.id;
  $('w-track').innerHTML=a.tracks.map(t=>`<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('');$('w-track').value=want??a.tracks[0]?.id??'';if($('w-track').selectedIndex<0)$('w-track').insertAdjacentHTML('afterbegin','<option value="" selected>No track</option>')}
$('w-album').onchange=()=>{const{was,album}=editing,at=$('w-place').value.trim();editing.album=$('w-album').value;if(album=='somewhere-else'&&at&&!$('w-loc').value){$('w-loc').value=at;$('w-back').open=true}albumRows(editing.album==was?.album?was.track:undefined)};
function openWrite(kind,id,vals,al){
  const p=id?listOf(kind).find(x=>x.id==id):null,w=words[kind],show=(i,on)=>$(i).style.display=on?'':'none';
  if(id&&!p)return;
  editing={kind,id:id||null,was:p,album:p?.album||al||album()?.id||null};
  $('w-h').textContent=(p?'Edit ':'New ')+w[0];$('w-tl').firstChild.data=w[1];$('w-bl').textContent=w[2];
  $('w-title').required=kind!='diary';show('w-pl',kind=='diary');
  {const q=vals?vals.place:placeOf(p);editing.place=q?{lat:q.lat,lng:q.lng,hand:q.hand}:null;$('w-place').value=vals?vals.placeName||'':q?.name||'';$('w-hits').innerHTML='';pinDown()}
  albumRows(vals?.track??p?.track??track);
  const b=kind=='diary';show('w-tl',!b||p?.title);$('w-body').maxLength=b&&(p?.zh??p?.body??'').length<=280?280:100000;$('w-files').multiple=!b;$('w-pt').textContent=b?'Photo (optional)':'Photos';show('w-pm',!b);
  show('w-ps',kind!='record'&&assets);editing.pics=vals?.pics||pics(p);editing.fresh=vals?.fresh||[];$('w-files').value='';photoRows();
  show('w-gl',kind=='blog');editing.genres=new Set(vals?.genres||idsOf(p));editing.made=vals?.made||[];$('w-gn').value='';genreChips();
  show('w-back',kind!='diary');for(const k of extra)$('w-'+k).value=vals?.[k]??p?.[k]??'';$('w-back').open=extra.some(k=>$('w-'+k).value);
  $('w-body').style.minHeight=kind=='blog'?'':'110px';
  $('w-title').value=vals?.title??p?.title??'';$('w-date').value=vals?.date??p?.date??today();$('w-body').value=vals?.body??p?.zh??p?.body??'';$('w-en').value=vals?.en??p?.en??'';
  $('w-priv').value=vals?.priv??(p?.priv?'1':'');english();$('w-err').textContent='';$('write').showModal();
}
const drop=async x=>{for(const id of typeof x=='string'?[x]:[x.asset,x.sm,x.xs])if(id)try{await assets?.delete(id)}catch{}};
function photoRows(){const b=editing.kind=='diary';$('w-add').textContent=b?'Add a photo':'Add photos';$('w-add').parentNode.style.display=b&&editing.pics.length?'none':'';$('w-rows').innerHTML=editing.pics.map((x,i)=>b?`<div class="w-ph one"><img alt="" src="/_blob/${esc(small(x))}"><button type="button" data-rm="${i}">Remove photo</button><input data-i="${i}" data-f="alt" maxlength="300" aria-label="Description, not shown on the page" placeholder="What’s in the photo (optional, not shown)" value="${esc(x.alt)}"></div>`:`<div class="w-ph"><img alt="" src="/_blob/${esc(small(x))}"><button type="button" data-put="${i}">Place in text</button><button type="button" data-rm="${i}" aria-label="Remove photo ${x.n}">${cross}</button><input data-i="${i}" data-f="cap" id="w-c${i}" maxlength="200" aria-label="Caption for photo ${x.n}" placeholder="Photo ${x.n} caption (optional)" value="${esc(x.cap)}"><input data-i="${i}" data-f="alt" maxlength="300" aria-label="Description of photo ${x.n}, not shown on the page" placeholder="What’s in the photo (optional, not shown)" value="${esc(x.alt)}"></div>`).join('')}
$('w-rows').oninput=e=>{editing.pics[e.target.dataset.i][e.target.dataset.f]=e.target.value};
$('w-rows').onclick=e=>{const b=e.target.closest('button');if(!b||busy)return;const t=$('w-body'),{put,rm}=b.dataset;
  if(rm){const[x]=editing.pics.splice(+rm,1);t.value=t.value.replaceAll(`[photo ${x.n}]`,'').replace(/\n{3,}/g,'\n\n');if(editing.fresh.includes(x.asset)){editing.fresh=editing.fresh.filter(a=>a!=x.asset&&a!=x.sm);drop(x)}photoRows();return}
  const tag=`[photo ${editing.pics[put].n}]`;let at=t.selectionStart;const old=t.value.indexOf(tag);if(old>=0){t.value=t.value.replace(tag,'');if(at>old)at=Math.max(old,at-tag.length)}
  const a=t.value.slice(0,at).trimEnd(),z=t.value.slice(at).trimStart(),head=(a?a+'\n\n':'')+tag;t.value=head+(z?'\n\n'+z:'\n\n');t.focus();t.setSelectionRange(head.length,head.length)};
$('w-files').onchange=async()=>{const fs=[...$('w-files').files],me=editing;if(!fs.length||busy)return;busy=true;$('w-save').disabled=true;$('w-err').textContent='';const bad=[];let n=0;
  for(const f of fs){$('w-add').textContent=`Uploading ${++n} of ${fs.length}`;let q;try{q=await shrink(f)}catch{bad.push(f.name+' (this browser can’t open it, so save it as a JPG first)');continue}
    try{const near=me.kind=='diary'&&await spot(f),u=await send(q);me.fresh.push(...Object.values(u));me.pics.push({...u,...(near?{near}:{}),w:q.w,h:q.h,cap:'',n:Math.max(0,...me.pics.map(x=>x.n))+1});photoRows()}catch{bad.push(f.name+' (upload failed)')}}
  busy=false;$('w-save').disabled=false;photoRows();$('w-files').value='';if(bad.length)$('w-err').textContent='Not uploaded: '+bad.join(', ')};
$('write').addEventListener('close',()=>{editing.fresh.splice(0).forEach(drop)}); // cancelled: don't keep photos nobody will see
/* taking an album off the wall, or an artist off the record: it grows out of its place, the record slides out, and a tap turns it over */
let aloft=null;
// An album from the wall and an artist play one song of theirs the same way: pid is that song at Apple Music, and id the album or the artist there, for the link under the name.
// A song from the chart plays its thirty seconds of preview while it is held up: Apple's own, from Apple's own address, asked for from Apple's open lookup (itunes.apple.com) when a chart page opens, for whatever songs the chart holds then,
// so that the tap which lifts the song can also start it (a phone only lets sound start from a tap). One at a time; it stops when the song goes back or another comes up.
// The button at the top turns the sound off and on, and that is remembered.
let previews=null,deck=null;const hushed={get on(){try{return localStorage.getItem('kody-records-quiet')=='1'}catch{return!!this.v}},set on(v){this.v=v;try{v?localStorage.setItem('kody-records-quiet','1'):localStorage.removeItem('kody-records-quiet')}catch{}}};
const previewsGo=()=>{const ids=[...new Set([...chartOf('songs').map(x=>x.id),...hung().map(x=>x.pid),...chartOf('artists').map(x=>x.pid)].filter(Boolean))],key=ids.join();if(!ids.length)return Promise.resolve({});if(previews?.key==key)return previews.then?previews:Promise.resolve(previews);
  const p=fetch(`https://itunes.apple.com/lookup?id=${key}&country=${shopOf()}`).then(r=>r.ok?r.json():{}).then(j=>{const m={key};for(const x of j.results||[])if(ids.includes(String(x.trackId))&&/^https:\/\/audio-ssl\.itunes\.apple\.com\/[\w.\/%-]+$/.test(x.previewUrl||''))m[x.trackId]=x.previewUrl;return previews=m}).catch(()=>(previews=null,{}));p.key=key;return previews=p};
const shopOf=()=>String(got.lists.find(l=>l.id=='songs')?.from||'').match(/com\/([a-z]{2})\//)?.[1]||'au';
const sndSay=()=>{const b=$('al-snd'),u=deck?.want;b.hidden=!u;b.setAttribute('aria-pressed',String(!hushed.on));b.setAttribute('aria-label',hushed.on?'Turn the preview on':'Turn the preview off');b.classList.toggle('hush',hushed.on)};
const amLink=(k,id)=>`<a class="am" href="https://music.apple.com/${shopOf()}/${k}/${id}" target="_blank" rel="noopener">Open in Apple Music</a>`;
// Now spinning, on the front page: the chart's first song, whichever it is then, and a tap plays its thirty seconds on the same player and a second tap stops it.
// That one song is asked for from Apple when the front page opens, so that the tap itself can start the sound. It stops when the page is left, or when something on a chart starts.
let first=null;
const deckUp=()=>{if(!deck){deck=Object.assign(new Audio(),{preload:'none',volume:.85});for(const k of['play','pause','ended','error'])deck.addEventListener(k,()=>spinSay())}return deck};
const spinSong=()=>{const x=web&&chartOf('songs')[0];return x?.id?x:null};
const spinRow=()=>{const x=spinSong();return x?`<button class="ns" id="ns" type="button" aria-pressed="false" aria-label="Now spinning: ${esc(x.t)}${x.a?', '+esc(x.a):''}. Play a preview"><span class="rec">${x.asset?`<img alt="" src="/_blob/${esc(x.sm||x.asset)}">`:''}</span><span class="tx"><span class="k">Now spinning<span class="eq"><i></i><i></i><i></i><i></i></span></span><span class="t"><b>${esc(x.t)}</b>${x.a?', '+esc(x.a):''}</span></span><span class="go"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.5v13l11-6.5z"/></svg><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 3.5h4v13h-4zm7 0h4v13h-4z"/></svg></span></button>`:''};
const firstGo=()=>{const id=spinSong()?.id;if(!id)return Promise.resolve('');if(previews&&!previews.then&&previews[id])return Promise.resolve(previews[id]);if(first?.id==id)return first.p;
  const p=fetch(`https://itunes.apple.com/lookup?id=${id}&country=${shopOf()}`).then(r=>r.ok?r.json():{}).then(j=>{const u=(j.results||[]).find(x=>String(x.trackId)==id)?.previewUrl||'';return/^https:\/\/audio-ssl\.itunes\.apple\.com\/[\w.\/%-]+$/.test(u)?u:''}).catch(()=>(first=null,''));first={id,p};return p};
function spinSay(){const b=$('ns');if(!b)return;const on=!!deck?.spin&&!deck.paused&&!deck.ended;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))}
function spinStop(){if(deck?.spin){deck.spin=false;try{deck.pause()}catch{}}spinSay()}
function spinFlip(){const d=deckUp();if(d.spin&&!d.paused&&!d.ended)return spinStop();d.spin=true;d.want='';sndSay();hushed.on=false;firstGo().then(u=>{if(!u||!d.spin||!$('ns'))return spinStop();if(d.src!=u)d.src=u;try{d.currentTime=0}catch{}d.play()?.catch(()=>spinStop())})}
// Play another: any other record, in place of this one, so Back still leads out.
function playAnother(){const h=where(),l=playlist().filter(q=>q.h.startsWith('rec-')&&!q.h.includes('-loose-')&&where(null,q.h)!=h),q=l[Math.floor(Math.random()*l.length)];if(q){picked=null;go(q.h,true);scrollTo(0,0)}}
// From midnight to five, while she sleeps in the car, a Closed sign hangs at the top of the front page. A tap turns it round: the door was never locked.
let cameIn=false;
const lateHour=()=>new Date().getHours()<5,closedSign=()=>web&&lateHour()?`<button class="shut${cameIn?' in':''}" id="shut" type="button" aria-label="${cameIn?'The sign says: Come in':'The sign says: Closed. Turn it round'}"><svg viewBox="0 0 84 44" aria-hidden="true"><path fill="none" stroke="var(--ink)" stroke-width="1.500" d="M14 12L42 0l28 12"/><rect x="2" y="11" width="80" height="31" rx="5" fill="var(--ink)"/><text class="a" x="42" y="32" text-anchor="middle" textLength="60" lengthAdjust="spacingAndGlyphs" fill="var(--on)">Closed</text><text class="b" x="42" y="32" text-anchor="middle" textLength="66" lengthAdjust="spacingAndGlyphs" fill="var(--on)">Come in</text></svg></button>`:'';
// On the hour she looks in at the corner and says which, once, if the page is in front and she isn't asleep.
const hours=['Twelve','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven'];
// Knocking on the Closed sign, three times quickly, gets her to the door.
var knocks=[];
function peekSay(t){$('chime')?.remove();const el=document.createElement('div');el.id='chime';el.setAttribute('role','status');el.innerHTML=`<span>${esc(t)}</span>${nasaHead()}`;document.body.append(el);setTimeout(()=>el.classList.add('off'),4300);setTimeout(()=>el.remove(),4900)}
function chime(){const h=new Date().getHours();if(document.hidden||(h>0&&h<=5)||document.querySelector('dialog[open]')||$('chime'))return;const el=document.createElement('div');el.id='chime';el.setAttribute('role','status');
  el.innerHTML=`<span>Woof. ${h==0?'Midnight':h==12?'Noon':hours[h%12]+' o’clock'}.</span>${nasaHead()}`;document.body.append(el);setTimeout(()=>el.classList.add('off'),4300);setTimeout(()=>el.remove(),4900)}
const chimeNext=()=>{const d=new Date();setTimeout(()=>{if(new Date().getMinutes()==0)chime();chimeNext()},36e5-(d.getMinutes()*6e4+d.getSeconds()*1e3+d.getMilliseconds())+400)};if(web)chimeNext();
// Her birthday, 3 April: paper falls when the site opens and when a page is turned, and she may have twice the treats (most).
let partied=0;
function party(){if(!web||occasion()!='birthday'||calm()||Date.now()-partied<15e3||$('party'))return;partied=Date.now();const el=document.createElement('div'),c=['#f28b9d','#a8d5ec','#ffd76a','#eab07a','#fff6ea','#d8452f'];el.id='party';el.setAttribute('aria-hidden','true');
  el.innerHTML=Array.from({length:44},(_,i)=>`<i style="left:${(Math.random()*100).toFixed(1)}%;background:${c[i%c.length]};--dx:${Math.round(Math.random()*160-80)}px;--r:${Math.round(Math.random()*1400-700)}deg;animation-duration:${(3+Math.random()*3).toFixed(2)}s;animation-delay:${(Math.random()*1.6).toFixed(2)}s"></i>`).join('');document.body.append(el);setTimeout(()=>el.remove(),8200)}
main.addEventListener('click',e=>{if(e.target.closest?.('[data-another]'))playAnother();else if(e.target.closest?.('#shut')){const now=performance.now();knocks=knocks.filter(t=>now-t<900);knocks.push(now);const kn=knocks.length>=3;if(kn){knocks=[];peekSay('We’re closed. Fine, come in.')}cameIn=kn||!cameIn;const b=$('shut');b.classList.toggle('in',cameIn);b.setAttribute('aria-label',cameIn?'The sign says: Come in':'The sign says: Closed. Turn it round')}});
main.addEventListener('click',e=>{if(e.target.closest?.('#ns'))spinFlip()});
main.addEventListener('click',e=>{const b=e.target.closest?.('[data-cal]'),m=e.target.closest?.('[data-mo]');if(b){const k=b.dataset.cal;swap(()=>{calDay=calDay==k?'':k;render();if(calDay)requestAnimationFrame(()=>{const t=$('cal-t'),r=t?.getBoundingClientRect();if(r&&r.bottom>innerHeight)t.scrollIntoView({block:'end',behavior:calm()?'auto':'smooth'});main.querySelector(`[data-cal="${k}"]`)?.focus({preventScroll:true})})})}else if(m){const g=main.querySelector('.cal-g'),x=$('mo-'+m.dataset.mo);if(g.scrollWidth>g.clientWidth+4)g.scrollTo({left:x.offsetLeft-g.offsetLeft,behavior:calm()?'auto':'smooth'});else x?.scrollIntoView({block:'start',behavior:calm()?'auto':'smooth'})}});
function tuneOut(){if(deck){deck.want='';try{deck.pause()}catch{}}sndSay()}
const tuneOf=x=>!x||onBoot()?'':(onTune()?x.id:x.pid)||'';
function tuneIn(x){const id=tuneOf(x);if(!web||!id)return tuneOut();deckUp().spin=false;const play=u=>{if(!u||aloft?.shut||tuneOf(albumAt(aloft?.i))!=id)return;deck.want=u;sndSay();if(hushed.on)return;if(deck.src!=u)deck.src=u;try{deck.currentTime=0}catch{}deck.play()?.catch(()=>{})};
  deck.want='';try{deck.pause()}catch{}sndSay();const p=previews;if(p&&!p.then)play(p[id]);else previewsGo().then(j=>play(j?.[id]))}
function sndFlip(){hushed.on=!hushed.on;if(hushed.on){try{deck?.pause()}catch{}}else if(deck?.want){if(deck.src!=deck.want)deck.src=deck.want;deck.play()?.catch(()=>{})}sndSay()}
// A bootleg, for the same place: its drawing is the sleeve.
const bootOf=x=>({t:x.title,a:x.name||'Anonymous',asset:x.id,src:'/_label/'+esc(x.id),no:bootNo(x),on:x.at?day(dayOf(x.at)):''}),bootAt=b=>bootOf([...got.bootlegs,...demos()].find(x=>x.id==b.closest('[data-item]').dataset.item));
// Taken down anywhere, a pressed bootleg has all the pressed ones beside it, newest first, whichever of them the page shows: the one on the front page leads to the rest.
const bootRun=(tiles,i)=>{const id=tiles[i]?.closest('[data-item]').dataset.item,all=[...got.bootlegs].sort((a,b)=>(+b.at||0)-(+a.at||0)),at=all.findIndex(x=>x.id==id);return at<0?{i,list:tiles.map(bootAt)}:{i:at,list:all.map(bootOf)}};
const held=$('al-held'),onRecord=()=>aloft?.kind=='artists',onTune=()=>aloft?.kind=='songs',onPile=()=>onRecord()||onTune(),onBoot=()=>aloft?.kind=='boots',frameOf=i=>onBoot()?(aloft.list[i]&&main.querySelector(`[data-item="${CSS.escape(aloft.list[i].asset)}"] [data-wax]`))||undefined:onRecord()?main.querySelector(`[data-star="${i}"] .pcx`):aloft?.row?main.querySelector(`[data-row="${i}"] .c`):main.querySelectorAll(onTune()?'[data-tune] .pcx':'.hang .frame')[i],albumAt=i=>(onBoot()?aloft.list:onRecord()||onTune()?chartOf(aloft.kind):hung())[i]||{t:'',a:'',line:''};
// The front of one of these sleeves, and its record. k tells the pictures of the three that are up apart.
const picOf=x=>x.asset?x.src||`/_blob/${esc(small(x))}`:'',frontOf=x=>onRecord()&&wholeIs(x)?`<img alt="" src="/_blob/${esc(x.asset)}">`:x.asset?`<img alt="" src="${picOf(x)}"${x.xs?` style="background:url(/_blob/${esc(x.xs)}) center/cover"`:''}>${x.src?'':`<img alt="" data-big="/_blob/${esc(x.asset)}">`}`:noCover(true);
// The large pictures come in when nothing moves any more: unpacking one on the way makes a phone miss a few frames. Each fades in over the small one, which is there from the start.
async function bigIn(wait){const me=aloft,t=held.turn;if(wait)await new Promise(r=>setTimeout(r,wait));
  for(const m of[...held.querySelectorAll('[data-big]'),...$('al-s').querySelectorAll('.beside [data-big]')]){if(aloft!=me||held.turn!=t||me.shut)return;const u=m.dataset.big,i=new Image();i.src=u;try{await i.decode()}catch{continue}
    if(aloft!=me||me.shut||!m.isConnected||!m.dataset.big)return;delete m.dataset.big;m.style.opacity=0;m.src=u;try{await m.decode()}catch{}m.style.opacity='';if(!still())m.animate([{opacity:0},{opacity:1}],{duration:260,easing:'ease-out'})}}
// Where a sleeve comes from and goes back to: how big the picture is there next to the one that is up, how round its corners are, and how wide the white edge.
const radOf=(e,w)=>{const v=getComputedStyle(e).borderTopLeftRadius.replace(/min\(([\d.]+)px, *([\d.]+)%\)/,(m,a,b)=>Math.min(a,b*w/100)+'px').replace(/- +/g,'-');let r=0;for(const[,a,u]of v.matchAll(/(-?[\d.]+)(px|%)/g))r+=u=='%'?a*w/100:+a;return Math.max(0,r)};
function sleeveHome(){const f=frameOf(aloft.i),e=f&&(onBoot()?f.querySelector('.cover'):onPile()?f.querySelector('i'):f.querySelector(':scope>:is(img,svg)'));if(!e)return null;const w=e.offsetWidth||f.clientWidth-2*(parseFloat(getComputedStyle(f,'::before').left)||0),iz=held.offsetWidth/(w||1);
  return{iz,r:radOf(e,w)*iz,f:onBoot()||aloft.row?0:(onPile()?4:parseFloat(getComputedStyle(f,'::before').left)||0)*iz}}
// On its way the sleeve wears the white edge and the corners it has at home, so nothing changes at either end. o is the timing, home says which way.
function edgeOn(home,o){const h=sleeveHome(),s=held.querySelector('.sleeve');if(!h||!s)return;held.querySelector('.edge-w')?.remove();
  if(h.f){const e=document.createElement('span');e.className='edge-w';e.style.cssText=`--f:${h.f}px;--r:${h.r}px;--iz:${h.iz}`;s.append(e);const a=e.animate([{opacity:home?0:1},{opacity:home?1:0}],{duration:o.duration*.5,delay:home?(o.delay||0)+o.duration*.3:0,easing:'ease-in-out',fill:'both'});if(!home)a.finished.then(()=>e.remove(),()=>{})}
  for(const e of[s,...s.querySelectorAll(':scope>:is(img,svg)')]){const r=getComputedStyle(e).borderTopLeftRadius,k=[{borderRadius:h.r+'px'},{borderRadius:r}];e.animate(home?k.reverse():k,{...o,fill:'both'}).finished.then(a=>{if(!home)a.cancel()},()=>{})}}
const discFor=(x,k)=>`<svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="198" fill="#26140c"/>${grooves}${rim(200,200,198)}${gleam}${x.asset?`<circle cx="200" cy="200" r="92" fill="#fff6ea"/><clipPath id="al-c${k}"><circle cx="200" cy="200" r="89"/></clipPath><image href="${picOf(x)}" x="111" y="111" width="178" height="178" preserveAspectRatio="xMidYMid slice" clip-path="url(#al-c${k})"/>`:'<circle cx="200" cy="200" r="89" fill="#f28b9d"/>'}<circle cx="200" cy="200" r="7" fill="#fff6ea"/></svg>`;
let clips=0;
function dealAl(){const box=$('al-s');box.querySelectorAll('.beside').forEach(e=>e.remove());threeAl=null;if(!aloft)return;const on={},n=aloft.n,w0=held.offsetWidth;if(n>1)for(const d of[-1,1]){const x=albumAt((aloft.i+d+n)%n);box.insertAdjacentHTML('beforeend',tileBeside(d,{front:frontOf(x),rec:discFor(x,++clips)}));on[d]=box.lastElementChild}
  const w=w0*(parseFloat(getComputedStyle(held).getPropertyValue('--s'))||0.723),gap=w0*.052;threeAl=layOut({box,l:held,on,w,x:held.offsetLeft,y:held.offsetTop+(held.offsetHeight-w)/2,L:-gap-small3*w,R:w0+gap,pitch:Math.min(innerWidth*.8,420)})}
function dress(kept){const x=albumAt(aloft.i),tune=onTune(),who=onRecord()||tune||onBoot(),free=!x.asset,n=aloft.i+1,name=x.t||x.a||(free?'This frame is still free':'Untitled');
  const rows=who?[]:[x.y,x.g,x.tr&&plural(x.tr.length,'song')].filter(Boolean);
  held.className=kept?'out':'';held.on=false;held.turn=(held.turn||0)+1;held.innerHTML=`<button class="turnover" data-over><i class="al-rec"><span class="al-disc">${discFor(x,++clips)}</span></i><span><span class="sleeve">${frontOf(x)}<span class="cue">${turning}</span></span><span class="back"><span><em${name.length>26?' class="long"':''}>${esc(name)}</em>${tune||x.src?x.a?`<span class="by">${esc(x.a)}</span>`:'':who?'':free?'<span class="by">An album is on its way here.</span>':x.t&&x.a?`<span class="by">${esc(x.a)}</span>`:''}${rows.length?`<span class="al-rows">${rows.map(r=>`<span>${esc(r)}</span>`).join('')}</span>`:''}${who?`<span class="facts">${factsOf(x).map(([k,v])=>`<span><b>${k}</b><span>${esc(v)}</span></span>`).join('')}</span>`:'<span class="trk"></span>'}<small><span>${x.src?`Kody Records<br>${x.no}`:who?chartName[aloft.kind]:`${chartName.wall}, No. ${n}`}</span>${bars(x.asset||'free'+n)}</small></span></span></span></button><p class="sr" role="status"></p>`;
  dealAl();if(kept)unpack(threeAl,kept);bigIn(still()?0:kept?540:640);
  $('al-n').textContent=who&&!x.src?chartName[aloft.kind]:aloft.n>1?`${n} of ${aloft.n}`:'';for(const i of['al-p','al-f'])$(i).style.visibility=aloft.n>1?'':'hidden';
  $('al-cap').innerHTML=who?`<b>${esc(tight(x.t))}</b>${(tune||x.src?[x.a]:[x.from,x.g]).filter(Boolean).map(t=>`<span>${esc(t)}</span>`).join('')}${!x.src&&/^\d+$/.test(x.id||'')?amLink(tune?'song':'artist',x.id):''}`:free?'<b>Still free</b><span>An album is on its way here.</span>':`${x.t||x.a?`<b>${esc(tight(x.t||x.a))}</b>`:''}${x.t&&x.a?`<span>${esc(x.a)}</span>`:''}${x.line?`<i>${esc(x.line)}</i>`:''}${/^\d+$/.test(x.id||'')?amLink('album',x.id):''}`;
  tuneIn(x);main.querySelector('.gone')?.classList.remove('gone');frameOf(aloft.i)?.classList.add('gone');said(false);if(!who)return songList(x.tr||[]);
  const f=held.querySelector('.facts');const tall=()=>f.scrollHeight>f.clientHeight+1;for(let z=parseFloat(getComputedStyle(f).fontSize);z>11.5&&tall();)f.style.fontSize=(z-=.5)+'px';if(tall())f.classList.add('tight');
  for(const v=factsOf(x).map(q=>q[1]),l=[...x.tr||[]],on=[...x.on||[]];tall()&&l.length+on.length>1;){const k=l.length>=on.length?l:on;if(k.length<2)break;k.pop();const at=k==l?v.indexOf(x.tr.join(', ')):v.length-1;f.children[at].lastChild.textContent=k.join(', ')}}
const songFacts=x=>{const one=/ - Single$/.test(x.al||'');return[['Album',one?'':x.al?.replace(/ - EP$/,' EP')],['Released',[x.y,one&&'as a single'].filter(Boolean).join(', ')],['Genre',x.g],['Length',x.ms&&long(x.ms)],['Written by',x.by],['Played',x.n&&plural(x.n.toLocaleString('en-GB'),'time')]].filter(f=>f[1])};
const factsOf=x=>onBoot()?[['Drawn by',x.a],['Sent in',x.on]].filter(f=>f[1]):onTune()?songFacts(x):[['From',x.from],['First album',x.first],['Genre',x.g],['Known for',x.tr?.join(', ')],['Kody plays',x.on?.join(', ')]].filter(f=>f[1]);
const said=on=>{const b=held.firstChild,x=albumAt(aloft.i);b.setAttribute('aria-label',on?'Turn it back to the front':'Turn it over to read the back');held.lastChild.textContent=on?(onRecord()||onTune()||onBoot()?[x.t,onTune()&&x.a,...factsOf(x).map(f=>f.join(': '))]:[x.t,x.a,x.y&&'Released '+x.y,x.g,x.tr?.join(', ')]).filter(Boolean).join('. ')||'This frame is still free':''};
// As many songs as the sleeve has room for, in one column or two, never smaller than 12px.
function songList(l,el=held.querySelector('.trk')){if(!el)return;el.style.fontSize='';el.classList.toggle('no',!l.length);if(!l.length){el.style.gridTemplateRows='';el.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" stroke="#26140c" stroke-opacity=".22" stroke-width=".8">${[46,40,34,28,22,13].map(r=>`<circle cx="50" cy="50" r="${r}"/>`).join('')}</g><circle cx="50" cy="50" r="1.6" fill="#26140c" fill-opacity=".4"/></svg>`;return}
  const cs=getComputedStyle(el),room=el.clientHeight-parseFloat(cs.paddingTop);let z=parseFloat(cs.fontSize),fit=()=>Math.max(1,Math.floor(room/(z*1.45)+.02));
  while(z>12&&l.length>2*fit())z=Math.max(12,z-.5);
  const f=fit(),two=l.length>f,all=l.length<=2*f,show=all?l:l.slice(0,2*f-1);el.style.fontSize=z+'px';el.style.gridTemplateRows=`repeat(${two?all?Math.ceil(l.length/2):f:l.length},1.45em)`;
  el.innerHTML=show.map((t,i)=>`<span><u>${i+1}</u><span>${esc(t)}</span></span>`).join('')+(all?'':`<span class="rest">and ${l.length-show.length} more</span>`)}
// Where the picture hangs on the wall, seen from where the sleeve is now.
function toFrame(ahead=0){const f=frameOf(aloft.i);if(!f)return null;const size=()=>held.offsetWidth*(parseFloat(getComputedStyle(held).getPropertyValue('--s'))||1);
  const r=f.getBoundingClientRect(),n=$('al-s').getBoundingClientRect();
  if(onBoot()||onPile()){const m=f.querySelector(onPile()?'i':'.cover').getBoundingClientRect();return`translate(${m.left+m.width/2-n.left-n.width/2}px,${m.top+m.height/2-n.top-n.height/2}px) scale(${m.width/size()})`}
  const b=parseFloat(getComputedStyle(f,'::before').left)||0;
  return`translate(${r.left+r.width/2-n.left-n.width/2}px,${r.top+r.height/2-n.top-n.height/2}px) scale(${(r.width-2*b)/size()})`}
function takeDown(i,kind='wall',row=false){if(aloft)return;const who=kind=='artists',tune=kind=='songs',boot=kind=='boots',what=who?'artist':tune?'song':boot?'bootleg':'album',run=boot&&bootRun([...main.querySelectorAll('[data-wax]')],i),list=boot&&run.list;if(boot)i=run.i;aloft={i,home:i,kind,row,list,n:boot?list.length:tune?Math.min(places,chartOf(kind).length):who?chartOf(kind).length:Math.max(heartFor(hung().length).n,hung().length),shut:false};
  $('al').classList.toggle('who',who||tune||boot);$('al').classList.toggle('tune',tune);$('al').classList.toggle('pile',who||tune);$('al').classList.toggle('onwall',kind=='wall');$('al').setAttribute('aria-label',who?'Artist':tune?'Song':boot?'Bootleg':'Album');$('al-p').setAttribute('aria-label','Previous '+what);$('al-f').setAttribute('aria-label','Next '+what);$('al').querySelector('[data-shut]').setAttribute('aria-label',who||tune||boot?'Put it back with the others':'Hang it back up');
  if(own)history.pushState({...history.state,photo:1},'');$('al').showModal();dress();held.firstChild.focus({preventScroll:true});
  const t=toFrame();if(still()||!t){held.classList.add('out');return}
  held.animate([{transform:t},{transform:'none'}],{duration:560,easing:ease});
  edgeOn(false,{duration:460,easing:ease});
  fade(held.querySelectorAll('.cue'),260,200);
  $('al-bg').animate([{opacity:0},{opacity:1}],{duration:420,easing:'ease-out'});fade([...$('al').querySelectorAll('.al-top,.al-b,.beside')],380,130);
  const me=aloft;setTimeout(()=>{if(aloft==me&&!me.shut)held.classList.add('out')},110)}
// Closing it puts the record back into its sleeve and hangs that up. From the back, where the record is in already, the sleeve turns to its front on the way home.
// A bootleg that was reached by paging has no place on this page to go home to. So the ones in between flick past, like a tape rewinding, back to the one that was taken down, and that one goes home. Half a second in all, however far it is.
async function rewind(me){const from=me.i,far=Math.abs(me.home-from),n=Math.min(10,far),way=me.home<from?1:-1,stops=Array.from({length:n+1},(_,k)=>Math.round(from+(me.home-from)*k/n));
  // One strip with the sleeves on the way, side by side, moved in one go: fast at first, slower the nearer it gets. The pictures are in before it starts, so none of them arrives halfway.
  const pics=stops.map(i=>{const m=new Image();m.alt='';m.src=albumAt(i).src;return m});await Promise.race([Promise.all(pics.map(m=>m.decode().catch(()=>{}))),new Promise(r=>setTimeout(r,700))]);if(aloft!=me)return;
  const r=held.querySelector('.sleeve').getBoundingClientRect(),gap=Math.round(r.width*.14),step=r.width+gap,strip=document.createElement('div');
  strip.style.cssText=`position:fixed;left:0;top:${r.top}px;width:0;height:${r.height}px;z-index:3;pointer-events:none;will-change:transform`;
  pics.forEach((m,k)=>{m.style.cssText=`position:absolute;top:0;left:${r.left-way*k*step}px;width:${r.width}px;height:${r.height}px;object-fit:cover;background:#fff`;strip.append(m)});
  $('al').append(strip);held.style.visibility='hidden';$('al').classList.add('rew');
  await strip.animate([{transform:'translateX(0)'},{transform:`translateX(${way*n*step}px)`}],{duration:Math.min(1800,620+130*n),easing:'cubic-bezier(.1,.7,.15,1)',fill:'forwards'}).finished.catch(()=>{});
  if(aloft!=me){strip.remove();$('al').classList.remove('rew');held.style.visibility='';return}
  held.getAnimations().forEach(a=>a.cancel());if(threeAl)free3(threeAl);me.i=me.home;dress();held.classList.add('out');held.style.visibility='';$('al').classList.remove('rew');strip.remove();fade([$('al-cap')],200);frameOf(me.i)?.scrollIntoView({block:'nearest',behavior:'instant'})}
function hangBack(){const me=aloft;if(!me||me.shut||me.rew)return;if(onBoot()&&!still()&&me.i!=me.home&&!frameOf(me.i)&&albumAt(me.home).asset){me.rew=me.busy=true;rewind(me).then(()=>{if(aloft!=me)return;me.rew=me.busy=false;hangBack()});return}me.shut=true;tuneOut();held.turn++;const back=held.classList.contains('over'),all=back?780:640,t=toFrame(all),done=()=>{if(aloft!=me)return;const f=frameOf(me.i);if(f&&onBoot()){const d=f.querySelector('.disc');if(d)d.style.translate='-53%'}main.querySelectorAll('.gone').forEach(e=>e.classList.remove('gone'));$('al').close()};if(still()||!t)return done(); // a phone can take a moment to say a viewer has closed, and the place it came from would stand empty for that moment
  const x=new DOMMatrix(getComputedStyle(held).transform),span=held.querySelector('.turnover>span'),rec=held.querySelector('.al-rec'),disc=held.querySelector('.al-disc'),late=all-560,fill='forwards',now=e=>getComputedStyle(e).transform;
  const at=(z,r)=>`translateX(0%) scale(${z}) rotateY(${r}deg)`,s='var(--s)',big=1-.35*(1-(parseFloat(getComputedStyle(held).getPropertyValue('--s'))||1)),slide={duration:380,easing:'cubic-bezier(.4,0,.3,1)',fill};
  if(back){held.classList.add('sealed');span.animate([{transform:span.getAnimations().length?now(span):at(1,180),easing:'ease-in-out'},{transform:at(big,192),offset:.32,easing:'cubic-bezier(.45,.05,.3,1)'},{transform:at(s,360)}],{duration:all,fill})}
  else{for(const e of[span,rec])e.animate([{transform:now(e)},{transform:at(s,0)}],slide);disc.animate([{transform:now(disc)},{transform:'translateX(0%)'}],{...slide,duration:260}).finished.then(()=>held.classList.add('sealed'),()=>{})}
  facing(held);
  held.animate([{transform:x.toString()},{transform:t}],{duration:560,delay:late,easing:'cubic-bezier(.4,0,.15,1)',fill});$('al').querySelectorAll('.al-top,.al-b,.beside').forEach(q=>q.animate([{opacity:getComputedStyle(q).opacity},{opacity:0}],{duration:200,fill}));
  edgeOn(true,{duration:560,delay:late,easing:'cubic-bezier(.4,0,.15,1)'});held.querySelectorAll(onRecord()&&!wholeIs(albumAt(me.i))?'.cue,.sleeve img+img':'.cue').forEach(q=>q.animate([{opacity:getComputedStyle(q).opacity},{opacity:0}],{duration:200,fill}));
  $('al-bg').animate([{opacity:getComputedStyle($('al-bg')).opacity},{opacity:0}],{duration:400,delay:late+20,easing:'ease-in-out',fill});setTimeout(done,all)}
async function nextAlbum(d){const me=aloft,t=threeAl;if(!me||me.shut||me.busy||me.n<2||!t)return;const swap=k=>{const on=held.contains(document.activeElement);held.getAnimations().forEach(a=>a.cancel());free3(t);me.i=(me.i+d+me.n)%me.n;if(onPile()){turnStop(me.kind);turnSet(me.kind,me.i)}dress(k);if(on)held.firstChild.focus({preventScroll:true});if(!onPile()||me.row)frameOf(me.i)?.scrollIntoView({block:'nearest',behavior:'instant'})};
  if(still()){swap();held.classList.add('out');return}
  if(held.on||held.classList.contains('sealed')){me.busy=true;if(t.held)putBack3(t);await faceUp(t);me.busy=false;if(aloft!=me||me.shut)return;t.p=0}
  if(!t.held)t.p=0;held.classList.add('out');const k=pack3(t,d);swap(k);const flick=k.p!=0;settle3(threeAl,k.n+k.p,flick?400:480,flick?'cubic-bezier(.2,.7,.2,1)':'cubic-bezier(.45,.05,.15,1)',k.n,k.out);fade([$('al-cap')],280,flick?70:170);fade(held.querySelectorAll('.cue'),200,300)}
$('al').addEventListener('click',e=>{const n=e.target.closest('.beside');if(n)return nextAlbum(+n.dataset.n);if(e.target.closest('[data-shut]')||!e.target.closest('button,#al-cap'))return hangBack();if(e.target.closest('#al-snd'))return sndFlip();if(e.target.closest('#al-p'))nextAlbum(-1);else if(e.target.closest('#al-f'))nextAlbum(1);
  else if(e.target.closest('[data-over]')&&!aloft.busy&&!aloft.shut){const on=!held.on;held.classList.add('out');turnOver(held,on);said(on)}});
addEventListener('keydown',()=>document.body.classList.add('keys'),true);addEventListener('pointerdown',()=>document.body.classList.remove('keys'),true);
$('al').addEventListener('keydown',e=>{const n={ArrowLeft:-1,ArrowRight:1}[e.key];if(n){e.preventDefault();nextAlbum(n)}});
$('al').addEventListener('cancel',e=>{e.preventDefault();hangBack()});
$('al').addEventListener('close',()=>{const i=aloft?.i,back=i==null?null:frameOf(i);const boot=onBoot();aloft=null;threeAl=null;$('al-s').querySelectorAll('.beside').forEach(e=>e.remove());alClean();$('al').getAnimations({subtree:true}).forEach(a=>a.cancel());held.style.transform='';held.innerHTML='';main.querySelector('.gone')?.classList.remove('gone');if(history.state?.photo)history.back();const y=scrollY;render();scrollTo(0,y);if(back?.isConnected)if(boot){const d=back.querySelector('.disc');if(d)d.style.translate='';if(!still())popOut(d)}if(back?.isConnected)(back.closest('button')||back).focus({preventScroll:true})});
main.addEventListener('click',e=>{const g=e.target.closest('[data-wax]');if(g)takeDown([...main.querySelectorAll('[data-wax]')].indexOf(g),'boots')});
main.addEventListener('click',e=>{const k=turnKind(e.target);if(!k)return;const h=e.target.closest('[data-nudge]');if(h)return turnBy(k,+h.dataset.nudge);if(e.target.closest('.mid'))return turnTap(k,Math.round(spins[k].p)%cardsIn(turnBox(k)).length);const g=e.target.closest('[data-tune],[data-star]');if(g)turnTap(k,+(g.dataset.tune??g.dataset.star))});
let strip=[];
// The photo that is open is in the middle, with the one before and the one after it a little smaller at the edges, as the records have it. However wide a photo is, the next lies close to it and is seen.
// Nothing here scrolls: vPos says which photo is in the middle, or how far it is between two, and everything is laid out from that in one go. A browser that scrolls by itself is a moment ahead of the script, and the photos then shake or show double.
let vPos=0,vRaf=0;const vStep=()=>$('v-belt').firstElementChild?.getBoundingClientRect().width||1,vStop=()=>{cancelAnimationFrame(vRaf);vRaf=0};
const vUnit=()=>($('v-belt').children[at]?.firstElementChild.offsetWidth||300)*.93+14; // how far a finger goes from one to the next
function vTo(i,how){vStop();const from=vPos,way=i-from;if(at!=i){at=i;caption()}if(how=='instant'||Math.abs(way)<.002){vPos=i;return vLean()}const ms=Math.min(520,300+120*Math.abs(way)),t0=performance.now(),go=t=>{const k=Math.min(1,Math.max(0,(t-t0)/ms));vPos=k==1?i:from+way*(1-(1-k)**3);vRaf=k<1?requestAnimationFrame(go):0;vLean()};vRaf=requestAnimationFrame(go)}
const vDrag=(from,d)=>{const p=Math.max(-1,Math.min(1,-d/vUnit())),n=strip[Math.round(from)+Math.sign(p)];vStop();vPos=from+(n?p:p*.22);vLean()};
function vLean(){const b=$('v-belt'),l=[...b.children],step=vStep(),p=vPos,a=Math.max(0,Math.min(l.length-1,Math.floor(p))),z=Math.min(l.length-1,a+1),f=Math.max(0,Math.min(1,p-a)),small=.86,gap=14,W=new Map,w=k=>{if(!W.has(k))W.set(k,l[k].firstElementChild.offsetWidth);return W.get(k)};
  const lies=(k,c)=>{if(k==c)return 0;const d=Math.sign(k-c);let x=w(c)/2+gap+small*w(c+d)/2;x=Math.min(x,b.clientWidth/2-22+small*w(c+d)/2);for(let n=c+d;n!=k;n+=d)x+=small*(w(n)+w(n+d))/2+gap;return d*x};
  l.forEach((e,k)=>{const s=e.firstElementChild;if(k<a-2||k>a+3){s.style.visibility='hidden';return}s.style.visibility='';const m=s.querySelector('img[loading]');if(m&&Math.abs(k-p)<2.5)m.loading='eager';
    const x=lies(k,a)*(1-f)+lies(k,z)*f+(l.length>1&&p!=a+f?(a+f-p)*(w(a)*.93+gap):0)-k*step,z2=1-(1-small)*Math.min(1,Math.abs(k-p));s.style.transform=`translateX(${x.toFixed(2)}px) scale(${z2.toFixed(4)})`});
  l.forEach((e,k)=>e.classList.toggle('mid',k==at))}
function caption(){const p=strip[at];if(!p)return;{const n=[strip.length>1?`${at+1} of ${strip.length}`:'',day(p.date)].filter(Boolean).join(', ');$('v-cap').innerHTML=(p.cap?`<b>${esc(p.cap)}</b>`:'')+(n?`<span>${n}</span>`:'')}const r=here();$('v-ed').hidden=$('v-del').hidden=!edit||!r;$('v-cov').hidden=!edit||!r||r.loose||coverOf(r)==p.asset;$('v-prev').hidden=$('v-next').hidden=strip.length<2;$('v-prev').setAttribute('aria-disabled',!at);$('v-next').setAttribute('aria-disabled',at==strip.length-1)}
// On a phone every photo in the window has a frame of the same size, the shape of the most upright one, and is whole in it: what its own shape leaves open is filled with itself, out of focus. On a wide screen each has a frame of its own shape, and all are equally tall.
const ratioOf=p=>+p.w/+p.h||1;
function openPhoto(i){strip=[...shown];if(!strip[i])return;at=i;const ks=strip.map(ratioOf),lo=Math.max(.7,Math.min(...ks)),hi=Math.max(...ks);$('v-belt').style.setProperty('--tall',lo.toFixed(4));$('v-belt').style.setProperty('--most',Math.min(hi,2).toFixed(4));
  $('v-belt').innerHTML=strip.map((p,k)=>{const sm=/^[\w-]+$/.test(p.sm||'')?p.sm:'';return`<div><span style="--own:${ks[k].toFixed(4)}${sm?`;background:url(/_blob/${sm}) center/contain no-repeat`:''}">${Math.abs(ks[k]/lo-1)<.03?'':`<i style="background-image:url(/_blob/${esc(sm||p.asset)})"></i>`}<img ${Math.abs(k-i)>1?'loading="lazy"':''} alt="${esc(sees(p))}" src="/_blob/${esc(p.asset)}"></span></div>`}).join('');caption();if(own)history.pushState({...history.state,photo:1},'');$('v-belt').classList.toggle('solo',strip.length<2);$('view').showModal();vTo(i,'instant');vLean();takeOut()}
// A chosen track shows its records right below the list. If they start under the edge of the screen, move up just enough, but keep the track in view.
function reveal(){const t=main.querySelector('.tracks [aria-pressed=true]'),q=main.querySelector('.shots .shelf .lp')||main.querySelector('.shots p');if(!t||!q)return;
  const by=Math.min(q.getBoundingClientRect().bottom+24-innerHeight,t.getBoundingClientRect().top-12);if(by>0)scrollBy({top:by,behavior:calm()?'instant':'smooth'})}
const turn=n=>{if(risen)setDown();const i=Math.max(0,Math.min(strip.length-1,at+n));vTo(i,calm()?'instant':'smooth')};
const ask=(t,run,more='This can’t be undone.')=>{asking=run;$('k-p').textContent=more;$('k-h').textContent=t;$('k-h').className='zh';$('k-err').textContent='';$('ask').showModal()};
const ref=(kind,p)=>kind=='record'?db.doc('records/'+p.id):kind=='blog'?db.doc('posts/'+p.id):p.priv?db.collection('data/users/'+uid).doc(p.id):db.doc('diary/'+p.id);
const why=e=>e?.code=='signed_out'?'You’ve been signed out. Sign in again in another tab, then save. Your text is still here.':e?.code=='quota_exceeded'?'Storage is full. Delete something and try again.':'That didn’t save. Nothing is lost, so try again.';
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if('close' in d)lower(b.closest('dialog'))
  else if(d.go)slide(cur+ +d.go);
  else if('copy' in d){const say=t=>{b.style.width=b.getBoundingClientRect().width+'px';b.textContent=t;clearTimeout(b.t);b.t=setTimeout(()=>{b.textContent='Copy email';b.style.width=''},2200)};navigator.clipboard.writeText('me@kody.lu').then(()=>say('Copied'),()=>{getSelection().selectAllChildren(main.querySelector('.addr'));say('Selected')})}
  else if('lights' in d)flick();
  else if('intro' in d)intro(true);
  else if('credits' in d)openCredits();
  else if('genres' in d)openGenres();
  else if('genre' in d)swap(()=>{genre=d.genre||null;rolled={};const y=scrollY;render();scrollTo(0,y);main.querySelector('.picks [aria-pressed=true]')?.focus({preventScroll:true})},'.picks [aria-pressed=true]');
  else if('flip' in d){side=side=='a'?'b':'a';$('flip').dataset.side=side;turnSides($('flip').querySelector('.flips'),()=>side);const was=b.closest('.side'),box=$('flip').querySelector('.sides'),h=box.offsetHeight;$('flip').querySelectorAll('.side').forEach(x=>x.inert=x.dataset.s!=side);
    if(innerWidth<=760){const to=box.offsetHeight,y=box.getBoundingClientRect().top;if(to!=h&&!calm())box.animate([{height:h+'px'},{height:to+'px'}],{duration:450,easing:'ease'});if(y<0)scrollBy({top:y-16,behavior:calm()?'instant':'smooth'})}
    if(was)$('flip').querySelector(`[data-s=${side}] .acts [data-flip]`).focus({preventScroll:true})}
  else if('rest' in d){atlas.rest=true;render();main.querySelector('.locs.in li:nth-child(9) button')?.focus({preventScroll:true})}
  else if('town' in d||'pin' in d||'land' in d)roam(b);
  else if('zoom' in d)zoomTo(d.zoom);
  else if('turn' in d){const l=b.closest('.lp'),on=!l.on,t=b.querySelector('em');l.classList.add('slid');if(b.querySelector('.trk')){if(on)songList(listed,b.querySelector('.trk'))}else if(on){t.style.fontSize='';for(let z=parseFloat(getComputedStyle(t).fontSize);z>12&&t.scrollHeight>t.clientHeight+1;)t.style.fontSize=(z-=.5)+'px'}turnOver(l,on);b.setAttribute('aria-label',on?'Turn it back to the front':'Turn it over');l.querySelector('.sr').textContent=on?[...b.querySelectorAll('.back em,.back i,.back .by,.back .rows>span,.trk>span,.back small span')].map(x=>[...x.childNodes].map(y=>y.textContent).join(' ')).join('. '):''}
  else if('share' in d)share(b);
  else if('answer' in d)$('say-b').click();
  else if(d.over){if(b.classList.contains('go'))return;const at=where();b.classList.add('go');turnSides(b.querySelector('.flips'),()=>'b').then(()=>{if(where()==at)go(d.over)})}
  else if('pick' in d)nasaPicks();
  else if('ym' in d){if(!dug)ymTo(d.ym)}
  else if('shuffle' in d){seekShown(false);Object.assign(dig,newDeal(1+Math.floor(Math.random()*2**31)));repack()}
  else if('seek' in d){if(seekOn){seekFor('');seekShown(false)}else{seekShown(true);$('seek').focus({preventScroll:true})}}
  else if(d.dig)digTo(Math.round(dig.to)+ +d.dig);
  else if('older' in d){log.n+=30;render()}
  else if('treat' in d)feed();
  else if('mail' in d)openLetter(d.mail);
  else if('draw' in d)openBoard();
  else if(d.slide)slideTo(+d.slide);
  else if(d.more){const n=seen[d.more];seen[d.more]+=few[d.more]*2;redo(d.more);main.querySelector(`[data-list=${d.more}]`).children[n]?.focus({preventScroll:true})}
  else if(d.fold){const k=b.closest('[data-list]').dataset.list,on=opened.delete(d.fold);if(!on)opened.add(d.fold);if(k=='front'){const x=got.letters.find(q=>q.id==d.fold);if(x)b.closest('[data-item]').outerHTML=postcard({...x,en:'',body:x.en||x.body,front:1})}else redo(k,d.fold);const x=main.querySelector(`[data-fold="${d.fold}"]`);x.focus({preventScroll:true});if(on){const q=x.closest('[data-item]');if(q.getBoundingClientRect().top<0)q.scrollIntoView({block:'center'})}}
  else if(d.fan)swap(()=>{fan=d.fan;rolled={};const y=scrollY;render();scrollTo(0,y);main.querySelector(`[data-fan=${fan}]`)?.focus({preventScroll:true})},'[data-fan][aria-pressed=true]');
  else if(d.reword)openEnglish(d.reword);
  else if(d.ok||d.down)moveLetter(b,d.ok||d.down,!!d.ok);
  else if(d.bin){const all=d.bin=='all'||d.bin=='demos'||d.bin=='queue',[w,ks,wait]=[['cover',['bootlegs','demos'],demos],['reply',['replies','queue'],queued],['letter',['letters','inbox'],waiting]].find(([w,ks])=>all?ks[1]==(d.bin=='all'?'inbox':d.bin):ks.some(k=>got[k].some(x=>x.id==d.bin)))||[],l=!w?[]:all?wait():ks.flatMap(k=>got[k]).filter(x=>x.id==d.bin);if(l.length)ask(all?`Delete all ${l.length} waiting ${w=='reply'?'replies':w+'s'}?`:`Delete this ${w}?`,async()=>{for(const x of l)for(const k of ks)if(got[k].some(y=>y.id==x.id))await db.doc(k+'/'+x.id).delete()})}
  else if('hang' in d)openWall(null,d.hang||'wall');
  else if(d.track)swap(()=>{track=d.track=='all'||track===d.track?null:d.track;rolled={};const y=scrollY;render();scrollTo(0,y);if(track!==null)requestAnimationFrame(reveal)});
  else if(d.roll){const q=b.closest('.on-w').previousElementSibling,{end,i}=rowAt(q);rollTo(q,Math.max(0,Math.min(end,i+ +d.roll)))}
  else if('on' in d)rollOn(b);
  else if('bio' in d){$('b-txt').value=bio();$('b-err').textContent='';$('bio').showModal()}
  else if(d.desk)window.claude.desk[d.desk](b);
  else if('import' in d){packClear();$('i-n').textContent='None chosen yet';$('im').showModal()}
  else if('tl' in d)openTracks(d.al||album().id,d.tl=='new');
  else if('stop' in d)openStop(d.stop);
  else if(d.tv)swap(()=>{tour.view=$('dates').dataset.v=d.tv;main.querySelectorAll('[data-tv]').forEach(x=>x.setAttribute('aria-pressed',x==b))},'[data-tv][aria-pressed=true]');
  else if(d.month)swap(()=>{const later=b==b.parentNode.lastElementChild;tour.month=d.month;$('cal').innerHTML=links(calendar());const q=$('cal').querySelectorAll('.c-h button');(q[+later].disabled?q[+!later]:q[+later]).focus({preventScroll:true})});
  else if(d.jump){tour.view=$('dates').dataset.v='list';main.querySelectorAll('[data-tv]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.tv=='list'));let x=$('stop-'+d.jump);if(!x){const k=stops().findIndex(t=>t.id==d.jump);Object.assign(listAt.tour,{y:'',n:Math.max(fewRows,k+1)});main.querySelectorAll('[data-only][data-k=tour]').forEach(n=>n.dataset.only?n.removeAttribute('aria-current'):n.setAttribute('aria-current','true'));rowsAgain('tour',1e3);x=$('stop-'+d.jump);if(!x)return}x.scrollIntoView({block:'center',behavior:calm()?'instant':'smooth'});x.classList.remove('lit');void x.offsetWidth;x.classList.add('lit')}
  else if(d.back){const t=got.tour.find(x=>x.id==d.back);if(t&&!b.disabled){b.disabled=true;const{id,off,...x}=t;db.doc('tour/'+id).set(x).catch(()=>{b.disabled=false;b.textContent='Try again'})}}
  else if('add' in d){$('a-form').reset();$('a-al').hidden=false;$('a-n').textContent='None chosen yet';$('a-err').textContent='';$('a-save').textContent='Upload';$('add').showModal()}
  else if(d.view)openPhoto(+d.view);
  else if('to' in d)jumpTo(b);
  else if(d.lift)takeDown(+d.lift);
  else if(d.write){openWrite(d.write,d.id,null,d.al);if(d.to)$(d.to).focus()}
  else if(d.del){const k=d.del,p=listOf(k).find(x=>x.id==d.id);if(!p)return;const l=k=='record'?photosOf(p):pics(p);
    const to=k=='diary'?boxOf(p,true):k=='record'?homeOf(p,true):boxOf(p,true,'a');
    ask(`Delete this ${words[k][0]}?`,async()=>{if(k=='record')for(const q of l){await db.doc('photos/'+q.id).delete();await drop(q)}await ref(k,p).delete();if(k!='record')for(const q of l)await drop(q);up(to)},l.length?`${l.length} photo${l.length>1?'s':''} in it will be deleted too. This can’t be undone.`:undefined)}
});
// What is stored of a letter or a label.
const kept=x=>({...(x.lines?{title:x.title,...(x.titled?{titled:x.titled}:{}),paper:x.paper,...(x.wax?{wax:x.wax}:{}),lines:x.lines}:{...(x.of?{of:x.of}:{to:x.to}),body:x.body,...(x.en?{en:x.en}:{})}),name:x.name||'',at:x.at,...(x.signed?{signed:x.signed}:{})});
let wording=null;
const called={title:'Title',text:'Text',line:'One line on the back',place:'Place',with:'With',cap:'Caption',alt:'What’s in the photo'};
function openEnglish(id){const pg=[...got.records,...got.posts,...got.tour].find(x=>x.id==id);$('e-l').innerHTML='';
  if(pg){const l=[...new Map(parts(pg).flatMap(x=>pieces(x).map(q=>[q.zh,{...q,en:inEng(x,q.zh)}]))).values()];wording={id,l};$('e-b').hidden=$('e-t').hidden=$('e-n').hidden=true;
    $('e-l').innerHTML=l.map((q,i)=>`<label>${called[q.what]}<p lang="zh">${esc(q.zh)}</p><textarea data-i="${i}" maxlength="20000" rows="${q.what=='text'?4:2}" placeholder="Leave this empty and Claude writes it">${esc(q.en)}</textarea></label>`).join('');$('e-err').textContent='';$('en').showModal();$('en').scrollTop=0;return}
  const k=['inbox','letters','demos','bootlegs','queue','replies'].find(k=>got[k].some(x=>x.id==id)),x=k&&got[k].find(x=>x.id==id);if(!x)return;const by=x.signed||x.name,b=!!x.en||!x.lines&&han(x.body),n=!!x.signed||han(x.name),t=!!x.titled||!!x.lines&&han(x.title),was=x.titled||x.title;
  wording={k,x,by,b,n,t,was};$('e-what').textContent=x.of?'The reply':'The letter';$('e-t').hidden=!t;$('e-titled').textContent=t?was:'';$('e-title').value=x.titled?x.title:'';$('e-b').hidden=!b;$('e-n').hidden=!n;$('e-was').textContent=b?x.body:'';$('e-by').textContent=n?by:'';for(const[i,q]of[['e-was',x.body],['e-by',by],['e-titled',was]])$(i).lang=tongue(q)?'zh':'';
  $('e-body').value=x.en||'';$('e-name').value=x.signed?x.name:'';$('e-err').textContent='';$('en').showModal();$('en').scrollTop=0}
$('e-form').onsubmit=async e=>{e.preventDefault();if(busy||!wording)return;
  if(wording.l){const{id,l}=wording;busy=true;$('e-save').disabled=true;try{await window.claude.desk.english(id,l.map((q,i)=>[q.zh,$('e-l').querySelector(`[data-i="${i}"]`).value.trim()]));$('en').close()}catch(z){$('e-err').textContent=why(z)}busy=false;$('e-save').disabled=false;return}
  const{k,x,by,b,n,t,was}=wording,en=$('e-body').value.trim(),name=$('e-name').value.trim(),title=$('e-title').value.trim();
  busy=true;$('e-save').disabled=true;try{await db.doc(k+'/'+x.id).set(kept({...x,...(b?{en}:{}),...(n?name?{name,signed:by}:{name:by,signed:''}:{}),...(t?title?{title,titled:was}:{title:was,titled:''}:{})}));$('en').close()}catch(z){$('e-err').textContent=why(z)}busy=false;$('e-save').disabled=false};
// Up on the wall, or back to waiting. The new place is saved before the old one goes, so a letter can't get lost in between.
async function moveLetter(b,id,up){const[a,z]=[['inbox','letters'],['letters','inbox'],['demos','bootlegs'],['bootlegs','demos'],['queue','replies'],['replies','queue']].find(([q],i)=>i%2==!up&&got[q].some(y=>y.id==id))||[],x=a&&got[a].find(q=>q.id==id);if(!x||b.disabled)return;b.disabled=true;
  try{await db.doc(z+'/'+id).set(kept(x));await db.doc(a+'/'+id).delete()}catch{b.disabled=false;b.textContent='Try again'}}
$('f-k').insertAdjacentHTML('afterbegin',stamp('kody'));$('f-d').insertAdjacentHTML('afterbegin',stamp('nasa'));
const toWhom=()=>$('f-form').elements.to.value;
function openLetter(to){if(to)$('f-form').elements.to.value=to;$('f-dear').textContent=dear(toWhom());$('f-err').textContent='';$('f-form').hidden=false;$('f-sent').hidden=true;$('fm').showModal();$('fm').scrollTop=0}
$('f-form').addEventListener('change',()=>{$('f-dear').textContent=dear(toWhom())});
$('f-form').onsubmit=async e=>{e.preventDefault();if(busy)return;const x={to:toWhom(),body:$('f-body').value.trim(),name:$('f-name').value.trim(),web:$('f-web').value};
  if(!x.body){$('f-err').textContent='The page is still blank.';$('f-body').focus();return}
  busy=true;$('f-save').disabled=true;$('f-err').textContent='';
  try{if(!mail)throw 0;await mail.letter(x);$('f-card').innerHTML=postcard({...x,at:Date.now()}).replace('class="letter"','class="letter thump"');$('f-next').textContent=(x.to=='nasa'?'NASA can’t read, so Kody opens it first.':'Kody opens it first.')+' If it’s a yes, it goes up on the wall.';$('f-body').value='';$('f-form').hidden=true;$('f-sent').hidden=false;$('f-sent').focus();$('fm').scrollTop=0}
  catch(z){$('f-err').textContent={wait:'That’s a lot of letters for one day. Try again tomorrow.',full:'The mailbag is full just now. Try again in a few days.',link:'Letters can’t have links in them. Take the link out, then post it.'}[z?.code]||'That didn’t send. Your letter is still here, so try again.'}
  busy=false;$('f-save').disabled=false};
// A reply. What was typed stays until it is sent, for as long as it is the same A-Side or B-Side.
let saidTo=null;
$('say-b').onclick=()=>{const p=sayTo();if(!p)return;if(saidTo!=p.id)$('r-body').value='';saidTo=p.id;$('r-on').textContent='To “'+cut(lineOf(p),80)+'”';$('r-err').textContent='';$('r-form').hidden=false;$('r-sent').hidden=true;$('rp').showModal();$('rp').scrollTop=0;$('r-body').focus({preventScroll:true})};
$('r-form').onsubmit=async e=>{e.preventDefault();if(busy)return;const x={of:saidTo,body:$('r-body').value.trim(),name:$('r-name').value.trim(),web:$('r-web').value};
  if(!x.body){$('r-err').textContent='Nothing on this track yet.';$('r-body').focus();return}
  busy=true;$('r-save').disabled=true;$('r-err').textContent='';
  try{if(!mail)throw 0;await mail.reply(x);$('r-card').innerHTML=`<ol>${saying({...x,at:Date.now()})}</ol>`;$('r-body').value='';$('r-form').hidden=true;$('r-sent').hidden=false;$('r-sent').focus();$('rp').scrollTop=0}
  catch(z){$('r-err').textContent={wait:'That’s a lot of replies for one day. Try again tomorrow.',full:'The desk is full just now. Try again in a few days.',link:'Replies can’t have links in them. Take the link out, then post it.',gone:'This one isn’t here any more, so there’s nothing to reply to.'}[z?.code]||'That didn’t send. Your reply is still here, so try again.'}
  busy=false;$('r-save').disabled=false};
// The board. What has been drawn stays until it is sent, also when the board is closed by mistake.
const most0={lines:400,points:3000}; // as much as the server takes
const art1={lines:[],paper:0,ink:0,nib:1,now:null,raf:0},pad=$('pad'),brush=pad.getContext('2d');
// The record at the side of the board: its label is the drawing so far, its colour the one that is picked.
$('d-rec').innerHTML=ownDisc();const stuck=$('d-rec').querySelector('canvas'),wet=stuck.getContext('2d');wet.imageSmoothingQuality='high';
function penTo(c,l){c.beginPath();c.moveTo(l[2],l[3]);const n=l.length;if(n<6)c.lineTo(l[2]+.01,l[3]);else{for(let i=4;i<n-2;i+=2)c.quadraticCurveTo(l[i],l[i+1],(l[i]+l[i+2])/2,(l[i+1]+l[i+3])/2);c.lineTo(l[n-2],l[n-1])}c.stroke()}
function paint(){art1.raf=0;const c=brush,p=papers[art1.paper];c.setTransform(2,0,0,2,0,0);c.fillStyle=p;c.fillRect(0,0,400,400);c.lineCap=c.lineJoin='round';
  for(const l of art1.now?[...art1.lines,art1.now]:art1.lines){c.strokeStyle=l[0]==rubber?p:inks[l[0]];c.lineWidth=nibs[l[1]];penTo(c,l)}
  wet.drawImage(pad,0,0,stuck.width,stuck.height)}
const repaint=()=>{art1.raf||=requestAnimationFrame(paint)};
function tools(){const b=(k,v,on,name,inside,cl='')=>`<button type="button" data-${k}="${v}"${cl?` class="${cl}"`:''} aria-pressed="${on}" aria-label="${name}">${inside}</button>`,has=art1.lines.length;
  $('pens').innerHTML=`<div role="group" aria-label="Pen colour" class="in8">${inkRow.map(i=>b('ink',i,art1.ink==i,inkNames[i],`<i style="--k:${inks[i]}"></i>`)).join('')}</div>
<div role="group" aria-label="Pen">${nibs.map((n,i)=>b('nib',i,art1.nib==i,['Thin','Medium','Thick'][i],`<i style="--z:${[8,15,24][i]}px"></i>`,'dot')).join('')}${b('ink',rubber,art1.ink==rubber,'Eraser','Erase','rub')}<button type="button" data-undo${has?'':' disabled'}>Undo</button><button type="button" data-wipe${has?'':' disabled'}>Clear</button></div>
<div role="group" aria-label="Cover colour" class="of"><p>Cover</p>${paperRow.map(i=>b('paper',i,art1.paper==i,paperNames[i],`<i style="--k:${papers[i]}"></i>`,'sq')).join('')}</div>`;
  $('board').classList.toggle('drawn',!!has||!!art1.now);$('board').classList.toggle('dark',[5,9,10,11].includes(art1.paper))}
$('pens').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;let k='';
  if('undo' in d)art1.lines.pop();else if('wipe' in d)art1.lines=[];else for(k of['ink','nib','paper'])if(k in d){art1[k]=+d[k];break}
  $('d-err').textContent='';tools();paint();$('pens').querySelector(k?`[data-${k}="${d[k]}"]`:'[data-undo]:not(:disabled)')?.focus({preventScroll:true})};
// Fewer points, the same line: whatever lies within a hair of the straight way is left out.
function thin(l){const p=[];for(let i=2;i<l.length;i+=2)p.push([l[i],l[i+1]]);const keep=new Set([0,p.length-1]),todo=[[0,p.length-1]];
  while(todo.length){const[a,z]=todo.pop(),[x,y]=p[a],dx=p[z][0]-x,dy=p[z][1]-y,h=Math.hypot(dx,dy);let far=.8,at=0;for(let i=a+1;i<z;i++){const q=h?Math.abs(dx*(p[i][1]-y)-dy*(p[i][0]-x))/h:Math.hypot(p[i][0]-x,p[i][1]-y);if(q>far){far=q;at=i}}if(at){keep.add(at);todo.push([a,at],[at,z])}}
  return[l[0],l[1],...p.filter((_,i)=>keep.has(i)).flat()]}
const spent=()=>art1.lines.reduce((n,l)=>n+(l.length-2)/2,0);
function mark1(e){const r=pad.getBoundingClientRect(),at=(v,a,w)=>Math.max(0,Math.min(400,Math.round((v-a)/w*400))),l=art1.now;
  for(const q of e.getCoalescedEvents?.().length?e.getCoalescedEvents():[e]){const x=at(q.clientX,r.left,r.width),y=at(q.clientY,r.top,r.height),n=l.length;if(n<4||Math.hypot(x-l[n-2],y-l[n-1])>=2)l.push(x,y)}repaint()}
pad.addEventListener('pointerdown',e=>{if(e.button||!e.isPrimary||busy)return;e.preventDefault();if(document.activeElement?.matches('#d-form input'))document.activeElement.blur();
  if(art1.lines.length>=most0.lines||spent()>=most0.points){$('d-err').textContent='That’s all the ink there is. Undo something, or send it as it is.';return}
  try{pad.setPointerCapture(e.pointerId)}catch{}art1.now=[art1.ink,art1.nib];mark1(e);$('board').classList.add('drawn')});
pad.addEventListener('pointermove',e=>{if(art1.now&&e.isPrimary&&art1.now.length<4000)mark1(e)});
for(const t of['pointerup','pointercancel'])pad.addEventListener(t,e=>{if(!art1.now||!e.isPrimary)return;const l=thin(art1.now);art1.now=null;if(spent()+(l.length-2)/2>most0.points)$('d-err').textContent='That’s all the ink there is. Undo something, or send it as it is.';else art1.lines.push(l);tools();repaint()});
pad.addEventListener('touchmove',e=>e.preventDefault(),{passive:false}); // the finger draws, the page stays where it is
function openBoard(){$('d-err').textContent='';$('d-form').hidden=false;$('d-sent').hidden=true;tools();paint();$('dw').showModal();$('dw').scrollTop=0}
$('d-form').oninput=()=>{$('d-err').textContent=''};
$('d-form').onsubmit=async e=>{e.preventDefault();if(busy)return;const x={title:$('d-title').value.trim(),name:$('d-name').value.trim(),web:$('d-web').value,paper:art1.paper,lines:art1.lines};
  if(!x.lines.some(l=>l[0]!=rubber)){$('d-err').textContent='The cover is still blank.';return}
  if(!x.title){$('d-err').textContent='Every record needs a name.';$('d-title').focus();return}
  busy=true;$('d-save').disabled=true;$('d-err').textContent='';
  try{if(!mail)throw 0;await mail.label(x);paint();const c=document.createElement('canvas');c.width=c.height=800;c.getContext('2d').drawImage(pad,0,0);$('d-disc').innerHTML=`<div class="lp"><span class="disc">${ownDisc()}</span><div class="cover sleeve"></div></div>`;$('d-disc').querySelector('.cover').append(c);$('d-disc').querySelector('.pdisc canvas').getContext('2d').drawImage(stuck,0,0);
    $('d-next').textContent=`“${x.title}” is on Kody’s desk. If it’s a yes, it gets pressed and goes up on this page.`;art1.lines=[];$('d-title').value='';$('d-form').hidden=true;$('d-sent').hidden=false;$('d-sent').focus();$('dw').scrollTop=0}
  catch(z){$('d-err').textContent={wait:'That’s a lot of records for one day. Try again tomorrow.',full:'The pressing plant is full just now. Try again in a few days.',link:'Names can’t have links in them. Take the link out, then send it.'}[z?.code]||'That didn’t send. Your drawing is still here, so try again.'}
  busy=false;$('d-save').disabled=false};
// One tap, one treat. The number moves at once and is put right by the answer.
const bites=['Crunch.','Gone. Did you even throw it?','That was a small one.','She says it’s her first today.','Crunch. Still hungry.','She has stopped listening to Kody.'];let bite=0,calmDown=0;
function tellTill(line){const n=treats(),full=ate.n>=most();award();if(!$('feed'))return;$('t-n').innerHTML=number(n);
  const g=$('t-go'),rest=()=>{if($('t-line'))$('t-line').textContent=ate.n>=most()?plenty():tally(treats())};g.disabled=full;g.textContent=full?'Full for today':'Give NASA a treat';if($('t-tips'))$('t-tips').hidden=!full;
  clearTimeout(calmDown);if(line){$('t-line').textContent=line;calmDown=setTimeout(rest,2400)}else rest()}
// One bite's worth of crunch; k makes the later ones a little lower.
function crunch(k=0,wait=0){try{mic??=new AudioContext();mic.resume();const t=mic.currentTime+.01+wait,b=mic.createBuffer(1,mic.sampleRate*.07,mic.sampleRate),c=b.getChannelData(0);for(let i=0;i<c.length;i++)c[i]=(Math.random()<.16?Math.random()*2-1:0)*(1-i/c.length);
  const n=mic.createBufferSource(),f=mic.createBiquadFilter(),g=mic.createGain();n.buffer=b;f.type='bandpass';f.frequency.value=1900-k*350;f.Q.value=.8;g.gain.value=.55;n.connect(f).connect(g).connect(mic.destination);n.start(t)}catch{}}
// How NASA eats. Nothing here plays a fixed clip: every part of her is a spring that is pulled to where it should be now, so a tap in the middle of a mouthful bends the movement instead of restarting it.
// Her skull is stiff, her neck is not: points of the fur below the jaw follow the head less and less, down to the counter, where she stays put. All numbers are in her own drawing's units.
const points=d=>{const l=[];let x=0,y=0,u=0,v=0;for(const[,c,a]of d.matchAll(/([a-z])([^a-z]*)/gi)){const C=c.toUpperCase(),n=(a.match(/-?\d*\.?\d+/g)||[]).map(Number),k=C=='C'?6:2;if(C=='Z'){l.push(['Z']);x=u;y=v;continue}
  for(let i=0;i<n.length;i+=k){const q=[];for(let j=0;j<k;j+=2)q.push([n[i+j]+(c!=C?x:0),n[i+j+1]+(c!=C?y:0)]);[x,y]=q.at(-1);if(C=='M'&&!i)[u,v]=[x,y];l.push([C=='M'&&i?'L':C,...q])}}return l};
const traced=(l,f)=>l.map(([c,...q])=>c+q.map(p=>f(...p).map(n=>n.toFixed(2)).join(' ')).join(' ')).join('');
const mix=(a,b,k)=>a+(b-a)*k,soft=k=>(k=Math.max(0,Math.min(1,k)),k*k*(3-2*k));
const spring=(x,w,z)=>({x,v:0,to:x,w,z}); // where it is, its speed, where it is going, how quick, how much it wobbles
const nasaIs={turn:spring(0,15,.8),px:spring(0,15,.85),py:spring(0,15,.85),jaw:spring(1,34,.85),tongue:spring(1,20,.75),gx:spring(0,26,1),gy:spring(0,26,1),shut:spring(0,34,1),perk:spring(0,16,.6),earA:spring(0,24,.32),earB:spring(0,20,.32),ruff:spring(0,13,.4),lid:spring(0,20,.6)};
const jawShut=[[18.3,17.8],[24.2,22.8],[41,22.8],[52.8,17.8],[51.9,22],[44.4,26.2],[36,26.6],[26.7,26.2],[20.8,22.8],[18.3,17.8]],jawOpen=[[18.3,17.8],[24.2,32.9],[46.5,32.5],[51.9,18.6],[53.6,21.2],[49.4,32.9],[35.5,33.3],[25.9,32.9],[20,26.2],[18.3,17.8]];
const lap=[[34.3,24.5],[37.6,22],[44.4,21.6],[46.9,23.7],[49.4,32.1],[49.8,40.5],[44.8,42.2],[38.9,43.4],[35.1,33.8],[34.3,24.5]],lapIn=[[26.7,22],[29.2,20.3],[39.3,19.5],[46,20.3],[46.5,22],[44.4,25.4],[38.5,26.2],[33.4,26.2],[29.2,24.9],[26.7,22]];
const flight=.56,meal={left:0,air:null,full:null,rest:9,crumbs:[],rig:null,on:0,t:0,said:[]};
const spin=(x,y)=>{const a=nasaIs.turn.x*Math.PI/180,c=Math.cos(a),q=Math.sin(a);return[2+(x-2)*c-(y-32)*q+nasaIs.px.x,32+(x-2)*q+(y-32)*c+nasaIs.py.x]};
// Take the drawing apart once: what moves with the skull goes in two groups, with the treat between them, behind her lips.
function rigUp(){const dog=$('t-nod')?.querySelector('.dog');if(!dog)return null;if(meal.rig?.dog==dog)return meal.rig;
  const svg=(n,o={})=>{const e=document.createElementNS('http://www.w3.org/2000/svg',n);for(const k in o)e.setAttribute(k,o[k]);return e},extra=dog.querySelector('.topper'),scarf=dog.querySelector('.scarf');
  const kids=[...dog.children],at=q=>dog.querySelector(':scope>'+q),mouth=at('.maw'),jaw=at('.jaw'),tongue=at('.tongue'),crease=at('.crease'),earB=kids[0],earA=kids.at(-1),[iris,pupil,glint]=dog.querySelectorAll(':scope>circle'),cutAt=kids.indexOf(mouth);
  const r={dog,earB,mouth,jaw,tongue,crease,iris,pupil,glint,earA,hat:extra,scarf,back:svg('g'),bone:svg('g'),front:svg('g'),blink:svg('path',{fill:'#7b4c33'}),lash:svg('path',{fill:'none',stroke:'#3f2316','stroke-width':1.4,'stroke-linecap':'round'}),lick:svg('path',{fill:'#ee8d9c',transform:'translate(5 5.5)'}),crumbs:svg('g',{transform:'translate(212 200) scale(2.35)',fill:'#c98645'}),lid:$('t-lid')};
  r.soft=kids.slice(1,cutAt).filter(x=>x!=scarf).map(e=>[e,points(e.getAttribute('d'))]);
  mouth.before(r.back,r.bone,r.front);r.back.append(mouth);r.front.append(...kids.slice(cutAt+1));glint.after(r.blink,r.lash);r.front.append(r.lick);r.bone.innerHTML=`<g transform="scale(.53)">${bone}</g>`;$('t-fly').replaceChildren(r.crumbs);meal.crumbs=[];
  return meal.rig=r}
const mouthAt=()=>spin(53,18);
function eat(dt){const n=nasaIs,m=meal,q=n.turn,hurry=m.left||m.air?1.7+Math.min(1,m.left/3)*.9:1;m.t+=dt;
  // the jar: open while something is coming out, and one treat in the air at a time
  n.lid.to=m.left||(m.air&&m.air.s<.5)?74:0;
  if(m.left&&!m.air&&n.lid.x>52&&m.t>.3&&(!m.full||m.full.c+flight*hurry>1.3)){m.left--;m.air={s:0}}
  let look=[70,0],pose='rest';const f=m.full;
  if(m.air){const a=m.air;a.s=Math.min(1,a.s+dt/flight);const k=a.s,[ex,ey]=spin(62,17),y0=12,h=-27,u=Math.sqrt(y0-h),g=u+Math.sqrt(12-h),z=k*g-u;
    a.x=mix(107,ex,k**1.35);a.y=h+z*z+(ey-12)*k*k;a.r=mix(78,q.x-192,k);look=[a.x,a.y];pose=(1-k)*flight<.25?'open':'track';
    if(k==1){m.air=null;m.full={c:0,bit:0,go:[]};q.v+=70;n.py.v+=14;n.jaw.to=.32;bitten(0)}}
  else if(m.left){look=[107,6];pose='wait'}
  if(f&&pose!='open'){const was=f.c;f.c+=dt*hurry;for(const[i,b]of[.3,.6].entries())if(was<b&&f.c>=b){q.v+=46;bitten(i+1)}
    if(f.c<1.2)pose='chew';else if(f.c<1.56)pose=m.air||m.left?pose:'gulp';else if(!m.air&&!m.left){if(f.c<2.150)pose='lick';else{m.full=null;m.rest=0;if(ate.n>=most()&&!m.burped){m.burped=true;burp()}}}else m.full=null}
  m.rest+=dt;if(pose=='rest'&&m.rest<.7)look=[107,8]; // a glance at the jar, in case there is more
  const[ex,ey]=spin(9.500,-5.300),dx=look[0]-ex,dy=look[1]-ey,far=Math.hypot(dx,dy)||1,up=Math.atan2(dy,dx)*180/Math.PI,c=f?.c||0,set=(turn,px,py,jaw,tongue,shut,perk)=>Object.entries({turn,px,py,jaw,tongue,shut,perk}).forEach(([k,v])=>n[k].to=v);
  if(pose=='rest')set(0,0,0,1,1,0,0);
  if(pose=='wait')set(5,3,0,0,0,0,9);
  if(pose=='track')set(Math.max(-17,up*.6),3,-1,.12,0,0,10);
  if(pose=='open')set(-19,5,-1,2.1,0,0,5);
  if(pose=='chew'){const big=c<.6;set(2+(big?-3*Math.sin(Math.PI*c/.3)**2:0),1,0,big?.34+.62*Math.sin(Math.PI*c/.3)**2:.06+.34*Math.sin(Math.PI*c/.2)**2,0,c<.16?.8:.1,-3)}
  if(pose=='gulp')set(-9,1,-2,0,0,.95,-5);
  if(pose=='lick')set(-2,0,0,.42,0,0,3);
  const gaze=pose=='rest'&&m.rest>.7||pose=='gulp'?0:pose=='chew'&&!m.air?.35:1,tilt=q.x*Math.PI/180,gx=dx/far*1.500*gaze,gy=dy/far*1.500*gaze;n.gx.to=gx*Math.cos(tilt)+gy*Math.sin(tilt);n.gy.to=gy*Math.cos(tilt)-gx*Math.sin(tilt);
  // ears and ruff are dragged along by the head
  n.earA.to=n.perk.x-q.v*.07;n.earB.to=n.perk.x*.8-q.v*.06;n.ruff.to=-q.v*.035-n.px.v*.03;
  for(const k in n){const o=n[k];o.v+=(o.w*o.w*(o.to-o.x)-2*o.z*o.w*o.v)*dt;o.x+=o.v*dt}
  for(const b of m.crumbs){b.age+=dt;if(b.y<b.floor){b.v+=330*dt;b.x+=b.vx*dt;b.y=Math.min(b.floor,b.y+b.v*dt)}}m.crumbs=m.crumbs.filter(b=>b.age<1.1);
  return pose=='rest'&&!m.full&&m.rest>1&&!m.crumbs.length&&Object.values(n).every(o=>Math.abs(o.v)<.02&&Math.abs(o.x-o.to)<.01)}
function bitten(i){crunch(i);const[x,y]=mouthAt();if(i)for(let k=0;k<3;k++)meal.crumbs.push({x:x+k*3,y:y+6,vx:(k-1)*9+Math.random()*8,v:-Math.random()*9,floor:49+k%2*2,r:.8+(k+i)%3*.35,age:0});if(!i){const t=meal.said.shift();if(t?.line)tellTill(t.line)}}
function show(r){const n=nasaIs,m=meal,j=Math.max(0,n.jaw.x),wide=Math.max(0,j-1)*20,base=`translate(${n.px.x.toFixed(2)} ${n.py.x.toFixed(2)}) rotate(${n.turn.x.toFixed(2)} 2 32)`,put=(e,t)=>e.setAttribute('transform',t),path=l=>`M${l[0].map(v=>v.toFixed(2)).join(' ')}C${l.slice(1).map(p=>p.map(v=>v.toFixed(2)).join(' ')).join(' ')}z`;
  const c=m.full?.c??9,gulp=c>1.2&&c<1.62?Math.sin(Math.PI*(c-1.2)/.42):0,at=mix(22,46,(c-1.2)/.42);
  for(const[e,l]of r.soft)e.setAttribute('d',traced(l,(x,y)=>{const w=1-soft((y-18)/32),[a,b]=spin(x,y),s=4*w*(1-w);return[mix(x,a,w)+s*n.ruff.x+(x>4?gulp*2.600*Math.exp(-(((y-at)/8)**2)):0),mix(y,b,w)+s*Math.abs(n.ruff.x)*.2]}));
  put(r.back,base);put(r.front,base);put(r.earB,`${base} rotate(${n.earB.x.toFixed(2)} 16 -24)`);put(r.earA,`rotate(${n.earA.x.toFixed(2)} -19 -18)`);if(r.scarf)put(r.scarf,`rotate(${(n.turn.x*.1).toFixed(2)} 4 48)`);if(r.hat)put(r.hat,`rotate(${(n.earA.x*.22).toFixed(2)} 4 -34)`);
  // the lower jaw changes from shut to its usual smile, and past that it swings on its hinge
  const o=Math.min(1,j),t=wide*Math.PI/180,hinge=([x,y])=>[19+(x-19)*Math.cos(t)-(y-18)*Math.sin(t),18+(x-19)*Math.sin(t)+(y-18)*Math.cos(t)],low=jawShut.map((p,i)=>hinge([mix(p[0],jawOpen[i][0],o),mix(p[1],jawOpen[i][1],o)]));
  r.jaw.setAttribute('d',path(low));const tip=low[3],k=Math.max(0,n.tongue.x),flat=lapIn.map(([x,y])=>hinge([x,y+6*o-5]));
  const run=(...l)=>l.map(p=>p.map(v=>v.toFixed(2)).join(' ')).join(' '),dn=([x,y])=>[x,y+1];r.mouth.setAttribute('d',`M18.500 18C26 22 44 22 53 17C${run([mix(53,tip[0]+4,.4),mix(17,tip[1],.55)],[tip[0]+2,tip[1]-2],tip)}C${run(...[low[2],low[1],low[0]].map(dn))}z`);
  r.tongue.setAttribute('d',path(lap.map((p,i)=>[mix(flat[i][0],p[0],k),mix(flat[i][1],p[1]+(j-1)*4*k,k)])));
  const gx=n.gx.x,gy=n.gy.x;put(r.iris,`translate(${(gx*.75).toFixed(2)} ${(gy*.75).toFixed(2)})`);for(const e of[r.pupil,r.glint])put(e,`translate(${(gx*1.150).toFixed(2)} ${(gy*1.150).toFixed(2)})`);r.crease.setAttribute('opacity',k.toFixed(2));put(r.crease,`translate(0 ${((j-1)*4*k).toFixed(2)})`);
  // her lid is an arch that comes down over the eye and ends as a smile
  const l=Math.max(0,Math.min(1,n.shut.x)),edge=((-6+10*l)*4/3-5).toFixed(2);r.blink.setAttribute('d',l<.04?'':`M2.600-5A7.100 6.600 0 0 1 16.800-5C16.800 ${edge} 2.600 ${edge} 2.600-5z`);r.lash.setAttribute('d',l<.04?'':`M2.800-5C2.800 ${edge} 16.600 ${edge} 16.600-5`);
  const lk=c>1.56&&c<2.150&&!m.air?Math.sin(Math.PI*(c-1.56)/.59):0;r.lick.setAttribute('d',lk<.03?'':`M41 14.500C44 ${mix(15,19,lk).toFixed(2)} ${mix(48,57,lk).toFixed(2)} ${mix(14,18,lk).toFixed(2)} ${mix(49,61,lk).toFixed(2)} ${mix(12,5,lk).toFixed(2)}C${mix(50,62.500,lk).toFixed(2)} ${mix(10,-1,lk).toFixed(2)} ${mix(49,57,lk).toFixed(2)} ${mix(9,-1.500,lk).toFixed(2)} ${mix(48,55.500,lk).toFixed(2)} ${mix(10,4,lk).toFixed(2)}C${mix(47,54,lk).toFixed(2)} ${mix(11,9,lk).toFixed(2)} 48 11.500 41 14.500z`);
  const a=m.air,held=m.full&&c<.62;r.bone.style.display=a||held?'':'none';
  if(a)put(r.bone,`translate(${a.x.toFixed(2)} ${a.y.toFixed(2)}) rotate(${a.r.toFixed(2)})`);
  else if(held){const[x,y]=spin(mix(62,55,soft(c/.12))-19*(soft((c-.24)/.1)*.45+soft((c-.52)/.1)*.55),mix(17,19,c/.6));put(r.bone,`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${(n.turn.x-12).toFixed(2)})`)}
  put(r.lid,`rotate(${n.lid.x.toFixed(2)} 111 20)`);
  r.crumbs.innerHTML=m.crumbs.map(b=>`<circle cx="${b.x.toFixed(2)}" cy="${b.y.toFixed(2)}" r="${b.r}" opacity="${Math.min(1,(1.100-b.age)*3).toFixed(2)}"/>`).join('')}
function dine(now){const r=rigUp();if(!r){Object.assign(meal,{on:0,left:0,air:null,full:null,said:[]});return}
  let dt=Math.min(.05,Math.max(0,(now-meal.at)/1000)),done=false;meal.at=now;for(const h=dt/Math.ceil(dt*240||1);dt>1e-6;dt-=h)done=eat(h);show(r);if(done)meal.on=0;else requestAnimationFrame(dine)}
// The sound has to be allowed by the tap itself, or an iPhone stays silent.
function toss(line){if(calm()){for(let k=0;k<3;k++)crunch(k,k*.17);tellTill(line);return}try{mic??=new AudioContext();mic.resume()}catch{}
  const t={line};meal.left++;meal.said.push(t);if(!meal.on){meal.on=1;meal.t=0;requestAnimationFrame(now=>{meal.at=now;dine(now)})}return t}
// The last treat of the day comes back up a little: her head kicks, her jaw drops, and she says so.
function burp(){const n=nasaIs;n.turn.v-=95;n.jaw.v+=30;n.py.v-=16;n.perk.v+=40;tellTill('Burp. She regrets nothing.');
  try{const t=mic.currentTime+.02,o=mic.createOscillator(),f=mic.createBiquadFilter(),g=mic.createGain();o.type='sawtooth';o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(62,t+.3);f.type='lowpass';f.frequency.value=520;
    g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.4,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.34);o.connect(f).connect(g).connect(mic.destination);o.start(t);o.stop(t+.36)}catch{}}
async function feed(){if(!mail||state!='ok'||ate.n>=most())return;meal.burped=false;ate.n++;tailGo();fed.out++;const was=plate(treats()-1)[1],now=plate(treats())[1],up=now!=was;tellTill(up?`She just went ${now}!`:'');const t=toss(up?'':bites[bite++%bites.length]);
  try{const r=await mail.treat();fed.out--;fed.n=Math.max(fed.n,+r.n||0);if(+r.n)fanUp(+r.n);if(+r.n&&r.n%100==0&&!up){const round=`That was treat number ${(+r.n).toLocaleString('en')}. She counted.`;if(t&&meal.said.includes(t))t.line=round;else tellTill(round)}if($('t-n'))$('t-n').innerHTML=number(treats());award()}
  catch(z){fed.out--;if(t)t.line='';if(z?.code=='full'){ate.n=most();tellTill()}else{ate.n=Math.max(0,ate.n-1);tellTill('That one rolled under the sofa. Try again.')}}}
// Tap NASA and she looks round at you, barks and gives her opinion. Tap again and she turns her back on you, and nothing brings her round until she is left alone for a bit.
let mic=null,hush=0,says=0;
function bark(){try{mic??=new AudioContext();mic.resume();const t=mic.currentTime+.02,out=mic.createGain(),f=mic.createBiquadFilter();f.type='bandpass';f.Q.value=1.1;f.frequency.setValueAtTime(1250,t);f.frequency.exponentialRampToValueAtTime(520,t+.17);
  out.gain.setValueAtTime(.0001,t);out.gain.exponentialRampToValueAtTime(.5,t+.018);out.gain.exponentialRampToValueAtTime(.0001,t+.2);f.connect(out).connect(mic.destination);
  const o=mic.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(300,t);o.frequency.exponentialRampToValueAtTime(470,t+.035);o.frequency.exponentialRampToValueAtTime(170,t+.19);o.connect(f);o.start(t);o.stop(t+.21);
  const b=mic.createBuffer(1,mic.sampleRate*.2,mic.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*.45;const n=mic.createBufferSource();n.buffer=b;n.connect(f);n.start(t)}catch{}}
// She knows a regular: the fifth, twentieth, fiftieth and hundredth visit from one browser each get a line, once. A visit is a page opened half an hour or more after the last.
const visits=(()=>{let v={n:0,at:0,said:0};try{v={...v,...JSON.parse(localStorage.getItem('kody-records-visits'))}}catch{}if(web&&Date.now()-v.at>18e5){v.n++;v.at=Date.now();try{localStorage.setItem('kody-records-visits',JSON.stringify(v))}catch{}}return v})();
const regular=()=>{const m=web&&[[100,'Basically family.'],[50,'Fifty visits. Sit.'],[20,'A regular.'],[5,'You again.']].find(x=>visits.n>=x[0]&&visits.said<x[0]);if(!m)return'';visits.said=m[0];try{localStorage.setItem('kody-records-visits',JSON.stringify(visits))}catch{}return m[1]};
const snubs=['Hmph.','No.','Busy.','Still no.','Ask Kody.'];let snubbed=0,alone=0;
function pose(to){const c=$('pet')?.classList;if(!c)return;c.remove('look','away');clearTimeout(alone);if(to){c.add(to);alone=setTimeout(pose,to=='look'?7000:4500)}}
function hey(say){const no=$('pet').classList.contains('away'),l=[phase()=='night'&&fullMoon()&&'Awoooo.',{rain:'Rain again.',storm:'Thunder!',snow:'Snow!',fog:'Can’t see.',overcast:'Grey.'}[weather],outfit()?.word,'Woof!','Treat?','Walk?'].filter(Boolean),w=say||(no?snubs[snubbed++%snubs.length]:regular()||l[says++%l.length]);{const t=$('say').querySelector('text');t.setAttribute('font-size',26);t.textContent=w;const wide=t.getComputedTextLength();if(wide>132)t.setAttribute('font-size',Math.max(13,26*132/wide).toFixed(1))}$('said').textContent=(no?'NASA looks away: ':'NASA says: ')+w;const c=$('pet').classList;c.remove('hey');void $('pet').getBoundingClientRect();c.add('hey');$('say').classList.add('on');if(!no)bark();clearTimeout(hush);hush=setTimeout(()=>{$('pet')?.classList.remove('hey');$('say')?.classList.remove('on')},1700)}
// Five quick taps and she is out of the window.
let taps=0,tapped=0,loose=false;
// Running: two far legs, tail, body, two near legs, head, in that order, because the page's rules for #run count them.
const runner=()=>`<svg viewBox="-205 -75 270 215" aria-hidden="true"><g class="bod"><g class="leg o" style="transform-origin:-68.9px 71.2px">${pelt('#e9dfd6','M-76.6 72.5C-76.1 89.5-76.1 102.5-75.6 115.6-75.6 120.8-73.7 122.1-70.9 122.1L-57.4 122.1C-56.9 115.6-59.3 111.7-63.2 111-63.2 98.6-61.3 85.5-60.3 72.5z',3.4)}${pelt('#4f2d1e','M-81.4 50.2C-68.9 45-54.6 50.2-53.6 67.2-53.6 77.7-58.4 85.5-63.2 92.1L-67 89.5-69.9 96-73.7 90.8-77.6 93.4C-82.4 82.9-85.2 65.9-81.4 50.2z',2.2)}${strand('#cdbfb3','M-65.6 115.6L-65.6 120.8M-60.3 115.6L-60.3 120.8',1.7)}</g><g class="leg" style="transform-origin:12.6px 71.2px">${pelt('#e9dfd6','M4.9 72.5C5.4 89.5 5.4 102.5 5.9 115.6 5.9 120.8 7.8 122.1 10.6 122.1L24.1 122.1C24.5 115.6 22.2 111.7 18.3 111 18.3 98.6 20.2 85.5 21.2 72.5z',3.4)}${strand('#cdbfb3','M15.9 115.6L15.9 120.8M21.2 115.6L21.2 120.8',1.7)}</g><g class="tail">${pelt('#6e422c','M-83.3 45.8C-98 49.6-115.2 43-121.3 27-126.5 11.9-121.3-3.2-111.8-11.6-110.5-9.3-110.1-7.9-109.2-6-105.8-9.8-101.4-11.6-96.3-11.2-97.1-8.8-97.1-6.9-96.7-5-93.2-6.5-89.8-6.5-85.9-4.6-89.4 5.3-91.1 11.9-89.4 18.5-87.6 26-84.2 29.8-79 31.7z',2.7)}${pelt('#4f2d1e','M-83.3 45.8C-98 49.6-115.2 43-121.3 27-123.9 18.5-123.4 10-120.4 2.5-117.8 20.4-104.9 34.5-81.6 37.3z',1.8)}${strand('#c0916b','M-113.5-2.2C-114.8 1.5-115.2 4.4-115.2 7.2M-101.4-2.2C-102.7 .6-103.2 3-103.2 5.3',1.8)}</g>${pelt('#6e422c','M-20 21.5C-44 17.5-72.8 18.9-86.2 30.6-97.7 43.7-97.7 72.5-87.2 85.5L-80.4 82.9-74.7 89.5-68 84.2-60.3 90.1-52.6 84.9-45 90.8-37.3 85.5-29.6 90.8-22 85.5-14.3 90.1C3.9 85.5 18.3 65.9 13.5 33.2z',3.4)}${pelt('#4f2d1e','M-66.1 84.2C-53.6 77.7-34.4 77.7-15.2 82.9L-14.3 89.5-22 84.9-29.6 90.1-37.3 84.9-45 90.1-52.6 84.2-60.3 89.5z',1.7)}<g class="leg" style="transform-origin:-80.4px 71.2px">${pelt('#fffdfa','M-88.1 72.5C-87.6 89.5-87.6 102.5-87.2 115.6-87.2 120.8-85.2 122.1-82.4 122.1L-68.9 122.1C-68.5 115.6-70.9 111.7-74.7 111-74.7 98.6-72.8 85.5-71.8 72.5z',3.4)}${pelt('#6e422c','M-92.9 50.2C-80.4 45-66.1 50.2-65.1 67.2-65.1 77.7-69.9 85.5-74.7 92.1L-78.5 89.5-81.4 96-85.2 90.8-89.1 93.4C-93.9 82.9-96.7 65.9-92.9 50.2z',2.2)}${strand('#cdbfb3','M-77.1 115.6L-77.1 120.8M-71.8 115.6L-71.8 120.8',1.7)}</g>${pelt('#fffdfa','M-27.7-19.1C-46.9-.8-58.4 24.1-61.3 45-57.4 45-54.6 44.4-51.7 42.4-52.6 51.5-50.7 59.4-47.8 65.9-44 64-41.1 61.3-38.7 57.4-36.3 65.9-32.5 72.5-27.7 77-24.8 72.5-22.9 68.5-21.5 64.6-10.4 80.3 1.1 90.8 11.6 96 13.5 92.1 14.5 89.5 15.4 85.5 24.1 85.5 30.8 76.4 32.7 63.3 33.7 50.2 29.8 37.2 24.1 26.7z',3.4)}${strand('#e9dfd6','M12.6 58.1C14 64 15.4 67.9 17.8 71.2M24.1 51.5C25 56.8 25 60.7 24.1 65.3',2.2)}<g class="leg o" style="transform-origin:1.1px 71.2px">${pelt('#fffdfa','M-6.6 72.5C-6.1 89.5-6.1 102.5-5.7 115.6-5.7 120.8-3.7 122.1-.9 122.1L12.6 122.1C13 115.6 10.6 111.7 6.8 111 6.8 98.6 8.7 85.5 9.7 72.5z',3.4)}${pelt('#6e422c','M-33.5 75.1C-20 60.7 3 56.8 7.8 68.5 7.8 75.1 4.9 81.6 2 86.8L-1.3 82.9-4.2 89.5-7.6 84.2-10.9 86.8C-20 88.1-30.6 85.5-33.5 75.1z',2.2)}${strand('#c0916b','M-6.6 87.5L-7.6 92.1M-1.3 86.8L-2.3 91.4',2.2)}${strand('#cdbfb3','M4.4 115.6L4.4 120.8M9.7 115.6L9.7 120.8',1.7)}</g><g transform="translate(-2 1.700) scale(1.064)">${pup()}</g></g></svg>`;
// On her back for a belly rub, all four feet in the air
const bellyUp=()=>`<g class="up"><g class="tail">${pelt('#6e422c','M-78 104.7C-87 116.6-93 129.6-92 142.5L-87 140.4-87 147.9-80 144.7-77 152.2-70 146.8-63 152.2-60 144.7-53 147.9-53 140.4-48 142.5C-47 129.6-53 116.6-62 104.7-67 100.4-73 100.4-78 104.7z',3.6)}${strand('#4f2d1e','M-85 129.6C-83 117.7-79 109-75 104.7-72 102-68 102-65 104.7-61 109-57 117.7-55 129.6',2.6)}${strand('#c0916b','M-77.5 139.3L-77.5 143.6M-70 140.4L-70 145.8M-62.5 139.3L-62.5 143.6',2.1)}</g>${pelt('#6e422c','M-103 19.4C-122 41-126 89.6-106 112.3-90 124.2-50 124.2-34 112.3-14 89.6-18 41-37 19.4z',3.1)}${pelt('#fffdfa','M-101 17.2C-110 46.4-112 82-99 103.6-85 115.5-55 115.5-41 103.6-28 82-30 46.4-39 17.2z',4.2)}${pelt('#6e422c','M-93 97.2C-105 89.6-120 92.8-124 106.9-126 115.5-119 122-111 120.9-101 119.8-93 111.2-93 97.2z',3.1)}${pelt('#fffdfa','M-114 109C-122 106.9-132 112.3-133 122-133 129.6-126 132.8-120 130.6-113 127.4-109 117.7-114 109z',3.1)}${strand('#cdbfb3','M-128 124.2L-130 127.9M-123 126.3L-124 130.6',1.6)}${pelt('#6e422c','M-47 97.2C-35 89.6-20 92.8-16 106.9-14 115.5-21 122-29 120.9-39 119.8-47 111.2-47 97.2z',3.1)}${pelt('#fffdfa','M-26 109C-18 106.9-8 112.3-7 122-7 129.6-14 132.8-20 130.6-27 127.4-31 117.7-26 109z',3.1)}${strand('#cdbfb3','M-12 124.2L-10 127.9M-17 126.3L-16 130.6',1.6)}${strand('#e9dfd6','M-77 89.6C-75 93.9-72.5 96.1-70 97.2-67.5 96.1-65 93.9-63 89.6M-74 77.7C-72.5 80.4-71.5 81.5-70 82-68.5 81.5-67.5 80.4-66 77.7',2.1)}${pelt('#fffdfa','M-97 19.4L-43 19.4-43 38.8C-50 48.6-90 48.6-97 38.8z',3.1)}${pelt('#6e422c','M-114 32.4C-122 43.2-120 58.3-109 63.7L-102 51.8-101 36.7z',3.1)}<path fill="#fffdfa" stroke="#cdbfb3" stroke-width="2.1" stroke-linejoin="round" d="M-110 47.5C-112 59.4-103 68-91 69.1-81 70.2-77 63.7-79 57.2-81 51.8-88 51.8-95 48.6-101 45.3-108 42.1-110 47.5z"/>${strand('#cdbfb3','M-85 58.3L-80.5 57.2M-85.5 63.1L-80.5 63.7',1.6)}${pelt('#6e422c','M-26 32.4C-18 43.2-20 58.3-31 63.7L-38 51.8-39 36.7z',3.1)}<path fill="#fffdfa" stroke="#cdbfb3" stroke-width="2.1" stroke-linejoin="round" d="M-30 47.5C-28 59.4-37 68-49 69.1-59 70.2-63 63.7-61 57.2-59 51.8-52 51.8-45 48.6-39 45.3-32 42.1-30 47.5z"/>${strand('#cdbfb3','M-55 58.3L-59.5 57.2M-54.5 63.1L-59.5 63.7',1.6)}<g transform="translate(-71 -1.700) scale(1.025)">${headOn()}</g></g>`;
async function escape(){const road=$('road')||$('bus'),from=$('pet')?.querySelector('.side-on').getBoundingClientRect();if(!from||loose)return;pose();hey('Zoomies!');if(calm())return;loose=true;road.classList.add('empty');
  const el=document.createElement('div'),W=Math.min(260,innerWidth*.46),H=W*215/270,floor=innerHeight-H-6;el.id='run';el.style.width=W+'px';el.innerHTML=runner();document.body.append(el);
  const at=(x,y,k=1)=>({transform:`translate(${x}px,${y}px) scale(${k})`}),go=(f,ms,easing='linear')=>el.animate(f,{duration:ms,easing,fill:'forwards'}).finished,small=Math.min(1,from.height*2.1/H);
  try{const x=from.left-W*.3,y=from.bottom-H;await go([at(x,y,small),{...at(x+W*.35,Math.min(y,floor)-90,(1+small)/2),offset:.45},at(x+W*.8,floor)],650,'ease-in-out');
    await go([at(x+W*.8,floor),at(innerWidth+30,floor)],Math.max(500,(innerWidth-x)*1.1));
    const back=$('pet')?.querySelector('.side-on').getBoundingClientRect(),seen=back&&back.bottom>0&&back.top<innerHeight;
    if(seen){const u=Math.max(-W*.4,back.left-W);await go([at(-W-30,floor),at(u,floor)],Math.max(350,(u+W)*1.1));await go([at(u,floor),{...at(back.left-W*.55,back.top-H-10,(1+small)/2),offset:.6},at(back.left-W*.3,back.bottom-H,small)],650,'ease-in-out')}
    else await go([at(-W-30,floor),at(innerWidth+30,floor)],Math.max(900,innerWidth*1.1))}catch{}
  el.remove();loose=false;($('road')||$('bus'))?.classList.remove('empty');if($('pet'))hey('Again?')}
const sleepy=['Zzz.','Mmph.','Five more minutes.','Not now.'];let stirred=0;
const pat=()=>{if(loose)return;const t=Date.now();taps=t-tapped<1200?taps+1:1;tapped=t;if(taps==5){taps=0;return escape()}if($('road')?.dataset.wear.endsWith('asleep')&&$('road').contains($('pet'))){pose('away');return hey(sleepy[stirred++%sleepy.length])}const c=$('pet').classList;pose(c.contains('look')||c.contains('away')?'away':'look');hey()};
main.addEventListener('click',e=>{if(e.target.closest('.pet'))pat();else if(e.target.closest('[data-sky]'))flick();else if(e.target.closest('[data-club]'))fanShow();});
$('fc').addEventListener('click',e=>{if(e.target.closest('#fc-save'))fanSave()}); // the sun or the moon on the front page turns Night pressing on and off
// Typed anywhere on a page, "woof" sends her running: out of the car window when the car is in sight, otherwise along the foot of the screen.
let typed='';
async function dash(){if(loose||calm())return;const p=$('pet')?.querySelector('.side-on')?.getBoundingClientRect();if(p&&p.bottom>0&&p.top<innerHeight)return escape();loose=true;bark();
  const el=document.createElement('div'),W=Math.min(260,innerWidth*.46),H=W*215/270,floor=innerHeight-H-6;el.id='run';el.style.width=W+'px';el.innerHTML=runner();document.body.append(el);
  try{await el.animate([{transform:`translate(${-W-30}px,${floor}px)`},{transform:`translate(${innerWidth+30}px,${floor}px)`}],{duration:Math.max(900,innerWidth*1.1),fill:'forwards'}).finished}catch{}el.remove();loose=false}
// "sit", "paw" and "roll over" bring her to the middle of the foot of the screen, where she does it and trots off again.
async function trick(k){if(loose||calm())return;loose=true;const el=document.createElement('div'),W=Math.min(260,innerWidth*.46),H=W*215/270,floor=innerHeight-H-6,mid=(innerWidth-W)/2;el.id='run';el.style.width=W+'px';el.innerHTML=runner();if(k=='roll')el.firstChild.insertAdjacentHTML('beforeend',bellyUp());document.body.append(el);
  const go=(a,b)=>el.animate([{transform:`translate(${a}px,${floor}px)`},{transform:`translate(${b}px,${floor}px)`}],{duration:Math.max(450,Math.abs(b-a)*1.1),fill:'forwards'}).finished,wait=ms=>new Promise(z=>setTimeout(z,ms));
  try{await go(-W-30,mid);el.classList.add('still',k);await wait(k=='roll'?2150:1700);el.classList.remove('still',k);await go(mid,innerWidth+30)}catch{}el.remove();loose=false}
addEventListener('keydown',e=>{if(e.key.length!=1||e.altKey||e.metaKey||e.ctrlKey||e.target.closest?.('input,textarea,select,[contenteditable]')||document.querySelector('dialog[open]')){typed='';return}if(e.key==' '&&typed.endsWith('roll'))e.preventDefault();typed=(typed+e.key.toLowerCase()).slice(-9);
  const k=['woof','sit','paw','roll over'].find(w=>typed.endsWith(w));if(!k)return;typed='';k=='woof'?dash():trick(k.slice(0,4).trim())});
main.addEventListener('keydown',e=>{if(e.target.id=='pet'&&(e.key=='Enter'||e.key==' ')){e.preventDefault();if(!e.repeat)pat()}});
const sky=()=>{const f=$('road');if(f&&!loose&&(f.dataset.phase!=phase()||f.dataset.wear!=garb())&&!f.contains(document.activeElement)){f.outerHTML=drive();eye.observe($('road'))}};
const tick=()=>{lights();sky();if($('road')&&!document.hidden)weatherGo();const t=main.querySelector('[data-pressed]');if(t)t.textContent=pressed(+t.dataset.pressed)};lights();system.addEventListener?.('change',lights);setInterval(tick,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
$('a-files').onchange=()=>{const n=$('a-files').files.length;$('a-n').textContent=n?n+(n>1?' photos':' photo'):'None chosen yet';$('a-al').hidden=n>1};
$('v-belt').addEventListener('click',e=>{const k=[...$('v-belt').children].indexOf(e.target.closest('span')?.parentNode);if(k>=0&&k!=at&&!risen)turn(k-at)});$('v-prev').onclick=()=>turn(-1);$('v-next').onclick=()=>turn(1);
$('v-cov').onclick=async()=>{const{id,...x}=here();$('v-cov').disabled=true;try{await db.doc('records/'+id).set({...x,cover:strip[at].asset});$('v-cov').hidden=true}catch{$('v-cap').textContent='That didn’t save. Try again.'}$('v-cov').disabled=false};
$('v-ed').onclick=()=>{const p=strip[at];$('p-cap').value=p.cap||'';$('p-alt').value=p.alt||'';$('p-date').value=p.date||'';$('p-err').textContent='';$('pc').showModal()};
$('p-form').onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;$('p-save').disabled=true;const i=at,{id,body,...x}=strip[i],q=described({...x,cap:$('p-cap').value.trim(),date:$('p-date').value},$('p-alt').value);
  try{await db.doc('photos/'+id).set(q);strip[i]={...q,id};$('pc').close();caption()}catch(y){$('p-err').textContent=why(y)}
  busy=false;$('p-save').disabled=false};
$('v-del').onclick=()=>{const p=strip[at];ask('Delete this photo?',async()=>{await db.doc('photos/'+p.id).delete();$('view').close();await drop(p)})};
$('view').addEventListener('close',()=>{if(history.state?.photo)history.back();const y=scrollY;render();scrollTo(0,y);const b=main.querySelector('.reel');if(b){const{per,i}=rowAt(b);if(at<i||at>=i+per)b.scrollTo({left:restOf(b,at),behavior:'instant'})}}); // show changes made while a photo was open, and bring a record's row to the photo that was looked at last
$('view').addEventListener('keydown',e=>{const n={ArrowLeft:-1,ArrowRight:1}[e.key];if(n){e.preventDefault();turn(n)}});
for(const i of['write','ts','add','ask','tl','mw','cr','gn','bio','pc','im','fm','rp','dw'])$(i).addEventListener('cancel',e=>{if(busy)e.preventDefault()});
$('k-form').onsubmit=async e=>{e.preventDefault();if(busy)return;busy=true;try{await asking();$('ask').close()}catch(x){$('k-err').textContent='That didn’t delete. Try again.'}busy=false};
$('w-form').onsubmit=async e=>{
  e.preventDefault();if(busy)return;const{kind,id,was}=editing;
  const priv=kind=='diary'&&!!$('w-priv').value;
  if(priv&&!uid){$('w-err').textContent='Private B-Sides can’t be saved just now. Reload and try again.';return}
  const p={title:$('w-title').value.trim(),date:$('w-date').value,body:$('w-body').value.trim(),at:was?.at||Date.now()};
  if(kind=='record'){p.album=editing.album;p.track=$('w-track').value;if(p.album=='somewhere-else'){const name=$('w-place').value.trim(),q=editing.place;if(!name!=!q){$('w-err').textContent=q?'Give the place on the map a name.':'Choose the city from the list, or tap the map to place it.';return}if(q)p.place={name,lat:q.lat,lng:q.lng}}if(was?.cover)p.cover=was.cover}
  else if(editing.pics.length)p.photos=editing.pics.map(x=>described({...x,cap:x.cap.trim()},x.alt));
  if(kind=='diary'){const l=was?localOf(was):clockNow();if(l)p.local=l;const en=$('w-en').value.trim();if(en&&han(p.body)){p.en=en;if(!was||was.own)p.own=true}}
  if(kind!='diary')for(const k of extra){const v=$('w-'+k).value.trim();if(v&&!(k=='loc'&&p.place))p[k]=v}
  if(kind=='blog'){addGenre();const g=[...genres(),...editing.made].map(x=>x.id).filter(x=>editing.genres.has(x));if(g.length)p.genres=g}
  if((!p.body&&!p.photos&&kind!='record')||(kind!='diary'&&!p.title)||!p.date){const it=words[kind][0];$('w-err').textContent=!p.date?'Pick a date first.':kind!='diary'&&!p.title?`Every ${it} needs a ${kind=='record'?'name':'title'}.`:'It’s silent. Write something or add a photo.';return}
  if(kind=='blog'&&was?.cn)p.cn=was.cn;busy=true;$('w-save').disabled=true;
  try{const made=kind=='blog'?editing.made.filter(g=>editing.genres.has(g.id)&&!genres().some(x=>x.id==g.id)):[];if(made.length)await db.doc('tracklists/genres').set({list:[...genres(),...made]});
    const key={id:id||'k'+Date.now().toString(36),priv};await ref(kind,key).set(p);if(was&&kind=='record'&&was.album!=p.album)for(const{id,body,...q}of got.photos.filter(q=>q.rec==key.id))await db.doc('photos/'+id).set({...q,album:p.album});if(was&&kind=='diary'&&!!was.priv!=priv)await ref(kind,was).delete();const kept=new Set(editing.pics.map(x=>x.asset)),gone=kind=='record'?[]:pics(was).filter(x=>!kept.has(x.asset));editing.fresh=[];$('write').close();gone.forEach(drop);$('w-form').reset();go({blog:'post-',record:'rec-',diary:'day-'}[kind]+key.id)}
  catch(x){$('w-err').textContent=why(x)}
  busy=false;$('w-save').disabled=false};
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
async function shrink(f){ // re-encoding also drops EXIF location
  const im=await createImageBitmap(f),k=Math.min(1,2200/Math.max(im.width,im.height)),c=document.createElement('canvas'),w0=im.width,h0=im.height;
  c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);im.close();
  const jpg=(cv,q)=>new Promise(r=>cv.toBlob(r,'image/jpeg',q)),blob=await jpg(c,.86);if(!blob)throw 0;
  const z=Math.min(1,900/Math.max(c.width,c.height)),t=document.createElement('canvas');t.width=Math.round(c.width*z);t.height=Math.round(c.height*z);const y=t.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(c,0,0,t.width,t.height);
  return{blob,mini:z<1?await jpg(t,.8):null,w:c.width,h:c.height,w0,h0}}
async function send(s,wall){const u={asset:(await assets.upload(s.blob)).id};if(s.mini)try{u.sm=(await assets.upload(s.mini)).id;if(wall)u.xs=(await assets.upload(await tiny(s.mini))).id}catch{}return u}
// For the small frames on the music wall, which are about 40 pixels wide on a phone.
async function tiny(b){const im=await createImageBitmap(b),k=Math.min(1,240/Math.min(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,c.width,c.height);im.close();return new Promise((r,no)=>c.toBlob(q=>q?r(q):no(),'image/jpeg',.82))}
$('a-form').onsubmit=async e=>{
  e.preventDefault();if(busy)return;const x=here(),fs=[...$('a-files').files],date=$('a-date').value,cap=$('a-cap').value.trim(),alt=fs.length>1?'':$('a-alt').value;
  if(!assets){$('a-err').textContent='Uploads aren’t available just now. Reload and try again.';return}
  if(!fs.length){$('a-err').textContent='Choose at least one photo.';return}
  busy=true;$('a-save').disabled=true;const bad=[];let n=0;
  for(const f of fs){$('a-save').textContent=`Uploading ${++n} of ${fs.length}`;
    let s;try{s=await shrink(f)}catch{bad.push(f.name+' (this browser can’t open it, so save it as a JPG first)');continue}
    let u;try{u=await send(s);await db.collection('photos').add(described({album:x.album,rec:x.id,...u,w:s.w,h:s.h,cap,date,at:Date.now()},alt))}catch(x){bad.push(f.name+' (upload failed)');if(u)await drop(u)}}
  busy=false;$('a-save').disabled=false;$('a-save').textContent='Upload';
  if(bad.length){$('a-files').value='';$('a-n').textContent='None chosen yet';$('a-err').textContent='Not uploaded: '+bad.join(', ')}else $('add').close()};

/* keep an unfinished draft when the page updates */
const hot=window.claude?.hot;
hot?.snapshot?.(()=>$('write').open?{kind:editing.kind,id:editing.id,v:{title:$('w-title').value,date:$('w-date').value,body:$('w-body').value,en:$('w-en').value,priv:$('w-priv').value,track:$('w-track').value,pics:editing.pics,fresh:editing.fresh,place:editing.place,genres:[...editing.genres],made:editing.made,placeName:$('w-place').value,...Object.fromEntries(extra.map(k=>[k,$('w-'+k).value]))},al:editing.album}:$('tl').open?{kind:'tl',al:tl.al,v:{rows:tl.rows,about:$('t-about').value,en:$('t-en').value}}:$('mw').open?{kind:'mw',v:mw.list,al:mw.kind}:$('gn').open?{kind:'gn',v:gn}:$('cr').open?{kind:'cr',v:{rows:cr,end:$('c-end').value}}:$('bio').open?{kind:'bio',v:$('b-txt').value}:{});
let resume=null;const back=d=>{resume=d?.kind?d:null};
hot?.ready?hot.ready(back):back(hot?.data);

/* a browser plays the opening once. Opened from the Home Screen it plays each time: when the page starts, and when it comes back after a minute or more,
   because a phone keeps the page and only shows it again. Coming back sooner, a reload or a link inside the site doesn't count as opening */
const fromIcon=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches,awayKey='kody-records-left',aMinute=6e4;let awayAt=0;
function justOpened(){
  if(!fromIcon()||location.pathname=='/admin')return false;
  if(performance.getEntriesByType('navigation')[0]?.type=='navigate')return !document.referrer.startsWith(location.origin+'/');
  let t=0;try{t=+localStorage.getItem(awayKey)}catch{}return t>0&&Date.now()-t>=aMinute;
}
const putAway=()=>{if(!fromIcon())return;awayAt=Date.now();try{localStorage.setItem(awayKey,awayAt)}catch{}};
const broughtBack=()=>{const t=awayAt;if(document.hidden||!t)return;awayAt=0;if(Date.now()-t>=aMinute&&location.pathname!='/admin'&&!document.querySelector('dialog[open]')&&!document.activeElement?.matches('input,textarea'))intro(true)};
// A phone can keep this page for days without loading it again, and none of the links here load a page either. So when it is looked at again it asks if there is a newer one, and if so loads that, in the same place, unless something is being written or played.
const newer=async()=>{const js='script[src^="/app.js"]',now=document.querySelector(js)?.getAttribute('src'),idle=()=>!document.hidden&&location.pathname!='/admin'&&!document.querySelector('dialog[open]')&&!document.querySelector('.going,.beneath')&&![...document.querySelectorAll('textarea,input:not([type=checkbox],[type=radio],[type=file],[type=hidden],[type=date])')].some(e=>e.value.trim()&&e.value!=e.defaultValue)&&!(deck&&!deck.paused);if(!now||!web||!idle())return;
  try{const r=await fetch('/',{cache:'no-store'}),at=r.ok&&/<script src="(\/app\.js\?v=[a-f0-9]+)"/.exec(await r.text())?.[1];if(at&&at!=now&&sessionStorage.getItem('kody-records-newer')!=at&&idle()){sessionStorage.setItem('kody-records-newer',at);keep();location.reload()}}catch{}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)newer()});
// On a computer the window often stays in view behind another one, or is simply left open. So it asks as well when it is clicked on again, and now and then while nobody is at it.
let lastHand=performance.now(),askedAt=0;for(const t of['pointermove','pointerdown','keydown','wheel','touchstart','scroll'])addEventListener(t,()=>{lastHand=performance.now()},{passive:true,capture:true});
addEventListener('focus',()=>{if(performance.now()-askedAt>15000){askedAt=performance.now();newer()}});setInterval(()=>{if(performance.now()-lastHand>60000)newer()},300000);
document.addEventListener('visibilitychange',()=>document.hidden?putAway():broughtBack());addEventListener('pagehide',putAway);addEventListener('pageshow',broughtBack);
// The end of the opening: on the front page the bare record shrinks into its place behind the portrait while the page comes up around it. Anywhere else, or when it is skipped with the sleeve still there, it only fades.
function introOut(el,played){
  const art=el.querySelector('.i-art'),d=main.querySelector('.signed .disc')?.getBoundingClientRect(),H=innerHeight,fade=(e,duration,delay=0)=>e.animate([{opacity:getComputedStyle(e).opacity},{opacity:0}],{duration,delay,easing:'ease-in-out',fill:'both'});
  if(!(played>1700)||!d?.width||d.top<0||d.bottom>H||document.querySelector('dialog[open]'))return[fade(el,300)];
  const r=art.getBoundingClientRect(),u=r.width*1.055/440,ox=r.width*.0205+200*u,k=d.width/2/(196*u);art.style.transformOrigin=`${ox}px ${ox}px`;
  return[art.animate([{transform:'none'},{transform:`translate(${d.left+d.width/2-r.left-ox}px,${d.top+d.height/2-r.top-ox}px) scale(${k})`}],{duration:620,easing:'cubic-bezier(.45,0,.2,1)',fill:'both'}),fade(el.querySelector('.i-cover'),1),fade(el.querySelector('.needle'),160),fade(el.querySelector('strong'),220),fade(el.querySelector('small'),160),fade(el,340,400)];
}
function intro(again){
  const el=$('intro'),key='kody-records-intro';let seen=false;try{seen=!!localStorage.getItem(key);localStorage.setItem(key,'1')}catch{}
  const go=!calm()&&el.hidden&&(again||justOpened()||!seen&&where()=='home'&&!window.claude?.hot?.data);
  if(!go){root.classList.remove('opening');return topAgain()}
  if(again&&root.classList.contains('from-icon'))root.classList.replace('from-icon','icon-on'); // no still picture comes before it then
  el.classList.remove('on','off');aimIntro();el.classList.add('play');el.hidden=false;root.classList.remove('opening');topAgain();let t=0,over=false,began=Infinity;
  const end=()=>{if(over)return;over=true;clearTimeout(t);removeEventListener('keydown',end,true);el.classList.add('off');const a=introOut(el,performance.now()-began);Promise.allSettled(a.map(x=>x.finished)).then(()=>{el.hidden=true;topAgain();el.classList.remove('on','off','play');a.forEach(x=>x.cancel());if($('sig')&&!wrote&&!writing){pen.unobserve($('sig'));pen.observe($('sig'))}})};
  el.onclick=end;addEventListener('keydown',end,true);
  const me=$('i-me'),pic=new Image();if(!me.hasAttribute('href'))me.setAttribute('href',face);pic.src=face;
  Promise.race([Promise.all([document.fonts?.load?.('800 40px "Allo"'),pic.decode()]).catch(()=>{}),new Promise(r=>setTimeout(r,700))]).then(()=>{if(!over){began=performance.now();el.classList.add('on');t=setTimeout(end,3100)}});
}
render();intro();
(async()=>{
  const use=n=>window.claude?.use?window.claude.use(n).catch(()=>null):null;
  const slow=setTimeout(()=>{if(state=='wait'){state='slow';render()}},10000);
  // site.js keeps asking until the store answers. This says so in the meantime, see #stuck.
  if(window.claude?.desk){const skip=()=>{if(state!='ok'){clearTimeout(slow);state='slow';render()}};window.claude.onstuck=skip;if(window.claude.stuck)skip()}
  const[d,u]=await Promise.all([use('db'),use('user')]);
  if(!d){clearTimeout(slow);state='off';render();return}
  db=d;mail=await use('mail');edit=!!(await u?.canEdit?.());uid=await u?.id?.()??null;if(edit){assets=await use('assets');songs=await use('songs');catalogue=await use('albums');/* the deployed site has /admin instead */if(window.claude.desk)$('hop').insertAdjacentHTML('afterend','<div class="ed" role="region" aria-label="Editing"><div class="wrap"><strong>Editing</strong><a href="#studio">Studio</a>'+(/[?&]app\b/.test(location.search)?'':'<button class="btn" data-desk="done">Done</button>')+'</div></div>');else $('menu-l').insertAdjacentHTML('beforeend','<li><a href="#studio" style="--h:#a8d5ec">Studio<span>Only you</span></a></li>')}
  const need=new Set(['lists','records','posts','photos','pub','tour',...(mail?['letters','bootlegs','replies']:[]),...(mail&&edit?['inbox','demos','queue']:[]),...(edit&&uid?['priv']:[])]);
  const sub=(k,q)=>q.onSnapshot(s=>{const rest=()=>JSON.stringify(got.lists.filter(l=>l.id!='treats')),was=k=='lists'&&state=='ok'&&rest();got[k]=s.docs.map(x=>({...x.data(),id:x.id,...(k=='priv'?{priv:true}:{})})).map(p=>k=='pub'&&p.en?{...p,body:p.en,zh:p.body}:p).map(p=>({...p,body:String(p.body??''),date:String(p.date??'')})).sort(byDate);
    if(k=='lists')for(const a of albums){const x=got.lists.find(l=>l.id==a.id);Object.assign(a,a.first,x&&Array.isArray(x.tracks)?{tracks:x.tracks.map(t=>({id:String(t.id),name:String(t.name)})),about:x.about||'',en:x.en||''}:{})}
    if(!s.metadata.fromCache){need.delete(k);if(!need.size){clearTimeout(slow);state='ok'}}
    if(was&&was==rest()){tellTill();return} // only the number of treats is different, as when the page was drawn from the last visit: the number is put right and the page stays as it is
    if(!$('al').open&&(!$('view').open||k=='photos')){render()}
    if(resume&&!need.size){const r=resume;resume=null;if(edit)r.kind=='tl'?openTracks(r.al,false,r.v):r.kind=='mw'?openWall(r.v,r.al):r.kind=='cr'?openCredits(r.v):r.kind=='gn'?openGenres(r.v):r.kind=='bio'?($('b-txt').value=r.v,$('bio').showModal()):openWrite(r.kind,r.id,r.v,r.al)}},()=>{clearTimeout(slow);state='slow';render()});
  sub('lists',db.collection('tracklists'));sub('records',db.collection('records'));sub('posts',db.collection('posts'));sub('photos',db.collection('photos'));sub('pub',db.collection('diary'));sub('tour',db.collection('tour'));if(mail)for(const k of['letters','bootlegs','replies'])sub(k,db.collection(k));if(mail&&edit)for(const k of['inbox','demos','queue'])sub(k,db.collection(k));if(edit&&uid)sub('priv',db.collection('data/users/'+uid));
  render();
})();
}
