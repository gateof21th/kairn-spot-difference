// Scene 1 — Dawn Harbour. Painted twice from this one function; the right
// panel passes the set of active difference ids, the left passes none.

import { W, H, seeded, skyGradient, paperGrain, blob, circle, box, poly, stroke, inkLine, label, glow, vignette } from './paint.js';

export const harbourDiffs = [
  { id: 'lamp', x: 474, y: 84, r: 30, name: 'The lighthouse lamp went dark' },
  { id: 'sail', x: 148, y: 292, r: 34, name: 'The big sail changed colour' },
  { id: 'cat', x: 82, y: 214, r: 28, name: 'The harbour cat slipped away' },
  { id: 'shutters', x: 214, y: 206, r: 30, name: 'Blue shutters turned green' },
  { id: 'gull', x: 338, y: 64, r: 28, name: 'One gull flew off' },
  { id: 'sign', x: 300, y: 248, r: 32, name: 'The fish sign got re-lettered' },
  { id: 'buoy', x: 404, y: 366, r: 28, name: 'The buoy lost its stripes' },
];

function cloud(ctx, x, y, s, colour) {
  blob(ctx, x, y, 34 * s, 13 * s, colour);
  blob(ctx, x - 24 * s, y + 4 * s, 24 * s, 10 * s, colour);
  blob(ctx, x + 26 * s, y + 5 * s, 26 * s, 11 * s, colour);
}

function house(ctx, x, y, w, h, wall, roof, litWindows) {
  box(ctx, x, y, w, h, wall, 3);
  poly(ctx, [[x - 6, y + 2], [x + w / 2, y - h * 0.42], [x + w + 6, y + 2]], roof);
  box(ctx, x + w * 0.68, y - h * 0.34, 9, 18, '#8a5a4a', 2);
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 2; col++) {
      const wx = x + 10 + col * (w - 30);
      const wy = y + 14 + row * (h * 0.42);
      const lit = litWindows.includes(row * 2 + col);
      box(ctx, wx, wy, 13, 17, lit ? '#ffd98a' : '#33506b', 2);
      inkLine(ctx, wx + 6.5, wy, wx + 6.5, wy + 17, 'rgba(38,32,52,0.5)', 1.4);
    }
  }
  box(ctx, x + w / 2 - 8, y + h - 26, 16, 26, '#5d4037', 6);
  circle(ctx, x + w / 2 + 4, y + h - 13, 2, '#ffd98a');
}

function boat(ctx, x, y, s, hull, sailColour, flagColour) {
  stroke(ctx, [[x, y - 74 * s], [x, y]], '#4a3428', 3.4 * s);
  poly(ctx, [[x + 3 * s, y - 70 * s], [x + 3 * s, y - 8 * s], [x + 40 * s, y - 8 * s]], sailColour);
  poly(ctx, [[x - 3 * s, y - 62 * s], [x - 3 * s, y - 8 * s], [x - 30 * s, y - 8 * s]], '#fdf6e3');
  poly(ctx, [[x, y - 74 * s], [x + 20 * s, y - 68 * s], [x, y - 61 * s]], flagColour);
  poly(ctx, [[x - 44 * s, y], [x + 48 * s, y], [x + 34 * s, y + 20 * s], [x - 30 * s, y + 20 * s]], hull);
  box(ctx, x - 44 * s, y - 4 * s, 92 * s, 7 * s, '#6d4c41', 3);
  circle(ctx, x - 18 * s, y + 9 * s, 4.4 * s, '#fdf6e3');
  circle(ctx, x + 2 * s, y + 9 * s, 4.4 * s, '#fdf6e3');
  circle(ctx, x + 22 * s, y + 9 * s, 4.4 * s, '#fdf6e3');
}

function cat(ctx, x, y) {
  blob(ctx, x, y, 17, 10, '#3c3550');
  circle(ctx, x + 15, y - 8, 8.5, '#3c3550');
  poly(ctx, [[x + 9, y - 14], [x + 11, y - 22], [x + 15, y - 15]], '#3c3550');
  poly(ctx, [[x + 17, y - 15], [x + 21, y - 22], [x + 23, y - 13]], '#3c3550');
  stroke(ctx, [[x - 15, y + 2], [x - 26, y - 4], [x - 24, y - 16]], '#3c3550', 4.5);
  circle(ctx, x + 18, y - 9, 1.6, '#ffd98a');
  circle(ctx, x + 12.5, y - 9, 1.6, '#ffd98a');
}

function gull(ctx, x, y, s) {
  stroke(ctx, [[x - 13 * s, y], [x - 4 * s, y - 6 * s], [x, y - 1 * s], [x + 5 * s, y - 7 * s], [x + 14 * s, y - 1 * s]], '#fdf6e3', 2.6 * s);
}

export function drawHarbour(ctx, changed) {
  const has = (id) => changed.has(id);
  skyGradient(ctx, [[0, '#7fb2d9'], [0.42, '#f6c99b'], [0.62, '#f9e0b8'], [0.63, '#3e7ca6'], [1, '#26506e']]);

  // Sun, clouds, gulls
  glow(ctx, 96, 86, 92, 'rgba(255,214,140,0.85)');
  circle(ctx, 96, 86, 30, '#ffe3a3');
  circle(ctx, 96, 86, 24, '#fff0c4');
  cloud(ctx, 210, 58, 1, 'rgba(255,244,224,0.92)');
  cloud(ctx, 392, 40, 0.75, 'rgba(255,244,224,0.85)');
  cloud(ctx, 66, 150, 0.65, 'rgba(255,238,214,0.8)');
  gull(ctx, 268, 92, 1);
  gull(ctx, 300, 112, 0.8);
  if (!has('gull')) gull(ctx, 338, 64, 1.05);
  gull(ctx, 176, 128, 0.7);

  // Far headland
  poly(ctx, [[0, 252], [90, 208], [190, 238], [270, 252], [270, 272], [0, 272]], '#5d7d8c');
  poly(ctx, [[380, 258], [470, 222], [560, 248], [560, 274], [380, 274]], '#54707f');

  // Lighthouse on its rocks
  poly(ctx, [[428, 276], [452, 240], [502, 238], [528, 276]], '#4c4356');
  blob(ctx, 452, 268, 20, 9, '#5d526b');
  blob(ctx, 502, 270, 22, 10, '#5d526b');
  for (let i = 0; i < 5; i++) {
    const y = 118 + i * 25;
    const wTop = 17 + i * 2.2;
    poly(ctx, [[474 - wTop, y], [474 + wTop, y], [474 + wTop + 2.2, y + 25], [474 - wTop - 2.2, y + 25]], i % 2 ? '#f4ead8' : '#d9534a');
  }
  box(ctx, 452, 104, 44, 8, '#3c3550', 3);
  box(ctx, 460, 74, 28, 30, has('lamp') ? '#33506b' : '#ffe9a8', 3);
  if (!has('lamp')) glow(ctx, 474, 89, 58, 'rgba(255,226,150,0.9)');
  inkLine(ctx, 474, 74, 474, 104, 'rgba(38,32,52,0.6)', 2);
  poly(ctx, [[456, 76], [474, 54], [492, 76]], '#3c3550');
  circle(ctx, 474, 52, 4, '#d9534a');
  box(ctx, 466, 218, 16, 24, '#3c3550', 6);

  // Quay houses
  house(ctx, 26, 196, 62, 76, '#f2d5a0', '#b5524a', [0, 3]);
  house(ctx, 96, 182, 68, 90, '#e8b4a0', '#7a4a5e', [1, 2]);
  // The shuttered house (difference lives here)
  house(ctx, 184, 190, 64, 82, '#f6ead2', '#40607a', [0, 1, 3]);
  const shutter = has('shutters') ? '#4e9a6a' : '#3a6ea5';
  for (const sx of [188, 207, 220, 239]) box(ctx, sx, 202, 7, 20, shutter, 2);
  house(ctx, 262, 198, 58, 74, '#d9e2c0', '#b5524a', [2]);
  house(ctx, 332, 186, 62, 86, '#f0c8b8', '#5e7a4a', [0, 2]);

  // Fish-market sign between the houses
  box(ctx, 268, 232, 64, 30, '#fdf6e3', 4);
  inkLine(ctx, 268, 232, 332, 232, '#b5524a', 3);
  label(ctx, has('sign') ? 'FINS' : 'FISH', 300, 248, 19, '#b5524a');
  circle(ctx, 278, 248, 3, '#3e7ca6');
  circle(ctx, 322, 248, 3, '#3e7ca6');

  // String lights along the quay
  const rndLights = seeded(41);
  stroke(ctx, [[16, 188], [150, 204], [300, 192], [420, 206]], 'rgba(60,53,80,0.7)', 1.6);
  for (let i = 0; i < 17; i++) {
    const t = i / 16;
    const x = 16 + t * 404;
    const y = 190 + Math.sin(t * Math.PI * 3) * 6 + t * 8;
    circle(ctx, x, y + 5, 3.4, ['#ffd98a', '#f28b82', '#9fd8c9', '#a8c8ec'][i % 4]);
    if (rndLights() > 0.6) glow(ctx, x, y + 5, 12, 'rgba(255,217,138,0.5)');
  }

  // Quay, crates, barrels, cat
  box(ctx, 0, 270, W, 26, '#8a6f5c', 0);
  for (let x = 8; x < W; x += 46) inkLine(ctx, x, 272, x - 6, 294, 'rgba(60,45,35,0.45)', 2);
  box(ctx, 52, 332 - 84, 44, 30, '#a97c50', 3);
  inkLine(ctx, 52, 248, 96, 278, 'rgba(90,60,35,0.7)', 2.4);
  inkLine(ctx, 96, 248, 52, 278, 'rgba(90,60,35,0.7)', 2.4);
  box(ctx, 60, 226, 34, 24, '#bc8a5a', 3);
  if (!has('cat')) cat(ctx, 82, 218);
  for (const bx of [118, 140]) {
    box(ctx, bx, 248, 20, 28, '#7a5238', 6);
    inkLine(ctx, bx, 256, bx + 20, 256, 'rgba(40,26,18,0.6)', 2);
    inkLine(ctx, bx, 268, bx + 20, 268, 'rgba(40,26,18,0.6)', 2);
  }
  // Coiled rope and lobster pots
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = '#c9a86a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(352, 282 - i * 4, 20 - i * 4, 6, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  box(ctx, 382, 252, 36, 24, '#6d8a7a', 8);
  inkLine(ctx, 390, 252, 390, 276, 'rgba(30,50,40,0.55)', 2);
  inkLine(ctx, 400, 252, 400, 276, 'rgba(30,50,40,0.55)', 2);
  inkLine(ctx, 410, 252, 410, 276, 'rgba(30,50,40,0.55)', 2);

  // Water: reflections and seeded wavelets (identical on both panels)
  const rnd = seeded(7);
  for (let i = 0; i < 70; i++) {
    const x = rnd() * W;
    const y = 304 + rnd() * 108;
    const len = 10 + rnd() * 26;
    stroke(ctx, [[x, y], [x + len, y]], rnd() > 0.72 ? 'rgba(255,224,168,0.55)' : 'rgba(190,224,240,0.4)', 2.2);
  }
  blob(ctx, 96, 330, 34, 7, 'rgba(255,220,150,0.35)');
  blob(ctx, 474, 322, 26, 6, 'rgba(255,233,168,0.3)');

  // Boats
  boat(ctx, 148, 330, 1, '#b5524a', has('sail') ? '#f6ead2' : '#e8836b', '#3a6ea5');
  boat(ctx, 312, 352, 0.72, '#40607a', '#fdf6e3', '#d9534a');
  boat(ctx, 452, 338, 0.55, '#5e7a4a', '#f2d5a0', '#f2b04a');
  blob(ctx, 148, 356, 52, 6, 'rgba(20,40,60,0.35)');
  blob(ctx, 312, 372, 38, 5, 'rgba(20,40,60,0.35)');

  // Buoy (difference: stripes vanish)
  blob(ctx, 404, 384, 22, 5, 'rgba(20,40,60,0.35)');
  poly(ctx, [[390, 378], [418, 378], [410, 348], [398, 348]], '#d9534a');
  if (!has('buoy')) {
    box(ctx, 394, 360, 20, 7, '#fdf6e3', 2);
    box(ctx, 397, 350, 14, 6, '#fdf6e3', 2);
  }
  circle(ctx, 404, 344, 5, '#ffd98a');
  stroke(ctx, [[404, 349], [404, 356]], '#3c3550', 3);

  // Foreground dock posts
  for (const px of [24, 536]) {
    box(ctx, px, 330, 14, 90, '#5d4037', 4);
    box(ctx, px - 3, 326, 20, 10, '#6d4c41', 4);
  }
  gull(ctx, 31, 316, 0.9);

  paperGrain(ctx, 99);
  vignette(ctx);
}
