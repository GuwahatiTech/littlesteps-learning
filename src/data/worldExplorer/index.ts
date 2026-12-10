import {
  WorldActivityType,
  WorldAgeLevel,
  WorldCategoryId,
  WorldCategoryMeta,
  WorldLanguageText,
  WorldLearningItem,
} from '../../types/worldExplorer';
import { WORLD_CATEGORIES, WORLD_TOTAL_ITEMS_COUNT } from './categoriesMeta';
import { FRUITS_VEGETABLES_ITEMS } from './fruitsVegetablesData';
import { INSECTS_ITEMS } from './insectsData';
import { SEASONS_WEATHER_ITEMS } from './seasonsWeatherData';
import { OPPOSITES_ITEMS } from './oppositesData';
import { ANIMALS_ITEMS } from './animalsData';
import { THINGS_AT_HOME_ITEMS } from './thingsAtHomeData';
import { TRANSPORT_ITEMS } from './transportData';

export { WORLD_CATEGORIES, WORLD_TOTAL_ITEMS_COUNT };

export const WORLD_ITEMS_BY_CATEGORY: Record<WorldCategoryId, WorldLearningItem[]> = {
  'fruits-vegetables': FRUITS_VEGETABLES_ITEMS,
  insects: INSECTS_ITEMS,
  'seasons-weather': SEASONS_WEATHER_ITEMS,
  opposites: OPPOSITES_ITEMS,
  animals: ANIMALS_ITEMS,
  'things-at-home': THINGS_AT_HOME_ITEMS,
  transport: TRANSPORT_ITEMS,
};

export const ALL_WORLD_ITEMS: WorldLearningItem[] = [
  ...FRUITS_VEGETABLES_ITEMS,
  ...INSECTS_ITEMS,
  ...SEASONS_WEATHER_ITEMS,
  ...OPPOSITES_ITEMS,
  ...ANIMALS_ITEMS,
  ...THINGS_AT_HOME_ITEMS,
  ...TRANSPORT_ITEMS,
];

export interface WorldActivityMeta {
  type: WorldActivityType;
  emoji: string;
  title: WorldLanguageText;
  shortDesc: WorldLanguageText;
  recommendedAges: WorldAgeLevel[];
}

export const WORLD_ACTIVITY_LIST: WorldActivityMeta[] = [
  {
    type: 'flashcards',
    emoji: '🃏',
    title: {
      en: 'Picture Flashcards',
      hi: 'चित्र फ्लैशकार्ड',
      as: 'ছবিৰ ফ্লেছকাৰ্ড',
      bn: 'ছবির ফ্ল্যাশকার্ড',
    },
    shortDesc: {
      en: 'Flip colourful cards and listen to words in 4 languages.',
      hi: 'रंगीन कार्ड पलटें और शब्दों का उच्चारण सुनें।',
      as: 'ৰঙীন কাৰ্ড লুটিয়াই চাৰি ভাষাত উচ্চাৰণ শুনক।',
      bn: 'রঙিন কার্ড উল্টে চার ভাষায় উচ্চারণ শোনো।',
    },
    recommendedAges: ['4-5', '5-6', '7-8'],
  },
  {
    type: 'listen-identify',
    emoji: '🎧',
    title: {
      en: 'Listen & Identify',
      hi: 'सुनो और पहचानो',
      as: 'শুনি চিনাক্ত কৰা',
      bn: 'শোনো ও চেনো',
    },
    shortDesc: {
      en: 'Hear the spoken word and tap the matching picture.',
      hi: 'बोला गया शब्द सुनें और सही चित्र चुनें।',
      as: 'শব্দটো শুনি সঠিক ছবিখনত টিপক।',
      bn: 'বলা শব্দটি শুনে সঠিক ছবিটিতে ট্যাপ করো।',
    },
    recommendedAges: ['4-5', '5-6'],
  },
  {
    type: 'match-word',
    emoji: '🔤',
    title: {
      en: 'Match Picture to Word',
      hi: 'चित्र से शब्द मिलाएँ',
      as: 'ছবিৰ সৈতে শব্দ মিলোৱা',
      bn: 'ছবির সঙ্গে শব্দ মেলানো',
    },
    shortDesc: {
      en: 'Look at the picture and pick its correct name.',
      hi: 'चित्र देखें और उसका सही नाम चुनें।',
      as: 'ছবিখন চাই ইয়াৰ শুদ্ধ নামটো বাছি লওক।',
      bn: 'ছবি দেখে এর সঠিক নামটি বেছে নাও।',
    },
    recommendedAges: ['4-5', '5-6', '7-8'],
  },
  {
    type: 'find-picture',
    emoji: '🔍',
    title: {
      en: 'Find the Correct Picture',
      hi: 'सही चित्र खोजें',
      as: 'সঠিক ছবিখন বিচাৰি উলিওৱা',
      bn: 'সঠিক ছবিটি খোঁজো',
    },
    shortDesc: {
      en: 'Read the clue and tap the right picture card.',
      hi: 'संकेत पढ़ें और सही चित्र पर टैप करें।',
      as: 'ইংগিত পঢ়ি শুদ্ধ ছবিখনত টিপক।',
      bn: 'ইঙ্গিত পড়ে সঠিক ছবির কার্ডটি বেছে নাও।',
    },
    recommendedAges: ['4-5', '5-6'],
  },
  {
    type: 'sorting',
    emoji: '🧺',
    title: {
      en: 'Drag & Sort Challenge',
      hi: 'खींचो और छाँटो',
      as: 'টানি নি শ্ৰেণীবদ্ধ কৰা',
      bn: 'টেনে সাজানো ও বাছাই',
    },
    shortDesc: {
      en: 'Drag or tap cards into the matching basket.',
      hi: 'कार्ड को सही टोकरी में खींचें या टैप करके रखें।',
      as: 'কাৰ্ডবোৰ টানি বা টিপি সঠিক খৰাহীত থওক।',
      bn: 'কার্ডগুলো টেনে বা ট্যাপ করে সঠিক ঝুড়িতে রাখো।',
    },
    recommendedAges: ['5-6', '7-8'],
  },
  {
    type: 'memory',
    emoji: '🧠',
    title: {
      en: 'Memory Matching',
      hi: 'मेमोरी मिलान खेल',
      as: 'স্মৃতিশক্তিৰ মিলোৱা খেল',
      bn: 'মেমোরি ম্যাচিং খেলা',
    },
    shortDesc: {
      en: 'Flip two cards at a time to find matching pairs.',
      hi: 'एक बार में दो कार्ड पलटें और जोड़े मिलाएँ।',
      as: 'এবাৰত দুখন কাৰ্ড লুটিয়াই এযোৰা বিচাৰক।',
      bn: 'একবারে দুটি কার্ড উল্টে জোড়া মেলাও।',
    },
    recommendedAges: ['4-5', '5-6', '7-8'],
  },
  {
    type: 'odd-one-out',
    emoji: '✨',
    title: {
      en: 'Odd One Out',
      hi: 'अलग कौन है?',
      as: 'বেলেগ কোনটো?',
      bn: 'ভিন্ন কোনটি?',
    },
    shortDesc: {
      en: 'Spot the one picture that belongs to a different group.',
      hi: 'उस एक चित्र को पहचानें जो बाकी समूह से अलग है।',
      as: 'বাকীবোৰতকৈ বেলেগ গোটৰ ছবিখন চিনাক্ত কৰক।',
      bn: 'বাকিদের চেয়ে আলাদা দলের ছবিটি খুঁজে বের করো।',
    },
    recommendedAges: ['5-6', '7-8'],
  },
  {
    type: 'quiz',
    emoji: '❓',
    title: {
      en: 'Smart Explorer Quiz',
      hi: 'मजेदार क्विज',
      as: 'জ্ঞানৰ কুইজ',
      bn: 'মজার কুইজ',
    },
    shortDesc: {
      en: 'Answer age-matched questions about facts, sounds and safety.',
      hi: 'आयु के अनुसार तथ्य, आवाज और सुरक्षा के सवाल हल करें।',
      as: 'বয়স অনুসৰি তথ্য, শব্দ আৰু সুৰক্ষাৰ প্ৰশ্নৰ উত্তৰ দিয়ক।',
      bn: 'বয়স অনুযায়ী তথ্য, ডাক ও নিরাপত্তার প্রশ্নের উত্তর দাও।',
    },
    recommendedAges: ['5-6', '7-8'],
  },
  {
    type: 'puzzle',
    emoji: '🧩',
    title: {
      en: 'Picture Tile Puzzle',
      hi: 'चित्र पहेली',
      as: 'ছবিৰ সাঁথৰ পাজল',
      bn: 'ছবির টাইল পাজল',
    },
    shortDesc: {
      en: 'Swap the colourful tiles to complete the explorer scene!',
      hi: 'चित्र पूरा करने के लिए रंगीन टुकड़ों को सही जगह पर रखें!',
      as: 'ৰঙীন টুকুৰাবোৰ সলনি কৰি ছবিখন সম্পূৰ্ণ কৰক!',
      bn: 'রঙিন টাইলগুলো অদলবদল করে ছবিটি সম্পূর্ণ করো!',
    },
    recommendedAges: ['4-5', '5-6', '7-8'],
  },
  {
    type: 'revision-test',
    emoji: '🏅',
    title: {
      en: 'Mini Revision Test',
      hi: 'छोटा अभ्यास टेस्ट',
      as: 'সৰু পুনৰীক্ষণ পৰীক্ষা',
      bn: 'ছোট্ট অনুশীলন পরীক্ষা',
    },
    shortDesc: {
      en: 'A joyful mixed check-up with encouraging stars—retry anytime!',
      hi: 'सितारों के साथ मजेदार अभ्यास—कभी भी फिर से खेलें!',
      as: 'তৰা আৰু উৎসাহৰ সৈতে মজাৰ অনুশীলন—যিকোনো সময়তে পুনৰ খেলক!',
      bn: 'তারার পুরস্কারসহ মজার অনুশীলন—যতবার খুশি আবার খেলো!',
    },
    recommendedAges: ['5-6', '7-8'],
  },
];

export const AGE_LEVEL_META: Record<
  WorldAgeLevel,
  { label: WorldLanguageText; focus: WorldLanguageText }
> = {
  '4-5': {
    label: { en: 'Ages 4–5', hi: '4–5 वर्ष', as: '৪–৫ বছৰ', bn: '৪–৫ বছর' },
    focus: {
      en: 'Picture recognition & gentle matching',
      hi: 'चित्र पहचान और आसान मिलान',
      as: 'ছবি চিনাক্তকৰণ আৰু সহজ মিলোৱা',
      bn: 'ছবি চেনা ও সহজ মেলানো',
    },
  },
  '5-6': {
    label: { en: 'Ages 5–6', hi: '5–6 वर्ष', as: '৫–৬ বছৰ', bn: '৫–৬ বছর' },
    focus: {
      en: 'Naming, sorting & sound identification',
      hi: 'नाम सीखना, छाँटना और पहचान',
      as: 'নাম শিকা, শ্ৰেণীবিভাগ আৰু চিনাক্তকৰণ',
      bn: 'নাম শেখা, বাছাই ও চেনা',
    },
  },
  '7-8': {
    label: { en: 'Ages 7–8', hi: '7–8 वर्ष', as: '৭–৮ বছৰ', bn: '৭–৮ বছর' },
    focus: {
      en: 'Quizzes, comparisons, facts & safety',
      hi: 'क्विज, तुलना, तथ्य और सुरक्षा',
      as: 'কুইজ, তুলনা, তথ্য আৰু সুৰক্ষা',
      bn: 'কুইজ, তুলনা, তথ্য ও নিরাপত্তা',
    },
  },
};

export function getCategoryMeta(categoryId: WorldCategoryId): WorldCategoryMeta {
  return WORLD_CATEGORIES.find((cat) => cat.id === categoryId) || WORLD_CATEGORIES[0];
}

export function getCategoryItems(categoryId: WorldCategoryId): WorldLearningItem[] {
  return WORLD_ITEMS_BY_CATEGORY[categoryId] || [];
}
