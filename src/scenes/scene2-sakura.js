import {
  SAKURA_FAR_SVG,
  SAKURA_MID_SVG,
  SAKURA_FG_SVG,
} from '../assets/scene-art.js';
import { renderCouple } from '../assets/characters.js';
import { mountSakuraPetals } from '../lib/particles.js';
import { SFX } from '../lib/sfx.js';

export function setupScene2(content, { reducedMotion, isMobile }) {
  const section = document.getElementById('scene-2');
  document.getElementById('s2-eyebrow').textContent = content.scenes.sakura.eyebrow;
  document.getElementById('s2-headline').textContent = content.scenes.sakura.headline;
  document.getElementById('s2-sub').textContent = content.scenes.sakura.sub;

  document.getElementById('sakura-far-svg').innerHTML = SAKURA_FAR_SVG;
  document.getElementById('sakura-mid-svg').innerHTML = SAKURA_MID_SVG;
  document.getElementById('sakura-fg-svg').innerHTML = SAKURA_FG_SVG;

  const chibiEl = document.getElementById('chibi-s2');
  chibiEl.innerHTML = renderCouple({ pose: 'walk', idPrefix: 's2' });

  // Interactive Surprise #2: Catch a glowing falling sakura petal for a sweet compliment
  const layer = document.createElement('div');
  layer.className = 'sakura-catch-layer';

  const coords = [
    { x: 24, y: 46, d: '5.8s', dl: '0s' },
    { x: 74, y: 42, d: '6.6s', dl: '-1.8s' },
    { x: 48, y: 56, d: '6.2s', dl: '-3.1s' },
  ];
  layer.innerHTML = coords
    .map(
      (c, i) => `
      <button type="button" class="hero-petal-btn" data-stage-lock data-idx="${i}" style="left:${c.x}%;top:${c.y}%;--pd:${c.d};--pdl:${c.dl};" aria-label="Catch sakura petal ${i + 1}">
        <span class="hero-petal-halo glow-pulse-ring" aria-hidden="true"></span>
        <svg class="hero-petal-svg" viewBox="0 0 32 24" aria-hidden="true">
          <path d="M16 2C24 2 31 8 28 16C25 22 19 21 16 17C13 21 6 22 3 15C0 7 9 2 16 2Z" fill="#ffd9e8" stroke="#fff6fa" stroke-width="1.2"/>
        </svg>
      </button>
    `
    )
    .join('');

  const hint = document.createElement('span');
  hint.className = 'surprise-hint';
  hint.style.bottom = 'calc(30svh + var(--safe-bottom))';
  hint.textContent = content.surprises.sakura.hint;

  const toast = document.createElement('div');
  toast.className = 'surprise-toast';
  toast.style.bottom = 'calc(28svh + var(--safe-bottom))';
  toast.innerHTML = `<span class="surprise-toast-title">Caught a Petal</span><p class="surprise-toast-text" id="s2-compliment"></p>`;

  section.append(layer, hint, toast);

  let compIdx = 0;
  const compliments = content.surprises.sakura.compliments;
  const compText = toast.querySelector('#s2-compliment');

  layer.addEventListener('click', (e) => {
    const btn = e.target.closest('.hero-petal-btn');
    if (!btn) return;
    SFX.chime();
    hint.classList.add('is-done');
    btn.classList.add('is-caught');
    compText.textContent = compliments[compIdx % compliments.length];
    compIdx += 1;
    toast.classList.add('is-open');

    // Gently respawn petal after 3.2s so she can catch more compliments!
    setTimeout(() => btn.classList.remove('is-caught'), 3200);
    setTimeout(() => toast.classList.remove('is-open'), 4000);
  });

  let petalsHandle = null;
  let petalsLoading = false;

  const ensurePetals = async () => {
    if (reducedMotion || petalsHandle || petalsLoading) return;
    petalsLoading = true;
    petalsHandle = await mountSakuraPetals('petals-canvas', { isMobile });
    petalsLoading = false;
  };

  return {
    onEnter: () => {
      if (!petalsHandle) ensurePetals();
      else petalsHandle.play();
    },
    onLeave: () => {
      petalsHandle?.pause();
      toast.classList.remove('is-open');
    },
  };
}
