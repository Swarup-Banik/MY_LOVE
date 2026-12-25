import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  TORII_FAR_SVG,
  TORII_MID_SVG,
  TORII_GATE_SVG,
  TORII_FG_SVG,
} from '../assets/scene-art.js';
import { renderCouple } from '../assets/characters.js';
import { mountFireflies } from '../lib/particles.js';

export function setupScene1(content, { reducedMotion, isMobile }) {
  // Populate copy from content.js
  document.getElementById('s1-eyebrow').textContent = content.scenes.torii.eyebrow;
  document.getElementById('s1-headline').textContent = content.scenes.torii.headline;
  document.getElementById('s1-sub').textContent = content.scenes.torii.sub;

  // Mount original layered SVG artwork
  document.getElementById('torii-far-svg').innerHTML = TORII_FAR_SVG;
  document.getElementById('torii-mid-svg').innerHTML = TORII_MID_SVG;
  document.getElementById('torii-gate-svg').innerHTML = TORII_GATE_SVG;
  document.getElementById('torii-fg-svg').innerHTML = TORII_FG_SVG;

  // Mount original chibi couple (walking into the gate)
  const chibiEl = document.getElementById('chibi-s1');
  chibiEl.innerHTML = renderCouple({ pose: 'walk', idPrefix: 's1' });

  // Lazy-load tsParticles fireflies only when Scene 1 is active
  let firefliesHandle = null;
  let firefliesLoading = false;

  const ensureFireflies = async () => {
    if (reducedMotion || firefliesHandle || firefliesLoading) return;
    firefliesLoading = true;
    firefliesHandle = await mountFireflies('fireflies-canvas', { isMobile });
    firefliesLoading = false;
  };

  const setParticlesActive = (active) => {
    if (!firefliesHandle) {
      if (active) ensureFireflies();
      return;
    }
    if (active) firefliesHandle.play();
    else firefliesHandle.pause();
  };

  ensureFireflies();

  const section = document.getElementById('scene-1');
  const skyLayer = section.querySelector('.layer-sky');
  const farLayer = section.querySelector('.layer-far');
  const midLayer = section.querySelector('.layer-mid');
  const gateLayer = document.getElementById('torii-gate-layer');
  const fgLayer = section.querySelector('.layer-fg');
  const portalLayer = document.getElementById('torii-portal');
  const portalBloom = portalLayer.querySelector('.portal-bloom');
  const portalPreview = document.getElementById('portal-sakura-preview');
  const copyEl = document.getElementById('s1-copy');
  const cueEl = document.getElementById('s1-cue');

  if (reducedMotion) {
    // Still honor gentle visibility without flying zoom motion
    ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => setParticlesActive(self.isActive),
    });
    return;
  }

  // Gentle opening fade-in for story text (leaves final state fully visible)
  gsap.from([copyEl, cueEl], {
    opacity: 0,
    y: 16,
    duration: 1.0,
    stagger: 0.14,
    ease: 'power2.out',
    delay: 0.15,
    clearProps: 'transform,opacity',
  });

  // Pinned camera choreography: Fly straight THROUGH the Torii gate into Scene 2!
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: '+=190%',
      pin: true,
      scrub: 0.65,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onToggle: (self) => setParticlesActive(self.isActive),
      onLeave: () => setParticlesActive(false),
      onEnterBack: () => setParticlesActive(true),
    },
  });

  // Phase 1 (0 -> 0.25): Gentle parallax approach, copy fades upward
  tl.to(cueEl, { opacity: 0, y: 12, duration: 0.14, ease: 'power1.in' }, 0)
    .to(copyEl, { opacity: 0, y: -38, scale: 0.96, duration: 0.28, ease: 'power2.in' }, 0.04)
    .to(skyLayer, { yPercent: -6, scale: 1.06, duration: 1, ease: 'none' }, 0)
    .to(farLayer, { yPercent: 8, scale: 1.18, duration: 1, ease: 'none' }, 0)
    .to(midLayer, { yPercent: 16, scale: 1.38, duration: 1, ease: 'none' }, 0)
    .to(fgLayer, { yPercent: 28, scale: 1.75, opacity: 0, duration: 0.55, ease: 'power1.in' }, 0.05)

    // Couple steps eagerly toward the Torii archway
    .to(chibiEl, { yPercent: -34, scale: 1.48, duration: 0.55, ease: 'power1.inOut' }, 0)
    .to(chibiEl, { opacity: 0, duration: 0.18, ease: 'power1.in' }, 0.52)

    // Phase 2 (0.12 -> 0.92): Torii gate rushes toward & past camera (fly-through!)
    .to(
      gateLayer,
      {
        scale: isMobile ? 5.6 : 4.8,
        yPercent: isMobile ? 8 : 6,
        duration: 0.86,
        ease: 'power2.in',
      },
      0.08
    )
    .to(gateLayer, { opacity: 0, duration: 0.18, ease: 'power1.in' }, 0.78)

    // Phase 3 (0.34 -> 1): Blush-sakura dawn mist blooms from inside the archway
    .to(portalLayer, { opacity: 1, duration: 0.22, ease: 'power1.out' }, 0.34)
    .to(
      portalBloom,
      {
        scale: 3.1,
        duration: 0.62,
        ease: 'power2.inOut',
      },
      0.34
    )
    .to(portalPreview, { opacity: 1, duration: 0.32, ease: 'power2.inOut' }, 0.66);

  return { setParticlesActive };
}
