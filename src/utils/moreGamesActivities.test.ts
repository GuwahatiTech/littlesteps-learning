import test from 'node:test';
import assert from 'node:assert/strict';

import { ACTIVITIES_CATALOG, filterActivities } from '../data/activitiesCatalog.ts';
import {
  BALANCE_SCALE_ROUNDS,
  CALENDAR_ROUNDS,
  CODE_BREAKER_ROUNDS,
  COMPOUND_WORD_ROUNDS,
  generateNumberBondBoard,
  NEW_GAMES_CATALOG,
  NUMBER_LINE_ROUNDS,
  PAIR_MATCH_GAMES_DATA,
  PLACE_VALUE_TARGETS,
  RHYME_CATCHER_ROUNDS,
  SCRAMBLE_GAMES_DATA,
  SHAPE_COUNT_ROUNDS,
  SORTING_GAMES_DATA,
} from '../data/newGamesBank.ts';
import {
  ASSAMESE_NUMBERS_1_20,
  ASSAMESE_TWO_LETTER_WORDS,
  COLOR_MIX_RECIPES,
  DISCOVERY_BOARDS,
  ENGLISH_SIGHT_WORDS,
  FEELINGS_LIST,
  HINDI_NUMBERS_1_20,
  HINDI_TWO_LETTER_WORDS,
  NEW_ACTIVITIES_CATALOG,
  PAINT_BOTTLES,
  resolveColorMix,
  SCENARIO_ACTIVITIES,
  SEQUENCE_ACTIVITIES,
  XYLOPHONE_KEYS,
  XYLOPHONE_MELODIES,
} from '../data/newActivitiesBank.ts';

test('All games, activities, Bengali Lab, 50 fun activities, and Batch 1 (10 games) are registered cleanly for 167 total experiences', () => {
  assert.equal(NEW_GAMES_CATALOG.length, 20);
  assert.equal(NEW_ACTIVITIES_CATALOG.length, 30);
  assert.equal(ACTIVITIES_CATALOG.length, 167);

  const uniqueIds = new Set(ACTIVITIES_CATALOG.map((item) => item.id));
  assert.equal(uniqueIds.size, 167);

  // Every ID must match Firestore rule pattern ^[a-z0-9-]+$ and <= 64 chars
  for (const item of ACTIVITIES_CATALOG) {
    assert.match(item.id, /^[a-z0-9-]+$/);
    assert.ok(item.id.length <= 64);
    assert.ok(item.title.en.trim().length > 0);
    assert.ok(item.title.hi.trim().length > 0);
    assert.ok(item.title.as.trim().length > 0);
  }
});

test('filterActivities separates Games (87) and Activities (80) and supports 4-language search', () => {
  const games = filterActivities({ contentKind: 'game' });
  const activities = filterActivities({ contentKind: 'activity' });
  assert.equal(games.length, 87);
  assert.equal(activities.length, 80);

  const xylophoneMatches = filterActivities({ searchQuery: 'xylophone' });
  assert.equal(xylophoneMatches.length, 1);
  assert.equal(xylophoneMatches[0].id, 'act-rhythm-xylophone');

  const assameseRhinoMatches = filterActivities({ searchQuery: 'কপৌফুল' });
  assert.ok(assameseRhinoMatches.some((item) => item.id === 'act-flowers-garden'));

  const bengaliLabMatches = filterActivities({ searchQuery: 'বাংলা বর্ণমালা' });
  assert.ok(bengaliLabMatches.some((item) => item.id === 'bengali-bornamala-lab'));
});

test('All 20 new game data generators and boards are valid', () => {
  assert.equal(Object.keys(SORTING_GAMES_DATA).length, 5);
  assert.equal(Object.keys(SCRAMBLE_GAMES_DATA).length, 2);
  assert.equal(Object.keys(PAIR_MATCH_GAMES_DATA).length, 3);

  const board10 = generateNumberBondBoard(10);
  assert.equal(board10.length, 12);
  const sum10 = board10.reduce((acc, tile) => acc + tile.value, 0);
  assert.equal(sum10, 60);

  const board20 = generateNumberBondBoard(20);
  assert.equal(board20.length, 12);
  const sum20 = board20.reduce((acc, tile) => acc + tile.value, 0);
  assert.equal(sum20, 120);

  assert.ok(NUMBER_LINE_ROUNDS.length >= 5);
  assert.ok(PLACE_VALUE_TARGETS.length >= 5);
  assert.ok(BALANCE_SCALE_ROUNDS.length >= 5);
  assert.ok(SHAPE_COUNT_ROUNDS.length >= 4);
  assert.ok(CODE_BREAKER_ROUNDS.length >= 4);
  assert.ok(RHYME_CATCHER_ROUNDS.length >= 4);
  assert.ok(CALENDAR_ROUNDS.length >= 4);
  assert.ok(COMPOUND_WORD_ROUNDS.length >= 4);
});

test('All 30 new activity datasets, colour mixer, regional numbers, and xylophone work cleanly', () => {
  assert.equal(Object.keys(DISCOVERY_BOARDS).length, 14);
  assert.equal(Object.keys(SEQUENCE_ACTIVITIES).length, 3);
  assert.equal(Object.keys(SCENARIO_ACTIVITIES).length, 5);
  assert.equal(FEELINGS_LIST.length, 6);

  assert.equal(HINDI_NUMBERS_1_20.length, 20);
  assert.equal(ASSAMESE_NUMBERS_1_20.length, 20);
  assert.equal(HINDI_TWO_LETTER_WORDS.length, 6);
  assert.equal(ASSAMESE_TWO_LETTER_WORDS.length, 6);
  assert.equal(ENGLISH_SIGHT_WORDS.length, 6);

  assert.equal(PAINT_BOTTLES.length, 4);
  assert.equal(COLOR_MIX_RECIPES.length, 6);
  assert.equal(resolveColorMix('red', 'yellow')?.resultName.en, 'Orange');
  assert.equal(resolveColorMix('yellow', 'blue')?.resultName.en, 'Green');
  assert.equal(resolveColorMix('red', 'red'), null);

  assert.equal(XYLOPHONE_KEYS.length, 8);
  assert.equal(XYLOPHONE_MELODIES.length, 3);
});
