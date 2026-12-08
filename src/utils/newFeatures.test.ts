import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeAdaptiveStep,
  createInitialAdaptiveState,
  getAdaptiveBankSize,
  getTierLabel,
  pickAdaptiveQuestion,
  type AdaptiveDomainId,
} from '../data/adaptiveEngine';
import { ACTIVITIES_CATALOG, filterActivities } from '../data/activitiesCatalog';
import {
  buildDownloadableWorksheetHtml,
  filterWorksheets,
  getLevelBonusTask,
  WORKSHEETS_CATALOG,
} from '../data/worksheetsCatalog';
import {
  buildDownloadableBundleHtml,
  getSeasonalBundleById,
  SEASONAL_BUNDLES,
} from '../data/seasonalBundles';
import {
  buildDownloadableWeeklyPlanHtml,
  getWeeklyPlanByAge,
  WEEKLY_LEARNING_PLANS,
} from '../data/weeklyPlans';

const ADAPTIVE_DOMAINS: AdaptiveDomainId[] = [
  'adaptive-mental-math',
  'adaptive-reading-grammar',
  'adaptive-fractions-money',
  'adaptive-science-logic',
];

test('Adaptive engine promotes after 2 consecutive correct answers and gently steps down after 2 misses', () => {
  const s0 = createInitialAdaptiveState(1);
  assert.equal(s0.tier, 1);

  // 1st correct -> stays tier 1
  const r1 = computeAdaptiveStep(s0, true);
  assert.equal(r1.direction, 'stay');
  assert.equal(r1.nextState.tier, 1);

  // 2nd consecutive correct -> steps up to tier 2
  const r2 = computeAdaptiveStep(r1.nextState, true);
  assert.equal(r2.direction, 'up');
  assert.equal(r2.nextState.tier, 2);
  assert.equal(r2.nextState.highestTierReached, 2);

  // 2 more correct -> steps up to tier 3
  const r3 = computeAdaptiveStep(r2.nextState, true);
  const r4 = computeAdaptiveStep(r3.nextState, true);
  assert.equal(r4.direction, 'up');
  assert.equal(r4.nextState.tier, 3);
  assert.equal(r4.nextState.highestTierReached, 3);

  // Stays capped at tier 3
  const r5 = computeAdaptiveStep(r4.nextState, true);
  const r6 = computeAdaptiveStep(r5.nextState, true);
  assert.equal(r6.nextState.tier, 3);

  // 2 consecutive misses -> gently steps down to tier 2, keeping highestTierReached at 3
  const m1 = computeAdaptiveStep(r6.nextState, false);
  assert.equal(m1.direction, 'stay');
  const m2 = computeAdaptiveStep(m1.nextState, false);
  assert.equal(m2.direction, 'down');
  assert.equal(m2.nextState.tier, 2);
  assert.equal(m2.nextState.highestTierReached, 3);
});

test('All 4 adaptive games have trilingual questions across Tiers 1, 2, and 3 and register in catalog', () => {
  const adaptiveGames = filterActivities({ adaptiveOnly: true });
  assert.equal(adaptiveGames.length, 4);

  for (const domain of ADAPTIVE_DOMAINS) {
    assert.ok(getAdaptiveBankSize(domain) >= 6, `${domain} should have >= 6 questions`);
    for (const tier of [1, 2, 3] as const) {
      const q = pickAdaptiveQuestion(domain, tier, new Set<string>());
      assert.equal(q.tier, tier);
      assert.ok(q.prompt.en && q.prompt.hi && q.prompt.as);
      assert.equal(q.options.length, 4);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < 4);
      assert.ok(getTierLabel(tier, 'en').length > 0);
      assert.ok(getTierLabel(tier, 'hi').length > 0);
      assert.ok(getTierLabel(tier, 'as').length > 0);
    }
  }
});

test('Multi-level worksheet library has 32 balanced sheets (11 starter, 11 builder, 10 challenge) and valid HTML export', () => {
  assert.equal(WORKSHEETS_CATALOG.length, 32);
  assert.equal(filterWorksheets({ level: 'starter' }).length, 11);
  assert.equal(filterWorksheets({ level: 'builder' }).length, 11);
  assert.equal(filterWorksheets({ level: 'challenge' }).length, 10);

  const sheet = WORKSHEETS_CATALOG.find((w) => w.id === 'multiplication-arrays-sheet');
  assert.ok(sheet);
  const bonus = getLevelBonusTask(sheet, 'challenge', 'en');
  assert.ok(bonus.heading.includes('Challenge'));
  const html = buildDownloadableWorksheetHtml(sheet, 'challenge', 'en');
  assert.ok(html.includes('<!DOCTYPE html>'));
  assert.ok(html.includes('Multiplication Arrays'));

  const bnSheet = WORKSHEETS_CATALOG.find((w) => w.id === 'bengali-swarabarna-tracing');
  assert.ok(bnSheet);
  const bnHtml = buildDownloadableWorksheetHtml(bnSheet, 'starter', 'bn');
  assert.ok(bnHtml.includes('<!DOCTYPE html>'));
});

test('Seasonal activity bundles link only to valid games and worksheets and build printable HTML', () => {
  assert.equal(SEASONAL_BUNDLES.length, 4);
  const gameIds = new Set(ACTIVITIES_CATALOG.map((a) => a.id));
  const sheetIds = new Set(WORKSHEETS_CATALOG.map((w) => w.id));

  for (const bundle of SEASONAL_BUNDLES) {
    assert.equal(getSeasonalBundleById(bundle.id).id, bundle.id);
    assert.ok(bundle.words.length >= 6);
    assert.ok(bundle.miniChallenges.length >= 3);
    for (const gId of bundle.linkedGames) {
      assert.ok(gameIds.has(gId), `Unknown gameId ${gId} in bundle ${bundle.id}`);
    }
    for (const wId of bundle.linkedWorksheets) {
      assert.ok(sheetIds.has(wId), `Unknown worksheetId ${wId} in bundle ${bundle.id}`);
    }
    const html = buildDownloadableBundleHtml(bundle, 'as');
    assert.ok(html.includes('<!DOCTYPE html>'));
    assert.ok(html.includes(bundle.title.as));
  }
});

test('Weekly home learning plans cover Ages 4-5, 6-7, and 8 with 7 days each and valid references', () => {
  assert.equal(WEEKLY_LEARNING_PLANS.length, 3);
  const gameIds = new Set(ACTIVITIES_CATALOG.map((a) => a.id));
  const sheetIds = new Set(WORKSHEETS_CATALOG.map((w) => w.id));

  for (const age of ['4-5', '6-7', '8'] as const) {
    const plan = getWeeklyPlanByAge(age);
    assert.equal(plan.age, age);
    assert.equal(plan.days.length, 7);
    for (const day of plan.days) {
      assert.ok(gameIds.has(day.gameId), `Unknown gameId ${day.gameId} in plan ${age}`);
      assert.ok(sheetIds.has(day.worksheetId), `Unknown worksheetId ${day.worksheetId} in plan ${age}`);
    }
    const html = buildDownloadableWeeklyPlanHtml(plan, 'hi');
    assert.ok(html.includes('<!DOCTYPE html>'));
    assert.ok(html.includes(plan.title.hi));
  }
});
