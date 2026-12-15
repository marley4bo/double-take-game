// cabin.js — Level 4: The Mountain Cabin. Seven differences in the snow.
import { seeded } from '../art.js';

export const cabin = {
  id: 'cabin',
  name: 'The Mountain Cabin',
  tagline: 'Woodsmoke, a snowman, and something in the pines.',
  seconds: 105,
  differences: [
    { id: 'smoke', x: 524, y: 138, r: 44, label: 'The chimney stopped smoking' },
    { id: 'tree-star', x: 96, y: 228, r: 38, label: 'A star appeared on the pine tree' },
    { id: 'window', x: 432, y: 362, r: 38, label: 'One window went dark' },
    { id: 'scarf', x: 172, y: 466, r: 42, label: "The snowman's scarf turned purple" },
    { id: 'skis', x: 604, y: 466, r: 40, label: 'One ski is missing' },
    { id: 'gift', x: 330, y: 522, r: 40, label: 'A gift was left by the door' },
    { id: 'deer', x: 690, y: 462, r: 50, label: 'A deer wandered in' },
  ],
  draw(a, alt) {
    const rnd = seeded(37);
    a.sky('#b8d8ea', '#eef7fb');
    a.moon(716, 78, 34, '#fdf6d8');
    a.cloud(180, 84, 0.9, 'rgba(255,255,255,0.85)');
    a.cloud(470, 60, 0.7, 'rgba(255,255,255,0.8)');

    // mountains
    a.poly([[-20, 430], [170, 190], [360, 430]], '#7d9dbd');
    a.poly([[110, 268], [170, 190], [232, 268], [196, 248], [170, 272], [144, 248]], '#ffffff');
    a.poly([[470, 430], [660, 210], [820, 430]], '#8fb0cc');
    a.poly([[604, 278], [660, 210], [716, 278], [684, 258], [660, 282], [636, 258]], '#ffffff');

    // snowfield
    a.band(430, 170, '#f4f9fc');
    a.ellipse(200, 452, 300, 34, '#ffffff');
    a.ellipse(640, 460, 300, 32, '#ffffff');
    for (let i = 0; i < 26; i++) {
      a.ellipse(20 + rnd() * 760, 452 + rnd() * 138, 16 + rnd() * 22, 5, 'rgba(160,190,215,0.35)');
    }

    // pines
    a.pine(96, 452, 1.55, '#1e5631');
    a.pine(238, 446, 1.05, '#256b3d');
    a.pine(726, 448, 1.25, '#1e5631');
    a.pine(640, 442, 0.85, '#2c7a47');
    a.ellipse(96, 300, 44, 12, 'rgba(255,255,255,0.85)');
    a.ellipse(96, 356, 56, 13, 'rgba(255,255,255,0.8)');
    if (alt.has('tree-star')) a.star(96, 228, 19, '#ffd93b');

    // cabin
    a.shadow(452, 536, 190, 16);
    a.rect(330, 330, 248, 196, '#8a5a33');
    for (let y = 348; y < 526; y += 26) a.line(330, y, 578, y, 'rgba(80,48,24,0.55)', 4);
    a.rect(330, 330, 14, 196, '#6b4226');
    a.rect(564, 330, 14, 196, '#6b4226');
    a.poly([[306, 338], [454, 238], [602, 338]], '#5b3a1e');
    a.poly([[306, 338], [454, 238], [602, 338], [578, 338], [454, 256], [330, 338]], '#ffffff');
    for (const x of [340, 386, 520, 562]) {
      a.tri(x, 340, x + 12, 340, x + 6, 368, '#cfe9f5');
    }
    // chimney + smoke
    a.rect(506, 232, 36, 62, '#9b5b4a');
    a.rect(500, 224, 48, 14, '#7c4436');
    a.rect(500, 218, 48, 8, '#ffffff');
    if (!alt.has('smoke')) {
      a.circle(526, 196, 15, 'rgba(255,255,255,0.9)');
      a.circle(540, 168, 20, 'rgba(255,255,255,0.8)');
      a.circle(560, 136, 26, 'rgba(255,255,255,0.65)');
      a.circle(586, 106, 32, 'rgba(255,255,255,0.45)');
    }
    // door + wreath + lantern
    a.rrect(356, 416, 58, 110, 8, '#5b3a1e');
    a.circle(402, 474, 6, '#f2b134');
    a.ring(385, 448, 17, '#2c7a47', 9);
    a.circle(372, 436, 5, '#d90429');
    a.circle(398, 436, 5, '#d90429');
    a.circle(385, 464, 5, '#d90429');
    a.line(330, 400, 330, 424, '#22333b', 4);
    a.rrect(318, 424, 24, 30, 5, '#22333b');
    a.rrect(322, 428, 16, 22, 4, '#ffe66d');
    // windows
    const win = (x, lit) => {
      a.rrect(x, 336, 52, 52, 6, '#5b3a1e');
      a.rect(x + 6, 342, 40, 40, lit ? '#ffd93b' : '#33566b');
      a.line(x + 26, 342, x + 26, 382, '#5b3a1e', 5);
      a.line(x + 6, 362, x + 46, 362, '#5b3a1e', 5);
      a.rect(x - 3, 388, 58, 8, '#ffffff');
    };
    win(406, !alt.has('window'));
    win(500, true);
    // wood pile
    for (let row = 0; row < 3; row++) {
      for (let i = 0; i < 4 - (row === 2 ? 1 : 0); i++) {
        const x = 540 + i * 26 + row * 8;
        const y = 512 - row * 24;
        a.circle(x, y, 13, '#c98d5e');
        a.ring(x, y, 8, '#a47148', 3);
        a.circle(x, y, 3, '#8a5a33');
      }
    }
    // skis leaning on the wall
    a.line(596, 528, 618, 408, '#d90429', 8);
    a.arc(618, 408, 10, Math.PI, Math.PI * 1.7, '#d90429', 8);
    if (!alt.has('skis')) {
      a.line(614, 528, 636, 408, '#2f6fd0', 8);
      a.arc(636, 408, 10, Math.PI, Math.PI * 1.7, '#2f6fd0', 8);
    }
    // gift by the door
    if (alt.has('gift')) {
      a.rrect(306, 500, 48, 42, 5, '#7b2d8b');
      a.rect(324, 500, 12, 42, '#ffd93b');
      a.rect(306, 516, 48, 10, '#ffd93b');
      a.ellipse(320, 494, 11, 7, '#ffd93b', -0.6);
      a.ellipse(342, 494, 11, 7, '#ffd93b', 0.6);
    }

    // snowman
    a.shadow(172, 556, 62, 10);
    a.circle(172, 516, 42, '#ffffff');
    a.circle(172, 452, 31, '#ffffff');
    a.circle(172, 404, 23, '#ffffff');
    a.circle(164, 398, 3.5, '#22333b');
    a.circle(180, 398, 3.5, '#22333b');
    a.tri(172, 404, 172, 412, 204, 408, '#f2845c');
    a.arc(172, 410, 12, 0.35, Math.PI - 0.9, '#22333b', 3);
    a.circle(172, 444, 4.5, '#22333b');
    a.circle(172, 462, 4.5, '#22333b');
    a.circle(172, 506, 5, '#22333b');
    a.circle(172, 528, 5, '#22333b');
    a.line(146, 452, 104, 416, '#6b4226', 6);
    a.line(112, 424, 96, 410, '#6b4226', 4);
    a.line(198, 452, 240, 424, '#6b4226', 6);
    a.line(232, 430, 250, 414, '#6b4226', 4);
    const scarf = alt.has('scarf') ? '#7b2d8b' : '#d90429';
    a.rrect(146, 420, 52, 15, 7, scarf);
    a.rrect(184, 432, 15, 42, 6, scarf);
    a.line(186, 474, 186, 486, scarf, 4);
    a.line(194, 474, 194, 486, scarf, 4);
    a.rrect(150, 372, 44, 10, 5, '#22333b');
    a.rrect(158, 338, 28, 36, 5, '#22333b');
    a.rect(158, 362, 28, 9, '#d90429');

    // deer
    if (alt.has('deer')) {
      a.shadow(690, 528, 58, 9);
      a.ellipse(690, 468, 46, 27, '#b07a45');
      a.poly([[722, 452], [744, 410], [758, 418], [738, 462]], '#b07a45');
      a.ellipse(756, 412, 19, 13, '#c08a52', 0.5);
      a.circle(772, 420, 6, '#22333b');
      a.circle(752, 406, 4, '#22333b');
      a.ellipse(736, 398, 12, 6, '#c08a52', -0.7);
      a.line(744, 398, 736, 368, '#8a5a33', 5);
      a.line(740, 382, 724, 368, '#8a5a33', 4);
      a.line(742, 376, 752, 356, '#8a5a33', 4);
      for (const dx of [-32, -18, 22, 36]) a.line(690 + dx, 488, 690 + dx, 528, '#9a6838', 8);
      a.ellipse(646, 452, 12, 8, '#ffffff', -0.6);
      a.circle(678, 460, 6, 'rgba(255,255,255,0.75)');
      a.circle(702, 476, 5, 'rgba(255,255,255,0.75)');
    }

    // falling snow
    for (let i = 0; i < 70; i++) {
      a.circle(rnd() * 800, rnd() * 600, 1.6 + rnd() * 2.4, 'rgba(255,255,255,0.85)');
    }
    // footprints to the door
    for (let i = 0; i < 5; i++) {
      a.ellipse(300 - i * 26, 566 - i * 9, 9, 5, 'rgba(150,180,205,0.55)', 0.4);
      a.ellipse(316 - i * 26, 578 - i * 9, 9, 5, 'rgba(150,180,205,0.55)', 0.4);
    }
  },
};
