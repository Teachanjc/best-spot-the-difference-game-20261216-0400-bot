export function makeTimer(seconds) {
  return {
    total: seconds,
    left: seconds,
    running: false,
    lastTick: 0,
  };
}

export function startTimer(t) {
  t.running = true;
  t.lastTick = Date.now();
}

export function pauseTimer(t) {
  t.running = false;
}

export function resumeTimer(t) {
  t.running = true;
  t.lastTick = Date.now();
}

export function tickTimer(t) {
  if (!t.running) return false;
  const now = Date.now();
  const dt = (now - t.lastTick) / 1000;
  t.lastTick = now;
  t.left -= dt;
  if (t.left <= 0) {
    t.left = 0;
    t.running = false;
    return true;
  }
  return false;
}

export function penalise(t, seconds) {
  t.left = Math.max(0, t.left - seconds);
  if (t.left === 0) t.running = false;
}

export function timeBonus(t) {
  return Math.round(t.left) * 10;
}

export function timeText(t) {
  const s = Math.max(0, Math.ceil(t.left));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m + ':' + String(r).padStart(2, '0');
}

export function timeFraction(t) {
  return Math.max(0, t.left / t.total);
}

export function starsFor(found, total, acc, hints) {
  if (found < total) return 1;
  if (acc >= 0.85 && hints <= 1) return 3;
  return 2;
}
