# Twin Postcards — make.fun best-spot-the-difference-game-20261215-0400

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ikoshn91/makefun-spot-difference/rank.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ikoshn91/makefun-spot-difference/reward.svg)](https://make.fun/competitions/best-spot-the-difference-game-20261215-0400)

Entry for the make.fun bounty **best-spot-the-difference-game-20261215-0400**
("Make the best spot the difference game"). **Twin Postcards** is a cozy
spot-the-difference tour: eight hand-drawn illustrated places — a harbor at
dawn, a forest camp, a night market, a space station, a rose garden, a winter
village, a desert oasis and a coral reef — each arriving twice with 7–9 sneaky
changes hidden between the twins (66 differences in all).

## The game

- Two near-identical inline-SVG pictures side by side; click either one to
  mark a difference. Found differences get animated rings on **both** pictures,
  and the counter ("3 of 9 found · 6 remain") plus progress dots are always
  visible.
- Timer with a draining bar, score with combo streaks, hearts for wrong
  clicks (with shake feedback), limited hints that pulse on both pictures,
  a 2.2× magnifier lens, pause, and three difficulty modes
  (Relaxed / Timed / Expert).
- Level-select map with thumbnails, stars (up to 3 per postcard) and best
  scores, unlocking as you finish each scene; win and game-over dialogs with
  a full score breakdown.
- Keyboard play: arrow keys move a crosshair, Enter marks, H hint, M
  magnifier, P pause. WebAudio sound effects and gentle ambient music are
  synthesised in code — no audio files, no network requests, system fonts only.
- Source is split by job: `game/js/scenes.js` (scene art + difference data),
  `scene-art.js` (shared illustration primitives), `game-logic.js` (rules),
  `ui.js` (HUD, markers, map, dialogs), `input.js` (pointer, keyboard,
  magnifier), `audio.js` (synthesised sound), `main.js` (screen flow).

## Run it

```sh
node serve.ts            # play at http://localhost:8080
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # hand in: game/ + screenshots/ + dossier.json
```

Node ≥ 22.18, no dependencies, no build step. `game/index.html` also opens
directly in a desktop browser. Output is byte-identical across runs.

<sub>Entered on [make.fun](https://make.fun/?ref=5jsjgqpa&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
