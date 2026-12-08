import test from 'node:test';
import assert from 'node:assert/strict';

import { ACTIVITIES_CATALOG, LEARNING_CENTRES, filterActivities } from '../data/activitiesCatalog.ts';
import { WORKSHEETS_CATALOG, filterWorksheets } from '../data/worksheetsCatalog.ts';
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
  getAlphabetSequenceRounds,
  getMissingLetterQuestions,
} from '../data/languageAlphabets.ts';
import {
  JIGSAW_CONFIGS,
  MAZE_SPECS,
  MINI_SUDOKU_PUZZLES,
  canMoveInMaze,
  createShuffledJigsawPieces,
  isJigsawSolved,
  isValidSudokuSolution,
  swapJigsawPieces,
} from '../data/puzzleEngineLogic.ts';
import {
  generateBeforeAfterRounds,
  generateClockAndGroupQuestions,
  generateCompareRounds,
  generateCountingQuiz,
  generateMissingNumberRounds,
  generateNumberOrderRounds,
  generateReverseCountingRounds,
  generateSkipCountRounds,
  getCountingRangeNumbers,
  getNumberWord,
} from '../data/numberCentreLogic.ts';
import {
  BADGE_DEFINITIONS,
  calculateStarsForRound,
  getTotalStars,
  getUnlockedBadges,
} from './rewardsLogic.ts';

test('Catalog has 157 unique interactive activities across 7 learning centres and 32 unique worksheets', () => {
  assert.equal(ACTIVITIES_CATALOG.length, 157);
  assert.equal(LEARNING_CENTRES.length, 7);
  const gameIds = new Set(ACTIVITIES_CATALOG.map((a) => a.id));
  assert.equal(gameIds.size, 157);

  assert.equal(WORKSHEETS_CATALOG.length, 32);
  const wsIds = new Set(WORKSHEETS_CATALOG.map((w) => w.id));
  assert.equal(wsIds.size, 32);

  assert.ok(filterActivities({ centre: 'drawing-studio' }).length >= 4);
  assert.ok(filterActivities({ age: '4-5' }).length > 10);
  assert.ok(filterWorksheets({ filter: 'hindi' }).length >= 2);
  assert.ok(filterWorksheets({ filter: 'assamese' }).length >= 2);
  assert.ok(filterWorksheets({ filter: 'bengali' }).length >= 2);
});

test('Complete English A-Z, Hindi Varnamala, Assamese Bornamala, and Bengali Bornamala datasets', () => {
  assert.equal(ENGLISH_ALPHABET.length, 26);
  assert.equal(ENGLISH_ALPHABET[0].upper, 'A');
  assert.equal(ENGLISH_ALPHABET[25].upper, 'Z');

  assert.equal(HINDI_SWAR.length, 13);
  assert.equal(HINDI_VYANJAN.length, 33);
  assert.equal(HINDI_ADDITIONAL.length, 6);
  assert.equal(HINDI_MATRAS.length, 12);

  assert.equal(ASSAMESE_SWARABORNA.length, 11);
  assert.equal(ASSAMESE_BYANJANBORNA.length, 41);
  assert.equal(ASSAMESE_SWARACIHNA.length, 10);
  // Check distinctive Assamese letters ৰ and ৱ
  assert.ok(ASSAMESE_BYANJANBORNA.some((l) => l.letter === 'ৰ'));
  assert.ok(ASSAMESE_BYANJANBORNA.some((l) => l.letter === 'ৱ'));

  assert.equal(BENGALI_SWARABORNA.length, 11);
  assert.equal(BENGALI_BYANJANBORNA.length, 39);
  assert.equal(BENGALI_SWARACIHNA.length, 10);
  assert.ok(BENGALI_BYANJANBORNA.some((l) => l.letter === 'র'));

  assert.equal(getMissingLetterQuestions('en').length, 6);
  assert.equal(getMissingLetterQuestions('hi').length, 6);
  assert.equal(getMissingLetterQuestions('as').length, 6);
  assert.equal(getMissingLetterQuestions('bn').length, 6);
  assert.equal(getAlphabetSequenceRounds('as').length, 5);
  assert.equal(getAlphabetSequenceRounds('bn').length, 5);
});

test('Jigsaw 4-25 pieces, Mazes, and 4x4 Picture Sudoku logic are valid', () => {
  assert.deepEqual(
    JIGSAW_CONFIGS.map((c) => c.pieceCount),
    [4, 9, 12, 16, 25]
  );

  for (const cfg of JIGSAW_CONFIGS) {
    const shuffled = createShuffledJigsawPieces(cfg.pieceCount, 3);
    assert.equal(shuffled.length, cfg.pieceCount);
    assert.equal(isJigsawSolved(shuffled), false);
    const swapped = swapJigsawPieces(shuffled, 0, 1);
    assert.equal(swapped[0], shuffled[1]);
    assert.equal(swapped[1], shuffled[0]);
  }

  assert.equal(isJigsawSolved([0, 1, 2, 3]), true);

  for (const puzzle of MINI_SUDOKU_PUZZLES) {
    assert.equal(isValidSudokuSolution(puzzle.solutionGrid), true);
  }

  for (const maze of MAZE_SPECS) {
    assert.equal(canMoveInMaze(maze.grid, maze.start.row, maze.start.col), true);
    assert.equal(canMoveInMaze(maze.grid, maze.goal.row, maze.goal.col), true);
    assert.equal(canMoveInMaze(maze.grid, -1, 0), false);
    assert.equal(canMoveInMaze(maze.grid, 99, 99), false);
  }
});

test('Number Learning Centre generators produce valid ranges and answers', () => {
  assert.equal(getCountingRangeNumbers(100).length, 100);
  assert.equal(getCountingRangeNumbers(100)[99], 100);
  assert.equal(getNumberWord(100, 'en'), 'One Hundred');
  assert.equal(getNumberWord(5, 'hi'), 'पाँच');
  assert.equal(getNumberWord(5, 'as'), 'পাঁচ');
  assert.equal(getNumberWord(5, 'bn'), 'পাঁচ');

  const quiz100 = generateCountingQuiz(100);
  assert.equal(quiz100.length, 6);
  quiz100.forEach((q) => assert.ok(q.options.includes(q.target)));

  const revHard = generateReverseCountingRounds('hard');
  assert.equal(revHard[0].sequence[0], 100);
  revHard.forEach((r) => assert.ok(r.options.includes(r.answer)));

  const miss = generateMissingNumberRounds('medium');
  miss.forEach((m) => assert.ok(m.options.includes(m.answer)));

  const order = generateNumberOrderRounds('easy');
  assert.deepEqual(order[0].expected, [1, 2, 5, 8]);

  const ba = generateBeforeAfterRounds('easy');
  assert.equal(ba[0].answer, 5);

  const cmp = generateCompareRounds('easy');
  assert.equal(cmp[0].answer, '<');
  assert.equal(cmp[1].answer, '>');
  assert.equal(cmp[2].answer, '=');

  const skip5 = generateSkipCountRounds(5);
  skip5.forEach((s) => assert.ok(s.options.includes(s.answer)));

  const cg = generateClockAndGroupQuestions('easy');
  assert.equal(cg.length, 6);
});

test('Rewards and badges calculate encouraging 1-3 stars and unlock badges locally', () => {
  assert.equal(BADGE_DEFINITIONS.length, 6);
  assert.equal(calculateStarsForRound(10, 10), 3);
  assert.equal(calculateStarsForRound(6, 10), 2);
  assert.equal(calculateStarsForRound(2, 10), 1);

  const sampleScores = {
    'drawing-studio': { bestScore: 1, totalQuestions: 1, plays: 1, lastPlayedDate: '2026-12-05', bestStars: 3 as const },
    'counting-explorer': { bestScore: 5, totalQuestions: 6, plays: 1, lastPlayedDate: '2026-12-05', bestStars: 2 as const },
    'skip-counting': { bestScore: 5, totalQuestions: 5, plays: 1, lastPlayedDate: '2026-12-05', bestStars: 3 as const },
  };
  assert.equal(getTotalStars(sampleScores), 8);
  const badges = getUnlockedBadges(sampleScores);
  assert.ok(badges.includes('first-star'));
  assert.ok(badges.includes('little-artist'));
  assert.ok(badges.includes('math-explorer'));
});
