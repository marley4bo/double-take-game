// aquarium.js — Level 6: The Sunken Aquarium. Nine differences, the deep end.
import { seeded } from '../art.js';

export const aquarium = {
  id: 'aquarium',
  name: 'The Sunken Aquarium',
  tagline: 'Nine secrets in the blue. Mind the turtle.',
  seconds: 95,
  differences: [
    { id: 'jellyfish', x: 522, y: 122, r: 46, label: 'The jellyfish turned blue' },
    { id: 'school', x: 202, y: 148, r: 46, label: 'One more fish joined the school' },
    { id: 'turtle', x: 606, y: 182, r: 54, label: 'The turtle swam away' },
    { id: 'seahorse', x: 422, y: 302, r: 42, label: 'A seahorse drifted in' },
    { id: 'pearl', x: 96, y: 472, r: 40, label: 'The clam opened to show a pearl' },
    { id: 'coral', x: 302, y: 498, r: 46, label: 'A coral branch broke off' },
    { id: 'starfish', x: 158, y: 534, r: 42, label: 'The starfish turned purple' },
    { id: 'crab', x: 434, y: 546, r: 42, label: 'A crab moved in' },
    { id: 'chest', x: 644, y: 508, r: 50, label: 'The treasure chest sprang open' },
  ],
  draw(a, alt) {
    const rnd = seeded(71);
    a.sky('#0b4f6c', '#1288a8');
    // god rays
    for (const [x, w] of [[120, 70], [300, 46], [500, 84], [680, 52]]) {
      a.poly([[x, 0], [x + w, 0], [x + w + 90, 600], [x + 40, 600]], 'rgba(190,242,255,0.10)');
    }
    // bubbles
    for (let i = 0; i < 46; i++) {
      const x = rnd() * 800;
      const y = rnd() * 520;
      a.ring(x, y, 2.5 + rnd() * 6, 'rgba(220,248,255,0.55)', 2);
    }
    // distant reef silhouettes
    a.ellipse(90, 520, 190, 90, 'rgba(6,60,86,0.55)');
    a.ellipse(730, 530, 210, 96, 'rgba(6,60,86,0.5)');

    const fish = (x, y, s, body, fin, flip = 1) => {
      a.ellipse(x, y, 34 * s, 19 * s, body);
      a.tri(x - 30 * s * flip, y, x - 56 * s * flip, y - 20 * s, x - 56 * s * flip, y + 20 * s, fin);
      a.tri(x - 4 * s, y - 16 * s, x + 14 * s, y - 16 * s, x + 4 * s, y - 34 * s, fin);
      a.circle(x + 18 * s * flip, y - 4 * s, 4.5 * s, '#083344');
      a.arc(x + 8 * s * flip, y + 2 * s, 10 * s, -0.9, 0.9, 'rgba(8,51,68,0.45)', 3 * s);
    };
    // school of small fish
    fish(150, 128, 0.62, '#ffd93b', '#f2b134');
    fish(214, 162, 0.55, '#ffd93b', '#f2b134');
    fish(160, 196, 0.5, '#ffe66d', '#f2b134');
    fish(248, 118, 0.48, '#ffd93b', '#f2b134');
    if (alt.has('school')) fish(202, 148, 0.58, '#fb8500', '#e4572e');
    // clownfish pair + angelfish
    fish(330, 250, 0.95, '#fb8500', '#e4572e');
    a.arc(338, 250, 17, -1.2, 1.2, '#ffffff', 10);
    a.arc(312, 250, 15, -1.2, 1.2, '#ffffff', 8);
    fish(268, 318, 0.7, '#fb8500', '#e4572e', -1);
    a.ellipse(120, 330, 30, 40, '#cdb4f0');
    a.tri(94, 330, 62, 296, 62, 364, '#9d4edd');
    a.line(126, 296, 126, 364, '#7b2d8b', 9);
    a.line(104, 302, 104, 358, '#7b2d8b', 7);
    a.circle(136, 318, 5, '#2b1055');
    fish(700, 330, 0.85, '#2ec4b6', '#1288a8', -1);
    fish(640, 392, 0.6, '#ef6f9c', '#d6336c', -1);

    // jellyfish
    const jelly = alt.has('jellyfish') ? '#4cc9f0' : '#f49ac1';
    const jelly2 = alt.has('jellyfish') ? '#90e0ef' : '#fbc2d6';
    a.ellipse(522, 112, 42, 34, jelly);
    a.ellipse(522, 100, 30, 22, jelly2);
    for (let i = -3; i <= 3; i++) {
      a.arc(522 + i * 12, 150 + Math.abs(i) * 4, 16, Math.PI * 0.15, Math.PI * 0.85, jelly, 5);
      a.line(522 + i * 12, 146, 522 + i * 13, 196 - Math.abs(i) * 6, jelly2, 4);
    }
    a.circle(508, 110, 4, '#5b2a4a');
    a.circle(536, 110, 4, '#5b2a4a');
    a.arc(522, 118, 10, 0.3, Math.PI - 0.3, '#5b2a4a', 3.5);

    // turtle
    if (!alt.has('turtle')) {
      a.ellipse(606, 186, 58, 40, '#2e7d4f');
      a.ellipse(606, 182, 46, 31, '#43aa5b');
      a.poly([[606, 152], [632, 168], [624, 198], [588, 198], [580, 168]], '#2e7d4f');
      a.circle(672, 176, 17, '#7fb069');
      a.circle(678, 170, 4, '#123524');
      a.arc(680, 182, 7, 0.2, Math.PI * 0.8, '#123524', 3);
      a.ellipse(560, 222, 22, 11, '#7fb069', 0.7);
      a.ellipse(646, 224, 22, 11, '#7fb069', -0.7);
      a.ellipse(556, 150, 20, 10, '#7fb069', -0.6);
    }

    // seahorse
    if (alt.has('seahorse')) {
      a.arc(422, 316, 26, Math.PI * 0.6, Math.PI * 2.15, '#f2b134', 15);
      a.circle(446, 282, 15, '#f2b134');
      a.poly([[456, 276], [482, 286], [456, 294]], '#f2b134');
      a.circle(448, 278, 4, '#5b4200');
      a.tri(434, 264, 446, 246, 452, 266, '#fb8500');
      a.tri(404, 300, 380, 288, 388, 316, '#fb8500');
      a.arc(414, 344, 13, Math.PI * 0.2, Math.PI * 1.7, '#f2b134', 10);
      for (const y of [296, 312, 328]) a.line(402, y, 442, y + 4, 'rgba(160,100,10,0.55)', 4);
    }

    // sand
    a.band(512, 88, '#e8d29a');
    a.ellipse(240, 524, 320, 30, '#f2e2b2');
    a.ellipse(640, 530, 300, 28, '#f2e2b2');
    for (let i = 0; i < 36; i++) {
      a.circle(14 + rnd() * 772, 528 + rnd() * 64, 2.4, 'rgba(170,140,80,0.55)');
    }

    // seaweed + coral reef
    const weed = (x, h, sway) => {
      a.arc(x, 540 - h / 2, h / 2, Math.PI * 0.55, Math.PI * 1.45, '#1e7a4f', 11);
      a.arc(x + sway, 540 - h / 3, h / 3, Math.PI * 0.6, Math.PI * 1.5, '#2e9e5b', 9);
    };
    weed(52, 190, 16); weed(748, 220, -14); weed(706, 150, 10); weed(238, 130, 12);
    const coral = (x, y, s, body) => {
      a.line(x, y, x, y - 62 * s, body, 15 * s);
      a.line(x, y - 34 * s, x - 34 * s, y - 74 * s, body, 12 * s);
      a.line(x, y - 44 * s, x + 36 * s, y - 84 * s, body, 12 * s);
      a.line(x - 34 * s, y - 74 * s, x - 48 * s, y - 104 * s, body, 9 * s);
      a.line(x + 36 * s, y - 84 * s, x + 52 * s, y - 112 * s, body, 9 * s);
      for (const [dx, dy] of [[0, -66], [-50, -108], [54, -116], [-36, -78], [38, -88]]) {
        a.circle(x + dx * s, y + dy * s, 8 * s, '#ffd6e7');
      }
    };
    coral(302, 556, 1, '#ef6f9c');
    if (!alt.has('coral')) coral(356, 560, 0.78, '#f49ac1');
    coral(520, 562, 0.85, '#fb8500');
    a.ellipse(452, 548, 40, 22, '#7d8597');
    a.ellipse(240, 556, 34, 18, '#8d99ae');

    // clam with pearl
    a.ellipse(96, 500, 44, 20, '#cdb4f0');
    if (alt.has('pearl')) {
      a.ellipse(96, 462, 44, 20, '#e0c8f7', -0.25);
      a.circle(96, 478, 15, '#ffffff');
      a.circle(90, 472, 5, '#ffe9f4');
    } else {
      a.ellipse(96, 486, 44, 20, '#e0c8f7');
    }
    for (let i = -3; i <= 3; i++) a.line(96 + i * 12, 486, 96 + i * 13, 508, 'rgba(123,45,139,0.5)', 3.5);

    // starfish + shells
    a.star(158, 540, 26, alt.has('starfish') ? '#9d4edd' : '#fb8500');
    a.circle(158, 540, 6, 'rgba(255,255,255,0.7)');
    a.ellipse(560, 566, 17, 11, '#fff1f2');
    a.arc(560, 566, 10, Math.PI, Math.PI * 2, '#ef6f9c', 3.5);
    a.ellipse(330, 578, 14, 9, '#ffe3ec');

    // crab
    if (alt.has('crab')) {
      a.ellipse(434, 548, 27, 18, '#e4572e');
      a.circle(422, 530, 5.5, '#ffffff');
      a.circle(446, 530, 5.5, '#ffffff');
      a.circle(422, 530, 2.8, '#22333b');
      a.circle(446, 530, 2.8, '#22333b');
      a.circle(398, 538, 13, '#e4572e');
      a.circle(470, 538, 13, '#e4572e');
      for (const dx of [-22, -11, 11, 22]) a.line(434 + dx, 560, 434 + dx * 1.7, 576, '#c2431f', 5);
    }

    // treasure chest
    a.shadow(644, 562, 76, 11);
    a.rrect(584, 500, 120, 58, 8, '#7c4a21');
    a.rect(584, 524, 120, 9, '#5b3a1e');
    a.rect(634, 500, 20, 58, '#f2b134');
    if (alt.has('chest')) {
      a.poly([[584, 502], [704, 502], [688, 452], [600, 452]], '#96622e');
      a.ellipse(644, 502, 52, 17, '#ffd93b');
      a.circle(618, 492, 11, '#ffe66d');
      a.circle(646, 486, 12, '#ffd93b');
      a.circle(672, 493, 10, '#ffe66d');
      a.star(630, 478, 9, '#fff3b0');
      a.star(664, 470, 7, '#fff3b0');
      a.circle(644, 524, 11, '#ffd93b');
      a.circle(644, 524, 5, '#8a5a00');
    } else {
      a.ellipse(644, 500, 60, 26, '#96622e');
      a.rect(634, 476, 20, 26, '#f2b134');
      a.circle(644, 516, 11, '#ffd93b');
      a.circle(644, 516, 5, '#8a5a00');
    }
    a.circle(596, 566, 9, '#ffd93b');
    a.circle(618, 574, 8, '#ffe66d');
    a.circle(690, 570, 9, '#ffd93b');
  },
};
