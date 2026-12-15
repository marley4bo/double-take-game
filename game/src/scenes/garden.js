// garden.js — Level 3: Night Garden. Seven differences under the moon.
import { seeded } from '../art.js';

export const garden = {
  id: 'garden',
  name: 'Night Garden',
  tagline: 'Fireflies, one owl, and a moon with a bite missing.',
  seconds: 110,
  differences: [
    { id: 'moon-bite', x: 668, y: 104, r: 52, label: 'A bite is missing from the moon' },
    { id: 'big-star', x: 330, y: 88, r: 36, label: 'A new star switched on' },
    { id: 'owl', x: 152, y: 296, r: 46, label: 'The owl flew off' },
    { id: 'fireflies', x: 522, y: 292, r: 42, label: 'More fireflies came out to play' },
    { id: 'picket', x: 402, y: 428, r: 40, label: 'A fence picket is missing' },
    { id: 'flowers', x: 208, y: 528, r: 44, label: 'The pink flowers turned white' },
    { id: 'mushroom', x: 626, y: 522, r: 42, label: 'A second toadstool popped up' },
  ],
  draw(a, alt) {
    const rnd = seeded(23);
    a.sky('#14213d', '#2b3a67');
    for (let i = 0; i < 90; i++) {
      const x = rnd() * 800;
      const y = rnd() * 330;
      a.circle(x, y, rnd() * 1.9 + 0.7, `rgba(255,255,255,${0.35 + rnd() * 0.6})`);
    }
    a.star(120, 70, 9, '#ffe66d');
    a.star(470, 60, 7, '#ffffff');
    a.star(560, 150, 8, '#ffe66d');
    if (alt.has('big-star')) a.star(330, 88, 17, '#ffd93b');
    a.moon(668, 104, 46);
    if (alt.has('moon-bite')) a.circle(636, 84, 38, '#1a2a4d');
    a.cloud(240, 130, 0.9, 'rgba(70,90,140,0.55)');
    a.cloud(520, 96, 0.7, 'rgba(70,90,140,0.5)');

    // hills + ground
    a.ellipse(120, 470, 340, 110, '#1d3b2a');
    a.ellipse(700, 478, 360, 104, '#22452f');
    a.band(470, 130, '#26532f');
    a.ellipse(400, 486, 460, 42, '#2c5f37');

    // big tree with the owl
    a.poly([[128, 486], [146, 486], [142, 330], [132, 330]], '#4a3220');
    a.line(138, 360, 84, 300, '#4a3220', 13);
    a.line(140, 344, 206, 288, '#4a3220', 12);
    a.line(138, 330, 138, 262, '#4a3220', 11);
    a.circle(96, 262, 62, '#1e5631');
    a.circle(186, 248, 66, '#256b3d');
    a.circle(140, 196, 70, '#2c7a47');
    a.circle(84, 300, 44, '#256b3d');
    a.circle(204, 300, 46, '#1e5631');
    for (let i = 0; i < 16; i++) {
      a.circle(60 + rnd() * 180, 150 + rnd() * 170, 5, '#d90429');
    }
    if (!alt.has('owl')) {
      a.ellipse(152, 300, 24, 30, '#8a5a33');
      a.ellipse(152, 310, 15, 19, '#e9cfa8');
      a.circle(142, 288, 10, '#ffffff');
      a.circle(162, 288, 10, '#ffffff');
      a.circle(142, 288, 5, '#22333b');
      a.circle(162, 288, 5, '#22333b');
      a.tri(147, 297, 157, 297, 152, 304, '#f2b134');
      a.tri(132, 272, 138, 256, 146, 270, '#8a5a33');
      a.tri(172, 272, 166, 256, 158, 270, '#8a5a33');
      a.line(140, 330, 140, 338, '#f2b134', 4);
      a.line(164, 330, 164, 338, '#f2b134', 4);
    }

    // fence across the middle
    a.rect(268, 414, 532, 10, '#6b4a2f');
    a.rect(268, 448, 532, 10, '#6b4a2f');
    for (let x = 280; x < 792; x += 44) {
      if (alt.has('picket') && x === 392) continue;
      a.poly([[x, 470], [x + 26, 470], [x + 26, 402], [x + 13, 388], [x, 402]], '#7d5836');
      a.circle(x + 13, 420, 3, '#4a3220');
    }

    // fireflies
    const fly = (x, y) => {
      a.circle(x, y, 11, 'rgba(255,230,109,0.22)');
      a.circle(x, y, 4, '#ffe66d');
    };
    fly(330, 330); fly(380, 286); fly(452, 348); fly(612, 330); fly(688, 282);
    if (alt.has('fireflies')) { fly(500, 272); fly(540, 306); fly(516, 330); fly(552, 262); }

    // stone path
    for (const [x, y, rx] of [[392, 592, 52], [404, 556, 42], [398, 526, 34], [408, 502, 27]]) {
      a.ellipse(x, y, rx, rx * 0.34, '#9aa5b1');
      a.ellipse(x - rx * 0.25, y - 3, rx * 0.4, rx * 0.14, '#c3ccd6');
    }

    // flower beds
    const bed = (cx, petal) => {
      a.ellipse(cx, 566, 96, 22, '#1d3b2a');
      a.flower(cx - 58, 566, 1.05, petal);
      a.flower(cx - 20, 574, 1.25, petal);
      a.flower(cx + 18, 564, 1.0, petal);
      a.flower(cx + 56, 572, 1.15, petal);
    };
    bed(208, alt.has('flowers') ? '#ffffff' : '#ef6f9c');
    bed(596, '#9d4edd');
    a.flower(96, 540, 0.95, '#ffd93b');
    a.flower(716, 548, 1.0, '#f2845c');
    a.flower(752, 572, 0.85, '#ef6f9c');

    // toadstools
    const shroom = (x, y, s) => {
      a.rrect(x - 9 * s, y - 26 * s, 18 * s, 28 * s, 7 * s, '#f3e2c7');
      a.ellipse(x, y - 28 * s, 34 * s, 20 * s, '#d90429');
      a.circle(x - 14 * s, y - 36 * s, 6 * s, '#ffffff');
      a.circle(x + 8 * s, y - 42 * s, 7 * s, '#ffffff');
      a.circle(x + 20 * s, y - 30 * s, 5 * s, '#ffffff');
    };
    shroom(626, 552, 1);
    if (alt.has('mushroom')) shroom(676, 562, 0.72);

    // lantern on a post + snail
    a.line(308, 486, 308, 404, '#4a3220', 7);
    a.rrect(288, 362, 40, 44, 8, '#22333b');
    a.rrect(294, 368, 28, 32, 6, '#ffe66d');
    a.circle(308, 384, 26, 'rgba(255,230,109,0.20)');
    a.ellipse(500, 574, 30, 13, '#a7c957');
    a.circle(492, 562, 19, '#e9c46a');
    a.arc(492, 562, 11, 0, Math.PI * 1.7, '#c47f17', 4);
    a.line(526, 566, 534, 548, '#a7c957', 5);
    a.circle(535, 546, 5, '#22333b');
    // grass tufts
    for (let i = 0; i < 34; i++) {
      const x = 14 + rnd() * 772;
      const y = 492 + rnd() * 100;
      a.line(x, y, x - 5, y - 15, '#3f9142', 3.5);
      a.line(x + 6, y, x + 11, y - 13, '#357a38', 3.5);
    }
  },
};
