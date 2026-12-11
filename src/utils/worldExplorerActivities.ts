import { Language } from '../types/learning';
import {
  pickWorldText,
  WorldAgeLevel,
  WorldCategoryId,
  WorldLanguageText,
  WorldLearningItem,
} from '../types/worldExplorer';
import { getCategoryItems, getCategoryMeta } from '../data/worldExplorer';
import { getWorldItemVisualKey } from './worldItemVisuals';

export interface MultipleChoiceRound {
  id: string;
  prompt: string;
  spokenText?: string;
  targetItemId?: string;
  targetEmoji?: string;
  targetSecondaryEmoji?: string;
  showTargetEmoji: boolean;
  options: {
    id: string;
    itemId?: string;
    label: string;
    emoji: string;
    secondaryEmoji?: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

export interface SortingBucket {
  id: string;
  label: string;
  emoji: string;
}

export interface SortingCard {
  id: string;
  item: WorldLearningItem;
  bucketId: string;
}

export interface SortingRoundData {
  prompt: string;
  buckets: SortingBucket[];
  cards: SortingCard[];
}

export interface MemoryCardItem {
  cardId: string;
  pairId: string;
  itemId?: string;
  emoji: string;
  label: string;
  kind: 'picture' | 'word';
}

export interface OddOneOutRound {
  id: string;
  prompt: string;
  options: {
    id: string;
    itemId?: string;
    emoji: string;
    label: string;
    isOdd: boolean;
  }[];
  explanation: string;
}

export interface PicturePuzzleData {
  gridSize: 2 | 3;
  title: string;
  clue: string;
  featuredItems: WorldLearningItem[];
  /** Current shuffled order of tile indices [0..gridSize*gridSize-1] */
  initialOrder: number[];
}

/** Deterministic seeded PRNG so tests and replays are clean & repeatable */
function seededShuffle<T>(items: T[], seedInput: number): T[] {
  const arr = [...items];
  let seed = (seedInput || 1) >>> 0;
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function optionCountForAge(ageLevel: WorldAgeLevel): number {
  if (ageLevel === '4-5') return 3;
  return 4;
}

function roundCountForAge(ageLevel: WorldAgeLevel): number {
  if (ageLevel === '4-5') return 5;
  if (ageLevel === '5-6') return 6;
  return 7;
}

function pickDistractors(
  pool: WorldLearningItem[],
  correct: WorldLearningItem,
  count: number,
  seed: number,
  extraFilter?: (candidate: WorldLearningItem) => boolean,
  extraUniqueKeys?: (item: WorldLearningItem) => string[]
): WorldLearningItem[] {
  const usedVisuals = new Set<string>([getWorldItemVisualKey(correct.id, correct.emoji)]);
  const usedExtraKeys = new Set<string>(extraUniqueKeys ? extraUniqueKeys(correct) : []);
  const others = seededShuffle(
    pool.filter((item) => item.id !== correct.id),
    seed
  );
  const picked: WorldLearningItem[] = [];

  const hasExtraCollision = (cand: WorldLearningItem) => {
    if (!extraUniqueKeys) return false;
    return extraUniqueKeys(cand).some((k) => usedExtraKeys.has(k));
  };
  const registerExtraKeys = (cand: WorldLearningItem) => {
    if (!extraUniqueKeys) return;
    for (const k of extraUniqueKeys(cand)) usedExtraKeys.add(k);
  };

  for (const cand of others) {
    if (picked.length >= count) break;
    if (extraFilter && !extraFilter(cand)) continue;
    const vKey = getWorldItemVisualKey(cand.id, cand.emoji);
    if (usedVisuals.has(vKey) || hasExtraCollision(cand)) continue;
    usedVisuals.add(vKey);
    registerExtraKeys(cand);
    picked.push(cand);
  }

  // Fallback pass without extraFilter if needed, still preserving visual and option uniqueness
  if (picked.length < count) {
    for (const cand of others) {
      if (picked.length >= count) break;
      if (picked.some((p) => p.id === cand.id)) continue;
      const vKey = getWorldItemVisualKey(cand.id, cand.emoji);
      if (usedVisuals.has(vKey) || hasExtraCollision(cand)) continue;
      usedVisuals.add(vKey);
      registerExtraKeys(cand);
      picked.push(cand);
    }
  }

  return picked;
}

/** 1. Picture Flashcards */
export function buildFlashcards(
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  seed = 11
): WorldLearningItem[] {
  const items = getCategoryItems(categoryId);
  const limit = ageLevel === '4-5' ? 12 : ageLevel === '5-6' ? 18 : items.length;
  return seededShuffle(items, seed).slice(0, Math.min(limit, items.length));
}

/** 2. Listen and Identify */
export function buildListenIdentifyRounds(
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  language: Language,
  seed = 23
): MultipleChoiceRound[] {
  const items = getCategoryItems(categoryId);
  const count = Math.min(roundCountForAge(ageLevel), items.length);
  const optCount = optionCountForAge(ageLevel);
  const targets = seededShuffle(items, seed).slice(0, count);

  const promptText: WorldLanguageText = {
    en: 'Tap the speaker to listen, then pick the matching picture!',
    hi: 'स्पीकर पर टैप करके सुनें, फिर सही चित्र चुनें!',
    as: 'স্পীকাৰত টিপি শুনক, তাৰ পাছত শুদ্ধ ছবিখন বাছি লওক!',
    bn: 'স্পিকারে ট্যাপ করে শোনো, তারপর সঠিক ছবিটি বেছে নাও!',
  };

  return targets.map((target, idx) => {
    const distractors = pickDistractors(items, target, optCount - 1, seed + idx * 17);
    const spoken = target.oppositeWord
      ? `${pickWorldText(target.name, language)} — ${pickWorldText(target.oppositeWord, language)}`
      : pickWorldText(target.name, language);
    const options = seededShuffle([target, ...distractors], seed + idx * 31).map((opt) => ({
      id: opt.id,
      itemId: opt.id,
      label: opt.oppositeWord
        ? `${pickWorldText(opt.name, language)} / ${pickWorldText(opt.oppositeWord, language)}`
        : pickWorldText(opt.name, language),
      emoji: opt.emoji,
      secondaryEmoji: opt.oppositeEmoji,
      isCorrect: opt.id === target.id,
    }));

    return {
      id: `listen-${target.id}-${idx}`,
      prompt: pickWorldText(promptText, language),
      spokenText: spoken,
      showTargetEmoji: false,
      options,
      explanation: pickWorldText(target.fact, language),
    };
  });
}

/** 3. Match Picture to Word */
export function buildMatchWordRounds(
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  language: Language,
  seed = 37
): MultipleChoiceRound[] {
  const items = getCategoryItems(categoryId);
  const count = Math.min(roundCountForAge(ageLevel), items.length);
  const optCount = optionCountForAge(ageLevel);
  const targets = seededShuffle(items, seed).slice(0, count);

  const promptStandard: WorldLanguageText = {
    en: 'Which word matches this picture?',
    hi: 'इस चित्र के लिए सही नाम कौन-सा है?',
    as: 'এই ছবিখনৰ শুদ্ধ নাম কোনটো?',
    bn: 'এই ছবির সঠিক নাম কোনটি?',
  };
  const promptOpposite: WorldLanguageText = {
    en: 'What is the opposite of this word?',
    hi: 'इस शब्द का विलोम शब्द क्या है?',
    as: 'এই শব্দটোৰ বিপৰীত শব্দ কি?',
    bn: 'এই শব্দের বিপরীত শব্দ কোনটি?',
  };

  return targets.map((target, idx) => {
    const isOpp = categoryId === 'opposites' && Boolean(target.oppositeWord);
    const distractors = pickDistractors(
      items,
      target,
      optCount - 1,
      seed + idx * 19,
      undefined,
      isOpp
        ? (cand) => {
            const keys: string[] = [];
            if (cand.oppositeWord) {
              keys.push(`opp-label:${pickWorldText(cand.oppositeWord, language).trim().toLowerCase()}`);
            }
            if (cand.oppositeEmoji) {
              keys.push(`opp-emoji:${cand.oppositeEmoji}`);
            }
            return keys;
          }
        : undefined
    );
    const options = seededShuffle([target, ...distractors], seed + idx * 29).map((opt) => ({
      id: opt.id,
      itemId: isOpp ? undefined : opt.id,
      label:
        isOpp && opt.oppositeWord
          ? pickWorldText(opt.oppositeWord, language)
          : pickWorldText(opt.name, language),
      emoji: isOpp && opt.oppositeEmoji ? opt.oppositeEmoji : opt.emoji,
      isCorrect: opt.id === target.id,
    }));

    return {
      id: `match-${target.id}-${idx}`,
      prompt: isOpp
        ? `${pickWorldText(promptOpposite, language)} (${pickWorldText(target.name, language)})`
        : pickWorldText(promptStandard, language),
      spokenText: pickWorldText(target.name, language),
      targetItemId: target.id,
      targetEmoji: target.emoji,
      showTargetEmoji: true,
      options,
      explanation: pickWorldText(target.fact, language),
    };
  });
}

/** 4. Find the Correct Picture */
export function buildFindPictureRounds(
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  language: Language,
  seed = 53
): MultipleChoiceRound[] {
  const items = getCategoryItems(categoryId);
  const count = Math.min(roundCountForAge(ageLevel), items.length);
  const optCount = optionCountForAge(ageLevel);
  const targets = seededShuffle(items, seed).slice(0, count);

  return targets.map((target, idx) => {
    const distractors = pickDistractors(items, target, optCount - 1, seed + idx * 23);
    const targetName = target.oppositeWord
      ? `${pickWorldText(target.name, language)} ↔ ${pickWorldText(target.oppositeWord, language)}`
      : pickWorldText(target.name, language);

    const promptMap: WorldLanguageText = {
      en: `Find the picture of: ${targetName}`,
      hi: `सही चित्र खोजें: ${targetName}`,
      as: `শুদ্ধ ছবিখন বিচাৰি উলিয়াওক: ${targetName}`,
      bn: `সঠিক ছবিটি খুঁজে বের করো: ${targetName}`,
    };

    const options = seededShuffle([target, ...distractors], seed + idx * 41).map((opt) => ({
      id: opt.id,
      itemId: opt.id,
      label: ageLevel === '4-5' ? pickWorldText(opt.name, language) : '',
      emoji: opt.emoji,
      secondaryEmoji: opt.oppositeEmoji,
      isCorrect: opt.id === target.id,
    }));

    return {
      id: `find-${target.id}-${idx}`,
      prompt: pickWorldText(promptMap, language),
      spokenText: pickWorldText(target.name, language),
      showTargetEmoji: false,
      options,
      explanation: pickWorldText(target.fact, language),
    };
  });
}

/** 5. Multiple-Choice Smart Explorer Quiz (Age-scaled!) */
export function buildQuizRounds(
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  language: Language,
  seed = 71
): MultipleChoiceRound[] {
  const items = getCategoryItems(categoryId);
  const count = Math.min(roundCountForAge(ageLevel), items.length);
  const optCount = optionCountForAge(ageLevel);
  const targets = seededShuffle(items, seed).slice(0, count);

  return targets.map((target, idx) => {
    const isFruitColorQuiz =
      categoryId === 'fruits-vegetables' && Boolean(target.colorName) && ageLevel !== '7-8';
    const isAnimalQuiz =
      categoryId === 'animals' && Boolean(target.sound && target.home && target.baby);
    const isOppQuiz = categoryId === 'opposites' && Boolean(target.oppositeWord);
    const isSeasonWeatherQuiz = categoryId === 'seasons-weather';
    const distractors = pickDistractors(
      items,
      target,
      optCount - 1,
      seed + idx * 37,
      isFruitColorQuiz
        ? (cand) =>
            !(
              cand.subgroup === target.subgroup &&
              cand.colorName?.en.toLowerCase() === target.colorName?.en.toLowerCase()
            )
        : isAnimalQuiz
          ? (cand) =>
              ageLevel === '7-8'
                ? !(
                    cand.home?.en.toLowerCase() === target.home?.en.toLowerCase() &&
                    cand.baby?.en.toLowerCase() === target.baby?.en.toLowerCase()
                  )
                : cand.sound?.en.toLowerCase() !== target.sound?.en.toLowerCase()
          : undefined,
      isOppQuiz
        ? (cand) => {
            const keys: string[] = [];
            if (cand.oppositeWord) {
              keys.push(`opp-label:${pickWorldText(cand.oppositeWord, language).trim().toLowerCase()}`);
            }
            if (cand.oppositeEmoji) {
              keys.push(`opp-emoji:${cand.oppositeEmoji}`);
            }
            return keys;
          }
        : isSeasonWeatherQuiz
          ? (cand) => {
              if (target.seasonKind === 'weather' || target.seasonKind === 'phenomenon') {
                return cand.weatherType ? [`sw-clue:${cand.weatherType.en.trim().toLowerCase()}`] : [];
              }
              if (ageLevel === '7-8' && cand.natureChange) {
                return [`sw-nature:${cand.natureChange.en.trim().toLowerCase()}`];
              }
              return cand.clothing ? [`sw-cloth:${cand.clothing.en.trim().toLowerCase()}`] : [];
            }
          : undefined
    );
    const nameStr = pickWorldText(target.name, language);
    let prompt = '';
    let options: MultipleChoiceRound['options'] = [];

    if (isFruitColorQuiz && target.colorName) {
      const q: WorldLanguageText = {
        en: `Which one is ${target.subgroup === 'fruit' ? 'a fruit' : 'a vegetable'} with ${pickWorldText(target.colorName, language).toLowerCase()} colour?`,
        hi: `${pickWorldText(target.colorName, language)} रंग वाला यह ${target.subgroup === 'fruit' ? 'फल' : 'सब्जी'} कौन-सा है?`,
        as: `${pickWorldText(target.colorName, language)} ৰঙৰ এই ${target.subgroup === 'fruit' ? 'ফলটো' : 'পাচলিটো'} কোনটো?`,
        bn: `${pickWorldText(target.colorName, language)} রঙের এই ${target.subgroup === 'fruit' ? 'ফলটি' : 'সবজিটি'} কোনটি?`,
      };
      prompt = pickWorldText(q, language);
      options = seededShuffle([target, ...distractors], seed + idx * 13).map((o) => ({
        id: o.id,
        itemId: o.id,
        label: pickWorldText(o.name, language),
        emoji: o.emoji,
        isCorrect: o.id === target.id,
      }));
    } else if (categoryId === 'animals' && target.sound && target.home && target.baby) {
      if (ageLevel === '7-8') {
        const q: WorldLanguageText = {
          en: `Which animal lives in "${pickWorldText(target.home, language)}" and has a baby called "${pickWorldText(target.baby, language)}"?`,
          hi: `कौन-सा जानवर "${pickWorldText(target.home, language)}" में रहता है और इसके बच्चे को "${pickWorldText(target.baby, language)}" कहते हैं?`,
          as: `কোনটো প্ৰাণী "${pickWorldText(target.home, language)}"-ত থাকে আৰু পোৱালিক "${pickWorldText(target.baby, language)}" বোলে?`,
          bn: `কোন প্রাণী "${pickWorldText(target.home, language)}"-এ থাকে এবং এর ছানাকে "${pickWorldText(target.baby, language)}" বলে?`,
        };
        prompt = pickWorldText(q, language);
      } else {
        const q: WorldLanguageText = {
          en: `Which animal makes the sound: ${pickWorldText(target.sound, language)}?`,
          hi: `कौन-सा जानवर "${pickWorldText(target.sound, language)}" की आवाज निकालता है?`,
          as: `কোনটো প্ৰাণীয়ে "${pickWorldText(target.sound, language)}" বুলি মাতে?`,
          bn: `কোন প্রাণী "${pickWorldText(target.sound, language)}" শব্দ করে ডাকে?`,
        };
        prompt = pickWorldText(q, language);
      }
      options = seededShuffle([target, ...distractors], seed + idx * 13).map((o) => ({
        id: o.id,
        itemId: o.id,
        label: pickWorldText(o.name, language),
        emoji: o.emoji,
        isCorrect: o.id === target.id,
      }));
    } else if (categoryId === 'seasons-weather' && (target.weatherType || target.clothing)) {
      let q: WorldLanguageText;
      if (target.seasonKind === 'phenomenon' && target.weatherType) {
        q = {
          en: `Which natural phenomenon matches this clue? "${pickWorldText(target.weatherType, language)}"`,
          hi: `यह संकेत किस प्राकृतिक घटना से मेल खाता है? "${pickWorldText(target.weatherType, language)}"`,
          as: `এই ইংগিত কোনটো প্ৰাকৃতিক পৰিঘটনাৰ সৈতে মিলে? "${pickWorldText(target.weatherType, language)}"`,
          bn: `এই ইঙ্গিতটি কোন প্রাকৃতিক ঘটনার সঙ্গে মেলে? "${pickWorldText(target.weatherType, language)}"`,
        };
      } else if (target.seasonKind === 'weather' && target.weatherType) {
        q = {
          en: `Which weather condition matches this clue? "${pickWorldText(target.weatherType, language)}"`,
          hi: `यह संकेत किस मौसम की स्थिति से मेल खाता है? "${pickWorldText(target.weatherType, language)}"`,
          as: `এই ইংগিত কোনবিধ বতৰৰ অৱস্থাৰ সৈতে মিলে? "${pickWorldText(target.weatherType, language)}"`,
          bn: `এই ইঙ্গিতটি কোন আবহাওয়ার ধরনের সঙ্গে মেলে? "${pickWorldText(target.weatherType, language)}"`,
        };
      } else if (ageLevel === '7-8' && target.natureChange) {
        q = {
          en: `Which season matches this nature change? "${pickWorldText(target.natureChange, language)}"`,
          hi: `प्रकृति का यह बदलाव किस ऋतु में होता है? "${pickWorldText(target.natureChange, language)}"`,
          as: `প্ৰকৃতিৰ এই পৰিৱৰ্তন কোনটো ঋতুত দেখা যায়? "${pickWorldText(target.natureChange, language)}"`,
          bn: `প্রকৃতির এই পরিবর্তন কোন ঋতুতে দেখা যায়? "${pickWorldText(target.natureChange, language)}"`,
        };
      } else {
        const clueText = target.clothing
          ? pickWorldText(target.clothing, language)
          : pickWorldText(target.fact, language);
        q = {
          en: `Which season matches these clothes? "${clueText}"`,
          hi: `"${clueText}" किस ऋतु में पहने जाते हैं?`,
          as: `"${clueText}" কোনটো ঋতুত পিন্ধা হয়?`,
          bn: `"${clueText}" কোন ঋতুতে পরা হয়?`,
        };
      }
      prompt = pickWorldText(q, language);
      options = seededShuffle([target, ...distractors], seed + idx * 13).map((o) => ({
        id: o.id,
        itemId: o.id,
        label: pickWorldText(o.name, language),
        emoji: o.emoji,
        isCorrect: o.id === target.id,
      }));
    } else if (categoryId === 'things-at-home' && target.useInfo) {
      const q: WorldLanguageText = {
        en: `Which home item is this? "${pickWorldText(target.useInfo, language)}"`,
        hi: `यह घर की कौन-सी वस्तु है? "${pickWorldText(target.useInfo, language)}"`,
        as: `এইটো ঘৰৰ কোনটো বস্তু? "${pickWorldText(target.useInfo, language)}"`,
        bn: `এটি বাড়ির কোন জিনিস? "${pickWorldText(target.useInfo, language)}"`,
      };
      prompt = pickWorldText(q, language);
      options = seededShuffle([target, ...distractors], seed + idx * 13).map((o) => ({
        id: o.id,
        itemId: o.id,
        label: pickWorldText(o.name, language),
        emoji: o.emoji,
        isCorrect: o.id === target.id,
      }));
    } else if (categoryId === 'transport' && target.useInfo) {
      const q: WorldLanguageText = {
        en: `Which vehicle is described here? "${pickWorldText(target.useInfo, language)}"`,
        hi: `यहाँ किस वाहन की बात हो रही है? "${pickWorldText(target.useInfo, language)}"`,
        as: `ইয়াত কোনখন বাহনৰ কথা কোৱা হৈছে? "${pickWorldText(target.useInfo, language)}"`,
        bn: `এখানে কোন যানবাহনের কথা বলা হয়েছে? "${pickWorldText(target.useInfo, language)}"`,
      };
      prompt = pickWorldText(q, language);
      options = seededShuffle([target, ...distractors], seed + idx * 13).map((o) => ({
        id: o.id,
        itemId: o.id,
        label: pickWorldText(o.name, language),
        emoji: o.emoji,
        isCorrect: o.id === target.id,
      }));
    } else if (categoryId === 'insects' && target.habitat) {
      const q: WorldLanguageText = {
        en: `Which creature matches this clue? "${pickWorldText(target.fact, language)}"`,
        hi: `यह संकेत किस छोटे जीव के बारे में सही है? "${pickWorldText(target.fact, language)}"`,
        as: `এই তথ্য কোনটো সৰু জীৱৰ বিষয়ে শুদ্ধ? "${pickWorldText(target.fact, language)}"`,
        bn: `এই তথ্যটি কোন ছোট জীবের সম্পর্কে সঠিক? "${pickWorldText(target.fact, language)}"`,
      };
      prompt = pickWorldText(q, language);
      options = seededShuffle([target, ...distractors], seed + idx * 13).map((o) => ({
        id: o.id,
        itemId: o.id,
        label: pickWorldText(o.name, language),
        emoji: o.emoji,
        isCorrect: o.id === target.id,
      }));
    } else {
      // Fact-based or Opposite quiz
      const q: WorldLanguageText =
        categoryId === 'opposites' && target.oppositeWord
          ? {
              en: `Choose the opposite of "${nameStr}":`,
              hi: `"${nameStr}" का सही विलोम शब्द चुनें:`,
              as: `"${nameStr}"-ৰ বিপৰীত শব্দটো বাছক:`,
              bn: `"${nameStr}"-এর বিপরীত শব্দটি বেছে নাও:`,
            }
          : {
              en: `Read the clue and pick the right answer: "${pickWorldText(target.fact, language)}"`,
              hi: `संकेत पढ़कर सही उत्तर चुनें: "${pickWorldText(target.fact, language)}"`,
              as: `ইংগিত পঢ়ি শুদ্ধ উত্তৰ বাছক: "${pickWorldText(target.fact, language)}"`,
              bn: `ইঙ্গিত পড়ে সঠিক উত্তরটি বেছে নাও: "${pickWorldText(target.fact, language)}"`,
            };
      prompt = pickWorldText(q, language);
      options = seededShuffle([target, ...distractors], seed + idx * 13).map((o) => ({
        id: o.id,
        itemId: categoryId === 'opposites' ? undefined : o.id,
        label:
          categoryId === 'opposites' && o.oppositeWord
            ? pickWorldText(o.oppositeWord, language)
            : pickWorldText(o.name, language),
        emoji: categoryId === 'opposites' && o.oppositeEmoji ? o.oppositeEmoji : o.emoji,
        isCorrect: o.id === target.id,
      }));
    }

    return {
      id: `quiz-${target.id}-${idx}`,
      prompt,
      spokenText: prompt,
      targetItemId: categoryId === 'opposites' ? target.id : undefined,
      targetEmoji: categoryId === 'opposites' ? target.emoji : undefined,
      showTargetEmoji: categoryId === 'opposites',
      options,
      explanation: pickWorldText(target.fact, language),
    };
  });
}

/** 6. Drag-and-Drop / Tap-to-Sort Challenge */
export function buildSortingRound(
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  language: Language,
  seed = 89
): SortingRoundData {
  const items = getCategoryItems(categoryId);
  const meta = getCategoryMeta(categoryId);
  const cardsPerBucket = ageLevel === '4-5' ? 3 : ageLevel === '5-6' ? 4 : 4;

  // Special safety sorting for Things at Home!
  if (categoryId === 'things-at-home') {
    const safeItems = seededShuffle(
      items.filter((i) => i.safetyLevel === 'safe'),
      seed
    ).slice(0, cardsPerBucket);
    const adultItems = seededShuffle(
      items.filter((i) => i.safetyLevel === 'adult-only'),
      seed + 5
    ).slice(0, cardsPerBucket);

    const prompt: WorldLanguageText = {
      en: 'Sort each home object: Safe for Kids or Adults Only!',
      hi: 'घर की चीजों को छाँटें: बच्चों के लिए सुरक्षित या केवल बड़ों के लिए!',
      as: 'ঘৰৰ বস্তুবোৰ ভাগ কৰক: শিশুৰ বাবে নিৰাপদ নে কেৱল ডাঙৰৰ বাবে!',
      bn: 'বাড়ির জিনিসগুলো সাজাও: ছোটদের জন্য নিরাপদ নাকি শুধু বড়দের জন্য!',
    };
    const safeLabel: WorldLanguageText = {
      en: 'Safe for Kids',
      hi: 'बच्चों के लिए सुरक्षित',
      as: 'শিশুৰ বাবে নিৰাপদ',
      bn: 'ছোটদের জন্য নিরাপদ',
    };
    const adultLabel: WorldLanguageText = {
      en: 'Adults Only',
      hi: 'केवल बड़ों के लिए',
      as: 'কেৱল ডাঙৰৰ বাবে',
      bn: 'শুধু বড়দের জন্য',
    };

    const buckets: SortingBucket[] = [
      { id: 'safe', label: pickWorldText(safeLabel, language), emoji: '✅' },
      { id: 'adult-only', label: pickWorldText(adultLabel, language), emoji: '🛡️' },
    ];
    const cards: SortingCard[] = seededShuffle(
      [
        ...safeItems.map((item) => ({ id: item.id, item, bucketId: 'safe' })),
        ...adultItems.map((item) => ({ id: item.id, item, bucketId: 'adult-only' })),
      ],
      seed + 19
    );

    return { prompt: pickWorldText(prompt, language), buckets, cards };
  }

  // Otherwise choose 2 buckets for ages 4-5, or up to 3 buckets for ages 5-8
  const bucketCount = Math.min(ageLevel === '4-5' ? 2 : 3, meta.subgroups.length);
  const chosenGroups =
    meta.subgroups.length > bucketCount
      ? seededShuffle(meta.subgroups, seed + 3).slice(0, bucketCount)
      : meta.subgroups.slice(0, bucketCount);
  const buckets: SortingBucket[] = chosenGroups.map((sg) => ({
    id: sg.id,
    label: pickWorldText(sg.label, language),
    emoji: sg.emoji,
  }));

  const cards: SortingCard[] = [];
  chosenGroups.forEach((sg, idx) => {
    const groupItems = seededShuffle(
      items.filter((i) => i.subgroup === sg.id),
      seed + idx * 11
    ).slice(0, cardsPerBucket);
    groupItems.forEach((item) => {
      cards.push({ id: item.id, item, bucketId: sg.id });
    });
  });

  const promptText: WorldLanguageText = {
    en: 'Drag each card (or tap a card, then tap a basket) to sort it into the right group!',
    hi: 'प्रत्येक कार्ड को सही टोकरी में खींचें या टैप करके रखें!',
    as: 'প্ৰতিখন কাৰ্ড টানি বা টিপি সঠিক খৰাহীত ৰাখক!',
    bn: 'প্রতিটি কার্ড টেনে বা ট্যাপ করে সঠিক ঝুড়িতে সাজিয়ে রাখো!',
  };

  return {
    prompt: pickWorldText(promptText, language),
    buckets,
    cards: seededShuffle(cards, seed + 47),
  };
}

/** 7. Memory Matching Deck */
export function buildMemoryDeck(
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  language: Language,
  seed = 101
): MemoryCardItem[] {
  const items = getCategoryItems(categoryId);
  const pairCount = Math.min(ageLevel === '4-5' ? 4 : ageLevel === '5-6' ? 6 : 8, items.length);
  const shuffledPool = seededShuffle(items, seed);
  const seenVisuals = new Set<string>();
  const seenLabels = new Set<string>();
  const selected: WorldLearningItem[] = [];
  for (const item of shuffledPool) {
    if (selected.length >= pairCount) break;
    const vKey = getWorldItemVisualKey(item.id, item.emoji);
    const oppVisual = categoryId === 'opposites' && item.oppositeEmoji ? `opp-emoji:${item.oppositeEmoji}` : null;
    const nameLabel = pickWorldText(item.name, language).trim().toLowerCase();
    const oppLabel =
      categoryId === 'opposites' && item.oppositeWord
        ? pickWorldText(item.oppositeWord, language).trim().toLowerCase()
        : null;

    if (seenVisuals.has(vKey)) continue;
    if (oppVisual && seenVisuals.has(oppVisual)) continue;
    if (seenLabels.has(nameLabel)) continue;
    if (oppLabel && seenLabels.has(oppLabel)) continue;

    seenVisuals.add(vKey);
    if (oppVisual) seenVisuals.add(oppVisual);
    seenLabels.add(nameLabel);
    if (oppLabel) seenLabels.add(oppLabel);
    selected.push(item);
  }

  const deck: MemoryCardItem[] = [];
  selected.forEach((item) => {
    const nameStr = pickWorldText(item.name, language);
    if (categoryId === 'opposites' && item.oppositeWord && item.oppositeEmoji) {
      deck.push({
        cardId: `${item.id}-a`,
        pairId: item.id,
        itemId: item.id,
        emoji: item.emoji,
        label: nameStr,
        kind: 'picture',
      });
      deck.push({
        cardId: `${item.id}-b`,
        pairId: item.id,
        emoji: item.oppositeEmoji,
        label: pickWorldText(item.oppositeWord, language),
        kind: 'word',
      });
    } else {
      deck.push({
        cardId: `${item.id}-pic`,
        pairId: item.id,
        itemId: item.id,
        emoji: item.emoji,
        label: ageLevel === '4-5' ? nameStr : '',
        kind: 'picture',
      });
      deck.push({
        cardId: `${item.id}-word`,
        pairId: item.id,
        itemId: ageLevel === '4-5' ? item.id : undefined,
        emoji: ageLevel === '4-5' ? item.emoji : '✨',
        label: nameStr,
        kind: 'word',
      });
    }
  });

  return seededShuffle(deck, seed + 7);
}

/** 8. Odd One Out */
export function buildOddOneOutRounds(
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  language: Language,
  seed = 131
): OddOneOutRound[] {
  const items = getCategoryItems(categoryId);
  const meta = getCategoryMeta(categoryId);
  const groups = meta.subgroups.filter((sg) => items.filter((i) => i.subgroup === sg.id).length >= 3);
  const roundCount = ageLevel === '4-5' ? 4 : 5;
  const promptText: WorldLanguageText = {
    en: 'Three pictures belong to the same group. Tap the ODD one out!',
    hi: 'तीन चित्र एक ही समूह के हैं। अलग दिखने वाले चित्र पर टैप करें!',
    as: 'তিনিখন ছবি একে গোটৰ। বেলেগ ছবিখনত টিপক!',
    bn: 'তিনটি ছবি একই দলের। যে ছবিটি আলাদা, সেটিতে ট্যাপ করো!',
  };

  const rounds: OddOneOutRound[] = [];
  for (let i = 0; i < roundCount; i++) {
    const mainGroup = groups[i % groups.length];
    const otherGroups = meta.subgroups.filter((sg) => sg.id !== mainGroup.id);
    const oddGroup = otherGroups[i % otherGroups.length];

    const mainItems = seededShuffle(
      items.filter((item) => item.subgroup === mainGroup.id),
      seed + i * 29
    ).slice(0, 3);
    const oddPool = items.filter((item) => item.subgroup === oddGroup.id);
    const oddItem = seededShuffle(oddPool, seed + i * 31)[0];
    if (!oddItem || mainItems.length < 3) continue;

    const mainLabel = pickWorldText(mainGroup.label, language);
    const oddLabel = pickWorldText(oddGroup.label, language);
    const oddName = pickWorldText(oddItem.name, language);

    const exp: WorldLanguageText = {
      en: `${oddName} belongs to ${oddLabel}, while the other three belong to ${mainLabel}!`,
      hi: `${oddName} "${oddLabel}" समूह का है, जबकि बाकी तीनों "${mainLabel}" के हैं!`,
      as: `${oddName} "${oddLabel}" গোটৰ, কিন্তু বাকী তিনিটা "${mainLabel}" গোটৰ!`,
      bn: `${oddName} হলো "${oddLabel}" দলের, আর বাকি তিনটি "${mainLabel}" দলের!`,
    };

    rounds.push({
      id: `odd-${categoryId}-${i}`,
      prompt: pickWorldText(promptText, language),
      options: seededShuffle(
        [
          ...mainItems.map((m) => ({
            id: m.id,
            itemId: m.id,
            emoji: m.emoji,
            label: pickWorldText(m.name, language),
            isOdd: false,
          })),
          {
            id: oddItem.id,
            itemId: oddItem.id,
            emoji: oddItem.emoji,
            label: oddName,
            isOdd: true,
          },
        ],
        seed + i * 43
      ),
      explanation: pickWorldText(exp, language),
    });
  }

  return rounds;
}

/** 9. Picture Tile Puzzle */
export function buildPicturePuzzle(
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  language: Language,
  seed = 157
): PicturePuzzleData {
  const meta = getCategoryMeta(categoryId);
  const items = getCategoryItems(categoryId);
  const gridSize: 2 | 3 = ageLevel === '7-8' ? 3 : 2;
  const totalTiles = gridSize * gridSize;
  const featuredItems = seededShuffle(items, seed).slice(0, totalTiles);

  const solved = Array.from({ length: totalTiles }, (_, idx) => idx);
  let shuffled = seededShuffle(solved, seed + 13);
  // Ensure puzzle never starts already solved
  if (shuffled.every((val, idx) => val === idx)) {
    shuffled = [...solved.slice(1), solved[0]];
  }

  const easternTotalTiles = totalTiles
    .toString()
    .replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);

  const clueText: WorldLanguageText = {
    en: 'Tap any two tiles to swap them until numbers 1 to ' + totalTiles + ' are in order!',
    hi: '1 से ' + totalTiles + ' तक सही क्रम बनाने के लिए किन्हीं दो टुकड़ों पर टैप करके जगह बदलें!',
    as: '১ৰ পৰা ' + easternTotalTiles + ' লৈ সঠিক ক্ৰমত সজাবলৈ যিকোনো দুটা টুকুৰাত টিপি সলনি কৰক!',
    bn: '১ থেকে ' + easternTotalTiles + ' পর্যন্ত সঠিক ক্রমে সাজাতে যেকোনো দুটি টাইলে ট্যাপ করে অদলবদল করো!',
  };

  return {
    gridSize,
    title: pickWorldText(meta.title, language),
    clue: pickWorldText(clueText, language),
    featuredItems,
    initialOrder: shuffled,
  };
}

/** 10. Mini Revision Test (Mixed review across recognition, word match, facts & safety) */
export function buildRevisionTest(
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  language: Language,
  seed = 191
): MultipleChoiceRound[] {
  const match = buildMatchWordRounds(categoryId, ageLevel, language, seed + 3).slice(0, 2);
  const find = buildFindPictureRounds(categoryId, ageLevel, language, seed + 11).slice(0, 2);
  const quiz = buildQuizRounds(categoryId, ageLevel, language, seed + 29).slice(
    0,
    ageLevel === '4-5' ? 2 : 3
  );
  return [...match, ...find, ...quiz];
}
