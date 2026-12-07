import {
  AgeBand,
  CategoryId,
  LearningCentreId,
  LocalizedText,
  NewActivityId,
} from '../types/learning';

export interface NewActivityCatalogMeta {
  id: NewActivityId;
  centre: LearningCentreId;
  categories: CategoryId[];
  ages: AgeBand[];
  emoji: string;
  pastelBg: string;
  borderClass: string;
  contentKind: 'activity';
  title: LocalizedText;
  shortDesc: LocalizedText;
  instruction: LocalizedText;
  categoryLabel: LocalizedText;
  ageRange: LocalizedText;
}

const AGE_4_6: LocalizedText = { en: 'Ages 4–6', hi: '4–6 वर्ष', as: '৪–৬ বছৰ' };
const AGE_4_7: LocalizedText = { en: 'Ages 4–7', hi: '4–7 वर्ष', as: '৪–৭ বছৰ' };
const AGE_5_8: LocalizedText = { en: 'Ages 5–8', hi: '5–8 वर्ष', as: '৫–৮ বছৰ' };
const AGE_6_8: LocalizedText = { en: 'Ages 6–8', hi: '6–8 वर्ष', as: '৬–৮ বছৰ' };
const AGE_4_8: LocalizedText = { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ' };

export const NEW_ACTIVITIES_CATALOG: NewActivityCatalogMeta[] = [
  // ================= 12 INTERACTIVE TAP-TO-DISCOVER PICTURE BOARDS =================
  {
    id: 'act-wild-animals',
    centre: 'visual-learning',
    categories: ['science', 'general-knowledge'],
    ages: ['4-5', '6-7'],
    emoji: '🐯',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    contentKind: 'activity',
    title: { en: 'Wild Animals Safari Board', hi: 'जंगली जानवर सफ़ारी बोर्ड', as: 'বন্যপ্ৰাণী চাফাৰী ব’ৰ্ড' },
    shortDesc: { en: 'Tap Tiger, Elephant, Rhino, Giraffe, Panda & Zebra to hear names, fun facts & a quick discovery check!', hi: 'बाघ, हाथी, गैंडा, जिराफ़, पांडा और ज़ेबरा को टैप कर मज़ेदार बातें जानें।', as: 'বাঘ, হাতী, গঁড়, জিৰাফ, পাণ্ডা আৰু জেব্ৰাৰ বিষয়ে শুনক আৰু শিকক।' },
    instruction: { en: 'Tap every wild animal card to hear its name and secret fact, then try the 3-step check!', hi: 'हर जंगली जानवर पर टैप कर नाम सुनें व तथ्य पढ़ें, फिर छोटा अभ्यास करें।', as: 'প্ৰতিটো প্ৰাণীৰ কাৰ্ডত টেপ কৰি নাম আৰু তথ্য শুনক, তাৰপাছত অনুশীলন কৰক।' },
    categoryLabel: { en: 'Discovery Activity', hi: 'खोज गतिविधि', as: 'অন্বেষণ কাৰ্যকলাপ' },
    ageRange: AGE_4_7,
  },
  {
    id: 'act-farm-animals',
    centre: 'visual-learning',
    categories: ['general-knowledge', 'science'],
    ages: ['4-5', '6-7'],
    emoji: '🐄',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    contentKind: 'activity',
    title: { en: 'Friendly Farmyard Tour', hi: 'प्यारा खेत-खलिहान सैर', as: 'পোহনীয়া প্ৰাণীৰ ফাৰ্ম ভ্ৰমণ' },
    shortDesc: { en: 'Meet Cow, Sheep, Horse, Goat, Duck & Hen and discover how farm friends help us every day.', hi: 'गाय, भेड़, घोड़ा, बकरी, बत्तख और मुर्गी से मिलें और उनकी उपयोगिता जानें।', as: 'গৰু, ভেড়া, ঘোঁৰা, ছাগলী, হাঁহ আৰু কুকুৰাৰ বিষয়ে জানক।' },
    instruction: { en: 'Tap each friendly farm animal to hear its name and learn how it helps families!', hi: 'हर पालतू जानवर पर टैप कर उसके बारे में सुनें और सीखें।', as: 'প্ৰতিটো ফাৰ্ম প্ৰাণীত টেপ কৰি শুনি শিকক।' },
    categoryLabel: { en: 'Discovery Activity', hi: 'खोज गतिविधि', as: 'অন্বেষণ কাৰ্যকলাপ' },
    ageRange: AGE_4_6,
  },
  {
    id: 'act-sea-creatures',
    centre: 'science-gk',
    categories: ['science'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🐬',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    contentKind: 'activity',
    title: { en: 'Under the Sea Explorer', hi: 'समुद्र के नीचे की दुनिया', as: 'সাগৰৰ তলৰ জীৱ-জন্তু' },
    shortDesc: { en: 'Dive beneath the waves to explore Dolphin, Octopus, Whale, Sea Turtle, Crab & Seahorse!', hi: 'डॉल्फ़िन, ऑक्टोपस, व्हेल, कछुआ, केकड़ा और सीहॉर्स के रहस्य जानें।', as: 'ডলফিন, অক্টোপাছ, তিমি, কাছ, কেঁকোৰা আৰু সাগৰীয় ঘোঁৰা চিনি লওক।' },
    instruction: { en: 'Tap all 6 ocean friends to listen and learn, then answer the sea discovery check!', hi: 'समुद्री जीवों पर टैप कर जानकारी पढ़ें और अभ्यास पूरा करें।', as: 'সকলো ৬টা সাগৰীয় জীৱত টেপ কৰি শিকক।' },
    categoryLabel: { en: 'Science Activity', hi: 'विज्ञान गतिविधि', as: 'বিজ্ঞান কাৰ্যকলাপ' },
    ageRange: AGE_4_8,
  },
  {
    id: 'act-indian-birds',
    centre: 'science-gk',
    categories: ['science', 'general-knowledge'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🦚',
    pastelBg: 'bg-[#CCFBF1]',
    borderClass: 'border-teal-200',
    contentKind: 'activity',
    title: { en: 'Colourful Birds of India', hi: 'भारत के रंग-बिरंगे पक्षी', as: 'ভাৰতৰ ৰঙীন চৰাইবোৰ' },
    shortDesc: { en: 'Explore Peacock, Parrot, Owl, Flamingo, Swan & Eagle with spoken audio and habitat clues.', hi: 'मोर, तोता, उल्लू, हंस और गरुड़ की खासियत और आवाज़ जानें।', as: 'ময়ূৰ, ভাটৌ, ফেঁচা, ৰাজহাঁহ আৰু ঈগল চৰাইৰ বিষয়ে জানক।' },
    instruction: { en: 'Tap each bird card to hear its trilingual name and fun bird fact!', hi: 'हर पक्षी कार्ड पर टैप कर नाम सुनें और रोचक बात जानें।', as: 'প্ৰতিটো চৰাইৰ কাৰ্ডত টেপ কৰি নাম আৰু তথ্য শুনক।' },
    categoryLabel: { en: 'Nature Activity', hi: 'प्रकृति गतिविधि', as: 'প্ৰকৃতি কাৰ্যকলাপ' },
    ageRange: AGE_5_8,
  },
  {
    id: 'act-flowers-garden',
    centre: 'visual-learning',
    categories: ['science', 'general-knowledge'],
    ages: ['4-5', '6-7'],
    emoji: '🪷',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    contentKind: 'activity',
    title: { en: 'Garden Flowers & Kopou Orchid', hi: 'बगीचे के फूल और ऑर्किड', as: 'বাগিচাৰ ফুল আৰু কপৌফুল' },
    shortDesc: { en: 'Discover Lotus, Rose, Sunflower, Hibiscus, Tulip & Assam’s Kopou Orchid with audio!', hi: 'कमल, गुलाब, सूरजमुखी, गुड़हल, ट्यूलिप और ऑर्किड फूल पहचानें।', as: 'পদুম, গোলাপ, সূৰ্যমুখী, জবা, টিউলিপ আৰু কপৌফুল চিনি লওক।' },
    instruction: { en: 'Tap every flower in the garden to hear its name in your language and read its clue!', hi: 'बगीचे के हर फूल पर टैप करें और उसके बारे में सुनें।', as: 'বাগিচাৰ প্ৰতিপাহ ফুলত টেপ কৰি নাম আৰু বৈশিষ্ট্য শুনক।' },
    categoryLabel: { en: 'Nature Activity', hi: 'प्रकृति गतिविधि', as: 'প্ৰকৃতি কাৰ্যকলাপ' },
    ageRange: AGE_4_7,
  },
  {
    id: 'act-musical-instruments',
    centre: 'visual-learning',
    categories: ['general-knowledge', 'drawing'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🥁',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    contentKind: 'activity',
    title: { en: 'Musical Instruments & Rhythms', hi: 'संगीत वाद्ययंत्र और धुनें', as: 'বাদ্যযন্ত্ৰ আৰু সুৰৰ পৰিচয়' },
    shortDesc: { en: 'Tap Dhol/Drum, Flute, Guitar, Piano, Violin & Trumpet to hear cheerful musical tones!', hi: 'ढोल, बाँसुरी, गिटार, पियानो और वायलिन पर टैप कर संगीत की धुन सुनें।', as: 'ঢোল, বাঁহী, গীটাৰ, পিয়ানো আৰু ভায়লিনত টেপ কৰি সুৰ শুনক।' },
    instruction: { en: 'Tap each musical instrument to hear a note and read how musicians play it!', hi: 'हर वाद्ययंत्र पर टैप कर उसकी धुन सुनें और जानकारी पढ़ें।', as: 'প্ৰতিটো বাদ্যযন্ত্ৰত টেপ কৰি সুৰ শুনক আৰু শিকক।' },
    categoryLabel: { en: 'Music Activity', hi: 'संगीत गतिविधि', as: 'সংগীত কাৰ্যকলাপ' },
    ageRange: AGE_4_8,
  },
  {
    id: 'act-indian-festivals',
    centre: 'science-gk',
    categories: ['general-knowledge'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🪔',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    contentKind: 'activity',
    title: { en: 'Joyful Festivals of India & Assam', hi: 'भारत और असम के प्यारे त्योहार', as: 'ভাৰত আৰু অসমৰ আনন্দময় উৎসৱ' },
    shortDesc: { en: 'Learn about Rongali Bihu, Diwali, Holi, Eid, Christmas & Harvest Pongal with warm stories.', hi: 'बिहू, दिवाली, होली, ईद, क्रिसमस और पोंगल त्योहारों के बारे में जानें।', as: 'ব’হাগ বিহু, দেৱালী, ফাকুৱা, ঈদ, বৰদিন আৰু পংগলৰ বিষয়ে জানক।' },
    instruction: { en: 'Tap each festival card to read how families celebrate with lights, music, and sweets!', hi: 'हर त्योहार कार्ड पर टैप कर उसके रंग, मिठाइयाँ और परंपरा जानें।', as: 'প্ৰতিটো উৎসৱত টেপ কৰি তাৰ বিশেষত্ব জানক।' },
    categoryLabel: { en: 'Culture Activity', hi: 'संस्कृति गतिविधि', as: 'সংস্কৃতি কাৰ্যকলাপ' },
    ageRange: AGE_5_8,
  },
  {
    id: 'act-community-places',
    centre: 'science-gk',
    categories: ['general-knowledge'],
    ages: ['4-5', '6-7'],
    emoji: '🏫',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    contentKind: 'activity',
    title: { en: 'Around Our Neighbourhood', hi: 'हमारे आस-पड़ोस की जगहें', as: 'আমাৰ চৌপাশৰ চিনাকি ঠাইবোৰ' },
    shortDesc: { en: 'Explore School, Library, Hospital, Post Office, Park & Fresh Market in your neighbourhood.', hi: 'स्कूल, पुस्तकालय, अस्पताल, डाकघर, पार्क और बाज़ार की उपयोगिता सीखें।', as: 'বিদ্যালয়, পুথিভঁৰাল, চিকিৎসালয়, ডাকঘৰ, উদ্যান আৰু বজাৰ চিনি লওক।' },
    instruction: { en: 'Tap each neighbourhood place to learn who works there and why we visit!', hi: 'आस-पड़ोस की हर जगह पर टैप करें और उसका काम जानें।', as: 'প্ৰতিখন চিনাকি ঠাইত টেপ কৰি তাৰ কাম জানক।' },
    categoryLabel: { en: 'GK Activity', hi: 'सामान्य ज्ञान', as: 'সাধাৰণ জ্ঞান' },
    ageRange: AGE_4_7,
  },
  {
    id: 'act-kitchen-foods',
    centre: 'science-gk',
    categories: ['science', 'general-knowledge'],
    ages: ['4-5', '6-7'],
    emoji: '🍚',
    pastelBg: 'bg-[#FEF9C3]',
    borderClass: 'border-yellow-200',
    contentKind: 'activity',
    title: { en: 'Healthy Plate & Kitchen Foods', hi: 'स्वस्थ थाली और रसोई के व्यंजन', as: 'সুস্থ থাল আৰু পাকঘৰৰ খাদ্য' },
    shortDesc: { en: 'Discover how Rice, Dal, Milk, Roti, Fruits & Greens give growing kids energy and strength!', hi: 'चावल, दाल, दूध, रोटी, फल और हरी सब्ज़ियों के पोषण लाभ जानें।', as: 'ভাত, দালি, গাখীৰ, ৰুটি, ফল আৰু শাক-পাচলিৰ পুষ্টিগুণ শিকক।' },
    instruction: { en: 'Tap each wholesome kitchen food to learn how it helps your body grow strong!', hi: 'थाली के हर भोजन पर टैप कर उसके फायदे जानें।', as: 'প্ৰতিটো খাদ্যত টেপ কৰি ই শৰীৰক কেনেকৈ সহায় কৰে শিকক।' },
    categoryLabel: { en: 'Nutrition Activity', hi: 'पोषण गतिविधि', as: 'পুষ্টি কাৰ্যকলাপ' },
    ageRange: AGE_4_7,
  },
  {
    id: 'act-clothes-seasons',
    centre: 'visual-learning',
    categories: ['general-knowledge', 'science'],
    ages: ['4-5', '6-7'],
    emoji: '🧥',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    contentKind: 'activity',
    title: { en: 'What We Wear in Each Season', hi: 'हर मौसम के कपड़े पहचानें', as: 'ঋতু অনুসৰি পিন্ধা কাপোৰ' },
    shortDesc: { en: 'Explore Cotton T-shirts, Woollen Sweaters, Raincoats, Sun Hats, Boots & Scarves!', hi: 'गर्मी, सर्दी और बारिश में पहने जाने वाले सही कपड़े सीखें।', as: 'গ্ৰীষ্ম, শীত আৰু বৰ্ষাকালত পিন্ধা উপযুক্ত কাপোৰ চিনি লওক।' },
    instruction: { en: 'Tap each clothing item to learn which season keeps us comfortable in it!', hi: 'हर कपड़े पर टैप कर जानें कि वह किस मौसम में पहना जाता है।', as: 'প্ৰতিটো কাপোৰত টেপ কৰি ই কোনটো ঋতুত পিন্ধে শিকক।' },
    categoryLabel: { en: 'Visual Activity', hi: 'दृश्य गतिविधि', as: 'দৃশ্য কাৰ্যকলাপ' },
    ageRange: AGE_4_6,
  },
  {
    id: 'act-sports-play',
    centre: 'science-gk',
    categories: ['general-knowledge'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🏏',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    contentKind: 'activity',
    title: { en: 'Outdoor Games & Sports', hi: 'मैदानी खेल और व्यायाम', as: 'মুকলি আকাশৰ খেল-ধেমালি' },
    shortDesc: { en: 'Explore Cricket, Football, Badminton, Cycling, Swimming & Skipping for active play!', hi: 'क्रिकेट, फ़ुटबॉल, बैडमिंटन, साइकिल, तैराकी और रस्सी कूद जानें।', as: 'ক্ৰিকেট, ফুটবল, বেডমিন্টন, চাইকেল চলোৱা, সাঁতোৰ আৰু ৰছী জাঁপ শিকক।' },
    instruction: { en: 'Tap each sport to hear its name and discover how it builds teamwork and strength!', hi: 'हर खेल पर टैप कर उसके बारे में सुनें और अभ्यास करें।', as: 'প্ৰতিটো খেলত টেপ কৰি শিকক।' },
    categoryLabel: { en: 'Active Play', hi: 'खेल गतिविधि', as: 'খেল কাৰ্যকলাপ' },
    ageRange: AGE_5_8,
  },
  {
    id: 'act-earth-landforms',
    centre: 'science-gk',
    categories: ['science', 'general-knowledge'],
    ages: ['6-7', '8'],
    emoji: '🏔️',
    pastelBg: 'bg-[#CCFBF1]',
    borderClass: 'border-teal-200',
    contentKind: 'activity',
    title: { en: 'Mountains, Rivers & Landforms', hi: 'पहाड़, नदियाँ और धरती के रूप', as: 'পাহাৰ, নদী আৰু ভূ-প্ৰকৃতি' },
    shortDesc: { en: 'Explore Mountains, Rivers (like the Brahmaputra), Valleys, Deserts, Islands & Forests!', hi: 'पहाड़, नदी, घाटी, रेगिस्तान, द्वीप और जंगल को चित्रों से समझें।', as: 'পাহাৰ, নদী (যেনে ব্ৰহ্মপুত্ৰ), উপত্যকা, মৰুভূমি, দ্বীপ আৰু অৰণ্য শিকক।' },
    instruction: { en: 'Tap all 6 Earth landforms to read clear kid-friendly geography facts!', hi: 'धरती के सभी 6 रूपों पर टैप कर भूगोल सीखें।', as: 'পৃথিৱীৰ ৬টা ভূ-ৰূপত টেপ কৰি ভূগোল শিকক।' },
    categoryLabel: { en: 'Earth Science', hi: 'पृथ्वी विज्ञान', as: 'পৃথিৱী বিজ্ঞান' },
    ageRange: AGE_6_8,
  },

  // ================= 10 GUIDED LIFE-SKILL, SEQUENCE & ECO ACTIVITIES =================
  {
    id: 'act-good-manners',
    centre: 'science-gk',
    categories: ['general-knowledge'],
    ages: ['4-5', '6-7'],
    emoji: '💛',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    contentKind: 'activity',
    title: { en: 'Magic Words & Kind Manners', hi: 'जादुई शब्द और अच्छे संस्कार', as: 'যাদুকৰী শব্দ আৰু সু-আচৰণ' },
    shortDesc: { en: 'Practise Please, Thank You, Sorry, Excuse Me & Sharing in real kid-friendly situations!', hi: 'कृपया, धन्यवाद, माफ़ कीजिए और बाँटना — प्यारे उदाहरणों के साथ सीखें।', as: 'অনুগ্ৰহ কৰি, ধন্যবাদ, ক্ষমা কৰিব আৰু ভগাই লোৱাৰ সুন্দৰ অভ্যাস শিকক।' },
    instruction: { en: 'Read each polite everyday scene and tap the kindest magic word to use!', hi: 'हर स्थिति पढ़ें और सबसे विनम्र जादुई शब्द चुनें।', as: 'প্ৰতিটো পৰিস্থিতি পঢ়ি আটাইতকৈ ভদ্ৰ শব্দটো বাছনি কৰক।' },
    categoryLabel: { en: 'Life Skills', hi: 'जीवन कौशल', as: 'জীৱন কৌশল' },
    ageRange: AGE_4_7,
  },
  {
    id: 'act-feelings-emotions',
    centre: 'memory-brain',
    categories: ['brain-games', 'general-knowledge'],
    ages: ['4-5', '6-7', '8'],
    emoji: '😌',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    contentKind: 'activity',
    title: { en: 'Feelings & Calm Breathing Bubble', hi: 'भावनाएँ और शांत साँस अभ्यास', as: 'অনুভূতি আৰু শান্ত উশাহ অনুশীলন' },
    shortDesc: { en: 'Recognise Happy, Calm, Proud, Curious, Shy & Sad faces plus an interactive breathing bubble!', hi: 'खुशी, शांति, गर्व और उदासी पहचानें और शांत साँस लेने का अभ्यास करें।', as: 'সুখ, শান্তি, গৌৰৱ আৰু দুখৰ অনুভূতি বুজক আৰু শান্ত উশাহ লওক।' },
    instruction: { en: 'Explore the 6 feeling faces, try the Calm Breathing Bubble, and answer 3 empathy prompts!', hi: 'भावनाएँ पहचानें और शांत साँस बबल का अभ्यास करें।', as: 'অনুভূতিবোৰ চিনক আৰু শান্ত উশাহৰ বেলুন অনুশীলন কৰক।' },
    categoryLabel: { en: 'Mindful Activity', hi: 'भावनात्मक सीख', as: 'মানসিক শান্তি' },
    ageRange: AGE_4_8,
  },
  {
    id: 'act-daily-routine',
    centre: 'puzzle-centre',
    categories: ['general-knowledge', 'puzzles'],
    ages: ['4-5', '6-7'],
    emoji: '🌞',
    pastelBg: 'bg-[#FEF9C3]',
    borderClass: 'border-yellow-200',
    contentKind: 'activity',
    title: { en: 'My Healthy Daily Routine Order', hi: 'मेरी स्वस्थ दिनचर्या क्रम', as: 'মোৰ সুস্থ দৈনন্দিন ৰুটিন' },
    shortDesc: { en: 'Arrange Wake Up → Brush Teeth → Breakfast → Learn & Play → Bedtime Story in order!', hi: 'सुबह जागने से लेकर रात को सोने तक की स्वस्थ दिनचर्या सही क्रम में सजाएँ।', as: 'পুৱা উঠাৰ পৰা ৰাতি শোৱালৈকে সুস্থ দিনচৰ্যা ক্ৰমত সজাওক।' },
    instruction: { en: 'Tap each daily routine card in exact order from Morning (1) to Bedtime (5)!', hi: 'सुबह (1) से रात (5) तक दिनचर्या के कार्ड सही क्रम में टैप करें।', as: 'পুৱা (১) ৰ পৰা ৰাতি (৫) লৈ ক্ৰম অনুসৰি টেপ কৰক।' },
    categoryLabel: { en: 'Sequence Activity', hi: 'क्रम गतिविधि', as: 'ক্ৰম কাৰ্যকলাপ' },
    ageRange: AGE_4_6,
  },
  {
    id: 'act-life-cycle-butterfly',
    centre: 'science-gk',
    categories: ['science', 'puzzles'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🦋',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    contentKind: 'activity',
    title: { en: 'Butterfly Life Cycle Builder', hi: 'तितली जीवन चक्र चरण', as: 'পখিলাৰ জীৱন-চক্ৰ নিৰ্মাণ' },
    shortDesc: { en: 'Put the 4 magical stages in order: Tiny Egg → Hungry Caterpillar → Chrysalis → Butterfly!', hi: 'अंडा → इल्ली → कोया → रंगीन तितली — चारों चरण सही क्रम में सजाएँ।', as: 'কণী → পলু → লেটা → পখিলা — চাৰিটা স্তৰ শুদ্ধ ক্ৰমত সজাওক।' },
    instruction: { en: 'Tap the 4 nature cards from Stage 1 to Stage 4 to grow a fluttering butterfly!', hi: 'चरण 1 से चरण 4 तक सही क्रम में टैप कर तितली का जीवन चक्र बनाएँ।', as: 'স্তৰ ১ৰ পৰা স্তৰ ৪লৈ ক্ৰম অনুসৰি টেপ কৰক।' },
    categoryLabel: { en: 'Science Sequence', hi: 'विज्ञान क्रम', as: 'বিজ্ঞান ক্ৰম' },
    ageRange: AGE_5_8,
  },
  {
    id: 'act-life-cycle-plant',
    centre: 'science-gk',
    categories: ['science', 'puzzles'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🌻',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    contentKind: 'activity',
    title: { en: 'How a Seed Becomes a Tree', hi: 'बीज से पेड़ बनने की यात्रा', as: 'গুটিৰ পৰা গছ হোৱাৰ যাত্ৰা' },
    shortDesc: { en: 'Sequence Seed → Water & Sun → Little Sprout → Leafy Sapling → Blooming Tree!', hi: 'बीज → पानी व धूप → नन्हा अंकुर → पौधा → फलदार पेड़ क्रम में लगाएँ।', as: 'গুটি → পানী ও ৰ’দ → গজালি → পুলি → ফুল ফুলা গছ ক্ৰমত সজাওক।' },
    instruction: { en: 'Tap the 5 plant-growth steps in order from planting a seed to blooming flowers!', hi: 'बीज बोने से फूल खिलने तक सभी 5 चरण क्रम से टैप करें।', as: 'গুটি ৰোৱাৰ পৰা ফুল ফুলালৈ ৫টা স্তৰ ক্ৰমত সজাওক।' },
    categoryLabel: { en: 'Science Sequence', hi: 'विज्ञान क्रम', as: 'বিজ্ঞান ক্ৰম' },
    ageRange: AGE_5_8,
  },
  {
    id: 'act-water-saving',
    centre: 'science-gk',
    categories: ['science', 'general-knowledge'],
    ages: ['4-5', '6-7', '8'],
    emoji: '💧',
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    contentKind: 'activity',
    title: { en: 'Water Hero Eco Habits', hi: 'जल रक्षक अच्छी आदतें', as: 'পানী ৰক্ষাৰ সু-অভ্যাস' },
    shortDesc: { en: 'Practise smart water-saving choices at home, garden & school to become a Water Hero!', hi: 'घर और बगीचे में पानी बचाने के सही फैसले चुनकर जल रक्षक बनें।', as: 'ঘৰত আৰু বাগিচাত পানী সঞ্চয়ৰ শুদ্ধ সিদ্ধান্ত লৈ জল-ৰক্ষক হওক।' },
    instruction: { en: 'Read each home scenario and tap the choice that saves precious clean water!', hi: 'हर स्थिति पढ़ें और पानी बचाने वाला सही विकल्प चुनें।', as: 'প্ৰতিটো দৃশ্য পঢ়ি পানী বচোৱা শুদ্ধ উপায়টো বাছনি কৰক।' },
    categoryLabel: { en: 'Eco Activity', hi: 'पर्यावरण गतिविधि', as: 'পৰিৱেশ কাৰ্যকলাপ' },
    ageRange: AGE_5_8,
  },
  {
    id: 'act-recycle-sort',
    centre: 'science-gk',
    categories: ['science'],
    ages: ['6-7', '8'],
    emoji: '♻️',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    contentKind: 'activity',
    title: { en: 'Green Earth: Compost vs Recycle', hi: 'हरा भारत: गीला और सूखा कचरा', as: 'সেউজ ধৰিত্ৰী: পচনশীল আৰু পুনৰব্যৱহাৰ' },
    shortDesc: { en: 'Learn which items belong in the Green Compost bin (peels, leaves) vs Blue Recycle bin (paper, bottles)!', hi: 'हरे (गीले/खाद) और नीले (सूखे/रीसाइकिल) डिब्बे में सही चीज़ें डालना सीखें।', as: 'সেউজীয়া (পচনশীল) আৰু নীলা (পুনৰব্যৱহাৰ) ডাবাত শুদ্ধ বস্তু পেলাবলৈ শিকক।' },
    instruction: { en: 'Help keep Earth clean! Tap Green Compost Bin or Blue Recycle Bin for each item!', hi: 'धरती को स्वच्छ रखें! हर वस्तु के लिए हरा या नीला डिब्बा चुनें।', as: 'প্ৰতিটো বস্তুৰ বাবে সেউজীয়া পচনশীল নে নীলা পুনৰব্যৱহাৰ ডাবা হ’ব বাছনি কৰক।' },
    categoryLabel: { en: 'Eco Activity', hi: 'पर्यावरण गतिविधि', as: 'পৰিৱেশ কাৰ্যকলাপ' },
    ageRange: AGE_6_8,
  },
  {
    id: 'act-home-safety',
    centre: 'science-gk',
    categories: ['general-knowledge'],
    ages: ['4-5', '6-7'],
    emoji: '🛡️',
    pastelBg: 'bg-[#FFE4E6]',
    borderClass: 'border-rose-200',
    contentKind: 'activity',
    title: { en: 'Safe vs Unsafe at Home', hi: 'घर पर सुरक्षा अभ्यास', as: 'ঘৰত সুৰক্ষিত আচৰণ' },
    shortDesc: { en: 'Learn gentle safety rules around hot stoves, electric switches, wet floors & stairs.', hi: 'गर्म तवे, बिजली के स्विच, गीले फ़र्श और सीढ़ियों पर सुरक्षित रहना सीखें।', as: 'গৰম চুলা, বিদ্যুৎ চুইচ, তিতা মজিয়া আৰু চিৰিত সুৰক্ষিত থাকিবলৈ শিকক।' },
    instruction: { en: 'Read each everyday home moment and pick the SAFE choice!', hi: 'हर स्थिति पढ़ें और सुरक्षित विकल्प पर टैप करें।', as: 'প্ৰতিটো ঘৰুৱা পৰিস্থিতি পঢ়ি সুৰক্ষিত উত্তৰটো বাছনি কৰক।' },
    categoryLabel: { en: 'Safety Activity', hi: 'सुरक्षा गतिविधि', as: 'সুৰক্ষা কাৰ্যকলাপ' },
    ageRange: AGE_4_7,
  },
  {
    id: 'act-action-verbs',
    centre: 'language-centre',
    categories: ['english', 'hindi', 'assamese'],
    ages: ['4-5', '6-7'],
    emoji: '🏃',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    contentKind: 'activity',
    title: { en: 'Action Words (Verbs) Move & Tap', hi: 'क्रिया शब्द (Action Words) अभ्यास', as: 'ক্ৰিয়া শব্দ (Action Words) অনুশীলন' },
    shortDesc: { en: 'Act out & tap Jump, Clap, Read, Sing, Swim & Paint across English, Hindi & Assamese!', hi: 'कूदना, ताली बजाना, पढ़ना, गाना, तैरना और चित्र बनाना — तीनों भाषाओं में सीखें।', as: 'জঁপিওৱা, হাততালি দিয়া, পঢ়া, গান গোৱা, সাঁতোৰা আৰু অঁকা — তিনিওটা ভাষাত শিকক।' },
    instruction: { en: 'Tap each action card to hear the verb aloud, try acting it out, then take the mini check!', hi: 'हर क्रिया कार्ड पर टैप कर शब्द सुनें और अभिनय करके सीखें।', as: 'প্ৰতিটো ক্ৰিয়া কাৰ্ডত টেপ কৰি শুনি অভিনয় কৰক।' },
    categoryLabel: { en: 'Language Activity', hi: 'भाषा गतिविधि', as: 'ভাষা কাৰ্যকলাপ' },
    ageRange: AGE_4_7,
  },
  {
    id: 'act-prepositions-play',
    centre: 'visual-learning',
    categories: ['english', 'shapes-patterns'],
    ages: ['4-5', '6-7'],
    emoji: '🐰',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    contentKind: 'activity',
    title: { en: 'Where Is Bunny? (In, On, Under)', hi: 'खरगोश कहाँ है? (अंदर, ऊपर, नीचे)', as: 'খৰগোচ ক’ত আছে? (ভিতৰত, ওপৰত, তলত)' },
    shortDesc: { en: 'Visual picture scenes showing Little Bunny IN, ON, UNDER, NEXT TO, ABOVE & BEHIND a basket!', hi: 'चित्रों में देखें कि नन्हा खरगोश टोकरी के अंदर, ऊपर, नीचे या पास है।', as: 'ছবিত চাওক সৰু খৰগোচ পাচিটোৰ ভিতৰত, ওপৰত, তলত নে কাষত আছে।' },
    instruction: { en: 'Look at Little Bunny and the picnic basket, then tap the matching position word!', hi: 'खरगोश की स्थिति देखें और सही स्थान शब्द चुनें।', as: 'খৰগোচৰ অৱস্থান চাই সঠিক স্থান-শব্দটো বাছনি কৰক।' },
    categoryLabel: { en: 'Visual Grammar', hi: 'दृश्य व्याकरण', as: 'দৃশ্য ব্যাকৰণ' },
    ageRange: AGE_4_7,
  },

  // ================= 8 TRILINGUAL LANGUAGE, NUMBER & CREATIVE STUDIO ACTIVITIES =================
  {
    id: 'act-hindi-numbers',
    centre: 'language-centre',
    categories: ['hindi', 'mathematics'],
    ages: ['4-5', '6-7', '8'],
    emoji: '१०',
    pastelBg: 'bg-[#FFEDD5]',
    borderClass: 'border-orange-200',
    contentKind: 'activity',
    title: { en: 'Hindi Numbers 1–20 (एक से बीस)', hi: 'हिन्दी गिनती १ से २० (एक से बीस)', as: 'হিন্দী সংখ্যা ১–২০ (एक से बीस)' },
    shortDesc: { en: 'Tap Devanagari numerals १ to २० to hear Hindi counting aloud + take a fun number check!', hi: 'देवनागरी अंक १ से २० पर टैप कर सही हिंदी उच्चारण सुनें और अभ्यास करें।', as: 'দেৱনাগৰী সংখ্যা ১ৰ পৰা ২০লৈ টেপ কৰি হিন্দী গণনা শুনক আৰু শিকক।' },
    instruction: { en: 'Tap any Hindi numeral (१–२०) to hear it spoken aloud, then try the quick recognition quiz!', hi: 'किसी भी हिंदी संख्या (१–२०) पर टैप कर आवाज़ सुनें और पहचान अभ्यास करें।', as: 'যিকোনো হিন্দী সংখ্যাত টেপ কৰি উচ্চাৰণ শুনক।' },
    categoryLabel: { en: 'Hindi Activity', hi: 'हिन्दी गतिविधि', as: 'হিন্দী কাৰ্যকলাপ' },
    ageRange: AGE_4_8,
  },
  {
    id: 'act-assamese-numbers',
    centre: 'language-centre',
    categories: ['assamese', 'mathematics'],
    ages: ['4-5', '6-7', '8'],
    emoji: '১০',
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    contentKind: 'activity',
    title: { en: 'Assamese Numbers 1–20 (একৰ পৰা বিশ)', hi: 'असमिया गिनती ১ से २० (একৰ পৰা বিশ)', as: 'অসমীয়া সংখ্যা ১–২০ (একৰ পৰা বিশ)' },
    shortDesc: { en: 'Tap Assamese numerals ১ to ২০ to hear এক, দুই, তিনি… বিশ aloud + practise matching numerals!', hi: 'असमिया अंक ১ से २० पर टैप कर उच्चारण सुनें और संख्या पहचानें।', as: 'অসমীয়া সংখ্যা ১ৰ পৰা ২০লৈ টেপ কৰি এক, দুই, তিনি… বিশ শুনক আৰু অভ্যাস কৰক।' },
    instruction: { en: 'Tap any Assamese numeral (১–২০) to listen and practise reading Assamese numbers!', hi: 'किसी भी असमिया अंक पर टैप कर सुनें और अभ्यास करें।', as: 'প্ৰতিটো অসমীয়া সংখ্যাত টেপ কৰি উচ্চাৰণ শুনক আৰু চিনাক্ত কৰক।' },
    categoryLabel: { en: 'Assamese Activity', hi: 'असमिया गतिविधि', as: 'অসমীয়া কাৰ্যকলাপ' },
    ageRange: AGE_4_8,
  },
  {
    id: 'act-hindi-two-letter-words',
    centre: 'language-centre',
    categories: ['hindi'],
    ages: ['4-5', '6-7'],
    emoji: '🏠',
    pastelBg: 'bg-[#FFE4E6]',
    borderClass: 'border-rose-200',
    contentKind: 'activity',
    title: { en: 'Hindi Two-Letter Words (दो अक्षर)', hi: 'हिन्दी दो अक्षर के शब्द जोड़ो', as: 'হিন্দী দুই আখৰৰ শব্দ গঠন' },
    shortDesc: { en: 'Blend two Hindi letters together: घ + र = घर, फ + ल = फल, न + ल = नल, ज + ल = जल, ब + स = बस!', hi: 'दो अक्षर मिलाकर आसान हिंदी शब्द पढ़ें और बनाएँ (घ + र = घर, फ + ल = फल)।', as: 'দুটা হিন্দী আখৰ যোগ কৰি সহজ শব্দ পঢ়ক আৰু গঢ়ক (घ + र = घर)।' },
    instruction: { en: 'Tap the two letters to blend them into a complete Hindi word with picture and audio!', hi: 'दो अक्षरों को जोड़कर सही हिंदी शब्द चुनें और सुनें।', as: 'দুটা আখৰ লগ লগাই শুদ্ধ হিন্দী শব্দটো বাছনি কৰক।' },
    categoryLabel: { en: 'Hindi Reading', hi: 'हिन्दी पठन', as: 'হিন্দী পাঠ' },
    ageRange: AGE_4_7,
  },
  {
    id: 'act-assamese-two-letter-words',
    centre: 'language-centre',
    categories: ['assamese'],
    ages: ['4-5', '6-7'],
    emoji: '🌿',
    pastelBg: 'bg-[#CCFBF1]',
    borderClass: 'border-teal-200',
    contentKind: 'activity',
    title: { en: 'Assamese Two-Letter Words (দুই আখৰ)', hi: 'असमिया दो अक्षर के शब्द (দুই আখৰ)', as: 'অসমীয়া দুই আখৰৰ শব্দ গঠন' },
    shortDesc: { en: 'Join two Assamese letters: ঘ + ৰ = ঘৰ, ফ + ল = ফল, জ + ল = জল, ব + ন = বন, ক + ল = কল!', hi: 'दो असमिया अक्षर मिलाकर शब्द बनाएँ (ঘ + ৰ = ঘৰ, ফ + ল = ফল)।', as: 'দুটা অসমীয়া আখৰ যোগ কৰি শব্দ বনাওক (ঘ + ৰ = ঘৰ, ফ + ল = ফল, ব + ন = বন)।' },
    instruction: { en: 'Combine the two Assamese letters and tap the matching picture word!', hi: 'दोनों असमिया अक्षर जोड़ें और सही चित्र शब्द चुनें।', as: 'দুয়োটা অসমীয়া আখৰ লগ লগাই শুদ্ধ শব্দটো বাছনি কৰক।' },
    categoryLabel: { en: 'Assamese Reading', hi: 'असमिया पठन', as: 'অসমীয়া পাঠ' },
    ageRange: AGE_4_7,
  },
  {
    id: 'act-english-sight-words',
    centre: 'language-centre',
    categories: ['english'],
    ages: ['4-5', '6-7'],
    emoji: '✨',
    pastelBg: 'bg-[#EDE9FE]',
    borderClass: 'border-violet-200',
    contentKind: 'activity',
    title: { en: 'English Sight Words Flash Lab', hi: 'अंग्रेज़ी साइट वर्ड्स फ़्लैश लैब', as: 'ইংৰাজী চাইট ৱৰ্ডছ ফ্লেছ লেব' },
    shortDesc: { en: 'Master high-frequency reading words (THE, AND, YOU, PLAY, LOOK, COME) with spoken sentences!', hi: 'रोज़ पढ़े जाने वाले अंग्रेज़ी शब्द (THE, AND, PLAY, LOOK) ऑडियो वाक्यों के साथ सीखें।', as: 'সঘনাই ব্যৱহৃত ইংৰাজী শব্দ (THE, AND, PLAY, LOOK) বাক্য আৰু উচ্চাৰণ সহ শিকক।' },
    instruction: { en: 'Tap each sight word card to hear the word and a friendly sentence, then complete the word spotter!', hi: 'हर शब्द कार्ड पर टैप कर सुनें, फिर सही शब्द पहचानें।', as: 'প্ৰতিটো শব্দত টেপ কৰি উচ্চাৰণ আৰু বাক্য শুনক।' },
    categoryLabel: { en: 'Reading Activity', hi: 'पठन गतिविधि', as: 'পাঠ কাৰ্যকলাপ' },
    ageRange: AGE_4_7,
  },
  {
    id: 'act-trilingual-greetings',
    centre: 'language-centre',
    categories: ['english', 'hindi', 'assamese'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🙏',
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    contentKind: 'activity',
    title: { en: 'Greetings in EN, HI & AS', hi: 'अंग्रेज़ी, हिंदी व असमिया में अभिवादन', as: 'ইংৰাজী, হিন্দী আৰু অসমীয়াত সম্ভাষণ' },
    shortDesc: { en: 'Say Hello / नमस्ते / নমস্কাৰ, Good Morning, Thank You, Welcome & Friend in all 3 languages!', hi: 'नमस्ते, सुप्रभात, धन्यवाद, मित्र और स्वागत तीनों भाषाओं में बोलना सीखें।', as: 'নমস্কাৰ, সুপ্ৰভাত, ধন্যবাদ, বন্ধু আৰু স্বাগতম — তিনিওটা ভাষাত শিকক।' },
    instruction: { en: 'Tap any greeting card to listen in English, Hindi, or Assamese and practise warm phrases!', hi: 'किसी भी अभिवादन कार्ड पर टैप कर तीनों भाषाओं में सुनें।', as: 'যিকোনো সম্ভাষণ কাৰ্ডত টেপ কৰি তিনিওটা ভাষাত শুনক।' },
    categoryLabel: { en: 'Trilingual Activity', hi: 'त्रिभाषी गतिविधि', as: 'ত্ৰিভাষিক কাৰ্যকলাপ' },
    ageRange: AGE_4_8,
  },
  {
    id: 'act-color-mixing-lab',
    centre: 'drawing-studio',
    categories: ['drawing', 'shapes-patterns'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🎨',
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    contentKind: 'activity',
    title: { en: 'Magic Paint Colour Mixer', hi: 'जादुई रंग मिश्रण लैब', as: 'যাদুকৰী ৰং মিহলোৱা লেব' },
    shortDesc: { en: 'Pour two primary paints into the studio bowl to discover Orange, Green, Purple, Pink & Sky Blue!', hi: 'दो रंगों को कटोरे में मिलाकर नारंगी, हरा, बैंगनी और गुलाबी नया रंग बनाएँ।', as: 'দুটা ৰং মিহলাই কমলা, সেউজীয়া, বেঙুনীয়া আৰু গুলপীয়া নতুন ৰং বনাওক।' },
    instruction: { en: 'Tap two paint bottles to pour them into the mixing bowl and discover every magic colour recipe!', hi: 'दो रंगों की बोतलों पर टैप कर नया रंग बनाएँ और सभी 5 रंग खोजें।', as: 'দুটা ৰঙৰ বটলত টেপ কৰি বাটিত মিহলাই নতুন ৰং আৱিষ্কাৰ কৰক।' },
    categoryLabel: { en: 'Art Lab', hi: 'कला प्रयोगशाला', as: 'কলা পৰীক্ষাগাৰ' },
    ageRange: AGE_4_8,
  },
  {
    id: 'act-rhythm-xylophone',
    centre: 'drawing-studio',
    categories: ['drawing', 'brain-games'],
    ages: ['4-5', '6-7', '8'],
    emoji: '🎵',
    pastelBg: 'bg-[#FEF9C3]',
    borderClass: 'border-yellow-200',
    contentKind: 'activity',
    title: { en: 'Rainbow Xylophone & Melodies', hi: 'इंद्रधनुष ज़ाइलोफ़ोन और धुनें', as: 'ৰামধেনু জাইল’ফোন আৰু সুৰ' },
    shortDesc: { en: 'Play an 8-key rainbow xylophone freely or follow glowing note guides for 3 classic kid tunes!', hi: '8 सुरों वाला रंगीन ज़ाइलोफ़ोन बजाएँ और 3 प्यारी बाल-धुनें सीखें।', as: '৮টা সুৰৰ ৰঙীন জাইল’ফোন বজাওক আৰু ৩টা শিশু-সুৰ অনুশীলন কৰক।' },
    instruction: { en: 'Tap the glowing rainbow bars freely or pick a Guided Song to follow the twinkling notes!', hi: 'रंगीन सुर पट्टियों पर टैप करें या गाइडेड धुन चुनकर साथ बजाएँ।', as: 'ৰঙীন সুৰ-দণ্ডত টেপ কৰক বা এটা গীত বাছনি কৰি সুৰ বজাওক।' },
    categoryLabel: { en: 'Music Studio', hi: 'संगीत स्टूडियो', as: 'সংগীত ষ্টুডিঅ’' },
    ageRange: AGE_4_8,
  },
];

// =========================================================================
// DISCOVERY BOARDS DATA (12 + 2 = 14 BOARDS including Action Verbs & Greetings)
// =========================================================================
export type DiscoveryBoardId =
  | 'act-wild-animals'
  | 'act-farm-animals'
  | 'act-sea-creatures'
  | 'act-indian-birds'
  | 'act-flowers-garden'
  | 'act-musical-instruments'
  | 'act-indian-festivals'
  | 'act-community-places'
  | 'act-kitchen-foods'
  | 'act-clothes-seasons'
  | 'act-sports-play'
  | 'act-earth-landforms'
  | 'act-action-verbs'
  | 'act-trilingual-greetings';

export interface DiscoveryCard {
  id: string;
  emoji: string;
  name: LocalizedText;
  fact: LocalizedText;
  toneHz?: number;
}

export const DISCOVERY_BOARDS: Record<DiscoveryBoardId, DiscoveryCard[]> = {
  'act-wild-animals': [
    { id: 'tiger', emoji: '🐯', name: { en: 'Tiger', hi: 'बाघ', as: 'বাঘ' }, fact: { en: 'India’s national animal with unique orange and black stripes.', hi: 'भारत का राष्ट्रीय पशु — हर बाघ की धारियाँ अनोखी होती हैं।', as: 'ভাৰতৰ ৰাষ্ট্ৰীয় পশু, ইয়াৰ গাত ধুনীয়া পটি থাকে।' } },
    { id: 'rhino', emoji: '🦏', name: { en: 'One-Horned Rhino', hi: 'एक सींग वाला गैंडा', as: 'এশিঙীয়া গঁড়' }, fact: { en: 'Assam’s Kaziranga National Park is famous worldwide for one-horned rhinos!', hi: 'असम का काज़ीरंगा उद्यान एक सींग वाले गैंडे के लिए प्रसिद्ध है।', as: 'অসমৰ কাজিৰঙা ৰাষ্ট্ৰীয় উদ্যান এশিঙীয়া গঁড়ৰ বাবে বিশ্ববিখ্যাত!' } },
    { id: 'elephant', emoji: '🐘', name: { en: 'Elephant', hi: 'हाथी', as: 'হাতী' }, fact: { en: 'The largest land animal; uses its long trunk like a gentle hand!', hi: 'ज़मीन का सबसे बड़ा जानवर, अपनी सूँड़ से पानी और फल उठाता है।', as: 'স্থলভাগৰ আটাইতকৈ ডাঙৰ প্ৰাণী; শুঁড়েৰে পানী আৰু খাদ্য ধৰে।' } },
    { id: 'giraffe', emoji: '🦒', name: { en: 'Giraffe', hi: 'जिराफ़', as: 'জিৰাফ' }, fact: { en: 'Tallest land animal; its long neck reaches juicy treetop leaves.', hi: 'सबसे लंबा जानवर, ऊँचे पेड़ों की पत्तियाँ आसानी से खा लेता है।', as: 'আটাইতকৈ ওখ প্ৰাণী, ওখ গছৰ কোমল পাত সহজে খায়।' } },
    { id: 'panda', emoji: '🐼', name: { en: 'Giant Panda', hi: 'पांडा', as: 'পাণ্ডা' }, fact: { en: 'Fluffy black-and-white bear that loves munching crunchy bamboo!', hi: 'काला-सफ़ेद प्यारा भालू जिसे बाँस खाना बहुत पसंद है।', as: 'ক’লা-বগা মৰমলগা ভালুক যিয়ে বাঁহ খাবলৈ বৰ ভাল পায়।' } },
    { id: 'zebra', emoji: '🦓', name: { en: 'Zebra', hi: 'ज़ेबरा', as: 'জেব্ৰা' }, fact: { en: 'Lives in herds on sunny grasslands with dazzling stripes.', hi: 'घास के मैदानों में झुंड में रहने वाला धारीदार जानवर।', as: 'ঘাঁহনি পথাৰত জাক পাতি থকা পটি থকা প্ৰাণী।' } },
  ],
  'act-farm-animals': [
    { id: 'cow', emoji: '🐄', name: { en: 'Cow', hi: 'गाय', as: 'গৰু' }, fact: { en: 'Gives us fresh healthy milk for curd, paneer, and kheer.', hi: 'हमें पौष्टिक दूध देती है जिससे दही और पनीर बनता है।', as: 'আমাক পুষ্টিকৰ গাখীৰ দিয়ে।' } },
    { id: 'sheep', emoji: '🐑', name: { en: 'Sheep', hi: 'भेड़', as: 'ভেড়া' }, fact: { en: 'Grows soft fluffy wool that keeps us warm in winter sweaters!', hi: 'इसकी मुलायम ऊन से सर्दियों के गर्म स्वेटर बनते हैं।', as: 'ইয়াৰ নোমেৰে শীতকালিৰ গৰম ছুৱেটাৰ বনোৱা হয়।' } },
    { id: 'horse', emoji: '🐎', name: { en: 'Horse', hi: 'घोड़ा', as: 'ঘোঁৰা' }, fact: { en: 'Strong, swift runner that loves grazing on green grass.', hi: 'ताकतवर और तेज़ दौड़ने वाला दोस्त जो हरी घास खाता है।', as: 'শক্তিশালী আৰু বৰ বেগেৰে দৌৰিব পৰা প্ৰাণী।' } },
    { id: 'goat', emoji: '🐐', name: { en: 'Goat', hi: 'बकरी', as: 'ছাগলী' }, fact: { en: 'Playful climber that nibbles leaves and gives nutritious milk.', hi: 'चंचल जानवर जो पत्तियाँ खाता है और पौष्टिक दूध देता है।', as: 'পাত খাবলৈ ভালপোৱা চঞ্চল পোহনীয়া প্ৰাণী।' } },
    { id: 'duck', emoji: '🦆', name: { en: 'Duck', hi: 'बत्तख', as: 'হাঁহ' }, fact: { en: 'Has webbed feet that work like paddles in farm ponds!', hi: 'इसके जालीदार पैर पानी में तैरने में मदद करते हैं।', as: 'পানীত সাঁতুৰিব পৰা হাঁহ আমাৰ বাৰীৰ পুখুৰীত থাকে।' } },
    { id: 'hen', emoji: '🐔', name: { en: 'Hen', hi: 'मुर्गी', as: 'কুকুৰা' }, fact: { en: 'Lays eggs and keeps her tiny yellow chicks warm under her wings.', hi: 'अंडे देती है और अपने नन्हे चूज़ों को पंखों में सुरक्षित रखती है।', as: 'কণী পাৰে আৰু পোৱালিবোৰক পাখিৰ তলত মৰমেৰে ৰাখে।' } },
  ],
  'act-sea-creatures': [
    { id: 'dolphin', emoji: '🐬', name: { en: 'Dolphin', hi: 'डॉल्फ़िन', as: 'ডলফিন (শিহু)' }, fact: { en: 'Playful, smart swimmer! River dolphins (Xihu) also live in Assam’s Brahmaputra!', hi: 'बुद्धिमान और मिलनसार जीव; नदी डॉल्फ़िन ब्रह्मपुत्र में भी पाई जाती है।', as: 'বুদ্ধিমান জলচৰ জীৱ; অসমৰ ব্ৰহ্মপুত্ৰত নদী-ডলফিন (শিহু) পোৱা যায়!' } },
    { id: 'octopus', emoji: '🐙', name: { en: 'Octopus', hi: 'ऑक्टोपस', as: 'অক্টোপাছ' }, fact: { en: 'Has 8 clever arms and can change colour to hide near rocks!', hi: 'इसके 8 हाथ होते हैं और यह रंग बदलकर छिप सकता है।', as: 'ইয়াৰ ৮খন হাত আছে আৰু ৰং সলাব পাৰে।' } },
    { id: 'whale', emoji: '🐳', name: { en: 'Blue Whale', hi: 'व्हेल', as: 'তিমি মাছ' }, fact: { en: 'The biggest animal on Earth — breathes air through a blowhole!', hi: 'पृथ्वी का सबसे बड़ा जीव, जो समुद्र की सतह पर आकर साँस लेता है।', as: 'পৃথিৱীৰ আটাইতকৈ বৃহৎ প্ৰাণী।' } },
    { id: 'turtle', emoji: '🐢', name: { en: 'Sea Turtle', hi: 'समुद्री कछुआ', as: 'সাগৰীয় কাছ' }, fact: { en: 'Carries a strong shell and glides calmly across warm seas.', hi: 'मज़बूत कवच वाला शांत तैराक जो लंबी समुद्री यात्राएँ करता है।', as: 'টান খোলা থকা শান্ত সাগৰীয় সাঁতোৰবিদ।' } },
    { id: 'crab', emoji: '🦀', name: { en: 'Crab', hi: 'केकड़ा', as: 'কেঁকোৰা' }, fact: { en: 'Walks sideways across sandy beaches with two gentle pincers!', hi: 'समुद्री रेत पर तिरछा चलता है और इसके दो चिमटे होते हैं।', as: 'বালিত বেঁকাকৈ খোজ কাঢ়ে।' } },
    { id: 'starfish', emoji: '⭐', name: { en: 'Sea Star', hi: 'स्टारफ़िश', as: 'তৰামাছ' }, fact: { en: 'Shaped like a twinkling star resting on colourful coral reefs.', hi: 'पाँच भुजाओं वाले तारे जैसा दिखने वाला समुद्री जीव।', as: 'পাঁচটা বাহু থকা তৰাৰ দৰে সাগৰীয় জীৱ।' } },
  ],
  'act-indian-birds': [
    { id: 'peacock', emoji: '🦚', name: { en: 'Peacock', hi: 'मोर', as: 'ময়ূৰ' }, fact: { en: 'India’s national bird; spreads shimmering blue-green feathers when rain clouds gather!', hi: 'भारत का राष्ट्रीय पक्षी, बादल देख सुंदर पंख फैलाकर नाचता है।', as: 'ভাৰতৰ ৰাষ্ট্ৰীয় চৰাই; বৰষুণৰ বতৰত পাখি মেলি নাচে!' } },
    { id: 'parrot', emoji: '🦜', name: { en: 'Green Parrot', hi: 'तोता', as: 'ভাটৌ চৰাই' }, fact: { en: 'Bright green feathers, red beak, and loves crunchy guavas and chillies!', hi: 'हरे पंख, लाल चोंच और मीठे अमरूद खाने का शौकीन।', as: 'সেউজীয়া পাখি আৰু ৰঙা ঠোঁট; মধুৰি খাবলৈ বৰ ভাল পায়।' } },
    { id: 'owl', emoji: '🦉', name: { en: 'Owl', hi: 'उल्लू', as: 'ফেঁচা' }, fact: { en: 'Has big round eyes that see clearly in the dark and flies silently!', hi: 'बड़ी गोल आँखों से रात में साफ़ देख सकता है और चुपचाप उड़ता है।', as: 'ডাঙৰ চকুৰে ৰাতি স্পষ্ট দেখে আৰু নিঃশব্দে উৰে।' } },
    { id: 'flamingo', emoji: '🦩', name: { en: 'Flamingo', hi: 'राजहंस (फ़्लेमिंगो)', as: 'ফ্লেমিংগো' }, fact: { en: 'Tall pink wading bird that often balances gracefully on one leg!', hi: 'लंबी टाँगों वाला गुलाबी पक्षी जो अक्सर एक पैर पर खड़ा होता है।', as: 'ওখ গুলপীয়া চৰাই যি প্ৰায়ে এটা ভৰিত থিয় হৈ থাকে।' } },
    { id: 'swan', emoji: '🦢', name: { en: 'Swan', hi: 'हंस', as: 'ৰাজহাঁহ' }, fact: { en: 'Glides gracefully across calm blue lakes with snow-white feathers.', hi: 'सफ़ेद पंखों वाला सुंदर पक्षी जो झील में शांत तैरता है।', as: 'বগা পাখিৰে পুখুৰীত ধুনীয়াকৈ সাঁতুৰি ফুৰে।' } },
    { id: 'eagle', emoji: '🦅', name: { en: 'Eagle', hi: 'गरुड़', as: 'ঈগল' }, fact: { en: 'Soars high above mountains with super-sharp eyesight!', hi: 'ऊँचे आसमान में उड़ने वाला तेज़ दृष्टि वाला पक्षी।', as: 'বৰ চোকা দৃষ্টিৰে ওখ আকাশত উৰি ফুৰে।' } },
  ],
  'act-flowers-garden': [
    { id: 'lotus', emoji: '🪷', name: { en: 'Lotus', hi: 'कमल', as: 'পদুম ফুল' }, fact: { en: 'India’s national flower; blooms cleanly above calm pond water!', hi: 'भारत का राष्ट्रीय फूल, तालाब के पानी पर खिलता है।', as: 'ভাৰতৰ ৰাষ্ট্ৰীয় ফুল, পুখুৰীৰ পানীত ধুনীয়াকৈ ফুলে।' } },
    { id: 'kopou', emoji: '🌺', name: { en: 'Kopou Orchid', hi: 'कोपौ ऑर्किड', as: 'কপৌফুল' }, fact: { en: 'Assam’s beloved state flower that blooms every spring during Rongali Bihu!', hi: 'असम का राज्य पुष्प जो वसंत और बिहू में खिलता है।', as: 'অসমৰ ৰাজ্যিক ফুল; ব’হাগ বিহুত গছত ধুনীয়াকৈ ফুলে!' } },
    { id: 'sunflower', emoji: '🌻', name: { en: 'Sunflower', hi: 'सूरजमुखी', as: 'সূৰ্যমুখী' }, fact: { en: 'Bright yellow petals that turn to follow the warm morning sun!', hi: 'पीला चमकीला फूल जो सूरज की दिशा में घूमता है।', as: 'হালধীয়া পাহিৰ ফুল যি বেলিৰ ফালে মুখ কৰি থাকে।' } },
    { id: 'rose', emoji: '🌹', name: { en: 'Rose', hi: 'गुलाब', as: 'গোলাপ' }, fact: { en: 'Soft velvety petals with a sweet, gentle fragrance.', hi: 'मखमली पंखुड़ियों और मधुर खुशबू वाला प्यारा फूल।', as: 'কোমল পাহি আৰু মিঠা সুগন্ধিযুক্ত ফুল।' } },
    { id: 'tulip', emoji: '🌷', name: { en: 'Tulip', hi: 'ट्यूलिप', as: 'টিউলিপ' }, fact: { en: 'Cup-shaped spring flower that grows in rainbow colours!', hi: 'कप के आकार का रंग-बिरंगा वसंत फूल।', as: 'কাপৰ আকৃতিৰ ৰঙীন বসন্তৰ ফুল।' } },
    { id: 'daisy', emoji: '🌼', name: { en: 'Marigold / Daisy', hi: 'गेंदा / गुलबहार', as: 'নাৰ্জী / ডেইজী' }, fact: { en: 'Cheerful sunny blossoms used in festive garlands!', hi: 'त्योहारों की मालाओं में सजे सुनहरे फूल।', as: 'উৎসৱৰ মালা গাঁথিবলৈ ব্যৱহাৰ হোৱা উজ্জ্বল ফুল।' } },
  ],
  'act-musical-instruments': [
    { id: 'drum', emoji: '🥁', name: { en: 'Dhol / Drum', hi: 'ढोल', as: 'ঢোল' }, fact: { en: 'Played with cheerful rhythmic beats during Bihu and celebrations!', hi: 'त्योहारों और बिहू नृत्य में ऊर्जावान ताल देता है।', as: 'বিহু আৰু আনন্দৰ উৎসৱত ঢোলৰ চেওত নাচ হয়!' }, toneHz: 220 },
    { id: 'flute', emoji: '🪈', name: { en: 'Bamboo Flute', hi: 'बाँसुरी', as: 'বাঁহী' }, fact: { en: 'Made from bamboo; gentle breath creates sweet melodies.', hi: 'बाँस से बनी मधुर वाद्य, फूँक से मीठी धुन निकलती है।', as: 'বাঁহেৰে তৈয়াৰী; ফুঁ দি মিঠা সুৰ তোলা হয়।' }, toneHz: 587 },
    { id: 'guitar', emoji: '🎸', name: { en: 'Guitar', hi: 'गिटार', as: 'গীটাৰ' }, fact: { en: 'Strumming its 6 strings makes bright musical chords!', hi: 'इसके 6 तारों को छेड़ने से सुंदर संगीत बजता है।', as: 'ইয়াৰ ৬ডাল তাঁৰ বজাই মিঠা সুৰ তোলা হয়।' }, toneHz: 330 },
    { id: 'piano', emoji: '🎹', name: { en: 'Piano', hi: 'पियानो', as: 'পিয়ানো' }, fact: { en: 'White and black keys play low deep notes and high sparkling notes.', hi: 'सफ़ेद और काली कुंजियों से सुंदर धुनें बजती हैं।', as: 'বগা আৰু ক’লা চাবিবোৰ টিপি সুৰ বজোৱা হয়।' }, toneHz: 523 },
    { id: 'violin', emoji: '🎻', name: { en: 'Violin', hi: 'वायलिन', as: 'ভায়লিন' }, fact: { en: 'A wooden bow glides across strings to sing like a songbird!', hi: 'धनुष जैसी छड़ी को तारों पर चलाकर मधुर स्वर निकलता है।', as: 'তাঁৰৰ ওপৰত ছড়ি চলাই মধুৰ সুৰ তোলা হয়।' }, toneHz: 659 },
    { id: 'trumpet', emoji: '🎺', name: { en: 'Trumpet', hi: 'तुरही (ट्रम्पेट)', as: 'ট্ৰাম্পেট' }, fact: { en: 'Shining brass horn that announces joyful parades!', hi: 'चमकदार पीतल का वाद्य जो उत्सव की शुरुआत करता है।', as: 'উজ্জ্বল পিতলৰ বাদ্যযন্ত্ৰ।' }, toneHz: 440 },
  ],
  'act-indian-festivals': [
    { id: 'bihu', emoji: '🌸', name: { en: 'Rongali Bihu', hi: 'रोंगाली बिहू', as: 'ৰঙালী বিহু' }, fact: { en: 'Assam’s joyful spring New Year celebrated with Bihu dance, dhol, kopou flowers & pitha!', hi: 'असम का वसंत नववर्ष — ढोल, बिहू नृत्य और स्वादिष्ट पीठा के साथ।', as: 'অসমৰ বাপতি-সাহোন বসন্ত উৎসৱ — ঢোল, পেঁপা, কপৌফুল আৰু পিঠা-পনাৰ আনন্দ!' } },
    { id: 'diwali', emoji: '🪔', name: { en: 'Diwali', hi: 'दीपावली', as: 'দেৱালী' }, fact: { en: 'Festival of Lights where families light clay diyas, draw rangoli, and share sweets.', hi: 'रोशनी का पर्व — मिट्टी के दीये, रंगोली और मिठाइयों का उत्सव।', as: 'পোহৰৰ উৎসৱ — মাটিৰ চাকি জ্বলাই আনন্দ কৰা হয়।' } },
    { id: 'holi', emoji: '🎨', name: { en: 'Holi / Doul', hi: 'होली', as: 'ফাকুৱা (দৌল)' }, fact: { en: 'Festival of spring colours celebrating friendship, songs, and happiness!', hi: 'रंगों और मित्रता का आनंदमय वसंत त्योहार।', as: 'ৰং, গীত আৰু মৰম-চেনেহৰ বসন্ত উৎসৱ।' } },
    { id: 'eid', emoji: '🌙', name: { en: 'Eid', hi: 'ईद', as: 'ঈদ' }, fact: { en: 'Welcomed by sighting the crescent moon, warm hugs, sharing, and sweet sewaiyan!', hi: 'नए चाँद के साथ प्रेम, भाईचारे और मीठी सेवइयों का त्योहार।', as: 'নতুন জোন দেখি মৰম-ভালপোৱা আৰু মিঠা খাদ্য ভগাই লোৱা উৎসৱ।' } },
    { id: 'christmas', emoji: '🎄', name: { en: 'Christmas', hi: 'क्रिसमस', as: 'বৰদিন' }, fact: { en: 'December celebration of kindness, carols, twinkling stars, and joyful giving!', hi: 'दिसंबर में प्रेम, तारों और उपहारों का आनंदमय पर्व।', as: 'ডিচেম্বৰ মাহত গীত, তৰা আৰু মৰমেৰে পালন কৰা উৎসৱ।' } },
    { id: 'harvest', emoji: '🌾', name: { en: 'Harvest / Magh Bihu', hi: 'मकर संक्रांति / पोंगल', as: 'ভোগালী বিহু / পংগল' }, fact: { en: 'Thanking nature and farmers for golden winter harvests with warm feasts!', hi: 'नई फ़सल और किसानों के सम्मान का उत्सव।', as: 'নতুন শস্যৰ বাবে প্ৰকৃতি আৰু কৃষকক ধন্যবাদ জনোৱা ভোগালী উৎসৱ।' } },
  ],
  'act-community-places': [
    { id: 'school', emoji: '🏫', name: { en: 'School', hi: 'स्कूल (विद्यालय)', as: 'বিদ্যালয়' }, fact: { en: 'Where children learn, paint, read storybooks, and make friends!', hi: 'जहाँ बच्चे पढ़ते हैं, खेलते हैं और अच्छे दोस्त बनाते हैं।', as: 'য’ত শিশুৱে পঢ়ে, খেলে আৰু নতুন বন্ধু পাতে।' } },
    { id: 'library', emoji: '📚', name: { en: 'Library', hi: 'पुस्तकालय', as: 'পুথিভঁৰাল' }, fact: { en: 'A quiet treasure room filled with picture books and exciting stories.', hi: 'किताबों और कहानियों से भरा शांत खज़ाना घर।', as: 'সাধু কিতাপ আৰু জ্ঞানৰ ভঁৰাল থকা শান্ত ঠাই।' } },
    { id: 'hospital', emoji: '🏥', name: { en: 'Hospital', hi: 'अस्पताल', as: 'চিকিৎসালয়' }, fact: { en: 'Where caring doctors and nurses help people heal and stay healthy.', hi: 'जहाँ डॉक्टर और नर्स बीमार लोगों का इलाज करते हैं।', as: 'য’ত ডাক্তৰ আৰু নাৰ্ছে ৰোগীক সুস্থ কৰি তোলে।' } },
    { id: 'post', emoji: '📮', name: { en: 'Post Office', hi: 'डाकघर', as: 'ডাকঘৰ' }, fact: { en: 'Sends greeting cards, letters, and parcels to loved ones far away!', hi: 'चिट्ठियाँ और पार्सल दूर रहने वाले अपनों तक पहुँचाता है।', as: 'দূৰত থকা আপোনজনলৈ চিঠি আৰু পাৰ্চেল পঠিয়ায়।' } },
    { id: 'park', emoji: '🌳', name: { en: 'Public Park', hi: 'पार्क (बगीचा)', as: 'উদ্যান' }, fact: { en: 'Green lawn with swings, slides, shady trees, and fresh breeze!', hi: 'झूले, फिसलपट्टी और हरे पेड़ों से भरा खेलने का स्थान।', as: 'দোলনা, গছ-গছনি আৰু মুকলি বতাহ থকা খেলাৰ ঠাই।' } },
    { id: 'market', emoji: '🛒', name: { en: 'Fresh Market', hi: 'बाज़ार', as: 'বজাৰ' }, fact: { en: 'Where families buy colourful fruits, vegetables, and daily groceries.', hi: 'जहाँ से ताज़े फल, सब्ज़ियाँ और ज़रूरी सामान लाते हैं।', as: 'য’ৰ পৰা পৰিয়ালে সতেজ ফল-মূল আৰু শাক-পাচলি কিনে।' } },
  ],
  'act-kitchen-foods': [
    { id: 'rice', emoji: '🍚', name: { en: 'Rice', hi: 'चावल', as: 'ভাত' }, fact: { en: 'Soft energy grain grown in lush green paddy fields!', hi: 'हरे धान के खेतों से मिलने वाला ऊर्जा से भरपूर अनाज।', as: 'সেউজীয়া ধাননি পথাৰৰ পৰা পোৱা শক্তিদায়ক খাদ্য।' } },
    { id: 'dal', emoji: '🍲', name: { en: 'Lentil Dal', hi: 'दाल', as: 'দালি' }, fact: { en: 'Packed with plant protein that helps muscles grow strong!', hi: 'प्रोटीन से भरपूर जो शरीर और मांसपेशियों को मज़बूत बनाती है।', as: 'প্ৰ’টিনেৰে ভৰপূৰ যি শিশুৰ শৰীৰ সবল কৰে।' } },
    { id: 'milk', emoji: '🥛', name: { en: 'Milk', hi: 'दूध', as: 'গাখীৰ' }, fact: { en: 'Rich in calcium for strong teeth and tall growing bones!', hi: 'कैल्शियम से भरपूर — दाँतों और हड्डियों को मज़बूत बनाता है।', as: 'কেলচিয়ামযুক্ত — দাঁত আৰু হাড় শক্তিশালী কৰে।' } },
    { id: 'roti', emoji: '🫓', name: { en: 'Whole-Wheat Roti', hi: 'रोटी', as: 'ৰুটি' }, fact: { en: 'Warm flatbread that gives steady energy for school and play.', hi: 'गर्म गेहूँ की रोटी पढ़ाई और खेल के लिए ऊर्जा देती है।', as: 'আটাৰ গৰম ৰুটিয়ে গোটেই দিন শক্তি যোগায়।' } },
    { id: 'banana', emoji: '🍌', name: { en: 'Banana', hi: 'केला', as: 'কল' }, fact: { en: 'Nature’s quick snack wrapped in its own yellow peel!', hi: 'तुरंत ताकत देने वाला मीठा और पौष्टिक फल।', as: 'তৎক্ষণাৎ শক্তি দিয়া মিঠা আৰু পুষ্টিকৰ ফল।' } },
    { id: 'greens', emoji: '🥬', name: { en: 'Leafy Greens', hi: 'हरी पत्तेदार सब्ज़ी', as: 'সেউজীয়া শাক' }, fact: { en: 'Spinach and greens keep our eyes bright and immunity strong!', hi: 'पालक व हरी सब्ज़ियाँ आँखों और सेहत की रक्षा करती हैं।', as: 'পালেং আৰু শাকে চকু উজ্জ্বল আৰু শৰীৰ সুস্থ ৰাখে।' } },
  ],
  'act-clothes-seasons': [
    { id: 'tshirt', emoji: '👕', name: { en: 'Cotton T-Shirt', hi: 'सूती टी-शर्ट', as: 'কপাহী চোলা' }, fact: { en: 'Light and airy — keeps us cool during hot summer days!', hi: 'हल्का सूती कपड़ा जो गर्मी में शरीर को ठंडा रखता है।', as: 'পাতল কপাহী কাপোৰ গ্ৰীষ্মকালত বৰ আৰামদায়ক।' } },
    { id: 'sweater', emoji: '🧥', name: { en: 'Woollen Sweater', hi: 'ऊनी स्वेटर', as: 'উলৰ ছুৱেটাৰ' }, fact: { en: 'Cosy warm knitwear for chilly winter mornings and nights.', hi: 'सर्दियों की ठंडी हवा से बचाने वाला गर्म स्वेटर।', as: 'শীতকালৰ ঠাণ্ডাৰ পৰা ৰক্ষা কৰা গৰম কাপোৰ।' } },
    { id: 'raincoat', emoji: '☔', name: { en: 'Raincoat & Umbrella', hi: 'रेनकोट और छाता', as: 'ৰেইনকোট আৰু ছাতি' }, fact: { en: 'Waterproof shield that keeps our school uniform dry in monsoon rain!', hi: 'बरसात में भीगने से बचाने वाला वाटरप्रूफ कवच।', as: 'বৰষুণৰ বতৰত তিতি যোৱাৰ পৰা বচাই ৰাখে।' } },
    { id: 'hat', emoji: '👒', name: { en: 'Sun Hat', hi: 'धूप की टोपी', as: 'ৰ’দৰ টুপী' }, fact: { en: 'Shades our eyes and face during sunny outdoor picnics.', hi: 'तेज़ धूप में सिर और आँखों को छाया देती है।', as: 'ৰ’দত ফুৰিবলৈ গ’লে মূৰ আৰু চকুত ছাঁ দিয়ে।' } },
    { id: 'scarf', emoji: '🧣', name: { en: 'Warm Scarf', hi: 'गर्म मफलर', as: 'গৰম মাফলাৰ' }, fact: { en: 'Wraps gently around our neck when winter breezes blow!', hi: 'ठंडी हवा में गले को गर्म और आरामदायक रखता है।', as: 'ঠাণ্ডা বতাহত ডিঙি গৰম কৰি ৰাখে।' } },
    { id: 'boots', emoji: '🥾', name: { en: 'Rain Boots', hi: 'बरसाती जूते', as: 'বৰষুণৰ জোতা' }, fact: { en: 'Protects little feet when stepping near muddy puddles!', hi: 'बारिश में पैरों को सूखा और साफ़ रखते हैं।', as: 'বৰষুণৰ বোকা-পানীত ভৰি শুকান কৰি ৰাখে।' } },
  ],
  'act-sports-play': [
    { id: 'cricket', emoji: '🏏', name: { en: 'Cricket', hi: 'क्रिकेट', as: 'ক্ৰিকেট' }, fact: { en: 'Exciting bat-and-ball team sport loved across every neighbourhood!', hi: 'बल्ले और गेंद का लोकप्रिय टीम खेल।', as: 'বেট আৰু বলেৰে খেলা অতি জনপ্ৰিয় দলীয় খেল।' } },
    { id: 'football', emoji: '⚽', name: { en: 'Football', hi: 'फ़ुटबॉल', as: 'ফুটবল' }, fact: { en: 'Fast running game where players pass with their feet to score goals!', hi: 'पैरों से गेंद पास करके गोल करने का ऊर्जावान खेल।', as: 'ভৰিৰে বল খেলি গ’ল দিয়া আনন্দদায়ক খেল।' } },
    { id: 'badminton', emoji: '🏸', name: { en: 'Badminton', hi: 'बैडमिंटन', as: 'বেডমিন্টন' }, fact: { en: 'Quick feathered shuttlecock rallies that sharpen hand-eye focus!', hi: 'रैकेट और शटलकॉक का चुस्त और मज़ेदार खेल।', as: 'ৰেকেট আৰু কক্‌খেল — চকু আৰু হাতৰ ক্ষিপ্ৰতা বঢ়ায়।' } },
    { id: 'cycling', emoji: '🚲', name: { en: 'Cycling', hi: 'साइकिल चलाना', as: 'চাইকেল চলোৱা' }, fact: { en: 'Builds balance, strong legs, and eco-friendly adventure — always wear a helmet!', hi: 'संतुलन और पैरों की ताकत बढ़ाती है — हमेशा हेलमेट पहनें!', as: 'ভাৰসাম্য আৰু ভৰিৰ শক্তি বঢ়ায় — সদায় হেলমেট পিন্ধিব!' } },
    { id: 'swimming', emoji: '🏊', name: { en: 'Swimming', hi: 'तैराकी', as: 'সাঁতোৰ' }, fact: { en: 'Cool full-body exercise always practised safely with an adult.', hi: 'बड़ों की देखरेख में किया जाने वाला संपूर्ण व्यायाम।', as: 'ডাঙৰৰ তত্ত্বাৱধানত কৰা শৰীৰৰ উত্তম ব্যায়াম।' } },
    { id: 'skipping', emoji: '🤸', name: { en: 'Jump Rope', hi: 'रस्सी कूद', as: 'ৰছী জাঁপ' }, fact: { en: 'Bouncy rhythmic hopping that makes hearts happy and strong!', hi: 'लय के साथ कूदना दिल और शरीर को मज़बूत बनाता है।', as: 'ছন্দ মিলাই জঁপিওৱা — শৰীৰ সতেজ আৰু চঞ্চল ৰাখে।' } },
  ],
  'act-earth-landforms': [
    { id: 'mountain', emoji: '🏔️', name: { en: 'Mountain', hi: 'पर्वत (पहाड़)', as: 'পাহাৰ-পৰ্বত' }, fact: { en: 'Tall rocky peaks reaching into the clouds, sometimes capped with snow!', hi: 'बादलों को छूती ऊँची चोटियाँ, जिन पर कई बार बर्फ़ जमी होती है।', as: 'ডাৱৰ চুই থকা ওখ শৃংগ, বহু পৰ্বতত বৰফ থাকে।' } },
    { id: 'river', emoji: '🏞️', name: { en: 'River', hi: 'नदी', as: 'নদী' }, fact: { en: 'Flowing fresh water like the mighty Brahmaputra & Ganga nourishing valleys!', hi: 'बहता मीठा पानी जो खेतों और शहरों को जीवन देता है।', as: 'ব্ৰহ্মপুত্ৰ আৰু গংগাৰ দৰে বোৱঁতী নদীয়ে আমাক জীৱন দিয়ে!' } },
    { id: 'valley', emoji: '🌄', name: { en: 'Valley', hi: 'घाटी', as: 'উপত্যকা' }, fact: { en: 'Lush green low land nestled gently between two hills or mountains.', hi: 'दो पहाड़ों के बीच की हरी-भरी सुंदर भूमि।', as: 'দুখন পাহাৰৰ মাজৰ সেউজীয়া সমতল ভূমি।' } },
    { id: 'desert', emoji: '🏜️', name: { en: 'Desert', hi: 'रेगिस्तान', as: 'মৰুভূমি' }, fact: { en: 'Dry, sandy land with warm sun, cacti, and sturdy camels!', hi: 'रेतीला सूखा इलाका जहाँ ऊँट और कैक्टस पाए जाते हैं।', as: 'বালিময় শুকান অঞ্চল য’ত উট আৰু কেকটাছ থাকে।' } },
    { id: 'island', emoji: '🏝️', name: { en: 'Island', hi: 'द्वीप', as: 'দ্বীপ' }, fact: { en: 'Land surrounded by water on all sides — Majuli in Assam is a famous river island!', hi: 'चारों ओर पानी से घिरी भूमि — असम का माजुली प्रसिद्ध नदी द्वीप है!', as: 'চাৰিওফালে পানীৰে আগুৰা ভূমি — অসমৰ মাজুলী বিশ্বখ্যাত নদী দ্বীপ!' } },
    { id: 'forest', emoji: '🌲', name: { en: 'Forest', hi: 'जंगल (वन)', as: 'অৰণ্য' }, fact: { en: 'Thick home of towering trees, songbirds, deer, and fresh oxygen!', hi: 'घने पेड़ों, पक्षियों और शुद्ध हवा का प्राकृतिक घर।', as: 'ডাঙৰ গছ, চৰাই-চিৰিকটি আৰু বিশুদ্ধ বতাহৰ ঘৰ।' } },
  ],
  'act-action-verbs': [
    { id: 'jump', emoji: '🦘', name: { en: 'Jump', hi: 'कूदना', as: 'জঁপিওৱা' }, fact: { en: 'Spring up off the floor like a happy kangaroo — can you jump 3 times?', hi: 'कंगारू की तरह उछलें — क्या आप 3 बार कूद सकते हैं?', as: 'কাংগাৰুৰ দৰে ৩ বাৰ জঁপিয়াই চাওকচোন!' } },
    { id: 'clap', emoji: '👏', name: { en: 'Clap', hi: 'ताली बजाना', as: 'হাততালি দিয়া' }, fact: { en: 'Bring both hands together to cheer for a friend!', hi: 'दोनों हाथ मिलाकर खुशी से ताली बजाएँ।', as: 'দুয়োখন হাত মিলাই আনন্দেৰে হাততালি দিয়ক!' } },
    { id: 'read', emoji: '📖', name: { en: 'Read', hi: 'पढ़ना', as: 'পঢ়া' }, fact: { en: 'Open a colourful storybook and travel to new adventures!', hi: 'रंगीन किताब खोलकर नई कहानियों की सैर करें।', as: 'ৰঙীন সাধু কিতাপ পঢ়ি নতুন জগত চিনক।' } },
    { id: 'sing', emoji: '🎤', name: { en: 'Sing', hi: 'गाना', as: 'গান গোৱা' }, fact: { en: 'Hum a joyful melody aloud with a big smile!', hi: 'मुस्कुराते हुए कोई प्यारा गीत गुनगुनाएँ।', as: 'হাঁহি মুখেৰে এটা ধুনীয়া গীত গুণগুণাওক!' } },
    { id: 'swim', emoji: '🏊', name: { en: 'Swim', hi: 'तैरना', as: 'সাঁতোৰা' }, fact: { en: 'Move arms and kick feet smoothly like a playful fish!', hi: 'मछली की तरह पानी में हाथ-पैर चलाना।', as: 'মাছৰ দৰে পানীত সাঁতুৰি যোৱা।' } },
    { id: 'paint', emoji: '🖌️', name: { en: 'Paint', hi: 'चित्र बनाना', as: 'ছবি অঁকা' }, fact: { en: 'Swirl bright colours on paper to share your imagination!', hi: 'रंगों और ब्रश से अपनी कल्पना कागज़ पर सजाएँ।', as: 'ৰং-তুলিকাৰে কাগজত কল্পনাৰ ছবি আঁকক।' } },
  ],
  'act-trilingual-greetings': [
    { id: 'hello', emoji: '🙏', name: { en: 'Hello · नमस्ते · নমস্কাৰ', hi: 'नमस्ते · Hello · নমস্কাৰ', as: 'নমস্কাৰ · Hello · नमस्ते' }, fact: { en: 'A warm, respectful greeting shared with smiles across India and Assam!', hi: 'भारत और असम में मुस्कुराहट के साथ किया जाने वाला विनम्र अभिवादन।', as: 'হাঁহি মুখেৰে জনোৱা মৰম আৰু সন্মানৰ সম্ভাষণ!' } },
    { id: 'morning', emoji: '🌅', name: { en: 'Good Morning · सुप्रभात · সুপ্ৰভাত', hi: 'सुप्रभात · Good Morning · সুপ্ৰভাত', as: 'সুপ্ৰভাত · Good Morning · सुप्रभात' }, fact: { en: 'Said cheerfully when the sun rises to begin a fresh new day!', hi: 'सुबह सूरज निकलने पर प्यार से बोला जाने वाला अभिवादन।', as: 'পুৱা বেলি ওলালে সকলোকে জনোৱা শুভেচ্ছা।' } },
    { id: 'thanks', emoji: '💐', name: { en: 'Thank You · धन्यवाद · ধন্যবাদ', hi: 'धन्यवाद · Thank You · ধন্যবাদ', as: 'ধন্যবাদ · Thank You · धन्यवाद' }, fact: { en: 'A magical way to show gratitude whenever someone helps you!', hi: 'जब कोई आपकी मदद करे तो आभार जताने का प्यारा तरीका।', as: 'কোনোবাই সহায় কৰিলে কৃতজ্ঞতা জনোৱাৰ সুন্দৰ শব্দ।' } },
    { id: 'welcome', emoji: '🏡', name: { en: 'Welcome · स्वागत है · স্বাগতম', hi: 'स्वागत है · Welcome · স্বাগতম', as: 'স্বাগতম · Welcome · स्वागत है' }, fact: { en: 'How we warmly invite guests and friends into our home!', hi: 'घर आए मेहमानों और दोस्तों का स्नेहभरा स्वागत।', as: 'ঘৰলৈ অহা আলহী আৰু বন্ধুক আদৰণি জনোৱা শব্দ।' } },
    { id: 'friend', emoji: '🤝', name: { en: 'Friend · मित्र · বন্ধু', hi: 'मित्र · Friend · বন্ধু', as: 'বন্ধু · Friend · मित्र' }, fact: { en: 'Someone kind who plays, shares, and learns together with you!', hi: 'जो आपके साथ खेलता, बाँटता और सीखता है।', as: 'যিজনে আপোনাৰ লগত খেলে, ভগাই লয় আৰু শিকে।' } },
    { id: 'bye', emoji: '👋', name: { en: 'See You Soon · फिर मिलेंगे · আকৌ লগ পাম', hi: 'फिर मिलेंगे · See You Soon · আকৌ লগ পাম', as: 'আকৌ লগ পাম · See You Soon · फिर मिलेंगे' }, fact: { en: 'A cheerful farewell wave when heading home after playtime!', hi: 'खेल खत्म होने पर मुस्कुराते हुए विदा लेने का प्यारा तरीका।', as: 'খেল শেষ হ’লে হাঁহি মুখে বিদায় লোৱাৰ মধুৰ কথা।' } },
  ],
};

// =========================================================================
// SEQUENCE BUILDER ACTIVITIES (3 ACTIVITIES: Routine, Butterfly, Plant)
// =========================================================================
export type SequenceActivityId =
  | 'act-daily-routine'
  | 'act-life-cycle-butterfly'
  | 'act-life-cycle-plant';

export interface SequenceStepItem {
  step: number;
  emoji: string;
  label: LocalizedText;
}

export const SEQUENCE_ACTIVITIES: Record<SequenceActivityId, SequenceStepItem[]> = {
  'act-daily-routine': [
    { step: 1, emoji: '🌅', label: { en: 'Wake Up Smiling', hi: 'सुबह मुस्कुराकर जागना', as: 'পুৱা হাঁহি সাৰ পোৱা' } },
    { step: 2, emoji: '🪥', label: { en: 'Brush Teeth & Wash', hi: 'ब्रश करना और नहाना', as: 'দাঁত মজা আৰু মুখ ধোৱা' } },
    { step: 3, emoji: '🥣', label: { en: 'Eat Healthy Breakfast', hi: 'पौष्टिक नाश्ता करना', as: 'পুষ্টিকৰ জলপান খোৱা' } },
    { step: 4, emoji: '🎒', label: { en: 'Learn, Read & Play', hi: 'पढ़ना और खेलना', as: 'পঢ়া-শুনা আৰু খেলা-ধূলা' } },
    { step: 5, emoji: '🌙', label: { en: 'Storybook & Sleep Early', hi: 'कहानी सुनकर समय पर सोना', as: 'সাধু শুনি সোনকালে শোৱা' } },
  ],
  'act-life-cycle-butterfly': [
    { step: 1, emoji: '🥚', label: { en: '1. Tiny Egg on a Leaf', hi: '1. पत्ते पर नन्हा अंडा', as: '১. পাতৰ ওপৰত সৰু কণী' } },
    { step: 2, emoji: '🐛', label: { en: '2. Hungry Caterpillar', hi: '2. पत्ते खाती इल्ली', as: '২. পাত খোৱা পলু' } },
    { step: 3, emoji: '🫛', label: { en: '3. Cosy Chrysalis (Pupa)', hi: '3. शांत कोया (प्यूपा)', as: '৩. লেটা (কোষ)' } },
    { step: 4, emoji: '🦋', label: { en: '4. Colourful Butterfly', hi: '4. सुंदर रंगीन तितली', as: '৪. ৰঙীন পখিলা' } },
  ],
  'act-life-cycle-plant': [
    { step: 1, emoji: '🌰', label: { en: '1. Plant a Tiny Seed', hi: '1. मिट्टी में बीज बोना', as: '১. মাটিত গুটি ৰোৱা' } },
    { step: 2, emoji: '💧', label: { en: '2. Give Water & Sunlight', hi: '2. पानी और धूप देना', as: '২. পানী আৰু ৰ’দ দিয়া' } },
    { step: 3, emoji: '🌱', label: { en: '3. Green Sprout Peeks Out', hi: '3. नन्हा अंकुर निकलना', as: '৩. সৰু গজালি ওলোৱা' } },
    { step: 4, emoji: '🪴', label: { en: '4. Leafy Growing Sapling', hi: '4. पत्तों वाला छोटा पौधा', as: '৪. পাত মেলা গছপুলি' } },
    { step: 5, emoji: '🌳', label: { en: '5. Tall Blooming Tree', hi: '5. फूल-फल वाला बड़ा पेड़', as: '৫. ফুল-ফল ধৰা ডাঙৰ গছ' } },
  ],
};

// =========================================================================
// SCENARIO CHOICE ACTIVITIES (5 ACTIVITIES: Manners, Water, Recycle, Safety, Prepositions)
// =========================================================================
export type ScenarioActivityId =
  | 'act-good-manners'
  | 'act-water-saving'
  | 'act-recycle-sort'
  | 'act-home-safety'
  | 'act-prepositions-play';

export interface ScenarioPrompt {
  emoji: string;
  scene: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  praise: LocalizedText;
}

export const SCENARIO_ACTIVITIES: Record<ScenarioActivityId, ScenarioPrompt[]> = {
  'act-good-manners': [
    {
      emoji: '🎁',
      scene: { en: 'Your friend shares their favourite crayon with you. What do you say?', hi: 'आपका दोस्त अपना पसंदीदा क्रेयॉन आपसे बाँटता है। आप क्या कहेंगे?', as: 'আপোনাৰ বন্ধুৱে নিজৰ ক্ৰেয়ন আপোনাক দিয়ে। আপুনি কি ক’ব?' },
      options: [
        { en: 'Thank you so much!', hi: 'बहुत-बहुत धन्यवाद!', as: 'বহুত ধন্যবাদ!' },
        { en: 'Give me more now.', hi: 'और दो अभी।', as: 'আৰু দিয়া এতিয়াই।' },
      ],
      correctIndex: 0,
      praise: { en: 'Saying "Thank you" makes everyone smile!', hi: '"धन्यवाद" कहने से सबका मन खुश हो जाता है!', as: '"ধন্যবাদ" ক’লে সকলোৱে বৰ ভাল পায়!' },
    },
    {
      emoji: '🧃',
      scene: { en: 'You would like a glass of water from Grandma. How do you ask?', hi: 'आपको दादी से एक गिलास पानी चाहिए। आप कैसे माँगेंगे?', as: 'আপোনাক আইতাৰ পৰা এগিলাচ পানী লাগে। কেনেকৈ খুজিব?' },
      options: [
        { en: 'May I have some water, please?', hi: 'दादी, कृपया थोड़ा पानी देंगी?', as: 'আইতা, অনুগ্ৰহ কৰি অলপ পানী দিবনে?' },
        { en: 'Bring water fast!', hi: 'जल्दी पानी लाओ!', as: 'সোনকালে পানী আনা!' },
      ],
      correctIndex: 0,
      praise: { en: '"Please" is a gentle magic word!', hi: '"कृपया" सबसे प्यारा जादुई शब्द है!', as: '"অনুগ্ৰহ কৰি" এটি অতি ভদ্ৰ শব্দ!' },
    },
    {
      emoji: '🧸',
      scene: { en: 'You accidentally bump into a classmate’s tower of blocks. What do you say?', hi: 'आपसे अनजाने में दोस्त के ब्लॉक गिर गए। आप क्या करेंगे?', as: 'ভুলবশতঃ বন্ধুৰ খেলনা ব্লক ভাঙি গ’ল। আপুনি কি ক’ব?' },
      options: [
        { en: 'I am sorry! Let me help rebuild it.', hi: 'माफ़ करना! चलो मैं फिर से बनाने में मदद करूँ।', as: 'ক্ষমা কৰিবা! মই আকৌ সাজি দিয়াত সহায় কৰোঁ।' },
        { en: 'Walk away quietly.', hi: 'चुपचाप वहाँ से चले जाना।', as: 'মনে মনে গুচি যোৱা।' },
      ],
      correctIndex: 0,
      praise: { en: 'Saying "Sorry" and helping shows real kindness!', hi: 'माफ़ी माँगना और मदद करना सच्चे दोस्त की पहचान है!', as: 'ক্ষমা বিচাৰি সহায় কৰাটোৱেই প্ৰকৃত ভদ্ৰতা!' },
    },
    {
      emoji: '🗣️',
      scene: { en: 'Two adults are speaking and you need to ask a quick question. What do you say?', hi: 'दो बड़े बात कर रहे हैं और आपको कुछ पूछना है। आप क्या कहेंगे?', as: 'দুজন ডাঙৰ মানুহে কথা পাতি আছে, আপুনি কিবা সুধিব বিচাৰে। কি ক’ব?' },
      options: [
        { en: 'Excuse me, may I ask something?', hi: 'क्षमा कीजिए, क्या मैं एक बात पूछूँ?', as: 'ক্ষমা কৰিব, মই এটা কথা সুধিব পাৰোঁনে?' },
        { en: 'Shout loudly over them.', hi: 'ज़ोर से बीच में चिल्लाना।', as: 'মাজতে ডাঙৰকৈ চিঞৰা।' },
      ],
      correctIndex: 0,
      praise: { en: '"Excuse me" is super polite and respectful!', hi: '"क्षमा कीजिए" बहुत ही सभ्य आदत है!', as: '"ক্ষমা কৰিব" বুলি কোৱাটো বৰ ভাল অভ্যাস!' },
    },
  ],
  'act-water-saving': [
    {
      emoji: '🪥',
      scene: { en: 'While brushing your teeth for 2 minutes, what should you do with the tap?', hi: '2 मिनट ब्रश करते समय नल का क्या करना चाहिए?', as: 'দাঁত মাজি থকা সময়ত পানীৰ টেপটো কি কৰা উচিত?' },
      options: [
        { en: 'Turn the tap OFF while brushing', hi: 'ब्रश करते समय नल बंद रखें', as: 'দাঁত মাজোঁতে টেপ বন্ধ ৰাখিব' },
        { en: 'Leave water running nonstop', hi: 'पानी लगातार बहने दें', as: 'পানী সদায় বৈ থাকিব দিব' },
      ],
      correctIndex: 0,
      praise: { en: 'Turning off the tap saves buckets of clean water every week!', hi: 'नल बंद रखने से हर हफ़्ते कई बाल्टी साफ़ पानी बचता है!', as: 'টেপ বন্ধ ৰাখিলে বহু বাল্টি বিশুদ্ধ পানী সঞ্চয় হয়!' },
    },
    {
      emoji: '🪴',
      scene: { en: 'You finished washing fresh vegetables in a bowl. What is a smart eco tip?', hi: 'सब्ज़ी धोने के बाद कटोरे के पानी का क्या कर सकते हैं?', as: 'পাচলি ধোৱা পানীখিনি কেনেকৈ সু-ব্যৱহাৰ কৰিব পাৰি?' },
      options: [
        { en: 'Use it to water potted garden plants!', hi: 'गमले के पौधों में डालें!', as: 'টাবৰ গছপুলিত ঢালি দিব পাৰি!' },
        { en: 'Pour it straight down the drain.', hi: 'सीधे नाली में बहा दें।', as: 'নলাত পেলাই দিব লাগে।' },
      ],
      correctIndex: 0,
      praise: { en: 'Plants love that reused water — zero waste!', hi: 'पौधों को यह पानी बहुत पसंद आता है!', as: 'গছপুলিবোৰে এই পানী পাই খুব সতেজ হয়!' },
    },
    {
      emoji: '🚰',
      scene: { en: 'You spot a tap dripping "drip, drip, drip" in the school washroom.', hi: 'स्कूल के वॉशरूम में एक नल टपकता हुआ दिखता है।', as: 'বিদ্যালয়ত এটা টেপৰ পৰা টোপ-টোপকৈ পানী পৰি আছে।' },
      options: [
        { en: 'Close it tightly or tell a teacher', hi: 'ठीक से बंद करें या शिक्षक को बताएँ', as: 'ভালদৰে বন্ধ কৰিব বা শিক্ষকক জনাব' },
        { en: 'Ignore the dripping tap', hi: 'अनदेखा कर आगे बढ़ जाएँ', as: 'মন নিদি গুচি যাব' },
      ],
      correctIndex: 0,
      praise: { en: 'Every drop counts — you are a true Water Hero!', hi: 'हर बूँद कीमती है — आप सच्चे जल रक्षक हैं!', as: 'প্ৰতিটো টোপাল মূল্যৱান — আপুনি প্ৰকৃত জল-ৰক্ষক!' },
    },
    {
      emoji: '🌧️',
      scene: { en: 'You have half a bottle of clean drinking water left after school.', hi: 'स्कूल के बाद आपकी बोतल में आधा साफ़ पानी बचा है।', as: 'স্কুলৰ পৰা আহোঁতে বটলত আধা বিশুদ্ধ পানী বাকী আছে।' },
      options: [
        { en: 'Drink it or pour into a plant pot', hi: 'पी लें या पौधे में डाल दें', as: 'খাই শেষ কৰিব বা গছত ঢালিব' },
        { en: 'Splash it on the road', hi: 'सड़क पर फेंक दें', as: 'ৰাস্তাত পেলাই দিব' },
      ],
      correctIndex: 0,
      praise: { en: 'Thoughtful eco-kids never waste clean water!', hi: 'समझदार बच्चे कभी साफ़ पानी बर्बाद नहीं करते!', as: 'বুদ্ধিমান শিশুৱে কেতিয়াও বিশুদ্ধ পানী নষ্ট নকৰে!' },
    },
  ],
  'act-recycle-sort': [
    {
      emoji: '🍌',
      scene: { en: 'Where does a Banana Peel belong?', hi: 'केले का छिलका किस डिब्बे में जाएगा?', as: 'কলৰ বাকলি কোনটো ডাবাত পেলাব লাগে?' },
      options: [
        { en: '🟢 Green Compost Bin (Wet Waste)', hi: '🟢 हरा खाद डिब्बा (गीला कचरा)', as: '🟢 সেউজীয়া পচনশীল ডাবা' },
        { en: '🔵 Blue Recycle Bin (Dry Waste)', hi: '🔵 नीला रीसाइकिल डिब्बा (सूखा कचरा)', as: '🔵 নীলা পুনৰব্যৱহাৰ ডাবা' },
      ],
      correctIndex: 0,
      praise: { en: 'Fruit peels turn into rich compost soil for plants!', hi: 'फलों के छिलकों से पौधों के लिए बढ़िया खाद बनती है!', as: 'ফলৰ বাকলিৰ পৰা গছৰ বাবে উত্তম সাৰ হয়!' },
    },
    {
      emoji: '📰',
      scene: { en: 'Where do old Newspapers & Cardboard Boxes belong?', hi: 'पुराने अख़बार और गत्ते के डिब्बे कहाँ जाएंगे?', as: 'পুৰণি বাতৰিকাকত আৰু কাৰ্ডব’ৰ্ড কোনটো ডাবাত যাব?' },
      options: [
        { en: '🟢 Green Compost Bin (Wet Waste)', hi: '🟢 हरा खाद डिब्बा', as: '🟢 সেউজীয়া পচনশীল ডাবা' },
        { en: '🔵 Blue Recycle Bin (Dry Waste)', hi: '🔵 नीला रीसाइकिल डिब्बा', as: '🔵 নীলা পুনৰব্যৱহাৰ ডাবা' },
      ],
      correctIndex: 1,
      praise: { en: 'Recycled paper saves tall forest trees!', hi: 'रीसाइकिल कागज़ जंगल के पेड़ों को बचाता है!', as: 'কাগজ পুনৰব্যৱহাৰ কৰিলে গছ-গছনি ৰক্ষা পৰে!' },
    },
    {
      emoji: '🍂',
      scene: { en: 'Where do fallen dry garden leaves & tea leaves belong?', hi: 'गिरी हुई पत्तियाँ और चायपत्ती किस डिब्बे में जाएंगी?', as: 'সৰা পাত আৰু চাহপাত কোনটো ডাবাত পেলাব?' },
      options: [
        { en: '🟢 Green Compost Bin (Wet Waste)', hi: '🟢 हरा खाद डिब्बा', as: '🟢 সেউজীয়া পচনশীল ডাবা' },
        { en: '🔵 Blue Recycle Bin (Dry Waste)', hi: '🔵 नीला रीसाइकिल डिब्बा', as: '🔵 নীলা পুনৰব্যৱহাৰ ডাবা' },
      ],
      correctIndex: 0,
      praise: { en: 'Garden leaves enrich compost naturally!', hi: 'पत्तियाँ प्राकृतिक खाद बनाती हैं!', as: 'গছৰ পাত প্ৰাকৃতিকভাৱে মাটিত মিলি সাৰ হয়!' },
    },
    {
      emoji: '🧴',
      scene: { en: 'Where does a clean empty Plastic Water Bottle belong?', hi: 'साफ़ खाली प्लास्टिक बोतल किस डिब्बे में जाएगी?', as: 'খালী প্লাষ্টিকৰ বটল কোনটো ডাবাত দিব লাগে?' },
      options: [
        { en: '🟢 Green Compost Bin (Wet Waste)', hi: '🟢 हरा खाद डिब्बा', as: '🟢 সেউজীয়া পচনশীল ডাবা' },
        { en: '🔵 Blue Recycle Bin (Dry Waste)', hi: '🔵 नीला रीसाइकिल डिब्बा', as: '🔵 নীলা পুনৰব্যৱহাৰ ডাবা' },
      ],
      correctIndex: 1,
      praise: { en: 'Great sorting! Dry plastic goes to the Blue Recycle Bin!', hi: 'बढ़िया! सूखा प्लास्टिक नीले डिब्बे में जाता है!', as: 'শুকান প্লাষ্টিক সদায় নীলা ডাবাত দিব লাগে!' },
    },
  ],
  'act-home-safety': [
    {
      emoji: '⚡',
      scene: { en: 'Your hands are wet after washing. Should you touch an electric light switch?', hi: 'हाथ गीले होने पर क्या बिजली का स्विच छूना चाहिए?', as: 'হাত তিতি থাকোঁতে বিদ্যুৎ চুইচ চুব লাগেনে?' },
      options: [
        { en: 'Dry hands with a towel FIRST', hi: 'पहले तौलिए से हाथ सुखाएँ', as: 'প্ৰথমে গামোচাৰে হাত মচি শুকুৱাব' },
        { en: 'Press the switch with wet fingers', hi: 'गीले हाथ से स्विच दबा दें', as: 'তিতা হাতেৰে চুইচ টিপিব' },
      ],
      correctIndex: 0,
      praise: { en: 'Always dry hands completely before touching switches!', hi: 'स्विच छूने से पहले हाथ हमेशा सूखे होने चाहिए!', as: 'চুইচ চোৱাৰ আগতে সদায় হাত শুকান কৰিব লাগে!' },
    },
    {
      emoji: '🍳',
      scene: { en: 'A hot pan is sizzling on the kitchen stove. What is the safe rule?', hi: 'रसोई के गैस पर गर्म कड़ाही रखी है। सुरक्षित नियम क्या है?', as: 'পাকঘৰৰ চুলাত গৰম কেৰাহী আছে। সুৰক্ষিত নিয়ম কি?' },
      options: [
        { en: 'Stay a safe step back and ask an adult', hi: 'दूर रहें और बड़ों की मदद लें', as: 'দূৰৈত থাকিব আৰু ডাঙৰৰ সহায় ল’ব' },
        { en: 'Reach over the hot stove to look', hi: 'गर्म चूल्हे के ऊपर झुककर देखें', as: 'গৰম চুলাৰ ওচৰলৈ হাত বঢ়াব' },
      ],
      correctIndex: 0,
      praise: { en: 'Smart safety habit! Hot stoves are for grown-ups.', hi: 'बहुत समझदारी! गर्म चूल्हे से दूर रहना सुरक्षित है।', as: 'বৰ ভাল অভ্যাস! গৰম চুলাৰ পৰা সদায় দূৰৈত থাকিব।' },
    },
    {
      emoji: '🪜',
      scene: { en: 'How should we walk up and down the stairs at home or school?', hi: 'घर या स्कूल की सीढ़ियों पर कैसे चलना चाहिए?', as: 'ঘৰ বা স্কুলৰ চিৰিত কেনেকৈ উঠা-নমা কৰিব লাগে?' },
      options: [
        { en: 'Walk calmly one step at a time holding the handrail', hi: 'रेलिंग पकड़कर आराम से एक-एक कदम चलें', as: 'ৰেইলিং ধৰি লাহে লাহে খোজ কাঢ়িব' },
        { en: 'Run and leap down 3 steps at once', hi: 'सीढ़ियों पर दौड़ना और कूदना', as: 'দৌৰি দৌৰি জঁপিয়াই নামিব' },
      ],
      correctIndex: 0,
      praise: { en: 'Walking calmly keeps every step safe!', hi: 'आराम से चलना हर कदम को सुरक्षित बनाता है!', as: 'লাহে লাহে খোজ কাঢ়িলে পৰি যোৱাৰ ভয় নাথাকে!' },
    },
    {
      emoji: '✂️',
      scene: { en: 'You need to cut paper for a school craft project.', hi: 'आपको क्राफ्ट के लिए कागज़ काटना है।', as: 'ক্ৰাফ্টৰ বাবে কাগজ কাটিব লাগে।' },
      options: [
        { en: 'Use child-safe blunt scissors sitting at a table with an adult', hi: 'बड़ों के साथ मेज़ पर बैठकर सुरक्षित कैंची का उपयोग करें', as: 'ডাঙৰৰ লগত টেবুলত বহি সুৰক্ষিত কেঁচী ব্যৱহাৰ কৰিব' },
        { en: 'Run around holding sharp scissors', hi: 'नुकीली कैंची लेकर दौड़ना', as: 'চোকা কেঁচী লৈ দৌৰি ফুৰিব' },
      ],
      correctIndex: 0,
      praise: { en: 'Sitting calmly with safety scissors is the best way to craft!', hi: 'मेज़ पर बैठकर सुरक्षित कैंची से क्राफ्ट करना सबसे अच्छा है!', as: 'টেবুলত বহি সুৰক্ষিত কেঁচী ব্যৱহাৰ কৰাটোৱেই শ্ৰেষ্ঠ উপায়!' },
    },
  ],
  'act-prepositions-play': [
    {
      emoji: '🐰⬆️🧺',
      scene: { en: 'Little Bunny jumped right onto the top of the basket! Bunny is ___ the basket.', hi: 'खरगोश टोकरी के ठीक ऊपर बैठा है! Bunny is ___ the basket.', as: 'খৰগোচ পাচিটোৰ ঠিক ওপৰত বহি আছে! Bunny is ___ the basket.' },
      options: [
        { en: 'ON (ऊपर / ওপৰত)', hi: 'ON (ऊपर)', as: 'ON (ওপৰত)' },
        { en: 'UNDER (नीचे / তলত)', hi: 'UNDER (नीचे)', as: 'UNDER (তলত)' },
        { en: 'IN (अंदर / ভিতৰত)', hi: 'IN (अंदर)', as: 'IN (ভিতৰত)' },
      ],
      correctIndex: 0,
      praise: { en: 'Yes! Bunny is sitting ON the basket!', hi: 'बिलकुल सही! खरगोश टोकरी के ऊपर (ON) है!', as: 'শুদ্ধ! খৰগোচ পাচিটোৰ ওপৰত (ON) আছে!' },
    },
    {
      emoji: '🧺⬇️🐰',
      scene: { en: 'Little Bunny is hiding beneath the sunny table! Bunny is ___ the table.', hi: 'खरगोश मेज़ के नीचे छिपा है! Bunny is ___ the table.', as: 'খৰগোচ টেবুলখনৰ তলত লুকাই আছে! Bunny is ___ the table.' },
      options: [
        { en: 'ON (ऊपर)', hi: 'ON (ऊपर)', as: 'ON (ওপৰত)' },
        { en: 'UNDER (नीचे)', hi: 'UNDER (नीचे)', as: 'UNDER (তলত)' },
        { en: 'ABOVE (बहुत ऊपर)', hi: 'ABOVE (ऊपर)', as: 'ABOVE (ওপৰত)' },
      ],
      correctIndex: 1,
      praise: { en: 'Spot on! Bunny is hiding UNDER the table!', hi: 'सही! खरगोश मेज़ के नीचे (UNDER) है!', as: 'বঢ়িয়া! খৰগোচ টেবুলৰ তলত (UNDER) আছে!' },
    },
    {
      emoji: '📦🐰',
      scene: { en: 'Little Bunny climbed straight inside the cosy box! Bunny is ___ the box.', hi: 'खरगोश डिब्बे के अंदर बैठ गया! Bunny is ___ the box.', as: 'খৰগোচ বাকচটোৰ ভিতৰত সোমাই আছে! Bunny is ___ the box.' },
      options: [
        { en: 'IN (अंदर)', hi: 'IN (अंदर)', as: 'IN (ভিতৰত)' },
        { en: 'NEXT TO (पास)', hi: 'NEXT TO (पास)', as: 'NEXT TO (কাষত)' },
        { en: 'UNDER (नीचे)', hi: 'UNDER (नीचे)', as: 'UNDER (তলত)' },
      ],
      correctIndex: 0,
      praise: { en: 'Awesome! Bunny is cosy IN the box!', hi: 'शानदार! खरगोश डिब्बे के अंदर (IN) है!', as: 'অতি সুন্দৰ! খৰগোচ বাকচৰ ভিতৰত (IN) আছে!' },
    },
    {
      emoji: '🐰🪑',
      scene: { en: 'Little Bunny is standing right beside the chair! Bunny is ___ the chair.', hi: 'खरगोश कुर्सी के ठीक बगल में खड़ा है! Bunny is ___ the chair.', as: 'খৰগোচ চকীখনৰ ঠিক কাষত থিয় হৈ আছে! Bunny is ___ the chair.' },
      options: [
        { en: 'UNDER (नीचे)', hi: 'UNDER (नीचे)', as: 'UNDER (তলত)' },
        { en: 'IN (अंदर)', hi: 'IN (अंदर)', as: 'IN (ভিতৰত)' },
        { en: 'NEXT TO (बगल में / কাষত)', hi: 'NEXT TO (बगल में)', as: 'NEXT TO (কাষত)' },
      ],
      correctIndex: 2,
      praise: { en: 'Brilliant! Bunny is right NEXT TO the chair!', hi: 'शाबाश! खरगोश कुर्सी के बगल में (NEXT TO) है!', as: 'বঢ়িয়া! খৰগোচ চকীৰ কাষত (NEXT TO) আছে!' },
    },
  ],
};

// =========================================================================
// FEELINGS & CALM BREATHING DATA
// =========================================================================
export const FEELINGS_LIST: { emoji: string; name: LocalizedText; tip: LocalizedText }[] = [
  { emoji: '😊', name: { en: 'Happy', hi: 'खुश', as: 'সুখী' }, tip: { en: 'Share your happy smile with someone today!', hi: 'अपनी प्यारी मुस्कान आज किसी दोस्त से बाँटें!', as: 'আজি আপোনাৰ মিঠা হাঁহি আনৰ লগত ভগাই লওক!' } },
  { emoji: '😌', name: { en: 'Calm', hi: 'शांत', as: 'শান্ত' }, tip: { en: 'Slow deep breaths help our mind feel calm like a lake.', hi: 'धीमी गहरी साँस मन को झील जैसा शांत बनाती है।', as: 'লাহে লাহে দীঘল উশাহ ল’লে মন শান্ত হয়।' } },
  { emoji: '🤩', name: { en: 'Proud', hi: 'गर्वित', as: 'গৌৰৱিত' }, tip: { en: 'Trying your best is always something to feel proud of!', hi: 'अच्छी कोशिश करने पर हमेशा गर्व महसूस करें!', as: 'ভালদৰে চেষ্টা কৰাৰ বাবে সদায় নিজক লৈ গৌৰৱ কৰিব!' } },
  { emoji: '🧐', name: { en: 'Curious', hi: 'जिज्ञासु', as: 'কৌতূহলী' }, tip: { en: 'Asking "Why?" and "How?" helps your brain grow!', hi: '"क्यों?" और "कैसे?" पूछने से ज्ञान बढ़ता है!', as: '"কিয়?" আৰু "কেনেকৈ?" সুধিলে জ্ঞান বাঢ়ে!' } },
  { emoji: '😢', name: { en: 'Sad', hi: 'उदास', as: 'দুখী' }, tip: { en: 'It is okay to feel sad — talking to a parent or getting a hug helps!', hi: 'उदास होना स्वाभाविक है — अपनों से बात करना और गले मिलना अच्छा लगता है।', as: 'মন বেয়া লাগিলে অভিভাৱকৰ লগত কথা পাতক, ভাল লাগিব।' } },
  { emoji: '😮', name: { en: 'Surprised', hi: 'हैरान', as: 'আচৰিত' }, tip: { en: 'New discoveries can surprise us in exciting ways!', hi: 'नई खोजें हमें मज़ेदार तरह से चौंकाती हैं!', as: 'নতুন আৱিষ্কাৰে আমাক আনন্দৰে আচৰিত কৰে!' } },
];

// =========================================================================
// HINDI & ASSAMESE NUMBERS 1–20
// =========================================================================
export interface RegionalNumberItem {
  value: number;
  numeral: string;
  word: string;
  pronunciation: string;
}

export const HINDI_NUMBERS_1_20: RegionalNumberItem[] = [
  { value: 1, numeral: '१', word: 'एक', pronunciation: 'Ek' },
  { value: 2, numeral: '२', word: 'दो', pronunciation: 'Do' },
  { value: 3, numeral: '३', word: 'तीन', pronunciation: 'Teen' },
  { value: 4, numeral: '४', word: 'चार', pronunciation: 'Chaar' },
  { value: 5, numeral: '५', word: 'पाँच', pronunciation: 'Paanch' },
  { value: 6, numeral: '६', word: 'छह', pronunciation: 'Chhah' },
  { value: 7, numeral: '७', word: 'सात', pronunciation: 'Saat' },
  { value: 8, numeral: '८', word: 'आठ', pronunciation: 'Aath' },
  { value: 9, numeral: '९', word: 'नौ', pronunciation: 'Nau' },
  { value: 10, numeral: '१०', word: 'दस', pronunciation: 'Das' },
  { value: 11, numeral: '११', word: 'ग्यारह', pronunciation: 'Gyaarah' },
  { value: 12, numeral: '१२', word: 'बारह', pronunciation: 'Baarah' },
  { value: 13, numeral: '१३', word: 'तेरह', pronunciation: 'Terah' },
  { value: 14, numeral: '१४', word: 'चौदह', pronunciation: 'Chaudah' },
  { value: 15, numeral: '१५', word: 'पंद्रह', pronunciation: 'Pandrah' },
  { value: 16, numeral: '१६', word: 'सोलह', pronunciation: 'Solah' },
  { value: 17, numeral: '१७', word: 'सत्रह', pronunciation: 'Satrah' },
  { value: 18, numeral: '१८', word: 'अठारह', pronunciation: 'Athaarah' },
  { value: 19, numeral: '१९', word: 'उन्नीस', pronunciation: 'Unnees' },
  { value: 20, numeral: '२०', word: 'बीस', pronunciation: 'Bees' },
];

export const ASSAMESE_NUMBERS_1_20: RegionalNumberItem[] = [
  { value: 1, numeral: '১', word: 'এক', pronunciation: 'Ek' },
  { value: 2, numeral: '২', word: 'দুই', pronunciation: 'Dui' },
  { value: 3, numeral: '৩', word: 'তিনি', pronunciation: 'Tini' },
  { value: 4, numeral: '৪', word: 'চাৰি', pronunciation: 'Sari' },
  { value: 5, numeral: '৫', word: 'পাঁচ', pronunciation: 'Paas' },
  { value: 6, numeral: '৬', word: 'ছয়', pronunciation: 'Soy' },
  { value: 7, numeral: '৭', word: 'সাত', pronunciation: 'Xaat' },
  { value: 8, numeral: '৮', word: 'আঠ', pronunciation: 'Aath' },
  { value: 9, numeral: '৯', word: 'ন', pronunciation: 'No' },
  { value: 10, numeral: '১০', word: 'দহ', pronunciation: 'Doh' },
  { value: 11, numeral: '১১', word: 'এঘাৰ', pronunciation: 'Egharo' },
  { value: 12, numeral: '১২', word: 'বাৰ', pronunciation: 'Baro' },
  { value: 13, numeral: '১৩', word: 'তেৰ', pronunciation: 'Tero' },
  { value: 14, numeral: '১৪', word: 'চৈধ্য', pronunciation: 'Soidhyo' },
  { value: 15, numeral: '১৫', word: 'পোন্ধৰ', pronunciation: 'Pondhoro' },
  { value: 16, numeral: '১৬', word: 'ষোল্ল', pronunciation: 'Xollo' },
  { value: 17, numeral: '১৭', word: 'সোতৰ', pronunciation: 'Xotoro' },
  { value: 18, numeral: '১৮', word: 'ওঠৰ', pronunciation: 'Othoro' },
  { value: 19, numeral: '১৯', word: 'ঊনৈছ', pronunciation: 'Unois' },
  { value: 20, numeral: '২০', word: 'বিশ', pronunciation: 'Bish' },
];

// =========================================================================
// TWO-LETTER WORD BLENDING (HINDI & ASSAMESE) + SIGHT WORDS
// =========================================================================
export interface TwoLetterWordItem {
  first: string;
  second: string;
  word: string;
  emoji: string;
  meaning: LocalizedText;
  distractors: string[];
}

export const HINDI_TWO_LETTER_WORDS: TwoLetterWordItem[] = [
  { first: 'घ', second: 'र', word: 'घर', emoji: '🏠', meaning: { en: 'House', hi: 'घर (House)', as: 'ঘৰ' }, distractors: ['फल', 'नल', 'बस'] },
  { first: 'फ', second: 'ल', word: 'फल', emoji: '🍎', meaning: { en: 'Fruit', hi: 'फल (Fruit)', as: 'ফল' }, distractors: ['घर', 'जल', 'कप'] },
  { first: 'न', second: 'ल', word: 'नल', emoji: '🚰', meaning: { en: 'Water Tap', hi: 'नल (Tap)', as: 'পানীৰ টেপ' }, distractors: ['बस', 'फल', 'जग'] },
  { first: 'ज', second: 'ल', word: 'जल', emoji: '💧', meaning: { en: 'Water', hi: 'जल (Water)', as: 'জল (পানী)' }, distractors: ['घर', 'नल', 'टब'] },
  { first: 'ब', second: 'स', word: 'बस', emoji: '🚌', meaning: { en: 'Bus', hi: 'बस (Bus)', as: 'বাছ' }, distractors: ['जग', 'फल', 'घर'] },
  { first: 'क', second: 'प', word: 'कप', emoji: '☕', meaning: { en: 'Cup', hi: 'कप (Cup)', as: 'কাপ' }, distractors: ['नल', 'जल', 'बस'] },
];

export const ASSAMESE_TWO_LETTER_WORDS: TwoLetterWordItem[] = [
  { first: 'ঘ', second: 'ৰ', word: 'ঘৰ', emoji: '🏠', meaning: { en: 'House', hi: 'घर', as: 'ঘৰ (House)' }, distractors: ['ফল', 'জল', 'বন'] },
  { first: 'ফ', second: 'ল', word: 'ফল', emoji: '🥭', meaning: { en: 'Fruit', hi: 'फल', as: 'ফল (Fruit)' }, distractors: ['ঘৰ', 'কল', 'নখ'] },
  { first: 'জ', second: 'ল', word: 'জল', emoji: '💧', meaning: { en: 'Water', hi: 'जल', as: 'জল (Water)' }, distractors: ['বন', 'ঘৰ', 'ফল'] },
  { first: 'ব', second: 'ন', word: 'বন', emoji: '🌲', meaning: { en: 'Forest', hi: 'वन (जंगल)', as: 'বন (অৰণ্য)' }, distractors: ['কল', 'জল', 'ঘৰ'] },
  { first: 'ক', second: 'ল', word: 'কল', emoji: '🍌', meaning: { en: 'Banana', hi: 'केला', as: 'কল (Banana)' }, distractors: ['ফল', 'নখ', 'বন'] },
  { first: 'ম', second: 'ন', word: 'মন', emoji: '💛', meaning: { en: 'Heart / Mind', hi: 'मन', as: 'মন (Mind)' }, distractors: ['ঘৰ', 'কল', 'জল'] },
];

export interface SightWordItem {
  word: string;
  emoji: string;
  sentence: string;
  meaning: LocalizedText;
}

export const ENGLISH_SIGHT_WORDS: SightWordItem[] = [
  { word: 'THE', emoji: '☀️', sentence: 'THE bright sun is shining.', meaning: { en: 'Used before a specific thing', hi: 'किसी खास चीज़ के लिए', as: 'নিৰ্দিষ্ট বস্তুৰ আগত ব্যৱহাৰ হয়' } },
  { word: 'AND', emoji: '🤝', sentence: 'Milk AND fruit make a great snack.', meaning: { en: 'Joins two words together', hi: 'दो शब्दों को जोड़ता है (और)', as: 'দুটা শব্দ সংযোগ কৰে (আৰু)' } },
  { word: 'PLAY', emoji: '⚽', sentence: 'Let us PLAY in the green park!', meaning: { en: 'Have joyful fun & games', hi: 'खेलना', as: 'খেলা কৰা' } },
  { word: 'LOOK', emoji: '👀', sentence: 'LOOK at that colourful butterfly!', meaning: { en: 'Use your eyes to see', hi: 'देखना', as: 'চোৱা' } },
  { word: 'COME', emoji: '👋', sentence: 'COME read a story with me!', meaning: { en: 'Move closer here', hi: 'आना', as: 'অহা' } },
  { word: 'HELP', emoji: '💛', sentence: 'I love to HELP my family.', meaning: { en: 'Be kind and lend a hand', hi: 'मदद करना', as: 'সহায় কৰা' } },
];

// =========================================================================
// MAGIC PAINT COLOUR MIXER + RAINBOW XYLOPHONE
// =========================================================================
export interface ColorMixRecipe {
  pair: [string, string];
  resultName: LocalizedText;
  resultHex: string;
  emoji: string;
}

export const PAINT_BOTTLES = [
  { id: 'red', hex: '#EF4444', label: { en: 'Red', hi: 'लाल', as: 'ৰঙা' } },
  { id: 'yellow', hex: '#FACC15', label: { en: 'Yellow', hi: 'पीला', as: 'হালধীয়া' } },
  { id: 'blue', hex: '#3B82F6', label: { en: 'Blue', hi: 'नीला', as: 'নীলা' } },
  { id: 'white', hex: '#F8FAFC', label: { en: 'White', hi: 'सफ़ेद', as: 'বগা' } },
];

export const COLOR_MIX_RECIPES: ColorMixRecipe[] = [
  { pair: ['red', 'yellow'], resultName: { en: 'Orange', hi: 'नारंगी', as: 'কমলা' }, resultHex: '#F97316', emoji: '🍊' },
  { pair: ['blue', 'yellow'], resultName: { en: 'Green', hi: 'हरा', as: 'সেউজীয়া' }, resultHex: '#22C55E', emoji: '🌿' },
  { pair: ['blue', 'red'], resultName: { en: 'Purple', hi: 'बैंगनी', as: 'বেঙুনীয়া' }, resultHex: '#9333EA', emoji: '🍇' },
  { pair: ['red', 'white'], resultName: { en: 'Pink', hi: 'गुलाबी', as: 'গুলপীয়া' }, resultHex: '#F472B6', emoji: '🌸' },
  { pair: ['blue', 'white'], resultName: { en: 'Sky Blue', hi: 'आसमानी', as: 'আকাশী নীলা' }, resultHex: '#38BDF8', emoji: '☁️' },
  { pair: ['white', 'yellow'], resultName: { en: 'Cream Yellow', hi: 'हल्का पीला', as: 'পাতল হালধীয়া' }, resultHex: '#FEF08A', emoji: '🌼' },
];

export function resolveColorMix(a: string, b: string): ColorMixRecipe | null {
  if (a === b) return null;
  const sorted = [a, b].sort();
  return (
    COLOR_MIX_RECIPES.find((r) => {
      const target = [...r.pair].sort();
      return target[0] === sorted[0] && target[1] === sorted[1];
    }) ?? null
  );
}

export const XYLOPHONE_KEYS = [
  { note: 'C', label: 'Do', freq: 261.63, color: 'bg-rose-400 hover:bg-rose-500', heightClass: 'h-56' },
  { note: 'D', label: 'Re', freq: 293.66, color: 'bg-orange-400 hover:bg-orange-500', heightClass: 'h-52' },
  { note: 'E', label: 'Mi', freq: 329.63, color: 'bg-amber-400 hover:bg-amber-500', heightClass: 'h-48' },
  { note: 'F', label: 'Fa', freq: 349.23, color: 'bg-emerald-400 hover:bg-emerald-500', heightClass: 'h-44' },
  { note: 'G', label: 'So', freq: 392.0, color: 'bg-sky-400 hover:bg-sky-500', heightClass: 'h-40' },
  { note: 'A', label: 'La', freq: 440.0, color: 'bg-indigo-400 hover:bg-indigo-500', heightClass: 'h-36' },
  { note: 'B', label: 'Ti', freq: 493.88, color: 'bg-violet-400 hover:bg-violet-500', heightClass: 'h-32' },
  { note: 'C2', label: 'Do+', freq: 523.25, color: 'bg-pink-400 hover:bg-pink-500', heightClass: 'h-28' },
];

export const XYLOPHONE_MELODIES = [
  {
    id: 'twinkle',
    title: { en: 'Twinkle Twinkle Little Star', hi: 'ट्विंकल ट्विंकल लिटिल स्टार', as: 'টুইংকল টুইংকল লিটিল ষ্টাৰ' },
    notes: ['C', 'C', 'G', 'G', 'A', 'A', 'G'],
  },
  {
    id: 'mary',
    title: { en: 'Mary Had a Little Lamb', hi: 'मैरी हैड ए लिटिल लैम्ब', as: 'মেৰী হেড এ লিটিল লেম্ব' },
    notes: ['E', 'D', 'C', 'D', 'E', 'E', 'E'],
  },
  {
    id: 'rainbow',
    title: { en: 'Rainbow Ladder Up & Down', hi: 'इंद्रधनुष सीढ़ी धुन', as: 'ৰামধেনু সুৰ-জখলা' },
    notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C2'],
  },
];
