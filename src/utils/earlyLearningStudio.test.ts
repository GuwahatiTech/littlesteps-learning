import test from 'node:test';
import assert from 'node:assert/strict';

import {
  BEAD_PATTERNS,
  computeTraceCoverage,
  evaluateBeadPattern,
  evaluatePinboardMatch,
  LITTLE_HANDS_ACTIVITIES,
  PENCIL_CONTROL_PATHS,
  PINBOARD_SPECS,
  SCISSOR_CUT_SPECS,
} from '../data/littleHandsData';
import {
  ASSAMESE_CONJUNCTS,
  BENGALI_CONJUNCTS,
  getStrokeStepsForCharacter,
  LOCALIZED_NUMERALS,
  LOWERCASE_STROKES,
  UPPERCASE_STROKES,
  WORD_WRITING_BANKS,
} from '../data/handwritingData';
import { getAudioPlaybackCapability } from './speechAndAudio';
import {
  ASSAMESE_BYANJANBORNA,
  ASSAMESE_SWARABORNA,
  ASSAMESE_SWARACIHNA,
  BENGALI_BYANJANBORNA,
  BENGALI_SWARABORNA,
  BENGALI_SWARACIHNA,
  ENGLISH_ALPHABET,
  HINDI_ADDITIONAL,
  HINDI_MATRAS,
  HINDI_SWAR,
  HINDI_VYANJAN,
} from '../data/languageAlphabets';
import { getRhymesByLanguage, RHYMES_CATALOG } from '../data/rhymesCatalog';
import {
  AGE_PROGRESSION_PLANS,
  buildAchievementCertificateHtml,
  buildParentProgressReportHtml,
  calculateUpdatedStreak,
  DEFAULT_STUDIO_PROGRESS,
  getUnlockedStudioBadges,
  recordBlackboardSession,
  recordFineMotorCompletion,
  recordHandwritingPractice,
  recordRhymePlayed,
} from './studioProgress';
import { ACTIVITIES_CATALOG } from '../data/activitiesCatalog';
import { WORKSHEETS_CATALOG } from '../data/worksheetsCatalog';

test('Little Hands Studio defines all 10 fine-motor activities across 4 languages', () => {
  assert.equal(LITTLE_HANDS_ACTIVITIES.length, 10);
  const ids = new Set(LITTLE_HANDS_ACTIVITIES.map((a) => a.id));
  assert.equal(ids.size, 10);

  for (const act of LITTLE_HANDS_ACTIVITIES) {
    assert.ok(act.title.en && act.title.hi && act.title.as && act.title.bn);
    assert.ok(act.shortDesc.en && act.shortDesc.hi && act.shortDesc.as && act.shortDesc.bn);
    assert.ok(
      act.audioInstruction.en &&
        act.audioInstruction.hi &&
        act.audioInstruction.as &&
        act.audioInstruction.bn
    );
  }

  for (const diff of ['easy', 'medium', 'hard'] as const) {
    assert.ok(BEAD_PATTERNS[diff].length >= 1);
    assert.ok(PENCIL_CONTROL_PATHS.some((p) => p.difficulty === diff));
    assert.ok(SCISSOR_CUT_SPECS.some((s) => s.difficulty === diff));
    assert.ok(PINBOARD_SPECS.some((p) => p.difficulty === diff && p.size >= 3));
  }
});

test('Little Hands pure evaluators accurately score bead patterns, pinboards, and trace coverage', () => {
  assert.equal(evaluateBeadPattern(['red', 'blue', 'red'], ['red', 'blue', 'red']), true);
  assert.equal(evaluateBeadPattern(['red', 'blue'], ['red', 'blue', 'red']), false);
  assert.equal(evaluateBeadPattern(['red', 'green', 'red'], ['red', 'blue', 'red']), false);

  assert.equal(
    evaluatePinboardMatch(['#EF4444', null, '#3B82F6'], ['#EF4444', null, '#3B82F6']),
    true
  );
  assert.equal(
    evaluatePinboardMatch(['#EF4444', null, '#3B82F6'], ['#EF4444', '#10B981', '#3B82F6']),
    false
  );

  const samplePath = [
    { x: 10, y: 50 },
    { x: 50, y: 50 },
    { x: 90, y: 50 },
    { x: 130, y: 50 },
  ];
  assert.equal(computeTraceCoverage(samplePath, new Set([0, 1, 2, 3])), 100);
  assert.equal(computeTraceCoverage(samplePath, new Set([0, 1])), 50);
  assert.equal(computeTraceCoverage(samplePath, new Set()), 0);
});

test('Handwriting Studio covers complete 4-language scripts and explicit A-Z / a-z strokes', () => {
  const upperLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const lowerLetters = 'abcdefghijklmnopqrstuvwxyz'.split('');

  for (const ch of upperLetters) {
    assert.ok(UPPERCASE_STROKES[ch] && UPPERCASE_STROKES[ch].length >= 1, `Missing stroke for ${ch}`);
  }
  for (const ch of lowerLetters) {
    assert.ok(LOWERCASE_STROKES[ch] && LOWERCASE_STROKES[ch].length >= 1, `Missing stroke for ${ch}`);
  }

  assert.equal(ENGLISH_ALPHABET.length, 26);
  assert.equal(HINDI_SWAR.length, 13);
  assert.equal(HINDI_VYANJAN.length, 33);
  assert.equal(HINDI_ADDITIONAL.length, 6);
  assert.equal(HINDI_MATRAS.length, 12);
  assert.equal(ASSAMESE_SWARABORNA.length, 11);
  assert.equal(ASSAMESE_BYANJANBORNA.length, 41);
  assert.equal(ASSAMESE_SWARACIHNA.length, 10);
  assert.equal(BENGALI_SWARABORNA.length, 11);
  assert.equal(BENGALI_BYANJANBORNA.length, 39);
  assert.equal(BENGALI_SWARACIHNA.length, 10);

  // Indic stroke guidance fallback returns structured 3-step calligraphy guide
  assert.ok(getStrokeStepsForCharacter('क', 'hi').length >= 2);
  assert.ok(getStrokeStepsForCharacter('অ', 'as').length >= 2);
  assert.ok(getStrokeStepsForCharacter('ক', 'bn').length >= 2);

  for (const lang of ['en', 'hi', 'as', 'bn'] as const) {
    assert.ok(WORD_WRITING_BANKS[lang].length >= 6);
    assert.equal(LOCALIZED_NUMERALS[lang].length, 11);
  }
});

test('Rhymes & Poems Corner has 31 authentic multilingual rhymes with melodies', () => {
  assert.equal(RHYMES_CATALOG.length, 31);
  assert.equal(getRhymesByLanguage('en').length, 10);
  assert.equal(getRhymesByLanguage('hi').length, 7);
  assert.equal(getRhymesByLanguage('as').length, 7);
  assert.equal(getRhymesByLanguage('bn').length, 7);

  const ids = new Set(RHYMES_CATALOG.map((r) => r.id));
  assert.equal(ids.size, 31);

  for (const rhyme of RHYMES_CATALOG) {
    assert.ok(rhyme.title.length > 0);
    assert.ok(rhyme.lines.length >= 4, `Rhyme ${rhyme.id} has fewer than 4 lines`);
    assert.ok(rhyme.melody.length >= 4, `Rhyme ${rhyme.id} is missing melody notes`);
  }

  // Verify authentic Assamese script characters (ৰ or ৱ) appear in Assamese rhymes
  const assameseText = getRhymesByLanguage('as')
    .map((r) => r.lines.join(' '))
    .join(' ');
  assert.ok(assameseText.includes('ৰ'), 'Assamese rhymes must use authentic Assamese ৰ');
});

test('Studio progress, streaks, badges, age plans, and printable HTML generators work accurately', () => {
  assert.equal(AGE_PROGRESSION_PLANS.length, 4);
  assert.deepEqual(
    AGE_PROGRESSION_PLANS.map((p) => p.age),
    ['4-5', '5-6', '6-7', '7-8']
  );

  // Streak logic
  assert.deepEqual(calculateUpdatedStreak(0, '', '2026-12-09'), {
    streakDays: 1,
    lastActiveDate: '2026-12-09',
  });
  assert.deepEqual(calculateUpdatedStreak(1, '2026-12-09', '2026-12-09'), {
    streakDays: 1,
    lastActiveDate: '2026-12-09',
  });
  assert.deepEqual(calculateUpdatedStreak(1, '2026-12-09', '2026-12-10'), {
    streakDays: 2,
    lastActiveDate: '2026-12-10',
  });
  assert.deepEqual(calculateUpdatedStreak(4, '2026-12-01', '2026-12-10'), {
    streakDays: 1,
    lastActiveDate: '2026-12-10',
  });

  // Unlocking studio-all-rounder across all 4 studios
  let prog = { ...DEFAULT_STUDIO_PROGRESS };
  prog = recordFineMotorCompletion(prog, 'bead-threading', 'easy', 3, '2026-12-09');
  prog = recordHandwritingPractice(prog, 'en-upper', 'A', 2, '2026-12-09');
  prog = recordHandwritingPractice(prog, 'as', 'অ', 2, '2026-12-09');
  prog = recordRhymePlayed(prog, 'en-twinkle', '2026-12-09');
  prog = recordBlackboardSession(prog, '2026-12-09');

  const badges = getUnlockedStudioBadges(prog);
  assert.ok(badges.includes('fine-motor-starter'));
  assert.ok(badges.includes('multilingual-scribe'));
  assert.ok(badges.includes('chalk-artist'));
  assert.ok(badges.includes('studio-all-rounder'));

  const certHtml = buildAchievementCertificateHtml(prog, 'as');
  assert.ok(certHtml.includes('<!doctype html>'));
  assert.ok(certHtml.includes('লিটলষ্টেপছ'));

  const reportHtml = buildParentProgressReportHtml(prog, {}, 'en');
  assert.ok(reportHtml.includes('LittleSteps Learning — Home Progress Summary'));
  assert.ok(reportHtml.includes('No child names, photos, or artwork'));
});

test('Existing LittleSteps library counts remain 100% intact (107 games, 80 activities, 32 worksheets)', () => {
  const gamesCount = ACTIVITIES_CATALOG.filter((a) => (a.contentKind ?? 'game') === 'game').length;
  const activitiesCount = ACTIVITIES_CATALOG.filter((a) => a.contentKind === 'activity').length;
  assert.equal(gamesCount, 107);
  assert.equal(activitiesCount, 80);
  assert.equal(WORKSHEETS_CATALOG.length, 32);
});

test('Indic conjunct letters and Unicode scripts render cleanly across Hindi, Assamese, and Bengali', () => {
  assert.equal(HINDI_ADDITIONAL.length, 6);
  assert.equal(ASSAMESE_CONJUNCTS.length, 6);
  assert.equal(BENGALI_CONJUNCTS.length, 6);

  // Verify Devanagari Unicode block (\u0900-\u097F) for Hindi
  for (const item of [...HINDI_SWAR, ...HINDI_VYANJAN, ...HINDI_ADDITIONAL]) {
    assert.match(item.letter, /[\u0900-\u097F]/, `Non-Devanagari Hindi letter: ${item.letter}`);
  }
  // Verify Bengali-Assamese Unicode block (\u0980-\u09FF) for Assamese & Bengali
  for (const item of [...ASSAMESE_SWARABORNA, ...ASSAMESE_BYANJANBORNA, ...ASSAMESE_CONJUNCTS]) {
    assert.match(item.letter, /[\u0980-\u09FF]/, `Non-Indic Assamese letter: ${item.letter}`);
  }
  for (const item of [...BENGALI_SWARABORNA, ...BENGALI_BYANJANBORNA, ...BENGALI_CONJUNCTS]) {
    assert.match(item.letter, /[\u0980-\u09FF]/, `Non-Indic Bengali letter: ${item.letter}`);
  }
  // Verify Bengali conjuncts contain standard Bengali র (U+09B0) and Assamese conjuncts contain Assamese ৰ (U+09F0)
  assert.ok(ASSAMESE_CONJUNCTS.some((c) => c.letter.includes('ৰ')));
  assert.ok(BENGALI_CONJUNCTS.some((c) => c.letter.includes('র')));
});

test('Audio capability helper honestly reports no audio support in non-browser environment', () => {
  const cap = getAudioPlaybackCapability();
  assert.equal(cap.speechSupported, false);
  assert.equal(cap.webAudioSupported, false);
  assert.equal(cap.canPlayAnySound, false);
});
