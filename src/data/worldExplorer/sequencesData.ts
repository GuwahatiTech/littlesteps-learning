import { WorldCategoryId, WorldLanguageText } from '../../types/worldExplorer';

export interface SequenceStepSeed {
  id: string;
  itemId?: string;
  emoji: string;
  label: WorldLanguageText;
  caption: WorldLanguageText;
}

export interface SequenceStorySeed {
  id: string;
  categoryId: WorldCategoryId;
  title: WorldLanguageText;
  prompt: WorldLanguageText;
  explanation: WorldLanguageText;
  /** Always 5 logical steps in chronological / progressive order (indices 0..4) */
  steps: [
    SequenceStepSeed,
    SequenceStepSeed,
    SequenceStepSeed,
    SequenceStepSeed,
    SequenceStepSeed,
  ];
}

/**
 * Curated logical sequences for all 7 My World Explorer categories.
 * Age 4-5 uses 3 key steps [0, 2, 4], Age 6-7 uses 4 steps [0, 1, 3, 4],
 * and Age 8 uses all 5 steps [0, 1, 2, 3, 4].
 * Every string maintains authentic 4-language script purity (Assamese ৰ, Bengali র).
 */
export const WORLD_SEQUENCE_STORIES: Record<WorldCategoryId, SequenceStorySeed[]> = {
  'fruits-vegetables': [
    {
      id: 'seq-mango-growth',
      categoryId: 'fruits-vegetables',
      title: {
        en: 'How a Mango Grows',
        hi: 'आम कैसे उगता है',
        as: 'আম কেনেকৈ গজে',
        bn: 'আম কীভাবে বড় হয়',
      },
      prompt: {
        en: 'Arrange the pictures from tiny seed to tasty ripe fruit!',
        hi: 'छोटे बीज से मीठे पके फल तक चित्रों को सही क्रम में लगाएँ!',
        as: 'সৰু গুটিৰ পৰা পকা মিঠা আমলৈ ছবিবোৰ সঠিক ক্ৰমত সজাওক!',
        bn: 'ছোট্ট বীজ থেকে মিষ্টি পাকা ফল পর্যন্ত ছবিগুলো সঠিক ক্রমে সাজাও!',
      },
      explanation: {
        en: 'A fruit tree starts as a seed, sprouts leaves, grows blossoms, ripens fruit, and reaches our fruit bowl!',
        hi: 'फल का पेड़ बीज से शुरू होकर अंकुर, फूल और पके फल बनकर हमारी थाली तक पहुँचता है!',
        as: 'ফলৰ গছ গুটিৰ পৰা গজালি ওলাই, ফুল ফুলি, পকা ফল হৈ আমাৰ খোৱা বাটি পায়হি!',
        bn: 'ফলের গাছ বীজ থেকে অঙ্কুরিত হয়ে, ফুল ফুটে, পাকা ফল হয়ে আমাদের ফলের বাটিতে আসে!',
      },
      steps: [
        {
          id: 'mango-1',
          emoji: '🌰',
          label: { en: 'Plant the Seed', hi: 'बीज बोना', as: 'গুটি ৰোৱা', bn: 'বীজ বোনা' },
          caption: { en: 'Place a seed in soft soil', hi: 'मुलायम मिट्टी में बीज रखें', as: 'কোমল মাটিত গুটি ৰোৱা', bn: 'নরম মাটিতে বীজ পোঁতা' },
        },
        {
          id: 'mango-2',
          emoji: '🌱',
          label: { en: 'Tiny Green Sprout', hi: 'नन्हा हरा अंकुर', as: 'সৰু সেউজীয়া গজালি', bn: 'ছোট্ট সবুজ চারা' },
          caption: { en: 'Sunlight and water wake the seedling', hi: 'धूप और पानी से नन्हा पौधा उगता है', as: 'ৰ’দ আৰু পানী পাই গজালি ওলায়', bn: 'রোদ ও জল পেয়ে চারা বেরোয়' },
        },
        {
          id: 'mango-3',
          emoji: '🌼',
          label: { en: 'Spring Blossoms', hi: 'पेड़ पर बौर खिलना', as: 'গছত মল ওলোৱা', bn: 'গাছে মুকুল ফোটা' },
          caption: { en: 'Sweet yellow flowers bloom on branches', hi: 'डालियों पर सुंदर फूल खिलते हैं', as: 'ডালত ধুনীয়া ফুল ফুলে', bn: 'ডালে সুন্দর ফুল ফোটে' },
        },
        {
          id: 'mango-4',
          itemId: 'fruit-mango',
          emoji: '🥭',
          label: { en: 'Ripe Golden Mango', hi: 'पका मीठा आम', as: 'পকা সোণালী আম', bn: 'পাকা মিষ্টি আম' },
          caption: { en: 'Warm sunshine ripens the juicy fruit', hi: 'गर्म धूप में मीठा आम पकता है', as: 'ৰ’দত ৰসাল আম পকি উঠে', bn: 'রোদে রসালো আম পেকে ওঠে' },
        },
        {
          id: 'mango-5',
          emoji: '🥣',
          label: { en: 'Wash & Enjoy', hi: 'धोकर मजे से खाएँ', as: 'ধুই আনন্দেৰে খাওক', bn: 'ধুয়ে আনন্দে খাও' },
          caption: { en: 'Wash clean and share fresh slices', hi: 'साफ धोकर ताजे टुकड़े खाएँ', as: 'চাফাকৈ ধুই সতেজ আম খাওক', bn: 'পরিষ্কার করে ধুয়ে তাজা আম খাও' },
        },
      ],
    },
    {
      id: 'seq-garden-veggie',
      categoryId: 'fruits-vegetables',
      title: {
        en: 'From Garden to Dinner Plate',
        hi: 'बगीचे से खाने की थाली तक',
        as: 'বাগিচাৰ পৰা খোৱা কাঁহীলৈ',
        bn: 'বাগান থেকে খাবারের থালায়',
      },
      prompt: {
        en: 'Put the steps of growing and preparing fresh vegetables in order!',
        hi: 'ताजी सब्जियाँ उगाने और तैयार करने के चरणों को सही क्रम में रखें!',
        as: 'সতেজ শাক-পাচলি ৰোৱা আৰু প্ৰস্তুত কৰাৰ স্তৰবোৰ সঠিক ক্ৰমত সজাওক!',
        bn: 'তাজা সবজি ফলানো ও রান্নার ধাপগুলো সঠিক ক্রমে সাজাও!',
      },
      explanation: {
        en: 'Healthy vegetables are planted, watered, harvested fresh, washed carefully, and served in a tasty meal!',
        hi: 'ताजी सब्जियाँ बोई जाती हैं, सींची जाती हैं, तोड़ी जाती हैं, धोई जाती हैं और स्वादिष्ट भोजन बनती हैं!',
        as: 'সতেজ পাচলি ৰোৱা, পানী দিয়া, তোলা, ধোৱা আৰু ৰান্ধি পুষ্টিকৰ আহাৰ হিচাপে পৰিৱেশন কৰা হয়!',
        bn: 'তাজা সবজি বোনা, জল দেওয়া, তোলা, ভালোভাবে ধোয়া এবং রান্না করে পুষ্টিকর খাবার হিসেবে পরিবেশন করা হয়!',
      },
      steps: [
        {
          id: 'veg-1',
          emoji: '🪴',
          label: { en: 'Sow Seeds in Soil', hi: 'मिट्टी में बीज बोएँ', as: 'মাটিত বীজ সিঁচা', bn: 'মাটিতে বীজ বোনা' },
          caption: { en: 'Prepare a neat garden bed', hi: 'बगीचे की क्यारी तैयार करें', as: 'বাগিচাৰ ভেটি সাজু কৰা', bn: 'বাগানের মাটি তৈরি করা' },
        },
        {
          id: 'veg-2',
          emoji: '🚿',
          label: { en: 'Water Every Day', hi: 'रोज पानी दें', as: 'প্ৰতিদিনে পানী দিয়া', bn: 'প্রতিদিন জল দেওয়া' },
          caption: { en: 'Gentle water helps roots grow strong', hi: 'पानी से पौधों की जड़ें मजबूत होती हैं', as: 'পানীয়ে শিপাবোৰ সবল কৰে', bn: 'জল পেলে শিকড় মজবুত হয়' },
        },
        {
          id: 'veg-3',
          itemId: 'veg-carrot',
          emoji: '🥕',
          label: { en: 'Pick Fresh Carrots', hi: 'ताजी गाजर निकालें', as: 'সতেজ গাজৰ তোলা', bn: 'তাজা গাজর তোলা' },
          caption: { en: 'Harvest ripe veggies from the garden', hi: 'बगीचे से ताजी सब्जियाँ चुनें', as: 'বাগিচাৰ পৰা সতেজ পাচলি তোলা', bn: 'বাগান থেকে তাজা সবজি তোলা' },
        },
        {
          id: 'veg-4',
          emoji: '💧',
          label: { en: 'Wash Clean', hi: 'साफ पानी से धोएँ', as: 'বিশুদ্ধ পানীৰে ধোৱা', bn: 'পরিষ্কার জলে ধোয়া' },
          caption: { en: 'Rinse away soil with clean water', hi: 'मिट्टी हटाने के लिए अच्छे से धोएँ', as: 'মাটি গুচাবলৈ ভালদৰে ধোৱা', bn: 'মাটি সরাতে ভালো করে ধোয়া' },
        },
        {
          id: 'veg-5',
          emoji: '🥗',
          label: { en: 'Serve Healthy Meal', hi: 'पौष्टिक भोजन परोसें', as: 'পুষ্টিকৰ আহাৰ পৰিৱেশন', bn: 'পুষ্টিকর খাবার পরিবেশন' },
          caption: { en: 'Enjoy colourful crunchy veggies', hi: 'रंगीन स्वादिष्ट सब्जियाँ खाएँ', as: 'ৰঙীন পুষ্টিকৰ পাচলি খাওক', bn: 'রঙিন পুষ্টিকর সবজি খাও' },
        },
      ],
    },
  ],

  insects: [
    {
      id: 'seq-butterfly-life',
      categoryId: 'insects',
      title: {
        en: 'Life Cycle of a Butterfly',
        hi: 'तितली का जीवन चक्र',
        as: 'পখিলাৰ জীৱন চক্ৰ',
        bn: 'প্রজাপতির জীবনচক্র',
      },
      prompt: {
        en: 'Arrange the butterfly’s amazing life cycle from first stage to last!',
        hi: 'तितली के अद्भुत जीवन चक्र को पहले चरण से आखिरी चरण तक सजाएँ!',
        as: 'পখিলাৰ জীৱন চক্ৰৰ স্তৰবোৰ আৰম্ভণিৰ পৰা শেষলৈ সজাওক!',
        bn: 'প্রজাপতির জীবনচক্রের ধাপগুলো শুরু থেকে শেষ পর্যন্ত সাজাও!',
      },
      explanation: {
        en: 'A butterfly grows through four life stages—egg, caterpillar, chrysalis, and adult butterfly—and then helps pollinate flowers!',
        hi: 'तितली अंडा, कैटरपिलर, प्यूपा और फिर सुंदर तितली बनकर फूलों का परागण करती है!',
        as: 'পখিলা কণী, পলু, লেটা আৰু সুন্দৰ পখিলা হৈ ফুলৰ পৰাগযোগত সহায় কৰে!',
        bn: 'প্রজাপতি ডিম, শুঁয়োপোকা, পিউপা ও সুন্দর প্রজাপতি হয়ে ফুলের পরাগযোগে সাহায্য করে!',
      },
      steps: [
        {
          id: 'bf-1',
          emoji: '🥚',
          label: { en: 'Tiny Egg on Leaf', hi: 'पत्ते पर नन्हा अंडा', as: 'পাতত সৰু কণী', bn: 'পাতায় ছোট্ট ডিম' },
          caption: { en: 'Laid safely under a green leaf', hi: 'हरे पत्ते के नीचे सुरक्षित अंडा', as: 'সেউজীয়া পাতৰ তলত কণী পাৰে', bn: 'সবুজ পাতার নিচে ডিম পাড়ে' },
        },
        {
          id: 'bf-2',
          itemId: 'insect-caterpillar',
          emoji: '🐛',
          label: { en: 'Hungry Caterpillar', hi: 'भूखा कैटरपिलर', as: 'ভোকাতুৰ পলু', bn: 'ক্ষুধার্ত শুঁয়োপোকা' },
          caption: { en: 'Munches fresh leaves and grows fast', hi: 'ताजे पत्ते खाकर तेजी से बढ़ता है', as: 'পাত খাই খৰকৈ ডাঙৰ হয়', bn: 'পাতা খেয়ে দ্রুত বড় হয়' },
        },
        {
          id: 'bf-3',
          emoji: '🫛',
          label: { en: 'Cosy Chrysalis (Pupa)', hi: 'सुरक्षित कोया (प्यूपा)', as: 'লেটাৰ খোলা (পিউপা)', bn: 'গুটিপোকার খোলস (পিউপা)' },
          caption: { en: 'Rests inside while wings form', hi: 'अंदर आराम करते हुए पंख बनते हैं', as: 'ভিতৰত জিৰণি লৈ পাখি গজে', bn: 'ভেতরে বিশ্রাম নিয়ে ডানা গজায়' },
        },
        {
          id: 'bf-4',
          itemId: 'insect-monarch-butterfly',
          emoji: '🦋',
          label: { en: 'Bright Butterfly', hi: 'रंगीन तितली', as: 'ৰঙীন পখিলা', bn: 'রঙিন প্রজাপতি' },
          caption: { en: 'Opens colourful wings and flies', hi: 'रंगीन पंख फैलाकर उड़ती है', as: 'ৰঙীন পাখি মেলি উৰি যায়', bn: 'রঙিন ডানা মেলে উড়ে যায়' },
        },
        {
          id: 'bf-5',
          emoji: '🌺',
          label: { en: 'Visits Flowers', hi: 'फूलों का परागण', as: 'ফুলত পৰাগযোগ', bn: 'ফুলে পরাগযোগ' },
          caption: { en: 'Sips nectar and helps new flowers grow', hi: 'रस पीती है और नए फूल उगाने में मदद करती है', as: 'মৌ শুহি নতুন ফুল ফুলাত সহায় কৰে', bn: 'মধু খেয়ে নতুন ফুল ফোটাতে সাহায্য করে' },
        },
      ],
    },
    {
      id: 'seq-honey-making',
      categoryId: 'insects',
      title: {
        en: 'How Bees Make Honey',
        hi: 'मधुमक्खियाँ शहद कैसे बनाती हैं',
        as: 'মৌমাখিয়ে কেনেকৈ মৌ তৈয়াৰ কৰে',
        bn: 'মৌমাছিরা কীভাবে মধু তৈরি করে',
      },
      prompt: {
        en: 'Order the busy steps honeybees follow to make golden honey!',
        hi: 'मधुमक्खियों के शहद बनाने के चरणों को सही क्रम में लगाएँ!',
        as: 'মৌমাখিয়ে মৌ তৈয়াৰ কৰাৰ কামবোৰ সঠিক ক্ৰমত সজাওক!',
        bn: 'মৌমাছিরা কীভাবে মধু তৈরি করে তা সঠিক ক্রমে সাজাও!',
      },
      explanation: {
        en: 'Helpful honeybees visit flowers, gather sweet nectar, return to their hive, store it in hexagonal cells, and make golden honey!',
        hi: 'उपयोगी मधुमक्खियाँ फूलों से रस इकट्ठा कर छत्ते में ले जाकर सुनहरा शहद बनाती हैं!',
        as: 'উপকাৰী মৌমাখিয়ে ফুলৰ পৰা ৰস সংগ্ৰহ কৰি মৌচাকত জমা ৰাখি সোণালী মৌ তৈয়াৰ কৰে!',
        bn: 'উপকারী মৌমাছিরা ফুল থেকে মধু সংগ্রহ করে মৌচাকে জমিয়ে সোনালি মধু তৈরি করে!',
      },
      steps: [
        {
          id: 'bee-1',
          emoji: '🌻',
          label: { en: 'Flowers Bloom', hi: 'फूल खिलते हैं', as: 'ফুল ফুলে', bn: 'ফুল ফোটে' },
          caption: { en: 'Bright petals invite bees in', hi: 'चमकदार फूल मधुमक्खियों को बुलाते हैं', as: 'উজ্জ্বল ফুলে মৌমাখিক মাতে', bn: 'উজ্জ্বল ফুল মৌমাছিদের ডাকে' },
        },
        {
          id: 'bee-2',
          itemId: 'insect-honeybee',
          emoji: '🐝',
          label: { en: 'Bee Collects Nectar', hi: 'मधुमक्खी रस चूसती है', as: 'মৌমাখিয়ে মৌ শুহে', bn: 'মৌমাছি মধু সংগ্রহ করে' },
          caption: { en: 'Sips sweet nectar from blossoms', hi: 'फूलों से मीठा रस इकट्ठा करती है', as: 'ফুলৰ পৰা মিঠা ৰস সংগ্ৰহ কৰে', bn: 'ফুল থেকে মিষ্টি রস নেয়' },
        },
        {
          id: 'bee-3',
          emoji: '🪽',
          label: { en: 'Flies Back Home', hi: 'छत्ते की ओर उड़ान', as: 'মৌচাকলৈ উভতি উৰে', bn: 'মৌচাকে ফিরে ওড়ে' },
          caption: { en: 'Buzzes swiftly back to the colony', hi: 'तेजी से अपने छत्ते पर लौटती है', as: 'বেগেৰে নিজৰ বাঁহলৈ উভতি আহে', bn: 'দ্রুত নিজের চাকে ফিরে আসে' },
        },
        {
          id: 'bee-4',
          emoji: '⬡',
          label: { en: 'Fills Honeycomb', hi: 'छत्ते में भरती है', as: 'মৌচাকত জমা কৰে', bn: 'মৌচাকে জমা করে' },
          caption: { en: 'Stores nectar in six-sided wax cells', hi: 'छह कोनों वाले खानों में सहेजती है', as: 'ছয়কোণীয়া কোঁহত মৌ ভৰাই থয়', bn: 'ছয়কোণা খোপে মধু জমিয়ে রাখে' },
        },
        {
          id: 'bee-5',
          emoji: '🍯',
          label: { en: 'Sweet Golden Honey', hi: 'मीठा सुनहरा शहद', as: 'মিঠা সোণালী মৌ', bn: 'মিষ্টি সোনালি মধু' },
          caption: { en: 'Bees fan wings until honey thickens', hi: 'पंखों की हवा से गाढ़ा शहद तैयार होता है', as: 'পাখিৰে বতাহ দি ডাঠ মৌ তৈয়াৰ কৰে', bn: 'ডানার হাওয়ায় ঘন মধু তৈরি হয়' },
        },
      ],
    },
  ],

  'seasons-weather': [
    {
      id: 'seq-water-cycle',
      categoryId: 'seasons-weather',
      title: {
        en: 'How Rain Happens (Water Cycle)',
        hi: 'बारिश कैसे होती है (जल चक्र)',
        as: 'বৰষুণ কেনেকৈ হয় (জলচক্ৰ)',
        bn: 'বৃষ্টি কীভাবে হয় (জলচক্র)',
      },
      prompt: {
        en: 'Arrange the natural steps of the water cycle in order!',
        hi: 'जल चक्र के प्राकृतिक चरणों को सही क्रम में सजाएँ!',
        as: 'জলচক্ৰৰ প্ৰাকৃতিক স্তৰবোৰ সঠিক ক্ৰমত সজাওক!',
        bn: 'জলচক্রের প্রাকৃতিক ধাপগুলো সঠিক ক্রমে সাজাও!',
      },
      explanation: {
        en: 'Sunlight warms water into invisible vapour, which rises, cools into clouds, falls as rain, and refills rivers and plants!',
        hi: 'धूप पानी को भाप बनाती है, भाप ऊपर जाकर बादल बनाती है, फिर बारिश बनकर धरती और नदियों को भरती है!',
        as: 'ৰ’দৰ তাপত পানী ভাপ হৈ ওপৰলৈ উঠে, ডাৱৰ হয়, বৰষুণ হৈ সৰে আৰু নদী-গছক সজীৱ কৰে!',
        bn: 'রোদের তাপে জল বাষ্প হয়ে ওপরে ওঠে, মেঘ তৈরি করে, বৃষ্টি হয়ে ঝরে পড়ে ও নদী-গাছকে ভরে তোলে!',
      },
      steps: [
        {
          id: 'wc-1',
          itemId: 'weather-sunny',
          emoji: '🌞',
          label: { en: 'Sun Warms Water', hi: 'धूप पानी गरम करती है', as: 'ৰ’দে পানী গৰম কৰে', bn: 'রোদ জল গরম করে' },
          caption: { en: 'Warm sunshine heats rivers and ponds', hi: 'धूप से नदियों और तालाबों का पानी गरम होता है', as: 'ৰ’দৰ তাপত নৈ-পুখুৰীৰ পানী গৰম হয়', bn: 'রোদে নদী ও পুকুরের জল গরম হয়' },
        },
        {
          id: 'wc-2',
          itemId: 'weather-humid',
          emoji: '💨',
          label: { en: 'Vapour Rises Up', hi: 'भाप ऊपर उठती है', as: 'ভাপ ওপৰলৈ উঠে', bn: 'বাষ্প ওপরে ওঠে' },
          caption: { en: 'Water turns into light invisible vapour', hi: 'पानी हल्की भाप बनकर आकाश में जाता है', as: 'পানী ভাপ হৈ আকাশলৈ উৰি যায়', bn: 'জল হালকা বাষ্প হয়ে আকাশে ওঠে' },
        },
        {
          id: 'wc-3',
          itemId: 'weather-cloudy',
          emoji: '☁️',
          label: { en: 'Clouds Form', hi: 'बादल बनते हैं', as: 'ডাৱৰৰ সৃষ্টি হয়', bn: 'মেঘ তৈরি হয়' },
          caption: { en: 'Cool sky air turns vapour into clouds', hi: 'ऊपर की ठंडी हवा भाप को बादल बनाती है', as: 'ঠাণ্ডা বতাহত ভাপ লগ লাগি ডাৱৰ হয়', bn: 'ঠান্ডা বাতাসে বাষ্প জমে মেঘ হয়' },
        },
        {
          id: 'wc-4',
          itemId: 'weather-rainy',
          emoji: '🌧️',
          label: { en: 'Rain Falls Down', hi: 'बारिश बरसती है', as: 'বৰষুণ সৰে', bn: 'বৃষ্টি পড়ে' },
          caption: { en: 'Heavy droplets fall gently to Earth', hi: 'भारी बूँदें धरती पर बारिश बनकर गिरती हैं', as: 'গধুৰ টোপালবোৰ বৰষুণ হৈ মাটিত পৰে', bn: 'ভারী ফোঁটাগুলো বৃষ্টি হয়ে নেমে আসে' },
        },
        {
          id: 'wc-5',
          itemId: 'weather-rainbow',
          emoji: '🌈',
          label: { en: 'Earth Refreshed & Rainbow', hi: 'हरियाली और इंद्रधनुष', as: 'সজীৱ প্ৰকৃতি আৰু ৰামধেনু', bn: 'সতেজ প্রকৃতি ও রামধনু' },
          caption: { en: 'Plants drink water and a rainbow shines', hi: 'पौधे हरे-भरे होते हैं और इंद्रधनुष खिलता है', as: 'গছবোৰ সতেজ হয় আৰু ৰামধেনু ওলায়', bn: 'গাছপালা সতেজ হয় ও রামধনু ওঠে' },
        },
      ],
    },
    {
      id: 'seq-day-sky',
      categoryId: 'seasons-weather',
      title: {
        en: 'From Sunrise to Starry Night',
        hi: 'सूर्योदय से तारों भरी रात तक',
        as: 'সূৰ্যোদয়ৰ পৰা তৰাভৰা ৰাতিলৈ',
        bn: 'সূর্যোদয় থেকে তারাভরা রাত',
      },
      prompt: {
        en: 'Arrange the sky changes through one whole day from early morning to night!',
        hi: 'सुबह से रात तक पूरे दिन में आकाश के बदलावों को सही क्रम में रखें!',
        as: 'পুৱাৰ পৰা ৰাতিলৈ গোটেই দিনটোৰ আকাশৰ পৰিৱৰ্তনবোৰ সজাওক!',
        bn: 'সকাল থেকে রাত পর্যন্ত সারাদিনের আকাশের পরিবর্তনগুলো সাজাও!',
      },
      explanation: {
        en: 'As Earth spins once every 24 hours, we experience dewy dawn, golden sunrise, bright noon, colourful sunset, and peaceful starry night!',
        hi: 'धरती के 24 घंटे में एक चक्कर से हमें भोर की ओस, सूर्योदय, दोपहर, सूर्यास्त और तारों भरी रात मिलती है!',
        as: 'পৃথিৱী ঘূৰাৰ ফলত আমি পুৱাৰ নিয়ৰ, সূৰ্যোদয়, দুপৰীয়া, সূৰ্যাস্ত আৰু তৰাভৰা ৰাতি পাওঁ!',
        bn: 'পৃথিবী ঘোরার ফলে আমরা ভোরের শিশির, সূর্যোদয়, দুপুর, সূর্যাস্ত ও তারাভরা রাত পাই!',
      },
      steps: [
        {
          id: 'day-1',
          itemId: 'phenom-morning-dew',
          emoji: '💧',
          label: { en: 'Cool Morning Dew', hi: 'सुबह की ओस', as: 'পুৱাৰ নিয়ৰ', bn: 'ভোরের শিশির' },
          caption: { en: 'Sparkling droplets rest on dawn leaves', hi: 'भोर में पत्तियों पर चमकती ओस', as: 'পুৱতি নিশা পাতত জিলিকা নিয়ৰ', bn: 'ভোরবেলা পাতায় জমে থাকা শিশির' },
        },
        {
          id: 'day-2',
          itemId: 'phenom-sunrise',
          emoji: '🌅',
          label: { en: 'Golden Sunrise', hi: 'सुनहरा सूर्योदय', as: 'সোণালী সূৰ্যোদয়', bn: 'সোনালি সূর্যোদয়' },
          caption: { en: 'The Sun rises gently in the east', hi: 'सूरज पूर्व दिशा से उगता है', as: 'পূব আকাশত সূৰ্য্য উদয় হয়', bn: 'পূর্ব আকাশে সূর্য ওঠে' },
        },
        {
          id: 'day-3',
          itemId: 'weather-sunny',
          emoji: '☀️',
          label: { en: 'Bright Midday Sun', hi: 'चमकदार दोपहर', as: 'উজ্জ্বল দুপৰীয়া', bn: 'উজ্জ্বল দুপুর' },
          caption: { en: 'The Sun shines high overhead at noon', hi: 'दोपहर में सूरज सिर के ऊपर चमकता है', as: 'দুপৰীয়া সূৰ্য্য মূৰৰ ওপৰত থাকে', bn: 'দুপুরে সূর্য মাথার ওপরে থাকে' },
        },
        {
          id: 'day-4',
          itemId: 'phenom-sunset',
          emoji: '🌇',
          label: { en: 'Orange Sunset', hi: 'नारंगी सूर्यास्त', as: 'কমলা সূৰ্যাস্ত', bn: 'কমলা সূর্যাস্ত' },
          caption: { en: 'Evening sky glows warm in the west', hi: 'शाम को पश्चिम आकाश रंगीन हो जाता है', as: 'গধূলি পশ্চিম আকাশ ৰঙচুৱা হয়', bn: 'সন্ধ্যায় পশ্চিম আকাশ রঙিন হয়' },
        },
        {
          id: 'day-5',
          emoji: '🌙',
          label: { en: 'Starry Night', hi: 'तारों भरी रात', as: 'তৰাভৰা ৰাতি', bn: 'তারাভরা রাত' },
          caption: { en: 'Moon and stars twinkle while we sleep', hi: 'रात में चाँद और तारे चमकते हैं', as: 'ৰাতি জোন আৰু তৰা জিলিকে', bn: 'রাতে চাঁদ ও তারা ঝলমল করে' },
        },
      ],
    },
  ],

  opposites: [
    {
      id: 'seq-tiny-to-giant',
      categoryId: 'opposites',
      title: {
        en: 'From Smallest to Biggest',
        hi: 'सबसे छोटे से सबसे बड़े तक',
        as: 'আটাইতকৈ সৰুৰ পৰা ডাঙৰলৈ',
        bn: 'সবচেয়ে ছোট থেকে সবচেয়ে বড়',
      },
      prompt: {
        en: 'Order these creatures from the tiniest to the biggest!',
        hi: 'इन जीवों को सबसे छोटे से सबसे बड़े क्रम में लगाएँ!',
        as: 'এই জীৱবোৰক আটাইতকৈ সৰুৰ পৰা আটাইতকৈ ডাঙৰ ক্ৰমত সজাওক!',
        bn: 'এই প্রাণীগুলোকে সবচেয়ে ছোট থেকে সবচেয়ে বড় ক্রমে সাজাও!',
      },
      explanation: {
        en: 'Comparing sizes helps us understand opposites like Tiny and Huge, Small and Big!',
        hi: 'आकार की तुलना से हम छोटा-बड़ा जैसे विलोम शब्द आसानी से समझते हैं!',
        as: 'আকাৰৰ তুলনাই আমাক সৰু-ডাঙৰৰ দৰে বিপৰীত শব্দ বুজাত সহায় কৰে!',
        bn: 'আকারের তুলনা আমাদের ছোট-বড়র মতো বিপরীত শব্দ বুঝতে সাহায্য করে!',
      },
      steps: [
        {
          id: 'size-1',
          itemId: 'insect-ant',
          emoji: '🐜',
          label: { en: 'Tiny Ant', hi: 'नन्ही चींटी', as: 'অকণমানি পৰুৱা', bn: 'ক্ষুদে পিঁপড়ে' },
          caption: { en: 'Smaller than a fingernail', hi: 'नाखून से भी छोटी', as: 'নখতকৈও সৰু', bn: 'নখের চেয়েও ছোট' },
        },
        {
          id: 'size-2',
          itemId: 'animal-pigeon',
          emoji: '🐦',
          label: { en: 'Small Bird', hi: 'छोटा पक्षी', as: 'সৰু চৰাই', bn: 'ছোট্ট পাখি' },
          caption: { en: 'Fits gently in two hands', hi: 'दो हाथों में समा जाए', as: 'দুহাতত ধৰিব পৰা', bn: 'দুই হাতে ধরা যায়' },
        },
        {
          id: 'size-3',
          itemId: 'animal-dog',
          emoji: '🐶',
          label: { en: 'Medium Dog', hi: 'मध्यम कुत्ता', as: 'মজলীয়া কুকুৰ', bn: 'মাঝারি কুকুর' },
          caption: { en: 'Walks beside us in the park', hi: 'पार्क में हमारे साथ चलता है', as: 'উদ্যানত আমাৰ কাষত খোজ কাঢ়ে', bn: 'পার্কে আমাদের পাশে হাঁটে' },
        },
        {
          id: 'size-4',
          itemId: 'animal-horse',
          emoji: '🐴',
          label: { en: 'Tall Horse', hi: 'ऊँचा घोड़ा', as: 'ওখ ঘোঁৰা', bn: 'লম্বা ঘোড়া' },
          caption: { en: 'Taller than a child', hi: 'बच्चे से काफी ऊँचा', as: 'শিশুতকৈ বহু ওখ', bn: 'ছোটদের চেয়ে অনেক উঁচু' },
        },
        {
          id: 'size-5',
          itemId: 'animal-elephant',
          emoji: '🐘',
          label: { en: 'Huge Elephant', hi: 'विशाल हाथी', as: 'বিশাল হাতী', bn: 'বিশাল হাতি' },
          caption: { en: 'The largest land animal of all', hi: 'धरती का सबसे बड़ा जानवर', as: 'স্থলভাগৰ আটাইতকৈ ডাঙৰ প্ৰাণী', bn: 'স্থলের সবচেয়ে বড় প্রাণী' },
        },
      ],
    },
    {
      id: 'seq-cold-to-hot',
      categoryId: 'opposites',
      title: {
        en: 'From Freezing Cold to Hot',
        hi: 'बर्फ जैसे ठंडे से गरम तक',
        as: 'অতি ঠাণ্ডাৰ পৰা গৰমলৈ',
        bn: 'বরফ-ঠান্ডা থেকে গরম',
      },
      prompt: {
        en: 'Arrange these pictures from the coldest to the warmest!',
        hi: 'इन चित्रों को सबसे ठंडे से सबसे गरम क्रम में सजाएँ!',
        as: 'এই ছবিবোৰ আটাইতকৈ ঠাণ্ডাৰ পৰা আটাইতকৈ গৰম ক্ৰমত সজাওক!',
        bn: 'এই ছবিগুলো সবচেয়ে ঠান্ডা থেকে সবচেয়ে গরম ক্রমে সাজাও!',
      },
      explanation: {
        en: 'Temperature moves smoothly from freezing ice to cool shade to warm soup and hot summer sunshine!',
        hi: 'तापमान बर्फ की ठंडक से हल्की ठंड, गुनगुनी धूप और तेज गर्मी तक बढ़ता है!',
        as: 'উষ্ণতা বৰফৰ ঠাণ্ডাৰ পৰা কোমল শীতলতা হৈ প্ৰখৰ গৰমলৈ বাঢ়ি যায়!',
        bn: 'তাপমাত্রা বরফের ঠান্ডা থেকে মিষ্টি শীতলতা হয়ে উষ্ণ রোদ ও প্রখর গরমে পৌঁছায়!',
      },
      steps: [
        {
          id: 'temp-1',
          itemId: 'phenom-frost',
          emoji: '🧊',
          label: { en: 'Freezing Frost', hi: 'जमा देने वाला पाला', as: 'হিমশীতল তুহিন', bn: 'বরফ-জমা তুহিন' },
          caption: { en: 'Ice-cold at 0°C', hi: '0°C पर जमा हुआ', as: '০° চেলছিয়াছত গোট মৰা', bn: '০° সেলসিয়াসে জমে থাকা' },
        },
        {
          id: 'temp-2',
          itemId: 'weather-snowy',
          emoji: '❄️',
          label: { en: 'Chilly Winter Snow', hi: 'ठंडी बर्फीली हवा', as: 'ঠাণ্ডা তুষাৰপাত', bn: 'ঠান্ডা তুষারপাত' },
          caption: { en: 'Needs thick coats and mittens', hi: 'मोटे कोट और दस्ताने चाहिए', as: 'ডাঠ কোট আৰু হাতমোজা লাগে', bn: 'মোটা কোট ও দস্তানা লাগে' },
        },
        {
          id: 'temp-3',
          itemId: 'weather-breezy',
          emoji: '🍃',
          label: { en: 'Cool Pleasant Breeze', hi: 'सुहावनी ठंडी हवा', as: 'মৃদু শীতল বতাহ', bn: 'মিষ্টি ঠান্ডা হাওয়া' },
          caption: { en: 'Comfortable for outdoor play', hi: 'बाहर खेलने के लिए आरामदायक', as: 'বাহিৰত খেলিবলৈ আৰামদায়ক', bn: 'বাইরে খেলার জন্য আরামদায়ক' },
        },
        {
          id: 'temp-4',
          itemId: 'weather-sunny',
          emoji: '🌞',
          label: { en: 'Warm Sunshine', hi: 'गुनगुनी धूप', as: 'কোমল উষ্ণ ৰ’দ', bn: 'মিষ্টি উষ্ণ রোদ' },
          caption: { en: 'Bright warm daytime sun', hi: 'दिन की मीठी धूप', as: 'দিনৰ উজ্জ্বল ৰ’দ', bn: 'দিনের উজ্জ্বল রোদ' },
        },
        {
          id: 'temp-5',
          itemId: 'weather-heatwave',
          emoji: '🔥',
          label: { en: 'Scorching Hot Loo', hi: 'तेज गर्म लू', as: 'প্ৰখৰ তাপপ্ৰৱাহ', bn: 'প্রচণ্ড তাপপ্রবাহ' },
          caption: { en: 'Peak summer heat—stay shaded!', hi: 'तेज गर्मी—छाया में रहें!', as: 'প্ৰখৰ গৰম—ছাঁত থাকক!', bn: 'কড়া গরম—ছায়ায় থাকো!' },
        },
      ],
    },
  ],

  animals: [
    {
      id: 'seq-chick-grows',
      categoryId: 'animals',
      title: {
        en: 'How a Baby Chick Grows',
        hi: 'नन्हा चूजा कैसे बड़ा होता है',
        as: 'কুকুৰা পোৱালি কেনেকৈ ডাঙৰ হয়',
        bn: 'ছোট্ট মুরগির ছানা কীভাবে বড় হয়',
      },
      prompt: {
        en: 'Place the stages of a baby chick growing up in the right order!',
        hi: 'नन्हे चूजे के बड़ा होने के चरणों को सही क्रम में लगाएँ!',
        as: 'কুকুৰা পোৱালি ডাঙৰ হোৱাৰ স্তৰবোৰ সঠিক ক্ৰমত সজাওক!',
        bn: 'মুরগির ছানা বড় হওয়ার ধাপগুলো সঠিক ক্রমে সাজাও!',
      },
      explanation: {
        en: 'A hen keeps her eggs warm in a nest until a fluffy chick hatches, grows feathers, and becomes a grown-up bird!',
        hi: 'मुर्गी घोंसले में अंडों को गरम रखती है, फिर नन्हा चूजा निकलकर बड़ा होता है!',
        as: 'মাইকী কুকুৰাই কণী উমনি দিয়াৰ পাছত কোমল পোৱালি ওলাই ডাঙৰ হয়!',
        bn: 'মা মুরগি ডিমে তা দেওয়ার পর নরম ছানা ফোটে এবং বড় হয়ে পূর্ণবয়স্ক মুরগি হয়!',
      },
      steps: [
        {
          id: 'chk-1',
          emoji: '🪺',
          label: { en: 'Warm Nest of Eggs', hi: 'घोंसले में अंडे', as: 'বাহত কণী', bn: 'বাসায় ডিম' },
          caption: { en: 'Mother hen keeps eggs cosy', hi: 'मुर्गी अंडों को गरम रखती है', as: 'মাক কুকুৰাই কণী উমনি দিয়ে', bn: 'মা মুরগি ডিমে তা দেয়' },
        },
        {
          id: 'chk-2',
          emoji: '🐣',
          label: { en: 'Hatching Out', hi: 'अंडे से बाहर आना', as: 'কণী ফুটি ওলোৱা', bn: 'ডিম ফুটে বেরোনো' },
          caption: { en: 'Tap-tap! The shell gently cracks', hi: 'टुक-टुक! अंडा धीरे से टूटता है', as: 'লাহেকৈ খোলা ফাটি পোৱালি ওলায়', bn: 'ধীরে ধীরে খোলস ভেঙে ছানা বেরোয়' },
        },
        {
          id: 'chk-3',
          emoji: '🐥',
          label: { en: 'Fluffy Baby Chick', hi: 'नन्हा पीला चूजा', as: 'কোমল হালধীয়া পোৱালি', bn: 'নরম হলুদ ছানা' },
          caption: { en: 'Pecks tiny grains and cheeps', hi: 'दाने चुगता और चीं-चीं करता है', as: 'সৰু দানা খাই চিঁ-চিঁ কৰে', bn: 'ছোট্ট দানা খায় আর কিচিরমিচির করে' },
        },
        {
          id: 'chk-4',
          emoji: '🌾',
          label: { en: 'Growing Feathers', hi: 'पंख बढ़ना', as: 'পাখি গজি উঠা', bn: 'পালক বড় হওয়া' },
          caption: { en: 'Eats grains and grows stronger', hi: 'दाना खाकर मजबूत बनता है', as: 'দানা খাই সবল হৈ উঠে', bn: 'দানা খেয়ে শক্তিশালী হয়' },
        },
        {
          id: 'chk-5',
          itemId: 'animal-hen',
          emoji: '🐔',
          label: { en: 'Grown-Up Hen', hi: 'बड़ी मुर्गी', as: 'ডাঙৰ কুকুৰা', bn: 'বড় মুরগি' },
          caption: { en: 'Ready to care for new chicks', hi: 'अब यह बड़ी और मजबूत मुर्गी है', as: 'এতিয়া এখন পূৰ্ণবয়স্ক কুকুৰা', bn: 'এখন এটি পূর্ণবয়স্ক মুরগি' },
        },
      ],
    },
    {
      id: 'seq-puppy-day',
      categoryId: 'animals',
      title: {
        en: 'Caring for a Pet Puppy',
        hi: 'प्यारे पिल्ले की देखभाल',
        as: 'পোহনীয়া কুকুৰ পোৱালিৰ যত্ন',
        bn: 'পোষা কুকুরছানার যত্ন',
      },
      prompt: {
        en: 'Put the steps of a happy, healthy day with a pet puppy in order!',
        hi: 'प्यारे पिल्ले के साथ एक खुशहाल दिन के चरणों को सही क्रम में लगाएँ!',
        as: 'পোহনীয়া কুকুৰ পোৱালিৰ আনন্দময় দিনটোৰ কামবোৰ সঠিক ক্ৰমত সজাওক!',
        bn: 'পোষা কুকুরছানার সঙ্গে আনন্দের দিনের ধাপগুলো সঠিক ক্রমে সাজাও!',
      },
      explanation: {
        en: 'Kind pet care means feeding fresh food and water, playful exercise, gentle grooming, and a cosy bed at night!',
        hi: 'पालतू जानवर की सही देखभाल में ताजा भोजन, खेल-कूद, सफाई और आरामदायक नींद शामिल है!',
        as: 'পোহনীয়া প্ৰাণীৰ যত্নত সতেজ আহাৰ, খেলা-ধূলা, চাফ-চিকুণতা আৰু আৰামদায়ক টোপনি জৰুৰী!',
        bn: 'পোষা প্রাণীর যত্নে তাজা খাবার, খেলাধুলা, পরিষ্কার-পরিচ্ছন্নতা ও আরামদায়ক ঘুম জরুরি!',
      },
      steps: [
        {
          id: 'pup-1',
          itemId: 'animal-dog',
          emoji: '🐶',
          label: { en: 'Morning Stretch', hi: 'सुबह जागना', as: 'পুৱা সাৰ পোৱা', bn: 'সকালে ঘুম ভাঙা' },
          caption: { en: 'Wags tail happily at sunrise', hi: 'सुबह खुश होकर पूँछ हिलाता है', as: 'পুৱা আনন্দত নেজ জোকাৰে', bn: 'সকালে খুশিতে লেজ নাড়ে' },
        },
        {
          id: 'pup-2',
          emoji: '🥣',
          label: { en: 'Healthy Breakfast', hi: 'ताजा नाश्ता और पानी', as: 'পুষ্টিকৰ আহাৰ আৰু পানী', bn: 'পুষ্টিকর খাবার ও জল' },
          caption: { en: 'Eats clean food and drinks water', hi: 'साफ खाना और पानी पीता है', as: 'চফা আহাৰ আৰু বিশুদ্ধ পানী খায়', bn: 'পরিষ্কার খাবার ও জল খায়' },
        },
        {
          id: 'pup-3',
          emoji: '⚽',
          label: { en: 'Playtime Outdoors', hi: 'पार्क में खेलना', as: 'বাহিৰত খেলা', bn: 'মাঠে খেলাধুলা' },
          caption: { en: 'Runs and plays fetch in the park', hi: 'गेंद के साथ मजे से खेलता है', as: 'বলৰ সৈতে আনন্দেৰে খেলে', bn: 'বল নিয়ে আনন্দে খেলে' },
        },
        {
          id: 'pup-4',
          emoji: '🛁',
          label: { en: 'Warm Bath & Brush', hi: 'नहलाना और सफाई', as: 'গা ধুওৱা আৰু আঁচোৰা', bn: 'স্নান ও ব্রাশ করা' },
          caption: { en: 'Washes muddy paws clean', hi: 'मिट्टी लगे पंजे साफ करना', as: 'বোকা লগা ভৰি চফা কৰা', bn: 'কাদা লাগা পা পরিষ্কার করা' },
        },
        {
          id: 'pup-5',
          emoji: '🛏️',
          label: { en: 'Cosy Bedtime', hi: 'आरामदायक नींद', as: 'আৰামদায়ক টোপনি', bn: 'আরামের ঘুম' },
          caption: { en: 'Curls up to sleep at night', hi: 'रात में चैन से सो जाता है', as: 'ৰাতি শান্তিৰে শুই পৰে', bn: 'রাতে শান্তিতে ঘুমিয়ে পড়ে' },
        },
      ],
    },
  ],

  'things-at-home': [
    {
      id: 'seq-morning-routine',
      categoryId: 'things-at-home',
      title: {
        en: 'My Morning Routine at Home',
        hi: 'घर पर मेरी सुबह की दिनचर्या',
        as: 'ঘৰত মোৰ পুৱাৰ নিত্যকৰ্ম',
        bn: 'বাড়িতে আমার সকালের রুটিন',
      },
      prompt: {
        en: 'Arrange your morning routine from waking up to packing for school!',
        hi: 'सुबह उठने से स्कूल जाने की तैयारी तक सही क्रम लगाएँ!',
        as: 'পুৱা সাৰ পোৱাৰ পৰা বিদ্যালয়লৈ সাজু হোৱালৈ সঠিক ক্ৰমত সজাওক!',
        bn: 'সকালে ঘুম থেকে ওঠা থেকে স্কুলের প্রস্তুতি পর্যন্ত সঠিক ক্রমে সাজাও!',
      },
      explanation: {
        en: 'A tidy morning routine helps children start the day fresh, clean, and right on time!',
        hi: 'अच्छी सुबह की दिनचर्या से दिन ताजगी, सफाई और समय के साथ शुरू होता है!',
        as: 'ভাল পুৱাৰ অভ্যাসে দিনটো সতেজতা আৰু সময়মতে আৰম্ভ কৰাত সহায় কৰে!',
        bn: 'ভালো সকালের অভ্যাস দিনটিকে সতেজ ও সময়মতো শুরু করতে সাহায্য করে!',
      },
      steps: [
        {
          id: 'mr-1',
          itemId: 'home-alarm-clock',
          emoji: '⏰',
          label: { en: 'Alarm Clock Rings', hi: 'अलार्म घड़ी बजती है', as: 'এলাৰ্ম ঘড়ী বাজে', bn: 'অ্যালার্ম ঘড়ি বাজে' },
          caption: { en: 'Wake up smiling on time', hi: 'समय पर मुस्कुराते हुए जागें', as: 'সময়মতে হাঁহিমুখে সাৰ পাওক', bn: 'সময়মতো হাসিমুখে ঘুম থেকে ওঠো' },
        },
        {
          id: 'mr-2',
          itemId: 'home-toothbrush',
          emoji: '🪥',
          label: { en: 'Brush Teeth Clean', hi: 'दाँत साफ करें', as: 'দাঁত ব্ৰাছ কৰা', bn: 'দাঁত মাজা' },
          caption: { en: 'Keep your smile bright and fresh', hi: 'दाँतों को चमकीला और साफ रखें', as: 'দাঁতবোৰ চকচকীয়া আৰু সতেজ ৰাখক', bn: 'দাঁত ঝকঝকে ও পরিষ্কার রাখো' },
        },
        {
          id: 'mr-3',
          itemId: 'home-comb',
          emoji: '💇',
          label: { en: 'Comb Hair Neatly', hi: 'बाल सँवारें', as: 'চুলি ফণিওৱা', bn: 'চুল আঁচড়ানো' },
          caption: { en: 'Look neat by the bathroom mirror', hi: 'शीशे के सामने बाल कंघी करें', as: 'আইনাৰ আগত চুলি ধুনীয়াকৈ ফণিওৱা', bn: 'আয়নার সামনে চুল গুছিয়ে নাও' },
        },
        {
          id: 'mr-4',
          itemId: 'home-lunchbox',
          emoji: '🍱',
          label: { en: 'Pack Tiffin Box', hi: 'टिफिन बॉक्स पैक करें', as: 'টিফিন বক্স সাজু কৰা', bn: 'টিফিন বক্স গোছানো' },
          caption: { en: 'Keep healthy snacks ready', hi: 'पौष्टिक नाश्ता साथ रखें', as: 'পুষ্টিকৰ টিফিন লগত লোৱা', bn: 'পুষ্টিকর টিফিন সাথে নাও' },
        },
        {
          id: 'mr-5',
          itemId: 'home-books',
          emoji: '🎒',
          label: { en: 'Ready to Learn!', hi: 'स्कूल के लिए तैयार!', as: 'পঢ়িবলৈ সাজু!', bn: 'স্কুলের জন্য তৈরি!' },
          caption: { en: 'Pick up books and head out happily', hi: 'किताबें लेकर खुशी-खुशी चलें', as: 'কিতাপ লৈ আনন্দেৰে ওলাই যাওক', bn: 'বই নিয়ে আনন্দে বেরিয়ে পড়ো' },
        },
      ],
    },
    {
      id: 'seq-roti-kitchen',
      categoryId: 'things-at-home',
      title: {
        en: 'Making Warm Rotis Safely',
        hi: 'सुरक्षित तरीके से गरम रोटी बनाना',
        as: 'নিৰাপদে গৰম ৰুটি বনোৱা',
        bn: 'নিরাপদে গরম রুটি বানানো',
      },
      prompt: {
        en: 'Put the safe kitchen steps from washing hands to eating dinner in order!',
        hi: 'हाथ धोने से लेकर खाना खाने तक रसोई के सुरक्षित चरणों को क्रम से लगाएँ!',
        as: 'হাত ধোৱাৰ পৰা খোৱালৈকে পাকঘৰৰ নিৰাপদ স্তৰবোৰ ক্ৰমত সজাওক!',
        bn: 'হাত ধোয়া থেকে খাওয়া পর্যন্ত রান্নাঘরের নিরাপদ ধাপগুলো ক্রমে সাজাও!',
      },
      explanation: {
        en: 'Kids can wash hands and help roll dough safely, while grown-ups handle the hot stove and pressure cooker!',
        hi: 'बच्चे हाथ धोकर रोटी बेलने में मदद कर सकते हैं, जबकि गरम चूल्हा केवल बड़े ही चलाते हैं!',
        as: 'শিশুৱে হাত ধুই ৰুটি বেলাত সহায় কৰিব পাৰে, কিন্তু গৰম চৌকা কেৱল ডাঙৰেহে ব্যৱহাৰ কৰে!',
        bn: 'ছোটরা হাত ধুয়ে রুটি বেলায় সাহায্য করতে পারে, আর গরম উনুন শুধু বড়রাই ব্যবহার করে!',
      },
      steps: [
        {
          id: 'rot-1',
          itemId: 'home-soap',
          emoji: '🧼',
          label: { en: 'Wash Hands with Soap', hi: 'साबुन से हाथ धोएँ', as: 'চাবোনেৰে হাত ধোৱা', bn: 'সাবান দিয়ে হাত ধোয়া' },
          caption: { en: 'Always start with clean hands', hi: 'हमेशा साफ हाथों से शुरुआत करें', as: 'সদায় চফা হাতেৰে আৰম্ভ কৰক', bn: 'সবসময় পরিষ্কার হাতে শুরু করো' },
        },
        {
          id: 'rot-2',
          itemId: 'home-rolling-pin',
          emoji: '🫓',
          label: { en: 'Roll Round Dough', hi: 'चकला-बेलन से बेलें', as: 'বেলনাৰে ৰুটি বেলা', bn: 'বেলুন-চাকিতে বেলা' },
          caption: { en: 'Flatten dough neatly on the board', hi: 'चकले पर गोल रोटी बेलें', as: 'কাঠৰ পীৰাত ঘূৰণীয়াকৈ বেলা', bn: 'চাকিতে গোল করে রুটি বেলা' },
        },
        {
          id: 'rot-3',
          itemId: 'home-stove',
          emoji: '🔥',
          label: { en: 'Grown-Up Cooks on Stove', hi: 'बड़े चूल्हे पर पकाते हैं', as: 'ডাঙৰে চৌকাত সেকে', bn: 'বড়রা উনুনে সেঁকে' },
          caption: { en: 'Adults only near hot flames!', hi: 'गरम चूल्हे के पास केवल बड़े!', as: 'গৰম চৌকাৰ ওচৰত কেৱল ডাঙৰ!', bn: 'গরম উনুনের কাছে শুধু বড়রা!' },
        },
        {
          id: 'rot-4',
          itemId: 'home-plate-spoon',
          emoji: '🍽️',
          label: { en: 'Serve on Dining Plate', hi: 'थाली में परोसें', as: 'কাঁহীত পৰিৱেশন কৰা', bn: 'থালায় পরিবেশন করা' },
          caption: { en: 'Enjoy warm food with family', hi: 'परिवार के साथ गरम भोजन करें', as: 'পৰিয়ালৰ সৈতে গৰম আহাৰ খাওক', bn: 'পরিবারের সঙ্গে গরম খাবার খাও' },
        },
        {
          id: 'rot-5',
          emoji: '🗑️',
          label: { en: 'Keep Home Tidy', hi: 'घर साफ रखें', as: 'ঘৰ চাফাকৈ ৰাখা', bn: 'বাড়ি পরিষ্কার রাখা' },
          caption: { en: 'Clear crumbs neatly after eating', hi: 'खाने के बाद सफाई में मदद करें', as: 'খোৱাৰ পাছত ঠাইখিনি চফা কৰক', bn: 'খাওয়ার পর জায়গাটা গুছিয়ে রাখো' },
        },
      ],
    },
  ],

  transport: [
    {
      id: 'seq-train-journey',
      categoryId: 'transport',
      title: {
        en: 'A Safe Train Journey',
        hi: 'सुरक्षित रेल यात्रा',
        as: 'এটি নিৰাপদ ৰে’ল যাত্ৰা',
        bn: 'একটি নিরাপদ ট্রেন যাত্রা',
      },
      prompt: {
        en: 'Arrange the safe steps of travelling by train from home to arrival!',
        hi: 'घर से निकलकर सुरक्षित रेल यात्रा के चरणों को सही क्रम में लगाएँ!',
        as: 'ঘৰৰ পৰা ওলাই নিৰাপদ ৰে’ল যাত্ৰাৰ স্তৰবোৰ সঠিক ক্ৰমত সজাওক!',
        bn: 'বাড়ি থেকে বের হয়ে নিরাপদ ট্রেন যাত্রার ধাপগুলো সঠিক ক্রমে সাজাও!',
      },
      explanation: {
        en: 'Good travellers pack ahead, wait behind the yellow safety line at the platform, board calmly with an adult, and enjoy the ride!',
        hi: 'समझदार यात्री प्लेटफॉर्म पर पीली लाइन के पीछे रुकते हैं और बड़ों के साथ शांति से ट्रेन में चढ़ते हैं!',
        as: 'সচেতন যাত্ৰীয়ে প্লেটফৰ্মৰ হালধীয়া ৰেখাৰ পিছত ৰয় আৰু ডাঙৰৰ সৈতে নিৰাপদে ৰে’লত উঠে!',
        bn: 'সচেতন যাত্রীরা প্ল্যাটফর্মের হলুদ দাগের পেছনে দাঁড়ায় ও বড়দের সঙ্গে নিরাপদে ট্রেনে ওঠে!',
      },
      steps: [
        {
          id: 'trn-1',
          emoji: '🧳',
          label: { en: 'Pack Travel Bag', hi: 'यात्रा का बैग पैक करें', as: 'ভ্ৰমণৰ মোনা সাজু কৰা', bn: 'ভ্রমণের ব্যাগ গোছানো' },
          caption: { en: 'Pack water bottle, snacks and ticket', hi: 'पानी की बोतल, नाश्ता और टिकट रखें', as: 'পানীৰ বটল, টিফিন আৰু টিকট লোৱা', bn: 'জলের বোতল, খাবার ও টিকিট নেওয়া' },
        },
        {
          id: 'trn-2',
          itemId: 'tr-auto-rickshaw',
          emoji: '🛺',
          label: { en: 'Reach the Station', hi: 'स्टेशन पहुँचना', as: 'ষ্টেচনত উপস্থিত হোৱা', bn: 'স্টেশনে পৌঁছানো' },
          caption: { en: 'Take a safe road ride to the station', hi: 'समय से पहले रेलवे स्टेशन पहुँचें', as: 'সময়মতে ৰে’ল ষ্টেচন পাওক', bn: 'সময়মতো রেল স্টেশনে পৌঁছানো' },
        },
        {
          id: 'trn-3',
          emoji: '⚠️',
          label: { en: 'Stand Behind Yellow Line', hi: 'पीली लाइन के पीछे रुकें', as: 'হালধীয়া ৰেখাৰ পিছত থকা', bn: 'হলুদ দাগের পেছনে দাঁড়ানো' },
          caption: { en: 'Wait safely away from railway tracks', hi: 'पटरी से दूर सुरक्षित खड़े रहें', as: 'ৰে’লপথৰ পৰা আঁতৰত নিৰাপদে ৰোৱা', bn: 'রেললাইন থেকে দূরে নিরাপদে দাঁড়ানো' },
        },
        {
          id: 'trn-4',
          itemId: 'tr-train',
          emoji: '🚆',
          label: { en: 'Board & Ride the Train', hi: 'ट्रेन में बैठकर सफर', as: 'ৰে’লত উঠি যাত্ৰা', bn: 'ট্রেনে চড়ে যাত্রা' },
          caption: { en: 'Watch fields and bridges pass by', hi: 'खिड़की से हरे खेत और पुल देखें', as: 'খিৰিকীৰে পথাৰ আৰু দলং চাওক', bn: 'জানলা দিয়ে মাঠ ও সেতু দেখা' },
        },
        {
          id: 'trn-5',
          emoji: '🏡',
          label: { en: 'Arrive Safely', hi: 'सुरक्षित पहुँचना', as: 'নিৰাপদে গন্তব্যত পোৱা', bn: 'নিরাপদে গন্তব্যে পৌঁছানো' },
          caption: { en: 'Step off carefully after the train stops', hi: 'ट्रेन रुकने के बाद सावधानी से उतरें', as: 'ৰে’ল ৰোৱাৰ পাছত সাৱধানে নামি যোৱা', bn: 'ট্রেন থামার পর সাবধানে নামা' },
        },
      ],
    },
    {
      id: 'seq-aeroplane-flight',
      categoryId: 'transport',
      title: {
        en: 'Taking Flight by Aeroplane',
        hi: 'हवाई जहाज की उड़ान',
        as: 'উৰাজাহাজৰ যাত্ৰা',
        bn: 'উড়োজাহাজে ভ্রমণ',
      },
      prompt: {
        en: 'Put the steps of an aeroplane flight in order from airport to landing!',
        hi: 'हवाई अड्डे से लैंडिंग तक हवाई यात्रा के चरणों को सही क्रम में रखें!',
        as: 'বিমানবন্দৰৰ পৰা অৱতৰণলৈ উৰাজাহাজ যাত্ৰাৰ স্তৰবোৰ সঠিক ক্ৰমত সজাওক!',
        bn: 'বিমানবন্দর থেকে অবতরণ পর্যন্ত উড়োজাহাজ যাত্রার ধাপগুলো সাজাও!',
      },
      explanation: {
        en: 'Aeroplanes roll down a long runway, lift smoothly above the clouds, fly swiftly across cities, and land safely!',
        hi: 'हवाई जहाज रनवे पर दौड़कर बादलों के ऊपर उड़ता है और सुरक्षित नीचे उतरता है!',
        as: 'উৰাজাহাজে ৰানৱে’ত দৌৰি মেঘৰ ওপৰেদি উৰি যায় আৰু নিৰাপদে অৱতৰণ কৰে!',
        bn: 'উড়োজাহাজ রানওয়ে দিয়ে ছুটে মেঘের ওপরে ওড়ে এবং নিরাপদে অবতরণ করে!',
      },
      steps: [
        {
          id: 'flt-1',
          emoji: '🎫',
          label: { en: 'Check In at Airport', hi: 'एयरपोर्ट पर चेक-इन', as: 'বিমানবন্দৰত চেক-ইন', bn: 'বিমানবন্দরে চেক-ইন' },
          caption: { en: 'Show boarding pass with grown-ups', hi: 'बड़ों के साथ बोर्डिंग पास दिखाएँ', as: 'ডাঙৰৰ সৈতে ব’ৰ্ডিং পাছ দেখুওৱা', bn: 'বড়দের সঙ্গে বোর্ডিং পাস দেখানো' },
        },
        {
          id: 'flt-2',
          emoji: '💺',
          label: { en: 'Fasten Seat Belt', hi: 'सीट बेल्ट बाँधें', as: 'ছীট বেল্ট বান্ধা', bn: 'সিটবেল্ট বাঁধা' },
          caption: { en: 'Buckle up safely in your seat', hi: 'अपनी सीट पर सुरक्षित बेल्ट बाँधें', as: 'নিজৰ আসনত ছীট বেল্ট বান্ধি লোৱা', bn: 'নিজের আসনে সিটবেল্ট বেঁধে নাও' },
        },
        {
          id: 'flt-3',
          itemId: 'tr-aeroplane',
          emoji: '🛫',
          label: { en: 'Take Off on Runway', hi: 'रनवे से उड़ान भरना', as: 'ৰানৱে’ৰ পৰা উৰা মৰা', bn: 'রানওয়ে থেকে উড্ডয়ন' },
          caption: { en: 'Speed down the runway into the sky', hi: 'रनवे पर तेज दौड़कर ऊपर उठना', as: 'ৰানৱে’ত বেগেৰে দৌৰি আকাশলৈ উঠা', bn: 'রানওয়েতে ছুটে আকাশে ওঠা' },
        },
        {
          id: 'flt-4',
          emoji: '☁️',
          label: { en: 'Soar Above Clouds', hi: 'बादलों के ऊपर उड़ना', as: 'ডাৱৰৰ ওপৰেদি উৰা', bn: 'মেঘের ওপরে ওড়া' },
          caption: { en: 'Look out at fluffy white clouds', hi: 'सफेद मुलायम बादलों के ऊपर सफर', as: 'বগা কোমল ডাৱৰৰ ওপৰেদি যাত্ৰা', bn: 'সাদা তুলোর মতো মেঘের ওপরে যাত্রা' },
        },
        {
          id: 'flt-5',
          emoji: '🛬',
          label: { en: 'Touch Down Safely', hi: 'सुरक्षित नीचे उतरना', as: 'নিৰাপদে অৱতৰণ কৰা', bn: 'নিরাপদে অবতরণ করা' },
          caption: { en: 'Wheels roll smoothly onto the runway', hi: 'पहिए धीरे से रनवे पर उतरते हैं', as: 'চকাবোৰ লাহেকৈ ৰানৱে’ত নামে', bn: 'চাকাগুলো আলতো করে রানওয়েতে নামে' },
        },
      ],
    },
  ],
};
