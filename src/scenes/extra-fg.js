/**
 * Transparent foreground cut-out framing elements for Scenes 7–15.
 * Each sits in the closest parallax plane (z-index: 20) over the painted WebP
 * so scrolling creates real multi-plane cinema depth without obscuring the painting.
 */

export function getForegroundMarkup(key) {
  switch (key) {
    case 'bamboo':
      return `
        <svg class="ex-fg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g class="ex-sway-l">
            <rect x="-12" y="-40" width="38" height="980" rx="8" fill="#0d2118" opacity="0.92"/>
            <rect x="64" y="-40" width="18" height="980" rx="5" fill="#173826" opacity="0.72"/>
            <path d="M22 140C92 108 175 112 248 76" stroke="#10291c" stroke-width="4" stroke-linecap="round"/>
            <path d="M108 118C142 92 178 96 196 108C164 126 128 130 108 118Z" fill="#1b422a"/>
            <path d="M168 96C205 64 248 64 274 78C236 102 196 108 168 96Z" fill="#235235"/>
            <path d="M84 128C118 148 144 172 152 198C122 178 96 154 84 128Z" fill="#173824"/>
          </g>
          <g class="ex-sway-r">
            <rect x="1412" y="-40" width="42" height="980" rx="8" fill="#0b1c14" opacity="0.94"/>
            <rect x="1352" y="-40" width="20" height="980" rx="5" fill="#163625" opacity="0.7"/>
            <path d="M1420 190C1345 152 1262 150 1192 114" stroke="#0d2419" stroke-width="4" stroke-linecap="round"/>
            <path d="M1332 162C1294 134 1252 138 1234 150C1268 170 1306 174 1332 162Z" fill="#193d28"/>
            <path d="M1268 138C1232 104 1188 106 1164 120C1202 146 1242 152 1268 138Z" fill="#225033"/>
          </g>
        </svg>
      `;

    case 'rain':
      return `
        <svg class="ex-fg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Framing dark Kyoto wooden eave silhouettes top corners -->
          <path d="M-20 -10H310L248 92L-20 138V-10Z" fill="#0c0f1d" opacity="0.9"/>
          <path d="M1460 -10H1130L1192 92L1460 138V-10Z" fill="#0c0f1d" opacity="0.9"/>
          <!-- Swaying glowing Kyoto hanging lanterns -->
          <g class="ex-lantern-hang" style="transform-origin:190px 98px;--wd:4.6s;">
            <line x1="190" y1="98" x2="190" y2="148" stroke="#181b2d" stroke-width="2.5"/>
            <ellipse cx="190" cy="186" rx="22" ry="30" fill="#ff9f58" opacity="0.92"/>
            <ellipse cx="190" cy="186" rx="46" ry="52" fill="#ffb86c" opacity="0.2"/>
            <rect x="176" y="152" width="28" height="6" rx="2" fill="#1f1826"/>
            <rect x="176" y="214" width="28" height="6" rx="2" fill="#1f1826"/>
          </g>
          <g class="ex-lantern-hang" style="transform-origin:1250px 98px;--wd:5.1s;--wdl:-1.2s;">
            <line x1="1250" y1="98" x2="1250" y2="148" stroke="#181b2d" stroke-width="2.5"/>
            <ellipse cx="1250" cy="186" rx="22" ry="30" fill="#ff9f58" opacity="0.92"/>
            <ellipse cx="1250" cy="186" rx="46" ry="52" fill="#ffb86c" opacity="0.2"/>
            <rect x="1236" y="152" width="28" height="6" rx="2" fill="#1f1826"/>
            <rect x="1236" y="214" width="28" height="6" rx="2" fill="#1f1826"/>
          </g>
        </svg>
      `;

    case 'onsen':
      return `
        <svg class="ex-fg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g class="ex-sway-l">
            <path d="M-20 -10H220C178 46 112 72 -20 112V-10Z" fill="#1a263f" opacity="0.88"/>
            <path d="M-10 38C55 34 115 26 172 8" stroke="#edf4ff" stroke-width="6" stroke-linecap="round" opacity="0.72"/>
          </g>
          <g class="ex-sway-r">
            <path d="M1460 -10H1220C1262 46 1328 72 1460 112V-10Z" fill="#1a263f" opacity="0.88"/>
            <path d="M1450 38C1385 34 1325 26 1268 8" stroke="#edf4ff" stroke-width="6" stroke-linecap="round" opacity="0.72"/>
          </g>
          <path d="M-20 910V798C78 784 176 806 250 868V910H-20Z" fill="#141e33" opacity="0.9"/>
          <path d="M1460 910V798C1362 784 1264 806 1190 868V910H1460Z" fill="#141e33" opacity="0.9"/>
        </svg>
      `;

    case 'sea':
      return `
        <svg class="ex-fg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g stroke="#29162e" stroke-linecap="round" class="ex-grass-sway" style="--wd:4.8s;">
            <path d="M40 910Q62 770 112 702" stroke-width="5"/>
            <path d="M78 910Q106 792 162 746" stroke-width="4"/>
            <path d="M1380 910Q1356 778 1308 712" stroke-width="5"/>
            <path d="M1344 910Q1312 800 1260 756" stroke-width="4"/>
          </g>
        </svg>
      `;

    case 'fireflies':
      return `
        <svg class="ex-fg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g stroke="#081a14" stroke-linecap="round" class="ex-grass-sway" style="--wd:5.4s;">
            <path d="M22 910Q48 760 88 688" stroke-width="6"/>
            <path d="M68 910Q100 792 146 734" stroke-width="5"/>
            <path d="M132 910Q148 818 188 776" stroke-width="4"/>
            <path d="M1418 910Q1390 760 1352 686" stroke-width="6"/>
            <path d="M1370 910Q1338 794 1292 738" stroke-width="5"/>
            <path d="M1308 910Q1290 822 1252 780" stroke-width="4"/>
          </g>
        </svg>
      `;

    case 'maple':
      return `
        <svg class="ex-fg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g class="ex-sway-l">
            <path d="M-20 74C75 90 175 74 264 114" stroke="#2c1215" stroke-width="9" stroke-linecap="round"/>
            <circle cx="88" cy="82" r="46" fill="#9c261f" opacity="0.88"/>
            <circle cx="152" cy="108" r="38" fill="#c93e24" opacity="0.88"/>
            <circle cx="222" cy="102" r="28" fill="#eb7c34" opacity="0.86"/>
          </g>
          <g class="ex-sway-r">
            <path d="M1460 82C1365 98 1265 82 1176 122" stroke="#2c1215" stroke-width="9" stroke-linecap="round"/>
            <circle cx="1352" cy="88" r="46" fill="#9c261f" opacity="0.88"/>
            <circle cx="1288" cy="114" r="38" fill="#c93e24" opacity="0.88"/>
            <circle cx="1218" cy="108" r="28" fill="#eb7c34" opacity="0.86"/>
          </g>
        </svg>
      `;

    case 'fireworks':
      return `
        <svg class="ex-fg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Festival string cord curving across upper corners -->
          <path d="M-20 68Q200 132 420 18" stroke="#18122b" stroke-width="3" opacity="0.78"/>
          <path d="M1460 68Q1240 132 1020 18" stroke="#18122b" stroke-width="3" opacity="0.78"/>
          <g class="ex-lantern-hang" style="transform-origin:112px 96px;--wd:4.2s;">
            <ellipse cx="112" cy="122" rx="16" ry="21" fill="#ff785c"/>
            <ellipse cx="112" cy="122" rx="34" ry="38" fill="#ffa873" opacity="0.24"/>
          </g>
          <g class="ex-lantern-hang" style="transform-origin:244px 82px;--wd:4.8s;--wdl:-1s;">
            <ellipse cx="244" cy="108" rx="16" ry="21" fill="#ffcf78"/>
            <ellipse cx="244" cy="108" rx="34" ry="38" fill="#ffe194" opacity="0.24"/>
          </g>
          <g class="ex-lantern-hang" style="transform-origin:1328px 96px;--wd:4.4s;--wdl:-0.5s;">
            <ellipse cx="1328" cy="122" rx="16" ry="21" fill="#ff785c"/>
            <ellipse cx="1328" cy="122" rx="34" ry="38" fill="#ffa873" opacity="0.24"/>
          </g>
          <g class="ex-lantern-hang" style="transform-origin:1196px 82px;--wd:5.0s;--wdl:-1.6s;">
            <ellipse cx="1196" cy="108" rx="16" ry="21" fill="#ffcf78"/>
            <ellipse cx="1196" cy="108" rx="34" ry="38" fill="#ffe194" opacity="0.24"/>
          </g>
        </svg>
      `;

    case 'wisteria':
      return `
        <svg class="ex-fg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="ws-strand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#8b62c4"/>
              <stop offset="0.55" stop-color="#c9a2f5"/>
              <stop offset="1" stop-color="#f2dcff"/>
            </linearGradient>
          </defs>
          <!-- Swaying hanging wisteria blossom curtains framing left & right edges -->
          ${[42, 92, 146, 206, 1234, 1294, 1348, 1398]
            .map((x, idx) => {
              const len = 180 + (idx % 3) * 78;
              const wd = (4.6 + (idx % 4) * 0.5).toFixed(1);
              const wdl = (-(idx * 0.7)).toFixed(1);
              return `
                <g class="ex-wisteria-strand" style="transform-origin:${x}px 0px;--wd:${wd}s;--wdl:${wdl}s;">
                  <line x1="${x}" y1="-10" x2="${x}" y2="${len}" stroke="#593a78" stroke-width="2" opacity="0.55"/>
                  <ellipse cx="${x}" cy="${len * 0.2}" rx="18" ry="28" fill="url(#ws-strand)" opacity="0.9"/>
                  <ellipse cx="${x + 2}" cy="${len * 0.45}" rx="15" ry="26" fill="url(#ws-strand)" opacity="0.88"/>
                  <ellipse cx="${x - 2}" cy="${len * 0.7}" rx="12" ry="24" fill="url(#ws-strand)" opacity="0.84"/>
                  <ellipse cx="${x}" cy="${len * 0.92}" rx="8" ry="18" fill="#f5e2ff" opacity="0.82"/>
                </g>
              `;
            })
            .join('')}
        </svg>
      `;

    case 'stars':
      return `
        <svg class="ex-fg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-20 910V812C82 796 168 824 238 878V910H-20Z" fill="#070a1c" opacity="0.92"/>
          <path d="M1460 910V812C1358 796 1272 824 1202 878V910H1460Z" fill="#070a1c" opacity="0.92"/>
        </svg>
      `;

    default:
      return '';
  }
}
