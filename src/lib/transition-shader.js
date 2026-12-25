/**
 * Transition FX Layer:
 *  - Lightweight WebGL fragment shader overlay for `water-ripple` & `ink-brush` transitions
 *  - Crisp 2D Canvas overlay for `sakura-swirl`, `train-tunnel`, `lantern-glow`, `torii-fly`, `moon-zoom`
 * Always runs in lockstep with GSAP's 1.4s world transition timeline, clears cleanly at idle (0% CPU).
 */

const VERT_SRC = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  varying vec2 vUv;
  uniform float uProgress;
  uniform float uAspect;
  uniform int uMode;      // 1 = water-ripple, 2 = ink-brush
  uniform vec3 uColor;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv;
    float p = uProgress;
    // Triangle envelope peaks cleanly at mid-transition (0.5) with zero blank frames
    float bell = sin(p * 3.14159265);

    if (uMode == 1) {
      // Water Ripple / caustic distortion wave expanding from center
      vec2 d = (uv - vec2(0.5)) * vec2(uAspect, 1.0);
      float dist = length(d);
      float wavePos = p * 1.45;
      float ring = exp(-pow((dist - wavePos) * 7.5, 2.0));
      float ring2 = exp(-pow((dist - (wavePos - 0.14)) * 9.0, 2.0)) * 0.7;
      float ripple = sin((dist - wavePos) * 42.0) * 0.5 + 0.5;
      float alpha = clamp((ring * 0.85 + ring2 * 0.55) * bell * 1.35 + bell * 0.16 * ripple, 0.0, 0.92);
      vec3 col = mix(uColor, vec3(0.95, 0.98, 1.0), ring * 0.75 + ring2 * 0.35);
      gl_FragColor = vec4(col, alpha);
    } else if (uMode == 2) {
      // Organic Sumi-e Ink Brush Wipe sweeping diagonally with feathered noise edge
      float n = noise(uv * vec2(6.5, 11.0)) * 0.16 + noise(uv * vec2(18.0, 22.0)) * 0.05;
      float diag = (uv.x * 0.78 + (1.0 - uv.y) * 0.22) + n;
      float head = p * 1.75 - 0.12;
      float tail = head - 0.68;
      float alpha = smoothstep(tail - 0.18, tail + 0.12, diag) * (1.0 - smoothstep(head - 0.12, head + 0.14, diag));
      float edge = smoothstep(head - 0.2, head - 0.02, diag) * (1.0 - smoothstep(head - 0.02, head + 0.12, diag));
      vec3 col = mix(uColor, vec3(1.0, 0.86, 0.74), edge * 0.35);
      gl_FragColor = vec4(col, clamp(alpha * 0.96, 0.0, 0.96));
    } else {
      gl_FragColor = vec4(0.0);
    }
  }
`;

export function createTransitionFX() {
  const host = document.createElement('div');
  host.className = 'transition-fx-host';
  host.setAttribute('aria-hidden', 'true');

  const glCanvas = document.createElement('canvas');
  glCanvas.className = 'transition-fx-canvas';
  const ctxCanvas = document.createElement('canvas');
  ctxCanvas.className = 'transition-fx-canvas';
  host.append(glCanvas, ctxCanvas);
  document.body.appendChild(host);

  // Try initializing tiny WebGL shader context (gracefully optional!)
  let gl = null;
  let glUniforms = null;
  try {
    gl = glCanvas.getContext('webgl', { alpha: true, premultipliedAlpha: false, antialias: false });
    if (gl) {
      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
      };
      const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
      const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
      const prog = gl.createProgram();
      if (vs && fs && prog) {
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        gl.useProgram(prog);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const aPos = gl.getAttribLocation(prog, 'aPos');
        gl.enableVertexAttribArray(aPos);
        gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        glUniforms = {
          uProgress: gl.getUniformLocation(prog, 'uProgress'),
          uAspect: gl.getUniformLocation(prog, 'uAspect'),
          uMode: gl.getUniformLocation(prog, 'uMode'),
          uColor: gl.getUniformLocation(prog, 'uColor'),
        };
      } else {
        gl = null;
      }
    }
  } catch {
    gl = null;
  }

  const ctx = ctxCanvas.getContext('2d');
  let w = 0;
  let h = 0;

  const resize = () => {
    const cw = window.innerWidth;
    const ch = window.innerHeight;
    if (cw === w && ch === h) return;
    w = cw;
    h = ch;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    ctxCanvas.width = Math.round(w * dpr);
    ctxCanvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (gl) {
      glCanvas.width = Math.round(w * dpr);
      glCanvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, glCanvas.width, glCanvas.height);
    }
  };

  // Pre-seeded deterministic particles for crisp zero-GC transition rendering
  const petals = Array.from({ length: 78 }, (_, i) => ({
    angle: (i / 78) * Math.PI * 2 + (i % 7) * 0.14,
    radius: 0.08 + ((i * 37) % 100) / 100 * 0.78,
    size: 8 + (i % 11) * 1.4,
    spin: (i % 2 ? 1 : -1) * (1.8 + (i % 5) * 0.4),
    tint: i % 3 === 0 ? '#fff0f6' : i % 3 === 1 ? '#ffc6da' : '#f29bc0',
    offset: (i % 13) * 0.02,
  }));

  const streaks = Array.from({ length: 42 }, (_, i) => ({
    y: ((i * 29) % 100) / 100,
    len: 0.18 + (i % 7) * 0.06,
    speed: 0.8 + (i % 5) * 0.35,
    phase: (i * 0.17) % 1,
    thick: 1.4 + (i % 4) * 1.1,
    col: i % 4 === 0 ? '#ffe5a8' : i % 4 === 1 ? '#8be8ff' : i % 4 === 2 ? '#ff99c2' : '#fff7eb',
  }));

  const rays = Array.from({ length: 28 }, (_, i) => ({
    ang: (i / 28) * Math.PI * 2,
    width: 1.5 + (i % 4) * 0.8,
    col: i % 2 === 0 ? 'rgba(255, 240, 210,' : 'rgba(255, 198, 222,',
  }));

  const clear = () => {
    ctx.clearRect(0, 0, w, h);
    if (gl) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
    }
    host.classList.remove('is-active');
  };

  const render = (type, p, { tint = [0.06, 0.08, 0.18], direction = 1 } = {}) => {
    resize();
    host.classList.add('is-active');
    ctx.clearRect(0, 0, w, h);
    if (gl) {
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
    }

    const effP = direction === 1 ? p : 1 - p;
    const bell = Math.sin(p * Math.PI);

    // WebGL shader modes: water-ripple (1) & ink-brush (2)
    if (gl && glUniforms && (type === 'water-ripple' || type === 'ink-brush')) {
      gl.uniform1f(glUniforms.uProgress, effP);
      gl.uniform1f(glUniforms.uAspect, w / Math.max(1, h));
      gl.uniform1i(glUniforms.uMode, type === 'water-ripple' ? 1 : 2);
      gl.uniform3f(glUniforms.uColor, tint[0], tint[1], tint[2]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (type === 'ink-brush') return;
      // Add subtle sparkling ripple highlight dots on top of shader
      ctx.strokeStyle = `rgba(230, 246, 255, ${(bell * 0.45).toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, effP * Math.hypot(w, h) * 0.56, 0, Math.PI * 2);
      ctx.stroke();
      return;
    }

    // Fallback 2D wipe if WebGL unavailable
    if (type === 'ink-brush' || type === 'water-ripple') {
      const grad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * 0.72);
      grad.addColorStop(0, `rgba(${Math.round(tint[0] * 255)}, ${Math.round(tint[1] * 255)}, ${Math.round(tint[2] * 255)}, ${(bell * 0.92).toFixed(2)})`);
      grad.addColorStop(1, 'rgba(10, 12, 28, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      return;
    }

    if (type === 'torii-fly') {
      // Radiant radial speed streaks + glowing sakura-moonlight archway core
      const cx = w * 0.5;
      const cy = h * 0.52;
      const maxR = Math.hypot(w, h) * 0.65;
      const glow = ctx.createRadialGradient(cx, cy, maxR * 0.02, cx, cy, maxR * (0.28 + bell * 0.72));
      glow.addColorStop(0, `rgba(255, 244, 248, ${(bell * 0.95).toFixed(2)})`);
      glow.addColorStop(0.35, `rgba(255, 206, 224, ${(bell * 0.78).toFixed(2)})`);
      glow.addColorStop(0.7, `rgba(170, 120, 178, ${(bell * 0.34).toFixed(2)})`);
      glow.addColorStop(1, 'rgba(20, 16, 40, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      ctx.lineCap = 'round';
      for (const r of rays) {
        const r0 = maxR * (0.12 + p * 0.25);
        const r1 = maxR * (0.42 + p * 0.62);
        ctx.strokeStyle = `${r.col}${(bell * 0.58).toFixed(2)})`;
        ctx.lineWidth = r.width;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(r.ang) * r0, cy + Math.sin(r.ang) * r0);
        ctx.lineTo(cx + Math.cos(r.ang) * r1, cy + Math.sin(r.ang) * r1);
        ctx.stroke();
      }
      return;
    }

    if (type === 'sakura-swirl') {
      // Soft blush veil peaking at p=0.5 + dense swirling sakura petal vortex
      const veil = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.hypot(w, h) * 0.6);
      veil.addColorStop(0, `rgba(255, 228, 240, ${(bell * 0.78).toFixed(2)})`);
      veil.addColorStop(0.65, `rgba(182, 114, 152, ${(bell * 0.58).toFixed(2)})`);
      veil.addColorStop(1, `rgba(28, 18, 44, ${(bell * 0.42).toFixed(2)})`);
      ctx.fillStyle = veil;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const spread = Math.hypot(w, h) * 0.68;
      for (const pt of petals) {
        const k = Math.max(0, Math.min(1, p + pt.offset - 0.1));
        const ang = pt.angle + p * pt.spin * 1.45;
        const rad = pt.radius * spread * (0.4 + Math.sin(k * Math.PI) * 0.85);
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad;
        ctx.save();
        ctx.globalAlpha = Math.sin(p * Math.PI) * 0.96;
        ctx.translate(px, py);
        ctx.rotate(ang + p * 6.0);
        ctx.fillStyle = pt.tint;
        ctx.beginPath();
        ctx.ellipse(0, 0, pt.size, pt.size * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      return;
    }

    if (type === 'train-tunnel') {
      // Dark speeding tunnel rings + blazing horizontal neon/amber light streaks
      ctx.fillStyle = `rgba(8, 10, 26, ${(bell * 0.72).toFixed(2)})`;
      ctx.fillRect(0, 0, w, h);

      // Speeding tunnel arches whipping toward viewer
      const cx = w / 2;
      const cy = h / 2;
      for (let i = 0; i < 6; i++) {
        const ringP = ((p * 2.4 + i / 6) % 1);
        const rw = w * (0.25 + ringP * 1.15);
        const rh = h * (0.28 + ringP * 1.1);
        ctx.strokeStyle = `rgba(255, 224, 168, ${(bell * (1 - ringP) * 0.55).toFixed(2)})`;
        ctx.lineWidth = 2 + ringP * 8;
        ctx.strokeRect(cx - rw / 2, cy - rh / 2, rw, rh);
      }

      ctx.lineCap = 'round';
      for (const s of streaks) {
        const xStart = (direction === 1 ? 1.2 - ((p * s.speed + s.phase) % 1.45) : -0.2 + ((p * s.speed + s.phase) % 1.45)) * w;
        const len = s.len * w * (0.6 + bell * 0.8);
        const y = s.y * h;
        ctx.strokeStyle = s.col;
        ctx.globalAlpha = bell * 0.88;
        ctx.lineWidth = s.thick;
        ctx.beginPath();
        ctx.moveTo(xStart, y);
        ctx.lineTo(xStart + (direction === 1 ? len : -len), y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      return;
    }

    if (type === 'lantern-glow') {
      // Expanding golden lantern orb engulfing the entire screen warmly
      const maxR = Math.hypot(w, h) * 0.85;
      const rad = maxR * (0.1 + bell * 1.15);
      const g = ctx.createRadialGradient(w * 0.5, h * 0.52, 0, w * 0.5, h * 0.52, rad);
      g.addColorStop(0, `rgba(255, 250, 222, ${(bell * 0.98).toFixed(2)})`);
      g.addColorStop(0.45, `rgba(255, 200, 118, ${(bell * 0.86).toFixed(2)})`);
      g.addColorStop(0.78, `rgba(242, 134, 86, ${(bell * 0.52).toFixed(2)})`);
      g.addColorStop(1, 'rgba(30, 18, 42, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      return;
    }

    if (type === 'moon-zoom') {
      // Zoom into radiant moon/sun disc + luminous iris halo pulling out into a new sky
      const maxR = Math.hypot(w, h) * 0.78;
      const g = ctx.createRadialGradient(w * 0.5, h * 0.44, 0, w * 0.5, h * 0.44, maxR * (0.2 + bell * 0.95));
      g.addColorStop(0, `rgba(255, 252, 238, ${(bell * 0.98).toFixed(2)})`);
      g.addColorStop(0.4, `rgba(232, 214, 255, ${(bell * 0.76).toFixed(2)})`);
      g.addColorStop(0.75, `rgba(68, 86, 152, ${(bell * 0.4).toFixed(2)})`);
      g.addColorStop(1, 'rgba(8, 12, 34, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = `rgba(255, 250, 232, ${(bell * 0.7).toFixed(2)})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.44, 48 + bell * maxR * 0.42, 0, Math.PI * 2);
      ctx.stroke();
    }
  };

  return { render, clear, resize };
}
