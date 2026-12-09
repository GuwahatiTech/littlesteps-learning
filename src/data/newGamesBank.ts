import {
  AgeBand,
  CategoryId,
  LearningCentreId,
  LocalizedText,
  NewGameId,
} from '../types/learning';

export interface NewGameCatalogMeta {
  id: NewGameId;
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

const AGE_4_7: LocalizedText = { en: 'Ages 4–7', hi: '4–7 वर्ष', as: '৪–৭ বছৰ', bn: '৪–৭ বছর' };
const AGE_5_8: LocalizedText = { en: 'Ages 5–8', hi: '5–8 वर्ष', as: '৫–৮ বছৰ', bn: '৫–৮ বছর' };
const AGE_6_8: LocalizedText = { en: 'Ages 6–8', hi: '6–8 वर्ष', as: '৬–৮ বছৰ', bn: '৬–৮ বছর' };
const AGE_4_8: LocalizedText = { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ', bn: '৪–৮ বছর' };

export const NEW_GAMES_CATALOG: NewGameCatalogMeta[] = [
  // ---- 5 Interactive Sorting Bucket Games ----
  {
    id: 'sort-fruits-veggies',
    centre: 'visual-learning',
    categories: ['general-knowledge', 'science'],
    ages: ['4-5', '6-7'],
    emoji: '🧺',
    pastelBg: 'bg-[#FFE4E6]',
    borderClass: 'border-rose-200',
    contentKind: 'game',
    title: {
      en: 'Fruit vs Vegetable Basket Sort',
      hi: 'फल और सब्ज़ी टोकरी छँटाई',
      as: 'ফল আৰু পাচলিৰ পাচি সজোৱা',
      bn: 'ফল বনাম সবজির ঝুড়ি সাজানো',
    },
    shortDesc: {
      en: 'Drop mangoes, carrots, grapes & peas into the Fruit Basket or Vegetable Basket!',
      hi: 'आम, गाजर, अंगूर और मटर को फल या सब्ज़ी की सही टोकरी में डालें।',
      as: 'আম, গাজৰ, আঙুৰ আৰু মটৰক ফল বা পাচলিৰ শুদ্ধ পাচিত ৰাখক।',
      bn: 'আম, গাজর, আঙুর ও মটরশুঁটি ফল বা সবজির সঠিক ঝুড়িতে রাখো!',
    },
    instruction: {
      en: 'Look at each fresh garden food and tap the basket where it belongs!',
      hi: 'हर चित्र को देखें और फल या सब्ज़ी की सही टोकरी पर टैप करें।',
      as: 'প্ৰতিটো খাদ্য চাই ফল নে পাচলিৰ পাচিত যাব টেপ কৰক।',
      bn: 'প্রতিটি তাজা খাবার দেখো এবং সেটি ফল নাকি সবজির ঝুড়িতে যাবে ট্যাপ করো!',
    },
    categoryLabel: { en: 'Visual Game', hi: 'दृश्य खेल', as: 'দৃশ্য খেল', bn: 'দৃশ্য খেলা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'sort-living-nonliving',
    centre: 'science-gk',
    categories: ['science'],
    ages: ['4-5', '6-7'],
    emoji: '🌱',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    contentKind: 'game',
    title: {
      en: 'Living vs Non-Living Sort',
      hi: 'जीवित और निर्जीव छँटाई खेल',
      as: 'জীৱিত আৰু নিৰ্জীৱ বাছনি খেল',
      bn: 'জীব ও জড় বাছাই খেলা',
    },
    shortDesc: {
      en: 'Sort puppies, trees, rocks, butterflies & chairs into Living and Non-Living bins.',
      hi: 'कुत्ते, पेड़, पत्थर, तितली और कुर्सी को जीवित व निर्जीव टोकरी में छाँटें।',
      as: 'পোৱালি, গছ, শিল, পখিলা আৰু চকীক জীৱিত আৰু নিৰ্জীৱ ভাগত ৰাখক।',
      bn: 'কুকুরছানা, গাছ, পাথর, প্রজাপতি ও চেয়ারকে জীব এবং জড়ের বাক্সে আলাদা করো।',
    },
    instruction: {
      en: 'Living things grow, breathe, and need food or water. Tap the right bin!',
      hi: 'जीवित चीज़ें बढ़ती हैं और साँस लेती हैं। सही टोकरी चुनें!',
      as: 'জীৱিত বস্তু বাঢ়ে আৰু উশাহ লয়। শুদ্ধ বাকচত টেপ কৰক!',
      bn: 'জীবিত জিনিস বড় হয়, শ্বাস নেয় ও খাবার-জল খায়। সঠিক বাক্সে ট্যাপ করো!',
    },
    categoryLabel: { en: 'Science Game', hi: 'विज्ञान खेल', as: 'বিজ্ঞান খেল', bn: 'বিজ্ঞান খেলা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'sort-land-water-air',
    centre: 'visual-learning',
    categories: ['general-knowledge'],
    ages: ['4-5', '6-7'],
    emoji: '🚢',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    contentKind: 'game',
    title: {
      en: 'Land, Water & Air Vehicle Sort',
      hi: 'ज़मीन, पानी और हवा वाहन छँटाई',
      as: 'স্থল, জল আৰু আকাশী যান সজোৱা',
      bn: 'স্থল, জল ও আকাশযান বাছাই',
    },
    shortDesc: {
      en: 'Send trains, boats, rockets, buses & sailboats to their travel zone!',
      hi: 'ट्रेन, नाव, रॉकेट और बस को ज़मीन, पानी या आसमान में भेजें।',
      as: 'ৰেল, নাও, ৰকেট আৰু বাছক স্থল, জল বা আকাশী পথলৈ পঠিয়াওক।',
      bn: 'ট্রেন, নৌকা, রকেট, বাস ও পালতোলা নৌকাকে স্থল, জল বা আকাশপথে পাঠাও!',
    },
    instruction: {
      en: 'Where does this vehicle travel? Tap Land Road, Blue Water, or Open Sky!',
      hi: 'यह वाहन कहाँ चलता है? ज़मीन, पानी या हवा चुनें।',
      as: 'এই বাহনখন ক’ত চলে? স্থলপথ, জলপথ বা আকাশ বাছনি কৰক।',
      bn: 'এই যানবাহনটি কোথায় চলে? স্থলপথ, জলপথ নাকি আকাশপথ ট্যাপ করো!',
    },
    categoryLabel: { en: 'GK Game', hi: 'सामान्य ज्ञान खेल', as: 'সাধাৰণ জ্ঞান খেল', bn: 'সাধারণ জ্ঞান খেলা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'sort-even-odd',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['6-7', '8'],
    emoji: '🫧',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    contentKind: 'game',
    title: {
      en: 'Even & Odd Number Bubbles',
      hi: 'सम और विषम संख्या बुलबुले',
      as: 'যুগ্ম আৰু অযুগ্ম সংখ্যাৰ খেল',
      bn: 'জোড় ও বিজোড় সংখ্যার বুদবুদ',
    },
    shortDesc: {
      en: 'Catch floating number bubbles and drop them into the Even (0,2,4,6,8) or Odd (1,3,5,7,9) jar!',
      hi: 'संख्या के बुलबुलों को सम (Even) या विषम (Odd) जार में डालें।',
      as: 'সংখ্যাৰ বেলুনবোৰ যুগ্ম (Even) বা অযুগ্ম (Odd) পাত্ৰত ভৰাওক।',
      bn: 'ভাসমান সংখ্যার বুদবুদগুলোকে জোড় (০,২,৪,৬,৮) বা বিজোড় (১,৩,৫,৭,৯) জারে রাখো!',
    },
    instruction: {
      en: 'Even numbers pair up neatly (end in 0, 2, 4, 6, 8). Tap Even or Odd!',
      hi: 'सम संख्याएँ 0, 2, 4, 6, 8 पर खत्म होती हैं। सही जार चुनें!',
      as: 'যুগ্ম সংখ্যাৰ শেষত ০, ২, ৪, ৬, ৮ থাকে। যুগ্ম নে অযুগ্ম বাছনি কৰক!',
      bn: 'জোড় সংখ্যার শেষে ০, ২, ৪, ৬, ৮ থাকে। জোড় নাকি বিজোড় ট্যাপ করো!',
    },
    categoryLabel: { en: 'Math Game', hi: 'गणित खेल', as: 'গণিত খেল', bn: 'গণিত খেলা' },
    ageRange: AGE_6_8,
  },
  {
    id: 'sort-healthy-treats',
    centre: 'science-gk',
    categories: ['science', 'general-knowledge'],
    ages: ['4-5', '6-7'],
    emoji: '🥗',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    contentKind: 'game',
    title: {
      en: 'Everyday Healthy vs Sometimes Treat',
      hi: 'रोज़ का स्वस्थ भोजन या कभी-कभार मिठाई',
      as: 'দৈনন্দিন সুস্থ আহাৰ নে কেতিয়াবাৰ জলপান',
      bn: 'প্রতিদিনের স্বাস্থ্যকর খাবার বনাম মাঝেমাঝের মিষ্টি',
    },
    shortDesc: {
      en: 'Sort apples, dal, milk, candy & soda into Everyday Energy vs Sometimes Treat!',
      hi: 'सेब, दूध, सब्ज़ी और कैंडी को स्वस्थ भोजन या कभी-कभार वाले बॉक्स में छाँटें।',
      as: 'আপেল, গাখীৰ, শাক-পাচলি আৰু মিঠাইক সুস্থ আহাৰ নে কেতিয়াবাৰ খাদ্যত ভাগ কৰক।',
      bn: 'আপেল, ডাল, দুধ, লজেন্স ও সোডাকে স্বাস্থ্যকর খাবার বা মাঝেমাঝের খাবারে ভাগ করো!',
    },
    instruction: {
      en: 'Choose whether each food gives Everyday Energy or is a Sometimes Treat!',
      hi: 'बताएँ कि कौन-सा भोजन रोज़ की ताकत देता है और कौन-सा कभी-कभार का स्वाद है।',
      as: 'কোনটো খাদ্যই দৈনিক শক্তি দিয়ে আৰু কোনটো কেতিয়াবাহে খাব লাগে বাছনি কৰক।',
      bn: 'কোন খাবারটি প্রতিদিনের শক্তি দেয় আর কোনটি মাঝেমাঝে খাওয়ার খাবার বেছে নাও!',
    },
    categoryLabel: { en: 'Health Game', hi: 'स्वास्थ्य खेल', as: 'স্বাস্থ্য খেল', bn: 'স্বাস্থ্য খেলা' },
    ageRange: AGE_4_7,
  },

  // ---- 7 Builder & Pair-Match Games ----
  {
    id: 'word-scramble-animals',
    centre: 'language-centre',
    categories: ['english'],
    ages: ['4-5', '6-7'],
    emoji: '🦁',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    contentKind: 'game',
    title: {
      en: 'Animal Spelling Scramble',
      hi: 'जानवर स्पेलिंग पहेली',
      as: 'প্ৰাণীৰ বানান সজোৱা খেল',
      bn: 'প্রাণীদের বানান সাজানোর খেলা',
    },
    shortDesc: {
      en: 'Tap shuffled letter blocks in order to spell LION, DUCK, FROG, BEAR, FISH & DEER!',
      hi: 'बिखरे अक्षरों को सही क्रम में टैप कर जानवरों की अंग्रेज़ी स्पेलिंग बनाएँ।',
      as: 'ইফাল-সিফাল হৈ থকা আখৰবোৰ সজাই প্ৰাণীৰ ইংৰাজী বানান বনাওক।',
      bn: 'এলোমেলো অক্ষরের ব্লকগুলো সঠিক ক্রমে ট্যাপ করে LION, DUCK, FROG, BEAR, FISH ও DEER বানাও!',
    },
    instruction: {
      en: 'Look at the animal picture, listen to the word, and tap letters in order!',
      hi: 'जानवर का चित्र देखें, शब्द सुनें और सही क्रम में अक्षर टैप करें।',
      as: 'প্ৰাণীটোৰ ছবি চাই আখৰবোৰ সঠিক ক্ৰমত টেপ কৰি বানান বনাওক।',
      bn: 'প্রাণীটির ছবি দেখো, শব্দটি শোনো এবং সঠিক ক্রমে অক্ষরগুলোতে ট্যাপ করো!',
    },
    categoryLabel: { en: 'Spelling Game', hi: 'स्पेलिंग खेल', as: 'বানান খেল', bn: 'বানান খেলা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'word-scramble-nature',
    centre: 'language-centre',
    categories: ['english'],
    ages: ['6-7', '8'],
    emoji: '🌈',
    pastelBg: 'bg-[#CCFBF1]',
    borderClass: 'border-teal-200',
    contentKind: 'game',
    title: {
      en: 'Nature Word Builder',
      hi: 'प्रकृति शब्द निर्माता खेल',
      as: 'প্ৰকৃতিৰ শব্দ নিৰ্মাণ খেল',
      bn: 'প্রকৃতির শব্দ গড়ার খেলা',
    },
    shortDesc: {
      en: 'Unscramble letter tiles to build TREE, RAIN, STAR, LEAF, MOON & CLOUD!',
      hi: 'अक्षर ब्लॉक जोड़कर TREE, RAIN, STAR, LEAF, MOON और CLOUD बनाएँ।',
      as: 'আখৰৰ ব্লক সজাই TREE, RAIN, STAR, LEAF, MOON আৰু CLOUD বনাওক।',
      bn: 'অক্ষরের টাইলস সাজিয়ে TREE, RAIN, STAR, LEAF, MOON ও CLOUD শব্দ তৈরি করো!',
    },
    instruction: {
      en: 'Tap the glowing letter tiles in the right spelling order to build each nature word!',
      hi: 'प्रकृति का शब्द बनाने के लिए अक्षरों को सही क्रम में टैप करें।',
      as: 'প্ৰকৃতিৰ শব্দটো গঢ়িবলৈ আখৰবোৰ শুদ্ধ ক্ৰমত টেপ কৰক।',
      bn: 'প্রকৃতির প্রতিটি শব্দ গড়তে সঠিক বানানের ক্রমে অক্ষরগুলোতে ট্যাপ করো!',
    },
    categoryLabel: { en: 'Spelling Game', hi: 'स्पेलिंग खेल', as: 'বানান খেল', bn: 'বানান খেলা' },
    ageRange: AGE_6_8,
  },
  {
    id: 'make-ten-pairs',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['4-5', '6-7'],
    emoji: '🔟',
    pastelBg: 'bg-[#FEF9C3]',
    borderClass: 'border-yellow-200',
    contentKind: 'game',
    title: {
      en: 'Make 10 Number Bonds',
      hi: '10 बनाओ संख्या जोड़ी खेल',
      as: '১০ বনোৱা সংখ্যা যোৰা খেল',
      bn: '১০ বানাও সংখ্যার জোড়া',
    },
    shortDesc: {
      en: 'Tap two colourful number bubbles that add up to 10 (like 7 + 3 or 6 + 4)!',
      hi: 'दो ऐसी संख्याएँ चुनें जिनका जोड़ 10 हो (जैसे 7 + 3 या 6 + 4)!',
      as: 'এনে দুটা সংখ্যা বাছনি কৰক যাৰ যোগফল ১০ হয় (যেনে ৭ + ৩ বা ৬ + ৪)!',
      bn: 'এমন দুটি রঙিন সংখ্যা ট্যাপ করো যাদের যোগফল ১০ হয় (যেমন ৭ + ৩ বা ৬ + ৪)!',
    },
    instruction: {
      en: 'Tap any two numbers on the board whose sum equals 10 to clear every pair!',
      hi: 'बोर्ड पर ऐसी दो संख्याएँ टैप करें जिनका योग 10 हो!',
      as: 'ব’ৰ্ডত থকা দুটা সংখ্যা বাছনি কৰক যাৰ যোগফল ঠিক ১০ হয়!',
      bn: 'বোর্ডের এমন দুটি সংখ্যায় ট্যাপ করো যাদের যোগফল ঠিক ১০ হয়!',
    },
    categoryLabel: { en: 'Math Game', hi: 'गणित खेल', as: 'গণিত খেল', bn: 'গণিত খেলা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'make-twenty-pairs',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['6-7', '8'],
    emoji: '🎯',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    contentKind: 'game',
    title: {
      en: 'Make 20 Rainbow Bonds',
      hi: '20 बनाओ इंद्रधनुष जोड़ी',
      as: '২০ বনোৱা ৰামধেনু সংখ্যা যোৰা',
      bn: '২০ বানাও রামধনু জোড়া',
    },
    shortDesc: {
      en: 'Pair two numbers that total 20 (like 14 + 6, 12 + 8, 15 + 5) to sharpen mental addition!',
      hi: 'दो ऐसी संख्याओं की जोड़ी बनाएँ जिनका कुल जोड़ 20 हो!',
      as: 'দুটা সংখ্যা মিলাই ২০ বনাওক আৰু মানসিক যোগ শক্তিশালী কৰক!',
      bn: 'এমন দুটি সংখ্যার জোড়া মেলাও যাদের যোগফল ২০ (যেমন ১৪ + ৬, ১২ + ৮)!',
    },
    instruction: {
      en: 'Tap two number tiles that add together to make exactly 20!',
      hi: 'दो ऐसे अंक चुनें जिन्हें जोड़ने पर 20 बने!',
      as: 'যোগ কৰিলে ঠিক ২০ হোৱা দুটা সংখ্যা টেপ কৰক!',
      bn: 'এমন দুটি সংখ্যার টাইলে ট্যাপ করো যাদের যোগফল ঠিক ২০ হয়!',
    },
    categoryLabel: { en: 'Math Game', hi: 'गणित खेल', as: 'গণিত খেল', bn: 'গণিত খেলা' },
    ageRange: AGE_6_8,
  },
  {
    id: 'opposite-pairs-match',
    centre: 'language-centre',
    categories: ['english', 'hindi', 'assamese'],
    ages: ['4-5', '6-7'],
    emoji: '🔄',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    contentKind: 'game',
    title: {
      en: 'Opposites Pair Match',
      hi: 'विलोम शब्द मिलान खेल',
      as: 'বিপৰীত শব্দ মিলোৱা খেল',
      bn: 'বিপরীত শব্দের জোড়া মেলানো',
    },
    shortDesc: {
      en: 'Match Hot↔Cold, Day↔Night, Big↔Small, Fast↔Slow & Happy↔Sad in EN, HI, AS & BN!',
      hi: 'गरम-ठंडा, दिन-रात, बड़ा-छोटा और तेज़-धीमा जैसे विलोम शब्दों की जोड़ी मिलाएँ।',
      as: 'গৰম-ঠাণ্ডা, দিন-ৰাতি, ডাঙৰ-সৰু আৰু বেগী-লাহে বিপৰীত শব্দৰ যোৰ মিলাওক।',
      bn: 'গরম-ঠান্ডা, দিন-রাত, বড়-ছোট, দ্রুত-ধীর ও খুশি-দুঃখী বিপরীত শব্দ মেলাও!',
    },
    instruction: {
      en: 'Tap a word card on the left, then tap its exact opposite on the right!',
      hi: 'बाईं ओर एक शब्द चुनें और दाईं ओर उसका विलोम (उल्टा) शब्द टैप करें।',
      as: 'বাওঁফালে এটা শব্দ টেপ কৰি সোঁফালে তাৰ বিপৰীত শব্দটো টেপ কৰক।',
      bn: 'বাম দিকের একটি শব্দ কার্ডে ট্যাপ করো, তারপর ডান দিক থেকে তার বিপরীত শব্দটি বেছে নাও!',
    },
    categoryLabel: { en: 'Language Game', hi: 'भाषा खेल', as: 'ভাষা খেল', bn: 'ভাষার খেলা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'animal-baby-match',
    centre: 'science-gk',
    categories: ['science', 'general-knowledge'],
    ages: ['4-5', '6-7'],
    emoji: '🐣',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    contentKind: 'game',
    title: {
      en: 'Animals & Their Babies Match',
      hi: 'जानवर और उनके बच्चों का मिलान',
      as: 'প্ৰাণী আৰু পোৱালি মিলোৱা খেল',
      bn: 'প্রাণী ও তাদের ছানার মিল',
    },
    shortDesc: {
      en: 'Reunite Cow↔Calf, Cat↔Kitten, Dog↔Puppy, Duck↔Duckling, Lion↔Cub & Hen↔Chick!',
      hi: 'गाय-बछड़ा, बिल्ली-बिलौटा, बत्तख-चूज़ा और शेर-शावक को मिलाएँ।',
      as: 'গৰু-দামুৰি, মেকুৰী-পোৱালি, হাঁহ-পোৱালি আৰু সিংহ-শাবক যোৰ লগাওক।',
      bn: 'গরু-বাছুর, বিড়াল-বিড়ালছানা, হাঁস-হাঁসছানা ও সিংহ-সিংহশাবককে মেলাও!',
    },
    instruction: {
      en: 'Tap an adult animal on the left and pair it with its baby on the right!',
      hi: 'बाईं ओर जानवर चुनें और दाईं ओर उसके नन्हे बच्चे से मिलाएँ।',
      as: 'বাওঁফালে প্ৰাণীটো বাছনি কৰি সোঁফালে তাৰ পোৱালিটোৰ সৈতে মিলাওক।',
      bn: 'বাম দিকের প্রাণীটিতে ট্যাপ করো এবং ডান দিক থেকে তার ছানাটির সাথে মেলাও!',
    },
    categoryLabel: { en: 'Nature Game', hi: 'प्रकृति खेल', as: 'প্ৰকৃতি খেল', bn: 'প্রকৃতির খেলা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'animal-sound-match',
    centre: 'memory-brain',
    categories: ['brain-games', 'general-knowledge'],
    ages: ['4-5', '6-7'],
    emoji: '🔊',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    contentKind: 'game',
    title: {
      en: 'Who Makes This Sound?',
      hi: 'यह आवाज़ किस जानवर की है?',
      as: 'এই মাতটো কোন প্ৰাণীৰ?',
      bn: 'এই আওয়াজ কোন প্রাণীর?',
    },
    shortDesc: {
      en: 'Match cheerful animal sounds — Moo, Roar, Quack, Meow, Ribbit & Buzz — with spoken audio!',
      hi: 'रंभाना, दहाड़ना, म्याऊँ और टर्र-टर्र की आवाज़ों को सही जानवर से मिलाएँ।',
      as: 'হাম্বা, গোঁজৰণি, মেওঁ আৰু টোৰটোৰণি মাতবোৰ সঠিক প্ৰাণীৰ সৈতে মিলাওক।',
      bn: 'হাম্বা, গর্জন, প্যাঁক-প্যাঁক, মিউ ও ঘ্যাঙর-ঘ্যাঙ আওয়াজগুলো সঠিক প্রাণীর সাথে মেলাও!',
    },
    instruction: {
      en: 'Tap a sound bubble to hear it, then tap the friendly animal who makes it!',
      hi: 'आवाज़ चुनें और उसे बोलने वाले सही जानवर पर टैप करें।',
      as: 'মাতটো বাছনি কৰি সেই মাত উলিওৱা প্ৰাণীটোত টেপ কৰক।',
      bn: 'আওয়াজের কার্ডে ট্যাপ করে শোনো, তারপর যে প্রাণীটি এই ডাক দেয় তাকে ট্যাপ করো!',
    },
    categoryLabel: { en: 'Listening Game', hi: 'श्रवण खेल', as: 'শ্ৰৱণ খেল', bn: 'শোনার খেলা' },
    ageRange: AGE_4_7,
  },

  // ---- 8 Custom Visual & Brain Challenge Games ----
  {
    id: 'number-line-hopper',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['4-5', '6-7'],
    emoji: '🐸',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    contentKind: 'game',
    title: {
      en: 'Frog Number Line Hopper',
      hi: 'मेंढक संख्या-रेखा छलांग',
      as: 'ভেকুলীৰ সংখ্যা-ৰেখা জাঁপ',
      bn: 'ব্যাঙের সংখ্যারেখা লাফ',
    },
    shortDesc: {
      en: 'Watch the frog sit on a 0–20 stepping-stone line and tap where it lands after hopping + or −!',
      hi: '0 से 20 की संख्या रेखा पर मेंढक की छलांग गिनें और सही पत्थर चुनें।',
      as: '০–২০ সংখ্যা ৰেখাত ভেকুলীয়ে জঁপিয়াই কোন নম্বৰত পৰিব বাছনি কৰক।',
      bn: '০ থেকে ২০ সংখ্যারেখায় ব্যাঙটি লাফিয়ে কোথায় নামবে গুনে সঠিক পাথরে ট্যাপ করো!',
    },
    instruction: {
      en: 'Count the frog’s hops forward (+) or backward (−) along the number stones and tap the landing stone!',
      hi: 'मेंढक की आगे (+) या पीछे (−) छलांग गिनें और सही संख्या पत्थर पर टैप करें।',
      as: 'ভেকুলীৰ আগলৈ (+) বা পাছলৈ (−) জাঁপ গণি শুদ্ধ সংখ্যা-শিলটোত টেপ কৰক।',
      bn: 'ব্যাঙটির সামনে (+) বা পেছনে (−) লাফগুলো গোনো এবং সঠিক সংখ্যার পাথরে ট্যাপ করো!',
    },
    categoryLabel: { en: 'Math Game', hi: 'गणित खेल', as: 'গণিত খেল', bn: 'গণিত খেলা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'place-value-blocks',
    centre: 'number-centre',
    categories: ['mathematics'],
    ages: ['6-7', '8'],
    emoji: '🧱',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    contentKind: 'game',
    title: {
      en: 'Tens & Ones Block Builder',
      hi: 'दहाई और इकाई ब्लॉक निर्माता',
      as: 'দহক আৰু একক ব্লক নিৰ্মাণ',
      bn: 'দশক ও একক ব্লক নির্মাতা',
    },
    shortDesc: {
      en: 'Add 10-rods and 1-cubes interactively to construct target 2-digit numbers like 34 or 57!',
      hi: '10 के खंभे (दहाई) और 1 के ब्लॉक (इकाई) जोड़कर लक्ष्य संख्या बनाएँ।',
      as: '১০-ৰ দণ্ড (দহক) আৰু ১-ৰ টুকুৰা (একক) সজাই দুই-অংকৰ সংখ্যা বনাওক।',
      bn: '১০-এর দণ্ড (দশক) ও ১-এর ঘনক (একক) জুড়ে ৩৪ বা ৫৭-এর মতো দুই অঙ্কের সংখ্যা বানাও!',
    },
    instruction: {
      en: 'Tap +10 and +1 buttons until your Tens & Ones blocks equal the target number, then tap Check!',
      hi: '+10 और +1 बटन दबाकर सही दहाई व इकाई बनाएँ, फिर जाँचें पर टैप करें।',
      as: '+১০ আৰু +১ টিপি লক্ষ্য সংখ্যাটো বনাওক, তাৰপাছত পৰীক্ষা কৰকত টেপ কৰক।',
      bn: '+১০ এবং +১ বোতাম টিপে দশক ও এককের ব্লক দিয়ে লক্ষ্য সংখ্যা বানাও, তারপর যাচাই করো!',
    },
    categoryLabel: { en: 'Math Game', hi: 'गणित खेल', as: 'গণিত খেল', bn: 'গণিত খেলা' },
    ageRange: AGE_6_8,
  },
  {
    id: 'balance-scale-math',
    centre: 'puzzle-centre',
    categories: ['mathematics', 'puzzles'],
    ages: ['6-7', '8'],
    emoji: '⚖️',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    contentKind: 'game',
    title: {
      en: 'Owl Balance Scale Math',
      hi: 'उल्लू तराजू संतुलन गणित',
      as: 'ফেঁচাৰ তুলাচনী গণিত খেল',
      bn: 'প্যাঁচার দাঁড়িপাল্লা গণিত',
    },
    shortDesc: {
      en: 'Keep both pans of the visual balance scale level by finding the missing weight (like 6 + ? = 11)!',
      hi: 'तराजू के दोनों पलड़ों को बराबर करने के लिए सही संख्या वज़न चुनें।',
      as: 'তুলাচনীৰ দুয়োটা পাল্লা সমান কৰিবলৈ হেৰোৱা সংখ্যাটো বাছনি কৰক।',
      bn: 'দাঁড়িপাল্লার দুই পাল্লা সমান করতে অনুপস্থিত ওজনটি খুঁজে বের করো (যেমন ৬ + ? = ১১)!',
    },
    instruction: {
      en: 'Look at the total weight on the right pan and pick the missing number to make both sides equal!',
      hi: 'दाईं ओर का कुल वज़न देखें और दोनों पलड़ों को बराबर करने वाली संख्या चुनें।',
      as: 'সোঁ পাল্লাৰ মুঠ ওজন চাই দুয়োফাল সমান কৰা সংখ্যাটো বাছনি কৰক।',
      bn: 'ডান পাল্লার মোট ওজন দেখো এবং দুই দিক সমান করতে সঠিক সংখ্যাটি বেছে নাও!',
    },
    categoryLabel: { en: 'Logic Math Game', hi: 'तर्क गणित खेल', as: 'যুক্তি গণিত খেল', bn: 'যুক্তি গণিত খেলা' },
    ageRange: AGE_6_8,
  },
  {
    id: 'shape-tangram-count',
    centre: 'puzzle-centre',
    categories: ['shapes-patterns', 'puzzles'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🔺',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    contentKind: 'game',
    title: {
      en: 'Hidden Shape Detective',
      hi: 'छिपे आकार जासूस खेल',
      as: 'লুকাই থকা আকৃতি সন্ধান খেল',
      bn: 'লুকানো আকার গোয়েন্দা খেলা',
    },
    shortDesc: {
      en: 'Inspect colourful geometric rockets, houses & trains and count exact circles, triangles & squares!',
      hi: 'रंगीन ज्यामितीय चित्रों में छिपे गोले, त्रिभुज और वर्ग ध्यान से गिनें।',
      as: 'ৰঙীন জ্যামিতিক ছবিত কিমানটা বৃত্ত, ত্ৰিভুজ বা বৰ্গ আছে গণনা কৰক।',
      bn: 'রঙিন রকেট, বাড়ি ও ট্রেনের ছবিতে কয়টি বৃত্ত, ত্রিভুজ ও বর্গ আছে গুনে বের করো!',
    },
    instruction: {
      en: 'Look closely at the picture scene and count every single matching shape!',
      hi: 'चित्र को ध्यान से देखें और पूछे गए सभी आकार गिनकर सही संख्या चुनें।',
      as: 'ছবিখন ভালদৰে চাই বিচৰা আকৃতিটো মুঠ কিমানটা আছে বাছনি কৰক।',
      bn: 'ছবিটি ভালো করে দেখো এবং জানতে চাওয়া আকারটি মোট কয়টি আছে গোনো!',
    },
    categoryLabel: { en: 'Visual Puzzle', hi: 'दृश्य पहेली', as: 'দৃশ্য সাঁথৰ', bn: 'দৃশ্য ধাঁধা' },
    ageRange: AGE_4_8,
  },
  {
    id: 'emoji-code-breaker',
    centre: 'memory-brain',
    categories: ['brain-games', 'puzzles'],
    ages: ['6-7', '8'],
    emoji: '🔐',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    contentKind: 'game',
    title: {
      en: 'Emoji Secret Code Breaker',
      hi: 'इमोजी गुप्त कोड तोड़ो',
      as: 'ইমোজি গোপন কোড ভঙা খেল',
      bn: 'ইমোজি গোপন কোড ভাঙার খেলা',
    },
    shortDesc: {
      en: 'Use the secret emoji cipher key (🌟=3, 🍎=5, 🐸=8) to crack 3-symbol treasure codes!',
      hi: 'इमोजी कोड कुंजी देखकर 3-प्रतीकों वाला गुप्त खज़ाना कोड सुलझाएँ।',
      as: 'ইমোজি চাবি চাই ৩টা চিহ্নৰ গোপন কোডটো ভাঙি উলিয়াওক।',
      bn: 'গোপন ইমোজি চাবি (🌟=৩, 🍎=৫, 🐸=৮) দেখে ৩টি চিহ্নের গুপ্তধন কোড ভেঙে ফেলো!',
    },
    instruction: {
      en: 'Check the cipher key at the top and translate the 3 emojis into the matching secret code!',
      hi: 'ऊपर दी गई कुंजी देखें और तीनों इमोजी का सही कोड चुनें।',
      as: 'ওপৰৰ সংকেত-চাবি চাই ৩টা ইমোজিৰ শুদ্ধ কোডটো বাছনি কৰক।',
      bn: 'ওপরের সংকেত চাবিটি দেখে ৩টি ইমোজির সঠিক গোপন সংখ্যা কোড বেছে নাও!',
    },
    categoryLabel: { en: 'Brain Game', hi: 'मस्तिष्क खेल', as: 'মগজুৰ খেল', bn: 'মগজের খেলা' },
    ageRange: AGE_6_8,
  },
  {
    id: 'rhyme-catcher-game',
    centre: 'language-centre',
    categories: ['english'],
    ages: ['4-5', '6-7'],
    emoji: '🎈',
    pastelBg: 'bg-[#FFE4E6]',
    borderClass: 'border-rose-200',
    contentKind: 'game',
    title: {
      en: 'Rhyme Balloon Pop',
      hi: 'तुकबंदी गुब्बारा फोड़ो',
      as: 'ছন্দ মিলা বেলুন খেল',
      bn: 'ছন্দ মেলানো বেলুন ফাটানো',
    },
    shortDesc: {
      en: 'Pop every floating pastel balloon whose word rhymes with the target word (CAT → HAT, BAT, MAT)!',
      hi: 'लक्ष्य शब्द से तुकबंदी करने वाले सभी रंगीन गुब्बारों पर टैप करें।',
      as: 'মূল শব্দটোৰ লগত ছন্দ মিলা সকলো ৰঙীন বেলুনত টেপ কৰক।',
      bn: 'লক্ষ্য শব্দের সাথে ছন্দ মেলে এমন সব রঙিন বেলুনে ট্যাপ করো (CAT → HAT, BAT, MAT)!',
    },
    instruction: {
      en: 'Tap ALL balloons that rhyme with the target word, and skip words that do not rhyme!',
      hi: 'जो शब्द तुकबंदी करते हैं उन सभी गुब्बारों को टैप करें!',
      as: 'ছন্দ মিলা সকলো শব্দৰ বেলুনত টেপ কৰক আৰু অমিল শব্দ এৰি দিয়ক!',
      bn: 'মূল শব্দের সাথে ছন্দ মেলে এমন সব বেলুনে ট্যাপ করো, আর অমিল শব্দগুলো বাদ দাও!',
    },
    categoryLabel: { en: 'Phonics Game', hi: 'फ़ोनिक्स खेल', as: 'ধ্বনি খেল', bn: 'ধ্বনি খেলা' },
    ageRange: AGE_4_7,
  },
  {
    id: 'calendar-days-months',
    centre: 'number-centre',
    categories: ['mathematics', 'general-knowledge'],
    ages: ['6-7', '8'],
    emoji: '📅',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    contentKind: 'game',
    title: {
      en: 'Days & Months Calendar Quest',
      hi: 'दिन और महीने कैलेंडर अभियान',
      as: 'দিন আৰু মাহৰ কেলেণ্ডাৰ অভিযান',
      bn: 'দিন ও মাসের ক্যালেন্ডার অভিযান',
    },
    shortDesc: {
      en: 'Master the 7 days of the week, yesterday/tomorrow clues, and 12 months of the year!',
      hi: 'सप्ताह के 7 दिन, कल-आज और साल के 12 महीनों के मज़ेदार सवाल हल करें।',
      as: 'সপ্তাহৰ ৭টা দিন আৰু বছৰৰ ১২টা মাহৰ আমোদজনক প্ৰশ্ন সমাধান কৰক।',
      bn: 'সপ্তাহের ৭ দিন, গতকাল-আগামীকাল এবং বছরের ১২ মাসের মজার ধাঁধা সমাধান করো!',
    },
    instruction: {
      en: 'Use the colourful calendar ribbon to pick the right day of the week or month!',
      hi: 'कैलेंडर पट्टी देखें और सही दिन या महीना चुनें।',
      as: 'কেলেণ্ডাৰ শাৰী চাই সঠিক বাৰ বা মাহটো বাছনি কৰক।',
      bn: 'রঙিন ক্যালেন্ডারের সারি দেখে সপ্তাহের সঠিক দিন বা মাসটি বেছে নাও!',
    },
    categoryLabel: { en: 'Time & GK Game', hi: 'समय व GK खेल', as: 'সময় আৰু GK খেল', bn: 'সময় ও সাধারণ জ্ঞান' },
    ageRange: AGE_6_8,
  },
  {
    id: 'compound-word-fusion',
    centre: 'language-centre',
    categories: ['english', 'brain-games'],
    ages: ['6-7', '8'],
    emoji: '⚡',
    pastelBg: 'bg-[#CCFBF1]',
    borderClass: 'border-teal-200',
    contentKind: 'game',
    title: {
      en: 'Word Fusion Factory',
      hi: 'शब्द जोड़ो फैक्ट्री खेल',
      as: 'শব্দ সংযোগ কাৰখানা খেল',
      bn: 'শব্দ জোড়ার কারখানা',
    },
    shortDesc: {
      en: 'Fuse two picture clues together (☀️ Sun + 🌻 Flower = Sunflower, 🌧️ Rain + 🎀 Bow = Rainbow)!',
      hi: 'दो चित्र शब्दों को मिलाकर नया शब्द बनाएँ (Sun + Flower = Sunflower)!',
      as: 'দুটা ছবি-শব্দ লগ লগাই নতুন ইংৰাজী শব্দ বনাওক (Sun + Flower = Sunflower)!',
      bn: 'দুটি ছবির শব্দ জুড়ে নতুন ইংরেজি শব্দ বানাও (Sun + Flower = Sunflower, Rain + Bow = Rainbow)!',
    },
    instruction: {
      en: 'Look at the two picture words entering the machine and pick the new compound word they fuse into!',
      hi: 'दोनों चित्र शब्द जोड़कर बनने वाला नया शब्द चुनें!',
      as: 'দুয়োটা ছবিৰ শব্দ লগ লাগি কি নতুন শব্দ হ’ব বাছনি কৰক!',
      bn: 'যন্ত্রে ঢোকা দুটি ছবির শব্দ দেখে সেগুলো জুড়ে কী নতুন শব্দ তৈরি হয় বেছে নাও!',
    },
    categoryLabel: { en: 'Word Game', hi: 'शब्द खेल', as: 'শব্দ খেল', bn: 'শব্দের খেলা' },
    ageRange: AGE_6_8,
  },
];

// =========================================================================
// 1. SORTING BUCKET DATASETS (5 GAMES)
// =========================================================================
export type SortingGameId =
  | 'sort-fruits-veggies'
  | 'sort-living-nonliving'
  | 'sort-land-water-air'
  | 'sort-even-odd'
  | 'sort-healthy-treats';

export interface SortingBucketDef {
  id: string;
  emoji: string;
  label: LocalizedText;
  bgClass: string;
}

export interface SortingItemDef {
  id: string;
  emoji: string;
  label: LocalizedText;
  bucketId: string;
}

export interface SortingGameDataset {
  buckets: SortingBucketDef[];
  items: SortingItemDef[];
}

export const SORTING_GAMES_DATA: Record<SortingGameId, SortingGameDataset> = {
  'sort-fruits-veggies': {
    buckets: [
      { id: 'fruit', emoji: '🍎', label: { en: 'Fruits', hi: 'फल', as: 'ফল', bn: 'ফল' }, bgClass: 'bg-[#FFE4E6] border-rose-300' },
      { id: 'veg', emoji: '🥕', label: { en: 'Vegetables', hi: 'सब्ज़ियाँ', as: 'পাচলি', bn: 'সবজি' }, bgClass: 'bg-[#DCFCE7] border-emerald-300' },
    ],
    items: [
      { id: 'mango', emoji: '🥭', label: { en: 'Mango', hi: 'आम', as: 'আম', bn: 'আম' }, bucketId: 'fruit' },
      { id: 'carrot', emoji: '🥕', label: { en: 'Carrot', hi: 'गाजर', as: 'গাজৰ', bn: 'গাজর' }, bucketId: 'veg' },
      { id: 'banana', emoji: '🍌', label: { en: 'Banana', hi: 'केला', as: 'কল', bn: 'কলা' }, bucketId: 'fruit' },
      { id: 'broccoli', emoji: '🥦', label: { en: 'Broccoli', hi: 'ब्रोकली', as: 'ব্ৰকলি', bn: 'ব্রকলি' }, bucketId: 'veg' },
      { id: 'grapes', emoji: '🍇', label: { en: 'Grapes', hi: 'अंगूर', as: 'আঙুৰ', bn: 'আঙুর' }, bucketId: 'fruit' },
      { id: 'potato', emoji: '🥔', label: { en: 'Potato', hi: 'आलू', as: 'আলু', bn: 'আলু' }, bucketId: 'veg' },
      { id: 'watermelon', emoji: '🍉', label: { en: 'Watermelon', hi: 'तरबूज़', as: 'তৰমুজ', bn: 'তরমুজ' }, bucketId: 'fruit' },
      { id: 'onion', emoji: '🧅', label: { en: 'Onion', hi: 'प्याज़', as: 'পিয়াঁজ', bn: 'পেঁয়াজ' }, bucketId: 'veg' },
    ],
  },
  'sort-living-nonliving': {
    buckets: [
      { id: 'living', emoji: '🌿', label: { en: 'Living Things', hi: 'जीवित चीज़ें', as: 'জীৱিত বস্তু', bn: 'জীবিত বস্তু' }, bgClass: 'bg-[#DCFCE7] border-emerald-300' },
      { id: 'nonliving', emoji: '🪨', label: { en: 'Non-Living', hi: 'निर्जीव चीज़ें', as: 'নিৰ্জীৱ বস্তু', bn: 'জড় বস্তু' }, bgClass: 'bg-[#E0F2FE] border-sky-300' },
    ],
    items: [
      { id: 'puppy', emoji: '🐶', label: { en: 'Puppy', hi: 'पिल्ला', as: 'কুকুৰ পোৱালি', bn: 'কুকুরছানা' }, bucketId: 'living' },
      { id: 'chair', emoji: '🪑', label: { en: 'Wooden Chair', hi: 'कुर्सी', as: 'চকী', bn: 'কাঠের চেয়ার' }, bucketId: 'nonliving' },
      { id: 'tree', emoji: '🌳', label: { en: 'Mango Tree', hi: 'पेड़', as: 'গছ', bn: 'আমগাছ' }, bucketId: 'living' },
      { id: 'book', emoji: '📘', label: { en: 'Storybook', hi: 'किताब', as: 'কিতাপ', bn: 'গল্পের বই' }, bucketId: 'nonliving' },
      { id: 'butterfly', emoji: '🦋', label: { en: 'Butterfly', hi: 'तितली', as: 'পখিলা', bn: 'প্রজাপতি' }, bucketId: 'living' },
      { id: 'ball', emoji: '⚽', label: { en: 'Football', hi: 'गेंद', as: 'বল', bn: 'ফুটবল' }, bucketId: 'nonliving' },
      { id: 'fish', emoji: '🐟', label: { en: 'Goldfish', hi: 'मछली', as: 'মাছ', bn: 'গোল্ডফিশ' }, bucketId: 'living' },
      { id: 'stone', emoji: '🪨', label: { en: 'River Stone', hi: 'पत्थर', as: 'শিল', bn: 'নদীর পাথর' }, bucketId: 'nonliving' },
    ],
  },
  'sort-land-water-air': {
    buckets: [
      { id: 'land', emoji: '🛣️', label: { en: 'Land', hi: 'ज़मीन', as: 'স্থলপথ', bn: 'স্থলপথ' }, bgClass: 'bg-[#FEF3C7] border-amber-300' },
      { id: 'water', emoji: '🌊', label: { en: 'Water', hi: 'पानी', as: 'জলপথ', bn: 'জলপথ' }, bgClass: 'bg-[#E0F2FE] border-sky-300' },
      { id: 'air', emoji: '☁️', label: { en: 'Air', hi: 'आसमान', as: 'আকাশী পথ', bn: 'আকাশপথ' }, bgClass: 'bg-[#EDE9FE] border-violet-300' },
    ],
    items: [
      { id: 'bus', emoji: '🚌', label: { en: 'School Bus', hi: 'स्कूल बस', as: 'স্কুল বাছ', bn: 'স্কুল বাস' }, bucketId: 'land' },
      { id: 'ship', emoji: '🚢', label: { en: 'Cargo Ship', hi: 'जहाज़', as: 'জাহাজ', bn: 'জাহাজ' }, bucketId: 'water' },
      { id: 'plane', emoji: '✈️', label: { en: 'Aeroplane', hi: 'हवाई जहाज़', as: 'উৰাজাহাজ', bn: 'উড়োজাহাজ' }, bucketId: 'air' },
      { id: 'train', emoji: '🚂', label: { en: 'Train', hi: 'रेलगाड़ी', as: 'ৰেলগাড়ী', bn: 'রেলগাড়ি' }, bucketId: 'land' },
      { id: 'sailboat', emoji: '⛵', label: { en: 'Sailboat', hi: 'नाव', as: 'পালতৰা নাও', bn: 'পালতোলা নৌকা' }, bucketId: 'water' },
      { id: 'heli', emoji: '🚁', label: { en: 'Helicopter', hi: 'हेलीकॉप्टर', as: 'হেলিকপ্টাৰ', bn: 'হেলিকপ্টার' }, bucketId: 'air' },
      { id: 'bike', emoji: '🚲', label: { en: 'Bicycle', hi: 'साइकिल', as: 'চাইকেল', bn: 'সাইকেল' }, bucketId: 'land' },
      { id: 'balloon', emoji: '🎈', label: { en: 'Hot Air Balloon', hi: 'हवाई गुब्बारा', as: 'আকাশী বেলুন', bn: 'হট এয়ার বেলুন' }, bucketId: 'air' },
    ],
  },
  'sort-even-odd': {
    buckets: [
      { id: 'even', emoji: '✨', label: { en: 'Even (0,2,4,6,8)', hi: 'सम संख्या (Even)', as: 'যুগ্ম সংখ্যা (Even)', bn: 'জোড় সংখ্যা (Even)' }, bgClass: 'bg-[#EDE9FE] border-violet-300' },
      { id: 'odd', emoji: '🌟', label: { en: 'Odd (1,3,5,7,9)', hi: 'विषम संख्या (Odd)', as: 'অযুগ্ম সংখ্যা (Odd)', bn: 'বিজোড় সংখ্যা (Odd)' }, bgClass: 'bg-[#FEF3C7] border-amber-300' },
    ],
    items: [
      { id: 'n4', emoji: '4️⃣', label: { en: '4', hi: '4', as: '৪', bn: '৪' }, bucketId: 'even' },
      { id: 'n7', emoji: '7️⃣', label: { en: '7', hi: '7', as: '৭', bn: '৭' }, bucketId: 'odd' },
      { id: 'n12', emoji: '🔢', label: { en: '12', hi: '12', as: '১২', bn: '১২' }, bucketId: 'even' },
      { id: 'n15', emoji: '🔢', label: { en: '15', hi: '15', as: '১৫', bn: '১৫' }, bucketId: 'odd' },
      { id: 'n28', emoji: '🫧', label: { en: '28', hi: '28', as: '২৮', bn: '২৮' }, bucketId: 'even' },
      { id: 'n33', emoji: '🫧', label: { en: '33', hi: '33', as: '৩৩', bn: '৩৩' }, bucketId: 'odd' },
      { id: 'n40', emoji: '🫧', label: { en: '40', hi: '40', as: '৪০', bn: '৪০' }, bucketId: 'even' },
      { id: 'n59', emoji: '🫧', label: { en: '59', hi: '59', as: '৫৯', bn: '৫৯' }, bucketId: 'odd' },
    ],
  },
  'sort-healthy-treats': {
    buckets: [
      { id: 'healthy', emoji: '💪', label: { en: 'Everyday Healthy', hi: 'रोज़ का स्वस्थ भोजन', as: 'দৈনন্দিন সুস্থ আহাৰ', bn: 'প্রতিদিনের স্বাস্থ্যকর খাবার' }, bgClass: 'bg-[#DCFCE7] border-emerald-300' },
      { id: 'treat', emoji: '🍭', label: { en: 'Sometimes Treat', hi: 'कभी-कभार का स्वाद', as: 'কেতিয়াবাৰ জলপান', bn: 'মাঝেমাঝের খাবার' }, bgClass: 'bg-[#FCE7F3] border-pink-300' },
    ],
    items: [
      { id: 'apple', emoji: '🍎', label: { en: 'Fresh Apple', hi: 'ताज़ा सेब', as: 'সতেজ আপেল', bn: 'তাজা আপেল' }, bucketId: 'healthy' },
      { id: 'lollipop', emoji: '🍭', label: { en: 'Lollipop', hi: 'लॉलीपॉप', as: 'ললিপপ', bn: 'ললিপপ' }, bucketId: 'treat' },
      { id: 'milk', emoji: '🥛', label: { en: 'Warm Milk', hi: 'दूध', as: 'গাখীৰ', bn: 'গরম দুধ' }, bucketId: 'healthy' },
      { id: 'donut', emoji: '🍩', label: { en: 'Sugar Donut', hi: 'डोनट', as: 'ড’নাট', bn: 'মিষ্টি ডোনাট' }, bucketId: 'treat' },
      { id: 'spinach', emoji: '🥬', label: { en: 'Green Leafy Veg', hi: 'हरी सब्ज़ी', as: 'সেউজীয়া শাক', bn: 'সবুজ শাকসবজি' }, bucketId: 'healthy' },
      { id: 'soda', emoji: '🥤', label: { en: 'Fizzy Soda', hi: 'मीठा सोडा', as: 'মিঠা চ’ডা', bn: 'মিষ্টি সোডা' }, bucketId: 'treat' },
      { id: 'egg', emoji: '🥚', label: { en: 'Boiled Egg', hi: 'अंडा', as: 'কণী', bn: 'সিদ্ধ ডিম' }, bucketId: 'healthy' },
      { id: 'candy', emoji: '🍬', label: { en: 'Sweet Candy', hi: 'कैंडी', as: 'মিঠাই', bn: 'লজেন্স' }, bucketId: 'treat' },
    ],
  },
};

// =========================================================================
// 2. WORD SCRAMBLE DATASETS (2 GAMES)
// =========================================================================
export type ScrambleGameId = 'word-scramble-animals' | 'word-scramble-nature';

export interface ScrambleWordItem {
  word: string;
  emoji: string;
  clue: LocalizedText;
}

export const SCRAMBLE_GAMES_DATA: Record<ScrambleGameId, ScrambleWordItem[]> = {
  'word-scramble-animals': [
    { word: 'LION', emoji: '🦁', clue: { en: 'King of the jungle', hi: 'जंगल का राजा (शेर)', as: 'অৰণ্যৰ ৰজা (সিংহ)', bn: 'বনের রাজা (সিংহ)' } },
    { word: 'DUCK', emoji: '🦆', clue: { en: 'Swims in the pond & says Quack', hi: 'तालाब में तैरती बत्तख', as: 'পুখুৰীত সাঁতোৰা হাঁহ', bn: 'পুকুরে সাঁতার কাটে ও প্যাঁক-প্যাঁক ডাকে (হাঁস)' } },
    { word: 'FROG', emoji: '🐸', clue: { en: 'Green hopper near ponds', hi: 'हरा मेंढक', as: 'সেউজীয়া ভেকুলী', bn: 'পুকুরের ধারে লাফানো সবুজ ব্যাঙ' } },
    { word: 'BEAR', emoji: '🐻', clue: { en: 'Fluffy animal that loves honey', hi: 'शहद पसंद करने वाला भालू', as: 'মৌ খাবলৈ ভালপোৱা ভালুক', bn: 'মধু ভালোবাসে লোমশ ভালুক' } },
    { word: 'FISH', emoji: '🐟', clue: { en: 'Lives and swims underwater', hi: 'पानी में तैरती मछली', as: 'পানীত থকা মাছ', bn: 'জলের নিচে সাঁতার কাটা মাছ' } },
    { word: 'DEER', emoji: '🦌', clue: { en: 'Fast forest runner with antlers', hi: 'तेज़ दौड़ने वाला हिरण', as: 'বেগী হৰিণ', bn: 'বনের দ্রুত দৌড়ানো হরিণ' } },
  ],
  'word-scramble-nature': [
    { word: 'TREE', emoji: '🌳', clue: { en: 'Gives us cool shade & fruit', hi: 'हमें छाया और फल देता पेड़', as: 'আমাক ছাঁ আৰু ফল দিয়া গছ', bn: 'আমাদের শীতল ছায়া ও ফল দেয় (গাছ)' } },
    { word: 'RAIN', emoji: '🌧️', clue: { en: 'Drops falling from grey clouds', hi: 'बादलों से गिरती बारिश', as: 'ডাৱৰৰ পৰা পৰা বৰষুণ', bn: 'মেঘ থেকে ঝরে পড়া বৃষ্টি' } },
    { word: 'STAR', emoji: '⭐', clue: { en: 'Twinkles in the night sky', hi: 'रात के आकाश में चमकता तारा', as: 'ৰাতি আকাশত জিলিকা তৰা', bn: 'রাতের আকাশে মিটমিট করে তারা' } },
    { word: 'LEAF', emoji: '🍃', clue: { en: 'Green part on a plant branch', hi: 'पौधे का हरा पत्ता', as: 'গছৰ সেউজীয়া পাত', bn: 'গাছের ডালের সবুজ পাতা' } },
    { word: 'MOON', emoji: '🌙', clue: { en: 'Shines softly at night', hi: 'रात का चाँद', as: 'ৰাতিৰ জোনবাই', bn: 'রাতের আকাশে আলো ছড়ায় চাঁদ' } },
    { word: 'CLOUD', emoji: '☁️', clue: { en: 'Fluffy white shape in the sky', hi: 'आसमान का सफेद बादल', as: 'আকাশৰ বগা ডাৱৰ', bn: 'আকাশের তুলোর মতো সাদা মেঘ' } },
  ],
};

// =========================================================================
// 3. PAIR MATCH DATASETS (3 GAMES: Opposites, Animal Babies, Animal Sounds)
// =========================================================================
export type PairMatchGameId =
  | 'opposite-pairs-match'
  | 'animal-baby-match'
  | 'animal-sound-match';

export interface PairMatchItem {
  id: string;
  leftEmoji: string;
  leftLabel: LocalizedText;
  rightEmoji: string;
  rightLabel: LocalizedText;
}

export const PAIR_MATCH_GAMES_DATA: Record<PairMatchGameId, PairMatchItem[]> = {
  'opposite-pairs-match': [
    { id: 'hot', leftEmoji: '🔥', leftLabel: { en: 'Hot', hi: 'गरम', as: 'গৰম', bn: 'গরম' }, rightEmoji: '🧊', rightLabel: { en: 'Cold', hi: 'ठंडा', as: 'ঠাণ্ডা', bn: 'ঠান্ডা' } },
    { id: 'day', leftEmoji: '☀️', leftLabel: { en: 'Day', hi: 'दिन', as: 'দিন', bn: 'দিন' }, rightEmoji: '🌙', rightLabel: { en: 'Night', hi: 'रात', as: 'ৰাতি', bn: 'রাত' } },
    { id: 'big', leftEmoji: '🐘', leftLabel: { en: 'Big', hi: 'बड़ा', as: 'ডাঙৰ', bn: 'বড়' }, rightEmoji: '🐜', rightLabel: { en: 'Small', hi: 'छोटा', as: 'সৰু', bn: 'ছোট' } },
    { id: 'fast', leftEmoji: '🐇', leftLabel: { en: 'Fast', hi: 'तेज़', as: 'বেগী', bn: 'দ্রুত' }, rightEmoji: '🐢', rightLabel: { en: 'Slow', hi: 'धीमा', as: 'লাহে', bn: 'ধীর' } },
    { id: 'up', leftEmoji: '⬆️', leftLabel: { en: 'Up', hi: 'ऊपर', as: 'ওপৰ', bn: 'উপরে' }, rightEmoji: '⬇️', rightLabel: { en: 'Down', hi: 'नीचे', as: 'তল', bn: 'নিচে' } },
    { id: 'happy', leftEmoji: '😊', leftLabel: { en: 'Happy', hi: 'खुश', as: 'সুখী', bn: 'খুশি' }, rightEmoji: '😢', rightLabel: { en: 'Sad', hi: 'उदास', as: 'দুখী', bn: 'দুঃখী' } },
  ],
  'animal-baby-match': [
    { id: 'cow', leftEmoji: '🐄', leftLabel: { en: 'Cow', hi: 'गाय', as: 'গৰু', bn: 'গরু' }, rightEmoji: '🐮', rightLabel: { en: 'Calf', hi: 'बछड़ा', as: 'দামুৰি', bn: 'বাছুর' } },
    { id: 'cat', leftEmoji: '🐈', leftLabel: { en: 'Cat', hi: 'बिल्ली', as: 'মেকুৰী', bn: 'বিড়াল' }, rightEmoji: '🐱', rightLabel: { en: 'Kitten', hi: 'बिलौटा', as: 'মেকুৰী পোৱালি', bn: 'বিড়ালছানা' } },
    { id: 'dog', leftEmoji: '🐕', leftLabel: { en: 'Dog', hi: 'कुत्ता', as: 'কুকুৰ', bn: 'কুকুর' }, rightEmoji: '🐶', rightLabel: { en: 'Puppy', hi: 'पिल्ला', as: 'কুকুৰ পোৱালি', bn: 'কুকুরছানা' } },
    { id: 'duck', leftEmoji: '🦆', leftLabel: { en: 'Duck', hi: 'बत्तख', as: 'হাঁহ', bn: 'হাঁস' }, rightEmoji: '🐤', rightLabel: { en: 'Duckling', hi: 'बत्तख का बच्चा', as: 'হাঁহ পোৱালি', bn: 'হাঁসছানা' } },
    { id: 'lion', leftEmoji: '🦁', leftLabel: { en: 'Lion', hi: 'शेर', as: 'সিংহ', bn: 'সিংহ' }, rightEmoji: '🐯', rightLabel: { en: 'Cub', hi: 'शावक', as: 'শাবক', bn: 'সিংহশাবক' } },
    { id: 'hen', leftEmoji: '🐔', leftLabel: { en: 'Hen', hi: 'मुर्गी', as: 'কুকুৰা', bn: 'মুরগি' }, rightEmoji: '🐣', rightLabel: { en: 'Chick', hi: 'चूज़ा', as: 'কুকুৰা পোৱালি', bn: 'মুরগির ছানা' } },
  ],
  'animal-sound-match': [
    { id: 'moo', leftEmoji: '🗣️', leftLabel: { en: 'Moo-Moo!', hi: 'रंभाना (मू-मू)', as: 'হাম্বা-হাম্বা!', bn: 'হাম্বা-হাম্বা!' }, rightEmoji: '🐄', rightLabel: { en: 'Cow', hi: 'गाय', as: 'গৰু', bn: 'গরু' } },
    { id: 'roar', leftEmoji: '🗣️', leftLabel: { en: 'Roar!', hi: 'दहाड़ना', as: 'গোঁজৰণি!', bn: 'গর্জন!' }, rightEmoji: '🦁', rightLabel: { en: 'Lion', hi: 'शेर', as: 'সিংহ', bn: 'সিংহ' } },
    { id: 'quack', leftEmoji: '🗣️', leftLabel: { en: 'Quack-Quack!', hi: 'क्वैक-क्वैक', as: 'পেক-পেক!', bn: 'প্যাঁক-প্যাঁক!' }, rightEmoji: '🦆', rightLabel: { en: 'Duck', hi: 'बत्तख', as: 'হাঁহ', bn: 'হাঁস' } },
    { id: 'meow', leftEmoji: '🗣️', leftLabel: { en: 'Meow!', hi: 'म्याऊँ-म्याऊँ', as: 'মেওঁ-মেওঁ!', bn: 'মিউ-মিউ!' }, rightEmoji: '🐱', rightLabel: { en: 'Cat', hi: 'बिल्ली', as: 'মেকুৰী', bn: 'বিড়াল' } },
    { id: 'ribbit', leftEmoji: '🗣️', leftLabel: { en: 'Ribbit-Croak!', hi: 'टर्र-टर्र', as: 'টোৰ-টোৰ!', bn: 'ঘ্যাঙর-ঘ্যাঙ!' }, rightEmoji: '🐸', rightLabel: { en: 'Frog', hi: 'मेंढक', as: 'ভেকুলী', bn: 'ব্যাঙ' } },
    { id: 'buzz', leftEmoji: '🗣️', leftLabel: { en: 'Buzz-Buzz!', hi: 'भिनभिनाना', as: 'গুণ-গুণ!', bn: 'গুনগুন!' }, rightEmoji: '🐝', rightLabel: { en: 'Honeybee', hi: 'मधुमक्खी', as: 'মৌমাখি', bn: 'মৌমাছি' } },
  ],
};

// =========================================================================
// 4. NUMBER BONDS PURE GENERATOR (Make 10 & Make 20)
// =========================================================================
export interface NumberBondTile {
  id: string;
  value: number;
  pairId: number;
}

export function generateNumberBondBoard(target: 10 | 20): NumberBondTile[] {
  const pairs: [number, number][] =
    target === 10
      ? [
          [1, 9],
          [2, 8],
          [3, 7],
          [4, 6],
          [5, 5],
          [0, 10],
        ]
      : [
          [12, 8],
          [15, 5],
          [14, 6],
          [11, 9],
          [13, 7],
          [16, 4],
        ];

  const tiles: NumberBondTile[] = [];
  pairs.forEach(([a, b], idx) => {
    tiles.push({ id: `t-${target}-${idx}-a`, value: a, pairId: idx });
    tiles.push({ id: `t-${target}-${idx}-b`, value: b, pairId: idx });
  });
  return [...tiles].sort((x, y) => ((x.value * 7 + x.pairId * 13) % 19) - ((y.value * 7 + y.pairId * 13) % 19));
}

// =========================================================================
// 5. CUSTOM VISUAL / BRAIN GAME DATASETS (8 GAMES)
// =========================================================================
export interface NumberLineRound {
  start: number;
  op: '+' | '-';
  hops: number;
  answer: number;
}

export const NUMBER_LINE_ROUNDS: NumberLineRound[] = [
  { start: 3, op: '+', hops: 4, answer: 7 },
  { start: 6, op: '+', hops: 5, answer: 11 },
  { start: 12, op: '-', hops: 4, answer: 8 },
  { start: 9, op: '+', hops: 6, answer: 15 },
  { start: 18, op: '-', hops: 5, answer: 13 },
  { start: 11, op: '+', hops: 7, answer: 18 },
];

export const PLACE_VALUE_TARGETS = [14, 23, 35, 42, 56, 68];

export interface BalanceScaleRound {
  leftKnown: number;
  rightTotal: number;
  answer: number;
  options: number[];
}

export const BALANCE_SCALE_ROUNDS: BalanceScaleRound[] = [
  { leftKnown: 4, rightTotal: 9, answer: 5, options: [3, 4, 5, 6] },
  { leftKnown: 6, rightTotal: 11, answer: 5, options: [4, 5, 6, 7] },
  { leftKnown: 7, rightTotal: 15, answer: 8, options: [6, 7, 8, 9] },
  { leftKnown: 9, rightTotal: 16, answer: 7, options: [5, 6, 7, 8] },
  { leftKnown: 8, rightTotal: 20, answer: 12, options: [10, 11, 12, 13] },
  { leftKnown: 13, rightTotal: 25, answer: 12, options: [11, 12, 13, 14] },
];

export interface ShapeCountRound {
  id: string;
  sceneName: LocalizedText;
  targetShape: 'circle' | 'triangle' | 'square';
  prompt: LocalizedText;
  answer: number;
  options: number[];
}

export const SHAPE_COUNT_ROUNDS: ShapeCountRound[] = [
  {
    id: 'house',
    sceneName: { en: 'Sunny Cottage', hi: 'सुंदर घर', as: 'ধুনীয়া ঘৰ', bn: 'রৌদ্রোজ্জ্বল কুটির' },
    targetShape: 'square',
    prompt: { en: 'How many SQUARES are in this cottage scene?', hi: 'इस घर के चित्र में कितने वर्ग (Squares) हैं?', as: 'এই ঘৰৰ ছবিত মুঠ কিমানটা বৰ্গ আছে?', bn: 'এই বাড়ির ছবিতে মোট কয়টি বর্গক্ষেত্র (Square) আছে?' },
    answer: 4,
    options: [2, 3, 4, 5],
  },
  {
    id: 'rocket',
    sceneName: { en: 'Space Rocket', hi: 'अंतरिक्ष रॉकेट', as: 'মহাকাশ ৰকেট', bn: 'মহাকাশ রকেট' },
    targetShape: 'triangle',
    prompt: { en: 'How many TRIANGLES are on this rocket?', hi: 'इस रॉकेट में कितने त्रिभुज (Triangles) हैं?', as: 'এই ৰকেটত মুঠ কিমানটা ত্ৰিভুজ আছে?', bn: 'এই রকেটে মোট কয়টি ত্রিভুজ (Triangle) আছে?' },
    answer: 3,
    options: [2, 3, 4, 5],
  },
  {
    id: 'train',
    sceneName: { en: 'Toy Train', hi: 'खिलौना रेलगाड़ी', as: 'খেলনা ৰেলগাড়ী', bn: 'খেলনা রেলগাড়ি' },
    targetShape: 'circle',
    prompt: { en: 'How many CIRCLES (wheels & sun) can you count?', hi: 'इस रेल चित्र में कितने गोले (Circles) हैं?', as: 'এই ৰেলৰ ছবিত মুঠ কিমানটা বৃত্ত আছে?', bn: 'এই ট্রেনের ছবিতে (চাকা ও সূর্য) মোট কয়টি বৃত্ত আছে?' },
    answer: 5,
    options: [3, 4, 5, 6],
  },
  {
    id: 'trees',
    sceneName: { en: 'Pine Forest', hi: 'देवदार जंगल', as: 'পাইন অৰণ্য', bn: 'পাইন বন' },
    targetShape: 'triangle',
    prompt: { en: 'How many green TRIANGLES make the pine trees?', hi: 'पेड़ों में कितने हरे त्रिभुज हैं?', as: 'গছবোৰত মুঠ কিমানটা সেউজীয়া ত্ৰিভুজ আছে?', bn: 'পাইন গাছগুলোতে মোট কয়টি সবুজ ত্রিভুজ আছে?' },
    answer: 6,
    options: [4, 5, 6, 7],
  },
];

export interface CodeBreakerRound {
  key: { emoji: string; digit: string }[];
  sequence: string[];
  answer: string;
  options: string[];
}

export const CODE_BREAKER_ROUNDS: CodeBreakerRound[] = [
  {
    key: [
      { emoji: '🌟', digit: '2' },
      { emoji: '🍎', digit: '5' },
      { emoji: '🐸', digit: '8' },
      { emoji: '🎈', digit: '1' },
    ],
    sequence: ['🍎', '🌟', '🐸'],
    answer: '528',
    options: ['528', '582', '258', '825'],
  },
  {
    key: [
      { emoji: '🦊', digit: '4' },
      { emoji: '🌸', digit: '7' },
      { emoji: '🚀', digit: '9' },
      { emoji: '☀️', digit: '3' },
    ],
    sequence: ['🌸', '☀️', '🚀'],
    answer: '739',
    options: ['793', '739', '379', '439'],
  },
  {
    key: [
      { emoji: '🐝', digit: '6' },
      { emoji: '🍉', digit: '1' },
      { emoji: '🦋', digit: '5' },
      { emoji: '🦉', digit: '0' },
    ],
    sequence: ['🐝', '🦉', '🦋'],
    answer: '605',
    options: ['650', '506', '605', '615'],
  },
  {
    key: [
      { emoji: '🐘', digit: '8' },
      { emoji: '🍌', digit: '3' },
      { emoji: '🌈', digit: '9' },
      { emoji: '⭐', digit: '2' },
    ],
    sequence: ['🌈', '⭐', '🐘'],
    answer: '928',
    options: ['928', '982', '298', '839'],
  },
  {
    key: [
      { emoji: '🐢', digit: '4' },
      { emoji: '🍇', digit: '7' },
      { emoji: '🐳', digit: '6' },
      { emoji: '🌻', digit: '1' },
    ],
    sequence: ['🌻', '🐳', '🐢'],
    answer: '164',
    options: ['146', '164', '614', '174'],
  },
];

export interface RhymeCatcherRound {
  target: string;
  emoji: string;
  balloons: { word: string; rhymes: boolean }[];
}

export const RHYME_CATCHER_ROUNDS: RhymeCatcherRound[] = [
  {
    target: 'CAT',
    emoji: '🐱',
    balloons: [
      { word: 'HAT', rhymes: true },
      { word: 'DOG', rhymes: false },
      { word: 'BAT', rhymes: true },
      { word: 'MAT', rhymes: true },
      { word: 'SUN', rhymes: false },
      { word: 'BUS', rhymes: false },
    ],
  },
  {
    target: 'SUN',
    emoji: '☀️',
    balloons: [
      { word: 'RUN', rhymes: true },
      { word: 'BUN', rhymes: true },
      { word: 'CAR', rhymes: false },
      { word: 'FUN', rhymes: true },
      { word: 'PEN', rhymes: false },
      { word: 'TOP', rhymes: false },
    ],
  },
  {
    target: 'STAR',
    emoji: '⭐',
    balloons: [
      { word: 'CAR', rhymes: true },
      { word: 'JAR', rhymes: true },
      { word: 'FAR', rhymes: true },
      { word: 'CUP', rhymes: false },
      { word: 'BED', rhymes: false },
      { word: 'PIG', rhymes: false },
    ],
  },
  {
    target: 'BALL',
    emoji: '⚽',
    balloons: [
      { word: 'TALL', rhymes: true },
      { word: 'WALL', rhymes: true },
      { word: 'FALL', rhymes: true },
      { word: 'TREE', rhymes: false },
      { word: 'FISH', rhymes: false },
      { word: 'BOOK', rhymes: false },
    ],
  },
];

export interface CalendarRound {
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  hint: LocalizedText;
}

export const CALENDAR_ROUNDS: CalendarRound[] = [
  {
    prompt: { en: 'Which day comes right AFTER Monday?', hi: 'सोमवार के ठीक बाद कौन-सा दिन आता है?', as: 'সোমবাৰৰ ঠিক পাছত কোনটো বাৰ আহে?', bn: 'সোমবারের ঠিক পরের দিন কোনটি?' },
    options: [
      { en: 'Sunday', hi: 'रविवार', as: 'দেওবাৰ', bn: 'রবিবার' },
      { en: 'Tuesday', hi: 'मंगलवार', as: 'মঙ্গলবাৰ', bn: 'মঙ্গলবার' },
      { en: 'Friday', hi: 'शुक्रवार', as: 'শুক্ৰবাৰ', bn: 'শুক্রবার' },
      { en: 'Wednesday', hi: 'बुधवार', as: 'বুধবাৰ', bn: 'বুধবার' },
    ],
    correctIndex: 1,
    hint: { en: 'Mon → Tue → Wed → Thu → Fri → Sat → Sun', hi: 'सोम → मंगल → बुध → गुरु → शुक्र → शनि → रवि', as: 'সোম → মঙ্গল → বুধ → বৃহস্পতি → শুক্ৰ → শনি → দেও', bn: 'সোম → মঙ্গল → বুধ → বৃহস্পতি → শুক্র → শনি → রবি' },
  },
  {
    prompt: { en: 'How many days are there in ONE full week?', hi: 'एक पूरे सप्ताह में कितने दिन होते हैं?', as: 'এসপ্তাহত মুঠ কিমানটা দিন থাকে?', bn: 'একটি পূর্ণ সপ্তাহে মোট কয়টি দিন থাকে?' },
    options: [
      { en: '5 days', hi: '5 दिन', as: '৫ দিন', bn: '৫ দিন' },
      { en: '6 days', hi: '6 दिन', as: '৬ দিন', bn: '৬ দিন' },
      { en: '7 days', hi: '7 दिन', as: '৭ দিন', bn: '৭ দিন' },
      { en: '10 days', hi: '10 दिन', as: '১০ দিন', bn: '১০ দিন' },
    ],
    correctIndex: 2,
    hint: { en: 'Count Monday through Sunday!', hi: 'सोमवार से रविवार तक गिनें!', as: 'সোমবাৰৰ পৰা দেওবাৰলৈ গণি চাওক!', bn: 'সোমবার থেকে রবিবার পর্যন্ত গোনো!' },
  },
  {
    prompt: { en: 'Which month is the VERY FIRST month of the year?', hi: 'साल का सबसे पहला महीना कौन-सा है?', as: 'বছৰৰ আটাইতকৈ প্ৰথম মাহ কোনটো?', bn: 'বছরের সবচেয়ে প্রথম মাস কোনটি?' },
    options: [
      { en: 'January', hi: 'जनवरी', as: 'জানুৱাৰী', bn: 'জানুয়ারি' },
      { en: 'March', hi: 'मार्च', as: 'মাৰ্চ', bn: 'মার্চ' },
      { en: 'April', hi: 'अप्रैल', as: 'এপ্ৰিল', bn: 'এপ্রিল' },
      { en: 'December', hi: 'दिसंबर', as: 'ডিচেম্বৰ', bn: 'ডিসেম্বর' },
    ],
    correctIndex: 0,
    hint: { en: 'New Year’s Day is on 1st January!', hi: 'नया साल 1 जनवरी को शुरू होता है!', as: 'নতুন বছৰ ১ জানুৱাৰীৰ পৰা আৰম্ভ হয়!', bn: 'নতুন বছর ১ জানুয়ারি থেকে শুরু হয়!' },
  },
  {
    prompt: { en: 'Which day comes right BEFORE Sunday?', hi: 'रविवार से ठीक पहले कौन-सा दिन आता है?', as: 'দেওবাৰৰ ঠিক আগতে কোনটো বাৰ আহে?', bn: 'রবিবারের ঠিক আগের দিন কোনটি?' },
    options: [
      { en: 'Thursday', hi: 'गुरुवार', as: 'বৃহস্পতিবাৰ', bn: 'বৃহস্পতিবার' },
      { en: 'Monday', hi: 'सोमवार', as: 'সোমবাৰ', bn: 'সোমবার' },
      { en: 'Saturday', hi: 'शनिवार', as: 'শনিবাৰ', bn: 'শনিবার' },
      { en: 'Tuesday', hi: 'मंगलवार', as: 'মঙ্গলবাৰ', bn: 'মঙ্গলবার' },
    ],
    correctIndex: 2,
    hint: { en: 'The weekend is Saturday and Sunday!', hi: 'शनिवार के बाद रविवार आता है!', as: 'শনিবাৰৰ পাছতেই দেওবাৰ আহে!', bn: 'শনিবারের পরেই রবিবার আসে!' },
  },
  {
    prompt: { en: 'How many months make ONE full year?', hi: 'एक पूरे साल में कितने महीने होते हैं?', as: 'এবছৰত মুঠ কিমানটা মাহ থাকে?', bn: 'এক বছরে মোট কয়টি মাস থাকে?' },
    options: [
      { en: '10 months', hi: '10 महीने', as: '১০ মাহ', bn: '১০ মাস' },
      { en: '12 months', hi: '12 महीने', as: '১২ মাহ', bn: '১২ মাস' },
      { en: '14 months', hi: '14 महीने', as: '১৪ মাহ', bn: '১৪ মাস' },
      { en: '7 months', hi: '7 महीने', as: '৭ মাহ', bn: '৭ মাস' },
    ],
    correctIndex: 1,
    hint: { en: 'January (1) all the way to December (12)!', hi: 'जनवरी से दिसंबर तक 12 महीने होते हैं!', as: 'জানুৱাৰীৰ পৰা ডিচেম্বৰলৈ ১২টা মাহ!', bn: 'জানুয়ারি (১) থেকে ডিসেম্বর (১২) পর্যন্ত ১২টি মাস!' },
  },
  {
    prompt: { en: 'In which month do we celebrate Bohag Bihu / Spring New Year?', hi: 'वसंत नववर्ष / बोहाग बिहू किस महीने में मनाया जाता है?', as: 'ব’হাগ বিহু সাধাৰণতে কোন মাহত পালন কৰা হয়?', bn: 'বোহাগ বিহু ও পহেলা বৈশাখ সাধারণত কোন মাসে পালিত হয়?' },
    options: [
      { en: 'April', hi: 'अप्रैल', as: 'এপ্ৰিল', bn: 'এপ্রিল' },
      { en: 'August', hi: 'अगस्त', as: 'আগষ্ট', bn: 'আগস্ট' },
      { en: 'November', hi: 'नवंबर', as: 'নৱেম্বৰ', bn: 'নভেম্বর' },
      { en: 'February', hi: 'फरवरी', as: 'ফেব্ৰুৱাৰী', bn: 'ফেব্রুয়ারি' },
    ],
    correctIndex: 0,
    hint: { en: 'Mid-April brings spring blossoms and Bihu!', hi: 'अप्रैल के मध्य में वसंत और बिहू आता है!', as: 'এপ্ৰিল মাহৰ মাজভাগত ব’হাগ বিহু আহে!', bn: 'এপ্রিলের মাঝামাঝি নববর্ষ ও বিহু আসে!' },
  },
];

export interface CompoundWordRound {
  leftEmoji: string;
  leftWord: string;
  rightEmoji: string;
  rightWord: string;
  resultEmoji: string;
  answer: string;
  options: string[];
  meaning: LocalizedText;
}

export const COMPOUND_WORD_ROUNDS: CompoundWordRound[] = [
  {
    leftEmoji: '☀️',
    leftWord: 'SUN',
    rightEmoji: '🌸',
    rightWord: 'FLOWER',
    resultEmoji: '🌻',
    answer: 'Sunflower',
    options: ['Sunflower', 'Moonflower', 'Sunball', 'Rainflower'],
    meaning: { en: 'A bright yellow flower that faces the sun!', hi: 'सूरजमुखी का सुंदर पीला फूल!', as: 'সূৰ্যমুখী ফুল!', bn: 'সূর্যের দিকে মুখ করে থাকা উজ্জ্বল হলুদ সূর্যমুখী ফুল!' },
  },
  {
    leftEmoji: '🌧️',
    leftWord: 'RAIN',
    rightEmoji: '🎀',
    rightWord: 'BOW',
    resultEmoji: '🌈',
    answer: 'Rainbow',
    options: ['Raincoat', 'Rainbow', 'Sunbow', 'Cloudbow'],
    meaning: { en: 'A seven-colour arc across the sky after rain!', hi: 'बारिश के बाद आकाश में दिखने वाला इंद्रधनुष!', as: 'বৰষুণৰ পাছত আকাশত ওলোৱা ৰামধেনু!', bn: 'বৃষ্টির পর আকাশে ওঠা সাত রঙের রামধনু!' },
  },
  {
    leftEmoji: '⭐',
    leftWord: 'STAR',
    rightEmoji: '🐟',
    rightWord: 'FISH',
    resultEmoji: '⭐🐟',
    answer: 'Starfish',
    options: ['Sunfish', 'Starfish', 'Goldfish', 'Moonfish'],
    meaning: { en: 'A sea creature shaped like a five-pointed star!', hi: 'तारे के आकार का समुद्री जीव (स्टारफ़िश)!', as: 'তৰাৰ দৰে আকৃতিৰ সাগৰীয় জীৱ!', bn: 'পাঁচকোণা তারার মতো দেখতে সামুদ্রিক প্রাণী (তারামাছ)!' },
  },
  {
    leftEmoji: '🧈',
    leftWord: 'BUTTER',
    rightEmoji: '🪰',
    rightWord: 'FLY',
    resultEmoji: '🦋',
    answer: 'Butterfly',
    options: ['Dragonfly', 'Butterfly', 'Firefly', 'Housefly'],
    meaning: { en: 'A colourful winged insect that visits flowers!', hi: 'फूलों पर उड़ने वाली रंग-बिरंगी तितली!', as: 'ফুলত পৰা ৰঙীন পখিলা!', bn: 'ফুলে ফুলে উড়ে বেড়ানো রঙিন প্রজাপতি!' },
  },
  {
    leftEmoji: '⚽',
    leftWord: 'FOOT',
    rightEmoji: '🏀',
    rightWord: 'BALL',
    resultEmoji: '⚽',
    answer: 'Football',
    options: ['Handball', 'Snowball', 'Football', 'Softball'],
    meaning: { en: 'An exciting outdoor sport played by kicking a ball!', hi: 'पैरों से खेला जाने वाला लोकप्रिय खेल फ़ुटबॉल!', as: 'ভৰিৰে খেলা জনপ্ৰিয় ফুটবল খেল!', bn: 'পায়ে লাথি মেরে খেলা দারুণ মজার ফুটবল খেলা!' },
  },
  {
    leftEmoji: '🧁',
    leftWord: 'CUP',
    rightEmoji: '🍰',
    rightWord: 'CAKE',
    resultEmoji: '🧁',
    answer: 'Cupcake',
    options: ['Pancake', 'Cupcake', 'Teacup', 'Cheesecake'],
    meaning: { en: 'A tiny yummy cake baked inside a little cup!', hi: 'छोटे कप के आकार का प्यारा केक!', as: 'সৰু কাপৰ আকৃতিৰ মিঠা কেক!', bn: 'ছোট কাপের মধ্যে বেক করা মিষ্টি কাপকেক!' },
  },
];
