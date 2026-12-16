import { CHAPTERS, chapterById, PANEL_W, PANEL_H, CHAPTER_TIME } from './scenes.js';
import { paintChapter, drawRing, drawWrong, drawHintGlow } from './render.js';
import { makeDifferenceState, hitDifference, markFound, markWrong, foundCount, totalCount, accuracy, pickHint, hintActive } from './differences.js';
import { makeTimer, startTimer, pauseTimer, resumeTimer, tickTimer, penalise, timeBonus, timeText, timeFraction, starsFor } from './timer.js';
import { ensureAudio, playChime, playThunk, playArpeggio, playClick, toggleMute, isMuted } from './audio.js';
import { panelAt, canvasPoint, makeCrosshair, moveCrosshair, crosshairPoint, PANEL_LEFT_X, PANEL_RIGHT_X, PANEL_TOP } from './input.js';
import { stageShot } from './shots.js';

const W = 1280;
const H = 640;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const scene = document.createElement('canvas');
scene.width = W;
scene.height = H;
const sctx = scene.getContext('2d');

const el = (id) => document.getElementById(id);

export const game = {
  state: 'title',
  chapterIndex: 0,
  diff: null,
  timer: null,
  score: 0,
  totalScore: 0,
  totalTime: 0,
  chapterStars: [],
  bestChapter: null,
  bestStars: 0,
  mouse: { x: W / 2, y: H / 2, inside: false },
  lensOn: false,
  lensPos: null,
  crosshair: makeCrosshair(),
  buttons: [],
  pausedFrom: null,
  shot: null,
};

function chapter() {
  return CHAPTERS[game.chapterIndex];
}

function startChapter(index) {
  game.chapterIndex = index;
  game.diff = makeDifferenceState(chapter());
  game.timer = makeTimer(CHAPTER_TIME);
  game.score = 0;
  game.state = 'intro';
  updateHud();
}

function beginPlay() {
  game.state = 'play';
  startTimer(game.timer);
  updateHud();
}

function allDiffsSet() {
  return new Set(chapter().diffs.map((d) => d.id));
}

function finishChapter(timedOut) {
  pauseTimer(game.timer);
  const found = foundCount(game.diff);
  const total = totalCount(game.diff);
  const acc = accuracy(game.diff);
  const stars = timedOut && found < total ? 1 : starsFor(found, total, acc, game.diff.hintsUsed);
  const bonus = timedOut ? 0 : timeBonus(game.timer);
  const chapterScore = game.score + bonus;
  game.totalScore += chapterScore;
  game.totalTime += CHAPTER_TIME - Math.round(game.timer.left);
  game.chapterStars[game.chapterIndex] = stars;
  if (stars > game.bestStars) {
    game.bestStars = stars;
    game.bestChapter = chapter().name;
  }
  game.state = timedOut ? 'timeout' : 'results';
  game.lastResult = { found, total, acc, stars, bonus, chapterScore, timedOut };
  if (!timedOut) playArpeggio();
  updateHud();
}

function nextChapter() {
  if (game.chapterIndex + 1 >= CHAPTERS.length) {
    game.state = 'finale';
  } else {
    startChapter(game.chapterIndex + 1);
  }
  updateHud();
}

function updateHud() {
  const ch = chapter();
  el('hud-chapter').textContent = 'Tank ' + ch.id + ' / 12 — ' + ch.name;
  el('hud-counter').textContent = game.diff
    ? 'Found ' + foundCount(game.diff) + ' / ' + totalCount(game.diff)
    : 'Found 0 / ' + ch.total;
  el('hud-score').textContent = 'Score ' + (game.totalScore + game.score);
  el('btn-hint').textContent = 'Hint ' + (game.diff ? Math.max(0, 3 - game.diff.hintsUsed) : 3) + ' (H)';
  el('hud-timer-text').textContent = game.timer ? timeText(game.timer) : '2:30';
  const frac = game.timer ? timeFraction(game.timer) : 1;
  el('hud-timer-fill').style.width = (frac * 100).toFixed(1) + '%';
  el('hud-timer-fill').style.background = frac < 0.25 ? '#e63946' : '#ffd166';
  const prog = el('hud-progress');
  prog.innerHTML = '';
  CHAPTERS.forEach((c, i) => {
    const s = document.createElement('span');
    s.className = 'pip' + (i === game.chapterIndex ? ' pip-now' : '') + (game.chapterStars[i] ? ' pip-done' : '');
    s.textContent = '●';
    prog.appendChild(s);
  });
  el('btn-sound').textContent = isMuted() ? 'Sound Off' : 'Sound On';
  el('btn-lens').textContent = game.lensOn ? 'Lens On' : 'Lens';
}

function drawPanels() {
  sctx.clearRect(0, 0, W, H);
  sctx.fillStyle = '#06121f';
  sctx.fillRect(0, 0, W, H);
  const ch = chapter();
  const rightMods = allDiffsSet();
  for (const [ox, mods] of [[PANEL_LEFT_X, new Set()], [PANEL_RIGHT_X, rightMods]]) {
    sctx.save();
    sctx.translate(ox, PANEL_TOP);
    paintChapter(sctx, ch, mods);
    sctx.restore();
    sctx.strokeStyle = '#d8c49a';
    sctx.lineWidth = 3;
    sctx.strokeRect(ox, PANEL_TOP, PANEL_W, PANEL_H);
  }
  if (game.diff) {
    for (const d of ch.diffs) {
      if (!game.diff.found.has(d.id)) continue;
      for (const ox of [PANEL_LEFT_X, PANEL_RIGHT_X]) {
        drawRing(sctx, ox + d.x, PANEL_TOP + d.y, d.r, false);
      }
    }
    const now = Date.now();
    game.diff.wrongMarks = game.diff.wrongMarks.filter((m) => now - m.born < 1200);
    for (const m of game.diff.wrongMarks) {
      const a = 1 - (now - m.born) / 1200;
      drawWrong(sctx, PANEL_LEFT_X + m.x, PANEL_TOP + m.y, a * 0.8);
      drawWrong(sctx, PANEL_RIGHT_X + m.x, PANEL_TOP + m.y, a * 0.8);
    }
    if (hintActive(game.diff)) {
      const d = game.diff.hintTarget;
      const phase = now / 300;
      drawHintGlow(sctx, PANEL_LEFT_X + d.x, PANEL_TOP + d.y, d.r, phase);
      drawHintGlow(sctx, PANEL_RIGHT_X + d.x, PANEL_TOP + d.y, d.r, phase);
    }
  }
}

function drawLens() {
  if (!game.lensOn || !game.lensPos) return;
  const { x, y } = game.lensPos;
  const R = 110;
  const src = 110;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, R, 0, Math.PI * 2);
  ctx.clip();
  ctx.drawImage(scene, x - src / 2, y - src / 2, src, src, x - R, y - R, R * 2, R * 2);
  ctx.restore();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, R, 0, Math.PI * 2);
  ctx.stroke();
}

function drawCrosshair() {
  const c = game.crosshair;
  if (!c.visible || game.state !== 'play') return;
  const p = crosshairPoint(c);
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(p.x - 14, p.y);
  ctx.lineTo(p.x + 14, p.y);
  ctx.moveTo(p.x, p.y - 14);
  ctx.lineTo(p.x, p.y + 14);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(p.x, p.y, 18, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function card(x, y, w, h, title, lines, buttons) {
  ctx.save();
  ctx.fillStyle = 'rgba(4,12,24,0.88)';
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffd166';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, x + w / 2, y + 52);
  ctx.fillStyle = '#eef4f7';
  ctx.font = '19px Georgia, serif';
  lines.forEach((ln, i) => ctx.fillText(ln, x + w / 2, y + 96 + i * 32));
  game.buttons = [];
  buttons.forEach((b, i) => {
    const bw = 190;
    const bh = 46;
    const bx = x + w / 2 - (buttons.length * (bw + 16) - 16) / 2 + i * (bw + 16);
    const by = y + h - 66;
    ctx.fillStyle = '#ffd166';
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 10);
    ctx.fill();
    ctx.fillStyle = '#1c2733';
    ctx.font = 'bold 19px Georgia, serif';
    ctx.fillText(b.label, bx + bw / 2, by + 30);
    game.buttons.push({ x: bx, y: by, w: bw, h: bh, action: b.action });
  });
  ctx.restore();
}

function drawOverlay() {
  game.buttons = [];
  if (game.state === 'title') {
    ctx.fillStyle = 'rgba(4,10,20,0.55)';
    ctx.fillRect(0, 0, W, H);
    card(290, 110, 700, 420, 'The Midnight Aquarium', [
      'Spot the Difference Beneath the Glass',
      '',
      'Twelve tanks. Two panels. One keen eye.',
      'Find every difference before the lights dim.',
      'Click a difference on either panel to ring it.',
      'Hints cost 50 points. Wrong clicks cost 5 seconds.',
    ], [{ label: 'Start Diving', action: 'start' }, { label: 'How to Play', action: 'how' }]);
  } else if (game.state === 'intro') {
    const ch = chapter();
    ctx.fillStyle = 'rgba(4,10,20,0.45)';
    ctx.fillRect(0, 0, W, H);
    card(340, 170, 600, 300, ch.name, [
      ch.sub + '  •  ' + ch.total + ' differences  •  2:30 on the clock',
      '',
      'Study both panels. Ring every difference.',
    ], [{ label: 'Begin Tank ' + ch.id, action: 'begin' }]);
  } else if (game.state === 'results' || game.state === 'timeout') {
    const r = game.lastResult;
    const ch = chapter();
    const starLine = '★'.repeat(r.stars) + '☆'.repeat(3 - r.stars);
    card(340, 120, 600, 400, game.state === 'timeout' ? 'Lights Dim...' : ch.name + ' Clear!', [
      starLine,
      'Found ' + r.found + ' / ' + r.total + ' differences',
      'Accuracy ' + Math.round(r.acc * 100) + '%   •   Hints used ' + game.diff.hintsUsed,
      'Time bonus +' + r.bonus + '   •   Chapter score ' + r.chapterScore,
      game.state === 'timeout' ? 'The tank went dark with differences still hiding.' : 'The tank glows again. On to the next!',
    ], game.state === 'timeout'
      ? [{ label: 'Retry Tank', action: 'retry' }, { label: 'Move On', action: 'next' }]
      : [{ label: game.chapterIndex + 1 >= CHAPTERS.length ? 'See Finale' : 'Next Tank', action: 'next' }]);
  } else if (game.state === 'finale') {
    const best = game.bestChapter || '—';
    card(290, 100, 700, 440, 'The Aquarium Sleeps', [
      'All twelve tanks explored.',
      '',
      'Total score ' + game.totalScore,
      'Total time ' + Math.floor(game.totalTime / 60) + ':' + String(game.totalTime % 60).padStart(2, '0'),
      'Best tank: ' + best + ' (' + game.bestStars + ' ★)',
      'Thanks for diving with us.',
    ], [{ label: 'Dive Again', action: 'restart' }]);
  } else if (game.state === 'paused') {
    ctx.fillStyle = 'rgba(4,10,20,0.6)';
    ctx.fillRect(0, 0, W, H);
    card(390, 200, 500, 240, 'Paused', ['Take a breath. The fish will wait.'], [{ label: 'Resume', action: 'resume' }]);
  }
}

function render() {
  drawPanels();
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(scene, 0, 0);
  drawLens();
  drawCrosshair();
  drawOverlay();
}

function loop() {
  if (game.state === 'play' && game.timer) {
    if (tickTimer(game.timer)) {
      finishChapter(true);
    }
    updateHud();
  }
  render();
  requestAnimationFrame(loop);
}

function doAction(action) {
  ensureAudio();
  if (action === 'start' || action === 'restart') {
    game.totalScore = 0;
    game.totalTime = 0;
    game.chapterStars = [];
    game.bestChapter = null;
    game.bestStars = 0;
    startChapter(0);
  } else if (action === 'begin') {
    beginPlay();
  } else if (action === 'next') {
    nextChapter();
  } else if (action === 'retry') {
    startChapter(game.chapterIndex);
  } else if (action === 'resume') {
    game.state = game.pausedFrom || 'play';
    if (game.state === 'play') resumeTimer(game.timer);
  } else if (action === 'how') {
    playClick();
  }
  updateHud();
}

function handleCanvasClick(px, py) {
  ensureAudio();
  for (const b of game.buttons) {
    if (px >= b.x && px <= b.x + b.w && py >= b.y && py <= b.y + b.h) {
      doAction(b.action);
      return;
    }
  }
  if (game.state !== 'play') return;
  const hit = panelAt(px, py);
  if (!hit) return;
  const d = hitDifference(game.diff, hit.x, hit.y);
  if (d) {
    const done = markFound(game.diff, d);
    game.score += 100;
    playChime();
    if (done) finishChapter(false);
  } else {
    markWrong(game.diff, hit.x, hit.y);
    penalise(game.timer, 5);
    playThunk();
  }
  updateHud();
}

canvas.addEventListener('click', (ev) => {
  const p = canvasPoint(canvas, ev);
  handleCanvasClick(p.x, p.y);
});

canvas.addEventListener('mousemove', (ev) => {
  const p = canvasPoint(canvas, ev);
  game.mouse = { x: p.x, y: p.y, inside: true };
  if (game.lensOn) game.lensPos = { x: p.x, y: p.y };
});

canvas.addEventListener('mouseleave', () => {
  game.mouse.inside = false;
});

function useHint() {
  if (game.state !== 'play' || !game.diff) return;
  if (game.diff.hintsUsed >= 3) return;
  ensureAudio();
  const d = pickHint(game.diff);
  if (d) {
    game.score = Math.max(0, game.score - 50);
    playClick();
    updateHud();
  }
}

function toggleLens() {
  game.lensOn = !game.lensOn;
  if (game.lensOn && game.mouse.inside) game.lensPos = { x: game.mouse.x, y: game.mouse.y };
  updateHud();
}

el('btn-hint').addEventListener('click', useHint);
el('btn-lens').addEventListener('click', toggleLens);
el('btn-sound').addEventListener('click', () => {
  ensureAudio();
  toggleMute();
  updateHud();
});
el('btn-pause').addEventListener('click', () => {
  if (game.state === 'play') {
    game.pausedFrom = 'play';
    game.state = 'paused';
    pauseTimer(game.timer);
  } else if (game.state === 'paused') {
    doAction('resume');
  }
  updateHud();
});

document.addEventListener('keydown', (ev) => {
  if (ev.key === 'm' || ev.key === 'M') toggleLens();
  else if (ev.key === 'h' || ev.key === 'H') useHint();
  else if (ev.key === 'r' || ev.key === 'R') {
    if (game.state === 'play' || game.state === 'results' || game.state === 'timeout') startChapter(game.chapterIndex);
  } else if (ev.key === 'Escape') {
    if (game.state === 'play') {
      game.pausedFrom = 'play';
      game.state = 'paused';
      pauseTimer(game.timer);
    } else if (game.state === 'paused') doAction('resume');
  } else if (ev.key.startsWith('Arrow')) {
    ev.preventDefault();
    moveCrosshair(game.crosshair, ev.key);
  } else if (ev.key === 'Enter') {
    if (game.crosshair.visible && game.state === 'play') {
      const p = crosshairPoint(game.crosshair);
      handleCanvasClick(p.x, p.y);
    }
  }
  updateHud();
});

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  game.shot = shot;
  stageShot(game, shot, { startChapter, beginPlay, finishChapter, updateHud });
} else {
  startChapter(0);
  game.state = 'title';
  updateHud();
}

window.__game = game;
window.__startChapter = startChapter;
window.__beginPlay = beginPlay;

loop();
