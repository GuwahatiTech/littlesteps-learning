import { Language } from '../types/learning';

export interface GenericQuizItem {
  id: string;
  emoji?: string;
  prompt: string;
  subLabel?: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  speakText?: string;
  visualKind?:
    | 'emoji'
    | 'missing-number'
    | 'compare'
    | 'clock'
    | 'multiply'
    | 'pattern'
    | 'colour-mix'
    | 'plant-part'
    | 'odd-one-out';
  visualData?: Record<string, unknown>;
}

export interface TileBuilderPuzzle {
  id: string;
  emoji: string;
  clue: string;
  answerTiles: string[];
  shuffledTiles: string[];
  fullAnswer: string;
}

export interface MiniSudokuPuzzle {
  id: string;
  symbols: { id: string; emoji: string; label: Record<Language, string> }[];
  // 4x4 grid where null means empty cell to fill
  initialGrid: (string | null)[][];
  solutionGrid: string[][];
}

export interface MazeLevel {
  id: string;
  title: Record<Language, string>;
  rows: number;
  cols: number;
  start: { r: number; c: number };
  goal: { r: number; c: number };
  walls: { r: number; c: number }[];
}

export function getPhonicsQuestions(lang: Language): GenericQuizItem[] {
  const explainPrefix: Record<Language, string> = {
    en: 'Starts with sound',
    hi: 'शुरुआती ध्वनि है',
    as: 'আৰম্ভণি ধ্বনি হৈছে',
  };
  const promptText: Record<Language, (word: string) => string> = {
    en: (w) => `Which letter starts the word "${w}"?`,
    hi: (w) => `"${w}" शब्द किस अक्षर की ध्वनि से शुरू होता है?`,
    as: (w) => `"${w}" শব্দটো কোনটো আখৰৰ ধ্বনিৰে আৰম্ভ হয়?`,
  };
  const bank = [
    { word: 'Ball', emoji: '⚽', letter: 'B', sound: '/b/', options: ['B', 'D', 'P', 'T'] },
    { word: 'Sun', emoji: '☀️', letter: 'S', sound: '/s/', options: ['M', 'S', 'C', 'L'] },
    { word: 'Fish', emoji: '🐟', letter: 'F', sound: '/f/', options: ['V', 'K', 'F', 'N'] },
    { word: 'Moon', emoji: '🌙', letter: 'M', sound: '/m/', options: ['M', 'W', 'R', 'H'] },
    { word: 'Tree', emoji: '🌳', letter: 'T', sound: '/t/', options: ['P', 'G', 'T', 'S'] },
    { word: 'Kite', emoji: '🪁', letter: 'K', sound: '/k/', options: ['B', 'K', 'J', 'D'] },
  ];
  return bank.map((b, i) => ({
    id: `phonics-${i}`,
    emoji: b.emoji,
    prompt: promptText[lang](b.word),
    subLabel: `${b.sound} · ${b.word}`,
    options: b.options,
    correctAnswer: b.letter,
    explanation: `${explainPrefix[lang]} ${b.sound} — ${b.letter} (${b.word})`,
    speakText: b.word,
  }));
}

export function getRhymingQuestions(lang: Language): GenericQuizItem[] {
  const promptText: Record<Language, (word: string) => string> = {
    en: (w) => `Which word rhymes with "${w}"?`,
    hi: (w) => `"${w}" के साथ कौन-सा शब्द तुक मिलाता है?`,
    as: (w) => `"${w}" শব্দটোৰ সৈতে কোনটো শব্দৰ ছন্দ মিলে?`,
  };
  const bank = [
    { word: 'Cat', emoji: '🐱', correct: 'Hat', options: ['Hat', 'Dog', 'Cup', 'Sun'] },
    { word: 'Sun', emoji: '☀️', correct: 'Fun', options: ['Tree', 'Fun', 'Box', 'Red'] },
    { word: 'Star', emoji: '⭐', correct: 'Car', options: ['Pen', 'Bed', 'Car', 'Pig'] },
    { word: 'Tree', emoji: '🌳', correct: 'Bee', options: ['Bee', 'Fox', 'Hat', 'Cup'] },
    { word: 'Cake', emoji: '🎂', correct: 'Lake', options: ['Fish', 'Duck', 'Lake', 'Ball'] },
    { word: 'Moon', emoji: '🌙', correct: 'Spoon', options: ['Frog', 'Spoon', 'Leaf', 'Kite'] },
  ];
  return bank.map((b, i) => ({
    id: `rhyme-${i}`,
    emoji: b.emoji,
    prompt: promptText[lang](b.word),
    subLabel: b.word,
    options: b.options,
    correctAnswer: b.correct,
    explanation: `${b.word} ↔ ${b.correct}`,
    speakText: `${b.word}, ${b.correct}`,
  }));
}

export function getSentenceBuilderPuzzles(lang: Language): TileBuilderPuzzle[] {
  const clues: Record<Language, string[]> = {
    en: [
      'A happy red apple',
      'A tiny green frog',
      'The bright yellow sun',
      'The clever orange fox',
      'We love to read',
    ],
    hi: [
      'एक मीठा लाल सेब',
      'एक नन्हा हरा मेंढक',
      'चमकता पीला सूरज',
      'चतुर नारंगी लोमड़ी',
      'हमें पढ़ना पसंद है',
    ],
    as: [
      'এটা মিঠা ৰঙা আপেল',
      'এটা সৰু সেউজীয়া ভেকুলী',
      'জিলিকি থকা হালধীয়া বেলি',
      'চতুৰ শিয়ালটো',
      'আমি পঢ়ি ভাল পাওঁ',
    ],
  };

  const items = [
    {
      id: 'sb-1',
      emoji: '🍎',
      answerTiles: ['The', 'apple', 'is', 'red.'],
      shuffledTiles: ['is', 'The', 'red.', 'apple'],
    },
    {
      id: 'sb-2',
      emoji: '🐸',
      answerTiles: ['The', 'frog', 'can', 'hop.'],
      shuffledTiles: ['hop.', 'frog', 'The', 'can'],
    },
    {
      id: 'sb-3',
      emoji: '☀️',
      answerTiles: ['The', 'sun', 'is', 'bright.'],
      shuffledTiles: ['bright.', 'sun', 'is', 'The'],
    },
    {
      id: 'sb-4',
      emoji: '🦊',
      answerTiles: ['Little', 'fox', 'runs', 'fast.'],
      shuffledTiles: ['runs', 'Little', 'fast.', 'fox'],
    },
    {
      id: 'sb-5',
      emoji: '📖',
      answerTiles: ['We', 'love', 'to', 'read.'],
      shuffledTiles: ['to', 'We', 'read.', 'love'],
    },
  ];

  return items.map((item, idx) => ({
    ...item,
    clue: clues[lang][idx],
    fullAnswer: item.answerTiles.join(' '),
  }));
}

export function getHindiSwarVyanjanQuestions(lang: Language): GenericQuizItem[] {
  const promptWord: Record<Language, string> = {
    en: 'Which Hindi letter matches this picture word?',
    hi: 'इस चित्र के शब्द के लिए सही हिन्दी अक्षर चुनें:',
    as: 'এই ছবি আৰু শব্দৰ বাবে সঠিক হিন্দী আখৰ বাছনি কৰক:',
  };
  const bank = [
    { emoji: '🍎', word: 'अनार (Anaar)', letter: 'अ', options: ['अ', 'आ', 'इ', 'उ'] },
    { emoji: '🥭', word: 'आम (Aam)', letter: 'आ', options: ['ई', 'आ', 'ऊ', 'अ'] },
    { emoji: '🦉', word: 'उल्लू (Ullu)', letter: 'उ', options: ['उ', 'ए', 'इ', 'ओ'] },
    { emoji: '🪷', word: 'कमल (Kamal)', letter: 'क', options: ['ख', 'ग', 'क', 'घ'] },
    { emoji: '🐰', word: 'खरगोश (Khargosh)', letter: 'ख', options: ['क', 'ख', 'च', 'म'] },
    { emoji: '🏠', word: 'घर (Ghar)', letter: 'घ', options: ['ग', 'क', 'ज', 'घ'] },
  ];
  return bank.map((b, i) => ({
    id: `hi-sv-${i}`,
    emoji: b.emoji,
    prompt: promptWord[lang],
    subLabel: b.word,
    options: b.options,
    correctAnswer: b.letter,
    explanation: `${b.letter} — ${b.word}`,
  }));
}

export function getHindiMatraQuestions(lang: Language): GenericQuizItem[] {
  const promptText: Record<Language, (matra: string) => string> = {
    en: (m) => `Pick the word that uses the matra "${m}":`,
    hi: (m) => `"${m}" की मात्रा वाला सही शब्द चुनें:`,
    as: (m) => `"${m}" মাত্ৰা থকা শুদ্ধ হিন্দী শব্দটো বাছনি কৰক:`,
  };
  const bank = [
    { emoji: '🥭', matra: 'आ (ा)', correct: 'आम', options: ['आम', 'कमल', 'घर', 'नल'] },
    { emoji: '📖', matra: 'इ (ि)', correct: 'किताब', options: ['जग', 'किताब', 'फल', 'बस'] },
    { emoji: '🐟', matra: 'ई (ी)', correct: 'मछली', options: ['मछली', 'रथ', 'मन', 'कल'] },
    { emoji: '🌹', matra: 'उ (ु)', correct: 'गुलाब', options: ['जल', 'पत्र', 'गुलाब', 'नट'] },
    { emoji: '🍎', matra: 'ए (े)', correct: 'सेब', options: ['सेब', 'फल', 'घर', 'कप'] },
    { emoji: '🦚', matra: 'ओ (ो)', correct: 'मोर', options: ['टब', 'वन', 'मोर', 'खत'] },
  ];
  return bank.map((b, i) => ({
    id: `hi-matra-${i}`,
    emoji: b.emoji,
    prompt: promptText[lang](b.matra),
    subLabel: b.matra,
    options: b.options,
    correctAnswer: b.correct,
    explanation: `${b.matra} → ${b.correct}`,
  }));
}

export function getHindiOppositesQuestions(lang: Language): GenericQuizItem[] {
  const promptText: Record<Language, (word: string) => string> = {
    en: (w) => `What is the Hindi opposite of "${w}"?`,
    hi: (w) => `"${w}" का विलोम (उल्टा) शब्द क्या है?`,
    as: (w) => `"${w}" ৰ বিপৰীত হিন্দী শব্দ কি?`,
  };
  const bank = [
    { emoji: '☀️', word: 'दिन', opposite: 'रात', options: ['रात', 'सुबह', 'धूप', 'चाँद'] },
    { emoji: '🐘', word: 'बड़ा', opposite: 'छोटा', options: ['लंबा', 'छोटा', 'मोटा', 'तेज़'] },
    { emoji: '⬆️', word: 'ऊपर', opposite: 'नीचे', options: ['पास', 'दूर', 'नीचे', 'आगे'] },
    { emoji: '🔥', word: 'गरम', opposite: 'ठंडा', options: ['ठंडा', 'मीठा', 'ताज़ा', 'साफ़'] },
    { emoji: '😊', word: 'हँसना', opposite: 'रोना', options: ['खेलना', 'सोना', 'रोना', 'दौड़ना'] },
    { emoji: '🚪', word: 'अंदर', opposite: 'बाहर', options: ['बाहर', 'ऊपर', 'साथ', 'यहाँ'] },
  ];
  return bank.map((b, i) => ({
    id: `hi-opp-${i}`,
    emoji: b.emoji,
    prompt: promptText[lang](b.word),
    subLabel: `${b.word} ↔ ?`,
    options: b.options,
    correctAnswer: b.opposite,
    explanation: `${b.word} ↔ ${b.opposite}`,
  }));
}

export function getAssameseSwarabornaQuestions(lang: Language): GenericQuizItem[] {
  const promptWord: Record<Language, string> = {
    en: 'Pick the starting Assamese vowel for this picture:',
    hi: 'इस चित्र के लिए सही असमिया स्वर चुनें:',
    as: 'এই ছবি আৰু শব্দৰ প্ৰথম অসমীয়া স্বৰবৰ্ণটো বাছনি কৰক:',
  };
  const bank = [
    { emoji: '🐍', word: 'অজগৰ (Ajagar)', letter: 'অ', options: ['অ', 'আ', 'ই', 'উ'] },
    { emoji: '🥭', word: 'আম (Aam)', letter: 'আ', options: ['ঈ', 'আ', 'এ', 'ও'] },
    { emoji: '🧱', word: 'ইটা (Ita)', letter: 'ই', options: ['ই', 'উ', 'অ', 'ঔ'] },
    { emoji: '🐪', word: 'উট (Ut)', letter: 'উ', options: ['আ', 'এ', 'উ', 'ই'] },
    { emoji: '🐘', word: 'ঐৰাৱত (Airawat)', letter: 'ঐ', options: ['ও', 'ঐ', 'অ', 'ঈ'] },
    { emoji: '🪷', word: 'ওঠ (Oth)', letter: 'ও', options: ['উ', 'আ', 'ও', 'ই'] },
  ];
  return bank.map((b, i) => ({
    id: `as-swar-${i}`,
    emoji: b.emoji,
    prompt: promptWord[lang],
    subLabel: b.word,
    options: b.options,
    correctAnswer: b.letter,
    explanation: `${b.letter} — ${b.word}`,
  }));
}

export function getAssameseNumbersQuestions(lang: Language): GenericQuizItem[] {
  const promptText: Record<Language, (num: string) => string> = {
    en: (n) => `Which Assamese word matches the numeral "${n}"?`,
    hi: (n) => `असमिया अंक "${n}" का सही शब्द चुनें:`,
    as: (n) => `"${n}" সংখ্যাটোৰ শুদ্ধ অসমীয়া নাম কি?`,
  };
  const bank = [
    { numeral: '১', value: '1', correct: 'এক', options: ['এক', 'দুই', 'তিনি', 'চাৰি'] },
    { numeral: '৩', value: '3', correct: 'তিনি', options: ['পাঁচ', 'তিনি', 'সাত', 'দুই'] },
    { numeral: '৫', value: '5', correct: 'পাঁচ', options: ['ছয়', 'চাৰি', 'পাঁচ', 'আঠ'] },
    { numeral: '৮', value: '8', correct: 'আঠ', options: ['আঠ', 'ন', 'দহ', 'সাত'] },
    { numeral: '১০', value: '10', correct: 'দহ', options: ['ন', 'বাৰ', 'দহ', 'পাঁচ'] },
    { numeral: '২০', value: '20', correct: 'বিশ', options: ['পোন্ধৰ', 'বিশ', 'দহ', 'এঘাৰ'] },
  ];
  return bank.map((b, i) => ({
    id: `as-num-${i}`,
    emoji: b.numeral,
    prompt: promptText[lang](b.numeral),
    subLabel: `${b.numeral} (${b.value})`,
    options: b.options,
    correctAnswer: b.correct,
    explanation: `${b.numeral} = ${b.correct} (${b.value})`,
  }));
}

export function getAssameseWordBuilderPuzzles(lang: Language): TileBuilderPuzzle[] {
  const clues: Record<Language, string[]> = {
    en: ['House (Ghor)', 'Banana (Kol)', 'Tree (Gos)', 'Fruit (Phol)', 'Boat (Nao)'],
    hi: ['घर (ঘৰ)', 'केला (কল)', 'पेड़ (গছ)', 'फल (ফল)', 'नाव (নাও)'],
    as: ['ঘৰ', 'কল', 'গছ', 'ফল', 'নাও'],
  };
  const items = [
    { id: 'as-wb-1', emoji: '🏠', answerTiles: ['ঘ', 'ৰ'], shuffledTiles: ['ৰ', 'ঘ', 'ক'] },
    { id: 'as-wb-2', emoji: '🍌', answerTiles: ['ক', 'ল'], shuffledTiles: ['ল', 'ম', 'ক'] },
    { id: 'as-wb-3', emoji: '🌳', answerTiles: ['গ', 'ছ'], shuffledTiles: ['ছ', 'গ', 'ন'] },
    { id: 'as-wb-4', emoji: '🍎', answerTiles: ['ফ', 'ল'], shuffledTiles: ['ল', 'ব', 'ফ'] },
    { id: 'as-wb-5', emoji: '⛵', answerTiles: ['না', 'ও'], shuffledTiles: ['ও', 'না', 'মা'] },
  ];
  return items.map((item, idx) => ({
    ...item,
    clue: clues[lang][idx],
    fullAnswer: item.answerTiles.join(''),
  }));
}

export function getMissingNumberQuestions(lang: Language): GenericQuizItem[] {
  const promptText: Record<Language, string> = {
    en: 'Which number is missing on the stepping stone?',
    hi: 'खाली पत्थर पर कौन-सी संख्या आएगी?',
    as: 'খালী শিলগুটিটোত কোনটো সংখ্যা বহিব?',
  };
  const bank = [
    { seq: [1, 2, null, 4, 5], answer: 3, options: [2, 3, 6, 7] },
    { seq: [4, 5, 6, null, 8], answer: 7, options: [5, 7, 9, 10] },
    { seq: [9, null, 11, 12, 13], answer: 10, options: [8, 10, 14, 15] },
    { seq: [2, 4, null, 8, 10], answer: 6, options: [5, 6, 7, 9] },
    { seq: [5, 10, 15, null, 25], answer: 20, options: [16, 18, 20, 22] },
    { seq: [14, 15, null, 17, 18], answer: 16, options: [13, 16, 19, 20] },
  ];
  return bank.map((b, i) => ({
    id: `miss-${i}`,
    prompt: promptText[lang],
    options: b.options.map(String),
    correctAnswer: String(b.answer),
    explanation: b.seq.map((v) => (v === null ? b.answer : v)).join(' → '),
    visualKind: 'missing-number',
    visualData: { sequence: b.seq },
  }));
}

export function getCompareNumberQuestions(lang: Language): GenericQuizItem[] {
  const promptText: Record<Language, string> = {
    en: 'Which sign makes this true? Remember: the gator eats the bigger number!',
    hi: 'कौन-सा चिह्न सही है? मगरमच्छ बड़ी संख्या की ओर मुँह खोलता है!',
    as: 'কোনটো চিন শুদ্ধ? ঘঁৰিয়ালটোৱে ডাঙৰ সংখ্যাটোৰ ফালে মুখ মেলে!',
  };
  const labels: Record<Language, Record<'>' | '<' | '=', string>> = {
    en: { '>': '> (Greater)', '<': '< (Smaller)', '=': '= (Equal)' },
    hi: { '>': '> (बड़ा)', '<': '< (छोटा)', '=': '= (बराबर)' },
    as: { '>': '> (ডাঙৰ)', '<': '< (সৰু)', '=': '= (সমান)' },
  };
  const pairs: { left: number; right: number; emoji: string }[] = [
    { left: 7, right: 4, emoji: '🍎' },
    { left: 3, right: 8, emoji: '⭐' },
    { left: 5, right: 5, emoji: '🦆' },
    { left: 12, right: 9, emoji: '🍓' },
    { left: 6, right: 11, emoji: '🌻' },
    { left: 15, right: 15, emoji: '🦋' },
  ];
  return pairs.map((p, i) => {
    const sym: '>' | '<' | '=' = p.left > p.right ? '>' : p.left < p.right ? '<' : '=';
    return {
      id: `cmp-${i}`,
      prompt: promptText[lang],
      options: [labels[lang]['<'], labels[lang]['='], labels[lang]['>']],
      correctAnswer: labels[lang][sym],
      explanation: `${p.left} ${sym} ${p.right}`,
      visualKind: 'compare',
      visualData: { left: p.left, right: p.right, emoji: p.emoji },
    };
  });
}

export function getClockTimeQuestions(lang: Language): GenericQuizItem[] {
  const promptText: Record<Language, string> = {
    en: 'What time does the clock show?',
    hi: 'घड़ी में कितना समय हुआ है?',
    as: 'ঘড়ীটোত কিমান বাজিছে?',
  };
  const bank = [
    { hour: 3, minute: 0, correct: '3:00', options: ['3:00', '6:00', '12:00', '9:00'] },
    { hour: 7, minute: 0, correct: '7:00', options: ['5:00', '7:00', '1:00', '10:00'] },
    { hour: 9, minute: 30, correct: '9:30', options: ['9:00', '9:30', '6:30', '3:30'] },
    { hour: 12, minute: 0, correct: '12:00', options: ['12:00', '6:00', '2:00', '8:00'] },
    { hour: 4, minute: 30, correct: '4:30', options: ['4:00', '5:30', '4:30', '6:00'] },
    { hour: 10, minute: 30, correct: '10:30', options: ['10:00', '10:30', '11:30', '2:30'] },
  ];
  return bank.map((b, i) => ({
    id: `clock-${i}`,
    prompt: promptText[lang],
    options: b.options,
    correctAnswer: b.correct,
    explanation: `${b.correct}`,
    visualKind: 'clock',
    visualData: { hour: b.hour, minute: b.minute },
  }));
}

export function getMultiplicationQuestions(lang: Language): GenericQuizItem[] {
  const promptText: Record<Language, (g: number, n: number) => string> = {
    en: (g, n) => `${g} equal groups of ${n} — how many in total?`,
    hi: (g, n) => `${n} के ${g} बराबर समूह — कुल कितने हुए?`,
    as: (g, n) => `${n} টাকৈ ${g} টা সমান গোট — মুঠ কিমান হ’ব?`,
  };
  const bank = [
    { groups: 2, perGroup: 3, emoji: '🍎', options: [4, 5, 6, 8] },
    { groups: 3, perGroup: 2, emoji: '⭐', options: [5, 6, 7, 9] },
    { groups: 4, perGroup: 2, emoji: '🦆', options: [6, 8, 10, 12] },
    { groups: 3, perGroup: 5, emoji: '🍓', options: [10, 12, 15, 20] },
    { groups: 2, perGroup: 5, emoji: '🌻', options: [7, 10, 12, 15] },
    { groups: 3, perGroup: 4, emoji: '🦋', options: [8, 10, 12, 16] },
  ];
  return bank.map((b, i) => {
    const product = b.groups * b.perGroup;
    return {
      id: `mult-${i}`,
      prompt: promptText[lang](b.groups, b.perGroup),
      options: b.options.map(String),
      correctAnswer: String(product),
      explanation: `${b.groups} × ${b.perGroup} = ${product}`,
      visualKind: 'multiply',
      visualData: { groups: b.groups, perGroup: b.perGroup, emoji: b.emoji },
    };
  });
}

export function getOddOneOutQuestions(lang: Language): GenericQuizItem[] {
  const promptText: Record<Language, string> = {
    en: 'Which one does NOT belong with the other three?',
    hi: 'इन चारों में से कौन-सा अलग है?',
    as: 'এই চাৰিটাৰ ভিতৰত কোনটো বাকী তিনিটাৰ সৈতে নিমিলে?',
  };
  const items: {
    choices: { emoji: string; label: Record<Language, string> }[];
    oddIdx: number;
    explanation: Record<Language, string>;
  }[] = [
    {
      choices: [
        { emoji: '🍎', label: { en: 'Apple', hi: 'सेब', as: 'আপেল' } },
        { emoji: '🍌', label: { en: 'Banana', hi: 'केला', as: 'কল' } },
        { emoji: '🚌', label: { en: 'Bus', hi: 'बस', as: 'বাছ' } },
        { emoji: '🍇', label: { en: 'Grapes', hi: 'अंगूर', as: 'আঙুৰ' } },
      ],
      oddIdx: 2,
      explanation: {
        en: 'Bus is a vehicle, while apple, banana, and grapes are fruits!',
        hi: 'बस एक वाहन है, जबकि सेब, केला और अंगूर फल हैं!',
        as: 'বাছ এখন বাহন, আনহাতে আপেল, কল আৰু আঙুৰ ফল-মূল!',
      },
    },
    {
      choices: [
        { emoji: '🐟', label: { en: 'Fish', hi: 'मछली', as: 'মাছ' } },
        { emoji: '🐙', label: { en: 'Octopus', hi: 'ऑक्टोपस', as: 'অক্টোপাছ' } },
        { emoji: '🐳', label: { en: 'Whale', hi: 'व्हेल', as: 'তিমি' } },
        { emoji: '🦅', label: { en: 'Eagle', hi: 'बाज़', as: 'ঈগল' } },
      ],
      oddIdx: 3,
      explanation: {
        en: 'Eagle flies in the sky, while the other three live in water!',
        hi: 'बाज़ आसमान में उड़ता है, बाकी तीनों पानी में रहते हैं!',
        as: 'ঈগল আকাশত উৰে, বাকী তিনিটা পানীত থাকে!',
      },
    },
    {
      choices: [
        { emoji: '✏️', label: { en: 'Pencil', hi: 'पेंसिल', as: 'পেঞ্চিল' } },
        { emoji: '📖', label: { en: 'Book', hi: 'किताब', as: 'কিতাপ' } },
        { emoji: '🎒', label: { en: 'School Bag', hi: 'बस्ता', as: 'স্কুল বেগ' } },
        { emoji: '🥕', label: { en: 'Carrot', hi: 'गाजर', as: 'গাজৰ' } },
      ],
      oddIdx: 3,
      explanation: {
        en: 'Carrot is a vegetable, while the others are school supplies!',
        hi: 'गाजर एक सब्ज़ी है, बाकी तीनों पढ़ाई की चीज़ें हैं!',
        as: 'গাজৰ এবিধ পাচলি, বাকী তিনিটা পঢ়া-শুনাৰ সামগ্ৰী!',
      },
    },
    {
      choices: [
        { emoji: '☀️', label: { en: 'Sun', hi: 'सूरज', as: 'বেলি' } },
        { emoji: '🌙', label: { en: 'Moon', hi: 'चाँद', as: 'জোন' } },
        { emoji: '⭐', label: { en: 'Star', hi: 'तारा', as: 'তৰা' } },
        { emoji: '🪑', label: { en: 'Chair', hi: 'कुर्सी', as: 'চকী' } },
      ],
      oddIdx: 3,
      explanation: {
        en: 'Chair is furniture in a room, while sun, moon, and star shine in the sky!',
        hi: 'कुर्सी घर की वस्तु है, बाकी तीनों आसमान में दिखाई देते हैं!',
        as: 'চকী ঘৰৰ আচবাব, বাকী তিনিটা আকাশত দেখা যায়!',
      },
    },
    {
      choices: [
        { emoji: '🐕', label: { en: 'Dog', hi: 'कुत्ता', as: 'কুকুৰ' } },
        { emoji: '🐈', label: { en: 'Cat', hi: 'बिल्ली', as: 'মেকুৰী' } },
        { emoji: '🐰', label: { en: 'Rabbit', hi: 'खरगोश', as: 'খৰগোচ' } },
        { emoji: '🚗', label: { en: 'Car', hi: 'कार', as: 'গাড়ী' } },
      ],
      oddIdx: 3,
      explanation: {
        en: 'Car is a non-living vehicle, while dog, cat, and rabbit are animals!',
        hi: 'कार एक गाड़ी है, जबकि कुत्ता, बिल्ली और खरगोश जानवर हैं!',
        as: 'গাড়ী এখন বাহন, আনহাতে কুকুৰ, মেকুৰী আৰু খৰগোচ প্ৰাণী!',
      },
    },
  ];
  return items.map((item, idx) => {
    const opts = item.choices.map((c) => `${c.emoji} ${c.label[lang]}`);
    return {
      id: `odd-${idx}`,
      emoji: '🔎',
      prompt: promptText[lang],
      options: opts,
      correctAnswer: opts[item.oddIdx],
      explanation: item.explanation[lang],
      visualKind: 'odd-one-out',
      visualData: { emojis: item.choices.map((c) => c.emoji) },
    };
  });
}

export function getCommunityHelpersQuestions(lang: Language): GenericQuizItem[] {
  const bank: Record<Language, GenericQuizItem[]> = {
    en: [
      {
        id: 'ch-1',
        emoji: '🩺',
        prompt: 'Who listens to your heartbeat and helps you feel better when you are sick?',
        options: ['Doctor', 'Baker', 'Farmer', 'Pilot'],
        correctAnswer: 'Doctor',
        explanation: 'Doctors and nurses care for our health!',
      },
      {
        id: 'ch-2',
        emoji: '🌾',
        prompt: 'Who grows fresh rice, vegetables, and fruits in the fields?',
        options: ['Firefighter', 'Farmer', 'Postman', 'Dentist'],
        correctAnswer: 'Farmer',
        explanation: 'Farmers work hard to grow healthy food for everyone.',
      },
      {
        id: 'ch-3',
        emoji: '📚',
        prompt: 'Who helps children learn reading, numbers, and art at school?',
        options: ['Teacher', 'Chef', 'Driver', 'Plumber'],
        correctAnswer: 'Teacher',
        explanation: 'Teachers guide us to read, think, and grow.',
      },
      {
        id: 'ch-4',
        emoji: '🚒',
        prompt: 'Who puts out fires bravely and keeps neighbourhoods safe?',
        options: ['Tailor', 'Firefighter', 'Gardener', 'Librarian'],
        correctAnswer: 'Firefighter',
        explanation: 'Firefighters arrive quickly in red fire trucks to keep us safe.',
      },
      {
        id: 'ch-5',
        emoji: '✉️',
        prompt: 'Who delivers letters and parcels to our homes?',
        options: ['Postman', 'Doctor', 'Chef', 'Artist'],
        correctAnswer: 'Postman',
        explanation: 'Postmen and postal workers bring letters from far away.',
      },
    ],
    hi: [
      {
        id: 'ch-1',
        emoji: '🩺',
        prompt: 'बीमार होने पर हमारी जाँच करके हमें ठीक कौन करता है?',
        options: ['डॉक्टर', 'बेकर', 'किसान', 'पायलट'],
        correctAnswer: 'डॉक्टर',
        explanation: 'डॉक्टर और नर्स हमारे स्वास्थ्य की देखभाल करते हैं।',
      },
      {
        id: 'ch-2',
        emoji: '🌾',
        prompt: 'खेतों में ताज़ा अनाज, सब्ज़ियाँ और फल कौन उगाता है?',
        options: ['अग्निशामक', 'किसान', 'डाकिया', 'ड्राइवर'],
        correctAnswer: 'किसान',
        explanation: 'किसान हमारे लिए पौष्टिक भोजन उगाते हैं।',
      },
      {
        id: 'ch-3',
        emoji: '📚',
        prompt: 'स्कूल में बच्चों को पढ़ना, गिनती और चित्र बनाना कौन सिखाता है?',
        options: ['शिक्षक', 'रसोइया', 'बढ़ई', 'माली'],
        correctAnswer: 'शिक्षक',
        explanation: 'शिक्षक हमें सीखने और आगे बढ़ने में मदद करते हैं।',
      },
      {
        id: 'ch-4',
        emoji: '🚒',
        prompt: 'आग बुझाकर सबको सुरक्षित कौन रखता है?',
        options: ['दर्ज़ी', 'अग्निशामक', 'माली', 'चित्रकार'],
        correctAnswer: 'अग्निशामक',
        explanation: 'अग्निशामक (फायरफाइटर) बहादुरी से आग बुझाते हैं।',
      },
      {
        id: 'ch-5',
        emoji: '✉️',
        prompt: 'हमारे घर तक चिट्ठियाँ और पार्सल कौन पहुँचाता है?',
        options: ['डाकिया', 'डॉक्टर', 'किसान', 'गायक'],
        correctAnswer: 'डाकिया',
        explanation: 'डाकिया दूर-दूर से हमारे लिए पत्र लाता है।',
      },
    ],
    as: [
      {
        id: 'ch-1',
        emoji: '🩺',
        prompt: 'অসুখ হ’লে কোনে আমাক পৰীক্ষা কৰি সুস্থ হ’বলৈ সহায় কৰে?',
        options: ['চিকিৎসক', 'বেকাৰ', 'কৃষক', 'পাইলট'],
        correctAnswer: 'চিকিৎসক',
        explanation: 'চিকিৎসক আৰু নাৰ্ছে আমাৰ স্বাস্থ্যৰ যতন লয়।',
      },
      {
        id: 'ch-2',
        emoji: '🌾',
        prompt: 'পথাৰত ধান, শাক-পাচলি আৰু ফল-মূল কোনে উৎপাদন কৰে?',
        options: ['অগ্নিনিৰ্বাপক', 'কৃষক', 'ডাকোৱাল', 'চালক'],
        correctAnswer: 'কৃষক',
        explanation: 'কৃষকসকলে আমাৰ বাবে পুষ্টিকৰ খাদ্য উৎপাদন কৰে।',
      },
      {
        id: 'ch-3',
        emoji: '📚',
        prompt: 'বিদ্যালয়ত শিশুসকলক পঢ়া-শুনা আৰু গণনা কোনে শিকায়?',
        options: ['শিক্ষক', 'ৰান্ধনী', 'মিস্ত্ৰী', 'মালী'],
        correctAnswer: 'শিক্ষক',
        explanation: 'শিক্ষকসকলে আমাক নতুন কথা শিকিবলৈ পথ দেখুৱায়।',
      },
      {
        id: 'ch-4',
        emoji: '🚒',
        prompt: 'জুই নুমুৱাই আমাক কোনে সুৰক্ষিত ৰাখে?',
        options: ['দৰ্জী', 'অগ্নিনিৰ্বাপক', 'মালী', 'চিত্ৰকৰ'],
        correctAnswer: 'অগ্নিনিৰ্বাপক',
        explanation: 'অগ্নিনিৰ্বাপকসকলে সাহসেৰে জুই নুমুৱাই সকলোকে বচায়।',
      },
      {
        id: 'ch-5',
        emoji: '✉️',
        prompt: 'আমাৰ ঘৰলৈ চিঠি-পত্ৰ কোনে কঢ়িয়াই আনে?',
        options: ['ডাকোৱাল', 'চিকিৎসক', 'কৃষক', 'গায়ক'],
        correctAnswer: 'ডাকোৱাল',
        explanation: 'ডাকোৱালে দূৰণিৰ পৰা আমাৰ চিঠি-পত্ৰ ঘৰলৈ আনে।',
      },
    ],
  };
  return bank[lang];
}

export function getSeasonsCalendarQuestions(lang: Language): GenericQuizItem[] {
  const bank: Record<Language, GenericQuizItem[]> = {
    en: [
      {
        id: 'sc-1',
        emoji: '☔',
        prompt: 'In which season do we carry umbrellas and wear raincoats?',
        options: ['Monsoon', 'Winter', 'Summer', 'Spring'],
        correctAnswer: 'Monsoon',
        explanation: 'During the monsoon season, rain clouds bring refreshing showers.',
      },
      {
        id: 'sc-2',
        emoji: '🧣',
        prompt: 'When do we wear warm woollen sweaters and scarves?',
        options: ['Summer', 'Winter', 'Monsoon', 'Spring'],
        correctAnswer: 'Winter',
        explanation: 'Winter mornings are chilly, so cosy sweaters keep us warm.',
      },
      {
        id: 'sc-3',
        emoji: '📅',
        prompt: 'How many days are there in one full week?',
        options: ['Five', 'Six', 'Seven', 'Ten'],
        correctAnswer: 'Seven',
        explanation: 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, and Sunday make 7 days!',
      },
      {
        id: 'sc-4',
        emoji: '🌸',
        prompt: 'Which season brings colourful flowers blooming after winter?',
        options: ['Spring', 'Winter', 'Monsoon', 'Autumn'],
        correctAnswer: 'Spring',
        explanation: 'Spring welcomes fresh green leaves, blossoms, and butterflies.',
      },
      {
        id: 'sc-5',
        emoji: '🗓️',
        prompt: 'How many months are there in one year?',
        options: ['Seven', 'Ten', 'Twelve', 'Twenty'],
        correctAnswer: 'Twelve',
        explanation: 'There are 12 months from January to December.',
      },
    ],
    hi: [
      {
        id: 'sc-1',
        emoji: '☔',
        prompt: 'हम छाता और रेनकोट किस मौसम में इस्तेमाल करते हैं?',
        options: ['बारिश (मानसून)', 'सर्दी', 'गर्मी', 'बसंत'],
        correctAnswer: 'बारिश (मानसून)',
        explanation: 'मानसून में काले बादल बारिश लाते हैं।',
      },
      {
        id: 'sc-2',
        emoji: '🧣',
        prompt: 'हम गर्म ऊनी स्वेटर और मफ़लर कब पहनते हैं?',
        options: ['गर्मी', 'सर्दी', 'बारिश', 'बसंत'],
        correctAnswer: 'सर्दी',
        explanation: 'सर्दी में ठंड से बचने के लिए हम ऊनी कपड़े पहनते हैं।',
      },
      {
        id: 'sc-3',
        emoji: '📅',
        prompt: 'एक सप्ताह में कितने दिन होते हैं?',
        options: ['पाँच', 'छह', 'सात', 'दस'],
        correctAnswer: 'सात',
        explanation: 'सोमवार से रविवार तक एक सप्ताह में 7 दिन होते हैं।',
      },
      {
        id: 'sc-4',
        emoji: '🌸',
        prompt: 'सर्दी के बाद रंग-बिरंगे फूल किस मौसम में खिलते हैं?',
        options: ['बसंत', 'सर्दी', 'बारिश', 'पतझड़'],
        correctAnswer: 'बसंत',
        explanation: 'बसंत में नए पत्ते, फूल और तितलियाँ दिखती हैं।',
      },
      {
        id: 'sc-5',
        emoji: '🗓️',
        prompt: 'एक साल में कितने महीने होते हैं?',
        options: ['सात', 'दस', 'बारह', 'बीस'],
        correctAnswer: 'बारह',
        explanation: 'जनवरी से दिसंबर तक एक वर्ष में 12 महीने होते हैं।',
      },
    ],
    as: [
      {
        id: 'sc-1',
        emoji: '☔',
        prompt: 'কোনটো ঋতুত আমি ছাতি আৰু ৰেইনকোট ব্যৱহাৰ কৰোঁ?',
        options: ['বৰ্ষা', 'শীত', 'গ্ৰীষ্ম', 'বসন্ত'],
        correctAnswer: 'বৰ্ষা',
        explanation: 'বৰ্ষাকালত প্ৰচুৰ বৰষুণ হয়।',
      },
      {
        id: 'sc-2',
        emoji: '🧣',
        prompt: 'আমি কেতিয়া গৰম চুৱেটাৰ আৰু গৰম কাপোৰ পিন্ধোঁ?',
        options: ['গ্ৰীষ্ম', 'শীত', 'বৰ্ষা', 'বসন্ত'],
        correctAnswer: 'শীত',
        explanation: 'শীতকালত ঠাণ্ডাৰ পৰা ৰক্ষা পাবলৈ গৰম কাপোৰ পিন্ধা হয়।',
      },
      {
        id: 'sc-3',
        emoji: '📅',
        prompt: 'এসপ্তাহত কেইটা দিন থাকে?',
        options: ['পাঁচটা', 'ছয়টা', 'সাতটা', 'দহটা'],
        correctAnswer: 'সাতটা',
        explanation: 'সোমবাৰৰ পৰা দেওবাৰলৈ এসপ্তাহত ৭টা দিন থাকে।',
      },
      {
        id: 'sc-4',
        emoji: '🌸',
        prompt: 'শীতৰ পিছত নতুন ফুল আৰু কুঁহিপাত কোন ঋতুত ওলায়?',
        options: ['বসন্ত', 'শীত', 'বৰ্ষা', 'শৰৎ'],
        correctAnswer: 'বসন্ত',
        explanation: 'বসন্ত ঋতুত প্ৰকৃতি ৰঙীন ফুল আৰু পখিলাৰে ভৰি পৰে।',
      },
      {
        id: 'sc-5',
        emoji: '🗓️',
        prompt: 'এবছৰত কেইটা মাহ থাকে?',
        options: ['সাতটা', 'দহটা', 'বাৰটা', 'বিশটা'],
        correctAnswer: 'বাৰটা',
        explanation: 'জানুৱাৰীৰ পৰা ডিচেম্বৰলৈ এবছৰত ১২টা মাহ থাকে।',
      },
    ],
  };
  return bank[lang];
}

export function getAnimalHabitatsQuestions(lang: Language): GenericQuizItem[] {
  const bank: Record<Language, GenericQuizItem[]> = {
    en: [
      {
        id: 'ah-1',
        emoji: '🐦',
        prompt: 'Where does a little bird lay its eggs and sleep?',
        options: ['Nest', 'Pond', 'Hive', 'Burrow'],
        correctAnswer: 'Nest',
        explanation: 'Birds weave twigs and soft leaves to make cosy nests on trees.',
      },
      {
        id: 'ah-2',
        emoji: '🐝',
        prompt: 'Where do honeybees live and store sweet honey?',
        options: ['Cave', 'Hive', 'Nest', 'Den'],
        correctAnswer: 'Hive',
        explanation: 'Honeybees build hexagonal wax honeycombs inside a hive.',
      },
      {
        id: 'ah-3',
        emoji: '🐟',
        prompt: 'Where does a colourful fish swim all day?',
        options: ['Tree', 'Water', 'Burrow', 'Cloud'],
        correctAnswer: 'Water',
        explanation: 'Fish breathe underwater through gills in rivers, ponds, and oceans.',
      },
      {
        id: 'ah-4',
        emoji: '🐰',
        prompt: 'Where does a fluffy rabbit dig its cosy underground home?',
        options: ['Burrow', 'Hive', 'Nest', 'Ocean'],
        correctAnswer: 'Burrow',
        explanation: 'Rabbits live in safe tunnels underground called burrows.',
      },
      {
        id: 'ah-5',
        emoji: '🐻',
        prompt: 'Where does a sleepy bear rest during cold winter days?',
        options: ['Nest', 'Cave / Den', 'Hive', 'Pond'],
        correctAnswer: 'Cave / Den',
        explanation: 'Bears rest snugly inside rocky caves or dens.',
      },
    ],
    hi: [
      {
        id: 'ah-1',
        emoji: '🐦',
        prompt: 'नन्ही चिड़िया अपने अंडे कहाँ रखती है और कहाँ रहती है?',
        options: ['घोंसला', 'तालाब', 'छत्ता', 'बिल'],
        correctAnswer: 'घोंसला',
        explanation: 'चिड़िया तिनकों और पत्तियों से पेड़ पर घोंसला बनाती है।',
      },
      {
        id: 'ah-2',
        emoji: '🐝',
        prompt: 'मधुमक्खियाँ कहाँ रहती हैं और शहद कहाँ जमा करती हैं?',
        options: ['गुफ़ा', 'छत्ता', 'घोंसला', 'बिल'],
        correctAnswer: 'छत्ता',
        explanation: 'मधुमक्खियाँ अपने छत्ते में शहद इकट्ठा करती हैं।',
      },
      {
        id: 'ah-3',
        emoji: '🐟',
        prompt: 'मछली पूरा दिन कहाँ तैरती है?',
        options: ['पेड़', 'पानी', 'बिल', 'बादल'],
        correctAnswer: 'पानी',
        explanation: 'मछलियाँ नदी, तालाब और समुद्र के पानी में रहती हैं।',
      },
      {
        id: 'ah-4',
        emoji: '🐰',
        prompt: 'खरगोश ज़मीन के नीचे कौन-सा घर बनाता है?',
        options: ['बिल', 'छत्ता', 'घोंसला', 'नदी'],
        correctAnswer: 'बिल',
        explanation: 'खरगोश ज़मीन के नीचे सुरक्षित बिल में रहता है।',
      },
      {
        id: 'ah-5',
        emoji: '🐻',
        prompt: 'भालू सर्दियों में आराम करने कहाँ जाता है?',
        options: ['घोंसला', 'गुफ़ा', 'छत्ता', 'तालाब'],
        correctAnswer: 'गुफ़ा',
        explanation: 'भालू शांत और गर्म गुफ़ा में आराम करता है।',
      },
    ],
    as: [
      {
        id: 'ah-1',
        emoji: '🐦',
        prompt: 'সৰু চৰাইটোৱে ক’ত বাহ সাজে আৰু থাকে?',
        options: ['চৰাইৰ বাহ', 'পুখুৰী', 'মৌচাক', 'গাঁত'],
        correctAnswer: 'চৰাইৰ বাহ',
        explanation: 'চৰায়ে গছৰ ডালত খেৰ-কুটাৰে ধুনীয়া বাহ সাজে।',
      },
      {
        id: 'ah-2',
        emoji: '🐝',
        prompt: 'মৌমাখিয়ে ক’ত থাকে আৰু মৌ জমা কৰে?',
        options: ['গুহা', 'মৌচাক', 'বাহ', 'গাঁত'],
        correctAnswer: 'মৌচাক',
        explanation: 'মৌমাখিয়ে মৌচাকত মিঠা মৌ জমা কৰি ৰাখে।',
      },
      {
        id: 'ah-3',
        emoji: '🐟',
        prompt: 'মাছে গোটেই দিন ক’ত সাঁতুৰি ফুৰে?',
        options: ['গছত', 'পানীত', 'গাঁতত', 'মেঘত'],
        correctAnswer: 'পানীত',
        explanation: 'মাছ নৈ, বিল, পুখুৰী আৰু সাগৰৰ পানীত থাকে।',
      },
      {
        id: 'ah-4',
        emoji: '🐰',
        prompt: 'খৰগোচে মাটিৰ তলত কি ঘৰ বনায়?',
        options: ['গাঁত', 'মৌচাক', 'বাহ', 'নদী'],
        correctAnswer: 'গাঁত',
        explanation: 'খৰগোচ মাটিৰ তলৰ নিৰাপদ গাঁতত থাকে।',
      },
      {
        id: 'ah-5',
        emoji: '🐻',
        prompt: 'ভালুকে শীতকালত ক’ত জিৰণি লয়?',
        options: ['বাহ', 'গুহা', 'মৌচাক', 'পুখুৰী'],
        correctAnswer: 'গুহা',
        explanation: 'ভালুকে গুহাত নিৰাপদে জিৰণি লয়।',
      },
    ],
  };
  return bank[lang];
}

export function getFiveSensesQuestions(lang: Language): GenericQuizItem[] {
  const bank: Record<Language, GenericQuizItem[]> = {
    en: [
      {
        id: 'fs-1',
        emoji: '🌺',
        prompt: 'Which sense helps us enjoy the sweet scent of a rose?',
        options: ['Smelling (Nose)', 'Hearing (Ears)', 'Seeing (Eyes)', 'Tasting (Tongue)'],
        correctAnswer: 'Smelling (Nose)',
        explanation: 'Our nose helps us smell flowers, rain, and yummy cooking!',
      },
      {
        id: 'fs-2',
        emoji: '🌈',
        prompt: 'Which sense helps us see a colourful rainbow in the sky?',
        options: ['Tasting (Tongue)', 'Seeing (Eyes)', 'Touching (Hands)', 'Smelling (Nose)'],
        correctAnswer: 'Seeing (Eyes)',
        explanation: 'Our eyes help us see colours, shapes, and books.',
      },
      {
        id: 'fs-3',
        emoji: '🥭',
        prompt: 'Which sense tells us that a ripe mango is sweet?',
        options: ['Hearing (Ears)', 'Touching (Hands)', 'Tasting (Tongue)', 'Seeing (Eyes)'],
        correctAnswer: 'Tasting (Tongue)',
        explanation: 'Our tongue tastes sweet, sour, salty, and bitter flavours.',
      },
      {
        id: 'fs-4',
        emoji: '🎵',
        prompt: 'Which sense helps us listen to cheerful music and laughter?',
        options: ['Hearing (Ears)', 'Smelling (Nose)', 'Tasting (Tongue)', 'Seeing (Eyes)'],
        correctAnswer: 'Hearing (Ears)',
        explanation: 'Our ears let us hear music, voices, and birds singing.',
      },
      {
        id: 'fs-5',
        emoji: '🧸',
        prompt: 'Which sense tells us that a teddy bear feels soft and fluffy?',
        options: ['Smelling (Nose)', 'Touching (Skin/Hands)', 'Hearing (Ears)', 'Tasting (Tongue)'],
        correctAnswer: 'Touching (Skin/Hands)',
        explanation: 'Our skin and hands feel whether things are soft, smooth, warm, or cool.',
      },
    ],
    hi: [
      {
        id: 'fs-1',
        emoji: '🌺',
        prompt: 'गुलाब के फूल की खुशबू हम किस इंद्रिय से महसूस करते हैं?',
        options: ['सूँघना (नाक)', 'सुनना (कान)', 'देखना (आँखें)', 'चखना (जीभ)'],
        correctAnswer: 'सूँघना (नाक)',
        explanation: 'हमारी नाक फूलों और स्वादिष्ट भोजन की खुशबू पहचानती है।',
      },
      {
        id: 'fs-2',
        emoji: '🌈',
        prompt: 'आसमान में रंगीन इंद्रधनुष हम किस इंद्रिय से देखते हैं?',
        options: ['चखना (जीभ)', 'देखना (आँखें)', 'छूना (हाथ)', 'सूँघना (नाक)'],
        correctAnswer: 'देखना (आँखें)',
        explanation: 'आँखें हमें रंग, आकार और किताबें देखने में मदद करती हैं।',
      },
      {
        id: 'fs-3',
        emoji: '🥭',
        prompt: 'पका आम मीठा है — यह हमें किससे पता चलता है?',
        options: ['सुनना (कान)', 'छूना (हाथ)', 'चखना (जीभ)', 'देखना (आँखें)'],
        correctAnswer: 'चखना (जीभ)',
        explanation: 'हमारी जीभ मीठा, खट्टा और नमकीन स्वाद पहचानती है।',
      },
      {
        id: 'fs-4',
        emoji: '🎵',
        prompt: 'मधुर संगीत और पक्षियों की आवाज़ हम किससे सुनते हैं?',
        options: ['सुनना (कान)', 'सूँघना (नाक)', 'चखना (जीभ)', 'देखना (आँखें)'],
        correctAnswer: 'सुनना (कान)',
        explanation: 'हमारे कान हमें सभी ध्वनियाँ सुनने में मदद करते हैं।',
      },
      {
        id: 'fs-5',
        emoji: '🧸',
        prompt: 'खिलौना भालू मुलायम है — यह हम कैसे महसूस करते हैं?',
        options: ['सूँघना (नाक)', 'छूना (त्वचा/हाथ)', 'सुनना (कान)', 'चखना (जीभ)'],
        correctAnswer: 'छूना (त्वचा/हाथ)',
        explanation: 'हमारी त्वचा और हाथ नरम, सख्त, गरम और ठंडा महसूस करते हैं।',
      },
    ],
    as: [
      {
        id: 'fs-1',
        emoji: '🌺',
        prompt: 'গোলাপ ফুলৰ সুগন্ধ আমি কোনটো ইন্দ্ৰিয়ৰে লওঁ?',
        options: ['গোন্ধ লোৱা (নাক)', 'শুনা (কাণ)', 'চোৱা (চকু)', 'সোৱাদ (জিভা)'],
        correctAnswer: 'গোন্ধ লোৱা (নাক)',
        explanation: 'আমাৰ নাকে ফুল আৰু খাদ্যৰ সুগন্ধ চিনিব পাৰে।',
      },
      {
        id: 'fs-2',
        emoji: '🌈',
        prompt: 'আকাশত ৰামধেনু আমি কোনটো ইন্দ্ৰিয়ৰে দেখোঁ?',
        options: ['সোৱাদ (জিভা)', 'চোৱা (চকু)', 'স্পৰ্শ (হাত)', 'গোন্ধ লোৱা (নাক)'],
        correctAnswer: 'চোৱা (চকু)',
        explanation: 'আমাৰ চকুৱে ৰং, আকৃতি আৰু কিতাপ চাবলৈ সহায় কৰে।',
      },
      {
        id: 'fs-3',
        emoji: '🥭',
        prompt: 'পকা আম যে মিঠা — আমি কেনেকৈ গম পাওঁ?',
        options: ['শুনা (কাণ)', 'স্পৰ্শ (হাত)', 'সোৱাদ (জিভা)', 'চোৱা (চকু)'],
        correctAnswer: 'সোৱাদ (জিভা)',
        explanation: 'আমাৰ জিভাই মিঠা, টেঙা আৰু নিমখীয়া সোৱাদ চিনি পায়।',
      },
      {
        id: 'fs-4',
        emoji: '🎵',
        prompt: 'গান আৰু চৰাইৰ মাত আমি কিহেৰে শুনোঁ?',
        options: ['শুনা (কাণ)', 'গোন্ধ লোৱা (নাক)', 'সোৱাদ (জিভা)', 'চোৱা (চকু)'],
        correctAnswer: 'শুনা (কাণ)',
        explanation: 'আমাৰ কাণে চাৰিওফালৰ শব্দ শুনিবলৈ সহায় কৰে।',
      },
      {
        id: 'fs-5',
        emoji: '🧸',
        prompt: 'পুতলাটো কোমল বুলি আমি কেনেকৈ অনুভৱ কৰোঁ?',
        options: ['গোন্ধ লোৱা (নাক)', 'স্পৰ্শ (ছাল/হাত)', 'শুনা (কাণ)', 'সোৱাদ (জিভা)'],
        correctAnswer: 'স্পৰ্শ (ছাল/হাত)',
        explanation: 'আমাৰ ছাল আৰু হাতে কোমল, কঠিন, গৰম বা ঠাণ্ডা অনুভৱ কৰে।',
      },
    ],
  };
  return bank[lang];
}

export function getPlantPartsQuestions(lang: Language): GenericQuizItem[] {
  const bank: Record<Language, GenericQuizItem[]> = {
    en: [
      {
        id: 'pp-1',
        prompt: 'Which part of a plant grows under the soil and drinks water?',
        options: ['Roots', 'Flower', 'Leaf', 'Fruit'],
        correctAnswer: 'Roots',
        explanation: 'Roots hold the plant steady and soak up water from the soil.',
        visualKind: 'plant-part',
        visualData: { highlight: 'roots' },
      },
      {
        id: 'pp-2',
        prompt: 'Which green part of a plant uses sunlight to make food?',
        options: ['Roots', 'Leaf', 'Soil', 'Stone'],
        correctAnswer: 'Leaf',
        explanation: 'Leaves are the plant’s tiny kitchens that make food from sunlight!',
        visualKind: 'plant-part',
        visualData: { highlight: 'leaf' },
      },
      {
        id: 'pp-3',
        prompt: 'Which tall part carries water from the roots up to the leaves?',
        options: ['Stem', 'Petal', 'Seed', 'Pebble'],
        correctAnswer: 'Stem',
        explanation: 'The stem stands tall and carries water like a straw.',
        visualKind: 'plant-part',
        visualData: { highlight: 'stem' },
      },
      {
        id: 'pp-4',
        prompt: 'Which colourful part of a plant attracts bees and butterflies?',
        options: ['Flower', 'Root', 'Rock', 'Twig'],
        correctAnswer: 'Flower',
        explanation: 'Flowers bloom in bright colours and help make new seeds.',
        visualKind: 'plant-part',
        visualData: { highlight: 'flower' },
      },
      {
        id: 'pp-5',
        emoji: '🌱',
        prompt: 'Which one of these is a LIVING thing that grows and needs water?',
        options: ['A green plant', 'A plastic toy', 'A wooden chair', 'A shiny pebble'],
        correctAnswer: 'A green plant',
        explanation: 'Plants, animals, and people are living things because they grow and need water.',
      },
    ],
    hi: [
      {
        id: 'pp-1',
        prompt: 'पौधे का कौन-सा भाग मिट्टी के नीचे रहकर पानी सोखता है?',
        options: ['जड़', 'फूल', 'पत्ती', 'फल'],
        correctAnswer: 'जड़',
        explanation: 'जड़ें पौधे को सहारा देती हैं और मिट्टी से पानी सोखती हैं।',
        visualKind: 'plant-part',
        visualData: { highlight: 'roots' },
      },
      {
        id: 'pp-2',
        prompt: 'पौधे का कौन-सा हरा भाग धूप से भोजन बनाता है?',
        options: ['जड़', 'पत्ती', 'मिट्टी', 'पत्थर'],
        correctAnswer: 'पत्ती',
        explanation: 'हरी पत्तियाँ सूरज की रोशनी से पौधे का भोजन बनाती हैं।',
        visualKind: 'plant-part',
        visualData: { highlight: 'leaf' },
      },
      {
        id: 'pp-3',
        prompt: 'कौन-सा भाग जड़ों से पानी ऊपर पत्तियों तक पहुँचाता है?',
        options: ['तना', 'पंखुड़ी', 'बीज', 'कंकड़'],
        correctAnswer: 'तना',
        explanation: 'तना पौधे को सीधा रखता है और पानी ऊपर ले जाता है।',
        visualKind: 'plant-part',
        visualData: { highlight: 'stem' },
      },
      {
        id: 'pp-4',
        prompt: 'पौधे का कौन-सा रंगीन भाग तितलियों और मधुमक्खियों को बुलाता है?',
        options: ['फूल', 'जड़', 'चट्टान', 'सूखी लकड़ी'],
        correctAnswer: 'फूल',
        explanation: 'सुंदर फूलों से नए बीज और फल बनते हैं।',
        visualKind: 'plant-part',
        visualData: { highlight: 'flower' },
      },
      {
        id: 'pp-5',
        emoji: '🌱',
        prompt: 'इनमें से कौन-सी सजीव (Living) वस्तु है जो बढ़ती है?',
        options: ['हरा पौधा', 'प्लास्टिक का खिलौना', 'लकड़ी की कुर्सी', 'चिकना पत्थर'],
        correctAnswer: 'हरा पौधा',
        explanation: 'पौधे, जानवर और मनुष्य सजीव हैं क्योंकि वे बढ़ते हैं।',
      },
    ],
    as: [
      {
        id: 'pp-1',
        prompt: 'উদ্ভিদৰ কোনটো অংশই মাটিৰ তলত থাকি পানী শুহি লয়?',
        options: ['শিপা', 'ফুল', 'পাত', 'ফল'],
        correctAnswer: 'শিপা',
        explanation: 'শিপাই গছক মাটিত ধৰি ৰাখে আৰু পানী শুহি লয়।',
        visualKind: 'plant-part',
        visualData: { highlight: 'roots' },
      },
      {
        id: 'pp-2',
        prompt: 'উদ্ভিদৰ কোনটো সেউজীয়া অংশই ৰ’দৰ সহায়ত খাদ্য তৈয়াৰ কৰে?',
        options: ['শিপা', 'পাত', 'মাটি', 'শিল'],
        correctAnswer: 'পাত',
        explanation: 'সেউজীয়া পাতবোৰে সূৰ্যৰ পোহৰত উদ্ভিদৰ খাদ্য বনায়।',
        visualKind: 'plant-part',
        visualData: { highlight: 'leaf' },
      },
      {
        id: 'pp-3',
        prompt: 'কোনটো অংশই শিপাৰ পৰা পাতলৈ পানী কঢ়িয়াই নিয়ে?',
        options: ['কাণ্ড', 'পাহি', 'গুটি', 'শিলগুটি'],
        correctAnswer: 'কাণ্ড',
        explanation: 'কাণ্ডই গছজোপাক থিয় কৰি ৰাখে আৰু পানী ওপৰলৈ নিয়ে।',
        visualKind: 'plant-part',
        visualData: { highlight: 'stem' },
      },
      {
        id: 'pp-4',
        prompt: 'উদ্ভিদৰ কোনটো ৰঙীন অংশই পখিলা আৰু মৌমাখিক আকৰ্ষণ কৰে?',
        options: ['ফুল', 'শিপা', 'শিল', 'শুকান ডাল'],
        correctAnswer: 'ফুল',
        explanation: 'ফুলৰ পৰা পাছলৈ নতুন গুটি আৰু ফল হয়।',
        visualKind: 'plant-part',
        visualData: { highlight: 'flower' },
      },
      {
        id: 'pp-5',
        emoji: '🌱',
        prompt: 'তলৰ কোনটো জীৱ (Living thing) যি বাঢ়িব পাৰে?',
        options: ['এজোপা সেউজীয়া গছ', 'প্লাষ্টিকৰ পুতলা', 'কাঠৰ চকী', 'এটুকুৰা শিল'],
        correctAnswer: 'এজোপা সেউজীয়া গছ',
        explanation: 'গছ, প্ৰাণী আৰু মানুহ জীৱ — কাৰণ সিহঁত বাঢ়ে আৰু পানীৰ প্ৰয়োজন হয়।',
      },
    ],
  };
  return bank[lang];
}

export function getPatternTrainQuestions(lang: Language): GenericQuizItem[] {
  const promptText: Record<Language, string> = {
    en: 'What comes next in the Pattern Train?',
    hi: 'पैटर्न ट्रेन के खाली डिब्बे में अगला चित्र कौन-सा होगा?',
    as: 'আৰ্হিৰ ৰে’লগাড়ীৰ খালী ডবাত পৰৱৰ্তী ছবিখন কি হ’ব?',
  };
  const bank = [
    { seq: ['🍎', '🍌', '🍎', '🍌', '🍎'], next: '🍌', options: ['🍌', '🍎', '🍇', '⭐'] },
    { seq: ['⭐', '🌙', '⭐', '🌙', '⭐'], next: '🌙', options: ['☀️', '🌙', '⭐', '☁️'] },
    { seq: ['🔴', '🔴', '🔵', '🔴', '🔴'], next: '🔵', options: ['🔴', '🟢', '🔵', '🟡'] },
    { seq: ['🔺', '🟦', '🟡', '🔺', '🟦'], next: '🟡', options: ['🔺', '🟦', '🟡', '🟣'] },
    { seq: ['🌻', '🦋', '🦋', '🌻', '🦋'], next: '🦋', options: ['🌻', '🦋', '🌿', '🐝'] },
    { seq: ['🐘', '🦊', '🐰', '🐘', '🦊'], next: '🐰', options: ['🐘', '🦊', '🐰', '🦉'] },
  ];
  return bank.map((b, i) => ({
    id: `pat-${i}`,
    prompt: promptText[lang],
    options: b.options,
    correctAnswer: b.next,
    explanation: `${b.seq.join(' ')} → ${b.next}`,
    visualKind: 'pattern',
    visualData: { sequence: b.seq },
  }));
}

export function getColourMixingQuestions(lang: Language): GenericQuizItem[] {
  const promptText: Record<Language, string> = {
    en: 'What new colour do we get when we mix these two paints?',
    hi: 'इन दोनों रंगों को मिलाने पर कौन-सा नया रंग बनता है?',
    as: 'এই দুটা ৰং মিহলালে কি নতুন ৰং সৃষ্টি হয়?',
  };
  const colourNames: Record<
    Language,
    Record<'red' | 'yellow' | 'blue' | 'white' | 'orange' | 'green' | 'purple' | 'pink' | 'skyblue', string>
  > = {
    en: {
      red: 'Red',
      yellow: 'Yellow',
      blue: 'Blue',
      white: 'White',
      orange: 'Orange',
      green: 'Green',
      purple: 'Purple',
      pink: 'Pink',
      skyblue: 'Light Blue',
    },
    hi: {
      red: 'लाल',
      yellow: 'पीला',
      blue: 'नीला',
      white: 'सफ़ेद',
      orange: 'नारंगी',
      green: 'हरा',
      purple: 'बैंगनी',
      pink: 'गुलाबी',
      skyblue: 'हल्का नीला',
    },
    as: {
      red: 'ৰঙা',
      yellow: 'হালধীয়া',
      blue: 'নীলা',
      white: 'বগা',
      orange: 'কমলা',
      green: 'সেউজীয়া',
      purple: 'বেঙুনীয়া',
      pink: 'গুলপীয়া',
      skyblue: 'পাতল নীলা',
    },
  };
  const recipes: {
    c1: 'red' | 'yellow' | 'blue';
    hex1: string;
    c2: 'yellow' | 'blue' | 'white';
    hex2: string;
    result: 'orange' | 'green' | 'purple' | 'pink' | 'skyblue';
    resultHex: string;
    distractors: ('orange' | 'green' | 'purple' | 'pink' | 'skyblue')[];
  }[] = [
    {
      c1: 'red',
      hex1: '#EF4444',
      c2: 'yellow',
      hex2: '#FACC15',
      result: 'orange',
      resultHex: '#F97316',
      distractors: ['green', 'purple', 'pink'],
    },
    {
      c1: 'blue',
      hex1: '#3B82F6',
      c2: 'yellow',
      hex2: '#FACC15',
      result: 'green',
      resultHex: '#22C55E',
      distractors: ['orange', 'purple', 'pink'],
    },
    {
      c1: 'red',
      hex1: '#EF4444',
      c2: 'blue',
      hex2: '#3B82F6',
      result: 'purple',
      resultHex: '#A855F7',
      distractors: ['green', 'orange', 'skyblue'],
    },
    {
      c1: 'red',
      hex1: '#EF4444',
      c2: 'white',
      hex2: '#F8FAFC',
      result: 'pink',
      resultHex: '#F472B6',
      distractors: ['green', 'orange', 'purple'],
    },
    {
      c1: 'blue',
      hex1: '#2563EB',
      c2: 'white',
      hex2: '#F8FAFC',
      result: 'skyblue',
      resultHex: '#7DD3FC',
      distractors: ['orange', 'green', 'pink'],
    },
  ];
  return recipes.map((r, i) => {
    const names = colourNames[lang];
    const opts = [names[r.result], ...r.distractors.map((d) => names[d])];
    const shift = i % 4;
    return {
      id: `mix-${i}`,
      prompt: promptText[lang],
      options: [...opts.slice(shift), ...opts.slice(0, shift)],
      correctAnswer: names[r.result],
      explanation: `${names[r.c1]} + ${names[r.c2]} = ${names[r.result]}`,
      visualKind: 'colour-mix',
      visualData: {
        hex1: r.hex1,
        label1: names[r.c1],
        hex2: r.hex2,
        label2: names[r.c2],
        resultHex: r.resultHex,
      },
    };
  });
}

// --- 4x4 PICTURE SUDOKU LOGIC ---
export const MINI_SUDOKU_PUZZLES: MiniSudokuPuzzle[] = [
  {
    id: 'sudoku-1',
    symbols: [
      { id: 'apple', emoji: '🍎', label: { en: 'Apple', hi: 'सेब', as: 'আপেল' } },
      { id: 'star', emoji: '⭐', label: { en: 'Star', hi: 'तारा', as: 'তৰা' } },
      { id: 'duck', emoji: '🦆', label: { en: 'Duck', hi: 'बत्तख', as: 'হাঁহ' } },
      { id: 'leaf', emoji: '🌿', label: { en: 'Leaf', hi: 'पत्ती', as: 'পাত' } },
    ],
    initialGrid: [
      ['apple', 'star', null, 'leaf'],
      ['duck', null, 'apple', 'star'],
      ['star', 'apple', 'leaf', null],
      [null, 'leaf', 'star', 'apple'],
    ],
    solutionGrid: [
      ['apple', 'star', 'duck', 'leaf'],
      ['duck', 'leaf', 'apple', 'star'],
      ['star', 'apple', 'leaf', 'duck'],
      ['leaf', 'duck', 'star', 'apple'],
    ],
  },
  {
    id: 'sudoku-2',
    symbols: [
      { id: 'fox', emoji: '🦊', label: { en: 'Fox', hi: 'लोमड़ी', as: 'শিয়াল' } },
      { id: 'owl', emoji: '🦉', label: { en: 'Owl', hi: 'उल्लू', as: 'ফেঁচা' } },
      { id: 'sun', emoji: '☀️', label: { en: 'Sun', hi: 'सूरज', as: 'বেলি' } },
      { id: 'flower', emoji: '🌺', label: { en: 'Flower', hi: 'फूल', as: 'ফুল' } },
    ],
    initialGrid: [
      ['fox', null, 'sun', 'flower'],
      ['sun', 'flower', null, 'owl'],
      [null, 'fox', 'flower', 'sun'],
      ['flower', 'sun', 'owl', null],
    ],
    solutionGrid: [
      ['fox', 'owl', 'sun', 'flower'],
      ['sun', 'flower', 'fox', 'owl'],
      ['owl', 'fox', 'flower', 'sun'],
      ['flower', 'sun', 'owl', 'fox'],
    ],
  },
];

// Fix sudoku-1 row 3 so every row AND every column has 4 unique symbols!
// Let's double check sudoku-1 columns:
// Col 0: apple, duck, star, leaf (4 unique!)
// Col 1: star, leaf, apple, duck (4 unique!)
// Col 2: duck, apple, leaf, star (4 unique!)
// Col 3: leaf, star, duck, apple (4 unique!)
// Wait — check initialGrid[3]: [null, 'leaf', 'star', 'apple'] -> col 1 had 'leaf' while solutionGrid[3][1] is 'duck'!
// Let's fix initialGrid[3] immediately right here so it strictly matches solutionGrid[3]!
MINI_SUDOKU_PUZZLES[0].initialGrid = [
  ['apple', 'star', null, 'leaf'],
  ['duck', null, 'apple', 'star'],
  ['star', 'apple', 'leaf', null],
  [null, 'duck', 'star', 'apple'],
];

export function isMiniSudokuSolved(grid: (string | null)[][]): boolean {
  if (grid.length !== 4) return false;
  for (let r = 0; r < 4; r += 1) {
    if (grid[r].length !== 4) return false;
    const rowSet = new Set(grid[r]);
    if (rowSet.has(null) || rowSet.size !== 4) return false;
  }
  for (let c = 0; c < 4; c += 1) {
    const colSet = new Set([grid[0][c], grid[1][c], grid[2][c], grid[3][c]]);
    if (colSet.has(null) || colSet.size !== 4) return false;
  }
  return true;
}

// --- 5x5 GARDEN MAZE LOGIC ---
export const GARDEN_MAZE_LEVELS: MazeLevel[] = [
  {
    id: 'maze-1',
    title: {
      en: 'Sunny Meadow Path',
      hi: 'धूप वाला बगीचा',
      as: 'ৰ’দৰ বাগিচাৰ পথ',
    },
    rows: 5,
    cols: 5,
    start: { r: 0, c: 0 },
    goal: { r: 4, c: 4 },
    walls: [
      { r: 0, c: 2 },
      { r: 1, c: 0 },
      { r: 1, c: 2 },
      { r: 2, c: 2 },
      { r: 2, c: 4 },
      { r: 3, c: 1 },
      { r: 3, c: 3 },
      { r: 4, c: 1 },
    ],
  },
  {
    id: 'maze-2',
    title: {
      en: 'Berry Bush Garden',
      hi: 'बेरी झाड़ी का रास्ता',
      as: 'বেৰী জোপোহাৰ পথ',
    },
    rows: 5,
    cols: 5,
    start: { r: 4, c: 0 },
    goal: { r: 0, c: 4 },
    walls: [
      { r: 0, c: 1 },
      { r: 1, c: 1 },
      { r: 1, c: 3 },
      { r: 2, c: 3 },
      { r: 3, c: 0 },
      { r: 3, c: 2 },
      { r: 4, c: 2 },
    ],
  },
];

export function tryMoveInMaze(
  level: MazeLevel,
  pos: { r: number; c: number },
  dir: 'up' | 'down' | 'left' | 'right'
): { next: { r: number; c: number }; moved: boolean; reachedGoal: boolean } {
  const delta =
    dir === 'up'
      ? { dr: -1, dc: 0 }
      : dir === 'down'
      ? { dr: 1, dc: 0 }
      : dir === 'left'
      ? { dr: 0, dc: -1 }
      : { dr: 0, dc: 1 };
  const nr = pos.r + delta.dr;
  const nc = pos.c + delta.dc;

  const outOfBounds = nr < 0 || nr >= level.rows || nc < 0 || nc >= level.cols;
  const hitWall = level.walls.some((w) => w.r === nr && w.c === nc);
  if (outOfBounds || hitWall) {
    return { next: pos, moved: false, reachedGoal: false };
  }
  const next = { r: nr, c: nc };
  return {
    next,
    moved: true,
    reachedGoal: nr === level.goal.r && nc === level.goal.c,
  };
}
