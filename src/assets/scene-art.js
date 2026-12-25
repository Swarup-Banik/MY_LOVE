/**
 * Original handcrafted anime-film layered SVG artwork for all 6 scenes.
 * Zero external assets or copyrighted artwork — soft atmospheric palettes,
 * organic multi-lobe sakura canopies, Tokyo skyline bokeh, lantern river,
 * Mount Fuji sunrise lake, and twilight mountain horizon.
 */

/* ==================== SCENE 1: TORII GATE AT NIGHT ==================== */

export const TORII_FAR_SVG = `
<svg class="scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="t-mtn-back" x1="720" y1="360" x2="720" y2="860" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#223163" stop-opacity="0.92"/>
      <stop offset="1" stop-color="#0f1736"/>
    </linearGradient>
    <linearGradient id="t-mtn-mid" x1="720" y1="440" x2="720" y2="900" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#19244d"/>
      <stop offset="1" stop-color="#0c1229"/>
    </linearGradient>
    <linearGradient id="t-mist" x1="720" y1="480" x2="720" y2="780" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#87a2e8" stop-opacity="0"/>
      <stop offset="0.55" stop-color="#9db5f0" stop-opacity="0.18"/>
      <stop offset="1" stop-color="#0f1736" stop-opacity="0.05"/>
    </linearGradient>
  </defs>
  <path d="M-40 690C110 610 210 535 330 515C445 496 540 575 660 540C775 506 870 420 1000 448C1130 476 1265 565 1480 610V920H-40V690Z" fill="url(#t-mtn-back)"/>
  <path d="M330 515C405 504 475 538 545 552" stroke="#c7d8ff" stroke-width="2" opacity="0.24" stroke-linecap="round"/>
  <path d="M860 468C918 446 965 442 1020 455" stroke="#d9e5ff" stroke-width="2.2" opacity="0.32" stroke-linecap="round"/>
  <rect x="-40" y="490" width="1520" height="290" fill="url(#t-mist)"/>
  <path d="M-40 725C95 665 240 620 400 638C555 656 640 605 760 610C900 615 1030 558 1190 582C1315 601 1405 645 1480 675V920H-40V725Z" fill="url(#t-mtn-mid)"/>
  <g opacity="0.52" transform="translate(1055,546) scale(0.75)">
    <path d="M0 24H56M4 19H52M12 24V44M44 24V44" stroke="#0d132b" stroke-width="4" stroke-linecap="round"/>
    <path d="M2 16C18 19 38 19 54 16" stroke="#0d132b" stroke-width="4" stroke-linecap="round"/>
  </g>
</svg>
`;

export const TORII_MID_SVG = `
<svg class="scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="t-forest" x1="720" y1="540" x2="720" y2="900" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#111938"/>
      <stop offset="1" stop-color="#070a1c"/>
    </linearGradient>
    <linearGradient id="t-path" x1="720" y1="620" x2="720" y2="900" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#2c355b" stop-opacity="0.72"/>
      <stop offset="0.5" stop-color="#1d2444"/>
      <stop offset="1" stop-color="#0d1228"/>
    </linearGradient>
    <radialGradient id="t-lantern-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffe7a3" stop-opacity="0.92"/>
      <stop offset="0.35" stop-color="#ffbb5c" stop-opacity="0.45"/>
      <stop offset="1" stop-color="#ff9840" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="t-stone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4e597a"/>
      <stop offset="1" stop-color="#222944"/>
    </linearGradient>
  </defs>
  <path d="M-40 650C60 580 120 630 165 565C220 490 250 565 305 550C350 538 395 605 450 618L510 665V900H-40V650Z" fill="url(#t-forest)"/>
  <path d="M1480 645C1380 570 1315 620 1270 555C1215 480 1180 565 1125 552C1075 540 1035 608 985 620L930 665V900H1480V645Z" fill="url(#t-forest)"/>
  <g fill="#0c132d">
    <path d="M180 530L212 640H148Z"/><path d="M235 510L272 650H198Z"/><path d="M310 545L345 660H275Z"/>
    <path d="M1110 545L1145 660H1075Z"/><path d="M1195 510L1232 650H1158Z"/><path d="M1265 530L1297 640H1233Z"/>
    <path d="M400 575L428 675H372Z"/><path d="M1040 575L1068 675H1012Z"/>
  </g>
  <rect x="-40" y="690" width="1520" height="230" fill="#0b1026"/>
  <path d="M648 662H792L1180 910H260L648 662Z" fill="url(#t-path)"/>
  <g fill="#364269" opacity="0.46">
    <polygon points="658,690 782,690 806,712 634,712"/>
    <polygon points="622,728 818,728 852,756 588,756"/>
    <polygon points="574,775 866,775 916,812 524,812"/>
    <polygon points="502,832 938,832 1005,882 435,882"/>
  </g>
  <ellipse cx="720" cy="795" rx="150" ry="95" fill="#7c98e0" opacity="0.09"/>
  <g class="toro-lantern" transform="translate(505, 675)">
    <circle cx="0" cy="-24" r="72" fill="url(#t-lantern-glow)" class="lantern-pulse"/>
    <path d="M-20 42H20L16 32H-16L-20 42Z" fill="url(#t-stone)"/>
    <rect x="-8" y="-2" width="16" height="36" rx="2" fill="url(#t-stone)"/>
    <path d="M-16 -2H16L13 -12H-13L-16 -2Z" fill="#5b668a"/>
    <rect x="-11" y="-32" width="22" height="20" rx="2" fill="#2c334d"/>
    <rect x="-6.5" y="-28" width="13" height="12" rx="1.5" fill="#ffe194"/>
    <path d="M-26 -30C-14 -38 14 -38 26 -30L18 -40C7 -46 -7 -46 -18 -40L-26 -30Z" fill="#5a6588"/>
    <circle cx="0" cy="-47" r="4.5" fill="#6d7aa0"/>
  </g>
  <g class="toro-lantern" transform="translate(935, 675)">
    <circle cx="0" cy="-24" r="72" fill="url(#t-lantern-glow)" class="lantern-pulse"/>
    <path d="M-20 42H20L16 32H-16L-20 42Z" fill="url(#t-stone)"/>
    <rect x="-8" y="-2" width="16" height="36" rx="2" fill="url(#t-stone)"/>
    <path d="M-16 -2H16L13 -12H-13L-16 -2Z" fill="#5b668a"/>
    <rect x="-11" y="-32" width="22" height="20" rx="2" fill="#2c334d"/>
    <rect x="-6.5" y="-28" width="13" height="12" rx="1.5" fill="#ffe194"/>
    <path d="M-26 -30C-14 -38 14 -38 26 -30L18 -40C7 -46 -7 -46 -18 -40L-26 -30Z" fill="#5a6588"/>
    <circle cx="0" cy="-47" r="4.5" fill="#6d7aa0"/>
  </g>
</svg>
`;

export const TORII_GATE_SVG = `
<svg class="scene-svg torii-hero-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="tg-red-v" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#8c2321"/>
      <stop offset="0.32" stop-color="#de4c3f"/>
      <stop offset="0.7" stop-color="#c9382e"/>
      <stop offset="1" stop-color="#6b1a1b"/>
    </linearGradient>
    <linearGradient id="tg-red-beam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#eb5d4a"/>
      <stop offset="0.52" stop-color="#c4342b"/>
      <stop offset="1" stop-color="#751d1e"/>
    </linearGradient>
    <linearGradient id="tg-roof" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2c2e48"/>
      <stop offset="0.65" stop-color="#15172a"/>
      <stop offset="1" stop-color="#0b0d1b"/>
    </linearGradient>
    <linearGradient id="tg-base" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#14172b"/>
      <stop offset="0.45" stop-color="#2c3250"/>
      <stop offset="1" stop-color="#0d101f"/>
    </linearGradient>
  </defs>
  <ellipse cx="720" cy="545" rx="220" ry="185" fill="#9fb8f5" opacity="0.06"/>
  <ellipse cx="520" cy="762" rx="52" ry="12" fill="#050712" opacity="0.65"/>
  <ellipse cx="920" cy="762" rx="52" ry="12" fill="#050712" opacity="0.65"/>
  <!-- Slightly shifted down so Scene 1 headline sits cleanly in open starry sky above! -->
  <g transform="translate(0, 48)">
    <path d="M510 300H556L542 714H492L510 300Z" fill="url(#tg-red-v)"/>
    <path d="M884 300H930L948 714H898L884 300Z" fill="url(#tg-red-v)"/>
    <path d="M555 305L541 692" stroke="#ffb09f" stroke-width="2.2" opacity="0.42"/>
    <path d="M885 305L899 692" stroke="#ffb09f" stroke-width="2.2" opacity="0.42"/>
    <path d="M484 658H550L556 718H478L484 658Z" fill="url(#tg-base)"/>
    <path d="M890 658H956L962 718H884L890 658Z" fill="url(#tg-base)"/>
    <rect x="486" y="648" width="62" height="12" rx="3" fill="#20243d"/>
    <rect x="892" y="648" width="62" height="12" rx="3" fill="#20243d"/>
    <rect x="424" y="388" width="592" height="32" rx="3" fill="url(#tg-red-beam)"/>
    <rect x="498" y="380" width="64" height="48" rx="2" fill="#17192b"/>
    <rect x="878" y="380" width="64" height="48" rx="2" fill="#17192b"/>
    <rect x="506" y="385" width="48" height="38" rx="2" fill="url(#tg-red-v)"/>
    <rect x="886" y="385" width="48" height="38" rx="2" fill="url(#tg-red-v)"/>
    <rect x="691" y="320" width="58" height="74" rx="4" fill="#17192c" stroke="#f0c478" stroke-width="3"/>
    <rect x="699" y="328" width="42" height="58" rx="2" fill="#1d2038"/>
    <path d="M712 342H728M720 338V364M711 356C715 352 725 352 729 356M710 374H730" stroke="#f4cf86" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M358 294C510 318 930 318 1082 294L1068 334C925 352 515 352 372 334L358 294Z" fill="url(#tg-red-beam)"/>
    <path d="M326 266C490 296 950 296 1114 266L1092 308C935 330 505 330 348 308L326 266Z" fill="url(#tg-roof)"/>
    <path d="M332 268C494 297 946 297 1108 268" stroke="#dbe5ff" stroke-width="2.6" opacity="0.52" stroke-linecap="round"/>
    <g opacity="0.92">
      <path d="M582 420C645 436 795 436 858 420" stroke="#e4d6bb" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M628 428L624 440L633 444L629 456" stroke="#f7f2e8" stroke-width="4.5" stroke-linejoin="bevel" fill="none"/>
      <path d="M720 434L716 447L725 452L721 465" stroke="#f7f2e8" stroke-width="4.5" stroke-linejoin="bevel" fill="none"/>
      <path d="M812 428L808 440L817 444L813 456" stroke="#f7f2e8" stroke-width="4.5" stroke-linejoin="bevel" fill="none"/>
    </g>
  </g>
</svg>
`;

export const TORII_FG_SVG = `
<svg class="scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M-20 900V760C35 785 88 790 140 830C185 865 245 872 300 900H-20Z" fill="#060916"/>
  <path d="M1460 900V760C1405 785 1352 790 1300 830C1255 865 1195 872 1140 900H1460Z" fill="#060916"/>
  <g stroke="#0e1633" stroke-width="3" stroke-linecap="round">
    <path d="M62 848Q78 795 96 782"/><path d="M88 855Q108 810 132 802"/><path d="M126 865Q140 822 166 820"/>
    <path d="M1378 848Q1362 795 1344 782"/><path d="M1352 855Q1332 810 1308 802"/><path d="M1314 865Q1300 822 1274 820"/>
  </g>
  <g fill="#070c1e" opacity="0.88">
    <path d="M-20 -10H240C195 22 160 54 100 60C62 64 26 94 -20 112V-10Z"/>
    <path d="M1460 -10H1200C1245 22 1280 54 1340 60C1378 64 1414 94 1460 112V-10Z"/>
  </g>
</svg>
`;

/* ==================== SCENE 2: SAKURA PATH (Organic Painterly Canopies!) ==================== */

export const SAKURA_FAR_SVG = `
<svg class="scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sk-hill-1" x1="720" y1="430" x2="720" y2="850" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#8b628f" stop-opacity="0.72"/>
      <stop offset="1" stop-color="#3c274d"/>
    </linearGradient>
    <linearGradient id="sk-hill-2" x1="720" y1="530" x2="720" y2="900" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#5d3b66"/>
      <stop offset="1" stop-color="#2b1b38"/>
    </linearGradient>
  </defs>
  <path d="M-40 620C140 520 340 545 530 500C730 452 930 540 1130 480C1270 438 1390 485 1480 515V920H-40V620Z" fill="url(#sk-hill-1)"/>
  <g transform="translate(1060, 415)" fill="#4c3158" opacity="0.76">
    <rect x="44" y="0" width="4" height="32"/>
    <path d="M22 34Q46 28 70 34L65 40H27Z"/><rect x="31" y="40" width="30" height="14"/>
    <path d="M16 54Q46 48 76 54L70 61H22Z"/><rect x="27" y="61" width="38" height="16"/>
    <path d="M10 77Q46 70 82 77L75 85H17Z"/><rect x="23" y="85" width="46" height="18"/>
    <path d="M4 103Q46 95 88 103L80 112H12Z"/><rect x="19" y="112" width="54" height="26"/>
  </g>
  <path d="M-40 680C180 615 390 660 610 618C830 576 1050 640 1480 595V920H-40V680Z" fill="url(#sk-hill-2)"/>
  <ellipse cx="720" cy="610" rx="580" ry="120" fill="#ffd9e6" opacity="0.22"/>
</svg>
`;

export const SAKURA_MID_SVG = `
<svg class="scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sk-ground" x1="720" y1="635" x2="720" y2="900" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#4e3554"/>
      <stop offset="1" stop-color="#22172c"/>
    </linearGradient>
    <linearGradient id="sk-path" x1="720" y1="640" x2="720" y2="900" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#eec8d5" stop-opacity="0.65"/>
      <stop offset="0.5" stop-color="#b889a2" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#5d425c"/>
    </linearGradient>
    <linearGradient id="sk-cloud-dark" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#cb7da4"/>
      <stop offset="1" stop-color="#8b4d78"/>
    </linearGradient>
    <linearGradient id="sk-cloud-mid" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f9c2d6"/>
      <stop offset="1" stop-color="#d285ab"/>
    </linearGradient>
    <linearGradient id="sk-cloud-light" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff0f6"/>
      <stop offset="1" stop-color="#f7bfd4"/>
    </linearGradient>
    <radialGradient id="sk-lamp" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffebc0" stop-opacity="0.9"/>
      <stop offset="1" stop-color="#ffa987" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <rect x="-40" y="645" width="1520" height="270" fill="url(#sk-ground)"/>
  <path d="M665 645H775L1140 910H300L665 645Z" fill="url(#sk-path)"/>
  <!-- Scattered petal drifts -->
  <g fill="#ffdbe8" opacity="0.56">
    <ellipse cx="470" cy="790" rx="18" ry="4"/><ellipse cx="520" cy="835" rx="26" ry="5"/>
    <ellipse cx="950" cy="805" rx="22" ry="4.5"/><ellipse cx="890" cy="860" rx="30" ry="6"/>
    <ellipse cx="640" cy="740" rx="16" ry="3"/><ellipse cx="790" cy="760" rx="18" ry="3.5"/>
    <ellipse cx="380" cy="860" rx="24" ry="5"/><ellipse cx="1060" cy="865" rx="28" ry="5"/>
  </g>

  <!-- Sculpted Gnarled Sakura Trunks & Sweeping Branches (Left) -->
  <path d="M265 820C272 680 298 555 342 465L384 476C348 560 326 680 332 825Z" fill="#36202e"/>
  <path d="M350 510C418 468 485 455 568 424L562 444C490 478 422 496 355 538Z" fill="#36202e"/>
  <path d="M312 522C242 480 185 462 120 444L126 426C198 446 258 466 324 506Z" fill="#3f2636"/>
  <path d="M466 742C472 660 486 592 518 542L538 550C512 602 498 662 500 745Z" fill="#462b3b"/>

  <!-- Sculpted Gnarled Sakura Trunks & Sweeping Branches (Right) -->
  <path d="M1175 820C1168 680 1142 555 1098 465L1056 476C1092 560 1114 680 1108 825Z" fill="#36202e"/>
  <path d="M1090 510C1022 468 955 455 872 424L878 444C950 478 1018 496 1085 538Z" fill="#36202e"/>
  <path d="M1128 522C1198 480 1255 462 1320 444L1314 426C1242 446 1182 466 1116 506Z" fill="#3f2636"/>
  <path d="M974 742C968 660 954 592 922 542L902 550C928 602 942 662 940 745Z" fill="#462b3b"/>

  <!-- Painterly Multi-Lobe Sakura Cloud Canopies (Left) -->
  <g>
    <path d="M35 495C15 452 52 405 108 408C128 352 200 326 262 355C308 310 398 308 442 358C496 348 548 386 542 438C592 448 614 504 568 536C528 564 468 548 430 528C374 566 292 562 240 524C184 560 88 552 35 495Z" fill="url(#sk-cloud-dark)"/>
    <path d="M68 468C58 424 102 384 152 392C176 342 252 324 306 356C358 322 436 332 462 382C514 378 554 416 540 458C502 496 436 492 398 474C348 512 268 508 226 476C174 510 100 502 68 468Z" fill="url(#sk-cloud-mid)"/>
    <path d="M168 388C194 344 260 330 308 362C356 328 422 342 436 388C392 404 346 402 316 392C276 418 214 414 168 388Z" fill="url(#sk-cloud-light)" opacity="0.92"/>
    <path d="M402 522C398 490 434 466 472 474C494 446 546 446 566 476C596 480 610 518 582 536C532 560 448 558 402 522Z" fill="url(#sk-cloud-mid)"/>
    <path d="M438 494C452 466 502 456 534 478C506 494 468 498 438 494Z" fill="url(#sk-cloud-light)" opacity="0.88"/>
  </g>

  <!-- Painterly Multi-Lobe Sakura Cloud Canopies (Right) -->
  <g transform="translate(1440,0) scale(-1,1)">
    <path d="M35 495C15 452 52 405 108 408C128 352 200 326 262 355C308 310 398 308 442 358C496 348 548 386 542 438C592 448 614 504 568 536C528 564 468 548 430 528C374 566 292 562 240 524C184 560 88 552 35 495Z" fill="url(#sk-cloud-dark)"/>
    <path d="M68 468C58 424 102 384 152 392C176 342 252 324 306 356C358 322 436 332 462 382C514 378 554 416 540 458C502 496 436 492 398 474C348 512 268 508 226 476C174 510 100 502 68 468Z" fill="url(#sk-cloud-mid)"/>
    <path d="M168 388C194 344 260 330 308 362C356 328 422 342 436 388C392 404 346 402 316 392C276 418 214 414 168 388Z" fill="url(#sk-cloud-light)" opacity="0.92"/>
    <path d="M402 522C398 490 434 466 472 474C494 446 546 446 566 476C596 480 610 518 582 536C532 560 448 558 402 522Z" fill="url(#sk-cloud-mid)"/>
    <path d="M438 494C452 466 502 456 534 478C506 494 468 498 438 494Z" fill="url(#sk-cloud-light)" opacity="0.88"/>
  </g>

  <!-- Soft warm path lamps -->
  <g transform="translate(560, 680)">
    <circle cx="0" cy="-18" r="56" fill="url(#sk-lamp)"/>
    <rect x="-4" y="-12" width="8" height="32" rx="2" fill="#473348"/>
    <rect x="-8" y="-26" width="16" height="14" rx="3" fill="#ffe6b8"/>
    <path d="M-12 -26H12L0 -34Z" fill="#473348"/>
  </g>
  <g transform="translate(880, 680)">
    <circle cx="0" cy="-18" r="56" fill="url(#sk-lamp)"/>
    <rect x="-4" y="-12" width="8" height="32" rx="2" fill="#473348"/>
    <rect x="-8" y="-26" width="16" height="14" rx="3" fill="#ffe6b8"/>
    <path d="M-12 -26H12L0 -34Z" fill="#473348"/>
  </g>
</svg>
`;

export const SAKURA_FG_SVG = `
<svg class="scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Delicate edge-tucked corner sakura sprigs (keep HUD text crisp!) -->
  <g opacity="0.84">
    <path d="M-30 175C58 165 135 190 218 158" stroke="#301c28" stroke-width="8" stroke-linecap="round"/>
    <path d="M-20 198C8 158 58 148 92 168C118 138 172 136 196 168C234 176 238 220 198 228C152 246 84 238 40 222Z" fill="#e69dc0"/>
    <path d="M12 182C32 156 76 154 100 174C128 148 168 152 182 178C154 196 116 198 88 190C64 202 32 198 12 182Z" fill="#ffe3ee"/>
  </g>
  <g opacity="0.84" transform="translate(1440,0) scale(-1,1)">
    <path d="M-30 175C58 165 135 190 218 158" stroke="#301c28" stroke-width="8" stroke-linecap="round"/>
    <path d="M-20 198C8 158 58 148 92 168C118 138 172 136 196 168C234 176 238 220 198 228C152 246 84 238 40 222Z" fill="#e69dc0"/>
    <path d="M12 182C32 156 76 154 100 174C128 148 168 152 182 178C154 196 116 198 88 190C64 202 32 198 12 182Z" fill="#ffe3ee"/>
  </g>
</svg>
`;

/* ==================== SCENE 3: NIGHT TRAIN — NEON TOKYO ==================== */

export const TOKYO_FAR_SVG = `
<svg class="scene-svg" viewBox="0 0 2400 720" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="tk-tower" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ff8c75"/>
      <stop offset="1" stop-color="#4e2646"/>
    </linearGradient>
    <linearGradient id="tk-bldg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1f254f"/>
      <stop offset="1" stop-color="#0d112b"/>
    </linearGradient>
  </defs>
  <!-- Distant Tokyo skyline ribbon -->
  <g fill="url(#tk-bldg)">
    <rect x="0" y="340" width="90" height="380"/><rect x="110" y="250" width="110" height="470"/>
    <rect x="240" y="310" width="84" height="410"/><rect x="350" y="200" width="128" height="520"/>
    <rect x="510" y="290" width="96" height="430"/><rect x="640" y="235" width="116" height="485"/>
    <rect x="920" y="275" width="108" height="445"/><rect x="1060" y="190" width="132" height="530"/>
    <rect x="1220" y="305" width="94" height="415"/><rect x="1340" y="245" width="120" height="475"/>
    <rect x="1490" y="330" width="102" height="390"/><rect x="1630" y="215" width="138" height="505"/>
    <rect x="1800" y="280" width="98" height="440"/><rect x="1930" y="240" width="126" height="480"/>
    <rect x="2090" y="310" width="108" height="410"/><rect x="2230" y="250" width="170" height="470"/>
  </g>
  <!-- Iconic lattice red-amber beacon tower silhouette -->
  <g transform="translate(765, 130)">
    <path d="M58 0L66 0L116 420H90L62 150L34 420H8L58 0Z" fill="url(#tk-tower)" opacity="0.88"/>
    <rect x="30" y="250" width="64" height="12" rx="2" fill="#ffe0a3" opacity="0.72"/>
    <rect x="44" y="128" width="36" height="9" rx="2" fill="#ff9f8e" opacity="0.8"/>
    <circle cx="62" cy="0" r="5" fill="#fff2d0"/>
    <circle cx="62" cy="0" r="18" fill="#ff8f75" opacity="0.32"/>
  </g>
  <!-- Scattered distant lit windows -->
  <g fill="#ffe2a8" opacity="0.45">
    <rect x="132" y="285" width="8" height="5"/><rect x="160" y="310" width="10" height="5"/><rect x="185" y="340" width="8" height="5"/>
    <rect x="378" y="240" width="12" height="5"/><rect x="415" y="280" width="10" height="5"/><rect x="442" y="330" width="8" height="5"/>
    <rect x="665" y="275" width="12" height="5"/><rect x="698" y="315" width="9" height="5"/><rect x="720" y="260" width="8" height="5"/>
    <rect x="1085" y="235" width="12" height="5"/><rect x="1125" y="290" width="10" height="5"/><rect x="1152" y="248" width="8" height="5"/>
    <rect x="1660" y="255" width="14" height="5"/><rect x="1700" y="310" width="10" height="5"/><rect x="1960" y="285" width="12" height="5"/>
  </g>
  <g fill="#73e4ff" opacity="0.4">
    <rect x="148" y="370" width="12" height="4"/><rect x="392" y="365" width="14" height="4"/><rect x="1105" y="355" width="16" height="4"/>
    <rect x="1370" y="295" width="14" height="4"/><rect x="1685" y="375" width="16" height="4"/><rect x="2000" y="335" width="14" height="4"/>
  </g>
  <g fill="#ff84b5" opacity="0.44">
    <rect x="265" y="350" width="16" height="5"/><rect x="945" y="315" width="18" height="5"/><rect x="1825" y="325" width="16" height="5"/>
  </g>
</svg>
`;

export const TOKYO_MID_SVG = `
<svg class="scene-svg" viewBox="0 0 2600 720" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="tk-bokeh-cyan" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#8cf0ff" stop-opacity="0.72"/>
      <stop offset="1" stop-color="#30b8d8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="tk-bokeh-pink" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ff99c2" stop-opacity="0.72"/>
      <stop offset="1" stop-color="#e04885" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="tk-bokeh-gold" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#ffe49e" stop-opacity="0.78"/>
      <stop offset="1" stop-color="#ff9a45" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <!-- Blurred mid-distance neon glow orbs -->
  <circle cx="240" cy="430" r="95" fill="url(#tk-bokeh-pink)"/>
  <circle cx="520" cy="480" r="110" fill="url(#tk-bokeh-cyan)"/>
  <circle cx="880" cy="410" r="90" fill="url(#tk-bokeh-gold)"/>
  <circle cx="1230" cy="465" r="120" fill="url(#tk-bokeh-pink)"/>
  <circle cx="1580" cy="425" r="105" fill="url(#tk-bokeh-cyan)"/>
  <circle cx="1940" cy="470" r="115" fill="url(#tk-bokeh-gold)"/>
  <circle cx="2320" cy="430" r="105" fill="url(#tk-bokeh-pink)"/>
  <!-- Closer overpass beams & catenary poles flashing past -->
  <rect x="0" y="592" width="2600" height="128" fill="#090c1f"/>
  <g fill="#0c1028">
    <rect x="190" y="0" width="14" height="600"/><rect x="760" y="0" width="14" height="600"/>
    <rect x="1330" y="0" width="14" height="600"/><rect x="1900" y="0" width="14" height="600"/>
    <rect x="2420" y="0" width="14" height="600"/>
  </g>
  <!-- Subtle horizontal power lines -->
  <path d="M0 190Q650 220 1300 192T2600 196" stroke="#1f2854" stroke-width="2" opacity="0.72"/>
  <path d="M0 245Q650 265 1300 246T2600 248" stroke="#1f2854" stroke-width="1.5" opacity="0.6"/>
  <!-- Neon shop sign strips along lower avenue -->
  <g opacity="0.75">
    <rect x="90" y="535" width="76" height="10" rx="5" fill="#ff79b0"/>
    <rect x="380" y="518" width="94" height="9" rx="4.5" fill="#6fe7ff"/>
    <rect x="650" y="544" width="66" height="10" rx="5" fill="#ffcf78"/>
    <rect x="970" y="520" width="108" height="10" rx="5" fill="#7be8ff"/>
    <rect x="1420" y="532" width="88" height="10" rx="5" fill="#ff84b5"/>
    <rect x="1710" y="516" width="92" height="9" rx="4.5" fill="#ffd98a"/>
    <rect x="2060" y="536" width="110" height="10" rx="5" fill="#7eeaff"/>
  </g>
</svg>
`;

/* ==================== SCENE 4: LANTERN FESTIVAL ==================== */

export const LANTERN_FAR_SVG = `
<svg class="scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="lf-hills" x1="720" y1="430" x2="720" y2="660" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#221e42"/>
      <stop offset="1" stop-color="#11132e"/>
    </linearGradient>
    <linearGradient id="lf-water" x1="720" y1="590" x2="720" y2="900" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#181c3f"/>
      <stop offset="0.35" stop-color="#261f3d"/>
      <stop offset="1" stop-color="#0b0e24"/>
    </linearGradient>
  </defs>
  <!-- Distant River Hills -->
  <path d="M-40 595C150 510 340 520 530 555C730 592 940 495 1170 508C1300 515 1400 545 1480 568V640H-40V595Z" fill="url(#lf-hills)"/>
  <!-- Calm Reflecting River Surface -->
  <rect x="-40" y="592" width="1520" height="330" fill="url(#lf-water)"/>
  <!-- Warm Reflected Lantern Ripples on Water -->
  <g opacity="0.34">
    <ellipse cx="260" cy="675" rx="68" ry="8" fill="#ffb861"/>
    <ellipse cx="520" cy="705" rx="92" ry="10" fill="#ff9f61"/>
    <ellipse cx="720" cy="680" rx="115" ry="11" fill="#ffd482"/>
    <ellipse cx="960" cy="712" rx="88" ry="9" fill="#ffad5e"/>
    <ellipse cx="1180" cy="678" rx="64" ry="8" fill="#ffcf7d"/>
    <ellipse cx="640" cy="765" rx="135" ry="9" fill="#ffbd72" opacity="0.6"/>
    <ellipse cx="830" cy="805" rx="108" ry="7" fill="#ff9e61" opacity="0.5"/>
  </g>
</svg>
`;

export const LANTERN_FG_SVG = `
<svg class="scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Wooden lakeside pier railing framing bottom foreground -->
  <g fill="#0c0e21">
    <rect x="-20" y="838" width="1480" height="72"/>
    <rect x="-20" y="790" width="1480" height="10" opacity="0.9"/>
    <rect x="130" y="782" width="16" height="65" rx="2"/>
    <rect x="430" y="782" width="16" height="65" rx="2"/>
    <rect x="994" y="782" width="16" height="65" rx="2"/>
    <rect x="1294" y="782" width="16" height="65" rx="2"/>
  </g>
  <rect x="-20" y="790" width="1480" height="2.2" fill="#f7be7c" opacity="0.32"/>
</svg>
`;

/* ==================== SCENE 5: MOUNT FUJI AT SUNRISE ==================== */

export const FUJI_MTN_SVG = `
<svg class="scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="fj-body" x1="720" y1="300" x2="720" y2="660" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#3e3b6e"/>
      <stop offset="0.55" stop-color="#2c2d5c"/>
      <stop offset="1" stop-color="#22234a"/>
    </linearGradient>
    <linearGradient id="fj-snow" x1="720" y1="286" x2="720" y2="438" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#fff3ec"/>
      <stop offset="0.65" stop-color="#f3d4d8"/>
      <stop offset="1" stop-color="#c9a4c2"/>
    </linearGradient>
    <linearGradient id="fj-peach-rim" x1="560" y1="290" x2="790" y2="490" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#ffcca0" stop-opacity="0.88"/>
      <stop offset="0.6" stop-color="#f59a8d" stop-opacity="0.36"/>
      <stop offset="1" stop-color="#3e3b6e" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="fj-lake" x1="720" y1="628" x2="720" y2="900" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#5d4c78" stop-opacity="0.72"/>
      <stop offset="0.5" stop-color="#352f59"/>
      <stop offset="1" stop-color="#191b38"/>
    </linearGradient>
  </defs>

  <!-- Majestic Symmetrical Mount Fuji -->
  <path d="M62 636C275 590 482 478 618 320C652 288 688 286 720 288C752 286 788 288 822 320C958 478 1165 590 1378 636H62Z" fill="url(#fj-body)"/>
  <!-- Snow Cap with Classic Scalloped Ridges -->
  <path d="M618 320C652 288 688 286 720 288C752 286 788 288 822 320L878 386C846 376 822 406 798 394C770 380 750 426 724 410C698 395 672 426 646 402C622 380 598 402 562 390L618 320Z" fill="url(#fj-snow)"/>
  <!-- Sunrise Rim Light Overlay (scrolls brighter as dawn breaks!) -->
  <path class="fuji-sunrise-rim" d="M618 320C652 288 688 286 720 288C752 286 788 288 822 320C958 478 1165 590 1378 636H62C275 590 482 478 618 320Z" fill="url(#fj-peach-rim)" opacity="0.18"/>

  <!-- Lake Kawaguchi Reflection -->
  <rect x="-40" y="630" width="1520" height="290" fill="url(#fj-lake)"/>
  <!-- Inverted Fuji reflection -->
  <path d="M180 634C360 662 520 718 636 806C672 824 768 824 804 806C920 718 1080 662 1260 634H180Z" fill="#2c2952" opacity="0.46"/>
  <path d="M636 806C672 824 768 824 804 806L846 774C782 784 658 784 594 774Z" fill="#f3c5c0" opacity="0.28"/>
  <!-- Fine shimmering water ripples -->
  <g stroke="#ffd9b8" stroke-width="1.5" opacity="0.26" stroke-linecap="round">
    <line x1="560" y1="654" x2="880" y2="654"/>
    <line x1="600" y1="678" x2="840" y2="678"/>
    <line x1="510" y1="708" x2="730" y2="708"/>
    <line x1="660" y1="738" x2="890" y2="738"/>
    <line x1="610" y1="772" x2="830" y2="772"/>
  </g>
</svg>
`;

export const FUJI_FG_SVG = `
<svg class="scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Lakeside Pine Shorelines & Wooden Deck -->
  <path d="M-30 622C140 606 270 618 390 638H-30V622Z" fill="#171733"/>
  <path d="M1470 622C1300 606 1170 618 1050 638H1470V622Z" fill="#171733"/>
  <!-- Soft Foreground Deck & Reeds -->
  <path d="M-30 900V808C120 792 260 806 390 832L1050 832C1180 806 1320 792 1470 808V900H-30Z" fill="#111229"/>
  <g stroke="#1c1f40" stroke-width="3.2" stroke-linecap="round">
    <path d="M90 855Q108 776 132 752"/><path d="M118 860Q144 790 176 774"/>
    <path d="M1350 855Q1332 776 1308 752"/><path d="M1322 860Q1296 790 1264 774"/>
  </g>
</svg>
`;

/* ==================== SCENE 6: FINALE HORIZON ==================== */

export const FINALE_HORIZON_SVG = `
<svg class="scene-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="fin-hill" x1="720" y1="680" x2="720" y2="900" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#281d3d"/>
      <stop offset="1" stop-color="#110e24"/>
    </linearGradient>
  </defs>
  <path d="M-40 760C190 710 410 738 640 742C870 746 1120 698 1480 732V920H-40V760Z" fill="url(#fin-hill)"/>
  <!-- Tiny warm distant lights -->
  <g fill="#ffe1a3" opacity="0.58">
    <circle cx="240" cy="765" r="2.2"/><circle cx="262" cy="770" r="1.6"/><circle cx="310" cy="762" r="2"/>
    <circle cx="1115" cy="752" r="2.1"/><circle cx="1142" cy="760" r="1.7"/><circle cx="1210" cy="748" r="2.3"/>
  </g>
</svg>
`;
