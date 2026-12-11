import {
  WorldActivityType,
  WorldAgeLevel,
  WorldCategoryId,
  WorldCategoryMeta,
  WorldLanguageText,
  WorldLearningItem,
} from '../../types/worldExplorer';
import {
  WORLD_CATEGORIES,
  WORLD_TOTAL_ACTIVITIES_COUNT,
  WORLD_TOTAL_ITEMS_COUNT,
} from './categoriesMeta';
import { FRUITS_VEGETABLES_ITEMS } from './fruitsVegetablesData';
import { INSECTS_ITEMS } from './insectsData';
import { SEASONS_WEATHER_ITEMS } from './seasonsWeatherData';
import { OPPOSITES_ITEMS } from './oppositesData';
import { ANIMALS_ITEMS } from './animalsData';
import { THINGS_AT_HOME_ITEMS } from './thingsAtHomeData';
import { TRANSPORT_ITEMS } from './transportData';

export { WORLD_CATEGORIES, WORLD_TOTAL_ACTIVITIES_COUNT, WORLD_TOTAL_ITEMS_COUNT };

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
  instructions: WorldLanguageText;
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
    instructions: {
      en: 'Tap the card to flip for fun facts, tap Listen to hear the word, and use Next to explore.',
      hi: 'तथ्य देखने के लिए कार्ड पर टैप करें, सुनें दबाकर उच्चारण सुनें और आगे बढ़ें।',
      as: 'তথ্য চাবলৈ কাৰ্ডত টিপক, শুনক বুটামত টিপি উচ্চাৰণ শুনক আৰু আগবাঢ়ক।',
      bn: 'তথ্য দেখতে কার্ডে ট্যাপ করো, শোনো চেপে উচ্চারণ শোনো এবং পরের কার্ডে যাও।',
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
    instructions: {
      en: 'Tap Listen to hear the name (or read the word shown), then pick the matching picture card.',
      hi: 'नाम सुनने के लिए सुनें पर टैप करें (या लिखा शब्द पढ़ें), फिर सही चित्र चुनें।',
      as: 'নাম শুনিবলৈ শুনক বুটামত টিপক (বা লিখা শব্দটো পঢ়ক), তাৰ পাছত শুদ্ধ ছবিখন বাছক।',
      bn: 'নাম শুনতে শোনো বোতামে ট্যাপ করো (অথবা লেখা শব্দটি পড়ো), তারপর সঠিক ছবিটি বেছে নাও।',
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
    instructions: {
      en: 'Look closely at the picture at the top and choose the matching word below.',
      hi: 'ऊपर दिए चित्र को ध्यान से देखें और नीचे से उसका सही शब्द चुनें।',
      as: 'ওপৰৰ ছবিখন ভালকৈ চাওক আৰু তলৰ পৰা সঠিক শব্দটো বাছি লওক।',
      bn: 'ওপরের ছবিটি মন দিয়ে দেখো এবং নিচে থেকে সঠিক শব্দটি বেছে নাও।',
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
    instructions: {
      en: 'Read or listen to the target name, then tap the picture card that matches it.',
      hi: 'दिया गया नाम पढ़ें या सुनें, फिर उससे मिलने वाले चित्र पर टैप करें।',
      as: 'দিয়া নামটো পঢ়ক বা শুনক, তাৰ পাছত মিল থকা ছবিখনত টিপক।',
      bn: 'দেওয়া নামটি পড়ো বা শোনো, তারপর মিল থাকা ছবির কার্ডে ট্যাপ করো।',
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
    instructions: {
      en: 'Tap any card below and then tap the matching basket (or drag and drop it inside).',
      hi: 'नीचे किसी भी कार्ड पर टैप करें और फिर सही टोकरी चुनें (या खींचकर रखें)।',
      as: 'তলৰ যিকোনো কাৰ্ডত টিপি সঠিক খৰাহীখনত টিপক (বা টানি থওক)।',
      bn: 'নিচের যেকোনো কার্ডে ট্যাপ করে সঠিক ঝুড়িতে ট্যাপ করো (অথবা টেনে রাখো)।',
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
    instructions: {
      en: 'Flip two hidden cards at a time and remember their spots to match every pair!',
      hi: 'एक बार में दो कार्ड पलटें और उनकी जगह याद रखकर सभी जोड़े मिलाएँ!',
      as: 'এবাৰত দুখন কাৰ্ড লুটিয়াই ঠাই মনত ৰাখি সকলো যোৰা মিলাওক!',
      bn: 'একবারে দুটি কার্ড উল্টে জায়গা মনে রেখে সব জোড়া মিলিয়ে ফেলো!',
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
    instructions: {
      en: 'Three pictures share the same group. Spot and tap the one picture that does not belong!',
      hi: 'तीन चित्र एक ही समूह के हैं। उस एक चित्र पर टैप करें जो अलग है!',
      as: 'তিনিখন ছবি একেটা গোটৰ। যিখন ছবি বেলেগ গোটৰ, সেইখনত টিপক!',
      bn: 'তিনটি ছবি একই দলের। যে একটি ছবি আলাদা দলের, সেটিতে ট্যাপ করো!',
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
    instructions: {
      en: 'Read or listen to each clue carefully and choose the best answer without rushing!',
      hi: 'हर संकेत को ध्यान से पढ़ें या सुनें और बिना जल्दी किए सही उत्तर चुनें!',
      as: 'প্ৰতিটো ইংগিত মন দি পঢ়ক বা শুনক আৰু লাহে-ধীৰে শুদ্ধ উত্তৰ বাছক!',
      bn: 'প্রতিটি ইঙ্গিত মন দিয়ে পড়ো বা শোনো এবং ধীরস্থিরভাবে সঠিক উত্তরটি বেছে নাও!',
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
    instructions: {
      en: 'Tap any two tiles to swap their places until all numbered tiles sit in order from #1 onward.',
      hi: 'किन्हीं दो टुकड़ों पर टैप करके उनकी जगह बदलें जब तक सभी संख्याएँ क्रम में न आ जाएँ।',
      as: 'যিকোনো দুটা টুকুৰাত টিপি ঠাই সলনি কৰক যেতিয়ালৈকে সকলোবোৰ সঠিক ক্ৰমত নহয়।',
      bn: 'যেকোনো দুটি টাইলে ট্যাপ করে অদলবদল করো যতক্ষণ না সব সংখ্যা সঠিক ক্রমে বসে।',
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
    instructions: {
      en: 'Try a fun mix of picture matching, word finding and quick clues—collect up to 3 stars!',
      hi: 'चित्र मिलान, शब्द खोज और संकेतों का मजेदार अभ्यास करें और 3 सितारे जीतें!',
      as: 'ছবি মিলোৱা, শব্দ বিচৰা আৰু ইংগিতৰ মজাৰ অনুশীলন কৰি ৩টা তৰা জিকক!',
      bn: 'ছবি মেলানো, শব্দ খোঁজা ও মজার ইঙ্গিতের অনুশীলন করে ৩টি তারা জিতে নাও!',
    },
    recommendedAges: ['5-6', '7-8'],
  },
  // ==================== PHASE 2B BATCH 6: 5 NEW INTERACTIVE ACTIVITIES ====================
  {
    type: 'sound-clue',
    emoji: '🔊',
    title: {
      en: 'Listen & Choose (Sound Clue)',
      hi: 'सुनो और चुनो (ध्वनि संकेत)',
      as: 'শুনি বাছনি কৰা (শব্দৰ ইংগিত)',
      bn: 'শোনো ও বেছে নাও (শব্দের ইঙ্গিত)',
    },
    shortDesc: {
      en: 'Hear a sound or spoken riddle clue (with readable text fallback) and pick the right picture!',
      hi: 'आवाज या बोला गया संकेत सुनें (पाठ संकेत के साथ) और सही चित्र चुनें!',
      as: 'শব্দ বা কথিত ইংগিত শুনক (লিখিত ইংগিতৰ সৈতে) আৰু সঠিক ছবিখন বাছক!',
      bn: 'ডাক বা বলা ইঙ্গিত শোনো (লেখা ইঙ্গিতসহ) এবং সঠিক ছবিটি বেছে নাও!',
    },
    instructions: {
      en: 'Tap Play Sound Clue to hear a chime and spoken hint—or read the clue box—then tap the matching picture!',
      hi: 'ध्वनि संकेत सुनने के लिए बटन दबाएँ या लिखा संकेत पढ़ें, फिर सही चित्र पर टैप करें!',
      as: 'শব্দৰ ইংগিত শুনিবলৈ বুটামত টিপক বা লিখা ইংগিত পঢ়ক, তাৰ পাছত শুদ্ধ ছবিখনত টিপক!',
      bn: 'শব্দের ইঙ্গিত শুনতে বোতামে ট্যাপ করো বা লেখা ইঙ্গিত পড়ো, তারপর সঠিক ছবিটি বেছে নাও!',
    },
    recommendedAges: ['4-5', '5-6', '7-8'],
  },
  {
    type: 'picture-sequence',
    emoji: '🪜',
    title: {
      en: 'Picture Sequence Story',
      hi: 'चित्र क्रम कहानी',
      as: 'ছবিৰ ক্ৰম সাধু',
      bn: 'ছবির ক্রম গল্প',
    },
    shortDesc: {
      en: 'Arrange story pictures in logical order—like plant growth, life cycles or daily routines!',
      hi: 'पौधे के बढ़ने, जीवन चक्र या दिनचर्या के चित्रों को सही क्रम में सजाएँ!',
      as: 'গছ গজা, জীৱন চক্ৰ বা নিত্যকৰ্মৰ ছবিবোৰ যুক্তিসংগত ক্ৰমত সজাওক!',
      bn: 'গাছ বড় হওয়া, জীবনচক্র বা দৈনন্দিন কাজের ছবিগুলো সঠিক ক্রমে সাজাও!',
    },
    instructions: {
      en: 'Tap picture cards in order from Step 1 to the final step, then tap Check Order!',
      hi: 'पहले चरण से आखिरी चरण तक चित्रों पर क्रम से टैप करें, फिर क्रम जाँचें!',
      as: 'প্ৰথম স্তৰৰ পৰা শেষ স্তৰলৈ ছবিবোৰত ক্ৰমে টিপক, তাৰ পাছত ক্ৰম পৰীক্ষা কৰক!',
      bn: 'প্রথম ধাপ থেকে শেষ ধাপ পর্যন্ত ছবিগুলোতে ক্রমানুসারে ট্যাপ করো, তারপর ক্রম যাচাই করো!',
    },
    recommendedAges: ['4-5', '5-6', '7-8'],
  },
  {
    type: 'build-word',
    emoji: '🧱',
    title: {
      en: 'Build the Word',
      hi: 'शब्द बनाओ',
      as: 'শব্দ গঢ়া',
      bn: 'শব্দ বানাও',
    },
    shortDesc: {
      en: 'Arrange scrambled letters or syllables to spell the pictured word in your language!',
      hi: 'चित्र देखकर बिखरे अक्षरों को सही क्रम में जोड़कर शब्द बनाएँ!',
      as: 'ছবি চাই সিঁচৰতি আখৰবোৰ সঠিক ক্ৰমত সজাই শব্দটো গঠন কৰক!',
      bn: 'ছবি দেখে এলোমেলো অক্ষরগুলো সঠিক ক্রমে সাজিয়ে শব্দটি তৈরি করো!',
    },
    instructions: {
      en: 'Look at the picture and tap the letter tiles in order to build the word. Need a hand? Tap Hint for one tile!',
      hi: 'चित्र देखें और शब्द बनाने के लिए अक्षर टाइल्स पर क्रम से टैप करें। मदद के लिए संकेत दबाएँ!',
      as: 'ছবিখন চাই শব্দটো গঢ়িবলৈ আখৰৰ টুকুৰাবোৰত ক্ৰমে টিপক। সহায় লাগিলে ইংগিত বুটাম টিপক!',
      bn: 'ছবি দেখে শব্দটি বানাতে অক্ষর টাইলগুলোতে ক্রমানুসারে ট্যাপ করো। সাহায্য চাইলে ইঙ্গিত চাপো!',
    },
    recommendedAges: ['4-5', '5-6', '7-8'],
  },
  {
    type: 'concept-connect',
    emoji: '🔗',
    title: {
      en: 'Concept Connector',
      hi: 'सही संबंध जोड़ो',
      as: 'সম্পৰ্ক মিলোৱা খেল',
      bn: 'সঠিক সম্পর্ক মেলাও',
    },
    shortDesc: {
      en: 'Connect each picture to its matching baby, room, clothing, habitat or opposite!',
      hi: 'प्रत्येक चित्र को उसके सही आवास, कमरे, उपयोग, कपड़े या विलोम से जोड़ें!',
      as: 'প্ৰতিখন ছবিক ইয়াৰ সঠিক বাসস্থান, কোঠা, ব্যৱহাৰ, সাজপাৰ বা বিপৰীত শব্দৰ সৈতে মিলাওক!',
      bn: 'প্রতিটি ছবিকে তার সঠিক বাসস্থান, ঘর, ব্যবহার, পোশাক বা বিপরীত শব্দের সঙ্গে মেলাও!',
    },
    instructions: {
      en: 'Tap one picture on the left, then tap its matching clue card on the right to connect every pair!',
      hi: 'बाईं ओर एक चित्र पर टैप करें, फिर दाईं ओर उसके सही संबंध कार्ड पर टैप करके जोड़ी बनाएँ!',
      as: 'বাঁওফালে এখন ছবিত টিপক, তাৰ পাছত সোঁফালে ইয়াৰ সঠিক ইংগিত কাৰ্ডত টিপি যোৰা মিলাওক!',
      bn: 'বাঁদিকে একটি ছবিতে ট্যাপ করো, তারপর ডানদিকে তার সঠিক সম্পর্কের কার্ডে ট্যাপ করে জোড়া মেলাও!',
    },
    recommendedAges: ['4-5', '5-6', '7-8'],
  },
  {
    type: 'true-false-explorer',
    emoji: '✅',
    title: {
      en: 'True or False Explorer',
      hi: 'सही या गलत खोजकर्ता',
      as: 'শুদ্ধ নে অশুদ্ধ বিচাৰক',
      bn: 'সত্য না মিথ্যা অভিযাত্রী',
    },
    shortDesc: {
      en: 'Read a quick statement about the picture and decide if it is True or False!',
      hi: 'चित्र के बारे में लिखा वाक्य पढ़ें और बताएँ कि यह सही है या गलत!',
      as: 'ছবিখনৰ বিষয়ে লিখা বাক্যটো পঢ়ি শুদ্ধ নে অশুদ্ধ বাছনি কৰক!',
      bn: 'ছবিটি সম্পর্কে লেখা বাক্যটি পড়ে ঠিক করো এটি সত্য নাকি মিথ্যা!',
    },
    instructions: {
      en: 'Look at the picture, read the explorer statement carefully, and tap True or False!',
      hi: 'चित्र देखें, नीचे लिखा कथन ध्यान से पढ़ें और सही या गलत चुनें!',
      as: 'ছবিখন চাওক, তলৰ বাক্যটো মন দি পঢ়ক আৰু শুদ্ধ বা অশুদ্ধত টিপক!',
      bn: 'ছবি দেখো, নিচের বাক্যটি মন দিয়ে পড়ো এবং সত্য বা মিথ্যা বেছে নাও!',
    },
    recommendedAges: ['4-5', '5-6', '7-8'],
  },
];

export const AGE_LEVEL_META: Record<
  WorldAgeLevel,
  { label: WorldLanguageText; focus: WorldLanguageText }
> = {
  '4-5': {
    label: { en: 'Ages 4–5', hi: '4–5 वर्ष', as: '৪–৫ বছৰ', bn: '৪–৫ বছর' },
    focus: {
      en: 'Simple pictures, basic recognition & fewer choices',
      hi: 'आसान चित्र, सरल पहचान और कम विकल्प',
      as: 'সহজ ছবি, প্ৰাথমিক চিনাক্তকৰণ আৰু কম বিকল্প',
      bn: 'সহজ ছবি, প্রাথমিক চেনা ও কম বিকল্প',
    },
  },
  '5-6': {
    label: { en: 'Ages 6–7', hi: '6–7 वर्ष', as: '৬–৭ বছৰ', bn: '৬–৭ বছর' },
    focus: {
      en: 'More choices, basic spelling, grouping & sequencing',
      hi: 'अधिक विकल्प, सरल वर्तनी, समूह और क्रम सीखना',
      as: 'অধিক বিকল্প, সহজ বানান, শ্ৰেণীবিভাগ আৰু ক্ৰম',
      bn: 'বেশি বিকল্প, সহজ বানান, দল ও ক্রম সাজানো',
    },
  },
  '7-8': {
    label: { en: 'Age 8', hi: '8 वर्ष', as: '৮ বছৰ', bn: '৮ বছর' },
    focus: {
      en: 'Challenging vocabulary, reasoning & multi-step tasks',
      hi: 'उन्नत शब्दावली, तर्क, तथ्य और बहु-चरणीय अभ्यास',
      as: 'উন্নত শব্দভাণ্ডাৰ, যুক্তি, তথ্য আৰু বহুস্তৰীয় অনুশীলন',
      bn: 'সমৃদ্ধ শব্দভাণ্ডার, যুক্তি, তথ্য ও বহুধাপ অনুশীলন',
    },
  },
};

export function getCategoryMeta(categoryId: WorldCategoryId): WorldCategoryMeta {
  return WORLD_CATEGORIES.find((cat) => cat.id === categoryId) || WORLD_CATEGORIES[0];
}

export function getCategoryItems(categoryId: WorldCategoryId): WorldLearningItem[] {
  return WORLD_ITEMS_BY_CATEGORY[categoryId] || [];
}
