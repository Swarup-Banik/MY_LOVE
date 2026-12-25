import { FUJI_MTN_SVG, FUJI_FG_SVG } from '../assets/scene-art.js';
import { renderCouple } from '../assets/characters.js';
import { SFX } from '../lib/sfx.js';

export function setupScene5(content, { reducedMotion }) {
  document.getElementById('s5-eyebrow').textContent = content.scenes.fuji.eyebrow;
  document.getElementById('s5-headline').textContent = content.scenes.fuji.headline;
  document.getElementById('s5-sub').textContent = content.scenes.fuji.sub;

  document.getElementById('fuji-mtn-svg').innerHTML = FUJI_MTN_SVG;
  document.getElementById('fuji-fg-svg').innerHTML = FUJI_FG_SVG;

  const chibiEl = document.getElementById('chibi-s5');
  chibiEl.innerHTML = renderCouple({ pose: 'back', idPrefix: 's5' });

  const section = document.getElementById('scene-5');
  const skyLavender = document.getElementById('s5-sky-lavender');
  const skyPeach = document.getElementById('s5-sky-peach');
  const sunWrap = document.getElementById('s5-sun');
  const stars = document.getElementById('s5-stars');
  const rim = section.querySelector('.fuji-sunrise-rim');

  // Interactive Surprise #5: Drag the sun up to brighten the sky & reveal "Good morning, my love"
  const sunBtn = document.createElement('button');
  sunBtn.type = 'button';
  sunBtn.className = 'fuji-sun-btn';
  sunBtn.setAttribute('data-stage-lock', '');
  sunBtn.setAttribute('aria-label', 'Drag the sun up to wake the morning');
  sunBtn.innerHTML = `<span class="fuji-sun-ring glow-pulse-ring" aria-hidden="true"></span>`;

  const hint = document.createElement('span');
  hint.className = 'surprise-hint';
  hint.style.bottom = 'calc(28svh + var(--safe-bottom))';
  hint.textContent = content.surprises.fuji.hint;

  const morningBanner = document.createElement('p');
  morningBanner.className = 'fuji-morning-banner';
  morningBanner.textContent = content.surprises.fuji.message;

  section.append(sunBtn, hint, morningBanner);

  let progress = reducedMotion ? 1 : 0.14;
  let dragging = false;
  let dragStartY = 0;
  let dragStartP = 0;
  let wokeUp = false;

  const applyProgress = (p) => {
    progress = Math.max(0.08, Math.min(1, p));
    const lav = Math.min(1, progress * 1.45);
    const peach = Math.max(0, Math.min(1, (progress - 0.22) / 0.72));
    const topPct = 66 - progress * 24; // sun rises from 66% -> 42%

    if (stars) stars.style.opacity = String(Math.max(0.05, 0.92 - progress * 0.9));
    if (skyLavender) skyLavender.style.opacity = String(lav);
    if (skyPeach) skyPeach.style.opacity = String(peach);
    if (rim) rim.setAttribute('opacity', String(0.16 + progress * 0.78));
    if (sunWrap) {
      sunWrap.style.top = `${topPct}%`;
      sunWrap.style.left = '50%';
      sunWrap.style.opacity = String(0.42 + progress * 0.58);
      sunWrap.style.transform = `translate(-50%, -50%) scale(${(0.76 + progress * 0.34).toFixed(3)})`;
    }
    sunBtn.style.top = `${topPct}%`;

    if (progress >= 0.72 && !wokeUp) {
      wokeUp = true;
      SFX.sunrise();
      hint.classList.add('is-done');
      morningBanner.classList.add('is-open');
    }
  };

  sunBtn.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    dragging = true;
    dragStartY = e.clientY;
    dragStartP = progress;
    sunBtn.setPointerCapture?.(e.pointerId);
  });

  sunBtn.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    e.stopPropagation();
    const delta = (dragStartY - e.clientY) / Math.max(160, window.innerHeight * 0.26);
    applyProgress(dragStartP + delta);
  });

  const endDrag = () => {
    dragging = false;
  };
  sunBtn.addEventListener('pointerup', endDrag);
  sunBtn.addEventListener('pointercancel', endDrag);

  // Friendly tap/keyboard nudge so a single tap also lifts the sun gracefully
  sunBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (progress < 0.72) applyProgress(Math.min(1, progress + 0.34));
  });

  applyProgress(reducedMotion ? 1 : 0.14);

  return {
    onEnter: () => {
      applyProgress(reducedMotion ? 1 : progress);
    },
    onLeave: () => {
      dragging = false;
    },
  };
}
