// game-logic.js — pure rules for Twin Postcards: difficulties, sessions,
// guessing, combo scoring, hints, timers and star ratings. No DOM here, so
// the rules read on their own in the source outline.

export const DIFFICULTIES = {
  relaxed: {
    id: 'relaxed', label: 'Relaxed', seconds: 0, lives: 5, hints: 5,
    clickScale: 1.15, blurb: 'No clock. Five hearts, five hints.',
  },
  timed: {
    id: 'timed', label: 'Timed', seconds: 180, lives: 3, hints: 3,
    clickScale: 1, blurb: 'Three minutes, three hearts, three hints.',
  },
  expert: {
    id: 'expert', label: 'Expert', seconds: 120, lives: 2, hints: 2,
    clickScale: 0.82, blurb: 'Two minutes, two hearts, sharper eyes.',
  },
};

export const POINTS_PER_FIND = 100;
export const COMBO_BONUS_STEP = 25;
export const WRONG_CLICK_PENALTY = 30;
export const HINT_COST = 50;
export const TIME_BONUS_PER_SECOND = 4;

export function createSession(level, difficultyId = 'timed') {
  const difficulty = DIFFICULTIES[difficultyId] || DIFFICULTIES.timed;
  return {
    level,
    difficulty,
    foundIds: new Set(),
    lives: difficulty.lives,
    hintsLeft: difficulty.hints,
    score: 0,
    combo: 0,
    bestCombo: 0,
    mistakes: 0,
    hintsUsed: 0,
    secondsLeft: difficulty.seconds,
    secondsPlayed: 0,
    status: 'playing', // playing | won | lost | paused
  };
}

export function differencesRemaining(session) {
  return session.level.differences.length - session.foundIds.size;
}

export function counterText(session) {
  const total = session.level.differences.length;
  const found = session.foundIds.size;
  const remain = total - found;
  return `${found} of ${total} found · ${remain} remain${remain === 1 ? 's' : ''}`;
}

export function findDifferenceAt(session, x, y) {
  const scale = session.difficulty.clickScale;
  let best = null;
  let bestDistance = Infinity;
  for (const diff of session.level.differences) {
    if (session.foundIds.has(diff.id)) continue;
    const distance = Math.hypot(x - diff.x, y - diff.y);
    if (distance <= diff.r * scale && distance < bestDistance) {
      best = diff;
      bestDistance = distance;
    }
  }
  return best;
}

export function applyGuess(session, x, y) {
  if (session.status !== 'playing') return { outcome: 'ignored' };
  const diff = findDifferenceAt(session, x, y);
  if (!diff) {
    session.combo = 0;
    session.mistakes += 1;
    session.lives -= 1;
    session.score = Math.max(0, session.score - WRONG_CLICK_PENALTY);
    if (session.lives <= 0) session.status = 'lost';
    return { outcome: 'wrong', livesLeft: session.lives, status: session.status };
  }
  session.foundIds.add(diff.id);
  session.combo += 1;
  session.bestCombo = Math.max(session.bestCombo, session.combo);
  const points = POINTS_PER_FIND + (session.combo - 1) * COMBO_BONUS_STEP;
  session.score += points;
  const won = differencesRemaining(session) === 0;
  if (won) {
    session.status = 'won';
    session.score += session.secondsLeft * TIME_BONUS_PER_SECOND;
  }
  return {
    outcome: 'found', diff, points, combo: session.combo,
    remaining: differencesRemaining(session), status: session.status,
  };
}

export function useHint(session) {
  if (session.status !== 'playing' || session.hintsLeft <= 0) return null;
  const unfound = session.level.differences.filter((d) => !session.foundIds.has(d.id));
  if (unfound.length === 0) return null;
  session.hintsLeft -= 1;
  session.hintsUsed += 1;
  session.combo = 0;
  session.score = Math.max(0, session.score - HINT_COST);
  // Hint the difference nearest the middle of the picture: fair, not free.
  return unfound.sort((a, b) =>
    Math.hypot(a.x - 400, a.y - 280) - Math.hypot(b.x - 400, b.y - 280))[0];
}

export function tickSessionClock(session, elapsedSeconds) {
  if (session.status !== 'playing') return session.status;
  session.secondsPlayed += elapsedSeconds;
  if (session.difficulty.seconds > 0) {
    session.secondsLeft = Math.max(0, session.secondsLeft - elapsedSeconds);
    if (session.secondsLeft <= 0 && differencesRemaining(session) > 0) {
      session.status = 'lost';
    }
  }
  return session.status;
}

export function starRating(session) {
  if (session.status !== 'won') return 0;
  let stars = 1;
  if (session.mistakes <= 2) stars += 1;
  if (session.hintsUsed === 0 && session.mistakes <= 1) stars += 1;
  return Math.min(3, stars);
}

export function formatClock(totalSeconds) {
  const whole = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(whole / 60);
  const seconds = whole % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}

export function scoreBreakdown(session) {
  return [
    { label: 'Differences found', value: `${session.foundIds.size} / ${session.level.differences.length}` },
    { label: 'Best combo', value: `x${Math.max(1, session.bestCombo)}` },
    { label: 'Mistakes', value: String(session.mistakes) },
    { label: 'Hints used', value: String(session.hintsUsed) },
    { label: 'Time', value: formatClock(session.secondsPlayed) },
    { label: 'Score', value: session.score.toLocaleString('en-US') },
  ];
}
