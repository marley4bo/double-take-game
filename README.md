# double-take-game

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/marley4bo/double-take-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/marley4bo/double-take-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Double Take** — a spot-the-difference hunt across six hand-drawn scenes: a seaside morning, a cozy kitchen, a night garden, a mountain cabin, city rooftops at dusk, and a sunken aquarium. Each scene hides 5–9 changes between the two pictures. Click a difference in either panel before the clock runs out; three wrong clicks end the hunt, hints cost points, and quick finds build a combo. Everything is drawn in code on canvas — no image or sound files, no network requests, plays offline from any static server.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Hand-in (what the grader runs):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How it's built

- `game/` — the static game: `index.html`, `style.css`, and `src/` modules with one job each (`art.js` drawing toolkit, `audio.js` WebAudio synth, one file per scene under `src/scenes/`, `levels.js` campaign, `game.js` rules and state, `main.js` boot).
- `main.ts` — copies `game/` and `screenshots/` to `/output` and writes `dossier.json` with the kit's `buildDossier`.
- `screenshots/` — four real renders of the game, cover first.

---

<sub>Entered on [make.fun](https://make.fun/?ref=gv023v8p&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
