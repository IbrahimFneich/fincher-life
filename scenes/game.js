'use strict'; // so that a function declared in this file's block stays in the block
// The Game (1997). Five shots in cold blue and black, cut with dips to black:
//   1 The drive   night: a big house behind its gates; a car pulls up and its lamps find a clown doll lying on the gravel
//   2 The news    a dark room and a television; the man reading the news turns and talks to the man in the armchair
//   3 The bay     a taxi runs off the end of a pier; then under water: the cab going down nose first, the air going up
//   4 The grave   dawn in a cemetery in Mexico: a man in a pale suit climbs out of a tomb and walks towards the town
//   5 The roof    he steps off a roof; lit floors go past; a glass ceiling; an air bag with a cross on it, and a party
{
  let K;
  const BUB = sprite([[0, 'rgba(200,232,240,0)'], [.68, 'rgba(200,232,240,0)'], [.86, 'rgba(200,232,240,.7)'], [1, 'rgba(200,232,240,0)']]);
  const SPLASH = sprite([[0, 'rgba(210,230,240,.8)'], [1, 'rgba(210,230,240,0)']]);

  function drive(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .68, cx = w * .5;
    K.still('house', (c) => {
      sky(c, w, h, [[0, '#02050a'], [1, '#0d1b2b']], 0, gy);
      glow(c, w * .82, h * .14, m * .3, [150, 180, 210], .3); c.fillStyle = '#c9d6e2'; c.beginPath(); c.arc(w * .82, h * .14, m * .022, 0, TAU); c.fill();
      ridge(c, w, h, gy - m * .14, m * .16, 5, 2, '#050a10');
      // the house: a centre block with a pediment and columns, two long wings, tall windows, some of them lit
      const bw = Math.min(m * .56, w * .5), bh = m * .3;
      c.fillStyle = '#070d15'; c.fillRect(cx - bw * .95, gy - bh * .72, bw * 1.9, bh * .72); c.fillRect(cx - bw / 2, gy - bh, bw, bh);
      poly(c, [[cx - bw * .56, gy - bh], [cx, gy - bh * 1.36], [cx + bw * .56, gy - bh]]); c.fill();
      for (let i = 0; i < 6; i++) c.fillRect(cx - bw * .9 + i * bw * .36 - m * .012, gy - bh * .98, m * .024, bh * .28);
      c.fillStyle = '#101a26'; for (let i = 0; i < 6; i++) c.fillRect(cx - bw * .42 + i * bw * .168 - m * .008, gy - bh * .96, m * .016, bh * .96);
      for (let i = 0; i < 14; i++) for (let r = 0; r < 2; r++) { const x = cx - bw * .88 + i * bw * .135; if (Math.abs(x - cx) < bw * .08 && r) continue; c.fillStyle = hash(i * 3 + r) < .22 ? '#d8c690' : '#0c141e'; c.fillRect(x - m * .009, gy - bh * (.62 - r * .32), m * .018, bh * .2); }
      c.fillStyle = '#d8c690'; c.fillRect(cx - m * .014, gy - bh * .3, m * .028, bh * .3);
      const g = c.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#0a131c'); g.addColorStop(1, '#03060a'); c.fillStyle = g; c.fillRect(0, gy, w, h - gy);
      c.fillStyle = '#131d28'; poly(c, [[cx - m * .03, gy], [cx + m * .03, gy], [w * .98, h], [w * .02, h]]); c.fill();
      // the gates: two pillars with lamps, and railings
      c.fillStyle = '#02050a';
      for (const sd of [-1, 1]) { const x = cx + sd * w * .42; c.fillRect(x - m * .03, h * .5, m * .06, h * .5); c.fillRect(x - m * .04, h * .49, m * .08, m * .02); for (let j = 1; j < 9; j++) c.fillRect(x + sd * j * m * .04, h * .58, 2, h * .42); c.fillRect(Math.min(x, x + sd * m * .34), h * .6, m * .34, 3); }
    });
    for (const sd of [-1, 1]) glow(ctx, cx + sd * w * .42, h * .47, m * .09, [220, 200, 140], .5 + .05 * Math.sin(t * 3 + sd));
    // the car comes up the drive and stops; its lamps find what is lying there
    const stop = smooth(seg(k, .05, .55)), x = w * mix(-.25, .32, stop), y = gy + (h - gy) * .56, s = m * .4, dx = w * .62;
    const lit = seg(k, .3, .6);
    cone(ctx, x + s * .48, y - s * .1, w * .6, .16, .02, [220, 228, 235], .3 * lit + .12);
    // the clown: a wooden doll in a white suit with a ruff, on its back
    ctx.save(); ctx.translate(dx, y + m * .01); ctx.globalAlpha = .25 + .75 * lit;
    ctx.fillStyle = '#e6e9ea'; ctx.beginPath(); ctx.ellipse(0, -m * .012, m * .06, m * .014, 0, 0, TAU); ctx.fill(); ctx.fillRect(m * .05, -m * .014, m * .05, m * .008); ctx.fillRect(m * .05, -m * .004, m * .055, m * .008); ctx.fillRect(-m * .03, -m * .03, m * .04, m * .008);
    ctx.fillStyle = '#b8201c'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-m * .02 + i * m * .022, -m * .016, m * .004, 0, TAU); ctx.fill(); }
    ctx.fillStyle = '#f2f2ee'; ctx.beginPath(); ctx.arc(-m * .075, -m * .016, m * .016, 0, TAU); ctx.fill(); ctx.fillStyle = '#b8201c'; ctx.beginPath(); ctx.arc(-m * .075, -m * .03, m * .005, 0, TAU); ctx.fill(); ctx.fillRect(-m * .096, -m * .02, m * .008, m * .012);
    ctx.restore();
    car(ctx, x, y + m * .02, s, { color: '#020406', lights: 1, glass: 'rgba(120,150,170,.2)' });
    if (k > .62) human(ctx, x + s * .62, y + m * .02, m * .17, { color: '#03060a', coat: .5, walk: seg(k, .62, .9) * 1.5 });
    fog(ctx, w, gy + m * .02, h * .06, [120, 150, 170], .16);
    K.still('v6', (c) => vign(c, w, h, .6));
  }

  // ---- 2. The news ----
  function news(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .8, tx = w * .68, ty = h * .5, tw = Math.min(m * .5, w * .4), th = tw * .74;
    K.still('room', (c) => {
      sky(c, w, h, [[0, '#04070b'], [1, '#0a1119']]);
      c.fillStyle = '#060b12'; c.fillRect(0, fy, w, h - fy);
      c.fillStyle = '#0c1620'; c.fillRect(w * .06, h * .12, w * .2, h * .44); c.fillStyle = '#04070b'; for (let i = 0; i < 16; i++) c.fillRect(w * .06, h * .12 + i * h * .028, w * .2, h * .014);
      c.fillStyle = '#02040a'; c.fillRect(tx - tw * .62, ty + th * .5, tw * 1.24, fy - ty - th * .5); c.fillRect(tx - tw * .56, ty - th * .56, tw * 1.12, th * 1.12);
    });
    const fl = .8 + .2 * noise1(t * 9);
    glow(ctx, tx, ty, m * .9, [120, 170, 220], .22 * fl);
    // the screen: a man at a desk reading the news, who stops reading
    const turn = smooth(seg(k, .35, .55)), talk = Math.abs(Math.sin(t * 9)) * (k > .1 ? 1 : 0);
    ctx.save(); ctx.beginPath(); ctx.rect(tx - tw / 2, ty - th / 2, tw, th); ctx.clip();
    ctx.fillStyle = `rgb(${40 * fl | 0},${78 * fl | 0},${120 * fl | 0})`; ctx.fillRect(tx - tw / 2, ty - th / 2, tw, th);
    ctx.fillStyle = 'rgba(190,220,240,.2)'; for (let i = 0; i < 5; i++) ctx.fillRect(tx + tw * (.1 + i * .08), ty - th * .36, tw * .05, th * (.12 + hash(i) * .1));
    const hx = tx - tw * .08 - turn * tw * .05, hy = ty - th * .06;
    ctx.fillStyle = '#16222e'; poly(ctx, [[hx - tw * .22, ty + th * .5], [hx - tw * .14, hy + th * .2], [hx + tw * .14, hy + th * .2], [hx + tw * .22, ty + th * .5]]); ctx.fill();
    ctx.fillStyle = '#d8c4a8'; ctx.beginPath(); ctx.ellipse(hx, hy, tw * .085, th * .17, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = '#2a2420'; ctx.beginPath(); ctx.ellipse(hx, hy - th * .12, tw * .088, th * .08, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#10161c'; ctx.fillRect(hx - tw * .045 - turn * tw * .03, hy - th * .03, tw * .022, th * .022); ctx.fillRect(hx + tw * .025 - turn * tw * .03, hy - th * .03, tw * .022, th * .022);
    ctx.fillRect(hx - tw * .025 - turn * tw * .02, hy + th * .08, tw * .05, th * (.012 + .03 * talk));
    ctx.fillStyle = '#dfe9f0'; ctx.fillRect(hx - tw * .012, hy + th * .2, tw * .024, th * .12);
    ctx.fillStyle = '#0c1620'; ctx.fillRect(tx - tw / 2, ty + th * .34, tw, th * .16);
    ctx.fillStyle = 'rgba(0,0,0,.22)'; for (let y = ty - th / 2 + ((t * 30) % 4); y < ty + th / 2; y += 4) ctx.fillRect(tx - tw / 2, y, tw, 1.5);
    ctx.restore();
    // the armchair, and the man in it, who sits up
    const ax = w * .3, s = m * .42, lean = mix(-.5, .7, smooth(seg(k, .45, .7)));
    ctx.fillStyle = '#03060a'; ctx.fillRect(ax - s * .26, fy - s * .56, s * .12, s * .56); ctx.fillRect(ax - s * .26, fy - s * .3, s * .46, s * .3); ctx.fillRect(ax - s * .2, fy - s * .36, s * .4, s * .07);
    seated(ctx, ax, fy, s, { color: '#03060a', lean, chair: false });
    ctx.strokeStyle = `rgba(150,190,230,${(.5 * fl).toFixed(3)})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ax + lean * s * .13 + s * .01, fy - s * .71, s * .075, -1.1, 1.1); ctx.stroke();
    K.still('v7', (c) => vign(c, w, h, .7));
  }

  // ---- 3. The bay ----
  function bay(ctx, w, h, k, t) {
    const m = Math.min(w, h), s = m * .26;
    const cab = (x, y, a, lights) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); car(ctx, 0, s * .1, s, { color: '#d2ad1e', glass: 'rgba(10,20,30,.7)', lights }); ctx.fillStyle = '#f4e6a0'; ctx.fillRect(-s * .06, -s * .21, s * .1, s * .03); ctx.restore(); };
    if (k < .5) {
      const u = k / .5, gy = h * .66, py = gy - m * .05, pend = w * .6;
      K.still('bay', (c) => {
        sky(c, w, h, [[0, '#02060b'], [1, '#12283a']], 0, gy);
        blocks(c, w, gy, h * .2, 4, '#07121c', { lit: 'rgba(226,206,140,.6)', bw: .045, dens: .3 });
        // a bridge across the far side of the bay
        c.strokeStyle = '#0a1826'; c.lineWidth = 2; c.fillStyle = '#0a1826'; c.fillRect(0, gy - m * .1, w, 3);
        [.2, .52].forEach((x) => { c.fillRect(w * x, gy - m * .26, m * .012, m * .26); });
        c.beginPath(); c.moveTo(0, gy - m * .16); c.quadraticCurveTo(w * .1, gy - m * .1, w * .2, gy - m * .26); c.quadraticCurveTo(w * .36, gy - m * .04, w * .52, gy - m * .26); c.quadraticCurveTo(w * .7, gy - m * .1, w * .9, gy - m * .1); c.stroke();
        const g = c.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#0e2030'); g.addColorStop(1, '#02060a'); c.fillStyle = g; c.fillRect(0, gy, w, h - gy);
        c.fillStyle = '#04080c'; c.fillRect(0, py, pend, m * .02); for (let x = m * .05; x < pend; x += m * .13) c.fillRect(x, py, m * .014, h - py);
        for (let x = m * .1; x < pend; x += m * .26) { c.fillRect(x, py - m * .14, 3, m * .14); glow(c, x, py - m * .14, m * .06, [226, 206, 140], .5); }
      });
      ctx.strokeStyle = 'rgba(160,200,230,.1)'; for (let i = 0; i < 8; i++) { const y = gy + (h - gy) * Math.pow((i + 1) / 9, 1.5); ctx.beginPath(); for (let x = 0; x <= w + 40; x += 40) ctx.lineTo(x, y + Math.sin(x * .02 + t * 1.2 + i) * (1 + i * .4)); ctx.stroke(); }
      const run = seg(u, 0, .55), fly = seg(u, .55, 1);
      const x = fly > 0 ? pend + fly * w * .22 : mix(-.15 * w, pend, run), y = py + (fly > 0 ? fly * fly * (h * .78 - py) : 0);
      if (fly < .96) cab(x, y, fly * .9, 1);
      if (fly > .7) { const sp = seg(fly, .7, 1), d = m * (.1 + sp * .3); ctx.globalAlpha = 1 - sp * .5; ctx.drawImage(SPLASH, pend + w * .2 - d / 2, h * .76 - d * .7, d, d); ctx.globalAlpha = 1; }
    } else {
      const u = (k - .5) / .5;
      K.still('deep', (c) => { sky(c, w, h, [[0, '#1c5a66'], [.35, '#0a2c38'], [1, '#01080c']]); c.fillStyle = 'rgba(160,220,230,.05)'; for (let i = 0; i < 6; i++) poly(c, [[w * (.1 + i * .15), 0], [w * (.16 + i * .15), 0], [w * (.3 + i * .15), h], [w * (.18 + i * .15), h]]), c.fill(); });
      const cx = w * .5, cy = h * mix(.16, .66, u);
      cone(ctx, cx + s * .2, cy + s * .4, m * .6, .2, 1.25, [230, 230, 190], .22);
      cab(cx, cy, 1.2 + Math.sin(t * .7) * .03, .7);
      for (let i = 0; i < 44; i++) { const life = ((t * (.16 + hash(i) * .2) + hash(i + 5)) % 1), d = m * (.008 + hash(i + 9) * .02) * (1 + life); ctx.globalAlpha = (1 - life) * .9; ctx.drawImage(BUB, cx + (hash(i + 2) - .5) * s * (1 + life * 2) + Math.sin(t * 2 + i) * 4 - d / 2, cy - life * h * .7 - d / 2, d, d); }
      ctx.globalAlpha = 1;
      // out through the window, and up
      const sw = seg(u, .5, 1);
      if (sw > 0) { const px = cx - s * .2 - sw * w * .08, py = cy - s * .2 - sw * h * .5, hs = m * .12; ctx.save(); ctx.translate(px, py); ctx.rotate(-.5); ctx.strokeStyle = ctx.fillStyle = '#01080c'; ctx.lineCap = 'round'; ctx.lineWidth = hs * .1; const kick = Math.sin(t * 6) * .25; ctx.beginPath(); ctx.moveTo(0, -hs * .3); ctx.lineTo(0, hs * .15); ctx.moveTo(0, -hs * .26); ctx.lineTo(-hs * .12, -hs * .66); ctx.moveTo(0, -hs * .26); ctx.lineTo(hs * .12, -hs * .66); ctx.moveTo(0, hs * .15); ctx.lineTo(-hs * (.1 + kick), hs * .55); ctx.moveTo(0, hs * .15); ctx.lineTo(hs * (.1 + kick), hs * .55); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -hs * .42, hs * .08, 0, TAU); ctx.fill(); ctx.restore(); }
    }
  }

  // ---- 4. The grave ----
  function grave(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .62, tx = w * .36, y = gy + (h - gy) * .5, s = m * .2;
    K.still('dawn', (c) => {
      sky(c, w, h, [[0, '#1c2c40'], [.6, '#9a6a4c'], [1, '#e0a05a']], 0, gy);
      ridge(c, w, h, gy - m * .06, m * .12, 4, 6, '#3a2e30');
      // the town on the hill: flat roofs and a church tower with a cross
      c.fillStyle = '#2a2224'; for (let i = 0; i < 12; i++) c.fillRect(w * (.6 + i * .03), gy - m * (.06 + hash(i) * .06), w * .028, m * .14);
      c.fillRect(w * .8, gy - m * .24, m * .04, m * .24); poly(c, [[w * .8 - 2, gy - m * .24], [w * .8 + m * .02, gy - m * .29], [w * .8 + m * .04 + 2, gy - m * .24]]); c.fill(); c.fillRect(w * .8 + m * .018, gy - m * .33, 3, m * .05); c.fillRect(w * .8 + m * .008, gy - m * .315, m * .024, 3);
      const g = c.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#6a5038'); g.addColorStop(1, '#2c2018'); c.fillStyle = g; c.fillRect(0, gy, w, h - gy);
      // crosses and stone tombs, row behind row
      for (let i = 0; i < 26; i++) { const d = hash(i * 3), gx = w * hash(i), yy = gy + (h - gy) * (.05 + d * .85), ss = m * (.04 + d * .1); if (Math.abs(gx - tx) < m * .2 && d > .3 && d < .7) continue; c.fillStyle = d > .5 ? '#1c1614' : '#3a2e2a'; if (i % 3) { c.fillRect(gx - ss * .06, yy - ss, ss * .12, ss); c.fillRect(gx - ss * .3, yy - ss * .74, ss * .6, ss * .12); } else { c.fillRect(gx - ss * .5, yy - ss * .4, ss, ss * .4); c.fillRect(gx - ss * .56, yy - ss * .46, ss * 1.12, ss * .08); } }
    });
    glow(ctx, w * .7, gy - m * .02 - k * m * .08, m * .5, [255, 200, 130], .5);
    // the open tomb, and the man coming out of it in a pale suit, grey with dust
    ctx.fillStyle = '#14100e'; ctx.fillRect(tx - s * .7, y - s * .38, s * 1.4, s * .38);
    const up = smooth(seg(k, .12, .45)), go = seg(k, .5, 1);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, y - s * .36); ctx.clip();
    if (go <= 0) human(ctx, tx, y - s * .3 + (1 - up) * s * 1.1, s, { color: '#d9d2c2', coat: .25 });
    ctx.restore();
    ctx.fillStyle = '#4a3c34'; ctx.fillRect(tx - s * .76, y - s * .4, s * 1.52, s * .08); ctx.save(); ctx.translate(tx + s * .5, y - s * .36); ctx.rotate(-.5); ctx.fillRect(0, -s * .06, s * 1.3, s * .08); ctx.restore();
    if (go > 0) { const x = tx + s * .9 + go * w * .3; human(ctx, x, y + go * m * .02, s, { color: '#d9d2c2', coat: .25, walk: go * 9 }); ctx.fillStyle = 'rgba(30,22,16,.3)'; poly(ctx, [[x - s * .06, y + go * m * .02], [x + s * .06, y + go * m * .02], [x - s * 1.5, y + s * .2], [x - s * 1.7, y + s * .16]]); ctx.fill(); }
    flecks(ctx, w, h, { n: 50, seed: 8, color: 'rgba(240,210,170,.35)', size: 1.6, fall: -.02, drift: .03, t });
  }

  // ---- 5. The roof ----
  function roof(ctx, w, h, k, t) {
    const m = Math.min(w, h), fx = w * .56;
    // a falling body: arms and legs out, turning
    const body = (x, y, s, a, col) => { ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = s * .12; ctx.beginPath(); ctx.moveTo(0, -s * .3); ctx.lineTo(0, s * .12); ctx.moveTo(-s * .4, -s * .34); ctx.lineTo(0, -s * .24); ctx.lineTo(s * .4, -s * .36); ctx.moveTo(0, s * .12); ctx.lineTo(-s * .2, s * .5); ctx.moveTo(0, s * .12); ctx.lineTo(s * .16, s * .52); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -s * .44, s * .09, 0, TAU); ctx.fill(); ctx.restore(); };
    if (k < .64) {
      const drop = Math.pow(seg(k, .16, .64), 1.6), off = drop * h * 9;
      K.still('night', (c) => { sky(c, w, h, [[0, '#02060b'], [1, '#0c1f33']]); blocks(c, w, h, h * .5, 8, '#061019', { lit: 'rgba(210,196,140,.5)', bw: .07, dens: .25 }); });
      // the tower he was standing on: its lit floors go up past us as he goes down
      const bx = w * .08, bw = w * .34, top = h * .3 - off;
      ctx.fillStyle = '#04090f'; ctx.fillRect(bx, Math.max(0, top), bw, h);
      const fh = m * .09;
      for (let y = top + fh * .5 + Math.max(0, Math.floor((-top) / fh)) * fh, r = Math.max(0, Math.floor((-top) / fh)); y < h; y += fh, r++) for (let i = 0; i < 6; i++) { ctx.fillStyle = hash(r * 7 + i) < .55 ? 'rgba(214,200,150,.75)' : 'rgba(30,50,70,.6)'; ctx.fillRect(bx + bw * (.06 + i * .155), y, bw * .11, fh * .5); }
      if (top > 0) { ctx.fillStyle = '#04090f'; ctx.fillRect(bx - 4, top - m * .02, bw + 8, m * .02); }
      if (drop <= 0) human(ctx, bx + bw * mix(.6, .98, seg(k, 0, .16)), h * .3 - m * .02, m * .12, { color: '#cfd6dc', coat: .3, walk: seg(k, 0, .16) * 3 });
      else { body(fx + Math.sin(drop * 9) * m * .02, h * mix(.3, .52, Math.min(1, drop * 3)), m * .14, drop * 7, '#cfd6dc'); ctx.strokeStyle = 'rgba(200,220,235,.22)'; ctx.lineWidth = 1; for (let i = 0; i < 16; i++) { const x = w * hash(i + 60), y0 = ((hash(i + 3) - t * 1.6 - drop * 6) % 1 + 1) % 1 * h; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 - m * .12 * drop); ctx.stroke(); } }
    } else if (k < .72) {
      const u = (k - .64) / .08;
      ctx.fillStyle = '#081420'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = 'rgba(170,210,235,.5)'; ctx.lineWidth = 1.5; for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(w / 2 + i * w * .2 * (1 + u * 3), 0); ctx.lineTo(w / 2 + i * w * .2 * (1 + u * 3), h); ctx.moveTo(0, h / 2 + i * h * .2 * (1 + u * 3)); ctx.lineTo(w, h / 2 + i * h * .2 * (1 + u * 3)); ctx.stroke(); }
      for (let i = 0; i < 60; i++) { const a = hash(i) * TAU, r = u * m * (.2 + hash(i + 4) * 1.1), s = m * (.01 + hash(i + 8) * .04); ctx.fillStyle = `rgba(200,230,245,${(.9 - u * .6).toFixed(3)})`; ctx.save(); ctx.translate(w / 2 + Math.cos(a) * r, h / 2 + Math.sin(a) * r); ctx.rotate(a + u * 5 * (hash(i + 2) - .5)); poly(ctx, [[0, -s], [s * .5, s * .6], [-s * .6, s * .3]]); ctx.fill(); ctx.restore(); }
      body(w / 2, h / 2, m * .2 * (1 - u * .4), 2 + u * 2, '#cfd6dc');
      if (u < .3) { ctx.fillStyle = `rgba(230,240,250,${(1 - u / .3).toFixed(3)})`; ctx.fillRect(0, 0, w, h); }
    } else {
      const u = (k - .72) / .28, gy = h * .82, cx = w / 2;
      K.still('ball', (c) => {
        sky(c, w, h, [[0, '#050c14'], [1, '#14283a']]); c.fillStyle = '#0a1622'; c.fillRect(0, gy, w, h - gy);
        for (let i = 0; i < 5; i++) { glow(c, w * (.1 + i * .2), h * .1, m * .22, [240, 214, 150], .3); c.fillStyle = '#e6d6a0'; c.fillRect(w * (.1 + i * .2) - 3, h * .06, 6, m * .05); }
        // the bag: as wide as the room, with a cross on it
        const bw = Math.min(w * .6, m * 1.1), bh = m * .22;
        c.fillStyle = '#c9d2d8'; c.beginPath(); c.roundRect(cx - bw / 2, gy - bh, bw, bh, bh * .3); c.fill();
        c.strokeStyle = '#b8201c'; c.lineWidth = m * .02; c.beginPath(); c.moveTo(cx - bw * .2, gy - bh * .82); c.lineTo(cx + bw * .2, gy - bh * .2); c.moveTo(cx + bw * .2, gy - bh * .82); c.lineTo(cx - bw * .2, gy - bh * .2); c.stroke();
        c.fillStyle = 'rgba(0,0,0,.14)'; for (let i = 1; i < 5; i++) c.fillRect(cx - bw / 2 + i * bw / 5, gy - bh, 2, bh);
      });
      const land = seg(u, 0, .12), bh = m * .22;
      body(cx, mix(h * .2, gy - bh - m * .01 + Math.sin(Math.min(1, u * 5) * Math.PI) * m * .02, land), m * .16, mix(2.6, Math.PI / 2, land), '#101820');
      for (let i = 0; i < 26; i++) { const yy = ((hash(i) + u * (1.2 + hash(i + 3))) % 1) * gy, s = m * .012; if (u > .5) continue; ctx.fillStyle = 'rgba(200,230,245,.7)'; ctx.fillRect(w * (.2 + hash(i + 5) * .6), yy, s, s * .4); }
      // the guests, in evening dress, with balloons, coming in from both sides
      const come = smooth(seg(u, .25, .8));
      for (let i = 0; i < 14; i++) { const sd = i % 2 ? 1 : -1, x = cx + sd * (w * .6 - come * w * (.24 - (i >> 1) * .012) - (i >> 1) * m * .09), s = m * (.16 + hash(i) * .03); human(ctx, x, gy + (i % 3) * m * .02, s, { color: i % 3 ? '#0a141e' : '#e8e2d2', coat: i % 3 ? .2 : .9, dir: -sd, walk: come * 4 + i }); if (i % 3 === 1) { ctx.strokeStyle = 'rgba(220,230,240,.5)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, gy - s * .6); ctx.lineTo(x + sd * s * .1, gy - s * 1.5); ctx.stroke(); ctx.fillStyle = ['#4f9bd1', '#e8e2d2', '#b8201c'][i % 4 % 3]; ctx.beginPath(); ctx.ellipse(x + sd * s * .1, gy - s * 1.66, s * .13, s * .16, 0, 0, TAU); ctx.fill(); } }
    }
  }

  SCENES.game = {
    len: 1000,
    rest: .93,
    init(el, st) {
      K = st.k = kit(el, {
        label: 'A car arriving at a mansion at night where a clown doll lies in the drive; a man in an armchair watched by a newsreader on television; a taxi leaving a pier and sinking in a bay; a man in a pale suit climbing out of a tomb at dawn; a man falling from a roof through glass onto an air bag surrounded by party guests.',
        kicker: 'Consumer Recreation Services',
        beats: [
          [.01, .17, 'He comes home to find a clown doll lying in his drive.'],
          [.19, .35, 'That night the man reading the news on television begins to talk to him by name.'],
          [.37, .55, 'A taxi with no way out of the back seat drives him off a pier into the bay.'],
          [.57, .73, 'He wakes up buried in a cemetery in Mexico, with nothing.'],
          [.75, .87, 'On a roof in San Francisco, sure that he has killed his brother, he steps off.'],
          [.89, .99, 'A glass ceiling, an air bag with a cross on it, and everyone he knows. Happy birthday.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .18, drive], [.18, .36, news], [.36, .56, bay], [.56, .74, grave], [.74, 1, roof]]);
      if (cross(st, 'glass', p, .906) && Sound.live()) { Sound.burst(Sound.master, 'highpass', 2600, .8, .7, .22); Sound.burst(Sound.master, 'bandpass', 5200, 3, .4, .12); }
      st.k.beat(p);
    },
  };

  // A clock somewhere in a big quiet house, and one cold low note.
  Sound.beds.game = function () {
    return this.bed(1, (k) => {
      k.osc('sine', 73.4, .07); const lp = k.filter('lowpass', 420, .6); k.osc('triangle', 110, .03, lp);
      k.noise('lowpass', 300, .4, .03);
      let n = 0; k.every(1000, () => { this.blip(k.out, n++ % 2 ? 1500 : 1900, 1400, .03, .1); });
    });
  };
}
