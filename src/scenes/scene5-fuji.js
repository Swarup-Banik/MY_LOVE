import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FUJI_MTN_SVG, FUJI_FG_SVG } from '../assets/scene-art.js';
import { renderCouple } from '../assets/characters.js';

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
  const fujiLayer = document.getElementById('fuji-mtn-svg');
  const rim = section.querySelector('.fuji-sunrise-rim');
  const copyEl = document.getElementById('s5-copy');
  const bloomExit = document.getElementById('s5-bloom-exit');

  if (reducedMotion) {
    // Show gorgeous peach-indigo half-sunrise static state
    if (skyLavender) skyLavender.style.opacity = '0.85';
    if (skyPeach) skyPeach.style.opacity = '0.92';
    if (rim) rim.setAttribute('opacity', '0.82');
    return;
  }

  // Pinned Scroll: Indigo -> Lavender -> Peach sunrise over Mount Fuji!
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: '+=185%',
      pin: true,
      scrub: 0.7,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  tl.to(stars, { opacity: 0.08, duration: 0.55, ease: 'power1.out' }, 0)
    .to(skyLavender, { opacity: 1, duration: 0.45, ease: 'power1.inOut' }, 0.06)
    .to(skyPeach, { opacity: 1, duration: 0.52, ease: 'power1.inOut' }, 0.32)
    .fromTo(
      sunWrap,
      { yPercent: 52, scale: 0.78, opacity: 0.2 },
      { yPercent: -12, scale: 1.12, opacity: 1, duration: 0.85, ease: 'power1.out' },
      0.08
    )
    .to(rim, { opacity: 0.92, duration: 0.6, ease: 'power1.inOut' }, 0.26)
    .to(fujiLayer, { scale: 1.07, yPercent: 2, duration: 1, ease: 'none' }, 0)
    .fromTo(copyEl, { y: 18, opacity: 0.65 }, { y: 0, opacity: 1, duration: 0.28, ease: 'power2.out' }, 0.08)
    // Gentle sunrise bloom transition into twilight finale
    .to(bloomExit, { opacity: 0.94, duration: 0.24, ease: 'power2.in' }, 0.78);
}
