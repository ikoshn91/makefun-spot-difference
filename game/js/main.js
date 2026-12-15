// main.js — Twin Postcards boot and screen flow: title, level map, play.
// Wires the pure rules (game-logic.js) to the DOM (ui.js), input
// (input.js) and synthesised sound (audio.js). Progress (stars, best
// scores) persists in localStorage when the browser allows it.

import { LEVELS, renderSceneSvg, totalDifferences } from './scenes.js';
import {
  DIFFICULTIES, applyGuess, createSession, starRating, tickSessionClock, useHint,
} from './game-logic.js';
import {
  $, floatScore, hideEndDialog, paintFoundMarkers, paintHintPulse, paintHud,
  paintTimer, paintWrongMark, renderLevelMap, renderPanels, setPausedOverlay,
  showEndDialog, showScreen, showToast,
} from './ui.js';
import { KeyboardCrosshair, MagnifierLens, bindKeyboard, bindPanelClicks } from './input.js';
import {
  isSoundEnabled, playClickTick, playFoundChime, playHintSparkle, playLoseTone,
  playWinFanfare, playWrongBuzz, setSoundEnabled, startAmbientMusic,
  stopAmbientMusic, unlockAudio,
} from './audio.js';

const PROGRESS_KEY = 'twin-postcards-progress-v1';

const state = {
  difficultyId: 'timed',
  levelIndex: 0,
  session: null,
  progress: loadProgress(),
  paused: false,
  demoMode: false,
  clockTimer: null,
  lastTickAt: 0,
};

function loadProgress() {
  try {
    return JSON.parse(window.localStorage.getItem(PROGRESS_KEY)) || {};
  } catch {
    return {};
  }
}

function saveProgress() {
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(state.progress));
  } catch {
    // Private mode or file restrictions: the tour still plays, unrecorded.
  }
}

function recordResult(session) {
  const previous = state.progress[session.level.id] || {};
  state.progress[session.level.id] = {
    stars: Math.max(previous.stars || 0, starRating(session)),
    bestScore: Math.max(previous.bestScore || 0, session.score),
  };
  saveProgress();
}

// ------------------------------------------------------------ play flow ---
function startLevel(levelIndex) {
  state.levelIndex = levelIndex;
  state.paused = false;
  setPausedOverlay(false);
  hideEndDialog();
  const level = LEVELS[levelIndex];
  state.session = createSession(level, state.difficultyId);
  renderPanels(level);
  paintFoundMarkers(state.session);
  paintHud(state.session);
  showScreen('screen-play');
  showToast(`${level.name} — ${level.differences.length} differences are hiding.`, 'info');
  startClock();
  startAmbientMusic();
}

function startClock() {
  stopClock();
  state.lastTickAt = performance.now();
  state.clockTimer = window.setInterval(() => {
    if (!state.session || state.paused || state.demoMode) {
      state.lastTickAt = performance.now();
      return;
    }
    const now = performance.now();
    const elapsed = (now - state.lastTickAt) / 1000;
    state.lastTickAt = now;
    const before = state.session.status;
    tickSessionClock(state.session, elapsed);
    paintTimer(state.session);
    if (before === 'playing' && state.session.status === 'lost') finishLevel();
  }, 200);
}

function stopClock() {
  if (state.clockTimer) window.clearInterval(state.clockTimer);
  state.clockTimer = null;
}

function handleGuess(panelId, x, y) {
  const session = state.session;
  if (!session || state.paused) return;
  unlockAudio();
  const result = applyGuess(session, x, y);
  if (result.outcome === 'found') {
    paintFoundMarkers(session, result.diff.id);
    floatScore(panelId, result.diff.x, result.diff.y, `+${result.points}`);
    playFoundChime(result.combo);
    showToast(
      result.remaining > 0
        ? `Found it! ${result.diff.label}. ${result.remaining} to go.`
        : `Found it! ${result.diff.label}.`,
      'good',
    );
  } else if (result.outcome === 'wrong') {
    paintWrongMark(panelId, x, y);
    playWrongBuzz();
    showToast(
      session.lives > 0
        ? `Not there — ${session.lives} heart${session.lives === 1 ? '' : 's'} left.`
        : 'Not there — that was the last heart.',
      'bad',
    );
  }
  paintHud(session);
  if (session.status === 'won' || session.status === 'lost') finishLevel();
}

function handleHint() {
  const session = state.session;
  if (!session || state.paused) return;
  const diff = useHint(session);
  if (!diff) {
    showToast('No hints left — trust your eyes.', 'bad');
    return;
  }
  paintHintPulse(diff);
  playHintSparkle();
  showToast('A hint sparkles on both pictures…', 'hint');
  paintHud(session);
}

function finishLevel() {
  const session = state.session;
  stopClock();
  stopAmbientMusic();
  if (session.status === 'won') {
    playWinFanfare();
    recordResult(session);
  } else {
    playLoseTone();
    // Reveal the ones that got away, ringed in gold by the hint layer.
    for (const diff of session.level.differences) {
      if (!session.foundIds.has(diff.id)) paintHintPulse(diff);
    }
  }
  paintHud(session);
  window.setTimeout(() => {
    showEndDialog(session, { isLastLevel: state.levelIndex >= LEVELS.length - 1 });
  }, session.status === 'won' ? 650 : 1100);
}

function togglePause(force) {
  if (!state.session || state.session.status !== 'playing') return;
  state.paused = force !== undefined ? force : !state.paused;
  setPausedOverlay(state.paused);
  if (state.paused) stopAmbientMusic();
  else startAmbientMusic();
}

function goToMap() {
  stopClock();
  stopAmbientMusic();
  hideEndDialog();
  setPausedOverlay(false);
  state.paused = false;
  renderLevelMap(state.progress, (index) => {
    playClickTick();
    startLevel(index);
  });
  showScreen('screen-map');
}

// ------------------------------------------------------------- demo mode ---
// Deterministic mid-game states for screenshots: ?shot=cover|market|map|win
// or ?level=N&found=K&demo=1. The clock is frozen and no sound starts.
function applyDemoState() {
  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  if (!shot && !params.has('demo')) return false;
  state.demoMode = true;

  const presets = {
    cover: { level: 0, found: 3, score: 375, secondsLeft: 134, lives: 3, hints: 3 },
    market: { level: 2, found: 4, score: 550, secondsLeft: 96, lives: 2, hints: 2 },
    win: { level: 4, found: 99, score: 1240, secondsLeft: 41, lives: 3, hints: 2 },
  };

  if (shot === 'map') {
    state.progress = {
      'harbor-dawn': { stars: 3, bestScore: 1180 },
      'forest-camp': { stars: 2, bestScore: 940 },
      'night-market': { stars: 3, bestScore: 1215 },
      'space-station': { stars: 1, bestScore: 760 },
    };
    goToMap();
    return true;
  }

  const preset = presets[shot] || {
    level: Math.min(LEVELS.length - 1, Math.max(0, Number(params.get('level') || 0))),
    found: Number(params.get('found') || 3),
    score: 375, secondsLeft: 134, lives: 3, hints: 3,
  };
  state.levelIndex = preset.level;
  const level = LEVELS[preset.level];
  state.session = createSession(level, 'timed');
  const foundCount = Math.min(preset.found, level.differences.length);
  for (let i = 0; i < foundCount; i += 1) state.session.foundIds.add(level.differences[i].id);
  state.session.score = preset.score;
  state.session.combo = 2;
  state.session.bestCombo = 3;
  state.session.secondsLeft = preset.secondsLeft;
  state.session.secondsPlayed = 180 - preset.secondsLeft;
  state.session.lives = preset.lives;
  state.session.hintsLeft = preset.hints;
  if (shot === 'win') {
    state.session.status = 'won';
    state.session.mistakes = 1;
    state.session.hintsUsed = 1;
  }
  renderPanels(level);
  paintFoundMarkers(state.session);
  paintHud(state.session);
  showScreen('screen-play');
  if (shot === 'win') showEndDialog(state.session, { isLastLevel: false });
  return true;
}

// ------------------------------------------------------------------ boot ---
function boot() {
  $('#title-preview').innerHTML =
    `<div class="preview-frame">${renderSceneSvg(LEVELS[0], 'A')}</div>`
    + `<div class="preview-frame">${renderSceneSvg(LEVELS[0], 'B')}</div>`;
  document.title = `Twin Postcards — ${LEVELS.length} scenes, ${totalDifferences()} differences`;

  document.querySelectorAll('.difficulty-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.difficultyId = chip.dataset.difficulty;
      document.querySelectorAll('.difficulty-chip').forEach((other) =>
        other.classList.toggle('is-selected', other === chip));
      playClickTick();
    });
  });

  $('#play-button').addEventListener('click', () => {
    unlockAudio();
    playClickTick();
    goToMap();
  });
  $('#map-back').addEventListener('click', () => showScreen('screen-title'));
  $('#quit-button').addEventListener('click', goToMap);
  $('#pause-quit-button').addEventListener('click', goToMap);
  $('#end-map-button').addEventListener('click', goToMap);
  $('#replay-button').addEventListener('click', () => startLevel(state.levelIndex));
  $('#next-level-button').addEventListener('click', () =>
    startLevel(Math.min(LEVELS.length - 1, state.levelIndex + 1)));
  $('#hint-button').addEventListener('click', handleHint);
  $('#pause-button').addEventListener('click', () => togglePause());
  $('#resume-button').addEventListener('click', () => togglePause(false));

  const soundButton = $('#sound-button');
  soundButton.addEventListener('click', () => {
    const enabled = !isSoundEnabled();
    setSoundEnabled(enabled);
    soundButton.innerHTML = enabled ? '🔊<span>Sound</span>' : '🔇<span>Muted</span>';
    soundButton.classList.toggle('is-on', enabled);
    if (enabled && state.session?.status === 'playing' && !state.paused) startAmbientMusic();
  });
  soundButton.classList.add('is-on');

  const panels = [$('#panel-a'), $('#panel-b')];
  bindPanelClicks(panels, handleGuess);
  const crosshair = new KeyboardCrosshair($('#panel-b'));
  const magnifier = new MagnifierLens(panels);
  const magnifierButton = $('#magnifier-button');
  const toggleMagnifier = () => {
    magnifier.setEnabled(!magnifier.enabled);
    magnifierButton.classList.toggle('is-on', magnifier.enabled);
    showToast(magnifier.enabled ? 'Magnifier on — hover a picture.' : 'Magnifier off.', 'info');
  };
  magnifierButton.addEventListener('click', toggleMagnifier);
  bindKeyboard({
    crosshair,
    onGuess: handleGuess,
    onHint: handleHint,
    onPause: () => togglePause(),
    onMagnifier: toggleMagnifier,
  });
  panels.forEach((panel) => panel.addEventListener('pointerdown', () => crosshair.hide()));

  if (!applyDemoState()) showScreen('screen-title');
}

boot();
