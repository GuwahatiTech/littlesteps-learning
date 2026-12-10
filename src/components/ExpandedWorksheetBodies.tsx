import React from 'react';
import { ExpandedWorksheetId, Language } from '../types/learning';
import {
  ASSAMESE_BYANJANBORNA,
  ASSAMESE_SWARABORNA,
  BENGALI_BYANJANBORNA,
  BENGALI_SWARABORNA,
  ENGLISH_ALPHABET,
  HINDI_SWAR,
  HINDI_VYANJAN,
} from '../data/languageAlphabets';
import { CONNECT_DOTS_PUZZLES, MAZE_SPECS } from '../data/puzzleEngineLogic';

export function ExpandedWorksheetBody({
  worksheetId,
  language,
}: {
  worksheetId: ExpandedWorksheetId;
  language: Language;
}) {
  // 1. Alphabet Tracing I-Z
  if (worksheetId === 'alphabet-tracing-i-z') {
    const slice = ENGLISH_ALPHABET.slice(8); // I to Z (18 letters)
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {slice.map((item) => (
          <div
            key={item.upper}
            className="border border-slate-300 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-3 bg-white"
          >
            <div className="flex items-center gap-2">
              <span className="text-xl" aria-hidden="true">
                {item.emoji}
              </span>
              <span className="font-display text-2xl font-extrabold text-slate-900">
                {item.upper} {item.lower}
              </span>
            </div>
            <span className="trace-letter text-2xl font-extrabold">
              {item.upper} {item.lower}
            </span>
            <span className="flex-1 border-b-2 border-dashed border-slate-300 h-6 min-w-[44px]" />
          </div>
        ))}
      </div>
    );
  }

  // 2. Phonics Beginning Sounds Sheet
  if (worksheetId === 'phonics-beginning-sheet') {
    const rows = [
      { emoji: '🍎', word: '_pple', choices: ['A', 'E', 'O'] },
      { emoji: '⚽', word: '_all', choices: ['P', 'B', 'D'] },
      { emoji: '🐱', word: '_at', choices: ['C', 'S', 'M'] },
      { emoji: '🦆', word: '_uck', choices: ['B', 'T', 'D'] },
      { emoji: '🐟', word: '_ish', choices: ['F', 'V', 'L'] },
      { emoji: '☀️', word: '_un', choices: ['R', 'S', 'Z'] },
      { emoji: '🌳', word: '_ree', choices: ['T', 'N', 'K'] },
      { emoji: '🥭', word: '_ango', choices: ['W', 'M', 'H'] },
    ];
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {rows.map((r) => (
          <div
            key={r.word}
            className="border border-slate-300 rounded-xl p-4 bg-white flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <span className="text-4xl" aria-hidden="true">
                {r.emoji}
              </span>
              <span className="font-display text-xl font-bold text-slate-800">{r.word}</span>
            </div>
            <div className="flex items-center gap-2">
              {r.choices.map((c) => (
                <span
                  key={c}
                  className="w-10 h-10 rounded-full border-2 border-slate-400 font-display text-lg font-extrabold text-slate-900 flex items-center justify-center"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // 3. CVC 3-Letter Word Writing
  if (worksheetId === 'cvc-word-writing') {
    const words = [
      { emoji: '🐱', word: 'CAT' },
      { emoji: '🐶', word: 'DOG' },
      { emoji: '☀️', word: 'SUN' },
      { emoji: '🚌', word: 'BUS' },
      { emoji: '🎩', word: 'HAT' },
      { emoji: '🐷', word: 'PIG' },
      { emoji: '🛏️', word: 'BED' },
      { emoji: '☕', word: 'CUP' },
    ];
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {words.map((item) => (
          <div
            key={item.word}
            className="border border-slate-300 rounded-xl p-4 bg-white flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="text-4xl" aria-hidden="true">
                {item.emoji}
              </span>
              <div>
                <p className="font-display text-2xl font-extrabold text-slate-900 tracking-widest">
                  {item.word}
                </p>
                <p className="trace-letter text-xl font-extrabold tracking-widest">{item.word}</p>
              </div>
            </div>
            <div className="flex gap-1.5">
              {[0, 1, 2].map((b) => (
                <span
                  key={b}
                  className="w-9 h-10 rounded-lg border-2 border-slate-400 inline-block"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // 4. Hindi Swar Tracing (अ - अः)
  if (worksheetId === 'hindi-swar-tracing') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {HINDI_SWAR.map((s) => (
          <div
            key={s.letter}
            className="border border-slate-300 rounded-xl px-4 py-2.5 bg-white flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 min-w-[115px]">
              <span className="text-2xl" aria-hidden="true">
                {s.emoji}
              </span>
              <span className="font-display text-3xl font-extrabold text-slate-900">{s.letter}</span>
              <span className="text-xs font-semibold text-slate-500">{s.word}</span>
            </div>
            <span className="trace-letter text-3xl font-extrabold">{s.letter}</span>
            <span className="trace-letter text-3xl font-extrabold">{s.letter}</span>
            <span className="w-14 border-b-2 border-dashed border-slate-300 h-7 inline-block" />
          </div>
        ))}
      </div>
    );
  }

  // 5. Hindi Vyanjan Tracing (क - ह sample sheet + practice grid)
  if (worksheetId === 'hindi-vyanjan-tracing') {
    const subset = HINDI_VYANJAN.slice(0, 20);
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {subset.map((v) => (
          <div
            key={v.letter}
            className="border border-slate-300 rounded-xl p-3 bg-white flex flex-col items-center gap-1.5"
          >
            <div className="flex items-center gap-2">
              <span className="text-xl" aria-hidden="true">
                {v.emoji}
              </span>
              <span className="font-display text-3xl font-extrabold text-slate-900">{v.letter}</span>
            </div>
            <span className="text-[11px] font-semibold text-slate-500">{v.word}</span>
            <div className="flex items-center gap-3 pt-1">
              <span className="trace-letter text-2xl font-extrabold">{v.letter}</span>
              <span className="w-10 border-b-2 border-dashed border-slate-300 h-6 inline-block" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // 7B. Bengali Swarabarna Tracing (অ - ঔ)
  if (worksheetId === 'bengali-swarabarna-tracing') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {BENGALI_SWARABORNA.map((s) => (
          <div
            key={s.letter}
            className="border border-slate-300 rounded-xl px-4 py-2.5 bg-white flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 min-w-[125px]">
              <span className="text-2xl" aria-hidden="true">
                {s.emoji}
              </span>
              <span className="font-display text-3xl font-extrabold text-slate-900">{s.letter}</span>
              <span className="text-xs font-semibold text-slate-500">{s.word}</span>
            </div>
            <span className="trace-letter text-3xl font-extrabold">{s.letter}</span>
            <span className="trace-letter text-3xl font-extrabold">{s.letter}</span>
            <span className="w-14 border-b-2 border-dashed border-slate-300 h-7 inline-block" />
          </div>
        ))}
      </div>
    );
  }

  // 7C. Bengali Byanjanbarna Tracing (ক - প + র, ল)
  if (worksheetId === 'bengali-byanjan-tracing') {
    const subset = [...BENGALI_BYANJANBORNA.slice(0, 18), BENGALI_BYANJANBORNA[26], BENGALI_BYANJANBORNA[27]];
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {subset.map((v) => (
          <div
            key={v.letter}
            className="border border-slate-300 rounded-xl p-3 bg-white flex flex-col items-center gap-1.5"
          >
            <div className="flex items-center gap-2">
              <span className="text-xl" aria-hidden="true">
                {v.emoji}
              </span>
              <span className="font-display text-3xl font-extrabold text-slate-900">{v.letter}</span>
            </div>
            <span className="text-[11px] font-semibold text-slate-500">{v.word}</span>
            <div className="flex items-center gap-3 pt-1">
              <span className="trace-letter text-2xl font-extrabold">{v.letter}</span>
              <span className="w-10 border-b-2 border-dashed border-slate-300 h-6 inline-block" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // 6. Assamese Swaraborna Tracing (অ - ঔ)
  if (worksheetId === 'assamese-swaraborna-tracing') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {ASSAMESE_SWARABORNA.map((s) => (
          <div
            key={s.letter}
            className="border border-slate-300 rounded-xl px-4 py-2.5 bg-white flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5 min-w-[125px]">
              <span className="text-2xl" aria-hidden="true">
                {s.emoji}
              </span>
              <span className="font-display text-3xl font-extrabold text-slate-900">{s.letter}</span>
              <span className="text-xs font-semibold text-slate-500">{s.word}</span>
            </div>
            <span className="trace-letter text-3xl font-extrabold">{s.letter}</span>
            <span className="trace-letter text-3xl font-extrabold">{s.letter}</span>
            <span className="w-14 border-b-2 border-dashed border-slate-300 h-7 inline-block" />
          </div>
        ))}
      </div>
    );
  }

  // 7. Assamese Byanjanborna Tracing (ক - প + ৰ, ৱ)
  if (worksheetId === 'assamese-byanjan-tracing') {
    const subset = [...ASSAMESE_BYANJANBORNA.slice(0, 18), ASSAMESE_BYANJANBORNA[26], ASSAMESE_BYANJANBORNA[28]];
    return (
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {subset.map((v) => (
          <div
            key={v.letter}
            className="border border-slate-300 rounded-xl p-3 bg-white flex flex-col items-center gap-1.5"
          >
            <div className="flex items-center gap-2">
              <span className="text-xl" aria-hidden="true">
                {v.emoji}
              </span>
              <span className="font-display text-3xl font-extrabold text-slate-900">{v.letter}</span>
            </div>
            <span className="text-[11px] font-semibold text-slate-500">{v.word}</span>
            <div className="flex items-center gap-3 pt-1">
              <span className="trace-letter text-2xl font-extrabold">{v.letter}</span>
              <span className="w-10 border-b-2 border-dashed border-slate-300 h-6 inline-block" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // 8. Number Tracing 11-20
  if (worksheetId === 'number-tracing-11-20') {
    const nums = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {nums.map((n) => (
          <div
            key={n}
            className="border border-slate-300 rounded-xl p-3.5 bg-white flex items-center justify-between gap-3"
          >
            <span className="font-display text-3xl font-extrabold text-slate-900 w-12 text-center">
              {n}
            </span>
            <span className="trace-letter text-3xl font-extrabold">{n}</span>
            <span className="trace-letter text-3xl font-extrabold">{n}</span>
            <span className="flex-1 border-b-2 border-dashed border-slate-300 h-8 min-w-[50px]" />
          </div>
        ))}
      </div>
    );
  }

  // 9. 1-100 Missing Number Chart
  if (worksheetId === 'hundred-chart-missing') {
    const missingSet = new Set([4, 9, 13, 18, 22, 27, 31, 36, 44, 49, 53, 58, 62, 67, 75, 79, 84, 88, 92, 97]);
    return (
      <div className="grid grid-cols-10 gap-1.5">
        {Array.from({ length: 100 }, (_, i) => i + 1).map((n) => {
          const blank = missingSet.has(n);
          return (
            <div
              key={n}
              className={`h-10 rounded-lg border flex items-center justify-center font-display text-sm font-extrabold ${
                blank
                  ? 'border-2 border-dashed border-slate-400 bg-slate-50 text-transparent'
                  : 'border-slate-300 bg-white text-slate-900'
              }`}
            >
              {blank ? '_' : n}
            </div>
          );
        })}
      </div>
    );
  }

  // 10. Basic Subtraction Practice
  if (worksheetId === 'basic-subtraction') {
    const rows = [
      { a: 5, b: 2, emoji: '🍎' },
      { a: 7, b: 3, emoji: '⭐' },
      { a: 6, b: 1, emoji: '🦆' },
      { a: 9, b: 4, emoji: '🍃' },
      { a: 8, b: 3, emoji: '🌻' },
      { a: 10, b: 5, emoji: '🍓' },
    ];
    return (
      <div className="space-y-4">
        {rows.map((r, i) => (
          <div
            key={i}
            className="border border-slate-300 rounded-xl p-4 bg-white flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex flex-wrap gap-1.5 text-2xl">
              {Array.from({ length: r.a }).map((_, idx) => (
                <span
                  key={idx}
                  className={idx >= r.a - r.b ? 'opacity-45 line-through decoration-2' : ''}
                >
                  {r.emoji}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span className="font-display text-2xl font-extrabold text-slate-900">
                {r.a} − {r.b} =
              </span>
              <span className="w-14 h-12 rounded-xl border-2 border-slate-400 inline-block" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // 11. Skip Counting by 2, 5, 10
  if (worksheetId === 'skip-counting-sheet') {
    const tracks = [
      { label: '+2', seq: [2, 4, null, 8, 10, null, 14, 16] },
      { label: '+2', seq: [10, 12, 14, null, 18, null, 22, 24] },
      { label: '+5', seq: [5, 10, null, 20, 25, null, 35, 40] },
      { label: '+5', seq: [25, 30, 35, null, 45, null, 55, 60] },
      { label: '+10', seq: [10, 20, null, 40, 50, null, 70, 80] },
    ];
    return (
      <div className="space-y-4">
        {tracks.map((tr, i) => (
          <div key={i} className="border border-slate-300 rounded-xl p-4 bg-white">
            <p className="text-xs font-extrabold text-slate-600 mb-2">🐸 Skip Count {tr.label}</p>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {tr.seq.map((v, idx) => (
                <div
                  key={idx}
                  className={`h-12 rounded-full border-2 flex items-center justify-center font-display text-lg font-extrabold ${
                    v === null
                      ? 'border-dashed border-slate-500 bg-slate-50'
                      : 'border-slate-300 bg-white text-slate-900'
                  }`}
                >
                  {v ?? ''}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // 12. Compare & Order Numbers
  if (worksheetId === 'compare-order-numbers') {
    const pairs: [number, number][] = [
      [6, 9],
      [14, 11],
      [25, 25],
      [38, 42],
      [57, 49],
      [81, 89],
    ];
    const orderSets = [
      [8, 3, 12, 5],
      [24, 17, 35, 11],
      [62, 48, 79, 55],
    ];
    return (
      <div className="space-y-6">
        <div>
          <p className="font-display font-bold text-slate-800 mb-3">
            Part A: Write &lt;, &gt;, or = inside the circle
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {pairs.map(([l, r], i) => (
              <div
                key={i}
                className="border border-slate-300 rounded-xl p-4 bg-white flex items-center justify-center gap-3 font-display text-2xl font-extrabold text-slate-900"
              >
                <span>{l}</span>
                <span className="w-11 h-11 rounded-full border-2 border-slate-500 inline-block" />
                <span>{r}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="font-display font-bold text-slate-800 mb-3">
            Part B: Arrange from Smallest to Biggest (Ascending)
          </p>
          <div className="space-y-3">
            {orderSets.map((set, i) => (
              <div
                key={i}
                className="border border-slate-300 rounded-xl p-4 bg-white flex flex-wrap items-center justify-between gap-3"
              >
                <span className="font-display text-lg font-extrabold text-slate-700">
                  {set.join(' , ')}
                </span>
                <div className="flex gap-2">
                  {set.map((_, b) => (
                    <span key={b} className="w-12 h-10 rounded-lg border-2 border-slate-400 inline-block" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 13. Patterns, Colours & Sizes
  if (worksheetId === 'pattern-sizes-sheet') {
    const patterns = [
      ['⭐', '🌙', '⭐', '🌙', '⭐'],
      ['🍎', '🍎', '🍃', '🍎', '🍎'],
      ['🔺', '🟦', '🟡', '🔺', '🟦'],
      ['🐱', '🐶', '🐱', '🐶', '🐱'],
    ];
    return (
      <div className="space-y-5">
        <div className="space-y-3">
          {patterns.map((row, idx) => (
            <div
              key={idx}
              className="border border-slate-300 rounded-xl p-4 bg-white flex flex-wrap items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 text-3xl">
                {row.map((tok, t) => (
                  <span key={t}>{tok}</span>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500">Draw next:</span>
                <span className="w-14 h-14 rounded-xl border-2 border-dashed border-slate-400 inline-block" />
              </div>
            </div>
          ))}
        </div>
        <div className="border border-slate-300 rounded-xl p-4 bg-white">
          <p className="font-bold text-slate-800 mb-3">
            Circle the BIGGER object in each pair:
          </p>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-3 rounded-xl border border-slate-200 flex items-center justify-around">
              <span className="text-5xl">🐘</span>
              <span className="text-2xl">🐭</span>
            </div>
            <div className="p-3 rounded-xl border border-slate-200 flex items-center justify-around">
              <span className="text-2xl">🚲</span>
              <span className="text-5xl">🚌</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 14. Connect-the-Dots & Colouring Page
  if (worksheetId === 'connect-dots-sheet') {
    const star = CONNECT_DOTS_PUZZLES[0];
    return (
      <div className="border-2 border-slate-300 rounded-2xl p-6 bg-white flex flex-col items-center">
        <p className="font-display font-bold text-slate-800 mb-3">
          Connect dots 1 → 10 in order, then colour your star!
        </p>
        <svg viewBox="0 0 400 320" className="w-full max-w-md h-auto">
          {star.points.map((pt) => (
            <g key={pt.label}>
              <circle cx={pt.x} cy={pt.y} r="6" fill="#0F172A" />
              <text
                x={pt.x + 12}
                y={pt.y - 8}
                fontSize="16"
                fontWeight="800"
                fill="#0F172A"
              >
                {pt.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  // 15. Garden Maze & Mini Sudoku Printable
  if (worksheetId === 'garden-maze-sudoku-sheet') {
    const maze = MAZE_SPECS[0];
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-slate-300 rounded-2xl p-4 bg-white">
          <p className="font-display font-bold text-slate-800 mb-3 text-center">
            1. Guide 🐰 to 🥕 (Draw the path!)
          </p>
          <div className="grid grid-cols-5 gap-1 max-w-[260px] mx-auto">
            {maze.grid.map((row, r) =>
              row.map((cell, c) => (
                <div
                  key={`${r}-${c}`}
                  className={`aspect-square rounded border flex items-center justify-center text-xl ${
                    cell === 1 ? 'bg-slate-800 border-slate-800' : 'bg-white border-slate-300'
                  }`}
                >
                  {r === 0 && c === 0 ? '🐰' : r === 4 && c === 4 ? '🥕' : ''}
                </div>
              ))
            )}
          </div>
        </div>

        <div className="border border-slate-300 rounded-2xl p-4 bg-white">
          <p className="font-display font-bold text-slate-800 mb-3 text-center">
            2. Mini 4×4 Picture Sudoku (1, 2, 3, 4)
          </p>
          <div className="grid grid-cols-4 gap-1.5 max-w-[240px] mx-auto">
            {[
              ['1', '2', '3', ''],
              ['3', '', '1', '2'],
              ['2', '1', '', '3'],
              ['4', '3', '2', '1'],
            ]
              .flat()
              .map((val, idx) => (
                <div
                  key={idx}
                  className="aspect-square rounded-lg border-2 border-slate-400 flex items-center justify-center font-display text-2xl font-extrabold text-slate-900"
                >
                  {val}
                </div>
              ))}
          </div>
        </div>
      </div>
    );
  }

  // 16. Animals & Their Homes
  if (worksheetId === 'animal-habitats-sheet') {
    const animals = [
      { emoji: '🐦', name: language === 'hi' ? 'चिड़िया' : language === 'as' ? 'চৰাই' : language === 'bn' ? 'পাখি' : 'Bird' },
      { emoji: '🐝', name: language === 'hi' ? 'मधुमक्खी' : language === 'as' ? 'মৌমাখি' : language === 'bn' ? 'মৌমাছি' : 'Bee' },
      { emoji: '🦁', name: language === 'hi' ? 'शेर' : language === 'as' ? 'সিংহ' : language === 'bn' ? 'সিংহ' : 'Lion' },
      { emoji: '🐟', name: language === 'hi' ? 'मछली' : language === 'as' ? 'মাছ' : language === 'bn' ? 'মাছ' : 'Fish' },
      { emoji: '🐰', name: language === 'hi' ? 'खरगोश' : language === 'as' ? 'খৰগোচ' : language === 'bn' ? 'খরগোশ' : 'Rabbit' },
    ];
    const homes = [
      { emoji: '🌊', name: language === 'hi' ? 'नदी / पानी' : language === 'as' ? 'পানী' : language === 'bn' ? 'জল / পুকুর' : 'Water / Pond' },
      { emoji: '🪺', name: language === 'hi' ? 'घोंसला' : language === 'as' ? 'বাহ' : language === 'bn' ? 'পাখির বাসা' : 'Nest' },
      { emoji: '🕳️', name: language === 'hi' ? 'बिल' : language === 'as' ? 'গাঁত' : language === 'bn' ? 'গর্ত' : 'Burrow' },
      { emoji: '🍯', name: language === 'hi' ? 'छत्ता' : language === 'as' ? 'মৌ-বাহ' : language === 'bn' ? 'মৌচাক' : 'Beehive' },
      { emoji: '🪨', name: language === 'hi' ? 'गुफ़ा' : language === 'as' ? 'গুহা' : language === 'bn' ? 'গুহা' : 'Den / Cave' },
    ];
    return (
      <div className="grid grid-cols-2 gap-10 py-2">
        <div className="space-y-4">
          {animals.map((a) => (
            <div
              key={a.name}
              className="border border-slate-300 rounded-xl p-3.5 bg-white flex items-center justify-between"
            >
              <span className="flex items-center gap-3 font-display text-lg font-bold text-slate-900">
                <span className="text-3xl">{a.emoji}</span>
                <span>{a.name}</span>
              </span>
              <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-700" />
            </div>
          ))}
        </div>
        <div className="space-y-4">
          {homes.map((h) => (
            <div
              key={h.name}
              className="border border-slate-300 rounded-xl p-3.5 bg-white flex items-center gap-3 font-display text-lg font-bold text-slate-900"
            >
              <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-700 shrink-0" />
              <span className="text-3xl">{h.emoji}</span>
              <span>{h.name}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 17. Plant Parts & Five Senses
  if (worksheetId === 'plant-body-senses-sheet') {
    const senses = [
      {
        emoji: '👀',
        task:
          language === 'hi'
            ? 'इंद्रधनुष देखना'
            : language === 'as'
            ? 'ৰামধেনু চোৱা'
            : language === 'bn'
            ? 'রংধনু দেখা'
            : 'See a rainbow',
        blank: '______________',
      },
      {
        emoji: '👂',
        task:
          language === 'hi'
            ? 'संगीत सुनना'
            : language === 'as'
            ? 'সংগীত শুনা'
            : language === 'bn'
            ? 'গান শোনা'
            : 'Hear music',
        blank: '______________',
      },
      {
        emoji: '👃',
        task:
          language === 'hi'
            ? 'गुलाब सूँघना'
            : language === 'as'
            ? 'গোলাপৰ গোন্ধ লোৱা'
            : language === 'bn'
            ? 'গোলাপের গন্ধ নেওয়া'
            : 'Smell a rose',
        blank: '______________',
      },
      {
        emoji: '👅',
        task:
          language === 'hi'
            ? 'आम का स्वाद लेना'
            : language === 'as'
            ? 'আমৰ সোৱাদ লোৱা'
            : language === 'bn'
            ? 'আমের স্বাদ নেওয়া'
            : 'Taste mango',
        blank: '______________',
      },
      {
        emoji: '🖐️',
        task:
          language === 'hi'
            ? 'नरम फर छूकर महसूस करना'
            : language === 'as'
            ? 'কোমল নোম চুই অনুভৱ কৰা'
            : language === 'bn'
            ? 'নরম লোম ছুঁয়ে অনুভব করা'
            : 'Feel soft fur',
        blank: '______________',
      },
    ];
    const plantClues = [
      {
        emoji: '🌸',
        clue:
          language === 'hi'
            ? 'रंगीन ऊपरी भाग'
            : language === 'as'
            ? 'ৰঙীন ওপৰৰ অংশ'
            : language === 'bn'
            ? 'রঙিন ওপরের অংশ'
            : 'Colourful top',
      },
      {
        emoji: '🍃',
        clue:
          language === 'hi'
            ? 'हरा भोजन बनाने वाला भाग'
            : language === 'as'
            ? 'সেউজীয়া খাদ্য বনোৱা অংশ'
            : language === 'bn'
            ? 'সবুজ খাবার তৈরির অংশ'
            : 'Green food maker',
      },
      {
        emoji: '🎋',
        clue:
          language === 'hi'
            ? 'पौधे को सीधा रखता है'
            : language === 'as'
            ? 'গছজোপাক থিয় কৰি ৰাখে'
            : language === 'bn'
            ? 'গাছকে সোজা ধরে রাখে'
            : 'Holds plant tall',
      },
      {
        emoji: '🌱',
        clue:
          language === 'hi'
            ? 'ज़मीन के नीचे से पानी लेता है'
            : language === 'as'
            ? 'মাটিৰ তলৰ পৰা পানী লয়'
            : language === 'bn'
            ? 'মাটির নিচ থেকে জল নেয়'
            : 'Underground water',
      },
    ];
    return (
      <div className="space-y-6">
        <div className="border border-slate-300 rounded-xl p-4 bg-white">
          <p className="font-display font-bold text-slate-900 mb-2">
            {language === 'hi'
              ? 'भाग A: शब्द पेटी — जड़ · तना · पत्ती · फूल'
              : language === 'as'
              ? 'অংশ A: শব্দ বাকচ — শিপা · কাণ্ড · পাত · ফুল'
              : language === 'bn'
              ? 'অংশ A: শব্দ ভাণ্ডার — শিকড় · কাণ্ড · পাতা · ফুল'
              : 'Part A: Word Bank — Roots · Stem · Leaf · Flower'}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center pt-2">
            {plantClues.map((p) => (
              <div key={p.emoji} className="p-3 rounded-xl border border-slate-200">
                <div className="text-3xl mb-1">{p.emoji}</div>
                <p className="text-xs text-slate-600 mb-2">{p.clue}</p>
                <div className="border-b-2 border-dashed border-slate-400 h-6" />
              </div>
            ))}
          </div>
        </div>

        <div className="border border-slate-300 rounded-xl p-4 bg-white">
          <p className="font-display font-bold text-slate-900 mb-3">
            {language === 'hi'
              ? 'भाग B: पाँच ज्ञानेन्द्रियों के नाम लिखें (आँख, कान, नाक, जीभ, त्वचा)'
              : language === 'as'
              ? 'অংশ B: পাঁচোটা জ্ঞানেন্দ্ৰিয়ৰ নাম লিখা (চকু, কাণ, নাক, জিভা, ছাল)'
              : language === 'bn'
              ? 'অংশ B: পাঁচটি ইন্দ্রিয়ের নাম লেখো (চোখ, কান, নাক, জিভ, ত্বক)'
              : 'Part B: Name the Five Sense Organs (Eyes, Ears, Nose, Tongue, Skin)'}
          </p>
          <div className="space-y-3">
            {senses.map((s) => (
              <div key={s.emoji} className="flex items-center justify-between gap-3 border-b border-slate-100 pb-2">
                <span className="flex items-center gap-3 font-semibold text-slate-800">
                  <span className="text-2xl">{s.emoji}</span>
                  <span>{s.task}</span>
                </span>
                <span className="font-mono text-slate-400">{s.blank}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 18. Solar System, Road Safety & Good Habits
  const trafficLabels =
    language === 'hi'
      ? ['लाल = रुकें', 'पीला = इंतज़ार करें', 'हरा = चलें']
      : language === 'as'
      ? ['ৰঙা = ৰওক', 'হালধীয়া = অপেক্ষা কৰক', 'সেউজীয়া = যাওক']
      : language === 'bn'
      ? ['লাল = থামো', 'হলুদ = অপেক্ষা করো', 'সবুজ = এগিয়ে যাও']
      : ['RED = STOP', 'YELLOW = WAIT', 'GREEN = GO'];

  const solarClues =
    language === 'hi'
      ? [
          '🌍 हमारा घर ग्रह: ___________________',
          '🪐 छल्लों वाला ग्रह: __________________',
          '🔴 लाल ग्रह: _____________________',
          '☀️ चमकता केंद्र तारा: __________________',
        ]
      : language === 'as'
      ? [
          '🌍 আমাৰ বাসস্থান গ্ৰহ: ___________________',
          '🪐 বলয় থকা গ্ৰহ: __________________',
          '🔴 ৰঙা গ্ৰহ: _____________________',
          '☀️ উজ্জ্বল কেন্দ্ৰীয় তৰা: __________________',
        ]
      : language === 'bn'
      ? [
          '🌍 আমাদের বাসস্থান গ্রহ: ___________________',
          '🪐 বলয়যুক্ত গ্রহ: __________________',
          '🔴 লাল গ্রহ: _____________________',
          '☀️ উজ্জ্বল কেন্দ্রীয় নক্ষত্র: __________________',
        ]
      : [
          '🌍 Our home planet: ___________________',
          '🪐 Planet with rings: __________________',
          '🔴 The Red Planet: _____________________',
          '☀️ Bright centre star: __________________',
        ];

  const goodHabits =
    language === 'hi'
      ? [
          '🧼 खाने से पहले साबुन से हाथ धोएँ',
          '🪥 सुबह और रात को दाँत ब्रश करें',
          '🦓 बड़ों के साथ ज़ेबरा क्रॉसिंग से सड़क पार करें',
          '🍎 ताज़े फल खाएँ और साफ पानी पिएँ',
        ]
      : language === 'as'
      ? [
          '🧼 খোৱাৰ আগতে চাবোনেৰে হাত ধোৱা',
          '🪥 পুৱা আৰু ৰাতি দাঁত মাজা',
          '🦓 ডাঙৰৰ সৈতে জেব্ৰা ক্ৰছিঙৰে পথ পাৰ হোৱা',
          '🍎 সতেজ ফল খোৱা আৰু চাফা পানী খোৱা',
        ]
      : language === 'bn'
      ? [
          '🧼 খাওয়ার আগে সাবান দিয়ে হাত ধোয়া',
          '🪥 সকালে ও রাতে দাঁত মাজা',
          '🦓 বড়দের হাত ধরে জেব্রা ক্রসিং দিয়ে রাস্তা পার হওয়া',
          '🍎 তাজা ফল খাওয়া ও পরিষ্কার জল পান করা',
        ]
      : [
          '🧼 Wash hands with soap before meals',
          '🪥 Brush teeth morning and night',
          '🦓 Use Zebra Crossing with a grown-up',
          '🍎 Eat fresh fruits and drink clean water',
        ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="border border-slate-300 rounded-xl p-4 bg-white text-center">
          <p className="font-display font-bold text-slate-900 mb-3">
            {language === 'hi'
              ? '1. ट्रैफिक लाइट में रंग भरें'
              : language === 'as'
              ? '১. ট্ৰেফিক লাইটত ৰং দিয়া'
              : language === 'bn'
              ? '১. ট্রাফিক লাইটে রঙ করো'
              : '1. Colour the Traffic Light'}
          </p>
          <div className="inline-flex flex-col gap-3 px-6 py-4 rounded-2xl border-2 border-slate-800">
            {trafficLabels.map((lbl) => (
              <div key={lbl} className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full border-2 border-slate-700 inline-block" />
                <span className="text-sm font-bold text-slate-700">{lbl}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-slate-300 rounded-xl p-4 bg-white">
          <p className="font-display font-bold text-slate-900 mb-3">
            {language === 'hi'
              ? '2. सौरमंडल संकेत (सूरज · पृथ्वी · शनि · मंगल)'
              : language === 'as'
              ? '২. সৌৰজগতৰ ইংগিত (বেলি · পৃথিৱী · শনি · মঙল)'
              : language === 'bn'
              ? '২. সৌরজগতের সংকেত (সূর্য · পৃথিবী · শনি · মঙ্গল)'
              : '2. Solar System Clues (Sun · Earth · Saturn · Mars)'}
          </p>
          <div className="space-y-3 text-sm font-semibold text-slate-800">
            {solarClues.map((clue) => (
              <p key={clue}>{clue}</p>
            ))}
          </div>
        </div>
      </div>

      <div className="border border-slate-300 rounded-xl p-4 bg-white">
        <p className="font-display font-bold text-slate-900 mb-3">
          {language === 'hi'
            ? '3. हर अच्छी दैनिक आदत पर (✓) निशान लगाएँ:'
            : language === 'as'
            ? '৩. প্ৰতিটো ভাল দৈনিক অভ্যাসত (✓) চিন দিয়া:'
            : language === 'bn'
            ? '৩. প্রতিটি ভালো অভ্যাসে (✓) টিক চিহ্ন দাও:'
            : '3. Tick (✓) Every Good Daily Habit:'}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-semibold text-slate-800">
          {goodHabits.map((h) => (
            <div key={h} className="flex items-center gap-3 p-2.5 rounded-lg border border-slate-200">
              <span className="w-6 h-6 rounded border-2 border-slate-500 inline-block shrink-0" />
              <span>{h}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
