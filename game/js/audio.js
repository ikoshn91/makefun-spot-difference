// audio.js — WebAudio sound effects and gentle ambient music for Twin
// Postcards. Everything is synthesised in code: no audio files, no network.
// The context starts on the first user gesture, as browsers require.

let audioContext = null;
let masterGain = null;
let musicTimer = null;
let musicStep = 0;
let soundEnabled = true;

const MUSIC_NOTES = [261.63, 329.63, 392.0, 493.88, 587.33, 493.88, 392.0, 329.63];
const MUSIC_BASS = [130.81, 196.0, 164.81, 196.0];

export function isSoundEnabled() {
  return soundEnabled;
}

export function setSoundEnabled(enabled) {
  soundEnabled = enabled;
  if (masterGain) masterGain.gain.value = enabled ? 0.9 : 0;
  if (!enabled) stopAmbientMusic();
}

export function unlockAudio() {
  if (audioContext) {
    if (audioContext.state === 'suspended') audioContext.resume();
    return audioContext;
  }
  const ContextClass = window.AudioContext || window.webkitAudioContext;
  if (!ContextClass) return null;
  audioContext = new ContextClass();
  masterGain = audioContext.createGain();
  masterGain.gain.value = soundEnabled ? 0.9 : 0;
  masterGain.connect(audioContext.destination);
  return audioContext;
}

function tone({ frequency, duration = 0.18, type = 'sine', volume = 0.16, delay = 0, slideTo = null }) {
  if (!soundEnabled) return;
  const ctx = unlockAudio();
  if (!ctx || !masterGain) return;
  const start = ctx.currentTime + delay;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain).connect(masterGain);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

export function playFoundChime(combo = 1) {
  const lift = Math.min(combo - 1, 6) * 40;
  tone({ frequency: 659.25 + lift, duration: 0.16, type: 'triangle', volume: 0.2 });
  tone({ frequency: 987.77 + lift, duration: 0.24, type: 'triangle', volume: 0.18, delay: 0.07 });
  tone({ frequency: 1318.5 + lift, duration: 0.3, type: 'sine', volume: 0.12, delay: 0.14 });
}

export function playWrongBuzz() {
  tone({ frequency: 196, duration: 0.22, type: 'sawtooth', volume: 0.07, slideTo: 147 });
}

export function playHintSparkle() {
  tone({ frequency: 1567.98, duration: 0.14, type: 'sine', volume: 0.12 });
  tone({ frequency: 2093, duration: 0.2, type: 'sine', volume: 0.1, delay: 0.08 });
}

export function playClickTick() {
  tone({ frequency: 880, duration: 0.06, type: 'triangle', volume: 0.08 });
}

export function playWinFanfare() {
  [523.25, 659.25, 783.99, 1046.5].forEach((frequency, i) => {
    tone({ frequency, duration: 0.34, type: 'triangle', volume: 0.18, delay: i * 0.13 });
  });
  tone({ frequency: 1318.5, duration: 0.55, type: 'sine', volume: 0.14, delay: 0.55 });
}

export function playLoseTone() {
  [392, 329.63, 261.63].forEach((frequency, i) => {
    tone({ frequency, duration: 0.32, type: 'triangle', volume: 0.14, delay: i * 0.16 });
  });
}

export function startAmbientMusic() {
  if (!soundEnabled || musicTimer) return;
  const ctx = unlockAudio();
  if (!ctx) return;
  const playStep = () => {
    const note = MUSIC_NOTES[musicStep % MUSIC_NOTES.length];
    tone({ frequency: note, duration: 0.9, type: 'sine', volume: 0.045 });
    if (musicStep % 2 === 0) {
      tone({ frequency: MUSIC_BASS[(musicStep / 2) % MUSIC_BASS.length], duration: 1.4, type: 'triangle', volume: 0.04 });
    }
    musicStep += 1;
  };
  playStep();
  musicTimer = window.setInterval(playStep, 620);
}

export function stopAmbientMusic() {
  if (musicTimer) window.clearInterval(musicTimer);
  musicTimer = null;
}
