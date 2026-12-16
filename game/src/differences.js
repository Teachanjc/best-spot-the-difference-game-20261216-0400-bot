export function makeDifferenceState(chapter) {
  return {
    chapter,
    found: new Set(),
    wrongMarks: [],
    clicks: 0,
    correctClicks: 0,
    hintsUsed: 0,
    hintTarget: null,
    hintUntil: 0,
  };
}

export function hitDifference(state, x, y) {
  for (const d of state.chapter.diffs) {
    if (state.found.has(d.id)) continue;
    const dx = x - d.x;
    const dy = y - d.y;
    if (dx * dx + dy * dy <= d.r * d.r) return d;
  }
  return null;
}

export function markFound(state, d) {
  state.found.add(d.id);
  state.correctClicks += 1;
  state.clicks += 1;
  return state.found.size >= state.chapter.diffs.length;
}

export function markWrong(state, x, y) {
  state.clicks += 1;
  state.wrongMarks.push({ x, y, born: Date.now() });
  if (state.wrongMarks.length > 6) state.wrongMarks.shift();
}

export function foundCount(state) {
  return state.found.size;
}

export function totalCount(state) {
  return state.chapter.diffs.length;
}

export function accuracy(state) {
  if (state.clicks === 0) return 1;
  return state.correctClicks / state.clicks;
}

export function pickHint(state) {
  const remaining = state.chapter.diffs.filter((d) => !state.found.has(d.id));
  if (remaining.length === 0) return null;
  const d = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintTarget = d;
  state.hintUntil = Date.now() + 2500;
  state.hintsUsed += 1;
  return d;
}

export function hintActive(state) {
  return state.hintTarget && Date.now() < state.hintUntil;
}

export function clearHint(state) {
  state.hintTarget = null;
}
