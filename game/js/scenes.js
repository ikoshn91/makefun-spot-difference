// scenes.js — the eight Twin Postcards levels: hand-drawn inline-SVG scenes
// plus their difference data. Each level builds the same picture twice; the
// `pick` helper chooses the original element for panel A and the altered one
// for panel B, so a difference is declared once, as data, beside its scene.
// Picture space is 800x560; difference x/y/r are in that space and drive
// click testing, markers and hints.

import {
  birdFlock, buntingString, catFigure, cloudPuff, cottageHouse, fenceRun,
  flowerPatch, grassTufts, hotAirBalloon, lampPost, moonCrescent, personFigure,
  pineTree, radialGlow, roundTree, sailBoat, skyGradient, sparkleStar,
  starField, stringLights, sunDisc, waveLines, windowPane,
} from './scene-art.js';

function differencePicker(variant) {
  return function pick(original, altered) {
    return variant === 'A' ? original : altered;
  };
}

// ---------------------------------------------------------------- harbor ---
function buildHarborScene(variant) {
  const pick = differencePicker(variant);
  const lighthouseBand = pick('#c75146', '#1d7874');
  const smoke = pick(
    `<g fill="#ffffff" opacity="0.8"><circle cx="470" cy="252" r="9"/><circle cx="482" cy="234" r="13"/><circle cx="498" cy="214" r="17" opacity="0.6"/></g>`,
    '',
  );
  const extraBird = pick('', birdFlock([[478, 48]], '#33415c', 1.15));
  const flag = pick(
    `<path d="M 522 268 L 552 276 L 522 285 Z" fill="#ef476f"/>`,
    '',
  );
  const smallSail = pick('#ffd166', '#c77dff');
  const lampLit = variant === 'A';
  const cat = pick(catFigure(648, 522, 0.95, '#5b5f97'), '');
  const extraCrate = pick(
    `<g><rect x="150" y="468" width="46" height="40" rx="4" fill="#b08968"/><path d="M 150 488 H 196 M 173 468 V 508" stroke="#7f5539" stroke-width="4"/></g>`,
    '',
  );
  const litWindow = pick('#ffd166', '#8ecae6');
  return `
  ${skyGradient(`harborSky${variant}`, [[0, '#7ec8e3'], [0.55, '#f9dcc4'], [1, '#f7a072']])}
  ${radialGlow(`harborGlow${variant}`, '#ffd166', 0.65)}
  <rect width="800" height="560" fill="url(#harborSky${variant})"/>
  ${sunDisc(648, 118, 40, '#ffd166', `harborGlow${variant}`)}
  ${cloudPuff(180, 78, 1.05)}${cloudPuff(430, 56, 0.8, '#fff1e0')}${cloudPuff(716, 196, 0.7, '#ffe5d4')}
  ${birdFlock([[300, 96], [344, 78], [388, 104], [556, 66]], '#33415c')}
  ${extraBird}
  <path d="M 0 330 Q 160 296 340 322 T 800 312 V 560 H 0 Z" fill="#2a9d8f"/>
  <path d="M 0 352 Q 220 326 460 346 T 800 340 V 560 H 0 Z" fill="#21867a"/>
  ${waveLines(41, 10, 366, 780, 6, '#ffffff', 0.32)}
  <ellipse cx="648" cy="372" rx="86" ry="10" fill="#ffd166" opacity="0.35"/>
  <ellipse cx="648" cy="398" rx="58" ry="7" fill="#ffd166" opacity="0.28"/>
  <path d="M 0 402 L 210 386 L 252 440 L 196 560 L 0 560 Z" fill="#6d6875"/>
  <path d="M 0 430 L 150 416 L 196 470 L 140 560 L 0 560 Z" fill="#5a5566"/>
  <g>
    <path d="M 88 392 L 104 196 L 150 196 L 166 392 Z" fill="#f4f1de"/>
    <path d="M 97 322 L 157 322 L 162 368 L 92 368 Z" fill="${lighthouseBand}"/>
    <path d="M 102 244 L 152 244 L 155 282 L 99 282 Z" fill="${lighthouseBand}"/>
    <rect x="96" y="176" width="62" height="24" rx="4" fill="#33415c"/>
    <rect x="112" y="148" width="30" height="30" rx="4" fill="#ffd166"/>
    <path d="M 104 150 L 127 124 L 150 150 Z" fill="#c75146"/>
    <rect x="118" y="356" width="18" height="36" rx="8" fill="#33415c"/>
    ${windowPane(116, 292, 22, 26, '#ffd166', '#33415c')}
  </g>
  ${cottageHouse(238, 392, 104, 86, '#f4f1de', '#c75146', { lit: false, attic: true })}
  ${cottageHouse(356, 398, 116, 96, '#ffe5d4', '#1d7874', { lit: true, smoke: false })}
  ${smoke}
  <g>${windowPane(388, 330, 24, 30, litWindow)}</g>
  ${cottageHouse(486, 390, 92, 78, '#e0fbfc', '#e07a5f', { lit: true })}
  ${roundTree(614, 398, 104, '#57a773', '#3e7d55')}
  ${buntingString(196, 300, 356, 292, 44, ['#ef476f', '#ffd166', '#06d6a0', '#118ab2'])}
  <g transform="translate(-8 66) scale(0.92)">${sailBoat(548, 330, 1.02, '#c75146', '#fff7e6', '#118ab2')}</g>
  ${flag}
  <g transform="translate(6 34) scale(0.66)">${sailBoat(392, 452, 1, '#1d7874', smallSail, '#ef476f')}</g>
  <path d="M 0 560 L 0 508 L 800 492 L 800 560 Z" fill="#8a5a44"/>
  ${Array.from({ length: 13 }, (_, i) => `<path d="M ${i * 66} 560 L ${i * 66 + 26} ${502 - (i % 3)}" stroke="#6f4633" stroke-width="5"/>`).join('')}
  <rect x="0" y="492" width="800" height="12" fill="#a9744f"/>
  ${fenceRun(596, 500, 196, '#7f5539', 40)}
  <g>
    <rect x="96" y="474" width="52" height="44" rx="4" fill="#b08968"/><path d="M 96 496 H 148 M 122 474 V 518" stroke="#7f5539" stroke-width="4"/>
    <rect x="110" y="436" width="42" height="38" rx="4" fill="#c9a27e"/><path d="M 110 455 H 152" stroke="#7f5539" stroke-width="4"/>
  </g>
  ${extraCrate}
  <g fill="#9c6644"><path d="M 212 522 L 218 478 H 252 L 258 522 Z"/><path d="M 216 494 H 254 M 214 508 H 256" stroke="#6f4633" stroke-width="4" fill="none"/></g>
  <g fill="#7f5539"><path d="M 266 524 L 271 486 H 300 L 305 524 Z"/><path d="M 269 500 H 302" stroke="#5d3d27" stroke-width="4" fill="none"/></g>
  ${personFigure(330, 526, 96, '#118ab2', '#33415c', '#f2c29b', '#2b2d42', 'carry')}
  <path d="M 356 470 Q 404 428 452 446" fill="none" stroke="#5b4a3f" stroke-width="3"/>
  <path d="M 452 446 V 486" stroke="#5b4a3f" stroke-width="2"/><circle cx="452" cy="492" r="5" fill="#ef476f"/>
  ${personFigure(470, 528, 88, '#ef476f', '#5b5f97', '#c68642', '#1d1d2c', 'wave')}
  ${cat}
  ${lampPost(724, 512, 118, lampLit)}
  ${flowerPatch(7, 20, 522, 150, 12)}
  `;
}

const harborLevel = {
  id: 'harbor-dawn',
  name: 'Harbor Dawn',
  place: 'Postcard 1 · The Little Port',
  tagline: 'Fishing boats, a striped lighthouse and one very patient cat.',
  buildScene: buildHarborScene,
  differences: [
    { id: 'lighthouse-band', x: 127, y: 300, r: 44, label: 'The lighthouse stripes changed colour' },
    { id: 'chimney-smoke', x: 482, y: 232, r: 40, label: 'The chimney smoke vanished' },
    { id: 'extra-bird', x: 478, y: 48, r: 34, label: 'An extra bird joined the flock' },
    { id: 'boat-flag', x: 534, y: 276, r: 36, label: 'The big boat lost its flag' },
    { id: 'small-sail', x: 266, y: 352, r: 42, label: 'The little sail changed colour' },
    { id: 'lit-window', x: 400, y: 345, r: 34, label: 'A cottage window went dark' },
    { id: 'extra-crate', x: 173, y: 488, r: 40, label: 'A crate is missing from the pier' },
    { id: 'pier-cat', x: 648, y: 496, r: 38, label: 'The pier cat wandered off' },
    { id: 'harbor-lamp', x: 724, y: 408, r: 40, label: 'The harbor lamp went out' },
  ],
};

// ---------------------------------------------------------------- forest ---
function buildForestScene(variant) {
  const pick = differencePicker(variant);
  const moon = pick(moonCrescent(672, 84, 34), `<circle cx="672" cy="84" r="32" fill="#f6ead2"/><circle cx="660" cy="74" r="6" fill="#e3d3ae"/><circle cx="684" cy="96" r="4.5" fill="#e3d3ae"/>`);
  const owl = pick(
    `<g><ellipse cx="168" cy="238" rx="17" ry="21" fill="#9c6644"/><circle cx="161" cy="232" r="6.5" fill="#fff7e6"/><circle cx="175" cy="232" r="6.5" fill="#fff7e6"/><circle cx="161" cy="232" r="3" fill="#2b2d42"/><circle cx="175" cy="232" r="3" fill="#2b2d42"/><path d="M 164 242 L 172 242 L 168 248 Z" fill="#f4a259"/><path d="M 152 220 L 158 208 L 164 219 M 172 219 L 178 208 L 184 220" stroke="#7f5539" stroke-width="4" fill="none" stroke-linecap="round"/></g>`,
    '',
  );
  const tentDoor = pick('#2b2d42', '#ffd166');
  const flame = pick(
    `<path d="M 404 470 Q 382 430 400 402 Q 404 428 414 416 Q 432 442 420 470 Q 412 482 404 470 Z" fill="#f4842c"/><path d="M 406 468 Q 396 442 406 424 Q 418 444 414 468 Q 410 476 406 468 Z" fill="#ffd166"/>`,
    `<path d="M 404 470 Q 390 440 402 420 Q 414 442 418 470 Q 412 480 404 470 Z" fill="#118ab2"/><path d="M 406 468 Q 400 448 407 436 Q 414 450 412 468 Q 409 474 406 468 Z" fill="#8ecae6"/>`,
  );
  const backpack = pick('#ef476f', '#06d6a0');
  const signArrow = pick(
    `<path d="M 96 428 L 150 428 L 150 416 L 176 436 L 150 456 L 150 444 L 96 444 Z" fill="#b08968"/>`,
    `<path d="M 176 428 L 122 428 L 122 416 L 96 436 L 122 456 L 122 444 L 176 444 Z" fill="#b08968"/>`,
  );
  const mushrooms = pick(
    `<g><path d="M 636 516 a16 12 0 0 1 32 0 Z" fill="#c75146"/><rect x="646" y="514" width="12" height="14" rx="4" fill="#f4f1de"/><circle cx="646" cy="508" r="3" fill="#fff"/><circle cx="658" cy="504" r="2.4" fill="#fff"/><path d="M 676 524 a11 8 0 0 1 22 0 Z" fill="#e07a5f"/><rect x="683" y="522" width="8" height="10" rx="3" fill="#f4f1de"/></g>`,
    '',
  );
  const deerAntlers = pick(
    `<path d="M 700 356 Q 690 332 676 326 M 700 356 Q 706 330 720 322 M 688 340 L 676 340 M 712 338 L 724 334" stroke="#d9c7a7" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
    '',
  );
  return `
  ${skyGradient(`forestSky${variant}`, [[0, '#14213d'], [0.6, '#1d3557'], [1, '#38618c']])}
  <rect width="800" height="560" fill="url(#forestSky${variant})"/>
  ${starField(99, 130, 800, 320)}
  ${sparkleStar(120, 70, 11)}${sparkleStar(330, 46, 8)}${sparkleStar(520, 96, 9)}
  ${moon}
  <path d="M 0 330 L 120 250 L 260 322 L 400 238 L 560 326 L 690 258 L 800 318 V 560 H 0 Z" fill="#1b4332"/>
  ${pineTree(70, 392, 210)}${pineTree(150, 372, 168)}${pineTree(742, 386, 196)}${pineTree(664, 360, 150)}
  ${pineTree(258, 352, 128, '#5d3d27', ['#24513d', '#2d6a4f', '#40916c'])}
  ${pineTree(548, 350, 122, '#5d3d27', ['#24513d', '#2d6a4f', '#40916c'])}
  <path d="M 0 420 Q 260 386 520 410 T 800 404 V 560 H 0 Z" fill="#24513d"/>
  <path d="M 0 470 Q 300 438 800 462 V 560 H 0 Z" fill="#2d6a4f"/>
  ${stringLights(150, 300, 404, 330, 52, 11)}
  ${stringLights(404, 330, 656, 296, 52, 11)}
  <g>
    <path d="M 196 492 L 292 372 L 388 492 Z" fill="#e07a5f"/>
    <path d="M 292 372 L 388 492 L 330 492 L 292 420 Z" fill="#c75146" opacity="0.55"/>
    <path d="M 262 492 L 292 424 L 322 492 Z" fill="${tentDoor}"/>
    <path d="M 196 492 L 292 372 L 388 492" fill="none" stroke="#9c4a34" stroke-width="5"/>
    <path d="M 292 372 V 492" stroke="#9c4a34" stroke-width="3" opacity="0.6"/>
    <circle cx="292" cy="366" r="6" fill="#ffd166"/>
  </g>
  <g>
    <path d="M 470 496 L 540 404 L 610 496 Z" fill="#118ab2"/>
    <path d="M 540 404 L 610 496 L 566 496 L 540 446 Z" fill="#0b6e8c" opacity="0.6"/>
    <path d="M 516 496 L 540 444 L 564 496 Z" fill="#14213d"/>
    <circle cx="540" cy="398" r="5" fill="#ffd166"/>
  </g>
  <ellipse cx="406" cy="492" rx="62" ry="16" fill="#3a3a44"/>
  <g stroke="#6b4632" stroke-width="11" stroke-linecap="round">
    <path d="M 368 492 L 444 478"/><path d="M 444 494 L 370 480"/>
  </g>
  <circle cx="406" cy="452" r="52" fill="#ffd166" opacity="0.2"/>
  ${flame}
  <g fill="#ffd166"><circle cx="386" cy="404" r="3.4"/><circle cx="428" cy="392" r="2.8"/><circle cx="410" cy="378" r="2.4"/><circle cx="440" cy="420" r="2.6"/></g>
  ${personFigure(322, 528, 82, '#ffd166', '#38618c', '#f2c29b', '#4a3226', 'stand')}
  ${personFigure(492, 530, 78, '#c77dff', '#2b2d42', '#8d5a3b', '#14141f', 'wave')}
  <g><rect x="238" y="486" width="38" height="46" rx="12" fill="${backpack}"/><rect x="248" y="472" width="18" height="18" rx="7" fill="${backpack}"/><rect x="246" y="502" width="22" height="18" rx="5" fill="#ffffff" opacity="0.35"/></g>
  <g><rect x="128" y="420" width="10" height="96" fill="#7f5539"/>${signArrow}<circle cx="133" cy="436" r="4" fill="#5d3d27"/></g>
  ${owl}
  <path d="M 128 262 Q 168 250 210 260" stroke="#5d3d27" stroke-width="8" fill="none" stroke-linecap="round"/>
  <g>
    <ellipse cx="676" cy="404" rx="44" ry="27" fill="#b08968"/>
    <path d="M 706 390 Q 728 368 724 348" stroke="#b08968" stroke-width="17" fill="none" stroke-linecap="round"/>
    <ellipse cx="712" cy="352" rx="17" ry="13" fill="#c9a27e" transform="rotate(-18 712 352)"/>
    <circle cx="718" cy="348" r="3.4" fill="#2b2d42"/><ellipse cx="726" cy="358" rx="6" ry="4.6" fill="#7f5539"/>
    ${deerAntlers}
    <g stroke="#9c7a56" stroke-width="9" stroke-linecap="round"><path d="M 648 424 L 644 474"/><path d="M 668 428 L 670 476"/><path d="M 696 428 L 700 476"/><path d="M 712 420 L 720 472"/></g>
    <circle cx="652" cy="396" r="6" fill="#e8dcc8"/><circle cx="678" cy="412" r="5" fill="#e8dcc8"/><circle cx="694" cy="394" r="4.4" fill="#e8dcc8"/>
    <path d="M 634 392 Q 622 404 630 420" stroke="#e8dcc8" stroke-width="9" fill="none" stroke-linecap="round"/>
  </g>
  ${mushrooms}
  ${grassTufts(23, 10, 500, 780, 42, '#40916c')}
  <g fill="#ffe9a8"><circle cx="120" cy="452" r="3"/><circle cx="596" cy="446" r="3"/><circle cx="356" cy="382" r="2.6"/><circle cx="720" cy="470" r="2.8"/><circle cx="210" cy="520" r="2.6"/></g>
  `;
}

const forestLevel = {
  id: 'forest-camp',
  name: 'Forest Camp',
  place: 'Postcard 2 · Pinewood Hollow',
  tagline: 'Two tents, a crackling fire and a deer who visits at dusk.',
  buildScene: buildForestScene,
  differences: [
    { id: 'moon-shape', x: 672, y: 84, r: 42, label: 'The crescent moon became full' },
    { id: 'owl', x: 168, y: 232, r: 38, label: 'The owl left its branch' },
    { id: 'tent-door', x: 292, y: 458, r: 40, label: 'The orange tent door lit up' },
    { id: 'campfire', x: 408, y: 438, r: 44, label: 'The campfire turned blue' },
    { id: 'backpack', x: 257, y: 500, r: 38, label: 'The backpack changed colour' },
    { id: 'signpost', x: 136, y: 436, r: 42, label: 'The signpost points the other way' },
    { id: 'deer-antlers', x: 700, y: 338, r: 40, label: 'The deer lost its antlers' },
    { id: 'mushrooms', x: 664, y: 512, r: 38, label: 'The mushrooms disappeared' },
  ],
};

// ---------------------------------------------------------------- market ---
function marketStall(x, y, w, awningA, awningB, goods) {
  const stripes = Array.from({ length: 6 }, (_, i) =>
    `<path d="M ${x + (w / 6) * i} ${y - 128} L ${x + (w / 6) * (i + 1)} ${y - 128} L ${x + (w / 6) * (i + 1) + 8} ${y - 92} L ${x + (w / 6) * i + 8} ${y - 92} Z" fill="${i % 2 ? awningB : awningA}"/>`).join('');
  return `<rect x="${x + 8}" y="${y - 92}" width="9" height="92" fill="#6b4632"/><rect x="${x + w - 17}" y="${y - 92}" width="9" height="92" fill="#6b4632"/>`
    + `<rect x="${x}" y="${y - 44}" width="${w}" height="44" rx="5" fill="#8a5a44"/><rect x="${x - 4}" y="${y - 52}" width="${w + 8}" height="12" rx="5" fill="#a9744f"/>`
    + goods + stripes
    + `<path d="M ${x - 6} ${y - 128} L ${x + w / 2} ${y - 156} L ${x + w + 14} ${y - 128} Z" fill="${awningA}"/>`;
}

function fruitPile(x, y, colors, rows = 3) {
  let out = '';
  for (let r = 0; r < rows; r += 1) {
    const n = 6 - r;
    for (let i = 0; i < n; i += 1) {
      out += `<circle cx="${x + i * 17 + r * 8.5}" cy="${y - r * 13}" r="8.6" fill="${colors[(i + r) % colors.length]}"/>`;
    }
  }
  return out;
}

function paperLantern(x, y, color, scale = 1) {
  return `<path d="M ${x} ${y - 26 * scale} V ${y - 14 * scale}" stroke="#2f2a33" stroke-width="2.4"/>`
    + `<ellipse cx="${x}" cy="${y}" rx="${17 * scale}" ry="${15 * scale}" fill="${color}"/>`
    + `<path d="M ${x - 17 * scale} ${y} Q ${x} ${y + 7 * scale} ${x + 17 * scale} ${y} M ${x - 12 * scale} ${y - 11 * scale} Q ${x} ${y - 4 * scale} ${x + 12 * scale} ${y - 11 * scale}" stroke="#00000022" stroke-width="2" fill="none"/>`
    + `<rect x="${x - 6 * scale}" y="${y - 17 * scale}" width="${12 * scale}" height="${5 * scale}" rx="2" fill="#7f5539"/>`
    + `<path d="M ${x} ${y + 15 * scale} v ${12 * scale}" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/>`;
}

function buildMarketScene(variant) {
  const pick = differencePicker(variant);
  const lanternColor = pick('#ef476f', '#06d6a0');
  const awningStripe = variant === 'A' ? ['#ef476f', '#fff7e6'] : ['#118ab2', '#fff7e6'];
  const stallCat = pick(catFigure(238, 528, 0.8, '#f4a259'), '');
  const hatColor = pick('#ffd166', '#c77dff');
  const balloons = pick(
    `<g stroke="#e8dcc8" stroke-width="1.8"><path d="M 668 430 L 640 348 M 668 430 L 668 336 M 668 430 L 698 350"/></g>`
    + `<ellipse cx="638" cy="322" rx="21" ry="26" fill="#ef476f"/><ellipse cx="670" cy="308" rx="22" ry="27" fill="#ffd166"/><ellipse cx="700" cy="324" rx="21" ry="26" fill="#06d6a0"/>`,
    `<g stroke="#e8dcc8" stroke-width="1.8"><path d="M 668 430 L 640 348 M 668 430 L 698 350"/></g>`
    + `<ellipse cx="638" cy="322" rx="21" ry="26" fill="#ef476f"/><ellipse cx="700" cy="324" rx="21" ry="26" fill="#06d6a0"/>`,
  );
  const steam = pick(
    `<g fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.75"><path d="M 452 372 q -8 -16 0 -30 q 8 -14 0 -28"/><path d="M 486 372 q -8 -16 0 -30 q 8 -14 0 -28"/></g>`,
    '',
  );
  const litWindow = pick('#ffd166', '#33415c');
  const fruitColors = variant === 'A' ? ['#f4842c', '#ffb703', '#fb8500'] : ['#c77dff', '#9d4edd', '#e0aaff'];
  const signShape = pick(
    `<g><rect x="356" y="196" width="88" height="40" rx="20" fill="#ffd166"/><circle cx="382" cy="216" r="11" fill="#c75146"/><path d="M 404 206 h 26 M 404 218 h 26 M 404 230 h 18" stroke="#7f5539" stroke-width="4.4" stroke-linecap="round"/></g>`,
    `<g><rect x="356" y="196" width="88" height="40" rx="6" fill="#06d6a0"/><path d="M 382 204 l 12 12 l -12 12 l -12 -12 Z" fill="#fff7e6"/><path d="M 404 206 h 26 M 404 218 h 26 M 404 230 h 18" stroke="#14532d" stroke-width="4.4" stroke-linecap="round"/></g>`,
  );
  return `
  ${skyGradient(`marketSky${variant}`, [[0, '#1d1b4b'], [0.62, '#3b2d6e'], [1, '#7b4b94']])}
  <rect width="800" height="560" fill="url(#marketSky${variant})"/>
  ${starField(55, 90, 800, 240)}
  ${moonCrescent(726, 66, 27)}
  <g fill="#241f45">
    <rect x="0" y="170" width="118" height="240"/><rect x="128" y="128" width="104" height="282"/>
    <rect x="560" y="142" width="112" height="268"/><rect x="682" y="190" width="118" height="220"/>
    <path d="M 118 170 L 59 118 L 0 170 Z"/><path d="M 672 142 L 616 96 L 560 142 Z"/>
  </g>
  ${[[28, 206], [66, 206], [28, 258], [152, 172], [192, 172], [152, 226], [596, 190], [636, 190], [596, 244], [712, 232], [750, 232]]
    .map(([x, y], i) => windowPane(x, y, 24, 32, i === 4 ? litWindow : '#ffd166', '#171233')).join('')}
  <path d="M 0 470 H 800 V 560 H 0 Z" fill="#3d3358"/>
  ${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${46 + i * 80}" cy="${500 + (i % 2) * 26}" rx="34" ry="9" fill="#4a3f6b"/>`).join('')}
  ${stringLights(20, 120, 400, 96, 66, 13)}
  ${stringLights(400, 96, 788, 126, 66, 13)}
  ${paperLantern(120, 196, lanternColor, 1.15)}
  ${paperLantern(268, 168, '#ffd166')}
  ${paperLantern(532, 164, '#f78c6b')}
  ${paperLantern(664, 198, '#c77dff', 1.1)}
  ${signShape}
  ${marketStall(36, 492, 196, awningStripe[0], awningStripe[1],
    fruitPile(58, 446, fruitColors) + fruitPile(150, 446, ['#ef476f', '#ff8fa3', '#c9184a']))}
  ${marketStall(304, 500, 210, '#06d6a0', '#fff7e6',
    `<g><ellipse cx="452" cy="392" rx="34" ry="13" fill="#5b5f97"/><rect x="420" y="392" width="64" height="34" rx="7" fill="#8d99ae"/><circle cx="438" cy="382" r="10" fill="#f4f1de"/><circle cx="462" cy="380" r="11" fill="#f4f1de"/><circle cx="450" cy="372" r="9" fill="#ffffff"/></g>`
    + fruitPile(326, 452, ['#ffd166', '#ffb703', '#f4842c'], 2))}
  ${steam}
  ${marketStall(580, 492, 188, '#ffd166', '#ef476f',
    `<g>${[0, 1, 2, 3].map((i) => `<rect x="${606 + i * 38}" y="410" width="28" height="34" rx="6" fill="${['#c77dff', '#06d6a0', '#ef476f', '#118ab2'][i]}"/><rect x="${612 + i * 38}" y="400" width="16" height="12" rx="3" fill="#f4f1de"/>`).join('')}</g>`)}
  ${personFigure(262, 536, 92, '#06d6a0', '#33415c', '#f2c29b', '#4a3226', 'carry')}
  <g><ellipse cx="262" cy="446" rx="24" ry="8" fill="${hatColor}"/><path d="M 244 446 a 18 15 0 0 1 36 0 Z" fill="${hatColor}"/></g>
  ${personFigure(548, 540, 88, '#ef476f', '#5b5f97', '#8d5a3b', '#14141f', 'stand')}
  ${personFigure(668, 538, 96, '#118ab2', '#2b2d42', '#f2c29b', '#6b4632', 'carry')}
  ${balloons}
  ${stallCat}
  <g fill="#ffd166" opacity="0.9"><circle cx="96" cy="330" r="3"/><circle cx="724" cy="318" r="3"/><circle cx="410" cy="140" r="2.6"/></g>
  `;
}

const marketLevel = {
  id: 'night-market',
  name: 'Night Market',
  place: 'Postcard 3 · Lantern Lane',
  tagline: 'Paper lanterns, dumpling steam and stalls that glow after dark.',
  buildScene: buildMarketScene,
  differences: [
    { id: 'lantern-color', x: 120, y: 196, r: 40, label: 'A paper lantern changed colour' },
    { id: 'awning-stripes', x: 134, y: 372, r: 52, label: 'The fruit stall awning changed colour' },
    { id: 'fruit-color', x: 96, y: 432, r: 42, label: 'The oranges turned purple' },
    { id: 'market-sign', x: 400, y: 216, r: 48, label: 'The market sign changed shape' },
    { id: 'dumpling-steam', x: 469, y: 340, r: 42, label: 'The dumpling steam stopped' },
    { id: 'hat-color', x: 262, y: 440, r: 36, label: 'A shopper hat changed colour' },
    { id: 'balloon-count', x: 670, y: 310, r: 42, label: 'One balloon floated away' },
    { id: 'market-window', x: 204, y: 188, r: 36, label: 'An upstairs window went dark' },
    { id: 'stall-cat', x: 238, y: 506, r: 36, label: 'The stall cat slipped away' },
  ],
};

// ----------------------------------------------------------------- space ---
function buildSpaceScene(variant) {
  const pick = differencePicker(variant);
  const planetRing = pick(
    `<ellipse cx="648" cy="128" rx="104" ry="26" fill="none" stroke="#f4a9c0" stroke-width="11" opacity="0.85" transform="rotate(-14 648 128)"/>`,
    '',
  );
  const dish = pick(
    `<g><path d="M 150 210 a 44 44 0 0 1 62 -34 l -14 22 a 30 30 0 0 0 -34 26 Z" fill="#e8edf5"/><path d="M 188 196 L 226 164" stroke="#8d99ae" stroke-width="5" stroke-linecap="round"/><circle cx="230" cy="161" r="7" fill="#ffd166"/></g>`,
    `<g><path d="M 150 176 a 44 44 0 0 0 62 34 l -14 -22 a 30 30 0 0 1 -34 -26 Z" fill="#e8edf5"/><path d="M 188 190 L 226 222" stroke="#8d99ae" stroke-width="5" stroke-linecap="round"/><circle cx="230" cy="225" r="7" fill="#ffd166"/></g>`,
  );
  const patch = pick('#ef476f', '#06d6a0');
  const litWindow = pick('#ffd166', '#33415c');
  const rocketFlame = pick(
    `<path d="M 690 470 Q 672 516 690 544 Q 708 516 690 470 Z" fill="#f4842c"/><path d="M 690 484 Q 680 514 690 532 Q 700 514 690 484 Z" fill="#ffd166"/>`,
    '',
  );
  const extraSparkle = pick('', sparkleStar(96, 420, 15));
  const antennaLight = pick('#ef476f', '#06d6a0');
  const moduleStripe = pick('#f4842c', '#c77dff');
  const solarPanel = (x, y, flip = 1) => `<g transform="translate(${x} ${y}) scale(${flip} 1)"><rect x="0" y="-34" width="118" height="68" rx="6" fill="#1d4e89" stroke="#8ecae6" stroke-width="3"/>`
    + Array.from({ length: 4 }, (_, i) => `<path d="M ${24 + i * 24} -34 V 34" stroke="#8ecae6" stroke-width="2.4"/>`).join('')
    + `<path d="M 0 0 H 118" stroke="#8ecae6" stroke-width="2.4"/></g>`;
  return `
  ${skyGradient(`spaceSky${variant}`, [[0, '#050816'], [0.65, '#101736'], [1, '#1d2a5e']])}
  <rect width="800" height="560" fill="url(#spaceSky${variant})"/>
  ${starField(1234, 210, 800, 560)}
  ${sparkleStar(180, 70, 10)}${sparkleStar(452, 52, 8)}${sparkleStar(742, 300, 9)}
  ${extraSparkle}
  <circle cx="648" cy="128" r="58" fill="#e07a9b"/>
  <path d="M 596 102 Q 648 84 700 104 Q 648 122 596 102 Z" fill="#f4a9c0"/>
  <path d="M 592 148 Q 648 130 704 150 Q 648 170 592 148 Z" fill="#c95d84"/>
  <circle cx="624" cy="126" r="10" fill="#f4a9c0"/><circle cx="676" cy="142" r="7" fill="#f4a9c0"/>
  ${planetRing}
  <path d="M -60 620 Q 400 420 860 620 L 860 620 L -60 620 Z" fill="#1d6fb8"/>
  <path d="M -60 620 Q 400 448 860 620" fill="none" stroke="#8ecae6" stroke-width="7" opacity="0.8"/>
  <g fill="#57a773" opacity="0.9"><ellipse cx="170" cy="548" rx="110" ry="30"/><ellipse cx="520" cy="562" rx="140" ry="34"/><ellipse cx="724" cy="540" rx="76" ry="24"/></g>
  <g fill="#ffffff" opacity="0.75"><ellipse cx="300" cy="530" rx="90" ry="15"/><ellipse cx="640" cy="522" rx="74" ry="12"/><ellipse cx="96" cy="516" rx="58" ry="11"/></g>
  ${solarPanel(36, 300)}
  ${solarPanel(646, 300, -1)}
  <rect x="146" y="292" width="508" height="17" rx="8" fill="#8d99ae"/>
  <g>
    <rect x="300" y="238" width="200" height="128" rx="34" fill="#e8edf5"/>
    <rect x="300" y="238" width="200" height="34" rx="17" fill="${moduleStripe}"/>
    ${[336, 386, 436].map((x, i) => `<circle cx="${x}" cy="312" r="17" fill="${i === 1 ? litWindow : '#ffd166'}" stroke="#8d99ae" stroke-width="5"/>`).join('')}
    <rect x="376" y="336" width="48" height="30" rx="8" fill="#8d99ae"/>
    <rect x="392" y="182" width="16" height="58" fill="#8d99ae"/>
    <circle cx="400" cy="172" r="11" fill="${antennaLight}"/>
    <circle cx="400" cy="172" r="22" fill="${antennaLight}" opacity="0.25"/>
    <rect x="238" y="264" width="66" height="76" rx="24" fill="#cfd8e6"/>
    <circle cx="271" cy="302" r="14" fill="#ffd166" stroke="#8d99ae" stroke-width="5"/>
    <rect x="496" y="264" width="66" height="76" rx="24" fill="#cfd8e6"/>
    <circle cx="529" cy="302" r="14" fill="#8ecae6" stroke="#8d99ae" stroke-width="5"/>
  </g>
  ${dish}
  <g>
    <path d="M 668 386 Q 690 330 712 386 L 706 470 L 674 470 Z" fill="#f4f1de"/>
    <path d="M 668 386 Q 690 330 712 386 L 708 410 L 672 410 Z" fill="#c75146"/>
    <circle cx="690" cy="428" r="13" fill="#8ecae6" stroke="#8d99ae" stroke-width="4"/>
    <path d="M 674 448 L 648 492 L 676 492 Z" fill="#c75146"/>
    <path d="M 706 448 L 732 492 L 704 492 Z" fill="#c75146"/>
  </g>
  ${rocketFlame}
  <g>
    <path d="M 128 452 q 26 -20 52 0 q -26 14 -52 0 Z" fill="#e8edf5"/>
    <rect x="146" y="428" width="16" height="20" rx="5" fill="#8d99ae"/>
    <path d="M 128 452 l -34 -14 M 180 452 l 34 -14" stroke="#8d99ae" stroke-width="5" stroke-linecap="round"/>
    <rect x="66" y="424" width="34" height="22" rx="4" fill="#1d4e89" stroke="#8ecae6" stroke-width="2.6"/>
    <rect x="208" y="424" width="34" height="22" rx="4" fill="#1d4e89" stroke="#8ecae6" stroke-width="2.6"/>
  </g>
  <g>
    <path d="M 548 452 q 30 8 44 -18" stroke="#e8edf5" stroke-width="5" fill="none" stroke-dasharray="2 9" stroke-linecap="round"/>
    <rect x="516" y="420" width="44" height="58" rx="17" fill="#f4f1de"/>
    <circle cx="538" cy="404" r="24" fill="#f4f1de"/>
    <ellipse cx="542" cy="406" rx="16" ry="14" fill="#33415c"/>
    <ellipse cx="536" cy="400" rx="6" ry="4.6" fill="#8ecae6"/>
    <rect x="528" y="436" width="20" height="15" rx="4" fill="${patch}"/>
    <path d="M 520 436 q -26 4 -34 26" stroke="#f4f1de" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M 556 436 q 24 -8 30 -30" stroke="#f4f1de" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M 528 476 q -6 26 -22 38 M 550 476 q 10 24 28 32" stroke="#f4f1de" stroke-width="14" fill="none" stroke-linecap="round"/>
    <rect x="492" y="414" width="26" height="44" rx="8" fill="#8d99ae"/>
  </g>
  `;
}

const spaceLevel = {
  id: 'space-station',
  name: 'Space Station',
  place: 'Postcard 4 · Orbit Nine',
  tagline: 'A ringed planet, a waving astronaut and a rocket ready to go.',
  buildScene: buildSpaceScene,
  differences: [
    { id: 'planet-ring', x: 648, y: 128, r: 58, label: 'The planet lost its ring' },
    { id: 'dish-direction', x: 190, y: 192, r: 48, label: 'The dish turned the other way' },
    { id: 'module-stripe', x: 400, y: 255, r: 46, label: 'The station stripe changed colour' },
    { id: 'antenna-light', x: 400, y: 172, r: 34, label: 'The antenna light changed colour' },
    { id: 'station-window', x: 386, y: 312, r: 34, label: 'A station window went dark' },
    { id: 'astronaut-patch', x: 538, y: 443, r: 36, label: 'The astronaut patch changed colour' },
    { id: 'rocket-flame', x: 690, y: 508, r: 42, label: 'The rocket flame went out' },
    { id: 'extra-sparkle', x: 96, y: 420, r: 36, label: 'A new star sparkled into view' },
  ],
};

// ---------------------------------------------------------------- garden ---
function roseBush(x, y, scale, bloom) {
  const s = scale;
  let flowers = '';
  const spots = [[-34, -26], [0, -44], [34, -28], [-18, -8], [20, -10], [2, -24]];
  for (const [dx, dy] of spots) {
    flowers += `<circle cx="${x + dx * s}" cy="${y + dy * s}" r="${9 * s}" fill="${bloom}"/><circle cx="${x + dx * s}" cy="${y + dy * s}" r="${4 * s}" fill="#ffffff" opacity="0.45"/>`;
  }
  return `<circle cx="${x}" cy="${y - 24 * s}" r="${40 * s}" fill="#2d6a4f"/><circle cx="${x - 36 * s}" cy="${y - 8 * s}" r="${28 * s}" fill="#40916c"/><circle cx="${x + 36 * s}" cy="${y - 8 * s}" r="${28 * s}" fill="#35795a"/>${flowers}`;
}

function butterfly(x, y, wing, scale = 1) {
  const s = scale;
  return `<g><ellipse cx="${x - 13 * s}" cy="${y - 7 * s}" rx="${14 * s}" ry="${9 * s}" fill="${wing}" transform="rotate(-28 ${x - 13 * s} ${y - 7 * s})"/>`
    + `<ellipse cx="${x + 13 * s}" cy="${y - 7 * s}" rx="${14 * s}" ry="${9 * s}" fill="${wing}" transform="rotate(28 ${x + 13 * s} ${y - 7 * s})"/>`
    + `<ellipse cx="${x - 10 * s}" cy="${y + 8 * s}" rx="${10 * s}" ry="${7 * s}" fill="${wing}" opacity="0.75"/>`
    + `<ellipse cx="${x + 10 * s}" cy="${y + 8 * s}" rx="${10 * s}" ry="${7 * s}" fill="${wing}" opacity="0.75"/>`
    + `<rect x="${x - 3 * s}" y="${y - 12 * s}" width="${6 * s}" height="${26 * s}" rx="3" fill="#33415c"/></g>`;
}

function buildGardenScene(variant) {
  const pick = differencePicker(variant);
  const butterflyWing = pick('#c77dff', '#f4842c');
  const fountainArcs = pick(
    `<g fill="none" stroke="#8ecae6" stroke-width="5" stroke-linecap="round" opacity="0.9"><path d="M 400 300 Q 356 356 330 404"/><path d="M 400 300 Q 444 356 470 404"/><path d="M 400 296 Q 400 352 400 402"/></g>`,
    `<g fill="none" stroke="#8ecae6" stroke-width="5" stroke-linecap="round" opacity="0.9"><path d="M 400 300 Q 356 356 330 404"/><path d="M 400 296 Q 400 352 400 402"/></g>`,
  );
  const roseColor = pick('#ef476f', '#ffd166');
  const peacock = pick(
    `<g><path d="M 648 470 Q 600 380 646 322 Q 692 380 648 470 Z" fill="#118ab2"/>`
    + [[622, 368], [648, 348], [674, 368], [634, 402], [662, 402]].map(([x, y]) =>
      `<ellipse cx="${x}" cy="${y}" rx="10" ry="14" fill="#06d6a0"/><ellipse cx="${x}" cy="${y}" rx="5" ry="8" fill="#1d3557"/>`).join('')
    + `<ellipse cx="648" cy="472" rx="17" ry="22" fill="#1d6fb8"/><circle cx="648" cy="442" r="10" fill="#118ab2"/><path d="M 656 444 l 14 4 l -14 5 Z" fill="#f4a259"/><path d="M 648 432 v -14 M 640 434 l -6 -12 M 656 434 l 6 -12" stroke="#118ab2" stroke-width="3" stroke-linecap="round"/></g>`,
    `<g><ellipse cx="648" cy="472" rx="17" ry="22" fill="#1d6fb8"/><circle cx="648" cy="442" r="10" fill="#118ab2"/><path d="M 656 444 l 14 4 l -14 5 Z" fill="#f4a259"/><path d="M 648 432 v -14 M 640 434 l -6 -12 M 656 434 l 6 -12" stroke="#118ab2" stroke-width="3" stroke-linecap="round"/></g>`,
  );
  const wateringCan = pick(
    `<g><rect x="150" y="486" width="46" height="36" rx="8" fill="#06d6a0"/><path d="M 196 494 L 228 476 L 234 488 L 198 508 Z" fill="#06d6a0"/><path d="M 158 486 q 14 -22 32 0" fill="none" stroke="#048a6d" stroke-width="6"/></g>`,
    '',
  );
  const benchCushion = pick('#ef476f', '#118ab2');
  const gazeboFlag = pick(
    `<path d="M 128 148 L 164 158 L 128 170 Z" fill="#ef476f"/>`,
    `<path d="M 128 148 L 164 158 L 128 170 Z" fill="#ffd166"/>`,
  );
  const gardenCat = pick('', catFigure(300, 534, 0.85, '#f4a259'));
  return `
  ${skyGradient(`gardenSky${variant}`, [[0, '#a8dadc'], [0.7, '#f1faee'], [1, '#fef9e7']])}
  <rect width="800" height="560" fill="url(#gardenSky${variant})"/>
  ${sunDisc(104, 84, 34)}
  ${cloudPuff(330, 70, 0.9)}${cloudPuff(620, 56, 0.75)}
  ${birdFlock([[470, 110], [512, 92]], '#457b9d')}
  <path d="M 0 330 Q 220 292 460 322 T 800 316 V 560 H 0 Z" fill="#74c69d"/>
  <path d="M 0 402 Q 300 366 800 396 V 560 H 0 Z" fill="#52b788"/>
  <path d="M 352 560 L 392 428 L 408 428 L 452 560 Z" fill="#e8dcc8"/>
  ${[452, 482, 514].map((y, i) => `<ellipse cx="402" cy="${y}" rx="${26 + i * 8}" ry="8" fill="#d9c7a7"/>`).join('')}
  <g>
    <rect x="62" y="252" width="12" height="150" fill="#f4f1de"/><rect x="176" y="252" width="12" height="150" fill="#f4f1de"/>
    <path d="M 40 262 L 125 196 L 210 262 Z" fill="#c75146"/>
    <rect x="122" y="146" width="6" height="56" fill="#7f5539"/>
    ${gazeboFlag}
    <path d="M 62 330 H 188 M 62 366 H 188" stroke="#f4f1de" stroke-width="8"/>
    ${[84, 112, 140, 168].map((x) => `<rect x="${x}" y="322" width="7" height="80" fill="#f4f1de"/>`).join('')}
    ${personFigure(125, 402, 74, '#c77dff', '#33415c', '#f2c29b', '#4a3226', 'stand')}
  </g>
  ${roundTree(716, 402, 168, '#57a773', '#3e7d55')}
  ${roundTree(262, 384, 118, '#74c69d', '#52b788')}
  <g>
    <path d="M 322 470 Q 400 438 478 470 L 462 512 Q 400 532 338 512 Z" fill="#b8c4ce"/>
    <ellipse cx="400" cy="468" rx="80" ry="17" fill="#8ecae6"/>
    <rect x="388" y="356" width="24" height="104" rx="9" fill="#9fb3c8"/>
    <ellipse cx="400" cy="356" rx="46" ry="13" fill="#b8c4ce"/>
    <ellipse cx="400" cy="352" rx="38" ry="10" fill="#8ecae6"/>
    <circle cx="400" cy="300" r="15" fill="#9fb3c8"/>
    ${fountainArcs}
    <g fill="#ffffff"><circle cx="338" cy="414" r="4"/><circle cx="466" cy="414" r="4"/><circle cx="400" cy="420" r="4.4"/></g>
  </g>
  ${roseBush(96, 500, 1.05, roseColor)}
  ${roseBush(566, 492, 0.95, '#ff8fa3')}
  ${roseBush(726, 516, 1.1, '#c77dff')}
  ${roseBush(238, 452, 0.72, '#ffd166')}
  <g>
    <rect x="452" y="486" width="104" height="13" rx="6" fill="#7f5539"/>
    <rect x="452" y="452" width="104" height="11" rx="5" fill="#7f5539"/>
    <rect x="458" y="463" width="9" height="26" fill="#6b4632"/><rect x="542" y="463" width="9" height="26" fill="#6b4632"/>
    <rect x="462" y="499" width="10" height="30" fill="#374151"/><rect x="536" y="499" width="10" height="30" fill="#374151"/>
    <rect x="476" y="468" width="56" height="18" rx="8" fill="${benchCushion}"/>
  </g>
  ${peacock}
  ${wateringCan}
  ${butterfly(520, 196, butterflyWing, 1.15)}
  ${butterfly(330, 150, '#06d6a0', 0.9)}
  ${gardenCat}
  ${flowerPatch(31, 16, 516, 760, 34)}
  ${grassTufts(17, 8, 470, 784, 36, '#40916c')}
  ${fenceRun(596, 420, 196, '#f4f1de', 38)}
  `;
}

const gardenLevel = {
  id: 'rose-garden',
  name: 'Rose Garden',
  place: 'Postcard 5 · The Fountain Walk',
  tagline: 'Roses, a splashing fountain and a peacock showing off.',
  buildScene: buildGardenScene,
  differences: [
    { id: 'gazebo-flag', x: 144, y: 158, r: 36, label: 'The gazebo flag changed colour' },
    { id: 'butterfly-wings', x: 520, y: 196, r: 38, label: 'A butterfly changed its wings' },
    { id: 'fountain-arc', x: 448, y: 360, r: 44, label: 'One fountain arc dried up' },
    { id: 'rose-color', x: 96, y: 470, r: 50, label: 'The red roses turned yellow' },
    { id: 'peacock-tail', x: 648, y: 392, r: 52, label: 'The peacock folded its tail' },
    { id: 'watering-can', x: 190, y: 500, r: 40, label: 'The watering can is gone' },
    { id: 'bench-cushion', x: 504, y: 477, r: 38, label: 'The bench cushion changed colour' },
    { id: 'garden-cat', x: 300, y: 508, r: 36, label: 'A cat appeared on the path' },
  ],
};

// ---------------------------------------------------------------- winter ---
function snowHouse(x, y, w, h, wall, roof, lit) {
  return cottageHouse(x, y, w, h, wall, roof, { lit, attic: true, smoke: false })
    + `<path d="M ${x - w * 0.09} ${y - h + 4} L ${x + w / 2} ${y - h - h * 0.52 - 4} L ${x + w * 1.09} ${y - h + 4} L ${x + w * 0.94} ${y - h + 12} L ${x + w / 2} ${y - h - h * 0.52 + 10} L ${x + w * 0.06} ${y - h + 12} Z" fill="#ffffff"/>`;
}

function buildWinterScene(variant) {
  const pick = differencePicker(variant);
  const scarf = pick('#ef476f', '#06d6a0');
  const ornament = pick('#ffd166', '#c77dff');
  const skaterHat = pick('#ef476f', '#118ab2');
  const sled = pick(
    `<g><path d="M 120 520 h 86 q 22 0 24 -18" fill="none" stroke="#c75146" stroke-width="7" stroke-linecap="round"/><rect x="128" y="498" width="70" height="10" rx="5" fill="#b08968"/><path d="M 140 508 v 12 M 186 508 v 12" stroke="#7f5539" stroke-width="6"/></g>`,
    '',
  );
  const litWindow = pick('#ffd166', '#8ecae6');
  const smoke = pick(
    `<g fill="#ffffff" opacity="0.85"><circle cx="590" cy="238" r="9"/><circle cx="602" cy="220" r="13"/><circle cx="618" cy="200" r="17" opacity="0.65"/></g>`,
    '',
  );
  const treeStar = pick(sparkleStar(400, 168, 17, '#ffd166'), '');
  const dog = pick(
    `<g fill="#b08968"><ellipse cx="676" cy="512" rx="26" ry="15"/><circle cx="704" cy="500" r="13"/><path d="M 696 490 q -4 -14 8 -16 q 6 10 -2 18 Z" fill="#8a6242"/><path d="M 652 504 q -18 -10 -14 -26" stroke="#b08968" stroke-width="8" fill="none" stroke-linecap="round"/><rect x="660" y="520" width="8" height="16" rx="4"/><rect x="690" y="520" width="8" height="16" rx="4"/><circle cx="708" cy="498" r="3" fill="#2b2d42"/></g>`,
    '',
  );
  const icicles = pick(
    `<g fill="#cdeffd">${[0, 1, 2, 3, 4].map((i) => `<path d="M ${84 + i * 26} 318 l 7 26 l 7 -26 Z"/>`).join('')}</g>`,
    '',
  );
  const snowRand = (() => { let s = 777; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; })();
  let snowfall = '';
  for (let i = 0; i < 90; i += 1) {
    snowfall += `<circle cx="${(snowRand() * 800).toFixed(0)}" cy="${(snowRand() * 430).toFixed(0)}" r="${(1.6 + snowRand() * 2.4).toFixed(1)}" fill="#ffffff" opacity="${(0.5 + snowRand() * 0.5).toFixed(2)}"/>`;
  }
  return `
  ${skyGradient(`winterSky${variant}`, [[0, '#2b3a67'], [0.6, '#5b7fb8'], [1, '#a8c6e8']])}
  <rect width="800" height="560" fill="url(#winterSky${variant})"/>
  ${starField(88, 70, 800, 220)}
  ${moonCrescent(96, 78, 30)}
  <path d="M 0 340 L 150 268 L 300 336 L 470 258 L 640 334 L 800 282 V 560 H 0 Z" fill="#dbeafe"/>
  <path d="M 0 420 Q 280 386 800 414 V 560 H 0 Z" fill="#eff6ff"/>
  ${snowHouse(52, 420, 118, 92, '#f4f1de', '#c75146', true)}
  ${icicles}
  ${snowHouse(538, 424, 126, 98, '#ffe5d4', '#1d7874', true)}
  ${smoke}
  <g>${windowPane(578, 356, 24, 30, litWindow)}</g>
  ${pineTree(250, 430, 168, '#5d3d27', ['#1b4332', '#24513d', '#2d6a4f'])}
  ${pineTree(726, 438, 182, '#5d3d27', ['#1b4332', '#24513d', '#2d6a4f'])}
  <g>
    ${pineTree(400, 452, 268, '#5d3d27', ['#24513d', '#2d6a4f', '#40916c'])}
    ${[[368, 392], [432, 386], [400, 348], [356, 428], [446, 424], [384, 300], [420, 292], [400, 240]]
      .map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="9" fill="${i === 2 ? ornament : ['#ef476f', '#ffd166', '#06d6a0', '#c77dff'][i % 4]}"/>`).join('')}
    <path d="M 344 420 Q 400 448 456 416 M 358 356 Q 400 380 442 352 M 374 292 Q 400 310 426 290" fill="none" stroke="#ffd166" stroke-width="3.4" stroke-dasharray="1 10" stroke-linecap="round"/>
    ${treeStar}
  </g>
  <ellipse cx="400" cy="516" rx="252" ry="38" fill="#bfe3f8"/>
  <ellipse cx="400" cy="512" rx="252" ry="36" fill="#d8f0fd"/>
  <g fill="none" stroke="#ffffff" stroke-width="3.4" opacity="0.85">
    <path d="M 220 522 q 60 -14 128 -6"/><path d="M 452 532 q 70 -12 132 -2"/><path d="M 300 500 q 44 -10 92 -4"/>
  </g>
  <g>
    <circle cx="168" cy="470" r="34" fill="#ffffff"/><circle cx="168" cy="420" r="25" fill="#ffffff"/><circle cx="168" cy="382" r="18" fill="#ffffff"/>
    <circle cx="162" cy="378" r="3" fill="#2b2d42"/><circle cx="175" cy="378" r="3" fill="#2b2d42"/>
    <path d="M 168 384 L 196 390 L 168 394 Z" fill="#f4842c"/>
    <rect x="146" y="396" width="44" height="13" rx="6" fill="${scarf}"/>
    <rect x="178" y="404" width="13" height="34" rx="6" fill="${scarf}"/>
    <path d="M 140 424 L 104 398 M 140 424 L 116 392 M 196 424 L 232 400" stroke="#7f5539" stroke-width="6" stroke-linecap="round"/>
    <circle cx="168" cy="428" r="4" fill="#2b2d42"/><circle cx="168" cy="446" r="4" fill="#2b2d42"/>
    <rect x="148" y="352" width="40" height="9" rx="4" fill="#33415c"/><rect x="156" y="326" width="24" height="28" rx="4" fill="#33415c"/>
  </g>
  ${personFigure(316, 528, 86, '#c77dff', '#33415c', '#f2c29b', '#4a3226', 'wave')}
  <g><ellipse cx="316" cy="444" rx="21" ry="9" fill="${skaterHat}"/><path d="M 300 444 a 16 14 0 0 1 32 0 Z" fill="${skaterHat}"/><circle cx="316" cy="428" r="6" fill="#ffffff"/></g>
  ${personFigure(492, 532, 82, '#06d6a0', '#5b3a6e', '#8d5a3b', '#14141f', 'stand')}
  <path d="M 296 532 h 40 M 472 536 h 40" stroke="#8d99ae" stroke-width="4" stroke-linecap="round"/>
  ${sled}
  ${dog}
  ${lampPost(96, 500, 112, true)}
  ${lampPost(706, 498, 112, true)}
  ${snowfall}
  `;
}

const winterLevel = {
  id: 'winter-village',
  name: 'Winter Village',
  place: 'Postcard 6 · Snowfall Square',
  tagline: 'A snowman, skaters and the tallest tree in the village.',
  buildScene: buildWinterScene,
  differences: [
    { id: 'tree-star', x: 400, y: 168, r: 38, label: 'The tree-top star vanished' },
    { id: 'ornament-color', x: 400, y: 348, r: 34, label: 'One ornament changed colour' },
    { id: 'snowman-scarf', x: 168, y: 408, r: 42, label: 'The snowman scarf changed colour' },
    { id: 'icicles', x: 136, y: 330, r: 44, label: 'The icicles melted away' },
    { id: 'winter-smoke', x: 602, y: 218, r: 40, label: 'The chimney smoke vanished' },
    { id: 'winter-window', x: 590, y: 371, r: 34, label: 'A cottage window went dark' },
    { id: 'skater-hat', x: 316, y: 438, r: 36, label: 'A skater hat changed colour' },
    { id: 'sled', x: 168, y: 512, r: 44, label: 'The sled slid away' },
    { id: 'winter-dog', x: 684, y: 508, r: 42, label: 'The village dog ran off' },
  ],
};

// ---------------------------------------------------------------- desert ---
function palmTree(x, y, height, lean = 1, coconuts = 3) {
  const topX = x + lean * height * 0.22;
  const topY = y - height;
  let fronds = '';
  for (let i = 0; i < 7; i += 1) {
    const angle = -160 + i * 26;
    const rad = (angle * Math.PI) / 180;
    const len = height * 0.42;
    const ex = topX + Math.cos(rad) * len;
    const ey = topY + Math.sin(rad) * len * 0.55 + len * 0.34;
    fronds += `<path d="M ${topX} ${topY} Q ${topX + Math.cos(rad) * len * 0.6} ${topY + Math.sin(rad) * len * 0.42 - 12} ${ex.toFixed(0)} ${ey.toFixed(0)}" fill="none" stroke="#2d8a5f" stroke-width="8" stroke-linecap="round"/>`;
  }
  let nuts = '';
  for (let i = 0; i < coconuts; i += 1) {
    nuts += `<circle cx="${topX - 12 + i * 13}" cy="${topY + 12 + (i % 2) * 7}" r="8" fill="#7f5539"/>`;
  }
  return `<path d="M ${x} ${y} Q ${x + lean * height * 0.1} ${y - height * 0.55} ${topX} ${topY}" fill="none" stroke="#9c6644" stroke-width="15" stroke-linecap="round"/>`
    + `<path d="M ${x} ${y} Q ${x + lean * height * 0.1} ${y - height * 0.55} ${topX} ${topY}" fill="none" stroke="#7f5539" stroke-width="15" stroke-dasharray="3 17" stroke-linecap="round"/>`
    + fronds + nuts;
}

function buildDesertScene(variant) {
  const pick = differencePicker(variant);
  const blanket = pick('#c75146', '#118ab2');
  const coconutCount = variant === 'A' ? 3 : 1;
  const tentFlag = pick(
    `<path d="M 596 300 L 634 310 L 596 322 Z" fill="#ef476f"/>`,
    '',
  );
  const cactusFlower = pick(
    `<g><circle cx="96" cy="356" r="11" fill="#ef476f"/><circle cx="96" cy="356" r="5" fill="#ffd166"/></g>`,
    '',
  );
  const potColor = pick('#c75146', '#06d6a0');
  const sunRays = pick(
    `<g stroke="#ffd166" stroke-width="7" stroke-linecap="round" opacity="0.85">${Array.from({ length: 8 }, (_, i) => {
      const a = (i * Math.PI) / 4 + 0.4;
      return `<path d="M ${668 + Math.cos(a) * 58} ${104 + Math.sin(a) * 58} L ${668 + Math.cos(a) * 78} ${104 + Math.sin(a) * 78}"/>`;
    }).join('')}</g>`,
    '',
  );
  const oasisBird = pick(birdFlock([[300, 92], [344, 76]], '#7f5539', 1.1), birdFlock([[300, 92]], '#7f5539', 1.1));
  return `
  ${skyGradient(`desertSky${variant}`, [[0, '#8ecae6'], [0.55, '#f9dcc4'], [1, '#f7c59f']])}
  ${radialGlow(`desertGlow${variant}`, '#ffd166', 0.6)}
  <rect width="800" height="560" fill="url(#desertSky${variant})"/>
  ${sunRays}
  ${sunDisc(668, 104, 42, '#ffd166', `desertGlow${variant}`)}
  ${cloudPuff(170, 84, 0.95)}${cloudPuff(440, 58, 0.7, '#fff1e0')}
  ${oasisBird}
  <path d="M 0 356 Q 220 292 470 344 T 800 330 V 560 H 0 Z" fill="#edc98f"/>
  <path d="M 0 428 Q 300 376 800 420 V 560 H 0 Z" fill="#e3b778"/>
  <path d="M 60 452 Q 260 420 470 448" fill="none" stroke="#cfa15f" stroke-width="6" stroke-linecap="round"/>
  <path d="M 520 478 Q 660 452 790 474" fill="none" stroke="#cfa15f" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="318" cy="500" rx="196" ry="42" fill="#57b8c9"/>
  <ellipse cx="318" cy="494" rx="196" ry="38" fill="#7fd1de"/>
  ${waveLines(63, 160, 478, 320, 3, '#ffffff', 0.5)}
  ${palmTree(150, 486, 216, 1, coconutCount)}
  ${palmTree(512, 492, 188, -1, 3)}
  ${palmTree(716, 470, 150, -1, 2)}
  <g>
    <path d="M 500 470 L 596 330 L 692 470 Z" fill="#f4f1de"/>
    <path d="M 596 330 L 692 470 L 632 470 L 596 392 Z" fill="#e8dcc8"/>
    <path d="M 566 470 L 596 404 L 626 470 Z" fill="#7f5539"/>
    <path d="M 500 470 L 596 330 L 692 470" fill="none" stroke="#c9a27e" stroke-width="6"/>
    <rect x="593" y="292" width="6" height="42" fill="#7f5539"/>
    ${tentFlag}
    <path d="M 524 428 Q 596 452 668 428" fill="none" stroke="#c75146" stroke-width="6" stroke-dasharray="2 13" stroke-linecap="round"/>
  </g>
  <g>
    <ellipse cx="252" cy="404" rx="58" ry="31" fill="#d9a05b"/>
    <path d="M 222 382 q 14 -26 34 -6 q 18 -22 32 2 q -30 12 -66 4 Z" fill="#c98f47"/>
    <path d="M 300 390 Q 332 366 330 330" stroke="#d9a05b" stroke-width="21" fill="none" stroke-linecap="round"/>
    <ellipse cx="338" cy="326" rx="21" ry="14" fill="#e3ac67" transform="rotate(-14 338 326)"/>
    <circle cx="344" cy="320" r="3.6" fill="#2b2d42"/>
    <path d="M 322 312 q -4 -14 8 -18 q 8 10 2 20 Z" fill="#c98f47"/>
    <rect x="218" y="376" width="72" height="34" rx="9" fill="${blanket}"/>
    <path d="M 218 392 h 72" stroke="#ffd166" stroke-width="5" stroke-dasharray="2 10" stroke-linecap="round"/>
    <g stroke="#c98f47" stroke-width="12" stroke-linecap="round"><path d="M 212 428 L 206 492"/><path d="M 238 432 L 240 494"/><path d="M 278 432 L 284 494"/><path d="M 300 426 L 312 490"/></g>
    <path d="M 196 392 q -16 22 -8 48" stroke="#c98f47" stroke-width="8" fill="none" stroke-linecap="round"/>
  </g>
  <g>
    <rect x="82" y="366" width="28" height="118" rx="14" fill="#2d8a5f"/>
    <path d="M 82 402 q -34 2 -32 -34" fill="none" stroke="#2d8a5f" stroke-width="19" stroke-linecap="round"/>
    <path d="M 110 424 q 34 2 32 -36" fill="none" stroke="#2d8a5f" stroke-width="19" stroke-linecap="round"/>
    <path d="M 96 380 v 92" stroke="#1f6b47" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/>
    ${cactusFlower}
  </g>
  <g>
    <path d="M 420 528 L 430 486 H 466 L 476 528 Q 448 540 420 528 Z" fill="${potColor}"/>
    <rect x="426" y="478" width="44" height="12" rx="5" fill="#7f5539"/>
    <path d="M 486 532 L 494 498 H 522 L 530 532 Q 508 542 486 532 Z" fill="#118ab2"/>
    <rect x="491" y="491" width="34" height="10" rx="4" fill="#7f5539"/>
  </g>
  <g>
    <rect x="586" y="500" width="128" height="40" rx="7" fill="#9d4edd"/>
    <rect x="598" y="508" width="104" height="24" rx="5" fill="#c77dff"/>
    <path d="M 610 520 l 14 -9 l 14 9 l -14 9 Z M 654 520 l 14 -9 l 14 9 l -14 9 Z" fill="#ffd166"/>
  </g>
  ${personFigure(650, 502, 84, '#f4f1de', '#c75146', '#8d5a3b', '#14141f', 'stand')}
  ${grassTufts(41, 120, 470, 420, 22, '#7fb069')}
  `;
}

const desertLevel = {
  id: 'desert-oasis',
  name: 'Desert Oasis',
  place: 'Postcard 7 · The Palm Shade',
  tagline: 'A resting camel, cool water and dunes that never sit still.',
  buildScene: buildDesertScene,
  differences: [
    { id: 'sun-rays', x: 668, y: 104, r: 66, label: 'The sun lost its rays' },
    { id: 'oasis-bird', x: 344, y: 76, r: 36, label: 'One bird flew away' },
    { id: 'coconuts', x: 196, y: 282, r: 42, label: 'Two coconuts dropped' },
    { id: 'camel-blanket', x: 254, y: 393, r: 46, label: 'The camel blanket changed colour' },
    { id: 'tent-flag', x: 614, y: 310, r: 38, label: 'The tent flag is gone' },
    { id: 'cactus-flower', x: 96, y: 356, r: 36, label: 'The cactus flower vanished' },
    { id: 'clay-pot', x: 448, y: 506, r: 40, label: 'A clay pot changed colour' },
  ],
};

// ------------------------------------------------------------------ reef ---
function coralBranch(x, y, scale, color) {
  const s = scale;
  return `<g stroke="${color}" stroke-width="${11 * s}" stroke-linecap="round" fill="none">`
    + `<path d="M ${x} ${y} V ${y - 62 * s}"/><path d="M ${x} ${y - 34 * s} q ${-26 * s} ${-8 * s} ${-30 * s} ${-36 * s}"/>`
    + `<path d="M ${x} ${y - 44 * s} q ${26 * s} ${-10 * s} ${28 * s} ${-40 * s}"/><path d="M ${x} ${y - 18 * s} q ${-20 * s} ${-4 * s} ${-26 * s} ${-22 * s}"/></g>`
    + `<g fill="${color}"><circle cx="${x}" cy="${y - 66 * s}" r="${8 * s}"/><circle cx="${x - 31 * s}" cy="${y - 74 * s}" r="${7 * s}"/><circle cx="${x + 29 * s}" cy="${y - 88 * s}" r="${7 * s}"/></g>`;
}

function reefFish(x, y, scale, color, flip = 1) {
  const s = scale * flip;
  return `<g><path d="M ${x - 22 * s} ${y} Q ${x} ${y - 15 * Math.abs(s)} ${x + 24 * s} ${y} Q ${x} ${y + 15 * Math.abs(s)} ${x - 22 * s} ${y} Z" fill="${color}"/>`
    + `<path d="M ${x - 20 * s} ${y} L ${x - 38 * s} ${y - 13 * Math.abs(s)} L ${x - 38 * s} ${y + 13 * Math.abs(s)} Z" fill="${color}" opacity="0.8"/>`
    + `<circle cx="${x + 13 * s}" cy="${y - 3}" r="3.2" fill="#123"/>`
    + `<path d="M ${x + 2 * s} ${y - 11 * Math.abs(s)} Q ${x + 8 * s} ${y} ${x + 2 * s} ${y + 11 * Math.abs(s)}" stroke="#ffffff88" stroke-width="3.4" fill="none"/></g>`;
}

function buildReefScene(variant) {
  const pick = differencePicker(variant);
  const turtleSpot = pick(
    `<circle cx="392" cy="196" r="13" fill="#ffd166"/>`,
    '',
  );
  const oddFish = pick('#f4842c', '#c77dff');
  const chest = pick(
    `<g><rect x="596" y="470" width="104" height="58" rx="9" fill="#7f5539"/><path d="M 592 472 Q 648 420 704 472 Z" fill="#9c6644"/><rect x="596" y="470" width="104" height="14" fill="#5d3d27"/><rect x="638" y="486" width="20" height="26" rx="5" fill="#ffd166"/><circle cx="648" cy="496" r="5" fill="#7f5539"/></g>`,
    `<g><rect x="596" y="470" width="104" height="58" rx="9" fill="#7f5539"/><path d="M 592 470 Q 610 404 676 414 L 668 452 Q 626 446 604 470 Z" fill="#9c6644"/><ellipse cx="648" cy="468" rx="50" ry="13" fill="#ffd166"/><circle cx="622" cy="458" r="9" fill="#ef476f"/><circle cx="652" cy="452" r="10" fill="#06d6a0"/><circle cx="678" cy="460" r="8" fill="#c77dff"/><rect x="638" y="486" width="20" height="26" rx="5" fill="#ffd166"/></g>`,
  );
  const octopusHat = pick(
    `<g><rect x="148" y="330" width="52" height="12" rx="6" fill="#33415c"/><rect x="158" y="298" width="32" height="34" rx="5" fill="#33415c"/><rect x="158" y="322" width="32" height="9" fill="#ef476f"/></g>`,
    '',
  );
  const bubbles = pick(
    `<g fill="none" stroke="#cdeffd" stroke-width="3"><circle cx="540" cy="330" r="10"/><circle cx="562" cy="298" r="13"/><circle cx="548" cy="260" r="8"/><circle cx="574" cy="228" r="11"/></g>`,
    `<g fill="none" stroke="#cdeffd" stroke-width="3"><circle cx="540" cy="330" r="10"/></g>`,
  );
  const starfishColor = pick('#f4842c', '#06d6a0');
  const anchor = pick(
    `<g stroke="#5b5f97" stroke-width="11" stroke-linecap="round" fill="none"><path d="M 452 452 V 528"/><path d="M 418 478 H 486"/><path d="M 412 502 Q 420 536 452 536 Q 484 536 492 502"/></g><circle cx="452" cy="442" r="13" fill="none" stroke="#5b5f97" stroke-width="9"/>`,
    '',
  );
  const anemone = pick(
    `<g stroke="#ff8fa3" stroke-width="7" stroke-linecap="round">${[-26, -13, 0, 13, 26].map((dx) =>
      `<path d="M ${300 + dx} 522 q ${dx * 0.4} -30 ${dx * 0.7} -44"/>`).join('')}</g><ellipse cx="300" cy="526" rx="42" ry="13" fill="#c9184a"/>`,
    `<g stroke="#8ecae6" stroke-width="7" stroke-linecap="round">${[-26, -13, 0, 13, 26].map((dx) =>
      `<path d="M ${300 + dx} 522 q ${dx * 0.4} -30 ${dx * 0.7} -44"/>`).join('')}</g><ellipse cx="300" cy="526" rx="42" ry="13" fill="#1d6fb8"/>`,
  );
  return `
  ${skyGradient(`reefWater${variant}`, [[0, '#48cae4'], [0.55, '#0096c7'], [1, '#023e8a']])}
  <rect width="800" height="560" fill="url(#reefWater${variant})"/>
  <g fill="#ffffff" opacity="0.13"><path d="M 120 0 L 210 0 L 130 560 L 30 560 Z"/><path d="M 330 0 L 390 0 L 340 560 L 260 560 Z"/><path d="M 590 0 L 680 0 L 620 560 L 520 560 Z"/></g>
  <path d="M 0 492 Q 240 458 480 486 T 800 478 V 560 H 0 Z" fill="#e8d8a8"/>
  <path d="M 0 522 Q 300 496 800 518 V 560 H 0 Z" fill="#dcc488"/>
  ${coralBranch(84, 512, 1.15, '#ef476f')}
  ${coralBranch(716, 506, 1.0, '#f4842c')}
  ${coralBranch(540, 528, 0.72, '#c77dff')}
  <g stroke="#2d8a5f" stroke-width="10" stroke-linecap="round" fill="none">
    <path d="M 196 532 q -14 -70 6 -128"/><path d="M 226 534 q 12 -58 -4 -108"/><path d="M 640 536 q -10 -52 8 -96"/>
  </g>
  <g>
    <ellipse cx="400" cy="212" rx="86" ry="52" fill="#2d8a5f"/>
    <ellipse cx="400" cy="204" rx="72" ry="42" fill="#40916c"/>
    <path d="M 352 176 Q 400 156 448 176 L 440 226 Q 400 242 360 226 Z" fill="#2d6a4f"/>
    <circle cx="368" cy="206" r="15" fill="#35795a"/><circle cx="430" cy="214" r="12" fill="#35795a"/>
    ${turtleSpot}
    <circle cx="492" cy="196" r="21" fill="#57a773"/>
    <circle cx="500" cy="190" r="4" fill="#123"/>
    <path d="M 502 206 q 8 5 14 0" stroke="#1b4332" stroke-width="3.4" fill="none" stroke-linecap="round"/>
    <path d="M 336 248 q -34 22 -58 14 q 20 -30 52 -32 Z" fill="#57a773"/>
    <path d="M 452 252 q 30 26 56 20 q -16 -32 -48 -36 Z" fill="#57a773"/>
    <path d="M 318 196 q -30 -16 -52 -8 q 16 24 46 26 Z" fill="#40916c"/>
  </g>
  ${reefFish(150, 128, 1.05, '#ffd166')}
  ${reefFish(216, 168, 0.9, '#ffd166')}
  ${reefFish(120, 196, 0.85, oddFish)}
  ${reefFish(262, 116, 0.8, '#ffd166')}
  ${reefFish(636, 150, 1.0, '#4cc9f0', -1)}
  ${reefFish(700, 196, 0.85, '#4cc9f0', -1)}
  ${reefFish(586, 104, 0.78, '#f72585', -1)}
  <g>
    <path d="M 118 452 Q 112 366 174 356 Q 236 366 230 452 Q 206 428 188 452 Q 174 428 158 452 Q 140 428 118 452 Z" fill="#9d4edd"/>
    <circle cx="152" cy="404" r="9" fill="#ffffff"/><circle cx="196" cy="404" r="9" fill="#ffffff"/>
    <circle cx="152" cy="406" r="4.4" fill="#241f45"/><circle cx="196" cy="406" r="4.4" fill="#241f45"/>
    <path d="M 162 428 q 12 10 24 0" stroke="#5a189a" stroke-width="4.4" fill="none" stroke-linecap="round"/>
    <circle cx="134" cy="424" r="8" fill="#ff8fa3" opacity="0.8"/><circle cx="214" cy="424" r="8" fill="#ff8fa3" opacity="0.8"/>
    ${octopusHat}
  </g>
  ${chest}
  ${bubbles}
  ${anchor}
  ${anemone}
  <g transform="translate(120 522)"><path d="M 0 -24 L 7 -7 L 25 -7 L 11 4 L 16 22 L 0 11 L -16 22 L -11 4 L -25 -7 L -7 -7 Z" fill="${starfishColor}"/><circle cx="0" cy="0" r="4" fill="#ffffff" opacity="0.55"/></g>
  <g fill="#ffffff" opacity="0.5"><circle cx="356" cy="96" r="5"/><circle cx="372" cy="70" r="4"/><circle cx="714" cy="330" r="5"/><circle cx="66" cy="300" r="4.4"/></g>
  `;
}

const reefLevel = {
  id: 'coral-reef',
  name: 'Coral Reef',
  place: 'Postcard 8 · The Sunken Post',
  tagline: 'A turtle, a top-hatted octopus and a chest of somebody’s treasure.',
  buildScene: buildReefScene,
  differences: [
    { id: 'turtle-spot', x: 392, y: 196, r: 40, label: 'The turtle lost its golden spot' },
    { id: 'odd-fish', x: 120, y: 196, r: 40, label: 'One fish changed colour' },
    { id: 'octopus-hat', x: 174, y: 320, r: 42, label: 'The octopus lost its top hat' },
    { id: 'bubble-trail', x: 558, y: 278, r: 46, label: 'Most of the bubbles popped' },
    { id: 'treasure-chest', x: 648, y: 462, r: 54, label: 'The treasure chest opened' },
    { id: 'anchor', x: 452, y: 492, r: 48, label: 'The old anchor is gone' },
    { id: 'anemone-color', x: 300, y: 500, r: 46, label: 'The anemone changed colour' },
    { id: 'starfish-color', x: 120, y: 522, r: 38, label: 'The starfish changed colour' },
  ],
};

// ------------------------------------------------------------- level list ---
export const LEVELS = [
  harborLevel,
  forestLevel,
  marketLevel,
  spaceLevel,
  gardenLevel,
  winterLevel,
  desertLevel,
  reefLevel,
];

let sceneInstanceCount = 0;

export function renderSceneSvg(level, variant) {
  // Gradient ids must be unique per rendered instance: the same scene can
  // appear in the title preview, the map and both panels at once, and a
  // reference into a hidden subtree would otherwise paint nothing.
  sceneInstanceCount += 1;
  const suffix = `-i${sceneInstanceCount}`;
  const body = level.buildScene(variant)
    .replace(/id="([A-Za-z0-9_-]+)"/g, `id="$1${suffix}"`)
    .replace(/url\(#([A-Za-z0-9_-]+)\)/g, `url(#$1${suffix})`);
  return `<svg viewBox="0 0 800 560" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${level.name} picture ${variant}">${body}</svg>`;
}

export function totalDifferences() {
  return LEVELS.reduce((sum, level) => sum + level.differences.length, 0);
}
