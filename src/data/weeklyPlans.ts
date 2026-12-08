import { AgeBand, GameId, Language, LocalizedText, tText, WorksheetId } from '../types/learning';

export interface WeeklyPlanDay {
  dayId: 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
  dayLabel: LocalizedText;
  theme: LocalizedText;
  minutes: number;
  gameId: GameId;
  gameLabel: LocalizedText;
  worksheetId: WorksheetId;
  worksheetLabel: LocalizedText;
  offlineActivity: LocalizedText;
}

export interface AgeWeeklyPlan {
  age: AgeBand;
  title: LocalizedText;
  dailyDuration: LocalizedText;
  goalSummary: LocalizedText;
  days: WeeklyPlanDay[];
}

const DAYS_META: Record<WeeklyPlanDay['dayId'], LocalizedText> = {
  mon: { en: 'Monday', hi: 'सोमवार', as: 'সোমবাৰ' },
  tue: { en: 'Tuesday', hi: 'मंगलवार', as: 'মঙ্গলবাৰ' },
  wed: { en: 'Wednesday', hi: 'बुधवार', as: 'বুধবাৰ' },
  thu: { en: 'Thursday', hi: 'गुरुवार', as: 'বৃহস্পতিবাৰ' },
  fri: { en: 'Friday', hi: 'शुक्रवार', as: 'শুক্ৰবাৰ' },
  sat: { en: 'Saturday', hi: 'शनिवार', as: 'শনিবাৰ' },
  sun: { en: 'Sunday', hi: 'रविवार', as: 'দেওবাৰ' },
};

export const WEEKLY_LEARNING_PLANS: AgeWeeklyPlan[] = [
  {
    age: '4-5',
    title: {
      en: 'Ages 4–5 · Early Discovery Weekly Plan',
      hi: '4–5 वर्ष · प्रारंभिक सीख साप्ताहिक योजना',
      as: '৪–৫ বছৰ · প্ৰাৰম্ভিক শিক্ষাৰ সাপ্তাহিক আঁচনি',
    },
    dailyDuration: { en: '15 mins/day', hi: '15 मिनट/दिन', as: '১৫ মিনিট/দিন' },
    goalSummary: {
      en: 'Gentle numbers 1–20, letter sounds in EN/HI/AS, shapes, colours, and joyful crayon play.',
      hi: '1–20 गिनती, तीन भाषाओं के शुरुआती अक्षर, आकार, रंग और क्रेयॉन गतिविधि।',
      as: '১–২০ গণনা, তিনিটা ভাষাৰ প্ৰাথমিক আখৰ, আকৃতি, ৰং আৰু ক্ৰেয়নৰ খেল।',
    },
    days: [
      {
        dayId: 'mon',
        dayLabel: DAYS_META.mon,
        theme: { en: 'Counting & Numbers', hi: 'गिनती और संख्याएँ', as: 'গণনা আৰু সংখ্যা' },
        minutes: 15,
        gameId: 'counting-explorer',
        gameLabel: { en: 'Counting 1–10 & 1–20', hi: 'गिनती 1–10 व 1–20', as: 'গণনা ১–১০ আৰু ১–২০' },
        worksheetId: 'number-tracing',
        worksheetLabel: { en: 'Number Tracing 1–10', hi: 'संख्या लेखन 1–10', as: 'সংখ্যা লিখন ১–১০' },
        offlineActivity: { en: 'Count 10 spoons or building blocks together on the floor.', hi: 'घर के 10 चम्मच या खिलौने साथ मिलकर गिनें।', as: 'ঘৰত ১০টা চামুচ বা খেলনা একেলগে গণক।' },
      },
      {
        dayId: 'tue',
        dayLabel: DAYS_META.tue,
        theme: { en: 'English A–Z & Sounds', hi: 'अंग्रेज़ी अक्षर और ध्वनि', as: 'ইংৰাজী আখৰ আৰু ধ্বনি' },
        minutes: 15,
        gameId: 'english-alphabet-lab',
        gameLabel: { en: 'English A–Z Lab', hi: 'अंग्रेज़ी A–Z लैब', as: 'ইংৰাজী A–Z লেব' },
        worksheetId: 'alphabet-tracing',
        worksheetLabel: { en: 'Alphabet Tracing A–H', hi: 'अक्षर लेखन A–H', as: 'আখৰ লিখন A–H' },
        offlineActivity: { en: 'Find 3 household objects starting with B, C, and S.', hi: 'घर में B, C और S से शुरू होने वाली 3 चीज़ें खोजें।', as: 'ঘৰত B, C আৰু S আখৰেৰে আৰম্ভ হোৱা ৩টা বস্তু বিচাৰক।' },
      },
      {
        dayId: 'wed',
        dayLabel: DAYS_META.wed,
        theme: { en: 'Shapes, Colours & Patterns', hi: 'आकार, रंग और पैटर्न', as: 'আকৃতি, ৰং আৰু আৰ্হি' },
        minutes: 15,
        gameId: 'pattern-train',
        gameLabel: { en: 'Pattern Train', hi: 'पैटर्न ट्रेन', as: 'আৰ্হি ট্ৰেইন' },
        worksheetId: 'pattern-sizes-sheet',
        worksheetLabel: { en: 'Patterns & Sizes Sheet', hi: 'पैटर्न व आकार शीट', as: 'আৰ্হি আৰু আকাৰ পাত' },
        offlineActivity: { en: 'Arrange coloured bottle caps in an ABAB repeating pattern.', hi: 'रंगीन ढक्कनों से ABAB पैटर्न बनाएँ।', as: 'ৰঙীন সাঁফৰেৰে ABAB আৰ্হি সজাওক।' },
      },
      {
        dayId: 'thu',
        dayLabel: DAYS_META.thu,
        theme: { en: 'Hindi & Assamese Vowels', hi: 'हिन्दी व असमिया स्वर', as: 'হিন্দী আৰু অসমীয়া স্বৰবৰ্ণ' },
        minutes: 15,
        gameId: 'assamese-bornamala-lab',
        gameLabel: { en: 'Assamese / Hindi Vowel Lab', hi: 'हिंदी / असमिया स्वर लैब', as: 'অসমীয়া / হিন্দী স্বৰবৰ্ণ লেব' },
        worksheetId: 'assamese-swaraborna-tracing',
        worksheetLabel: { en: 'Swaraborna Tracing', hi: 'स्वराक्षर लेखन शीट', as: 'স্বৰবৰ্ণ লিখন পাত' },
        offlineActivity: { en: 'Trace 3 favourite vowels in a shallow tray of rice or sand.', hi: 'थाली में सूजी या रेत पर उंगली से 3 स्वर लिखें।', as: 'কাঁহীত চাউল বা বালিত আঙুলিৰে ৩টা স্বৰবৰ্ণ আঁকক।' },
      },
      {
        dayId: 'fri',
        dayLabel: DAYS_META.fri,
        theme: { en: 'Memory & Visual Play', hi: 'स्मृति और दृश्य खेल', as: 'স্মৃতি আৰু দৃশ্য খেল' },
        minutes: 15,
        gameId: 'memory-cards',
        gameLabel: { en: 'Animal Memory Matching', hi: 'जानवर मेमोरी मैच', as: 'প্ৰাণী স্মৃতি খেল' },
        worksheetId: 'animal-habitats-sheet',
        worksheetLabel: { en: 'Animals & Homes Sheet', hi: 'जानवर और आवास शीट', as: 'প্ৰাণী আৰু বাসস্থান' },
        offlineActivity: { en: 'Play "I Spy" naming animal sounds and where each animal lives.', hi: 'जानवरों की आवाज़ निकालकर उनके घर पहचानने का खेल खेलें।', as: 'প্ৰাণীৰ মাত উলিয়াই সিহঁতৰ বাসস্থান অনুমান কৰক।' },
      },
      {
        dayId: 'sat',
        dayLabel: DAYS_META.sat,
        theme: { en: 'Drawing & Creativity', hi: 'चित्रकला और रचनात्मकता', as: 'চিত্ৰকলা আৰু সৃষ্টিশীলতা' },
        minutes: 20,
        gameId: 'colouring-book',
        gameLabel: { en: 'Cartoon Colouring Book', hi: 'कार्टून रंग भरो किताब', as: 'কাৰ্টুন ৰং পূৰণ বহী' },
        worksheetId: 'connect-dots-sheet',
        worksheetLabel: { en: 'Connect-the-Dots & Owl', hi: 'बिंदु मिलाओ और उल्लू', as: 'বিন্দু সংযোগ আৰু ফেঁচা' },
        offlineActivity: { en: 'Draw a picture of your family or favourite pet on paper with crayons.', hi: 'कागज़ पर क्रेयॉन से अपने परिवार या पसंदीदा जानवर का चित्र बनाएँ।', as: 'ক্ৰেয়নেৰে কাগজত আপোনাৰ পৰিয়াল বা প্ৰিয় প্ৰাণী আঁকক।' },
      },
      {
        dayId: 'sun',
        dayLabel: DAYS_META.sun,
        theme: { en: 'Story & Nature Walk', hi: 'कहानी और प्रकृति की सैर', as: 'সাধুকথা আৰু প্ৰকৃতি ভ্ৰমণ' },
        minutes: 15,
        gameId: 'jigsaw-puzzle',
        gameLabel: { en: '4-Piece Animal Jigsaw', hi: '4 टुकड़ों का जिग्सॉ', as: '৪ টুকুৰাৰ জিগছ’ সাঁথৰ' },
        worksheetId: 'vocabulary-practice',
        worksheetLabel: { en: 'Trilingual Word Practice', hi: 'त्रिभाषी शब्द अभ्यास', as: 'ত্ৰিভাষিক শব্দ অনুশীলন' },
        offlineActivity: { en: 'Read a 10-minute bedtime picture story and point out 5 colours.', hi: '10 मिनट चित्र कहानी पढ़ें और उसमें 5 रंग पहचानें।', as: '১০ মিনিট ছবিৰ সাধুকথা পঢ়ি ৫টা ৰং চিনাক্ত কৰক।' },
      },
    ],
  },
  {
    age: '6-7',
    title: {
      en: 'Ages 6–7 · Core Skills Builder Weekly Plan',
      hi: '6–7 वर्ष · मुख्य कौशल साप्ताहिक योजना',
      as: '৬–৭ বছৰ · মূল দক্ষতা বিকাশৰ সাপ্তাহিক আঁচনি',
    },
    dailyDuration: { en: '20 mins/day', hi: '20 मिनट/दिन', as: '২০ মিনিট/দিন' },
    goalSummary: {
      en: 'Numbers to 100, addition/subtraction, phonics & CVC words, Hindi/Assamese matras, and nature science.',
      hi: '100 तक संख्याएँ, जोड़-घटाव, फ़ोनिक्स शब्द, मात्रा अभ्यास और प्रकृति विज्ञान।',
      as: '১০০লৈ সংখ্যা, যোগ-বিয়োগ, শব্দ গঠন, স্বৰচিহ্ন অনুশীলন আৰু প্ৰকৃতি বিজ্ঞান।',
    },
    days: [
      {
        dayId: 'mon',
        dayLabel: DAYS_META.mon,
        theme: { en: 'Addition & Skip Counting', hi: 'जोड़ और छलांग गिनती', as: 'যোগ আৰু জঁপিয়াই গণনা' },
        minutes: 20,
        gameId: 'skip-counting',
        gameLabel: { en: 'Skip Counting (2s, 5s, 10s)', hi: 'छलांग गिनती (2, 5, 10)', as: 'জঁপিয়াই গণনা (২, ৫, ১০)' },
        worksheetId: 'hundred-chart-missing',
        worksheetLabel: { en: '1–100 Missing Numbers', hi: '1–100 लुप्त संख्याएँ', as: '১–১০০ খালী সংখ্যা' },
        offlineActivity: { en: 'Hop across tiles counting aloud by 2s up to 20 and 5s up to 50.', hi: 'कदम गिनते हुए 2-2 और 5-5 की छलांग गिनती बोलें।', as: '২কৈ ২০লৈ আৰু ৫কৈ ৫০লৈ জঁপিয়াই গণনা কৰক।' },
      },
      {
        dayId: 'tue',
        dayLabel: DAYS_META.tue,
        theme: { en: 'Phonics & Spelling', hi: 'फ़ोनिक्स और वर्तनी', as: 'ধ্বনি আৰু বানান' },
        minutes: 20,
        gameId: 'phonics-spelling',
        gameLabel: { en: 'Phonics & Word Spelling', hi: 'फ़ोनिक्स व शब्द निर्माण', as: 'ধ্বনি আৰু শব্দ গঠন' },
        worksheetId: 'cvc-word-writing',
        worksheetLabel: { en: 'Short Words Read & Write', hi: 'छोटे अंग्रेज़ी शब्द शीट', as: 'চুটি ইংৰাজী শব্দ পাত' },
        offlineActivity: { en: 'Play a 5-word rhyming game at dinner (cat–hat–bat, sun–run–fun).', hi: 'खाने की मेज़ पर 5 तुकबंदी वाले शब्दों का खेल खेलें।', as: '৫টা ছন্দ মিলা শব্দৰ খেল খেলক।' },
      },
      {
        dayId: 'wed',
        dayLabel: DAYS_META.wed,
        theme: { en: 'Hindi & Assamese Matras', hi: 'मात्रा और স্বৰচিহ্ন अभ्यास', as: 'মাত্ৰা আৰু স্বৰচিহ্ন অনুশীলন' },
        minutes: 20,
        gameId: 'matra-swaracihna-quiz',
        gameLabel: { en: 'Matra & Swaracihna Quiz', hi: 'मात्रा व স্বৰচিহ্ন क्विज़', as: 'মাত্ৰা আৰু স্বৰচিহ্ন কুইজ' },
        worksheetId: 'hindi-vyanjan-tracing',
        worksheetLabel: { en: 'Hindi Vyanjan & Matras', hi: 'हिन्दी व्यंजन व मात्रा', as: 'হিন্দী ব্যঞ্জন আৰু মাত্ৰা' },
        offlineActivity: { en: 'Read 5 shop signs or storybook words aloud in your home language.', hi: 'किताब या घर की चीज़ों के 5 नाम हिंदी/असमिया में ज़ोर से पढ़ें।', as: 'গল্পৰ কিতাপৰ পৰা ৫টা অসমীয়া শব্দ ডাঙৰকৈ পঢ়ক।' },
      },
      {
        dayId: 'thu',
        dayLabel: DAYS_META.thu,
        theme: { en: 'Subtraction & Comparing', hi: 'घटाव और तुलना (< > =)', as: 'বিয়োগ আৰু তুলনা (< > =)' },
        minutes: 20,
        gameId: 'compare-numbers',
        gameLabel: { en: 'Greater Than / Less Than', hi: 'बड़ा-छोटा तुलना खेल', as: 'ডাঙৰ-সৰু তুলনা খেল' },
        worksheetId: 'compare-order-numbers',
        worksheetLabel: { en: 'Compare & Order Numbers', hi: 'तुलना व क्रम शीट', as: 'সংখ্যা তুলনা আৰু ক্ৰম' },
        offlineActivity: { en: 'Draw two playing cards and decide which number is bigger and by how much.', hi: 'दो नंबर कार्ड निकालें और बताएँ कौन सा बड़ा है और कितना अधिक है।', as: 'দুটা সংখ্যাৰ কাৰ্ড তুলি কোনটো কিমান ডাঙৰ উলিয়াওক।' },
      },
      {
        dayId: 'fri',
        dayLabel: DAYS_META.fri,
        theme: { en: 'Plants, Body & Senses', hi: 'पौधे, शरीर और इंद्रियाँ', as: 'উদ্ভিদ, শৰীৰ আৰু ইন্দ্ৰিয়' },
        minutes: 20,
        gameId: 'body-five-senses',
        gameLabel: { en: 'Human Body & 5 Senses', hi: 'मानव शरीर और पाँच इंद्रियाँ', as: 'মানৱ শৰীৰ আৰু পঞ্চইন্দ্ৰিয়' },
        worksheetId: 'plant-body-senses-sheet',
        worksheetLabel: { en: 'Plant Diagram & 5 Senses', hi: 'पौधे के भाग और इंद्रियाँ', as: 'গছৰ অংশ আৰু পঞ্চইন্দ্ৰিয়' },
        offlineActivity: { en: 'Water a potted plant together and name its roots, stem, leaves, and buds.', hi: 'गमले के पौधे को पानी दें और उसके जड़, तना व पत्ते पहचानें।', as: 'টাবৰ গছত পানী দি শিপা, কাণ্ড আৰু পাত চিনাক্ত কৰক।' },
      },
      {
        dayId: 'sat',
        dayLabel: DAYS_META.sat,
        theme: { en: 'Mazes & Picture Sudoku', hi: 'भूलभुलैया और सुडोकू', as: 'গোলকধাঁধা আৰু চুড’কু' },
        minutes: 20,
        gameId: 'mini-sudoku',
        gameLabel: { en: '4×4 Picture Sudoku', hi: '4×4 चित्र सुडोकू', as: '4×4 ছবি চুড’কু' },
        worksheetId: 'garden-maze-sudoku-sheet',
        worksheetLabel: { en: 'Garden Maze & Sudoku Sheet', hi: 'बगीचा भूलभुलैया शीट', as: 'বাগিচা গোলকধাঁধা পাত' },
        offlineActivity: { en: 'Build a small pillow obstacle maze in the living room and guide a toy car through it.', hi: 'तकियों से कमरे में छोटा रास्ता बनाएँ और खिलौना कार चलाएँ।', as: 'গাৰুৰে সৰু গোলকধাঁধা সাজি খেলনা গাড়ী চলাওক।' },
      },
      {
        dayId: 'sun',
        dayLabel: DAYS_META.sun,
        theme: { en: 'Adaptive Explorer Challenge', hi: 'स्मार्ट खोज चुनौती', as: 'স্মাৰ্ট অনুসন্ধান প্ৰত্যাহ্বান' },
        minutes: 20,
        gameId: 'adaptive-mental-math',
        gameLabel: { en: 'Adaptive Mental Math Quest', hi: 'अडैप्टिव मानसिक गणित', as: 'এডাপ্টিভ মৌখিক গণিত' },
        worksheetId: 'basic-subtraction',
        worksheetLabel: { en: 'Picture Subtraction Sheet', hi: 'चित्र घटाव अभ्यास', as: 'ছবিৰে বিয়োগ অনুশীলন' },
        offlineActivity: { en: 'Celebrate the week’s stars and let your child teach you one thing they learned!', hi: 'सप्ताह के सितारे गिनें और बच्चे से पूछें कि उसने सबसे मज़ेदार क्या सीखा!', as: 'সপ্তাহটোৰ তৰাবোৰ গণি শিশুৱে শিকা এটা নতুন কথা আপোনাক শিকাবলৈ দিয়ক!' },
      },
    ],
  },
  {
    age: '8',
    title: {
      en: 'Age 8 · Independent Adaptive Explorer Plan',
      hi: '8 वर्ष · स्वतंत्र अडैप्टिव साप्ताहिक योजना',
      as: '৮ বছৰ · স্বতন্ত্ৰ এডাপ্টিভ সাপ্তাহিক আঁচনি',
    },
    dailyDuration: { en: '25 mins/day', hi: '25 मिनट/दिन', as: '২৫ মিনিট/দিন' },
    goalSummary: {
      en: 'Multiplication & division, fractions & ₹ money, reading comprehension & grammar, coding logic, and Earth science.',
      hi: 'गुणा-भाग, भिन्न व रुपये, कहानी समझ व व्याकरण, तर्क-कोडिंग और पृथ्वी विज्ञान।',
      as: 'পূৰণ-হৰণ, ভগ্নাংশ আৰু টকা, গল্পৰ ভাৱাৰ্থ ও ব্যাকৰণ, যুক্তি ক’ডিং আৰু পৃথিৱী বিজ্ঞান।',
    },
    days: [
      {
        dayId: 'mon',
        dayLabel: DAYS_META.mon,
        theme: { en: 'Adaptive Mental Math & Tables', hi: 'अडैप्टिव मानसिक गणित और पहाड़े', as: 'এডাপ্টিভ গণিত আৰু নেওতা' },
        minutes: 25,
        gameId: 'adaptive-mental-math',
        gameLabel: { en: 'Adaptive Mental Math Quest', hi: 'अडैप्टिव मानसिक गणित', as: 'এডাপ্টিভ মৌখিক গণিত' },
        worksheetId: 'multiplication-arrays-sheet',
        worksheetLabel: { en: 'Multiplication Arrays & Tables', hi: 'गुणा ग्रिड और पहाड़े शीट', as: 'পূৰণ গ্ৰীড আৰু নেওতা' },
        offlineActivity: { en: 'Arrange 24 coins or beans into equal rows (3×8, 4×6, 2×12).', hi: '24 राजमा या सिक्कों को बराबर पंक्तियों (3×8, 4×6) में सजाएँ।', as: '২৪টা গুটি সমান শাৰীত (৩×৮, ৪×৬) সজাই পূৰণ বুজক।' },
      },
      {
        dayId: 'tue',
        dayLabel: DAYS_META.tue,
        theme: { en: 'Reading & Grammar Detective', hi: 'पठन समझ और व्याकरण', as: 'পঠন বুজাবুজি আৰু ব্যাকৰণ' },
        minutes: 25,
        gameId: 'adaptive-reading-grammar',
        gameLabel: { en: 'Reading & Grammar Detective', hi: 'रीडिंग और व्याकरण डिटेक्टिव', as: 'পঠন আৰু ব্যাকৰণ ডিটেক্টিভ' },
        worksheetId: 'reading-grammar-sheet',
        worksheetLabel: { en: 'Comprehension & Grammar Sheet', hi: 'कहानी समझ व व्याकरण शीट', as: 'গল্প বুজাবুজি আৰু ব্যাকৰণ' },
        offlineActivity: { en: 'Write a 4-sentence mini adventure story and underline every verb.', hi: '4 वाक्यों की छोटी कहानी लिखें और हर क्रिया शब्द के नीचे रेखा खींचें।', as: '৪টা বাক্যৰ এটা চুটি গল্প লিখি ক্ৰিয়া শব্দবোৰ আঁচ টানক।' },
      },
      {
        dayId: 'wed',
        dayLabel: DAYS_META.wed,
        theme: { en: 'Fractions, Time & ₹ Money', hi: 'भिन्न, समय और रुपये', as: 'ভগ্নাংশ, সময় আৰু টকা' },
        minutes: 25,
        gameId: 'adaptive-fractions-money',
        gameLabel: { en: 'Fractions, Time & Money Lab', hi: 'भिन्न, समय और रुपये लैब', as: 'ভগ্নাংশ, সময় আৰু টকা লেব' },
        worksheetId: 'fractions-money-sheet',
        worksheetLabel: { en: 'Fractions & Money Word Sheet', hi: 'भिन्न व रुपये प्रश्न शीट', as: 'ভগ্নাংশ আৰু টকাৰ অংক' },
        offlineActivity: { en: 'Play pretend grocery shop using ₹10, ₹20, and ₹50 paper notes to calculate change.', hi: 'घर में नकली दुकान खेलें और ₹100 में से बचे पैसे गिनें।', as: 'ঘৰত দোকান-খেল খেলি ₹১০০ টকাৰ বাকী হিচাপ কৰক।' },
      },
      {
        dayId: 'thu',
        dayLabel: DAYS_META.thu,
        theme: { en: 'Trilingual Writing Practice', hi: 'त्रिभाषी वाक्य लेखन', as: 'ত্ৰিভাষিক বাক্য লিখন' },
        minutes: 25,
        gameId: 'sentence-builder',
        gameLabel: { en: 'Sentence Builder', hi: 'वाक्य निर्माण खेल', as: 'বাক্য গঠন খেল' },
        worksheetId: 'trilingual-sentences-sheet',
        worksheetLabel: { en: 'Trilingual Sentences Sheet', hi: 'त्रिभाषी वाक्य लेखन शीट', as: 'ত্ৰিভাষিক বাক্য লিখন পাত' },
        offlineActivity: { en: 'Translate 3 favourite sentences aloud between English, Hindi, and Assamese.', hi: 'अपने 3 पसंदीदा वाक्यों को अंग्रेज़ी, हिंदी और असमिया में बोलें।', as: 'আপোনাৰ ৩টা প্ৰিয় বাক্য ইংৰাজী, হিন্দী আৰু অসমীয়াত কওক।' },
      },
      {
        dayId: 'fri',
        dayLabel: DAYS_META.fri,
        theme: { en: 'Earth, Water Cycle & STEM', hi: 'पृथ्वी, जल चक्र और विज्ञान', as: 'পৃথিৱী, জলচক্ৰ আৰু বিজ্ঞান' },
        minutes: 25,
        gameId: 'adaptive-science-logic',
        gameLabel: { en: 'Earth, Logic & STEM Explorer', hi: 'विज्ञान और तर्क खोजकर्ता', as: 'বিজ্ঞান আৰু যুক্তি অভিযান' },
        worksheetId: 'water-cycle-ecosystems-sheet',
        worksheetLabel: { en: 'Water Cycle & Food Chains', hi: 'जल चक्र और खाद्य श्रृंखला', as: 'জলচক্ৰ আৰু খাদ্য শৃংখল' },
        offlineActivity: { en: 'Observe condensation: put ice cubes in a steel glass and watch water droplets form outside!', hi: 'संघनन प्रयोग: स्टील के गिलास में बर्फ़ डालें और बाहर पानी की बूँदें बनते देखें!', as: 'ঘনীভৱন পৰীক্ষা: ষ্টীলৰ গিলাচত বৰফ দি বাহিৰত পানীৰ কণিকা হোৱা চাওক!' },
      },
      {
        dayId: 'sat',
        dayLabel: DAYS_META.sat,
        theme: { en: 'Coding Arrows & Logic Grids', hi: 'कोडिंग और लॉजिक पहेलियाँ', as: 'ক’ডিং আৰু যুক্তি সাঁথৰ' },
        minutes: 25,
        gameId: 'jigsaw-puzzle',
        gameLabel: { en: '16–25 Piece Nature Jigsaw', hi: '16–25 टुकड़ों का जिग्सॉ', as: '১৬–২৫ টুকুৰাৰ জিগছ’ সাঁথৰ' },
        worksheetId: 'logic-coding-grid-sheet',
        worksheetLabel: { en: 'Logic Grid & Coding Arrows', hi: 'लॉजिक ग्रिड व कोडिंग शीट', as: 'যুক্তি গ্ৰীড আৰু ক’ডিং পাত' },
        offlineActivity: { en: 'Write step-by-step arrow instructions to guide a family member from the sofa to the kitchen.', hi: 'परिवार के सदस्य के लिए सोफ़े से रसोई तक जाने का तीर-नक्शा लिखें।', as: 'ছোফাৰ পৰা পাকঘৰলৈ যোৱাৰ কাঁড়-নিৰ্দেশনা কাগজত লিখক।' },
      },
      {
        dayId: 'sun',
        dayLabel: DAYS_META.sun,
        theme: { en: 'Space, Art & Reflection', hi: 'अंतरिक्ष, कला और पुनरावृत्ति', as: 'মহাকাশ, কলা আৰু পুনৰালোচনা' },
        minutes: 25,
        gameId: 'solar-system',
        gameLabel: { en: 'Solar System Explorer', hi: 'सौरमंडल खोजकर्ता', as: 'সৌৰজগত অন্বেষণ' },
        worksheetId: 'solar-safety-habits-sheet',
        worksheetLabel: { en: 'Solar System & Habits Sheet', hi: 'सौरमंडल व अच्छी आदतें', as: 'সৌৰজগত আৰু ভাল অভ্যাস' },
        offlineActivity: { en: 'Sketch a comic strip of an astronaut visiting Mars and share it with the family.', hi: 'मंगल ग्रह पर जाने वाले अंतरिक्ष यात्री की छोटी कॉमिक बनाएँ।', as: 'মঙ্গল গ্ৰহলৈ যোৱা মহাকাশচাৰীৰ এখন সৰু কমিক আঁকক।' },
      },
    ],
  },
];

export function getWeeklyPlanByAge(age: AgeBand): AgeWeeklyPlan {
  return WEEKLY_LEARNING_PLANS.find((p) => p.age === age) ?? WEEKLY_LEARNING_PLANS[0];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildDownloadableWeeklyPlanHtml(plan: AgeWeeklyPlan, language: Language): string {
  const rows = plan.days
    .map(
      (d) => `
      <tr>
        <td><strong>${escapeHtml(tText(d.dayLabel, language))}</strong><br/><span class="muted">${d.minutes} min</span></td>
        <td><strong>${escapeHtml(tText(d.theme, language))}</strong></td>
        <td>🎮 ${escapeHtml(tText(d.gameLabel, language))}</td>
        <td>📄 ${escapeHtml(tText(d.worksheetLabel, language))}</td>
        <td>🌿 ${escapeHtml(tText(d.offlineActivity, language))}</td>
        <td class="check">☐</td>
      </tr>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="${language}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(tText(plan.title, language))} — LittleSteps Learning</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 960px; margin: 20px auto; padding: 20px; color: #1e293b; }
    header { border-bottom: 2px solid #10b981; padding-bottom: 12px; margin-bottom: 16px; }
    h1 { margin: 4px 0; font-size: 24px; }
    .sub { color: #475569; margin: 4px 0 0; font-size: 14px; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 13px; }
    th, td { border: 1px solid #cbd5e1; padding: 10px 8px; text-align: left; vertical-align: top; }
    th { background: #f8fafc; font-weight: 800; }
    .muted { color: #64748b; font-size: 11px; }
    .check { text-align: center; font-size: 20px; }
    footer { margin-top: 18px; font-size: 12px; color: #64748b; display: flex; justify-content: space-between; }
  </style>
</head>
<body>
  <header>
    <div style="font-size:12px;font-weight:700;color:#047857;">LittleSteps Learning · ${escapeHtml(tText(plan.dailyDuration, language))}</div>
    <h1>${escapeHtml(tText(plan.title, language))}</h1>
    <p class="sub">${escapeHtml(tText(plan.goalSummary, language))}</p>
  </header>
  <table>
    <thead>
      <tr>
        <th>Day</th>
        <th>Focus</th>
        <th>Interactive Game</th>
        <th>Printable Sheet</th>
        <th>Offline Home Activity</th>
        <th>Done</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>
  <footer>
    <span>LittleSteps Learning — Learn. Play. Grow.</span>
    <span>Balanced Screen + Paper Home Schedule</span>
  </footer>
</body>
</html>`;
}
