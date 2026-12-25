/**
 * Lazy-loaded tsParticles helpers.
 * Only imports @tsparticles/engine + @tsparticles/slim when a scene requests particles,
 * uses fewer particles on mobile, and exposes pause/play so offscreen scenes cost ~0 CPU.
 */

let enginePromise = null;

async function getEngine() {
  if (!enginePromise) {
    enginePromise = (async () => {
      const [{ tsParticles }, { loadSlim }] = await Promise.all([
        import('@tsparticles/engine'),
        import('@tsparticles/slim'),
      ]);
      await loadSlim(tsParticles);
      return tsParticles;
    })();
  }
  return enginePromise;
}

const SAKURA_PETAL_SVG = `data:image/svg+xml;utf8,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 24">
  <defs>
    <linearGradient id="p" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#fff0f6"/>
      <stop offset="55%" stop-color="#ffc5da"/>
      <stop offset="100%" stop-color="#f295b6"/>
    </linearGradient>
  </defs>
  <path d="M16 2 C24 2, 31 8, 28 16 C25 22, 19 21, 16 17 C13 21, 6 22, 3 15 C0 7, 9 2, 16 2 Z" fill="url(#p)" />
</svg>
`)}`;

export async function mountFireflies(containerId, { isMobile = false } = {}) {
  const el = document.getElementById(containerId);
  if (!el) return null;

  const tsParticles = await getEngine();
  const container = await tsParticles.load({
    id: containerId,
    options: {
      fullScreen: { enable: false },
      detectRetina: true,
      fpsLimit: 60,
      background: { color: { value: 'transparent' } },
      particles: {
        number: {
          value: isMobile ? 22 : 42,
          density: { enable: false },
        },
        color: {
          value: ['#ffe89e', '#ffd478', '#fff4cc', '#ffbe6b'],
        },
        shape: { type: 'circle' },
        opacity: {
          value: { min: 0.12, max: 0.92 },
          animation: {
            enable: true,
            speed: 0.9,
            sync: false,
            startValue: 'random',
          },
        },
        size: {
          value: { min: 1.5, max: isMobile ? 3.2 : 4.2 },
          animation: {
            enable: true,
            speed: 1.4,
            sync: false,
          },
        },
        move: {
          enable: true,
          speed: { min: 0.25, max: 0.78 },
          direction: 'none',
          random: true,
          straight: false,
          outModes: { default: 'out' },
        },
      },
    },
  });

  return container;
}

export async function mountSakuraPetals(containerId, { isMobile = false } = {}) {
  const el = document.getElementById(containerId);
  if (!el) return null;

  const tsParticles = await getEngine();
  const container = await tsParticles.load({
    id: containerId,
    options: {
      fullScreen: { enable: false },
      detectRetina: true,
      fpsLimit: 60,
      background: { color: { value: 'transparent' } },
      particles: {
        number: {
          value: isMobile ? 20 : 40,
          density: { enable: false },
        },
        shape: {
          type: 'image',
          options: {
            image: {
              src: SAKURA_PETAL_SVG,
              width: 32,
              height: 24,
            },
          },
        },
        opacity: {
          value: { min: 0.45, max: 0.95 },
        },
        size: {
          value: { min: isMobile ? 5 : 6, max: isMobile ? 11 : 14 },
        },
        rotate: {
          value: { min: 0, max: 360 },
          direction: 'random',
          animation: {
            enable: true,
            speed: 18,
            sync: false,
          },
        },
        move: {
          enable: true,
          speed: { min: 1.0, max: 2.1 },
          direction: 'bottom-right',
          random: true,
          straight: false,
          drift: 0.8,
          outModes: { default: 'out' },
        },
      },
    },
  });

  return container;
}
