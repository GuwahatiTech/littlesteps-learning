import {
  AgeBand,
  Batch3GameId,
  CategoryId,
  GameDifficulty,
  LearningCentreId,
  LocalizedText,
} from '../types/learning';

export interface Batch3CatalogMeta {
  id: Batch3GameId;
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

export const BATCH3_GAMES_CATALOG: Batch3CatalogMeta[] = [
  {
    id: 'b3-animal-rescue-mission',
    centre: 'science-gk',
    categories: ['science', 'general-knowledge'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🚑',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    contentKind: 'game',
    title: L(
      'Animal Rescue Mission',
      'पशु बचाव अभियान',
      'প্ৰাণী উদ্ধাৰ অভিযান',
      'প্রাণী উদ্ধার অভিযান'
    ),
    shortDesc: L(
      'Help lost animals safely return to their natural forest, ocean, desert, snowy & wetland homes!',
      'भटके हुए प्यारे जानवरों को जंगल, समुद्र, रेगिस्तान और बर्फीले घर सुरक्षित पहुँचाएँ!',
      'বাট হেৰুওৱা প্ৰাণীবোৰক অৰণ্য, সাগৰ, মৰুভূমি আৰু বৰফৰ ঘৰলৈ নিৰাপদে ঘূৰাই পঠিয়াওক!',
      'হারিয়ে যাওয়া প্রাণীদের নিরাপদে বন, সাগর, মরুভূমি আর তুষার-ঘরে ফিরিয়ে দাও!'
    ),
    instruction: L(
      'Read the rescue clue for the lost animal and tap the right safe habitat sanctuary!',
      'खोए हुए जानवर का संकेत पढ़ें और उसके सही सुरक्षित आवास पर टैप करें!',
      'প্ৰাণীটোৰ সূত্ৰটো পঢ়ক আৰু তাৰ শুদ্ধ নিৰাপদ বাসস্থানত টেপ কৰক!',
      'হারানো প্রাণীটির ইঙ্গিত পড়ো আর তার সঠিক নিরাপদ বাসস্থানে ট্যাপ করো!'
    ),
    categoryLabel: L('Wildlife Rescue', 'वन्यजीव बचाव', 'বন্যপ্ৰাণী উদ্ধাৰ', 'প্রাণী উদ্ধার'),
    ageRange: AGE_4_8,
  },
  {
    id: 'b3-space-rocket-numbers',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🚀',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    contentKind: 'game',
    title: L(
      'Space Rocket Number Challenge',
      'अंतरिक्ष रॉकेट संख्या चुनौती',
      'মহাকাশ ৰকেট সংখ্যা প্ৰত্যাহ্বান',
      'মহাকাশ রকেট সংখ্যা চ্যালেঞ্জ'
    ),
    shortDesc: L(
      'Power up your pastel space rocket by solving number sequences, sums & skip-counting fuel cells!',
      'संख्या क्रम, जोड़ और स्किप-काउंटिंग हल करके अपने रॉकेट को चाँद और ग्रहों तक उड़ाएँ!',
      'সংখ্যাৰ ক্ৰম আৰু গণিত সমাধান কৰি ৰকেটটোক জোনবাই আৰু গ্ৰহলৈ উৰুৱাওক!',
      'সংখ্যা ক্রম আর যোগ-গুণ সমাধান করে রকেটে জ্বালানি ভরে চাঁদ ও গ্রহে উড়ে যাও!'
    ),
    instruction: L(
      'Solve each glowing fuel-cell number mission to boost your space rocket toward the stars!',
      'रॉकेट में ईंधन भरने और आगे बढ़ाने के लिए सही संख्या चुनें!',
      'ৰকেটত ইন্ধন ভৰাই ওপৰলৈ নিবলৈ শুদ্ধ সংখ্যাটো বাছনি কৰক!',
      'রকেটের জ্বালানি ভরে মহাকাশে ওড়াতে প্রতিটি ধাপে সঠিক সংখ্যা বেছে নাও!'
    ),
    categoryLabel: L('Space Maths', 'अंतरिक्ष गणित', 'মহাকাশ গণিত', 'মহাকাশ গণিত'),
    ageRange: AGE_4_8,
  },
  {
    id: 'b3-treasure-island-maths',
    centre: 'number-centre',
    categories: ['mathematics', 'puzzles'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🏴‍☠️',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    contentKind: 'game',
    title: L(
      'Treasure Island Maths Quest',
      'खज़ाना द्वीप गणित अभियान',
      'গুপ্তধন দ্বীপ গণিত অভিযান',
      'গুপ্তধন দ্বীপ গণিত অভিযান'
    ),
    shortDesc: L(
      'Sail from island to island solving coin, gem & sharing maths puzzles to open the golden chest!',
      'सोने के सिक्कों और रत्नों के गणित सवाल हल कर द्वीप से द्वीप जाएँ और खज़ाना खोलें!',
      'সোণৰ মুদ্ৰা আৰু মণিৰ গণিত সাঁথৰ সমাধান কৰি গুপ্তধনৰ বাকচ খোলক!',
      'সোনার মুদ্রা আর রত্নের অঙ্ক সমাধান করে দ্বীপ পার হয়ে সোনার সিন্দুক খোলো!'
    ),
    instruction: L(
      'Solve the maths lock on each island stepping stone to sail closer to the golden treasure chest!',
      'हर द्वीप की गणित पहेली हल करें और सोने के खज़ाने तक पहुँचें!',
      'প্ৰতিটো দ্বীপৰ গণিত সাঁথৰ সমাধান কৰি গুপ্তধনৰ ওচৰ চাপক!',
      'প্রতিটি দ্বীপের অঙ্কের তালা খুলে সোনার গুপ্তধনের সিন্দুকে পৌঁছে যাও!'
    ),
    categoryLabel: L('Adventure Maths', 'खज़ाना गणित', 'অভিযান গণিত', 'অ্যাডভেঞ্চার গণিত'),
    ageRange: AGE_4_8,
  },
  {
    id: 'b3-jungle-spelling-adventure',
    centre: 'language-centre',
    categories: ['english'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🦜',
    pastelBg: 'bg-[#ECFDF5]',
    borderClass: 'border-emerald-200',
    contentKind: 'game',
    title: L(
      'Jungle Spelling Adventure',
      'जंगल स्पेलिंग रोमांच',
      'অৰণ্য বানান অভিযান',
      'জঙ্গল বানান অভিযান'
    ),
    shortDesc: L(
      'Tap wooden jungle letter tiles with spoken phonics hints to spell animals, plants & nature words!',
      'बोलते संकेतों और चित्रों के साथ लकड़ी के अक्षर जोड़कर अंग्रेज़ी शब्द बनाना सीखें!',
      'ছবি চাই আৰু উচ্চাৰণ শুনি কাঠৰ আখৰ মিলাই ইংৰাজী শব্দ বনোৱা শিকক!',
      'ছবি দেখে আর উচ্চারণ শুনে কাঠের অক্ষর সাজিয়ে ইংরেজি শব্দ বানান করো!'
    ),
    instruction: L(
      'Look at the jungle picture, tap Listen, and click the wooden letter tiles in the right order!',
      'चित्र देखें, आवाज़ सुनें और सही क्रम में अक्षर टाइल चुनकर शब्द बनाएँ!',
      'ছবিখন চাওক, শব্দটো শুনক আৰু শুদ্ধ ক্ৰমত আখৰবোৰ বাছক!',
      'ছবি দেখো, শব্দটি শোনো এবং সঠিক ক্রমে কাঠের অক্ষরগুলোতে ট্যাপ করো!'
    ),
    categoryLabel: L('English Spelling', 'अंग्रेज़ी स्पेलिंग', 'ইংৰাজী বানান', 'ইংরেজি বানান'),
    ageRange: AGE_4_8,
  },
  {
    id: 'b3-musical-memory-challenge',
    centre: 'memory-brain',
    categories: ['brain-games'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🎼',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    contentKind: 'game',
    title: L(
      'Musical Memory Challenge',
      'संगीत स्मृति चुनौती',
      'সংগীত স্মৃতি প্ৰত্যাহ্বান',
      'সুরেলা স্মৃতি চ্যালেঞ্জ'
    ),
    shortDesc: L(
      'Listen to adorable orchestra animals play musical notes, then tap the instruments back in order!',
      'प्यारे जानवरों की धुन सुनें और देखें, फिर उसी क्रम में वाद्ययंत्र बजाकर याददाश्त बढ़ाएँ!',
      'মৰমলগা প্ৰাণীবোৰে বজোৱা সুৰ শুনক আৰু একে ক্ৰমত বাদ্যযন্ত্ৰত টেপ কৰক!',
      'মিষ্টি প্রাণীদের বাজানো সুর শোনো আর ঠিক সেই ক্রমে বাদ্যযন্ত্রে ট্যাপ করো!'
    ),
    instruction: L(
      'Watch and listen to the glowing musical pads, then repeat the melody in the exact same order!',
      'चमकते संगीत पैड को देखें और सुनें, फिर बिल्कुल उसी क्रम में बजाएँ!',
      'জ্বলি উঠা সুৰৰ বুটামবোৰ চাই আৰু শুনি একে ক্ৰমত দোহাৰক!',
      'উজ্জ্বল বাদ্যযন্ত্রগুলো দেখো ও শোনো, তারপর একই ক্রমে বাজাও!'
    ),
    categoryLabel: L('Musical Brain', 'संगीत स्मृति', 'সংগীত স্মৃতি', 'সুরেলা স্মৃতি'),
    ageRange: AGE_4_8,
  },
  {
    id: 'b3-fruit-sorting-challenge',
    centre: 'visual-learning',
    categories: ['shapes-patterns', 'science'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🍓',
    pastelBg: 'bg-[#FFE4E6]',
    borderClass: 'border-rose-200',
    contentKind: 'game',
    title: L(
      'Fruit Sorting Challenge',
      'फल छँटाई चुनौती',
      'ফল বচা প্ৰত্যাহ্বান',
      'ফল বাছাই চ্যালেঞ্জ'
    ),
    shortDesc: L(
      'Sort colourful orchard fruits into baskets by colour, single vs many seeds, and tree vs vine!',
      'रंग, बीज की संख्या और पेड़-बेल के आधार पर रसीले फलों को सही टोकरी में छांटें!',
      'ৰং, গুটিৰ সংখ্যা আৰু গছ-লতাৰ ভিত্তিত ফলবোৰ শুদ্ধ পাচিত ভৰাওক!',
      'রং, বীজের সংখ্যা আর গাছ-লতা অনুযায়ী রসালো ফলগুলো সঠিক ঝুড়িতে সাজাও!'
    ),
    instruction: L(
      'Check the orchard sorting rule at the top, then tap the right wooden basket for each fruit!',
      'ऊपर लिखा नियम पढ़ें और हर फल को उसकी सही टोकरी में रखें!',
      'ওপৰৰ নিয়মটো পঢ়ক আৰু প্ৰতিটো ফল শুদ্ধ পাচিত থওক!',
      'ওপরের বাছাই নিয়মটি দেখো আর প্রতিটি ফলের জন্য সঠিক ঝুড়িতে ট্যাপ করো!'
    ),
    categoryLabel: L('Sorting & Science', 'छँटाई व विज्ञान', 'বাছনি আৰু বিজ্ঞান', 'বাছাই ও বিজ্ঞান'),
    ageRange: AGE_4_7,
  },
  {
    id: 'b3-little-chef-measurement',
    centre: 'number-centre',
    categories: ['mathematics', 'science'],
    ages: ['4-5', '6-7', '8'],
    emoji: '👩‍🍳',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    contentKind: 'game',
    title: L(
      'Little Chef Measurement Game',
      'नन्हे शेफ माप खेल',
      'কণমানি ৰান্ধনীৰ জোখ-মাখ খেল',
      'ছোট্ট শেফ মাপজোখ খেলা'
    ),
    shortDesc: L(
      'Pour cups and millilitres into the kitchen measuring jug to match tasty smoothie & pancake recipes!',
      'स्वादिष्ट स्मूदी और पैनकेक बनाने के लिए कप और मिलीलीटर से सही मात्रा नापकर डालें!',
      'সোৱাদলগা স্মুদি আৰু পেনকেক বনাবলৈ কাপ আৰু মিলিলিটাৰ জুখি পাত্ৰত ঢালক!',
      'মজার স্মুদি আর প্যানকেক বানাতে কাপ ও মিলিলিটার মেপে ঠিকমতো জগে ঢালো!'
    ),
    instruction: L(
      'Tap the measuring scoops below to fill the jug to the exact recipe line, then tap Serve Dish!',
      'सही मात्रा तक जग भरने के लिए नीचे के माप चम्मच दबाएँ, फिर परोसें बटन दबाएँ!',
      'তলৰ জোখৰ চামুচবোৰত টিপি ৰেচিপিৰ ৰেখালৈকে পূৰাওক, তাৰ পাছত পৰিৱেশন কৰক টিপক!',
      'রেসিপির ঠিক দাগ পর্যন্ত ভরতে নিচের মাপার চামচে ট্যাপ করো, তারপর পরিবেশন করো টিপো!'
    ),
    categoryLabel: L('Kitchen Measurement', 'रसोई माप', 'ৰান্ধনিশালৰ জোখ', 'রান্নাঘর মাপজোখ'),
    ageRange: AGE_4_8,
  },
  {
    id: 'b3-traffic-rules-adventure',
    centre: 'science-gk',
    categories: ['general-knowledge', 'puzzles'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🚦',
    pastelBg: 'bg-[#FEF9C3]',
    borderClass: 'border-yellow-200',
    contentKind: 'game',
    title: L(
      'Traffic Rules Adventure',
      'यातायात नियम रोमांच',
      'যান-বাহন নিয়ম অভিযান',
      'ট্রাফিক নিয়ম অ্যাডভেঞ্চার'
    ),
    shortDesc: L(
      'Master glowing traffic lights, zebra crossings, helmets, seatbelts & safe road signs on a town walk!',
      'ट्रैफ़िक लाइट, ज़ेबरा क्रॉसिंग, हेलमेट, सीटबेल्ट और सड़क सुरक्षा के नियम खेल-खेल में सीखें!',
      'ট্ৰেফিক লাইট, জেব্ৰা ক্ৰছিং, হেলমেট, ছীটবেল্ট আৰু পথ সুৰক্ষাৰ নিয়ম শিকক!',
      'ট্রাফিক লাইট, জেব্রা ক্রসিং, হেলমেট, সিটবেল্ট আর সড়ক নিরাপত্তার নিয়ম শেখো!'
    ),
    instruction: L(
      'Look at the street sign or glowing traffic light and choose the safest action!',
      'सड़क के संकेत या ट्रैफ़िक लाइट को देखें और सबसे सुरक्षित काम चुनें!',
      'পথৰ চিহ্ন বা ট্ৰেফিক লাইট চাওক আৰু আটাইতকৈ সুৰক্ষিত কামটো বাছক!',
      'রাস্তার চিহ্ন বা ট্রাফিক লাইট দেখো আর সবচেয়ে নিরাপদ কাজটি বেছে নাও!'
    ),
    categoryLabel: L('Road Safety', 'सड़क सुरक्षा', 'পথ সুৰক্ষা', 'সড়ক নিরাপত্তা'),
    ageRange: AGE_4_8,
  },
  {
    id: 'b3-world-map-explorer',
    centre: 'science-gk',
    categories: ['general-knowledge'],
    ages: ['6-7', '8'],
    emoji: '🗺️',
    pastelBg: 'bg-[#CCFBF1]',
    borderClass: 'border-teal-200',
    contentKind: 'game',
    title: L(
      'World Map Explorer',
      'विश्व मानचित्र खोजी',
      'বিশ্ব মানচিত্ৰ অভিযান',
      'বিশ্ব মানচিত্র অভিযাত্রী'
    ),
    shortDesc: L(
      'Explore all 7 continents on an illustrated pastel world map to discover animals, landmarks & wonders!',
      'रंगीन विश्व मानचित्र पर सातों महाद्वीप खोजें और अनोखे जानवर व अजूबे जानें!',
      'ৰঙীন বিশ্ব মানচিত্ৰত ৭খন মহাদেশ বিচাৰি উলিয়াই প্ৰাণী আৰু বিখ্যাত ঠাই জানক!',
      'রঙিন বিশ্ব মানচিত্রে ৭টি মহাদেশ খুঁজে প্রাণী, নদী আর বিখ্যাত জায়গা চিনে নাও!'
    ),
    instruction: L(
      'Read the explorer clue and tap the matching continent right on the world map (or button below)!',
      'खोजी संकेत पढ़ें और मानचित्र पर सही महाद्वीप (या नीचे के बटन) पर टैप करें!',
      'ইংগিতটো পঢ়ক আৰু মানচিত্ৰত শুদ্ধ মহাদেশত (বা তলৰ বুটামত) টেপ কৰক!',
      'অভিযাত্রীর ইঙ্গিত পড়ো আর মানচিত্রে সঠিক মহাদেশে (বা নিচের বোতামে) ট্যাপ করো!'
    ),
    categoryLabel: L('World Geography', 'विश्व भूगोल', 'বিশ্ব ভূগোল', 'বিশ্ব ভূগোল'),
    ageRange: AGE_5_8,
  },
  {
    id: 'b3-rainbow-logic-master',
    centre: 'puzzle-centre',
    categories: ['puzzles', 'shapes-patterns'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🌈',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    contentKind: 'game',
    title: L(
      'Rainbow Logic Master',
      'इंद्रधनुष तर्क मास्टर',
      'ৰামধেনু যুক্তি মাষ্টাৰ',
      'রামধনু যুক্তি মাস্টার'
    ),
    shortDesc: L(
      'Place glowing rainbow gems onto the puzzle board so every cheerful logic clue lights up green!',
      'चमकते इंद्रधनुषी रत्नों को सही जगह रखकर सभी तर्क संकेतों को हरा करें!',
      'ৰঙীন ৰত্নবোৰ শুদ্ধ ঠাইত বহুৱাই সকলো যুক্তি সূত্ৰ সেউজীয়া কৰক!',
      'রঙিন রামধনু রত্ন সঠিক ঘরে বসিয়ে প্রতিটি যুক্তির শর্ত সবুজ করে দাও!'
    ),
    instruction: L(
      'Pick a colour gem below, tap a puzzle slot, and watch every logic clue check off green!',
      'नीचे से रंग चुनें और पहेली के सही खाने पर टैप कर हर संकेत पूरा करें!',
      'তলৰ পৰা ৰং বাছক আৰু সাঁথৰৰ শুদ্ধ ঘৰত বহুৱাই প্ৰতিটো সূত্ৰ মিলাওক!',
      'নিচ থেকে রঙিন রত্ন বেছে ধাঁধার সঠিক ঘরে বসাও আর সব শর্ত মিলিয়ে ফেলো!'
    ),
    categoryLabel: L('Colour Logic', 'रंग तर्क पहेली', 'ৰঙৰ যুক্তি', 'রঙের যুক্তি'),
    ageRange: AGE_6_8,
  },
];

export const BATCH3_GAME_ID_SET = new Set<string>(BATCH3_GAMES_CATALOG.map((g) => g.id));

export function isBatch3GameId(id: string): id is Batch3GameId {
  return BATCH3_GAME_ID_SET.has(id);
}

// =========================================================================
// GAME 98: ANIMAL RESCUE MISSION (Science & General Knowledge)
// =========================================================================
export type HabitatId =
  | 'forest'
  | 'ocean'
  | 'desert'
  | 'snow'
  | 'wetland'
  | 'farm'
  | 'mountain';

export interface HabitatMeta {
  id: HabitatId;
  emoji: string;
  bg: string;
  border: string;
  label: LocalizedText;
}

export const HABITAT_META: Record<HabitatId, HabitatMeta> = {
  forest: { id: 'forest', emoji: '🌳', bg: 'bg-emerald-50', border: 'border-emerald-300', label: L('Green Forest', 'हरा जंगल', 'সেউজীয়া অৰণ্য', 'সবুজ অরণ্য') },
  ocean: { id: 'ocean', emoji: '🌊', bg: 'bg-sky-50', border: 'border-sky-300', label: L('Blue Ocean', 'नीला समुद्र', 'নীলা সাগৰ', 'নীল সাগর') },
  desert: { id: 'desert', emoji: '🏜️', bg: 'bg-amber-50', border: 'border-amber-300', label: L('Sunny Desert', 'धूप वाला रेगिस्तान', 'মৰুভূমি', 'সোনালি মরুভূমি') },
  snow: { id: 'snow', emoji: '❄️', bg: 'bg-cyan-50', border: 'border-cyan-300', label: L('Snowy Valley', 'बर्फीली घाटी', 'বৰফৰ দেশ', 'তুষার উপত্যকা') },
  wetland: { id: 'wetland', emoji: '🪷', bg: 'bg-teal-50', border: 'border-teal-300', label: L('River Marsh', 'नदी का दलदल', 'নদীৰ বিল-পথাৰ', 'নদী ও জলাভূমি') },
  farm: { id: 'farm', emoji: '🏡', bg: 'bg-yellow-50', border: 'border-yellow-300', label: L('Cozy Farm', 'प्यारा खेत', 'খেতি পথাৰ', 'সুন্দর খামার') },
  mountain: { id: 'mountain', emoji: '🏔️', bg: 'bg-indigo-50', border: 'border-indigo-300', label: L('High Mountains', 'ऊँचे पहाड़', 'ওখ পাহাৰ', 'উঁচু পাহাড়') },
};

export interface AnimalRescueRound {
  id: string;
  animalEmoji: string;
  animalName: LocalizedText;
  clue: LocalizedText;
  habitat: HabitatId;
  options: HabitatId[];
  fact: LocalizedText;
}

export const ANIMAL_RESCUE_ROUNDS: Record<GameDifficulty, AnimalRescueRound[]> = {
  easy: [
    {
      id: 'ar-e1',
      animalEmoji: '🐬',
      animalName: L('Baby Dolphin', 'नन्हा डॉल्फ़िन', 'সৰু ডলফিন', 'ছোট্ট ডলফিন'),
      clue: L('I love splashing in salty waves and swimming with fish!', 'मुझे समुद्र की लहरों में तैरना पसंद है!', 'মই সাগৰৰ ঢৌত সাঁতুৰি ভাল পাওঁ!', 'আমি সাগরের ঢেউয়ে সাঁতার কাটতে ভালোবাসি!'),
      habitat: 'ocean',
      options: ['forest', 'ocean', 'desert'],
      fact: L('Dolphins breathe air at the ocean surface and live in friendly pods!', 'डॉल्फ़िन समुद्र में परिवार के साथ तैरती हैं!', 'ডলফিনে সাগৰৰ পানীত দল বান্ধি সাঁতোৰে!', 'ডলফিন সাগরে দল বেঁধে সাঁতার কাটে!'),
    },
    {
      id: 'ar-e2',
      animalEmoji: '🐪',
      animalName: L('Friendly Camel', 'प्यारा ऊँट', 'মৰমলগা উট', 'মিষ্টি উট'),
      clue: L('My wide feet walk easily on hot golden sand dunes!', 'मेरे चौड़े पैर गरम रेत पर आसानी से चलते हैं!', 'মোৰ বহল ভৰিয়ে গৰম বালিত সহজে খোজ কাঢ়িব পাৰে!', 'আমার চওড়া পা গরম বালিতে সহজেই হাঁটতে পারে!'),
      habitat: 'desert',
      options: ['snow', 'desert', 'ocean'],
      fact: L('Camels are called the Ship of the Desert because they travel far across sand!', 'ऊँट को रेगिस्तान का जहाज़ कहते हैं!', 'উটক মৰুভূমিৰ জাহাজ বুলি কোৱা হয়!', 'উটকে মরুভূমির জাহাজ বলা হয়!'),
    },
    {
      id: 'ar-e3',
      animalEmoji: '🐧',
      animalName: L('Little Penguin', 'नन्हा पेंगुइन', 'সৰু পেংগুইন', 'ছোট্ট পেঙ্গুইন'),
      clue: L('I slide on my belly across chilly ice and snow!', 'मैं बर्फीली वादियों में पेट के बल फिसलता हूँ!', 'মই বৰফৰ ওপৰেৰে পিচলি খেলি ভাল পাওঁ!', 'আমি বরফ আর তুষারের ওপর পেটে ভর দিয়ে পিছলে চলি!'),
      habitat: 'snow',
      options: ['snow', 'desert', 'farm'],
      fact: L('Penguins wear cozy waterproof feathers to stay warm in icy places!', 'पेंगुइन के घने पंख उन्हें ठंड से बचाते हैं!', 'পেংগুইনৰ ঘন পাখিয়ে ঠাণ্ডাৰ পৰা ৰক্ষা কৰে!', 'পেঙ্গুইনের ঘন পালক ওদের বরফে উষ্ণ রাখে!'),
    },
    {
      id: 'ar-e4',
      animalEmoji: '🐒',
      animalName: L('Playful Monkey', 'नटखट बंदर', 'দুষ্ট বান্দৰ', 'দুষ্টু বানর'),
      clue: L('I swing from leafy branches and munch sweet wild fruits!', 'मैं हरे पेड़ों की डालियों पर झूलता हूँ!', 'মই গছৰ ডালত জঁপিয়াই ফল খাই ভাল পাওঁ!', 'আমি সবুজ গাছের ডালে ঝুলে মিষ্টি ফল খাই!'),
      habitat: 'forest',
      options: ['ocean', 'forest', 'snow'],
      fact: L('Monkeys use their strong hands and tails to climb tall forest trees!', 'बंदर अपनी पूँछ और हाथों से ऊँचे पेड़ों पर चढ़ते हैं!', 'বান্দৰে নেজ আৰু হাতেৰে ওখ গছত বগাব পাৰে!', 'বানর শক্ত হাত আর লেজ দিয়ে উঁচু গাছে চড়ে!'),
    },
    {
      id: 'ar-e5',
      animalEmoji: '🐄',
      animalName: L('Gentle Cow', 'प्यारी गाय', 'মৰমলগা গাই গৰু', 'শান্ত গরু'),
      clue: L('I graze on green meadows near the barn and give fresh milk!', 'मैं खेत के पास हरी घास खाती हूँ और दूध देती हूँ!', 'মই পথাৰৰ ঘাঁহ খাওঁ আৰু গাখীৰ দিওঁ!', 'আমি খামারের পাশে সবুজ ঘাস খাই আর দুধ দিই!'),
      habitat: 'farm',
      options: ['farm', 'ocean', 'desert'],
      fact: L('Cows live peacefully on farms where farmers care for them!', 'गाय खेतों में आराम से रहती है!', 'গাই গৰুৱে খেতি পথাৰৰ ওচৰত শান্তিৰে থাকে!', 'গরু খামারে খুব শান্তিতে থাকে!'),
    },
  ],
  medium: [
    {
      id: 'ar-m1',
      animalEmoji: '🦏',
      animalName: L('One-Horned Rhino', 'एक सींग वाला गैंडा', 'এশিঙীয়া গঁড়', 'একশৃঙ্গ গণ্ডার'),
      clue: L('I love tall river grasses and muddy water pools in Kaziranga!', 'मुझे नदी किनारे लंबी घास और दलदल पसंद है!', 'মই কাজিৰঙাৰ বিল আৰু ওখ ঘাঁহনিত থাকি ভাল পাওঁ!', 'আমি নদীর ধারের লম্বা ঘাস আর জলাভূমিতে থাকতে ভালোবাসি!'),
      habitat: 'wetland',
      options: ['wetland', 'desert', 'snow', 'ocean'],
      fact: L('Assam’s Kaziranga river wetlands are the world’s safest home for one-horned rhinos!', 'असम का काज़ीरंगा एक सींग वाले गैंडे का सबसे सुरक्षित घर है!', 'অসমৰ কাজিৰঙা এশিঙীয়া গঁড়ৰ আটাইতকৈ সুৰক্ষিত ঘৰ!', 'অসমের কাজিরাঙা একশৃঙ্গ গণ্ডারের সবচেয়ে নিরাপদ আবাস!'),
    },
    {
      id: 'ar-m2',
      animalEmoji: '🐢',
      animalName: L('Sea Turtle', 'समुद्री कछुआ', 'সাগৰীয় কাছ', 'সামুদ্রিক কচ্ছপ'),
      clue: L('My smooth flippers help me glide through warm coral reefs!', 'मेरे पंख जैसे पैर समुद्र में तैरने में मदद करते हैं!', 'মোৰ ডেউকাৰ দৰে ভৰিয়ে সাগৰত সাঁতুৰিবলৈ সহায় কৰে!', 'আমার ফ্লিপার দিয়ে আমি নীল সাগরে ভেসে বেড়াই!'),
      habitat: 'ocean',
      options: ['forest', 'ocean', 'mountain', 'desert'],
      fact: L('Sea turtles swim thousands of kilometres across Earth’s oceans!', 'समुद्री कछुए हज़ारों किलोमीटर तैर सकते हैं!', 'সাগৰীয় কাছই হাজাৰ হাজাৰ কিলোমিটাৰ সাঁতুৰিব পাৰে!', 'সামুদ্রিক কচ্ছপ হাজার হাজার কিলোমিটার সাঁতার কাটতে পারে!'),
    },
    {
      id: 'ar-m3',
      animalEmoji: '🐐',
      animalName: L('Snow Mountain Goat', 'पहाड़ी बकरी', 'পাহাৰীয়া ছাগলী', 'পাহাড়ি ছাগল'),
      clue: L('My grippy hooves climb steep rocky cliffs high above the clouds!', 'मेरे मज़बूत खुर ऊँची चट्टानों पर चढ़ सकते हैं!', 'মোৰ খূৰাবোৰে ওখ শিলৰ পাহাৰত সহজে বগাব পাৰে!', 'আমার শক্ত খুর দিয়ে আমি উঁচু পাথুরে পাহাড়ে চড়ি!'),
      habitat: 'mountain',
      options: ['ocean', 'wetland', 'mountain', 'desert'],
      fact: L('Mountain goats balance cleanly on narrow rocky ridges!', 'पहाड़ी बकरियाँ ऊँची चट्टानों पर संतुलन बना लेती हैं!', 'পাহাৰীয়া ছাগলীয়ে ওখ শিলাখণ্ডতো সুন্দৰকৈ খোজ কাঢ়ে!', 'পাহাড়ি ছাগল খাড়া পাহাড়েও সহজে ভারসাম্য রাখে!'),
    },
    {
      id: 'ar-m4',
      animalEmoji: '🐻‍❄️',
      animalName: L('Polar Bear', 'ध्रुवीय भालू', 'মেৰু ভালুক', 'মেরু ভালুক'),
      clue: L('My thick white fur blends right into snowy Arctic hills!', 'मेरा सफ़ेद फर बर्फ़ में छिपने में मदद करता है!', 'মোৰ ডাঠ বগা নোমে বৰফৰ মাজত উম দি ৰাখে!', 'আমার ঘন সাদা লোম বরফের মাঝে আমাকে উষ্ণ রাখে!'),
      habitat: 'snow',
      options: ['forest', 'farm', 'snow', 'desert'],
      fact: L('Polar bears have wide paws like snowshoes for walking on ice!', 'ध्रुवीय भालू के चौड़े पंजे बर्फ़ पर चलने में मदद करते हैं!', 'মেৰু ভালুকৰ বহল হাতোৰাই বৰফত খোজ কঢ়াত সহায় কৰে!', 'মেরু ভালুকের চওড়া থাবা বরফে হাঁটতে সাহায্য করে!'),
    },
    {
      id: 'ar-m5',
      animalEmoji: '🐅',
      animalName: L('Bengal Tiger', 'बंगाल टाइगर', 'ৰয়েল বেংগল বাঘ', 'রয়্যাল বেঙ্গল টাইগার'),
      clue: L('My orange and black stripes hide smoothly among shady mangrove & jungle trees!', 'मेरी धारियाँ घने जंगल और सुंदरबन में छिपने में मदद करती हैं!', 'মোৰ শৰীৰৰ আঁকবোৰে ঘন অৰণ্যত লুকাই থকাত সহায় কৰে!', 'আমার ডোরাকাটা দাগ ঘন বন আর সুন্দরবনে লুকিয়ে থাকতে সাহায্য করে!'),
      habitat: 'forest',
      options: ['desert', 'snow', 'forest', 'ocean'],
      fact: L('Tigers are great swimmers and love shady forests and Sundarbans creeks!', 'बाघ बहुत अच्छे तैराक होते हैं और जंगल व सुंदरबन में रहते हैं!', 'বাঘে খুব ভাল সাঁতুৰিব পাৰে আৰু ঘন অৰণ্যত থাকে!', 'বাঘ দারুণ সাঁতার কাটে এবং ঘন বন ও সুন্দরবনে বাস করে!'),
    },
  ],
  hard: [
    {
      id: 'ar-h1',
      animalEmoji: '🐊',
      animalName: L('River Crocodile', 'नदी का मगरमच्छ', 'ঘঁৰিয়াল', 'নদীর কুমির'),
      clue: L('I bask on sunny muddy riverbanks and glide quietly through freshwater reeds!', 'मैं नदी के किनारे धूप सेंकता हूँ और मीठे पानी में तैरता हूँ!', 'মই নদীৰ পাৰত ৰ’দ লওঁ আৰু নদীত সাঁতোৰোঁ!', 'আমি নদীর পাড়ে রোদ পোহাই আর জলাভূমির জলে ভেসে বেড়াই!'),
      habitat: 'wetland',
      options: ['wetland', 'snow', 'mountain', 'desert'],
      fact: L('Freshwater wetlands and mangrove rivers give crocodiles food and shelter!', 'नदी और दलदल मगरमच्छ को भोजन और आश्रय देते हैं!', 'নদী আৰু বিল-জলাশয় ঘঁৰিয়ালৰ সুৰক্ষিত ঘৰ!', 'নদী আর জলাভূমি কুমিরের প্রাকৃতিক আবাসস্থল!'),
    },
    {
      id: 'ar-h2',
      animalEmoji: '🐆',
      animalName: L('Snow Leopard', 'हिम तेंदुआ', 'হিম নাহৰফুটুকী', 'তুষার চিতা'),
      clue: L('I leap across high Himalayan rocky peaks with my long fluffy tail!', 'मैं हिमालय की ऊँची पहाड़ियों पर लंबी छलांग लगाता हूँ!', 'মই হিমালয়ৰ ওখ পাহাৰীয়া শিখৰত জঁপিয়াই ফুৰোঁ!', 'আমি হিমালয়ের উঁচু পাহাড়ে লম্বা লেজ নিয়ে লাফিয়ে বেড়াই!'),
      habitat: 'mountain',
      options: ['ocean', 'mountain', 'farm', 'wetland'],
      fact: L('Snow leopards live high up in the Himalayan mountains!', 'हिम तेंदुआ हिमालय के ऊँचे पहाड़ों में रहता है!', 'হিম নাহৰফুটুকী হিমালয়ৰ ওখ পৰ্বতত বাস কৰে!', 'তুষার চিতা হিমালয়ের উঁচু পাহাড়ে বাস করে!'),
    },
    {
      id: 'ar-h3',
      animalEmoji: '🦎',
      animalName: L('Sand Gecko', 'रेगिस्तानी छिपकली', 'মৰুভূমিৰ জেঠী', 'মরুভূমির টিকটিকি'),
      clue: L('I hide under cool rocks by day and hunt beetles on warm sand at night!', 'मैं दिन में ठंडे पत्थरों के नीचे और रात में रेत पर घूमती हूँ!', 'মই দিনত শিলৰ তলত আৰু ৰাতি মৰুভূমিৰ বালিত ঘূৰি ফুৰোঁ!', 'আমি দিনে পাথরের নিচে থাকি আর রাতে মরুভূমির বালিতে ঘুরি!'),
      habitat: 'desert',
      options: ['desert', 'snow', 'ocean', 'wetland'],
      fact: L('Desert lizards stay cool underground when the desert sun is blazing!', 'रेगिस्तानी जीव तेज़ धूप से बचने के लिए बिलों में छिपते हैं!', 'মৰুভূমিৰ প্ৰাণীয়ে ৰ’দৰ পৰা বাচিবলৈ গাঁতত সোমায়!', 'মরুভূমির প্রাণীরা রোদ থেকে বাঁচতে মাটির নিচে থাকে!'),
    },
    {
      id: 'ar-h4',
      animalEmoji: '🐙',
      animalName: L('Clever Octopus', 'चतुर ऑक्टोपस', 'বুদ্ধিমান অক্টোপাছ', 'বুদ্ধিমান অক্টোপাস'),
      clue: L('With eight stretchy arms, I hide inside deep rocky sea caves!', 'मेरी आठ भुजाएँ हैं और मैं गहरे समुद्र की चट्टानों में छिपता हूँ!', 'মোৰ আঠখন হাত আছে আৰু মই গভীৰ সাগৰৰ শিলত লুকাওঁ!', 'আমার আটটি হাত আছে আর আমি গভীর সাগরের গুহায় লুকিয়ে থাকি!'),
      habitat: 'ocean',
      options: ['forest', 'mountain', 'ocean', 'farm'],
      fact: L('Octopuses can change colour in a flash to blend with sea rocks!', 'ऑक्टोपस पल भर में अपना रंग बदल सकते हैं!', 'অক্টোপাছে মুহূৰ্ততে নিজৰ ৰং সলাব পাৰে!', 'অক্টোপাস নিমেষেই নিজের গায়ের রং বদলাতে পারে!'),
    },
    {
      id: 'ar-h5',
      animalEmoji: '🦉',
      animalName: L('Spotted Forest Owl', 'जंगली उल्लू', 'অৰণ্যৰ ফেঁচা', 'বনের পেঁচা'),
      clue: L('I nest in hollow old oak trees and fly silently between woodland branches!', 'मैं पुराने पेड़ों के कोटर में घोंसला बनाती हूँ और जंगल में उड़ती हूँ!', 'মই বুঢ়া গছৰ খোৰোঙত থাকোঁ আৰু অৰণ্যত উৰি ফুৰোঁ!', 'আমি পুরোনো গাছের কোটরে থাকি আর বনের ডালের মাঝে নিঃশব্দে উড়ি!'),
      habitat: 'forest',
      options: ['forest', 'desert', 'ocean', 'snow'],
      fact: L('Owls have soft fringed feathers so they fly silently through forest trees!', 'उल्लू के मुलायम पंख उन्हें बिना आवाज़ किए उड़ने देते हैं!', 'ফেঁচাৰ কোমল পাখিৰ বাবে উৰোঁতে কোনো শব্দ নহয়!', 'পেঁচার নরম পালকের জন্য ওড়ার সময় কোনো শব্দ হয় না!'),
    },
    {
      id: 'ar-h6',
      animalEmoji: '🦭',
      animalName: L('Arctic Seal', 'आर्कटिक सील', 'বৰফৰ ছীল', 'বরফের সিল'),
      clue: L('I rest on floating ice shelves and dive into freezing polar waters!', 'मैं तैरती बर्फ़ की चट्टानों पर आराम करती हूँ!', 'মই বৰফৰ চাঙত জিৰণি লওঁ আৰু ঠাণ্ডা পানীত ডুব মাৰোঁ!', 'আমি ভাসমান বরফের ওপর বিশ্রাম নিই আর ঠাণ্ডা জলে ডুব দিই!'),
      habitat: 'snow',
      options: ['desert', 'farm', 'forest', 'snow'],
      fact: L('Seals have a warm layer of blubber under their skin for icy polar weather!', 'सील की मोटी चमड़ी उन्हें बर्फीले पानी में गरम रखती है!', 'ছীলৰ ছালৰ তলত থকা চৰ্বিয়ে ঠাণ্ডাৰ পৰা বচায়!', 'সিলের চামড়ার নিচের স্তর ওদের বরফজলেও উষ্ণ রাখে!'),
    },
  ],
};

// =========================================================================
// GAME 99: SPACE ROCKET NUMBER CHALLENGE (Mathematics)
// =========================================================================
export interface RocketMathRound {
  id: string;
  missionTag: LocalizedText;
  prompt: LocalizedText;
  equationDisplay: string;
  answer: number;
  options: number[];
}

export const ROCKET_MATH_ROUNDS: Record<GameDifficulty, RocketMathRound[]> = {
  easy: [
    { id: 'rm-e1', missionTag: L('Fuel Cell 1', 'ईंधन 1', 'ইন্ধন ১', 'জ্বালানি ১'), prompt: L('What number comes next on the launch pad?', 'लॉन्च पैड पर अगली संख्या क्या है?', 'পৰৱৰ্তী সংখ্যাটো কি হ’ব?', 'পরের সংখ্যাটি কত হবে?'), equationDisplay: '4,  5,  6,  ?', answer: 7, options: [6, 7, 8, 9] },
    { id: 'rm-e2', missionTag: L('Fuel Cell 2', 'ईंधन 2', 'ইন্ধন ২', 'জ্বালানি ২'), prompt: L('Add the star boosters together!', 'तारा बूस्टर को जोड़ें!', 'তৰা বুষ্টাৰবোৰ যোগ কৰক!', 'তারা বুস্টারগুলো যোগ করো!'), equationDisplay: '3 + 5 = ?', answer: 8, options: [7, 8, 9, 6] },
    { id: 'rm-e3', missionTag: L('Fuel Cell 3', 'ईंधन 3', 'ইন্ধন ৩', 'জ্বালানি ৩'), prompt: L('Find the missing countdown number!', 'उल्टी गिनती की छूटी संख्या खोजें!', 'ওলোটা গণনাৰ খালী সংখ্যাটো বিচাৰক!', 'উল্টো গণনার খালি সংখ্যাটি কত?'), equationDisplay: '10,  9,  ?,  7', answer: 8, options: [6, 7, 8, 9] },
    { id: 'rm-e4', missionTag: L('Fuel Cell 4', 'ईंधन 4', 'ইন্ধন ৪', 'জ্বালানি ৪'), prompt: L('Power up the twin thrusters!', 'दोनों थ्रस्टर का योग बताएँ!', 'দুয়োটা ইঞ্জিনৰ যোগফল উলিয়াওক!', 'দুটি ইঞ্জিনের যোগফল কত?'), equationDisplay: '6 + 4 = ?', answer: 10, options: [9, 10, 11, 12] },
    { id: 'rm-e5', missionTag: L('Moon Orbit!', 'चाँद कक्षा!', 'চন্দ্ৰ কক্ষপথ!', 'চাঁদের কক্ষপথ!'), prompt: L('Count by 2s to enter Moon orbit!', 'चाँद तक पहुँचने के लिए 2-2 छोड़कर गिनें!', '২-২ কৈ গণনা কৰি চন্দ্ৰলৈ যাওক!', '২ করে গুনে চাঁদের কক্ষপথে যাও!'), equationDisplay: '2,  4,  6,  ?', answer: 8, options: [7, 8, 9, 10] },
  ],
  medium: [
    { id: 'rm-m1', missionTag: L('Boost 1', 'बूस्ट 1', 'বুষ্ট ১', 'বুস্ট ১'), prompt: L('Skip count by 5s to charge solar wings!', 'सोलर पंखों के लिए 5-5 छोड़कर गिनें!', '৫-৫ কৈ গণনা কৰি চ’লাৰ ডেউকা জগাওক!', '৫ করে গুনে সোলার ডানা চার্জ করো!'), equationDisplay: '10,  15,  20,  ?', answer: 25, options: [22, 24, 25, 30] },
    { id: 'rm-m2', missionTag: L('Boost 2', 'बूस्ट 2', 'বুষ্ট ২', 'বুস্ট ২'), prompt: L('Find the missing fuel number!', 'छूटी हुई ईंधन संख्या खोजें!', 'খালী থকা ইন্ধনৰ সংখ্যাটো বিচাৰক!', 'খালি জায়গার জ্বালানি সংখ্যাটি কত?'), equationDisplay: '14 + ? = 20', answer: 6, options: [4, 5, 6, 8] },
    { id: 'rm-m3', missionTag: L('Boost 3', 'बूस्ट 3', 'বুষ্ট ৩', 'বুস্ট ৩'), prompt: L('Subtract to dodge the asteroid belt!', 'क्षुद्रग्रह से बचने के लिए घटाएँ!', 'গ্ৰহাণু এৰাবলৈ বিয়োগ কৰক!', 'গ্রহাণু এড়াতে বিয়োগ করো!'), equationDisplay: '25 − 8 = ?', answer: 17, options: [15, 16, 17, 19] },
    { id: 'rm-m4', missionTag: L('Boost 4', 'बूस्ट 4', 'বুষ্ট ৪', 'বুস্ট ৪'), prompt: L('Double the rocket speed!', 'रॉकेट की गति दोगुनी करें!', 'ৰকেটৰ গতি দুগুণ কৰক!', 'রকেটের গতি দ্বিগুণ করো!'), equationDisplay: '12 + 12 = ?', answer: 24, options: [20, 22, 24, 26] },
    { id: 'rm-m5', missionTag: L('Mars Landing!', 'मंगल ग्रह!', 'মংগল গ্ৰহ!', 'মঙ্গল গ্রহ!'), prompt: L('Skip count by 10s to land on Mars!', 'मंगल पर उतरने के लिए 10-10 छोड़कर गिनें!', '১০-১০ কৈ গণনা কৰি মংগলত নামক!', '১০ করে গুনে মঙ্গল গ্রহে নামো!'), equationDisplay: '30,  40,  ?,  60', answer: 50, options: [45, 50, 55, 70] },
  ],
  hard: [
    { id: 'rm-h1', missionTag: L('Warp 1', 'वार्प 1', 'ৱাৰ্প ১', 'ওয়ার্প ১'), prompt: L('Multiply the 4 thrusters by 6 power stars!', '4 थ्रस्टर को 6 से गुणा करें!', '৪টা ইঞ্জিনক ৬ৰে পূৰণ কৰক!', '৪টি ইঞ্জিনকে ৬ দিয়ে গুণ করো!'), equationDisplay: '4 × 6 = ?', answer: 24, options: [20, 22, 24, 28] },
    { id: 'rm-h2', missionTag: L('Warp 2', 'वार्प 2', 'ৱাৰ্প ২', 'ওয়ার্প ২'), prompt: L('Add the twin galaxy coordinates!', 'दोनों आकाशगंगा संख्याओं को जोड़ें!', 'দুয়োটা সংখ্যা যোগ কৰক!', 'সংখ্যা দুটি যোগ করো!'), equationDisplay: '37 + 25 = ?', answer: 62, options: [52, 60, 62, 64] },
    { id: 'rm-h3', missionTag: L('Warp 3', 'वार्प 3', 'ৱাৰ্প ৩', 'ওয়ার্প ৩'), prompt: L('Solve the two-step orbit equation!', 'दो चरणों वाला कक्षा गणित हल करें!', 'দুই স্তৰৰ গণিতটো সমাধান কৰক!', 'দুই ধাপের অঙ্কটি সমাধান করো!'), equationDisplay: '(10 + 8) − 5 = ?', answer: 13, options: [11, 13, 15, 14] },
    { id: 'rm-h4', missionTag: L('Warp 4', 'वार्प 4', 'ৱাৰ্প ৪', 'ওয়ার্প ৪'), prompt: L('Find the missing number in the skip pattern!', 'पैटर्न में छूटी हुई संख्या खोजें!', 'আৰ্হিটোৰ খালী সংখ্যাটো বিচাৰক!', 'প্যাটার্নের খালি সংখ্যাটি কত?'), equationDisplay: '12,  18,  24,  ?', answer: 30, options: [28, 30, 32, 36] },
    { id: 'rm-h5', missionTag: L('Warp 5', 'वार्प 5', 'ৱাৰ্প ৫', 'ওয়ার্প ৫'), prompt: L('Compute the Saturn ring fuel code!', 'शनि ग्रह के छल्लों का कोड निकालें!', 'শনি গ্ৰহৰ বলয়ৰ কোড উলিয়াওক!', 'শনি গ্রহের বলয়ের কোড বের করো!'), equationDisplay: '7 × 8 = ?', answer: 56, options: [48, 54, 56, 64] },
    { id: 'rm-h6', missionTag: L('Saturn Ring!', 'शनि कक्षा!', 'শনি কক্ষপথ!', 'শনি কক্ষপথ!'), prompt: L('Balance the 100-point fuel core!', '100-अंक ईंधन कोर पूरा करें!', '১০০ পূৰাবলৈ খালী সংখ্যাটো বিচাৰক!', '১০০ পূর্ণ করতে খালি সংখ্যা কত?'), equationDisplay: '64 + ? = 100', answer: 36, options: [26, 34, 36, 46] },
  ],
};

// =========================================================================
// GAME 100: TREASURE ISLAND MATHS QUEST (Mathematics & Puzzles)
// =========================================================================
export interface TreasureIslandRound {
  id: string;
  islandName: LocalizedText;
  visualEmoji: string;
  storyPrompt: LocalizedText;
  mathHint: string;
  answer: number;
  options: number[];
}

export const TREASURE_ISLAND_ROUNDS: Record<GameDifficulty, TreasureIslandRound[]> = {
  easy: [
    { id: 'ti-e1', islandName: L('Coconut Cove', 'नारियल खाड़ी', 'নাৰিকল দ্বীপ', 'নারকেল দ্বীপ'), visualEmoji: '🥥', storyPrompt: L('You found 4 coconuts on the beach and 3 more by the palm tree. How many coconuts in all?', 'तट पर 4 नारियल और पेड़ के पास 3 नारियल मिले। कुल कितने नारियल?', 'পাৰত ৪টা আৰু গছৰ তলত ৩টা নাৰিকল পালা। মুঠ কেইটা নাৰিকল?', 'সৈকতে ৪টি আর গাছের নিচে ৩টি নারকেল পেলে। মোট কয়টি নারকেল?'), mathHint: '4 + 3 = ?', answer: 7, options: [6, 7, 8, 9] },
    { id: 'ti-e2', islandName: L('Shell Lagoon', 'सीप झील', 'শামুক হ্ৰদ', 'ঝিনুক লেগুন'), visualEmoji: '🐚', storyPrompt: L('A friendly crab had 9 shiny shells and gave 4 to its friend. How many shells are left?', 'केकड़े के पास 9 सीपियाँ थीं, उसने 4 दोस्त को दीं। कितनी बचीं?', 'কেঁকোৰাটোৰ ৯টা শামুক আছিল, ৪টা বন্ধুক দিলে। কেইটা থাকিল?', 'কাঁকড়ার কাছে ৯টি ঝিনুক ছিল, ৪টি বন্ধুকে দিল। কয়টি বাকি রইল?'), mathHint: '9 − 4 = ?', answer: 5, options: [4, 5, 6, 7] },
    { id: 'ti-e3', islandName: L('Ruby Rock', 'माणिक चट्टान', 'মণি শিল', 'রুবি পাথর'), visualEmoji: '💎', storyPrompt: L('There are 5 sparkling gems in the red bag and 5 in the blue bag. How many gems total?', 'लाल थैले में 5 और नीले थैले में 5 रत्न हैं। कुल कितने रत्न?', 'ৰঙা মোনাত ৫টা আৰু নীলা মোনাত ৫টা মণি আছে। মুঠ কেইটা?', 'লাল ব্যাগে ৫টি আর নীল ব্যাগে ৫টি রত্ন আছে। মোট কয়টি?'), mathHint: '5 + 5 = ?', answer: 10, options: [8, 9, 10, 12] },
    { id: 'ti-e4', islandName: L('Parrot Peak', 'तोता चोटी', 'ভাটৌ পাহাৰ', 'টিয়া পাহাড়'), visualEmoji: '🪙', storyPrompt: L('Captain Owl counts 6 gold coins and finds 2 more under a leaf. Total gold coins?', 'उल्लू ने 6 सोने के सिक्के गिने और 2 और मिले। कुल कितने सिक्के?', 'ফেঁচাই ৬টা সোণৰ মুদ্ৰা গণিলে আৰু ২টা পালে। মুঠ কেইটা?', 'পেঁচা ৬টি সোনার মুদ্রা গুনল আর ২টি পেল। মোট কয়টি মুদ্রা?'), mathHint: '6 + 2 = ?', answer: 8, options: [7, 8, 9, 10] },
    { id: 'ti-e5', islandName: L('Golden Chest', 'सोने का खज़ाना', 'সোণৰ বাকচ', 'সোনার সিন্দুক'), visualEmoji: '👑', storyPrompt: L('The treasure chest needs 12 stars. You already placed 9 stars. How many more to unlock?', 'खज़ाना खोलने के लिए 12 तारे चाहिए, 9 लग चुके हैं। कितने और चाहिए?', 'বাকচটো খুলিবলৈ ১২টা তৰা লাগে, ৯টা লগোৱা হ’ল। আৰু কেইটা লাগে?', 'সিন্দুক খুলতে ১২টি তারা লাগবে, ৯টি বসানো হয়েছে। আর কয়টি লাগবে?'), mathHint: '9 + ? = 12', answer: 3, options: [2, 3, 4, 5] },
  ],
  medium: [
    { id: 'ti-m1', islandName: L('Coral Bridge', 'प्रवाल पुल', 'প্ৰবাল দলং', 'প্রবাল সেতু'), visualEmoji: '🪙', storyPrompt: L('Each of 3 treasure bags holds 5 gold coins. How many coins altogether?', '3 थैलों में हर एक में 5 सोने के सिक्के हैं। कुल कितने सिक्के?', '৩টা মোনাৰ প্ৰতিটোতে ৫টাকৈ সোণৰ মুদ্ৰা আছে। মুঠ কেইটা?', '৩টি ব্যাগের প্রতিটিতে ৫টি করে সোনার মুদ্রা আছে। মোট কয়টি?'), mathHint: '3 × 5 = ?', answer: 15, options: [10, 12, 15, 20] },
    { id: 'ti-m2', islandName: L('Banyan Camp', 'बरगद शिविर', 'বটগছ শিবিৰ', 'বটগাছ শিবির'), visualEmoji: '🍌', storyPrompt: L('Monkeys picked 24 bananas and ate 9 during picnic. How many bananas remain?', 'बंदरों ने 24 केले तोड़े और 9 खा लिए। कितने केले बचे?', 'বান্দৰে ২৪টা কল পাৰিলে আৰু ৯টা খালে। কেইটা কল থাকিল?', 'বানরেরা ২৪টি কলা পেড়ে ৯টি খেল। কয়টি কলা বাকি রইল?'), mathHint: '24 − 9 = ?', answer: 15, options: [13, 14, 15, 16] },
    { id: 'ti-m3', islandName: L('Emerald Falls', 'पन्ना झरना', 'পান্না নিজৰা', 'পান্না ঝর্ণা'), visualEmoji: '💎', storyPrompt: L('Share 16 emerald gems equally between 4 explorer friends. How many gems does each get?', '16 रत्नों को 4 दोस्तों में बराबर बाँटें। हर एक को कितने मिलेंगे?', '১৬টা মণি ৪জন বন্ধুৰ মাজত সমানে ভাগ কৰিলে প্ৰতিজনে কেইটা পাব?', '১৬টি পান্না ৪ বন্ধুকে সমান ভাগে দিলে প্রত্যেকে কয়টি পাবে?'), mathHint: '16 ÷ 4 = ?', answer: 4, options: [3, 4, 5, 6] },
    { id: 'ti-m4', islandName: L('Compass Bay', 'कम्पास खाड़ी', 'কম্পাছ উপসাগৰ', 'কম্পাস উপসাগর'), visualEmoji: '🧭', storyPrompt: L('Your map says walk 18 steps north and 14 steps east. Total steps walked?', '18 कदम उत्तर और 14 कदम पूर्व चलें। कुल कितने कदम हुए?', '১৮ খোজ উত্তৰ আৰু ১৪ খোজ পূবলৈ গ’লা। মুঠ কেইখোজ?', '১৮ পা উত্তর আর ১৪ পা পূর্বে হাঁটলে। মোট কত পা হাঁটলে?'), mathHint: '18 + 14 = ?', answer: 32, options: [30, 31, 32, 34] },
    { id: 'ti-m5', islandName: L('Golden Chest', 'सोने का खज़ाना', 'সোণৰ বাকচ', 'সোনার সিন্দুক'), visualEmoji: '👑', storyPrompt: L('4 chests each hold 6 golden keys. How many golden keys open the final gate?', '4 बक्सों में हर एक में 6 सुनहरी चाबियाँ हैं। कुल कितनी चाबियाँ?', '৪টা বাকচৰ প্ৰতিটোতে ৬টাকৈ সোণালী চাবি আছে। মুঠ কেইটা?', '৪টি বাক্সের প্রতিটিতে ৬টি করে সোনার চাবি আছে। মোট কয়টি?'), mathHint: '4 × 6 = ?', answer: 24, options: [18, 20, 24, 28] },
  ],
  hard: [
    { id: 'ti-h1', islandName: L('Starlight Pier', 'तारामंडल घाट', 'তৰা ঘাট', 'তারাঘাট'), visualEmoji: '🪙', storyPrompt: L('You collect 6 pouches with 7 coins each, then find 8 extra coins. Total coins?', '6 थैलियों में 7-7 सिक्के हैं और 8 और मिले। कुल कितने सिक्के?', '৬টা মোনাত ৭টাকৈ মুদ্ৰা আৰু ৮টা অতিৰিক্ত মুদ্ৰা পালা। মুঠ কিমান?', '৬টি থলিতে ৭টি করে মুদ্রা আর ৮টি বাড়তি মুদ্রা পেলে। মোট কত?'), mathHint: '(6 × 7) + 8 = ?', answer: 50, options: [46, 48, 50, 52] },
    { id: 'ti-h2', islandName: L('Volcano Ridge', 'ज्वालामुखी पहाड़ी', 'আগ্নেয়গিৰি টিলা', 'আগ্নেয়গিরি টিলা'), visualEmoji: '💎', storyPrompt: L('A cave holds 72 crystals. 28 are blue and the rest are pink. How many pink crystals?', 'गुफा में 72 रत्न हैं, 28 नीले और बाकी गुलाबी। कितने गुलाबी रत्न?', 'গুহাত ৭২টা মণি আছে, ২৮টা নীলা আৰু বাকীবোৰ গুলপীয়া। গুলপীয়া কেইটা?', 'গুহায় ৭২টি স্ফটিক আছে, ২৮টি নীল আর বাকি গোলাপি। গোলাপি কয়টি?'), mathHint: '72 − 28 = ?', answer: 44, options: [42, 44, 46, 48] },
    { id: 'ti-h3', islandName: L('Dolphin Reef', 'डॉल्फ़िन चट्टान', 'ডলফিন প্ৰবাল', 'ডলফিন প্রবাল'), visualEmoji: '🐚', storyPrompt: L('Share 45 pearl shells equally among 5 sailboats. How many pearls per boat?', '45 मोती 5 नावों में बराबर बाँटें। हर नाव में कितने मोती?', '৪৫টা মুকুতা ৫খন নাৱত সমানে ভাগ কৰিলে প্ৰতিখনত কেইটা?', '৪৫টি মুক্তো ৫টি নৌকায় সমান ভাগ করলে প্রতি নৌকায় কয়টি?'), mathHint: '45 ÷ 5 = ?', answer: 9, options: [7, 8, 9, 10] },
    { id: 'ti-h4', islandName: L('Sunken Ship', 'पुराना जहाज़', 'ডুবি যোৱা জাহাজ', 'ডুবো জাহাজ'), visualEmoji: '🧭', storyPrompt: L('8 rows of treasure maps with 9 maps in each row. How many maps in total?', '8 कतारों में हर एक में 9 नक्शे हैं। कुल कितने नक्शे?', '৮টা শাৰীত প্ৰতিটোতে ৯খনকৈ মানচিত্ৰ আছে। মুঠ কেইখন?', '৮টি সারিতে প্রতি সারিতে ৯টি করে মানচিত্র আছে। মোট কয়টি?'), mathHint: '8 × 9 = ?', answer: 72, options: [64, 70, 72, 81] },
    { id: 'ti-h5', islandName: L('Lighthouse Cliff', 'लाइटहाउस पहाड़ी', 'বাতিঘৰ টিলা', 'বাতিঘর পাহাড়'), visualEmoji: '⭐', storyPrompt: L('The lighthouse lantern needs 90 seconds of light. 53 seconds passed. How many left?', 'लालटेन को 90 सेकंड जलना है, 53 सेकंड हो गए। कितने सेकंड बचे?', 'চাকিটো ৯০ ছেকেণ্ড জ্বলিব লাগে, ৫৩ ছেকেণ্ড গ’ল। কিমান বাকী?', 'বাতিঘরে ৯০ সেকেন্ড আলো জ্বলবে, ৫৩ সেকেন্ড হয়ে গেছে। কত বাকি?'), mathHint: '90 − 53 = ?', answer: 37, options: [33, 35, 37, 47] },
    { id: 'ti-h6', islandName: L('Golden Chest', 'सोने का खज़ाना', 'সোণৰ বাকচ', 'সোনার সিন্দুক'), visualEmoji: '👑', storyPrompt: L('Open the grand vault: half of 84 gold crowns plus 6 bonus crowns!', '84 का आधा और उसमें 6 जोड़ें — कुल कितने ताज?', '৮৪ৰ আধা আৰু লগত ৬ যোগ কৰিলে কিমান হ’ব?', '৮৪-এর অর্ধেকের সাথে ৬ যোগ করলে কত হবে?'), mathHint: '(84 ÷ 2) + 6 = ?', answer: 48, options: [42, 46, 48, 50] },
  ],
};

// =========================================================================
// GAME 101: JUNGLE SPELLING ADVENTURE (English)
// =========================================================================
export interface JungleSpellWord {
  id: string;
  word: string;
  emoji: string;
  clue: LocalizedText;
  distractors: string[];
}

export const JUNGLE_SPELLING_WORDS: Record<GameDifficulty, JungleSpellWord[]> = {
  easy: [
    { id: 'js-e1', word: 'FOX', emoji: '🦊', clue: L('Clever orange forest friend', 'चतुर लाल लोमड़ी', 'চতুৰ শিয়াল', 'চালাক লাল শিয়াল'), distractors: ['A', 'M'] },
    { id: 'js-e2', word: 'OWL', emoji: '🦉', clue: L('Wise night bird that hoots', 'रात का समझदार उल्लू', 'ৰাতিৰ জ্ঞানী ফেঁচা', 'রাতের বুদ্ধিমান পেঁচা'), distractors: ['E', 'T'] },
    { id: 'js-e3', word: 'BEE', emoji: '🐝', clue: L('Buzzy maker of sweet honey', 'मीठा शहद बनाने वाली मधुमक्खी', 'মৌ বনোৱা মৌমাখি', 'মিষ্টি মধু বানানো মৌমাছি'), distractors: ['S', 'R'] },
    { id: 'js-e4', word: 'SUN', emoji: '☀️', clue: L('Warm golden star in the sky', 'आसमान का चमकता सूरज', 'আকাশত জিলিকা বেলি', 'আকাশের উজ্জ্বল সূর্য'), distractors: ['P', 'O'] },
    { id: 'js-e5', word: 'ANT', emoji: '🐜', clue: L('Tiny strong hill builder', 'नन्ही मेहनती चींटी', 'সৰু পৰিশ্ৰমী পৰুৱা', 'ছোট্ট পরিশ্রমী পিঁপড়ে'), distractors: ['I', 'C'] },
  ],
  medium: [
    { id: 'js-m1', word: 'LION', emoji: '🦁', clue: L('King of the sunny savanna', 'जंगल का राजा शेर', 'অৰণ্যৰ ৰজা সিংহ', 'বনের রাজা সিংহ'), distractors: ['A', 'S'] },
    { id: 'js-m2', word: 'FROG', emoji: '🐸', clue: L('Green hopper by the lily pond', 'तालाब का हरा मेंढक', 'পুখুৰীৰ সেউজীয়া ভেকুলী', 'পুকুরের সবুজ ব্যাঙ'), distractors: ['E', 'T'] },
    { id: 'js-m3', word: 'BEAR', emoji: '🐻', clue: L('Furry forest friend who loves berries', 'जंगल का प्यारा भालू', 'অৰণ্যৰ মৰমলগা ভালুক', 'বনের মিষ্টি ভালুক'), distractors: ['I', 'N'] },
    { id: 'js-m4', word: 'LEAF', emoji: '🍃', clue: L('Green food-maker on a tree branch', 'पेड़ की हरी पत्ती', 'গছৰ সেউজীয়া পাত', 'গাছের সবুজ পাতা'), distractors: ['O', 'D'] },
    { id: 'js-m5', word: 'DEER', emoji: '🦌', clue: L('Gentle spotted meadow runner', 'तेज़ दौड़ने वाला हिरण', 'বেগাই দৌৰা হৰিণা', 'দ্রুত দৌড়ানো হরিণ'), distractors: ['A', 'P'] },
  ],
  hard: [
    { id: 'js-h1', word: 'TIGER', emoji: '🐅', clue: L('Striped big cat of Indian forests', 'धारियों वाला शानदार बाघ', 'জিলিকা আঁক থকা বাঘ', 'ডোরাকাটা বাঘ'), distractors: ['A', 'S'] },
    { id: 'js-h2', word: 'PANDA', emoji: '🐼', clue: L('Black-and-white bamboo muncher', 'बाँस खाने वाला पांडा', 'বাঁহ খোৱা পাণ্ডা', 'বাঁশ খেতে ভালোবাসা পান্ডা'), distractors: ['E', 'L'] },
    { id: 'js-h3', word: 'ZEBRA', emoji: '🦓', clue: L('Striped wild cousin of the horse', 'काली-सफ़ेद धारियों वाला ज़ेब्रा', 'ক’লা-বগা আঁক থকা জেব্ৰা', 'সাদা-কালো ডোরাকাটা জেব্রা'), distractors: ['I', 'O'] },
    { id: 'js-h4', word: 'MANGO', emoji: '🥭', clue: L('Sweet golden king of summer fruits', 'गर्मियों का मीठा आम', 'গ্ৰীষ্মৰ মিঠা আম', 'গরমের মিষ্টি আম'), distractors: ['E', 'R'] },
    { id: 'js-h5', word: 'LOTUS', emoji: '🪷', clue: L('Pink flower floating on ponds', 'तालाब में खिलने वाला कमल', 'পুখুৰীত ফুলা পদুম ফুল', 'পুকুরে ফোটা পদ্ম ফুল'), distractors: ['A', 'M'] },
    { id: 'js-h6', word: 'RIVER', emoji: '🏞️', clue: L('Flowing stream winding to the sea', 'समुद्र की ओर बहती नदी', 'সাগৰলৈ বৈ যোৱা নদী', 'সাগরের দিকে বয়ে চলা নদী'), distractors: ['O', 'T'] },
  ],
};

export function checkJungleSpelling(builtLetters: string[], targetWord: string): boolean {
  return builtLetters.join('').toUpperCase() === targetWord.toUpperCase();
}

// =========================================================================
// GAME 102: MUSICAL MEMORY CHALLENGE (Memory & Brain Training)
// =========================================================================
export interface MusicPad {
  id: number;
  note: string;
  freq: number;
  emoji: string;
  pastelBg: string;
  activeBg: string;
  borderClass: string;
  label: LocalizedText;
}

export const MUSIC_PADS: MusicPad[] = [
  { id: 0, note: 'Do', freq: 261.6, emoji: '🐸', pastelBg: 'bg-rose-100', activeBg: 'bg-rose-400', borderClass: 'border-rose-300', label: L('Drum', 'ढोल', 'ঢোল', 'ঢোল') },
  { id: 1, note: 'Re', freq: 293.7, emoji: '🐥', pastelBg: 'bg-amber-100', activeBg: 'bg-amber-400', borderClass: 'border-amber-300', label: L('Bell', 'घंटी', 'ঘণ্টা', 'ঘণ্টা') },
  { id: 2, note: 'Mi', freq: 329.6, emoji: '🐰', pastelBg: 'bg-emerald-100', activeBg: 'bg-emerald-400', borderClass: 'border-emerald-300', label: L('Flute', 'बाँसुरी', 'বাঁহী', 'বাঁশি') },
  { id: 3, note: 'Fa', freq: 349.2, emoji: '🐳', pastelBg: 'bg-sky-100', activeBg: 'bg-sky-400', borderClass: 'border-sky-300', label: L('Harp', 'वीणा', 'বীণা', 'বীণা') },
  { id: 4, note: 'Sol', freq: 392.0, emoji: '🦉', pastelBg: 'bg-violet-100', activeBg: 'bg-violet-400', borderClass: 'border-violet-300', label: L('Chime', 'झंकार', 'ঝংকাৰ', 'ঝঙ্কার') },
  { id: 5, note: 'La', freq: 440.0, emoji: '🐱', pastelBg: 'bg-pink-100', activeBg: 'bg-pink-400', borderClass: 'border-pink-300', label: L('Piano', 'पियानो', 'পিয়ানো', 'পিয়ানো') },
];

export interface MelodyRoundSpec {
  id: string;
  padCount: number;
  sequence: number[];
}

export const MUSICAL_MEMORY_ROUNDS: Record<GameDifficulty, MelodyRoundSpec[]> = {
  easy: [
    { id: 'mm-e1', padCount: 4, sequence: [0, 1] },
    { id: 'mm-e2', padCount: 4, sequence: [2, 0, 3] },
    { id: 'mm-e3', padCount: 4, sequence: [1, 3, 2] },
    { id: 'mm-e4', padCount: 4, sequence: [0, 2, 1, 3] },
  ],
  medium: [
    { id: 'mm-m1', padCount: 5, sequence: [0, 2, 4] },
    { id: 'mm-m2', padCount: 5, sequence: [1, 3, 0, 4] },
    { id: 'mm-m3', padCount: 5, sequence: [4, 2, 1, 3] },
    { id: 'mm-m4', padCount: 5, sequence: [2, 0, 4, 1, 3] },
  ],
  hard: [
    { id: 'mm-h1', padCount: 6, sequence: [0, 2, 4, 5] },
    { id: 'mm-h2', padCount: 6, sequence: [5, 3, 1, 2] },
    { id: 'mm-h3', padCount: 6, sequence: [1, 4, 0, 5, 2] },
    { id: 'mm-h4', padCount: 6, sequence: [3, 5, 2, 0, 4] },
    { id: 'mm-h5', padCount: 6, sequence: [0, 3, 5, 1, 4, 2] },
  ],
};

export function evaluateMelodyStep(
  sequence: number[],
  playedSoFar: number[],
  nextPad: number
): 'continue' | 'complete' | 'wrong' {
  const idx = playedSoFar.length;
  if (idx >= sequence.length) return 'wrong';
  if (sequence[idx] !== nextPad) return 'wrong';
  return idx + 1 === sequence.length ? 'complete' : 'continue';
}

// =========================================================================
// GAME 103: FRUIT SORTING CHALLENGE (Shapes, Colours & Science)
// =========================================================================
export interface FruitBasket {
  id: string;
  emoji: string;
  bg: string;
  border: string;
  label: LocalizedText;
}

export interface FruitSortItem {
  id: string;
  emoji: string;
  name: LocalizedText;
  basketId: string;
}

export interface FruitSortStage {
  ruleTitle: LocalizedText;
  baskets: FruitBasket[];
  items: FruitSortItem[];
}

export const FRUIT_SORT_STAGES: Record<GameDifficulty, FruitSortStage> = {
  easy: {
    ruleTitle: L('Sort each fruit by its Colour!', 'हर फल को उसके रंग के अनुसार छांटें!', 'প্ৰতিটো ফল ৰঙৰ অনুসৰি পাচিত ভৰাওক!', 'প্রতিটি ফল রং অনুযায়ী ঝুড়িতে রাখো!'),
    baskets: [
      { id: 'red', emoji: '🔴', bg: 'bg-rose-50', border: 'border-rose-300', label: L('Red Basket', 'लाल टोकरी', 'ৰঙা পাচি', 'লাল ঝুড়ি') },
      { id: 'yellow', emoji: '🟡', bg: 'bg-amber-50', border: 'border-amber-300', label: L('Yellow Basket', 'पीली टोकरी', 'হালধীয়া পাচি', 'হলুদ ঝুড়ি') },
      { id: 'green', emoji: '🟢', bg: 'bg-emerald-50', border: 'border-emerald-300', label: L('Green Basket', 'हरी टोकरी', 'সেউজীয়া পাচি', 'সবুজ ঝুড়ি') },
    ],
    items: [
      { id: 'f-apple', emoji: '🍎', name: L('Red Apple', 'सेब', 'আপেল', 'আপেল'), basketId: 'red' },
      { id: 'f-banana', emoji: '🍌', name: L('Banana', 'केला', 'কল', 'কলা'), basketId: 'yellow' },
      { id: 'f-pear', emoji: '🍐', name: L('Green Pear', 'नाशपाती', 'নাচপতি', 'নাশপাতি'), basketId: 'green' },
      { id: 'f-straw', emoji: '🍓', name: L('Strawberry', 'स्ट्रॉबेरी', 'ষ্ট্ৰবেৰী', 'স্ট্রবেরি'), basketId: 'red' },
      { id: 'f-lemon', emoji: '🍋', name: L('Lemon', 'नींबू', 'নেমু', 'লেবু'), basketId: 'yellow' },
      { id: 'f-kiwi', emoji: '🥝', name: L('Green Kiwi', 'कीवी', 'কিৱি', 'কিউই'), basketId: 'green' },
    ],
  },
  medium: {
    ruleTitle: L('Sort fruits by Seeds: 1 Big Seed vs Many Small Seeds!', 'बीज के अनुसार छांटें: 1 बड़ा बीज या कई छोटे बीज!', 'গুটিৰ সংখ্যা চাই বাছক: ১টা ডাঙৰ গুটি নে বহুতো সৰু গুটি!', 'বীজ দেখে বাছাই করো: ১টি বড় আঁটি না অনেক ছোট বীজ!'),
    baskets: [
      { id: 'one-seed', emoji: '🥭', bg: 'bg-amber-50', border: 'border-amber-300', label: L('1 Big Seed', '1 बड़ा बीज', '১টা ডাঙৰ গুটি', '১টি বড় আঁটি') },
      { id: 'many-seeds', emoji: '🍉', bg: 'bg-rose-50', border: 'border-rose-300', label: L('Many Seeds', 'कई छोटे बीज', 'বহুতো সৰু গুটি', 'অনেক বীজ') },
    ],
    items: [
      { id: 'm-mango', emoji: '🥭', name: L('Mango', 'आम', 'আম', 'আম'), basketId: 'one-seed' },
      { id: 'm-watermelon', emoji: '🍉', name: L('Watermelon', 'तरबूज़', 'তৰমুজ', 'তরমুজ'), basketId: 'many-seeds' },
      { id: 'm-peach', emoji: '🍑', name: L('Peach', 'आड़ू', 'আহোম বগৰী', 'পিচ ফল'), basketId: 'one-seed' },
      { id: 'm-apple', emoji: '🍎', name: L('Apple', 'सेब', 'আপেল', 'আপেল'), basketId: 'many-seeds' },
      { id: 'm-avocado', emoji: '🥑', name: L('Avocado', 'एवोकाडो', 'এভ’কাড’', 'অ্যাভোকাডো'), basketId: 'one-seed' },
      { id: 'm-orange', emoji: '🍊', name: L('Orange', 'संतरा', 'সুমথিৰা', 'কমলালেবু'), basketId: 'many-seeds' },
      { id: 'm-cherry', emoji: '🍒', name: L('Cherry', 'चेरी', 'চেৰী', 'চেরি'), basketId: 'one-seed' },
    ],
  },
  hard: {
    ruleTitle: L('Sort fruits by Where They Grow: Tall Tree, Vine/Ground, or Palm!', 'उगने की जगह से छांटें: बड़ा पेड़, बेल/ज़मीन या ताड़ का पेड़!', 'ক’ত লাগে চাই বাছক: ডাঙৰ গছ, লতা/মাটি নে তালজাতীয় গছ!', 'কোথায় ফলে দেখে বাছো: বড় গাছ, লতা/মাটি না পাম গাছ!'),
    baskets: [
      { id: 'tree', emoji: '🌳', bg: 'bg-emerald-50', border: 'border-emerald-300', label: L('Orchard Tree', 'बड़ा पेड़', 'ডাঙৰ গছ', 'বড় গাছ') },
      { id: 'vine', emoji: '🌿', bg: 'bg-violet-50', border: 'border-violet-300', label: L('Vine or Bush', 'बेल या झाड़ी', 'লতা বা জোপোহা', 'লতা বা ঝোপ') },
      { id: 'tropical', emoji: '🌴', bg: 'bg-amber-50', border: 'border-amber-300', label: L('Palm / Tropical', 'ताड़ / केला पौधा', 'নাৰিকল/কল গছ', 'পাম / কলাগাছ') },
    ],
    items: [
      { id: 'h-mango', emoji: '🥭', name: L('Mango', 'आम', 'আম', 'আম'), basketId: 'tree' },
      { id: 'h-grapes', emoji: '🍇', name: L('Grapes', 'अंगूर', 'আঙুৰ', 'আঙুর'), basketId: 'vine' },
      { id: 'h-coconut', emoji: '🥥', name: L('Coconut', 'नारियल', 'নাৰিকল', 'নারকেল'), basketId: 'tropical' },
      { id: 'h-apple', emoji: '🍎', name: L('Apple', 'सेब', 'আপেল', 'আপেল'), basketId: 'tree' },
      { id: 'h-watermelon', emoji: '🍉', name: L('Watermelon', 'तरबूज़', 'তৰমুজ', 'তরমুজ'), basketId: 'vine' },
      { id: 'h-banana', emoji: '🍌', name: L('Banana', 'केला', 'কল', 'কলা'), basketId: 'tropical' },
      { id: 'h-straw', emoji: '🍓', name: L('Strawberry', 'स्ट्रॉबेरी', 'ষ্ট্ৰবেৰী', 'স্ট্রবেরি'), basketId: 'vine' },
      { id: 'h-orange', emoji: '🍊', name: L('Orange', 'संतरा', 'সুমথিৰা', 'কমলালেবু'), basketId: 'tree' },
    ],
  },
};

export function checkFruitSort(item: FruitSortItem, pickedBasketId: string): boolean {
  return item.basketId === pickedBasketId;
}

// =========================================================================
// GAME 104: LITTLE CHEF MEASUREMENT GAME (Mathematics & Science)
// =========================================================================
export interface ChefRecipeRound {
  id: string;
  dishEmoji: string;
  dishName: LocalizedText;
  ingredientName: LocalizedText;
  liquidColor: string;
  unitLabel: LocalizedText;
  targetAmount: number;
  maxCapacity: number;
  scoops: number[];
}

export const CHEF_MEASUREMENT_ROUNDS: Record<GameDifficulty, ChefRecipeRound[]> = {
  easy: [
    { id: 'ch-e1', dishEmoji: '🥞', dishName: L('Honey Pancakes', 'शहद पैनकेक', 'মৌ পেনকেক', 'মধু প্যানকেক'), ingredientName: L('Fresh Milk', 'ताज़ा दूध', 'গাখীৰ', 'টাটকা দুধ'), liquidColor: '#FEF3C7', unitLabel: L('cups', 'कप', 'কাপ', 'কাপ'), targetAmount: 3, maxCapacity: 8, scoops: [1, 2] },
    { id: 'ch-e2', dishEmoji: '🍓', dishName: L('Berry Smoothie', 'बेरी स्मूदी', 'বেৰী স্মুদি', 'বেরি স্মুদি'), ingredientName: L('Berry Juice', 'बेरी जूस', 'বেৰী ৰস', 'বেরি রস'), liquidColor: '#FDA4AF', unitLabel: L('cups', 'कप', 'কাপ', 'কাপ'), targetAmount: 5, maxCapacity: 8, scoops: [1, 2] },
    { id: 'ch-e3', dishEmoji: '🥭', dishName: L('Mango Lassi', 'आम लस्सी', 'আমৰ লচ্চী', 'আমের লস্যি'), ingredientName: L('Mango Puree', 'आम का रस', 'আমৰ ৰস', 'আমের ক্বাথ'), liquidColor: '#FCD34D', unitLabel: L('cups', 'कप', 'কাপ', 'কাপ'), targetAmount: 6, maxCapacity: 8, scoops: [1, 2] },
    { id: 'ch-e4', dishEmoji: '🍋', dishName: L('Mint Lemonade', 'नींबू पानी', 'নেমু চৰবত', 'লেবুর শরবত'), ingredientName: L('Cool Water', 'ठंडा पानी', 'ঠাণ্ডা পানী', 'ঠাণ্ডা জল'), liquidColor: '#BAE6FD', unitLabel: L('cups', 'कप', 'কাপ', 'কাপ'), targetAmount: 7, maxCapacity: 8, scoops: [1, 2] },
  ],
  medium: [
    { id: 'ch-m1', dishEmoji: '🧁', dishName: L('Vanilla Cupcakes', 'वनीला कपकेक', 'ভেনিলা কাপকেক', 'ভ্যানিলা কাপকেক'), ingredientName: L('Warm Milk', 'हल्का गरम दूध', 'কুহুমীয়া গাখীৰ', 'হালকা গরম দুধ'), liquidColor: '#FEF9C3', unitLabel: L('cups', 'कप', 'কাপ', 'কাপ'), targetAmount: 8, maxCapacity: 15, scoops: [1, 2, 5] },
    { id: 'ch-m2', dishEmoji: '🍲', dishName: L('Rainbow Veggie Soup', 'सब्ज़ी सूप', 'পাচলিৰ চুপ', 'সবজি স্যুপ'), ingredientName: L('Veggie Broth', 'सब्ज़ी शोरबा', 'পাচলিৰ জোল', 'সবজির ঝোল'), liquidColor: '#FDBA74', unitLabel: L('cups', 'कप', 'কাপ', 'কাপ'), targetAmount: 11, maxCapacity: 15, scoops: [1, 2, 5] },
    { id: 'ch-m3', dishEmoji: '🍨', dishName: L('Strawberry Shake', 'स्ट्रॉबेरी शेक', 'ষ্ট্ৰবেৰী শ্বেক', 'স্ট্রবেরি শেক'), ingredientName: L('Pink Shake', 'गुलाबी शेक', 'গুলপীয়া শ্বেক', 'গোলাপি শেক'), liquidColor: '#F9A8D4', unitLabel: L('cups', 'कप', 'কাপ', 'কাপ'), targetAmount: 13, maxCapacity: 15, scoops: [1, 2, 5] },
    { id: 'ch-m4', dishEmoji: '🍵', dishName: L('Mint Herbal Cooler', 'पुदीना कूलर', 'পদিনা চৰবত', 'পুদিনা শরবত'), ingredientName: L('Mint Infusion', 'पुदीना रस', 'পদিনা ৰস', 'পুদিনার রস'), liquidColor: '#86EFAC', unitLabel: L('cups', 'कप', 'কাপ', 'কাপ'), targetAmount: 14, maxCapacity: 15, scoops: [1, 2, 5] },
  ],
  hard: [
    { id: 'ch-h1', dishEmoji: '🎂', dishName: L('Birthday Sponge Cake', 'जन्मदिन केक', 'জন্মদিনৰ কেক', 'জন্মদিনের কেক'), ingredientName: L('Creamy Milk', 'मलाईदार दूध', 'গাখীৰ', 'ক্রিমি দুধ'), liquidColor: '#FEF3C7', unitLabel: L('ml', 'मि.ली.', 'মি.লি.', 'মি.লি.'), targetAmount: 350, maxCapacity: 700, scoops: [50, 100, 250] },
    { id: 'ch-h2', dishEmoji: '🍊', dishName: L('Citrus Sunrise Punch', 'संतरा पंच', 'সুমথিৰা চৰবত', 'কমলা পাঞ্চ'), ingredientName: L('Orange Juice', 'संतरे का रस', 'সুমথিৰা ৰস', 'কমলার রস'), liquidColor: '#FDBA74', unitLabel: L('ml', 'मि.ली.', 'মি.লি.', 'মি.লি.'), targetAmount: 450, maxCapacity: 700, scoops: [50, 100, 250] },
    { id: 'ch-h3', dishEmoji: '🍫', dishName: L('Cozy Cocoa Mug', 'हॉट चॉकलेट', 'গৰম চকলেট', 'গরম কোকো'), ingredientName: L('Cocoa Milk', 'कोको दूध', 'কোকো গাখীৰ', 'কোকো দুধ'), liquidColor: '#D6A276', unitLabel: L('ml', 'मि.ली.', 'মি.লি.', 'মি.লি.'), targetAmount: 550, maxCapacity: 700, scoops: [50, 100, 250] },
    { id: 'ch-h4', dishEmoji: '🍉', dishName: L('Summer Melon Splash', 'तरबूज़ जूस', 'তৰমুজ ৰস', 'তরমুজ শরবত'), ingredientName: L('Melon Juice', 'तरबूज़ का रस', 'তৰমুজৰ ৰস', 'তরমুজের রস'), liquidColor: '#FB7185', unitLabel: L('ml', 'मि.ली.', 'মি.লি.', 'মি.লি.'), targetAmount: 650, maxCapacity: 700, scoops: [50, 100, 250] },
  ],
};

export function evaluateChefPour(
  currentAmount: number,
  targetAmount: number
): 'exact' | 'under' | 'over' {
  if (currentAmount === targetAmount) return 'exact';
  return currentAmount < targetAmount ? 'under' : 'over';
}

// =========================================================================
// GAME 105: TRAFFIC RULES ADVENTURE (General Knowledge & Safety)
// =========================================================================
export type TrafficSceneVisual =
  | 'light-red'
  | 'light-yellow'
  | 'light-green'
  | 'zebra'
  | 'helmet'
  | 'seatbelt'
  | 'school-zone'
  | 'ambulance'
  | 'footpath'
  | 'look-both-ways';

export interface TrafficAdventureRound {
  id: string;
  visual: TrafficSceneVisual;
  question: LocalizedText;
  options: { id: string; emoji: string; label: LocalizedText }[];
  answerId: string;
  safetyTip: LocalizedText;
}

export const TRAFFIC_ADVENTURE_ROUNDS: Record<GameDifficulty, TrafficAdventureRound[]> = {
  easy: [
    {
      id: 'tr-e1',
      visual: 'light-red',
      question: L('The traffic light turns bright RED! What should cars do?', 'ट्रैफ़िक लाइट लाल हो गई! गाड़ियों को क्या करना चाहिए?', 'ট্ৰেফিক লাইট ৰঙা হ’ল! গাড়ীবোৰে কি কৰিব লাগে?', 'ট্রাফিক লাইট লাল হয়ে গেছে! গাড়িগুলোর কী করা উচিত?'),
      options: [
        { id: 'stop', emoji: '🛑', label: L('Stop completely', 'पूरी तरह रुकें', 'সম্পূৰ্ণ ৰৈ যাওক', 'সম্পূর্ণ থেমে যাওয়া') },
        { id: 'fast', emoji: '💨', label: L('Drive faster', 'तेज़ चलाएँ', 'বেগাই চলাওক', 'জোরে চালানো') },
        { id: 'honk', emoji: '📣', label: L('Keep honking', 'हॉर्न बजाते रहें', 'হৰ্ণ বজাই থাকক', 'হর্ন বাজানো') },
      ],
      answerId: 'stop',
      safetyTip: L('Red means STOP right behind the white stop line!', 'लाल बत्ती का मतलब है — रुकना!', 'ৰঙা লাইটৰ অৰ্থ হ’ল — ৰৈ যোৱা!', 'লাল বাতির মানে হলো — সম্পূর্ণ থামা!'),
    },
    {
      id: 'tr-e2',
      visual: 'light-green',
      question: L('The traffic light turns bright GREEN! What does it mean?', 'ट्रैफ़िक लाइट हरी हो गई! इसका क्या मतलब है?', 'ট্ৰেফিক লাইট সেউজীয়া হ’ল! ইয়াৰ অৰ্থ কি?', 'ট্রাফিক লাইট সবুজ হয়েছে! এর মানে কী?'),
      options: [
        { id: 'go', emoji: '✅', label: L('Go carefully', 'सावधानी से चलें', 'সাৱধানে আগবাঢ়ক', 'সাবধানে এগিয়ে যাওয়া') },
        { id: 'park', emoji: '🅿️', label: L('Park in the road', 'सड़क पर पार्क करें', 'ৰাস্তাত ৰখাই থওক', 'রাস্তায় পার্ক করা') },
        { id: 'sleep', emoji: '😴', label: L('Take a nap', 'सो जाएँ', 'শুই পৰক', 'ঘুমিয়ে পড়া') },
      ],
      answerId: 'go',
      safetyTip: L('Green means GO — always check the road ahead is clear!', 'हरी बत्ती का मतलब है — सुरक्षित आगे बढ़ना!', 'সেউজীয়া লাইটৰ অৰ্থ হ’ল — নিৰাপদে আগবঢ়া!', 'সবুজ বাতির মানে — নিরাপদে এগিয়ে যাওয়া!'),
    },
    {
      id: 'tr-e3',
      visual: 'zebra',
      question: L('Where is the safest place to walk across a busy street?', 'सड़क पार करने की सबसे सुरक्षित जगह कौन-सी है?', 'ব্যস্ত ৰাস্তা পাৰ হ’বলৈ আটাইতকৈ সুৰক্ষিত ঠাই কোনখন?', 'ব্যস্ত রাস্তা পার হওয়ার সবচেয়ে নিরাপদ জায়গা কোনটি?'),
      options: [
        { id: 'zebra', emoji: '🦓', label: L('On the Zebra Crossing', 'ज़ेबरा क्रॉसिंग पर', 'জেব্ৰা ক্ৰছিঙত', 'জেব্রা ক্রসিং দিয়ে') },
        { id: 'run', emoji: '🏃', label: L('Run between cars', 'गाड़ियों के बीच दौड़कर', 'গাড়ীৰ মাজেৰে দৌৰি', 'গাড়ির ফাঁক দিয়ে দৌড়ে') },
        { id: 'curve', emoji: '↩️', label: L('At a blind turn', 'अंधे मोड़ पर', 'কেঁকুৰিত', 'রাস্তার বাঁকে') },
      ],
      answerId: 'zebra',
      safetyTip: L('Always cross at the black-and-white Zebra Crossing holding an adult’s hand!', 'हमेशा बड़ों का हाथ पकड़कर ज़ेबरा क्रॉसिंग से सड़क पार करें!', 'সদায় ডাঙৰৰ হাত ধৰি জেব্ৰা ক্ৰছিঙেৰে পাৰ হ’ব!', 'সবসময় বড়দের হাত ধরে জেব্রা ক্রসিং দিয়ে রাস্তা পার হবে!'),
    },
    {
      id: 'tr-e4',
      visual: 'helmet',
      question: L('You are riding your bicycle in the park lane. What keeps your head safe?', 'साइकिल चलाते समय सिर की सुरक्षा के लिए क्या पहनें?', 'চাইকেল চলাওঁতে মূৰ সুৰক্ষিত ৰাখিবলৈ কি পিন্ধিব?', 'সাইকেল চালানোর সময় মাথা সুরক্ষিত রাখতে কী পরবে?'),
      options: [
        { id: 'helmet', emoji: '⛑️', label: L('A strapped Helmet', 'हेलमेट पहनें', 'হেলমেট পিন্ধক', 'হেলমেট পরা') },
        { id: 'crown', emoji: '👑', label: L('A paper crown', 'कागज़ का ताज', 'কাগজৰ মুকুট', 'কাগজের মুকুট') },
        { id: 'sunglass', emoji: '🕶️', label: L('Only sunglasses', 'केवल चश्मा', 'কেৱল চশমা', 'শুধু সানগ্লাস') },
      ],
      answerId: 'helmet',
      safetyTip: L('A properly buckled helmet protects your brain on every bicycle ride!', 'हेलमेट हर सवारी में आपके सिर की रक्षा करता है!', 'হেলমেটে সদায় আপোনাৰ মূৰক সুৰক্ষা দিয়ে!', 'হেলমেট প্রতিটি সাইকেল যাত্রায় তোমার মাথাকে সুরক্ষিত রাখে!'),
    },
    {
      id: 'tr-e5',
      visual: 'seatbelt',
      question: L('Before a car starts moving, what should every passenger click on?', 'कार चलने से पहले सभी को क्या पहनना चाहिए?', 'গাড়ী চলাৰ আগতে সকলোৱে কি লগাব লাগে?', 'গাড়ি চলার আগে সবার কী লাগানো উচিত?'),
      options: [
        { id: 'seatbelt', emoji: '🚗', label: L('Click the Seatbelt', 'सीटबेल्ट लगाएँ', 'ছীটবেল্ট লগাওক', 'সিটবেল্ট বাঁধা') },
        { id: 'window', emoji: '🪟', label: L('Lean out the window', 'खिड़की से बाहर झाँकें', 'খিৰিকীৰে বাহিৰলৈ ওলাওক', 'জানালা দিয়ে মাথা বের করা') },
        { id: 'stand', emoji: '🧍', label: L('Stand on the seat', 'सीट पर खड़े हों', 'ছীটত থিয় হওক', 'সিটের ওপর দাঁড়ানো') },
      ],
      answerId: 'seatbelt',
      safetyTip: L('Click your seatbelt every single trip — short or long!', 'हर छोटी-बड़ी यात्रा में सीटबेल्ट ज़रूर लगाएँ!', 'প্ৰতিটো যাত্ৰাতে ছীটবেল্ট লগোৱাটো জৰুৰী!', 'প্রতিটি যাত্রায় সিটবেল্ট বাঁধা খুব জরুরি!'),
    },
  ],
  medium: [
    {
      id: 'tr-m1',
      visual: 'light-yellow',
      question: L('The traffic light switches to YELLOW (Amber). What should drivers do?', 'ट्रैफ़िक लाइट पीली हो गई। चालकों को क्या करना चाहिए?', 'ট্ৰেফিক লাইট হালধীয়া হ’ল। চালকে কি কৰিব লাগে?', 'ট্রাফিক লাইট হলুদ হলে চালকের কী করা উচিত?'),
      options: [
        { id: 'slow', emoji: '⚠️', label: L('Slow down & get ready to stop', 'धीमे हों और रुकने को तैयार रहें', 'লাহে লাহে ৰ’বলৈ সাজু হওক', 'গতি কমিয়ে থামার জন্য তৈরি হওয়া') },
        { id: 'race', emoji: '🏎️', label: L('Speed up quickly', 'तेज़ी से निकल जाएँ', 'বেগাই পাৰ হৈ যাওক', 'আরও জোরে চালানো') },
        { id: 'reverse', emoji: '⏪', label: L('Drive backwards', 'गाड़ी पीछे लें', 'পিছলৈ চলাওক', 'পেছনে চালানো') },
      ],
      answerId: 'slow',
      safetyTip: L('Yellow means WAIT / SLOW DOWN so everyone stays safe before Red!', 'पीली बत्ती का मतलब है — धीमे हों और रुकने की तैयारी करें!', 'হালধীয়া লাইট মানে লাহে কৰি ৰ’বলৈ সাজু হোৱা!', 'হলুদ বাতির মানে হলো গতি কমিয়ে থামার প্রস্তুতি নেওয়া!'),
    },
    {
      id: 'tr-m2',
      visual: 'footpath',
      question: L('When walking along a road with cars, where should pedestrians walk?', 'सड़क के किनारे पैदल चलते समय कहाँ चलना चाहिए?', 'ৰাস্তাৰে খোজ কাঢ়ি যাওঁতে ক’ত খোজ কাঢ়িব লাগে?', 'রাস্তার পাশ দিয়ে হাঁটার সময় কোথায় হাঁটা উচিত?'),
      options: [
        { id: 'footpath', emoji: '🚶', label: L('On the Footpath / Sidewalk', 'फ़ुटपाथ पर चलें', 'ফুটপাথত খোজ কাঢ়ক', 'ফুটপাত দিয়ে হাঁটা') },
        { id: 'middle', emoji: '🛣️', label: L('In the middle of the road', 'सड़क के बीच में', 'ৰাস্তাৰ মাজত', 'রাস্তার মাঝখানে') },
        { id: 'play', emoji: '⚽', label: L('Play ball on the road', 'सड़क पर गेंद खेलें', 'ৰাস্তাত বল খেলক', 'রাস্তায় বল খেলা') },
      ],
      answerId: 'footpath',
      safetyTip: L('Footpaths keep walkers safely separated from cars and scooters!', 'फ़ुटपाथ पैदल चलने वालों को वाहनों से सुरक्षित रखता है!', 'ফুটপাথে পথচাৰীক গাড়ীৰ পৰা সুৰক্ষিত ৰাখে!', 'ফুটপাত পথচারীদের গাড়ি থেকে নিরাপদ রাখে!'),
    },
    {
      id: 'tr-m3',
      visual: 'school-zone',
      question: L('You see a triangular sign showing children walking with schoolbags. What does it mean?', 'बस्ते लिए बच्चों वाला त्रिकोण बोर्ड क्या बताता है?', 'স্কুলবেগ লোৱা শিশুৰ চিহ্নটোৱে কি বুজায়?', 'স্কুলব্যাগ কাঁধে শিশুদের ত্রিভুজ চিহ্নটির মানে কী?'),
      options: [
        { id: 'school', emoji: '🏫', label: L('School Ahead — Drive Slowly!', 'आगे स्कूल है — धीरे चलाएँ!', 'আগত স্কুল — লাহে চলাওক!', 'সামনে স্কুল — ধীরে চালান!') },
        { id: 'airport', emoji: '✈️', label: L('Airport runway ahead', 'आगे हवाई अड्डा है', 'আগত বিমানবন্দৰ', 'সামনে বিমানবন্দর') },
        { id: 'zoo', emoji: '🦁', label: L('Lion park ahead', 'आगे चिड़ियाघर है', 'আগত চিৰিয়াখানা', 'সামনে চিড়িয়াখানা') },
      ],
      answerId: 'school',
      safetyTip: L('Drivers slow right down in School Zones to keep students safe!', 'स्कूल ज़ोन में गाड़ियाँ बहुत धीरे चलाई जाती हैं!', 'স্কুল অঞ্চলত গাড়ীবোৰ অতি লাহে চলাব লাগে!', 'স্কুল এলাকায় গাড়ি খুব ধীরে চালাতে হয়!'),
    },
    {
      id: 'tr-m4',
      visual: 'look-both-ways',
      question: L('Before stepping onto a crossing, what is the golden rule?', 'सड़क पर कदम रखने से पहले सुनहरा नियम क्या है?', 'ৰাস্তা পাৰ হোৱাৰ আগতে সোণালী নিয়ম কি?', 'রাস্তায় পা রাখার আগে সোনালি নিয়ম কী?'),
      options: [
        { id: 'look', emoji: '👀', label: L('Stop, Look Right, Left, then Right again', 'रुकें, दाएँ-बाएँ और फिर दाएँ देखें', 'ৰওক, সোঁ-বাঁও আৰু পুনৰ সোঁফালে চাওক', 'থামো, ডানে-বাঁয়ে আর আবার ডানে দেখো') },
        { id: 'phone', emoji: '📱', label: L('Look down at a screen', 'स्क्रीन देखते हुए चलें', 'ফোন চাই খোজ কাঢ়ক', 'মোবাইল দেখতে দেখতে হাঁটা') },
        { id: 'close', emoji: '🙈', label: L('Close eyes and hop', 'आँख बंद कर कूदें', 'চকু মুদি জঁপিয়াওক', 'চোখ বন্ধ করে লাফানো') },
      ],
      answerId: 'look',
      safetyTip: L('Look carefully both ways and listen for engines before crossing!', 'पार करने से पहले दोनों तरफ़ ध्यान से देखें और सुनें!', 'পাৰ হোৱাৰ আগতে দুয়োফালে ভালদৰে চাব আৰু শুনিব!', 'রাস্তা পার হওয়ার আগে দুদিক ভালো করে দেখো ও শোনো!'),
    },
    {
      id: 'tr-m5',
      visual: 'ambulance',
      question: L('You hear a loud ambulance siren flashing red and blue lights behind traffic. What must cars do?', 'एम्बुलेंस का सायरन सुनाई देने पर गाड़ियों को क्या करना चाहिए?', 'এম্বুলেন্সৰ চাইৰেন শুনিলে গাড়ীবোৰে কি কৰিব লাগে?', 'অ্যাম্বুলেন্সের সাইরেন শুনলে গাড়িগুলোর কী করা উচিত?'),
      options: [
        { id: 'yield', emoji: '🚑', label: L('Move aside and give way immediately', 'तुरंत रास्ता दें', 'তৎক্ষণাৎ বাট এৰি দিয়ক', 'তাড়াতাড়ি পথ ছেড়ে দেওয়া') },
        { id: 'block', emoji: '🚧', label: L('Stay in front of it', 'आगे खड़े रहें', 'আগত ৰৈ থাকক', 'সামনে দাঁড়িয়ে থাকা') },
        { id: 'race', emoji: '🏁', label: L('Race with the ambulance', 'एम्बुलेंस से रेस लगाएँ', 'প্ৰতিযোগিতা কৰক', 'পাল্লা দিয়ে চালানো') },
      ],
      answerId: 'yield',
      safetyTip: L('Always give way to ambulances and fire engines — they are helping someone in need!', 'एम्बुलेंस और दमकल को हमेशा तुरंत रास्ता दें!', 'এম্বুলেন্স আৰু অগ্নিনিৰ্বাপক গাড়ীক সদায় বাট এৰি দিব!', 'অ্যাম্বুলেন্স ও দমকলকে সবসময় আগে পথ ছেড়ে দিতে হয়!'),
    },
  ],
  hard: [
    {
      id: 'tr-h1',
      visual: 'zebra',
      question: L('The pedestrian signal shows a glowing Green Walking Person, yet one scooter is still rolling. What should you do?', 'पैदल हरी बत्ती जल गई पर एक स्कूटर अभी चल रहा है। आप क्या करेंगे?', 'খোজ কঢ়াৰ সেউজীয়া বत्ती জ্বলিল, কিন্তু এখন স্কুটাৰ চলি আছে। কি কৰিব?', 'হাঁটার সবুজ বাতি জ্বলেছে, কিন্তু একটি স্কুটার এখনো আসছে। কী করবে?'),
      options: [
        { id: 'wait-clear', emoji: '✋', label: L('Wait until the scooter completely stops, then cross', 'स्कूटर पूरी तरह रुकने तक इंतज़ार करें, फिर पार करें', 'স্কুটাৰখন সম্পূৰ্ণ ৰোৱালৈ ৰওক, তাৰ পাছত পাৰ হওক', 'স্কুটারটি পুরো থামা পর্যন্ত অপেক্ষা করে তারপর পার হও') },
        { id: 'jump', emoji: '🏃', label: L('Sprint right in front of it', 'उसके सामने से भाग जाएँ', 'সন্মুখেৰে দৌৰি যাওক', 'সামনে দিয়ে দৌড়ে পার হও') },
        { id: 'wave', emoji: '👋', label: L('Walk without looking', 'बिना देखे चल पड़ें', 'নোচোৱাকৈ আগবাঢ়ক', 'না তাকিয়ে হাঁটা দাও') },
      ],
      answerId: 'wait-clear',
      safetyTip: L('Smart safety rule: trust your eyes, make sure vehicles actually stop before stepping out!', 'सिर्फ़ लाइट नहीं, अपनी आँखों से भी देखें कि वाहन रुक गए हैं!', 'কেৱল লাইট নহয়, গাড়ী সম্পূৰ্ণ ৰৈছেনে নিজে চাই লওক!', 'শুধু বাতি নয়, গাড়ি পুরো থেমেছে কি না নিজের চোখে দেখে নাও!'),
    },
    {
      id: 'tr-h2',
      visual: 'footpath',
      question: L('Your school bus stops to pick you up. Where should you wait?', 'स्कूल बस रुकने पर आपको कहाँ इंतज़ार करना चाहिए?', 'স্কুল বাছ আহিলে ক’ত ৰৈ থাকিব লাগে?', 'স্কুল বাস এলে কোথায় দাঁড়িয়ে অপেক্ষা করবে?'),
      options: [
        { id: 'queue', emoji: '🚌', label: L('Stand in a calm line on the footpath until doors open', 'फ़ुटपाथ पर शांत कतार में खड़े रहें', 'ফুটপাথত শাৰী পাতি শান্তভাৱে ৰওক', 'ফুটপাতে শান্ত লাইনে দাঁড়িয়ে অপেক্ষা করা') },
        { id: 'chase', emoji: '🏃', label: L('Run beside the moving bus', 'चलती बस के साथ दौड़ें', 'চলি থকা বাছৰ লগত দৌৰক', 'চলন্ত বাসের পাশে দৌড়ানো') },
        { id: 'push', emoji: '🙅', label: L('Push to climb first', 'धक्का-मुक्की करें', 'ঠেলা-হেঁচা কৰক', 'ধাক্কাধাক্কি করে ওঠা') },
      ],
      answerId: 'queue',
      safetyTip: L('Queue neatly on the footpath and never board or leave a moving bus!', 'हमेशा कतार में खड़े हों और चलती बस में कभी न चढ़ें!', 'সদায় শাৰী পাতি ৰ’ব আৰু চলন্ত বাছত কেতিয়াও নুঠিব!', 'সবসময় লাইনে দাঁড়াও এবং চলন্ত বাসে কখনো উঠবে না!'),
    },
    {
      id: 'tr-h3',
      visual: 'helmet',
      question: L('You are cycling at twilight (early evening). What helps drivers see you clearly?', 'शाम के समय साइकिल चलाते हुए चालकों को आप साफ़ कैसे दिखेंगे?', 'সন্ধিয়া চাইকেল চলাওঁতে চালকে আপোনাক স্পষ্টকৈ কেনেকৈ দেখিব?', 'সন্ধ্যায় সাইকেল চালানোর সময় চালকেরা তোমাকে স্পষ্ট দেখতে কী সাহায্য করে?'),
      options: [
        { id: 'reflector', emoji: '✨', label: L('Bright clothes, bike bell & glowing reflectors', 'चमकीले कपड़े, घंटी और रिफ़्लेक्टर लाइट', 'উজ্জ্বল কাপোৰ, টিলিঙা আৰু ৰিফ্লেক্টৰ লাইট', 'উজ্জ্বল পোশাক, ঘণ্টা ও রিফ্লেক্টর লাইট') },
        { id: 'dark', emoji: '🌑', label: L('All-black clothes with no light', 'बिना लाइट के काले कपड़े', 'লাইট নোহোৱাকৈ ক’লা কাপোৰ', 'আলো ছাড়া কালো পোশাক') },
        { id: 'headphones', emoji: '🎧', label: L('Loud headphones on ears', 'तेज़ आवाज़ में हेडफ़ोन', 'কাণত ডাঙৰকৈ হেডফোন', 'কানে জোরে হেডফোন') },
      ],
      answerId: 'reflector',
      safetyTip: L('Bright colours and reflectors shine back car headlights so everyone spots you early!', 'चमकीले कपड़े और रिफ़्लेक्टर शाम को दूर से चमकते हैं!', 'উজ্জ্বল ৰং আৰু ৰিফ্লেক্টৰে সন্ধিয়া দূৰৰ পৰা জিলিকি সহায় কৰে!', 'উজ্জ্বল রং আর রিফ্লেক্টর সন্ধ্যায় দূর থেকে দেখা যায়!'),
    },
    {
      id: 'tr-h4',
      visual: 'look-both-ways',
      question: L('Your toy ball rolls out onto a street with passing cars. What is the safest choice?', 'आपकी गेंद सड़क पर लुढ़क गई जहाँ गाड़ियाँ चल रही हैं। सबसे सुरक्षित क्या है?', 'তোমাৰ বলটো গাড়ী চলা ৰাস্তালৈ গ’ল। আটাইতকৈ সুৰক্ষিত কাম কি?', 'তোমার বল গাড়ি চলা রাস্তায় চলে গেছে। সবচেয়ে নিরাপদ কাজ কী?'),
      options: [
        { id: 'ask-adult', emoji: '🧑‍🤝‍🧑', label: L('Stop at the curb and ask an adult to fetch it', 'किनारे रुकें और किसी बड़े से मदद लें', 'পাৰতে ৰওক আৰু ডাঙৰৰ সহায় লওক', 'ফুটপাতে থেমে বড়দের সাহায্য চাওয়া') },
        { id: 'dash', emoji: '⚡', label: L('Dash quickly after the ball', 'तुरंत गेंद के पीछे दौड़ें', 'বলৰ পিছে পিছে দৌৰক', 'বলের পেছনে দৌড়ে যাওয়া') },
        { id: 'throw', emoji: '🪨', label: L('Throw another toy at it', 'दूसरा खिलौना फेंकें', 'আন এটা খেলনা দলিয়াওক', 'আরেকটি খেলনা ছোড়া') },
      ],
      answerId: 'ask-adult',
      safetyTip: L('Never chase a ball into the street — stop at the edge and ask a grown-up!', 'सड़क पर गई गेंद के पीछे कभी न भागें, हमेशा बड़े की मदद लें!', 'বলৰ পিছে পিছে কেতিয়াও ৰাস্তালৈ নাযাব, ডাঙৰক মাতিব!', 'বলের পেছনে কখনো রাস্তায় দৌড়াবে না, বড়দের ডাকবে!'),
    },
    {
      id: 'tr-h5',
      visual: 'seatbelt',
      question: L('When exiting a parked car by the roadside, which door should children use?', 'सड़क किनारे खड़ी कार से बच्चों को किस दरवाज़े से उतरना चाहिए?', 'ৰাস্তাৰ কাষত ৰোৱা গাড়ীৰ পৰা শিশুসকল কোনখন দুৱাৰেৰে নামিব লাগে?', 'রাস্তার পাশে থামা গাড়ি থেকে শিশুদের কোন দরজা দিয়ে নামা উচিত?'),
      options: [
        { id: 'curb-side', emoji: '🚶', label: L('The footpath / curb side away from traffic', 'फ़ुटपाथ की तरफ़ वाले दरवाज़े से', 'ফুটপাথৰ ফালৰ দুৱাৰেৰে', 'ফুটপাতের দিকের দরজা দিয়ে') },
        { id: 'road-side', emoji: '🚗', label: L('The busy traffic side quickly', 'चलते ट्रैफ़िक की तरफ़ से', 'গাড়ী চলা ফালৰ পৰা', 'গাড়ি চলা রাস্তার দিক দিয়ে') },
        { id: 'sunroof', emoji: '☀️', label: L('Climb through the roof', 'छत से बाहर निकलें', 'ছাদৰ ওপৰেৰে', 'ছাদ দিয়ে নামা') },
      ],
      answerId: 'curb-side',
      safetyTip: L('Always exit on the footpath side so you step safely away from moving vehicles!', 'हमेशा फ़ुटपाथ की ओर वाले दरवाज़े से ही उतरें!', 'সদায় ফুটপাথৰ ফালৰ দুৱাৰেৰে নিৰাপদে নামিব!', 'সবসময় ফুটপাতের দিকের দরজা দিয়ে নিরাপদে নামবে!'),
    },
    {
      id: 'tr-h6',
      visual: 'school-zone',
      question: L('On a rainy day when roads are wet and slippery, what should walkers and drivers do?', 'बारिश में गीली सड़क पर चलते या गाड़ी चलाते समय क्या ध्यान रखें?', 'বৰষুণৰ দিনা পিছল ৰাস্তাত কি সাৱধানতা ল’ব লাগে?', 'বৃষ্টির দিনে ভেজা পিচ্ছিল রাস্তায় কী সাবধানতা নেওয়া উচিত?'),
      options: [
        { id: 'careful', emoji: '☂️', label: L('Slow down, keep extra distance & wear bright raincoats', 'धीमे चलें, दूरी रखें और चमकदार रेनकोट पहनें', 'লাহে যাওক, দূৰত্ব ৰাখক আৰু উজ্জ্বল ৰেইনকোট পিন্ধক', 'ধীরে চলা, দূরত্ব রাখা ও উজ্জ্বল রেইনকোট পরা') },
        { id: 'fast', emoji: '💨', label: L('Drive faster to beat the rain', 'बारिश से बचने को तेज़ चलाएँ', 'বৰষুণৰ বাবে বেগাই চলাওক', 'বৃষ্টির জন্য আরও জোরে চালানো') },
        { id: 'cover-eyes', emoji: '☂️', label: L('Hold umbrella down over your eyes', 'छाते से आँखें ढक लें', 'ছাতিৰে চকু ঢাকি খোজ কাঢ়ক', 'ছাতা দিয়ে চোখ ঢেকে হাঁটা') },
      ],
      answerId: 'careful',
      safetyTip: L('Wet roads take longer to stop — slow steps and bright raincoats keep everyone visible!', 'गीली सड़क पर रुकने में ज़्यादा समय लगता है — धीरे चलें और साफ़ देखें!', 'পিছল ৰাস্তাত সাৱধানে আৰু লাহে চলাটো আটাইতকৈ সুৰক্ষিত!', 'ভেজা রাস্তায় ধীরে চলা আর সামনে পরিষ্কার দেখা সবচেয়ে নিরাপদ!'),
    },
  ],
};

// =========================================================================
// GAME 106: WORLD MAP EXPLORER (General Knowledge & Geography)
// =========================================================================
export type ContinentId =
  | 'asia'
  | 'africa'
  | 'europe'
  | 'north-america'
  | 'south-america'
  | 'australia'
  | 'antarctica';

export interface ContinentMeta {
  id: ContinentId;
  color: string;
  stroke: string;
  pinX: number;
  pinY: number;
  emoji: string;
  name: LocalizedText;
}

export const CONTINENTS_META: Record<ContinentId, ContinentMeta> = {
  'north-america': { id: 'north-america', color: '#86EFAC', stroke: '#15803D', pinX: 118, pinY: 88, emoji: '🦅', name: L('North America', 'उत्तरी अमेरिका', 'উত্তৰ আমেৰিকা', 'উত্তর আমেরিকা') },
  'south-america': { id: 'south-america', color: '#FDE047', stroke: '#A16207', pinX: 168, pinY: 182, emoji: '🦜', name: L('South America', 'दक्षिणी अमेरिका', 'দক্ষিণ আমেৰিকা', 'দক্ষিণ আমেরিকা') },
  europe: { id: 'europe', color: '#C4B5FD', stroke: '#6D28D9', pinX: 274, pinY: 74, emoji: '🏰', name: L('Europe', 'यूरोप', 'ইউৰোপ', 'ইউরোপ') },
  africa: { id: 'africa', color: '#FDBA74', stroke: '#C2410C', pinX: 280, pinY: 152, emoji: '🦁', name: L('Africa', 'अफ़्रीका', 'আফ্ৰিকা', 'আফ্রিকা') },
  asia: { id: 'asia', color: '#FCA5A5', stroke: '#B91C1C', pinX: 392, pinY: 98, emoji: '🐘', name: L('Asia', 'एशिया', 'এছিয়া', 'এশিয়া') },
  australia: { id: 'australia', color: '#93C5FD', stroke: '#1D4ED8', pinX: 438, pinY: 194, emoji: '🦘', name: L('Australia', 'ऑस्ट्रेलिया', 'অষ্ট্ৰেলিয়া', 'অস্ট্রেলিয়া') },
  antarctica: { id: 'antarctica', color: '#E0F2FE', stroke: '#0369A1', pinX: 280, pinY: 256, emoji: '🐧', name: L('Antarctica', 'अंटार्कटिका', 'এন্টাৰ্কটিকা', 'অ্যান্টার্কটিকা') },
};

export interface WorldMapClueRound {
  id: string;
  clueEmoji: string;
  clue: LocalizedText;
  answer: ContinentId;
  funFact: LocalizedText;
}

export const WORLD_MAP_ROUNDS: Record<GameDifficulty, WorldMapClueRound[]> = {
  easy: [
    { id: 'wm-e1', clueEmoji: '🕌', clue: L('Which largest continent is home to India, the Taj Mahal, and Giant Pandas?', 'भारत, ताजमहल और विशाल पांडा किस सबसे बड़े महाद्वीप में हैं?', 'ভাৰত, তাজমহল আৰু পাণ্ডা কোনখন আটাইতকৈ ডাঙৰ মহাদেশত আছে?', 'ভারত, তাজমহল আর পান্ডা কোন সবচেয়ে বড় মহাদেশে আছে?'), answer: 'asia', funFact: L('Asia is the largest continent on Earth, home to Mount Everest and India!', 'एशिया पृथ्वी का सबसे बड़ा महाद्वीप है!', 'এছিয়া পৃথিৱীৰ আটাইতকৈ ডাঙৰ মহাদেশ!', 'এশিয়া পৃথিবীর সবচেয়ে বড় মহাদেশ!') },
    { id: 'wm-e2', clueEmoji: '🦘', clue: L('Where do bouncy kangaroos and sleepy koalas live?', 'उछलते कंगारू और प्यारे कोआला कहाँ रहते हैं?', 'জঁপিয়াই ফুৰা কেংগাৰু আৰু কোৱালা ক’ত থাকে?', 'লাফানো ক্যাঙারু আর কোয়ালা কোন মহাদেশে থাকে?'), answer: 'australia', funFact: L('Australia is both a country and an island continent!', 'ऑस्ट्रेलिया एक अनोखा द्वीप महाद्वीप है!', 'অষ্ট্ৰেলিয়া এখন দ্বীপ মহাদেশ!', 'অস্ট্রেলিয়া একটি দ্বীপ মহাদেশ!') },
    { id: 'wm-e3', clueEmoji: '🐧', clue: L('Which snowy white continent at the bottom of the map is home to penguins?', 'मानचित्र के सबसे नीचे बर्फीले महाद्वीप में कौन-से पेंगुइन रहते हैं?', 'মানচিত্ৰৰ একেবাৰে তলত থকা বৰফেৰে ঢকা মহাদেশখন কোনখন?', 'মানচিত্রের একদম নিচে বরফে ঢাকা কোন মহাদেশে পেঙ্গুইন থাকে?'), answer: 'antarctica', funFact: L('Antarctica is the coldest, windiest, and iciest continent on Earth!', 'अंटार्कटिका पृथ्वी का सबसे ठंडा और बर्फीला महाद्वीप है!', 'এন্টাৰ্কটিকা পৃথিৱীৰ আটাইতকৈ ঠাণ্ডা মহাদেশ!', 'অ্যান্টার্কটিকা পৃথিবীর সবচেয়ে শীতল ও বরফঢাকা মহাদেশ!') },
    { id: 'wm-e4', clueEmoji: '🦒', clue: L('Where do tall giraffes, lions, and the Great Pyramids of Egypt live?', 'ऊँचे जिराफ़, शेर और मिस्र के पिरामिड किस महाद्वीप में हैं?', 'ওখ জিৰাফ, সিংহ আৰু ইজিপ্তৰ পিৰামিড কোনখন মহাদেশত আছে?', 'লম্বা জিরাফ, সিংহ আর মিশরের পিরামিড কোন মহাদেশে আছে?'), answer: 'africa', funFact: L('Africa has the world’s largest hot desert (Sahara) and sunny savannas!', 'अफ़्रीका में दुनिया का सबसे बड़ा सहारा रेगिस्तान है!', 'আফ্ৰিকাত পৃথিৱীৰ আটাইতকৈ ডাঙৰ ছাহাৰা মৰুভূমি আছে!', 'আফ্রিকায় পৃথিবীর সবচেয়ে বড় সাহারা মরুভূমি আছে!') },
    { id: 'wm-e5', clueEmoji: '🗼', clue: L('Where can you visit the Eiffel Tower in Paris and ancient fairy-tale castles?', 'पेरिस का एफिल टॉवर और सुंदर किले किस महाद्वीप में हैं?', 'পেৰিছৰ আইফেল টাৱাৰ আৰু ধুনীয়া দুৰ্গবোৰ কোনখন মহাদেশত আছে?', 'প্যারিসের আইফেল টাওয়ার আর রূপকথার দুর্গ কোন মহাদেশে আছে?'), answer: 'europe', funFact: L('Europe is filled with historic cities, snowy Alps, and many languages!', 'यूरोप में कई सुंदर शहर, पहाड़ और भाषाएँ हैं!', 'ইউৰোপত বহুতো ঐতিহাসিক চহৰ আৰু ভাষা আছে!', 'ইউরোপে অনেক ঐতিহাসিক শহর ও ভাষা রয়েছে!') },
  ],
  medium: [
    { id: 'wm-m1', clueEmoji: '🦜', clue: L('Where grows the mighty Amazon Rainforest full of colourful parrots?', 'रंगीन तोतों वाला विशाल अमेज़न वर्षावन किस महाद्वीप में है?', 'ৰঙীন ভাটৌ থকা বিশাল আমাজন অৰণ্য কোনখন মহাদেশত আছে?', 'রঙিন টিয়া পাখির বিশাল অ্যামাজন অরণ্য কোন মহাদেশে?'), answer: 'south-america', funFact: L('The Amazon Rainforest in South America is called the lungs of our planet!', 'दक्षिणी अमेरिका का अमेज़न वन पृथ्वी को बहुत ऑक्सीजन देता है!', 'দক্ষিণ আমেৰিকাৰ আমাজন অৰণ্যই পৃথিৱীক বহু অক্সিজেন দিয়ে!', 'দক্ষিণ আমেরিকার অ্যামাজন অরণ্যকে পৃথিবীর ফুসফুস বলা হয়!') },
    { id: 'wm-m2', clueEmoji: '🗽', clue: L('Where stand the Statue of Liberty, Niagara Falls, and maple leaf forests?', 'स्टैच्यू ऑफ़ लिबर्टी और नियाग्रा जलप्रपात किस महाद्वीप में हैं?', 'ষ্টেচু অৱ লিবাৰ্টি আৰু নায়াগ্ৰা জলপ্ৰপাত কোনখন মহাদেশত আছে?', 'স্ট্যাচু অব লিবার্টি আর নায়াগ্রা জলপ্রপাত কোন মহাদেশে?'), answer: 'north-america', funFact: L('North America includes Canada, the United States, and Mexico!', 'उत्तरी अमेरिका में कनाडा, अमेरिका और मेक्सिको शामिल हैं!', 'উত্তৰ আমেৰিকাত কানাডা, আমেৰিকা আৰু মেক্সিকো আছে!', 'উত্তর আমেরিকায় কানাডা, যুক্তরাষ্ট্র ও মেক্সিকো রয়েছে!') },
    { id: 'wm-m3', clueEmoji: '🦏', clue: L('Where live the Brahmaputra River, Sundarbans, and Kaziranga rhinos?', 'ब्रह्मपुत्र नदी, सुंदरबन और काज़ीरंगा किस महाद्वीप में हैं?', 'ব্ৰহ্মপুত্ৰ নদী, সুন্দৰবন আৰু কাজিৰঙা কোনখন মহাদেশত আছে?', 'ব্রহ্মপুত্র নদ, সুন্দরবন আর কাজিরাঙা কোন মহাদেশে?'), answer: 'asia', funFact: L('India, Assam, and West Bengal shine brightly in southern Asia!', 'भारत, असम और बंगाल दक्षिणी एशिया के गौरव हैं!', 'ভাৰত, অসম আৰু পশ্চিম বংগ দক্ষিণ এছিয়াত অৱস্থিত!', 'ভারত, অসম ও পশ্চিমবঙ্গ দক্ষিণ এশিয়ায় অবস্থিত!') },
    { id: 'wm-m4', clueEmoji: '🪸', clue: L('Which continent sits next to the glowing Great Barrier Coral Reef?', 'महान कोरल रीफ़ किस महाद्वीप के पास समुद्र में है?', 'গ্ৰেট বেৰিয়াৰ ৰীফ কোনখন মহাদেশৰ কাষত আছে?', 'গ্রেট ব্যারিয়ার রিফ কোন মহাদেশের পাশে অবস্থিত?'), answer: 'australia', funFact: L('The Great Barrier Reef off Australia is visible even from space!', 'ऑस्ट्रेलिया की ग्रेट बैरियर रीफ़ अंतरिक्ष से भी दिखाई देती है!', 'অষ্ট্ৰেলিয়াৰ প্ৰবাল প্ৰাচীৰ মহাকাশৰ পৰাও দেখা যায়!', 'অস্ট্রেলিয়ার গ্রেট ব্যারিয়ার রিফ মহাকাশ থেকেও দেখা যায়!') },
    { id: 'wm-m5', clueEmoji: '🐪', clue: L('Where flows the long River Nile beside the sunny Sahara Desert?', 'लंबी नील नदी और सहारा रेगिस्तान किस महाद्वीप में हैं?', 'নীল নদী আৰু ছাহাৰা মৰুভূমি কোনখন মহাদেশত আছে?', 'দীর্ঘ নীল নদ আর সাহারা মরুভূমি কোন মহাদেশে আছে?'), answer: 'africa', funFact: L('The River Nile winds north across Africa into the sea!', 'नील नदी अफ़्रीका की सबसे लंबी नदियों में से एक है!', 'নীল নদী আফ্ৰিকাৰ এখন বিশাল নদী!', 'নীল নদ আফ্রিকার বিশাল ও ঐতিহাসিক নদী!') },
    { id: 'wm-m6', clueEmoji: '🍝', clue: L('Where are Italy, Greece, and the snowy Swiss Alps located?', 'इटली, ग्रीस और बर्फीले आल्प्स पर्वत किस महाद्वीप में हैं?', 'ইটালী, গ্ৰীচ আৰু আল্পছ পৰ্বত কোনখন মহাদেশত আছে?', 'ইতালি, গ্রিস আর বরফঢাকা আল্পস পর্বত কোন মহাদেশে?'), answer: 'europe', funFact: L('Europe has over 40 countries connected by scenic trains!', 'यूरोप में 40 से अधिक देश सुंदर ट्रेनों से जुड़े हैं!', 'ইউৰোপত ৪০খনতকৈ অধিক দেশ আছে!', 'ইউরোপে ৪০টিরও বেশি দেশ রয়েছে!') },
  ],
  hard: [
    { id: 'wm-h1', clueEmoji: '🏔️', clue: L('Which continent holds the Andes Mountains and the ancient city of Machu Picchu?', 'एंडीज़ पर्वत और माचू पिचू किस महाद्वीप में स्थित हैं?', 'এণ্ডিজ পৰ্বতমালা আৰু মাচু পিচু কোনখন মহাদেশত আছে?', 'আন্দিজ পর্বতমালা আর মাচু পিচু কোন মহাদেশে অবস্থিত?'), answer: 'south-america', funFact: L('The Andes is the longest mountain range on land, stretching down South America!', 'एंडीज़ दक्षिणी अमेरिका की सबसे लंबी पर्वत श्रृंखला है!', 'এণ্ডিজ দক্ষিণ আমেৰিকাৰ দীঘল পৰ্বতমালা!', 'আন্দিজ দক্ষিণ আমেরিকার দীর্ঘতম পর্বতমালা!') },
    { id: 'wm-h2', clueEmoji: '⛰️', clue: L('Which continent is home to Mount Everest, the tallest mountain on Earth?', 'पृथ्वी का सबसे ऊँचा पर्वत माउंट एवरेस्ट किस महाद्वीप में है?', 'পৃথিৱীৰ সৰ্বোচ্চ শৃংগ মাউণ্ট এভাৰেষ্ট কোনখন মহাদেশত আছে?', 'পৃথিবীর সর্বোচ্চ শৃঙ্গ মাউন্ট এভারেস্ট কোন মহাদেশে?'), answer: 'asia', funFact: L('Mount Everest rises 8,849 metres high in the Himalayas of Asia!', 'माउंट एवरेस्ट एशिया के हिमालय में 8,849 मीटर ऊँचा है!', 'মাউণ্ট এভাৰেষ্ট এছিয়াৰ হিমালয়ত অৱস্থিত!', 'মাউন্ট এভারেস্ট এশিয়ার হিমালয়ে অবস্থিত!') },
    { id: 'wm-h3', clueEmoji: '🔭', clue: L('On which continent do scientists from many nations live together to study ice and stars?', 'किस महाद्वीप में दुनिया भर के वैज्ञानिक बर्फ़ और तारों का अध्ययन करते हैं?', 'কোনখন মহাদেশত বিশ্বৰ বিজ্ঞানীসকলে বৰফ আৰু আকাশৰ গৱেষণা কৰে?', 'কোন মহাদেশে বিশ্বের বিজ্ঞানীরা বরফ ও আকাশ নিয়ে গবেষণা করেন?'), answer: 'antarctica', funFact: L('Antarctica is a peaceful science continent shared by the whole world!', 'अंटार्कटिका विज्ञान और शांति के लिए समर्पित महाद्वीप है!', 'এন্টাৰ্কটিকা বিজ্ঞান আৰু শান্তিৰ বাবে সংৰক্ষিত মহাদেশ!', 'অ্যান্টার্কটিকা শান্তি ও বিজ্ঞান গবেষণার মহাদেশ!') },
    { id: 'wm-h4', clueEmoji: '🦬', clue: L('Which continent contains the Grand Canyon and the huge Great Lakes?', 'ग्रैंड कैन्यन और पाँच महान झीलें किस महाद्वीप में हैं?', 'গ্ৰেণ্ড কেনিয়ন আৰু বিশাল হ্ৰদসমূহ কোনখন মহাদেশত আছে?', 'গ্র্যান্ড ক্যানিয়ন আর গ্রেট লেকস কোন মহাদেশে অবস্থিত?'), answer: 'north-america', funFact: L('The five Great Lakes in North America hold a huge share of Earth’s fresh water!', 'उत्तरी अमेरिका की महान झीलें मीठे पानी का विशाल भंडार हैं!', 'উত্তৰ আমেৰিকাৰ হ্ৰদসমূহত বিশাল মিঠা পানী আছে!', 'উত্তর আমেরিকার গ্রেট লেকস মিষ্টি জলের বিশাল ভাণ্ডার!') },
    { id: 'wm-h5', clueEmoji: '🌋', clue: L('Which continent has Mount Kilimanjaro rising above warm savannah plains?', 'माउंट किलिमंजारो किस महाद्वीप का सबसे ऊँचा पर्वत है?', 'মাউণ্ট কিলিমাঞ্জাৰ’ কোনখন মহাদেশৰ সৰ্বোচ্চ পৰ্বত?', 'মাউন্ট কিলিমাঞ্জারো কোন মহাদেশের সর্বোচ্চ পর্বত?'), answer: 'africa', funFact: L('Mount Kilimanjaro in Tanzania is Africa’s highest mountain, capped with snow!', 'किलिमंजारो अफ़्रीका का सबसे ऊँचा पर्वत है!', 'কিলিমাঞ্জাৰ’ আফ্ৰিকাৰ সৰ্বোচ্চ শৃংগ!', 'কিলিমাঞ্জারো আফ্রিকার সর্বোচ্চ পর্বত!') },
    { id: 'wm-h6', clueEmoji: '🎻', clue: L('Where does the River Danube flow through ten different countries?', 'डैन्यूब नदी किस महाद्वीप के दस देशों से होकर बहती है?', 'ডানিয়ুব নদী কোনখন মহাদেশৰ দহখন দেশৰ মাজেৰে বৈ গৈছে?', 'দানিউব নদী কোন মহাদেশের দশটি দেশের মধ্য দিয়ে বয়ে গেছে?'), answer: 'europe', funFact: L('The Danube flows across more countries than any other river on Earth!', 'यूरोप की डैन्यूब नदी दस देशों से होकर बहती है!', 'ইউৰোপৰ ডানিয়ুব নদী দহখন দেশৰ মাজেৰে বয়!', 'ইউরোপের দানিউব নদী দশটি দেশের মধ্য দিয়ে প্রবাহিত!') },
  ],
};

// =========================================================================
// GAME 107: RAINBOW LOGIC MASTER (Puzzles & Logic + Shapes, Colours & Patterns)
// =========================================================================
export type RainbowGemId = 'red' | 'yellow' | 'blue' | 'green';

export interface RainbowGemMeta {
  id: RainbowGemId;
  hex: string;
  emoji: string;
  label: LocalizedText;
}

export const RAINBOW_GEMS: Record<RainbowGemId, RainbowGemMeta> = {
  red: { id: 'red', hex: '#FB7185', emoji: '🔴', label: L('Ruby Red', 'लाल', 'ৰঙা', 'লাল') },
  yellow: { id: 'yellow', hex: '#FACC15', emoji: '🟡', label: L('Sunny Yellow', 'पीला', 'হালধীয়া', 'হলুদ') },
  blue: { id: 'blue', hex: '#38BDF8', emoji: '🔵', label: L('Sky Blue', 'नीला', 'নীলা', 'নীল') },
  green: { id: 'green', hex: '#34D399', emoji: '🟢', label: L('Mint Green', 'हरा', 'সেউজীয়া', 'সবুজ') },
};

export interface RainbowLogicClue {
  id: string;
  text: LocalizedText;
  check: (slots: (RainbowGemId | null)[]) => boolean;
}

export interface RainbowLogicPuzzle {
  id: string;
  title: LocalizedText;
  slotCount: number; // 3 for easy, 4 for medium, 9 (3x3 Latin grid) for hard
  gridCols: number; // 3, 4, or 3
  palette: RainbowGemId[];
  lockedSlots: Record<number, RainbowGemId>;
  clues: RainbowLogicClue[];
  sampleSolution: RainbowGemId[];
}

const isLatinRowValid = (slots: (RainbowGemId | null)[], row: number): boolean => {
  const vals = [slots[row * 3], slots[row * 3 + 1], slots[row * 3 + 2]];
  return vals.every(Boolean) && new Set(vals).size === 3;
};

const isLatinColValid = (slots: (RainbowGemId | null)[], col: number): boolean => {
  const vals = [slots[col], slots[col + 3], slots[col + 6]];
  return vals.every(Boolean) && new Set(vals).size === 3;
};

export const RAINBOW_LOGIC_PUZZLES: Record<GameDifficulty, RainbowLogicPuzzle[]> = {
  easy: [
    {
      id: 'rl-e1',
      title: L('3-Gem Rainbow Bridge', '3 रंगों का इंद्रधनुष पुल', '৩ ৰঙৰ ৰামধেনু দলং', '৩ রঙের রামধনু সেতু'),
      slotCount: 3,
      gridCols: 3,
      palette: ['red', 'yellow', 'blue'],
      lockedSlots: {},
      clues: [
        { id: 'c1', text: L('Use Red, Yellow, and Blue once each', 'लाल, पीला और नीला एक-एक बार रखें', 'ৰঙা, হালধীয়া আৰু নীলা এবাৰকৈ থওক', 'লাল, হলুদ ও নীল একবার করে বসাও'), check: (s) => s.every(Boolean) && new Set(s).size === 3 },
        { id: 'c2', text: L('Ruby Red goes in Slot 1', 'लाल रत्न खाने 1 में रखें', 'ৰঙা ৰত্ন ১ নং ঘৰত থওক', 'লাল রত্ন ১ নং ঘরে বসাও'), check: (s) => s[0] === 'red' },
        { id: 'c3', text: L('Sky Blue goes at the end (Slot 3)', 'नीला रत्न आख़िरी खाने 3 में रखें', 'নীলা ৰত্ন ৩ নং ঘৰত থওক', 'নীল রত্ন একদম শেষে (৩ নং ঘরে) বসাও'), check: (s) => s[2] === 'blue' },
      ],
      sampleSolution: ['red', 'yellow', 'blue'],
    },
    {
      id: 'rl-e2',
      title: L('Sunny Middle Arch', 'पीला बीच वाला मेहराब', 'মাজৰ হালধীয়া ধনু', 'মাঝের হলুদ তোরণ'),
      slotCount: 3,
      gridCols: 3,
      palette: ['red', 'yellow', 'blue'],
      lockedSlots: {},
      clues: [
        { id: 'c1', text: L('Use Red, Yellow, and Blue once each', 'लाल, पीला और नीला एक-एक बार रखें', 'ৰঙা, হালধীয়া আৰু নীলা এবাৰকৈ থওক', 'লাল, হলুদ ও নীল একবার করে বসাও'), check: (s) => s.every(Boolean) && new Set(s).size === 3 },
        { id: 'c2', text: L('Sky Blue is in Slot 1', 'नीला रत्न खाने 1 में है', 'নীলা ৰত্ন ১ নং ঘৰত আছে', 'নীল রত্ন ১ নং ঘরে আছে'), check: (s) => s[0] === 'blue' },
        { id: 'c3', text: L('Sunny Yellow is in the middle (Slot 2)', 'पीला रत्न बीच में (खाने 2) में है', 'হালধীয়া ৰত্ন মাজত (২ নং ঘৰত) আছে', 'হলুদ রত্ন মাঝখানে (২ নং ঘরে) আছে'), check: (s) => s[1] === 'yellow' },
      ],
      sampleSolution: ['blue', 'yellow', 'red'],
    },
    {
      id: 'rl-e3',
      title: L('Garden Trio Logic', 'बगीचा तीन-रंग तर्क', 'বাগিচাৰ ৩-ৰঙৰ যুক্তি', 'বাগানের ৩ রঙের যুক্তি'),
      slotCount: 3,
      gridCols: 3,
      palette: ['yellow', 'blue', 'green'],
      lockedSlots: {},
      clues: [
        { id: 'c1', text: L('Use Yellow, Blue, and Green once each', 'पीला, नीला और हरा एक-एक बार रखें', 'হালধীয়া, নীলা আৰু সেউজীয়া এবাৰকৈ থওক', 'হলুদ, নীল ও সবুজ একবার করে বসাও'), check: (s) => s.every(Boolean) && new Set(s).size === 3 },
        { id: 'c2', text: L('Mint Green is NOT in Slot 1 or Slot 2', 'हरा रत्न खाने 1 या 2 में नहीं है', 'সেউজীয়া ১ বা ২ নং ঘৰত নহয়', 'সবুজ ১ বা ২ নং ঘরে নেই'), check: (s) => s[2] === 'green' },
        { id: 'c3', text: L('Sunny Yellow comes before Sky Blue', 'पीला रत्न नीले से पहले आता है', 'হালধীয়া নীলাৰ আগত আহে', 'হলুদ নীলের আগে বসে'), check: (s) => s[0] === 'yellow' && s[1] === 'blue' },
      ],
      sampleSolution: ['yellow', 'blue', 'green'],
    },
  ],
  medium: [
    {
      id: 'rl-m1',
      title: L('4-Gem Rainbow Parade', '4 रंगों की इंद्रधनुष कतार', '৪ ৰঙৰ ৰামধেনু শাৰী', '৪ রঙের রামধনু সারি'),
      slotCount: 4,
      gridCols: 4,
      palette: ['red', 'yellow', 'blue', 'green'],
      lockedSlots: { 0: 'red' },
      clues: [
        { id: 'c1', text: L('Use all 4 rainbow colours once each', 'सभी 4 रंग एक-एक बार रखें', 'চাৰিওটা ৰং এবাৰকৈ থওক', 'চারটি রংই একবার করে বসাও'), check: (s) => s.every(Boolean) && new Set(s).size === 4 },
        { id: 'c2', text: L('Mint Green goes in the last slot (Slot 4)', 'हरा रत्न आख़िरी खाने 4 में रखें', 'সেউজীয়া একেবাৰে শেষত (৪ নং ঘৰত) থওক', 'সবুজ একদম শেষে (৪ নং ঘরে) বসাও'), check: (s) => s[3] === 'green' },
        { id: 'c3', text: L('Sunny Yellow sits right next to Ruby Red', 'पीला रत्न लाल के ठीक बगल में है', 'হালধীয়া ৰঙাৰ ঠিক কাষত আছে', 'হলুদ লালের ঠিক পাশেই বসে'), check: (s) => s[1] === 'yellow' },
      ],
      sampleSolution: ['red', 'yellow', 'blue', 'green'],
    },
    {
      id: 'rl-m2',
      title: L('Rainbow Neighbour Clue', 'पड़ोसी रंग पहेली', 'চুবুৰীয়া ৰঙৰ সাঁথৰ', 'পাশের ঘরের রঙের ধাঁধা'),
      slotCount: 4,
      gridCols: 4,
      palette: ['red', 'yellow', 'blue', 'green'],
      lockedSlots: { 3: 'blue' },
      clues: [
        { id: 'c1', text: L('Use all 4 rainbow colours once each', 'सभी 4 रंग एक-एक बार रखें', 'চাৰিওটা ৰং এবাৰকৈ থওক', 'চারটি রংই একবার করে বসাও'), check: (s) => s.every(Boolean) && new Set(s).size === 4 },
        { id: 'c2', text: L('Mint Green is in Slot 1', 'हरा रत्न खाने 1 में है', 'সেউজীয়া ১ নং ঘৰত আছে', 'সবুজ ১ নং ঘরে আছে'), check: (s) => s[0] === 'green' },
        { id: 'c3', text: L('Ruby Red is between Green and Yellow', 'लाल रत्न हरे और पीले के बीच में है', 'ৰঙা ৰত্ন সেউজীয়া আৰু হালধীয়াৰ মাজত আছে', 'লাল রত্ন সবুজ ও হলুদের মাঝখানে আছে'), check: (s) => s[0] === 'green' && s[1] === 'red' && s[2] === 'yellow' },
      ],
      sampleSolution: ['green', 'red', 'yellow', 'blue'],
    },
    {
      id: 'rl-m3',
      title: L('Starry Crown Order', 'तारा मुकुट क्रम', 'তৰা মুকুট ক্ৰম', 'তারার মুকুট ক্রম'),
      slotCount: 4,
      gridCols: 4,
      palette: ['red', 'yellow', 'blue', 'green'],
      lockedSlots: { 1: 'blue' },
      clues: [
        { id: 'c1', text: L('Use all 4 rainbow colours once each', 'सभी 4 रंग एक-एक बार रखें', 'চাৰিওটা ৰং এবাৰকৈ থওক', 'চারটি রংই একবার করে বসাও'), check: (s) => s.every(Boolean) && new Set(s).size === 4 },
        { id: 'c2', text: L('Sunny Yellow is in Slot 1 (left of Blue)', 'पीला रत्न खाने 1 में (नीले के बाएँ) है', 'হালধীয়া ১ নং ঘৰত আছে', 'হলুদ ১ নং ঘরে (নীলের বাঁয়ে) আছে'), check: (s) => s[0] === 'yellow' },
        { id: 'c3', text: L('Ruby Red is NOT in the last slot', 'लाल रत्न आख़िरी खाने में नहीं है', 'ৰঙা শেষৰ ঘৰত নহয়', 'লাল শেষের ঘরে নেই'), check: (s) => s[2] === 'red' && s[3] === 'green' },
      ],
      sampleSolution: ['yellow', 'blue', 'red', 'green'],
    },
  ],
  hard: [
    {
      id: 'rl-h1',
      title: L('3×3 Rainbow Quilt Grid 1', '3×3 इंद्रधनुष ग्रिड 1', '৩×৩ ৰামধেনু গ্ৰিড ১', '৩×৩ রামধনু গ্রিড ১'),
      slotCount: 9,
      gridCols: 3,
      palette: ['red', 'yellow', 'blue'],
      lockedSlots: { 0: 'red', 1: 'yellow', 4: 'blue', 8: 'yellow' },
      clues: [
        { id: 'c1', text: L('Row 1 has Red, Yellow & Blue once each', 'पंक्ति 1 में तीनों रंग एक-एक बार हों', 'প্ৰথম শাৰীত তিনিওটা ৰং এবাৰকৈ থাকক', '১ম সারিতে তিনটি রং একবার করে থাকুক'), check: (s) => isLatinRowValid(s, 0) },
        { id: 'c2', text: L('Row 2 & Row 3 each have all 3 colours', 'पंक्ति 2 और 3 में भी तीनों रंग हों', '২য় আৰু ৩য় শাৰীতো তিনিওটা ৰং থাকক', '২য় ও ৩য় সারিতেও তিনটি রং থাকুক'), check: (s) => isLatinRowValid(s, 1) && isLatinRowValid(s, 2) },
        { id: 'c3', text: L('Every column also has Red, Yellow & Blue once', 'हर स्तंभ में भी तीनों रंग एक-एक बार हों', 'প্ৰতিটো স্তম্ভতো তিনিওটা ৰং এবাৰকৈ থাকক', 'প্রতিটি কলামেও তিনটি রং একবার করে থাকুক'), check: (s) => isLatinColValid(s, 0) && isLatinColValid(s, 1) && isLatinColValid(s, 2) },
      ],
      sampleSolution: ['red', 'yellow', 'blue', 'yellow', 'blue', 'red', 'blue', 'red', 'yellow'],
    },
    {
      id: 'rl-h2',
      title: L('3×3 Rainbow Quilt Grid 2', '3×3 इंद्रधनुष ग्रिड 2', '৩×৩ ৰামধেনু গ্ৰিড ২', '৩×৩ রামধনু গ্রিড ২'),
      slotCount: 9,
      gridCols: 3,
      palette: ['red', 'green', 'blue'],
      lockedSlots: { 0: 'blue', 2: 'green', 3: 'green', 8: 'blue' },
      clues: [
        { id: 'c1', text: L('Row 1 has Red, Green & Blue once each', 'पंक्ति 1 में लाल, हरा व नीला एक-एक बार हों', 'প্ৰথম শাৰীত ৰঙা, সেউজীয়া আৰু নীলা এবাৰকৈ থাকক', '১ম সারিতে লাল, সবুজ ও নীল একবার করে থাকুক'), check: (s) => isLatinRowValid(s, 0) },
        { id: 'c2', text: L('Row 2 & Row 3 each have all 3 colours', 'पंक्ति 2 और 3 में भी तीनों रंग हों', '২য় আৰু ৩য় শাৰীতো তিনিওটা ৰং থাকক', '২য় ও ৩য় সারিতেও তিনটি রং থাকুক'), check: (s) => isLatinRowValid(s, 1) && isLatinRowValid(s, 2) },
        { id: 'c3', text: L('Every column also has all 3 colours once', 'हर स्तंभ में भी तीनों रंग एक-एक बार हों', 'প্ৰতিটো স্তম্ভতো তিনিওটা ৰং এবাৰকৈ থাকক', 'প্রতিটি কলামেও তিনটি রং একবার করে থাকুক'), check: (s) => isLatinColValid(s, 0) && isLatinColValid(s, 1) && isLatinColValid(s, 2) },
      ],
      sampleSolution: ['blue', 'red', 'green', 'green', 'blue', 'red', 'red', 'green', 'blue'],
    },
    {
      id: 'rl-h3',
      title: L('3×3 Rainbow Quilt Grid 3', '3×3 इंद्रधनुष ग्रिड 3', '৩×৩ ৰামধেনু গ্ৰিড ৩', '৩×৩ রামধনু গ্রিড ৩'),
      slotCount: 9,
      gridCols: 3,
      palette: ['yellow', 'green', 'blue'],
      lockedSlots: { 1: 'green', 3: 'green', 4: 'yellow', 6: 'yellow' },
      clues: [
        { id: 'c1', text: L('Row 1 has Yellow, Green & Blue once each', 'पंक्ति 1 में पीला, हरा व नीला एक-एक बार हों', 'প্ৰথম শাৰীত হালধীয়া, সেউজীয়া আৰু নীলা এবাৰকৈ থাকক', '১ম সারিতে হলুদ, সবুজ ও নীল একবার করে থাকুক'), check: (s) => isLatinRowValid(s, 0) },
        { id: 'c2', text: L('Row 2 & Row 3 each have all 3 colours', 'पंक्ति 2 और 3 में भी तीनों रंग हों', '২য় আৰু ৩য় শাৰীতো তিনিওটা ৰং থাকক', '২য় ও ৩য় সারিতেও তিনটি রং থাকুক'), check: (s) => isLatinRowValid(s, 1) && isLatinRowValid(s, 2) },
        { id: 'c3', text: L('Every column also has all 3 colours once', 'हर स्तंभ में भी तीनों रंग एक-एक बार हों', 'প্ৰতিটো স্তম্ভতো তিনিওটা ৰং এবাৰকৈ থাকক', 'প্রতিটি কলামেও তিনটি রং একবার করে থাকুক'), check: (s) => isLatinColValid(s, 0) && isLatinColValid(s, 1) && isLatinColValid(s, 2) },
      ],
      sampleSolution: ['blue', 'green', 'yellow', 'green', 'yellow', 'blue', 'yellow', 'blue', 'green'],
    },
  ],
};

export function evaluateRainbowBoard(
  puzzle: RainbowLogicPuzzle,
  slots: (RainbowGemId | null)[]
): { passedIds: string[]; isComplete: boolean } {
  const passedIds = puzzle.clues.filter((c) => c.check(slots)).map((c) => c.id);
  const allFilled = slots.length === puzzle.slotCount && slots.every(Boolean);
  return {
    passedIds,
    isComplete: allFilled && passedIds.length === puzzle.clues.length,
  };
}
