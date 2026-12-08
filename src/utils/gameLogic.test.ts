import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createMemoryDeck,
  generateAlphabetQuestions,
  generateMathQuestions,
  generateNumberQuestions,
  getColourQuestions,
  getDailyChallenge,
  getGeneralKnowledgeQuestions,
  getShapeQuestions,
  getWordMatchPairs,
  isMemoryPairMatch,
  updateBestScore,
  validateContactSubmission,
  validateEmail,
} from './gameLogic';
import { TRANSLATIONS } from '../i18n/translations';
import { Language } from '../types/learning';

test('all four languages provide complete matching top-level and nested translation structures', () => {
  const languages: Language[] = ['en', 'hi', 'as', 'bn'];
  const enKeys = Object.keys(TRANSLATIONS.en).sort();
  for (const lang of languages) {
    assert.deepEqual(Object.keys(TRANSLATIONS[lang]).sort(), enKeys);
    assert.ok(TRANSLATIONS[lang].tagline.length > 0);
    assert.equal(Object.keys(TRANSLATIONS[lang].categories).length, 11);
    assert.equal(Object.keys(TRANSLATIONS[lang].worksheets).length, 6);
    assert.equal(Object.keys(TRANSLATIONS[lang].games).length, 9);
  }
});

test('number recognition questions include correct count in sorted unique options', () => {
  const qs = generateNumberQuestions('en');
  assert.equal(qs.length, 6);
  for (const q of qs) {
    assert.equal(q.options.length, 4);
    assert.ok(q.options.includes(q.count));
    assert.equal(new Set(q.options).size, 4);
  }
});

test('math quiz computes exact addition and subtraction answers across difficulties', () => {
  for (const diff of ['easy', 'challenge'] as const) {
    const qs = generateMathQuestions(diff);
    assert.equal(qs.length, 6);
    for (const q of qs) {
      const expected = q.operator === '+' ? q.a + q.b : q.a - q.b;
      assert.equal(q.answer, expected);
      assert.ok(q.options.includes(expected));
      assert.ok(q.answer >= 0);
    }
  }
});

test('alphabet, shape, colour, word matching, and GK generators return valid localized content', () => {
  for (const lang of ['en', 'hi', 'as', 'bn'] as Language[]) {
    const alpha = generateAlphabetQuestions(lang);
    assert.equal(alpha.length, 6);
    alpha.forEach((q) => assert.ok(q.options.includes(q.letter)));

    const shapes = getShapeQuestions(lang);
    assert.equal(shapes.length, 6);
    shapes.forEach((q) => assert.ok(q.options.includes(q.correctName)));

    const colours = getColourQuestions(lang);
    assert.equal(colours.length, 6);
    colours.forEach((q) => assert.ok(q.options.includes(q.correctName)));

    const words = getWordMatchPairs(lang);
    assert.equal(words.length, 5);

    const gk = getGeneralKnowledgeQuestions(lang);
    assert.equal(gk.length, 6);
    gk.forEach((q) => assert.ok(q.options.includes(q.correctAnswer)));
  }
});

test('memory deck creates 12 paired cards and evaluates matches correctly', () => {
  const deck = createMemoryDeck(7);
  assert.equal(deck.length, 12);
  const pairCounts = new Map<string, number>();
  for (const card of deck) {
    pairCounts.set(card.pairId, (pairCounts.get(card.pairId) ?? 0) + 1);
  }
  assert.equal(pairCounts.size, 6);
  for (const count of pairCounts.values()) {
    assert.equal(count, 2);
  }

  const firstIdx = 0;
  const matchIdx = deck.findIndex((c, idx) => idx !== firstIdx && c.pairId === deck[firstIdx].pairId);
  const mismatchIdx = deck.findIndex((c) => c.pairId !== deck[firstIdx].pairId);
  assert.equal(isMemoryPairMatch(deck, firstIdx, matchIdx), true);
  assert.equal(isMemoryPairMatch(deck, firstIdx, mismatchIdx), false);
  assert.equal(isMemoryPairMatch(deck, firstIdx, firstIdx), false);
});

test('daily challenge is deterministic for a date and returns 3 valid questions', () => {
  const first = getDailyChallenge('2026-11-26', 'en');
  const second = getDailyChallenge('2026-11-26', 'en');
  assert.deepEqual(first, second);
  assert.equal(first.length, 3);
  for (const q of first) {
    assert.ok(q.options.includes(q.correctAnswer));
  }
});

test('best score tracking preserves highest score and increments play count', () => {
  const step1 = updateBestScore({}, 'math-quiz', 4, 6, '2026-11-26');
  assert.equal(step1['math-quiz']?.bestScore, 4);
  assert.equal(step1['math-quiz']?.plays, 1);

  const step2 = updateBestScore(step1, 'math-quiz', 2, 6, '2026-11-26');
  assert.equal(step2['math-quiz']?.bestScore, 4);
  assert.equal(step2['math-quiz']?.plays, 2);

  const step3 = updateBestScore(step2, 'math-quiz', 6, 6, '2026-11-27');
  assert.equal(step3['math-quiz']?.bestScore, 6);
  assert.equal(step3['math-quiz']?.plays, 3);
});

test('email and contact validators reject invalid inputs and accept valid ones', () => {
  assert.equal(validateEmail(''), false);
  assert.equal(validateEmail('not-an-email'), false);
  assert.equal(validateEmail('parent@littlesteps.org'), true);
  assert.equal(validateContactSubmission('parent@example.com', 'Short'), false);
  assert.equal(
    validateContactSubmission('parent@example.com', 'We love the Assamese tracing sheets!'),
    true
  );
});
