import {
  CategoryId,
  DailyChallengeQuestion,
  GameId,
  Language,
  ScoreMap,
} from '../types/learning';
import { ACTIVITIES_CATALOG } from '../data/activitiesCatalog';
import { calculateStarsForRound } from './rewardsLogic';

export interface NumberQuestion {
  count: number;
  objectType: 'apple' | 'star' | 'duck' | 'leaf' | 'sun' | 'butterfly';
  numberWord: string;
  options: number[];
}

export interface MathQuestion {
  a: number;
  b: number;
  operator: '+' | '-';
  answer: number;
  options: number[];
}

export interface AlphabetQuestion {
  letter: string;
  word: string;
  emoji: string;
  options: string[];
}

export interface WordMatchPair {
  id: string;
  emoji: string;
  word: string;
  hint: string;
}

export interface MemoryCardItem {
  id: string;
  pairId: string;
  emoji: string;
  label: Record<Language, string>;
  bgClass: string;
}

export interface ShapeQuestion {
  shapeId: 'circle' | 'square' | 'triangle' | 'star' | 'rectangle' | 'heart' | 'oval' | 'diamond';
  correctName: string;
  clue: string;
  colorHex: string;
  options: string[];
}

export interface ColourQuestion {
  colourId: 'red' | 'blue' | 'yellow' | 'green' | 'orange' | 'purple' | 'pink';
  hex: string;
  correctName: string;
  clue: string;
  clueEmoji: string;
  options: string[];
}

export interface GkQuestion {
  id: string;
  emoji: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  topic: 'gk' | 'science';
}

export const CATEGORY_TO_DEFAULT_GAME: Record<CategoryId, GameId> = {
  mathematics: 'number-recognition',
  english: 'english-alphabet-lab',
  hindi: 'hindi-varnamala-lab',
  assamese: 'assamese-bornamala-lab',
  bengali: 'bengali-bornamala-lab',
  'brain-games': 'memory-cards',
  'general-knowledge': 'general-knowledge',
  science: 'solar-system',
  drawing: 'drawing-studio',
  'shapes-patterns': 'shape-identification',
  puzzles: 'jigsaw-puzzle',
};

export const GAME_CATEGORIES: Record<GameId, CategoryId[]> = ACTIVITIES_CATALOG.reduce(
  (acc, item) => {
    acc[item.id] = item.categories;
    return acc;
  },
  {} as Record<GameId, CategoryId[]>
);

const NUMBER_WORDS: Record<Language, string[]> = {
  en: ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'],
  hi: ['शून्य', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ', 'दस', 'ग्यारह', 'बारह'],
  as: ['শূন্য', 'এক', 'দুই', 'তিনি', 'চাৰি', 'পাঁচ', 'ছয়', 'সাত', 'আঠ', 'ন', 'দহ', 'এঘাৰ', 'বাৰ'],
  bn: ['শূন্য', 'এক', 'দুই', 'তিন', 'চার', 'পাঁচ', 'ছয়', 'সাত', 'আট', 'নয়', 'দশ', 'এগারো', 'বারো'],
};

export function generateNumberQuestions(lang: Language): NumberQuestion[] {
  const sequence: { count: number; objectType: NumberQuestion['objectType'] }[] = [
    { count: 3, objectType: 'apple' },
    { count: 5, objectType: 'star' },
    { count: 7, objectType: 'duck' },
    { count: 4, objectType: 'butterfly' },
    { count: 8, objectType: 'leaf' },
    { count: 6, objectType: 'sun' },
  ];

  return sequence.map((item, idx) => {
    const distractors = [
      Math.max(1, item.count - 2),
      item.count + 1,
      item.count + 2 <= 10 ? item.count + 2 : Math.max(1, item.count - 1),
    ];
    const uniqueOptions = Array.from(new Set([item.count, ...distractors]));
    while (uniqueOptions.length < 4) {
      const candidate = ((item.count + uniqueOptions.length + idx) % 10) + 1;
      if (!uniqueOptions.includes(candidate)) uniqueOptions.push(candidate);
    }
    const sorted = uniqueOptions.slice(0, 4).sort((x, y) => x - y);
    return {
      count: item.count,
      objectType: item.objectType,
      numberWord: NUMBER_WORDS[lang][item.count] ?? String(item.count),
      options: sorted,
    };
  });
}

export function generateMathQuestions(difficulty: 'easy' | 'challenge'): MathQuestion[] {
  const raw =
    difficulty === 'easy'
      ? [
          { a: 2, b: 1, operator: '+' as const },
          { a: 3, b: 2, operator: '+' as const },
          { a: 5, b: 2, operator: '-' as const },
          { a: 4, b: 3, operator: '+' as const },
          { a: 6, b: 1, operator: '-' as const },
          { a: 5, b: 4, operator: '+' as const },
        ]
      : [
          { a: 7, b: 5, operator: '+' as const },
          { a: 12, b: 4, operator: '-' as const },
          { a: 8, b: 6, operator: '+' as const },
          { a: 15, b: 7, operator: '-' as const },
          { a: 9, b: 7, operator: '+' as const },
          { a: 14, b: 5, operator: '-' as const },
        ];

  return raw.map((q) => {
    const answer = q.operator === '+' ? q.a + q.b : q.a - q.b;
    const candidates = [answer, Math.max(0, answer - 1), answer + 1, answer + 2];
    const unique = Array.from(new Set(candidates));
    let pad = 3;
    while (unique.length < 4) {
      unique.push(answer + pad);
      pad += 1;
    }
    return {
      ...q,
      answer,
      options: unique.slice(0, 4).sort((x, y) => x - y),
    };
  });
}

const ALPHABET_BANK: Record<Language, { letter: string; word: string; emoji: string }[]> = {
  en: [
    { letter: 'A', word: 'Apple', emoji: '🍎' },
    { letter: 'B', word: 'Ball', emoji: '⚽' },
    { letter: 'C', word: 'Cat', emoji: '🐱' },
    { letter: 'D', word: 'Duck', emoji: '🦆' },
    { letter: 'E', word: 'Elephant', emoji: '🐘' },
    { letter: 'F', word: 'Fish', emoji: '🐟' },
    { letter: 'G', word: 'Grapes', emoji: '🍇' },
    { letter: 'S', word: 'Sun', emoji: '☀️' },
  ],
  hi: [
    { letter: 'अ', word: 'अनार', emoji: '🍎' },
    { letter: 'आ', word: 'आम', emoji: '🥭' },
    { letter: 'क', word: 'कमल', emoji: '🪷' },
    { letter: 'ख', word: 'खरगोश', emoji: '🐰' },
    { letter: 'ग', word: 'गाय', emoji: '🐄' },
    { letter: 'घ', word: 'घर', emoji: '🏠' },
    { letter: 'च', word: 'चाँद', emoji: '🌙' },
    { letter: 'म', word: 'मछली', emoji: '🐟' },
  ],
  as: [
    { letter: 'অ', word: 'অজগৰ', emoji: '🐍' },
    { letter: 'আ', word: 'আম', emoji: '🥭' },
    { letter: 'ক', word: 'কল', emoji: '🍌' },
    { letter: 'খ', word: 'খৰগোচ', emoji: '🐰' },
    { letter: 'গ', word: 'গৰু', emoji: '🐄' },
    { letter: 'ঘ', word: 'ঘৰ', emoji: '🏠' },
    { letter: 'চ', word: 'চৰাই', emoji: '🐦' },
    { letter: 'ম', word: 'মাছ', emoji: '🐟' },
  ],
  bn: [
    { letter: 'অ', word: 'অজগর', emoji: '🐍' },
    { letter: 'আ', word: 'আম', emoji: '🥭' },
    { letter: 'ক', word: 'কলা', emoji: '🍌' },
    { letter: 'খ', word: 'খরগোশ', emoji: '🐰' },
    { letter: 'গ', word: 'গরু', emoji: '🐄' },
    { letter: 'ঘ', word: 'ঘর', emoji: '🏠' },
    { letter: 'চ', word: 'চাঁদ', emoji: '🌙' },
    { letter: 'ম', word: 'মাছ', emoji: '🐟' },
  ],
};

export function generateAlphabetQuestions(scriptLang: Language): AlphabetQuestion[] {
  const bank = ALPHABET_BANK[scriptLang];
  return bank.slice(0, 6).map((entry, idx) => {
    const others = bank
      .filter((b) => b.letter !== entry.letter)
      .slice(idx % 3, (idx % 3) + 3)
      .map((b) => b.letter);
    const options = Array.from(new Set([entry.letter, ...others]));
    for (const item of bank) {
      if (options.length >= 4) break;
      if (!options.includes(item.letter)) options.push(item.letter);
    }
    // Deterministic rotation so correct answer isn't always first
    const rotated = options.slice(0, 4);
    const shift = idx % 4;
    const ordered = [...rotated.slice(shift), ...rotated.slice(0, shift)];
    return {
      letter: entry.letter,
      word: entry.word,
      emoji: entry.emoji,
      options: ordered,
    };
  });
}

export function getWordMatchPairs(lang: Language): WordMatchPair[] {
  const data: Record<Language, WordMatchPair[]> = {
    en: [
      { id: 'sun', emoji: '☀️', word: 'Sun', hint: 'Shines in the daytime sky' },
      { id: 'fish', emoji: '🐟', word: 'Fish', hint: 'Swims in water' },
      { id: 'tree', emoji: '🌳', word: 'Tree', hint: 'Has green leaves' },
      { id: 'book', emoji: '📖', word: 'Book', hint: 'Full of stories' },
      { id: 'star', emoji: '⭐', word: 'Star', hint: 'Twinkles at night' },
    ],
    hi: [
      { id: 'sun', emoji: '☀️', word: 'सूरज', hint: 'दिन में चमकता है' },
      { id: 'fish', emoji: '🐟', word: 'मछली', hint: 'पानी में तैरती है' },
      { id: 'tree', emoji: '🌳', word: 'पेड़', hint: 'हरी पत्तियाँ होती हैं' },
      { id: 'book', emoji: '📖', word: 'किताब', hint: 'कहानियों से भरी' },
      { id: 'star', emoji: '⭐', word: 'तारा', hint: 'रात में टिमटिमाता है' },
    ],
    as: [
      { id: 'sun', emoji: '☀️', word: 'বেলি', hint: 'দিনত পোহৰ দিয়ে' },
      { id: 'fish', emoji: '🐟', word: 'মাছ', hint: 'পানীত সাঁতোৰে' },
      { id: 'tree', emoji: '🌳', word: 'গছ', hint: 'সেউজীয়া পাত থাকে' },
      { id: 'book', emoji: '📖', word: 'কিতাপ', hint: 'সাধু কথা পঢ়োঁ' },
      { id: 'star', emoji: '⭐', word: 'তৰা', hint: 'ৰাতি জিলিকে' },
    ],
    bn: [
      { id: 'sun', emoji: '☀️', word: 'সূর্য', hint: 'দিনের আকাশে আলো দেয়' },
      { id: 'fish', emoji: '🐟', word: 'মাছ', hint: 'জলে সাঁতার কাটে' },
      { id: 'tree', emoji: '🌳', word: 'গাছ', hint: 'সবুজ পাতা থাকে' },
      { id: 'book', emoji: '📖', word: 'বই', hint: 'মজার গল্পে ভরা' },
      { id: 'star', emoji: '⭐', word: 'তারা', hint: 'রাতে মিটমিট করে জ্বলে' },
    ],
  };
  return data[lang];
}

const MEMORY_ANIMALS: Omit<MemoryCardItem, 'id'>[] = [
  {
    pairId: 'elephant',
    emoji: '🐘',
    label: { en: 'Elephant', hi: 'हाथी', as: 'হাতী', bn: 'হাতি' },
    bgClass: 'bg-sky-100',
  },
  {
    pairId: 'fox',
    emoji: '🦊',
    label: { en: 'Fox', hi: 'लोमड़ी', as: 'শিয়াল', bn: 'শিয়াল' },
    bgClass: 'bg-orange-100',
  },
  {
    pairId: 'rabbit',
    emoji: '🐰',
    label: { en: 'Rabbit', hi: 'खरगोश', as: 'খৰগোচ', bn: 'খরগোশ' },
    bgClass: 'bg-rose-100',
  },
  {
    pairId: 'owl',
    emoji: '🦉',
    label: { en: 'Owl', hi: 'उल्लू', as: 'ফেঁচা', bn: 'পেঁচা' },
    bgClass: 'bg-amber-100',
  },
  {
    pairId: 'turtle',
    emoji: '🐢',
    label: { en: 'Turtle', hi: 'कछुआ', as: 'কাছ', bn: 'কচ্ছপ' },
    bgClass: 'bg-emerald-100',
  },
  {
    pairId: 'duck',
    emoji: '🦆',
    label: { en: 'Duck', hi: 'बत्तख', as: 'হাঁহ', bn: 'হাঁস' },
    bgClass: 'bg-violet-100',
  },
];

export function createMemoryDeck(seed = 1): MemoryCardItem[] {
  const deck: MemoryCardItem[] = [];
  MEMORY_ANIMALS.forEach((animal) => {
    deck.push({ ...animal, id: `${animal.pairId}-a` });
    deck.push({ ...animal, id: `${animal.pairId}-b` });
  });

  // Deterministic Fisher-Yates shuffle using linear congruential generator
  let state = (seed * 9301 + 49297) % 233280;
  for (let i = deck.length - 1; i > 0; i -= 1) {
    state = (state * 9301 + 49297) % 233280;
    const j = state % (i + 1);
    const tmp = deck[i];
    deck[i] = deck[j];
    deck[j] = tmp;
  }
  return deck;
}

export function isMemoryPairMatch(
  deck: MemoryCardItem[],
  firstIndex: number,
  secondIndex: number
): boolean {
  if (firstIndex === secondIndex) return false;
  const first = deck[firstIndex];
  const second = deck[secondIndex];
  if (!first || !second) return false;
  return first.pairId === second.pairId;
}

export function getShapeQuestions(lang: Language): ShapeQuestion[] {
  const names: Record<Language, Record<ShapeQuestion['shapeId'], string>> = {
    en: {
      circle: 'Circle',
      square: 'Square',
      triangle: 'Triangle',
      star: 'Star',
      rectangle: 'Rectangle',
      heart: 'Heart',
      oval: 'Oval',
      diamond: 'Diamond',
    },
    hi: {
      circle: 'गोला',
      square: 'वर्ग',
      triangle: 'त्रिभुज',
      star: 'तारा',
      rectangle: 'आयत',
      heart: 'दिल',
      oval: 'अंडाकार',
      diamond: 'हीरा',
    },
    as: {
      circle: 'গোল',
      square: 'বৰ্গ',
      triangle: 'ত্ৰিভুজ',
      star: 'তৰা',
      rectangle: 'আয়ত',
      heart: 'হৃদয়',
      oval: 'ডিম্বাকৃতি',
      diamond: 'হীৰা',
    },
    bn: {
      circle: 'বৃত্ত',
      square: 'বর্গক্ষেত্র',
      triangle: 'ত্রিভুজ',
      star: 'তারা',
      rectangle: 'আয়তক্ষেত্র',
      heart: 'হৃদয়',
      oval: 'ডিম্বাকৃতি',
      diamond: 'হীরে',
    },
  };

  const clues: Record<Language, Record<'circle' | 'square' | 'triangle' | 'star' | 'rectangle' | 'heart', string>> = {
    en: {
      circle: 'Round like a wheel or full moon',
      square: 'Four equal sides and four corners',
      triangle: 'Three sides like a slice of watermelon',
      star: 'Five bright points like the night sky',
      rectangle: 'Two long sides and two short sides like a book',
      heart: 'A warm shape that means love and care',
    },
    hi: {
      circle: 'पहिये या पूरे चाँद जैसा गोल',
      square: 'चार बराबर भुजाएँ और चार कोने',
      triangle: 'तीन भुजाएँ, पहाड़ की चोटी जैसा',
      star: 'रात के आसमान में चमकने वाले पाँच कोने',
      rectangle: 'किताब जैसा — दो लंबी और दो छोटी भुजाएँ',
      heart: 'प्यार और स्नेह का प्यारा आकार',
    },
    as: {
      circle: 'চকা বা পূৰ্ণিমাৰ জোনৰ দৰে ঘূৰণীয়া',
      square: 'চাৰিটা সমান বাহু আৰু চাৰিটা কোণ',
      triangle: 'তিনিটা বাহু — পাহাৰৰ চূড়াৰ দৰে',
      star: 'ৰাতিৰ আকাশত জিলিকা পাঁচটা কোণ',
      rectangle: 'কিতাপৰ দৰে দুটা দীঘল আৰু দুটা চুটি বাহু',
      heart: 'মৰম আৰু চেনেহৰ আকৃতি',
    },
    bn: {
      circle: 'চাকা বা পূর্ণিমার চাঁদের মতো গোল',
      square: 'চারটি সমান বাহু আর চারটি কোণ',
      triangle: 'তিনটি বাহু — তরমুজের টুকরোর মতো',
      star: 'রাতের আকাশে ঝিকিমিকি পাঁচটি কোণা',
      rectangle: 'বইয়ের মতো দুটি লম্বা আর দুটি ছোট বাহু',
      heart: 'ভালোবাসা ও যত্নের মিষ্টি আকৃতি',
    },
  };

  const items: {
    shapeId: 'circle' | 'square' | 'triangle' | 'star' | 'rectangle' | 'heart';
    colorHex: string;
    distractors: ShapeQuestion['shapeId'][];
  }[] = [
    { shapeId: 'circle', colorHex: '#F97316', distractors: ['square', 'triangle', 'star'] },
    { shapeId: 'triangle', colorHex: '#10B981', distractors: ['circle', 'rectangle', 'heart'] },
    { shapeId: 'square', colorHex: '#3B82F6', distractors: ['oval', 'triangle', 'star'] },
    { shapeId: 'star', colorHex: '#EAB308', distractors: ['circle', 'square', 'diamond'] },
    { shapeId: 'rectangle', colorHex: '#8B5CF6', distractors: ['circle', 'triangle', 'heart'] },
    { shapeId: 'heart', colorHex: '#EC4899', distractors: ['square', 'star', 'oval'] },
  ];

  return items.map((item, idx) => {
    const opts = [
      names[lang][item.shapeId],
      ...item.distractors.map((d) => names[lang][d]),
    ];
    const shift = idx % 4;
    return {
      shapeId: item.shapeId,
      correctName: names[lang][item.shapeId],
      clue: clues[lang][item.shapeId],
      colorHex: item.colorHex,
      options: [...opts.slice(shift), ...opts.slice(0, shift)],
    };
  });
}

export function getColourQuestions(lang: Language): ColourQuestion[] {
  const names: Record<Language, Record<ColourQuestion['colourId'], string>> = {
    en: {
      red: 'Red',
      blue: 'Blue',
      yellow: 'Yellow',
      green: 'Green',
      orange: 'Orange',
      purple: 'Purple',
      pink: 'Pink',
    },
    hi: {
      red: 'लाल',
      blue: 'नीला',
      yellow: 'पीला',
      green: 'हरा',
      orange: 'नारंगी',
      purple: 'बैंगनी',
      pink: 'गुलाबी',
    },
    as: {
      red: 'ৰঙা',
      blue: 'নীলা',
      yellow: 'হালধীয়া',
      green: 'সেউজীয়া',
      orange: 'কমলা',
      purple: 'বেঙুনীয়া',
      pink: 'গুলপীয়া',
    },
    bn: {
      red: 'লাল',
      blue: 'নীল',
      yellow: 'হলুদ',
      green: 'সবুজ',
      orange: 'কমলা',
      purple: 'বেগুনি',
      pink: 'গোলাপি',
    },
  };

  const clues: Record<Language, Record<'red' | 'blue' | 'yellow' | 'green' | 'orange' | 'purple', string>> = {
    en: {
      red: 'The colour of a juicy apple',
      blue: 'The colour of a clear daytime sky',
      yellow: 'The colour of a bright sunflower',
      green: 'The colour of fresh tree leaves',
      orange: 'The colour of a sweet marigold and carrot',
      purple: 'The colour of ripe grapes',
    },
    hi: {
      red: 'रसीले सेब का रंग',
      blue: 'साफ़ आसमान का रंग',
      yellow: 'चमकते सूरजमुखी का रंग',
      green: 'ताज़ी हरी पत्तियों का रंग',
      orange: 'मीठी गाजर और संतरे का रंग',
      purple: 'पके हुए अंगूर का रंग',
    },
    as: {
      red: 'ৰসাল আপেলৰ ৰং',
      blue: 'মুকলি আকাশৰ ৰং',
      yellow: 'সুন্দৰ সূৰ্যমুখী ফুলৰ ৰং',
      green: 'সতেজ গছৰ পাতৰ ৰং',
      orange: 'মিঠা কমলা আৰু গাজৰৰ ৰং',
      purple: 'পকা আঙুৰৰ ৰং',
    },
    bn: {
      red: 'রসালো আপেলের রঙ',
      blue: 'পরিষ্কার আকাশের রঙ',
      yellow: 'উজ্জ্বল সূর্যমুখী ফুলের রঙ',
      green: 'তাজা সবুজ পাতার রঙ',
      orange: 'মিষ্টি গাজর ও কমলার রঙ',
      purple: 'পাকা আঙুরের রঙ',
    },
  };

  const bank: {
    colourId: 'red' | 'blue' | 'yellow' | 'green' | 'orange' | 'purple';
    hex: string;
    clueEmoji: string;
    distractors: ColourQuestion['colourId'][];
  }[] = [
    { colourId: 'red', hex: '#EF4444', clueEmoji: '🍎', distractors: ['blue', 'yellow', 'green'] },
    { colourId: 'blue', hex: '#3B82F6', clueEmoji: '☁️', distractors: ['red', 'orange', 'yellow'] },
    { colourId: 'yellow', hex: '#FACC15', clueEmoji: '🌻', distractors: ['purple', 'green', 'blue'] },
    { colourId: 'green', hex: '#22C55E', clueEmoji: '🌿', distractors: ['orange', 'pink', 'red'] },
    { colourId: 'orange', hex: '#F97316', clueEmoji: '🥕', distractors: ['blue', 'purple', 'green'] },
    { colourId: 'purple', hex: '#A855F7', clueEmoji: '🍇', distractors: ['yellow', 'red', 'orange'] },
  ];

  return bank.map((item, idx) => {
    const opts = [
      names[lang][item.colourId],
      ...item.distractors.map((d) => names[lang][d]),
    ];
    const shift = (idx + 1) % 4;
    return {
      colourId: item.colourId,
      hex: item.hex,
      correctName: names[lang][item.colourId],
      clue: clues[lang][item.colourId],
      clueEmoji: item.clueEmoji,
      options: [...opts.slice(shift), ...opts.slice(0, shift)],
    };
  });
}

export function getGeneralKnowledgeQuestions(lang: Language): GkQuestion[] {
  const bank: Record<Language, GkQuestion[]> = {
    en: [
      {
        id: 'gk-1',
        emoji: '🌱',
        prompt: 'What do green plants need from the sky to make their food?',
        options: ['Sunlight', 'Crayons', 'Pillows', 'Shoes'],
        correctAnswer: 'Sunlight',
        explanation: 'Plants use sunlight, water, and air to grow healthy and green.',
        topic: 'science',
      },
      {
        id: 'gk-2',
        emoji: '🐘',
        prompt: 'Which gentle land animal has a long trunk and big ears?',
        options: ['Cat', 'Elephant', 'Duck', 'Frog'],
        correctAnswer: 'Elephant',
        explanation: 'Elephants use their trunk to drink water, pick leaves, and say hello!',
        topic: 'gk',
      },
      {
        id: 'gk-3',
        emoji: '👂',
        prompt: 'Which body part helps us listen to birds singing?',
        options: ['Nose', 'Ears', 'Knees', 'Elbows'],
        correctAnswer: 'Ears',
        explanation: 'Our ears are one of our five senses — they help us hear sounds.',
        topic: 'science',
      },
      {
        id: 'gk-4',
        emoji: '🌧️',
        prompt: 'What falls from dark rain clouds to water the earth?',
        options: ['Raindrops', 'Marbles', 'Pencils', 'Balloons'],
        correctAnswer: 'Raindrops',
        explanation: 'Rain fills rivers and helps flowers and trees grow.',
        topic: 'science',
      },
      {
        id: 'gk-5',
        emoji: '🌈',
        prompt: 'How many colours are there in a classic rainbow?',
        options: ['Three', 'Five', 'Seven', 'Twelve'],
        correctAnswer: 'Seven',
        explanation: 'A rainbow shines with seven lovely colours after rain and sunshine.',
        topic: 'gk',
      },
      {
        id: 'gk-6',
        emoji: '🐝',
        prompt: 'Which busy little insect makes sweet golden honey?',
        options: ['Honeybee', 'Turtle', 'Fish', 'Rabbit'],
        correctAnswer: 'Honeybee',
        explanation: 'Honeybees visit flowers to collect nectar and make honey.',
        topic: 'gk',
      },
    ],
    hi: [
      {
        id: 'gk-1',
        emoji: '🌱',
        prompt: 'हरे पौधों को अपना भोजन बनाने के लिए आसमान से क्या चाहिए?',
        options: ['धूप', 'क्रेयॉन', 'तकिया', 'जूते'],
        correctAnswer: 'धूप',
        explanation: 'पौधे धूप, पानी और हवा की मदद से बढ़ते हैं।',
        topic: 'science',
      },
      {
        id: 'gk-2',
        emoji: '🐘',
        prompt: 'किस बड़े जानवर की लंबी सूँड़ और बड़े कान होते हैं?',
        options: ['बिल्ली', 'हाथी', 'बत्तख', 'मेंढक'],
        correctAnswer: 'हाथी',
        explanation: 'हाथी अपनी सूँड़ से पानी पीता है और पत्तियाँ तोड़ता है।',
        topic: 'gk',
      },
      {
        id: 'gk-3',
        emoji: '👂',
        prompt: 'चिड़ियों की चहचहाहट सुनने में कौन-सा अंग मदद करता है?',
        options: ['नाक', 'कान', 'घुटने', 'कोहनी'],
        correctAnswer: 'कान',
        explanation: 'हमारे कान आवाज़ें सुनने में मदद करते हैं।',
        topic: 'science',
      },
      {
        id: 'gk-4',
        emoji: '🌧️',
        prompt: 'काले बादलों से धरती पर क्या बरसता है?',
        options: ['बारिश की बूँदें', 'कंचे', 'पेंसिल', 'गुब्बारे'],
        correctAnswer: 'बारिश की बूँदें',
        explanation: 'बारिश नदियों को भरती है और पौधों को पानी देती है।',
        topic: 'science',
      },
      {
        id: 'gk-5',
        emoji: '🌈',
        prompt: 'इंद्रधनुष में कितने रंग होते हैं?',
        options: ['तीन', 'पाँच', 'सात', 'बारह'],
        correctAnswer: 'सात',
        explanation: 'बारिश और धूप के बाद आसमान में सात रंगों का इंद्रधनुष दिखता है।',
        topic: 'gk',
      },
      {
        id: 'gk-6',
        emoji: '🐝',
        prompt: 'मीठा शहद कौन बनाती है?',
        options: ['मधुमक्खी', 'कछुआ', 'मछली', 'खरगोश'],
        correctAnswer: 'मधुमक्खी',
        explanation: 'मधुमक्खियाँ फूलों का रस इकट्ठा करके शहद बनाती हैं।',
        topic: 'gk',
      },
    ],
    as: [
      {
        id: 'gk-1',
        emoji: '🌱',
        prompt: 'সেউজীয়া গছে নিজৰ খাদ্য বনাবলৈ আকাশৰ পৰা কি বিচাৰে?',
        options: ['ৰ’দ', 'ক্ৰেয়ন', 'গাৰু', 'জোতা'],
        correctAnswer: 'ৰ’দ',
        explanation: 'গছে ৰ’দ, পানী আৰু বতাহৰ সহায়ত বাঢ়ে।',
        topic: 'science',
      },
      {
        id: 'gk-2',
        emoji: '🐘',
        prompt: 'কোনটো ডাঙৰ প্ৰাণীৰ দীঘল শুঁড় আৰু ডাঙৰ কাণ থাকে?',
        options: ['মেকুৰী', 'হাতী', 'হাঁহ', 'ভেকুলী'],
        correctAnswer: 'হাতী',
        explanation: 'হাতীয়ে শুঁড়েৰে পানী খায় আৰু গছৰ পাত ছিঙে।',
        topic: 'gk',
      },
      {
        id: 'gk-3',
        emoji: '👂',
        prompt: 'চৰাইৰ মাত শুনিবলৈ শৰীৰৰ কোনটো অংগই সহায় কৰে?',
        options: ['নাক', 'কাণ', 'আঁঠু', 'কিলাকুটি'],
        correctAnswer: 'কাণ',
        explanation: 'আমাৰ কাণে বিভিন্ন শব্দ শুনিবলৈ সহায় কৰে।',
        topic: 'science',
      },
      {
        id: 'gk-4',
        emoji: '🌧️',
        prompt: 'ক’লা মেঘৰ পৰা পৃথিৱীত কি পৰে?',
        options: ['বৰষুণৰ টোপাল', 'মাৰ্বল', 'পেঞ্চিল', 'বেলুন'],
        correctAnswer: 'বৰষুণৰ টোপাল',
        explanation: 'বৰষুণে নৈ-বিল ভৰাই তোলে আৰু গছ-গছনিক পানী দিয়ে।',
        topic: 'science',
      },
      {
        id: 'gk-5',
        emoji: '🌈',
        prompt: 'ৰামধেনুত কেইটা ৰং থাকে?',
        options: ['তিনিটা', 'পাঁচটা', 'সাতটা', 'বাৰটা'],
        correctAnswer: 'সাতটা',
        explanation: 'বৰষুণ আৰু ৰ’দ একেলগে হ’লে সাতটা ৰঙৰ ৰামধেনু ওলায়।',
        topic: 'gk',
      },
      {
        id: 'gk-6',
        emoji: '🐝',
        prompt: 'মিঠা মৌ কোনে বনায়?',
        options: ['মৌমাখি', 'কাছ', 'মাছ', 'খৰগোচ'],
        correctAnswer: 'মৌমাখি',
        explanation: 'মৌমাখিয়ে ফুলৰ ৰস সংগ্ৰহ কৰি মৌ বনায়।',
        topic: 'gk',
      },
    ],
    bn: [
      {
        id: 'gk-1',
        emoji: '🌱',
        prompt: 'সবুজ গাছের খাবার তৈরি করতে আকাশ থেকে কী প্রয়োজন?',
        options: ['সূর্যের আলো', 'রঙপেন্সিল', 'বালিশ', 'জুতো'],
        correctAnswer: 'সূর্যের আলো',
        explanation: 'গাছ সূর্যের আলো, জল ও বাতাসের সাহায্যে সুন্দর হয়ে বেড়ে ওঠে।',
        topic: 'science',
      },
      {
        id: 'gk-2',
        emoji: '🐘',
        prompt: 'কোন শান্ত স্থলচর প্রাণীর লম্বা শুঁড় ও বড় কান আছে?',
        options: ['বিড়াল', 'হাতি', 'হাঁস', 'ব্যাঙ'],
        correctAnswer: 'হাতি',
        explanation: 'হাতি শুঁড় দিয়ে জল খায়, পাতা ছিঁড়ে খায় আর বন্ধুত্ব করে!',
        topic: 'gk',
      },
      {
        id: 'gk-3',
        emoji: '👂',
        prompt: 'পাখির গান শুনতে আমাদের শরীরের কোন অঙ্গ সাহায্য করে?',
        options: ['নাক', 'কান', 'হাঁটু', 'কনুই'],
        correctAnswer: 'কান',
        explanation: 'আমাদের কান পাঁচটি ইন্দ্রিয়ের একটি — এটি শব্দ শুনতে সাহায্য করে।',
        topic: 'science',
      },
      {
        id: 'gk-4',
        emoji: '🌧️',
        prompt: 'কালো মেঘ থেকে পৃথিবীতে কী ঝরে পড়ে?',
        options: ['বৃষ্টির ফোঁটা', 'মার্বেল', 'পেন্সিল', 'বেলুন'],
        correctAnswer: 'বৃষ্টির ফোঁটা',
        explanation: 'বৃষ্টি নদী ভরিয়ে দেয় এবং ফুল ও গাছ বড় হতে সাহায্য করে।',
        topic: 'science',
      },
      {
        id: 'gk-5',
        emoji: '🌈',
        prompt: 'রংধনুতে কয়টি রঙ থাকে?',
        options: ['তিনটি', 'পাঁচটি', 'সাতটি', 'বারোটি'],
        correctAnswer: 'সাতটি',
        explanation: 'বৃষ্টি ও রোদ একসাথে থাকলে আকাশে সাত রঙের রংধনু দেখা যায়।',
        topic: 'gk',
      },
      {
        id: 'gk-6',
        emoji: '🐝',
        prompt: 'কোন ছোট্ট পরিশ্রমী পোকা মিষ্টি মধু বানায়?',
        options: ['মৌমাছি', 'কচ্ছপ', 'মাছ', 'খরগোশ'],
        correctAnswer: 'মৌমাছি',
        explanation: 'মৌমাছি ফুলে ফুলে ঘুরে মধু সংগ্রহ করে।',
        topic: 'gk',
      },
    ],
  };

  return bank[lang];
}

export function getDailyChallenge(dateKey: string, lang: Language): DailyChallengeQuestion[] {
  // Deterministic index from YYYY-MM-DD so everyone gets a consistent daily trio
  let hash = 0;
  for (let i = 0; i < dateKey.length; i += 1) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) % 997;
  }

  const numbers = generateNumberQuestions(lang);
  const shapes = getShapeQuestions(lang);
  const gk = getGeneralKnowledgeQuestions(lang);

  const numQ = numbers[hash % numbers.length];
  const shapeQ = shapes[(hash + 1) % shapes.length];
  const gkQ = gk[(hash + 2) % gk.length];

  const countPrompt: Record<Language, string> = {
    en: 'How many bright stars do you count?',
    hi: 'आप कितने चमकते तारे गिन सकते हैं?',
    as: 'আপুনি কেইটা জিলিকা তৰা গণনা কৰিব পাৰে?',
    bn: 'তুমি কয়টি উজ্জ্বল তারা গুনতে পারছ?',
  };

  const shapePrompt: Record<Language, string> = {
    en: `Which shape is this? (${shapeQ.clue})`,
    hi: `यह कौन-सी आकृति है? (${shapeQ.clue})`,
    as: `এইটো কি আকৃতি? (${shapeQ.clue})`,
    bn: `এটি কোন আকৃতি? (${shapeQ.clue})`,
  };

  return [
    {
      id: `daily-count-${dateKey}`,
      prompt: countPrompt[lang],
      visualType: 'count',
      visualValue: String(numQ.count),
      options: numQ.options.map(String),
      correctAnswer: String(numQ.count),
      funFact: `${numQ.count} — ${numQ.numberWord}!`,
    },
    {
      id: `daily-shape-${dateKey}`,
      prompt: shapePrompt[lang],
      visualType: 'shape',
      visualValue: shapeQ.shapeId,
      options: shapeQ.options,
      correctAnswer: shapeQ.correctName,
      funFact: shapeQ.clue,
    },
    {
      id: `daily-gk-${dateKey}`,
      prompt: gkQ.prompt,
      visualType: 'animal',
      visualValue: gkQ.emoji,
      options: gkQ.options,
      correctAnswer: gkQ.correctAnswer,
      funFact: gkQ.explanation,
    },
  ];
}

export function updateBestScore(
  currentScores: ScoreMap,
  gameId: GameId,
  score: number,
  totalQuestions: number,
  dateIso: string
): ScoreMap {
  const prev = currentScores[gameId];
  const clampedScore = Math.max(0, Math.min(score, totalQuestions));
  const bestScore = prev ? Math.max(prev.bestScore, clampedScore) : clampedScore;
  const earnedStars = calculateStarsForRound(clampedScore, totalQuestions);
  const bestStars = prev?.bestStars ? Math.max(prev.bestStars, earnedStars) : earnedStars;
  return {
    ...currentScores,
    [gameId]: {
      bestScore,
      totalQuestions,
      plays: (prev?.plays ?? 0) + 1,
      lastPlayedDate: dateIso,
      bestStars,
    },
  };
}

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 120) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateContactSubmission(email: string, message: string): boolean {
  return validateEmail(email) && message.trim().length >= 10;
}
