// art.js — a small drawing toolkit every scene paints with.
// Scenes are drawn in an 800x600 coordinate space; the canvas scales to fit.

export const W = 800;
export const H = 600;

/** Wrap a 2d context in named shape helpers so scene code reads like a sketch. */
export function makeArt(ctx) {
  const a = { ctx };

  a.sky = (top, bottom) => {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, top);
    g.addColorStop(1, bottom);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  };
  a.band = (y, h, fill) => { ctx.fillStyle = fill; ctx.fillRect(0, y, W, h); };
  a.rect = (x, y, w, h, fill) => { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); };
  a.rrect = (x, y, w, h, r, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  };
  a.circle = (x, y, r, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };
  a.ring = (x, y, r, stroke, width = 4) => {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
  };
  a.ellipse = (x, y, rx, ry, fill, rot = 0) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    ctx.fill();
  };
  a.tri = (x1, y1, x2, y2, x3, y3, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
    ctx.closePath(); ctx.fill();
  };
  a.poly = (points, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath(); ctx.fill();
  };
  a.line = (x1, y1, x2, y2, stroke, width = 4, cap = 'round') => {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineCap = cap;
    ctx.beginPath();
    ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.stroke();
  };
  a.arc = (x, y, r, from, to, stroke, width = 4) => {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(x, y, r, from, to);
    ctx.stroke();
  };
  a.star = (x, y, r, fill, points = 5) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    for (let i = 0; i < points * 2; i++) {
      const rad = i % 2 === 0 ? r : r * 0.45;
      const ang = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
      const px = x + Math.cos(ang) * rad;
      const py = y + Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
  };
  a.heart = (x, y, s, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.9);
    ctx.bezierCurveTo(x - s * 1.3, y, x - s * 0.7, y - s * 1.1, x, y - s * 0.35);
    ctx.bezierCurveTo(x + s * 0.7, y - s * 1.1, x + s * 1.3, y, x, y + s * 0.9);
    ctx.fill();
  };
  a.cloud = (x, y, s, fill = 'rgba(255,255,255,0.92)') => {
    a.ellipse(x, y, 46 * s, 20 * s, fill);
    a.ellipse(x - 32 * s, y + 6 * s, 30 * s, 15 * s, fill);
    a.ellipse(x + 34 * s, y + 6 * s, 32 * s, 16 * s, fill);
    a.ellipse(x + 2 * s, y - 13 * s, 30 * s, 18 * s, fill);
  };
  a.sun = (x, y, r, face = false) => {
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2;
      a.line(x + Math.cos(ang) * (r + 6), y + Math.sin(ang) * (r + 6),
        x + Math.cos(ang) * (r + 24), y + Math.sin(ang) * (r + 24), '#f7b731', 6);
    }
    a.circle(x, y, r, '#ffd93b');
    a.circle(x, y, r - 7, '#ffe66d');
    if (face) {
      a.circle(x - r * 0.34, y - r * 0.12, 4.5, '#8a5a00');
      a.circle(x + r * 0.34, y - r * 0.12, 4.5, '#8a5a00');
      a.arc(x, y + r * 0.08, r * 0.42, 0.25, Math.PI - 0.25, '#8a5a00', 4.5);
      a.circle(x - r * 0.58, y + r * 0.22, 7, 'rgba(244,114,182,0.55)');
      a.circle(x + r * 0.58, y + r * 0.22, 7, 'rgba(244,114,182,0.55)');
    }
  };
  a.moon = (x, y, r, fill = '#f7e8b0') => {
    a.circle(x, y, r, fill);
    a.circle(x - r * 0.32, y - r * 0.2, r * 0.16, 'rgba(190,160,90,0.35)');
    a.circle(x + r * 0.25, y + r * 0.3, r * 0.12, 'rgba(190,160,90,0.3)');
    a.circle(x + r * 0.42, y - r * 0.38, r * 0.09, 'rgba(190,160,90,0.3)');
  };
  a.pine = (x, y, s, green = '#1e6b4f', trunk = '#6b4226') => {
    a.rect(x - 5 * s, y - 26 * s, 10 * s, 28 * s, trunk);
    a.tri(x - 42 * s, y - 20 * s, x + 42 * s, y - 20 * s, x, y - 92 * s, green);
    a.tri(x - 34 * s, y - 62 * s, x + 34 * s, y - 62 * s, x, y - 128 * s, green);
    a.tri(x - 25 * s, y - 102 * s, x + 25 * s, y - 102 * s, x, y - 160 * s, green);
  };
  a.flower = (x, y, s, petal, center = '#ffd93b') => {
    a.line(x, y, x, y - 26 * s, '#2e7d4f', 4 * s);
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2 - Math.PI / 2;
      a.circle(x + Math.cos(ang) * 11 * s, y - 32 * s + Math.sin(ang) * 11 * s, 9 * s, petal);
    }
    a.circle(x, y - 32 * s, 7 * s, center);
  };
  a.bird = (x, y, s, stroke = '#33566b') => {
    a.arc(x - 13 * s, y, 13 * s, Math.PI * 1.15, Math.PI * 1.95, stroke, 4 * s);
    a.arc(x + 13 * s, y, 13 * s, Math.PI * 1.05, Math.PI * 1.85, stroke, 4 * s);
  };
  a.text = (str, x, y, size, fill, align = 'center', weight = 800) => {
    ctx.fillStyle = fill;
    ctx.font = `${weight} ${size}px "Avenir Next", "Segoe UI", system-ui, sans-serif`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillText(str, x, y);
  };
  a.shadow = (x, y, rx, ry) => a.ellipse(x, y, rx, ry, 'rgba(34,51,59,0.14)');
  a.save = () => ctx.save();
  a.restore = () => ctx.restore();
  a.translate = (x, y) => ctx.translate(x, y);
  a.rotate = (ang) => ctx.rotate(ang);
  a.alpha = (v) => { ctx.globalAlpha = v; };

  return a;
}

/** Deterministic pseudo-random generator so scenes paint identically every run. */
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
