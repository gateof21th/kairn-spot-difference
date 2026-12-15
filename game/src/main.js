// Twin Tides — game state and play. Two canvases, one painting per scene,
// the right-hand one told which differences to perform. Clicks land on
// either panel; markers bloom on both.

import { W, H } from './paint.js';
import { drawHarbour, harbourDiffs } from './scene-harbour.js';
import { drawMarket, marketDiffs } from './scene-market.js';
import { drawGreenhouse, greenhouseDiffs } from './scene-greenhouse.js';
import { playFind, playMiss, playHint, playClear, playTick, toggleMute } from './audio.js';

const LEVELS = [
  { name: 'Dawn Harbour', draw: drawHarbour, diffs: harbourDiffs, seconds: 150, intro: 'Dawn at the harbour. Seven things are not as they were.' },
  { name: 'Night Market', draw: drawMarket, diffs: marketDiffs, seconds: 180, intro: 'The lantern market, after dark. Nine quiet changes.' },
  { name: 'Greenhouse', draw: drawGreenhouse, diffs: greenhouseDiffs, seconds: 210, intro: 'The greenhouse after rain. Eleven differences, some tiny.' },
];

const $ = (id) => document.getElementById(id);
const canvases = [$('panel-left'), $('panel-right')];
const contexts = canvases.map((c) => c.getContext('2d'));

const state = {
  level: 0,
  found: new Map(), // diff id -> order found (1-based)
  misses: 0,
  score: 0,
  hintsLeft: 3,
  timeLeft: LEVELS[0].seconds,
  playing: true,
  paused: false,
  finished: false,
  revealed: false,
  cursor: { x: W / 2, y: H / 2, shown: false },
  hint: null, // { diff, until }
  bursts: [], // particle bursts on finds
  missMarks: [], // fading X marks
  doneLevels: new Set(),
  lastTickSecond: -1,
  frozen: false, // screenshot presets hold the clock still
};

const level = () => LEVELS[state.level];
const remaining = () => level().diffs.length - state.found.size;

function setMessage(text) {
  $('message').textContent = text;
}

function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function refreshHud(popCounter = false) {
  const num = $('remaining-num');
  num.textContent = remaining();
  if (popCounter) {
    num.classList.remove('pop');
    void num.offsetWidth;
    num.classList.add('pop');
  }
  $('remaining-label').innerHTML = remaining() === 1 ? 'difference<br>remains' : 'differences<br>remain';
  $('clock').textContent = formatClock(state.timeLeft);
  $('clock').classList.toggle('danger', state.timeLeft <= 20 && state.playing);
  $('score').textContent = state.score;
  $('misses').textContent = state.misses;
  $('hint-count').textContent = `×${state.hintsLeft}`;
  $('hint-btn').disabled = state.hintsLeft <= 0 || !state.playing;
  $('timefill').style.width = `${Math.max(0, (state.timeLeft / level().seconds) * 100)}%`;
  const dots = $('dots');
  dots.innerHTML = '';
  level().diffs.forEach((d) => {
    const dot = document.createElement('span');
    dot.className = 'dot' + (state.found.has(d.id) ? ' found' : '');
    dots.appendChild(dot);
  });
  document.querySelectorAll('.level-tab').forEach((tab, i) => {
    tab.classList.toggle('active', i === state.level);
    tab.classList.toggle('done', state.doneLevels.has(i));
  });
}

function startLevel(index, keepScore = false) {
  state.level = index;
  state.found = new Map();
  state.misses = 0;
  if (!keepScore) state.score = 0;
  state.hintsLeft = 3;
  state.timeLeft = level().seconds;
  state.playing = true;
  state.paused = false;
  state.finished = false;
  state.revealed = false;
  state.hint = null;
  state.bursts = [];
  state.missMarks = [];
  $('overlay').hidden = true;
  $('pause-btn').textContent = '❚❚';
  setMessage(level().intro);
  refreshHud();
}

function burstAt(diff) {
  const particles = [];
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + Math.random() * 0.3;
    particles.push({ a, speed: 34 + Math.random() * 66, size: 2.4 + Math.random() * 3.4 });
  }
  state.bursts.push({ x: diff.x, y: diff.y, born: performance.now(), particles });
}

function markAt(x, y) {
  if (!state.playing || state.paused || state.finished) return;
  const diffs = level().diffs;
  const hit = diffs
    .filter((d) => !state.found.has(d.id))
    .map((d) => ({ d, dist: Math.hypot(d.x - x, d.y - y) }))
    .filter(({ d, dist }) => dist <= d.r + 9)
    .sort((a, b) => a.dist - b.dist)[0];
  if (hit) {
    const order = state.found.size + 1;
    state.found.set(hit.d.id, order);
    const gained = 100 + Math.round(state.timeLeft / 3);
    state.score += gained;
    burstAt(hit.d);
    playFind(order);
    if (remaining() === 0) {
      finishLevel(true);
    } else {
      setMessage(`Found it — ${hit.d.name.toLowerCase()}. +${gained} · ${remaining()} to go.`);
    }
    refreshHud(true);
    return;
  }
  const already = diffs.some((d) => state.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r + 9);
  if (already) {
    setMessage('That one is already ringed. The others are still hiding…');
    return;
  }
  state.misses += 1;
  state.timeLeft = Math.max(0, state.timeLeft - 5);
  state.score = Math.max(0, state.score - 25);
  state.missMarks.push({ x, y, born: performance.now() });
  playMiss();
  setMessage('No — those match. −5 seconds. Look again, slowly.');
  refreshHud();
  if (state.timeLeft <= 0) finishLevel(false);
}

function useHint() {
  if (!state.playing || state.paused || state.finished || state.hintsLeft <= 0) return;
  const unfound = level().diffs.filter((d) => !state.found.has(d.id));
  if (!unfound.length) return;
  const diff = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintsLeft -= 1;
  state.timeLeft = Math.max(1, state.timeLeft - 15);
  state.hint = { diff, until: performance.now() + 2600 };
  playHint();
  setMessage('A ring pulses near one unfound difference. −15 seconds.');
  refreshHud();
}

function finishLevel(won) {
  state.playing = false;
  state.finished = true;
  const title = $('overlay-title');
  const stars = $('stars');
  const text = $('overlay-text');
  if (won) {
    state.doneLevels.add(state.level);
    const timeBonus = Math.round(state.timeLeft) * 5;
    state.score += timeBonus;
    const starCount = state.misses === 0 && state.timeLeft > level().seconds * 0.35 ? 3
      : state.misses <= 3 ? 2 : 1;
    title.textContent = `${level().name} — cleared!`;
    stars.textContent = '★★★'.slice(0, starCount) + '☆☆☆'.slice(0, 3 - starCount);
    text.textContent = `All ${level().diffs.length} differences found with ${formatClock(state.timeLeft)} to spare `
      + `(${state.misses} miss${state.misses === 1 ? '' : 'es'}). Time bonus +${timeBonus}. Score ${state.score}.`;
    $('overlay-next').textContent = state.level < LEVELS.length - 1 ? 'Next scene →' : 'Back to the harbour ↺';
    playClear();
    setMessage('Every difference ringed. The twins agree again — for now.');
  } else {
    state.revealed = true;
    title.textContent = 'Out of time…';
    stars.textContent = '☆☆☆';
    text.textContent = `${remaining()} difference${remaining() === 1 ? '' : 's'} slipped past you. `
      + 'The dashed rings show where they were hiding. Study them, then try again.';
    $('overlay-next').textContent = 'Try this scene again';
    setMessage('Time! The dashed rings reveal the ones that got away.');
  }
  $('overlay').hidden = false;
  refreshHud();
}

// ---- drawing overlays on top of the painted panels ----

function drawMarker(ctx, diff, order, now) {
  const r = diff.r * 0.86;
  ctx.save();
  ctx.lineWidth = 8;
  ctx.strokeStyle = 'rgba(253,246,227,0.95)';
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 4.4;
  ctx.strokeStyle = '#e4572e';
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.stroke();
  // numbered badge
  const bx = diff.x + r * 0.78;
  const by = diff.y - r * 0.78;
  ctx.fillStyle = '#57cc7a';
  ctx.beginPath();
  ctx.arc(bx, by, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = '#fdf6e3';
  ctx.stroke();
  ctx.fillStyle = '#17384a';
  ctx.font = '700 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(order), bx, by + 0.5);
  void now;
  ctx.restore();
}

function drawPanel(ctx, isRight, now) {
  const changed = isRight ? new Set(level().diffs.map((d) => d.id)) : new Set();
  level().draw(ctx, changed);

  if (state.revealed) {
    ctx.save();
    ctx.setLineDash([7, 6]);
    ctx.lineWidth = 3.4;
    ctx.strokeStyle = 'rgba(253,246,227,0.95)';
    for (const d of level().diffs) {
      if (state.found.has(d.id)) continue;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r * 0.86, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  for (const d of level().diffs) {
    if (state.found.has(d.id)) drawMarker(ctx, d, state.found.get(d.id), now);
  }

  // hint ring: a dashed circle breathing around the neighbourhood
  if (state.hint && now < state.hint.until) {
    const t = Math.min(1, Math.max(0, 1 - (state.hint.until - now) / 2600));
    const r = 92 - t * 40 + Math.sin(now / 130) * 7;
    ctx.save();
    ctx.setLineDash([10, 8]);
    ctx.lineDashOffset = -now / 28;
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#ffd98a';
    ctx.shadowColor = 'rgba(242,177,74,0.9)';
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(state.hint.diff.x, state.hint.diff.y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // find bursts
  state.bursts = state.bursts.filter((b) => now - b.born < 750);
  for (const b of state.bursts) {
    const t = (now - b.born) / 750;
    ctx.save();
    for (const p of b.particles) {
      const px = b.x + Math.cos(p.a) * p.speed * t;
      const py = b.y + Math.sin(p.a) * p.speed * t + 26 * t * t;
      ctx.globalAlpha = 1 - t;
      ctx.fillStyle = ['#ffd98a', '#57cc7a', '#ff8f6b', '#fdf6e3'][Math.floor(p.a * 10) % 4];
      ctx.beginPath();
      ctx.arc(px, py, p.size * (1 - t * 0.6), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // miss X marks
  state.missMarks = state.missMarks.filter((m) => now - m.born < 700);
  for (const m of state.missMarks) {
    const t = (now - m.born) / 700;
    ctx.save();
    ctx.globalAlpha = 1 - t;
    ctx.strokeStyle = '#ff5a4a';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    const s = 13;
    ctx.beginPath();
    ctx.moveTo(m.x - s, m.y - s); ctx.lineTo(m.x + s, m.y + s);
    ctx.moveTo(m.x + s, m.y - s); ctx.lineTo(m.x - s, m.y + s);
    ctx.stroke();
    ctx.restore();
  }

  // twin keyboard / mouse crosshair, mirrored on both panels
  if (state.cursor.shown && state.playing && !state.paused) {
    const { x, y } = state.cursor;
    ctx.save();
    ctx.strokeStyle = 'rgba(255,233,168,0.95)';
    ctx.lineWidth = 2.6;
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 5;
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.stroke();
    for (const [dx, dy] of [[0, -26], [0, 26], [-26, 0], [26, 0]]) {
      ctx.beginPath();
      ctx.moveTo(x + dx * 0.72, y + dy * 0.72);
      ctx.lineTo(x + dx, y + dy);
      ctx.stroke();
    }
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.arc(x, y, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  if (state.paused) {
    ctx.save();
    ctx.fillStyle = 'rgba(23,32,58,0.66)';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#ffe9a8';
    ctx.font = '700 44px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Paused', W / 2, H / 2 - 8);
    ctx.font = 'italic 18px Georgia, serif';
    ctx.fillStyle = '#cfe3ee';
    ctx.fillText('no peeking — press P to resume', W / 2, H / 2 + 30);
    ctx.restore();
  }
}

// ---- input ----

function canvasPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

canvases.forEach((canvas) => {
  canvas.addEventListener('pointermove', (event) => {
    const p = canvasPoint(event, canvas);
    state.cursor = { ...p, shown: true };
  });
  canvas.addEventListener('pointerleave', () => { state.cursor.shown = false; });
  canvas.addEventListener('click', (event) => {
    const p = canvasPoint(event, canvas);
    state.cursor = { ...p, shown: true };
    markAt(p.x, p.y);
  });
});

const KEYS = {
  ArrowLeft: [-14, 0], ArrowRight: [14, 0], ArrowUp: [0, -14], ArrowDown: [0, 14],
  a: [-14, 0], d: [14, 0], w: [0, -14], s: [0, 14],
  A: [-14, 0], D: [14, 0], W: [0, -14], S: [0, 14],
};

window.addEventListener('keydown', (event) => {
  if (KEYS[event.key]) {
    const [dx, dy] = KEYS[event.key];
    const step = event.shiftKey ? 3 : 1;
    state.cursor.x = Math.min(W - 4, Math.max(4, state.cursor.x + dx * step));
    state.cursor.y = Math.min(H - 4, Math.max(4, state.cursor.y + dy * step));
    state.cursor.shown = true;
    event.preventDefault();
  } else if (event.key === 'Enter' || event.key === ' ') {
    state.cursor.shown = true;
    markAt(state.cursor.x, state.cursor.y);
    event.preventDefault();
  } else if (event.key === 'h' || event.key === 'H') useHint();
  else if (event.key === 'p' || event.key === 'P') togglePause();
  else if (event.key === 'm' || event.key === 'M') toggleSound();
  else if (event.key === 'r' || event.key === 'R') startLevel(state.level, true);
  else if (['1', '2', '3'].includes(event.key)) startLevel(Number(event.key) - 1, true);
});

function togglePause() {
  if (!state.playing || state.finished) return;
  state.paused = !state.paused;
  $('pause-btn').textContent = state.paused ? '▶' : '❚❚';
  setMessage(state.paused ? 'Paused. The pictures wait, smugly.' : level().intro);
}

function toggleSound() {
  const muted = toggleMute();
  $('sound-btn').textContent = muted ? '✕' : '♪';
  $('sound-btn').style.opacity = muted ? 0.45 : 1;
}

document.querySelectorAll('.level-tab').forEach((tab) => {
  tab.addEventListener('click', () => startLevel(Number(tab.dataset.level), true));
});
$('hint-btn').addEventListener('click', useHint);
$('pause-btn').addEventListener('click', togglePause);
$('sound-btn').addEventListener('click', toggleSound);
$('restart-btn').addEventListener('click', () => startLevel(state.level, true));
$('overlay-replay').addEventListener('click', () => startLevel(state.level, true));
$('overlay-next').addEventListener('click', () => {
  if (state.finished && !state.revealed && state.level < LEVELS.length - 1) {
    startLevel(state.level + 1, true);
  } else if (state.finished && !state.revealed) {
    startLevel(0, false);
  } else {
    startLevel(state.level, true);
  }
});

// ---- screenshot presets: real game state, clock held still ----
// ?shot=cover | market | greenhouse | hint

function applyShotPreset(name) {
  const presets = {
    cover: { level: 0, found: [1, 0, 3, 5], timeLeft: 107, score: 640, misses: 1, cursor: [404, 300],
      message: 'Found it — the fish sign got re-lettered. +136 · 3 to go.' },
    market: { level: 1, found: [0, 2, 4, 6, 7], timeLeft: 96, score: 1180, misses: 2, cursor: [138, 170],
      message: 'Found it — her hat changed colour. +132 · 4 to go.' },
    greenhouse: { level: 2, found: [0, 2, 4, 5, 7, 10], timeLeft: 121, score: 1540, misses: 1, cursor: [282, 160],
      message: 'Found it — the frog dived under. +140 · 5 to go.' },
    hint: { level: 1, found: [1, 2, 3, 4, 5, 7, 8], timeLeft: 18, score: 1710, misses: 3, cursor: [300, 250],
      message: 'A ring pulses near one unfound difference. −15 seconds.', hintIndex: 6, hintsLeft: 1 },
  };
  const preset = presets[name];
  if (!preset) return false;
  startLevel(preset.level, false);
  preset.found.forEach((diffIndex, i) => state.found.set(level().diffs[diffIndex].id, i + 1));
  state.timeLeft = preset.timeLeft;
  state.score = preset.score;
  state.misses = preset.misses;
  if (preset.hintsLeft !== undefined) state.hintsLeft = preset.hintsLeft;
  state.cursor = { x: preset.cursor[0], y: preset.cursor[1], shown: true };
  if (preset.hintIndex !== undefined) {
    state.hint = { diff: level().diffs[preset.hintIndex], until: performance.now() + 60000 };
  }
  state.frozen = true;
  setMessage(preset.message);
  refreshHud();
  return true;
}

// ---- main loop ----

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.playing && !state.paused && !state.finished && !state.frozen) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      if (whole <= 10 && whole > 0) playTick();
      refreshHud();
    }
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      finishLevel(false);
    }
  }
  drawPanel(contexts[0], false, now);
  drawPanel(contexts[1], true, now);
  requestAnimationFrame(frame);
}

const shotName = new URLSearchParams(location.search).get('shot');
if (!applyShotPreset(shotName)) startLevel(0, false);
requestAnimationFrame(frame);
