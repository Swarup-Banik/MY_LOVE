/**
 * Unified Fixed-Stage World Controller (GSAP Observer + WebGL/Canvas Transitions)
 * Replaces page scrolling with one full-screen stacked world stage where each
 * swipe/wheel/arrow plays one complete ~1.4s cinematic world-to-world transition.
 */
import { gsap } from 'gsap';
import { Observer } from 'gsap/Observer';
import { createTransitionFX } from './transition-shader.js';
import { decorateTypographyAll, playSceneTypography, clearSceneTypography } from './typography.js';
import './stage.css';

gsap.registerPlugin(Observer);

// Signature transition choreography per world boundary (index = from -> from+1)
const TRANSITIONS = [
  { type: 'torii-fly', tint: [0.95, 0.78, 0.86] },       // 0 -> 1 Torii -> Sakura
  { type: 'sakura-swirl', tint: [0.98, 0.76, 0.85] },    // 1 -> 2 Sakura -> Tokyo Train
  { type: 'train-tunnel', tint: [0.06, 0.08, 0.18] },    // 2 -> 3 Tokyo Train -> Lanterns
  { type: 'lantern-glow', tint: [1.0, 0.78, 0.46] },     // 3 -> 4 Lanterns -> Fuji
  { type: 'moon-zoom', tint: [0.92, 0.96, 0.88] },       // 4 -> 5 Fuji -> Bamboo
  { type: 'ink-brush', tint: [0.07, 0.10, 0.22] },       // 5 -> 6 Bamboo -> Rain in Kyoto
  { type: 'water-ripple', tint: [0.32, 0.54, 0.76] },    // 6 -> 7 Kyoto -> Snowy Onsen
  { type: 'lantern-glow', tint: [1.0, 0.72, 0.58] },     // 7 -> 8 Onsen -> Seaside Sunset
  { type: 'water-ripple', tint: [0.16, 0.42, 0.46] },    // 8 -> 9 Sunset -> Firefly Valley
  { type: 'moon-zoom', tint: [0.98, 0.76, 0.48] },       // 9 -> 10 Fireflies -> Autumn Temple
  { type: 'ink-brush', tint: [0.46, 0.12, 0.12] },       // 10 -> 11 Autumn -> Summer Festival
  { type: 'sakura-swirl', tint: [0.82, 0.68, 0.96] },    // 11 -> 12 Festival -> Wisteria
  { type: 'train-tunnel', tint: [0.10, 0.14, 0.34] },    // 12 -> 13 Wisteria -> Sky of Stars
  { type: 'moon-zoom', tint: [0.96, 0.84, 0.88] },       // 13 -> 14 Sky of Stars -> Envelope Finale
];

function preloadUpcomingWebP(sections, currentIdx) {
  const isPortrait = window.matchMedia('(orientation: portrait)').matches;
  const suffix = isPortrait ? 'portrait' : 'landscape';
  [currentIdx + 1, currentIdx + 2, currentIdx - 1].forEach((idx) => {
    const sec = sections[idx];
    if (!sec) return;
    const img = sec.querySelector('img.ex-bg-img');
    if (img) {
      img.loading = 'eager';
      if (img.dataset[`preload_${suffix}`]) return;
      img.dataset[`preload_${suffix}`] = '1';
      const src = sec.querySelector(`source[media*="portrait"]`)?.getAttribute('srcset');
      const target = isPortrait && src ? src : img.getAttribute('src');
      if (target) {
        const pre = new Image();
        pre.decoding = 'async';
        pre.src = target;
      }
    }
  });
}

function getRevealTargets(section) {
  const lines = section.querySelectorAll('.ex-line');
  if (lines.length) return lines;
  return section.querySelectorAll('.scene-copy, .scroll-cue');
}

function hideText(section) {
  section.classList.remove('text-shown');
  clearSceneTypography(section);
  const targets = getRevealTargets(section);
  if (targets.length) {
    gsap.killTweensOf(targets);
    gsap.set(targets, { opacity: 0, y: 18 });
  }
}

function revealText(section, reducedMotion) {
  if (playSceneTypography(section, reducedMotion)) return;
  section.classList.add('text-shown');
  const targets = getRevealTargets(section);
  if (!targets.length) return;
  gsap.killTweensOf(targets);
  if (reducedMotion) {
    gsap.set(targets, { opacity: 1, y: 0, clearProps: 'transform,opacity' });
    return;
  }
  gsap.fromTo(
    targets,
    { opacity: 0, y: 22 },
    {
      opacity: 1,
      y: 0,
      duration: 0.72,
      stagger: 0.12,
      ease: 'power3.out',
      clearProps: 'transform',
    }
  );
}

export function createStageController({
  sceneIds,
  reducedMotion,
  progressUI,
  hooks = {},
}) {
  document.documentElement.classList.add('stage-mode');
  document.body.classList.add('stage-mode');

  const film = document.getElementById('film');
  film.classList.add('stage-film');

  const sections = sceneIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const fx = createTransitionFX();
  let currentIdx = 0;
  let isTransitioning = false;
  let activeTl = null;
  const DURATION = reducedMotion ? 0.45 : 1.4;

  // Initial visibility: only World 0 visible, all others hidden on stack
  sections.forEach((sec, idx) => {
    sec.classList.toggle('is-current', idx === 0);
    sec.classList.remove('is-entering', 'is-leaving');
    if (idx === 0) {
      gsap.set(sec, { opacity: 1, scale: 1, xPercent: 0, yPercent: 0, clearProps: 'transform' });
    } else {
      gsap.set(sec, { opacity: 0 });
      hideText(sec);
    }
  });

  const syncProgress = (idx) => {
    const p = sections.length > 1 ? idx / (sections.length - 1) : 0;
    if (progressUI && progressUI.update) progressUI.update(p, idx);
    preloadUpcomingWebP(sections, idx);
  };

  // Optional tiny floating "next world" button for clarity on desktop/mobile
  const nextBtn = document.createElement('button');
  nextBtn.type = 'button';
  nextBtn.className = 'stage-hint-btn';
  nextBtn.setAttribute('aria-label', 'Next scene');
  nextBtn.title = 'Next scene';
  nextBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
  document.body.appendChild(nextBtn);

  const syncNextBtn = () => {
    nextBtn.hidden = currentIdx >= sections.length - 1;
  };

  const resetSceneTransforms = (sec) => {
    gsap.set(sec, { clearProps: 'transform,filter' });
    const gate = sec.querySelector('#torii-gate-layer');
    if (gate) gsap.set(gate, { clearProps: 'transform,opacity' });
    const portal = sec.querySelector('#torii-portal');
    if (portal) gsap.set(portal, { opacity: 0 });
    const chibis = sec.querySelector('.chibi-stage');
    if (chibis) gsap.set(chibis, { clearProps: 'transform,opacity' });
  };

  const finishTransition = (fromIdx, toIdx, direction = 1) => {
    const fromSec = sections[fromIdx];
    const toSec = sections[toIdx];

    if (fromSec && fromSec !== toSec) {
      fromSec.classList.remove('is-current', 'is-leaving', 'is-entering', 'text-shown');
      gsap.set(fromSec, { opacity: 0 });
      resetSceneTransforms(fromSec);
      hooks[fromSec.id]?.onLeave?.();
    }

    toSec.classList.remove('is-entering', 'is-leaving');
    toSec.classList.add('is-current');
    gsap.set(toSec, { opacity: 1, scale: 1, xPercent: 0, yPercent: 0, clearProps: 'transform,filter' });
    currentIdx = toIdx;
    isTransitioning = false;
    fx.clear();
    syncProgress(toIdx);
    syncNextBtn();

    // Activate scene ambience + reveal text ONLY after arrival!
    hooks[toSec.id]?.onEnter?.({ reducedMotion, direction });
    revealText(toSec, reducedMotion);
  };

  const goTo = (targetIdx, { forceInstant = false, bypassStep = false } = {}) => {
    const toIdx = Math.max(0, Math.min(sections.length - 1, targetIdx));
    if (toIdx === currentIdx || isTransitioning) return;

    const fromIdx = currentIdx;
    const fromSec = sections[fromIdx];
    const toSec = sections[toIdx];
    const direction = toIdx > fromIdx ? 1 : -1;

    // Allow a scene (e.g., Tokyo Memories) to step internally before leaving the scene!
    if (!bypassStep && !forceInstant && Math.abs(toIdx - fromIdx) === 1) {
      const consumed = hooks[fromSec.id]?.onStep?.(direction);
      if (consumed) return;
    }

    // Pick signature transition matching boundary (adjacent uses exact pair, jump uses target's entry transition)
    const boundaryIdx = direction === 1 ? Math.min(fromIdx, TRANSITIONS.length - 1) : Math.max(0, toIdx);
    const meta = TRANSITIONS[Math.max(0, Math.min(TRANSITIONS.length - 1, boundaryIdx))];

    if (forceInstant) {
      finishTransition(fromIdx, toIdx, direction);
      return;
    }

    isTransitioning = true;
    hideText(fromSec);
    hideText(toSec);
    hooks[fromSec.id]?.onTransitionOut?.();

    fromSec.classList.add('is-leaving');
    toSec.classList.add('is-entering');
    gsap.set(toSec, { opacity: 0 });

    if (activeTl) activeTl.kill();

    if (reducedMotion) {
      activeTl = gsap.timeline({
        onComplete: () => finishTransition(fromIdx, toIdx, direction),
      });
      activeTl
        .to(fromSec, { opacity: 0, duration: DURATION, ease: 'power1.inOut' }, 0)
        .fromTo(toSec, { opacity: 0 }, { opacity: 1, duration: DURATION, ease: 'power1.inOut' }, 0);
      return;
    }

    const proxy = { p: 0 };
    activeTl = gsap.timeline({
      onComplete: () => finishTransition(fromIdx, toIdx, direction),
    });

    // Drive synchronized WebGL / 2D shader overlay
    activeTl.to(
      proxy,
      {
        p: 1,
        duration: DURATION,
        ease: 'power2.inOut',
        onUpdate: () => fx.render(meta.type, proxy.p, { tint: meta.tint, direction }),
      },
      0
    );

    // Story-matched depth zoom choreography (old rushes past camera, new arrives from depth — zero blank frames!)
    if (meta.type === 'torii-fly' && direction === 1) {
      const gate = fromSec.querySelector('#torii-gate-layer');
      const portal = fromSec.querySelector('#torii-portal');
      const chibi = fromSec.querySelector('.chibi-stage');
      if (gate) {
        activeTl.to(gate, { scale: 4.9, yPercent: 8, duration: 1.05, ease: 'power2.in' }, 0);
      }
      if (portal) {
        activeTl.fromTo(portal, { opacity: 0 }, { opacity: 0.9, duration: 0.6, ease: 'power1.inOut' }, 0.25);
      }
      if (chibi) {
        activeTl.to(chibi, { yPercent: -26, scale: 1.35, opacity: 0, duration: 0.62, ease: 'power1.in' }, 0);
      }
      activeTl
        .to(fromSec, { scale: 1.24, opacity: 0, duration: 0.9, ease: 'power2.in' }, 0.42)
        .fromTo(toSec, { opacity: 0, scale: 0.84 }, { opacity: 1, scale: 1, duration: 0.85, ease: 'power2.out' }, 0.5);
    } else if (meta.type === 'train-tunnel') {
      const shiftOut = direction === 1 ? -14 : 14;
      const shiftIn = direction === 1 ? 14 : -14;
      activeTl
        .to(fromSec, { xPercent: shiftOut, scale: 1.18, opacity: 0, duration: 0.72, ease: 'power2.in' }, 0.14)
        .fromTo(toSec, { xPercent: shiftIn, scale: 0.86, opacity: 0 }, { xPercent: 0, scale: 1, opacity: 1, duration: 0.82, ease: 'power2.out' }, 0.52);
    } else if (meta.type === 'ink-brush') {
      const shiftOut = direction === 1 ? -6 : 6;
      const shiftIn = direction === 1 ? 6 : -6;
      activeTl
        .to(fromSec, { xPercent: shiftOut, scale: 1.08, opacity: 0, duration: 0.62, ease: 'power2.in' }, 0.3)
        .fromTo(toSec, { xPercent: shiftIn, scale: 0.92, opacity: 0 }, { xPercent: 0, scale: 1, opacity: 1, duration: 0.74, ease: 'power2.out' }, 0.54);
    } else if (meta.type === 'moon-zoom') {
      activeTl
        .to(fromSec, { scale: direction === 1 ? 2.1 : 0.72, opacity: 0, duration: 0.78, ease: 'power2.in' }, 0.08)
        .fromTo(toSec, { scale: direction === 1 ? 0.72 : 1.55, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.84, ease: 'power2.out' }, 0.52);
    } else {
      // sakura-swirl, lantern-glow, water-ripple
      activeTl
        .to(fromSec, { scale: direction === 1 ? 1.28 : 0.86, opacity: 0, duration: 0.76, ease: 'power2.in' }, 0.18)
        .fromTo(toSec, { scale: direction === 1 ? 0.84 : 1.22, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.84, ease: 'power2.out' }, 0.48);
    }
  };

  // GSAP Observer: 1 gesture (wheel or swipe) = 1 world transition (respects interactive controls!)
  const isInteractiveTarget = (el, evtType) => {
    if (!el || !el.closest) return false;
    // Wheel scrolling should never be trapped on full-screen surprise zones
    // (only respect the welcome loader and scrollable letter container).
    if (evtType === 'wheel') {
      return Boolean(el.closest('#loader, .letter-scroll, .train-progress'));
    }
    return Boolean(
      el.closest('[data-stage-lock], button, a, .hud, .train-progress, .wish-lantern, #seal-hold-btn, .letter-scroll, .train-nav-controls')
    );
  };

  Observer.create({
    type: 'wheel,touch',
    wheelSpeed: -1,
    tolerance: 26,
    preventDefault: false,
    onDown: (self) => {
      if (isInteractiveTarget(self.event?.target, self.event?.type)) return;
      goTo(currentIdx - 1);
    },
    onUp: (self) => {
      if (isInteractiveTarget(self.event?.target, self.event?.type)) return;
      goTo(currentIdx + 1);
    },
  });

  // Keyboard arrows / PageUp / PageDown / Home / End (still work after clicking lanterns or jump dots!)
  window.addEventListener('keydown', (e) => {
    if (e.target && e.target.closest('input, textarea, select, [contenteditable]')) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'PageDown') {
      e.preventDefault();
      goTo(currentIdx + 1);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goTo(currentIdx - 1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goTo(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goTo(sections.length - 1);
    }
  });

  nextBtn.addEventListener('click', () => goTo(currentIdx + 1));

  // Initial reveal after loader clears
  const start = () => {
    decorateTypographyAll();
    syncProgress(0);
    syncNextBtn();
    hooks[sections[0].id]?.onEnter?.({ reducedMotion });
    revealText(sections[0], reducedMotion);
  };

  const jumpToSelector = (selector) => {
    const id = selector.replace('#', '');
    if (id === 'top') {
      goTo(0, { bypassStep: true });
      return;
    }
    const idx = sections.findIndex((s) => s.id === id);
    if (idx !== -1) goTo(idx, { bypassStep: true });
  };

  return {
    start,
    goTo,
    jumpToSelector,
    getCurrentIndex: () => currentIdx,
    getSections: () => sections,
  };
}
