import { gsap } from 'gsap';
import { TOKYO_FAR_SVG, TOKYO_MID_SVG } from '../assets/scene-art.js';
import { renderCouple } from '../assets/characters.js';
import { SFX } from '../lib/sfx.js';

export function setupScene3(content, { reducedMotion }) {
  document.getElementById('s3-eyebrow').textContent = content.scenes.train.eyebrow;
  document.getElementById('s3-headline').textContent = content.scenes.train.headline;
  document.getElementById('tokyo-far-svg').innerHTML = TOKYO_FAR_SVG;
  document.getElementById('tokyo-mid-svg').innerHTML = TOKYO_MID_SVG;

  const chibiEl = document.getElementById('chibi-s3');
  chibiEl.innerHTML = renderCouple({ pose: 'back', idPrefix: 's3' });

  const section = document.getElementById('scene-3');
  const track = document.getElementById('train-windows-track');
  const memories = content.scenes.train.memories;

  // Interactive Surprise #3: Tap any window to bring the photo alive with slow zoom + city light reflections!
  track.innerHTML = memories
    .map(
      (mem, idx) => `
      <article class="train-window-card" data-mem-idx="${idx}" tabindex="0" role="button" aria-label="Tap window ${idx + 1} to animate memory">
        <div class="train-window-frame">
          <div class="train-window-glass">
            <img class="train-window-photo" src="${mem.src}" alt="${mem.caption}" loading="eager" />
            <div class="train-window-fallback" aria-hidden="true">
              <div class="fallback-sky"></div>
              <div class="fallback-city"></div>
              <span class="fallback-badge">Photo ${idx + 1}</span>
              <span class="fallback-hint">${mem.note}</span>
            </div>
            <div class="train-city-sweep" aria-hidden="true"></div>
            <div class="train-window-sheen" aria-hidden="true"></div>
            <span class="train-window-time">${mem.time}</span>
          </div>
        </div>
        <p class="train-window-caption font-display">${mem.caption}</p>
      </article>
    `
    )
    .join('');

  track.querySelectorAll('.train-window-photo').forEach((img) => {
    const showFallback = () => img.classList.add('is-missing');
    img.addEventListener('error', showFallback);
    if (img.complete && img.naturalWidth === 0) showFallback();
  });

  const hint = document.createElement('span');
  hint.className = 'surprise-hint';
  hint.style.top = 'calc(66.5svh + var(--safe-top))';
  hint.textContent = content.surprises.train.hint;
  section.appendChild(hint);

  // Clean prev/next controls so users can also tap directly between the 3 memory windows
  const nav = document.createElement('div');
  nav.className = 'train-nav-controls';
  nav.innerHTML = `
    <button type="button" class="train-nav-btn" data-dir="-1" aria-label="Previous memory">‹</button>
    <div class="train-nav-dots">
      ${memories.map((_, i) => `<button type="button" class="train-nav-dot${i === 0 ? ' is-active' : ''}" data-idx="${i}" aria-label="Memory ${i + 1}"></button>`).join('')}
    </div>
    <button type="button" class="train-nav-btn" data-dir="1" aria-label="Next memory">›</button>
  `;
  section.appendChild(nav);

  const cards = Array.from(track.querySelectorAll('.train-window-card'));
  const dots = Array.from(nav.querySelectorAll('.train-nav-dot'));
  const prevBtn = nav.querySelector('[data-dir="-1"]');
  const nextBtn = nav.querySelector('[data-dir="1"]');

  const farLayer = document.getElementById('tokyo-far-svg');
  const midLayer = document.getElementById('tokyo-mid-svg');
  const straps = section.querySelectorAll('.train-strap');

  let memIdx = 0;
  let steppingLock = false;
  let stepLockTimer = null;
  let farTween = null;
  let midTween = null;
  let strapTween = null;

  const setMemory = (idx, animate = true) => {
    memIdx = Math.max(0, Math.min(memories.length - 1, idx));
    const card = cards[memIdx];
    const targetX = -(card.offsetLeft + card.offsetWidth / 2 - track.offsetWidth / 2);

    cards.forEach((c, i) => {
      c.style.opacity = i === memIdx ? '1' : '0.45';
      c.style.transform = i === memIdx ? 'scale(1)' : 'scale(0.9)';
    });
    dots.forEach((d, i) => d.classList.toggle('is-active', i === memIdx));
    prevBtn.disabled = memIdx === 0;
    nextBtn.disabled = memIdx === memories.length - 1;

    if (animate && !reducedMotion) {
      steppingLock = true;
      clearTimeout(stepLockTimer);
      stepLockTimer = setTimeout(() => { steppingLock = false; }, 560);
      gsap.to(track, { x: targetX, duration: 0.62, ease: 'power3.out' });
      gsap.to(farLayer, { xPercent: -memIdx * 8, duration: 0.85, ease: 'power2.out', overwrite: 'auto' });
      gsap.to(midLayer, { xPercent: -memIdx * 16, duration: 0.85, ease: 'power2.out', overwrite: 'auto' });
    } else {
      gsap.set(track, { x: targetX });
    }
  };

  track.addEventListener('click', (e) => {
    const card = e.target.closest('.train-window-card');
    if (!card) return;
    SFX.shimmer();
    hint.classList.add('is-done');
    const wasAlive = card.classList.contains('is-alive');
    cards.forEach((c) => c.classList.remove('is-alive'));
    if (!wasAlive) card.classList.add('is-alive');
  });

  nav.addEventListener('click', (e) => {
    const dirBtn = e.target.closest('[data-dir]');
    if (dirBtn) setMemory(memIdx + Number(dirBtn.dataset.dir));
    const dotBtn = e.target.closest('[data-idx]');
    if (dotBtn) setMemory(Number(dotBtn.dataset.idx));
  });

  window.addEventListener('resize', () => setMemory(memIdx, false));

  return {
    // Intercept scroll/swipe/arrow inside Scene 3 until ALL memories are viewed!
    onStep: (direction) => {
      if (steppingLock) return true; // consume momentum while sliding between memories
      if (direction === 1 && memIdx < memories.length - 1) {
        setMemory(memIdx + 1, true);
        return true; // stay in Memories section!
      }
      if (direction === -1 && memIdx > 0) {
        setMemory(memIdx - 1, true);
        return true; // stay in Memories section!
      }
      return false; // all memories seen in this direction -> allow leaving Scene 3!
    },
    onEnter: ({ direction = 1 } = {}) => {
      // Entering forward starts at Memory 1; returning backward starts at Memory 3
      setMemory(direction === -1 ? memories.length - 1 : 0, false);
      if (reducedMotion) return;
      strapTween = gsap.to(straps, {
        rotation: 6, duration: 2.2, stagger: 0.28, repeat: -1, yoyo: true,
        ease: 'sine.inOut', transformOrigin: 'top center',
      });
      farTween = gsap.to(farLayer, { xPercent: '-=6', duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      midTween = gsap.to(midLayer, { xPercent: '-=12', duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    },
    onLeave: () => {
      steppingLock = false;
      clearTimeout(stepLockTimer);
      strapTween?.kill();
      farTween?.kill();
      midTween?.kill();
    },
  };
}
