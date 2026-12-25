/**
 * Gentle synthesized Web Audio API sound effects.
 * Plays ONLY when the user has turned Sound ON via the HUD toggle.
 * Zero external audio files required.
 */

let audioCtx = null;
let soundEnabled = false;
let sfxDuckCallback = null;

export function registerSfxDuckHandler(fn) {
  sfxDuckCallback = typeof fn === 'function' ? fn : null;
}

function notifySfx(durationMs = 850) {
  if (soundEnabled && sfxDuckCallback) sfxDuckCallback(durationMs);
}

export function setSoundEnabled(enabled) {
  soundEnabled = Boolean(enabled);
  if (soundEnabled && !audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (soundEnabled && audioCtx?.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
}

export function isSoundEnabled() {
  return soundEnabled;
}

function getCtx() {
  if (!soundEnabled) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function playTone(freq, { type = 'sine', dur = 0.6, gain = 0.08, delay = 0, freqEnd = null } = {}) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, now + dur);

  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(gain, now + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.04);
}

export const SFX = {
  // Warm bronze shrine bell chime (Torii gate)
  bell() {
    notifySfx(1800);
    playTone(528, { type: 'sine', dur: 1.9, gain: 0.09 });
    playTone(1056, { type: 'sine', dur: 1.1, gain: 0.035 });
    playTone(792, { type: 'triangle', dur: 1.4, gain: 0.022 });
  },
  // Delicate sparkle chime (Sakura petal, Wisteria blossom, Photo alive)
  chime() {
    notifySfx(1050);
    playTone(784, { dur: 0.75, gain: 0.06, delay: 0 });
    playTone(1046, { dur: 0.9, gain: 0.055, delay: 0.09 });
    playTone(1318, { dur: 1.0, gain: 0.04, delay: 0.18 });
  },
  // Soft camera / glow click (Tokyo window)
  shimmer() {
    notifySfx(850);
    playTone(659, { dur: 0.55, gain: 0.045, delay: 0 });
    playTone(987, { dur: 0.85, gain: 0.04, delay: 0.07 });
  },
  // Ascending lantern release harp note
  lantern() {
    notifySfx(1250);
    playTone(440, { dur: 0.8, gain: 0.05, delay: 0 });
    playTone(554, { dur: 0.9, gain: 0.045, delay: 0.1 });
    playTone(659, { dur: 1.2, gain: 0.04, delay: 0.2 });
  },
  // Warm sunrise major chord (Mount Fuji)
  sunrise() {
    notifySfx(2200);
    playTone(261.6, { dur: 2.0, gain: 0.05, delay: 0 });
    playTone(329.6, { dur: 2.0, gain: 0.045, delay: 0.12 });
    playTone(392.0, { dur: 2.1, gain: 0.04, delay: 0.24 });
    playTone(523.3, { dur: 2.2, gain: 0.04, delay: 0.36 });
  },
  // Gentle hollow bamboo tap + breeze
  bamboo() {
    notifySfx(750);
    playTone(360, { type: 'triangle', dur: 0.14, gain: 0.08, freqEnd: 240 });
    playTone(680, { dur: 0.5, gain: 0.035, delay: 0.08 });
  },
  // Soft umbrella pop + rain tap
  umbrella() {
    notifySfx(780);
    playTone(280, { type: 'sine', dur: 0.22, gain: 0.06, freqEnd: 520 });
    playTone(880, { dur: 0.55, gain: 0.03, delay: 0.12 });
  },
  // Soft warm steam wipe note
  steamReveal() {
    notifySfx(1250);
    playTone(587.3, { dur: 1.1, gain: 0.055, delay: 0 });
    playTone(880, { dur: 1.3, gain: 0.04, delay: 0.14 });
  },
  // Cute cork pop (Seaside bottle)
  pop() {
    notifySfx(850);
    playTone(240, { type: 'sine', dur: 0.12, gain: 0.09, freqEnd: 620 });
    playTone(698, { dur: 0.8, gain: 0.04, delay: 0.12 });
  },
  // Glowing heart swell (Firefly valley / Wax seal)
  heart() {
    notifySfx(1550);
    playTone(392, { dur: 1.3, gain: 0.05, delay: 0 });
    playTone(493.9, { dur: 1.3, gain: 0.045, delay: 0.08 });
    playTone(587.3, { dur: 1.5, gain: 0.04, delay: 0.16 });
  },
  // Wooden rattle + slip chime (Autumn omikuji)
  fortune() {
    notifySfx(1050);
    playTone(220, { type: 'triangle', dur: 0.09, gain: 0.07, delay: 0 });
    playTone(260, { type: 'triangle', dur: 0.09, gain: 0.07, delay: 0.09 });
    playTone(740, { dur: 0.9, gain: 0.05, delay: 0.22 });
  },
  // Soft muffled firework pop + sparkle
  firework() {
    notifySfx(950);
    playTone(110, { type: 'sine', dur: 0.28, gain: 0.08, freqEnd: 46 });
    playTone(1174, { dur: 0.65, gain: 0.035, delay: 0.08 });
    playTone(1568, { dur: 0.85, gain: 0.03, delay: 0.15 });
  },
  // Delicate distant rocket launch whistle (subtle, never drowns music)
  rocketWhistle() {
    const ctx = getCtx();
    if (!ctx) return;
    playTone(460, { type: 'sine', dur: 0.62, gain: 0.012, freqEnd: 1180 });
  },
  // Soft distant muffled hanabi boom (gentle duck, capped gain)
  hanabiBoom(big = false) {
    const ctx = getCtx();
    if (!ctx) return;
    if (big) notifySfx(750);
    playTone(big ? 92 : 120, { type: 'sine', dur: big ? 0.52 : 0.34, gain: big ? 0.048 : 0.022, freqEnd: 38 });
    playTone(big ? 1318 : 1046, { type: 'sine', dur: big ? 0.72 : 0.42, gain: big ? 0.018 : 0.008, delay: 0.06 });
  },
  // Star note (scales up as constellation stars connect!)
  star(step = 0) {
    notifySfx(820);
    const notes = [523.3, 587.3, 659.3, 784.0, 880.0, 987.8, 1046.5];
    playTone(notes[step % notes.length], { dur: 0.9, gain: 0.055 });
  },
  // Wax seal opening fanfare
  envelopeOpen() {
    notifySfx(1900);
    playTone(392, { dur: 1.4, gain: 0.05, delay: 0 });
    playTone(523.3, { dur: 1.5, gain: 0.05, delay: 0.12 });
    playTone(659.3, { dur: 1.6, gain: 0.05, delay: 0.24 });
    playTone(784, { dur: 1.8, gain: 0.045, delay: 0.36 });
  },
};
