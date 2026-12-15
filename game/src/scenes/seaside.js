// seaside.js — Level 1: Seaside Morning. Five gentle differences.
import { seeded } from '../art.js';

export const seaside = {
  id: 'seaside',
  name: 'Seaside Morning',
  tagline: 'A lighthouse, a crab, and one very pleased sun.',
  seconds: 120,
  differences: [
    { id: 'sun-face', x: 112, y: 102, r: 58, label: 'The sun grew a smile' },
    { id: 'extra-bird', x: 438, y: 86, r: 36, label: 'An extra gull joined the flock' },
    { id: 'lighthouse', x: 668, y: 296, r: 50, label: 'The lighthouse stripes turned teal' },
    { id: 'umbrella', x: 208, y: 472, r: 54, label: 'The beach umbrella turned blue' },
    { id: 'crab', x: 566, y: 542, r: 42, label: 'The crab scuttled away' },
  ],
  draw(a, alt) {
    const rnd = seeded(11);
    a.sky('#8fd8ef', '#dff6fb');
    a.sun(112, 102, 44, alt.has('sun-face'));
    a.cloud(330, 78, 1);
    a.cloud(560, 130, 0.8);
    a.cloud(720, 62, 0.65);
    a.bird(352, 150, 1);
    a.bird(402, 122, 0.8);
    a.bird(486, 158, 0.9);
    if (alt.has('extra-bird')) a.bird(438, 86, 1.05, '#e4572e');

    // distant sailboat
    a.tri(96, 318, 96, 262, 132, 318, '#ffffff');
    a.tri(90, 318, 90, 276, 62, 318, '#ffe3ec');
    a.poly([[52, 322], [142, 322], [126, 340], [66, 340]], '#b5541e');

    // sea
    a.band(330, 142, '#2a9dC4'.toLowerCase());
    a.band(330, 16, '#57c4dd');
    for (let i = 0; i < 26; i++) {
      const x = 20 + rnd() * 760;
      const y = 352 + rnd() * 104;
      a.arc(x, y, 13, Math.PI * 1.08, Math.PI * 1.92, 'rgba(255,255,255,0.65)', 3.5);
    }
    // little fishing boat
    a.shadow(330, 428, 86, 10);
    a.poly([[258, 396], [402, 396], [378, 428], [282, 428]], '#e4572e');
    a.rect(258, 388, 144, 10, '#c2431f');
    a.line(330, 388, 330, 300, '#6b4226', 6);
    a.tri(336, 304, 336, 382, 392, 382, '#fff7e0');
    a.tri(324, 316, 324, 382, 282, 382, '#ffd93b');
    a.circle(300, 412, 8, '#fff7e0');
    a.circle(330, 412, 8, '#fff7e0');
    a.circle(360, 412, 8, '#fff7e0');

    // rocky point + lighthouse
    a.poly([[596, 472], [640, 392], [700, 392], [752, 472]], '#8d99ae');
    a.poly([[620, 472], [656, 410], [696, 410], [726, 472]], '#74839b');
    const stripe = alt.has('lighthouse') ? '#14635d' : '#e4572e';
    a.poly([[640, 396], [696, 396], [688, 238], [648, 238]], '#ffffff');
    a.poly([[644, 356], [692, 356], [690, 322], [646, 322]], stripe);
    a.poly([[647, 292], [689, 292], [688, 260], [648, 260]], stripe);
    a.rect(642, 224, 52, 16, '#22333b');
    a.rrect(652, 196, 32, 30, 4, '#ffd93b');
    a.tri(644, 198, 692, 198, 668, 168, '#22333b');
    a.rrect(658, 362, 20, 34, 8, '#5b3a1e');
    a.circle(668, 306, 7, '#22333b');

    // sand
    a.band(472, 128, '#f7dc9a');
    a.ellipse(180, 478, 260, 22, '#fbe7b2');
    a.ellipse(640, 486, 240, 20, '#fbe7b2');
    for (let i = 0; i < 40; i++) {
      a.circle(16 + rnd() * 768, 486 + rnd() * 104, 2.2, 'rgba(190,150,80,0.5)');
    }

    // umbrella + towel
    const umb = alt.has('umbrella') ? '#2f6fd0' : '#e4572e';
    const umb2 = alt.has('umbrella') ? '#7fb2ec' : '#f2845c';
    a.shadow(214, 548, 96, 12);
    a.line(208, 548, 222, 452, '#8a5a33', 6);
    a.poly([[104, 486], [208, 414], [312, 486], [260, 468], [208, 484], [156, 468]], umb);
    a.poly([[156, 468], [208, 414], [208, 484]], umb2);
    a.poly([[208, 414], [260, 468], [208, 484]], umb2);
    a.circle(208, 412, 7, '#ffd93b');
    a.rrect(128, 540, 150, 40, 8, '#2a9d8f');
    a.rect(128, 552, 150, 8, '#ffffff');
    a.rect(128, 568, 150, 8, '#ffffff');

    // beach ball, bucket, starfish, shells
    a.circle(356, 548, 27, '#ffffff');
    a.arc(356, 548, 27, -0.4, 1.2, '#e4572e', 13);
    a.arc(356, 548, 27, 2.2, 3.6, '#2f6fd0', 13);
    a.arc(356, 548, 27, 4.4, 5.6, '#ffd93b', 13);
    a.poly([[438, 528], [482, 528], [476, 572], [444, 572]], '#f2b134');
    a.arc(460, 528, 22, Math.PI, Math.PI * 2, '#c47f17', 5);
    a.line(492, 574, 512, 534, '#e4572e', 7);
    a.ellipse(518, 528, 12, 17, '#e4572e', 0.6);
    a.star(96, 566, 17, '#f2845c');
    a.star(700, 562, 14, '#ef6f9c');
    a.ellipse(640, 528, 15, 10, '#fff1f2');
    a.arc(640, 528, 9, Math.PI, Math.PI * 2, '#ef6f9c', 3);
    a.ellipse(420, 592, 13, 8, '#ffe3ec');

    // crab (missing in the changed picture)
    if (!alt.has('crab')) {
      a.shadow(566, 562, 44, 8);
      a.ellipse(566, 544, 30, 20, '#e4572e');
      a.circle(552, 524, 6, '#ffffff');
      a.circle(580, 524, 6, '#ffffff');
      a.circle(552, 524, 3, '#22333b');
      a.circle(580, 524, 3, '#22333b');
      a.circle(524, 532, 15, '#e4572e');
      a.circle(608, 532, 15, '#e4572e');
      a.tri(524, 532, 506, 518, 534, 516, '#c2431f');
      a.tri(608, 532, 626, 518, 598, 516, '#c2431f');
      for (const dx of [-26, -14, 14, 26]) {
        a.line(566 + dx, 556, 566 + dx * 1.7, 572, '#c2431f', 5);
      }
      a.arc(566, 546, 11, 0.3, Math.PI - 0.3, '#8a2b12', 3.5);
    }
  },
};
