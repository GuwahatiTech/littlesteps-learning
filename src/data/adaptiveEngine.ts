import { AdaptiveTier, Language, LocalizedText, tText } from '../types/learning';

export type AdaptiveDomainId =
  | 'adaptive-mental-math'
  | 'adaptive-reading-grammar'
  | 'adaptive-fractions-money'
  | 'adaptive-science-logic';

export interface AdaptiveState {
  tier: AdaptiveTier;
  correctStreak: number;
  missStreak: number;
  highestTierReached: AdaptiveTier;
  tierHistory: AdaptiveTier[];
}

export interface AdaptiveQuestion {
  id: string;
  tier: AdaptiveTier;
  emoji: string;
  skillTag: LocalizedText;
  passage?: LocalizedText;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  hint: LocalizedText;
  explanation: LocalizedText;
}

export function createInitialAdaptiveState(startTier: AdaptiveTier = 1): AdaptiveState {
  return {
    tier: startTier,
    correctStreak: 0,
    missStreak: 0,
    highestTierReached: startTier,
    tierHistory: [startTier],
  };
}

/**
 * Pure adaptive step transition:
 * - 2 consecutive correct answers step UP a tier (max 3)
 * - 2 consecutive misses gently step DOWN a tier (min 1)
 */
export function computeAdaptiveStep(
  state: AdaptiveState,
  wasCorrect: boolean
): { nextState: AdaptiveState; direction: 'up' | 'down' | 'stay' } {
  let nextTier: AdaptiveTier = state.tier;
  let correctStreak = wasCorrect ? state.correctStreak + 1 : 0;
  let missStreak = wasCorrect ? 0 : state.missStreak + 1;
  let direction: 'up' | 'down' | 'stay' = 'stay';

  if (correctStreak >= 2 && state.tier < 3) {
    nextTier = (state.tier + 1) as AdaptiveTier;
    correctStreak = 0;
    direction = 'up';
  } else if (missStreak >= 2 && state.tier > 1) {
    nextTier = (state.tier - 1) as AdaptiveTier;
    missStreak = 0;
    direction = 'down';
  }

  const highestTierReached =
    nextTier > state.highestTierReached ? nextTier : state.highestTierReached;

  return {
    direction,
    nextState: {
      tier: nextTier,
      correctStreak,
      missStreak,
      highestTierReached,
      tierHistory: [...state.tierHistory, nextTier],
    },
  };
}

export function getTierLabel(tier: AdaptiveTier, language: Language): string {
  const labels: Record<AdaptiveTier, LocalizedText> = {
    1: { en: 'Level 1 · Warm-Up', hi: 'स्तर 1 · शुरुआत', as: 'স্তৰ ১ · আৰম্ভণি', bn: 'স্তর ১ · প্রস্তুতি' },
    2: { en: 'Level 2 · Explorer', hi: 'स्तर 2 · खोजकर्ता', as: 'স্তৰ ২ · অনুসন্ধানী', bn: 'স্তর ২ · অভিযাত্রী' },
    3: { en: 'Level 3 · Master', hi: 'स्तर 3 · मास्टर', as: 'স্তৰ ৩ · পাৰ্গত', bn: 'স্তর ৩ · মাস্টার' },
  };
  return tText(labels[tier], language);
}

const MENTAL_MATH_BANK: AdaptiveQuestion[] = [
  // Tier 1
  {
    id: 'mm-1a',
    tier: 1,
    emoji: '🧮',
    skillTag: { en: 'Two-Digit Addition', hi: 'दो-अंकों का जोड़', as: 'দুই অংকৰ যোগ', bn: 'দুই অঙ্কের যোগ' },
    prompt: { en: 'What is 14 + 12?', hi: '14 + 12 कितने होते हैं?', as: '১৪ + ১২ কিমান হয়?', bn: '১৪ + ১২ কত হয়?' },
    options: [
      { en: '24', hi: '24', as: '২৪', bn: '২৪' },
      { en: '26', hi: '26', as: '২৬', bn: '২৬' },
      { en: '28', hi: '28', as: '২৮', bn: '২৮' },
      { en: '22', hi: '22', as: '২২', bn: '২২' },
    ],
    correctIndex: 1,
    hint: { en: 'Add tens (10 + 10 = 20) and ones (4 + 2 = 6).', hi: 'दहाई (10+10=20) और इकाई (4+2=6) जोड़ें।', as: 'দহক (১০+১০=২০) আৰু একক (৪+২=৬) যোগ কৰক।', bn: 'দশক (১০+১০=২০) আর একক (৪+২=৬) যোগ করো।' },
    explanation: { en: '14 + 12 = 26!', hi: '14 + 12 = 26!', as: '১৪ + ১২ = ২৬!', bn: '১৪ + ১২ = ২৬!' },
  },
  {
    id: 'mm-1b',
    tier: 1,
    emoji: '🍎',
    skillTag: { en: 'Mental Subtraction', hi: 'मानसिक घटाव', as: 'মৌখিক বিয়োগ', bn: 'মানসিক বিয়োগ' },
    prompt: { en: 'Riya had 25 apples and shared 8. How many are left?', hi: 'रिया के पास 25 सेब थे, उसने 8 बाँट दिए। कितने बचे?', as: 'ৰিয়াৰ ২৫টা আপেল আছিল, ৮টা ভগাই দিলে। কিমান থাকিল?', bn: 'রিয়ার কাছে ২৫টি আপেল ছিল, সে ৮টি ভাগ করে দিল। কয়টি রইল?' },
    options: [
      { en: '15', hi: '15', as: '১৫', bn: '১৫' },
      { en: '17', hi: '17', as: '১৭', bn: '১৭' },
      { en: '19', hi: '19', as: '১৯', bn: '১৯' },
      { en: '16', hi: '16', as: '১৬', bn: '১৬' },
    ],
    correctIndex: 1,
    hint: { en: 'Take away 5 to reach 20, then take away 3 more.', hi: '25 में से पहले 5 घटाकर 20 पर आएँ, फिर 3 और घटाएँ।', as: '২৫ৰ পৰা ৫ বাদ দি ২০ কৰক, তাৰপাছত ৩ বাদ দিয়ক।', bn: '২৫ থেকে আগে ৫ বাদ দিয়ে ২০ করো, তারপর আরও ৩ বাদ দাও।' },
    explanation: { en: '25 − 8 = 17 apples left.', hi: '25 − 8 = 17 सेब बचे।', as: '২৫ − ৮ = ১৭টা আপেল থাকিল।', bn: '২৫ − ৮ = ১৭টি আপেল রইল।' },
  },
  {
    id: 'mm-1c',
    tier: 1,
    emoji: '🐸',
    skillTag: { en: 'Early Tables (×2, ×5)', hi: 'पहाड़े (×2, ×5)', as: 'নেওতা (×২, ×৫)', bn: 'নামতা (×২, ×৫)' },
    prompt: { en: '4 baskets have 5 mangoes each. How many mangoes in total?', hi: '4 टोकरियों में हर एक में 5 आम हैं। कुल कितने आम हुए?', as: '৪টা খৰাহীত প্ৰতিটোত ৫টাকৈ আম আছে। মুঠ কিমানটা আম?', bn: '৪টি ঝুড়ির প্রতিটিতে ৫টি করে আম আছে। মোট কয়টি আম হলো?' },
    options: [
      { en: '15', hi: '15', as: '১৫', bn: '১৫' },
      { en: '25', hi: '25', as: '২৫', bn: '২৫' },
      { en: '20', hi: '20', as: '২০', bn: '২০' },
      { en: '9', hi: '9', as: '৯', bn: '৯' },
    ],
    correctIndex: 2,
    hint: { en: 'Skip count by 5 four times: 5, 10, 15, ...', hi: '5-5 करके चार बार गिनें: 5, 10, 15, ...', as: '৫কৈ চাৰিবাৰ গণক: ৫, ১০, ১৫, ...', bn: '৫ করে চারবার গোনো: ৫, ১০, ১৫, ...' },
    explanation: { en: '4 × 5 = 20 mangoes!', hi: '4 × 5 = 20 आम!', as: '৪ × ৫ = ২০টা আম!', bn: '৪ × ৫ = ২০টি আম!' },
  },
  // Tier 2
  {
    id: 'mm-2a',
    tier: 2,
    emoji: '🚀',
    skillTag: { en: 'Multiplication Tables', hi: 'गुणा के पहाड़े', as: 'পূৰণ নেওতা', bn: 'গুণের নামতা' },
    prompt: { en: 'What is 6 × 7?', hi: '6 × 7 का मान क्या होगा?', as: '৬ × ৭ কিমান হয়?', bn: '৬ × ৭ কত হয়?' },
    options: [
      { en: '36', hi: '36', as: '৩৬', bn: '৩৬' },
      { en: '42', hi: '42', as: '৪২', bn: '৪২' },
      { en: '48', hi: '48', as: '৪৮', bn: '৪৮' },
      { en: '40', hi: '40', as: '৪০', bn: '৪০' },
    ],
    correctIndex: 1,
    hint: { en: 'Start from 6 × 5 = 30, then add two more 6s (+12).', hi: '6 × 5 = 30 में दो बार 6 (+12) और जोड़ें।', as: '৬ × ৫ = ৩০ৰ লগত ১২ যোগ কৰক।', bn: '৬ × ৫ = ৩০-এর সঙ্গে আরও দুটি ৬ (+১২) যোগ করো।' },
    explanation: { en: '6 × 7 = 42!', hi: '6 × 7 = 42!', as: '৬ × ৭ = ৪২!', bn: '৬ × ৭ = ৪২!' },
  },
  {
    id: 'mm-2b',
    tier: 2,
    emoji: '🍪',
    skillTag: { en: 'Equal Sharing (Division)', hi: 'बराबर बाँटना (भाग)', as: 'সমান ভাগ (হৰণ)', bn: 'সমান ভাগ (ভাগ)' },
    prompt: { en: 'Share 24 cookies equally among 4 friends. How many does each friend get?', hi: '24 बिस्कुट 4 दोस्तों में बराबर बाँटें। हर दोस्त को कितने मिलेंगे?', as: '২৪টা বিস্কুট ৪জন বন্ধুৰ মাজত সমানে ভগালে প্ৰতিজনে কিমান পাব?', bn: '২৪টি বিস্কুট ৪ জন বন্ধুর মধ্যে সমান ভাগ করলে প্রত্যেকে কয়টি পাবে?' },
    options: [
      { en: '5', hi: '5', as: '৫', bn: '৫' },
      { en: '8', hi: '8', as: '৮', bn: '৮' },
      { en: '6', hi: '6', as: '৬', bn: '৬' },
      { en: '7', hi: '7', as: '৭', bn: '৭' },
    ],
    correctIndex: 2,
    hint: { en: 'Think: 4 times what number equals 24?', hi: 'सोचें: 4 को किस संख्या से गुणा करने पर 24 आता है?', as: 'ভাবক: ৪ক কিহেৰে পূৰণ কৰিলে ২৪ হয়?', bn: 'ভাবো তো: ৪-কে কত দিয়ে গুণ করলে ২৪ হয়?' },
    explanation: { en: '24 ÷ 4 = 6 cookies each.', hi: '24 ÷ 4 = 6 बिस्कुट।', as: '২৪ ÷ ৪ = ৬টা বিস্কুট।', bn: '২৪ ÷ ৪ = ৬টি করে বিস্কুট।' },
  },
  {
    id: 'mm-2c',
    tier: 2,
    emoji: '🎯',
    skillTag: { en: 'Missing Addend', hi: 'लुप्त संख्या खोजें', as: 'খালী সংখ্যা বিচৰা', bn: 'লুকানো সংখ্যা খোঁজো' },
    prompt: { en: 'Fill the missing number: 38 + ___ = 65', hi: 'खाली जगह भरें: 38 + ___ = 65', as: 'খালী ঠাই পূৰণ কৰক: ৩৮ + ___ = ৬৫', bn: 'খালি ঘর পূরণ করো: ৩৮ + ___ = ৬৫' },
    options: [
      { en: '27', hi: '27', as: '২৭', bn: '২৭' },
      { en: '25', hi: '25', as: '২৫', bn: '২৫' },
      { en: '37', hi: '37', as: '৩৭', bn: '৩৭' },
      { en: '23', hi: '23', as: '২৩', bn: '২৩' },
    ],
    correctIndex: 0,
    hint: { en: '38 + 2 = 40, and 40 + 25 = 65. Add 2 + 25!', hi: '38 से 40 तक 2, और 40 से 65 तक 25। दोनों जोड़ें!', as: '৩৮ৰ পৰা ৪০লৈ ২, আৰু ৪০ৰ পৰা ৬৫লৈ ২৫। মুঠ ২৭!', bn: '৩৮ থেকে ৪০ হলো ২, আর ৪০ থেকে ৬৫ হলো ২৫। ২ + ২৫ যোগ করো!' },
    explanation: { en: '38 + 27 = 65!', hi: '38 + 27 = 65!', as: '৩৮ + ২৭ = ৬৫!', bn: '৩৮ + ২৭ = ৬৫!' },
  },
  // Tier 3
  {
    id: 'mm-3a',
    tier: 3,
    emoji: '🏆',
    skillTag: { en: 'Two-Step Word Problem', hi: 'दो-चरणीय शब्द प्रश्न', as: 'দুটা স্তৰৰ গণিত প্ৰশ্ন', bn: 'দুই ধাপের অঙ্ক' },
    prompt: { en: 'A bookshelf has 3 shelves with 9 books each. If 5 books are borrowed, how many remain?', hi: 'एक अलमारी में 3 शेल्फ़ हैं, हर एक में 9 किताबें हैं। 5 किताबें ले जाने के बाद कितनी बचीं?', as: 'এটা আলমাৰীৰ ৩টা খাপত প্ৰতিটোত ৯খনকৈ কিতাপ আছে। ৫খন নিলে কিমান থাকিব?', bn: 'একটি বুকশেলফের ৩টি তাকে ৯টি করে বই আছে। ৫টি বই ধার নিলে কয়টি বই রইল?' },
    options: [
      { en: '27', hi: '27', as: '২৭', bn: '২৭' },
      { en: '22', hi: '22', as: '২২', bn: '২২' },
      { en: '24', hi: '24', as: '২৪', bn: '২৪' },
      { en: '32', hi: '32', as: '৩২', bn: '৩২' },
    ],
    correctIndex: 1,
    hint: { en: 'First multiply 3 × 9, then subtract 5.', hi: 'पहले 3 × 9 निकालें, फिर 5 घटाएँ।', as: 'প্ৰথমে ৩ × ৯ উলিয়াওক, তাৰপাছত ৫ বিয়োগ কৰক।', bn: 'আগে ৩ × ৯ গুণ করো, তারপর ৫ বিয়োগ করো।' },
    explanation: { en: '3 × 9 = 27, and 27 − 5 = 22 books!', hi: '3 × 9 = 27, फिर 27 − 5 = 22 किताबें!', as: '৩ × ৯ = ২৭, আৰু ২৭ − ৫ = ২২খন কিতাপ!', bn: '৩ × ৯ = ২৭, আর ২৭ − ৫ = ২২টি বই!' },
  },
  {
    id: 'mm-3b',
    tier: 3,
    emoji: '⚡',
    skillTag: { en: 'Tables ×8 & ×9', hi: '8 व 9 के पहाड़े', as: '৮ আৰু ৯ৰ নেওতা', bn: '৮ ও ৯-এর নামতা' },
    prompt: { en: 'What is 8 × 9?', hi: '8 × 9 कितने होते हैं?', as: '৮ × ৯ কিমান হয়?', bn: '৮ × ৯ কত হয়?' },
    options: [
      { en: '64', hi: '64', as: '৬৪', bn: '৬৪' },
      { en: '72', hi: '72', as: '৭২', bn: '৭২' },
      { en: '81', hi: '81', as: '৮১', bn: '৮১' },
      { en: '68', hi: '68', as: '৬৮', bn: '৬৮' },
    ],
    correctIndex: 1,
    hint: { en: '8 × 10 = 80. Take away one 8!', hi: '8 × 10 = 80 में से एक 8 घटा दें।', as: '৮ × ১০ = ৮০ৰ পৰা ৮ বিয়োগ কৰক।', bn: '৮ × ১০ = ৮০ থেকে একটি ৮ বাদ দাও!' },
    explanation: { en: '8 × 9 = 72!', hi: '8 × 9 = 72!', as: '৮ × ৯ = ৭২!', bn: '৮ × ৯ = ৭২!' },
  },
  {
    id: 'mm-3c',
    tier: 3,
    emoji: '🌟',
    skillTag: { en: 'Division + Addition', hi: 'भाग और जोड़', as: 'হৰণ আৰু যোগ', bn: 'ভাগ ও যোগ' },
    prompt: { en: 'What is (56 ÷ 7) + 15?', hi: '(56 ÷ 7) + 15 का उत्तर क्या है?', as: '(৫৬ ÷ ৭) + ১৫ কিমান হ’ব?', bn: '(৫৬ ÷ ৭) + ১৫ কত হবে?' },
    options: [
      { en: '21', hi: '21', as: '২১', bn: '২১' },
      { en: '23', hi: '23', as: '২৩', bn: '২৩' },
      { en: '25', hi: '25', as: '২৫', bn: '২৫' },
      { en: '24', hi: '24', as: '২৪', bn: '২৪' },
    ],
    correctIndex: 1,
    hint: { en: '7 × 8 = 56, so 56 ÷ 7 = 8. Now add 15!', hi: '56 ÷ 7 = 8 होता है। अब 8 + 15 जोड़ें!', as: '৫৬ ÷ ৭ = ৮। এতিয়া ৮ + ১৫ যোগ কৰক!', bn: '৭ × ৮ = ৫৬, তাই ৫৬ ÷ ৭ = ৮। এবার ৮ + ১৫ যোগ করো!' },
    explanation: { en: '8 + 15 = 23!', hi: '8 + 15 = 23!', as: '৮ + ১৫ = ২৩!', bn: '৮ + ১৫ = ২৩!' },
  },
];

const READING_GRAMMAR_BANK: AdaptiveQuestion[] = [
  // Tier 1
  {
    id: 'rg-1a',
    tier: 1,
    emoji: '📖',
    skillTag: { en: 'Short Story Reading', hi: 'छोटी कहानी समझना', as: 'চুটি গল্প পঢ়ি বুজা', bn: 'ছোট গল্প পড়া ও বোঝা' },
    passage: {
      en: 'Milo the puppy found a shiny blue ball under the mango tree and wagged his tail.',
      hi: 'मीलो पिल्ले को आम के पेड़ के नीचे एक चमकती नीली गेंद मिली और उसने अपनी पूँछ हिलाई।',
      as: 'মিলো কুকুৰ পোৱালিটোৱে আম গছৰ তলত এটা নীলা বল পালে আৰু নেজ লৰালে।',
      bn: 'মিলো কুকুরছানাটি আমগাছের নিচে একটি চকচকে নীল বল খুঁজে পেল আর খুশিতে লেজ নাড়ল।',
    },
    prompt: {
      en: 'Where did Milo find the blue ball?',
      hi: 'मीलो को नीली गेंद कहाँ मिली?',
      as: 'মিলোৱে নীলা বলটো ক’ত পালে?',
      bn: 'মিলো নীল বলটি কোথায় খুঁজে পেল?',
    },
    options: [
      { en: 'Inside the house', hi: 'घर के अंदर', as: 'ঘৰৰ ভিতৰত', bn: 'ঘরের ভেতরে' },
      { en: 'Under the mango tree', hi: 'आम के पेड़ के नीचे', as: 'আম গছৰ তলত', bn: 'আমগাছের নিচে' },
      { en: 'Near the river', hi: 'नदी के पास', as: 'নদীৰ কাষত', bn: 'নদীর ধারে' },
      { en: 'On the roof', hi: 'छत पर', as: 'ছাদৰ ওপৰত', bn: 'ছাদের ওপরে' },
    ],
    correctIndex: 1,
    hint: { en: 'Look at the middle of the sentence.', hi: 'वाक्य के बीच में ध्यान से पढ़ें।', as: 'বাক্যটোৰ মাজৰ অংশটো মন দি পঢ়ক।', bn: 'বাক্যটির মাঝের অংশ ভালো করে পড়ো।' },
    explanation: { en: 'Milo found the ball under the mango tree!', hi: 'मीलो को गेंद आम के पेड़ के नीचे मिली!', as: 'মিলোৱে বলটো আম গছৰ তলত পালে!', bn: 'মিলো আমগাছের নিচে বলটি খুঁজে পেল!' },
  },
  {
    id: 'rg-1b',
    tier: 1,
    emoji: '🏃',
    skillTag: { en: 'Action Words (Verbs)', hi: 'क्रिया शब्द', as: 'ক্ৰিয়া শব্দ', bn: 'ক্রিয়াপদ (কাজের শব্দ)' },
    prompt: {
      en: 'Which word is an action word (verb) in: "The green frog jumps high"?',
      hi: '"हरा मेंढक ऊँचा कूदता है" — इसमें काम बताने वाला शब्द (क्रिया) कौन सा है?',
      as: '"সেউজীয়া ভেকুলীটো ওপৰলৈ জঁপিয়াইছে" — ইয়াত কাম বুজোৱা শব্দ কোনটো?',
      bn: '"সবুজ ব্যাঙটি উঁচুতে লাফায়" — এই বাক্যে কাজের শব্দ (ক্রিয়াপদ) কোনটি?',
    },
    options: [
      { en: 'green', hi: 'हरा', as: 'সেউজীয়া', bn: 'সবুজ' },
      { en: 'frog', hi: 'मेंढक', as: 'ভেকুলীটো', bn: 'ব্যাঙটি' },
      { en: 'jumps', hi: 'कूदता है', as: 'জঁপিয়াইছে', bn: 'লাফায়' },
      { en: 'high', hi: 'ऊँचा', as: 'ওপৰলৈ', bn: 'উঁচুতে' },
    ],
    correctIndex: 2,
    hint: { en: 'What is the frog doing?', hi: 'मेंढक क्या काम कर रहा है?', as: 'ভেকুলীটোৱে কি কাম কৰিছে?', bn: 'ব্যাঙটি কী কাজ করছে?' },
    explanation: { en: '"Jumps" tells us the action!', hi: '"कूदता है" क्रिया शब्द है!', as: '"জঁপিয়াইছে" এটা ক্ৰিয়া শব্দ!', bn: '"লাফায়" শব্দটি কাজ বোঝাচ্ছে!' },
  },
  {
    id: 'rg-1c',
    tier: 1,
    emoji: '✏️',
    skillTag: { en: 'Opposites (Antonyms)', hi: 'विलोम शब्द', as: 'বিপৰীত শব্দ', bn: 'বিপরীত শব্দ' },
    prompt: {
      en: 'What is the opposite of "Bright"?',
      hi: '"उजाला" का उल्टा (विलोम) शब्द क्या है?',
      as: '"পোহৰ" শব্দৰ বিপৰীত শব্দ কি?',
      bn: '"আলো" শব্দের বিপরীত শব্দ কী?',
    },
    options: [
      { en: 'Sunny', hi: 'धूप', as: 'ৰ’দ', bn: 'রোদ' },
      { en: 'Dark', hi: 'अंधेरा', as: 'আন্ধাৰ', bn: 'অন্ধকার' },
      { en: 'Warm', hi: 'गरम', as: 'গৰম', bn: 'গরম' },
      { en: 'Fast', hi: 'तेज़', as: 'বেগী', bn: 'দ্রুত' },
    ],
    correctIndex: 1,
    hint: { en: 'Think of day and night.', hi: 'दिन और रात के बारे में सोचें।', as: 'দিন আৰু ৰাতিৰ কথা ভাবক।', bn: 'দিন আর রাতের কথা ভাবো।' },
    explanation: { en: 'Dark is the opposite of bright.', hi: 'उजाला का विलोम अंधेरा होता है।', as: 'পোহৰৰ বিপৰীত শব্দ আন্ধাৰ।', bn: 'আলোর বিপরীত শব্দ অন্ধকার।' },
  },
  // Tier 2
  {
    id: 'rg-2a',
    tier: 2,
    emoji: '✨',
    skillTag: { en: 'Describing Words (Adjectives)', hi: 'विशेषण शब्द', as: 'বিশেষণ শব্দ', bn: 'বিশেষণ (গুণের শব্দ)' },
    prompt: {
      en: 'Pick the describing word (adjective) in: "A gentle breeze cooled the quiet garden."',
      hi: '"ठंडी हवा ने शांत बगीचे को ठंडा किया" — हवा की विशेषता बताने वाला शब्द चुनें।',
      as: '"শীতল বতাহে নীৰৱ বাগিচাখন চেঁচা কৰিলে" — বতাহৰ গুণ বুজোৱা শব্দ বাছক।',
      bn: '"শীতল বাতাস শান্ত বাগানটিকে জুড়িয়ে দিল" — বাতাসের গুণ বোঝানো শব্দটি বাছো।',
    },
    options: [
      { en: 'breeze', hi: 'हवा', as: 'বতাহে', bn: 'বাতাস' },
      { en: 'gentle', hi: 'ठंडी', as: 'শীতল', bn: 'শীতল' },
      { en: 'cooled', hi: 'किया', as: 'কৰিলে', bn: 'জুড়িয়ে দিল' },
      { en: 'garden', hi: 'बगीचे', as: 'বাগিচাখন', bn: 'বাগানটিকে' },
    ],
    correctIndex: 1,
    hint: { en: 'Which word tells us what kind of breeze it was?', hi: 'कौन सा शब्द बताता है कि हवा कैसी थी?', as: 'কোনটো শব্দই বতাহ কেনেকুৱা আছিল কৈছে?', bn: 'কোন শব্দটি বলছে বাতাসটি কেমন ছিল?' },
    explanation: { en: '"Gentle" describes the noun "breeze".', hi: '"ठंडी" विशेषण है जो हवा की विशेषता बताता है।', as: '"শীতল" বিশেষণ শব্দই বতাহৰ গুণ বুজাইছে।', bn: '"শীতল" হলো বিশেষণ যা বাতাসের গুণ বোঝাচ্ছে।' },
  },
  {
    id: 'rg-2b',
    tier: 2,
    emoji: '❓',
    skillTag: { en: 'Punctuation Marks', hi: 'विराम चिह्न', as: 'যতি চিহ্ন', bn: 'যতি চিহ্ন' },
    prompt: {
      en: 'Which punctuation mark completes: "Where are the painted clay lamps___"',
      hi: 'कौन सा चिह्न सही है: "मिट्टी के दीये कहाँ रखे हैं___"',
      as: 'কোনটো চিহ্ন শুদ্ধ: "মাটিৰ চাকিগছি ক’ত থোৱা আছে___"',
      bn: 'কোন চিহ্নটি সঠিক: "রঙিন মাটির প্রদীপগুলো কোথায় রাখা আছে___"',
    },
    options: [
      { en: 'Question mark (?)', hi: 'प्रश्नवाचक चिह्न (?)', as: 'প্ৰশ্নবোধক চিহ্ন (?)', bn: 'প্রশ্নবোধক চিহ্ন (?)' },
      { en: 'Comma (,)', hi: 'अल्पविराम (,)', as: 'কমা (,)', bn: 'কমা (,)' },
      { en: 'Full stop (.)', hi: 'पूर्ण विराम (।)', as: 'দাৰি (।)', bn: 'দাঁড়ি (।)' },
      { en: 'Colon (:)', hi: 'कॉलन (:)', as: 'কলন (:)', bn: 'কোলন (:)' },
    ],
    correctIndex: 0,
    hint: { en: 'The sentence asks something starting with "Where".', hi: 'यह वाक्य एक सवाल पूछ रहा है।', as: 'এই বাক্যটোৱে এটা প্ৰশ্ন সুধিছে।', bn: 'এই বাক্যটি একটি প্রশ্ন জিজ্ঞাসা করছে।' },
    explanation: { en: 'Questions always end with a question mark (?).', hi: 'सवाल के अंत में प्रश्नवाचक चिह्न (?) लगाते हैं।', as: 'প্ৰশ্নৰ শেষত প্ৰশ্নবোধক চিহ্ন (?) বহে।', bn: 'প্রশ্নের শেষে সবসময় প্রশ্নবোধক চিহ্ন (?) বসে।' },
  },
  {
    id: 'rg-2c',
    tier: 2,
    emoji: '🦋',
    skillTag: { en: 'Plural Forms', hi: 'एकवचन से बहुवचन', as: 'বচন পৰিৱৰ্তন', bn: 'একবচন ও বহুবচন' },
    prompt: {
      en: 'What is the correct plural of "butterfly"?',
      hi: '"तितली" का सही बहुवचन क्या है?',
      as: '"পখিলা" শব্দৰ বহুবচন কি হ’ব?',
      bn: '"প্রজাপতি" শব্দের সঠিক বহুবচন কোনটি?',
    },
    options: [
      { en: 'butterflys', hi: 'तितलियां', as: 'পখিলাবোৰ', bn: 'প্রজাপতিটি' },
      { en: 'butterflies', hi: 'तितलियाँ', as: 'পখিলাকেইটা', bn: 'প্রজাপতিগুলো' },
      { en: 'butterflie', hi: 'तितलियों', as: 'পখিলাখন', bn: 'প্রজাপতিটা' },
      { en: 'butterflyes', hi: 'तितलीए', as: 'পখিলাটো', bn: 'প্রজাপতিখানা' },
    ],
    correctIndex: 1,
    hint: { en: 'Change -y to -ies in English (or choose the proper plural).', hi: 'ई की मात्रा छोटी इ और याँ जोड़ते हैं: तितलियाँ।', as: 'সংখ্যা বুজোৱা শুদ্ধ বহুবচন বাছক।', bn: 'অনেকগুলো বোঝাতে সঠিক বহুবচনটি বাছো।' },
    explanation: { en: 'One butterfly → many butterflies!', hi: 'तितली → तितलियाँ!', as: 'একাধিক পখিলা = পখিলাবোৰ / পখিলাকেইটা!', bn: 'একটি প্রজাপতি → অনেক প্রজাপতিগুলো!' },
  },
  // Tier 3
  {
    id: 'rg-3a',
    tier: 3,
    emoji: '🕵️',
    skillTag: { en: 'Inference Reading', hi: 'गहराई से समझना', as: 'ভাৱাৰ্থ বুজা', bn: 'ভাবার্থ অনুমান করা' },
    passage: {
      en: 'Ananya grabbed her yellow umbrella, put on rubber boots, and smiled as drops tapped the window.',
      hi: 'अनन्या ने अपना पीला छाता उठाया, बरसाती जूते पहने और खिड़की पर बूँदों की आवाज़ सुनकर मुस्कुराई।',
      as: 'অনন্যাই হালধীয়া ছাতিটো ল’লে, বৰষুণৰ জোতা পিন্ধিলে আৰু খিৰিকীত টোপাল পৰা শুনি হাঁহিলে।',
      bn: 'অনন্যা তার হলুদ ছাতা নিল, রাবারের জুতো পরল আর জানলায় জলের ফোঁটা পড়ার শব্দ শুনে হাসল।',
    },
    prompt: {
      en: 'What kind of weather is it outside?',
      hi: 'बाहर मौसम कैसा है?',
      as: 'বাহিৰৰ বতৰ কেনেকুৱা?',
      bn: 'বাইরের আবহাওয়া কেমন?',
    },
    options: [
      { en: 'Hot desert sun', hi: 'तेज़ गर्मी', as: 'প্ৰচণ্ড ৰ’দ', bn: 'প্রখর রোদ' },
      { en: 'Rainy weather', hi: 'बारिश का मौसम', as: 'বৰষুণৰ বতৰ', bn: 'বৃষ্টির আবহাওয়া' },
      { en: 'Heavy snowstorm', hi: 'बर्फीला तूफ़ान', as: 'বৰফৰ ধুমুহা', bn: 'তুষারঝড়' },
      { en: 'Dry autumn wind', hi: 'सूखी हवा', as: 'শুকান বতাহ', bn: 'শুকনো হাওয়া' },
    ],
    correctIndex: 1,
    hint: { en: 'Use the clues: umbrella, rubber boots, drops tapping.', hi: 'संकेत देखें: छाता, बरसाती जूते, बूँदें।', as: 'ইংগিত চাওক: ছাতি, বৰষুণৰ জোতা, পানীৰ টোপাল।', bn: 'ইঙ্গিতগুলো দেখো: ছাতা, রাবারের জুতো, জলের ফোঁটা।' },
    explanation: { en: 'Great detective work — all clues point to rainy weather!', hi: 'बढ़िया अनुमान — बाहर बारिश हो रही है!', as: 'বঢ়িয়া — সকলো ইংগিতে বৰষুণৰ বতৰ বুজাইছে!', bn: 'দারুণ অনুমান — সব ইঙ্গিতই বলছে বাইরে বৃষ্টি হচ্ছে!' },
  },
  {
    id: 'rg-3b',
    tier: 3,
    emoji: '🧩',
    skillTag: { en: 'Conjunctions', hi: 'योजक शब्द', as: 'সংযোজক অব্যয়', bn: 'সংযোজক অব্যয়' },
    prompt: {
      en: 'Choose the best joining word: "We wanted to fly kites, ___ the wind was too calm."',
      hi: 'सही जोड़ने वाला शब्द चुनें: "हम पतंग उड़ाना चाहते थे, ___ हवा बहुत धीमी थी।"',
      as: 'সঠিক সংযোজক শব্দ বাছক: "আমি চিলা উৰুৱাব বিচাৰিছিলোঁ, ___ বতাহ বৰ কম আছিল।"',
      bn: 'সঠিক সংযোজক শব্দটি বাছো: "আমরা ঘুড়ি ওড়াতে চেয়েছিলাম, ___ বাতাস খুব কম ছিল।"',
    },
    options: [
      { en: 'but', hi: 'लेकिन', as: 'কিন্তু', bn: 'কিন্তু' },
      { en: 'because', hi: 'क्योंकि', as: 'কাৰণ', bn: 'কারণ' },
      { en: 'or', hi: 'या', as: 'বা', bn: 'অথবা' },
      { en: 'so', hi: 'इसलिए', as: 'গতিকে', bn: 'তাই' },
    ],
    correctIndex: 0,
    hint: { en: 'The two halves contrast with each other.', hi: 'दोनों बातें एक-दूसरे के विपरीत हैं।', as: 'বাক্যৰ দুয়োটা অংশ বিপৰীত ভাবৰ।', bn: 'বাক্যের দুটি অংশ বিপরীত ভাবের।' },
    explanation: { en: '"But" connects two contrasting ideas smoothly!', hi: '"लेकिन" दो विपरीत विचारों को जोड़ता है!', as: '"কিন্তু" শব্দই দুটা বিপৰীত ভাব সংযোগ কৰে!', bn: '"কিন্তু" শব্দটি দুটি বিপরীত ভাবকে সুন্দরভাবে যুক্ত করে!' },
  },
];

const FRACTIONS_MONEY_BANK: AdaptiveQuestion[] = [
  // Tier 1
  {
    id: 'fm-1a',
    tier: 1,
    emoji: '🍕',
    skillTag: { en: 'Halves (1/2)', hi: 'आधा भाग (1/2)', as: 'আধা অংশ (১/২)', bn: 'অর্ধেক অংশ (১/২)' },
    prompt: {
      en: 'A pizza is cut into 2 equal slices and you eat 1 slice. What fraction did you eat?',
      hi: 'एक पिज़्ज़ा के 2 बराबर टुकड़े किए गए और आपने 1 खाया। आपने कितना हिस्सा खाया?',
      as: 'এটা পিজ্জাক ২টা সমান ভাগত কাটি ১ ভাগ খালে আপুনি কিমান অংশ খালে?',
      bn: 'একটি পিৎজাকে ২টি সমান ভাগে কাটা হলো আর তুমি ১ ভাগ খেলে। তুমি কত অংশ খেলে?',
    },
    options: [
      { en: '1/2 (One half)', hi: '1/2 (आधा)', as: '১/২ (আধা)', bn: '১/২ (অর্ধেক)' },
      { en: '1/4 (One quarter)', hi: '1/4 (चौथाई)', as: '১/৪ (চাৰিভাগৰ এভাগ)', bn: '১/৪ (চার ভাগের এক ভাগ)' },
      { en: '1/3 (One third)', hi: '1/3 (एक तिहाई)', as: '১/৩ (তিনিভাগৰ এভাগ)', bn: '১/৩ (তিন ভাগের এক ভাগ)' },
      { en: '2/2 (Whole)', hi: '2/2 (पूरा)', as: '২/২ (সম্পূৰ্ণ)', bn: '২/২ (সম্পূর্ণ)' },
    ],
    correctIndex: 0,
    hint: { en: '1 part out of 2 equal parts is written 1/2.', hi: '2 बराबर हिस्सों में से 1 हिस्सा = 1/2।', as: '২টা সমান ভাগৰ ১টা ভাগ = ১/২।', bn: '২টি সমান ভাগের ১টি ভাগকে ১/২ লেখা হয়।' },
    explanation: { en: '1 out of 2 equal pieces is one half (1/2)!', hi: '2 में से 1 बराबर टुकड़ा आधा (1/2) होता है!', as: '২টাৰ ভিতৰত ১টা অংশ মানে আধা (১/২)!', bn: '২টি সমান টুকরোর ১টি হলো অর্ধেক (১/২)!' },
  },
  {
    id: 'fm-1b',
    tier: 1,
    emoji: '🪙',
    skillTag: { en: 'Counting Rupees (₹)', hi: 'रुपये गिनना (₹)', as: 'টকা গণনা (₹)', bn: 'টাকা গোনা (₹)' },
    prompt: {
      en: 'You have one ₹10 note and two ₹5 coins. How much money do you have?',
      hi: 'आपके पास एक ₹10 का नोट और दो ₹5 के सिक्के हैं। कुल कितने रुपये हुए?',
      as: 'আপোনাৰ হাতত এটা ₹১০ টকীয়া নোট আৰু দুটা ₹৫ টকীয়া মুদ্ৰা আছে। মুঠ কিমান টকা?',
      bn: 'তোমার কাছে একটি ₹১০-এর নোট ও দুটি ₹৫-এর কয়েন আছে। মোট কত টাকা হলো?',
    },
    options: [
      { en: '₹15', hi: '₹15', as: '₹১৫', bn: '₹১৫' },
      { en: '₹20', hi: '₹20', as: '₹২০', bn: '₹২০' },
      { en: '₹25', hi: '₹25', as: '₹২৫', bn: '₹২৫' },
      { en: '₹12', hi: '₹12', as: '₹১২', bn: '₹১২' },
    ],
    correctIndex: 1,
    hint: { en: 'Add 10 + 5 + 5.', hi: '10 + 5 + 5 जोड़ें।', as: '১০ + ৫ + ৫ যোগ কৰক।', bn: '১০ + ৫ + ৫ যোগ করো।' },
    explanation: { en: '₹10 + ₹5 + ₹5 = ₹20!', hi: '₹10 + ₹5 + ₹5 = ₹20!', as: '₹১০ + ₹৫ + ₹৫ = ₹২০!', bn: '₹১০ + ₹৫ + ₹৫ = ₹২০!' },
  },
  // Tier 2
  {
    id: 'fm-2a',
    tier: 2,
    emoji: '🍫',
    skillTag: { en: 'Quarters (3/4)', hi: 'तीन-चौथाई (3/4)', as: 'চাৰিভাগৰ তিনিভাগ (৩/৪)', bn: 'চার ভাগের তিন ভাগ (৩/৪)' },
    prompt: {
      en: 'A chocolate bar has 4 equal squares. Aarav eats 3 squares. What fraction is eaten?',
      hi: 'चॉकलेट में 4 बराबर टुकड़े हैं। आरव ने 3 खाए। कितना हिस्सा खाया गया?',
      as: 'চকলেটত ৪টা সমান টুকুৰা আছে। আৰৱে ৩টা খালে কিমান ভগ্নাংশ খোৱা হ’ল?',
      bn: 'একটি চকলেটে ৪টি সমান টুকরো আছে। আরভ ৩টি টুকরো খেল। কত ভগ্নাংশ খাওয়া হলো?',
    },
    options: [
      { en: '1/4', hi: '1/4', as: '১/৪', bn: '১/৪' },
      { en: '2/4', hi: '2/4', as: '২/৪', bn: '২/৪' },
      { en: '3/4', hi: '3/4', as: '৩/৪', bn: '৩/৪' },
      { en: '4/3', hi: '4/3', as: '৪/৩', bn: '৪/৩' },
    ],
    correctIndex: 2,
    hint: { en: 'Eaten parts go on top (3), total equal parts on the bottom (4).', hi: 'खाए हुए टुकड़े ऊपर (3) और कुल टुकड़े नीचे (4)।', as: 'খোৱা অংশ ওপৰত (৩) আৰু মুঠ অংশ তলত (৪)।', bn: 'খাওয়া অংশ ওপরে (৩) আর মোট সমান অংশ নিচে (৪)।' },
    explanation: { en: '3 out of 4 squares = 3/4!', hi: '4 में से 3 टुकड़े = 3/4!', as: '৪টাৰ ৩টা টুকুৰা = ৩/৪!', bn: '৪টি টুকরোর মধ্যে ৩টি = ৩/৪!' },
  },
  {
    id: 'fm-2b',
    tier: 2,
    emoji: '⏰',
    skillTag: { en: 'Elapsed Time', hi: 'बीता हुआ समय', as: 'সময়ৰ হিচাপ', bn: 'সময়ের হিসাব' },
    prompt: {
      en: 'Drawing class starts at 4:00 PM and lasts 45 minutes. When does it finish?',
      hi: 'ड्रॉइंग क्लास शाम 4:00 बजे शुरू होती है और 45 मिनट चलती है। कब खत्म होगी?',
      as: 'চিত্ৰকলাৰ শ্ৰেণী আবেলি ৪:০০ বজাত আৰম্ভ হৈ ৪৫ মিনিট চলে। কেতিয়া শেষ হ’ব?',
      bn: 'আঁকার ক্লাস বিকেল ৪:০০টায় শুরু হয়ে ৪৫ মিনিট চলে। ক্লাস কখন শেষ হবে?',
    },
    options: [
      { en: '4:30 PM', hi: '4:30 बजे', as: '৪:৩০ বজাত', bn: 'বিকেল ৪:৩০' },
      { en: '4:45 PM', hi: '4:45 बजे', as: '৪:৪৫ বজাত', bn: 'বিকেল ৪:৪৫' },
      { en: '5:00 PM', hi: '5:00 बजे', as: '৫:০০ বজাত', bn: 'বিকেল ৫:০০' },
      { en: '4:15 PM', hi: '4:15 बजे', as: '৪:১৫ বজাত', bn: 'বিকেল ৪:১৫' },
    ],
    correctIndex: 1,
    hint: { en: 'Add 45 minutes to 4:00.', hi: '4:00 में 45 मिनट जोड़ें।', as: '৪:০০ৰ লগত ৪৫ মিনিট যোগ কৰক।', bn: '৪:০০-এর সঙ্গে ৪৫ মিনিট যোগ করো।' },
    explanation: { en: '4:00 PM + 45 minutes = 4:45 PM!', hi: '4:00 + 45 मिनट = 4:45 बजे!', as: '৪:০০ + ৪৫ মিনিট = ৪:৪৫ বজাত!', bn: '৪:০০ + ৪৫ মিনিট = বিকেল ৪:৪৫!' },
  },
  // Tier 3
  {
    id: 'fm-3a',
    tier: 3,
    emoji: '🛍️',
    skillTag: { en: 'Making Change (₹)', hi: 'बचे हुए पैसे (₹)', as: 'বাকী টকাৰ হিচাপ (₹)', bn: 'ফেরত টাকার হিসাব (₹)' },
    prompt: {
      en: 'A storybook costs ₹35 and crayons cost ₹25. If you pay with ₹100, how much change do you get back?',
      hi: 'कहानी की किताब ₹35 की और क्रेयॉन ₹25 के हैं। ₹100 देने पर कितने रुपये वापस मिलेंगे?',
      as: 'গল্পৰ কিতাপ ₹৩৫ আৰু ক্ৰেয়ন ₹২৫। ₹১০০ দিলে কিমান টকা ঘূৰাই পাব?',
      bn: 'গল্পের বইয়ের দাম ₹৩৫ আর ক্রেয়নের দাম ₹২৫। তুমি ₹১০০ দিলে কত টাকা ফেরত পাবে?',
    },
    options: [
      { en: '₹60', hi: '₹60', as: '₹৬০', bn: '₹৬০' },
      { en: '₹40', hi: '₹40', as: '₹৪০', bn: '₹৪০' },
      { en: '₹45', hi: '₹45', as: '₹৪৫', bn: '₹৪৫' },
      { en: '₹30', hi: '₹30', as: '₹৩০', bn: '₹৩০' },
    ],
    correctIndex: 1,
    hint: { en: 'Total cost = 35 + 25 = 60. Now subtract 60 from 100!', hi: 'कुल खर्च 35 + 25 = 60। अब 100 − 60 निकालें!', as: 'মুঠ খৰচ ৩৫ + ২৫ = ৬০। এতিয়া ১০০ − ৬০ কৰক!', bn: 'মোট খরচ ৩৫ + ২৫ = ৬০। এবার ১০০ − ৬০ বিয়োগ করো!' },
    explanation: { en: '₹100 − ₹60 = ₹40 change back!', hi: '₹100 − ₹60 = ₹40 वापस मिलेंगे!', as: '₹১০০ − ₹৬০ = ₹৪০ ঘূৰাই পাব!', bn: '₹১০০ − ₹৬০ = ₹৪০ ফেরত পাবে!' },
  },
  {
    id: 'fm-3b',
    tier: 3,
    emoji: '🍰',
    skillTag: { en: 'Fraction of a Set', hi: 'समूह का भिन्न भाग', as: 'গোটৰ ভগ্নাংশ', bn: 'দলের ভগ্নাংশ' },
    prompt: {
      en: 'There are 12 strawberries in a bowl. What is 1/4 of 12 strawberries?',
      hi: 'कटोरी में 12 स्ट्रॉबेरी हैं। 12 का एक-चौथाई (1/4) कितना होगा?',
      as: 'বাটি এটাত ১২টা ষ্ট্ৰবেৰী আছে। ১২টাৰ ১/৪ ভাগ কিমান?',
      bn: 'একটি বাটিতে ১২টি স্ট্রবেরি আছে। ১২টির ১/৪ ভাগ কয়টি হবে?',
    },
    options: [
      { en: '2', hi: '2', as: '২', bn: '২' },
      { en: '3', hi: '3', as: '৩', bn: '৩' },
      { en: '4', hi: '4', as: '৪', bn: '৪' },
      { en: '6', hi: '6', as: '৬', bn: '৬' },
    ],
    correctIndex: 1,
    hint: { en: 'Divide 12 into 4 equal groups (12 ÷ 4).', hi: '12 को 4 बराबर समूहों में बाँटें (12 ÷ 4)।', as: '১২ক ৪টা সমান ভাগত ভগাওক (১২ ÷ ৪)।', bn: '১২-কে ৪টি সমান ভাগে ভাগ করো (১২ ÷ ৪)।' },
    explanation: { en: '1/4 of 12 is 3 strawberries!', hi: '12 का 1/4 = 3 स्ट्रॉबेरी!', as: '১২ৰ ১/৪ = ৩টা ষ্ট্ৰবেৰী!', bn: '১২-এর ১/৪ = ৩টি স্ট্রবেরি!' },
  },
];

const SCIENCE_LOGIC_BANK: AdaptiveQuestion[] = [
  // Tier 1
  {
    id: 'sl-1a',
    tier: 1,
    emoji: '💧',
    skillTag: { en: 'States of Matter', hi: 'पदार्थ की अवस्थाएँ', as: 'পদাৰ্থৰ অৱস্থা', bn: 'পদার্থের অবস্থা' },
    prompt: {
      en: 'When water freezes in a very cold freezer, what state of matter does it become?',
      hi: 'जब पानी फ़्रीज़र में जम जाता है, तो वह किस रूप में बदल जाता है?',
      as: 'ফ্ৰীজাৰত পানী গোট মাৰিলে ই কোনটো অৱস্থালৈ ৰূপান্তৰিত হয়?',
      bn: 'খুব ঠান্ডা ফ্রিজে জল জমে গেলে সেটি পদার্থের কোন অবস্থায় পরিণত হয়?',
    },
    options: [
      { en: 'Solid (Ice)', hi: 'ठोस (बर्फ़)', as: 'গোটা (বৰফ)', bn: 'কঠিন (বরফ)' },
      { en: 'Gas (Steam)', hi: 'गैस (भाप)', as: 'গেছ (ভাপ)', bn: 'গ্যাস (বাষ্প)' },
      { en: 'Cloud', hi: 'बादल', as: 'মেঘ', bn: 'মেঘ' },
      { en: 'Light', hi: 'प्रकाश', as: 'পোহৰ', bn: 'আলো' },
    ],
    correctIndex: 0,
    hint: { en: 'Ice cubes keep their hard shape.', hi: 'बर्फ़ के टुकड़े सख़्त आकार के होते हैं।', as: 'বৰফৰ টুকুৰা টান আৰু নিৰ্দিষ্ট আকাৰৰ।', bn: 'বরফের টুকরো শক্ত আর নির্দিষ্ট আকারের হয়।' },
    explanation: { en: 'Frozen water is ice — a solid!', hi: 'जमा हुआ पानी बर्फ़ (ठोस) होता है!', as: 'গোট মৰা পানী হ’ল বৰফ — এটা গোটা পদাৰ্থ!', bn: 'জমে যাওয়া জল হলো বরফ — একটি কঠিন পদার্থ!' },
  },
  {
    id: 'sl-1b',
    tier: 1,
    emoji: '🤖',
    skillTag: { en: 'Coding Directions', hi: 'कोडिंग दिशा निर्देश', as: 'ক’ডিং দিশ নিৰ্দেশনা', bn: 'কোডিং দিকনির্দেশ' },
    prompt: {
      en: 'A robot stands at square 1. It follows: → → ↑. Which way did it move last?',
      hi: 'एक रोबोट क्रमशः → → ↑ चलता है। आखिरी कदम किस दिशा में था?',
      as: 'এটা ৰবটে → → ↑ দিশত গ’ল। শেষৰ খোজটো কোন দিশত আছিল?',
      bn: 'একটি রোবট পরপর → → ↑ দিকে চলল। শেষ ধাপে সে কোন দিকে গেছে?',
    },
    options: [
      { en: 'Right', hi: 'दाएँ', as: 'সোঁফালে', bn: 'ডানদিকে' },
      { en: 'Left', hi: 'बाएँ', as: 'বাওঁফালে', bn: 'বাঁদিকে' },
      { en: 'Up', hi: 'ऊपर', as: 'ওপৰলৈ', bn: 'ওপরে' },
      { en: 'Down', hi: 'नीचे', as: 'তললৈ', bn: 'নিচে' },
    ],
    correctIndex: 2,
    hint: { en: 'Look at the third arrow: ↑.', hi: 'तीसरा तीर देखें: ↑।', as: 'তৃতীয় কাঁড়ডাল চাওক: ↑।', bn: 'তৃতীয় তীরচিহ্নটি দেখো: ↑।' },
    explanation: { en: 'The last arrow ↑ means move Up!', hi: 'आखिरी तीर ↑ का मतलब ऊपर है!', as: 'শেষৰ কাঁড় ↑ মানে ওপৰলৈ!', bn: 'শেষ তীর ↑ মানে ওপরে যাওয়া!' },
  },
  // Tier 2
  {
    id: 'sl-2a',
    tier: 2,
    emoji: '🌧️',
    skillTag: { en: 'Water Cycle', hi: 'जल चक्र', as: 'জলচক্ৰ', bn: 'জলচক্র' },
    prompt: {
      en: 'The Sun warms river water so it rises into the air as invisible vapour. What is this step called?',
      hi: 'सूरज की गर्मी से नदी का पानी भाप बनकर हवा में उठता है। इस प्रक्रिया को क्या कहते हैं?',
      as: 'সূৰ্যৰ তাপত নদীৰ পানী ভাপ হৈ ওপৰলৈ উঠা প্ৰক্ৰিয়াটোক কি বোলে?',
      bn: 'সূর্যের তাপে নদীর জল অদৃশ্য বাষ্প হয়ে বাতাসে মিশে ওপরে উঠে যায়। এই ধাপটিকে কী বলে?',
    },
    options: [
      { en: 'Evaporation', hi: 'वाष्पीकरण (Evaporation)', as: 'বাষ্পীভৱন (Evaporation)', bn: 'বাষ্পীভবন (Evaporation)' },
      { en: 'Freezing', hi: 'जमना', as: 'হিমায়ন', bn: 'জমাট বাঁধা' },
      { en: 'Melting', hi: 'पिघलना', as: 'গলন', bn: 'গলে যাওয়া' },
      { en: 'Digestion', hi: 'पाचन', as: 'হজম', bn: 'হজম' },
    ],
    correctIndex: 0,
    hint: { en: 'Notice the word "vapour" inside the answer!', hi: 'पानी के वाष्प (भाप) बनने से जुड़ा नाम चुनें।', as: 'বাষ্প হোৱাৰ লগত জড়িত শব্দটো বাছক।', bn: 'জল বাষ্প হওয়ার সঙ্গে যুক্ত নামটি বাছো!' },
    explanation: { en: 'Evaporation turns liquid water into vapour!', hi: 'वाष्पीकरण से पानी भाप बनकर ऊपर उठता है!', as: 'বাষ্পীভৱনৰ দ্বাৰা পানী ভাপলৈ পৰিণত হয়!', bn: 'বাষ্পীভবনের ফলে তরল জল বাষ্প হয়ে ওপরে ওঠে!' },
  },
  {
    id: 'sl-2b',
    tier: 2,
    emoji: '🌿',
    skillTag: { en: 'Food Chains', hi: 'खाद्य श्रृंखला', as: 'খাদ্য শৃংখল', bn: 'খাদ্য শৃঙ্খল' },
    prompt: {
      en: 'In a meadow food chain: Grass → Deer → Tiger. Which living thing makes its own food from sunlight?',
      hi: 'घास → हिरण → बाघ की खाद्य श्रृंखला में कौन सूरज की रोशनी से अपना भोजन स्वयं बनाता है?',
      as: 'ঘাঁহ → হৰিণ → বাঘৰ খাদ্য শৃংখলত কোনে সূৰ্যৰ পোহৰৰ পৰা নিজৰ খাদ্য তৈয়াৰ কৰে?',
      bn: 'ঘাস → হরিণ → বাঘ খাদ্য শৃঙ্খলে কোন জীব সূর্যের আলো থেকে নিজের খাদ্য তৈরি করে?',
    },
    options: [
      { en: 'Grass (Producer)', hi: 'घास (उत्पादक)', as: 'ঘাঁহ (উৎপাদক)', bn: 'ঘাস (উৎপাদক)' },
      { en: 'Deer', hi: 'हिरण', as: 'হৰিণ', bn: 'হরিণ' },
      { en: 'Tiger', hi: 'बाघ', as: 'বাঘ', bn: 'বাঘ' },
      { en: 'Rocks', hi: 'पत्थर', as: 'শিল', bn: 'পাথর' },
    ],
    correctIndex: 0,
    hint: { en: 'Green plants use sunlight, water, and air.', hi: 'हरे पौधे सूरज की रोशनी से भोजन बनाते हैं।', as: 'সেউজীয়া উদ্ভিদে সূৰ্যৰ পোহৰৰ পৰা খাদ্য বনায়।', bn: 'সবুজ উদ্ভিদ সূর্যের আলো, জল আর বাতাস ব্যবহার করে খাবার তৈরি করে।' },
    explanation: { en: 'Green grass is a producer — it starts the food chain!', hi: 'हरी घास उत्पादक है जो खाद्य श्रृंखला शुरू करती है!', as: 'সেউজীয়া ঘাঁহ হ’ল উৎপাদক!', bn: 'সবুজ ঘাস হলো উৎপাদক — এটিই খাদ্য শৃঙ্খল শুরু করে!' },
  },
  // Tier 3
  {
    id: 'sl-3a',
    tier: 3,
    emoji: '🧠',
    skillTag: { en: 'Deductive Logic', hi: 'तार्किक पहेली', as: 'যুক্তিৰ সাঁথৰ', bn: 'যুক্তির ধাঁধা' },
    prompt: {
      en: 'Three animals ran a race: Fox finished ahead of Bunny, and Owl finished ahead of Fox. Who came 1st?',
      hi: 'दौड़ में लोमड़ी खरगोश से आगे रही, और उल्लू लोमड़ी से भी आगे रहा। पहले स्थान पर कौन आया?',
      as: 'দৌৰত শিয়াল খৰগোচতকৈ আগত থাকিল, আৰু ফেঁচা শিয়ালতকৈও আগত থাকিল। প্ৰথম কোন হ’ল?',
      bn: 'দৌড় প্রতিযোগিতায় শেয়াল খরগোশের আগে পৌঁছল, আর পেঁচা শেয়ালেরও আগে পৌঁছল। প্রথম কে হলো?',
    },
    options: [
      { en: 'Fox', hi: 'लोमड़ी', as: 'শিয়াল', bn: 'শেয়াল' },
      { en: 'Bunny', hi: 'खरगोश', as: 'খৰগোচ', bn: 'খরগোশ' },
      { en: 'Owl', hi: 'उल्लू', as: 'ফেঁচা', bn: 'পেঁচা' },
      { en: 'Tie', hi: 'बराबरी', as: 'সমান', bn: 'সমান' },
    ],
    correctIndex: 2,
    hint: { en: 'Order them from back to front: Bunny < Fox < ...', hi: 'पीछे से आगे क्रम बनाएँ: खरगोश < लोमड़ी < ...', as: 'পাছৰ পৰা আগলৈ সজাওক: খৰগোচ < শিয়াল < ...', bn: 'পেছন থেকে সামনে সাজাও: খরগোশ < শেয়াল < ...' },
    explanation: { en: 'Owl → Fox → Bunny, so Owl finished 1st!', hi: 'उल्लू → लोमड़ी → खरगोश, इसलिए उल्लू पहला रहा!', as: 'ফেঁচা → শিয়াল → খৰগোচ, গতিকে ফেঁচা প্ৰথম!', bn: 'পেঁচা → শেয়াল → খরগোশ, তাই পেঁচা প্রথম হয়েছে!' },
  },
  {
    id: 'sl-3b',
    tier: 3,
    emoji: '🧲',
    skillTag: { en: 'Magnets & Science', hi: 'चुंबक और विज्ञान', as: 'চুম্বক আৰু বিজ্ঞান', bn: 'চুম্বক ও বিজ্ঞান' },
    prompt: {
      en: 'Which object will a bar magnet attract?',
      hi: 'चुंबक इनमें से किस वस्तु को अपनी ओर खींचेगा?',
      as: 'চুম্বকে তলৰ কোনটো বস্তু নিজৰ ফালে আকৰ্ষণ কৰিব?',
      bn: 'একটি দণ্ড চুম্বক নিচের কোন জিনিসটিকে নিজের দিকে টানবে?',
    },
    options: [
      { en: 'Wooden pencil', hi: 'लकड़ी की पेंसिल', as: 'কাঠৰ পেঞ্চিল', bn: 'কাঠের পেনসিল' },
      { en: 'Steel paperclip', hi: 'स्टील की पेपरक्लिप', as: 'ষ্টীলৰ পেপাৰক্লিপ', bn: 'স্টিলের পেপারক্লিপ' },
      { en: 'Rubber eraser', hi: 'रबर का इरेज़र', as: 'ৰবৰৰ ইৰেজাৰ', bn: 'রাবারের ইরেজার' },
      { en: 'Plastic ruler', hi: 'प्लास्टिक का स्केल', as: 'প্লাষ্টিকৰ স্কেল', bn: 'প্লাস্টিকের স্কেল' },
    ],
    correctIndex: 1,
    hint: { en: 'Magnets attract metals containing iron or steel.', hi: 'चुंबक लोहे या स्टील की चीज़ों को खींचता है।', as: 'চুম্বকে লোহা বা ষ্টীলৰ বস্তু আকৰ্ষণ কৰে।', bn: 'চুম্বক লোহা বা স্টিলের তৈরি জিনিসকে আকর্ষণ করে।' },
    explanation: { en: 'A steel paperclip is magnetic!', hi: 'स्टील की पेपरक्लिप चुंबक से चिपकती है!', as: 'ষ্টীলৰ পেপাৰক্লিপ চুম্বকে আকৰ্ষণ কৰে!', bn: 'স্টিলের পেপারক্লিপ চুম্বকে আটকে যায়!' },
  },
];

const BANKS: Record<AdaptiveDomainId, AdaptiveQuestion[]> = {
  'adaptive-mental-math': MENTAL_MATH_BANK,
  'adaptive-reading-grammar': READING_GRAMMAR_BANK,
  'adaptive-fractions-money': FRACTIONS_MONEY_BANK,
  'adaptive-science-logic': SCIENCE_LOGIC_BANK,
};

export function pickAdaptiveQuestion(
  domain: AdaptiveDomainId,
  tier: AdaptiveTier,
  usedIds: Set<string>
): AdaptiveQuestion {
  const pool = BANKS[domain];
  const exactUnused = pool.filter((q) => q.tier === tier && !usedIds.has(q.id));
  if (exactUnused.length > 0) return exactUnused[0];

  const anyUnused = pool.filter((q) => !usedIds.has(q.id));
  if (anyUnused.length > 0) {
    // Prefer closest tier
    return anyUnused.sort((a, b) => Math.abs(a.tier - tier) - Math.abs(b.tier - tier))[0];
  }

  // Fallback if all exhausted
  const sameTier = pool.filter((q) => q.tier === tier);
  return sameTier[0] ?? pool[0];
}

export function getAdaptiveBankSize(domain: AdaptiveDomainId): number {
  return BANKS[domain].length;
}
