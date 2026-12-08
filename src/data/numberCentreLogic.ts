import { Difficulty, Language } from '../types/learning';

export type CountingRange = 10 | 20 | 50 | 100;

export interface CountingQuizQuestion {
  id: string;
  target: number;
  promptType: 'find' | 'next' | 'count-tens';
  options: number[];
}

export interface ReverseCountRound {
  id: string;
  sequence: (number | null)[];
  missingIndex: number;
  answer: number;
  options: number[];
}

export interface MissingNumberRound {
  id: string;
  sequence: (number | null)[];
  answer: number;
  options: number[];
}

export interface NumberOrderRound {
  id: string;
  direction: 'asc' | 'desc';
  numbers: number[];
  expected: number[];
}

export interface BeforeAfterRound {
  id: string;
  kind: 'before' | 'after' | 'between';
  anchor: number;
  secondAnchor?: number;
  answer: number;
  options: number[];
}

export interface CompareNumbersRound {
  id: string;
  left: number;
  right: number;
  answer: '<' | '>' | '=';
}

export interface SkipCountRound {
  id: string;
  step: 2 | 5 | 10;
  sequence: (number | null)[];
  answer: number;
  options: number[];
}

export interface ClockOrGroupQuestion {
  id: string;
  kind: 'clock' | 'groups';
  hour?: number;
  minute?: number;
  groups?: number;
  perGroup?: number;
  emoji?: string;
  answer: string;
  options: string[];
}

function makeUniqueNumericOptions(answer: number, min: number, max: number, seed: number): number[] {
  const candidates = [
    answer,
    answer + 1 <= max ? answer + 1 : Math.max(min, answer - 3),
    answer - 1 >= min ? answer - 1 : Math.min(max, answer + 2),
    answer + 2 <= max ? answer + 2 : Math.max(min, answer - 2),
  ];
  const unique = Array.from(new Set(candidates)).filter((n) => n >= min && n <= max);
  let offset = 3;
  while (unique.length < 4) {
    const c = Math.min(max, Math.max(min, answer + (offset % 2 === 0 ? offset : -offset)));
    if (!unique.includes(c)) unique.push(c);
    offset += 1;
    if (offset > 30) break;
  }
  const sliced = unique.slice(0, 4).sort((a, b) => a - b);
  // Deterministic gentle rotation only for non-sorted displays, here sorted ascending is friendliest for kids
  void seed;
  return sliced;
}

export function getCountingRangeNumbers(range: CountingRange): number[] {
  return Array.from({ length: range }, (_, idx) => idx + 1);
}

export function generateCountingQuiz(range: CountingRange): CountingQuizQuestion[] {
  const picks =
    range === 10
      ? [3, 6, 8, 9, 4, 10]
      : range === 20
      ? [11, 14, 16, 18, 12, 20]
      : range === 50
      ? [23, 31, 39, 44, 28, 49]
      : [56, 68, 74, 83, 91, 99];

  return picks.map((target, idx) => ({
    id: `cnt-${range}-${idx}`,
    target,
    promptType: idx % 2 === 0 ? 'next' : 'find',
    options: makeUniqueNumericOptions(target, 1, range, idx),
  }));
}

export function generateReverseCountingRounds(difficulty: Difficulty): ReverseCountRound[] {
  const starts =
    difficulty === 'easy'
      ? [10, 8, 9, 7, 6, 10]
      : difficulty === 'medium'
      ? [20, 18, 35, 42, 50, 29]
      : [100, 96, 88, 75, 64, 92];

  return starts.map((start, idx) => {
    const full = [start, start - 1, start - 2, start - 3, start - 4];
    const missingIndex = (idx % 3) + 1; // index 1, 2, or 3
    const answer = full[missingIndex];
    const sequence = full.map((v, i) => (i === missingIndex ? null : v));
    return {
      id: `rev-${difficulty}-${idx}`,
      sequence,
      missingIndex,
      answer,
      options: makeUniqueNumericOptions(answer, 1, 100, idx),
    };
  });
}

export function generateMissingNumberRounds(difficulty: Difficulty): MissingNumberRound[] {
  const starts =
    difficulty === 'easy'
      ? [1, 3, 5, 2, 4, 6]
      : difficulty === 'medium'
      ? [12, 18, 25, 34, 41, 46]
      : [55, 63, 72, 81, 89, 95];

  return starts.map((start, idx) => {
    const full = [start, start + 1, start + 2, start + 3, start + 4];
    const missingIndex = (idx % 3) + 1;
    const answer = full[missingIndex];
    const sequence = full.map((v, i) => (i === missingIndex ? null : v));
    return {
      id: `miss-${difficulty}-${idx}`,
      sequence,
      answer,
      options: makeUniqueNumericOptions(answer, 1, 100, idx),
    };
  });
}

export function generateNumberOrderRounds(difficulty: Difficulty): NumberOrderRound[] {
  const sets: { direction: 'asc' | 'desc'; numbers: number[] }[] =
    difficulty === 'easy'
      ? [
          { direction: 'asc', numbers: [5, 2, 8, 1] },
          { direction: 'desc', numbers: [3, 9, 6, 2] },
          { direction: 'asc', numbers: [7, 4, 10, 3] },
          { direction: 'desc', numbers: [1, 8, 5, 10] },
          { direction: 'asc', numbers: [9, 6, 2, 4] },
        ]
      : difficulty === 'medium'
      ? [
          { direction: 'asc', numbers: [19, 12, 25, 15] },
          { direction: 'desc', numbers: [14, 32, 21, 40] },
          { direction: 'asc', numbers: [45, 28, 36, 17] },
          { direction: 'desc', numbers: [23, 48, 31, 16] },
          { direction: 'asc', numbers: [50, 22, 39, 11] },
        ]
      : [
          { direction: 'asc', numbers: [74, 52, 89, 61, 48] },
          { direction: 'desc', numbers: [65, 93, 77, 58, 84] },
          { direction: 'asc', numbers: [99, 62, 71, 85, 54] },
          { direction: 'desc', numbers: [47, 91, 69, 82, 56] },
          { direction: 'asc', numbers: [88, 73, 96, 64, 59] },
        ];

  return sets.map((s, idx) => ({
    id: `ord-${difficulty}-${idx}`,
    direction: s.direction,
    numbers: s.numbers,
    expected: [...s.numbers].sort((a, b) => (s.direction === 'asc' ? a - b : b - a)),
  }));
}

export function generateBeforeAfterRounds(difficulty: Difficulty): BeforeAfterRound[] {
  const items: { kind: BeforeAfterRound['kind']; anchor: number; secondAnchor?: number; answer: number }[] =
    difficulty === 'easy'
      ? [
          { kind: 'after', anchor: 4, answer: 5 },
          { kind: 'before', anchor: 7, answer: 6 },
          { kind: 'between', anchor: 2, secondAnchor: 4, answer: 3 },
          { kind: 'after', anchor: 9, answer: 10 },
          { kind: 'before', anchor: 5, answer: 4 },
          { kind: 'between', anchor: 7, secondAnchor: 9, answer: 8 },
        ]
      : difficulty === 'medium'
      ? [
          { kind: 'after', anchor: 19, answer: 20 },
          { kind: 'before', anchor: 25, answer: 24 },
          { kind: 'between', anchor: 31, secondAnchor: 33, answer: 32 },
          { kind: 'after', anchor: 39, answer: 40 },
          { kind: 'before', anchor: 46, answer: 45 },
          { kind: 'between', anchor: 48, secondAnchor: 50, answer: 49 },
        ]
      : [
          { kind: 'before', anchor: 60, answer: 59 },
          { kind: 'after', anchor: 79, answer: 80 },
          { kind: 'between', anchor: 84, secondAnchor: 86, answer: 85 },
          { kind: 'before', anchor: 91, answer: 90 },
          { kind: 'after', anchor: 98, answer: 99 },
          { kind: 'between', anchor: 71, secondAnchor: 73, answer: 72 },
        ];

  return items.map((item, idx) => ({
    id: `ba-${difficulty}-${idx}`,
    ...item,
    options: makeUniqueNumericOptions(item.answer, 1, 100, idx),
  }));
}

export function generateCompareRounds(difficulty: Difficulty): CompareNumbersRound[] {
  const pairs: [number, number][] =
    difficulty === 'easy'
      ? [[4, 7], [8, 3], [5, 5], [9, 6], [2, 8], [7, 7]]
      : difficulty === 'medium'
      ? [[18, 24], [35, 29], [42, 42], [27, 31], [49, 38], [16, 16]]
      : [[67, 76], [89, 82], [95, 95], [54, 63], [100, 91], [78, 87]];

  return pairs.map(([left, right], idx) => ({
    id: `cmp-${difficulty}-${idx}`,
    left,
    right,
    answer: left < right ? '<' : left > right ? '>' : '=',
  }));
}

export function generateSkipCountRounds(step: 2 | 5 | 10): SkipCountRound[] {
  const starts = step === 2 ? [2, 6, 10, 14, 18] : step === 5 ? [5, 15, 25, 35, 55] : [10, 20, 30, 50, 60];
  return starts.map((start, idx) => {
    const full = [start, start + step, start + step * 2, start + step * 3, start + step * 4];
    const missingIndex = idx % 2 === 0 ? 3 : 2;
    const answer = full[missingIndex];
    const sequence = full.map((v, i) => (i === missingIndex ? null : v));
    const opts = Array.from(
      new Set([answer, Math.max(step, answer - step), answer + step, answer + step * 2])
    ).sort((a, b) => a - b);
    return {
      id: `skip-${step}-${idx}`,
      step,
      sequence,
      answer,
      options: opts,
    };
  });
}

export function generateClockAndGroupQuestions(difficulty: Difficulty): ClockOrGroupQuestion[] {
  if (difficulty === 'easy') {
    return [
      { id: 'cg-1', kind: 'clock', hour: 3, minute: 0, answer: '3:00', options: ['2:00', '3:00', '6:00', '9:00'] },
      { id: 'cg-2', kind: 'groups', groups: 2, perGroup: 3, emoji: '🍎', answer: '6', options: ['4', '5', '6', '8'] },
      { id: 'cg-3', kind: 'clock', hour: 7, minute: 0, answer: '7:00', options: ['5:00', '7:00', '8:00', '12:00'] },
      { id: 'cg-4', kind: 'groups', groups: 3, perGroup: 2, emoji: '⭐', answer: '6', options: ['5', '6', '7', '9'] },
      { id: 'cg-5', kind: 'clock', hour: 10, minute: 0, answer: '10:00', options: ['4:00', '9:00', '10:00', '11:00'] },
      { id: 'cg-6', kind: 'groups', groups: 2, perGroup: 4, emoji: '🦆', answer: '8', options: ['6', '7', '8', '10'] },
    ];
  }
  return [
    { id: 'cg-m1', kind: 'clock', hour: 4, minute: 30, answer: '4:30', options: ['4:00', '4:30', '6:30', '3:30'] },
    { id: 'cg-m2', kind: 'groups', groups: 3, perGroup: 4, emoji: '🍓', answer: '12', options: ['9', '10', '12', '15'] },
    { id: 'cg-m3', kind: 'clock', hour: 8, minute: 30, answer: '8:30', options: ['8:00', '8:30', '9:30', '7:30'] },
    { id: 'cg-m4', kind: 'groups', groups: 4, perGroup: 3, emoji: '🌻', answer: '12', options: ['8', '10', '12', '16'] },
    { id: 'cg-m5', kind: 'clock', hour: 11, minute: 30, answer: '11:30', options: ['11:00', '11:30', '12:30', '10:30'] },
    { id: 'cg-m6', kind: 'groups', groups: 5, perGroup: 3, emoji: '🐟', answer: '15', options: ['12', '14', '15', '18'] },
  ];
}

export function getNumberWord(n: number, lang: Language): string {
  const baseEn = [
    'Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty',
  ];
  const tensEn = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety', 'One Hundred'];
  if (lang === 'en') {
    if (n <= 20) return baseEn[n] ?? String(n);
    if (n === 100) return 'One Hundred';
    const t = Math.floor(n / 10);
    const o = n % 10;
    return o === 0 ? tensEn[t] : `${tensEn[t]}-${baseEn[o].toLowerCase()}`;
  }
  const hi10 = ['शून्य', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ', 'दस', 'ग्यारह', 'बारह', 'तेरह', 'चौदह', 'पंद्रह', 'सोलह', 'सत्रह', 'अठारह', 'उन्नीस', 'बीस'];
  const as10 = ['শূন্য', 'এক', 'দুই', 'তিনি', 'চাৰি', 'পাঁচ', 'ছয়', 'সাত', 'আঠ', 'ন', 'দহ', 'এঘাৰ', 'বাৰ', 'তেৰ', 'চৈধ্য', 'পোন্ধৰ', 'ষোল্ল', 'সোতৰ', 'ওঠৰ', 'ঊনৈছ', 'বিছ'];
  const bn10 = ['শূন্য', 'এক', 'দুই', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট', 'নয়', 'দশ', 'এগারো', 'বারো', 'তেরো', 'চৌদ্দ', 'পনেরো', 'ষোলো', 'সতেরো', 'আঠারো', 'উনিশ', 'বিশ'];
  if (lang === 'hi') return hi10[n] ?? String(n);
  if (lang === 'as') return as10[n] ?? String(n);
  if (n === 100) return 'একশো';
  return bn10[n] ?? String(n);
}
