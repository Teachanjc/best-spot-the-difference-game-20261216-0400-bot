import { PANEL_W, PANEL_H, mulberry32 } from './scenes.js';

export function water(ctx, ch) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, ch.palette.top);
  g.addColorStop(0.55, ch.palette.mid);
  g.addColorStop(1, ch.palette.bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function sandFloor(ctx, ch, h) {
  ctx.fillStyle = ch.palette.sand;
  ctx.beginPath();
  ctx.moveTo(0, PANEL_H);
  ctx.lineTo(0, PANEL_H - h);
  ctx.quadraticCurveTo(PANEL_W * 0.3, PANEL_H - h - 26, PANEL_W * 0.55, PANEL_H - h + 8);
  ctx.quadraticCurveTo(PANEL_W * 0.8, PANEL_H - h - 14, PANEL_W, PANEL_H - h + 4);
  ctx.lineTo(PANEL_W, PANEL_H);
  ctx.closePath();
  ctx.fill();
}

export function rocks(ctx, ch, rng, n) {
  ctx.fillStyle = ch.palette.rock;
  for (let i = 0; i < n; i++) {
    const x = 30 + rng() * (PANEL_W - 60);
    const y = PANEL_H - 40 - rng() * 60;
    const w = 40 + rng() * 70;
    const h = 22 + rng() * 34;
    ctx.beginPath();
    ctx.ellipse(x, y, w, h, 0, Math.PI, Math.PI * 2);
    ctx.fill();
  }
}

export function fish(ctx, x, y, s, color, flip) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -s : s, s);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-22, 0);
  ctx.lineTo(-36, -11);
  ctx.lineTo(-36, 11);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#101418';
  ctx.beginPath();
  ctx.arc(14, -3, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function bubble(ctx, x, y, r) {
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath();
  ctx.arc(x - r * 0.3, y - r * 0.3, r * 0.28, 0, Math.PI * 2);
  ctx.fill();
}

export function bubbleTrail(ctx, x, y, n, rng) {
  for (let i = 0; i < n; i++) {
    bubble(ctx, x + (rng() - 0.5) * 22, y - i * 20 - rng() * 8, 4 + rng() * 7);
  }
}

export function coralBranch(ctx, x, y, h, color, lean) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + lean, y - h * 0.55, x + lean * 1.6, y - h);
  ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x + lean * 0.7, y - h * 0.45);
  ctx.quadraticCurveTo(x + lean * 1.4, y - h * 0.7, x + lean * 2.1, y - h * 0.85);
  ctx.stroke();
}

export function kelpBlade(ctx, x, y, h, lean, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x - lean, y - h * 0.3, x + lean, y - h * 0.65, x + lean * 0.4, y - h);
  ctx.stroke();
}

export function starfish(ctx, x, y, s, color, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(s, s);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    const a2 = a + Math.PI / 5;
    ctx.lineTo(Math.cos(a) * 20, Math.sin(a) * 20);
    ctx.lineTo(Math.cos(a2) * 8, Math.sin(a2) * 8);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function jelly(ctx, x, y, r, color, tentacles) {
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.9;
  ctx.beginPath();
  ctx.arc(x, y, r, Math.PI, 0);
  ctx.quadraticCurveTo(x + r, y + r * 0.5, x + r * 0.7, y + r * 0.4);
  ctx.quadraticCurveTo(x, y + r * 0.8, x - r * 0.7, y + r * 0.4);
  ctx.quadraticCurveTo(x - r, y + r * 0.5, x - r, y);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.4;
  for (let i = 0; i < tentacles; i++) {
    const tx = x - r * 0.7 + (i / Math.max(1, tentacles - 1)) * r * 1.4;
    ctx.beginPath();
    ctx.moveTo(tx, y + r * 0.35);
    ctx.quadraticCurveTo(tx + 8, y + r * 1.1, tx - 6, y + r * 1.7);
    ctx.stroke();
  }
}

export function seahorse(ctx, x, y, s, color, flip) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -s : s, s);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(-5, 8, 12, 24, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, 34);
  ctx.quadraticCurveTo(-14, 10, -4, -12);
  ctx.quadraticCurveTo(2, -26, 12, -30);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(16, -32, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(24, -34);
  ctx.lineTo(34, -30);
  ctx.lineTo(24, -28);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#101418';
  ctx.beginPath();
  ctx.arc(18, -34, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-12 + i * 3, -6 + i * 12);
    ctx.lineTo(2 - i * 2, -4 + i * 12);
    ctx.stroke();
  }
  ctx.restore();
}

export function penguin(ctx, x, y, s, flip, beak) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -s : s, s);
  ctx.fillStyle = '#1c2733';
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f4f7f8';
  ctx.beginPath();
  ctx.ellipse(0, 8, 17, 24, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c2733';
  ctx.beginPath();
  ctx.arc(0, -34, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = beak;
  ctx.beginPath();
  ctx.moveTo(0, -32);
  ctx.lineTo(14, -28);
  ctx.lineTo(0, -24);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#101418';
  ctx.beginPath();
  ctx.arc(6, -38, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1c2733';
  ctx.beginPath();
  ctx.ellipse(-26, 2, 7, 18, 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function turtle(ctx, x, y, s, color, flip, pattern) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -s : s, s);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, 52, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = pattern;
  ctx.lineWidth = 2.4;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.arc(i * 22, 0, 13, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(56, -6, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#101418';
  ctx.beginPath();
  ctx.arc(60, -9, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  for (const [fx, fy] of [[-30, 22], [30, 22], [-44, -14], [40, -16]]) {
    ctx.beginPath();
    ctx.moveTo(fx * 0.6, fy * 0.5);
    ctx.lineTo(fx, fy);
    ctx.stroke();
  }
  ctx.restore();
}

export function octopus(ctx, x, y, s, color, curl, lookLeft) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, -18, 34, Math.PI, 0);
  ctx.quadraticCurveTo(34, 6, 26, 10);
  ctx.lineTo(-26, 10);
  ctx.quadraticCurveTo(-34, 6, -34, -18);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const ax = -28 + i * 14;
    const dir = curl === i ? -1 : 1;
    ctx.beginPath();
    ctx.moveTo(ax, 8);
    ctx.quadraticCurveTo(ax + dir * 10, 34, ax + dir * 22, 52);
    ctx.stroke();
  }
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(lookLeft ? -14 : -12, -26, 8, 0, Math.PI * 2);
  ctx.arc(12, -26, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#101418';
  ctx.beginPath();
  ctx.arc(lookLeft ? -17 : -9, -26, 3.4, 0, Math.PI * 2);
  ctx.arc(lookLeft ? 9 : 15, -26, 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function whale(ctx, x, y, s, color, flip, eyeR) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -s : s, s);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, 150, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-140, -6);
  ctx.quadraticCurveTo(-185, -34, -168, -52);
  ctx.quadraticCurveTo(-152, -30, -138, -22);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#dfe9f2';
  ctx.beginPath();
  ctx.ellipse(10, 26, 110, 22, 0, 0, Math.PI);
  ctx.fill();
  ctx.fillStyle = '#101418';
  ctx.beginPath();
  ctx.arc(108, -12, eyeR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(60, -44);
  ctx.quadraticCurveTo(66, -58, 74, -62);
  ctx.stroke();
  ctx.restore();
}

export function otter(ctx, x, y, s, color, flip, tailUp) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -s : s, s);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, 46, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(44, -16, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8dcc8';
  ctx.beginPath();
  ctx.ellipse(48, -8, 10, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#101418';
  ctx.beginPath();
  ctx.arc(50, -20, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-42, 4);
  ctx.quadraticCurveTo(-62, tailUp ? -26 : 14, -72, tailUp ? -30 : 22);
  ctx.stroke();
  ctx.restore();
}

export function lightRays(ctx, rng, color, n) {
  ctx.save();
  ctx.globalAlpha = 0.14;
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) {
    const x = rng() * PANEL_W;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 60, 0);
    ctx.lineTo(x + 130, PANEL_H);
    ctx.lineTo(x + 40, PANEL_H);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function paintChapter(ctx, ch, mod) {
  const rng = mulberry32(ch.seed);
  const d = (id) => ch.diffs.find((x) => x.id === id);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, PANEL_W, PANEL_H);
  ctx.clip();
  water(ctx, ch);
  if (ch.id === 1) {
    lightRays(ctx, rng, '#fff6c9', 4);
    sandFloor(ctx, ch, 90);
    coralBranch(ctx, 70, 540, 150, '#ff6b5e', 26);
    coralBranch(ctx, 120, 545, 110, '#ff8f6b', -20);
    coralBranch(ctx, 540, 545, 130, mod.has('d2') ? '#7fb3ff' : '#ff6b5e', 18);
    coralBranch(ctx, 500, 548, 90, '#e85d75', -14);
    starfish(ctx, mod.has('d4') ? 360 : 300, 480, 1, '#ffb347', 0.4);
    fish(ctx, 240, 220, 1, '#ffb347', false);
    fish(ctx, 380, 300, 0.8, '#5ec8e8', true);
    if (!mod.has('d1')) fish(ctx, 150, 180, 1.1, '#ff7f2a', false);
    if (mod.has('d3')) { bubble(ctx, 505, 115, 9); bubble(ctx, 535, 145, 7); bubble(ctx, 520, 130, 5); }
    bubbleTrail(ctx, 90, 300, 3, rng);
    for (let i = 0; i < (mod.has('d5') ? 3 : 2); i++) {
      ctx.fillStyle = '#e85d75';
      ctx.beginPath();
      ctx.ellipse(80 + i * 26, 430, 12, 26, 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    rocks(ctx, ch, rng, 3);
  } else if (ch.id === 2) {
    lightRays(ctx, rng, '#d8ffe9', 5);
    sandFloor(ctx, ch, 70);
    kelpBlade(ctx, 90, 560, 300, 40, '#1f7a4d');
    kelpBlade(ctx, 150, 560, 380, -30, '#2a9d63');
    kelpBlade(ctx, mod.has('d1') ? 260 : 210, 560, 340, mod.has('d1') ? -46 : 44, '#1f7a4d');
    kelpBlade(ctx, 300, 560, 300, 30, '#2a9d63');
    kelpBlade(ctx, 420, 560, 360, -36, '#1f7a4d');
    kelpBlade(ctx, 540, 560, 320, 28, '#2a9d63');
    fish(ctx, 350, 150, 0.9, '#ffd166', false);
    if (!mod.has('d4')) fish(ctx, 350, 150, 0.6, '#8ecae6', true);
    ctx.fillStyle = '#c96f4a';
    ctx.beginPath();
    ctx.ellipse(mod.has('d2') ? 530 : 480, 470, 16, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = mod.has('d3') ? '#ffd166' : '#fff6c9';
    ctx.beginPath();
    ctx.ellipse(120, 300, 18, 34, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2e6c9';
    ctx.beginPath();
    ctx.arc(540, 330, mod.has('d5') ? 26 : 13, 0, Math.PI * 2);
    ctx.fill();
    bubbleTrail(ctx, 480, 240, 3, rng);
    rocks(ctx, ch, rng, 3);
  } else if (ch.id === 3) {
    sandFloor(ctx, ch, 60);
    jelly(ctx, 180, 200, 42, mod.has('d1') ? '#ff7fb0' : '#7fd4ff', 6);
    jelly(ctx, 420, 260, 36, '#b78cff', mod.has('d2') ? 8 : 7);
    if (!mod.has('d3')) jelly(ctx, 520, 430, 30, '#7fd4ff', 5);
    jelly(ctx, 300, 110, mod.has('d6') ? 22 : 34, '#ff9de2', 6);
    ctx.strokeStyle = 'rgba(190,220,255,0.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(90, 430);
    ctx.quadraticCurveTo(130, 400, 150, 380);
    ctx.stroke();
    if (mod.has('d4')) {
      ctx.beginPath();
      ctx.moveTo(70, 450);
      ctx.quadraticCurveTo(110, 420, 130, 400);
      ctx.stroke();
    }
    ctx.fillStyle = mod.has('d5') ? '#ff9de2' : '#7fd4ff';
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.ellipse(330, 520, 130, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.beginPath();
      ctx.arc(rng() * PANEL_W, rng() * PANEL_H, 1.6 + rng() * 2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (ch.id === 4) {
    lightRays(ctx, rng, '#fff6c9', 4);
    sandFloor(ctx, ch, 80);
    coralBranch(ctx, 90, 545, 120, '#e85d75', 20);
    coralBranch(ctx, 540, 545, 100, '#ff8f6b', -16);
    seahorse(ctx, 200, 260, 1, '#e8a34c', mod.has('d1'));
    seahorse(ctx, 380, 300, 0.9, '#d97b6c', false);
    if (mod.has('d3')) seahorse(ctx, 500, 200, 0.45, '#e8a34c', true);
    if (!mod.has('d4')) coralBranch(ctx, 120, 480, 60, '#ff6b5e', 10);
    ctx.fillStyle = mod.has('d5') ? '#e89bb0' : ch.palette.sand;
    ctx.beginPath();
    ctx.ellipse(300, 480, 46, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2e6c9';
    ctx.beginPath();
    ctx.arc(mod.has('d6') ? 500 : 460, 450, 12, 0, Math.PI * 2);
    ctx.fill();
    bubbleTrail(ctx, 200, 180, 3, rng);
    bubbleTrail(ctx, 420, 220, 2, rng);
    rocks(ctx, ch, rng, 2);
  } else if (ch.id === 5) {
    lightRays(ctx, rng, '#fff6c9', 3);
    sandFloor(ctx, ch, 80);
    ctx.fillStyle = '#5a4632';
    ctx.beginPath();
    ctx.moveTo(140, 480);
    ctx.lineTo(180, 240);
    ctx.lineTo(380, 240);
    ctx.lineTo(420, 480);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#6b543d';
    ctx.fillRect(170, 300, 220, 14);
    if (!mod.has('d1')) ctx.fillRect(210, 340, 60, 12);
    ctx.fillStyle = '#3d2f22';
    ctx.beginPath();
    ctx.arc(520, 250, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0e2a33';
    ctx.beginPath();
    ctx.arc(520, 250, 18, 0, Math.PI * 2);
    ctx.fill();
    if (!mod.has('d4')) {
      ctx.strokeStyle = '#4ecdc4';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(512, 250);
      ctx.quadraticCurveTo(524, 232, 536, 246);
      ctx.stroke();
    }
    ctx.strokeStyle = '#8a6d3b';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(280, 240);
    ctx.lineTo(280, 120);
    ctx.stroke();
    ctx.fillStyle = mod.has('d3') ? '#e63946' : '#f4d35e';
    ctx.beginPath();
    ctx.moveTo(280, 120);
    ctx.lineTo(340, 135);
    ctx.lineTo(280, 150);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#8a6d3b';
    ctx.fillRect(390, 460, 70, 46);
    ctx.fillStyle = '#f4d35e';
    for (let i = 0; i < (mod.has('d5') ? 9 : 8); i++) {
      ctx.beginPath();
      ctx.arc(400 + (i % 4) * 14, 452 - Math.floor(i / 4) * 10, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    if (mod.has('d2')) {
      for (let i = 0; i < 6; i++) {
        ctx.beginPath();
        ctx.arc(430 + i * 12, 505 - (i % 2) * 8, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.fillStyle = '#c9a86a';
    ctx.beginPath();
    ctx.arc(350, 120, mod.has('d6') ? 30 : 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a6d3b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(350, 120, mod.has('d6') ? 30 : 16, 0.3, Math.PI * 1.4);
    ctx.stroke();
    fish(ctx, 120, 200, 0.9, '#ffd166', false);
    bubbleTrail(ctx, 520, 200, 2, rng);
  } else if (ch.id === 6) {
    sandFloor(ctx, ch, 110);
    ctx.fillStyle = '#2a9d8f';
    ctx.globalAlpha = 0.5;
    ctx.fillRect(0, 0, PANEL_W, 150);
    ctx.globalAlpha = 1;
    starfish(ctx, 150, 300, 1, '#ff7f50', 0.3);
    if (mod.has('d1')) {
      ctx.fillStyle = '#ff7f50';
      ctx.beginPath();
      ctx.moveTo(150, 300);
      ctx.lineTo(150, 262);
      ctx.lineTo(164, 292);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#f2e6c9';
    ctx.save();
    ctx.translate(400, 350);
    ctx.rotate(mod.has('d2') ? Math.PI : 0);
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = mod.has('d3') ? '#7fd4ff' : '#57c4ad';
    ctx.beginPath();
    ctx.ellipse(300, 520, 150, 40, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c96f4a';
    ctx.beginPath();
    ctx.ellipse(mod.has('d4') ? 560 : 520, 220, 15, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    if (!mod.has('d5')) {
      ctx.fillStyle = '#e85d75';
      ctx.beginPath();
      ctx.arc(90, 180, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#e85d75';
      ctx.lineWidth = 3;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(90 + Math.cos(a) * 16, 180 + Math.sin(a) * 16);
        ctx.lineTo(90 + Math.cos(a) * 30, 180 + Math.sin(a) * 30);
        ctx.stroke();
      }
    }
    ctx.fillStyle = '#8d8578';
    for (let i = 0; i < (mod.has('d6') ? 4 : 3); i++) {
      ctx.beginPath();
      ctx.ellipse(230 + i * 14, 430 - i * 10, 12, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#c96f4a';
    ctx.beginPath();
    ctx.ellipse(470, 480, mod.has('d7') ? 26 : 14, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    bubbleTrail(ctx, 300, 300, 2, rng);
  } else if (ch.id === 7) {
    ctx.fillStyle = '#dfeef5';
    ctx.fillRect(0, 0, PANEL_W, PANEL_H);
    ctx.fillStyle = '#b8d4e2';
    ctx.beginPath();
    ctx.moveTo(0, 120);
    ctx.quadraticCurveTo(200, 60, 420, 110);
    ctx.quadraticCurveTo(540, 140, 620, 100);
    ctx.lineTo(620, 0);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#9aa5ad';
    ctx.beginPath();
    ctx.moveTo(0, PANEL_H);
    ctx.lineTo(0, 460);
    ctx.quadraticCurveTo(300, 420, 620, 470);
    ctx.lineTo(620, PANEL_H);
    ctx.closePath();
    ctx.fill();
    penguin(ctx, 200, 240, 1, false, mod.has('d1') ? '#ff7f2a' : '#f4d35e');
    penguin(ctx, 380, 280, 1.1, true, '#f4d35e');
    if (mod.has('d2')) {
      ctx.strokeStyle = '#1c2733';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(410, 270);
      ctx.lineTo(430, 220);
      ctx.stroke();
    }
    if (mod.has('d3')) fish(ctx, 512, 292, 0.55, '#8ecae6', false);
    if (!mod.has('d4')) {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(120, 450, 46, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#f2e6c9';
    ctx.beginPath();
    ctx.ellipse(300, 420, mod.has('d5') ? 26 : 15, mod.has('d5') ? 32 : 19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8d8578';
    ctx.beginPath();
    ctx.ellipse(mod.has('d6') ? 490 : 450, 480, 12, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    penguin(ctx, 90, 180, 0.55, false, '#f4d35e');
    if (mod.has('d7')) penguin(ctx, 130, 200, 0.45, true, '#f4d35e');
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.arc(rng() * PANEL_W, rng() * 200, 2 + rng() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (ch.id === 8) {
    lightRays(ctx, rng, '#d8ffe9', 4);
    sandFloor(ctx, ch, 80);
    turtle(ctx, 220, 300, 1, '#3f8f4f', false, mod.has('d1') ? '#ffd166' : '#2a5d3a');
    turtle(ctx, 480, 420, 0.7, '#4a9d5f', true, '#2a5d3a');
    ctx.fillStyle = '#8ecae6';
    ctx.beginPath();
    ctx.ellipse(450, 200, 60, 16, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1c2733';
    for (let i = 0; i < (mod.has('d2') ? 8 : 5); i++) {
      ctx.beginPath();
      ctx.arc(420 + i * 12, 196 + (i % 2) * 8, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    if (mod.has('d3')) fish(ctx, 520, 420, 0.6, '#8ecae6', false);
    if (!mod.has('d4')) bubbleTrail(ctx, 110, 480, 3, rng);
    coralBranch(ctx, 330, 545, 110, mod.has('d5') ? '#b78cff' : '#ff6b5e', 18);
    ctx.fillStyle = '#f2e6c9';
    ctx.beginPath();
    ctx.arc(mod.has('d6') ? 520 : 480, 350, 11, 0, Math.PI * 2);
    ctx.fill();
    turtle(ctx, mod.has('d7') ? 200 : 160, 130, 0.45, '#3f8f4f', false, '#2a5d3a');
    bubbleTrail(ctx, 300, 200, 2, rng);
    rocks(ctx, ch, rng, 2);
  } else if (ch.id === 9) {
    sandFloor(ctx, ch, 70);
    ctx.fillStyle = '#5a4a6b';
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.ellipse(120 + i * 130, 520, 40, 22, 0, Math.PI, Math.PI * 2);
      ctx.fill();
    }
    octopus(ctx, 300, 280, 1, '#b678d8', mod.has('d1') ? 2 : 0, mod.has('d3'));
    ctx.fillStyle = '#c9a86a';
    ctx.beginPath();
    ctx.arc(500, 200, 18, 0, Math.PI * 2);
    ctx.fill();
    if (!mod.has('d2')) {
      ctx.fillStyle = '#8a6d3b';
      ctx.beginPath();
      ctx.ellipse(500, 184, 22, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    if (mod.has('d4')) {
      ctx.fillStyle = 'rgba(40,30,60,0.85)';
      ctx.beginPath();
      ctx.ellipse(430, 430, 40, 26, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = mod.has('d5') ? '#4ecdc4' : '#f2e6c9';
    ctx.beginPath();
    ctx.arc(120, 380, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c9a86a';
    for (let i = 0; i < (mod.has('d6') ? 4 : 3); i++) {
      ctx.beginPath();
      ctx.arc(520 + i * 6, 330 - i * 26, 12, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#f2e6c9';
    ctx.beginPath();
    ctx.arc(90, 200, mod.has('d7') ? 24 : 12, 0, Math.PI * 2);
    ctx.fill();
    starfish(ctx, mod.has('d8') ? 430 : 380, 500, 0.9, '#ff7f50', 0.2);
    bubbleTrail(ctx, 300, 160, 3, rng);
  } else if (ch.id === 10) {
    ctx.fillStyle = '#0a1428';
    ctx.beginPath();
    ctx.ellipse(200, 450, 70, 30, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#16233a';
    ctx.beginPath();
    ctx.ellipse(480, 500, 90, 36, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#22314f';
    ctx.beginPath();
    ctx.ellipse(90, 520, 50, 22, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1c2a44';
    ctx.beginPath();
    ctx.arc(200, 450, mod.has('d6') ? 34 : 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a6d8f';
    ctx.beginPath();
    ctx.ellipse(310, 200, 46, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = mod.has('d1') ? '#7dff9e' : '#ffd166';
    ctx.beginPath();
    ctx.arc(310, 168, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = mod.has('d1') ? '#7dff9e' : '#ffd166';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(310, 190);
    ctx.quadraticCurveTo(310, 178, 310, 170);
    ctx.stroke();
    ctx.fillStyle = '#fff';
    for (let i = 0; i < (mod.has('d2') ? 6 : 5); i++) {
      ctx.beginPath();
      ctx.moveTo(330 + i * 8, 214);
      ctx.lineTo(334 + i * 8, 226);
      ctx.lineTo(338 + i * 8, 214);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#7fd4ff';
    const dots = mod.has('d3') ? [[470, 330], [500, 360], [460, 380], [520, 340]] : [[480, 350], [500, 330], [460, 360], [510, 380]];
    for (const [dx, dy] of dots) {
      ctx.beginPath();
      ctx.arc(dx, dy, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!mod.has('d4')) fish(ctx, 120, 300, 0.7, '#5a7ba6', false);
    if (mod.has('d5')) {
      ctx.fillStyle = '#ff9de2';
      ctx.beginPath();
      ctx.arc(540, 150, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = mod.has('d7') ? '#7fd4ff' : '#2a4a6b';
    ctx.beginPath();
    ctx.ellipse(90, 150, 30, 10, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d8d3c3';
    ctx.beginPath();
    ctx.ellipse(mod.has('d8') ? 460 : 420, 480, 22, 7, 0.3, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.beginPath();
      ctx.arc(rng() * PANEL_W, rng() * PANEL_H, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (ch.id === 11) {
    lightRays(ctx, rng, '#d8ffe9', 3);
    sandFloor(ctx, ch, 90);
    ctx.fillStyle = '#5a7a8a';
    ctx.beginPath();
    ctx.ellipse(310, 300, 220, 90, 0, 0, Math.PI * 2);
    ctx.fill();
    otter(ctx, 330, 220, 1, mod.has('d5') ? '#a85f2a' : '#7a5230', false, mod.has('d8'));
    otter(ctx, 180, 380, 0.8, '#7a5230', true, false);
    ctx.fillStyle = '#8d8578';
    for (let i = 0; i < (mod.has('d1') ? 5 : 4); i++) {
      ctx.beginPath();
      ctx.ellipse(200, 450 - i * 12, 16 - i, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    if (mod.has('d2')) {
      ctx.strokeStyle = 'rgba(255,255,255,0.8)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.arc(450, 300, 8 + i * 7, 0.2, Math.PI - 0.4);
        ctx.stroke();
      }
    }
    ctx.strokeStyle = '#7a5230';
    ctx.lineWidth = 2;
    if (!mod.has('d3')) {
      ctx.beginPath();
      ctx.moveTo(368, 206);
      ctx.lineTo(386, 200);
      ctx.moveTo(368, 212);
      ctx.lineTo(386, 216);
      ctx.stroke();
    }
    ctx.fillStyle = '#4a9d5f';
    ctx.save();
    ctx.translate(mod.has('d4') ? 160 : 120, 300);
    ctx.rotate(0.5);
    ctx.beginPath();
    ctx.ellipse(0, 0, 18, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    if (mod.has('d6')) {
      ctx.fillStyle = '#f2e6c9';
      ctx.beginPath();
      ctx.arc(300, 380, 12, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#8d8578';
    ctx.beginPath();
    ctx.ellipse(90, 480, mod.has('d7') ? 30 : 16, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    bubbleTrail(ctx, 330, 140, 2, rng);
  } else {
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for (let i = 0; i < 40; i++) {
      ctx.beginPath();
      ctx.arc(rng() * PANEL_W, rng() * 260, 1.2 + rng() * 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = mod.has('d4') ? '#ffd166' : '#cfe4ff';
    ctx.beginPath();
    ctx.ellipse(110, 130, 34, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    whale(ctx, 300, 300, 1, '#5a7ba6', false, mod.has('d6') ? 9 : 5);
    if (mod.has('d3')) whale(ctx, 520, 420, 0.45, '#7a9bc6', false, 4);
    if (mod.has('d1')) {
      ctx.fillStyle = '#d8d3c3';
      for (const [bx, by] of [[200, 380], [214, 372], [188, 368]]) {
        ctx.beginPath();
        ctx.arc(bx, by, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.fillStyle = '#ffd166';
    const stars = mod.has('d2') ? [[450, 140], [470, 110], [430, 100], [490, 160]] : [[450, 140], [470, 120], [430, 110], [500, 150]];
    for (const [sx, sy] of stars) {
      ctx.beginPath();
      ctx.arc(sx, sy, 3.4, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!mod.has('d5')) bubbleTrail(ctx, 350, 480, 3, rng);
    starfish(ctx, mod.has('d7') ? 140 : 90, 420, 0.9, '#ff7f50', 0.1);
    fish(ctx, 560, 260, 0.7, '#8ecae6', true);
    if (mod.has('d8')) fish(ctx, 600, 230, 0.5, '#8ecae6', false);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.beginPath();
    ctx.ellipse(310, 540, 200, 24, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawRing(ctx, x, y, r, pulse) {
  ctx.save();
  ctx.strokeStyle = '#ffd166';
  ctx.lineWidth = 4;
  ctx.shadowColor = '#ffd166';
  ctx.shadowBlur = pulse ? 14 : 8;
  ctx.beginPath();
  ctx.arc(x, y, r + (pulse ? 3 : 0), 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

export function drawWrong(ctx, x, y, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = '#c8ccd2';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x - 12, y - 12);
  ctx.lineTo(x + 12, y + 12);
  ctx.moveTo(x + 12, y - 12);
  ctx.lineTo(x - 12, y + 12);
  ctx.stroke();
  ctx.restore();
}

export function drawHintGlow(ctx, x, y, r, phase) {
  ctx.save();
  ctx.globalAlpha = 0.5 + 0.25 * Math.sin(phase);
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.arc(x, y, r + 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 0.9;
  ctx.strokeStyle = '#fff2b0';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, r + 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
