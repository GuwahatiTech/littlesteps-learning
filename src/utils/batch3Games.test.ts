import test from 'node:test';
import assert from 'node:assert/strict';

import {
  ACTIVITIES_CATALOG,
  filterActivities,
  getNextPlayableGame,
} from '../data/activitiesCatalog.ts';
import { WORKSHEETS_CATALOG } from '../data/worksheetsCatalog.ts';
import { SEASONAL_BUNDLES } from '../data/seasonalBundles.ts';
import { WEEKLY_LEARNING_PLANS } from '../data/weeklyPlans.ts';
import { TRANSLATIONS } from '../i18n/translations.ts';
import {
  ANIMAL_RESCUE_ROUNDS,
  BATCH3_GAMES_CATALOG,
  CHEF_MEASUREMENT_ROUNDS,
  checkFruitSort,
  checkJungleSpelling,
  CONTINENTS_META,
  evaluateChefPour,
  evaluateMelodyStep,
  evaluateRainbowBoard,
  FRUIT_SORT_STAGES,
  HABITAT_META,
  isBatch3GameId,
  JUNGLE_SPELLING_WORDS,
  MUSIC_PADS,
  MUSICAL_MEMORY_ROUNDS,
  RAINBOW_GEMS,
  RAINBOW_LOGIC_PUZZLES,
  RainbowGemId,
  ROCKET_MATH_ROUNDS,
  TRAFFIC_ADVENTURE_ROUNDS,
  TREASURE_ISLAND_ROUNDS,
  WORLD_MAP_ROUNDS,
} from '../data/batch3GamesBank.ts';

function isReachableByScoops(target: number, scoops: number[]): boolean {
  const dp = new Array<boolean>(target + 1).fill(false);
  dp[0] = true;
  for (let amount = 1; amount <= target; amount += 1) {
    for (const s of scoops) {
      if (amount >= s && dp[amount - s]) {
        dp[amount] = true;
        break;
      }
    }
  }
  return dp[target];
}

test('Batch 3 registers 10 unique, Firestore-safe, 4-language playable games (Games 98–107)', () => {
  assert.equal(BATCH3_GAMES_CATALOG.length, 10);

  const ids = new Set(BATCH3_GAMES_CATALOG.map((g) => g.id));
  assert.equal(ids.size, 10);

  const expectedIds = [
    'b3-animal-rescue-mission',
    'b3-space-rocket-numbers',
    'b3-treasure-island-maths',
    'b3-jungle-spelling-adventure',
    'b3-musical-memory-challenge',
    'b3-fruit-sorting-challenge',
    'b3-little-chef-measurement',
    'b3-traffic-rules-adventure',
    'b3-world-map-explorer',
    'b3-rainbow-logic-master',
  ];
  assert.deepEqual(
    BATCH3_GAMES_CATALOG.map((g) => g.id),
    expectedIds
  );

  for (const g of BATCH3_GAMES_CATALOG) {
    assert.equal(g.contentKind, 'game');
    assert.equal(isBatch3GameId(g.id), true);
    assert.match(g.id, /^[a-z0-9-]+$/);
    assert.ok(g.id.length <= 64);
    assert.ok(g.title.en.trim().length > 0);
    assert.ok(g.title.hi.trim().length > 0);
    assert.ok(g.title.as.trim().length > 0);
    assert.ok((g.title.bn ?? '').trim().length > 0);
    assert.ok((g.shortDesc.bn ?? '').trim().length > 0);
    assert.ok((g.instruction.bn ?? '').trim().length > 0);
  }
});

test('Animal Rescue Mission, Space Rocket Numbers, and Treasure Island Maths data are valid across Easy/Medium/Hard', () => {
  for (const diff of ['easy', 'medium', 'hard'] as const) {
    assert.ok(ANIMAL_RESCUE_ROUNDS[diff].length >= 5);
    for (const r of ANIMAL_RESCUE_ROUNDS[diff]) {
      assert.ok(HABITAT_META[r.habitat], `Unknown habitat ${r.habitat} in ${r.id}`);
      assert.ok(r.options.includes(r.habitat), `Missing correct habitat in options for ${r.id}`);
      assert.equal(new Set(r.options).size, r.options.length);
      for (const opt of r.options) {
        assert.ok(HABITAT_META[opt]);
      }
    }

    assert.ok(ROCKET_MATH_ROUNDS[diff].length >= 5);
    for (const r of ROCKET_MATH_ROUNDS[diff]) {
      assert.ok(r.options.includes(r.answer), `Rocket math ${r.id} missing answer in options`);
      assert.equal(new Set(r.options).size, r.options.length);
    }

    assert.ok(TREASURE_ISLAND_ROUNDS[diff].length >= 5);
    for (const r of TREASURE_ISLAND_ROUNDS[diff]) {
      assert.ok(r.options.includes(r.answer), `Treasure maths ${r.id} missing answer in options`);
      assert.equal(new Set(r.options).size, r.options.length);
    }
  }
});

test('Jungle Spelling Adventure, Musical Memory Challenge, and Fruit Sorting Challenge logic & data are valid', () => {
  assert.equal(checkJungleSpelling(['C', 'A', 'T'], 'CAT'), true);
  assert.equal(checkJungleSpelling(['c', 'a', 't'], 'CAT'), true);
  assert.equal(checkJungleSpelling(['C', 'A'], 'CAT'), false);

  for (const diff of ['easy', 'medium', 'hard'] as const) {
    assert.ok(JUNGLE_SPELLING_WORDS[diff].length >= 5);
    for (const w of JUNGLE_SPELLING_WORDS[diff]) {
      assert.equal(checkJungleSpelling(w.word.split(''), w.word), true);
      assert.ok(w.distractors.length >= 2);
    }

    assert.ok(MUSICAL_MEMORY_ROUNDS[diff].length >= 4);
    for (const m of MUSICAL_MEMORY_ROUNDS[diff]) {
      assert.ok(m.padCount >= 4 && m.padCount <= MUSIC_PADS.length);
      assert.ok(m.sequence.length >= 2);
      for (const padIdx of m.sequence) {
        assert.ok(padIdx >= 0 && padIdx < m.padCount, `Pad ${padIdx} out of range in ${m.id}`);
      }
    }

    const stage = FRUIT_SORT_STAGES[diff];
    assert.ok(stage.baskets.length >= 2);
    assert.ok(stage.items.length >= 6);
    const basketIds = new Set(stage.baskets.map((b) => b.id));
    for (const item of stage.items) {
      assert.ok(basketIds.has(item.basketId), `Unknown basketId ${item.basketId} in ${item.id}`);
      assert.equal(checkFruitSort(item, item.basketId), true);
      assert.equal(checkFruitSort(item, 'non-existent-basket'), false);
    }
  }

  // Melody evaluator checks
  assert.equal(evaluateMelodyStep([0, 2, 1], [], 0), 'continue');
  assert.equal(evaluateMelodyStep([0, 2, 1], [0], 2), 'continue');
  assert.equal(evaluateMelodyStep([0, 2, 1], [0, 2], 1), 'complete');
  assert.equal(evaluateMelodyStep([0, 2, 1], [0], 3), 'wrong');
});

test('Little Chef Measurement, Traffic Rules Adventure, and World Map Explorer data & evaluators are valid', () => {
  assert.equal(evaluateChefPour(3, 5), 'under');
  assert.equal(evaluateChefPour(5, 5), 'exact');
  assert.equal(evaluateChefPour(7, 5), 'over');

  for (const diff of ['easy', 'medium', 'hard'] as const) {
    assert.ok(CHEF_MEASUREMENT_ROUNDS[diff].length >= 4);
    for (const r of CHEF_MEASUREMENT_ROUNDS[diff]) {
      assert.ok(r.targetAmount > 0 && r.targetAmount <= r.maxCapacity);
      assert.ok(
        isReachableByScoops(r.targetAmount, r.scoops),
        `Chef target ${r.targetAmount} not reachable with scoops [${r.scoops.join(',')}] in ${r.id}`
      );
    }

    assert.ok(TRAFFIC_ADVENTURE_ROUNDS[diff].length >= 5);
    for (const tr of TRAFFIC_ADVENTURE_ROUNDS[diff]) {
      assert.ok(
        tr.options.some((o) => o.id === tr.answerId),
        `Traffic round ${tr.id} missing answerId ${tr.answerId}`
      );
    }

    assert.ok(WORLD_MAP_ROUNDS[diff].length >= 5);
    for (const wm of WORLD_MAP_ROUNDS[diff]) {
      assert.ok(CONTINENTS_META[wm.answer], `Unknown continent ${wm.answer} in ${wm.id}`);
    }
  }
});

test('Rainbow Logic Master puzzles are consistent and every sampleSolution passes all clues', () => {
  for (const diff of ['easy', 'medium', 'hard'] as const) {
    assert.ok(RAINBOW_LOGIC_PUZZLES[diff].length >= 3);
    for (const puzzle of RAINBOW_LOGIC_PUZZLES[diff]) {
      assert.equal(puzzle.sampleSolution.length, puzzle.slotCount);
      for (const gem of puzzle.palette) {
        assert.ok(RAINBOW_GEMS[gem]);
      }
      // Locked slots must match sampleSolution
      for (const [idxStr, gem] of Object.entries(puzzle.lockedSlots)) {
        const idx = Number(idxStr);
        assert.equal(
          puzzle.sampleSolution[idx],
          gem,
          `Puzzle ${puzzle.id} locked slot ${idx} conflicts with sampleSolution`
        );
      }

      // Initial board with only locked slots should not already be complete
      const initialSlots: (RainbowGemId | null)[] = Array.from(
        { length: puzzle.slotCount },
        (_, i) => puzzle.lockedSlots[i] ?? null
      );
      assert.equal(evaluateRainbowBoard(puzzle, initialSlots).isComplete, false);

      // Sample solution must pass 100% of clues
      const solved = evaluateRainbowBoard(puzzle, puzzle.sampleSolution);
      assert.equal(
        solved.isComplete,
        true,
        `Puzzle ${puzzle.id} sampleSolution failed clues (passed ${solved.passedIds.length}/${puzzle.clues.length})`
      );
    }
  }
});

test('Final LittleSteps Library totals: 107 playable games, 80 interactive activities (187 total), 32 worksheets, 4-language search & Next Game', () => {
  const allGames = filterActivities({ contentKind: 'game' });
  const allActivities = filterActivities({ contentKind: 'activity' });

  assert.equal(allGames.length, 107);
  assert.equal(allActivities.length, 80);
  assert.equal(ACTIVITIES_CATALOG.length, 187);
  assert.equal(WORKSHEETS_CATALOG.length, 32);

  // Searchable across English, Hindi, Assamese, and Bengali
  assert.ok(filterActivities({ searchQuery: 'Animal Rescue Mission' }).some((g) => g.id === 'b3-animal-rescue-mission'));
  assert.ok(filterActivities({ searchQuery: 'अंतरिक्ष रॉकेट' }).some((g) => g.id === 'b3-space-rocket-numbers'));
  assert.ok(filterActivities({ searchQuery: 'বিশ্ব মানচিত্ৰ' }).some((g) => g.id === 'b3-world-map-explorer'));
  assert.ok(filterActivities({ searchQuery: 'রামধনু যুক্তি' }).some((g) => g.id === 'b3-rainbow-logic-master'));

  // Next Game advances smoothly across Batch 3 and wraps around
  const nextAfterAnimal = getNextPlayableGame('b3-animal-rescue-mission', allGames);
  assert.equal(nextAfterAnimal?.id, 'b3-space-rocket-numbers');
  const nextAfterLastBatch3 = getNextPlayableGame('b3-rainbow-logic-master', allGames);
  assert.equal(nextAfterLastBatch3?.id, allGames[0].id);
});

test('Four-Language Word Practice worksheet accurately advertises EN · HI · AS · BN across all four languages', () => {
  const sheet = WORKSHEETS_CATALOG.find((w) => w.id === 'vocabulary-practice');
  assert.ok(sheet, 'vocabulary-practice worksheet must exist');
  assert.ok(sheet.title.en.includes('Four-Language Word Practice'));
  assert.ok(sheet.title.en.includes('EN · HI · AS · BN'));
  assert.ok(sheet.title.hi.includes('चार-भाषी') && sheet.title.hi.includes('EN · HI · AS · BN'));
  assert.ok(sheet.title.as.includes('চাৰি-ভাষিক') && sheet.title.as.includes('EN · HI · AS · BN'));
  assert.ok((sheet.title.bn ?? '').includes('চার-ভাষিক') && (sheet.title.bn ?? '').includes('EN · HI · AS · BN'));
  assert.ok(sheet.description.en.includes('Bengali'));
  assert.ok(TRANSLATIONS.en.worksheets['vocabulary-practice'].title.includes('Four-Language Word Practice'));
  assert.ok(TRANSLATIONS.bn.worksheets['vocabulary-practice'].title.includes('চার-ভাষিক'));
});

test('Complete Bengali (bn) localization across all 187 games/activities, 32 worksheets, 4 seasonal bundles, and 3 weekly plans', () => {
  for (const item of ACTIVITIES_CATALOG) {
    assert.ok((item.title.bn ?? '').trim().length > 0, `Missing bn title for activity ${item.id}`);
    assert.ok((item.shortDesc.bn ?? '').trim().length > 0, `Missing bn shortDesc for activity ${item.id}`);
    assert.ok((item.instruction.bn ?? '').trim().length > 0, `Missing bn instruction for activity ${item.id}`);
    assert.ok((item.categoryLabel.bn ?? '').trim().length > 0, `Missing bn categoryLabel for activity ${item.id}`);
    assert.ok((item.ageRange.bn ?? '').trim().length > 0, `Missing bn ageRange for activity ${item.id}`);
  }

  for (const ws of WORKSHEETS_CATALOG) {
    assert.ok((ws.title.bn ?? '').trim().length > 0, `Missing bn title for worksheet ${ws.id}`);
    assert.ok((ws.description.bn ?? '').trim().length > 0, `Missing bn description for worksheet ${ws.id}`);
    assert.ok((ws.subject.bn ?? '').trim().length > 0, `Missing bn subject for worksheet ${ws.id}`);
    assert.ok((ws.ageRange.bn ?? '').trim().length > 0, `Missing bn ageRange for worksheet ${ws.id}`);
    assert.ok((ws.sheetInstruction.bn ?? '').trim().length > 0, `Missing bn sheetInstruction for worksheet ${ws.id}`);
  }

  for (const bundle of SEASONAL_BUNDLES) {
    assert.ok((bundle.title.bn ?? '').trim().length > 0, `Missing bn title for bundle ${bundle.id}`);
    assert.ok((bundle.subtitle.bn ?? '').trim().length > 0, `Missing bn subtitle for bundle ${bundle.id}`);
    assert.ok((bundle.offlineCraft.bn ?? '').trim().length > 0, `Missing bn offlineCraft for bundle ${bundle.id}`);
    for (const w of bundle.words) {
      assert.ok((w.bn ?? '').trim().length > 0, `Missing bn word for ${w.en} in bundle ${bundle.id}`);
    }
  }

  for (const plan of WEEKLY_LEARNING_PLANS) {
    assert.ok((plan.title.bn ?? '').trim().length > 0, `Missing bn title for weekly plan ${plan.age}`);
    assert.ok((plan.goalSummary.bn ?? '').trim().length > 0, `Missing bn goalSummary for weekly plan ${plan.age}`);
    for (const day of plan.days) {
      assert.ok((day.theme.bn ?? '').trim().length > 0, `Missing bn theme for ${plan.age}/${day.dayId}`);
      assert.ok((day.gameLabel.bn ?? '').trim().length > 0, `Missing bn gameLabel for ${plan.age}/${day.dayId}`);
      assert.ok((day.worksheetLabel.bn ?? '').trim().length > 0, `Missing bn worksheetLabel for ${plan.age}/${day.dayId}`);
      assert.ok((day.offlineActivity.bn ?? '').trim().length > 0, `Missing bn offlineActivity for ${plan.age}/${day.dayId}`);
    }
  }
});
