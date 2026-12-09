import { Language, LocalizedText, ScoreMap, tText } from '../types/learning';

export type StudioAgeGroup = '4-5' | '5-6' | '6-7' | '7-8';

export type StudioBadgeId =
  | 'fine-motor-starter'
  | 'finger-hero'
  | 'alphabet-writer'
  | 'multilingual-scribe'
  | 'rhyme-singer'
  | 'chalk-artist'
  | 'daily-streak-3'
  | 'studio-all-rounder';

export interface StudioProgress {
  stars: number;
  streakDays: number;
  lastActiveDate: string;
  selectedAgeGroup: StudioAgeGroup;
  completedFineMotor: Record<string, number>; // key: `${activityId}:${difficulty}` -> completions
  practicedLetters: Record<string, string[]>; // key: 'en-lower'|'en-upper'|'hi'|'as'|'bn' -> unique letters
  listenedRhymes: string[];
  blackboardSessions: number;
  updatedAt: string;
}

export interface StudioBadgeMeta {
  id: StudioBadgeId;
  emoji: string;
  pastelBg: string;
  borderClass: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface AgeProgressionPlan {
  age: StudioAgeGroup;
  label: LocalizedText;
  dailyMinutes: LocalizedText;
  summary: LocalizedText;
  focusAreas: LocalizedText[];
  recommendedTargets: {
    studio: 'little-hands' | 'handwriting' | 'rhymes' | 'blackboard';
    label: LocalizedText;
  }[];
}

export const STUDIO_PROGRESS_KEY = 'littlesteps_studio_progress_v1';
export const BLACKBOARD_GALLERY_KEY = 'littlesteps_blackboard_gallery_v1';

export const DEFAULT_STUDIO_PROGRESS: StudioProgress = {
  stars: 0,
  streakDays: 0,
  lastActiveDate: '',
  selectedAgeGroup: '4-5',
  completedFineMotor: {},
  practicedLetters: {
    'en-lower': [],
    'en-upper': [],
    hi: [],
    as: [],
    bn: [],
  },
  listenedRhymes: [],
  blackboardSessions: 0,
  updatedAt: '',
};

export const STUDIO_BADGES: StudioBadgeMeta[] = [
  {
    id: 'fine-motor-starter',
    emoji: '✋',
    pastelBg: 'bg-rose-50',
    borderClass: 'border-rose-200',
    title: {
      en: 'Little Hands Starter',
      hi: 'नन्हे हाथ शुरुआत',
      as: 'কণমানি হাতৰ আৰম্ভণি',
      bn: 'ছোট্ট হাতের শুরু',
    },
    description: {
      en: 'Complete your first Little Hands fine motor activity',
      hi: 'अपनी पहली फाइन मोटर गतिविधि पूरी करें',
      as: 'প্ৰথম ফাইন মটৰ কাৰ্যকলাপ সম্পূৰ্ণ কৰক',
      bn: 'তোমার প্রথম ফাইন মোটর অ্যাক্টিভিটি সম্পূর্ণ করো',
    },
  },
  {
    id: 'finger-hero',
    emoji: '🧵',
    pastelBg: 'bg-amber-50',
    borderClass: 'border-amber-200',
    title: {
      en: 'Nimble Fingers',
      hi: 'चतुर उँगलियाँ',
      as: 'দক্ষ আঙুলি',
      bn: 'দক্ষ আঙুলের বন্ধু',
    },
    description: {
      en: 'Try 4 different Little Hands activities',
      hi: '4 अलग-अलग फाइन मोटर गतिविधियाँ आज़माएँ',
      as: '৪টা ভিন্ন ফাইন মটৰ খেল চেষ্টা কৰক',
      bn: '৪টি ভিন্ন ফাইন মোটর অ্যাক্টিভিটি করো',
    },
  },
  {
    id: 'alphabet-writer',
    emoji: '✍️',
    pastelBg: 'bg-sky-50',
    borderClass: 'border-sky-200',
    title: {
      en: 'Joyful Writer',
      hi: 'खुशमिज़ाज लेखक',
      as: 'আনন্দময় লেখক',
      bn: 'আনন্দময় লেখক',
    },
    description: {
      en: 'Practise 5 letters in Handwriting Studio',
      hi: 'हैंडराइटिंग स्टूडियो में 5 अक्षरों का अभ्यास करें',
      as: 'হস্তাক্ষৰ ষ্টুডিঅ’ত ৫টা আখৰ অনুশীলন কৰক',
      bn: 'হাতের লেখার স্টুডিওতে ৫টি অক্ষর অনুশীলন করো',
    },
  },
  {
    id: 'multilingual-scribe',
    emoji: '🌏',
    pastelBg: 'bg-violet-50',
    borderClass: 'border-violet-200',
    title: {
      en: 'Multilingual Scribe',
      hi: 'बहुभाषी लेखक',
      as: 'বহুভাষিক লেখক',
      bn: 'বহুভাষিক লেখক',
    },
    description: {
      en: 'Write in 2 or more script tabs (EN, HI, AS, BN)',
      hi: '2 या अधिक भाषाओं में अक्षर लिखें',
      as: '২ বা ততোধিক ভাষাত আখৰ লিখক',
      bn: '২ বা তার বেশি ভাষায় অক্ষর লেখো',
    },
  },
  {
    id: 'rhyme-singer',
    emoji: '🎵',
    pastelBg: 'bg-emerald-50',
    borderClass: 'border-emerald-200',
    title: {
      en: 'Happy Rhyme Singer',
      hi: 'खुशहाल कविता गायक',
      as: 'সুখী কবিতা গায়ক',
      bn: 'খুশি ছড়ার গায়ক',
    },
    description: {
      en: 'Enjoy 3 rhymes or poems in Rhymes Corner',
      hi: 'कविता कोने में 3 कविताएँ सुनें या गाएँ',
      as: 'কবিতা কোণত ৩টা কবিতা শুনক বা গাওক',
      bn: 'ছড়ার কোণে ৩টি ছড়া শোনো বা গাও',
    },
  },
  {
    id: 'chalk-artist',
    emoji: '🧑‍🏫',
    pastelBg: 'bg-teal-50',
    borderClass: 'border-teal-200',
    title: {
      en: 'Blackboard Artist',
      hi: 'ब्लैकबोर्ड कलाकार',
      as: 'ব্লেকবৰ্ড শিল্পী',
      bn: 'ব্ল্যাকবোর্ড শিল্পী',
    },
    description: {
      en: 'Create and save artwork on My Blackboard',
      hi: 'मेरा ब्लैकबोर्ड पर चित्र बनाएँ और सहेजें',
      as: 'মোৰ ব্লেকবৰ্ডত ছবি আঁকি সংৰক্ষণ কৰক',
      bn: 'আমার ব্ল্যাকবোর্ডে ছবি এঁকে সেভ করো',
    },
  },
  {
    id: 'daily-streak-3',
    emoji: '🔥',
    pastelBg: 'bg-orange-50',
    borderClass: 'border-orange-200',
    title: {
      en: '3-Day Practice Streak',
      hi: '3 दिन का अभ्यास क्रम',
      as: '৩ দিনীয়া অনুশীলন ধাৰা',
      bn: '৩ দিনের ধারাবাহিক অনুশীলন',
    },
    description: {
      en: 'Learn in the studios on 3 days in a row',
      hi: 'लगातार 3 दिन स्टूडियो में अभ्यास करें',
      as: 'একেৰাহে ৩ দিন ষ্টুডিঅ’ত অনুশীলন কৰক',
      bn: 'টানা ৩ দিন স্টুডিওতে অনুশীলন করো',
    },
  },
  {
    id: 'studio-all-rounder',
    emoji: '🏆',
    pastelBg: 'bg-yellow-50',
    borderClass: 'border-yellow-200',
    title: {
      en: 'Early Studio Explorer',
      hi: 'अर्ली स्टूडियो एक्सप्लोरर',
      as: 'আৰম্ভণি ষ্টুডিঅ’ অন্বেষক',
      bn: 'আর্লি স্টুডিও অভিযাত্রী',
    },
    description: {
      en: 'Explore all 4 Early Learning Studios',
      hi: 'चारों अर्ली लर्निंग स्टूडियो आज़माएँ',
      as: 'চাৰিওটা আৰম্ভণি শিক্ষণ ষ্টুডিঅ’ চেষ্টা কৰক',
      bn: 'চারটি আর্লি লার্নিং স্টুডিও ঘুরে দেখো',
    },
  },
];

export const ENCOURAGING_MESSAGES: Record<
  'writing' | 'tracing' | 'alphabet' | 'general' | 'rhyme' | 'blackboard',
  LocalizedText[]
> = {
  writing: [
    {
      en: 'Wonderful writing!',
      hi: 'बहुत सुंदर लिखावट!',
      as: 'বৰ ধুনীয়া লিখা হৈছে!',
      bn: 'চমৎকার লেখা হয়েছে!',
    },
    {
      en: 'Your letters look so neat and bright!',
      hi: 'आपके अक्षर बहुत साफ और सुंदर हैं!',
      as: 'তোমাৰ আখৰবোৰ বৰ পৰিষ্কাৰ আৰু ধুনীয়া!',
      bn: 'তোমার অক্ষরগুলো দারুণ পরিষ্কার ও সুন্দর!',
    },
  ],
  tracing: [
    {
      en: 'Great tracing!',
      hi: 'शानदार ट्रेसिंग!',
      as: 'বৰ ভাল ট্ৰেচিং হৈছে!',
      bn: 'দারুণ ট্রেসিং হয়েছে!',
    },
    {
      en: 'Steady fingers! Keep practising!',
      hi: 'सधी हुई उँगलियाँ! अभ्यास जारी रखें!',
      as: 'সুন্দৰ আঙুলিৰ নিয়ন্ত্ৰণ! অনুশীলন চলাই যোৱা!',
      bn: 'খুব সুন্দর আঙুলের নিয়ন্ত্রণ! চালিয়ে যাও!',
    },
  ],
  alphabet: [
    {
      en: 'You completed your alphabet practice!',
      hi: 'आपने वर्णमाला का अभ्यास पूरा किया!',
      as: 'তুমি বৰ্ণমালাৰ অনুশীলন সম্পূৰ্ণ কৰিলা!',
      bn: 'তুমি বর্ণমালার অনুশীলন সম্পূর্ণ করেছ!',
    },
  ],
  general: [
    {
      en: 'Keep practising! Every little step helps you grow.',
      hi: 'अभ्यास जारी रखें! हर छोटा कदम आपको आगे बढ़ाता है।',
      as: 'অনুশীলন কৰি থাকা! প্ৰতিটো সৰু খোজে তোমাক আগুৱাই নিব।',
      bn: 'অনুশীলন চালিয়ে যাও! প্রতিটি ছোট পদক্ষেপ তোমাকে বড় করে।',
    },
    {
      en: 'Well done! You stayed calm and focused.',
      hi: 'शाबाश! आपने बहुत ध्यान से किया।',
      as: 'বাহ্! তুমি বৰ মনোযোগেৰে কৰিলা।',
      bn: 'শাবাশ! তুমি দারুণ মনোযোগ দিয়ে করেছ।',
    },
  ],
  rhyme: [
    {
      en: 'Lovely singing and reading along!',
      hi: 'बहुत प्यारा गाना और साथ-साथ पढ़ना!',
      as: 'বৰ মধুৰকৈ গাইছা আৰু পঢ়িছা!',
      bn: 'খুব মিষ্টি করে গান আর পড়া হয়েছে!',
    },
  ],
  blackboard: [
    {
      en: 'What a bright chalk creation!',
      hi: 'वाह! चॉक से कितनी सुंदर रचना बनाई!',
      as: 'চক পেঞ্চিলেৰে বৰ ধুনীয়া আঁকিছা!',
      bn: 'বাহ! চক দিয়ে দারুণ ছবি এঁকেছ!',
    },
  ],
};

export const AGE_PROGRESSION_PLANS: AgeProgressionPlan[] = [
  {
    age: '4-5',
    label: { en: 'Age 4–5', hi: 'आयु 4–5 वर्ष', as: 'বয়স ৪–৫ বছৰ', bn: 'বয়স ৪–৫ বছর' },
    dailyMinutes: { en: '15–20 mins/day', hi: '15–20 मिनट/दिन', as: '১৫–২০ মিনিট/দিন', bn: '১৫–২০ মিনিট/দিন' },
    summary: {
      en: 'Basic shapes, straight & curved tracing, gentle fine motor play, English capital letters, basic language recognition, and simple rhymes.',
      hi: 'बुनियादी आकृतियाँ, सीधी और घुमावदार रेखाएँ, फाइन मोटर खेल, बड़े अंग्रेज़ी अक्षर और सरल कविताएँ।',
      as: 'মৌলিক আকৃতি, পোন আৰু বক্ৰ ৰেখা, সৰু হাতৰ খেল, ইংৰাজী বৰফলা আখৰ আৰু সৰল কবিতা।',
      bn: 'মৌলিক আকৃতি, সোজা ও বাঁকা দাগ ট্রেসিং, সহজ ফাইন মোটর খেলা, ইংরেজি বড় হাতের অক্ষর এবং সহজ ছড়া।',
    },
    focusAreas: [
      { en: 'Basic shapes & colour sorting', hi: 'बुनियादी आकृतियाँ और रंग छाँटना', as: 'মৌলিক আকৃতি আৰু ৰং সজোৱা', bn: 'মৌলিক আকৃতি ও রং সাজানো' },
      { en: 'Straight & curved pencil control tracing', hi: 'सीधी और घुमावदार पेंसिल ट्रेसिंग', as: 'পোন আৰু বক্ৰ পেঞ্চিল ট্ৰেচিং', bn: 'সোজা ও বাঁকা পেন্সিল ট্রেসিং' },
      { en: 'Bead threading & virtual scissor basics', hi: 'मोती पिरोना और वर्चुअल कैंची अभ्यास', as: 'মণি গাঁথা আৰু কেঁচীৰ অনুশীলন', bn: 'পুঁতি গাঁথা ও ভার্চুয়াল কাঁচি অনুশীলন' },
      { en: 'English capital letters (A–Z) with phonics', hi: 'बड़े अंग्रेज़ी अक्षर (A–Z) और ध्वनि', as: 'ইংৰাজী বৰফলা আখৰ (A–Z) আৰু ধ্বনি', bn: 'ইংরেজি বড় হাতের অক্ষর (A–Z) ও ধ্বনি' },
      { en: 'Simple nursery rhymes & clap-along songs', hi: 'सरल बाल कविताएँ और गाना', as: 'সহজ শিশু কবিতা আৰু গীত', bn: 'সহজ নার্সারি ছড়া ও গান' },
    ],
    recommendedTargets: [
      { studio: 'little-hands', label: { en: 'Start Easy Pencil Control', hi: 'आसान पेंसिल कंट्रोल', as: 'সহজ পেঞ্চিল নিয়ন্ত্ৰণ', bn: 'সহজ পেন্সিল নিয়ন্ত্রণ' } },
      { studio: 'handwriting', label: { en: 'Trace Capital A–Z', hi: 'बड़े A–Z ट्रेस करें', as: 'বৰফলা A–Z ট্ৰেচ কৰক', bn: 'বড় হাতের A–Z ট্রেস করো' } },
      { studio: 'rhymes', label: { en: 'Sing Simple Rhymes', hi: 'सरल कविताएँ गाएँ', as: 'সহজ কবিতা গাওক', bn: 'সহজ ছড়া গাও' } },
    ],
  },
  {
    age: '5-6',
    label: { en: 'Age 5–6', hi: 'आयु 5–6 वर्ष', as: 'বয়স ৫–৬ বছৰ', bn: 'বয়স ৫–৬ বছর' },
    dailyMinutes: { en: '20 mins/day', hi: '20 मिनट/दिन', as: '২০ মিনিট/দিন', bn: '২০ মিনিট/দিন' },
    summary: {
      en: 'Small & capital English letters, Hindi, Assamese and Bengali alphabet recognition, simple word writing, zigzag/wave pencil control, and rhymes.',
      hi: 'छोटे और बड़े अंग्रेज़ी अक्षर, हिंदी, असमिया और बांग्ला वर्णमाला, सरल शब्द लेखन, पेंसिल नियंत्रण और कविताएँ।',
      as: 'সৰু আৰু বৰফলা ইংৰাজী আখৰ, হিন্দী, অসমীয়া আৰু বাংলা বৰ্ণমালা, সহজ শব্দ লিখন, পেঞ্চিল নিয়ন্ত্ৰণ আৰু কবিতা।',
      bn: 'ইংরেজি ছোট ও বড় হাতের অক্ষর, হিন্দি, অসমীয়া ও বাংলা বর্ণমালা, সহজ শব্দ লেখা, পেন্সিল নিয়ন্ত্রণ ও ছড়া।',
    },
    focusAreas: [
      { en: 'Small (a–z) & Capital (A–Z) English letters', hi: 'छोटे (a–z) और बड़े (A–Z) अक्षर', as: 'সৰু (a–z) আৰু বৰফলা (A–Z) আখৰ', bn: 'ছোট (a–z) ও বড় (A–Z) ইংরেজি অক্ষর' },
      { en: 'Hindi, Assamese & Bengali vowels recognition', hi: 'हिंदी, असमिया और बांग्ला स्वर पहचान', as: 'হিন্দী, অসমীয়া আৰু বাংলা স্বৰবৰ্ণ চিনাক্তকৰণ', bn: 'হিন্দি, অসমীয়া ও বাংলা স্বরবর্ণ চেনা' },
      { en: 'Simple 2–3 letter word writing', hi: 'सरल 2–3 अक्षरों के शब्द लिखना', as: 'সহজ ২–৩ আখৰৰ শব্দ লিখন', bn: 'সহজ ২–৩ অক্ষরের শব্দ লেখা' },
      { en: 'Zigzag, waves & pinboard fine motor control', hi: 'ज़िगज़ैग, तरंगें और पिनबोर्ड अभ्यास', as: 'জিগজেগ, ঢৌ আৰু পিনবৰ্ড অনুশীলন', bn: 'জিগজ্যাগ, ঢেউ ও পিনবোর্ড অনুশীলন' },
      { en: 'Multilingual rhymes & sing-along practice', hi: 'बहुभाषी कविताएँ और साथ-साथ गाना', as: 'বহুভাষিক কবিতা আৰু গীত', bn: 'চার ভাষার ছড়া ও গান' },
    ],
    recommendedTargets: [
      { studio: 'handwriting', label: { en: 'Practise Small a–z', hi: 'छोटे a–z अभ्यास', as: 'সৰু a–z অনুশীলন', bn: 'ছোট হাতের a–z অনুশীলন' } },
      { studio: 'little-hands', label: { en: 'Play Pinboard Patterns', hi: 'पिनबोर्ड पैटर्न', as: 'পিনবৰ্ড আৰ্হি', bn: 'পিনবোর্ড প্যাটার্ন' } },
      { studio: 'blackboard', label: { en: 'Chalk Alphabet Board', hi: 'चॉक अक्षर बोर्ड', as: 'চক বৰ্ণমালা বৰ্ড', bn: 'চক বর্ণমালা বোর্ড' } },
    ],
  },
  {
    age: '6-7',
    label: { en: 'Age 6–7', hi: 'आयु 6–7 वर्ष', as: 'বয়স ৬–৭ বছৰ', bn: 'বয়স ৬–৭ বছর' },
    dailyMinutes: { en: '25 mins/day', hi: '25 मिनट/दिन', as: '২৫ মিনিট/দিন', bn: '২৫ মিনিট/দিন' },
    summary: {
      en: 'Complete alphabet writing, matra & vowel-sign practice, word copying on 4-line paper, fine motor puzzles, and poetry reading.',
      hi: 'संपूर्ण वर्णमाला लेखन, मात्रा अभ्यास, 4-लाइन पेपर पर शब्द कॉपी, फाइन मोटर पहेलियाँ और कविता पठन।',
      as: 'সম্পূৰ্ণ বৰ্ণমালা লিখন, স্বৰচিহ্ন অনুশীলন, চাৰি-ৰেখাৰ কাগজত শব্দ লিখা, সূক্ষ্ম হাতৰ সাঁথৰ আৰু কবিতা পঠন।',
      bn: 'সম্পূর্ণ বর্ণমালা লেখা, মাত্রা ও কারচিহ্ন অনুশীলন, চার-লাইনের কাগজে শব্দ লেখা, ফাইন মোটর ধাঁধা ও কবিতা পড়া।',
    },
    focusAreas: [
      { en: 'Complete English, Hindi, Assamese & Bengali writing', hi: 'चारों भाषाओं की संपूर्ण वर्णमाला लेखन', as: 'চাৰি ভাষাৰ সম্পূৰ্ণ বৰ্ণমালা লিখন', bn: 'চার ভাষার সম্পূর্ণ বর্ণমালা লেখা' },
      { en: 'Matra, Swaracihna & Karcihna vowel signs', hi: 'मात्रा, स्वरचिह्न और कारचिह्न अभ्यास', as: 'মাত্ৰা, স্বৰচিহ্ন আৰু কাৰচিহ্ন অনুশীলন', bn: 'মাত্রা, স্বরচিহ্ন ও কারচিহ্ন অনুশীলন' },
      { en: 'Copy mode word practice on 4-line guides', hi: '4-लाइन पेपर पर शब्द कॉपी अभ्यास', as: 'চাৰি-ৰেখাৰ কাগজত শব্দ নকল লিখন', bn: '৪-লাইনের কাগজে শব্দ দেখে লেখা' },
      { en: 'Medium & Hard fine motor pattern puzzles', hi: 'मध्यम और कठिन फाइन मोटर पैटर्न पहेलियाँ', as: 'মধ্যম আৰু কঠিন আৰ্হি সাঁথৰ', bn: 'মাঝারি ও কঠিন ফাইন মোটর প্যাটার্ন' },
      { en: 'Reading poems aloud with word highlights', hi: 'शब्द हाइलाइट के साथ कविता पठन', as: 'শব্দ হাইলাইটসহ কবিতা পঠন', bn: 'শব্দ হাইলাইটসহ কবিতা পড়া' },
    ],
    recommendedTargets: [
      { studio: 'handwriting', label: { en: 'Practise Matra & Words', hi: 'मात्रा और शब्द अभ्यास', as: 'স্বৰচিহ্ন আৰু শব্দ', bn: 'কারচিহ্ন ও শব্দ অনুশীলন' } },
      { studio: 'rhymes', label: { en: 'Read-Along Poems', hi: 'साथ-साथ कविता पढ़ें', as: 'কবিতা পঢ়া অনুশীলন', bn: 'সাথে সাথে কবিতা পড়ো' } },
      { studio: 'little-hands', label: { en: 'Medium Motor Challenges', hi: 'मध्यम फाइन मोटर', as: 'মধ্যম হাতৰ খেল', bn: 'মাঝারি ফাইন মোটর' } },
    ],
  },
  {
    age: '7-8',
    label: { en: 'Age 7–8', hi: 'आयु 7–8 वर्ष', as: 'বয়স ৭–৮ বছৰ', bn: 'বয়স ৭–৮ বছর' },
    dailyMinutes: { en: '25–30 mins/day', hi: '25–30 मिनट/दिन', as: '২৫–৩০ মিনিট/দিন', bn: '২৫–৩০ মিনিট/দিন' },
    summary: {
      en: 'Word and sentence writing, independent Free Writing mode, creative blackboard art, advanced patterns, and expressive poem recitation.',
      hi: 'शब्द और वाक्य लेखन, स्वतंत्र लेखन, रचनात्मक ब्लैकबोर्ड चित्रकला, उन्नत पैटर्न और कविता पाठ।',
      as: 'শব্দ আৰু বাক্য লিখন, স্বতন্ত্ৰ হস্তাক্ষৰ, সৃজনশীল ব্লেকবৰ্ড চিত্ৰ, উন্নত আৰ্হি আৰু কবিতা আবৃত্তি।',
      bn: 'শব্দ ও বাক্য লেখা, স্বাধীন হাতের লেখা, সৃজনশীল ব্ল্যাকবোর্ড আঁকা, উন্নত প্যাটার্ন এবং কবিতা আবৃত্তি।',
    },
    focusAreas: [
      { en: 'Independent Free Writing & word copying', hi: 'स्वतंत्र लेखन और शब्द अभ्यास', as: 'স্বতন্ত্ৰ লিখন আৰু শব্দ অনুশীলন', bn: 'স্বাধীনভাবে লেখা ও শব্দ অনুশীলন' },
      { en: 'Conjuncts & additional regional letters', hi: 'संयुक्ताक्षर और अतिरिक्त क्षेत्रीय वर्ण', as: 'যুক্তাক্ষৰ আৰু অতিৰিক্ত আখৰ', bn: 'যুক্তবর্ণ ও অতিরিক্ত অক্ষর' },
      { en: 'Creative blackboard drawing & PNG export', hi: 'ब्लैकबोर्ड पर सृजनात्मक चित्रकला', as: 'ব্লেকবৰ্ডত সৃজনশীল চিত্ৰকলা', bn: 'ব্ল্যাকবোর্ডে সৃজনশীল ছবি আঁকা' },
      { en: 'Hard-level pinboard & sequence patterns', hi: 'उन्नत पिनबोर्ड और अनुक्रम पैटर्न', as: 'উন্নত পিনবৰ্ড আৰু অনুক্ৰম আৰ্হি', bn: 'কঠিন পিনবোর্ড ও ক্রম প্যাটার্ন' },
      { en: 'Expressive poem recitation in 4 languages', hi: '4 भाषाओं में भावपूर्ण कविता पाठ', as: '৪টা ভাষাত ভাৱপূৰ্ণ কবিতা আবৃত্তি', bn: '৪ ভাষায় ছন্দময় কবিতা আবৃত্তি' },
    ],
    recommendedTargets: [
      { studio: 'handwriting', label: { en: 'Free Writing Mode', hi: 'स्वतंत्र लेखन मोड', as: 'মুক্ত লিখন মোড', bn: 'মুক্ত লেখার মোড' } },
      { studio: 'blackboard', label: { en: 'Creative Chalk Board', hi: 'रचनात्मक ब्लैकबोर्ड', as: 'সৃজনশীল ব্লেকবৰ্ড', bn: 'সৃজনশীল ব্ল্যাকবোর্ড' } },
      { studio: 'rhymes', label: { en: 'Recite Regional Poems', hi: 'कविता पाठ करें', as: 'কবিতা আবৃত্তি কৰক', bn: 'কবিতা আবৃত্তি করো' } },
    ],
  },
];

export function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getYesterdayIsoDate(todayIso: string): string {
  const parts = todayIso.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return '';
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  dt.setUTCDate(dt.getUTCDate() - 1);
  return dt.toISOString().slice(0, 10);
}

export function calculateUpdatedStreak(
  currentStreak: number,
  lastActiveDate: string,
  todayIso: string
): { streakDays: number; lastActiveDate: string } {
  if (!todayIso) return { streakDays: currentStreak, lastActiveDate };
  if (lastActiveDate === todayIso) {
    return { streakDays: Math.max(1, currentStreak), lastActiveDate: todayIso };
  }
  const yesterday = getYesterdayIsoDate(todayIso);
  if (lastActiveDate === yesterday) {
    return { streakDays: Math.max(1, currentStreak) + 1, lastActiveDate: todayIso };
  }
  return { streakDays: 1, lastActiveDate: todayIso };
}

export function loadStudioProgress(): StudioProgress {
  if (typeof window === 'undefined') return { ...DEFAULT_STUDIO_PROGRESS };
  try {
    const raw = window.localStorage.getItem(STUDIO_PROGRESS_KEY);
    if (!raw) return { ...DEFAULT_STUDIO_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<StudioProgress>;
    return {
      stars: typeof parsed.stars === 'number' ? parsed.stars : 0,
      streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
      lastActiveDate: typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : '',
      selectedAgeGroup:
        parsed.selectedAgeGroup === '4-5' ||
        parsed.selectedAgeGroup === '5-6' ||
        parsed.selectedAgeGroup === '6-7' ||
        parsed.selectedAgeGroup === '7-8'
          ? parsed.selectedAgeGroup
          : '4-5',
      completedFineMotor:
        parsed.completedFineMotor && typeof parsed.completedFineMotor === 'object'
          ? parsed.completedFineMotor
          : {},
      practicedLetters: {
        'en-lower': Array.isArray(parsed.practicedLetters?.['en-lower'])
          ? parsed.practicedLetters['en-lower']
          : [],
        'en-upper': Array.isArray(parsed.practicedLetters?.['en-upper'])
          ? parsed.practicedLetters['en-upper']
          : [],
        hi: Array.isArray(parsed.practicedLetters?.hi) ? parsed.practicedLetters.hi : [],
        as: Array.isArray(parsed.practicedLetters?.as) ? parsed.practicedLetters.as : [],
        bn: Array.isArray(parsed.practicedLetters?.bn) ? parsed.practicedLetters.bn : [],
      },
      listenedRhymes: Array.isArray(parsed.listenedRhymes) ? parsed.listenedRhymes : [],
      blackboardSessions:
        typeof parsed.blackboardSessions === 'number' ? parsed.blackboardSessions : 0,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
    };
  } catch {
    return { ...DEFAULT_STUDIO_PROGRESS };
  }
}

export function saveStudioProgress(progress: StudioProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STUDIO_PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function recordFineMotorCompletion(
  progress: StudioProgress,
  activityId: string,
  difficulty: 'easy' | 'medium' | 'hard',
  starsEarned = 3,
  todayIso = getTodayIsoDate()
): StudioProgress {
  const key = `${activityId}:${difficulty}`;
  const streak = calculateUpdatedStreak(progress.streakDays, progress.lastActiveDate, todayIso);
  const next: StudioProgress = {
    ...progress,
    stars: progress.stars + Math.max(1, starsEarned),
    streakDays: streak.streakDays,
    lastActiveDate: streak.lastActiveDate,
    completedFineMotor: {
      ...progress.completedFineMotor,
      [key]: (progress.completedFineMotor[key] ?? 0) + 1,
    },
    updatedAt: todayIso,
  };
  saveStudioProgress(next);
  return next;
}

export function recordHandwritingPractice(
  progress: StudioProgress,
  scriptKey: 'en-lower' | 'en-upper' | 'hi' | 'as' | 'bn',
  item: string,
  starsEarned = 2,
  todayIso = getTodayIsoDate()
): StudioProgress {
  const existing = progress.practicedLetters[scriptKey] ?? [];
  const nextList = existing.includes(item) ? existing : [...existing, item];
  const streak = calculateUpdatedStreak(progress.streakDays, progress.lastActiveDate, todayIso);
  const next: StudioProgress = {
    ...progress,
    stars: progress.stars + Math.max(1, starsEarned),
    streakDays: streak.streakDays,
    lastActiveDate: streak.lastActiveDate,
    practicedLetters: {
      ...progress.practicedLetters,
      [scriptKey]: nextList,
    },
    updatedAt: todayIso,
  };
  saveStudioProgress(next);
  return next;
}

export function recordRhymePlayed(
  progress: StudioProgress,
  rhymeId: string,
  todayIso = getTodayIsoDate()
): StudioProgress {
  const already = progress.listenedRhymes.includes(rhymeId);
  const streak = calculateUpdatedStreak(progress.streakDays, progress.lastActiveDate, todayIso);
  const next: StudioProgress = {
    ...progress,
    stars: progress.stars + (already ? 1 : 2),
    streakDays: streak.streakDays,
    lastActiveDate: streak.lastActiveDate,
    listenedRhymes: already ? progress.listenedRhymes : [...progress.listenedRhymes, rhymeId],
    updatedAt: todayIso,
  };
  saveStudioProgress(next);
  return next;
}

export function recordBlackboardSession(
  progress: StudioProgress,
  todayIso = getTodayIsoDate()
): StudioProgress {
  const streak = calculateUpdatedStreak(progress.streakDays, progress.lastActiveDate, todayIso);
  const next: StudioProgress = {
    ...progress,
    stars: progress.stars + 2,
    streakDays: streak.streakDays,
    lastActiveDate: streak.lastActiveDate,
    blackboardSessions: progress.blackboardSessions + 1,
    updatedAt: todayIso,
  };
  saveStudioProgress(next);
  return next;
}

export function setStudioAgeGroup(
  progress: StudioProgress,
  ageGroup: StudioAgeGroup
): StudioProgress {
  const next: StudioProgress = {
    ...progress,
    selectedAgeGroup: ageGroup,
  };
  saveStudioProgress(next);
  return next;
}

export function getTotalPracticedLetters(progress: StudioProgress): number {
  return Object.values(progress.practicedLetters).reduce((sum, arr) => sum + arr.length, 0);
}

export function getDistinctFineMotorCount(progress: StudioProgress): number {
  const ids = new Set(Object.keys(progress.completedFineMotor).map((k) => k.split(':')[0]));
  return ids.size;
}

export function getUnlockedStudioBadges(progress: StudioProgress): StudioBadgeId[] {
  const badges: StudioBadgeId[] = [];
  const distinctMotor = getDistinctFineMotorCount(progress);
  const totalLetters = getTotalPracticedLetters(progress);
  const scriptsUsed = Object.values(progress.practicedLetters).filter((a) => a.length > 0).length;
  const rhymesCount = progress.listenedRhymes.length;

  if (distinctMotor >= 1) badges.push('fine-motor-starter');
  if (distinctMotor >= 4) badges.push('finger-hero');
  if (totalLetters >= 5) badges.push('alphabet-writer');
  if (scriptsUsed >= 2) badges.push('multilingual-scribe');
  if (rhymesCount >= 3) badges.push('rhyme-singer');
  if (progress.blackboardSessions >= 1) badges.push('chalk-artist');
  if (progress.streakDays >= 3) badges.push('daily-streak-3');
  if (
    distinctMotor >= 1 &&
    totalLetters >= 1 &&
    rhymesCount >= 1 &&
    progress.blackboardSessions >= 1
  ) {
    badges.push('studio-all-rounder');
  }
  return badges;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildAchievementCertificateHtml(
  progress: StudioProgress,
  language: Language
): string {
  const badges = getUnlockedStudioBadges(progress);
  const totalLetters = getTotalPracticedLetters(progress);
  const motorCount = getDistinctFineMotorCount(progress);
  const rhymesCount = progress.listenedRhymes.length;
  const heading =
    language === 'hi'
      ? 'लिटिलस्टेप्स लर्निंग प्रशंसा प्रमाण-पत्र'
      : language === 'as'
      ? 'লিটলষ্টেপছ লাৰ্ণিং প্ৰশংসা পত্ৰ'
      : language === 'bn'
      ? 'লিটলস্টেপস লার্নিং প্রশংসাপত্র'
      : 'LittleSteps Learning Achievement Certificate';
  const subtitle =
    language === 'hi'
      ? 'यह प्रमाण-पत्र खुशी से सीखने, सुंदर लिखावट और रचनात्मक अभ्यास के लिए दिया जाता है।'
      : language === 'as'
      ? 'আনন্দেৰে শিকা, ধুনীয়া হাতৰ আখৰ আৰু সৃজনশীল অনুশীলনৰ বাবে এই প্ৰশংসা পত্ৰ আগবঢ়োৱা হ’ল।'
      : language === 'bn'
      ? 'আনন্দের সাথে শেখা, সুন্দর হাতের লেখা ও সৃজনশীল অনুশীলনের জন্য এই প্রশংসাপত্র প্রদান করা হলো।'
      : 'Presented for joyful curiosity, steady handwriting practice, fine motor play, and creative exploration.';
  const awardedToLabel =
    language === 'hi'
      ? 'यह प्रमाण-पत्र प्रदान किया जाता है:'
      : language === 'as'
      ? 'এই প্ৰশংসা পত্ৰ আগবঢ়োৱা হৈছে:'
      : language === 'bn'
      ? 'এই প্রশংসাপত্র প্রদান করা হলো:'
      : 'Awarded with pride to:';
  const dateLabel = getTodayIsoDate();

  return `<!doctype html>
<html lang="${language}">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(heading)}</title>
<style>
  @page { size: A4 landscape; margin: 12mm; }
  body { font-family: system-ui, -apple-system, sans-serif; background: #FFFDF8; color: #1E293B; margin: 0; padding: 24px; }
  .cert { max-width: 920px; margin: 0 auto; background: #FFFFFF; border: 10px double #F59E0B; border-radius: 28px; padding: 40px; text-align: center; box-sizing: border-box; }
  .kicker { font-size: 14px; font-weight: 700; color: #B45309; letter-spacing: 0.1em; text-transform: uppercase; }
  h1 { font-size: 34px; margin: 12px 0; color: #0F172A; }
  .sub { font-size: 16px; color: #475569; max-width: 640px; margin: 0 auto 28px; line-height: 1.6; }
  .name-line { width: 380px; margin: 16px auto 28px; border-bottom: 2px dashed #94A3B8; height: 36px; }
  .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin: 24px 0; }
  .stat { background: #FFFBEB; border: 1px solid #FDE68A; border-radius: 16px; padding: 14px; }
  .stat strong { display: block; font-size: 24px; color: #0F172A; }
  .stat span { font-size: 12px; color: #64748B; font-weight: 600; }
  .footer { display: flex; justify-content: space-between; margin-top: 32px; padding-top: 16px; border-top: 1px solid #E2E8F0; font-size: 13px; color: #64748B; }
</style>
</head>
<body>
  <div class="cert">
    <div class="kicker">🌟 LittleSteps Early Learning Studio 🌟</div>
    <h1>${escapeHtml(heading)}</h1>
    <p class="sub">${escapeHtml(subtitle)}</p>
    <p style="font-weight:700; color:#334155; margin-bottom:4px;">${escapeHtml(awardedToLabel)}</p>
    <div class="name-line"></div>
    <div class="stats">
      <div class="stat"><strong>⭐ ${progress.stars}</strong><span>Studio Stars</span></div>
      <div class="stat"><strong>✍️ ${totalLetters}</strong><span>Letters Practised</span></div>
      <div class="stat"><strong>✋ ${motorCount}</strong><span>Fine Motor Skills</span></div>
      <div class="stat"><strong>🎵 ${rhymesCount}</strong><span>Rhymes Explored</span></div>
    </div>
    <p style="font-size:14px; color:#047857; font-weight:700;">🏅 Badges Earned: ${badges.length} / ${STUDIO_BADGES.length} · Streak: ${progress.streakDays} day(s)</p>
    <div class="footer">
      <span>Date: ${escapeHtml(dateLabel)}</span>
      <span>Parent / Teacher Signature: _______________________</span>
    </div>
  </div>
</body>
</html>`;
}

export function buildParentProgressReportHtml(
  progress: StudioProgress,
  gameScores: ScoreMap,
  language: Language
): string {
  const badges = getUnlockedStudioBadges(progress);
  const playedGames = Object.values(gameScores).filter((r) => r && r.plays > 0).length;
  const totalLetters = getTotalPracticedLetters(progress);
  const motorCount = getDistinctFineMotorCount(progress);
  const agePlan =
    AGE_PROGRESSION_PLANS.find((p) => p.age === progress.selectedAgeGroup) ??
    AGE_PROGRESSION_PLANS[0];

  return `<!doctype html>
<html lang="${language}">
<head>
<meta charset="utf-8" />
<title>LittleSteps Home Learning Progress Report</title>
<style>
  @page { size: A4 portrait; margin: 14mm; }
  body { font-family: system-ui, -apple-system, sans-serif; color: #1E293B; background: #FFF; padding: 20px; line-height: 1.5; }
  h1 { font-size: 24px; margin: 0 0 6px; }
  .meta { color: #64748B; font-size: 13px; margin-bottom: 18px; }
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin: 16px 0; }
  .box { border: 1px solid #CBD5E1; border-radius: 12px; padding: 14px; background: #F8FAFC; }
  .box strong { font-size: 22px; display: block; color: #0F172A; }
  ul { padding-left: 20px; }
  .note { margin-top: 24px; padding: 12px 14px; background: #ECFDF5; border: 1px solid #A7F3D0; border-radius: 10px; font-size: 12px; color: #065F46; }
</style>
</head>
<body>
  <h1>LittleSteps Learning — Home Progress Summary</h1>
  <div class="meta">Generated locally on ${escapeHtml(getTodayIsoDate())} · Selected Age Group: ${escapeHtml(tText(agePlan.label, language))} · Daily Goal: ${escapeHtml(tText(agePlan.dailyMinutes, language))}</div>
  <div class="grid">
    <div class="box"><strong>⭐ ${progress.stars}</strong>Studio Stars Earned</div>
    <div class="box"><strong>🔥 ${progress.streakDays} day(s)</strong>Current Daily Practice Streak</div>
    <div class="box"><strong>✋ ${motorCount} / 10</strong>Little Hands Fine Motor Activities Tried</div>
    <div class="box"><strong>✍️ ${totalLetters}</strong>Letters Practised (EN / HI / AS / BN)</div>
    <div class="box"><strong>🎵 ${progress.listenedRhymes.length} / 31</strong>Rhymes & Poems Explored</div>
    <div class="box"><strong>🎮 ${playedGames}</strong>Educational Games Played</div>
  </div>
  <h2>Handwriting Breakdown</h2>
  <ul>
    <li>English Small (a–z): ${progress.practicedLetters['en-lower'].length} / 26</li>
    <li>English Capital (A–Z): ${progress.practicedLetters['en-upper'].length} / 26</li>
    <li>Hindi (हिन्दी): ${progress.practicedLetters.hi.length}</li>
    <li>Assamese (অসমীয়া): ${progress.practicedLetters.as.length}</li>
    <li>Bengali (বাংলা): ${progress.practicedLetters.bn.length}</li>
  </ul>
  <h2>Unlocked Studio Badges (${badges.length} / ${STUDIO_BADGES.length})</h2>
  <p>${badges.length > 0 ? badges.map((id) => escapeHtml(tText(STUDIO_BADGES.find((b) => b.id === id)?.title, language))).join(' · ') : 'Keep exploring any studio to earn your first badge!'}</p>
  <div class="note">Privacy note: This report was generated purely from browser local storage on your device. No child names, photos, or artwork are transmitted to external servers.</div>
</body>
</html>`;
}
