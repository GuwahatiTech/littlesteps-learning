import { Language } from './learning';

/** Strict 4-language text requiring native scripts for all supported languages. */
export interface WorldLanguageText {
  en: string;
  hi: string;
  as: string;
  bn: string;
}

export type WorldCategoryId =
  | 'fruits-vegetables'
  | 'insects'
  | 'seasons-weather'
  | 'opposites'
  | 'animals'
  | 'things-at-home'
  | 'transport';

export type WorldAgeLevel = '4-5' | '5-6' | '7-8';

export type WorldActivityType =
  | 'flashcards'
  | 'listen-identify'
  | 'match-word'
  | 'quiz'
  | 'sorting'
  | 'find-picture'
  | 'memory'
  | 'odd-one-out'
  | 'puzzle'
  | 'revision-test'
  | 'sound-clue'
  | 'picture-sequence'
  | 'build-word'
  | 'concept-connect'
  | 'true-false-explorer';

export type SafetyLevel = 'safe' | 'adult-only';

export interface WorldSubgroupMeta {
  id: string;
  label: WorldLanguageText;
  emoji: string;
}

export interface WorldLearningItem {
  id: string;
  categoryId: WorldCategoryId;
  subgroup: string;
  secondaryGroup?: string;
  emoji: string;
  accentColor: string;
  name: WorldLanguageText;
  fact: WorldLanguageText;
  /** Optional rich educational metadata tailored to each category */
  colorName?: WorldLanguageText;
  shapeName?: WorldLanguageText;
  bodyParts?: WorldLanguageText;
  habitat?: WorldLanguageText;
  lifeCycle?: WorldLanguageText;
  insectRole?: 'helpful' | 'harmful';
  creatureClass?: 'insect' | 'arachnid' | 'small-creature';
  clothing?: WorldLanguageText;
  activities?: WorldLanguageText;
  natureChange?: WorldLanguageText;
  weatherType?: WorldLanguageText;
  seasonKind?: 'indian-season' | 'international-season' | 'weather' | 'phenomenon';
  oppositeWord?: WorldLanguageText;
  oppositeEmoji?: string;
  exampleSentence?: WorldLanguageText;
  sound?: WorldLanguageText;
  home?: WorldLanguageText;
  baby?: WorldLanguageText;
  food?: WorldLanguageText;
  useInfo?: WorldLanguageText;
  movement?: WorldLanguageText;
  objectType?: 'furniture' | 'appliance' | 'utensil' | 'toy' | 'clothing' | 'everyday';
  safetyLevel?: SafetyLevel;
  safetyNote?: WorldLanguageText;
  roadSafety?: WorldLanguageText;
  transportTags?: string[];
}

export interface WorldCategoryMeta {
  id: WorldCategoryId;
  title: WorldLanguageText;
  shortTitle: WorldLanguageText;
  description: WorldLanguageText;
  badgeEmoji: string;
  bgClass: string;
  borderClass: string;
  accentHex: string;
  subgroups: WorldSubgroupMeta[];
}

export interface WorldExplorerProgress {
  stars: number;
  exploredItemIds: string[];
  completedActivities: string[];
  preferredAgeLevel: WorldAgeLevel;
}

export function pickWorldText(text: WorldLanguageText, language: Language): string {
  return text[language] || text.en;
}
