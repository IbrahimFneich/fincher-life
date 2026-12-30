// Fincher Life: scroll engine, page-computed numbers, chrome (menu, side label, timecode, sound, release notes).
// The files in scenes/ load first and register window.SCENES (the scroll scenes) and window.Sound.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const fx = document.documentElement.classList.contains('fx-on');
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const chapters = $$('.chapter');
const pad2 = (n) => String(n).padStart(2, '0');

// ---------- numbers computed from the page itself ----------
const oscars = (c) => (c.dataset.oscars || '0/0').split('/').map(Number);
const minutes = chapters.reduce((a, c) => a + +c.dataset.min, 0);
const totals = {
  films: chapters.length,
  hours: Math.floor(minutes / 60),
  wins: chapters.reduce((a, c) => a + oscars(c)[0], 0),
  noms: chapters.reduce((a, c) => a + oscars(c)[1], 0),
};
$$('[data-total]').forEach((el) => { el.textContent = totals[el.dataset.total]; });
const accOf = (c) => getComputedStyle(c).getPropertyValue('--acc').trim();
document.documentElement.style.setProperty('--films', chapters.length);

// The company: every name in a credits row marked data-people, counted once per film.
const ROLE = { Starring: 'Actor', Cinematography: 'Cinematographer', Music: 'Composer', Editing: 'Editor', 'Produced by': 'Producer', 'Producers include': 'Producer', 'Production design': 'Production designer', 'Sound design': 'Sound designer' };
const people = new Map();
chapters.forEach((c, i) => {
  $$('.credits div', c).forEach((row) => {
    const dd = $('dd[data-people]', row);
    if (!dd) return;
    const role = ROLE[$('dt', row).textContent] || 'Writer';
    dd.textContent.split(/,\s*/).map((n) => n.replace(/\s*\(.*?\)/g, '').trim())
      .filter((n) => n && n !== 'David Fincher')
      .forEach((n) => {
        const p = people.get(n) || { films: new Set(), roles: new Set() };
        p.films.add(i); p.roles.add(role); people.set(n, p);
      });
  });
});
const crew = $('#crew');
if (crew) { // rows for the company race in scenes.js: one block per film, in film order
  const accs = chapters.map(accOf);
  [...people].filter(([, p]) => p.films.size >= 2)
    .sort((a, b) => b[1].films.size - a[1].films.size || a[0].localeCompare(b[0]))
    .forEach(([name, p]) => {
      const fl = [...p.films].sort((x, y) => x - y);
      const li = document.createElement('li');
      li.dataset.films = fl.join(',');
      li.innerHTML = `<span class="nm">${name}</span><span class="cr-bar" aria-label="${fl.map((i) => chapters[i].dataset.title).join(', ')}">${fl.map((i) => `<i style="--c:${accs[i]}"></i>`).join('')}</span><b class="ct">${p.films.size}</b><span class="rl">${[...p.roles].join(' · ')}</span>`;
      crew.append(li);
    });
  const strip = $('#co-films');
  if (strip) strip.innerHTML = chapters.map((c, i) => `<li style="--c:${accs[i]}"><b>${c.dataset.year}</b><span>${c.dataset.title}</span></li>`).join('');
}

// Filmography table, from each chapter's data attributes.
const tbl = $('#tbl');
if (tbl) {
  const os = (c) => { const [w, n] = oscars(c); return n ? `${w} of ${n}` : '—'; };
  $('tbody', tbl).innerHTML = chapters.map((c, i) => `<tr><td>${pad2(i + 1)}</td><td><i style="--c:${accOf(c)}"></i><a href="#${c.id}">${c.dataset.title}</a></td><td>${c.dataset.year}</td><td>${c.dataset.min}</td><td>${c.dataset.format}</td><td>${c.dataset.budget}</td><td>${c.dataset.gross}</td><td>${os(c)}</td></tr>`).join('');
  $('tfoot', tbl).innerHTML = `<tr><td></td><td>${chapters.length} films</td><td></td><td>${minutes.toLocaleString('en')}</td><td colspan="3">${Math.floor(minutes / 60)} h ${minutes % 60} min, back to back</td><td>${totals.wins} of ${totals.noms}</td></tr>`;
}

// ---------- menu ----------
const sections = $$('main > *');
const labelOf = (s) => (s.classList.contains('chapter') ? `${pad2(chapters.indexOf(s) + 1)} ${s.dataset.title}` : s.dataset.label || 'Take one');
const menu = $('#menu');
const menuBtn = $('#menu-btn');
$('#menu-list').innerHTML = sections.filter((s) => s.id && s.id !== 'top').map((s) => {
  const ch = s.classList.contains('chapter');
  return `<li><a href="#${s.id}"><span class="mono">${ch ? pad2(chapters.indexOf(s) + 1) : '·'}</span><b>${ch ? s.dataset.title : s.dataset.label}</b><span class="mono">${ch ? s.dataset.year : ''}</span></a></li>`;
}).join('');
menuBtn.addEventListener('click', () => { menu.showModal(); menuBtn.setAttribute('aria-expanded', 'true'); });
menu.addEventListener('close', () => menuBtn.setAttribute('aria-expanded', 'false'));
menu.addEventListener('click', (e) => { if (e.target === menu || e.target.closest('a')) menu.close(); });

// ---------- version and release notes ----------
// Every change that ships raises VER and adds its note at the top of NOTES. tools/check.cjs fails when they disagree.
const VER = '1.3.0';
const NOTES = [
  ['1.3.0', '2026-12-30', ['With a mouse, the arrow is now a dot that inverts whatever is under it, so it shows on every scene. Over a link or a button it swells into a lens. Phones and tablets are unchanged.']],
  ['1.2.0', '2026-12-29', ['Every film now closes on what happened around it: pictures, one story from the making, and its awards.', 'Two new parts about the man: Off the set, and Honours.']],
  ['1.1.0', '2026-12-29', ['Every film now opens with a title of its own: its own typeface and its own way of arriving. Zodiac is decoded from signs, Gone Girl loses its letters, Cliff Booth switches on as a neon sign.', 'The privacy notice names the twelve new typefaces.']],
  ['1.0.1', '2026-12-28', ['The Girl with the Dragon Tattoo: one caption corrected. The girl who vanished is the old man\'s great-niece.']],
  ['1.0.0', '2026-12-28', ['First version: thirteen films, each with its own scroll scene and its own sound.', 'A life in dates, the music videos, the television, the people he keeps working with, the filmography and what comes next.']],
];
const notes = $('#notes');
const verBtn = $('#ver');
if (verBtn && notes) {
  const block = ([v, d, lines]) => `<h3>${v} · ${d}</h3><ul>${lines.map((l) => `<li>${l}</li>`).join('')}</ul>`;
  verBtn.textContent = `Version ${VER} · what is new`;
  notes.innerHTML = `<form method="dialog"><button class="menu-x">Close</button></form><h2>What is new</h2>${block(NOTES[0])}${NOTES.length > 1 ? `<details><summary>Earlier versions</summary>${NOTES.slice(1).map(block).join('')}</details>` : ''}`;
  verBtn.addEventListener('click', () => notes.showModal());
  notes.addEventListener('click', (e) => { if (e.target === notes) notes.close(); });
}

// ---------- sound ----------
const soundBtn = $('#sound');
soundBtn.addEventListener('click', () => {
  const on = window.Sound.toggle();
  soundBtn.setAttribute('aria-pressed', String(on));
  soundBtn.textContent = on ? 'Sound on' : 'Sound off';
});

// ---------- split text into clipped units that rise ----------
const wrap = (cls, text, spec) => {
  const outer = document.createElement('span');
  const inner = document.createElement('span');
  outer.className = cls; inner.textContent = text; inner.dataset.fx = spec;
  outer.append(inner);
  return outer;
};
const splitText = (el, unit, specAt, cls = unit === 'char' ? 'roll' : 'word') => {
  let i = 0;
  const walk = (node) => [...node.childNodes].forEach((n) => {
    if (n.nodeType === 1) return walk(n);
    if (n.nodeType !== 3 || !n.textContent.trim()) return;
    const parts = unit === 'char' ? [...n.textContent] : n.textContent.split(/(\s+)/);
    n.replaceWith(...parts.map((t) => (/^\s+$/.test(t) || !t ? document.createTextNode(t) : wrap(cls, t, specAt(i++)))));
  });
  walk(el);
};

// ---------- canvas and DOM scenes ----------
// A scene that throws is switched off and reported once; the rest of the page keeps running.
const hooks = $$('[data-scene]').map((el) => ({ el, sc: window.SCENES[el.dataset.scene], st: {} })).filter((h) => h.sc);
const guard = (h, fn) => { if (h.dead) return; try { fn(); } catch (e) { h.dead = true; console.error(`scene ${h.el.dataset.scene}:`, e); } };
hooks.forEach((h) => {
  if (h.sc.len) h.el.style.setProperty('--len', `${h.sc.len}vh`);
  h.rest = +(h.el.dataset.rest ?? h.sc.rest ?? .5);
  guard(h, () => h.sc.init?.(h.el, h.st));
});
window.LIFE = { hooks, VER, NOTES }; // for the scripts in tools/

// An opener title is sized so that the whole title fits on one line.
$$('.op-title').forEach((t) => t.style.setProperty('--ch', t.dataset.ch || Math.max(6, t.textContent.trim().length)));

// ---------- the film titles ----------
// Every film opens with a title of its own: its own typeface (styles.css, .t-<name>) and its own way of arriving.
// The words stay in the page as plain text and in aria-label. When motion is on, the function named in data-title
// rebuilds the inside of the heading and gives its parts their scroll tracks; without motion the heading is just
// the words in the film's typeface. A title has arrived by about half way through its pinned opener, and leaves
// after .84.
const OUT = 'o 1 0 .84 .97';
// Letters become separate parts (.tc), but each word is first put in a box of its own (.wd), so that on a narrow
// screen a title can only break between words, never inside one.
const chars = (el, specAt) => {
  const walk = (node) => [...node.childNodes].forEach((n) => {
    if (n.nodeType === 1) return walk(n);
    if (n.nodeType !== 3 || !n.textContent.trim()) return;
    n.replaceWith(...n.textContent.split(/(\s+)/).map((t) => { if (!t.trim()) return document.createTextNode(t); const w = document.createElement('span'); w.className = 'wd'; w.textContent = t; return w; }));
  });
  walk(el);
  splitText(el, 'char', specAt, 'tc');
};
const SIGNS = ['<circle cx="5" cy="5" r="3.6"/><path d="M0 5h10"/>', '<path d="M1.4 8.6 5 1l3.6 7.6z"/>', '<path d="M1.8 1.8h6.4v6.4H1.8zM5 1.8v6.4"/>', '<path d="M1.4 6.4a3.6 3.6 0 0 1 7.2 0z"/>', '<path d="M1.4 1.4l7.2 7.2M8.6 1.4 1.4 8.6M1 5h8"/>', '<circle cx="5" cy="5" r="3.6"/><circle cx="5" cy="5" r="1"/>'];
const TITLES = {
  // Alien 3: stencilled letters cast one at a time, white-hot, then cooling.
  fury(el) { el.dataset.fx = OUT; chars(el, (i) => { const a = .06 + i * .05; return `y 90% 0% ${a} ${a + .16} out | o 0 1 ${a} ${a + .05} | b 4 1 ${a} ${a + .4} out`; }); },
  // Se7en: letters that turn up out of order and never sit still, as if scratched into the film by hand.
  seven(el) { el.dataset.fx = 'o 0 1 .05 .07 | o 1 0 .86 .88'; chars(el, (i) => { const a = .08 + [2, 0, 4, 1, 3][i % 5] * .05; return `o 0 1 ${a} ${a + .004} | y ${i % 2 ? -10 : 12}% 0% ${a} ${a + .12} out`; }); },
  // The Game: cards turned face up one by one, and turned away again at the end.
  game(el) { el.dataset.fx = OUT; chars(el, (i) => { const a = .06 + i * .05, z = .8 + i * .014; return `ry 90deg 0deg ${a} ${a + .1} out | ry 0deg -90deg ${z} ${z + .06} in | o 0 1 ${a} ${a + .01}`; }); },
  // Fight Club: a copy of a copy of a copy, closing up into one; later a single frame of the negative.
  soap(el) {
    const t = el.textContent.trim(), turn = 'r -5deg -2deg 0 .5 out';
    el.innerHTML = `<span class="cp0" data-fx="o 0 1 0 .06 | ${turn}">${t}</span>` + [1, 2, 3, 4].map((i) => { const o = (.62 - i * .12).toFixed(2); return `<span class="cp" aria-hidden="true" style="--i:${i}" data-fx="x ${i * 28}px 0px .04 .5 lin | y ${i * 17}px 0px .04 .5 lin | o 0 ${o} 0 .05 | o ${o} 0 .4 .5 | ${turn}">${t}</span>`; }).join('') + `<span class="blink" aria-hidden="true" data-fx="o 0 1 .62 .6201 | o 1 0 .636 .6361">${t}</span>`;
    el.dataset.fx = OUT;
  },
  // Panic Room: steel letters on a wall seen at an angle; a door goes up in front of them, and comes down.
  room(el) { el.dataset.fx = 'ry 38deg 12deg 0 .6 out | clip 100%_0%_0%_0% 0%_0%_0%_0% .06 .36 out | clip 0%_0%_0%_0% 100%_0%_0%_0% .84 .9 in'; },
  // Zodiac: six signs in blue felt pen that give way to typed letters, out of order.
  cipher(el) {
    const at = (i) => .16 + [3, 0, 5, 1, 4, 2][i % 6] * .06;
    el.dataset.fx = OUT; chars(el, (i) => `o 0 1 ${at(i)} ${at(i) + .03}`);
    $$('.tc', el).forEach((tc, i) => tc.insertAdjacentHTML('beforeend', `<svg class="sg" viewBox="0 0 10 10" aria-hidden="true" data-fx="o 0 1 ${.02 + i * .012} ${.04 + i * .012} | o 1 0 ${at(i)} ${at(i) + .03}">${SIGNS[i % 6]}</svg>`));
  },
  // Benjamin Button: written from its last letter to its first and seen in a mirror, then turned the right way.
  clock(el) {
    const big = $('.big', el), n = big.textContent.replace(/\s/g, '').length;
    el.dataset.fx = `sx -1 1 .26 .56 io | ${OUT}`; $('small', el).dataset.fx = 'o 0 1 .5 .6';
    chars(big, (i) => { const a = .03 + (n - 1 - i) * .014; return `o 0 1 ${a} ${a + .03} | r 30deg 0deg ${a} ${a + .14} out`; });
  },
  // The Social Network: typed into a search box, which lights up when the last letter is in.
  network(el) {
    const t = el.textContent.trim();
    el.innerHTML = `<span class="field"><span class="txt" data-fx="clip 0%_100%_0%_0% 0%_0%_0%_0% .1 .5 tick">${t}</span><i class="caret" aria-hidden="true" data-fx="x 0% 100% .1 .5 tick"></i><i class="ring" aria-hidden="true" data-fx="o 0 1 .52 .56"></i></span>`;
    el.dataset.fx = `o 0 1 0 .06 | ${OUT}`;
  },
  // The Girl with the Dragon Tattoo: drops of something cold and white that run together into letters.
  hedeby(el) { $('.ink', el).dataset.fx = 'bl 30px 0px .04 .56 out | o 0 1 0 .16 | ls .3em .04em .04 .56 out'; el.dataset.fx = OUT; },
  // Gone Girl: the whole title, quietly; then GIRL goes, a letter at a time.
  amy(el) { const gone = { 4: .46, 6: .54, 5: .62, 7: .7 }; el.dataset.fx = OUT; chars(el, (i) => { const g = gone[i]; return `o 0 1 .06 .2${g ? ` | o 1 0 ${g} ${g + .05} | y 0% -40% ${g} ${g + .1} in | bl 0px 8px ${g} ${g + .08}` : ''}`; }); },
  // Mank: a title card from 1940, opened like a camera's iris.
  mank(el) { el.dataset.fx = `clip 50%_50%_50%_50% 0%_0%_0%_0% .03 .4 out | ${OUT}`; },
  // The Killer: letters put down like shots, inside a sight that closes on them, over one line of pulse.
  killer(el) {
    el.dataset.fx = OUT; chars(el, (i) => { const a = .1 + i * .045; return `s 1.7 1 ${a} ${a + .05} out | o 0 1 ${a} ${a + .008}`; });
    el.insertAdjacentHTML('beforeend', '<svg class="scope" viewBox="-50 -50 100 100" aria-hidden="true" data-fx="s 2 1 0 .5 out | r 50deg 0deg 0 .5 out | o 0 .8 0 .12"><circle r="40"/><circle r="1.2"/><path d="M-48 0H-12M12 0H48M0-48V-12M0 12V48"/></svg><svg class="ecg" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="M0 30H230l9-24 12 46 10-38 8 16H600" data-fx="dash 100 0 .3 .74"/></svg>');
  },
  // Cliff Booth: a neon sign that stutters on, one tube after another.
  booth(el) {
    el.dataset.fx = `r -6deg -3deg 0 .6 out | ${OUT}`; $('small', el).dataset.fx = 'o 0 1 .04 .1';
    chars($('.big', el), (i) => { const a = .12 + i * .04; return `o 0 .6 ${a} ${a + .004} | o .6 .12 ${a + .012} ${a + .016} | o .12 1 ${a + .03} ${a + .034}`; });
  },
};

if (fx) {
  $$('.op-title[data-title]').forEach((el) => TITLES[el.dataset.title]?.(el));
  $$('[data-roll]').forEach((el) => splitText(el, 'char', (i) => `y 110% 0% ${.12 + i * .035} ${.3 + i * .035} out`));
  $$('[data-words]').forEach((el) => {
    const [a, b] = (el.dataset.words || '.08 .3').split(' ').map(Number);
    splitText(el, 'word', (i) => `y 110% 0% ${a + i * .008} ${b + i * .008} out`);
  });
  // The two logs: each row comes up in its turn, like a line being typed onto a list.
  $$('.log').forEach((lg) => {
    const rows = $$('.log-rows li', lg);
    rows.forEach((li, i) => { const a = .1 + (i / rows.length) * .74; li.dataset.fx = `o .1 1 ${a.toFixed(3)} ${(a + .025).toFixed(3)} | x -14px 0px ${a.toFixed(3)} ${(a + .05).toFixed(3)} out`; });
  });
  // Life: each event owns an equal slice of the pinned scene; its year rolls in digit by digit and rolls out.
  $$('.tl').forEach((tl) => {
    const evs = $$('.ev', tl);
    const n = evs.length;
    evs.forEach((ev, i) => {
      const a = i / n, b = (i + 1) / n, d = 1 / n;
      const tin = i ? `o 0 1 ${a} ${a + d * .1}` : '';
      const tout = i < n - 1 ? `o 1 0 ${b - d * .1} ${b}` : '';
      ev.dataset.fx = [tin, tout].filter(Boolean).join(' | ') || 'o 1 1 0 1';
      splitText($('.ev-y', ev), 'char', (k) => `y 110% 0% ${a + k * d * .06} ${a + d * .32 + k * d * .06} out${i < n - 1 ? ` | y 0% -110% ${b - d * .3 + k * d * .04} ${b - d * .08 + k * d * .04} in` : ''}`);
      $('.ev-t', ev).dataset.fx = `o 0 1 ${a + d * .15} ${a + d * .35} | y 40px 0px ${a + d * .15} ${a + d * .4} out`;
      $('.ev-f', ev).dataset.fx = `y 30vh 0vh ${a} ${a + d * .45} out | r ${i % 2 ? 4 : -4}deg 0deg ${a} ${a + d * .45} out${innerWidth > 860 ? ` | y 0vh -14vh ${a + d * .45} ${b} lin` : ''}`;
    });
  });
}

// ---------- scroll engine ----------
// data-fx="prop from to start end [ease] | …". Props: x y (any unit) s sx r rx ry (deg) o g b bl ls wd wg clip dash.
// Progress 0→1: inside a .scene = how far through the pinned scene; data-src="id" = that element's pass;
// otherwise the element's own pass, from its top touching the bottom of the screen to its bottom leaving the top.
const EASE = {
  lin: (t) => t,
  in: (t) => t * t * t,
  out: (t) => 1 - (1 - t) ** 3,
  io: (t) => (t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
  tick: (t) => Math.floor(t * 28) / 28,
};
const unitOf = (v) => { const m = /^(-?[\d.]+)([a-z%]*)$/.exec(v); return [parseFloat(m[1]), m[2]]; };
const items = fx ? $$('[data-fx]').map((el) => {
  const props = {};
  el.dataset.fx.split('|').forEach((track) => {
    const [prop, from, to, a, b, e = 'lin'] = track.trim().split(/\s+/);
    (props[prop] ||= []).push({ from: from.split('_').map(unitOf), to: to.split('_').map(unitOf), a: +a, b: +b, e: EASE[e] || EASE.lin });
  });
  Object.values(props).forEach((tracks) => tracks.sort((m, n) => m.a - n.a));
  const src = el.dataset.src ? document.getElementById(el.dataset.src) : el.closest('.scene') || el;
  return { el, props, src, last: '' };
}) : [];

const boxes = new Map();
const docTop = (el) => { let t = 0; for (let n = el; n; n = n.offsetParent) t += n.offsetTop; return t; };
const boxOf = (el) => {
  let b = boxes.get(el);
  if (!b) { b = { top: docTop(el), h: el.offsetHeight, pin: fx && el.classList.contains('scene') }; boxes.set(el, b); }
  return b;
};
let sy = scrollY;
const progressOf = (el) => {
  const b = boxOf(el);
  const vh = innerHeight;
  return b.pin ? (sy - b.top) / Math.max(1, b.h - vh) : (sy + vh - b.top) / (b.h + vh);
};
const valueAt = (tracks, p) => {
  let tr = tracks[0];
  for (const t of tracks) if (p >= t.a) tr = t;
  const k = tr.e(clamp01((p - tr.a) / (tr.b - tr.a || 1)));
  return tr.from.map(([f, fu], i) => {
    const [t, tu] = tr.to[i];
    return fu === tu ? `${+(f + (t - f) * k).toFixed(4)}${fu}` : `calc(${f}${fu} * ${(1 - k).toFixed(4)} + ${t}${tu} * ${k.toFixed(4)})`;
  });
};
function render() {
  items.forEach((it) => {
    const p = Math.min(1.1, Math.max(-0.1, progressOf(it.src)));
    const v = {};
    for (const prop in it.props) v[prop] = valueAt(it.props[prop], p);
    const key = JSON.stringify(v);
    if (key === it.last) return;
    it.last = key;
    const s = it.el.style;
    if (v.x || v.y || v.s || v.sx || v.r || v.rx || v.ry) {
      const sc = +(v.s?.[0] ?? 1);
      s.transform = `translate3d(${v.x?.[0] ?? 0}, ${v.y?.[0] ?? 0}, 0) rotateX(${v.rx?.[0] ?? '0deg'}) rotateY(${v.ry?.[0] ?? '0deg'}) rotate(${v.r?.[0] ?? '0deg'}) scale(${sc * +(v.sx?.[0] ?? 1)}, ${sc})`;
    }
    if (v.o) s.opacity = v.o[0];
    if (v.g || v.b || v.bl) s.filter = `grayscale(${v.g?.[0] ?? 0}) brightness(${v.b?.[0] ?? 1}) blur(${v.bl?.[0] ?? '0px'})`;
    if (v.wd || v.wg) s.fontVariationSettings = [v.wd && `'wdth' ${v.wd[0]}`, v.wg && `'wght' ${v.wg[0]}`].filter(Boolean).join(', ');
    if (v.ls) s.letterSpacing = v.ls[0];
    if (v.clip) s.clipPath = `inset(${v.clip.join(' ')})`;
    if (v.dash) s.strokeDashoffset = v.dash[0];
  });
}

// ---------- side label + timecode ----------
const side = $('#side');
const hudFilm = $('#hud-film');
const hudTc = $('#hud-tc');
const hudNote = $('#hud-note');
const tc = (sec) => { const s = Math.max(0, sec); return `${pad2(Math.floor(s / 3600))}:${pad2(Math.floor(s / 60) % 60)}:${pad2(Math.floor(s) % 60)}:${pad2(Math.floor((s % 1) * 24))}`; };
let cur;
function hud() {
  const mid = sy + innerHeight / 2;
  const c = sections.find((s) => { const b = boxOf(s); return mid >= b.top && mid < b.top + b.h; }) || sections[0];
  if (c !== cur) {
    cur = c;
    side.textContent = labelOf(c);
    window.Sound.chapter(c.dataset.sound);
  }
  if (c.classList.contains('chapter')) {
    const b = boxOf(c);
    const len = +c.dataset.min * 60;
    const q = clamp01((mid - b.top) / b.h);
    const rev = c.dataset.tc === 'rev';
    hudFilm.textContent = labelOf(c);
    hudTc.textContent = tc(rev ? len * (1 - q) : len * q);
    hudNote.textContent = rev ? '◀ inverted' : `of ${tc(len).slice(0, 8)}`;
  } else {
    const max = document.documentElement.scrollHeight - innerHeight;
    hudFilm.textContent = labelOf(c);
    hudTc.textContent = tc(minutes * 60 * clamp01(sy / Math.max(1, max)));
    hudNote.textContent = 'all films, end to end';
  }
}

// ---------- one loop: smoothed scroll, fx layers, HUD, visible scenes ----------
const active = new Set();
let raf = 0;
let drawn = null;
function loop(t) {
  raf = 0;
  if (fx) { sy += (scrollY - sy) * .2; if (Math.abs(scrollY - sy) < .5) sy = scrollY; } else sy = scrollY;
  if (sy !== drawn) { drawn = sy; render(); hud(); }
  active.forEach((h) => guard(h, () => h.sc.frame(Math.min(1.05, Math.max(-.05, progressOf(h.el))), t / 1000, h.el, h.st)));
  if (sy !== scrollY || active.size) raf = requestAnimationFrame(loop);
}
const kick = () => { raf ||= requestAnimationFrame(loop); };
const still = (h) => guard(h, () => h.sc.frame(h.rest, 0, h.el, h.st));
const io = new IntersectionObserver((es) => es.forEach((e) => {
  const h = hooks.find((k) => k.el === e.target);
  if (fx) { e.isIntersecting ? active.add(h) : active.delete(h); kick(); } else if (e.isIntersecting) still(h);
}), { rootMargin: '25% 0px' });
hooks.forEach((h) => io.observe(h.el));

const measure = () => {
  boxes.clear();
  drawn = null;
  if (!fx) hooks.forEach((h) => { if (h.el.getBoundingClientRect().bottom > 0) still(h); });
  kick();
};
addEventListener('scroll', kick, { passive: true });
addEventListener('resize', measure);
new ResizeObserver(measure).observe($('main'));
document.fonts.ready.then(measure);
measure();
