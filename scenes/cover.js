'use strict'; // so that a function declared in this file's block stays in the block
// The cover: one set-up, filmed again and again. A room at night: a desk under a lamp, someone at the desk with
// their back to us, shelves of box files on both sides, a tall window with rain on it and a city behind.
// Scroll is the count of takes, from 1 to 99. Each take cuts to a new try at the same frame: a little more level,
// the lamp a little steadier, the camera a little closer, until take 99 is exact. Time only moves the rain.
{
  const BOKEH = sprite([[0, 'rgba(232,206,120,.5)'], [.6, 'rgba(232,206,120,.2)'], [.62, 'rgba(232,206,120,0)'], [1, 'rgba(0,0,0,0)']]);
  const lights = (() => { const r = rng(62); return Array.from({ length: 26 }, () => ({ x: r(), y: r(), s: .4 + r(), c: r() })); })();

  // A wall of shelves filled with box files, from x0 to x1.
  function shelves(ctx, x0, x1, y0, y1, seed) {
    const rows = 6, rh = (y1 - y0) / rows;
    ctx.fillStyle = '#0c100e'; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
    for (let r = 0; r < rows; r++) {
      const y = y0 + r * rh;
      ctx.fillStyle = '#060807'; ctx.fillRect(x0, y + rh - 3, x1 - x0, 3);
      for (let x = x0 + 3, i = 0; x < x1 - 8; i++) {
        const bw = (x1 - x0) * (.05 + hash(seed + r * 9 + i) * .05), bh = rh * (.62 + hash(seed + r * 5 + i * 3) * .26);
        ctx.fillStyle = ['#1b221d', '#232a22', '#161c19', '#2a2c20'][Math.floor(hash(seed + r + i * 7) * 4)];
        ctx.fillRect(x, y + rh - 3 - bh, bw - 2, bh);
        ctx.fillStyle = 'rgba(214,208,180,.22)'; ctx.fillRect(x + bw * .2, y + rh - 3 - bh * .7, bw * .45, bh * .16);
        x += bw;
      }
    }
  }

  SCENES.takes = {
    len: 380,
    rest: .2,
    init(el, st) { st.cv = el.querySelector('.cv'); st.ctx = st.cv.getContext('2d'); },
    frame(p, t, el, st) {
      const { cv, ctx } = st;
      fit(cv);
      const dpr = cv.width / Math.max(1, cv.clientWidth), w = cv.clientWidth, h = cv.clientHeight, m = Math.min(w, h);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const k = c01(p), z = seg(k, .03, .9), take = 1 + Math.round(z * 98);
      const off = Math.pow(1 - z, 1.6); // how far this take still is from the exact one
      ctx.fillStyle = '#050706'; ctx.fillRect(0, 0, w, h);

      // the camera: closer with every take, and only on the last one perfectly level and centred
      const zoom = mix(1, 1.32, smooth(z));
      ctx.save();
      ctx.translate(w / 2, h * .58); ctx.rotate((hash(take * 3.7) - .5) * .07 * off); ctx.scale(zoom, zoom);
      ctx.translate(-w / 2 + (hash(take * 1.3) - .5) * w * .05 * off, -h * .58 + (hash(take * 2.1) - .5) * h * .04 * off);

      const fy = h * .78, wx0 = w / 2 - m * .2, wx1 = w / 2 + m * .2, wy0 = h * .1, wy1 = h * .6, dy = h * .72;
      // everything that stands still, painted once: wall, shelves, floor, desk, the files on it
      ctx.drawImage(layer(st, 'room', w, h, dpr, (c) => {
        sky(c, w, h, [[0, '#0b0f0d'], [.6, '#111613'], [1, '#080a09']]);
        shelves(c, w / 2 - m * .78, wx0 - m * .06, h * .08, fy, 11);
        shelves(c, wx1 + m * .06, w / 2 + m * .78, h * .08, fy, 29);
        const fg = c.createLinearGradient(0, fy, 0, h); fg.addColorStop(0, '#0d110f'); fg.addColorStop(1, '#030403'); c.fillStyle = fg; c.fillRect(0, fy, w, h - fy);
        c.fillStyle = 'rgba(96,130,124,.1)'; poly(c, [[wx0, fy], [wx1, fy], [wx1 + m * .16, h], [wx0 - m * .16, h]]); c.fill();
        const dx0 = w / 2 - m * .44, dx1 = w / 2 + m * .44;
        c.fillStyle = '#080a08'; c.fillRect(dx0, dy, dx1 - dx0, m * .03); c.fillRect(dx0 + m * .02, dy, m * .03, h - dy); c.fillRect(dx1 - m * .05, dy, m * .03, h - dy);
        c.fillStyle = '#060706'; c.fillRect(dx0 + m * .05, dy + m * .03, dx1 - dx0 - m * .1, m * .16);
        for (let i = 0; i < 4; i++) { c.fillStyle = ['#1b221d', '#232a22', '#161c19', '#2a2c20'][i]; c.fillRect(w / 2 + m * .24 + (i % 2) * m * .008, dy - m * .034 * (i + 1), m * .13, m * .03); }
      }), 0, 0, w, h);
      // the window, and the city in the rain behind it
      ctx.save(); ctx.beginPath(); ctx.rect(wx0, wy0, wx1 - wx0, wy1 - wy0); ctx.clip();
      ctx.fillStyle = '#132422'; ctx.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
      ctx.save(); ctx.translate(wx0, 0); blocks(ctx, wx1 - wx0, wy1, (wy1 - wy0) * .7, 5, '#0a1213', { lit: 'rgba(226,196,104,.55)', bw: .16, dens: .22 }); ctx.restore();
      lights.forEach((l) => { const s = m * .03 * l.s; ctx.globalAlpha = .5 + .3 * Math.sin(t * .6 + l.c * 9); ctx.drawImage(BOKEH, wx0 + l.x * (wx1 - wx0) - s, wy0 + (.35 + l.y * .65) * (wy1 - wy0) - s, s * 2, s * 2); });
      ctx.globalAlpha = 1;
      ctx.save(); ctx.translate(wx0, wy0); flecks(ctx, wx1 - wx0, wy1 - wy0, { n: 90, seed: 3, color: 'rgba(190,214,210,.4)', size: 1, fall: 1.1, drift: -.12, len: m * .035, t }); ctx.restore();
      ctx.restore();
      ctx.strokeStyle = '#040605'; ctx.lineWidth = Math.max(3, m * .012); ctx.strokeRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
      ctx.lineWidth = Math.max(2, m * .006); ctx.beginPath(); ctx.moveTo(w / 2, wy0); ctx.lineTo(w / 2, wy1); ctx.moveTo(wx0, mix(wy0, wy1, .4)); ctx.lineTo(wx1, mix(wy0, wy1, .4)); ctx.stroke();
      // the lamp, on the left of the desk; its light is what the takes are trying to get right
      const lx = w / 2 - m * .27, ly = dy - m * .13, lamp = 1 - off * (.25 + .5 * hash(take * 5.3));
      ctx.fillStyle = '#0b0d0b'; ctx.fillRect(lx - m * .006, ly, m * .012, m * .13); ctx.fillRect(lx - m * .04, dy - m * .012, m * .08, m * .012);
      glow(ctx, lx, ly + m * .03, m * .42, [203, 214, 104], .2 * lamp);
      ctx.fillStyle = `rgba(214,222,150,${(.3 * lamp).toFixed(3)})`; poly(ctx, [[lx - m * .07, ly + m * .012], [lx + m * .07, ly + m * .012], [lx + m * .2, dy], [lx - m * .2, dy]]); ctx.fill();
      ctx.fillStyle = '#5f7a3a'; ctx.beginPath(); ctx.ellipse(lx, ly, m * .075, m * .026, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#d8dcc0'; ctx.fillRect(lx - m * .1, dy - m * .006, m * .13, m * .006); ctx.fillRect(lx + m * .06, dy - m * .01, m * .09, m * .01);

      // someone at the desk, from behind: the back of a chair, shoulders, a head
      const px = w / 2, sh = dy - m * .1;
      ctx.fillStyle = '#030403';
      ctx.fillRect(px - m * .09, dy - m * .06, m * .18, m * .34);
      ctx.beginPath(); ctx.moveTo(px - m * .115, dy + m * .03); ctx.lineTo(px - m * .1, sh + m * .02); ctx.quadraticCurveTo(px, sh - m * .03, px + m * .1, sh + m * .02); ctx.lineTo(px + m * .115, dy + m * .03); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.ellipse(px, sh - m * .055, m * .042, m * .05, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = `rgba(203,214,104,${(.34 * lamp).toFixed(3)})`; ctx.lineWidth = Math.max(1, m * .003);
      ctx.beginPath(); ctx.ellipse(px, sh - m * .055, m * .042, m * .05, 0, Math.PI * .75, Math.PI * 1.35); ctx.stroke();
      ctx.restore();

      ctx.drawImage(layer(st, 'vign', w, h, dpr, (c) => vign(c, w, h, .7)), 0, 0, w, h);
      // the count, burned into the corner of the frame
      type(ctx, `TAKE ${String(take).padStart(2, '0')}`, w / 2, h * .87, Math.max(13, m * .024), `rgba(200,210,90,${(.9 * (1 - seg(k, .84, .92))).toFixed(3)})`, { align: 'center' });
      const dark = seg(k, .88, .98);
      if (dark > 0) { ctx.fillStyle = `rgba(8,10,9,${dark.toFixed(3)})`; ctx.fillRect(0, 0, w, h); }
    },
  };
}
