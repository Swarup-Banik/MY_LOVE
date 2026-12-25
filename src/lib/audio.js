/**
 * Background music (/public/music.mp3) + synthesized SFX controller:
 *  - Starts when she taps "Tap to begin our journey" (unlocks iOS/Android audio)
 *  - Fades in smoothly over 3 seconds and loops continuously across all scenes
 *  - Ducks (lowers volume) automatically during surprise sound effects
 *  - Pauses automatically when the tab/app is hidden, resumes smoothly when visible
 *  - Sound On / Off HUD toggle works cleanly anytime
 */
import { setSoundEnabled, registerSfxDuckHandler } from './sfx.js';

const TARGET_VOLUME = 0.78;
const DUCK_VOLUME = 0.22;

export function initAudio(content) {
  const btn = document.getElementById('music-toggle');
  const label = document.getElementById('music-label');
  const audio = document.getElementById('bg-music');
  if (!btn || !audio) return { startFromGesture: async () => {} };

  const desiredSrc = content.music.src;
  if (!audio.getAttribute('src')) {
    audio.setAttribute('src', desiredSrc);
  }
  audio.loop = true;
  audio.preload = 'auto';
  audio.playsInline = true;
  audio.muted = false;
  audio.volume = 0;

  let soundOn = false;
  let journeyStarted = false;
  let needsReload = false;
  let fadeTimer = null;
  let duckTimer = null;
  let retryBound = false;

  const cancelFade = () => {
    if (fadeTimer) {
      clearInterval(fadeTimer);
      fadeTimer = null;
    }
  };

  const rampVolume = (to, durationMs, onDone) => {
    cancelFade();
    const target = Math.max(0, Math.min(1, to));
    const from = audio.volume;
    if (durationMs <= 0) {
      audio.volume = target;
      onDone?.();
      return;
    }
    const start = Date.now();
    fadeTimer = setInterval(() => {
      const k = Math.min(1, (Date.now() - start) / durationMs);
      const ease = 1 - Math.pow(1 - k, 3); // silky ease-out cubic
      audio.volume = Math.max(0, Math.min(1, from + (target - from) * ease));
      if (k >= 1) {
        cancelFade();
        audio.volume = target;
        onDone?.();
      }
    }, 30);
  };

  const syncUI = () => {
    btn.classList.toggle('is-playing', soundOn);
    btn.setAttribute('aria-pressed', String(soundOn));
    const text = soundOn ? content.music.labelOn : content.music.labelOff;
    btn.setAttribute('aria-label', text);
    btn.setAttribute('title', text);
    if (label) label.textContent = soundOn ? 'Sound On' : 'Sound Off';
  };

  audio.addEventListener('error', (e) => {
    needsReload = true;
    console.warn('[audio] Failed to load background music:', desiredSrc, audio.error || e);
  });

  audio.addEventListener('canplay', () => {
    needsReload = false;
  });

  // Lower background music gently while any interactive surprise sound effect plays
  registerSfxDuckHandler((durationMs = 900) => {
    if (!soundOn || audio.paused) return;
    clearTimeout(duckTimer);
    rampVolume(DUCK_VOLUME, 180);
    duckTimer = setTimeout(() => {
      if (soundOn && !document.hidden && !audio.paused) {
        rampVolume(TARGET_VOLUME, 550);
      }
    }, Math.max(300, durationMs));
  });

  const bindNextGestureRetry = () => {
    if (retryBound) return;
    retryBound = true;
    const retry = () => {
      retryBound = false;
      window.removeEventListener('pointerdown', retry, true);
      window.removeEventListener('touchend', retry, true);
      if (soundOn && audio.paused) {
        playWithFade(1200, false);
      }
    };
    window.addEventListener('pointerdown', retry, { capture: true, once: true });
    window.addEventListener('touchend', retry, { capture: true, once: true });
  };

  const playWithFade = async (fadeMs = 2400, startFromQuiet = true) => {
    try {
      if (needsReload || audio.error) {
        audio.setAttribute('src', desiredSrc);
        audio.load();
        needsReload = false;
      }
      audio.muted = false;
      if (startFromQuiet) {
        audio.volume = 0.08;
      }
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        await p;
      }
      rampVolume(TARGET_VOLUME, fadeMs);
      return true;
    } catch (err) {
      console.warn('[audio] Playback blocked or failed:', err);
      bindNextGestureRetry();
      return false;
    }
  };

  const startFromGesture = async () => {
    journeyStarted = true;
    soundOn = true;
    setSoundEnabled(true);
    syncUI();
    await playWithFade(2400, true);
  };

  btn.addEventListener('click', async () => {
    journeyStarted = true;
    soundOn = !soundOn;
    setSoundEnabled(soundOn);
    clearTimeout(duckTimer);

    if (!soundOn) {
      rampVolume(0, 280, () => audio.pause());
    } else {
      await playWithFade(800, audio.paused);
    }
    syncUI();
  });

  // Pause automatically when tab/phone screen is hidden; resume when visible again
  document.addEventListener('visibilitychange', () => {
    if (!journeyStarted || !soundOn) return;
    clearTimeout(duckTimer);
    if (document.hidden) {
      cancelFade();
      audio.pause();
    } else {
      audio.muted = false;
      audio.play().then(() => {
        rampVolume(TARGET_VOLUME, 700);
      }).catch(() => {
        bindNextGestureRetry();
      });
    }
  });

  syncUI();
  return { startFromGesture };
}
