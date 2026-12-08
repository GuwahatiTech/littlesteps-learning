import { BadgeId, GameId, LocalizedText, ScoreMap } from '../types/learning';

export interface BadgeMeta {
  id: BadgeId;
  emoji: string;
  pastelBg: string;
  borderClass: string;
  title: LocalizedText;
  description: LocalizedText;
}

export const BADGE_DEFINITIONS: BadgeMeta[] = [
  {
    id: 'first-star',
    emoji: '🌟',
    pastelBg: 'bg-amber-50',
    borderClass: 'border-amber-200',
    title: {
      en: 'First Star',
      hi: 'पहला सितारा',
      as: 'প্ৰথম তৰা',
      bn: 'প্রথম তারা',
    },
    description: {
      en: 'Finish any learning activity',
      hi: 'कोई भी सीखने की गतिविधि पूरी करें',
      as: 'যিকোনো শিকাৰ খেল সম্পূৰ্ণ কৰক',
      bn: 'যেকোনো শেখার খেলা সম্পূর্ণ করো',
    },
  },
  {
    id: 'math-explorer',
    emoji: '🔢',
    pastelBg: 'bg-sky-50',
    borderClass: 'border-sky-200',
    title: {
      en: 'Number Explorer',
      hi: 'संख्या खोजकर्ता',
      as: 'সংখ্যা অন্বেষক',
      bn: 'সংখ্যার অভিযাত্রী',
    },
    description: {
      en: 'Play 2 Number Centre games',
      hi: '2 गणित खेल पूरे करें',
      as: '২টা সংখ্যাৰ খেল সম্পূৰ্ণ কৰক',
      bn: '২টি সংখ্যার খেলা সম্পূর্ণ করো',
    },
  },
  {
    id: 'trilingual-reader',
    emoji: '📚',
    pastelBg: 'bg-violet-50',
    borderClass: 'border-violet-200',
    title: {
      en: 'Language Star',
      hi: 'भाषा सितारा',
      as: 'ভাষা তৰা',
      bn: 'ভাষা তারকা',
    },
    description: {
      en: 'Explore 2 Language activities',
      hi: '2 भाषा गतिविधियाँ पूरी करें',
      as: '২টা ভাষাৰ খেল সম্পূৰ্ণ কৰক',
      bn: '২টি ভাষার খেলা সম্পূর্ণ করো',
    },
  },
  {
    id: 'little-artist',
    emoji: '🎨',
    pastelBg: 'bg-pink-50',
    borderClass: 'border-pink-200',
    title: {
      en: 'Little Artist',
      hi: 'नन्हा कलाकार',
      as: 'কণমানি শিল্পী',
      bn: 'ছোট্ট শিল্পী',
    },
    description: {
      en: 'Create in Drawing Studio or Colouring Book',
      hi: 'चित्रकला स्टूडियो या रंग भरने में भाग लें',
      as: 'চিত্ৰকলা বা ৰং পূৰণত অংশগ্ৰহণ কৰক',
      bn: 'ড্রইং স্টুডিও বা রঙের বইয়ে ছবি আঁকো',
    },
  },
  {
    id: 'puzzle-master',
    emoji: '🧩',
    pastelBg: 'bg-emerald-50',
    borderClass: 'border-emerald-200',
    title: {
      en: 'Puzzle Thinker',
      hi: 'पहेली विजेता',
      as: 'সাঁথৰ বিজয়ী',
      bn: 'ধাঁধার জাদুকর',
    },
    description: {
      en: 'Solve 2 Memory or Puzzle games',
      hi: '2 स्मृति या पहेली खेल हल करें',
      as: '২টা স্মৃতি বা সাঁথৰ সমাধান কৰক',
      bn: '২টি স্মৃতি বা ধাঁধার খেলা সমাধান করো',
    },
  },
  {
    id: 'science-curious',
    emoji: '🌍',
    pastelBg: 'bg-teal-50',
    borderClass: 'border-teal-200',
    title: {
      en: 'Curious Explorer',
      hi: 'जिज्ञासु खोजी',
      as: 'জিজ্ঞাসু অন্বেষক',
      bn: 'কৌতূহলী অভিযাত্রী',
    },
    description: {
      en: 'Explore 2 Visual or Science games',
      hi: '2 विज्ञान या दृश्य खेल पूरे करें',
      as: '২টা বিজ্ঞান বা দৃশ্য খেল সম্পূৰ্ণ কৰক',
      bn: '২টি বিজ্ঞান বা ছবি-ভিত্তিক খেলা সম্পূর্ণ করো',
    },
  },
];

const MATH_GAMES: GameId[] = [
  'number-recognition',
  'math-quiz',
  'counting-explorer',
  'reverse-counting',
  'missing-number',
  'number-ordering',
  'before-after',
  'compare-numbers',
  'skip-counting',
  'clock-and-groups',
];

const LANGUAGE_GAMES: GameId[] = [
  'english-alphabet-lab',
  'hindi-varnamala-lab',
  'assamese-bornamala-lab',
  'bengali-bornamala-lab',
  'alphabet-recognition',
  'word-matching',
  'missing-letters',
  'alphabet-sequencing',
  'phonics-spelling',
  'sentence-builder',
  'matra-swaracihna-quiz',
];

const ART_GAMES: GameId[] = [
  'drawing-studio',
  'colouring-book',
  'connect-the-dots',
  'tracing-studio',
];

const PUZZLE_MEMORY_GAMES: GameId[] = [
  'memory-cards',
  'picture-match',
  'sequence-recall',
  'colour-sequence',
  'missing-object',
  'spot-difference',
  'odd-one-out',
  'shadow-match',
  'pattern-train',
  'visual-recall',
  'jigsaw-puzzle',
  'picture-ordering',
  'path-maze',
  'shape-arrangement',
  'mini-sudoku',
  'logic-puzzles',
];

const VISUAL_SCIENCE_GAMES: GameId[] = [
  'colour-recognition',
  'shape-identification',
  'sizes-directions',
  'fruits-veg-nature',
  'transport-explorer',
  'body-five-senses',
  'general-knowledge',
  'seasons-weather',
  'solar-system',
  'living-plants-habitats',
  'food-nutrition',
  'helpers-safety-habits',
];

/**
 * Always awards at least 1 encouraging star upon finishing any round.
 * 3 stars >= 85%, 2 stars >= 55%, 1 star otherwise.
 */
export function calculateStarsForRound(score: number, total: number): 1 | 2 | 3 {
  if (total <= 0) return 3;
  const ratio = Math.max(0, Math.min(1, score / total));
  if (ratio >= 0.85) return 3;
  if (ratio >= 0.55) return 2;
  return 1;
}

export function getTotalStars(scores: ScoreMap): number {
  return Object.values(scores).reduce((sum, rec) => {
    if (!rec) return sum;
    const stars =
      typeof rec.bestStars === 'number'
        ? rec.bestStars
        : calculateStarsForRound(rec.bestScore, rec.totalQuestions);
    return sum + stars;
  }, 0);
}

export function getUnlockedBadges(scores: ScoreMap): BadgeId[] {
  const playedIds = Object.keys(scores).filter((k) => {
    const rec = scores[k as GameId];
    return rec && rec.plays > 0;
  }) as GameId[];

  const badges: BadgeId[] = [];
  if (playedIds.length >= 1) badges.push('first-star');

  const countIn = (group: GameId[]) =>
    playedIds.filter((id) => group.includes(id)).length;

  if (countIn(MATH_GAMES) >= 2) badges.push('math-explorer');
  if (countIn(LANGUAGE_GAMES) >= 2) badges.push('trilingual-reader');
  if (countIn(ART_GAMES) >= 1) badges.push('little-artist');
  if (countIn(PUZZLE_MEMORY_GAMES) >= 2) badges.push('puzzle-master');
  if (countIn(VISUAL_SCIENCE_GAMES) >= 2) badges.push('science-curious');

  return badges;
}
