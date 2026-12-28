'use strict'; // so that a function declared in this file's block stays in the block
// Fight Club (1999). Five shots, cut with dips to black:
//   1 The office    cubicles under green fluorescent tubes; a man at a copier, the light of the scan going back and
//                   forth. For one instant, at one point in the scroll, a second man in a red jacket stands beside
//                   him: the film does this with single frames.
//   2 The plane     a cabin at night, clouds in the windows; two men in neighbouring seats, two identical cases
//   3 The basement  one bulb on a cord, swinging; a ring of men; two of them in the middle with their hands up,
//                   circling. No blow is drawn. The chip counts the rules.
//   4 The house     a rotting house on an empty street in the rain; men stand in line on the path to be let in;
//                   beside the porch a pile of pink bars of soap grows
//   5 The window    an empty office floor at night; two people seen from behind, holding hands; outside, one tower
//                   after another goes down
{
  let K;
  const DUST = sprite([[0, 'rgba(150,140,130,.55)'], [1, 'rgba(150,140,130,0)']]);
  const TUBE = sprite([[0, 'rgba(210,235,190,.5)'], [1, 'rgba(210,235,190,0)']]);

  function office(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .8, cx = w * .62;
    K.still('office', (c) => {
      sky(c, w, h, [[0, '#0c110c'], [1, '#161d15']]);
      c.fillStyle = '#080b08'; c.fillRect(0, 0, w, h * .1);
      for (let i = 0; i < 6; i++) { const x = w * (.04 + i * .17); c.drawImage(TUBE, x - m * .12, h * .1 - m * .1, w * .13 + m * .24, m * .26); c.fillStyle = '#e6f2d0'; c.fillRect(x, h * .1, w * .13, m * .012); c.fillStyle = '#080b08'; }
      // rows of cubicles: partition, desk, a grey screen, the same in every one
      for (let r = 0; r < 3; r++) { const y = fy - (2 - r) * m * .09, s = .7 + r * .15; for (let i = 0; i < 9; i++) { const x = w * (-.02 + i * .13 * s + r * .03); if (x > w * .5 && r === 2) continue; c.fillStyle = ['#222b22', '#1a221a', '#121812'][2 - r]; c.fillRect(x, y - m * .2 * s, w * .12 * s, m * .2 * s); c.fillStyle = '#0a0d0a'; c.fillRect(x, y - m * .2 * s, 3, m * .2 * s); c.fillStyle = `rgba(190,214,190,${.25 + .2 * r})`; c.fillRect(x + w * .035 * s, y - m * .27 * s, w * .04 * s, m * .05 * s); } }
      c.fillStyle = '#0b0f0b'; c.fillRect(0, fy, w, h - fy);
      // a clock on the wall that says the middle of the night
      c.fillStyle = '#d6dcc8'; c.beginPath(); c.arc(w * .9, h * .24, m * .035, 0, TAU); c.fill(); c.strokeStyle = '#0a0d0a'; c.lineWidth = 2; c.beginPath(); c.moveTo(w * .9, h * .24); c.lineTo(w * .9 + m * .02, h * .24); c.moveTo(w * .9, h * .24); c.lineTo(w * .9, h * .24 - m * .028); c.stroke();
    });
    // the copier, and the bar of light under its lid
    const cw = m * .34, ch = m * .3, sweep = (Math.sin(t * 1.6) + 1) / 2;
    ctx.fillStyle = '#b9bfae'; ctx.fillRect(cx, fy - ch, cw, ch); ctx.fillStyle = '#8f9684'; ctx.fillRect(cx - m * .01, fy - ch - m * .03, cw + m * .02, m * .03);
    glow(ctx, cx + cw * (.1 + sweep * .8), fy - ch, m * .2, [200, 255, 190], .5);
    ctx.fillStyle = '#eaffd8'; ctx.fillRect(cx + cw * (.08 + sweep * .8), fy - ch - 2, cw * .05, 4);
    ctx.fillStyle = '#6a7062'; ctx.fillRect(cx + cw, fy - ch * .6, m * .1, m * .012);
    const sheets = Math.floor(k * 14); ctx.fillStyle = '#eef2e4'; for (let i = 0; i < sheets; i++) ctx.fillRect(cx + cw + 2, fy - ch * .6 - 3 - i * 3, m * .09, 2);
    // him: shirt and tie, hands at his sides, looking at the light
    const s = m * .34, px = cx - s * .18;
    human(ctx, px, fy + m * .02, s, { color: '#c4ccba' }); ctx.fillStyle = '#1c231c'; ctx.fillRect(px - s * .012, fy + m * .02 - s * .8, s * .024, s * .22);
    // one frame of somebody else
    if (k > .5 && k < .52) { const x2 = px - s * .5; human(ctx, x2, fy + m * .02, s * 1.04, { color: '#a3221c', coat: .3 }); ctx.fillStyle = '#e6c8a4'; ctx.beginPath(); ctx.arc(x2, fy + m * .02 - s * .957, s * .078, 0, TAU); ctx.fill(); }
    K.still('v5', (c) => vign(c, w, h, .5));
  }

  // ---- 2. The plane ----
  function plane(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .78, shake = Math.sin(t * 17) * m * .002;
    ctx.save(); ctx.translate(0, shake);
    K.still('cabin', (c) => {
      c.fillStyle = '#12161c'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#1c222a'; c.fillRect(0, h * .2, w, fy - h * .2); c.fillStyle = '#0a0d12'; c.fillRect(0, fy, w, h - fy);
      c.fillStyle = '#242c36'; for (let x = -w * .02; x < w; x += w * .22) { c.beginPath(); c.roundRect(x, h * .06, w * .2, h * .13, m * .02); c.fill(); }
      c.fillStyle = 'rgba(230,220,180,.5)'; for (let x = w * .08; x < w; x += w * .22) c.fillRect(x, h * .2, w * .04, 3);
    });
    // windows, and the clouds going by under a moon
    for (let i = 0; i < 6; i++) {
      const x = w * (.09 + i * .165), y = h * .36, rx = m * .045, ry = m * .065;
      ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.clip();
      ctx.fillStyle = '#16263a'; ctx.fillRect(x - rx, y - ry, rx * 2, ry * 2);
      for (let j = 0; j < 3; j++) { const u = (((t * .05 + k * 2) * (1 + j * .4) + i * .23 + j * .37) % 1); ctx.fillStyle = `rgba(190,206,224,${.22 + j * .08})`; ctx.beginPath(); ctx.ellipse(x + rx * (1.4 - u * 2.8), y + ry * (.2 + j * .3), rx * 1.1, ry * .22, 0, 0, TAU); ctx.fill(); }
      ctx.restore();
      ctx.strokeStyle = '#0c1016'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.stroke();
    }
    // seats in profile, facing right; in one row, two men
    const s = m * .46;
    for (let i = 0; i < 5; i++) {
      const x = w * (.04 + i * .22);
      if (i === 2) {
        seated(ctx, x + s * .2, fy - s * .1, s * .96, { color: '#a3221c', chair: false, lean: -.3 });
        seated(ctx, x + s * .08, fy, s, { color: '#c4ccba', chair: false, lean: .2 });
        ctx.fillStyle = '#6a6a66'; ctx.fillRect(x + s * .2, fy - s * .1, s * .2, s * .1); ctx.fillRect(x + s * .42, fy - s * .1, s * .2, s * .1);
        ctx.fillStyle = '#3a3a38'; ctx.fillRect(x + s * .27, fy - s * .13, s * .06, s * .03); ctx.fillRect(x + s * .49, fy - s * .13, s * .06, s * .03);
      }
      ctx.fillStyle = '#0c1016'; ctx.beginPath(); ctx.roundRect(x - s * .2, fy - s * .74, s * .12, s * .74, s * .04); ctx.fill(); ctx.fillRect(x - s * .2, fy - s * .28, s * .34, s * .07); ctx.fillRect(x - s * .04, fy - s * .28, s * .04, s * .28);
    }
    ctx.restore();
    K.still('v6', (c) => vign(c, w, h, .6));
  }

  // ---- 3. The basement ----
  function basement(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .74, cx = w / 2;
    K.still('cellar', (c) => {
      sky(c, w, h, [[0, '#070504'], [1, '#17110b']]);
      c.fillStyle = '#0c0907'; c.fillRect(0, 0, w, h * .12); for (let i = 0; i < 4; i++) c.fillRect(0, h * (.14 + i * .03), w, 3);
      c.fillRect(w * .12, 0, m * .07, fy); c.fillRect(w * .88 - m * .07, 0, m * .07, fy);
      const g = c.createLinearGradient(0, fy, 0, h); g.addColorStop(0, '#2a2118'); g.addColorStop(1, '#0a0806'); c.fillStyle = g; c.fillRect(0, fy, w, h - fy);
    });
    // the bulb on its cord, and the light it throws about
    const a = Math.sin(t * 1.3) * .2, L = h * .3, bx = cx + Math.sin(a) * L, by = Math.cos(a) * L;
    ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(bx, by); ctx.stroke();
    cone(ctx, bx, by, h * .8, .7, Math.PI / 2 - a, [255, 220, 150], .28);
    ctx.fillStyle = 'rgba(255,220,150,.14)'; ctx.beginPath(); ctx.ellipse(cx + Math.sin(a) * L * 1.6, fy + m * .1, m * .5, m * .09, 0, 0, TAU); ctx.fill();
    glow(ctx, bx, by, m * .1, [255, 236, 190], .9);
    // the men at the back of the ring
    for (let i = 0; i < 12; i++) { const u = i / 11, x = cx + (u - .5) * Math.min(w * .84, m * 1.5), y = fy + Math.sin(u * Math.PI) * -m * .03; human(ctx, x, y, m * (.24 + hash(i) * .03), { color: i % 2 ? '#3a2c1e' : '#2a2016', coat: hash(i + 3) > .6 ? .4 : 0 }); }
    // the two in the middle, shirts off, hands up, going round each other
    const d = m * (.13 + .03 * Math.sin(k * 26)), bob = Math.sin(k * 60) * m * .006, s = m * .3;
    [[-1, '#c9a27a'], [1, '#b98e68']].forEach(([sd, col]) => {
      const x = cx + sd * d + Math.sin(k * 14) * m * .03, y = fy + m * .1 + bob * sd;
      human(ctx, x, y, s, { color: col, dir: -sd, walk: k * 9 + (sd > 0 ? .5 : 0) });
      ctx.fillStyle = '#14100c'; ctx.fillRect(x - s * .1, y - s * .5, s * .2, s * .14);
      ctx.strokeStyle = col; ctx.lineWidth = s * .06; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - sd * s * .06, y - s * .78); ctx.lineTo(x - sd * s * .2, y - s * .7); ctx.lineTo(x - sd * s * .16, y - s * .88); ctx.stroke();
    });
    // and the backs of the ones nearest us
    for (let i = 0; i < 7; i++) { const x = w * (.04 + i * .155) + (i % 2) * m * .03; if (Math.abs(x - cx) < m * .2) continue; human(ctx, x, h * 1.12, m * .5, { color: '#020201', coat: .2 }); }
    K.still('v8', (c) => vign(c, w, h, .8));
  }

  // ---- 4. The house ----
  function houseShot(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .78, cx = w * .56, bw = Math.min(m * .62, w * .58), bh = m * .56;
    K.still('paper', (c) => {
      sky(c, w, h, [[0, '#05070a'], [1, '#231a1c']], 0, gy);
      blocks(c, w, gy, h * .3, 12, '#0a0a0c', { bw: .13, min: .3 });
      c.fillStyle = '#0a0a0c'; [.08, .2, .93].forEach((x) => c.fillRect(w * x, gy - h * .5, m * .03, h * .5));
      // three storeys and a mansard, a porch on posts, shutters hanging, half the windows boarded
      c.fillStyle = '#15110f'; c.fillRect(cx - bw / 2, gy - bh, bw, bh); poly(c, [[cx - bw * .54, gy - bh], [cx - bw * .4, gy - bh * 1.22], [cx + bw * .4, gy - bh * 1.22], [cx + bw * .54, gy - bh]]); c.fill();
      c.fillRect(cx + bw * .2, gy - bh * 1.36, m * .04, bh * .2);
      for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) { const x = cx - bw * .4 + i * bw * .27, y = gy - bh * (.9 - r * .3), lit = hash(r * 5 + i) < .3; c.fillStyle = lit ? '#b89a4a' : '#060505'; c.fillRect(x - bw * .05, y, bw * .1, bh * .17); if (!lit && hash(r + i * 3) < .5) { c.strokeStyle = '#2a211a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - bw * .05, y); c.lineTo(x + bw * .05, y + bh * .17); c.moveTo(x + bw * .05, y); c.lineTo(x - bw * .05, y + bh * .17); c.stroke(); } c.fillStyle = '#231b16'; c.save(); c.translate(x + bw * .06, y); c.rotate(hash(r * 3 + i) * .16); c.fillRect(0, 0, bw * .03, bh * .17); c.restore(); }
      c.fillStyle = '#0c0a09'; c.fillRect(cx - bw * .56, gy - bh * .3, bw * 1.12, m * .02); for (let i = 0; i < 5; i++) c.fillRect(cx - bw * .52 + i * bw * .26, gy - bh * .3, m * .014, bh * .3);
      c.fillStyle = '#b89a4a'; c.fillRect(cx - bw * .04, gy - bh * .24, bw * .08, bh * .24);
      const g = c.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#141012'); g.addColorStop(1, '#040304'); c.fillStyle = g; c.fillRect(0, gy, w, h - gy);
    });
    glow(ctx, cx, gy - bh * .12, m * .2, [200, 170, 90], .25 + .05 * Math.sin(t * 5));
    // the pile of soap beside the porch
    const bars = Math.floor(k * 46), px = cx - bw * .78;
    ctx.fillStyle = '#231b16'; ctx.fillRect(px - m * .02, gy - m * .06, m * .24, m * .06);
    for (let i = 0; i < bars; i++) { const row = Math.floor(i / 8), col = i % 8; ctx.fillStyle = i % 3 ? '#ea5a93' : '#d94a84'; ctx.fillRect(px + col * m * .025 + (row % 2) * m * .008, gy - m * .06 - (row + 1) * m * .016, m * .022, m * .013); }
    // the line of men waiting to be let in: more of them the longer you stay
    const n = Math.floor(k * 11);
    for (let i = 0; i < n; i++) { const x = cx + bw * .06 + i * m * .085, y = gy + m * .03 + i * m * .012, s = m * (.17 + i * .006); human(ctx, x, y, s, { color: '#060505', coat: .1 }); ctx.fillStyle = '#060505'; ctx.fillRect(x + s * .1, y - s * .1, s * .14, s * .1); }
    flecks(ctx, w, h, { n: 200, seed: 12, color: 'rgba(200,196,206,.25)', size: 1, fall: 1.6, drift: -.2, len: m * .045, t });
    K.still('v6b', (c) => vign(c, w, h, .6));
  }

  // ---- 5. The window ----
  const TOWERS = [[.1, .11, .62, .3], [.24, .09, .5, .52], [.37, .12, .74, .14], [.53, .1, .58, .64], [.66, .13, .8, .4], [.82, .1, .54, .76], [.93, .08, .66, .24]];
  function windowShot(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .8;
    K.still('dusk', (c) => { sky(c, w, h, [[0, '#04060c'], [1, '#1c1420']], 0, gy); blocks(c, w, gy, h * .24, 21, '#0a0a12', { lit: 'rgba(214,190,130,.4)', bw: .05, dens: .2 }); });
    TOWERS.forEach(([x, bw, bh, at], i) => {
      const go = seg(k, at, at + .2), sink = go * go, X = w * x, W = w * bw, H = h * bh;
      if (go > 0 && go < .25) glow(ctx, X, gy - H * .12, m * .3, [255, 170, 80], .8 * (1 - go / .25));
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, gy); ctx.clip();
      const top = gy - H + sink * H * 1.05;
      ctx.fillStyle = '#0c0c16'; ctx.fillRect(X - W / 2, top, W, H);
      if (go < .1) { ctx.fillStyle = 'rgba(224,204,140,.6)'; const cw = W / 7, rh = m * .03; for (let y = top + rh; y < gy - rh; y += rh) for (let cix = 0; cix < 5; cix++) if (hash(i * 9 + cix + Math.round(y / rh) * 3) < .42) ctx.fillRect(X - W / 2 + cw * (1 + cix * 1.1), y, cw * .6, rh * .45); }
      ctx.restore();
      if (go > 0) for (let j = 0; j < 7; j++) { const d = W * (1 + go * 3 + j * .3); ctx.globalAlpha = .5 * Math.sin(Math.min(1, go * 1.1) * Math.PI); ctx.drawImage(DUST, X + (hash(i * 5 + j) - .5) * W * 2 * go - d / 2, gy - d * (.4 + hash(j) * .3), d, d); }
      ctx.globalAlpha = 1;
    });
    // the room: floor, the window's bars, and the two of them
    ctx.fillStyle = '#030305'; ctx.fillRect(0, gy, w, h - gy); ctx.fillRect(0, 0, w, m * .03);
    for (let x = 0; x <= w; x += Math.max(m * .3, w / 6)) ctx.fillRect(x - m * .008, 0, m * .016, gy);
    const s = m * .36, x1 = w / 2 - s * .22, x2 = w / 2 + s * .22, y = h * .98;
    human(ctx, x1, y, s * .95, { color: '#000', coat: .9 }); human(ctx, x2, y, s, { color: '#000' });
    ctx.strokeStyle = '#000'; ctx.lineWidth = s * .055; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1 + s * .1, y - s * .46); ctx.lineTo(w / 2, y - s * .42); ctx.lineTo(x2 - s * .1, y - s * .46); ctx.stroke();
    const black = seg(k, .94, 1); if (black > 0) { ctx.fillStyle = `rgba(0,0,0,${black.toFixed(3)})`; ctx.fillRect(0, 0, w, h); }
  }

  SCENES.soap = {
    len: 950,
    rest: .5,
    init(el, st) {
      K = st.k = kit(el, {
        label: 'A man at an office copier under green tubes; two men in neighbouring seats on a night flight; two men circling each other under a swinging bulb inside a ring of others; a line of men waiting outside a rotting house beside a pile of pink soap; two people holding hands at a window while towers fall.',
        kicker: 'Insomnia',
        readout: ['Rule'],
        beats: [
          [.01, .17, 'He works in an office and has stopped sleeping. Everything looks like a copy of itself.'],
          [.19, .35, 'On a night flight he meets a man who makes soap, and who carries the same case.'],
          [.37, .57, 'In the basement of a bar they start a club. It has eight rules, and the first two are the same.'],
          [.59, .77, 'The club moves into a rotting house. It makes soap, and then it makes plans.'],
          [.79, .96, 'At the end two people hold hands at a window and watch the buildings come down.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .18, office], [.18, .36, plane], [.36, .58, basement], [.58, .78, houseShot], [.78, 1, windowShot]]);
      st.k.read(0, p > .36 && p < .58 ? `${1 + Math.min(7, Math.floor((p - .36) / .22 * 8))} of 8` : '—');
      [.812, .832, .868, .9].forEach((at, i) => { if (cross(st, `tw${i}`, p, at)) Sound.thump(44 + i * 3, .45); });
      st.k.beat(p);
    },
  };

  // The hum of the tubes in the office ceiling, and air in a duct.
  Sound.beds.soap = function () {
    return this.bed(1, (k) => {
      const lp = k.filter('lowpass', 700, .8); k.osc('sawtooth', 120, .018, lp); k.osc('sine', 60, .06);
      const [, f] = k.noise('bandpass', 420, .6, .03); k.lfo(f.frequency, .09, 120);
    });
  };
}
