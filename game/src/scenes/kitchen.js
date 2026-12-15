// kitchen.js — Level 2: The Cozy Kitchen. Six differences, one smug cat.

export const kitchen = {
  id: 'kitchen',
  name: 'The Cozy Kitchen',
  tagline: 'Tea is on. The cat knows something.',
  seconds: 115,
  differences: [
    { id: 'curtains', x: 148, y: 176, r: 54, label: 'The curtains turned plum' },
    { id: 'clock', x: 652, y: 118, r: 46, label: 'The clock jumped an hour' },
    { id: 'jar', x: 502, y: 206, r: 38, label: 'A jam jar vanished from the shelf' },
    { id: 'kettle', x: 298, y: 424, r: 44, label: 'The kettle turned green' },
    { id: 'orange', x: 436, y: 446, r: 40, label: 'An orange snuck into the fruit bowl' },
    { id: 'cat-bow', x: 566, y: 496, r: 48, label: 'The cat is wearing a bow' },
  ],
  draw(a, alt) {
    a.sky('#f3e2c7', '#ecd9b8');
    // floor + rug
    a.band(486, 114, '#c98d5e');
    for (let x = 0; x < 800; x += 100) a.line(x, 486, x - 30, 600, 'rgba(120,72,40,0.35)', 3);
    a.ellipse(430, 556, 230, 36, '#b23a48');
    a.ellipse(430, 556, 196, 28, '#d1603d');
    a.ellipse(430, 556, 150, 20, '#e9c46a');

    // window with a view
    a.rrect(64, 62, 190, 238, 10, '#ffffff');
    a.rect(78, 76, 162, 210, '#aee3f5');
    a.circle(196, 118, 24, '#ffd93b');
    a.cloud(128, 116, 0.55);
    a.ellipse(96, 286, 90, 34, '#7fb069');
    a.ellipse(226, 292, 80, 30, '#5d9c59');
    a.pine(112, 288, 0.55);
    a.pine(216, 292, 0.42);
    a.line(159, 76, 159, 286, '#ffffff', 8);
    a.line(78, 181, 240, 181, '#ffffff', 8);
    const curtain = alt.has('curtains') ? '#7b2d8b' : '#e4572e';
    const curtain2 = alt.has('curtains') ? '#9d4edd' : '#f2845c';
    a.poly([[58, 52], [118, 52], [104, 300], [66, 300]], curtain);
    a.poly([[260, 52], [200, 52], [214, 300], [252, 300]], curtain);
    a.poly([[84, 52], [104, 52], [96, 300], [80, 300]], curtain2);
    a.poly([[234, 52], [214, 52], [222, 300], [238, 300]], curtain2);
    a.line(48, 48, 270, 48, '#8a5a33', 7);
    a.circle(46, 48, 8, '#8a5a33');
    a.circle(272, 48, 8, '#8a5a33');
    // plant on the sill
    a.poly([[132, 300], [166, 300], [160, 330], [138, 330]], '#b5541e');
    a.ellipse(149, 288, 10, 20, '#2e7d4f', -0.4);
    a.ellipse(136, 294, 9, 16, '#43aa5b', -0.8);
    a.ellipse(162, 294, 9, 16, '#43aa5b', 0.8);

    // picture frame
    a.rrect(316, 84, 104, 84, 6, '#8a5a33');
    a.rect(326, 94, 84, 64, '#cdeffd');
    a.ellipse(368, 126, 26, 14, '#f2845c');
    a.tri(392, 126, 408, 112, 408, 140, '#e4572e');
    a.circle(356, 122, 4, '#22333b');
    a.arc(340, 146, 10, Math.PI * 1.1, Math.PI * 1.9, '#2a9dc4', 3.5);
    a.arc(378, 148, 10, Math.PI * 1.1, Math.PI * 1.9, '#2a9dc4', 3.5);

    // shelf with jars
    a.rect(452, 232, 196, 12, '#8a5a33');
    a.tri(470, 244, 470, 268, 494, 244, '#6b4226');
    a.tri(630, 244, 630, 268, 606, 244, '#6b4226');
    const jar = (x, body, lid) => {
      a.rrect(x, 188, 34, 44, 7, body);
      a.rect(x + 3, 178, 28, 12, lid);
      a.ellipse(x + 10, 204, 5, 12, 'rgba(255,255,255,0.45)');
    };
    jar(462, '#ef6f9c', '#b23a48');
    if (!alt.has('jar')) jar(506, '#f2b134', '#c47f17');
    jar(550, '#7fb069', '#386641');
    jar(594, '#aee3f5', '#2f6fd0');

    // wall clock
    a.circle(652, 118, 46, '#ffffff');
    a.ring(652, 118, 46, '#8a5a33', 8);
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      a.circle(652 + Math.cos(ang) * 36, 118 + Math.sin(ang) * 36, i % 3 === 0 ? 4 : 2.2, '#22333b');
    }
    const hourAng = alt.has('clock') ? -Math.PI / 2 + (4 / 12) * Math.PI * 2
      : -Math.PI / 2 + (3 / 12) * Math.PI * 2;
    a.line(652, 118, 652 + Math.cos(hourAng) * 22, 118 + Math.sin(hourAng) * 22, '#22333b', 7);
    a.line(652, 118, 652, 88, '#22333b', 5);
    a.circle(652, 118, 5, '#e4572e');

    // pendant lamp
    a.line(368, 0, 368, 44, '#22333b', 4);
    a.poly([[330, 84], [406, 84], [384, 44], [352, 44]], '#14635d');
    a.circle(368, 92, 12, '#ffe66d');

    // counter + cabinets
    a.band(392, 94, '#386641');
    a.rect(0, 380, 800, 16, '#a47148');
    for (const x of [36, 196, 356, 516, 676]) {
      a.rrect(x, 406, 118, 66, 8, '#2f5d3a');
      a.circle(x + 59, 420, 6, '#e9c46a');
    }
    // backsplash tiles
    for (let x = 286; x < 800; x += 42) {
      for (let y = 300; y < 380; y += 40) a.rect(x + 2, y + 2, 38, 36, 'rgba(255,255,255,0.35)');
    }

    // stove + kettle
    a.rrect(238, 356, 128, 26, 6, '#3a3f44');
    a.circle(272, 369, 13, '#22262a');
    a.circle(332, 369, 13, '#22262a');
    const kettle = alt.has('kettle') ? '#2e9e5b' : '#d90429';
    a.shadow(298, 384, 46, 7);
    a.poly([[264, 380], [332, 380], [322, 330], [274, 330]], kettle);
    a.ellipse(298, 330, 24, 8, kettle);
    a.circle(298, 320, 7, '#22333b');
    a.arc(298, 336, 34, Math.PI * 1.05, Math.PI * 1.95, '#22333b', 6);
    a.poly([[330, 344], [356, 322], [360, 334], [336, 360]], kettle);
    a.ellipse(282, 352, 7, 16, 'rgba(255,255,255,0.4)');

    // fruit bowl
    a.shadow(436, 484, 70, 8);
    a.circle(404, 446, 21, '#d90429');
    a.circle(436, 438, 22, '#e4572e');
    a.circle(468, 446, 21, '#ffd93b');
    a.circle(420, 428, 19, '#ef476f');
    if (alt.has('orange')) {
      a.circle(452, 424, 20, '#fb8500');
      a.ellipse(452, 406, 8, 5, '#2e7d4f', 0.5);
    }
    a.line(436, 418, 440, 404, '#6b4226', 4);
    a.ellipse(450, 406, 10, 6, '#43aa5b', 0.5);
    a.poly([[372, 458], [500, 458], [478, 494], [394, 494]], '#14635d');
    a.rect(372, 450, 128, 12, '#0d4a45');

    // mugs + toaster on the right counter
    a.rrect(566, 344, 34, 38, 6, '#f2b134');
    a.arc(606, 363, 11, -Math.PI / 2, Math.PI / 2, '#f2b134', 6);
    a.rrect(618, 344, 34, 38, 6, '#ef6f9c');
    a.arc(658, 363, 11, -Math.PI / 2, Math.PI / 2, '#ef6f9c', 6);
    a.rrect(692, 336, 76, 46, 10, '#c0c8ce');
    a.rrect(706, 314, 20, 28, 8, '#f2c078');
    a.rrect(734, 318, 20, 24, 8, '#e8a85c');
    a.circle(706, 362, 6, '#e4572e');

    // cat on the rug
    a.shadow(566, 540, 84, 12);
    a.arc(634, 516, 34, -0.4, 1.9, '#f49c4a', 15);
    a.ellipse(566, 512, 62, 34, '#f7b267');
    a.circle(512, 492, 30, '#f7b267');
    a.tri(490, 472, 496, 440, 514, 464, '#f7b267');
    a.tri(520, 464, 540, 442, 542, 474, '#f7b267');
    a.tri(494, 466, 498, 450, 508, 462, '#f4a7b9');
    a.tri(528, 462, 537, 450, 538, 466, '#f4a7b9');
    a.arc(500, 494, 7, Math.PI * 1.1, Math.PI * 1.9, '#7a4a1e', 3.5);
    a.arc(526, 494, 7, Math.PI * 1.1, Math.PI * 1.9, '#7a4a1e', 3.5);
    a.tri(510, 502, 518, 502, 514, 508, '#e4572e');
    a.arc(514, 510, 8, 0.2, Math.PI - 0.2, '#7a4a1e', 3);
    for (const dx of [-8, 0, 8]) a.line(514 + dx, 462, 514 + dx, 474, '#d97b2f', 4);
    a.ellipse(520, 540, 26, 11, '#f7b267');
    a.ellipse(592, 540, 26, 11, '#f7b267');
    if (alt.has('cat-bow')) {
      a.tri(528, 452, 502, 436, 504, 464, '#d90429');
      a.tri(528, 452, 554, 436, 552, 464, '#d90429');
      a.circle(528, 452, 8, '#a60320');
    }
  },
};
