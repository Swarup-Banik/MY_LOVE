import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FINALE_HORIZON_SVG } from '../assets/scene-art.js';
import { renderCouple } from '../assets/characters.js';
import { burstEnvelopeOpen, mountFireworks } from '../lib/effects.js';

export function setupScene6(content, { reducedMotion, isMobile, onReplay }) {
  document.getElementById('s6-eyebrow').textContent = content.scenes.surprise.eyebrow;
  document.getElementById('s6-prompt').textContent = content.scenes.surprise.prompt;
  document.getElementById('s6-signature').textContent = content.scenes.surprise.signature;
  document.getElementById('s6-replay-label').textContent = content.scenes.surprise.replay;

  document.getElementById('finale-horizon-svg').innerHTML = FINALE_HORIZON_SVG;

  const chibiEl = document.getElementById('chibi-s6');
  chibiEl.innerHTML = renderCouple({ pose: 'hold-hands', idPrefix: 's6' });

  const section = document.getElementById('scene-6');
  const envelopeStage = document.getElementById('envelope-stage');
  const envelope = document.getElementById('envelope-card');
  const sealBtn = document.getElementById('seal-hold-btn');
  const ringCircle = document.getElementById('seal-ring-progress');
  const promptEl = document.getElementById('s6-prompt');
  const letterStage = document.getElementById('letter-stage');
  const letterBody = document.getElementById('letter-body');
  const skipBtn = document.getElementById('letter-skip-btn');
  const replayBtn = document.getElementById('replay-btn');
  const fireworksHost = document.getElementById('fireworks-canvas');

  const CIRCUMFERENCE = 2 * Math.PI * 34; // r=34
  if (ringCircle) {
    ringCircle.style.strokeDasharray = `${CIRCUMFERENCE}`;
    ringCircle.style.strokeDashoffset = `${CIRCUMFERENCE}`;
  }

  let isOpened = false;
  let holdRAF = null;
  let holdStart = 0;
  let holdProgress = 0;
  const HOLD_DURATION = 1050; // ms
  let fireworksInstance = null;
  let fireworksActive = false;
  let typeTimer = null;
  const fullLetter = content.scenes.surprise.letter.trim();

  const stopTypewriter = () => {
    if (typeTimer) {
      clearInterval(typeTimer);
      typeTimer = null;
    }
  };

  const renderFullLetter = () => {
    stopTypewriter();
    letterBody.textContent = fullLetter;
    letterBody.classList.add('is-done');
    skipBtn.hidden = true;
    replayBtn.classList.add('is-ready');
  };

  const startTypewriter = () => {
    stopTypewriter();
    letterBody.textContent = '';
    letterBody.classList.remove('is-done');
    if (reducedMotion) {
      renderFullLetter();
      return;
    }
    skipBtn.hidden = false;
    let i = 0;
    const step = 2; // smooth, brisk reading pace
    typeTimer = setInterval(() => {
      i += step;
      if (i >= fullLetter.length) {
        renderFullLetter();
      } else {
        letterBody.textContent = fullLetter.slice(0, i);
      }
    }, 26);
  };

  const startFireworks = async () => {
    if (reducedMotion || fireworksActive) return;
    if (!fireworksInstance) {
      fireworksInstance = await mountFireworks(fireworksHost, { isMobile });
    }
    if (fireworksInstance) {
      fireworksInstance.start();
      fireworksActive = true;
    }
  };

  const pauseFireworks = () => {
    if (fireworksInstance && fireworksActive) {
      fireworksInstance.pause();
      fireworksActive = false;
    }
  };

  // Keep fireworks paused whenever Scene 6 is off screen
  ScrollTrigger.create({
    trigger: section,
    start: 'top 80%',
    end: 'bottom top',
    onToggle: (self) => {
      if (isOpened && self.isActive) startFireworks();
      else if (!self.isActive) pauseFireworks();
    },
  });

  const openEnvelope = async () => {
    if (isOpened) return;
    isOpened = true;
    cancelHold(true);
    sealBtn.setAttribute('aria-disabled', 'true');
    if (navigator.vibrate) navigator.vibrate([18, 28, 32]);

    envelope.classList.add('is-open');
    promptEl.textContent = '';
    burstEnvelopeOpen(isMobile);

    // Launch fireworks right as the flap unfolds
    startFireworks();

    setTimeout(() => {
      envelopeStage.classList.add('is-dismissed');
      letterStage.classList.add('is-visible');
      letterStage.setAttribute('aria-hidden', 'false');
      startTypewriter();
    }, reducedMotion ? 80 : 720);
  };

  const updateRing = (p) => {
    const offset = CIRCUMFERENCE * (1 - p);
    if (ringCircle) ringCircle.style.strokeDashoffset = `${offset}`;
    envelope.style.setProperty('--hold', String(p));
  };

  const tickHold = (now) => {
    if (isOpened) return;
    holdProgress = Math.min(1, (now - holdStart) / HOLD_DURATION);
    updateRing(holdProgress);
    if (holdProgress >= 1) {
      openEnvelope();
      return;
    }
    holdRAF = requestAnimationFrame(tickHold);
  };

  const startHold = (e) => {
    if (isOpened) return;
    if (e.type === 'keydown' && e.key !== ' ' && e.key !== 'Enter') return;
    if (e.type === 'keydown') e.preventDefault();
    if (holdRAF) return;
    promptEl.textContent = content.scenes.surprise.holding;
    sealBtn.classList.add('is-holding');
    holdStart = performance.now() - holdProgress * HOLD_DURATION;
    holdRAF = requestAnimationFrame(tickHold);
  };

  const cancelHold = (complete = false) => {
    if (holdRAF) {
      cancelAnimationFrame(holdRAF);
      holdRAF = null;
    }
    sealBtn.classList.remove('is-holding');
    if (!complete && !isOpened) {
      holdProgress = 0;
      updateRing(0);
      promptEl.textContent = content.scenes.surprise.prompt;
    }
  };

  sealBtn.addEventListener('pointerdown', startHold);
  window.addEventListener('pointerup', () => cancelHold(false));
  window.addEventListener('pointercancel', () => cancelHold(false));
  sealBtn.addEventListener('keydown', startHold);
  sealBtn.addEventListener('keyup', (e) => {
    if (e.key === ' ' || e.key === 'Enter') cancelHold(false);
  });

  skipBtn.addEventListener('click', renderFullLetter);

  const resetSurprise = () => {
    stopTypewriter();
    pauseFireworks();
    isOpened = false;
    holdProgress = 0;
    updateRing(0);
    sealBtn.removeAttribute('aria-disabled');
    envelope.classList.remove('is-open');
    envelopeStage.classList.remove('is-dismissed');
    letterStage.classList.remove('is-visible');
    letterStage.setAttribute('aria-hidden', 'true');
    letterBody.textContent = '';
    letterBody.classList.remove('is-done');
    skipBtn.hidden = true;
    replayBtn.classList.remove('is-ready');
    promptEl.textContent = content.scenes.surprise.prompt;
  };

  replayBtn.addEventListener('click', () => {
    if (onReplay) onReplay();
    setTimeout(resetSurprise, 900);
  });

  return { resetSurprise, pauseFireworks };
}
