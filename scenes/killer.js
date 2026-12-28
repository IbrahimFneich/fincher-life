'use strict'; // so that a function declared in this file's block stays in the block
// The Killer (2023). Five shots, in sodium yellow and black, cut with dips to black:
//   1 The wait    an empty office floor across the street from a hotel in Paris; a man sits at the window in a
//                 bucket hat; behind the glass the day goes round to night and round again; one window opposite
//   2 The sight   what he sees through the rifle: a lit room, a man in it, a second figure who walks in front at
//                 the wrong moment; a flash; the view swings away
//   3 The river   night: a scooter along the embankment, and the pieces of the rifle going into the water
//   4 The chain   a chart of the film's six chapters, each a place and a person, joined in order by a flight
//   5 The chair   a house by the sea in the Dominican Republic, two chairs in the sun, a resting pulse
// The chip in the corner is his pulse. It is a drawing of the idea, not a number from the film.
{
  let K;
  const STOPS = [['PARIS', 'THE TARGET', 2, 49], ['DOMINICAN REPUBLIC', 'THE HIDEOUT', -70, 19], ['NEW ORLEANS', 'THE LAWYER', -90, 30], ['FLORIDA', 'THE BRUTE', -81, 26], ['NEW YORK', 'THE EXPERT', -74, 41], ['CHICAGO', 'THE CLIENT', -88, 43]];
  const SPL = sprite([[0, 'rgba(230,236,220,.8)'], [1, 'rgba(230,236,220,0)']]);

  // The hotel across the street: five floors of tall windows with balconies, a mansard roof with round windows.
  function hotel(c, x, y, bw, bh, day, litOne) {
    c.fillStyle = rgba(mixc([18, 18, 14], [200, 190, 160], day)); c.fillRect(x, y, bw, bh);
    c.fillStyle = rgba(mixc([8, 9, 8], [70, 76, 84], day)); poly(c, [[x, y], [x + bw * .04, y - bh * .14], [x + bw * .96, y - bh * .14], [x + bw, y]]); c.fill();
    for (let i = 0; i < 7; i++) { c.fillStyle = rgba(mixc([20, 20, 16], [30, 34, 40], day)); c.beginPath(); c.arc(x + bw * (.1 + i * .133), y - bh * .06, bw * .018, 0, TAU); c.fill(); }
    for (let r = 0; r < 5; r++) for (let i = 0; i < 7; i++) {
      const wx = x + bw * (.06 + i * .133), wy = y + bh * (.05 + r * .19), on = litOne && r === 1 && i === 4;
      c.fillStyle = on ? '#f0d48a' : hash(r * 7 + i) < .3 * (1 - day) ? '#c9a85a' : rgba(mixc([6, 7, 6], [60, 70, 80], day)); c.fillRect(wx, wy, bw * .08, bh * .13);
      c.fillStyle = rgba(mixc([4, 4, 4], [40, 40, 36], day)); c.fillRect(wx - bw * .012, wy + bh * .13, bw * .104, bh * .012); for (let j = 0; j < 5; j++) c.fillRect(wx - bw * .01 + j * bw * .025, wy + bh * .1, 1.5, bh * .03);
    }
  }

  function wait(ctx, w, h, k, t) {
    const m = Math.min(w, h), fy = h * .82, day = (Math.cos(k * TAU * 2) + 1) / 2;
    sky(ctx, w, h, [[0, rgba(mixc([4, 6, 10], [140, 170, 196], day))], [1, rgba(mixc([20, 18, 12], [226, 214, 180], day))]]);
    hotel(ctx, w * .2, h * .16, w * .74, h * .62, day, day < .35);
    if (day < .35) { ctx.fillStyle = '#1c1810'; ctx.fillRect(w * (.2 + .74 * (.06 + 4 * .133)) + w * .02, h * (.16 + .62 * .24) + h * .02, w * .012, h * .06); }
    // the room he is in: dark, bare, pillars, the frames of the windows, dust sheets
    ctx.fillStyle = '#050504'; ctx.fillRect(0, fy, w, h - fy); ctx.fillRect(0, 0, w, h * .07);
    for (let x = 0; x <= w; x += Math.max(m * .44, w / 4)) ctx.fillRect(x - m * .012, 0, m * .024, fy);
    ctx.fillRect(0, h * .46, w, m * .01);
    // him: on a stool at the glass, hat on, hands on his knees; the case open on the floor
    const s = m * .4, x = w * .22;
    seated(ctx, x, fy + m * .02, s, { color: '#030302', lean: -.1 });
    ctx.fillStyle = '#030302'; ctx.beginPath(); ctx.ellipse(x - s * .005, fy + m * .02 - s * .745, s * .12, s * .03, 0, 0, TAU); ctx.fill(); ctx.fillRect(x - s * .07, fy + m * .02 - s * .82, s * .13, s * .08);
    ctx.fillRect(x + s * .5, fy - m * .01, s * .6, m * .03); ctx.fillStyle = '#1a1810'; ctx.fillRect(x + s * .54, fy - m * .004, s * .52, m * .012);
    // the watch on his wrist
    glow(ctx, x + s * .2, fy + m * .02 - s * .39, s * .1, [226, 180, 58], .5 + .3 * Math.sin(t * 5.4));
    K.still('v7', (c) => vign(c, w, h, .7));
  }

  // ---- 2. The sight ----
  function sight(ctx, w, h, k, t) {
    const m = Math.min(w, h), r = Math.min(w, h) * .42, swing = smooth(seg(k, .74, 1)), breath = Math.sin(t * 1.2) * m * .006 * (1 - seg(k, .3, .6));
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
    ctx.save(); ctx.beginPath(); ctx.arc(w / 2, h / 2, r, 0, TAU); ctx.clip();
    ctx.translate(-swing * w * 1.4, breath - swing * h * .3);
    ctx.fillStyle = '#16140e'; ctx.fillRect(-w, 0, w * 3, h);
    // the room: a tall window, lamps, a table, the target standing; someone else comes across in front of him
    const wx = w / 2 - r * .7, wy = h / 2 - r * .6, ww = r * 1.4, wh = r * 1.25;
    ctx.fillStyle = '#e6c88a'; ctx.fillRect(wx, wy, ww, wh); ctx.fillStyle = '#c9a85a'; ctx.fillRect(wx, wy + wh * .7, ww, wh * .3);
    glow(ctx, wx + ww * .8, wy + wh * .3, r * .4, [255, 240, 200], .7); ctx.fillStyle = '#7a6030'; ctx.fillRect(wx + ww * .79, wy + wh * .3, r * .02, wh * .4);
    human(ctx, w / 2 + r * .1, wy + wh * .98, wh * .7, { color: '#2a2218', coat: .3 });
    const cross = seg(k, .4, .72); human(ctx, wx + ww * mix(-.1, .62, smooth(cross)), wy + wh * 1.02, wh * .74, { color: '#0c0a06', coat: .9, walk: cross * 4, dir: 1 });
    ctx.fillStyle = '#16140e'; ctx.fillRect(wx + ww / 2 - r * .012, wy, r * .024, wh); ctx.fillRect(wx - r * .3, wy - r * .1, r * .3, wh * 1.2); ctx.fillRect(wx + ww, wy - r * .1, r * .3, wh * 1.2);
    ctx.restore();
    // the cross-hairs, and the ring of the sight
    ctx.strokeStyle = 'rgba(10,10,8,.9)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(w / 2 - r, h / 2); ctx.lineTo(w / 2 + r, h / 2); ctx.moveTo(w / 2, h / 2 - r); ctx.lineTo(w / 2, h / 2 + r); for (let i = 1; i < 5; i++) { ctx.moveTo(w / 2 - r * .03, h / 2 + i * r * .1); ctx.lineTo(w / 2 + r * .03, h / 2 + i * r * .1); } ctx.stroke();
    ctx.strokeStyle = '#1c1a14'; ctx.lineWidth = m * .02; ctx.beginPath(); ctx.arc(w / 2, h / 2, r, 0, TAU); ctx.stroke();
    const fire = 1 - Math.abs(k - .72) / .02; if (fire > 0) { ctx.fillStyle = `rgba(255,250,230,${(fire * .9).toFixed(3)})`; ctx.fillRect(0, 0, w, h); }
  }

  // ---- 3. The river ----
  function river(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .62, ry = gy + m * .05;
    K.still('quai', (c) => { sky(c, w, h, [[0, '#04050a'], [1, '#1a160c']], 0, gy); const g = c.createLinearGradient(0, ry, 0, h); g.addColorStop(0, '#0e1210'); g.addColorStop(1, '#030403'); c.fillStyle = g; c.fillRect(0, ry, w, h - ry); });
    ctx.save(); ctx.translate(-(k * w * .5) % (w * .5), 0); for (let i = 0; i < 3; i++) hotel(ctx, i * w * .5, gy - h * .36, w * .48, h * .36, 0, false); ctx.restore();
    // the wall of the embankment, lamps along it, each one lying on the water
    ctx.fillStyle = '#0a0a08'; ctx.fillRect(0, gy, w, m * .06);
    const gap = m * .5, off = (k * w * 1.2) % gap;
    for (let x = -off; x < w + gap; x += gap) { ctx.fillStyle = '#050504'; ctx.fillRect(x, gy - m * .2, 3, m * .2); glow(ctx, x, gy - m * .2, m * .12, [240, 196, 90], .7); ctx.fillStyle = 'rgba(240,196,90,.1)'; ctx.fillRect(x - m * .02, ry, m * .04, h - ry); }
    // the scooter: small wheels, a leg shield, the rider upright, the hat gone and a helmet on
    const sx = w * .5, sy = gy, s = m * .22;
    cone(ctx, sx + s * .4, sy - s * .5, w * .4, .12, .05, [255, 240, 200], .3);
    ctx.fillStyle = '#030302'; ctx.beginPath(); ctx.arc(sx - s * .32, sy - s * .1, s * .1, 0, TAU); ctx.arc(sx + s * .36, sy - s * .1, s * .1, 0, TAU); ctx.fill();
    poly(ctx, [[sx - s * .44, sy - s * .34], [sx - s * .1, sy - s * .34], [sx + .06 * s, sy - s * .16], [sx + s * .22, sy - s * .16], [sx + s * .34, sy - s * .56], [sx + s * .4, sy - s * .56], [sx + s * .4, sy - s * .12], [sx - s * .44, sy - s * .12]]); ctx.fill();
    ctx.strokeStyle = '#030302'; ctx.lineCap = 'round'; ctx.lineWidth = s * .13; ctx.beginPath(); ctx.moveTo(sx - s * .2, sy - s * .36); ctx.lineTo(sx - s * .14, sy - s * .8); ctx.stroke(); ctx.lineWidth = s * .08; ctx.beginPath(); ctx.moveTo(sx - s * .14, sy - s * .76); ctx.lineTo(sx + s * .3, sy - s * .58); ctx.moveTo(sx - s * .2, sy - s * .36); ctx.lineTo(sx + s * .08, sy - s * .3); ctx.lineTo(sx + s * .1, sy - s * .14); ctx.stroke();
    ctx.fillStyle = '#030302'; ctx.beginPath(); ctx.arc(sx - s * .1, sy - s * .92, s * .11, 0, TAU); ctx.fill();
    // three throws: a piece goes over the wall, and a ring spreads on the water
    [.2, .48, .76].forEach((at, i) => { const u = (k - at) / .16; if (u < 0 || u > 1) return; const fl = Math.min(1, u * 2.2), px = sx - s * .1 - fl * w * .12, py = sy - s * .7 - Math.sin(fl * Math.PI * .7) * m * .1 + fl * fl * m * .26; if (u < .46) { ctx.save(); ctx.translate(px, py); ctx.rotate(u * 20); ctx.fillStyle = '#2a2a26'; ctx.fillRect(-m * .02, -2, m * (.04 - i * .008), 4); ctx.restore(); } else { const q = (u - .46) / .54; ctx.strokeStyle = `rgba(230,236,220,${(.5 * (1 - q)).toFixed(3)})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(sx - s * .1 - w * .12 - q * w * .06, ry + m * .1, m * (.02 + q * .09), m * (.006 + q * .02), 0, 0, TAU); ctx.stroke(); ctx.globalAlpha = 1 - q; ctx.drawImage(SPL, sx - s * .1 - w * .12 - m * .03, ry + m * .06, m * .06, m * .06); ctx.globalAlpha = 1; } });
    K.still('v7r', (c) => vign(c, w, h, .7));
  }

  // ---- 4. The chain ----
  function chain(ctx, w, h, k, t) {
    const m = Math.min(w, h), X = (lon) => w * (.1 + (lon + 96) / 104 * .8), Y = (lat) => h * (.2 + (52 - lat) / 38 * .52);
    K.still('chart', (c) => {
      c.fillStyle = '#0a0906'; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(226,180,58,.1)'; c.lineWidth = 1; c.beginPath(); for (let lon = -100; lon <= 10; lon += 10) { c.moveTo(X(lon), h * .12); c.lineTo(X(lon), h * .8); } for (let lat = 15; lat <= 55; lat += 5) { c.moveTo(w * .06, Y(lat)); c.lineTo(w * .94, Y(lat)); } c.stroke();
      type(c, 'W', w * .07, h * .11, Math.max(10, m * .018), 'rgba(226,180,58,.4)'); type(c, 'E', w * .92, h * .11, Math.max(10, m * .018), 'rgba(226,180,58,.4)');
    });
    const at = seg(k, .04, .96) * 5, cur = Math.min(5, Math.floor(at + 1e-6)), px = Math.max(10, Math.min(m * .024, w * .026));
    ctx.lineWidth = 1.5; ctx.setLineDash([5, 5]);
    for (let i = 0; i < 5; i++) {
      const a = c01(at - i); if (a <= 0) break;
      const [x0, y0, x1, y1] = [X(STOPS[i][2]), Y(STOPS[i][3]), X(STOPS[i + 1][2]), Y(STOPS[i + 1][3])], mx = (x0 + x1) / 2, my = Math.min(y0, y1) - Math.abs(x1 - x0) * .22 - m * .04;
      ctx.strokeStyle = 'rgba(226,180,58,.7)'; ctx.beginPath(); ctx.moveTo(x0, y0); for (let u = .04; u <= a + .001; u += .04) ctx.lineTo((1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * mx + u * u * x1, (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * my + u * u * y1); ctx.stroke();
      if (a < 1) { const u = a, ax = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * mx + u * u * x1, ay = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * my + u * u * y1, dir = Math.atan2(2 * (1 - u) * (my - y0) + 2 * u * (y1 - my), 2 * (1 - u) * (mx - x0) + 2 * u * (x1 - mx)); ctx.setLineDash([]); ctx.save(); ctx.translate(ax, ay); ctx.rotate(dir); ctx.fillStyle = '#efe6d0'; poly(ctx, [[m * .02, 0], [-m * .012, -m * .005], [-m * .018, -m * .016], [-m * .012, 0], [-m * .018, m * .016], [-m * .012, m * .005]]); ctx.fill(); ctx.restore(); ctx.setLineDash([5, 5]); }
    }
    ctx.setLineDash([]);
    STOPS.forEach(([place, who, lon, lat], i) => {
      const on = i <= cur, x = X(lon), y = Y(lat), narrow = w < 700, left = i === 0 || i === 5 || (i === 2 && !narrow), above = i === 4 || i === 5 || (i === 2 && !narrow);
      ctx.fillStyle = on ? '#e3b43a' : 'rgba(226,180,58,.25)'; ctx.beginPath(); ctx.arc(x, y, on ? m * .009 : m * .005, 0, TAU); ctx.fill();
      if (i === cur) { ctx.strokeStyle = 'rgba(226,180,58,.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, m * (.016 + .008 * Math.sin(t * 3)), 0, TAU); ctx.stroke(); }
      if (!on) return;
      const ty = y + (above ? -px * 2.3 : px * 1.9); // names sit clear of each other: the three in the south-east of the chart are close together
      type(ctx, `${i + 1} ${place}`, x + (left ? -px * .6 : px * .6), ty, px, '#efe6d0', { align: left ? 'right' : 'left' });
      type(ctx, who, x + (left ? -px * .6 : px * .6), ty + px * 1.15, px * .82, 'rgba(226,180,58,.85)', { align: left ? 'right' : 'left', bold: false });
    });
  }

  // ---- 5. The chair ----
  function chair(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .56, fy = h * .8;
    K.still('coast', (c) => {
      sky(c, w, h, [[0, '#9ac0d0'], [1, '#efe6c6']], 0, gy); glow(c, w * .76, h * .2, m * .4, [255, 244, 200], .7);
      const g = c.createLinearGradient(0, gy, 0, fy); g.addColorStop(0, '#5aa0a8'); g.addColorStop(1, '#bfd8c6'); c.fillStyle = g; c.fillRect(0, gy, w, fy - gy);
      c.fillStyle = '#e6dcc0'; c.fillRect(0, fy, w, h - fy); c.fillStyle = '#d2c6a4'; c.fillRect(0, fy, w, m * .012);
      // the house: flat, white, a wall of glass; palms
      c.fillStyle = '#f4f0e4'; c.fillRect(-2, fy - m * .34, w * .3, m * .34); c.fillStyle = '#1c2a2c'; c.fillRect(w * .02, fy - m * .28, w * .24, m * .26); c.fillStyle = '#f4f0e4'; for (let i = 1; i < 4; i++) c.fillRect(w * .02 + i * w * .06, fy - m * .28, 3, m * .26); c.fillRect(-2, fy - m * .36, w * .34, m * .03);
      c.strokeStyle = c.fillStyle = '#14201c'; [[.92, 1], [.84, .8], [.42, .6]].forEach(([x, sc]) => { const px2 = w * x, top = fy - m * .5 * sc; c.lineWidth = m * .014 * sc; c.beginPath(); c.moveTo(px2, fy); c.quadraticCurveTo(px2 - m * .04 * sc, fy - m * .25 * sc, px2 - m * .02 * sc, top); c.stroke(); c.lineWidth = m * .008 * sc; for (let j = 0; j < 8; j++) { const a = -Math.PI * .5 + (j - 3.5) * .44; c.beginPath(); c.moveTo(px2 - m * .02 * sc, top); c.quadraticCurveTo(px2 - m * .02 * sc + Math.cos(a) * m * .12 * sc, top + Math.sin(a) * m * .1 * sc, px2 - m * .02 * sc + Math.cos(a) * m * .2 * sc, top + Math.sin(a) * m * .06 * sc + m * .06 * sc); c.stroke(); } });
    });
    ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = 1; for (let i = 0; i < 6; i++) { const y = gy + (fy - gy) * (.16 + i * .15); ctx.beginPath(); for (let x = 0; x <= w + 30; x += 30) ctx.lineTo(x, y + Math.sin(x * .02 + t * .8 + i * 2) * 2); ctx.stroke(); }
    // two long chairs; him in one, hat over his eyes
    const s = m * .3;
    [[w * .56, '#14201c', true], [w * .74, '#c9a06a', false]].forEach(([x, col, him]) => {
      ctx.strokeStyle = '#14201c'; ctx.lineWidth = Math.max(2, s * .03); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x - s * .5, fy - s * .56); ctx.lineTo(x - s * .22, fy - s * .2); ctx.lineTo(x + s * .6, fy - s * .2); ctx.moveTo(x - s * .2, fy - s * .2); ctx.lineTo(x - s * .2, fy); ctx.moveTo(x + s * .5, fy - s * .2); ctx.lineTo(x + s * .5, fy); ctx.stroke();
      ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = s * .12; ctx.beginPath(); ctx.moveTo(x - s * .42, fy - s * .52); ctx.lineTo(x - s * .16, fy - s * .26); ctx.lineTo(x + s * .3, fy - s * .26); ctx.stroke(); ctx.lineWidth = s * .09; ctx.beginPath(); ctx.moveTo(x + s * .3, fy - s * .26); ctx.lineTo(x + s * .62, fy - s * .26); ctx.stroke();
      ctx.beginPath(); ctx.arc(x - s * .5, fy - s * .64, s * .085, 0, TAU); ctx.fill(); if (him) { ctx.fillStyle = '#e6dcc0'; ctx.beginPath(); ctx.ellipse(x - s * .46, fy - s * .7, s * .14, s * .035, .7, 0, TAU); ctx.fill(); }
    });
    const out = seg(k, .9, 1); if (out > 0) { ctx.fillStyle = `rgba(0,0,0,${out.toFixed(3)})`; ctx.fillRect(0, 0, w, h); }
  }

  SCENES.killer = {
    len: 1000,
    rest: .66,
    init(el, st) {
      K = st.k = kit(el, {
        label: 'A man in a bucket hat sitting at the window of an empty office across from a hotel; the view through a rifle sight of a lit room where someone walks in front of the target; a scooter on a river embankment at night; a chart joining six places in order by a flight; two long chairs by the sea.',
        kicker: 'Six chapters',
        readout: ['Pulse'],
        beats: [
          [.01, .19, 'Paris. An empty office across the street from a hotel. He waits there for days, and goes over his rules.'],
          [.21, .29, 'He waits for his pulse to come down.'],
          [.3, .35, 'He fires. He hits the wrong person.'],
          [.37, .51, 'A scooter, the river, the rifle dropped piece by piece on the way to the airport.'],
          [.53, .83, 'Then he goes back up the chain of the people who hired him, one place at a time.'],
          [.85, .97, 'It ends in a chair in the sun, with the pulse of a man at rest.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .2, wait], [.2, .36, sight], [.36, .52, river], [.52, .84, chain], [.84, 1, chair]]);
      const q = c01(p), bpm = q < .2 ? mix(74, 66, q / .2) : q < .315 ? mix(66, 58, (q - .2) / .115) : q < .52 ? mix(118, 84, (q - .315) / .2) : q < .84 ? mix(84, 66, (q - .52) / .32) : 58;
      st.k.read(0, `${Math.round(bpm + Math.sin(t * 1.3) * 1.2)} bpm`);
      if (cross(st, 'shot', p, .315)) Sound.thump(90, .6);
      st.k.beat(p);
    },
  };

  // His own pulse, heard from inside, and the room he is sitting in.
  Sound.beds.killer = function () {
    return this.bed(1, (k) => {
      k.noise('lowpass', 220, .5, .08); k.osc('sine', 55, .04);
      k.every(1000, () => { const c = this.ctx.currentTime; this.blip(k.out, 62, 44, .12, .3, 'sine', c); this.blip(k.out, 56, 40, .1, .18, 'sine', c + .26); });
    });
  };
}
