// game.js — Double Take's rules and state: hunt, timer, hearts, hints, score.
import { makeArt, W, H } from './art.js';
import { LEVELS, RULES } from './levels.js';
import { sound } from './audio.js';

const $ = (id) => document.getElementById(id);

export class Game {
  constructor() {
    this.left = $('panel-left');
    this.right = $('panel-right');
    this.artLeft = makeArt(this.left.getContext('2d'));
    this.artRight = makeArt(this.right.getContext('2d'));
    this.levelIndex = 0;
    this.score = 0;
    this.completed = new Set();
    this.best = this.loadBest();
    this.phase = 'ready';
    this.posed = false;
    this.lastTick = performance.now();
    this.toastTimer = 0;
    this.bindInput();
    this.buildDots();
    this.startLevel(0, { keepScore: true });
    this.showStart();
    requestAnimationFrame((t) => this.frame(t));
  }

  get level() { return LEVELS[this.levelIndex]; }
  get remaining() { return this.level.differences.filter((d) => !this.found.has(d.id)); }

  loadBest() {
    try { return Number(localStorage.getItem('double-take-best')) || 0; } catch { return 0; }
  }
  saveBest() {
    if (this.score > this.best) {
      this.best = this.score;
      try { localStorage.setItem('double-take-best', String(this.best)); } catch { /* private mode */ }
    }
  }

  // ---------- level flow ----------
  startLevel(index, { keepScore = false } = {}) {
    this.levelIndex = Math.max(0, Math.min(index, LEVELS.length - 1));
    if (!keepScore) this.score = 0;
    this.found = new Set();
    this.marks = new Map();       // diff id -> found-at timestamp, for the ring pop
    this.wrongMarks = [];         // {x, y, side, at}
    this.mistakesLeft = RULES.mistakesAllowed;
    this.hintsLeft = RULES.hintsPerLevel;
    this.hintTarget = null;
    this.combo = 0;
    this.timeLeft = this.level.seconds;
    this.phase = 'playing';
    this.hideOverlay();
    this.syncHud();
    this.toast(`${this.level.name} — find ${this.level.differences.length} differences`);
  }

  winLevel() {
    this.phase = 'won';
    this.completed.add(this.levelIndex);
    const bonus = Math.round(this.timeLeft) * RULES.timeBonusPerSecond;
    this.score += bonus;
    this.saveBest();
    sound.win();
    const stars = 1
      + (this.mistakesLeft === RULES.mistakesAllowed ? 1 : 0)
      + (this.timeLeft > this.level.seconds * 0.25 ? 1 : 0);
    const last = this.levelIndex === LEVELS.length - 1;
    this.showOverlay({
      kicker: last ? 'Campaign complete' : `Level ${this.levelIndex + 1} complete`,
      title: last ? 'Master of the Double Take!' : 'Sharp eyes!',
      stars,
      text: last
        ? `Every scene solved. Final score ${this.score} — time bonus +${bonus} included.`
        : `All ${this.level.differences.length} differences found with ${this.formatTime(this.timeLeft)} to spare. Time bonus +${bonus}. Score ${this.score}.`,
      actions: last
        ? [{ label: 'Play again', primary: true, run: () => { this.completed.clear(); this.startLevel(0); } }]
        : [
            { label: 'Replay', run: () => this.startLevel(this.levelIndex, { keepScore: true }) },
            { label: `Next: ${LEVELS[this.levelIndex + 1].name}`, primary: true,
              run: () => this.startLevel(this.levelIndex + 1, { keepScore: true }) },
          ],
    });
    this.syncHud();
  }

  loseLevel(reason) {
    this.phase = 'lost';
    sound.lose();
    const left = this.remaining.length;
    this.showOverlay({
      kicker: reason === 'time' ? 'Time up' : 'Out of hearts',
      title: 'So close!',
      stars: 0,
      text: `${left} difference${left === 1 ? '' : 's'} still hiding — the dashed rings show where they were. Score ${this.score}.`,
      actions: [
        { label: 'Try again', primary: true, run: () => this.startLevel(this.levelIndex, { keepScore: true }) },
      ],
    });
    this.syncHud();
  }

  showStart() {
    this.phase = 'ready';
    this.showOverlay({
      kicker: 'A spot-the-difference hunt',
      title: 'Double Take',
      stars: 0,
      text: 'Six hand-drawn scenes, each hiding a handful of changes. Click a difference in either picture before the clock runs out — three wrong clicks end the hunt, and hints cost points.',
      actions: [
        { label: 'Start hunting', primary: true, run: () => { sound.unlock(); this.startLevel(0); } },
      ],
    });
  }

  togglePause() {
    if (this.phase === 'playing') {
      this.phase = 'paused';
      this.showOverlay({
        kicker: 'Paused', title: 'Take a breath', stars: 0,
        text: `${this.remaining.length} differences still hiding in ${this.level.name}.`,
        actions: [
          { label: 'Resume', primary: true, run: () => { this.phase = 'playing'; this.hideOverlay(); } },
          { label: 'Restart level', run: () => this.startLevel(this.levelIndex, { keepScore: true }) },
        ],
      });
    } else if (this.phase === 'paused') {
      this.phase = 'playing';
      this.hideOverlay();
    }
    this.syncHud();
  }

  // ---------- input ----------
  bindInput() {
    const click = (canvas, side) => (ev) => {
      sound.unlock();
      if (this.phase !== 'playing' || this.posed) return;
      const rect = canvas.getBoundingClientRect();
      const x = ((ev.clientX - rect.left) / rect.width) * W;
      const y = ((ev.clientY - rect.top) / rect.height) * H;
      this.guess(x, y, side);
    };
    this.left.addEventListener('pointerdown', click(this.left, 'left'));
    this.right.addEventListener('pointerdown', click(this.right, 'right'));
    $('btn-hint').addEventListener('click', () => this.useHint());
    $('btn-pause').addEventListener('click', () => this.togglePause());
    $('btn-restart').addEventListener('click', () => {
      sound.click();
      this.startLevel(this.levelIndex, { keepScore: true });
    });
    $('btn-sound').addEventListener('click', (ev) => {
      const muted = sound.toggle();
      ev.currentTarget.classList.toggle('off', muted);
      if (!muted) sound.click();
    });
    window.addEventListener('keydown', (ev) => {
      const key = ev.key.toLowerCase();
      if (key === 'h') this.useHint();
      else if (key === 'p' || key === 'escape') this.togglePause();
      else if (key === 'r' && this.phase !== 'ready') this.startLevel(this.levelIndex, { keepScore: true });
      else if ((key === 'enter' || key === ' ') && this.phase !== 'playing') {
        const primary = document.querySelector('#overlay-actions button.primary');
        if (primary) { ev.preventDefault(); primary.click(); }
      }
    });
  }

  guess(x, y, side) {
    const hit = this.remaining.find((d) => Math.hypot(d.x - x, d.y - y) <= d.r);
    if (hit) {
      this.found.add(hit.id);
      this.marks.set(hit.id, performance.now());
      this.combo += 1;
      const gained = RULES.pointsPerFind + (this.combo - 1) * RULES.comboBonus;
      this.score += gained;
      if (this.hintTarget && this.hintTarget.id === hit.id) this.hintTarget = null;
      sound.found(this.combo - 1);
      this.toast(`Found it — ${hit.label.toLowerCase()}  +${gained}`);
      if (this.remaining.length === 0) this.winLevel();
    } else {
      this.combo = 0;
      this.mistakesLeft -= 1;
      this.score = Math.max(0, this.score - RULES.wrongPenalty);
      this.wrongMarks.push({ x, y, side, at: performance.now() });
      sound.wrong();
      const panel = (side === 'left' ? this.left : this.right).parentElement;
      panel.classList.remove('shake');
      void panel.offsetWidth;
      panel.classList.add('shake');
      this.toast(this.mistakesLeft > 0 ? `Not there — ${this.mistakesLeft} hearts left` : 'Not there!', true);
      if (this.mistakesLeft <= 0) this.loseLevel('hearts');
    }
    this.syncHud();
  }

  useHint() {
    if (this.phase !== 'playing' || this.hintsLeft <= 0 || this.remaining.length === 0) return;
    this.hintsLeft -= 1;
    this.score = Math.max(0, this.score - RULES.hintCost);
    this.hintTarget = this.remaining[Math.floor(Math.random() * this.remaining.length)];
    this.hintUntil = performance.now() + 2600;
    sound.hint();
    this.toast(`Hint: look ${this.hintTarget.y < H / 3 ? 'near the top' : this.hintTarget.y > (2 * H) / 3 ? 'near the bottom' : 'in the middle'}${this.hintTarget.x < W / 3 ? ', on the left' : this.hintTarget.x > (2 * W) / 3 ? ', on the right' : ''}  −${RULES.hintCost}`);
    this.syncHud();
  }

  // ---------- HUD ----------
  buildDots() {
    const dots = $('level-dots');
    dots.innerHTML = '';
    LEVELS.forEach((level, i) => {
      const li = document.createElement('li');
      li.textContent = String(i + 1);
      li.title = `${level.name} — ${level.differences.length} differences`;
      li.addEventListener('click', () => {
        if (i === 0 || this.completed.has(i - 1) || this.completed.has(i)) {
          sound.click();
          this.startLevel(i, { keepScore: true });
        } else {
          this.toast(`Finish ${LEVELS[i - 1].name} to unlock ${level.name}`, true);
        }
      });
      dots.appendChild(li);
    });
  }

  formatTime(seconds) {
    const s = Math.max(0, Math.ceil(seconds));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  syncHud() {
    const total = this.level.differences.length;
    $('level-name').textContent = `Level ${this.levelIndex + 1} · ${this.level.name}`;
    $('found-count').textContent = `${this.found.size} / ${total}`;
    const left = total - this.found.size;
    $('left-count').textContent = left === 0 ? 'all found!' : `${left} still hiding`;
    $('score-value').textContent = String(this.score);
    $('hint-count').textContent = String(this.hintsLeft);
    $('btn-hint').disabled = this.hintsLeft <= 0 || this.phase !== 'playing';
    $('btn-pause').textContent = this.phase === 'paused' ? 'Resume' : 'Pause';
    $('hearts').innerHTML = Array.from({ length: RULES.mistakesAllowed }, (_, i) =>
      `<span class="${i < this.mistakesLeft ? '' : 'lost'}">♥</span>`).join('');
    $('best').textContent = this.best > 0 ? `Best score ${this.best}` : '';
    [...$('level-dots').children].forEach((li, i) => {
      li.className = i === this.levelIndex ? 'current' : this.completed.has(i) ? 'done' : '';
      li.textContent = this.completed.has(i) && i !== this.levelIndex ? '✓' : String(i + 1);
    });
    this.syncTimer();
  }

  syncTimer() {
    const frac = Math.max(0, this.timeLeft / this.level.seconds);
    const fill = $('timer-fill');
    fill.style.width = `${frac * 100}%`;
    fill.classList.toggle('low', this.timeLeft <= 20);
    const text = $('timer-text');
    text.textContent = this.formatTime(this.timeLeft);
    text.classList.toggle('low', this.timeLeft <= 20 && this.phase === 'playing');
  }

  toast(message, bad = false) {
    const el = $('toast');
    el.textContent = message;
    el.classList.toggle('bad', bad);
    el.classList.add('show');
    clearTimeout(this.toastTimer);
    if (!this.posed) {
      this.toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
    }
  }

  showOverlay({ kicker, title, stars, text, actions }) {
    $('overlay-kicker').textContent = kicker;
    $('overlay-title').textContent = title;
    $('overlay-stars').innerHTML = stars > 0
      ? Array.from({ length: 3 }, (_, i) => `<span class="${i < stars ? '' : 'dim'}">★</span>`).join('')
      : '';
    $('overlay-text').textContent = text;
    const box = $('overlay-actions');
    box.innerHTML = '';
    for (const action of actions) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = action.label;
      if (action.primary) btn.className = 'primary';
      btn.addEventListener('click', () => { sound.click(); action.run(); });
      box.appendChild(btn);
    }
    $('overlay').hidden = false;
  }

  hideOverlay() { $('overlay').hidden = true; }

  // ---------- rendering ----------
  frame(now) {
    const dt = Math.min(0.1, (now - this.lastTick) / 1000);
    this.lastTick = now;
    if (this.phase === 'playing' && !this.posed) {
      const before = Math.ceil(this.timeLeft);
      this.timeLeft -= dt;
      if (this.timeLeft <= 10 && Math.ceil(this.timeLeft) !== before && this.timeLeft > 0) sound.tick();
      if (this.timeLeft <= 0) {
        this.timeLeft = 0;
        this.loseLevel('time');
      }
      this.syncTimer();
    }
    this.draw(now);
    requestAnimationFrame((t) => this.frame(t));
  }

  draw(now) {
    const alt = new Set(this.level.differences.map((d) => d.id));
    this.level.draw(this.artLeft, new Set());
    this.level.draw(this.artRight, alt);
    for (const art of [this.artLeft, this.artRight]) this.drawMarks(art, now);
    this.drawWrong(this.artLeft, 'left', now);
    this.drawWrong(this.artRight, 'right', now);
  }

  drawMarks(a, now) {
    for (const d of this.level.differences) {
      if (this.found.has(d.id)) {
        const age = Math.min(1, (now - (this.marks.get(d.id) ?? now)) / 320);
        const pop = 1 + Math.sin(age * Math.PI) * 0.35;
        const r = Math.max(30, d.r * 0.82) * pop;
        a.circle(d.x, d.y, r, 'rgba(228,87,46,0.14)');
        a.ring(d.x, d.y, r, '#e4572e', 6);
        a.ring(d.x, d.y, r, 'rgba(255,255,255,0.85)', 2);
        const bx = d.x + r * 0.72;
        const by = d.y - r * 0.72;
        a.circle(bx, by, 15, '#2e9e5b');
        a.ring(bx, by, 15, '#ffffff', 3);
        a.line(bx - 7, by, bx - 2, by + 6, '#ffffff', 4.5);
        a.line(bx - 2, by + 6, bx + 8, by - 6, '#ffffff', 4.5);
      } else if (this.phase === 'lost') {
        const pulse = 1 + Math.sin(now / 280) * 0.08;
        a.ctx.setLineDash([10, 8]);
        a.ring(d.x, d.y, Math.max(30, d.r * 0.82) * pulse, '#f2b134', 5);
        a.ctx.setLineDash([]);
      }
    }
    if (this.hintTarget && now < this.hintUntil && this.phase === 'playing') {
      const d = this.hintTarget;
      const pulse = 1 + Math.sin(now / 160) * 0.16;
      a.circle(d.x, d.y, 52 * pulse, 'rgba(242,177,52,0.16)');
      a.ctx.setLineDash([12, 9]);
      a.ring(d.x, d.y, 52 * pulse, '#f2b134', 6);
      a.ctx.setLineDash([]);
    }
  }

  drawWrong(a, side, now) {
    this.wrongMarks = this.wrongMarks.filter((m) => now - m.at < 700);
    for (const m of this.wrongMarks) {
      if (m.side !== side) continue;
      const fade = 1 - (now - m.at) / 700;
      a.alpha(fade);
      a.line(m.x - 16, m.y - 16, m.x + 16, m.y + 16, '#d90429', 7);
      a.line(m.x + 16, m.y - 16, m.x - 16, m.y + 16, '#d90429', 7);
      a.alpha(1);
    }
  }

  // ---------- screenshot poses (real states, posed for the camera) ----------
  pose(name) {
    this.posed = true;
    const set = (level, foundIds, { time, score, hearts = 3, hints = 3 } = {}) => {
      this.startLevel(level, { keepScore: true });
      this.phase = 'playing';
      this.hideOverlay();
      for (const id of foundIds) {
        this.found.add(id);
        this.marks.set(id, performance.now() - 1000);
      }
      if (time !== undefined) this.timeLeft = time;
      if (score !== undefined) this.score = score;
      this.mistakesLeft = hearts;
      this.hintsLeft = hints;
      this.syncHud();
    };
    if (name === 'cover') {
      set(0, ['sun-face', 'lighthouse', 'umbrella'], { time: 84, score: 340 });
      this.toast('Found it — the beach umbrella turned blue  +140');
    } else if (name === 'hint') {
      set(2, ['moon-bite', 'owl'], { time: 63, score: 780, hints: 2 });
      this.hintTarget = this.level.differences.find((d) => d.id === 'mushroom');
      this.hintUntil = performance.now() + 60000;
      this.toast('Hint: look near the bottom, on the right  −50');
    } else if (name === 'complete') {
      set(1, LEVELS[1].differences.map((d) => d.id), { time: 47, score: 1250 });
      this.winLevel();
      this.phase = 'won';
    } else if (name === 'cabin') {
      set(3, ['smoke', 'scarf', 'deer'], { time: 72, score: 1560 });
      this.toast('Found it — a deer wandered in  +140');
    } else if (name === 'roofs') {
      set(4, ['billboard', 'laundry', 'roof-cat'], { time: 58, score: 1890, hearts: 2 });
      this.toast('Found it — a cat is sitting on the roof  +140');
    } else if (name === 'deep') {
      set(5, ['jellyfish', 'turtle', 'coral', 'chest'], { time: 41, score: 2140, hearts: 2 });
      this.toast('Found it — the treasure chest sprang open  +160');
    }
  }
}
