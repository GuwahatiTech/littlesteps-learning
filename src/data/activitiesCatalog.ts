import { AgeBand, CategoryId, GameId, Language, LocalizedText } from '../types/learning';

export interface ActivityCatalogEntry {
  id: GameId;
  categories: CategoryId[];
  primaryCategory: CategoryId;
  ageBands: AgeBand[];
  emoji: string;
  pastelBg: string;
  borderClass: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  instruction: LocalizedText;
}

export const CATEGORY_ORDER: CategoryId[] = [
  'english',
  'hindi',
  'assamese',
  'mathematics',
  'brain-games',
  'general-knowledge',
  'science',
  'drawing',
  'shapes-patterns',
  'puzzles',
];

export const ACTIVITIES_CATALOG: ActivityCatalogEntry[] = [
  // --- EXISTING 9 ACTIVITIES (PRESERVED WITH SAME IDS) ---
  {
    id: 'number-recognition',
    categories: ['mathematics'],
    primaryCategory: 'mathematics',
    ageBands: ['4-5'],
    emoji: '🔢',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    title: { en: 'Number Recognition', hi: 'संख्या पहचान', as: 'সংখ্যা চিনাক্তকৰণ' },
    shortDesc: {
      en: 'Count the friendly objects and tap the matching number.',
      hi: 'चित्र गिनें और सही संख्या चुनें।',
      as: 'ছবিবোৰ গণনা কৰক আৰু সঠিক সংখ্যা বাছনি কৰক।',
    },
    instruction: {
      en: 'Count each picture carefully, then tap the matching number below.',
      hi: 'हर चित्र को ध्यान से गिनें और नीचे सही संख्या पर टैप करें।',
      as: 'প্ৰতিখন ছবি মন দি গণনা কৰক আৰু তলৰ সঠিক সংখ্যাটোত টিপক।',
    },
  },
  {
    id: 'math-quiz',
    categories: ['mathematics'],
    primaryCategory: 'mathematics',
    ageBands: ['6-7', '8'],
    emoji: '➕',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    title: { en: 'Addition & Subtraction', hi: 'जोड़ और घटाव क्विज़', as: 'যোগ আৰু বিয়োগ কুইজ' },
    shortDesc: {
      en: 'Solve picture-assisted sums with gentle or challenge levels.',
      hi: 'सहायक बिंदुओं की मदद से सरल जोड़ और घटाव हल करें।',
      as: 'সহায়ক বিন্দুৰ সহায়ত সহজ যোগ আৰু বিয়োগ কৰক।',
    },
    instruction: {
      en: 'Look at the helper dots and choose the right answer.',
      hi: 'सहायक बिंदुओं को देखें और सही उत्तर चुनें।',
      as: 'সহায়ক বিন্দুবোৰ চাওক আৰু শুদ্ধ উত্তৰটো বাছনি কৰক।',
    },
  },
  {
    id: 'alphabet-recognition',
    categories: ['english', 'hindi', 'assamese'],
    primaryCategory: 'english',
    ageBands: ['4-5', '6-7'],
    emoji: '🔤',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    title: { en: 'Alphabet Recognition', hi: 'अक्षर पहचान', as: 'বৰ্ণমালা চিনাক্তকৰণ' },
    shortDesc: {
      en: 'Spot letters in English, Hindi, or Assamese with picture clues.',
      hi: 'चित्र के संकेत से हिन्दी, अंग्रेज़ी या असमिया अक्षर पहचानें।',
      as: 'ছবিৰ সহায়ত অসমীয়া, হিন্দী বা ইংৰাজী আখৰ চিনি পাওক।',
    },
    instruction: {
      en: 'Find the matching letter for the picture and word shown.',
      hi: 'दिखाए गए चित्र और शब्द के लिए सही अक्षर चुनें।',
      as: 'দেখুওৱা ছবি আৰু শব্দটোৰ বাবে সঠিক আখৰটো বাছনি কৰক।',
    },
  },
  {
    id: 'word-matching',
    categories: ['english', 'hindi', 'assamese'],
    primaryCategory: 'english',
    ageBands: ['6-7', '8'],
    emoji: '📖',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    title: { en: 'Word Matching', hi: 'शब्द मिलान', as: 'শব্দ মিলোৱা খেল' },
    shortDesc: {
      en: 'Pair everyday illustrations with their matching words.',
      hi: 'प्यारे चित्रों को उनके सही शब्दों से मिलाएँ।',
      as: 'ধুনীয়া ছবিবোৰ সঠিক শব্দৰ সৈতে মিলাওক।',
    },
    instruction: {
      en: 'Tap a picture card first, then tap its matching word card.',
      hi: 'पहले बाईं ओर का चित्र चुनें, फिर दाईं ओर का सही शब्द चुनें।',
      as: 'প্ৰথমে বাঁওফালৰ ছবিখন বাছনি কৰক, তাৰ পিছত সোঁফালৰ সঠিক শব্দটোত টিপক।',
    },
  },
  {
    id: 'memory-cards',
    categories: ['brain-games'],
    primaryCategory: 'brain-games',
    ageBands: ['4-5', '6-7', '8'],
    emoji: '🦊',
    pastelBg: 'bg-[#FFE4E6]',
    borderClass: 'border-rose-200',
    title: { en: 'Animal Memory Flip', hi: 'मेमोरी कार्ड खेल', as: 'মেম’ৰী কাৰ্ড খেল' },
    shortDesc: {
      en: 'Flip two cards at a time to match adorable animal pairs.',
      hi: 'एक जैसे जानवरों के जोड़े खोजने के लिए कार्ड पलटें।',
      as: 'একে ধৰণৰ প্ৰাণীৰ যোৰ বিচাৰিবলৈ কাৰ্ড ওলোটাওক।',
    },
    instruction: {
      en: 'Turn over two cards to find matching animal friends.',
      hi: 'दो कार्ड पलटें और एक जैसे जानवर मित्रों की जोड़ी बनाएँ।',
      as: 'দুখন কাৰ্ড ওলোটাওক আৰু একে ধৰণৰ প্ৰাণী বন্ধুবোৰ মিলাওক।',
    },
  },
  {
    id: 'shape-identification',
    categories: ['shapes-patterns', 'mathematics'],
    primaryCategory: 'shapes-patterns',
    ageBands: ['4-5'],
    emoji: '🔺',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    title: { en: 'Shape Explorer', hi: 'आकृति पहचान', as: 'আকৃতি চিনাক্তকৰণ' },
    shortDesc: {
      en: 'Identify circles, triangles, stars, squares, and more.',
      hi: 'गोला, वर्ग, त्रिभुज, तारा और अन्य आकृतियाँ पहचानें।',
      as: 'গোল, বৰ্গ, ত্ৰিভুজ, তৰা আদি আকৃতি চিনি পাওক।',
    },
    instruction: {
      en: 'Look closely at the shape and tap its correct name.',
      hi: 'आकृति को ध्यान से देखें और उसका सही नाम चुनें।',
      as: 'আকৃতিটো ভালদৰে চাওক আৰু তাৰ সঠিক নামটো বাছনি কৰক।',
    },
  },
  {
    id: 'colour-recognition',
    categories: ['shapes-patterns', 'drawing'],
    primaryCategory: 'shapes-patterns',
    ageBands: ['4-5'],
    emoji: '🌈',
    pastelBg: 'bg-[#FEF9C3]',
    borderClass: 'border-yellow-200',
    title: { en: 'Colour Rainbow', hi: 'रंग पहचान', as: 'ৰং চিনাক্তকৰণ' },
    shortDesc: {
      en: 'Match vibrant colours with everyday fruits and nature clues.',
      hi: 'फलों और प्रकृति के संकेतों के साथ रंग पहचानें।',
      as: 'প্ৰকৃতি আৰু ফল-মূলৰ ইংগিতৰ সৈতে ৰং চিনি পাওক।',
    },
    instruction: {
      en: 'Look at the colour card and clue, then pick the matching colour name.',
      hi: 'रंग कार्ड और संकेत देखें, फिर सही रंग का नाम चुनें।',
      as: 'ৰঙৰ কাৰ্ড আৰু ইংগিত চাওক, তাৰ পিছত সঠিক ৰঙৰ নামটো বাছনি কৰক।',
    },
  },
  {
    id: 'general-knowledge',
    categories: ['general-knowledge', 'science'],
    primaryCategory: 'general-knowledge',
    ageBands: ['6-7', '8'],
    emoji: '🌍',
    pastelBg: 'bg-[#CCFBF1]',
    borderClass: 'border-teal-200',
    title: { en: 'Nature & World Quiz', hi: 'सामान्य ज्ञान और विज्ञान', as: 'সাধাৰণ জ্ঞান আৰু বিজ্ঞান' },
    shortDesc: {
      en: 'Answer fun general knowledge and kids science questions.',
      hi: 'प्रकृति, जानवरों और हमारे संसार पर सरल सवाल।',
      as: 'প্ৰাণী, গছ-গছনি আৰু আমাৰ পৃথিৱীৰ সহজ প্ৰশ্ন।',
    },
    instruction: {
      en: 'Read or listen with a grown-up, then choose the best answer.',
      hi: 'सवाल पढ़ें और सबसे सही उत्तर चुनें।',
      as: 'প্ৰশ্নটো পঢ়ক আৰু আটাইতকৈ শুদ্ধ উত্তৰটো বাছনি কৰক।',
    },
  },
  {
    id: 'drawing-studio',
    categories: ['drawing'],
    primaryCategory: 'drawing',
    ageBands: ['4-5', '6-7', '8'],
    emoji: '🎨',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    title: { en: 'Pastel Sketch Pad', hi: 'रंगीन ड्राइंग बोर्ड', as: 'ৰঙীন চিত্ৰ ব’ৰ্ড' },
    shortDesc: {
      en: 'Draw freely with bright crayons and playful shape stamps.',
      hi: 'बड़े क्रेयॉन और स्टैम्प के साथ मज़ेदार चित्र बनाएँ।',
      as: 'ৰঙীন ক্ৰেয়ন আৰু ষ্টাম্পেৰে নিজৰ পচন্দৰ ছবি আঁকক।',
    },
    instruction: {
      en: 'Pick a crayon colour or stamp and draw anything you imagine.',
      hi: 'कोई भी रंग या स्टैम्प चुनें और अपनी पसंद का चित्र बनाएँ।',
      as: 'এটা ৰং বা ষ্টাম্প বাছনি কৰক আৰু যি মন যায় তাকে আঁকক।',
    },
  },

  // --- 25 NEW ACTIVITIES (TOTAL = 34) ---
  // 1. English & Phonics (3 new)
  {
    id: 'phonics-sounds',
    categories: ['english'],
    primaryCategory: 'english',
    ageBands: ['4-5'],
    emoji: '🔊',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    title: {
      en: 'Phonics Beginning Sounds',
      hi: 'अंग्रेज़ी ध्वनि पहचान (Phonics)',
      as: 'ইংৰাজী ধ্বনি চিনাক্তকৰণ (Phonics)',
    },
    shortDesc: {
      en: 'Listen or read the sound cue and match the starting letter.',
      hi: 'चित्र और शुरुआत की आवाज़ देखकर सही अक्षर चुनें।',
      as: 'ছবি আৰু প্ৰথম ধ্বনি চাই সঠিক আখৰটো বাছনি কৰক।',
    },
    instruction: {
      en: 'Look at the picture and say its starting sound aloud, then tap the matching letter.',
      hi: 'चित्र का नाम बोलें और शुरुआत की ध्वनि वाला अक्षर चुनें।',
      as: 'ছবিখনৰ নাম ডাঙৰকৈ কওক আৰু প্ৰথম আখৰটো বাছনি কৰক।',
    },
  },
  {
    id: 'rhyming-words',
    categories: ['english'],
    primaryCategory: 'english',
    ageBands: ['6-7'],
    emoji: '🐰',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    title: {
      en: 'Rhyming Words Hop',
      hi: 'तुकांत शब्द खेल (Rhyming)',
      as: 'ছন্দযুক্ত শব্দ খেল (Rhyming)',
    },
    shortDesc: {
      en: 'Help the bunny hop to the word that rhymes with each picture.',
      hi: 'एक जैसी आवाज़ वाले अंग्रेज़ी शब्दों की जोड़ी चुनें।',
      as: 'একে ধ্বনিৰে শেষ হোৱা ইংৰাজী শব্দটো বাছনি কৰক।',
    },
    instruction: {
      en: 'Say the picture word aloud and choose the word that ends with the same sound.',
      hi: 'चित्र वाला शब्द बोलें और उससे तुक मिलाने वाला शब्द चुनें।',
      as: 'ছবিখনৰ শব্দটো পঢ়ক আৰু তাৰ সৈতে মিল থকা শব্দটো বাছনি কৰক।',
    },
  },
  {
    id: 'sentence-builder',
    categories: ['english'],
    primaryCategory: 'english',
    ageBands: ['8'],
    emoji: '🚂',
    pastelBg: 'bg-[#DBEAFE]',
    borderClass: 'border-blue-200',
    title: {
      en: 'Sentence Builder Train',
      hi: 'वाक्य बनाओ ट्रेन',
      as: 'বাক্য সজোৱা ৰে’লগাড়ী',
    },
    shortDesc: {
      en: 'Tap word tiles in order to build cheerful short English sentences.',
      hi: 'शब्दों को सही क्रम में जोड़कर छोटे अंग्रेज़ी वाक्य बनाएँ।',
      as: 'শব্দবোৰ সঠিক ক্ৰমত সজাই সৰু ইংৰাজী বাক্য বনাওক।',
    },
    instruction: {
      en: 'Tap the word tiles in the right order to complete the sentence for the picture.',
      hi: 'सही क्रम में शब्द कार्ड पर टैप करें और पूरा वाक्य बनाएँ।',
      as: 'শুদ্ধ ক্ৰমত শব্দৰ টুকুৰাবোৰত টিপি বাক্যটো সম্পূৰ্ণ কৰক।',
    },
  },

  // 2. Hindi Learning (3 new)
  {
    id: 'hindi-swar-vyanjan',
    categories: ['hindi'],
    primaryCategory: 'hindi',
    ageBands: ['4-5'],
    emoji: '🪷',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    title: {
      en: 'Hindi Swar & Vyanjan Explorer',
      hi: 'हिन्दी स्वर और व्यंजन',
      as: 'হিন্দী স্বৰ আৰু ব্যঞ্জনবৰ্ণ',
    },
    shortDesc: {
      en: 'Identify Hindi vowels (अ–ऊ) and starter consonants with picture clues.',
      hi: 'चित्रों के साथ हिन्दी के स्वर (अ–ऊ) और व्यंजन (क–घ) पहचानें।',
      as: 'ছবিৰ সহায়ত হিন্দী স্বৰবৰ্ণ আৰু ব্যঞ্জনবৰ্ণ চিনি পাওক।',
    },
    instruction: {
      en: 'Look at the Hindi letter or picture clue and choose the right answer.',
      hi: 'दिखाए गए हिन्दी अक्षर या चित्र को देखें और सही विकल्प चुनें।',
      as: 'দেখুওৱা হিন্দী আখৰ বা ছবিখন চাই শুদ্ধ উত্তৰ বাছনি কৰক।',
    },
  },
  {
    id: 'hindi-matra-match',
    categories: ['hindi'],
    primaryCategory: 'hindi',
    ageBands: ['6-7'],
    emoji: '🥭',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    title: {
      en: 'Hindi Matra Match',
      hi: 'मात्रा मिलान खेल',
      as: 'হিন্দী মাত্ৰা মিলোৱা খেল',
    },
    shortDesc: {
      en: 'Pair Hindi matra signs (ा, ि, ी, ु, े) with familiar picture words.',
      hi: 'आ, इ, ई, उ और ए की मात्रा वाले सही हिन्दी शब्द पहचानें।',
      as: 'হিন্দী মাত্ৰাযুক্ত শুদ্ধ শব্দটো ছবিৰ সৈতে মিলাওক।',
    },
    instruction: {
      en: 'Look at the matra sign and picture, then choose the correctly spelled Hindi word.',
      hi: 'मात्रा और चित्र देखकर सही लिखा हुआ हिन्दी शब्द चुनें।',
      as: 'মাত্ৰা আৰু ছবি চাই শুদ্ধকৈ লিখা হিন্দী শব্দটো বাছনি কৰক।',
    },
  },
  {
    id: 'hindi-opposites',
    categories: ['hindi'],
    primaryCategory: 'hindi',
    ageBands: ['8'],
    emoji: '🌗',
    pastelBg: 'bg-[#FFE4E6]',
    borderClass: 'border-rose-200',
    title: {
      en: 'Hindi Opposites (Vilom)',
      hi: 'हिन्दी विलोम शब्द',
      as: 'হিন্দী বিপৰীত শব্দ',
    },
    shortDesc: {
      en: 'Match everyday Hindi opposite pairs like दिन–रात and बड़ा–छोटा.',
      hi: 'दिन–रात, बड़ा–छोटा जैसे रोज़मर्रा के विलोम शब्द चुनें।',
      as: 'দৈনন্দিন হিন্দী বিপৰীত শব্দৰ যোৰা মিলাওক।',
    },
    instruction: {
      en: 'Read the Hindi word and pick its opposite meaning.',
      hi: 'दिए गए शब्द का उल्टा अर्थ (विलोम शब्द) चुनें।',
      as: 'দিয়া হিন্দী শব্দটোৰ বিপৰীত অৰ্থ থকা শব্দটো বাছনি কৰক।',
    },
  },

  // 3. Assamese Learning (3 new)
  {
    id: 'assamese-swaraborna',
    categories: ['assamese'],
    primaryCategory: 'assamese',
    ageBands: ['4-5'],
    emoji: '🌺',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    title: {
      en: 'Assamese Swaraborna Explorer',
      hi: 'असमिया स्वरवर्ण पहचान',
      as: 'অসমীয়া স্বৰবৰ্ণ চিনাক্তকৰণ',
    },
    shortDesc: {
      en: 'Discover Assamese vowels (অ–ও) with cheerful picture words.',
      hi: 'चित्रों के साथ असमिया स्वरवर्ण (অ–ও) सीखें।',
      as: 'মৰমলগা ছবিৰ সৈতে অসমীয়া স্বৰবৰ্ণ (অ–ও) শিকক।',
    },
    instruction: {
      en: 'Match the picture word to its starting Assamese vowel.',
      hi: 'चित्र शब्द के लिए सही असमिया स्वर चुनें।',
      as: 'ছবি আৰু শব্দটোৰ বাবে সঠিক অসমীয়া স্বৰবৰ্ণটো বাছনি কৰক।',
    },
  },
  {
    id: 'assamese-numbers',
    categories: ['assamese', 'mathematics'],
    primaryCategory: 'assamese',
    ageBands: ['6-7'],
    emoji: '১',
    pastelBg: 'bg-[#CCFBF1]',
    borderClass: 'border-teal-200',
    title: {
      en: 'Assamese Numbers (১–২০)',
      hi: 'असमिया संख्याएँ (১–২০)',
      as: 'অসমীয়া সংখ্যা গণনা (১–২০)',
    },
    shortDesc: {
      en: 'Match Assamese numerals (১, ২, ৩...) with their Assamese number words.',
      hi: 'असमिया अंकों (১, ২, ৩...) को उनके शब्दों से मिलाएँ।',
      as: 'অসমীয়া অংকবোৰ (১–২০) সিহঁতৰ সংখ্যা-শব্দৰ সৈতে মিলাওক।',
    },
    instruction: {
      en: 'Look at the Assamese numeral and objects, then choose the matching number word.',
      hi: 'असमिया अंक देखें और सही संख्या शब्द चुनें।',
      as: 'অসমীয়া সংখ্যাটো চাওক আৰু সঠিক সংখ্যা-শব্দটো বাছনি কৰক।',
    },
  },
  {
    id: 'assamese-word-builder',
    categories: ['assamese'],
    primaryCategory: 'assamese',
    ageBands: ['8'],
    emoji: '🏡',
    pastelBg: 'bg-[#ECFCCB]',
    borderClass: 'border-lime-200',
    title: {
      en: 'Assamese Word Builder',
      hi: 'असमिया शब्द निर्माण',
      as: 'অসমীয়া শব্দ গঠন',
    },
    shortDesc: {
      en: 'Combine Assamese letter tiles to build everyday words like ঘৰ and কল.',
      hi: 'दो असमिया अक्षर जोड़कर रोज़मर्रा के शब्द बनाएँ।',
      as: 'অসমীয়া আখৰ লগ লগাই ঘৰ, কল, গছ আদি শব্দ বনাওক।',
    },
    instruction: {
      en: 'Tap the Assamese letters in order to build the word shown by the picture.',
      hi: 'चित्र के अनुसार असमिया अक्षरों को सही क्रम में चुनें।',
      as: 'ছবিখন চাই শুদ্ধ ক্ৰমত অসমীয়া আখৰবোৰত টিপি শব্দটো বনাওক।',
    },
  },

  // 4. Mathematics (4 new)
  {
    id: 'missing-number',
    categories: ['mathematics'],
    primaryCategory: 'mathematics',
    ageBands: ['4-5'],
    emoji: '🐘',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    title: {
      en: 'Missing Number Stones',
      hi: 'छूटी हुई संख्या खोजें',
      as: 'হেৰোৱা সংখ্যা বিচাৰক',
    },
    shortDesc: {
      en: 'Find the missing stepping-stone number to help the baby elephant cross.',
      hi: 'संख्या क्रम में छूटी हुई संख्या चुनकर हाथी की मदद करें।',
      as: 'সংখ্যাৰ শাৰীত হেৰোৱা সংখ্যাটো বিচাৰি হাতীটোক সহায় কৰক।',
    },
    instruction: {
      en: 'Count along the stones and tap the number that fills the blank space.',
      hi: 'पत्थरों की संख्याएँ पढ़ें और खाली जगह में आने वाली संख्या चुनें।',
      as: 'সংখ্যাবোৰ পঢ়ি খালী ঠাইত বহিবলগীয়া সংখ্যাটো বাছনি কৰক।',
    },
  },
  {
    id: 'compare-numbers',
    categories: ['mathematics'],
    primaryCategory: 'mathematics',
    ageBands: ['6-7'],
    emoji: '🐊',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    title: {
      en: 'Greater or Smaller Gator',
      hi: 'बड़ा, छोटा या बराबर',
      as: 'ডাঙৰ, সৰু নে সমান',
    },
    shortDesc: {
      en: 'Compare two numbers with <, >, or = using our friendly hungry gator.',
      hi: 'दो संख्याओं की तुलना करें और सही चिह्न (<, >, =) चुनें।',
      as: 'দুটা সংখ্যা তুলনা কৰি সঠিক চিন (<, >, =) বাছনি কৰক।',
    },
    instruction: {
      en: 'The gator always opens its mouth toward the bigger number! Pick <, >, or =.',
      hi: 'मगरमच्छ हमेशा बड़ी संख्या की तरफ़ मुँह खोलता है! सही चिह्न चुनें।',
      as: 'ঘঁৰিয়ালটোৱে সদায় ডাঙৰ সংখ্যাটোৰ ফালে মুখ মেলে! সঠিক চিনটো বাছনি কৰক।',
    },
  },
  {
    id: 'clock-time',
    categories: ['mathematics'],
    primaryCategory: 'mathematics',
    ageBands: ['6-7', '8'],
    emoji: '🕒',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    title: {
      en: 'Tell the Time Clock',
      hi: 'घड़ी देखना सीखें',
      as: 'ঘড়ীৰ সময় পঢ়ক',
    },
    shortDesc: {
      en: 'Read o’clock and half-past times on a friendly illustrated clock.',
      hi: 'घड़ी की सुइयाँ देखकर सही समय पहचानें।',
      as: 'ঘড়ীৰ কাঁটা চাই শুদ্ধ সময়টো চিনাক্ত কৰক।',
    },
    instruction: {
      en: 'Look at the short hour hand and long minute hand, then pick the matching time.',
      hi: 'छोटी घंटे वाली और बड़ी मिनट वाली सुई देखें और सही समय चुनें।',
      as: 'সৰু ঘণ্টাৰ কাঁটা আৰু ডাঙৰ মিনিটৰ কাঁটা চাই সঠিক সময় বাছনি কৰক।',
    },
  },
  {
    id: 'multiplication-intro',
    categories: ['mathematics'],
    primaryCategory: 'mathematics',
    ageBands: ['8'],
    emoji: '✖️',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    title: {
      en: 'Equal Groups Multiplication',
      hi: 'बराबर समूह और गुणा',
      as: 'সমান গোটৰ পূৰণ অংক',
    },
    shortDesc: {
      en: 'Count equal visual groups to build confidence in 2s, 3s, 5s, and 10s.',
      hi: 'बराबर चित्र समूह गिनकर आसान गुणा (2, 3, 5 के पहाड़े) सीखें।',
      as: 'সমান গোট গণনা কৰি ২, ৩, ৫ আৰু ১০ৰ সহজ পূৰণ শিকক।',
    },
    instruction: {
      en: 'Count the groups and items in each group, then pick the total product.',
      hi: 'हर समूह के चित्र गिनें और कुल गुणनफल चुनें।',
      as: 'প্ৰতিটো গোটৰ বস্তু গণনা কৰি মুঠ পূৰণফল বাছনি কৰক।',
    },
  },

  // 5. Memory & Brain Games (2 new)
  {
    id: 'sequence-recall',
    categories: ['brain-games'],
    primaryCategory: 'brain-games',
    ageBands: ['4-5', '6-7'],
    emoji: '🦉',
    pastelBg: 'bg-[#F3E8FF]',
    borderClass: 'border-purple-200',
    title: {
      en: 'Animal Sequence Recall',
      hi: 'जानवर क्रम याद रखें',
      as: 'প্ৰাণীৰ ক্ৰম মনত ৰাখক',
    },
    shortDesc: {
      en: 'Watch friendly animal tiles glow in order and repeat the pattern.',
      hi: 'जानवरों के चमकने का क्रम देखें और उसी क्रम में टैप करें।',
      as: 'প্ৰাণীৰ কাৰ্ডবোৰ জিলিকাৰ ক্ৰম চাওক আৰু একে ক্ৰমত টিপক।',
    },
    instruction: {
      en: 'Watch the glowing animal sequence carefully, then tap the same animals in order.',
      hi: 'पहले ध्यान से क्रम देखें, फिर उसी क्रम में जानवरों पर टैप करें।',
      as: 'প্ৰথমে জিলিকা ক্ৰমটো মন দি চাওক, তাৰ পিছত একে ক্ৰমত টিপক।',
    },
  },
  {
    id: 'odd-one-out',
    categories: ['brain-games', 'puzzles'],
    primaryCategory: 'brain-games',
    ageBands: ['6-7', '8'],
    emoji: '🔎',
    pastelBg: 'bg-[#FEF9C3]',
    borderClass: 'border-yellow-200',
    title: {
      en: 'Odd One Out Detective',
      hi: 'अलग कौन है?',
      as: 'অমিলটো বিচাৰি উলিৱাওক',
    },
    shortDesc: {
      en: 'Spot which of the four friendly pictures does not belong to the group.',
      hi: 'चार चित्रों में से जो समूह से अलग है, उसे पहचानें।',
      as: 'চাৰিখন ছবিৰ ভিতৰত যিখন গোটৰ সৈতে নিমিলে, সেইখন বাছনি কৰক।',
    },
    instruction: {
      en: 'Three pictures share something in common. Tap the one picture that is different!',
      hi: 'तीन चित्र एक जैसे समूह के हैं। जो अलग है उस पर टैप करें!',
      as: 'তিনিখন ছবি একে শ্ৰেণীৰ। যিখন বেলেগ সেইখনত টিপক!',
    },
  },

  // 6. General Knowledge (2 new)
  {
    id: 'community-helpers',
    categories: ['general-knowledge'],
    primaryCategory: 'general-knowledge',
    ageBands: ['4-5', '6-7'],
    emoji: '👩‍⚕️',
    pastelBg: 'bg-[#DBEAFE]',
    borderClass: 'border-blue-200',
    title: {
      en: 'Community Helpers Match',
      hi: 'हमारे सहायक मित्र',
      as: 'আমাৰ সমাজৰ সহায়কসকল',
    },
    shortDesc: {
      en: 'Learn who helps our neighbourhood — doctors, teachers, farmers, and bakers.',
      hi: 'डॉक्टर, शिक्षक, किसान और अन्य सहायकों के काम पहचानें।',
      as: 'চিকিৎসক, শিক্ষক, কৃষক আদি আমাৰ সহায়কসকলক চিনি পাওক।',
    },
    instruction: {
      en: 'Read the clue and tap the community helper who does this helpful work.',
      hi: 'संकेत पढ़ें और सही सहायक मित्र चुनें।',
      as: 'ইংগিতটো পঢ়ক আৰু সঠিক সহায়কজনক বাছনি কৰক।',
    },
  },
  {
    id: 'seasons-calendar',
    categories: ['general-knowledge'],
    primaryCategory: 'general-knowledge',
    ageBands: ['6-7', '8'],
    emoji: '🌦️',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    title: {
      en: 'Seasons & Calendar Wheel',
      hi: 'मौसम और कैलेंडर क्विज़',
      as: 'ঋতু আৰু দিনপঞ্জী কুইজ',
    },
    shortDesc: {
      en: 'Explore summer, monsoon, winter, spring, and days of the week.',
      hi: 'गर्मी, बारिश, सर्दी, बसंत और सप्ताह के दिनों के आसान सवाल।',
      as: 'গ্ৰীষ্ম, বৰ্ষা, শীত, বসন্ত আৰু সপ্তাহৰ বাৰসমূহ শিকক।',
    },
    instruction: {
      en: 'Look at the weather or calendar clue and choose the right answer.',
      hi: 'मौसम या दिन का संकेत देखें और सही उत्तर चुनें।',
      as: 'বতৰ বা বাৰৰ ইংগিতটো চাই শুদ্ধ উত্তৰটো বাছনি কৰক।',
    },
  },

  // 7. Science & Nature (3 new)
  {
    id: 'animal-habitats',
    categories: ['science'],
    primaryCategory: 'science',
    ageBands: ['4-5'],
    emoji: '🐦',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    title: {
      en: 'Animal Homes & Habitats',
      hi: 'जानवरों के घर',
      as: 'প্ৰাণীৰ বাসস্থান',
    },
    shortDesc: {
      en: 'Match birds, bees, fish, rabbits, and bears to their cosy homes.',
      hi: 'चिड़िया, मछली, मधुमक्खी और खरगोश के सही घर पहचानें।',
      as: 'চৰাই, মাছ, মৌমাখি আৰু খৰগোচৰ বাসস্থান চিনাক্ত কৰক।',
    },
    instruction: {
      en: 'Where does this friendly animal live? Tap its home below.',
      hi: 'यह प्यारा जानवर कहाँ रहता है? नीचे उसका सही घर चुनें।',
      as: 'এই মৰমলগা প্ৰাণীটো ক’ত থাকে? তলৰ পৰা তাৰ বাসস্থান বাছনি কৰক।',
    },
  },
  {
    id: 'five-senses',
    categories: ['science'],
    primaryCategory: 'science',
    ageBands: ['6-7'],
    emoji: '👀',
    pastelBg: 'bg-[#CCFBF1]',
    borderClass: 'border-teal-200',
    title: {
      en: 'Five Senses Explorer',
      hi: 'हमारी पाँच इंद्रियाँ',
      as: 'আমাৰ পাঁচটা ইন্দ্ৰিয়',
    },
    shortDesc: {
      en: 'Connect sights, sounds, smells, tastes, and textures to the right sense.',
      hi: 'देखना, सुनना, सूँघना, चखना और छूना — पाँच इंद्रियों को समझें।',
      as: 'চোৱা, শুনা, গোন্ধ লোৱা, সোৱাদ আৰু স্পৰ্শ — পাঁচ ইন্দ্ৰিয় শিকক।',
    },
    instruction: {
      en: 'Which of our five senses helps us notice this? Choose below.',
      hi: 'यह अनुभव करने में हमारी कौन-सी इंद्रिय मदद करती है? सही विकल्प चुनें।',
      as: 'এইটো অনুভৱ কৰিবলৈ আমাৰ কোনটো ইন্দ্ৰিয়ই সহায় কৰে? বাছনি কৰক।',
    },
  },
  {
    id: 'plant-parts-living',
    categories: ['science'],
    primaryCategory: 'science',
    ageBands: ['8'],
    emoji: '🌻',
    pastelBg: 'bg-[#ECFCCB]',
    borderClass: 'border-lime-200',
    title: {
      en: 'Plant Parts & Living Things',
      hi: 'पौधे के भाग और सजीव वस्तुएँ',
      as: 'উদ্ভিদৰ অংশ আৰু জীৱ',
    },
    shortDesc: {
      en: 'Discover roots, stems, leaves, flowers, and living vs. non-living things.',
      hi: 'जड़, तना, पत्ती, फूल तथा सजीव-निर्जीव के सरल सवाल हल करें।',
      as: 'শিপা, কাণ্ড, পাত, ফুল আৰু জীৱ-জড়ৰ সহজ প্ৰশ্ন শিকক।',
    },
    instruction: {
      en: 'Study the illustrated plant clue and pick the correct science answer.',
      hi: 'पौधे के चित्र और संकेत को देखें और सही उत्तर चुनें।',
      as: 'উদ্ভিদৰ ছবি আৰু ইংগিতটো চাই শুদ্ধ বিজ্ঞান উত্তৰটো বাছনি কৰক।',
    },
  },

  // 8. Drawing & Colouring (1 new)
  {
    id: 'colouring-book',
    categories: ['drawing'],
    primaryCategory: 'drawing',
    ageBands: ['4-5', '6-7'],
    emoji: '🖍️',
    pastelBg: 'bg-[#FFE4E6]',
    borderClass: 'border-rose-200',
    title: {
      en: 'Tap-to-Colour Animal Book',
      hi: 'रंग भरो चित्र पुस्तिका',
      as: 'ৰং দিয়া প্ৰাণীৰ চিত্ৰ',
    },
    shortDesc: {
      en: 'Pick a pastel crayon and tap regions to colour friendly cartoon animals.',
      hi: 'पसंदीदा रंग चुनें और हाथी, उल्लू, कछुए या बगीचे में रंग भरें।',
      as: 'পচন্দৰ ৰং বাছনি কৰি হাতী, ফেঁচা, কাছ বা বাগিচাত ৰং দিয়ক।',
    },
    instruction: {
      en: 'Choose a crayon colour below, then tap any part of the picture to fill it with colour.',
      hi: 'नीचे से कोई रंग चुनें और चित्र के किसी भी हिस्से पर टैप करके रंग भरें।',
      as: 'তলৰ পৰা ৰং এটা বাছনি কৰক আৰু ছবিৰ যিকোনো অংশত টিপি ৰং দিয়ক।',
    },
  },

  // 9. Shapes, Colours & Patterns (2 new)
  {
    id: 'pattern-train',
    categories: ['shapes-patterns', 'puzzles'],
    primaryCategory: 'shapes-patterns',
    ageBands: ['4-5', '6-7'],
    emoji: '🧩',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    title: {
      en: 'Pattern Train',
      hi: 'पैटर्न ट्रेन',
      as: 'আৰ্হিৰ ৰে’লগাড়ী',
    },
    shortDesc: {
      en: 'Spot AB, AAB, and ABC repeating patterns and pick what comes next.',
      hi: 'आकृतियों और फलों का पैटर्न पहचानें और अगला चित्र चुनें।',
      as: 'আকৃতি আৰু ফলৰ ক্ৰম চিনি পাই পৰৱৰ্তী ছবিখন বাছনি কৰক।',
    },
    instruction: {
      en: 'Look at how the train cars repeat, then pick the picture that belongs in the "?" car.',
      hi: 'ट्रेन के डिब्बों का पैटर्न देखें और "?" की जगह आने वाला चित्र चुनें।',
      as: 'ৰে’লগাড়ীৰ ডবাবোৰৰ ক্ৰম চাওক আৰু "?" ঠাইত বহিবলগীয়া ছবিখন বাছনি কৰক।',
    },
  },
  {
    id: 'colour-mixing',
    categories: ['shapes-patterns', 'drawing'],
    primaryCategory: 'shapes-patterns',
    ageBands: ['6-7', '8'],
    emoji: '🧪',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    title: {
      en: 'Colour Mixing Lab',
      hi: 'रंग मिलाओ प्रयोगशाला',
      as: 'ৰং মিহলোৱা পৰীক্ষাগাৰ',
    },
    shortDesc: {
      en: 'Mix two cheerful paint drops and discover what new colour appears!',
      hi: 'दो रंगों की बूँदें मिलाएँ और जानें कौन-सा नया रंग बनता है!',
      as: 'দুটা ৰং মিহলাই কি নতুন ৰং সৃষ্টি হয় আৱিষ্কাৰ কৰক!',
    },
    instruction: {
      en: 'Look at the two paint splashes being mixed together and pick the new colour.',
      hi: 'दोनों रंगों को देखें और बताएँ कि इन्हें मिलाने से कौन-सा रंग बनेगा।',
      as: 'দুয়োটা ৰং চাওক আৰু মিহলালে কি ৰং হ’ব বাছনি কৰক।',
    },
  },

  // 10. Puzzles & Problem-Solving (2 new)
  {
    id: 'mini-sudoku',
    categories: ['puzzles', 'brain-games'],
    primaryCategory: 'puzzles',
    ageBands: ['8'],
    emoji: '🔢',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    title: {
      en: 'Animal Picture Sudoku 4×4',
      hi: 'चित्र सुडोकू 4×4',
      as: 'ছবিৰ চুড’কু ৪×৪',
    },
    shortDesc: {
      en: 'Fill the missing squares so every row and column has all 4 friendly icons.',
      hi: 'खाली खानों को भरें ताकि हर पंक्ति और स्तंभ में चारों चित्र एक-एक बार आएँ।',
      as: 'খালী ঘৰবোৰ পূৰণ কৰক যাতে প্ৰতি শাৰী আৰু স্তম্ভত চাৰিওখন ছবি থাকে।',
    },
    instruction: {
      en: 'Tap an empty dashed box, then tap one of the 4 icons below to place it.',
      hi: 'किसी खाली बॉक्स पर टैप करें, फिर नीचे दिए 4 चित्रों में से सही चित्र चुनें।',
      as: 'এটা খালী ঘৰত টিপক, তাৰ পিছত তলৰ ৪খন ছবিৰ পৰা সঠিকখন বাছনি কৰক।',
    },
  },
  {
    id: 'path-maze',
    categories: ['puzzles'],
    primaryCategory: 'puzzles',
    ageBands: ['6-7', '8'],
    emoji: '🥕',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    title: {
      en: 'Garden Maze Path Finder',
      hi: 'बगीचा भूलभुलैया (Maze)',
      as: 'বাগিচাৰ পথ বিচাৰক (Maze)',
    },
    shortDesc: {
      en: 'Guide the little bunny around bushes to reach the crunchy carrot!',
      hi: 'तीर के बटनों से नन्हे खरगोश को गाजर तक पहुँचाएँ!',
      as: 'কাঁড় বুটাম টিপি কণমানি খৰগোচটোক গাজৰৰ ওচৰলৈ লৈ যাওক!',
    },
    instruction: {
      en: 'Use the big arrow buttons (or keyboard arrows) to guide the bunny to the carrot.',
      hi: 'बड़े तीर बटनों से खरगोश को एक-एक कदम आगे बढ़ाकर गाजर तक ले जाएँ।',
      as: 'ডাঙৰ কাঁড় বুটাম টিপি খৰগোচটোক জোপোহা এৰাই গাজৰৰ ওচৰলৈ নিয়ক।',
    },
  },
];

export function getActivityById(id: GameId): ActivityCatalogEntry {
  const found = ACTIVITIES_CATALOG.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Unknown activity id: ${id}`);
  }
  return found;
}

export function filterActivities(
  category: CategoryId | 'all',
  ageBand: AgeBand | 'all'
): ActivityCatalogEntry[] {
  return ACTIVITIES_CATALOG.filter((item) => {
    const matchesCat = category === 'all' || item.categories.includes(category);
    const matchesAge = ageBand === 'all' || item.ageBands.includes(ageBand);
    return matchesCat && matchesAge;
  });
}

export function formatAgeBandsLabel(ageBands: AgeBand[], lang: Language): string {
  const joined = ageBands.join(', ');
  if (lang === 'hi') return `आयु ${joined} वर्ष`;
  if (lang === 'as') return `বয়স ${joined} বছৰ`;
  return ageBands.length === 1 && ageBands[0] === '8' ? 'Age 8' : `Ages ${joined}`;
}
