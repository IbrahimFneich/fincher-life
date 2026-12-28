'use strict'; // so that a function declared in this file's block stays in the block
// The Girl with the Dragon Tattoo (2011). Five shots in snow blue, black and one warm lamp, cut with dips to black:
//   1 The train    dusk: a train goes north along an embankment through pines and snow, towards a bridge and an
//                  island with a big house on it
//   2 The flowers  a panelled wall of framed pressed flowers, one for every year; an old man with a stick in front
//                  of them, and one more frame lighting up at a time
//   3 The parade   a day in 1966, in black and white photographs: a crowd behind a rope, a girl in a pale dress
//                  among them. From frame to frame she stops watching the parade and looks straight across the
//                  street, and then she is gone from the crowd.
//   4 The ride     night: a motorbike going very fast up a road between snowed-in pines, a single lamp
//   5 The cabin    a cottage by the frozen shore, one window lit; two people inside at a table, a screen glowing
{
  let K;
  const SNOWY = sprite([[0, 'rgba(230,240,250,.5)'], [1, 'rgba(230,240,250,0)']]);
  const pine = (c, x, gy, s, col) => { c.fillStyle = col; for (let i = 0; i < 4; i++) poly(c, [[x - s * (.3 - i * .055), gy - s * (.16 + i * .2)], [x, gy - s * (.52 + i * .16)], [x + s * (.3 - i * .055), gy - s * (.16 + i * .2)]]), c.fill(); c.fillRect(x - s * .03, gy - s * .18, s * .06, s * .18); };

  function train(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .7, ry = gy - m * .05;
    K.still('north', (c) => {
      sky(c, w, h, [[0, '#0c1622'], [.7, '#4a5e74'], [1, '#93a6b6']], 0, gy);
      ridge(c, w, h, gy - m * .16, m * .16, 3, 2, '#6f8496'); ridge(c, w, h, gy - m * .06, m * .1, 5, 7, '#9fb2c0');
      for (let i = 0; i < 40; i++) pine(c, w * hash(i), gy - m * (.02 + hash(i + 5) * .08), m * (.1 + hash(i + 9) * .1), '#22303c');
      // the island at the far end of the bridge, and the house on it
      c.fillStyle = '#1a2632'; c.beginPath(); c.ellipse(w * .88, gy, w * .16, m * .07, 0, Math.PI, 0); c.fill(); c.fillRect(w * .84, gy - m * .13, m * .12, m * .07); poly(c, [[w * .84 - 4, gy - m * .13], [w * .84 + m * .06, gy - m * .17], [w * .84 + m * .12 + 4, gy - m * .13]]); c.fill();
      c.fillStyle = '#e6c27a'; for (let i = 0; i < 4; i++) c.fillRect(w * .84 + m * (.012 + i * .028), gy - m * .11, m * .012, m * .02);
      const g = c.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#c9d6e0'); g.addColorStop(1, '#5a6e80'); c.fillStyle = g; c.fillRect(0, gy, w, h - gy);
      // the embankment, and the bridge: a row of piers across the ice
      c.fillStyle = '#16202a'; c.fillRect(0, ry, w, m * .012); for (let x = w * .5; x < w * .8; x += m * .09) c.fillRect(x, ry, m * .014, gy - ry + m * .03);
      c.strokeStyle = '#16202a'; c.lineWidth = 1.5; c.beginPath(); for (let x = w * .48; x < w * .8; x += m * .09) { c.moveTo(x, ry); c.quadraticCurveTo(x + m * .045, ry - m * .05, x + m * .09, ry); } c.stroke();
      for (let i = 0; i < 9; i++) pine(c, w * (.02 + i * .07 + hash(i) * .03), h * (.86 + hash(i + 3) * .2), m * (.34 + hash(i + 6) * .2), '#0b131b');
    });
    // the train: an engine and five coaches, their windows lit
    const cl = m * .22, x0 = w * mix(-.9, .7, k);
    for (let i = 0; i < 6; i++) { const x = x0 + i * (cl + 4); ctx.fillStyle = i === 5 ? '#8a2a22' : '#1c2a36'; ctx.fillRect(x, ry - m * .042, cl, m * .042); if (i < 5) { ctx.fillStyle = '#f0d48a'; for (let j = 0; j < 7; j++) ctx.fillRect(x + cl * (.06 + j * .13), ry - m * .034, cl * .08, m * .014); } }
    glow(ctx, x0 + 6 * (cl + 4), ry - m * .02, m * .14, [255, 240, 200], .7);
    for (let i = 0; i < 12; i++) { const d = m * (.04 + i * .012); ctx.globalAlpha = .4 * (1 - i / 12); ctx.drawImage(SNOWY, x0 + 5.6 * (cl + 4) - i * cl * .5 - d / 2 + Math.sin(t * 3 + i) * 3, ry - d * .3, d, d); }
    ctx.globalAlpha = 1;
    flecks(ctx, w, h, { n: 220, seed: 3, color: '#eef4fa', size: m * .004, fall: .12, drift: -.06, t, alpha: .9 });
    K.still('v5', (c) => vign(c, w, h, .5));
  }

  // ---- 2. The flowers ----
  function flowers(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .84, cols = w > h ? 10 : 6, rows = 4, n = cols * rows, lit = seg(k, .05, .9) * n;
    const gw = Math.min(w * .9, m * 1.9), fw = gw / cols, fh = h * .62 / rows, x0 = (w - gw) / 2, y0 = h * .08;
    K.still('wall', (c) => {
      sky(c, w, h, [[0, '#0a0d10'], [1, '#161a1c']]); c.fillStyle = 'rgba(0,0,0,.25)'; for (let x = 0; x < w; x += m * .12) c.fillRect(x, 0, 2, fy);
      c.fillStyle = '#080a0c'; c.fillRect(0, fy, w, h - fy); c.fillStyle = '#12161a'; c.fillRect(0, fy - m * .02, w, m * .02);
    });
    for (let i = 0; i < n; i++) {
      const x = x0 + (i % cols + .5) * fw, y = y0 + (Math.floor(i / cols) + .5) * fh, a = c01(lit - i), pw = fw * .7, ph = fh * .8;
      ctx.fillStyle = '#231c14'; ctx.fillRect(x - pw / 2 - 3, y - ph / 2 - 3, pw + 6, ph + 6);
      ctx.fillStyle = rgba(mixc([24, 28, 30], [226, 220, 200], .15 + .85 * a)); ctx.fillRect(x - pw / 2, y - ph / 2, pw, ph);
      if (a <= 0) continue;
      // one pressed flower: a stem, two leaves, a head of five or six petals, each a little different
      ctx.globalAlpha = a; ctx.strokeStyle = '#5a6a3a'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x + (hash(i) - .5) * pw * .2, y + ph * .4); ctx.quadraticCurveTo(x + (hash(i + 2) - .5) * pw * .5, y, x, y - ph * .18); ctx.stroke();
      ctx.fillStyle = '#6a7a44'; ctx.beginPath(); ctx.ellipse(x - pw * .12, y + ph * .16, pw * .12, ph * .03, -.6, 0, TAU); ctx.ellipse(x + pw * .1, y + ph * .06, pw * .1, ph * .03, .6, 0, TAU); ctx.fill();
      ctx.fillStyle = ['#8a6a9a', '#b9a04a', '#9a4a4a', '#7a8ab0', '#c9c2a8'][i % 5]; const pet = 5 + i % 2; for (let j = 0; j < pet; j++) { const q = j / pet * TAU + hash(i); ctx.beginPath(); ctx.ellipse(x + Math.cos(q) * pw * .09, y - ph * .18 + Math.sin(q) * pw * .09, pw * .085, pw * .04, q, 0, TAU); ctx.fill(); }
      ctx.globalAlpha = 1;
    }
    // the old man, a stick, and the lamp he reads them by
    const s = m * .32, ox = w * .82;
    glow(ctx, ox - s * .5, fy - s * .9, m * .5, [255, 214, 150], .16);
    ctx.save(); ctx.translate(ox, fy + m * .03); ctx.rotate(-.06); human(ctx, 0, 0, s, { color: '#050607', coat: .9, dir: -1 }); ctx.restore();
    ctx.strokeStyle = '#050607'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ox - s * .2, fy - s * .48); ctx.lineTo(ox - s * .26, fy + m * .03); ctx.stroke();
    K.still('v7', (c) => vign(c, w, h, .7));
  }

  // ---- 3. The parade ----
  function parade(ctx, w, h, k, t) {
    const m = Math.min(w, h), N = 6, cur = Math.min(N - 1, Math.floor(k * N)), pw = Math.min(w * .78, h * 1.05), ph = pw * .62, px = (w - pw) / 2, py = h * .1;
    ctx.fillStyle = '#0c0e10'; ctx.fillRect(0, 0, w, h);
    // one photograph, drawn at the size given: the far side of a street, a rope, a row of people
    const photo = (x, y, pw2, ph2, f) => {
      ctx.save(); ctx.beginPath(); ctx.rect(x, y, pw2, ph2); ctx.clip();
      ctx.fillStyle = '#b9b9b4'; ctx.fillRect(x, y, pw2, ph2); ctx.fillStyle = '#8a8a86'; ctx.fillRect(x, y, pw2, ph2 * .4);
      for (let i = 0; i < 5; i++) { ctx.fillStyle = '#6e6e6a'; ctx.fillRect(x + pw2 * (.04 + i * .2), y + ph2 * .06, pw2 * .16, ph2 * .34); ctx.fillStyle = '#3c3c3a'; ctx.fillRect(x + pw2 * (.07 + i * .2), y + ph2 * .12, pw2 * .04, ph2 * .1); ctx.fillRect(x + pw2 * (.13 + i * .2), y + ph2 * .12, pw2 * .04, ph2 * .1); }
      const gy = y + ph2 * .86, s = ph2 * .46;
      for (let i = 0; i < 15; i++) { if (i === 8) continue; const hx = x + pw2 * (i / 14) + Math.sin(f * 2 + i) * pw2 * .006; human(ctx, hx, gy - (i % 2) * ph2 * .03, s * (.88 + hash(i) * .2), { color: ['#2a2a28', '#4a4a48', '#1c1c1a', '#5c5c58'][i % 4], coat: hash(i + 2) > .5 ? .8 : .2, dir: 1 }); }
      // her: a pale dress, hair to her shoulders. She turns from the parade to look across the street, then backs out
      const look = smooth(c01((f - 1.5) / 1.6)), away = smooth(c01(f - 3.6)), gx = x + pw2 * (8 / 14) - away * pw2 * .06, g2 = gy - away * ph2 * .06, gs = s * .95;
      if (f < 5) { ctx.globalAlpha = 1 - c01(f - 4.2) * 1.2 > 0 ? 1 - c01(f - 4.2) : 0; human(ctx, gx, g2, gs, { color: '#efefe9', coat: .9, dir: 1 }); ctx.fillStyle = '#1c1c1a'; ctx.beginPath(); ctx.ellipse(gx - mix(gs * .03, 0, look), g2 - gs * .93, gs * .082, gs * .085, 0, Math.PI * mix(.6, 1, look), Math.PI * mix(1.9, 2, look)); ctx.fill(); ctx.fillRect(gx - gs * .085, g2 - gs * .93, gs * mix(.05, .17, look), gs * .14 * look); ctx.globalAlpha = 1; }
      ctx.strokeStyle = '#1c1c1a'; ctx.lineWidth = Math.max(1, ph2 * .008); ctx.beginPath(); ctx.moveTo(x, gy - s * .42); ctx.lineTo(x + pw2, gy - s * .4); ctx.stroke();
      ctx.fillStyle = '#9a9a96'; ctx.fillRect(x, gy, pw2, ph2);
      // a float going by in front, out of focus
      ctx.fillStyle = 'rgba(40,40,38,.55)'; ctx.fillRect(x + pw2 * (1.1 - f * .32), y + ph2 * .9, pw2 * .5, ph2 * .2);
      ctx.restore();
    };
    photo(px, py, pw, ph, cur + (k * N) % 1 * .3);
    ctx.strokeStyle = '#efefe9'; ctx.lineWidth = Math.max(4, m * .012); ctx.strokeRect(px, py, pw, ph);
    // the strip of negatives underneath, and which one we are looking at
    const tw = Math.min(w * .92, m * 1.6) / N, th = tw * .62, sx = (w - tw * N) / 2, sy = py + ph + h * .05;
    ctx.fillStyle = '#17191b'; ctx.fillRect(sx - 6, sy - th * .22, tw * N + 12, th * 1.44);
    for (let i = 0; i < N * 5; i++) { ctx.fillStyle = '#0c0e10'; ctx.fillRect(sx + i * tw / 5 + tw * .05, sy - th * .16, tw * .09, th * .09); ctx.fillRect(sx + i * tw / 5 + tw * .05, sy + th * 1.07, tw * .09, th * .09); }
    for (let i = 0; i < N; i++) { photo(sx + i * tw + 3, sy, tw - 6, th, i); if (i !== cur) { ctx.fillStyle = 'rgba(12,14,16,.55)'; ctx.fillRect(sx + i * tw + 3, sy, tw - 6, th); } }
    ctx.strokeStyle = '#9ec4da'; ctx.lineWidth = 2; ctx.strokeRect(sx + cur * tw + 2, sy - 1, tw - 4, th + 2);
  }

  // ---- 4. The ride ----
  function ride(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .74;
    K.still('pines', (c) => { sky(c, w, h, [[0, '#03060a'], [1, '#122030']], 0, gy); flecks(c, w, gy * .7, { n: 80, seed: 2, color: '#cfe0ee', size: 1.3 }); ridge(c, w, h, gy - m * .12, m * .14, 4, 3, '#0c1620'); const g = c.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#9fb2c2'); g.addColorStop(1, '#3a4c5c'); c.fillStyle = g; c.fillRect(0, gy, w, h - gy); c.fillStyle = '#10181f'; c.fillRect(0, gy + m * .04, w, m * .07); });
    const far = (k * w * 1.4) % (m * .34), near = (k * w * 4) % (m * .7);
    for (let x = -far - m * .34; x < w + m * .34; x += m * .34) { pine(ctx, x, gy + m * .02, m * .34, '#0b141c'); ctx.fillStyle = 'rgba(214,228,240,.5)'; ctx.fillRect(x - m * .05, gy - m * .16, m * .1, 3); }
    const bx = w * .46, by = gy + m * .095, s = m * .27, lean = Math.sin(k * 14) * .08;
    cone(ctx, bx + s * .5, by - s * .5, w * .6, .12, .04, [255, 246, 220], .4);
    ctx.save(); ctx.translate(bx, by); ctx.rotate(lean - .05);
    ctx.fillStyle = '#030507'; ctx.beginPath(); ctx.arc(-s * .42, -s * .17, s * .17, 0, TAU); ctx.arc(s * .44, -s * .17, s * .17, 0, TAU); ctx.fill();
    poly(ctx, [[-s * .5, -s * .3], [-s * .2, -s * .5], [s * .2, -s * .46], [s * .46, -s * .2], [s * .1, -s * .14], [-s * .3, -s * .14]]); ctx.fill();
    // the rider, flat along the tank
    ctx.strokeStyle = '#030507'; ctx.lineCap = 'round'; ctx.lineWidth = s * .14; ctx.beginPath(); ctx.moveTo(-s * .22, -s * .5); ctx.lineTo(s * .14, -s * .74); ctx.stroke(); ctx.lineWidth = s * .08; ctx.beginPath(); ctx.moveTo(s * .14, -s * .74); ctx.lineTo(s * .34, -s * .52); ctx.moveTo(-s * .22, -s * .5); ctx.lineTo(-s * .02, -s * .2); ctx.stroke();
    ctx.fillStyle = '#030507'; ctx.beginPath(); ctx.arc(s * .24, -s * .82, s * .1, 0, TAU); ctx.fill(); ctx.fillStyle = '#fff6dc'; ctx.fillRect(s * .5, -s * .5, s * .05, s * .06);
    ctx.restore();
    for (let i = 0; i < 14; i++) { const u = ((t * 1.4 + i / 14) % 1), d = m * (.03 + u * .1); ctx.globalAlpha = (1 - u) * .5; ctx.drawImage(SNOWY, bx - s * .5 - u * m * .5 - d / 2, by - d * (.4 + u * .5), d, d); }
    ctx.globalAlpha = 1;
    // the car she is after, a long way ahead
    const cx = w * mix(1.06, .86, smooth(k)); ctx.fillStyle = '#d4281e'; ctx.fillRect(cx, gy + m * .05, 4, 3); ctx.fillRect(cx + m * .03, gy + m * .05, 4, 3); glow(ctx, cx + m * .015, gy + m * .05, m * .05, [220, 50, 40], .5);
    for (let x = -near - m * .7; x < w + m * .7; x += m * .7) pine(ctx, x, h * 1.34, m * .8, '#020406'); // only their tops, along the bottom of the frame
    flecks(ctx, w, h, { n: 160, seed: 9, color: 'rgba(230,240,250,.6)', size: 1, fall: .5, drift: -2.2, len: m * .012, t });
  }

  // ---- 5. The cabin ----
  function cabin(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .68, cx = w * .56, s = Math.min(m * .5, w * .5), z = 1 + smooth(k) * .7;
    ctx.save(); ctx.translate(cx, gy - s * .22); ctx.scale(z, z); ctx.translate(-cx, -(gy - s * .22));
    K.still('shore', (c) => {
      sky(c, w, h, [[0, '#02050a'], [1, '#101c2c']], 0, gy); flecks(c, w, gy * .8, { n: 140, seed: 7, color: '#dfe8f2', size: 1.3 });
      ridge(c, w, h, gy - m * .05, m * .08, 4, 9, '#0a121a');
      const g = c.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#a9bccb'); g.addColorStop(1, '#3a4c5c'); c.fillStyle = g; c.fillRect(0, gy, w, h - gy);
      c.fillStyle = '#5a6e80'; c.fillRect(0, gy + m * .14, w * .4, m * .05);
      for (let i = 0; i < 7; i++) pine(c, w * (.04 + i * .06), gy + m * .02, m * (.3 + hash(i) * .2), '#070d13'); for (let i = 0; i < 4; i++) pine(c, w * (.82 + i * .06), gy + m * .03, m * (.34 + hash(i + 4) * .2), '#070d13');
      // the cottage: boards, a steep roof with snow on it, a chimney, a door, one window
      c.fillStyle = '#1a1210'; c.fillRect(cx - s * .5, gy - s * .44, s, s * .46); c.fillStyle = '#0c0a09'; poly(c, [[cx - s * .58, gy - s * .44], [cx, gy - s * .84], [cx + s * .58, gy - s * .44]]); c.fill();
      c.fillStyle = '#dfe8f2'; poly(c, [[cx - s * .58, gy - s * .44], [cx, gy - s * .84], [cx + s * .58, gy - s * .44], [cx + s * .5, gy - s * .47], [cx, gy - s * .78], [cx - s * .5, gy - s * .47]]); c.fill();
      c.fillStyle = '#0c0a09'; c.fillRect(cx + s * .2, gy - s * .86, s * .08, s * .2); c.fillRect(cx + s * .22, gy - s * .3, s * .16, s * .32);
    });
    // the window: lamp light, the blue of a screen, and the two of them at the table
    const wx = cx - s * .36, wy = gy - s * .34, ww = s * .44, wh = s * .24, fl = .9 + .1 * noise1(t * 5);
    glow(ctx, wx + ww / 2, wy + wh / 2, s * .7, [255, 200, 120], .3 * fl);
    ctx.fillStyle = `rgb(${232 * fl | 0},${186 * fl | 0},${110 * fl | 0})`; ctx.fillRect(wx, wy, ww, wh);
    glow(ctx, wx + ww * .62, wy + wh * .62, wh * .5, [120, 170, 255], .8);
    ctx.save(); ctx.beginPath(); ctx.rect(wx, wy, ww, wh); ctx.clip();
    seated(ctx, wx + ww * .2, wy + wh * 1.3, wh * 1.45, { color: '#140c08', lean: .5, chair: false }); seated(ctx, wx + ww * .86, wy + wh * 1.3, wh * 1.3, { color: '#140c08', dir: -1, lean: .6, chair: false });
    ctx.fillStyle = '#140c08'; ctx.fillRect(wx + ww * .3, wy + wh * .82, ww * .46, wh * .06); ctx.fillStyle = '#9ec4da'; ctx.fillRect(wx + ww * .56, wy + wh * .62, ww * .1, wh * .2);
    ctx.restore();
    ctx.fillStyle = '#0c0a09'; ctx.fillRect(wx + ww / 2 - 1.5, wy, 3, wh); ctx.fillRect(wx, wy + wh / 2 - 1.5, ww, 3);
    ctx.fillStyle = 'rgba(255,214,150,.2)'; poly(ctx, [[wx, gy + s * .02], [wx + ww, gy + s * .02], [wx + ww * 1.5, gy + s * .3], [wx - ww * .5, gy + s * .3]]); ctx.fill();
    for (let i = 0; i < 8; i++) { const u = ((t * .07 + i / 8) % 1), d = s * (.06 + u * .2); ctx.globalAlpha = (1 - u) * .35; ctx.drawImage(SNOWY, cx + s * .24 + u * s * .3 - d / 2, gy - s * .9 - u * s * .6 - d / 2, d, d); }
    ctx.globalAlpha = 1; ctx.restore();
    flecks(ctx, w, h, { n: 200, seed: 11, color: '#eef4fa', size: m * .004, fall: .1, drift: .03, t, alpha: .9 });
    K.still('v6', (c) => vign(c, w, h, .6));
  }

  SCENES.hedeby = {
    len: 950,
    rest: .92,
    init(el, st) {
      K = st.k = kit(el, {
        label: 'A train crossing snow towards an island with a big house; a wall of framed pressed flowers and an old man with a stick; black-and-white photographs of a crowd in which a girl in a pale dress turns to look across the street and then is gone; a motorbike on a night road between snowy pines; a lit cabin window with two people at a table.',
        kicker: 'Hedeby island',
        beats: [
          [.01, .17, 'A train north through the snow, to an island that belongs to one family.'],
          [.19, .37, 'Every year on his birthday the old man is sent a pressed flower in a frame, as his great-niece used to send them. She vanished in 1966.'],
          [.39, .47, 'The day she vanished there was a parade. Somebody photographed the crowd.'],
          [.48, .59, 'From frame to frame she stops watching the parade. She has seen someone across the street.'],
          [.61, .79, 'The one who works it out is a hacker on a motorbike, who trusts nobody.'],
          [.81, .97, 'Forty years of one family come apart on a kitchen table in a cabin.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .18, train], [.18, .38, flowers], [.38, .6, parade], [.6, .8, ride], [.8, 1, cabin]]);
      st.k.beat(p);
    },
  };

  // Wind over snow, and nothing else for a long way.
  Sound.beds.hedeby = function () {
    return this.bed(1, (k) => {
      const [, f, v] = k.noise('bandpass', 420, .8, .08); k.lfo(f.frequency, .08, 160); k.lfo(v.gain, .13, .03);
      k.noise('highpass', 4200, .3, .005); k.osc('sine', 58.3, .05);
    });
  };
}
