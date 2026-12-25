/**
 * Bespoke real-time weather & light Canvas FX for Scenes 7–15.
 * Every canvas runs ONLY while intersecting the viewport (IntersectionObserver)
 * and uses reduced particle counts on mobile for smooth 60fps performance.
 */

const rand = (a, b) => a + Math.random() * (b - a);

function makeLoop(section, canvas, drawFn) {
  const ctx = canvas.getContext('2d');
  let raf = 0;
  let running = false;
  let w = 0;
  let h = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const cw = canvas.clientWidth || window.innerWidth;
    const ch = canvas.clientHeight || window.innerHeight;
    if (cw !== w || ch !== h) {
      w = cw;
      h = ch;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  };

  const frame = (ms) => {
    if (!running) return;
    resize();
    drawFn(ctx, w, h, ms / 1000);
    raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (running) return;
    running = true;
    resize();
    raf = requestAnimationFrame(frame);
  };

  const stop = () => {
    running = false;
    cancelAnimationFrame(raf);
  };

  // Controlled directly by stage-controller onEnter/onLeave so hidden stacked worlds cost 0% CPU
  resize();
  return { start, stop, destroy: stop };
}

export function attachSceneFX(section, canvas, effectKey, { isMobile }) {
  const n = (desk, mob) => (isMobile ? mob : desk);

  switch (effectKey) {
    /* SCENE 7: Bamboo Forest — drifting golden dust motes + falling bamboo leaves */
    case 'bamboo': {
      const motes = Array.from({ length: n(48, 26) }, () => ({
        x: Math.random(), y: Math.random(), r: rand(1.1, 2.8),
        vx: rand(0.004, 0.012), vy: rand(-0.008, -0.002), p: rand(0, 6.28),
      }));
      const leaves = Array.from({ length: n(24, 14) }, () => ({
        x: Math.random(), y: Math.random(), len: rand(10, 18),
        sp: rand(0.025, 0.055), sway: rand(0.02, 0.05), p: rand(0, 6.28),
        rot: rand(0, 6.28), rSpeed: rand(-1.4, 1.4),
        color: Math.random() > 0.35 ? 'rgba(138, 198, 108, 0.85)' : 'rgba(214, 232, 134, 0.82)',
      }));

      return makeLoop(section, canvas, (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        // Glowing golden dust motes in sunbeams
        for (const m of motes) {
          const x = ((m.x + t * m.vx + Math.sin(t * 0.7 + m.p) * 0.015) % 1 + 1) % 1 * w;
          const y = ((m.y + t * m.vy) % 1 + 1) % 1 * h;
          const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 2.1 + m.p));
          ctx.fillStyle = `rgba(255, 246, 194, ${a.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(x, y, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
        // Slender drifting bamboo leaves
        for (const l of leaves) {
          const x = ((l.x + Math.sin(t * 0.9 + l.p) * l.sway + t * 0.012) % 1 + 1) % 1 * w;
          const y = ((l.y + t * l.sp) % 1) * h;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(l.rot + t * l.rSpeed);
          ctx.fillStyle = l.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, l.len, l.len * 0.22, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });
    }

    /* SCENE 8: Rain in Kyoto — angled rain + expanding wet puddle ripples */
    case 'rain': {
      const drops = Array.from({ length: n(110, 62) }, () => ({
        x: Math.random(), y: Math.random(), len: rand(14, 30), sp: rand(0.75, 1.35),
        alpha: rand(0.18, 0.48),
      }));
      const ripples = Array.from({ length: n(16, 10) }, () => ({
        x: rand(0.08, 0.92), y: rand(0.68, 0.96), phase: Math.random(),
        speed: rand(0.45, 0.85), maxR: rand(18, 42),
      }));
      return makeLoop(section, canvas, (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        ctx.lineCap = 'round';
        // Angled falling rain streaks
        for (const d of drops) {
          const y = ((d.y + t * d.sp) % 1.15 - 0.1) * h;
          const x = ((d.x - t * d.sp * 0.14) % 1 + 1) % 1 * w;
          ctx.strokeStyle = `rgba(212, 228, 255, ${d.alpha})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x - d.len * 0.18, y + d.len);
          ctx.stroke();
        }
        // Expanding water puddle ripples across wet street
        for (const r of ripples) {
          const k = (r.phase + t * r.speed) % 1;
          const rx = k * r.maxR;
          const ry = rx * 0.28;
          ctx.strokeStyle = `rgba(255, 224, 178, ${(1 - k) * 0.42})`;
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.ellipse(r.x * w, r.y * h, rx, ry, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
    }

    /* SCENE 9: Snowy Onsen — billowing rising steam + soft falling snowflakes */
    case 'onsen': {
      const steam = Array.from({ length: n(16, 10) }, () => ({
        x: rand(0.1, 0.9), y: rand(0.55, 0.95), r: rand(65, 130),
        sp: rand(0.035, 0.07), p: rand(0, 6.28),
      }));
      const flakes = Array.from({ length: n(85, 48) }, () => ({
        x: Math.random(), y: Math.random(), r: rand(1.1, 3.3),
        sp: rand(0.035, 0.095), p: rand(0, 6.28),
      }));
      return makeLoop(section, canvas, (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        // Translucent rising hot-spring steam plumes
        for (const s of steam) {
          const k = (t * s.sp + s.p) % 1;
          const y = h * (0.94 - k * 0.56);
          const x = w * (s.x + Math.sin(t * 0.45 + s.p) * 0.05);
          const rad = s.r * (0.75 + k * 0.65);
          const a = Math.sin(k * Math.PI) * 0.24;
          const g = ctx.createRadialGradient(x, y, rad * 0.1, x, y, rad);
          g.addColorStop(0, `rgba(248, 250, 255, ${a})`);
          g.addColorStop(1, 'rgba(248, 250, 255, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, Math.PI * 2);
          ctx.fill();
        }
        // Soft snowflakes drifting down
        for (const f of flakes) {
          const x = ((f.x + Math.sin(t * 0.7 + f.p) * 0.025) % 1 + 1) % 1 * w;
          const y = ((f.y + t * f.sp) % 1) * h;
          ctx.fillStyle = 'rgba(255, 252, 255, 0.82)';
          ctx.beginPath();
          ctx.arc(x, y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }

    /* SCENE 10: Seaside Sunset — shimmering golden water path + soaring gulls */
    case 'sea': {
      const glints = Array.from({ length: n(55, 34) }, () => ({
        x: rand(0.28, 0.72), y: rand(0.56, 0.96), len: rand(12, 46),
        p: rand(0, 6.28), sp: rand(1.4, 3.2),
      }));
      const birds = Array.from({ length: n(7, 5) }, (_, i) => ({
        x: rand(0, 1), y: rand(0.22, 0.42), sp: rand(0.018, 0.036),
        size: rand(6, 11), p: i * 1.1,
      }));
      return makeLoop(section, canvas, (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        // Shimmering sunset sparkles dancing on water
        ctx.lineCap = 'round';
        for (const g of glints) {
          const a = 0.2 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * g.sp + g.p), 2);
          const x = g.x * w + Math.sin(t * 0.8 + g.p) * 8;
          ctx.strokeStyle = `rgba(255, 232, 178, ${a.toFixed(2)})`;
          ctx.lineWidth = rand(1.2, 2.2);
          ctx.beginPath();
          ctx.moveTo(x - g.len / 2, g.y * h);
          ctx.lineTo(x + g.len / 2, g.y * h);
          ctx.stroke();
        }
        // Gentle distant soaring gulls
        ctx.strokeStyle = 'rgba(54, 28, 56, 0.72)';
        ctx.lineWidth = 1.6;
        for (const b of birds) {
          const x = ((b.x + t * b.sp) % 1.2 - 0.1) * w;
          const y = b.y * h + Math.sin(t * 1.3 + b.p) * 6;
          const flap = Math.sin(t * 4.6 + b.p) * (b.size * 0.55);
          ctx.beginPath();
          ctx.moveTo(x - b.size, y - flap);
          ctx.quadraticCurveTo(x - b.size * 0.45, y - b.size * 0.45, x, y);
          ctx.quadraticCurveTo(x + b.size * 0.45, y - b.size * 0.45, x + b.size, y - flap);
          ctx.stroke();
        }
      });
    }

    /* SCENE 11: Firefly Valley — pulsing emerald-gold fireflies with soft halos */
    case 'fireflies': {
      const bugs = Array.from({ length: n(52, 30) }, () => ({
        x: Math.random(), y: rand(0.32, 0.96), r: rand(2.2, 4.4),
        vx: rand(-0.012, 0.012), vy: rand(-0.01, 0.008), p: rand(0, 6.28), sp: rand(1.2, 2.8),
      }));
      return makeLoop(section, canvas, (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        for (const b of bugs) {
          const x = ((b.x + t * b.vx + Math.sin(t * 0.9 + b.p) * 0.03) % 1 + 1) % 1 * w;
          const y = ((b.y + t * b.vy + Math.cos(t * 0.7 + b.p) * 0.025) % 1 + 1) % 1 * h;
          const pulse = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(t * b.sp + b.p), 2);
          const halo = ctx.createRadialGradient(x, y, 0, x, y, b.r * 5.2);
          halo.addColorStop(0, `rgba(235, 255, 165, ${(pulse * 0.95).toFixed(2)})`);
          halo.addColorStop(0.35, `rgba(176, 244, 120, ${(pulse * 0.42).toFixed(2)})`);
          halo.addColorStop(1, 'rgba(130, 220, 120, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(x, y, b.r * 5.2, 0, Math.PI * 2);
          ctx.fill();
        }
      });
    }

    /* SCENE 12: Autumn Temple — tumbling crimson & gold maple leaves */
    case 'maple': {
      const palette = ['#e84a35', '#f27830', '#ffb347', '#c92e2e', '#f59542'];
      const leaves = Array.from({ length: n(40, 24) }, () => ({
        x: Math.random(), y: Math.random(), s: rand(6, 12),
        sp: rand(0.045, 0.095), p: rand(0, 6.28), rot: rand(0, 6.28),
        rSp: rand(-2.2, 2.2), col: palette[Math.floor(Math.random() * palette.length)],
      }));
      return makeLoop(section, canvas, (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        for (const l of leaves) {
          const x = ((l.x + t * 0.025 + Math.sin(t * 1.1 + l.p) * 0.045) % 1 + 1) % 1 * w;
          const y = ((l.y + t * l.sp) % 1.1 - 0.05) * h;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(l.rot + t * l.rSp);
          ctx.scale(1, 0.65 + 0.35 * Math.sin(t * 2.4 + l.p));
          ctx.fillStyle = l.col;
          // Stylized 5-point maple leaf silhouette
          ctx.beginPath();
          ctx.moveTo(0, -l.s);
          ctx.lineTo(l.s * 0.32, -l.s * 0.32);
          ctx.lineTo(l.s, -l.s * 0.2);
          ctx.lineTo(l.s * 0.48, l.s * 0.25);
          ctx.lineTo(l.s * 0.62, l.s * 0.85);
          ctx.lineTo(0, l.s * 0.48);
          ctx.lineTo(-l.s * 0.62, l.s * 0.85);
          ctx.lineTo(-l.s * 0.48, l.s * 0.25);
          ctx.lineTo(-l.s, -l.s * 0.2);
          ctx.lineTo(-l.s * 0.32, -l.s * 0.32);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      });
    }

    /* SCENE 13: Summer Fireworks Festival — blooming aerial hanabi bursts */
    case 'fireworks': {
      const bursts = [];
      const colors = ['#ffe194', '#ff9eb5', '#9ee6ff', '#ffd18a', '#f7b2ff'];
      let lastSpawn = 0;

      const spawnBurst = (t) => {
        const cx = rand(0.18, 0.82);
        const cy = rand(0.18, 0.48);
        const col = colors[Math.floor(Math.random() * colors.length)];
        const count = isMobile ? 28 : 42;
        bursts.push({
          cx, cy, t0: t, col, life: rand(1.9, 2.7),
          sparks: Array.from({ length: count }, (_, i) => {
            const ang = (i / count) * Math.PI * 2 + rand(-0.08, 0.08);
            const v = rand(65, 165) * (isMobile ? 0.68 : 1);
            return { dx: Math.cos(ang) * v, dy: Math.sin(ang) * v };
          }),
        });
        if (bursts.length > 5) bursts.shift();
      };

      return makeLoop(section, canvas, (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        if (t - lastSpawn > (isMobile ? 1.55 : 1.15) || bursts.length === 0) {
          spawnBurst(t);
          lastSpawn = t;
        }
        for (const b of bursts) {
          const k = (t - b.t0) / b.life;
          if (k < 0 || k > 1) continue;
          const ease = 1 - Math.pow(1 - k, 3);
          const alpha = Math.pow(1 - k, 1.45);
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = b.col;
          for (const s of b.sparks) {
            const px = b.cx * w + s.dx * ease;
            const py = b.cy * h + s.dy * ease + k * k * 58;
            ctx.beginPath();
            ctx.arc(px, py, 2.2 * (1 - k * 0.45), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      });
    }

    /* SCENE 14: Wisteria Garden — drifting lavender blossom petals */
    case 'wisteria': {
      const petals = Array.from({ length: n(48, 28) }, () => ({
        x: Math.random(), y: Math.random(), r: rand(3.5, 6.8),
        sp: rand(0.032, 0.072), p: rand(0, 6.28), rot: rand(0, 6.28),
        col: Math.random() > 0.4 ? 'rgba(222, 192, 255, 0.85)' : 'rgba(248, 232, 255, 0.85)',
      }));
      return makeLoop(section, canvas, (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        for (const p of petals) {
          const x = ((p.x + Math.sin(t * 0.85 + p.p) * 0.04 + t * 0.014) % 1 + 1) % 1 * w;
          const y = ((p.y + t * p.sp) % 1) * h;
          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(p.rot + t * 0.8);
          ctx.fillStyle = p.col;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.r, p.r * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });
    }

    /* SCENE 15: Sky of Stars — twinkling stars + shooting stars + sea shimmer */
    case 'stars': {
      const stars = Array.from({ length: n(85, 48) }, () => ({
        x: Math.random(), y: rand(0.04, 0.62), r: rand(0.8, 2.2),
        p: rand(0, 6.28), sp: rand(1.1, 2.8),
      }));
      const seaDots = Array.from({ length: n(36, 22) }, () => ({
        x: rand(0.08, 0.92), y: rand(0.68, 0.95), len: rand(8, 28), p: rand(0, 6.28),
      }));
      return makeLoop(section, canvas, (ctx, w, h, t) => {
        ctx.clearRect(0, 0, w, h);
        // Twinkling starfield
        for (const s of stars) {
          const a = 0.25 + 0.72 * (0.5 + 0.5 * Math.sin(t * s.sp + s.p));
          ctx.fillStyle = `rgba(255, 250, 236, ${a.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        // Shooting star every 5.2s
        const k = (t % 5.2) / 0.85;
        if (k < 1) {
          const sx = w * (0.86 - k * 0.55);
          const sy = h * (0.08 + k * 0.24);
          const grad = ctx.createLinearGradient(sx, sy, sx + 115, sy - 48);
          grad.addColorStop(0, `rgba(255, 255, 245, ${1 - k})`);
          grad.addColorStop(1, 'rgba(255, 255, 245, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2.1;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + 115, sy - 48);
          ctx.stroke();
        }
        // Shimmering starlight reflection ripples on sea
        for (const r of seaDots) {
          const a = 0.14 + 0.36 * (0.5 + 0.5 * Math.sin(t * 2.0 + r.p));
          ctx.strokeStyle = `rgba(218, 232, 255, ${a.toFixed(2)})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(r.x * w - r.len / 2, r.y * h);
          ctx.lineTo(r.x * w + r.len / 2, r.y * h);
          ctx.stroke();
        }
      });
    }

    default:
      return null;
  }
}
