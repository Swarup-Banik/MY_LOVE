// Cinematic upgrade: optional painted backgrounds, stars, snow, birds, film grain.
import './realism.css';

const FX = { 1: ['stars', 'snow'], 2: ['snow'], 3: ['stars'], 4: ['stars', 'snow'], 5: ['birds'], 6: ['stars'] };

export function initRealism({ reducedMotion, isMobile }) {
  const grain = document.createElement('div');
  grain.className = 'film-grain';
  document.body.appendChild(grain);

  Object.entries(FX).forEach(([n, effects]) => {
    const scene = document.getElementById(`scene-${n}`);
    if (!scene) return;

    // Drop public/backgrounds/sceneN.jpg in and it replaces the vector scenery
    const img = new Image();
    img.onload = () => {
      const bg = document.createElement('div');
      bg.className = 'photo-bg';
      bg.style.backgroundImage = `url("${img.src}")`;
      scene.prepend(bg);
      scene.classList.add('has-photo');
    };
    img.src = `${import.meta.env.BASE_URL}backgrounds/scene${n}.jpg`;

    const vignette = document.createElement('div');
    vignette.className = 'vignette';
    const canvas = document.createElement('canvas');
    canvas.className = 'fx-canvas';
    scene.append(vignette, canvas);
    if (!reducedMotion) animate(scene, canvas, effects, isMobile);
  });
}

function animate(scene, canvas, effects, isMobile) {
  const ctx = canvas.getContext('2d');
  const count = isMobile ? 50 : 110;
  const make = (n) => Array.from({ length: n }, () => ({
    x: Math.random(), y: Math.random(), r: Math.random() * 1.5 + 0.3, p: Math.random() * 6.28,
  }));
  const stars = make(count), snow = make(count), birds = make(7);
  let w = 0, h = 0, frame = 0;

  const draw = (ms) => {
    if (document.body.classList.contains('stage-mode') && !scene.classList.contains('is-current') && !scene.classList.contains('is-entering') && !scene.classList.contains('is-leaving')) {
      frame = requestAnimationFrame(draw);
      return;
    }
    const t = ms / 1000;
    if (canvas.clientWidth !== w || canvas.clientHeight !== h) {
      w = canvas.width = canvas.clientWidth;
      h = canvas.height = canvas.clientHeight;
    }
    if (!w || !h) { frame = requestAnimationFrame(draw); return; }
    ctx.clearRect(0, 0, w, h);
    if (effects.includes('stars')) {
      stars.forEach((s) => {
        ctx.fillStyle = `rgba(255,248,230,${0.35 + 0.35 * Math.sin(t * 1.5 + s.p)})`;
        ctx.fillRect(s.x * w, s.y * h * 0.5, s.r, s.r);
      });
      const k = (t % 7) / 0.9; // a shooting star every 7s
      if (k < 1) {
        const x = w * (0.85 - k * 0.5), y = h * (0.08 + k * 0.2);
        const g = ctx.createLinearGradient(x, y, x + 90, y - 36);
        g.addColorStop(0, `rgba(255,255,255,${1 - k})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 90, y - 36); ctx.stroke();
      }
    }
    if (effects.includes('snow')) {
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      snow.forEach((s) => {
        const x = (s.x * w + Math.sin(t + s.p) * 18 + w) % w;
        const y = (s.y * h + t * (14 + s.r * 16)) % h;
        ctx.beginPath(); ctx.arc(x, y, s.r * 1.3, 0, 6.29); ctx.fill();
      });
    }
    if (effects.includes('birds')) {
      ctx.strokeStyle = 'rgba(40,30,60,0.7)';
      ctx.lineWidth = 1.4;
      birds.forEach((b) => {
        const x = ((b.x * 0.3 + t * 0.025) % 1.2) * w - 40;
        const y = h * (0.2 + b.y * 0.15);
        const flap = Math.sin(t * 6 + b.p) * 4;
        ctx.beginPath(); ctx.moveTo(x - 7, y - flap);
        ctx.quadraticCurveTo(x - 3, y - 3, x, y);
        ctx.quadraticCurveTo(x + 3, y - 3, x + 7, y - flap); ctx.stroke();
      });
    }
    frame = requestAnimationFrame(draw);
  };

  // Only animate while the scene is on screen
  new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (e.isIntersecting) frame = requestAnimationFrame(draw);
  }).observe(scene);
}
