import { markFound } from './differences.js';

export function stageShot(game, shot, hooks) {
  const { startChapter, beginPlay, finishChapter, updateHud } = hooks;
  if (shot === 'start') {
    startChapter(0);
    game.state = 'title';
  } else if (shot === 'play') {
    startChapter(3);
    beginPlay();
    const ch = game.diff.chapter;
    for (const id of ['d1', 'd2', 'd3']) {
      const d = ch.diffs.find((x) => x.id === id);
      if (d) markFound(game.diff, d);
    }
    game.score = 300;
    game.timer.left = 118;
  } else if (shot === 'play2') {
    startChapter(8);
    beginPlay();
    const ch = game.diff.chapter;
    for (const id of ['d1', 'd4']) {
      const d = ch.diffs.find((x) => x.id === id);
      if (d) markFound(game.diff, d);
    }
    game.score = 200;
    game.timer.left = 84;
    game.lensOn = true;
    game.lensPos = { x: 950, y: 300 };
    const target = ch.diffs.find((x) => x.id === 'd6');
    if (target) {
      game.diff.hintTarget = target;
      game.diff.hintUntil = Date.now() + 600000;
      game.diff.hintsUsed = 1;
    }
  } else if (shot === 'end') {
    startChapter(4);
    beginPlay();
    const ch = game.diff.chapter;
    for (const d of ch.diffs) markFound(game.diff, d);
    game.score = 600;
    game.timer.left = 61;
    game.diff.clicks = 7;
    game.diff.correctClicks = 6;
    finishChapter(false);
  } else {
    startChapter(0);
    game.state = 'title';
  }
  updateHud();
}
