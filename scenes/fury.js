'use strict'; // so that a function declared in this file's block stays in the block
// Alien 3 (1992). Five shots in rust, soot and furnace orange, cut with dips to black:
//   1 The fall     a storm sky over a dark sea; an escape pod comes down burning and hits the water off a shore
//                  that is one enormous works: towers, chimneys, a furnace dome
//   2 The hall     inside: a tall hall under turning fans, rows of shaven-headed men, one figure standing apart
//   3 The tunnels  a corridor of ribs and candles seen by something running along it; the view rolls from the
//                  floor to the wall to the ceiling, and three men with torches run ahead of it
//   4 The lead     the foundry: a ladle tips and a stream of molten lead falls into the mould
//   5 The gantry   a walkway high over the furnace; a small figure steps off it backwards, arms out
// The creature itself is never drawn: only what it sees, and what people do about it.
{
  let K; // this scene's kit, set in init: the shots use K.still() for what does not move
  const FIRE = sprite([[0, 'rgba(255,224,160,.95)'], [.3, 'rgba(255,150,50,.5)'], [1, 'rgba(255,90,20,0)']]);

  // The works on the shore, as one silhouette: sheds, chimneys, gantries, and the dome of the furnace.
  function works(ctx, w, gy, m) {
    for (let i = 0; i < 24; i++) {
      const x = w * (.24 + i * .034), bw = m * (.02 + hash(i) * .05), bh = m * (.06 + hash(i + 9) * .32) * (1 - Math.abs(i - 12) / 17);
      ctx.fillRect(x, gy - bh, bw, bh + 2);
      if (i % 3 === 0) ctx.fillRect(x + bw * .35, gy - bh - m * .08, bw * .22, m * .08);
      if (i % 4 === 1) ctx.fillRect(x - m * .03, gy - bh * .62, m * .06 + bw, m * .008);
    }
    ctx.beginPath(); ctx.arc(w * .64, gy, m * .15, Math.PI, 0); ctx.fill();
  }
  function fall(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .7;
    K.still('fall', (c) => {
      sky(c, w, h, [[0, '#0e0907'], [.55, '#3a2216'], [1, '#8a5226']], 0, gy);
      for (let i = 0; i < 5; i++) fog(c, w, h * (.06 + i * .1), h * .08, [16, 11, 9], .55);
      glow(c, w * .64, gy - m * .04, m * .55, [255, 160, 70], .45);
      c.fillStyle = '#0b0705'; works(c, w, gy, m);
      const g = c.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#2c1a10'); g.addColorStop(1, '#060403'); c.fillStyle = g; c.fillRect(0, gy, w, h - gy);
    });
    for (let i = 0; i < 16; i++) { ctx.fillStyle = `rgba(255,176,80,${(.35 + .35 * Math.sin(t * 1.7 + i * 2.1)).toFixed(3)})`; ctx.fillRect(w * (.27 + hash(i + 30) * .62), gy - m * (.02 + hash(i + 40) * .16), 2, 2); }
    for (let i = 0; i < 3; i++) { const fx = w * (.3 + i * .21), s = m * (.05 + .012 * Math.sin(t * 7 + i * 3)); ctx.drawImage(FIRE, fx - s, gy - m * (.33 - i * .04) - s * 1.5, s * 2, s * 2); }
    ctx.strokeStyle = 'rgba(255,170,90,.13)'; ctx.lineWidth = 1;
    for (let i = 0; i < 9; i++) { const y = gy + (h - gy) * Math.pow((i + 1) / 10, 1.6); ctx.beginPath(); for (let x = 0; x <= w + 40; x += 40) ctx.lineTo(x, y + Math.sin(x * .02 + t * (1 + i * .1) + i) * (1 + i * .5)); ctx.stroke(); }
    // the pod: a shallow curve out of the cloud, into the sea in front of the works
    const u = seg(k, .06, .68), px = mix(-.04, .3, u) * w, py = mix(.04, .72, u * u) * h;
    if (u < 1) {
      for (let i = 0; i < 26; i++) { const q = u - i * .012; if (q < 0) break; const s = m * (.035 - i * .001); ctx.globalAlpha = (1 - i / 26) * .8; ctx.drawImage(FIRE, mix(-.04, .3, q) * w - s, mix(.04, .72, q * q) * h - s, s * 2, s * 2); }
      ctx.globalAlpha = 1; ctx.fillStyle = '#1a1210'; ctx.save(); ctx.translate(px, py); ctx.rotate(.5 + u * .4); ctx.fillRect(-m * .02, -m * .009, m * .04, m * .018); ctx.restore();
    } else {
      const s = seg(k, .68, 1);
      ctx.strokeStyle = `rgba(255,200,140,${(.5 * (1 - s)).toFixed(3)})`; ctx.lineWidth = 1.5;
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(w * .3, h * .725, m * (.02 + s * .2 + i * .03), m * (.004 + s * .03 + i * .006), 0, 0, TAU); ctx.stroke(); }
      ctx.fillStyle = `rgba(230,200,170,${(.5 * (1 - s)).toFixed(3)})`; ctx.fillRect(w * .3 - m * .012, h * .72 - m * .16 * Math.sin(Math.min(1, s * 2.2) * Math.PI), m * .024, m * .16 * Math.sin(Math.min(1, s * 2.2) * Math.PI));
    }
    flecks(ctx, w, h, { n: 120, seed: 4, color: 'rgba(230,190,150,.3)', size: 1, fall: 1.5, drift: -.5, len: m * .03, t });
  }

  // ---- 2. The hall ----
  function hall(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .8;
    K.still('hall', (c) => sky(c, w, h, [[0, '#070504'], [1, '#1d120b']]));
    // three fans high in the end wall, and the light they chop
    for (let i = 0; i < 3; i++) {
      const fx = w * (.25 + i * .25), fy = h * .2, r = m * .1;
      ctx.fillStyle = '#b9763a'; ctx.beginPath(); ctx.arc(fx, fy, r, 0, TAU); ctx.fill();
      ctx.fillStyle = '#0a0705'; for (let b = 0; b < 4; b++) { const a = t * .5 + b * TAU / 4 + i; ctx.beginPath(); ctx.moveTo(fx, fy); ctx.arc(fx, fy, r * 1.02, a, a + .75); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle = `rgba(214,138,66,${(.1 + .04 * Math.sin(t * 2 + i)).toFixed(3)})`; poly(ctx, [[fx - r, fy], [fx + r, fy], [fx + r * 3.2, gy], [fx - r * 3.2, gy]]); ctx.fill();
    }
    // pillars, the gallery, and the inmates in rows, heads shaved
    K.still('men', (c) => {
      c.fillStyle = '#0a0705'; for (let i = 0; i < 6; i++) c.fillRect(w * (.04 + i * .184), 0, m * .035, gy);
      c.fillRect(0, h * .42, w, m * .014); for (let x = 0; x < w; x += m * .03) c.fillRect(x, h * .36, 2, h * .06);
      c.fillStyle = '#120b07'; c.fillRect(0, gy, w, h - gy);
      for (let r = 0; r < 4; r++) for (let i = 0; i < 13; i++) {
        const x = w * (.06 + i * .075 + (r % 2) * .03), y = gy + (h - gy) * (.12 + r * .26), s = m * (.11 + r * .035);
        if (x > w * .68 && r > 1) continue;
        human(c, x, y, s, { color: r < 2 ? '#1c120b' : '#070403', coat: .4, dir: 1 });
      }
    });
    // her, apart from them, on the gallery steps; the same shaved head
    human(ctx, w * mix(.9, .82, smooth(k)), gy + (h - gy) * .2, m * .15, { color: '#c98b4e', coat: .2, dir: -1, walk: k * 3 });
    fog(ctx, w, gy, h * .1, [200, 120, 60], .12);
  }

  // ---- 3. The tunnels: what the thing sees ----
  function tunnels(ctx, w, h, k, t) {
    const m = Math.min(w, h), cx = w / 2, cy = h / 2;
    ctx.fillStyle = '#050302'; ctx.fillRect(0, 0, w, h);
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(smooth(seg(k, .12, .78)) * Math.PI + Math.sin(k * 30) * .04);
    const run = k * 26, R = Math.hypot(w, h) * .62;
    glow(ctx, 0, 0, m * .3, [255, 170, 80], .35);
    // ribs rushing past: each is a rounded frame, bigger the nearer it is
    for (let i = 14; i >= 0; i--) {
      const z = ((i - (run % 1)) + 15) % 15 / 15, s = Math.pow(z, 2.2), rr = R * (.03 + s), a = c01(z * 3) * (1 - s * .5);
      ctx.strokeStyle = `rgba(${130 + 90 * (1 - z) | 0},${70 + 40 * (1 - z) | 0},${30},${a.toFixed(3)})`; ctx.lineWidth = Math.max(1, rr * .028);
      ctx.beginPath(); ctx.moveTo(-rr * .8, rr * .62); ctx.lineTo(-rr * .8, -rr * .2); ctx.quadraticCurveTo(-rr * .8, -rr * .66, 0, -rr * .66); ctx.quadraticCurveTo(rr * .8, -rr * .66, rr * .8, -rr * .2); ctx.lineTo(rr * .8, rr * .62); ctx.closePath(); ctx.stroke();
      // a candle on the floor at every other rib
      if (i % 2 === 0) { const s2 = rr * .09; ctx.globalAlpha = a; ctx.drawImage(FIRE, -rr * .7 - s2, rr * .56 - s2, s2 * 2, s2 * 2); ctx.drawImage(FIRE, rr * .7 - s2, rr * .56 - s2, s2 * 2, s2 * 2); ctx.globalAlpha = 1; }
    }
    // pipes along the walls, towards the vanishing point
    ctx.strokeStyle = 'rgba(120,70,36,.5)'; ctx.lineWidth = 2;
    [[-.8, .1], [.8, .1], [-.5, -.62], [.5, -.62], [-.8, .4], [.8, .4]].forEach(([x, y]) => { ctx.beginPath(); ctx.moveTo(x * R * .04, y * R * .04); ctx.lineTo(x * R, y * R); ctx.stroke(); });
    // the men ahead: nearer and nearer, torches up
    const near = smooth(seg(k, .2, 1)), s = m * mix(.035, .16, near);
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * s * .9, y = s * .9 + (i === 1 ? 0 : s * .1);
      human(ctx, x, y, s, { color: '#050302', walk: t * 2.4 + i * .3, coat: .3 });
      const fs = s * (.34 + .06 * Math.sin(t * 9 + i)); ctx.drawImage(FIRE, x + s * .16 - fs, y - s * 1.15 - fs, fs * 2, fs * 2);
    }
    ctx.restore();
    K.still('v8', (c) => vign(c, w, h, .8));
  }

  // ---- 4. The lead ----
  function lead(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .84, lx = w * .5;
    K.still('lead', (c) => sky(c, w, h, [[0, '#060403'], [1, '#22130a']]));
    const pour = seg(k, .25, .5), fill = seg(k, .35, 1);
    glow(ctx, lx, gy, m * (.3 + .5 * fill), [255, 140, 40], .25 + .4 * fill);
    // beams, chains, a crane rail
    ctx.fillStyle = '#0a0604'; ctx.fillRect(0, h * .1, w, m * .03);
    for (let i = 0; i < 9; i++) ctx.fillRect(w * (.05 + i * .115), 0, m * .012, h * .1);
    // the ladle, hung from the rail; it tips
    const ly = h * .34, tip = smooth(seg(k, .08, .4)) * .9;
    ctx.fillRect(lx - m * .25, h * .1, m * .012, ly - h * .1); ctx.fillRect(lx - m * .03, h * .1, m * .012, ly - h * .14);
    ctx.save(); ctx.translate(lx - m * .13, ly); ctx.rotate(tip);
    ctx.fillStyle = '#1b100a'; poly(ctx, [[-m * .13, -m * .09], [m * .13, -m * .09], [m * .1, m * .1], [-m * .1, m * .1]]); ctx.fill();
    ctx.fillStyle = '#ffb347'; ctx.fillRect(-m * .12, -m * .09, m * .24, m * .014);
    ctx.restore();
    // the stream, and the mould filling
    if (pour > 0) {
      const sx = lx + m * .02, sy = ly + m * .06, wd = m * .022 * Math.min(1, pour * 3);
      const g = ctx.createLinearGradient(0, sy, 0, gy); g.addColorStop(0, '#fff0b8'); g.addColorStop(1, '#ff8a1f'); ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(sx - wd, sy); ctx.quadraticCurveTo(sx + m * .03, mix(sy, gy, .4), sx - wd * .6 + Math.sin(t * 11) * 2, mix(sy, gy, pour)); ctx.lineTo(sx + wd * .6 + Math.sin(t * 13) * 2, mix(sy, gy, pour)); ctx.quadraticCurveTo(sx + wd + m * .03, mix(sy, gy, .4), sx + wd, sy); ctx.fill();
      for (let i = 0; i < 30; i++) { const a = hash(i) * Math.PI, u = ((t * (.7 + hash(i + 5)) + hash(i + 2)) % 1), r = u * m * .2 * fill; ctx.fillStyle = `rgba(255,${180 + 60 * hash(i + 8) | 0},90,${(1 - u).toFixed(3)})`; ctx.fillRect(sx + Math.cos(a) * r, gy - Math.sin(a) * r * .8 - m * .01, 2, 2); }
    }
    // the mould: a pit with a piston above it
    ctx.fillStyle = '#0a0604'; ctx.fillRect(0, gy, w, h - gy); ctx.fillRect(lx - m * .34, gy - m * .06, m * .1, m * .06); ctx.fillRect(lx + m * .24, gy - m * .06, m * .1, m * .06);
    ctx.fillStyle = '#ff9a2a'; ctx.fillRect(lx - m * .24, gy - m * .055 * fill, m * .48, m * .055 * fill + 2);
    ctx.fillStyle = '#fff0b8'; ctx.fillRect(lx - m * .24, gy - m * .055 * fill, m * .48, 2);
    // men on the catwalk, small against it
    ctx.fillStyle = '#0a0604'; ctx.fillRect(0, h * .6, w * .3, m * .01); ctx.fillRect(w * .7, h * .6, w * .3, m * .01);
    human(ctx, w * .2, h * .6, m * .08, { color: '#0a0604' }); human(ctx, w * .26, h * .6, m * .08, { color: '#0a0604', dir: -1 }); human(ctx, w * .78, h * .6, m * .08, { color: '#0a0604', dir: -1 });
    K.still('v5', (c) => vign(c, w, h, .5));
  }

  // ---- 5. The gantry ----
  function gantry(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .3;
    K.still('pit', (c) => { sky(c, w, h, [[0, '#050302'], [.5, '#2a1208'], [1, '#ff8a1f']]); glow(c, w / 2, h * 1.05, m * 1.1, [255, 190, 90], .8); });
    for (let i = 0; i < 40; i++) { const u = ((t * (.12 + hash(i) * .2) + hash(i + 3)) % 1); ctx.fillStyle = `rgba(255,210,130,${(.8 * (1 - u)).toFixed(3)})`; ctx.fillRect(w * hash(i + 7) + Math.sin(t + i) * 8, h * (1 - u * .8), 2, 2); }
    // the walls of the shaft, and the walkway across it
    ctx.fillStyle = '#080503'; ctx.fillRect(0, 0, w * .16, h); ctx.fillRect(w * .84, 0, w * .16, h);
    ctx.fillRect(0, gy, w, m * .012); ctx.fillRect(0, gy - m * .06, w, 2); for (let x = 0; x < w; x += m * .05) ctx.fillRect(x, gy - m * .06, 2, m * .06);
    for (let i = 0; i < 2; i++) human(ctx, w * (.2 + i * .06), gy, m * .09, { color: '#080503', dir: 1 });
    // her: on the walkway, then off it, backwards, arms out, getting smaller
    const f = seg(k, .4, .95), x = w * .56, s = m * mix(.1, .05, f), y = mix(gy, h * .9, f * f);
    if (f <= 0) human(ctx, x, gy, m * .1, { color: '#080503', dir: -1 });
    else {
      ctx.save(); ctx.translate(x, y - s * .5); ctx.rotate(-f * 1.3); ctx.strokeStyle = ctx.fillStyle = '#080503'; ctx.lineCap = 'round'; ctx.lineWidth = s * .12;
      ctx.beginPath(); ctx.moveTo(0, -s * .32); ctx.lineTo(0, s * .12); ctx.moveTo(-s * .42, -s * .26); ctx.lineTo(s * .42, -s * .26); ctx.moveTo(0, s * .12); ctx.lineTo(-s * .14, s * .5); ctx.moveTo(0, s * .12); ctx.lineTo(s * .14, s * .5); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -s * .44, s * .09, 0, TAU); ctx.fill(); ctx.restore();
    }
    const white = seg(k, .9, 1); if (white > 0) { ctx.fillStyle = `rgba(255,214,150,${(white * .9).toFixed(3)})`; ctx.fillRect(0, 0, w, h); }
  }

  SCENES.fury = {
    len: 900,
    rest: .66,
    init(el, st) {
      K = st.k = kit(el, {
        label: 'An escape pod falling burning into a sea beside a huge works; a hall of shaven-headed men under turning fans; a tunnel seen by something running along its ceiling towards men with torches; molten lead poured into a mould; a figure falling backwards from a walkway into a furnace.',
        kicker: 'Fiorina 161',
        beats: [
          [.01, .17, 'An escape pod comes down in the sea off Fiorina 161: a prison, and a lead works.'],
          [.19, .35, 'The inmates have taken a vow. There are no weapons on the planet.'],
          [.37, .57, 'Something came down with her. In the tunnels it runs on the walls and the ceiling, and they have only fire.'],
          [.59, .79, 'The plan: lure it into the mould, and pour the lead.'],
          [.81, .97, 'Ripley, on a walkway above the furnace, makes sure the company gets nothing.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .18, fall], [.18, .36, hall], [.36, .58, tunnels], [.58, .8, lead], [.8, 1, gantry]]);
      if (cross(st, 'pour', p, .64)) Sound.thump(48, .5);
      st.k.beat(p);
    },
  };

  // A furnace somewhere below: a low roar that breathes, and wind in the pipes.
  Sound.beds.fury = function () {
    return this.bed(1, (k) => {
      const [, f] = k.noise('lowpass', 150, .6, .22); k.lfo(f.frequency, .11, 50);
      k.noise('bandpass', 620, 2, .012); k.osc('sine', 46, .08);
    });
  };
}
