/* The Netflix window: seven ads, a title panel for each one, a player with commentary, and a guess.
   Every ad ran for Manto and was strategised by Bilal. Returns are indexed, never shown as money.
   look = title style, ok = 2 worked, 1 half worked, 0 didn't. nums = [figure, label, note]. why = [headline, line].
   sc = [start in seconds, name, commentary]. The scene pictures are the strips in assets/ads/*-s.webp, in the same order. */
const ADS = {
  way: { t: 'The Manto way', look: 'wide', ok: 2, len: 16, y: 'May 2026', w: 'Scarves', stop: 29,
    d: 'Scarves can feel boring. So she wears the same one twice, side by side: the basic way, and the Manto way.',
    tags: [['Angle', 'One piece, many ways'], ['Hook', 'Two looks, side by side'], ['Format', 'Styling reel with a creator'], ['Made for', 'Students']],
    why: [['You get it in one look, without sound.', 'Basic on the left. Manto way on the right. Nothing to work out.'], ['It shows you how to use it.', 'Three scarves, three ways to wear them. That answers “what would I even do with that?”'], ['Everything else is plain on purpose.', 'White top, blue jeans. The scarf is the only thing that changes.']],
    nums: [['2.5', 'orders for every 100 visits', '“The Raya set” got 0.7'], ['2.2%', 'clicked', 'Half as many as “The Raya set”'], ['100', 'return', '“The Raya set” scored 76']],
    note: 'Different products and different dates, so the comparison is a clue, not proof.',
    fix: ['What I’d change next', 'About 4 in 10 clicks never reached the page. That could be a slow page or accidental taps. I’d check that before making another version.'],
    sc: [[0, 'Over one shoulder', 'Two of her, one scarf. You spot the difference before you’ve decided to watch.'], [4.9, 'Worn as a top', 'The biggest surprise sits in the middle, to keep you watching.'], [10.1, 'Tied at the neck', 'It ends on the easiest one. You could copy it today.']], like: ['raya', 'bundle', 'notes'] },
  raya: { t: 'The Raya set', look: 'book', ok: 1, len: 44, y: 'April 2025', w: 'Women’s sets', stop: 31, talk: 1,
    d: 'A new fabric you’d want to touch before you buy. A video can’t let you do that, so she does it for you.',
    tags: [['Angle', 'How it feels'], ['Hook', 'A new fabric'], ['Format', 'Made like a customer review'], ['Made for', 'Busy people']],
    why: [['It shows you the feeling.', 'Hands on the fabric, up close, with “ultra-soft” and “wash-n-wear” right next to them.'], ['You see it in a normal day.', 'Through the door, up the escalator, on the phone. It looks like real life.'], ['Then it lost people after the click.', 'Almost 9 in 10 clicks reached the site. But for every 4 people who added it to their bag, only about 1 started to check out.']],
    nums: [['4.3%', 'clicked', 'Twice as many as “The Manto way”'], ['0.7', 'orders for every 100 visits', '“The Manto way” got 2.5'], ['76', 'return', '“The Manto way” is set to 100']],
    note: 'Different products and different dates, so the comparison is a clue, not proof.',
    fix: ['What I’d change next', 'Not the ad, at first. I’d look at what people see between the bag and the checkout: price, delivery, sizes. The ad already got them there.'],
    sc: [[0, 'The promise', 'The newest cut, in the most breathable fabric yet. One clear reason to care.'], [5.1, 'Your day', '“If you’re like me, always moving.” Now it’s about you, not the fabric.'], [12, 'The touch', '“If you could actually touch them, you’d get them.” This is the heart of the ad.'], [19.2, 'The rack', 'She came for one cut and wants them all. It feels like shopping with a friend.'], [27.5, 'Ways to wear it', 'One set, a few scarves. It answers “will I wear it enough?”'], [38.2, 'The hurry', '“They’re running out of stock.” A reason to go now.']], like: ['way', 'husn', 'stop'] },
  stop: { t: 'Stop. Don’t buy.', look: 'loud', ok: 2, len: 23, y: 'July 2025', w: 'UAE, days before a big sale', stop: 42, talk: 1,
    d: 'Manto’s Azaadi sale was a few days away. So the founder sat down and told people not to buy anything.',
    tags: [['Angle', 'Say the opposite'], ['Hook', 'The word “Stop”'], ['Format', 'Founder, podcast style'], ['Made for', 'People new to Manto']],
    why: [['It says what an ad never says.', 'A shop telling you not to buy is odd. You stay to find out why.'], ['It gives before it asks.', 'He’s saving you money, so you’re ready to hear the next thing he says.'], ['You still get something to do.', 'Make a wishlist now. When the sale opens, you already know what you want.']],
    nums: [['42%', 'stopped to watch', 'The most of the six ads in this launch'], ['16%', 'hold rate', 'Also the best of the six'], ['4.8%', 'clicked', 'Third of the six']],
    note: 'The sale hadn’t started yet, so this is about attention and clicks, not sales.',
    fix: ['What I’d change next', 'A simple question filmed at someone’s desk got almost twice the clicks, 9.2%. I’d keep this opening, then show the wishlist on screen so there’s something to tap.'],
    sc: [[0, 'The stop', '“Stop” is the first word you hear and the first word you read.'], [3.4, 'The reason', 'A sale is coming in a couple of days. Now “don’t buy” makes sense.'], [10.3, 'The job', 'Start a wishlist. A small thing to do while you wait.'], [14, 'The payoff', 'Wait two days and save a lot. He’s on your side.']], like: ['bundle', 'husn', 'way'] },
  bundle: { t: 'Build your own bundle', look: 'loud', ok: 2, len: 28, y: 'November 2025', w: 'US, Black Friday', stop: 43, talk: 1,
    d: 'Some sales push you to buy things you don’t want. In this one you mix whatever you like, so she shows you what she’d pick.',
    tags: [['Angle', 'A problem you know'], ['Hook', 'Halfway into a story'], ['Format', 'Talking to you in the shop'], ['Made for', 'People new to Manto']],
    why: [['It starts in the middle of a story.', '“They said I could build my own bundle, so obviously I went all in.” You want to know what she did.'], ['It says what you’re already thinking.', 'Sales that make you buy stuff you don’t want. “Yeah, this one’s not that.”'], ['She shows the deal, she doesn’t explain it.', 'Hoodies, co-ords, kurtas, scarves. You see the clothes, so you get the idea.']],
    nums: [['43%', 'stopped to watch', 'The most of the five US ads'], ['3.5%', 'clicked', 'Also the most of the five'], ['100', 'return on its second run', 'The best of the five. Its first run scored 56']],
    note: 'It ran twice in the US, two days apart, on small budgets.',
    fix: ['What I’d change next', 'In the UK it stopped the most people too, but came fourth of nine for return. She never says how much you save. I’d put that on screen early and test it there.'],
    sc: [[0, 'The brag', '“Obviously I went all in.” It sounds like a friend, not a shop.'], [4.9, 'The problem', 'Sales that push you to buy things you don’t even want. Everyone’s been there.'], [9, 'The turn', '“Yeah, this one’s not that.” Five words, and the deal is different.'], [11, 'The deal', 'Pick whatever you want, whatever’s your vibe.'], [17.2, 'The proof', 'Joggers, hoodies, co-ords, kurtas. You see the choice.'], [21.2, 'The ask', 'Here’s what she picked. Now go make yours.']], like: ['notes', 'bag', 'stop'] },
  notes: { t: 'The sticky notes', look: 'hand', ok: 2, len: 33, y: 'November 2025', w: 'UK, Black Friday', stop: 32,
    d: 'Stay in, or go shopping? Full price, or 15% off? Every choice is on a sticky note, and you make it with her.',
    tags: [['Angle', 'Curiosity'], ['Hook', 'A choice to make'], ['Format', 'A game, no talking'], ['Made for', 'People ready to buy']],
    why: [['You answer before you notice it’s an ad.', 'Shopping day, or stay in? You’ve already picked one.'], ['The discount is a choice, not a claim.', '15% off, held up next to full price. Nobody has to explain it.'], ['The deal gets better as you watch.', 'Buy one, or build a bundle. Add two, or add six. Each note is a reason to see the next.']],
    nums: [['1.9×', 'the return of “The shopping bag”', 'Same sale, same country'], ['32%', 'stopped to watch', '“The shopping bag” got 22%'], ['2.0%', 'clicked', 'The fewest of the nine UK ads']],
    note: 'Two ads from one live campaign, not a controlled test.',
    fix: ['What I’d change next', 'The best deal only shows up after 19 seconds. I’d test a shorter cut that gets there in ten.'],
    sc: [[0, 'Stay in?', 'Shopping day, or stay in. An easy first choice, and a bit of fun.'], [5.5, 'Full price?', 'Full price next to 15% off. The offer is in, and it doesn’t feel like one.'], [11.2, 'Just one?', 'Buy one, or build a bundle. The bigger basket is her idea now.'], [18.9, 'How many?', 'Add two, or add six for 45% off. The best deal comes last.']], like: ['bag', 'bundle', 'way'] },
  bag: { t: 'The shopping bag', look: 'book', ok: 0, len: 12, y: 'November 2025', w: 'UK, Black Friday', stop: 22, wide: 1,
    d: 'The same sale, told with one bag. The more you put in, the bigger the discount. It had the biggest budget in the UK.',
    tags: [['Angle', 'The offer'], ['Hook', 'The discount, right away'], ['Format', 'Packing an order'], ['Made for', 'People ready to buy']],
    why: [['It talks about the deal before you want anything.', 'The clothes are folded up in plastic. You never see what you’d be buying.'], ['The one thing you need is hard to read.', 'Small, pale text on a white wall.'], ['There’s nobody in it.', 'Just a hand and a bag. The sticky notes had a person making choices.']],
    nums: [['22%', 'stopped to watch', 'Seventh of the nine UK ads'], ['52', 'return', '“The sticky notes” is set to 100'], ['1.8×', 'the budget of “The sticky notes”', 'More money, about half the return']],
    note: 'Two ads from one live campaign, not a controlled test.',
    fix: ['What I learned', 'A discount isn’t a story. I’d open on the clothes, make you want one, and then start filling the bag.'],
    sc: [[0, 'Buy two', 'It opens on a discount for something you haven’t seen yet.'], [2.2, 'Buy four', 'A bigger discount, same shot. Nothing new to look at.'], [8.5, 'Buy six', 'The best deal is here, but most people have gone.']], like: ['notes', 'bundle', 'raya'] },
  husn: { t: 'Husn or Leila?', look: 'book', ok: 1, len: 50, y: 'July 2025', w: 'Perfume', stop: 31, talk: 1,
    d: 'Two perfumes, one question: what’s the difference? A colleague who has tried both answers it like a friend would.',
    tags: [['Angle', 'Answer the question'], ['Hook', 'A comment on screen'], ['Format', 'One take, just talking'], ['Made for', 'People still choosing']],
    why: [['The question does the stopping.', 'A comment on screen looks like a post, not an ad.'], ['You can’t smell a video, so she paints a picture.', 'Leila is a garden at golden hour. Husn is your favourite scarf.'], ['But it never helps you pick.', '“It’s about which one’s speaking to you.” That’s kind, but you’re still not sure.']],
    nums: [['31%', 'stopped to watch', 'Second of six perfume ads'], ['9.9%', 'hold rate', 'Also second of the six'], ['45', 'return', 'Fourth. The best perfume ad is set to 100']],
    note: 'Early results from a short test in July 2025.',
    fix: ['What I’d change next', 'Help people choose: Leila if you like it light, Husn if you like it warm. Then show the box with all five scents much earlier. It only turns up after 36 seconds.'],
    sc: [[0, 'The question', 'It’s on screen from the first second, so you know why you’re here.'], [8.4, 'Leila', 'Soft poetry. A garden at golden hour. You can almost smell it.'], [17.9, 'Husn', 'The scent version of your favourite scarf. Warm, and yours.'], [29.5, 'No winner', 'She won’t say which is better. Honest, but it doesn’t help you decide.'], [36.3, 'The way out', 'Still unsure? One box, all five scents, travel size. I’d bring this forward.']], like: ['raya', 'stop', 'bundle'] }
};
const FACE = { way: '50% 34%', raya: '50% 28%', stop: '50% 22%', bundle: '50% 40%', notes: '50% 30%', bag: '50% 70%', husn: '50% 34%' };
{
const nf = document.querySelector('#nf'), win = document.querySelector('#w-show'), $ = (s, r = nf) => r.querySelector(s), $$ = (s, r = nf) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, mouse = matchMedia('(hover:hover) and (pointer:fine)').matches;
const store = (k, v) => { try { if (v) sessionStorage.setItem(k, JSON.stringify(v)); else return JSON.parse(sessionStorage.getItem(k)) || {} } catch { return {} } };
const seen = store('seen4') || {}, liked = store('liked') || {};
const I = d => `<svg viewBox="0 0 24 24">${d}</svg>`;
const PLAY = '<svg viewBox="0 0 24 24" class="fp"><path d="M6 3.5v17L20.5 12z"/></svg>', PAUSE = '<svg viewBox="0 0 24 24" class="fp"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg>';
const X = I('<path d="M5 5l14 14M19 5 5 19"/>'), BACK = I('<path d="M20 12H5M11 5.5 4.5 12l6.5 6.5"/>'), MORE = I('<path d="m5.5 9 6.5 6.5L18.5 9"/>'), LIKE = I('<path d="M7.5 10.5v9H4v-9zM7.5 11l3.7-7.2c1.7 0 2.6 1.2 2.3 2.8l-.6 3h5c1.3 0 2.2 1.2 1.9 2.5l-1.3 5.7c-.2 1-1.1 1.7-2.1 1.7H7.5"/>');
const LOUD = I('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>'), MUTE = I('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5"/>');
const JUMP = f => I(`<g${f ? ' transform="matrix(-1 0 0 1 24 0)"' : ''}><path d="M4.5 12.5a7.5 7.5 0 1 0 2.5-5.6M7.5 3v4.2H3.3"/></g><text x="12" y="15.6">5</text>`);
const OK = ['It didn’t work', 'It half worked', 'It worked'], WHY = ['Why it didn’t work', 'Why it half worked', 'Why it worked'];
const pic = k => `assets/ads/${k}.webp`, title = (k, tag = 'strong') => `<${tag} class="f-lk ${ADS[k].look}">${ADS[k].t}</${tag}>`;
const verdict = k => `<em class="f-ok o${ADS[k].ok}">${OK[ADS[k].ok]}</em>`;
const video = (k, more = '') => `<video src="assets/ads/${k}.mp4" poster="${pic(k)}" muted playsinline ${more} aria-label="Ad: ${ADS[k].t}"></video>`;
const rank = Object.keys(ADS).sort((a, b) => ADS[b].stop - ADS[a].stop);
const go = v => { const p = v.play(); p && p.catch(() => { v.muted = true; v.play().catch(() => {}) }) };

nf.innerHTML = `
<div class="f-top"><span class="f-logo" aria-label="Bilal">BILAL</span>
  <nav aria-label="Netflix"><button data-f-go="top" aria-pressed="true">Home</button><button data-f-go="ads" aria-pressed="false">Top 7</button><button data-ep="1">The guess</button></nav>
  <span class="f-sp"></span>
  <button class="f-bell" data-open="contact" aria-label="One notification: Bilal is open to work">${I('<path d="M6 17V10.5a6 6 0 0 1 12 0V17l1.5 1.5h-15zM10 21.2h4"/>')}<i>1</i></button>
  <button class="f-me" data-open="about" aria-label="About Bilal">${I('<circle cx="7.2" cy="9.4" r="1.2"/><circle cx="16.8" cy="9.4" r="1.2"/><path d="M6.5 14.5c2.8 3 8.2 3 11 0"/>')}</button></div>
<div class="f-home" id="fhome" tabindex="0" aria-label="Browse">
  <div class="f-hero"><div class="f-reel" aria-hidden="true">${['stop', 'notes', 'way'].map(k => `<video src="assets/ads/${k}-h.mp4" poster="${pic(k)}" muted loop playsinline preload="none"></video>`).join('')}</div>
    <div class="f-ht"><h2>Why did that sell?</h2><p class="f-meta"><span>Show</span><span>True story</span><span>7 Ads</span></p><p>Seven ads I strategised at Manto. Watch one, then see why it worked. Or why it didn’t.</p>
      <p class="f-btns"><button class="f-play" data-play="way">${PLAY}<span>Play</span></button><button class="f-info" data-f-info>More Info</button></p></div>
    <span class="f-badge">Real ads. Real results.</span></div>
  <h3>Continue Watching for Future Teammate</h3><div class="f-row" id="feps"></div>
  <h3 id="f-ads">Top 7 for Stopping People</h3><div class="f-rw"><button class="f-ar l" data-ar="-1" aria-label="Scroll back" hidden>${I('<path d="M15 5 8 12l7 7"/>')}</button><div class="f-row f-ads">${rank.map((k, n) => `<button class="f-ad" data-ad="${k}"><span class="f-no" aria-hidden="true">${n + 1}</span><span class="f-po"><img src="${pic(k)}" alt="" loading="lazy" style="object-position:${FACE[k]}"></span><b>${ADS[k].t}</b><small>${ADS[k].stop}% stopped to watch</small></button>`).join('')}</div><button class="f-ar" data-ar="1" aria-label="Scroll on">${I('<path d="m9 5 7 7-7 7"/>')}</button></div>
</div>
<div class="f-dt" id="fdt" hidden></div><div class="f-pl" id="fpl" role="dialog" hidden></div>`;
const home = $('#fhome'), dt = $('#fdt'), pl = $('#fpl');
let now = '', back = null, loud = true, hv = null, wait = 0;

const cards = () => { $('#feps').innerHTML = `<button class="f-ep" data-ep="1"><span class="f-th f-gs"><img src="${pic('bag')}" alt="" style="object-position:50% 80%"><img src="${pic('notes')}" alt="" style="object-position:50% 36%"><strong>Which one sold more?</strong></span><b>Take a guess</b></button>` + ['way', 'stop', 'raya'].map(k => { const s = seen[k] || 0; return `<button class="f-ep" data-ad="${k}"><span class="f-th"><img src="${pic(k)}" alt="" style="object-position:${FACE[k]}">${title(k)}${s ? '' : '<em>New</em>'}</span><u style="--w:${Math.round(s * 100)}%" ${s ? '' : 'class="no"'}></u><b>${ADS[k].w}</b></button>` }).join('') };
cards();
const bars = b => `<div class="f-bars">${b.map(x => `<div class="${x[3] ? 'hi' : ''}"><span>${x[0]}</span><b>${x[1]}</b><u style="--w:${x[2]}%"></u></div>`).join('')}</div>`;

const reel = () => { const on = win.classList.contains('open') && dt.hidden && pl.hidden && !calm; $$('.f-reel video').forEach(v => { if (on && v.offsetParent) { v.muted = true; go(v) } else v.pause() }) };
const layer = (el, on) => { el.hidden = !on; if (!on) { $$('video', el).forEach(v => { v.pause(); v.removeAttribute('src'); v.load() }); el.innerHTML = '' } home.inert = !dt.hidden || !pl.hidden; dt.inert = !pl.hidden; $('.f-top').inert = !dt.hidden || !pl.hidden; nf.classList.toggle('on', !pl.hidden); peek(); reel() };
const likes = k => `<button class="f-c" data-like="${k}" aria-pressed="${!!liked[k]}" aria-label="Like ${ADS[k].t}">${LIKE}</button>`;

/* the title panel */
function detail(k) {
  const a = ADS[k], s = seen[k] || 0, at = Math.round(s * a.len); now = k;
  const m = (n, i, y) => `<button class="f-s1" data-play="${k}" data-at="${n[0]}"><span class="f-n">${i + 1}</span><span class="f-st" style="background-image:url(assets/ads/${k}-s.webp);background-size:${a.sc.length * 100}% 100%;background-position:${a.sc.length > 1 ? i / (a.sc.length - 1) * 100 : 0}% 0"></span><span><b>${n[1]}<i>${Math.round(n[0])}s</i></b><span>${n[2]}</span></span></button>`;
  dt.innerHTML = `<article class="f-card" role="dialog" aria-label="${a.t}"><button class="f-close" data-f-home aria-label="Close">${X}</button>
  <header class="f-ban${a.wide ? ' wd' : ''}"><img src="${pic(k)}" alt=""><div>${video(k, 'loop data-ban')}</div>
    <div class="f-bt">${title(k, 'h2')}${s ? `<p class="f-res"><u style="--w:${s * 100}%"></u>${at} of ${a.len}s</p>` : ''}
    <p class="f-btns"><button class="f-play" data-play="${k}" ${s && s < 1 ? `data-at="${at}"` : ''}>${PLAY}<span>${s && s < 1 ? 'Resume' : s ? 'Play again' : 'Play'}</span></button>${likes(k)}${a.talk ? `<button class="f-c" data-ban-snd aria-label="Sound" aria-pressed="false">${MUTE}</button>` : ''}</p></div></header>
  <div class="f-in"><div class="f-two"><div><p class="f-mt">${verdict(k)}<span>${a.y}</span><span>${a.len}s</span><span>${a.w}</span></p><p class="f-d">${a.d}</p></div><dl>${a.tags.map(t => `<div><dt>${t[0]}:</dt> <dd>${t[1]}</dd></div>`).join('')}</dl></div>
    <h3>${WHY[a.ok]}</h3><ol class="f-why">${a.why.map(w => `<li><b>${w[0]}</b><p>${w[1]}</p></li>`).join('')}</ol>
    <h3>The numbers</h3><div class="f-nums">${a.nums.map(n => `<p><b>${n[0]}</b><span>${n[1]}</span><small>${n[2]}</small></p>`).join('')}</div><p class="f-note">${a.note}</p>
    <div class="f-fix"><h3>${a.fix[0]}</h3><p>${a.fix[1]}</p></div>
    <h3>Scene by scene</h3><div class="f-ss">${a.sc.map(m).join('')}</div>
    <h3>More ads like this</h3><div class="f-ml">${a.like.map(j => `<button data-ad="${j}"><span class="f-th"><img src="${pic(j)}" alt="" style="object-position:${FACE[j]}">${title(j)}</span><span class="f-mt">${verdict(j)}<span>${ADS[j].len}s</span></span><span class="f-md">${ADS[j].d}</span></button>`).join('')}</div></div></article>`;
  layer(dt, 1); dt.scrollTop = 0; if (!calm) go($('[data-ban]')); $('.f-ban .f-play').focus({ preventScroll: true });
}
function panel(html, focus) { dt.innerHTML = `<article class="f-card f-txt" role="dialog"><button class="f-close" data-f-home aria-label="Close">${X}</button>${html}</article>`; layer(dt, 1); dt.scrollTop = 0; $(focus, dt).focus({ preventScroll: true }) }
const info = () => panel(`<h2>Why did that sell?</h2><p>All seven ads ran for Manto, a fashion and perfume brand. The strategy behind every one of them was mine. A whole team helped film, edit and run them.</p>
  <dl><dt>What “stopped to watch” means</dt><dd>People who watched past the first three seconds.</dd><dt>Where the numbers come from</dt><dd>Motion, the tool our team used to read ad results.</dd><dt>What’s hidden</dt><dd>How much was spent. Returns are shown against each other, with one ad set to 100.</dd><dt>What they can’t prove</dt><dd>These were live campaigns, not controlled tests. The “why” is my reading of them.</dd></dl><button class="f-play" data-play="way">${PLAY}<span>Play</span></button>`, '.f-play');
function guess(pick) {
  const two = ['bag', 'notes'], right = pick === 'notes';
  panel(`<h2>${pick ? right ? 'You called it.' : 'The clicks fooled you.' : 'Same sale. Same country. Which one brought back more?'}</h2>
  <p>${pick ? 'The bag got more clicks and almost twice the budget. The sticky notes brought back almost twice as much for every pound.' : 'Two Black Friday ads in the UK. Think about sales for every pound spent.'}</p>
  <div class="f-two2${pick ? ' done' : ''}">${two.map(k => `<div class="${pick && k === 'bag' ? 'dim' : ''}"><span>${video(k, 'loop data-two')}</span><button ${pick ? `data-ad="${k}"` : `data-vote="${k}"`}>${pick ? WHY[ADS[k].ok] : ADS[k].t}</button></div>`).join('')}${pick ? `<div class="f-rs"><p>Clicked</p>${bars([['The shopping bag', '2.4%', 100, 1], ['The sticky notes', '2.0%', 81]])}<p>Sales for every pound spent</p>${bars([['The shopping bag', '52', 52], ['The sticky notes', '100', 100, 1]])}<small>The better ad is set to 100. One live campaign, not a controlled test.</small></div>` : ''}</div>`, pick ? '.f-two2 button' : '[data-vote]');
  now = 'guess'; if (!calm) $$('[data-two]').forEach(go);
}

/* the player */
function play(k, at = 0) {
  const a = ADS[k], n = rank[(rank.indexOf(k) + 1) % rank.length]; now = k;
  pl.classList.remove('ended'); pl.setAttribute('aria-label', `Playing ${a.t}`);
  pl.innerHTML = `<button class="f-x" data-f-out aria-label="Back">${BACK}</button><div class="f-stage"><div class="f-pt">${title(k, 'h2')}<p>${a.w}, ${a.y}</p></div><div class="f-v${a.wide ? ' wd' : ''}">${video(k, 'preload="auto"')}</div><div class="f-say" aria-live="polite"></div></div>
  <div class="f-ctl"><div class="f-scr"><input type="range" min="0" max="${a.len}" step="0.1" value="${at}" aria-label="Seek">${a.sc.slice(1).map(s => `<i style="left:${s[0] / a.len * 100}%"></i>`).join('')}<time></time></div>
  <div class="f-bb"><button data-pp aria-label="Pause">${PAUSE}</button><button data-by="-5" aria-label="Back 5 seconds">${JUMP()}</button><button data-by="5" aria-label="Forward 5 seconds">${JUMP(1)}</button>${a.talk ? `<button data-snd aria-label="Sound" aria-pressed="${loud}">${loud ? LOUD : MUTE}</button>` : '<span class="f-q">Silent here</span>'}<span class="f-sp"></span><button class="f-skip" data-ad="${k}">${WHY[a.ok]}</button></div></div>
  <div class="f-end" hidden><button class="f-play" data-ad="${k}"><span>${WHY[a.ok]}</span></button><button class="f-info" data-play="${n}">Next ad: ${ADS[n].t}</button><button class="f-ag" data-again>Watch again</button></div>`;
  layer(pl, 1); if (!dt.hidden) $$('video', dt).forEach(v => v.pause());
  const v = $('video', pl), r = $('input', pl), say = $('.f-say'), tm = $('time', pl), pp = $('[data-pp]'), end = $('.f-end'); let cur = -1, blob = 0;
  v.muted = !(a.talk && loud);
  const paint = () => {
    const t = v.currentTime, i = a.sc.reduce((m, s, j) => t >= s[0] - .05 ? j : m, 0); r.value = t; r.style.setProperty('--p', t / a.len * 100 + '%'); r.setAttribute('aria-valuetext', `${Math.round(t)} of ${a.len} seconds`); tm.textContent = `0:${String(Math.max(0, Math.round(a.len - t))).padStart(2, '0')}`;
    if (t > .3) { seen[k] = Math.max(.04, Math.min(1, t / a.len)); }
    if (i !== cur) { cur = i; say.innerHTML = `<div><small>Scene ${i + 1} of ${a.sc.length}</small><h3>${a.sc[i][1]}</h3><p>${a.sc[i][2]}</p></div>` }
  };
  const seek = t => { end.hidden = true; pl.classList.remove('ended'); v.currentTime = t; setTimeout(async () => { // some hosts can't jump inside a file, so fetch it whole once
    if (blob || !v.isConnected || Math.abs(v.currentTime - t) < 4 || v.currentTime > t) return; blob = 1;
    try { const u = URL.createObjectURL(await (await fetch(v.src)).blob()); if (!v.isConnected) return; const p = v.paused; v.src = u; v.addEventListener('loadedmetadata', () => { v.currentTime = t; if (!p) go(v) }, { once: true }) } catch {} }, 900); paint() };
  v.addEventListener('timeupdate', paint);
  ['play', 'pause'].forEach(e => v.addEventListener(e, () => { pp.innerHTML = v.paused ? PLAY : PAUSE; pp.setAttribute('aria-label', v.paused ? 'Play' : 'Pause') }));
  v.addEventListener('volumechange', () => { const b = $('[data-snd]'); if (b) { b.innerHTML = v.muted ? MUTE : LOUD; b.setAttribute('aria-pressed', !v.muted) } });
  v.addEventListener('ended', () => { seen[k] = 1; store('seen4', seen); end.hidden = false; pl.classList.add('ended'); $('button', end).focus({ preventScroll: true }) });
  v.addEventListener('pause', () => store('seen4', seen));
  r.addEventListener('input', () => seek(+r.value));
  pl.act = { pp: () => { if (v.ended) return seek(0), go(v); v.paused ? go(v) : v.pause() }, by: d => seek(Math.max(0, Math.min(a.len - .2, v.currentTime + d))), snd: () => { v.muted = !v.muted; loud = !v.muted }, again: () => { seek(0); go(v); pp.focus() } };
  paint(); if (at) v.addEventListener('loadedmetadata', () => seek(at), { once: true });
  go(v); pp.focus({ preventScroll: true });
}

/* the hover card */
function peek(card) {
  clearTimeout(wait); if (hv) { const o = hv; hv = null; $$('video', o).forEach(v => { v.pause(); v.removeAttribute('src'); v.load() }); o.remove() }
  if (!card) return; const k = card.dataset.ad, a = ADS[k], h = home.getBoundingClientRect(), c = $('.f-th,.f-po', card).getBoundingClientRect(), w = Math.max(300, Math.min(340, c.width * 1.18));
  hv = document.createElement('div'); hv.className = 'f-hv'; hv.style.width = w + 'px';
  hv.innerHTML = `<button class="f-hvv" tabindex="-1" data-ad="${k}" aria-label="${a.t}">${video(k, 'loop')}${title(k)}</button><div class="f-hb"><button class="f-c f-w" tabindex="-1" data-play="${k}" aria-label="Play">${PLAY}</button>${likes(k)}<span class="f-sp"></span><button class="f-c" tabindex="-1" data-ad="${k}" aria-label="Why it worked">${MORE}</button></div><p class="f-mt">${verdict(k)}<span>${a.len}s</span><span>${a.stop}% stopped</span></p><p class="f-hs">${a.tags[0][1]}<i></i>${a.tags[2][1]}</p>`;
  home.append(hv); const H = hv.offsetHeight, x = Math.max(14, Math.min(h.width - w - 22, c.left - h.left + c.width / 2 - w / 2)), y = Math.max(home.scrollTop + 8, Math.min(home.scrollTop + h.height - H - 8, c.top - h.top + home.scrollTop + c.height / 2 - H / 2));
  hv.style.left = x + 'px'; hv.style.top = y + 'px'; const v = $('video', hv); v.style.objectPosition = FACE[k]; go(v);
  if (!calm) hv.animate([{ transform: 'scale(.8)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 200, easing: 'cubic-bezier(.2,.8,.2,1)' });
  hv.addEventListener('pointerleave', () => peek());
}
if (mouse) {
  home.addEventListener('pointerover', e => { const c = e.target.closest('.f-ad,.f-ep[data-ad]'); if (!c || c.contains(e.relatedTarget)) return; clearTimeout(wait); wait = setTimeout(() => c.matches(':hover') && peek(c), 420) });
  home.addEventListener('pointerout', e => { const c = e.target.closest('.f-ad,.f-ep[data-ad]'); if (c && !c.contains(e.relatedTarget)) clearTimeout(wait) });
}

function shutPanel() { layer(dt, 0); now = ''; cards(); reel(); const b = back && $(back); (b || home).focus({ preventScroll: true }) }
function leave() { const k = now, was = !dt.hidden; layer(pl, 0); store('seen4', seen); if (was) { if (ADS[k]) detail(k); else dt.focus() } else { cards(); (back && $(back) || home).focus({ preventScroll: true }) } }
nf.addEventListener('click', x => {
  const b = x.target.closest('button'), d = b && b.dataset; if (x.target === dt) return shutPanel(); if (!b) return;
  if (dt.hidden && pl.hidden) back = d.ad ? (b.closest('#feps') ? '#feps ' : '.f-ads ') + `[data-ad="${d.ad}"]` : d.ep ? '#feps [data-ep]' : d.play ? '.f-hero .f-play' : 'fInfo' in d ? '[data-f-info]' : back;
  if (d.like) { liked[d.like] = !liked[d.like]; store('liked', liked); $$(`[data-like="${d.like}"]`).forEach(o => o.setAttribute('aria-pressed', !!liked[d.like])) }
  else if (d.play) play(d.play, +d.at || 0);
  else if (d.ad) { if (!pl.hidden) layer(pl, 0); detail(d.ad) }
  else if (d.ep) guess(); else if (d.vote) guess(d.vote);
  else if ('fInfo' in d) info(); else if ('fHome' in d) shutPanel(); else if ('fOut' in d) leave();
  else if ('pp' in d) pl.act.pp(); else if (d.by) pl.act.by(+d.by); else if ('snd' in d) pl.act.snd(); else if ('again' in d) pl.act.again();
  else if ('banSnd' in d) { const v = $('[data-ban]'); v.muted = !v.muted; b.innerHTML = v.muted ? MUTE : LOUD; b.setAttribute('aria-pressed', !v.muted); if (!v.muted) { v.currentTime = 0; go(v) } }
  else if (d.ar) { const r = $('.f-ads'); r.scrollBy({ left: d.ar * r.clientWidth * .8, behavior: calm ? 'auto' : 'smooth' }) }
  else if (d.fGo) home.scrollTo({ top: d.fGo === 'top' ? 0 : $('#f-ads').offsetTop - 16, behavior: calm ? 'auto' : 'smooth' });
});
$('.f-ads').addEventListener('scroll', e => { const r = e.target; peek(); $('.f-ar.l').hidden = r.scrollLeft < 8; $('.f-ar:not(.l)').hidden = r.scrollLeft + r.clientWidth > r.scrollWidth - 8 }, { passive: true });
pl.addEventListener('click', e => { if (e.target.tagName === 'VIDEO') pl.act.pp() });
home.addEventListener('scroll', () => { clearTimeout(wait); const on = home.scrollTop + home.clientHeight / 2 > $('#f-ads').offsetTop; $$('[data-f-go]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.fGo === 'ads') === on)) }, { passive: true });
document.addEventListener('keydown', e => {
  if (!win.classList.contains('open') || win.classList.contains('back') || dt.hidden && pl.hidden || document.querySelector('.drop')) return;
  if (e.key === 'Escape') { e.stopImmediatePropagation(); pl.hidden ? shutPanel() : leave() }
  else if (!pl.hidden && e.target.tagName !== 'INPUT') { if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); pl.act.pp() } if (e.key === 'ArrowRight') pl.act.by(5); if (e.key === 'ArrowLeft') pl.act.by(-5) }
}, true);
win.addEventListener('opened', o => { if (o.detail && o.detail.dataset && o.detail.dataset.ep && !nf.contains(o.detail)) { if (!pl.hidden) layer(pl, 0); guess() } else reel() });
win.addEventListener('closed', () => { store('seen4', seen); if (!pl.hidden) layer(pl, 0); if (!dt.hidden) layer(dt, 0); peek(); cards(); $$('video').forEach(v => v.pause()) });
}
