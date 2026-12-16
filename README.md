[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Teachanjc/best-spot-the-difference-game-20261216-0400-bot/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/Teachanjc/best-spot-the-difference-game-20261216-0400-bot/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

# The Midnight Aquarium — Spot the Difference Beneath the Glass

A spot-the-difference game set in a midnight aquarium. Twelve tanks, one per
chapter, each a different marine habitat drawn entirely in code. Two
near-identical panels sit side by side; ring every difference before the tank
lights dim.

[Play the bounty entry](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

## How to play

- Click (or tap) a difference on either panel. A gold ring marks it on both
  panels, with a chime and a ripple. Wrong clicks cost 5 seconds.
- Found counter, chapter progress across all 12 tanks, score, and a draining
  light-bar timer are always on screen.
- Hint button (or H): pulses the region of one unfound difference, 3 per
  chapter, 50 points each. Hints never auto-solve.
- Magnifier button (or hold M): a lens follows the cursor and zooms the panel
  under it 2x.
- Keyboard: arrow keys move a crosshair, Enter confirms a find, R restarts the
  chapter, Esc pauses.
- Sound is synthesised with WebAudio only: chime on a find, thunk on a miss,
  bubble arpeggio on a chapter clear. Mute toggle on screen.
- 150 seconds per chapter. Time left converts to bonus points. Running out
  dims the lights: retry the tank or move on with a lower star rating.
- Results after each chapter: differences found, time used, accuracy, hints
  used, stars (1–3), points. A finale panel follows tank 12.

## The twelve tanks

1. Coral Reef Dawn (5) · 2. Kelp Forest (5) · 3. Jellyfish Hall (6) ·
4. Seahorse Garden (6) · 5. Shipwreck Cove (6) · 6. Tide Pool (7) ·
7. Penguin Rock (7) · 8. Turtle Lagoon (7) · 9. Octopus Den (8) ·
10. Deep Trench (8) · 11. Otter Creek (8) · 12. Midnight Whale Hall (8)

Differences mix colour changes, missing and added objects, moves, size
changes, count changes, flips, and pattern changes. Every one is findable by
looking; none needs the magnifier. Each chapter renders deterministically from
its own seed, so replays match.

## Run it locally

```
node serve.ts
```

Then open http://localhost:8080 in a desktop browser.

## Layout

```
game/index.html        page shell, canvas, HUD, buttons
game/src/scenes.js     the 12 chapter definitions and difference lists
game/src/render.js     draws a panel: habitat, creatures, rings, lens
game/src/differences.js  hit-testing, found state, hints
game/src/timer.js      countdown, light bar, bonus, stars
game/src/audio.js      WebAudio synth: chime, thunk, arpeggio, mute
game/src/input.js      mouse and keyboard input, magnifier, crosshair
game/src/main.js       state machine: title, intro, play, results, finale
game/src/shots.js      screenshot states (?shot=start|play|play2|end)
main.ts                copies game/ and screenshots/ to /output, writes dossier.json
serve.ts               local static server for play-testing
vendor/makefun-game.ts kit library, unchanged
```

All art is drawn in code. No network, no audio files, no external assets.

## License

MIT. See LICENSE.
