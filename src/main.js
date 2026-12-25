import './style.css';
import './lib/surprises.css';
import { setupExtraScenes } from './scenes/extra-scenes.js';
import { initRealism } from './lib/realism.js';
import { CONTENT } from './content.js';
import { initAudio } from './lib/audio.js';
import { initTrainProgress } from './lib/progress.js';
import { createStageController } from './lib/stage-controller.js';
import { setupScene1 } from './scenes/scene1-torii.js';
import { setupScene2 } from './scenes/scene2-sakura.js';
import { setupScene3 } from './scenes/scene3-train.js';
import { setupScene4 } from './scenes/scene4-lanterns.js';
import { setupScene5 } from './scenes/scene5-fuji.js';
import { setupScene6 } from './scenes/scene6-surprise.js';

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

let stage = null;

// Build all 15 worlds on the single fixed stage
setLoaderProgress(0.2);
const h1 = setupScene1(CONTENT, { reducedMotion, isMobile });
setLoaderProgress(0.36);
const h2 = setupScene2(CONTENT, { reducedMotion, isMobile });
setLoaderProgress(0.5);
const h3 = setupScene3(CONTENT, { reducedMotion, isMobile });
setLoaderProgress(0.64);
const h4 = setupScene4(CONTENT, { reducedMotion, isMobile });
setLoaderProgress(0.76);
const h5 = setupScene5(CONTENT, { reducedMotion, isMobile });
setLoaderProgress(0.86);
const extraHooks = setupExtraScenes(CONTENT, { reducedMotion, isMobile });
setLoaderProgress(0.92);
const h6 = setupScene6(CONTENT, {
  reducedMotion,
  isMobile,
  onReplay: () => stage?.goTo(0),
});

initRealism({ reducedMotion, isMobile });
const audioCtrl = initAudio(CONTENT);

// Train-line progress indicator for all 15 worlds
const progressUI = initTrainProgress(CONTENT.stops, (selector) => stage?.jumpToSelector(selector));

// Create the unified fixed-stage world controller (GSAP Observer + WebGL/Canvas transitions!)
stage = createStageController({
  sceneIds: CONTENT.stops.map((s) => s.id),
  reducedMotion,
  progressUI,
  hooks: {
    'scene-1': h1,
    'scene-2': h2,
    'scene-3': h3,
    'scene-4': h4,
    'scene-5': h5,
    'scene-6': h6,
    ...extraHooks,
  },
});

// Prepare welcome curtain ("Tap to begin our journey") so first tap unlocks music.mp3 cleanly!
const beginBtn = document.getElementById('begin-journey-btn');
const loaderTrack = document.getElementById('loader-track');
const loaderCaption = document.getElementById('loader-caption');

const showBeginScreen = () => {
  setLoaderProgress(1);
  if (loaderTrack) loaderTrack.hidden = true;
  if (loaderCaption) loaderCaption.textContent = 'Best experienced with sound on';
  if (beginBtn) beginBtn.hidden = false;
};

let journeyBegun = false;
beginBtn?.addEventListener('click', async () => {
  if (journeyBegun) return;
  journeyBegun = true;
  // Trigger music.mp3 fade-in over 3s directly inside user gesture (works on iOS/Android!)
  audioCtrl?.startFromGesture?.();
  document.getElementById('loader')?.classList.add('is-done');
  stage.start();
});

if (document.fonts && document.fonts.ready) {
  Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(showBeginScreen);
} else {
  window.addEventListener('load', showBeginScreen, { once: true });
}
