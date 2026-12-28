'use strict'; // so that a function declared in this file's block stays in the block
// The Curious Case of Benjamin Button (2008). Five shots in brass, sepia and lamplight, cut with dips to black:
//   1 The clock   a railway station hall, 1918: a great clock is unveiled over the crowd, and its hands go backwards
//   2 The porch   evening at a big wooden house full of old people; on the steps, a baby in a blanket; then a very
//                 small old man in a wheelchair among the rocking chairs
//   3 The tug     a tugboat on a night sea, a man at the bow, a searchlight going round
//   4 The pier    two people on a pier at sunset. Across the shot he goes from a small bent old man to a man in his
//                 prime to a boy to a baby; she goes from a little girl to a woman to an old woman with a stick.
//                 In the middle they are the same height, and hold hands.
//   5 The flood   an old woman on a bench with a baby in her arms; then the clock in a storeroom, the water rising
//                 round it, the hands still going backwards
// The chip in the corner is a clock running the wrong way.
{
  let K;
  const WARM = sprite([[0, 'rgba(255,214,140,.6)'], [.5, 'rgba(255,200,120,.16)'], [1, 'rgba(255,200,120,0)']]);

  // The clock: a brass ring, twelve marks, two hands that turn anticlockwise.
  function face(ctx, x, y, r, turns) {
    ctx.fillStyle = '#b98a3a'; ctx.beginPath(); ctx.arc(x, y, r * 1.12, 0, TAU); ctx.fill();
    ctx.fillStyle = '#efe4c8'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#2a2014'; ctx.lineCap = 'butt'; ctx.lineWidth = Math.max(1, r * .04); ctx.beginPath();
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.moveTo(x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8); ctx.lineTo(x + Math.cos(a) * r * .93, y + Math.sin(a) * r * .93); }
    ctx.stroke();
    ctx.lineCap = 'round'; const am = -turns * TAU - Math.PI / 2, ah = -turns / 12 * TAU + 1;
    ctx.lineWidth = Math.max(1.5, r * .07); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ah) * r * .5, y + Math.sin(ah) * r * .5); ctx.stroke();
    ctx.lineWidth = Math.max(1, r * .045); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(am) * r * .78, y + Math.sin(am) * r * .78); ctx.stroke();
    ctx.fillStyle = '#2a2014'; ctx.beginPath(); ctx.arc(x, y, r * .06, 0, TAU); ctx.fill();
  }

  function station(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .82, cx = w / 2, cy = h * .3;
    K.still('hall', (c) => {
      sky(c, w, h, [[0, '#120d07'], [1, '#3a2a17']]);
      // a vaulted hall: arches down both sides, tall windows at the end with the light coming through them
      for (let i = 0; i < 5; i++) { const x = cx + (i - 2) * w * .2; c.fillStyle = '#e9c88a'; c.beginPath(); c.moveTo(x - w * .05, h * .62); c.lineTo(x - w * .05, h * .28); c.arc(x, h * .28, w * .05, Math.PI, 0); c.lineTo(x + w * .05, h * .62); c.fill(); c.fillStyle = 'rgba(233,200,138,.07)'; poly(c, [[x - w * .05, h * .28], [x + w * .05, h * .28], [x + w * .12, gy], [x - w * .12, gy]]); c.fill(); }
      c.fillStyle = '#1a1209'; for (let i = 0; i < 6; i++) c.fillRect(cx + (i - 2.5) * w * .2 - m * .02, 0, m * .04, gy);
      c.fillRect(0, h * .62, w, m * .02); c.fillStyle = '#241a0e'; c.fillRect(0, gy, w, h - gy);
      // bunting
      c.strokeStyle = '#1a1209'; c.lineWidth = 1; c.beginPath(); c.moveTo(0, h * .1); c.quadraticCurveTo(cx, h * .22, w, h * .1); c.stroke();
      for (let i = 0; i < 24; i++) { const u = (i + .5) / 24, x = u * w, y = h * .1 + Math.sin(u * Math.PI) * h * .06; c.fillStyle = ['#8a2a1c', '#e9dcc0', '#2a3a5a'][i % 3]; poly(c, [[x - m * .012, y], [x + m * .012, y], [x, y + m * .03]]); c.fill(); }
      // the crowd, hats on, looking up
      for (let i = 0; i < 46; i++) { const d = hash(i * 3), x = w * hash(i), s = m * (.12 + d * .14); human(c, x, gy + d * (h - gy) * 1.2, s, { color: d > .5 ? '#0c0805' : '#1e150b', coat: hash(i + 2) > .5 ? .8 : .2 }); if (i % 2) { c.fillRect(x - s * .12, gy + d * (h - gy) * 1.2 - s * .99, s * .24, s * .025); c.fillRect(x - s * .07, gy + d * (h - gy) * 1.2 - s * 1.07, s * .14, s * .09); } }
    });
    // the cloth comes off the clock
    const r = Math.min(m * .15, w * .16), off = smooth(seg(k, .08, .34));
    face(ctx, cx, cy, r, t * .12 + k * 4);
    if (off < 1) { ctx.fillStyle = '#5a1c14'; ctx.beginPath(); ctx.moveTo(cx - r * 1.3, cy - r * 1.3 + off * r * 3); ctx.lineTo(cx + r * 1.3, cy - r * 1.3 + off * r * 3); ctx.lineTo(cx + r * 1.2, cy + r * 1.5 + off * r * 4.4); ctx.quadraticCurveTo(cx, cy + r * 1.2 + off * r * 4.4, cx - r * 1.2, cy + r * 1.5 + off * r * 4.4); ctx.closePath(); ctx.globalAlpha = 1 - off * off; ctx.fill(); ctx.globalAlpha = 1; }
    K.still('v6', (c) => vign(c, w, h, .6));
  }

  // ---- 2. The porch ----
  function porch(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .8, py = gy - m * .1;
    K.still('home', (c) => {
      sky(c, w, h, [[0, '#0f1420'], [.7, '#5a3a2a'], [1, '#b9743a']], 0, gy);
      ridge(c, w, h, gy - m * .2, m * .2, 3, 5, '#0d0f10');
      // the house: two floors of tall windows, a porch right across the front on thin posts, steps in the middle
      c.fillStyle = '#17120c'; c.fillRect(w * .06, gy - m * .62, w * .88, m * .62); poly(c, [[w * .03, gy - m * .62], [w * .5, gy - m * .86], [w * .97, gy - m * .62]]); c.fill();
      for (let r = 0; r < 2; r++) for (let i = 0; i < 7; i++) { c.fillStyle = hash(i + r * 9) < .6 ? '#e6b86a' : '#241a0e'; c.fillRect(w * (.1 + i * .122), gy - m * (.56 - r * .28), w * .06, m * .2); c.fillStyle = '#17120c'; c.fillRect(w * (.1 + i * .122) + w * .028, gy - m * (.56 - r * .28), 3, m * .2); }
      c.fillStyle = '#0d0a06'; c.fillRect(w * .03, gy - m * .34, w * .94, m * .025); for (let i = 0; i < 9; i++) c.fillRect(w * (.05 + i * .112), gy - m * .34, m * .016, m * .26);
      c.fillStyle = '#2a2014'; c.fillRect(w * .03, py, w * .94, m * .02); for (let i = 0; i < 4; i++) c.fillRect(w * .42 - i * m * .02, py + i * m * .026, w * .16 + i * m * .04, m * .028);
      const g = c.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#1a160e'); g.addColorStop(1, '#070604'); c.fillStyle = g; c.fillRect(0, gy + m * .004, w, h - gy);
    });
    for (let i = 0; i < 5; i++) ctx.drawImage(WARM, w * (.12 + i * .2) - m * .2, gy - m * .5, m * .4, m * .4);
    // the old people in their rocking chairs
    [.14, .26, .7, .84].forEach((x, i) => { const a = Math.sin(t * .8 + i * 1.7) * .06; ctx.save(); ctx.translate(w * x, py); ctx.rotate(a); seated(ctx, 0, 0, m * .26, { color: '#0d0a06', dir: i < 2 ? 1 : -1, lean: -.4 }); ctx.strokeStyle = '#0d0a06'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -m * .2, m * .2, Math.PI * .4, Math.PI * .6); ctx.stroke(); ctx.restore(); });
    const a = seg(k, 0, .42), b = seg(k, .5, 1);
    if (a < 1) { // the baby, on the steps, and the door opening
      ctx.globalAlpha = 1 - seg(a, .8, 1); ctx.fillStyle = '#e9dcc0'; ctx.beginPath(); ctx.ellipse(w * .5, py + m * .04, m * .035, m * .018, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#c9a888'; ctx.beginPath(); ctx.arc(w * .5 - m * .03, py + m * .034, m * .012, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
      const open = smooth(seg(a, .3, .6)); ctx.fillStyle = '#e6b86a'; ctx.fillRect(w * .485, py - m * .24, w * .03 * open, m * .24);
      if (open > .5) human(ctx, w * .5, py, m * .25, { color: '#0d0a06', coat: 1, walk: seg(a, .5, .8) * 2 });
    }
    if (b > 0) { // years later: a small bent old man in a wheelchair, in among the others
      const x = w * mix(.56, .46, smooth(b)), s = m * .17; ctx.globalAlpha = c01(b * 4);
      ctx.strokeStyle = '#b98a3a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x - s * .05, py - s * .3, s * .3, 0, TAU); ctx.stroke(); ctx.beginPath(); for (let i = 0; i < 6; i++) { const q = i / 6 * Math.PI + b * 9; ctx.moveTo(x - s * .05 - Math.cos(q) * s * .3, py - s * .3 - Math.sin(q) * s * .3); ctx.lineTo(x - s * .05 + Math.cos(q) * s * .3, py - s * .3 + Math.sin(q) * s * .3); } ctx.stroke();
      ctx.save(); ctx.translate(0, -s * .34); seated(ctx, x, py, s, { color: '#d9c7a0', dir: -1, lean: .8, chair: false }); ctx.restore();
      ctx.fillStyle = '#efe4c8'; ctx.beginPath(); ctx.arc(x - s * .112, py - s * 1.07, s * .05, Math.PI * .9, Math.PI * 2.1); ctx.fill(); ctx.globalAlpha = 1;
    }
    flecks(ctx, w, h, { n: 26, seed: 14, color: 'rgba(240,220,130,.9)', size: 2, fall: -.01, drift: .012, t, top: .4, bottom: .9 });
  }

  // ---- 3. The tug ----
  function tug(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .6;
    K.still('sea', (c) => { sky(c, w, h, [[0, '#060a14'], [1, '#1c2a3c']], 0, gy); flecks(c, w, gy, { n: 130, seed: 5, color: '#dfe6f0', size: 1.3 }); glow(c, w * .2, h * .16, m * .3, [230, 220, 190], .3); c.fillStyle = '#efe4c8'; c.beginPath(); c.arc(w * .2, h * .16, m * .03, 0, TAU); c.fill(); const g = c.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#16263a'); g.addColorStop(1, '#03060a'); c.fillStyle = g; c.fillRect(0, gy, w, h - gy); c.fillStyle = 'rgba(239,228,200,.18)'; poly(c, [[w * .16, gy], [w * .24, gy], [w * .34, h], [w * .06, h]]); c.fill(); });
    const wave = (x, row) => Math.sin(x * .012 + t * 1.1 + row) * m * .012 * (1 + row * .5) + Math.sin(x * .031 + t * .7) * m * .005;
    const bx = w * mix(.2, .6, k), by = gy + (h - gy) * .34, s = Math.min(m * .5, w * .46), bob = wave(bx, 1), roll = Math.cos(bx * .012 + t * 1.1 + 1) * .05;
    ctx.strokeStyle = 'rgba(190,210,230,.14)'; ctx.lineWidth = 1; for (let i = 0; i < 4; i++) { const y = gy + (h - gy) * (.08 + i * .08); ctx.beginPath(); for (let x = 0; x <= w + 30; x += 30) ctx.lineTo(x, y + wave(x, i * .5)); ctx.stroke(); }
    ctx.save(); ctx.translate(bx, by + bob); ctx.rotate(roll);
    cone(ctx, s * .1, -s * .5, w * .7, .07, -.25 + Math.sin(t * .5) * .5, [255, 236, 190], .3);
    ctx.fillStyle = '#0a0d12'; poly(ctx, [[-s * .5, -s * .1], [s * .46, -s * .1], [s * .56, -s * .2], [s * .4, s * .06], [-s * .44, s * .06]]); ctx.fill();
    ctx.fillStyle = '#7a2a1c'; ctx.fillRect(-s * .46, -s * .02, s * .88, s * .03);
    ctx.fillStyle = '#d9cdb0'; ctx.fillRect(-s * .2, -s * .3, s * .36, s * .2); ctx.fillStyle = '#e6b86a'; for (let i = 0; i < 3; i++) ctx.fillRect(-s * .16 + i * s * .1, -s * .26, s * .06, s * .06);
    ctx.fillStyle = '#d9cdb0'; ctx.fillRect(-s * .12, -s * .44, s * .2, s * .14); ctx.fillStyle = '#0a0d12'; ctx.fillRect(-s * .34, -s * .46, s * .08, s * .36); ctx.fillStyle = '#7a2a1c'; ctx.fillRect(-s * .34, -s * .42, s * .08, s * .04);
    ctx.fillRect(s * .09, -s * .7, 2, s * .26); glow(ctx, s * .1, -s * .7, s * .06, [255, 236, 190], .9);
    human(ctx, s * .38, -s * .1, s * .2, { color: '#0a0d12', coat: .5 });
    ctx.restore();
    for (let i = 0; i < 9; i++) { const u = ((t * .1 + i / 9) % 1), d = s * (.06 + u * .2); ctx.globalAlpha = (1 - u) * .4; ctx.drawImage(WARM, bx - s * .3 - u * s * .5 - d / 2, by - s * .5 - u * s * .5 - d / 2, d, d); }
    ctx.globalAlpha = 1; ctx.fillStyle = '#060a10'; ctx.beginPath(); ctx.moveTo(0, h); for (let x = 0; x <= w + 30; x += 30) ctx.lineTo(x, by + m * .05 + wave(x, 1.5)); ctx.lineTo(w, h); ctx.fill();
  }

  // Somebody at a given point of a life: u 0…1 is infant to very old. Drawn standing on x, y; full is an adult's height.
  function aged(ctx, x, y, full, u, dir, col, dress) {
    const hgt = full * (u < .22 ? mix(.3, .96, smooth(u / .22)) : u < .7 ? 1 : mix(1, .84, (u - .7) / .3)), old = seg(u, .66, 1);
    if (u < .05) { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y - full * .04, full * .09, full * .04, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(x - dir * full * .08, y - full * .05, full * .035, 0, TAU); ctx.fill(); return hgt; }
    ctx.save(); ctx.translate(x, y); ctx.rotate(dir * old * .2); human(ctx, 0, 0, hgt, { color: col, dir, coat: dress ? .9 : .2 }); ctx.restore();
    if (old > 0) { ctx.strokeStyle = col; ctx.lineWidth = Math.max(1.5, full * .02); ctx.beginPath(); ctx.moveTo(x + dir * hgt * .2, y - hgt * .5); ctx.lineTo(x + dir * hgt * .26, y); ctx.stroke(); ctx.fillStyle = '#efe4c8'; ctx.beginPath(); ctx.arc(x + dir * old * hgt * .17, y - hgt * .92, hgt * .078, Math.PI, 0); ctx.fill(); }
    return hgt;
  }
  function pier(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .6, py = h * .78;
    K.still('lake', (c) => {
      sky(c, w, h, [[0, '#1c2440'], [.55, '#b9603a'], [1, '#f0b060']], 0, gy); glow(c, w * .5, gy, m * .6, [255, 210, 140], .6);
      ridge(c, w, h, gy, m * .05, 4, 3, '#2a1c1c');
      const g = c.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#d98a4a'); g.addColorStop(1, '#241418'); c.fillStyle = g; c.fillRect(0, gy, w, h - gy);
      c.fillStyle = 'rgba(255,220,160,.2)'; for (let i = 0; i < 26; i++) c.fillRect(w * (.5 + (hash(i) - .5) * .3 * (1 + i / 13)), gy + (h - gy) * (i / 26), m * (.03 + hash(i + 4) * .08), 2);
      c.fillStyle = '#140c0a'; c.fillRect(0, py, w, m * .025); for (let x = m * .04; x < w; x += m * .2) c.fillRect(x, py, m * .02, h - py);
    });
    const s = m * .36, d = m * mix(.3, .09, Math.sin(k * Math.PI));
    const h1 = aged(ctx, w / 2 - d, py, s, 1 - k, 1, '#140c0a', false), h2 = aged(ctx, w / 2 + d, py, s * .93, k, -1, '#140c0a', true);
    const near = 1 - Math.abs(k - .5) * 5;
    if (near > 0) { ctx.globalAlpha = c01(near); ctx.strokeStyle = '#140c0a'; ctx.lineWidth = s * .05; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(w / 2 - d + h1 * .1, py - h1 * .46); ctx.lineTo(w / 2 + d - h2 * .1, py - h2 * .46); ctx.stroke(); ctx.globalAlpha = 1; }
  }

  // ---- 5. The flood ----
  function flood(ctx, w, h, k, t) {
    const m = Math.min(w, h);
    if (k < .46) {
      const gy = h * .8, s = m * .44, x = w * .46;
      K.still('garden', (c) => { sky(c, w, h, [[0, '#2a2a34'], [1, '#c9a06a']], 0, gy); c.fillStyle = '#17120c'; c.beginPath(); c.ellipse(w * .76, gy - m * .5, m * .34, m * .3, 0, 0, TAU); c.fill(); c.fillRect(w * .76 - m * .03, gy - m * .3, m * .06, m * .3); c.fillStyle = '#241a0e'; c.fillRect(0, gy, w, h - gy); });
      ctx.fillStyle = '#17120c'; ctx.fillRect(x - s * .3, gy - s * .28, s * .8, s * .04); ctx.fillRect(x - s * .26, gy - s * .28, s * .04, s * .28); ctx.fillRect(x + s * .42, gy - s * .28, s * .04, s * .28); ctx.fillRect(x - s * .3, gy - s * .6, s * .04, s * .34);
      seated(ctx, x, gy, s, { color: '#17120c', lean: .3, chair: false });
      ctx.fillStyle = '#efe4c8'; ctx.beginPath(); ctx.arc(x + s * .05, gy - s * .715, s * .078, Math.PI * .9, Math.PI * 2); ctx.fill();
      // the baby in her arms, and it closing its eyes
      ctx.fillStyle = '#e9dcc0'; ctx.beginPath(); ctx.ellipse(x + s * .2, gy - s * .42, s * .13, s * .06, -.2, 0, TAU); ctx.fill(); ctx.fillStyle = '#c9a888'; ctx.beginPath(); ctx.arc(x + s * .3, gy - s * .46, s * .04, 0, TAU); ctx.fill();
      flecks(ctx, w, h, { n: 30, seed: 3, color: 'rgba(240,220,160,.5)', size: 2, fall: .03, drift: .02, t });
    } else {
      const u = (k - .46) / .54, lvl = h * mix(.94, .46, smooth(u)), cx = w * .5, cy = h * .46, r = Math.min(m * .24, w * .3);
      K.still('store', (c) => { sky(c, w, h, [[0, '#0a0c0e'], [1, '#1a1c1c']]); c.fillStyle = '#12110e'; for (let i = 0; i < 9; i++) { const x = w * (hash(i) * 1.1 - .05), s = m * (.16 + hash(i + 3) * .16); if (Math.abs(x + s / 2 - cx) < r * 1.2) continue; c.fillRect(x, h * .9 - s, s, s); c.strokeStyle = '#1e1c16'; c.lineWidth = 2; c.strokeRect(x, h * .9 - s, s, s); } c.fillStyle = '#16242a'; c.fillRect(w * .78, h * .1, w * .14, h * .22); c.fillStyle = '#0a0c0e'; c.fillRect(w * .848, h * .1, 3, h * .22); });
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-.12); face(ctx, 0, 0, r, t * .12 + k * 4); ctx.restore();
      // a hummingbird at the window
      const bx = w * .85 + Math.sin(t * 1.3) * m * .02, by = h * .2 + Math.sin(t * 2.1) * m * .01, bs = m * .018;
      ctx.fillStyle = '#8fd0b0'; ctx.beginPath(); ctx.ellipse(bx, by, bs, bs * .5, .3, 0, TAU); ctx.fill(); ctx.fillRect(bx - bs * 2.2, by - bs * .5, bs * 1.4, 1.5); ctx.fillStyle = 'rgba(200,230,220,.4)'; ctx.beginPath(); ctx.ellipse(bx + bs * .2, by - bs * .8, bs * 1.2, bs * .5, Math.sin(t * 60) * .8, 0, TAU); ctx.fill();
      // the water, coming up
      const g = ctx.createLinearGradient(0, lvl, 0, h); g.addColorStop(0, 'rgba(60,84,84,.86)'); g.addColorStop(1, 'rgba(8,16,18,.96)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, h); for (let x = 0; x <= w + 24; x += 24) ctx.lineTo(x, lvl + Math.sin(x * .02 + t * 1.4) * 3 + Math.sin(x * .05 - t) * 1.5); ctx.lineTo(w, h); ctx.fill();
      ctx.fillStyle = 'rgba(239,228,200,.12)'; ctx.beginPath(); ctx.ellipse(cx, Math.max(lvl + m * .04, cy + r * .4), r * .9, m * .02, 0, 0, TAU); ctx.fill();
      flecks(ctx, w, h, { n: 120, seed: 8, color: 'rgba(180,200,200,.25)', size: 1, fall: 1.4, drift: -.1, len: m * .03, t, bottom: lvl / h });
    }
    K.still('v6b', (c) => vign(c, w, h, .6));
  }

  SCENES.clock = {
    len: 1000,
    rest: .68,
    init(el, st) {
      K = st.k = kit(el, {
        label: 'A great clock unveiled in a station hall, its hands going backwards; a baby left on the steps of a house of old people, then a small old man in a wheelchair; a tugboat at night; a man growing younger and a woman growing older on a pier, meeting in the middle; an old woman with a baby, and the clock in a flooding storeroom.',
        kicker: 'Backwards',
        readout: ['Clock'],
        beats: [
          [.01, .17, 'New Orleans, 1918. A clockmaker who lost his son in the war builds the station a clock that runs backwards.'],
          [.19, .26, 'That night a child is born with the body of an old man, and is left on the steps of a home for the elderly.'],
          [.27, .35, 'He grows up there, among people at the other end of their lives.'],
          [.37, .53, 'He goes to sea on a tugboat. Every year his body is a little younger.'],
          [.55, .66, 'He grows younger. She grows older.'],
          [.67, .73, 'In the middle, for a while, they meet.'],
          [.74, .81, 'Then they pass each other.'],
          [.83, .9, 'At the end she is old, and he is a baby in her arms.'],
          [.91, .98, 'The clock is in a storeroom when the flood comes, still running backwards.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .18, station], [.18, .36, porch], [.36, .54, tug], [.54, .82, pier], [.82, 1, flood]]);
      const s = Math.round((1 - c01(p)) * 43199); st.k.read(0, `${String(Math.floor(s / 3600) || 12).padStart(2, '0')}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`);
      st.k.beat(p);
    },
  };

  // A big clock in a big room: one slow tick, and warm air.
  Sound.beds.clock = function () {
    return this.bed(1, (k) => {
      k.noise('lowpass', 320, .4, .07); k.osc('sine', 98, .04); k.osc('sine', 146.8, .02);
      let n = 0; k.every(1000, () => { this.blip(k.out, n++ % 2 ? 700 : 880, 600, .05, .12, 'triangle'); });
    });
  };
}
