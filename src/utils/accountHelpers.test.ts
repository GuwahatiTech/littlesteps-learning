import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACCOUNT_LIMITS,
  computeSummaryStats,
  mergeScoreMaps,
  sanitizeDisplayName,
  sanitizeGameRecord,
  sanitizeIsoDateOrEmpty,
  sanitizeLanguage,
  sanitizePhotoURL,
} from './accountHelpers';

test('sanitizeDisplayName trims, collapses spaces, truncates to 80 chars, and falls back', () => {
  assert.equal(sanitizeDisplayName('  Aarav   Parent  '), 'Aarav Parent');
  assert.equal(sanitizeDisplayName('   '), 'LittleSteps Family');
  assert.equal(sanitizeDisplayName('A'.repeat(120)).length, ACCOUNT_LIMITS.DISPLAY_NAME_MAX);
});

test('sanitizePhotoURL accepts only http(s) URLs within max length', () => {
  assert.equal(
    sanitizePhotoURL('https://lh3.googleusercontent.com/avatar.png'),
    'https://lh3.googleusercontent.com/avatar.png'
  );
  assert.equal(sanitizePhotoURL('javascript:alert(1)'), '');
  assert.equal(sanitizePhotoURL('https://example.com/' + 'a'.repeat(500)), '');
});

test('sanitizeLanguage and sanitizeIsoDateOrEmpty enforce strict formats', () => {
  assert.equal(sanitizeLanguage('hi'), 'hi');
  assert.equal(sanitizeLanguage('as'), 'as');
  assert.equal(sanitizeLanguage('bn'), 'bn');
  assert.equal(sanitizeLanguage('fr'), 'en');
  assert.equal(sanitizeIsoDateOrEmpty('2026-12-06'), '2026-12-06');
  assert.equal(sanitizeIsoDateOrEmpty('bad-date'), '');
});

test('sanitizeGameRecord clamps out-of-range scores and keeps bestScore <= totalQuestions', () => {
  const entry = sanitizeGameRecord({
    bestScore: 15,
    totalQuestions: 10,
    plays: 0,
    lastPlayedDate: '2026-12-06',
  });
  assert.equal(entry.bestScore, 10);
  assert.equal(entry.totalQuestions, 10);
  assert.equal(entry.plays, 1);
  assert.equal(entry.bestStars, 3);
});

test('mergeScoreMaps combines local and cloud scores deterministically', () => {
  const merged = mergeScoreMaps(
    {
      'number-recognition': { bestScore: 4, totalQuestions: 6, plays: 2, lastPlayedDate: '2026-12-05' },
      'alphabet-recognition': { bestScore: 6, totalQuestions: 6, plays: 1, lastPlayedDate: '2026-12-06' },
    },
    {
      'number-recognition': { bestScore: 6, totalQuestions: 6, plays: 3, lastPlayedDate: '2026-12-06' },
      'memory-cards': { bestScore: 5, totalQuestions: 6, plays: 1, lastPlayedDate: '2026-12-04' },
    }
  );
  assert.equal(merged['number-recognition']?.bestScore, 6);
  assert.equal(merged['number-recognition']?.plays, 3);
  assert.equal(merged['alphabet-recognition']?.bestScore, 6);
  assert.equal(merged['memory-cards']?.bestScore, 5);
  const stats = computeSummaryStats(merged);
  assert.equal(stats.gamesCompletedCount, 3);
  assert.ok(stats.totalStars >= 8);
});
