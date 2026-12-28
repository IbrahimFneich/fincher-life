'use strict'; // so that a function declared in this file's block stays in the block
// Mank (2020). Five shots, all in black and white, each headed by a typed slug line as in a screenplay, with a
// cue mark in the corner before every change of shot, the way a reel of film warns the projectionist:
//   1 The ranch    1940: a car comes across the desert to a low ranch house among Joshua trees
//   2 The bed      a man in bed with his leg in plaster, dictating; a woman at a typewriter; the pages pile up
//   3 The hill     seven years earlier: a castle with two towers on a hilltop at dusk, cars climbing to it
//   4 The dinner   a very long table, candles down the middle, guests down both sides, the host at the far end;
//                  at the near end a man on his feet with a glass, saying too much
//   5 The credit   1940 again: the title page of a script, with one name on it, and then two; then a small
//                  statue on a garden table
{
  let K;
  const SLUG = ['EXT. VICTORVILLE - GUEST RANCH - DAY - 1940', 'INT. GUEST RANCH - BEDROOM - DAY', 'EXT. SAN SIMEON - DUSK - 1933 (FLASHBACK)', 'INT. SAN SIMEON - DINING HALL - NIGHT', 'INT. GUEST RANCH - BEDROOM - DAY - 1940'];
  const CUTS = [0, .18, .4, .58, .8, 1];
  const DUST = sprite([[0, 'rgba(220,220,220,.5)'], [1, 'rgba(220,220,220,0)']]);
  const CANDLE = sprite([[0, 'rgba(255,255,255,.95)'], [.3, 'rgba(255,255,255,.3)'], [1, 'rgba(255,255,255,0)']]);

  function ranch(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .68;
    K.still('desert', (c) => {
      sky(c, w, h, [[0, '#8a8a8a'], [1, '#dcdcdc']], 0, gy); ridge(c, w, h, gy - m * .1, m * .14, 3, 4, '#9c9c9c'); ridge(c, w, h, gy - m * .02, m * .06, 6, 9, '#777');
      const g = c.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#bdbdbd'); g.addColorStop(1, '#5c5c5c'); c.fillStyle = g; c.fillRect(0, gy, w, h - gy);
      // Joshua trees: a trunk, a few arms, a tuft on each
      const jt = (x, y, s) => { c.strokeStyle = c.fillStyle = '#1c1c1c'; c.lineCap = 'round'; const br = (x0, y0, a, len, d) => { const x1 = x0 + Math.cos(a) * len, y1 = y0 + Math.sin(a) * len; c.lineWidth = Math.max(1.5, s * .03 * d); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); if (d > 1) { br(x1, y1, a - .7, len * .7, d - 1); br(x1, y1, a + .6, len * .66, d - 1); } else { c.beginPath(); c.arc(x1, y1, s * .05, 0, TAU); c.fill(); } }; br(x, y, -Math.PI / 2, s * .3, 3); };
      [[.08, .04, .3], [.2, .16, .44], [.92, .1, .4], [.84, .02, .22], [.36, .01, .16]].forEach(([x, d, s]) => jt(w * x, gy + m * d, m * s));
      // the house: low, a veranda on posts, a water tank on legs beside it
      const hx = w * .6, bw = Math.min(m * .6, w * .4);
      c.fillStyle = '#e6e6e6'; c.fillRect(hx, gy - m * .12, bw, m * .13); c.fillStyle = '#2a2a2a'; poly(c, [[hx - m * .03, gy - m * .12], [hx + m * .04, gy - m * .19], [hx + bw - m * .04, gy - m * .19], [hx + bw + m * .03, gy - m * .12]]); c.fill();
      c.fillStyle = '#3a3a3a'; for (let i = 0; i < 4; i++) c.fillRect(hx + bw * (.1 + i * .22), gy - m * .09, bw * .08, m * .06); c.fillStyle = '#1c1c1c'; for (let i = 0; i < 6; i++) c.fillRect(hx - m * .02 + i * (bw + m * .04) / 5, gy - m * .12, 3, m * .13);
      c.fillRect(hx - m * .14, gy - m * .26, m * .07, m * .07); c.fillRect(hx - m * .135, gy - m * .19, 2, m * .2); c.fillRect(hx - m * .075, gy - m * .19, 2, m * .2);
    });
    const x = w * mix(-.2, .5, smooth(seg(k, .05, .8))), y = gy + m * .12, s = m * .3, moving = 1 - seg(k, .7, .85);
    for (let i = 0; i < 10; i++) { const d = s * (.3 + i * .22); ctx.globalAlpha = .5 * moving * (1 - i / 10); ctx.drawImage(DUST, x - s * .5 - i * s * .26 - d / 2, y - d * .7, d, d); }
    ctx.globalAlpha = 1;
    // a car of the time: tall cabin, long bonnet, separate wings
    ctx.fillStyle = '#111'; ctx.fillRect(x - s * .42, y - s * .22, s * .84, s * .14); ctx.fillRect(x - s * .3, y - s * .42, s * .4, s * .22); ctx.beginPath(); ctx.arc(x - s * .26, y - s * .07, s * .09, 0, TAU); ctx.arc(x + s * .28, y - s * .07, s * .09, 0, TAU); ctx.fill();
    ctx.fillStyle = '#bdbdbd'; ctx.fillRect(x - s * .25, y - s * .38, s * .13, s * .1); ctx.fillRect(x - s * .08, y - s * .38, s * .13, s * .1);
  }

  // ---- 2. The bed ----
  function bed(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .84, bx = w * .3, bw = Math.min(m * .9, w * .5), by = fy - m * .2;
    K.still('room', (c) => {
      sky(c, w, h, [[0, '#2a2a2a'], [1, '#4a4a4a']]); c.fillStyle = '#1c1c1c'; c.fillRect(0, fy, w, h - fy);
      // sun through a blind: bars of light across the wall and the bed
      c.fillStyle = 'rgba(255,255,255,.1)'; for (let i = 0; i < 14; i++) poly(c, [[w * .0, h * (.1 + i * .05)], [w, h * (.26 + i * .05)], [w, h * (.28 + i * .05)], [0, h * (.12 + i * .05)]]), c.fill();
      c.fillStyle = '#e6e6e6'; c.fillRect(w * .82, h * .12, w * .14, h * .36); c.fillStyle = '#2a2a2a'; for (let i = 0; i < 12; i++) c.fillRect(w * .82, h * .12 + i * h * .03, w * .14, h * .012);
      // the bed: a brass head, a white cover
      c.fillStyle = '#111'; c.fillRect(bx - m * .03, by - m * .26, m * .025, m * .46); for (let i = 0; i < 5; i++) c.fillRect(bx - m * .03, by - m * .25 + i * m * .05, m * .012, 2);
      c.fillStyle = '#dcdcdc'; c.fillRect(bx, by, bw, m * .12); c.fillStyle = '#8a8a8a'; c.fillRect(bx, by + m * .1, bw, m * .06); c.fillStyle = '#111'; c.fillRect(bx + bw - 4, by, 6, m * .2);
      c.fillStyle = '#f2f2f2'; c.beginPath(); c.ellipse(bx + m * .1, by - m * .04, m * .11, m * .07, -.3, 0, TAU); c.fill();
      // a table by the bed: a bottle and a glass
      c.fillStyle = '#111'; c.fillRect(bx - m * .22, by, m * .15, m * .012); c.fillRect(bx - m * .15, by, m * .012, fy - by); c.fillStyle = '#2a2a2a'; c.fillRect(bx - m * .19, by - m * .1, m * .03, m * .1); c.fillRect(bx - m * .181, by - m * .13, m * .012, m * .03); c.fillStyle = '#bdbdbd'; c.fillRect(bx - m * .13, by - m * .04, m * .024, m * .04);
    });
    // him: propped on the pillow, one arm going as he talks; the plastered leg up on a cushion
    const s = m * .34, talk = Math.sin(t * 2.2) * .5 + .5;
    ctx.fillStyle = '#1c1c1c'; ctx.beginPath(); ctx.arc(bx + m * .14, by - m * .12, s * .085, 0, TAU); ctx.fill(); poly(ctx, [[bx + m * .08, by - m * .04], [bx + m * .2, by - m * .09], [bx + m * .36, by - m * .02], [bx + m * .34, by + m * .02], [bx + m * .1, by + m * .02]]); ctx.fill();
    ctx.strokeStyle = '#1c1c1c'; ctx.lineWidth = s * .06; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(bx + m * .22, by - m * .07); ctx.lineTo(bx + m * .3, by - m * (.12 + talk * .06)); ctx.lineTo(bx + m * .36, by - m * (.18 + talk * .08)); ctx.stroke();
    ctx.fillStyle = '#f2f2f2'; ctx.save(); ctx.translate(bx + bw * .52, by - m * .03); ctx.rotate(-.16); ctx.fillRect(0, -m * .03, bw * .36, m * .06); ctx.restore(); ctx.fillStyle = '#bdbdbd'; ctx.beginPath(); ctx.ellipse(bx + bw * .78, by - m * .012, m * .09, m * .03, 0, 0, TAU); ctx.fill();
    // the pages, on the cover beside him
    const pages = Math.floor(k * 40); ctx.fillStyle = '#fff'; for (let i = 0; i < pages; i++) ctx.fillRect(bx + bw * .34 + (i % 3) * 2, by - 2 - i * 1.6, m * .1, 1.2);
    // her: at a small table, typing; the carriage goes across and comes back
    const tx = w * .7, ts = m * .34;
    seated(ctx, tx + ts * .5, fy, ts, { color: '#111', dir: -1, lean: .4 });
    ctx.fillStyle = '#111'; ctx.fillRect(tx - ts * .1, fy - ts * .4, ts * .44, ts * .03); ctx.fillRect(tx - ts * .06, fy - ts * .4, ts * .03, ts * .4);
    ctx.fillStyle = '#2a2a2a'; ctx.fillRect(tx, fy - ts * .5, ts * .2, ts * .1); ctx.fillStyle = '#8a8a8a'; ctx.fillRect(tx - ts * .04 + ((t * .7) % 1) * ts * .1, fy - ts * .54, ts * .2, ts * .03); ctx.fillStyle = '#fff'; ctx.fillRect(tx + ts * .03 + ((t * .7) % 1) * ts * .1, fy - ts * .66, ts * .1, ts * .12);
  }

  // ---- 3. The hill ----
  function hill(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .78, cx = w * .56, top = h * .34;
    K.still('hill', (c) => {
      sky(c, w, h, [[0, '#1a1a1a'], [.6, '#6e6e6e'], [1, '#bdbdbd']], 0, gy);
      c.fillStyle = '#0c0c0c'; c.beginPath(); c.moveTo(0, gy); c.quadraticCurveTo(w * .3, gy - m * .06, cx - m * .34, top + m * .1); c.lineTo(cx + m * .34, top + m * .1); c.quadraticCurveTo(w * .86, gy - m * .1, w, gy - m * .02); c.lineTo(w, h); c.lineTo(0, h); c.fill();
      // the castle: a wide front, two towers with domed tops, tall palms either side
      c.fillStyle = '#141414'; c.fillRect(cx - m * .22, top - m * .04, m * .44, m * .16);
      for (const sd of [-1, 1]) { const x = cx + sd * m * .1; c.fillRect(x - m * .035, top - m * .22, m * .07, m * .2); c.beginPath(); c.arc(x, top - m * .22, m * .035, Math.PI, 0); c.fill(); c.fillRect(x - 1.5, top - m * .3, 3, m * .06); }
      c.fillStyle = '#f2f2f2'; for (let i = 0; i < 9; i++) c.fillRect(cx - m * .19 + i * m * .045, top + m * .01, m * .016, m * .04); for (const sd of [-1, 1]) for (let j = 0; j < 3; j++) c.fillRect(cx + sd * m * .1 - m * .01, top - m * .18 + j * m * .05, m * .02, m * .025);
      c.strokeStyle = c.fillStyle = '#0c0c0c'; c.lineWidth = 3; for (let i = 0; i < 6; i++) { const x = cx + (i < 3 ? -1 : 1) * m * (.28 + (i % 3) * .07), y = top + m * .1; c.beginPath(); c.moveTo(x, y + m * .05); c.lineTo(x, y - m * .18); c.stroke(); for (let j = 0; j < 7; j++) { const a = -Math.PI / 2 + (j - 3) * .5; c.beginPath(); c.moveTo(x, y - m * .18); c.quadraticCurveTo(x + Math.cos(a) * m * .05, y - m * .18 + Math.sin(a) * m * .05, x + Math.cos(a) * m * .07, y - m * .15 + Math.sin(a) * m * .03); c.stroke(); } }
    });
    // the road up, and the lamps of the cars on it, one behind another
    const road = (u) => [w * (.06 + u * .62 + Math.sin(u * 9) * .06 * (1 - u)), gy + m * .06 - u * (gy - top - m * .02)];
    ctx.strokeStyle = 'rgba(160,160,160,.25)'; ctx.lineWidth = 2; ctx.beginPath(); for (let u = 0; u <= 1.001; u += .02) { const [x, y] = road(u); u ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
    for (let i = 0; i < 9; i++) { const u = (k * .8 + i * .11) % 1, [x, y] = road(u), s = m * .05 * (1 - u * .6); ctx.drawImage(CANDLE, x - s, y - s, s * 2, s * 2); }
    // two searchlights behind the towers
    cone(ctx, cx - m * .3, top + m * .08, h * .7, .04, -1.2 + Math.sin(t * .3) * .3, [255, 255, 255], .2); cone(ctx, cx + m * .3, top + m * .08, h * .7, .04, -1.9 + Math.sin(t * .25 + 2) * .3, [255, 255, 255], .2);
  }

  // ---- 4. The dinner ----
  function dinner(ctx, w, h, k, t) {
    const m = Math.min(w, h), cx = w / 2, vy = h * .36;
    K.still('hall', (c) => {
      sky(c, w, h, [[0, '#0a0a0a'], [1, '#1e1e1e']]);
      // the far wall: a fireplace as tall as a door, and banners down both side walls
      c.fillStyle = '#262626'; c.fillRect(cx - w * .12, vy - h * .22, w * .24, h * .3); c.fillStyle = '#050505'; c.fillRect(cx - w * .05, vy - h * .06, w * .1, h * .14); glow(c, cx, vy + h * .05, m * .16, [255, 255, 255], .4);
      for (const sd of [-1, 1]) { c.fillStyle = '#121212'; poly(c, [[cx + sd * w * .12, vy - h * .22], [cx + sd * w * .7, -h * .3], [cx + sd * w * .7, h * 1.1], [cx + sd * w * .12, vy + h * .08]]); c.fill(); for (let i = 0; i < 5; i++) { const u = Math.pow((i + 1) / 6, 1.6), x = cx + sd * (w * .12 + u * w * .58), y0 = vy - h * .2 - u * h * .26, hh = h * (.12 + u * .4); c.fillStyle = i % 2 ? '#8a8a8a' : '#4a4a4a'; poly(c, [[x, y0], [x + sd * w * .03 * (1 + u * 2), y0 - h * .01], [x + sd * w * .03 * (1 + u * 2), y0 + hh], [x + sd * w * .015 * (1 + u * 2), y0 + hh * 1.1], [x, y0 + hh]]); c.fill(); } }
      c.fillStyle = '#161616'; poly(c, [[cx - w * .12, vy + h * .08], [cx + w * .12, vy + h * .08], [cx + w * .7, h * 1.1], [cx - w * .7, h * 1.1]]); c.fill();
      // the table, all the way down the room
      c.fillStyle = '#e6e6e6'; poly(c, [[cx - w * .025, vy + h * .1], [cx + w * .025, vy + h * .1], [cx + w * .3, h * 1.02], [cx - w * .3, h * 1.02]]); c.fill();
    });
    // the guests, both sides, from the far end to the near, and the candles between them
    for (let i = 0; i < 9; i++) {
      const u = Math.pow((i + 1) / 9, 1.7), y = vy + h * .1 + u * h * .74, half = w * (.025 + u * .275), s = m * (.07 + u * .34);
      for (const sd of [-1, 1]) { ctx.fillStyle = i % 2 ? '#0a0a0a' : '#1c1c1c'; const x = cx + sd * (half + s * .12); ctx.beginPath(); ctx.arc(x, y - s * .5, s * .1, 0, TAU); ctx.fill(); poly(ctx, [[x - s * .16, y], [x - s * .12, y - s * .36], [x + s * .12, y - s * .36], [x + s * .16, y]]); ctx.fill(); if ((i + (sd > 0 ? 1 : 0)) % 3 === 0) { ctx.fillStyle = '#f2f2f2'; ctx.fillRect(x - s * .03, y - s * .36, s * .06, s * .14); } }
      const fl = s * (.14 + .03 * Math.sin(t * 8 + i * 2)); ctx.fillStyle = '#bdbdbd'; ctx.fillRect(cx - 1, y - s * .3, 2, s * .3); ctx.drawImage(CANDLE, cx - fl, y - s * .3 - fl, fl * 2, fl * 2);
    }
    // the host, at the head of the table, not moving
    ctx.fillStyle = '#050505'; ctx.beginPath(); ctx.arc(cx, vy + h * .045, m * .012, 0, TAU); ctx.fill(); ctx.fillRect(cx - m * .018, vy + h * .055, m * .036, m * .04);
    // him, at the near end, on his feet, a glass in his hand
    const s = m * .5, sway = Math.sin(t * .9) * .05 + Math.sin(k * 20) * .03;
    ctx.save(); ctx.translate(cx + m * .02, h * 1.1); ctx.rotate(sway); human(ctx, 0, 0, s, { color: '#000', coat: .3 });
    ctx.strokeStyle = '#000'; ctx.lineWidth = s * .06; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(s * .08, -s * .78); ctx.lineTo(s * .2, -s * .86); ctx.lineTo(s * .24, -s * 1.02); ctx.stroke(); ctx.fillStyle = '#dcdcdc'; ctx.fillRect(s * .22, -s * 1.1, s * .05, s * .08); ctx.restore();
    K.still('v7', (c) => vign(c, w, h, .7));
  }

  // ---- 5. The credit ----
  function credit(ctx, w, h, k, t) {
    const m = Math.min(w, h);
    if (k < .6) {
      const u = k / .6, pw = Math.min(w * .5, h * .62), ph = pw * 1.3, x0 = w / 2 - pw / 2, y0 = h * .5 - ph / 2;
      K.still('page', (c) => { c.fillStyle = '#2a2a2a'; c.fillRect(0, 0, w, h); c.save(); c.translate(w / 2, h / 2); c.rotate(.03); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(-pw / 2 + 8, -ph / 2 + 10, pw, ph); c.fillStyle = '#f2f2f2'; c.fillRect(-pw / 2, -ph / 2, pw, ph); c.fillStyle = '#111'; c.fillRect(-pw * .22, -ph * .22, pw * .44, ph * .03); c.fillRect(-pw * .06, -ph * .1, pw * .12, ph * .012); c.fillStyle = '#8a8a8a'; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(-pw * .44, -ph * .3 + i * ph * .3, pw * .012, 0, TAU); c.fill(); } c.restore(); });
      ctx.save(); ctx.translate(w / 2, h / 2); ctx.rotate(.03);
      // "screenplay by": one name, and then, typed in after it, a second
      ctx.fillStyle = '#111'; ctx.fillRect(-pw * .2, -ph * .04, pw * .4, ph * .018);
      const two = seg(u, .45, .9); if (two > 0) { ctx.fillRect(-pw * .02, ph * .0, pw * .04, ph * .01); ctx.fillRect(-pw * .16, ph * .03, pw * .32 * two, ph * .018); if (two < 1 && Math.floor(t * 3) % 2) ctx.fillRect(-pw * .16 + pw * .32 * two + 3, ph * .026, pw * .012, ph * .026); }
      ctx.restore(); void x0; void y0;
    } else {
      const u = (k - .6) / .4, gy = h * .76, cx = w / 2, s = m * .3;
      K.still('garden', (c) => { sky(c, w, h, [[0, '#9c9c9c'], [1, '#e6e6e6']], 0, gy); c.fillStyle = '#2a2a2a'; for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(w * (i / 8), gy - m * .16, m * .16, m * .2, 0, 0, TAU); c.fill(); } c.fillStyle = '#4a4a4a'; c.fillRect(0, gy, w, h - gy); c.fillStyle = '#f2f2f2'; c.fillRect(cx - m * .3, gy - m * .12, m * .6, m * .02); c.fillRect(cx - m * .22, gy - m * .1, m * .02, m * .14); c.fillRect(cx + m * .2, gy - m * .1, m * .02, m * .14); });
      // a small statue of a standing figure on a round base; not any real one
      const y = gy - m * .12; ctx.globalAlpha = c01(u * 3);
      glow(ctx, cx, y - s * .5, s * .9, [255, 255, 255], .5);
      ctx.fillStyle = '#111'; ctx.fillRect(cx - s * .16, y - s * .1, s * .32, s * .1); ctx.fillStyle = '#fafafa'; ctx.fillRect(cx - s * .1, y - s * .16, s * .2, s * .06);
      ctx.beginPath(); ctx.ellipse(cx, y - s * .86, s * .055, s * .065, 0, 0, TAU); ctx.fill(); poly(ctx, [[cx - s * .1, y - s * .78], [cx + s * .1, y - s * .78], [cx + s * .06, y - s * .46], [cx + s * .05, y - s * .16], [cx - s * .05, y - s * .16], [cx - s * .06, y - s * .46]]); ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  SCENES.mank = {
    len: 950,
    rest: .68,
    init(el, st) {
      K = st.k = kit(el, {
        label: 'In black and white: a car crossing a desert to a ranch house; a man in bed with a plastered leg dictating to a woman at a typewriter; a castle on a hilltop at dusk with cars climbing to it; a very long dinner table with a man standing at its near end holding a glass; the title page of a script, and a small statue on a garden table.',
        kicker: 'Reel changes',
        readout: ['Reel'],
        beats: [
          [.01, .17, '1940. A car brings a screenwriter with his leg in plaster to a ranch in the desert.'],
          [.19, .39, 'He dictates from the bed, and a secretary types. The script is for a young man called Orson Welles.'],
          [.41, .57, 'What he writes about is a place he knows: a castle on a hill, and the man who owns it and the newspapers.'],
          [.59, .79, 'He was a regular at that table, until the night he stood up and said what he thought.'],
          [.81, .9, 'He had agreed that his name would not be on it. He changes his mind.'],
          [.91, .98, 'The screenplay wins an Academy Award, shared between the two of them.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx, m = Math.min(w, h), q = c01(p);
      shots(ctx, w, h, p, t, [[0, .18, ranch], [.18, .4, bed], [.4, .58, hill], [.58, .8, dinner], [.8, 1, credit]]);
      const i = q >= 1 ? 4 : CUTS.findIndex((c, j) => q < CUTS[j + 1]), k = (q - CUTS[i]) / (CUTS[i + 1] - CUTS[i]);
      // grain, scratches, and the two things only a film print has: a slug typed over the picture, and a cue mark
      flecks(ctx, w, h, { n: 70, seed: Math.floor(t * 12), color: 'rgba(255,255,255,.16)', size: 1.6 });
      if (hash(Math.floor(t * 9)) < .25) { ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(w * hash(Math.floor(t * 9) + 3), 0, 1, h); }
      const typed = SLUG[i].slice(0, Math.floor(seg(k, .03, .3) * SLUG[i].length)), fade = 1 - seg(k, .55, .7);
      if (fade > 0 && typed) { const px = Math.max(11, Math.min(m * .03, w * .9 / SLUG[i].length * 1.55)); ctx.fillStyle = `rgba(0,0,0,${(.55 * fade).toFixed(3)})`; const sy = w < 700 ? h * .2 : h * .13; /* on a phone the chip sits where the slug would */ ctx.fillRect(w * .04, sy, typed.length * px * .61 + px, px * 1.7); type(ctx, typed, w * .04 + px * .5, sy + px * 1.2, px, `rgba(255,255,255,${fade.toFixed(3)})`); }
      if (k > .9 && k < .975 && i < 4) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(w * .9, h * .16, m * .018, 0, TAU); ctx.fill(); }
      K.still('v5', (c) => vign(c, w, h, .5));
      st.k.read(0, `${i + 1} of 5`);
      st.k.beat(p);
    },
  };

  // A projector in the room behind you: the motor, and the film going through the gate.
  Sound.beds.mank = function () {
    return this.bed(1, (k) => {
      const [, f] = k.noise('bandpass', 900, 1.2, .03); k.lfo(f.frequency, 12, 240, 'square');
      k.noise('lowpass', 180, .5, .1); k.osc('sine', 48, .04);
    });
  };
}
