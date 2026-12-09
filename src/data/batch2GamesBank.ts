import {
  AgeBand,
  Batch2GameId,
  CategoryId,
  GameDifficulty,
  Language,
  LearningCentreId,
  LocalizedText,
} from '../types/learning';

export interface Batch2CatalogMeta {
  id: Batch2GameId;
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

export const BATCH2_GAMES_CATALOG: Batch2CatalogMeta[] = [
  {
    id: 'b2-symmetry-sketch-studio',
    centre: 'drawing-studio',
    categories: ['drawing', 'shapes-patterns'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🦋',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    contentKind: 'game',
    title: L(
      'Magic Mirror Art Painter',
      'जादुई दर्पण चित्रकला खेल',
      'যাদুকৰী আইনা চিত্ৰকলা খেল',
      'জাদুর আয়না ছবি আঁকা'
    ),
    shortDesc: L(
      'Paint the right half of butterflies, flowers, castles & rockets to mirror the colourful left half!',
      'तितली, फूल, किले और रॉकेट के दाएँ हिस्से में बाएँ जैसा रंग भरकर समरूप चित्र बनाएँ!',
      'পখিলা, ফুল, দুৰ্গ আৰু ৰকেটৰ সোঁফালে বাঁওফালৰ দৰে একে ৰং ভৰাই ছবি সম্পূৰ্ণ কৰক!',
      'প্রজাপতি, ফুল, দুর্গ ও রকেটের ডান পাশে বাম পাশের মতো রং বসিয়ে প্রতিসম ছবি আঁকো!'
    ),
    instruction: L(
      'Pick a paint colour below and tap the matching mirror zones on the right side to copy the left half!',
      'नीचे से रंग चुनें और दाईं ओर के सही हिस्सों पर टैप कर दर्पण चित्र पूरा करें!',
      'তলৰ পৰা ৰং বাছনি কৰি সোঁফালৰ আইনাৰ দৰে অংশবোৰত ৰং ভৰাওক!',
      'নিচ থেকে রং বেছে ডান দিকের আয়না-মিলানো অংশগুলোতে ট্যাপ করে ছবি শেষ করো!'
    ),
    categoryLabel: L('Symmetry Art', 'समरूप चित्रकला', 'সমমিতি চিত্ৰকলা', 'প্রতিসম আঁকা'),
    ageRange: AGE_4_8,
  },
  {
    id: 'b2-sticker-scene-matcher',
    centre: 'drawing-studio',
    categories: ['drawing'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🏞️',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    contentKind: 'game',
    title: L(
      'Storybook Sticker Scene Quest',
      'कहानी स्टिकर दृश्य खेल',
      'সাধুকথাৰ ষ্টিকাৰ দৃশ্য খেল',
      'গল্পের স্টিকার দৃশ্য খেলা'
    ),
    shortDesc: L(
      'Place suns, sailboats, ducks, stars & balloons onto glowing spots to build lively storybook pictures!',
      'सूरज, नाव, बत्तख, तारे और गुब्बारे सही जगह रखकर सुंदर कहानी का चित्र बनाएँ!',
      'বেলি, নাও, হাঁহ, তৰা আৰু বেলুন শুদ্ধ ঠাইত বহুৱাই ধুনীয়া ছবি সাজক!',
      'সূর্য, নৌকা, হাঁস, তারা আর বেলুন সঠিক জায়গায় বসিয়ে গল্পের ছবি সাজিয়ে তোলো!'
    ),
    instruction: L(
      'Pick a glowing spot on the scene or pick a sticker below, then match every sticker to its story clue!',
      'स्टिकर चुनें और चित्र में उसके सही चमकते स्थान पर टैप करके दृश्य पूरा करें!',
      'তলৰ পৰা ষ্টিকাৰ বাছক আৰু ছবিৰ শুদ্ধ উজ্জ্বল ঠাইত টেপ কৰি দৃশ্য সম্পূৰ্ণ কৰক!',
      'নিচ থেকে স্টিকার বেছে ছবির সঠিক উজ্জ্বল ঘরে ট্যাপ করে দৃশ্যটি সাজাও!'
    ),
    categoryLabel: L('Creative Scene', 'रचनात्मक दृश्य', 'সৃজনীশীল দৃশ্য', 'সৃজনশীল দৃশ্য'),
    ageRange: AGE_4_7,
  },
  {
    id: 'b2-bengali-kar-jadu',
    centre: 'language-centre',
    categories: ['bengali'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🪄',
    pastelBg: 'bg-[#FFE4E6]',
    borderClass: 'border-rose-200',
    contentKind: 'game',
    title: L(
      'Bengali Kar-Chinho Magic',
      'बांग्ला कार-चिह्न जादू',
      'বাংলা কাৰ-চিহ্ন যাদু',
      'বাংলা কার-চিহ্ন জাদু'
    ),
    shortDesc: L(
      'Pick the right Bengali কার-চিহ্ন (া, ি, ী, ু, ূ, ে, ো, ৈ, ৌ) to magically complete words with audio!',
      'सही बांग्ला कार-चिह्न (া, ি, ী, ু, ে, ো) जोड़कर चित्र वाले शब्द बनाएँ और उच्चारण सुनें!',
      'শুদ্ধ বাংলা কাৰ-চিহ্ন (া, ি, ী, ু, ে, ো) মিলাই ছবিৰ শব্দ গঠন কৰক!',
      'সঠিক বাংলা কার-চিহ্ন (া, ি, ী, ু, ূ, ে, ো, ৈ, ৌ) বসিয়ে ছবির শব্দ তৈরি করো ও উচ্চারণ শোনো!'
    ),
    instruction: L(
      'Look at the picture, listen to the Bengali word, and tap the missing কার-চিহ্ন tile!',
      'चित्र देखें, बांग्ला शब्द सुनें और सही कार-चिह्न पर टैप करें!',
      'ছবিখন চাই বাংলা শব্দটো শুনক আৰু শুদ্ধ কাৰ-চিহ্নত টেপ কৰক!',
      'ছবি দেখো, বাংলা শব্দটি শোনো এবং খালি জায়গার সঠিক কার-চিহ্নে ট্যাপ করো!'
    ),
    categoryLabel: L('Bengali Kar-Chinho', 'बांग्ला मात्रा', 'বাংলা কাৰ-চিহ্ন', 'বাংলা কার-চিহ্ন'),
    ageRange: AGE_5_8,
  },
  {
    id: 'b2-hindi-matra-mantra',
    centre: 'language-centre',
    categories: ['hindi'],
    ages: ['4-5', '6-7', '8'],
    emoji: '✨',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    contentKind: 'game',
    title: L(
      'Hindi Matra Magic Lab',
      'हिंदी मात्रा जादू खेल',
      'হিন্দী মাত্ৰা যাদু খেল',
      'হিন্দি মাত্রা জাদু খেলা'
    ),
    shortDesc: L(
      'Fuse Hindi consonants with the right मात्रा (ा, ि, ी, ु, ू, े, ो, ै, ौ) to complete everyday picture words!',
      'व्यंजन के साथ सही मात्रा (ा, ि, ी, ु, ू, े, ो, ै, ौ) जोड़कर पूरा हिंदी शब्द बनाएँ और सुनें!',
      'ব্যঞ্জনবৰ্ণৰ সৈতে শুদ্ধ হিন্দী মাত্ৰা লগাই ছবিৰ শব্দ সম্পূৰ্ণ কৰক!',
      'ব্যঞ্জনবর্ণের সাথে সঠিক হিন্দি মাত্রা জুড়ে প্রতিদিনের ছবির শব্দ তৈরি করো!'
    ),
    instruction: L(
      'Look at the picture, tap Listen, and choose the right Hindi मात्रा to complete the word!',
      'चित्र देखें, आवाज़ सुनें और शब्द पूरा करने के लिए सही मात्रा चुनें!',
      'ছবিখন চাই শুনি লওক আৰু শব্দটো পূৰাবলৈ শুদ্ধ হিন্দী মাত্ৰা বাছক!',
      'ছবিটি দেখো, শব্দটি শোনো আর সঠিক হিন্দি মাত্রাটি বেছে নাও!'
    ),
    categoryLabel: L('Hindi Matra', 'हिंदी मात्रा', 'হিন্দী মাত্ৰা', 'হিন্দি মাত্রা'),
    ageRange: AGE_5_8,
  },
  {
    id: 'b2-assamese-swaracihna-khel',
    centre: 'language-centre',
    categories: ['assamese'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🪷',
    pastelBg: 'bg-[#CCFBF1]',
    borderClass: 'border-teal-200',
    contentKind: 'game',
    title: L(
      'Assamese Swaracihna Magic',
      'असमिया मात्रा जादू खेल',
      'অসমীয়া স্বৰচিহ্ন যাদু খেল',
      'অসমীয়া স্বরচিহ্ন জাদু খেলা'
    ),
    shortDesc: L(
      'Combine Assamese আখৰ (with ৰ & ৱ) and স্বৰচিহ্ন (া, ি, ী, ু, ূ, ে, ো, ৈ, ৌ) to build illustrated words!',
      'असमिया अक्षर और सही मात्रा (া, ি, ী, ু, ে, ো) जोड़कर चित्रों के शब्द बनाएँ!',
      'অসমীয়া আখৰৰ সৈতে শুদ্ধ স্বৰচিহ্ন (া, ি, ী, ু, ূ, ে, ো, ৈ, ৌ) লগাই ছবিৰ শব্দ বনাওক!',
      'অসমীয়া অক্ষরের সাথে সঠিক স্বরচিহ্ন জুড়ে ছবির শব্দ তৈরি করো ও শোনো!'
    ),
    instruction: L(
      'Look at the picture, listen to the Assamese word, and tap the missing স্বৰচিহ্ন tile!',
      'चित्र देखें, असमिया शब्द सुनें और सही मात्रा टाइल पर टैप करें!',
      'ছবিখন চাওক, শব্দটো শুনক আৰু খালী ঠাইৰ শুদ্ধ স্বৰচিহ্ন বাছনি কৰক!',
      'ছবিটি দেখো, অসমীয়া শব্দটি শোনো আর সঠিক স্বরচিহ্নে ট্যাপ করো!'
    ),
    categoryLabel: L('Assamese Swaracihna', 'असमिया मात्रा', 'অসমীয়া স্বৰচিহ্ন', 'অসমীয়া স্বরচিহ্ন'),
    ageRange: AGE_5_8,
  },
  {
    id: 'b2-colour-alchemy-mixer',
    centre: 'visual-learning',
    categories: ['shapes-patterns', 'drawing'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🧪',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    contentKind: 'game',
    title: L(
      'Rainbow Paint Pot Mixer',
      'इंद्रधनुष रंग मिलाओ खेल',
      'ৰামধেনু ৰং মিহলোৱা খেল',
      'রামধনু রং মেশানো খেলা'
    ),
    shortDesc: L(
      'Mix two pastel paint bottles in the magic mixing bowl to brew Orange, Green, Purple, Pink, Teal & Mint!',
      'जादुई प्याले में दो रंग मिलाकर नारंगी, हरा, बैंगनी, गुलाबी और फ़िरोज़ी रंग बनाएँ!',
      'যাদুকৰী পাত্ৰত দুটা ৰং মিহলাই সুমথিৰা, সেউজীয়া, বেঙুনীয়া, গুলপীয়া আদি ৰং বনাওক!',
      'জাদুর পাত্রে দুটি রং মিশিয়ে কমলা, সবুজ, বেগুনি, গোলাপি, টিল আর মিন্ট রং তৈরি করো!'
    ),
    instruction: L(
      'See which colour our animal friend needs, then pick 2 paint bottles to mix the exact shade!',
      'देखें कि हमारे दोस्त को कौन-सा रंग चाहिए, फिर सही रंग बनाने के लिए 2 बोतलें चुनें!',
      'আমাৰ বন্ধুক কোনটো ৰং লাগে চাওক, তাৰ পাছত দুটা ৰঙৰ বটল বাছনি কৰি মিহলাওক!',
      'আমাদের বন্ধু কোন রং চাইছে দেখো, তারপর ঠিক সেই রং বানাতে ২টি রঙের বোতল বেছে নাও!'
    ),
    categoryLabel: L('Colour Mixing', 'रंग मिश्रण', 'ৰং মিশ্ৰণ', 'রং মেশানো'),
    ageRange: AGE_4_8,
  },
  {
    id: 'b2-shape-riddle-builder',
    centre: 'visual-learning',
    categories: ['shapes-patterns'],
    ages: ['4-5', '6-7', '8'],
    emoji: '📐',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    contentKind: 'game',
    title: L(
      'Geometry Clue Detective',
      'आकार जासूस पहेली खेल',
      'আকৃতি চোৰাংচোৱা সাঁথৰ',
      'জ্যামিতি গোয়েন্দা খেলা'
    ),
    shortDesc: L(
      'Count sides, corners & curves to solve playful clues for circles, pentagons, hexagons, crescents & more!',
      'भुजाएँ, कोने और घुमाव गिनकर त्रिभुज, पंचभुज, षट्भुज और अर्धचंद्र जैसे आकार पहचानें!',
      'বাহু আৰু কোণ গণনা কৰি ত্ৰিভুজ, পঞ্চভুজ, ষড়ভুজ, অৰ্ধচন্দ্ৰ আদি আকৃতি চিনি উলিয়াওক!',
      'বাহু আর কোণ গুনে ত্রিভুজ, পঞ্চভুজ, ষড়ভুজ ও অর্ধচন্দ্রের মতো আকৃতি চিনে নাও!'
    ),
    instruction: L(
      'Read or listen to the shape clue, count the sides and corners, and tap the matching SVG shape!',
      'आकार की पहेली पढ़ें या सुनें और सही ज्यामितीय आकार पर टैप करें!',
      'আকৃতিৰ সাঁথৰটো পঢ়ক বা শুনক আৰু শুদ্ধ আকৃতিত টেপ কৰক!',
      'আকৃতির ধাঁধাটি পড়ো বা শোনো, তারপর সঠিক জ্যামিতিক আকৃতিতে ট্যাপ করো!'
    ),
    categoryLabel: L('Shapes & Geometry', 'आकार ज्यामिति', 'আকৃতি জ্যামিতি', 'আকৃতি ও জ্যামিতি'),
    ageRange: AGE_4_8,
  },
  {
    id: 'b2-river-bridge-coder',
    centre: 'puzzle-centre',
    categories: ['puzzles'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🤖',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    contentKind: 'game',
    title: L(
      'Little Robot Step Coder',
      'नन्हा रोबोट कोडिंग पहेली',
      'সৰু ৰবট পথ-সজোৱা সাঁথৰ',
      'ছোট রোবট পথ-কোডার ধাঁধা'
    ),
    shortDesc: L(
      'Queue up ⬆️ ⬇️ ⬅️ ➡️ arrow steps and press Run to guide your friendly robot around ponds to the star!',
      'तीर के कदम (⬆️ ⬇️ ⬅️ ➡️) जोड़ें और चलाएँ दबाकर नन्हे रोबोट को तारे तक पहुँचाएँ!',
      'কাঁড়ৰ খোজবোৰ (⬆️ ⬇️ ⬅️ ➡️) সজাই চলাওক টিপক আৰু সৰু ৰবটক তৰালৈ লৈ যাওক!',
      'তীরের ধাপ (⬆️ ⬇️ ⬅️ ➡️) সাজিয়ে চালাও টিপে ছোট রোবটকে পুকুর এড়িয়ে তারার কাছে পৌঁছে দাও!'
    ),
    instruction: L(
      'Tap arrow buttons to plan a path avoiding rocks and ponds, then tap Run Code to watch Robot move!',
      'चट्टानों और तालाब से बचते हुए तीर के कदम चुनें, फिर चलाएँ पर टैप करें!',
      'শিল আৰু পুখুৰী এৰাই যাবলৈ কাঁড়বোৰ বাছক, তাৰ পাছত চলাওক টিপি ৰবটক আগুৱাই নিয়ক!',
      'পাথর আর পুকুর এড়িয়ে যাওয়ার তীর সাজাও, তারপর কোড চালাও টিপে রোবটকে এগিয়ে নাও!'
    ),
    categoryLabel: L('Coding Logic', 'कोडिंग तर्क', 'ক’ডিং যুক্তি', 'কোডিং যুক্তি'),
    ageRange: AGE_5_8,
  },
  {
    id: 'b2-scale-logic-weights',
    centre: 'puzzle-centre',
    categories: ['puzzles', 'mathematics'],
    ages: ['6-7', '8'],
    emoji: '⚖️',
    pastelBg: 'bg-[#FEF9C3]',
    borderClass: 'border-yellow-200',
    contentKind: 'game',
    title: L(
      'Mystery Weight Balance Logic',
      'रहस्य वज़न तराज़ू पहेली',
      'ৰহস্যময় ওজন তৰ্জু সাঁথৰ',
      'রহস্য ওজন দাঁড়িপাল্লা ধাঁধা'
    ),
    shortDesc: L(
      'Use balanced fruit & toy scales as clues to figure out the secret number weight of the mystery item!',
      'संतुलित तराज़ू के संकेतों से फल और खिलौने का छिपा हुआ वज़न पता लगाएँ!',
      'সমান হোৱা তৰ্জুৰ ইংগিত চাই ৰহস্যময় ফল বা খেলনাৰ সংখ্যা ওজন উলিয়াওক!',
      'সমান হওয়া দাঁড়িপাল্লার সূত্র দেখে রহস্যময় ফল বা খেলনার ওজন কত বের করো!'
    ),
    instruction: L(
      'Study the balanced clue scales carefully to find the secret weight of the mystery picture!',
      'संतुलित तराज़ू के संकेतों को ध्यान से देखें और रहस्यमयी चीज़ का सही मान चुनें!',
      'সমান তৰ্জুকেইখন মন দি চাওক আৰু ৰহস্যময় বস্তুটোৰ শুদ্ধ ওজন বাছনি কৰক!',
      'সমান দাঁড়িপাল্লাগুলো ভালো করে দেখো আর রহস্যময় ছবিটির সঠিক ওজন বেছে নাও!'
    ),
    categoryLabel: L('Algebra Logic', 'तर्क तराज़ू', 'যুক্তি তৰ্জু', 'যুক্তি ও ওজন'),
    ageRange: AGE_6_8,
  },
  {
    id: 'b2-india-world-wonders',
    centre: 'science-gk',
    categories: ['general-knowledge'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🗺️',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    contentKind: 'game',
    title: L(
      'India, Northeast & World Explorer',
      'भारत, पूर्वोत्तर व विश्व ज्ञान खेल',
      'ভাৰত, উত্তৰ-পূব আৰু বিশ্ব জ্ঞান',
      'ভারত, উত্তর-পূর্ব ও বিশ্ব অভিযান'
    ),
    shortDesc: L(
      'Discover national symbols, Kaziranga, Sundarbans, Indian festivals, rivers & world wonders with fun facts!',
      'राष्ट्रीय प्रतीक, काज़ीरंगा, सुंदरबन, त्योहार, नदियाँ और दुनिया के अजूबों के मज़ेदार सवाल खेलें!',
      'ৰাষ্ট্ৰীয় প্ৰতীক, কাজিৰঙা, সুন্দৰবন, উৎসৱ, নদী আৰু বিশ্বৰ আচৰিত ঠাইৰ বিষয়ে জানক!',
      'জাতীয় প্রতীক, কাজিরাঙা, সুন্দরবন, উৎসব, নদী ও বিশ্বের আশ্চর্য বিষয় নিয়ে মজার কুইজ খেলো!'
    ),
    instruction: L(
      'Read or listen to each explorer card clue and choose the right answer to unlock a fun fact!',
      'हर खोज कार्ड का प्रश्न पढ़ें या सुनें और मज़ेदार तथ्य जानने के लिए सही उत्तर चुनें!',
      'প্ৰতিটো কাৰ্ডৰ প্ৰশ্ন পঢ়ক বা শুনক আৰু নতুন তথ্য জানিবলৈ শুদ্ধ উত্তৰ বাছক!',
      'প্রতিটি অভিযান কার্ডের প্রশ্ন পড়ো বা শোনো, আর মজার তথ্য জানতে সঠিক উত্তর বেছে নাও!'
    ),
    categoryLabel: L('India & World GK', 'भारत व विश्व ज्ञान', 'ভাৰত ও বিশ্ব জ্ঞান', 'ভারত ও বিশ্ব জিকে'),
    ageRange: AGE_5_8,
  },
];

export const BATCH2_GAME_ID_SET = new Set<string>(BATCH2_GAMES_CATALOG.map((g) => g.id));

export function isBatch2GameId(id: string): id is Batch2GameId {
  return BATCH2_GAME_ID_SET.has(id);
}

// =========================================================================
// GAME 1 (88): MAGIC MIRROR ART PAINTER (Symmetry Drawing)
// =========================================================================
export interface SymmetryPaintColor {
  id: string;
  hex: string;
  label: LocalizedText;
}

export const SYMMETRY_PALETTE: Record<string, SymmetryPaintColor> = {
  pink: { id: 'pink', hex: '#F472B6', label: L('Rose Pink', 'गुलाबी', 'গুলপীয়া', 'গোলাপি') },
  sky: { id: 'sky', hex: '#38BDF8', label: L('Sky Blue', 'नीला', 'নীলা', 'আকাশি') },
  amber: { id: 'amber', hex: '#FBBF24', label: L('Sunny Gold', 'सुनहरा', 'সোণালী', 'সোনালি') },
  mint: { id: 'mint', hex: '#34D399', label: L('Mint Green', 'हरा', 'সেউজীয়া', 'সবুজ') },
  violet: { id: 'violet', hex: '#A78BFA', label: L('Lavender', 'बैंगनी', 'বেঙুনীয়া', 'বেগুনি') },
  coral: { id: 'coral', hex: '#FB7185', label: L('Coral Red', 'लाल', 'ৰঙা', 'লাল') },
};

export interface SymmetryZone {
  id: string;
  /** SVG path or shape defined in left half (x: 0..140); mirrored automatically across x=140 */
  leftPath: string;
  targetColor: string;
}

export interface SymmetryArtwork {
  id: string;
  emoji: string;
  name: LocalizedText;
  zones: SymmetryZone[];
  paletteIds: string[];
}

export const SYMMETRY_ARTWORKS: Record<GameDifficulty, SymmetryArtwork[]> = {
  easy: [
    {
      id: 'sym-e1',
      emoji: '🦋',
      name: L('Garden Butterfly', 'बगीचे की तितली', 'বাগিচাৰ পখিলা', 'বাগানের প্রজাপতি'),
      paletteIds: ['pink', 'amber', 'sky'],
      zones: [
        { id: 'top-wing', leftPath: 'M 136 90 C 80 28, 18 38, 32 95 C 44 128, 96 125, 136 112 Z', targetColor: 'pink' },
        { id: 'top-dot', leftPath: 'M 68 78 m -15 0 a 15 15 0 1 0 30 0 a 15 15 0 1 0 -30 0', targetColor: 'amber' },
        { id: 'low-wing', leftPath: 'M 136 118 C 92 124, 44 138, 56 178 C 68 206, 114 196, 136 154 Z', targetColor: 'sky' },
        { id: 'body', leftPath: 'M 130 68 L 140 68 L 140 176 L 130 176 Z', targetColor: 'amber' },
      ],
    },
    {
      id: 'sym-e2',
      emoji: '🏠',
      name: L('Mirror Cottage', 'सुंदर घर', 'ধুনীয়া ঘৰ', 'মিষ্টি কুটির'),
      paletteIds: ['coral', 'amber', 'sky'],
      zones: [
        { id: 'roof', leftPath: 'M 140 34 L 40 105 L 140 105 Z', targetColor: 'coral' },
        { id: 'wall', leftPath: 'M 56 105 L 140 105 L 140 198 L 56 198 Z', targetColor: 'amber' },
        { id: 'window', leftPath: 'M 76 126 L 114 126 L 114 162 L 76 162 Z', targetColor: 'sky' },
        { id: 'door', leftPath: 'M 124 152 L 140 152 L 140 198 L 124 198 Z', targetColor: 'coral' },
      ],
    },
    {
      id: 'sym-e3',
      emoji: '🌷',
      name: L('Spring Tulip', 'बसंत का फूल', 'বসন্তৰ ফুল', 'বসন্তের টিউলিপ'),
      paletteIds: ['pink', 'mint', 'amber'],
      zones: [
        { id: 'petal-out', leftPath: 'M 140 138 C 76 136, 54 92, 74 42 C 96 66, 118 76, 140 52 Z', targetColor: 'pink' },
        { id: 'petal-in', leftPath: 'M 140 128 C 102 124, 92 94, 110 66 C 122 82, 132 82, 140 60 Z', targetColor: 'amber' },
        { id: 'stem', leftPath: 'M 132 138 L 140 138 L 140 206 L 132 206 Z', targetColor: 'mint' },
        { id: 'leaf', leftPath: 'M 132 192 C 88 186, 62 162, 66 142 C 98 152, 118 168, 132 178 Z', targetColor: 'mint' },
      ],
    },
  ],
  medium: [
    {
      id: 'sym-m1',
      emoji: '🚀',
      name: L('Star Rocket', 'तारा रॉकेट', 'তৰা ৰকেট', 'তারার রকেট'),
      paletteIds: ['coral', 'sky', 'amber', 'violet'],
      zones: [
        { id: 'nose', leftPath: 'M 140 24 C 110 48, 96 74, 96 90 L 140 90 Z', targetColor: 'coral' },
        { id: 'hull', leftPath: 'M 96 90 L 140 90 L 140 172 L 96 172 Z', targetColor: 'sky' },
        { id: 'porthole', leftPath: 'M 140 112 A 18 18 0 0 0 140 148 Z', targetColor: 'amber' },
        { id: 'fin', leftPath: 'M 96 132 L 54 176 L 96 172 Z', targetColor: 'violet' },
        { id: 'flame-out', leftPath: 'M 110 172 L 140 172 L 140 212 L 116 196 Z', targetColor: 'amber' },
        { id: 'stripe', leftPath: 'M 96 156 L 140 156 L 140 172 L 96 172 Z', targetColor: 'coral' },
      ],
    },
    {
      id: 'sym-m2',
      emoji: '🦉',
      name: L('Wise Pastel Owl', 'नन्हा उल्लू', 'মৰমৰ ফেঁচা', 'মিষ্টি পেঁচা'),
      paletteIds: ['violet', 'amber', 'pink', 'mint'],
      zones: [
        { id: 'ear', leftPath: 'M 86 58 L 76 28 L 112 46 Z', targetColor: 'violet' },
        { id: 'head', leftPath: 'M 140 42 C 88 42, 68 78, 68 134 C 68 178, 96 200, 140 200 Z', targetColor: 'violet' },
        { id: 'eye-ring', leftPath: 'M 106 94 m -20 0 a 20 20 0 1 0 40 0 a 20 20 0 1 0 -40 0', targetColor: 'amber' },
        { id: 'belly', leftPath: 'M 140 132 C 108 132, 98 158, 102 188 L 140 194 Z', targetColor: 'pink' },
        { id: 'wing', leftPath: 'M 72 114 C 46 128, 46 168, 76 184 C 84 166, 86 134, 72 114 Z', targetColor: 'mint' },
        { id: 'beak', leftPath: 'M 140 108 L 128 118 L 140 130 Z', targetColor: 'amber' },
      ],
    },
    {
      id: 'sym-m3',
      emoji: '👑',
      name: L('Royal Gem Crown', 'सुनहरा मुकुट', 'সোণালী মুকুট', 'রত্নময় মুকুট'),
      paletteIds: ['amber', 'coral', 'sky', 'mint'],
      zones: [
        { id: 'tip-outer', leftPath: 'M 42 74 L 78 118 L 54 156 L 38 156 Z', targetColor: 'amber' },
        { id: 'tip-mid', leftPath: 'M 78 118 L 106 62 L 128 118 L 106 156 L 54 156 Z', targetColor: 'amber' },
        { id: 'tip-center', leftPath: 'M 128 118 L 140 46 L 140 156 L 106 156 Z', targetColor: 'amber' },
        { id: 'band', leftPath: 'M 44 156 L 140 156 L 140 186 L 44 186 Z', targetColor: 'coral' },
        { id: 'gem-side', leftPath: 'M 86 171 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0', targetColor: 'sky' },
        { id: 'gem-top', leftPath: 'M 106 54 m -9 0 a 9 9 0 1 0 18 0 a 9 9 0 1 0 -18 0', targetColor: 'mint' },
      ],
    },
  ],
  hard: [
    {
      id: 'sym-h1',
      emoji: '🏰',
      name: L('Fairy Castle', 'परियों का किला', 'পৰীৰ দুৰ্গ', 'পরীর দুর্গ'),
      paletteIds: ['violet', 'pink', 'sky', 'amber', 'mint'],
      zones: [
        { id: 'side-spire', leftPath: 'M 42 76 L 62 32 L 82 76 Z', targetColor: 'pink' },
        { id: 'side-tower', leftPath: 'M 46 76 L 78 76 L 78 196 L 46 196 Z', targetColor: 'violet' },
        { id: 'mid-wall', leftPath: 'M 78 106 L 116 106 L 116 196 L 78 196 Z', targetColor: 'sky' },
        { id: 'center-spire', leftPath: 'M 116 74 L 140 24 L 140 74 Z', targetColor: 'amber' },
        { id: 'center-keep', leftPath: 'M 116 74 L 140 74 L 140 148 L 116 148 Z', targetColor: 'pink' },
        { id: 'gate', leftPath: 'M 116 148 L 140 148 L 140 196 L 116 196 Z', targetColor: 'amber' },
        { id: 'window-left', leftPath: 'M 54 102 L 70 102 L 70 128 L 54 128 Z', targetColor: 'amber' },
        { id: 'bush', leftPath: 'M 24 196 C 24 172, 48 166, 62 182 L 62 196 Z', targetColor: 'mint' },
      ],
    },
    {
      id: 'sym-h2',
      emoji: '🦚',
      name: L('Dancing Peacock', 'नाचता मोर', 'নাচি থকা ময়ূৰ', 'নাচুনে ময়ূর'),
      paletteIds: ['mint', 'sky', 'amber', 'violet', 'pink'],
      zones: [
        { id: 'feather-1', leftPath: 'M 140 130 L 42 64 C 60 40, 88 42, 108 66 Z', targetColor: 'mint' },
        { id: 'feather-2', leftPath: 'M 140 130 L 32 114 C 34 86, 54 72, 86 84 Z', targetColor: 'sky' },
        { id: 'feather-3', leftPath: 'M 140 130 L 44 162 C 36 138, 48 118, 82 120 Z', targetColor: 'mint' },
        { id: 'eye-1', leftPath: 'M 74 66 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0', targetColor: 'amber' },
        { id: 'eye-2', leftPath: 'M 58 104 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0', targetColor: 'violet' },
        { id: 'eye-3', leftPath: 'M 66 142 m -10 0 a 10 10 0 1 0 20 0 a 10 10 0 1 0 -20 0', targetColor: 'pink' },
        { id: 'neck', leftPath: 'M 122 86 C 122 66, 140 66, 140 86 L 140 144 L 122 144 Z', targetColor: 'sky' },
        { id: 'body', leftPath: 'M 140 138 C 110 138, 104 176, 118 198 L 140 198 Z', targetColor: 'violet' },
      ],
    },
    {
      id: 'sym-h3',
      emoji: '🎭',
      name: L('Carnival Mask', 'रंगीन मुखौटा', 'ৰঙীন মুখা', 'উৎসবের মুখোশ'),
      paletteIds: ['coral', 'amber', 'sky', 'violet', 'mint'],
      zones: [
        { id: 'top-crown', leftPath: 'M 140 44 L 84 68 L 106 88 L 140 78 Z', targetColor: 'amber' },
        { id: 'cheek-top', leftPath: 'M 36 92 C 56 68, 92 72, 140 78 L 140 116 L 44 118 Z', targetColor: 'coral' },
        { id: 'cheek-low', leftPath: 'M 44 118 L 140 116 L 140 162 C 92 162, 58 148, 44 118 Z', targetColor: 'violet' },
        { id: 'eye-cut', leftPath: 'M 72 108 C 82 94, 104 94, 114 108 C 104 122, 82 122, 72 108 Z', targetColor: 'sky' },
        { id: 'side-wing', leftPath: 'M 36 92 L 16 68 L 46 68 L 58 84 Z', targetColor: 'mint' },
        { id: 'side-plume', leftPath: 'M 44 118 L 22 134 L 46 146 L 56 130 Z', targetColor: 'amber' },
        { id: 'nose-gem', leftPath: 'M 140 120 L 126 134 L 140 148 Z', targetColor: 'mint' },
        { id: 'brow-dot', leftPath: 'M 94 74 m -7 0 a 7 7 0 1 0 14 0 a 7 7 0 1 0 -14 0', targetColor: 'sky' },
      ],
    },
  ],
};

export function evaluateSymmetryProgress(
  zones: SymmetryZone[],
  paintedMap: Record<string, string>
): { matched: number; total: number; isComplete: boolean } {
  let matched = 0;
  for (const z of zones) {
    if (paintedMap[z.id] === z.targetColor) {
      matched++;
    }
  }
  return { matched, total: zones.length, isComplete: matched === zones.length };
}

// =========================================================================
// GAME 2 (89): STORYBOOK STICKER SCENE QUEST (Drawing & Creativity)
// =========================================================================
export interface StickerSpot {
  id: string;
  stickerId: string;
  xPct: number; // 12..88
  yPct: number; // 16..84
  clue: LocalizedText;
}

export interface StickerItem {
  id: string;
  emoji: string;
  label: LocalizedText;
}

export interface StickerSceneRound {
  id: string;
  title: LocalizedText;
  skyGrad: string;
  groundColor: string;
  waterBand?: boolean;
  spots: StickerSpot[];
  tray: StickerItem[];
}

export const STICKER_SCENES: Record<GameDifficulty, StickerSceneRound[]> = {
  easy: [
    {
      id: 'sc-e1',
      title: L('Sunny Meadow Morning', 'धूप वाला हरा मैदान', 'ৰ’দঘাই সেউজীয়া পথাৰ', 'রোদঝলমলে সবুজ মাঠ'),
      skyGrad: 'from-sky-100 to-amber-50',
      groundColor: '#BBF7D0',
      spots: [
        { id: 's1', stickerId: 'sun', xPct: 22, yPct: 24, clue: L('Shining Sun in the morning sky', 'आसमान में चमकता सूरज', 'আকাশত জিলিকা বেলি', 'আকাশে ঝলমলে সূর্য') },
        { id: 's2', stickerId: 'tree', xPct: 76, yPct: 62, clue: L('Tall green tree on the hill', 'मैदान में हरा पेड़', 'পথাৰত সেউজীয়া গছ', 'মাঠে সবুজ গাছ') },
        { id: 's3', stickerId: 'bunny', xPct: 35, yPct: 74, clue: L('Happy bunny hopping on grass', 'घास पर कूदता खरगोश', 'ঘাঁহনিত জঁপিওৱা শহা পহু', 'ঘাসে লাফানো খরগোশ') },
      ],
      tray: [
        { id: 'sun', emoji: '☀️', label: L('Sun', 'सूरज', 'বেলি', 'সূর্য') },
        { id: 'tree', emoji: '🌳', label: L('Tree', 'पेड़', 'গছ', 'গাছ') },
        { id: 'bunny', emoji: '🐇', label: L('Bunny', 'खरगोश', 'শহা পহু', 'খরগোশ') },
      ],
    },
    {
      id: 'sc-e2',
      title: L('Happy Duck Pond', 'बत्तख वाला तालाब', 'হাঁহৰ পুখুৰী', 'হাঁসের পুকুর'),
      skyGrad: 'from-sky-100 to-cyan-50',
      groundColor: '#A7F3D0',
      waterBand: true,
      spots: [
        { id: 's1', stickerId: 'cloud', xPct: 74, yPct: 22, clue: L('Fluffy cloud floating high', 'आसमान में सफेद बादल', 'আকাশত শুকুলা ডাৱৰ', 'আকাশে সাদা মেঘ') },
        { id: 's2', stickerId: 'duck', xPct: 48, yPct: 62, clue: L('Yellow duck swimming in water', 'पानी में तैरती बत्तख', 'পানীত সাঁতোৰা হাঁহ', 'জলে সাঁতার কাটা হাঁস') },
        { id: 's3', stickerId: 'lotus', xPct: 22, yPct: 66, clue: L('Pink lotus blooming on the pond', 'तालाब में खिला गुलाबी कमल', 'পুখুৰীত ফুলা পদুম ফুল', 'পুকুরে ফোটা গোলাপি পদ্ম') },
      ],
      tray: [
        { id: 'cloud', emoji: '☁️', label: L('Cloud', 'बादल', 'ডাৱৰ', 'মেঘ') },
        { id: 'duck', emoji: '🦆', label: L('Duck', 'बत्तख', 'হাঁহ', 'হাঁস') },
        { id: 'lotus', emoji: '🪷', label: L('Lotus', 'कमल', 'পদুম', 'পদ্ম') },
      ],
    },
    {
      id: 'sc-e3',
      title: L('Starry Bedtime Sky', 'तारों भरा आसमान', 'তৰাৰে ভৰা ৰাতি', 'তারার আকাশ'),
      skyGrad: 'from-indigo-900 to-violet-800',
      groundColor: '#312E81',
      spots: [
        { id: 's1', stickerId: 'moon', xPct: 24, yPct: 26, clue: L('Glowing crescent Moon', 'चमकता चाँद', 'জিলিকা জোনবাই', 'উজ্জ্বল চাঁদ') },
        { id: 's2', stickerId: 'star', xPct: 74, yPct: 26, clue: L('Twinkling golden star', 'टिमटिमाता तारा', 'জিলমিল তৰা', 'ঝলমলে তারা') },
        { id: 's3', stickerId: 'owl', xPct: 52, yPct: 70, clue: L('Sleepy owl on the night branch', 'रात का प्यारा उल्लू', 'ৰাতিৰ ফেঁচা', 'রাতের পেঁচা') },
      ],
      tray: [
        { id: 'moon', emoji: '🌙', label: L('Moon', 'चाँद', 'জোন', 'চাঁদ') },
        { id: 'star', emoji: '⭐', label: L('Star', 'तारा', 'তৰা', 'তারা') },
        { id: 'owl', emoji: '🦉', label: L('Owl', 'उल्लू', 'ফেঁচা', 'পেঁচা') },
      ],
    },
  ],
  medium: [
    {
      id: 'sc-m1',
      title: L('Rainbow Picnic Park', 'इंद्रधनुष पिकनिक पार्क', 'ৰামধেনু বনভোজ পাৰ্ক', 'রামধনু পিকনিক পার্ক'),
      skyGrad: 'from-sky-100 to-rose-50',
      groundColor: '#BBF7D0',
      spots: [
        { id: 's1', stickerId: 'rainbow', xPct: 26, yPct: 24, clue: L('Bright rainbow across the sky', 'आसमान में सुंदर इंद्रधनुष', 'আকাশত ধুনীয়া ৰামধেনু', 'আকাশে রঙিন রামধনু') },
        { id: 's2', stickerId: 'kite', xPct: 76, yPct: 26, clue: L('Kite flying in the breeze', 'हवा में उड़ती पतंग', 'বতাহত উৰা চিলা', 'বাতাসে ওড়া ঘুড়ি') },
        { id: 's3', stickerId: 'basket', xPct: 50, yPct: 74, clue: L('Picnic fruit basket on grass', 'घास पर पिकनिक की टोकरी', 'ঘাঁহনিত ফলৰ পাচি', 'ঘাসে পিকনিকের ঝুড়ি') },
        { id: 's4', stickerId: 'butterfly', xPct: 22, yPct: 68, clue: L('Butterfly near the meadow flowers', 'फूलों के पास तितली', 'ফুলৰ ওচৰত পখিলা', 'ফুলের কাছে প্রজাপতি') },
      ],
      tray: [
        { id: 'rainbow', emoji: '🌈', label: L('Rainbow', 'इंद्रधनुष', 'ৰামধেনু', 'রামধনু') },
        { id: 'kite', emoji: '🪁', label: L('Kite', 'पतंग', 'চিলা', 'ঘুড়ি') },
        { id: 'basket', emoji: '🧺', label: L('Basket', 'टोकरी', 'পাচি', 'ঝুড়ি') },
        { id: 'butterfly', emoji: '🦋', label: L('Butterfly', 'तितली', 'পখিলা', 'প্রজাপতি') },
        { id: 'snowman', emoji: '⛄', label: L('Snowman', 'स्नोमैन', 'বৰফৰ মানুহ', 'তুষারমানব') },
      ],
    },
    {
      id: 'sc-m2',
      title: L('Sunny Beach Holiday', 'समुद्र तट की छुट्टी', 'সাগৰৰ পাৰৰ ফুৰ্তি', 'সমুদ্র সৈকতে ছুটি'),
      skyGrad: 'from-sky-200 to-amber-100',
      groundColor: '#FDE68A',
      waterBand: true,
      spots: [
        { id: 's1', stickerId: 'sun', xPct: 80, yPct: 22, clue: L('Warm summer Sun above', 'चमकता सूरज', 'জ্বলি থকা বেলি', 'গরমের সূর্য') },
        { id: 's2', stickerId: 'boat', xPct: 30, yPct: 56, clue: L('Sailboat floating on blue waves', 'नीले पानी पर तैरती नाव', 'নীলা পানীত ভাঁহি থকা নাও', 'নীল ঢেউয়ে ভাসা নৌকা') },
        { id: 's3', stickerId: 'palm', xPct: 80, yPct: 68, clue: L('Tall coconut palm on sand', 'रेत पर नारियल का पेड़', 'বালিত নাৰিকল গছ', 'বালিতে নারকেল গাছ') },
        { id: 's4', stickerId: 'crab', xPct: 50, yPct: 80, clue: L('Little red crab on warm sand', 'रेत पर छोटा केकड़ा', 'বালিত সৰু কেঁকোৰা', 'বালিতে ছোট কাঁকড়া') },
      ],
      tray: [
        { id: 'sun', emoji: '☀️', label: L('Sun', 'सूरज', 'বেলি', 'সূর্য') },
        { id: 'boat', emoji: '⛵', label: L('Sailboat', 'नाव', 'নাও', 'নৌকা') },
        { id: 'palm', emoji: '🌴', label: L('Palm Tree', 'नारियल पेड़', 'নাৰিকল গছ', 'নারকেল গাছ') },
        { id: 'crab', emoji: '🦀', label: L('Crab', 'केकड़ा', 'কেঁকোৰা', 'কাঁকড়া') },
        { id: 'penguin', emoji: '🐧', label: L('Penguin', 'पेंगुइन', 'পেংগুইন', 'পেঙ্গুইন') },
      ],
    },
    {
      id: 'sc-m3',
      title: L('Misty Hill Train Village', 'पहाड़ी ट्रेन गाँव', 'পাহাৰীয়া ৰেল গাঁও', 'পাহাড়ি খেলনা ট্রেন গ্রাম'),
      skyGrad: 'from-cyan-100 to-emerald-50',
      groundColor: '#A7F3D0',
      spots: [
        { id: 's1', stickerId: 'cloud', xPct: 24, yPct: 22, clue: L('Soft cloud above the green hills', 'पहाड़ों के ऊपर हल्का बादल', 'পাহাৰৰ ওপৰত কোমল ডাৱৰ', 'পাহাড়ের ওপর নরম মেঘ') },
        { id: 's2', stickerId: 'mountain', xPct: 76, yPct: 30, clue: L('Snowy mountain peak in the distance', 'दूर चमकता बर्फीला पहाड़', 'দূৰৈত বৰফেৰে ঢকা পাহাৰ', 'দূরে তুষারঢাকা পাহাড়') },
        { id: 's3', stickerId: 'train', xPct: 48, yPct: 72, clue: L('Choo-choo toy train chugging along', 'पटरी पर चलती छोटी ट्रेन', 'পথাৰেৰে যোৱা সৰু ৰেলগাড়ী', 'লাইন ধরে চলা ছোট খেলনা ট্রেন') },
        { id: 's4', stickerId: 'flower', xPct: 20, yPct: 76, clue: L('Bright blossom beside the track', 'पटरी के पास खिला फूल', 'ৰেলপথৰ কাষত ফুলা ফুল', 'লাইনের পাশে ফোটা ফুল') },
      ],
      tray: [
        { id: 'cloud', emoji: '⛅', label: L('Cloud', 'बादल', 'ডাৱৰ', 'মেঘ') },
        { id: 'mountain', emoji: '🏔️', label: L('Mountain', 'पहाड़', 'পাহাৰ', 'পাহাড়') },
        { id: 'train', emoji: '🚂', label: L('Train', 'ट्रेन', 'ৰেলগাড়ী', 'ট্রেন') },
        { id: 'flower', emoji: '🌺', label: L('Flower', 'फूल', 'ফুল', 'ফুল') },
        { id: 'submarine', emoji: '🚤', label: L('Boat', 'नाव', 'নাও', 'নৌকা') },
      ],
    },
  ],
  hard: [
    {
      id: 'sc-h1',
      title: L('Kaziranga Morning Safari', 'काज़ीरंगा जंगल सफारी', 'কাজিৰঙা ৰাতিপুৱাৰ দৃশ্য', 'কাজিরাঙা ভোরের সাফারি'),
      skyGrad: 'from-amber-100 to-sky-100',
      groundColor: '#86EFAC',
      waterBand: true,
      spots: [
        { id: 's1', stickerId: 'sun', xPct: 18, yPct: 22, clue: L('Golden sunrise over the hills', 'उगता सुनहरा सूरज', 'পাহাৰৰ ওপৰত উগ্ৰ সূৰ্যোদয়', 'পাহাড়ের ওপর সোনালি সূর্যোদয়') },
        { id: 's2', stickerId: 'bird', xPct: 76, yPct: 24, clue: L('Forest bird soaring in the sky', 'आसमान में उड़ती चिड़िया', 'আকাশত উৰি থকা চৰাই', 'আকাশে ওড়া পাখি') },
        { id: 's3', stickerId: 'rhino', xPct: 48, yPct: 74, clue: L('One-horned rhino in tall grass', 'लंबी घास में एक सींग वाला गैंडा', 'ওখ ঘাঁহনিত এশিঙীয়া গঁড়', 'লম্বা ঘাসে একশৃঙ্গ গণ্ডার') },
        { id: 's4', stickerId: 'elephant', xPct: 80, yPct: 68, clue: L('Gentle elephant near the trees', 'पेड़ों के पास हाथी', 'গছৰ কাষত হাতী', 'গাছের পাশে হাতি') },
        { id: 's5', stickerId: 'fish', xPct: 22, yPct: 60, clue: L('River fish splashing in water', 'नदी के पानी में मछली', 'নদীৰ পানীত জঁপিওৱা মাছ', 'নদীর জলে লাফানো মাছ') },
      ],
      tray: [
        { id: 'sun', emoji: '🌅', label: L('Sunrise', 'सूर्योदय', 'সূৰ্যোদয়', 'সূর্যোদয়') },
        { id: 'bird', emoji: '🦅', label: L('Bird', 'पक्षी', 'চৰাই', 'পাখি') },
        { id: 'rhino', emoji: '🦏', label: L('Rhino', 'गैंडा', 'গঁড়', 'গণ্ডার') },
        { id: 'elephant', emoji: '🐘', label: L('Elephant', 'हाथी', 'হাতী', 'হাতি') },
        { id: 'fish', emoji: '🐟', label: L('Fish', 'मछली', 'মাছ', 'মাছ') },
        { id: 'rocket', emoji: '🚀', label: L('Rocket', 'रॉकेट', 'ৰকেট', 'রকেট') },
        { id: 'cake', emoji: '🎂', label: L('Cake', 'केक', 'কেক', 'কেক') },
      ],
    },
    {
      id: 'sc-h2',
      title: L('Space Station Adventure', 'अंतरिक्ष यान अभियान', 'মহাকাশ অভিযান', 'মহাকাশ অভিযান'),
      skyGrad: 'from-slate-900 to-indigo-900',
      groundColor: '#475569',
      spots: [
        { id: 's1', stickerId: 'earth', xPct: 20, yPct: 24, clue: L('Blue planet Earth shining far away', 'नीली पृथ्वी दूर चमक रही है', 'দূৰৈত জিলিকা নীলা পৃথিৱী', 'দূরে ঝলমল করা নীল পৃথিবী') },
        { id: 's2', stickerId: 'saturn', xPct: 78, yPct: 24, clue: L('Ringed planet Saturn floating in space', 'छल्लों वाला शनि ग्रह', 'বলয় থকা শনি গ্ৰহ', 'বলয় ঘেরা শনি গ্রহ') },
        { id: 's3', stickerId: 'rocket', xPct: 50, yPct: 44, clue: L('Rocket zooming between planets', 'ग्रहों के बीच उड़ता रॉकेट', 'গ্ৰহবোৰৰ মাজেৰে যোৱা ৰকেট', 'গ্রহদের মাঝে ছুটে চলা রকেট') },
        { id: 's4', stickerId: 'astronaut', xPct: 30, yPct: 76, clue: L('Astronaut exploring the Moon surface', 'चाँद की सतह पर अंतरिक्ष यात्री', 'চন্দ্ৰৰ বুকুত মহাকাশচাৰী', 'চাঁদের বুকে মহাকাশচারী') },
        { id: 's5', stickerId: 'star', xPct: 76, yPct: 72, clue: L('Glowing shooting star nearby', 'चमकता टूटता तारा', 'জিলিকা উল্কা তৰা', 'উজ্জ্বল তারা') },
      ],
      tray: [
        { id: 'earth', emoji: '🌍', label: L('Earth', 'पृथ्वी', 'পৃথিৱী', 'পৃথিবী') },
        { id: 'saturn', emoji: '🪐', label: L('Saturn', 'शनि', 'শনি', 'শনি') },
        { id: 'rocket', emoji: '🚀', label: L('Rocket', 'रॉकेट', 'ৰকেট', 'রকেট') },
        { id: 'astronaut', emoji: '👩‍🚀', label: L('Astronaut', 'अंतरिक्ष यात्री', 'মহাকাশচাৰী', 'মহাকাশচারী') },
        { id: 'star', emoji: '🌟', label: L('Star', 'तारा', 'তৰা', 'তারা') },
        { id: 'tractor', emoji: '🚜', label: L('Tractor', 'ट्रैक्टर', 'ট্ৰেক্টৰ', 'ট্র্যাক্টর') },
        { id: 'umbrella', emoji: '☂️', label: L('Umbrella', 'छाता', 'ছাতি', 'ছাতা') },
      ],
    },
    {
      id: 'sc-h3',
      title: L('Sundarbans River Voyage', 'सुंदरबन नदी की सैर', 'সুন্দৰবন নদী যাত্ৰা', 'সুন্দরবন নদী ভ্রমণ'),
      skyGrad: 'from-sky-100 to-teal-50',
      groundColor: '#86EFAC',
      waterBand: true,
      spots: [
        { id: 's1', stickerId: 'sun', xPct: 80, yPct: 22, clue: L('Bright morning sun over mangroves', 'जंगल के ऊपर चमकीला सूरज', 'অৰণ্যৰ ওপৰত উজ্জ্বল বেলি', 'বাদাবনের ওপর উজ্জ্বল সূর্য') },
        { id: 's2', stickerId: 'boat', xPct: 28, yPct: 58, clue: L('Wooden boat sailing down the river', 'नदी में चलती लकड़ी की नाव', 'নদীত ভাঁহি যোৱা কাঠৰ নাও', 'নদীতে ভাসা কাঠের নৌকা') },
        { id: 's3', stickerId: 'tiger', xPct: 76, yPct: 74, clue: L('Royal Bengal Tiger near the green forest', 'हरे जंगल के पास रॉयल बंगाल टाइगर', 'সেউজীয়া অৰণ্যৰ কাষত বাঘ', 'সবুজ বনের পাশে রয়্যাল বেঙ্গল টাইগার') },
        { id: 's4', stickerId: 'tree', xPct: 52, yPct: 68, clue: L('Tall green mangrove tree on the bank', 'किनारे पर लंबा हरा पेड़', 'নদীৰ পাৰত ওখ সেউজীয়া গছ', 'নদীর পাড়ে লম্বা সুন্দরী গাছ') },
        { id: 's5', stickerId: 'crocodile', xPct: 52, yPct: 54, clue: L('River crocodile resting near water', 'पानी के पास नदी का मगरमच्छ', 'পানীৰ কাষত ঘঁৰিয়াল', 'জলের কাছে নদীর কুমির') },
      ],
      tray: [
        { id: 'sun', emoji: '☀️', label: L('Sun', 'सूरज', 'বেলি', 'সূর্য') },
        { id: 'boat', emoji: '⛵', label: L('Boat', 'नाव', 'নাও', 'নৌকা') },
        { id: 'tiger', emoji: '🐅', label: L('Tiger', 'बाघ', 'বাঘ', 'বাঘ') },
        { id: 'tree', emoji: '🌳', label: L('Tree', 'पेड़', 'গছ', 'গাছ') },
        { id: 'crocodile', emoji: '🐊', label: L('Crocodile', 'मगरमच्छ', 'ঘঁৰিয়াল', 'কুমির') },
        { id: 'snowman', emoji: '⛄', label: L('Snowman', 'स्नोमैन', 'বৰফৰ মানুহ', 'তুষারমানব') },
        { id: 'guitar', emoji: '🎸', label: L('Guitar', 'गिटार', 'গীটাৰ', 'গিটার') },
      ],
    },
  ],
};

// =========================================================================
// GAMES 3, 4, 5 (90–92): BENGALI KAR-CHINHO, HINDI MATRA, ASSAMESE SWARACIHNA
// =========================================================================
export type MatraMagicGameId =
  | 'b2-bengali-kar-jadu'
  | 'b2-hindi-matra-mantra'
  | 'b2-assamese-swaracihna-khel';

export interface MatraMagicRound {
  id: string;
  emoji: string;
  baseConsonant: string;
  missingMark: string;
  markName: string;
  afterPart: string;
  fullWord: string;
  options: string[];
  meaning: LocalizedText;
}

export const MATRA_MAGIC_BANKS: Record<
  MatraMagicGameId,
  { speechLang: Language; rounds: Record<GameDifficulty, MatraMagicRound[]> }
> = {
  'b2-bengali-kar-jadu': {
    speechLang: 'bn',
    rounds: {
      easy: [
        { id: 'bk-e1', emoji: '🐟', baseConsonant: 'ম', missingMark: 'া', markName: 'আ-কার', afterPart: 'ছ', fullWord: 'মাছ', options: ['া', 'ি', 'ু', 'ে'], meaning: L('Fish', 'मछली', 'মাছ', 'মাছ') },
        { id: 'bk-e2', emoji: '🐦', baseConsonant: 'প', missingMark: 'া', markName: 'আ-কার', afterPart: 'খি', fullWord: 'পাখি', options: ['া', 'ি', 'ু', 'ো'], meaning: L('Bird', 'चिड़िया', 'চৰাই', 'পাখি') },
        { id: 'bk-e3', emoji: '🌸', baseConsonant: 'ফ', missingMark: 'ু', markName: 'হ্রস্ব উ-কার', afterPart: 'ল', fullWord: 'ফুল', options: ['া', 'ি', 'ু', 'ে'], meaning: L('Flower', 'फूल', 'ফুল', 'ফুল') },
        { id: 'bk-e4', emoji: '☀️', baseConsonant: 'দ', missingMark: 'ি', markName: 'হ্রস্ব ই-কার', afterPart: 'ন', fullWord: 'দিন', options: ['া', 'ি', 'ু', 'ো'], meaning: L('Day', 'दिन', 'দিন', 'দিন') },
        { id: 'bk-e5', emoji: '🍼', baseConsonant: 'দ', missingMark: 'ু', markName: 'হ্রস্ব উ-কার', afterPart: 'ধ', fullWord: 'দুধ', options: ['া', 'ি', 'ু', 'ে'], meaning: L('Milk', 'दूध', 'গাখীৰ', 'দুধ') },
      ],
      medium: [
        { id: 'bk-m1', emoji: '☁️', baseConsonant: 'ম', missingMark: 'ে', markName: 'এ-কার', afterPart: 'ঘ', fullWord: 'মেঘ', options: ['ী', 'ূ', 'ে', 'ো'], meaning: L('Cloud', 'बादल', 'ডাৱৰ', 'মেঘ') },
        { id: 'bk-m2', emoji: '🌹', baseConsonant: 'গ', missingMark: 'ো', markName: 'ও-কার', afterPart: 'লাপ', fullWord: 'গোলাপ', options: ['ী', 'ূ', 'ে', 'ো'], meaning: L('Rose', 'गुलाब', 'গোলাপ', 'গোলাপ') },
        { id: 'bk-m3', emoji: '🌊', baseConsonant: 'নদ', missingMark: 'ী', markName: 'দীর্ঘ ঈ-কার', afterPart: '', fullWord: 'নদী', options: ['ী', 'ূ', 'ে', 'ো'], meaning: L('River', 'नदी', 'নদী', 'নদী') },
        { id: 'bk-m4', emoji: '🌞', baseConsonant: 'র', missingMark: 'ো', markName: 'ও-কার', afterPart: 'দ', fullWord: 'রোদ', options: ['ী', 'ূ', 'ে', 'ো'], meaning: L('Sunshine', 'धूप', 'ৰ’দ', 'রোদ') },
        { id: 'bk-m5', emoji: '🚂', baseConsonant: 'র', missingMark: 'ে', markName: 'এ-কার', afterPart: 'ল', fullWord: 'রেল', options: ['ী', 'ূ', 'ে', 'ো'], meaning: L('Train', 'रेल', 'ৰেল', 'রেল') },
      ],
      hard: [
        { id: 'bk-h1', emoji: '⛵', baseConsonant: 'ন', missingMark: 'ৌ', markName: 'ঔ-কার', afterPart: 'কা', fullWord: 'নৌকা', options: ['ৈ', 'ৌ', 'ৃ', 'ূ'], meaning: L('Boat', 'नाव', 'নাও', 'নৌকা') },
        { id: 'bk-h2', emoji: '🌧️', baseConsonant: 'ব', missingMark: 'ৃ', markName: 'ঋ-কার', afterPart: 'ষ্টি', fullWord: 'বৃষ্টি', options: ['ৈ', 'ৌ', 'ৃ', 'ু'], meaning: L('Rain', 'बारिश', 'বৰষুণ', 'বৃষ্টি') },
        { id: 'bk-h3', emoji: '🐦', baseConsonant: 'ম', missingMark: 'য়', markName: 'য়-বর্ণ', afterPart: 'না', fullWord: 'ময়না', options: ['য়', 'ৈ', 'ৌ', 'ৃ'], meaning: L('Myna Bird', 'मैना', 'মইনা', 'ময়না') },
        { id: 'bk-h4', emoji: '🏡', baseConsonant: 'গ', missingMark: 'ৃ', markName: 'ঋ-কার', afterPart: 'হ', fullWord: 'গৃহ', options: ['ৈ', 'ৌ', 'ৃ', 'ে'], meaning: L('Home', 'गृह', 'গৃহ', 'গৃহ') },
        { id: 'bk-h5', emoji: '🎈', baseConsonant: 'ব', missingMark: 'ে', markName: 'এ-কার', afterPart: 'লুন', fullWord: 'বেলুন', options: ['ৈ', 'ৌ', 'ে', 'ো'], meaning: L('Balloon', 'गुब्बारा', 'বেলুন', 'বেলুন') },
      ],
    },
  },
  'b2-hindi-matra-mantra': {
    speechLang: 'hi',
    rounds: {
      easy: [
        { id: 'hm-e1', emoji: '⭐', baseConsonant: 'त', missingMark: 'ा', markName: 'आ की मात्रा', afterPart: 'रा', fullWord: 'तारा', options: ['ा', 'ि', 'ु', 'े'], meaning: L('Star', 'तारा', 'তৰা', 'তারা') },
        { id: 'hm-e2', emoji: '📖', baseConsonant: 'क', missingMark: 'ि', markName: 'छोटी इ की मात्रा', afterPart: 'ताब', fullWord: 'किताब', options: ['ा', 'ि', 'ु', 'ो'], meaning: L('Book', 'किताब', 'কিতাপ', 'বই') },
        { id: 'hm-e3', emoji: '🌹', baseConsonant: 'ग', missingMark: 'ु', markName: 'छोटा उ की मात्रा', afterPart: 'लाब', fullWord: 'गुलाब', options: ['ा', 'ि', 'ु', 'े'], meaning: L('Rose', 'गुलाब', 'গোলাপ', 'গোলাপ') },
        { id: 'hm-e4', emoji: '🚗', baseConsonant: 'क', missingMark: 'ा', markName: 'आ की मात्रा', afterPart: 'र', fullWord: 'कार', options: ['ा', 'ि', 'ु', 'ो'], meaning: L('Car', 'कार', 'গাড়ী', 'গাড়ি') },
        { id: 'hm-e5', emoji: '☀️', baseConsonant: 'द', missingMark: 'ि', markName: 'छोटी इ की मात्रा', afterPart: 'न', fullWord: 'दिन', options: ['ा', 'ि', 'ु', 'े'], meaning: L('Day', 'दिन', 'দিন', 'দিন') },
      ],
      medium: [
        { id: 'hm-m1', emoji: '🍌', baseConsonant: 'क', missingMark: 'े', markName: 'ए की मात्रा', afterPart: 'ला', fullWord: 'केला', options: ['ी', 'ू', 'े', 'ो'], meaning: L('Banana', 'केला', 'কল', 'কলা') },
        { id: 'hm-m2', emoji: '🦚', baseConsonant: 'म', missingMark: 'ो', markName: 'ओ की मात्रा', afterPart: 'र', fullWord: 'मोर', options: ['ी', 'ू', 'े', 'ो'], meaning: L('Peacock', 'मोर', 'ময়ূৰ', 'ময়ূর') },
        { id: 'hm-m3', emoji: '🌸', baseConsonant: 'फ', missingMark: 'ू', markName: 'बड़ा ऊ की मात्रा', afterPart: 'ल', fullWord: 'फूल', options: ['ी', 'ू', 'े', 'ो'], meaning: L('Flower', 'फूल', 'ফুল', 'ফুল') },
        { id: 'hm-m4', emoji: '🐘', baseConsonant: 'हाथ', missingMark: 'ी', markName: 'बड़ी ई की मात्रा', afterPart: '', fullWord: 'हाथी', options: ['ी', 'ू', 'े', 'ो'], meaning: L('Elephant', 'हाथी', 'হাতী', 'হাতি') },
        { id: 'hm-m5', emoji: '🍎', baseConsonant: 'स', missingMark: 'े', markName: 'ए की मात्रा', afterPart: 'ब', fullWord: 'सेब', options: ['ी', 'ू', 'े', 'ो'], meaning: L('Apple', 'सेब', 'আপেল', 'আপেল') },
      ],
      hard: [
        { id: 'hm-h1', emoji: '⛵', baseConsonant: 'न', missingMark: 'ौ', markName: 'औ की मात्रा', afterPart: 'का', fullWord: 'नौका', options: ['ै', 'ौ', 'ृ', 'ो'], meaning: L('Boat', 'नाव', 'নাও', 'নৌকা') },
        { id: 'hm-h2', emoji: '🎒', baseConsonant: 'थ', missingMark: 'ै', markName: 'ऐ की मात्रा', afterPart: 'ला', fullWord: 'थैला', options: ['ै', 'ौ', 'ृ', 'े'], meaning: L('Bag', 'थैला', 'মোনা', 'ব্যাগ') },
        { id: 'hm-h3', emoji: '🌳', baseConsonant: 'व', missingMark: 'ृ', markName: 'ऋ की मात्रा', afterPart: 'क्ष', fullWord: 'वृक्ष', options: ['ै', 'ौ', 'ृ', 'ू'], meaning: L('Tree', 'पेड़', 'গছ', 'গাছ') },
        { id: 'hm-h4', emoji: '🦜', baseConsonant: 'म', missingMark: 'ै', markName: 'ऐ की मात्रा', afterPart: 'ना', fullWord: 'मैना', options: ['ै', 'ौ', 'ृ', 'ो'], meaning: L('Myna', 'मैना', 'মইনা', 'ময়না') },
        { id: 'hm-h5', emoji: '🪴', baseConsonant: 'प', missingMark: 'ौ', markName: 'औ की मात्रा', afterPart: 'धा', fullWord: 'पौधा', options: ['ै', 'ौ', 'ृ', 'े'], meaning: L('Plant', 'पौधा', 'পুলি', 'চারাগাছ') },
      ],
    },
  },
  'b2-assamese-swaracihna-khel': {
    speechLang: 'as',
    rounds: {
      easy: [
        { id: 'as-k1', emoji: '🐟', baseConsonant: 'ম', missingMark: 'া', markName: 'আ-কাৰ', afterPart: 'ছ', fullWord: 'মাছ', options: ['া', 'ি', 'ু', 'ে'], meaning: L('Fish', 'मछली', 'মাছ', 'মাছ') },
        { id: 'as-k2', emoji: '🌸', baseConsonant: 'ফ', missingMark: 'ু', markName: 'হ্ৰস্ব উ-কাৰ', afterPart: 'ল', fullWord: 'ফুল', options: ['া', 'ি', 'ু', 'ো'], meaning: L('Flower', 'फूल', 'ফুল', 'ফুল') },
        { id: 'as-k3', emoji: '☀️', baseConsonant: 'দ', missingMark: 'ি', markName: 'হ্ৰস্ব ই-কাৰ', afterPart: 'ন', fullWord: 'দিন', options: ['া', 'ি', 'ু', 'ে'], meaning: L('Day', 'दिन', 'দিন', 'দিন') },
        { id: 'as-k4', emoji: '🐘', baseConsonant: 'হ', missingMark: 'া', markName: 'আ-কাৰ', afterPart: 'তী', fullWord: 'হাতী', options: ['া', 'ি', 'ু', 'ো'], meaning: L('Elephant', 'हाथी', 'হাতী', 'হাতি') },
        { id: 'as-k5', emoji: '📖', baseConsonant: 'ক', missingMark: 'ি', markName: 'হ্ৰস্ব ই-কাৰ', afterPart: 'তাপ', fullWord: 'কিতাপ', options: ['া', 'ি', 'ু', 'ে'], meaning: L('Book', 'किताब', 'কিতাপ', 'বই') },
      ],
      medium: [
        { id: 'as-m1', emoji: '☀️', baseConsonant: 'ব', missingMark: 'ে', markName: 'এ-কাৰ', afterPart: 'লি', fullWord: 'বেলি', options: ['ী', 'ূ', 'ে', 'ো'], meaning: L('Sun', 'सूरज', 'বেলি', 'সূর্য') },
        { id: 'as-m2', emoji: '🌙', baseConsonant: 'জ', missingMark: 'ো', markName: 'ও-কাৰ', afterPart: 'ন', fullWord: 'জোন', options: ['ী', 'ূ', 'ে', 'ো'], meaning: L('Moon', 'चाँद', 'জোন', 'চাঁদ') },
        { id: 'as-m3', emoji: '🌊', baseConsonant: 'নদ', missingMark: 'ী', markName: 'দীৰ্ঘ ঈ-কাৰ', afterPart: '', fullWord: 'নদী', options: ['ী', 'ূ', 'ে', 'ো'], meaning: L('River', 'नदी', 'নদী', 'নদী') },
        { id: 'as-m4', emoji: '🚂', baseConsonant: 'ৰ', missingMark: 'ে', markName: 'এ-কাৰ', afterPart: 'ল', fullWord: 'ৰেল', options: ['ী', 'ূ', 'ে', 'ো'], meaning: L('Train', 'रेल', 'ৰেল', 'রেল') },
        { id: 'as-m5', emoji: '🌹', baseConsonant: 'গ', missingMark: 'ো', markName: 'ও-কাৰ', afterPart: 'লাপ', fullWord: 'গোলাপ', options: ['ী', 'ূ', 'ে', 'ো'], meaning: L('Rose', 'गुलाब', 'গোলাপ', 'গোলাপ') },
      ],
      hard: [
        { id: 'as-h1', emoji: '⛵', baseConsonant: 'ন', missingMark: 'ৌ', markName: 'ঔ-কাৰ', afterPart: 'কা', fullWord: 'নৌকা', options: ['ৈ', 'ৌ', 'ৃ', 'ো'], meaning: L('Boat', 'नाव', 'নাও', 'নৌকা') },
        { id: 'as-h2', emoji: '🦚', baseConsonant: 'ময়', missingMark: 'ূ', markName: 'দীৰ্ঘ ঊ-কাৰ', afterPart: 'ৰ', fullWord: 'ময়ূৰ', options: ['ৈ', 'ৌ', 'ৃ', 'ূ'], meaning: L('Peacock', 'मोर', 'ময়ূৰ', 'ময়ূর') },
        { id: 'as-h3', emoji: '🏡', baseConsonant: 'গ', missingMark: 'ৃ', markName: 'ঋ-কাৰ', afterPart: 'হ', fullWord: 'গৃহ', options: ['ৈ', 'ৌ', 'ৃ', 'ে'], meaning: L('Home', 'गृह', 'গৃহ', 'গৃহ') },
        { id: 'as-h4', emoji: '🐦', baseConsonant: 'ম', missingMark: 'ৈ', markName: 'ঐ-কাৰ', afterPart: 'না', fullWord: 'মৈনা', options: ['ৈ', 'ৌ', 'ৃ', 'ো'], meaning: L('Myna Bird', 'मैना', 'মৈনা', 'ময়না') },
        { id: 'as-h5', emoji: '🌈', baseConsonant: 'ৰামধ', missingMark: 'ে', markName: 'এ-কাৰ', afterPart: 'নু', fullWord: 'ৰামধেনু', options: ['ৈ', 'ৌ', 'ে', 'ৃ'], meaning: L('Rainbow', 'इंद्रधनुष', 'ৰামধেনু', 'রামধনু') },
      ],
    },
  },
};

export function fuseMatraWord(round: MatraMagicRound, pickedMark: string): string {
  return `${round.baseConsonant}${pickedMark}${round.afterPart}`;
}

// =========================================================================
// GAME 6 (93): RAINBOW PAINT POT MIXER (Shapes, Colours & Drawing)
// =========================================================================
export type BasePaintId = 'red' | 'yellow' | 'blue' | 'white' | 'green';

export interface BasePaintBottle {
  id: BasePaintId;
  hex: string;
  label: LocalizedText;
}

export const BASE_PAINT_BOTTLES: Record<BasePaintId, BasePaintBottle> = {
  red: { id: 'red', hex: '#EF4444', label: L('Red', 'लाल', 'ৰঙা', 'লাল') },
  yellow: { id: 'yellow', hex: '#FACC15', label: L('Yellow', 'पीला', 'হালধীয়া', 'হলুদ') },
  blue: { id: 'blue', hex: '#3B82F6', label: L('Blue', 'नीला', 'নীলা', 'নীল') },
  white: { id: 'white', hex: '#F8FAFC', label: L('White', 'सफ़ेद', 'বগা', 'সাদা') },
  green: { id: 'green', hex: '#22C55E', label: L('Green', 'हरा', 'সেউজীয়া', 'সবুজ') },
};

export interface ColourMixChallenge {
  id: string;
  customerEmoji: string;
  targetName: LocalizedText;
  targetHex: string;
  requiredPair: [BasePaintId, BasePaintId];
  availableBottles: BasePaintId[];
  hint: LocalizedText;
}

export const COLOUR_MIX_CHALLENGES: Record<GameDifficulty, ColourMixChallenge[]> = {
  easy: [
    {
      id: 'cm-e1',
      customerEmoji: '🦊',
      targetName: L('Bright Orange', 'नारंगी रंग', 'সুমথিৰা ৰং', 'কমলা রং'),
      targetHex: '#FB923C',
      requiredPair: ['red', 'yellow'],
      availableBottles: ['red', 'yellow', 'blue'],
      hint: L('Mix warm Red and sunny Yellow!', 'लाल और पीला मिलाएँ!', 'ৰঙা আৰু হালধীয়া মিহলাওক!', 'লাল আর হলুদ মেশাও!'),
    },
    {
      id: 'cm-e2',
      customerEmoji: '🐸',
      targetName: L('Leaf Green', 'हरा रंग', 'সেউজীয়া ৰং', 'সবুজ রং'),
      targetHex: '#22C55E',
      requiredPair: ['yellow', 'blue'],
      availableBottles: ['red', 'yellow', 'blue'],
      hint: L('Mix sunny Yellow and ocean Blue!', 'पीला और नीला मिलाएँ!', 'হালধীয়া আৰু নীলা মিহলাওক!', 'হলুদ আর নীল মেশাও!'),
    },
    {
      id: 'cm-e3',
      customerEmoji: '🦉',
      targetName: L('Grape Purple', 'बैंगनी रंग', 'বেঙুনীয়া ৰং', 'বেগুনি রং'),
      targetHex: '#A855F7',
      requiredPair: ['red', 'blue'],
      availableBottles: ['red', 'yellow', 'blue'],
      hint: L('Mix berry Red and sky Blue!', 'लाल और नीला मिलाएँ!', 'ৰঙা আৰু নীলা মিহলাওক!', 'লাল আর নীল মেশাও!'),
    },
    {
      id: 'cm-e4',
      customerEmoji: '🐰',
      targetName: L('Soft Pink', 'गुलाबी रंग', 'গুলপীয়া ৰং', 'গোলাপি রং'),
      targetHex: '#F9A8D4',
      requiredPair: ['red', 'white'],
      availableBottles: ['red', 'blue', 'white'],
      hint: L('Mix Red with snowy White!', 'लाल में सफ़ेद रंग मिलाएँ!', 'ৰঙাত বগা ৰং মিহলাওক!', 'লালের সাথে সাদা মেশাও!'),
    },
  ],
  medium: [
    {
      id: 'cm-m1',
      customerEmoji: '🐳',
      targetName: L('Pastel Sky Blue', 'आसमानी नीला', 'আকাশী নীলা', 'হালকা আকাশি'),
      targetHex: '#7DD3FC',
      requiredPair: ['blue', 'white'],
      availableBottles: ['red', 'yellow', 'blue', 'white'],
      hint: L('Lighten Blue by mixing it with White!', 'नीले को हल्का करने के लिए सफ़ेद मिलाएँ!', 'নীলাত বগা ৰং মিহলাই আকাশী বনাওক!', 'নীলের সাথে সাদা মিশিয়ে হালকা আকাশি বানাও!'),
    },
    {
      id: 'cm-m2',
      customerEmoji: '🐥',
      targetName: L('Cream Lemon', 'हल्का नींबू पीला', 'হালধীয়া ক্ৰীম', 'হালকা লেবু হলুদ'),
      targetHex: '#FEF08A',
      requiredPair: ['yellow', 'white'],
      availableBottles: ['red', 'yellow', 'blue', 'white'],
      hint: L('Mix sunny Yellow with soft White!', 'पीले में सफ़ेद मिलाएँ!', 'হালধীয়াত বগা ৰং মিহলাওক!', 'হলুদের সাথে সাদা মেশাও!'),
    },
    {
      id: 'cm-m3',
      customerEmoji: '🦚',
      targetName: L('Peacock Teal', 'मोरपंखी फ़िरोज़ी', 'ময়ূৰপংখী টিল', 'ময়ূরকণ্ঠী টিল'),
      targetHex: '#14B8A6',
      requiredPair: ['blue', 'green'],
      availableBottles: ['red', 'blue', 'green', 'white'],
      hint: L('Mix deep Blue and fresh Green!', 'नीला और हरा मिलाकर मोरपंखी रंग बनाएँ!', 'নীলা আৰু সেউজীয়া মিহলাই টিল ৰং বনাওক!', 'নীল আর সবুজ মিশিয়ে টিল রং বানাও!'),
    },
    {
      id: 'cm-m4',
      customerEmoji: '🌿',
      targetName: L('Pastel Mint', 'मिंट हरा', 'হালকা সেউজীয়া', 'হালকা মিন্ট সবুজ'),
      targetHex: '#86EFAC',
      requiredPair: ['green', 'white'],
      availableBottles: ['yellow', 'blue', 'green', 'white'],
      hint: L('Soften Green with snowy White!', 'हरे में सफ़ेद रंग मिलाएँ!', 'সেউজীয়াত বগা ৰং মিহলাওক!', 'সবুজের সাথে সাদা মেশাও!'),
    },
  ],
  hard: [
    {
      id: 'cm-h1',
      customerEmoji: '🍋',
      targetName: L('Lime Zest', 'लाइम हरा', 'নেমু সেউজীয়া', 'লাইম সবুজ'),
      targetHex: '#A3E635',
      requiredPair: ['yellow', 'green'],
      availableBottles: ['red', 'yellow', 'blue', 'green', 'white'],
      hint: L('Brighten Green with sunny Yellow!', 'हरे में पीला मिलाएँ!', 'সেউজীয়াত হালধীয়া মিহলাওক!', 'সবুজে হলুদ মিশিয়ে লাইম বানাও!'),
    },
    {
      id: 'cm-h2',
      customerEmoji: '🐻',
      targetName: L('Warm Earth Brown', 'भूरा रंग', 'মটীয়া ৰং', 'মাটির বাদামি'),
      targetHex: '#92400E',
      requiredPair: ['red', 'green'],
      availableBottles: ['red', 'yellow', 'blue', 'green', 'white'],
      hint: L('Red and Green are opposites — together they make Brown!', 'लाल और हरा मिलकर भूरा रंग बनाते हैं!', 'ৰঙা আৰু সেউজীয়া মিহলালে মটীয়া ৰং হয়!', 'লাল আর সবুজ মেশালে বাদামি রং তৈরি হয়!'),
    },
    {
      id: 'cm-h3',
      customerEmoji: '🦩',
      targetName: L('Flamingo Pink', 'फ्लेमिंगो गुलाबी', 'গুলপীয়া', 'ফ্লেমিঙ্গো গোলাপি'),
      targetHex: '#F9A8D4',
      requiredPair: ['red', 'white'],
      availableBottles: ['red', 'yellow', 'blue', 'green', 'white'],
      hint: L('Mix Red and White for soft Flamingo Pink!', 'लाल और सफ़ेद मिलाकर गुलाबी बनाएँ!', 'ৰঙা আৰু বগা মিহলাই গুলপীয়া বনাওক!', 'লাল আর সাদা মিশিয়ে গোলাপি বানাও!'),
    },
    {
      id: 'cm-h4',
      customerEmoji: '🐬',
      targetName: L('Ocean Teal', 'समुद्री फ़िरोज़ी', 'সাগৰীয় টিল', 'সমুদ্র টিল'),
      targetHex: '#14B8A6',
      requiredPair: ['blue', 'green'],
      availableBottles: ['red', 'yellow', 'blue', 'green', 'white'],
      hint: L('Blend ocean Blue with seaweed Green!', 'नीला और हरा मिलाकर समुद्री रंग बनाएँ!', 'নীলা আৰু সেউজীয়া মিহলাওক!', 'নীল আর সবুজ মেশাও!'),
    },
  ],
};

export function evaluatePaintMix(
  picked: BasePaintId[],
  requiredPair: [BasePaintId, BasePaintId]
): boolean {
  if (picked.length !== 2) return false;
  const sortedPicked = [...picked].sort().join('+');
  const sortedReq = [...requiredPair].sort().join('+');
  return sortedPicked === sortedReq;
}

// =========================================================================
// GAME 7 (94): GEOMETRY CLUE DETECTIVE (Shapes, Colours & Patterns)
// =========================================================================
export type GeoShapeId =
  | 'circle'
  | 'triangle'
  | 'square'
  | 'rectangle'
  | 'oval'
  | 'diamond'
  | 'pentagon'
  | 'hexagon'
  | 'star'
  | 'crescent'
  | 'semicircle'
  | 'trapezoid';

export interface GeoClueRound {
  id: string;
  answer: GeoShapeId;
  sidesLabel: LocalizedText;
  clue: LocalizedText;
  options: GeoShapeId[];
}

export const GEO_SHAPE_NAMES: Record<GeoShapeId, LocalizedText> = {
  circle: L('Circle', 'वृत्त (गोला)', 'বৃত্ত', 'বৃত্ত'),
  triangle: L('Triangle', 'त्रिभुज', 'ত্ৰিভুজ', 'ত্রিভুজ'),
  square: L('Square', 'वर्ग', 'বৰ্গ', 'বর্গক্ষেত্র'),
  rectangle: L('Rectangle', 'आयत', 'আয়ত', 'আয়তক্ষেত্র'),
  oval: L('Oval', 'अंडाकार', 'ডিম্বাকাৰ', 'ডিম্বাকৃতি'),
  diamond: L('Diamond', 'हीरा (रोम्बस)', 'হীৰা আকৃতি', 'রম্বস / হীরা'),
  pentagon: L('Pentagon', 'पंचभुज', 'পঞ্চভুজ', 'পঞ্চভুজ'),
  hexagon: L('Hexagon', 'षट्भुज', 'ষড়ভুজ', 'ষড়ভুজ'),
  star: L('Star', 'तारा', 'তৰা', 'তারা'),
  crescent: L('Crescent', 'अर्धचंद्र', 'অৰ্ধচন্দ্ৰ', 'অর্ধচন্দ্র'),
  semicircle: L('Semi-Circle', 'अर्धवृत्त', 'অৰ্ধবৃত্ত', 'অর্ধবৃত্ত'),
  trapezoid: L('Trapezoid', 'समलंब', 'ট্ৰেপিজিয়াম', 'ট্রাপিজিয়াম'),
};

export const GEO_CLUE_ROUNDS: Record<GameDifficulty, GeoClueRound[]> = {
  easy: [
    {
      id: 'g-e1',
      answer: 'triangle',
      sidesLabel: L('3 sides · 3 corners', '3 भुजाएँ · 3 कोने', '৩টা বাহু · ৩টা কোণ', '৩টি বাহু · ৩টি কোণ'),
      clue: L('I have 3 straight sides and look like a pizza slice or mountain!', 'मेरी 3 सीधी भुजाएँ हैं और मैं पहाड़ की चोटी जैसा दिखता हूँ!', 'মোৰ ৩টা সৰল বাহু আছে আৰু মই পাহাৰৰ দৰে!', 'আমার ৩টি সোজা বাহু আছে, দেখতে পাহাড় বা পিৎজার টুকরোর মতো!'),
      options: ['circle', 'triangle', 'square', 'star'],
    },
    {
      id: 'g-e2',
      answer: 'circle',
      sidesLabel: L('0 corners · 1 smooth curve', '0 कोने · गोल किनारा', '০ কোণ · ঘূৰণীয়া', '০ কোণ · একদম গোল'),
      clue: L('I am completely round with no corners, just like a bicycle wheel!', 'मैं बिल्कुल गोल हूँ और मेरे कोई कोने नहीं हैं, जैसे पहिया!', 'মোৰ কোনো কোণ নাই, মই চকাৰ দৰে একদম ঘূৰণীয়া!', 'আমার কোনো কোণ নেই, আমি চাকার মতো একদম গোল!'),
      options: ['square', 'triangle', 'circle', 'rectangle'],
    },
    {
      id: 'g-e3',
      answer: 'square',
      sidesLabel: L('4 equal sides · 4 corners', '4 बराबर भुजाएँ · 4 कोने', '৪টা সমান বাহু · ৪টা কোণ', '৪টি সমান বাহু · ৪টি কোণ'),
      clue: L('All 4 of my straight sides are the exact same length, like a chessboard tile!', 'मेरी चारों भुजाएँ बिल्कुल बराबर हैं, जैसे शतरंज का खाना!', 'মোৰ চাৰিওটা বাহু একেবাৰে সমান!', 'আমার চারটি বাহুই একদম সমান লম্বা!'),
      options: ['rectangle', 'square', 'circle', 'triangle'],
    },
    {
      id: 'g-e4',
      answer: 'rectangle',
      sidesLabel: L('2 long sides · 2 short sides', '2 लंबी · 2 छोटी भुजाएँ', '২টা দীঘল · ২টা চুটি বাহু', '২টি লম্বা · ২টি ছোট বাহু'),
      clue: L('I have 4 corners with 2 long sides and 2 short sides, like a storybook or door!', 'मेरी 2 लंबी और 2 छोटी भुजाएँ हैं, जैसे दरवाज़ा या किताब!', 'মোৰ ২টা দীঘল আৰু ২টা চুটি বাহু আছে, যেনে কিতাপ বা দুৱাৰ!', 'আমার ২টি লম্বা আর ২টি ছোট বাহু আছে, ঠিক বই বা দরজার মতো!'),
      options: ['triangle', 'oval', 'rectangle', 'star'],
    },
    {
      id: 'g-e5',
      answer: 'star',
      sidesLabel: L('5 bright pointy tips', '5 नुकीले कोने', '৫টা জোঙা মূৰ', '৫টি সূচালো কোণ'),
      clue: L('I have 5 pointy tips and twinkle high up in the night sky!', 'मेरे 5 नुकीले कोने हैं और मैं रात के आसमान में चमकता हूँ!', 'মোৰ ৫টা জোঙা কোণ আছে আৰু ৰাতি আকাশত জিলিকোঁ!', 'আমার ৫টি সূচালো মাথা আছে আর আমি রাতের আকাশে জ্বলজ্বল করি!'),
      options: ['star', 'circle', 'square', 'triangle'],
    },
  ],
  medium: [
    {
      id: 'g-m1',
      answer: 'pentagon',
      sidesLabel: L('5 straight sides · 5 corners', '5 भुजाएँ · 5 कोने', '৫টা বাহু · ৫টা কোণ', '৫টি বাহু · ৫টি কোণ'),
      clue: L('Count my sides carefully — I have 5 straight sides like a cute little house!', 'मेरी 5 सीधी भुजाएँ और 5 कोने हैं, जैसे छोटा घर!', 'মোৰ ৫টা সৰল বাহু আৰু ৫টা কোণ আছে!', 'ভালো করে গোনো — আমার ৫টি সোজা বাহু আর ৫টি কোণ আছে!'),
      options: ['pentagon', 'hexagon', 'diamond', 'square'],
    },
    {
      id: 'g-m2',
      answer: 'hexagon',
      sidesLabel: L('6 straight sides · 6 corners', '6 भुजाएँ · 6 कोने', '৬টা বাহু · ৬টা কোণ', '৬টি বাহু · ৬টি কোণ'),
      clue: L('Busy honeybees build their honeycomb cells in my 6-sided shape!', 'मधुमक्खियाँ अपने छत्ते मेरे 6 भुजाओं वाले आकार में बनाती हैं!', 'মৌমাখিয়ে মোৰ ৬ বাহুযুক্ত আকৃতিত মৌচাক সাজে!', 'মৌমাছিরা আমার ৬-বাহু আকৃতিতে মৌচাক বানায়!'),
      options: ['pentagon', 'hexagon', 'triangle', 'oval'],
    },
    {
      id: 'g-m3',
      answer: 'oval',
      sidesLabel: L('0 corners · stretched curve', '0 कोने · अंडे जैसा गोल', '০ কোণ · কণীৰ দৰে', '০ কোণ · ডিমের মতো গোল'),
      clue: L('I have no corners, and I am stretched longer than a circle — just like an egg!', 'मेरे कोई कोने नहीं हैं और मैं अंडे जैसा लंबा गोल हूँ!', 'মোৰ কোণ নাই আৰু মই কণীৰ দৰে অলপ দীঘলীয়া!', 'আমার কোণ নেই, আর আমি বৃত্তের চেয়ে একটু লম্বাটে—ডিমের মতো!'),
      options: ['circle', 'oval', 'semicircle', 'crescent'],
    },
    {
      id: 'g-m4',
      answer: 'diamond',
      sidesLabel: L('4 equal slanted sides', '4 तिरछी बराबर भुजाएँ', '৪টা হেলনীয়া সমান বাহু', '৪টি বাঁকানো সমান বাহু'),
      clue: L('I have 4 equal sides tilted like a kite flying high in the wind!', 'मेरी 4 बराबर भुजाएँ पतंग की तरह तिरछी हैं!', 'মোৰ ৪টা সমান বাহু চিলাৰ দৰে হেলনীয়া!', 'আমার ৪টি সমান বাহু ঘুড়ির মতো বাঁকানো!'),
      options: ['diamond', 'rectangle', 'pentagon', 'triangle'],
    },
    {
      id: 'g-m5',
      answer: 'crescent',
      sidesLabel: L('2 curved arcs · 2 tips', '2 घुमावदार किनारे', '২টা ধেনুভিৰীয়া কাষ', '২টি বাঁকানো ধার'),
      clue: L('Look up at the night sky — I curve like a smiling Moon!', 'रात के आसमान में देखें — मैं मुस्कुराते आधे चाँद जैसा हूँ!', 'ৰাতিৰ আকাশত মই হাঁহি থকা জোনবাইৰ দৰে!', 'রাতের আকাশে দেখো — আমি হাসিমুখ বাঁকা চাঁদের মতো!'),
      options: ['oval', 'semicircle', 'crescent', 'circle'],
    },
  ],
  hard: [
    {
      id: 'g-h1',
      answer: 'semicircle',
      sidesLabel: L('1 straight side · 1 curved arc', '1 सीधी भुजा · 1 गोल चाप', '১টা সৰল · ১টা বক্ৰ কাষ', '১টি সোজা · ১টি বাঁকা ধার'),
      clue: L('Cut a circle exactly in half — I have 1 flat straight edge and 1 curved rainbow arch!', 'गोले को ठीक आधा काटें — मेरी 1 सीधी और 1 घुमावदार भुजा है!', 'বৃত্ত এটাক ঠিক আধা কৰিলে মোক পাবা — ১টা সৰল আৰু ১টা বক্ৰ কাষ!', 'একটি বৃত্তকে ঠিক অর্ধেক কাটলে আমাকে পাবে — ১টি সোজা আর ১টি বাঁকা ধার!'),
      options: ['crescent', 'semicircle', 'oval', 'trapezoid'],
    },
    {
      id: 'g-h2',
      answer: 'trapezoid',
      sidesLabel: L('4 sides · top shorter than base', '4 भुजाएँ · ऊपर छोटा नीचे चौड़ा', '৪টা বাহু · ওপৰ সৰু তল বহল', '৪টি বাহু · ওপর ছোট নিচ বড়'),
      clue: L('I have 4 straight sides with 1 pair of parallel edges — like a lampshade or boat hull!', 'मेरी 4 भुजाएँ हैं और ऊपर की भुजा नीचे से छोटी है, जैसे नाव का निचला हिस्सा!', 'মোৰ ৪টা বাহু আছে, ওপৰৰ বাহুটো তলৰটোতকৈ সৰু, যেনে নাওৰ তলি!', 'আমার ৪টি সোজা বাহু আছে, ওপরের ধার নিচের চেয়ে ছোট—নৌকার খোলের মতো!'),
      options: ['trapezoid', 'diamond', 'rectangle', 'pentagon'],
    },
    {
      id: 'g-h3',
      answer: 'hexagon',
      sidesLabel: L('6 equal sides · 6 corners', '6 बराबर भुजाएँ · 6 कोने', '৬টা সমান বাহু · ৬টা কোণ', '৬টি সমান বাহু · ৬টি কোণ'),
      clue: L('Add the sides of two triangles together (3 + 3 = 6) to find my polygon!', 'दो त्रिभुजों की भुजाएँ जोड़ें (3 + 3 = 6) और मुझे पहचानें!', 'দুটা ত্ৰিভুজৰ বাহু যোগ কৰিলে (৩ + ৩ = ৬) মোক পাবা!', 'দুটো ত্রিভুজের বাহু যোগ করলে (৩ + ৩ = ৬) আমাকে চিনতে পারবে!'),
      options: ['pentagon', 'hexagon', 'square', 'trapezoid'],
    },
    {
      id: 'g-h4',
      answer: 'pentagon',
      sidesLabel: L('5 sides · 1 more than square', '5 भुजाएँ · वर्ग से 1 अधिक', '৫টা বাহু · বৰ্গতকৈ ১ বেছি', '৫টি বাহু · বর্গের চেয়ে ১টি বেশি'),
      clue: L('I have 1 more corner than a square, and 1 fewer side than a hexagon!', 'मेरे कोने वर्ग से 1 ज़्यादा और षट्भुज से 1 कम हैं!', 'মোৰ বাহু বৰ্গতকৈ ১টা বেছি আৰু ষড়ভুজতকৈ ১টা কম!', 'আমার বাহু বর্গের চেয়ে ১টি বেশি আর ষড়ভুজের চেয়ে ১টি কম!'),
      options: ['diamond', 'hexagon', 'pentagon', 'trapezoid'],
    },
    {
      id: 'g-h5',
      answer: 'diamond',
      sidesLabel: L('4 equal sides · 2 symmetry lines', '4 बराबर भुजाएँ · 2 समरूप रेखाएँ', '৪টা সমান বাহু · ২টা সমমিতি ৰেখা', '৪টি সমান বাহু · ২টি প্রতিসম রেখা'),
      clue: L('All 4 of my sides are equal, yet my corners are NOT square — two are wide and two are pointy!', 'मेरी चारों भुजाएँ बराबर हैं पर दो कोने नुकीले और दो चौड़े हैं!', 'মোৰ চাৰিওটা বাহু সমান, কিন্তু দুটা কোণ জোঙা আৰু দুটা বহল!', 'আমার চারটি বাহুই সমান, কিন্তু দুটি কোণ সূচালো আর দুটি চওড়া!'),
      options: ['square', 'rectangle', 'diamond', 'trapezoid'],
    },
  ],
};

// =========================================================================
// GAME 8 (95): LITTLE ROBOT STEP CODER (Puzzles & Logic)
// =========================================================================
export type RobotDir = 'up' | 'down' | 'left' | 'right';

export interface RobotGridPuzzle {
  id: string;
  size: number;
  start: { row: number; col: number };
  goal: { row: number; col: number };
  obstacles: { row: number; col: number; emoji: string }[];
  maxSteps: number;
}

export const ROBOT_PUZZLES: Record<GameDifficulty, RobotGridPuzzle[]> = {
  easy: [
    { id: 'rb-e1', size: 4, start: { row: 2, col: 0 }, goal: { row: 2, col: 3 }, obstacles: [{ row: 1, col: 2, emoji: '🪨' }], maxSteps: 6 },
    { id: 'rb-e2', size: 4, start: { row: 3, col: 0 }, goal: { row: 1, col: 2 }, obstacles: [{ row: 2, col: 0, emoji: '🌊' }], maxSteps: 6 },
    { id: 'rb-e3', size: 4, start: { row: 0, col: 0 }, goal: { row: 2, col: 2 }, obstacles: [{ row: 1, col: 1, emoji: '🪨' }], maxSteps: 6 },
    { id: 'rb-e4', size: 4, start: { row: 3, col: 3 }, goal: { row: 1, col: 1 }, obstacles: [{ row: 2, col: 2, emoji: '🌊' }], maxSteps: 6 },
  ],
  medium: [
    {
      id: 'rb-m1',
      size: 5,
      start: { row: 4, col: 0 },
      goal: { row: 1, col: 3 },
      obstacles: [{ row: 3, col: 1, emoji: '🌊' }, { row: 2, col: 2, emoji: '🪨' }, { row: 1, col: 1, emoji: '🌊' }],
      maxSteps: 9,
    },
    {
      id: 'rb-m2',
      size: 5,
      start: { row: 0, col: 0 },
      goal: { row: 3, col: 3 },
      obstacles: [{ row: 0, col: 2, emoji: '🪨' }, { row: 1, col: 2, emoji: '🌊' }, { row: 2, col: 1, emoji: '🪨' }],
      maxSteps: 9,
    },
    {
      id: 'rb-m3',
      size: 5,
      start: { row: 4, col: 4 },
      goal: { row: 1, col: 1 },
      obstacles: [{ row: 3, col: 3, emoji: '🌊' }, { row: 2, col: 2, emoji: '🪨' }, { row: 2, col: 4, emoji: '🪨' }],
      maxSteps: 9,
    },
    {
      id: 'rb-m4',
      size: 5,
      start: { row: 2, col: 0 },
      goal: { row: 2, col: 4 },
      obstacles: [{ row: 2, col: 2, emoji: '🌊' }, { row: 1, col: 2, emoji: '🪨' }, { row: 3, col: 3, emoji: '🌊' }],
      maxSteps: 9,
    },
  ],
  hard: [
    {
      id: 'rb-h1',
      size: 5,
      start: { row: 4, col: 0 },
      goal: { row: 0, col: 4 },
      obstacles: [
        { row: 3, col: 0, emoji: '🪨' },
        { row: 3, col: 1, emoji: '🌊' },
        { row: 1, col: 2, emoji: '🪨' },
        { row: 2, col: 3, emoji: '🌊' },
        { row: 0, col: 2, emoji: '🪨' },
      ],
      maxSteps: 11,
    },
    {
      id: 'rb-h2',
      size: 5,
      start: { row: 0, col: 0 },
      goal: { row: 4, col: 4 },
      obstacles: [
        { row: 1, col: 0, emoji: '🌊' },
        { row: 1, col: 1, emoji: '🪨' },
        { row: 2, col: 3, emoji: '🌊' },
        { row: 3, col: 2, emoji: '🪨' },
        { row: 3, col: 3, emoji: '🌊' },
      ],
      maxSteps: 11,
    },
    {
      id: 'rb-h3',
      size: 5,
      start: { row: 4, col: 2 },
      goal: { row: 0, col: 2 },
      obstacles: [
        { row: 3, col: 2, emoji: '🪨' },
        { row: 2, col: 1, emoji: '🌊' },
        { row: 2, col: 2, emoji: '🌊' },
        { row: 1, col: 3, emoji: '🪨' },
      ],
      maxSteps: 11,
    },
    {
      id: 'rb-h4',
      size: 5,
      start: { row: 0, col: 4 },
      goal: { row: 4, col: 0 },
      obstacles: [
        { row: 0, col: 2, emoji: '🌊' },
        { row: 1, col: 3, emoji: '🪨' },
        { row: 2, col: 2, emoji: '🌊' },
        { row: 3, col: 1, emoji: '🪨' },
        { row: 3, col: 0, emoji: '🌊' },
      ],
      maxSteps: 11,
    },
  ],
};

export function simulateRobotProgram(
  puzzle: RobotGridPuzzle,
  commands: RobotDir[]
): {
  path: { row: number; col: number }[];
  outcome: 'goal' | 'blocked' | 'short';
} {
  const path = [{ ...puzzle.start }];
  let cur = { ...puzzle.start };

  for (const cmd of commands) {
    const next = {
      row: cur.row + (cmd === 'up' ? -1 : cmd === 'down' ? 1 : 0),
      col: cur.col + (cmd === 'left' ? -1 : cmd === 'right' ? 1 : 0),
    };
    const outOfBounds =
      next.row < 0 || next.row >= puzzle.size || next.col < 0 || next.col >= puzzle.size;
    const hitObstacle = puzzle.obstacles.some((o) => o.row === next.row && o.col === next.col);
    if (outOfBounds || hitObstacle) {
      return { path, outcome: 'blocked' };
    }
    cur = next;
    path.push({ ...cur });
    if (cur.row === puzzle.goal.row && cur.col === puzzle.goal.col) {
      return { path, outcome: 'goal' };
    }
  }
  return { path, outcome: 'short' };
}

// =========================================================================
// GAME 9 (96): MYSTERY WEIGHT BALANCE LOGIC (Puzzles & Logic + Math)
// =========================================================================
export interface ScaleClue {
  leftItems: string[]; // emojis on left pan
  rightWeight: number;
}

export interface WeightLogicRound {
  id: string;
  clues: ScaleClue[];
  targetEmoji: string;
  targetName: LocalizedText;
  answer: number;
  options: number[];
  hint: LocalizedText;
}

export const WEIGHT_LOGIC_ROUNDS: Record<GameDifficulty, WeightLogicRound[]> = {
  easy: [
    {
      id: 'wl-e1',
      clues: [{ leftItems: ['🍎', '🍎'], rightWeight: 6 }],
      targetEmoji: '🍎',
      targetName: L('Apple', 'सेब', 'আপেল', 'আপেল'),
      answer: 3,
      options: [2, 3, 4, 6],
      hint: L('Two equal apples weigh 6, so 1 apple = half of 6!', 'दो सेब 6 के बराबर हैं, तो 1 सेब = 6 का आधा!', 'দুটা আপেল ৬ হ’লে এটা আপেল ৬ৰ আধা!', 'দুটি আপেল ৬ হলে ১টি আপেল হবে ৬-এর অর্ধেক!'),
    },
    {
      id: 'wl-e2',
      clues: [{ leftItems: ['🍌', '🍌'], rightWeight: 8 }],
      targetEmoji: '🍌',
      targetName: L('Banana', 'केला', 'কল', 'কলা'),
      answer: 4,
      options: [3, 4, 5, 6],
      hint: L('Split 8 into 2 equal parts: 4 + 4 = 8!', '8 को दो बराबर हिस्सों में बाँटें: 4 + 4 = 8!', '৮ক দুভাগত ভাগ কৰক: ৪ + ৪ = ৮!', '৮-কে সমান দুই ভাগ করো: ৪ + ৪ = ৮!'),
    },
    {
      id: 'wl-e3',
      clues: [{ leftItems: ['⭐', '⭐'], rightWeight: 10 }],
      targetEmoji: '⭐',
      targetName: L('Star', 'तारा', 'তৰা', 'তারা'),
      answer: 5,
      options: [4, 5, 6, 8],
      hint: L('5 + 5 = 10!', '5 + 5 = 10!', '৫ + ৫ = ১০!', '৫ + ৫ = ১০!'),
    },
    {
      id: 'wl-e4',
      clues: [{ leftItems: ['🍓', '🍓', '🍓'], rightWeight: 9 }],
      targetEmoji: '🍓',
      targetName: L('Strawberry', 'स्ट्रॉबेरी', 'ষ্ট্ৰবেৰী', 'স্ট্রবেরি'),
      answer: 3,
      options: [2, 3, 4, 6],
      hint: L('3 + 3 + 3 = 9!', '3 + 3 + 3 = 9!', '৩ + ৩ + ৩ = ৯!', '৩ + ৩ + ৩ = ৯!'),
    },
    {
      id: 'wl-e5',
      clues: [{ leftItems: ['🎈', '🎈'], rightWeight: 12 }],
      targetEmoji: '🎈',
      targetName: L('Balloon', 'गुब्बारा', 'বেলুন', 'বেলুন'),
      answer: 6,
      options: [4, 5, 6, 7],
      hint: L('6 + 6 = 12!', '6 + 6 = 12!', '৬ + ৬ = ১২!', '৬ + ৬ = ১২!'),
    },
  ],
  medium: [
    {
      id: 'wl-m1',
      clues: [
        { leftItems: ['🍎', '🍎'], rightWeight: 8 },
        { leftItems: ['🍎', '🍊'], rightWeight: 7 },
      ],
      targetEmoji: '🍊',
      targetName: L('Orange', 'संतरा', 'সুমথিৰা', 'কমলা'),
      answer: 3,
      options: [2, 3, 4, 5],
      hint: L('First scale: 🍎 = 4. Second scale: 4 + 🍊 = 7!', 'पहला तराज़ू: 🍎 = 4, तो 4 + 🍊 = 7!', 'প্ৰথম তৰ্জু: 🍎 = ৪, গতিকে ৪ + 🍊 = ৭!', 'প্রথম পাল্লা: 🍎 = ৪, তাহলে ৪ + 🍊 = ৭!'),
    },
    {
      id: 'wl-m2',
      clues: [
        { leftItems: ['🍋', '🍋'], rightWeight: 6 },
        { leftItems: ['🍋', '🍇'], rightWeight: 8 },
      ],
      targetEmoji: '🍇',
      targetName: L('Grapes', 'अंगूर', 'আঙুৰ', 'আঙুর'),
      answer: 5,
      options: [3, 4, 5, 6],
      hint: L('🍋 = 3. Now solve 3 + 🍇 = 8!', '🍋 = 3, अब बताएँ 3 + 🍇 = 8!', '🍋 = ৩, এতিয়া ৩ + 🍇 = ৮!', '🍋 = ৩, এবার বলো ৩ + 🍇 = ৮!'),
    },
    {
      id: 'wl-m3',
      clues: [
        { leftItems: ['🧁', '🧁'], rightWeight: 10 },
        { leftItems: ['🧁', '🍪'], rightWeight: 9 },
      ],
      targetEmoji: '🍪',
      targetName: L('Cookie', 'बिस्कुट', 'বিস্কুট', 'বিস্কুট'),
      answer: 4,
      options: [3, 4, 5, 6],
      hint: L('🧁 = 5. Then 5 + 🍪 = 9!', '🧁 = 5, फिर 5 + 🍪 = 9!', '🧁 = ৫, গতিকে ৫ + 🍪 = ৯!', '🧁 = ৫, তাহলে ৫ + 🍪 = ৯!'),
    },
    {
      id: 'wl-m4',
      clues: [
        { leftItems: ['⚽', '⚽'], rightWeight: 12 },
        { leftItems: ['⚽', '🧸'], rightWeight: 11 },
      ],
      targetEmoji: '🧸',
      targetName: L('Teddy', 'टेडी', 'টেডি', 'টেডি'),
      answer: 5,
      options: [4, 5, 6, 7],
      hint: L('⚽ = 6. Then 6 + 🧸 = 11!', '⚽ = 6, फिर 6 + 🧸 = 11!', '⚽ = ৬, তাৰ পাছত ৬ + 🧸 = ১১!', '⚽ = ৬, তাহলে ৬ + 🧸 = ১১!'),
    },
  ],
  hard: [
    {
      id: 'wl-h1',
      clues: [
        { leftItems: ['⭐', '⭐'], rightWeight: 10 },
        { leftItems: ['⭐', '🌙'], rightWeight: 9 },
        { leftItems: ['🌙', '☁️'], rightWeight: 7 },
      ],
      targetEmoji: '☁️',
      targetName: L('Cloud', 'बादल', 'ডাৱৰ', 'মেঘ'),
      answer: 3,
      options: [2, 3, 4, 5],
      hint: L('⭐ = 5 → 🌙 = 4 → 4 + ☁️ = 7!', '⭐ = 5 → 🌙 = 4 → 4 + ☁️ = 7!', '⭐ = ৫ → 🌙 = ৪ → ৪ + ☁️ = ৭!', '⭐ = ৫ → 🌙 = ৪ → ৪ + ☁️ = ৭!'),
    },
    {
      id: 'wl-h2',
      clues: [
        { leftItems: ['🍉', '🍉'], rightWeight: 14 },
        { leftItems: ['🍉', '🥭'], rightWeight: 12 },
        { leftItems: ['🥭', '🍒'], rightWeight: 8 },
      ],
      targetEmoji: '🍒',
      targetName: L('Cherry', 'चेरी', 'চেৰী', 'চেরি'),
      answer: 3,
      options: [2, 3, 4, 5],
      hint: L('🍉 = 7 → 🥭 = 5 → 5 + 🍒 = 8!', '🍉 = 7 → 🥭 = 5 → 5 + 🍒 = 8!', '🍉 = ৭ → 🥭 = ৫ → ৫ + 🍒 = ৮!', '🍉 = ৭ → 🥭 = ৫ → ৫ + 🍒 = ৮!'),
    },
    {
      id: 'wl-h3',
      clues: [
        { leftItems: ['🚂', '🚂'], rightWeight: 16 },
        { leftItems: ['🚂', '🚗'], rightWeight: 13 },
        { leftItems: ['🚗', '🚲'], rightWeight: 9 },
      ],
      targetEmoji: '🚲',
      targetName: L('Bicycle', 'साइकिल', 'চাইকেল', 'সাইকেল'),
      answer: 4,
      options: [3, 4, 5, 6],
      hint: L('🚂 = 8 → 🚗 = 5 → 5 + 🚲 = 9!', '🚂 = 8 → 🚗 = 5 → 5 + 🚲 = 9!', '🚂 = ৮ → 🚗 = ৫ → ৫ + 🚲 = ৯!', '🚂 = ৮ → 🚗 = ৫ → ৫ + 🚲 = ৯!'),
    },
    {
      id: 'wl-h4',
      clues: [
        { leftItems: ['🌻', '🌻', '🌻'], rightWeight: 12 },
        { leftItems: ['🌻', '🌷'], rightWeight: 10 },
        { leftItems: ['🌷', '🌼'], rightWeight: 11 },
      ],
      targetEmoji: '🌼',
      targetName: L('Daisy', 'डेज़ी फूल', 'ফুল', 'ডেইজি ফুল'),
      answer: 5,
      options: [4, 5, 6, 7],
      hint: L('🌻 = 4 → 🌷 = 6 → 6 + 🌼 = 11!', '🌻 = 4 → 🌷 = 6 → 6 + 🌼 = 11!', '🌻 = ৪ → 🌷 = ৬ → ৬ + 🌼 = ১১!', '🌻 = ৪ → 🌷 = ৬ → ৬ + 🌼 = ১১!'),
    },
  ],
};

// =========================================================================
// GAME 10 (97): INDIA, NORTHEAST & WORLD EXPLORER (General Knowledge)
// =========================================================================
export interface ExplorerGkRound {
  id: string;
  emoji: string;
  regionTag: LocalizedText;
  question: LocalizedText;
  options: { id: string; emoji: string; label: LocalizedText }[];
  answerId: string;
  funFact: LocalizedText;
}

export const EXPLORER_GK_ROUNDS: Record<GameDifficulty, ExplorerGkRound[]> = {
  easy: [
    {
      id: 'gk-e1',
      emoji: '🇮🇳',
      regionTag: L('India Symbols', 'भारत के प्रतीक', 'ভাৰতৰ প্ৰতীক', 'ভারতের প্রতীক'),
      question: L('Which colourful bird with a fan of blue-green feathers is the National Bird of India?', 'नीले-हरे पंखों वाला कौन-सा पक्षी भारत का राष्ट्रीय पक्षी है?', 'নীলা-সেউজীয়া পাখি থকা কোনটো চৰাই ভাৰতৰ ৰাষ্ট্ৰীয় চৰাই?', 'নীল-সবুজ পালকের কোন পাখি ভারতের জাতীয় পাখি?'),
      options: [
        { id: 'peacock', emoji: '🦚', label: L('Peacock', 'मोर', 'ময়ূৰ', 'ময়ূর') },
        { id: 'parrot', emoji: '🦜', label: L('Parrot', 'तोता', 'ভাটৌ', 'টিয়া') },
        { id: 'owl', emoji: '🦉', label: L('Owl', 'उल्लू', 'ফেঁচা', 'পেঁচা') },
        { id: 'duck', emoji: '🦆', label: L('Duck', 'बत्तख', 'হাঁহ', 'হাঁস') },
      ],
      answerId: 'peacock',
      funFact: L('Peacocks love to spread their shimmering feathers and dance when rain clouds gather!', 'बारिश के बादल देखकर मोर अपने सुंदर पंख फैलाकर नाचता है!', 'বৰষুণৰ বতৰত ময়ূৰে ধুনীয়া পাখি মেলি নাচে!', 'বৃষ্টির মেঘ দেখলে ময়ূর সুন্দর পেখম মেলে নাচে!'),
    },
    {
      id: 'gk-e2',
      emoji: '🪷',
      regionTag: L('India Symbols', 'भारत के प्रतीक', 'ভাৰতৰ প্ৰতীক', 'ভারতের প্রতীক'),
      question: L('Which pink flower blooms in ponds and is the National Flower of India?', 'तालाब में खिलने वाला कौन-सा फूल भारत का राष्ट्रीय फूल है?', 'পুখুৰীত ফুলা কোনটো ফুল ভাৰতৰ ৰাষ্ট্ৰীয় ফুল?', 'পুকুরে ফোটা কোন গোলাপি ফুল ভারতের জাতীয় ফুল?'),
      options: [
        { id: 'rose', emoji: '🌹', label: L('Rose', 'गुलाब', 'গোলাপ', 'গোলাপ') },
        { id: 'lotus', emoji: '🪷', label: L('Lotus', 'कमल', 'পদুম', 'পদ্ম') },
        { id: 'sunflower', emoji: '🌻', label: L('Sunflower', 'सूरजमुखी', 'বেলিফুল', 'সূর্যমুখী') },
        { id: 'tulip', emoji: '🌷', label: L('Tulip', 'ट्यूलिप', 'টিউলিপ', 'টিউলিপ') },
      ],
      answerId: 'lotus',
      funFact: L('Lotus leaves stay clean because water droplets roll right off them like shiny pearls!', 'कमल के पत्ते पर पानी की बूँदें मोती की तरह फिसल जाती हैं!', 'পদুমৰ পাতত পানীৰ টোপাল মুকুতাৰ দৰে পিছলি পৰে!', 'পদ্মপাতায় জলের ফোঁটা মুক্তোর মতো গড়িয়ে পড়ে!'),
    },
    {
      id: 'gk-e3',
      emoji: '🥭',
      regionTag: L('India Symbols', 'भारत के प्रतीक', 'ভাৰতৰ প্ৰতীক', 'ভারতের প্রতীক'),
      question: L('Which sweet golden summer fruit is called the King of Fruits in India?', 'गर्मियों के किस मीठे फल को भारत में फलों का राजा कहा जाता है?', 'গৰমৰ কোনটো মিঠা ফলক ভাৰতত ফলৰ ৰজা বোলা হয়?', 'গ্রীষ্মকালের কোন মিষ্টি ফলকে ভারতে ফলের রাজা বলা হয়?'),
      options: [
        { id: 'apple', emoji: '🍎', label: L('Apple', 'सेब', 'আপেল', 'আপেল') },
        { id: 'banana', emoji: '🍌', label: L('Banana', 'केला', 'কল', 'কলা') },
        { id: 'mango', emoji: '🥭', label: L('Mango', 'आम', 'আম', 'আম') },
        { id: 'grapes', emoji: '🍇', label: L('Grapes', 'अंगूर', 'আঙুৰ', 'আঙুর') },
      ],
      answerId: 'mango',
      funFact: L('India grows hundreds of delicious mango varieties like Alphonso, Himsagar, and Langra!', 'भारत में अल्फांसो, हिमसागर और दशहरी जैसे सैकड़ों मीठे आम होते हैं!', 'ভাৰতত বহুতো ধৰণৰ সুস্বাদু আম পোৱা যায়!', 'ভারতে হিমসাগর, ল্যাংড়া ও আলফানসোর মতো শত শত জাতের আম ফলে!'),
    },
    {
      id: 'gk-e4',
      emoji: '🐯',
      regionTag: L('Wildlife', 'वन्यजीव', 'বন্যপ্ৰাণী', 'বন্যপ্রাণী'),
      question: L('Which orange-and-black striped big cat is the National Animal of India?', 'नारंगी और काली धारियों वाला कौन-सा जानवर भारत का राष्ट्रीय पशु है?', 'কোনটো ডাঙৰ জন্তু ভাৰতৰ ৰাষ্ট্ৰীয় পশু?', 'কমলা-কালো ডোরাকাটা কোন প্রাণী ভারতের জাতীয় পশু?'),
      options: [
        { id: 'tiger', emoji: '🐯', label: L('Royal Bengal Tiger', 'रॉयल बंगाल बाघ', 'ঢেকীয়াপতীয়া বাঘ', 'রয়েল বেঙ্গল টাইগার') },
        { id: 'lion', emoji: '🦁', label: L('Lion', 'शेर', 'সিংহ', 'সিংহ') },
        { id: 'elephant', emoji: '🐘', label: L('Elephant', 'हाथी', 'হাতী', 'হাতি') },
        { id: 'deer', emoji: '🦌', label: L('Deer', 'हिरण', 'হৰিণ', 'হরিণ') },
      ],
      answerId: 'tiger',
      funFact: L('Every single tiger has its own unique stripe pattern, just like human fingerprints!', 'हर बाघ की धारियाँ अलग होती हैं, ठीक हमारी उंगलियों के निशान की तरह!', 'প্ৰতিটো বাঘৰ গাত থকা আঁকবোৰ বেলেগ বেলেগ হয়!', 'প্রতিটি বাঘের ডোরাকাটা দাগ আলাদা, ঠিক মানুষের আঙুলের ছাপের মতো!'),
    },
    {
      id: 'gk-e5',
      emoji: '🪔',
      regionTag: L('Indian Festivals', 'भारतीय त्योहार', 'ভাৰতীয় উৎসৱ', 'ভারতের উৎসব'),
      question: L('Which cheerful festival is known as the Festival of Lights?', 'रोशनी और दीयों का त्योहार किसे कहते हैं?', 'পোহৰৰ উৎসৱ বুলি কোনটো উৎসৱক কোৱা হয়?', 'আলোর উৎসব নামে পরিচিত কোন উৎসব?'),
      options: [
        { id: 'holi', emoji: '🎨', label: L('Holi', 'होली', 'ফাকুৱা', 'দোল / হোলি') },
        { id: 'diwali', emoji: '🪔', label: L('Diwali', 'दीपावली', 'দীপাৱলী', 'দীপাবলি') },
        { id: 'bihu', emoji: '🥁', label: L('Bihu', 'बिहू', 'বিহু', 'বিহু') },
        { id: 'pongal', emoji: '🌾', label: L('Pongal', 'पोंगल', 'পোংগল', 'পোঙ্গল') },
      ],
      answerId: 'diwali',
      funFact: L('Families light warm clay diyas, draw colourful rangolis, and share sweets on Diwali!', 'दीपावली पर घरों में मिट्टी के दीये जलाए जाते हैं और रंगोली बनाई जाती है!', 'দীপাৱলীত মাটিৰ চাকি জ্বলাই ঘৰ-চোতাল উজলাই তোলা হয়!', 'দীপাবলিতে মাটির প্রদীপ জ্বালিয়ে আর আলপনা এঁকে ঘর সাজানো হয়!'),
    },
  ],
  medium: [
    {
      id: 'gk-m1',
      emoji: '🦏',
      regionTag: L('Assam Heritage', 'असम की शान', 'অসমৰ গৌৰৱ', 'আসামের ঐতিহ্য'),
      question: L('Which famous national park in Assam is home to the Great One-Horned Rhinoceros?', 'असम का कौन-सा राष्ट्रीय उद्यान एक सींग वाले गैंडे के लिए प्रसिद्ध है?', 'অসমৰ কোনখন ৰাষ্ট্ৰীয় উদ্যান এশিঙীয়া গঁড়ৰ বাবে বিখ্যাত?', 'আসামের কোন জাতীয় উদ্যান একশৃঙ্গ গণ্ডারের জন্য বিখ্যাত?'),
      options: [
        { id: 'kaziranga', emoji: '🦏', label: L('Kaziranga', 'काज़ीरंगा', 'কাজিৰঙা', 'কাজিরাঙা') },
        { id: 'gir', emoji: '🦁', label: L('Gir Forest', 'गिर वन', 'গিৰ অৰণ্য', 'গির অরণ্য') },
        { id: 'jim', emoji: '🌲', label: L('Jim Corbett', 'जिम कॉर्बेट', 'জিম কৰবেট', 'জিম করবেট') },
        { id: 'desert', emoji: '🐪', label: L('Thar Desert', 'थार मरुस्थल', 'থৰ মৰুভূমি', 'থর মরুভূমি') },
      ],
      answerId: 'kaziranga',
      funFact: L('Kaziranga sits beside the mighty Brahmaputra river and is a UNESCO World Heritage Site!', 'काज़ीरंगा ब्रह्मपुत्र नदी के किनारे है और यूनेस्को विश्व धरोहर स्थल है!', 'কাজিৰঙা ব্ৰহ্মপুত্ৰৰ পাৰত অৱস্থিত এখন ইউনেস্কো বিশ্ব ঐতিহ্য ক্ষেত্ৰ!', 'কাজিরাঙা ব্রহ্মপুত্র নদের তীরে অবস্থিত একটি ইউনেস্কো বিশ্ব ঐতিহ্যবাহী স্থান!'),
    },
    {
      id: 'gk-m2',
      emoji: '🌿',
      regionTag: L('Bengal Heritage', 'बंगाल की शान', 'বংগৰ গৌৰৱ', 'বাংলার ঐতিহ্য'),
      question: L('Which giant mangrove forest in West Bengal is famous for the Royal Bengal Tiger?', 'पश्चिम बंगाल का कौन-सा मैंग्रोव वन रॉयल बंगाल बाघ के लिए प्रसिद्ध है?', 'পশ্চিম বংগৰ কোনখন মেংগ্ৰ’ভ অৰণ্য বাঘৰ বাবে বিখ্যাত?', 'পশ্চিমবঙ্গের কোন ম্যানগ্রোভ অরণ্য রয়েল বেঙ্গল টাইগারের জন্য বিখ্যাত?'),
      options: [
        { id: 'sundarbans', emoji: '🐯', label: L('Sundarbans', 'सुंदरबन', 'সুন্দৰবন', 'সুন্দরবন') },
        { id: 'nilgiri', emoji: '⛰️', label: L('Nilgiri Hills', 'नीलगिरी', 'নীলগিৰি', 'নীলগিরি') },
        { id: 'sahara', emoji: '🏜️', label: L('Sahara', 'सहारा', 'ছাহাৰা', 'সাহারা') },
        { id: 'arctic', emoji: '❄️', label: L('Arctic', 'आर्कटिक', 'আৰ্কটিক', 'আর্কটিক') },
      ],
      answerId: 'sundarbans',
      funFact: L('The Sundarbans gets its name from the Sundari mangrove trees growing along tidal rivers!', 'सुंदरबन का नाम वहाँ उगने वाले सुंदरी पेड़ों के कारण पड़ा है!', 'সুন্দৰী গছৰ নামৰ পৰাই সুন্দৰবন নামটো হৈছে!', 'সুন্দরী গাছের নাম থেকেই সুন্দরবন নামটি এসেছে!'),
    },
    {
      id: 'gk-m3',
      emoji: '🥁',
      regionTag: L('Assam Culture', 'असम संस्कृति', 'অসমৰ সংস্কৃতি', 'আসামের সংস্কৃতি'),
      question: L('Which joyful harvest & spring festival is celebrated across Assam with dhol, pepa, and dance?', 'ढोल, पेपा और लोकनृत्य के साथ असम में कौन-सा प्रमुख त्योहार मनाया जाता है?', 'ঢোল, পেঁপা আৰু নাচেৰে অসমত পালন কৰা বাপতি সাহোন উৎসৱটো কি?', 'ঢোল, পেঁপা ও নাচের সাথে আসামে পালিত বিখ্যাত উৎসবটির নাম কী?'),
      options: [
        { id: 'bihu', emoji: '🥁', label: L('Rongali Bihu', 'रोंगाली बिहू', 'ৰঙালী বিহু', 'রঙালি বিহু') },
        { id: 'onam', emoji: '🛶', label: L('Onam', 'ओणम', 'ওনাম', 'ওনাম') },
        { id: 'baisakhi', emoji: '🌾', label: L('Baisakhi', 'बैसाखी', 'বৈশাখী', 'বৈশাখী') },
        { id: 'christmas', emoji: '🎄', label: L('Christmas', 'क्रिसमस', 'বৰদিন', 'বড়দিন') },
      ],
      answerId: 'bihu',
      funFact: L('Rongali Bihu welcomes the Assamese New Year in April with colourful gamosas and pithas!', 'रोंगाली बिहू अप्रैल में असमिया नववर्ष और वसंत के स्वागत में मनाया जाता है!', 'ৰঙালী বিহুৱে ব’হাগ মাহত অসমীয়া নৱবৰ্ষ আৰু বসন্তক আদৰণি জনায়!', 'রঙালি বিহু এপ্রিল মাসে অসমীয়া নববর্ষ ও বসন্তকে স্বাগত জানায়!'),
    },
    {
      id: 'gk-m4',
      emoji: '🌊',
      regionTag: L('Rivers of India', 'भारत की नदियाँ', 'ভাৰতৰ নদী', 'ভারতের নদী'),
      question: L('Which mighty river flows right through Assam, nurturing lush green valleys and Majuli Island?', 'कौन-सी विशाल नदी असम से बहती है और माजुली द्वीप को बनाती है?', 'অসমৰ মাজেৰে বৈ যোৱা বিশাল নদীখনৰ নাম কি য’ত মাজুলী দ্বীপ আছে?', 'আসামের বুক চিরে বয়ে যাওয়া বিশাল নদটির নাম কী, যার বুকে মাজুলি দ্বীপ আছে?'),
      options: [
        { id: 'brahmaputra', emoji: '🌊', label: L('Brahmaputra', 'ब्रह्मपुत्र', 'ব্ৰহ্মপুত্ৰ', 'ব্রহ্মপুত্র') },
        { id: 'narmada', emoji: '💧', label: L('Narmada', 'नर्मदा', 'নৰ্মদা', 'নর্মদা') },
        { id: 'kaveri', emoji: '🏞️', label: L('Kaveri', 'कावेरी', 'কাবেৰী', 'কাবেরী') },
        { id: 'nile', emoji: '🏜️', label: L('Nile', 'नील नदी', 'নীল নদী', 'নীল নদ') },
      ],
      answerId: 'brahmaputra',
      funFact: L('Majuli in the Brahmaputra is one of the largest river islands in the whole world!', 'ब्रह्मपुत्र में स्थित माजुली दुनिया के सबसे बड़े नदी द्वीपों में से एक है!', 'ব্ৰহ্মপুত্ৰৰ বুকুত থকা মাজুলী বিশ্বৰ অন্যতম বৃহৎ নদী দ্বীপ!', 'ব্রহ্মপুত্রের বুকে অবস্থিত মাজুলি পৃথিবীর অন্যতম বৃহৎ নদী দ্বীপ!'),
    },
    {
      id: 'gk-m5',
      emoji: '🌉',
      regionTag: L('Indian Landmarks', 'प्रसिद्ध स्थान', 'বিখ্যাত স্থান', 'বিখ্যাত স্থান'),
      question: L('Which iconic steel bridge crosses the Hooghly River in Kolkata?', 'कोलकाता में हुगली नदी पर बना प्रसिद्ध लोहे का पुल कौन-सा है?', 'কলকাতাৰ হুগলী নদীৰ ওপৰত থকা বিখ্যাত দলংখন কি?', 'কলকাতায় হুগলি নদীর ওপর তৈরি বিখ্যাত লোহার সেতুটির নাম কী?'),
      options: [
        { id: 'howrah', emoji: '🌉', label: L('Howrah Bridge', 'हावड़ा ब्रिज', 'হাওৰা ব্ৰিজ', 'হাওড়া ব্রিজ') },
        { id: 'taj', emoji: '🕌', label: L('Taj Mahal', 'ताजमहल', 'তাজমহল', 'তাজমহল') },
        { id: 'qutub', emoji: '🗼', label: L('Qutub Minar', 'कुतुब मीनार', 'কুতুব মিনাৰ', 'কুতুব মিনার') },
        { id: 'gateway', emoji: '🏛️', label: L('Gateway of India', 'गेटवे ऑफ इंडिया', 'গেটৱে অৱ ইণ্ডিয়া', 'গেটওয়ে অফ ইন্ডিয়া') },
      ],
      answerId: 'howrah',
      funFact: L('Howrah Bridge is officially called Rabindra Setu and carries over 100,000 vehicles daily!', 'हावड़ा ब्रिज को रवींद्र सेतु भी कहा जाता है और यह बिना खंभों के नदी पार करता है!', 'হাওৰা ব্ৰিজক ৰবীন্দ্ৰ সেতু বুলিও জনা যায়!', 'হাওড়া ব্রিজের আরেক নাম রবীন্দ্র সেতু, এটি কলকাতার অন্যতম পরিচয়!'),
    },
  ],
  hard: [
    {
      id: 'gk-h1',
      emoji: '⛰️',
      regionTag: L('World Geography', 'विश्व भूगोल', 'বিশ্ব ভূগোল', 'বিশ্ব ভূগোল'),
      question: L('Which snow-capped peak in the Himalayas is the tallest mountain on Earth?', 'हिमालय की कौन-सी चोटी धरती का सबसे ऊँचा पर्वत है?', 'হিমালয়ৰ কোনটো শৃংগ পৃথিৱীৰ আটাইতকৈ ওখ পৰ্বত?', 'হিমালয়ের কোন শৃঙ্গটি পৃথিবীর সবচেয়ে উঁচু পর্বত?'),
      options: [
        { id: 'everest', emoji: '🏔️', label: L('Mount Everest', 'माउंट एवरेस्ट', 'মাউণ্ট এভাৰেষ্ট', 'মাউন্ট এভারেস্ট') },
        { id: 'fuji', emoji: '🗻', label: L('Mount Fuji', 'माउंट फ़ूजी', 'মাউণ্ট ফুজি', 'মাউন্ট ফুজি') },
        { id: 'nilgiri', emoji: '⛰️', label: L('Nilgiri', 'नीलगिरी', 'নীলগিৰি', 'নীলগিরি') },
        { id: 'aravalli', emoji: '🌄', label: L('Aravalli', 'अरावली', 'আৰাৱলী', 'আরাবল্লী') },
      ],
      answerId: 'everest',
      funFact: L('Mount Everest rises 8,848 metres into the sky — higher than many clouds!', 'माउंट एवरेस्ट 8,848 मीटर ऊँचा है, जहाँ बादल भी नीचे रह जाते हैं!', 'মাউণ্ট এভাৰেষ্ট ৮,৮৪৮ মিটাৰ ওখ!', 'মাউন্ট এভারেস্ট প্রায় ৮,৮৪৮ মিটার উঁচু—অনেক মেঘেরও ওপরে!'),
    },
    {
      id: 'gk-h2',
      emoji: '🌊',
      regionTag: L('Oceans', 'महासागर', 'মহাসাগৰ', 'মহাসাগর'),
      question: L('Which is the largest and deepest ocean on planet Earth?', 'पृथ्वी का सबसे बड़ा और सबसे गहरा महासागर कौन-सा है?', 'পৃথিৱীৰ আটাইতকৈ ডাঙৰ আৰু গভীৰ মহাসাগৰ কোনখন?', 'পৃথিবীর সবচেয়ে বড় ও গভীর মহাসাগর কোনটি?'),
      options: [
        { id: 'pacific', emoji: '🌊', label: L('Pacific Ocean', 'प्रशांत महासागर', 'প্ৰশান্ত মহাসাগৰ', 'প্রশান্ত মহাসাগর') },
        { id: 'indian', emoji: '🐚', label: L('Indian Ocean', 'हिंद महासागर', 'ভাৰত মহাসাগৰ', 'ভারত মহাসাগর') },
        { id: 'arctic', emoji: '🧊', label: L('Arctic Ocean', 'आर्कटिक महासागर', 'আৰ্কটিক মহাসাগৰ', 'সুমেরু মহাসাগর') },
        { id: 'atlantic', emoji: '⛵', label: L('Atlantic Ocean', 'अटलांटिक महासागर', 'আটলান্টিক মহাসাগৰ', 'আটলান্টিক মহাসাগর') },
      ],
      answerId: 'pacific',
      funFact: L('The Pacific Ocean is so wide it covers nearly one-third of Earth’s entire surface!', 'प्रशांत महासागर इतना विशाल है कि यह धरती का लगभग एक-तिहाई हिस्सा ढकता है!', 'প্ৰশান্ত মহাসাগৰে পৃথিৱীৰ প্ৰায় এভাগৰ তিনি অংশ আগুৰি আছে!', 'প্রশান্ত মহাসাগর এত বড় যে এটি পৃথিবীর প্রায় এক-তৃতীয়াংশ জুড়ে আছে!'),
    },
    {
      id: 'gk-h3',
      emoji: '🗼',
      regionTag: L('World Wonders', 'दुनिया के अजूबे', 'বিশ্বৰ আশ্চৰ্য', 'বিশ্বের আশ্চর্য'),
      question: L('In which country would you visit the ancient Great Pyramids and the Sphinx?', 'प्राचीन पिरामिड और स्फिंक्स देखने आप किस देश जाएँगे?', 'প্ৰাচীন পিৰামিড চাবলৈ আপুনি কোনখন দেশলৈ যাব লাগিব?', 'প্রাচীন পিরামিড দেখতে হলে কোন দেশে যেতে হবে?'),
      options: [
        { id: 'egypt', emoji: '🏜️', label: L('Egypt', 'मिस्र (ईजिप्ट)', 'ইজিপ্ত', 'মিশর (ইজিপ্ট)') },
        { id: 'japan', emoji: '🗾', label: L('Japan', 'जापान', 'জাপান', 'জাপান') },
        { id: 'france', emoji: '🗼', label: L('France', 'फ़्रांस', 'ফ্ৰান্স', 'ফ্রান্স') },
        { id: 'brazil', emoji: '🌴', label: L('Brazil', 'ब्राज़ील', 'ব্ৰাজিল', 'ব্রাজিল') },
      ],
      answerId: 'egypt',
      funFact: L('The Great Pyramid of Giza was built over 4,500 years ago from millions of stone blocks!', 'गीज़ा का महान पिरामिड 4,500 साल से भी पहले लाखों पत्थरों से बनाया गया था!', 'গিজাৰ মহান পিৰামিড ৪,৫০০ বছৰতকৈও আগতে শিলৰ টুকুৰাৰে সজা হৈছিল!', 'গিজার মহাপিরামিড ৪,৫০০ বছরেরও বেশি আগে বিশাল পাথর দিয়ে তৈরি হয়েছিল!'),
    },
    {
      id: 'gk-h4',
      emoji: '🪐',
      regionTag: L('Space Discovery', 'अंतरिक्ष ज्ञान', 'মহাকাশ জ্ঞান', 'মহাকাশ জ্ঞান'),
      question: L('Which planet in our Solar System is called the Red Planet because of its rusty dust?', 'सौरमंडल के किस ग्रह को उसकी लाल मिट्टी के कारण "लाल ग्रह" कहते हैं?', 'সৌৰজগতৰ কোনটো গ্ৰহক ৰঙা ধূলিৰ বাবে "ৰঙা গ্ৰহ" বোলা হয়?', 'সৌরজগতের কোন গ্রহটিকে লাল ধূলার কারণে "লাল গ্রহ" বলা হয়?'),
      options: [
        { id: 'mars', emoji: '🔴', label: L('Mars', 'मंगल ग्रह', 'মংগল গ্ৰহ', 'মঙ্গল গ্রহ') },
        { id: 'venus', emoji: '💛', label: L('Venus', 'शुक्र ग्रह', 'শুক্ৰ গ্ৰহ', 'শুক্র গ্রহ') },
        { id: 'saturn', emoji: '🪐', label: L('Saturn', 'शनि ग्रह', 'শনি গ্ৰহ', 'শনি গ্রহ') },
        { id: 'neptune', emoji: '🔵', label: L('Neptune', 'वरुण ग्रह', 'নেপচুন', 'নেপচুন') },
      ],
      answerId: 'mars',
      funFact: L('India’s Mangalyaan spacecraft reached Mars on its very first try in 2014!', 'भारत का मंगलयान 2014 में पहले ही प्रयास में मंगल की कक्षा में पहुँच गया था!', 'ভাৰতৰ মংগলযানে ২০১৪ চনত প্ৰথম চেষ্টাতেই মংগল গ্ৰহত উপনীত হৈছিল!', 'ভারতের মঙ্গলযান ২০১৪ সালে প্রথম চেষ্টাতেই মঙ্গলের কক্ষপথে পৌঁছেছিল!'),
    },
    {
      id: 'gk-h5',
      emoji: '💡',
      regionTag: L('Inventions', 'आविष्कार', 'আৱিষ্কাৰ', 'আবিষ্কার'),
      question: L('Which helpful invention lets us see tiny cells and water droplets magnified super big?', 'कौन-सा वैज्ञानिक उपकरण छोटी-छोटी कोशिकाओं को बड़ा करके दिखाता है?', 'কোনটো সঁজুলিৰে চকুৰে নেদেখা সৰু সৰু কোষবোৰ ডাঙৰকৈ চাব পাৰি?', 'কোন যন্ত্রের সাহায্যে খালি চোখে দেখা যায় না এমন ক্ষুদ্র কোষ বড় করে দেখা যায়?'),
      options: [
        { id: 'microscope', emoji: '🔬', label: L('Microscope', 'सूक्ष्मदर्शी', 'অণুবীক্ষণ যন্ত্ৰ', 'অণুবীক্ষণ যন্ত্র') },
        { id: 'telescope', emoji: '🔭', label: L('Telescope', 'दूरबीन', 'দূৰবীক্ষণ যন্ত্ৰ', 'দূরবীক্ষণ যন্ত্র') },
        { id: 'compass', emoji: '🧭', label: L('Compass', 'दिशासूचक', 'কম্পাছ', 'কম্পাস') },
        { id: 'clock', emoji: '⏰', label: L('Clock', 'घड़ी', 'ঘড়ী', 'ঘড়ি') },
      ],
      answerId: 'microscope',
      funFact: L('A microscope zooms in on tiny things up close, while a telescope looks at faraway stars!', 'सूक्ष्मदर्शी बहुत छोटी चीज़ों को पास से देखता है, और दूरबीन दूर के तारों को!', 'অণুবীক্ষণ যন্ত্ৰই সৰু বস্তু ডাঙৰকৈ দেখুৱায়, আৰু দূৰবীনে দূৰৰ তৰা দেখুৱায়!', 'অণুবীক্ষণ যন্ত্র ক্ষুদ্র জিনিস বড় করে দেখায়, আর দূরবীক্ষণ যন্ত্র দূরের তারা দেখায়!'),
    },
  ],
};
