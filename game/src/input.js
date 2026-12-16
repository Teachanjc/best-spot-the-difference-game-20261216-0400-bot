import { PANEL_W, PANEL_H } from './scenes.js';

export const PANEL_GAP = 20;
export const PANEL_TOP = 20;
export const PANEL_LEFT_X = 10;
export const PANEL_RIGHT_X = PANEL_LEFT_X + PANEL_W + PANEL_GAP;

export function panelAt(px, py) {
  if (py < PANEL_TOP || py > PANEL_TOP + PANEL_H) return null;
  if (px >= PANEL_LEFT_X && px <= PANEL_LEFT_X + PANEL_W) {
    return { side: 'left', x: px - PANEL_LEFT_X, y: py - PANEL_TOP };
  }
  if (px >= PANEL_RIGHT_X && px <= PANEL_RIGHT_X + PANEL_W) {
    return { side: 'right', x: px - PANEL_RIGHT_X, y: py - PANEL_TOP };
  }
  return null;
}

export function canvasPoint(canvas, ev) {
  const rect = canvas.getBoundingClientRect();
  const sx = canvas.width / rect.width;
  const sy = canvas.height / rect.height;
  return {
    x: (ev.clientX - rect.left) * sx,
    y: (ev.clientY - rect.top) * sy,
  };
}

export function makeCrosshair() {
  return { x: PANEL_W / 2, y: PANEL_H / 2, side: 'left', visible: false };
}

export function moveCrosshair(c, key) {
  const step = 24;
  c.visible = true;
  if (key === 'ArrowLeft') {
    if (c.x - step < 0 && c.side === 'right') { c.side = 'left'; c.x = PANEL_W - step; }
    else c.x = Math.max(0, c.x - step);
  } else if (key === 'ArrowRight') {
    if (c.x + step > PANEL_W && c.side === 'left') { c.side = 'right'; c.x = step; }
    else c.x = Math.min(PANEL_W, c.x + step);
  } else if (key === 'ArrowUp') {
    c.y = Math.max(0, c.y - step);
  } else if (key === 'ArrowDown') {
    c.y = Math.min(PANEL_H, c.y + step);
  }
  return c;
}

export function crosshairPoint(c) {
  const baseX = c.side === 'left' ? PANEL_LEFT_X : PANEL_RIGHT_X;
  return { x: baseX + c.x, y: PANEL_TOP + c.y, side: c.side, px: c.x, py: c.y };
}
