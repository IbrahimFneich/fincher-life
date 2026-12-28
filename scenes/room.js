'use strict'; // so that a function declared in this file's block stays in the block
// Panic Room (2002). One shot, no cuts: a townhouse cut open from the side like a doll's house, and a camera that
// goes anywhere in it, as the film's own camera does.
// The world is in metres, x across (0…12 is the house), y down (0 is the roof, 12 the street). Four floors of
// three metres: 0–3 the top floor, 3–6 the bedrooms and the steel room (x 8.8…11.8), 6–9 the parlour,
// 9–12 the hall and kitchen. Next door, to the right, a neighbour's window faces the steel room's air vent.
// Scroll drives everything: where the camera is, where the five people are, the door, the gas, the torch.
//   0 – .14   the street front, at night, in the rain; then the front wall comes away
//   .14 – .34 down through the floors: a woman asleep, a girl asleep, and at the street door three men coming in
//   .34 – .5  she wakes, gets the girl, and they run for the steel room; its door comes down as the men get there
//   .5 – .68  inside: a wall of small screens. Outside: a gas bottle and a hose to the air duct. She lights the gas.
//   .68 – .88 a torch at the vent, flashing at the neighbour's window; a curtain closes
//   .88 – 1   back out to the whole house; blue and red light in the street; morning
{
  let K;
  const CAM = [[0, 6, 6.2, .92], [.14, 6, 6.2, .92], [.21, 3.2, 4.6, 2.3], [.27, 6, 7.4, 1.7], [.33, 2.6, 10.5, 2.4], [.4, 5.4, 5, 1.9], [.5, 9.6, 4.6, 2.5], [.68, 9.6, 4.6, 2.5], [.75, 12.6, 4.6, 2.1], [.87, 12.6, 4.6, 2.1], [.94, 7, 6.2, .86], [1, 7, 6.2, .86]];
  const key1 = (K0, p) => keyv(K0, p, true)[0];
  // where people are, by scroll: [p, x, y]. y is the floor they stand on.
  const MOTHER = [[0, 2.2, 6], [.34, 2.2, 6], [.38, 6.2, 6], [.455, 9.6, 6], [.68, 10, 6], [.72, 11.3, 6], [1, 11.3, 6]];
  const GIRL = [[0, 6.6, 6], [.385, 6.6, 6], [.45, 10.4, 6], [1, 10.4, 6]];
  const MEN = [[[0, -1.6, 12], [.27, -1.6, 12], [.33, 2.4, 12], [.37, 5.2, 12], [.41, 5.6, 9], [.455, 6, 6], [.475, 8.3, 6], [.6, 8.3, 6], [.66, 7.2, 6], [1, 6.6, 6]], [[0, -2.4, 12], [.28, -2.4, 12], [.34, 1.6, 12], [.385, 5, 12], [.425, 5.6, 9], [.47, 6, 6], [.49, 7.6, 6], [.54, 7.4, 6], [.64, 7.5, 6], [.66, 6.4, 6], [1, 5.2, 6]], [[0, -3.2, 12], [.29, -3.2, 12], [.35, .9, 12], [.4, 4.6, 12], [.44, 5.4, 9], [.49, 5.6, 6], [.52, 6.6, 6], [1, 4, 6]]];
  const at = (P, p) => { const [x, y] = keyv(P, p); return [x, y]; };

  function house(ctx, p, t, dawn) {
    // shell: side walls, floors, roof
    ctx.fillStyle = '#10181a'; ctx.fillRect(0, 0, 12, 12);
    for (let r = 0; r < 4; r++) { const g = ['#131c1e', '#10191b', '#141c1c', '#0f1719'][r]; ctx.fillStyle = g; ctx.fillRect(.2, r * 3 + .15, 11.6, 2.85); }
    // stairs, a zigzag in the middle of every floor
    ctx.strokeStyle = '#273336'; ctx.lineWidth = .08;
    for (let r = 1; r < 4; r++) { ctx.beginPath(); for (let i = 0; i <= 10; i++) { const x = 4.6 + i * .16, y = r * 3 + 3 - i * .3; ctx.lineTo(x, y); ctx.lineTo(x + .16, y); } ctx.stroke(); ctx.beginPath(); ctx.moveTo(4.6, r * 3 + 2); ctx.lineTo(6.2, r * 3 - 1); ctx.stroke(); }
    // top floor: a study with a desk and shelves; boxes not yet unpacked
    ctx.fillStyle = '#1e2a2c'; for (let i = 0; i < 6; i++) ctx.fillRect(7.6 + (i % 3) * .9, 3 - .55 - Math.floor(i / 3) * .55, .8, .5);
    ctx.fillRect(1.2, 2.2, 1.8, .1); ctx.fillRect(1.3, 2.2, .1, .8); ctx.fillRect(2.8, 2.2, .1, .8);
    // bedroom floor: her bed on the left, the girl's in the middle room, the steel room on the right
    ctx.fillStyle = '#26363a'; ctx.fillRect(1.2, 5.5, 2.4, .35); ctx.fillRect(1.1, 5, .15, .9); ctx.fillStyle = '#b9c6c4'; ctx.fillRect(1.3, 5.38, .6, .14);
    ctx.fillStyle = '#26363a'; ctx.fillRect(6.4, 5.55, 1.9, .3); ctx.fillRect(8.25, 5.1, .12, .8); ctx.fillStyle = '#b9c6c4'; ctx.fillRect(7.6, 5.43, .5, .13);
    ctx.fillStyle = '#0c1213'; ctx.fillRect(4.3, 3.15, .12, 2.85);
    // parlour: a sofa, a fireplace, a tall lamp
    ctx.fillStyle = '#1d2a2c'; ctx.fillRect(1.4, 8.4, 2.6, .5); ctx.fillRect(1.3, 8, .3, .9); ctx.fillRect(3.8, 8, .3, .9); ctx.fillRect(9.4, 7.4, 1.6, 1.6); ctx.fillStyle = '#080c0d'; ctx.fillRect(9.7, 8, 1, 1);
    // street floor: hall on the left with the front door, kitchen on the right: a counter, a pot on it
    ctx.fillStyle = '#1d2a2c'; ctx.fillRect(7.8, 11, 3.6, .9); ctx.fillStyle = '#31454a'; ctx.fillRect(7.7, 10.9, 3.8, .12); ctx.fillStyle = '#8fa3a0'; ctx.fillRect(9.2, 10.6, .4, .3); ctx.fillRect(9.6, 10.68, .16, .05);
    ctx.fillStyle = '#0c1213'; ctx.fillRect(6.9, 9.15, .12, 2.85);
    // slabs and outer walls over everything
    ctx.fillStyle = '#05090a'; for (let r = 0; r <= 4; r++) ctx.fillRect(0, r * 3 - .08, 12, .22);
    ctx.fillRect(0, 0, .22, 12); ctx.fillRect(11.8, 0, .22, 12);
    ctx.fillStyle = dawn > .5 ? '#3a4a52' : '#0b1416'; ctx.fillRect(0, 9.6, .22, 2.4);
    // the steel room: thick walls, a wall of screens, a shelf of supplies, the grille of the air vent
    const open = 1 - seg(p, .45, .472);
    ctx.fillStyle = '#34474b'; ctx.fillRect(8.7, 3.1, .22, 2.9 * (1 - open * .8)); ctx.fillRect(8.7, 3.1, 3.2, .2); ctx.fillRect(8.7, 5.86, 3.2, .16);
    ctx.fillStyle = '#0c1517'; ctx.fillRect(8.92, 3.3, 2.88, 2.56);
    glow(ctx, 10.2, 4.2, 1.6, [120, 210, 180], .22 + .04 * Math.sin(t * 7));
    for (let i = 0; i < 8; i++) { const x = 9.2 + (i % 4) * .52, y = 3.5 + Math.floor(i / 4) * .42; ctx.fillStyle = `rgb(${50 + 30 * noise1(t * 3 + i) | 0},${110 + 40 * noise1(t * 2 + i * 3) | 0},${100})`; ctx.fillRect(x, y, .44, .34); ctx.fillStyle = '#0c1517'; if (p > .47 && i % 3 === 0) { ctx.fillRect(x + .12 + .1 * Math.sin(t + i), y + .12, .05, .2); ctx.fillRect(x + .26, y + .14, .05, .18); } }
    ctx.fillStyle = '#26363a'; ctx.fillRect(9.1, 4.7, 1.2, .06); ctx.fillStyle = '#8fa3a0'; for (let i = 0; i < 5; i++) ctx.fillRect(9.15 + i * .22, 4.46, .16, .24);
    ctx.fillStyle = '#05090a'; ctx.fillRect(11.74, 3.6, .3, .5); ctx.fillStyle = '#6fc0a8'; for (let i = 0; i < 4; i++) ctx.fillRect(11.76, 3.64 + i * .11, .26, .04);
  }

  SCENES.room = {
    len: 1150,
    rest: .58,
    init(el, st) {
      K = st.k = kit(el, {
        label: 'A townhouse cut open from the side at night: a woman and a girl asleep upstairs, three men coming in at the street door, a run to a steel-walled room whose door comes down, a gas hose at its air duct, a torch flashing from its vent at a neighbour, and police lights at dawn.',
        kicker: 'West 94th Street',
        readout: ['Camera'],
        beats: [
          [.01, .13, 'A townhouse in Manhattan. A mother and her daughter, on their first night in it.'],
          [.15, .33, 'The camera goes down through the floors by itself. At the street door, three men are coming in.'],
          [.35, .49, 'Upstairs there is a room with steel walls, a bank of screens, and a door that locks from the inside.'],
          [.51, .67, 'They cannot get in, and she cannot get out. What they came for is in the room with her.'],
          [.69, .87, 'A torch at the air vent, flashing at the window across the way.'],
          [.89, .98, 'It lasts until morning.'],
        ],
      });
    },
    frame(p, t, el, st) {
      const { w, h } = st.k.size(), ctx = st.k.ctx, m = Math.min(w, h);
      const q = c01(p), dawn = seg(q, .88, .97), [cx, cy, z] = keyv(CAM, q, true), u = Math.min(w / 17, h / 14.5) * z;
      // People are drawn in screen pixels, not in metres, so that human() keeps its own sense of how fine to draw.
      const T0 = ctx.getTransform();
      const person = (x, y, hh, o) => { ctx.save(); ctx.setTransform(T0); human(ctx, w / 2 + (x - cx) * u, h / 2 + (y - cy) * u, hh * u, o); ctx.restore(); };
      // the night outside, and the rain
      if (dawn > 0) sky(ctx, w, h, [[0, rgba(mixc([3, 7, 10], [70, 92, 110], dawn))], [1, rgba(mixc([14, 24, 28], [190, 160, 130], dawn))]]);
      else K.still('night', (c) => sky(c, w, h, [[0, '#03070a'], [1, '#0e181c']]));
      flecks(ctx, w, h, { n: 110, seed: 5, color: 'rgba(170,200,205,.22)', size: 1, fall: 1.5, drift: -.2, len: m * .04, t, alpha: 1 - dawn });
      ctx.save(); ctx.translate(w / 2, h / 2); ctx.scale(u, u); ctx.translate(-cx, -cy);
      // the neighbours on both sides, the pavement, a street lamp
      ctx.fillStyle = '#080e10'; ctx.fillRect(-14, .8, 12, 11.2); ctx.fillRect(14, 1.6, 14, 10.4); ctx.fillStyle = '#05090a'; ctx.fillRect(-30, 12, 70, 6);
      ctx.fillStyle = '#0c1416'; ctx.fillRect(12.02, 12 - 9, 1.98, 9);   // a wall across the gap, low enough to see over
      glow(ctx, -1.2, 8.2, 2.6, [226, 200, 130], .35); ctx.fillStyle = '#05090a'; ctx.fillRect(-1.26, 8.2, .12, 3.8);
      // the neighbour's window, level with the vent
      const lit = 1 - seg(q, .8, .83), nb = seg(q, .74, .78) * lit;
      ctx.fillStyle = rgba(mixc([20, 30, 34], [214, 190, 130], lit * .9)); ctx.fillRect(14.3, 3.5, 1.5, 1.9);
      if (nb > 0) person(15.05, 5.4, 1.5, { color: '#0a1012', dir: -1 });
      ctx.fillStyle = '#10181a'; const cur = seg(q, .8, .83); ctx.fillRect(14.3, 3.5, .75 * cur, 1.9); ctx.fillRect(15.8 - .75 * cur, 3.5, .75 * cur, 1.9);
      house(ctx, q, t, dawn);
      // the gas: a bottle on the landing, a hose up to the duct in the ceiling, and what comes back down it
      const hose = seg(q, .53, .57), gas = seg(q, .57, .625) * (1 - seg(q, .63, .64)), fire = seg(q, .628, .66);
      if (hose > 0) { ctx.fillStyle = '#8fa3a0'; ctx.fillRect(7.7, 5.2, .32, .8); ctx.strokeStyle = fire > 0 && fire < 1 ? '#ff9a2a' : '#4a5c5e'; ctx.lineWidth = .06; ctx.beginPath(); ctx.moveTo(7.86, 5.2); ctx.quadraticCurveTo(7.9, 3.5, mix(7.9, 9.4, hose), 3.42); ctx.stroke(); }
      if (gas > 0) glow(ctx, 9.8, 3.9, 1.5, [170, 220, 150], .4 * gas);
      if (fire > 0 && fire < 1) { glow(ctx, mix(9.4, 7.86, fire), mix(3.42, 5.1, fire * fire), 1.1, [255, 170, 60], .9); glow(ctx, 9.6, 3.6, 1.2 * (1 - fire), [255, 200, 110], .7 * (1 - fire)); }
      // the five of them
      const [mx, my] = at(MOTHER, q), [gx, gy] = at(GIRL, q), run = seg(q, .34, .46);
      if (q < .345) { ctx.fillStyle = '#9fb4b0'; ctx.fillRect(1.9, 5.3, 1.5, .22); ctx.beginPath(); ctx.arc(1.7, 5.34, .13, 0, TAU); ctx.fill(); } else person(mx, my, 1.7, { color: '#b9cbc7', walk: run > 0 && run < 1 ? q * 60 : null, coat: .3 });
      if (q < .39) { ctx.fillStyle = '#9fb4b0'; ctx.fillRect(6.6, 5.37, 1.1, .2); ctx.beginPath(); ctx.arc(7.85, 5.4, .11, 0, TAU); ctx.fill(); } else person(gx, gy, 1.35, { color: '#b9cbc7', walk: q < .455 ? q * 70 : null });
      MEN.forEach((P, i) => { const [x, y] = at(P, q), moving = Math.abs(keyv(P, q + .004)[0] - x) > .002; person(x, y, 1.8 - i * .06, { color: '#030607', walk: moving ? q * 50 + i * .3 : null, coat: i === 1 ? .5 : .1, dir: keyv(P, q + .004)[0] >= x ? 1 : -1 }); if (q > .29 && q < .47) cone(ctx, x + .3, y - 1.2, 2.6, .22, -.1 + Math.sin(t * 2 + i * 2) * .3, [220, 230, 220], .2); });
      // the torch at the vent: three short, three long, three short
      if (q > .7 && q < .88) { const on = [1, 0, 1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0][Math.floor(t * 4) % 25]; if (on) { cone(ctx, 11.9, 3.85, 3.4, .12, -.02, [240, 240, 200], .5); glow(ctx, 14.6, 4.1, .7, [240, 240, 200], .4 * lit); } }
      // the front wall, which comes away
      const wall = 1 - seg(q, .09, .14);
      if (wall > 0) { ctx.globalAlpha = wall; ctx.fillStyle = '#131b1d'; ctx.fillRect(0, 0, 12, 12); ctx.fillStyle = '#0a1012'; ctx.fillRect(-.2, -.3, 12.4, .4); for (let r = 0; r < 4; r++) for (let i = 0; i < 3; i++) { ctx.fillStyle = r === 1 && i === 0 ? '#c9b47a' : '#070c0e'; if (r === 3 && i === 0) { ctx.fillStyle = '#070c0e'; ctx.fillRect(1, 9.6, 1.5, 2.4); continue; } ctx.fillRect(1.2 + i * 3.6, r * 3 + .7, 1.6, 1.9); } ctx.fillStyle = '#0a1012'; for (let i = 0; i < 6; i++) ctx.fillRect(.4 + i * .36, 12 - i * .12 - .12, 2.6 - i * .36, .12); ctx.globalAlpha = 1; }
      // morning: blue and red on the street
      if (dawn > 0) { const fl = Math.floor(t * 3) % 2; glow(ctx, -2.2, 11, 5, fl ? [70, 110, 255] : [255, 60, 50], .5 * dawn); car(ctx, -2.6, 12, 3.6, { color: '#0a0f14', dir: 1 }); ctx.fillStyle = fl ? '#4a78ff' : '#ff4034'; ctx.fillRect(-2.9, 10.9, .5, .12); }
      ctx.restore();
      K.still('v6', (c) => vign(c, w, h, .6));
      st.k.read(0, q < .14 ? 'street' : q < .27 ? 'bedrooms' : q < .34 ? 'front door' : q < .5 ? 'stairs' : q < .68 ? 'steel room' : q < .88 ? 'air vent' : 'street');
      if (cross(st, 'door', p, .472)) Sound.thump(70, .6);
      st.k.beat(p);
    },
  };

  // A big empty house at night: air, a far-off street, and now and then a creak.
  Sound.beds.room = function () {
    return this.bed(1, (k) => {
      k.noise('lowpass', 200, .5, .12); k.noise('highpass', 3000, .3, .008); k.osc('sine', 61.7, .05);
      k.every(4300, () => { this.blip(k.out, 180 + Math.random() * 60, 170, .12, .05, 'triangle'); });
    });
  };
}
