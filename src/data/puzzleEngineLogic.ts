import { Difficulty, LocalizedText } from '../types/learning';

export type JigsawGridConfig = {
  id: '2x2' | '3x3' | '3x4' | '4x4' | '5x5';
  rows: number;
  cols: number;
  pieceCount: number;
  difficulty: Difficulty;
  label: LocalizedText;
};

export const JIGSAW_CONFIGS: JigsawGridConfig[] = [
  {
    id: '2x2',
    rows: 2,
    cols: 2,
    pieceCount: 4,
    difficulty: 'easy',
    label: { en: '4 Pieces (2×2)', hi: '4 टुकड़े (2×2)', as: '৪ টুকুৰা (2×2)', bn: '৪ টুকরো (2×2)' },
  },
  {
    id: '3x3',
    rows: 3,
    cols: 3,
    pieceCount: 9,
    difficulty: 'medium',
    label: { en: '9 Pieces (3×3)', hi: '9 टुकड़े (3×3)', as: '৯ টুকুৰা (3×3)', bn: '৯ টুকরো (3×3)' },
  },
  {
    id: '3x4',
    rows: 3,
    cols: 4,
    pieceCount: 12,
    difficulty: 'medium',
    label: { en: '12 Pieces (3×4)', hi: '12 टुकड़े (3×4)', as: '১২ টুকুৰা (3×4)', bn: '১২ টুকরো (3×4)' },
  },
  {
    id: '4x4',
    rows: 4,
    cols: 4,
    pieceCount: 16,
    difficulty: 'hard',
    label: { en: '16 Pieces (4×4)', hi: '16 टुकड़े (4×4)', as: '১৬ টুকুৰা (4×4)', bn: '১৬ টুকরো (4×4)' },
  },
  {
    id: '5x5',
    rows: 5,
    cols: 5,
    pieceCount: 25,
    difficulty: 'hard',
    label: { en: '25 Pieces (5×5)', hi: '25 टुकड़े (5×5)', as: '২৫ টুকুৰা (5×5)', bn: '২৫ টুকরো (5×5)' },
  },
];

export type JigsawArtworkId = 'elephant-meadow' | 'owl-forest' | 'sailboat-river' | 'sunflower-garden';

export const JIGSAW_ARTWORKS: {
  id: JigsawArtworkId;
  emoji: string;
  title: LocalizedText;
}[] = [
  {
    id: 'elephant-meadow',
    emoji: '🐘',
    title: { en: 'Baby Elephant Meadow', hi: 'नन्हे हाथी का मैदान', as: 'পোৱালি হাতীৰ পথাৰ', bn: 'ছোট্ট হাতির সবুজ মাঠ' },
  },
  {
    id: 'owl-forest',
    emoji: '🦉',
    title: { en: 'Wise Owl Forest', hi: 'समझदार उल्लू का जंगल', as: 'ফেঁচাৰ সেউজীয়া অৰণ্য', bn: 'জ্ঞানী প্যাঁচার অরণ্য' },
  },
  {
    id: 'sailboat-river',
    emoji: '⛵',
    title: { en: 'Sunny River Boat', hi: 'धूप भरी नदी की नाव', as: 'নৈত চলা নাও', bn: 'রোদঝলমলে নদীর নৌকা' },
  },
  {
    id: 'sunflower-garden',
    emoji: '🌻',
    title: { en: 'Sunflower & Butterflies', hi: 'सूरजमुखी और तितलियाँ', as: 'সূৰ্যমুখী আৰু পখিলা', bn: 'সূর্যমুখী ও প্রজাপতি' },
  },
];

/**
 * Creates a deterministic shuffled array of piece indices [0..pieceCount-1]
 * guaranteed not to start in the solved order.
 */
export function createShuffledJigsawPieces(pieceCount: number, seed = 1): number[] {
  const arr = Array.from({ length: pieceCount }, (_, i) => i);
  if (pieceCount <= 1) return arr;

  let state = (seed * 9301 + 49297 + pieceCount * 17) % 233280;
  for (let i = arr.length - 1; i > 0; i -= 1) {
    state = (state * 9301 + 49297) % 233280;
    const j = state % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }

  if (isJigsawSolved(arr)) {
    const tmp = arr[0];
    arr[0] = arr[arr.length - 1];
    arr[arr.length - 1] = tmp;
  }
  return arr;
}

export function swapJigsawPieces(pieces: number[], idxA: number, idxB: number): number[] {
  if (idxA === idxB || idxA < 0 || idxB < 0 || idxA >= pieces.length || idxB >= pieces.length) {
    return pieces;
  }
  const next = [...pieces];
  const tmp = next[idxA];
  next[idxA] = next[idxB];
  next[idxB] = tmp;
  return next;
}

export function isJigsawSolved(pieces: number[]): boolean {
  return pieces.every((val, idx) => val === idx);
}

// =========================================================================
// PROGRESSIVE MAZES (5x5 Easy, 7x7 Medium, 9x9 Hard)
// 0 = Open path, 1 = Hedge wall
// =========================================================================
export interface MazeSpec {
  id: string;
  difficulty: Difficulty;
  title: LocalizedText;
  startEmoji: string;
  goalEmoji: string;
  grid: number[][];
  start: { row: number; col: number };
  goal: { row: number; col: number };
}

export const MAZE_SPECS: MazeSpec[] = [
  {
    id: 'maze-easy-5',
    difficulty: 'easy',
    title: { en: 'Bunny Carrot Garden (5×5)', hi: 'खरगोश और गाजर बगीचा (5×5)', as: 'খৰগোচ আৰু গাজৰ বাগিচা (5×5)', bn: 'খরগোশের গাজর বাগান (5×5)' },
    startEmoji: '🐰',
    goalEmoji: '🥕',
    grid: [
      [0, 0, 1, 0, 0],
      [1, 0, 1, 0, 1],
      [0, 0, 0, 0, 0],
      [0, 1, 1, 1, 0],
      [0, 0, 0, 0, 0],
    ],
    start: { row: 0, col: 0 },
    goal: { row: 4, col: 4 },
  },
  {
    id: 'maze-medium-7',
    difficulty: 'medium',
    title: { en: 'Honeybee Flower Trail (7×7)', hi: 'मधुमक्खी और फूल रास्ता (7×7)', as: 'মৌমাখি আৰু ফুলৰ বাট (7×7)', bn: 'মৌমাছির ফুলের পথ (7×7)' },
    startEmoji: '🐝',
    goalEmoji: '🌻',
    grid: [
      [0, 0, 0, 1, 0, 0, 0],
      [1, 1, 0, 1, 0, 1, 0],
      [0, 0, 0, 0, 0, 1, 0],
      [0, 1, 1, 1, 0, 1, 0],
      [0, 0, 0, 1, 0, 0, 0],
      [1, 1, 0, 1, 1, 1, 0],
      [0, 0, 0, 0, 0, 0, 0],
    ],
    start: { row: 0, col: 0 },
    goal: { row: 6, col: 6 },
  },
  {
    id: 'maze-hard-9',
    difficulty: 'hard',
    title: { en: 'Little Elephant River Path (9×9)', hi: 'नन्हे हाथी का नदी रास्ता (9×9)', as: 'হাতী পোৱালিৰ নৈৰ বাট (9×9)', bn: 'ছোট্ট হাতির নদীর পথ (9×9)' },
    startEmoji: '🐘',
    goalEmoji: '🌊',
    grid: [
      [0, 0, 1, 0, 0, 0, 1, 0, 0],
      [1, 0, 1, 0, 1, 0, 1, 0, 1],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 1, 1, 1, 1, 1, 1, 1, 0],
      [0, 0, 0, 0, 0, 0, 0, 1, 0],
      [1, 1, 1, 0, 1, 1, 0, 1, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0],
      [0, 1, 1, 1, 1, 0, 1, 1, 0],
      [0, 0, 0, 0, 0, 0, 1, 0, 0],
    ],
    start: { row: 0, col: 0 },
    goal: { row: 8, col: 8 },
  },
];

export function canMoveInMaze(
  grid: number[][],
  row: number,
  col: number
): boolean {
  if (row < 0 || col < 0 || row >= grid.length) return false;
  if (col >= (grid[row]?.length ?? 0)) return false;
  return grid[row][col] === 0;
}

// =========================================================================
// CONNECT-THE-DOTS PATHS (Easy 1-10, Medium 1-16, Hard A-Z subset/full)
// =========================================================================
export interface ConnectDotsPuzzle {
  id: string;
  difficulty: Difficulty;
  title: LocalizedText;
  revealEmoji: string;
  fillHex: string;
  points: { x: number; y: number; label: string }[];
}

export const CONNECT_DOTS_PUZZLES: ConnectDotsPuzzle[] = [
  {
    id: 'dots-star-10',
    difficulty: 'easy',
    title: { en: 'Twinkling Star (1–10)', hi: 'चमकता तारा (1–10)', as: 'জিলিকা তৰা (১–১০)', bn: 'মিটমিটে তারা (১–১০)' },
    revealEmoji: '⭐',
    fillHex: '#FEF08A',
    points: [
      { x: 200, y: 36, label: '1' },
      { x: 242, y: 120, label: '2' },
      { x: 336, y: 132, label: '3' },
      { x: 268, y: 196, label: '4' },
      { x: 284, y: 286, label: '5' },
      { x: 200, y: 242, label: '6' },
      { x: 116, y: 286, label: '7' },
      { x: 132, y: 196, label: '8' },
      { x: 64, y: 132, label: '9' },
      { x: 158, y: 120, label: '10' },
    ],
  },
  {
    id: 'dots-boat-12',
    difficulty: 'medium',
    title: { en: 'River Sailboat (1–12)', hi: 'नदी की नाव (1–12)', as: 'নৈৰ নাও (১–১২)', bn: 'নদীর পালতোলা নৌকা (১–১২)' },
    revealEmoji: '⛵',
    fillHex: '#BAE6FD',
    points: [
      { x: 200, y: 40, label: '1' },
      { x: 265, y: 105, label: '2' },
      { x: 300, y: 178, label: '3' },
      { x: 200, y: 178, label: '4' },
      { x: 200, y: 205, label: '5' },
      { x: 325, y: 205, label: '6' },
      { x: 295, y: 268, label: '7' },
      { x: 200, y: 278, label: '8' },
      { x: 105, y: 268, label: '9' },
      { x: 75, y: 205, label: '10' },
      { x: 182, y: 205, label: '11' },
      { x: 115, y: 165, label: '12' },
    ],
  },
  {
    id: 'dots-house-az',
    difficulty: 'hard',
    title: { en: 'Happy Cottage (A–L)', hi: 'प्यारा घर (A–L)', as: 'ধুনীয়া ঘৰ (A–L)', bn: 'সুন্দর কুটির (A–L)' },
    revealEmoji: '🏠',
    fillHex: '#FED7AA',
    points: [
      { x: 200, y: 42, label: 'A' },
      { x: 270, y: 92, label: 'B' },
      { x: 332, y: 142, label: 'C' },
      { x: 295, y: 142, label: 'D' },
      { x: 295, y: 210, label: 'E' },
      { x: 295, y: 274, label: 'F' },
      { x: 228, y: 274, label: 'G' },
      { x: 172, y: 274, label: 'H' },
      { x: 105, y: 274, label: 'I' },
      { x: 105, y: 210, label: 'J' },
      { x: 105, y: 142, label: 'K' },
      { x: 68, y: 142, label: 'L' },
    ],
  },
];

// =========================================================================
// PICTURE STORY ORDERING
// =========================================================================
export interface StoryOrderPuzzle {
  id: string;
  title: LocalizedText;
  steps: { id: string; emoji: string; label: LocalizedText }[];
}

export const STORY_ORDER_PUZZLES: StoryOrderPuzzle[] = [
  {
    id: 'story-plant',
    title: { en: 'How a Plant Grows', hi: 'पौधा कैसे बढ़ता है', as: 'গছ কেনেকৈ বাঢ়ে', bn: 'গাছ কীভাবে বড় হয়' },
    steps: [
      { id: 's1', emoji: '🌰', label: { en: 'Plant a tiny seed', hi: 'बीज बोना', as: 'বীজ ৰোৱা', bn: 'ছোট বীজ বোনা' } },
      { id: 's2', emoji: '💧', label: { en: 'Water & sunshine', hi: 'पानी और धूप देना', as: 'পানী আৰু ৰ’দ দিয়া', bn: 'জল ও সূর্যের আলো দেওয়া' } },
      { id: 's3', emoji: '🌱', label: { en: 'Little sprout pops up', hi: 'नन्हा अंकुर निकलना', as: 'সৰু পুলি গজা', bn: 'ছোট অঙ্কুর বের হওয়া' } },
      { id: 's4', emoji: '🌻', label: { en: 'Tall flower blooms!', hi: 'सुंदर फूल खिलना!', as: 'ধুনীয়া ফুল ফুলা!', bn: 'সুন্দর ফুল ফোটা!' } },
    ],
  },
  {
    id: 'story-butterfly',
    title: { en: 'Butterfly Life Journey', hi: 'तितली की जीवन यात्रा', as: 'পখিলাৰ জীৱন যাত্ৰা', bn: 'প্রজাপতির জীবনযাত্রা' },
    steps: [
      { id: 'b1', emoji: '🥚', label: { en: 'Tiny egg on a leaf', hi: 'पत्ते पर नन्हा अंडा', as: 'পাতত সৰু কণী', bn: 'পাতায় ছোট্ট ডিম' } },
      { id: 'b2', emoji: '🐛', label: { en: 'Hungry caterpillar', hi: 'नन्हा कैटरपिलर', as: 'কেটেলা পোক', bn: 'ক্ষুধার্ত শুঁয়োপোকা' } },
      { id: 'b3', emoji: '🫛', label: { en: 'Cosy cocoon nap', hi: 'कोकून में आराम', as: 'লেটাৰ ভিতৰত জিৰণি', bn: 'গুটির ভেতর ঘুম' } },
      { id: 'b4', emoji: '🦋', label: { en: 'Colourful butterfly flies!', hi: 'रंग-बिरंगी तितली उड़ती है!', as: 'ৰঙীন পখিলা উৰে!', bn: 'রঙিন প্রজাপতি উড়ে বেড়ায়!' } },
    ],
  },
  {
    id: 'story-morning',
    title: { en: 'Sunny Morning Routine', hi: 'सुबह की अच्छी आदतें', as: 'ৰাতিপুৱাৰ ভাল অভ্যাস', bn: 'সকালের ভালো অভ্যাস' },
    steps: [
      { id: 'm1', emoji: '🌅', label: { en: 'Wake up smiling', hi: 'सुबह उठना', as: 'ৰাতিপুৱা উঠা', bn: 'হাসিমুখে ঘুম থেকে ওঠা' } },
      { id: 'm2', emoji: '🪥', label: { en: 'Brush teeth clean', hi: 'दाँत साफ करना', as: 'দাঁত মজা', bn: 'দাঁত পরিষ্কার করে মাজা' } },
      { id: 'm3', emoji: '🥣', label: { en: 'Eat healthy breakfast', hi: 'पौष्टिक नाश्ता करना', as: 'পুষ্টিকৰ জলপান খোৱা', bn: 'পুষ্টিকর সকালের খাবার খাওয়া' } },
      { id: 'm4', emoji: '🎒', label: { en: 'Ready to learn & play!', hi: 'पढ़ने और खेलने के लिए तैयार!', as: 'শিকিবলৈ আৰু খেলিবলৈ সাজু!', bn: 'শেখা ও খেলার জন্য তৈরি!' } },
    ],
  },
];

// =========================================================================
// 4x4 ANIMAL PICTURE SUDOKU (Clean, Validated)
// =========================================================================
export type SudokuSymbol = 'apple' | 'star' | 'duck' | 'leaf';

export interface MiniSudokuPuzzle {
  id: string;
  difficulty: Difficulty;
  title: LocalizedText;
  initialGrid: (SudokuSymbol | null)[][];
  solutionGrid: SudokuSymbol[][];
}

export const MINI_SUDOKU_PUZZLES: MiniSudokuPuzzle[] = [
  {
    id: 'sudoku-easy',
    difficulty: 'easy',
    title: { en: 'Garden Sudoku (Gentle)', hi: 'बगीचा सुडोकू (आसान)', as: 'বাগিচা চুড’কু (সহজ)', bn: 'বাগান সুডোকু (সহজ)' },
    initialGrid: [
      ['apple', 'star', 'duck', null],
      ['duck', null, 'apple', 'star'],
      ['star', 'apple', null, 'duck'],
      ['leaf', 'duck', 'star', 'apple'],
    ],
    solutionGrid: [
      ['apple', 'star', 'duck', 'leaf'],
      ['duck', 'leaf', 'apple', 'star'],
      ['star', 'apple', 'leaf', 'duck'],
      ['leaf', 'duck', 'star', 'apple'],
    ],
  },
  {
    id: 'sudoku-medium',
    difficulty: 'medium',
    title: { en: 'Meadow Sudoku (Medium)', hi: 'मैदान सुडोकू (मध्यम)', as: 'পথাৰ চুড’কু (মধ্যম)', bn: 'মাঠের সুডোকু (মাঝারি)' },
    initialGrid: [
      ['star', null, 'leaf', 'apple'],
      ['leaf', 'apple', null, 'duck'],
      [null, 'duck', 'apple', 'leaf'],
      ['apple', 'leaf', 'duck', null],
    ],
    solutionGrid: [
      ['star', 'duck', 'leaf', 'apple'],
      ['leaf', 'apple', 'star', 'duck'],
      ['duck', 'star', 'apple', 'leaf'],
      ['apple', 'leaf', 'duck', 'star'],
    ],
  },
];

// Fix sudoku-medium column 0 & 1 so every row & column has all 4 unique symbols!
MINI_SUDOKU_PUZZLES[1] = {
  id: 'sudoku-medium',
  difficulty: 'medium',
  title: { en: 'Meadow Sudoku (Medium)', hi: 'मैदान सुडोकू (मध्यम)', as: 'পথাৰ চুড’কু (মধ্যম)', bn: 'মাঠের সুডোকু (মাঝারি)' },
  initialGrid: [
    ['star', null, 'leaf', 'apple'],
    ['leaf', 'apple', null, 'duck'],
    [null, 'leaf', 'apple', 'star'],
    ['apple', 'star', 'duck', null],
  ],
  solutionGrid: [
    ['star', 'duck', 'leaf', 'apple'],
    ['leaf', 'apple', 'star', 'duck'],
    ['duck', 'leaf', 'apple', 'star'],
    ['apple', 'star', 'duck', 'leaf'],
  ],
};
// Wait - verify col 1 of puzzle 1: duck, apple, leaf, star -> ALL 4 UNIQUE!
// Verify col 0: star, leaf, duck, apple -> ALL 4 UNIQUE!
// Verify col 2: leaf, star, apple, duck -> ALL 4 UNIQUE!
// Verify col 3: apple, duck, star, leaf -> ALL 4 UNIQUE!
// Every row has star, duck, leaf, apple -> ALL 4 UNIQUE!

export function isValidSudokuSolution(grid: (SudokuSymbol | null)[][]): boolean {
  if (grid.length !== 4) return false;
  const required: SudokuSymbol[] = ['apple', 'star', 'duck', 'leaf'];
  for (let r = 0; r < 4; r += 1) {
    if (!grid[r] || grid[r].length !== 4) return false;
    const rowSet = new Set(grid[r]);
    if (rowSet.size !== 4 || required.some((s) => !rowSet.has(s))) return false;
  }
  for (let c = 0; c < 4; c += 1) {
    const colSet = new Set([grid[0][c], grid[1][c], grid[2][c], grid[3][c]]);
    if (colSet.size !== 4 || required.some((s) => !colSet.has(s))) return false;
  }
  return true;
}

// =========================================================================
// SIMPLE LOGIC PUZZLES
// =========================================================================
export interface LogicPuzzleQuestion {
  id: string;
  visual: string;
  prompt: LocalizedText;
  options: { id: string; label: LocalizedText; emoji: string }[];
  correctId: string;
  explanation: LocalizedText;
}

export const LOGIC_PUZZLES_BANK: LogicPuzzleQuestion[] = [
  {
    id: 'log-1',
    visual: '🐘  ⚖️  🐰',
    prompt: {
      en: 'An elephant and a rabbit sit on a seesaw. Which one is heavier and goes DOWN?',
      hi: 'सी-सॉ पर हाथी और खरगोश बैठे हैं। कौन भारी है और नीचे जाएगा?',
      as: 'এটা হাতী আৰু এটা খৰগোচ তুলাচনীত বহিছে। কোনটো বেছি গধুৰ?',
      bn: 'একটি হাতি ও একটি খরগোশ সি-স-তে বসেছে। কোনটি বেশি ভারী এবং নিচে নামবে?',
    },
    options: [
      { id: 'elephant', emoji: '🐘', label: { en: 'Elephant', hi: 'हाथी', as: 'হাতী', bn: 'হাতি' } },
      { id: 'rabbit', emoji: '🐰', label: { en: 'Rabbit', hi: 'खरगोश', as: 'খৰগোচ', bn: 'খরগোশ' } },
    ],
    correctId: 'elephant',
    explanation: {
      en: 'An elephant is much heavier than a small rabbit!',
      hi: 'हाथी खरगोश से बहुत भारी होता है।',
      as: 'হাতী খৰগোচতকৈ বহুত গধুৰ!',
      bn: 'হাতি ছোট্ট খরগোশের চেয়ে অনেক বেশি ভারী!',
    },
  },
  {
    id: 'log-2',
    visual: '🌧️  ➡️  ❓',
    prompt: {
      en: 'Dark clouds drop rain outside. What should you carry before stepping out?',
      hi: 'बाहर तेज़ बारिश हो रही है। बाहर जाते समय आप क्या लेकर जाएँगे?',
      as: 'বাহিৰত বৰষুণ দিছে। বাহিৰলৈ যাওঁতে কি লৈ যাব লাগে?',
      bn: 'বাইরে কালো মেঘ থেকে বৃষ্টি পড়ছে। বাইরে বের হওয়ার আগে কী সাথে নেবে?',
    },
    options: [
      { id: 'umbrella', emoji: '☂️', label: { en: 'Umbrella', hi: 'छाता', as: 'ছাতি', bn: 'ছাতা' } },
      { id: 'sunglasses', emoji: '🕶️', label: { en: 'Sunglasses', hi: 'धूप का चश्मा', as: 'ছানগ্লাছ', bn: 'রোদচশমা' } },
      { id: 'kite', emoji: '🪁', label: { en: 'Paper Kite', hi: 'कागज़ की पतंग', as: 'চিলা', bn: 'কাগজের ঘুড়ি' } },
    ],
    correctId: 'umbrella',
    explanation: {
      en: 'An umbrella keeps you dry in the rain.',
      hi: 'छाता हमें बारिश में भीगने से बचाता है।',
      as: 'ছাতিয়ে আমাক বৰষুণত তিতি যোৱাৰ পৰা বচায়।',
      bn: 'ছাতা বৃষ্টিতে আমাদের ভিজতে দেয় না।',
    },
  },
  {
    id: 'log-3',
    visual: '🍎 = 2  |  🍎 + 🍎 = ?',
    prompt: {
      en: 'If one red apple equals 2 stars, how many stars do TWO apples equal?',
      hi: 'अगर 1 सेब = 2 तारे, तो 2 सेब कितने तारों के बराबर होंगे?',
      as: 'যদি ১টা আপেল = ২টা তৰা হয়, তেন্তে ২টা আপেল = কেইটা তৰা?',
      bn: 'যদি একটি লাল আপেল = ২টি তারা হয়, তবে দুটি আপেল সমান কয়টি তারা হবে?',
    },
    options: [
      { id: '3', emoji: '⭐', label: { en: '3 Stars', hi: '3 तारे', as: '৩টা তৰা', bn: '৩টি তারা' } },
      { id: '4', emoji: '✨', label: { en: '4 Stars', hi: '4 तारे', as: '৪টা তৰা', bn: '৪টি তারা' } },
      { id: '6', emoji: '🌟', label: { en: '6 Stars', hi: '6 तारे', as: '৬টা তৰা', bn: '৬টি তারা' } },
    ],
    correctId: '4',
    explanation: {
      en: '2 + 2 = 4 stars! Great logical thinking.',
      hi: '2 + 2 = 4 तारे! शानदार तर्क।',
      as: '২ + ২ = ৪টা তৰা! বৰ ধুনীয়া যুক্তি।',
      bn: '২ + ২ = ৪টি তারা! দারুণ যুক্তিবুদ্ধি।',
    },
  },
  {
    id: 'log-4',
    visual: '🐦  🐟  🐒',
    prompt: {
      en: 'Maya’s pet swims all day in water and has fins. Which pet is Maya’s?',
      hi: 'माया का पालतू पानी में तैरता है और उसके पंख (फिन्स) हैं। वह कौन है?',
      as: 'মায়াৰ পোহনীয়া প্ৰাণীটো পানীত সাঁতোৰে। সেইটো কোনটো প্ৰাণী?',
      bn: 'মায়ার পোষা প্রাণীটি সারাদিন জলে সাঁতার কাটে ও এর পাখনা আছে। সেটি কোনটি?',
    },
    options: [
      { id: 'bird', emoji: '🐦', label: { en: 'Bird', hi: 'चिड़िया', as: 'চৰাই', bn: 'পাখি' } },
      { id: 'fish', emoji: '🐟', label: { en: 'Fish', hi: 'मछली', as: 'মাছ', bn: 'মাছ' } },
      { id: 'monkey', emoji: '🐒', label: { en: 'Monkey', hi: 'बंदर', as: 'বান্দৰ', bn: 'বানর' } },
    ],
    correctId: 'fish',
    explanation: {
      en: 'Only a fish lives and swims all day under water!',
      hi: 'मछली पानी में रहती और तैरती है।',
      as: 'মাছ গোটেই দিন পানীত সাঁতুৰি থাকে!',
      bn: 'শুধু মাছই সারাদিন জলের নিচে থাকে এবং সাঁতার কাটে!',
    },
  },
  {
    id: 'log-5',
    visual: '🌙  ✨  ➡️  ☀️',
    prompt: {
      en: 'After starry night ends, what always arrives next?',
      hi: 'तारों भरी रात के बाद हमेशा क्या आता है?',
      as: 'তৰাভৰা ৰাতি শেষ হ’লে সদায় কি আহে?',
      bn: 'তারায় ভরা রাত শেষ হলে সবসময় এরপর কী আসে?',
    },
    options: [
      { id: 'morning', emoji: '🌅', label: { en: 'Bright Morning', hi: 'चमकती सुबह', as: 'পোহৰ ৰাতিপুৱা', bn: 'উজ্জ্বল সকাল' } },
      { id: 'midnight', emoji: '🦉', label: { en: 'Another Midnight', hi: 'फिर आधी रात', as: 'আকৌ মাজৰাতি', bn: 'আবার মাঝরাত' } },
    ],
    correctId: 'morning',
    explanation: {
      en: 'Morning always follows night as Earth turns toward the Sun.',
      hi: 'रात के बाद हमेशा सुबह होती है।',
      as: 'ৰাতিৰ পাছত সদায় পোহৰ ৰাতিপুৱা আহে।',
      bn: 'পৃথিবী সূর্যের দিকে ঘুরলে রাতের পর সবসময় সকাল আসে।',
    },
  },
];
