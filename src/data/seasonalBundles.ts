import { GameId, Language, LocalizedText, tText, WorksheetId } from '../types/learning';

export type SeasonalBundleId =
  | 'spring-bihu'
  | 'summer-space'
  | 'monsoon-brain'
  | 'autumn-festivals';

export interface SeasonalWordItem {
  emoji: string;
  en: string;
  hi: string;
  as: string;
  bn?: string;
}

export interface SeasonalBundle {
  id: SeasonalBundleId;
  emoji: string;
  seasonTag: LocalizedText;
  ageRange: LocalizedText;
  pastelBg: string;
  borderClass: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  highlights: LocalizedText[];
  words: SeasonalWordItem[];
  miniChallenges: LocalizedText[];
  offlineCraft: LocalizedText;
  linkedGames: GameId[];
  linkedWorksheets: WorksheetId[];
}

export const SEASONAL_BUNDLES: SeasonalBundle[] = [
  {
    id: 'spring-bihu',
    emoji: '🌸',
    seasonTag: { en: 'Spring & Rongali Bihu', hi: 'वसंत और रोंगाली बिहू', as: 'বসন্ত আৰু ৰঙালী বিহু', bn: 'বসন্ত ও রঙ্গালী বিহু' },
    ageRange: { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ', bn: '৪–৮ বছর' },
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    title: {
      en: 'Spring Blossoms & Bihu Nature Pack',
      hi: 'वसंत फूल और प्रकृति गतिविधि पैक',
      as: 'বসন্তৰ ফুল আৰু বিহু প্ৰকৃতি পেকেজ',
      bn: 'বসন্তের ফুল ও বিহু প্রকৃতি প্যাক',
    },
    subtitle: {
      en: 'Celebrate blooming orchards, songbirds, Kopou orchids, petal counting, and four-language spring words.',
      hi: 'खिलते फूल, पक्षी, पंखुड़ी गिनती और चार भाषाओं के वसंत शब्दों के साथ आनंददायक अभ्यास।',
      as: 'কপৌফুল, বসন্তৰ চৰাই, পাহি গণনা আৰু চাৰি ভাষাৰ বসন্তৰ শব্দৰ আনন্দময় অনুশীলন।',
      bn: 'ফুটে থাকা ফুল, গানের পাখি, কপৌ অর্কিড, পাপড়ি গোনা ও চার ভাষার বসন্তের শব্দের মজার অনুশীলন।',
    },
    highlights: [
      { en: '6 Four-Language Spring & Nature Picture Words', hi: '6 चार-भाषी वसंत शब्द कार्ड', as: '৬টা চাৰি-ভাষিক বসন্তৰ শব্দ', bn: '৬টি চার-ভাষিক বসন্ত ও প্রকৃতির ছবির শব্দ' },
      { en: 'Petal Counting & Butterfly Symmetry Sketch', hi: 'पंखुड़ी गिनती और तितली चित्रकला', as: 'পাহি গণনা আৰু পখিলা চিত্ৰকলা', bn: 'পাপড়ি গোনা ও প্রজাপতির প্রতিসাম্য আঁকা' },
      { en: 'Outdoor Leaf-Rubbing Craft Checklist', hi: 'पत्तों की छाप वाली हस्तकला गतिविधि', as: 'পাতৰ ছাপ লোৱা অফলাইন কাৰ্যকলাপ', bn: 'পাতার ছাপ তোলার ঘরোয়া ক্রাফট তালিকা' },
    ],
    words: [
      { emoji: '🌺', en: 'Orchid (Kopou)', hi: 'ऑर्किड फूल', as: 'কপৌফুল', bn: 'অর্কিড ফুল (কপৌ)' },
      { emoji: '🥁', en: 'Drum (Dhol)', hi: 'ढोल', as: 'ঢোল', bn: 'ঢোল' },
      { emoji: '🦋', en: 'Butterfly', hi: 'तितली', as: 'পখিলা', bn: 'প্রজাপতি' },
      { emoji: '🐦', en: 'Cuckoo (Kuli)', hi: 'कोयल', as: 'কুলি চৰাই', bn: 'কোকিল' },
      { emoji: '🌱', en: 'Sprout', hi: 'अंकुर', as: 'গজালি', bn: 'অঙ্কুর' },
      { emoji: '🌞', en: 'Sunshine', hi: 'धूप', as: 'ৰ’দালি', bn: 'রোদ' },
    ],
    miniChallenges: [
      { en: 'Count 5 flowers with 4 petals each. How many petals altogether? (Box: ___)', hi: '5 फूलों में हर एक में 4 पंखुड़ियाँ हैं। कुल कितनी पंखुड़ियाँ हुईं? (उत्तर: ___)', as: '৫ পাহ ফুলৰ প্ৰতিটোত ৪টাকৈ পাহি আছে। মুঠ কিমানটা পাহি? (উত্তৰ: ___)', bn: '৫টি ফুলের প্রতিটিতে ৪টি করে পাপড়ি আছে। মোট কয়টি পাপড়ি হলো? (উত্তর: ___)' },
      { en: 'Draw the matching right wing of a spring butterfly and colour both sides equally.', hi: 'वसंत तितली का दूसरा पंख पूरा बनाएँ और दोनों ओर एक जैसे रंग भरें।', as: 'পখিলাটোৰ আনটো পাখি আঁকি দুয়োফালে সমান ৰং পূৰাওক।', bn: 'বসন্তের প্রজাপতির ডান ডানাটি এঁকে দুই পাশে সমান রঙ ভরো।' },
      { en: 'Write two happy sentences about your favourite spring flower or bird.', hi: 'अपने पसंदीदा वसंत फूल या पक्षी पर दो छोटे वाक्य लिखें।', as: 'আপোনাৰ প্ৰিয় বসন্তৰ ফুল বা চৰাইৰ বিষয়ে দুটা বাক্য লিখক।', bn: 'তোমার প্রিয় বসন্তের ফুল বা পাখি নিয়ে দুটি সুন্দর বাক্য লেখো।' },
    ],
    offlineCraft: {
      en: 'Nature Leaf Rubbing: Place 3 fallen leaves under plain paper and gently rub crayons sideways to reveal leaf veins!',
      hi: 'पत्ती छाप कला: कागज़ के नीचे 3 गिरी हुई पत्तियाँ रखें और क्रेयॉन से हल्के हाथ से रगड़कर उनकी रेखाएँ उभारें!',
      as: 'পাতৰ ছাপ চিত্ৰ: কাগজৰ তলত ৩টা সৰা পাত ৰাখি ক্ৰেয়নেৰে লাহেকৈ ঘঁহি পাতৰ শিৰা উলিয়াওক!',
      bn: 'পাতার ছাপ শিল্প: সাদা কাগজের নিচে ৩টি ঝরে পড়া পাতা রেখে মোমরঙ দিয়ে হালকাভাবে ঘষে পাতার শিরা ফুটিয়ে তোলো!',
    },
    linkedGames: ['colouring-book', 'living-plants-habitats', 'pattern-train'],
    linkedWorksheets: ['plant-body-senses-sheet', 'connect-dots-sheet', 'vocabulary-practice'],
  },
  {
    id: 'summer-space',
    emoji: '🚀',
    seasonTag: { en: 'Summer & Space', hi: 'गर्मी और अंतरिक्ष', as: 'গ্ৰীষ্ম আৰু মহাকাশ', bn: 'গ্রীষ্ম ও মহাকাশ' },
    ageRange: { en: 'Ages 5–8', hi: '5–8 वर्ष', as: '৫–৮ বছৰ', bn: '৫–৮ বছর' },
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    title: {
      en: 'Summer Sunshine & Space Explorer Pack',
      hi: 'गर्मी की छुट्टी और अंतरिक्ष खोज पैक',
      as: 'গ্ৰীষ্মৰ বন্ধ আৰু মহাকাশ অভিযান পেকেজ',
      bn: 'গ্রীষ্মের রোদ ও মহাকাশ অভিযান প্যাক',
    },
    subtitle: {
      en: 'Planet facts, cool fruit math problems, rocket countdowns, and stargazing home missions.',
      hi: 'ग्रहों की जानकारी, गर्मियों के फलों का गणित, रॉकेट उल्टी गिनती और तारे देखने का चार्ट।',
      as: 'গ্ৰহৰ তথ্য, গৰমৰ ফলৰ গণিত, ৰকেটৰ ওলোটা গণনা আৰু আকাশৰ তৰা চোৱাৰ তালিকা।',
      bn: 'গ্রহের তথ্য, গরমের ফলের মজার অঙ্ক, রকেটের উল্টো গণনা ও রাতের আকাশে তারা দেখার মিশন।',
    },
    highlights: [
      { en: '8-Planet Order & Fun Fact Mini-Sheet', hi: '8 ग्रहों का क्रम और रोचक तथ्य', as: '৮টা গ্ৰহৰ ক্ৰম আৰু আমোদজনক তথ্য', bn: '৮টি গ্রহের ক্রম ও মজার তথ্যের মিনি-শিট' },
      { en: 'Mango & Watermelon Mental Math Sums', hi: 'आम व तरबूज़ के मज़ेदार गणित सवाल', as: 'আম আৰু তৰমুজৰ গণিত প্ৰশ্ন', bn: 'আম ও তরমুজের মজার মানসিক অঙ্ক' },
      { en: 'Evening Sky Stargazing Checklist', hi: 'शाम के आकाश में तारे व चाँद खोजने की सूची', as: 'সন্ধিয়াৰ আকাশ চোৱাৰ চেকলিষ্ট', bn: 'সন্ধ্যার আকাশে চাঁদ-তারা দেখার তালিকা' },
    ],
    words: [
      { emoji: '🪐', en: 'Planet', hi: 'ग्रह', as: 'গ্ৰহ', bn: 'গ্রহ' },
      { emoji: '🚀', en: 'Rocket', hi: 'रॉकेट', as: 'ৰকেট', bn: 'রকেট' },
      { emoji: '🥭', en: 'Mango', hi: 'आम', as: 'আম', bn: 'আম' },
      { emoji: '🍉', en: 'Watermelon', hi: 'तरबूज़', as: 'তৰমুজ', bn: 'তরমুজ' },
      { emoji: '🌙', en: 'Crescent Moon', hi: 'अर्धचंद्र', as: 'কাঁচিজোন', bn: 'বাঁকা চাঁদ' },
      { emoji: '⭐', en: 'Constellation', hi: 'तारामंडल', as: 'নক্ষত্ৰমণ্ডল', bn: 'নক্ষত্রমণ্ডল' },
    ],
    miniChallenges: [
      { en: 'Rocket Countdown: Write numbers backwards from 20 to 1, then shout BLAST OFF!', hi: 'रॉकेट उल्टी गिनती: 20 से 1 तक उल्टी गिनती लिखें!', as: 'ৰকেট ওলোটা গণনা: ২০ৰ পৰা ১লৈ ওলোটাকৈ লিখক!', bn: 'রকেট কাউন্টডাউন: ২০ থেকে ১ পর্যন্ত উল্টো করে সংখ্যাগুলো লেখো!' },
      { en: 'Name the 3rd planet from the Sun (___) and the largest planet with a Great Red Spot (___).', hi: 'सूरज से तीसरा ग्रह (___) और सबसे बड़ा ग्रह (___) लिखें।', as: 'সূৰ্যৰ পৰা ৩য় গ্ৰহ (___) আৰু আটাইতকৈ ডাঙৰ গ্ৰহ (___) লিখক।', bn: 'সূর্য থেকে ৩য় গ্রহ (___) এবং সবচেয়ে বড় গ্রহটির (___) নাম লেখো।' },
      { en: 'Summer Fruit Stall: 1 mango costs ₹15. How much do 3 mangoes cost? (___)', hi: 'फल की दुकान: 1 आम ₹15 का है। 3 आम कितने के होंगे? (___)', as: 'ফলৰ দোকান: ১টা আম ₹১৫। ৩টা আমৰ দাম কিমান? (___)', bn: 'ফলের দোকান: ১টি আমের দাম ₹১৫। ৩টি আমের দাম কত? (___)' },
    ],
    offlineCraft: {
      en: 'Paper Straw Rocket: Roll a strip of paper around a pencil, tape one end closed, add paper fins, and blow through a straw to launch!',
      hi: 'कागज़ का रॉकेट: पेंसिल पर कागज़ लपेटकर एक सिरा बंद करें, पंख लगाएँ और स्ट्रॉ से फूँककर उड़ाएँ!',
      as: 'কাগজৰ ৰকেট: পেঞ্চিলত কাগজ মেৰিয়াই এটা মূৰ বন্ধ কৰক, পাখি লগাওক আৰু ষ্ট্ৰ’ৰে ফুঁৱাই উৰুৱাওক!',
      bn: 'কাগজের স্ট্র রকেট: পেন্সিলের গায়ে কাগজ মুড়ে এক মুখ বন্ধ করো, কাগজের ডানা লাগাও আর স্ট্র দিয়ে ফুঁ দিয়ে ওড়াও!',
    },
    linkedGames: ['solar-system', 'reverse-counting', 'adaptive-mental-math'],
    linkedWorksheets: ['solar-safety-habits-sheet', 'skip-counting-sheet', 'fractions-money-sheet'],
  },
  {
    id: 'monsoon-brain',
    emoji: '🌧️',
    seasonTag: { en: 'Monsoon & Rainy Day', hi: 'मानसून और बारिश के दिन', as: 'বাৰিষা আৰু বৰষুণৰ দিন', bn: 'বর্ষা ও বৃষ্টির দিন' },
    ageRange: { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ', bn: '৪–৮ বছর' },
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    title: {
      en: 'Monsoon Rainy-Day Brain & Water Pack',
      hi: 'मानसून दिमागी खेल और जल चक्र पैक',
      as: 'বাৰিষাৰ মগজুৰ খেল আৰু জলচক্ৰ পেকেজ',
      bn: 'বর্ষার বৃষ্টির দিনের বুদ্ধি ও জলচক্র প্যাক',
    },
    subtitle: {
      en: 'Cozy indoor puzzles, water-cycle diagrams, frog skip-counting, and paper-boat craft fun.',
      hi: 'घर के अंदर की पहेलियाँ, जल चक्र, मेंढक छलांग गिनती और कागज़ की नाव बनाने की गतिविधि।',
      as: 'ঘৰৰ ভিতৰত খেলা সাঁথৰ, জলচক্ৰ, ভেকুলীৰ জঁপিয়াই গণনা আৰু কাগজৰ নাও সজাৰ আনন্দ।',
      bn: 'ঘরে বসে মজার ধাঁধা, জলচক্রের ছবি, ব্যাঙের লাফ গণনা ও কাগজের নৌকা বানানোর আনন্দ।',
    },
    highlights: [
      { en: 'Water Cycle 4-Step Story & Diagram', hi: 'जल चक्र के 4 आसान चरण', as: 'জলচক্ৰৰ ৪টা সহজ স্তৰ', bn: 'জলচক্রের ৪টি সহজ ধাপ ও ছবি' },
      { en: 'Raindrop Pattern & Indoor Logic Riddles', hi: 'बारिश की बूँदों के पैटर्न व पहेलियाँ', as: 'বৰষুণৰ টোপালৰ আৰ্হি আৰু সাঁথৰ', bn: 'বৃষ্টির ফোঁটার প্যাটার্ন ও ঘরোয়া ধাঁধা' },
      { en: 'Fold-a-Paper-Boat Float Experiment', hi: 'कागज़ की नाव और तैरने-डूबने का प्रयोग', as: 'কাগজৰ নাও ভাঁহি থকাৰ বিজ্ঞান পৰীক্ষা', bn: 'কাগজের নৌকা ভাসানোর বিজ্ঞান পরীক্ষা' },
    ],
    words: [
      { emoji: '☔', en: 'Umbrella', hi: 'छाता', as: 'ছাতি', bn: 'ছাতা' },
      { emoji: '🐸', en: 'Frog', hi: 'मेंढक', as: 'ভেকুলী', bn: 'ব্যাঙ' },
      { emoji: '🌈', en: 'Rainbow', hi: 'इंद्रधनुष', as: 'ৰামধেনু', bn: 'রামধনু' },
      { emoji: '⛵', en: 'Paper Boat', hi: 'कागज़ की नाव', as: 'কাগজৰ নাও', bn: 'কাগজের নৌকা' },
      { emoji: '☁️', en: 'Raincloud', hi: 'बादल', as: 'ডাৱৰ', bn: 'মেঘ' },
      { emoji: '🦚', en: 'Peacock', hi: 'मोर', as: 'ময়ূৰ', bn: 'ময়ূর' },
    ],
    miniChallenges: [
      { en: 'Rainbow Colours: List all 7 colours of the rainbow in order (VIBGYOR).', hi: 'इंद्रधनुष के सातों रंग क्रम से लिखें।', as: 'ৰামধেনুৰ সাতোটা ৰং ক্ৰমত লিখক।', bn: 'রামধনুর সাতটি রঙ ক্রমানুসারে লেখো।' },
      { en: 'Frog Hops: Complete the lily-pad jump by 5s: 5, 10, ___, 20, ___, 30.', hi: 'मेंढक की 5-5 की छलांग पूरी करें: 5, 10, ___, 20, ___, 30।', as: '৫কৈ জঁপিয়াই পূৰণ কৰক: ৫, ১০, ___, ২০, ___, ৩০।', bn: 'ব্যাঙের ৫ করে লাফ সম্পূর্ণ করো: ৫, ১০, ___, ২০, ___, ৩০।' },
      { en: 'Sink or Float: Predict 3 items at home that float on water and 3 that sink!', hi: 'तैरना या डूबना: घर की 3 तैरने वाली और 3 डूबने वाली चीज़ों के नाम लिखें।', as: 'ভাহে নে ডুবে: পানীত ভাহি থকা ৩টা আৰু ডুবি যোৱা ৩টা বস্তুৰ নাম লিখক।', bn: 'ভাসে না ডোবে: ঘরের ৩টি জিনিস যা জলে ভাসে আর ৩টি যা ডুবে যায় তার নাম লেখো!' },
    ],
    offlineCraft: {
      en: 'Paper Boat Float Test: Fold two paper boats and gently test how many dry beans or coins each boat can carry in a tub of water!',
      hi: 'कागज़ की नाव प्रयोग: दो कागज़ की नावें बनाएँ और पानी के टब में गिनें कि नाव कितने सिक्के संभाल सकती है!',
      as: 'কাগজৰ নাও পৰীক্ষা: দুখন কাগজৰ নাও সাজি পানীৰ বাল্টিত কিমানটা মুদ্ৰা কঢ়িয়াব পাৰে পৰীক্ষা কৰক!',
      bn: 'কাগজের নৌকা পরীক্ষা: দুটি কাগজের নৌকা বানিয়ে জলের গামলায় ভাসিয়ে দেখো প্রতিটি নৌকা কয়টি কয়েন বইতে পারে!',
    },
    linkedGames: ['seasons-weather', 'adaptive-science-logic', 'path-maze'],
    linkedWorksheets: ['water-cycle-ecosystems-sheet', 'garden-maze-sudoku-sheet', 'pattern-sizes-sheet'],
  },
  {
    id: 'autumn-festivals',
    emoji: '🪔',
    seasonTag: { en: 'Autumn & Festivals', hi: 'शरद और त्योहार', as: 'শৰৎ আৰু উৎসৱ', bn: 'শরৎ ও উৎসব' },
    ageRange: { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ', bn: '৪–৮ বছর' },
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    title: {
      en: 'Autumn Lights & Festival Craft Pack',
      hi: 'शरद उत्सव, दीये और रंगोली पैक',
      as: 'শৰতৰ পোহৰ আৰু উৎসৱৰ কলা পেকেজ',
      bn: 'শরতের আলো ও উৎসবের ক্রাফট প্যাক',
    },
    subtitle: {
      en: 'Geometric rangoli patterns, lantern symmetry, sweet-sharing fractions, and family kindness notes.',
      hi: 'रंगोली के ज्यामितीय पैटर्न, लालटेन कला, मिठाई बाँटने के भिन्न और परिवार के लिए धन्यवाद कार्ड।',
      as: 'ৰংগোলীৰ জ্যামিতিক আৰ্হি, চাকিৰ চিত্ৰ, মিঠাই ভগোৱা অংক আৰু পৰিয়ালৰ শুভেচ্ছা পত্ৰ।',
      bn: 'জ্যামিতিক রঙ্গোলি প্যাটার্ন, লণ্ঠনের প্রতিসাম্য, মিষ্টি ভাগের ভগ্নাংশ ও পরিবারের জন্য শুভেচ্ছা কার্ড।',
    },
    highlights: [
      { en: 'Rangoli Shapes & Pattern Grid Art', hi: 'रंगोली आकार और पैटर्न ग्रिड', as: 'ৰংগোলী আকৃতি আৰু আৰ্হি গ্ৰীড', bn: 'রঙ্গোলির আকার ও প্যাটার্ন গ্রিড আর্ট' },
      { en: 'Festival Sweets Sharing Math', hi: 'मिठाई बाँटने के बराबर भाग सवाल', as: 'মিঠাই সমানে ভগোৱাৰ গণিত', bn: 'উৎসবের মিষ্টি সমান ভাগে ভাগ করার অঙ্ক' },
      { en: 'Kindness & Gratitude Family Card', hi: 'परिवार के लिए आभार व शुभ संदेश कार्ड', as: 'পৰিয়ালৰ বাবে মৰমৰ শুভেচ্ছা কাৰ্ড', bn: 'পরিবারের জন্য কৃতজ্ঞতা ও শুভেচ্ছা কার্ড' },
    ],
    words: [
      { emoji: '🪔', en: 'Clay Lamp (Diya)', hi: 'दीया', as: 'মাটিৰ চাকি', bn: 'মাটির প্রদীপ' },
      { emoji: '🏮', en: 'Lantern', hi: 'लालटेन', as: 'আকাশবন্তি', bn: 'ফানুস / লণ্ঠন' },
      { emoji: '🌼', en: 'Marigold', hi: 'गेंदा फूल', as: 'নাৰ্জী ফুল', bn: 'গাঁদা ফুল' },
      { emoji: '🍬', en: 'Sweets', hi: 'मिठाई', as: 'মিঠাই', bn: 'মিষ্টি' },
      { emoji: '🌾', en: 'Harvest', hi: 'फ़सल', as: 'শস্য', bn: 'ফসল' },
      { emoji: '🤝', en: 'Sharing', hi: 'बाँटना', as: 'ভগাই লোৱা', bn: 'ভাগ করে নেওয়া' },
    ],
    miniChallenges: [
      { en: 'Rangoli Pattern: Circle, Star, Triangle, Circle, Star, ___ — draw the next 3 shapes!', hi: 'रंगोली पैटर्न: गोला, तारा, त्रिभुज, गोला, तारा, ___ — अगले 3 आकार बनाएँ!', as: 'ৰংগোলী আৰ্হি: বৃত্ত, তৰা, ত্ৰিভুজ, বৃত্ত, তৰা, ___ — পাছৰ ৩টা আকৃতি আঁকক!', bn: 'রঙ্গোলি প্যাটার্ন: বৃত্ত, তারা, ত্রিভুজ, বৃত্ত, তারা, ___ — পরের ৩টি আকার আঁকো!' },
      { en: 'Sweet Box: 16 laddoos are packed equally in 4 boxes. How many laddoos in each box? (___)', hi: 'मिठाई का डिब्बा: 16 लड्डू 4 डिब्बों में बराबर रखे गए। हर डिब्बे में कितने लड्डू? (___)', as: 'মিঠাইৰ বাকচ: ১৬টা লাড়ু ৪টা বাকচত সমানে ভৰালে প্ৰতিটোত কিমানটা? (___)', bn: 'মিষ্টির বাক্স: ১৬টি নাড়ু ৪টি বাক্সে সমানভাবে রাখলে প্রতিটি বাক্সে কয়টি থাকবে? (___)' },
      { en: 'Write 3 things you are thankful for this season!', hi: 'इस मौसम में ऐसी 3 बातें लिखें जिनके लिए आप आभारी हैं!', as: 'এই ঋতুত আপুনি কৃতজ্ঞ হোৱা ৩টা কথা লিখক!', bn: 'এই ঋতুতে তুমি যে ৩টি জিনিসের জন্য কৃতজ্ঞ, তা লেখো!' },
    ],
    offlineCraft: {
      en: 'Paper Lantern Craft: Fold colourful A4 paper lengthwise, cut parallel slits from the folded edge (stop 2cm early), unfold, roll into a cylinder and tape!',
      hi: 'कागज़ की लालटेन: रंगीन कागज़ को बीच से मोड़कर समानांतर कट लगाएँ, खोलकर गोल घुमाएँ और हैंडल चिपकाएँ!',
      as: 'কাগজৰ আকাশবন্তি: ৰঙীন কাগজ ভাঁজ কৰি সমান্তৰালকৈ কাটি মেলি ঘূৰণীয়াকৈ আঠা লগাওক!',
      bn: 'কাগজের লণ্ঠন তৈরি: রঙিন A4 কাগজ লম্বালম্বি ভাঁজ করে সমান্তরাল চেরা কাটো, খুলে গোল করে আঠা লাগিয়ে হ্যান্ডেল বানাও!',
    },
    linkedGames: ['shape-arrangement', 'adaptive-fractions-money', 'drawing-studio'],
    linkedWorksheets: ['shape-matching', 'multiplication-arrays-sheet', 'trilingual-sentences-sheet'],
  },
];

export function getSeasonalBundleById(id: SeasonalBundleId): SeasonalBundle {
  return SEASONAL_BUNDLES.find((b) => b.id === id) ?? SEASONAL_BUNDLES[0];
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildDownloadableBundleHtml(bundle: SeasonalBundle, language: Language): string {
  const title = escapeHtml(tText(bundle.title, language));
  const subtitle = escapeHtml(tText(bundle.subtitle, language));
  const seasonTag = escapeHtml(tText(bundle.seasonTag, language));
  const ageRange = escapeHtml(tText(bundle.ageRange, language));
  const craft = escapeHtml(tText(bundle.offlineCraft, language));

  const wordsHtml = bundle.words
    .map(
      (w) => `
      <div class="word-card">
        <div class="emoji">${w.emoji}</div>
        <div class="word-main">${escapeHtml(tText(w, language))}</div>
        <div class="word-sub">${escapeHtml(w.en)} · ${escapeHtml(w.hi)} · ${escapeHtml(w.as)}${w.bn ? ` · ${escapeHtml(w.bn)}` : ''}</div>
        <div class="line"></div>
      </div>`
    )
    .join('');

  const challengesHtml = bundle.miniChallenges
    .map(
      (ch, idx) => `
      <div class="challenge">
        <strong>${idx + 1}.</strong> ${escapeHtml(tText(ch, language))}
        <div class="write-box"></div>
      </div>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="${language}">
<head>
  <meta charset="UTF-8" />
  <title>${title} — LittleSteps Learning</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 820px; margin: 24px auto; padding: 24px; color: #1e293b; background: #fff; }
    header { border-bottom: 2px solid #f59e0b; padding-bottom: 12px; margin-bottom: 20px; }
    .kicker { font-size: 13px; font-weight: 700; color: #b45309; text-transform: uppercase; letter-spacing: 0.04em; }
    h1 { margin: 6px 0; font-size: 26px; }
    h2 { margin: 22px 0 10px; font-size: 18px; border-left: 4px solid #d94a2b; padding-left: 10px; }
    .words-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    .word-card { border: 1.5px solid #cbd5e1; border-radius: 12px; padding: 12px; text-align: center; }
    .emoji { font-size: 30px; margin-bottom: 4px; }
    .word-main { font-weight: 800; font-size: 16px; }
    .word-sub { font-size: 11px; color: #64748b; margin-top: 2px; }
    .line { border-bottom: 1.5px dashed #94a3b8; height: 22px; margin-top: 8px; }
    .challenge { border: 1.5px solid #cbd5e1; border-radius: 12px; padding: 12px; margin-bottom: 10px; }
    .write-box { border: 1.5px dashed #94a3b8; border-radius: 8px; height: 54px; margin-top: 8px; }
    .craft { background: #fffbeb; border: 1.5px solid #fcd34d; border-radius: 12px; padding: 14px; font-size: 14px; line-height: 1.5; }
    footer { margin-top: 24px; padding-top: 10px; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b; display: flex; justify-content: space-between; }
    @media print { body { margin: 0; padding: 12px; } }
  </style>
</head>
<body>
  <header>
    <div class="kicker">LittleSteps Learning · ${seasonTag} · ${ageRange}</div>
    <h1>${bundle.emoji} ${title}</h1>
    <p style="margin:4px 0 0;color:#475569;">${subtitle}</p>
  </header>
  <h2>Four-Language Word Cards (EN · HI · AS · BN)</h2>
  <div class="words-grid">${wordsHtml}</div>
  <h2>Hands-On Paper Challenges</h2>
  ${challengesHtml}
  <h2>Family Offline Craft</h2>
  <div class="craft">${craft}</div>
  <footer>
    <span>LittleSteps Learning — Learn. Play. Grow.</span>
    <span>Free &amp; Child-Safe · Printable A4 Activity Bundle</span>
  </footer>
</body>
</html>`;
}
