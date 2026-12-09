import {
  AgeBand,
  Language,
  LocalizedText,
  tText,
  WorksheetFilterCategory,
  WorksheetId,
  WorksheetLevel,
} from '../types/learning';

export interface WorksheetCatalogItem {
  id: WorksheetId;
  filter: Exclude<WorksheetFilterCategory, 'all'>;
  ages: AgeBand[];
  level: WorksheetLevel;
  emoji: string;
  pastelBg: string;
  isExisting?: boolean;
  title: LocalizedText;
  description: LocalizedText;
  subject: LocalizedText;
  ageRange: LocalizedText;
  sheetInstruction: LocalizedText;
  answerHint?: LocalizedText;
}

export const WORKSHEET_LEVEL_META: Record<
  WorksheetLevel,
  { label: LocalizedText; badgeClass: string; shortLabel: LocalizedText }
> = {
  starter: {
    label: { en: 'Level 1 · Starter', hi: 'स्तर 1 · शुरुआती', as: 'স্তৰ ১ · আৰম্ভণি', bn: 'স্তর ১ · প্রাথমিক' },
    shortLabel: { en: 'Starter', hi: 'शुरुआती', as: 'আৰম্ভণি', bn: 'প্রাথমিক' },
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  builder: {
    label: { en: 'Level 2 · Builder', hi: 'स्तर 2 · अभ्यास', as: 'স্তৰ ২ · অভ্যাস', bn: 'স্তর ২ · অনুশীলন' },
    shortLabel: { en: 'Builder', hi: 'अभ्यास', as: 'অভ্যাস', bn: 'অনুশীলন' },
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-200',
  },
  challenge: {
    label: { en: 'Level 3 · Challenge', hi: 'स्तर 3 · चुनौती', as: 'স্তৰ ৩ · প্ৰত্যাহ্বান', bn: 'স্তর ৩ · চ্যালেঞ্জ' },
    shortLabel: { en: 'Challenge', hi: 'चुनौती', as: 'প্ৰত্যাহ্বান', bn: 'চ্যালেঞ্জ' },
    badgeClass: 'bg-violet-50 text-violet-900 border-violet-200',
  },
};

const AGE_4_5: LocalizedText = { en: 'Ages 4–5', hi: '4–5 वर्ष', as: '৪–৫ বছৰ', bn: '৪–৫ বছর' };
const AGE_4_7: LocalizedText = { en: 'Ages 4–7', hi: '4–7 वर्ष', as: '৪–৭ বছৰ', bn: '৪–৭ বছর' };
const AGE_6_7: LocalizedText = { en: 'Ages 6–7', hi: '6–7 वर्ष', as: '৬–৭ বছৰ', bn: '৬–৭ বছর' };
const AGE_6_8: LocalizedText = { en: 'Ages 6–8', hi: '6–8 वर्ष', as: '৬–৮ বছৰ', bn: '৬–৮ বছর' };
const AGE_4_8: LocalizedText = { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ', bn: '৪–৮ বছর' };

type RawWorksheetCatalogItem = Omit<WorksheetCatalogItem, 'level'> & {
  level?: WorksheetLevel;
};

const WORKSHEET_DEFAULT_LEVELS: Record<WorksheetId, WorksheetLevel> = {
  // Level 1 · Starter (11)
  'number-tracing': 'starter',
  'alphabet-tracing': 'starter',
  'counting-objects': 'starter',
  'alphabet-tracing-i-z': 'starter',
  'hindi-swar-tracing': 'starter',
  'assamese-swaraborna-tracing': 'starter',
  'bengali-swarabarna-tracing': 'starter',
  'number-tracing-11-20': 'starter',
  'pattern-sizes-sheet': 'starter',
  'connect-dots-sheet': 'starter',
  'animal-habitats-sheet': 'starter',
  // Level 2 · Builder (11)
  'basic-addition': 'builder',
  'shape-matching': 'builder',
  'vocabulary-practice': 'builder',
  'phonics-beginning-sheet': 'builder',
  'cvc-word-writing': 'builder',
  'hindi-vyanjan-tracing': 'builder',
  'assamese-byanjan-tracing': 'builder',
  'bengali-byanjan-tracing': 'builder',
  'basic-subtraction': 'builder',
  'plant-body-senses-sheet': 'builder',
  'trilingual-sentences-sheet': 'builder',
  // Level 3 · Challenge (10)
  'hundred-chart-missing': 'challenge',
  'skip-counting-sheet': 'challenge',
  'compare-order-numbers': 'challenge',
  'garden-maze-sudoku-sheet': 'challenge',
  'solar-safety-habits-sheet': 'challenge',
  'multiplication-arrays-sheet': 'challenge',
  'fractions-money-sheet': 'challenge',
  'reading-grammar-sheet': 'challenge',
  'logic-coding-grid-sheet': 'challenge',
  'water-cycle-ecosystems-sheet': 'challenge',
};

const RAW_WORKSHEETS_CATALOG: RawWorksheetCatalogItem[] = [
  // Existing 6 printable worksheets (preserved)
  {
    id: 'number-tracing',
    filter: 'math',
    ages: ['4-5'],
    emoji: '✏️',
    pastelBg: 'bg-[#FEF3C7]',
    isExisting: true,
    title: {
      en: 'Number Tracing (1 to 10)',
      hi: 'संख्या लेखन (1 से 10)',
      as: 'সংখ্যা লিখন (১ ৰ পৰা ১০)',
      bn: 'সংখ্যা লেখা (১ থেকে ১০)',
    },
    description: {
      en: 'Trace dotted numerals 1 to 10 with wide pencil practice lines.',
      hi: '1 से 10 तक की संख्याओं को बिंदु रेखाओं पर लिखने का अभ्यास।',
      as: '১ৰ পৰা ১০লৈ বিন্দুৰেখাৰ ওপৰত সংখ্যা লিখাৰ অনুশীলন।',
      bn: '১ থেকে ১০ পর্যন্ত বিন্দুরেখার ওপর পেন্সিল দিয়ে সংখ্যা লেখার অনুশীলন।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত', bn: 'গণিত' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Trace each dotted number slowly, then write it once on the blank line.',
      hi: 'प्रत्येक बिंदु संख्या पर पेंसिल चलाएँ, फिर खाली रेखा पर स्वयं लिखें।',
      as: 'প্ৰতিটো বিন্দু সংখ্যাৰ ওপৰত পেঞ্চিল চলাই খালী ৰেখাত নিজে লিখক।',
      bn: 'প্রতিটি বিন্দু সংখ্যার ওপর ধীরে ধীরে পেন্সিল চালাও, তারপর খালি লাইনে নিজে লেখো।',
    },
  },
  {
    id: 'alphabet-tracing',
    filter: 'english',
    ages: ['4-5'],
    emoji: '🔤',
    pastelBg: 'bg-[#EDE9FE]',
    isExisting: true,
    title: {
      en: 'Alphabet Tracing (A to H)',
      hi: 'अंग्रेज़ी अक्षर लेखन (A से H)',
      as: 'ইংৰাজী আখৰ লিখন (A–H)',
      bn: 'ইংরেজি বর্ণমালা লেখা (A থেকে H)',
    },
    description: {
      en: 'Uppercase and lowercase A–H tracing lines with picture words.',
      hi: 'चित्र शब्दों के साथ बड़े और छोटे A–H अक्षरों का लेखन अभ्यास।',
      as: 'ছবি-শব্দৰ সৈতে বৰফলা আৰু সৰুফলা A–H লিখাৰ অনুশীলন।',
      bn: 'ছবি ও শব্দের সাথে বড় হাতের ও ছোট হাতের A–H অক্ষর লেখার অনুশীলন।',
    },
    subject: { en: 'English', hi: 'अंग्रेज़ी', as: 'ইংৰাজী', bn: 'ইংরেজি' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Say each letter and picture aloud, trace both guides, then write on the line.',
      hi: 'प्रत्येक अक्षर और चित्र बोलें, ट्रेस करें और खाली स्थान पर लिखें।',
      as: 'প্ৰতিটো আখৰ উচ্চাৰণ কৰি ওপৰেৰে লিখক আৰু খালী ঠাইত অনুশীলন কৰক।',
      bn: 'প্রতিটি অক্ষর ও ছবির নাম জোরে বলো, বিন্দুরেখায় ট্রেস করো এবং খালি লাইনে লেখো।',
    },
  },
  {
    id: 'counting-objects',
    filter: 'math',
    ages: ['4-5'],
    emoji: '🍎',
    pastelBg: 'bg-[#FFE4E6]',
    isExisting: true,
    title: {
      en: 'Count & Write Objects',
      hi: 'वस्तुएँ गिनें और लिखें',
      as: 'বস্তু গণনা কৰি লিখা',
      bn: 'বস্তু গুনে সংখ্যা লেখো',
    },
    description: {
      en: 'Count friendly apples, stars, ducks, and suns and write the total.',
      hi: 'सेब, तारे, बत्तख और सूरज गिनकर बॉक्स में संख्या लिखें।',
      as: 'আপেল, তৰা, হাঁহ আৰু বেলি গণনা কৰি বাকচত সংখ্যা লিখক।',
      bn: 'আপেল, তারা, হাঁস ও সূর্য গুনে পাশে থাকা বাক্সে মোট সংখ্যা লেখো।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত', bn: 'গণিত' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Point to each picture as you count, then write the total inside the box.',
      hi: 'उंगली रखकर हर चित्र गिनें और बॉक्स में कुल संख्या लिखें।',
      as: 'প্ৰতিখন ছবিত আঙুলি থৈ গণনা কৰক আৰু বাকচত মুঠ সংখ্যা লিখক।',
      bn: 'প্রতিটি ছবিতে আঙুল রেখে গোনো এবং বাক্সের ভেতর মোট সংখ্যা লেখো।',
    },
  },
  {
    id: 'basic-addition',
    filter: 'math',
    ages: ['4-5', '6-7'],
    emoji: '➕',
    pastelBg: 'bg-[#E0F2FE]',
    isExisting: true,
    title: {
      en: 'Picture Addition Practice',
      hi: 'चित्र जोड़ अभ्यास',
      as: 'ছবিৰে যোগ অনুশীলন',
      bn: 'ছবি দেখে যোগ অনুশীলন',
    },
    description: {
      en: 'Visual picture groups that make early addition clear and enjoyable.',
      hi: 'चित्र समूहों की मदद से आसान जोड़ सीखें और हल करें।',
      as: 'ছবিৰ গোট গণনা কৰি সহজ যোগ শিকক আৰু লিখক।',
      bn: 'ছবির দল একসাথে গুনে সহজে যোগ শেখা ও অনুশীলনের পাতা।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত', bn: 'গণিত' },
    ageRange: AGE_4_7,
    sheetInstruction: {
      en: 'Count both picture groups together and write the sum in the box.',
      hi: 'दोनों समूहों के चित्र मिलाकर गिनें और बॉक्स में जोड़ लिखें।',
      as: 'দুয়োটা গোটৰ ছবি একেলগে গণি বাকচত যোগফল লিখক।',
      bn: 'দুটি দলের ছবি একসাথে গোনো এবং বাক্সে যোগফল লেখো।',
    },
  },
  {
    id: 'shape-matching',
    filter: 'visual',
    ages: ['4-5', '6-7'],
    emoji: '⭐',
    pastelBg: 'bg-[#DCFCE7]',
    isExisting: true,
    title: {
      en: 'Shape Matching Sheet',
      hi: 'आकार मिलान शीट',
      as: 'আকৃতি মিলোৱা পাত',
      bn: 'আকৃতি মেলানোর পাতা',
    },
    description: {
      en: 'Draw pencil lines connecting each geometric shape to its name.',
      hi: 'प्रत्येक आकार को उसके सही नाम से रेखा खींचकर मिलाएँ।',
      as: 'প্ৰতিটো আকৃতিক তাৰ শুদ্ধ নামৰ সৈতে আঁক টানি মিলাওক।',
      bn: 'প্রতিটি জ্যামিতিক আকৃতিকে তার সঠিক নামের সাথে পেন্সিলে দাগ টেনে মেলাও।',
    },
    subject: { en: 'Visual', hi: 'दृश्य', as: 'দৃশ্য', bn: 'দৃশ্য ও আকৃতি' },
    ageRange: AGE_4_7,
    sheetInstruction: {
      en: 'Draw a neat line from each shape dot on the left to its matching name on the right.',
      hi: 'बाईं ओर के आकार को दाईं ओर उसके सही नाम से मिलाएँ।',
      as: 'বাওঁফালৰ আকৃতিবোৰক সোঁফালৰ শুদ্ধ নামৰ সৈতে মিলাওক।',
      bn: 'বাম দিকের প্রতিটি আকৃতির বিন্দু থেকে ডান দিকের সঠিক নাম পর্যন্ত সুন্দর দাগ টানো।',
    },
  },
  {
    id: 'vocabulary-practice',
    filter: 'english',
    ages: ['4-5', '6-7', '8'],
    emoji: '📚',
    pastelBg: 'bg-[#FFEDD5]',
    isExisting: true,
    title: {
      en: 'Four-Language Word Practice (EN · HI · AS · BN)',
      hi: 'चार-भाषी शब्द अभ्यास (EN · HI · AS · BN)',
      as: 'চাৰি-ভাষিক শব্দ অনুশীলন (EN · HI · AS · BN)',
      bn: 'চার-ভাষিক শব্দ অনুশীলন (EN · HI · AS · BN)',
    },
    description: {
      en: 'Read and copy six cheerful everyday words across English, Hindi, Assamese, and Bengali.',
      hi: 'अंग्रेज़ी, हिंदी, असमिया और बांग्ला में छह परिचित शब्दों को पढ़ें और लिखें।',
      as: 'ইংৰাজী, হিন্দী, অসমীয়া আৰু বাংলাত ছয়টা চিনাকি শব্দ পঢ়ি লিখাৰ অনুশীলন।',
      bn: 'ইংরেজি, হিন্দি, অসমীয়া ও বাংলায় ছয়টি প্রতিদিনের পরিচিত শব্দ পড়ো ও দেখে লেখো।',
    },
    subject: { en: 'Languages', hi: 'भाषाएँ', as: 'ভাষা', bn: 'ভাষা' },
    ageRange: AGE_4_8,
    sheetInstruction: {
      en: 'Read each word aloud in English, Hindi, Assamese, and Bengali, then write your chosen words twice on the lines.',
      hi: 'प्रत्येक शब्द को अंग्रेज़ी, हिंदी, असमिया और बांग्ला में ज़ोर से पढ़ें और नीचे दी गई रेखाओं पर दो बार लिखें।',
      as: 'প্ৰতিটো শব্দ ইংৰাজী, হিন্দী, অসমীয়া আৰু বাংলাত ডাঙৰকৈ পঢ়ি তলৰ ৰেখাত দুবাৰকৈ লিখক।',
      bn: 'প্রতিটি শব্দ ইংরেজি, হিন্দি, অসমীয়া ও বাংলায় জোরে পড়ো এবং নিচের লাইনগুলোতে দুবার করে সুন্দর করে লেখো।',
    },
  },

  // 18 New Printable Worksheets (7–24)
  {
    id: 'alphabet-tracing-i-z',
    filter: 'english',
    ages: ['4-5'],
    emoji: '🦓',
    pastelBg: 'bg-[#EDE9FE]',
    title: {
      en: 'Alphabet Tracing (I to Z)',
      hi: 'अंग्रेज़ी अक्षर लेखन (I से Z)',
      as: 'ইংৰাজী আখৰ লিখন (I–Z)',
      bn: 'ইংরেজি বর্ণমালা লেখা (I থেকে Z)',
    },
    description: {
      en: 'Complete the English alphabet with dotted tracing guides from Ii to Zz.',
      hi: 'I से Z तक बड़े और छोटे अंग्रेज़ी अक्षरों का पूरा लेखन अभ्यास।',
      as: 'Ii-ৰ পৰা Zz-লৈ সম্পূৰ্ণ ইংৰাজী আখৰ লিখাৰ অনুশীলন।',
      bn: 'Ii থেকে Zz পর্যন্ত বিন্দুরেখায় পুরো ইংরেজি বর্ণমালা লেখার অনুশীলন।',
    },
    subject: { en: 'English', hi: 'अंग्रेज़ी', as: 'ইংৰাজী', bn: 'ইংরেজি' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Trace each uppercase and lowercase letter from I to Z neatly.',
      hi: 'I से Z तक हर बड़े और छोटे अक्षर पर पेंसिल चलाएँ।',
      as: 'I-ৰ পৰা Z-লৈ প্ৰতিটো বৰফলা আৰু সৰুফলা আখৰ ধুনীয়াকৈ লিখক।',
      bn: 'I থেকে Z পর্যন্ত প্রতিটি বড় ও ছোট হাতের অক্ষর সুন্দরভাবে ট্রেস করো।',
    },
  },
  {
    id: 'phonics-beginning-sheet',
    filter: 'english',
    ages: ['4-5', '6-7'],
    emoji: '🔊',
    pastelBg: 'bg-[#E0F2FE]',
    title: {
      en: 'Phonics Beginning Sounds & Rhymes',
      hi: 'फ़ोनिक्स ध्वनि और तुकबंदी',
      as: 'ইংৰাজী ধ্বনি আৰু ছন্দ পাত',
      bn: 'ফোনিক্স শুরুর ধ্বনি ও ছন্দ',
    },
    description: {
      en: 'Circle the beginning sound for picture words and match rhyming pairs.',
      hi: 'चित्रों का शुरुआती अक्षर चुनें और तुकबंदी वाले शब्दों को मिलाएँ।',
      as: 'ছবিৰ আৰম্ভণিৰ আখৰ গোল কৰক আৰু ছন্দ মিলা শব্দ মিলাওক।',
      bn: 'ছবির শুরুর অক্ষরে গোল দাগ দাও এবং ছন্দমিল শব্দগুলো জোড়া লাগাও।',
    },
    subject: { en: 'English', hi: 'अंग्रेज़ी', as: 'ইংৰাজী', bn: 'ইংরেজি' },
    ageRange: AGE_4_7,
    sheetInstruction: {
      en: 'Circle the first letter of each picture, then draw lines between rhyming words.',
      hi: 'हर चित्र के पहले अक्षर पर गोला लगाएँ और तुकबंदी शब्द मिलाएँ।',
      as: 'প্ৰতিখন ছবিৰ প্ৰথম আখৰত বৃত্ত আঁকক আৰু ছন্দ মিলা শব্দ যোৰা লগাওক।',
      bn: 'প্রতিটি ছবির প্রথম অক্ষরে গোল দাগ দাও, তারপর ছন্দমিল শব্দের মধ্যে দাগ টানো।',
    },
  },
  {
    id: 'cvc-word-writing',
    filter: 'english',
    ages: ['6-7'],
    emoji: '📝',
    pastelBg: 'bg-[#FEF3C7]',
    title: {
      en: 'Short Words Read, Spell & Write',
      hi: 'छोटे अंग्रेज़ी शब्द पढ़ें व लिखें',
      as: 'চুটি ইংৰাজী শব্দ পঢ়া আৰু লিখা',
      bn: 'ছোট ইংরেজি শব্দ পড়া, বানান ও লেখা',
    },
    description: {
      en: 'Read CVC picture words (CAT, SUN, BUS, DOG, PEN, HAT), fill missing vowels, and write.',
      hi: 'आसान तीन-अक्षर वाले अंग्रेज़ी शब्द पढ़ें, छूटा स्वर भरें और लिखें।',
      as: 'সহজ ইংৰাজী শব্দ পঢ়ি খালী আখৰ পূৰণ কৰি লিখাৰ অনুশীলন।',
      bn: 'তিন অক্ষরের ছবি-শব্দ (CAT, SUN, BUS, DOG, PEN, HAT) পড়ো, ফাঁকা স্বরবর্ণ পূরণ করো ও লেখো।',
    },
    subject: { en: 'English', hi: 'अंग्रेज़ी', as: 'ইংৰাজী', bn: 'ইংরেজি' },
    ageRange: AGE_6_7,
    sheetInstruction: {
      en: 'Fill the missing middle letter for each picture, then write the full word on the line.',
      hi: 'हर चित्र का बीच वाला अक्षर भरें और पूरा शब्द नीचे लिखें।',
      as: 'মাজৰ খালী আখৰটো পূৰাই তলৰ ৰেখাত সম্পূৰ্ণ শব্দটো লিখক।',
      bn: 'প্রতিটি ছবির মাঝের ফাঁকা অক্ষরটি লেখো এবং নিচের লাইনে পুরো শব্দটি লেখো।',
    },
  },
  {
    id: 'hindi-swar-tracing',
    filter: 'hindi',
    ages: ['4-5'],
    emoji: 'अ',
    pastelBg: 'bg-[#FFEDD5]',
    title: {
      en: 'Hindi Swar Tracing (अ से अः)',
      hi: 'हिन्दी स्वर लेखन (अ से अः)',
      as: 'হিন্দী স্বৰ লিখন (अ–अः)',
      bn: 'হিন্দি স্বরবর্ণ লেখা (अ থেকে अः)',
    },
    description: {
      en: 'All 13 Hindi vowels (अ to अः) with picture cues and dotted tracing guides.',
      hi: 'सभी 13 हिंदी स्वर (अ से अः) चित्र और बिंदु रेखाओं के साथ।',
      as: 'সকলো ১৩টা হিন্দী স্বৰবৰ্ণ ছবি আৰু বিন্দুৰেখাৰ সৈতে অনুশীলন।',
      bn: 'ছবি ও বিন্দুরেখার সাহায্যে সব ১৩টি হিন্দি স্বরবর্ণ (अ থেকে अः) লেখার অনুশীলন।',
    },
    subject: { en: 'Hindi', hi: 'हिंदी', as: 'হিন্দী', bn: 'হিন্দি' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Trace every Hindi vowel from अ to अः and practise writing it on the blank line.',
      hi: 'अ से अः तक प्रत्येक स्वर को ट्रेस करें और खाली रेखा पर लिखें।',
      as: 'अ-ৰ পৰা अः-লৈ প্ৰতিটো স্বৰবৰ্ণ ট্ৰেছ কৰি খালী ৰেখাত লিখক।',
      bn: 'अ থেকে अः পর্যন্ত প্রতিটি হিন্দি স্বরবর্ণ ট্রেস করো এবং খালি লাইনে লেখার অভ্যাস করো।',
    },
  },
  {
    id: 'hindi-vyanjan-tracing',
    filter: 'hindi',
    ages: ['6-7'],
    emoji: 'क',
    pastelBg: 'bg-[#FFE4E6]',
    title: {
      en: 'Hindi Vyanjan & Matra Practice',
      hi: 'हिन्दी व्यंजन व मात्रा अभ्यास',
      as: 'হিন্দী ব্যঞ্জন আৰু মাত্ৰা অনুশীলন',
      bn: 'হিন্দি ব্যঞ্জনবর্ণ ও মাত্রা অনুশীলন',
    },
    description: {
      en: 'Practise key Hindi consonants (क–म) and matra word-building (ा, ि, ी, ु, ू, े, ो).',
      hi: 'मुख्य हिंदी व्यंजनों का लेखन और मात्रा जोड़कर शब्द बनाने का अभ्यास।',
      as: 'হিন্দী ব্যঞ্জনবৰ্ণ লিখা আৰু মাত্ৰা যোগ দি শব্দ গঢ়াৰ অনুশীলন।',
      bn: 'মূল হিন্দি ব্যঞ্জনবর্ণ (क–म) লেখা এবং মাত্রা (ा, ि, ी, ु, ू, े, ो) যোগ করে শব্দ গঠনের অনুশীলন।',
    },
    subject: { en: 'Hindi', hi: 'हिंदी', as: 'হিন্দী', bn: 'হিন্দি' },
    ageRange: AGE_6_7,
    sheetInstruction: {
      en: 'Trace the consonants, then join each consonant with its मात्रा to write the new syllable.',
      hi: 'व्यंजन ट्रेस करें, फिर मात्रा मिलाकर नया अक्षर और शब्द लिखें।',
      as: 'ব্যঞ্জনবৰ্ণ লিখক আৰু মাত্ৰা যোগ কৰি নতুন শব্দ লিখক।',
      bn: 'ব্যঞ্জনবর্ণগুলো ট্রেস করো এবং মাত্রা যোগ করে নতুন অক্ষর ও শব্দ লেখো।',
    },
  },
  {
    id: 'assamese-swaraborna-tracing',
    filter: 'assamese',
    ages: ['4-5'],
    emoji: 'অ',
    pastelBg: 'bg-[#DCFCE7]',
    title: {
      en: 'Assamese Swaraborna Tracing (অ–ঔ)',
      hi: 'असमिया স্বৰবৰ্ণ लेखन (অ–ঔ)',
      as: 'অসমীয়া স্বৰবৰ্ণ লিখন (অ–ঔ)',
      bn: 'অসমীয়া স্বরবর্ণ লেখা (অ–ঔ)',
    },
    description: {
      en: 'All 11 Assamese vowels (অ to ঔ) with illustrated words and wide tracing lines.',
      hi: 'सभी 11 असमिया स्वर (অ से ঔ) चित्र और लेखन रेखाओं के साथ।',
      as: 'সকলো ১১টা অসমীয়া স্বৰবৰ্ণ (অ–ঔ) ছবি আৰু বিন্দুৰেখাৰ সৈতে লিখা অনুশীলন।',
      bn: 'ছবি ও প্রশস্ত বিন্দুরেখার সাথে সব ১১টি অসমীয়া স্বরবর্ণ (অ থেকে ঔ) লেখার অনুশীলন।',
    },
    subject: { en: 'Assamese', hi: 'असमिया', as: 'অসমীয়া', bn: 'অসমীয়া' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Trace each Assamese vowel from অ to ঔ carefully, then copy it on the blank line.',
      hi: 'অ से ঔ तक प्रत्येक असमिया स्वर को ट्रेस करें और आगे लिखें।',
      as: 'অ-ৰ পৰা ঔ-লৈ প্ৰতিটো স্বৰবৰ্ণ ধুনীয়াকৈ ট্ৰেছ কৰি খালী ৰেখাত লিখক।',
      bn: 'অ থেকে ঔ পর্যন্ত প্রতিটি অসমীয়া স্বরবর্ণ যত্ন করে ট্রেস করো এবং খালি লাইনে লেখো।',
    },
  },
  {
    id: 'assamese-byanjan-tracing',
    filter: 'assamese',
    ages: ['6-7'],
    emoji: 'ক',
    pastelBg: 'bg-[#CCFBF1]',
    title: {
      en: 'Assamese Byanjanborna & Swaracihna',
      hi: 'असमिया ব্যঞ্জনবৰ্ণ व স্বৰচিহ্ন',
      as: 'অসমীয়া ব্যঞ্জনবৰ্ণ আৰু স্বৰচিহ্ন',
      bn: 'অসমীয়া ব্যঞ্জনবর্ণ ও স্বরচিহ্ন',
    },
    description: {
      en: 'Trace core Assamese consonants (incl. ৰ, ৱ) and practise joining স্বৰচিহ্ন signs.',
      hi: 'असमिया व्यंजन (ৰ, ৱ सहित) और স্বৰচিহ্ন जोड़कर शब्द लिखने का अभ्यास।',
      as: 'অসমীয়া ব্যঞ্জনবৰ্ণ (ৰ, ৱ সহ) লিখা আৰু স্বৰচিহ্ন যোগ কৰাৰ অনুশীলন।',
      bn: 'মূল অসমীয়া ব্যঞ্জনবর্ণ (ৰ, ৱ সহ) লেখা এবং স্বরচিহ্ন যোগ করে শব্দ তৈরির অনুশীলন।',
    },
    subject: { en: 'Assamese', hi: 'असमिया', as: 'অসমীয়া', bn: 'অসমীয়া' },
    ageRange: AGE_6_7,
    sheetInstruction: {
      en: 'Trace each consonant, then combine the consonant and স্বৰচিহ্ন to write the word.',
      hi: 'व्यंजन ट्रेस करें और স্বৰচিহ্ন जोड़कर शब्द लिखें।',
      as: 'ব্যঞ্জনবৰ্ণবোৰ লিখক আৰু স্বৰচিহ্ন যোগ দি শব্দ গঠন কৰক।',
      bn: 'প্রতিটি ব্যঞ্জনবর্ণ ট্রেস করো, তারপর স্বরচিহ্ন যোগ করে শব্দ লেখো।',
    },
  },
  {
    id: 'bengali-swarabarna-tracing',
    filter: 'bengali',
    ages: ['4-5'],
    emoji: 'অ',
    pastelBg: 'bg-[#FEF3C7]',
    title: {
      en: 'Bengali Swarabarna Tracing (অ–ঔ)',
      hi: 'बांग्ला স্বরবর্ণ लेखन (অ–ঔ)',
      as: 'বাংলা স্বৰবৰ্ণ লিখন (অ–ঔ)',
      bn: 'বাংলা স্বরবর্ণ লিখন (অ–ঔ)',
    },
    description: {
      en: 'All 11 Bengali vowels (অ to ঔ) with illustrated words and wide dotted tracing lines.',
      hi: 'सभी 11 बांग्ला स्वर (অ से ঔ) चित्र और लेखन रेखाओं के साथ।',
      as: 'সকলো ১১টা বাংলা স্বৰবৰ্ণ (অ–ঔ) ছবি আৰু বিন্দুৰেখাৰ সৈতে লিখা অনুশীলন।',
      bn: 'সব ১১টি বাংলা স্বরবর্ণ (অ থেকে ঔ) ছবি ও বিন্দুরেখার সাথে লেখার অনুশীলন।',
    },
    subject: { en: 'Bengali', hi: 'बांग्ला', as: 'বাংলা', bn: 'বাংলা' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Trace each Bengali vowel from অ to ঔ carefully, then copy it on the blank line.',
      hi: 'অ से ঔ तक प्रत्येक बांग्ला स्वर को ट्रेस करें और आगे लिखें।',
      as: 'অ-ৰ পৰা ঔ-লৈ প্ৰতিটো বাংলা স্বৰবৰ্ণ ট্ৰেছ কৰি খালী ৰেখাত লিখক।',
      bn: 'অ থেকে ঔ পর্যন্ত প্রতিটি স্বরবর্ণ ধীরে ধীরে ট্রেস করো এবং খালি লাইনে লেখো।',
    },
  },
  {
    id: 'bengali-byanjan-tracing',
    filter: 'bengali',
    ages: ['6-7'],
    emoji: 'ক',
    pastelBg: 'bg-[#FFEDD5]',
    title: {
      en: 'Bengali Byanjanbarna & Swaracihna',
      hi: 'बांग्ला ব্যঞ্জনবর্ণ व স্বরচিহ্ন',
      as: 'বাংলা ব্যঞ্জনবৰ্ণ আৰু স্বৰচিহ্ন',
      bn: 'বাংলা ব্যঞ্জনবর্ণ ও স্বরচিহ্ন অনুশীলন',
    },
    description: {
      en: 'Trace core Bengali consonants (ক–প, র, ল) and practise joining স্বরচিহ্ন vowel signs.',
      hi: 'बांग्ला व्यंजन और স্বরচিহ্ন जोड़कर सरल शब्द लिखने का अभ्यास।',
      as: 'বাংলা ব্যঞ্জনবৰ্ণ লিখা আৰু স্বৰচিহ্ন যোগ কৰি শব্দ গঢ়াৰ অনুশীলন।',
      bn: 'মূল বাংলা ব্যঞ্জনবর্ণ লেখা ও স্বরচিহ্ন (া, ি, ী, ু, ে, ো) যোগ করে শব্দ লেখার অনুশীলন।',
    },
    subject: { en: 'Bengali', hi: 'बांग्ला', as: 'বাংলা', bn: 'বাংলা' },
    ageRange: AGE_6_7,
    sheetInstruction: {
      en: 'Trace each Bengali consonant, then combine consonants with স্বরচিহ্ন to write neat words.',
      hi: 'व्यंजन ट्रेस करें और স্বরচিহ্ন जोड़कर शब्द लिखें।',
      as: 'ব্যঞ্জনবৰ্ণ লিখি স্বৰচিহ্ন যোগ দি শব্দ গঠন কৰক।',
      bn: 'ব্যঞ্জনবর্ণগুলো ট্রেস করো এবং স্বরচিহ্ন যোগ করে সুন্দর করে শব্দ লেখো।',
    },
  },
  {
    id: 'number-tracing-11-20',
    filter: 'math',
    ages: ['4-5'],
    emoji: '🔢',
    pastelBg: 'bg-[#FEF3C7]',
    title: {
      en: 'Number Tracing (11 to 20)',
      hi: 'संख्या लेखन (11 से 20)',
      as: 'সংখ্যা লিখন (১১ ৰ পৰা ২০)',
      bn: 'সংখ্যা লেখা (১১ থেকে ২০)',
    },
    description: {
      en: 'Trace two-digit numbers from 11 to 20 with number words and blank writing lines.',
      hi: '11 से 20 तक दो अंकों की संख्याओं का साफ़ लेखन अभ्यास।',
      as: '১১ৰ পৰা ২০লৈ দুই অংকৰ সংখ্যা লিখাৰ অনুশীলন।',
      bn: '১১ থেকে ২০ পর্যন্ত দুই অঙ্কের সংখ্যা, বানান ও খালি লাইনে লেখার অনুশীলন।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত', bn: 'গণিত' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Trace 11 through 20 carefully, saying each number aloud as you write.',
      hi: '11 से 20 तक बोलते हुए हर संख्या को ट्रेस करें और आगे लिखें।',
      as: '১১ৰ পৰা ২০লৈ উচ্চাৰণ কৰি প্ৰতিটো সংখ্যা ধুনীয়াকৈ লিখক।',
      bn: 'প্রতিটি সংখ্যা জোরে বলতে বলতে ১১ থেকে ২০ পর্যন্ত যত্ন করে ট্রেস করো ও লেখো।',
    },
  },
  {
    id: 'hundred-chart-missing',
    filter: 'math',
    ages: ['6-7', '8'],
    emoji: '💯',
    pastelBg: 'bg-[#E0F2FE]',
    title: {
      en: '1–100 Chart & Missing Numbers',
      hi: '1–100 चार्ट और लुप्त संख्याएँ',
      as: '১–১০০ তালিকা আৰু খালী সংখ্যা',
      bn: '১–১০০ সংখ্যা চার্ট ও ফাঁকা সংখ্যা',
    },
    description: {
      en: 'Complete the full 1 to 100 grid by filling in the blank stepping-stone squares.',
      hi: '1 से 100 के पूरे चार्ट में खाली खानों की संख्याएँ भरें।',
      as: '১ৰ পৰা ১০০ৰ তালিকাত খালী হৈ থকা সংখ্যাবোৰ পূৰণ কৰক।',
      bn: '১ থেকে ১০০ পর্যন্ত পুরো ছকের ফাঁকা ঘরগুলোতে সঠিক সংখ্যা বসিয়ে সম্পূর্ণ করো।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত', bn: 'গণিত' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Count across each row from 1 to 100 and neatly write every missing number.',
      hi: '1 से 100 तक हर पंक्ति गिनें और खाली खानों में सही संख्या लिखें।',
      as: '১ৰ পৰা ১০০লৈ প্ৰতিটো শাৰী গণি খালী ঘৰবোৰ পূৰণ কৰক।',
      bn: '১ থেকে ১০০ পর্যন্ত প্রতিটি সারি গুনে ফাঁকা ঘরে সঠিক সংখ্যা সুন্দর করে লেখো।',
    },
  },
  {
    id: 'basic-subtraction',
    filter: 'math',
    ages: ['6-7'],
    emoji: '➖',
    pastelBg: 'bg-[#FCE7F3]',
    title: {
      en: 'Picture Subtraction Practice',
      hi: 'चित्र घटाव अभ्यास',
      as: 'ছবিৰে বিয়োগ অনুশীলন',
      bn: 'ছবি দেখে বিয়োগ অনুশীলন',
    },
    description: {
      en: 'Cross out pictured objects to discover how many remain in calm subtraction sums.',
      hi: 'चित्रों को काटकर आसान घटाव समझें और सही उत्तर लिखें।',
      as: 'ছবিবোৰ কাটি বাকী কিমান থাকিল গণি বিয়োগফল লিখক।',
      bn: 'ছবিগুলোতে দাগ কেটে বাদ দাও এবং কতগুলো বাকি থাকল তা গুনে বিয়োগফল লেখো।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত', bn: 'গণিত' },
    ageRange: AGE_6_7,
    sheetInstruction: {
      en: 'Cross out the number of pictures being taken away, then count how many are left.',
      hi: 'घटाने वाले चित्रों पर हल्का कट लगाएँ और बचे हुए चित्र गिनकर लिखें।',
      as: 'বাদ দিবলগীয়া ছবিবোৰ কাটি বাকী থকাবোৰ গণি বাকচত লিখক।',
      bn: 'যে কয়টি ছবি বাদ দিতে হবে সেগুলো কেটে দাও, তারপর বাকি ছবিগুলো গুনে বাক্সে লেখো।',
    },
  },
  {
    id: 'skip-counting-sheet',
    filter: 'math',
    ages: ['6-7', '8'],
    emoji: '🐸',
    pastelBg: 'bg-[#DCFCE7]',
    title: {
      en: 'Skip Counting (2s, 5s, 10s) & Reverse Count',
      hi: 'छलांग गिनती (2, 5, 10) व उल्टी गिनती',
      as: 'জঁপিয়াই গণনা (২, ৫, ১০) আৰু ওলোটা গণনা',
      bn: 'লাফিয়ে গোনা (২, ৫, ১০) ও উল্টো গণনা',
    },
    description: {
      en: 'Fill frog-hop sequences by 2s, 5s, and 10s plus a 20→1 rocket countdown strip.',
      hi: '2, 5 और 10 की छलांग गिनती और 20 से 1 की उल्टी गिनती भरें।',
      as: '২, ৫ আৰু ১০কৈ জঁপিয়াই গণনা আৰু ২০→১ ওলোটা গণনা পূৰণ কৰক।',
      bn: '২, ৫ ও ১০ করে ব্যাঙের লাফ দিয়ে গোনা এবং ২০ থেকে ১ পর্যন্ত রকেটের উল্টো গণনা পূরণ করো।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত', bn: 'গণিত' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Follow the frog hops (+2, +5, +10) and countdown rocket (-1) to fill every blank circle.',
      hi: 'हर पंक्ति में छूटी हुई संख्या भरें (+2, +5, +10 और उल्टी गिनती)।',
      as: 'প্ৰতিটো শাৰীত খালী হৈ থকা সংখ্যাবোৰ পূৰণ কৰক।',
      bn: 'ব্যাঙের লাফ (+২, +৫, +১০) এবং উল্টো গণনা (-১) অনুসরণ করে প্রতিটি খালি বৃত্ত পূরণ করো।',
    },
  },
  {
    id: 'compare-order-numbers',
    filter: 'math',
    ages: ['6-7', '8'],
    emoji: '🐊',
    pastelBg: 'bg-[#FEF9C3]',
    title: {
      en: 'Greater/Less Than & Ascending Order',
      hi: 'बड़ा-छोटा (< > =) और बढ़ता क्रम',
      as: 'ডাঙৰ-সৰু (< > =) আৰু উৰ্ধ্বক্ৰম',
      bn: 'বড়-ছোট (< > =) ও ক্রমানুসারে সাজানো',
    },
    description: {
      en: 'Write <, >, or = between pairs of numbers and arrange sets in ascending & descending order.',
      hi: 'संख्याओं के बीच <, > या = लिखें और बढ़ते-घटते क्रम में सजाएँ।',
      as: 'সংখ্যাৰ মাজত <, > বা = লিখক আৰু উৰ্ধ্বক্ৰম-অধঃক্ৰমত সজাওক।',
      bn: 'সংখ্যার মাঝে <, > বা = চিহ্ন বসাও এবং ছোট থেকে বড় ও বড় থেকে ছোট ক্রমে সাজাও।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত', bn: 'গণিত' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Write <, >, or = in each circle, then sort each row of numbers in order.',
      hi: 'प्रत्येक गोले में <, > या = लिखें और नीचे की संख्याओं को क्रम में सजाएँ।',
      as: 'প্ৰতিটো বৃত্তত <, > বা = লিখক আৰু তলৰ সংখ্যাবোৰ ক্ৰমত সজাওক।',
      bn: 'প্রতিটি বৃত্তে <, > বা = লেখো, তারপর নিচের সংখ্যাগুলো সঠিক ক্রমে সাজিয়ে লেখো।',
    },
  },
  {
    id: 'pattern-sizes-sheet',
    filter: 'visual',
    ages: ['4-5'],
    emoji: '🚂',
    pastelBg: 'bg-[#FFEDD5]',
    title: {
      en: 'Patterns, Sizes & Directions Sheet',
      hi: 'पैटर्न, आकार और दिशा शीट',
      as: 'আৰ্হি, আকাৰ আৰু দিশৰ পাত',
      bn: 'প্যাটার্ন, আকার ও দিকনির্দেশনার পাতা',
    },
    description: {
      en: 'Draw the next shape in pattern trains and circle Big/Small & Left/Right pictures.',
      hi: 'पैटर्न पूरा करें और बड़ा-छोटा तथा दिशा से जुड़े चित्रों पर गोला लगाएँ।',
      as: 'আৰ্হি সম্পূৰ্ণ কৰক আৰু ডাঙৰ-সৰু তথা দিশ চিনাক্ত কৰক।',
      bn: 'প্যাটার্ন ট্রেনে পরের আকৃতি আঁকো এবং বড়/ছোট ও বাম/ডান ছবিতে গোল দাগ দাও।',
    },
    subject: { en: 'Visual', hi: 'दृश्य', as: 'দৃশ্য', bn: 'দৃশ্য ও আকৃতি' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Draw what comes next in each pattern row, then circle the bigger or taller picture.',
      hi: 'पैटर्न में अगला आकार बनाएँ और पूछे गए चित्र पर गोला लगाएँ।',
      as: 'প্ৰতিটো আৰ্হিত পাছৰ আকৃতি আঁকক আৰু সঠিক ছবিত বৃত্ত আঁকক।',
      bn: 'প্রতিটি প্যাটার্নের পরের আকৃতি আঁকো এবং বড় বা লম্বা ছবিটিতে গোল দাগ দাও।',
    },
  },
  {
    id: 'connect-dots-sheet',
    filter: 'drawing',
    ages: ['4-5', '6-7'],
    emoji: '🎨',
    pastelBg: 'bg-[#FCE7F3]',
    title: {
      en: 'Connect-the-Dots & Colouring Page',
      hi: 'बिंदु मिलाओ और रंग भरो शीट',
      as: 'বিন্দু সংযোগ আৰু ৰং পূৰণ পাত',
      bn: 'বিন্দু মেলাও ও রং করার পাতা',
    },
    description: {
      en: 'Connect dots 1–10 to draw a big star, then colour the friendly smiling owl outline.',
      hi: '1 से 10 तक बिंदु मिलाकर तारा बनाएँ और प्यारे उल्लू में रंग भरें।',
      as: '১ৰ পৰা ১০লৈ বিন্দু সংযোগ কৰি তৰা আঁকক আৰু মৰমলগা ফেঁচাত ৰং পূৰাওক।',
      bn: '১ থেকে ১০ পর্যন্ত বিন্দু জুড়ে বড় তারা আঁকো, তারপর হাসিমুখের পেঁচাটিতে রং করো।',
    },
    subject: { en: 'Drawing', hi: 'चित्रकला', as: 'চিত্ৰকলা', bn: 'ছবি আঁকা' },
    ageRange: AGE_4_7,
    sheetInstruction: {
      en: 'Use a pencil to connect dots 1 to 10 in order, then colour the owl with crayons!',
      hi: 'पेंसिल से 1 से 10 तक बिंदु मिलाएँ और क्रेयॉन से उल्लू में सुंदर रंग भरें।',
      as: 'পেঞ্চিলেৰে ১–১০ বিন্দু সংযোগ কৰক আৰু ক্ৰেয়নেৰে ফেঁচাটোত ৰং দিয়ক।',
      bn: 'পেন্সিল দিয়ে ১ থেকে ১০ পর্যন্ত বিন্দুগুলো পরপর জুড়ে দাও এবং ক্রেয়ন দিয়ে পেঁচাটিতে রং করো!',
    },
  },
  {
    id: 'garden-maze-sudoku-sheet',
    filter: 'puzzles',
    ages: ['6-7', '8'],
    emoji: '🧩',
    pastelBg: 'bg-[#EDE9FE]',
    title: {
      en: 'Garden Maze & 4×4 Picture Sudoku',
      hi: 'बगीचा भूलभुलैया और 4×4 सुडोकू',
      as: 'বাগিচা গোলকধাঁধা আৰু 4×4 চুড’কু',
      bn: 'বাগানের গোলকধাঁধা ও ৪×৪ সুডোকু',
    },
    description: {
      en: 'Trace the bunny’s path through a printable garden maze and solve a 4×4 number Sudoku.',
      hi: 'खरगोश को गाजर तक पहुँचाएँ और आसान 4×4 सुडोकू हल करें।',
      as: 'খৰগোচক গাজৰলৈ বাট দেখুৱাওক আৰু সহজ 4×4 চুড’কু সমাধান কৰক।',
      bn: 'খরগোশকে গাজরের কাছে পৌঁছানোর রাস্তা খুঁজে দাও এবং সহজ ৪×৪ সংখ্যা সুডোকু সমাধান করো।',
    },
    subject: { en: 'Puzzles', hi: 'पहेलियाँ', as: 'সাঁথৰ', bn: 'ধাঁধা' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Draw a path from the bunny to the carrot without crossing walls, then fill 1–4 in Sudoku.',
      hi: 'दीवार छुए बिना खरगोश से गाजर तक रास्ता बनाएँ, फिर सुडोकू में 1–4 भरें।',
      as: 'বেৰত নলগাকৈ বাট আঁকক, তাৰপাছত তলৰ চুড’কুত ১–৪ সংখ্যা পূৰণ কৰক।',
      bn: 'দেয়াল না ছুঁয়ে খরগোশ থেকে গাজর পর্যন্ত পথ আঁকো, তারপর নিচের সুডোকুতে ১–৪ বসাও।',
    },
  },
  {
    id: 'animal-habitats-sheet',
    filter: 'science',
    ages: ['4-5', '6-7'],
    emoji: '🦁',
    pastelBg: 'bg-[#DCFCE7]',
    title: {
      en: 'Animals, Homes & Living Things',
      hi: 'जानवर, आवास और जीवित चीज़ें',
      as: 'প্ৰাণী, বাসস্থান আৰু জীৱ-জড়',
      bn: 'প্রাণী, বাসস্থান ও জীব-জড়',
    },
    description: {
      en: 'Match animals to their homes (Nest, Pond, Hive, Cave) and circle living things.',
      hi: 'जानवरों को उनके घरों से मिलाएँ और जीवित चीज़ों पर गोला लगाएँ।',
      as: 'প্ৰাণীবোৰক নিজৰ বাসস্থানৰ লগত মিলাওক আৰু জীৱিত বস্তুত বৃত্ত আঁকক।',
      bn: 'প্রাণীদের তাদের বাসস্থানের (বাসা, পুকুর, মৌচাক, গুহা) সাথে মেলাও এবং জীবিত বস্তুগুলোতে গোল দাগ দাও।',
    },
    subject: { en: 'Science', hi: 'विज्ञान', as: 'বিজ্ঞান', bn: 'বিজ্ঞান' },
    ageRange: AGE_4_7,
    sheetInstruction: {
      en: 'Draw lines from each animal to its home, then circle all the LIVING things below.',
      hi: 'हर जानवर को उसके घर से मिलाएँ और नीचे जीवित चीज़ों पर गोला लगाएँ।',
      as: 'প্ৰতিটো প্ৰাণীক তাৰ ঘৰৰ লগত মিলাওক আৰু জীৱিতবোৰত বৃত্ত আঁকক।',
      bn: 'প্রতিটি প্রাণী থেকে তার বাসস্থান পর্যন্ত দাগ টানো, তারপর নিচের জীবিত বস্তুগুলোতে গোল দাগ দাও।',
    },
  },
  {
    id: 'plant-body-senses-sheet',
    filter: 'science',
    ages: ['6-7', '8'],
    emoji: '🌻',
    pastelBg: 'bg-[#CCFBF1]',
    title: {
      en: 'Parts of a Plant & Five Senses',
      hi: 'पौधे के भाग और पाँच इंद्रियाँ',
      as: 'গছৰ অংশ আৰু পঞ্চইন্দ্ৰিয়',
      bn: 'গাছের বিভিন্ন অংশ ও পঞ্চইন্দ্রিয়',
    },
    description: {
      en: 'Label Flower, Leaf, Stem & Roots on a clear plant diagram and match the 5 senses.',
      hi: 'पौधे के चित्र में फूल, पत्ता, तना और जड़ लिखें और पाँच इंद्रियों का मिलान करें।',
      as: 'গছৰ ছবিত ফুল, পাত, কাণ্ড আৰু শিপা লিখক আৰু পঞ্চইন্দ্ৰিয় মিলাওক।',
      bn: 'গাছের ছবিতে ফুল, পাতা, কাণ্ড ও মূল চিহ্নিত করো এবং পাঁচটি ইন্দ্রিয়ের কাজ মেলাও।',
    },
    subject: { en: 'Science', hi: 'विज्ञान', as: 'বিজ্ঞান', bn: 'বিজ্ঞান' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Use the word bank to label the plant diagram, then match each sense organ to its action.',
      hi: 'शब्द बॉक्स से पौधे के भाग लिखें और नीचे इंद्रियों का मिलान करें।',
      as: 'শব্দ-ভঁৰালৰ পৰা গছৰ অংশবোৰ লিখক আৰু তলত ইন্দ্ৰিয়বোৰ মিলাওক।',
      bn: 'শব্দ-বাক্স দেখে গাছের অংশগুলোর নাম লেখো, তারপর প্রতিটি ইন্দ্রিয়ের সাথে তার কাজ মেলাও।',
    },
  },
  {
    id: 'solar-safety-habits-sheet',
    filter: 'science',
    ages: ['6-7', '8'],
    emoji: '🪐',
    pastelBg: 'bg-[#E0F2FE]',
    title: {
      en: 'Solar System, Road Safety & Good Habits',
      hi: 'सौरमंडल, सड़क सुरक्षा और अच्छी आदतें',
      as: 'সৌৰজগত, পথ সুৰক্ষা আৰু ভাল অভ্যাস',
      bn: 'সৌরজগৎ, পথ নিরাপত্তা ও ভালো অভ্যাস',
    },
    description: {
      en: 'Colour the traffic signal (Red/Yellow/Green), name planets, and tick healthy daily habits.',
      hi: 'ट्रैफ़िक लाइट में रंग भरें, ग्रहों के नाम लिखें और अच्छी आदतों पर सही का निशान लगाएँ।',
      as: 'ট্ৰেফিক লাইটত ৰং দিয়ক, গ্ৰহৰ নাম লিখক আৰু ভাল অভ্যাসত টিক চিহ্ন দিয়ক।',
      bn: 'ট্র্যাফিক সিগন্যালে রং করো (লাল/হলুদ/সবুজ), গ্রহের নাম লেখো ও সুস্থ অভ্যাসে টিক চিহ্ন দাও।',
    },
    subject: { en: 'GK & Science', hi: 'विज्ञान व GK', as: 'বিজ্ঞান আৰু GK', bn: 'বিজ্ঞান ও GK' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Colour the traffic light circles, fill the Solar System clues, and tick every good habit!',
      hi: 'ट्रैफ़िक लाइट रंगें, सौरमंडल के उत्तर लिखें और अच्छी आदतों पर ✓ लगाएँ।',
      as: 'ট্ৰেফিক লাইটত ৰং দি সৌৰজগতৰ উত্তৰ লিখক আৰু ভাল অভ্যাসত ✓ দিয়ক।',
      bn: 'ট্র্যাফিক লাইটের বৃত্তগুলোতে রং করো, সৌরজগতের উত্তর লেখো এবং প্রতিটি ভালো অভ্যাসে ✓ চিহ্ন দাও!',
    },
  },
  // 6 New Upper-Level Multi-Level Worksheets (Ages 6–8) (25–30)
  {
    id: 'multiplication-arrays-sheet',
    filter: 'math',
    ages: ['6-7', '8'],
    level: 'challenge',
    emoji: '✖️',
    pastelBg: 'bg-[#E0F2FE]',
    title: {
      en: 'Multiplication Arrays & Tables',
      hi: 'गुणा सारणी और पहाड़ा अभ्यास',
      as: 'পূৰণ শাৰী আৰু নেওতা অনুশীলন',
      bn: 'গুণের সারি ও নামতা অনুশীলন',
    },
    description: {
      en: 'Count equal rows of picture dots and practise 2× to 12× tables across Starter, Builder & Challenge modes.',
      hi: 'समान पंक्तियों के चित्र गिनकर गुणा समझें और पहाड़ों का स्तर-अनुसार अभ्यास करें।',
      as: 'সমান শাৰীৰ ছবি গণি পূৰণ শিকক আৰু স্তৰ অনুসৰি নেওতা অনুশীলন কৰক।',
      bn: 'সমান সারির ছবি গুনে গুণ শেখো এবং প্রাথমিক, অনুশীলন ও চ্যালেঞ্জ স্তরে ২ থেকে ১২-এর নামতা অভ্যাস করো।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত', bn: 'গণিত' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Count the rows and columns in each array, write the product, then complete the quick table grid below.',
      hi: 'प्रत्येक समूह की पंक्तियाँ गिनकर गुणा लिखें, फिर नीचे पहाड़े पूरे करें।',
      as: 'প্ৰতিটো শাৰী আৰু স্তম্ভ গণি পূৰণফল লিখক, তাৰপাছত তলৰ নেওতা পূৰণ কৰক।',
      bn: 'প্রতিটি ছকের সারি ও স্তম্ভ গুনে গুণফল লেখো, তারপর নিচের নামতার ছকটি সম্পূর্ণ করো।',
    },
    answerHint: {
      en: 'Starter: 6, 8, 6, 10 · Builder: 12, 12, 15, 16 · Challenge: 24, 25, 21, 24.',
      hi: 'शुरुआती: 6, 8, 6, 10 · अभ्यास: 12, 12, 15, 16 · चुनौती: 24, 25, 21, 24।',
      as: 'আৰম্ভণি: ৬, ৮, ৬, ১০ · অভ্যাস: ১২, ১২, ১৫, ১৬ · প্ৰত্যাহ্বান: ২৪, ২৫, ২১, ২৪।',
      bn: 'প্রাথমিক: ৬, ৮, ৬, ১০ · অনুশীলন: ১২, ১২, ১৫, ১৬ · চ্যালেঞ্জ: ২৪, ২৫, ২১, ২৪।',
    },
  },
  {
    id: 'fractions-money-sheet',
    filter: 'math',
    ages: ['6-7', '8'],
    level: 'challenge',
    emoji: '🍕',
    pastelBg: 'bg-[#FEF3C7]',
    title: {
      en: 'Fractions & Indian Rupee Math',
      hi: 'भिन्न (Fractions) और रुपये का हिसाब',
      as: 'ভগ্নাংশ আৰু টকা-পইচাৰ হিচাপ',
      bn: 'ভগ্নাংশ ও ভারতীয় টাকার হিসাব',
    },
    description: {
      en: 'Shade halves, quarters & thirds on visual fraction bars and add Indian Rupee (₹) coins and notes.',
      hi: 'आधा, चौथाई व तिहाई भाग रंगें और भारतीय रुपये (₹) के सिक्के व नोट जोड़ें।',
      as: 'আধা, এক-চতুৰ্থাংশ আৰু এক-তৃতীয়াংশ ৰং দিয়ক আৰু ভাৰতীয় টকা (₹) গণনা কৰক।',
      bn: 'ভগ্নাংশ বারে অর্ধেক, এক-চতুর্থাংশ ও এক-তৃতীয়াংশ রং করো এবং ভারতীয় টাকার (₹) মুদ্রা ও নোট যোগ করো।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত', bn: 'গণিত' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Shade the exact fraction shown on each bar, then calculate every Rupee coin total carefully.',
      hi: 'दिए गए भिन्न के अनुसार खाने रंगें और नीचे हर रुपये का योग लिखें।',
      as: 'প্ৰতিটো ভগ্নাংশ অনুসৰি খণ্ড ৰং দিয়ক আৰু তলৰ টকাৰ যোগফল লিখক।',
      bn: 'প্রতিটি বারে দেখানো সঠিক ভগ্নাংশ অংশ রং করো, তারপর নিচের প্রতিটি টাকার যোগফল যত্ন করে লেখো।',
    },
    answerHint: {
      en: 'Starter sums: ₹10, ₹12, ₹8 · Builder: ₹35, ₹30, ₹27 · Challenge: ₹65, ₹90, ₹60.',
      hi: 'शुरुआती: ₹10, ₹12, ₹8 · अभ्यास: ₹35, ₹30, ₹27 · चुनौती: ₹65, ₹90, ₹60।',
      as: 'আৰম্ভণি: ₹১০, ₹১২, ₹৮ · অভ্যাস: ₹৩৫, ₹৩০, ₹২৭ · প্ৰত্যাহ্বান: ₹৬৫, ₹৯০, ₹৬০।',
      bn: 'প্রাথমিক: ₹১০, ₹১২, ₹৮ · অনুশীলন: ₹৩৫, ₹৩০, ₹২৭ · চ্যালেঞ্জ: ₹৬৫, ₹৯০, ₹৬০।',
    },
  },
  {
    id: 'reading-grammar-sheet',
    filter: 'english',
    ages: ['6-7', '8'],
    level: 'challenge',
    emoji: '📖',
    pastelBg: 'bg-[#EDE9FE]',
    title: {
      en: 'Reading Comprehension & Grammar Sort',
      hi: 'पठन बोध और व्याकरण अभ्यास',
      as: 'পাঠ বুজা আৰু ব্যাকৰণ অনুশীলন',
      bn: 'পাঠ অনুধাবন ও ব্যাকরণ বাছাই',
    },
    description: {
      en: 'Read a cheerful short passage, answer comprehension questions, and sort Nouns, Verbs & Adjectives.',
      hi: 'छोटी कहानी पढ़कर प्रश्नों के उत्तर लिखें और संज्ञा, क्रिया व विशेषण छाँटें।',
      as: 'চুটি গল্পটো পঢ়ি প্ৰশ্নৰ উত্তৰ লিখক আৰু বিশেষ্য, ক্ৰিয়া ও বিশেষণ পৃথক কৰক।',
      bn: 'ছোট গল্প পড়ে প্রশ্নের উত্তর লেখো এবং বিশেষ্য, ক্রিয়া ও বিশেষণ আলাদা করে সাজাও।',
    },
    subject: { en: 'English', hi: 'अंग्रेज़ी', as: 'ইংৰাজী', bn: 'ইংরেজি' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Read the short story aloud twice, write neat answers, then sort every word into the right grammar box.',
      hi: 'कहानी को दो बार ध्यान से पढ़ें, उत्तर लिखें और नीचे शब्दों को सही बॉक्स में रखें।',
      as: 'গল্পটো দুবাৰ পঢ়ি উত্তৰ লিখক আৰু তলৰ শব্দবোৰ সঠিক ব্যাকৰণৰ বাকচত লিখক।',
      bn: 'ছোট গল্পটি দুবার জোরে পড়ো, সুন্দর করে উত্তর লেখো এবং প্রতিটি শব্দ সঠিক ব্যাকরণের বাক্সে বসাও।',
    },
    answerHint: {
      en: 'Nouns: Garden, Butterfly, Notebook · Verbs: Jump, Draw, Smile · Adjectives: Happy, Yellow.',
      hi: 'संज्ञा: Garden, Butterfly, Notebook · क्रिया: Jump, Draw, Smile · विशेषण: Happy, Yellow।',
      as: 'বিশেষ্য: Garden, Butterfly, Notebook · ক্ৰিয়া: Jump, Draw, Smile · বিশেষণ: Happy, Yellow।',
      bn: 'বিশেষ্য: Garden, Butterfly, Notebook · ক্রিয়া: Jump, Draw, Smile · বিশেষণ: Happy, Yellow।',
    },
  },
  {
    id: 'trilingual-sentences-sheet',
    filter: 'english',
    ages: ['6-7', '8'],
    level: 'builder',
    emoji: '✍️',
    pastelBg: 'bg-[#FFEDD5]',
    title: {
      en: 'Trilingual Sentence Writing (EN · HI · AS)',
      hi: 'त्रिभाषी वाक्य लेखन (EN · HI · AS)',
      as: 'ত্ৰিভাষিক বাক্য লিখন (EN · HI · AS)',
      bn: 'বহুভাষিক বাক্য লিখন (EN · HI · AS)',
    },
    description: {
      en: 'Read and copy four warm everyday sentences across English, Hindi, and Assamese on neat ruled lines.',
      hi: 'अंग्रेज़ी, हिंदी और असमिया में चार सुंदर दैनिक वाक्य पढ़ें और साफ़ लिखावट में लिखें।',
      as: 'ইংৰাজী, হিন্দী আৰু অসমীয়াত চাৰিটা ধুনীয়া দৈনন্দিন বাক্য পঢ়ি ৰেখাত লিখক।',
      bn: 'ইংরেজি, হিন্দি ও অসমীয়ায় চারটি সুন্দর প্রতিদিনের বাক্য পড়ো এবং রুলটানা লাইনে সুন্দর হাতে লেখো।',
    },
    subject: { en: 'Languages', hi: 'भाषाएँ', as: 'ভাষা', bn: 'ভাষা' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Read each sentence aloud in English, Hindi, and Assamese, then copy it neatly with proper punctuation.',
      hi: 'हर वाक्य को तीनों भाषाओं में पढ़ें और नीचे दी गई रेखाओं पर सुंदर अक्षरों में लिखें।',
      as: 'প্ৰতিটো বাক্য তিনিওটা ভাষাত পঢ়ি তলৰ ৰেখাত ধুনীয়াকৈ লিখক।',
      bn: 'প্রতিটি বাক্য জোরে পড়ো এবং সঠিক যতিচিহ্নসহ নিচের লাইনগুলোতে পরিষ্কার করে লেখো।',
    },
    answerHint: {
      en: 'Check for capital letters & full stops (.) in English, and पूर्ण विराम (।) in Hindi & Assamese.',
      hi: 'अंग्रेज़ी में बड़े अक्षर व (.) और हिंदी/असमिया में पूर्ण विराम (।) ज़रूर जाँचें।',
      as: 'ইংৰাজীত বৰফলা আখৰ ও (.) আৰু অসমীয়া/হিন্দীত দাঁড়ি (।) ব্যৱহাৰ হৈছে নে চাওক।',
      bn: 'ইংরেজিতে বড় হাতের অক্ষর ও ফুল-স্টপ (.) এবং হিন্দি/অসমীয়ায় দাঁড়ি (।) ঠিক আছে কিনা দেখে নাও।',
    },
  },
  {
    id: 'logic-coding-grid-sheet',
    filter: 'puzzles',
    ages: ['6-7', '8'],
    level: 'challenge',
    emoji: '🧭',
    pastelBg: 'bg-[#FCE7F3]',
    title: {
      en: 'Arrow Coding Grid & Logic Riddles',
      hi: 'तीर कोडिंग ग्रिड और तर्क पहेलियाँ',
      as: 'কাঁড় কোডিং গ্ৰিড আৰু যুক্তি সাঁথৰ',
      bn: 'তীর কোডিং গ্রিড ও যুক্তির ধাঁধা',
    },
    description: {
      en: 'Write step-by-step arrow directions (↑ ↓ ← →) to guide the owl safely home plus 3 number logic riddles.',
      hi: 'तीर के निशानों (↑ ↓ ← →) से उल्लू को घर पहुँचाएँ और नीचे की तर्क पहेलियाँ हल करें।',
      as: 'কাঁড় চিহ্ন (↑ ↓ ← →) লিখি ফেঁচাটোক ঘৰলৈ পথ দেখুৱাওক আৰু ৩টা যুক্তি সাঁথৰ সমাধান কৰক।',
      bn: 'ধাপে ধাপে তীর চিহ্ন (↑ ↓ ← →) লিখে পেঁচাটিকে নিরাপদে বাড়ি পৌঁছাও এবং ৩টি যুক্তির ধাঁধা সমাধান করো।',
    },
    subject: { en: 'Puzzles', hi: 'पहेलियाँ', as: 'সাঁথৰ', bn: 'ধাঁধা' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Trace a rock-free path from 🦉 to 🏡, write one arrow per box, then solve the 3 logic riddles below.',
      hi: 'चट्टानों से बचते हुए 🦉 से 🏡 तक रास्ता चुनें, हर बॉक्स में एक तीर लिखें और पहेलियाँ हल करें।',
      as: 'শিল এৰি 🦉-ৰ পৰা 🏡-লৈ পথ বাছনি কৰি প্ৰতিটো বাকচত কাঁড় লিখক আৰু সাঁথৰ সমাধান কৰক।',
      bn: 'পাথর এড়িয়ে 🦉 থেকে 🏡 পর্যন্ত পথ আঁকো, প্রতিটি বাক্সে একটি তীর লেখো এবং নিচের ৩টি ধাঁধা সমাধান করো।',
    },
    answerHint: {
      en: 'Sample path: → → ↓ ↓ ↓ → → ↓ · Riddles: 1) 32, 2) 🍌 = 3, 3) 11 children.',
      hi: 'एक सही रास्ता: → → ↓ ↓ ↓ → → ↓ · पहेलियाँ: 1) 32, 2) 🍌 = 3, 3) 11 बच्चे।',
      as: 'সঠিক পথ: → → ↓ ↓ ↓ → → ↓ · সাঁথৰ: ১) ৩২, ২) 🍌 = ৩, ৩) ১১ জন শিশু।',
      bn: 'নমুনা পথ: → → ↓ ↓ ↓ → → ↓ · ধাঁধা: ১) ৩২, ২) 🍌 = ৩, ৩) ১১ জন শিশু।',
    },
  },
  {
    id: 'water-cycle-ecosystems-sheet',
    filter: 'science',
    ages: ['6-7', '8'],
    level: 'challenge',
    emoji: '💧',
    pastelBg: 'bg-[#CCFBF1]',
    title: {
      en: 'Water Cycle & Nature Food Chains',
      hi: 'जल चक्र और प्रकृति की खाद्य श्रृंखला',
      as: 'জলচক্ৰ আৰু প্ৰকৃতিৰ খাদ্য-শৃংখল',
      bn: 'জলচক্র ও প্রকৃতির খাদ্যশৃঙ্খল',
    },
    description: {
      en: 'Label all 4 stages of the Water Cycle, complete two animal food chains, and write water-saving habits.',
      hi: 'जल चक्र के 4 चरण लिखें, खाद्य श्रृंखला पूरी करें और पानी बचाने के उपाय लिखें।',
      as: 'জলচক্ৰৰ ৪টা স্তৰ লিখক, খাদ্য-শৃংখল সম্পূৰ্ণ কৰক আৰু পানী সঞ্চয়ৰ উপায় লিখক।',
      bn: 'জলচক্রের ৪টি ধাপ চিহ্নিত করো, দুটি প্রাণীর খাদ্যশৃঙ্খল সম্পূর্ণ করো এবং জল বাঁচানোর ভালো অভ্যাস লেখো।',
    },
    subject: { en: 'Science', hi: 'विज्ञान', as: 'বিজ্ঞান', bn: 'বিজ্ঞান' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Use the word bank to label the 4 Water Cycle stages, then finish both food chains below.',
      hi: 'शब्द बॉक्स से जल चक्र के चारों नाम लिखें और नीचे खाद्य श्रृंखला पूरी करें।',
      as: 'শব্দ-ভঁৰালৰ সহায়ত জলচক্ৰৰ ৪টা স্তৰ লিখক আৰু তলৰ খাদ্য-শৃংখল পূৰণ কৰক।',
      bn: 'শব্দ-বাক্স দেখে জলচক্রের ৪টি ধাপের নাম লেখো, তারপর নিচের দুটি খাদ্যশৃঙ্খল পূরণ করো।',
    },
    answerHint: {
      en: 'Stages: 1. Evaporation, 2. Condensation, 3. Precipitation, 4. Collection · Food Chains: Fox, Owl.',
      hi: 'चरण: Evaporation, Condensation, Precipitation, Collection · खाद्य श्रृंखला: Fox, Owl।',
      as: 'স্তৰ: Evaporation, Condensation, Precipitation, Collection · খাদ্য-শৃংখল: Fox, Owl।',
      bn: 'ধাপসমূহ: ১. Evaporation (বাষ্পীভবন), ২. Condensation (ঘনীভবন), ৩. Precipitation (বৃষ্টিপাত), ৪. Collection (সংগ্রহ) · খাদ্যশৃঙ্খল: Fox, Owl।',
    },
  },
];

export const WORKSHEETS_CATALOG: WorksheetCatalogItem[] = RAW_WORKSHEETS_CATALOG.map((item) => ({
  ...item,
  level: item.level ?? WORKSHEET_DEFAULT_LEVELS[item.id],
}));

export function getWorksheetById(id: WorksheetId): WorksheetCatalogItem {
  return WORKSHEETS_CATALOG.find((w) => w.id === id) ?? WORKSHEETS_CATALOG[0];
}

export function filterWorksheets(params: {
  filter?: WorksheetFilterCategory;
  age?: AgeBand | 'all';
  level?: WorksheetLevel | 'all';
}): WorksheetCatalogItem[] {
  return WORKSHEETS_CATALOG.filter((item) => {
    if (params.filter && params.filter !== 'all' && item.filter !== params.filter) {
      return false;
    }
    if (params.age && params.age !== 'all' && !item.ages.includes(params.age)) {
      return false;
    }
    if (params.level && params.level !== 'all' && item.level !== params.level) {
      return false;
    }
    return true;
  });
}

export interface LevelBonusTask {
  heading: string;
  prompt: string;
  skillGoal: string;
}

export function getLevelBonusTask(
  sheet: WorksheetCatalogItem,
  level: WorksheetLevel,
  language: Language
): LevelBonusTask {
  const sheetTitle = tText(sheet.title, language);
  const sheetSubject = tText(sheet.subject, language);
  if (level === 'starter') {
    return {
      heading:
        language === 'hi'
          ? 'स्तर 1 बोनस (शुरुआती अभ्यास)'
          : language === 'as'
          ? 'স্তৰ ১ বোনাছ (আৰম্ভণি অভ্যাস)'
          : language === 'bn'
          ? 'স্তর ১ বোনাস (প্রাথমিক অনুশীলন)'
          : 'Level 1 Starter Bonus',
      prompt:
        language === 'hi'
          ? `“${sheetTitle}” से अपनी पसंद का एक उदाहरण चुनें, उसे ज़ोर से बोलें और नीचे एक सुंदर चित्र या अक्षर बनाएँ।`
          : language === 'as'
          ? `“${sheetTitle}” ৰ পৰা নিজৰ প্ৰিয় এটা অংশ বাছনি কৰি ডাঙৰকৈ কওক আৰু তলত আঁকক বা লিখক।`
          : language === 'bn'
          ? `“${sheetTitle}” থেকে তোমার প্রিয় একটি উদাহরণ বেছে নাও, জোরে পড়ো এবং নিচে লেখো বা আঁকো।`
          : `Pick your favourite item from "${sheetTitle}", say it aloud clearly, and copy or draw it once below.`,
      skillGoal:
        language === 'hi'
          ? 'आत्मविश्वास, पहचान और पेंसिल नियंत्रण'
          : language === 'as'
          ? 'আত্মবিশ্বাস, চিনাক্তকৰণ আৰু পেঞ্চিল ধৰাৰ অভ্যাস'
          : language === 'bn'
          ? 'আত্মবিশ্বাস, চেনা এবং সুন্দর হাতের লেখা'
          : 'Foundational recognition, calm focus, and pencil control',
    };
  }

  if (level === 'builder') {
    return {
      heading:
        language === 'hi'
          ? 'स्तर 2 बोनस (अभ्यास विस्तार)'
          : language === 'as'
          ? 'স্তৰ ২ বোনাছ (অভ্যাস বঢ়াওক)'
          : language === 'bn'
          ? 'স্তর ২ বোনাস (অনুশীলন বাড়াও)'
          : 'Level 2 Builder Bonus',
      prompt:
        language === 'hi'
          ? `इस शीट के विषय (${sheetSubject}) पर आधारित दो नए उदाहरण या सवाल स्वयं नीचे लिखें।`
          : language === 'as'
          ? `এই পাতখনৰ বিষয় (${sheetSubject}) অনুসৰি নিজে দুটা নতুন উদাহৰণ বা প্ৰশ্ন তলত লিখক।`
          : language === 'bn'
          ? `এই ওয়ার্কশিটের বিষয় (${sheetSubject}) নিয়ে নিজে আরও দুটি নতুন উদাহরণ নিচে লেখো।`
          : `Create two extra examples of your own for "${sheetTitle}" and explain one aloud to a family member.`,
      skillGoal:
        language === 'hi'
          ? 'स्वतंत्र अभ्यास और अवधारणा की समझ'
          : language === 'as'
          ? 'স্বাধীন অনুশীলন আৰু বিষয়ৰ স্পষ্ট ধাৰণা'
          : language === 'bn'
          ? 'স্বাধীন অনুশীলন এবং স্পষ্ট ধারণা'
          : 'Independent recall, neat writing, and explaining ideas aloud',
    };
  }

  return {
    heading:
      language === 'hi'
        ? 'स्तर 3 चुनौती (मास्टर टास्क)'
        : language === 'as'
        ? 'স্তৰ ৩ প্ৰত্যাহ্বান (মাষ্টাৰ কাৰ্য)'
        : language === 'bn'
        ? 'স্তর ৩ চ্যালেঞ্জ (মাস্টার কাজ)'
        : 'Level 3 Challenge Extension',
    prompt:
      language === 'hi'
        ? `इस शीट से एक छोटा मिनी-क्विज़ (2 सवाल) बनाएँ और अपने माता-पिता या दोस्त से पूछें!`
        : language === 'as'
        ? `এই পাতখনৰ পৰা নিজে ২টা প্ৰশ্নৰ এটা সৰু কুইজ বনাওক আৰু অভিভাৱক বা বন্ধুক সুধক!`
        : language === 'bn'
        ? `এই পাতা থেকে নিজে ২টি প্রশ্নের একটি ছোট কুইজ বানাও এবং মা-বাবা বা বন্ধুকে জিজ্ঞাসা করো!`
        : `Design a 2-question mini quiz based on "${sheetTitle}", write the answers on the back, and test a parent or sibling!`,
    skillGoal:
      language === 'hi'
        ? 'उच्च सोच, समस्या-समाधान और रचनात्मक अभ्यास'
        : language === 'as'
        ? 'উচ্চ চিন্তন, সমস্যা সমাধান আৰু সৃজনশীলতা'
        : language === 'bn'
        ? 'যুক্তি, সমস্যা সমাধান এবং সৃজনশীল চিন্তা'
        : 'Higher-order reasoning, multi-step problem solving, and teaching back',
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildDownloadableWorksheetHtml(
  sheet: WorksheetCatalogItem,
  level: WorksheetLevel,
  language: Language
): string {
  const bonus = getLevelBonusTask(sheet, level, language);
  const levelLabel = tText(WORKSHEET_LEVEL_META[level].label, language);
  const answerBlock = sheet.answerHint
    ? `<div class="box"><h3>Parent Answer Key</h3><p>${escapeHtml(tText(sheet.answerHint, language))}</p></div>`
    : '';

  return `<!DOCTYPE html>
<html lang="${escapeHtml(language)}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(tText(sheet.title, language))} — LittleSteps Learning</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; color: #0f172a; max-width: 780px; margin: 24px auto; padding: 24px; line-height: 1.55; }
  header { border-bottom: 2px solid #cbd5e1; padding-bottom: 14px; margin-bottom: 20px; display: flex; justify-content: space-between; gap: 16px; }
  h1 { margin: 4px 0; font-size: 24px; }
  .pill { display: inline-block; border: 1px solid #94a3b8; border-radius: 999px; padding: 2px 10px; font-size: 12px; font-weight: 700; }
  .box { border: 1.5px dashed #94a3b8; border-radius: 12px; padding: 14px 16px; margin: 16px 0; background: #fffdf8; }
  .lines { margin: 18px 0; }
  .line { border-bottom: 1px dashed #94a3b8; height: 34px; }
  footer { margin-top: 28px; border-top: 1px solid #cbd5e1; padding-top: 10px; font-size: 12px; color: #64748b; display: flex; justify-content: space-between; }
  @media print { body { margin: 0; padding: 12px; } }
</style>
</head>
<body>
  <header>
    <div>
      <div style="font-size:12px;font-weight:700;color:#475569;">LittleSteps Learning · ${escapeHtml(tText(sheet.subject, language))} · ${escapeHtml(tText(sheet.ageRange, language))}</div>
      <h1>${escapeHtml(sheet.emoji)} ${escapeHtml(tText(sheet.title, language))}</h1>
      <span class="pill">${escapeHtml(levelLabel)}</span>
    </div>
    <div style="font-size:13px;font-weight:600;min-width:190px;text-align:right;">
      <div>Name: ____________________</div>
      <div style="margin-top:8px;">Date: _____________________</div>
    </div>
  </header>

  <div class="box">
    <strong>Instructions:</strong> ${escapeHtml(tText(sheet.sheetInstruction, language))}
  </div>

  <p>${escapeHtml(tText(sheet.description, language))}</p>

  <div class="lines">
    <div class="line"></div>
    <div class="line"></div>
    <div class="line"></div>
    <div class="line"></div>
    <div class="line"></div>
    <div class="line"></div>
  </div>

  <div class="box">
    <h3 style="margin:0 0 6px;">⭐ ${escapeHtml(bonus.heading)}</h3>
    <p style="margin:0 0 10px;">${escapeHtml(bonus.prompt)}</p>
    <div class="line"></div>
    <div class="line"></div>
  </div>

  ${answerBlock}

  <footer>
    <span>LittleSteps Learning — Free Printable Multi-Level Worksheet</span>
    <span>Skill Focus: ${escapeHtml(bonus.skillGoal)}</span>
  </footer>
</body>
</html>`;
}

