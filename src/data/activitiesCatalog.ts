import {
  ActivityContentKind,
  AgeBand,
  CategoryId,
  GameId,
  LearningCentreId,
  LocalizedText,
} from '../types/learning';
import { NEW_GAMES_CATALOG } from './newGamesBank';
import { BATCH1_GAMES_CATALOG } from './batch1GamesBank';
import { BATCH2_GAMES_CATALOG } from './batch2GamesBank';
import { BATCH3_GAMES_CATALOG } from './batch3GamesBank';
import { NEW_ACTIVITIES_CATALOG } from './newActivitiesBank';
import { FUN_ACTIVITIES_50_CATALOG } from './funActivities50Bank';

export interface ActivityCatalogItem {
  id: GameId;
  centre: LearningCentreId;
  categories: CategoryId[];
  ages: AgeBand[];
  emoji: string;
  pastelBg: string;
  borderClass: string;
  isExisting?: boolean;
  isAdaptive?: boolean;
  contentKind?: ActivityContentKind;
  title: LocalizedText;
  shortDesc: LocalizedText;
  instruction: LocalizedText;
  categoryLabel: LocalizedText;
  ageRange: LocalizedText;
}

export interface LearningCentreMeta {
  id: LearningCentreId;
  emoji: string;
  pastelBg: string;
  borderClass: string;
  title: LocalizedText;
  subtitle: LocalizedText;
}

export const LEARNING_CENTRES: LearningCentreMeta[] = [
  {
    id: 'drawing-studio',
    emoji: '🎨',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    title: { en: 'Drawing Studio', hi: 'चित्रकला स्टूडियो', as: 'চিত্ৰকলা ষ্টুডিঅ’', bn: 'চিত্রকলা স্টুডিও' },
    subtitle: {
      en: 'Freehand canvas, colouring book, connect-the-dots & guided tracing',
      hi: 'फ्रीहैंड ड्रॉइंग, रंग भरना, बिंदु मिलाना और अक्षर ट्रेसिंग',
      as: 'মুক্ত চিত্ৰকলা, ৰং পূৰণ, বিন্দু সংযোগ আৰু আখৰ অনুশীলন',
      bn: 'মুক্ত আঁকা, রং করা, বিন্দু মেলানো ও অক্ষর অনুশীলন',
    },
  },
  {
    id: 'memory-brain',
    emoji: '🧠',
    pastelBg: 'bg-[#FFE4E6]',
    borderClass: 'border-rose-200',
    title: { en: 'Memory & Brain', hi: 'स्मृति और मस्तिष्क', as: 'স্মৃতি আৰু মগজুৰ খেল', bn: 'স্মৃতি ও মগজের খেলা' },
    subtitle: {
      en: 'Animal & picture memory, sequences, spot the difference, shadows & recall',
      hi: 'चित्र स्मृति, क्रम याद रखें, अंतर खोजें, परछाई और पैटर्न',
      as: 'ছবিৰ স্মৃতি, ক্ৰম মনত ৰখা, পাৰ্থক্য বিচৰা, ছাঁ মিলোৱা আৰু আৰ্হি',
      bn: 'ছবির স্মৃতি, ক্রম মনে রাখা, পার্থক্য খোঁজা, ছায়া মেলানো ও প্যাটার্ন',
    },
  },
  {
    id: 'puzzle-centre',
    emoji: '🧩',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    title: { en: 'Puzzle Centre', hi: 'पहेली केंद्र', as: 'সাঁথৰ কেন্দ্ৰ', bn: 'ধাঁধা কেন্দ্র' },
    subtitle: {
      en: '4–25 piece jigsaws, mazes, story ordering, shapes & logic puzzles',
      hi: '4–25 टुकड़ों के जिग्सॉ, भूलभुलैया, कहानी क्रम और तर्क पहेलियाँ',
      as: '৪–২৫ টুকুৰাৰ জিগছ’, গোলকধাঁধা, কাহিনী ক্ৰম আৰু যুক্তি সাঁথৰ',
      bn: '৪–২৫ টুকরোর জিগস, গোলকধাঁধা, গল্প সাজানো ও যুক্তির ধাঁধা',
    },
  },
  {
    id: 'number-centre',
    emoji: '🔢',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    title: { en: 'Number Centre', hi: 'संख्या केंद्र', as: 'সংখ্যা কেন্দ্ৰ', bn: 'সংখ্যা কেন্দ্র' },
    subtitle: {
      en: 'Counting 1–100, reverse 100–1, ordering, before/after, skip count & sums',
      hi: 'गिनती 1–100, उल्टी गिनती, क्रम, पहले-बाद, स्किप काउंट और जोड़-घटाव',
      as: 'গণনা ১–১০০, ওলোটা গণনা, ক্ৰম, আগৰ-পাছৰ সংখ্যা আৰু যোগ-বিয়োগ',
      bn: 'গণনা ১–১০০, উল্টো গণনা, ক্রম, আগে-পরে ও যোগ-বিয়োগ',
    },
  },
  {
    id: 'language-centre',
    emoji: '🔤',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    title: { en: 'Language Labs', hi: 'भाषा प्रयोगशाला', as: 'ভাষা শিকাৰ কেন্দ্ৰ', bn: 'ভাষা ল্যাব' },
    subtitle: {
      en: 'Complete English A–Z, Hindi वर्णमाला, Assamese বৰ্ণমালা & Bengali বর্ণমালা',
      hi: 'पूरी अंग्रेज़ी A–Z, हिंदी वर्णमाला, असमिया বৰ্ণমালা व बांग्ला বর্ণমালা',
      as: 'সম্পূৰ্ণ ইংৰাজী A–Z, হিন্দী, অসমীয়া বৰ্ণমালা আৰু বাংলা বর্ণমালা',
      bn: 'সম্পূর্ণ ইংরেজি A–Z, হিন্দি, অসমীয়া ও বাংলা বর্ণমালা ও স্বরচিহ্ন',
    },
  },
  {
    id: 'visual-learning',
    emoji: '🌈',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    title: { en: 'Visual Learning', hi: 'दृश्य सीखना', as: 'দৃশ্য শিক্ষা', bn: 'দৃশ্য শেখা' },
    subtitle: {
      en: 'Colours, shapes, sizes, directions, fruits, birds, transport & 5 senses',
      hi: 'रंग, आकार, दिशाएँ, फल-सब्ज़ी, पक्षी, यातायात और पाँच इंद्रियाँ',
      as: 'ৰং, আকৃতি, দিশ, ফল-পাচলি, চৰাই, যান-বাহন আৰু পঞ্চইন্দ্ৰিয়',
      bn: 'রং, আকার, দিক, ফল-সবজি, পাখি, যানবাহন ও পাঁচ ইন্দ্রিয়',
    },
  },
  {
    id: 'science-gk',
    emoji: '🌍',
    pastelBg: 'bg-[#CCFBF1]',
    borderClass: 'border-teal-200',
    title: { en: 'Science & GK', hi: 'विज्ञान और सामान्य ज्ञान', as: 'বিজ্ঞান আৰু সাধাৰণ জ্ঞান', bn: 'বিজ্ঞান ও সাধারণ জ্ঞান' },
    subtitle: {
      en: 'Weather, solar system, plants, habitats, nutrition, helpers & safety',
      hi: 'मौसम, सौरमंडल, पौधे, आवास, पोषण, मददगार और सड़क सुरक्षा',
      as: 'বতৰ, সৌৰজগত, গছ, বাসস্থান, পুষ্টি, সহায়ক আৰু পথ সুৰক্ষা',
      bn: 'আবহাওয়া, সৌরজগৎ, গাছপালা, বাসস্থান, পুষ্টি ও পথ নিরাপত্তা',
    },
  },
];

const AGE_4_5: LocalizedText = { en: 'Ages 4–5', hi: '4–5 वर्ष', as: '৪–৫ বছৰ', bn: '৪–৫ বছর' };
const AGE_4_7: LocalizedText = { en: 'Ages 4–7', hi: '4–7 वर्ष', as: '৪–৭ বছৰ', bn: '৪–৭ বছর' };
const AGE_6_8: LocalizedText = { en: 'Ages 6–8', hi: '6–8 वर्ष', as: '৬–৮ বছৰ', bn: '৬–৮ বছর' };
const AGE_4_8: LocalizedText = { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ', bn: '৪–৮ বছর' };

export const ACTIVITIES_CATALOG: ActivityCatalogItem[] = [
  // ================= CENTRE 1: DRAWING STUDIO (4) =================
  {
    id: 'drawing-studio',
    centre: 'drawing-studio',
    categories: ['drawing'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🎨',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    isExisting: true,
    title: { en: 'Freehand Art Canvas', hi: 'फ्रीहैंड चित्रकला स्टूडियो', as: 'মুক্ত চিত্ৰকলা ষ্টুডিঅ’' },
    shortDesc: {
      en: 'Draw with pencil, crayon, brush & eraser in 24 colours, undo/redo, save locally & export PNG.',
      hi: 'पेंसिल, क्रेयॉन, ब्रश और 24 रंगों से चित्र बनाएँ, सेव करें और PNG डाउनलोड करें।',
      as: 'পেঞ্চিল, ক্ৰেয়ন, ব্ৰাছ আৰু ২৪টা ৰঙেৰে ছবি আঁকক, সংৰক্ষণ আৰু PNG ডাউনলোড কৰক।',
    },
    instruction: {
      en: 'Pick a tool, choose from 24 bright colours, and draw freely. Save to your browser gallery or download PNG!',
      hi: 'टूल और 24 रंगों में से चुनें और खुलकर चित्र बनाएँ। गैलरी में सहेजें या PNG डाउनलोड करें।',
      as: 'সঁজুলি আৰু ২৪টা ৰঙৰ পৰা বাছনি কৰি মুক্তভাৱে আঁকক। সংৰক্ষণ বা PNG ডাউনলোড কৰক!',
    },
    categoryLabel: { en: 'Drawing Studio', hi: 'चित्रकला', as: 'চিত্ৰকলা' },
    ageRange: AGE_4_8,
  },
  {
    id: 'colouring-book',
    centre: 'drawing-studio',
    categories: ['drawing', 'shapes-patterns'],
    ages: ['4-5', '6-7'],
    emoji: '🦚',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    title: { en: 'Cartoon Colouring Book', hi: 'कार्टून रंग भरो किताब', as: 'কাৰ্টুন ৰং পূৰণ কিতাপ' },
    shortDesc: {
      en: 'Tap to fill animals, birds, flowers & vehicles with 24 pastel colours and download PNG.',
      hi: 'जानवर, पक्षी, फूल और गाड़ियों में सुंदर रंग भरें और सेव करें।',
      as: 'প্ৰাণী, চৰাই, ফুল আৰু গাড়ীত ৰং পূৰাই ছবি ডাউনলোড কৰক।',
    },
    instruction: {
      en: 'Choose a colouring page, pick a colour, and tap any part of the drawing to fill it!',
      hi: 'पसंद का चित्र और रंग चुनें, फिर किसी भी हिस्से पर टैप करके रंग भरें।',
      as: 'এখন ছবি আৰু ৰং বাছনি কৰি যিকোনো অংশত টেপ কৰি ৰং পূৰাওক।',
    },
    categoryLabel: { en: 'Drawing Studio', hi: 'चित्रकला', as: 'চিত্ৰকলা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'connect-the-dots',
    centre: 'drawing-studio',
    categories: ['drawing', 'mathematics'],
    ages: ['4-5', '6-7', '8'],
    emoji: '✨',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    title: { en: 'Connect-the-Dots Reveal', hi: 'बिंदु मिलाओ चित्र बनाओ', as: 'বিন্দু সংযোগ কৰি ছবি আঁকা' },
    shortDesc: {
      en: 'Tap numbered or lettered dots in order (1–10, 1–12, A–L) to reveal cheerful pictures!',
      hi: 'क्रम से संख्या या अक्षर के बिंदुओं पर टैप करके मज़ेदार चित्र बनाएँ।',
      as: 'ক্ৰম অনুসৰি সংখ্যা বা আখৰৰ বিন্দুত টেপ কৰি ধুনীয়া ছবি উলিয়াওক।',
    },
    instruction: {
      en: 'Tap the glowing next dot in order to connect the lines and reveal the picture.',
      hi: 'सही क्रम में अगले बिंदु पर टैप करें और पूरा चित्र प्रकट करें।',
      as: 'সঠিক ক্ৰমত পৰৱৰ্তী বিন্দুটোত টেপ কৰি ছবিখন সম্পূৰ্ণ কৰক।',
    },
    categoryLabel: { en: 'Drawing Studio', hi: 'चित्रकला', as: 'চিত্ৰকলা' },
    ageRange: AGE_4_8,
  },
  {
    id: 'tracing-studio',
    centre: 'drawing-studio',
    categories: ['drawing', 'english', 'hindi', 'assamese', 'bengali'],
    ages: ['4-5', '6-7'],
    emoji: '✏️',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    title: { en: 'Letter, Number & Shape Tracing', hi: 'अक्षर, अंक और आकार ट्रेसिंग', as: 'আখৰ, সংখ্যা আৰু আকৃতি অনুশীলন', bn: 'অক্ষর, সংখ্যা ও আকার ট্রেসিং' },
    shortDesc: {
      en: 'Guided dotted tracing pad for English A–Z, Hindi, Assamese, Bengali, Numbers 1–20 & Shapes.',
      hi: 'अंग्रेज़ी A–Z, हिंदी, असमिया, बांग्ला, गिनती 1–20 और आकारों को बिंदु रेखाओं पर लिखें।',
      as: 'ইংৰাজী A–Z, হিন্দী, অসমীয়া, বাংলা, সংখ্যা ১–২০ আৰু আকৃতিৰ ওপৰত লিখাৰ অনুশীলন।',
      bn: 'ইংরেজি A–Z, হিন্দি, অসমীয়া, বাংলা স্বরবর্ণ, সংখ্যা ১–২০ ও আকার হাত ঘুরিয়ে লেখার অনুশীলন।',
    },
    instruction: {
      en: 'Pick a letter, number, or shape, then trace smoothly over the dotted guide with your finger or mouse.',
      hi: 'कोई अक्षर, अंक या आकार चुनें और बिंदु रेखा के ऊपर उंगली या माउस से लिखें।',
      as: 'এটা আখৰ, সংখ্যা বা আকৃতি বাছনি কৰি বিন্দুৰেখাৰ ওপৰেৰে আঙুলি বা মাউছেৰে লিখক।',
      bn: 'যেকোনো অক্ষর, সংখ্যা বা আকার বেছে নিয়ে বিন্দুরেখার ওপর দিয়ে হাত বা মাউস ঘুরিয়ে লেখো।',
    },
    categoryLabel: { en: 'Drawing Studio', hi: 'चित्रकला', as: 'চিত্ৰকলা', bn: 'চিত্রকলা' },
    ageRange: AGE_4_7,
  },

  // ================= CENTRE 2: MEMORY & BRAIN GAMES (10) =================
  {
    id: 'memory-cards',
    centre: 'memory-brain',
    categories: ['brain-games'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🦊',
    pastelBg: 'bg-[#FFE4E6]',
    borderClass: 'border-rose-200',
    isExisting: true,
    title: { en: 'Animal Memory Matching', hi: 'पशु स्मृति मिलान', as: 'প্ৰাণীৰ স্মৃতি খেল' },
    shortDesc: {
      en: 'Flip pastel cards and match cute animal pairs across Easy (8), Medium (12), and Hard (16) cards.',
      hi: 'कार्ड पलटें और प्यारे जानवरों के जोड़े मिलाएँ — आसान, मध्यम और चुनौतीपूर्ण स्तर।',
      as: 'কাৰ্ড লুটিয়াই মৰমলগা প্ৰাণীৰ যোৰ মিলাওক — সহজ, মধ্যম আৰু কঠিন স্তৰ।',
    },
    instruction: {
      en: 'Tap two cards to flip them. Remember where each friendly animal hides!',
      hi: 'दो कार्ड पलटें और याद रखें कि कौन-सा जानवर कहाँ छिपा है।',
      as: 'দুখন কাৰ্ডত টেপ কৰি প্ৰাণীৰ যোৰা বিচাৰি উলিয়াওক।',
    },
    categoryLabel: { en: 'Memory & Brain', hi: 'स्मृति खेल', as: 'স্মৃতি খেল' },
    ageRange: AGE_4_8,
  },
  {
    id: 'picture-match',
    centre: 'memory-brain',
    categories: ['brain-games'],
    ages: ['4-5', '6-7'],
    emoji: '🍓',
    pastelBg: 'bg-[#FEF9C3]',
    borderClass: 'border-yellow-200',
    title: { en: 'Picture Pair Matching', hi: 'चित्र जोड़ी मिलान', as: 'ছবিৰ যোৰা মিলোৱা' },
    shortDesc: {
      en: 'Match pairs of colourful fruits, nature treasures, and vehicles in calm memory grids.',
      hi: 'फलों, प्रकृति और वाहनों की रंगीन जोड़ियाँ खोजें।',
      as: 'ফল, প্ৰকৃতি আৰু বাহনৰ ৰঙীন ছবিৰ যোৰা বিচাৰি উলিয়াওক।',
    },
    instruction: {
      en: 'Choose a theme (Fruits, Nature, or Vehicles) and match every picture pair!',
      hi: 'अपनी पसंद का विषय चुनें और सभी चित्रों की जोड़ियाँ मिलाएँ।',
      as: 'এটা বিষয় বাছনি কৰক আৰু প্ৰতিযোৰা ছবি মিলাওক।',
    },
    categoryLabel: { en: 'Memory & Brain', hi: 'स्मृति खेल', as: 'স্মৃতি খেল' },
    ageRange: AGE_4_7,
  },
  {
    id: 'sequence-recall',
    centre: 'memory-brain',
    categories: ['brain-games'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🐘',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    title: { en: 'Remember the Sequence', hi: 'क्रम याद रखें', as: 'ক্ৰম মনত ৰখা' },
    shortDesc: {
      en: 'Watch the friendly animal tiles light up in order, then tap them back step by step.',
      hi: 'देखें कि कौन-से जानवर चमकते हैं और उन्हें उसी क्रम में दोहराएँ।',
      as: 'কোনবোৰ প্ৰাণী জ্বলি উঠে মন দি চাওক আৰু সেই একে ক্ৰমত টেপ কৰক।',
    },
    instruction: {
      en: 'Watch carefully as the animals glow one by one, then repeat the exact sequence!',
      hi: 'ध्यान से देखें कौन-सा जानवर कब चमकता है, फिर उसी क्रम में टैप करें।',
      as: 'মনোযোগেৰে চাওক আৰু একে ক্ৰমত প্ৰাণীবোৰত টেপ কৰক।',
    },
    categoryLabel: { en: 'Memory & Brain', hi: 'स्मृति खेल', as: 'স্মৃতি খেল' },
    ageRange: AGE_4_8,
  },
  {
    id: 'colour-sequence',
    centre: 'memory-brain',
    categories: ['brain-games', 'shapes-patterns'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🎵',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    title: { en: 'Colour Sequence Memory', hi: 'रंग क्रम स्मृति', as: 'ৰঙৰ ক্ৰম স্মৃতি' },
    shortDesc: {
      en: 'Listen to gentle musical chimes and repeat the glowing pastel colour pattern.',
      hi: 'मधुर ध्वनि के साथ चमकते रंगों का क्रम याद रखें और दोहराएँ।',
      as: 'মিঠা সুৰৰ সৈতে জিলিকি উঠা ৰঙৰ ক্ৰম মনত ৰাখি দোহাৰক।',
    },
    instruction: {
      en: 'Watch and listen to the glowing colour pads, then tap them in the same order.',
      hi: 'चमकते रंग पैड देखें और सुनें, फिर उसी क्रम में टैप करें।',
      as: 'জিলিকি উঠা ৰঙৰ বুটামবোৰ চাই একে ক্ৰমত টেপ কৰক।',
    },
    categoryLabel: { en: 'Memory & Brain', hi: 'स्मृति खेल', as: 'স্মৃতি খেল' },
    ageRange: AGE_4_8,
  },
  {
    id: 'missing-object',
    centre: 'memory-brain',
    categories: ['brain-games'],
    ages: ['4-5', '6-7'],
    emoji: '🔍',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    title: { en: 'Find the Missing Object', hi: 'गायब चीज़ खोजें', as: 'হেৰোৱা বস্তু বিচৰা' },
    shortDesc: {
      en: 'Study a tray of cheerful objects, tap Hide One, and spot which item vanished!',
      hi: 'ट्रे में रखी चीज़ों को याद रखें और पहचानें कि कौन-सी चीज़ गायब हो गई।',
      as: 'ট্ৰেখনত থকা বস্তুবোৰ মনত ৰাখক আৰু কোনটো হেৰাল বিচাৰি উলিয়াওক।',
    },
    instruction: {
      en: 'Look closely at all objects on the tray, tap "Hide One!", and pick which one disappeared.',
      hi: 'ट्रे की सभी चीज़ों को ध्यान से देखें, फिर "एक छिपाएँ" दबाएँ और गायब चीज़ पहचानें।',
      as: 'সকলো বস্তু ভালদৰে চাওক, "এটা লুকুৱাওক" টিপক আৰু হেৰোৱাটো চিনাক্ত কৰক।',
    },
    categoryLabel: { en: 'Memory & Brain', hi: 'स्मृति खेल', as: 'স্মৃতি খেল' },
    ageRange: AGE_4_7,
  },
  {
    id: 'spot-difference',
    centre: 'memory-brain',
    categories: ['brain-games', 'puzzles'],
    ages: ['6-7', '8'],
    emoji: '🔎',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    title: { en: 'Spot the Difference', hi: 'अंतर पहचानो', as: 'পাৰ্থক্য বিচাৰি উলিওৱা' },
    shortDesc: {
      en: 'Compare two colourful storybook scenes side by side and tap every hidden difference.',
      hi: 'दो सुंदर चित्रों की तुलना करें और छिपे हुए अंतरों पर टैप करें।',
      as: 'দুখন ৰঙীন ছবি মিলাই চাই লুকাই থকা পাৰ্থক্যবোৰত টেপ কৰক।',
    },
    instruction: {
      en: 'Look closely at Picture A and Picture B, then tap the differences on Picture B!',
      hi: 'चित्र A और चित्र B को ध्यान से देखें और चित्र B पर अंतर खोजकर टैप करें।',
      as: 'ছবি A আৰু ছবি B ভালদৰে চাওক আৰু ছবি B-ত পাৰ্থক্যবোৰত টেপ কৰক।',
    },
    categoryLabel: { en: 'Memory & Brain', hi: 'स्मृति खेल', as: 'স্মৃতি খেল' },
    ageRange: AGE_6_8,
  },
  {
    id: 'odd-one-out',
    centre: 'memory-brain',
    categories: ['brain-games', 'puzzles'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🕵️',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    title: { en: 'Odd One Out Detective', hi: 'अलग चीज़ पहचानें', as: 'বেলেগটো বিচাৰি উলিওৱা' },
    shortDesc: {
      en: 'Spot which picture does not belong with the group and learn why.',
      hi: 'चार चित्रों में से जो समूह से अलग है उसे पहचानें।',
      as: 'চাৰিখন ছবিৰ ভিতৰত যিখন গোটৰ লগত নিমিলে সেইখন বিচাৰি উলিয়াওক।',
    },
    instruction: {
      en: 'Three pictures belong together. Tap the ONE picture that is different!',
      hi: 'तीन चित्र एक जैसे हैं। जो एक चित्र अलग है उस पर टैप करें।',
      as: 'তিনিখন ছবি একে গোটৰ। যিখন বেলেগ সেইখনত টেপ কৰক।',
    },
    categoryLabel: { en: 'Memory & Brain', hi: 'स्मृति खेल', as: 'স্মৃতি খেল' },
    ageRange: AGE_4_8,
  },
  {
    id: 'shadow-match',
    centre: 'memory-brain',
    categories: ['brain-games', 'shapes-patterns'],
    ages: ['4-5', '6-7'],
    emoji: '👤',
    pastelBg: 'bg-[#F1F5F9]',
    borderClass: 'border-slate-300',
    title: { en: 'Match the Shadows', hi: 'परछाई मिलाओ', as: 'ছাঁ মিলোৱা' },
    shortDesc: {
      en: 'Match cute cartoon animals, trees, and vehicles to their dark silhouettes.',
      hi: 'जानवरों और वस्तुओं को उनकी सही काली परछाई से मिलाएँ।',
      as: 'প্ৰাণী আৰু বস্তুবোৰক সিহঁতৰ সঠিক ক’লা ছাঁৰ লগত মিলাওক।',
    },
    instruction: {
      en: 'Look at the dark shadow shape and tap the matching colourful picture!',
      hi: 'काली परछाई को ध्यान से देखें और सही रंगीन चित्र चुनें।',
      as: 'ক’লা ছাঁটো ভালদৰে চাই মিল থকা ৰঙীন ছবিখন বাছনি কৰক।',
    },
    categoryLabel: { en: 'Memory & Brain', hi: 'स्मृति खेल', as: 'স্মৃতি খেল' },
    ageRange: AGE_4_7,
  },
  {
    id: 'pattern-train',
    centre: 'memory-brain',
    categories: ['brain-games', 'shapes-patterns', 'mathematics'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🚂',
    pastelBg: 'bg-[#CCFBF1]',
    borderClass: 'border-teal-200',
    title: { en: 'Complete the Pattern', hi: 'पैटर्न पूरा करें', as: 'আৰ্হি সম্পূৰ্ণ কৰা' },
    shortDesc: {
      en: 'Find what comes next in cheerful AB, AAB, ABC, and AABB pattern trains.',
      hi: 'रंगों और आकारों की रेल में अगला कौन-सा चित्र आएगा पहचानें।',
      as: 'ৰং আৰু আকৃতিৰ ৰেলগাড়ীত পাছৰখন ছবি কি হ’ব বিচাৰি উলিয়াওক।',
    },
    instruction: {
      en: 'Look at the repeating train carriages and pick the tile that completes the pattern!',
      hi: 'दोहराते पैटर्न को देखें और खाली डिब्बे के लिए सही विकल्प चुनें।',
      as: 'দোহাৰি থকা আৰ্হিটো চাওক আৰু খালী ঠাইৰ বাবে সঠিক ছবি বাছনি কৰক।',
    },
    categoryLabel: { en: 'Shapes & Patterns', hi: 'आकार व पैटर्न', as: 'আকৃতি আৰু আৰ্হি' },
    ageRange: AGE_4_8,
  },
  {
    id: 'visual-recall',
    centre: 'memory-brain',
    categories: ['brain-games'],
    ages: ['6-7', '8'],
    emoji: '🖼️',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    title: { en: 'Visual Recall Challenge', hi: 'दृश्य स्मृति चुनौती', as: 'দৃশ্য স্মৃতি প্ৰত্যাহ্বান' },
    shortDesc: {
      en: 'Study a storybook scene at your own calm pace, then answer gentle recall questions.',
      hi: 'बिना जल्दी के दृश्य को याद रखें और फिर आसान सवालों के जवाब दें।',
      as: 'শান্তভাৱে ছবিখন মনত ৰাখক আৰু পাছত সহজ প্ৰশ্নৰ উত্তৰ দিয়ক।',
    },
    instruction: {
      en: 'Take all the time you need to study the scene, tap "I’m Ready!", and answer the question.',
      hi: 'आराम से दृश्य याद करें, "मैं तैयार हूँ" दबाएँ और सवाल का उत्तर दें।',
      as: 'ভালদৰে দৃশ্যটো মনত ৰাখক, "মই সাজু" টিপক আৰু প্ৰশ্নৰ উত্তৰ দিয়ক।',
    },
    categoryLabel: { en: 'Memory & Brain', hi: 'स्मृति खेल', as: 'স্মৃতি খেল' },
    ageRange: AGE_6_8,
  },

  // ================= CENTRE 3: PUZZLE CENTRE (6) =================
  {
    id: 'jigsaw-puzzle',
    centre: 'puzzle-centre',
    categories: ['puzzles'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🧩',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    title: { en: 'Animal & Nature Jigsaw', hi: 'पशु और प्रकृति जिग्सॉ', as: 'প্ৰাণী আৰু প্ৰকৃতিৰ জিগছ’' },
    shortDesc: {
      en: 'Solve 4, 9, 12, 16, or 25-piece illustrated animal & nature jigsaw puzzles with tap-to-swap.',
      hi: '4, 9, 12, 16 या 25 टुकड़ों की रंगीन जानवर और प्रकृति पहेलियाँ जोड़ें।',
      as: '৪, ৯, ১২, ১৬ বা ২৫ টুকুৰাৰ প্ৰাণী আৰু প্ৰকৃতিৰ ৰঙীন জিগছ’ সজাওক।',
    },
    instruction: {
      en: 'Pick a picture and piece count (4 to 25), then tap any two tiles to swap them into place!',
      hi: 'चित्र और टुकड़ों की संख्या चुनें, फिर दो टुकड़ों पर टैप करके उनकी जगह बदलें।',
      as: 'ছবি আৰু টুকুৰাৰ সংখ্যা বাছনি কৰি যিকোনো দুটা টুকুৰা টেপ কৰি স্থান সলনি কৰক।',
    },
    categoryLabel: { en: 'Puzzle Centre', hi: 'पहेली केंद्र', as: 'সাঁথৰ কেন্দ্ৰ' },
    ageRange: AGE_4_8,
  },
  {
    id: 'picture-ordering',
    centre: 'puzzle-centre',
    categories: ['puzzles', 'science'],
    ages: ['4-5', '6-7'],
    emoji: '🌱',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    title: { en: 'Picture Story Ordering', hi: 'चित्र कहानी क्रम', as: 'ছবিৰ কাহিনী ক্ৰম' },
    shortDesc: {
      en: 'Put illustrated steps in order: How a Plant Grows, Butterfly Journey & Morning Routine.',
      hi: 'पौधे का बढ़ना, तितली की यात्रा और सुबह की आदतों को सही क्रम में लगाएँ।',
      as: 'গছ বঢ়া, পখিলাৰ যাত্ৰা আৰু ৰাতিপুৱাৰ অভ্যাস সঠিক ক্ৰমত সজাওক।',
    },
    instruction: {
      en: 'Tap the story cards in order from Step 1 to Step 4 to tell the whole story!',
      hi: 'कहानी को पूरा करने के लिए चित्रों पर पहले से चौथे क्रम में टैप करें।',
      as: 'কাহিনীটো সম্পূৰ্ণ কৰিবলৈ ১ৰ পৰা ৪ ক্ৰমত ছবিবোৰত টেপ কৰক।',
    },
    categoryLabel: { en: 'Puzzle Centre', hi: 'पहेली केंद्र', as: 'সাঁথৰ কেন্দ্ৰ' },
    ageRange: AGE_4_7,
  },
  {
    id: 'path-maze',
    centre: 'puzzle-centre',
    categories: ['puzzles'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🐰',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    title: { en: 'Garden & Forest Mazes', hi: 'बगीचा और जंगल भूलभुलैया', as: 'বাগিচা আৰু অৰণ্যৰ গোলকধাঁধা' },
    shortDesc: {
      en: 'Guide cute animals through 5×5 Easy, 7×7 Medium, and 9×9 Hard garden mazes.',
      hi: 'आसान (5×5), मध्यम (7×7) और बड़े (9×9) बगीचे के रास्तों से जानवरों को मंज़िल तक ले जाएँ।',
      as: 'সহজ (5×5), মধ্যম (7×7) আৰু কঠিন (9×9) বাটেৰে প্ৰাণীবোৰক লক্ষ্যত উপনীত কৰাওক।',
    },
    instruction: {
      en: 'Use the large arrow buttons (or keyboard arrows) to guide your friend through the open path!',
      hi: 'बड़े तीर बटनों से अपने दोस्त को हरे रास्तों से लक्ष्य तक पहुँचाएँ।',
      as: 'ডাঙৰ কাঁড় বুটামবোৰ ব্যৱহাৰ কৰি বন্ধুক খোলা বাটেৰে লক্ষ্যস্থানলৈ লৈ যাওক।',
    },
    categoryLabel: { en: 'Puzzle Centre', hi: 'पहेली केंद्र', as: 'সাঁথৰ কেন্দ্ৰ' },
    ageRange: AGE_4_8,
  },
  {
    id: 'shape-arrangement',
    centre: 'puzzle-centre',
    categories: ['puzzles', 'shapes-patterns'],
    ages: ['4-5', '6-7'],
    emoji: '🏠',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    title: { en: 'Shape Arrangement Studio', hi: 'आकार संयोजन पहेली', as: 'আকৃতি সজোৱা খেল' },
    shortDesc: {
      en: 'Build a house, rocket, or sailboat by placing colourful geometric shapes into outline slots.',
      hi: 'रंगीन ज्यामितीय आकारों को सही जगह लगाकर घर, रॉकेट और नाव बनाएँ।',
      as: 'ৰঙীন জ্যামিতিক আকৃতি সঠিক ঠাইত বহুৱাই ঘৰ, ৰকেট আৰু নাও বনাওক।',
    },
    instruction: {
      en: 'Pick a glowing shape piece below, then tap its matching outline slot to build the picture!',
      hi: 'नीचे से एक आकार चुनें और चित्र में उसके सही खांचे पर टैप करें।',
      as: 'তলৰ পৰা এটা আকৃতি বাছনি কৰি ওপৰৰ মিল থকা ঠাইত টেপ কৰক।',
    },
    categoryLabel: { en: 'Puzzle Centre', hi: 'पहेली केंद्र', as: 'সাঁথৰ কেন্দ্ৰ' },
    ageRange: AGE_4_7,
  },
  {
    id: 'mini-sudoku',
    centre: 'puzzle-centre',
    categories: ['puzzles', 'brain-games'],
    ages: ['6-7', '8'],
    emoji: '🍎',
    pastelBg: 'bg-[#FFE4E6]',
    borderClass: 'border-rose-200',
    title: { en: 'Picture Sudoku 4×4', hi: 'चित्र सुडोकू 4×4', as: 'ছবিৰ চুড’কু 4×4' },
    shortDesc: {
      en: 'Place apples, stars, ducks & leaves so each appears once per row and column.',
      hi: 'हर पंक्ति और स्तंभ में सेब, तारा, बत्तख और पत्ती एक-एक बार रखें।',
      as: 'প্ৰতিটো শাৰী আৰু স্তম্ভত আপেল, তৰা, হাঁহ আৰু পাত এবাৰকৈ বহুৱাওক।',
    },
    instruction: {
      en: 'Tap an empty white box, then choose the picture that is missing from that row and column.',
      hi: 'खाली सफ़ेद खाने पर टैप करें और सही चित्र चुनें।',
      as: 'খালী বগা বাকচত টেপ কৰি শাৰী আৰু স্তম্ভৰ বাবে সঠিক ছবি বাছনি কৰক।',
    },
    categoryLabel: { en: 'Puzzle Centre', hi: 'पहेली केंद्र', as: 'সাঁথৰ কেন্দ্ৰ' },
    ageRange: AGE_6_8,
  },
  {
    id: 'logic-puzzles',
    centre: 'puzzle-centre',
    categories: ['puzzles', 'brain-games'],
    ages: ['6-7', '8'],
    emoji: '⚖️',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    title: { en: 'Simple Logic Puzzles', hi: 'सरल तर्क पहेलियाँ', as: 'সহজ যুক্তি সাঁথৰ' },
    shortDesc: {
      en: 'Playful balance-scale, picture-math, and everyday clue puzzles for curious thinkers.',
      hi: 'तराजू, चित्र-गणित और आसान संकेतों वाली मज़ेदार तर्क पहेलियाँ हल करें।',
      as: 'তুলাচনী, ছবি-গণিত আৰু সহজ সূত্ৰৰ মজাৰ যুক্তি সাঁথৰ সমাধান কৰক।',
    },
    instruction: {
      en: 'Read the cheerful clue carefully and choose the answer that makes the best sense!',
      hi: 'संकेत को ध्यान से पढ़ें और सबसे सही उत्तर चुनें।',
      as: 'সূত্ৰটো মনোযোগেৰে পঢ়ক আৰু আটাইতকৈ শুদ্ধ উত্তৰ বাছনি কৰক।',
    },
    categoryLabel: { en: 'Puzzle Centre', hi: 'पहेली केंद्र', as: 'সাঁথৰ কেন্দ্ৰ' },
    ageRange: AGE_6_8,
  },

  // ================= CENTRE 4: NUMBER LEARNING CENTRE (10) =================
  {
    id: 'number-recognition',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['4-5'],
    emoji: '🍎',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    isExisting: true,
    title: { en: 'Number & Object Matching', hi: 'संख्या और वस्तु मिलान', as: 'সংখ্যা আৰু বস্তু মিলোৱা' },
    shortDesc: {
      en: 'Count colourful apples, stars, ducks, and leaves and tap the matching number.',
      hi: 'रंगीन सेब, तारे, बत्तखें और पत्तियाँ गिनें और सही संख्या पर टैप करें।',
      as: 'ৰঙীন আপেল, তৰা, হাঁহ আৰু পাত গণনা কৰি সঠিক সংখ্যাত টেপ কৰক।',
    },
    instruction: {
      en: 'Count all the friendly pictures on screen and tap the right number below.',
      hi: 'स्क्रीन पर बने चित्रों को गिनें और सही संख्या चुनें।',
      as: 'স্ক্ৰীণত থকা ছবিবোৰ গণনা কৰি সঠিক সংখ্যা বাছনি কৰক।',
    },
    categoryLabel: { en: 'Number Centre', hi: 'गणित केंद्र', as: 'সংখ্যা কেন্দ্ৰ' },
    ageRange: AGE_4_5,
  },
  {
    id: 'counting-explorer',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['4-5', '6-7', '8'],
    emoji: '💯',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    title: { en: 'Counting 1–10, 20, 50 & 100', hi: 'गिनती 1–10, 20, 50 और 100', as: 'গণনা ১–১০, ২০, ৫০ আৰু ১০০' },
    shortDesc: {
      en: 'Explore interactive 1–10, 1–20, 1–50 & 1–100 number charts with spoken audio + quiz.',
      hi: '1–10, 1–20, 1–50 और 1–100 के चार्ट पर संख्या सुनें और क्विज़ खेलें।',
      as: '১–১০, ১–২০, ১–৫০ আৰু ১–১০০ সংখ্যাৰ তালিকাত উচ্চাৰণ শুনক আৰু কুইজ খেলক।',
    },
    instruction: {
      en: 'Pick a range (1–10 up to 1–100), tap any number to hear it spoken, or switch to Quiz Mode!',
      hi: 'सीमा चुनें (1–10 से 1–100), सुनने के लिए संख्या पर टैप करें या क्विज़ खेलें।',
      as: '১–১০ৰ পৰা ১–১০০ বাছনি কৰক, উচ্চাৰণ শুনিবলৈ সংখ্যাত টেপ কৰক বা কুইজ খেলক।',
    },
    categoryLabel: { en: 'Number Centre', hi: 'गणित केंद्र', as: 'সংখ্যা কেন্দ্ৰ' },
    ageRange: AGE_4_8,
  },
  {
    id: 'reverse-counting',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🚀',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    title: { en: 'Reverse Counting (100–1)', hi: 'उल्टी गिनती रॉकेट (100–1)', as: 'ওলোটা গণনা ৰকেট (১০০–১)' },
    shortDesc: {
      en: 'Count backwards from 10→1, 50→1, and 100→1 to help launch the friendly rocket!',
      hi: '10 से 1, 50 से 1 और 100 से 1 तक उल्टी गिनती पूरी करें।',
      as: '১০→১, ৫০→১ আৰু ১০০→১ ওলোটা গণনা সম্পূৰ্ণ কৰি ৰকেট উৰুৱাওক।',
    },
    instruction: {
      en: 'Count backwards one step at a time and pick the missing countdown number!',
      hi: 'पीछे की ओर गिनें और खाली जगह पर सही संख्या चुनें।',
      as: 'পিছফালৰ পৰা গণনা কৰি খালী ঠাইৰ শুদ্ধ সংখ্যাটো বাছনি কৰক।',
    },
    categoryLabel: { en: 'Number Centre', hi: 'गणित केंद्र', as: 'সংখ্যা কেন্দ্ৰ' },
    ageRange: AGE_4_8,
  },
  {
    id: 'missing-number',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🪨',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    title: { en: 'Missing Numbers', hi: 'लुप्त संख्या खोजें', as: 'হেৰোৱা সংখ্যা বিচৰা' },
    shortDesc: {
      en: 'Fill the missing stepping-stone number across 1–10, 1–50, and 1–100 sequences.',
      hi: '1–10, 1–50 और 1–100 की कतार में छूटी हुई संख्या भरें।',
      as: '১–১০, ১–৫০ আৰু ১–১০০ শাৰীত খালী হৈ থকা সংখ্যাটো পূৰণ কৰক।',
    },
    instruction: {
      en: 'Look at the stepping stones and pick the missing number to complete the line!',
      hi: 'कतार के अंकों को देखें और छूटी हुई संख्या चुनें।',
      as: 'সংখ্যাৰ শাৰীটো চাওক আৰু মাজৰ খালী সংখ্যাটো বাছনি কৰক।',
    },
    categoryLabel: { en: 'Number Centre', hi: 'गणित केंद्र', as: 'সংখ্যা কেন্দ্ৰ' },
    ageRange: AGE_4_8,
  },
  {
    id: 'number-ordering',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['6-7', '8'],
    emoji: '📶',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    title: { en: 'Ascending & Descending Order', hi: 'बढ़ता और घटता क्रम', as: 'উৰ্ধ্বক্ৰম আৰু অধঃক্ৰম' },
    shortDesc: {
      en: 'Arrange number tiles from smallest to biggest (ascending) or biggest to smallest (descending).',
      hi: 'संख्याओं को छोटे से बड़े (बढ़ते) या बड़े से छोटे (घटते) क्रम में सजाएँ।',
      as: 'সংখ্যাবোৰক সৰুৰ পৰা ডাঙৰ বা ডাঙৰৰ পৰা সৰু ক্ৰমত সজাওক।',
    },
    instruction: {
      en: 'Check whether the arrow asks for Smallest→Biggest or Biggest→Smallest, then tap tiles in order.',
      hi: 'देखें कि बढ़ता क्रम है या घटता क्रम, फिर सही क्रम में संख्याओं पर टैप करें।',
      as: 'সৰুৰ পৰা ডাঙৰ নে ডাঙৰৰ পৰা সৰু চাই লৈ ক্ৰম অনুসৰি সংখ্যাত টেপ কৰক।',
    },
    categoryLabel: { en: 'Number Centre', hi: 'गणित केंद्र', as: 'সংখ্যা কেন্দ্ৰ' },
    ageRange: AGE_6_8,
  },
  {
    id: 'before-after',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['4-5', '6-7'],
    emoji: '↔️',
    pastelBg: 'bg-[#FEF9C3]',
    borderClass: 'border-yellow-200',
    title: { en: 'Before, Between & After', hi: 'पहले, बीच और बाद की संख्या', as: 'আগৰ, মাজৰ আৰু পাছৰ সংখ্যা' },
    shortDesc: {
      en: 'Find which number comes right before, between, or after up to 100.',
      hi: '100 तक की संख्याओं के ठीक पहले, बीच में और बाद में आने वाली संख्या पहचानें।',
      as: '১০০ লৈকে সংখ্যাৰ ঠিক আগত, মাজত বা পাছত কি সংখ্যা আহে বিচাৰি উলিয়াওক।',
    },
    instruction: {
      en: 'Look at the highlighted "?" box and tap the number that belongs right there!',
      hi: 'पीले "?" बॉक्स को देखें और वहाँ आने वाली सही संख्या चुनें।',
      as: '"?" চিহ্ন থকা ঘৰত কোনটো সংখ্যা বহিব বাছনি কৰক।',
    },
    categoryLabel: { en: 'Number Centre', hi: 'गणित केंद्र', as: 'সংখ্যা কেন্দ্ৰ' },
    ageRange: AGE_4_7,
  },
  {
    id: 'compare-numbers',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🐊',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    title: { en: 'Greater Than & Less Than', hi: 'बड़ा, छोटा और बराबर (< > =)', as: 'ডাঙৰ, সৰু আৰু সমান (< > =)' },
    shortDesc: {
      en: 'Help the hungry alligator open its mouth toward the bigger number using <, >, or =.',
      hi: '<, > या = चुनकर बताएँ कि कौन-सी संख्या बड़ी, छोटी या बराबर है।',
      as: '<, > বা = বাছনি কৰি কোনটো সংখ্যা ডাঙৰ, সৰু বা সমান কওক।',
    },
    instruction: {
      en: 'Remember: the wide mouth opens toward the BIGGER number! Pick <, =, or >.',
      hi: 'याद रखें: चौड़ा मुँह हमेशा बड़ी संख्या की ओर खुलता है! <, = या > चुनें।',
      as: 'মনত ৰাখিব: খোলা মুখ সদায় ডাঙৰ সংখ্যাৰ ফালে থাকে! <, = বা > বাছনি কৰক।',
    },
    categoryLabel: { en: 'Number Centre', hi: 'गणित केंद्र', as: 'সংখ্যা কেন্দ্ৰ' },
    ageRange: AGE_4_8,
  },
  {
    id: 'skip-counting',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['6-7', '8'],
    emoji: '🐸',
    pastelBg: 'bg-[#CCFBF1]',
    borderClass: 'border-teal-200',
    title: { en: 'Skip Counting (2s, 5s & 10s)', hi: 'छलांग गिनती (2, 5 और 10)', as: 'জঁপিয়াই গণনা (২, ৫ আৰু ১০)' },
    shortDesc: {
      en: 'Hop with the little frog by 2s, 5s, and 10s to complete joyful number chains.',
      hi: 'नन्हे मेंढक के साथ 2, 5 और 10 की छलांग लगाकर गिनती पूरी करें।',
      as: 'সৰু ভেকুলীৰ লগত ২, ৫ আৰু ১০কৈ জঁপিয়াই সংখ্যাৰ শাৰী সম্পূৰ্ণ কৰক।',
    },
    instruction: {
      en: 'Choose hop size (+2, +5, or +10) and pick the number where the frog lands next!',
      hi: 'छलांग चुनें (+2, +5 या +10) और अगली सही संख्या पर टैप करें।',
      as: 'জাঁপ (+২, +৫ বা +১০) বাছনি কৰি ভেকুলী পৰা সংখ্যাটো বাছনি কৰক।',
    },
    categoryLabel: { en: 'Number Centre', hi: 'गणित केंद्र', as: 'সংখ্যা কেন্দ্ৰ' },
    ageRange: AGE_6_8,
  },
  {
    id: 'math-quiz',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['4-5', '6-7', '8'],
    emoji: '➕',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    isExisting: true,
    title: { en: 'Addition & Subtraction', hi: 'जोड़ और घटाव क्विज़', as: 'যোগ আৰু বিয়োগ কুইজ' },
    shortDesc: {
      en: 'Practise calm addition and subtraction with helpful visual counting dots.',
      hi: 'रंगीन बिंदुओं की मदद से आसान जोड़ और घटाव हल करें।',
      as: 'ৰঙীন বিন্দুৰ সহায়ত সহজ যোগ আৰু বিয়োগ অভ্যাস কৰক।',
    },
    instruction: {
      en: 'Use the coloured counting dots if you like, then tap the correct total!',
      hi: 'चाहें तो रंगीन बिंदु गिनें और सही उत्तर पर टैप करें।',
      as: 'ইচ্ছা কৰিলে বিন্দুবোৰ গণনা কৰি সঠিক উত্তৰত টেপ কৰক।',
    },
    categoryLabel: { en: 'Number Centre', hi: 'गणित केंद्र', as: 'সংখ্যা কেন্দ্ৰ' },
    ageRange: AGE_4_8,
  },
  {
    id: 'clock-and-groups',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['6-7', '8'],
    emoji: '🕒',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    title: { en: 'Clock Time & Equal Groups', hi: 'घड़ी समय और बराबर समूह', as: 'ঘড়ীৰ সময় আৰু সমান গোট' },
    shortDesc: {
      en: 'Read o’clock & half-past on a cheerful clock and count equal groups for early multiplication.',
      hi: 'घड़ी में समय पढ़ना और बराबर समूहों को गिनकर गुणा की शुरुआत सीखें।',
      as: 'ঘড়ীত সময় পঢ়িবলৈ আৰু সমান গোট গণি পূৰণৰ আৰম্ভণি শিকক।',
    },
    instruction: {
      en: 'Read the friendly clock hands or count the equal fruit groups, then pick the right answer.',
      hi: 'घड़ी की सुइयाँ देखें या बराबर समूह गिनें और सही उत्तर चुनें।',
      as: 'ঘড়ীৰ কাঁটা চাওক বা সমান গোট গণি শুদ্ধ উত্তৰ বাছনি কৰক।',
    },
    categoryLabel: { en: 'Number Centre', hi: 'गणित केंद्र', as: 'সংখ্যা কেন্দ্ৰ' },
    ageRange: AGE_6_8,
  },

  // ================= CENTRE 5: COMPLETE LANGUAGE LEARNING (10) =================
  {
    id: 'english-alphabet-lab',
    centre: 'language-centre',
    categories: ['english'],
    ages: ['4-5', '6-7'],
    emoji: '🅰️',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    title: { en: 'Complete English A–Z Lab', hi: 'संपूर्ण अंग्रेज़ी A–Z लैब', as: 'সম্পূৰ্ণ ইংৰাজী A–Z কেন্দ্ৰ' },
    shortDesc: {
      en: 'All 26 uppercase & lowercase letters A–Z with phonics sounds, picture words, speech audio & tracing.',
      hi: 'सभी 26 बड़े-छोटे अक्षर A–Z, ध्वनि, चित्र शब्द, ऑडियो उच्चारण और ट्रेसिंग।',
      as: 'সকলো ২৬টা বৰফলা-সৰুফলা আখৰ A–Z, ধ্বনি, ছবি-শব্দ, উচ্চাৰণ আৰু লিখা অভ্যাস।',
    },
    instruction: {
      en: 'Tap any letter from A to Z to hear its sound, see a picture word & sentence, and trace it right below!',
      hi: 'A से Z तक किसी भी अक्षर पर टैप करके आवाज़ सुनें, शब्द पढ़ें और नीचे ट्रेस करें।',
      as: 'A-ৰ পৰা Z-লৈ যিকোনো আখৰত টেপ কৰি উচ্চাৰণ শুনক, শব্দ পঢ়ক আৰু তলত লিখি চাওক।',
    },
    categoryLabel: { en: 'English Lab', hi: 'अंग्रेज़ी लैब', as: 'ইংৰাজী কেন্দ্ৰ' },
    ageRange: AGE_4_7,
  },
  {
    id: 'hindi-varnamala-lab',
    centre: 'language-centre',
    categories: ['hindi'],
    ages: ['4-5', '6-7', '8'],
    emoji: 'अ',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    title: { en: 'Complete Hindi वर्णमाला & मात्रा', hi: 'संपूर्ण हिंदी वर्णमाला व मात्रा', as: 'সম্পূৰ্ণ হিন্দী বৰ্ণমালা আৰু মাত্ৰা' },
    shortDesc: {
      en: 'Full स्वर (13), व्यंजन (33), additional letters (क्ष त्र ज्ञ श्र ड़ ढ़), and मात्रा with audio & tracing.',
      hi: 'सभी स्वर (13), व्यंजन (33), अतिरिक्त अक्षर और 12 मात्राएँ — उच्चारण, चित्र शब्द व ट्रेसिंग सहित।',
      as: 'সকলো হিন্দী স্বৰ (১৩), ব্যঞ্জন (৩৩), অতিৰিক্ত আখৰ আৰু মাত্ৰা — উচ্চাৰণ আৰু লিখা সহ।',
    },
    instruction: {
      en: 'Switch between स्वर, व्यंजन, अतिरिक्त & मात्रा tabs. Tap any letter to hear it and trace!',
      hi: 'स्वर, व्यंजन, अतिरिक्त और मात्रा टैब चुनें। किसी भी अक्षर पर टैप कर सुनें और लिखें।',
      as: 'স্বৰ, ব্যঞ্জন, অতিৰিক্ত বা মাত্ৰা টেব বাছনি কৰি আখৰত টেপ কৰক।',
    },
    categoryLabel: { en: 'Hindi Lab', hi: 'हिंदी लैब', as: 'হিন্দী কেন্দ্ৰ' },
    ageRange: AGE_4_8,
  },
  {
    id: 'assamese-bornamala-lab',
    centre: 'language-centre',
    categories: ['assamese'],
    ages: ['4-5', '6-7', '8'],
    emoji: 'অ',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    title: { en: 'Complete Assamese বৰ্ণমালা', hi: 'संपूर्ण असमिया বৰ্ণমালা', as: 'সম্পূৰ্ণ অসমীয়া বৰ্ণমালা আৰু স্বৰচিহ্ন', bn: 'সম্পূর্ণ অসমীয়া বর্ণমালা' },
    shortDesc: {
      en: 'Full স্বৰবৰ্ণ (11), ব্যঞ্জনবৰ্ণ (41 incl. ৰ ৱ ক্ষ ড় ঢ় য় ৎ ং ঃ ঁ) & স্বৰচিহ্ন with audio & tracing.',
      hi: 'सभी असमिया স্বৰবৰ্ণ (11), ব্যঞ্জনবৰ্ণ (41) और স্বৰচিহ্ন — चित्र, आवाज़ और ट्रेसिंग के साथ।',
      as: 'সকলো স্বৰবৰ্ণ (১১), ব্যঞ্জনবৰ্ণ (৪১) আৰু স্বৰচিহ্ন (১০) — উচ্চাৰণ, ছবি আৰু লিখা অনুশীলন সহ।',
      bn: 'অসমীয়া স্বরবর্ণ (১১), ব্যঞ্জনবর্ণ (৪১) ও স্বরচিহ্ন — অডিও ও হাত ঘোরানোসহ।',
    },
    instruction: {
      en: 'Switch between স্বৰবৰ্ণ, ব্যঞ্জনবৰ্ণ & স্বৰচিহ্ন tabs. Tap any letter to hear its sound and trace it!',
      hi: 'স্বৰবৰ্ণ, ব্যঞ্জনবৰ্ণ और স্বৰচিহ্ন चुनें। किसी भी अक्षर पर टैप करके सुनें और लिखें।',
      as: 'স্বৰবৰ্ণ, ব্যঞ্জনবৰ্ণ আৰু স্বৰচিহ্ন বাছনি কৰি যিকোনো আখৰ শুনক আৰু লিখি চাওক।',
      bn: 'স্বরবর্ণ, ব্যঞ্জনবর্ণ ও স্বরচিহ্ন ট্যাব পাল্টে যেকোনো অক্ষর শোনো ও ট্রেস করো।',
    },
    categoryLabel: { en: 'Assamese Lab', hi: 'असमिया लैब', as: 'অসমীয়া কেন্দ্ৰ', bn: 'অসমীয়া ল্যাব' },
    ageRange: AGE_4_8,
  },
  {
    id: 'bengali-bornamala-lab',
    centre: 'language-centre',
    categories: ['bengali'],
    ages: ['4-5', '6-7', '8'],
    emoji: 'অ',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    title: {
      en: 'Complete Bengali বর্ণমালা',
      hi: 'संपूर्ण बांग्ला বর্ণমালা',
      as: 'সম্পূৰ্ণ বাংলা বর্ণমালা',
      bn: 'সম্পূর্ণ বাংলা বর্ণমালা ও স্বরচিহ্ন',
    },
    shortDesc: {
      en: 'Full স্বরবর্ণ (11), ব্যঞ্জনবর্ণ (39 incl. ড় ঢ় য় ৎ ং ঃ ঁ) & স্বরচিহ্ন (কার-চিহ্ন) with audio & tracing.',
      hi: 'सभी बांग्ला স্বরবর্ণ (11), ব্যঞ্জনবর্ণ (39) और স্বরচিহ্ন — चित्र, उच्चारण और ट्रेसिंग के साथ।',
      as: 'সকলো বাংলা স্বরবর্ণ (১১), ব্যঞ্জনবর্ণ (৩৯) আৰু স্বরচিহ্ন — উচ্চাৰণ, ছবি আৰু লিখা অনুশীলন সহ।',
      bn: 'সব স্বরবর্ণ (১১), ব্যঞ্জনবর্ণ (৩৯) ও স্বরচিহ্ন (১০) — ছবি, উচ্চারণ ও হাত ঘুরিয়ে লেখাসহ।',
    },
    instruction: {
      en: 'Switch between স্বরবর্ণ, ব্যঞ্জনবর্ণ & স্বরচিহ্ন tabs. Tap any Bengali letter to hear it and trace!',
      hi: 'স্বরবর্ণ, ব্যঞ্জনবর্ণ और স্বরচিহ্ন टैब चुनें। किसी भी बांग्ला अक्षर पर टैप कर सुनें और लिखें।',
      as: 'স্বরবর্ণ, ব্যঞ্জনবর্ণ আৰু স্বরচিহ্ন টেব বাছনি কৰি যিকোনো বাংলা আখৰ শুনক আৰু লিখক।',
      bn: 'স্বরবর্ণ, ব্যঞ্জনবর্ণ ও স্বরচিহ্ন ট্যাব বদলে যেকোনো বাংলা বর্ণে ট্যাপ করে শোনো ও ট্রেস করো!',
    },
    categoryLabel: { en: 'Bengali Lab', hi: 'बांग्ला लैब', as: 'বাংলা কেন্দ্ৰ', bn: 'বাংলা ল্যাব' },
    ageRange: AGE_4_8,
  },
  {
    id: 'alphabet-recognition',
    centre: 'language-centre',
    categories: ['english', 'hindi', 'assamese', 'bengali'],
    ages: ['4-5', '6-7'],
    emoji: '🔤',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    isExisting: true,
    title: { en: '4-Language Letter Quiz', hi: 'चार भाषाओं की अक्षर पहचान', as: 'চাৰি ভাষাৰ আখৰ চিনাক্তকৰণ', bn: 'চার ভাষার অক্ষর চেনা কুইজ' },
    shortDesc: {
      en: 'Identify beginning letters in English, Hindi, Assamese, or Bengali with picture hints & audio.',
      hi: 'अंग्रेज़ी, हिंदी, असमिया या बांग्ला में चित्र देखकर सही पहला अक्षर पहचानें।',
      as: 'ইংৰাজী, হিন্দী, অসমীয়া বা বাংলাত ছবি চাই সঠিক আৰম্ভণিৰ আখৰ বাছনি কৰক।',
      bn: 'ইংরেজি, হিন্দি, অসমীয়া বা বাংলায় ছবি দেখে শব্দের প্রথম অক্ষর চিনে নাও।',
    },
    instruction: {
      en: 'Choose English, Hindi, Assamese, or Bengali script, look at the picture, and pick the first letter!',
      hi: 'लिपि चुनें, चित्र देखें और शब्द का पहला अक्षर चुनें।',
      as: 'ভাষা বাছনি কৰক, ছবি চাওক আৰু শব্দৰ প্ৰথম আখৰটো বাছনি কৰক।',
      bn: 'ইংরেজি, হিন্দি, অসমীয়া বা বাংলা বেছে নিয়ে ছবি দেখো এবং প্রথম অক্ষর ট্যাপ করো!',
    },
    categoryLabel: { en: 'Languages', hi: 'भाषाएँ', as: 'ভাষা', bn: 'ভাষা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'word-matching',
    centre: 'language-centre',
    categories: ['english', 'hindi', 'assamese', 'bengali'],
    ages: ['4-5', '6-7', '8'],
    emoji: '📖',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    isExisting: true,
    title: { en: 'Picture-Word Matching', hi: 'चित्र और शब्द मिलान', as: 'ছবি আৰু শব্দ মিলোৱা', bn: 'ছবি ও শব্দ মেলানো' },
    shortDesc: {
      en: 'Pair bright everyday pictures with their matching words in English, Hindi, Assamese, or Bengali.',
      hi: 'रोज़मर्रा के चित्रों को उनके सही शब्दों से जोड़ें।',
      as: 'চিনাকি ছবিবোৰক সিহঁতৰ শুদ্ধ শব্দৰ সৈতে যোৰ মিলাওক।',
      bn: 'চেনা ছবিগুলোকে ইংরেজি, হিন্দি, অসমীয়া বা বাংলা সঠিক শব্দের সাথে মেলাও।',
    },
    instruction: {
      en: 'Tap a picture on the left, then tap its matching word on the right!',
      hi: 'बाईं ओर एक चित्र चुनें, फिर दाईं ओर उसका सही शब्द चुनें।',
      as: 'বাওঁফালে এখন ছবি বাছনি কৰি সোঁফালে তাৰ সঠিক শব্দত টেপ কৰক।',
      bn: 'বাঁদিকে একটি ছবিতে ট্যাপ করো, তারপর ডানদিকে সঠিক শব্দটিতে ট্যাপ করো!',
    },
    categoryLabel: { en: 'Languages', hi: 'भाषाएँ', as: 'ভাষা', bn: 'ভাষা' },
    ageRange: AGE_4_8,
  },
  {
    id: 'missing-letters',
    centre: 'language-centre',
    categories: ['english', 'hindi', 'assamese', 'bengali'],
    ages: ['4-5', '6-7'],
    emoji: '🧩',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    title: { en: 'Missing Letters (EN/HI/AS/BN)', hi: 'छूटा अक्षर भरें (EN/HI/AS/BN)', as: 'খালী আখৰ পূৰণ (EN/HI/AS/BN)', bn: 'হারানো অক্ষর পূরণ (EN/HI/AS/BN)' },
    shortDesc: {
      en: 'Complete familiar picture words by picking the missing letter across all 4 languages.',
      hi: 'अंग्रेज़ी, हिंदी, असमिया और बांग्ला शब्दों में छूटा हुआ अक्षर भरें।',
      as: 'ইংৰাজী, হিন্দী, অসমীয়া আৰু বাংলা শব্দত হেৰোৱা আখৰটো পূৰণ কৰক।',
      bn: 'ইংরেজি, হিন্দি, অসমীয়া ও বাংলা পরিচিত শব্দে হারানো অক্ষরটি বসাও।',
    },
    instruction: {
      en: 'Switch script anytime, see the picture clue, and tap the missing letter!',
      hi: 'भाषा चुनें, चित्र देखें और शब्द पूरा करने के लिए सही अक्षर चुनें।',
      as: 'ভাষা বাছনি কৰি ছবি চাওক আৰু খালী আখৰটো বাছনি কৰক।',
      bn: 'যেকোনো ভাষা বেছে নিয়ে ছবি দেখো এবং হারানো অক্ষরটিতে ট্যাপ করো!',
    },
    categoryLabel: { en: 'Languages', hi: 'भाषाएँ', as: 'ভাষা', bn: 'ভাষা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'alphabet-sequencing',
    centre: 'language-centre',
    categories: ['english', 'hindi', 'assamese', 'bengali'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🔠',
    pastelBg: 'bg-[#FEF9C3]',
    borderClass: 'border-yellow-200',
    title: { en: 'Alphabet Sequencing', hi: 'वर्णमाला क्रम पहेली', as: 'বৰ্ণমালা ক্ৰম সজোৱা', bn: 'বর্ণমালা ক্রম সাজানো' },
    shortDesc: {
      en: 'Put shuffled English, Hindi, Assamese, or Bengali letter tiles into proper alphabetical order.',
      hi: 'बिखरे हुए अंग्रेज़ी, हिंदी, असमिया या बांग्ला अक्षरों को सही क्रम में सजाएँ।',
      as: 'ইফাল-সিফাল হৈ থকা আখৰবোৰ সঠিক বৰ্ণমালা ক্ৰমত সজাওক।',
      bn: 'এলোমেলো ইংরেজি, হিন্দি, অসমীয়া বা বাংলা অক্ষরগুলোকে সঠিক বর্ণক্রমে সাজাও।',
    },
    instruction: {
      en: 'Tap the shuffled letter tiles in exact alphabetical order from first to last!',
      hi: 'दिए गए अक्षरों पर वर्णमाला के सही क्रम में एक-एक करके टैप करें।',
      as: 'আখৰবোৰ বৰ্ণমালাৰ সঠিক ক্ৰমত এটাকৈ টেপ কৰি সজাওক।',
      bn: 'অক্ষরের টাইলগুলোতে বর্ণমালার সঠিক ক্রমে এক এক করে ট্যাপ করো!',
    },
    categoryLabel: { en: 'Languages', hi: 'भाषाएँ', as: 'ভাষা', bn: 'ভাষা' },
    ageRange: AGE_4_8,
  },
  {
    id: 'phonics-spelling',
    centre: 'language-centre',
    categories: ['english'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🔊',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    title: { en: 'Phonics, Rhyming & Spelling', hi: 'अंग्रेज़ी फ़ोनिक्स, तुकबंदी और वर्तनी', as: 'ইংৰাজী ধ্বনি, ছন্দ আৰু বানান', bn: 'ইংরেজি ধ্বনি, ছন্দ ও বানান' },
    shortDesc: {
      en: 'Switch between Beginning Sounds (Easy), Rhyming Words (Medium), and Picture Spelling (Hard).',
      hi: 'शुरुआती ध्वनि, तुकबंदी वाले शब्द और चित्र देखकर अंग्रेज़ी स्पेलिंग बनाएँ।',
      as: 'আৰম্ভণিৰ ধ্বনি, ছন্দ মিলা শব্দ আৰু ছবি চাই ইংৰাজী বানান সজাওক।',
      bn: 'শুরুর ধ্বনি, ছন্দের শব্দ আর ছবি দেখে ইংরেজি বানান সাজাও।',
    },
    instruction: {
      en: 'Pick Sounds, Rhyming, or Spelling mode and listen to each word aloud!',
      hi: 'ध्वनि, तुकबंदी या स्पेलिंग मोड चुनें और सुनकर अभ्यास करें।',
      as: 'ধ্বনি, ছন্দ বা বানান মোড বাছনি কৰি উচ্চাৰণ শুনি অভ্যাস কৰক।',
      bn: 'ধ্বনি, ছন্দ বা বানান মোড বেছে নিয়ে প্রতিটি শব্দ মন দিয়ে শোনো!',
    },
    categoryLabel: { en: 'English Lab', hi: 'अंग्रेज़ी', as: 'ইংৰাজী', bn: 'ইংরেজি' },
    ageRange: AGE_4_8,
  },
  {
    id: 'sentence-builder',
    centre: 'language-centre',
    categories: ['english', 'hindi', 'assamese', 'bengali'],
    ages: ['6-7', '8'],
    emoji: '📝',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    title: { en: 'Simple Sentence Builder', hi: 'सरल वाक्य निर्माता', as: 'সহজ বাক্য নিৰ্মাণ', bn: 'সহজ বাক্য গঠন' },
    shortDesc: {
      en: 'Tap word tiles in order to build cheerful short sentences in English, Hindi, Assamese, or Bengali.',
      hi: 'शब्दों के कार्ड जोड़कर अंग्रेज़ी, हिंदी, असमिया या बांग्ला में सरल वाक्य बनाएँ।',
      as: 'শব্দৰ টাইলছ সজাই ইংৰাজী, হিন্দী, অসমীয়া বা বাংলাত সহজ বাক্য বনাওক।',
      bn: 'শব্দের কার্ড সাজিয়ে ইংরেজি, হিন্দি, অসমীয়া বা বাংলায় সুন্দর সহজ বাক্য বানাও।',
    },
    instruction: {
      en: 'Tap the shuffled word tiles in order to make a complete sentence, then hear it read aloud!',
      hi: 'सही क्रम में शब्दों पर टैप करके पूरा वाक्य बनाएँ।',
      as: 'সঠিক ক্ৰমত শব্দবোৰত টেপ কৰি সম্পূৰ্ণ বাক্যটো বনাওক।',
      bn: 'সঠিক ক্রমে শব্দের কার্ডগুলোতে ট্যাপ করে পূর্ণ বাক্য বানাও এবং শোনো!',
    },
    categoryLabel: { en: 'Languages', hi: 'भाषाएँ', as: 'ভাষা', bn: 'ভাষা' },
    ageRange: AGE_6_8,
  },
  {
    id: 'matra-swaracihna-quiz',
    centre: 'language-centre',
    categories: ['hindi', 'assamese', 'bengali'],
    ages: ['6-7', '8'],
    emoji: '✨',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    title: {
      en: 'Hindi मात्रा, Assamese & Bengali স্বরচিহ্ন Quiz',
      hi: 'हिंदी मात्रा, असमिया व बांग्ला স্বরচিহ্ন क्विज़',
      as: 'হিন্দী মাত্ৰা, অসমীয়া আৰু বাংলা স্বৰচিহ্ন কুইজ',
      bn: 'হিন্দি মাত্রা, অসমীয়া ও বাংলা স্বরচিহ্ন কুইজ',
    },
    shortDesc: {
      en: 'Practise identifying vowel signs (मात्रा / স্বৰচিহ্ন / স্বরচিহ্ন) with familiar illustrated words.',
      hi: 'चित्र और उदाहरण के साथ हिंदी मात्रा, असमिया और बांग्ला স্বরচিহ্ন पहचानने का अभ्यास करें।',
      as: 'ছবি আৰু শব্দৰ সহায়ত হিন্দী মাত্ৰা, অসমীয়া আৰু বাংলা স্বৰচিহ্ন চিনাক্ত কৰক।',
      bn: 'ছবি ও চেনা শব্দের সাহায্যে বাংলা স্বরচিহ্ন, অসমীয়া স্বৰচিহ্ন ও হিন্দি মাত্রা চেনার অভ্যাস করো।',
    },
    instruction: {
      en: 'Choose Hindi मात्रा, Assamese স্বৰচিহ্ন, or Bengali স্বরচিহ্ন and pick the matching vowel sign!',
      hi: 'हिंदी मात्रा, असमिया या बांग्ला স্বরচিহ্ন चुनें और सही चिह्न पर टैप करें।',
      as: 'হিন্দী মাত্ৰা, অসমীয়া বা বাংলা স্বৰচিহ্ন বাছনি কৰি শুদ্ধ চিহ্নত টেপ কৰক।',
      bn: 'বাংলা স্বরচিহ্ন, অসমীয়া স্বৰচিহ্ন বা হিন্দি মাত্রা বেছে নিয়ে সঠিক চিহ্নে ট্যাপ করো!',
    },
    categoryLabel: { en: 'HI · AS · BN', hi: 'हिंदी · असमिया · बांग्ला', as: 'হিন্দী · অসমীয়া · বাংলা', bn: 'হিন্দি · অসমীয়া · বাংলা' },
    ageRange: AGE_6_8,
  },

  // ================= CENTRE 6: VISUAL LEARNING CENTRE (6) =================
  {
    id: 'colour-recognition',
    centre: 'visual-learning',
    categories: ['shapes-patterns', 'drawing'],
    ages: ['4-5', '6-7'],
    emoji: '🌈',
    pastelBg: 'bg-[#FEF9C3]',
    borderClass: 'border-yellow-200',
    isExisting: true,
    title: { en: 'Colours Explorer', hi: 'रंग पहचानो', as: 'ৰং চিনাক্তকৰণ' },
    shortDesc: {
      en: 'Recognise bright rainbow colours with everyday clues from nature.',
      hi: 'प्रकृति के आसान संकेतों से इंद्रधनुष के सुंदर रंग पहचानें।',
      as: 'প্ৰকৃতিৰ চিনাকি উদাহৰণেৰে ৰামধেনুৰ ৰংবোৰ চিনি লওক।',
    },
    instruction: {
      en: 'Look at the bright paint splash and nature clue, then tap the matching colour name!',
      hi: 'रंग और संकेत को देखें और सही रंग का नाम चुनें।',
      as: 'ৰঙৰ ছবি আৰু ইংগিতটো চাই শুদ্ধ ৰঙৰ নাম বাছনি কৰক।',
    },
    categoryLabel: { en: 'Visual Learning', hi: 'दृश्य शिक्षा', as: 'দৃশ্য শিক্ষা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'shape-identification',
    centre: 'visual-learning',
    categories: ['shapes-patterns', 'mathematics'],
    ages: ['4-5', '6-7'],
    emoji: '🔺',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    isExisting: true,
    title: { en: 'Shapes Explorer', hi: 'आकार पहचानो', as: 'আকৃতি চিনাক্তকৰণ' },
    shortDesc: {
      en: 'Spot circles, triangles, squares, stars, rectangles, and hearts with real-world hints.',
      hi: 'गोला, त्रिभुज, वर्ग, तारा, आयत और दिल जैसे आकार पहचानें।',
      as: 'গোল, ত্ৰিভুজ, বৰ্গ, তৰা, আয়ত আৰু হৃদয় আকৃতি চিনাক্ত কৰক।',
    },
    instruction: {
      en: 'Count the sides and corners of the shape, then pick its matching name!',
      hi: 'आकार के कोने और भुजाएँ देखें और उसका सही नाम चुनें।',
      as: 'আকৃতিটোৰ বাহু আৰু কোণবোৰ চাই সঠিক নাম বাছনি কৰক।',
    },
    categoryLabel: { en: 'Visual Learning', hi: 'दृश्य शिक्षा', as: 'দৃশ্য শিক্ষা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'sizes-directions',
    centre: 'visual-learning',
    categories: ['shapes-patterns', 'mathematics'],
    ages: ['4-5', '6-7'],
    emoji: '🦒',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    title: { en: 'Sizes & Directions', hi: 'आकार और दिशाएँ', as: 'আকাৰ আৰু দিশ' },
    shortDesc: {
      en: 'Compare Big/Small, Tall/Short, Long/Short, Up/Down, Left/Right & Inside/Outside.',
      hi: 'बड़ा-छोटा, लंबा-छोटा, ऊपर-नीचे, दाएँ-बाएँ और अंदर-बाहर की तुलना सीखें।',
      as: 'ডাঙৰ-সৰু, ওখ-চাপৰ, ওপৰ-তল, সোঁ-বাওঁ আৰু ভিতৰ-বাহিৰ শিকক।',
    },
    instruction: {
      en: 'Compare the picture pair carefully and pick the right size or direction!',
      hi: 'दोनों चित्रों की तुलना करें और सही आकार या दिशा चुनें।',
      as: 'ছবিযোৰা ভালদৰে তুলনা কৰি সঠিক আকাৰ বা দিশ বাছনি কৰক।',
    },
    categoryLabel: { en: 'Visual Learning', hi: 'दृश्य शिक्षा', as: 'দৃশ্য শিক্ষা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'fruits-veg-nature',
    centre: 'visual-learning',
    categories: ['general-knowledge', 'science'],
    ages: ['4-5', '6-7'],
    emoji: '🥭',
    pastelBg: 'bg-[#FFE4E6]',
    borderClass: 'border-rose-200',
    title: { en: 'Fruits, Veggies, Birds & Insects', hi: 'फल, सब्ज़ी, पक्षी और कीट', as: 'ফল, পাচলি, চৰাই আৰু পতংগ' },
    shortDesc: {
      en: 'Sort mangoes, carrots, peacocks, butterflies & more into the right nature group.',
      hi: 'आम, गाजर, मोर और तितली को उनके सही प्रकृति समूह में पहचानें।',
      as: 'আম, গাজৰ, ময়ূৰ আৰু পখিলাক সঠিক প্ৰাকৃতিক ভাগত চিনাক্ত কৰক।',
    },
    instruction: {
      en: 'Look at the bright nature picture and tap whether it is a Fruit, Vegetable, Bird, or Insect.',
      hi: 'चित्र देखकर बताएँ कि यह फल, सब्ज़ी, पक्षी या कीट है।',
      as: 'ছবিখন চাই ই ফল, পাচলি, চৰাই নে পতংগ বাছনি কৰক।',
    },
    categoryLabel: { en: 'Visual Learning', hi: 'दृश्य शिक्षा', as: 'দৃশ্য শিক্ষা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'transport-explorer',
    centre: 'visual-learning',
    categories: ['general-knowledge'],
    ages: ['4-5', '6-7'],
    emoji: '✈️',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    title: { en: 'Transport Explorer', hi: 'यातायात के साधन', as: 'যান-বাহন পৰিচয়' },
    shortDesc: {
      en: 'Discover Land, Water, and Air transport from bicycles and trains to boats and planes.',
      hi: 'ज़मीन, जल और हवाई यातायात के वाहनों को पहचानना सीखें।',
      as: 'স্থলপথ, জলপথ আৰু আকাশী পথৰ যান-বাহন চিনি লওক।',
    },
    instruction: {
      en: 'See the vehicle and tap whether it travels on Land, Water, or in the Air!',
      hi: 'वाहन देखें और बताएँ कि वह ज़मीन, पानी या हवा में चलता है।',
      as: 'বাহনখন চাই ই স্থলপথ, জলপথ নে আকাশী পথত চলে বাছনি কৰক।',
    },
    categoryLabel: { en: 'Visual Learning', hi: 'दृश्य शिक्षा', as: 'দৃশ্য শিক্ষা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'body-five-senses',
    centre: 'visual-learning',
    categories: ['science'],
    ages: ['4-5', '6-7', '8'],
    emoji: '👀',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    title: { en: 'Human Body & Five Senses', hi: 'मानव शरीर और पाँच इंद्रियाँ', as: 'মানৱ শৰীৰ আৰু পঞ্চইন্দ্ৰিয়' },
    shortDesc: {
      en: 'Learn how our eyes, ears, nose, tongue, and skin help us experience the world.',
      hi: 'जानें कि आँख, कान, नाक, जीभ और त्वचा दुनिया को समझने में कैसे मदद करते हैं।',
      as: 'চকু, কাণ, নাক, জিভা আৰু ছালে আমাক কেনেকৈ সহায় কৰে শিকক।',
    },
    instruction: {
      en: 'Match each everyday discovery (rainbow, rose, music, mango) to the right sense organ!',
      hi: 'हर अनुभव को सही इंद्रिय अंग से मिलाएँ।',
      as: 'প্ৰতিটো অনুভৱক সঠিক ইন্দ্ৰিয়ৰ সৈতে মিলাওক।',
    },
    categoryLabel: { en: 'Visual Learning', hi: 'दृश्य शिक्षा', as: 'দৃশ্য শিক্ষা' },
    ageRange: AGE_4_8,
  },

  // ================= CENTRE 7: SCIENCE & GENERAL KNOWLEDGE (6) =================
  {
    id: 'general-knowledge',
    centre: 'science-gk',
    categories: ['general-knowledge', 'science'],
    ages: ['6-7', '8'],
    emoji: '🌍',
    pastelBg: 'bg-[#CCFBF1]',
    borderClass: 'border-teal-200',
    isExisting: true,
    title: { en: 'Nature & World Quiz', hi: 'प्रकृति और संसार क्विज़', as: 'প্ৰকৃতি আৰু বিশ্ব কুইজ' },
    shortDesc: {
      en: 'Friendly starter science & world questions about sunlight, rainbows, bees & animals.',
      hi: 'धूप, इंद्रधनुष, मधुमक्खी और जानवरों से जुड़े मज़ेदार सवाल।',
      as: 'ৰ’দ, ৰামধেনু, মৌমাখি আৰু প্ৰাণী সম্পৰ্কীয় আমোদজনক প্ৰশ্ন।',
    },
    instruction: {
      en: 'Read each curious question and pick the best answer to unlock a fun nature fact!',
      hi: 'हर रोचक सवाल पढ़ें और सही उत्तर चुनकर मज़ेदार तथ्य जानें।',
      as: 'প্ৰতিটো প্ৰশ্ন পঢ়ি শুদ্ধ উত্তৰ বাছনি কৰি মজাৰ তথ্য শিকক।',
    },
    categoryLabel: { en: 'Science & GK', hi: 'विज्ञान व GK', as: 'বিজ্ঞান আৰু GK' },
    ageRange: AGE_6_8,
  },
  {
    id: 'seasons-weather',
    centre: 'science-gk',
    categories: ['science', 'general-knowledge'],
    ages: ['4-5', '6-7'],
    emoji: '🌦️',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    title: { en: 'Weather & Seasons', hi: 'मौसम और ऋतुएँ', as: 'বতৰ আৰু ঋতু' },
    shortDesc: {
      en: 'Explore Summer, Monsoon, Winter, and Spring with sunny, rainy, and snowy clues.',
      hi: 'गर्मी, बरसात, सर्दी और वसंत ऋतु की खास बातें पहचानें।',
      as: 'গ্ৰীষ্ম, বৰ্ষা, শীত আৰু বসন্ত ঋতুৰ বৈশিষ্ট্য চিনি লওক।',
    },
    instruction: {
      en: 'Look at the weather clues and clothes, then tap the matching season!',
      hi: 'मौसम के संकेत देखकर सही ऋतु चुनें।',
      as: 'বতৰৰ ইংগিত চাই সঠিক ঋতুটো বাছনি কৰক।',
    },
    categoryLabel: { en: 'Science & GK', hi: 'विज्ञान व GK', as: 'বিজ্ঞান আৰু GK' },
    ageRange: AGE_4_7,
  },
  {
    id: 'solar-system',
    centre: 'science-gk',
    categories: ['science'],
    ages: ['6-7', '8'],
    emoji: '🪐',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    title: { en: 'Solar System Explorer', hi: 'सौरमंडल खोजकर्ता', as: 'সৌৰজগত অন্বেষণ' },
    shortDesc: {
      en: 'Tap all 8 planets orbiting the Sun to read fun facts, then take the space quiz!',
      hi: 'सूरज के चारों ओर घूमते 8 ग्रहों को जानें और अंतरिक्ष क्विज़ खेलें।',
      as: 'সূৰ্যৰ চাৰিওফালে ঘূৰা ৮টা গ্ৰহৰ বিষয়ে শিকক আৰু মহাকাশ কুইজ খেলক।',
    },
    instruction: {
      en: 'Tap any planet on our Solar System map to learn its secret, then answer the quiz below!',
      hi: 'सौरमंडल के किसी भी ग्रह पर टैप कर जानकारी पढ़ें, फिर क्विज़ खेलें।',
      as: 'সৌৰজগতৰ যিকোনো গ্ৰহত টেপ কৰি তথ্য পঢ়ক, তাৰপাছত কুইজ খেলক।',
    },
    categoryLabel: { en: 'Science & GK', hi: 'विज्ञान व GK', as: 'বিজ্ঞান আৰু GK' },
    ageRange: AGE_6_8,
  },
  {
    id: 'living-plants-habitats',
    centre: 'science-gk',
    categories: ['science'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🌿',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    title: { en: 'Living Things, Plants & Habitats', hi: 'जीवित चीज़ें, पौधे और आवास', as: 'জীৱ-জড়, গছ আৰু বাসস্থান' },
    shortDesc: {
      en: 'Discover living vs non-living things, roots & leaves, and where animals make their homes.',
      hi: 'जीवित-निर्जीव, पौधे के भाग और जानवरों के आवास पहचानें।',
      as: 'জীৱিত-নিৰ্জীৱ, গছৰ অংশ আৰু প্ৰাণীৰ বাসস্থানৰ বিষয়ে শিকক।',
    },
    instruction: {
      en: 'Explore nature clues and choose the right living thing, plant part, or animal home!',
      hi: 'प्रकृति के संकेतों से सही जीव, पौधे का भाग या आवास चुनें।',
      as: 'প্ৰকৃতিৰ ইংগিত চাই শুদ্ধ উত্তৰটো বাছনি কৰক।',
    },
    categoryLabel: { en: 'Science & GK', hi: 'विज्ञान व GK', as: 'বিজ্ঞান আৰু GK' },
    ageRange: AGE_4_8,
  },
  {
    id: 'food-nutrition',
    centre: 'science-gk',
    categories: ['science', 'general-knowledge'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🥗',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    title: { en: 'Food & Healthy Nutrition', hi: 'भोजन और स्वस्थ पोषण', as: 'খাদ্য আৰু সুস্থ পুষ্টি' },
    shortDesc: {
      en: 'Learn about healthy fruits, milk, clean water, and balanced energy meals.',
      hi: 'ताज़े फल, दूध, साफ़ पानी और संतुलित भोजन का महत्व जानें।',
      as: 'সতেজ ফল, গাখীৰ, বিশুদ্ধ পানী আৰু সুষম আহাৰৰ গুৰুত্ব শিকক।',
    },
    instruction: {
      en: 'Choose the healthiest food or drink that helps children grow strong and bright!',
      hi: 'सबसे पौष्टिक भोजन या पेय चुनें जो शरीर को मज़बूत बनाता है।',
      as: 'শিশুৰ শৰীৰ সুস্থ-সবল কৰা আটাইতকৈ ভাল খাদ্য বাছনি কৰক।',
    },
    categoryLabel: { en: 'Science & GK', hi: 'विज्ञान व GK', as: 'বিজ্ঞান আৰু GK' },
    ageRange: AGE_4_8,
  },
  {
    id: 'helpers-safety-habits',
    centre: 'science-gk',
    categories: ['general-knowledge'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🚦',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    title: { en: 'Helpers, Road Safety & Hygiene', hi: 'मददगार, सड़क सुरक्षा और स्वच्छता', as: 'সহায়ক, পথ সুৰক্ষা আৰু পৰিচ্ছন্নতা' },
    shortDesc: {
      en: 'Meet doctors & firefighters, learn traffic lights & zebra crossing, and daily good habits.',
      hi: 'डॉक्टर, दमकल, ट्रैफ़िक लाइट, ज़ेबरा क्रॉसिंग और अच्छी स्वच्छता आदतें सीखें।',
      as: 'ডাক্তৰ, অগ্নিনিৰ্বাপক, ট্ৰেফিক লাইট, জেব্ৰা ক্ৰছিং আৰু দৈনন্দিন ভাল অভ্যাস শিকক।',
    },
    instruction: {
      en: 'Pick the safe and helpful choice for road safety, community helpers, and daily hygiene!',
      hi: 'सड़क सुरक्षा, मददगारों और स्वच्छता से जुड़ा सही विकल्प चुनें।',
      as: 'পথ সুৰক্ষা, সহায়ক আৰু পৰিচ্ছন্নতাৰ শুদ্ধ উত্তৰ বাছনি কৰক।',
    },
    categoryLabel: { en: 'Science & GK', hi: 'सामान्य ज्ञान', as: 'সাধাৰণ জ্ঞান' },
    ageRange: AGE_4_8,
  },

  // ================= ADAPTIVE GAMES FOR AGES 6–8 (4) =================
  {
    id: 'adaptive-mental-math',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['6-7', '8'],
    emoji: '🚀',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    isAdaptive: true,
    title: {
      en: 'Adaptive Mental Math Quest',
      hi: 'एडेप्टिव मानसिक गणित अभियान',
      as: 'এডাপ্টিভ মানসিক গণিত অভিযান',
    },
    shortDesc: {
      en: 'Smart 3-tier math challenges (addition, multiplication & word puzzles) that gently adapt to your pace.',
      hi: '3-स्तरीय गणित चुनौती (जोड़, गुणा और शब्द पहेलियाँ) जो बच्चे की गति के अनुसार बदलती है।',
      as: '৩টা স্তৰৰ গণিত প্ৰত্যাহ্বান (যোগ, পূৰণ আৰু শব্দ সমস্যা) যি শিশুৰ গতি অনুসৰি আগবাঢ়ে।',
    },
    instruction: {
      en: 'Answer 2 in a row to level up from Warm-Up → Explorer → Master! Tap Show Clue anytime.',
      hi: 'लगातार 2 सही उत्तर देकर अगले स्तर पर पहुँचें! कभी भी संकेत (Clue) देखें।',
      as: 'একেৰাহে ২টা শুদ্ধ উত্তৰ দি পৰৱৰ্তী স্তৰলৈ যাওক! প্ৰয়োজনত ইংগিত চাওক।',
    },
    categoryLabel: { en: 'Adaptive 6–8 · Math', hi: 'एडेप्टिव 6–8 · गणित', as: 'এডাপ্টিভ ৬–৮ · গণিত' },
    ageRange: AGE_6_8,
  },
  {
    id: 'adaptive-reading-grammar',
    centre: 'language-centre',
    categories: ['english'],
    ages: ['6-7', '8'],
    emoji: '📖',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    isAdaptive: true,
    title: {
      en: 'Adaptive Reading & Grammar Lab',
      hi: 'एडेप्टिव पठन और व्याकरण लैब',
      as: 'এডাপ্টিভ পাঠ আৰু ব্যাকৰণ কেন্দ্ৰ',
    },
    shortDesc: {
      en: 'Story comprehension, nouns/verbs/adjectives, synonyms & punctuation that grow smarter with every round.',
      hi: 'कहानी समझ, संज्ञा-क्रिया-विशेषण और समानार्थी शब्दों का स्तर-अनुसार अभ्यास।',
      as: 'গল্প বুজা, বিশেষ্য-ক্ৰিয়া-বিশেষণ আৰু সমাৰ্থক শব্দৰ স্তৰ অনুসৰি অভ্যাস।',
    },
    instruction: {
      en: 'Read each short passage calmly and choose the best answer — difficulty adapts smoothly with you!',
      hi: 'छोटी कहानी ध्यान से पढ़ें और सही उत्तर चुनें — स्तर अपने आप आपके साथ बढ़ेगा।',
      as: 'চুটি পাঠটো মনোযোগেৰে পঢ়ি সঠিক উত্তৰ বাছনি কৰক — স্তৰ নিজে আগবাঢ়িব।',
    },
    categoryLabel: { en: 'Adaptive 6–8 · Reading', hi: 'एडेप्टिव 6–8 · भाषा', as: 'এডাপ্টিভ ৬–৮ · ভাষা' },
    ageRange: AGE_6_8,
  },
  {
    id: 'adaptive-fractions-money',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['6-7', '8'],
    emoji: '🍕',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    isAdaptive: true,
    title: {
      en: 'Adaptive Fractions & Rupee Shop',
      hi: 'एडेप्टिव भिन्न और रुपया दुकान',
      as: 'এডাপ্টিভ ভগ্নাংশ আৰু টকাৰ দোকান',
    },
    shortDesc: {
      en: 'Explore pizza halves, quarters, thirds & Indian Rupee (₹) shopping change across 3 smart difficulty tiers.',
      hi: 'पिज़्ज़ा के आधे-चौथाई भाग और भारतीय रुपये (₹) के लेन-देन का 3-स्तरीय स्मार्ट अभ्यास।',
      as: 'ভগ্নাংশ (১/২, ১/৪, ৩/৪) আৰু ভাৰতীয় টকা (₹) হিচাপৰ ৩টা স্তৰৰ স্মাৰ্ট খেল।',
    },
    instruction: {
      en: 'Solve real-life fraction & Rupee shop puzzles — no timer, with step-by-step clues!',
      hi: 'भिन्न और रुपये की आसान पहेलियाँ हल करें — बिना किसी टाइमर के।',
      as: 'ভগ্নাংশ আৰু টকা-পইচাৰ সাঁথৰ সমাধান কৰক — কোনো সময়সীমা নাই।',
    },
    categoryLabel: { en: 'Adaptive 6–8 · Math', hi: 'एडेप्टिव 6–8 · गणित', as: 'এডাপ্টিভ ৬–৮ · গণিত' },
    ageRange: AGE_6_8,
  },
  {
    id: 'adaptive-science-logic',
    centre: 'science-gk',
    categories: ['science', 'puzzles'],
    ages: ['6-7', '8'],
    emoji: '🔬',
    pastelBg: 'bg-[#CCFBF1]',
    borderClass: 'border-teal-200',
    isAdaptive: true,
    title: {
      en: 'Adaptive Science & Logic Detective',
      hi: 'एडेप्टिव विज्ञान और तर्क जासूस',
      as: 'এডাপ্টিভ বিজ্ঞান আৰু যুক্তি অনুসন্ধান',
    },
    shortDesc: {
      en: 'Water cycle, ecosystems, space facts, and clever deduction riddles tailored for curious 6–8 year olds.',
      hi: 'जल चक्र, अंतरिक्ष, खाद्य श्रृंखला और चतुर तर्क पहेलियाँ जो 6–8 वर्ष के बच्चों के साथ बढ़ती हैं।',
      as: 'জলচক্ৰ, মহাকাশ, খাদ্য-শৃংখল আৰু যুক্তি সাঁথৰ ৬–৮ বছৰীয়া কৌতূহলী শিশুৰ বাবে।',
    },
    instruction: {
      en: 'Put on your detective hat! Use clues to solve science mysteries and climb up to Master tier.',
      hi: 'विज्ञान और तर्क के रहस्य सुलझाएँ और मास्टर स्तर तक पहुँचें!',
      as: 'বিজ্ঞান আৰু যুক্তিৰ ৰহস্য সমাধান কৰি মাষ্টাৰ স্তৰলৈ আগবাঢ়ক!',
    },
    categoryLabel: { en: 'Adaptive 6–8 · Science', hi: 'एडेप्टिव 6–8 · विज्ञान', as: 'এডাপ্টিভ ৬–৮ · বিজ্ঞান' },
    ageRange: AGE_6_8,
  },
  // ================= 20 NEW PLAYABLE GAMES, BATCHES 1–3 (30 GAMES), 30 ACTIVITIES & 50 FUN ACTIVITIES =================
  ...NEW_GAMES_CATALOG,
  ...BATCH1_GAMES_CATALOG,
  ...BATCH2_GAMES_CATALOG,
  ...BATCH3_GAMES_CATALOG,
  ...NEW_ACTIVITIES_CATALOG,
  ...FUN_ACTIVITIES_50_CATALOG,
];

export function getActivityById(id: GameId): ActivityCatalogItem {
  const found = ACTIVITIES_CATALOG.find((a) => a.id === id);
  if (!found) {
    return ACTIVITIES_CATALOG[0];
  }
  return found;
}

export function getNextPlayableGame(
  currentId: GameId,
  pool: ActivityCatalogItem[] = ACTIVITIES_CATALOG
): ActivityCatalogItem | null {
  const current = ACTIVITIES_CATALOG.find((a) => a.id === currentId);
  const currentKind: ActivityContentKind = current?.contentKind ?? 'game';
  const sameKindPool = pool.filter((a) => (a.contentKind ?? 'game') === currentKind);
  const effectivePool =
    sameKindPool.length > 1
      ? sameKindPool
      : ACTIVITIES_CATALOG.filter((a) => (a.contentKind ?? 'game') === currentKind);
  if (effectivePool.length <= 1) return null;
  const idx = effectivePool.findIndex((a) => a.id === currentId);
  if (idx === -1) return effectivePool[0];
  return effectivePool[(idx + 1) % effectivePool.length];
}

export function filterActivities(params: {
  centre?: LearningCentreId | 'all';
  category?: CategoryId | 'all';
  age?: AgeBand | 'all';
  adaptiveOnly?: boolean;
  contentKind?: ActivityContentKind | 'all';
  searchQuery?: string;
}): ActivityCatalogItem[] {
  const query = params.searchQuery?.trim().toLowerCase() ?? '';
  return ACTIVITIES_CATALOG.filter((item) => {
    if (params.centre && params.centre !== 'all' && item.centre !== params.centre) {
      return false;
    }
    if (
      params.category &&
      params.category !== 'all' &&
      !item.categories.includes(params.category)
    ) {
      return false;
    }
    if (params.age && params.age !== 'all' && !item.ages.includes(params.age)) {
      return false;
    }
    if (params.adaptiveOnly && !item.isAdaptive) {
      return false;
    }
    if (params.contentKind && params.contentKind !== 'all') {
      const itemKind: ActivityContentKind = item.contentKind ?? 'game';
      if (itemKind !== params.contentKind) {
        return false;
      }
    }
    if (query) {
      const haystack = [
        item.title.en,
        item.title.hi,
        item.title.as,
        item.title.bn ?? '',
        item.shortDesc.en,
        item.shortDesc.hi,
        item.shortDesc.as,
        item.shortDesc.bn ?? '',
        item.categoryLabel.en,
        item.categoryLabel.hi,
        item.categoryLabel.as,
        item.categoryLabel.bn ?? '',
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });
}
