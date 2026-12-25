/**
 * Original chibi SVG characters: Segawa & Laura.
 * Hand-crafted soft anime proportions, warm scarves, gentle bobbing/breathing.
 * Poses: 'back' (looking into the scene together), 'walk', 'hold-hands' (finale).
 */

function renderSegawa({ pose = 'back', id = 'segawa' } = {}) {
  if (pose === 'hold-hands') {
    return `
      <svg class="chibi chibi-segawa chibi-pose-hold" viewBox="0 0 80 118" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${id}-coat" x1="40" y1="58" x2="40" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="#2c3e68" />
            <stop offset="1" stop-color="#182240" />
          </linearGradient>
          <linearGradient id="${id}-hair" x1="40" y1="14" x2="40" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="#2c2330" />
            <stop offset="1" stop-color="#17121b" />
          </linearGradient>
        </defs>
        <!-- Shadow -->
        <ellipse cx="40" cy="112" rx="18" ry="4" fill="#090c1c" opacity="0.45" />
        <!-- Legs & Boots -->
        <rect x="27" y="95" width="9" height="14" rx="4.5" fill="#171c2e" />
        <rect x="44" y="95" width="9" height="14" rx="4.5" fill="#171c2e" />
        <ellipse cx="31.5" cy="109" rx="6" ry="3.5" fill="#2a2433" />
        <ellipse cx="48.5" cy="109" rx="6" ry="3.5" fill="#2a2433" />
        <!-- Coat Body -->
        <path d="M22 65C22 57 30 55 40 55C50 55 58 57 58 65L62 96C62 99 58 100 54 100H26C22 100 18 99 18 96L22 65Z" fill="url(#${id}-coat)" />
        <!-- Left arm resting -->
        <path d="M23 64C17 69 15 78 18 85" stroke="#223052" stroke-width="8" stroke-linecap="round" />
        <circle cx="19" cy="86" r="4.2" fill="#f7dfd0" />
        <!-- Right arm reaching to hold hand -->
        <path d="M56 66C63 72 67 77 73 79" stroke="#223052" stroke-width="8" stroke-linecap="round" />
        <circle cx="74" cy="79" r="4.4" fill="#f7dfd0" />
        <!-- Scarf -->
        <path d="M24 56C24 53 56 53 56 56C56 62 49 65 40 65C31 65 24 62 24 56Z" fill="#f5e6cf" />
        <path class="chibi-scarf-tail" d="M31 62L25 82L34 83L38 63Z" fill="#e8d4b7" />
        <!-- Head -->
        <ellipse cx="40" cy="36" rx="22" ry="20" fill="#fce4d6" />
        <!-- Hair Back -->
        <path d="M16 36C15 19 26 11 40 11C54 11 65 19 64 36C62 28 57 25 53 26C50 20 34 19 27 25C22 25 18 29 16 36Z" fill="url(#${id}-hair)" />
        <path d="M21 19C26 12 34 9 43 11C39 14 35 17 34 18C44 13 52 15 58 21C51 20 46 21 43 24C37 21 29 22 21 28Z" fill="#3a2f40" opacity="0.65" />
        <!-- Side tufts -->
        <path d="M17 34C16 40 18 45 22 47C21 42 21 37 22 33Z" fill="#1e1823" />
        <path d="M63 34C64 40 62 45 58 47C59 42 59 37 58 33Z" fill="#1e1823" />
        <!-- Happy warm eyes looking slightly right -->
        <path d="M31 38C32.5 34.5 36.5 34.5 38 38" stroke="#2f222d" stroke-width="2.4" stroke-linecap="round" />
        <path d="M44 38C45.5 34.5 49.5 34.5 51 38" stroke="#2f222d" stroke-width="2.4" stroke-linecap="round" />
        <!-- Blush -->
        <ellipse cx="28" cy="43" rx="4.2" ry="2.2" fill="#f39ea8" opacity="0.55" />
        <ellipse cx="53" cy="43" rx="4.2" ry="2.2" fill="#f39ea8" opacity="0.55" />
        <!-- Soft Smile -->
        <path d="M38 44C40 46.2 43 46.2 44.5 44" stroke="#9e5a63" stroke-width="1.8" stroke-linecap="round" />
      </svg>
    `;
  }

  return `
    <svg class="chibi chibi-segawa chibi-pose-${pose}" viewBox="0 0 80 118" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="${id}-coat" x1="40" y1="56" x2="40" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#2c3e68" />
          <stop offset="1" stop-color="#141d38" />
        </linearGradient>
        <linearGradient id="${id}-hair" x1="40" y1="12" x2="40" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#2f2535" />
          <stop offset="1" stop-color="#140f19" />
        </linearGradient>
      </defs>
      <!-- Shadow -->
      <ellipse cx="40" cy="112" rx="18" ry="4" fill="#060918" opacity="0.5" />
      <!-- Legs -->
      <g class="chibi-leg-l">
        <rect x="27" y="94" width="9" height="15" rx="4.5" fill="#14192a" />
        <ellipse cx="31.5" cy="109" rx="5.8" ry="3.4" fill="#231f2e" />
      </g>
      <g class="chibi-leg-r">
        <rect x="44" y="94" width="9" height="15" rx="4.5" fill="#14192a" />
        <ellipse cx="48.5" cy="109" rx="5.8" ry="3.4" fill="#231f2e" />
      </g>
      <!-- Coat (back view with subtle rim light) -->
      <path d="M21 66C21 57 30 55 40 55C50 55 59 57 59 66L63 95C63 98.5 59 100 54 100H26C21 100 17 98.5 17 95L21 66Z" fill="url(#${id}-coat)" />
      <path d="M22 65C22 57.5 30.5 56 40 56C49.5 56 58 57.5 58 65" stroke="#a6c0f5" stroke-width="1.2" opacity="0.38" />
      <!-- Arms -->
      <path d="M22 65C16 71 16 80 19 86" stroke="#233258" stroke-width="8" stroke-linecap="round" />
      <path d="M58 65C64 71 64 80 61 86" stroke="#233258" stroke-width="8" stroke-linecap="round" />
      <!-- Scarf (back wrap + swaying tail) -->
      <path class="chibi-scarf-tail" d="M35 61L26 84L37 86L42 62Z" fill="#e8d4b7" />
      <path d="M23 56C23 52 57 52 57 56C57 62.5 50 65 40 65C30 65 23 62.5 23 56Z" fill="#f5e6cf" />
      <!-- Head (back of head with moonlight halo rim) -->
      <ellipse cx="40" cy="35" rx="22.5" ry="21" fill="url(#${id}-hair)" />
      <path d="M20 26C24 16 33 13 42 13.5C51 14 58 18 61 27" stroke="#dbe7ff" stroke-width="1.5" opacity="0.4" stroke-linecap="round" />
      <!-- Soft messy hair tufts -->
      <path d="M30 15L26 10L34 14Z" fill="#231b29" />
      <path d="M47 15L54 11L50 18Z" fill="#231b29" />
      <path d="M18 39C19 46 24 52 31 54L36 53L41 55L47 53C54 52 60 47 62 39" fill="#130e17" opacity="0.55" />
    </svg>
  `;
}

function renderLaura({ pose = 'back', id = 'laura' } = {}) {
  if (pose === 'hold-hands') {
    return `
      <svg class="chibi chibi-laura chibi-pose-hold" viewBox="0 0 80 118" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${id}-coat" x1="40" y1="58" x2="40" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="#f2dce2" />
            <stop offset="1" stop-color="#cfa4b4" />
          </linearGradient>
          <linearGradient id="${id}-hair" x1="40" y1="12" x2="40" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="#4e343c" />
            <stop offset="1" stop-color="#2c1c22" />
          </linearGradient>
        </defs>
        <!-- Shadow -->
        <ellipse cx="40" cy="112" rx="18" ry="4" fill="#090c1c" opacity="0.45" />
        <!-- Back wavy hair -->
        <path d="M14 38C12 52 15 62 21 67C23 64 25 60 25 56H55C55 60 57 64 59 67C65 62 68 52 66 38C66 20 55 11 40 11C25 11 14 20 14 38Z" fill="url(#${id}-hair)" />
        <!-- Legs & Boots -->
        <rect x="28" y="95" width="8.5" height="14" rx="4.2" fill="#46333c" />
        <rect x="43.5" y="95" width="8.5" height="14" rx="4.2" fill="#46333c" />
        <ellipse cx="32" cy="109" rx="5.5" ry="3.3" fill="#5e3d49" />
        <ellipse cx="48" cy="109" rx="5.5" ry="3.3" fill="#5e3d49" />
        <!-- Flared Coat -->
        <path d="M23 65C23 57 30 55 40 55C50 55 57 57 57 65L64 96C64 99.5 58 101 53 101H27C22 101 16 99.5 16 96L23 65Z" fill="url(#${id}-coat)" />
        <!-- Left arm reaching to hold Segawa's hand -->
        <path d="M24 66C17 72 13 77 7 79" stroke="#e4bcc8" stroke-width="7.8" stroke-linecap="round" />
        <circle cx="6" cy="79" r="4.4" fill="#fce4d6" />
        <!-- Right arm resting -->
        <path d="M57 65C63 70 64 78 61 85" stroke="#e4bcc8" stroke-width="7.8" stroke-linecap="round" />
        <circle cx="61" cy="86" r="4.2" fill="#fce4d6" />
        <!-- Scarf -->
        <path d="M24 56C24 53 56 53 56 56C56 62 49 65 40 65C31 65 24 62 24 56Z" fill="#e28ca1" />
        <path class="chibi-scarf-tail" d="M48 62L55 82L45 83L41 63Z" fill="#cf768d" />
        <!-- Face -->
        <ellipse cx="40" cy="37" rx="21.5" ry="19.5" fill="#fce4d6" />
        <!-- Bangs & Hairpin -->
        <path d="M17 34C17 19 27 12 40 12C53 12 63 19 63 34C59 27 54 24 49 26C45 20 35 20 31 26C26 24 21 27 17 34Z" fill="url(#${id}-hair)" />
        <!-- Little star hairpin -->
        <circle cx="53" cy="27" r="3" fill="#ffe194" />
        <!-- Happy warm eyes -->
        <path d="M29 39C30.5 35.5 34.5 35.5 36 39" stroke="#3d242c" stroke-width="2.4" stroke-linecap="round" />
        <path d="M42 39C43.5 35.5 47.5 35.5 49 39" stroke="#3d242c" stroke-width="2.4" stroke-linecap="round" />
        <!-- Blush -->
        <ellipse cx="27" cy="44" rx="4.2" ry="2.2" fill="#f398a8" opacity="0.6" />
        <ellipse cx="51" cy="44" rx="4.2" ry="2.2" fill="#f398a8" opacity="0.6" />
        <!-- Smile -->
        <path d="M36 45C37.8 47.2 40.5 47.2 42.5 45" stroke="#a65868" stroke-width="1.8" stroke-linecap="round" />
      </svg>
    `;
  }

  return `
    <svg class="chibi chibi-laura chibi-pose-${pose}" viewBox="0 0 80 118" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="${id}-coat" x1="40" y1="56" x2="40" y2="101" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#f2dce2" />
          <stop offset="1" stop-color="#c696a8" />
        </linearGradient>
        <linearGradient id="${id}-hair" x1="40" y1="12" x2="40" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#5a3b45" />
          <stop offset="1" stop-color="#2c1a22" />
        </linearGradient>
      </defs>
      <!-- Shadow -->
      <ellipse cx="40" cy="112" rx="18" ry="4" fill="#060918" opacity="0.5" />
      <!-- Legs -->
      <g class="chibi-leg-l">
        <rect x="28" y="94" width="8.5" height="15" rx="4.2" fill="#3a2832" />
        <ellipse cx="32" cy="109" rx="5.5" ry="3.3" fill="#523542" />
      </g>
      <g class="chibi-leg-r">
        <rect x="43.5" y="94" width="8.5" height="15" rx="4.2" fill="#3a2832" />
        <ellipse cx="48" cy="109" rx="5.5" ry="3.3" fill="#523542" />
      </g>
      <!-- Coat -->
      <path d="M22 66C22 57 30 55 40 55C50 55 58 57 58 66L65 96C65 99.5 59 101 53 101H27C21 101 15 99.5 15 96L22 66Z" fill="url(#${id}-coat)" />
      <path d="M24 64C24 58 31 56 40 56C49 56 56 58 56 64" stroke="#fff2f6" stroke-width="1.3" opacity="0.5" />
      <!-- Arms -->
      <path d="M22 65C16 71 16 80 19 86" stroke="#e4bcc8" stroke-width="7.8" stroke-linecap="round" />
      <path d="M58 65C64 71 64 80 61 86" stroke="#e4bcc8" stroke-width="7.8" stroke-linecap="round" />
      <!-- Scarf -->
      <path class="chibi-scarf-tail" d="M44 61L54 83L43 85L37 62Z" fill="#cf768d" />
      <path d="M23 56C23 52 57 52 57 56C57 62.5 50 65 40 65C30 65 23 62.5 23 56Z" fill="#e28ca1" />
      <!-- Back wavy hair with moonlight rim -->
      <path d="M16 36C14 48 16 61 24 67C30 64 34 65 40 66C46 65 50 64 56 67C64 61 66 48 64 36C64 20 53 12 40 12C27 12 16 20 16 36Z" fill="url(#${id}-hair)" />
      <path d="M21 25C25 16 33 13 42 13.5C50 14 57 18 60 26" stroke="#ffdce8" stroke-width="1.5" opacity="0.45" stroke-linecap="round" />
      <!-- Cute star ribbon hairpin -->
      <circle cx="52" cy="30" r="3.4" fill="#ffe194" />
      <path d="M50 32L47 40L52 37L56 41L54 32Z" fill="#e28ca1" opacity="0.9" />
    </svg>
  `;
}

export function renderCouple({ pose = 'back', idPrefix = 'c' } = {}) {
  const isHold = pose === 'hold-hands';
  const heartSvg = isHold
    ? `
      <svg class="chibi-heart" viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M16 27C16 27 3 19.1 3 10.2C3 5.7 6.5 2.5 10.6 2.5C13.1 2.5 15.1 3.8 16 5.6C16.9 3.8 18.9 2.5 21.4 2.5C25.5 2.5 29 5.7 29 10.2C29 19.1 16 27 16 27Z" fill="#ff9fb0"/>
        <path d="M9.5 7.2C8 7.8 7 9.1 7 10.6" stroke="#fff4f6" stroke-width="1.8" stroke-linecap="round" opacity="0.8"/>
      </svg>
    `
    : '';

  return `
    <div class="chibi-couple chibi-couple-${pose}">
      ${heartSvg}
      <div class="chibi-wrap chibi-wrap-segawa">${renderSegawa({ pose, id: `${idPrefix}-s` })}</div>
      <div class="chibi-wrap chibi-wrap-laura">${renderLaura({ pose, id: `${idPrefix}-l` })}</div>
    </div>
  `;
}
