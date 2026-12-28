'use strict'; // so that a function declared in this file's block stays in the block
// The Social Network (2010). Five shots in cold blue and lamp yellow, cut with dips to black:
//   1 The dorm     a brick hall of residence at night, leaves coming down; one window lit; beside it, lines of code
//                  being typed
//   2 The graph    a dark field of points; one lights, then the ones it knows, then theirs, lines running between
//                  them, as the camera pulls back and the count of members climbs to a million
//   3 The regatta  a river between two crowded banks, everything out of focus but the middle; two eights race, and
//                  the crimson one finishes just behind
//   4 The table    a long table in a room with a wall of glass and rain on it; lawyers down one side, one young man
//                  slouched on the other, looking at the rain
//   5 The refresh  the same room, later, empty; he sits alone with a laptop and an arrow that goes round, and stops,
//                  and goes round again
{
  let K;
  const R = rng(2003);
  // the points: nine clusters, like nine colleges, and each point tied to the two nearest that came before it
  const NODES = (() => {
    const C = Array.from({ length: 9 }, () => [R(), R()]), N = [];
    C[0] = [.47, .52]; // the first college sits in the middle, so the pull-back stays on it
    for (let i = 0; i < 230; i++) { const c = C[i < 26 ? 0 : Math.floor(R() * 9)], a = R() * TAU, d = Math.pow(R(), .7) * (i < 26 ? .07 : .12); N.push({ x: c[0] + Math.cos(a) * d, y: c[1] + Math.sin(a) * d * .8, s: .6 + R() }); }
    N.sort((a, b) => Math.hypot(a.x - C[0][0], a.y - C[0][1]) - Math.hypot(b.x - C[0][0], b.y - C[0][1]));
    N.forEach((n, i) => { n.to = N.slice(0, i).map((o, j) => [Math.hypot(o.x - n.x, o.y - n.y), j]).sort((a, b) => a[0] - b[0]).slice(0, 2).map((e) => e[1]); });
    return { N, c0: C[0] };
  })();
  const DOT = sprite([[0, 'rgba(150,170,255,.9)'], [.3, 'rgba(110,130,250,.3)'], [1, 'rgba(110,130,250,0)']]);

  function dorm(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .82, bx = w * .05, bw = w * .56;
    K.still('hall', (c) => {
      sky(c, w, h, [[0, '#04060e'], [1, '#141a30']], 0, gy);
      c.fillStyle = '#2a1a18'; c.fillRect(bx, gy - h * .7, bw, h * .7); poly(c, [[bx - 6, gy - h * .7], [bx + bw / 2, gy - h * .82], [bx + bw + 6, gy - h * .7]]); c.fill();
      c.fillStyle = 'rgba(0,0,0,.16)'; for (let y = gy - h * .7; y < gy; y += 7) c.fillRect(bx, y, bw, 1);
      for (let r = 0; r < 4; r++) for (let i = 0; i < 6; i++) { const x = bx + bw * (.07 + i * .155), y = gy - h * (.63 - r * .155), on = r === 1 && i === 3; c.fillStyle = '#e9e3d0'; c.fillRect(x - 3, y - 3, bw * .1 + 6, h * .1 + 6); c.fillStyle = on ? '#9fb6e6' : hash(r * 7 + i) < .14 ? '#d9b866' : '#0a0e18'; c.fillRect(x, y, bw * .1, h * .1); c.fillStyle = '#e9e3d0'; c.fillRect(x + bw * .05 - 1, y, 2, h * .1); c.fillRect(x, y + h * .05 - 1, bw * .1, 2); }
      c.fillStyle = '#e9e3d0'; c.fillRect(bx + bw * .46, gy - h * .13, bw * .08, h * .13);
      c.fillStyle = '#080a10'; c.fillRect(0, gy, w, h - gy);
      c.fillStyle = '#060810'; c.fillRect(w * .9, gy - m * .36, 4, m * .36); glow(c, w * .9, gy - m * .36, m * .16, [226, 200, 130], .6);
      // bare trees
      c.strokeStyle = '#060810'; [[.02, 1], [.7, .8]].forEach(([x, sc]) => { const br = (x0, y0, a, len, d) => { const x1 = x0 + Math.cos(a) * len, y1 = y0 + Math.sin(a) * len; c.lineWidth = Math.max(.8, d * 1.4); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); if (d > 1) { br(x1, y1, a - .4, len * .72, d - 1); br(x1, y1, a + .34, len * .7, d - 1); } }; br(w * x, gy, -Math.PI / 2, m * .2 * sc, 6); });
    });
    // him at the lit window: a head against the screen
    const wx = bx + bw * (.07 + 3 * .155), wy = gy - h * (.63 - .155);
    glow(ctx, wx + bw * .05, wy + h * .05, m * .16, [150, 180, 240], .3 + .06 * Math.sin(t * 11));
    ctx.fillStyle = '#0a0e18'; ctx.beginPath(); ctx.arc(wx + bw * .035, wy + h * .07, h * .018, 0, TAU); ctx.fill(); ctx.fillRect(wx + bw * .015, wy + h * .083, bw * .04, h * .02);
    // the code: one line after another, and the cursor at the end of the last
    const px = w * .66, pw = w * .3, ph = h * .56, py = h * .14, rows = 17, typed = seg(k, .05, .95) * rows;
    ctx.fillStyle = 'rgba(6,8,16,.9)'; ctx.fillRect(px, py, pw, ph); ctx.strokeStyle = 'rgba(159,182,230,.35)'; ctx.lineWidth = 1; ctx.strokeRect(px, py, pw, ph);
    for (let r = 0; r < Math.min(rows, Math.ceil(typed)); r++) { const full = hash(r * 3) * .6 + .2, part = r === Math.floor(typed) ? typed % 1 : 1, ind = (r * 7 % 3) * .06, y = py + ph * (.05 + r * .055); ctx.fillStyle = r % 5 === 0 ? '#9fb6e6' : r % 3 ? '#cfd6e6' : '#d9b866'; let x = px + pw * (.05 + ind); for (let j = 0; j < 5; j++) { const seg1 = pw * full * (.12 + hash(r * 5 + j) * .2); if (x + seg1 > px + pw * (.05 + ind) + pw * .82 * full * part) break; ctx.fillRect(x, y, seg1, ph * .018); x += seg1 + pw * .02; } if (r === Math.floor(typed) && Math.floor(t * 2) % 2) { ctx.fillStyle = '#fff'; ctx.fillRect(x, y - 2, pw * .014, ph * .026); } }
    flecks(ctx, w, h, { n: 40, seed: 6, color: 'rgba(200,120,60,.8)', size: m * .006, fall: .09, drift: .05, t });
    K.still('v6', (c) => vign(c, w, h, .6));
  }

  // ---- 2. The graph ----
  function graph(ctx, w, h, k, t) {
    const m = Math.min(w, h), { N, c0 } = NODES, z = mix(3.2, 1, smooth(seg(k, .05, .9))), on = Math.pow(seg(k, .04, .94), 1.7) * N.length;
    K.still('field', (c) => { c.fillStyle = '#04060e'; c.fillRect(0, 0, w, h); });
    const X = (n) => w / 2 + (n.x - mix(c0[0], .5, 1 - (z - 1) / 2.2)) * w * .9 * z, Y = (n) => h / 2 + (n.y - mix(c0[1], .5, 1 - (z - 1) / 2.2)) * h * .86 * z;
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(110,130,250,.3)'; ctx.beginPath();
    N.forEach((n, i) => { if (i >= on) return; n.to.forEach((j) => { ctx.moveTo(X(n), Y(n)); ctx.lineTo(X(N[j]), Y(N[j])); }); });
    ctx.stroke();
    N.forEach((n, i) => {
      const a = c01(on - i), s = m * .012 * n.s * Math.sqrt(z) * (a > 0 && a < 1 ? 1 + (1 - a) * 3 : 1);
      if (a <= 0) { ctx.fillStyle = 'rgba(120,130,160,.2)'; ctx.fillRect(X(n) - 1, Y(n) - 1, 2, 2); return; }
      ctx.globalAlpha = .5 + .5 * a; ctx.drawImage(DOT, X(n) - s * 2, Y(n) - s * 2, s * 4, s * 4); ctx.fillStyle = '#eef0ff'; ctx.fillRect(X(n) - 1.5, Y(n) - 1.5, 3, 3);
    });
    ctx.globalAlpha = 1;
    K.still('v5', (c) => vign(c, w, h, .5));
  }

  // ---- 3. The regatta ----
  function regatta(ctx, w, h, k, t) {
    const m = Math.min(w, h), y0 = h * .36, y1 = h * .72;
    K.still('river', (c) => {
      // both banks are drawn soft, and only the water between them sharp: the look of a model photographed close up
      c.filter = `blur(${Math.max(2, m * .008)}px)`;
      sky(c, w, h, [[0, '#9fb0b8'], [1, '#c9d0c8']], 0, y0);
      c.fillStyle = '#3a5a3a'; for (let i = 0; i < 30; i++) { c.beginPath(); c.ellipse(w * (i / 29), y0 - h * .15, m * .08, m * (.06 + hash(i) * .05), 0, 0, TAU); c.fill(); }
      c.fillStyle = '#6a8a4a'; c.fillRect(0, y0 - h * .13, w, h * .13);
      for (let i = 0; i < 9; i++) { const x = w * (.02 + i * .115); c.fillStyle = '#f0eee6'; poly(c, [[x, y0 - h * .05], [x + w * .045, y0 - h * .1], [x + w * .09, y0 - h * .05]]); c.fill(); c.fillRect(x + w * .006, y0 - h * .05, w * .078, h * .035); c.fillStyle = i % 2 ? '#b3324c' : '#2a4a7a'; c.fillRect(x + w * .044, y0 - h * .13, 2, h * .03); c.fillRect(x + w * .046, y0 - h * .13, w * .012, h * .012); }
      for (let i = 0; i < 260; i++) { c.fillStyle = ['#e6e2d6', '#2a3a5a', '#b3324c', '#e0c060', '#f0eee6'][i % 5]; c.fillRect(w * hash(i), y0 - h * (.004 + hash(i + 7) * .02), 3, 5); }
      c.fillStyle = '#5a7a44'; c.fillRect(0, y1, w, h - y1); for (let i = 0; i < 200; i++) { c.fillStyle = ['#e6e2d6', '#2a3a5a', '#b3324c', '#e0c060', '#1c2430'][i % 5]; c.fillRect(w * hash(i + 300), y1 + h * (.02 + hash(i + 90) * .2), 6, 9); }
      c.filter = 'none';
      const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#5f7f86'); g.addColorStop(1, '#3a5a66'); c.fillStyle = g; c.fillRect(0, y0, w, y1 - y0);
      c.fillStyle = '#e9e3d0'; for (const y of [y0 + (y1 - y0) * .16, y0 + (y1 - y0) * .86]) for (let x = 0; x < w; x += m * .07) { c.fillRect(x, y - 5, 3, 8); c.fillRect(x, y, m * .07, 1.5); }
    });
    // two eights: eight rowers and a cox, the blades all going in together
    const boat = (x, y, col, ph) => {
      const L = Math.min(m * .62, w * .5), st = Math.sin(t * 5 + ph), rec = Math.cos(t * 5 + ph);
      ctx.fillStyle = 'rgba(230,240,240,.35)'; for (let i = 0; i < 6; i++) ctx.fillRect(x - L * .5 - i * L * .1, y + 1 + i * .5, L * .08, 1.5);
      ctx.fillStyle = '#1c2430'; poly(ctx, [[x - L * .5, y], [x - L * .44, y - 3], [x + L * .46, y - 3], [x + L * .54, y], [x + L * .46, y + 3], [x - L * .44, y + 3]]); ctx.fill();
      for (let i = 0; i < 8; i++) { const rx = x - L * .34 + i * L * .09 + st * L * .014, sd = i % 2 ? 1 : -1; ctx.strokeStyle = '#e9e3d0'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(rx, y); ctx.lineTo(rx - st * L * .05, y + sd * L * .085); ctx.stroke(); ctx.fillStyle = col; ctx.fillRect(rx - st * L * .05 - 3, y + sd * L * .085 - 1.5, 7, 3); ctx.fillStyle = col; ctx.fillRect(rx - 3, y - 3, 6, 6); ctx.fillStyle = '#e6c8a4'; ctx.fillRect(rx - 1.5 + rec, y - 1.5, 3, 3); }
      ctx.fillStyle = '#e9e3d0'; ctx.fillRect(x - L * .42, y - 2, 4, 4);
    };
    const run = k * 1.25 - .2, ya = y0 + (y1 - y0) * .38, yb = y0 + (y1 - y0) * .64;
    boat(w * (run + .06 - .02 * Math.sin(k * 9)), ya, '#e08a2a', 0);
    boat(w * (run + .01 * Math.sin(k * 7) + mix(.03, 0, k)), yb, '#b3324c', 1.2);
    // the finish: a post on each bank and a line of flags across
    ctx.fillStyle = '#b3324c'; ctx.fillRect(w * .9, y0 - 6, 3, y1 - y0 + 12); ctx.fillStyle = 'rgba(240,238,230,.5)'; for (let y = y0; y < y1; y += 12) ctx.fillRect(w * .9 - 1, y, 5, 6);
    // a soft band at the top and the bottom of the frame
    K.still('tilt', (c) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(200,210,206,.55)'); g.addColorStop(.3, 'rgba(200,210,206,0)'); g.addColorStop(.74, 'rgba(60,80,60,0)'); g.addColorStop(1, 'rgba(40,56,40,.6)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  }

  // ---- 4 and 5. The table ----
  function room(c, w, h, m, fy, night) {
    sky(c, w, h, [[0, night ? '#03050a' : '#0c1220'], [1, night ? '#0a0e18' : '#1c2638']]);
    blocks(c, w, fy - m * .1, h * .46, 31, night ? '#05080e' : '#101a2a', { lit: night ? 'rgba(214,190,130,.5)' : 'rgba(200,210,230,.25)', bw: .07, dens: night ? .3 : .16 });
    c.fillStyle = '#04060a'; for (let x = 0; x <= w; x += Math.max(m * .34, w / 5)) c.fillRect(x - m * .008, 0, m * .016, fy); c.fillRect(0, fy - m * .1, w, m * .012);
    c.fillStyle = night ? '#05070c' : '#0a0e16'; c.fillRect(0, fy, w, h - fy);
  }
  function table(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .84, ty = fy - m * .16, s = m * .38, tx0 = w * .14, tx1 = w * .9;
    K.still('day', (c) => { room(c, w, h, m, fy, false); for (let i = 0; i < 4; i++) glow(c, w * (.18 + i * .22), h * .03, m * .2, [226, 214, 180], .3); });
    flecks(ctx, w, fy - m * .1, { n: 150, seed: 4, color: 'rgba(190,206,230,.3)', size: 1, fall: 1.3, drift: -.14, len: m * .04, t });
    // him, at one end, half turned away; the others in a row, facing him, with their pads
    seated(ctx, tx0 + s * .02, fy, s, { color: '#05070c', lean: mix(-.5, -.9, smooth(seg(k, .3, .7))) });
    [.5, .64, .78].forEach((x, i) => { seated(ctx, w * x + s * .3, fy, s * (1 + i * .02), { color: '#05070c', dir: -1, lean: .3 + .15 * Math.sin(k * 9 + i * 2) }); });
    ctx.fillStyle = '#0c1220'; ctx.fillRect(tx0 + s * .26, ty, tx1 - tx0 - s * .26, m * .024); ctx.fillStyle = '#05070c'; ctx.fillRect(tx0 + s * .4, ty + m * .024, m * .02, fy - ty); ctx.fillRect(tx1 - m * .06, ty + m * .024, m * .02, fy - ty);
    ctx.fillStyle = 'rgba(200,214,240,.18)'; ctx.fillRect(tx0 + s * .26, ty, tx1 - tx0 - s * .26, 2);
    [.46, .6, .74].forEach((x) => { ctx.fillStyle = '#e6d890'; ctx.fillRect(w * x, ty - 3, m * .06, 3); ctx.fillStyle = 'rgba(200,220,240,.5)'; ctx.fillRect(w * x + m * .08, ty - m * .03, m * .012, m * .03); });
    // one sheet of paper, pushed across to him
    ctx.fillStyle = '#eef0f6'; ctx.fillRect(mix(w * .44, tx0 + s * .4, smooth(seg(k, .2, .5))), ty - 3, m * .07, 3);
    K.still('v6t', (c) => vign(c, w, h, .6));
  }
  function refresh(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .84, ty = fy - m * .16, s = m * .38, x = w * .46;
    K.still('night', (c) => room(c, w, h, m, fy, true));
    glow(ctx, x + s * .5, ty - s * .12, m * .34, [150, 180, 250], .34 + .03 * Math.sin(t * 9));
    seated(ctx, x, fy, s, { color: '#05070c', lean: .5 });
    ctx.strokeStyle = 'rgba(150,180,250,.6)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x + s * .075, fy - s * .7, s * .076, -1, 1); ctx.stroke();
    ctx.fillStyle = '#0c1220'; ctx.fillRect(w * .14, ty, w * .76, m * .024); ctx.fillStyle = '#05070c'; ctx.fillRect(w * .2, ty + m * .024, m * .02, fy - ty); ctx.fillRect(w * .84, ty + m * .024, m * .02, fy - ty);
    ctx.fillStyle = '#1c2638'; ctx.fillRect(x + s * .34, ty - 3, s * .3, 3); ctx.fillStyle = '#9fb6e6'; poly(ctx, [[x + s * .6, ty - 3], [x + s * .64, ty - 3], [x + s * .76, ty - s * .22], [x + s * .72, ty - s * .22]]); ctx.fill();
    // the arrow: round once, wait, round again
    const cyc = (t * .4) % 1, a = smooth(seg(cyc, 0, .35)) * TAU, cx = Math.min(w * .78, x + s * 1.5), cy = h * .34, r = m * .07;
    ctx.strokeStyle = 'rgba(159,182,230,.8)'; ctx.lineWidth = Math.max(2, m * .008); ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(cx, cy, r, a - 1.2, a + 3.6); ctx.stroke();
    ctx.fillStyle = 'rgba(159,182,230,.8)'; ctx.save(); ctx.translate(cx + Math.cos(a + 3.6) * r, cy + Math.sin(a + 3.6) * r); ctx.rotate(a + 3.6 + Math.PI / 2); poly(ctx, [[-r * .3, -r * .22], [r * .12, 0], [-r * .3, r * .22]]); ctx.fill(); ctx.restore();
    K.still('v7', (c) => vign(c, w, h, .7));
  }

  SCENES.network = {
    len: 1000,
    rest: .34,
    init(el, st) {
      K = st.k = kit(el, {
        label: 'A brick dormitory at night with one lit window and lines of code being typed; a field of points lighting up and joining into a network; two rowing eights racing on a river between soft-focus banks; a long table with lawyers on one side and one young man on the other; the same man alone at night with a laptop.',
        kicker: 'Relationship status',
        readout: ['Members'],
        beats: [
          [.01, .15, 'Harvard, the autumn of 2003. Dumped an hour ago, he sits down in his room and starts to write code.'],
          [.17, .29, 'A site for people with a Harvard address. Then for a few other colleges.'],
          [.3, .41, 'Then for everyone.'],
          [.43, .59, 'At Henley, the twins who say the idea was theirs lose a boat race, narrowly.'],
          [.61, .81, 'Two lawsuits, two long tables. On the other side of one of them sits his best friend.'],
          [.83, .97, 'At the end he is alone with a laptop. He presses refresh, and waits, and presses it again.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .16, dorm], [.16, .42, graph], [.42, .6, regatta], [.6, .82, table], [.82, 1, refresh]]);
      st.k.read(0, p < .16 ? '0' : Math.round(Math.pow(seg(p, .16, .41), 3) * 1e6).toLocaleString('en'));
      st.k.beat(p);
    },
  };

  // One soft low chord that does not move, and keys being typed.
  Sound.beds.network = function () {
    return this.bed(1, (k) => {
      const lp = k.filter('lowpass', 520, .7); k.osc('triangle', 73.4, .07, lp); k.osc('sine', 110, .04); k.osc('sine', 220, .012);
      let n = 0; k.every(130, () => { if ((n++ % 17) < 10 && Math.random() < .65) this.burst(k.out, 'highpass', 3200, 1, .018, .03); });
    });
  };
}
