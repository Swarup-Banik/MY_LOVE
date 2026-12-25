/**
 * Train-line progress indicator along the right edge (desktop) / compact bottom strip (mobile).
 * Shows the exact active stop label and jumps straight to any world.
 */
export function initTrainProgress(stops, onJump) {
  const list = document.getElementById('train-stops');
  const fill = document.getElementById('train-line-fill');
  const car = document.getElementById('train-car-dot');
  if (!list || !fill || !car) return { update: () => {} };

  list.innerHTML = stops
    .map(
      (stop, idx) => `
      <li class="train-stop" data-index="${idx}">
        <button type="button" class="train-stop-btn" data-target="#${stop.id}" aria-label="Jump to ${stop.label}">
          <span class="train-stop-dot"></span>
          <span class="train-stop-label">${stop.label}</span>
        </button>
      </li>
    `
    )
    .join('');

  const items = Array.from(list.querySelectorAll('.train-stop'));
  list.addEventListener('click', (e) => {
    const btn = e.target.closest('.train-stop-btn');
    if (!btn) return;
    const selector = btn.dataset.target;
    if (selector && onJump) onJump(selector);
  });

  const update = (progress, explicitIdx) => {
    const clamped = Math.max(0, Math.min(1, progress));
    fill.style.setProperty('--p', String(clamped));
    car.style.setProperty('--p', String(clamped));

    const activeIdx =
      typeof explicitIdx === 'number'
        ? explicitIdx
        : Math.min(items.length - 1, Math.max(0, Math.round(clamped * (items.length - 1))));
    items.forEach((el, idx) => {
      el.classList.toggle('is-active', idx === activeIdx);
      el.classList.toggle('is-passed', idx < activeIdx);
    });
  };

  update(0, 0);
  return { update };
}
