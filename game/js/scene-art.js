// scene-art.js — shared inline-SVG illustration primitives for Twin Postcards.
// Every scene is drawn in an 800x560 picture space. Helpers return SVG markup
// strings; scene builders in scenes.js compose them into layered pictures.
// A tiny seeded generator keeps decorative scatter (stars, flowers, planks)
// identical on both panels and across reloads.

export function seededRandom(seed) {
  let state = seed >>> 0 || 1;
  return function nextRandom() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export const esc = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function skyGradient(id, stops) {
  const inner = stops
    .map(([offset, color]) => `<stop offset="${offset}" stop-color="${color}"/>`)
    .join('');
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${inner}</linearGradient></defs>`;
}

export function radialGlow(id, color, opacity = 0.55) {
  return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="${opacity}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>`;
}

export function sunDisc(x, y, r, color = '#ffd166', glowId = null) {
  const glow = glowId ? `<circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="url(#${glowId})"/>` : '';
  return `${glow}<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/><circle cx="${x}" cy="${y}" r="${r * 0.78}" fill="#ffe9a8"/>`;
}

export function moonCrescent(x, y, r, color = '#f6ead2') {
  return `<path d="M ${x + r * 0.72} ${y - r} A ${r} ${r} 0 1 0 ${x + r * 0.72} ${y + r} A ${r * 0.82} ${r * 0.82} 0 1 1 ${x + r * 0.72} ${y - r} Z" fill="${color}"/>`;
}

export function cloudPuff(x, y, scale = 1, color = '#ffffff', opacity = 0.92) {
  const s = scale;
  return `<g fill="${color}" opacity="${opacity}"><ellipse cx="${x}" cy="${y}" rx="${46 * s}" ry="${17 * s}"/><ellipse cx="${x - 30 * s}" cy="${y + 5 * s}" rx="${30 * s}" ry="${13 * s}"/><ellipse cx="${x + 32 * s}" cy="${y + 5 * s}" rx="${32 * s}" ry="${14 * s}"/><ellipse cx="${x + 2 * s}" cy="${y - 11 * s}" rx="${30 * s}" ry="${16 * s}"/></g>`;
}

export function starField(seed, count, width = 800, height = 300, color = '#ffffff') {
  const rand = seededRandom(seed);
  let out = '';
  for (let i = 0; i < count; i += 1) {
    const x = (rand() * width).toFixed(1);
    const y = (rand() * height).toFixed(1);
    const r = (0.9 + rand() * 1.9).toFixed(2);
    const o = (0.35 + rand() * 0.65).toFixed(2);
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" opacity="${o}"/>`;
  }
  return out;
}

export function sparkleStar(x, y, r, color = '#ffe9a8') {
  return `<path d="M ${x} ${y - r} L ${x + r * 0.24} ${y - r * 0.24} L ${x + r} ${y} L ${x + r * 0.24} ${y + r * 0.24} L ${x} ${y + r} L ${x - r * 0.24} ${y + r * 0.24} L ${x - r} ${y} L ${x - r * 0.24} ${y - r * 0.24} Z" fill="${color}"/>`;
}

export function birdFlock(points, color = '#33415c', scale = 1) {
  return points
    .map(([x, y]) => `<path d="M ${x - 11 * scale} ${y} Q ${x - 4 * scale} ${y - 7 * scale} ${x} ${y} Q ${x + 4 * scale} ${y - 7 * scale} ${x + 11 * scale} ${y}" fill="none" stroke="${color}" stroke-width="${2.4 * scale}" stroke-linecap="round"/>`)
    .join('');
}

export function pineTree(x, y, height, trunk = '#6b4632', greens = ['#2d6a4f', '#40916c', '#52b788']) {
  const w = height * 0.42;
  let tiers = '';
  for (let i = 0; i < 3; i += 1) {
    const tierY = y - height * (0.28 + i * 0.24);
    const tierW = w * (1 - i * 0.24);
    tiers += `<path d="M ${x - tierW / 2} ${tierY} L ${x} ${tierY - height * 0.34} L ${x + tierW / 2} ${tierY} Q ${x} ${tierY + height * 0.07} ${x - tierW / 2} ${tierY} Z" fill="${greens[i % greens.length]}"/>`;
  }
  return `<rect x="${x - height * 0.045}" y="${y - height * 0.3}" width="${height * 0.09}" height="${height * 0.3}" rx="3" fill="${trunk}"/>${tiers}`;
}

export function roundTree(x, y, height, leaf = '#57a773', leafDark = '#3e7d55', trunk = '#7a4a2b') {
  const r = height * 0.3;
  const cy = y - height * 0.68;
  return `<path d="M ${x - 5} ${y} Q ${x - 2} ${y - height * 0.4} ${x - 14} ${cy + r * 0.5} L ${x - 6} ${cy + r * 0.42} Q ${x} ${y - height * 0.38} ${x + 8} ${cy + r * 0.4} L ${x + 16} ${cy + r * 0.52} Q ${x + 4} ${y - height * 0.4} ${x + 5} ${y} Z" fill="${trunk}"/>`
    + `<circle cx="${x}" cy="${cy}" r="${r}" fill="${leaf}"/><circle cx="${x - r * 0.72}" cy="${cy + r * 0.34}" r="${r * 0.66}" fill="${leafDark}"/><circle cx="${x + r * 0.74}" cy="${cy + r * 0.3}" r="${r * 0.7}" fill="${leaf}"/><circle cx="${x - r * 0.3}" cy="${cy - r * 0.42}" r="${r * 0.34}" fill="#ffffff" opacity="0.14"/>`;
}

export function cottageHouse(x, y, w, h, wall, roof, options = {}) {
  const roofH = h * 0.52;
  const doorW = w * 0.2;
  const win = options.lit ? '#ffd166' : '#bfe3f0';
  const chimney = options.chimney === false ? '' :
    `<rect x="${x + w * 0.68}" y="${y - h - roofH * 0.72}" width="${w * 0.13}" height="${roofH * 0.62}" fill="#9c6644"/><rect x="${x + w * 0.66}" y="${y - h - roofH * 0.8}" width="${w * 0.17}" height="${roofH * 0.14}" rx="2" fill="#7f5539"/>`;
  const smoke = options.smoke
    ? `<g fill="#ffffff" opacity="0.75"><circle cx="${x + w * 0.76}" cy="${y - h - roofH * 0.98}" r="${w * 0.07}"/><circle cx="${x + w * 0.83}" cy="${y - h - roofH * 1.16}" r="${w * 0.1}"/><circle cx="${x + w * 0.93}" cy="${y - h - roofH * 1.34}" r="${w * 0.13}" opacity="0.6"/></g>` : '';
  return `${smoke}${chimney}`
    + `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="4" fill="${wall}"/>`
    + `<path d="M ${x - w * 0.07} ${y - h} L ${x + w / 2} ${y - h - roofH} L ${x + w * 1.07} ${y - h} Z" fill="${roof}"/>`
    + `<rect x="${x + w / 2 - doorW / 2}" y="${y - h * 0.52}" width="${doorW}" height="${h * 0.52}" rx="${doorW / 2}" fill="${options.door || '#7f5539'}"/>`
    + `<circle cx="${x + w / 2 + doorW * 0.28}" cy="${y - h * 0.26}" r="2.6" fill="#ffd166"/>`
    + windowPane(x + w * 0.14, y - h * 0.78, w * 0.2, h * 0.3, win)
    + windowPane(x + w * 0.66, y - h * 0.78, w * 0.2, h * 0.3, win)
    + (options.attic ? `<circle cx="${x + w / 2}" cy="${y - h - roofH * 0.36}" r="${w * 0.085}" fill="${win}" stroke="#7f5539" stroke-width="3"/>` : '');
}

export function windowPane(x, y, w, h, fill = '#bfe3f0', frame = '#7f5539') {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}" stroke="${frame}" stroke-width="3"/>`
    + `<path d="M ${x + w / 2} ${y} V ${y + h} M ${x} ${y + h / 2} H ${x + w}" stroke="${frame}" stroke-width="2.4"/>`;
}

export function personFigure(x, y, height, shirt, pants, skin = '#f2c29b', hair = '#4a3226', pose = 'stand') {
  const headR = height * 0.11;
  const headY = y - height + headR;
  const shoulderY = headY + headR * 1.15;
  const hipY = y - height * 0.46;
  const armSwing = pose === 'wave' ? `M ${x + height * 0.1} ${shoulderY + 4} L ${x + height * 0.3} ${shoulderY - height * 0.22}` :
    pose === 'carry' ? `M ${x + height * 0.1} ${shoulderY + 4} L ${x + height * 0.26} ${hipY - 4}` :
    `M ${x + height * 0.1} ${shoulderY + 4} L ${x + height * 0.19} ${hipY + 2}`;
  return `<g stroke-linecap="round">`
    + `<path d="M ${x - height * 0.06} ${hipY} L ${x - height * 0.1} ${y}" stroke="${pants}" stroke-width="${height * 0.1}"/>`
    + `<path d="M ${x + height * 0.06} ${hipY} L ${x + height * 0.12} ${y}" stroke="${pants}" stroke-width="${height * 0.1}"/>`
    + `<path d="M ${x - height * 0.1} ${shoulderY + 4} L ${x - height * 0.2} ${hipY + 2}" stroke="${shirt}" stroke-width="${height * 0.085}"/>`
    + `<path d="${armSwing}" stroke="${shirt}" stroke-width="${height * 0.085}"/>`
    + `<rect x="${x - height * 0.13}" y="${shoulderY}" width="${height * 0.26}" height="${hipY - shoulderY + 6}" rx="${height * 0.09}" fill="${shirt}"/>`
    + `<circle cx="${x}" cy="${headY}" r="${headR}" fill="${skin}"/>`
    + `<path d="M ${x - headR} ${headY - headR * 0.15} A ${headR} ${headR} 0 0 1 ${x + headR} ${headY - headR * 0.15} L ${x + headR} ${headY - headR * 0.42} A ${headR} ${headR * 0.9} 0 0 0 ${x - headR} ${headY - headR * 0.42} Z" fill="${hair}"/>`
    + `</g>`;
}

export function catFigure(x, y, scale = 1, fur = '#f4a259', sitting = true) {
  const s = scale;
  if (!sitting) {
    return `<g fill="${fur}"><ellipse cx="${x}" cy="${y - 12 * s}" rx="${20 * s}" ry="${11 * s}"/><circle cx="${x + 20 * s}" cy="${y - 20 * s}" r="${10 * s}"/>`
      + `<path d="M ${x + 13 * s} ${y - 27 * s} L ${x + 15 * s} ${y - 36 * s} L ${x + 21 * s} ${y - 29 * s} Z"/><path d="M ${x + 22 * s} ${y - 29 * s} L ${x + 28 * s} ${y - 36 * s} L ${x + 29 * s} ${y - 26 * s} Z"/>`
      + `<path d="M ${x - 19 * s} ${y - 16 * s} Q ${x - 34 * s} ${y - 30 * s} ${x - 28 * s} ${y - 42 * s}" fill="none" stroke="${fur}" stroke-width="${6 * s}" stroke-linecap="round"/>`
      + `<rect x="${x - 14 * s}" y="${y - 10 * s}" width="${6 * s}" height="${10 * s}" rx="3"/><rect x="${x + 8 * s}" y="${y - 10 * s}" width="${6 * s}" height="${10 * s}" rx="3"/></g>`;
  }
  return `<g fill="${fur}"><path d="M ${x - 14 * s} ${y} Q ${x - 16 * s} ${y - 30 * s} ${x} ${y - 32 * s} Q ${x + 16 * s} ${y - 30 * s} ${x + 14 * s} ${y} Z"/>`
    + `<circle cx="${x}" cy="${y - 40 * s}" r="${12 * s}"/>`
    + `<path d="M ${x - 11 * s} ${y - 47 * s} L ${x - 9 * s} ${y - 58 * s} L ${x - 2 * s} ${y - 50 * s} Z"/><path d="M ${x + 11 * s} ${y - 47 * s} L ${x + 9 * s} ${y - 58 * s} L ${x + 2 * s} ${y - 50 * s} Z"/>`
    + `<path d="M ${x + 13 * s} ${y - 3 * s} Q ${x + 30 * s} ${y - 2 * s} ${x + 28 * s} ${y - 16 * s}" fill="none" stroke="${fur}" stroke-width="${6 * s}" stroke-linecap="round"/></g>`;
}

export function lampPost(x, y, height, lit = true, pole = '#374151') {
  const topY = y - height;
  const bulb = lit
    ? `<circle cx="${x}" cy="${topY + 12}" r="26" fill="#ffd166" opacity="0.28"/><circle cx="${x}" cy="${topY + 12}" r="9" fill="#ffe9a8"/>`
    : `<circle cx="${x}" cy="${topY + 12}" r="9" fill="#cbd5e1"/>`;
  return `<rect x="${x - 3}" y="${topY + 16}" width="6" height="${height - 16}" fill="${pole}"/>`
    + `<path d="M ${x - 13} ${topY + 8} L ${x} ${topY - 8} L ${x + 13} ${topY + 8} Z" fill="${pole}"/>${bulb}`
    + `<rect x="${x - 9}" y="${y - 6}" width="18" height="6" rx="3" fill="${pole}"/>`;
}

export function flowerPatch(seed, x, y, w, count, palette = ['#ef476f', '#ffd166', '#f78c6b', '#c77dff', '#ffffff']) {
  const rand = seededRandom(seed);
  let out = '';
  for (let i = 0; i < count; i += 1) {
    const fx = x + rand() * w;
    const fy = y + rand() * 26;
    const c = palette[Math.floor(rand() * palette.length)];
    out += `<path d="M ${fx.toFixed(1)} ${fy.toFixed(1)} V ${(fy - 9).toFixed(1)}" stroke="#3e7d55" stroke-width="2"/>`
      + `<circle cx="${fx.toFixed(1)}" cy="${(fy - 12).toFixed(1)}" r="4.4" fill="${c}"/><circle cx="${fx.toFixed(1)}" cy="${(fy - 12).toFixed(1)}" r="1.8" fill="#fff3b0"/>`;
  }
  return out;
}

export function grassTufts(seed, x, y, w, count, color = '#40916c') {
  const rand = seededRandom(seed);
  let out = '';
  for (let i = 0; i < count; i += 1) {
    const gx = x + rand() * w;
    const gy = y + rand() * 30;
    const h = 8 + rand() * 9;
    out += `<path d="M ${gx.toFixed(1)} ${gy.toFixed(1)} Q ${(gx - 4).toFixed(1)} ${(gy - h).toFixed(1)} ${(gx - 7).toFixed(1)} ${(gy - h - 3).toFixed(1)} M ${gx.toFixed(1)} ${gy.toFixed(1)} Q ${gx.toFixed(1)} ${(gy - h - 4).toFixed(1)} ${(gx + 2).toFixed(1)} ${(gy - h - 6).toFixed(1)} M ${gx.toFixed(1)} ${gy.toFixed(1)} Q ${(gx + 5).toFixed(1)} ${(gy - h).toFixed(1)} ${(gx + 8).toFixed(1)} ${(gy - h - 2).toFixed(1)}" stroke="${color}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  }
  return out;
}

export function waveLines(seed, x, y, w, rows, color = '#ffffff', opacity = 0.35) {
  const rand = seededRandom(seed);
  let out = '';
  for (let r = 0; r < rows; r += 1) {
    const wy = y + r * 17 + rand() * 6;
    let wx = x + rand() * 30;
    while (wx < x + w - 40) {
      const len = 26 + rand() * 44;
      out += `<path d="M ${wx.toFixed(1)} ${wy.toFixed(1)} q ${(len / 4).toFixed(1)} -5 ${(len / 2).toFixed(1)} 0 q ${(len / 4).toFixed(1)} 5 ${(len / 2).toFixed(1)} 0" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round" opacity="${opacity}"/>`;
      wx += len + 34 + rand() * 60;
    }
  }
  return out;
}

export function buntingString(x1, y1, x2, y2, sag, palette, flags = 9) {
  let out = `<path d="M ${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.max(y1, y2) + sag} ${x2} ${y2}" fill="none" stroke="#5b4a3f" stroke-width="2.4"/>`;
  for (let i = 0; i < flags; i += 1) {
    const t = (i + 0.5) / flags;
    const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    out += `<path d="M ${bx - 11} ${by} L ${bx + 11} ${by} L ${bx} ${by + 24} Z" fill="${palette[i % palette.length]}"/>`;
  }
  return out;
}

export function stringLights(x1, y1, x2, y2, sag, bulbs = 11, color = '#ffd166') {
  let out = `<path d="M ${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.max(y1, y2) + sag} ${x2} ${y2}" fill="none" stroke="#2f2a33" stroke-width="2.2"/>`;
  for (let i = 0; i < bulbs; i += 1) {
    const t = (i + 0.5) / bulbs;
    const bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    out += `<circle cx="${bx.toFixed(1)}" cy="${(by + 8).toFixed(1)}" r="11" fill="${color}" opacity="0.22"/><circle cx="${bx.toFixed(1)}" cy="${(by + 8).toFixed(1)}" r="4.6" fill="${color}"/>`;
  }
  return out;
}

export function fenceRun(x, y, w, color = '#a9744f', postH = 44) {
  let out = `<rect x="${x}" y="${y - postH * 0.72}" width="${w}" height="7" rx="3" fill="${color}"/><rect x="${x}" y="${y - postH * 0.34}" width="${w}" height="7" rx="3" fill="${color}"/>`;
  for (let px = x + 6; px < x + w - 4; px += 34) {
    out += `<path d="M ${px} ${y} V ${y - postH + 8} L ${px + 6} ${y - postH} L ${px + 12} ${y - postH + 8} V ${y} Z" fill="${color}"/>`;
  }
  return out;
}

export function sailBoat(x, y, scale = 1, hull = '#c75146', sail = '#fff7e6', flag = '#ef476f') {
  const s = scale;
  return `<g><path d="M ${x - 52 * s} ${y} L ${x + 52 * s} ${y} L ${x + 36 * s} ${y + 24 * s} L ${x - 34 * s} ${y + 24 * s} Z" fill="${hull}"/>`
    + `<rect x="${x - 52 * s}" y="${y - 6 * s}" width="${104 * s}" height="${8 * s}" rx="4" fill="#7f5539"/>`
    + `<rect x="${x - 2.5 * s}" y="${y - 118 * s}" width="${5 * s}" height="${114 * s}" fill="#6b4632"/>`
    + `<path d="M ${x + 5 * s} ${y - 114 * s} L ${x + 5 * s} ${y - 14 * s} L ${x + 48 * s} ${y - 14 * s} Q ${x + 22 * s} ${y - 64 * s} ${x + 5 * s} ${y - 114 * s} Z" fill="${sail}"/>`
    + `<path d="M ${x - 5 * s} ${y - 104 * s} L ${x - 5 * s} ${y - 14 * s} L ${x - 40 * s} ${y - 14 * s} Q ${x - 20 * s} ${y - 58 * s} ${x - 5 * s} ${y - 104 * s} Z" fill="${sail}" opacity="0.88"/>`
    + `<path d="M ${x + 2 * s} ${y - 118 * s} L ${x + 30 * s} ${y - 110 * s} L ${x + 2 * s} ${y - 101 * s} Z" fill="${flag}"/></g>`;
}

export function hotAirBalloon(x, y, scale = 1, colors = ['#ef476f', '#ffd166', '#06d6a0']) {
  const s = scale;
  return `<g><path d="M ${x} ${y - 62 * s} C ${x + 44 * s} ${y - 62 * s} ${x + 50 * s} ${y - 6 * s} ${x + 20 * s} ${y + 26 * s} L ${x - 20 * s} ${y + 26 * s} C ${x - 50 * s} ${y - 6 * s} ${x - 44 * s} ${y - 62 * s} ${x} ${y - 62 * s} Z" fill="${colors[0]}"/>`
    + `<path d="M ${x - 18 * s} ${y - 58 * s} C ${x - 4 * s} ${y - 30 * s} ${x - 4 * s} ${y} ${x - 9 * s} ${y + 26 * s} L ${x + 9 * s} ${y + 26 * s} C ${x + 4 * s} ${y} ${x + 4 * s} ${y - 30 * s} ${x + 18 * s} ${y - 58 * s} Q ${x} ${y - 66 * s} ${x - 18 * s} ${y - 58 * s} Z" fill="${colors[1]}"/>`
    + `<path d="M ${x - 40 * s} ${y - 24 * s} Q ${x} ${y - 8 * s} ${x + 40 * s} ${y - 24 * s} L ${x + 34 * s} ${y - 2 * s} Q ${x} ${y + 12 * s} ${x - 34 * s} ${y - 2 * s} Z" fill="${colors[2]}" opacity="0.85"/>`
    + `<path d="M ${x - 16 * s} ${y + 26 * s} L ${x - 11 * s} ${y + 44 * s} M ${x + 16 * s} ${y + 26 * s} L ${x + 11 * s} ${y + 44 * s}" stroke="#6b4632" stroke-width="${2.4 * s}"/>`
    + `<rect x="${x - 14 * s}" y="${y + 44 * s}" width="${28 * s}" height="${20 * s}" rx="3" fill="#a9744f"/></g>`;
}
