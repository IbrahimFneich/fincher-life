'use strict'; // so that a function declared in this file's block stays in the block
// The Further Mis-Adventures of Cliff Booth (2026). This scene is drawn from the film's premise and its year, 1977,
// and not from its scenes: what is known is that he tends bar, runs a movie theatre and fixes people's problems.
// Five shots in sunset violet, neon and smog, cut with dips to black:
//   1 The strip    night: a low open car cruising along a boulevard of neon signs and palms, hills behind
//   2 The theatre  a small cinema with a lit marquee, bulbs chasing round it; a man on a ladder changing the letters
//   3 The bar      a bar after closing: bottles lit from behind, a man wiping the counter; the wall phone rings
//   4 The stunt    daytime, a studio back lot: a camera on a crane, a ramp, and a car going off it into the air
//   5 The hills    dawn: the same open car climbing a road over the city, the grid of lights going out below
{
  let K;
  const NEON = sprite([[0, 'rgba(255,255,255,.55)'], [.4, 'rgba(255,255,255,.14)'], [1, 'rgba(255,255,255,0)']]);
  const SIGNS = [['MOTEL', '#ff5e7a'], ['LIQUOR', '#6ad0ff'], ['BAR', '#f0c24a'], ['DINER', '#7fe0a0'], ['RECORDS', '#c86fd8'], ['CAR WASH', '#ff9a4a']];

  // The car: long, low, the roof down, a driver with one arm on the door.
  function convertible(ctx, x, gy, s, col, lights) {
    ctx.fillStyle = col; poly(ctx, [[x - s * .5, gy - s * .05], [x - s * .5, gy - s * .17], [x - s * .22, gy - s * .19], [x + s * .08, gy - s * .19], [x + s * .46, gy - s * .15], [x + s * .5, gy - s * .05]]); ctx.fill();
    ctx.fillStyle = 'rgba(200,230,240,.35)'; poly(ctx, [[x + s * .06, gy - s * .19], [x + s * .12, gy - s * .28], [x + s * .14, gy - s * .28], [x + s * .1, gy - s * .19]]); ctx.fill();
    ctx.fillStyle = '#0a0608'; ctx.beginPath(); ctx.arc(x - s * .3, gy - s * .05, s * .07, 0, TAU); ctx.arc(x + s * .32, gy - s * .05, s * .07, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(x - s * .06, gy - s * .28, s * .045, 0, TAU); ctx.fill(); ctx.fillRect(x - s * .1, gy - s * .25, s * .08, s * .07);
    ctx.fillStyle = '#e8d0a0'; ctx.fillRect(x - s * .12, gy - s * .2, s * .1, s * .016);
    if (lights) { glow(ctx, x + s * .52, gy - s * .12, s * .4, [255, 240, 200], .5 * lights); ctx.fillStyle = '#c0261a'; ctx.fillRect(x - s * .5, gy - s * .15, s * .015, s * .04); }
  }
  const palm = (c, x, gy, s, col) => { c.strokeStyle = col; c.lineCap = 'round'; c.lineWidth = Math.max(1.5, s * .03); c.beginPath(); c.moveTo(x, gy); c.quadraticCurveTo(x + s * .06, gy - s * .5, x, gy - s); c.stroke(); c.lineWidth = Math.max(1, s * .016); for (let j = 0; j < 9; j++) { const a = -Math.PI / 2 + (j - 4) * .42; c.beginPath(); c.moveTo(x, gy - s); c.quadraticCurveTo(x + Math.cos(a) * s * .2, gy - s + Math.sin(a) * s * .2, x + Math.cos(a) * s * .3, gy - s + Math.sin(a) * s * .12 + s * .12); c.stroke(); } };

  function strip(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .74;
    K.still('dusk', (c) => { sky(c, w, h, [[0, '#0a0614'], [.6, '#4a1c4a'], [1, '#e0603a']], 0, gy); ridge(c, w, h, gy - m * .2, m * .2, 2, 4, '#160a1a'); for (let i = 0; i < 3; i++) { const x = w * (.2 + i * .3); c.fillStyle = '#160a1a'; c.fillRect(x, gy - m * .5, 2, m * .2); c.fillStyle = '#ff4a3a'; c.fillRect(x - 1, gy - m * .5, 4, 3); } c.fillStyle = '#0c0810'; c.fillRect(0, gy, w, h - gy); });
    // the far side of the street: low buildings, each with its sign; then palms; all sliding by
    const unit = Math.max(m * .5, w * .22), off = k * w * 1.4, i0 = Math.floor(off / unit);
    for (let i = i0 - 1; i < i0 + Math.ceil(w / unit) + 2; i++) {
      const x = i * unit - off, bh = m * (.14 + hash(i) * .12), [word, col] = SIGNS[((i % 6) + 6) % 6];
      ctx.fillStyle = '#120a14'; ctx.fillRect(x, gy - bh, unit * .84, bh);
      ctx.fillStyle = 'rgba(240,200,120,.5)'; ctx.fillRect(x + unit * .08, gy - bh * .5, unit * .3, bh * .3);
      const px = Math.max(11, unit * .5 / word.length), fl = hash(i + Math.floor(t * 3)) < .06 ? .3 : 1;
      ctx.globalAlpha = fl; ctx.drawImage(NEON, x + unit * .1, gy - bh - px * 3, unit * .64, px * 5); type(ctx, word, x + unit * .42, gy - bh - px * .5, px, col, { align: 'center' }); ctx.globalAlpha = 1;
      ctx.fillStyle = col; ctx.fillRect(x + unit * .14, gy - bh - px * .2, unit * .56, 2);
    }
    const pg = m * .7, po = (k * w * 2.2) % pg; for (let x = -po; x < w + pg; x += pg) palm(ctx, x, gy + m * .03, m * .56, '#06040a');
    // the road, wet with the colours, and the car
    ctx.fillStyle = 'rgba(255,200,120,.5)'; for (let x = -((k * w * 3) % (m * .3)); x < w; x += m * .3) ctx.fillRect(x, gy + m * .15, m * .12, 3);
    convertible(ctx, w * .44, gy + m * .12 + Math.sin(t * 7) * 1, m * .62, '#d9c23a', 1);
    K.still('v6', (c) => vign(c, w, h, .6));
  }

  // ---- 2. The theatre ----
  function theatre(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .82, cx = w / 2, bw = Math.min(m * 1.1, w * .8), my = h * .36, mh = m * .2;
    K.still('cinema', (c) => {
      sky(c, w, h, [[0, '#0a0614'], [1, '#2a1230']], 0, gy);
      c.fillStyle = '#1a0e1c'; c.fillRect(cx - bw / 2, h * .1, bw, gy - h * .1); c.fillStyle = '#c86fd8'; c.fillRect(cx - bw * .04, h * .02, bw * .08, my - h * .02); c.fillStyle = '#0c0810'; c.fillRect(0, gy, w, h - gy);
      // the marquee: a white light box that sticks out over the pavement, and the doors and the ticket booth under it
      c.fillStyle = '#f4ecd8'; poly(c, [[cx - bw * .46, my], [cx + bw * .46, my], [cx + bw * .4, my + mh], [cx - bw * .4, my + mh]]); c.fill();
      c.fillStyle = '#2a1a10'; for (let i = 0; i < 4; i++) c.fillRect(cx - bw * .34 + i * bw * .18, gy - m * .26, bw * .13, m * .26); c.fillStyle = '#f0c24a'; c.fillRect(cx - bw * .05, gy - m * .22, bw * .1, m * .22); c.fillStyle = '#1a0e1c'; c.fillRect(cx - bw * .035, gy - m * .19, bw * .07, m * .08);
    });
    glow(ctx, cx, my + mh, m * .7, [255, 220, 160], .22);
    // the letters: he is half way through putting up tonight's
    const words = ['OPEN ALL NIGHT', 'TWO FEATURES'], shown = seg(k, .05, .9) * (words[0].length + words[1].length), px = Math.min(mh * .34, bw * .8 / 14 * 1.5);
    type(ctx, words[0].slice(0, Math.floor(shown)), cx - words[0].length * px * .3, my + mh * .42, px, '#1a0e1c');
    type(ctx, words[1].slice(0, Math.max(0, Math.floor(shown) - words[0].length)), cx - words[1].length * px * .3, my + mh * .84, px, '#b3324c');
    // bulbs round the edge, running
    const n = 46; for (let i = 0; i < n; i++) { const u = i / n, on = (i + Math.floor(t * 8)) % 3 === 0, x = u < .5 ? mix(cx - bw * .46, cx + bw * .46, u * 2) : mix(cx + bw * .4, cx - bw * .4, (u - .5) * 2), y = u < .5 ? my : my + mh; ctx.fillStyle = on ? '#fff6d0' : '#8a6a2a'; ctx.beginPath(); ctx.arc(x, y, m * .008, 0, TAU); ctx.fill(); if (on) ctx.drawImage(NEON, x - m * .03, y - m * .03, m * .06, m * .06); }
    // him, on the ladder, a box of letters hung on it
    const all = words[0].length + words[1].length, lx = cx - bw * .3 + Math.min(1, shown / all) * bw * .56, s = m * .24;
    ctx.strokeStyle = '#06040a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(lx - s * .16, gy); ctx.lineTo(lx - s * .02, my + mh * .9); ctx.moveTo(lx + s * .28, gy); ctx.lineTo(lx + s * .12, my + mh * .9); for (let i = 1; i < 7; i++) { const u = i / 7; ctx.moveTo(mix(lx - s * .16, lx - s * .02, u), mix(gy, my + mh * .9, u)); ctx.lineTo(mix(lx + s * .28, lx + s * .12, u), mix(gy, my + mh * .9, u)); } ctx.stroke();
    human(ctx, lx + s * .05, my + mh + s * 1.05, s, { color: '#06040a' }); ctx.lineWidth = s * .06; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(lx + s * .1, my + mh + s * .26); ctx.lineTo(lx + s * .16, my + mh * .8); ctx.stroke();
    K.still('v6t', (c) => vign(c, w, h, .6));
  }

  // ---- 3. The bar ----
  function bar(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .86, cy = fy - m * .28, ring = seg(k, .4, 1), px = w * .82, py = h * .36;
    K.still('bar', (c) => {
      sky(c, w, h, [[0, '#0c0610'], [1, '#1e0e1c']]); c.fillStyle = '#080408'; c.fillRect(0, fy, w, h - fy);
      // the back bar: three shelves of bottles with the light behind them
      c.fillStyle = '#e0803a'; c.fillRect(w * .08, h * .2, w * .58, h * .3);
      for (let r = 0; r < 3; r++) { c.fillStyle = '#0c0610'; c.fillRect(w * .08, h * (.3 + r * .1) - 3, w * .58, 5); for (let x = w * .09, i = 0; x < w * .65; i++) { const bw2 = m * (.018 + hash(r * 9 + i) * .012), bh2 = h * (.05 + hash(r * 5 + i * 3) * .035); c.fillStyle = ['rgba(40,20,10,.85)', 'rgba(20,50,30,.8)', 'rgba(70,30,20,.8)', 'rgba(10,10,20,.85)'][Math.floor(hash(i + r * 13) * 4)]; c.fillRect(x, h * (.3 + r * .1) - 3 - bh2, bw2, bh2); c.fillRect(x + bw2 * .32, h * (.3 + r * .1) - 3 - bh2 * 1.4, bw2 * .36, bh2 * .4); x += bw2 * 1.5; } }
      c.fillStyle = '#0c0610'; c.fillRect(w * .08 - 6, h * .2 - 6, w * .58 + 12, 8);
      // the counter, stools, a row of taps
      c.fillStyle = '#2a140e'; c.fillRect(0, cy, w, m * .04); c.fillStyle = '#140a08'; c.fillRect(0, cy + m * .04, w, fy - cy);
      for (let i = 0; i < 6; i++) { const x = w * (.1 + i * .16); c.fillStyle = '#080408'; c.fillRect(x - 2, cy + m * .12, 4, fy - cy - m * .12); c.beginPath(); c.ellipse(x, cy + m * .12, m * .045, m * .012, 0, 0, TAU); c.fill(); }
      c.fillStyle = '#c9a85a'; for (let i = 0; i < 3; i++) c.fillRect(w * .34 + i * m * .05, cy - m * .07, m * .012, m * .07);
      // the telephone, on the wall at the end
      c.fillStyle = '#b3324c'; c.fillRect(px - m * .04, py, m * .08, m * .13); c.fillStyle = '#080408'; c.beginPath(); c.arc(px, py + m * .075, m * .025, 0, TAU); c.fill(); c.fillRect(px - m * .05, py - m * .012, m * .1, m * .024);
    });
    glow(ctx, w * .37, h * .35, m * .6, [224, 128, 58], .18);
    // him, behind the counter, wiping it; he stops and looks round when it rings
    const s = m * .42, x = w * mix(.3, .5, smooth(seg(k, 0, .5))) + (ring > 0 ? 0 : Math.sin(t * 3) * m * .02);
    human(ctx, x, cy + s * .42, s, { color: '#06040a', dir: ring > 0 ? 1 : -1 });
    ctx.strokeStyle = '#06040a'; ctx.lineWidth = s * .06; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + s * .08, cy + s * .42 - s * .78); ctx.lineTo(x + s * .22 + (ring > 0 ? 0 : Math.sin(t * 3) * s * .1), cy - 2); ctx.stroke(); ctx.fillStyle = '#e8d0a0'; ctx.fillRect(x + s * .16 + (ring > 0 ? 0 : Math.sin(t * 3) * s * .1), cy - 5, s * .14, 5);
    ctx.fillStyle = '#2a140e'; ctx.fillRect(0, cy, w, m * .012);
    if (ring > 0 && Math.floor(t * 1.2) % 2 === 0) { ctx.strokeStyle = 'rgba(255,120,150,.8)'; ctx.lineWidth = 2; for (let i = 0; i < 3; i++) { const r = m * (.07 + i * .03 + ((t * 2.4) % 1) * .03); ctx.beginPath(); ctx.arc(px, py + m * .04, r, -2.2, -.9); ctx.stroke(); ctx.beginPath(); ctx.arc(px, py + m * .04, r, Math.PI + .9 - Math.PI, Math.PI + 2.2 - Math.PI + .0001); ctx.stroke(); } }
    K.still('v7', (c) => vign(c, w, h, .7));
  }

  // ---- 4. The stunt ----
  function stunt(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .78;
    K.still('lot', (c) => {
      sky(c, w, h, [[0, '#7aa6c8'], [1, '#f0d8b0']], 0, gy); ridge(c, w, h, gy - m * .1, m * .12, 3, 6, '#b9a58a');
      // sound stages, like big sheds with numbers on them
      for (let i = 0; i < 3; i++) { const x = w * (.02 + i * .34); c.fillStyle = ['#e0d6c0', '#d2c8b2', '#e6dcc8'][i]; c.fillRect(x, gy - m * .36, w * .28, m * .36); c.beginPath(); c.moveTo(x, gy - m * .36); c.quadraticCurveTo(x + w * .14, gy - m * .46, x + w * .28, gy - m * .36); c.fill(); type(c, String(7 + i * 2), x + w * .14, gy - m * .2, m * .09, 'rgba(60,50,40,.5)', { align: 'center' }); c.fillStyle = '#5c5246'; c.fillRect(x + w * .1, gy - m * .12, w * .08, m * .12); }
      c.fillStyle = '#a89a84'; c.fillRect(0, gy, w, h - gy);
      // the ramp, and where it is meant to come down
      c.fillStyle = '#5c5246'; poly(c, [[w * .3, gy], [w * .46, gy - m * .1], [w * .46, gy]]); c.fill(); c.fillStyle = '#c9803a'; for (let i = 0; i < 5; i++) c.fillRect(w * (.74 + i * .03), gy - m * .05, w * .026, m * .05);
    });
    // the camera on its crane, following the car, and the crew
    const jump = seg(k, .3, .75), run = seg(k, 0, .3), cx = jump > 0 ? w * mix(.46, .86, jump) : w * mix(-.1, .46, run), cyy = jump > 0 ? gy - m * .1 - Math.sin(jump * Math.PI) * m * .26 : gy - run * m * .1 * (run > .7 ? (run - .7) / .3 : 0), ang = jump > 0 ? mix(-.4, .5, jump) : run > .7 ? -.36 * (run - .7) / .3 : 0;
    const kx = w * .16, ky = gy - m * .46, aim = Math.atan2(cyy - ky, cx - kx);
    ctx.strokeStyle = '#2a241e'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(w * .08, gy); ctx.lineTo(w * .1, gy - m * .2); ctx.lineTo(kx, ky); ctx.stroke(); ctx.fillStyle = '#2a241e'; ctx.fillRect(w * .05, gy - m * .03, w * .07, m * .03);
    ctx.save(); ctx.translate(kx, ky); ctx.rotate(aim); ctx.fillRect(-m * .03, -m * .02, m * .07, m * .04); ctx.fillRect(m * .04, -m * .012, m * .03, m * .024); ctx.restore();
    [.2, .24, .62, .66, .7].forEach((x, i) => human(ctx, w * x, gy + m * .02 + (i % 2) * m * .02, m * .15, { color: '#2a241e', dir: x < .5 ? 1 : -1 }));
    ctx.save(); ctx.translate(cx, cyy); ctx.rotate(ang); car(ctx, 0, m * .03, m * .34, { color: '#b3324c', glass: 'rgba(30,30,40,.7)' }); ctx.restore();
    if (k > .75) { const d = seg(k, .75, 1); for (let i = 0; i < 8; i++) { const s = m * (.08 + d * .2 + i * .02); ctx.globalAlpha = .4 * (1 - d); ctx.drawImage(NEON, w * .86 - i * m * .03 - s / 2, gy - s * .6, s, s); } ctx.globalAlpha = 1; }
  }

  // ---- 5. The hills ----
  function hills(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .6, dawn = smooth(k);
    sky(ctx, w, h, [[0, rgba(mixc([10, 6, 22], [90, 120, 170], dawn))], [1, rgba(mixc([200, 80, 60], [250, 214, 160], dawn))]], 0, gy);
    glow(ctx, w * .7, gy, m * (.3 + dawn * .5), [255, 200, 130], .5 + dawn * .3);
    // the city: a flat grid of lights all the way to the horizon, going out as the day comes
    ctx.fillStyle = rgba(mixc([12, 8, 18], [120, 110, 120], dawn)); ctx.fillRect(0, gy, w, h - gy);
    ctx.fillStyle = `rgba(255,214,140,${(.8 * (1 - dawn * .9)).toFixed(3)})`;
    for (let r = 0; r < 16; r++) { const u = Math.pow((r + 1) / 16, 1.8), y = gy + u * (h - gy) * .7, step = m * (.012 + u * .06); for (let x = (r % 2) * step * .5; x < w; x += step) if (hash(r * 91 + Math.round(x / step)) > .3 + dawn * .5) ctx.fillRect(x, y, 2 + u * 2, 1.5 + u); }
    // the road up the ridge, and the car on it
    ctx.fillStyle = '#08050a'; ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, h * .86); ctx.quadraticCurveTo(w * .4, h * .8, w, h * .56); ctx.lineTo(w, h); ctx.fill();
    const u = mix(.1, .82, k), rx = w * u, ry = h * (.86 - .06 * (u / .4 > 1 ? 1 : u / .4)) - Math.max(0, u - .4) * h * .44 + Math.max(0, u - .4) * Math.max(0, u - .4) * h * 0;
    const yy = (1 - u) * (1 - u) * h * .86 + 2 * u * (1 - u) * h * .8 + u * u * h * .56;
    ctx.save(); ctx.translate(rx, yy + m * .012); ctx.rotate(-.22 - u * .16); convertible(ctx, 0, 0, m * .34, '#d9c23a', 1 - dawn); ctx.restore(); void ry;
    for (let i = 0; i < 4; i++) palm(ctx, w * (.06 + i * .26), h * (.9 - i * .07), m * .3, '#08050a');
    const out = seg(k, .92, 1); if (out > 0) { ctx.fillStyle = `rgba(0,0,0,${out.toFixed(3)})`; ctx.fillRect(0, 0, w, h); }
  }

  SCENES.booth = {
    len: 900,
    rest: .08,
    init(el, st) {
      K = st.k = kit(el, {
        label: 'An open car cruising a boulevard of neon signs at night; a small cinema with a lit marquee and a man on a ladder changing its letters; a man behind a bar as the wall telephone rings; a car leaving a ramp on a studio lot in front of a film crew; the open car climbing into the hills at dawn above a grid of city lights.',
        kicker: '1977',
        beats: [
          [.01, .19, 'Hollywood, 1977. Eight years on, Cliff Booth no longer doubles for anyone.'],
          [.21, .39, 'He tends bar, and he runs a movie theatre.'],
          [.41, .59, 'And he fixes problems that cannot go to the police. The telephone rings: the agent of a television star.'],
          [.61, .79, 'The star is proud of doing his own stunts.'],
          [.81, .97, 'Written by Quentin Tarantino, directed by David Fincher. This scene shows the film\'s year and its premise, not its scenes.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .2, strip], [.2, .4, theatre], [.4, .6, bar], [.6, .8, stunt], [.8, 1, hills]]);
      if (cross(st, 'ring', p, .5) && Sound.live()) { const c = Sound.ctx.currentTime; for (let i = 0; i < 2; i++) for (let j = 0; j < 14; j++) Sound.blip(Sound.master, j % 2 ? 1400 : 1700, 1500, .03, .05, 'sine', c + i * 1.1 + j * .045); }
      st.k.beat(p);
    },
  };

  // A warm night with the roof down: an engine idling low, and the city a long way off.
  Sound.beds.booth = function () {
    return this.bed(1, (k) => {
      const lp = k.filter('lowpass', 180, .8); k.osc('sawtooth', 41.2, .1, lp); k.osc('sine', 82.4, .03);
      const [, f] = k.noise('bandpass', 700, .5, .02); k.lfo(f.frequency, .06, 200);
    });
  };
}
