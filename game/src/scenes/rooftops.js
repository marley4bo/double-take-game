// rooftops.js — Level 5: City Rooftops at Dusk. Eight differences.
import { seeded } from '../art.js';

export const rooftops = {
  id: 'rooftops',
  name: 'City Rooftops',
  tagline: 'Pigeons, laundry, and one very late cafe.',
  seconds: 100,
  differences: [
    { id: 'antenna-light', x: 716, y: 108, r: 36, label: 'The antenna light turned green' },
    { id: 'pigeon', x: 252, y: 118, r: 38, label: 'Another pigeon joined the wire' },
    { id: 'tower-flag', x: 620, y: 146, r: 42, label: 'The water tower lost its flag' },
    { id: 'billboard', x: 402, y: 178, r: 50, label: 'The billboard heart became a star' },
    { id: 'kite', x: 302, y: 216, r: 42, label: 'A kite drifted over the rooftops' },
    { id: 'laundry', x: 520, y: 330, r: 42, label: 'The striped shirt turned orange' },
    { id: 'cafe-sign', x: 664, y: 424, r: 50, label: 'The cafe sign flipped to CLOSED' },
    { id: 'roof-cat', x: 112, y: 428, r: 42, label: 'A cat is sitting on the roof' },
  ],
  draw(a, alt) {
    const rnd = seeded(53);
    a.sky('#2b2a5e', '#e8845c');
    a.ellipse(400, 470, 520, 190, 'rgba(244,162,97,0.35)');
    for (let i = 0; i < 46; i++) {
      a.circle(rnd() * 800, rnd() * 220, 1.4 + rnd() * 1.6, `rgba(255,255,255,${0.3 + rnd() * 0.55})`);
    }
    a.moon(96, 84, 30, '#f7e8b0');

    // far skyline
    const far = [[0, 300, 90], [96, 262, 76], [178, 316, 104], [288, 276, 70], [364, 306, 96],
      [466, 268, 74], [546, 312, 92], [644, 282, 80], [730, 318, 70]];
    for (const [x, y, w] of far) {
      a.rect(x, y, w, 600 - y, '#3d3a72');
      for (let wy = y + 18; wy < 560; wy += 30) {
        for (let wx = x + 12; wx < x + w - 14; wx += 26) {
          if (rnd() > 0.45) a.rect(wx, wy, 13, 17, rnd() > 0.3 ? '#ffd98a' : '#8ecae6');
        }
      }
    }

    // pigeons on a wire
    a.arc(400, -196, 330, Math.PI * 0.32, Math.PI * 0.68, '#1d1b3a', 4);
    const pigeon = (x, y, flip = 1) => {
      a.ellipse(x, y, 17, 12, '#8d99ae');
      a.circle(x + 14 * flip, y - 10, 8, '#6c7a89');
      a.tri(x + 21 * flip, y - 10, x + 30 * flip, y - 7, x + 21 * flip, y - 4, '#f2b134');
      a.poly([[x - 14 * flip, y - 2], [x - 32 * flip, y - 10], [x - 30 * flip, y + 4]], '#6c7a89');
      a.circle(x + 16 * flip, y - 12, 2.2, '#14122b');
      a.line(x - 3, y + 11, x - 3, y + 18, '#e4572e', 3);
      a.line(x + 5, y + 11, x + 5, y + 18, '#e4572e', 3);
    };
    pigeon(196, 116);
    pigeon(300, 128, -1);
    pigeon(352, 132);
    if (alt.has('pigeon')) pigeon(252, 120);

    // kite
    if (alt.has('kite')) {
      a.poly([[302, 176], [334, 216], [302, 262], [270, 216]], '#ef476f');
      a.poly([[302, 176], [334, 216], [302, 216]], '#ffd93b');
      a.poly([[302, 216], [270, 216], [302, 262]], '#2a9d8f');
      a.line(302, 176, 302, 262, 'rgba(20,18,43,0.5)', 3);
      a.arc(316, 292, 26, Math.PI * 0.9, Math.PI * 1.8, '#f7e8b0', 3);
      a.tri(330, 306, 344, 296, 346, 314, '#ef476f');
      a.tri(306, 318, 320, 308, 322, 326, '#ffd93b');
    }

    // near buildings
    const building = (x, y, w, body, roof) => {
      a.rect(x, y, w, 600 - y, body);
      a.rect(x - 6, y - 14, w + 12, 16, roof);
      for (let wy = y + 26; wy < 566; wy += 52) {
        for (let wx = x + 18; wx < x + w - 30; wx += 48) {
          const lit = rnd() > 0.42;
          a.rrect(wx, wy, 30, 38, 4, lit ? '#ffd98a' : '#2c2a52');
          a.line(wx + 15, wy, wx + 15, wy + 38, 'rgba(20,18,43,0.55)', 3);
          a.line(wx, wy + 19, wx + 30, wy + 19, 'rgba(20,18,43,0.55)', 3);
        }
      }
    };
    building(24, 452, 176, '#54417d', '#3d2c5e');
    building(560, 470, 216, '#4a3a75', '#372a58');
    building(238, 500, 150, '#5d478a', '#443366');

    // billboard on the middle roof
    a.line(360, 500, 360, 238, '#241f47', 9);
    a.line(446, 500, 446, 238, '#241f47', 9);
    a.rrect(306, 120, 194, 118, 10, '#fff7e0');
    a.rrect(306, 120, 194, 118, 10, 'rgba(0,0,0,0)');
    a.ctx.strokeStyle = '#e4572e';
    a.ctx.lineWidth = 7;
    a.ctx.strokeRect(312, 126, 182, 106);
    if (alt.has('billboard')) a.star(402, 172, 40, '#f2b134');
    else a.heart(402, 176, 42, '#ef476f');
    a.text('VISIT SUNNYVALE', 402, 222, 17, '#3d2c5e');

    // water tower
    a.line(588, 470, 606, 300, '#241f47', 9);
    a.line(656, 470, 638, 300, '#241f47', 9);
    a.line(596, 400, 648, 400, '#241f47', 6);
    a.poly([[578, 300], [666, 300], [656, 214], [588, 214]], '#8a5a33');
    for (let y = 236; y < 300; y += 22) a.line(584, y, 660, y, 'rgba(80,48,24,0.6)', 4);
    a.poly([[574, 216], [670, 216], [622, 172]], '#5b3a1e');
    a.line(622, 172, 622, 128, '#241f47', 5);
    if (!alt.has('tower-flag')) {
      a.poly([[622, 128], [656, 138], [622, 150]], '#e4572e');
    }

    // antenna with beacon
    a.line(716, 470, 716, 118, '#241f47', 7);
    a.line(716, 160, 688, 196, '#241f47', 5);
    a.line(716, 160, 744, 196, '#241f47', 5);
    a.line(716, 220, 694, 248, '#241f47', 5);
    a.line(716, 220, 738, 248, '#241f47', 5);
    const beacon = alt.has('antenna-light') ? '#2ee66b' : '#ff3355';
    a.circle(716, 108, 20, alt.has('antenna-light') ? 'rgba(46,230,107,0.25)' : 'rgba(255,51,85,0.25)');
    a.circle(716, 108, 9, beacon);

    // clothesline between roofs
    a.arc(500, 196, 150, Math.PI * 0.28, Math.PI * 0.72, '#f7e8b0', 3.5);
    const shirt = (x, y, body, stripe) => {
      a.poly([[x - 24, y], [x - 8, y - 8], [x + 8, y - 8], [x + 24, y], [x + 16, y + 16],
        [x + 16, y + 46], [x - 16, y + 46], [x - 16, y + 16]], body);
      if (stripe) { a.rect(x - 16, y + 16, 32, 8, stripe); a.rect(x - 16, y + 32, 32, 8, stripe); }
      a.circle(x - 10, y - 9, 4, '#f2b134');
      a.circle(x + 10, y - 9, 4, '#f2b134');
    };
    shirt(452, 322, '#ffffff', '#2f6fd0');
    shirt(520, 330, alt.has('laundry') ? '#fb8500' : '#ffffff', alt.has('laundry') ? '#ffffff' : '#ef476f');
    a.rrect(560, 322, 34, 52, 5, '#2a9d8f');
    a.circle(554, 320, 4, '#f2b134');
    a.circle(588, 320, 4, '#f2b134');

    // cafe sign + awning
    a.rrect(596, 396, 138, 56, 12, '#241f47');
    a.ctx.strokeStyle = alt.has('cafe-sign') ? '#8d99ae' : '#ff5d8f';
    a.ctx.lineWidth = 4;
    a.ctx.strokeRect(602, 402, 126, 44);
    a.text(alt.has('cafe-sign') ? 'CLOSED' : 'OPEN', 664, 425, 30,
      alt.has('cafe-sign') ? '#aeb8c4' : '#ffd6e7');
    for (let i = 0; i < 6; i++) {
      a.poly([[592 + i * 24, 486], [616 + i * 24, 486], [610 + i * 24, 512], [598 + i * 24, 512]],
        i % 2 ? '#ffffff' : '#e4572e');
    }

    // cat silhouette on the left roof
    if (alt.has('roof-cat')) {
      a.ellipse(112, 434, 26, 17, '#191633');
      a.circle(92, 416, 15, '#191633');
      a.tri(82, 406, 84, 390, 94, 402, '#191633');
      a.tri(96, 402, 106, 390, 108, 406, '#191633');
      a.arc(140, 424, 20, -0.6, 1.6, '#191633', 9);
      a.circle(88, 414, 2.6, '#ffe66d');
      a.circle(98, 414, 2.6, '#ffe66d');
    }
    // chimney pots + street lamps
    a.rect(64, 404, 26, 38, '#6b4a5e');
    a.rect(104, 412, 22, 30, '#6b4a5e');
    a.ellipse(70, 396, 16, 9, 'rgba(255,255,255,0.35)');
    a.ellipse(88, 378, 20, 11, 'rgba(255,255,255,0.25)');
    for (const x of [226, 420]) {
      a.line(x, 600, x, 520, '#191633', 7);
      a.circle(x, 510, 13, '#ffe66d');
      a.circle(x, 510, 26, 'rgba(255,230,109,0.22)');
    }
  },
};
