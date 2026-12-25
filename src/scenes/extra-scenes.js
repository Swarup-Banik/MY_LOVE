/**
 * Scenes 7–15: Cinematic anime-film painted WebP backgrounds (portrait + landscape),
 * 3-layer atmospheric depth (background, midground, foreground cut-outs),
 * continuous ambient camera motion, bespoke live weather/light canvases,
 * and masked line-by-line text reveals driven by the fixed world stage.
 */
import { renderCouple } from '../assets/characters.js';
import { attachSceneFX } from './extra-fx.js';
import { getForegroundMarkup } from './extra-fg.js';
import { attachExtraSurprise } from './extra-surprises.js';
import { attachSummerFinale } from './summer-finale.js';
import { GROUND_CONFIG, computeCoverRect } from './ground-config.js';
import './extra-scenes.css';

const SCENES = [
  {
    n: 7, label: 'Bamboo', title: 'Bamboo Forest',
    line: 'With you, even silence feels full.',
    fallback: 'linear-gradient(180deg, #0b2a22, #3f7d55, #c9e6a8)',
    cam: 'ex-cam-push', fx: 'bamboo', rays: 'ex-godrays',
    mist: 'rgba(220, 250, 212, 0.28)', hasWebP: true,
  },
  {
    n: 8, label: 'Kyoto', title: 'Rain in Kyoto',
    line: 'I would share my umbrella with you forever.',
    fallback: 'linear-gradient(180deg, #0d1224, #2b3560, #7a6a8e)',
    cam: 'ex-cam-pan-r', fx: 'rain', rays: null,
    mist: 'rgba(255, 204, 156, 0.2)', hasWebP: true,
  },
  {
    n: 9, label: 'Onsen', title: 'Snowy Onsen',
    line: 'You are the warmest place I know.',
    fallback: 'linear-gradient(180deg, #1b2a4a, #5b78a8, #dbe7f5)',
    cam: 'ex-cam-drift', fx: 'onsen', rays: null,
    mist: 'rgba(244, 248, 255, 0.36)', hasWebP: true,
  },
  {
    n: 10, label: 'Sea', title: 'Seaside Sunset',
    line: 'I could watch a thousand sunsets beside you.',
    fallback: 'linear-gradient(180deg, #2a1b4a, #d9607a, #ffc27a)',
    cam: 'ex-cam-pan-l', fx: 'sea', rays: null,
    mist: 'rgba(255, 198, 138, 0.26)', hasWebP: true,
  },
  {
    n: 11, label: 'Fireflies', title: 'Firefly Valley',
    line: 'You light up even my darkest days.',
    fallback: 'linear-gradient(180deg, #030a14, #0c2b33, #1f5a4a)',
    cam: 'ex-cam-push', fx: 'fireflies', rays: null,
    mist: 'rgba(130, 224, 152, 0.22)', hasWebP: true,
  },
  {
    n: 12, label: 'Maple', title: 'Autumn Temple',
    line: 'I fall for you again every season.',
    fallback: 'linear-gradient(180deg, #3b1420, #b5452f, #f4b26a)',
    cam: 'ex-cam-pan-r', fx: 'maple', rays: 'ex-godrays ex-godrays-autumn',
    mist: 'rgba(255, 182, 118, 0.24)', hasWebP: true,
  },
  {
    n: 13, label: 'Fireworks', title: 'Summer Festival',
    line: 'My heart still does this when you smile.',
    fallback: 'linear-gradient(180deg, #050416, #1d1450, #5a2a78)',
    cam: 'ex-cam-drift', fx: 'fireworks', rays: null,
    mist: 'rgba(255, 206, 148, 0.18)', hasWebP: true, landscapeFallbackToPortrait: true,
  },
  {
    n: 14, label: 'Garden', title: 'Wisteria Garden',
    line: 'Every dream of mine has you in it.',
    fallback: 'radial-gradient(ellipse 85% 60% at 50% 25%, rgba(168, 128, 224, 0.55), transparent 72%), linear-gradient(180deg, #1b1138 0%, #4b337d 45%, #8a64b8 78%, #e3c6ee 100%)',
    cam: 'ex-cam-pan-l', fx: 'wisteria', rays: 'ex-godrays ex-godrays-lilac',
    mist: 'rgba(232, 204, 255, 0.26)', hasWebP: false,
  },
  {
    n: 15, label: 'Stars', title: 'Sky of Stars',
    line: 'Out of everyone, I would still find you.',
    fallback: 'radial-gradient(ellipse 110% 34% at 45% 26%, rgba(152, 186, 255, 0.28), transparent 72%), linear-gradient(180deg, #010412 0%, #091338 56%, #142854 66%, #04091e 100%)',
    cam: 'ex-cam-push', fx: 'stars', rays: null,
    mist: 'rgba(164, 194, 255, 0.2)', hasWebP: false,
  },
];

function buildMidgroundHTML(s) {
  const rays = s.rays ? `<div class="${s.rays}" aria-hidden="true"></div>` : '';
  const mist = `<div class="ex-mist" style="--ex-mist-color:${s.mist};" aria-hidden="true"></div>`;
  let orbs = '';
  if (s.fx === 'rain') {
    orbs = `
      <div class="ex-glow-orb" style="left:12%;top:36%;width:180px;height:180px;background:rgba(255,178,96,0.34);--od:4.2s;"></div>
      <div class="ex-glow-orb" style="right:14%;top:42%;width:160px;height:160px;background:rgba(255,152,98,0.3);--od:5.1s;--odl:-1.4s;"></div>
    `;
  } else if (s.fx === 'fireworks') {
    orbs = `
      <div class="ex-glow-orb" style="left:28%;top:22%;width:240px;height:240px;background:rgba(255,186,120,0.22);--od:3.8s;"></div>
      <div class="ex-glow-orb" style="right:26%;top:28%;width:220px;height:220px;background:rgba(164,196,255,0.22);--od:4.6s;--odl:-1.8s;"></div>
    `;
  } else if (s.fx === 'onsen') {
    orbs = `<div class="ex-glow-orb" style="right:16%;top:44%;width:200px;height:200px;background:rgba(255,198,128,0.28);--od:5.4s;"></div>`;
  }
  return `${rays}${mist}${orbs}`;
}

export function setupExtraScenes(content, { reducedMotion, isMobile }) {
  const finale = document.getElementById('scene-6');
  const base = import.meta.env.BASE_URL;
  const hooks = {};

  SCENES.forEach((s) => {
    const section = document.createElement('section');
    section.id = `scene-${s.n}`;
    section.className = `scene extra extra-${s.fx}`;
    section.setAttribute('aria-label', s.title);

    const stopNum = String(s.n).padStart(2, '0');
    const landscapeSrc = s.landscapeFallbackToPortrait
      ? `${base}backgrounds/scene${s.n}-portrait.webp`
      : `${base}backgrounds/scene${s.n}-landscape.webp`;
    const bgMediaHTML = s.hasWebP
      ? `
        <picture class="ex-bg-picture">
          <source media="(orientation: portrait)" srcset="${base}backgrounds/scene${s.n}-portrait.webp" type="image/webp" />
          <img
            class="ex-bg-img"
            src="${landscapeSrc}"
            alt=""
            decoding="async"
            loading="${s.n <= 8 ? 'eager' : 'lazy'}"
          />
        </picture>
      `
      : '';

    const cfg = GROUND_CONFIG[s.n] || null;
    const isGrounded = Boolean(cfg);
    const camOrigin = isGrounded ? '50% 100%' : '50% 50%';

    section.innerHTML = `
      <div class="ex-bg-fallback" style="background:${s.fallback};" aria-hidden="true"></div>
      <div class="ex-bg-scroll">
        <div class="ex-bg-ambient ${s.cam}" style="transform-origin:${camOrigin};">
          ${bgMediaHTML}
        </div>
      </div>
      <div class="ex-mid-layer">${buildMidgroundHTML(s)}</div>
      <canvas class="ex-fx-canvas" aria-hidden="true"></canvas>
      <div class="ex-fg-layer" aria-hidden="true">${getForegroundMarkup(s.fx)}</div>
      <div class="ex-scrim" aria-hidden="true"></div>
      <div class="extra-copy">
        <span class="ex-line-mask"><span class="ex-line ex-eyebrow">Stop ${stopNum} · ${s.label}</span></span>
        <span class="ex-line-mask"><h2 class="ex-line font-display">${s.title}</h2></span>
        <span class="ex-line-mask"><p class="ex-line ex-sub font-body">${s.line}</p></span>
      </div>
      ${
        isGrounded
          ? `<div class="ex-props-ambient ${s.cam}" style="transform-origin:${camOrigin};">
              <div class="ex-ground-plane">
                <div class="chibi-stage extra-chibi grounded-chibi" aria-hidden="true">
                  <div class="ground-shadows" aria-hidden="true">
                    <span class="ground-cast-shadow"></span>
                    <span class="ground-contact-shadow"></span>
                  </div>
                  ${renderCouple({ pose: 'back', idPrefix: `s${s.n}` })}
                </div>
              </div>
            </div>`
          : `<div class="chibi-stage extra-chibi" aria-hidden="true">${renderCouple({ pose: 'walk', idPrefix: `s${s.n}` })}</div>`
      }
    `;
    finale.before(section);

    // Sync painted background + ground-plane props (characters, shadows, bottle) to exact cover rect
    let syncGround = () => {};
    if (isGrounded) {
      const bgImg = section.querySelector('.ex-bg-img');
      const bgAmb = section.querySelector('.ex-bg-ambient');
      const propAmb = section.querySelector('.ex-props-ambient');
      const plane = section.querySelector('.ex-ground-plane');
      const chibi = section.querySelector('.extra-chibi');
      const orientMQ = window.matchMedia('(orientation: portrait)');

      const syncCamAnimations = () => {
        if (!bgAmb || !propAmb) return;
        const bgAnims = bgAmb.getAnimations?.() || [];
        const propAnims = propAmb.getAnimations?.() || [];
        if (bgAnims[0] && propAnims[0]) {
          propAnims[0].currentTime = bgAnims[0].currentTime;
        }
      };

      syncGround = () => {
        const mode = orientMQ.matches ? 'portrait' : 'landscape';
        const g = cfg[mode];
        if (!g || !plane || !chibi) return;

        const cw = section.clientWidth || window.innerWidth;
        const ch = section.clientHeight || window.innerHeight;
        const natAspect =
          bgImg && bgImg.naturalWidth && bgImg.naturalHeight
            ? bgImg.naturalWidth / bgImg.naturalHeight
            : g.forcePortraitAspect || mode === 'portrait'
              ? 756 / 1344
              : 1344 / 756;

        // Match painting object-position & exact rendered rectangle
        const posX = `${Math.round(g.anchorX * 100)}%`;
        const posY = `${Math.round(g.anchorY * 100)}%`;
        if (bgImg) {
          bgImg.style.objectPosition = `${posX} ${posY}`;
        }

        const rect = computeCoverRect(cw, ch, natAspect, g.anchorX, g.anchorY);
        plane.style.left = `${rect.left}px`;
        plane.style.top = `${rect.top}px`;
        plane.style.width = `${rect.width}px`;
        plane.style.height = `${rect.height}px`;
        plane.dataset.orientation = mode;

        // Anchor characters' feet directly on (g.chibi.x%, g.chibi.y%)
        chibi.style.left = `${g.chibi.x}%`;
        chibi.style.top = `${g.chibi.y}%`;
        chibi.style.setProperty('--chibi-w', `${Math.min(86, (rect.width * g.chibi.w) / 100)}px`);

        // Apply sun/light directional shadow vectors
        const sh = g.shadow;
        chibi.style.setProperty('--sh-skew', `${sh.skew}deg`);
        chibi.style.setProperty('--sh-sx', `${sh.sx}`);
        chibi.style.setProperty('--sh-sy', `${sh.sy}`);
        chibi.style.setProperty('--sh-tx', `${sh.tx}%`);
        chibi.style.setProperty('--sh-ty', `${sh.ty}px`);
        chibi.style.setProperty('--sh-op', `${sh.opacity}`);
        chibi.style.setProperty('--sh-col', sh.color);

        // Anchor bottle on the exact ground/water-edge coordinates if present
        const bottle = plane.querySelector('.bottle-btn');
        if (bottle && g.bottle) {
          const b = g.bottle;
          bottle.style.left = `${b.x}%`;
          bottle.style.top = `${b.y}%`;
          bottle.style.setProperty('--bottle-w', `${Math.max(26, (rect.width * b.w) / 100)}px`);
          bottle.style.setProperty('--bottle-rot', `${b.rotate}deg`);
          bottle.classList.toggle('is-buried', Boolean(b.buried));
          if (b.shadow) {
            bottle.style.setProperty('--bsh-skew', `${b.shadow.skew}deg`);
            bottle.style.setProperty('--bsh-sx', `${b.shadow.sx}`);
            bottle.style.setProperty('--bsh-sy', `${b.shadow.sy}`);
            bottle.style.setProperty('--bsh-tx', `${b.shadow.tx}%`);
            bottle.style.setProperty('--bsh-ty', `${b.shadow.ty}px`);
            bottle.style.setProperty('--bsh-op', `${b.shadow.opacity}`);
            bottle.style.setProperty('--bsh-col', b.shadow.color);
          }
        }
        syncCamAnimations();
      };

      syncGround();
      if (bgImg) bgImg.addEventListener('load', syncGround);
      orientMQ.addEventListener?.('change', syncGround);
      window.addEventListener('resize', syncGround);
      if (window.ResizeObserver) {
        new ResizeObserver(syncGround).observe(section);
      }
    }

    const canvas = section.querySelector('.ex-fx-canvas');
    if (s.n === 13) {
      // Scene 13 uses the dedicated anime-film climax fireworks & river-reflection engine
      const finaleHook = attachSummerFinale(section, canvas, content, { reducedMotion, isMobile });
      const origEnter = finaleHook?.onEnter;
      hooks[section.id] = {
        ...finaleHook,
        onEnter: (...args) => {
          syncGround();
          origEnter?.(...args);
        },
      };
      return;
    }

    const fxLoop = !reducedMotion ? attachSceneFX(section, canvas, s.fx, { isMobile }) : null;
    if (fxLoop) fxLoop.stop();

    const surpriseHook = attachExtraSurprise(section, s.n, content, { reducedMotion, isMobile });
    if (isGrounded) syncGround();

    hooks[section.id] = {
      onEnter: () => {
        syncGround();
        fxLoop?.start();
        surpriseHook?.onEnter?.();
      },
      onLeave: () => {
        fxLoop?.stop();
        surpriseHook?.onLeave?.();
      },
    };
  });

  content.stops.splice(
    content.stops.length - 1,
    0,
    ...SCENES.map((s) => ({ id: `scene-${s.n}`, label: s.label }))
  );

  return hooks;
}
