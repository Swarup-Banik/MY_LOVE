import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { CONTENT } from './content.js';
import { initAudio } from './lib/audio.js';
import { initTrainProgress } from './lib/progress.js';
import { setupScene1 } from './scenes/scene1-torii.js';
import { setupScene2 } from './scenes/scene2-sakura.js';
import { setupScene3 } from './scenes/scene3-train.js';
import { setupScene4 } from './scenes/scene4-lanterns.js';
import { setupScene5 } from './scenes/scene5-fuji.js';
import { setupScene6 } from './scenes/scene6-surprise.js';

gsap.registerPlugin(ScrollTrigger);

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = window.innerWidth < 768;

// Hydrate loader & HUD labels from content.js
document.title = CONTENT.title;
document.getElementById('hud-brand').textContent = `${CONTENT.recipient} · ${CONTENT.sender}`;
document.getElementById('loader-eyebrow').textContent = CONTENT.loading.eyebrow;
document.getElementById('loader-title').textContent = `For ${CONTENT.recipient}`;
document.getElementById('loader-caption').textContent = CONTENT.loading.caption;

const loaderBar = document.getElementById('loader-bar');
const setLoaderProgress = (ratio) => {
  if (loaderBar) loaderBar.style.transform = `scaleX(${Math.max(0.08, Math.min(1, ratio))})`;
};

// Smooth scroll with Lenis synced to GSAP ScrollTrigger
let lenis = null;
if (!reducedMotion) {
  lenis = new Lenis({
    duration: 1.08,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.15,
  });

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

const scrollToTarget = (selector) => {
  if (selector === 'top') {
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    return;
  }
  const target = document.querySelector(selector);
  if (!target) return;
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.25 });
  } else {
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  }
};

// Build all 6 scenes
setLoaderProgress(0.2);
setupScene1(CONTENT, { reducedMotion, isMobile });
setLoaderProgress(0.38);
setupScene2(CONTENT, { reducedMotion, isMobile });
setLoaderProgress(0.56);
setupScene3(CONTENT, { reducedMotion, isMobile });
setLoaderProgress(0.72);
setupScene4(CONTENT, { reducedMotion, isMobile });
setLoaderProgress(0.84);
setupScene5(CONTENT, { reducedMotion, isMobile });
setLoaderProgress(0.92);
setupScene6(CONTENT, {
  reducedMotion,
  isMobile,
  onReplay: () => scrollToTarget('top'),
});

// Audio toggle (off by default, plays /public/music.mp3 if present)
initAudio(CONTENT);

// Train-line progress indicator for all 6 stops
const progressUI = initTrainProgress(CONTENT.stops, scrollToTarget);

ScrollTrigger.create({
  start: 0,
  end: 'max',
  onUpdate: (self) => progressUI.update(self.progress),
});

// Refresh ScrollTrigger once fonts finish loading & dismiss loader cleanly
const finishLoading = () => {
  setLoaderProgress(1);
  ScrollTrigger.refresh();
  setTimeout(() => {
    document.getElementById('loader')?.classList.add('is-done');
  }, reducedMotion ? 80 : 320);
};

if (document.fonts && document.fonts.ready) {
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(finishLoading);
} else {
  window.addEventListener('load', finishLoading, { once: true });
}
