/**
 * Interactive surprises for Scenes 7–15 (numbered 6–14 in user's list):
 *  - #6 Bamboo forest: brush bamboo -> paper wish tag swings down
 *  - #7 Kyoto rain: tap -> vermilion wagasa umbrella opens over both characters
 *  - #8 Snowy onsen: wipe away steam canvas -> uncovers hidden message
 *  - #9 Seaside: open floating bottle -> unrolls short note
 *  - #10 Firefly valley: press & hold screen -> fireflies gather into a glowing heart
 *  - #11 Autumn temple: shake omikuji box -> draw sweet fortune slip
 *  - #12 Summer fireworks: tap sky -> firework bursts into initials ("S ♥ L")
 *  - #13 Wisteria garden: touch blossom -> reveals first memory
 *  - #14 Starry sky: tap/connect stars -> lights up a constellation heart
 */
import { SFX } from '../lib/sfx.js';

function makeHint(text, style = '') {
  const el = document.createElement('span');
  el.className = 'surprise-hint';
  if (style) el.style.cssText = style;
  el.textContent = text;
  return el;
}

function makeToast(title, text, style = '') {
  const el = document.createElement('div');
  el.className = 'surprise-toast';
  if (style) el.style.cssText = style;
  el.innerHTML = `<span class="surprise-toast-title">${title}</span><p class="surprise-toast-text">${text}</p>`;
  return el;
}

// Sample particle dots spelling short initials string (e.g. "S ♥ L")
function sampleInitials(text, w, h, cx, cy) {
  const off = document.createElement('canvas');
  off.width = 320;
  off.height = 120;
  const octx = off.getContext('2d');
  octx.fillStyle = '#fff';
  octx.font = '600 68px "Cormorant Garamond", Georgia, serif';
  octx.textAlign = 'center';
  octx.textBaseline = 'middle';
  octx.fillText(text, 160, 60);
  const data = octx.getImageData(0, 0, 320, 120).data;
  const pts = [];
  for (let y = 0; y < 120; y += 5) {
    for (let x = 0; x < 320; x += 5) {
      if (data[(y * 320 + x) * 4 + 3] > 140) {
        pts.push({ tx: cx + (x - 160) * 0.9, ty: cy + (y - 60) * 0.9, sx: cx, sy: cy });
      }
    }
  }
  return pts;
}

export function attachExtraSurprise(scene, sceneNum, content, { reducedMotion, isMobile }) {
  const S = content.surprises;
  let cleanup = () => {};

  /* #6 Bamboo Forest — Brush bamboo -> paper wish tag swings down */
  if (sceneNum === 7) {
    const zone = document.createElement('div');
    zone.className = 'bamboo-touch-zone';
    zone.setAttribute('data-stage-lock', '');
    zone.setAttribute('role', 'button');
    zone.setAttribute('aria-label', 'Brush the bamboo for a wish tag');

    const tag = document.createElement('div');
    tag.className = 'bamboo-tanzaku';
    tag.innerHTML = `<div class="tanzaku-cord"></div><div class="tanzaku-paper">${S.bamboo.wish}</div>`;

    const hint = makeHint(S.bamboo.hint, 'bottom: calc(28svh + var(--safe-bottom));');
    scene.append(zone, tag, hint);

    let down = false;
    let brushDist = 0;
    let lastX = 0;
    let opened = false;

    const triggerTag = () => {
      if (opened) return;
      opened = true;
      SFX.bamboo();
      hint.classList.add('is-done');
      tag.classList.add('is-open');
      // Immediately release scroll/swipe lock so the user can always move on
      zone.classList.add('is-done');
      zone.removeAttribute('data-stage-lock');
      zone.style.pointerEvents = 'none';
    };

    zone.addEventListener('pointerdown', (e) => {
      if (opened) return;
      down = true;
      brushDist = 0;
      lastX = e.clientX;
    });
    zone.addEventListener('pointermove', (e) => {
      if (!down || opened) return;
      brushDist += Math.abs(e.clientX - lastX);
      lastX = e.clientX;
      if (brushDist > 24) triggerTag();
    });
    zone.addEventListener('pointerup', () => { down = false; });
    zone.addEventListener('pointercancel', () => { down = false; });
    zone.addEventListener('click', triggerTag);
    return { onLeave: () => {} };
  }

  /* #7 Kyoto Rain — Tap -> vermilion wagasa umbrella opens directly over both characters */
  if (sceneNum === 8) {
    const chibiHost = scene.querySelector('.extra-chibi') || scene;
    const zone = document.createElement('button');
    zone.type = 'button';
    zone.className = 'kyoto-umbrella-zone';
    zone.setAttribute('data-stage-lock', '');
    zone.setAttribute('aria-label', 'Open umbrella over characters');
    zone.innerHTML = `
      <svg class="wagasa-umbrella" viewBox="0 0 200 148" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="wg-canopy" x1="100" y1="12" x2="100" y2="86" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="#c93632"/>
            <stop offset="0.7" stop-color="#e35a4b"/>
            <stop offset="1" stop-color="#f7e2cb"/>
          </linearGradient>
        </defs>
        <line x1="100" y1="12" x2="100" y2="142" stroke="#4a2e22" stroke-width="4" stroke-linecap="round"/>
        <path d="M100 18C52 22 14 48 6 82C36 74 68 74 100 84C132 74 164 74 194 82C186 48 148 22 100 18Z" fill="url(#wg-canopy)" stroke="#7a1e1d" stroke-width="2"/>
        <path d="M100 18V84M100 18C76 38 56 58 46 76M100 18C124 38 144 58 154 76" stroke="#852220" stroke-width="1.3" opacity="0.55"/>
        <circle cx="100" cy="15" r="5" fill="#4a2e22"/>
      </svg>
    `;
    const hint = makeHint(S.kyoto.hint, 'bottom: calc(30svh + var(--safe-bottom));');
    const toast = makeToast('Under One Umbrella', S.kyoto.message, 'top: calc(40svh + var(--safe-top));');
    chibiHost.append(zone);
    scene.append(hint, toast);

    zone.addEventListener('click', () => {
      SFX.umbrella();
      hint.classList.add('is-done');
      const open = zone.classList.toggle('is-open');
      toast.classList.toggle('is-open', open);
    });
    return { onLeave: () => toast.classList.remove('is-open') };
  }

  /* #8 Snowy Onsen — Wipe away soft drifting full-bleed mist (no white box!) to uncover hidden message */
  if (sceneNum === 9) {
    const stage = document.createElement('div');
    stage.className = 'onsen-steam-stage';
    stage.setAttribute('data-stage-lock', '');
    stage.innerHTML = `
      <div class="onsen-hidden-msg">
        <span class="surprise-toast-title">Warm & Hidden</span>
        <p>${S.onsen.hiddenMessage}</p>
      </div>
      <canvas class="onsen-steam-canvas" aria-label="Wipe away the drifting mist"></canvas>
    `;
    const hint = makeHint(S.onsen.hint, 'top: calc(38.5svh + var(--safe-top));');
    scene.append(stage, hint);

    const canvas = stage.querySelector('.onsen-steam-canvas');
    const ctx = canvas.getContext('2d');
    let wiped = false;
    let wiping = false;
    let strokes = 0;

    // Seed soft organic drifting mist puffs across the center hot-spring zone (NO rectangular edges!)
    const fillSteam = () => {
      const rect = stage.getBoundingClientRect();
      const w = Math.max(320, Math.round(rect.width || window.innerWidth));
      const h = Math.max(220, Math.round(rect.height || window.innerHeight * 0.5));
      canvas.width = w;
      canvas.height = h;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const puffs = 38;
      for (let i = 0; i < puffs; i++) {
        const ang = (i / puffs) * Math.PI * 2 + Math.random() * 0.4;
        const spreadX = w * (0.04 + Math.random() * 0.36);
        const spreadY = h * (0.04 + Math.random() * 0.24);
        const px = cx + Math.cos(ang) * spreadX;
        const py = cy + Math.sin(ang) * spreadY;
        const rad = Math.min(w, h) * (0.28 + Math.random() * 0.22);
        const g = ctx.createRadialGradient(px, py, rad * 0.08, px, py, rad);
        g.addColorStop(0, 'rgba(244, 248, 255, 0.8)');
        g.addColorStop(0.5, 'rgba(226, 238, 252, 0.54)');
        g.addColorStop(1, 'rgba(210, 228, 248, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const eraseAt = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * canvas.width;
      const y = ((clientY - rect.top) / rect.height) * canvas.height;
      // Feathered soft-brush eraser so wiping feels like parting real warm steam!
      ctx.globalCompositeOperation = 'destination-out';
      const brush = ctx.createRadialGradient(x, y, 8, x, y, 64);
      brush.addColorStop(0, 'rgba(0, 0, 0, 0.95)');
      brush.addColorStop(0.55, 'rgba(0, 0, 0, 0.5)');
      brush.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = brush;
      ctx.beginPath();
      ctx.arc(x, y, 64, 0, Math.PI * 2);
      ctx.fill();
      strokes += 1;
      if (strokes === 3) hint.classList.add('is-done');
      if (!wiped && strokes >= 14) {
        wiped = true;
        SFX.steamReveal();
        stage.classList.add('is-cleared');
        stage.removeAttribute('data-stage-lock');
        stage.style.pointerEvents = 'none';
      }
    };

    canvas.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      wiping = true;
      canvas.setPointerCapture?.(e.pointerId);
      eraseAt(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!wiping) return;
      e.stopPropagation();
      eraseAt(e.clientX, e.clientY);
    });
    canvas.addEventListener('pointerup', () => { wiping = false; });
    canvas.addEventListener('pointercancel', () => { wiping = false; });

    if (reducedMotion) {
      stage.classList.add('is-cleared');
      stage.removeAttribute('data-stage-lock');
      stage.style.pointerEvents = 'none';
      hint.classList.add('is-done');
    } else {
      setTimeout(fillSteam, 50);
    }
    return {
      onEnter: () => { if (!wiped && !reducedMotion) fillSteam(); },
    };
  }

  /* #9 Seaside — Grounded message bottle (half-buried at shoreline in landscape, on path in portrait) */
  if (sceneNum === 10) {
    const plane = scene.querySelector('.ex-ground-plane') || scene;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bottle-btn bottle-grounded';
    btn.setAttribute('data-stage-lock', '');
    btn.setAttribute('aria-label', 'Open the message bottle');
    btn.innerHTML = `
      <span class="bottle-cast-shadow" aria-hidden="true"></span>
      <span class="bottle-contact-shadow" aria-hidden="true"></span>
      <span class="bottle-halo glow-pulse-ring" aria-hidden="true"></span>
      <span class="bottle-tilt-wrap" aria-hidden="true">
        <svg class="bottle-svg" viewBox="0 0 56 76">
          <defs>
            <linearGradient id="btl-glass" x1="12" y1="20" x2="44" y2="70" gradientUnits="userSpaceOnUse">
              <stop offset="0" stop-color="rgba(232, 248, 252, 0.78)"/>
              <stop offset="0.55" stop-color="rgba(166, 214, 224, 0.56)"/>
              <stop offset="1" stop-color="rgba(128, 178, 194, 0.62)"/>
            </linearGradient>
          </defs>
          <rect x="21" y="6" width="14" height="10" rx="2" fill="#a8764f"/>
          <rect x="20" y="15" width="16" height="12" rx="3" fill="rgba(218, 242, 248, 0.76)" stroke="rgba(255,255,255,0.9)" stroke-width="1.2"/>
          <path d="M18 26H38L44 42V64C44 69 40 72 35 72H21C16 72 12 69 12 64V42L18 26Z" fill="url(#btl-glass)" stroke="rgba(244,252,255,0.92)" stroke-width="1.4"/>
          <path d="M17 34C15.5 44 15.5 55 16.5 64" stroke="rgba(255,255,255,0.6)" stroke-width="1.6" stroke-linecap="round"/>
          <rect x="20" y="40" width="16" height="24" rx="3" fill="#f7e8ca" stroke="#d9be92" stroke-width="0.9" transform="rotate(-10 28 52)"/>
        </svg>
        <span class="bottle-sand-lip" aria-hidden="true"></span>
      </span>
    `;
    const scrollCard = document.createElement('div');
    scrollCard.className = 'bottle-scroll-card';
    scrollCard.setAttribute('data-stage-lock', '');
    scrollCard.innerHTML = `
      <span class="surprise-toast-title" style="color:#8f5838;">${S.seaside.noteTitle}</span>
      <p class="font-display" style="font-size:1.18rem;line-height:1.4;margin:0.35rem 0;">${S.seaside.note}</p>
      <button type="button" class="close-note-btn">Fold note</button>
    `;
    const hint = makeHint(S.seaside.hint, 'bottom: calc(36svh + var(--safe-bottom));');
    plane.append(btn);
    scene.append(scrollCard, hint);

    btn.addEventListener('click', () => {
      SFX.pop();
      hint.classList.add('is-done');
      btn.classList.add('is-opened');
      scrollCard.classList.add('is-open');
    });
    scrollCard.querySelector('.close-note-btn').addEventListener('click', () => {
      scrollCard.classList.remove('is-open');
      btn.classList.remove('is-opened');
    });
    return { onLeave: () => scrollCard.classList.remove('is-open') };
  }

  /* #10 Firefly Valley — Press & hold screen -> fireflies form a glowing heart */
  if (sceneNum === 11) {
    const zone = document.createElement('div');
    zone.className = 'firefly-hold-zone';
    zone.setAttribute('data-stage-lock', '');
    zone.setAttribute('role', 'button');
    zone.setAttribute('aria-label', 'Press and hold to gather fireflies into a heart');
    zone.innerHTML = `<span class="firefly-hold-ring glow-pulse-ring" aria-hidden="true"></span>`;

    const hCanvas = document.createElement('canvas');
    hCanvas.className = 'firefly-name-canvas';
    hCanvas.setAttribute('aria-hidden', 'true');

    const hint = makeHint(S.fireflies.hint, 'bottom: calc(29svh + var(--safe-bottom));');
    const toast = makeToast('Heart of Light', S.fireflies.message, 'bottom: calc(29svh + var(--safe-bottom));');
    scene.append(hCanvas, zone, hint, toast);

    let raf = 0;
    let holdTimer = null;
    let active = false;

    const formHeart = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      hCanvas.width = Math.round(w * dpr);
      hCanvas.height = Math.round(h * dpr);
      const ctx = hCanvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const scale = Math.min(w * 0.022, 9.8);
      const cx = w / 2;
      const cy = h * 0.49;
      const bugs = Array.from({ length: isMobile ? 54 : 74 }, (_, i) => {
        const th = (i / (isMobile ? 54 : 74)) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(th), 3);
        const hy = -(13 * Math.cos(th) - 5 * Math.cos(2 * th) - 2 * Math.cos(3 * th) - Math.cos(4 * th));
        return { sx: Math.random() * w, sy: Math.random() * h, tx: cx + hx * scale, ty: cy + hy * scale, p: Math.random() * 6.28 };
      });

      const t0 = performance.now();
      active = true;
      SFX.heart();
      zone.classList.add('is-formed');
      hint.classList.add('is-done');
      toast.classList.add('is-open');

      const tick = (now) => {
        if (!active) return;
        const e = (now - t0) / 1000;
        const ease = 1 - Math.pow(1 - Math.min(1, e / 1.1), 3);
        const beat = 1 + Math.sin(e * 3.8) * 0.04;
        ctx.clearRect(0, 0, w, h);
        for (const b of bugs) {
          const tx = cx + (b.tx - cx) * beat;
          const ty = cy + (b.ty - cy) * beat;
          const x = b.sx + (tx - b.sx) * ease;
          const y = b.sy + (ty - b.sy) * ease;
          const g = ctx.createRadialGradient(x, y, 0, x, y, 11);
          g.addColorStop(0, 'rgba(244, 255, 186, 0.96)');
          g.addColorStop(1, 'rgba(170, 244, 122, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, 11, 0, Math.PI * 2);
          ctx.fill();
        }
        if (e < 6.5) raf = requestAnimationFrame(tick);
        else { ctx.clearRect(0, 0, w, h); toast.classList.remove('is-open'); zone.classList.remove('is-formed'); active = false; }
      };
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };

    const startHold = (e) => {
      e.stopPropagation();
      zone.classList.add('is-holding');
      clearTimeout(holdTimer);
      holdTimer = setTimeout(formHeart, 580);
    };
    const endHold = () => {
      zone.classList.remove('is-holding');
      clearTimeout(holdTimer);
    };
    zone.addEventListener('pointerdown', startHold);
    zone.addEventListener('pointerup', endHold);
    zone.addEventListener('pointercancel', endHold);

    return {
      onLeave: () => {
        active = false;
        cancelAnimationFrame(raf);
        clearTimeout(holdTimer);
        toast.classList.remove('is-open');
      },
    };
  }

  /* #11 Autumn Temple — Draw sweet omikuji fortune slip */
  if (sceneNum === 12) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'omikuji-btn';
    btn.setAttribute('data-stage-lock', '');
    btn.setAttribute('aria-label', 'Draw a fortune slip');
    btn.innerHTML = `
      <span class="bottle-halo glow-pulse-ring" style="left:3px;top:14px;" aria-hidden="true"></span>
      <svg viewBox="0 0 64 84" width="58" height="78" aria-hidden="true">
        <polygon points="18,12 46,12 54,24 54,74 10,74 10,24" fill="#8f4f2f" stroke="#f0c888" stroke-width="2"/>
        <rect x="20" y="34" width="24" height="28" rx="3" fill="#fff4e0"/>
        <path d="M27 42H37M32 39V57M27 52H37" stroke="#a62e28" stroke-width="2" stroke-linecap="round"/>
        <rect x="29" y="2" width="6" height="14" rx="2" fill="#f7e2b5"/>
      </svg>
    `;
    const slip = document.createElement('div');
    slip.className = 'omikuji-slip';
    slip.setAttribute('data-stage-lock', '');
    slip.innerHTML = `<span class="omikuji-rank" id="omk-rank"></span><p class="font-display" id="omk-text" style="font-size:1.25rem;margin:0;line-height:1.35;"></p><button type="button" class="close-note-btn" style="margin-top:0.8rem;border:none;background:rgba(184,52,42,0.14);color:#8a2822;font-size:0.68rem;padding:0.32rem 0.78rem;border-radius:999px;cursor:pointer;">Draw again</button>`;
    const hint = makeHint(S.autumn.hint, 'bottom: calc(29svh + var(--safe-bottom));');
    scene.append(btn, slip, hint);

    let fIdx = 0;
    const drawFortune = () => {
      SFX.fortune();
      hint.classList.add('is-done');
      btn.classList.remove('is-shaking');
      void btn.offsetWidth;
      btn.classList.add('is-shaking');
      const f = S.autumn.fortunes[fIdx % S.autumn.fortunes.length];
      fIdx += 1;
      slip.querySelector('#omk-rank').textContent = f.rank;
      slip.querySelector('#omk-text').textContent = f.text;
      slip.classList.add('is-open');
    };
    btn.addEventListener('click', drawFortune);
    slip.querySelector('.close-note-btn').addEventListener('click', drawFortune);
    return { onLeave: () => slip.classList.remove('is-open') };
  }

  /* #12 Summer Fireworks — Tap sky to launch fireworks showing initials ("S ♥ L") */
  if (sceneNum === 13) {
    const layer = document.createElement('div');
    layer.className = 'fireworks-tap-layer';
    layer.setAttribute('data-stage-lock', '');
    layer.setAttribute('role', 'button');
    layer.setAttribute('aria-label', 'Tap the sky to launch initials fireworks');

    const initCanvas = document.createElement('canvas');
    initCanvas.className = 'firefly-name-canvas';
    initCanvas.setAttribute('aria-hidden', 'true');

    const hint = makeHint(S.fireworks.hint, 'bottom: calc(29svh + var(--safe-bottom));');
    scene.append(initCanvas, layer, hint);

    let raf = 0;
    const bursts = [];
    const ctx = initCanvas.getContext('2d');

    const renderBursts = (now) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        const e = (now - b.t0) / 1000;
        if (e > 2.6) { bursts.splice(i, 1); continue; }
        const ease = 1 - Math.pow(1 - Math.min(1, e / 0.72), 3);
        const alpha = e > 1.3 ? Math.max(0, 1 - (e - 1.3) / 1.3) : 1;
        for (const p of b.pts) {
          const x = p.sx + (p.tx - p.sx) * ease;
          const y = p.sy + (p.ty - p.sy) * ease + e * e * 10;
          ctx.fillStyle = `rgba(255, 224, 162, ${(alpha * 0.92).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(x, y, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (bursts.length) raf = requestAnimationFrame(renderBursts);
    };

    layer.addEventListener('click', (e) => {
      SFX.firework();
      hint.classList.add('is-done');
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      initCanvas.width = Math.round(w * dpr);
      initCanvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = Math.max(110, Math.min(w - 110, e.clientX));
      const cy = Math.max(130, Math.min(h * 0.56, e.clientY));
      bursts.push({ t0: performance.now(), pts: sampleInitials(content.initials || 'S ♥ L', w, h, cx, cy) });
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(renderBursts);
    });

    return {
      onLeave: () => {
        bursts.length = 0;
        cancelAnimationFrame(raf);
        ctx.clearRect(0, 0, initCanvas.width, initCanvas.height);
      },
    };
  }

  /* #13 Wisteria Garden — Touch a glowing blossom to reveal our first memory */
  if (sceneNum === 14) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'wisteria-blossom-btn';
    btn.setAttribute('data-stage-lock', '');
    btn.setAttribute('aria-label', 'Touch glowing wisteria blossom');
    btn.innerHTML = `
      <span class="wisteria-halo glow-pulse-ring" aria-hidden="true"></span>
      <svg viewBox="0 0 40 60" width="32" height="50" aria-hidden="true">
        <ellipse cx="20" cy="14" rx="11" ry="12" fill="#e6c4ff"/>
        <ellipse cx="20" cy="30" rx="9" ry="11" fill="#d3a4fa"/>
        <ellipse cx="20" cy="46" rx="6" ry="9" fill="#f7e8ff"/>
      </svg>
    `;
    const hint = makeHint(S.wisteria.hint, 'bottom: calc(29svh + var(--safe-bottom));');
    const toast = makeToast(S.wisteria.memoryTitle, S.wisteria.memoryText, 'bottom: calc(29svh + var(--safe-bottom));');
    scene.append(btn, hint, toast);

    btn.addEventListener('click', () => {
      SFX.chime();
      hint.classList.add('is-done');
      toast.classList.toggle('is-open');
    });
    return { onLeave: () => toast.classList.remove('is-open') };
  }

  /* #14 Starry Sky — Connect the 7 stars into a glowing heart constellation */
  if (sceneNum === 15) {
    const pts = [
      [195, 130], [140, 80], [80, 128], [195, 250], [310, 128], [250, 80], [195, 130],
    ];
    const uniqueStars = pts.slice(0, 6);
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 390 300');
    svg.setAttribute('class', 'constellation-svg');
    svg.setAttribute('data-stage-lock', '');
    svg.setAttribute('aria-label', 'Connect the stars into a heart');

    svg.innerHTML = `
      <path class="constellation-heart-glow" d="M195 250 L80 128 C58 84 114 48 158 92 L195 130 L232 92 C276 48 332 84 310 128 Z"/>
      <g class="constellation-lines"></g>
      ${uniqueStars
        .map(
          ([x, y], i) => `
          <g class="constellation-star-btn" data-si="${i}" role="button" tabindex="0" aria-label="Star ${i + 1}">
            <circle cx="${x}" cy="${y}" r="24" fill="transparent"/>
            <circle class="glow-pulse-ring" cx="${x}" cy="${y}" r="12" fill="rgba(255,232,168,0.28)"/>
            <circle class="constellation-star-core" cx="${x}" cy="${y}" r="5.5"/>
          </g>
        `
        )
        .join('')}
    `;
    const hint = makeHint(S.stars.hint, 'bottom: calc(29svh + var(--safe-bottom));');
    const toast = makeToast('Constellation Complete', S.stars.message, 'bottom: calc(29svh + var(--safe-bottom));');
    scene.append(svg, hint, toast);

    const linesG = svg.querySelector('.constellation-lines');
    const starBtns = Array.from(svg.querySelectorAll('.constellation-star-btn'));
    const visited = [];

    const lightStar = (idx) => {
      if (visited.includes(idx)) return;
      visited.push(idx);
      starBtns[idx].classList.add('is-lit');
      SFX.star(visited.length - 1);
      if (visited.length > 1) {
        const [x1, y1] = uniqueStars[visited[visited.length - 2]];
        const [x2, y2] = uniqueStars[idx];
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('class', 'constellation-line');
        line.setAttribute('x1', x1); line.setAttribute('y1', y1);
        line.setAttribute('x2', x2); line.setAttribute('y2', y2);
        linesG.appendChild(line);
      }
      if (visited.length === uniqueStars.length) {
        // Close the heart loop!
        const [x1, y1] = uniqueStars[visited[visited.length - 1]];
        const [x2, y2] = uniqueStars[visited[0]];
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('class', 'constellation-line');
        line.setAttribute('x1', x1); line.setAttribute('y1', y1);
        line.setAttribute('x2', x2); line.setAttribute('y2', y2);
        linesG.appendChild(line);

        svg.classList.add('is-complete');
        hint.classList.add('is-done');
        toast.classList.add('is-open');
        SFX.heart();
      }
    };

    svg.addEventListener('click', (e) => {
      const g = e.target.closest('.constellation-star-btn');
      if (g) lightStar(Number(g.dataset.si));
    });
    return { onLeave: () => toast.classList.remove('is-open') };
  }

  return { cleanup };
}
