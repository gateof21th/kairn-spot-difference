// Scene 2 — Lantern Night Market. Same trick as the harbour: one painting
// function, the right panel told which nine things quietly changed.

import { W, H, seeded, skyGradient, paperGrain, blob, circle, box, poly, stroke, inkLine, label, glow, star, vignette } from './paint.js';

export const marketDiffs = [
  { id: 'moon', x: 488, y: 56, r: 30, name: 'The moon filled itself in' },
  { id: 'biglantern', x: 138, y: 100, r: 30, name: 'The big lantern changed colour' },
  { id: 'awning', x: 282, y: 162, r: 34, name: 'The middle awning was re-dyed' },
  { id: 'teasign', x: 88, y: 212, r: 30, name: 'TEA became PEA, somehow' },
  { id: 'fruit', x: 146, y: 272, r: 34, name: 'Oranges turned into apples' },
  { id: 'fish', x: 438, y: 238, r: 28, name: 'A hanging fish swam off' },
  { id: 'jar', x: 338, y: 298, r: 28, name: 'One pickle jar is missing' },
  { id: 'hat', x: 232, y: 294, r: 28, name: 'Her hat changed colour' },
  { id: 'window', x: 56, y: 116, r: 26, name: 'Someone upstairs turned the light off' },
];

function lantern(ctx, x, y, r, colour) {
  glow(ctx, x, y, r * 3.1, 'rgba(255,196,110,0.55)');
  blob(ctx, x, y, r * 0.82, r, colour);
  ctx.strokeStyle = 'rgba(90,40,30,0.45)';
  ctx.lineWidth = 1.4;
  for (const t of [-0.45, 0, 0.45]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(r * 0.82 * Math.cos(t * 1.9)) + 1, r, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  box(ctx, x - r * 0.34, y - r - 4, r * 0.68, 5, '#8a5a2b', 2);
  stroke(ctx, [[x, y + r], [x, y + r + 9]], '#e8b34a', 2.4);
  circle(ctx, x, y + r + 12, 2.6, '#e8b34a');
}

function lanternString(ctx, y0, sag, count, palette, seed) {
  const rnd = seeded(seed);
  ctx.strokeStyle = 'rgba(240,220,190,0.5)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-6, y0);
  ctx.quadraticCurveTo(W / 2, y0 + sag * 2, W + 6, y0 - 6);
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    const t = (i + 0.5) / count;
    const x = -6 + t * (W + 12);
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * (y0 - 6);
    lantern(ctx, x, y + 17 + rnd() * 4, 10 + rnd() * 4, palette[i % palette.length]);
  }
}

function stall(ctx, x, awningA, awningB, counter) {
  // posts and counter
  box(ctx, x, 196, 8, 128, '#5d4037', 3);
  box(ctx, x + 142, 196, 8, 128, '#5d4037', 3);
  box(ctx, x - 8, 292, 166, 52, counter, 5);
  box(ctx, x - 12, 284, 174, 13, '#8a5a3b', 5);
  for (let i = 0; i < 5; i++) inkLine(ctx, x + 12 + i * 32, 300, x + 12 + i * 32, 340, 'rgba(40,24,16,0.35)', 2);
  // striped awning with scalloped edge
  for (let i = 0; i < 8; i++) {
    poly(ctx, [
      [x - 16 + i * 23, 196], [x - 4 + i * 23, 152], [x + 19 + i * 23, 152], [x + 7 + i * 23, 196],
    ], i % 2 ? awningA : awningB);
    blob(ctx, x - 4 + i * 23, 198, 11.5, 7, i % 2 ? awningA : awningB);
  }
  glow(ctx, x + 75, 240, 86, 'rgba(255,205,130,0.4)');
}

function fruitPile(ctx, x, y, colour, leaf) {
  const rows = [[0, 0, 5], [-13, -13, 4], [13, -13, 4], [0, -25, 3]];
  for (const [dx, dy, n] of rows) {
    for (let i = 0; i < n; i++) {
      const fx = x + dx + (i - (n - 1) / 2) * 17;
      circle(ctx, fx, y + dy, 9.5, colour);
      blob(ctx, fx - 3, y + dy - 3, 3.4, 2.4, 'rgba(255,255,255,0.55)');
      if (leaf) blob(ctx, fx + 3, y + dy - 9, 4.4, 2.2, '#5e9a4e');
    }
  }
}

function jar(ctx, x, y, colour) {
  box(ctx, x - 11, y - 26, 22, 30, 'rgba(220,238,240,0.85)', 6);
  box(ctx, x - 9, y - 18, 18, 20, colour, 5);
  box(ctx, x - 12, y - 31, 24, 7, '#b5524a', 3);
  blob(ctx, x - 4, y - 10, 3, 7, 'rgba(255,255,255,0.6)');
}

function shopper(ctx, x, y, coat, hatColour, skin = '#f2c49b') {
  poly(ctx, [[x - 15, y + 52], [x - 9, y], [x + 9, y], [x + 15, y + 52]], coat);
  circle(ctx, x, y - 13, 11, skin);
  blob(ctx, x, y - 22, 17, 5.5, hatColour);
  blob(ctx, x, y - 27, 10, 7, hatColour);
  stroke(ctx, [[x + 10, y + 12], [x + 24, y + 30]], coat, 7);
  box(ctx, x + 18, y + 28, 15, 18, '#e8b34a', 3);
  stroke(ctx, [[x - 6, y + 52], [x - 7, y + 66]], '#3c3550', 6);
  stroke(ctx, [[x + 6, y + 52], [x + 8, y + 66]], '#3c3550', 6);
}

function steam(ctx, x, y) {
  for (const dx of [-12, 0, 12]) {
    ctx.strokeStyle = 'rgba(255,250,240,0.75)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + dx, y);
    ctx.bezierCurveTo(x + dx - 7, y - 13, x + dx + 7, y - 22, x + dx, y - 36);
    ctx.stroke();
  }
}

export function drawMarket(ctx, changed) {
  const has = (id) => changed.has(id);
  skyGradient(ctx, [[0, '#1d2447'], [0.5, '#353a6b'], [0.78, '#5e4a72'], [0.79, '#3a3350'], [1, '#2b2742']]);

  // Stars (seeded: identical both sides)
  const rnd = seeded(23);
  for (let i = 0; i < 90; i++) {
    const x = rnd() * W;
    const y = rnd() * 190;
    if (rnd() > 0.86) star(ctx, x, y, 4.6, 'rgba(255,240,200,0.95)');
    else circle(ctx, x, y, 1.5, 'rgba(255,244,214,0.8)');
  }

  // Moon: crescent on the left, full on the right
  glow(ctx, 488, 56, 66, 'rgba(255,236,180,0.65)');
  circle(ctx, 488, 56, 27, '#f7e8bd');
  if (!has('moon')) circle(ctx, 503, 47, 23, '#232a52');
  blob(ctx, 480, 66, 5, 4, 'rgba(210,190,150,0.7)');
  blob(ctx, 494, 44, 4, 3, 'rgba(210,190,150,0.6)');

  // Rooftop silhouettes with lit windows
  const roofs = [[-10, 120, 92], [78, 98, 84], [158, 126, 96], [372, 104, 88], [452, 128, 118]];
  for (const [x, y, w] of roofs) {
    box(ctx, x, y, w, 210 - y + 60, '#262243', 2);
    poly(ctx, [[x - 6, y + 4], [x + w / 2, y - 26], [x + w + 6, y + 4]], '#1c1936');
  }
  const winRnd = seeded(5);
  for (let i = 0; i < 34; i++) {
    const x = 8 + winRnd() * (W - 24);
    const y = 108 + winRnd() * 74;
    if (x > 240 && x < 360) continue;
    box(ctx, x, y, 9, 12, winRnd() > 0.35 ? '#ffd98a' : '#3d4470', 1.5);
  }
  // The tower window that goes dark
  box(ctx, 50, 104, 13, 20, has('window') ? '#3d4470' : '#ffe9a8', 6);
  inkLine(ctx, 56.5, 104, 56.5, 124, 'rgba(30,26,52,0.7)', 1.6);

  // Lantern strings and the one big lantern
  lanternString(ctx, 30, 26, 9, ['#f28b82', '#ffd98a', '#9fd8c9', '#f6a8c1'], 11);
  lanternString(ctx, 84, 20, 11, ['#ffd98a', '#f6a8c1', '#a8c8ec', '#f28b82'], 12);
  stroke(ctx, [[138, 62], [138, 78]], 'rgba(240,220,190,0.7)', 2);
  lantern(ctx, 138, 100, 21, has('biglantern') ? '#4ecdc4' : '#e4572e');
  label(ctx, '福', 138, 101, 17, '#fff3d6');

  // Three stalls
  stall(ctx, 18, '#e4572e', '#fdf0d8', '#7a4a3a');
  stall(ctx, 205, has('awning') ? '#3a6ea5' : '#c94f6d', '#fdf0d8', '#6b4a5e');
  stall(ctx, 392, '#2e8b74', '#fdf0d8', '#4a5e6b');

  // Left stall: tea sign, fruit, teapots
  box(ctx, 52, 196, 72, 32, '#fdf6e3', 5);
  label(ctx, has('teasign') ? 'PEA' : 'TEA', 88, 213, 21, '#2e8b74');
  circle(ctx, 62, 212, 3, '#e4572e');
  circle(ctx, 114, 212, 3, '#e4572e');
  fruitPile(ctx, 146, 282, has('fruit') ? '#8fce62' : '#f2994a', has('fruit'));
  fruitPile(ctx, 62, 282, '#c94f6d', true);
  for (const px of [104, 126]) {
    blob(ctx, px, 262, 12, 9, '#3a6ea5');
    stroke(ctx, [[px + 10, 258], [px + 18, 252]], '#3a6ea5', 4);
    circle(ctx, px, 252, 3.4, '#2b4a6b');
  }
  steam(ctx, 115, 244);

  // Middle stall: noodle bowls, jars, hanging menu
  box(ctx, 240, 200, 86, 26, '#3c3550', 5);
  label(ctx, 'NOODLES', 283, 214, 16, '#ffd98a');
  for (const bx of [238, 278, 318]) {
    poly(ctx, [[bx - 20, 262], [bx + 20, 262], [bx + 13, 282], [bx - 13, 282]], '#fdf6e3');
    blob(ctx, bx, 261, 20, 5, '#f2c14e');
    stroke(ctx, [[bx + 6, 258], [bx + 18, 240]], '#8a5a3b', 2.6);
    stroke(ctx, [[bx + 11, 259], [bx + 24, 243]], '#8a5a3b', 2.6);
    steam(ctx, bx, 252);
  }
  jar(ctx, 306, 306, '#7fb069');
  if (!has('jar')) jar(ctx, 338, 306, '#e4572e');
  jar(ctx, 368, 306, '#f2c14e');

  // Right stall: hanging fish, fabrics, scales
  stroke(ctx, [[404, 204], [520, 204]], 'rgba(240,220,190,0.7)', 2);
  const fishAt = (x, colour) => {
    stroke(ctx, [[x, 204], [x, 220]], 'rgba(240,220,190,0.8)', 1.8);
    blob(ctx, x, 238, 9, 19, colour);
    poly(ctx, [[x - 8, 254], [x + 8, 254], [x, 266]], colour);
    circle(ctx, x - 3, 228, 2.2, '#262243');
    stroke(ctx, [[x - 6, 242], [x + 6, 242]], 'rgba(38,34,67,0.45)', 2);
  };
  fishAt(416, '#a8c8ec');
  if (!has('fish')) fishAt(438, '#f6a8c1');
  fishAt(462, '#9fd8c9');
  for (let i = 0; i < 4; i++) {
    box(ctx, 484 + i * 13, 224, 11, 52, ['#c94f6d', '#f2b04a', '#3a6ea5', '#7fb069'][i], 3);
  }
  // Balance scale
  stroke(ctx, [[452, 284], [452, 248]], '#c9a86a', 3.4);
  stroke(ctx, [[422, 254], [482, 254]], '#c9a86a', 3);
  for (const sx of [426, 478]) {
    stroke(ctx, [[sx, 254], [sx - 9, 270]], '#c9a86a', 1.8);
    stroke(ctx, [[sx, 254], [sx + 9, 270]], '#c9a86a', 1.8);
    blob(ctx, sx, 272, 13, 4.5, '#e8b34a');
  }
  circle(ctx, 426, 266, 6, '#f2994a');
  circle(ctx, 420, 268, 5, '#f2994a');

  // Shoppers on the cobbles
  shopper(ctx, 232, 318, '#c94f6d', has('hat') ? '#f2b04a' : '#3a6ea5');
  shopper(ctx, 352, 330, '#2e8b74', '#e4572e', '#c98a5e');
  shopper(ctx, 96, 338, '#5e5aa8', '#ffd98a', '#8a5a3b');

  // Cobblestone ground with lantern reflections
  const cob = seeded(31);
  for (let i = 0; i < 46; i++) {
    blob(ctx, cob() * W, 356 + cob() * 58, 16 + cob() * 20, 5 + cob() * 4, 'rgba(190,180,230,0.13)');
  }
  for (const [x, c] of [[90, '#f28b82'], [280, '#ffd98a'], [470, '#9fd8c9']]) {
    blob(ctx, x, 398, 52, 8, c + '33');
  }

  paperGrain(ctx, 77, 0.04);
  vignette(ctx);
}
