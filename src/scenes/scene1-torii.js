import {
  TORII_FAR_SVG,
  TORII_MID_SVG,
  TORII_GATE_SVG,
  TORII_FG_SVG,
} from '../assets/scene-art.js';
import { renderCouple } from '../assets/characters.js';
import { mountFireflies } from '../lib/particles.js';
import { SFX } from '../lib/sfx.js';

// Sample pixel coordinates forming text (e.g. "LAURA") on an offscreen canvas
function sampleNamePoints(text, w, h, step = 6) {
  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const octx = off.getContext('2d');
  const fontSize = Math.min(w * 0.21, 98);
  octx.fillStyle = '#fff';
  octx.font = `600 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
  octx.textAlign = 'center';
  octx.textBaseline = 'middle';
  octx.fillText(text, w / 2, h * 0.36);

  const data = octx.getImageData(0, 0, w, h).data;
  const pts = [];
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      if (data[(y * w + x) * 4 + 3] > 140) {
        pts.push({ tx: x, ty: y, sx: Math.random() * w, sy: Math.random() * h, p: Math.random() * 6.28 });
      }
    }
  }
  return pts;
}

export function setupScene1(content, { reducedMotion, isMobile }) {
  const section = document.getElementById('scene-1');
  document.getElementById('s1-eyebrow').textContent = content.scenes.torii.eyebrow;
  document.getElementById('s1-headline').textContent = content.scenes.torii.headline;
  document.getElementById('s1-sub').textContent = content.scenes.torii.sub;

  document.getElementById('torii-far-svg').innerHTML = TORII_FAR_SVG;
  document.getElementById('torii-mid-svg').innerHTML = TORII_MID_SVG;
  document.getElementById('torii-gate-svg').innerHTML = TORII_GATE_SVG;
  document.getElementById('torii-fg-svg').innerHTML = TORII_FG_SVG;

  const chibiEl = document.getElementById('chibi-s1');
  chibiEl.innerHTML = renderCouple({ pose: 'walk', idPrefix: 's1' });

  // Interactive Surprise #1: Shrine Bell + Fireflies spelling Laura's name
  const bellBtn = document.createElement('button');
  bellBtn.type = 'button';
  bellBtn.className = 'shrine-bell-btn';
  bellBtn.setAttribute('data-stage-lock', '');
  bellBtn.setAttribute('aria-label', 'Ring the shrine bell');
  bellBtn.innerHTML = `
    <span class="shrine-bell-halo glow-pulse-ring" aria-hidden="true"></span>
    <svg class="shrine-bell-svg" viewBox="0 0 44 68" fill="none" aria-hidden="true">
      <line x1="22" y1="0" x2="22" y2="20" stroke="#e9cfa4" stroke-width="3"/>
      <ellipse cx="22" cy="30" rx="14" ry="12" fill="url(#sb-gold)" stroke="#8a622a" stroke-width="1.5"/>
      <path d="M12 31H32" stroke="#6e4b1c" stroke-width="2" stroke-linecap="round"/>
      <path d="M22 42V62" stroke="#e45848" stroke-width="4" stroke-linecap="round"/>
      <defs>
        <radialGradient id="sb-gold" cx="38%" cy="32%" r="70%">
          <stop offset="0" stop-color="#fff0b8"/>
          <stop offset="0.55" stop-color="#e3b14f"/>
          <stop offset="1" stop-color="#9e6d24"/>
        </radialGradient>
      </defs>
    </svg>
  `;

  const nameCanvas = document.createElement('canvas');
  nameCanvas.className = 'firefly-name-canvas';
  nameCanvas.setAttribute('aria-hidden', 'true');

  const hint = document.createElement('span');
  hint.className = 'surprise-hint';
  hint.style.top = 'calc(60svh)';
  hint.textContent = content.surprises.torii.hint;

  const toast = document.createElement('div');
  toast.className = 'surprise-toast';
  toast.style.bottom = 'calc(29.5svh + var(--safe-bottom))';
  toast.innerHTML = `<span class="surprise-toast-title">Wish Sent</span><p class="surprise-toast-text">${content.surprises.torii.message}</p>`;

  section.append(nameCanvas, bellBtn, hint, toast);

  let raf = 0;
  let active = false;

  const spellName = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    nameCanvas.width = Math.round(w * dpr);
    nameCanvas.height = Math.round(h * dpr);
    const ctx = nameCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const pts = sampleNamePoints(content.surprises.torii.spellName || content.recipient.toUpperCase(), w, h, isMobile ? 5 : 6);
    const t0 = performance.now();
    active = true;

    const tick = (now) => {
      if (!active) return;
      const elapsed = (now - t0) / 1000;
      const gather = Math.min(1, elapsed / 1.15);
      const ease = 1 - Math.pow(1 - gather, 3);
      const fade = elapsed > 4.6 ? Math.max(0, 1 - (elapsed - 4.6) / 1.2) : 1;

      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        const x = p.sx + (p.tx - p.sx) * ease + Math.sin(elapsed * 2 + p.p) * 1.4;
        const y = p.sy + (p.ty - p.sy) * ease + Math.cos(elapsed * 1.8 + p.p) * 1.2;
        const a = (0.45 + 0.55 * (0.5 + 0.5 * Math.sin(elapsed * 4 + p.p))) * fade;
        ctx.fillStyle = `rgba(255, 232, 148, ${a.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(x, y, 2.0, 0, Math.PI * 2);
        ctx.fill();
      }
      if (fade > 0.01) raf = requestAnimationFrame(tick);
      else {
        ctx.clearRect(0, 0, w, h);
        active = false;
      }
    };
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  };

  bellBtn.addEventListener('click', () => {
    SFX.bell();
    bellBtn.classList.remove('is-ringing');
    void bellBtn.offsetWidth;
    bellBtn.classList.add('is-ringing');
    hint.classList.add('is-done');
    toast.classList.add('is-open');
    if (!reducedMotion) spellName();
    setTimeout(() => toast.classList.remove('is-open'), 4400);
  });

  let firefliesHandle = null;
  let firefliesLoading = false;

  const ensureFireflies = async () => {
    if (reducedMotion || firefliesHandle || firefliesLoading) return;
    firefliesLoading = true;
    firefliesHandle = await mountFireflies('fireflies-canvas', { isMobile });
    firefliesLoading = false;
  };

  return {
    onEnter: () => {
      if (!firefliesHandle) ensureFireflies();
      else firefliesHandle.play();
    },
    onLeave: () => {
      firefliesHandle?.pause();
      active = false;
      cancelAnimationFrame(raf);
      const ctx = nameCanvas.getContext('2d');
      ctx?.clearRect(0, 0, nameCanvas.width, nameCanvas.height);
      toast.classList.remove('is-open');
    },
  };
}
