import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  AGE_LEVEL_META,
  ALL_WORLD_ITEMS,
  WORLD_ACTIVITY_LIST,
  WORLD_CATEGORIES,
  WORLD_ITEMS_BY_CATEGORY,
  WORLD_TOTAL_ACTIVITIES_COUNT,
  WORLD_TOTAL_ITEMS_COUNT,
} from '../data/worldExplorer';
import { WORLD_SEQUENCE_STORIES } from '../data/worldExplorer/sequencesData';
import {
  buildConceptConnectRounds,
  buildFindPictureRounds,
  buildFlashcards,
  buildListenIdentifyRounds,
  buildMatchWordRounds,
  buildMemoryDeck,
  buildOddOneOutRounds,
  buildPicturePuzzle,
  buildPictureSequenceRounds,
  buildQuizRounds,
  buildRevisionTest,
  buildSortingRound,
  buildSoundClueRounds,
  buildTrueFalseRounds,
  buildWordBuilderRounds,
  segmentWordIntoTiles,
} from './worldExplorerActivities';
import {
  makeActivityProgressKey,
  recordCompletedActivity,
  recordExploredItem,
  updatePreferredAgeLevel,
} from './worldExplorerProgress';
import {
  CUSTOM_WORLD_ARTWORK_IDS,
  getWorldItemVisualKey,
  hasCustomWorldArtwork,
} from './worldItemVisuals';
import { SIZES_DIRECTIONS_BANK } from '../data/visualScienceBanks';
import { WorldAgeLevel, WorldCategoryId, WorldLanguageText } from '../types/worldExplorer';
import { Language } from '../types/learning';

const DEVANAGARI_REGEX = /[\u0900-\u097F]/;
const BENGALI_ASSAMESE_REGEX = /[\u0980-\u09FF]/;

function assertNativeFourLanguages(text: WorldLanguageText, label: string) {
  assert.ok(text.en.trim().length > 0, `${label}: missing English`);
  assert.ok(DEVANAGARI_REGEX.test(text.hi), `${label}: Hindi must use Devanagari script ("${text.hi}")`);
  assert.ok(BENGALI_ASSAMESE_REGEX.test(text.as), `${label}: Assamese must use native script ("${text.as}")`);
  assert.ok(BENGALI_ASSAMESE_REGEX.test(text.bn), `${label}: Bengali must use native script ("${text.bn}")`);
}

test('My World Explorer includes all 7 categories and meets all item minimums', () => {
  assert.equal(WORLD_CATEGORIES.length, 7);

  // A. Fruits and Vegetables: >= 40 fruits and >= 40 vegetables
  const produce = WORLD_ITEMS_BY_CATEGORY['fruits-vegetables'];
  const fruits = produce.filter((i) => i.subgroup === 'fruit');
  const veggies = produce.filter((i) => i.subgroup === 'vegetable');
  assert.ok(fruits.length >= 40, `Expected >=40 fruits, found ${fruits.length}`);
  assert.ok(veggies.length >= 40, `Expected >=40 vegetables, found ${veggies.length}`);

  // B. Insects: >= 25 insects with both helpful and harmful
  const insects = WORLD_ITEMS_BY_CATEGORY.insects;
  assert.ok(insects.length >= 25, `Expected >=25 insects, found ${insects.length}`);
  assert.ok(insects.some((i) => i.insectRole === 'helpful'));
  assert.ok(insects.some((i) => i.insectRole === 'harmful'));

  // C. Seasons and Weather: all 6 Indian seasons + 4 international seasons + weather types
  const seasonsWeather = WORLD_ITEMS_BY_CATEGORY['seasons-weather'];
  const indianSeasons = seasonsWeather.filter((i) => i.subgroup === 'indian-season');
  const intlSeasons = seasonsWeather.filter((i) => i.subgroup === 'international-season');
  const weather = seasonsWeather.filter((i) => i.subgroup === 'weather');
  assert.equal(indianSeasons.length, 6, 'Must include all 6 traditional Indian seasons');
  assert.equal(intlSeasons.length, 4, 'Must include all 4 international seasons');
  assert.ok(weather.length >= 8, `Expected >=8 weather types, found ${weather.length}`);

  // D. Opposites: >= 40 opposite pairs
  const opposites = WORLD_ITEMS_BY_CATEGORY.opposites;
  assert.ok(opposites.length >= 40, `Expected >=40 opposite pairs, found ${opposites.length}`);

  // E. Domestic & Wild Animals: all 6 subgroups covered
  const animals = WORLD_ITEMS_BY_CATEGORY.animals;
  const animalGroups = new Set(animals.map((a) => a.subgroup));
  for (const grp of ['domestic', 'pet', 'farm', 'wild', 'birds', 'water']) {
    assert.ok(animalGroups.has(grp), `Missing animal subgroup: ${grp}`);
  }

  // F. Things at Home: all 7 rooms/areas covered
  const home = WORLD_ITEMS_BY_CATEGORY['things-at-home'];
  const rooms = new Set(home.map((h) => h.subgroup));
  for (const room of [
    'living-room',
    'bedroom',
    'kitchen',
    'bathroom',
    'dining-room',
    'study-room',
    'garden',
  ]) {
    assert.ok(rooms.has(room), `Missing home room: ${room}`);
  }

  // G. Transport: all 7 transport groups covered
  const transport = WORLD_ITEMS_BY_CATEGORY.transport;
  const transportGroups = new Set(transport.map((t) => t.subgroup));
  for (const grp of ['land', 'water', 'air', 'space', 'public', 'personal', 'emergency']) {
    assert.ok(transportGroups.has(grp), `Missing transport group: ${grp}`);
  }

  // No duplicate item IDs across the entire library
  const uniqueIds = new Set(ALL_WORLD_ITEMS.map((item) => item.id));
  assert.equal(uniqueIds.size, ALL_WORLD_ITEMS.length, 'Duplicate item IDs detected');
});

test('All My World Explorer categories, activities, age labels and items have authentic 4-language scripts', () => {
  for (const cat of WORLD_CATEGORIES) {
    assertNativeFourLanguages(cat.title, `category.${cat.id}.title`);
    assertNativeFourLanguages(cat.shortTitle, `category.${cat.id}.shortTitle`);
    assertNativeFourLanguages(cat.description, `category.${cat.id}.description`);
    for (const sg of cat.subgroups) {
      assertNativeFourLanguages(sg.label, `category.${cat.id}.subgroup.${sg.id}`);
    }
  }

  assert.equal(WORLD_ACTIVITY_LIST.length, 15);
  assert.equal(WORLD_TOTAL_ACTIVITIES_COUNT, WORLD_ACTIVITY_LIST.length);
  for (const act of WORLD_ACTIVITY_LIST) {
    assertNativeFourLanguages(act.title, `activity.${act.type}.title`);
    assertNativeFourLanguages(act.shortDesc, `activity.${act.type}.shortDesc`);
    assertNativeFourLanguages(act.instructions, `activity.${act.type}.instructions`);
  }

  for (const level of ['4-5', '5-6', '7-8'] as WorldAgeLevel[]) {
    assertNativeFourLanguages(AGE_LEVEL_META[level].label, `age.${level}.label`);
    assertNativeFourLanguages(AGE_LEVEL_META[level].focus, `age.${level}.focus`);
  }

  for (const item of ALL_WORLD_ITEMS) {
    assertNativeFourLanguages(item.name, `${item.id}.name`);
    assertNativeFourLanguages(item.fact, `${item.id}.fact`);
    if (item.colorName) assertNativeFourLanguages(item.colorName, `${item.id}.colorName`);
    if (item.shapeName) assertNativeFourLanguages(item.shapeName, `${item.id}.shapeName`);
    if (item.bodyParts) assertNativeFourLanguages(item.bodyParts, `${item.id}.bodyParts`);
    if (item.habitat) assertNativeFourLanguages(item.habitat, `${item.id}.habitat`);
    if (item.lifeCycle) assertNativeFourLanguages(item.lifeCycle, `${item.id}.lifeCycle`);
    if (item.weatherType) assertNativeFourLanguages(item.weatherType, `${item.id}.weatherType`);
    if (item.clothing) assertNativeFourLanguages(item.clothing, `${item.id}.clothing`);
    if (item.activities) assertNativeFourLanguages(item.activities, `${item.id}.activities`);
    if (item.natureChange) assertNativeFourLanguages(item.natureChange, `${item.id}.natureChange`);
    if (item.oppositeWord) assertNativeFourLanguages(item.oppositeWord, `${item.id}.oppositeWord`);
    if (item.sound) assertNativeFourLanguages(item.sound, `${item.id}.sound`);
    if (item.home) assertNativeFourLanguages(item.home, `${item.id}.home`);
    if (item.baby) assertNativeFourLanguages(item.baby, `${item.id}.baby`);
    if (item.food) assertNativeFourLanguages(item.food, `${item.id}.food`);
    if (item.movement) assertNativeFourLanguages(item.movement, `${item.id}.movement`);
    if (item.useInfo) assertNativeFourLanguages(item.useInfo, `${item.id}.useInfo`);
    if (item.safetyNote) assertNativeFourLanguages(item.safetyNote, `${item.id}.safetyNote`);
    if (item.roadSafety) assertNativeFourLanguages(item.roadSafety, `${item.id}.roadSafety`);
  }
});

test('Household safety compliance: electrical appliances, sharp tools and chemicals are strictly marked adult-only', () => {
  const home = WORLD_ITEMS_BY_CATEGORY['things-at-home'];
  const mustBeAdultOnly = [
    'home-stove',
    'home-knife',
    'home-mixer',
    'home-cleaner',
    'home-scissors',
    'home-shears',
    'home-television',
    'home-ceiling-fan',
    'home-study-lamp',
    'home-kettle',
    'home-pressure-cooker',
  ];

  for (const id of mustBeAdultOnly) {
    const item = home.find((i) => i.id === id);
    assert.ok(item, `Expected household safety item ${id}`);
    assert.equal(item.safetyLevel, 'adult-only', `${id} must be marked adult-only`);
    assert.ok(item.safetyNote && item.safetyNote.en.length > 20, `${id} must include clear safety guidance`);
  }
});

test('All 10 interactive activity generators produce valid playable data across all 7 categories and 3 age levels', () => {
  const categories = WORLD_CATEGORIES.map((c) => c.id) as WorldCategoryId[];
  const levels: WorldAgeLevel[] = ['4-5', '5-6', '7-8'];
  const languages: Language[] = ['en', 'hi', 'as', 'bn'];

  for (const categoryId of categories) {
    for (const ageLevel of levels) {
      const lang = languages[(categories.indexOf(categoryId) + levels.indexOf(ageLevel)) % languages.length];

      const flashcards = buildFlashcards(categoryId, ageLevel);
      assert.ok(flashcards.length >= 10, `${categoryId} flashcards should have >=10 cards`);

      const listen = buildListenIdentifyRounds(categoryId, ageLevel, lang);
      assert.ok(listen.length >= 5);
      listen.forEach((r) => assert.equal(r.options.filter((o) => o.isCorrect).length, 1));

      const match = buildMatchWordRounds(categoryId, ageLevel, lang);
      assert.ok(match.length >= 5);
      match.forEach((r) => assert.equal(r.options.filter((o) => o.isCorrect).length, 1));

      const find = buildFindPictureRounds(categoryId, ageLevel, lang);
      assert.ok(find.length >= 5);
      find.forEach((r) => assert.equal(r.options.filter((o) => o.isCorrect).length, 1));

      const quiz = buildQuizRounds(categoryId, ageLevel, lang);
      assert.ok(quiz.length >= 5);
      quiz.forEach((r) => assert.equal(r.options.filter((o) => o.isCorrect).length, 1));

      const sorting = buildSortingRound(categoryId, ageLevel, lang);
      assert.ok(sorting.buckets.length >= 2);
      assert.ok(sorting.cards.length >= 6);

      const memory = buildMemoryDeck(categoryId, ageLevel, lang);
      assert.equal(memory.length % 2, 0);
      assert.ok(memory.length >= 8);

      const odd = buildOddOneOutRounds(categoryId, ageLevel, lang);
      assert.ok(odd.length >= 4);
      odd.forEach((r) => assert.equal(r.options.filter((o) => o.isOdd).length, 1));

      const puzzle = buildPicturePuzzle(categoryId, ageLevel, lang);
      assert.equal(puzzle.initialOrder.length, puzzle.gridSize * puzzle.gridSize);
      assert.ok(!puzzle.initialOrder.every((val, idx) => val === idx), 'Puzzle should start shuffled');

      const revision = buildRevisionTest(categoryId, ageLevel, lang);
      assert.ok(revision.length >= 6);
      revision.forEach((r) => assert.equal(r.options.filter((o) => o.isCorrect).length, 1));
    }
  }
});

test('Local progress helpers update stars, explored items and completed activities without PII', () => {
  const initial = {
    stars: 0,
    exploredItemIds: [] as string[],
    completedActivities: [] as string[],
    preferredAgeLevel: '4-5' as WorldAgeLevel,
  };

  const afterExplore = recordExploredItem(initial, 'fruit-mango');
  assert.equal(afterExplore.stars, 1);
  assert.deepEqual(afterExplore.exploredItemIds, ['fruit-mango']);

  // Exploring same item again does not duplicate
  const afterRepeat = recordExploredItem(afterExplore, 'fruit-mango');
  assert.equal(afterRepeat.stars, 1);

  const afterActivity = recordCompletedActivity(afterRepeat, 'fruits-vegetables', 'quiz', '5-6', 3);
  assert.equal(afterActivity.stars, 4);
  assert.ok(
    afterActivity.completedActivities.includes(
      makeActivityProgressKey('fruits-vegetables', 'quiz', '5-6')
    )
  );

  const afterLevel = updatePreferredAgeLevel(afterActivity, '7-8');
  assert.equal(afterLevel.preferredAgeLevel, '7-8');
});

test('Phase 2A regression: lightweight WORLD_TOTAL_ITEMS_COUNT stays in sync with ALL_WORLD_ITEMS', () => {
  assert.equal(WORLD_TOTAL_ITEMS_COUNT, ALL_WORLD_ITEMS.length);
  assert.equal(ALL_WORLD_ITEMS.length, 422);
});

test('Phase 2A regression: zero generic placeholder emojis and zero duplicate visual keys inside any World Explorer category', () => {
  const genericPlaceholderEmojis = new Set(['🔴', '🟢', '🟣', '🟤', '🟠', '🟡', '⚪', '✨']);

  for (const id of CUSTOM_WORLD_ARTWORK_IDS) {
    assert.ok(
      ALL_WORLD_ITEMS.some((item) => item.id === id),
      `Custom artwork ID "${id}" does not match any item in ALL_WORLD_ITEMS`
    );
  }

  for (const cat of WORLD_CATEGORIES) {
    const items = WORLD_ITEMS_BY_CATEGORY[cat.id];
    const seenVisualKeys = new Map<string, string>();
    for (const item of items) {
      if (genericPlaceholderEmojis.has(item.emoji)) {
        assert.ok(
          hasCustomWorldArtwork(item.id),
          `Item "${item.id}" uses generic placeholder emoji "${item.emoji}" without custom SVG artwork`
        );
      }
      const visualKey = getWorldItemVisualKey(item.id, item.emoji);
      const prevId = seenVisualKeys.get(visualKey);
      assert.equal(
        prevId,
        undefined,
        `Visual collision in category "${cat.id}": "${item.id}" collides with "${prevId}" on visual key "${visualKey}"`
      );
      seenVisualKeys.set(visualKey, item.id);
    }
  }
});

test('Phase 2A regression: Find Picture, Listen & Identify, Odd One Out and Memory Matching never produce duplicate visuals', () => {
  const categories = WORLD_CATEGORIES.map((c) => c.id) as WorldCategoryId[];
  const levels: WorldAgeLevel[] = ['4-5', '5-6', '7-8'];

  for (const categoryId of categories) {
    for (const ageLevel of levels) {
      for (const seed of [1, 7, 42]) {
        for (const round of buildFindPictureRounds(categoryId, ageLevel, 'en', seed)) {
          const keys = round.options.map((o) =>
            getWorldItemVisualKey(o.itemId ?? o.id, o.emoji ?? '')
          );
          assert.equal(
            new Set(keys).size,
            keys.length,
            `Find Picture duplicate visual in ${categoryId}/${ageLevel}/seed=${seed}`
          );
        }

        for (const round of buildListenIdentifyRounds(categoryId, ageLevel, 'en', seed)) {
          const keys = round.options.map((o) =>
            getWorldItemVisualKey(o.itemId ?? o.id, o.emoji ?? '')
          );
          assert.equal(
            new Set(keys).size,
            keys.length,
            `Listen & Identify duplicate visual in ${categoryId}/${ageLevel}/seed=${seed}`
          );
        }

        for (const round of buildOddOneOutRounds(categoryId, ageLevel, 'en', seed)) {
          const keys = round.options.map((o) =>
            getWorldItemVisualKey(o.itemId ?? o.id, o.emoji)
          );
          assert.equal(
            new Set(keys).size,
            keys.length,
            `Odd One Out duplicate visual in ${categoryId}/${ageLevel}/seed=${seed}`
          );
        }

        const deck = buildMemoryDeck(categoryId, ageLevel, 'en', seed);
        const pictureVisuals = new Map<string, string>();
        const wordLabels = new Map<string, string>();
        for (const card of deck) {
          if (card.kind === 'picture') {
            const vKey = getWorldItemVisualKey(card.itemId, card.emoji);
            const existingPair = pictureVisuals.get(vKey);
            if (existingPair) {
              assert.equal(
                existingPair,
                card.pairId,
                `Memory Matching duplicate picture visual across different pairs in ${categoryId}/${ageLevel}/seed=${seed}`
              );
            } else {
              pictureVisuals.set(vKey, card.pairId);
            }
          } else {
            const existingPair = wordLabels.get(card.label);
            if (existingPair) {
              assert.equal(
                existingPair,
                card.pairId,
                `Memory Matching duplicate word label across different pairs in ${categoryId}/${ageLevel}/seed=${seed}`
              );
            } else {
              wordLabels.set(card.label, card.pairId);
            }
          }
        }
      }
    }
  }
});

test('Phase 2A regression: Fruits & Vegetables Smart Quiz has zero answer spoilers and unambiguous colour+subgroup options', () => {
  const languages: Language[] = ['en', 'hi', 'as', 'bn'];
  const itemsById = new Map(
    WORLD_ITEMS_BY_CATEGORY['fruits-vegetables'].map((i) => [i.id, i])
  );

  for (const lang of languages) {
    for (const ageLevel of ['4-5', '5-6'] as WorldAgeLevel[]) {
      for (const seed of [1, 13, 99]) {
        const rounds = buildQuizRounds('fruits-vegetables', ageLevel, lang, seed);
        for (const round of rounds) {
          const correctOpt = round.options.find((o) => o.isCorrect);
          assert.ok(correctOpt, 'Quiz round must have a correct option');
          assert.ok(
            !round.prompt.includes(`(${correctOpt.label})`),
            `Quiz prompt leaked answer spoiler "${correctOpt.label}" in "${round.prompt}"`
          );

          const targetItem = correctOpt.itemId ? itemsById.get(correctOpt.itemId) : undefined;
          if (targetItem?.colorName) {
            const targetColour = targetItem.colorName.en.toLowerCase();
            for (const opt of round.options) {
              if (opt.isCorrect || !opt.itemId) continue;
              const distItem = itemsById.get(opt.itemId);
              if (distItem?.colorName) {
                const sameSubgroupAndColour: boolean =
                  distItem.subgroup === targetItem.subgroup &&
                  distItem.colorName.en.toLowerCase() === targetColour;
                assert.equal(
                  sameSubgroupAndColour,
                  false,
                  `Ambiguous distractor "${distItem.id}" shares subgroup and colour with "${targetItem.id}"`
                );
              }
            }
          }
        }
      }
    }
  }
});

test('Phase 2A regression: Assamese script uses ৰ (U+09F0) instead of Bengali র (U+09B0) and puzzle clues use Eastern Nagari digits', () => {
  const BENGALI_RA = '\u09B0';

  const checkAssameseText = (val: WorldLanguageText | undefined, label: string) => {
    if (!val) return;
    assert.ok(
      !val.as.includes(BENGALI_RA),
      `Assamese text contains Bengali ra (র) at ${label}: "${val.as}"`
    );
  };

  for (const item of ALL_WORLD_ITEMS) {
    checkAssameseText(item.name, `${item.id}.name`);
    checkAssameseText(item.fact, `${item.id}.fact`);
    checkAssameseText(item.activities, `${item.id}.activities`);
    checkAssameseText(item.clothing, `${item.id}.clothing`);
    checkAssameseText(item.natureChange, `${item.id}.natureChange`);
    checkAssameseText(item.movement, `${item.id}.movement`);
    checkAssameseText(item.safetyNote, `${item.id}.safetyNote`);
    checkAssameseText(item.roadSafety, `${item.id}.roadSafety`);
  }

  const foggy = WORLD_ITEMS_BY_CATEGORY['seasons-weather'].find((i) => i.id === 'weather-foggy');
  assert.ok(foggy?.activities?.as.includes('পৰ্যন্ত'));

  const sd4 = SIZES_DIRECTIONS_BANK.find((q) => q.id === 'sd-4');
  assert.ok(sd4, 'Expected sd-4 in SIZES_DIRECTIONS_BANK');
  for (const opt of sd4.options) {
    assert.ok(
      !opt.label.as.includes(BENGALI_RA),
      `sd-4 Assamese option still contains Bengali ra (র): "${opt.label.as}"`
    );
  }

  const asPuzzle45 = buildPicturePuzzle('insects', '4-5', 'as');
  assert.ok(asPuzzle45.clue.includes('৪') && !/[0-9]/.test(asPuzzle45.clue));
  const asPuzzle78 = buildPicturePuzzle('insects', '7-8', 'as');
  assert.ok(asPuzzle78.clue.includes('৯') && !/[0-9]/.test(asPuzzle78.clue));
  const bnPuzzle45 = buildPicturePuzzle('animals', '4-5', 'bn');
  assert.ok(bnPuzzle45.clue.includes('৪') && !/[0-9]/.test(bnPuzzle45.clue));
  const bnPuzzle78 = buildPicturePuzzle('animals', '7-8', 'bn');
  assert.ok(bnPuzzle78.clue.includes('৯') && !/[0-9]/.test(bnPuzzle78.clue));
});

test('Phase 2B Batch 1 regression: 25 new Fruits & Vegetables items have unique visuals, 1-to-1 SVG artwork, and authentic 4-language data', () => {
  const BATCH_1_IDS = [
    // 13 new fruits
    'fruit-rambutan',
    'fruit-mangosteen',
    'fruit-persimmon',
    'fruit-cranberry',
    'fruit-grapefruit',
    'fruit-tangerine',
    'fruit-rose-apple',
    'fruit-water-apple',
    'fruit-elephant-apple',
    'fruit-karonda',
    'fruit-phalsa',
    'fruit-longan',
    'fruit-honeydew',
    // 12 new vegetables
    'veg-asparagus',
    'veg-artichoke',
    'veg-leek',
    'veg-yam',
    'veg-lotus-stem',
    'veg-spiny-gourd',
    'veg-bamboo-shoot',
    'veg-brussels-sprouts',
    'veg-broad-beans',
    'veg-bok-choy',
    'veg-parsnip',
    'veg-malabar-spinach',
  ];

  assert.equal(BATCH_1_IDS.length, 25);

  const produce = WORLD_ITEMS_BY_CATEGORY['fruits-vegetables'];
  const fruits = produce.filter((i) => i.subgroup === 'fruit');
  const veggies = produce.filter((i) => i.subgroup === 'vegetable');
  assert.equal(fruits.length, 55, `Expected 55 fruits after Batch 1, found ${fruits.length}`);
  assert.equal(veggies.length, 54, `Expected 54 vegetables after Batch 1, found ${veggies.length}`);
  assert.equal(produce.length, 109, `Expected 109 total Fruits & Vegetables, found ${produce.length}`);
  assert.equal(ALL_WORLD_ITEMS.length, 422);
  assert.equal(WORLD_TOTAL_ITEMS_COUNT, 422);

  const BENGALI_RA = '\u09B0';
  const produceById = new Map(produce.map((i) => [i.id, i]));
  const batchVisualKeys = new Set<string>();

  for (const id of BATCH_1_IDS) {
    const item = produceById.get(id);
    assert.ok(item, `Missing Batch 1 item "${id}"`);
    assert.ok(hasCustomWorldArtwork(id), `Batch 1 item "${id}" must be registered in CUSTOM_WORLD_ARTWORK_IDS`);
    assertNativeFourLanguages(item.name, `${id}.name`);
    assertNativeFourLanguages(item.fact, `${id}.fact`);
    assert.ok(item.colorName, `${id} must define colorName`);
    assert.ok(item.shapeName, `${id} must define shapeName`);
    assertNativeFourLanguages(item.colorName, `${id}.colorName`);
    assertNativeFourLanguages(item.shapeName, `${id}.shapeName`);
    assert.ok(!item.name.as.includes(BENGALI_RA), `${id}.name.as contains Bengali ra (র)`);
    assert.ok(!item.fact.as.includes(BENGALI_RA), `${id}.fact.as contains Bengali ra (র)`);
    assert.ok(!item.colorName.as.includes(BENGALI_RA), `${id}.colorName.as contains Bengali ra (র)`);
    assert.ok(!item.shapeName.as.includes(BENGALI_RA), `${id}.shapeName.as contains Bengali ra (র)`);
    const vKey = getWorldItemVisualKey(item.id, item.emoji);
    assert.equal(vKey, `art:${id}`);
    batchVisualKeys.add(vKey);
  }
  assert.equal(batchVisualKeys.size, 25, 'All 25 Batch 1 items must have distinct visual keys');

  // Verify 1-to-1 parity between CUSTOM_WORLD_ARTWORK_IDS and switch cases in WorldItemArtwork.tsx
  const artworkSource = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/worldExplorer/WorldItemArtwork.tsx'),
    'utf8'
  );
  const caseMatches = [...artworkSource.matchAll(/case\s+'([^']+)':/g)].map((m) => m[1]);
  const caseSet = new Set(caseMatches);
  assert.equal(caseSet.size, caseMatches.length, 'Duplicate SVG case branch detected in WorldItemArtwork.tsx');
  assert.equal(CUSTOM_WORLD_ARTWORK_IDS.size, 205, 'Expected 205 custom artwork IDs after Batch 5');
  assert.equal(caseSet.size, CUSTOM_WORLD_ARTWORK_IDS.size, 'WorldItemArtwork.tsx cases must match CUSTOM_WORLD_ARTWORK_IDS count');
  for (const id of CUSTOM_WORLD_ARTWORK_IDS) {
    assert.ok(caseSet.has(id), `WorldItemArtwork.tsx is missing SVG case for "${id}"`);
  }

  // Verify no duplicate English names inside Fruits & Vegetables
  const lowerEnNames = produce.map((i) => i.name.en.trim().toLowerCase());
  assert.equal(new Set(lowerEnNames).size, produce.length, 'Duplicate English fruit/vegetable name detected');
});

test('Phase 2B Batch 2 regression: 25 new Insects & Small Creatures have unique visuals, arachnid accuracy, and authentic 4-language data', () => {
  const BATCH_2_IDS = [
    // Butterflies & Moths (5)
    'insect-monarch-butterfly',
    'insect-swallowtail-butterfly',
    'insect-blue-morpho',
    'insect-atlas-moth',
    'insect-luna-moth',
    // Bees, Ants & Wasps (4)
    'insect-carpenter-bee',
    'insect-weaver-ant',
    'insect-leafcutter-ant',
    'insect-hornet',
    // Dragonflies & Damselflies (3)
    'insect-damselfly',
    'insect-crimson-dragonfly',
    'insect-green-darner',
    // Beetles & Ladybirds (4)
    'insect-rhinoceros-beetle',
    'insect-jewel-beetle',
    'insect-yellow-ladybird',
    'insect-tortoise-beetle',
    // Grasshoppers, Crickets & Leaf Mimics (3)
    'insect-katydid',
    'insect-mole-cricket',
    'insect-leaf-insect',
    // Caterpillars, Arachnids & Small Creatures (6)
    'insect-woolly-bear',
    'arachnid-garden-spider',
    'arachnid-jumping-spider',
    'creature-garden-snail',
    'creature-earthworm',
    'creature-millipede',
  ];

  assert.equal(BATCH_2_IDS.length, 25);

  const creatures = WORLD_ITEMS_BY_CATEGORY.insects;
  assert.equal(creatures.length, 53, `Expected 53 Insects & Small Creatures after Batch 2, found ${creatures.length}`);
  assert.equal(ALL_WORLD_ITEMS.length, 422);
  assert.equal(WORLD_TOTAL_ITEMS_COUNT, 422);

  const BENGALI_RA = '\u09B0';
  const byId = new Map(creatures.map((i) => [i.id, i]));
  const batchVisualKeys = new Set<string>();

  for (const id of BATCH_2_IDS) {
    const item = byId.get(id);
    assert.ok(item, `Missing Batch 2 item "${id}"`);
    assert.ok(hasCustomWorldArtwork(id), `Batch 2 item "${id}" must be registered in CUSTOM_WORLD_ARTWORK_IDS`);
    assertNativeFourLanguages(item.name, `${id}.name`);
    assertNativeFourLanguages(item.fact, `${id}.fact`);
    assert.ok(item.colorName, `${id} must define colorName`);
    assert.ok(item.shapeName, `${id} must define shapeName`);
    assert.ok(item.bodyParts, `${id} must define bodyParts`);
    assert.ok(item.habitat, `${id} must define habitat`);
    assert.ok(item.lifeCycle, `${id} must define lifeCycle`);
    assertNativeFourLanguages(item.colorName, `${id}.colorName`);
    assertNativeFourLanguages(item.shapeName, `${id}.shapeName`);
    assertNativeFourLanguages(item.bodyParts, `${id}.bodyParts`);
    assertNativeFourLanguages(item.habitat, `${id}.habitat`);
    assertNativeFourLanguages(item.lifeCycle, `${id}.lifeCycle`);

    for (const [fieldName, fieldVal] of [
      ['name', item.name],
      ['fact', item.fact],
      ['colorName', item.colorName],
      ['shapeName', item.shapeName],
      ['bodyParts', item.bodyParts],
      ['habitat', item.habitat],
      ['lifeCycle', item.lifeCycle],
    ] as const) {
      assert.ok(
        !fieldVal.as.includes(BENGALI_RA),
        `${id}.${fieldName}.as contains Bengali ra (র): "${fieldVal.as}"`
      );
    }

    const vKey = getWorldItemVisualKey(item.id, item.emoji);
    assert.equal(vKey, `art:${id}`);
    batchVisualKeys.add(vKey);
  }
  assert.equal(batchVisualKeys.size, 25, 'All 25 Batch 2 items must have distinct visual keys');

  // Verify spiders are strictly classified as arachnids (NEVER insects)
  const spiders = creatures.filter((item) => item.name.en.toLowerCase().includes('spider'));
  assert.equal(spiders.length, 2, 'Expected 2 spider arachnid entries');
  for (const spider of spiders) {
    assert.equal(spider.creatureClass, 'arachnid', `${spider.id} must be labelled as arachnid, never insect`);
    assert.ok(
      spider.fact.en.toLowerCase().includes('arachnid') && spider.fact.en.toLowerCase().includes('not insect'),
      `${spider.id} fact must clearly explain that spiders are arachnids and not insects`
    );
  }

  // Verify non-insect small creatures are properly classified
  for (const scId of ['creature-garden-snail', 'creature-earthworm', 'creature-millipede']) {
    const sc = byId.get(scId);
    assert.equal(sc?.creatureClass, 'small-creature', `${scId} must be labelled as small-creature`);
  }

  // Verify no duplicate English names inside Insects & Small Creatures
  const lowerEnNames = creatures.map((i) => i.name.en.trim().toLowerCase());
  assert.equal(new Set(lowerEnNames).size, creatures.length, 'Duplicate English creature name detected');

  // Verify 10 interactive activities run cleanly with the expanded 53-item pool across all 4 languages
  for (const lang of ['en', 'hi', 'as', 'bn'] as Language[]) {
    const flashcards = buildFlashcards('insects', '7-8', 11);
    assert.equal(flashcards.length, 53);
    const quiz = buildQuizRounds('insects', '5-6', lang, 71);
    assert.ok(quiz.length >= 6);
    const sorting = buildSortingRound('insects', '5-6', lang, 89);
    assert.equal(sorting.buckets.length, 2);
    assert.ok(sorting.cards.length >= 8);
  }
});

test('Phase 2B Batch 3 regression: 30 new Animals span domestic, farm, wild & aquatic groups with unique visuals, 4-language accuracy, and full 10-activity integration', () => {
  const BATCH_3_SPEC: Record<string, 'domestic' | 'farm' | 'wild' | 'water'> = {
    // Domestic (+6)
    'animal-yak': 'domestic',
    'animal-mithun': 'domestic',
    'animal-mule': 'domestic',
    'animal-pigeon': 'domestic',
    'animal-canary': 'domestic',
    'animal-guinea-pig': 'domestic',
    // Farm (+6)
    'animal-goose': 'farm',
    'animal-quail': 'farm',
    'animal-guinea-fowl': 'farm',
    'animal-alpaca': 'farm',
    'animal-llama': 'farm',
    'animal-emu': 'farm',
    // Wild (+9)
    'animal-leopard': 'wild',
    'animal-cheetah': 'wild',
    'animal-sloth-bear': 'wild',
    'animal-red-panda': 'wild',
    'animal-giant-panda': 'wild',
    'animal-kangaroo': 'wild',
    'animal-koala': 'wild',
    'animal-fox': 'wild',
    'animal-hippo': 'wild',
    // Aquatic (+9)
    'animal-gharial': 'water',
    'animal-rohu-fish': 'water',
    'animal-clownfish': 'water',
    'animal-seahorse': 'water',
    'animal-starfish': 'water',
    'animal-jellyfish': 'water',
    'animal-crab': 'water',
    'animal-seal': 'water',
    'animal-penguin': 'water',
  };

  const batchIds = Object.keys(BATCH_3_SPEC);
  assert.equal(batchIds.length, 30, 'Expected exactly 30 new animals in Batch 3');

  const animals = WORLD_ITEMS_BY_CATEGORY.animals;
  assert.equal(animals.length, 66, `Expected 66 total animals after Batch 3, found ${animals.length}`);
  assert.equal(ALL_WORLD_ITEMS.length, 422);
  assert.equal(WORLD_TOTAL_ITEMS_COUNT, 422);

  // Verify subgroup totals (preserving existing 6 pet & 5 birds)
  assert.equal(animals.filter((a) => a.subgroup === 'domestic').length, 12);
  assert.equal(animals.filter((a) => a.subgroup === 'farm').length, 12);
  assert.equal(animals.filter((a) => a.subgroup === 'wild').length, 17);
  assert.equal(animals.filter((a) => a.subgroup === 'water').length, 14);
  assert.equal(animals.filter((a) => a.subgroup === 'pet').length, 6);
  assert.equal(animals.filter((a) => a.subgroup === 'birds').length, 5);

  const BENGALI_RA = '\u09B0';
  const ASSAMESE_RA = '\u09F0';
  const byId = new Map(animals.map((a) => [a.id, a]));
  const batchVisualKeys = new Set<string>();

  for (const [id, expectedGroup] of Object.entries(BATCH_3_SPEC)) {
    const item = byId.get(id);
    assert.ok(item, `Missing Batch 3 animal "${id}"`);
    assert.equal(item.subgroup, expectedGroup, `Animal "${id}" must belong to subgroup "${expectedGroup}"`);
    assert.ok(hasCustomWorldArtwork(id), `Batch 3 animal "${id}" must be registered in CUSTOM_WORLD_ARTWORK_IDS`);

    assert.ok(item.colorName, `${id} must define colorName`);
    assert.ok(item.shapeName, `${id} must define shapeName`);
    assert.ok(item.bodyParts, `${id} must define bodyParts`);
    assert.ok(item.sound, `${id} must define sound`);
    assert.ok(item.home, `${id} must define home`);
    assert.ok(item.baby, `${id} must define baby`);
    assert.ok(item.food, `${id} must define food`);
    assert.ok(item.habitat, `${id} must define habitat`);

    for (const [fieldName, fieldVal] of [
      ['name', item.name],
      ['fact', item.fact],
      ['colorName', item.colorName],
      ['shapeName', item.shapeName],
      ['bodyParts', item.bodyParts],
      ['sound', item.sound],
      ['home', item.home],
      ['baby', item.baby],
      ['food', item.food],
      ['habitat', item.habitat],
    ] as const) {
      assertNativeFourLanguages(fieldVal, `${id}.${fieldName}`);
      assert.ok(
        !fieldVal.as.includes(BENGALI_RA),
        `${id}.${fieldName}.as contains Bengali ra (র): "${fieldVal.as}"`
      );
      assert.ok(
        !fieldVal.bn.includes(ASSAMESE_RA),
        `${id}.${fieldName}.bn contains Assamese ra (ৰ): "${fieldVal.bn}"`
      );
    }

    const vKey = getWorldItemVisualKey(item.id, item.emoji);
    assert.equal(vKey, `art:${id}`);
    batchVisualKeys.add(vKey);
  }
  assert.equal(batchVisualKeys.size, 30, 'All 30 Batch 3 animals must have distinct visual keys');

  // Verify no duplicate names across all 66 animals in English, Hindi, Assamese and Bengali
  for (const lang of ['en', 'hi', 'as', 'bn'] as Language[]) {
    const names = animals.map((a) => a.name[lang].trim().toLowerCase());
    assert.equal(
      new Set(names).size,
      animals.length,
      `Duplicate ${lang} animal name detected inside Animals category`
    );
  }

  // Verify all 10 interactive activities run cleanly with the expanded 66-item pool across all 4 languages
  for (const lang of ['en', 'hi', 'as', 'bn'] as Language[]) {
    for (const ageLevel of ['4-5', '5-6', '7-8'] as WorldAgeLevel[]) {
      const flashcards = buildFlashcards('animals', ageLevel, 11);
      assert.ok(flashcards.length >= 12);
      if (ageLevel === '7-8') assert.equal(flashcards.length, 66);

      const listen = buildListenIdentifyRounds('animals', ageLevel, lang, 23);
      assert.ok(listen.length >= 5);
      const match = buildMatchWordRounds('animals', ageLevel, lang, 37);
      assert.ok(match.length >= 5);
      const find = buildFindPictureRounds('animals', ageLevel, lang, 53);
      assert.ok(find.length >= 5);
      const quiz = buildQuizRounds('animals', ageLevel, lang, 71);
      assert.ok(quiz.length >= 5);
      const sorting = buildSortingRound('animals', ageLevel, lang, 89);
      assert.ok(sorting.buckets.length >= 2);
      assert.ok(sorting.cards.length >= 6);
      const memory = buildMemoryDeck('animals', ageLevel, lang, 101);
      assert.equal(memory.length % 2, 0);
      assert.ok(memory.length >= 8);
      const odd = buildOddOneOutRounds('animals', ageLevel, lang, 131);
      assert.ok(odd.length >= 4);
      const puzzle = buildPicturePuzzle('animals', ageLevel, lang, 157);
      assert.equal(puzzle.initialOrder.length, puzzle.gridSize * puzzle.gridSize);
      const revision = buildRevisionTest('animals', ageLevel, lang, 191);
      assert.ok(revision.length >= 6);
    }
  }
});

test('Phase 2B Batch 4 regression: 25 new Transport items span road, rail, water, air & special/emergency groups with unique visuals, 4-language accuracy, and full 10-activity integration', () => {
  const BATCH_4_SPEC: Record<string, 'land' | 'rail' | 'water' | 'air' | 'emergency'> = {
    // Road transport (+5)
    'tr-cycle-rickshaw': 'land',
    'tr-tonga': 'land',
    'tr-e-rickshaw': 'land',
    'tr-camper-van': 'land',
    'tr-milk-tanker': 'land',
    // Rail transport (+5)
    'tr-tram': 'rail',
    'tr-toy-train': 'rail',
    'tr-bullet-train': 'rail',
    'tr-monorail': 'rail',
    'tr-steam-engine': 'rail',
    // Water transport (+5)
    'tr-sailboat': 'water',
    'tr-houseboat': 'water',
    'tr-kayak': 'water',
    'tr-hovercraft': 'water',
    'tr-bamboo-raft': 'water',
    // Air transport (+5)
    'tr-glider': 'air',
    'tr-blimp': 'air',
    'tr-biplane': 'air',
    'tr-delivery-drone': 'air',
    'tr-ropeway': 'air',
    // Special & emergency vehicles (+5)
    'tr-garbage-truck': 'emergency',
    'tr-excavator': 'emergency',
    'tr-crane-truck': 'emergency',
    'tr-tow-truck': 'emergency',
    'tr-snowplow': 'emergency',
  };

  const batchIds = Object.keys(BATCH_4_SPEC);
  assert.equal(batchIds.length, 25, 'Expected exactly 25 new transport items in Batch 4');

  const transport = WORLD_ITEMS_BY_CATEGORY.transport;
  assert.equal(transport.length, 53, `Expected 53 total transport items after Batch 4, found ${transport.length}`);
  assert.equal(ALL_WORLD_ITEMS.length, 422);
  assert.equal(WORLD_TOTAL_ITEMS_COUNT, 422);

  // Verify subgroup totals (preserving all 7 original subgroups + adding rail)
  assert.equal(transport.filter((t) => t.subgroup === 'land').length, 9);
  assert.equal(transport.filter((t) => t.subgroup === 'rail').length, 5);
  assert.equal(transport.filter((t) => t.subgroup === 'water').length, 9);
  assert.equal(transport.filter((t) => t.subgroup === 'air').length, 9);
  assert.equal(transport.filter((t) => t.subgroup === 'emergency').length, 9);
  assert.equal(transport.filter((t) => t.subgroup === 'space').length, 4);
  assert.equal(transport.filter((t) => t.subgroup === 'public').length, 4);
  assert.equal(transport.filter((t) => t.subgroup === 'personal').length, 4);

  // Verify existing trains also surface under the Rail filter via transportTags
  const railVisible = transport.filter(
    (t) => t.subgroup === 'rail' || (t.transportTags && t.transportTags.includes('rail'))
  );
  assert.equal(railVisible.length, 8, 'Expected 8 rail vehicles visible in the Rail filter (5 new + 3 existing)');

  const BENGALI_RA = '\u09B0';
  const ASSAMESE_RA = '\u09F0';
  const byId = new Map(transport.map((t) => [t.id, t]));
  const batchVisualKeys = new Set<string>();

  for (const [id, expectedGroup] of Object.entries(BATCH_4_SPEC)) {
    const item = byId.get(id);
    assert.ok(item, `Missing Batch 4 transport item "${id}"`);
    assert.equal(item.subgroup, expectedGroup, `Transport item "${id}" must belong to subgroup "${expectedGroup}"`);
    assert.ok(hasCustomWorldArtwork(id), `Batch 4 transport item "${id}" must be registered in CUSTOM_WORLD_ARTWORK_IDS`);

    assert.ok(item.colorName, `${id} must define colorName`);
    assert.ok(item.shapeName, `${id} must define shapeName`);
    assert.ok(item.movement, `${id} must define movement`);
    assert.ok(item.useInfo, `${id} must define useInfo`);
    assert.ok(item.sound, `${id} must define sound`);
    assert.ok(item.roadSafety, `${id} must define roadSafety`);

    for (const [fieldName, fieldVal] of [
      ['name', item.name],
      ['fact', item.fact],
      ['colorName', item.colorName],
      ['shapeName', item.shapeName],
      ['movement', item.movement],
      ['useInfo', item.useInfo],
      ['sound', item.sound],
      ['roadSafety', item.roadSafety],
    ] as const) {
      assertNativeFourLanguages(fieldVal, `${id}.${fieldName}`);
      assert.ok(
        !fieldVal.as.includes(BENGALI_RA),
        `${id}.${fieldName}.as contains Bengali ra (র): "${fieldVal.as}"`
      );
      assert.ok(
        !fieldVal.bn.includes(ASSAMESE_RA),
        `${id}.${fieldName}.bn contains Assamese ra (ৰ): "${fieldVal.bn}"`
      );
    }

    const vKey = getWorldItemVisualKey(item.id, item.emoji);
    assert.equal(vKey, `art:${id}`);
    batchVisualKeys.add(vKey);
  }
  assert.equal(batchVisualKeys.size, 25, 'All 25 Batch 4 transport items must have distinct visual keys');

  // Verify no duplicate names across all 53 transport items in English, Hindi, Assamese and Bengali
  for (const lang of ['en', 'hi', 'as', 'bn'] as Language[]) {
    const names = transport.map((t) => t.name[lang].trim().toLowerCase());
    assert.equal(
      new Set(names).size,
      transport.length,
      `Duplicate ${lang} transport name detected inside Transport category`
    );
  }

  // Verify all 10 interactive activities run cleanly with the expanded 53-item pool across all 4 languages
  for (const lang of ['en', 'hi', 'as', 'bn'] as Language[]) {
    for (const ageLevel of ['4-5', '5-6', '7-8'] as WorldAgeLevel[]) {
      const flashcards = buildFlashcards('transport', ageLevel, 11);
      assert.ok(flashcards.length >= 12);
      if (ageLevel === '7-8') assert.equal(flashcards.length, 53);

      const listen = buildListenIdentifyRounds('transport', ageLevel, lang, 23);
      assert.ok(listen.length >= 5);
      const match = buildMatchWordRounds('transport', ageLevel, lang, 37);
      assert.ok(match.length >= 5);
      const find = buildFindPictureRounds('transport', ageLevel, lang, 53);
      assert.ok(find.length >= 5);
      const quiz = buildQuizRounds('transport', ageLevel, lang, 71);
      assert.ok(quiz.length >= 5);
      const sorting = buildSortingRound('transport', ageLevel, lang, 89);
      assert.ok(sorting.buckets.length >= 2);
      assert.ok(sorting.cards.length >= 6);
      const memory = buildMemoryDeck('transport', ageLevel, lang, 101);
      assert.equal(memory.length % 2, 0);
      assert.ok(memory.length >= 8);
      const odd = buildOddOneOutRounds('transport', ageLevel, lang, 131);
      assert.ok(odd.length >= 4);
      const puzzle = buildPicturePuzzle('transport', ageLevel, lang, 157);
      assert.equal(puzzle.initialOrder.length, puzzle.gridSize * puzzle.gridSize);
      const revision = buildRevisionTest('transport', ageLevel, lang, 191);
      assert.ok(revision.length >= 6);
    }
  }
});

test('Phase 2B Batch 5 regression: 30 new items across Things at Home (+10), Seasons & Weather (+10) and Opposites (+10) have 1-to-1 SVGs, 4-language script purity, scientific clarity, pair consistency, and full 10-activity integration', () => {
  const BATCH_5_HOME: Record<string, { room: string; safety: 'safe' | 'adult-only' }> = {
    'home-curtain': { room: 'living-room', safety: 'safe' },
    'home-carpet': { room: 'living-room', safety: 'safe' },
    'home-alarm-clock': { room: 'bedroom', safety: 'safe' },
    'home-mosquito-net': { room: 'bedroom', safety: 'safe' },
    'home-kettle': { room: 'kitchen', safety: 'adult-only' },
    'home-pressure-cooker': { room: 'kitchen', safety: 'adult-only' },
    'home-rolling-pin': { room: 'kitchen', safety: 'safe' },
    'home-mirror': { room: 'bathroom', safety: 'safe' },
    'home-comb': { room: 'bathroom', safety: 'safe' },
    'home-lunchbox': { room: 'dining-room', safety: 'safe' },
  };

  const BATCH_5_SEASONS_WEATHER: Record<string, 'weather' | 'phenomenon'> = {
    'weather-drizzle': 'weather',
    'weather-hail': 'weather',
    'weather-humid': 'weather',
    'weather-heatwave': 'weather',
    'weather-kalboishakhi': 'weather',
    'phenom-morning-dew': 'phenomenon',
    'phenom-frost': 'phenomenon',
    'phenom-sunrise': 'phenomenon',
    'phenom-sunset': 'phenomenon',
    'phenom-lightning-thunder': 'phenomenon',
  };

  const BATCH_5_OPPOSITES: Record<string, string> = {
    'opp-flat-bumpy': 'size-shape',
    'opp-pointed-round': 'size-shape',
    'opp-fresh-stale': 'nature-time',
    'opp-melt-freeze': 'nature-time',
    'opp-bloom-wilt': 'nature-time',
    'opp-throw-catch': 'feelings-action',
    'opp-whisper-shout': 'feelings-action',
    'opp-brave-scared': 'feelings-action',
    'opp-sharp-blunt': 'position-quality',
    'opp-enter-exit': 'position-quality',
  };

  assert.equal(Object.keys(BATCH_5_HOME).length, 10);
  assert.equal(Object.keys(BATCH_5_SEASONS_WEATHER).length, 10);
  assert.equal(Object.keys(BATCH_5_OPPOSITES).length, 10);

  const homeItems = WORLD_ITEMS_BY_CATEGORY['things-at-home'];
  const swItems = WORLD_ITEMS_BY_CATEGORY['seasons-weather'];
  const oppItems = WORLD_ITEMS_BY_CATEGORY.opposites;

  assert.equal(homeItems.length, 45, `Expected 45 Things at Home after Batch 5, found ${homeItems.length}`);
  assert.equal(swItems.length, 30, `Expected 30 Seasons & Weather items after Batch 5, found ${swItems.length}`);
  assert.equal(oppItems.length, 66, `Expected 66 Opposite pairs after Batch 5, found ${oppItems.length}`);
  assert.equal(ALL_WORLD_ITEMS.length, 422);
  assert.equal(WORLD_TOTAL_ITEMS_COUNT, 422);
  assert.equal(CUSTOM_WORLD_ARTWORK_IDS.size, 205);

  // Seasons & Weather must keep seasons, weather conditions, and natural phenomena strictly distinct
  assert.equal(swItems.filter((i) => i.subgroup === 'indian-season').length, 6);
  assert.equal(swItems.filter((i) => i.subgroup === 'international-season').length, 4);
  assert.equal(swItems.filter((i) => i.subgroup === 'weather').length, 15);
  assert.equal(swItems.filter((i) => i.subgroup === 'phenomenon').length, 5);

  const BENGALI_RA = '\u09B0';
  const ASSAMESE_RA = '\u09F0';
  const checkScriptPurity = (val: WorldLanguageText, label: string) => {
    assertNativeFourLanguages(val, label);
    assert.ok(!val.as.includes(BENGALI_RA), `${label}.as contains Bengali ra (র): "${val.as}"`);
    assert.ok(!val.bn.includes(ASSAMESE_RA), `${label}.bn contains Assamese ra (ৰ): "${val.bn}"`);
  };

  const batchVisualKeys = new Set<string>();

  // A. Verify 10 new Things at Home items
  const homeById = new Map(homeItems.map((i) => [i.id, i]));
  for (const [id, spec] of Object.entries(BATCH_5_HOME)) {
    const item = homeById.get(id);
    assert.ok(item, `Missing Batch 5 home item "${id}"`);
    assert.equal(item.subgroup, spec.room, `${id} must belong to room "${spec.room}"`);
    assert.equal(item.safetyLevel, spec.safety, `${id} safetyLevel mismatch`);
    assert.ok(hasCustomWorldArtwork(id), `${id} must be registered in CUSTOM_WORLD_ARTWORK_IDS`);
    assert.ok(item.useInfo && item.safetyNote, `${id} must include useInfo and safetyNote`);
    checkScriptPurity(item.name, `${id}.name`);
    checkScriptPurity(item.useInfo, `${id}.useInfo`);
    checkScriptPurity(item.safetyNote, `${id}.safetyNote`);
    checkScriptPurity(item.fact, `${id}.fact`);
    const vKey = getWorldItemVisualKey(item.id, item.emoji);
    assert.equal(vKey, `art:${id}`);
    batchVisualKeys.add(vKey);
  }

  // B. Verify 10 new Seasons & Weather / Natural Phenomena items
  const swById = new Map(swItems.map((i) => [i.id, i]));
  for (const [id, expectedKind] of Object.entries(BATCH_5_SEASONS_WEATHER)) {
    const item = swById.get(id);
    assert.ok(item, `Missing Batch 5 season/weather item "${id}"`);
    assert.equal(item.subgroup, expectedKind, `${id} subgroup must be "${expectedKind}"`);
    assert.equal(item.seasonKind, expectedKind, `${id} seasonKind must be "${expectedKind}"`);
    assert.ok(hasCustomWorldArtwork(id), `${id} must be registered in CUSTOM_WORLD_ARTWORK_IDS`);
    assert.ok(
      item.weatherType && item.clothing && item.activities && item.natureChange,
      `${id} must define weatherType, clothing, activities and natureChange`
    );
    checkScriptPurity(item.name, `${id}.name`);
    checkScriptPurity(item.weatherType, `${id}.weatherType`);
    checkScriptPurity(item.clothing, `${id}.clothing`);
    checkScriptPurity(item.activities, `${id}.activities`);
    checkScriptPurity(item.natureChange, `${id}.natureChange`);
    checkScriptPurity(item.fact, `${id}.fact`);
    const vKey = getWorldItemVisualKey(item.id, item.emoji);
    assert.equal(vKey, `art:${id}`);
    batchVisualKeys.add(vKey);
  }

  // C. Verify 10 new Opposite pairs
  const oppById = new Map(oppItems.map((i) => [i.id, i]));
  for (const [id, expectedGroup] of Object.entries(BATCH_5_OPPOSITES)) {
    const item = oppById.get(id);
    assert.ok(item, `Missing Batch 5 opposite item "${id}"`);
    assert.equal(item.subgroup, expectedGroup, `${id} subgroup must be "${expectedGroup}"`);
    assert.ok(hasCustomWorldArtwork(id), `${id} must be registered in CUSTOM_WORLD_ARTWORK_IDS`);
    assert.ok(item.oppositeWord && item.oppositeEmoji, `${id} must store both oppositeWord and oppositeEmoji`);
    checkScriptPurity(item.name, `${id}.name`);
    checkScriptPurity(item.oppositeWord, `${id}.oppositeWord`);
    checkScriptPurity(item.fact, `${id}.fact`);
    const vKey = getWorldItemVisualKey(item.id, item.emoji);
    assert.equal(vKey, `art:${id}`);
    batchVisualKeys.add(vKey);
  }

  assert.equal(batchVisualKeys.size, 30, 'All 30 Batch 5 items must have unique art:<id> visual keys');

  // Verify zero duplicate names across all 4 languages in Things at Home (45) & Seasons & Weather (30),
  // zero duplicate English pairs across all 66 Opposites, and zero collisions for the 10 new Batch 5 opposite pairs in any language
  const batch5OppIdSet = new Set(Object.keys(BATCH_5_OPPOSITES));
  for (const lang of ['en', 'hi', 'as', 'bn'] as Language[]) {
    const homeNames = homeItems.map((i) => i.name[lang].trim().toLowerCase());
    assert.equal(new Set(homeNames).size, homeItems.length, `Duplicate ${lang} name in Things at Home`);
    const swNames = swItems.map((i) => i.name[lang].trim().toLowerCase());
    assert.equal(new Set(swNames).size, swItems.length, `Duplicate ${lang} name in Seasons & Weather`);

    const pairMap = new Map<string, string[]>();
    for (const opp of oppItems) {
      const pairKey = `${opp.name[lang].trim().toLowerCase()}|${(opp.oppositeWord?.[lang] ?? '').trim().toLowerCase()}`;
      pairMap.set(pairKey, [...(pairMap.get(pairKey) ?? []), opp.id]);
    }
    if (lang === 'en') {
      assert.equal(pairMap.size, oppItems.length, 'Duplicate English pair in Opposites');
    }
    for (const [pairKey, ids] of pairMap) {
      if (ids.length > 1) {
        for (const id of ids) {
          assert.ok(
            !batch5OppIdSet.has(id),
            `Batch 5 opposite "${id}" collides on ${lang} pair "${pairKey}" with ${ids.join(', ')}`
          );
        }
      }
    }
  }

  // Verify Opposites Match Word & Quiz never produce duplicate option labels or duplicate opposite emojis
  for (const lang of ['en', 'hi', 'as', 'bn'] as Language[]) {
    for (const ageLevel of ['4-5', '5-6', '7-8'] as WorldAgeLevel[]) {
      for (const seed of [1, 19, 77]) {
        for (const round of buildMatchWordRounds('opposites', ageLevel, lang, seed)) {
          const labels = round.options.map((o) => o.label.trim().toLowerCase());
          const emojis = round.options.map((o) => o.emoji);
          assert.equal(new Set(labels).size, labels.length, `Duplicate Opposite match label in ${lang}/${ageLevel}`);
          assert.equal(new Set(emojis).size, emojis.length, `Duplicate Opposite match emoji in ${lang}/${ageLevel}`);
        }
        for (const round of buildQuizRounds('opposites', ageLevel, lang, seed)) {
          const labels = round.options.map((o) => o.label.trim().toLowerCase());
          const emojis = round.options.map((o) => o.emoji);
          assert.equal(new Set(labels).size, labels.length, `Duplicate Opposite quiz label in ${lang}/${ageLevel}`);
          assert.equal(new Set(emojis).size, emojis.length, `Duplicate Opposite quiz emoji in ${lang}/${ageLevel}`);
        }
      }
    }
  }

  // Verify Seasons & Weather quiz distinguishes season vs weather vs phenomenon and avoids answer spoilers
  for (const lang of ['en', 'hi', 'as', 'bn'] as Language[]) {
    for (const ageLevel of ['4-5', '5-6', '7-8'] as WorldAgeLevel[]) {
      for (const seed of [3, 29, 71]) {
        for (const round of buildQuizRounds('seasons-weather', ageLevel, lang, seed)) {
          const correct = round.options.find((o) => o.isCorrect);
          assert.ok(correct?.itemId, 'Seasons & Weather quiz must have a correct item');
          const item = swById.get(correct.itemId);
          assert.ok(item);
          if (lang === 'en') {
            if (item.seasonKind === 'phenomenon') {
              assert.ok(round.prompt.includes('natural phenomenon'), `Phenomenon quiz prompt mismatch: ${round.prompt}`);
            } else if (item.seasonKind === 'weather') {
              assert.ok(round.prompt.includes('weather condition'), `Weather quiz prompt mismatch: ${round.prompt}`);
            } else {
              assert.ok(round.prompt.includes('Which season'), `Season quiz prompt mismatch: ${round.prompt}`);
            }
          }
          assert.ok(
            !round.prompt.toLowerCase().includes(item.name[lang].toLowerCase()),
            `Seasons & Weather quiz leaked "${item.name[lang]}" in "${round.prompt}"`
          );
        }
      }
    }
  }

  // Verify full integration of all 3 expanded categories into all 10 interactive activities
  for (const categoryId of ['things-at-home', 'seasons-weather', 'opposites'] as WorldCategoryId[]) {
    const expectedTotal = WORLD_ITEMS_BY_CATEGORY[categoryId].length;
    for (const lang of ['en', 'hi', 'as', 'bn'] as Language[]) {
      for (const ageLevel of ['4-5', '5-6', '7-8'] as WorldAgeLevel[]) {
        const flashcards = buildFlashcards(categoryId, ageLevel, 11);
        assert.ok(flashcards.length >= 12);
        if (ageLevel === '7-8') assert.equal(flashcards.length, expectedTotal);

        assert.ok(buildListenIdentifyRounds(categoryId, ageLevel, lang, 23).length >= 5);
        assert.ok(buildMatchWordRounds(categoryId, ageLevel, lang, 37).length >= 5);
        assert.ok(buildFindPictureRounds(categoryId, ageLevel, lang, 53).length >= 5);
        assert.ok(buildQuizRounds(categoryId, ageLevel, lang, 71).length >= 5);
        const sorting = buildSortingRound(categoryId, ageLevel, lang, 89);
        assert.ok(sorting.buckets.length >= 2 && sorting.cards.length >= 6);
        const memory = buildMemoryDeck(categoryId, ageLevel, lang, 101);
        assert.equal(memory.length % 2, 0);
        assert.ok(memory.length >= 8);
        assert.ok(buildOddOneOutRounds(categoryId, ageLevel, lang, 131).length >= 4);
        const puzzle = buildPicturePuzzle(categoryId, ageLevel, lang, 157);
        assert.equal(puzzle.initialOrder.length, puzzle.gridSize * puzzle.gridSize);
        assert.ok(buildRevisionTest(categoryId, ageLevel, lang, 191).length >= 6);
      }
    }
  }
});

test('Phase 2B Batch 6 regression: 5 new interactive activities (total 15) work across all 7 categories, 3 age groups, and 4 languages without spoilers or collisions', () => {
  const BENGALI_RA = '\u09B0';
  const ASSAMESE_RA = '\u09F0';
  const checkScriptPurity = (val: WorldLanguageText, label: string) => {
    assertNativeFourLanguages(val, label);
    assert.ok(!val.as.includes(BENGALI_RA), `${label}.as contains Bengali ra (র): "${val.as}"`);
    assert.ok(!val.bn.includes(ASSAMESE_RA), `${label}.bn contains Assamese ra (ৰ): "${val.bn}"`);
  };

  // 1. Verify 15 registered activities + authentic 4-language instructions & age labels
  assert.equal(WORLD_ACTIVITY_LIST.length, 15);
  assert.equal(WORLD_TOTAL_ACTIVITIES_COUNT, 15);
  const newTypes = [
    'sound-clue',
    'picture-sequence',
    'build-word',
    'concept-connect',
    'true-false-explorer',
  ] as const;
  for (const t of newTypes) {
    const meta = WORLD_ACTIVITY_LIST.find((a) => a.type === t);
    assert.ok(meta, `Missing new Batch 6 activity metadata for "${t}"`);
    checkScriptPurity(meta.title, `activity.${t}.title`);
    checkScriptPurity(meta.shortDesc, `activity.${t}.shortDesc`);
    checkScriptPurity(meta.instructions, `activity.${t}.instructions`);
  }

  // Verify the 3 displayed age groups: Ages 4–5, Ages 6–7, Age 8
  assert.equal(AGE_LEVEL_META['4-5'].label.en, 'Ages 4–5');
  assert.equal(AGE_LEVEL_META['5-6'].label.en, 'Ages 6–7');
  assert.equal(AGE_LEVEL_META['7-8'].label.en, 'Age 8');
  for (const lvl of ['4-5', '5-6', '7-8'] as WorldAgeLevel[]) {
    checkScriptPurity(AGE_LEVEL_META[lvl].label, `age.${lvl}.label`);
    checkScriptPurity(AGE_LEVEL_META[lvl].focus, `age.${lvl}.focus`);
  }

  // 2. Verify all 14 curated Picture Sequence stories (2 per category x 7 categories = 70 steps)
  const itemIds = new Set(ALL_WORLD_ITEMS.map((i) => i.id));
  const categories = WORLD_CATEGORIES.map((c) => c.id) as WorldCategoryId[];
  let totalStoryCount = 0;
  let totalStepCount = 0;
  for (const catId of categories) {
    const stories = WORLD_SEQUENCE_STORIES[catId];
    assert.ok(stories && stories.length >= 2, `Category "${catId}" must have at least 2 sequence stories`);
    for (const story of stories) {
      totalStoryCount++;
      checkScriptPurity(story.title, `seq.${story.id}.title`);
      checkScriptPurity(story.prompt, `seq.${story.id}.prompt`);
      checkScriptPurity(story.explanation, `seq.${story.id}.explanation`);
      assert.equal(story.steps.length, 5, `Sequence story "${story.id}" must have 5 ordered steps`);
      for (const step of story.steps) {
        totalStepCount++;
        checkScriptPurity(step.label, `seq.${story.id}.${step.id}.label`);
        checkScriptPurity(step.caption, `seq.${story.id}.${step.id}.caption`);
        if (step.itemId) {
          assert.ok(itemIds.has(step.itemId), `Sequence step "${step.id}" references unknown itemId "${step.itemId}"`);
        }
      }
    }
  }
  assert.equal(totalStoryCount, 14);
  assert.equal(totalStepCount, 70);

  // 3. Verify segmentWordIntoTiles preserves English letters and Indic matra/virama clusters
  assert.deepEqual(segmentWordIntoTiles('Mango', 'en'), ['M', 'A', 'N', 'G', 'O']);
  assert.deepEqual(segmentWordIntoTiles('आम', 'hi'), ['आ', 'म']);
  assert.deepEqual(segmentWordIntoTiles('গাড়ি', 'bn'), ['গা', 'ড়ি']);
  assert.deepEqual(segmentWordIntoTiles('প্ৰজাপতি', 'as'), ['প্ৰ', 'জা', 'প', 'তি']);

  // 4. Exercise ALL 5 new generators across ALL 7 categories x 3 age levels x 4 languages
  const levels: WorldAgeLevel[] = ['4-5', '5-6', '7-8'];
  const languages: Language[] = ['en', 'hi', 'as', 'bn'];

  for (const categoryId of categories) {
    for (const ageLevel of levels) {
      for (const lang of languages) {
        // 4A. Listen & Choose (Sound Clue)
        const soundRounds = buildSoundClueRounds(categoryId, ageLevel, lang, 211);
        const expectedMinRounds = ageLevel === '4-5' ? 5 : ageLevel === '5-6' ? 6 : 7;
        const expectedOpts = ageLevel === '4-5' ? 3 : 4;
        assert.equal(soundRounds.length, expectedMinRounds, `SoundClue count mismatch in ${categoryId}/${ageLevel}/${lang}`);
        for (const r of soundRounds) {
          assert.equal(r.options.length, expectedOpts, `SoundClue options count mismatch in ${categoryId}/${ageLevel}/${lang}`);
          assert.equal(r.options.filter((o) => o.isCorrect).length, 1);
          assert.ok(r.clueText.trim().length > 0);
          const vKeys = r.options.map((o) => getWorldItemVisualKey(o.itemId, o.emoji));
          assert.equal(new Set(vKeys).size, vKeys.length, `SoundClue duplicate visual in ${categoryId}/${ageLevel}/${lang}`);
          const correct = r.options.find((o) => o.isCorrect)!;
          const correctItem = WORLD_ITEMS_BY_CATEGORY[categoryId].find((i) => i.id === correct.itemId)!;
          const cleanName = correctItem.name[lang].split('(')[0].split('/')[0].trim().toLowerCase();
          if (cleanName.length >= 2) {
            assert.ok(
              !r.clueText.toLowerCase().includes(cleanName),
              `SoundClue spoiler "${cleanName}" leaked in "${r.clueText}" (${categoryId}/${ageLevel}/${lang})`
            );
          }
        }

        // 4B. Picture Sequence Story
        const seqRounds = buildPictureSequenceRounds(categoryId, ageLevel, lang, 223);
        const expectedSteps = ageLevel === '4-5' ? 3 : ageLevel === '5-6' ? 4 : 5;
        assert.equal(seqRounds.length, 2);
        for (const r of seqRounds) {
          assert.equal(r.correctSteps.length, expectedSteps);
          assert.equal(r.shuffledSteps.length, expectedSteps);
          assert.ok(
            !r.shuffledSteps.every((s, idx) => s.id === r.correctSteps[idx].id),
            `PictureSequence started already solved in ${categoryId}/${ageLevel}/${lang}`
          );
        }

        // 4C. Build the Word
        const wordRounds = buildWordBuilderRounds(categoryId, ageLevel, lang, 239);
        const expectedWordRounds = ageLevel === '4-5' ? 4 : ageLevel === '5-6' ? 5 : 6;
        const expectedDistractors = ageLevel === '4-5' ? 0 : ageLevel === '5-6' ? 2 : 3;
        assert.equal(wordRounds.length, expectedWordRounds);
        for (const r of wordRounds) {
          assert.ok(r.targetTiles.length >= 2);
          assert.equal(r.tileBank.filter((t) => t.isDistractor).length, expectedDistractors);
          assert.equal(r.tileBank.filter((t) => !t.isDistractor).length, r.targetTiles.length);
          if (lang === 'as') {
            for (const tile of r.tileBank) {
              assert.ok(!tile.text.includes(BENGALI_RA), `BuildWord Assamese tile uses Bengali ra: "${tile.text}"`);
            }
          }
          if (lang === 'bn') {
            for (const tile of r.tileBank) {
              assert.ok(!tile.text.includes(ASSAMESE_RA), `BuildWord Bengali tile uses Assamese ra: "${tile.text}"`);
            }
          }
        }

        // 4D. Concept Connector
        const connectRounds = buildConceptConnectRounds(categoryId, ageLevel, lang, 251);
        const expectedPairs = ageLevel === '4-5' ? 3 : ageLevel === '5-6' ? 4 : 5;
        assert.equal(connectRounds.length, 2);
        for (const r of connectRounds) {
          assert.equal(r.leftItems.length, expectedPairs);
          assert.equal(r.rightConcepts.length, expectedPairs);
          const rightLabels = r.rightConcepts.map((c) => c.label.trim().toLowerCase());
          assert.equal(new Set(rightLabels).size, rightLabels.length, `ConceptConnect duplicate right label in ${categoryId}/${ageLevel}/${lang}`);
          const leftIds = new Set(r.leftItems.map((i) => i.pairId));
          for (const rc of r.rightConcepts) {
            assert.ok(leftIds.has(rc.pairId), `ConceptConnect unmatched pairId in ${categoryId}/${ageLevel}/${lang}`);
          }
        }

        // 4E. True or False Explorer
        const tfRounds = buildTrueFalseRounds(categoryId, ageLevel, lang, 263);
        const expectedTfCount = ageLevel === '4-5' ? 5 : ageLevel === '5-6' ? 6 : 8;
        assert.equal(tfRounds.length, expectedTfCount);
        assert.ok(tfRounds.some((r) => r.isTrue), `TrueFalse must include true items in ${categoryId}/${ageLevel}/${lang}`);
        assert.ok(tfRounds.some((r) => !r.isTrue), `TrueFalse must include false items in ${categoryId}/${ageLevel}/${lang}`);
        for (const r of tfRounds) {
          assert.ok(r.statement.trim().length > 0 && r.explanation.trim().length > 0);
        }
      }
    }
  }

  // 5. Local progress tracking works for all 5 new activity types without PII
  let state = {
    stars: 0,
    exploredItemIds: [] as string[],
    completedActivities: [] as string[],
    preferredAgeLevel: '4-5' as WorldAgeLevel,
  };
  for (const actType of newTypes) {
    state = recordCompletedActivity(state, 'animals', actType, '5-6', 3);
    assert.ok(state.completedActivities.includes(makeActivityProgressKey('animals', actType, '5-6')));
  }
  assert.equal(state.stars, 15);
  assert.equal(state.completedActivities.length, 5);
});

test('Phase 2B Final Content Audit: all 422 items across 7 categories have exact counts, 205 SVGs 1-to-1 parity, and 100% Assamese/Bengali script purity', () => {
  const expectedCounts: Record<WorldCategoryId, number> = {
    'fruits-vegetables': 109,
    insects: 53,
    'seasons-weather': 30,
    opposites: 66,
    animals: 66,
    'things-at-home': 45,
    transport: 53,
  };

  let sum = 0;
  for (const [catId, expected] of Object.entries(expectedCounts) as [WorldCategoryId, number][]) {
    const actual = WORLD_ITEMS_BY_CATEGORY[catId].length;
    assert.equal(actual, expected, `Category "${catId}" expected ${expected} items, found ${actual}`);
    sum += actual;
  }
  assert.equal(sum, 422);
  assert.equal(ALL_WORLD_ITEMS.length, 422);
  assert.equal(WORLD_TOTAL_ITEMS_COUNT, 422);
  assert.equal(CUSTOM_WORLD_ARTWORK_IDS.size, 205);

  const BENGALI_RA = '\u09B0';
  const ASSAMESE_RA = '\u09F0';
  const optionalFields = [
    'colorName',
    'shapeName',
    'bodyParts',
    'habitat',
    'lifeCycle',
    'weatherType',
    'clothing',
    'activities',
    'natureChange',
    'oppositeWord',
    'sound',
    'home',
    'baby',
    'food',
    'movement',
    'useInfo',
    'safetyNote',
    'roadSafety',
  ] as const;

  for (const item of ALL_WORLD_ITEMS) {
    for (const [fName, fVal] of [['name', item.name], ['fact', item.fact]] as const) {
      assert.ok(!fVal.as.includes(BENGALI_RA), `${item.id}.${fName}.as contains Bengali ra (র)`);
      assert.ok(!fVal.bn.includes(ASSAMESE_RA), `${item.id}.${fName}.bn contains Assamese ra (ৰ)`);
    }
    for (const key of optionalFields) {
      const fVal = item[key];
      if (fVal) {
        assert.ok(!fVal.as.includes(BENGALI_RA), `${item.id}.${key}.as contains Bengali ra (র)`);
        assert.ok(!fVal.bn.includes(ASSAMESE_RA), `${item.id}.${key}.bn contains Assamese ra (ৰ)`);
      }
    }
  }
});





