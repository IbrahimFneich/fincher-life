'use strict'; // so that a function declared in this file's block stays in the block
// Zodiac (2007). Five shots, cut with dips to black:
//   1 The Fourth   4 July 1969, night: a car parked on a gravel lot above a town, fireworks far off; a second car
//                  pulls in behind it with its lamps on, and somebody gets out with a torch. The shot ends there.
//   2 The letter   a desk seen from above: a sheet of symbols in blue felt pen; the symbols turn into typed letters
//                  one at a time, and never into words
//   3 The tower    the years go by as days and nights behind a skyline, and a tall thin pyramid of a tower goes up
//   4 The boxes    a man at a desk under a lamp at night; the wall fills with pinned pages and the floor with boxes
//   5 The basement a bare bulb, a man standing very still, dust coming down from the boards over his head, one
//                  footstep at a time; a second man at the foot of the stairs
// The chip in the corner is the year. No attack is drawn, and the cipher here is not the real one.
{
  let K;
  const DUSTY = sprite([[0, 'rgba(210,200,170,.5)'], [1, 'rgba(210,200,170,0)']]);
  const R = rng(69), GLY = Array.from({ length: 17 * 8 }, () => [Math.floor(R() * 9), 'ABCDEFGHIKLMNOPRSTUVWY'[Math.floor(R() * 22)], R()]);
  // nine made-up signs, drawn with a round pen in a box of size s
  function sign(ctx, n, x, y, s) {
    ctx.beginPath();
    if (n === 0) { ctx.arc(x, y, s * .36, 0, TAU); ctx.moveTo(x - s * .5, y); ctx.lineTo(x + s * .5, y); }
    else if (n === 1) { ctx.moveTo(x - s * .36, y + s * .36); ctx.lineTo(x, y - s * .4); ctx.lineTo(x + s * .36, y + s * .36); ctx.closePath(); }
    else if (n === 2) { ctx.rect(x - s * .32, y - s * .32, s * .64, s * .64); ctx.moveTo(x, y - s * .32); ctx.lineTo(x, y + s * .32); }
    else if (n === 3) { ctx.arc(x, y, s * .36, Math.PI, 0); ctx.closePath(); }
    else if (n === 4) { ctx.moveTo(x - s * .36, y - s * .36); ctx.lineTo(x + s * .36, y + s * .36); ctx.moveTo(x + s * .36, y - s * .36); ctx.lineTo(x - s * .36, y + s * .36); ctx.moveTo(x - s * .4, y); ctx.lineTo(x + s * .4, y); }
    else if (n === 5) { ctx.arc(x, y, s * .36, 0, TAU); ctx.moveTo(x + s * .1, y); ctx.arc(x, y, s * .1, 0, TAU); }
    else if (n === 6) { ctx.moveTo(x - s * .36, y - s * .36); ctx.lineTo(x - s * .36, y + s * .36); ctx.lineTo(x + s * .36, y + s * .36); ctx.moveTo(x, y - s * .36); ctx.lineTo(x, y + s * .1); }
    else if (n === 7) { ctx.arc(x, y - s * .12, s * .24, 0, TAU); ctx.moveTo(x, y + s * .12); ctx.lineTo(x, y + s * .42); ctx.moveTo(x - s * .2, y + s * .28); ctx.lineTo(x + s * .2, y + s * .28); }
    else { ctx.moveTo(x - s * .36, y + s * .3); ctx.lineTo(x - s * .12, y - s * .3); ctx.lineTo(x + s * .12, y + s * .3); ctx.lineTo(x + s * .36, y - s * .3); }
    ctx.stroke();
  }

  function fourth(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .72;
    K.still('lot', (c) => {
      sky(c, w, h, [[0, '#040812'], [1, '#14233a']], 0, gy);
      flecks(c, w, gy * .8, { n: 90, seed: 3, color: '#cdd7e6', size: 1.4 });
      ridge(c, w, h, gy - m * .1, m * .1, 3, 8, '#0a1322');
      c.fillStyle = 'rgba(232,206,130,.7)'; for (let i = 0; i < 70; i++) c.fillRect(w * hash(i), gy - m * (.02 + hash(i + 9) * .08), 2, 2);
      c.fillStyle = '#050a12'; for (let i = 0; i < 9; i++) { const x = w * (hash(i + 40) * 1.1 - .05), s = m * (.16 + hash(i + 50) * .14); if (x > w * .3 && x < w * .8) continue; c.beginPath(); c.ellipse(x, gy - s * .7, s * .5, s * .75, 0, 0, TAU); c.fill(); c.fillRect(x - s * .04, gy - s * .3, s * .08, s * .3); }
      const g = c.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#1a2330'); g.addColorStop(1, '#06090e'); c.fillStyle = g; c.fillRect(0, gy, w, h - gy);
    });
    // fireworks over the town, a long way off
    for (let i = 0; i < 4; i++) { const u = ((t * .22 + i * .29) % 1), x = w * (.3 + hash(i + Math.floor(t * .22 + i * .29) * 7) * .5), y = gy - m * (.26 + hash(i * 3) * .12), r = m * .07 * Math.min(1, u * 2.2), col = [[226, 150, 120], [190, 206, 240], [226, 214, 150], [170, 220, 190]][i]; ctx.strokeStyle = rgba(col, (1 - u) * .8); ctx.lineWidth = 1.2; ctx.beginPath(); for (let j = 0; j < 14; j++) { const a = j / 14 * TAU; ctx.moveTo(x + Math.cos(a) * r * .35, y + Math.sin(a) * r * .35 + u * u * m * .02); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r + u * u * m * .03); } ctx.stroke(); }
    const y = gy + (h - gy) * .5, s = m * .44, px = w * .6;
    const stop = smooth(seg(k, .2, .62)), x2 = mix(-.3 * w, px - s * 1.05, stop), out = seg(k, .72, 1);
    cone(ctx, x2 + s * .48, y - s * .1, w * .5, .16, 0, [226, 230, 236], .14 + .2 * stop);
    car(ctx, px, y, s, { color: '#7a4a34', glass: 'rgba(160,190,220,.22)' });
    car(ctx, x2, y, s, { color: '#05080c', lights: 1 });
    if (out > 0) { const hx = x2 + s * .2 + out * s * .25; human(ctx, hx, y + m * .01, m * .2, { color: '#020406', walk: out * 2 }); cone(ctx, hx + m * .04, y - m * .1, m * .5, .1, -.05, [255, 250, 220], .55); }
    K.still('v7', (c) => vign(c, w, h, .7));
  }

  // ---- 2. The letter ----
  function letter(ctx, w, h, k, t) {
    const m = Math.min(w, h), pw = Math.min(w * .84, h * 1.15), ph = pw * .58, x0 = (w - pw) / 2, y0 = h * .48 - ph / 2;
    K.still('desk', (c) => {
      c.fillStyle = '#3a2c1c'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(0,0,0,${.03 + hash(i) * .05})`; c.fillRect(0, hash(i + 3) * h, w, 1 + hash(i + 6) * 3); }
      // an envelope with too many stamps, and the ring of a coffee cup
      c.save(); c.translate(x0 + pw * .86, y0 - ph * .06); c.rotate(.2); c.fillStyle = '#d9cfae'; c.fillRect(0, 0, pw * .3, pw * .15); for (let i = 0; i < 4; i++) { c.fillStyle = ['#8a3a2e', '#2a5a7a', '#8a3a2e', '#4a6a3a'][i]; c.fillRect(pw * (.18 + (i % 2) * .055), pw * (.015 + Math.floor(i / 2) * .05), pw * .045, pw * .04); } c.restore();
      c.strokeStyle = 'rgba(60,30,10,.35)'; c.lineWidth = m * .008; c.beginPath(); c.arc(x0 - pw * .01, y0 + ph * 1.02, m * .07, 0, TAU); c.stroke();
      c.save(); c.translate(w / 2, h * .48); c.rotate(-.015); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-pw / 2 + 8, -ph / 2 + 10, pw, ph); c.fillStyle = '#e9e3cf'; c.fillRect(-pw / 2, -ph / 2, pw, ph); c.fillStyle = 'rgba(120,110,80,.12)'; c.fillRect(-pw / 2, -ph * .17, pw, 2); c.fillRect(-pw / 2, ph * .17, pw, 2); c.restore();
    });
    ctx.save(); ctx.translate(w / 2, h * .48); ctx.rotate(-.015);
    const cw = pw * .9 / 17, rh = ph * .84 / 8, solved = seg(k, .12, .95) * GLY.length;
    ctx.lineCap = ctx.lineJoin = 'round';
    GLY.forEach(([n, ch, rnd], i) => {
      const x = -pw * .45 + (i % 17 + .5) * cw, y = -ph * .42 + (Math.floor(i / 17) + .5) * rh;
      // they are solved out of order, the way a real one gives way
      const turn = c01(solved - rnd * GLY.length * .85 - i * .1 + 8);
      if (turn < 1) { ctx.globalAlpha = 1 - turn; ctx.strokeStyle = '#1f4f9a'; ctx.lineWidth = Math.max(1.4, cw * .08); sign(ctx, n, x, y, cw * .8); }
      if (turn > 0) { ctx.globalAlpha = turn; type(ctx, ch, x, y + cw * .22, cw * .7, '#1a1810', { align: 'center' }); }
    });
    ctx.globalAlpha = 1; ctx.restore();
    // a lamp somewhere above the desk
    K.still('pool', (c) => { const g = c.createRadialGradient(w * .44, h * .4, m * .2, w * .44, h * .4, Math.hypot(w, h) * .62); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,6,2,.78)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
  }

  // ---- 3. The tower ----
  function tower(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .8, day = (Math.sin(k * TAU * 5 - 1.2) + 1) / 2, cx = w * .56, H = h * .66, wb = H * .14;
    sky(ctx, w, h, [[0, rgba(mixc([6, 10, 22], [120, 160, 200], day))], [1, rgba(mixc([24, 30, 50], [226, 200, 160], day))]], 0, gy);
    const sun = (k * 5 - .19) % 1; ctx.fillStyle = day > .5 ? 'rgba(255,240,200,.9)' : 'rgba(210,220,240,.8)'; ctx.beginPath(); ctx.arc(w * (1.05 - ((sun * 2) % 1) * 1.1), gy - Math.sin(((sun * 2) % 1) * Math.PI) * h * .6, m * .022, 0, TAU); ctx.fill();
    for (let i = 0; i < 5; i++) { const x = ((hash(i) + k * (1.5 + i * .5)) % 1.3 - .15) * w; ctx.fillStyle = rgba(mixc([40, 46, 66], [240, 236, 226], day), .5); ctx.beginPath(); ctx.ellipse(x, h * (.14 + i * .07), m * .16, m * .016, 0, 0, TAU); ctx.fill(); }
    const lit = `rgba(232,208,140,${(.7 * (1 - day)).toFixed(3)})`, body = rgba(mixc([8, 12, 22], [60, 66, 78], day));
    blocks(ctx, w, gy, h * .34, 17, body, { lit: day < .5 ? lit : null, bw: .06, dens: .3 });
    // the tower: finished up to where the years have got to, bare steel for a little way above that, a crane on top
    const f = seg(k, .04, .9), fs = Math.min(1, f + .09), hw = (u) => wb * (1 - u * .96);
    ctx.strokeStyle = rgba(mixc([70, 80, 100], [40, 44, 52], day)); ctx.lineWidth = 1; ctx.beginPath();
    for (let u = f; u < fs; u += .018) { ctx.moveTo(cx - hw(u), gy - u * H); ctx.lineTo(cx + hw(u), gy - u * H); }
    [-1, -.33, .33, 1].forEach((q) => { ctx.moveTo(cx + q * hw(f), gy - f * H); ctx.lineTo(cx + q * hw(fs), gy - fs * H); }); ctx.stroke();
    ctx.fillStyle = rgba(mixc([16, 22, 36], [214, 210, 200], day)); poly(ctx, [[cx - wb, gy], [cx + wb, gy], [cx + hw(f), gy - f * H], [cx - hw(f), gy - f * H]]); ctx.fill();
    ctx.fillStyle = day < .5 ? lit : 'rgba(40,50,70,.35)'; for (let u = .02; u < f; u += .022) ctx.fillRect(cx - hw(u) * .86, gy - u * H, hw(u) * 1.72, H * .007);
    if (f < 1) { const ty = gy - fs * H, a = Math.sin(k * 40) * .5; ctx.strokeStyle = '#c8552b'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, ty); ctx.lineTo(cx, ty - m * .05); ctx.moveTo(cx - Math.cos(a) * m * .03, ty - m * .05 + Math.sin(a) * m * .01); ctx.lineTo(cx + Math.cos(a) * m * .09, ty - m * .05 - Math.sin(a) * m * .02); ctx.stroke(); }
    ctx.fillStyle = rgba(mixc([4, 6, 12], [40, 44, 50], day)); ctx.fillRect(0, gy, w, h - gy);
    // lamps of the cars along the front, at night
    if (day < .5) for (let i = 0; i < 30; i++) { const x = ((hash(i) + t * .03 * (i % 2 ? 1 : -1)) % 1 + 1) % 1 * w; ctx.fillStyle = i % 2 ? 'rgba(255,240,200,.8)' : 'rgba(220,60,40,.8)'; ctx.fillRect(x, gy + m * .02 + (i % 2) * m * .012, 3, 2); }
  }

  // ---- 4. The boxes ----
  function files(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .8, dx = w * .5;
    K.still('study', (c) => { sky(c, w, h, [[0, '#0c0d10'], [1, '#1c1a16']]); c.fillStyle = '#0a0907'; c.fillRect(0, fy, w, h - fy); c.fillStyle = '#122030'; c.fillRect(w * .78, h * .14, w * .14, h * .32); c.fillStyle = '#0a0907'; c.fillRect(w * .848, h * .14, 4, h * .32); c.fillRect(w * .78, h * .29, w * .14, 4); });
    ctx.save(); ctx.beginPath(); ctx.rect(w * .78, h * .14, w * .14, h * .32); ctx.clip(); flecks(ctx, w, h, { n: 160, seed: 9, color: 'rgba(160,190,220,.4)', size: 1, fall: 1.4, drift: -.1, len: m * .03, t }); ctx.restore();
    // the wall: pages, a map, clippings, more of them every year, and string between them
    const pins = Math.floor(seg(k, 0, .9) * 44), P = [];
    for (let i = 0; i < pins; i++) { const x = w * (.05 + hash(i * 3) * .68), y = h * (.08 + hash(i * 5 + 1) * .44), pw = m * (.05 + hash(i + 7) * .05), ph = pw * (i % 5 === 0 ? .7 : 1.3); ctx.save(); ctx.translate(x, y); ctx.rotate((hash(i + 11) - .5) * .2); ctx.fillStyle = i % 5 === 0 ? '#b9c2a8' : i % 3 ? '#d9d1b8' : '#c9bfa0'; ctx.fillRect(-pw / 2, -ph / 2, pw, ph); ctx.fillStyle = 'rgba(30,26,18,.45)'; for (let j = 0; j < 5; j++) ctx.fillRect(-pw * .38, -ph * .34 + j * ph * .15, pw * (.5 + hash(i + j) * .26), 1.5); ctx.fillStyle = '#8a2a1c'; ctx.fillRect(-2, -ph / 2 + 2, 4, 4); ctx.restore(); P.push([x, y]); }
    ctx.strokeStyle = 'rgba(160,50,40,.55)'; ctx.lineWidth = 1; ctx.beginPath(); for (let i = 4; i < P.length; i += 3) { ctx.moveTo(P[i][0], P[i][1]); ctx.lineTo(P[i - 4][0], P[i - 4][1]); } ctx.stroke();
    // boxes of files on the floor, stacking up
    const n = Math.floor(k * 26);
    for (let i = 0; i < n; i++) { const col = i % 7, row = Math.floor(i / 7), x = w * (.04 + col * .09) + (col > 2 ? w * .34 : 0), bw = m * .12; ctx.fillStyle = ['#6a563a', '#5a4a34', '#74603e'][i % 3]; ctx.fillRect(x, fy - (row + 1) * m * .075, bw, m * .07); ctx.fillStyle = '#d9d1b8'; ctx.fillRect(x + bw * .3, fy - (row + 1) * m * .075 + m * .02, bw * .4, m * .02); }
    // him: at the desk, under the lamp, not going home
    const s = m * .36;
    glow(ctx, dx + s * .3, fy - s * .62, m * .34, [255, 220, 150], .4);
    ctx.fillStyle = '#0a0907'; ctx.fillRect(dx - s * .1, fy - s * .42, s * 1.1, s * .05); ctx.fillRect(dx, fy - s * .42, s * .05, s * .42); ctx.fillRect(dx + s * .9, fy - s * .42, s * .05, s * .42);
    ctx.fillRect(dx + s * .62, fy - s * .7, s * .03, s * .28); ctx.fillStyle = '#c9a85a'; ctx.beginPath(); ctx.ellipse(dx + s * .56, fy - s * .7, s * .12, s * .05, -.3, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#e9e3cf'; ctx.fillRect(dx + s * .2, fy - s * .44, s * .3, s * .02);
    seated(ctx, dx - s * .06, fy, s, { color: '#14110c', lean: .7 + .1 * Math.sin(t * .5) });
    K.still('v7b', (c) => vign(c, w, h, .7));
  }

  // ---- 5. The basement ----
  function cellar(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .82, cy = h * .16;
    K.still('cellar', (c) => {
      sky(c, w, h, [[0, '#060605'], [1, '#141310']]);
      c.fillStyle = '#0c0b09'; c.fillRect(0, 0, w, cy); c.fillStyle = '#17150f'; for (let x = 0; x < w; x += m * .14) c.fillRect(x, cy - m * .03, m * .02, m * .03);
      c.fillStyle = '#080706'; c.fillRect(0, fy, w, h - fy);
      // shelves of flat round cans along the back wall, and framed sheets above them
      for (let r = 0; r < 3; r++) { c.fillStyle = '#12100c'; c.fillRect(w * .06, h * (.44 + r * .12), w * .5, 3); for (let i = 0; i < 16; i++) { c.fillStyle = `rgb(${46 + 20 * hash(i + r * 7) | 0},${44 + 16 * hash(i * 3 + r) | 0},${36})`; c.fillRect(w * (.07 + i * .03), h * (.44 + r * .12) - m * .05, w * .026, m * .05); } }
      for (let i = 0; i < 4; i++) { c.fillStyle = '#2a261c'; c.fillRect(w * (.08 + i * .12), h * .22, w * .09, h * .14); c.fillStyle = '#17150f'; c.fillRect(w * (.09 + i * .12), h * .235, w * .07, h * .11); }
      // the stairs, on the right, up to a door with light under it
      c.fillStyle = '#0c0b09'; for (let i = 0; i < 9; i++) c.fillRect(w * .7 + i * w * .03, fy - (i + 1) * (fy - cy) / 9.5, w * .3, (fy - cy) / 9.5 + 1);
      c.fillStyle = '#c9a85a'; c.fillRect(w * .955, cy + m * .012, w * .04, 3);
    });
    const fl = .75 + .25 * noise1(t * 6), bx = w * .4, by = cy + m * .1;
    ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx, cy); ctx.lineTo(bx, by); ctx.stroke();
    cone(ctx, bx, by, h * .7, .75, Math.PI / 2, [255, 226, 160], .22 * fl); glow(ctx, bx, by, m * .07, [255, 236, 190], .9 * fl);
    // footsteps overhead: each one shakes a little dust out of the boards
    const steps = 7, cur = seg(k, .2, .85) * steps;
    for (let i = 0; i < steps; i++) { const a = c01(cur - i), x = w * (.12 + i * .08); if (a <= 0) continue; ctx.fillStyle = `rgba(255,226,160,${(.4 * (1 - c01(cur - i - 1))).toFixed(3)})`; ctx.fillRect(x - m * .04, cy - 3, m * .08, 3); for (let j = 0; j < 5; j++) { const u = c01((cur - i) * .5 + j * .04 - .1), d = m * (.02 + u * .05); ctx.globalAlpha = Math.sin(c01(u) * Math.PI) * .5; ctx.drawImage(DUSTY, x + (hash(i * 5 + j) - .5) * m * .06 - d / 2, cy + u * h * .3, d, d); } ctx.globalAlpha = 1; }
    // him, in the middle of the room, looking up; and the other one, between him and the stairs
    human(ctx, w * .34, fy + m * .02, m * .34, { color: '#2a2418', coat: .3 });
    human(ctx, w * .68, fy + m * .02, m * .38, { color: '#020201', coat: .5, dir: -1 });
    K.still('v8', (c) => vign(c, w, h, .8));
    const black = seg(k, .92, 1); if (black > 0) { ctx.fillStyle = `rgba(0,0,0,${black.toFixed(3)})`; ctx.fillRect(0, 0, w, h); }
  }

  SCENES.cipher = {
    len: 1000,
    rest: .27,
    init(el, st) {
      K = st.k = kit(el, {
        label: 'A parked car at night with fireworks far away and a second car pulling in behind it; a sheet of symbols on a desk turning into letters; a tall pyramid-shaped tower being built while days and nights pass; a man at a desk among boxes and a wall of pinned pages; a man in a basement under a bare bulb with dust falling from footsteps overhead.',
        kicker: 'This is not a serial-killer film',
        readout: ['Year'],
        beats: [
          [.01, .15, '4 July 1969, Vallejo. A car is parked at Blue Rock Springs. Another one pulls in behind it.'],
          [.17, .35, 'Letters begin to arrive at the newspapers. One of them comes with a cipher.'],
          [.37, .55, 'The years go by. A tower goes up over the city. Nobody is charged.'],
          [.57, .77, 'The detectives move on. A cartoonist at the paper does not: boxes, handwriting, dates.'],
          [.79, .97, 'A basement, in the rain. The man who lives here says he lives alone. Over their heads, a board creaks.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .16, fourth], [.16, .36, letter], [.36, .56, tower], [.56, .78, files], [.78, 1, cellar]]);
      st.k.read(0, String(p < .36 ? 1969 : p < .56 ? 1969 + Math.min(3, Math.floor((p - .36) / .2 * 4)) : p < .78 ? 1973 + Math.min(4, Math.floor((p - .56) / .22 * 5)) : 1978));
      [.84, .87, .9].forEach((at, i) => { if (cross(st, `step${i}`, p, at)) Sound.thump(80, .28); });
      st.k.beat(p);
    },
  };

  // A newsroom late at night: a long low room, and one typewriter somewhere, in bursts.
  Sound.beds.cipher = function () {
    return this.bed(1, (k) => {
      k.noise('lowpass', 240, .5, .09); k.osc('sine', 65.4, .05);
      let n = 0; k.every(140, () => { if ((n++ % 23) < 9 && Math.random() < .7) this.burst(k.out, 'bandpass', 2100, 3, .025, .05); });
    });
  };
}
