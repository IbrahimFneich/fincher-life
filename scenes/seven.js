'use strict'; // so that a function declared in this file's block stays in the block
// Se7en (1995). Five shots; it rains in the first three and not in the last two:
//   1 The street   night, rain: a row of buildings slides by, a man in a hat and a long coat walks under the lamps,
//                  a younger man a step behind him
//   2 The library  a reading room at night: tables with green-shaded lamps going away in rows, one man reading
//   3 The shelves  a room lined with identical notebooks; two torch beams move over the spines
//   4 The road     Sunday, dry: a car on a road through brown country under a line of pylons, a helicopter above
//   5 The box      the car stopped among the pylons, three people standing; a van comes in with its own dust and a
//                  box is put down on the ground. The shot ends before anyone opens it.
// The chip in the corner counts the days of the week. Nothing that the killer did is drawn.
{
  let K;
  const LAMP = sprite([[0, 'rgba(196,224,124,.75)'], [.5, 'rgba(150,190,90,.18)'], [1, 'rgba(150,190,90,0)']]);
  const SOD = sprite([[0, 'rgba(255,210,128,.8)'], [.4, 'rgba(255,190,90,.2)'], [1, 'rgba(255,190,90,0)']]);
  const DUST = sprite([[0, 'rgba(196,170,120,.5)'], [1, 'rgba(196,170,120,0)']]);
  const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const hat = (ctx, x, y, s, col) => { ctx.fillStyle = col; ctx.fillRect(x - s * .13, y - s * .99, s * .26, s * .025); ctx.fillRect(x - s * .075, y - s * 1.08, s * .15, s * .1); };

  function street(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .76;
    K.still('sky', (c) => sky(c, w, h, [[0, '#04070a'], [.7, '#12201c'], [1, '#1c2a20']], 0, gy));
    blocks(ctx, w, gy, h * .62, 3, '#0b1211', { lit: 'rgba(214,190,110,.4)', shift: k * w * .12, bw: .11, min: .55, dens: .16 });
    blocks(ctx, w, gy, h * .44, 9, '#050908', { lit: 'rgba(214,190,110,.6)', shift: k * w * .3, bw: .17, min: .6, dens: .12 });
    // the pavement, wet: every lamp lies on it as a long smear
    const g = ctx.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#141a14'); g.addColorStop(1, '#030403'); ctx.fillStyle = g; ctx.fillRect(0, gy, w, h - gy);
    const gap = m * .62, off = (k * w * .55) % gap;
    for (let x = -off; x < w + gap; x += gap) {
      ctx.fillStyle = '#030504'; ctx.fillRect(x, gy - m * .4, m * .012, m * .4); ctx.fillRect(x, gy - m * .4, m * .07, m * .01);
      ctx.drawImage(SOD, x - m * .1, gy - m * .52, m * .34, m * .34);
      ctx.fillStyle = 'rgba(255,200,110,.09)'; ctx.fillRect(x + m * .02, gy, m * .1, h - gy);
    }
    car(ctx, w * 1.2 - k * w * 1.5, gy + m * .1, m * .5, { dir: -1, color: '#020303', lights: 1 });
    // the two of them: the old one in the hat, the new one a step behind, hands in his pockets
    const s = m * .2, x = w * mix(.36, .5, k), y = gy + m * .045;
    human(ctx, x - s * .5, y, s * .98, { walk: k * 16 + .4, color: '#060807', coat: .3 });
    human(ctx, x, y, s, { walk: k * 16, color: '#030404', coat: 1 }); hat(ctx, x, y, s, '#030404');
    flecks(ctx, w, h, { n: 260, seed: 2, color: 'rgba(200,214,196,.3)', size: 1, fall: 1.7, drift: -.25, len: m * .05, t });
    K.still('v6', (c) => vign(c, w, h, .6));
  }

  // ---- 2. The library ----
  function library(ctx, w, h, k, t) {
    const m = Math.min(w, h), cx = w / 2, vy = h * .4, push = 1 + k * .12;
    ctx.save(); ctx.translate(cx, vy); ctx.scale(push, push); ctx.translate(-cx, -vy);
    K.still('lib', (c) => {
      sky(c, w, h, [[0, '#050806'], [1, '#0d130e']]);
      // the far wall, with three tall windows, and the two side walls of books running to it
      c.fillStyle = '#0a100c'; c.fillRect(cx - w * .13, vy - h * .2, w * .26, h * .26);
      for (let i = -1; i <= 1; i++) { c.fillStyle = '#1a2a2c'; c.beginPath(); c.moveTo(cx + i * w * .075 - w * .022, vy + h * .04); c.lineTo(cx + i * w * .075 - w * .022, vy - h * .1); c.arc(cx + i * w * .075, vy - h * .1, w * .022, Math.PI, 0); c.lineTo(cx + i * w * .075 + w * .022, vy + h * .04); c.fill(); }
      for (const sd of [-1, 1]) {
        c.fillStyle = '#080c09'; poly(c, [[cx + sd * w * .13, vy - h * .2], [cx + sd * w * .7, -h * .2], [cx + sd * w * .7, h * 1.1], [cx + sd * w * .13, vy + h * .06]]); c.fill();
        c.strokeStyle = 'rgba(120,140,100,.16)'; c.lineWidth = 1;
        for (let j = 0; j < 9; j++) { const u = j / 8; c.beginPath(); c.moveTo(cx + sd * w * .13, vy - h * .2 + u * h * .26); c.lineTo(cx + sd * w * .7, -h * .2 + u * h * 1.3); c.stroke(); }
        for (let j = 0; j < 46; j++) { const u = Math.pow(j / 46, 2.2), x = cx + sd * (w * .13 + u * w * .57); c.strokeStyle = `rgba(${90 + 60 * hash(j)},${110 + 40 * hash(j + 3)},${80},.1)`; c.beginPath(); c.moveTo(x, vy - h * .2 - u * (vy + h * 0)); c.lineTo(x, vy + h * .06 + u * (h * 1.04 - vy)); c.stroke(); }
      }
      c.fillStyle = '#0b100c'; poly(c, [[cx - w * .13, vy + h * .06], [cx + w * .13, vy + h * .06], [cx + w * .7, h * 1.1], [cx - w * .7, h * 1.1]]); c.fill();
    });
    // the tables, far to near, each with its lamps
    for (let r = 6; r >= 0; r--) {
      const s = 1 / (1 + r * .62), y = vy + (h - vy) * .92 * s + h * .05;
      for (const sd of [-1, 1]) {
        const x = cx + sd * w * .23 * s, tw = w * .3 * s, th = m * .03 * s;
        // the reader: at the second table on the left, alone, his hat on, a pile of books beside him
        if (r === 1 && sd === -1) {
          const hs = m * .46 * s, rx = x - tw * .16, fy = y + m * .16 * s;
          // lit from the front by his own lamp, so he is the one pale thing in the room
          seated(ctx, rx, fy, hs, { color: '#6f8452', lean: .5 }); hat(ctx, rx + hs * .075, fy - hs * .71 + hs * .92, hs * .93, '#55663f');
          for (let i = 0; i < 4; i++) { ctx.fillStyle = ['#2a3320', '#1f2a25', '#3a3222', '#232b1c'][i]; ctx.fillRect(x + tw * .02, y - th - (i + 1) * m * .012, m * .07 - i * 2, m * .011); }
        }
        ctx.fillStyle = '#060906'; ctx.fillRect(x - tw / 2, y - th, tw, th); ctx.fillRect(x - tw * .45, y, tw * .04, m * .16 * s); ctx.fillRect(x + tw * .41, y, tw * .04, m * .16 * s);
        for (const lx of [-.26, .26]) {
          const px = x + lx * tw, ls = m * .2 * s;
          ctx.fillStyle = '#060906'; ctx.fillRect(px - ls * .015, y - th - ls * .3, ls * .03, ls * .3);
          ctx.drawImage(LAMP, px - ls * .62, y - th - ls * .8, ls * 1.24, ls * 1.24);
          ctx.fillStyle = '#7da04a'; ctx.beginPath(); ctx.ellipse(px, y - th - ls * .3, ls * .17, ls * .06, 0, Math.PI, 0); ctx.fill();
          ctx.fillStyle = 'rgba(214,226,170,.35)'; ctx.fillRect(px - ls * .3, y - th - 1.5, ls * .6, 1.5);
        }
      }
    }
    ctx.restore();
    K.still('v7', (c) => vign(c, w, h, .7));
  }

  // ---- 3. The shelves ----
  function shelvesShot(ctx, w, h, k, t) {
    const m = Math.min(w, h);
    K.still('books', (c) => {
      c.fillStyle = '#060706'; c.fillRect(0, 0, w, h);
      const rows = 7, rh = h * .86 / rows;
      for (let r = 0; r < rows; r++) {
        const y = h * .04 + r * rh;
        for (let x = w * .03, i = 0; x < w * .97; i++) { const bw = m * (.008 + hash(r * 31 + i) * .004), bh = rh * (.78 + hash(r * 17 + i * 3) * .1); c.fillStyle = `rgb(${34 + 12 * hash(i + r) | 0},${36 + 12 * hash(i * 3 + r) | 0},${30})`; c.fillRect(x, y + rh - 4 - bh, bw - 1, bh); c.fillStyle = 'rgba(210,204,180,.5)'; c.fillRect(x + 1, y + rh - 4 - bh * .7, Math.max(1, bw - 3), bh * .14); x += bw; }
        c.fillStyle = '#020202'; c.fillRect(0, y + rh - 4, w, 4);
      }
    });
    // two beams, moving along the spines
    ctx.fillStyle = 'rgba(0,0,0,.62)'; ctx.fillRect(0, 0, w, h);
    const beams = [[mix(.2, .46, k) + Math.sin(t * .5) * .03, .36 + Math.sin(t * .37) * .12, .3], [mix(.86, .6, k) + Math.sin(t * .43 + 2) * .03, .5 + Math.sin(t * .29 + 1) * .14, .72]];
    ctx.globalCompositeOperation = 'lighter';
    beams.forEach(([bx, by]) => { glow(ctx, w * bx, h * by, m * .3, [150, 150, 110], .55); });
    ctx.globalCompositeOperation = 'source-over';
    beams.forEach(([bx, by, px]) => {
      const x = w * px, y = h * 1.02, s = m * .34, a = Math.atan2(h * by - (y - s * .62), w * bx - x);
      cone(ctx, x, y - s * .62, Math.hypot(w * bx - x, h * by - y + s * .62) * 1.05, .1, a, [220, 220, 170], .22);
      human(ctx, x, y, s, { color: '#000', coat: px < .5 ? 1 : .3 }); if (px < .5) hat(ctx, x, y, s, '#000');
    });
  }

  // A pylon: four legs drawn as two, three cross-arms, and the bracing between.
  function pylon(ctx, x, gy, s) {
    ctx.beginPath();
    ctx.moveTo(x - s * .16, gy); ctx.lineTo(x - s * .03, gy - s); ctx.moveTo(x + s * .16, gy); ctx.lineTo(x + s * .03, gy - s);
    for (let i = 0; i < 6; i++) { const u0 = i / 6, u1 = (i + 1) / 6, a0 = mix(.16, .03, u0) * s, a1 = mix(.16, .03, u1) * s; ctx.moveTo(x - a0, gy - u0 * s); ctx.lineTo(x + a1, gy - u1 * s); ctx.moveTo(x + a0, gy - u0 * s); ctx.lineTo(x - a1, gy - u1 * s); }
    [.6, .78, .96].forEach((u, i) => { const a = s * (.3 - i * .05); ctx.moveTo(x - a, gy - u * s); ctx.lineTo(x + a, gy - u * s); ctx.moveTo(x - a, gy - u * s); ctx.lineTo(x - a, gy - u * s + s * .03); ctx.moveTo(x + a, gy - u * s); ctx.lineTo(x + a, gy - u * s + s * .03); });
    ctx.stroke();
  }
  // The plain: pale sky, brown ground, and the line of pylons going away to the left, wires hanging between them.
  function plain(c, w, h, gy, m) {
    sky(c, w, h, [[0, '#b9b08a'], [.7, '#d6c79a'], [1, '#c9b27c']], 0, gy);
    ridge(c, w, h, gy, m * .05, 3, 4, '#a08a5c');
    const g = c.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#8a7446'); g.addColorStop(1, '#4a3c22'); c.fillStyle = g; c.fillRect(0, gy, w, h - gy);
    c.strokeStyle = '#2c2416';
    const P = []; for (let i = 0; i < 7; i++) { const s = 1 / (1 + i * .75); P.push([w * (.86 - (1 - s) * .82), gy + (h - gy) * .34 * s, m * .95 * s]); }
    P.forEach(([x, y, s]) => { c.lineWidth = Math.max(.6, s * .012); pylon(c, x, y, s); });
    c.lineWidth = 1; c.strokeStyle = 'rgba(44,36,22,.7)';
    for (let i = 0; i < P.length - 1; i++) [.6, .78, .96].forEach((u, j) => [-1, 1].forEach((sd) => { const a = (.3 - j * .05) * sd, [x0, y0, s0] = P[i], [x1, y1, s1] = P[i + 1]; c.beginPath(); c.moveTo(x0 + a * s0, y0 - u * s0 + s0 * .03); c.quadraticCurveTo((x0 + x1) / 2 + a * (s0 + s1) / 2, (y0 - u * s0 + y1 - u * s1) / 2 + s0 * .12, x1 + a * s1, y1 - u * s1 + s1 * .03); c.stroke(); }));
    [[w * 1.2, gy + (h - gy) * .34, m * .95], P[0]].reduce((a, b) => { [.6, .78, .96].forEach((u, j) => [-1, 1].forEach((sd) => { const q = (.3 - j * .05) * sd; c.beginPath(); c.moveTo(a[0] + q * a[2], a[1] - u * a[2]); c.quadraticCurveTo((a[0] + b[0]) / 2, a[1] - u * a[2] + m * .1, b[0] + q * b[2], b[1] - u * b[2] + b[2] * .03); c.stroke(); })); return b; });
  }
  function road(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .6, ry = gy + (h - gy) * .42;
    K.still('plain', (c) => { plain(c, w, h, gy, m); c.fillStyle = '#3a3226'; c.fillRect(0, ry - m * .012, w, m * .05); c.fillStyle = 'rgba(220,210,170,.4)'; for (let x = 0; x < w; x += m * .12) c.fillRect(x, ry + m * .012, m * .05, 2); });
    const x = w * mix(.12, .9, k), s = m * .26;
    for (let i = 0; i < 9; i++) { const d = s * (.3 + i * .16); ctx.globalAlpha = .5 * (1 - i / 9); ctx.drawImage(DUST, x - s * .5 - i * s * .22 - d / 2, ry + m * .02 - d * .7, d, d); }
    ctx.globalAlpha = 1; car(ctx, x, ry + m * .03, s, { color: '#14120e', glass: 'rgba(214,200,150,.3)' });
    // the helicopter, keeping station above and behind
    const hx = w * mix(.02, .7, k) + Math.sin(t * .6) * 6, hy = h * .2 + Math.sin(t * .8) * 4, hs = m * .07;
    ctx.fillStyle = ctx.strokeStyle = '#1c1810'; ctx.beginPath(); ctx.ellipse(hx, hy, hs * .6, hs * .26, 0, 0, TAU); ctx.fill(); ctx.fillRect(hx - hs * 1.5, hy - hs * .05, hs, hs * .08); ctx.fillRect(hx - hs * 1.56, hy - hs * .3, hs * .06, hs * .34);
    ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(hx - hs * 1.1 * Math.cos(t * 30), hy - hs * .34); ctx.lineTo(hx + hs * 1.1 * Math.cos(t * 30), hy - hs * .34); ctx.moveTo(hx, hy - hs * .34); ctx.lineTo(hx, hy - hs * .2); ctx.stroke();
    fog(ctx, w, gy, h * .05, [226, 214, 170], .35);
  }
  function box(ctx, w, h, k, t) {
    const m = Math.min(w, h), gy = h * .6, y = gy + (h - gy) * .44, s = m * .15;
    K.still('plain2', (c) => plain(c, w, h, gy, m));
    car(ctx, w * .16, y + m * .02, m * .26, { color: '#14120e', glass: 'rgba(214,200,150,.3)' });
    // the van: in from the right, stops; the driver walks a box out and puts it down
    const vx = w * mix(1.25, .8, smooth(seg(k, .05, .45))), dust = 1 - seg(k, .45, .62);
    for (let i = 0; i < 10; i++) { const d = s * (1 + i * .5); ctx.globalAlpha = .45 * dust * (1 - i / 10); ctx.drawImage(DUST, vx + s * .6 + i * s * .5 - d / 2, y - d * .6, d, d); }
    ctx.globalAlpha = 1; car(ctx, vx, y + m * .02, m * .34, { dir: -1, van: true, color: '#d9d3c0', glass: 'rgba(40,40,40,.6)' });
    const carry = smooth(seg(k, .5, .72)), bx = mix(vx - m * .2, w * .56, carry), down = k > .72;
    if (k > .48) human(ctx, down ? mix(w * .56, vx - m * .2, smooth(seg(k, .74, .9))) + (down ? s * .3 : 0) : bx + s * .2, y, s, { color: '#2a241a', walk: down ? seg(k, .74, .9) * 5 : carry * 5, dir: down ? 1 : -1 });
    if (k > .5) { ctx.fillStyle = '#b08a52'; ctx.fillRect(down ? w * .56 - s * .14 : bx - s * .06, down ? y - s * .2 : y - s * .62, s * .28, s * .2); ctx.strokeStyle = '#5a4424'; ctx.lineWidth = 1; ctx.strokeRect(down ? w * .56 - s * .14 : bx - s * .06, down ? y - s * .2 : y - s * .62, s * .28, s * .2); }
    // three of them, waiting: the old one walks out to meet the van
    const ox = w * mix(.3, .5, smooth(seg(k, .3, .9)));
    human(ctx, ox, y, s * 1.05, { color: '#14120e', coat: 1, walk: seg(k, .3, .9) * 7 }); hat(ctx, ox, y, s * 1.05, '#14120e');
    human(ctx, w * .26, y + m * .01, s, { color: '#14120e', coat: .2 });
    human(ctx, w * .22, y + m * .014, s * .97, { color: '#8a2a1c', coat: .4, dir: 1 });
    // long shadows: the sun is low behind them
    ctx.fillStyle = 'rgba(30,24,12,.25)'; [[ox, s * 1.05], [w * .26, s], [w * .22, s]].forEach(([x, hh]) => { poly(ctx, [[x - hh * .06, y], [x + hh * .06, y], [x + hh * 1.4, y + hh * .22], [x + hh * 1.2, y + hh * .24]]); ctx.fill(); });
    const black = seg(k, .93, 1); if (black > 0) { ctx.fillStyle = `rgba(0,0,0,${black.toFixed(3)})`; ctx.fillRect(0, 0, w, h); }
  }

  SCENES.seven = {
    len: 950,
    rest: .08,
    init(el, st) {
      K = st.k = kit(el, {
        label: 'Two men walking down a street at night in heavy rain; a library reading room lit by rows of green lamps with one man reading; shelves of identical notebooks under two torch beams; a car on a desert road under pylons with a helicopter above; a van bringing a box to three people standing among the pylons.',
        kicker: 'Seven days',
        readout: ['Day'],
        beats: [
          [.01, .19, 'It rains all week. A detective seven days from retirement is given a new partner, and a body.'],
          [.21, .39, 'Night, in the library. The killer is preaching, and his sermon comes out of books.'],
          [.41, .59, 'When they find where he lives: shelf after shelf of notebooks, filled by hand.'],
          [.61, .79, 'Sunday. The rain stops. He asks to be driven out of the city, to a place under the power lines.'],
          [.81, .92, 'A van turns off the highway with a box to deliver.'],
          [.92, .99, 'What is in the box stays in the box.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx;
      shots(ctx, w, h, p, t, [[0, .2, street], [.2, .4, library], [.4, .6, shelvesShot], [.6, .8, road], [.8, 1, box]]);
      st.k.read(0, DAYS[p < .6 ? Math.min(5, Math.floor(c01(p) / .6 * 6)) : 6]);
      // the rain is part of the sound, and it stops on Sunday
      const dry = p >= .6;
      if (Sound.live() && Sound.rain7 && st.dry !== dry) { st.dry = dry; Sound.rain7.forEach(([v, g]) => v.gain.setTargetAtTime(dry ? 0 : g, Sound.ctx.currentTime, .4)); }
      st.k.beat(p);
    },
  };

  // Rain on a street, and one low held note under it.
  Sound.beds.seven = function () {
    return this.bed(1, (k) => {
      const a = k.noise('highpass', 2400, .3, .016), b = k.noise('bandpass', 700, .5, .034);
      Sound.rain7 = [[a[2], .016], [b[2], .034]];
      const lp = k.filter('lowpass', 240, .7); k.osc('sawtooth', 55, .07, lp); k.osc('sine', 82.4, .03);
    });
  };
}
