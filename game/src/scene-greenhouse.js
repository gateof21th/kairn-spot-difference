// Scene 3 — The Greenhouse After Rain. Eleven differences, the sneakiest set:
// a snail, a missing lemon, a sign that learned a new word.

import { W, H, seeded, skyGradient, paperGrain, blob, circle, box, poly, stroke, inkLine, label, glow, vignette } from './paint.js';

export const greenhouseDiffs = [
  { id: 'butterfly', x: 424, y: 108, r: 28, name: 'The butterfly changed its wings' },
  { id: 'hangpot', x: 148, y: 100, r: 30, name: 'A hanging fern was taken down' },
  { id: 'bigflower', x: 92, y: 244, r: 32, name: 'The big bloom turned violet' },
  { id: 'can', x: 456, y: 332, r: 30, name: 'The watering can was repainted' },
  { id: 'mushroom', x: 252, y: 362, r: 27, name: 'One mushroom popped away' },
  { id: 'snail', x: 332, y: 266, r: 27, name: 'The snail moved out' },
  { id: 'bird', x: 282, y: 66, r: 27, name: 'A bird left the glass roof' },
  { id: 'potstripe', x: 182, y: 332, r: 28, name: 'The striped pot lost its stripe' },
  { id: 'sign', x: 502, y: 196, r: 30, name: 'GROW became GLOW' },
  { id: 'lemon', x: 468, y: 226, r: 27, name: 'Someone picked a lemon' },
  { id: 'frog', x: 128, y: 374, r: 28, name: 'The frog dived under' },
];

function leaf(ctx, x, y, len, angle, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -len * 0.34, len, 0);
  ctx.quadraticCurveTo(len * 0.5, len * 0.34, 0, 0);
  ctx.fill();
  ctx.strokeStyle = 'rgba(24,60,36,0.5)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(2, 0);
  ctx.lineTo(len - 3, 0);
  ctx.stroke();
  ctx.restore();
}

function pottedPlant(ctx, x, y, s, potColour, leafColour, blooms) {
  poly(ctx, [[x - 17 * s, y], [x + 17 * s, y], [x + 12 * s, y + 26 * s], [x - 12 * s, y + 26 * s]], potColour);
  box(ctx, x - 19 * s, y - 6 * s, 38 * s, 9 * s, potColour, 3);
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42;
    leaf(ctx, x, y - 6 * s, (30 + (i % 3) * 9) * s, a, leafColour);
  }
  if (blooms) {
    for (const [dx, dy] of [[-16, -30], [4, -42], [18, -26]]) {
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2;
        blob(ctx, x + dx * s + Math.cos(a) * 6 * s, y + dy * s + Math.sin(a) * 6 * s, 5.4 * s, 5.4 * s, blooms);
      }
      circle(ctx, x + dx * s, y + dy * s, 3.6 * s, '#ffd98a');
    }
  }
}

function hangingPot(ctx, x, y, colour) {
  stroke(ctx, [[x - 16, y + 4], [x, y - 52]], 'rgba(70,90,70,0.8)', 2);
  stroke(ctx, [[x + 16, y + 4], [x, y - 52]], 'rgba(70,90,70,0.8)', 2);
  stroke(ctx, [[x, y + 6], [x, y - 52]], 'rgba(70,90,70,0.8)', 2);
  blob(ctx, x, y + 8, 21, 13, colour);
  for (let i = 0; i < 9; i++) {
    const a = Math.PI * (0.08 + i * 0.105);
    leaf(ctx, x, y + 2, 26 + (i % 3) * 8, a, i % 2 ? '#4e9a5e' : '#6db56d');
  }
  for (const dx of [-18, -6, 8, 19]) {
    stroke(ctx, [[x + dx, y + 14], [x + dx + 3, y + 38]], '#4e9a5e', 2.4);
    circle(ctx, x + dx + 3, y + 40, 3.4, '#6db56d');
  }
}

function butterfly(ctx, x, y, wing) {
  blob(ctx, x - 13, y - 7, 13, 9, wing);
  blob(ctx, x + 13, y - 7, 13, 9, wing);
  blob(ctx, x - 10, y + 8, 10, 7, wing);
  blob(ctx, x + 10, y + 8, 10, 7, wing);
  circle(ctx, x - 14, y - 8, 3.4, '#fdf6e3');
  circle(ctx, x + 14, y - 8, 3.4, '#fdf6e3');
  blob(ctx, x, y, 3.6, 13, '#3c3550');
  circle(ctx, x, y - 14, 4.4, '#3c3550');
  stroke(ctx, [[x, y - 17], [x - 9, y - 27]], '#3c3550', 1.8);
  stroke(ctx, [[x, y - 17], [x + 9, y - 27]], '#3c3550', 1.8);
}

export function drawGreenhouse(ctx, changed) {
  const has = (id) => changed.has(id);
  skyGradient(ctx, [[0, '#bfe3d8'], [0.55, '#e6f2d8'], [0.8, '#cfe0b8'], [1, '#9db98a']]);

  // Trees and hills seen through the glass
  blob(ctx, 70, 210, 86, 62, 'rgba(110,160,110,0.55)');
  blob(ctx, 500, 200, 92, 70, 'rgba(110,160,110,0.5)');
  blob(ctx, 282, 168, 120, 54, 'rgba(140,185,130,0.45)');
  glow(ctx, 282, 74, 110, 'rgba(255,240,190,0.8)');
  circle(ctx, 282, 74, 30, 'rgba(255,246,200,0.9)');

  // A bird perched on the roof beam (gone on the right)
  if (!has('bird')) {
    blob(ctx, 282, 62, 13, 9, '#3a6ea5');
    circle(ctx, 293, 54, 7, '#3a6ea5');
    poly(ctx, [[299, 54], [308, 57], [299, 60]], '#f2b04a');
    poly(ctx, [[270, 64], [254, 74], [272, 72]], '#2b4a6b');
    circle(ctx, 295, 53, 1.8, '#fdf6e3');
    blob(ctx, 282, 64, 8, 5, '#a8c8ec');
  }

  // Glass arch: panes, ribs, raindrops
  ctx.strokeStyle = 'rgba(70,110,100,0.55)';
  ctx.lineWidth = 3;
  for (let i = 0; i <= 6; i++) {
    const x = 26 + i * 85;
    ctx.beginPath();
    ctx.moveTo(x, 392);
    ctx.quadraticCurveTo(x, 60, 280 + (x - 280) * 0.32, 22);
    ctx.stroke();
  }
  for (const y of [92, 168, 248, 324]) {
    ctx.beginPath();
    ctx.moveTo(8, y + 26);
    ctx.quadraticCurveTo(280, y - 34, 552, y + 26);
    ctx.stroke();
  }
  const drops = seeded(17);
  for (let i = 0; i < 60; i++) {
    const x = drops() * W;
    const y = drops() * 300;
    blob(ctx, x, y, 2.2, 3.6, 'rgba(255,255,255,0.55)');
  }

  // Hanging ferns
  if (!has('hangpot')) hangingPot(ctx, 148, 100, '#c96f4a');
  hangingPot(ctx, 404, 92, '#3a7a74');
  hangingPot(ctx, 282, 132, '#b5524a');

  // Butterfly
  butterfly(ctx, 424, 108, has('butterfly') ? '#7a5ec9' : '#f2994a');

  // Shelves of plants, left and right
  for (const [sx, sy] of [[24, 306], [386, 306]]) {
    box(ctx, sx, sy, 150, 9, '#8a6f5c', 3);
    box(ctx, sx + 8, sy + 9, 8, 44, '#6d5747', 2);
    box(ctx, sx + 134, sy + 9, 8, 44, '#6d5747', 2);
  }
  pottedPlant(ctx, 52, 272, 0.9, '#b5524a', '#4e9a5e', '#f6a8c1');
  // The big bloom (colour difference)
  pottedPlant(ctx, 108, 278, 1.05, '#3a7a74', '#3e8b57', has('bigflower') ? '#9a6ee0' : '#ef6f9c');
  pottedPlant(ctx, 152, 274, 0.82, '#e0a458', '#6db56d', null);
  pottedPlant(ctx, 414, 274, 0.88, '#7a5ec9', '#4e9a5e', '#ffd98a');
  // Lemon tree (one lemon picked on the right)
  pottedPlant(ctx, 468, 282, 1.1, '#c96f4a', '#3e8b57', null);
  const lemons = [[448, 238], [468, 224], [488, 240], [458, 256], [482, 258]];
  lemons.forEach(([x, y], i) => {
    if (has('lemon') && i === 1) return;
    blob(ctx, x, y, 8, 10, '#f7d154');
    blob(ctx, x - 2.4, y - 3, 2.6, 3.4, 'rgba(255,255,255,0.6)');
  });
  pottedPlant(ctx, 522, 276, 0.8, '#b5524a', '#6db56d', '#f28b82');

  // GROW / GLOW sign
  box(ctx, 466, 178, 74, 36, '#fdf6e3', 5);
  inkLine(ctx, 466, 178, 540, 178, '#3e8b57', 4);
  label(ctx, has('sign') ? 'GLOW' : 'GROW', 503, 197, 19, '#3e8b57');
  stroke(ctx, [[478, 178], [470, 158]], 'rgba(70,90,70,0.8)', 2);
  stroke(ctx, [[528, 178], [536, 158]], 'rgba(70,90,70,0.8)', 2);

  // Centre: monstera, snail leaf, terracotta row
  box(ctx, 196, 330, 168, 10, '#8a6f5c', 3);
  pottedPlant(ctx, 228, 296, 1.15, '#a85b3f', '#2e7a4a', null);
  // Big monstera leaves with splits
  for (const [x, y, a] of [[300, 250, -0.5], [330, 228, -0.15], [356, 254, 0.35]]) {
    leaf(ctx, x - 30, y + 34, 74, a - 0.9, '#35915c');
  }
  poly(ctx, [[306, 296], [354, 296], [344, 340], [316, 340]], '#3a7a74');
  box(ctx, 302, 288, 56, 11, '#2f655f', 4);
  // Snail on the lowest monstera leaf
  if (!has('snail')) {
    blob(ctx, 332, 272, 15, 6, '#c9b458');
    circle(ctx, 330, 260, 11, '#e08a4a');
    ctx.strokeStyle = '#a85b3f';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(330, 260, 6.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(330, 260, 3, 0, Math.PI * 2);
    ctx.stroke();
    stroke(ctx, [[344, 268], [350, 256]], '#c9b458', 3);
    circle(ctx, 351, 255, 2.6, '#3c3550');
  }

  // Floor: tiles, pond with frog, mushrooms, striped pot, watering can
  box(ctx, 0, 392, W, 28, '#b8a888', 0);
  for (let x = 20; x < W; x += 62) inkLine(ctx, x, 394, x - 10, 418, 'rgba(90,80,60,0.5)', 2);
  blob(ctx, 118, 384, 86, 17, '#7fc4c9');
  blob(ctx, 118, 380, 76, 13, '#9fd8dc');
  for (const [x, y] of [[66, 378], [168, 386], [196, 376]]) {
    blob(ctx, x, y, 17, 6.5, '#5eaa6e');
    poly(ctx, [[x, y], [x + 16, y - 4], [x + 15, y + 4]], '#9fd8dc');
  }
  if (!has('frog')) {
    blob(ctx, 128, 374, 15, 10, '#6db56d');
    circle(ctx, 120, 364, 5.4, '#6db56d');
    circle(ctx, 136, 364, 5.4, '#6db56d');
    circle(ctx, 120, 363, 2.4, '#262243');
    circle(ctx, 136, 363, 2.4, '#262243');
    ctx.strokeStyle = '#3e7a4a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(128, 372, 8, 0.25, Math.PI - 0.25);
    ctx.stroke();
    blob(ctx, 128, 380, 9, 5, '#e6f2d8');
  }
  circle(ctx, 92, 372, 6, '#f6a8c1');
  circle(ctx, 92, 372, 2.6, '#ffd98a');

  // Mushroom cluster
  const mushroom = (x, y, s) => {
    box(ctx, x - 4 * s, y, 8 * s, 14 * s, '#fdf0d8', 3);
    blob(ctx, x, y, 14 * s, 9 * s, '#d9534a');
    circle(ctx, x - 5 * s, y - 3 * s, 2.4 * s, '#fdf6e3');
    circle(ctx, x + 4 * s, y - 5 * s, 2 * s, '#fdf6e3');
  };
  mushroom(232, 368, 1);
  if (!has('mushroom')) mushroom(252, 362, 1.25);
  mushroom(272, 370, 0.85);

  // Striped pot (stripe vanishes)
  poly(ctx, [[164, 314], [200, 314], [193, 352], [171, 352]], '#e0a458');
  box(ctx, 161, 306, 42, 11, '#c98a3f', 4);
  if (!has('potstripe')) box(ctx, 167, 328, 30, 8, '#3a7a74', 3);
  for (let i = 0; i < 6; i++) leaf(ctx, 182, 306, 30 + (i % 2) * 10, -Math.PI / 2 + (i - 2.5) * 0.4, '#6db56d');

  // Watering can (repainted)
  const canColour = has('can') ? '#c94f6d' : '#3a7a74';
  blob(ctx, 456, 338, 27, 20, canColour);
  stroke(ctx, [[434, 330], [406, 312]], canColour, 9);
  blob(ctx, 404, 310, 9, 6, canColour);
  ctx.strokeStyle = canColour;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(478, 332, 16, -1.2, 1.4);
  ctx.stroke();
  box(ctx, 444, 312, 24, 9, canColour, 4);
  blob(ctx, 448, 332, 8, 12, 'rgba(255,255,255,0.35)');
  for (const [x, y] of [[396, 326], [390, 340], [400, 352]]) blob(ctx, x, y, 2.6, 4, 'rgba(127,196,201,0.9)');

  // Seed packets and tools by the bench
  for (let i = 0; i < 3; i++) {
    box(ctx, 372 + i * 24, 356, 20, 30, ['#f6a8c1', '#ffd98a', '#9fd8c9'][i], 3);
    circle(ctx, 382 + i * 24, 368, 5.4, '#3e8b57');
  }

  paperGrain(ctx, 55, 0.04);
  vignette(ctx);
}
