import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LANTERN_FAR_SVG, LANTERN_FG_SVG } from '../assets/scene-art.js';
import { renderCouple } from '../assets/characters.js';
import { burstLanternSparkle } from '../lib/effects.js';

const LANTERN_POSITIONS = [
  { x: 14, y: 54, delay: 0.0, size: 1.0 },
  { x: 31, y: 44, delay: 0.7, size: 1.12 },
  { x: 50, y: 56, delay: 1.3, size: 1.05 },
  { x: 69, y: 46, delay: 0.4, size: 1.14 },
  { x: 86, y: 55, delay: 1.0, size: 0.98 },
];

export function setupScene4(content, { reducedMotion, isMobile }) {
  document.getElementById('s4-eyebrow').textContent = content.scenes.lanterns.eyebrow;
  document.getElementById('s4-headline').textContent = content.scenes.lanterns.headline;
  document.getElementById('s4-hint').textContent = content.scenes.lanterns.hint;

  document.getElementById('lantern-far-svg').innerHTML = LANTERN_FAR_SVG;
  document.getElementById('lantern-fg-svg').innerHTML = LANTERN_FG_SVG;

  const chibiEl = document.getElementById('chibi-s4');
  chibiEl.innerHTML = renderCouple({ pose: 'back', idPrefix: 's4' });

  const reasons = content.scenes.lanterns.reasons;
  const field = document.getElementById('lantern-field');
  const noteCard = document.getElementById('lantern-note');
  const noteIndex = document.getElementById('lantern-note-index');
  const noteText = document.getElementById('lantern-note-text');
  const counterEl = document.getElementById('lantern-counter');

  let releasedCount = 0;

  // Populate ambient background drifting lanterns
  const bgHost = document.getElementById('lantern-ambient');
  const ambientCount = isMobile ? 10 : 18;
  bgHost.innerHTML = Array.from({ length: ambientCount })
    .map((_, i) => {
      const left = (i * 57 + 11) % 94 + 3;
      const top = 22 + ((i * 31) % 44);
      const scale = 0.28 + ((i * 19) % 35) / 100;
      const dur = 6 + (i % 5) * 1.4;
      const delay = -(i * 0.9);
      return `<span class="ambient-lantern" style="left:${left}%;top:${top}%;--s:${scale};--d:${dur}s;--dl:${delay}s;"></span>`;
    })
    .join('');

  // Render the 5 interactive tap-to-release lanterns
  field.innerHTML = reasons
    .map((reason, idx) => {
      const pos = LANTERN_POSITIONS[idx % LANTERN_POSITIONS.length];
      return `
        <button
          type="button"
          class="wish-lantern"
          data-idx="${idx}"
          data-reason="${reason.replace(/"/g, '&quot;')}"
          style="left:${pos.x}%;top:${pos.y}%;--lscale:${pos.size};--ldelay:${pos.delay}s;"
          aria-label="Release lantern ${idx + 1} to reveal a reason"
        >
          <span class="wish-lantern-halo" aria-hidden="true"></span>
          <span class="wish-lantern-body" aria-hidden="true">
            <span class="wish-lantern-flame"></span>
          </span>
          <span class="wish-lantern-num">${idx + 1}</span>
        </button>
      `;
    })
    .join('');

  const updateCounter = () => {
    if (releasedCount === reasons.length) {
      counterEl.textContent = content.scenes.lanterns.allReleased;
      counterEl.classList.add('is-complete');
    } else {
      counterEl.textContent = `${releasedCount} / ${reasons.length} lanterns released`;
    }
  };
  updateCounter();

  const revealReason = (btn) => {
    const idx = Number(btn.dataset.idx);
    const reason = btn.dataset.reason || '';
    const rect = btn.getBoundingClientRect();
    const ox = (rect.left + rect.width / 2) / window.innerWidth;
    const oy = (rect.top + rect.height / 2) / window.innerHeight;

    if (!btn.classList.contains('is-released')) {
      btn.classList.add('is-released');
      releasedCount += 1;
      updateCounter();

      if (!reducedMotion) {
        burstLanternSparkle(ox, oy, isMobile);
        gsap.to(btn, {
          y: -window.innerHeight * 0.68,
          x: (Math.random() - 0.5) * 60,
          scale: 0.42,
          opacity: 0.25,
          duration: 3.4,
          ease: 'power1.out',
        });
      }
    }

    noteIndex.textContent = `Reason ${String(idx + 1).padStart(2, '0')} · For ${content.recipient}`;
    noteText.textContent = reason;
    noteCard.classList.add('is-visible');
    if (!reducedMotion) {
      gsap.fromTo(
        noteCard,
        { opacity: 0, y: 14, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power2.out', overwrite: true }
      );
    }
  };

  field.addEventListener('click', (e) => {
    const btn = e.target.closest('.wish-lantern');
    if (!btn) return;
    revealReason(btn);
  });

  const section = document.getElementById('scene-4');
  const farLayer = document.getElementById('lantern-far-svg');
  const skyTilt = document.getElementById('s4-sky-tilt');
  const dawnBridge = document.getElementById('s4-dawn-bridge');

  if (reducedMotion) return;

  // Transition 4 -> 5: Skyward float-up pan lifting toward Fuji dawn
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: '+=155%',
      pin: true,
      scrub: 0.65,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  tl.to(skyTilt, { yPercent: -10, duration: 1, ease: 'none' }, 0)
    .to(farLayer, { yPercent: 10, scale: 1.08, duration: 1, ease: 'none' }, 0)
    .to(bgHost, { yPercent: -26, duration: 1, ease: 'none' }, 0)
    .to(chibiEl, { yPercent: 18, opacity: 0.55, duration: 0.5, ease: 'power1.in' }, 0.55)
    .to(dawnBridge, { opacity: 0.9, duration: 0.28, ease: 'power2.in' }, 0.72);
}
