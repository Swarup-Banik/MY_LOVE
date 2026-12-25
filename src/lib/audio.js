/**
 * Background music (/public/music.mp3) + synthesized SFX controller:
 *  - Starts when she taps "Tap to begin our journey" (unlocks iOS/Android audio)
 *  - Fades in smoothly over 3 seconds and loops continuously across all scenes
 *  - Ducks (lowers volume) automatically during surprise sound effects
 *  - Pauses automatically when the tab/app is hidden, resumes smoothly when visible
 *  - Sound On / Off HUD toggle works cleanly anytime
 */
import { setSoundEnabled, registerSfxDuckHandler } from './sfx.js';

const TARGET_VOLUME = 0.48;
const DUCK_VOLUME = 0.14;

export function initAudio(content) {
  const btn = document.getElementById('music-toggle');
  const label = document.getElementById('music-label');
  const audio = document.getElementById('bg-music');
  if (!btn || !audio) return { startFromGesture: async () => {} };

  audio.src = content.music.src;
  audio.loop = true;
  audio.preload = 'auto';
  audio.playsInline = true;
  audio.volume = 0;

  let soundOn = false;
  let journeyStarted = false;
  let musicAvailable = true;
  let fadeRAF = 0;
  let duckTimer = null;

  const cancelFade = () => {
    if (fadeRAF) {
      cancelAnimationFrame(fadeRAF);
      fadeRAF = 0;
    }
  };

  const rampVolume = (to, durationMs, onDone) => {
    cancelFade();
    const from = audio.volume;
    if (durationMs <= 0) {
      audio.volume = Math.max(0, Math.min(1, to));
      onDone?.();
      return;
    }
    const start = performance.now();
    const tick = (now) => {
      const k = Math.min(1, (now - start) / durationMs);
      const ease = 1 - Math.pow(1 - k, 3); // silky ease-out cubic
      audio.volume = Math.max(0, Math.min(1, from + (to - from) * ease));
      if (k < 1) {
        fadeRAF = requestAnimationFrame(tick);
      } else {
        fadeRAF = 0;
        onDone?.();
      }
    };
    fadeRAF = requestAnimationFrame(tick);
  };

  const syncUI = () => {
    btn.classList.toggle('is-playing', soundOn);
    btn.setAttribute('aria-pressed', String(soundOn));
    const text = soundOn ? content.music.labelOn : content.music.labelOff;
    btn.setAttribute('aria-label', text);
    btn.setAttribute('title', text);
    if (label) label.textContent = soundOn ? 'Sound On' : 'Sound Off';
  };

  audio.addEventListener('error', () => {
    musicAvailable = false;
  });

  // Lower background music gently while any interactive surprise sound effect plays
  registerSfxDuckHandler((durationMs = 900) => {
    if (!soundOn || !musicAvailable || audio.paused) return;
    clearTimeout(duckTimer);
    rampVolume(DUCK_VOLUME, 180);
    duckTimer = setTimeout(() => {
      if (soundOn && !document.hidden && !audio.paused) {
        rampVolume(TARGET_VOLUME, 550);
      }
    }, Math.max(300, durationMs));
  });

  const playWithFade = async (fadeMs = 3000) => {
    if (!musicAvailable) return;
    try {
      audio.volume = 0;
      await audio.play();
      rampVolume(TARGET_VOLUME, fadeMs);
    } catch {
      // Missing /music.mp3 or blocked autoplay — gentle SFX remain ready
    }
  };

  const startFromGesture = async () => {
    journeyStarted = true;
    soundOn = true;
    setSoundEnabled(true);
    syncUI();
    await playWithFade(3000);
  };

  btn.addEventListener('click', async () => {
    journeyStarted = true;
    soundOn = !soundOn;
    setSoundEnabled(soundOn);
    clearTimeout(duckTimer);

    if (!soundOn) {
      rampVolume(0, 320, () => audio.pause());
    } else {
      await playWithFade(900);
    }
    syncUI();
  });

  // Pause automatically when tab/phone screen is hidden; resume when visible again
  document.addEventListener('visibilitychange', () => {
    if (!journeyStarted || !soundOn || !musicAvailable) return;
    clearTimeout(duckTimer);
    if (document.hidden) {
      cancelFade();
      audio.pause();
    } else {
      audio.play().then(() => {
        rampVolume(TARGET_VOLUME, 850);
      }).catch(() => {});
    }
  });

  syncUI();
  return { startFromGesture };
}
