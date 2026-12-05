import {
  AgeBand,
  LocalizedText,
  WorksheetFilterCategory,
  WorksheetId,
} from '../types/learning';

export interface WorksheetCatalogEntry {
  id: WorksheetId;
  filter: Exclude<WorksheetFilterCategory, 'all'>;
  ageBands: AgeBand[];
  emoji: string;
  pastelBg: string;
  subject: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  sheetInstruction: LocalizedText;
}

export const WORKSHEETS_CATALOG: WorksheetCatalogEntry[] = [
  // --- EXISTING 6 WORKSHEETS (PRESERVED) ---
  {
    id: 'number-tracing',
    filter: 'math',
    ageBands: ['4-5'],
    emoji: '✏️',
    pastelBg: 'bg-[#FEF3C7]',
    subject: { en: 'Mathematics', hi: 'गणित', as: 'গণিত' },
    title: {
      en: 'Number Tracing (1 to 10)',
      hi: 'संख्या ट्रेसिंग (1 से 10)',
      as: 'সংখ্যা লিখা অনুশীলন (১–১০)',
    },
    description: {
      en: 'Large dotted numbers with guiding rows for confident pencil control.',
      hi: 'पेंसिल अभ्यास के लिए बड़े बिंदुदार अंक और लिखने की पंक्तियाँ।',
      as: 'পেঞ্চিল ধৰাৰ অভ্যাসৰ বাবে ডাঙৰ বিন্দুযুক্ত সংখ্যা।',
    },
    sheetInstruction: {
      en: 'Trace each dotted number slowly with a pencil, then write one beside it.',
      hi: 'पेंसिल से हर बिंदुदार संख्या पर धीरे-धीरे चलाएँ और पास में लिखें।',
      as: 'পেঞ্চিলেৰে প্ৰতিটো বিন্দুযুক্ত সংখ্যাৰ ওপৰেদি লাহে লাহে আঁকক।',
    },
  },
  {
    id: 'alphabet-tracing',
    filter: 'english',
    ageBands: ['4-5'],
    emoji: '🔤',
    pastelBg: 'bg-[#EDE9FE]',
    subject: { en: 'English & Phonics', hi: 'अंग्रेज़ी', as: 'ইংৰাজী' },
    title: {
      en: 'Alphabet Tracing (A to H)',
      hi: 'अक्षर ट्रेसिंग (A से H)',
      as: 'বৰ্ণমালা লিখা অনুশীলন (A–H)',
    },
    description: {
      en: 'Uppercase and lowercase starter letter guides with friendly picture prompts.',
      hi: 'बड़े और छोटे अक्षरों के अभ्यास के लिए चित्र सहित गाइड।',
      as: 'ছবিৰ সৈতে ডাঙৰ আৰু সৰু আখৰ লিখাৰ অনুশীলন পৃষ্ঠা।',
    },
    sheetInstruction: {
      en: 'Follow the dotted lines to trace each big and small letter.',
      hi: 'बिंदुदार रेखाओं पर चलकर प्रत्येक अक्षर लिखने का अभ्यास करें।',
      as: 'বিন্দুযুক্ত ৰেখা অনুসৰণ কৰি প্ৰতিটো আখৰ লিখক।',
    },
  },
  {
    id: 'counting-objects',
    filter: 'math',
    ageBands: ['4-5'],
    emoji: '🍎',
    pastelBg: 'bg-[#FFE4E6]',
    subject: { en: 'Mathematics', hi: 'गणित', as: 'গণিত' },
    title: {
      en: 'Count & Circle Objects',
      hi: 'चित्र गिनें और लिखें',
      as: 'বস্তু গণনা কৰক',
    },
    description: {
      en: 'Count apples, stars, ducks, and leaves and write the total in the box.',
      hi: 'सेब, तारे, बत्तख और पत्तियाँ गिनें और बॉक्स में संख्या लिखें।',
      as: 'আপেল, তৰা, হাঁহ আৰু পাত গণনা কৰি বাকচত সংখ্যা লিখক।',
    },
    sheetInstruction: {
      en: 'Count the pictures in each row and write the number in the empty square.',
      hi: 'हर पंक्ति के चित्र गिनें और खाली बॉक्स में सही संख्या लिखें।',
      as: 'প্ৰতিটো শাৰীৰ ছবি গণনা কৰক আৰু খালী বাকচত সংখ্যাটো লিখক।',
    },
  },
  {
    id: 'basic-addition',
    filter: 'math',
    ageBands: ['6-7'],
    emoji: '➕',
    pastelBg: 'bg-[#E0F2FE]',
    subject: { en: 'Mathematics', hi: 'गणित', as: 'গণিত' },
    title: {
      en: 'Picture Addition Practice',
      hi: 'सरल जोड़ अभ्यास',
      as: 'সহজ যোগ অনুশীলন',
    },
    description: {
      en: 'Gentle single-digit sums paired with countable visual groups.',
      hi: 'चित्रों की सहायता से एक अंक वाले आसान जोड़ के सवाल।',
      as: 'ছবিৰ সহায়ত এটা অংকৰ সহজ যোগৰ অংক।',
    },
    sheetInstruction: {
      en: 'Count both groups together and write the total sum in each box.',
      hi: 'दोनों समूहों के चित्र गिनें और कुल जोड़ बॉक्स में लिखें।',
      as: 'দুয়োটা গোটৰ ছবি একেলগে গণনা কৰি মুঠ যোগফল লিখক।',
    },
  },
  {
    id: 'shape-matching',
    filter: 'shapes',
    ageBands: ['4-5'],
    emoji: '⭐',
    pastelBg: 'bg-[#DCFCE7]',
    subject: { en: 'Shapes & Patterns', hi: 'आकृतियाँ', as: 'আকৃতি' },
    title: {
      en: 'Shape Matching Sheet',
      hi: 'आकृति मिलान शीट',
      as: 'আকৃতি মিলোৱা পৃষ্ঠা',
    },
    description: {
      en: 'Draw a line connecting each geometric shape to its name.',
      hi: 'हर आकृति को उसके सही नाम से रेखा खींचकर मिलाएँ।',
      as: 'প্ৰতিটো আকৃতিক তাৰ সঠিক নামৰ সৈতে ৰেখা টানি মিলাওক।',
    },
    sheetInstruction: {
      en: 'Use a crayon to draw a neat line from each shape on the left to its name on the right.',
      hi: 'बाईं ओर की आकृति से दाईं ओर के सही नाम तक रेखा खींचें।',
      as: 'বাঁওফালৰ আকৃতিৰ পৰা সোঁফালৰ সঠিক নামলৈ ৰেখা টানক।',
    },
  },
  {
    id: 'vocabulary-practice',
    filter: 'english',
    ageBands: ['6-7', '8'],
    emoji: '📚',
    pastelBg: 'bg-[#FFEDD5]',
    subject: { en: 'Multilingual', hi: 'त्रिभाषी शब्द', as: 'ত্ৰিভাষিক শব্দ' },
    title: {
      en: 'Multilingual Word Practice',
      hi: 'त्रिभाषी शब्द अभ्यास',
      as: 'ত্ৰিভাষিক শব্দ অনুশীলন',
    },
    description: {
      en: 'Match everyday objects with words in English, Hindi, and Assamese.',
      hi: 'अंग्रेज़ी, हिन्दी और असमिया में रोज़मर्रा के शब्दों का अभ्यास।',
      as: 'ইংৰাজী, হিন্দী আৰু অসমীয়াত দৈনন্দিন শব্দৰ অনুশীলন।',
    },
    sheetInstruction: {
      en: 'Read each picture word aloud and trace or copy the word on the line.',
      hi: 'प्रत्येक चित्र का नाम बोलकर पढ़ें और रेखा पर लिखें।',
      as: 'প্ৰতিখন ছবিৰ নাম ডাঙৰকৈ পঢ়ক আৰু ৰেখাত লিখক।',
    },
  },

  // --- 16 NEW PRINTABLE WORKSHEETS (TOTAL = 22) ---
  {
    id: 'alphabet-tracing-i-z',
    filter: 'english',
    ageBands: ['4-5'],
    emoji: '✍️',
    pastelBg: 'bg-[#E0F2FE]',
    subject: { en: 'English & Phonics', hi: 'अंग्रेज़ी', as: 'ইংৰাজী' },
    title: {
      en: 'Alphabet Tracing (I to Z)',
      hi: 'अक्षर ट्रेसिंग (I से Z)',
      as: 'বৰ্ণমালা লিখা অনুশীলন (I–Z)',
    },
    description: {
      en: 'Complete A–Z handwriting practice with clean dotted uppercase and lowercase letters.',
      hi: 'I से Z तक बड़े और छोटे अक्षर लिखने का स्वच्छ बिंदुदार अभ्यास।',
      as: 'I ৰ পৰা Z লৈ ডাঙৰ আৰু সৰু আখৰ লিখাৰ অনুশীলন।',
    },
    sheetInstruction: {
      en: 'Trace each dotted letter carefully from I to Z, then try writing it on the dashed line.',
      hi: 'I से Z तक हर बिंदुदार अक्षर पर पेंसिल चलाएँ और खाली रेखा पर लिखें।',
      as: 'I ৰ পৰা Z লৈ প্ৰতিটো আখৰ বিন্দুৰ ওপৰেদি লিখক।',
    },
  },
  {
    id: 'phonics-beginning-sheet',
    filter: 'english',
    ageBands: ['4-5'],
    emoji: '🔊',
    pastelBg: 'bg-[#FCE7F3]',
    subject: { en: 'English & Phonics', hi: 'अंग्रेज़ी ध्वनि', as: 'ইংৰাজী ধ্বনি' },
    title: {
      en: 'Beginning Sounds Circle Sheet',
      hi: 'शुरुआती अक्षर घेरो शीट',
      as: 'প্ৰথম ধ্বনি চিনাক্তকৰণ পৃষ্ঠা',
    },
    description: {
      en: 'Say each picture name aloud and circle the correct beginning letter.',
      hi: 'चित्र का नाम बोलें और सही शुरुआती अक्षर पर गोला बनाएँ।',
      as: 'ছবিখনৰ নাম পঢ়ি সঠিক প্ৰথম আখৰটোত গোল আঁকক।',
    },
    sheetInstruction: {
      en: 'Say each picture name aloud, then circle the letter that matches its starting sound.',
      hi: 'प्रत्येक चित्र का नाम बोलें और सही शुरुआती अक्षर पर गोला लगाएँ।',
      as: 'প্ৰতিখন ছবিৰ নাম কৈ সঠিক প্ৰথম আখৰটোত বৃত্ত আঁকক।',
    },
  },
  {
    id: 'cvc-word-writing',
    filter: 'english',
    ageBands: ['6-7'],
    emoji: '🐱',
    pastelBg: 'bg-[#FEF3C7]',
    subject: { en: 'English & Phonics', hi: 'अंग्रेज़ी शब्द', as: 'ইংৰাজী শব্দ' },
    title: {
      en: 'Short Words Read & Write (CVC)',
      hi: 'तीन अक्षर वाले अंग्रेज़ी शब्द',
      as: 'চুটি ইংৰাজী শব্দ লিখা অনুশীলন',
    },
    description: {
      en: 'Trace and copy friendly 3-letter phonics words like cat, sun, bus, cup, dog, and hat.',
      hi: 'cat, sun, bus, cup जैसे छोटे तीन-अक्षर वाले शब्दों को पढ़कर लिखें।',
      as: 'cat, sun, bus, cup আদি তিনিটা আখৰৰ চুটি শব্দ পঢ়ি লিখক।',
    },
    sheetInstruction: {
      en: 'Sound out each 3-letter word, trace the dotted letters, and copy it cleanly.',
      hi: 'हर तीन-अक्षर वाले शब्द को बोलकर पढ़ें, ट्रेस करें और पास में लिखें।',
      as: 'প্ৰতিটো ৩-আখৰীয়া শব্দ পঢ়ি বিন্দুৰ ওপৰেদি লিখক আৰু কাষত নকল কৰক।',
    },
  },
  {
    id: 'hindi-swar-tracing',
    filter: 'hindi',
    ageBands: ['4-5'],
    emoji: '🪷',
    pastelBg: 'bg-[#FFEDD5]',
    subject: { en: 'Hindi Learning', hi: 'हिन्दी लेखन', as: 'হিন্দী লিখন' },
    title: {
      en: 'Hindi Swar Tracing (अ से अः)',
      hi: 'हिन्दी स्वर लेखन (अ से अः)',
      as: 'হিন্দী স্বৰবৰ্ণ লিখন (अ–अः)',
    },
    description: {
      en: 'Large dotted Devanagari vowels with picture cues for smooth Hindi writing.',
      hi: 'चित्र संकेतों के साथ अ से अः तक हिन्दी स्वर लिखने का अभ्यास।',
      as: 'ছবিৰ সৈতে অ ৰ পৰা अः লৈ হিন্দী স্বৰবৰ্ণ লিখাৰ অনুশীলন।',
    },
    sheetInstruction: {
      en: 'Trace each Hindi vowel slowly and practice writing one beside it.',
      hi: 'हर हिन्दी स्वर पर पेंसिल से धीरे-धीरे चलाएँ और पास में लिखें।',
      as: 'প্ৰতিটো হিন্দী স্বৰবৰ্ণ লাহে লাহে পেঞ্চিলেৰে লিখক।',
    },
  },
  {
    id: 'hindi-vyanjan-tracing',
    filter: 'hindi',
    ageBands: ['6-7'],
    emoji: '🐇',
    pastelBg: 'bg-[#FEF9C3]',
    subject: { en: 'Hindi Learning', hi: 'हिन्दी लेखन', as: 'হিন্দী লিখন' },
    title: {
      en: 'Hindi Vyanjan Practice (क से ञ)',
      hi: 'हिन्दी व्यंजन अभ्यास (क से ञ)',
      as: 'হিন্দী ব্যঞ্জনবৰ্ণ অনুশীলন (क–ञ)',
    },
    description: {
      en: 'Guided Devanagari consonant rows (क, ख, ग, घ, च, छ, ज, झ) with word prompts.',
      hi: 'क से ञ तक प्रमुख हिन्दी व्यंजनों का सुंदर लेखन अभ्यास।',
      as: 'क ৰ পৰা ञ লৈ হিন্দী ব্যঞ্জনবৰ্ণৰ হাতৰ আখৰ অনুশীলন।',
    },
    sheetInstruction: {
      en: 'Say each consonant sound aloud, trace the dotted letters, and copy on the line.',
      hi: 'प्रत्येक व्यंजन को बोलकर पढ़ें, ट्रेस करें और खाली स्थान में लिखें।',
      as: 'প্ৰতিটো ব্যঞ্জনবৰ্ণ পঢ়ি বিন্দুৰ ওপৰেদি লিখক।',
    },
  },
  {
    id: 'assamese-swaraborna-tracing',
    filter: 'assamese',
    ageBands: ['4-5'],
    emoji: '🌺',
    pastelBg: 'bg-[#DCFCE7]',
    subject: { en: 'Assamese Learning', hi: 'असमिया लेखन', as: 'অসমীয়া লিখন' },
    title: {
      en: 'Assamese Swaraborna Tracing (অ–ঔ)',
      hi: 'असमिया स्वरवर्ण लेखन (অ–ঔ)',
      as: 'অসমীয়া স্বৰবৰ্ণ লিখন (অ–ঔ)',
    },
    description: {
      en: 'Large dotted Assamese vowels with friendly picture words for early writers.',
      hi: 'चित्रों के साथ असमिया स्वरवर्ण (অ से ঔ) लिखने की अभ्यास शीट।',
      as: 'ছবিৰ সৈতে অ ৰ পৰা ঔ লৈ অসমীয়া স্বৰবৰ্ণ লিখাৰ অনুশীলন পৃষ্ঠা।',
    },
    sheetInstruction: {
      en: 'Trace each Assamese vowel slowly with a pencil and copy it beside.',
      hi: 'प्रत्येक असमिया स्वर पर पेंसिल चलाएँ और पास में लिखें।',
      as: 'প্ৰতিটো অসমীয়া স্বৰবৰ্ণ বিন্দুৰ ওপৰেদি লিখক আৰু কাষত অনুশীলন কৰক।',
    },
  },
  {
    id: 'assamese-byanjan-tracing',
    filter: 'assamese',
    ageBands: ['6-7'],
    emoji: '🍌',
    pastelBg: 'bg-[#CCFBF1]',
    subject: { en: 'Assamese Learning', hi: 'असमिया लेखन', as: 'অসমীয়া লিখন' },
    title: {
      en: 'Assamese Byanjanborna Practice (ক–ঞ)',
      hi: 'असमिया व्यंजन अभ्यास (ক–ঞ)',
      as: 'অসমীয়া ব্যঞ্জনবৰ্ণ অনুশীলন (ক–ঞ)',
    },
    description: {
      en: 'Starter Assamese consonant rows (ক, খ, গ, ঘ, চ, ছ, জ, ঝ) with picture words.',
      hi: 'ক से ঞ तक असमिया व्यंजनों का स्पष्ट लेखन अभ्यास।',
      as: 'ক ৰ পৰা ঞ লৈ অসমীয়া ব্যঞ্জনবৰ্ণৰ পৰিষ্কাৰ হাতৰ আখৰ অনুশীলন।',
    },
    sheetInstruction: {
      en: 'Read each Assamese letter and picture word, trace carefully, and write once more.',
      hi: 'प्रत्येक असमिया अक्षर पढ़ें, ट्रेस करें और आगे लिखें।',
      as: 'প্ৰতিটো অসমীয়া আখৰ পঢ়ি বিন্দুৰ ওপৰেদি আঁকক আৰু কাষত লিখক।',
    },
  },
  {
    id: 'number-tracing-11-20',
    filter: 'math',
    ageBands: ['4-5'],
    emoji: '🔢',
    pastelBg: 'bg-[#FEF3C7]',
    subject: { en: 'Mathematics', hi: 'गणित', as: 'গণিত' },
    title: {
      en: 'Number Tracing (11 to 20)',
      hi: 'संख्या ट्रेसिंग (11 से 20)',
      as: 'সংখ্যা লিখা অনুশীলন (১১–২০)',
    },
    description: {
      en: 'Two-digit dotted number tracing rows from 11 to 20 for confident number writing.',
      hi: '11 से 20 तक दो अंकों की संख्याएँ लिखने के लिए बिंदुदार पंक्तियाँ।',
      as: '১১ ৰ পৰা ২০ লৈ দুটা অংকৰ সংখ্যা লিখাৰ অনুশীলন পৃষ্ঠা।',
    },
    sheetInstruction: {
      en: 'Trace each dotted number from 11 to 20 and write one on the dashed line.',
      hi: '11 से 20 तक हर संख्या को ट्रेस करें और पास में लिखें।',
      as: '১১ ৰ পৰা ২০ লৈ প্ৰতিটো সংখ্যা বিন্দুৰ ওপৰেদি লিখক।',
    },
  },
  {
    id: 'basic-subtraction',
    filter: 'math',
    ageBands: ['6-7'],
    emoji: '➖',
    pastelBg: 'bg-[#FFE4E6]',
    subject: { en: 'Mathematics', hi: 'गणित', as: 'গণিত' },
    title: {
      en: 'Picture Subtraction Practice',
      hi: 'सरल घटाव अभ्यास',
      as: 'সহজ বিয়োগ অনুশীলন',
    },
    description: {
      en: 'Count how many friendly items remain after taking some away.',
      hi: 'काटे गए चित्रों को हटाकर बचे हुए चित्र गिनें और उत्तर लिखें।',
      as: 'কটা ছবিবোৰ বাদ দি কিমানটা বাকী থাকে গণনা কৰি লিখক।',
    },
    sheetInstruction: {
      en: 'Count the pictures that are NOT crossed out and write the answer in each box.',
      hi: 'जो चित्र कटे हुए नहीं हैं उन्हें गिनें और बॉक्स में उत्तर लिखें।',
      as: 'কটা নথকা ছবিবোৰ গণনা কৰি বাকচত বিয়োগফল লিখক।',
    },
  },
  {
    id: 'skip-counting-sheet',
    filter: 'math',
    ageBands: ['6-7', '8'],
    emoji: '🐸',
    pastelBg: 'bg-[#ECFCCB]',
    subject: { en: 'Mathematics', hi: 'गणित', as: 'গণিত' },
    title: {
      en: 'Skip Counting by 2s, 5s & 10s',
      hi: '2, 5 और 10 की छलांग गिनती',
      as: '২, ৫ আৰু ১০ৰ জাঁপ গণনা',
    },
    description: {
      en: 'Fill the missing lily-pad stepping stones in 2s, 5s, and 10s sequences.',
      hi: '2, 5 और 10 के अंतर से छूटी हुई संख्याएँ भरें।',
      as: '২, ৫ আৰু ১০কৈ বঢ়াই খালী বৃত্তবোৰ সংখ্যাৰে পূৰণ কৰক।',
    },
    sheetInstruction: {
      en: 'Follow each skip-counting rule and write the missing numbers inside the blank circles.',
      hi: 'हर पंक्ति के नियम के अनुसार खाली गोलों में सही संख्या लिखें।',
      as: 'প্ৰতিটো শাৰীৰ নিয়ম চাই খালী বৃত্তবোৰত শুদ্ধ সংখ্যা লিখক।',
    },
  },
  {
    id: 'clock-reading-sheet',
    filter: 'math',
    ageBands: ['6-7', '8'],
    emoji: '🕒',
    pastelBg: 'bg-[#E0F2FE]',
    subject: { en: 'Mathematics', hi: 'गणित', as: 'গণিত' },
    title: {
      en: 'Tell the Time Clock Sheet',
      hi: 'घड़ी का समय लिखो शीट',
      as: 'ঘড়ীৰ সময় লিখা পৃষ্ঠা',
    },
    description: {
      en: 'Six crisp analogue clock faces for reading o’clock and half-past times.',
      hi: 'छह साफ़ घड़ियों को देखकर उनके नीचे सही समय लिखें।',
      as: 'ছটা স্পষ্ট ঘড়ী চাই তলৰ বাকচত সঠিক সময় লিখক।',
    },
    sheetInstruction: {
      en: 'Look closely at the hour and minute hands on each clock and write the time below.',
      hi: 'प्रत्येक घड़ी की सुइयाँ देखें और नीचे बने बॉक्स में समय लिखें।',
      as: 'প্ৰতিটো ঘড়ীৰ কাঁটা চাই তলৰ বাকচত সময় লিখক।',
    },
  },
  {
    id: 'multiplication-groups-sheet',
    filter: 'math',
    ageBands: ['8'],
    emoji: '✖️',
    pastelBg: 'bg-[#EDE9FE]',
    subject: { en: 'Mathematics', hi: 'गणित', as: 'গণিত' },
    title: {
      en: 'Equal Groups Multiplication',
      hi: 'बराबर समूह गुणा शीट',
      as: 'সমান গোটৰ পূৰণ পৃষ্ঠা',
    },
    description: {
      en: 'Turn equal picture groups into multiplication equations (2s, 3s, and 5s).',
      hi: 'चित्र समूहों को देखकर आसान गुणा के समीकरण पूरा करें।',
      as: 'সমান গোটবোৰ গণনা কৰি পূৰণ অংকৰ খালী ঘৰ পূৰণ কৰক।',
    },
    sheetInstruction: {
      en: 'Count the number of groups and items per group, then write the multiplication answer.',
      hi: 'समूहों की संख्या और हर समूह के चित्र गिनकर गुणा का उत्तर लिखें।',
      as: 'গোটৰ সংখ্যা আৰু প্ৰতি গোটৰ বস্তু গণনা কৰি পূৰণফল লিখক।',
    },
  },
  {
    id: 'pattern-completion-sheet',
    filter: 'shapes',
    ageBands: ['4-5', '6-7'],
    emoji: '🧩',
    pastelBg: 'bg-[#FEF3C7]',
    subject: { en: 'Shapes & Patterns', hi: 'आकृति और पैटर्न', as: 'আকৃতি আৰু আৰ্হি' },
    title: {
      en: 'Complete the Shape Pattern',
      hi: 'आकृति पैटर्न पूरा करें',
      as: 'আকৃতিৰ আৰ্হি সম্পূৰ্ণ কৰক',
    },
    description: {
      en: 'Look at each repeating shape sequence and draw the next shape in the box.',
      hi: 'दोहराए जाने वाले आकृति क्रम को देखें और अगली आकृति बनाएँ।',
      as: 'আকৃতিৰ ক্ৰমটো চাই খালী বাকচত পৰৱৰ্তী আকৃতিটো আঁকক।',
    },
    sheetInstruction: {
      en: 'Discover the repeating shape pattern in each row and draw the missing shape in the box.',
      hi: 'हर पंक्ति का पैटर्न समझें और खाली बॉक्स में अगली आकृति बनाएँ।',
      as: 'প্ৰতি শাৰীৰ ক্ৰম বুজি খালী বাকচত পৰৱৰ্তী আকৃতি আঁকক।',
    },
  },
  {
    id: 'animal-habitats-sheet',
    filter: 'science',
    ageBands: ['4-5', '6-7'],
    emoji: '🐦',
    pastelBg: 'bg-[#DCFCE7]',
    subject: { en: 'Science & Nature', hi: 'विज्ञान और प्रकृति', as: 'বিজ্ঞান আৰু প্ৰকৃতি' },
    title: {
      en: 'Match Animals to Their Homes',
      hi: 'जानवरों को उनके घर से मिलाएँ',
      as: 'প্ৰাণীক সিহঁতৰ বাসস্থানৰ সৈতে মিলাওক',
    },
    description: {
      en: 'Draw lines connecting friendly animals to where they live in nature.',
      hi: 'रेखा खींचकर हर जानवर को उसके प्राकृतिक घर से जोड़ें।',
      as: 'ৰেখা টানি প্ৰতিটো প্ৰাণীক তাৰ প্ৰাকৃতিক বাসস্থানৰ সৈতে মিলাওক।',
    },
    sheetInstruction: {
      en: 'Draw a neat line from each animal on the left to its home on the right.',
      hi: 'बाईं ओर के हर जानवर से दाईं ओर के सही घर तक रेखा खींचें।',
      as: 'বাঁওফালৰ প্ৰতিটো প্ৰাণীৰ পৰা সোঁফালৰ সঠিক বাসস্থানলৈ ৰেখা টানক।',
    },
  },
  {
    id: 'plant-parts-labelling',
    filter: 'science',
    ageBands: ['6-7', '8'],
    emoji: '🌻',
    pastelBg: 'bg-[#CCFBF1]',
    subject: { en: 'Science & Nature', hi: 'विज्ञान और प्रकृति', as: 'বিজ্ঞান আৰু প্ৰকৃতি' },
    title: {
      en: 'Label the Parts of a Plant',
      hi: 'पौधे के भागों के नाम लिखें',
      as: 'উদ্ভিদৰ অংশসমূহ চিনাক্ত কৰক',
    },
    description: {
      en: 'Illustrated botanical plant diagram with word bank for flower, leaf, stem, and roots.',
      hi: 'फूल, पत्ती, तना और जड़ पहचानने के लिए साफ़ पौधे का चित्र।',
      as: 'ফুল, পাত, কাণ্ড আৰু শিপা লিখিবলৈ পৰিষ্কাৰ উদ্ভিদৰ ছবি।',
    },
    sheetInstruction: {
      en: 'Use the word bank to write the correct name next to each part of the plant.',
      hi: 'शब्द बॉक्स की मदद से पौधे के हर हिस्से के सामने सही नाम लिखें।',
      as: 'শব্দ-বাকচৰ সহায়ত উদ্ভিদৰ প্ৰতিটো অংশৰ কাষত শুদ্ধ নাম লিখক।',
    },
  },
  {
    id: 'colouring-maze-puzzle-sheet',
    filter: 'creative',
    ageBands: ['4-5', '6-7', '8'],
    emoji: '🖍️',
    pastelBg: 'bg-[#FCE7F3]',
    subject: { en: 'Drawing & Puzzles', hi: 'ड्राइंग और पहेली', as: 'চিত্ৰাংকন আৰু সাঁথৰ' },
    title: {
      en: 'Colouring & Garden Maze Sheet',
      hi: 'रंग भरो और बगीचा भूलभुलैया',
      as: 'ৰং দিয়া আৰু বাগিচাৰ সাঁথৰ পৃষ্ঠা',
    },
    description: {
      en: 'A friendly outline owl to colour with crayons plus a pencil path maze to solve.',
      hi: 'क्रेयॉन से रंग भरने के लिए प्यारा उल्लू और पेंसिल से हल करने वाली भूलभुलैया।',
      as: 'ক্ৰেয়নেৰে ৰং দিবলৈ মৰমলগা ফেঁচা আৰু পেঞ্চিলেৰে সমাধান কৰিবলগীয়া সাঁথৰ।',
    },
    sheetInstruction: {
      en: 'Part 1: Colour the happy owl with crayons. Part 2: Trace a path from the bunny to the carrot!',
      hi: 'भाग 1: प्यारे उल्लू में रंग भरें। भाग 2: खरगोश को गाजर तक रास्ता दिखाएँ!',
      as: 'অংশ ১: ফেঁচাটোত ৰং দিয়ক। অংশ ২: খৰগোচটোক গাজৰৰ ওচৰলৈ বাট দেখুৱাওক!',
    },
  },
];

export function getWorksheetById(id: WorksheetId): WorksheetCatalogEntry {
  const found = WORKSHEETS_CATALOG.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Unknown worksheet id: ${id}`);
  }
  return found;
}

export function filterWorksheets(
  category: WorksheetFilterCategory,
  ageBand: AgeBand | 'all'
): WorksheetCatalogEntry[] {
  return WORKSHEETS_CATALOG.filter((item) => {
    const matchesCat = category === 'all' || item.filter === category;
    const matchesAge = ageBand === 'all' || item.ageBands.includes(ageBand);
    return matchesCat && matchesAge;
  });
}
