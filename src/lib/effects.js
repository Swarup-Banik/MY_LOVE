/**
 * Lazy-loaded celebratory effects:
 *  - fireworks-js (Scene 6 finale only, paused offscreen)
 *  - canvas-confetti (lantern taps & envelope break only)
 */

let confettiFnPromise = null;

export async function burstConfetti(options = {}) {
  if (!confettiFnPromise) {
    confettiFnPromise = import('canvas-confetti').then((m) => m.default || m);
  }
  const confetti = await confettiFnPromise;
  return confetti({
    disableForReducedMotion: true,
    ...options,
  });
}

export async function burstLanternSparkle(originX = 0.5, originY = 0.5, isMobile = false) {
  await burstConfetti({
    particleCount: isMobile ? 16 : 26,
    spread: 62,
    startVelocity: 24,
    gravity: 0.48,
    ticks: 90,
    scalar: 0.78,
    colors: ['#ffe8a3', '#ffb961', '#ff8e6b', '#fff6dc'],
    origin: { x: originX, y: originY },
  });
}

export async function burstEnvelopeOpen(isMobile = false) {
  await burstConfetti({
    particleCount: isMobile ? 38 : 68,
    spread: 86,
    startVelocity: 36,
    gravity: 0.65,
    ticks: 160,
    scalar: 0.92,
    colors: ['#ffd9e6', '#ffe3a3', '#ff9db1', '#fff8ee', '#f5a67b'],
    origin: { x: 0.5, y: 0.52 },
  });
}

export async function mountFireworks(containerEl, { isMobile = false } = {}) {
  if (!containerEl) return null;
  const { Fireworks } = await import('fireworks-js');
  const instance = new Fireworks(containerEl, {
    autoresize: true,
    opacity: 0.52,
    acceleration: 1.03,
    friction: 0.97,
    gravity: 1.35,
    particles: isMobile ? 42 : 68,
    traceLength: 3,
    traceSpeed: 9,
    explosion: isMobile ? 4 : 5,
    intensity: isMobile ? 18 : 28,
    flickering: 32,
    lineStyle: 'round',
    hue: { min: 14, max: 52 },
    delay: { min: 32, max: 66 },
    rocketsPoint: { min: 20, max: 80 },
    lineWidth: {
      explosion: { min: 1, max: 2.6 },
      trace: { min: 0.8, max: 1.6 },
    },
    brightness: { min: 62, max: 90 },
    decay: { min: 0.015, max: 0.032 },
    mouse: { click: false, move: false, max: 1 },
  });
  return instance;
}
