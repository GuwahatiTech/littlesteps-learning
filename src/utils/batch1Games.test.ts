import test from 'node:test';
import assert from 'node:assert/strict';

import {
  ACTIVITIES_CATALOG,
  filterActivities,
  getNextPlayableGame,
} from '../data/activitiesCatalog.ts';
import {
  BATCH1_GAMES_CATALOG,
  buildShuffledTileTray,
  checkIndicWordBuilt,
  COIN_CHALLENGES,
  evaluateCoinSum,
  evaluatePixelMosaic,
  FIREFLY_CONFIG,
  FOOD_CHAIN_ROUNDS,
  GARDEN_ARRAY_ROUNDS,
  generateFireflyTargets,
  INDIC_WORD_BANKS,
  isBatch1GameId,
  isQuiltTileEqual,
  PIXEL_MOSAIC_PUZZLES,
  PIXEL_PALETTE,
  QUILT_MATRIX_ROUNDS,
  VOWEL_TRAIN_ROUNDS,
} from '../data/batch1GamesBank.ts';

test('Batch 1 registers 10 unique, Firestore-safe, 4-language playable games across all 11 categories', () => {
  assert.equal(BATCH1_GAMES_CATALOG.length, 10);

  const ids = new Set(BATCH1_GAMES_CATALOG.map((g) => g.id));
  assert.equal(ids.size, 10);

  const coveredCategories = new Set<string>();
  for (const g of BATCH1_GAMES_CATALOG) {
    assert.equal(g.contentKind, 'game');
    assert.equal(isBatch1GameId(g.id), true);
    assert.match(g.id, /^[a-z0-9-]+$/);
    assert.ok(g.id.length <= 64);
    // Full 4-language coverage (EN, HI, AS, BN)
    assert.ok(g.title.en.trim().length > 0);
    assert.ok(g.title.hi.trim().length > 0);
    assert.ok(g.title.as.trim().length > 0);
    assert.ok((g.title.bn ?? '').trim().length > 0);
    assert.ok((g.shortDesc.bn ?? '').trim().length > 0);
    assert.ok((g.instruction.bn ?? '').trim().length > 0);
    g.categories.forEach((c) => coveredCategories.add(c));
  }

  // All 11 target categories receive coverage in Batch 1
  const expectedCategories = [
    'mathematics',
    'english',
    'hindi',
    'assamese',
    'bengali',
    'brain-games',
    'puzzles',
    'shapes-patterns',
    'science',
    'general-knowledge',
    'drawing',
  ];
  for (const cat of expectedCategories) {
    assert.ok(coveredCategories.has(cat), `Batch 1 should cover category ${cat}`);
  }
});

test('Coin Piggy Bank, Garden Array Multiplier, and Missing Vowel Express data & evaluators are valid across Easy/Medium/Hard', () => {
  for (const diff of ['easy', 'medium', 'hard'] as const) {
    assert.ok(COIN_CHALLENGES[diff].length >= 5);
    for (const c of COIN_CHALLENGES[diff]) {
      assert.ok(c.targetRupees > 0);
      assert.ok(c.availableCoins.includes(1));
    }

    assert.ok(GARDEN_ARRAY_ROUNDS[diff].length >= 5);
    for (const r of GARDEN_ARRAY_ROUNDS[diff]) {
      assert.ok(r.options.includes(r.rows * r.cols));
    }

    assert.ok(VOWEL_TRAIN_ROUNDS[diff].length >= 6);
    for (const v of VOWEL_TRAIN_ROUNDS[diff]) {
      assert.equal(`${v.before}${v.missing}${v.after}`, v.fullWord);
      assert.ok(v.options.includes(v.missing));
    }
  }

  assert.deepEqual(evaluateCoinSum([5, 2, 1], 8), { sum: 8, status: 'exact', diff: 0 });
  assert.deepEqual(evaluateCoinSum([5], 8), { sum: 5, status: 'under', diff: 3 });
  assert.deepEqual(evaluateCoinSum([10], 8), { sum: 10, status: 'over', diff: 2 });
});

test('Hindi, Assamese, and Bengali Word Tile Builders concatenate cleanly across Easy/Medium/Hard', () => {
  const indicIds = [
    'b1-hindi-shabd-jodo',
    'b1-assamese-shobdo-gohon',
    'b1-bengali-shobdo-gothon',
  ] as const;

  for (const id of indicIds) {
    const bank = INDIC_WORD_BANKS[id];
    for (const diff of ['easy', 'medium', 'hard'] as const) {
      const rounds = bank.rounds[diff];
      assert.ok(rounds.length >= 5);
      for (const r of rounds) {
        assert.equal(checkIndicWordBuilt(r.tiles, r.word), true);
        const tray = buildShuffledTileTray(r, 2);
        assert.equal(tray.length, r.tiles.length + r.distractors.length);
      }
    }
  }
});

test('Firefly Memory Grid, Pattern Quilt Matrix, Food Chain Builder, and Pixel Art Mosaic logic are valid', () => {
  for (const diff of ['easy', 'medium', 'hard'] as const) {
    const cfg = FIREFLY_CONFIG[diff];
    const targets = generateFireflyTargets(cfg.gridSize, cfg.fireflyCount, 42);
    assert.equal(targets.length, cfg.fireflyCount);
    assert.equal(new Set(targets).size, cfg.fireflyCount);
    targets.forEach((t) => assert.ok(t >= 0 && t < cfg.gridSize * cfg.gridSize));

    const quiltRounds = QUILT_MATRIX_ROUNDS[diff];
    assert.ok(quiltRounds.length >= 4);
    for (const q of quiltRounds) {
      assert.equal(q.cells.length, q.gridSize * q.gridSize);
      assert.equal(q.cells[q.cells.length - 1], null);
      assert.ok(q.options.some((opt) => isQuiltTileEqual(opt, q.answer)));
    }

    const foodRounds = FOOD_CHAIN_ROUNDS[diff];
    assert.ok(foodRounds.length >= 4);
    for (const fc of foodRounds) {
      assert.ok(fc.orderedChain.length >= 3);
    }

    const pixelPuzzles = PIXEL_MOSAIC_PUZZLES[diff];
    assert.ok(pixelPuzzles.length >= 3);
    for (const px of pixelPuzzles) {
      assert.equal(px.rows.length, px.size);
      for (const row of px.rows) {
        assert.equal(row.length, px.size);
        for (const ch of row) {
          if (ch !== '.') {
            assert.ok(PIXEL_PALETTE[ch], `Unknown palette code ${ch}`);
            assert.ok(px.paletteCodes.includes(ch), `Missing palette code ${ch} in ${px.id}`);
          }
        }
      }
      // Exact target matches 100%
      const exactFlat = px.rows.join('').split('');
      const evalExact = evaluatePixelMosaic(px.rows, exactFlat);
      assert.equal(evalExact.isComplete, true);
      assert.equal(evalExact.wrongFilled, 0);
    }
  }
});

test('getNextPlayableGame advances seamlessly through playable games and wraps cleanly', () => {
  const allGames = filterActivities({ contentKind: 'game' });
  assert.equal(allGames.length, 107);

  const nextFromFirst = getNextPlayableGame(allGames[0].id, allGames);
  assert.equal(nextFromFirst?.id, allGames[1].id);

  const wrapFromLast = getNextPlayableGame(allGames[allGames.length - 1].id, allGames);
  assert.equal(wrapFromLast?.id, allGames[0].id);

  // Batch 1 games are searchable in Bengali
  const bnSearch = filterActivities({ searchQuery: 'বাংলা শব্দ গঠন' });
  assert.ok(bnSearch.some((g) => g.id === 'b1-bengali-shobdo-gothon'));
  assert.equal(ACTIVITIES_CATALOG.length, 187);
});
