import {
  AgeBand,
  LocalizedText,
  WorksheetFilterCategory,
  WorksheetId,
} from '../types/learning';

export interface WorksheetCatalogItem {
  id: WorksheetId;
  filter: Exclude<WorksheetFilterCategory, 'all'>;
  ages: AgeBand[];
  emoji: string;
  pastelBg: string;
  isExisting?: boolean;
  title: LocalizedText;
  description: LocalizedText;
  subject: LocalizedText;
  ageRange: LocalizedText;
  sheetInstruction: LocalizedText;
}

const AGE_4_5: LocalizedText = { en: 'Ages 4–5', hi: '4–5 वर्ष', as: '৪–৫ বছৰ' };
const AGE_4_7: LocalizedText = { en: 'Ages 4–7', hi: '4–7 वर्ष', as: '৪–৭ বছৰ' };
const AGE_6_7: LocalizedText = { en: 'Ages 6–7', hi: '6–7 वर्ष', as: '৬–৭ বছৰ' };
const AGE_6_8: LocalizedText = { en: 'Ages 6–8', hi: '6–8 वर्ष', as: '৬–৮ বছৰ' };
const AGE_4_8: LocalizedText = { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ' };

export const WORKSHEETS_CATALOG: WorksheetCatalogItem[] = [
  // Existing 6 printable worksheets (preserved)
  {
    id: 'number-tracing',
    filter: 'math',
    ages: ['4-5'],
    emoji: '✏️',
    pastelBg: 'bg-[#FEF3C7]',
    isExisting: true,
    title: { en: 'Number Tracing (1 to 10)', hi: 'संख्या लेखन (1 से 10)', as: 'সংখ্যা লিখন (১ ৰ পৰা ১০)' },
    description: {
      en: 'Trace dotted numerals 1 to 10 with wide pencil practice lines.',
      hi: '1 से 10 तक की संख्याओं को बिंदु रेखाओं पर लिखने का अभ्यास।',
      as: '১ৰ পৰা ১০লৈ বিন্দুৰেখাৰ ওপৰত সংখ্যা লিখাৰ অনুশীলন।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Trace each dotted number slowly, then write it once on the blank line.',
      hi: 'प्रत्येक बिंदु संख्या पर पेंसिल चलाएँ, फिर खाली रेखा पर स्वयं लिखें।',
      as: 'প্ৰতিটো বিন্দু সংখ্যাৰ ওপৰত পেঞ্চিল চলাই খালী ৰেখাত নিজে লিখক।',
    },
  },
  {
    id: 'alphabet-tracing',
    filter: 'english',
    ages: ['4-5'],
    emoji: '🔤',
    pastelBg: 'bg-[#EDE9FE]',
    isExisting: true,
    title: { en: 'Alphabet Tracing (A to H)', hi: 'अंग्रेज़ी अक्षर लेखन (A से H)', as: 'ইংৰাজী আখৰ লিখন (A–H)' },
    description: {
      en: 'Uppercase and lowercase A–H tracing lines with picture words.',
      hi: 'चित्र शब्दों के साथ बड़े और छोटे A–H अक्षरों का लेखन अभ्यास।',
      as: 'ছবি-শব্দৰ সৈতে বৰফলা আৰু সৰুফলা A–H লিখাৰ অনুশীলন।',
    },
    subject: { en: 'English', hi: 'अंग्रेज़ी', as: 'ইংৰাজী' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Say each letter and picture aloud, trace both guides, then write on the line.',
      hi: 'प्रत्येक अक्षर और चित्र बोलें, ट्रेस करें और खाली स्थान पर लिखें।',
      as: 'প্ৰতিটো আখৰ উচ্চাৰণ কৰি ওপৰেৰে লিখক আৰু খালী ঠাইত অনুশীলন কৰক।',
    },
  },
  {
    id: 'counting-objects',
    filter: 'math',
    ages: ['4-5'],
    emoji: '🍎',
    pastelBg: 'bg-[#FFE4E6]',
    isExisting: true,
    title: { en: 'Count & Write Objects', hi: 'वस्तुएँ गिनें और लिखें', as: 'বস্তু গণনা কৰি লিখা' },
    description: {
      en: 'Count friendly apples, stars, ducks, and suns and write the total.',
      hi: 'सेब, तारे, बत्तख और सूरज गिनकर बॉक्स में संख्या लिखें।',
      as: 'আপেল, তৰা, হাঁহ আৰু বেলি গণনা কৰি বাকচত সংখ্যা লিখক।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Point to each picture as you count, then write the total inside the box.',
      hi: 'उंगली रखकर हर चित्र गिनें और बॉक्स में कुल संख्या लिखें।',
      as: 'প্ৰতিখন ছবিত আঙুলি থৈ গণনা কৰক আৰু বাকচত মুঠ সংখ্যা লিখক।',
    },
  },
  {
    id: 'basic-addition',
    filter: 'math',
    ages: ['4-5', '6-7'],
    emoji: '➕',
    pastelBg: 'bg-[#E0F2FE]',
    isExisting: true,
    title: { en: 'Picture Addition Practice', hi: 'चित्र जोड़ अभ्यास', as: 'ছবিৰে যোগ অনুশীলন' },
    description: {
      en: 'Visual picture groups that make early addition clear and enjoyable.',
      hi: 'चित्र समूहों की मदद से आसान जोड़ सीखें और हल करें।',
      as: 'ছবিৰ গোট গণনা কৰি সহজ যোগ শিকক আৰু লিখক।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত' },
    ageRange: AGE_4_7,
    sheetInstruction: {
      en: 'Count both picture groups together and write the sum in the box.',
      hi: 'दोनों समूहों के चित्र मिलाकर गिनें और बॉक्स में जोड़ लिखें।',
      as: 'দুয়োটা গোটৰ ছবি একেলগে গণি বাকচত যোগফল লিখক।',
    },
  },
  {
    id: 'shape-matching',
    filter: 'visual',
    ages: ['4-5', '6-7'],
    emoji: '⭐',
    pastelBg: 'bg-[#DCFCE7]',
    isExisting: true,
    title: { en: 'Shape Matching Sheet', hi: 'आकार मिलान शीट', as: 'আকৃতি মিলোৱা পাত' },
    description: {
      en: 'Draw pencil lines connecting each geometric shape to its name.',
      hi: 'प्रत्येक आकार को उसके सही नाम से रेखा खींचकर मिलाएँ।',
      as: 'প্ৰতিটো আকৃতিক তাৰ শুদ্ধ নামৰ সৈতে আঁক টানি মিলাওক।',
    },
    subject: { en: 'Visual', hi: 'दृश्य', as: 'দৃশ্য' },
    ageRange: AGE_4_7,
    sheetInstruction: {
      en: 'Draw a neat line from each shape dot on the left to its matching name on the right.',
      hi: 'बाईं ओर के आकार को दाईं ओर उसके सही नाम से मिलाएँ।',
      as: 'বাওঁফালৰ আকৃতিবোৰক সোঁফালৰ শুদ্ধ নামৰ সৈতে মিলাওক।',
    },
  },
  {
    id: 'vocabulary-practice',
    filter: 'english',
    ages: ['4-5', '6-7', '8'],
    emoji: '📚',
    pastelBg: 'bg-[#FFEDD5]',
    isExisting: true,
    title: { en: 'Trilingual Word Practice (EN · HI · AS)', hi: 'त्रिभाषी शब्द अभ्यास (EN · HI · AS)', as: 'ত্ৰিভাষিক শব্দ অনুশীলন (EN · HI · AS)' },
    description: {
      en: 'Read and copy six cheerful everyday words across English, Hindi, and Assamese.',
      hi: 'अंग्रेज़ी, हिंदी और असमिया में छह परिचित शब्दों को पढ़ें और लिखें।',
      as: 'ইংৰাজী, হিন্দী আৰু অসমীয়াত ছয়টা চিনাকি শব্দ পঢ়ি লিখাৰ অনুশীলন।',
    },
    subject: { en: 'Languages', hi: 'भाषाएँ', as: 'ভাষা' },
    ageRange: AGE_4_8,
    sheetInstruction: {
      en: 'Read each word aloud in your preferred language, then write it twice on the lines.',
      hi: 'प्रत्येक शब्द ज़ोर से पढ़ें और नीचे दी गई रेखाओं पर दो बार लिखें।',
      as: 'প্ৰতিটো শব্দ ডাঙৰকৈ পঢ়ি তলৰ ৰেখাত দুবাৰকৈ লিখক।',
    },
  },

  // 18 New Printable Worksheets (7–24)
  {
    id: 'alphabet-tracing-i-z',
    filter: 'english',
    ages: ['4-5'],
    emoji: '🦓',
    pastelBg: 'bg-[#EDE9FE]',
    title: { en: 'Alphabet Tracing (I to Z)', hi: 'अंग्रेज़ी अक्षर लेखन (I से Z)', as: 'ইংৰাজী আখৰ লিখন (I–Z)' },
    description: {
      en: 'Complete the English alphabet with dotted tracing guides from Ii to Zz.',
      hi: 'I से Z तक बड़े और छोटे अंग्रेज़ी अक्षरों का पूरा लेखन अभ्यास।',
      as: 'Ii-ৰ পৰা Zz-লৈ সম্পূৰ্ণ ইংৰাজী আখৰ লিখাৰ অনুশীলন।',
    },
    subject: { en: 'English', hi: 'अंग्रेज़ी', as: 'ইংৰাজী' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Trace each uppercase and lowercase letter from I to Z neatly.',
      hi: 'I से Z तक हर बड़े और छोटे अक्षर पर पेंसिल चलाएँ।',
      as: 'I-ৰ পৰা Z-লৈ প্ৰতিটো বৰফলা আৰু সৰুফলা আখৰ ধুনীয়াকৈ লিখক।',
    },
  },
  {
    id: 'phonics-beginning-sheet',
    filter: 'english',
    ages: ['4-5', '6-7'],
    emoji: '🔊',
    pastelBg: 'bg-[#E0F2FE]',
    title: { en: 'Phonics Beginning Sounds & Rhymes', hi: 'फ़ोनिक्स ध्वनि और तुकबंदी', as: 'ইংৰাজী ধ্বনি আৰু ছন্দ পাত' },
    description: {
      en: 'Circle the beginning sound for picture words and match rhyming pairs.',
      hi: 'चित्रों का शुरुआती अक्षर चुनें और तुकबंदी वाले शब्दों को मिलाएँ।',
      as: 'ছবিৰ আৰম্ভণিৰ আখৰ গোল কৰক আৰু ছন্দ মিলা শব্দ মিলাওক।',
    },
    subject: { en: 'English', hi: 'अंग्रेज़ी', as: 'ইংৰাজী' },
    ageRange: AGE_4_7,
    sheetInstruction: {
      en: 'Circle the first letter of each picture, then draw lines between rhyming words.',
      hi: 'हर चित्र के पहले अक्षर पर गोला लगाएँ और तुकबंदी शब्द मिलाएँ।',
      as: 'প্ৰতিখন ছবিৰ প্ৰথম আখৰত বৃত্ত আঁকক আৰু ছন্দ মিলা শব্দ যোৰা লগাওক।',
    },
  },
  {
    id: 'cvc-word-writing',
    filter: 'english',
    ages: ['6-7'],
    emoji: '📝',
    pastelBg: 'bg-[#FEF3C7]',
    title: { en: 'Short Words Read, Spell & Write', hi: 'छोटे अंग्रेज़ी शब्द पढ़ें व लिखें', as: 'চুটি ইংৰাজী শব্দ পঢ়া আৰু লিখা' },
    description: {
      en: 'Read CVC picture words (CAT, SUN, BUS, DOG, PEN, HAT), fill missing vowels, and write.',
      hi: 'आसान तीन-अक्षर वाले अंग्रेज़ी शब्द पढ़ें, छूटा स्वर भरें और लिखें।',
      as: 'সহজ ইংৰাজী শব্দ পঢ়ি খালী আখৰ পূৰণ কৰি লিখাৰ অনুশীলন।',
    },
    subject: { en: 'English', hi: 'अंग्रेज़ी', as: 'ইংৰাজী' },
    ageRange: AGE_6_7,
    sheetInstruction: {
      en: 'Fill the missing middle letter for each picture, then write the full word on the line.',
      hi: 'हर चित्र का बीच वाला अक्षर भरें और पूरा शब्द नीचे लिखें।',
      as: 'মাজৰ খালী আখৰটো পূৰাই তলৰ ৰেখাত সম্পূৰ্ণ শব্দটো লিখক।',
    },
  },
  {
    id: 'hindi-swar-tracing',
    filter: 'hindi',
    ages: ['4-5'],
    emoji: 'अ',
    pastelBg: 'bg-[#FFEDD5]',
    title: { en: 'Hindi Swar Tracing (अ से अः)', hi: 'हिन्दी स्वर लेखन (अ से अः)', as: 'হিন্দী স্বৰ লিখন (अ–अः)' },
    description: {
      en: 'All 13 Hindi vowels (अ to अः) with picture cues and dotted tracing guides.',
      hi: 'सभी 13 हिंदी स्वर (अ से अः) चित्र और बिंदु रेखाओं के साथ।',
      as: 'সকলো ১৩টা হিন্দী স্বৰবৰ্ণ ছবি আৰু বিন্দুৰেখাৰ সৈতে অনুশীলন।',
    },
    subject: { en: 'Hindi', hi: 'हिंदी', as: 'হিন্দী' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Trace every Hindi vowel from अ to अः and practise writing it on the blank line.',
      hi: 'अ से अः तक प्रत्येक स्वर को ट्रेस करें और खाली रेखा पर लिखें।',
      as: 'अ-ৰ পৰা अः-লৈ প্ৰতিটো স্বৰবৰ্ণ ট্ৰেছ কৰি খালী ৰেখাত লিখক।',
    },
  },
  {
    id: 'hindi-vyanjan-tracing',
    filter: 'hindi',
    ages: ['6-7'],
    emoji: 'क',
    pastelBg: 'bg-[#FFE4E6]',
    title: { en: 'Hindi Vyanjan & Matra Practice', hi: 'हिन्दी व्यंजन व मात्रा अभ्यास', as: 'হিন্দী ব্যঞ্জন আৰু মাত্ৰা অনুশীলন' },
    description: {
      en: 'Practise key Hindi consonants (क–म) and matra word-building (ा, ि, ी, ु, ू, े, ो).',
      hi: 'मुख्य हिंदी व्यंजनों का लेखन और मात्रा जोड़कर शब्द बनाने का अभ्यास।',
      as: 'হিন্দী ব্যঞ্জনবৰ্ণ লিখা আৰু মাত্ৰা যোগ দি শব্দ গঢ়াৰ অনুশীলন।',
    },
    subject: { en: 'Hindi', hi: 'हिंदी', as: 'হিন্দী' },
    ageRange: AGE_6_7,
    sheetInstruction: {
      en: 'Trace the consonants, then join each consonant with its मात्रा to write the new syllable.',
      hi: 'व्यंजन ट्रेस करें, फिर मात्रा मिलाकर नया अक्षर और शब्द लिखें।',
      as: 'ব্যঞ্জনবৰ্ণ লিখক আৰু মাত্ৰা যোগ কৰি নতুন শব্দ লিখক।',
    },
  },
  {
    id: 'assamese-swaraborna-tracing',
    filter: 'assamese',
    ages: ['4-5'],
    emoji: 'অ',
    pastelBg: 'bg-[#DCFCE7]',
    title: { en: 'Assamese Swaraborna Tracing (অ–ঔ)', hi: 'असमिया স্বৰবৰ্ণ लेखन (অ–ঔ)', as: 'অসমীয়া স্বৰবৰ্ণ লিখন (অ–ঔ)' },
    description: {
      en: 'All 11 Assamese vowels (অ to ঔ) with illustrated words and wide tracing lines.',
      hi: 'सभी 11 असमिया स्वर (অ से ঔ) चित्र और लेखन रेखाओं के साथ।',
      as: 'সকলো ১১টা অসমীয়া স্বৰবৰ্ণ (অ–ঔ) ছবি আৰু বিন্দুৰেখাৰ সৈতে লিখা অনুশীলন।',
    },
    subject: { en: 'Assamese', hi: 'असमिया', as: 'অসমীয়া' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Trace each Assamese vowel from অ to ঔ carefully, then copy it on the blank line.',
      hi: 'অ से ঔ तक प्रत्येक असमिया स्वर को ट्रेस करें और आगे लिखें।',
      as: 'অ-ৰ পৰা ঔ-লৈ প্ৰতিটো স্বৰবৰ্ণ ধুনীয়াকৈ ট্ৰেছ কৰি খালী ৰেখাত লিখক।',
    },
  },
  {
    id: 'assamese-byanjan-tracing',
    filter: 'assamese',
    ages: ['6-7'],
    emoji: 'ক',
    pastelBg: 'bg-[#CCFBF1]',
    title: { en: 'Assamese Byanjanborna & Swaracihna', hi: 'असमिया ব্যঞ্জনবৰ্ণ व স্বৰচিহ্ন', as: 'অসমীয়া ব্যঞ্জনবৰ্ণ আৰু স্বৰচিহ্ন' },
    description: {
      en: 'Trace core Assamese consonants (incl. ৰ, ৱ) and practise joining স্বৰচিহ্ন signs.',
      hi: 'असमिया व्यंजन (ৰ, ৱ सहित) और স্বৰচিহ্ন जोड़कर शब्द लिखने का अभ्यास।',
      as: 'অসমীয়া ব্যঞ্জনবৰ্ণ (ৰ, ৱ সহ) লিখা আৰু স্বৰচিহ্ন যোগ কৰাৰ অনুশীলন।',
    },
    subject: { en: 'Assamese', hi: 'असमिया', as: 'অসমীয়া' },
    ageRange: AGE_6_7,
    sheetInstruction: {
      en: 'Trace each consonant, then combine the consonant and স্বৰচিহ্ন to write the word.',
      hi: 'व्यंजन ट्रेस करें और স্বৰচিহ্ন जोड़कर शब्द लिखें।',
      as: 'ব্যঞ্জনবৰ্ণবোৰ লিখক আৰু স্বৰচিহ্ন যোগ দি শব্দ গঠন কৰক।',
    },
  },
  {
    id: 'number-tracing-11-20',
    filter: 'math',
    ages: ['4-5'],
    emoji: '🔢',
    pastelBg: 'bg-[#FEF3C7]',
    title: { en: 'Number Tracing (11 to 20)', hi: 'संख्या लेखन (11 से 20)', as: 'সংখ্যা লিখন (১১ ৰ পৰা ২০)' },
    description: {
      en: 'Trace two-digit numbers from 11 to 20 with number words and blank writing lines.',
      hi: '11 से 20 तक दो अंकों की संख्याओं का साफ़ लेखन अभ्यास।',
      as: '১১ৰ পৰা ২০লৈ দুই অংকৰ সংখ্যা লিখাৰ অনুশীলন।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Trace 11 through 20 carefully, saying each number aloud as you write.',
      hi: '11 से 20 तक बोलते हुए हर संख्या को ट्रेस करें और आगे लिखें।',
      as: '১১ৰ পৰা ২০লৈ উচ্চাৰণ কৰি প্ৰতিটো সংখ্যা ধুনীয়াকৈ লিখক।',
    },
  },
  {
    id: 'hundred-chart-missing',
    filter: 'math',
    ages: ['6-7', '8'],
    emoji: '💯',
    pastelBg: 'bg-[#E0F2FE]',
    title: { en: '1–100 Chart & Missing Numbers', hi: '1–100 चार्ट और लुप्त संख्याएँ', as: '১–১০০ তালিকা আৰু খালী সংখ্যা' },
    description: {
      en: 'Complete the full 1 to 100 grid by filling in the blank stepping-stone squares.',
      hi: '1 से 100 के पूरे चार्ट में खाली खानों की संख्याएँ भरें।',
      as: '১ৰ পৰা ১০০ৰ তালিকাত খালী হৈ থকা সংখ্যাবোৰ পূৰণ কৰক।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Count across each row from 1 to 100 and neatly write every missing number.',
      hi: '1 से 100 तक हर पंक्ति गिनें और खाली खानों में सही संख्या लिखें।',
      as: '১ৰ পৰা ১০০লৈ প্ৰতিটো শাৰী গণি খালী ঘৰবোৰ পূৰণ কৰক।',
    },
  },
  {
    id: 'basic-subtraction',
    filter: 'math',
    ages: ['6-7'],
    emoji: '➖',
    pastelBg: 'bg-[#FCE7F3]',
    title: { en: 'Picture Subtraction Practice', hi: 'चित्र घटाव अभ्यास', as: 'ছবিৰে বিয়োগ অনুশীলন' },
    description: {
      en: 'Cross out pictured objects to discover how many remain in calm subtraction sums.',
      hi: 'चित्रों को काटकर आसान घटाव समझें और सही उत्तर लिखें।',
      as: 'ছবিবোৰ কাটি বাকী কিমান থাকিল গণি বিয়োগফল লিখক।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত' },
    ageRange: AGE_6_7,
    sheetInstruction: {
      en: 'Cross out the number of pictures being taken away, then count how many are left.',
      hi: 'घटाने वाले चित्रों पर हल्का कट लगाएँ और बचे हुए चित्र गिनकर लिखें।',
      as: 'বাদ দিবলগীয়া ছবিবোৰ কাটি বাকী থকাবোৰ গণি বাকচত লিখক।',
    },
  },
  {
    id: 'skip-counting-sheet',
    filter: 'math',
    ages: ['6-7', '8'],
    emoji: '🐸',
    pastelBg: 'bg-[#DCFCE7]',
    title: { en: 'Skip Counting (2s, 5s, 10s) & Reverse Count', hi: 'छलांग गिनती (2, 5, 10) व उल्टी गिनती', as: 'জঁপিয়াই গণনা (২, ৫, ১০) আৰু ওলোটা গণনা' },
    description: {
      en: 'Fill frog-hop sequences by 2s, 5s, and 10s plus a 20→1 rocket countdown strip.',
      hi: '2, 5 और 10 की छलांग गिनती और 20 से 1 की उल्टी गिनती भरें।',
      as: '২, ৫ আৰু ১০কৈ জঁপিয়াই গণনা আৰু ২০→১ ওলোটা গণনা পূৰণ কৰক।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Follow the frog hops (+2, +5, +10) and countdown rocket (-1) to fill every blank circle.',
      hi: 'हर पंक्ति में छूटी हुई संख्या भरें (+2, +5, +10 और उल्टी गिनती)।',
      as: 'প্ৰতিটো শাৰীত খালী হৈ থকা সংখ্যাবোৰ পূৰণ কৰক।',
    },
  },
  {
    id: 'compare-order-numbers',
    filter: 'math',
    ages: ['6-7', '8'],
    emoji: '🐊',
    pastelBg: 'bg-[#FEF9C3]',
    title: { en: 'Greater/Less Than & Ascending Order', hi: 'बड़ा-छोटा (< > =) और बढ़ता क्रम', as: 'ডাঙৰ-সৰু (< > =) আৰু উৰ্ধ্বক্ৰম' },
    description: {
      en: 'Write <, >, or = between pairs of numbers and arrange sets in ascending & descending order.',
      hi: 'संख्याओं के बीच <, > या = लिखें और बढ़ते-घटते क्रम में सजाएँ।',
      as: 'সংখ্যাৰ মাজত <, > বা = লিখক আৰু উৰ্ধ্বক্ৰম-অধঃক্ৰমত সজাওক।',
    },
    subject: { en: 'Math', hi: 'गणित', as: 'গণিত' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Write <, >, or = in each circle, then sort each row of numbers in order.',
      hi: 'प्रत्येक गोले में <, > या = लिखें और नीचे की संख्याओं को क्रम में सजाएँ।',
      as: 'প্ৰতিটো বৃত্তত <, > বা = লিখক আৰু তলৰ সংখ্যাবোৰ ক্ৰমত সজাওক।',
    },
  },
  {
    id: 'pattern-sizes-sheet',
    filter: 'visual',
    ages: ['4-5'],
    emoji: '🚂',
    pastelBg: 'bg-[#FFEDD5]',
    title: { en: 'Patterns, Sizes & Directions Sheet', hi: 'पैटर्न, आकार और दिशा शीट', as: 'আৰ্হি, আকাৰ আৰু দিশৰ পাত' },
    description: {
      en: 'Draw the next shape in pattern trains and circle Big/Small & Left/Right pictures.',
      hi: 'पैटर्न पूरा करें और बड़ा-छोटा तथा दिशा से जुड़े चित्रों पर गोला लगाएँ।',
      as: 'আৰ্হি সম্পূৰ্ণ কৰক আৰু ডাঙৰ-সৰু তথা দিশ চিনাক্ত কৰক।',
    },
    subject: { en: 'Visual', hi: 'दृश्य', as: 'দৃশ্য' },
    ageRange: AGE_4_5,
    sheetInstruction: {
      en: 'Draw what comes next in each pattern row, then circle the bigger or taller picture.',
      hi: 'पैटर्न में अगला आकार बनाएँ और पूछे गए चित्र पर गोला लगाएँ।',
      as: 'প্ৰতিটো আৰ্হিত পাছৰ আকৃতি আঁকক আৰু সঠিক ছবিত বৃত্ত আঁকক।',
    },
  },
  {
    id: 'connect-dots-sheet',
    filter: 'drawing',
    ages: ['4-5', '6-7'],
    emoji: '🎨',
    pastelBg: 'bg-[#FCE7F3]',
    title: { en: 'Connect-the-Dots & Colouring Page', hi: 'बिंदु मिलाओ और रंग भरो शीट', as: 'বিন্দু সংযোগ আৰু ৰং পূৰণ পাত' },
    description: {
      en: 'Connect dots 1–10 to draw a big star, then colour the friendly smiling owl outline.',
      hi: '1 से 10 तक बिंदु मिलाकर तारा बनाएँ और प्यारे उल्लू में रंग भरें।',
      as: '১ৰ পৰা ১০লৈ বিন্দু সংযোগ কৰি তৰা আঁকক আৰু মৰমলগা ফেঁচাত ৰং পূৰাওক।',
    },
    subject: { en: 'Drawing', hi: 'चित्रकला', as: 'চিত্ৰকলা' },
    ageRange: AGE_4_7,
    sheetInstruction: {
      en: 'Use a pencil to connect dots 1 to 10 in order, then colour the owl with crayons!',
      hi: 'पेंसिल से 1 से 10 तक बिंदु मिलाएँ और क्रेयॉन से उल्लू में सुंदर रंग भरें।',
      as: 'পেঞ্চিলেৰে ১–১০ বিন্দু সংযোগ কৰক আৰু ক্ৰেয়নেৰে ফেঁচাটোত ৰং দিয়ক।',
    },
  },
  {
    id: 'garden-maze-sudoku-sheet',
    filter: 'puzzles',
    ages: ['6-7', '8'],
    emoji: '🧩',
    pastelBg: 'bg-[#EDE9FE]',
    title: { en: 'Garden Maze & 4×4 Picture Sudoku', hi: 'बगीचा भूलभुलैया और 4×4 सुडोकू', as: 'বাগিচা গোলকধাঁধা আৰু 4×4 চুড’কু' },
    description: {
      en: 'Trace the bunny’s path through a printable garden maze and solve a 4×4 number Sudoku.',
      hi: 'खरगोश को गाजर तक पहुँचाएँ और आसान 4×4 सुडोकू हल करें।',
      as: 'খৰগোচক গাজৰলৈ বাট দেখুৱাওক আৰু সহজ 4×4 চুড’কু সমাধান কৰক।',
    },
    subject: { en: 'Puzzles', hi: 'पहेलियाँ', as: 'সাঁথৰ' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Draw a path from the bunny to the carrot without crossing walls, then fill 1–4 in Sudoku.',
      hi: 'दीवार छुए बिना खरगोश से गाजर तक रास्ता बनाएँ, फिर सुडोकू में 1–4 भरें।',
      as: 'বেৰত নলগাকৈ বাট আঁকক, তাৰপাছত তলৰ চুড’কুত ১–৪ সংখ্যা পূৰণ কৰক।',
    },
  },
  {
    id: 'animal-habitats-sheet',
    filter: 'science',
    ages: ['4-5', '6-7'],
    emoji: '🦁',
    pastelBg: 'bg-[#DCFCE7]',
    title: { en: 'Animals, Homes & Living Things', hi: 'जानवर, आवास और जीवित चीज़ें', as: 'প্ৰাণী, বাসস্থান আৰু জীৱ-জড়' },
    description: {
      en: 'Match animals to their homes (Nest, Pond, Hive, Cave) and circle living things.',
      hi: 'जानवरों को उनके घरों से मिलाएँ और जीवित चीज़ों पर गोला लगाएँ।',
      as: 'প্ৰাণীবোৰক নিজৰ বাসস্থানৰ লগত মিলাওক আৰু জীৱিত বস্তুত বৃত্ত আঁকক।',
    },
    subject: { en: 'Science', hi: 'विज्ञान', as: 'বিজ্ঞান' },
    ageRange: AGE_4_7,
    sheetInstruction: {
      en: 'Draw lines from each animal to its home, then circle all the LIVING things below.',
      hi: 'हर जानवर को उसके घर से मिलाएँ और नीचे जीवित चीज़ों पर गोला लगाएँ।',
      as: 'প্ৰতিটো প্ৰাণীক তাৰ ঘৰৰ লগত মিলাওক আৰু জীৱিতবোৰত বৃত্ত আঁকক।',
    },
  },
  {
    id: 'plant-body-senses-sheet',
    filter: 'science',
    ages: ['6-7', '8'],
    emoji: '🌻',
    pastelBg: 'bg-[#CCFBF1]',
    title: { en: 'Parts of a Plant & Five Senses', hi: 'पौधे के भाग और पाँच इंद्रियाँ', as: 'গছৰ অংশ আৰু পঞ্চইন্দ্ৰিয়' },
    description: {
      en: 'Label Flower, Leaf, Stem & Roots on a clear plant diagram and match the 5 senses.',
      hi: 'पौधे के चित्र में फूल, पत्ता, तना और जड़ लिखें और पाँच इंद्रियों का मिलान करें।',
      as: 'গছৰ ছবিত ফুল, পাত, কাণ্ড আৰু শিপা লিখক আৰু পঞ্চইন্দ্ৰিয় মিলাওক।',
    },
    subject: { en: 'Science', hi: 'विज्ञान', as: 'বিজ্ঞান' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Use the word bank to label the plant diagram, then match each sense organ to its action.',
      hi: 'शब्द बॉक्स से पौधे के भाग लिखें और नीचे इंद्रियों का मिलान करें।',
      as: 'শব্দ-ভঁৰালৰ পৰা গছৰ অংশবোৰ লিখক আৰু তলত ইন্দ্ৰিয়বোৰ মিলাওক।',
    },
  },
  {
    id: 'solar-safety-habits-sheet',
    filter: 'science',
    ages: ['6-7', '8'],
    emoji: '🪐',
    pastelBg: 'bg-[#E0F2FE]',
    title: { en: 'Solar System, Road Safety & Good Habits', hi: 'सौरमंडल, सड़क सुरक्षा और अच्छी आदतें', as: 'সৌৰজগত, পথ সুৰক্ষা আৰু ভাল অভ্যাস' },
    description: {
      en: 'Colour the traffic signal (Red/Yellow/Green), name planets, and tick healthy daily habits.',
      hi: 'ट्रैफ़िक लाइट में रंग भरें, ग्रहों के नाम लिखें और अच्छी आदतों पर सही का निशान लगाएँ।',
      as: 'ট্ৰেফিক লাইটত ৰং দিয়ক, গ্ৰহৰ নাম লিখক আৰু ভাল অভ্যাসত টিক চিহ্ন দিয়ক।',
    },
    subject: { en: 'GK & Science', hi: 'विज्ञान व GK', as: 'বিজ্ঞান আৰু GK' },
    ageRange: AGE_6_8,
    sheetInstruction: {
      en: 'Colour the traffic light circles, fill the Solar System clues, and tick every good habit!',
      hi: 'ट्रैफ़िक लाइट रंगें, सौरमंडल के उत्तर लिखें और अच्छी आदतों पर ✓ लगाएँ।',
      as: 'ট্ৰেফিক লাইটত ৰং দি সৌৰজগতৰ উত্তৰ লিখক আৰু ভাল অভ্যাসত ✓ দিয়ক।',
    },
  },
];

export function getWorksheetById(id: WorksheetId): WorksheetCatalogItem {
  return WORKSHEETS_CATALOG.find((w) => w.id === id) ?? WORKSHEETS_CATALOG[0];
}

export function filterWorksheets(params: {
  filter?: WorksheetFilterCategory;
  age?: AgeBand | 'all';
}): WorksheetCatalogItem[] {
  return WORKSHEETS_CATALOG.filter((item) => {
    if (params.filter && params.filter !== 'all' && item.filter !== params.filter) {
      return false;
    }
    if (params.age && params.age !== 'all' && !item.ages.includes(params.age)) {
      return false;
    }
    return true;
  });
}
