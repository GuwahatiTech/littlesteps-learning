import {
  AgeBand,
  CategoryId,
  FunActivity50Id,
  Language,
  LearningCentreId,
  LocalizedText,
} from '../types/learning';
import type { ActivityCatalogItem } from './activitiesCatalog';

export type FunActivityEngineKind =
  | 'discover'
  | 'builder'
  | 'riddle'
  | 'play'
  | 'language-fun';

export interface FunDiscoverItem {
  id: string;
  emoji: string;
  label: LocalizedText;
  fact: LocalizedText;
  soundCue?: string;
}

export interface FunDiscoverBoard {
  id: FunDiscoverBoardId;
  bgClass: string;
  items: FunDiscoverItem[];
}

export type FunDiscoverBoardId =
  | 'fun-dinosaur-park'
  | 'fun-space-rockets'
  | 'fun-bugs-butterflies'
  | 'fun-sweet-fruits'
  | 'fun-crunchy-veggies'
  | 'fun-yummy-snacks'
  | 'fun-baby-animals'
  | 'fun-ocean-wonders'
  | 'fun-fairy-castles'
  | 'fun-helper-vehicles'
  | 'fun-animal-tracks'
  | 'fun-world-landmarks'
  | 'fun-cozy-home'
  | 'fun-playground-fun';

export type FunBuilderId =
  | 'fun-build-snowman'
  | 'fun-decorate-cake'
  | 'fun-grow-sunflower'
  | 'fun-pack-schoolbag'
  | 'fun-weather-dressup'
  | 'fun-fruit-salad'
  | 'fun-feed-pets'
  | 'fun-tidy-toyroom'
  | 'fun-friendly-monster'
  | 'fun-dream-treehouse';

export interface FunBuilderPiece {
  id: string;
  emoji: string;
  label: LocalizedText;
  cheer: LocalizedText;
}

export interface FunBuilderSpec {
  id: FunBuilderId;
  stageBg: string;
  baseEmoji: string;
  stageLabel: LocalizedText;
  goalCount: number;
  pieces: FunBuilderPiece[];
  finishBanner: LocalizedText;
}

export type FunRiddleId =
  | 'fun-animal-riddles'
  | 'fun-fruit-riddles'
  | 'fun-sky-riddles'
  | 'fun-home-riddles'
  | 'fun-helper-riddles'
  | 'fun-story-riddles'
  | 'fun-silly-rhymes'
  | 'fun-sound-detective'
  | 'fun-day-or-night'
  | 'fun-big-or-small';

export interface FunRiddleQuestion {
  clue: LocalizedText;
  hint: LocalizedText;
  options: { emoji: string; label: LocalizedText }[];
  correctIndex: number;
}

export type FunPlayId =
  | 'fun-bubble-pop-count'
  | 'fun-balloon-rainbow-pop'
  | 'fun-simon-happy-moves'
  | 'fun-animal-yoga'
  | 'fun-mood-story'
  | 'fun-treasure-steps'
  | 'fun-mirror-symmetry'
  | 'fun-star-catcher';

export interface FunMoveCard {
  id: string;
  emoji: string;
  title: LocalizedText;
  action: LocalizedText;
}

export type FunLanguagePackId =
  | 'fun-bengali-numbers'
  | 'fun-bengali-two-letter-words'
  | 'fun-magic-polite-words'
  | 'fun-days-of-week'
  | 'fun-months-seasons'
  | 'fun-body-action-song'
  | 'fun-opposites-flip'
  | 'fun-fun-chants';

export interface FunLanguageCard {
  id: string;
  emoji: string;
  primary: string;
  speakLang: Language;
  sublabel: LocalizedText;
  backDetail: LocalizedText;
}

export interface FunLanguagePackSpec {
  id: FunLanguagePackId;
  accentBg: string;
  cards: FunLanguageCard[];
}

// Helper for concise localized text
const L = (en: string, hi: string, as: string, bn: string): LocalizedText => ({
  en,
  hi,
  as,
  bn,
});

const AGE_4_6 = L('Ages 4–6', '4–6 वर्ष', '৪–৬ বছৰ', '৪–৬ বছর');
const AGE_4_7 = L('Ages 4–7', '4–7 वर्ष', '৪–৭ বছৰ', '৪–৭ বছর');
const AGE_4_8 = L('Ages 4–8', '4–8 वर्ष', '৪–৮ বছৰ', '৪–৮ বছর');
const AGE_5_8 = L('Ages 5–8', '5–8 वर्ष', '৫–৮ বছৰ', '৫–৮ বছর');

const CAT_FUN = L('Fun Activity', 'मज़ेदार गतिविधि', 'মজাৰ কাৰ্যকলাপ', 'মজার অ্যাক্টিভিটি');
const CAT_CREATIVE = L('Creative Play', 'रचनात्मक खेल', 'সৃজনশীল খেল', 'সৃজনশীল খেলা');
const CAT_RIDDLE = L('Fun Riddles', 'मज़ेदार पहेलियाँ', 'মজাৰ সাঁথৰ', 'মজার ধাঁধা');
const CAT_ACTIVE = L('Play & Move', 'खेल और हलचल', 'খেল আৰু চঞ্চলতা', 'খেলা ও নড়াচড়া');
const CAT_BENGALI = L('Bengali Fun', 'बांग्ला मज़ा', 'বাংলা মজা', 'বাংলা মজার শেখা');

// =========================================================================
// 1. 14 FUN TAP-TO-DISCOVER PICTURE BOARDS
// =========================================================================
export const FUN_DISCOVER_BOARDS: Record<FunDiscoverBoardId, FunDiscoverBoard> = {
  'fun-dinosaur-park': {
    id: 'fun-dinosaur-park',
    bgClass: 'bg-emerald-50',
    items: [
      { id: 'trex', emoji: '🦖', label: L('T-Rex', 'टी-रेक्स', 'টি-ৰেক্স', 'টি-রেক্স'), fact: L('A giant dinosaur with tiny arms and a mighty roar!', 'छोटे हाथों और तेज़ दहाड़ वाला विशाल डायनासोर!', 'সৰু হাত আৰু ডাঙৰ গৰ্জন থকা বিশাল ডাইনোচৰ!', 'ছোট্ট হাত আর দারুণ গর্জনওয়ালা বিশাল ডাইনোসর!') },
      { id: 'bronto', emoji: '🦕', label: L('Long-Neck Dino', 'लंबी गर्दन वाला डिनो', 'দীঘল ডিঙিৰ ডাইনো', 'লম্বা গলার ডাইনো'), fact: L('Loved munching leafy green treetops!', 'ऊँचे पेड़ों की हरी पत्तियाँ खाना पसंद करता था!', 'ওখ গছৰ সেউজীয়া পাত খাই ভাল পাইছিল!', 'উঁচু গাছের সবুজ পাতা খেতে খুব ভালোবাসত!') },
      { id: 'egg', emoji: '🥚', label: L('Dino Egg', 'डायनासोर का अंडा', 'ডাইনোচৰৰ কণী', 'ডাইনোসরের ডিম'), fact: L('Baby dinosaurs hatched out of big cosy nests!', 'नन्हे डायनासोर बड़े घोंसलों के अंडों से निकलते थे!', 'পোৱালি ডাইনোচৰ ডাঙৰ কণীৰ পৰা ওলাইছিল!', 'ছোট্ট ডাইনোসরের ছানারা ডিম ফুটে বের হতো!') },
      { id: 'volcano', emoji: '🌋', label: L('Smoky Volcano', 'ज्वालामुखी', 'আগ্নেয়গিৰি', 'আগ্নেয়গিরি'), fact: L('Ancient Earth had tall smoking mountains!', 'प्राचीन धरती पर ऊँचे धुएँ वाले पहाड़ थे!', 'প্ৰাচীন পৃথিৱীত ওখ ধোঁৱা ওলোৱা পাহাৰ আছিল!', 'অনেক আগে পৃথিবীতে এমন উঁচু ধোঁয়া-ওড়া পাহাড় ছিল!') },
      { id: 'fern', emoji: '🌿', label: L('Prehistoric Fern', 'प्राचीन फ़र्न', 'প্ৰাচীন ঢেকীয়া', 'প্রাচীন ফার্ন গাছ'), fact: L('Soft green ferns were a favourite dino snack!', 'हरी फ़र्न पत्तियाँ डायनासोर का पसंदीदा भोजन थीं!', 'সেউজীয়া ঢেকীয়া পাত ডাইনোচৰৰ প্ৰিয় খাদ্য আছিল!', 'সবুজ ফার্ন পাতা ছিল ডাইনোসরদের প্রিয় খাবার!') },
      { id: 'footprint', emoji: '🐾', label: L('Giant Footprint', 'बड़ा पदचिह्न', 'ডাঙৰ ভৰিৰ খোজ', 'বড় পায়ের ছাপ'), fact: L('Scientists study fossil footprints to learn how dinos walked!', 'वैज्ञानिक पदचिह्नों से जानते हैं कि डायनासोर कैसे चलते थे!', 'বিজ্ঞানীসকলে খোজ চাই ডাইনোচৰ কেনেকৈ খোজ কাঢ়িছিল জানে!', 'বিজ্ঞানীরা পায়ের ছাপ দেখে ডাইনোসরদের হাঁটা চেনেন!') },
    ],
  },
  'fun-space-rockets': {
    id: 'fun-space-rockets',
    bgClass: 'bg-indigo-50',
    items: [
      { id: 'rocket', emoji: '🚀', label: L('Space Rocket', 'अंतरिक्ष रॉकेट', 'মহাকাশ ৰকেট', 'মহাকাশ রকেট'), fact: L('Zooms past the clouds to visit the stars!', 'बादलों को पार करके तारों की सैर पर जाता है!', 'ডাৱৰ ভেদি তৰাৰ দেশলৈ উৰি যায়!', 'মেঘ ছাড়িয়ে তারার দেশে উড়ে যায়!') },
      { id: 'astronaut', emoji: '👩‍🚀', label: L('Astronaut', 'अंतरिक्ष यात्री', 'মহাকাশচাৰী', 'মহাকাশচারী'), fact: L('Wears a puffy white spacesuit and floats in space!', 'सफ़ेद स्पेससूट पहनकर अंतरिक्ष में तैरती हैं!', 'বগা মহাকাশ পোচাক পিন্ধি মহাকাশত ওপঙে!', 'সাদা স্পেসসুট পরে মহাকাশে ভেসে বেড়ায়!') },
      { id: 'moon', emoji: '🌙', label: L('Crescent Moon', 'अर्धचंद्र', 'কাঁচি জোন', 'একফালি চাঁদ'), fact: L('Shines softly at night as Earth’s best friend!', 'रात में धरती के प्यारे दोस्त की तरह चमकता है!', 'ৰাতি পৃথিৱীৰ বন্ধুৰ দৰে মৃদু পোহৰ দিয়ে!', 'রাতে পৃথিবীর মিষ্টি বন্ধুর মতো আলো ছড়ায়!') },
      { id: 'saturn', emoji: '🪐', label: L('Ringed Saturn', 'शनि ग्रह', 'শনি গ্ৰহ', 'শনি গ্রহ'), fact: L('Wears sparkling icy rings all around its waist!', 'इसके चारों ओर बर्फीले चमकदार छल्ले हैं!', 'ইয়াৰ চাৰিওফালে বৰফৰ উজ্জ্বল আঙঠি আছে!', 'এর চারপাশে বরফের ঝলমলে বলয় আছে!') },
      { id: 'comet', emoji: '☄️', label: L('Shooting Comet', 'धूमकेतु', 'ধূমকেতু', 'ধূমকেতু'), fact: L('A zippy icy snowball with a glowing tail!', 'चमकती पूँछ वाला तेज़ बर्फीला गोला!', 'উজ্জ্বল নেজ থকা বৰফৰ উৰণীয়া বল!', 'উজ্জ্বল লেজওয়ালা ছুটে চলা বরফের বল!') },
      { id: 'telescope', emoji: '🔭', label: L('Stargazer Telescope', 'दूरबीन', 'দূৰবীণ', 'দূরবীন'), fact: L('Helps our eyes peek at faraway moons and stars!', 'दूर के चाँद और तारों को पास से दिखाती है!', 'দূৰৰ জোন আৰু তৰা ওচৰৰ পৰা চাবলৈ সহায় কৰে!', 'দূরের চাঁদ আর তারা কাছ থেকে দেখতে সাহায্য করে!') },
    ],
  },
  'fun-bugs-butterflies': {
    id: 'fun-bugs-butterflies',
    bgClass: 'bg-lime-50',
    items: [
      { id: 'butterfly', emoji: '🦋', label: L('Butterfly', 'तितली', 'পখিলা', 'প্রজাপতি'), fact: L('Flutters from flower to flower sipping sweet nectar!', 'फूलों से मीठा रस पीती हुई उड़ती है!', 'ফুলৰ পৰা ফুললৈ উৰি মৌ খায়!', 'ফুলে ফুলে উড়ে মিষ্টি মধু খায়!') },
      { id: 'ladybug', emoji: '🐞', label: L('Ladybug', 'लेडीबग', 'লেডীবাগ', 'গুবরে পোকা'), fact: L('A polka-dot helper beetle that protects garden leaves!', 'लाल-काले बिंदुओं वाला कीट जो बगीचे की रक्षा करता है!', 'ৰঙা-ক’লা ফুটুকীয়া পোকে বাগিচাৰ পাত ৰক্ষা কৰে!', 'লাল-কালো ফোঁটাওয়ালা পোকা যে বাগানের পাতা বাঁচায়!') },
      { id: 'bee', emoji: '🐝', label: L('Honeybee', 'मधुमक्खी', 'মৌমাখি', 'মৌমাছি'), fact: L('Buzzes happily to make golden honey!', 'गुनगुनाती हुई मीठा सुनहरा शहद बनाती है!', 'গুণগুণাই সোণালী মৌজোল বনায়!', 'গুনগুন করে মিষ্টি সোনালি মধু বানায়!') },
      { id: 'caterpillar', emoji: '🐛', label: L('Caterpillar', 'इल्ली', 'পলু', 'শুঁয়োপোকা'), fact: L('Munches leaves until it grows into a butterfly!', 'पत्तियाँ खाकर बाद में सुंदर तितली बनती है!', 'পাত খাই পাছত ধুনীয়া পখিলা হৈ পৰে!', 'পাতা খেয়ে বড় হয়ে সুন্দর প্রজাপতি হয়!') },
      { id: 'snail', emoji: '🐌', label: L('Cosy Snail', 'घोंघा', 'শামুক', 'শামুক'), fact: L('Carries its own spiral house right on its back!', 'अपना घुमावदार घर अपनी पीठ पर लेकर चलता है!', 'নিজৰ ঘৰটো পিঠিত লৈ লাহে লাহে যায়!', 'নিজের পেঁচানো ঘর পিঠে নিয়ে ধীরে ধীরে চলে!') },
      { id: 'ant', emoji: '🐜', label: L('Busy Ant', 'मेहनती चींटी', 'কৰ্মী পৰুৱা', 'পরিশ্রমী পিঁপড়ে'), fact: L('Works in a team and carries crumbs bigger than itself!', 'मिलजुलकर काम करती है और अपने से बड़े दाने उठाती है!', 'দল বান্ধি কাম কৰে আৰু নিজতকৈ ডাঙৰ টুকুৰা কঢ়িয়ায়!', 'দল বেঁধে কাজ করে আর নিজের চেয়েও বড় খাবার বয়!') },
    ],
  },
  'fun-sweet-fruits': {
    id: 'fun-sweet-fruits',
    bgClass: 'bg-rose-50',
    items: [
      { id: 'mango', emoji: '🥭', label: L('Mango', 'आम', 'আম', 'আম'), fact: L('The juicy golden King of Fruits in summer!', 'गर्मियों का रसीला सुनहरा फलों का राजा!', 'গ্ৰীষ্মকালৰ ৰসাল ফলৰ ৰজা!', 'গরমকালের মিষ্টি রসালো ফলের রাজা!') },
      { id: 'apple', emoji: '🍎', label: L('Apple', 'सेब', 'আপেল', 'আপেল'), fact: L('Crunchy red fruit that keeps us bright and strong!', 'कुरकुरा लाल फल जो हमें स्वस्थ रखता है!', 'মচমচীয়া ৰঙা ফল যি আমাক সুস্থ ৰাখে!', 'মচমচে লাল ফল যা আমাদের সুস্থ রাখে!') },
      { id: 'banana', emoji: '🍌', label: L('Banana', 'केला', 'কল', 'কলা'), fact: L('Easy to peel and packed with quick play energy!', 'छीलने में आसान और खेल की ऊर्जा से भरपूर!', 'বাকলি গুচাবলৈ সহজ আৰু শক্তিদায়ক!', 'খোসা ছাড়ানো সহজ আর খেলার দারুণ শক্তি দেয়!') },
      { id: 'watermelon', emoji: '🍉', label: L('Watermelon', 'तरबूज़', 'তৰমুজ', 'তরমুজ'), fact: L('Green outside, cool pink and splashy inside!', 'बाहर से हरा और अंदर से ठंडा रसीला लाल!', 'বাহিৰত সেউজীয়া, ভিতৰত মিঠা ৰসাল ৰঙা!', 'বাইরে সবুজ আর ভেতরে ঠান্ডা মিষ্টি লাল!') },
      { id: 'grapes', emoji: '🍇', label: L('Grapes', 'अंगूर', 'আঙুৰ', 'আঙুর'), fact: L('Grow together in cheerful purple and green bunches!', 'प्यारे गुच्छों में उगने वाले मीठे अंगूर!', 'ধুনীয়া থোকত ধৰা মিঠা আঙুৰ!', 'সুন্দর থোকায় থোকায় ধরে মিষ্টি আঙুর!') },
      { id: 'strawberry', emoji: '🍓', label: L('Strawberry', 'स्ट्रॉबेरी', 'ষ্ট্ৰবেৰী', 'স্ট্রবেরি'), fact: L('The only berry that wears its tiny seeds outside!', 'एकमात्र बेरी जिसके छोटे बीज बाहर होते हैं!', 'বাহিৰত সৰু গুটি থকা মিঠা ৰঙা ফল!', 'একমাত্র ফল যার ছোট্ট বীজগুলো বাইরে থাকে!') },
    ],
  },
  'fun-crunchy-veggies': {
    id: 'fun-crunchy-veggies',
    bgClass: 'bg-green-50',
    items: [
      { id: 'carrot', emoji: '🥕', label: L('Carrot', 'गाजर', 'গাজৰ', 'গাজর'), fact: L('Bright orange root that helps our eyes shine!', 'नारंगी गाजर हमारी आँखों के लिए बहुत अच्छी है!', 'কমলা ৰঙৰ গাজৰে আমাৰ চকু ভালে ৰাখে!', 'কমলা রঙের গাজর আমাদের চোখের জন্য দারুণ ভালো!') },
      { id: 'broccoli', emoji: '🥦', label: L('Broccoli', 'ब्रोकली', 'ব্ৰকলি', 'ব্রকোলি'), fact: L('Looks like a tiny green tree on your plate!', 'आपकी प्लेट में नन्हे हरे पेड़ जैसा दिखता है!', 'প্লেটত সৰু সেউজীয়া গছৰ দৰে দেখায়!', 'থালার ওপর ছোট্ট সবুজ গাছের মতো দেখতে!') },
      { id: 'corn', emoji: '🌽', label: L('Sweet Corn', 'मक्का', 'মাকৈ', 'ভুট্টা'), fact: L('Rows of sunny yellow kernels wrapped in green husks!', 'हरी पत्तियों में लिपटे पीले मीठे दाने!', 'সেউজীয়া বাকলিৰ ভিতৰত হালধীয়া মিঠা গুটি!', 'সবুজ খোসার ভেতর হলুদ মিষ্টি দানা!') },
      { id: 'tomato', emoji: '🍅', label: L('Tomato', 'टमाटर', 'বিলাহী', 'টমেটো'), fact: L('Round, red, and delicious in soups and salads!', 'गोल लाल टमाटर सूप और सलाद में स्वादिष्ट है!', 'ৰঙা বিলাহী চুপ আৰু চালাদত বৰ সোৱাদ!', 'গোল লাল টমেটো স্যুপ আর সালাদে খুব মজার!') },
      { id: 'potato', emoji: '🥔', label: L('Potato', 'आलू', 'আলু', 'আলু'), fact: L('Grows cosy underground and gives us warm energy!', 'ज़मीन के नीचे उगता है और हमें ऊर्जा देता है!', 'মাটিৰ তলত হয় আৰু আমাক শক্তি দিয়ে!', 'মাটির নিচে ফলে আর আমাদের শক্তি দেয়!') },
      { id: 'peas', emoji: '🫛', label: L('Green Peas', 'हरी मटर', 'মটৰ', 'মটরশুঁটি'), fact: L('Little green pearls tucked snugly inside a pod!', 'फली के अंदर सजे हुए नन्हे हरे मोती!', 'চিৰাৰ ভিতৰত থকা সৰু সেউজীয়া মুকুতা!', 'শুঁটির ভেতর গুটিশুটি হয়ে থাকা সবুজ মুক্তো!') },
    ],
  },
  'fun-yummy-snacks': {
    id: 'fun-yummy-snacks',
    bgClass: 'bg-amber-50',
    items: [
      { id: 'sandwich', emoji: '🥪', label: L('Veggie Sandwich', 'सैंडविच', 'ছেণ্ডউইচ', 'স্যান্ডউইচ'), fact: L('Layered with fresh tomato, cucumber, and cheese!', 'ताज़ी सब्ज़ियों और चीज़ से बना स्वादिष्ट सैंडविच!', 'তাজা পাচলি আৰু চীজেৰে ভৰা মজাৰ ছেণ্ডউইচ!', 'তাজা সবজি আর চিজ দেওয়া মজার স্যান্ডউইচ!') },
      { id: 'idli', emoji: '🥟', label: L('Warm Dumplings', 'गरम पकवान', 'পিঠা-পনা', 'গরম পিঠে-পুলি'), fact: L('Soft steamed treats loved across Indian kitchens!', 'भाप में बने नरम और स्वादिष्ट घर के व्यंजन!', 'ভাপত সিজোৱা কোমল আৰু সোৱাদযুক্ত পিঠা!', 'ভাপে বানানো নরম আর সুস্বাদু ঘরের খাবার!') },
      { id: 'milk', emoji: '🥛', label: L('Glass of Milk', 'दूध का गिलास', 'গাখীৰ', 'এক গ্লাস দুধ'), fact: L('Helps our bones and teeth grow super strong!', 'हमारी हड्डियों और दाँतों को मज़बूत बनाता है!', 'আমাৰ হাড় আৰু দাঁত মজবুত কৰে!', 'আমাদের হাড় আর দাঁত দারুণ মজবুত করে!') },
      { id: 'rice', emoji: '🍚', label: L('Steamed Rice', 'चावल', 'ভাত', 'ভাত'), fact: L('Fluffy white grains that keep tummies happy!', 'गरम सफ़ेद चावल जो पेट को खुश रखते हैं!', 'ধুনীয়া ভাপত সিজোৱা চাউলৰ ভাত!', 'সাদা ঝরঝরে ভাত আমাদের পেট ভরায়!') },
      { id: 'nuts', emoji: '🥜', label: L('Crunchy Peanuts', 'मूँगफली', 'বাদাম', 'চিনাবাদাম'), fact: L('Tiny crunchy brain snacks full of goodness!', 'छोटे कुरकुरे दाने जो दिमाग को तेज़ बनाते हैं!', 'মগজুৰ বাবে উপকাৰী মচমচীয়া বাদাম!', 'ছোট্ট মচমচে বাদাম যা বুদ্ধি বাড়ায়!') },
      { id: 'salad', emoji: '🥗', label: L('Rainbow Salad', 'रंगीन सलाद', 'ৰঙীন চালাদ', 'রঙিন সালাদ'), fact: L('Mixing colourful veggies makes lunch extra joyful!', 'रंग-बिरंगी सब्ज़ियाँ खाना और मज़ेदार बनाती हैं!', 'ৰং-বিৰঙৰ পাচলিৰে তৈয়াৰী স্বাস্থ্যকৰ চালাদ!', 'রঙবেরঙের সবজির সালাদ খাওয়া খুব মজার!') },
    ],
  },
  'fun-baby-animals': {
    id: 'fun-baby-animals',
    bgClass: 'bg-pink-50',
    items: [
      { id: 'puppy', emoji: '🐶', label: L('Puppy', 'पिल्ला', 'কুকুৰ পোৱালি', 'কুকুরছানা'), fact: L('A baby dog who loves chasing soft balls!', 'कुत्ते का नन्हा बच्चा जिसे गेंद से खेलना पसंद है!', 'কুকুৰৰ মৰমলগা পোৱালি যিয়ে বল খেলি ভাল পায়!', 'কুকুরের মিষ্টি ছানা যে বল খেলতে ভালোবাসে!') },
      { id: 'kitten', emoji: '🐱', label: L('Kitten', 'बिल्ली का बच्चा', 'মেকুৰী পোৱালি', 'বিড়ালছানা'), fact: L('A baby cat who purrs softly when happy!', 'बिल्ली का नन्हा बच्चा जो खुश होकर म्याऊँ करता है!', 'মেকুৰীৰ পোৱালি যিয়ে মিঠাকৈ মিউ মিউ কৰে!', 'বিড়ালের ছানা যে খুশি হলে আদুরে মিউ করে!') },
      { id: 'duckling', emoji: '🐥', label: L('Duckling', 'बत्तख का बच्चा', 'হাঁহ পোৱালি', 'হাঁসের ছানা'), fact: L('Waddles in a neat line behind Mama Duck!', 'माँ बत्तख के पीछे कतार में चलता है!', 'মাক হাঁহৰ পাছে পাছে শাৰী পাতি যায়!', 'মা হাঁসের পেছনে সার বেঁধে হেঁটে চলে!') },
      { id: 'calf', emoji: '🐮', label: L('Calf', 'बछड़ा', 'দামুৰি', 'বাছুর'), fact: L('A gentle baby cow who skips across green meadows!', 'गाय का प्यारा बच्चा जो हरी घास में उछलता है!', 'গৰুৰ পোৱালি যিয়ে সেউজীয়া পথাৰত জঁপিয়ায়!', 'গরুর মিষ্টি বাছুর যে সবুজ মাঠে লাফায়!') },
      { id: 'cub', emoji: '🐻', label: L('Bear Cub', 'भालू का बच्चा', 'ভালুক পোৱালি', 'ভালুকের ছানা'), fact: L('Loves climbing trees and tasting sweet berries!', 'पेड़ पर चढ़ना और मीठे फल खाना पसंद करता है!', 'গছত উঠি আৰু মিঠা ফল খাই ভাল পায়!', 'গাছে উঠতে আর মিষ্টি ফল খেতে ভালোবাসে!') },
      { id: 'joey', emoji: '🦘', label: L('Joey', 'कंगारू का बच्चा', 'কেংগাৰু পোৱালি', 'ক্যাঙ্গারু ছানা'), fact: L('Rides safely inside Mama Kangaroo’s cosy pocket!', 'माँ कंगारू की जेब में आराम से सवारी करता है!', 'মাক কেংগাৰুৰ মোনাৰ ভিতৰত সুৰক্ষিত হৈ থাকে!', 'মা ক্যাঙ্গারুর আরামদায়ক থলির ভেতর ঘুরে বেড়ায়!') },
    ],
  },
  'fun-ocean-wonders': {
    id: 'fun-ocean-wonders',
    bgClass: 'bg-sky-50',
    items: [
      { id: 'whale', emoji: '🐋', label: L('Blue Whale', 'नीली व्हेल', 'নীলা তিমি', 'নীল তিমি'), fact: L('The biggest friendly swimmer in the whole ocean!', 'पूरे समुद्र की सबसे बड़ी और प्यारी तैराक!', 'সমগ্ৰ সাগৰৰ আটাইতকৈ ডাঙৰ সাঁতোৰবিদ!', 'পুরো সমুদ্রের সবচেয়ে বড় আর শান্ত সাঁতারু!') },
      { id: 'octopus', emoji: '🐙', label: L('Octopus', 'ऑक्टोपस', 'অক্টোপাছ', 'অক্টোপাস'), fact: L('Has 8 wiggly arms and loves playing hide-and-seek!', 'इसकी 8 लचीली भुजाएँ होती हैं और यह बहुत चतुर है!', 'ইয়াৰ ৮খন হাত আছে আৰু লুকা-ভাকু খেলি ভাল পায়!', 'এর ৮টি নরম শুঁড় আছে আর লুকোচুরি খেলতে ওস্তাদ!') },
      { id: 'turtle', emoji: '🐢', label: L('Sea Turtle', 'समुद्री कछुआ', 'সাগৰীয় কাছ', 'সমুদ্র কচ্ছপ'), fact: L('Glides peacefully through blue waves with its shell!', 'अपनी मज़बूत खोल के साथ नीली लहरों में तैरता है!', 'নীলা ঢৌৰ মাজেৰে শান্তভাৱে সাঁতুৰি ফুৰে!', 'শক্ত খোলস নিয়ে নীল ঢেউয়ে শান্তভাবে সাঁতার কাটে!') },
      { id: 'dolphin', emoji: '🐬', label: L('Dolphin', 'डॉल्फ़िन', 'ডলফিন', 'ডলফিন'), fact: L('Leaps out of the waves with cheerful clicks and whistles!', 'लहरों से ऊपर उछलती है और सीटी जैसी आवाज़ निकालती है!', 'ঢৌৰ ওপৰত জঁপিয়াই আনন্দ কৰে!', 'ঢেউয়ের ওপর লাফ দিয়ে আনন্দে শিস দেয়!') },
      { id: 'starfish', emoji: '⭐', label: L('Sea Star', 'समुद्री तारा', 'তৰা মাছ', 'তারা মাছ'), fact: L('Rests on colourful coral reefs with 5 starry arms!', 'रंगीन चट्टानों पर 5 भुजाओं के साथ चमकता है!', 'পাঁচখন বাহুৰে সাগৰৰ তলিত জিলিকি থাকে!', 'পাঁচটি বাহু নিয়ে সাগরের তলায় তারার মতো শোভা পায়!') },
      { id: 'crab', emoji: '🦀', label: L('Beach Crab', 'केकड़ा', 'কেঁকোৰা', 'কাঁকড়া'), fact: L('Scuttles sideways across the warm sandy beach!', 'समुद्र के किनारे रेत पर तिरछा चलता है!', 'বালিত কাষলতিয়াকৈ খোজ কাঢ়ি ফুৰে!', 'সমুদ্রের বালিতে পাশ ফিরে দ্রুত হেঁটে চলে!') },
    ],
  },
  'fun-fairy-castles': {
    id: 'fun-fairy-castles',
    bgClass: 'bg-purple-50',
    items: [
      { id: 'castle', emoji: '🏰', label: L('Story Castle', 'कहानी का महल', 'ৰূপকথাৰ দুৰ্গ', 'রূপকথার দুর্গ'), fact: L('A tall storybook castle with fluttering colourful flags!', 'रंगीन झंडों वाला जादुई कहानियों का महल!', 'ৰঙীন পতাকা উৰি থকা ৰূপকথাৰ ধুনীয়া দুৰ্গ!', 'রঙিন পতাকা ওড়া সুন্দর রূপকথার দুর্গ!') },
      { id: 'unicorn', emoji: '🦄', label: L('Kind Unicorn', 'प्यारा यूनिकॉर्न', 'ইউনিকৰ্ণ', 'ইউনিকর্ন'), fact: L('Gallops across rainbow bridges spreading kindness!', 'इंद्रधनुष के पुल पर दौड़ता है और खुशियाँ बाँटता है!', 'ৰামধেনুৰ দলঙেৰে দৌৰি আনন্দ বিলায়!', 'রংধনুর সাঁকো পেরিয়ে সবার মাঝে আনন্দ ছড়ায়!') },
      { id: 'crown', emoji: '👑', label: L('Golden Crown', 'सुनहरा ताज', 'সোণৰ মুকুট', 'সোনার মুকুট'), fact: L('Worn by fair and helpful kings and queens in tales!', 'कहानियों के दयालु राजा-रानी इसे पहनते हैं!', 'সাধু কথাৰ দয়ালু ৰজা-ৰাণীয়ে পিন্ধে!', 'গল্পের দয়ালু রাজা-রানিরা মাথায় পরেন!') },
      { id: 'dragon', emoji: '🐉', label: L('Friendly Dragon', 'दोस्त ड्रैगन', 'বন্ধুত্বপূৰ্ণ ড্ৰেগন', 'বন্ধু ড্রাগন'), fact: L('Breathes tiny sparkly puffs to toast marshmallows!', 'छोटी चमकदार चिंगारी से सबको हँसाता है!', 'সকলোকে হঁহুৱাই থকা মৰমলগা ড্ৰেগন!', 'মিষ্টি ঝিকিমিকি আগুনে সবাইকে আনন্দ দেয়!') },
      { id: 'wand', emoji: '🪄', label: L('Sparkle Wand', 'जादुई छड़ी', 'যাদুৰ কাঠী', 'জাদুর কাঠি'), fact: L('Turns rainy afternoons into cosy story time!', 'बरसात के दिन को भी मज़ेदार कहानी में बदल देती है!', 'বৰষুণৰ আবেলিকো ধুনীয়া সাধুৰ সময় কৰে!', 'বৃষ্টির বিকেলকেও মজার গল্পের সময় বানিয়ে দেয়!') },
      { id: 'rainbow', emoji: '🌈', label: L('Seven-Colour Arc', 'इंद्रधनुष', 'ৰামধেনু', 'রংধনু'), fact: L('Appears when sunshine peeks through raindrops!', 'जब बारिश की बूँदों पर सूरज की किरण पड़ती है तब बनता है!', 'বৰষুণৰ পাছত ৰ’দ ওলালে আকাশত দেখা যায়!', 'বৃষ্টির ফোঁটায় রোদ পড়লেই আকাশে ফুটে ওঠে!') },
    ],
  },
  'fun-helper-vehicles': {
    id: 'fun-helper-vehicles',
    bgClass: 'bg-orange-50',
    items: [
      { id: 'firetruck', emoji: '🚒', label: L('Fire Engine', 'दमकल गाड़ी', 'অগ্নিনিৰ্বাপক গাড়ী', 'দমকলের গাড়ি'), fact: L('Carries tall ladders and water hoses to keep everyone safe!', 'ऊँची सीढ़ी और पानी के पाइप से आग बुझाती है!', 'ওখ জখলা আৰু পানীৰ নলীৰে জুই নুমুৱায়!', 'লম্বা মই আর পানির পাইপ নিয়ে আগুন নেভায়!') },
      { id: 'ambulance', emoji: '🚑', label: L('Ambulance', 'एम्बुलेंस', 'এম্বুলেন্স', 'অ্যাম্বুলেন্স'), fact: L('Brings doctors and nurses quickly to help people feel better!', 'बीमार लोगों को जल्दी अस्पताल पहुँचाती है!', 'বেমাৰী মানুহক সোনকালে চিকিৎসালয়লৈ লৈ যায়!', 'অসুস্থ মানুষকে দ্রুত হাসপাতালে পৌঁছে দেয়!') },
      { id: 'schoolbus', emoji: '🚌', label: L('School Bus', 'स्कूल बस', 'স্কুল বাছ', 'স্কুল বাস'), fact: L('Bright yellow bus that drives smiling kids to school!', 'पीली बस जो मुस्कुराते बच्चों को स्कूल ले जाती है!', 'হালধীয়া বাছে হাঁহিমুখীয়া ল’ৰা-ছোৱালীক বিদ্যালয়লৈ নিয়ে!', 'হলুদ বাস হাসিখুশি শিশুদের স্কুলে নিয়ে যায়!') },
      { id: 'tractor', emoji: '🚜', label: L('Farm Tractor', 'ट्रैक्टर', 'ট্ৰেক্টৰ', 'ট্রাক্টর'), fact: L('Helps farmers plough soil to grow yummy crops!', 'खेतों में अनाज और सब्ज़ियाँ उगाने में मदद करता है!', 'খেতিয়কক মাটি চহাই শস্য উৎপাদনত সহায় কৰে!', 'কৃষকদের মাঠে ফসল ফলাতে সাহায্য করে!') },
      { id: 'train', emoji: '🚆', label: L('Express Train', 'तेज़ ट्रेन', 'এক্সপ্ৰেছ ৰেল', 'এক্সপ্রেস ট্রেন'), fact: L('Glides smoothly along steel rails across cities and hills!', 'पटरियों पर सरपट दौड़कर शहरों को जोड़ती है!', 'লোহাৰ চিৰিৰে চহৰ আৰু পাহাৰ পাৰ হৈ যায়!', 'রেললাইন বেয়ে শহর আর পাহাড় পেরিয়ে ছুটে চলে!') },
      { id: 'boat', emoji: '⛵', label: L('Sailboat', 'पाल नाव', 'পালতোলা নাও', 'পালতোলা নৌকা'), fact: L('Catches gentle river breezes in its white sails!', 'सफ़ेद पाल में हवा भरकर नदी में आगे बढ़ती है!', 'বগা পালত বতাহ ভৰাই নদীত ভাহি যায়!', 'সাদা পালে বাতাস ভরে নদীর বুকে ভেসে চলে!') },
    ],
  },
  'fun-animal-tracks': {
    id: 'fun-animal-tracks',
    bgClass: 'bg-yellow-50',
    items: [
      { id: 'tiger', emoji: '🐯', label: L('Tiger Paws', 'बाघ के पंजे', 'বাঘৰ থোতা', 'বাঘের থাবা'), fact: L('Soft padded paws let the Bengal tiger walk silently!', 'गद्देदार पंजे बाघ को बिना आवाज़ चलने देते हैं!', 'কোমল থোতাৰে বাঘে নিশব্দে খোজ কাঢ়ে!', 'নরম গদিওয়ালা থাবায় বাঘ নিঃশব্দে হাঁটে!') },
      { id: 'elephant', emoji: '🐘', label: L('Elephant Print', 'हाथी का पैर', 'হাতীৰ খোজ', 'হাতির পায়ের ছাপ'), fact: L('Giant round footprints as wide as a dinner plate!', 'बड़ी थाली जितने गोल और विशाल पदचिह्न!', 'ডাঙৰ কাঁহীৰ দৰে গোল ভৰিৰ খোজ!', 'বড় থালার মতো গোল আর বিশাল পায়ের ছাপ!') },
      { id: 'duck', emoji: '🦆', label: L('Webbed Feet', 'जालीदार पैर', 'হাঁহৰ জালযুক্ত ভৰি', 'হাঁসের লিপ্তপদ'), fact: L('Act like swim paddles in the pond!', 'तालाब में चप्पू की तरह तैरने में मदद करते हैं!', 'পুখুৰীত বঠাৰ দৰে সাঁতুৰিবলৈ সহায় কৰে!', 'পুকুরে বৈঠার মতো সাঁতার কাটতে সাহায্য করে!') },
      { id: 'horse', emoji: '🐴', label: L('Horse Hoof', 'घोड़े का खुर', 'ঘোঁৰাৰ খুৰা', 'ঘোড়ার খুর'), fact: L('Leaves neat U-shaped horseshoe prints on dirt trails!', 'मिट्टी के रास्ते पर U आकार के निशान छोड़ता है!', 'মাটিৰ বাটত U আকৃতিৰ খোজ এৰি যায়!', 'মাটির পথে সুন্দর U আকারের ছাপ ফেলে যায়!') },
      { id: 'rabbit', emoji: '🐰', label: L('Bunny Hops', 'खरगोश की छलांग', 'খৰগোচৰ জাঁপ', 'খরগোশের লাফ'), fact: L('Long back feet make bouncy zig-zag trails in the grass!', 'लंबे पिछले पैरों से घास में उछलकर निशान बनाता है!', 'দীঘল পাছৰ ভৰিৰে ঘাঁহত জঁপিয়াই যায়!', 'লম্বা পেছনের পা দিয়ে ঘাসে লাফিয়ে ছাপ রাখে!') },
      { id: 'camel', emoji: '🐪', label: L('Camel Feet', 'ऊँट के गद्देदार पैर', 'উটৰ বহল ভৰি', 'উটের চওড়া পা'), fact: L('Wide soft toes keep the camel from sinking in desert sand!', 'चौड़े पैर ऊँट को रेत में धँसने से बचाते हैं!', 'বহল ভৰিয়ে উটক মৰুভূমিৰ বালিত খোজ কাঢ়িবলৈ সহায় কৰে!', 'চওড়া পা উটকে মরুভূমির বালিতে ডুবে যাওয়া থেকে বাঁচায়!') },
    ],
  },
  'fun-world-landmarks': {
    id: 'fun-world-landmarks',
    bgClass: 'bg-teal-50',
    items: [
      { id: 'taj', emoji: '🕌', label: L('Taj Mahal', 'ताजमहल', 'তাজমহল', 'তাজমহল'), fact: L('A gleaming white marble monument in Agra, India!', 'आगरा में सफ़ेद संगमरमर की शानदार इमारत!', 'আগ্ৰাত থকা বগা মাৰ্বলৰ অপূৰ্ব কীৰ্তিচিহ্ন!', 'আগ্রায় অবস্থিত সাদা মার্বেলের অপূর্ব সৌধ!') },
      { id: 'eiffel', emoji: '🗼', label: L('Eiffel Tower', 'एफ़िल टॉवर', 'আইফেল টাৱাৰ', 'আইফেল টাওয়ার'), fact: L('A tall iron lattice tower sparkling in Paris!', 'पेरिस में जगमगाता ऊँचा लोहे का टॉवर!', 'পেৰিছত জিলিকি থকা ওখ লোহাৰ স্তম্ভ!', 'প্যারিসে ঝলমল করা উঁচু লোহার টাওয়ার!') },
      { id: 'pyramid', emoji: '🏜️', label: L('Great Pyramids', 'मिस्र के पिरामिड', 'মিছৰৰ পিৰামিড', 'মিশরের পিরামিড'), fact: L('Giant stone triangles built thousands of years ago in Egypt!', 'मिस्र में हज़ारों साल पहले बने विशाल तिकोने स्मारक!', 'মিছৰত হাজাৰ বছৰ আগেয়ে নিৰ্মিত বিশাল পিৰামিড!', 'হাজার বছর আগে মিশরে তৈরি বিশাল পাথরের ত্রিভুজ!') },
      { id: 'liberty', emoji: '🗽', label: L('Statue of Liberty', 'स्टैच्यू ऑफ लिबर्टी', 'ষ্টেচু অৱ লিবাৰ্টি', 'স্ট্যাচু অব লিবার্টি'), fact: L('Holds a welcoming torch high above New York harbour!', 'न्यूयॉर्क बंदरगाह पर स्वागत की मशाल थामे हुए है!', 'নিউয়ৰ্কত স্বাগতমৰ শিখা দাঙি ধৰি আছে!', 'নিউইয়র্ক বন্দরে স্বাগত জানানোর মশাল হাতে দাঁড়িয়ে!') },
      { id: 'fuji', emoji: '🗻', label: L('Mount Fuji', 'माउंट फ़ूजी', 'মাউণ্ট ফুজি', 'মাউন্ট ফুজি'), fact: L('A snowy cone-shaped mountain admired in Japan!', 'जापान का बर्फ़ से ढका सुंदर शंक्वाकार पर्वत!', 'জাপানৰ বৰফেৰে ঢকা ধুনীয়া পৰ্বত!', 'জাপানের বরফে ঢাকা সুন্দর শঙ্কু আকৃতির পাহাড়!') },
      { id: 'bridge', emoji: '🌉', label: L('Golden Bridge', 'गोल्डन ब्रिज', 'সোণালী দলং', 'গোল্ডেন ব্রিজ'), fact: L('Giant suspension cables carry cars safely over sparkling bays!', 'विशाल केबलों से बना पुल खाड़ी के ऊपर से रास्ता देता है!', 'বিশাল তাঁৰেৰে বন্ধা দলঙেৰে গাড়ী সাগৰ পাৰ হয়!', 'বিশাল তারে ঝোলানো সেতু গাড়িগুলোকে নদী-সাগর পার করায়!') },
    ],
  },
  'fun-cozy-home': {
    id: 'fun-cozy-home',
    bgClass: 'bg-orange-50',
    items: [
      { id: 'bedroom', emoji: '🛏️', label: L('Bedroom', 'शयनकक्ष', 'শোৱনি কোঠা', 'শোবার ঘর'), fact: L('Where soft pillows and bedtime stories live!', 'जहाँ नरम तकिये और रात की कहानियाँ मिलती हैं!', 'য’ত কোমল গাৰু আৰু ৰাতিৰ সাধু কথা থাকে!', 'যেখানে নরম বালিশ আর ঘুমপাড়ানি গল্প থাকে!') },
      { id: 'kitchen', emoji: '🍳', label: L('Kitchen', 'रसोईघर', 'পাকঘৰ', 'রান্নাঘর'), fact: L('Smells yummy when family cooks warm meals together!', 'जहाँ परिवार मिलकर स्वादिष्ट भोजन पकाता है!', 'য’ত পৰিয়ালে মিলি সোৱাদযুক্ত আহাৰ ৰান্ধে!', 'যেখানে পরিবারের সবাই মিলে মজার খাবার রান্না করে!') },
      { id: 'living', emoji: '🛋️', label: L('Living Room', 'बैठक', 'চ’ৰাঘৰ', 'বসার ঘর'), fact: L('A sunny place to laugh, read, and welcome guests!', 'हँसने, पढ़ने और मेहमानों के स्वागत का कमरा!', 'হাঁহি-ধেমালি, পঢ়া আৰু আলহীক আদৰাৰ কোঠা!', 'গল্প করা, বই পড়া আর অতিথিদের স্বাগত জানানোর ঘর!') },
      { id: 'bath', emoji: '🛁', label: L('Bathroom', 'स्नानघर', 'গা-ধোৱা ঘৰ', 'স্নানঘর'), fact: L('Where bubbly soap and toothbrushes keep us fresh!', 'जहाँ साबुन और टूथब्रश हमें साफ़-सुथरा रखते हैं!', 'য’ত চাবোন আৰু টুথব্ৰাছে আমাক পৰিষ্কাৰ ৰাখে!', 'যেখানে সাবান আর টুথব্রাশ আমাদের ঝকঝকে পরিষ্কার রাখে!') },
      { id: 'study', emoji: '📚', label: L('Study Desk', 'पढ़ने की मेज़', 'পঢ়া মেজ', 'পড়ার টেবিল'), fact: L('Neat crayons, notebooks, and bright lamps for learning!', 'सीखने के लिए क्रेयॉन, कॉपी और रोशनी की जगह!', 'ক্ৰেয়ন, বহী আৰু পঢ়াৰ বাবে ধুনীয়া মেজ!', 'রং পেন্সিল, খাতা আর মন দিয়ে শেখার জায়গা!') },
      { id: 'garden', emoji: '🪴', label: L('Balcony Garden', 'बालकनी बगीचा', 'বাৰাণ্ডাৰ বাগিচা', 'বারান্দার বাগান'), fact: L('Potted marigold and tulsi plants love morning water!', 'गमलों के पौधे सुबह के पानी और धूप से खिल उठते हैं!', 'টাবৰ ফুল গছবোৰে পুৱাৰ পানী আৰু ৰ’দ ভাল পায়!', 'টবের গাছগুলো সকালের জল আর রোদ পেলেই হেসে ওঠে!') },
    ],
  },
  'fun-playground-fun': {
    id: 'fun-playground-fun',
    bgClass: 'bg-cyan-50',
    items: [
      { id: 'slide', emoji: '🛝', label: L('Curvy Slide', 'फिसलपट्टी', 'পিচলি খেলা', 'স্লাইড'), fact: L('Climb the steps, wait your turn, and whoosh down!', 'सीढ़ी चढ़ो, अपनी बारी का इंतज़ार करो और सरक जाओ!', 'চিৰি বগাই নিজৰ পালত তললৈ পিছলি আহা!', 'সিঁড়ি বেয়ে উঠে নিজের পালা এলে ফুড়ুৎ করে নামো!') },
      { id: 'swing', emoji: '🪁', label: L('Kite & Breeze', 'पतंग और हवा', 'চিলা আৰু বতাহ', 'ঘুড়ি ও বাতাস'), fact: L('Watch colourful kites dance high in the open park!', 'खुले पार्क में रंगीन पतंगों को उड़ते देखो!', 'মুকলি পথাৰত ৰঙীন চিলা উৰা চাওক!', 'খোলা মাঠে রঙিন ঘুড়ি উড়তে দেখার দারুণ মজা!') },
      { id: 'ball', emoji: '⚽', label: L('Football Kick', 'फ़ुटबॉल', 'ফুটবল', 'ফুটবল'), fact: L('Pass the ball kindly so every friend gets a kick!', 'सभी दोस्तों को पास दो ताकि सब खेल का मज़ा लें!', 'সকলো বন্ধুক বল পাছ কৰি একেলগে খেলা!', 'সব বন্ধুকে বল পাস দাও যাতে সবাই খেলতে পারে!') },
      { id: 'bike', emoji: '🚲', label: L('Bicycle Ride', 'साइकिल', 'চাইকেল', 'সাইকেল'), fact: L('Always wear a snug helmet and ring your bell!', 'हमेशा हेलमेट पहनें और घंटी बजाएँ!', 'সদায় হেলমেট পিন্ধি চাইকেল চলাবা!', 'সবসময় হেলমেট পরে সুন্দর করে বেল বাজিয়ে চালাও!') },
      { id: 'rope', emoji: '🤸', label: L('Jump & Cartwheel', 'कूद और व्यायाम', 'জাঁপ আৰু ব্যায়াম', 'লাফঝাঁপ'), fact: L('Jumping makes our hearts beat happy and strong!', 'कूदने से हमारा दिल और शरीर मज़बूत बनता है!', 'জঁপিয়ালে আমাৰ শৰীৰ আৰু মন সুস্থ হয়!', 'লাফিয়ে খেললে শরীর ও মন দুটোই দারুণ ভালো থাকে!') },
      { id: 'sandbox', emoji: '🏖️', label: L('Sandcastle Bucket', 'रेत का महल', 'বালিৰ ঘৰ', 'বালির দুর্গ'), fact: L('Pat damp sand into cups to build cosy castles!', 'गीली रेत से प्यारे छोटे किले बनाएँ!', 'তিতা বালিৰে ধুনীয়া সৰু ঘৰ সজাওক!', 'ভেজা বালি দিয়ে মজার ছোট্ট দুর্গ বানাও!') },
    ],
  },
};

// =========================================================================
// 2. 10 INTERACTIVE CREATIVE PRETEND-PLAY BUILDERS
// =========================================================================
export const FUN_BUILDERS: Record<FunBuilderId, FunBuilderSpec> = {
  'fun-build-snowman': {
    id: 'fun-build-snowman',
    stageBg: 'bg-sky-50',
    baseEmoji: '⛄',
    stageLabel: L('Snowy Meadow', 'बर्फीला मैदान', 'বৰফৰ পথাৰ', 'বরফের মাঠ'),
    goalCount: 5,
    finishBanner: L('Your happy snowman is ready to wave hello!', 'आपका प्यारा स्नोमैन सबको हेलो कहने को तैयार है!', 'তোমাৰ হাঁহিমুখীয়া বৰফমানৱ সাজু হ’ল!', 'তোমার হাসিখুশি তুষারমানব একদম তৈরি!'),
    pieces: [
      { id: 'hat', emoji: '🎩', label: L('Top Hat', 'टोपी', 'টুপী', 'টুপি'), cheer: L('Snug hat on top!', 'सिर पर प्यारी टोपी!', 'মূৰত ধুনীয়া টুপী!', 'মাথায় সুন্দর টুপি!') },
      { id: 'carrot', emoji: '🥕', label: L('Carrot Nose', 'गाजर की नाक', 'গাজৰৰ নাক', 'গাজরের নাক'), cheer: L('Crunchy orange nose!', 'प्यारी गाजर की नाक!', 'ধুনীয়া গাজৰৰ নাক!', 'মজার গাজরের নাক!') },
      { id: 'scarf', emoji: '🧣', label: L('Warm Scarf', 'गरम मफलर', 'গৰম মাফলাৰ', 'গরম মাফলার'), cheer: L('Cosy red scarf!', 'गरम लाल मफलर!', 'উমাল ৰঙা মাফলাৰ!', 'উষ্ণ লাল মাফলার!') },
      { id: 'gloves', emoji: '🧤', label: L('Mittens', 'दस्ताने', 'হাতমোজা', 'দস্তানা'), cheer: L('Warm waving hands!', 'गरम दस्ताने!', 'গৰম হাতমোজা!', 'গরম দস্তানা!') },
      { id: 'snowflake', emoji: '❄️', label: L('Magic Snowflakes', 'बर्फ़ के तारे', 'বৰফৰ ফুল', 'বরফের কুচি'), cheer: L('Sparkling snow all around!', 'चारों ओर चमकती बर्फ़!', 'চাৰিওফালে জিলিকা বৰফ!', 'চারপাশে ঝিকিমিকি বরফ!') },
      { id: 'robin', emoji: '🐦', label: L('Winter Bird', 'नन्ही चिड़िया', 'সৰু চৰাই', 'ছোট্ট পাখি'), cheer: L('A friendly bird perched nearby!', 'प्यारी चिड़िया भी आ गई!', 'এটি মৰমলগা চৰাইও আহিল!', 'মিষ্টি একটি পাখিও এসে বসল!') },
    ],
  },
  'fun-decorate-cake': {
    id: 'fun-decorate-cake',
    stageBg: 'bg-pink-50',
    baseEmoji: '🎂',
    stageLabel: L('Bakery Table', 'बेकरी मेज़', 'বেকাৰী টেবুল', 'বেকারি টেবিল'),
    goalCount: 5,
    finishBanner: L('Hooray! What a joyful birthday cake!', 'वाह! कितना सुंदर जन्मदिन का केक बना है!', 'বঢ়িয়া! কি ধুনীয়া জন্মদিনৰ কেক হ’ল!', 'বাহ! দারুণ সুন্দর জন্মদিনের কেক হয়েছে!'),
    pieces: [
      { id: 'strawberry', emoji: '🍓', label: L('Strawberries', 'स्ट्रॉबेरी', 'ষ্ট্ৰবেৰী', 'স্ট্রবেরি'), cheer: L('Sweet red berries added!', 'मीठी स्ट्रॉबेरी सजा दी!', 'মিঠা ষ্ট্ৰবেৰী সজোৱা হ’ল!', 'মিষ্টি স্ট্রবেরি বসানো হলো!') },
      { id: 'cherry', emoji: '🍒', label: L('Cherries', 'चेरी', 'চেৰী', 'চেরি'), cheer: L('Shiny twin cherries!', 'चमकदार चेरी!', 'জিলিকা চেৰী!', 'ঝলমলে চেরি!') },
      { id: 'candle', emoji: '🕯️', label: L('Birthday Candles', 'मोमबत्तियाँ', 'মমবাতি', 'মোমবাতি'), cheer: L('Make a happy wish!', 'प्यारी सी विश माँगें!', 'ধুনীয়া ইচ্ছা এটি ভাবক!', 'মিষ্টি একটা ইচ্ছে ভাবো!') },
      { id: 'star', emoji: '✨', label: L('Golden Sprinkles', 'सुनहरे स्प्रिंकल्स', 'সোণালী তৰা', 'সোনালি স্প্রিংকল'), cheer: L('Sparkle sprinkle magic!', 'चमकीले स्प्रिंकल्स!', 'জিলিকা সোণালী তৰা!', 'ঝিকিমিকি সোনালি তারকা!') },
      { id: 'balloon', emoji: '🎈', label: L('Party Balloons', 'गुब्बारे', 'বেলুন', 'বেলুন'), cheer: L('Party balloons floating up!', 'रंगीन गुब्बारे उड़ गए!', 'ৰঙীন বেলুন উৰি গ’ল!', 'রঙিন বেলুন উড়ে উঠল!') },
      { id: 'ribbon', emoji: '🎀', label: L('Pink Bow', 'गुलाबी रिबन', 'গুলপীয়া ফিতা', 'গোলাপি ফিতে'), cheer: L('Wrapped with a sweet bow!', 'सुंदर रिबन लग गया!', 'ধুনীয়া ফিতাৰে সজোৱা হ’ল!', 'সুন্দর ফিতে বাঁধা হলো!') },
    ],
  },
  'fun-grow-sunflower': {
    id: 'fun-grow-sunflower',
    stageBg: 'bg-lime-50',
    baseEmoji: '🌻',
    stageLabel: L('Sunny Flower Pot', 'धूप वाला गमला', 'ৰ’দ পৰা ফুলৰ টাব', 'রোদমাখা ফুলের টব'),
    goalCount: 5,
    finishBanner: L('Your giant golden sunflower bloomed tall!', 'आपका सुनहरा सूरजमुखी खिल उठा है!', 'তোমাৰ সোণালী সূৰ্যমুখী ফুলি উঠিল!', 'তোমার বড় সোনালি সূর্যমুখী দারুণ ফুটেছে!'),
    pieces: [
      { id: 'soil', emoji: '🪴', label: L('Rich Soil', 'उपजाऊ मिट्टी', 'সাৰুৱা মাটি', 'উর্বর মাটি'), cheer: L('Cosy bed for the seed!', 'बीज के लिए बढ़िया मिट्टी!', 'গুটিৰ বাবে ধুনীয়া মাটি!', 'বীজের জন্য নরম মাটি!') },
      { id: 'seed', emoji: '🌰', label: L('Tiny Seed', 'नन्हा बीज', 'সৰু গুটি', 'ছোট্ট বীজ'), cheer: L('Tucked snugly inside!', 'बीज को आराम से बो दिया!', 'গুটিটো সুন্দৰকৈ ৰোৱা হ’ল!', 'বীজটা যত্ন করে বোনা হলো!') },
      { id: 'water', emoji: '💧', label: L('Fresh Water', 'ताज़ा पानी', 'পৰিষ্কাৰ পানী', 'তাজা জল'), cheer: L('Splash! Drink up little sprout!', 'पौधे को ताज़ा पानी मिला!', 'গছপুলিয়ে পানী পালে!', 'চারাগাছ খুশি হয়ে জল খেল!') },
      { id: 'sun', emoji: '☀️', label: L('Warm Sunlight', 'गुनगुनी धूप', 'মিঠা ৰ’দ', 'মিষ্টি রোদ'), cheer: L('Golden sunshine helps it stretch!', 'सुनहरी धूप से पौधा बढ़ा!', 'ৰ’দ পাই গছডাল ওখ হ’ল!', 'সোনালি রোদ পেয়ে গাছ বড় হলো!') },
      { id: 'bee', emoji: '🐝', label: L('Garden Bee', 'मधुमक्खी', 'মৌমাখি', 'মৌমাছি'), cheer: L('Buzz! A helper bee visits!', 'मधुमक्खी फूल से मिलने आई!', 'মৌমাখি ফুলেৰে খেলিবলৈ আহিল!', 'মৌমাছি ফুলে মধু খেতে এল!') },
      { id: 'ladybug', emoji: '🐞', label: L('Leaf Guard', 'लेडीबग', 'লেডীবাগ', 'গুবরে পোকা'), cheer: L('Keeps the green leaves smiling!', 'हरी पत्तियों की दोस्त!', 'সেউজীয়া পাতৰ বন্ধু!', 'সবুজ পাতার মিষ্টি বন্ধু!') },
    ],
  },
  'fun-pack-schoolbag': {
    id: 'fun-pack-schoolbag',
    stageBg: 'bg-amber-50',
    baseEmoji: '🎒',
    stageLabel: L('My School Backpack', 'मेरा स्कूल बैग', 'মোৰ স্কুল বেগ', 'আমার স্কুল ব্যাগ'),
    goalCount: 5,
    finishBanner: L('All packed! Ready for a super school day!', 'बैग तैयार! मज़ेदार स्कूल के दिन के लिए रेडी!', 'বেগ সাজু! বিদ্যালয়লৈ যাবলৈ একেবাৰে ৰেডী!', 'সব গোছানো শেষ! দারুণ স্কুলের দিনের জন্য তৈরি!'),
    pieces: [
      { id: 'book', emoji: '📘', label: L('Storybook', 'किताब', 'কিতাপ', 'গল্পের বই'), cheer: L('Reading book tucked in!', 'किताब बैग में रखी!', 'কিতাপ বেগত ভৰোৱা হ’ল!', 'বইটা ব্যাগে রাখা হলো!') },
      { id: 'pencil', emoji: '✏️', label: L('Pencil Box', 'पेंसिल बॉक्स', 'পেঞ্চিল বাকচ', 'পেন্সিল বক্স'), cheer: L('Sharp pencils ready!', 'पेंसिल और इरेज़र तैयार!', 'পেঞ্চিল সাজু!', 'পেন্সিল বক্স ঢোকানো হলো!') },
      { id: 'crayon', emoji: '🖍️', label: L('Crayons', 'क्रेयॉन', 'ক্ৰেয়ন', 'রং পেন্সিল'), cheer: L('Colourful art time!', 'रंगीन चित्रकला के लिए!', 'ৰঙীন ছবি আঁকিবলৈ!', 'রঙিন ছবি আঁকার জন্য!') },
      { id: 'lunch', emoji: '🍱', label: L('Lunchbox', 'टिफ़िन बॉक्स', 'টিফিন বাকচ', 'টিফিন বক্স'), cheer: L('Yummy healthy lunch packed!', 'स्वादिष्ट टिफ़िन रखा!', 'সোৱাদযুক্ত টিফিন ভৰোৱা হ’ল!', 'মজার টিফিন গোছানো হলো!') },
      { id: 'bottle', emoji: '🧴', label: L('Water Bottle', 'पानी की बोतल', 'পানীৰ বটল', 'জলের বোতল'), cheer: L('Stay hydrated all day!', 'पानी पीते रहना है!', 'দিনটোত পানী খাবলৈ!', 'সারাদিন জল খাওয়ার জন্য!') },
      { id: 'cap', emoji: '🧢', label: L('Sun Cap', 'धूप की टोपी', 'টুপী', 'রোদের টুপি'), cheer: L('Ready for sunny recess!', 'खेल के समय के लिए टोपी!', 'খেলৰ সময়ৰ বাবে টুপী!', 'খেলার সময়ের জন্য টুপি!') },
    ],
  },
  'fun-weather-dressup': {
    id: 'fun-weather-dressup',
    stageBg: 'bg-cyan-50',
    baseEmoji: '🌧️',
    stageLabel: L('Rainy Day Closet', 'बरसात की अलमारी', 'বৰষুণৰ দিনৰ পোচাক', 'বৃষ্টির দিনের আলমারি'),
    goalCount: 5,
    finishBanner: L('Splash-ready! Cosy and dry for puddle jumping!', 'वाह! अब बारिश की बूँदों में खेलने के लिए तैयार!', 'বঢ়িয়া! এতিয়া বৰষুণত খেলিবলৈ সাজু!', 'দারুণ! বৃষ্টিতে খেলার জন্য একদম তৈরি!'),
    pieces: [
      { id: 'umbrella', emoji: '☂️', label: L('Bright Umbrella', 'रंगीन छाता', 'ৰঙীন ছাতি', 'রঙিন ছাতা'), cheer: L('Pop goes the umbrella!', 'छाता खुल गया!', 'ছাতি মেল খাই গ’ল!', 'ছাতা ফুটে উঠল!') },
      { id: 'coat', emoji: '🧥', label: L('Raincoat', 'रेनकोट', 'ৰেইনকোট', 'রেনকোট'), cheer: L('Keeps raindrop splashes out!', 'बारिश की बूँदों से बचाएगा!', 'বৰষুণৰ পৰা বচাব!', 'বৃষ্টির ফোঁটা থেকে বাঁচাবে!') },
      { id: 'boots', emoji: '🥾', label: L('Puddle Boots', 'बरसाती जूते', 'বৰষুণৰ জোতা', 'বৃষ্টির বুট'), cheer: L('Splish splash dry toes!', 'पैरों को सूखा रखेगा!', 'ভৰি শুকানকৈ ৰাখিব!', 'পা একদম শুকনো রাখবে!') },
      { id: 'hat', emoji: '🧢', label: L('Rain Hood', 'टोपी', 'টুপী', 'টুপি'), cheer: L('Cosy dry head!', 'सिर भी सुरक्षित!', 'মূৰ নিতিঁতে!', 'মাথা ভিজবে না!') },
      { id: 'socks', emoji: '🧦', label: L('Warm Socks', 'गरम मोज़े', 'গৰম মোজা', 'গরম মোজা'), cheer: L('Toasty warm feet!', 'नरम गरम मोज़े!', 'কোমল গৰম মোজা!', 'নরম গরম মোজা!') },
      { id: 'boat', emoji: '⛵', label: L('Paper Boat', 'कागज़ की नाव', 'কাগজৰ নাও', 'কাগজের নৌকা'), cheer: L('Sail a paper boat in the puddle!', 'पानी में कागज़ की नाव तैराओ!', 'পানীত কাগজৰ নাও ভহুওৱা!', 'জলে কাগজের নৌকা ভাসাও!') },
    ],
  },
  'fun-fruit-salad': {
    id: 'fun-fruit-salad',
    stageBg: 'bg-rose-50',
    baseEmoji: '🥣',
    stageLabel: L('Rainbow Salad Bowl', 'रंगीन फ्रूट बाउल', 'ৰঙীন ফলৰ বাটি', 'রঙিন ফলের বাটি'),
    goalCount: 5,
    finishBanner: L('Yum! A colourful vitamin-packed fruit salad!', 'स्वादिष्ट! रंग-बिरंगा पौष्टिक फ्रूट सलाद तैयार है!', 'সোৱাদ! ৰঙীন ভিটামিনযুক্ত ফলৰ চালাদ সাজু!', 'আহা! রঙিন আর পুষ্টিকর ফলের সালাদ তৈরি!'),
    pieces: [
      { id: 'apple', emoji: '🍎', label: L('Apple Slices', 'सेब के टुकड़े', 'আপেল', 'আপেলের টুকরো'), cheer: L('Crisp red crunch!', 'कुरकुरे लाल सेब!', 'মচমচীয়া আপেল!', 'মচমচে লাল আপেল!') },
      { id: 'banana', emoji: '🍌', label: L('Banana Coins', 'केले के टुकड़े', 'কল', 'কলার টুকরো'), cheer: L('Creamy sweet bites!', 'मीठे केले मिल गए!', 'মিঠা কল মিলিল!', 'মিষ্টি কলা যোগ হলো!') },
      { id: 'mango', emoji: '🥭', label: L('Mango Cubes', 'आम के टुकड़े', 'আম', 'আমের টুকরো'), cheer: L('Golden summer sweetness!', 'सुनहरे मीठे आम!', 'সোণালী মিঠা আম!', 'সোনালি মিষ্টি আম!') },
      { id: 'grapes', emoji: '🍇', label: L('Juicy Grapes', 'रसीले अंगूर', 'আঙুৰ', 'রসালো আঙুর'), cheer: L('Pop-in-mouth purple grapes!', 'मीठे रसीले अंगूर!', 'ৰসাল আঙুৰ!', 'মিষ্টি রসালো আঙুর!') },
      { id: 'kiwi', emoji: '🥝', label: L('Green Kiwi', 'हरी कीवी', 'কিৱি', 'সবুজ কিউই'), cheer: L('Tangy emerald stars!', 'चटपटी हरी कीवी!', 'সেউজীয়া কিৱি!', 'টক-মিষ্টি সবুজ কিউই!') },
      { id: 'melon', emoji: '🍉', label: L('Watermelon Stars', 'तरबूज़', 'তৰমুজ', 'তরমুজ'), cheer: L('Cool splashy melon!', 'ठंडा मीठा तरबूज़!', 'ঠাণ্ডা তৰমুজ!', 'ঠান্ডা মিষ্টি তরমুজ!') },
    ],
  },
  'fun-feed-pets': {
    id: 'fun-feed-pets',
    stageBg: 'bg-emerald-50',
    baseEmoji: '🐾',
    stageLabel: L('Happy Pet Corner', 'प्यारे पालतू जानवर', 'পোহনীয়া জন্তুৰ কোণ', 'পোষা প্রাণীদের কোণ'),
    goalCount: 5,
    finishBanner: L('Every pet has a full tummy and a happy wag!', 'सभी पालतू दोस्तों का पेट भर गया और वे खुश हैं!', 'সকলো পোহনীয়া বন্ধু খাই-বৈ আনন্দিত হ’ল!', 'সব পোষা প্রাণী পেট ভরে খেয়ে খুব খুশি!'),
    pieces: [
      { id: 'bunny', emoji: '🥕', label: L('Carrot for Bunny', 'खरगोश के लिए गाजर', 'খৰগোচৰ বাবে গাজৰ', 'খরগোশের গাজর'), cheer: L('Bunny nibbles happily! 🐰', 'खरगोश मज़े से खा रहा है! 🐰', 'খৰগোচে আনন্দে খাইছে! 🐰', 'খরগোশ কুটকুট করে খাচ্ছে! 🐰') },
      { id: 'cat', emoji: '🥛', label: L('Milk for Kitty', 'बिल्ली का दूध', 'মেকুৰীৰ গাখীৰ', 'বিড়ালের দুধ'), cheer: L('Purr! Kitty loves it! 🐱', 'बिल्ली म्याऊँ कहकर खुश हुई! 🐱', 'মেকুৰীয়ে মিউ কৈ হাঁহিলে! 🐱', 'বিড়াল খুশি হয়ে মিউ বলল! 🐱') },
      { id: 'dog', emoji: '🦴', label: L('Treat for Puppy', 'पिल्ले का बिस्कुट', 'কুকুৰৰ বিস্কুট', 'কুকুরছানার খাবার'), cheer: L('Woof! Wagging tail! 🐶', 'पिल्ला पूँछ हिला रहा है! 🐶', 'কুকুৰ পোৱালিয়ে নেজ লৰাইছে! 🐶', 'কুকুরছানা আনন্দে লেজ নাড়ছে! 🐶') },
      { id: 'bird', emoji: '🌾', label: L('Seeds for Parrot', 'तोते के दाने', 'ভাটৌৰ গুটি', 'টিয়ার দানা'), cheer: L('Chirp chirp thank you! 🦜', 'तोता मीठा बोल रहा है! 🦜', 'ভাটৌৱে ধন্যবাদ কৈছে! 🦜', 'টিয়া কিচিরমিচির করে ধন্যবাদ দিল! 🦜') },
      { id: 'fish', emoji: '🐠', label: L('Flakes for Goldfish', 'मछली का दाना', 'মাছৰ আহাৰ', 'মাছের খাবার'), cheer: L('Bloop bloop happy bubbles! 🐟', 'मछली बुलबुले बना रही है! 🐟', 'মাছে পানীত বুৰবুৰণি তুলিছে! 🐟', 'মাছ আনন্দে বুদবুদ তুলছে! 🐟') },
      { id: 'turtle', emoji: '🥬', label: L('Lettuce for Turtle', 'कछुए के पत्ते', 'কাছৰ বাবে পাত', 'কচ্ছপের পাতা'), cheer: L('Crunchy green leaf! 🐢', 'कछुआ धीरे-धीरे खा रहा है! 🐢', 'কাছে লাহে লাহে খাইছে! 🐢', 'কচ্ছপ ধীরে ধীরে খাচ্ছে! 🐢') },
    ],
  },
  'fun-tidy-toyroom': {
    id: 'fun-tidy-toyroom',
    stageBg: 'bg-yellow-50',
    baseEmoji: '🧸',
    stageLabel: L('Neat Toy Shelf', 'साफ़ खिलौना शेल्फ़', 'পৰিপাটি খেলনাৰ আলমাৰী', 'পরিপাটি খেলনার তাক'),
    goalCount: 5,
    finishBanner: L('Sparkling clean room! What a super helper!', 'कमरा एकदम चमक गया! आप बहुत अच्छे मददगार हैं!', 'কোঠাটো জিলিকি উঠিল! তুমি বৰ ভাল সহায়কাৰী!', 'ঘর একদম ঝকঝকে! তুমি দারুণ সাহায্যকারী!'),
    pieces: [
      { id: 'teddy', emoji: '🧸', label: L('Place Teddy Bear', 'टेडी बियर रखें', 'টেডী বিয়েৰ থোৱা', 'টেডি বিয়ার রাখো'), cheer: L('Teddy sits neatly on the shelf!', 'टेडी आराम से बैठ गया!', 'টেডী ধুনীয়াকৈ বহিল!', 'টেডি সুন্দর করে বসল!') },
      { id: 'blocks', emoji: '🧱', label: L('Stack Blocks', 'ब्लॉक्स सजाएँ', 'ব্লক সজোৱা', 'ব্লক সাজাও'), cheer: L('Neat colourful tower!', 'ब्लॉक्स बॉक्स में रखे!', 'ব্লকবোৰ পৰিপাটিকৈ সজোৱা হ’ল!', 'ব্লকগুলো সুন্দর করে সাজানো হলো!') },
      { id: 'books', emoji: '📚', label: L('Line Up Books', 'किताबें सजाएँ', 'কিতাপ সজোৱা', 'বইগুলো সাজাও'), cheer: L('Storybooks ready for bedtime!', 'किताबें कतार में लग गईं!', 'কিতাপবোৰ শাৰী পাতি থাকিল!', 'বইগুলো সার বেঁধে সাজানো হলো!') },
      { id: 'ball', emoji: '⚽', label: L('Basket the Ball', 'गेंद टोकरी में', 'বল খৰাহীত থোৱা', 'বল ঝুড়িতে রাখো'), cheer: L('No tripping on rolling balls!', 'गेंद अपनी जगह पहुँच गई!', 'বল নিজৰ ঠাইত থাকিল!', 'বল একদম ঠিক জায়গায় থাকল!') },
      { id: 'crayons', emoji: '🖍️', label: L('Box the Crayons', 'क्रेयॉन डिब्बे में', 'ক্ৰেয়ন বাকচত থোৱা', 'রং পেন্সিল বক্সে রাখো'), cheer: L('Every colour safe inside!', 'सभी रंग सुरक्षित रखे गए!', 'সকলো ৰং সুৰক্ষিত!', 'সব রং সুন্দর করে গুছিয়ে রাখা হলো!') },
      { id: 'car', emoji: '🚗', label: L('Park Toy Car', 'खिलौना कार पार्क करें', 'খেলনা গাড়ী ৰখা', 'খেলনা গাড়ি পার্ক করো'), cheer: L('Beep beep! Parked neatly!', 'खिलौना कार पार्क हो गई!', 'খেলনা গাড়ী পৰিপাটিকৈ ৰাখিলে!', 'পিঁপ পিঁপ! গাড়ি সুন্দর করে পার্ক হলো!') },
    ],
  },
  'fun-friendly-monster': {
    id: 'fun-friendly-monster',
    stageBg: 'bg-violet-50',
    baseEmoji: '👾',
    stageLabel: L('Silly Monster Studio', 'प्यारा मॉन्स्टर स्टूडियो', 'মজাৰ মন্সটাৰ ষ্টুডিঅ’', 'মজার বন্ধু দানব স্টুডিও'),
    goalCount: 5,
    finishBanner: L('Giggle time! Meet your new goofy best friend!', 'हाहा! आपका प्यारा और मज़ाकिया दोस्त तैयार है!', 'হাহা! তোমাৰ নতুন মজাৰ বন্ধু সাজু হ’ল!', 'খিলখিল হাসি! তোমার নতুন মজার বন্ধু তৈরি!'),
    pieces: [
      { id: 'eyes', emoji: '👀', label: L('Googly Eyes', 'बड़ी आँखें', 'ডাঙৰ চকু', 'বড় বড় চোখ'), cheer: L('Wiggly silly eyes!', 'मज़ेदार गोल आँखें!', 'মজাৰ ঘূৰণীয়া চকু!', 'মজার গোল গোল চোখ!') },
      { id: 'crown', emoji: '👑', label: L('Tiny Crown', 'नन्हा ताज', 'সৰু মুকুট', 'ছোট্ট মুকুট'), cheer: L('King of giggles!', 'हँसी का राजा!', 'হাঁহিৰ ৰজা!', 'হাসির রাজা!') },
      { id: 'glasses', emoji: '🕶️', label: L('Cool Shades', 'चश्मा', 'চশমা', 'রোদচশমা'), cheer: L('Super cool style!', 'बहुत बढ़िया स्टाइल!', 'বৰ ধুনীয়া ষ্টাইল!', 'দারুণ স্টাইল!') },
      { id: 'wings', emoji: '🦋', label: L('Flutter Wings', 'रंगीन पंख', 'ৰঙীন পাখি', 'রঙিন ডানা'), cheer: L('Flutters like a butterfly!', 'तितली जैसे पंख!', 'পখিলাৰ দৰে পাখি!', 'প্রজাপতির মতো ডানা!') },
      { id: 'guitar', emoji: '🎸', label: L('Mini Guitar', 'छोटा गिटार', 'সৰু গীটাৰ', 'ছোট্ট গিটার'), cheer: L('Strum strum happy song!', 'मीठा गाना बज उठा!', 'মিঠা গান বাজি উঠিল!', 'মিষ্টি গান বেজে উঠল!') },
      { id: 'bowtie', emoji: '🎀', label: L('Polka Bowtie', 'बो-टाई', 'ফিতা', 'বো-টাই'), cheer: L('Dressed for a giggle party!', 'पार्टी के लिए तैयार!', 'পাৰ্টিৰ বাবে সাজু!', 'মজার পার্টির জন্য একদম তৈরি!') },
    ],
  },
  'fun-dream-treehouse': {
    id: 'fun-dream-treehouse',
    stageBg: 'bg-teal-50',
    baseEmoji: '🌳',
    stageLabel: L('Oak Tree Branches', 'बड़े पेड़ की डाल', 'ডাঙৰ গছৰ ডাল', 'বড় গাছের ডাল'),
    goalCount: 5,
    finishBanner: L('Welcome to the cosiest storybook treehouse ever!', 'वाह! दुनिया का सबसे प्यारा ट्रीहाउस तैयार है!', 'আহা! আটাইতকৈ ধুনীয়া ট্ৰী-হাউছ সাজু হ’ল!', 'বাহ! সবচেয়ে মিষ্টি রূপকথার ট্রি-হাউস তৈরি!'),
    pieces: [
      { id: 'ladder', emoji: '🪜', label: L('Rope Ladder', 'रस्सी की सीढ़ी', 'জখলা', 'দড়ির মই'), cheer: L('Climb safely up the oak tree!', 'पेड़ पर चढ़ने की सीढ़ी!', 'গছত উঠিবলৈ জখলা!', 'গাছে ওঠার দারুণ মই!') },
      { id: 'lantern', emoji: '🏮', label: L('Warm Lantern', 'चमकती लालटेन', 'পোহৰৰ চাকি', 'আলোর লণ্ঠন'), cheer: L('Golden evening glow!', 'प्यारी सुनहरी रोशनी!', 'ধুনীয়া সোণালী পোহৰ!', 'মিষ্টি সোনালি আলো!') },
      { id: 'bookshelf', emoji: '📚', label: L('Reading Nook', 'कहानियों का कोना', 'সাধুৰ কিতাপ', 'গল্পের বইয়ের কোণ'), cheer: L('Cosy pile of picture books!', 'तस्वीरों वाली कहानियाँ!', 'ছবি থকা সাধু কিতাপ!', 'ছবিওয়ালা গল্পের বই!') },
      { id: 'telescope', emoji: '🔭', label: L('Bird Telescope', 'दूरबीन', 'দূৰবীণ', 'দূরবীন'), cheer: L('Spot singing birds & stars!', 'चिड़ियाँ और तारे देखें!', 'চৰাই আৰু তৰা চাবলৈ!', 'পাখি আর তারা দেখার জন্য!') },
      { id: 'flag', emoji: '🚩', label: L('Club Flag', 'दोस्ती का झंडा', 'বন্ধুত্বৰ পতাকা', 'বন্ধুত্বের পতাকা'), cheer: L('Flutters high in the breeze!', 'हवा में लहराता झंडा!', 'বতাহত উৰি থকা পতাকা!', 'বাতাসে পতপত করে ওড়ে!') },
      { id: 'owl', emoji: '🦉', label: L('Owl Neighbour', 'उल्लू दोस्त', 'ফেঁচা বন্ধু', 'পেঁচা বন্ধু'), cheer: L('Hoo-hoo! Welcome neighbour!', 'हू-हू! प्यारा पड़ोसी उल्लू!', 'মৰমলগা চুবুৰীয়া ফেঁচা!', 'মিষ্টি প্রতিবেশী পেঁচা!') },
    ],
  },
};

// =========================================================================
// 3. 10 FUN RIDDLES & MYSTERY DETECTIVE ACTIVITIES (5 Riddles Each = 50 Riddles!)
// =========================================================================
export const FUN_RIDDLES: Record<FunRiddleId, FunRiddleQuestion[]> = {
  'fun-animal-riddles': [
    {
      clue: L('I have a long trunk, big flapping ears, and love spraying water!', 'मेरी लंबी सूँड़ और बड़े कान हैं, मुझे पानी से खेलना पसंद है!', 'মোৰ দীঘল শুঁড় আৰু ডাঙৰ কাণ আছে, পানীৰে খেলি ভাল পাওঁ!', 'আমার লম্বা শুঁড় আর বড় কান আছে, জল ছিটিয়ে খেলতে ভালোবাসি!'),
      hint: L('I am the biggest land animal!', 'मैं ज़मीन का सबसे बड़ा जानवर हूँ!', 'মই স্থলভাগৰ আটাইতকৈ ডাঙৰ প্ৰাণী!', 'আমি ডাঙার সবচেয়ে বড় প্রাণী!'),
      options: [
        { emoji: '🐘', label: L('Elephant', 'हाथी', 'হাতী', 'হাতি') },
        { emoji: '🐰', label: L('Rabbit', 'खरगोश', 'খৰগোচ', 'খরগোশ') },
        { emoji: '🐸', label: L('Frog', 'मेंढक', 'ভেকুলী', 'ব্যাঙ') },
        { emoji: '🦆', label: L('Duck', 'बत्तख', 'হাঁহ', 'হাঁস') },
      ],
      correctIndex: 0,
    },
    {
      clue: L('I am super tall with brown spots and eat leaves from treetops!', 'मैं बहुत लंबा हूँ और ऊँचे पेड़ों की पत्तियाँ खाता हूँ!', 'মই বৰ ওখ আৰু ওখ গছৰ পাত খাওঁ!', 'আমি খুব লম্বা আর উঁচু গাছের পাতা খাই!'),
      hint: L('I have the longest neck!', 'मेरी गर्दन सबसे लंबी होती है!', 'মোৰ ডিঙি আটাইতকৈ দীঘল!', 'আমার গলা সবচেয়ে লম্বা!'),
      options: [
        { emoji: '🐢', label: L('Turtle', 'कछुआ', 'কাছ', 'কচ্ছপ') },
        { emoji: '🦒', label: L('Giraffe', 'जिराफ़', 'জিৰাফ', 'জিরাফ') },
        { emoji: '🐱', label: L('Cat', 'बिल्ली', 'মেকুৰী', 'বিড়াল') },
        { emoji: '🐶', label: L('Dog', 'कुत्ता', 'কুকুৰ', 'কুকুর') },
      ],
      correctIndex: 1,
    },
    {
      clue: L('I buzz around colourful flowers and make sweet golden honey!', 'मैं फूलों के पास गुनगुनाती हूँ और मीठा शहद बनाती हूँ!', 'মই ফুলৰ ওচৰত গুণগুণাওঁ আৰু মৌজোল বনাওঁ!', 'আমি ফুলে ফুলে গুনগুন করি আর মিষ্টি মধু বানাই!'),
      hint: L('I have yellow and black stripes!', 'मेरे शरीर पर पीली और काली धारियाँ हैं!', 'মোৰ গাত হালধীয়া আৰু ক’লা আঁক আছে!', 'আমার গায়ে হলুদ আর কালো ডোরা আছে!'),
      options: [
        { emoji: '🐟', label: L('Fish', 'मछली', 'মাছ', 'মাছ') },
        { emoji: '🐻', label: L('Bear', 'भालू', 'ভালুক', 'ভালুক') },
        { emoji: '🐝', label: L('Bee', 'मधुमक्खी', 'মৌমাখি', 'মৌমাছি') },
        { emoji: '🐴', label: L('Horse', 'घोड़ा', 'ঘোঁৰা', 'ঘোড়া') },
      ],
      correctIndex: 2,
    },
    {
      clue: L('I have a hard round shell on my back and walk nice and slow!', 'मेरी पीठ पर सख़्त खोल है और मैं धीरे-धीरे चलता हूँ!', 'মোৰ পিঠিত টান খোলা আছে আৰু মই লাহে লাহে খোজ কাঢ়োঁ!', 'আমার পিঠে শক্ত খোলস আছে আর আমি ধীরে ধীরে হাঁটি!'),
      hint: L('I can tuck my head inside my shell!', 'मैं अपना सिर खोल के अंदर छिपा सकता हूँ!', 'মই মূৰটো খোলাৰ ভিতৰত লুকুৱাব পাৰোঁ!', 'আমি মাথাটা খোলসের ভেতর লুকাতে পারি!'),
      options: [
        { emoji: '🦁', label: L('Lion', 'शेर', 'সিংহ', 'সিংহ') },
        { emoji: '🐵', label: L('Monkey', 'बंदर', 'বান্দৰ', 'বানর') },
        { emoji: '🦉', label: L('Owl', 'उल्लू', 'ফেঁচা', 'পেঁচা') },
        { emoji: '🐢', label: L('Turtle', 'कछुआ', 'কাছ', 'কচ্ছপ') },
      ],
      correctIndex: 3,
    },
    {
      clue: L('I am green, sit on lily pads, and say ribbit-ribbit!', 'मैं हरा हूँ, पानी के पास रहता हूँ और टर्र-टर्र बोलता हूँ!', 'মই সেউজীয়া, পানীৰ কাষত থাকোঁ আৰু টোৰ-টোৰকৈ মাতোঁ!', 'আমি সবুজ, পদ্মপাতায় বসি আর ঘ্যাঙর ঘ্যাং ডাকি!'),
      hint: L('I leap high with strong back legs!', 'मैं बहुत ऊँचा कूदता हूँ!', 'মই বৰ ওখকৈ জঁপিয়াওঁ!', 'আমি খুব উঁচু করে লাফাই!'),
      options: [
        { emoji: '🐸', label: L('Frog', 'मेंढक', 'ভেকুলী', 'ব্যাঙ') },
        { emoji: '🐄', label: L('Cow', 'गाय', 'গৰু', 'গরু') },
        { emoji: '🦊', label: L('Fox', 'लोमड़ी', 'শিয়াল', 'শেয়াল') },
        { emoji: '🐑', label: L('Sheep', 'भेड़', 'ভেড়া', 'ভেড়া') },
      ],
      correctIndex: 0,
    },
  ],
  'fun-fruit-riddles': [
    {
      clue: L('I am yellow, curved like a smile, and monkeys love to peel me!', 'मैं पीला और मुड़ा हुआ हूँ, बंदर मुझे छीलकर खाते हैं!', 'মই হালধীয়া, হাঁহিৰ দৰে বেঁকা, বান্দৰে মোক বৰ ভাল পায়!', 'আমি হলুদ, হাসির মতো বাঁকা, বানর আমাকে খেতে খুব ভালোবাসে!'),
      hint: L('Peel my yellow jacket first!', 'पहले मेरा पीला छिलका उतारें!', 'প্ৰথমে মোৰ হালধীয়া বাকলি গুচাবা!', 'আগে আমার হলুদ খোসা ছাড়াও!'),
      options: [
        { emoji: '🍌', label: L('Banana', 'केला', 'কল', 'কলা') },
        { emoji: '🍎', label: L('Apple', 'सेब', 'আপেল', 'আপেল') },
        { emoji: '🍇', label: L('Grapes', 'अंगूर', 'আঙুৰ', 'আঙুর') },
        { emoji: '🍐', label: L('Pear', 'नाशपाती', 'নাচপতি', 'নাশপাতি') },
      ],
      correctIndex: 0,
    },
    {
      clue: L('I am big, green outside, juicy red inside with tiny black seeds!', 'मैं बाहर से हरा और अंदर से लाल रसीला हूँ, मेरे अंदर काले बीज हैं!', 'মই বাহিৰত সেউজীয়া আৰু ভিতৰত ৰঙা ৰসাল, ক’লা গুটি আছে!', 'আমি বাইরে সবুজ, ভেতরে রসালো লাল আর ছোট্ট কালো বীজ!'),
      hint: L('Awesome to eat on a hot summer day!', 'गर्मियों में ठंडा-ठंडा खाने में मज़ा आता है!', 'গৰমৰ দিনত খাবলৈ বৰ ভাল!', 'গরমের দিনে ঠান্ডা ঠান্ডা খেতে দারুণ!'),
      options: [
        { emoji: '🍊', label: L('Orange', 'संतरा', 'কমলা', 'কমলালেবু') },
        { emoji: '🍉', label: L('Watermelon', 'तरबूज़', 'তৰমুজ', 'তরমুজ') },
        { emoji: '🍒', label: L('Cherry', 'चेरी', 'চেৰী', 'চেরি') },
        { emoji: '🍋', label: L('Lemon', 'नींबू', 'নেমু', 'লেবু') },
      ],
      correctIndex: 1,
    },
    {
      clue: L('I am bright yellow, super sour, and make yummy summer lemonade!', 'मैं पीला और खट्टा हूँ, मुझसे ठंडा नींबू पानी बनता है!', 'মই হালধীয়া আৰু টেঙা, মোৰ পৰা চৰবত বনোৱা হয়!', 'আমি হলুদ আর টক, আমাকে দিয়ে ঠান্ডা শরবত বানানো হয়!'),
      hint: L('Squeeze me into cool water with sugar!', 'मुझे पानी में निचोड़ते हैं!', 'পানীত মোৰ ৰস চেপি দিয়া হয়!', 'জলে রস চিপে চিনি মেশালেই দারুণ শরবত!'),
      options: [
        { emoji: '🥭', label: L('Mango', 'आम', 'আম', 'আম') },
        { emoji: '🍓', label: L('Strawberry', 'स्ट्रॉबेरी', 'ষ্ট্ৰবেৰী', 'স্ট্রবেরি') },
        { emoji: '🍋', label: L('Lemon', 'नींबू', 'নেমু', 'লেবু') },
        { emoji: '🍑', label: L('Peach', 'आड़ू', 'আৰু', 'পিচ') },
      ],
      correctIndex: 2,
    },
    {
      clue: L('I wear a spiky green crown on my head and taste sweet and tangy!', 'मेरे सिर पर हरी पत्तियों का ताज है और मेरा स्वाद खट्टा-मीठा है!', 'মোৰ মূৰত সেউজীয়া পাতৰ মুকুট আছে, সোৱাদ টেঙা-মিঠা!', 'আমার মাথায় সবুজ পাতার মুকুট আছে আর স্বাদ টক-মিষ্টি!'),
      hint: L('My name has "apple" in it, though I am tropical!', 'मेरे नाम में अनानास आता है!', 'মোক আনাৰস বুলি কয়!', 'আমাকে আনারস বলে!'),
      options: [
        { emoji: '🍇', label: L('Grapes', 'अंगूर', 'আঙুৰ', 'আঙুর') },
        { emoji: '🥝', label: L('Kiwi', 'कीवी', 'কিৱি', 'কিউই') },
        { emoji: '🍎', label: L('Apple', 'सेब', 'আপেল', 'আপেল') },
        { emoji: '🍍', label: L('Pineapple', 'अनानास', 'আনাৰস', 'আনারস') },
      ],
      correctIndex: 3,
    },
    {
      clue: L('I grow in bunches of tiny round purple or green balls!', 'मैं छोटे गोल गुच्छों में उगता हूँ!', 'মই সৰু গোল থোকত ধৰোঁ!', 'আমি ছোট ছোট গোল দানার থোকায় ধরি!'),
      hint: L('Dried ones become sweet raisins!', 'सुखाने पर मुझसे किशमिश बनती है!', 'শুকুৱালে মোৰ পৰা কিচমিচ হয়!', 'শুকালে আমাকে দিয়ে কিশমিশ হয়!'),
      options: [
        { emoji: '🍇', label: L('Grapes', 'अंगूर', 'আঙুৰ', 'আঙুর') },
        { emoji: '🥥', label: L('Coconut', 'नारियल', 'নাৰিকল', 'নারকেল') },
        { emoji: '🍐', label: L('Pear', 'नाशपाती', 'নাচপতি', 'নাশপাতি') },
        { emoji: '🍉', label: L('Watermelon', 'तरबूज़', 'তৰমুজ', 'তরমুজ') },
      ],
      correctIndex: 0,
    },
  ],
  'fun-sky-riddles': [
    {
      clue: L('I wake you up every morning with golden light and warm rays!', 'मैं हर सुबह सुनहरी रोशनी के साथ तुम्हें जगाता हूँ!', 'মই প্ৰতিদিনে পুৱা সোণালী পোহৰেৰে তোমাক জগাওঁ!', 'আমি রোজ সকালে সোনালি আলোয় তোমাকে ঘুম ভাঙাই!'),
      hint: L('I shine brightly during daytime!', 'मैं दिन में चमकता हूँ!', 'মই দিনত জিলিকোঁ!', 'আমি দিনের বেলা জ্বলজ্বল করি!'),
      options: [
        { emoji: '☀️', label: L('Sun', 'सूरज', 'বেলি', 'সূর্য') },
        { emoji: '🌙', label: L('Moon', 'चाँद', 'জোন', 'চাঁদ') },
        { emoji: '❄️', label: L('Snow', 'बर्फ़', 'বৰফ', 'বরফ') },
        { emoji: '☁️', label: L('Cloud', 'बादल', 'ডাৱৰ', 'মেঘ') },
      ],
      correctIndex: 0,
    },
    {
      clue: L('I paint 7 bright colours across the sky after rain and sun meet!', 'बारिश और धूप मिलने पर मैं आकाश में 7 रंग बिखेरता हूँ!', 'বৰষুণ আৰু ৰ’দ মিলিলে মই আকাশত ৭টা ৰং আঁকোঁ!', 'বৃষ্টি আর রোদ মিললে আমি আকাশে ৭টি রঙের আঁকি!'),
      hint: L('I curve like a colourful bridge!', 'मैं रंगीन पुल जैसा दिखता हूँ!', 'মই ৰঙীন দলঙৰ দৰে দেখোঁ!', 'আমাকে দেখতে রঙিন সাঁকোর মতো!'),
      options: [
        { emoji: '⚡', label: L('Lightning', 'बिजली', 'বিজুলী', 'বিদ্যুৎ') },
        { emoji: '🌈', label: L('Rainbow', 'इंद्रधनुष', 'ৰামধেনু', 'রংধনু') },
        { emoji: '💨', label: L('Wind', 'हवा', 'বতাহ', 'বাতাস') },
        { emoji: '⭐', label: L('Star', 'तारा', 'তৰা', 'তারা') },
      ],
      correctIndex: 1,
    },
    {
      clue: L('I drift across the blue sky like fluffy white cotton pillows!', 'मैं नीले आसमान में रुई के तकिये जैसा तैरता हूँ!', 'মই নীলা আকাশত কপাহৰ দৰে ভাহি ফুৰোঁ!', 'আমি নীল আকাশে সাদা তুলোর বালিশের মতো ভেসে বেড়াই!'),
      hint: L('Raindrops fall down from me!', 'मुझसे बारिश की बूँदें बरसती हैं!', 'মোৰ পৰা বৰষুণ পৰে!', 'আমার থেকেই বৃষ্টির ফোঁটা ঝরে!'),
      options: [
        { emoji: '🚀', label: L('Rocket', 'रॉकेट', 'ৰকেট', 'রকেট') },
        { emoji: '☀️', label: L('Sun', 'सूरज', 'বেলি', 'সূর্য') },
        { emoji: '☁️', label: L('Cloud', 'बादल', 'ডাৱৰ', 'মেঘ') },
        { emoji: '🌙', label: L('Moon', 'चाँद', 'জোন', 'চাঁদ') },
      ],
      correctIndex: 2,
    },
    {
      clue: L('We twinkle by the thousands in the dark night sky!', 'हम रात के आसमान में हज़ारों की संख्या में टिमटिमाते हैं!', 'আমি ৰাতিৰ আকাশত হাজাৰ হাজাৰ হৈ তিৰবিৰাওঁ!', 'আমরা রাতের আকাশে হাজার হাজার হয়ে ঝিকমিক করি!'),
      hint: L('You sing "Twinkle, twinkle" about us!', 'आप हमारे लिए टिमटिम गाना गाते हैं!', 'আমাৰ বিষয়ে গান গোৱা হয়!', 'আমাদের নিয়ে মজার ছড়া গাওয়া হয়!'),
      options: [
        { emoji: '🌧️', label: L('Rain', 'बारिश', 'বৰষুণ', 'বৃষ্টি') },
        { emoji: '☁️', label: L('Cloud', 'बादल', 'ডাৱৰ', 'মেঘ') },
        { emoji: '🌈', label: L('Rainbow', 'इंद्रधनुष', 'ৰামধেনু', 'রংধনু') },
        { emoji: '⭐', label: L('Stars', 'तारे', 'তৰা', 'তারা') },
      ],
      correctIndex: 3,
    },
    {
      clue: L('I change shape from a thin banana slice to a big bright circle each month!', 'मैं हर महीने पतले चाँद से गोल पूरा चाँद बन जाता हूँ!', 'মই প্ৰতি মাহে কাঁচিৰ পৰা পূৰ্ণ গোল হৈ যাওঁ!', 'আমি প্রতি মাসে সরু ফালি থেকে গোল পূর্ণিমা হয়ে যাই!'),
      hint: L('I glow softly at bedtime!', 'मैं रात में चमकता हूँ!', 'মই ৰাতি পোহৰ দিওঁ!', 'আমি রাতের বেলা মিষ্টি আলো দিই!'),
      options: [
        { emoji: '🌙', label: L('Moon', 'चाँद', 'জোন', 'চাঁদ') },
        { emoji: '☀️', label: L('Sun', 'सूरज', 'বেলি', 'সূর্য') },
        { emoji: '🌪️', label: L('Breeze', 'हवा', 'বতাহ', 'বাতাস') },
        { emoji: '❄️', label: L('Snowflake', 'बर्फ़', 'বৰফ', 'বরফ') },
      ],
      correctIndex: 0,
    },
  ],
  'fun-home-riddles': [
    {
      clue: L('I have a round face and two hands, and I go tick-tock all day!', 'मेरा गोल चेहरा और दो सुइयाँ हैं, मैं टिक-टॉक करता हूँ!', 'মোৰ ঘূৰণীয়া মুখ আৰু দুটা কাঁটা আছে, টিক-টক শব্দ কৰোঁ!', 'আমার গোল মুখ আর দুটো কাঁটা আছে, সারাদিন টিক-টক করি!'),
      hint: L('I tell you when it is playtime!', 'मैं समय बताता हूँ!', 'মই সময় কওঁ!', 'আমি সময় বলে দিই!'),
      options: [
        { emoji: '⏰', label: L('Clock', 'घड़ी', 'ঘড়ী', 'ঘড়ি') },
        { emoji: '🪑', label: L('Chair', 'कुर्सी', 'চকী', 'চেয়ার') },
        { emoji: '🛏️', label: L('Bed', 'बिस्तर', 'বিছনা', 'বিছানা') },
        { emoji: '🥣', label: L('Bowl', 'कटोरी', 'বাটি', 'বাটি') },
      ],
      correctIndex: 0,
    },
    {
      clue: L('You squeeze minty paste on me to make your smile sparkle!', 'मुझ पर पेस्ट लगाकर तुम अपने दाँत चमकाते हो!', 'মোৰ ওপৰত পেষ্ট লগাই তুমি দাঁত ঘঁহা!', 'আমার ওপর পেস্ট লাগিয়ে তুমি দাঁত ঝকঝকে করো!'),
      hint: L('Use me morning and night!', 'सुबह और रात मुझे इस्तेमाल करते हैं!', 'পুৱা আৰু ৰাতি ব্যৱহাৰ কৰা!', 'সকাল আর রাতে আমাকে ব্যবহার করো!'),
      options: [
        { emoji: '🥄', label: L('Spoon', 'चम्मच', 'চামুচ', 'চামচ') },
        { emoji: '🪥', label: L('Toothbrush', 'टूथब्रश', 'টুথব্ৰাছ', 'টুথব্রাশ') },
        { emoji: '🔑', label: L('Key', 'चाबी', 'চাবি', 'চাবি') },
        { emoji: '📚', label: L('Book', 'किताब', 'কিতাপ', 'বই') },
      ],
      correctIndex: 1,
    },
    {
      clue: L('I open wide when raindrops fall so your head stays cosy and dry!', 'बारिश आने पर मैं खुल जाता हूँ ताकि तुम भीगो नहीं!', 'বৰষুণ আহিলে মই মেল খাই তোমাক বচাওঁ!', 'বৃষ্টি পড়লে আমি খুলে যাই যাতে তুমি না ভেজো!'),
      hint: L('Hold my curved handle!', 'मेरा मुड़ा हुआ हैंडल पकड़ो!', 'মোৰ নালডাল ধৰা!', 'আমার বাঁকা হাতল ধরো!'),
      options: [
        { emoji: '💡', label: L('Lamp', 'लैंप', 'লেম্প', 'ল্যাম্প') },
        { emoji: '🧼', label: L('Soap', 'साबुन', 'চাবোন', 'সাবান') },
        { emoji: '☂️', label: L('Umbrella', 'छाता', 'ছাতি', 'ছাতা') },
        { emoji: '🧣', label: L('Scarf', 'मफलर', 'মাফলাৰ', 'মাফলার') },
      ],
      correctIndex: 2,
    },
    {
      clue: L('I have lots of pages full of pictures and tales, and never run out of battery!', 'मेरे पन्नों में सुंदर कहानियाँ और चित्र हैं!', 'মোৰ পাতবোৰত ছবি আৰু সাধু কথা ভৰি আছে!', 'আমার পাতায় পাতায় সুন্দর ছবি আর গল্প ভরা!'),
      hint: L('Open my cover to read!', 'मेरा कवर खोलकर पढ़ो!', 'মোৰ মলাট খুলি পঢ়া!', 'আমার মলাট খুলে পড়ো!'),
      options: [
        { emoji: '🧹', label: L('Broom', 'झाड़ू', 'ঝাড়ু', 'ঝাঁটা') },
        { emoji: '🪴', label: L('Plant', 'पौधा', 'গছ', 'গাছ') },
        { emoji: '👟', label: L('Shoe', 'जूता', 'জোতা', 'জুতো') },
        { emoji: '📖', label: L('Book', 'किताब', 'কিতাপ', 'বই') },
      ],
      correctIndex: 3,
    },
    {
      clue: L('You rest your sleepy head on me every night for sweet dreams!', 'हर रात मीठे सपनों के लिए तुम मुझ पर सिर रखते हो!', 'প্ৰতি ৰাতি মিঠা সপোন দেখিবলৈ মোৰ ওপৰত মূৰ থোৱা!', 'রোজ রাতে মিষ্টি স্বপ্নের জন্য আমার ওপর মাথা রাখো!'),
      hint: L('I am soft and fluffy on your bed!', 'मैं बिस्तर पर नरम-नरम रहता हूँ!', 'মই বিছনাত কোমল হৈ থাকোঁ!', 'আমি বিছানায় নরম হয়ে থাকি!'),
      options: [
        { emoji: '🛏️', label: L('Pillow & Bed', 'तकिया व बिस्तर', 'গাৰু আৰু বিছনা', 'বালিশ ও বিছানা') },
        { emoji: '🍳', label: L('Pan', 'तवा', 'কেৰাহী', 'কড়াই') },
        { emoji: '🚪', label: L('Door', 'दरवाज़ा', 'দুৱাৰ', 'দরজা') },
        { emoji: '🎒', label: L('Bag', 'बैग', 'বেগ', 'ব্যাগ') },
      ],
      correctIndex: 0,
    },
  ],
  'fun-helper-riddles': [
    {
      clue: L('I listen to your heartbeat with a stethoscope and help you feel better!', 'मैं स्टेथोस्कोप से आपकी धड़कन सुनती हूँ और ठीक होने में मदद करती हूँ!', 'মই ষ্টেথোস্কোপেৰে বুকু পৰীক্ষা কৰি তোমাক সুস্থ হ’বলৈ সহায় কৰোঁ!', 'আমি স্টেথোস্কোপ দিয়ে বুক পরীক্ষা করে তোমাকে সুস্থ হতে সাহায্য করি!'),
      hint: L('I work at a clinic or hospital!', 'मैं अस्पताल में काम करती हूँ!', 'মই চিকিৎসালয়ত কাম কৰোঁ!', 'আমি হাসপাতালে কাজ করি!'),
      options: [
        { emoji: '👩‍⚕️', label: L('Doctor', 'डॉक्टर', 'ডাক্তৰ', 'ডাক্তার') },
        { emoji: '👨‍🍳', label: L('Chef', 'रसोइया', 'ৰান্ধনী', 'রাঁধুনি') },
        { emoji: '👩‍✈️', label: L('Pilot', 'पायलट', 'পাইলট', 'পাইলট') },
        { emoji: '🧑‍🌾', label: L('Farmer', 'किसान', 'খেতিয়ক', 'কৃষক') },
      ],
      correctIndex: 0,
    },
    {
      clue: L('I grow rice, wheat, fruits, and fresh veggies in sunlit fields!', 'मैं धूप वाले खेतों में अनाज, फल और ताज़ी सब्ज़ियाँ उगाता हूँ!', 'মই পথাৰত ধান, ফল আৰু তাজা পাচলি উৎপাদন কৰোঁ!', 'আমি রোদমাখা মাঠে ধান, ফল আর তাজা সবজি ফলাই!'),
      hint: L('I drive a tractor on the farm!', 'मैं खेत में ट्रैक्टर चलाता हूँ!', 'মই খেতিপথাৰত ট্ৰেক্টৰ চলাওঁ!', 'আমি মাঠে ট্রাক্টর চালাই!'),
      options: [
        { emoji: '👩‍🏫', label: L('Teacher', 'शिक्षिका', 'শিক্ষয়িত্ৰী', 'শিক্ষিকা') },
        { emoji: '🧑‍🌾', label: L('Farmer', 'किसान', 'খেতিয়ক', 'কৃষক') },
        { emoji: '👩‍🚒', label: L('Firefighter', 'दमकलकर्मी', 'অগ্নিনিৰ্বাপক', 'দমকলকর্মী') },
        { emoji: '🎨', label: L('Artist', 'चित्रकार', 'চিত্ৰশিল্পী', 'শিল্পী') },
      ],
      correctIndex: 1,
    },
    {
      clue: L('I wear a tall white hat and cook warm, yummy meals in the kitchen!', 'मैं ऊँची सफ़ेद टोपी पहनकर स्वादिष्ट खाना पकाता हूँ!', 'মই বগা টুপী পিন্ধি সোৱাদযুক্ত আহাৰ ৰান্ধোঁ!', 'আমি উঁচু সাদা টুপি পরে সুস্বাদু খাবার রান্না করি!'),
      hint: L('My kitchen smells delicious!', 'मेरी रसोई से अच्छी खुशबू आती है!', 'মোৰ পাকঘৰৰ পৰা ভাল গোন্ধ ওলায়!', 'আমার রান্নাঘর থেকে দারুণ সুগন্ধ বের হয়!'),
      options: [
        { emoji: '👮', label: L('Police Officer', 'पुलिस अधिकारी', 'আৰক্ষী', 'পুলিশ') },
        { emoji: '📮', label: L('Post Carrier', 'डाकिया', 'ডাকোৱাল', 'ডাকপিয়ন') },
        { emoji: '👨‍🍳', label: L('Chef', 'शेफ़', 'ৰান্ধনী', 'রাঁধুনি') },
        { emoji: '👩‍🚀', label: L('Astronaut', 'अंतरिक्ष यात्री', 'মহাকাশচাৰী', 'মহাকাশচারী') },
      ],
      correctIndex: 2,
    },
    {
      clue: L('I help children learn letters, numbers, songs, and kindness at school!', 'मैं स्कूल में बच्चों को अक्षर, गिनती और अच्छी बातें सिखाती हूँ!', 'মই বিদ্যালয়ত ল’ৰা-ছোৱালীক আখৰ, গণিত আৰু ভাল কথা শিকাওঁ!', 'আমি স্কুলে শিশুদের অক্ষর, সংখ্যা আর ভালো কথা শেখাই!'),
      hint: L('I write on the classroom board!', 'मैं कक्षा के बोर्ड पर लिखती हूँ!', 'মই শ্ৰেণীকোঠাৰ ব’ৰ্ডত লিখোঁ!', 'আমি শ্রেণিকক্ষের বোর্ডে লিখি!'),
      options: [
        { emoji: '🧑‍🌾', label: L('Farmer', 'किसान', 'খেতিয়ক', 'কৃষক') },
        { emoji: '👩‍✈️', label: L('Pilot', 'पायलट', 'পাইলট', 'পাইলট') },
        { emoji: '🚒', label: L('Firefighter', 'दमकलकर्मी', 'অগ্নিনিৰ্বাপক', 'দমকলকর্মী') },
        { emoji: '👩‍🏫', label: L('Teacher', 'शिक्षिका', 'শিক্ষয়িত্ৰী', 'শিক্ষিকা') },
      ],
      correctIndex: 3,
    },
    {
      clue: L('I fly big aeroplanes safely high above the fluffy white clouds!', 'मैं बादलों के ऊपर बड़े हवाई जहाज़ उड़ाती हूँ!', 'মই ডাৱৰৰ ওপৰেৰে উৰাজাহাজ চলাওঁ!', 'আমি সাদা মেঘের ওপর দিয়ে বড় উড়োজাহাজ চালাই!'),
      hint: L('Look up in the sky when you hear a zoom!', 'आकाश में उड़ते विमान को देखो!', 'আকাশত উৰি যোৱা বিমানখন চোৱা!', 'আকাশে উড়ে যাওয়া বিমানের দিকে তাকাও!'),
      options: [
        { emoji: '👩‍✈️', label: L('Pilot', 'पायलट', 'পাইলট', 'পাইলট') },
        { emoji: '👩‍⚕️', label: L('Doctor', 'डॉक्टर', 'ডাক্তৰ', 'ডাক্তার') },
        { emoji: '👨‍🍳', label: L('Chef', 'शेफ़', 'ৰান্ধনী', 'রাঁধুনি') },
        { emoji: '🧑‍🎨', label: L('Painter', 'चित्रकार', 'চিত্ৰশিল্পী', 'চিত্রশিল্পী') },
      ],
      correctIndex: 0,
    },
  ],
  'fun-story-riddles': [
    {
      clue: L('I raced a fast hare slowly and steadily, and won by never giving up!', 'मैं खरगोश से धीरे-धीरे दौड़ा और लगातार चलकर जीत गया!', 'মই খৰগোচৰ লগত লাহে লাহে দৌৰি হাৰ নামানি জিকিলোঁ!', 'আমি খরগোশের সাথে ধীরে ধীরে দৌড়ে হাল না ছেড়ে জিতে গেলাম!'),
      hint: L('Slow and steady wins the race!', 'धीरे और लगातार चलने से जीत मिलती है!', 'ধীৰ আৰু স্থিৰ লোকে জয় লাভ কৰে!', 'ধীর ও স্থির হলেই জয় আসে!'),
      options: [
        { emoji: '🐢', label: L('Tortoise', 'कछुआ', 'কাছ', 'কচ্ছপ') },
        { emoji: '🦊', label: L('Fox', 'लोमड़ी', 'শিয়াল', 'শেয়াল') },
        { emoji: '🦁', label: L('Lion', 'शेर', 'সিংহ', 'সিংহ') },
        { emoji: '🦉', label: L('Owl', 'उल्लू', 'ফেঁচা', 'পেঁচা') },
      ],
      correctIndex: 0,
    },
    {
      clue: L('I dropped pebbles one by one into a pitcher so the water rose up!', 'मैंने घड़े में कंकड़ डालकर पानी ऊपर लाया और अपनी प्यास बुझाई!', 'মই কলহত শিলগুটি পেলাই পানী ওপৰলৈ আনি খালোঁ!', 'আমি কলসিতে নুড়ি পাথর ফেলে জল ওপরে তুলে তৃষ্ণা মেটালাম!'),
      hint: L('I am a clever black bird!', 'मैं एक चतुर काला पक्षी हूँ!', 'মই এটা চতুৰ ক’লা চৰাই!', 'আমি একটি বুদ্ধিমান কালো পাখি!'),
      options: [
        { emoji: '🦆', label: L('Duck', 'बत्तख', 'হাঁহ', 'হাঁস') },
        { emoji: '🐦‍⬛', label: L('Thirsty Crow', 'प्यासा कौआ', 'তৃষ্ণাতুৰ কাউৰী', 'তৃষ্ণার্ত কাক') },
        { emoji: '🦚', label: L('Peacock', 'मोर', 'ময়ূৰ', 'ময়ূর') },
        { emoji: '🦢', label: L('Swan', 'हंस', 'ৰাজহাঁহ', 'রাজহাঁস') },
      ],
      correctIndex: 1,
    },
    {
      clue: L('I was tiny, chewed through a big net, and saved my friend the Lion!', 'मैंने अपने छोटे दाँतों से जाल काटकर शेर दोस्त को बचाया!', 'মই জাল কাটি মোৰ বন্ধু সিংহক বচালোঁ!', 'আমি ছোট্ট দাঁত দিয়ে জাল কেটে আমার বন্ধু সিংহকে বাঁচালাম!'),
      hint: L('I squeak and love cheese!', 'मैं नन्हा चूहा हूँ!', 'মই সৰু এন্দুৰ!', 'আমি ছোট্ট ইঁদুর!'),
      options: [
        { emoji: '🐻', label: L('Bear', 'भालू', 'ভালুক', 'ভালুক') },
        { emoji: '🐘', label: L('Elephant', 'हाथी', 'হাতী', 'হাতি') },
        { emoji: '🐭', label: L('Little Mouse', 'नन्हा चूहा', 'সৰু এন্দুৰ', 'ছোট্ট ইঁদুর') },
        { emoji: '🦒', label: L('Giraffe', 'जिराफ़', 'জিৰাফ', 'জিরাফ') },
      ],
      correctIndex: 2,
    },
    {
      clue: L('I built a strong little brick house that the big wind could not blow down!', 'मैंने मज़बूत ईंटों का घर बनाया जिसे हवा नहीं उड़ा सकी!', 'মই ইটাৰে মজবুত ঘৰ বনালোঁ যি বতাহত নুউৰিল!', 'আমি ইট দিয়ে মজবুত বাড়ি বানালাম যা ঝড়েও উড়ে গেল না!'),
      hint: L('One of the Three Little...', 'तीन नन्हे सूअरों की कहानी!', 'তিনিটা সৰু গাহৰিৰ সাধু!', 'তিনটি ছোট্ট ছানার গল্প!'),
      options: [
        { emoji: '🐸', label: L('Frog', 'मेंढक', 'ভেকুলী', 'ব্যাঙ') },
        { emoji: '🐱', label: L('Cat', 'बिल्ली', 'মেকুৰী', 'বিড়াল') },
        { emoji: '🐑', label: L('Sheep', 'भेड़', 'ভেড়া', 'ভেড়া') },
        { emoji: '🐷', label: L('Third Little Pig', 'तीसरा नन्हा सूअर', 'তৃতীয় গাহৰি পোৱালি', 'বুদ্ধিমান ছোট্ট শূকরছানা') },
      ],
      correctIndex: 3,
    },
    {
      clue: L('I climbed a giant green beanstalk all the way into the clouds!', 'मैं विशाल हरी बेल पर चढ़कर बादलों तक पहुँच गया!', 'মই ওখ গছ বগাই ডাৱৰৰ দেশলৈ গ’লোঁ!', 'আমি বিশাল শিমগাছ বেয়ে মেঘের দেশে পৌঁছে গেলাম!'),
      hint: L('My story has magic beans!', 'कहानी में जादुई बीज थे!', 'সাধুত যাদুৰ গুটি আছিল!', 'গল্পে জাদুর শিমবীজ ছিল!'),
      options: [
        { emoji: '🌱', label: L('Jack & Beanstalk', 'जैक और जादुई बेल', 'জেক আৰু যাদুৰ গছ', 'জ্যাক ও জাদুর শিমগাছ') },
        { emoji: '🧜‍♀️', label: L('Mermaid', 'जलपरी', 'জলকুঁৱৰী', 'মৎস্যকন্যা') },
        { emoji: '👑', label: L('King Midas', 'राजा मिडास', 'ৰজা মিদাছ', 'রাজা মিডাস') },
        { emoji: '🧚', label: L('Tooth Fairy', 'परी', 'পৰী', 'পরী') },
      ],
      correctIndex: 0,
    },
  ],
  'fun-silly-rhymes': [
    {
      clue: L('Which picture rhymes with CAT 🐱?', 'CAT 🐱 से तुकबंदी वाला शब्द कौन सा है?', 'CAT 🐱 ৰ লগত ছন্দ মিলা শব্দ কোনটো?', 'CAT 🐱 এর সাথে মিল আছে কোন শব্দের?'),
      hint: L('Both end in "-AT"!', 'दोनों "-AT" पर खत्म होते हैं!', 'দুয়োটা "-AT" ৰে শেষ হয়!', 'দুটোই "-AT" দিয়ে শেষ হয়!'),
      options: [
        { emoji: '🎩', label: L('HAT', 'HAT (टोपी)', 'HAT (টুপী)', 'HAT (টুপি)') },
        { emoji: '🐶', label: L('DOG', 'DOG', 'DOG', 'DOG') },
        { emoji: '☀️', label: L('SUN', 'SUN', 'SUN', 'SUN') },
        { emoji: '🚌', label: L('BUS', 'BUS', 'BUS', 'BUS') },
      ],
      correctIndex: 0,
    },
    {
      clue: L('Which picture rhymes with SUN ☀️?', 'SUN ☀️ से तुकबंदी वाला शब्द कौन सा है?', 'SUN ☀️ ৰ লগত ছন্দ মিলা শব্দ কোনটো?', 'SUN ☀️ এর সাথে কোন শব্দটি মেলে?'),
      hint: L('Both end in "-UN"!', 'दोनों "-UN" पर खत्म होते हैं!', 'দুয়োটা "-UN" ৰে শেষ হয়!', 'দুটোই "-UN" দিয়ে শেষ হয়!'),
      options: [
        { emoji: '🐟', label: L('FISH', 'FISH', 'FISH', 'FISH') },
        { emoji: '🏃', label: L('RUN', 'RUN (दौड़)', 'RUN (দৌৰ)', 'RUN (দৌড়)') },
        { emoji: '🌳', label: L('TREE', 'TREE', 'TREE', 'TREE') },
        { emoji: '📖', label: L('BOOK', 'BOOK', 'BOOK', 'BOOK') },
      ],
      correctIndex: 1,
    },
    {
      clue: L('Which picture rhymes with STAR ⭐?', 'STAR ⭐ से तुकबंदी वाला शब्द कौन सा है?', 'STAR ⭐ ৰ লগত ছন্দ মিলা শব্দ কোনটো?', 'STAR ⭐ এর সাথে কোন শব্দটির ছন্দ মেলে?'),
      hint: L('Both end in "-AR"!', 'दोनों "-AR" पर खत्म होते हैं!', 'দুয়োটা "-AR" ৰে শেষ হয়!', 'দুটোই "-AR" দিয়ে শেষ হয়!'),
      options: [
        { emoji: '🌙', label: L('MOON', 'MOON', 'MOON', 'MOON') },
        { emoji: '🏠', label: L('HOUSE', 'HOUSE', 'HOUSE', 'HOUSE') },
        { emoji: '🚗', label: L('CAR', 'CAR (कार)', 'CAR (গাড়ী)', 'CAR (গাড়ি)') },
        { emoji: '🦆', label: L('DUCK', 'DUCK', 'DUCK', 'DUCK') },
      ],
      correctIndex: 2,
    },
    {
      clue: L('Which picture rhymes with BEE 🐝?', 'BEE 🐝 से तुकबंदी वाला शब्द कौन सा है?', 'BEE 🐝 ৰ লগত ছন্দ মিলা শব্দ কোনটো?', 'BEE 🐝 এর সাথে কোন শব্দটি মেলে?'),
      hint: L('Both end in "-EE"!', 'दोनों "-EE" पर खत्म होते हैं!', 'দুয়োটা "-EE" ৰে শেষ হয়!', 'দুটোই "-EE" দিয়ে শেষ হয়!'),
      options: [
        { emoji: '🐸', label: L('FROG', 'FROG', 'FROG', 'FROG') },
        { emoji: '🎂', label: L('CAKE', 'CAKE', 'CAKE', 'CAKE') },
        { emoji: '⚽', label: L('BALL', 'BALL', 'BALL', 'BALL') },
        { emoji: '🌳', label: L('TREE', 'TREE (पेड़)', 'TREE (গছ)', 'TREE (গাছ)') },
      ],
      correctIndex: 3,
    },
    {
      clue: L('Which picture rhymes with BOAT ⛵?', 'BOAT ⛵ से तुकबंदी वाला शब्द कौन सा है?', 'BOAT ⛵ ৰ লগত ছন্দ মিলা শব্দ কোনটো?', 'BOAT ⛵ এর সাথে কোন শব্দটির মিল আছে?'),
      hint: L('Both end in "-OAT"!', 'दोनों "-OAT" पर खत्म होते हैं!', 'দুয়োটা "-OAT" ৰে শেষ হয়!', 'দুটোই "-OAT" দিয়ে শেষ হয়!'),
      options: [
        { emoji: '🐐', label: L('GOAT', 'GOAT (बकरी)', 'GOAT (ছাগলী)', 'GOAT (ছাগল)') },
        { emoji: '🦁', label: L('LION', 'LION', 'LION', 'LION') },
        { emoji: '🍎', label: L('APPLE', 'APPLE', 'APPLE', 'APPLE') },
        { emoji: '🪁', label: L('KITE', 'KITE', 'KITE', 'KITE') },
      ],
      correctIndex: 0,
    },
  ],
  'fun-sound-detective': [
    {
      clue: L('Who says "MOO-MOO!" on the green farm?', 'हरे खेत में "मूं-मूं!" कौन बोलती है?', 'সেউজীয়া পথাৰত কোনে "হাম্বা!" বুলি মাতে?', 'সবুজ মাঠে কে "হাম্বা হাম্বা!" বলে ডাকে?'),
      hint: L('She gives us fresh milk!', 'वह हमें ताज़ा दूध देती है!', 'তাই আমাক গাখীৰ দিয়ে!', 'সে আমাদের তাজা দুধ দেয়!'),
      options: [
        { emoji: '🐄', label: L('Cow', 'गाय', 'গৰু', 'গরু') },
        { emoji: '🦆', label: L('Duck', 'बत्तख', 'হাঁহ', 'হাঁস') },
        { emoji: '🐱', label: L('Cat', 'बिल्ली', 'মেকুৰী', 'বিড়াল') },
        { emoji: '🐸', label: L('Frog', 'मेंढक', 'ভেকুলী', 'ব্যাঙ') },
      ],
      correctIndex: 0,
    },
    {
      clue: L('What goes "CHOO-CHOO! CHUGGA-CHUGGA!" down the tracks?', 'पटरियों पर "छुक-छुक!" कौन चलती है?', 'চিৰিৰে কোনে "ঝুক-ঝুক!" শব্দ কৰি যায়?', 'রেললাইনে কে "ঝিক-ঝিক কু-ঝিক-ঝিক!" করে চলে?'),
      hint: L('It pulls many passenger coaches!', 'इसमें बहुत सारे डिब्बे जुड़े होते हैं!', 'ইয়াৰ বহুত দবা থাকে!', 'এর অনেকগুলো কামরা থাকে!'),
      options: [
        { emoji: '⛵', label: L('Boat', 'नाव', 'নাও', 'নৌকা') },
        { emoji: '🚂', label: L('Train', 'ट्रेन', 'ৰেলগাড়ী', 'রেলগাড়ি') },
        { emoji: '🚲', label: L('Bicycle', 'साइकिल', 'চাইকেল', 'সাইকেল') },
        { emoji: '🪁', label: L('Kite', 'पतंग', 'চিলা', 'ঘুড়ি') },
      ],
      correctIndex: 1,
    },
    {
      clue: L('Who says "HOOT-HOOT!" from a tree branch at night?', 'रात में पेड़ की डाल से "हू-हू!" कौन बोलता है?', 'ৰাতি গছৰ ডালৰ পৰা কোনে "হু-হু!" বুলি মাতে?', 'রাতে গাছের ডাল থেকে কে "হু-হু!" করে ডাকে?'),
      hint: L('A wise night bird with big round eyes!', 'बड़ी गोल आँखों वाला पक्षी!', 'ডাঙৰ গোল চকু থকা নিশাচৰ চৰাই!', 'বড় গোল চোখওয়ালা রাতের পাখি!'),
      options: [
        { emoji: '🐶', label: L('Dog', 'कुत्ता', 'কুকুৰ', 'কুকুর') },
        { emoji: '🐑', label: L('Sheep', 'भेड़', 'ভেড়া', 'ভেড়া') },
        { emoji: '🦉', label: L('Owl', 'उल्लू', 'ফেঁচা', 'পেঁচা') },
        { emoji: '🐴', label: L('Horse', 'घोड़ा', 'ঘোঁৰা', 'ঘোড়া') },
      ],
      correctIndex: 2,
    },
    {
      clue: L('What goes "RING-RING!" on your bicycle handle?', 'साइकिल के हैंडल पर "ट्रिन-ट्रिन!" कौन बजती है?', 'চাইকেলত কোনে "ট্ৰিং-ট্ৰিং!" শব্দ কৰে?', 'সাইকেলের হ্যান্ডেলে কে "ক্রিং-ক্রিং!" বাজে?'),
      hint: L('You tap it with your thumb to say hello!', 'अँगूठे से बजाते हैं!', 'বুঢ়া আঙুলিৰে বজোৱা হয়!', 'বুড়ো আঙুল দিয়ে বাজাতে হয়!'),
      options: [
        { emoji: '🥁', label: L('Drum', 'ढोल', 'ঢোল', 'ঢাক') },
        { emoji: '📚', label: L('Book', 'किताब', 'কিতাপ', 'বই') },
        { emoji: '🍎', label: L('Apple', 'सेब', 'আপেল', 'আপেল') },
        { emoji: '🔔', label: L('Bell', 'घंटी', 'ঘণ্টা', 'ঘণ্টা') },
      ],
      correctIndex: 3,
    },
    {
      clue: L('Who says "QUACK-QUACK!" while swimming in the pond?', 'तालाब में तैरते हुए "क्वैक-क्वैक!" कौन बोलती है?', 'পুখুৰীত সাঁতুৰি কোনে "পেক-পেক!" বুলি মাতে?', 'পুকুরে সাঁতার কেটে কে "প্যাক-প্যাক!" বলে ডাকে?'),
      hint: L('She has bright orange webbed feet!', 'इसके नारंगी जालीदार पैर हैं!', 'ইয়াৰ কমলা ৰঙৰ ভৰি আছে!', 'এর কমলা রঙের লিপ্তপা আছে!'),
      options: [
        { emoji: '🦆', label: L('Duck', 'बत्तख', 'হাঁহ', 'হাঁস') },
        { emoji: '🦁', label: L('Lion', 'शेर', 'সিংহ', 'সিংহ') },
        { emoji: '🐝', label: L('Bee', 'मधुमक्खी', 'মৌমাখি', 'মৌমাছি') },
        { emoji: '🐘', label: L('Elephant', 'हाथी', 'হাতী', 'হাতি') },
      ],
      correctIndex: 0,
    },
  ],
  'fun-day-or-night': [
    {
      clue: L('When do we see the bright golden Sun high in the blue sky?', 'चमकता सूरज नीले आसमान में कब दिखाई देता है?', 'উজ্জ্বল সূৰ্য নীলা আকাশত কেতিয়া দেখা যায়?', 'উজ্জ্বল সূর্য নীল আকাশে কখন দেখা যায়?'),
      hint: L('Time to play and go to school!', 'खेलने और स्कूल जाने का समय!', 'খেলা আৰু বিদ্যালয়লৈ যোৱাৰ সময়!', 'খেলা আর স্কুলে যাওয়ার সময়!'),
      options: [
        { emoji: '☀️', label: L('Daytime', 'दिन', 'দিন', 'দিন') },
        { emoji: '🌙', label: L('Nighttime', 'रात', 'ৰাতি', 'রাত') },
      ],
      correctIndex: 0,
    },
    {
      clue: L('When do twinkling stars and fireflies glow in the dark sky?', 'टिमटिमाते तारे और जुगनू कब चमकते हैं?', 'তিৰবিৰাই থকা তৰা আৰু জোনাকী পৰুৱা কেতিয়া জিলিকে?', 'ঝিকিমিকি তারা আর জোনাকি পোকা কখন জ্বলে?'),
      hint: L('Time for pyjamas and bedtime stories!', 'सोने और कहानी सुनने का समय!', 'শোৱা আৰু সাধু শুনাৰ সময়!', 'ঘুমানো আর গল্প শোনার সময়!'),
      options: [
        { emoji: '☀️', label: L('Daytime', 'दिन', 'দিন', 'দিন') },
        { emoji: '🌙', label: L('Nighttime', 'रात', 'ৰাতি', 'রাত') },
      ],
      correctIndex: 1,
    },
    {
      clue: L('When do colourful butterflies dance over sunlit garden flowers?', 'रंगीन तितलियाँ धूप वाले फूलों पर कब उड़ती हैं?', 'ৰঙীন পখিলাবোৰ ফুলনি বাগিচাত কেতিয়া উৰে?', 'রঙিন প্রজাপতিরা রোদমাখা বাগানে কখন ওড়ে?'),
      hint: L('Butterflies love warm sunshine!', 'तितलियों को धूप पसंद है!', 'পখিলাই ৰ’দ ভাল পায়!', 'প্রজাপতিরা মিষ্টি রোদ ভালোবাসে!'),
      options: [
        { emoji: '☀️', label: L('Daytime', 'दिन', 'দিন', 'দিন') },
        { emoji: '🌙', label: L('Nighttime', 'रात', 'ৰাতি', 'রাত') },
      ],
      correctIndex: 0,
    },
    {
      clue: L('When does the sleepy owl wake up and say "Hoo-hoo"?', 'उल्लू कब जागता है और "हू-हू" बोलता है?', 'ফেঁচা কেতিয়া সাৰ পাই "হু-হু" বুলি মাতে?', 'পেঁচা কখন জেগে উঠে "হু-হু" ডাকে?'),
      hint: L('Owls see well in the dark!', 'उल्लू रात में अच्छे से देख सकते हैं!', 'ফেঁচাই আন্ধাৰত ভালকৈ দেখে!', 'পেঁচা অন্ধকারে ভালো দেখতে পায়!'),
      options: [
        { emoji: '☀️', label: L('Daytime', 'दिन', 'দিন', 'দিন') },
        { emoji: '🌙', label: L('Nighttime', 'रात', 'ৰাতি', 'রাত') },
      ],
      correctIndex: 1,
    },
    {
      clue: L('When do we eat yummy breakfast and pack our school bags?', 'हम सुबह का नाश्ता कब करते हैं?', 'আমি পুৱাৰ জলপান কেতিয়া খাওঁ?', 'আমরা সকালের নাশতা কখন খাই?'),
      hint: L('Right after the sun rises!', 'सूरज उगने के तुरंत बाद!', 'বেলি ওলোৱাৰ পাছত!', 'সূর্য ওঠার পরপরই!'),
      options: [
        { emoji: '☀️', label: L('Daytime', 'दिन', 'দিন', 'দিন') },
        { emoji: '🌙', label: L('Nighttime', 'रात', 'ৰাতি', 'রাত') },
      ],
      correctIndex: 0,
    },
  ],
  'fun-big-or-small': [
    {
      clue: L('Which animal is MUCH BIGGER?', 'इनमें से कौन सा जानवर बहुत बड़ा है?', 'তলৰ কোনটো প্ৰাণী বহুত ডাঙৰ?', 'এদের মধ্যে কোন প্রাণীটি অনেক বড়?'),
      hint: L('One can fit in your palm, one is taller than a bus!', 'एक बहुत विशाल है!', 'এটা বাছতকৈও ডাঙৰ!', 'একটি বাসের চেয়েও বড়!'),
      options: [
        { emoji: '🐋', label: L('Blue Whale', 'नीली व्हेल', 'নীলা তিমি', 'নীল তিমি') },
        { emoji: '🐜', label: L('Tiny Ant', 'नन्ही चींटी', 'সৰু পৰুৱা', 'ছোট্ট পিঁপড়ে') },
      ],
      correctIndex: 0,
    },
    {
      clue: L('Which fruit is MUCH SMALLER?', 'इनमें से कौन सा फल बहुत छोटा है?', 'তলৰ কোনটো ফল বহুত সৰু?', 'এদের মধ্যে কোন ফলটি অনেক ছোট?'),
      hint: L('You can hold 10 of these in one hand!', 'यह मुट्ठी में आ जाता है!', 'হাতৰ মুঠিতেই ধৰে!', 'হাতের মুঠোয় অনেকগুলো ধরে!'),
      options: [
        { emoji: '🍉', label: L('Watermelon', 'तरबूज़', 'তৰমুজ', 'তরমুজ') },
        { emoji: '🍒', label: L('Cherry', 'चेरी', 'চেৰী', 'চেরি') },
      ],
      correctIndex: 1,
    },
    {
      clue: L('Which vehicle is MUCH BIGGER?', 'इनमें से कौन सा वाहन बहुत बड़ा है?', 'তলৰ কোনখন বাহন বহুত ডাঙৰ?', 'এদের মধ্যে কোন যানবাহনটি অনেক বড়?'),
      hint: L('It carries hundreds of passengers across the sky!', 'इसमें सैकड़ों लोग बैठते हैं!', 'ইয়াৰ ভিতৰত শ শ যাত্ৰী বহে!', 'এতে শত শত যাত্রী চড়তে পারে!'),
      options: [
        { emoji: '✈️', label: L('Aeroplane', 'हवाई जहाज़', 'উৰাজাহাজ', 'উড়োজাহাজ') },
        { emoji: '🚲', label: L('Bicycle', 'साइकिल', 'চাইকেল', 'সাইকেল') },
      ],
      correctIndex: 0,
    },
    {
      clue: L('Which animal is MUCH SMALLER?', 'इनमें से कौन सा जानवर बहुत छोटा है?', 'তলৰ কোনটো প্ৰাণী বহুত সৰু?', 'এদের মধ্যে কোন প্রাণীটি অনেক ছোট?'),
      hint: L('It sits happily on a single leaf!', 'यह एक पत्ते पर बैठ सकता है!', 'এটা পাতৰ ওপৰতে বহিব পাৰে!', 'একটি পাতার ওপরেই আরামে বসতে পারে!'),
      options: [
        { emoji: '🐘', label: L('Elephant', 'हाथी', 'হাতী', 'হাতি') },
        { emoji: '🐞', label: L('Ladybug', 'लेडीबग', 'লেডীবাগ', 'গুবরে পোকা') },
      ],
      correctIndex: 1,
    },
    {
      clue: L('Which plant is MUCH TALLER?', 'इनमें से कौन सा पौधा बहुत ऊँचा है?', 'তলৰ কোনডাল গছ বহুত ওখ?', 'এদের মধ্যে কোন গাছটি অনেক উঁচু?'),
      hint: L('Birds build nests high in its branches!', 'इसकी ऊँची डालों पर घोंसले बनते हैं!', 'ইয়াৰ ওখ ডালত চৰায়ে বাহ সাজে!', 'এর উঁচু ডালে পাখিরা বাসা বাঁধে!'),
      options: [
        { emoji: '🌳', label: L('Banyan Tree', 'बरगद का पेड़', 'বট গছ', 'বট গাছ') },
        { emoji: '🌷', label: L('Tulip Flower', 'ट्यूलिप फूल', 'টিউলিপ ফুল', 'টিউলিপ ফুল') },
      ],
      correctIndex: 0,
    },
  ],
};

// =========================================================================
// 4. 8 TACTILE POP, MOVEMENT & PLAY ACTIVITIES
// =========================================================================
export const FUN_MOVEMENT_CARDS: Record<'fun-simon-happy-moves' | 'fun-animal-yoga', FunMoveCard[]> = {
  'fun-simon-happy-moves': [
    { id: 'clap', emoji: '👏', title: L('Clap 5 Times', '5 बार ताली बजाएँ', '৫ বাৰ হাত চাপৰি', '৫ বার হাততালি দাও'), action: L('Clap your hands high above your head 5 cheerful times!', 'सिर के ऊपर हाथ उठाकर 5 बार खुशी से ताली बजाएँ!', 'মূৰৰ ওপৰত হাত তুলি ৫ বাৰ হাত চাপৰি মাৰা!', 'মাথার ওপরে হাত তুলে আনন্দে ৫ বার হাততালি দাও!') },
    { id: 'starjump', emoji: '⭐', title: L('Star Stretch', 'तारा खिंचाव', 'তৰা ভংগিমা', 'তারা স্ট্রেচ'), action: L('Stretch both arms wide like a shining star and smile!', 'चमकते तारे की तरह दोनों बाँहें फैलाएँ और मुस्कुराएँ!', 'জিলিকা তৰাৰ দৰে দুয়োখন হাত মেলি হাঁহা!', 'ঝলমলে তারার মতো দু-হাত ছড়িয়ে মিষ্টি হাসো!') },
    { id: 'tiptoe', emoji: '🩰', title: L('Quiet Tiptoes', 'पंजों पर चलें', 'ভৰিৰ আঙুলিত খোজ', 'পা টিপে হাঁটা'), action: L('Walk 6 silent tiptoe steps like a sneaky kitten!', 'प्यारी बिल्ली की तरह 6 कदम धीरे-धीरे चलें!', 'মেকুৰীৰ দৰে লাহে লাহে ৬ খোজ দিয়া!', 'মিষ্টি বিড়ালের মতো পা টিপে ৬ পা হাঁটো!') },
    { id: 'march', emoji: '🥁', title: L('Happy March', 'मज़ेदार मार्च', 'আনন্দৰ মাৰ্চ', 'খুশি মার্চ'), action: L('Lift your knees high and march in place: left, right, left, right!', 'एक ही जगह पर घुटने उठाकर मार्च करें: बाएँ, दाएँ!', 'একে ঠাইতে আঁঠু তুলি মাৰ্চ কৰা: বাওঁ, সোঁ!', 'এক জায়গায় দাঁড়িয়ে হাঁটু তুলে মার্চ করো: বাঁ, ডান!') },
    { id: 'spin', emoji: '🌀', title: L('Gentle Twirl', 'प्यारा चक्कर', 'লাহেকৈ ঘূৰা', 'হালকা ঘোরপাক'), action: L('Do one slow happy twirl like a floating leaf!', 'उड़ते पत्ते की तरह धीरे से एक चक्कर लगाएँ!', 'সৰি পৰা পাতৰ দৰে লাহেকৈ এপাক ঘূৰা!', 'ভেসে পড়া পাতার মতো ধীরে একপাক ঘোরো!') },
    { id: 'hug', emoji: '🤗', title: L('Big Self-Hug', 'प्यारी झप्पी', 'নিজকে সাৱটি ধৰা', 'নিজেকে মিষ্টি জড়িয়ে ধরা'), action: L('Wrap your arms around yourself and say "I am awesome!"', 'खुद को प्यारी झप्पी दें और बोलें "मैं बहुत अच्छा हूँ!"', 'নিজকে মৰমৰ সাৱটি ধৰি কোৱা "মই বৰ ভাল!"', 'নিজেকে আদর করে জড়িয়ে বলো "আমি দারুণ!"') },
  ],
  'fun-animal-yoga': [
    { id: 'butterfly', emoji: '🦋', title: L('Butterfly Pose', 'तितली आसन', 'পখিলা আসন', 'প্রজাপতি আসন'), action: L('Sit with feet touching and gently flap your knees like butterfly wings!', 'पैरों के तलवे मिलाकर बैठें और तितली की तरह घुटने हिलाएँ!', 'ভৰিৰ তলুৱা মিলাই বহি পখিলাৰ দৰে আঁঠু লৰোৱা!', 'পায়ের পাতা মিলিয়ে বসে প্রজাপতির মতো হাঁটু নাড়াও!') },
    { id: 'tree', emoji: '🌳', title: L('Tree Pose', 'वृक्ष आसन', 'বৃক্ষ আসন', 'বৃক্ষ আসন'), action: L('Stand tall on one foot with hands joined like treetop branches!', 'एक पैर पर संतुलन बनाकर हाथ ऊपर जोड़ें!', 'এখন ভৰিত থিয় হৈ গছৰ দৰে হাত ওপৰলৈ জোৰা লগোৱা!', 'এক পায়ে দাঁড়িয়ে গাছের ডালের মতো হাত ওপরে জোড়ো!') },
    { id: 'cat', emoji: '🐱', title: L('Stretchy Cat', 'बिल्ली खिंचाव', 'মেকুৰী আসন', 'বিড়াল স্ট্রেচ'), action: L('Stretch your back gently up and down like a waking kitten!', 'जागती बिल्ली की तरह पीठ को धीरे से ऊपर-नीचे खींचें!', 'মেকুৰীৰ দৰে পিঠি লাহেকৈ ওপৰ-তল কৰা!', 'ঘুম থেকে ওঠা বিড়ালের মতো পিঠ ধীরে উঁচু-নিচু করো!') },
    { id: 'frog', emoji: '🐸', title: L('Frog Squat', 'मेंढक आसन', 'ভেকুলী আসন', 'ব্যাঙ আসন'), action: L('Squat down low like a pond frog and give 3 tiny hops!', 'तालाब के मेंढक की तरह बैठें और 3 छोटी छलांग लगाएँ!', 'ভেকুলীৰ দৰে বহি ৩টা সৰু জাঁপ দিয়া!', 'পুকুরের ব্যাঙের মতো বসে ছোট্ট ৩টি লাফ দাও!') },
    { id: 'cobra', emoji: '🐍', title: L('Smiling Snake', 'भुजंग आसन', 'ভুজংগাসন', 'ভুজঙ্গাসন'), action: L('Lie on your tummy, lift your chest softly, and breathe in deep!', 'पेट के बल लेटकर सीना ऊपर उठाएँ और गहरी साँस लें!', 'পেটত ভৰ দি শুই বুকু ওপৰলৈ তুলি দীঘল উশাহ লোৱা!', 'উপুড় হয়ে শুয়ে বুকটা হালকা তুলে লম্বা শ্বাস নাও!') },
    { id: 'cloud', emoji: '☁️', title: L('Cloud Rest', 'शांत बादल विश्राम', 'শান্ত জিৰণি', 'শান্ত মেঘ বিশ্রাম'), action: L('Close your eyes for 3 slow belly breaths and feel calm!', 'आँखें बंद करके 3 धीमी गहरी साँसें लें और शांत महसूस करें!', 'চকু মুদি ৩ বাৰ লাহেকৈ দীঘল উশাহ লোৱা!', 'চোখ বুজে ৩ বার ধীরে লম্বা শ্বাস নাও আর শান্ত হও!') },
  ],
};

// =========================================================================
// 5. 8 MULTILINGUAL WORD, NUMBER & BENGALI FUN ACTIVITIES
// =========================================================================
export const FUN_LANGUAGE_PACKS: Record<FunLanguagePackId, FunLanguagePackSpec> = {
  'fun-bengali-numbers': {
    id: 'fun-bengali-numbers',
    accentBg: 'bg-amber-50',
    cards: [
      { id: 'bn1', emoji: '1️⃣', primary: '১ — এক', speakLang: 'bn', sublabel: L('1 · One', '1 · एक', '১ · এক', '১ · এক'), backDetail: L('Ek (1) — ☀️ 1 Sun', 'एक (1)', 'এক (১)', 'এক (১) — ☀️ একটি সূর্য') },
      { id: 'bn2', emoji: '2️⃣', primary: '২ — দুই', speakLang: 'bn', sublabel: L('2 · Two', '2 · दो', '২ · দুই', '২ · দুই'), backDetail: L('Dui (2) — 👀 2 Eyes', 'दो (2)', 'দুই (২)', 'দুই (২) — 👀 দুটি চোখ') },
      { id: 'bn3', emoji: '3️⃣', primary: '৩ — তিন', speakLang: 'bn', sublabel: L('3 · Three', '3 · तीन', '৩ · তিনি', '৩ · তিন'), backDetail: L('Tin (3) — 🚦 3 Lights', 'तीन (3)', 'তিনি (৩)', 'তিন (৩) — 🚦 তিনটি আলো') },
      { id: 'bn4', emoji: '4️⃣', primary: '৪ — চার', speakLang: 'bn', sublabel: L('4 · Four', '4 · चार', '৪ · চাৰি', '৪ · চার'), backDetail: L('Char (4) — 🍀 4 Leaves', 'चार (4)', 'চাৰি (৪)', 'চার (৪) — 🍀 চারটি পাতা') },
      { id: 'bn5', emoji: '5️⃣', primary: '৫ — পাঁচ', speakLang: 'bn', sublabel: L('5 · Five', '5 · पाँच', '৫ · পাঁচ', '৫ · পাঁচ'), backDetail: L('Panch (5) — 🖐️ 5 Fingers', 'पाँच (5)', 'পাঁচ (৫)', 'পাঁচ (৫) — 🖐️ পাঁচটি আঙুল') },
      { id: 'bn6', emoji: '6️⃣', primary: '৬ — ছয়', speakLang: 'bn', sublabel: L('6 · Six', '6 · छह', '৬ · ছয়', '৬ · ছয়'), backDetail: L('Chhoy (6) — 🐞 6 Legs', 'छह (6)', 'ছয় (৬)', 'ছয় (৬) — 🐞 ছয়টি পা') },
      { id: 'bn7', emoji: '7️⃣', primary: '৭ — সাত', speakLang: 'bn', sublabel: L('7 · Seven', '7 · सात', '৭ · সাত', '৭ · সাত'), backDetail: L('Saat (7) — 🌈 7 Colours', 'सात (7)', 'সাত (৭)', 'সাত (৭) — 🌈 সাতটি রং') },
      { id: 'bn8', emoji: '8️⃣', primary: '৮ — আট', speakLang: 'bn', sublabel: L('8 · Eight', '8 · आठ', '৮ · আঠ', '৮ · আট'), backDetail: L('Aat (8) — 🐙 8 Arms', 'आठ (8)', 'আঠ (৮)', 'আট (৮) — 🐙 আটটি শুঁড়') },
      { id: 'bn9', emoji: '9️⃣', primary: '৯ — নয়', speakLang: 'bn', sublabel: L('9 · Nine', '9 · नौ', '৯ · ন', '৯ · নয়'), backDetail: L('Noy (9) — 🎈 9 Balloons', 'नौ (9)', 'ন (৯)', 'নয় (৯) — 🎈 নয়টি বেলুন') },
      { id: 'bn10', emoji: '🔟', primary: '১০ — দশ', speakLang: 'bn', sublabel: L('10 · Ten', '10 · दस', '১০ · দহ', '১০ · দশ'), backDetail: L('Dosh (10) — 🙌 10 Fingers', 'दस (10)', 'দহ (১০)', 'দশ (১০) — 🙌 দশটি আঙুল') },
      { id: 'bn11', emoji: '🌟', primary: '১১ — এগারো', speakLang: 'bn', sublabel: L('11 · Eleven', '11 · ग्यारह', '১১ · এঘাৰ', '১১ · এগারো'), backDetail: L('Egaro (11)', 'ग्यारह (11)', 'এঘাৰ (১১)', 'এগারো (১১)') },
      { id: 'bn12', emoji: '🌟', primary: '১২ — বারো', speakLang: 'bn', sublabel: L('12 · Twelve', '12 · बारह', '১২ · বাৰ', '১২ · বারো'), backDetail: L('Baro (12) — 12 Months!', 'बारह (12)', 'বাৰ (১২)', 'বারো (১২) — বারো মাস!') },
      { id: 'bn13', emoji: '🌟', primary: '১৩ — তেরো', speakLang: 'bn', sublabel: L('13 · Thirteen', '13 · तेरह', '১৩ · তেৰ', '১৩ · তেরো'), backDetail: L('Tero (13)', 'तेरह (13)', 'তেৰ (১৩)', 'তেরো (১৩)') },
      { id: 'bn14', emoji: '🌟', primary: '১৪ — চোদ্দো', speakLang: 'bn', sublabel: L('14 · Fourteen', '14 · चौदह', '১৪ · চৈধ্য', '১৪ · চোদ্দো'), backDetail: L('Choddo (14)', 'चौदह (14)', 'চৈধ্য (১৪)', 'চোদ্দো (১৪)') },
      { id: 'bn15', emoji: '🌟', primary: '১৫ — পনেরো', speakLang: 'bn', sublabel: L('15 · Fifteen', '15 · पंद्रह', '১৫ · পোন্ধৰ', '১৫ · পনেরো'), backDetail: L('Ponero (15)', 'पंद्रह (15)', 'পোন্ধৰ (১৫)', 'পনেরো (১৫)') },
      { id: 'bn16', emoji: '🌟', primary: '১৬ — ষোলো', speakLang: 'bn', sublabel: L('16 · Sixteen', '16 · सोलह', '১৬ · ষোল্ল', '১৬ · ষোলো'), backDetail: L('Sholo (16)', 'सोलह (16)', 'ষোল্ল (১৬)', 'ষোলো (১৬)') },
      { id: 'bn17', emoji: '🌟', primary: '১৭ — সতেরো', speakLang: 'bn', sublabel: L('17 · Seventeen', '17 · सत्रह', '১৭ · সোতৰ', '১৭ · সতেরো'), backDetail: L('Sotero (17)', 'सत्रह (17)', 'সোতৰ (১৭)', 'সতেরো (১৭)') },
      { id: 'bn18', emoji: '🌟', primary: '১৮ — আঠারো', speakLang: 'bn', sublabel: L('18 · Eighteen', '18 · अठारह', '১৮ · ওঠৰ', '১৮ · আঠারো'), backDetail: L('Atharo (18)', 'अठारह (18)', 'ওঠৰ (১৮)', 'আঠারো (১৮)') },
      { id: 'bn19', emoji: '🌟', primary: '১৯ — উনিশ', speakLang: 'bn', sublabel: L('19 · Nineteen', '19 · उन्नीस', '১৯ · ঊনৈছ', '১৯ · উনিশ'), backDetail: L('Unish (19)', 'उन्नीस (19)', 'ঊনৈছ (১৯)', 'উনিশ (১৯)') },
      { id: 'bn20', emoji: '🏆', primary: '২০ — কুড়ি', speakLang: 'bn', sublabel: L('20 · Twenty', '20 · बीस', '২০ · বিশ', '২০ · কুড়ি / বিশ'), backDetail: L('Kuri / Bish (20) — Hooray!', 'बीस (20)', 'বিশ (২০)', 'কুড়ি বা বিশ (২০) — দারুণ!') },
    ],
  },
  'fun-bengali-two-letter-words': {
    id: 'fun-bengali-two-letter-words',
    accentBg: 'bg-orange-50',
    cards: [
      { id: 'bw1', emoji: '💧', primary: 'জল', speakLang: 'bn', sublabel: L('জ + ল = জল (Water)', 'ज + ल = जल', 'জ + ল = জল', 'জ + ল = জল'), backDetail: L('Jol means Water — drink clean water every day!', 'जल = पानी', 'জল = পানী', 'জল — প্রতিদিন পরিষ্কার জল খাও!') },
      { id: 'bw2', emoji: '🍎', primary: 'ফল', speakLang: 'bn', sublabel: L('ফ + ল = ফল (Fruit)', 'फ + ल = फल', 'ফ + ল = ফল', 'ফ + ল = ফল'), backDetail: L('Phol means Fruit — sweet and healthy!', 'फल = मीठा फल', 'ফল = মিঠা ফল', 'ফল — মিষ্টি ও স্বাস্থ্যকর ফল!') },
      { id: 'bw3', emoji: '🏠', primary: 'ঘর', speakLang: 'bn', sublabel: L('ঘ + র = ঘর (Home)', 'घ + र = घर', 'ঘ + ৰ = ঘৰ', 'ঘ + র = ঘর'), backDetail: L('Ghor means Home — our warm cosy house!', 'घर = प्यारा घर', 'ঘৰ = আমাৰ ঘৰ', 'ঘর — আমাদের মিষ্টি বাড়ি!') },
      { id: 'bw4', emoji: '📖', primary: 'বই', speakLang: 'bn', sublabel: L('ব + ই = বই (Book)', 'किताब', 'কিতাপ', 'ব + ই = বই'), backDetail: L('Boi means Book — full of happy stories!', 'बई = किताब', 'বই = কিতাপ', 'বই — মজার গল্পের বই!') },
      { id: 'bw5', emoji: '🥭', primary: 'আম', speakLang: 'bn', sublabel: L('আ + ম = আম (Mango)', 'आम', 'আম', 'আ + ম = আম'), backDetail: L('Aam means Mango — juicy golden fruit!', 'आम = रसीला आम', 'আম = ৰসাল আম', 'আম — রসালো সোনালি আম!') },
      { id: 'bw6', emoji: '🐘', primary: 'বন', speakLang: 'bn', sublabel: L('ব + ন = বন (Forest)', 'वन', 'বন', 'ব + ন = বন'), backDetail: L('Bon means Forest — full of tall green trees!', 'वन = हरा जंगल', 'বন = সেউজীয়া অৰণ্য', 'বন — সবুজ গাছে ভরা বন!') },
      { id: 'bw7', emoji: '🚗', primary: 'পথ', speakLang: 'bn', sublabel: L('প + থ = পথ (Road)', 'पथ / रास्ता', 'পথ', 'প + থ = পথ'), backDetail: L('Poth means Path or Road — walk safely!', 'पथ = रास्ता', 'পথ = বাট', 'পথ — নিরাপদে পথ চলো!') },
      { id: 'bw8', emoji: '🎵', primary: 'মন', speakLang: 'bn', sublabel: L('ম + ন = মন (Heart/Mind)', 'मन', 'মন', 'ম + ন = মন'), backDetail: L('Mon means Mind / Heart — keep a happy mind!', 'मन = खुश मन', 'মন = আনন্দিত মন', 'মন — হাসিখুশি সুন্দর মন!') },
    ],
  },
  'fun-magic-polite-words': {
    id: 'fun-magic-polite-words',
    accentBg: 'bg-pink-50',
    cards: [
      { id: 'mp1', emoji: '🙏', primary: 'Please · कृपया · অনুগ্ৰহ কৰি · অনুগ্রহ করে', speakLang: 'en', sublabel: L('When asking kindly', 'प्यार से माँगते समय', 'মৰমেৰে বিচাৰোঁতে', 'আদর করে কিছু চাইতে'), backDetail: L('EN: Please · HI: कृपया · AS: অনুগ্ৰহ কৰি · BN: অনুগ্রহ করে / দয়া করে', 'कृपया कहना बहुत अच्छी आदत है!', 'অনুগ্ৰহ কৰি কোৱাটো খুব ভাল অভ্যাস!', 'দয়া করে বা অনুগ্রহ করে বলা খুব ভালো অভ্যাস!') },
      { id: 'mp2', emoji: '💛', primary: 'Thank You · धन्यवाद · ধন্যবাদ · ধন্যবাদ', speakLang: 'en', sublabel: L('When someone helps you', 'जब कोई मदद करे', 'কোনোবাই সহায় কৰিলে', 'কেউ সাহায্য করলে'), backDetail: L('EN: Thank you · HI: धन्यवाद · AS: ধন্যবাদ · BN: ধন্যবাদ', 'धन्यवाद से सबके चेहरे पर मुस्कान आती है!', 'ধন্যবাদে সকলোকে সুখী কৰে!', 'ধন্যবাদ বললে সবাই খুব খুশি হয়!') },
      { id: 'mp3', emoji: '🤝', primary: 'Sorry · माफ़ कीजिए · ক্ষমা কৰিব · দুঃখিত', speakLang: 'en', sublabel: L('When we make a mistake', 'गलती होने पर', 'ভুল হ’লে', 'ভুল হয়ে গেলে'), backDetail: L('EN: I am sorry · HI: माफ़ कीजिए · AS: ক্ষমা কৰিব · BN: দুঃখিত / ক্ষমা করো', 'माफ़ी माँगना बहादुर बच्चों की पहचान है!', 'ক্ষমা বিচৰাটো সাহসী কথা!', 'ভুল হলে দুঃখিত বলা খুব ভালো গুণ!') },
      { id: 'mp4', emoji: '👋', primary: 'Hello · नमस्ते · নমস্কাৰ · নমস্কার', speakLang: 'en', sublabel: L('Warm greeting for everyone', 'सबको प्यारा अभिवादन', 'সকলোকে মৰমৰ সম্ভাষণ', 'সবার জন্য মিষ্টি সম্ভাষণ'), backDetail: L('EN: Hello · HI: नमस्ते · AS: নমস্কাৰ · BN: নমস্কার / হ্যালো', 'मुस्कुराकर नमस्ते बोलें!', 'হাঁহি মাৰি নমস্কাৰ কওক!', 'মিষ্টি হেসে নমস্কার বলো!') },
      { id: 'mp5', emoji: '🌟', primary: 'Excuse Me · सुनिए · শুনিবচোন · শুনুন না', speakLang: 'en', sublabel: L('Before walking past or speaking', 'बोलने से पहले', 'কথা কোৱাৰ আগতে', 'কথা বলার আগে'), backDetail: L('Polite kids say Excuse me gently!', 'प्यार से सुनिए बोलें!', 'ভদ্ৰভাৱে অনুমতি লওক!', 'ভদ্রভাবে অনুমতি নিয়ে কথা বলো!') },
      { id: 'mp6', emoji: '🎁', primary: 'May I Share? · मिल बाँटें? · ভগাই লওঁ? · ভাগ করে নিই?', speakLang: 'en', sublabel: L('Sharing brings double joy!', 'बाँटने से खुशी दोगुनी होती है!', 'ভগাই ল’লে আনন্দ দুগুণ হয়!', 'ভাগ করে নিলে আনন্দ দ্বিগুণ হয়!'), backDetail: L('Sharing toys and snacks makes great friends!', 'खिलौने और स्नैक्स बाँटना अच्छी दोस्ती है!', 'খেলনা ভগাই খেলিলে বন্ধুত্ব বাঢ়ে!', 'খেলনা আর খাবার ভাগ করে নিলে বন্ধুত্ব বাড়ে!') },
    ],
  },
  'fun-days-of-week': {
    id: 'fun-days-of-week',
    accentBg: 'bg-sky-50',
    cards: [
      { id: 'd1', emoji: '🌅', primary: 'Monday · সোমবার', speakLang: 'en', sublabel: L('Day 1 · Fresh Start', 'सोमवार', 'সোমবাৰ', 'সোমবার · নতুন শুরু'), backDetail: L('Monday · सोमवार · সোমবাৰ · সোমবার', 'सप्ताह का पहला दिन!', 'সপ্তাহৰ প্ৰথম দিন!', 'সপ্তাহের প্রথম দিন!') },
      { id: 'd2', emoji: '🎨', primary: 'Tuesday · মঙ্গলবার', speakLang: 'en', sublabel: L('Day 2 · Drawing Fun', 'मंगलवार', 'মঙ্গলবাৰ', 'মঙ্গলবার · আঁকার দিন'), backDetail: L('Tuesday · मंगलवार · মঙ্গলবাৰ · মঙ্গলবার', 'चित्रकला का मज़ेदार दिन!', 'ছবি অঁকাৰ দিন!', 'ছবি আঁকার মজার দিন!') },
      { id: 'd3', emoji: '📚', primary: 'Wednesday · বুধবার', speakLang: 'en', sublabel: L('Day 3 · Story Day', 'बुधवार', 'বুধবাৰ', 'বুধবার · গল্পের দিন'), backDetail: L('Wednesday · बुधवार · বুধবাৰ · বুধবার', 'कहानियाँ पढ़ने का दिन!', 'সাধু পঢ়াৰ দিন!', 'গল্প পড়ার দিন!') },
      { id: 'd4', emoji: '🧩', primary: 'Thursday · বৃহস্পতিবার', speakLang: 'en', sublabel: L('Day 4 · Puzzle Time', 'गुरुवार', 'বৃহস্পতিবাৰ', 'বৃহস্পতিবার · ধাঁধার দিন'), backDetail: L('Thursday · गुरुवार · বৃহস্পতিবাৰ · বৃহস্পতিবার', 'पहेलियाँ सुलझाने का दिन!', 'সাঁথৰ সমাধানৰ দিন!', 'ধাঁধা মেলানোর দিন!') },
      { id: 'd5', emoji: '🎵', primary: 'Friday · শুক্রবার', speakLang: 'en', sublabel: L('Day 5 · Music & Rhymes', 'शुक्रवार', 'শুক্ৰবাৰ', 'শুক্রবার · গানের দিন'), backDetail: L('Friday · शुक्रवार · শুক্ৰবাৰ · শুক্রবার', 'गीत और कविता का दिन!', 'গান আৰু কবিতাৰ দিন!', 'গান আর ছড়ার দিন!') },
      { id: 'd6', emoji: '🪁', primary: 'Saturday · শনিবার', speakLang: 'en', sublabel: L('Day 6 · Park & Play', 'शनिवार', 'শনিবাৰ', 'শনিবার · খেলার দিন'), backDetail: L('Saturday · शनिवार · শনিবাৰ · শনিবার', 'पार्क में खेलने का दिन!', 'পাৰ্কত খেলাৰ দিন!', 'মাঠে খেলার দিন!') },
      { id: 'd7', emoji: '🏡', primary: 'Sunday · রবিবার', speakLang: 'en', sublabel: L('Day 7 · Family Day', 'रविवार', 'দেওবাৰ', 'রবিবার · পরিবারের দিন'), backDetail: L('Sunday · रविवार · দেওবাৰ · রবিবার', 'परिवार के साथ मस्ती का दिन!', 'পৰিয়ালৰ সৈতে আনন্দৰ দিন!', 'পরিবারের সাথে আনন্দের দিন!') },
    ],
  },
  'fun-months-seasons': {
    id: 'fun-months-seasons',
    accentBg: 'bg-emerald-50',
    cards: [
      { id: 'ms1', emoji: '❄️', primary: 'Jan & Feb · Winter', speakLang: 'en', sublabel: L('Cosy sweaters & warm cocoa', 'सर्दी के महीने', 'শীতকাল', 'জানুয়ারি ও ফেব্রুয়ারি · শীতকাল'), backDetail: L('January & February bring crisp cool mornings!', 'जनवरी और फ़रवरी में ठंडी सुबह होती है!', 'জানুৱাৰী-ফেব্ৰুৱাৰীত মিঠা শীত পৰে!', 'জানুয়ারি ও ফেব্রুয়ারিতে মিষ্টি শীতের সকাল!') },
      { id: 'ms2', emoji: '🌸', primary: 'Mar & Apr · Spring', speakLang: 'en', sublabel: L('Blooming flowers & butterflies', 'वसंत ऋतु', 'বসন্ত কাল', 'মার্চ ও এপ্রিল · বসন্তকাল'), backDetail: L('March & April bring colourful blossoms and Bihu/Poila Boishakh!', 'मार्च-अप्रैल में फूल खिलते हैं!', 'মাৰ্চ-এপ্ৰিলত ফুল ফুলে আৰু বিহু আহে!', 'মার্চ-এপ্রিলে ফুল ফোটে আর পয়লা বৈশাখ আসে!') },
      { id: 'ms3', emoji: '🥭', primary: 'May & Jun · Summer', speakLang: 'en', sublabel: L('Sunny days & juicy mangoes', 'गर्मी का मौसम', 'গ্ৰীষ্মকাল', 'মে ও জুন · গ্রীষ্মকাল'), backDetail: L('May & June are mango and ice-cream months!', 'मई और जून आम के मीठे महीने हैं!', 'মে’-জুনত মিঠা আম পাকে!', 'মে ও জুনে মিষ্টি আম পাকে!') },
      { id: 'ms4', emoji: '🌧️', primary: 'Jul & Aug · Monsoon', speakLang: 'en', sublabel: L('Paper boats & dancing peacocks', 'वर्षा ऋतु', 'বাৰিষা', 'জুলাই ও আগস্ট · বর্ষাকাল'), backDetail: L('July & August bring cool raindrops and green hills!', 'जुलाई और अगस्त में ठंडी बारिश होती है!', 'জুলাই-আগষ্টত বৰষুণ আৰু কাগজৰ নাও!', 'জুলাই-আগস্টে বৃষ্টি আর কাগজের নৌকা!') },
      { id: 'ms5', emoji: '🪔', primary: 'Sep & Oct · Autumn', speakLang: 'en', sublabel: L('Festive lights & white clouds', 'शरद ऋतु', 'শৰৎ কাল', 'সেপ্টেম্বর ও অক্টোবর · শরৎকাল'), backDetail: L('September & October shine with fluffy autumn clouds and Durga Puja!', 'सितंबर-अक्टूबर त्योहारों के महीने हैं!', 'ছেপ্টেম্বৰ-অক্টোবৰত শৰৎ আৰু পূজা!', 'সেপ্টেম্বর-অক্টোবরে কাশফুল আর দুর্গাপূজা!') },
      { id: 'ms6', emoji: '🧣', primary: 'Nov & Dec · Cool Breeze', speakLang: 'en', sublabel: L('Golden sun & winter picnics', 'हेमंत और सर्दी', 'হেমন্ত-শীত', 'নভেম্বর ও ডিসেম্বর · হেমন্ত ও শীত'), backDetail: L('November & December are cosy picnic and storybook months!', 'नवंबर-दिसंबर में गुनगुनी धूप का मज़ा आता है!', 'নৱেম্বৰ-ডিচেম্বৰত বনভোজ আৰু মিঠা ৰ’দ!', 'নভেম্বর-ডিসেম্বরে পিকনিক আর মিষ্টি রোদ!') },
    ],
  },
  'fun-body-action-song': {
    id: 'fun-body-action-song',
    accentBg: 'bg-rose-50',
    cards: [
      { id: 'ba1', emoji: '👀', primary: 'Eyes Blink & Look!', speakLang: 'en', sublabel: L('आँखें · চকু · চোখ', 'आँखें देखती हैं', 'চকুৱে দেখে', 'চোখ দিয়ে দেখি'), backDetail: L('Two bright eyes to see rainbows and picture books!', 'दो प्यारी आँखें रंग देखने के लिए!', 'দুটা চকুৰে ৰামধেনু চাওঁ!', 'দুটো মিষ্টি চোখে রংধনু আর বই দেখি!') },
      { id: 'ba2', emoji: '👂', primary: 'Ears Listen & Hear!', speakLang: 'en', sublabel: L('कान · কাণ · কান', 'कान सुनते हैं', 'কাণেৰে শুনোঁ', 'কান দিয়ে শুনি'), backDetail: L('Two gentle ears to hear birdsong and music!', 'दो कान मधुर संगीत सुनने के लिए!', 'দুখন কাণেৰে চৰাইৰ গান শুনোঁ!', 'দু-কানে পাখির গান আর সুর শুনি!') },
      { id: 'ba3', emoji: '👃', primary: 'Nose Sniff & Smell!', speakLang: 'en', sublabel: L('नाक · নাক · নাক', 'नाक सूँघती है', 'নাকেৰে গোন্ধ পাওঁ', 'নাক দিয়ে গন্ধ নিই'), backDetail: L('One little nose to smell fresh jasmine flowers!', 'एक प्यारी नाक फूलों की खुशबू के लिए!', 'নাকটোৰে ফুলৰ সুবাস লওঁ!', 'ছোট্ট নাকে ফুলের মিষ্টি সুবাস নিই!') },
      { id: 'ba4', emoji: '🖐️', primary: 'Hands Clap & Wave!', speakLang: 'en', sublabel: L('हाथ · হাত · হাত', 'हाथ ताली बजाते हैं', 'হাতেৰে চাপৰি মাৰোঁ', 'হাত দিয়ে তালি দিই'), backDetail: L('Two helpful hands to draw, wave, and hug!', 'दो हाथ चित्र बनाने और मदद करने के लिए!', 'দুখন হাতেৰে ছবি আঁকোঁ আৰু সহায় কৰোঁ!', 'দু-হাতে ছবি আঁকি আর বন্ধুদের হাত নাড়ি!') },
      { id: 'ba5', emoji: '🦶', primary: 'Feet Hop & Dance!', speakLang: 'en', sublabel: L('पैर · ভৰি · পা', 'पैर कूदते हैं', 'ভৰিৰে নাচোঁ', 'পা দিয়ে নাচি ও লাফাই'), backDetail: L('Two bouncy feet to run, skip, and jump!', 'दो पैर दौड़ने और नाचने के लिए!', 'দুখন ভৰিৰে দৌৰোঁ আৰু জঁপিয়াওঁ!', 'দু-পায়ে দৌড়াই, লাফাই আর নাচি!') },
      { id: 'ba6', emoji: '😁', primary: 'Mouth Smile & Sing!', speakLang: 'en', sublabel: L('मुँह · মুখ · মুখ', 'मुँह से गाते हैं', 'মুখেৰে গান গাওঁ', 'মুখ দিয়ে গান গাই'), backDetail: L('One cheerful smile to sing happy rhymes!', 'प्यारी मुस्कान और मीठे गीत के लिए!', 'হাঁহিমুখে মিঠা গান গাওঁ!', 'মিষ্টি হেসে মজার ছড়া ও গান গাই!') },
    ],
  },
  'fun-opposites-flip': {
    id: 'fun-opposites-flip',
    accentBg: 'bg-purple-50',
    cards: [
      { id: 'op1', emoji: '🔥❄️', primary: 'Hot ↔ Cold', speakLang: 'en', sublabel: L('गरम ↔ ठंडा · গৰম ↔ ঠান্ডা', 'गरम ↔ ठंडा', 'গৰম ↔ ঠাণ্ডা', 'গরম ↔ ঠান্ডা'), backDetail: L('Warm soup is HOT, yummy ice-cream is COLD!', 'गरम सूप और ठंडी आइसक्रीम!', 'গৰম চুপ আৰু ঠাণ্ডা আইচক্ৰীম!', 'গরম স্যুপ আর ঠান্ডা আইসক্রিম!') },
      { id: 'op2', emoji: '🐘🐜', primary: 'Big ↔ Small', speakLang: 'en', sublabel: L('बड़ा ↔ छोटा · ডাঙৰ ↔ সৰু · বড় ↔ ছোট', 'बड़ा ↔ छोटा', 'ডাঙৰ ↔ সৰু', 'বড় ↔ ছোট'), backDetail: L('Elephant is BIG, busy ant is SMALL!', 'हाथी बड़ा है, चींटी छोटी है!', 'হাতী ডাঙৰ, পৰুৱা সৰু!', 'হাতি বড়, আর পিঁপড়ে ছোট!') },
      { id: 'op3', emoji: '☀️🌙', primary: 'Day ↔ Night', speakLang: 'en', sublabel: L('दिन ↔ रात · দিন ↔ ৰাতি · দিন ↔ রাত', 'दिन ↔ रात', 'দিন ↔ ৰাতি', 'দিন ↔ রাত'), backDetail: L('Sun shines by DAY, stars twinkle at NIGHT!', 'दिन में सूरज, रात में तारे!', 'দিনত বেলি, ৰাতি তৰা!', 'দিনে সূর্য, রাতে তারা!') },
      { id: 'op4', emoji: '🐇🐢', primary: 'Fast ↔ Slow', speakLang: 'en', sublabel: L('तेज़ ↔ धीमा · খৰ ↔ ধীৰ · দ্রুত ↔ ধীর', 'तेज़ ↔ धीमा', 'খৰ ↔ ধীৰ', 'দ্রুত ↔ ধীর'), backDetail: L('Bunny hops FAST, wise tortoise walks SLOW!', 'खरगोश तेज़, कछुआ धीमा!', 'খৰগোচ খৰ, কাছ ধীৰ!', 'খরগোশ দ্রুত, আর কচ্ছপ ধীর!') },
      { id: 'op5', emoji: '⬆️⬇️', primary: 'Up ↔ Down', speakLang: 'en', sublabel: L('ऊपर ↔ नीचे · ওপৰ ↔ তল · ওপর ↔ নিচ', 'ऊपर ↔ नीचे', 'ওপৰ ↔ তল', 'ওপর ↔ নিচ'), backDetail: L('Kite flies UP, raindrops fall DOWN!', 'पतंग ऊपर उड़ती है, बूँदें नीचे गिरती हैं!', 'চিলা ওপৰলৈ উৰে, বৰষুণ তললৈ পৰে!', 'ঘুড়ি ওপরে ওড়ে, বৃষ্টি নিচে ঝরে!') },
      { id: 'op6', emoji: '😊😴', primary: 'Awake ↔ Asleep', speakLang: 'en', sublabel: L('जागना ↔ सोना · সাৰ পোৱা ↔ শোৱা · জাগা ↔ ঘুম', 'जागना ↔ सोना', 'সাৰ পোৱা ↔ শোৱা', 'জাগা ↔ ঘুমানো'), backDetail: L('Morning eyes wide AWAKE, cosy night ASLEEP!', 'सुबह जागना, रात को सोना!', 'পুৱা সাৰ পোৱা, ৰাতি শোৱা!', 'সকালে জাগা, রাতে আরামে ঘুম!') },
    ],
  },
  'fun-fun-chants': {
    id: 'fun-fun-chants',
    accentBg: 'bg-yellow-50',
    cards: [
      { id: 'ch1', emoji: '⭐', primary: 'Twinkle, twinkle, little star!', speakLang: 'en', sublabel: L('How I wonder what you are!', 'चमकते नन्हे तारे की कविता!', 'তিৰবিৰাই থকা তৰাৰ ছন্দ!', 'ঝিকিমিকি ছোট্ট তারার ছড়া!'), backDetail: L('Up above the world so high, like a diamond in the sky! ✨', 'आसमान में हीरे की तरह चमकता तारा!', 'আকাশত হীৰাৰ দৰে জিলিকা তৰা!', 'আকাশে হিরের মতো ঝলমল করা তারা!') },
      { id: 'ch2', emoji: '🌧️', primary: 'আয় বৃষ্টি ঝেঁপে, ধান দেব মেপে!', speakLang: 'bn', sublabel: L('Bengali Rain Rhyme · বাংলা বৃষ্টির ছড়া', 'बांग्ला बारिश की कविता', 'বাংলা বৰষুণৰ ছন্দ', 'বাংলা বৃষ্টির মজার ছড়া!'), backDetail: L('A joyful classic Bengali rain chant children sing while watching clouds!', 'बारिश का स्वागत करने वाली प्यारी बांग्ला कविता!', 'বৰষুণক আদৰা ধুনীয়া বাংলা ছন্দ!', 'বৃষ্টি এলে ছোটরা আনন্দে এই ছড়াটি গায়!') },
      { id: 'ch3', emoji: '🐟', primary: 'मछली जल की रानी है!', speakLang: 'hi', sublabel: L('Hindi Fish Rhyme · हिंदी बालगीत', 'हिंदी का प्रसिद्ध बालगीत', 'হিন্দী মাছৰ কবিতা', 'হিন্দি মাছের মজার ছড়া'), backDetail: L('Machli jal ki rani hai, jeevan uska paani hai! 🐠', 'जीवन उसका पानी है, हाथ लगाओ तो डर जाएगी!', 'পানীত খেলা কৰা মাছৰ ধুনীয়া গান!', 'জলের রানি মাছকে নিয়ে মিষ্টি হিন্দি ছড়া!') },
      { id: 'ch4', emoji: '🌙', primary: 'জোনবাই এ বেজী এটি দিয়া!', speakLang: 'as', sublabel: L('Assamese Moon Rhyme · অসমীয়া নিচুকনি গীত', 'असमिया चंदा मामा गीत', 'অসমীয়া মৰমৰ নিচুকনি গীত', 'অসমীয়া চাঁদমামার ছড়া'), backDetail: L('A beloved traditional Assamese moon song passed down by grandparents!', 'असमिया का प्यारा पारंपरिक चाँद गीत!', 'ককাদেউতা-আইতাৰ মুখৰ মৰমৰ অসমীয়া গীত!', 'অসমের চিরন্তন প্রিয় চাঁদের গান!') },
      { id: 'ch5', emoji: '🚌', primary: 'The wheels on the bus go round and round!', speakLang: 'en', sublabel: L('Spin your hands in circles!', 'हाथ घुमाकर साथ गाएँ!', 'হাত ঘূৰাই একেলগে গোৱা!', 'হাত ঘুরিয়ে একসাথে গাও!'), backDetail: L('Round and round, all through the town! Beep, beep, beep! 🚌', 'बस के पहिये गोल-गोल घूमते हैं!', 'বাছৰ চকাবোৰ ঘূৰণীয়াকৈ ঘূৰে!', 'বাসের চাকা গোল গোল করে ঘোরে!') },
      { id: 'ch6', emoji: '🌙', primary: 'আয় আয় চাঁদমামা টিপ দিয়ে যা!', speakLang: 'bn', sublabel: L('Bengali Moon Rhyme · চাঁদমামার ছড়া', 'बांग्ला चंदा मामा कविता', 'বাংলা জোনবাইৰ ছন্দ', 'খোকার কপালে চাঁদ টিপ দিয়ে যা!'), backDetail: L('A classic sweet Bengali lullaby calling Uncle Moon down to smile!', 'प्यारी बांग्ला चंदा मामा लोरी!', 'মিঠা বাংলা জোনবাইৰ নিচুকনি গীত!', 'সবার প্রিয় চিরন্তন বাংলা চাঁদমামার ছড়া!') },
    ],
  },
};

// =========================================================================
// 6. CATALOG METADATA FOR ALL 50 NEW FUN ACTIVITIES
// =========================================================================
function makeCatalogEntry(
  id: FunActivity50Id,
  centre: LearningCentreId,
  categories: CategoryId[],
  ages: AgeBand[],
  emoji: string,
  pastelBg: string,
  borderClass: string,
  title: LocalizedText,
  shortDesc: LocalizedText,
  instruction: LocalizedText,
  categoryLabel: LocalizedText,
  ageRange: LocalizedText
): ActivityCatalogItem {
  return {
    id,
    centre,
    categories,
    ages,
    emoji,
    pastelBg,
    borderClass,
    contentKind: 'activity',
    title,
    shortDesc,
    instruction,
    categoryLabel,
    ageRange,
  };
}

export const FUN_ACTIVITIES_50_CATALOG: ActivityCatalogItem[] = [
  // --- 14 Fun Tap-to-Discover Boards ---
  makeCatalogEntry(
    'fun-dinosaur-park',
    'science-gk',
    ['science', 'general-knowledge'],
    ['4-5', '6-7'],
    '🦖',
    'bg-[#DCFCE7]',
    'border-emerald-200',
    L('Dinosaur Park Explorer', 'डायनासोर पार्क की सैर', 'ডাইনোচৰ পাৰ্ক ভ্ৰমণ', 'ডাইনোসর পার্ক ভ্রমণ'),
    L('Tap friendly dinosaurs, fossils & volcanoes to hear fun facts and play Find It!', 'डायनासोर, अंडे और ज्वालामुखी पर टैप कर रोचक बातें सुनें!', 'ডাইনোচৰ, কণী আৰু আগ্নেয়গিৰিত টিপি মজাৰ কথা শুনক!', 'ডাইনোসর, ডিম আর আগ্নেয়গিরিতে ট্যাপ করে মজার তথ্য শোনো!'),
    L('Tap each picture to hear a fun fact, then try the Find It challenge!', 'हर चित्र पर टैप करें और फिर खोजें खेल खेलें!', 'প্ৰতিখন ছবিত টিপি শুনক, তাৰপাছত বিচৰা খেল খেলক!', 'প্রতিটি ছবিতে ট্যাপ করে শোনো, তারপর খুঁজে বের করো!'),
    CAT_FUN,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-space-rockets',
    'science-gk',
    ['science', 'general-knowledge'],
    ['4-5', '6-7', '8'],
    '🚀',
    'bg-[#E0E7FF]',
    'border-indigo-200',
    L('Space Rockets & Stars', 'अंतरिक्ष रॉकेट और तारे', 'মহাকাশ ৰকেট আৰু তৰা', 'মহাকাশ রকেট ও তারা'),
    L('Blast off to meet astronauts, Saturn’s icy rings, comets, and stargazing telescopes!', 'रॉकेट, अंतरिक्ष यात्री, शनि और धूमकेतु की मज़ेदार सैर करें!', 'ৰকেট, মহাকাশচাৰী, শনি আৰু ধূমকেতুৰ সৈতে চিনাকি হওক!', 'রকেট, মহাকাশচারী, শনি গ্রহ আর ধূমকেতু ঘুরে দেখো!'),
    L('Explore all 6 space cards and find the mystery space object!', 'सभी 6 अंतरिक्ष कार्ड देखें और पहेली सुलझाएँ!', '৬টা মহাকাশ কাৰ্ড চাওক আৰু শুদ্ধ ছবি বাছক!', 'সব ৬টি মহাকাশ কার্ড দেখো আর সঠিক ছবি খুঁজে নাও!'),
    CAT_FUN,
    AGE_4_8
  ),
  makeCatalogEntry(
    'fun-bugs-butterflies',
    'science-gk',
    ['science'],
    ['4-5', '6-7'],
    '🦋',
    'bg-[#ECFCCB]',
    'border-lime-200',
    L('Garden Bugs & Butterflies', 'बगीचे के कीट और तितलियाँ', 'বাগিচাৰ পোক আৰু পখিলা', 'বাগানের পোকা ও প্রজাপতি'),
    L('Meet colourful butterflies, busy ants, cosy snails, and buzzing honeybees!', 'तितली, मधुमक्खी, घोंघा और मेहनती चींटियों के बारे में जानें!', 'পখিলা, মৌমাখি, শামুক আৰু পৰুৱাৰ মজাৰ কথা শিকক!', 'প্রজাপতি, মৌমাছি, শামুক আর পিঁপড়ের মজার জগৎ দেখো!'),
    L('Tap every tiny garden friend to listen and learn!', 'बगीचे के हर छोटे दोस्त पर टैप कर सुनें!', 'বাগিচাৰ প্ৰতিটো সৰু বন্ধুত টিপি শুনক!', 'বাগানের প্রতিটি ছোট্ট বন্ধুতে ট্যাপ করে শোনো!'),
    CAT_FUN,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-sweet-fruits',
    'visual-learning',
    ['general-knowledge', 'science'],
    ['4-5', '6-7'],
    '🥭',
    'bg-[#FFE4E6]',
    'border-rose-200',
    L('Juicy Fruit Market', 'रसीले फलों का बाज़ार', 'ৰসাল ফলৰ বজাৰ', 'মিষ্টি ফলের বাজার'),
    L('Visit a sunny fruit stand with golden mangoes, crunchy apples, and splashy melons!', 'आम, सेब, तरबूज़ और अंगूर के मज़ेदार तथ्य सुनें!', 'আম, আপেল, তৰমুজ আৰু আঙুৰৰ মজাৰ কথা শুনক!', 'আম, আপেল, তরমুজ আর আঙুরের মজার কথা শোনো!'),
    L('Tap each juicy fruit card and spot the fruit from its clue!', 'हर रसीले फल पर टैप करें और सही फल पहचानें!', 'প্ৰতিটো ফলত টিপক আৰু ইংগিতৰ পৰা ফল চিনাক্ত কৰক!', 'প্রতিটি ফলে ট্যাপ করো আর সংকেত শুনে ফলটি চিনে নাও!'),
    CAT_FUN,
    AGE_4_6
  ),
  makeCatalogEntry(
    'fun-crunchy-veggies',
    'visual-learning',
    ['science', 'general-knowledge'],
    ['4-5', '6-7'],
    '🥕',
    'bg-[#DCFCE7]',
    'border-green-200',
    L('Crunchy Veggie Patch', 'ताज़ी सब्ज़ियों का बगीचा', 'তাজা শাক-পাচলিৰ বাৰী', 'তাজা সবজির বাগান'),
    L('Pick orange carrots, little green broccoli trees, sweet corn, and pod peas!', 'गाजर, ब्रोकली, मक्का और हरी मटर की मज़ेदार बातें सीखें!', 'গাজৰ, ব্ৰকলি, মাকৈ আৰু মটৰৰ কথা জানক!', 'গাজর, ব্রকোলি, ভুট্টা আর মটরশুঁটির মজার কথা জানো!'),
    L('Tap each garden vegetable to hear why it helps you grow strong!', 'हर सब्ज़ी पर टैप करें और जानें कि वह क्यों गुणकारी है!', 'প্ৰতিটো পাচলিত টিপি উপকাৰিতা শুনক!', 'প্রতিটি সবজিতে ট্যাপ করে তার উপকারিতা শোনো!'),
    CAT_FUN,
    AGE_4_6
  ),
  makeCatalogEntry(
    'fun-yummy-snacks',
    'visual-learning',
    ['general-knowledge'],
    ['4-5', '6-7'],
    '🥪',
    'bg-[#FEF3C7]',
    'border-amber-200',
    L('Yummy Lunchbox Snacks', 'स्वादिष्ट लंचबॉक्स स्नैक्स', 'মজাৰ টিফিন বক্স', 'মজার টিফিন বক্স'),
    L('Peek inside a healthy lunchbox filled with sandwiches, warm milk, and rainbow salad!', 'पौष्टिक सैंडविच, दूध, चावल और रंगीन सलाद के बारे में जानें!', 'স্বাস্থ্যকৰ ছেণ্ডউইচ, গাখীৰ, ভাত আৰু চালাদ চিনক!', 'পুষ্টিকর স্যান্ডউইচ, দুধ, ভাত আর রঙিন সালাদ দেখো!'),
    L('Tap each healthy snack card to hear its story!', 'हर स्वादिष्ट स्नैक पर टैप करके सुनें!', 'প্ৰতিটো খাদ্যত টিপি মজাৰ কথা শুনক!', 'প্রতিটি খাবারে ট্যাপ করে মজার তথ্য শোনো!'),
    CAT_FUN,
    AGE_4_6
  ),
  makeCatalogEntry(
    'fun-baby-animals',
    'science-gk',
    ['science', 'general-knowledge'],
    ['4-5', '6-7'],
    '🐶',
    'bg-[#FCE7F3]',
    'border-pink-200',
    L('Cute Baby Animals', 'प्यारे नन्हे जानवर', 'মৰমলগা প্ৰাণীৰ পোৱালি', 'মিষ্টি প্রাণীর ছানা'),
    L('Meet playful puppies, purring kittens, waddling ducklings, and pouch-riding joeys!', 'पिल्ला, बिल्ली का बच्चा, बत्तख और कंगारू के बच्चे से मिलें!', 'কুকুৰ, মেকুৰী, হাঁহ আৰু কেংগাৰুৰ পোৱালি চিনক!', 'কুকুরছানা, বিড়ালছানা, হাঁসের ছানা আর ক্যাঙ্গারু ছানার সাথে পরিচয়!'),
    L('Tap each baby animal to learn its cute name and habit!', 'हर नन्हे जानवर पर टैप कर उसका नाम और आदत सुनें!', 'প্ৰতিটো পোৱালিত টিপি নাম আৰু কথা শুনক!', 'প্রতিটি প্রাণীর ছানায় ট্যাপ করে নাম আর গল্প শোনো!'),
    CAT_FUN,
    AGE_4_6
  ),
  makeCatalogEntry(
    'fun-ocean-wonders',
    'science-gk',
    ['science', 'general-knowledge'],
    ['4-5', '6-7', '8'],
    '🐋',
    'bg-[#E0F2FE]',
    'border-sky-200',
    L('Deep Ocean Wonders', 'गहरे समुद्र के अजूबे', 'গভীৰ সাগৰৰ বিস্ময়', 'গভীর সমুদ্রের বিস্ময়'),
    L('Dive under blue waves with friendly whales, 8-armed octopuses, and playful dolphins!', 'नीली व्हेल, ऑक्टोपस, डॉल्फ़िन और समुद्री कछुए की सैर करें!', 'নীলা তিমি, অক্টোপাছ, ডলফিন আৰু কাছৰ জগত চাওক!', 'নীল তিমি, অক্টোপাস, ডলফিন আর কচ্ছপের জগত ঘুরে দেখো!'),
    L('Tap each ocean creature to discover cool sea facts!', 'समुद्र के हर जीव पर टैप कर रोचक बातें सुनें!', 'সাগৰৰ প্ৰতিটো জীৱত টিপি মজাৰ কথা জানক!', 'সমুদ্রের প্রতিটি প্রাণীতে ট্যাপ করে মজার তথ্য জানো!'),
    CAT_FUN,
    AGE_4_8
  ),
  makeCatalogEntry(
    'fun-fairy-castles',
    'visual-learning',
    ['general-knowledge', 'english'],
    ['4-5', '6-7'],
    '🏰',
    'bg-[#F3E8FF]',
    'border-purple-200',
    L('Storybook Castle & Magic', 'कहानियों का महल और जादू', 'ৰূপকথাৰ দুৰ্গ আৰু যাদু', 'রূপকথার দুর্গ ও জাদু'),
    L('Explore fairy-tale castles, kind unicorns, friendly dragons, and glowing rainbows!', 'जादुई महल, यूनिकॉर्न, दोस्त ड्रैगन और इंद्रधनुष की दुनिया देखें!', 'ৰূপকথাৰ দুৰ্গ, ইউনিকৰ্ণ, ড্ৰেগন আৰু ৰামধেনু চাওক!', 'রূপকথার দুর্গ, ইউনিকর্ন, বন্ধু ড্রাগন আর রংধনু দেখো!'),
    L('Tap each storybook wonder to hear its tale!', 'कहानी के हर चित्र पर टैप कर सुनें!', 'ৰূপকথাৰ প্ৰতিখন ছবিত টিপি শুনক!', 'রূপকথার প্রতিটি ছবিতে ট্যাপ করে শোনো!'),
    CAT_FUN,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-helper-vehicles',
    'visual-learning',
    ['general-knowledge'],
    ['4-5', '6-7'],
    '🚒',
    'bg-[#FFEDD5]',
    'border-orange-200',
    L('Super Helper Vehicles', 'मददगार गाड़ियाँ', 'সহায়কাৰী গাড়ী', 'সাহায্যকারী গাড়ি'),
    L('Hear how fire engines, ambulances, school buses, and farm tractors help our town!', 'दमकल, एम्बुलेंस, स्कूल बस और ट्रैक्टर के काम जानें!', 'অগ্নিনিৰ্বাপক, এম্বুলেন্স, স্কুল বাছ আৰু ট্ৰেক্টৰৰ কাম শিকক!', 'দমকল, অ্যাম্বুলেন্স, স্কুল বাস আর ট্রাক্টরের কাজ জানো!'),
    L('Tap each helper vehicle to hear how it serves people!', 'हर मददगार गाड़ी पर टैप करके उसके काम सुनें!', 'প্ৰতিখন গাড়ীত টিপি তাৰ কাম শুনক!', 'প্রতিটি গাড়িতে ট্যাপ করে তাদের কাজের কথা শোনো!'),
    CAT_FUN,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-animal-tracks',
    'science-gk',
    ['science', 'brain-games'],
    ['6-7', '8'],
    '🐾',
    'bg-[#FEF9C3]',
    'border-yellow-200',
    L('Wild Paws & Tracks', 'जानवरों के पदचिह्न', 'প্ৰাণীৰ খোজৰ চিন', 'প্রাণীর পায়ের ছাপ'),
    L('Be a nature detective and discover tiger paws, webbed duck feet, and camel tracks!', 'बाघ, हाथी, बत्तख और ऊँट के पैरों की खासियत जानें!', 'বাঘ, হাতী, হাঁহ আৰু উটৰ ভৰিৰ খোজৰ ৰহস্য জানক!', 'বাঘ, হাতি, হাঁস আর উটের পায়ের ছাপের রহস্য জানো!'),
    L('Tap each animal track card and guess the animal in Find It!', 'हर पदचिह्न कार्ड पर टैप करें और जानवर पहचानें!', 'প্ৰতিটো খোজৰ কাৰ্ডত টিপি প্ৰাণী চিনাক্ত কৰক!', 'প্রতিটি পায়ের ছাপে ট্যাপ করে প্রাণীটিকে চিনে নাও!'),
    CAT_FUN,
    AGE_5_8
  ),
  makeCatalogEntry(
    'fun-world-landmarks',
    'science-gk',
    ['general-knowledge'],
    ['6-7', '8'],
    '🕌',
    'bg-[#CCFBF1]',
    'border-teal-200',
    L('World Wonders Tour', 'दुनिया के अजूबों की सैर', 'পৃথিৱীৰ বিস্ময় ভ্ৰমণ', 'পৃথিবীর বিস্ময় ভ্রমণ'),
    L('Travel from the Taj Mahal to the Eiffel Tower, Pyramids, and snowy Mount Fuji!', 'ताजमहल, एफ़िल टॉवर, पिरामिड और माउंट फ़ूजी की सैर करें!', 'তাজমহল, আইফেল টাৱাৰ, পিৰামিড আৰু মাউণ্ট ফুজি চাওক!', 'তাজমহল, আইফেল টাওয়ার, পিরামিড আর মাউন্ট ফুজি ঘুরে দেখো!'),
    L('Tap each famous landmark around the world to hear its fact!', 'दुनिया की हर प्रसिद्ध इमारत पर टैप कर जानें!', 'পৃথিৱীৰ প্ৰতিটো বিখ্যাত কীৰ্তিচিহ্নত টিপি শুনক!', 'পৃথিবীর প্রতিটি বিখ্যাত স্থাপনায় ট্যাপ করে জানো!'),
    CAT_FUN,
    AGE_5_8
  ),
  makeCatalogEntry(
    'fun-cozy-home',
    'visual-learning',
    ['general-knowledge', 'english'],
    ['4-5', '6-7'],
    '🛋️',
    'bg-[#FFEDD5]',
    'border-amber-200',
    L('Rooms in My Cosy Home', 'मेरे प्यारे घर के कमरे', 'আমাৰ মৰমৰ ঘৰৰ কোঠা', 'আমাদের মিষ্টি বাড়ির ঘর'),
    L('Tour the bedroom, sunny kitchen, study desk, and balcony garden with friendly words!', 'शयनकक्ष, रसोई, पढ़ने की मेज़ और बगीचे के नाम सीखें!', 'শোৱনি কোঠা, পাকঘৰ, পঢ়া মেজ আৰু বাগিচা চিনক!', 'শোবার ঘর, রান্নাঘর, পড়ার টেবিল আর বারান্দার বাগান চেনো!'),
    L('Tap each cosy room to hear what families do there!', 'हर कमरे पर टैप करें और जानें वहाँ क्या होता है!', 'প্ৰতিটো কোঠাত টিপি মজাৰ কথা শুনক!', 'প্রতিটি ঘরে ট্যাপ করে সেখানকার মজার কথা শোনো!'),
    CAT_FUN,
    AGE_4_6
  ),
  makeCatalogEntry(
    'fun-playground-fun',
    'visual-learning',
    ['general-knowledge'],
    ['4-5', '6-7'],
    '🛝',
    'bg-[#CFFAFE]',
    'border-cyan-200',
    L('Sunny Playground Fun', 'खेल के मैदान की मस्ती', 'খেলপথাৰৰ আনন্দ', 'খেলার মাঠের মজা'),
    L('Explore slides, colourful kites, safe bicycle rides, and sandy bucket castles!', 'फिसलपट्टी, पतंग, साइकिल और रेत के महल की मज़ेदार बातें!', 'পিচলি খেলা, চিলা, চাইকেল আৰু বালিৰ ঘৰৰ কথা শিকক!', 'স্লাইড, ঘুড়ি, সাইকেল আর বালির দুর্গের মজার গল্প!'),
    L('Tap each playground activity to hear joyful play tips!', 'हर खेल पर टैप कर सुरक्षा और मस्ती के टिप्स सुनें!', 'প্ৰতিটো খেলত টিপি মজাৰ টিপছ শুনক!', 'প্রতিটি খেলায় ট্যাপ করে মজার আর নিরাপদ খেলার কথা শোনো!'),
    CAT_FUN,
    AGE_4_7
  ),

  // --- 10 Interactive Creative Pretend-Play Builders ---
  makeCatalogEntry(
    'fun-build-snowman',
    'drawing-studio',
    ['drawing', 'shapes-patterns'],
    ['4-5', '6-7'],
    '⛄',
    'bg-[#E0F2FE]',
    'border-sky-200',
    L('Build a Happy Snowman', 'प्यारा स्नोमैन बनाएँ', 'হাঁহিমুখীয়া বৰফমানৱ সাজা', 'হাসিখুশি তুষারমানব বানাও'),
    L('Dress up a cheerful snowman with a carrot nose, warm scarf, top hat & snowflakes!', 'गाजर की नाक, मफलर, टोपी और बर्फ़ से प्यारा स्नोमैन सजाएँ!', 'গাজৰৰ নাক, মাফলাৰ, টুপী আৰু বৰফেৰে বৰফমানৱ সজাওক!', 'গাজরের নাক, মাফলার, টুপি আর বরফ দিয়ে তুষারমানব সাজাও!'),
    L('Tap at least 5 items below to decorate your snowman, then celebrate!', 'अपना स्नोमैन सजाने के लिए कम से कम 5 चीज़ें चुनें!', 'বৰফমানৱ সজাবলৈ অন্ততঃ ৫টা বস্তু টিপক!', 'তুষারমানব সাজাতে নিচ থেকে অন্তত ৫টি জিনিস ট্যাপ করো!'),
    CAT_CREATIVE,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-decorate-cake',
    'drawing-studio',
    ['drawing'],
    ['4-5', '6-7'],
    '🎂',
    'bg-[#FCE7F3]',
    'border-pink-200',
    L('Decorate a Birthday Cake', 'जन्मदिन का केक सजाएँ', 'জন্মদিনৰ কেক সজোৱা', 'জন্মদিনের কেক সাজাও'),
    L('Add sweet strawberries, cherries, candles, sparkles & balloons to a party cake!', 'स्ट्रॉबेरी, चेरी, मोमबत्ती और गुब्बारों से शानदार केक सजाएँ!', 'ষ্ট্ৰবেৰী, চেৰী, মমবাতি আৰু বেলুনেৰে কেক সজাওক!', 'স্ট্রবেরি, চেরি, মোমবাতি আর বেলুন দিয়ে জন্মদিনের কেক সাজাও!'),
    L('Tap toppings and party decorations to design your dream cake!', 'अपना पसंदीदा केक सजाने के लिए टॉपिंग्स पर टैप करें!', 'কেক সজাবলৈ পছন্দৰ বস্তুবোৰত টিপক!', 'পছন্দের টপিংস ট্যাপ করে তোমার স্বপ্নের কেক সাজাও!'),
    CAT_CREATIVE,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-grow-sunflower',
    'science-gk',
    ['science', 'drawing'],
    ['4-5', '6-7'],
    '🌻',
    'bg-[#ECFCCB]',
    'border-lime-200',
    L('Grow a Giant Sunflower', 'सूरजमुखी का पौधा उगाएँ', 'সূৰ্যমুখী ফুল ফুলাওক', 'সূর্যমুখী ফুল ফোটাও'),
    L('Add soil, seed, fresh water, warm sunshine & helper bees to bloom a tall sunflower!', 'मिट्टी, बीज, पानी और धूप देकर सुंदर सूरजमुखी खिलाएँ!', 'মাটি, গুটি, পানী আৰু ৰ’দ দি সূৰ্যমুখী গজাই তোলক!', 'মাটি, বীজ, জল আর রোদ দিয়ে সুন্দর সূর্যমুখী ফোটাও!'),
    L('Tap each garden helper to help your sunflower grow tall!', 'सूरजमुखी उगाने के लिए हर चीज़ पर टैप करें!', 'সূৰ্যমুখী ফুলাবলৈ প্ৰতিটো সহায়কাৰীত টিপক!', 'সূর্যমুখী ফোটাতে প্রতিটি উপাদানে ট্যাপ করো!'),
    CAT_CREATIVE,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-pack-schoolbag',
    'visual-learning',
    ['general-knowledge'],
    ['4-5', '6-7'],
    '🎒',
    'bg-[#FEF3C7]',
    'border-amber-200',
    L('Pack Your School Bag', 'अपना स्कूल बैग पैक करें', 'স্কুল বেগ সজাওক', 'স্কুলের ব্যাগ গোছাও'),
    L('Pack storybooks, pencil box, crayons, lunchbox & water bottle for a happy school day!', 'किताब, पेंसिल बॉक्स, क्रेयॉन, टिफ़िन और बोतल बैग में रखें!', 'কিতাপ, পেঞ্চিল, ক্ৰেয়ন, টিফিন আৰু বটল বেগত ভৰাওক!', 'বই, পেন্সিল বক্স, রং, টিফিন আর জলের বোতল ব্যাগে গোছাও!'),
    L('Tap the school essentials to pack your backpack neatly!', 'स्कूल की ज़रूरी चीज़ों पर टैप करके बैग तैयार करें!', 'স্কুলৰ প্ৰয়োজনীয় বস্তুবোৰত টিপি বেগ সাজু কৰক!', 'স্কুলের দরকারি জিনিসগুলোতে ট্যাপ করে ব্যাগ গুছিয়ে নাও!'),
    CAT_CREATIVE,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-weather-dressup',
    'visual-learning',
    ['science', 'general-knowledge'],
    ['4-5', '6-7'],
    '☂️',
    'bg-[#CFFAFE]',
    'border-cyan-200',
    L('Rainy Day Dress-Up', 'बरसात के कपड़े चुनें', 'বৰষুণৰ দিনৰ সাজ-পোচাক', 'বৃষ্টির দিনের সাজগোজ'),
    L('Pick an umbrella, raincoat, puddle boots & a paper boat for splashing in the rain!', 'छाता, रेनकोट, जूते और कागज़ की नाव के साथ बारिश के लिए तैयार हों!', 'ছাতি, ৰেইনকোট, জোতা আৰু কাগজৰ নাও বাছনি কৰক!', 'ছাতা, রেনকোট, বুট আর কাগজের নৌকা নিয়ে বৃষ্টির জন্য সাজো!'),
    L('Tap 5 cosy rainy-day items to get ready!', 'बरसात के 5 सामान चुनकर तैयार हो जाएँ!', 'বৰষুণৰ ৫টা বস্তু বাছনি কৰক!', 'বৃষ্টির ৫টি দরকারি জিনিস বেছে নিয়ে তৈরি হও!'),
    CAT_CREATIVE,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-fruit-salad',
    'visual-learning',
    ['science', 'general-knowledge'],
    ['4-5', '6-7'],
    '🥣',
    'bg-[#FFE4E6]',
    'border-rose-200',
    L('Make a Rainbow Fruit Bowl', 'रंगीन फ्रूट सलाद बनाएँ', 'ৰঙীন ফলৰ চালাদ বনাওক', 'রঙিন ফলের সালাদ বানাও'),
    L('Toss apples, bananas, golden mangoes, grapes & kiwi into a delicious rainbow bowl!', 'सेब, केला, आम, अंगूर और कीवी मिलाकर फ्रूट सलाद बनाएँ!', 'আপেল, কল, আম, আঙুৰ আৰু কিৱিৰে ফলৰ চালাদ বনাওক!', 'আপেল, কলা, আম, আঙুর আর কিউই দিয়ে রঙিন ফলের সালাদ বানাও!'),
    L('Tap your favourite fruits to fill the rainbow salad bowl!', 'रंगीन बाउल भरने के लिए मनपसंद फलों पर टैप करें!', 'বাটিটো ভৰাবলৈ প্ৰিয় ফলবোৰত টিপক!', 'বাটি ভরতে তোমার প্রিয় ফলগুলোতে ট্যাপ করো!'),
    CAT_CREATIVE,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-feed-pets',
    'science-gk',
    ['science', 'general-knowledge'],
    ['4-5', '6-7'],
    '🐾',
    'bg-[#DCFCE7]',
    'border-emerald-200',
    L('Feed the Happy Pets', 'प्यारे पालतू जानवरों को खिलाएँ', 'পোহনীয়া জন্তুক খোৱাওক', 'পোষা প্রাণীদের খাওয়াও'),
    L('Give crunchy carrots to Bunny, milk to Kitty, seeds to Parrot, and flakes to Goldfish!', 'खरगोश, बिल्ली, पिल्ला, तोता और मछली को उनका पसंदीदा खाना दें!', 'খৰগোচ, মেকুৰী, কুকুৰ, ভাটৌ আৰু মাছক আহাৰ দিয়ক!', 'খরগোশ, বিড়াল, কুকুরছানা, টিয়া আর মাছকে তাদের প্রিয় খাবার দাও!'),
    L('Tap each pet treat to feed all the friendly animals!', 'हर पालतू जानवर को खाना खिलाने के लिए टैप करें!', 'প্ৰতিটো জন্তুক খোৱাবলৈ টিপক!', 'প্রতিটি পোষা প্রাণীকে খাওয়াতে ট্যাপ করো!'),
    CAT_CREATIVE,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-tidy-toyroom',
    'visual-learning',
    ['general-knowledge', 'brain-games'],
    ['4-5', '6-7'],
    '🧸',
    'bg-[#FEF9C3]',
    'border-yellow-200',
    L('Tidy Up the Toy Shelf', 'खिलौनों की अलमारी सजाएँ', 'খেলনাৰ কোঠা পৰিপাটি কৰক', 'খেলনার ঘর গোছাও'),
    L('Put away Teddy Bear, blocks, books, balls, crayons & toy cars into a neat shelf!', 'टेडी, ब्लॉक्स, किताबें, गेंद और क्रेयॉन को सही जगह रखें!', 'টেডী, ব্লক, কিতাপ, বল আৰু ক্ৰেয়ন পৰিপাটিকৈ থওক!', 'টেডি, ব্লক, বই, বল আর রং পেন্সিল সুন্দর করে গুছিয়ে রাখো!'),
    L('Tap each toy to place it neatly on the shelf!', 'हर खिलौने पर टैप कर उसे साफ-सुथरा रखें!', 'প্ৰতিটো খেলনাত টিপি সজাই থওক!', 'প্রতিটি খেলনায় ট্যাপ করে তাকে গুছিয়ে রাখো!'),
    CAT_CREATIVE,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-friendly-monster',
    'drawing-studio',
    ['drawing'],
    ['4-5', '6-7', '8'],
    '👾',
    'bg-[#EDE9FE]',
    'border-violet-200',
    L('Create a Friendly Monster', 'मज़ाकिया दोस्त मॉन्स्टर बनाएँ', 'মজাৰ বন্ধুত্বপূৰ্ণ মন্সটাৰ', 'মজার বন্ধুত্বপূর্ণ দানব বানাও'),
    L('Mix googly eyes, cool shades, butterfly wings, a tiny crown & guitar for giggle fun!', 'बड़ी आँखें, चश्मा, पंख, ताज और गिटार से मज़ेदार दोस्त बनाएँ!', 'ডাঙৰ চকু, চশমা, পাখি, মুকুট আৰু গীটাৰেৰে বন্ধু সজাওক!', 'বড় চোখ, রোদচশমা, ডানা, মুকুট আর গিটার দিয়ে মজার বন্ধু বানাও!'),
    L('Tap 5 silly accessories to design your goofy friend!', 'अपना मज़ेदार दोस्त बनाने के लिए 5 चीज़ें चुनें!', 'মজাৰ বন্ধু সাজিবলৈ ৫টা বস্তু বাছনি কৰক!', 'মজার বন্ধু বানাতে ৫টি জিনিস বেছে নাও!'),
    CAT_CREATIVE,
    AGE_4_8
  ),
  makeCatalogEntry(
    'fun-dream-treehouse',
    'drawing-studio',
    ['drawing', 'shapes-patterns'],
    ['4-5', '6-7', '8'],
    '🌳',
    'bg-[#CCFBF1]',
    'border-teal-200',
    L('Design a Dream Treehouse', 'सपनों का ट्रीहाउस सजाएँ', 'সপোনৰ ট্ৰী-হাউছ সজোৱা', 'স্বপ্নের ট্রি-হাউস সাজাও'),
    L('Add a rope ladder, glowing lantern, book nook, telescope, club flag & owl neighbour!', 'सीढ़ी, लालटेन, किताबें, दूरबीन और झंडे से ट्रीहाउस बनाएँ!', 'জখলা, চাকি, কিতাপ, দূৰবীণ আৰু পতাকাৰে ট্ৰী-হাউছ সজাওক!', 'দড়ির মই, লণ্ঠন, বইয়ের কোণ, দূরবীন আর পতাকা দিয়ে ট্রি-হাউস সাজাও!'),
    L('Tap 5 cosy features to build your storybook treehouse!', 'अपना प्यारा ट्रीहाउस बनाने के लिए 5 चीज़ें चुनें!', 'ট্ৰী-হাউছ সাজিবলৈ ৫টা বস্তুত টিপক!', 'ট্রি-হাউস বানাতে ৫টি জিনিস ট্যাপ করো!'),
    CAT_CREATIVE,
    AGE_4_8
  ),

  // --- 10 Fun Riddles & Mystery Detective Activities ---
  makeCatalogEntry(
    'fun-animal-riddles',
    'puzzle-centre',
    ['puzzles', 'science'],
    ['4-5', '6-7', '8'],
    '🦁',
    'bg-[#FEF3C7]',
    'border-amber-200',
    L('Who Am I? Animal Riddles', 'मैं कौन हूँ? जानवर पहेलियाँ', 'মই কোন? প্ৰাণীৰ সাঁথৰ', 'আমি কে? প্রাণীর ধাঁধা'),
    L('Read cheerful clues and guess the mystery animal — peek at a hint anytime!', 'प्यारे सुराग पढ़कर छिपे हुए जानवर का नाम पहचानें!', 'ধুনীয়া ইংগিত পঢ়ি লুকাই থকা প্ৰাণীটো চিনাক্ত কৰক!', 'মজার সংকেত পড়ে লুকানো প্রাণীটিকে চিনে নাও!'),
    L('Listen or read each riddle clue and tap the matching animal!', 'पहेली पढ़ें या सुनें और सही जानवर चुनें!', 'সাঁথৰটো পঢ়ি বা শুনি শুদ্ধ প্ৰাণীটোত টিপক!', 'ধাঁধাটি পড়ো বা শোনো আর সঠিক প্রাণীটিতে ট্যাপ করো!'),
    CAT_RIDDLE,
    AGE_4_8
  ),
  makeCatalogEntry(
    'fun-fruit-riddles',
    'puzzle-centre',
    ['puzzles', 'general-knowledge'],
    ['4-5', '6-7'],
    '🍍',
    'bg-[#FFE4E6]',
    'border-rose-200',
    L('Guess the Yummy Fruit', 'मीठे फल की पहेली', 'মিঠা ফলৰ সাঁথৰ', 'ফলের মজার ধাঁধা'),
    L('Can you guess which fruit wears a spiky crown or curves like a yellow smile?', 'बताओ कौन सा फल ताज पहनता है और कौन सा पीला मुड़ा है?', 'কওকচোন কোনটো ফলৰ মূৰত মুকুট থাকে?', 'বলো তো কোন ফলের মাথায় মুকুট আর কোনটি হলুদ বাঁকা?'),
    L('Read the juicy fruit clue and tap the right picture!', 'फल की पहेली पढ़ें और सही चित्र चुनें!', 'ফলৰ সাঁথৰ পঢ়ি শুদ্ধ ছবিত টিপক!', 'ফলের ধাঁধা পড়ে সঠিক ছবিতে ট্যাপ করো!'),
    CAT_RIDDLE,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-sky-riddles',
    'puzzle-centre',
    ['puzzles', 'science'],
    ['4-5', '6-7', '8'],
    '🌈',
    'bg-[#E0F2FE]',
    'border-sky-200',
    L('Sky & Weather Mysteries', 'आसमान और मौसम की पहेलियाँ', 'আকাশ আৰু বতৰৰ সাঁথৰ', 'আকাশ ও আবহাওয়ার ধাঁধা'),
    L('Solve 5 bright riddles about the Sun, Moon, fluffy clouds, stars & rainbows!', 'सूरज, चाँद, बादल, तारे और इंद्रधनुष की 5 पहेलियाँ हल करें!', 'বেলি, জোন, ডাৱৰ, তৰা আৰু ৰামধেনুৰ ৫টা সাঁথৰ সমাধান কৰক!', 'সূর্য, চাঁদ, মেঘ, তারা আর রংধনু নিয়ে ৫টি ধাঁধা মেলাও!'),
    L('Pick the sky wonder that matches each clue!', 'हर सुराग से मेल खाने वाला आसमानी चित्र चुनें!', 'ইংগিতৰ লগত মিলা আকাশৰ ছবি বাছক!', 'সংকেতের সাথে মেলা আকাশের ছবি বেছে নাও!'),
    CAT_RIDDLE,
    AGE_4_8
  ),
  makeCatalogEntry(
    'fun-home-riddles',
    'puzzle-centre',
    ['puzzles', 'general-knowledge'],
    ['4-5', '6-7'],
    '⏰',
    'bg-[#FFEDD5]',
    'border-orange-200',
    L('Around the House Clues', 'घर की चीज़ों की पहेलियाँ', 'ঘৰৰ বস্তুৰ সাঁথৰ', 'ঘরের জিনিসের ধাঁধা'),
    L('What goes tick-tock on the wall or keeps you dry in the rain? Guess 5 home mysteries!', 'घर की 5 रोज़मर्रा की चीज़ों की मज़ेदार पहेलियाँ सुलझाएँ!', 'ঘৰৰ ৫টা চিনাকি বস্তুৰ মজাৰ সাঁথৰ সমাধান কৰক!', 'ঘরের ৫টি পরিচিত জিনিসের মজার ধাঁধা মেলাও!'),
    L('Read the mystery clue and tap the everyday home item!', 'पहेली पढ़ें और घर की सही चीज़ पर टैप करें!', 'সাঁথৰ পঢ়ি ঘৰৰ শুদ্ধ বস্তুটোত টিপক!', 'ধাঁধা পড়ে ঘরের সঠিক জিনিসটিতে ট্যাপ করো!'),
    CAT_RIDDLE,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-helper-riddles',
    'puzzle-centre',
    ['puzzles', 'general-knowledge'],
    ['4-5', '6-7', '8'],
    '👩‍⚕️',
    'bg-[#DCFCE7]',
    'border-emerald-200',
    L('Community Helper Clues', 'मददगार लोगों की पहेलियाँ', 'সমাজৰ সহায়কাৰীৰ সাঁথৰ', 'সাহায্যকারীদের ধাঁধা'),
    L('Guess the doctor, farmer, chef, teacher, and aeroplane pilot from friendly clues!', 'डॉक्टर, किसान, शेफ़, शिक्षिका और पायलट को पहचानें!', 'ডাক্তৰ, খেতিয়ক, ৰান্ধনী, শিক্ষয়িত্ৰী আৰু পাইলট চিনাক্ত কৰক!', 'ডাক্তার, কৃষক, রাঁধুনি, শিক্ষিকা আর পাইলটকে চিনে নাও!'),
    L('Match each helpful job clue to the right community hero!', 'हर सुराग से सही मददगार को पहचानें!', 'প্ৰতিটো ইংগিতৰ পৰা সঠিক সহায়কাৰী বাছক!', 'প্রতিটি সংকেত থেকে সঠিক সাহায্যকারী বেছে নাও!'),
    CAT_RIDDLE,
    AGE_4_8
  ),
  makeCatalogEntry(
    'fun-story-riddles',
    'puzzle-centre',
    ['puzzles', 'english'],
    ['5-6' as AgeBand, '6-7', '8'].filter((a): a is AgeBand => a === '4-5' || a === '6-7' || a === '8'),
    '📖',
    'bg-[#F3E8FF]',
    'border-purple-200',
    L('Fairy Tale Character Clues', 'कहानियों के पात्र पहचानें', 'সাধু কথাৰ চৰিত্ৰ চিনা', 'রূপকথার চরিত্র চেনা'),
    L('Guess the Thirsty Crow, Slow Tortoise, Helpful Mouse & Jack’s Beanstalk!', 'प्यासा कौआ, कछुआ, नन्हा चूहा और जादुई बेल की कहानी पहचानें!', 'তৃষ্ণাতুৰ কাউৰী, কাছ, সৰু এন্দুৰ আৰু যাদুৰ গছ চিনাক্ত কৰক!', 'তৃষ্ণার্ত কাক, কচ্ছপ, ছোট্ট ইঁদুর আর জ্যাকের শিমগাছ চিনে নাও!'),
    L('Read each classic story clue and pick the hero!', 'कहानी का सुराग पढ़ें और सही पात्र चुनें!', 'সাধুৰ ইংগিত পঢ়ি শুদ্ধ চৰিত্ৰ বাছক!', 'গল্পের সংকেত পড়ে সঠিক চরিত্রটি বেছে নাও!'),
    CAT_RIDDLE,
    AGE_5_8
  ),
  makeCatalogEntry(
    'fun-silly-rhymes',
    'language-centre',
    ['english', 'puzzles'],
    ['4-5', '6-7'],
    '🎩',
    'bg-[#FCE7F3]',
    'border-pink-200',
    L('Silly Rhyme Time', 'मज़ेदार तुकबंदी खेल', 'মজাৰ ছন্দৰ খেল', 'মজার ছন্দের খেলা'),
    L('Pair CAT with HAT, SUN with RUN, and BOAT with GOAT in giggly rhyming clues!', 'तुकबंदी वाले अंग्रेज़ी शब्दों को चित्रों के साथ मिलाएँ!', 'ছন্দ মিলা ইংৰাজী শব্দবোৰ ছবিৰ সৈতে মিলাওক!', 'ছন্দ মেলানো ইংরেজি শব্দগুলো ছবির সাথে মেলাও!'),
    L('Listen for the ending sound and tap the rhyming word!', 'आखिरी ध्वनि सुनें और तुकबंदी वाला चित्र चुनें!', 'শেষৰ ধ্বনি শুনি ছন্দ মিলা শব্দত টিপক!', 'শেষের উচ্চারণ শুনে ছন্দ মেলানো শব্দে ট্যাপ করো!'),
    CAT_RIDDLE,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-sound-detective',
    'memory-brain',
    ['brain-games', 'general-knowledge'],
    ['4-5', '6-7'],
    '🔔',
    'bg-[#FEF9C3]',
    'border-yellow-200',
    L('What Makes That Sound?', 'यह आवाज़ किसकी है?', 'এই শব্দটো কাৰ?', 'শব্দের গোয়েন্দা'),
    L('Who goes Moo-Moo, Hoot-Hoot, Choo-Choo, and Ring-Ring? Solve 5 sound clues!', 'मूं-मूं, छुक-छुक, हू-हू और ट्रिन-ट्रिन की आवाज़ पहचानें!', 'হাম্বা, ঝুক-ঝুক, হু-হু আৰু ট্ৰিং-ট্ৰিং শব্দ চিনাক্ত কৰক!', 'হাম্বা, ঝিক-ঝিক, হু-হু আর ক্রিং-ক্রিং শব্দ চিনে নাও!'),
    L('Read the sound clue and tap who makes that noise!', 'आवाज़ का सुराग पढ़ें और सही चित्र पर टैप करें!', 'শব্দৰ ইংগিত পঢ়ি শুদ্ধ ছবিত টিপক!', 'শব্দের সংকেত পড়ে সঠিক ছবিতে ট্যাপ করো!'),
    CAT_RIDDLE,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-day-or-night',
    'science-gk',
    ['science', 'brain-games'],
    ['4-5', '6-7'],
    '🌙',
    'bg-[#E0E7FF]',
    'border-indigo-200',
    L('Daytime or Nighttime?', 'दिन या रात पहचानें', 'দিন নে ৰাতি?', 'দিন নাকি রাত?'),
    L('Sort sunny butterflies, twinkling fireflies, breakfast, and hooting owls into Day or Night!', 'तितलियाँ, जुगनू, नाश्ता और उल्लू को दिन या रात में पहचानें!', 'পখিলা, জোনাকী পৰুৱা, জলপান আৰু ফেঁচাক দিন বা ৰাতিত বাছক!', 'প্রজাপতি, জোনাকি, নাশতা আর পেঁচাকে দিন বা রাতে সাজাও!'),
    L('Tap Daytime ☀️ or Nighttime 🌙 for each cheerful clue!', 'हर चित्र के लिए दिन ☀️ या रात 🌙 चुनें!', 'প্ৰতিটো প্ৰশ্নৰ বাবে দিন ☀️ বা ৰাতি 🌙 বাছক!', 'প্রতিটি প্রশ্নের জন্য দিন ☀️ অথবা রাত 🌙 বেছে নাও!'),
    CAT_RIDDLE,
    AGE_4_6
  ),
  makeCatalogEntry(
    'fun-big-or-small',
    'number-centre',
    ['mathematics', 'shapes-patterns'],
    ['4-5', '6-7'],
    '🐋',
    'bg-[#CCFBF1]',
    'border-teal-200',
    L('Giant or Tiny? Compare!', 'बड़ा या छोटा तुलना करें', 'ডাঙৰ নে সৰু?', 'বড় নাকি ছোট?'),
    L('Compare blue whales vs ants, cherries vs watermelons, and banyan trees vs tulips!', 'व्हेल-चींटी, तरबूज़-चेरी और पेड़-फूल की मज़ेदार तुलना करें!', 'তিমি-পৰুৱা, তৰমুজ-চেৰী আৰু গছ-ফুলৰ তুলনা কৰক!', 'তিমি-পিঁপড়ে, তরমুজ-চেরি আর বটগাছ-ফুলের মজার তুলনা করো!'),
    L('Read carefully and tap the BIGGER or SMALLER picture!', 'ध्यान से पढ़ें और बड़ा या छोटा चित्र चुनें!', 'মন দি পঢ়ি ডাঙৰ বা সৰু ছবিত টিপক!', 'মন দিয়ে পড়ে বড় বা ছোট ছবিটিতে ট্যাপ করো!'),
    CAT_RIDDLE,
    AGE_4_6
  ),

  // --- 8 Tactile Pop, Movement & Play Activities ---
  makeCatalogEntry(
    'fun-bubble-pop-count',
    'number-centre',
    ['mathematics', 'brain-games'],
    ['4-5', '6-7'],
    '🫧',
    'bg-[#E0F2FE]',
    'border-sky-200',
    L('Pop Bubbles 1 to 10', '1 से 10 बुलबुले फोड़ें', '১–১০ বুৰবুৰণি ফুটাওক', 'বুদবুদ ফাটাও ১–১০'),
    L('Pop shiny floating soap bubbles in exact counting order from 1 all the way to 10!', 'चमकते साबुन के बुलबुलों को 1 से 10 के सही क्रम में फोड़ें!', 'জিলিকা চাবোনৰ বুৰবুৰণিবোৰ ১ৰ পৰা ১০লৈ ক্ৰমত ফুটাওক!', 'ঝলমলে সাবানের বুদবুদগুলো ১ থেকে ১০ পর্যন্ত পরপর ফাটাও!'),
    L('Tap bubble #1 first, then #2, #3... all the way to #10!', 'पहले 1, फिर 2, 3... इसी क्रम में 10 तक बुलबुले फोड़ें!', 'প্ৰথমে ১, তাৰপাছত ২, ৩... এনেকৈ ১০লৈ ফুটাওক!', 'প্রথমে ১, তারপর ২, ৩... এভাবে ১০ পর্যন্ত ফাটাও!'),
    CAT_ACTIVE,
    AGE_4_6
  ),
  makeCatalogEntry(
    'fun-balloon-rainbow-pop',
    'visual-learning',
    ['shapes-patterns', 'brain-games'],
    ['4-5', '6-7'],
    '🎈',
    'bg-[#FFE4E6]',
    'border-rose-200',
    L('Rainbow Balloon Pop', 'इंद्रधनुष गुब्बारे फोड़ें', 'ৰামধেনু বেলুন ফুটাওক', 'রংধনু বেলুন ফাটাও'),
    L('Pop floating balloons matching the called colour — Red, Yellow, Blue, Green & Purple!', 'बताए गए रंग के तैरते हुए गुब्बारे ढूँढें और फोड़ें!', 'কোৱা ৰঙৰ উৰণীয়া বেলুনবোৰ বিচাৰি ফুটাওক!', 'বলে দেওয়া রঙের উড়ন্ত বেলুনগুলো খুঁজে ফাটাও!'),
    L('Read the target colour at the top and pop every matching balloon!', 'ऊपर लिखा रंग देखें और उसी रंग के गुब्बारे फोड़ें!', 'ওপৰত লিখা ৰঙৰ বেলুনবোৰ বিচাৰি টিপক!', 'ওপরে লেখা রঙের সব বেলুন খুঁজে ট্যাপ করো!'),
    CAT_ACTIVE,
    AGE_4_6
  ),
  makeCatalogEntry(
    'fun-simon-happy-moves',
    'memory-brain',
    ['brain-games', 'general-knowledge'],
    ['4-5', '6-7', '8'],
    '🤸',
    'bg-[#FEF3C7]',
    'border-amber-200',
    L('Happy Movement Stretches', 'मज़ेदार व्यायाम और नृत्य', 'আনন্দৰ ব্যায়াম', 'মজার ব্যায়াম ও নাচ'),
    L('Stand up and try 6 joyful screen-break moves: clap, star stretch, tiptoe & big hug!', 'खड़े होकर 6 मज़ेदार व्यायाम करें — ताली, तारा खिंचाव और मार्च!', 'থিয় হৈ ৬টা মজাৰ ব্যায়াম কৰক — চাপৰি, জাঁপ আৰু মাৰ্চ!', 'দাঁড়িয়ে ৬টি মজার ব্যায়াম করো — তালি, তারা স্ট্রেচ আর মার্চ!'),
    L('Do each cheerful movement together and tap "I Did It!" to earn stars!', 'हर व्यायाम करें और तारे पाने के लिए "मैंने किया!" दबाएँ!', 'প্ৰতিটো ব্যায়াম কৰি "মই কৰিলোঁ!" বটমত টিপক!', 'প্রতিটি ব্যায়াম করে তারা জিততে "আমি করেছি!" ট্যাপ করো!'),
    CAT_ACTIVE,
    AGE_4_8
  ),
  makeCatalogEntry(
    'fun-animal-yoga',
    'science-gk',
    ['science', 'general-knowledge'],
    ['4-5', '6-7', '8'],
    '🧘',
    'bg-[#DCFCE7]',
    'border-emerald-200',
    L('Calm Animal Yoga Poses', 'शांत जानवर योग आसन', 'প্ৰাণীৰ শান্ত যোগাসন', 'প্রাণীদের যোগব্যায়াম'),
    L('Breathe calm and try Butterfly, Tree, Stretchy Cat, Frog & Cloud Rest yoga poses!', 'तितली, वृक्ष, बिल्ली, मेंढक और शांत बादल योग आसन आज़माएँ!', 'পখিলা, বৃক্ষ, মেকুৰী, ভেকুলী আৰু শান্ত যোগাসন কৰক!', 'প্রজাপতি, বৃক্ষ, বিড়াল, ব্যাঙ আর শান্ত মেঘ যোগাসন করো!'),
    L('Try each gentle pose at your own pace and tick it complete!', 'आराम से हर आसान योग करें और पूर्ण टिक करें!', 'লাহে লাহে প্ৰতিটো যোগাসন কৰি সম্পূৰ্ণ কৰক!', 'ধীরে ধীরে প্রতিটি সহজ যোগাসন করে সম্পূর্ণ টিক দাও!'),
    CAT_ACTIVE,
    AGE_4_8
  ),
  makeCatalogEntry(
    'fun-mood-story',
    'drawing-studio',
    ['drawing', 'general-knowledge'],
    ['4-5', '6-7'],
    '😊',
    'bg-[#FEF9C3]',
    'border-yellow-200',
    L('Make a Happy Mood Face', 'भावों वाला चेहरा बनाएँ', 'মনৰ ভাবৰ মুখ সাজা', 'মজার মুখভঙ্গি বানাও'),
    L('Mix eyes, smiles, hats & feeling badges to express Happy, Calm, Proud, or Silly!', 'आँखें, मुस्कान और टोपी मिलाकर खुश, शांत या मज़ेदार चेहरा बनाएँ!', 'চকু, হাঁহি আৰু টুপী মিলাই সুখী বা মজাৰ মুখ বনাওক!', 'চোখ, হাসি আর টুপি মিলিয়ে খুশি, শান্ত বা মজার মুখ বানাও!'),
    L('Tap eyes, mouths, and hats to build 3 expressive faces!', '3 अलग-अलग भाव वाले चेहरे बनाने के लिए विकल्प चुनें!', '৩টা বেলেগ বেলেগ মুখ সাজিবলৈ অংশবোৰত টিপক!', '৩টি আলাদা ভাবের মুখ বানাতে নিচের অপশনগুলোতে ট্যাপ করো!'),
    CAT_ACTIVE,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-treasure-steps',
    'puzzle-centre',
    ['puzzles', 'mathematics'],
    ['4-5', '6-7', '8'],
    '🗺️',
    'bg-[#FFEDD5]',
    'border-amber-200',
    L('Treasure Island Hop', 'खज़ाना द्वीप की छलांग', 'গুপ্তধন দ্বীপত জাঁপ', 'গুপ্তধন দ্বীপে লাফ'),
    L('Guide our little explorer across sunny island stepping stones to open the treasure chest!', 'नन्हे खोजकर्ता को द्वीप के पत्थरों से खज़ाने के संदूक तक पहुँचाएँ!', 'অভিযাত্ৰীক দ্বীপৰ শিল পাৰ কৰি গুপ্তধনৰ বাকচলৈ নিয়া!', 'ছোট্ট অভিযাত্রীকে দ্বীপের পাথর পেরিয়ে গুপ্তধনের বাক্সে পৌঁছে দাও!'),
    L('Tap the arrow buttons (↑ ↓ ← →) to walk to the sparkling chest 🎁!', 'चमकते खज़ाने 🎁 तक जाने के लिए तीर बटन (↑ ↓ ← →) दबाएँ!', 'গুপ্তধন 🎁 লৈ যাবলৈ কাঁড় চিহ্নত (↑ ↓ ← →) টিপক!', 'গুপ্তধন 🎁 পর্যন্ত যেতে তীর বোতামে (↑ ↓ ← →) ট্যাপ করো!'),
    CAT_ACTIVE,
    AGE_4_8
  ),
  makeCatalogEntry(
    'fun-mirror-symmetry',
    'puzzle-centre',
    ['shapes-patterns', 'drawing'],
    ['4-5', '6-7', '8'],
    '🦋',
    'bg-[#F3E8FF]',
    'border-purple-200',
    L('Butterfly Wing Match', 'तितली के पंख मिलाएँ', 'পখিলাৰ পাখি মিলাওক', 'প্রজাপতির ডানা মেলাও'),
    L('Tap coloured wing tiles on the right side to mirror the left butterfly wing!', 'दाईं ओर के पंख को बाईं ओर के पंख जैसा रंगीन और बराबर बनाएँ!', 'বাওঁফালৰ পাখিৰ দৰে সোঁফালৰ পাখিটো ৰঙীন কৰি মিলাওক!', 'বাম দিকের ডানার মতো ডান দিকের ডানাটিও রঙিন করে মেলাও!'),
    L('Tap each tile on the right wing until both wings match identically!', 'दाएँ पंख के खानों पर टैप कर दोनों पंखों को एक जैसा बनाएँ!', 'দুয়োখন পাখি একে হোৱালৈকে সোঁফালৰ ঘৰবোৰত টিপক!', 'দুটি ডানা হুবহু এক হওয়া পর্যন্ত ডানদিকের ঘরগুলোতে ট্যাপ করো!'),
    CAT_ACTIVE,
    AGE_4_8
  ),
  makeCatalogEntry(
    'fun-star-catcher',
    'memory-brain',
    ['brain-games', 'mathematics'],
    ['4-5', '6-7'],
    '🌟',
    'bg-[#E0E7FF]',
    'border-indigo-200',
    L('Twinkle Star Catcher', 'टिमटिम तारे पकड़ें', 'তিৰবিৰ তৰা ধৰা', 'ঝিকিমিকি তারা ধরো'),
    L('Spot and tap 8 glowing golden stars twinkling gently across the calm night sky!', 'शांत रात के आसमान में चमकते 8 सुनहरे तारों को पकड़ें!', 'শান্ত ৰাতিৰ আকাশত জিলিকা ৮টা সোণালী তৰা ধৰক!', 'শান্ত রাতের আকাশে ঝিকমিক করা ৮টি সোনালি তারা ধরো!'),
    L('Tap the glowing star ⭐ in the night sky 8 times to fill your star jar!', 'अपना स्टार जार भरने के लिए चमकते तारे ⭐ पर 8 बार टैप करें!', 'তৰাৰ বটল ভৰাবলৈ জিলিকা তৰাত ⭐ ৮ বাৰ টিপক!', 'তারার জার ভরতে ঝলমলে তারায় ⭐ ৮ বার ট্যাপ করো!'),
    CAT_ACTIVE,
    AGE_4_6
  ),

  // --- 8 Multilingual Word, Number & Bengali Fun Activities ---
  makeCatalogEntry(
    'fun-bengali-numbers',
    'language-centre',
    ['bengali', 'mathematics'],
    ['4-5', '6-7', '8'],
    '🔢',
    'bg-[#FEF3C7]',
    'border-amber-200',
    L('Bengali Numbers (১–২০)', 'बांग्ला संख्याएँ (১–২০)', 'বাংলা সংখ্যা (১–২০)', 'বাংলা সংখ্যা (১–২০)'),
    L('Tap, hear, and count all 20 Bengali numerals from ১ (এক) to ২০ (কুড়ি)!', '১ (এক) से ২০ (কুড়ি) तक सभी 20 बांग्ला संख्याएँ सुनें और सीखें!', '১ (এক) ৰ পৰা ২০ (কুড়ি) লৈ সকলো ২০টা বাংলা সংখ্যা শুনক!', '১ (এক) থেকে ২০ (কুড়ি) পর্যন্ত সব বাংলা সংখ্যা শুনে ও পড়ে শেখো!'),
    L('Tap each Bengali number card to hear it spoken and flip for a counting clue!', 'सुनने और पलटने के लिए हर बांग्ला संख्या कार्ड पर टैप करें!', 'প্ৰতিটো বাংলা সংখ্যা কাৰ্ডত টিপি শুনক আৰু লুটিয়াই চাওক!', 'শোনার ও উল্টে দেখার জন্য প্রতিটি বাংলা সংখ্যা কার্ডে ট্যাপ করো!'),
    CAT_BENGALI,
    AGE_4_8
  ),
  makeCatalogEntry(
    'fun-bengali-two-letter-words',
    'language-centre',
    ['bengali'],
    ['4-5', '6-7', '8'],
    '📚',
    'bg-[#FFEDD5]',
    'border-orange-200',
    L('Bengali Easy Words (বাংলা শব্দ)', 'बांग्ला सरल शब्द (জল, ফল, ঘর)', 'বাংলা সহজ শব্দ (জল, ফল, ঘৰ)', 'বাংলা সহজ শব্দ (জল, ফল, ঘর)'),
    L('Join two Bengali letters to read everyday words like জল, ফল, ঘর, বই, আম & বন!', 'জল, ফল, ঘর, বই और আম जैसे प्यारे बांग्ला शब्द पढ़ना और सुनना सीखें!', 'জল, ফল, ঘৰ, বই আৰু আম আদি সহজ বাংলা শব্দ পঢ়িবলৈ শিকক!', 'দুই অক্ষর জুড়ে জল, ফল, ঘর, বই, আম আর বনের মতো সহজ শব্দ পড়ো!'),
    L('Tap each Bengali word card to hear it aloud and see its picture meaning!', 'हर बांग्ला शब्द कार्ड पर टैप कर उच्चारण और अर्थ सुनें!', 'প্ৰতিটো বাংলা শব্দ কাৰ্ডত টিপি উচ্চাৰণ আৰু অৰ্থ চাওক!', 'প্রতিটি বাংলা শব্দ কার্ডে ট্যাপ করে উচ্চারণ আর অর্থ শোনো!'),
    CAT_BENGALI,
    AGE_4_8
  ),
  makeCatalogEntry(
    'fun-magic-polite-words',
    'language-centre',
    ['english', 'hindi', 'assamese', 'bengali'],
    ['4-5', '6-7', '8'],
    '🙏',
    'bg-[#FCE7F3]',
    'border-pink-200',
    L('4-Language Magic Words', 'चार भाषाओं में जादुई शब्द', 'চাৰি ভাষাত ভদ্ৰ কথা', 'চার ভাষায় মিষ্টি ভদ্র কথা'),
    L('Practise Please, Thank You, Sorry & Hello in English, Hindi, Assamese, and Bengali!', 'अंग्रेज़ी, हिंदी, असमिया और बांग्ला में धन्यवाद, कृपया और नमस्ते सीखें!', 'ইংৰাজী, হিন্দী, অসমীয়া আৰু বাংলাত ধন্যবাদ আৰু নমস্কাৰ শিকক!', 'ইংরেজি, হিন্দি, অসমীয়া আর বাংলায় ধন্যবাদ, নমস্কার ও ভদ্র কথা শেখো!'),
    L('Tap each magic polite card to hear and flip it!', 'हर जादुई शब्द कार्ड पर टैप करें और सुनें!', 'প্ৰতিটো ভদ্ৰ শব্দ কাৰ্ডত টিপি শুনক!', 'প্রতিটি মিষ্টি কথার কার্ডে ট্যাপ করে শোনো ও উল্টে দেখো!'),
    CAT_FUN,
    AGE_4_8
  ),
  makeCatalogEntry(
    'fun-days-of-week',
    'language-centre',
    ['english', 'bengali', 'general-knowledge'],
    ['4-5', '6-7'],
    '📅',
    'bg-[#E0F2FE]',
    'border-sky-200',
    L('Fun Days of the Week', 'सप्ताह के सात मज़ेदार दिन', 'সপ্তাহৰ সাতটা দিন', 'সপ্তাহের সাত দিন'),
    L('Flip through Monday to Sunday in English, Hindi, Assamese, and Bengali!', 'सोमवार से रविवार तक चारों भाषाओं में सप्ताह के दिन सीखें!', 'সোমবাৰৰ পৰা দেওবাৰলৈ চাৰিওটা ভাষাত শিকক!', 'সোমবার থেকে রবিবার পর্যন্ত চার ভাষায় সপ্তাহের সাত দিন শেখো!'),
    L('Tap every day of the week to hear it and plan a fun activity!', 'सप्ताह के हर दिन पर टैप कर सुनें!', 'সপ্তাহৰ প্ৰতিটো দিনত টিপি শুনক!', 'সপ্তাহের প্রতিটি দিনে ট্যাপ করে শোনো!'),
    CAT_FUN,
    AGE_4_7
  ),
  makeCatalogEntry(
    'fun-months-seasons',
    'science-gk',
    ['science', 'general-knowledge', 'bengali'],
    ['6-7', '8'],
    '🌸',
    'bg-[#DCFCE7]',
    'border-emerald-200',
    L('12 Months & Seasons Spin', '12 महीने और ऋतुएँ', '১২ মাহ আৰু ঋতু', 'বারো মাস ও ঋতু'),
    L('Explore Winter, Spring, Summer, Monsoon & Autumn festivals across all 12 months!', 'सर्दी, वसंत, गर्मी, बारिश और शरद के 12 महीनों की सैर करें!', 'শীত, বসন্ত, গ্ৰীষ্ম, বাৰিষা আৰু শৰৎ ঋতুৰ ১২ মাহ জানক!', 'শীত, বসন্ত, গ্রীষ্ম, বর্ষা আর শরতের বারো মাস ঘুরে দেখো!'),
    L('Tap each season pair card to hear which months and festivals live there!', 'हर मौसम कार्ड पर टैप कर महीनों के बारे में सुनें!', 'প্ৰতিটো ঋতু কাৰ্ডত টিপি মাহবোৰৰ কথা শুনক!', 'প্রতিটি ঋতু কার্ডে ট্যাপ করে মাস আর উৎসবের কথা শোনো!'),
    CAT_FUN,
    AGE_5_8
  ),
  makeCatalogEntry(
    'fun-body-action-song',
    'visual-learning',
    ['science', 'english', 'bengali'],
    ['4-5', '6-7'],
    '👀',
    'bg-[#FFE4E6]',
    'border-rose-200',
    L('Clap, Jump & Wiggle Song', 'ताली, कूद और शरीर के अंग', 'তালি, জাঁপ আৰু শৰীৰৰ অংগ', 'তালি, লাফ ও অঙ্গ-প্রত্যঙ্গ'),
    L('Blink your eyes, clap your hands, and hop your feet with multilingual action cards!', 'आँखें झपकाएँ, ताली बजाएँ और शरीर के अंगों के नाम सीखें!', 'চকু, কাণ, নাক, হাত আৰু ভৰিৰ মজাৰ কাম শিকক!', 'চোখ, কান, নাক, হাত আর পায়ের মজার ছড়া ও কাজ শেখো!'),
    L('Tap each body action card, hear it aloud, and act it out!', 'हर कार्ड पर टैप करें, सुनें और वैसा करके दिखाएँ!', 'প্ৰতিটো কাৰ্ডত টিপি শুনক আৰু অভিনয় কৰক!', 'প্রতিটি কার্ডে ট্যাপ করো, শোনো আর অভিনয় করে দেখাও!'),
    CAT_FUN,
    AGE_4_6
  ),
  makeCatalogEntry(
    'fun-opposites-flip',
    'language-centre',
    ['english', 'hindi', 'assamese', 'bengali'],
    ['4-5', '6-7', '8'],
    '🔄',
    'bg-[#F3E8FF]',
    'border-purple-200',
    L('Flip the Opposites Cards', 'विलोम शब्द फ्लिप कार्ड', 'বিপৰীত শব্দৰ ফ্লিপ কাৰ্ড', 'বিপরীত শব্দের ফ্লিপ কার্ড'),
    L('Flip Hot↔Cold, Big↔Small, Fast↔Slow & Day↔Night across 4 cheerful languages!', 'गरम-ठंडा, बड़ा-छोटा, तेज़-धीमा और दिन-रात के फ्लिप कार्ड खेलें!', 'গৰম-ঠাণ্ডা, ডাঙৰ-সৰু আৰু দিন-ৰাতিৰ বিপৰীত শব্দ শিকক!', 'গরম-ঠান্ডা, বড়-ছোট, দ্রুত-ধীর আর দিন-রাতের ফ্লিপ কার্ড খেলো!'),
    L('Tap each card to flip it and hear both opposite words!', 'कार्ड पलटने और दोनों विलोम शब्द सुनने के लिए टैप करें!', 'কাৰ্ড লুটিয়াবলৈ আৰু বিপৰীত শব্দ শুনিবলৈ টিপক!', 'কার্ড উল্টে দুই বিপরীত শব্দ শুনতে ট্যাপ করো!'),
    CAT_FUN,
    AGE_4_8
  ),
  makeCatalogEntry(
    'fun-fun-chants',
    'language-centre',
    ['english', 'hindi', 'assamese', 'bengali'],
    ['4-5', '6-7'],
    '🎵',
    'bg-[#FEF9C3]',
    'border-yellow-200',
    L('Cheerful Rhyme & Clap Chants', 'मज़ेदार बालगीत और कविताएँ', 'মজাৰ ছন্দ আৰু নিচুকনি গীত', 'মজার ছড়া ও তালি গান'),
    L('Sing Twinkle Star, আয় বৃষ্টি ঝেঁপে, মাছলি জল কি রানি, জোনবাই & চাঁদমামা!', 'अंग्रेज़ी, हिंदी, असमिया और बांग्ला की 6 प्यारी बाल कविताओं का आनंद लें!', 'ইংৰাজী, হিন্দী, অসমীয়া আৰু বাংলাৰ ৬টা মৰমৰ শিশু কবিতা শুনক!', 'ইংরেজি, হিন্দি, অসমীয়া আর বাংলার ৬টি মিষ্টি ছড়া শোনো ও গাও!'),
    L('Tap any rhyme card to listen and clap along!', 'किसी भी कविता कार्ड पर टैप करें और साथ गाएँ!', 'যিকোনো কবিতা কাৰ্ডত টিপি শুনক আৰু একেলগে গাওক!', 'যেকোনো ছড়ার কার্ডে ট্যাপ করে শোনো আর তালে তালে গাও!'),
    CAT_FUN,
    AGE_4_7
  ),
];

export const FUN_ACTIVITY_50_IDS: FunActivity50Id[] = FUN_ACTIVITIES_50_CATALOG.map(
  (a) => a.id as FunActivity50Id
);

const FUN_ACTIVITY_50_SET = new Set<string>(FUN_ACTIVITY_50_IDS);

export function isFunActivity50Id(id: string): id is FunActivity50Id {
  return FUN_ACTIVITY_50_SET.has(id);
}

export function getFunActivityEngine(id: FunActivity50Id): FunActivityEngineKind {
  if (id in FUN_DISCOVER_BOARDS) return 'discover';
  if (id in FUN_BUILDERS) return 'builder';
  if (id in FUN_RIDDLES) return 'riddle';
  if (id in FUN_LANGUAGE_PACKS) return 'language-fun';
  return 'play';
}

/** Pure helper for unit testing builder completion logic. */
export function evaluateBuilderProgress(
  id: FunBuilderId,
  addedPieceIds: string[]
): { count: number; goal: number; isReady: boolean } {
  const spec = FUN_BUILDERS[id];
  const validSet = new Set(spec.pieces.map((p) => p.id));
  const uniqueValid = new Set(addedPieceIds.filter((pid) => validSet.has(pid)));
  return {
    count: uniqueValid.size,
    goal: spec.goalCount,
    isReady: uniqueValid.size >= spec.goalCount,
  };
}

/** Pure helper for unit testing bubble pop order 1..total. */
export function getNextPopTarget(poppedNumbers: number[], total = 10): number | null {
  for (let n = 1; n <= total; n++) {
    if (!poppedNumbers.includes(n)) return n;
  }
  return null;
}
