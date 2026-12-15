// ui.js — DOM rendering for Twin Postcards: HUD, counter, progress dots,
// markers, toasts, the level-select map and the win / game-over dialogs.

import { LEVELS, renderSceneSvg } from './scenes.js';
import { counterText, formatClock, scoreBreakdown, starRating } from './game-logic.js';

export const $ = (selector) => document.querySelector(selector);

export function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach((el) => {
    el.classList.toggle('is-active', el.id === screenId);
  });
}

export function renderPanels(level) {
  $('#panel-a .picture').innerHTML = renderSceneSvg(level, 'A');
  $('#panel-b .picture').innerHTML = renderSceneSvg(level, 'B');
  $('#panel-a .marker-layer').innerHTML = '';
  $('#panel-b .marker-layer').innerHTML = '';
  $('#level-name').textContent = level.name;
  $('#level-place').textContent = level.place;
}

export function markerMarkup(diff, fresh = false) {
  const left = (diff.x / 800) * 100;
  const top = (diff.y / 560) * 100;
  const size = (diff.r * 2.15 / 800) * 100;
  return `<span class="found-ring${fresh ? ' is-fresh' : ''}" style="left:${left}%;top:${top}%;width:${size}%;aspect-ratio:1">`
    + `<span class="found-check">✓</span></span>`;
}

export function paintFoundMarkers(session, freshId = null) {
  const html = session.level.differences
    .filter((diff) => session.foundIds.has(diff.id))
    .map((diff) => markerMarkup(diff, diff.id === freshId))
    .join('');
  $('#panel-a .marker-layer').innerHTML = html;
  $('#panel-b .marker-layer').innerHTML = html;
}

export function paintHintPulse(diff) {
  const left = (diff.x / 800) * 100;
  const top = (diff.y / 560) * 100;
  const html = `<span class="hint-pulse" style="left:${left}%;top:${top}%"></span>`;
  $('#panel-a .hint-layer').innerHTML = html;
  $('#panel-b .hint-layer').innerHTML = html;
  window.setTimeout(() => {
    $('#panel-a .hint-layer').innerHTML = '';
    $('#panel-b .hint-layer').innerHTML = '';
  }, 2600);
}

export function paintWrongMark(panelId, x, y) {
  const layer = $(`#${panelId} .hint-layer`);
  const mark = document.createElement('span');
  mark.className = 'wrong-cross';
  mark.textContent = '✕';
  mark.style.left = `${(x / 800) * 100}%`;
  mark.style.top = `${(y / 560) * 100}%`;
  layer.appendChild(mark);
  window.setTimeout(() => mark.remove(), 750);
  const panel = $(`#${panelId}`);
  panel.classList.remove('is-shaking');
  void panel.offsetWidth;
  panel.classList.add('is-shaking');
}

export function paintHud(session) {
  $('#counter').textContent = counterText(session);
  $('#score-value').textContent = session.score.toLocaleString('en-US');
  $('#combo-value').textContent = session.combo > 1 ? `Combo x${session.combo}` : '';
  $('#lives').innerHTML = Array.from({ length: session.difficulty.lives }, (_, i) =>
    `<span class="heart${i < session.lives ? '' : ' is-lost'}">♥</span>`).join('');
  $('#hint-count').textContent = String(session.hintsLeft);
  $('#hint-button').disabled = session.hintsLeft <= 0 || session.status !== 'playing';
  const dots = session.level.differences.map((diff) =>
    `<span class="progress-dot${session.foundIds.has(diff.id) ? ' is-found' : ''}"></span>`).join('');
  $('#progress-dots').innerHTML = dots;
  paintTimer(session);
}

export function paintTimer(session) {
  const wrap = $('#timer-wrap');
  if (session.difficulty.seconds === 0) {
    $('#timer-value').textContent = formatClock(session.secondsPlayed);
    $('#timer-bar').style.width = '100%';
    wrap.classList.remove('is-low');
    return;
  }
  $('#timer-value').textContent = formatClock(session.secondsLeft);
  const fraction = session.secondsLeft / session.difficulty.seconds;
  $('#timer-bar').style.width = `${Math.max(0, fraction * 100)}%`;
  wrap.classList.toggle('is-low', session.secondsLeft <= 30 && session.status === 'playing');
}

let toastTimer = null;
export function showToast(message, tone = 'info') {
  const toast = $('#toast');
  toast.textContent = message;
  toast.className = `toast is-visible tone-${tone}`;
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
}

export function floatScore(panelId, x, y, text) {
  const layer = $(`#${panelId} .hint-layer`);
  const bubble = document.createElement('span');
  bubble.className = 'score-bubble';
  bubble.textContent = text;
  bubble.style.left = `${(x / 800) * 100}%`;
  bubble.style.top = `${(y / 560) * 100}%`;
  layer.appendChild(bubble);
  window.setTimeout(() => bubble.remove(), 1250);
}

export function starsMarkup(count, big = false) {
  return `<span class="stars${big ? ' stars-big' : ''}">`
    + [1, 2, 3].map((n) => `<span class="star${n <= count ? ' is-earned' : ''}">★</span>`).join('')
    + '</span>';
}

export function renderLevelMap(progress, onPick) {
  const map = $('#level-map');
  map.innerHTML = LEVELS.map((level, index) => {
    const record = progress[level.id] || {};
    const unlocked = index === 0 || Boolean(progress[LEVELS[index - 1].id]?.stars);
    const thumb = renderSceneSvg(level, 'A');
    return `<button type="button" class="level-card${unlocked ? '' : ' is-locked'}" data-level="${index}" ${unlocked ? '' : 'disabled'}>`
      + `<span class="level-thumb">${thumb}${unlocked ? '' : '<span class="lock-badge">🔒</span>'}</span>`
      + `<span class="level-card-place">${level.place}</span>`
      + `<span class="level-card-name">${level.name}</span>`
      + `<span class="level-card-meta">${level.differences.length} differences`
      + `${record.bestScore ? ` · best ${record.bestScore.toLocaleString('en-US')}` : ''}</span>`
      + starsMarkup(record.stars || 0)
      + '</button>';
  }).join('');
  map.querySelectorAll('.level-card:not(.is-locked)').forEach((card) => {
    card.addEventListener('click', () => onPick(Number(card.dataset.level)));
  });
  const totalStars = LEVELS.reduce((sum, level) => sum + (progress[level.id]?.stars || 0), 0);
  $('#map-stars').textContent = `${totalStars} / ${LEVELS.length * 3} stars`;
}

export function showEndDialog(session, { isLastLevel }) {
  const won = session.status === 'won';
  $('#end-title').textContent = won ? 'Postcard complete!' : 'Out of time…';
  $('#end-subtitle').textContent = won
    ? `${session.level.name} — every difference found.`
    : `${session.level.name} — ${session.level.differences.length - session.foundIds.size} still hiding.`;
  $('#end-stars').innerHTML = won ? starsMarkup(starRating(session), true) : '';
  $('#end-breakdown').innerHTML = scoreBreakdown(session)
    .map((row) => `<div class="breakdown-row"><span>${row.label}</span><strong>${row.value}</strong></div>`)
    .join('');
  $('#next-level-button').style.display = won && !isLastLevel ? '' : 'none';
  $('#end-dialog').classList.add('is-open');
}

export function hideEndDialog() {
  $('#end-dialog').classList.remove('is-open');
}

export function setPausedOverlay(paused) {
  $('#pause-overlay').classList.toggle('is-open', paused);
}
