'use strict'; // so that a function declared in this file's block stays in the block
// Gone Girl (2014). Five shots; the first and fourth are in flat daylight, the others at night:
//   1 The door     a big house on a quiet street, a hot morning: a man walks up from his car to a front door that is
//                  standing open; a cat sits on the step
//   2 The vigil    night in a park: a crowd with candles, a board with the outline of a woman's head on it and the
//                  word MISSING, television vans, flashes; a man at a microphone
//   3 The diary    a diary open on a bed, seen from above: line after line writes itself, with a pen that has a
//                  pink feather on the end
//   4 The road     the same days, somewhere else: a small car on a highway through fields, the window down, and
//                  pens going out of it one at a time
//   5 The return   night, the house again, a lawn full of cameras: a car stops, she walks up the path, he comes
//                  out, and she falls into his arms in the flashes
{
  let K;
  const FLASH = sprite([[0, 'rgba(255,255,255,.95)'], [.3, 'rgba(230,240,255,.4)'], [1, 'rgba(230,240,255,0)']]);
  const R = rng(55), LINES = Array.from({ length: 22 }, () => ({ len: .5 + R() * .5, seed: R() * 99 }));

  // The Dunne house: two floors, a wide porch, a garage, a lawn. night dims it and lights two windows.
  function home(c, w, h, m, gy, night) {
    const cx = w * .56, bw = Math.min(m * .9, w * .62), bh = m * .46, wall = night ? '#1a1e22' : '#d9d6cc', trim = night ? '#0c0f12' : '#f4f2ec', roofc = night ? '#0a0c0e' : '#5c5a56';
    c.fillStyle = wall; c.fillRect(cx - bw / 2, gy - bh, bw, bh); c.fillRect(cx + bw / 2, gy - bh * .52, bw * .34, bh * .52);
    c.fillStyle = roofc; poly(c, [[cx - bw * .54, gy - bh], [cx - bw * .3, gy - bh * 1.3], [cx + bw * .3, gy - bh * 1.3], [cx + bw * .54, gy - bh]]); c.fill(); poly(c, [[cx + bw * .48, gy - bh * .52], [cx + bw * .67, gy - bh * .74], [cx + bw * .87, gy - bh * .52]]); c.fill();
    for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) { if (r === 1 && i === 1) continue; const x = cx - bw * .4 + i * bw * .26; c.fillStyle = trim; c.fillRect(x - bw * .055, gy - bh * (.86 - r * .46) - 3, bw * .11 + 0, bh * .26 + 6); c.fillStyle = night ? (hash(r * 4 + i) < .34 ? '#e6c27a' : '#07090b') : '#8f9aa0'; c.fillRect(x - bw * .045, gy - bh * (.86 - r * .46), bw * .09, bh * .26); }
    c.fillStyle = trim; c.fillRect(cx - bw * .52, gy - bh * .46, bw * .7, m * .014); for (let i = 0; i < 4; i++) c.fillRect(cx - bw * .5 + i * bw * .22, gy - bh * .46, m * .014, bh * .46);
    c.fillStyle = night ? '#07090b' : '#3a3e42'; c.fillRect(cx + bw * .54, gy - bh * .36, bw * .26, bh * .36);
    return { cx, bw, bh, dx: cx - bw * .14 };
  }

  function door(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .72;
    let H;
    K.still('day', (c) => {
      sky(c, w, h, [[0, '#a9c0d2'], [1, '#e6e9e4']], 0, gy);
      c.fillStyle = '#5a7a4a'; for (let i = 0; i < 8; i++) { c.beginPath(); c.ellipse(w * (i / 7), gy - m * .3, m * .2, m * .24, 0, 0, TAU); c.fill(); }
      H = home(c, w, h, m, gy, false);
      c.fillStyle = '#7a9a5a'; c.fillRect(0, gy, w, h - gy); c.fillStyle = '#c9c6bc'; poly(c, [[H.dx - m * .03, gy], [H.dx + m * .03, gy], [H.dx + m * .1, h], [H.dx - m * .1, h]]); c.fill(); poly(c, [[H.cx + H.bw * .54, gy], [H.cx + H.bw * .8, gy], [w * 1.05, h], [H.cx + H.bw * .6, h]]); c.fill();
      c.fillStyle = '#8fae6a'; for (let i = 0; i < 12; i++) c.fillRect(0, gy + (h - gy) * (i / 12), w, 2);
    });
    const cx = w * .56, bw = Math.min(m * .9, w * .62), bh = m * .46, dx = cx - bw * .14;
    // the door: open, and nothing but dark inside
    ctx.fillStyle = '#0c0e10'; ctx.fillRect(dx - bw * .045, gy - bh * .4, bw * .09, bh * .4); ctx.fillStyle = '#7a2a22'; poly(ctx, [[dx + bw * .045, gy - bh * .4], [dx + bw * .085, gy - bh * .37], [dx + bw * .085, gy - bh * .01], [dx + bw * .045, gy]]); ctx.fill();
    // the cat, on the step, tail going
    const cx2 = dx - bw * .1, s = m * .05; ctx.fillStyle = '#c9803a'; ctx.beginPath(); ctx.ellipse(cx2, gy - s * .5, s * .5, s * .5, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(cx2 + s * .2, gy - s * 1.1, s * .3, 0, TAU); ctx.fill(); poly(ctx, [[cx2 + s * .02, gy - s * 1.3], [cx2 + s * .1, gy - s * 1.6], [cx2 + s * .2, gy - s * 1.35]]); ctx.fill(); poly(ctx, [[cx2 + s * .22, gy - s * 1.35], [cx2 + s * .34, gy - s * 1.6], [cx2 + s * .4, gy - s * 1.3]]); ctx.fill();
    ctx.strokeStyle = '#c9803a'; ctx.lineWidth = s * .14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx2 - s * .4, gy - s * .2); ctx.quadraticCurveTo(cx2 - s * 1.1, gy - s * .2, cx2 - s * (1 + .2 * Math.sin(t * 2)), gy - s * .9); ctx.stroke();
    // his car in the drive, and him walking up to the door, and stopping
    car(ctx, cx + bw * .74, gy + m * .2, m * .46, { color: '#2a3a4a', dir: -1, glass: 'rgba(200,220,235,.5)' });
    const go = smooth(seg(k, .05, .75)), hx = mix(cx + bw * .5, dx + m * .01, go), hy = mix(gy + m * .2, gy + m * .01, go), hs = m * mix(.3, .22, go);
    ctx.fillStyle = 'rgba(40,60,40,.3)'; ctx.beginPath(); ctx.ellipse(hx + hs * .2, hy, hs * .3, hs * .04, 0, 0, TAU); ctx.fill();
    human(ctx, hx, hy, hs, { color: '#1c2630', walk: go < 1 ? go * 9 : null, dir: -1 });
  }

  // ---- 2. The vigil ----
  function vigil(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .7, bx = w * .5, bw = Math.min(m * .5, w * .44), bh = bw * 1.1;
    K.still('park', (c) => {
      sky(c, w, h, [[0, '#04060c'], [1, '#141c2c']], 0, gy);
      c.fillStyle = '#080c12'; for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(w * (i / 8), gy - m * .26, m * .2, m * .26, 0, 0, TAU); c.fill(); }
      c.fillStyle = '#0a0e12'; c.fillRect(0, gy, w, h - gy);
      // the stage, and the board: the outline of a head, long hair, no face
      c.fillStyle = '#12161c'; c.fillRect(bx - bw * .9, gy - m * .06, bw * 1.8, m * .06);
      c.fillStyle = '#e9e6de'; c.fillRect(bx - bw / 2, gy - m * .08 - bh, bw, bh);
      const by = gy - m * .08 - bh;
      c.fillStyle = '#b08d4c'; c.beginPath(); c.ellipse(bx, by + bh * .4, bw * .24, bh * .27, 0, 0, TAU); c.fill(); c.fillRect(bx - bw * .24, by + bh * .4, bw * .48, bh * .3);
      c.fillStyle = '#3a4650'; poly(c, [[bx - bw * .36, by + bh * .82], [bx - bw * .2, by + bh * .62], [bx + bw * .2, by + bh * .62], [bx + bw * .36, by + bh * .82]]); c.fill();
      c.fillStyle = '#e6d0b8'; c.fillRect(bx - bw * .05, by + bh * .56, bw * .1, bh * .09); c.beginPath(); c.ellipse(bx, by + bh * .43, bw * .14, bh * .18, 0, 0, TAU); c.fill();
      c.fillStyle = '#b08d4c'; c.beginPath(); c.ellipse(bx, by + bh * .3, bw * .15, bh * .07, 0, Math.PI, 0); c.fill();
      type(c, 'MISSING', bx, gy - m * .08 - bh * .05, bw * .17, '#b3324c', { align: 'center' });
      // two vans, each with a mast and a dish
      for (const sd of [-1, 1]) { const x = bx + sd * w * .38; car(c, x, gy + m * .02, m * .36, { van: true, color: '#c9cdd2', dir: -sd, glass: 'rgba(20,30,40,.7)' }); c.fillStyle = '#c9cdd2'; c.fillRect(x - 2, gy - m * .44, 4, m * .3); c.beginPath(); c.ellipse(x + sd * m * .02, gy - m * .46, m * .045, m * .02, -sd * .5, 0, TAU); c.fill(); }
    });
    glow(ctx, bx, gy - m * .5, m * .7, [230, 236, 250], .16);
    human(ctx, bx - bw * .72, gy - m * .06, m * .2, { color: '#05070a' }); ctx.fillStyle = '#05070a'; ctx.fillRect(bx - bw * .62, gy - m * .22, 2, m * .16);
    // the crowd, each with a candle
    for (let i = 0; i < 60; i++) { const d = hash(i * 3), x = w * hash(i), y = gy + (.06 + d * .95) * (h - gy), s = m * (.11 + d * .16); human(ctx, x, y, s, { color: d > .55 ? '#020304' : '#0b1016', coat: hash(i + 1) > .5 ? .6 : .1 }); const fl = .7 + .3 * Math.sin(t * 6 + i * 2.3); ctx.globalAlpha = fl; ctx.drawImage(FLASH, x + s * .16 - s * .1, y - s * .6 - s * .1, s * .2, s * .2); ctx.globalAlpha = 1; ctx.fillStyle = '#f0c060'; ctx.fillRect(x + s * .15, y - s * .62, s * .02, s * .05); }
    // flashes going off at random along the front
    for (let i = 0; i < 5; i++) { const beat = Math.floor(t * 2.6 + i * .37), on = (t * 2.6 + i * .37) % 1 < .14; if (!on) continue; const x = w * hash(beat * 7 + i), y = gy + (h - gy) * hash(beat * 3 + i) * .5, s = m * .22; ctx.drawImage(FLASH, x - s, y - s, s * 2, s * 2); }
    K.still('v6', (c) => vign(c, w, h, .6));
  }

  // ---- 3. The diary ----
  function diary(ctx, w, h, k, t) {
    const m = Math.min(w, h), pw = Math.min(w * .44, h * .56), ph = pw * 1.36, cx = w / 2, cy = h * .47;
    K.still('bed', (c) => {
      c.fillStyle = '#c9c3c0'; c.fillRect(0, 0, w, h); for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(120,110,116,${.04 + hash(i) * .06})`; c.beginPath(); c.ellipse(w * hash(i + 3), h * hash(i + 7), m * (.2 + hash(i + 9) * .3), m * .02, hash(i + 5) * 3, 0, TAU); c.fill(); }
      c.save(); c.translate(cx, cy); c.rotate(-.04); c.fillStyle = 'rgba(60,40,50,.3)'; c.fillRect(-pw + 8, -ph / 2 + 10, pw * 2, ph); c.fillStyle = '#7a2a3a'; c.fillRect(-pw - 6, -ph / 2 - 6, pw * 2 + 12, ph + 12);
      c.fillStyle = '#f6f1e6'; c.fillRect(-pw, -ph / 2, pw * 2, ph); c.fillStyle = 'rgba(120,110,100,.25)'; c.fillRect(-2, -ph / 2, 4, ph);
      c.strokeStyle = 'rgba(120,150,190,.35)'; c.lineWidth = 1; c.beginPath(); for (let r = 0; r < 12; r++) { const y = -ph * .4 + r * ph * .07; c.moveTo(-pw * .92, y); c.lineTo(-pw * .08, y); c.moveTo(pw * .08, y); c.lineTo(pw * .92, y); } c.stroke(); c.restore();
    });
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(-.04);
    const wr = seg(k, .04, .96) * LINES.length; let tipx = -pw * .92, tipy = -ph * .4;
    ctx.strokeStyle = '#2a3a7a'; ctx.lineWidth = Math.max(1.2, pw * .006); ctx.lineCap = ctx.lineJoin = 'round';
    LINES.forEach((L, i) => {
      const a = c01(wr - i); if (a <= 0) return;
      const pg = i < 11 ? 0 : 1, r = i % 11, x0 = pg ? pw * .08 : -pw * .92, y = -ph * .4 + (r + 1) * ph * .07 - ph * .012, len = pw * .84 * L.len * a;
      ctx.beginPath(); for (let x = 0; x <= len; x += 3) { const yy = y + (noise1(x * .16 + L.seed) - .5) * ph * .036 * (noise1(x * .03 + L.seed * 2) > .28 ? 1 : 0); x ? ctx.lineTo(x0 + x, yy) : ctx.moveTo(x0 + x, yy); } ctx.stroke();
      if (a < 1) { tipx = x0 + len; tipy = y; }
    });
    // the pen, with its feather
    if (wr < LINES.length) { ctx.save(); ctx.translate(tipx, tipy); ctx.rotate(-.9 + Math.sin(t * 14) * .04); ctx.fillStyle = '#e88ab0'; ctx.fillRect(0, -pw * .012, pw * .5, pw * .024); ctx.fillStyle = '#2a3a7a'; poly(ctx, [[0, -pw * .012], [-pw * .03, 0], [0, pw * .012]]); ctx.fill(); ctx.fillStyle = '#f4a8c8'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(pw * (.5 + hash(i) * .08), (hash(i + 3) - .5) * pw * .1, pw * .06, pw * .016, hash(i + 5) * 3 + Math.sin(t * 5 + i) * .2, 0, TAU); ctx.fill(); } ctx.restore(); }
    ctx.restore();
    K.still('v4', (c) => vign(c, w, h, .4));
  }

  // ---- 4. The road ----
  function road(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .6, ry = gy + (h - gy) * .46;
    K.still('fields', (c) => { sky(c, w, h, [[0, '#7fa6cc'], [1, '#e2e8e2']], 0, gy); for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(255,255,255,.75)'; c.beginPath(); c.ellipse(w * (.08 + i * .19), h * (.14 + hash(i) * .22), m * (.12 + hash(i + 3) * .1), m * .03, 0, 0, TAU); c.fill(); } const g = c.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#b9a84a'); g.addColorStop(1, '#6a7a34'); c.fillStyle = g; c.fillRect(0, gy, w, h - gy); c.fillStyle = '#4a4c50'; c.fillRect(0, ry - m * .012, w, m * .09); });
    const off = (k * w * 2.4);
    ctx.fillStyle = 'rgba(240,232,190,.8)'; for (let x = -(off % (m * .22)); x < w; x += m * .22) ctx.fillRect(x, ry + m * .03, m * .1, 3);
    ctx.strokeStyle = '#3a3428'; ctx.lineWidth = 2; for (let x = -(off * .5 % (m * .5)); x < w + m * .5; x += m * .5) { ctx.beginPath(); ctx.moveTo(x, gy + m * .01); ctx.lineTo(x, gy - m * .22); ctx.moveTo(x - m * .04, gy - m * .2); ctx.lineTo(x + m * .04, gy - m * .2); ctx.stroke(); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x - m * .04, gy - m * .2); ctx.quadraticCurveTo(x + m * .21, gy - m * .16, x + m * .46, gy - m * .2); ctx.stroke(); ctx.lineWidth = 2; }
    const cx = w * .56, s = m * .4, bob = Math.sin(t * 9) * 1.5;
    car(ctx, cx, ry + m * .04 + bob, s, { color: '#8fa0aa', glass: 'rgba(30,40,50,.75)' });
    ctx.fillStyle = '#e6d0b0'; ctx.fillRect(cx - s * .06, ry + m * .04 + bob - s * .2, s * .12, s * .025); ctx.fillStyle = '#d9b86a'; ctx.beginPath(); ctx.arc(cx + s * .02, ry + m * .04 + bob - s * .22, s * .035, 0, TAU); ctx.fill();
    // the pens: out of the window, one after another, turning over in the air
    for (let i = 0; i < 6; i++) { const u = (k - .1 - i * .14) / .16; if (u < 0 || u > 1) continue; const x = cx - s * .1 - u * w * .5, y = ry + m * .04 - s * .2 - Math.sin(u * Math.PI * .8) * m * .12 + u * u * m * .2; ctx.save(); ctx.translate(x, y); ctx.rotate(u * 14); ctx.fillStyle = ['#e88ab0', '#2a3a7a', '#b3324c', '#3a8a5a', '#e0a030', '#111'][i]; ctx.fillRect(-m * .022, -2, m * .044, 4); ctx.restore(); }
  }

  // ---- 5. The return ----
  function back(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .72;
    K.still('night', (c) => {
      sky(c, w, h, [[0, '#03050a'], [1, '#101826']], 0, gy); c.fillStyle = '#070b10'; for (let i = 0; i < 8; i++) { c.beginPath(); c.ellipse(w * (i / 7), gy - m * .3, m * .2, m * .24, 0, 0, TAU); c.fill(); }
      const H = home(c, w, h, m, gy, true);
      c.fillStyle = '#0a1210'; c.fillRect(0, gy, w, h - gy); c.fillStyle = '#1a2026'; poly(c, [[H.dx - m * .03, gy], [H.dx + m * .03, gy], [H.dx + m * .1, h], [H.dx - m * .1, h]]); c.fill();
      c.fillStyle = '#e6c27a'; c.fillRect(H.dx - H.bw * .045, gy - H.bh * .4, H.bw * .09, H.bh * .4);
    });
    const cx = w * .56, bw = Math.min(m * .9, w * .62), bh = m * .46, dx = cx - bw * .14;
    glow(ctx, dx, gy - bh * .3, m * .3, [255, 214, 150], .3);
    // the cameras, on the lawn to the left, and their lights going off
    for (let i = 0; i < 16; i++) { const d = hash(i * 3), x = w * (.02 + hash(i) * .3), y = gy + (.2 + d * .8) * (h - gy), s = m * (.16 + d * .1); human(ctx, x, y, s, { color: '#020304', dir: 1, coat: .2 }); ctx.fillStyle = '#020304'; ctx.fillRect(x + s * .08, y - s * .86, s * .16, s * .09); }
    const arrive = smooth(seg(k, .02, .3)), walk = seg(k, .32, .66), meet = seg(k, .66, .8);
    car(ctx, w * mix(1.3, .86, arrive), gy + m * .22, m * .46, { color: '#05080c', dir: -1, lights: 1 - seg(k, .3, .4) });
    // him, out of the door and down the path; her, up it, in something pale and thin
    const sx = mix(w * .8, dx + m * .08, smooth(walk)), sy = mix(gy + m * .2, gy + m * .1, smooth(walk)), hx = mix(dx, dx - m * .0, 1), hy = mix(gy, gy + m * .1, smooth(seg(k, .5, .68)));
    if (k > .3) { const fall = smooth(meet); ctx.save(); ctx.translate(sx - fall * m * .05, sy); ctx.rotate(-fall * .35); human(ctx, 0, 0, m * .23, { color: '#f0e9e2', coat: .9, dir: -1, walk: walk < 1 ? walk * 7 : null }); ctx.restore(); }
    if (k > .46) human(ctx, hx, hy, m * .25, { color: '#11161c', dir: 1, walk: k < .68 ? k * 20 : null });
    const n = k > .3 ? 7 : 2;
    for (let i = 0; i < n; i++) { const beat = Math.floor(t * 4 + i * .29), on = (t * 4 + i * .29) % 1 < .16; if (!on) continue; const x = w * (.04 + hash(beat * 5 + i) * .3), y = gy + (h - gy) * (.1 + hash(beat * 3 + i) * .6), s = m * .3; ctx.drawImage(FLASH, x - s, y - s, s * 2, s * 2); ctx.fillStyle = 'rgba(230,240,255,.05)'; ctx.fillRect(0, 0, w, h); }
    const black = seg(k, .9, 1); if (black > 0) { ctx.fillStyle = `rgba(0,0,0,${black.toFixed(3)})`; ctx.fillRect(0, 0, w, h); }
  }

  SCENES.amy = {
    len: 950,
    rest: .26,
    init(el, st) {
      K = st.k = kit(el, {
        label: 'A man walking up to the open front door of a big house on a bright morning, a cat on the step; a night vigil with candles, television vans and a board marked MISSING; a diary on a bed writing itself; a car on a highway with pens flying from its window; a woman in a pale dress walking up to the same house at night past a lawn full of cameras.',
        kicker: 'The fifth of July',
        beats: [
          [.01, .15, 'The morning of the fifth anniversary. The front door is open. His wife is not there.'],
          [.17, .35, 'Volunteers, candles, cameras. Within days the husband is the story.'],
          [.37, .55, 'The police find a diary. Entry by entry it tells of a marriage going wrong.'],
          [.57, .77, 'Then the film changes drivers. She is on a highway, alive, dropping her pens out of the window one at a time.'],
          [.79, .97, 'She comes home in front of every camera in the country. Then the door closes on the two of them.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .16, door], [.16, .36, vigil], [.36, .56, diary], [.56, .78, road], [.78, 1, back]]);
      if (cross(st, 'press', p, .86) && Sound.live()) for (let i = 0; i < 7; i++) Sound.burst(Sound.master, 'highpass', 4200, 2, .03, .1, Sound.ctx.currentTime + i * .11 + Math.random() * .05);
      st.k.beat(p);
    },
  };

  // A quiet street on a hot morning: air, a far-off sprinkler, one soft high note.
  Sound.beds.amy = function () {
    return this.bed(1, (k) => {
      k.noise('lowpass', 500, .4, .05); k.osc('sine', 196, .018); k.osc('sine', 98, .04);
      let n = 0; k.every(210, () => { if ((n++ % 12) < 7) this.burst(k.out, 'highpass', 5200, 2, .03, .012); });
    });
  };
}
