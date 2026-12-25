import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  SAKURA_FAR_SVG,
  SAKURA_MID_SVG,
  SAKURA_FG_SVG,
} from '../assets/scene-art.js';
import { renderCouple } from '../assets/characters.js';
import { mountSakuraPetals } from '../lib/particles.js';

export function setupScene2(content, { reducedMotion, isMobile }) {
  document.getElementById('s2-eyebrow').textContent = content.scenes.sakura.eyebrow;
  document.getElementById('s2-headline').textContent = content.scenes.sakura.headline;
  document.getElementById('s2-sub').textContent = content.scenes.sakura.sub;

  document.getElementById('sakura-far-svg').innerHTML = SAKURA_FAR_SVG;
  document.getElementById('sakura-mid-svg').innerHTML = SAKURA_MID_SVG;
  document.getElementById('sakura-fg-svg').innerHTML = SAKURA_FG_SVG;

  const chibiEl = document.getElementById('chibi-s2');
  chibiEl.innerHTML = renderCouple({ pose: 'walk', idPrefix: 's2' });

  let petalsHandle = null;
  let petalsLoading = false;

  const ensurePetals = async () => {
    if (reducedMotion || petalsHandle || petalsLoading) return;
    petalsLoading = true;
    petalsHandle = await mountSakuraPetals('petals-canvas', { isMobile });
    petalsLoading = false;
  };

  const setParticlesActive = (active) => {
    if (!petalsHandle) {
      if (active) ensurePetals();
      return;
    }
    if (active) petalsHandle.play();
    else petalsHandle.pause();
  };

  const section = document.getElementById('scene-2');
  const skyLayer = document.getElementById('s2-sky');
  const farLayer = document.getElementById('s2-far');
  const midLayer = document.getElementById('s2-mid');
  const fgLayer = document.getElementById('s2-fg');
  const copyEl = document.getElementById('s2-copy');
  const veilEl = document.getElementById('s2-veil');

  if (reducedMotion) {
    ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => setParticlesActive(self.isActive),
    });
    return;
  }

  // Soft lazy-preload as Scene 2 approaches
  ScrollTrigger.create({
    trigger: section,
    start: 'top 140%',
    end: 'bottom top',
    onEnter: () => setParticlesActive(true),
    onEnterBack: () => setParticlesActive(true),
    onLeave: () => setParticlesActive(false),
    onLeaveBack: () => setParticlesActive(false),
  });

  // Pinned parallax walk down the sakura path
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: '+=145%',
      pin: true,
      scrub: 0.65,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onToggle: (self) => setParticlesActive(self.isActive),
    },
  });

  // Start slightly drifted so arriving through the Torii mist feels seamless
  tl.fromTo(
    copyEl,
    { opacity: 0.25, y: 24 },
    { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' },
    0
  )
    .to(skyLayer, { yPercent: -5, scale: 1.04, duration: 1, ease: 'none' }, 0)
    .to(farLayer, { yPercent: 6, scale: 1.1, duration: 1, ease: 'none' }, 0)
    .to(midLayer, { yPercent: 10, scale: 1.24, duration: 1, ease: 'none' }, 0)
    .to(fgLayer, { yPercent: -14, scale: 1.38, duration: 1, ease: 'none' }, 0)
    .fromTo(
      chibiEl,
      { yPercent: 16, scale: 1.08 },
      { yPercent: -26, scale: 0.84, duration: 0.9, ease: 'power1.inOut' },
      0
    )
    // Gentle dusky dissolve preparing for the Tokyo night train (no blinding whiteout!)
    .to(copyEl, { opacity: 0, y: -22, duration: 0.22, ease: 'power1.in' }, 0.74)
    .to(veilEl, { opacity: 0.78, duration: 0.26, ease: 'power2.inOut' }, 0.74);

  return { setParticlesActive };
}
