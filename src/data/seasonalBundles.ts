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
    seasonTag: { en: 'Spring & Rongali Bihu', hi: 'वसंत और रोंगाली बिहू', as: 'বসন্ত আৰু ৰঙালী বিহু' },
    ageRange: { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ' },
    pastelBg: 'bg-[#FCE7F3]',
    borderClass: 'border-pink-200',
    title: {
      en: 'Spring Blossoms & Bihu Nature Pack',
      hi: 'वसंत फूल और प्रकृति गतिविधि पैक',
      as: 'বসন্তৰ ফুল আৰু বিহু প্ৰকৃতি পেকেজ',
    },
    subtitle: {
      en: 'Celebrate blooming orchards, songbirds, Kopou orchids, petal counting, and trilingual spring words.',
      hi: 'खिलते फूल, पक्षी, पंखुड़ी गिनती और त्रिभाषी वसंत शब्दों के साथ आनंददायक अभ्यास।',
      as: 'কপৌফুল, বসন্তৰ চৰাই, পাহি গণনা আৰু ত্ৰিভাষিক বসন্তৰ শব্দৰ আনন্দময় অনুশীলন।',
    },
    highlights: [
      { en: '6 Trilingual Spring & Nature Picture Words', hi: '6 त्रिभाषी वसंत शब्द कार्ड', as: '৬টা ত্ৰিভাষিক বসন্তৰ শব্দ' },
      { en: 'Petal Counting & Butterfly Symmetry Sketch', hi: 'पंखुड़ी गिनती और तितली चित्रकला', as: 'পাহি গণনা আৰু পখিলা চিত্ৰকলা' },
      { en: 'Outdoor Leaf-Rubbing Craft Checklist', hi: 'पत्तों की छाप वाली हस्तकला गतिविधि', as: 'পাতৰ ছাপ লোৱা অফলাইন কাৰ্যকলাপ' },
    ],
    words: [
      { emoji: '🌺', en: 'Orchid (Kopou)', hi: 'ऑर्किड फूल', as: 'কপৌফুল' },
      { emoji: '🥁', en: 'Drum (Dhol)', hi: 'ढोल', as: 'ঢোল' },
      { emoji: '🦋', en: 'Butterfly', hi: 'तितली', as: 'পখিলা' },
      { emoji: '🐦', en: 'Cuckoo (Kuli)', hi: 'कोयल', as: 'কুলি চৰাই' },
      { emoji: '🌱', en: 'Sprout', hi: 'अंकुर', as: 'গজালি' },
      { emoji: '🌞', en: 'Sunshine', hi: 'धूप', as: 'ৰ’দালি' },
    ],
    miniChallenges: [
      { en: 'Count 5 flowers with 4 petals each. How many petals altogether? (Box: ___)', hi: '5 फूलों में हर एक में 4 पंखुड़ियाँ हैं। कुल कितनी पंखुड़ियाँ हुईं? (उत्तर: ___)', as: '৫ পাহ ফুলৰ প্ৰতিটোত ৪টাকৈ পাহি আছে। মুঠ কিমানটা পাহি? (উত্তৰ: ___)' },
      { en: 'Draw the matching right wing of a spring butterfly and colour both sides equally.', hi: 'वसंत तितली का दूसरा पंख पूरा बनाएँ और दोनों ओर एक जैसे रंग भरें।', as: 'পখিলাটোৰ আনটো পাখি আঁকি দুয়োফালে সমান ৰং পূৰাওক।' },
      { en: 'Write two happy sentences about your favourite spring flower or bird.', hi: 'अपने पसंदीदा वसंत फूल या पक्षी पर दो छोटे वाक्य लिखें।', as: 'আপোনাৰ প্ৰিয় বসন্তৰ ফুল বা চৰাইৰ বিষয়ে দুটা বাক্য লিখক।' },
    ],
    offlineCraft: {
      en: 'Nature Leaf Rubbing: Place 3 fallen leaves under plain paper and gently rub crayons sideways to reveal leaf veins!',
      hi: 'पत्ती छाप कला: कागज़ के नीचे 3 गिरी हुई पत्तियाँ रखें और क्रेयॉन से हल्के हाथ से रगड़कर उनकी रेखाएँ उभारें!',
      as: 'পাতৰ ছাপ চিত্ৰ: কাগজৰ তলত ৩টা সৰা পাত ৰাখি ক্ৰেয়নেৰে লাহেকৈ ঘঁহি পাতৰ শিৰা উলিয়াওক!',
    },
    linkedGames: ['colouring-book', 'living-plants-habitats', 'pattern-train'],
    linkedWorksheets: ['plant-body-senses-sheet', 'connect-dots-sheet', 'vocabulary-practice'],
  },
  {
    id: 'summer-space',
    emoji: '🚀',
    seasonTag: { en: 'Summer & Space', hi: 'गर्मी और अंतरिक्ष', as: 'গ্ৰীষ্ম আৰু মহাকাশ' },
    ageRange: { en: 'Ages 5–8', hi: '5–8 वर्ष', as: '৫–৮ বছৰ' },
    pastelBg: 'bg-[#E0F2FE]',
    borderClass: 'border-sky-200',
    title: {
      en: 'Summer Sunshine & Space Explorer Pack',
      hi: 'गर्मी की छुट्टी और अंतरिक्ष खोज पैक',
      as: 'গ্ৰীষ্মৰ বন্ধ আৰু মহাকাশ অভিযান পেকেজ',
    },
    subtitle: {
      en: 'Planet facts, cool fruit math problems, rocket countdowns, and stargazing home missions.',
      hi: 'ग्रहों की जानकारी, गर्मियों के फलों का गणित, रॉकेट उल्टी गिनती और तारे देखने का चार्ट।',
      as: 'গ্ৰহৰ তথ্য, গৰমৰ ফলৰ গণিত, ৰকেটৰ ওলোটা গণনা আৰু আকাশৰ তৰা চোৱাৰ তালিকা।',
    },
    highlights: [
      { en: '8-Planet Order & Fun Fact Mini-Sheet', hi: '8 ग्रहों का क्रम और रोचक तथ्य', as: '৮টা গ্ৰহৰ ক্ৰম আৰু আমোদজনক তথ্য' },
      { en: 'Mango & Watermelon Mental Math Sums', hi: 'आम व तरबूज़ के मज़ेदार गणित सवाल', as: 'আম আৰু তৰমুজৰ গণিত প্ৰশ্ন' },
      { en: 'Evening Sky Stargazing Checklist', hi: 'शाम के आकाश में तारे व चाँद खोजने की सूची', as: 'সন্ধিয়াৰ আকাশ চোৱাৰ চেকলিষ্ট' },
    ],
    words: [
      { emoji: '🪐', en: 'Planet', hi: 'ग्रह', as: 'গ্ৰহ' },
      { emoji: '🚀', en: 'Rocket', hi: 'रॉकेट', as: 'ৰকেট' },
      { emoji: '🥭', en: 'Mango', hi: 'आम', as: 'আম' },
      { emoji: '🍉', en: 'Watermelon', hi: 'तरबूज़', as: 'তৰমুজ' },
      { emoji: '🌙', en: 'Crescent Moon', hi: 'अर्धचंद्र', as: 'কাঁচিজোন' },
      { emoji: '⭐', en: 'Constellation', hi: 'तारामंडल', as: 'নক্ষত্ৰমণ্ডল' },
    ],
    miniChallenges: [
      { en: 'Rocket Countdown: Write numbers backwards from 20 to 1, then shout BLAST OFF!', hi: 'रॉकेट उल्टी गिनती: 20 से 1 तक उल्टी गिनती लिखें!', as: 'ৰকেট ওলোটা গণনা: ২০ৰ পৰা ১লৈ ওলোটাকৈ লিখক!' },
      { en: 'Name the 3rd planet from the Sun (___) and the largest planet with a Great Red Spot (___).', hi: 'सूरज से तीसरा ग्रह (___) और सबसे बड़ा ग्रह (___) लिखें।', as: 'সূৰ্যৰ পৰা ৩য় গ্ৰহ (___) আৰু আটাইতকৈ ডাঙৰ গ্ৰহ (___) লিখক।' },
      { en: 'Summer Fruit Stall: 1 mango costs ₹15. How much do 3 mangoes cost? (___)', hi: 'फल की दुकान: 1 आम ₹15 का है। 3 आम कितने के होंगे? (___)', as: 'ফলৰ দোকান: ১টা আম ₹১৫। ৩টা আমৰ দাম কিমান? (___)' },
    ],
    offlineCraft: {
      en: 'Paper Straw Rocket: Roll a strip of paper around a pencil, tape one end closed, add paper fins, and blow through a straw to launch!',
      hi: 'कागज़ का रॉकेट: पेंसिल पर कागज़ लपेटकर एक सिरा बंद करें, पंख लगाएँ और स्ट्रॉ से फूँककर उड़ाएँ!',
      as: 'কাগজৰ ৰকেট: পেঞ্চিলত কাগজ মেৰিয়াই এটা মূৰ বন্ধ কৰক, পাখি লগাওক আৰু ষ্ট্ৰ’ৰে ফুঁৱাই উৰুৱাওক!',
    },
    linkedGames: ['solar-system', 'reverse-counting', 'adaptive-mental-math'],
    linkedWorksheets: ['solar-safety-habits-sheet', 'skip-counting-sheet', 'fractions-money-sheet'],
  },
  {
    id: 'monsoon-brain',
    emoji: '🌧️',
    seasonTag: { en: 'Monsoon & Rainy Day', hi: 'मानसून और बारिश के दिन', as: 'বাৰিষা আৰু বৰষুণৰ দিন' },
    ageRange: { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ' },
    pastelBg: 'bg-[#DCFCE7]',
    borderClass: 'border-emerald-200',
    title: {
      en: 'Monsoon Rainy-Day Brain & Water Pack',
      hi: 'मानसून दिमागी खेल और जल चक्र पैक',
      as: 'বাৰিষাৰ মগজুৰ খেল আৰু জলচক্ৰ পেকেজ',
    },
    subtitle: {
      en: 'Cozy indoor puzzles, water-cycle diagrams, frog skip-counting, and paper-boat craft fun.',
      hi: 'घर के अंदर की पहेलियाँ, जल चक्र, मेंढक छलांग गिनती और कागज़ की नाव बनाने की गतिविधि।',
      as: 'ঘৰৰ ভিতৰত খেলা সাঁথৰ, জলচক্ৰ, ভেকুলীৰ জঁপিয়াই গণনা আৰু কাগজৰ নাও সজাৰ আনন্দ।',
    },
    highlights: [
      { en: 'Water Cycle 4-Step Story & Diagram', hi: 'जल चक्र के 4 आसान चरण', as: 'জলচক্ৰৰ ৪টা সহজ স্তৰ' },
      { en: 'Raindrop Pattern & Indoor Logic Riddles', hi: 'बारिश की बूँदों के पैटर्न व पहेलियाँ', as: 'বৰষুণৰ টোপালৰ আৰ্হি আৰু সাঁথৰ' },
      { en: 'Fold-a-Paper-Boat Float Experiment', hi: 'कागज़ की नाव और तैरने-डूबने का प्रयोग', as: 'কাগজৰ নাও ভাঁহি থকাৰ বিজ্ঞান পৰীক্ষা' },
    ],
    words: [
      { emoji: '☔', en: 'Umbrella', hi: 'छाता', as: 'ছাতি' },
      { emoji: '🐸', en: 'Frog', hi: 'मेंढक', as: 'ভেকুলী' },
      { emoji: '🌈', en: 'Rainbow', hi: 'इंद्रधनुष', as: 'ৰামধেনু' },
      { emoji: '⛵', en: 'Paper Boat', hi: 'कागज़ की नाव', as: 'কাগজৰ নাও' },
      { emoji: '☁️', en: 'Raincloud', hi: 'बादल', as: 'ডাৱৰ' },
      { emoji: '🦚', en: 'Peacock', hi: 'मोर', as: 'ময়ূৰ' },
    ],
    miniChallenges: [
      { en: 'Rainbow Colours: List all 7 colours of the rainbow in order (VIBGYOR).', hi: 'इंद्रधनुष के सातों रंग क्रम से लिखें।', as: 'ৰামধেনুৰ সাতোটা ৰং ক্ৰমত লিখক।' },
      { en: 'Frog Hops: Complete the lily-pad jump by 5s: 5, 10, ___, 20, ___, 30.', hi: 'मेंढक की 5-5 की छलांग पूरी करें: 5, 10, ___, 20, ___, 30।', as: '৫কৈ জঁপিয়াই পূৰণ কৰক: ৫, ১০, ___, ২০, ___, ৩০।' },
      { en: 'Sink or Float: Predict 3 items at home that float on water and 3 that sink!', hi: 'तैरना या डूबना: घर की 3 तैरने वाली और 3 डूबने वाली चीज़ों के नाम लिखें।', as: 'ভাহে নে ডুবে: পানীত ভাহি থকা ৩টা আৰু ডুবি যোৱা ৩টা বস্তুৰ নাম লিখক।' },
    ],
    offlineCraft: {
      en: 'Paper Boat Float Test: Fold two paper boats and gently test how many dry beans or coins each boat can carry in a tub of water!',
      hi: 'कागज़ की नाव प्रयोग: दो कागज़ की नावें बनाएँ और पानी के टब में गिनें कि नाव कितने सिक्के संभाल सकती है!',
      as: 'কাগজৰ নাও পৰীক্ষা: দুখন কাগজৰ নাও সাজি পানীৰ বাল্টিত কিমানটা মুদ্ৰা কঢ়িয়াব পাৰে পৰীক্ষা কৰক!',
    },
    linkedGames: ['seasons-weather', 'adaptive-science-logic', 'path-maze'],
    linkedWorksheets: ['water-cycle-ecosystems-sheet', 'garden-maze-sudoku-sheet', 'pattern-sizes-sheet'],
  },
  {
    id: 'autumn-festivals',
    emoji: '🪔',
    seasonTag: { en: 'Autumn & Festivals', hi: 'शरद और त्योहार', as: 'শৰৎ আৰু উৎসৱ' },
    ageRange: { en: 'Ages 4–8', hi: '4–8 वर्ष', as: '৪–৮ বছৰ' },
    pastelBg: 'bg-[#FEF3C7]',
    borderClass: 'border-amber-200',
    title: {
      en: 'Autumn Lights & Festival Craft Pack',
      hi: 'शरद उत्सव, दीये और रंगोली पैक',
      as: 'শৰতৰ পোহৰ আৰু উৎসৱৰ কলা পেকেজ',
    },
    subtitle: {
      en: 'Geometric rangoli patterns, lantern symmetry, sweet-sharing fractions, and family kindness notes.',
      hi: 'रंगोली के ज्यामितीय पैटर्न, लालटेन कला, मिठाई बाँटने के भिन्न और परिवार के लिए धन्यवाद कार्ड।',
      as: 'ৰংগোলীৰ জ্যামিতিক আৰ্হি, চাকিৰ চিত্ৰ, মিঠাই ভগোৱা অংক আৰু পৰিয়ালৰ শুভেচ্ছা পত্ৰ।',
    },
    highlights: [
      { en: 'Rangoli Shapes & Pattern Grid Art', hi: 'रंगोली आकार और पैटर्न ग्रिड', as: 'ৰংগোলী আকৃতি আৰু আৰ্হি গ্ৰীড' },
      { en: 'Festival Sweets Sharing Math', hi: 'मिठाई बाँटने के बराबर भाग सवाल', as: 'মিঠাই সমানে ভগোৱাৰ গণিত' },
      { en: 'Kindness & Gratitude Family Card', hi: 'परिवार के लिए आभार व शुभ संदेश कार्ड', as: 'পৰিয়ালৰ বাবে মৰমৰ শুভেচ্ছা কাৰ্ড' },
    ],
    words: [
      { emoji: '🪔', en: 'Clay Lamp (Diya)', hi: 'दीया', as: 'মাটিৰ চাকি' },
      { emoji: '🏮', en: 'Lantern', hi: 'लालटेन', as: 'আকাশবন্তি' },
      { emoji: '🌼', en: 'Marigold', hi: 'गेंदा फूल', as: 'নাৰ্জী ফুল' },
      { emoji: '🍬', en: 'Sweets', hi: 'मिठाई', as: 'মিঠাই' },
      { emoji: '🌾', en: 'Harvest', hi: 'फ़सल', as: 'শস্য' },
      { emoji: '🤝', en: 'Sharing', hi: 'बाँटना', as: 'ভগাই লোৱা' },
    ],
    miniChallenges: [
      { en: 'Rangoli Pattern: Circle, Star, Triangle, Circle, Star, ___ — draw the next 3 shapes!', hi: 'रंगोली पैटर्न: गोला, तारा, त्रिभुज, गोला, तारा, ___ — अगले 3 आकार बनाएँ!', as: 'ৰংগোলী আৰ্হি: বৃত্ত, তৰা, ত্ৰিভুজ, বৃত্ত, তৰা, ___ — পাছৰ ৩টা আকৃতি আঁকক!' },
      { en: 'Sweet Box: 16 laddoos are packed equally in 4 boxes. How many laddoos in each box? (___)', hi: 'मिठाई का डिब्बा: 16 लड्डू 4 डिब्बों में बराबर रखे गए। हर डिब्बे में कितने लड्डू? (___)', as: 'মিঠাইৰ বাকচ: ১৬টা লাড়ু ৪টা বাকচত সমানে ভৰালে প্ৰতিটোত কিমানটা? (___)' },
      { en: 'Write 3 things you are thankful for this season!', hi: 'इस मौसम में ऐसी 3 बातें लिखें जिनके लिए आप आभारी हैं!', as: 'এই ঋতুত আপুনি কৃতজ্ঞ হোৱা ৩টা কথা লিখক!' },
    ],
    offlineCraft: {
      en: 'Paper Lantern Craft: Fold colourful A4 paper lengthwise, cut parallel slits from the folded edge (stop 2cm early), unfold, roll into a cylinder and tape!',
      hi: 'कागज़ की लालटेन: रंगीन कागज़ को बीच से मोड़कर समानांतर कट लगाएँ, खोलकर गोल घुमाएँ और हैंडल चिपकाएँ!',
      as: 'কাগজৰ আকাশবন্তি: ৰঙীন কাগজ ভাঁজ কৰি সমান্তৰালকৈ কাটি মেলি ঘূৰণীয়াকৈ আঠা লগাওক!',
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
        <div class="word-sub">${escapeHtml(w.en)} · ${escapeHtml(w.hi)} · ${escapeHtml(w.as)}</div>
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
  <h2>Trilingual Word Cards (EN · HI · AS)</h2>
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
