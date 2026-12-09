import { GameDifficulty, LocalizedText } from '../types/learning';

export type LittleHandsActivityId =
  | 'bead-threading'
  | 'shape-sorting'
  | 'pencil-control'
  | 'scissor-practice'
  | 'play-dough'
  | 'pattern-building'
  | 'pinboard-patterns'
  | 'drag-drop-puzzle'
  | 'object-placement'
  | 'hand-eye-catch';

export interface LittleHandsActivityMeta {
  id: LittleHandsActivityId;
  code: string;
  emoji: string;
  pastelBg: string;
  borderClass: string;
  ageTag: LocalizedText;
  title: LocalizedText;
  shortDesc: LocalizedText;
  audioInstruction: LocalizedText;
}

export const LITTLE_HANDS_ACTIVITIES: LittleHandsActivityMeta[] = [
  {
    id: 'bead-threading',
    code: 'A',
    emoji: '📿',
    pastelBg: 'bg-[#FFF0F5]',
    borderClass: 'border-pink-200',
    ageTag: { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ', bn: '৪–৮ বছর' },
    title: {
      en: 'Bead Threading',
      hi: 'मोती पिरोना',
      as: 'মণি গাঁথা',
      bn: 'পুঁতি গাঁথা',
    },
    shortDesc: {
      en: 'Drag or tap colourful beads onto the string to match cheerful colour patterns.',
      hi: 'सुंदर रंग पैटर्न बनाने के लिए रंगीन मोतियों को धागे में पिरोएँ।',
      as: 'ধুনীয়া ৰঙৰ আৰ্হি বনাবলৈ ৰঙীন মণিবোৰ সূতাত গাঁথক।',
      bn: 'সুন্দর রঙের প্যাটার্ন বানাতে রঙিন পুঁতিগুলো সুতোয় গাঁথো।',
    },
    audioInstruction: {
      en: 'Drag or tap the matching coloured bead onto the string to finish the necklace pattern!',
      hi: 'पैटर्न पूरा करने के लिए सही रंग के मोती को धागे पर रखें या टैप करें!',
      as: 'আৰ্হিটো সম্পূৰ্ণ কৰিবলৈ সঠিক ৰঙৰ মণিটো সূতাত লগাওক!',
      bn: 'প্যাটার্নটি সম্পূর্ণ করতে সঠিক রঙের পুঁতিটি সুতোয় বসাও বা ট্যাপ করো!',
    },
  },
  {
    id: 'shape-sorting',
    code: 'B',
    emoji: '🔷',
    pastelBg: 'bg-[#EAF6FF]',
    borderClass: 'border-sky-200',
    ageTag: { en: 'Ages 4–7', hi: '4–7 वर्ष', as: '৪–৭ বছৰ', bn: '৪–৭ বছর' },
    title: {
      en: 'Shape Sorting',
      hi: 'आकृति छाँटना',
      as: 'আকৃতি সজোৱা',
      bn: 'আকৃতি সাজানো',
    },
    shortDesc: {
      en: 'Move circles, squares, triangles, stars, and hearts into their matching outlines.',
      hi: 'गोला, वर्ग, त्रिभुज और अन्य आकृतियों को उनकी सही जगह पर रखें।',
      as: 'বৃত্ত, বৰ্গ, ত্ৰিভুজ আৰু অন্যান্য আকৃতিবোৰ সঠিক খালী ঠাইত বহাওক।',
      bn: 'বৃত্ত, বর্গ, ত্রিভুজ ও অন্যান্য আকৃতি তাদের সঠিক ঘরে বসাও।',
    },
    audioInstruction: {
      en: 'Pick a colourful shape and place it into the matching dotted shape frame!',
      hi: 'एक रंगीन आकृति चुनें और उसे सही डॉटेड फ्रेम में रखें!',
      as: 'এটা ৰঙীন আকৃতি বাছি তাৰ মিল থকা ঠাইত থওক!',
      bn: 'একটি রঙিন আকৃতি বেছে তার মিল থাকা ঘরে বসাও!',
    },
  },
  {
    id: 'pencil-control',
    code: 'C',
    emoji: '✏️',
    pastelBg: 'bg-[#FEF6E0]',
    borderClass: 'border-amber-200',
    ageTag: { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ', bn: '৪–৮ বছর' },
    title: {
      en: 'Pencil Control',
      hi: 'पेंसिल नियंत्रण',
      as: 'পেঞ্চিল নিয়ন্ত্ৰণ',
      bn: 'পেন্সিল নিয়ন্ত্রণ',
    },
    shortDesc: {
      en: 'Trace straight lines, curves, zigzags, waves, and loops along dotted paths.',
      hi: 'सीधी, घुमावदार, ज़िगज़ैग, तरंग और लूप रेखाओं पर धीरे-धीरे पेंसिल चलाएँ।',
      as: 'পোন, বক্ৰ, জিগজেগ, ঢৌ আৰু পাকখোৱা বিন্দু ৰেখাত পেঞ্চিল চলাওক।',
      bn: 'সোজা, বাঁকা, জিগজ্যাগ, ঢেউ ও লুপ বিন্দু রেখায় ধীরে ধীরে পেন্সিল চালাও।',
    },
    audioInstruction: {
      en: 'Start at the green dot and trace smoothly along the dotted path to the star!',
      hi: 'हरे बिंदु से शुरू करें और डॉटेड रास्ते पर चलते हुए सितारे तक पहुँचें!',
      as: 'সেউজীয়া বিন্দুৰ পৰা আৰম্ভ কৰি বিন্দু ৰেখাৰে তৰাটোলৈ যাওক!',
      bn: 'সবুজ বিন্দু থেকে শুরু করে বিন্দু রেখা বরাবর তারার কাছে যাও!',
    },
  },
  {
    id: 'scissor-practice',
    code: 'D',
    emoji: '✂️',
    pastelBg: 'bg-[#EBFBF2]',
    borderClass: 'border-emerald-200',
    ageTag: { en: 'Ages 4–7', hi: '4–7 वर्ष', as: '৪–৭ বছৰ', bn: '৪–৭ বছর' },
    title: {
      en: 'Virtual Scissor Practice',
      hi: 'वर्चुअल कैंची अभ्यास',
      as: 'ভাৰ্চুৱেল কেঁচী অনুশীলন',
      bn: 'ভার্চুয়াল কাঁচি অনুশীলন',
    },
    shortDesc: {
      en: 'Guide safe virtual scissors along dotted cutting lines to snip fun paper shapes.',
      hi: 'सुरक्षित वर्चुअल कैंची को डॉटेड काटने की रेखाओं पर चलाकर कागज़ काटें।',
      as: 'সুৰক্ষিত ভাৰ্চুৱেল কেঁচীৰে বিন্দু ৰেখাত কাগজ কটাৰ অনুশীলন কৰক।',
      bn: 'নিরাপদ ভার্চুয়াল কাঁচি বিন্দু রেখায় চালিয়ে কাগজের সুন্দর আকৃতি কাটো।',
    },
    audioInstruction: {
      en: 'Slide your finger or mouse along the dotted line to snip the paper safely!',
      hi: 'कागज़ को सुरक्षित रूप से काटने के लिए डॉटेड लाइन के साथ उँगली या माउस चलाएँ!',
      as: 'কাগজখন কাটিবলৈ বিন্দু ৰেখাৰ ওপৰেৰে আঙুলি বা মাউছ চলাওক!',
      bn: 'কাগজটি নিরাপদে কাটতে বিন্দু রেখা ধরে আঙুল বা মাউস চালাও!',
    },
  },
  {
    id: 'play-dough',
    code: 'E',
    emoji: '🫧',
    pastelBg: 'bg-[#F3EEFF]',
    borderClass: 'border-violet-200',
    ageTag: { en: 'Ages 4–7', hi: '4–7 वर्ष', as: '৪–৭ বছৰ', bn: '৪–৭ বছর' },
    title: {
      en: 'Play Dough Studio',
      hi: 'प्ले-डो स्टूडियो',
      as: 'প্লে-ড’ ষ্টুডিঅ’',
      bn: 'প্লে-ডো স্টুডিও',
    },
    shortDesc: {
      en: 'Squish colourful virtual clay onto molds to sculpt shapes, numbers, and letters.',
      hi: 'रंगीन वर्चुअल क्ले दबाकर आकृतियाँ, संख्याएँ और अक्षर बनाएँ।',
      as: 'ৰঙীন ভাৰ্চুৱেল মাটিৰে আকৃতি, সংখ্যা আৰু আখৰ গঢ়ি তোলক।',
      bn: 'রঙিন ভার্চুয়াল ক্লে দিয়ে আকৃতি, সংখ্যা আর অক্ষর গড়ে তোলো।',
    },
    audioInstruction: {
      en: 'Pick a bright dough colour and tap every dotted circle to sculpt your clay shape!',
      hi: 'चमकदार क्ले का रंग चुनें और आकार बनाने के लिए हर गोले पर टैप करें!',
      as: 'উজ্জ্বল মাটিৰ ৰং বাছি আকৃতি সাজিবলৈ প্ৰতিটো বৃত্তত টেপ কৰক!',
      bn: 'সুন্দর ক্লে-র রং বেছে আকৃতি বানাতে প্রতিটি বৃত্তে ট্যাপ করো!',
    },
  },
  {
    id: 'pattern-building',
    code: 'F',
    emoji: '🌈',
    pastelBg: 'bg-[#FFF5E4]',
    borderClass: 'border-orange-200',
    ageTag: { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ', bn: '৪–৮ বছর' },
    title: {
      en: 'Pattern Building',
      hi: 'पैटर्न बनाना',
      as: 'আৰ্হি নিৰ্মাণ',
      bn: 'প্যাটার্ন তৈরি',
    },
    shortDesc: {
      en: 'Complete colour sequences, shape trains, and playful object patterns.',
      hi: 'रंग, आकृति और प्यारी वस्तुओं के क्रम को पूरा करें।',
      as: 'ৰং, আকৃতি আৰু বস্তুৰ ক্ৰম সম্পূৰ্ণ কৰক।',
      bn: 'রং, আকৃতি আর মজার জিনিসের প্যাটার্ন সম্পূর্ণ করো।',
    },
    audioInstruction: {
      en: 'Look closely at the sequence and tap what comes next to complete the pattern!',
      hi: 'क्रम को ध्यान से देखें और पैटर्न पूरा करने के लिए अगला सही विकल्प चुनें!',
      as: 'ক্ৰমটো ভালদৰে চাই পাছত কি আহিব বাছি লওক!',
      bn: 'ক্রমটি মন দিয়ে দেখো আর প্যাটার্ন পূর্ণ করতে পরের সঠিকটি বাছো!',
    },
  },
  {
    id: 'pinboard-patterns',
    code: 'G',
    emoji: '📌',
    pastelBg: 'bg-[#EAFAF7]',
    borderClass: 'border-teal-200',
    ageTag: { en: 'Ages 5–8', hi: '5–8 वर्ष', as: '৫–৮ বছৰ', bn: '৫–৮ বছর' },
    title: {
      en: 'Pinboard Patterns',
      hi: 'पिनबोर्ड पैटर्न',
      as: 'পিনবৰ্ড আৰ্হি',
      bn: 'পিনবোর্ড প্যাটার্ন',
    },
    shortDesc: {
      en: 'Place colourful virtual pegs onto the pegboard to copy the picture design.',
      hi: 'तस्वीर की तरह रंगीन पेग लगाकर अपना पिनबोर्ड पैटर्न तैयार करें।',
      as: 'ছবিখনৰ দৰে ৰঙীন পেগ লগাই আপোনাৰ পিনবৰ্ড সজাওক।',
      bn: 'নমুনা ছবির মতো রঙিন পেগ বসিয়ে তোমার পিনবোর্ড সাজাও।',
    },
    audioInstruction: {
      en: 'Choose a peg colour and tap the matching holes on your board to copy the design!',
      hi: 'पेग का रंग चुनें और डिज़ाइन की नकल करने के लिए सही छेद पर टैप करें!',
      as: 'পেগৰ ৰং বাছি নমুনাখনৰ দৰে সঠিক বিন্ধাত টেপ কৰক!',
      bn: 'পেগের রং বেছে নমুনার মতো সঠিক ঘরে ট্যাপ করে বসাও!',
    },
  },
  {
    id: 'drag-drop-puzzle',
    code: 'H',
    emoji: '🧩',
    pastelBg: 'bg-[#EEF2FF]',
    borderClass: 'border-indigo-200',
    ageTag: { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ', bn: '৪–৮ বছর' },
    title: {
      en: 'Drag and Drop',
      hi: 'ड्रैग एंड ड्रॉप पहेली',
      as: 'টানি বহুওৱা সাঁথৰ',
      bn: 'ড্র্যাগ অ্যান্ড ড্রপ ধাঁধা',
    },
    shortDesc: {
      en: 'Move cheerful picture pieces into their matching shadow outlines to finish the scene.',
      hi: 'दृश्य पूरा करने के लिए चित्र के टुकड़ों को उनकी सही छाया में रखें।',
      as: 'দৃশ্যটো সম্পূৰ্ণ কৰিবলৈ ছবিবোৰ সিহঁতৰ ছাঁত মিলাই বহাওক।',
      bn: 'ছবিটি পূর্ণ করতে প্রতিটি টুকরো তার মিল থাকা ছায়ায় বসাও।',
    },
    audioInstruction: {
      en: 'Drag or tap each picture piece into its matching outline to complete the puzzle!',
      hi: 'पहेली पूरी करने के लिए हर टुकड़े को उसके सही आउटलाइन में रखें!',
      as: 'সাঁথৰটো পূৰ কৰিবলৈ প্ৰতিটো টুকুৰা সঠিক ঠাইত বহাওক!',
      bn: 'ধাঁধাটি সম্পূর্ণ করতে প্রতিটি টুকরো সঠিক আউটলাইনে বসাও!',
    },
  },
  {
    id: 'object-placement',
    code: 'I',
    emoji: '🧺',
    pastelBg: 'bg-[#FEF9C3]',
    borderClass: 'border-yellow-300',
    ageTag: { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ', bn: '৪–৮ বছর' },
    title: {
      en: 'Object Placement',
      hi: 'वस्तु सजाना',
      as: 'বস্তু সজোৱা খেল',
      bn: 'জিনিস সাজানো',
    },
    shortDesc: {
      en: 'Arrange fruits, animals, and toys into their cosy designated spots.',
      hi: 'फलों, जानवरों और खिलौनों को उनकी सही जगह पर सजाएँ।',
      as: 'ফল, জন্তু আৰু খেলনাবোৰ সিহঁতৰ নিৰ্দিষ্ট ঠাইত সজাওক।',
      bn: 'ফল, প্রাণী আর খেলনাগুলো তাদের সঠিক জায়গায় সাজিয়ে রাখো।',
    },
    audioInstruction: {
      en: 'Put each fruit, animal, or toy into the place where it belongs!',
      hi: 'हर फल, जानवर या खिलौने को उसकी सही जगह पर रखें!',
      as: 'প্ৰতিটো ফল, জন্তু বা খেলনা সঠিক ঠাইত থওক!',
      bn: 'প্রতিটি ফল, প্রাণী বা খেলনা তার সঠিক জায়গায় রাখো!',
    },
  },
  {
    id: 'hand-eye-catch',
    code: 'J',
    emoji: '🎯',
    pastelBg: 'bg-[#ECFEFF]',
    borderClass: 'border-cyan-200',
    ageTag: { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ', bn: '৪–৮ বছর' },
    title: {
      en: 'Hand-Eye Coordination',
      hi: 'हाथ-आँख तालमेल',
      as: 'হাত-চকুৰ সমন্বয়',
      bn: 'হাত-চোখের সমন্বয়',
    },
    shortDesc: {
      en: 'Follow gently floating shapes and tap to catch the target objects — no timer stress!',
      hi: 'धीरे-धीरे तैरती आकृतियों को देखकर सही लक्ष्य को पकड़ें — बिना किसी टाइमर दबाव के!',
      as: 'লাহে লাহে নামি অহা সঠিক আকৃতিবোৰ ধৰক — কোনো সময়ৰ চাপ নাই!',
      bn: 'ধীরে ধীরে ভেসে আসা সঠিক আকৃতিগুলো ট্যাপ করে ধরো — কোনো সময়ের চাপ নেই!',
    },
    audioInstruction: {
      en: 'Watch the target at the top and gently tap matching floating shapes to catch them!',
      hi: 'ऊपर दिखाए लक्ष्य को देखें और उसी से मेल खाती तैरती आकृतियों को टैप करें!',
      as: 'ওপৰত দেখুওৱা লক্ষ্যটো চাই মিল থকা আকৃতিবোৰত টেপ কৰক!',
      bn: 'উপরে দেখানো লক্ষ্যটি দেখো আর মিল থাকা ভাসমান আকৃতিগুলোতে ট্যাপ করো!',
    },
  },
];

// --- A. Bead Threading Data ---
export interface BeadColor {
  id: string;
  hex: string;
  ring: string;
  label: LocalizedText;
}

export const BEAD_COLORS: BeadColor[] = [
  { id: 'coral', hex: '#F43F5E', ring: '#BE123C', label: { en: 'Red', hi: 'लाल', as: 'ৰঙা', bn: 'লাল' } },
  { id: 'sun', hex: '#F59E0B', ring: '#B45309', label: { en: 'Yellow', hi: 'पीला', as: 'হালধীয়া', bn: 'হলুদ' } },
  { id: 'sky', hex: '#38BDF8', ring: '#0369A1', label: { en: 'Blue', hi: 'नीला', as: 'নীলা', bn: 'নীল' } },
  { id: 'mint', hex: '#34D399', ring: '#047857', label: { en: 'Green', hi: 'हरा', as: 'সেউজীয়া', bn: 'সবুজ' } },
  { id: 'lavender', hex: '#A78BFA', ring: '#6D28D9', label: { en: 'Purple', hi: 'बैंगनी', as: 'বেঙুনীয়া', bn: 'বেগুনি' } },
];

export const BEAD_PATTERNS: Record<GameDifficulty, string[][]> = {
  easy: [
    ['coral', 'sun', 'coral', 'sun'],
    ['sky', 'mint', 'sky', 'mint'],
    ['lavender', 'sun', 'lavender', 'sun'],
  ],
  medium: [
    ['coral', 'sun', 'sky', 'coral', 'sun', 'sky'],
    ['mint', 'lavender', 'coral', 'mint', 'lavender', 'coral'],
  ],
  hard: [
    ['coral', 'coral', 'sky', 'mint', 'coral', 'coral', 'sky', 'mint'],
    ['sun', 'lavender', 'mint', 'sky', 'sun', 'lavender', 'mint', 'sky'],
  ],
};

// --- B. Shape Sorting Data ---
export type SortShapeType = 'circle' | 'square' | 'triangle' | 'star' | 'heart' | 'diamond';

export interface SortShapeItem {
  id: SortShapeType;
  color: string;
  label: LocalizedText;
}

export const SORT_SHAPES: SortShapeItem[] = [
  { id: 'circle', color: '#F43F5E', label: { en: 'Circle', hi: 'गोला', as: 'বৃত্ত', bn: 'বৃত্ত' } },
  { id: 'square', color: '#3B82F6', label: { en: 'Square', hi: 'वर्ग', as: 'বৰ্গ', bn: 'বর্গ' } },
  { id: 'triangle', color: '#10B981', label: { en: 'Triangle', hi: 'त्रिभुज', as: 'ত্ৰিভুজ', bn: 'ত্রিভুজ' } },
  { id: 'star', color: '#F59E0B', label: { en: 'Star', hi: 'सितारा', as: 'তৰা', bn: 'তারা' } },
  { id: 'heart', color: '#EC4899', label: { en: 'Heart', hi: 'दिल', as: 'হৃদয়', bn: 'হৃদয়' } },
  { id: 'diamond', color: '#8B5CF6', label: { en: 'Diamond', hi: 'हीरा', as: 'হীৰা', bn: 'হীরা' } },
];

export const SHAPE_SORT_COUNTS: Record<GameDifficulty, number> = {
  easy: 3,
  medium: 4,
  hard: 6,
};

// --- C. Pencil Control Paths (ViewBox 0 0 600 260) ---
export interface TracePathSpec {
  id: string;
  kind: 'straight' | 'curved' | 'zigzag' | 'waves' | 'loops';
  difficulty: GameDifficulty;
  emojiStart: string;
  emojiEnd: string;
  label: LocalizedText;
  svgPath: string;
  checkpoints: { x: number; y: number }[];
}

export const PENCIL_CONTROL_PATHS: TracePathSpec[] = [
  {
    id: 'straight-easy',
    kind: 'straight',
    difficulty: 'easy',
    emojiStart: '🐝',
    emojiEnd: '🌻',
    label: { en: 'Straight Line', hi: 'सीधी रेखा', as: 'পোন ৰেখা', bn: 'সোজা রেখা' },
    svgPath: 'M 60 130 L 540 130',
    checkpoints: [
      { x: 60, y: 130 }, { x: 140, y: 130 }, { x: 220, y: 130 },
      { x: 300, y: 130 }, { x: 380, y: 130 }, { x: 460, y: 130 }, { x: 540, y: 130 },
    ],
  },
  {
    id: 'curved-easy',
    kind: 'curved',
    difficulty: 'easy',
    emojiStart: '🐸',
    emojiEnd: '🪷',
    label: { en: 'Rainbow Arch', hi: 'इंद्रधनुष वक्र', as: 'ৰামধেনু বক্ৰ', bn: 'রামধনু বাঁক' },
    svgPath: 'M 60 200 Q 300 20 540 200',
    checkpoints: [
      { x: 60, y: 200 }, { x: 130, y: 140 }, { x: 210, y: 115 },
      { x: 300, y: 110 }, { x: 390, y: 115 }, { x: 470, y: 140 }, { x: 540, y: 200 },
    ],
  },
  {
    id: 'zigzag-medium',
    kind: 'zigzag',
    difficulty: 'medium',
    emojiStart: '🚗',
    emojiEnd: '🏠',
    label: { en: 'Mountain Zigzag', hi: 'पहाड़ ज़िगज़ैग', as: 'পাহাৰ জিগজেগ', bn: 'পাহাড়ি জিগজ্যাগ' },
    svgPath: 'M 60 190 L 160 70 L 260 190 L 360 70 L 460 190 L 540 95',
    checkpoints: [
      { x: 60, y: 190 }, { x: 110, y: 130 }, { x: 160, y: 70 },
      { x: 210, y: 130 }, { x: 260, y: 190 }, { x: 310, y: 130 },
      { x: 360, y: 70 }, { x: 410, y: 130 }, { x: 460, y: 190 }, { x: 540, y: 95 },
    ],
  },
  {
    id: 'waves-medium',
    kind: 'waves',
    difficulty: 'medium',
    emojiStart: '⛵',
    emojiEnd: '🏝️',
    label: { en: 'Ocean Waves', hi: 'समुद्री तरंगें', as: 'সাগৰৰ ঢৌ', bn: 'সাগরের ঢেউ' },
    svgPath: 'M 55 130 Q 115 50 175 130 T 295 130 T 415 130 T 535 130',
    checkpoints: [
      { x: 55, y: 130 }, { x: 115, y: 90 }, { x: 175, y: 130 },
      { x: 235, y: 170 }, { x: 295, y: 130 }, { x: 355, y: 90 },
      { x: 415, y: 130 }, { x: 475, y: 170 }, { x: 535, y: 130 },
    ],
  },
  {
    id: 'loops-hard',
    kind: 'loops',
    difficulty: 'hard',
    emojiStart: '🦋',
    emojiEnd: '🌸',
    label: { en: 'Butterfly Loops', hi: 'तितली के लूप', as: 'পখিলাৰ পাক', bn: 'প্রজাপতির লুপ' },
    svgPath: 'M 60 175 C 120 55, 220 55, 190 155 C 165 225, 285 225, 310 120 C 335 45, 445 45, 430 155 C 420 215, 500 205, 540 120',
    checkpoints: [
      { x: 60, y: 175 }, { x: 140, y: 90 }, { x: 190, y: 155 },
      { x: 245, y: 195 }, { x: 310, y: 120 }, { x: 385, y: 80 },
      { x: 430, y: 155 }, { x: 490, y: 180 }, { x: 540, y: 120 },
    ],
  },
];

// --- D. Virtual Scissor Practice ---
export interface ScissorCutSpec {
  id: string;
  difficulty: GameDifficulty;
  paperColor: string;
  title: LocalizedText;
  svgPath: string;
  points: { x: number; y: number }[];
}

export const SCISSOR_CUT_SPECS: ScissorCutSpec[] = [
  {
    id: 'snip-straight',
    difficulty: 'easy',
    paperColor: '#FEF3C7',
    title: { en: 'Snip Straight Ribbon', hi: 'सीधी पट्टी काटें', as: 'পোন ফিতা কাটক', bn: 'সোজা ফিতা কাটো' },
    svgPath: 'M 70 130 L 530 130',
    points: [
      { x: 70, y: 130 }, { x: 146, y: 130 }, { x: 223, y: 130 },
      { x: 300, y: 130 }, { x: 376, y: 130 }, { x: 453, y: 130 }, { x: 530, y: 130 },
    ],
  },
  {
    id: 'snip-wave',
    difficulty: 'medium',
    paperColor: '#E0F2FE',
    title: { en: 'Snip Wavy Banner', hi: 'लहरदार पट्टी काटें', as: 'ঢৌখেলোৱা ফিতা কাটক', bn: 'ঢেউখেলানো ফিতা কাটো' },
    svgPath: 'M 70 130 Q 150 65 230 130 T 390 130 T 530 130',
    points: [
      { x: 70, y: 130 }, { x: 150, y: 98 }, { x: 230, y: 130 },
      { x: 310, y: 162 }, { x: 390, y: 130 }, { x: 460, y: 98 }, { x: 530, y: 130 },
    ],
  },
  {
    id: 'snip-triangle',
    difficulty: 'hard',
    paperColor: '#FCE7F3',
    title: { en: 'Cut Out a Paper Triangle', hi: 'कागज़ का त्रिभुज काटें', as: 'কাগজৰ ত্ৰিভুজ কাটক', bn: 'কাগজের ত্রিভুজ কাটো' },
    svgPath: 'M 300 40 L 450 220 L 150 220 Z',
    points: [
      { x: 300, y: 40 }, { x: 375, y: 130 }, { x: 450, y: 220 },
      { x: 300, y: 220 }, { x: 150, y: 220 }, { x: 225, y: 130 }, { x: 300, y: 40 },
    ],
  },
];

// --- E. Play Dough Studio Molds ---
export interface PlayDoughMold {
  id: string;
  difficulty: GameDifficulty;
  category: 'shape' | 'number' | 'letter';
  label: LocalizedText;
  dots: { x: number; y: number }[]; // normalized 0..100 coordinates
}

export const PLAY_DOUGH_MOLDS: PlayDoughMold[] = [
  {
    id: 'mold-circle',
    difficulty: 'easy',
    category: 'shape',
    label: { en: 'Clay Circle', hi: 'क्ले गोला', as: 'মাটিৰ বৃত্ত', bn: 'ক্লে বৃত্ত' },
    dots: [
      { x: 50, y: 16 }, { x: 74, y: 26 }, { x: 84, y: 50 }, { x: 74, y: 74 },
      { x: 50, y: 84 }, { x: 26, y: 74 }, { x: 16, y: 50 }, { x: 26, y: 26 },
    ],
  },
  {
    id: 'mold-triangle',
    difficulty: 'easy',
    category: 'shape',
    label: { en: 'Clay Triangle', hi: 'क्ले त्रिभुज', as: 'মাটিৰ ত্ৰিভুজ', bn: 'ক্লে ত্রিভুজ' },
    dots: [
      { x: 50, y: 16 }, { x: 64, y: 40 }, { x: 78, y: 64 }, { x: 84, y: 80 },
      { x: 60, y: 80 }, { x: 40, y: 80 }, { x: 16, y: 80 }, { x: 30, y: 50 },
    ],
  },
  {
    id: 'mold-num-3',
    difficulty: 'medium',
    category: 'number',
    label: { en: 'Clay Number 3', hi: 'क्ले संख्या 3', as: 'মাটিৰ সংখ্যা ৩', bn: 'ক্লে সংখ্যা ৩' },
    dots: [
      { x: 30, y: 20 }, { x: 54, y: 18 }, { x: 70, y: 30 }, { x: 52, y: 48 },
      { x: 72, y: 66 }, { x: 56, y: 82 }, { x: 30, y: 80 },
    ],
  },
  {
    id: 'mold-letter-a',
    difficulty: 'medium',
    category: 'letter',
    label: { en: 'Clay Letter A', hi: 'क्ले अक्षर A', as: 'মাটিৰ আখৰ A', bn: 'ক্লে অক্ষর A' },
    dots: [
      { x: 50, y: 16 }, { x: 38, y: 42 }, { x: 26, y: 68 }, { x: 20, y: 84 },
      { x: 62, y: 42 }, { x: 74, y: 68 }, { x: 80, y: 84 }, { x: 42, y: 58 }, { x: 58, y: 58 },
    ],
  },
  {
    id: 'mold-star',
    difficulty: 'hard',
    category: 'shape',
    label: { en: 'Clay Star', hi: 'क्ले सितारा', as: 'মাটিৰ তৰা', bn: 'ক্লে তারা' },
    dots: [
      { x: 50, y: 12 }, { x: 60, y: 36 }, { x: 86, y: 38 }, { x: 66, y: 56 },
      { x: 74, y: 84 }, { x: 50, y: 68 }, { x: 26, y: 84 }, { x: 34, y: 56 },
      { x: 14, y: 38 }, { x: 40, y: 36 },
    ],
  },
  {
    id: 'mold-letter-s',
    difficulty: 'hard',
    category: 'letter',
    label: { en: 'Clay Letter S', hi: 'क्ले अक्षर S', as: 'মাটিৰ আখৰ S', bn: 'ক্লে অক্ষর S' },
    dots: [
      { x: 70, y: 22 }, { x: 48, y: 16 }, { x: 28, y: 28 }, { x: 36, y: 46 },
      { x: 56, y: 54 }, { x: 72, y: 68 }, { x: 54, y: 84 }, { x: 28, y: 80 },
    ],
  },
];

// --- F. Pattern Building ---
export interface PatternChallenge {
  id: string;
  difficulty: GameDifficulty;
  kind: 'colour' | 'shape' | 'object';
  sequence: string[]; // '?' indicates missing slot
  answers: string[];
  choices: string[];
}

export const PATTERN_CHALLENGES: Record<GameDifficulty, PatternChallenge[]> = {
  easy: [
    { id: 'pat-e1', difficulty: 'easy', kind: 'colour', sequence: ['🔴', '🟡', '🔴', '🟡', '?'], answers: ['🔴'], choices: ['🔴', '🟡', '🔵'] },
    { id: 'pat-e2', difficulty: 'easy', kind: 'shape', sequence: ['⭐', '🔺', '⭐', '🔺', '?'], answers: ['⭐'], choices: ['⭐', '🔺', '🟦'] },
    { id: 'pat-e3', difficulty: 'easy', kind: 'object', sequence: ['🍎', '🍌', '🍎', '🍌', '?'], answers: ['🍎'], choices: ['🍎', '🍌', '🍇'] },
  ],
  medium: [
    { id: 'pat-m1', difficulty: 'medium', kind: 'colour', sequence: ['🔴', '🔵', '🟢', '🔴', '🔵', '?'], answers: ['🟢'], choices: ['🔴', '🔵', '🟢', '🟡'] },
    { id: 'pat-m2', difficulty: 'medium', kind: 'shape', sequence: ['🟦', '⭐', '🟢', '🟦', '?', '🟢'], answers: ['⭐'], choices: ['🟦', '⭐', '🟢', '🔺'] },
    { id: 'pat-m3', difficulty: 'medium', kind: 'object', sequence: ['🐝', '🌸', '🦋', '🐝', '🌸', '?'], answers: ['🦋'], choices: ['🐝', '🌸', '🦋', '🍀'] },
  ],
  hard: [
    { id: 'pat-h1', difficulty: 'hard', kind: 'colour', sequence: ['🟣', '🟣', '🟡', '🟣', '?', '?'], answers: ['🟣', '🟡'], choices: ['🟣', '🟡', '🔵', '🟢'] },
    { id: 'pat-h2', difficulty: 'hard', kind: 'object', sequence: ['🚀', '🌙', '⭐', '🚀', '?', '?'], answers: ['🌙', '⭐'], choices: ['🚀', '🌙', '⭐', '☀️'] },
  ],
};

// --- G. Pinboard Patterns ---
export interface PinboardSpec {
  id: string;
  difficulty: GameDifficulty;
  size: number; // 3, 4, or 5
  title: LocalizedText;
  grid: (string | null)[]; // length size*size, color hex or null
}

export const PINBOARD_SPECS: PinboardSpec[] = [
  {
    id: 'pin-easy-plus',
    difficulty: 'easy',
    size: 3,
    title: { en: 'Happy Plus Sign', hi: 'प्लस का निशान', as: 'যোগ চিহ্ন', bn: 'সুন্দর যোগ চিহ্ন' },
    grid: [
      null, '#F43F5E', null,
      '#F43F5E', '#F59E0B', '#F43F5E',
      null, '#F43F5E', null,
    ],
  },
  {
    id: 'pin-medium-house',
    difficulty: 'medium',
    size: 4,
    title: { en: 'Little Roof & Walls', hi: 'छोटा घर पैटर्न', as: 'সৰু ঘৰৰ আৰ্হি', bn: 'ছোট বাড়ির নকশা' },
    grid: [
      null, '#F43F5E', '#F43F5E', null,
      '#F43F5E', '#F59E0B', '#F59E0B', '#F43F5E',
      null, '#38BDF8', '#38BDF8', null,
      null, '#38BDF8', '#38BDF8', null,
    ],
  },
  {
    id: 'pin-hard-flower',
    difficulty: 'hard',
    size: 5,
    title: { en: 'Garden Flower Pegs', hi: 'बगीचे का फूल', as: 'বাগিচাৰ ফুল', bn: 'বাগানের ফুল' },
    grid: [
      null, null, '#EC4899', null, null,
      null, '#EC4899', '#F59E0B', '#EC4899', null,
      null, null, '#EC4899', null, null,
      null, null, '#10B981', null, null,
      null, '#10B981', '#10B981', '#10B981', null,
    ],
  },
];

// --- H. Drag and Drop Outline Puzzles ---
export interface OutlinePuzzlePiece {
  id: string;
  emoji: string;
  label: LocalizedText;
}

export interface OutlinePuzzleSpec {
  id: string;
  difficulty: GameDifficulty;
  sceneTitle: LocalizedText;
  pieces: OutlinePuzzlePiece[];
}

export const OUTLINE_PUZZLES: Record<GameDifficulty, OutlinePuzzleSpec> = {
  easy: {
    id: 'outline-garden',
    difficulty: 'easy',
    sceneTitle: { en: 'Sunny Garden', hi: 'धूप भरा बगीचा', as: 'ৰ’দৰ বাগিচা', bn: 'রোদেলা বাগান' },
    pieces: [
      { id: 'sun', emoji: '☀️', label: { en: 'Sun', hi: 'सूरज', as: 'বেলি', bn: 'সূর্য' } },
      { id: 'flower', emoji: '🌻', label: { en: 'Sunflower', hi: 'सूरजमुखी', as: 'সূৰ্যমুখী', bn: 'সূর্যমুখী' } },
      { id: 'butterfly', emoji: '🦋', label: { en: 'Butterfly', hi: 'तितली', as: 'পখিলা', bn: 'প্রজাপতি' } },
      { id: 'tree', emoji: '🌳', label: { en: 'Tree', hi: 'पेड़', as: 'গছ', bn: 'গাছ' } },
    ],
  },
  medium: {
    id: 'outline-ocean',
    difficulty: 'medium',
    sceneTitle: { en: 'Ocean Friends', hi: 'समुद्र के दोस्त', as: 'সাগৰৰ বন্ধু', bn: 'সাগরের বন্ধুরা' },
    pieces: [
      { id: 'whale', emoji: '🐋', label: { en: 'Whale', hi: 'व्हेल', as: 'তিমি', bn: 'তিমি' } },
      { id: 'fish', emoji: '🐠', label: { en: 'Fish', hi: 'मछली', as: 'মাছ', bn: 'মাছ' } },
      { id: 'octopus', emoji: '🐙', label: { en: 'Octopus', hi: 'ऑक्टोपस', as: 'অক্টোপাছ', bn: 'অক্টোপাস' } },
      { id: 'turtle', emoji: '🐢', label: { en: 'Turtle', hi: 'कछुआ', as: 'কাছ', bn: 'কচ্ছপ' } },
      { id: 'boat', emoji: '⛵', label: { en: 'Boat', hi: 'नाव', as: 'নাও', bn: 'নৌকা' } },
    ],
  },
  hard: {
    id: 'outline-space',
    difficulty: 'hard',
    sceneTitle: { en: 'Space Explorer', hi: 'अंतरिक्ष यात्रा', as: 'মহাকাশ যাত্ৰা', bn: 'মহাকাশ ভ্রমণ' },
    pieces: [
      { id: 'rocket', emoji: '🚀', label: { en: 'Rocket', hi: 'रॉकेट', as: 'ৰকেট', bn: 'রকেট' } },
      { id: 'planet', emoji: '🪐', label: { en: 'Planet', hi: 'ग्रह', as: 'গ্ৰহ', bn: 'গ্রহ' } },
      { id: 'moon', emoji: '🌙', label: { en: 'Moon', hi: 'चाँद', as: 'জোন', bn: 'চাঁদ' } },
      { id: 'star', emoji: '⭐', label: { en: 'Star', hi: 'तारा', as: 'তৰা', bn: 'তারা' } },
      { id: 'earth', emoji: '🌍', label: { en: 'Earth', hi: 'पृथ्वी', as: 'পৃথিৱী', bn: 'পৃথিবী' } },
      { id: 'astronaut', emoji: '🧑‍🚀', label: { en: 'Astronaut', hi: 'अंतरिक्ष यात्री', as: 'মহাকাশচাৰী', bn: 'মহাকাশচারী' } },
    ],
  },
};

// --- I. Object Placement ---
export interface PlacementZone {
  id: string;
  emoji: string;
  label: LocalizedText;
  pastelBg: string;
}

export interface PlacementObject {
  id: string;
  emoji: string;
  zoneId: string;
  label: LocalizedText;
}

export interface PlacementScene {
  id: string;
  difficulty: GameDifficulty;
  zones: PlacementZone[];
  objects: PlacementObject[];
}

export const OBJECT_PLACEMENT_SCENES: Record<GameDifficulty, PlacementScene> = {
  easy: {
    id: 'place-easy',
    difficulty: 'easy',
    zones: [
      { id: 'basket', emoji: '🧺', label: { en: 'Fruit Basket', hi: 'फल की टोकरी', as: 'ফলৰ খৰাহি', bn: 'ফলের ঝুড়ি' }, pastelBg: 'bg-amber-50' },
      { id: 'toybox', emoji: '📦', label: { en: 'Toy Box', hi: 'खिलौनों का डिब्बा', as: 'খেলনাৰ বাকচ', bn: 'খেলনার বাক্স' }, pastelBg: 'bg-sky-50' },
    ],
    objects: [
      { id: 'apple', emoji: '🍎', zoneId: 'basket', label: { en: 'Apple', hi: 'सेब', as: 'আপেল', bn: 'আপেল' } },
      { id: 'mango', emoji: '🥭', zoneId: 'basket', label: { en: 'Mango', hi: 'आम', as: 'আম', bn: 'আম' } },
      { id: 'teddy', emoji: '🧸', zoneId: 'toybox', label: { en: 'Teddy', hi: 'टेडी', as: 'টেডি', bn: 'টেডি' } },
      { id: 'ball', emoji: '⚽', zoneId: 'toybox', label: { en: 'Ball', hi: 'गेंद', as: 'বল', bn: 'বল' } },
    ],
  },
  medium: {
    id: 'place-medium',
    difficulty: 'medium',
    zones: [
      { id: 'basket', emoji: '🧺', label: { en: 'Fruit Basket', hi: 'फल की टोकरी', as: 'ফলৰ খৰাহি', bn: 'ফলের ঝুড়ি' }, pastelBg: 'bg-amber-50' },
      { id: 'pond', emoji: '🏞️', label: { en: 'Animal Pond', hi: 'तालाब', as: 'পুখুৰী', bn: 'পুকুর' }, pastelBg: 'bg-emerald-50' },
      { id: 'toybox', emoji: '🧸', label: { en: 'Toy Shelf', hi: 'खिलौनों की शेल्फ', as: 'খেলনাৰ থাক', bn: 'খেলনার তাক' }, pastelBg: 'bg-violet-50' },
    ],
    objects: [
      { id: 'banana', emoji: '🍌', zoneId: 'basket', label: { en: 'Banana', hi: 'केला', as: 'কল', bn: 'কলা' } },
      { id: 'grapes', emoji: '🍇', zoneId: 'basket', label: { en: 'Grapes', hi: 'अंगूर', as: 'আঙুৰ', bn: 'আঙুর' } },
      { id: 'duck', emoji: '🦆', zoneId: 'pond', label: { en: 'Duck', hi: 'बत्तख', as: 'হাঁহ', bn: 'হাঁস' } },
      { id: 'frog', emoji: '🐸', zoneId: 'pond', label: { en: 'Frog', hi: 'मेंढक', as: 'বেঙ', bn: 'ব্যাঙ' } },
      { id: 'car', emoji: '🚗', zoneId: 'toybox', label: { en: 'Toy Car', hi: 'खिलौना कार', as: 'খেলনা গাড়ী', bn: 'খেলনা গাড়ি' } },
      { id: 'kite', emoji: '🪁', zoneId: 'toybox', label: { en: 'Kite', hi: 'पतंग', as: 'চিলা', bn: 'ঘুড়ি' } },
    ],
  },
  hard: {
    id: 'place-hard',
    difficulty: 'hard',
    zones: [
      { id: 'kitchen', emoji: '🍽️', label: { en: 'Fruit Bowl', hi: 'फलों का कटोरा', as: 'ফলৰ বাটি', bn: 'ফলের বাটি' }, pastelBg: 'bg-amber-50' },
      { id: 'forest', emoji: '🌲', label: { en: 'Forest Home', hi: 'जंगल का घर', as: 'অৰণ্যৰ ঘৰ', bn: 'বনের বাড়ি' }, pastelBg: 'bg-emerald-50' },
      { id: 'school', emoji: '🎒', label: { en: 'School Bag', hi: 'स्कूल बैग', as: 'বিদ্যালয়ৰ বেগ', bn: 'স্কুল ব্যাগ' }, pastelBg: 'bg-sky-50' },
      { id: 'playroom', emoji: '🎪', label: { en: 'Play Corner', hi: 'खेल का कोना', as: 'খেলৰ কোণ', bn: 'খেলার কোণ' }, pastelBg: 'bg-pink-50' },
    ],
    objects: [
      { id: 'strawberry', emoji: '🍓', zoneId: 'kitchen', label: { en: 'Strawberry', hi: 'स्ट्रॉबेरी', as: 'ষ্ট্ৰবেৰী', bn: 'স্ট্রবেরি' } },
      { id: 'orange', emoji: '🍊', zoneId: 'kitchen', label: { en: 'Orange', hi: 'संतरा', as: 'কমলা', bn: 'কমলা' } },
      { id: 'fox', emoji: '🦊', zoneId: 'forest', label: { en: 'Fox', hi: 'लोमड़ी', as: 'শিয়াল', bn: 'শিয়াল' } },
      { id: 'owl', emoji: '🦉', zoneId: 'forest', label: { en: 'Owl', hi: 'उल्लू', as: 'ফেঁচা', bn: 'পেঁচা' } },
      { id: 'book', emoji: '📖', zoneId: 'school', label: { en: 'Book', hi: 'किताब', as: 'কিতাপ', bn: 'বই' } },
      { id: 'pencil', emoji: '✏️', zoneId: 'school', label: { en: 'Pencil', hi: 'पेंसिल', as: 'পেঞ্চিল', bn: 'পেন্সিল' } },
      { id: 'drum', emoji: '🥁', zoneId: 'playroom', label: { en: 'Drum', hi: 'ढोल', as: 'ঢোল', bn: 'ঢোল' } },
      { id: 'balloon', emoji: '🎈', zoneId: 'playroom', label: { en: 'Balloon', hi: 'गुब्बारा', as: 'বেলুন', bn: 'বেলুন' } },
    ],
  },
};

// Pure evaluation helpers for unit testing
export function evaluateBeadPattern(target: string[], placed: string[]): boolean {
  if (target.length !== placed.length) return false;
  return target.every((c, i) => placed[i] === c);
}

export function evaluatePinboardMatch(target: (string | null)[], board: (string | null)[]): boolean {
  if (target.length !== board.length) return false;
  return target.every((cell, i) => (cell ?? null) === (board[i] ?? null));
}

export function computeTraceCoverage(
  checkpoints: { x: number; y: number }[],
  visitedSet: Set<number>
): number {
  if (checkpoints.length === 0) return 0;
  return Math.min(100, Math.round((visitedSet.size / checkpoints.length) * 100));
}
