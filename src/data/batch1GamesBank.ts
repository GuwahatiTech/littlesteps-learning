import {
  AgeBand,
  Batch1GameId,
  CategoryId,
  GameDifficulty,
  Language,
  LearningCentreId,
  LocalizedText,
} from '../types/learning';

export interface Batch1CatalogMeta {
  id: Batch1GameId;
  centre: LearningCentreId;
  categories: CategoryId[];
  ages: AgeBand[];
  emoji: string;
  pastelBg: string;
  borderClass: string;
  contentKind: 'game';
  title: LocalizedText;
  shortDesc: LocalizedText;
  instruction: LocalizedText;
  categoryLabel: LocalizedText;
  ageRange: LocalizedText;
}

const L = (en: string, hi: string, as: string, bn: string): LocalizedText => ({
  en,
  hi,
  as,
  bn,
});

const AGE_4_7 = L('Ages 4–7', '4–7 वर्ष', '৪–৭ বছৰ', '৪–৭ বছর');
const AGE_4_8 = L('Ages 4–8', '4–8 वर्ष', '৪–৮ বছৰ', '৪–৮ বছর');
const AGE_5_8 = L('Ages 5–8', '5–8 वर्ष', '৫–৮ বছৰ', '৫–৮ বছর');
const AGE_6_8 = L('Ages 6–8', '6–8 वर्ष', '৬–৮ বছৰ', '৬–৮ বছর');

export const BATCH1_GAMES_CATALOG: Batch1CatalogMeta[] = [
  {
    id: 'b1-coin-piggy-bank',
    centre: 'number-centre',
    categories: ['mathematics', 'general-knowledge'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🐷',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    contentKind: 'game',
    title: L(
      'Piggy Bank Rupee Counter',
      'गुल्लक रुपया गिनती खेल',
      'পিগি বেংক টকা গণনা খেল',
      'পিগি ব্যাংক টাকা গোনা খেলা'
    ),
    shortDesc: L(
      'Drop ₹1, ₹2, ₹5 and ₹10 coins into the smiling piggy bank to match the exact toy price!',
      'खिलौने की सही कीमत बनाने के लिए गुल्लक में ₹1, ₹2, ₹5 और ₹10 के सिक्के डालें!',
      'খেলনাৰ সঠিক মূল্য গঢ়িবলৈ পিগি বেংকত ₹১, ₹২, ₹৫ আৰু ₹১০ৰ মুদ্ৰা পেলাওক!',
      'খেলনার ঠিক দাম মেলাতে পিগি ব্যাংকে ₹১, ₹২, ₹৫ ও ₹১০-এর কয়েন ফেলো!'
    ),
    instruction: L(
      'Tap the rupee coins below to drop them into the piggy bank until your total matches the price tag!',
      'नीचे दिए गए सिक्कों पर टैप करें और कीमत के बराबर रुपये जोड़ें!',
      'তলৰ টকাৰ মুদ্ৰাবোৰত টেপ কৰি সঠিক মূল্যৰ সমান যোগফল বনাওক!',
      'নিচের টাকার কয়েনে ট্যাপ করে খেলনার দামের সমান টাকা জমাও!'
    ),
    categoryLabel: L('Money Math', 'मुद्रा गणित', 'মুদ্ৰা গণিত', 'টাকার গণিত'),
    ageRange: AGE_5_8,
  },
  {
    id: 'b1-times-array-garden',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['6-7', '8'],
    emoji: '🍓',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    contentKind: 'game',
    title: L(
      'Garden Array Multiplier',
      'बगीचा गुणा सारणी खेल',
      'বাগিচাৰ পূৰণ শাৰী খেল',
      'বাগানের গুণ-সারি খেলা'
    ),
    shortDesc: L(
      'Tap garden rows to skip-count flowers & berries and master early multiplication arrays!',
      'बगीचे की पंक्तियों पर टैप कर फूल-फल गिनें और मज़े से गुणा (Multiplication) सीखें!',
      'বাগিচাৰ শাৰীবোৰত টেপ কৰি ফুল-ফল গণক আৰু সহজে পূৰণ শিকক!',
      'বাগানের সারিতে ট্যাপ করে ফুল-ফল গোনো আর মজার ছলে গুণ শেখো!'
    ),
    instruction: L(
      'Tap each garden row to count by groups, then choose the total number of treats!',
      'हर पंक्ति पर टैप करके समूह में गिनें और सही कुल संख्या चुनें!',
      'প্ৰতিটো শাৰীত টেপ কৰি দলত গণনা কৰক আৰু শুদ্ধ মুঠ সংখ্যা বাছক!',
      'প্রতিটি সারিতে ট্যাপ করে দল ধরে গোনো আর সঠিক মোট সংখ্যা বেছে নাও!'
    ),
    categoryLabel: L('Multiplication', 'गुणा खेल', 'পূৰণ খেল', 'গুণ খেলা'),
    ageRange: AGE_6_8,
  },
  {
    id: 'b1-vowel-train-builder',
    centre: 'language-centre',
    categories: ['english'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🚂',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    contentKind: 'game',
    title: L(
      'Missing Vowel Express',
      'मिसिंग वॉवेल एक्सप्रेस (अंग्रेज़ी)',
      'মিচিং ভাৱেল এক্সপ্ৰেছ (ইংৰাজী)',
      'মিসিং ভাওয়েল এক্সপ্রেস (ইংরেজি)'
    ),
    shortDesc: L(
      'Load the missing A, E, I, O, U or vowel team ticket into the train car to complete each English word!',
      'ट्रेन के डिब्बे में सही अंग्रेज़ी स्वर (A, E, I, O, U) भरें और पूरा शब्द बनाएँ!',
      'ৰেলৰ ডবাত শুদ্ধ ইংৰাজী স্বৰবৰ্ণ (A, E, I, O, U) ভৰাই শব্দটো সম্পূৰ্ণ কৰক!',
      'ট্রেনের বগিতে সঠিক ইংরেজি স্বরবর্ণ (A, E, I, O, U) বসিয়ে শব্দ সম্পূর্ণ করো!'
    ),
    instruction: L(
      'Listen to the word, look at the picture, and tap the missing vowel ticket for the train car!',
      'शब्द सुनें, चित्र देखें और ट्रेन के खाली डिब्बे के लिए सही स्वर चुनें!',
      'শব্দটো শুনক, ছবি চাওক আৰু খালী ডবাৰ বাবে শুদ্ধ স্বৰবৰ্ণ বাছক!',
      'শব্দটি শোনো, ছবি দেখো আর খালি বগির জন্য সঠিক স্বরবর্ণটি বেছে নাও!'
    ),
    categoryLabel: L('English Phonics', 'अंग्रेज़ी स्वर', 'ইংৰাজী ধ্বনি', 'ইংরেজি ফনিক্স'),
    ageRange: AGE_4_7,
  },
  {
    id: 'b1-hindi-shabd-jodo',
    centre: 'language-centre',
    categories: ['hindi'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🪷',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    contentKind: 'game',
    title: L(
      'Hindi Word Tile Builder',
      'हिंदी शब्द जोड़ो खेल',
      'হিন্দী শব্দ গঢ়া খেল',
      'হিন্দি শব্দ গঠন খেলা'
    ),
    shortDesc: L(
      'Tap Hindi अक्षर and मात्रा blocks in order to build 2-letter, 3-letter and मात्रा words with audio!',
      'अक्षर और मात्रा के टाइल सही क्रम में जोड़कर सुंदर हिंदी शब्द बनाएँ और उच्चारण सुनें!',
      'হিন্দী আখৰ আৰু মাত্ৰা সঠিক ক্ৰমত সজাই ছবিৰ শব্দ গঠন কৰক!',
      'হিন্দি অক্ষর ও মাত্রার টাইলস সাজিয়ে ছবির সাথে মিলিয়ে শব্দ তৈরি করো!'
    ),
    instruction: L(
      'Look at the picture, tap Listen, and click the Hindi letter blocks in order to build the word!',
      'चित्र देखें, आवाज़ सुनें और सही क्रम में हिंदी अक्षर चुनकर शब्द बनाएँ!',
      'ছবিখন চাই শুনি লওক আৰু সঠিক ক্ৰমত হিন্দী আখৰ বাছনি কৰি শব্দ বনাওক!',
      'ছবি দেখে শুনে নাও এবং সঠিক ক্রমে হিন্দি অক্ষরগুলো বেছে শব্দ বানাও!'
    ),
    categoryLabel: L('Hindi Words', 'हिंदी शब्द', 'হিন্দী শব্দ', 'হিন্দি শব্দ'),
    ageRange: AGE_5_8,
  },
  {
    id: 'b1-assamese-shobdo-gohon',
    centre: 'language-centre',
    categories: ['assamese'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🦏',
    pastelBg: 'bg-[#CCFBF1]',
    borderClass: 'border-teal-200',
    contentKind: 'game',
    title: L(
      'Assamese Word Tile Builder',
      'असमिया शब्द बनाओ खेल',
      'অসমীয়া শব্দ গঢ়া খেল',
      'অসমীয়া শব্দ গঠন খেলা'
    ),
    shortDesc: L(
      'Combine Assamese আখৰ (including ৰ & ৱ) and স্বৰচিহ্ন tiles to spell illustrated words across 3 levels!',
      'असमिया अक्षर (ৰ, ৱ सहित) और मात्रा ब्लॉक जोड़कर चित्रों के शब्द बनाएँ!',
      'অসমীয়া আখৰ (ৰ, ৱ সহ) আৰু স্বৰচিহ্ন সজাই তিনিটা স্তৰত শব্দ গঠন কৰক!',
      'অসমীয়া অক্ষর (ৰ, ৱ সহ) ও স্বরচিহ্ন সাজিয়ে তিনটি ধাপে শব্দ তৈরি করো!'
    ),
    instruction: L(
      'Look at the picture clue and tap the Assamese letter tiles in order to form the word!',
      'चित्र देखें और असमिया अक्षर टाइल सही क्रम में टैप कर शब्द बनाएँ!',
      'ছবিখন চাওক আৰু অসমীয়া আখৰৰ ব্লকবোৰ শুদ্ধ ক্ৰমত টিপি শব্দ বনাওক!',
      'ছবিটি দেখো আর অসমীয়া অক্ষরের টাইলস সঠিক ক্রমে ট্যাপ করে শব্দ বানাও!'
    ),
    categoryLabel: L('Assamese Words', 'असमिया शब्द', 'অসমীয়া শব্দ', 'অসমীয়া শব্দ'),
    ageRange: AGE_5_8,
  },
  {
    id: 'b1-bengali-shobdo-gothon',
    centre: 'language-centre',
    categories: ['bengali'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🐯',
    pastelBg: 'bg-[#FFE4E6]',
    borderClass: 'border-rose-200',
    contentKind: 'game',
    title: L(
      'Bengali Word Tile Builder',
      'बांग्ला शब्द बनाओ खेल',
      'বাংলা শব্দ গঢ়া খেল',
      'বাংলা শব্দ গঠন খেলা'
    ),
    shortDesc: L(
      'Tap Bengali বর্ণ and কার-চিহ্ন blocks in order to build illustrated 2-letter, 3-letter & কার words!',
      'बांग्ला वर्ण और कार-चिह्न ब्लॉक सही क्रम में जोड़कर चित्रों के बांग्ला शब्द बनाएँ!',
      'বাংলা বৰ্ণ আৰু কাৰ-চিহ্ন সজাই ছবিৰ লগত মিলাই বাংলা শব্দ গঠন কৰক!',
      'বাংলা বর্ণ ও কার-চিহ্নের ব্লক সাজিয়ে ২-অক্ষর, ৩-অক্ষর ও কার-যুক্ত শব্দ তৈরি করো!'
    ),
    instruction: L(
      'Look at the picture, listen in Bengali, and tap the letter tiles in order to build the word!',
      'चित्र देखें, बांग्ला उच्चारण सुनें और सही क्रम में अक्षर टैप कर शब्द बनाएँ!',
      'ছবিখন চাই বাংলা উচ্চাৰণ শুনক আৰু শুদ্ধ ক্ৰমত বৰ্ণ টিপি শব্দ বনাওক!',
      'ছবিটি দেখো, বাংলা উচ্চারণ শোনো এবং সঠিক ক্রমে বর্ণে ট্যাপ করে শব্দটি বানাও!'
    ),
    categoryLabel: L('Bengali Words', 'बांग्ला शब्द', 'বাংলা শব্দ', 'বাংলা শব্দ'),
    ageRange: AGE_5_8,
  },
  {
    id: 'b1-firefly-memory-grid',
    centre: 'memory-brain',
    categories: ['brain-games'],
    ages: ['4-5', '6-7', '8'],
    emoji: '✨',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    contentKind: 'game',
    title: L(
      'Firefly Garden Memory',
      'जुगनू बगीचा स्मृति खेल',
      'জোনাকী পৰুৱা স্মৃতি খেল',
      'জোনাকি বাগান স্মৃতি খেলা'
    ),
    shortDesc: L(
      'Watch glowing fireflies light up the garden leaves, then tap every leaf where they hid!',
      'बगीचे की पत्तियों पर चमकते जुगनू देखें और याद करके सही पत्तियों पर टैप करें!',
      'বাগিচাৰ পাতত জোনাকী পৰুৱাবোৰ ক’ত জ্বলি উঠিল মনত ৰাখি সেই পাতবোৰত টেপ কৰক!',
      'বাগানের পাতায় জোনাকিরা কোথায় জ্বলে উঠল মনে রাখো, তারপর সেই পাতায় ট্যাপ করো!'
    ),
    instruction: L(
      'Watch carefully while the fireflies glow, then tap the exact leaves where they appeared!',
      'जुगनुओं को ध्यान से चमकते देखें, फिर ठीक उन्हीं पत्तियों पर टैप करें!',
      'জোনাকী পৰুৱাবোৰ জ্বলি থকা ঠাই মনত ৰাখক আৰু পাছত সেই পাতবোৰত টিপক!',
      'জোনাকিরা কোথায় জ্বলছে মন দিয়ে দেখো, তারপর সেই পাতাগুলোতে ট্যাপ করো!'
    ),
    categoryLabel: L('Visual Memory', 'स्मृति खेल', 'স্মৃতি খেল', 'স্মৃতি খেলা'),
    ageRange: AGE_4_8,
  },
  {
    id: 'b1-pattern-quilt-matrix',
    centre: 'puzzle-centre',
    categories: ['shapes-patterns', 'puzzles'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🔷',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    contentKind: 'game',
    title: L(
      'Pattern Quilt Detective',
      'पैटर्न रज़ाई जासूस पहेली',
      'আৰ্হি কুইল্ট চোৰাংচোৱা সাঁথৰ',
      'প্যাটার্ন কুইল্ট গোয়েন্দা ধাঁধা'
    ),
    shortDesc: L(
      'Spot the secret shape and colour rule in a 2×2 or 3×3 pastel quilt to pick the missing patch!',
      '2×2 या 3×3 रंगीन आकार पैटर्न का नियम पहचानें और गायब टुकड़ा चुनें!',
      '২×২ বা ৩×৩ ৰঙীন আকৃতিৰ আৰ্হিটো বুজি হেৰুওৱা টুকুৰাটো বাছনি কৰক!',
      '২×২ বা ৩×৩ রঙিন আকৃতির প্যাটার্ন বুঝে হারানো টুকরোটি বেছে নাও!'
    ),
    instruction: L(
      'Look across each row and down each column of the quilt, then tap the missing shape patch!',
      'हर पंक्ति और स्तंभ का पैटर्न देखें और गायब आकार वाला टुकड़ा चुनें!',
      'প্ৰতিটো শাৰী আৰু স্তম্ভৰ আৰ্হি চাই খালী ঠাইৰ শুদ্ধ টুকুৰাটো বাছক!',
      'প্রতিটি সারি আর কলামের নিয়ম দেখে খালি ঘরের সঠিক টুকরোটি বেছে নাও!'
    ),
    categoryLabel: L('Pattern Logic', 'पैटर्न तर्क', 'আৰ্হি যুক্তি', 'প্যাটার্ন যুক্তি'),
    ageRange: AGE_5_8,
  },
  {
    id: 'b1-food-chain-builder',
    centre: 'science-gk',
    categories: ['science', 'general-knowledge'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🌿',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    contentKind: 'game',
    title: L(
      'Nature Food Chain Builder',
      'प्रकृति खाद्य शृंखला खेल',
      'প্ৰকৃতিৰ খাদ্য শৃংখল খেল',
      'প্রকৃতির খাদ্য শৃঙ্খল খেলা'
    ),
    shortDesc: L(
      'Connect Sun, plants, insects and animals in the right order to complete real nature food chains!',
      'सूरज, पौधों और जानवरों को सही क्रम में जोड़कर प्रकृति की खाद्य शृंखला पूरी करें!',
      'বেলি, উদ্ভিদ আৰু প্ৰাণীক সঠিক ক্ৰমত সজাই প্ৰকৃতিৰ খাদ্য শৃংখল সম্পূৰ্ণ কৰক!',
      'সূর্য, গাছপালা ও প্রাণীদের সঠিক ক্রমে সাজিয়ে প্রকৃতির খাদ্য শৃঙ্খল তৈরি করো!'
    ),
    instruction: L(
      'Tap the nature cards in order from the energy source (Sun or Plant) to the final eater!',
      'ऊर्जा के स्रोत (सूरज या पौधे) से शुरू करके सही क्रम में कार्ड पर टैप करें!',
      'শক্তিৰ উৎস (বেলি বা উদ্ভিদ)ৰ পৰা আৰম্ভ কৰি সঠিক ক্ৰমত কাৰ্ডবোৰত টেপ কৰক!',
      'শক্তির উৎস (সূর্য বা গাছ) থেকে শুরু করে সঠিক ক্রমে কার্ডগুলোতে ট্যাপ করো!'
    ),
    categoryLabel: L('Nature Science', 'प्रकृति विज्ञान', 'প্ৰকৃতি বিজ্ঞান', 'প্রকৃতি বিজ্ঞান'),
    ageRange: AGE_5_8,
  },
  {
    id: 'b1-pixel-mosaic-studio',
    centre: 'drawing-studio',
    categories: ['drawing', 'shapes-patterns'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🎨',
    pastelBg: 'bg-[#FEF9C3]',
    borderClass: 'border-yellow-200',
    contentKind: 'game',
    title: L(
      'Pixel Art Mosaic Copy',
      'पिक्सेल आर्ट मोज़ेक चित्रकला',
      'পিক্সেল আৰ্ট ম’জেইক চিত্ৰকলা',
      'পিক্সেল আর্ট মোজাইক আঁকা'
    ),
    shortDesc: L(
      'Pick pastel paint pots and colour the tiles to recreate cute hearts, flowers, ducks & rockets!',
      'रंग चुनें और टाइलों में भरकर दिल, फूल, बत्तख और रॉकेट की पिक्सेल तस्वीर बनाएँ!',
      'ৰং বাছনি কৰি বৰ্গবোৰ ৰঙীন কৰক আৰু ফুল, হাঁহ, হৃদয় ও ৰকেটৰ ছবি আঁকক!',
      'রং বেছে ঘরগুলোতে বসিয়ে ফুল, হাঁস, হৃদয় আর রকেটের পিক্সেল ছবি আঁকো!'
    ),
    instruction: L(
      'Pick a paint colour below and tap the empty grid squares to copy the picture on the left!',
      'नीचे से रंग चुनें और बाईं ओर के चित्र जैसा बनाने के लिए खाली खानों पर टैप करें!',
      'তলৰ পৰা ৰং বাছক আৰু বাঁওফালৰ ছবিখনৰ দৰে খালী ঘৰবোৰ ৰঙীন কৰক!',
      'নিচ থেকে রং বেছে বাম পাশের ছবির মতো করে খালি ঘরগুলো রঙিন করো!'
    ),
    categoryLabel: L('Creative Pixel Art', 'रचनात्मक चित्रकला', 'সৃজনীশীল চিত্ৰকলা', 'সৃজনশীল আঁকা'),
    ageRange: AGE_4_8,
  },
];

export const BATCH1_GAME_ID_SET = new Set<string>(BATCH1_GAMES_CATALOG.map((g) => g.id));

export function isBatch1GameId(id: string): id is Batch1GameId {
  return BATCH1_GAME_ID_SET.has(id);
}

// =========================================================================
// GAME 1: PIGGY BANK RUPEE COUNTER (Mathematics + GK)
// =========================================================================
export interface CoinChallenge {
  id: string;
  emoji: string;
  itemName: LocalizedText;
  targetRupees: number;
  availableCoins: number[];
}

export const COIN_CHALLENGES: Record<GameDifficulty, CoinChallenge[]> = {
  easy: [
    { id: 'c-e1', emoji: '🍭', itemName: L('Sweet Lollipop', 'मीठी लॉलीपॉप', 'মিঠা ললিপপ', 'মিষ্টি ললিপপ'), targetRupees: 4, availableCoins: [1, 2, 5] },
    { id: 'c-e2', emoji: '✏️', itemName: L('Yellow Pencil', 'पीली पेंसिल', 'হালধীয়া পেঞ্চিল', 'হলুদ পেন্সিল'), targetRupees: 6, availableCoins: [1, 2, 5] },
    { id: 'c-e3', emoji: '🎈', itemName: L('Party Balloon', 'रंगीन गुब्बारा', 'ৰঙীন বেলুন', 'রঙিন বেলুন'), targetRupees: 7, availableCoins: [1, 2, 5] },
    { id: 'c-e4', emoji: '🍌', itemName: L('Ripe Banana', 'पका केला', 'পকা কল', 'পাকা কলা'), targetRupees: 8, availableCoins: [1, 2, 5] },
    { id: 'c-e5', emoji: '🧁', itemName: L('Berry Cupcake', 'कपकेक', 'কাপকেক', 'কাপকেক'), targetRupees: 10, availableCoins: [1, 2, 5] },
  ],
  medium: [
    { id: 'c-m1', emoji: '📓', itemName: L('Drawing Notebook', 'ड्रॉइंग कॉपी', 'ছবি অঁকা বহী', 'আঁকার খাতা'), targetRupees: 13, availableCoins: [1, 2, 5, 10] },
    { id: 'c-m2', emoji: '🍦', itemName: L('Mango Ice Cream', 'आम आइसक्रीम', 'আম আইচক্ৰীম', 'আম আইসক্রিম'), targetRupees: 17, availableCoins: [1, 2, 5, 10] },
    { id: 'c-m3', emoji: '🖍️', itemName: L('Crayon Pack', 'रंगीन क्रेयॉन', 'ৰঙীন ক্ৰেয়ন', 'রঙিন ক্রেয়ন'), targetRupees: 20, availableCoins: [1, 2, 5, 10] },
    { id: 'c-m4', emoji: '⚽', itemName: L('Mini Football', 'छोटी फुटबॉल', 'সৰু ফুটবল', 'ছোট ফুটবল'), targetRupees: 24, availableCoins: [1, 2, 5, 10] },
    { id: 'c-m5', emoji: '🪁', itemName: L('Rainbow Kite', 'इंद्रधनुषी पतंग', 'ৰামধেনু চিলা', 'রামধনু ঘুড়ি'), targetRupees: 28, availableCoins: [1, 2, 5, 10] },
  ],
  hard: [
    { id: 'c-h1', emoji: '🧸', itemName: L('Cuddly Teddy', 'प्यारा टेडी', 'মৰমলগা টেডি', 'মিষ্টি টেডি'), targetRupees: 33, availableCoins: [1, 2, 5, 10] },
    { id: 'c-h2', emoji: '📚', itemName: L('Storybook Set', 'कहानी की किताब', 'সাধুকথাৰ কিতাপ', 'গল্পের বই'), targetRupees: 38, availableCoins: [1, 2, 5, 10] },
    { id: 'c-h3', emoji: '🎨', itemName: L('Watercolour Box', 'रंग का डिब्बा', 'ৰঙৰ বাকচ', 'জলরঙের বাক্স'), targetRupees: 42, availableCoins: [1, 2, 5, 10] },
    { id: 'c-h4', emoji: '🚂', itemName: L('Wooden Toy Train', 'लकड़ी की ट्रेन', 'কাঠৰ খেলনা ৰেল', 'কাঠের খেলনা ট্রেন'), targetRupees: 47, availableCoins: [1, 2, 5, 10] },
    { id: 'c-h5', emoji: '🎒', itemName: L('Picnic Backpack', 'पिकनिक बैग', 'পিকনিক বেগ', 'পিকনিক ব্যাগ'), targetRupees: 54, availableCoins: [1, 2, 5, 10] },
  ],
};

export function evaluateCoinSum(
  coins: number[],
  target: number
): { sum: number; status: 'under' | 'exact' | 'over'; diff: number } {
  const sum = coins.reduce((acc, c) => acc + c, 0);
  if (sum === target) return { sum, status: 'exact', diff: 0 };
  if (sum < target) return { sum, status: 'under', diff: target - sum };
  return { sum, status: 'over', diff: sum - target };
}

// =========================================================================
// GAME 2: GARDEN ARRAY MULTIPLIER (Mathematics)
// =========================================================================
export interface ArrayRound {
  id: string;
  rows: number;
  cols: number;
  emoji: string;
  itemPlural: LocalizedText;
  options: number[];
}

export const GARDEN_ARRAY_ROUNDS: Record<GameDifficulty, ArrayRound[]> = {
  easy: [
    { id: 'a-e1', rows: 2, cols: 2, emoji: '🍓', itemPlural: L('strawberries', 'स्ट्रॉबेरी', 'ষ্ট্ৰবেৰী', 'স্ট্রবেরি'), options: [4, 6, 3, 5] },
    { id: 'a-e2', rows: 2, cols: 3, emoji: '🌻', itemPlural: L('sunflowers', 'सूरजमुखी', 'বেলিফুল', 'সূর্যমুখী'), options: [5, 6, 8, 4] },
    { id: 'a-e3', rows: 3, cols: 2, emoji: '🍎', itemPlural: L('apples', 'सेब', 'আপেল', 'আপেল'), options: [6, 5, 9, 8] },
    { id: 'a-e4', rows: 2, cols: 4, emoji: '🥕', itemPlural: L('carrots', 'गाजर', 'গাজৰ', 'গাজর'), options: [6, 8, 10, 7] },
    { id: 'a-e5', rows: 3, cols: 3, emoji: '🌷', itemPlural: L('tulips', 'ट्यूलिप', 'টিউলিপ', 'টিউলিপ'), options: [6, 8, 9, 12] },
  ],
  medium: [
    { id: 'a-m1', rows: 3, cols: 4, emoji: '🍊', itemPlural: L('oranges', 'संतरे', 'সুমথিৰা', 'কমলালেবু'), options: [10, 12, 14, 15] },
    { id: 'a-m2', rows: 4, cols: 3, emoji: '🌼', itemPlural: L('daisies', 'डेज़ी फूल', 'ফুল', 'ডেইজি ফুল'), options: [12, 11, 16, 9] },
    { id: 'a-m3', rows: 4, cols: 4, emoji: '🍇', itemPlural: L('grapes', 'अंगूर', 'আঙুৰ', 'আঙুর'), options: [12, 14, 16, 20] },
    { id: 'a-m4', rows: 3, cols: 5, emoji: '🍑', itemPlural: L('peaches', 'आड़ू', 'আৰু ফল', 'পিচ ফল'), options: [15, 12, 18, 10] },
    { id: 'a-m5', rows: 5, cols: 4, emoji: '🌺', itemPlural: L('hibiscus blooms', 'गुड़हल फूल', 'জবা ফুল', 'জবা ফুল'), options: [16, 20, 24, 18] },
  ],
  hard: [
    { id: 'a-h1', rows: 4, cols: 6, emoji: '🍒', itemPlural: L('cherries', 'चेरी', 'চেৰী', 'চেরি'), options: [20, 24, 28, 22] },
    { id: 'a-h2', rows: 5, cols: 5, emoji: '🌻', itemPlural: L('sunflowers', 'सूरजमुखी', 'বেলিফুল', 'সূর্যমুখী'), options: [20, 25, 30, 15] },
    { id: 'a-h3', rows: 6, cols: 4, emoji: '🍋', itemPlural: L('lemons', 'नींबू', 'নেমু', 'লেবু'), options: [18, 24, 26, 30] },
    { id: 'a-h4', rows: 5, cols: 6, emoji: '🍓', itemPlural: L('strawberries', 'स्ट्रॉबेरी', 'ষ্ট্ৰবেৰী', 'স্ট্রবেরি'), options: [25, 30, 35, 28] },
    { id: 'a-h5', rows: 6, cols: 6, emoji: '🌸', itemPlural: L('blossoms', 'फूल', 'ফুল', 'ফুল'), options: [30, 32, 36, 42] },
  ],
};

// =========================================================================
// GAME 3: MISSING VOWEL EXPRESS (English)
// =========================================================================
export interface VowelTrainRound {
  id: string;
  emoji: string;
  before: string;
  missing: string;
  after: string;
  fullWord: string;
  meaningHint: LocalizedText;
  options: string[];
}

export const VOWEL_TRAIN_ROUNDS: Record<GameDifficulty, VowelTrainRound[]> = {
  easy: [
    { id: 'v-e1', emoji: '🐱', before: 'C', missing: 'A', after: 'T', fullWord: 'CAT', meaningHint: L('A furry pet that says meow', 'बिल्ली (म्याऊँ)', 'মেকুৰী', 'বিড়াল'), options: ['A', 'E', 'I', 'O'] },
    { id: 'v-e2', emoji: '☀️', before: 'S', missing: 'U', after: 'N', fullWord: 'SUN', meaningHint: L('Bright warm star in the sky', 'सूरज', 'বেলি', 'সূর্য'), options: ['A', 'E', 'O', 'U'] },
    { id: 'v-e3', emoji: '🐷', before: 'P', missing: 'I', after: 'G', fullWord: 'PIG', meaningHint: L('A pink farm animal', 'सूअर', 'গাহৰি', 'শূকর'), options: ['A', 'I', 'O', 'U'] },
    { id: 'v-e4', emoji: '🛏️', before: 'B', missing: 'E', after: 'D', fullWord: 'BED', meaningHint: L('Cozy place to sleep at night', 'बिस्तर', 'বিছনা', 'বিছানা'), options: ['A', 'E', 'I', 'U'] },
    { id: 'v-e5', emoji: '🐶', before: 'D', missing: 'O', after: 'G', fullWord: 'DOG', meaningHint: L('Friendly pet that wags its tail', 'कुत्ता', 'কুকুৰ', 'কুকুর'), options: ['E', 'I', 'O', 'U'] },
    { id: 'v-e6', emoji: '🚌', before: 'B', missing: 'U', after: 'S', fullWord: 'BUS', meaningHint: L('Big vehicle that takes kids to school', 'बस', 'বাছ', 'বাস'), options: ['A', 'E', 'I', 'U'] },
  ],
  medium: [
    { id: 'v-m1', emoji: '🐸', before: 'FR', missing: 'O', after: 'G', fullWord: 'FROG', meaningHint: L('Green hopper near a pond', 'मेंढक', 'ভেকুলী', 'ব্যাঙ'), options: ['A', 'E', 'O', 'U'] },
    { id: 'v-m2', emoji: '🐟', before: 'F', missing: 'I', after: 'SH', fullWord: 'FISH', meaningHint: L('Swims happily in water', 'मछली', 'মাছ', 'মাছ'), options: ['A', 'E', 'I', 'O'] },
    { id: 'v-m3', emoji: '⭐', before: 'ST', missing: 'A', after: 'R', fullWord: 'STAR', meaningHint: L('Twinkles in the night sky', 'तारा', 'তৰা', 'তারা'), options: ['A', 'E', 'I', 'U'] },
    { id: 'v-m4', emoji: '🦆', before: 'D', missing: 'U', after: 'CK', fullWord: 'DUCK', meaningHint: L('Water bird that says quack', 'बत्तख', 'হাঁহ', 'হাঁস'), options: ['A', 'E', 'O', 'U'] },
    { id: 'v-m5', emoji: '🔔', before: 'B', missing: 'E', after: 'LL', fullWord: 'BELL', meaningHint: L('Rings ding-dong loudly', 'घंटी', 'ঘণ্টা', 'ঘণ্টা'), options: ['A', 'E', 'I', 'O'] },
    { id: 'v-m6', emoji: '🥁', before: 'DR', missing: 'U', after: 'M', fullWord: 'DRUM', meaningHint: L('Tap it to make a beat', 'ढोल', 'ঢোল', 'ঢোল'), options: ['A', 'I', 'O', 'U'] },
  ],
  hard: [
    { id: 'v-h1', emoji: '⛵', before: 'B', missing: 'OA', after: 'T', fullWord: 'BOAT', meaningHint: L('Floats and sails on water', 'नाव', 'নাও', 'নৌকা'), options: ['OA', 'EE', 'AI', 'OO'] },
    { id: 'v-h2', emoji: '🌧️', before: 'R', missing: 'AI', after: 'N', fullWord: 'RAIN', meaningHint: L('Drops falling from clouds', 'बारिश', 'বৰষুণ', 'বৃষ্টি'), options: ['EA', 'AI', 'OO', 'OA'] },
    { id: 'v-h3', emoji: '🍃', before: 'L', missing: 'EA', after: 'F', fullWord: 'LEAF', meaningHint: L('Green part of a plant', 'पत्ता', 'পাত', 'পাতা'), options: ['EA', 'OA', 'OO', 'AI'] },
    { id: 'v-h4', emoji: '🌙', before: 'M', missing: 'OO', after: 'N', fullWord: 'MOON', meaningHint: L('Glows softly at night', 'चाँद', 'জোন', 'চাঁদ'), options: ['EE', 'AI', 'OO', 'EA'] },
    { id: 'v-h5', emoji: '🌳', before: 'TR', missing: 'EE', after: '', fullWord: 'TREE', meaningHint: L('Tall green friend giving shade', 'पेड़', 'গছ', 'গাছ'), options: ['EE', 'OA', 'AI', 'OO'] },
    { id: 'v-h6', emoji: '🚂', before: 'TR', missing: 'AI', after: 'N', fullWord: 'TRAIN', meaningHint: L('Runs on tracks chug-chug', 'ट्रेन', 'ৰেল', 'ট্রেন'), options: ['EA', 'OO', 'AI', 'OA'] },
  ],
};

// =========================================================================
// GAMES 4, 5, 6: INDIC WORD TILE BUILDERS (Hindi, Assamese, Bengali)
// =========================================================================
export type IndicWordGameId =
  | 'b1-hindi-shabd-jodo'
  | 'b1-assamese-shobdo-gohon'
  | 'b1-bengali-shobdo-gothon';

export interface IndicWordRound {
  id: string;
  emoji: string;
  word: string;
  /** Ordered grapheme tiles that concatenate to form the exact word */
  tiles: string[];
  /** Extra distractor tiles mixed into the tray */
  distractors: string[];
  meaning: LocalizedText;
}

export const INDIC_WORD_BANKS: Record<
  IndicWordGameId,
  { speechLang: Language; rounds: Record<GameDifficulty, IndicWordRound[]> }
> = {
  'b1-hindi-shabd-jodo': {
    speechLang: 'hi',
    rounds: {
      easy: [
        { id: 'hi-e1', emoji: '🏠', word: 'घर', tiles: ['घ', 'र'], distractors: ['क', 'ल'], meaning: L('House', 'घर', 'ঘৰ', 'ঘর') },
        { id: 'hi-e2', emoji: '🍎', word: 'फल', tiles: ['फ', 'ल'], distractors: ['न', 'म'], meaning: L('Fruit', 'फल', 'ফল', 'ফল') },
        { id: 'hi-e3', emoji: '💧', word: 'जल', tiles: ['ज', 'ल'], distractors: ['ब', 'स'], meaning: L('Water', 'जल', 'জল', 'জল') },
        { id: 'hi-e4', emoji: '🚌', word: 'बस', tiles: ['ब', 'स'], distractors: ['क', 'प'], meaning: L('Bus', 'बस', 'বাছ', 'বাস') },
        { id: 'hi-e5', emoji: '🚰', word: 'नल', tiles: ['न', 'ल'], distractors: ['र', 'त'], meaning: L('Tap', 'नल', 'নল', 'নল') },
      ],
      medium: [
        { id: 'hi-m1', emoji: '🪷', word: 'कमल', tiles: ['क', 'म', 'ल'], distractors: ['र', 'प'], meaning: L('Lotus', 'कमल', 'পদুম', 'পদ্ম') },
        { id: 'hi-m2', emoji: '🖊️', word: 'कलम', tiles: ['क', 'ल', 'म'], distractors: ['न', 'ट'], meaning: L('Pen', 'कलम', 'কলম', 'কলম') },
        { id: 'hi-m3', emoji: '🐊', word: 'मगर', tiles: ['म', 'ग', 'र'], distractors: ['च', 'ल'], meaning: L('Crocodile', 'मगर', 'ঘঁৰিয়াল', 'কুমির') },
        { id: 'hi-m4', emoji: '🛣️', word: 'सड़क', tiles: ['स', 'ड़', 'क'], distractors: ['प', 'म'], meaning: L('Road', 'सड़क', 'পথ', 'রাস্তা') },
        { id: 'hi-m5', emoji: '🧂', word: 'नमक', tiles: ['न', 'म', 'क'], distractors: ['ज', 'ल'], meaning: L('Salt', 'नमक', 'নিমখ', 'লবণ') },
      ],
      hard: [
        { id: 'hi-h1', emoji: '🥭', word: 'आम', tiles: ['आ', 'म'], distractors: ['अ', 'क', 'ल'], meaning: L('Mango', 'आम', 'আম', 'আম') },
        { id: 'hi-h2', emoji: '🌸', word: 'फूल', tiles: ['फू', 'ल'], distractors: ['फ', 'र', 'न'], meaning: L('Flower', 'फूल', 'ফুল', 'ফুল') },
        { id: 'hi-h3', emoji: '⭐', word: 'तारा', tiles: ['ता', 'रा'], distractors: ['त', 'मा', 'ल'], meaning: L('Star', 'तारा', 'তৰা', 'তারা') },
        { id: 'hi-h4', emoji: '🦚', word: 'मोर', tiles: ['मो', 'र'], distractors: ['म', 'ल', 'ना'], meaning: L('Peacock', 'मोर', 'ময়ূৰ', 'ময়ূর') },
        { id: 'hi-h5', emoji: '🐟', word: 'मछली', tiles: ['म', 'छ', 'ली'], distractors: ['क', 'ल'], meaning: L('Fish', 'मछली', 'মাছ', 'মাছ') },
      ],
    },
  },
  'b1-assamese-shobdo-gohon': {
    speechLang: 'as',
    rounds: {
      easy: [
        { id: 'as-e1', emoji: '🏠', word: 'ঘৰ', tiles: ['ঘ', 'ৰ'], distractors: ['ক', 'ল'], meaning: L('House', 'घर', 'ঘৰ', 'ঘর') },
        { id: 'as-e2', emoji: '🍎', word: 'ফল', tiles: ['ফ', 'ল'], distractors: ['ন', 'ম'], meaning: L('Fruit', 'फल', 'ফল', 'ফল') },
        { id: 'as-e3', emoji: '💧', word: 'জল', tiles: ['জ', 'ল'], distractors: ['ব', 'স'], meaning: L('Water', 'जल', 'জল', 'জল') },
        { id: 'as-e4', emoji: '⚽', word: 'বল', tiles: ['ব', 'ল'], distractors: ['গ', 'ৰ'], meaning: L('Ball', 'गेंद', 'বল', 'বল') },
        { id: 'as-e5', emoji: '🌳', word: 'গছ', tiles: ['গ', 'ছ'], distractors: ['প', 'ত'], meaning: L('Tree', 'पेड़', 'গছ', 'গাছ') },
      ],
      medium: [
        { id: 'as-m1', emoji: '🖊️', word: 'কলম', tiles: ['ক', 'ল', 'ম'], distractors: ['ৰ', 'ন'], meaning: L('Pen', 'कलम', 'কলম', 'কলম') },
        { id: 'as-m2', emoji: '🪷', word: 'কমল', tiles: ['ক', 'ম', 'ল'], distractors: ['গ', 'স'], meaning: L('Lotus', 'कमल', 'কমল', 'কমল') },
        { id: 'as-m3', emoji: '👁️', word: 'নয়ন', tiles: ['ন', 'য়', 'ন'], distractors: ['ম', 'ক'], meaning: L('Eye', 'आँख', 'নয়ন', 'নয়ন') },
        { id: 'as-m4', emoji: '☁️', word: 'গগন', tiles: ['গ', 'গ', 'ন'], distractors: ['প', 'ৰ'], meaning: L('Sky', 'आकाश', 'গগন', 'গগন') },
        { id: 'as-m5', emoji: '🌬️', word: 'পৱন', tiles: ['প', 'ৱ', 'ন'], distractors: ['ক', 'ল'], meaning: L('Wind', 'पवन', 'পৱন', 'পবন') },
      ],
      hard: [
        { id: 'as-h1', emoji: '🥭', word: 'আম', tiles: ['আ', 'ম'], distractors: ['অ', 'ল', 'ৰ'], meaning: L('Mango', 'आम', 'আম', 'আম') },
        { id: 'as-h2', emoji: '🌸', word: 'ফুল', tiles: ['ফু', 'ল'], distractors: ['ফ', 'ম', 'ন'], meaning: L('Flower', 'फूल', 'ফুল', 'ফুল') },
        { id: 'as-h3', emoji: '🐟', word: 'মাছ', tiles: ['মা', 'ছ'], distractors: ['ম', 'ল', 'ৰ'], meaning: L('Fish', 'मछली', 'মাছ', 'মাছ') },
        { id: 'as-h4', emoji: '🐦', word: 'চৰাই', tiles: ['চ', 'ৰা', 'ই'], distractors: ['ক', 'ল'], meaning: L('Bird', 'चिड़िया', 'চৰাই', 'পাখি') },
        { id: 'as-h5', emoji: '⭐', word: 'তৰা', tiles: ['ত', 'ৰা'], distractors: ['ৰ', 'মা', 'ন'], meaning: L('Star', 'तारा', 'তৰা', 'তারা') },
      ],
    },
  },
  'b1-bengali-shobdo-gothon': {
    speechLang: 'bn',
    rounds: {
      easy: [
        { id: 'bn-e1', emoji: '💧', word: 'জল', tiles: ['জ', 'ল'], distractors: ['ক', 'ম'], meaning: L('Water', 'जल', 'জল', 'জল') },
        { id: 'bn-e2', emoji: '🍎', word: 'ফল', tiles: ['ফ', 'ল'], distractors: ['ব', 'ন'], meaning: L('Fruit', 'फल', 'ফল', 'ফল') },
        { id: 'bn-e3', emoji: '🏠', word: 'ঘর', tiles: ['ঘ', 'র'], distractors: ['প', 'ল'], meaning: L('House', 'घर', 'ঘৰ', 'ঘর') },
        { id: 'bn-e4', emoji: '📖', word: 'বই', tiles: ['ব', 'ই'], distractors: ['ক', 'আ'], meaning: L('Book', 'किताब', 'কিতাপ', 'বই') },
        { id: 'bn-e5', emoji: '⚽', word: 'বল', tiles: ['ব', 'ল'], distractors: ['স', 'র'], meaning: L('Ball', 'गेंद', 'বল', 'বল') },
      ],
      medium: [
        { id: 'bn-m1', emoji: '🖊️', word: 'কলম', tiles: ['ক', 'ল', 'ম'], distractors: ['র', 'ন'], meaning: L('Pen', 'कलम', 'কলম', 'কলম') },
        { id: 'bn-m2', emoji: '🪷', word: 'কমল', tiles: ['ক', 'ম', 'ল'], distractors: ['গ', 'ব'], meaning: L('Lotus', 'कमल', 'কমল', 'কমল') },
        { id: 'bn-m3', emoji: '👁️', word: 'নয়ন', tiles: ['ন', 'য়', 'ন'], distractors: ['ম', 'ক'], meaning: L('Eye', 'आँख', 'নয়ন', 'নয়ন') },
        { id: 'bn-m4', emoji: '☁️', word: 'গগন', tiles: ['গ', 'গ', 'ন'], distractors: ['প', 'ল'], meaning: L('Sky', 'आकाश', 'গগন', 'গগন') },
        { id: 'bn-m5', emoji: '🌬️', word: 'পবন', tiles: ['প', 'ব', 'ন'], distractors: ['ক', 'র'], meaning: L('Wind', 'पवन', 'পৱন', 'পবন') },
      ],
      hard: [
        { id: 'bn-h1', emoji: '🥭', word: 'আম', tiles: ['আ', 'ম'], distractors: ['অ', 'ল', 'র'], meaning: L('Mango', 'आम', 'আম', 'আম') },
        { id: 'bn-h2', emoji: '🐟', word: 'মাছ', tiles: ['মা', 'ছ'], distractors: ['ম', 'ল', 'ক'], meaning: L('Fish', 'मछली', 'মাছ', 'মাছ') },
        { id: 'bn-h3', emoji: '🌸', word: 'ফুল', tiles: ['ফু', 'ল'], distractors: ['ফ', 'ন', 'র'], meaning: L('Flower', 'फूल', 'ফুল', 'ফুল') },
        { id: 'bn-h4', emoji: '🐦', word: 'পাখি', tiles: ['পা', 'খি'], distractors: ['প', 'লা', 'ম'], meaning: L('Bird', 'चिड़िया', 'চৰাই', 'পাখি') },
        { id: 'bn-h5', emoji: '🌙', word: 'চাঁদ', tiles: ['চাঁ', 'দ'], distractors: ['চ', 'ল', 'ত'], meaning: L('Moon', 'चाँद', 'জোন', 'চাঁদ') },
      ],
    },
  },
};

export function buildShuffledTileTray(round: IndicWordRound, seedOffset = 0): { key: string; glyph: string }[] {
  const combined = [...round.tiles, ...round.distractors].map((glyph, idx) => ({
    key: `${round.id}-${idx}`,
    glyph,
  }));
  // Deterministic friendly shuffle so tests are reproducible and tiles aren't in straight order
  const result = [...combined];
  for (let i = result.length - 1; i > 0; i--) {
    const j = (i * 7 + seedOffset + round.word.length) % (i + 1);
    const tmp = result[i];
    result[i] = result[j];
    result[j] = tmp;
  }
  return result;
}

export function checkIndicWordBuilt(selectedGlyphs: string[], targetWord: string): boolean {
  return selectedGlyphs.join('') === targetWord;
}

// =========================================================================
// GAME 7: FIREFLY GARDEN MEMORY GRID (Memory & Brain)
// =========================================================================
export interface FireflyLevelConfig {
  gridSize: number; // 3 for 3x3, 4 for 4x4
  fireflyCount: number;
  previewMs: number;
  rounds: number;
}

export const FIREFLY_CONFIG: Record<GameDifficulty, FireflyLevelConfig> = {
  easy: { gridSize: 3, fireflyCount: 3, previewMs: 2200, rounds: 5 },
  medium: { gridSize: 3, fireflyCount: 4, previewMs: 2000, rounds: 5 },
  hard: { gridSize: 4, fireflyCount: 5, previewMs: 2200, rounds: 5 },
};

export function generateFireflyTargets(
  gridSize: number,
  count: number,
  seed: number
): number[] {
  const totalCells = gridSize * gridSize;
  const clampedCount = Math.min(count, totalCells);
  const pool = Array.from({ length: totalCells }, (_, i) => i);
  // Deterministic LCG shuffle based on seed
  let s = (seed * 1664525 + 1013904223) >>> 0;
  for (let i = pool.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }
  return pool.slice(0, clampedCount).sort((a, b) => a - b);
}

// =========================================================================
// GAME 8: PATTERN QUILT DETECTIVE (Shapes, Colours & Patterns + Puzzles)
// =========================================================================
export type QuiltShape = 'circle' | 'square' | 'triangle' | 'star' | 'diamond' | 'heart';
export type QuiltColor = 'coral' | 'sky' | 'emerald' | 'amber' | 'violet';

export interface QuiltTile {
  shape: QuiltShape;
  color: QuiltColor;
  innerDot?: boolean;
}

export interface QuiltMatrixRound {
  id: string;
  gridSize: 2 | 3;
  /** Row-major cells; the last cell is null (missing tile to deduce) */
  cells: (QuiltTile | null)[];
  answer: QuiltTile;
  options: QuiltTile[];
  ruleHint: LocalizedText;
}

export const QUILT_MATRIX_ROUNDS: Record<GameDifficulty, QuiltMatrixRound[]> = {
  easy: [
    {
      id: 'q-e1',
      gridSize: 2,
      cells: [
        { shape: 'circle', color: 'coral' },
        { shape: 'circle', color: 'sky' },
        { shape: 'star', color: 'coral' },
        null,
      ],
      answer: { shape: 'star', color: 'sky' },
      options: [
        { shape: 'star', color: 'sky' },
        { shape: 'circle', color: 'sky' },
        { shape: 'star', color: 'coral' },
        { shape: 'triangle', color: 'emerald' },
      ],
      ruleHint: L('Row 1 has circles, Row 2 has stars. Column 2 is sky blue!', 'पहली पंक्ति में गोले, दूसरी में तारे हैं। दूसरा कॉलम नीला है!', 'প্ৰথম শাৰীত বৃত্ত, দ্বিতীয় শাৰীত তৰা! দ্বিতীয় স্তম্ভ নীলা!', 'প্রথম সারিতে বৃত্ত, দ্বিতীয় সারিতে তারা। দ্বিতীয় কলাম নীল!'),
    },
    {
      id: 'q-e2',
      gridSize: 2,
      cells: [
        { shape: 'triangle', color: 'emerald' },
        { shape: 'square', color: 'emerald' },
        { shape: 'triangle', color: 'amber' },
        null,
      ],
      answer: { shape: 'square', color: 'amber' },
      options: [
        { shape: 'square', color: 'amber' },
        { shape: 'triangle', color: 'amber' },
        { shape: 'square', color: 'emerald' },
        { shape: 'heart', color: 'coral' },
      ],
      ruleHint: L('Row 2 is golden amber, and Column 2 has squares!', 'दूसरी पंक्ति सुनहरी है और दूसरे कॉलम में वर्ग हैं!', 'দ্বিতীয় শাৰী সোণালী আৰু দ্বিতীয় স্তম্ভত বৰ্গ আছে!', 'দ্বিতীয় সারি সোনালি, আর দ্বিতীয় কলামে বর্গ আছে!'),
    },
    {
      id: 'q-e3',
      gridSize: 2,
      cells: [
        { shape: 'heart', color: 'violet' },
        { shape: 'diamond', color: 'violet' },
        { shape: 'heart', color: 'coral' },
        null,
      ],
      answer: { shape: 'diamond', color: 'coral' },
      options: [
        { shape: 'diamond', color: 'coral' },
        { shape: 'heart', color: 'coral' },
        { shape: 'diamond', color: 'violet' },
        { shape: 'circle', color: 'sky' },
      ],
      ruleHint: L('Row 2 is coral red, and Column 2 has diamonds!', 'दूसरी पंक्ति लाल है और दूसरे कॉलम में हीरे हैं!', 'দ্বিতীয় শাৰী ৰঙা আৰু দ্বিতীয় স্তম্ভত হীৰা আছে!', 'দ্বিতীয় সারি লাল, আর দ্বিতীয় কলামে হীরা আকৃতি আছে!'),
    },
    {
      id: 'q-e4',
      gridSize: 2,
      cells: [
        { shape: 'star', color: 'amber' },
        { shape: 'star', color: 'emerald' },
        { shape: 'heart', color: 'amber' },
        null,
      ],
      answer: { shape: 'heart', color: 'emerald' },
      options: [
        { shape: 'heart', color: 'emerald' },
        { shape: 'star', color: 'emerald' },
        { shape: 'heart', color: 'amber' },
        { shape: 'square', color: 'violet' },
      ],
      ruleHint: L('Row 2 has hearts, and Column 2 is emerald green!', 'दूसरी पंक्ति में दिल हैं और दूसरा कॉलम हरा है!', 'দ্বিতীয় শাৰীত হৃদয় আৰু দ্বিতীয় স্তম্ভ সেউজীয়া!', 'দ্বিতীয় সারিতে হৃদয়, আর দ্বিতীয় কলাম সবুজ!'),
    },
    {
      id: 'q-e5',
      gridSize: 2,
      cells: [
        { shape: 'square', color: 'sky' },
        { shape: 'circle', color: 'sky' },
        { shape: 'square', color: 'violet' },
        null,
      ],
      answer: { shape: 'circle', color: 'violet' },
      options: [
        { shape: 'circle', color: 'violet' },
        { shape: 'square', color: 'violet' },
        { shape: 'circle', color: 'sky' },
        { shape: 'triangle', color: 'coral' },
      ],
      ruleHint: L('Row 2 is violet purple, and Column 2 has circles!', 'दूसरी पंक्ति बैंगनी है और दूसरे कॉलम में गोले हैं!', 'দ্বিতীয় শাৰী বেঙুনীয়া আৰু দ্বিতীয় স্তম্ভত বৃত্ত আছে!', 'দ্বিতীয় সারি বেগুনি, আর দ্বিতীয় কলামে বৃত্ত আছে!'),
    },
  ],
  medium: [
    {
      id: 'q-m1',
      gridSize: 3,
      cells: [
        { shape: 'circle', color: 'coral' },
        { shape: 'triangle', color: 'sky' },
        { shape: 'star', color: 'emerald' },
        { shape: 'triangle', color: 'sky' },
        { shape: 'star', color: 'emerald' },
        { shape: 'circle', color: 'coral' },
        { shape: 'star', color: 'emerald' },
        { shape: 'circle', color: 'coral' },
        null,
      ],
      answer: { shape: 'triangle', color: 'sky' },
      options: [
        { shape: 'triangle', color: 'sky' },
        { shape: 'star', color: 'emerald' },
        { shape: 'circle', color: 'coral' },
        { shape: 'triangle', color: 'amber' },
      ],
      ruleHint: L('Every row has 1 coral circle, 1 sky triangle, and 1 green star!', 'हर पंक्ति में एक गोला, एक त्रिभुज और एक तारा होना चाहिए!', 'প্ৰতিটো শাৰীত এটা বৃত্ত, এটা ত্ৰিভুজ আৰু এটা তৰা থাকিব লাগে!', 'প্রতিটি সারিতে একটি বৃত্ত, একটি ত্রিভুজ ও একটি তারা থাকবে!'),
    },
    {
      id: 'q-m2',
      gridSize: 3,
      cells: [
        { shape: 'heart', color: 'coral' },
        { shape: 'heart', color: 'amber' },
        { shape: 'heart', color: 'violet' },
        { shape: 'diamond', color: 'coral' },
        { shape: 'diamond', color: 'amber' },
        { shape: 'diamond', color: 'violet' },
        { shape: 'square', color: 'coral' },
        { shape: 'square', color: 'amber' },
        null,
      ],
      answer: { shape: 'square', color: 'violet' },
      options: [
        { shape: 'square', color: 'violet' },
        { shape: 'heart', color: 'violet' },
        { shape: 'square', color: 'amber' },
        { shape: 'diamond', color: 'sky' },
      ],
      ruleHint: L('Row 3 has squares, and Column 3 is violet purple!', 'तीसरी पंक्ति में वर्ग हैं और तीसरा कॉलम बैंगनी है!', 'তৃতীয় শাৰীত বৰ্গ আছে আৰু তৃতীয় স্তম্ভ বেঙুনীয়া!', 'তৃতীয় সারিতে বর্গ, আর তৃতীয় কলাম বেগুনি!'),
    },
    {
      id: 'q-m3',
      gridSize: 3,
      cells: [
        { shape: 'star', color: 'amber' },
        { shape: 'square', color: 'emerald' },
        { shape: 'circle', color: 'sky' },
        { shape: 'square', color: 'emerald' },
        { shape: 'circle', color: 'sky' },
        { shape: 'star', color: 'amber' },
        { shape: 'circle', color: 'sky' },
        { shape: 'star', color: 'amber' },
        null,
      ],
      answer: { shape: 'square', color: 'emerald' },
      options: [
        { shape: 'square', color: 'emerald' },
        { shape: 'circle', color: 'sky' },
        { shape: 'star', color: 'amber' },
        { shape: 'square', color: 'coral' },
      ],
      ruleHint: L('Check which shape is missing from the bottom row!', 'नीचे की पंक्ति में कौन-सा आकार गायब है, पहचानें!', 'তলৰ শাৰীটোত কোনটো আকৃতি নাই বিচাৰক!', 'নিচের সারিতে কোন আকৃতিটি বাদ পড়েছে দেখো!'),
    },
    {
      id: 'q-m4',
      gridSize: 3,
      cells: [
        { shape: 'circle', color: 'emerald' },
        { shape: 'diamond', color: 'emerald' },
        { shape: 'triangle', color: 'emerald' },
        { shape: 'circle', color: 'sky' },
        { shape: 'diamond', color: 'sky' },
        { shape: 'triangle', color: 'sky' },
        { shape: 'circle', color: 'coral' },
        { shape: 'diamond', color: 'coral' },
        null,
      ],
      answer: { shape: 'triangle', color: 'coral' },
      options: [
        { shape: 'triangle', color: 'coral' },
        { shape: 'triangle', color: 'sky' },
        { shape: 'diamond', color: 'coral' },
        { shape: 'circle', color: 'amber' },
      ],
      ruleHint: L('Row 3 is coral red, and Column 3 has triangles!', 'तीसरी पंक्ति लाल है और तीसरे कॉलम में त्रिभुज हैं!', 'তৃতীয় শাৰী ৰঙা আৰু তৃতীয় স্তম্ভত ত্ৰিভুজ আছে!', 'তৃতীয় সারি লাল, আর তৃতীয় কলামে ত্রিভুজ আছে!'),
    },
  ],
  hard: [
    {
      id: 'q-h1',
      gridSize: 3,
      cells: [
        { shape: 'circle', color: 'coral', innerDot: false },
        { shape: 'square', color: 'sky', innerDot: true },
        { shape: 'star', color: 'amber', innerDot: false },
        { shape: 'square', color: 'amber', innerDot: false },
        { shape: 'star', color: 'coral', innerDot: true },
        { shape: 'circle', color: 'sky', innerDot: false },
        { shape: 'star', color: 'sky', innerDot: false },
        { shape: 'circle', color: 'amber', innerDot: true },
        null,
      ],
      answer: { shape: 'square', color: 'coral', innerDot: false },
      options: [
        { shape: 'square', color: 'coral', innerDot: false },
        { shape: 'square', color: 'coral', innerDot: true },
        { shape: 'circle', color: 'coral', innerDot: false },
        { shape: 'square', color: 'sky', innerDot: false },
      ],
      ruleHint: L('Each row has circle, square, star AND coral, sky, amber. Only the middle column has a centre dot!', 'हर पंक्ति में तीनों आकार व तीनों रंग हैं, और सिर्फ बीच के कॉलम में बिंदु है!', 'প্ৰতিটো শাৰীত তিনিওটা আকৃতি ও ৰং আছে, আৰু কেৱল মাজৰ স্তম্ভত বিন্দু আছে!', 'প্রতিটি সারিতে ৩টি আকৃতি ও ৩টি রং আছে, আর শুধু মাঝের কলামে বিন্দু আছে!'),
    },
    {
      id: 'q-h2',
      gridSize: 3,
      cells: [
        { shape: 'heart', color: 'violet', innerDot: true },
        { shape: 'diamond', color: 'emerald', innerDot: false },
        { shape: 'triangle', color: 'coral', innerDot: true },
        { shape: 'diamond', color: 'coral', innerDot: true },
        { shape: 'triangle', color: 'violet', innerDot: false },
        { shape: 'heart', color: 'emerald', innerDot: true },
        { shape: 'triangle', color: 'emerald', innerDot: true },
        { shape: 'heart', color: 'coral', innerDot: false },
        null,
      ],
      answer: { shape: 'diamond', color: 'violet', innerDot: true },
      options: [
        { shape: 'diamond', color: 'violet', innerDot: true },
        { shape: 'diamond', color: 'violet', innerDot: false },
        { shape: 'diamond', color: 'emerald', innerDot: true },
        { shape: 'heart', color: 'violet', innerDot: true },
      ],
      ruleHint: L('Row 3 needs a violet diamond, and Column 3 always has a white dot inside!', 'तीसरी पंक्ति में बैंगनी हीरा चाहिए और तीसरे कॉलम में अंदर बिंदु है!', 'তৃতীয় শাৰীত বেঙুনীয়া হীৰা লাগে আৰু তৃতীয় স্তম্ভত ভিতৰত বিন্দু আছে!', 'তৃতীয় সারিতে বেগুনি হীরা চাই, আর তৃতীয় কলামে ভেতরে বিন্দু আছে!'),
    },
    {
      id: 'q-h3',
      gridSize: 3,
      cells: [
        { shape: 'circle', color: 'sky', innerDot: false },
        { shape: 'circle', color: 'amber', innerDot: true },
        { shape: 'circle', color: 'emerald', innerDot: false },
        { shape: 'star', color: 'sky', innerDot: false },
        { shape: 'star', color: 'amber', innerDot: true },
        { shape: 'star', color: 'emerald', innerDot: false },
        { shape: 'diamond', color: 'sky', innerDot: false },
        { shape: 'diamond', color: 'amber', innerDot: true },
        null,
      ],
      answer: { shape: 'diamond', color: 'emerald', innerDot: false },
      options: [
        { shape: 'diamond', color: 'emerald', innerDot: false },
        { shape: 'diamond', color: 'emerald', innerDot: true },
        { shape: 'star', color: 'emerald', innerDot: false },
        { shape: 'diamond', color: 'sky', innerDot: false },
      ],
      ruleHint: L('Row 3 is diamonds, Column 3 is emerald green with no centre dot!', 'तीसरी पंक्ति हीरे की है, तीसरा कॉलम बिना बिंदु वाला हरा रंग है!', 'তৃতীয় শাৰীত হীৰা, তৃতীয় স্তম্ভ বিন্দু নোহোৱা সেউজীয়া!', 'তৃতীয় সারিতে হীরা, আর তৃতীয় কলাম বিন্দু ছাড়া সবুজ!'),
    },
    {
      id: 'q-h4',
      gridSize: 3,
      cells: [
        { shape: 'square', color: 'coral', innerDot: true },
        { shape: 'heart', color: 'sky', innerDot: true },
        { shape: 'triangle', color: 'violet', innerDot: true },
        { shape: 'heart', color: 'violet', innerDot: false },
        { shape: 'triangle', color: 'coral', innerDot: false },
        { shape: 'square', color: 'sky', innerDot: false },
        { shape: 'triangle', color: 'sky', innerDot: true },
        { shape: 'square', color: 'violet', innerDot: true },
        null,
      ],
      answer: { shape: 'heart', color: 'coral', innerDot: true },
      options: [
        { shape: 'heart', color: 'coral', innerDot: true },
        { shape: 'heart', color: 'coral', innerDot: false },
        { shape: 'heart', color: 'sky', innerDot: true },
        { shape: 'triangle', color: 'coral', innerDot: true },
      ],
      ruleHint: L('Row 3 needs a coral heart, and every tile in Row 3 has a glowing centre dot!', 'तीसरी पंक्ति में लाल दिल चाहिए और इस पंक्ति के हर टुकड़े में बिंदु है!', 'তৃতীয় শাৰীত ৰঙা হৃদয় লাগে আৰু এই শাৰীৰ প্ৰতিটোত বিন্দু আছে!', 'তৃতীয় সারিতে লাল হৃদয় চাই, আর এই সারির প্রতিটি টুকরোতে বিন্দু আছে!'),
    },
  ],
};

export function isQuiltTileEqual(a: QuiltTile, b: QuiltTile): boolean {
  return a.shape === b.shape && a.color === b.color && Boolean(a.innerDot) === Boolean(b.innerDot);
}

// =========================================================================
// GAME 9: NATURE FOOD CHAIN BUILDER (Science + GK)
// =========================================================================
export interface FoodChainNode {
  id: string;
  emoji: string;
  label: LocalizedText;
}

export interface FoodChainRound {
  id: string;
  habitat: LocalizedText;
  /** Correct ecological order from energy source -> consumer */
  orderedChain: FoodChainNode[];
  scienceFact: LocalizedText;
}

export const FOOD_CHAIN_ROUNDS: Record<GameDifficulty, FoodChainRound[]> = {
  easy: [
    {
      id: 'fc-e1',
      habitat: L('Sunny Meadow', 'हरा मैदान', 'সেউজীয়া পথাৰ', 'সবুজ মাঠ'),
      orderedChain: [
        { id: 'sun', emoji: '☀️', label: L('Sun', 'सूरज', 'বেলি', 'সূর্য') },
        { id: 'grass', emoji: '🌿', label: L('Grass', 'घास', 'ঘাঁহ', 'ঘাস') },
        { id: 'cow', emoji: '🐄', label: L('Cow', 'गाय', 'গৰু', 'গরু') },
      ],
      scienceFact: L(
        'Sunlight helps green grass grow, and cows eat fresh grass for energy!',
        'सूरज की रोशनी से हरी घास उगती है, जिसे खाकर गाय को ताकत मिलती है!',
        'বেলিৰ পোহৰত সেউজীয়া ঘাঁহ বাঢ়ে আৰু গৰুৱে ঘাঁহ খাই শক্তি পায়!',
        'সূর্যের আলোয় সবুজ ঘাস বাড়ে, আর গরু সেই ঘাস খেয়ে শক্তি পায়!'
      ),
    },
    {
      id: 'fc-e2',
      habitat: L('Garden Tree', 'बगीचे का पेड़', 'বাগিচাৰ গছ', 'বাগানের গাছ'),
      orderedChain: [
        { id: 'leaf', emoji: '🍃', label: L('Leaf', 'पत्ता', 'পাত', 'পাতা') },
        { id: 'caterpillar', emoji: '🐛', label: L('Caterpillar', 'इल्ली', 'পলু', 'শুঁয়োপোকা') },
        { id: 'bird', emoji: '🐦', label: L('Bird', 'चिड़िया', 'চৰাই', 'পাখি') },
      ],
      scienceFact: L(
        'Hungry caterpillars nibble green leaves, and songbirds catch caterpillars!',
        'इल्ली हरे पत्ते खाती है और चिड़िया इल्ली को खाती है!',
        'পলুৱে সেউজীয়া পাত খায় আৰু চৰায়ে পলু খায়!',
        'শুঁয়োপোকা সবুজ পাতা খায়, আর পাখি সেই শুঁয়োপোকা খায়!'
      ),
    },
    {
      id: 'fc-e3',
      habitat: L('Flower Garden', 'फूलों का बगीचा', 'ফুলনি বাগিচা', 'ফুলের বাগান'),
      orderedChain: [
        { id: 'sun', emoji: '☀️', label: L('Sun', 'सूरज', 'বেলি', 'সূর্য') },
        { id: 'carrot', emoji: '🥕', label: L('Carrot', 'गाजर', 'গাজৰ', 'গাজর') },
        { id: 'rabbit', emoji: '🐇', label: L('Rabbit', 'खरगोश', 'শহা পহু', 'খরগোশ') },
      ],
      scienceFact: L(
        'Rabbits love munching sweet crunchy carrots grown with warm sunshine!',
        'धूप में उगी मीठी गाजर खरगोश को बहुत पसंद होती है!',
        'বেলিৰ পোহৰত হোৱা গাজৰ শহা পহুৱে বৰ ভাল পায়!',
        'রোদে বড় হওয়া মিষ্টি গাজর খরগোশ খুব পছন্দ করে!'
      ),
    },
    {
      id: 'fc-e4',
      habitat: L('Farm Field', 'खेत', 'খেতি পথাৰ', 'ফসলের ক্ষেত'),
      orderedChain: [
        { id: 'corn', emoji: '🌽', label: L('Corn', 'मक्का', 'মাকৈ', 'ভুট্টা') },
        { id: 'mouse', emoji: '🐭', label: L('Mouse', 'चूहा', 'নিগনি', 'ইঁদুর') },
        { id: 'owl', emoji: '🦉', label: L('Owl', 'उल्लू', 'ফেঁচা', 'পেঁচা') },
      ],
      scienceFact: L(
        'Field mice eat golden corn seeds, and wise owls hunt mice at night!',
        'चूहा मक्के के दाने खाता है और उल्लू रात में चूहे का शिकार करता है!',
        'নিগনিয়ে মাকৈ খায় আৰু ফেঁচাই ৰাতি নিগনি চিকাৰ কৰে!',
        'ইঁদুর ভুট্টার দানা খায়, আর পেঁচা রাতে ইঁদুর শিকার করে!'
      ),
    },
  ],
  medium: [
    {
      id: 'fc-m1',
      habitat: L('Forest Edge', 'जंगल का किनारा', 'হাবিৰ কাষ', 'বনের ধারে'),
      orderedChain: [
        { id: 'sun', emoji: '☀️', label: L('Sun', 'सूरज', 'বেলি', 'সূর্য') },
        { id: 'grass', emoji: '🌱', label: L('Grass', 'घास', 'ঘাঁহ', 'ঘাস') },
        { id: 'rabbit', emoji: '🐇', label: L('Rabbit', 'खरगोश', 'শহা পহু', 'খরগোশ') },
        { id: 'fox', emoji: '🦊', label: L('Fox', 'लोमड़ी', 'শিয়াল', 'শেয়াল') },
      ],
      scienceFact: L(
        'Energy travels from the Sun to grass, to the hopping rabbit, and then to the clever fox!',
        'ऊर्जा सूरज से घास, फिर खरगोश और फिर लोमड़ी तक पहुँचती है!',
        'শক্তি বেলিৰ পৰা ঘাঁহ, শহা পহু আৰু তাৰ পাছত শিয়াললৈ যায়!',
        'শক্তি সূর্য থেকে ঘাসে, ঘাস থেকে খরগোশে আর তারপর শেয়ালে পৌঁছায়!'
      ),
    },
    {
      id: 'fc-m2',
      habitat: L('Lotus Pond', 'कमल का तालाब', 'পদুম পুখুৰী', 'পদ্ম পুকুর'),
      orderedChain: [
        { id: 'plant', emoji: '🌿', label: L('Pond Plant', 'पौधा', 'জলজ উদ্ভিদ', 'পুকুরের গাছ') },
        { id: 'fly', emoji: '🦟', label: L('Insect', 'कीट', 'পোক', 'পোকা') },
        { id: 'frog', emoji: '🐸', label: L('Frog', 'मेंढक', 'ভেকুলী', 'ব্যাঙ') },
        { id: 'snake', emoji: '🐍', label: L('Snake', 'साँप', 'সাপ', 'সাপ') },
      ],
      scienceFact: L(
        'Pond insects feed on plants, frogs snap up insects, and snakes eat frogs!',
        'कीट पौधों को, मेंढक कीट को और साँप मेंढक को खाता है!',
        'পোকে উদ্ভিদ খায়, ভেকুলীয়ে পোক খায় আৰু সাপে ভেকুলী খায়!',
        'পোকা গাছ খায়, ব্যাঙ পোকা খায় আর সাপ ব্যাঙ খায়!'
      ),
    },
    {
      id: 'fc-m3',
      habitat: L('Kaziranga Grassland', 'काज़ीरंगा मैदान', 'কাজিৰঙা পথাৰ', 'সবুজ তৃণভূমি'),
      orderedChain: [
        { id: 'sun', emoji: '☀️', label: L('Sun', 'सूरज', 'বেলি', 'সূর্য') },
        { id: 'grass', emoji: '🌾', label: L('Tall Grass', 'लंबी घास', 'ওখ ঘাঁহ', 'লম্বা ঘাস') },
        { id: 'deer', emoji: '🦌', label: L('Deer', 'हिरण', 'হৰিণ', 'হরিণ') },
        { id: 'tiger', emoji: '🐯', label: L('Tiger', 'बाघ', 'বাঘ', 'বাঘ') },
      ],
      scienceFact: L(
        'Grasslands feed graceful deer, and tigers help keep the forest ecosystem balanced!',
        'घास हिरण का भोजन है और बाघ जंगल के संतुलन को बनाए रखता है!',
        'হৰিণে ঘাঁহ খায় আৰু বাঘে অৰণ্যৰ প্ৰাকৃতিক ভাৰসাম্য ৰক্ষা কৰে!',
        'হরিণ সবুজ ঘাস খায়, আর বাঘ বনের প্রকৃতির ভারসাম্য রক্ষা করে!'
      ),
    },
    {
      id: 'fc-m4',
      habitat: L('Sunny Meadow', 'धूप वाला मैदान', 'ৰ’দঘাই পথাৰ', 'রোদঝলমলে মাঠ'),
      orderedChain: [
        { id: 'flower', emoji: '🌻', label: L('Sunflower', 'सूरजमुखी', 'বেলিফুল', 'সূর্যমুখী') },
        { id: 'hopper', emoji: '🦗', label: L('Grasshopper', 'टिड्डा', 'ফৰিং', 'ঘাসফড়িং') },
        { id: 'frog', emoji: '🐸', label: L('Frog', 'मेंढक', 'ভেকুলী', 'ব্যাঙ') },
        { id: 'eagle', emoji: '🦅', label: L('Eagle', 'चील', 'ঈগল', 'ইগল') },
      ],
      scienceFact: L(
        'From flowers to grasshoppers, frogs, and soaring eagles—every creature has a role!',
        'फूल से टिड्डा, मेंढक और फिर चील—प्रकृति में हर जीव ज़रूरी है!',
        'ফুলৰ পৰা ফৰিং, ভেকুলী আৰু ঈগল—প্ৰকৃতিত প্ৰতিটো জীৱৰ ভূমিকা আছে!',
        'ফুল থেকে ঘাসফড়িং, ব্যাঙ ও ইগল—প্রকৃতিতে সবারই ভূমিকা আছে!'
      ),
    },
  ],
  hard: [
    {
      id: 'fc-h1',
      habitat: L('Blue Ocean', 'नीला महासागर', 'নীলা মহাসাগৰ', 'নীল সমুদ্র'),
      orderedChain: [
        { id: 'sun', emoji: '☀️', label: L('Sunlight', 'धूप', 'বেলিৰ পোহৰ', 'সূর্যের আলো') },
        { id: 'seaweed', emoji: '🌿', label: L('Seaweed', 'समुद्री शैवाल', 'সাগৰীয় শেলাই', 'সামুদ্রিক শৈবাল') },
        { id: 'fish', emoji: '🐟', label: L('Small Fish', 'छोटी मछली', 'সৰু মাছ', 'ছোট মাছ') },
        { id: 'dolphin', emoji: '🐬', label: L('Dolphin', 'डॉल्फ़िन', 'ডলফিন', 'ডলফিন') },
      ],
      scienceFact: L(
        'Even under the sea, sunlight grows ocean plants that feed small fish and playful dolphins!',
        'समुद्र में भी धूप से शैवाल उगते हैं, जो मछलियों और डॉल्फ़िन का आधार हैं!',
        'সাগৰতো বেলিৰ পোহৰে শেলাই বঢ়ায়, যি মাছ আৰু ডলফিনৰ খাদ্য শৃংখল আৰম্ভ কৰে!',
        'সমুদ্রেও সূর্যের আলোয় শৈবাল বাড়ে, যা ছোট মাছ ও ডলফিনের খাদ্য শৃঙ্খল তৈরি করে!'
      ),
    },
    {
      id: 'fc-h2',
      habitat: L('Sundarbans River', 'सुंदरबन नदी', 'সুন্দৰবন নদী', 'সুন্দরবনের নদী'),
      orderedChain: [
        { id: 'algae', emoji: '🌱', label: L('Water Plants', 'जल पौधे', 'পানীৰ উদ্ভিদ', 'জলজ উদ্ভিদ') },
        { id: 'shrimp', emoji: '🦐', label: L('Shrimp', 'झींगा', 'মিছা মাছ', 'চিংড়ি') },
        { id: 'fish', emoji: '🐠', label: L('River Fish', 'नदी की मछली', 'নদীৰ মাছ', 'নদীর মাছ') },
        { id: 'croc', emoji: '🐊', label: L('Crocodile', 'मगरमच्छ', 'ঘঁৰিয়াল', 'কুমির') },
      ],
      scienceFact: L(
        'River plants feed tiny shrimp, river fish eat shrimp, and crocodiles sit at the top!',
        'जल पौधों को झींगा, झींगे को मछली और मछली को मगरमच्छ खाता है!',
        'পানীৰ উদ্ভিদ মিছা মাছে খায়, সৰু মাছে মিছা মাছ খায় আৰু ঘঁৰিয়ালে মাছ খায়!',
        'জলজ উদ্ভিদ খায় চিংড়ি, চিংড়ি খায় মাছ আর মাছ খায় কুমির!'
      ),
    },
    {
      id: 'fc-h3',
      habitat: L('Mountain Forest', 'पहाड़ी जंगल', 'পাহাৰীয়া অৰণ্য', 'পাহাড়ি বন'),
      orderedChain: [
        { id: 'acorn', emoji: '🌰', label: L('Oak Nut', 'ओक का बीज', 'গছৰ গুটি', 'গাছের ফল') },
        { id: 'squirrel', emoji: '🐿️', label: L('Squirrel', 'गिलहरी', 'কেৰ্কেটুৱা', 'কাঠবিড়ালি') },
        { id: 'snake', emoji: '🐍', label: L('Forest Snake', 'साँप', 'সাপ', 'সাপ') },
        { id: 'eagle', emoji: '🦅', label: L('Hawk', 'बाज़', 'শেন চৰাই', 'বাজপাখি') },
      ],
      scienceFact: L(
        'Tree nuts feed busy squirrels, snakes hunt on the forest floor, and hawks watch from the sky!',
        'बीज गिलहरी खाती है, साँप गिलहरी को और बाज़ आसमान से साँप का शिकार करता है!',
        'কেৰ্কেটুৱাই গুটি খায়, সাপে কেৰ্কেটুৱা খায় আৰু শেন চৰায়ে সাপ চিকাৰ কৰে!',
        'কাঠবিড়ালি ফল খায়, সাপ কাঠবিড়ালি খায় আর বাজপাখি সাপ শিকার করে!'
      ),
    },
    {
      id: 'fc-h4',
      habitat: L('Arctic Ice', 'बर्फीला समुद्र', 'বৰফৰ সাগৰ', 'বরফের সাগর'),
      orderedChain: [
        { id: 'algae', emoji: '🌿', label: L('Tiny Algae', 'शैवाल', 'ক্ষুদ্ৰ শেলাই', 'ক্ষুদ্র শৈবাল') },
        { id: 'krill', emoji: '🦐', label: L('Krill', 'क्रिल', 'ক্ৰিল', 'ক্রিল') },
        { id: 'penguin', emoji: '🐧', label: L('Penguin', 'पेंगुइन', 'পেংগুইন', 'পেঙ্গুইন') },
        { id: 'orca', emoji: '🐋', label: L('Whale', 'व्हेल', 'তিমি', 'তিমি') },
      ],
      scienceFact: L(
        'Tiny sea algae feed krill, penguins swim fast to catch krill, and whales roam the cold sea!',
        'छोटे शैवाल क्रिल का भोजन हैं, पेंगुइन क्रिल खाते हैं और व्हेल समुद्र में तैरती है!',
        'ক্ষুদ্ৰ শেলাই ক্ৰিলে খায়, পেংগুইনে ক্ৰিল খায় আৰু তিমি ঠাণ্ডা সাগৰত থাকে!',
        'ক্ষুদ্র শৈবাল ক্রিল খায়, পেঙ্গুইন ক্রিল খায় আর তিমি ঠান্ডা সাগরে ঘুরে বেড়ায়!'
      ),
    },
  ],
};

export function validateFoodChainOrder(
  selectedIds: string[],
  orderedChain: FoodChainNode[]
): boolean {
  if (selectedIds.length !== orderedChain.length) return false;
  return orderedChain.every((node, idx) => selectedIds[idx] === node.id);
}

// =========================================================================
// GAME 10: PIXEL ART MOSAIC COPY (Drawing & Creativity + Shapes & Patterns)
// =========================================================================
export interface PixelPaletteColor {
  code: string; // single character key used in pattern strings ('.' = empty/white)
  hex: string;
  label: LocalizedText;
}

export const PIXEL_PALETTE: Record<string, PixelPaletteColor> = {
  R: { code: 'R', hex: '#F43F5E', label: L('Rose Red', 'गुलाबी लाल', 'ৰঙা', 'গোলাপি লাল') },
  Y: { code: 'Y', hex: '#FACC15', label: L('Sunny Yellow', 'पीला', 'হালধীয়া', 'হলুদ') },
  G: { code: 'G', hex: '#22C55E', label: L('Leaf Green', 'हरा', 'সেউজীয়া', 'সবুজ') },
  B: { code: 'B', hex: '#38BDF8', label: L('Sky Blue', 'आसमानी नीला', 'নীলা', 'আকাশি নীল') },
  P: { code: 'P', hex: '#A855F7', label: L('Grape Purple', 'बैंगनी', 'বেঙুনীয়া', 'বেগুনি') },
  O: { code: 'O', hex: '#FB923C', label: L('Warm Orange', 'नारंगी', 'সুমথিৰা', 'কমলা') },
};

export interface PixelMosaicPuzzle {
  id: string;
  emoji: string;
  name: LocalizedText;
  size: number;
  /** Row strings of length `size`, '.' means empty/white, letters refer to PIXEL_PALETTE */
  rows: string[];
  paletteCodes: string[];
}

export const PIXEL_MOSAIC_PUZZLES: Record<GameDifficulty, PixelMosaicPuzzle[]> = {
  easy: [
    {
      id: 'px-e1',
      emoji: '❤️',
      name: L('Sweet Heart', 'प्यारा दिल', 'মৰমৰ হৃদয়', 'মিষ্টি হৃদয়'),
      size: 4,
      rows: ['R..R', 'RRRR', 'RRRR', '.RR.'],
      paletteCodes: ['R'],
    },
    {
      id: 'px-e2',
      emoji: '🌼',
      name: L('Sunny Daisy', 'नन्हा फूल', 'সৰু ফুল', 'ছোট ফুল'),
      size: 4,
      rows: ['.PP.', 'PYYP', '.PP.', '.GG.'],
      paletteCodes: ['P', 'Y', 'G'],
    },
    {
      id: 'px-e3',
      emoji: '⛵',
      name: L('Little Sailboat', 'छोटी नाव', 'সৰু নাও', 'ছোট নৌকা'),
      size: 4,
      rows: ['.Y..', '.YY.', 'OOOO', 'BBBB'],
      paletteCodes: ['Y', 'O', 'B'],
    },
  ],
  medium: [
    {
      id: 'px-m1',
      emoji: '🏠',
      name: L('Cozy Cottage', 'सुंदर घर', 'ধুনীয়া ঘৰ', 'সুন্দর ঘর'),
      size: 5,
      rows: ['..R..', '.RRR.', 'RRRRR', '.YBY.', '.YYY.'],
      paletteCodes: ['R', 'Y', 'B'],
    },
    {
      id: 'px-m2',
      emoji: '🦋',
      name: L('Garden Butterfly', 'रंगीन तितली', 'ৰঙীন পখিলা', 'রঙিন প্রজাপতি'),
      size: 5,
      rows: ['P...P', 'PPYPP', '.PYP.', 'OOYOO', 'O...O'],
      paletteCodes: ['P', 'Y', 'O'],
    },
    {
      id: 'px-m3',
      emoji: '🌳',
      name: L('Apple Tree', 'सेब का पेड़', 'আপেল গছ', 'আপেল গাছ'),
      size: 5,
      rows: ['.GGG.', 'GRGRG', 'GGGGG', '..O..', '..O..'],
      paletteCodes: ['G', 'R', 'O'],
    },
  ],
  hard: [
    {
      id: 'px-h1',
      emoji: '🚀',
      name: L('Space Rocket', 'अंतरिक्ष रॉकेट', 'মহাকাশ ৰকেট', 'মহাকাশ রকেট'),
      size: 6,
      rows: ['..RR..', '.RBBR.', '.RBBR.', 'RRBBRR', '..OO..', '..YY..'],
      paletteCodes: ['R', 'B', 'O', 'Y'],
    },
    {
      id: 'px-h2',
      emoji: '👑',
      name: L('Golden Crown', 'सुनहरा मुकुट', 'সোণালী মুকুট', 'সোনার মুকুট'),
      size: 6,
      rows: ['Y....Y', 'YY..YY', 'YYYYYY', 'YRBBPY', 'YYYYYY', '......'],
      paletteCodes: ['Y', 'R', 'B', 'P'],
    },
    {
      id: 'px-h3',
      emoji: '🌈',
      name: L('Rainbow Arch', 'इंद्रधनुष', 'ৰামধেনু', 'রামধনু'),
      size: 6,
      rows: ['.RRRR.', 'ROOOOR', 'ROYYOR', 'RGYGGR', 'B....B', 'B....B'],
      paletteCodes: ['R', 'O', 'Y', 'G', 'B'],
    },
  ],
};

export function evaluatePixelMosaic(
  targetRows: string[],
  playerGrid: string[]
): { matchedColored: number; totalColored: number; wrongFilled: number; isComplete: boolean } {
  const flatTarget = targetRows.join('').split('');
  let matchedColored = 0;
  let totalColored = 0;
  let wrongFilled = 0;

  for (let i = 0; i < flatTarget.length; i++) {
    const t = flatTarget[i];
    const p = playerGrid[i] ?? '.';
    if (t !== '.') {
      totalColored++;
      if (p === t) {
        matchedColored++;
      } else if (p !== '.') {
        wrongFilled++;
      }
    } else if (p !== '.') {
      wrongFilled++;
    }
  }

  return {
    matchedColored,
    totalColored,
    wrongFilled,
    isComplete: matchedColored === totalColored && wrongFilled === 0,
  };
}
