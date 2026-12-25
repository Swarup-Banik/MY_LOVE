/**
 * Scene 13: Anime-Film Climax Summer Fireworks Festival (Hanabi Taikai)
 *  - Rockets rise with glowing curved trails, pause briefly at apex, then burst
 *  - 5 authentic shapes: peony, golden willow, ring, crackle, heart
 *  - Depth layering (small dim distant bursts vs. large radiant close bursts)
 *  - Colours: gold, sakura pink, violet, aqua
 *  - Dynamic sky/water/character colour wash lighting on big bursts
 *  - Rippling mirror reflections across the river surface
 *  - Drifting translucent smoke puffs + floating warm ember sparks
 *  - 10-second choreographed arrival show -> grand finale heart + initials ("S ♥ L") -> gentle ambient loop
 *  - Tap anywhere in the sky to launch custom initials burst
 *  - Capped particle budget on mobile, zero work offscreen, calm reduced-motion mode
 */
import { SFX } from '../lib/sfx.js';

const PALETTE = [
  { name: 'gold',   core: '#fff8db', main: '#ffd978', rgb: '255, 217, 120' },
  { name: 'sakura', core: '#fff0f6', main: '#ff9ec2', rgb: '255, 158, 194' },
  { name: 'violet', core: '#f6eeff', main: '#c59bff', rgb: '197, 155, 255' },
  { name: 'aqua',   core: '#ebfcff', main: '#7eeaff', rgb: '126, 234, 255' },
];

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function sampleInitialsDots(text, cx, cy, scale = 1) {
  const off = document.createElement('canvas');
  off.width = 320;
  off.height = 110;
  const octx = off.getContext('2d');
  octx.fillStyle = '#fff';
  octx.font = '600 66px "Shippori Mincho", "Cormorant Garamond", Georgia, serif';
  octx.textAlign = 'center';
  octx.textBaseline = 'middle';
  octx.fillText(text, 160, 55);
  const data = octx.getImageData(0, 0, 320, 110).data;
  const pts = [];
  for (let y = 0; y < 110; y += 5) {
    for (let x = 0; x < 320; x += 5) {
      if (data[(y * 320 + x) * 4 + 3] > 140) {
        pts.push({ tx: cx + (x - 160) * scale, ty: cy + (y - 55) * scale });
      }
    }
  }
  return pts;
}

export function attachSummerFinale(section, canvas, content, { reducedMotion, isMobile }) {
  const ctx = canvas.getContext('2d');
  const chibi = section.querySelector('.extra-chibi');
  const lightWash = document.createElement('div');
  lightWash.className = 'hanabi-light-wash';
  lightWash.setAttribute('aria-hidden', 'true');
  section.appendChild(lightWash);

  const hint = document.createElement('span');
  hint.className = 'surprise-hint';
  hint.style.bottom = 'calc(28svh + var(--safe-bottom))';
  hint.textContent = content.surprises.fireworks.hint;

  const tapLayer = document.createElement('div');
  tapLayer.className = 'fireworks-tap-layer';
  tapLayer.setAttribute('data-stage-lock', '');
  tapLayer.setAttribute('role', 'button');
  tapLayer.setAttribute('aria-label', 'Tap the sky to launch initials fireworks');
  section.append(tapLayer, hint);

  let raf = 0;
  let running = false;
  let w = 0;
  let h = 0;
  let showElapsed = 0;
  let lastTime = 0;
  let nextAmbient = 11.4;
  let showCueIdx = 0;
  let lastSoundAt = 0;

  const rockets = [];
  const particles = [];
  const smoke = [];
  const sparks = Array.from({ length: isMobile ? 16 : 28 }, () => ({
    x: Math.random(), y: rand(0.58, 0.96), r: rand(0.9, 2.0),
    vx: rand(-0.008, 0.008), vy: rand(-0.02, -0.008), p: rand(0, 6.28),
  }));

  const MAX_PARTICLES = isMobile ? 340 : 620;
  const MAX_SMOKE = isMobile ? 14 : 24;
  const WATER_Y_RATIO = 0.67;

  // Dynamic sky / river / character colour lighting wash
  let washAlpha = 0;
  let washRgb = '255, 217, 120';

  const triggerWash = (rgb, strength = 0.28) => {
    if (reducedMotion) return;
    washRgb = rgb;
    washAlpha = Math.max(washAlpha, strength);
  };

  const canPlayBoom = (gapMs = 280) => {
    const now = performance.now();
    if (now - lastSoundAt < gapMs) return false;
    lastSoundAt = now;
    return true;
  };

  const resize = () => {
    const cw = section.clientWidth || window.innerWidth;
    const ch = section.clientHeight || window.innerHeight;
    if (cw !== w || ch !== h) {
      w = cw;
      h = ch;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  };

  const addSmoke = (x, y, rgb, scale = 1) => {
    if (smoke.length >= MAX_SMOKE) smoke.shift();
    smoke.push({
      x, y, r: (isMobile ? 28 : 44) * scale,
      alpha: 0.16 * Math.min(1, scale), rgb,
      vx: rand(-8, 12), vy: rand(-14, -6),
      life: 0, maxLife: rand(3.2, 4.8),
    });
  };

  const pushParticle = (p) => {
    if (particles.length >= MAX_PARTICLES) particles.shift();
    particles.push(p);
  };

  const spawnBurst = (x, y, { shape = 'peony', palette = pick(PALETTE), depth = 0.85, customText = null } = {}) => {
    const big = depth >= 0.9 || shape === 'heart' || customText;
    addSmoke(x, y, palette.rgb, depth);
    if (big) triggerWash(palette.rgb, shape === 'heart' ? 0.34 : 0.22);
    if (canPlayBoom(big ? 160 : 320)) SFX.hanabiBoom(big);

    if (customText) {
      const dots = sampleInitialsDots(customText, x, y, isMobile ? 0.84 : 1.08);
      for (const d of dots) {
        pushParticle({
          x, y, vx: (d.tx - x) * 3.1, vy: (d.ty - y) * 3.1,
          tx: d.tx, ty: d.ty, homing: true,
          color: palette.core, glow: palette.main, rgb: palette.rgb,
          size: isMobile ? 1.85 : 2.2, alpha: 1, life: 0, maxLife: rand(2.5, 3.1),
          gravity: 12, drag: 0.91, willow: false, crackle: false, trail: [],
        });
      }
      return;
    }

    if (shape === 'heart') {
      const count = isMobile ? 64 : 92;
      const sc = (isMobile ? 9.2 : 12.6) * depth;
      for (let i = 0; i < count; i++) {
        const th = (i / count) * Math.PI * 2;
        const hx = 16 * Math.pow(Math.sin(th), 3);
        const hy = -(13 * Math.cos(th) - 5 * Math.cos(2 * th) - 2 * Math.cos(3 * th) - Math.cos(4 * th));
        pushParticle({
          x, y, vx: hx * sc * 0.28, vy: hy * sc * 0.28,
          color: i % 3 === 0 ? palette.core : palette.main, glow: palette.main, rgb: palette.rgb,
          size: (isMobile ? 2.6 : 3.1) * depth, alpha: 1, life: 0, maxLife: rand(2.3, 2.9),
          gravity: 18, drag: 0.945, willow: false, crackle: false, trail: [],
        });
      }
      return;
    }

    if (shape === 'ring') {
      const count = isMobile ? 38 : 56;
      const spd = rand(110, 148) * depth * (isMobile ? 0.72 : 1);
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2;
        pushParticle({
          x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
          color: i % 2 === 0 ? palette.core : palette.main, glow: palette.main, rgb: palette.rgb,
          size: (isMobile ? 1.9 : 2.4) * depth, alpha: 1, life: 0, maxLife: rand(1.45, 1.95),
          gravity: 34, drag: 0.955, willow: false, crackle: false, trail: [],
        });
      }
      return;
    }

    if (shape === 'willow') {
      const count = isMobile ? 40 : 62;
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + rand(-0.08, 0.08);
        const spd = rand(65, 165) * depth * (isMobile ? 0.7 : 1);
        pushParticle({
          x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
          color: '#ffe5a3', glow: '#ffb84d', rgb: '255, 212, 122',
          size: (isMobile ? 1.8 : 2.2) * depth, alpha: 1, life: 0, maxLife: rand(2.2, 3.0),
          gravity: 68, drag: 0.952, willow: true, crackle: false, trail: [],
        });
      }
      return;
    }

    // peony & crackle
    const count = isMobile ? 42 : 66;
    const isCrackle = shape === 'crackle';
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = rand(45, 158) * depth * (isMobile ? 0.7 : 1);
      pushParticle({
        x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
        color: i % 3 === 0 ? palette.core : palette.main, glow: palette.main, rgb: palette.rgb,
        size: (isMobile ? 1.8 : 2.3) * depth, alpha: 1, life: 0, maxLife: rand(1.35, 2.0),
        gravity: 44, drag: 0.956, willow: false, crackle: isCrackle && i % 4 === 0, crackled: false, trail: [],
      });
    }
  };

  const launchRocket = ({
    xRatio = rand(0.18, 0.82),
    targetYRatio = rand(0.18, 0.42),
    shape = pick(['peony', 'willow', 'ring', 'crackle']),
    palette = pick(PALETTE),
    depth = rand(0.55, 1.05),
    customText = null,
    silent = false,
  } = {}) => {
    resize();
    if (!silent) SFX.rocketWhistle();
    const startX = w * xRatio + rand(-24, 24);
    const startY = h * WATER_Y_RATIO + 6;
    const targetX = w * xRatio;
    const targetY = h * targetYRatio;
    rockets.push({
      x: startX, y: startY, startX, startY, targetX, targetY,
      t: 0, riseDur: rand(0.75, 1.08), pauseDur: rand(0.14, 0.24),
      shape, palette, depth, customText, trail: [],
    });
  };

  // 10-second choreographed anime-film climax sequence!
  const SHOW_CUES = [
    { at: 0.2, fn: () => launchRocket({ xRatio: 0.34, targetYRatio: 0.34, shape: 'peony', palette: PALETTE[1], depth: 0.62 }) },
    { at: 1.3, fn: () => launchRocket({ xRatio: 0.68, targetYRatio: 0.28, shape: 'willow', palette: PALETTE[0], depth: 0.72 }) },
    { at: 2.5, fn: () => launchRocket({ xRatio: 0.26, targetYRatio: 0.36, shape: 'ring', palette: PALETTE[3], depth: 0.75 }) },
    { at: 3.1, fn: () => launchRocket({ xRatio: 0.76, targetYRatio: 0.32, shape: 'peony', palette: PALETTE[2], depth: 0.78 }) },
    { at: 4.1, fn: () => launchRocket({ xRatio: 0.5, targetYRatio: 0.25, shape: 'crackle', palette: PALETTE[0], depth: 0.92 }) },
    { at: 4.8, fn: () => launchRocket({ xRatio: 0.22, targetYRatio: 0.34, shape: 'willow', palette: PALETTE[0], depth: 0.68, silent: true }) },
    { at: 5.3, fn: () => launchRocket({ xRatio: 0.78, targetYRatio: 0.34, shape: 'ring', palette: PALETTE[1], depth: 0.8, silent: true }) },
    { at: 6.2, fn: () => {
      launchRocket({ xRatio: 0.24, targetYRatio: 0.32, shape: 'willow', palette: PALETTE[0], depth: 0.95 });
      launchRocket({ xRatio: 0.76, targetYRatio: 0.32, shape: 'willow', palette: PALETTE[0], depth: 0.95, silent: true });
    }},
    { at: 7.4, fn: () => {
      launchRocket({ xRatio: 0.5, targetYRatio: 0.35, shape: 'heart', palette: PALETTE[1], depth: 1.12 });
    }},
    { at: 8.6, fn: () => {
      spawnBurst(w * 0.5, h * 0.44, { palette: PALETTE[0], depth: 1.05, customText: content.initials || 'S ♥ L' });
    }},
  ];

  const drawReflection = (x, y, size, rgb, alpha, t, waterY) => {
    if (y >= waterY) return;
    const mirrorY = waterY + (waterY - y) * 0.42;
    if (mirrorY > h + 20) return;
    const wave = Math.sin(mirrorY * 0.14 + t * 4.2) * (3.5 + (mirrorY - waterY) * 0.035);
    ctx.fillStyle = `rgba(${rgb}, ${(alpha * 0.34).toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(x + wave, mirrorY, size * 2.2, size * 0.75, 0, 0, Math.PI * 2);
    ctx.fill();
  };

  const renderFrame = (now) => {
    if (!running) return;
    resize();
    const dt = Math.min(0.05, (now - lastTime) / 1000 || 0.016);
    lastTime = now;
    showElapsed += dt;

    // Choreographed 10s show cues
    while (showCueIdx < SHOW_CUES.length && showElapsed >= SHOW_CUES[showCueIdx].at) {
      SHOW_CUES[showCueIdx].fn();
      showCueIdx += 1;
    }
    if (showElapsed >= nextAmbient) {
      launchRocket({
        xRatio: rand(0.18, 0.82),
        targetYRatio: rand(0.2, 0.4),
        shape: pick(['peony', 'willow', 'ring', 'crackle', 'heart']),
        palette: pick(PALETTE),
        depth: rand(0.55, 0.96),
      });
      nextAmbient = showElapsed + rand(2.1, 3.6);
    }

    ctx.clearRect(0, 0, w, h);
    const waterY = h * WATER_Y_RATIO;

    // Decay atmospheric colour light wash on sky, water & chibi rim light
    washAlpha = Math.max(0, washAlpha - dt * 0.42);
    if (washAlpha > 0.005) {
      lightWash.style.background = `radial-gradient(ellipse 85% 65% at 50% 34%, rgba(${washRgb}, ${(washAlpha * 0.9).toFixed(3)}) 0%, rgba(${washRgb}, ${(washAlpha * 0.25).toFixed(3)}) 58%, transparent 82%)`;
      if (chibi) chibi.style.filter = `drop-shadow(0 -6px 14px rgba(${washRgb}, ${(washAlpha * 0.95).toFixed(2)}))`;
    } else {
      lightWash.style.background = 'none';
      if (chibi) chibi.style.filter = '';
    }

    // 1. Drifting translucent smoke puffs
    for (let i = smoke.length - 1; i >= 0; i--) {
      const s = smoke[i];
      s.life += dt;
      if (s.life >= s.maxLife) { smoke.splice(i, 1); continue; }
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.r += dt * 10;
      const a = s.alpha * (1 - s.life / s.maxLife);
      const g = ctx.createRadialGradient(s.x, s.y, s.r * 0.1, s.x, s.y, s.r);
      g.addColorStop(0, `rgba(${s.rgb}, ${(a * 0.85).toFixed(3)})`);
      g.addColorStop(0.55, `rgba(180, 188, 220, ${(a * 0.35).toFixed(3)})`);
      g.addColorStop(1, 'rgba(120, 128, 160, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Rising rockets (with luminous additive glow trail + brief apex pause!)
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.t += dt;
      if (r.t <= r.riseDur) {
        const k = r.t / r.riseDur;
        const ease = 1 - Math.pow(1 - k, 2.4);
        r.x = r.startX + (r.targetX - r.startX) * ease;
        r.y = r.startY + (r.targetY - r.startY) * ease;
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 10) r.trail.shift();

        ctx.beginPath();
        for (let j = 0; j < r.trail.length; j++) {
          const pt = r.trail[j];
          if (j === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = `rgba(${r.palette.rgb}, ${(0.72 * r.depth).toFixed(2)})`;
        ctx.lineWidth = 2.0 * r.depth;
        ctx.stroke();

        ctx.fillStyle = r.palette.core;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.6 * r.depth, 0, Math.PI * 2);
        ctx.fill();
        drawReflection(r.x, r.y, 2.2, r.palette.rgb, 0.55, showElapsed, waterY);
      } else if (r.t <= r.riseDur + r.pauseDur) {
        // Suspended magical beat at apex right before bursting!
        const g = (1 - (r.t - r.riseDur) / r.pauseDur);
        ctx.fillStyle = `rgba(255, 250, 232, ${(g * 0.85).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(r.targetX, r.targetY, 3.2 * r.depth, 0, Math.PI * 2);
        ctx.fill();
      } else {
        spawnBurst(r.targetX, r.targetY, r);
        rockets.splice(i, 1);
      }
    }

    // 3. Burst particles + trails + water mirror reflections
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        if (p.crackle && !p.crackled && particles.length < MAX_PARTICLES - 10) {
          p.crackled = true;
          for (let c = 0; c < 4; c++) {
            const ang = Math.random() * Math.PI * 2;
            pushParticle({
              x: p.x, y: p.y, vx: Math.cos(ang) * 42, vy: Math.sin(ang) * 42,
              color: '#fff8db', glow: p.glow, rgb: p.rgb,
              size: 1.4, alpha: 0.95, life: 0, maxLife: 0.42,
              gravity: 40, drag: 0.92, willow: false, crackle: false, trail: [],
            });
          }
        }
        particles.splice(i, 1);
        continue;
      }

      if (p.homing) {
        p.x += (p.tx - p.x) * Math.min(1, dt * 6.5);
        p.y += (p.ty - p.y) * Math.min(1, dt * 6.5) + dt * 5;
      } else {
        p.vx *= Math.pow(p.drag, dt * 60);
        p.vy *= Math.pow(p.drag, dt * 60);
        p.vy += p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }

      const k = p.life / p.maxLife;
      const alpha = Math.pow(1 - k, p.willow ? 1.15 : 1.55);

      if (p.willow || p.size >= 2.0) {
        p.trail.push({ x: p.x, y: p.y });
        const maxLen = p.willow ? (isMobile ? 6 : 9) : 4;
        if (p.trail.length > maxLen) p.trail.shift();
        if (p.trail.length > 1) {
          ctx.beginPath();
          for (let j = 0; j < p.trail.length; j++) {
            if (j === 0) ctx.moveTo(p.trail[j].x, p.trail[j].y);
            else ctx.lineTo(p.trail[j].x, p.trail[j].y);
          }
          ctx.strokeStyle = `rgba(${p.rgb}, ${(alpha * (p.willow ? 0.78 : 0.42)).toFixed(3)})`;
          ctx.lineWidth = p.size * 0.95;
          ctx.stroke();
        }
      }

      // Soft outer radiant glow + crisp white-hot core
      ctx.fillStyle = `rgba(${p.rgb}, ${(alpha * 0.48).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 2.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.min(1, alpha * 1.15);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (p.willow ? 1 : 1 - k * 0.3), 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Mirror every bright spark softly in the rippling river
      if (alpha > 0.24 && (i % 2 === 0 || !isMobile)) {
        drawReflection(p.x, p.y, p.size, p.rgb, alpha, showElapsed, waterY);
      }
    }
    ctx.restore();

    // 4. Floating warm ember sparks drifting softly above the river
    for (const sp of sparks) {
      const x = ((sp.x + showElapsed * sp.vx + Math.sin(showElapsed + sp.p) * 0.015) % 1 + 1) % 1 * w;
      const y = ((sp.y + showElapsed * sp.vy) % 1 + 1) % 1 * h;
      const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(showElapsed * 2.5 + sp.p));
      ctx.fillStyle = `rgba(255, 224, 152, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(x, y, sp.r, 0, Math.PI * 2);
      ctx.fill();
    }

    raf = requestAnimationFrame(renderFrame);
  };

  // Tap sky to launch custom initials firework burst ("S ♥ L")!
  tapLayer.addEventListener('click', (e) => {
    hint.classList.add('is-done');
    const rect = section.getBoundingClientRect();
    const xRatio = Math.max(0.2, Math.min(0.8, (e.clientX - rect.left) / Math.max(1, w)));
    const yRatio = Math.max(0.18, Math.min(0.46, (e.clientY - rect.top) / Math.max(1, h)));
    launchRocket({
      xRatio, targetYRatio: yRatio,
      palette: pick(PALETTE), depth: 1.08,
      customText: content.initials || 'S ♥ L',
    });
  });

  const drawCalmReduced = () => {
    resize();
    ctx.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.42;
    const dots = sampleInitialsDots(content.initials || 'S ♥ L', cx, cy, isMobile ? 0.85 : 1.05);
    ctx.fillStyle = 'rgba(255, 226, 162, 0.85)';
    for (const d of dots) {
      ctx.beginPath();
      ctx.arc(d.tx, d.ty, 1.9, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  return {
    onEnter: () => {
      resize();
      if (reducedMotion) {
        drawCalmReduced();
        return;
      }
      running = true;
      showElapsed = 0;
      showCueIdx = 0;
      nextAmbient = 11.2;
      rockets.length = 0;
      particles.length = 0;
      smoke.length = 0;
      lastTime = performance.now();
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(renderFrame);
    },
    onLeave: () => {
      running = false;
      cancelAnimationFrame(raf);
      rockets.length = 0;
      particles.length = 0;
      smoke.length = 0;
      washAlpha = 0;
      lightWash.style.background = 'none';
      if (chibi) chibi.style.filter = '';
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    },
  };
}
