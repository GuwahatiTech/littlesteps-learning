import test from 'node:test';
import assert from 'node:assert/strict';

import {
  ACTIVITIES_CATALOG,
  filterActivities,
  getNextPlayableGame,
} from '../data/activitiesCatalog.ts';
import {
  BASE_PAINT_BOTTLES,
  BATCH2_GAMES_CATALOG,
  COLOUR_MIX_CHALLENGES,
  evaluatePaintMix,
  evaluateSymmetryProgress,
  EXPLORER_GK_ROUNDS,
  fuseMatraWord,
  GEO_CLUE_ROUNDS,
  GEO_SHAPE_NAMES,
  isBatch2GameId,
  MATRA_MAGIC_BANKS,
  ROBOT_PUZZLES,
  RobotDir,
  RobotGridPuzzle,
  simulateRobotProgram,
  STICKER_SCENES,
  SYMMETRY_ARTWORKS,
  SYMMETRY_PALETTE,
  WEIGHT_LOGIC_ROUNDS,
} from '../data/batch2GamesBank.ts';

function findShortestRobotPath(puzzle: RobotGridPuzzle): RobotDir[] | null {
  const blocked = new Set(puzzle.obstacles.map((o) => `${o.row},${o.col}`));
  const visited = new Set<string>([`${puzzle.start.row},${puzzle.start.col}`]);
  const queue: { row: number; col: number; path: RobotDir[] }[] = [
    { row: puzzle.start.row, col: puzzle.start.col, path: [] },
  ];
  const dirs: { dir: RobotDir; dr: number; dc: number }[] = [
    { dir: 'up', dr: -1, dc: 0 },
    { dir: 'down', dr: 1, dc: 0 },
    { dir: 'left', dr: 0, dc: -1 },
    { dir: 'right', dr: 0, dc: 1 },
  ];

  while (queue.length > 0) {
    const cur = queue.shift()!;
    if (cur.row === puzzle.goal.row && cur.col === puzzle.goal.col) {
      return cur.path;
    }
    if (cur.path.length >= puzzle.maxSteps) continue;
    for (const d of dirs) {
      const nr = cur.row + d.dr;
      const nc = cur.col + d.dc;
      const key = `${nr},${nc}`;
      if (
        nr >= 0 &&
        nr < puzzle.size &&
        nc >= 0 &&
        nc < puzzle.size &&
        !blocked.has(key) &&
        !visited.has(key)
      ) {
        visited.add(key);
        queue.push({ row: nr, col: nc, path: [...cur.path, d.dir] });
      }
    }
  }
  return null;
}

test('Batch 2 registers 10 unique, Firestore-safe, 4-language playable games covering all 7 priority categories', () => {
  assert.equal(BATCH2_GAMES_CATALOG.length, 10);

  const ids = new Set(BATCH2_GAMES_CATALOG.map((g) => g.id));
  assert.equal(ids.size, 10);

  const coveredCategories = new Set<string>();
  for (const g of BATCH2_GAMES_CATALOG) {
    assert.equal(g.contentKind, 'game');
    assert.equal(isBatch2GameId(g.id), true);
    assert.match(g.id, /^[a-z0-9-]+$/);
    assert.ok(g.id.length <= 64);
    assert.ok(g.title.en.trim().length > 0);
    assert.ok(g.title.hi.trim().length > 0);
    assert.ok(g.title.as.trim().length > 0);
    assert.ok((g.title.bn ?? '').trim().length > 0);
    assert.ok((g.shortDesc.bn ?? '').trim().length > 0);
    assert.ok((g.instruction.bn ?? '').trim().length > 0);
    g.categories.forEach((c) => coveredCategories.add(c));
  }

  const priorityCategories = [
    'drawing',
    'bengali',
    'hindi',
    'assamese',
    'shapes-patterns',
    'puzzles',
    'general-knowledge',
  ];
  for (const cat of priorityCategories) {
    assert.ok(coveredCategories.has(cat), `Batch 2 must cover priority category ${cat}`);
  }
});

test('Symmetry Art Painter and Sticker Scene Quest datasets and evaluators are valid across Easy/Medium/Hard', () => {
  for (const diff of ['easy', 'medium', 'hard'] as const) {
    assert.ok(SYMMETRY_ARTWORKS[diff].length >= 3);
    for (const art of SYMMETRY_ARTWORKS[diff]) {
      assert.ok(art.zones.length >= 3);
      const exactMap: Record<string, string> = {};
      for (const z of art.zones) {
        assert.ok(SYMMETRY_PALETTE[z.targetColor], `Unknown symmetry palette ${z.targetColor} in ${art.id}`);
        assert.ok(art.paletteIds.includes(z.targetColor), `Missing palette ${z.targetColor} in ${art.id}`);
        exactMap[z.id] = z.targetColor;
      }
      const done = evaluateSymmetryProgress(art.zones, exactMap);
      assert.equal(done.isComplete, true);
      assert.equal(done.matched, art.zones.length);

      const empty = evaluateSymmetryProgress(art.zones, {});
      assert.equal(empty.isComplete, false);
      assert.equal(empty.matched, 0);
    }

    assert.ok(STICKER_SCENES[diff].length >= 3);
    for (const scene of STICKER_SCENES[diff]) {
      assert.ok(scene.spots.length >= 3);
      const trayIds = new Set(scene.tray.map((item) => item.id));
      for (const spot of scene.spots) {
        assert.ok(trayIds.has(spot.stickerId), `Spot ${spot.id} references missing sticker ${spot.stickerId}`);
        assert.ok(spot.xPct >= 8 && spot.xPct <= 92);
        assert.ok(spot.yPct >= 10 && spot.yPct <= 90);
      }
    }
  }
});

test('Bengali, Hindi, and Assamese Matra Magic banks fuse accurately across Easy/Medium/Hard', () => {
  const matraIds = [
    'b2-bengali-kar-jadu',
    'b2-hindi-matra-mantra',
    'b2-assamese-swaracihna-khel',
  ] as const;

  for (const id of matraIds) {
    const bank = MATRA_MAGIC_BANKS[id];
    for (const diff of ['easy', 'medium', 'hard'] as const) {
      const rounds = bank.rounds[diff];
      assert.ok(rounds.length >= 5);
      for (const r of rounds) {
        assert.equal(fuseMatraWord(r, r.missingMark), r.fullWord);
        assert.ok(r.options.includes(r.missingMark), `${r.id} missing correct mark in options`);
        assert.equal(new Set(r.options).size, r.options.length, `${r.id} has duplicate options`);
      }
    }
  }
});

test('Colour Alchemy Mixer, Geometry Clue Detective, Weight Logic, and Explorer GK banks are valid', () => {
  for (const diff of ['easy', 'medium', 'hard'] as const) {
    assert.ok(COLOUR_MIX_CHALLENGES[diff].length >= 4);
    for (const ch of COLOUR_MIX_CHALLENGES[diff]) {
      assert.ok(ch.availableBottles.includes(ch.requiredPair[0]));
      assert.ok(ch.availableBottles.includes(ch.requiredPair[1]));
      assert.ok(BASE_PAINT_BOTTLES[ch.requiredPair[0]]);
      assert.ok(BASE_PAINT_BOTTLES[ch.requiredPair[1]]);
      assert.equal(evaluatePaintMix([ch.requiredPair[0], ch.requiredPair[1]], ch.requiredPair), true);
      assert.equal(evaluatePaintMix([ch.requiredPair[1], ch.requiredPair[0]], ch.requiredPair), true);
      assert.equal(evaluatePaintMix([ch.requiredPair[0]], ch.requiredPair), false);
    }

    assert.ok(GEO_CLUE_ROUNDS[diff].length >= 4);
    for (const gr of GEO_CLUE_ROUNDS[diff]) {
      assert.ok(GEO_SHAPE_NAMES[gr.answer]);
      assert.ok(gr.options.includes(gr.answer));
      assert.equal(new Set(gr.options).size, gr.options.length);
    }

    assert.ok(WEIGHT_LOGIC_ROUNDS[diff].length >= 4);
    for (const wr of WEIGHT_LOGIC_ROUNDS[diff]) {
      assert.ok(wr.clues.length >= 1);
      assert.ok(wr.options.includes(wr.answer));
      assert.equal(new Set(wr.options).size, wr.options.length);
    }

    assert.ok(EXPLORER_GK_ROUNDS[diff].length >= 5);
    for (const gk of EXPLORER_GK_ROUNDS[diff]) {
      assert.ok(gk.options.some((o) => o.id === gk.answerId), `${gk.id} answerId missing from options`);
    }
  }
});

test('Little Robot Step Coder simulator works and every Easy/Medium/Hard grid has a valid reachable path within maxSteps', () => {
  const firstEasy = ROBOT_PUZZLES.easy[0];
  assert.equal(simulateRobotProgram(firstEasy, ['right', 'right', 'right']).outcome, 'goal');
  assert.equal(simulateRobotProgram(firstEasy, ['right']).outcome, 'short');
  assert.equal(simulateRobotProgram(firstEasy, ['left']).outcome, 'blocked');

  for (const diff of ['easy', 'medium', 'hard'] as const) {
    assert.ok(ROBOT_PUZZLES[diff].length >= 4);
    for (const puzzle of ROBOT_PUZZLES[diff]) {
      const shortest = findShortestRobotPath(puzzle);
      assert.ok(shortest !== null, `Robot puzzle ${puzzle.id} has no path within maxSteps (${puzzle.maxSteps})`);
      assert.ok(shortest!.length <= puzzle.maxSteps);
      const sim = simulateRobotProgram(puzzle, shortest!);
      assert.equal(sim.outcome, 'goal', `Robot puzzle ${puzzle.id} shortest path did not reach goal`);
    }
  }
});

test('Catalog reaches 107 playable games (187 total), supports 4-language search, and Next Game cycles cleanly through Batch 2', () => {
  const allGames = filterActivities({ contentKind: 'game' });
  const allActivities = filterActivities({ contentKind: 'activity' });
  assert.equal(allGames.length, 107);
  assert.equal(allActivities.length, 80);
  assert.equal(ACTIVITIES_CATALOG.length, 187);

  // Searchable in English, Hindi, Assamese, and Bengali
  assert.ok(filterActivities({ searchQuery: 'Magic Mirror Art Painter' }).some((g) => g.id === 'b2-symmetry-sketch-studio'));
  assert.ok(filterActivities({ searchQuery: 'हिंदी मात्रा जादू' }).some((g) => g.id === 'b2-hindi-matra-mantra'));
  assert.ok(filterActivities({ searchQuery: 'অসমীয়া স্বৰচিহ্ন' }).some((g) => g.id === 'b2-assamese-swaracihna-khel'));
  assert.ok(filterActivities({ searchQuery: 'বাংলা কার-চিহ্ন জাদু' }).some((g) => g.id === 'b2-bengali-kar-jadu'));

  // Next Game advances smoothly across Batch 2 games
  const nextAfterBengali = getNextPlayableGame('b2-bengali-kar-jadu', allGames);
  assert.equal(nextAfterBengali?.id, 'b2-hindi-matra-mantra');
  const nextAfterHindi = getNextPlayableGame('b2-hindi-matra-mantra', allGames);
  assert.equal(nextAfterHindi?.id, 'b2-assamese-swaracihna-khel');
});
