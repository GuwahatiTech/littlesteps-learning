import { Language } from '../types/learning';
import {
  pickWorldText,
  WorldAgeLevel,
  WorldCategoryId,
  WorldLanguageText,
  WorldLearningItem,
} from '../types/worldExplorer';
import { getCategoryItems, getCategoryMeta } from '../data/worldExplorer';
import { WORLD_SEQUENCE_STORIES } from '../data/worldExplorer/sequencesData';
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

// ============================================================================
// PHASE 2B BATCH 6: 5 GENUINELY NEW INTERACTIVE ACTIVITY GENERATORS
// ============================================================================

export type SoundClueMotif = 'animal' | 'transport' | 'nature' | 'home' | 'chime';

export interface SoundClueRound {
  id: string;
  prompt: string;
  soundMotif: SoundClueMotif;
  clueText: string;
  spokenText: string;
  options: {
    id: string;
    itemId: string;
    label: string;
    emoji: string;
    secondaryEmoji?: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

export interface PictureSequenceStep {
  id: string;
  itemId?: string;
  emoji: string;
  label: string;
  caption: string;
}

export interface PictureSequenceRound {
  id: string;
  title: string;
  prompt: string;
  explanation: string;
  correctSteps: PictureSequenceStep[];
  shuffledSteps: PictureSequenceStep[];
}

export interface WordBuilderTile {
  tileId: string;
  text: string;
  isDistractor: boolean;
}

export interface WordBuilderRound {
  id: string;
  itemId: string;
  emoji: string;
  secondaryEmoji?: string;
  prompt: string;
  clue: string;
  targetWord: string;
  targetTiles: string[];
  tileBank: WordBuilderTile[];
  spokenText: string;
  explanation: string;
}

export interface ConceptConnectRound {
  id: string;
  prompt: string;
  leftItems: {
    pairId: string;
    itemId: string;
    emoji: string;
    label: string;
  }[];
  rightConcepts: {
    pairId: string;
    label: string;
    badgeEmoji: string;
  }[];
  explanation: string;
}

export interface TrueFalseRound {
  id: string;
  itemId: string;
  emoji: string;
  secondaryEmoji?: string;
  itemLabel: string;
  statement: string;
  isTrue: boolean;
  explanation: string;
}

function primaryNameToken(raw: string): string {
  return raw.split('(')[0].split('/')[0].trim();
}

function containsAnswerSpoiler(clue: string, itemName: string): boolean {
  const cleanName = primaryNameToken(itemName).toLowerCase();
  if (cleanName.length < 2) return false;
  return clue.toLowerCase().includes(cleanName);
}

/**
 * Splits a word into child-friendly spelling tiles:
 * - English: uppercase ASCII letters (A-Z)
 * - Hindi / Assamese / Bengali: grapheme/akshar clusters keeping matras & virama conjuncts intact
 */
export function segmentWordIntoTiles(rawWord: string, language: Language): string[] {
  const cleaned = primaryNameToken(rawWord)
    .replace(/['’.,!?–—-]/g, ' ')
    .trim()
    .split(/\s+/)[0] || '';

  if (!cleaned) return [];

  if (language === 'en') {
    return cleaned
      .replace(/[^A-Za-z]/g, '')
      .toUpperCase()
      .split('');
  }

  // Indic scripts: keep vowel signs (matras), chandrabindu/anusvara, nukta & halant conjuncts together
  const chars = Array.from(cleaned);
  const VIRAMA = new Set(['\u094D', '\u09CD']);
  const COMBINING = /[\u0900-\u0903\u093A-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09CD\u09D7\u09E2\u09E3\u200C\u200D]/;

  const tiles: string[] = [];
  let i = 0;
  while (i < chars.length) {
    let cluster = chars[i];
    i++;
    while (i < chars.length) {
      const ch = chars[i];
      if (VIRAMA.has(ch)) {
        cluster += ch;
        i++;
        // Attach the following consonant after virama if present (forming conjunct akshar)
        if (i < chars.length && !/\s/.test(chars[i])) {
          cluster += chars[i];
          i++;
        }
      } else if (COMBINING.test(ch)) {
        cluster += ch;
        i++;
      } else {
        break;
      }
    }
    if (cluster.trim()) {
      tiles.push(cluster);
    }
  }
  return tiles;
}

const DISTRACTOR_TILES_BY_LANG: Record<Language, string[]> = {
  en: ['A', 'E', 'I', 'O', 'R', 'S', 'T', 'N', 'L', 'M', 'P', 'B', 'C', 'D', 'K'],
  hi: ['क', 'म', 'ल', 'न', 'र', 'स', 'त', 'प', 'ब', 'ग', 'च', 'ह'],
  as: ['ক', 'ম', 'ল', 'ন', 'ৰ', 'স', 'ত', 'প', 'ব', 'গ', 'চ', 'হ'],
  bn: ['ক', 'ম', 'ল', 'ন', 'র', 'স', 'ত', 'প', 'ব', 'গ', 'চ', 'হ'],
};

function motifForCategory(categoryId: WorldCategoryId): SoundClueMotif {
  if (categoryId === 'animals' || categoryId === 'insects') return 'animal';
  if (categoryId === 'transport') return 'transport';
  if (categoryId === 'seasons-weather') return 'nature';
  if (categoryId === 'things-at-home') return 'home';
  return 'chime';
}

function buildSpoilerFreeSoundClue(
  item: WorldLearningItem,
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  language: Language
): string {
  const meta = getCategoryMeta(categoryId);
  const subgroupMeta = meta.subgroups.find((s) => s.id === item.subgroup);
  const subgroupLabel = subgroupMeta ? pickWorldText(subgroupMeta.label, language) : '';
  const nameStr = pickWorldText(item.name, language);

  let clue = '';

  if (categoryId === 'animals' && item.sound) {
    const soundStr = pickWorldText(item.sound, language);
    if (ageLevel === '7-8' && item.home) {
      const homeLabel: WorldLanguageText = {
        en: `Sound: "${soundStr}" · Home: ${pickWorldText(item.home, language)}`,
        hi: `आवाज: "${soundStr}" · आवास: ${pickWorldText(item.home, language)}`,
        as: `মাত: "${soundStr}" · বাসস্থান: ${pickWorldText(item.home, language)}`,
        bn: `ডাক: "${soundStr}" · বাসস্থান: ${pickWorldText(item.home, language)}`,
      };
      clue = pickWorldText(homeLabel, language);
    } else {
      const soundOnly: WorldLanguageText = {
        en: `Sound clue: "${soundStr}"`,
        hi: `आवाज का संकेत: "${soundStr}"`,
        as: `মাতৰ ইংগিত: "${soundStr}"`,
        bn: `ডাকের ইঙ্গিত: "${soundStr}"`,
      };
      clue = pickWorldText(soundOnly, language);
    }
  } else if (categoryId === 'transport' && (item.sound || item.movement)) {
    const parts: string[] = [];
    if (item.sound) parts.push(`"${pickWorldText(item.sound, language)}"`);
    if (item.movement) parts.push(pickWorldText(item.movement, language));
    if (ageLevel === '7-8' && item.useInfo && !containsAnswerSpoiler(pickWorldText(item.useInfo, language), nameStr)) {
      parts.push(pickWorldText(item.useInfo, language));
    }
    clue = parts.join(' · ');
  } else if (categoryId === 'things-at-home' && item.useInfo) {
    const useStr = pickWorldText(item.useInfo, language);
    if (ageLevel === '4-5' && subgroupLabel) {
      clue = `${subgroupLabel} · ${useStr}`;
    } else {
      clue = useStr;
    }
  } else if (categoryId === 'seasons-weather') {
    if (item.weatherType) {
      clue = pickWorldText(item.weatherType, language);
    } else if (item.clothing) {
      clue = pickWorldText(item.clothing, language);
    }
    if (ageLevel === '7-8' && item.natureChange && !containsAnswerSpoiler(pickWorldText(item.natureChange, language), nameStr)) {
      clue = pickWorldText(item.natureChange, language);
    }
  } else if (categoryId === 'fruits-vegetables' && item.colorName && item.shapeName) {
    const cStr = pickWorldText(item.colorName, language);
    const sStr = pickWorldText(item.shapeName, language);
    const fvClue: WorldLanguageText = {
      en: `${subgroupLabel} · Colour: ${cStr} · Shape: ${sStr}`,
      hi: `${subgroupLabel} · रंग: ${cStr} · आकार: ${sStr}`,
      as: `${subgroupLabel} · ৰং: ${cStr} · আকৃতি: ${sStr}`,
      bn: `${subgroupLabel} · রঙ: ${cStr} · আকার: ${sStr}`,
    };
    clue = pickWorldText(fvClue, language);
  } else if (categoryId === 'insects') {
    const parts: string[] = [];
    if (item.colorName) parts.push(pickWorldText(item.colorName, language));
    if (item.habitat) parts.push(pickWorldText(item.habitat, language));
    if (ageLevel === '7-8' && item.bodyParts) parts.push(pickWorldText(item.bodyParts, language));
    clue = parts.join(' · ');
  } else if (categoryId === 'opposites' && item.oppositeWord) {
    const oppWord = pickWorldText(item.oppositeWord, language);
    const oppClue: WorldLanguageText = {
      en: `Find the partner picture that is the opposite of "${oppWord}"`,
      hi: `"${oppWord}" के उल्टे अर्थ वाला सही चित्र पहचानें`,
      as: `"${oppWord}"-ৰ বিপৰীত অৰ্থৰ সঠিক ছবিখন বাছক`,
      bn: `"${oppWord}"-এর বিপরীত অর্থের সঠিক ছবিটি বেছে নাও`,
    };
    clue = pickWorldText(oppClue, language);
  }

  // Final safety fallback ensuring clue is non-empty and never leaks target name
  if (!clue || containsAnswerSpoiler(clue, nameStr)) {
    const fallbackParts = [
      subgroupLabel,
      item.colorName ? pickWorldText(item.colorName, language) : '',
      item.shapeName ? pickWorldText(item.shapeName, language) : '',
      item.habitat ? pickWorldText(item.habitat, language) : '',
      item.movement ? pickWorldText(item.movement, language) : '',
      item.clothing ? pickWorldText(item.clothing, language) : '',
    ].filter((p) => p && !containsAnswerSpoiler(p, nameStr));

    clue =
      fallbackParts.join(' · ') ||
      pickWorldText(
        {
          en: `Listen closely and spot the matching picture from ${subgroupLabel || 'this world'}!`,
          hi: `${subgroupLabel || 'इस समूह'} में से सही चित्र ध्यान से पहचानें!`,
          as: `${subgroupLabel || 'এই গোট'}ৰ পৰা সঠিক ছবিখন মন দি বাছক!`,
          bn: `${subgroupLabel || 'এই দল'} থেকে সঠিক ছবিটি মন দিয়ে বেছে নাও!`,
        },
        language
      );
  }

  return clue;
}

/** 11. Listen & Choose (Sound & Spoken Clue Detective) */
export function buildSoundClueRounds(
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  language: Language,
  seed = 211
): SoundClueRound[] {
  const items = getCategoryItems(categoryId);
  const count = Math.min(roundCountForAge(ageLevel), items.length);
  const optCount = optionCountForAge(ageLevel);
  const targets = seededShuffle(items, seed).slice(0, count);
  const isOpp = categoryId === 'opposites';

  const promptText: WorldLanguageText = {
    en: 'Listen to the sound clue (or read the clue box), then choose the matching picture!',
    hi: 'ध्वनि संकेत सुनें (या लिखा संकेत पढ़ें), फिर सही चित्र चुनें!',
    as: 'শব্দৰ ইংগিত শুনক (বা লিখা ইংগিত পঢ়ক), তাৰ পাছত শুদ্ধ ছবিখন বাছক!',
    bn: 'শব্দের ইঙ্গিত শোনো (অথবা লেখা ইঙ্গিত পড়ো), তারপর সঠিক ছবিটি বেছে নাও!',
  };

  return targets.map((target, idx) => {
    const clueText = buildSpoilerFreeSoundClue(target, categoryId, ageLevel, language);
    const distractors = pickDistractors(
      items,
      target,
      optCount - 1,
      seed + idx * 23,
      (cand) => {
        const candClue = buildSpoilerFreeSoundClue(cand, categoryId, ageLevel, language);
        return candClue.toLowerCase() !== clueText.toLowerCase();
      },
      (cand) => {
        const keys = [`label:${pickWorldText(cand.name, language).trim().toLowerCase()}`];
        if (cand.sound) keys.push(`sound:${cand.sound.en.trim().toLowerCase()}`);
        if (cand.oppositeWord && isOpp) {
          keys.push(`opp:${pickWorldText(cand.oppositeWord, language).trim().toLowerCase()}`);
        }
        return keys;
      }
    );

    const options = seededShuffle([target, ...distractors], seed + idx * 37).map((opt) => ({
      id: opt.id,
      itemId: opt.id,
      label: ageLevel === '4-5' ? pickWorldText(opt.name, language) : '',
      emoji: opt.emoji,
      secondaryEmoji: isOpp ? undefined : opt.oppositeEmoji,
      isCorrect: opt.id === target.id,
    }));

    return {
      id: `sound-clue-${target.id}-${idx}`,
      prompt: pickWorldText(promptText, language),
      soundMotif: motifForCategory(categoryId),
      clueText,
      spokenText: clueText,
      options,
      explanation: `${pickWorldText(target.name, language)}: ${pickWorldText(target.fact, language)}`,
    };
  });
}

/** 12. Picture Sequence Story (Age-scaled 3 / 4 / 5 logical steps) */
export function buildPictureSequenceRounds(
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  language: Language,
  seed = 223
): PictureSequenceRound[] {
  const stories = WORLD_SEQUENCE_STORIES[categoryId] || WORLD_SEQUENCE_STORIES['fruits-vegetables'];
  const orderedStories = seededShuffle(stories, seed);
  const stepIndices = ageLevel === '4-5' ? [0, 2, 4] : ageLevel === '5-6' ? [0, 1, 3, 4] : [0, 1, 2, 3, 4];

  return orderedStories.map((story, idx) => {
    const correctSteps: PictureSequenceStep[] = stepIndices.map((stepIdx) => {
      const s = story.steps[stepIdx];
      return {
        id: s.id,
        itemId: s.itemId,
        emoji: s.emoji,
        label: pickWorldText(s.label, language),
        caption: pickWorldText(s.caption, language),
      };
    });

    let shuffledSteps = seededShuffle(correctSteps, seed + idx * 17 + 5);
    // Guarantee sequence never starts already solved
    if (shuffledSteps.every((s, i) => s.id === correctSteps[i].id)) {
      shuffledSteps = [...correctSteps.slice(1), correctSteps[0]];
    }

    return {
      id: `${story.id}-${ageLevel}`,
      title: pickWorldText(story.title, language),
      prompt: pickWorldText(story.prompt, language),
      explanation: pickWorldText(story.explanation, language),
      correctSteps,
      shuffledSteps,
    };
  });
}

/** 13. Build the Word (Grapheme-safe letter & Indic akshar tile builder) */
export function buildWordBuilderRounds(
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  language: Language,
  seed = 239
): WordBuilderRound[] {
  const items = getCategoryItems(categoryId);
  const roundCount = ageLevel === '4-5' ? 4 : ageLevel === '5-6' ? 5 : 6;
  const distractorCount = ageLevel === '4-5' ? 0 : ageLevel === '5-6' ? 2 : 3;

  const candidates = items
    .map((item) => {
      const targetWord = primaryNameToken(pickWorldText(item.name, language)).split(/\s+/)[0] || '';
      const tiles = segmentWordIntoTiles(targetWord, language);
      return { item, targetWord, tiles };
    })
    .filter((entry) => entry.tiles.length >= 2 && entry.tiles.length <= 10);

  // Age-matched word length preference
  const preferred = candidates.filter(({ tiles }) => {
    if (ageLevel === '4-5') return tiles.length >= 2 && tiles.length <= 5;
    if (ageLevel === '5-6') return tiles.length >= 3 && tiles.length <= 7;
    return tiles.length >= 4 && tiles.length <= 10;
  });

  const pool = preferred.length >= roundCount ? preferred : candidates;
  const chosen = seededShuffle(pool, seed).slice(0, Math.min(roundCount, pool.length));

  const promptText: WorldLanguageText = {
    en: 'Tap the letter tiles in order to build the name of this picture!',
    hi: 'इस चित्र का नाम बनाने के लिए अक्षर टाइल्स पर सही क्रम में टैप करें!',
    as: 'এই ছবিখনৰ নাম গঢ়িবলৈ আখৰৰ টুকুৰাবোৰত সঠিক ক্ৰমত টিপক!',
    bn: 'এই ছবির নাম তৈরি করতে অক্ষর টাইলগুলোতে সঠিক ক্রমে ট্যাপ করো!',
  };

  const distractorPool = DISTRACTOR_TILES_BY_LANG[language];

  return chosen.map(({ item, targetWord, tiles }, idx) => {
    const targetSet = new Set(tiles);
    const availableDistractors = seededShuffle(
      distractorPool.filter((ch) => !targetSet.has(ch)),
      seed + idx * 19
    ).slice(0, distractorCount);

    const rawBank: WordBuilderTile[] = [
      ...tiles.map((text, tIdx) => ({
        tileId: `${item.id}-t-${tIdx}`,
        text,
        isDistractor: false,
      })),
      ...availableDistractors.map((text, dIdx) => ({
        tileId: `${item.id}-d-${dIdx}`,
        text,
        isDistractor: true,
      })),
    ];

    let shuffledBank = seededShuffle(rawBank, seed + idx * 31 + 7);
    if (
      distractorCount === 0 &&
      shuffledBank.length > 1 &&
      shuffledBank.every((t, i) => t.text === tiles[i])
    ) {
      shuffledBank = [...shuffledBank.slice(1), shuffledBank[0]];
    }

    const clue = buildSpoilerFreeSoundClue(item, categoryId, ageLevel, language);

    return {
      id: `build-word-${item.id}-${idx}`,
      itemId: item.id,
      emoji: item.emoji,
      secondaryEmoji: undefined,
      prompt: pickWorldText(promptText, language),
      clue,
      targetWord: language === 'en' ? tiles.join('') : targetWord,
      targetTiles: tiles,
      tileBank: shuffledBank,
      spokenText: pickWorldText(item.name, language),
      explanation: `${pickWorldText(item.name, language)} — ${pickWorldText(item.fact, language)}`,
    };
  });
}

function conceptForItem(
  item: WorldLearningItem,
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  language: Language
): { label: string; badgeEmoji: string } {
  const meta = getCategoryMeta(categoryId);
  const sg = meta.subgroups.find((s) => s.id === item.subgroup);

  if (categoryId === 'opposites' && item.oppositeWord) {
    return {
      label: pickWorldText(item.oppositeWord, language),
      badgeEmoji: item.oppositeEmoji || '⚖️',
    };
  }
  if (categoryId === 'animals') {
    if (ageLevel === '4-5' && item.sound) {
      return { label: pickWorldText(item.sound, language), badgeEmoji: '🔊' };
    }
    if (ageLevel === '5-6' && item.baby) {
      return { label: pickWorldText(item.baby, language), badgeEmoji: '🐾' };
    }
    if (item.home) {
      return { label: pickWorldText(item.home, language), badgeEmoji: '🏡' };
    }
  }
  if (categoryId === 'things-at-home' && item.useInfo) {
    return {
      label: pickWorldText(item.useInfo, language),
      badgeEmoji: item.safetyLevel === 'adult-only' ? '🛡️' : sg?.emoji || '🏡',
    };
  }
  if (categoryId === 'transport') {
    if (ageLevel === '7-8' && item.useInfo) {
      return { label: pickWorldText(item.useInfo, language), badgeEmoji: sg?.emoji || '🚦' };
    }
    if (item.movement) {
      return { label: pickWorldText(item.movement, language), badgeEmoji: sg?.emoji || '🛣️' };
    }
    if (item.useInfo) {
      return { label: pickWorldText(item.useInfo, language), badgeEmoji: sg?.emoji || '🚦' };
    }
  }
  if (categoryId === 'seasons-weather') {
    if (ageLevel === '7-8' && item.natureChange) {
      return { label: pickWorldText(item.natureChange, language), badgeEmoji: '🌿' };
    }
    if (item.weatherType) {
      return { label: pickWorldText(item.weatherType, language), badgeEmoji: '🌤️' };
    }
    if (item.clothing) {
      return { label: pickWorldText(item.clothing, language), badgeEmoji: '👕' };
    }
  }
  if (categoryId === 'insects') {
    if (ageLevel === '7-8' && item.bodyParts) {
      return { label: pickWorldText(item.bodyParts, language), badgeEmoji: '🔎' };
    }
    if (item.habitat) {
      return { label: pickWorldText(item.habitat, language), badgeEmoji: '🌿' };
    }
  }
  if (categoryId === 'fruits-vegetables' && item.colorName && item.shapeName) {
    return {
      label: `${pickWorldText(item.colorName, language)} · ${pickWorldText(item.shapeName, language)}`,
      badgeEmoji: sg?.emoji || '🥗',
    };
  }

  return {
    label: pickWorldText(item.fact, language),
    badgeEmoji: sg?.emoji || '✨',
  };
}

/** 14. Concept Connector (Open Two-Column Related-Pair Challenge) */
export function buildConceptConnectRounds(
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  language: Language,
  seed = 251
): ConceptConnectRound[] {
  const items = getCategoryItems(categoryId);
  const pairsPerRound = ageLevel === '4-5' ? 3 : ageLevel === '5-6' ? 4 : 5;
  const roundCount = 2;

  const promptByCat: Record<WorldCategoryId, WorldLanguageText> = {
    'fruits-vegetables': {
      en: 'Connect each fruit or vegetable to its matching colour & shape!',
      hi: 'हर फल या सब्जी को उसके सही रंग और आकार से जोड़ें!',
      as: 'প্ৰতিটো ফল বা পাচলিক ইয়াৰ সঠিক ৰং আৰু আকৃতিৰ সৈতে মিলাওক!',
      bn: 'প্রতিটি ফল বা সবজিকে তার সঠিক রঙ ও আকারের সঙ্গে মেলাও!',
    },
    insects: {
      en: 'Connect each creature to its matching habitat or feature!',
      hi: 'प्रत्येक छोटे जीव को उसके सही आवास या विशेषता से जोड़ें!',
      as: 'প্ৰতিটো সৰু জীৱক ইয়াৰ সঠিক বাসস্থান বা বৈশিষ্ট্যৰ সৈতে মিলাওক!',
      bn: 'প্রতিটি ছোট জীবকে তার সঠিক বাসস্থান বা বৈশিষ্ট্যের সঙ্গে মেলাও!',
    },
    'seasons-weather': {
      en: 'Connect each season, weather or phenomenon to its matching clue!',
      hi: 'हर ऋतु, मौसम या प्राकृतिक घटना को उसके सही संकेत से जोड़ें!',
      as: 'প্ৰতিটো ঋতু, বতৰ বা পৰিঘটনাক ইয়াৰ সঠিক ইংগিতৰ সৈতে মিলাওক!',
      bn: 'প্রতিটি ঋতু, আবহাওয়া বা ঘটনাকে তার সঠিক ইঙ্গিতের সঙ্গে মেলাও!',
    },
    opposites: {
      en: 'Connect each picture word on the left to its true opposite on the right!',
      hi: 'बाईं ओर के हर शब्द को दाईं ओर उसके सही विलोम शब्द से जोड़ें!',
      as: 'বাঁওফালৰ প্ৰতিটো শব্দক সোঁফালৰ সঠিক বিপৰীত শব্দৰ সৈতে মিলাওক!',
      bn: 'বাঁদিকের প্রতিটি শব্দকে ডানদিকের সঠিক বিপরীত শব্দের সঙ্গে মেলাও!',
    },
    animals: {
      en:
        ageLevel === '4-5'
          ? 'Connect each animal to the sound it makes!'
          : ageLevel === '5-6'
            ? 'Connect each animal to its baby name!'
            : 'Connect each animal to its home!',
      hi:
        ageLevel === '4-5'
          ? 'हर जानवर को उसकी आवाज से जोड़ें!'
          : ageLevel === '5-6'
            ? 'हर जानवर को उसके बच्चे के नाम से जोड़ें!'
            : 'हर जानवर को उसके आवास से जोड़ें!',
      as:
        ageLevel === '4-5'
          ? 'প্ৰতিটো প্ৰাণীক ইয়াৰ মাতৰ সৈতে মিলাওক!'
          : ageLevel === '5-6'
            ? 'প্ৰতিটো প্ৰাণীক ইয়াৰ পোৱালিৰ নামৰ সৈতে মিলাওক!'
            : 'প্ৰতিটো প্ৰাণীক ইয়াৰ বাসস্থানৰ সৈতে মিলাওক!',
      bn:
        ageLevel === '4-5'
          ? 'প্রতিটি প্রাণীকে তার ডাকের সঙ্গে মেলাও!'
          : ageLevel === '5-6'
            ? 'প্রতিটি প্রাণীকে তার ছানার নামের সঙ্গে মেলাও!'
            : 'প্রতিটি প্রাণীকে তার বাসস্থানের সঙ্গে মেলাও!',
    },
    'things-at-home': {
      en: 'Connect each household object to how we use it!',
      hi: 'घर की हर वस्तु को उसके सही उपयोग से जोड़ें!',
      as: 'ঘৰৰ প্ৰতিটো বস্তুক ইয়াৰ সঠিক ব্যৱহাৰৰ সৈতে মিলাওক!',
      bn: 'বাড়ির প্রতিটি জিনিসকে তার সঠিক ব্যবহারের সঙ্গে মেলাও!',
    },
    transport: {
      en: 'Connect each vehicle to how or where it travels!',
      hi: 'हर वाहन को उसकी यात्रा या काम से जोड़ें!',
      as: 'প্ৰতিখন বাহনক ইয়াৰ চলন বা কামৰ সৈতে মিলাওক!',
      bn: 'প্রতিটি যানবাহনকে তার চলাচল বা কাজের সঙ্গে মেলাও!',
    },
  };

  const shuffledPool = seededShuffle(items, seed);
  const usedGlobalIds = new Set<string>();
  const rounds: ConceptConnectRound[] = [];

  for (let r = 0; r < roundCount; r++) {
    const picked: { item: WorldLearningItem; concept: { label: string; badgeEmoji: string } }[] = [];
    const usedConcepts = new Set<string>();
    const usedVisuals = new Set<string>();
    const usedLeftLabels = new Set<string>();

    const tryCollect = (allowGlobalReuse: boolean) => {
      for (const cand of shuffledPool) {
        if (picked.length >= pairsPerRound) break;
        if (!allowGlobalReuse && usedGlobalIds.has(cand.id)) continue;
        if (picked.some((p) => p.item.id === cand.id)) continue;

        const vKey = getWorldItemVisualKey(cand.id, cand.emoji);
        const leftLabel = pickWorldText(cand.name, language).trim().toLowerCase();
        const concept = conceptForItem(cand, categoryId, ageLevel, language);
        const conceptKey = concept.label.trim().toLowerCase();

        if (!conceptKey || usedVisuals.has(vKey) || usedLeftLabels.has(leftLabel) || usedConcepts.has(conceptKey)) {
          continue;
        }
        // Prevent spoiler where concept literally repeats the item's own name
        if (categoryId !== 'opposites' && containsAnswerSpoiler(concept.label, pickWorldText(cand.name, language))) {
          continue;
        }

        usedVisuals.add(vKey);
        usedLeftLabels.add(leftLabel);
        usedConcepts.add(conceptKey);
        picked.push({ item: cand, concept });
      }
    };

    tryCollect(false);
    if (picked.length < pairsPerRound) {
      tryCollect(true);
    }

    picked.forEach((p) => usedGlobalIds.add(p.item.id));

    const leftItems = picked.map(({ item }) => ({
      pairId: item.id,
      itemId: item.id,
      emoji: item.emoji,
      label: pickWorldText(item.name, language),
    }));

    let rightConcepts = seededShuffle(
      picked.map(({ item, concept }) => ({
        pairId: item.id,
        label: concept.label,
        badgeEmoji: concept.badgeEmoji,
      })),
      seed + r * 41 + 9
    );

    if (
      rightConcepts.length > 1 &&
      rightConcepts.every((rc, i) => rc.pairId === leftItems[i].pairId)
    ) {
      rightConcepts = [...rightConcepts.slice(1), rightConcepts[0]];
    }

    rounds.push({
      id: `connect-${categoryId}-${r}`,
      prompt: pickWorldText(promptByCat[categoryId], language),
      leftItems,
      rightConcepts,
      explanation: pickWorldText(
        {
          en: 'Great matching! Connecting pictures with real facts builds strong memory!',
          hi: 'शानदार मिलान! चित्रों को सही तथ्यों से जोड़ने से याददाश्त तेज होती है!',
          as: 'বৰ ধুনীয়া মিলোৱা! ছবিৰ সৈতে তথ্য মিলালে মনত ৰখা শক্তি বাঢ়ে!',
          bn: 'দারুণ মিলিয়েছ! ছবির সঙ্গে তথ্য মেলালে স্মৃতিশক্তি আরও মজবুত হয়!',
        },
        language
      ),
    });
  }

  return rounds;
}

/** 15. True or False Explorer (Fact-Checker & Reasoning Challenge) */
export function buildTrueFalseRounds(
  categoryId: WorldCategoryId,
  ageLevel: WorldAgeLevel,
  language: Language,
  seed = 263
): TrueFalseRound[] {
  const items = getCategoryItems(categoryId);
  const meta = getCategoryMeta(categoryId);
  const count = Math.min(ageLevel === '4-5' ? 5 : ageLevel === '5-6' ? 6 : 8, items.length);
  const targets = seededShuffle(items, seed).slice(0, count);

  return targets.map((target, idx) => {
    const shouldBeTrue = idx % 2 === 0;
    const itemName = pickWorldText(target.name, language);
    const actualSubgroup = meta.subgroups.find((s) => s.id === target.subgroup) || meta.subgroups[0];
    const otherSubgroups = meta.subgroups.filter((s) => s.id !== target.subgroup);
    const wrongSubgroup = otherSubgroups[idx % Math.max(1, otherSubgroups.length)] || actualSubgroup;

    let statement = '';
    let explanation = pickWorldText(target.fact, language);
    let isTrue = shouldBeTrue;

    if (categoryId === 'opposites' && target.oppositeWord) {
      const trueOpp = pickWorldText(target.oppositeWord, language);
      const wrongCandidates = items.filter(
        (cand) =>
          cand.id !== target.id &&
          cand.oppositeWord &&
          pickWorldText(cand.oppositeWord, language).trim().toLowerCase() !== trueOpp.trim().toLowerCase() &&
          pickWorldText(cand.oppositeWord, language).trim().toLowerCase() !== itemName.trim().toLowerCase()
      );
      const wrongItem = seededShuffle(wrongCandidates, seed + idx * 17)[0];
      const shownOpp = shouldBeTrue || !wrongItem?.oppositeWord ? trueOpp : pickWorldText(wrongItem.oppositeWord, language);
      isTrue = shownOpp === trueOpp;
      const st: WorldLanguageText = {
        en: `The opposite of "${itemName}" is "${shownOpp}".`,
        hi: `"${itemName}" का विलोम शब्द "${shownOpp}" है।`,
        as: `"${itemName}"-ৰ বিপৰীত শব্দ হৈছে "${shownOpp}"।`,
        bn: `"${itemName}"-এর বিপরীত শব্দ হলো "${shownOpp}"।`,
      };
      statement = pickWorldText(st, language);
      explanation = pickWorldText(
        {
          en: `The true opposite of "${itemName}" is "${trueOpp}". ${pickWorldText(target.fact, language)}`,
          hi: `"${itemName}" का सही विलोम "${trueOpp}" है। ${pickWorldText(target.fact, language)}`,
          as: `"${itemName}"-ৰ শুদ্ধ বিপৰীত শব্দ হ’ল "${trueOpp}"। ${pickWorldText(target.fact, language)}`,
          bn: `"${itemName}"-এর সঠিক বিপরীত শব্দ হলো "${trueOpp}"। ${pickWorldText(target.fact, language)}`,
        },
        language
      );
    } else if (categoryId === 'things-at-home' && target.safetyLevel) {
      const claimSafe = shouldBeTrue ? target.safetyLevel === 'safe' : target.safetyLevel !== 'safe';
      isTrue = claimSafe === (target.safetyLevel === 'safe');
      const st: WorldLanguageText = claimSafe
        ? {
            en: `"${itemName}" is safe for kids to use gently on their own.`,
            hi: `"${itemName}" बच्चों के लिए अकेले उपयोग करना सुरक्षित है।`,
            as: `"${itemName}" শিশুৱে নিজে ব্যৱহাৰ কৰাটো নিৰাপদ।`,
            bn: `"${itemName}" ছোটদের নিজেরা ব্যবহার করা নিরাপদ।`,
          }
        : {
            en: `"${itemName}" is for Adults Only — kids should never touch or operate it alone.`,
            hi: `"${itemName}" केवल बड़ों के लिए है — बच्चों को इसे अकेले नहीं छूना चाहिए।`,
            as: `"${itemName}" কেৱল ডাঙৰৰ বাবে — শিশুৱে ইয়াক অকলে চুব নালাগে।`,
            bn: `"${itemName}" শুধু বড়দের জন্য — ছোটদের এটি একা ছোঁয়া উচিত নয়।`,
          };
      statement = pickWorldText(st, language);
      explanation = target.safetyNote
        ? pickWorldText(target.safetyNote, language)
        : pickWorldText(target.fact, language);
    } else if (categoryId === 'insects' && target.creatureClass === 'arachnid') {
      const claimArachnid = shouldBeTrue;
      isTrue = claimArachnid;
      const st: WorldLanguageText = claimArachnid
        ? {
            en: `"${itemName}" is an arachnid with 8 legs — not an insect!`,
            hi: `"${itemName}" 8 पैरों वाला एक अरैक्निड है — कीट नहीं!`,
            as: `"${itemName}" ৮খন ঠেং থকা এৰেকনিড — পোক-পতংগ নহয়!`,
            bn: `"${itemName}" ৮টি পা-ওয়ালা অ্যারাকনিড — এটি পোকা নয়!`,
          }
        : {
            en: `"${itemName}" is an insect with 6 legs.`,
            hi: `"${itemName}" 6 पैरों वाला एक कीट है।`,
            as: `"${itemName}" ৬খন ঠেং থকা পোক-পতংগ।`,
            bn: `"${itemName}" ৬টি পা-ওয়ালা একটি পোকা।`,
          };
      statement = pickWorldText(st, language);
    } else if (categoryId === 'seasons-weather') {
      const claimedGroup = shouldBeTrue ? actualSubgroup : wrongSubgroup;
      isTrue = claimedGroup.id === actualSubgroup.id;
      const groupName = pickWorldText(claimedGroup.label, language);
      const actualGroupName = pickWorldText(actualSubgroup.label, language);
      const st: WorldLanguageText = {
        en: `"${itemName}" belongs to the group "${groupName}".`,
        hi: `"${itemName}" का संबंध "${groupName}" समूह से है।`,
        as: `"${itemName}" "${groupName}" গোটৰ অন্তৰ্গত।`,
        bn: `"${itemName}" হলো "${groupName}" দলের অন্তর্গত।`,
      };
      statement = pickWorldText(st, language);
      explanation = pickWorldText(
        {
          en: `"${itemName}" belongs to ${actualGroupName}. ${pickWorldText(target.fact, language)}`,
          hi: `"${itemName}" का सही समूह "${actualGroupName}" है। ${pickWorldText(target.fact, language)}`,
          as: `"${itemName}" আচলতে "${actualGroupName}" গোটৰ। ${pickWorldText(target.fact, language)}`,
          bn: `"${itemName}" আসলে "${actualGroupName}" দলের। ${pickWorldText(target.fact, language)}`,
        },
        language
      );
    } else {
      const claimedGroup = shouldBeTrue ? actualSubgroup : wrongSubgroup;
      isTrue = claimedGroup.id === actualSubgroup.id;
      const groupName = pickWorldText(claimedGroup.label, language);
      const actualGroupName = pickWorldText(actualSubgroup.label, language);
      const st: WorldLanguageText = {
        en: `"${itemName}" belongs to the "${groupName}" group.`,
        hi: `"${itemName}" "${groupName}" समूह में आता है।`,
        as: `"${itemName}" "${groupName}" গোটৰ ভিতৰত পৰে।`,
        bn: `"${itemName}" "${groupName}" দলের মধ্যে পড়ে।`,
      };
      statement = pickWorldText(st, language);
      explanation = pickWorldText(
        {
          en: `"${itemName}" belongs to ${actualGroupName}. ${pickWorldText(target.fact, language)}`,
          hi: `"${itemName}" का सही समूह "${actualGroupName}" है। ${pickWorldText(target.fact, language)}`,
          as: `"${itemName}" সঠিকভাৱে "${actualGroupName}" গোটৰ। ${pickWorldText(target.fact, language)}`,
          bn: `"${itemName}" সঠিকভাবে "${actualGroupName}" দলের। ${pickWorldText(target.fact, language)}`,
        },
        language
      );
    }

    return {
      id: `tf-${target.id}-${idx}`,
      itemId: target.id,
      emoji: target.emoji,
      secondaryEmoji: categoryId === 'opposites' ? undefined : target.oppositeEmoji,
      itemLabel: itemName,
      statement,
      isTrue,
      explanation,
    };
  });
}

