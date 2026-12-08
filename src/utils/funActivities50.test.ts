import test from 'node:test';
import assert from 'node:assert/strict';

import {
  evaluateBuilderProgress,
  FUN_ACTIVITIES_50_CATALOG,
  FUN_ACTIVITY_50_IDS,
  FUN_BUILDERS,
  FUN_DISCOVER_BOARDS,
  FUN_LANGUAGE_PACKS,
  FUN_MOVEMENT_CARDS,
  FUN_RIDDLES,
  getFunActivityEngine,
  getNextPopTarget,
  isFunActivity50Id,
} from '../data/funActivities50Bank.ts';
import { ACTIVITIES_CATALOG, filterActivities } from '../data/activitiesCatalog.ts';

test('Exactly 50 new fun activities exist with valid Firestore IDs and full 4-language metadata', () => {
  assert.equal(FUN_ACTIVITIES_50_CATALOG.length, 50);
  assert.equal(FUN_ACTIVITY_50_IDS.length, 50);

  const uniqueIds = new Set(FUN_ACTIVITY_50_IDS);
  assert.equal(uniqueIds.size, 50);

  const catalogIdSet = new Set(ACTIVITIES_CATALOG.map((item) => item.id));

  for (const item of FUN_ACTIVITIES_50_CATALOG) {
    assert.ok(catalogIdSet.has(item.id), `${item.id} must be registered in ACTIVITIES_CATALOG`);
    assert.equal(item.contentKind, 'activity');
    assert.match(item.id, /^fun-[a-z0-9-]+$/);
    assert.ok(item.id.length <= 64);
    assert.ok(item.title.en.trim().length > 0);
    assert.ok(item.title.hi.trim().length > 0);
    assert.ok(item.title.as.trim().length > 0);
    assert.ok((item.title.bn ?? '').trim().length > 0, `${item.id} missing Bengali title`);
    assert.ok((item.shortDesc.bn ?? '').trim().length > 0, `${item.id} missing Bengali shortDesc`);
    assert.ok((item.instruction.bn ?? '').trim().length > 0, `${item.id} missing Bengali instruction`);
    assert.equal(isFunActivity50Id(item.id), true);
  }

  assert.equal(isFunActivity50Id('not-a-fun-activity'), false);
});

test('All 50 fun activities map cleanly across the 5 interactive engines (14 + 10 + 10 + 8 + 8)', () => {
  const counts = {
    discover: 0,
    builder: 0,
    riddle: 0,
    play: 0,
    'language-fun': 0,
  };

  for (const id of FUN_ACTIVITY_50_IDS) {
    counts[getFunActivityEngine(id)] += 1;
  }

  assert.equal(counts.discover, 14);
  assert.equal(counts.builder, 10);
  assert.equal(counts.riddle, 10);
  assert.equal(counts.play, 8);
  assert.equal(counts['language-fun'], 8);

  assert.equal(Object.keys(FUN_DISCOVER_BOARDS).length, 14);
  assert.equal(Object.keys(FUN_BUILDERS).length, 10);
  assert.equal(Object.keys(FUN_RIDDLES).length, 10);
  assert.equal(Object.keys(FUN_LANGUAGE_PACKS).length, 8);
  assert.equal(FUN_MOVEMENT_CARDS['fun-simon-happy-moves'].length, 6);
  assert.equal(FUN_MOVEMENT_CARDS['fun-animal-yoga'].length, 6);
});

test('Builder progress evaluator and bubble pop target helper work deterministically', () => {
  const step0 = evaluateBuilderProgress('fun-build-snowman', []);
  assert.equal(step0.count, 0);
  assert.equal(step0.isReady, false);

  const pieces = FUN_BUILDERS['fun-build-snowman'].pieces.slice(0, 5).map((p) => p.id);
  const step5 = evaluateBuilderProgress('fun-build-snowman', [...pieces, pieces[0], 'bogus-id']);
  assert.equal(step5.count, 5);
  assert.equal(step5.isReady, true);

  assert.equal(getNextPopTarget([], 10), 1);
  assert.equal(getNextPopTarget([1, 2, 3], 10), 4);
  assert.equal(getNextPopTarget([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 10), null);
});

test('Bengali fun packs cover 1-20 numerals, 2-letter words, and searchable Bengali terms', () => {
  assert.equal(FUN_LANGUAGE_PACKS['fun-bengali-numbers'].cards.length, 20);
  assert.equal(FUN_LANGUAGE_PACKS['fun-bengali-two-letter-words'].cards.length, 8);

  const bengaliSearch = filterActivities({ searchQuery: 'বাংলা সংখ্যা' });
  assert.ok(bengaliSearch.some((item) => item.id === 'fun-bengali-numbers'));

  const snowmanSearch = filterActivities({ searchQuery: 'Snowman' });
  assert.ok(snowmanSearch.some((item) => item.id === 'fun-build-snowman'));
});
