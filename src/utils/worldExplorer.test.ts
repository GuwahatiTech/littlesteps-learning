import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AGE_LEVEL_META,
  ALL_WORLD_ITEMS,
  WORLD_ACTIVITY_LIST,
  WORLD_CATEGORIES,
  WORLD_ITEMS_BY_CATEGORY,
  WORLD_TOTAL_ITEMS_COUNT,
} from '../data/worldExplorer';
import {
  buildFindPictureRounds,
  buildFlashcards,
  buildListenIdentifyRounds,
  buildMatchWordRounds,
  buildMemoryDeck,
  buildOddOneOutRounds,
  buildPicturePuzzle,
  buildQuizRounds,
  buildRevisionTest,
  buildSortingRound,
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

  assert.equal(WORLD_ACTIVITY_LIST.length, 10);
  for (const act of WORLD_ACTIVITY_LIST) {
    assertNativeFourLanguages(act.title, `activity.${act.type}.title`);
    assertNativeFourLanguages(act.shortDesc, `activity.${act.type}.shortDesc`);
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
  assert.equal(ALL_WORLD_ITEMS.length, 287);
});

test('Phase 2A regression: zero generic placeholder emojis and zero duplicate visual keys inside any World Explorer category', () => {
  const genericPlaceholderEmojis = new Set(['🔴', '🟢', '🟣', '🟤', '🟠', '✨']);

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

