{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const phone = matchMedia('(max-width:760px)'), fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const store = { get: k => { try { return sessionStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { sessionStorage.setItem(k, v) } catch {} } };

/* ---------- the password ---------- */
const gate = $('#gate'), mac = $('#mac'), pass = $('#pass'), hint = $('#hint'), lock = $('#lock');
const WORDS = ['hired', 'weregonnaworktogether', 'wearegonnaworktogether', 'letsworktogether'];
const clean = s => s.toLowerCase().replace(/[^a-z]/g, '');
const NOPE = ['Close. It’s “hired”. We both know it’s “hired”.', 'Still “hired”. I believe in you.', 'I admire the commitment. H, I, R, E, D.'];
let wrong = 0, typed = false;
const TYPED = 'You typed “hired” to get in here, so I feel like we’re halfway there.', SKIPPED = 'You skipped the password. Fair enough, we’ve only just met.';
let greeting = TYPED;

const enter = (fast) => {
  gate.style.setProperty('--gap', '0px');
  root.classList.add('in-now');
  store.set('in', '1');
  mac.inert = false;
  if (!typed && !fast) store.set('skipped', '1');
  if (store.get('skipped')) greeting = SKIPPED;
  if (fast) gate.hidden = true; else setTimeout(() => { gate.hidden = true }, calm ? 60 : 2000);
};
const reach = v => { // every right letter brings the two hands closer
  const best = Math.max(...WORDS.map(w => { let i = 0; while (i < v.length && v[i] === w[i]) i++; return i === v.length ? i / w.length : 0 }));
  gate.style.setProperty('--gap', `calc(${phone.matches ? 12 : 9}vw * ${1 - best * .93})`);
};
pass.addEventListener('input', () => { const v = clean(pass.value); reach(v); if (WORDS.includes(v)) { pass.blur(); typed = true; setTimeout(enter, calm ? 0 : 200) } });
lock.addEventListener('submit', e => {
  e.preventDefault();
  const v = clean(pass.value);
  if (WORDS.includes(v)) return;
  hint.textContent = v === 'fired' ? 'Bold start. One letter off.' : v ? NOPE[wrong++ % NOPE.length] : 'It’s “hired”. Go on, it feels nice to type.';
  lock.classList.remove('no'); void lock.offsetWidth; lock.classList.add('no');
  pass.select();
});
$('#skip').addEventListener('click', () => enter());
function relock() {
  $$('.win.open').forEach(w => shut(w)); hush();
  store.set('skipped', ''); typed = false; greeting = TYPED;
  gate.hidden = false; pass.value = ''; mac.inert = true; void gate.offsetWidth;
  root.classList.remove('in-now'); reach(''); if (fine) pass.focus();
}
if (fine && !calm) gate.addEventListener('pointermove', e => {
  gate.style.setProperty('--mx', (e.clientX / innerWidth - .5) * -18 + 'px');
  gate.style.setProperty('--my', (e.clientY / innerHeight - .5) * -12 + 'px');
});

/* ---------- dock ---------- */
const APPS = [['about', 'About me'], ['video', 'FaceTime'], ['work', 'WhatsApp'], ['ai', 'Claude'], ['show', 'Netflix'], ['process', 'Notion'], ['contact', 'Gmail'], ['cv', 'CV']];
const SAYS = { video: 'FaceTime: meet me', work: 'WhatsApp: my ad ideas', ai: 'Claude: why not just AI?', show: 'Netflix: ads that ran', process: 'Notion: how I work', contact: 'Gmail: contact me', cv: 'Bilal’s CV.pdf' };
const dock = $('#dock'), label = ([id, n]) => phone.matches ? n : SAYS[id] || n;
dock.innerHTML = APPS.map(a => `${a[0] === 'cv' ? '<hr>' : ''}<button data-open="${a[0]}" aria-label="${SAYS[a[0]] || a[1]}"><span class="ico" style="background:${ICONS[a[0]].bg}">${ICONS[a[0]].svg}</span><em>${label(a)}</em></button>`).join('');
phone.addEventListener('change', () => $$('em', dock).forEach((e, i) => { e.textContent = label(APPS[i]) }));
if (fine && !calm) {
  const bs = $$('button', dock);
  dock.addEventListener('pointermove', e => { if (phone.matches) return; bs.forEach(b => {
    const r = b.getBoundingClientRect(), d = Math.abs(e.clientX - (r.left + r.width / 2)), s = 1 + .38 * Math.max(0, 1 - d / 130);
    b.style.transform = `scale(${s})`; b.style.margin = `0 ${(s - 1) * 26}px`;
  }) });
  dock.addEventListener('pointerleave', () => bs.forEach(b => { b.style.transform = b.style.margin = '' }));
}

/* ---------- menu bar: every item does something ---------- */
const topWin = () => $$('.win.open').sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
const go = id => () => open(id, $(`#dock [data-open="${id}"]`));
const MENUS = [
  ['apple', [['About This Bilal', go('about')], 0, ['Lock Screen', () => relock()]]],
  ['Finder', [['About This Bilal', go('about')], ['Play My Message', () => $('#voice').click()], 0, ['Close Everything', () => $$('.win.open').forEach(w => shut(w))]]],
  ['File', [['Open CV', go('cv')], ['New Email to Bilal', () => { copy(SETTINGS.mail); location.href = mailto(SETTINGS.subject) }], 0, ['Close Window', () => topWin() && shut(topWin())]]],
  ['Edit', [['Copy My Email Address', () => copy(SETTINGS.mail)]]],
  ['View', [['Make Window Bigger', () => topWin()?.classList.toggle('max')], ['Show Desktop', () => $$('.win.open').forEach(w => shut(w))]]],
  ['Go', APPS.map(a => [a[1], go(a[0])])],
  ['Window', [['Minimise', () => topWin() && shut(topWin())], ['Zoom', () => topWin()?.classList.toggle('max')]]],
  ['Help', [['How I Work, in One Minute', () => { note('process'); go('process')() }], ['Contact Bilal', go('contact')]]]
];
const menus = $('#menus');
menus.innerHTML = MENUS.map(([n], i) => `<div class="menu"><button aria-haspopup="true" aria-expanded="false" data-menu="${i}"${i ? '' : ' aria-label="Apple menu"'}>${i ? n : ICONS.apple.svg}</button></div>`).join('');
function closeMenu() { $('.drop')?.remove(); $$('[aria-expanded=true]', menus).forEach(b => b.setAttribute('aria-expanded', false)) }
function openMenu(b) {
  closeMenu(); b.setAttribute('aria-expanded', true);
  const d = document.createElement('div'); d.className = 'drop';
  MENUS[b.dataset.menu][1].forEach(m => { if (!m) return d.append(document.createElement('hr')); const x = document.createElement('button'); x.textContent = m[0]; x.addEventListener('click', e => { e.stopPropagation(); closeMenu(); m[1]() }); d.append(x) });
  b.parentNode.append(d);
}
menus.addEventListener('click', e => { const b = e.target.closest('[data-menu]'); if (b) b.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu(b) });
menus.addEventListener('pointerover', e => { const b = e.target.closest('[data-menu]'); if (b && $('.drop') && b.getAttribute('aria-expanded') !== 'true') openMenu(b) });
document.addEventListener('pointerdown', e => { if (!e.target.closest('#menus')) closeMenu() });
const named = id => { $('[data-menu="1"]').textContent = (APPS.find(a => a[0] === id) || [0, 'Finder'])[1] };

/* ---------- contact helpers ---------- */
const mailto = (subject, body = '') => `mailto:${SETTINGS.mail}?subject=${encodeURIComponent(subject)}${body ? '&body=' + encodeURIComponent(body) : ''}`;
async function copy(text, b) {
  let ok = true; try { await navigator.clipboard.writeText(text) } catch { ok = false }
  if (b) { const was = b.dataset.was ||= b.textContent; b.textContent = ok ? 'Copied' : 'Select it instead'; setTimeout(() => { b.textContent = was }, 1800) }
}
const WA = `https://wa.me/${SETTINGS.whatsapp}?text=${encodeURIComponent(SETTINGS.subject)}`;
$$('.out').forEach(a => { a.href = SETTINGS.linkedin });
$$('a[data-wa]').forEach(a => { a.href = WA; a.target = '_blank'; a.rel = 'noopener' });
$$('a[data-mail]').forEach(a => { a.href = mailto(SETTINGS.subject) });
let toastT; const toast = s => { const t = $('#toast'); t.textContent = s; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true }, 6000) };
document.addEventListener('click', async e => { // some computers have no email app, so the address is copied as well
  if (!e.target.closest('a[data-mail]')) return;
  let ok = true; try { await navigator.clipboard.writeText(SETTINGS.mail) } catch { ok = false }
  toast(ok ? `No email app? I’ve copied my address for you: ${SETTINGS.mail}` : `No email app? Write to ${SETTINGS.mail}`);
});

/* ---------- windows ---------- */
let z = 10, last = {}, n = 0;
$$('.win').forEach(w => {
  const b = document.createElement('div'); b.className = 'body'; b.append(...w.childNodes);
  const t = document.createElement('div'); t.className = 'top';
  t.innerHTML = `<div class="lights"><button aria-label="Close"><i><svg viewBox="0 0 12 12"><path d="M3 3l6 6M9 3 3 9"/></svg></i></button><button aria-label="Minimise"><i><svg viewBox="0 0 12 12"><path d="M2 6h8"/></svg></i></button><button aria-label="Make bigger"><i><svg viewBox="0 0 12 12"><path d="M2 6h8M6 2v8"/></svg></i></button></div><button class="donebtn">Done</button><b>${w.dataset.title}</b>`;
  w.append(t, b); w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', w.dataset.title); w.tabIndex = -1;
  const [c, m, x] = $$('.lights button', t); [c, m, $('.donebtn', t)].forEach(b => b.addEventListener('click', () => shut(w)));
  x.addEventListener('click', () => w.classList.toggle('max'));
  w.addEventListener('pointerdown', () => front(w));
  drag(t, w); if (w.classList.contains('float')) $$('.chats h2,.th,.cs,.nw', w).forEach(h => drag(h, w));
});
const idOf = w => w.id.slice(2);
const dot = (id, on) => $$(`#dock [data-open="${id}"]`).forEach(b => b.classList.toggle('on', on));
function front(w) { w.style.zIndex = ++z > 28 ? (z = 11, $$('.win').forEach(o => o.style.zIndex = 10), 11) : z; $$('.win').forEach(o => o.classList.toggle('back', o !== w)); named(idOf(w)) }
function hash(id) { try { history.replaceState(null, '', id ? '#' + id : location.pathname + location.search) } catch {} }
function from(w, opener) { // zoom out of the icon that opened it
  const i = opener && opener.getBoundingClientRect(), r = w.getBoundingClientRect();
  w.style.transformOrigin = i && i.width ? `${i.left + i.width / 2 - r.left}px ${i.top + i.height / 2 - r.top}px` : '50% 50%';
}
function open(id, opener) {
  const w = $('#w-' + id); if (!w) return;
  $$(`.todo [data-open="${id}"]`).forEach(b => b.classList.add('done'));
  if (!w.classList.contains('open')) {
    last[id] = opener; w.classList.add('open'); dot(id, true);
    if (!phone.matches) {
      const r = w.getBoundingClientRect(), k = (n++ % 4) * 26 - 26; // each new window sits a little lower
      w.style.left = Math.max(16, Math.min(innerWidth - r.width - 16, (innerWidth - r.width) / 2 + k)) + 'px';
      w.style.top = Math.max(42, Math.min(innerHeight - r.height - 104, (innerHeight - 70 - r.height) / 2 + k / 2)) + 'px';
    }
    from(w, opener);
    if (!calm) w.animate([{ transform: 'scale(.12)', opacity: 0 }, { opacity: 1, offset: .5 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
    if (id === 'work' && !phone.matches && !$('.th')) chat('start');
    if (id === 'contact') mailView('hire');
    if (id === 'video') ring();
  }
  front(w); w.focus({ preventScroll: true }); hash(id === 'process' && page !== 'start' ? 'process/' + page : id);
  w.dispatchEvent(new CustomEvent('opened', { detail: opener }));
}
function shut(w) {
  const id = idOf(w), done = () => { w.classList.remove('open'); dot(id, false) };
  if (!w.classList.contains('open')) return;
  if (id === 'video') { $('#vid').pause(); unring() }
  w.dispatchEvent(new CustomEvent('closed'));
  const up = $$('.win.open').filter(o => o !== w).sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
  if (calm) done(); else { from(w, $(`#dock [data-open="${id}"]`)); w.animate([{ opacity: 1 }, { transform: 'scale(.12)', opacity: 0 }], { duration: 200, easing: 'ease-in' }).onfinish = done }
  if (up) { front(up); up.focus({ preventScroll: true }); hash(idOf(up)) } else { hash(''); named(''); last[id]?.isConnected && last[id].focus({ preventScroll: true }) }
}
function drag(handle, el) {
  handle.addEventListener('pointerdown', e => {
    if (phone.matches || e.button || e.target.closest('button,input,a') || el.classList.contains('max')) return;
    const r = el.offsetLeft, t = el.offsetTop, x = e.clientX, y = e.clientY; handle.setPointerCapture(e.pointerId);
    const mv = m => { el.style.left = Math.max(80 - el.offsetWidth, Math.min(innerWidth - 80, r + m.clientX - x)) + 'px'; el.style.top = Math.max(el.classList.contains('win') ? 34 : 0, Math.min(innerHeight - 110, t + m.clientY - y)) + 'px' };
    const up = () => { handle.removeEventListener('pointermove', mv) };
    handle.addEventListener('pointermove', mv); handle.addEventListener('pointerup', up, { once: true }); handle.addEventListener('pointercancel', up, { once: true });
  });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b) open(b.dataset.open, b) });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || $('#zoom').open) return;
  if ($('.drop')) return closeMenu();
  const w = $$('.win.open').sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
  if (w) shut(w);
});

/* ---------- the voice message: a grainy bubble that moves with the voice ---------- */
const voice = $('#voice'), cap = $('#cap'), sub = $('#sub'), sound = new Audio(); sound.preload = 'metadata'; sound.src = SETTINGS.voice;
const SHADE = `precision highp float;uniform float t,l,s;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float b(vec2 p){return n(p)*.6+n(p*2.1+3.)*.28+n(p*4.3+7.)*.12;}
void main(){
 vec2 p=gl_FragCoord.xy/s*2.-1.;float r=length(p)+1e-4;vec2 d=p/r;
 float R=.56+l*.13+(b(d*1.1+t*.35+9.)-.5)*(.1+l*.3)+(n(d*2.6+t*1.5+4.)-.5)*l*.09;
 vec2 q=p/R;float z=sqrt(max(0.,1.-dot(q,q)));
 float f=b(q*.75+vec2(t*.17,-t*.13)+z*.4+l*.25),g=b(q*.8-vec2(t*.11,t*.15)+f*.9+5.);
 vec3 c=mix(vec3(1.,.45,.33),vec3(.58,.32,.96),smoothstep(.2,.7,f-q.y*.2));
 c=mix(c,vec3(.16,.42,1.),smoothstep(.34,.86,g-q.y*.24));
 c=mix(c,vec3(1.,.8,.45),smoothstep(.45,1.,f*.5+q.y*.5+z*.12));
 c+=pow(max(0.,dot(vec3(q,z),normalize(vec3(-.45,.6,.66)))),9.)*.34;c*=.8+.26*z;
 float k=h(floor(gl_FragCoord.xy/s*300.)+floor(t*14.)*7.3);
 c+=(k-.5)*(.2+.2*(1.-z));
 float e=smoothstep(R+.006,R-.012,r),o=step(k+.004,smoothstep(min(.96,R+.28+l*.1),R,r)*(.2+l*.26))*(1.-e);
 float a=max(e,o*.8);gl_FragColor=vec4(clamp(c,0.,1.)*a,a);}`;
const cv = $('#ring'), gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: false }); let U = null;
if (gl) { // no WebGL: the CSS bubble shows instead
  const pr = gl.createProgram(), add = (k, src) => { const o = gl.createShader(k); gl.shaderSource(o, src); gl.compileShader(o); gl.attachShader(pr, o) };
  add(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'); add(gl.FRAGMENT_SHADER, SHADE); gl.linkProgram(pr);
  if (gl.getProgramParameter(pr, gl.LINK_STATUS)) {
    gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(pr, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    U = k => gl.getUniformLocation(pr, k); U = { t: U('t'), l: U('l'), s: U('s') }; gl.viewport(0, 0, cv.width, cv.height); gl.uniform1f(U.s, cv.width);
  }
}
voice.classList.toggle('flat', !U);
let lev = 0, clockT = 3, was = 0, shown = -1, frame = 0;
const loudness = s => { if (!VOICE_SHAPE) return .4 + .3 * Math.sin(s * 9) * Math.sin(s * 3.1); const k = s * 20, i = Math.floor(k), at = i => parseInt(VOICE_SHAPE[i] || '0', 36) / 35; return at(i) + (at(i + 1) - at(i)) * (k - i) };
const paint = () => { if (U) { gl.uniform1f(U.t, clockT); gl.uniform1f(U.l, lev); gl.drawArrays(gl.TRIANGLES, 0, 3) } else voice.style.setProperty('--l', lev.toFixed(3)) };
function beat(now) {
  requestAnimationFrame(beat);
  const on = voice.classList.contains('on'), dt = Math.min(.05, (now - was) / 1000); was = now;
  if (on) {
    let k = -1; VOICE.forEach((v, i) => { if (sound.currentTime >= v[1]) k = i });
    if (k !== shown && k >= 0) { shown = k; cap.textContent = VOICE[k][0]; if (!calm) cap.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], 260) }
  }
  if (calm || mac.inert || document.hidden || (!on && (++frame % 2 || $('.win.max.open')))) return;
  const to = on ? loudness(sound.currentTime) : .04; lev += (to - lev) * (to > lev ? .38 : .16); clockT += dt * (on ? 1 + lev * 1.6 : 1); paint();
}
function hush(done) {
  sound.pause(); voice.classList.remove('on'); voice.setAttribute('aria-label', 'Play Bilal’s message'); cap.hidden = true; sub.hidden = false; shown = -1;
  if (done === true) { sub.textContent = 'That’s the tour. Everything’s in the dock below.'; sound.currentTime = 0 }
}
sound.addEventListener('ended', () => hush(true));
voice.addEventListener('click', async () => {
  if (voice.classList.contains('on')) return hush();
  try { await sound.play() } catch { sub.textContent = 'The sound didn’t load. Try once more, or open FaceTime below.'; return hush() }
  vid.pause(); voice.classList.add('on'); voice.setAttribute('aria-label', 'Pause Bilal’s message'); sub.hidden = true; cap.hidden = false;
});
paint(); requestAnimationFrame(beat);

/* ---------- FaceTime ---------- */
const ft = $('#ft'), fts = $('#fts'), vid = $('#vid'), fte = $('#fte');
let ac = null, bell = 0;
function chime() { // our own little ringtone, made of soft mallet notes
  const t = ac.currentTime + .03, out = ac.createGain(); out.gain.value = .5; out.connect(ac.destination);
  [[0, 659], [.14, 831], [.28, 988], [.56, 831], [.7, 988], [.84, 1319], [1.12, 988], [1.26, 1109]].forEach(([d, f]) => [[1, .3, .5], [3.93, .07, .1]].forEach(([x, v, len]) => {
    const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = f * x; g.gain.setValueAtTime(0, t + d); g.gain.linearRampToValueAtTime(v, t + d + .006); g.gain.exponentialRampToValueAtTime(.0008, t + d + len); o.connect(g).connect(out); o.start(t + d); o.stop(t + d + len + .02);
  }));
}
function unring() { clearInterval(bell); bell = 0; if (ac) { ac.close().catch(() => {}); ac = null } ft.classList.remove('ringing') }
function ring() {
  unring(); hush(); ft.classList.remove('live'); vid.hidden = fte.hidden = true; fts.textContent = 'wants to FaceTime'; ft.classList.add('ringing');
  try { ac = new AudioContext(); const me = ac; ac.resume().then(() => { if (ac !== me) return; let n = 1; chime(); bell = setInterval(() => { if (n++ < 9) chime(); else clearInterval(bell) }, 2300) }).catch(() => {}) } catch { ac = null }
}
function answer() {
  unring(); hush(); vid.poster ||= SETTINGS.video.replace('.mp4', '.jpg'); if (!vid.src) {
    vid.src = SETTINGS.video; const tr = vid.addTextTrack('captions', 'English', 'en'); CALL.forEach(([a, s], i) => tr.addCue(new VTTCue(a, CALL[i + 1]?.[0] ?? a + 2, s))); tr.mode = 'showing';
  }
  fte.hidden = true; vid.hidden = false; ft.classList.add('live'); vid.play().catch(() => {});
}
$('#accept').addEventListener('click', answer);
$('#again').addEventListener('click', () => { vid.currentTime = 0; answer() });
$('#decline').addEventListener('click', () => { unring(); fts.textContent = 'Ouch.'; setTimeout(() => shut($('#w-video')), 700) });
vid.addEventListener('ended', () => { fte.hidden = false });
vid.addEventListener('play', () => { hush(); fte.hidden = true });

/* ---------- WhatsApp ---------- */
const HELLO = { id: 'start', brand: 'Start here', kind: 'Pinned', doubt: 'Five ads I made, and why', msgs: [
  ['me', 'These are five ads I made on my own for real brands. Nobody asked me to, and none of them has run, so there are no results to claim.'],
  ['me', 'Open any chat. You’ll see the ad first, then the doubt it answers, the evidence behind it, and what I’d still fix.'],
  ['me', 'I wrote the buyer’s side of each chat, based on the research.'],
  ['me', 'If you only open one, <button class="ln" data-chat="tampon">open Tampon Tribe</button>. The idea came from counting complaints.']] };
const seen = new Set(); let current = '', only = 'all';
const pic = id => id === 'start' ? 'assets/img/face.webp' : `assets/img/${id}-t.webp`;
function list() {
  const q = $('#wfind').value.trim().toLowerCase();
  const rows = [HELLO, ...CHATS].filter(c => (only === 'all' || !seen.has(c.id)) && (c.brand + c.kind + c.doubt).toLowerCase().includes(q));
  $('#chatlist').innerHTML = rows.map(c => { const fresh = !seen.has(c.id); return `<button class="chat${fresh ? ' new' : ''}" data-chat="${c.id}" aria-current="${c.id === current}"><img src="${pic(c.id)}" alt=""><b>${c.brand}</b><small>${c.kind}</small><span>${c.id === 'start' ? c.doubt : `“${c.doubt}”`}</span>${fresh ? '<i role="img" aria-label="Unread"></i>' : ''}</button>` }).join('') || '<p class="none">Nothing here. You’ve read them all, or the search is too picky.</p>';
}
function chat(id) {
  const c = id === 'start' ? HELLO : CHATS.find(c => c.id === id), t = $('#thread'); current = id; seen.add(id); list();
  t.innerHTML = `<div class="th"><button class="bk">Back</button><img src="${pic(id)}" alt=""><span><b>${c.brand}</b>${id === 'start' ? 'Bilal Siddiqui' : `${c.kind}. The doubt: “${c.doubt}”`}</span></div><div class="log" tabindex="0" aria-label="Messages">` +
  (id === 'start' ? '' : `<p class="label">Self-initiated concept, not commissioned by ${c.brand}. It hasn’t run. I wrote the buyer’s messages.</p>`) +
  c.msgs.map(([k, s], i) => `<div class="pop" style="animation-delay:${Math.min(i * 90, 700)}ms">` + (k === 'img' ? `<button class="m img" aria-label="Enlarge the ad"><img src="assets/img/${id}.webp" width="1080" height="1350" alt="${s}"></button>` : `<p class="m ${k}">${s}</p>`) + '</div>').join('') +
  `</div><form class="say2"><input aria-label="Message" placeholder="Message" maxlength="400" autocomplete="off"><button aria-label="Send"><svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-3-7z"/></svg></button></form>`;
  $('.wa').classList.add('reading');
}
list();
$('#wfind').addEventListener('input', list);
$('#w-work').addEventListener('click', e => {
  const b = e.target.closest('[data-chat]'), i = e.target.closest('.m.img'), f = e.target.closest('[data-f]');
  if (b) chat(b.dataset.chat);
  if (f) { only = f.dataset.f; $$('[data-f]').forEach(o => o.setAttribute('aria-pressed', o === f)); list() }
  if (e.target.closest('.bk')) $('.wa').classList.remove('reading');
  if (i) { const d = $('#zoom'), s = $('img', i); $('img', d).src = s.src; $('img', d).alt = s.alt; d.showModal() }
});
$('#w-work').addEventListener('submit', e => {
  e.preventDefault(); const inp = $('input', e.target), v = inp.value.trim(), log = $('.log'); if (!v) return;
  const p = document.createElement('p'); p.className = 'm me pop'; p.textContent = v; log.append(p); inp.value = '';
  setTimeout(() => { const r = document.createElement('p'); r.className = 'm them pop'; r.innerHTML = 'This chat is a copy, so I can’t reply in here. '; const a = document.createElement('a'); a.className = 'ln'; a.href = mailto('From your portfolio', v); a.textContent = 'Send that by email?'; r.append(a); log.append(r); log.scrollTop = 1e6 }, calm ? 0 : 500);
  log.scrollTop = 1e6;
});
$('#zoom').addEventListener('click', e => e.currentTarget.close());

/* ---------- Claude ---------- */
const cl = $('#cl'), talk = $('#talk'), asked = new Set(); $('#cspark').innerHTML = ICONS.spark.svg;
const MORE = { wrong: '<button class="ln" data-open="show" data-ep="1">Take the guess</button>', first: '<button class="ln" data-open="process" data-page="gap">See the questions I’d ask, in Notion</button>', none: '<button class="ln" data-open="contact">Open Gmail</button>' };
const words = s => { let i = 0; return p => p.split(' ').map(w => `<span class="pop" style="animation-delay:${(s.n = (s.n || 0) + 1) * 22}ms;animation-duration:.2s">${w}</span>`).join(' ') };
function suggest() {
  $('#recents').innerHTML = ASKS.map(a => `<button data-ask="${a[0]}">${a[1]}</button>`).join('');
  const left = ASKS.filter(a => !asked.has(a[0])).slice(0, cl.classList.contains('home') ? 4 : 2);
  $('#sug').innerHTML = left.map(a => `<button data-ask="${a[0]}">${a[1]}</button>`).join('');
}
function reply(q, a, id) {
  cl.classList.remove('home'); const d = document.createElement('div'), w = words({});
  d.innerHTML = '<p class="q"></p><div class="a">' + a.map(p => `<p>${w(p)}</p>`).join('') + (MORE[id] ? `<p class="pop" style="animation-delay:1.4s">${MORE[id]}</p>` : '') + '</div>';
  $('.q', d).textContent = q; talk.append(d); if (id !== 'none') asked.add(id); suggest();
  $$('#recents button').forEach(b => b.setAttribute('aria-current', b.dataset.ask === id)); d.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
}
cl.addEventListener('click', e => { const b = e.target.closest('[data-ask]'); if (!b) return; const a = ASKS.find(a => a[0] === b.dataset.ask); if (b.closest('#recents')) talk.innerHTML = ''; reply(a[2], a[3], a[0]) });
$('#fresh').addEventListener('click', () => { talk.innerHTML = ''; asked.clear(); cl.classList.add('home'); suggest(); $('#cq').focus() });
$('#cask').addEventListener('submit', e => {
  e.preventDefault(); const q = $('#cq').value.trim() || ASKS[0][2]; $('#cq').value = '';
  const ws = q.toLowerCase().match(/[a-z]+/g) || [], best = ASKS.map(a => [a, a[4].split(' ').filter(k => ws.includes(k)).length]).sort((x, y) => y[1] - x[1])[0];
  if (best[1]) reply(q, best[0][3], best[0][0]); else reply(q, ['That one isn’t scripted, so I’d rather answer it myself. Send it to me by email.'], 'none');
});
cl.classList.add('home'); suggest();

/* ---------- Notion ---------- */
const no = $('#notion'), np = $('#npage'); let page = 'start';
const groups = [...new Set(PAGES.map(p => p.group))], plain = PAGES.map(p => (p.title + p.html.replace(/<[^>]+>/g, ' ')).toLowerCase());
const pbtn = p => `<button data-page="${p.id}"${p.id === page ? ' aria-current="page"' : ''}><span aria-hidden="true">${p.icon}</span>${p.title}</button>`;
function pagesList() {
  const q = $('#nfind').value.trim().toLowerCase(), hit = PAGES.filter((p, i) => plain[i].includes(q));
  $('#npages').innerHTML = groups.map(g => { const ps = hit.filter(p => p.group === g); return ps.length ? `<p>${g}</p>` + ps.map(pbtn).join('') : '' }).join('') || '<p class="none">No page mentions that.</p>';
}
function note(id) {
  const i = PAGES.findIndex(p => p.id === id), p = PAGES[i], nx = PAGES[i + 1]; if (!p) return; page = id;
  np.innerHTML = `<div class="nb"><button class="bk">All pages</button><span>${p.group}</span><span>/</span>${p.icon} ${p.title}</div><div class="nico" aria-hidden="true">${p.icon}</div><h1>${p.title}</h1>${p.html}` + (nx ? `<button class="nx" data-page="${nx.id}"><span aria-hidden="true">${nx.icon}</span><span><small>Next</small>${nx.title}</span></button>` : '<button class="nx" data-open="contact"><span aria-hidden="true">✉️</span><span><small>That’s everything</small>Talk to me about it</span></button>');
  const ix = $('.index', np); if (ix) ix.innerHTML = groups.slice(1).map(g => `<p>${g}</p>` + PAGES.filter(p => p.group === g).map(pbtn).join('')).join('');
  $$('a[data-page]', np).forEach(a => { a.href = '#process/' + a.dataset.page });
  np.scrollTop = 0; pagesList(); if ($('.calc', np)) sums();
}
function sums() {
  const m = $('#mg').value / 100, r = +$('#rs').value, be = 1 / m, left = Math.round(100 * r * m - 100);
  $('#mo').textContent = Math.round(m * 100) + '%'; $('#ro').textContent = r.toFixed(1);
  $('#cr').innerHTML = `You break even at <b>${be.toFixed(1)}</b>. At ${r.toFixed(1)}, every $100 of ads ${left > 0 ? `leaves about <b>$${left}</b>` : left < 0 ? `loses about <b>$${-left}</b>` : '<b>breaks even</b>'} after product costs and the ads themselves.`;
}
np.addEventListener('input', e => { if (e.target.closest('.calc')) sums() });
np.addEventListener('click', e => { if (e.target.closest('.bk')) no.classList.remove('reading'); const c = e.target.closest('.cp'); if (c) copy($('pre', c.parentNode).textContent, c) });
document.addEventListener('click', e => { const b = e.target.closest('[data-page]'); if (!b) return; e.preventDefault(); note(b.dataset.page); no.classList.add('reading'); if ($('#w-process').classList.contains('open')) hash('process/' + page) });
$('#nfind').addEventListener('input', pagesList);
note('start');

/* ---------- Gmail ---------- */
const gb = $('#gb'); let box = 'in'; $('#glogo').innerHTML = ICONS.contact.svg;
const STAR = '<svg viewBox="0 0 24 24"><path d="M12 4l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6-5-2.9-5 2.9 1.2-5.6L4 9.8l5.6-.6z"/></svg>', read = new Set();
function inbox() {
  const q = $('#gfind').value.trim().toLowerCase();
  gb.innerHTML = MAILS.filter(m => (box === 'in' || m.star) && (m.subject + m.snip + m.body.join()).toLowerCase().includes(q)).map(m => `<button class="gr${m.star ? ' star' : ''}${read.has(m.id) ? '' : ' new'}" data-m="${m.id}">${STAR}<span>Bilal Siddiqui</span><span>${m.subject} <em>- ${m.snip}</em></span></button>`).join('') || '<p class="none">No emails match that.</p>';
  $$('[data-g]').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === box));
}
function mailView(id) {
  const m = MAILS.find(m => m.id === id); read.add(id);
  gb.innerHTML = `<div class="gx"><button aria-label="Back to inbox" class="gbk"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button><h2>${m.subject}</h2>
  <div class="fr"><img src="assets/img/face.webp" alt=""><b>Bilal Siddiqui</b> <span class="addr">${SETTINGS.mail}</span><br><span>to you, hopefully</span></div>${m.body.map(p => `<p>${p}</p>`).join('')}<p>Bilal</p>
  <p class="acts"><a class="gbtn pri" data-mail href="${mailto(SETTINGS.subject)}">Open email app</a><a class="gbtn" target="_blank" rel="noopener" href="${WA}">Open WhatsApp</a><a class="gbtn" target="_blank" rel="noopener" href="${SETTINGS.linkedin}">Open LinkedIn</a></p></div>`;
  const g = $('#greet'); if (g) g.textContent = greeting; gb.scrollTop = 0;
}
$('#w-contact').addEventListener('click', e => {
  const m = e.target.closest('[data-m]'), g = e.target.closest('[data-g]');
  if (m) mailView(m.dataset.m); if (g) { box = g.dataset.g; inbox() } if (e.target.closest('.gbk')) inbox();
});
$('#gfind').addEventListener('input', inbox);

/* ---------- CV ---------- */
$('#pv').innerHTML = `<p class="acts"><a class="mb" href="${SETTINGS.cv}" download="Bilal-Siddiqui-CV.pdf">Download PDF</a></p><img src="${SETTINGS.cvPicture}" width="1407" height="1989" loading="lazy" alt="Bilal’s CV, one page. Download the PDF for a version you can search and copy from.">`;

/* ---------- clock and start ---------- */
const tick = () => { const d = new Date(), f = o => d.toLocaleString('en-GB', o).replace(',', ''); $('#clock').textContent = phone.matches ? f({ hour: 'numeric', minute: '2-digit', hour12: true }) : f({ weekday: 'short', day: 'numeric', month: 'short' }) + '  ' + f({ hour: 'numeric', minute: '2-digit', hour12: true }).toUpperCase() };
tick(); setInterval(tick, 20000);
const route = () => { const [id, sub2] = location.hash.slice(1).split('/'); if (id && $('#w-' + CSS.escape(id))) { if (sub2) { note(sub2); no.classList.add('reading') } if (!store.get('in')) greeting = 'You skipped the front door. Good to see you anyway.'; enter(true); open(id) } };
if (store.get('in')) enter(true); else if (fine) pass.focus({ preventScroll: true });
route(); addEventListener('hashchange', route);
}
