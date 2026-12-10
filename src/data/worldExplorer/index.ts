import {
  WorldActivityType,
  WorldAgeLevel,
  WorldCategoryId,
  WorldCategoryMeta,
  WorldLanguageText,
  WorldLearningItem,
} from '../../types/worldExplorer';
import { FRUITS_VEGETABLES_ITEMS } from './fruitsVegetablesData';
import { INSECTS_ITEMS } from './insectsData';
import { SEASONS_WEATHER_ITEMS } from './seasonsWeatherData';
import { OPPOSITES_ITEMS } from './oppositesData';
import { ANIMALS_ITEMS } from './animalsData';
import { THINGS_AT_HOME_ITEMS } from './thingsAtHomeData';
import { TRANSPORT_ITEMS } from './transportData';

export const WORLD_CATEGORIES: WorldCategoryMeta[] = [
  {
    id: 'fruits-vegetables',
    title: {
      en: 'Fruits & Vegetables',
      hi: 'फल और सब्जियाँ',
      as: 'ফল-মূল আৰু শাক-পাচলি',
      bn: 'ফল ও শাকসবজি',
    },
    shortTitle: {
      en: 'Fruits & Veggies',
      hi: 'फल व सब्जियाँ',
      as: 'ফল আৰু পাচলি',
      bn: 'ফল ও সবজি',
    },
    description: {
      en: 'Explore 42 fruits and 42 vegetables with colours, shapes, sorting and tasty facts.',
      hi: '42 फलों और 42 सब्जियों के रंग, आकार और मजेदार तथ्य जानें।',
      as: '৪২টা ফল আৰু ৪২টা পাচলিৰ ৰং, আকৃতি আৰু আমোদজনক তথ্য শিকক।',
      bn: '৪২টি ফল ও ৪২টি সবজির রঙ, আকার, বাছাই ও মজার তথ্য জানো।',
    },
    badgeEmoji: '🥭',
    bgClass: 'bg-amber-50/90',
    borderClass: 'border-amber-200',
    accentHex: '#F59E0B',
    subgroups: [
      {
        id: 'fruit',
        emoji: '🍓',
        label: { en: 'Fruits', hi: 'फल', as: 'ফল-মূল', bn: 'ফল' },
      },
      {
        id: 'vegetable',
        emoji: '🥕',
        label: { en: 'Vegetables', hi: 'सब्जियाँ', as: 'শাক-পাচলি', bn: 'শাকসবজি' },
      },
    ],
  },
  {
    id: 'insects',
    title: {
      en: 'Insects & Small Creatures',
      hi: 'कीट और छोटे जीव',
      as: 'পোক-পতংগ আৰু সৰু জীৱ',
      bn: 'পোকামাকড় ও ছোট জীব',
    },
    shortTitle: {
      en: 'Insects',
      hi: 'कीट-पतंगे',
      as: 'পোক-পতংগ',
      bn: 'পোকামাকড়',
    },
    description: {
      en: 'Discover 28 insects, body parts, habitats, life cycles and helpful vs harmful roles.',
      hi: '28 कीटों के शरीर के अंग, आवास, जीवन चक्र और उपयोगी-हानिकारक भूमिका जानें।',
      as: '২৮টা পোক-পতংগৰ অংগ, বাসস্থান, জীৱন চক্ৰ আৰু উপকাৰী-অপকাৰী দিশ শিকক।',
      bn: '২৮টি পোকামাকড়ের অঙ্গ, বাসস্থান, জীবনচক্র ও উপকারী-ক্ষতিকর দিক জানো।',
    },
    badgeEmoji: '🦋',
    bgClass: 'bg-emerald-50/90',
    borderClass: 'border-emerald-200',
    accentHex: '#10B981',
    subgroups: [
      {
        id: 'helpful',
        emoji: '🐝',
        label: { en: 'Helpful Insects', hi: 'उपयोगी कीट', as: 'উপকাৰী পোক', bn: 'উপকারী পোকা' },
      },
      {
        id: 'harmful',
        emoji: '🦟',
        label: { en: 'Harmful Insects', hi: 'हानिकारक कीट', as: 'অপকাৰী পোক', bn: 'ক্ষতিকর পোকা' },
      },
    ],
  },
  {
    id: 'seasons-weather',
    title: {
      en: 'Seasons & Weather',
      hi: 'ऋतुएँ और मौसम',
      as: 'ঋতু আৰু বতৰ',
      bn: 'ঋতু ও আবহাওয়া',
    },
    shortTitle: {
      en: 'Seasons & Weather',
      hi: 'ऋतु और मौसम',
      as: 'ঋতু আৰু বতৰ',
      bn: 'ঋতু ও আবহাওয়া',
    },
    description: {
      en: 'Learn all 6 Indian seasons, 4 international seasons, 10 weather types, clothing and nature.',
      hi: 'भारत की 6 ऋतुएँ, 4 अंतरराष्ट्रीय मौसम, कपड़े, गतिविधियाँ और प्रकृति के बदलाव जानें।',
      as: 'ভাৰতৰ ৬টা ঋতু, ৪টা আন্তৰ্জাতিক ঋতু, ১০বিধ বতৰ আৰু সাজপাৰৰ কথা শিকক।',
      bn: 'ভারতের ৬টি ঋতু, ৪টি আন্তর্জাতিক ঋতু, ১০টি আবহাওয়া, পোশাক ও প্রকৃতি জানো।',
    },
    badgeEmoji: '🌈',
    bgClass: 'bg-sky-50/90',
    borderClass: 'border-sky-200',
    accentHex: '#0EA5E9',
    subgroups: [
      {
        id: 'indian-season',
        emoji: '🌸',
        label: { en: '6 Indian Seasons', hi: '6 भारतीय ऋतुएँ', as: '৬টা ভাৰতীয় ঋতু', bn: '৬টি ভারতীয় ঋতু' },
      },
      {
        id: 'international-season',
        emoji: '🍁',
        label: { en: '4 Global Seasons', hi: '4 वैश्विक मौसम', as: '৪টা বিশ্ব ঋতু', bn: '৪টি আন্তর্জাতিক ঋতু' },
      },
      {
        id: 'weather',
        emoji: '🌦️',
        label: { en: 'Weather Types', hi: 'मौसम के प्रकार', as: 'বতৰৰ প্ৰকাৰ', bn: 'আবহাওয়ার ধরন' },
      },
    ],
  },
  {
    id: 'opposites',
    title: {
      en: 'Opposites',
      hi: 'विलोम शब्द',
      as: 'বিপৰীত শব্দ',
      bn: 'বিপরীত শব্দ',
    },
    shortTitle: {
      en: 'Opposites',
      hi: 'विलोम शब्द',
      as: 'বিপৰীত শব্দ',
      bn: 'বিপরীত শব্দ',
    },
    description: {
      en: 'Explore 56 opposite word pairs like Big/Small and Hot/Cold with picture matching.',
      hi: 'बड़ा-छोटा और गरम-ठंडा जैसे 56 विलोम शब्द जोड़े और मजेदार मिलान खेलें।',
      as: 'ডাঙৰ-সৰু আৰু গৰম-ঠাণ্ডাৰ দৰে ৫৬টা বিপৰীত শব্দৰ যোৰ আৰু খেল শিকক।',
      bn: 'বড়-ছোট ও গরম-ঠান্ডার মতো ৫৬টি বিপরীত শব্দের জোড়া ও ছবি মেলানো শেখো।',
    },
    badgeEmoji: '⚖️',
    bgClass: 'bg-violet-50/90',
    borderClass: 'border-violet-200',
    accentHex: '#8B5CF6',
    subgroups: [
      {
        id: 'size-shape',
        emoji: '📏',
        label: { en: 'Size & Amount', hi: 'आकार और मात्रा', as: 'আকাৰ আৰু পৰিমাণ', bn: 'আকার ও পরিমাণ' },
      },
      {
        id: 'nature-time',
        emoji: '☀️',
        label: { en: 'Nature & Time', hi: 'प्रकृति और समय', as: 'প্ৰকৃতি আৰু সময়', bn: 'প্রকৃতি ও সময়' },
      },
      {
        id: 'feelings-action',
        emoji: '😊',
        label: { en: 'Feelings & Actions', hi: 'भाव और क्रिया', as: 'ভাৱ আৰু ক্ৰিয়া', bn: 'অনুভূতি ও কাজ' },
      },
      {
        id: 'position-quality',
        emoji: '⬆️',
        label: { en: 'Place & Quality', hi: 'दिशा और गुण', as: 'দিশ আৰু গুণ', bn: 'অবস্থান ও গুণ' },
      },
    ],
  },
  {
    id: 'animals',
    title: {
      en: 'Domestic & Wild Animals',
      hi: 'पालतू और जंगली जानवर',
      as: 'ঘৰচীয়া আৰু বনৰীয়া প্ৰাণী',
      bn: 'গৃহপালিত ও বন্য প্রাণী',
    },
    shortTitle: {
      en: 'Animals',
      hi: 'जानवर',
      as: 'প্ৰাণী জগত',
      bn: 'প্রাণীজগৎ',
    },
    description: {
      en: 'Meet 36 domestic, pet, farm, wild, bird and water animals with sounds, homes and babies.',
      hi: '36 पालतू, खेत, जंगली, पक्षी और जलीय जीवों की आवाज, घर और बच्चों के नाम सीखें।',
      as: '৩৬টা ঘৰচীয়া, পোহনীয়া, বনৰীয়া, চৰাই আৰু জলচৰ প্ৰাণীৰ মাত, বাহ আৰু পোৱালি শিকক।',
      bn: '৩৬টি গৃহপালিত, পোষা, খামার, বন্য, পাখি ও জলজ প্রাণীর ডাক, বাসা ও ছানা জানো।',
    },
    badgeEmoji: '🦁',
    bgClass: 'bg-orange-50/90',
    borderClass: 'border-orange-200',
    accentHex: '#EA580C',
    subgroups: [
      { id: 'domestic', emoji: '🐄', label: { en: 'Domestic', hi: 'पालतू', as: 'ঘৰচীয়া', bn: 'গৃহপালিত' } },
      { id: 'pet', emoji: '🐶', label: { en: 'Pets', hi: 'प्यारे पालतू', as: 'পোহনীয়া', bn: 'পোষা প্রাণী' } },
      { id: 'farm', emoji: '🐔', label: { en: 'Farm', hi: 'खेत के पशु', as: 'পামৰ প্ৰাণী', bn: 'খামারের প্রাণী' } },
      { id: 'wild', emoji: '🐯', label: { en: 'Wild', hi: 'जंगली', as: 'বনৰীয়া', bn: 'বন্য প্রাণী' } },
      { id: 'birds', emoji: '🦚', label: { en: 'Birds', hi: 'पक्षी', as: 'চৰাই', bn: 'পাখি' } },
      { id: 'water', emoji: '🐬', label: { en: 'Water', hi: 'जलीय जीव', as: 'জলচৰ', bn: 'জলজ প্রাণী' } },
    ],
  },
  {
    id: 'things-at-home',
    title: {
      en: 'Things at Home',
      hi: 'घर की वस्तुएँ',
      as: 'ঘৰৰ বস্তুবোৰ',
      bn: 'বাড়ির জিনিসপত্র',
    },
    shortTitle: {
      en: 'Things at Home',
      hi: 'घर की चीजें',
      as: 'ঘৰৰ বস্তু',
      bn: 'বাড়ির জিনিস',
    },
    description: {
      en: 'Explore 35 objects across 7 rooms with everyday uses and essential child safety tips.',
      hi: '7 कमरों की 35 वस्तुओं के उपयोग और बच्चों के लिए जरूरी घरेलू सुरक्षा नियम सीखें।',
      as: '৭টা কোঠাৰ ৩৫বিধ বস্তুৰ ব্যৱহাৰ আৰু শিশুৰ বাবে জৰুৰী ঘৰুৱা সুৰক্ষা নিয়ম শিকক।',
      bn: '৭টি ঘরের ৩৫টি জিনিসের ব্যবহার এবং শিশুদের জন্য জরুরি বাড়ির নিরাপত্তার নিয়ম জানো।',
    },
    badgeEmoji: '🏡',
    bgClass: 'bg-rose-50/90',
    borderClass: 'border-rose-200',
    accentHex: '#E11D48',
    subgroups: [
      { id: 'living-room', emoji: '🛋️', label: { en: 'Living Room', hi: 'लिविंग रूम', as: 'বহা কোঠা', bn: 'বসার ঘর' } },
      { id: 'bedroom', emoji: '🛏️', label: { en: 'Bedroom', hi: 'बेडरूम', as: 'শোৱা কোঠা', bn: 'শোবার ঘর' } },
      { id: 'kitchen', emoji: '🍲', label: { en: 'Kitchen', hi: 'रसोईघर', as: 'পাকঘৰ', bn: 'রান্নাঘর' } },
      { id: 'bathroom', emoji: '🧼', label: { en: 'Bathroom', hi: 'बाथरूम', as: 'স্নানাগাৰ', bn: 'বাথরুম' } },
      { id: 'dining-room', emoji: '🍽️', label: { en: 'Dining Room', hi: 'डाइनिंग रूम', as: 'খোৱা কোঠা', bn: 'খাওয়ার ঘর' } },
      { id: 'study-room', emoji: '📚', label: { en: 'Study Room', hi: 'अध्ययन कक्ष', as: 'পঢ়া কোঠা', bn: 'পড়ার ঘর' } },
      { id: 'garden', emoji: '🪴', label: { en: 'Garden', hi: 'बगीचा', as: 'বাগিচা', bn: 'বাগান' } },
    ],
  },
  {
    id: 'transport',
    title: {
      en: 'Transport & Travel',
      hi: 'यातायात के साधन',
      as: 'যাতায়াতৰ বাহন',
      bn: 'যানবাহন ও যাতায়াত',
    },
    shortTitle: {
      en: 'Transport',
      hi: 'यातायात',
      as: 'যাতায়াত',
      bn: 'যানবাহন',
    },
    description: {
      en: 'Discover 28 land, water, air, space, public, personal and emergency vehicles with road safety.',
      hi: 'थल, जल, वायु, अंतरिक्ष, सार्वजनिक और आपातकालीन 28 वाहनों व सड़क सुरक्षा को जानें।',
      as: 'স্থল, জল, বায়ু, মহাকাশ, ৰাজহুৱা আৰু জৰুৰীকালীন ২৮বিধ বাহন আৰু পথ সুৰক্ষা শিকক।',
      bn: 'স্থল, জল, আকাশ, মহাকাশ, গণপরিবহন ও জরুরি ২৮টি যানবাহন এবং সড়ক নিরাপত্তা জানো।',
    },
    badgeEmoji: '🚀',
    bgClass: 'bg-teal-50/90',
    borderClass: 'border-teal-200',
    accentHex: '#0D9488',
    subgroups: [
      { id: 'land', emoji: '🚚', label: { en: 'Land', hi: 'थल परिवहन', as: 'স্থলপথ', bn: 'স্থলপথ' } },
      { id: 'water', emoji: '🚢', label: { en: 'Water', hi: 'जल परिवहन', as: 'জলপথ', bn: 'জলপথ' } },
      { id: 'air', emoji: '✈️', label: { en: 'Air', hi: 'वायु परिवहन', as: 'আকাশপথ', bn: 'আকাশপথ' } },
      { id: 'space', emoji: '🚀', label: { en: 'Space', hi: 'अंतरिक्ष यान', as: 'মহাকাশ যান', bn: 'মহাকাশ যান' } },
      { id: 'public', emoji: '🚌', label: { en: 'Public', hi: 'सार्वजनिक', as: 'ৰাজহুৱা', bn: 'গণপরিবহন' } },
      { id: 'personal', emoji: '🚲', label: { en: 'Personal', hi: 'निजी वाहन', as: 'ব্যক্তিগত', bn: 'ব্যক্তিগত' } },
      { id: 'emergency', emoji: '🚑', label: { en: 'Emergency', hi: 'आपातकालीन', as: 'জৰুৰীকালীন', bn: 'জরুরি যান' } },
    ],
  },
];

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
