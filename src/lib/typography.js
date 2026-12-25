/**
 * World-matched typography styling & GSAP SplitText choreography across ALL 15 scenes.
 * Uses `type: 'words'` so Great Vibes script ligatures stay connected and
 * gradient clipping is applied strictly to leaf `.split-word` nodes (zero glyph doubling!).
 *
 * Every entrance runs ONLY after the scene transition finishes, completes
 * within 2 seconds, then holds a gentle ongoing shimmer.
 */
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import './typography.css';

gsap.registerPlugin(SplitText);

const SCENE_TYPO = {
  'scene-1':  { kanji: '社',   anim: 'firefly-form',   compact: false },
  'scene-2':  { kanji: '桜',   anim: 'petal-sweep',    compact: false },
  'scene-3':  { kanji: '東京', anim: 'neon-rain',      compact: true  },
  'scene-4':  { kanji: '灯',   anim: 'float-light',    compact: true  },
  'scene-5':  { kanji: '富士', anim: 'golden-shimmer', compact: false },
  'scene-7':  { kanji: '竹',   anim: 'brush-wipe',     compact: false },
  'scene-8':  { kanji: '雨',   anim: 'neon-rain',      compact: false },
  'scene-9':  { kanji: '湯',   anim: 'frost-mist',     compact: false },
  'scene-10': { kanji: '海',   anim: 'golden-shimmer', compact: false },
  'scene-11': { kanji: '蛍',   anim: 'float-light',    compact: false },
  'scene-12': { kanji: '紅葉', anim: 'brush-wipe',     compact: false },
  'scene-13': { kanji: '花火', anim: 'spark-burst',    compact: false },
  'scene-14': { kanji: '藤',   anim: 'brush-wipe',     compact: false },
  'scene-15': { kanji: '星',   anim: 'spark-burst',    compact: false },
  'scene-6':  { kanji: '愛',   anim: 'ink-letter',     compact: false },
};

const activeSplits = new Map();

function ensureDecorated(section) {
  const cfg = SCENE_TYPO[section.id];
  if (!cfg) return null;

  const copy = section.querySelector('.scene-copy, .extra-copy');
  if (!copy) return null;

  if (!copy.dataset.typoReady) {
    copy.dataset.typoReady = '1';
    copy.classList.add('typo-enhanced');

    const eyebrow = copy.querySelector('.scene-eyebrow, .ex-eyebrow');
    if (eyebrow) eyebrow.classList.add('typo-eyebrow');

    const sub = copy.querySelector('.scene-sub, .ex-sub');
    if (sub) sub.classList.add('typo-sub');

    const heading = copy.querySelector('h1, h2');
    if (heading) {
      heading.classList.add('typo-title');
      if (cfg.compact) heading.classList.add('typo-title-compact');

      const row = document.createElement('div');
      row.className = 'typo-title-row';

      const stamp = document.createElement('span');
      stamp.className = 'hanko-stamp';
      stamp.setAttribute('aria-hidden', 'true');
      stamp.textContent = cfg.kanji;

      heading.parentNode.insertBefore(row, heading);
      row.append(heading, stamp);

      if (cfg.anim === 'petal-sweep') {
        const sheen = document.createElement('span');
        sheen.className = 'sakura-sweep-sheen';
        sheen.setAttribute('aria-hidden', 'true');
        row.appendChild(sheen);
      }
    }
  }

  return { cfg, copy };
}

export function decorateTypographyAll() {
  Object.keys(SCENE_TYPO).forEach((id) => {
    const sec = document.getElementById(id);
    if (sec) ensureDecorated(sec);
  });
}

export function clearSceneTypography(section) {
  const prev = activeSplits.get(section.id);
  if (prev) {
    prev.tl?.kill();
    prev.split?.revert();
    activeSplits.delete(section.id);
  }
  const heading = section.querySelector('.typo-title');
  if (heading) heading.classList.remove('is-shimmering', 'is-neon-shimmer', 'is-split');
}

export function playSceneTypography(section, reducedMotion) {
  const info = ensureDecorated(section);
  if (!info) return false;

  clearSceneTypography(section);
  const { cfg, copy } = info;
  const heading = copy.querySelector('.typo-title');
  const eyebrow = copy.querySelector('.typo-eyebrow');
  const sub = copy.querySelector('.typo-sub');
  const stamp = copy.querySelector('.hanko-stamp');
  const sheen = copy.querySelector('.sakura-sweep-sheen');
  const cue = section.querySelector('.scroll-cue');

  section.classList.add('text-shown');
  gsap.set(copy, { opacity: 1 });
  // Ensure parent heading & eyebrow/sub are never left stuck at opacity: 0 from hideText()!
  if (heading) gsap.set(heading, { opacity: 1, y: 0, clearProps: 'clipPath' });
  if (eyebrow) gsap.set(eyebrow, { opacity: 1, y: 0 });
  if (sub) gsap.set(sub, { opacity: 1, y: 0 });

  if (reducedMotion || !heading) {
    gsap.fromTo(
      [eyebrow, heading, sub, stamp, cue].filter(Boolean),
      { opacity: 0 },
      { opacity: 1, duration: 0.45, ease: 'power1.out', clearProps: 'opacity' }
    );
    return true;
  }

  // Split into connected words so Great Vibes cursive swashes render cleanly with ZERO doubled glyphs!
  const split = SplitText.create(heading, {
    type: 'words',
    wordsClass: 'split-word',
  });
  heading.classList.add('is-split');
  const words = split.words;

  const tl = gsap.timeline({
    onComplete: () => {
      heading.classList.add('is-shimmering');
      if (cfg.anim === 'neon-rain') heading.classList.add('is-neon-shimmer');
    },
  });

  if (eyebrow) {
    tl.fromTo(eyebrow, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0);
  }

  switch (cfg.anim) {
    case 'firefly-form':
      tl.fromTo(
        words,
        {
          opacity: 0,
          scale: 0.68,
          x: () => gsap.utils.random(-18, 18),
          y: () => gsap.utils.random(-18, 16),
        },
        {
          opacity: 1,
          scale: 1,
          x: 0,
          y: 0,
          duration: 0.72,
          stagger: { amount: 0.65, from: 'random' },
          ease: 'power3.out',
        },
        0.08
      );
      break;

    case 'petal-sweep':
      if (sheen) {
        tl.fromTo(
          sheen,
          { xPercent: -120, opacity: 0.9 },
          { xPercent: 140, opacity: 0, duration: 1.15, ease: 'power2.inOut' },
          0.08
        );
      }
      tl.fromTo(
        words,
        { opacity: 0, x: -20, y: 8, rotation: -5 },
        {
          opacity: 1,
          x: 0,
          y: 0,
          rotation: 0,
          duration: 0.66,
          stagger: { amount: 0.65, from: 'start' },
          ease: 'power2.out',
        },
        0.1
      );
      break;

    case 'neon-rain':
      tl.fromTo(
        words,
        { opacity: 0, y: -14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: { amount: 0.55, from: 'random' },
          ease: 'power2.out',
        },
        0.08
      ).to(
        heading,
        { opacity: 0.72, duration: 0.06, repeat: 3, yoyo: true, ease: 'none' },
        0.78
      );
      break;

    case 'float-light':
      tl.fromTo(
        words,
        { opacity: 0, y: 24, scale: 0.92 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.72,
          stagger: { amount: 0.68, from: 'start' },
          ease: 'power2.out',
        },
        0.08
      );
      break;

    case 'golden-shimmer':
      tl.fromTo(
        words,
        { opacity: 0, y: 12, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: { amount: 0.62, from: 'center' },
          ease: 'power2.out',
        },
        0.08
      );
      break;

    case 'frost-mist':
      tl.fromTo(
        words,
        { opacity: 0, scale: 1.14, y: 6 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.76,
          stagger: { amount: 0.6, from: 'center' },
          ease: 'sine.out',
        },
        0.08
      );
      break;

    case 'spark-burst':
      tl.fromTo(
        words,
        { opacity: 0, scale: 0.55, y: () => gsap.utils.random(-12, 12) },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.58,
          stagger: { amount: 0.36, from: 'start' },
          ease: 'back.out(1.4)',
          clearProps: 'transform,opacity',
        },
        0.08
      );
      break;

    case 'brush-wipe':
    default:
      tl.fromTo(
        heading,
        { clipPath: 'inset(0 100% 0 0)', opacity: 0.9 },
        { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.1, ease: 'power3.out', clearProps: 'clipPath' },
        0.08
      );
      break;
  }

  if (stamp) {
    tl.fromTo(
      stamp,
      { opacity: 0, scale: 1.65, rotation: -18 },
      { opacity: 1, scale: 1, rotation: -7, duration: 0.42, ease: 'back.out(1.9)' },
      0.86
    );
  }

  if (sub) {
    tl.fromTo(sub, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.56, ease: 'power2.out' }, 0.9);
  }

  if (cue) {
    tl.fromTo(cue, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 1.15);
  }

  activeSplits.set(section.id, { split, tl });
  return true;
}
