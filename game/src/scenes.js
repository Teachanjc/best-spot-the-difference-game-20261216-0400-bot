export const PANEL_W = 620;
export const PANEL_H = 600;
export const CHAPTER_TIME = 150;

function diff(id, type, x, y, r, note) {
  return { id, type, x, y, r, note };
}

export const CHAPTERS = [
  {
    id: 1,
    name: 'Coral Reef Dawn',
    sub: 'Tank 1 of 12',
    seed: 101,
    total: 5,
    palette: { top: '#1d7fb8', mid: '#2fa8c9', bottom: '#0b3d5c', sand: '#e8d29a', rock: '#7a6a58' },
    diffs: [
      diff('d1', 'missing', 150, 180, 34, 'clownfish gone'),
      diff('d2', 'colour', 430, 420, 40, 'coral changed colour'),
      diff('d3', 'added', 520, 130, 30, 'extra bubble cluster'),
      diff('d4', 'moved', 300, 480, 36, 'starfish moved'),
      diff('d5', 'count', 90, 420, 32, 'one more sea fan'),
    ],
  },
  {
    id: 2,
    name: 'Kelp Forest',
    sub: 'Tank 2 of 12',
    seed: 202,
    total: 5,
    palette: { top: '#0f5f4a', mid: '#1a8a6d', bottom: '#062e26', sand: '#c9b183', rock: '#5d6b5a' },
    diffs: [
      diff('d1', 'orientation', 210, 220, 36, 'kelp blade bent the other way'),
      diff('d2', 'moved', 480, 470, 32, 'small crab moved'),
      diff('d3', 'colour', 120, 300, 34, 'light ray shifted colour'),
      diff('d4', 'missing', 350, 150, 30, 'tiny fish missing'),
      diff('d5', 'size', 540, 330, 36, 'shell much bigger'),
    ],
  },
  {
    id: 3,
    name: 'Jellyfish Hall',
    sub: 'Tank 3 of 12',
    seed: 303,
    total: 6,
    palette: { top: '#120a2e', mid: '#2a1656', bottom: '#070213', sand: '#3a2f5e', rock: '#241a3d' },
    diffs: [
      diff('d1', 'colour', 180, 200, 40, 'jelly glow turned pink'),
      diff('d2', 'count', 420, 260, 34, 'one extra tentacle'),
      diff('d3', 'missing', 520, 430, 34, 'a jelly missing'),
      diff('d4', 'added', 90, 430, 30, 'new drifting particle trail'),
      diff('d5', 'colour', 330, 430, 30, 'floor glow changed'),
      diff('d6', 'size', 300, 110, 32, 'top jelly much smaller'),
    ],
  },
  {
    id: 4,
    name: 'Seahorse Garden',
    sub: 'Tank 4 of 12',
    seed: 404,
    total: 6,
    palette: { top: '#0e6e8a', mid: '#27a3b8', bottom: '#083a4d', sand: '#e3cfa0', rock: '#8a7a66' },
    diffs: [
      diff('d1', 'orientation', 200, 260, 36, 'seahorse curls the other way'),
      diff('d2', 'pattern', 380, 300, 34, 'belly stripes doubled'),
      diff('d3', 'added', 500, 200, 30, 'baby seahorse appeared'),
      diff('d4', 'missing', 120, 450, 32, 'coral sprig gone'),
      diff('d5', 'colour', 300, 480, 34, 'sand patch turned rose'),
      diff('d6', 'moved', 460, 450, 32, 'shell moved right'),
    ],
  },
  {
    id: 5,
    name: 'Shipwreck Cove',
    sub: 'Tank 5 of 12',
    seed: 505,
    total: 6,
    palette: { top: '#155e75', mid: '#1f7d8f', bottom: '#0a3040', sand: '#d9c48f', rock: '#6b5b49' },
    diffs: [
      diff('d1', 'missing', 250, 300, 36, 'a hull plank missing'),
      diff('d2', 'added', 430, 480, 34, 'coin spill added'),
      diff('d3', 'colour', 180, 170, 32, 'flag turned red'),
      diff('d4', 'missing', 520, 250, 34, 'porthole eel gone'),
      diff('d5', 'count', 90, 380, 30, 'one more gold coin'),
      diff('d6', 'size', 350, 120, 32, 'anchor much bigger'),
    ],
  },
  {
    id: 6,
    name: 'Tide Pool',
    sub: 'Tank 6 of 12',
    seed: 606,
    total: 7,
    palette: { top: '#2a9d8f', mid: '#57c4ad', bottom: '#14524a', sand: '#e6d3a3', rock: '#8d8578' },
    diffs: [
      diff('d1', 'count', 150, 300, 34, 'starfish has six arms'),
      diff('d2', 'orientation', 400, 350, 34, 'shell flipped over'),
      diff('d3', 'colour', 300, 520, 36, 'water level tint changed'),
      diff('d4', 'moved', 520, 220, 32, 'hermit crab moved'),
      diff('d5', 'missing', 90, 180, 30, 'anemone missing'),
      diff('d6', 'added', 230, 430, 30, 'extra pebble stack'),
      diff('d7', 'size', 470, 480, 32, 'crab claw much bigger'),
    ],
  },
  {
    id: 7,
    name: 'Penguin Rock',
    sub: 'Tank 7 of 12',
    seed: 707,
    total: 7,
    palette: { top: '#7fb8d9', mid: '#a8d0e6', bottom: '#3d6f8f', sand: '#eef4f7', rock: '#9aa5ad' },
    diffs: [
      diff('d1', 'colour', 200, 240, 34, 'beak turned orange'),
      diff('d2', 'orientation', 380, 280, 34, 'flipper raised up'),
      diff('d3', 'added', 500, 300, 30, 'fish in a beak'),
      diff('d4', 'missing', 120, 450, 32, 'snow patch gone'),
      diff('d5', 'size', 300, 420, 34, 'egg much bigger'),
      diff('d6', 'moved', 450, 480, 32, 'pebble moved'),
      diff('d7', 'count', 90, 180, 30, 'one more penguin chick'),
    ],
  },
  {
    id: 8,
    name: 'Turtle Lagoon',
    sub: 'Tank 8 of 12',
    seed: 808,
    total: 7,
    palette: { top: '#1a7a6e', mid: '#2fae8f', bottom: '#0a4038', sand: '#e0cda0', rock: '#6f7d6a' },
    diffs: [
      diff('d1', 'pattern', 220, 300, 38, 'shell pattern changed'),
      diff('d2', 'count', 450, 200, 34, 'ray has extra spots'),
      diff('d3', 'added', 520, 420, 30, 'remora fish appeared'),
      diff('d4', 'missing', 110, 480, 32, 'bubble trail gone'),
      diff('d5', 'colour', 330, 150, 32, 'coral turned violet'),
      diff('d6', 'moved', 480, 350, 32, 'pebble moved'),
      diff('d7', 'size', 160, 130, 30, 'turtle much smaller'),
    ],
  },
  {
    id: 9,
    name: 'Octopus Den',
    sub: 'Tank 9 of 12',
    seed: 909,
    total: 8,
    palette: { top: '#3d2b5c', mid: '#5b3f7d', bottom: '#1c1233', sand: '#cbb693', rock: '#5a4a6b' },
    diffs: [
      diff('d1', 'orientation', 300, 280, 38, 'arm curled the other way'),
      diff('d2', 'missing', 500, 200, 32, 'jar lid gone'),
      diff('d3', 'orientation', 220, 220, 32, 'eye looks the other way'),
      diff('d4', 'added', 430, 430, 34, 'ink cloud added'),
      diff('d5', 'colour', 120, 380, 32, 'shell turned teal'),
      diff('d6', 'count', 540, 330, 30, 'one more jar'),
      diff('d7', 'size', 90, 200, 30, 'pebble much bigger'),
      diff('d8', 'moved', 380, 500, 32, 'starfish moved'),
    ],
  },
  {
    id: 10,
    name: 'Deep Trench',
    sub: 'Tank 10 of 12',
    seed: 1010,
    total: 8,
    palette: { top: '#050914', mid: '#0d1b33', bottom: '#01030a', sand: '#1c2a44', rock: '#16233a' },
    diffs: [
      diff('d1', 'colour', 310, 200, 34, 'lure glow turned green'),
      diff('d2', 'count', 360, 280, 30, 'one extra tooth'),
      diff('d3', 'pattern', 480, 350, 34, 'glow dots rearranged'),
      diff('d4', 'missing', 120, 300, 32, 'distant fish gone'),
      diff('d5', 'added', 540, 150, 30, 'new glowing shrimp'),
      diff('d6', 'size', 200, 450, 32, 'rock much bigger'),
      diff('d7', 'colour', 90, 150, 30, 'water shimmer changed'),
      diff('d8', 'moved', 420, 480, 32, 'bone moved'),
    ],
  },
  {
    id: 11,
    name: 'Otter Creek',
    sub: 'Tank 11 of 12',
    seed: 1111,
    total: 8,
    palette: { top: '#3f8f6b', mid: '#6db893', bottom: '#1d4d36', sand: '#d8c49a', rock: '#7d8a7a' },
    diffs: [
      diff('d1', 'count', 200, 450, 34, 'pebble stack grew taller'),
      diff('d2', 'added', 450, 300, 34, 'splash added'),
      diff('d3', 'missing', 520, 200, 30, 'whisker gone'),
      diff('d4', 'moved', 120, 300, 32, 'floating leaf moved'),
      diff('d5', 'colour', 330, 220, 32, 'otter fur turned russet'),
      diff('d6', 'added', 300, 380, 30, 'paw holds a shell now'),
      diff('d7', 'size', 90, 480, 32, 'stone much bigger'),
      diff('d8', 'orientation', 480, 450, 32, 'tail points the other way'),
    ],
  },
  {
    id: 12,
    name: 'Midnight Whale Hall',
    sub: 'Tank 12 of 12',
    seed: 1212,
    total: 8,
    palette: { top: '#0a1230', mid: '#1b2f5e', bottom: '#04081a', sand: '#2a3a5e', rock: '#1a2440' },
    diffs: [
      diff('d1', 'added', 200, 380, 34, 'barnacle appeared'),
      diff('d2', 'pattern', 450, 140, 36, 'star pattern changed'),
      diff('d3', 'added', 520, 420, 34, 'whale calf appeared'),
      diff('d4', 'colour', 110, 130, 32, 'moonbeam turned gold'),
      diff('d5', 'missing', 350, 480, 32, 'bubble trail gone'),
      diff('d6', 'size', 300, 300, 38, 'whale eye much bigger'),
      diff('d7', 'moved', 90, 420, 30, 'starfish moved'),
      diff('d8', 'count', 560, 260, 30, 'one more distant fish'),
    ],
  },
];

export function chapterById(id) {
  return CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];
}

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
