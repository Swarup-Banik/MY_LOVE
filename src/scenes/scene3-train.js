import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TOKYO_FAR_SVG, TOKYO_MID_SVG } from '../assets/scene-art.js';
import { renderCouple } from '../assets/characters.js';

export function setupScene3(content, { reducedMotion, isMobile }) {
  document.getElementById('s3-eyebrow').textContent = content.scenes.train.eyebrow;
  document.getElementById('s3-headline').textContent = content.scenes.train.headline;
  document.getElementById('tokyo-far-svg').innerHTML = TOKYO_FAR_SVG;
  document.getElementById('tokyo-mid-svg').innerHTML = TOKYO_MID_SVG;

  const chibiEl = document.getElementById('chibi-s3');
  chibiEl.innerHTML = renderCouple({ pose: 'back', idPrefix: 's3' });

  // Render the 3 illuminated carriage photo windows inside the horizontal track
  const track = document.getElementById('train-windows-track');
  const memories = content.scenes.train.memories;

  track.innerHTML = memories
    .map(
      (mem, idx) => `
      <article class="train-window-card" data-mem-idx="${idx}">
        <div class="train-window-frame">
          <div class="train-window-glass">
            <img
              class="train-window-photo"
              src="${mem.src}"
              alt="${mem.caption}"
              loading="lazy"
            />
            <div class="train-window-fallback" aria-hidden="true">
              <div class="fallback-sky"></div>
              <div class="fallback-city"></div>
              <span class="fallback-badge">Photo ${idx + 1}</span>
              <span class="fallback-hint">${mem.note}</span>
            </div>
            <div class="train-window-sheen" aria-hidden="true"></div>
            <span class="train-window-time">${mem.time}</span>
          </div>
        </div>
        <p class="train-window-caption font-display">${mem.caption}</p>
      </article>
    `
    )
    .join('');

  // Gracefully hide broken <img> tags so the illustrated anime window card shows cleanly
  track.querySelectorAll('.train-window-photo').forEach((img) => {
    const showFallback = () => {
      img.classList.add('is-missing');
    };
    img.addEventListener('error', showFallback);
    if (img.complete && img.naturalWidth === 0) showFallback();
  });

  const section = document.getElementById('scene-3');
  const farLayer = document.getElementById('tokyo-far-svg');
  const midLayer = document.getElementById('tokyo-mid-svg');
  const tunnelFlash = document.getElementById('s3-tunnel-flash');
  const straps = section.querySelectorAll('.train-strap');

  if (reducedMotion) {
    // Under reduced motion, allow gentle horizontal native scroll strip
    track.classList.add('is-static-scroll');
    return;
  }

  // Gentle sway on overhead straps
  gsap.to(straps, {
    rotation: 6,
    duration: 2.2,
    stagger: 0.28,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    transformOrigin: 'top center',
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: isMobile ? '+=230%' : '+=210%',
      pin: true,
      scrub: 0.7,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  // Sideways Tokyo parallax + horizontal carriage windows pan!
  tl.to(farLayer, { xPercent: -26, duration: 1, ease: 'none' }, 0)
    .to(midLayer, { xPercent: -48, duration: 1, ease: 'none' }, 0)
    .fromTo(
      track,
      { x: () => window.innerWidth * 0.56 },
      {
        x: () => {
          const rightReserve = window.innerWidth >= 900 ? 150 : 28;
          return -(track.scrollWidth - (window.innerWidth - rightReserve));
        },
        duration: 0.9,
        ease: 'none',
      },
      0.02
    )
    // Gentle tunnel golden flash wipe out into the lantern river
    .to(tunnelFlash, { opacity: 0.92, duration: 0.14, ease: 'power2.in' }, 0.86);
}
