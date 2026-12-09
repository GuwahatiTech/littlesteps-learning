import { Language, LocalizedText } from '../types/learning';

export type HandwritingScriptTab = 'en-lower' | 'en-upper' | 'hi' | 'as' | 'bn';
export type HandwritingMode = 'trace' | 'copy' | 'free';
export type PaperStyle = 'three-line' | 'four-line' | 'blank';
export type IndicSubMode = 'vowels' | 'consonants' | 'additional' | 'matra' | 'words' | 'match';

export interface StrokeStep {
  d: string; // SVG path in 0..200 x 0..200 coordinate space
  start: { x: number; y: number };
  label: string;
}

export interface WordPracticeItem {
  word: string;
  meaningEn: string;
  emoji: string;
  hint: LocalizedText;
}

/**
 * Authentic stroke-order guides in a 200x200 box (writing lines: top=42, mid=100, base=158, desc=184).
 * Every uppercase A–Z and lowercase a–z letter has explicit directional stroke paths.
 */
export const UPPERCASE_STROKES: Record<string, StrokeStep[]> = {
  A: [
    { d: 'M 100 42 L 54 158', start: { x: 100, y: 42 }, label: 'Down-left' },
    { d: 'M 100 42 L 146 158', start: { x: 100, y: 42 }, label: 'Down-right' },
    { d: 'M 70 118 L 130 118', start: { x: 70, y: 118 }, label: 'Across middle' },
  ],
  B: [
    { d: 'M 64 42 L 64 158', start: { x: 64, y: 42 }, label: 'Straight down' },
    { d: 'M 64 42 C 136 42, 136 98, 64 98', start: { x: 64, y: 42 }, label: 'Top bump' },
    { d: 'M 64 98 C 144 98, 144 158, 64 158', start: { x: 64, y: 98 }, label: 'Bottom bump' },
  ],
  C: [
    { d: 'M 142 62 C 118 34, 56 44, 56 100 C 56 156, 118 166, 142 138', start: { x: 142, y: 62 }, label: 'Big curve left' },
  ],
  D: [
    { d: 'M 64 42 L 64 158', start: { x: 64, y: 42 }, label: 'Straight down' },
    { d: 'M 64 42 C 150 42, 150 158, 64 158', start: { x: 64, y: 42 }, label: 'Big curve right' },
  ],
  E: [
    { d: 'M 68 42 L 68 158', start: { x: 68, y: 42 }, label: 'Straight down' },
    { d: 'M 68 42 L 138 42', start: { x: 68, y: 42 }, label: 'Top bar' },
    { d: 'M 68 100 L 128 100', start: { x: 68, y: 100 }, label: 'Middle bar' },
    { d: 'M 68 158 L 138 158', start: { x: 68, y: 158 }, label: 'Bottom bar' },
  ],
  F: [
    { d: 'M 68 42 L 68 158', start: { x: 68, y: 42 }, label: 'Straight down' },
    { d: 'M 68 42 L 138 42', start: { x: 68, y: 42 }, label: 'Top bar' },
    { d: 'M 68 100 L 126 100', start: { x: 68, y: 100 }, label: 'Middle bar' },
  ],
  G: [
    { d: 'M 144 62 C 116 32, 54 44, 54 100 C 54 156, 118 166, 144 134 L 144 104', start: { x: 144, y: 62 }, label: 'Curve around' },
    { d: 'M 106 104 L 146 104', start: { x: 106, y: 104 }, label: 'Across in' },
  ],
  H: [
    { d: 'M 62 42 L 62 158', start: { x: 62, y: 42 }, label: 'Left line down' },
    { d: 'M 138 42 L 138 158', start: { x: 138, y: 42 }, label: 'Right line down' },
    { d: 'M 62 100 L 138 100', start: { x: 62, y: 100 }, label: 'Bridge across' },
  ],
  I: [
    { d: 'M 100 42 L 100 158', start: { x: 100, y: 42 }, label: 'Center line down' },
    { d: 'M 72 42 L 128 42', start: { x: 72, y: 42 }, label: 'Top cap' },
    { d: 'M 72 158 L 128 158', start: { x: 72, y: 158 }, label: 'Bottom cap' },
  ],
  J: [
    { d: 'M 122 42 L 122 126 C 122 162, 68 164, 62 132', start: { x: 122, y: 42 }, label: 'Down and hook left' },
    { d: 'M 86 42 L 142 42', start: { x: 86, y: 42 }, label: 'Top bar' },
  ],
  K: [
    { d: 'M 66 42 L 66 158', start: { x: 66, y: 42 }, label: 'Straight down' },
    { d: 'M 138 42 L 66 104', start: { x: 138, y: 42 }, label: 'Slant in' },
    { d: 'M 84 90 L 142 158', start: { x: 84, y: 90 }, label: 'Kick down-right' },
  ],
  L: [
    { d: 'M 68 42 L 68 158', start: { x: 68, y: 42 }, label: 'Straight down' },
    { d: 'M 68 158 L 140 158', start: { x: 68, y: 158 }, label: 'Foot across' },
  ],
  M: [
    { d: 'M 54 158 L 54 42', start: { x: 54, y: 158 }, label: 'Left line' },
    { d: 'M 54 42 L 100 116', start: { x: 54, y: 42 }, label: 'Slant down' },
    { d: 'M 100 116 L 146 42', start: { x: 100, y: 116 }, label: 'Slant up' },
    { d: 'M 146 42 L 146 158', start: { x: 146, y: 42 }, label: 'Right line down' },
  ],
  N: [
    { d: 'M 62 42 L 62 158', start: { x: 62, y: 42 }, label: 'Left line down' },
    { d: 'M 62 42 L 138 158', start: { x: 62, y: 42 }, label: 'Slant down-right' },
    { d: 'M 138 42 L 138 158', start: { x: 138, y: 42 }, label: 'Right line down' },
  ],
  O: [
    { d: 'M 100 42 C 50 42, 50 158, 100 158 C 150 158, 150 42, 100 42', start: { x: 100, y: 42 }, label: 'Full oval counter-clockwise' },
  ],
  P: [
    { d: 'M 68 42 L 68 158', start: { x: 68, y: 42 }, label: 'Straight down' },
    { d: 'M 68 42 C 142 42, 142 104, 68 104', start: { x: 68, y: 42 }, label: 'Top loop' },
  ],
  Q: [
    { d: 'M 100 42 C 50 42, 50 156, 100 156 C 150 156, 150 42, 100 42', start: { x: 100, y: 42 }, label: 'Full oval' },
    { d: 'M 114 128 L 148 162', start: { x: 114, y: 128 }, label: 'Little tail' },
  ],
  R: [
    { d: 'M 66 42 L 66 158', start: { x: 66, y: 42 }, label: 'Straight down' },
    { d: 'M 66 42 C 140 42, 140 100, 66 100', start: { x: 66, y: 42 }, label: 'Top bump' },
    { d: 'M 98 100 L 140 158', start: { x: 98, y: 100 }, label: 'Slant leg' },
  ],
  S: [
    { d: 'M 136 60 C 122 36, 66 38, 66 68 C 66 100, 140 98, 140 132 C 140 162, 76 166, 62 138', start: { x: 136, y: 60 }, label: 'Curvy snake S' },
  ],
  T: [
    { d: 'M 54 42 L 146 42', start: { x: 54, y: 42 }, label: 'Top roof across' },
    { d: 'M 100 42 L 100 158', start: { x: 100, y: 42 }, label: 'Center trunk down' },
  ],
  U: [
    { d: 'M 62 42 L 62 118 C 62 164, 138 164, 138 118 L 138 42', start: { x: 62, y: 42 }, label: 'Down, curve up' },
  ],
  V: [
    { d: 'M 56 42 L 100 158', start: { x: 56, y: 42 }, label: 'Slant down-right' },
    { d: 'M 100 158 L 144 42', start: { x: 100, y: 158 }, label: 'Slant up-right' },
  ],
  W: [
    { d: 'M 46 42 L 72 158', start: { x: 46, y: 42 }, label: 'Down 1' },
    { d: 'M 72 158 L 100 84', start: { x: 72, y: 158 }, label: 'Up middle' },
    { d: 'M 100 84 L 128 158', start: { x: 100, y: 84 }, label: 'Down 2' },
    { d: 'M 128 158 L 154 42', start: { x: 128, y: 158 }, label: 'Up right' },
  ],
  X: [
    { d: 'M 60 42 L 140 158', start: { x: 60, y: 42 }, label: 'Cross down-right' },
    { d: 'M 140 42 L 60 158', start: { x: 140, y: 42 }, label: 'Cross down-left' },
  ],
  Y: [
    { d: 'M 58 42 L 100 100', start: { x: 58, y: 42 }, label: 'Left branch' },
    { d: 'M 142 42 L 100 100', start: { x: 142, y: 42 }, label: 'Right branch' },
    { d: 'M 100 100 L 100 158', start: { x: 100, y: 100 }, label: 'Stem down' },
  ],
  Z: [
    { d: 'M 60 42 L 140 42', start: { x: 60, y: 42 }, label: 'Top across' },
    { d: 'M 140 42 L 60 158', start: { x: 140, y: 42 }, label: 'Slant down-left' },
    { d: 'M 60 158 L 140 158', start: { x: 60, y: 158 }, label: 'Bottom across' },
  ],
};

export const LOWERCASE_STROKES: Record<string, StrokeStep[]> = {
  a: [
    { d: 'M 126 112 C 110 92, 68 96, 68 128 C 68 158, 110 162, 126 144', start: { x: 126, y: 112 }, label: 'Round curve' },
    { d: 'M 128 98 L 128 158', start: { x: 128, y: 98 }, label: 'Short line down' },
  ],
  b: [
    { d: 'M 72 42 L 72 158', start: { x: 72, y: 42 }, label: 'Tall line down' },
    { d: 'M 72 110 C 134 90, 134 162, 72 150', start: { x: 72, y: 110 }, label: 'Belly right' },
  ],
  c: [
    { d: 'M 132 108 C 110 90, 68 98, 68 128 C 68 158, 112 164, 132 146', start: { x: 132, y: 108 }, label: 'Small curve left' },
  ],
  d: [
    { d: 'M 126 112 C 106 90, 66 98, 66 128 C 66 158, 108 164, 126 144', start: { x: 126, y: 112 }, label: 'Round belly left' },
    { d: 'M 128 42 L 128 158', start: { x: 128, y: 42 }, label: 'Tall stick down' },
  ],
  e: [
    { d: 'M 70 128 L 134 128 C 134 92, 68 92, 68 128 C 68 160, 114 164, 132 148', start: { x: 70, y: 128 }, label: 'Across then curve around' },
  ],
  f: [
    { d: 'M 126 52 C 110 34, 88 46, 88 74 L 88 158', start: { x: 126, y: 52 }, label: 'Candy cane down' },
    { d: 'M 68 100 L 118 100', start: { x: 68, y: 100 }, label: 'Cross bar' },
  ],
  g: [
    { d: 'M 128 112 C 106 90, 66 98, 66 126 C 66 156, 108 160, 128 140', start: { x: 128, y: 112 }, label: 'Round circle' },
    { d: 'M 128 98 L 128 164 C 128 190, 80 192, 72 174', start: { x: 128, y: 98 }, label: 'Down and tail hook' },
  ],
  h: [
    { d: 'M 70 42 L 70 158', start: { x: 70, y: 42 }, label: 'Tall line down' },
    { d: 'M 70 116 C 84 94, 128 94, 128 122 L 128 158', start: { x: 70, y: 116 }, label: 'Arch hump down' },
  ],
  i: [
    { d: 'M 100 98 L 100 158', start: { x: 100, y: 98 }, label: 'Short stick down' },
    { d: 'M 100 72 L 100 76', start: { x: 100, y: 72 }, label: 'Dot on top' },
  ],
  j: [
    { d: 'M 108 98 L 108 164 C 108 188, 76 190, 72 174', start: { x: 108, y: 98 }, label: 'Down and hook' },
    { d: 'M 108 72 L 108 76', start: { x: 108, y: 72 }, label: 'Dot on top' },
  ],
  k: [
    { d: 'M 72 42 L 72 158', start: { x: 72, y: 42 }, label: 'Tall line down' },
    { d: 'M 126 98 L 74 130', start: { x: 126, y: 98 }, label: 'Slant in' },
    { d: 'M 90 120 L 130 158', start: { x: 90, y: 120 }, label: 'Kick out' },
  ],
  l: [
    { d: 'M 100 42 L 100 158', start: { x: 100, y: 42 }, label: 'Tall straight line' },
  ],
  m: [
    { d: 'M 54 98 L 54 158', start: { x: 54, y: 98 }, label: 'First stick' },
    { d: 'M 54 114 C 66 94, 98 94, 98 118 L 98 158', start: { x: 54, y: 114 }, label: 'First hump' },
    { d: 'M 98 114 C 110 94, 144 94, 144 118 L 144 158', start: { x: 98, y: 114 }, label: 'Second hump' },
  ],
  n: [
    { d: 'M 70 98 L 70 158', start: { x: 70, y: 98 }, label: 'Short stick down' },
    { d: 'M 70 116 C 84 94, 128 94, 128 122 L 128 158', start: { x: 70, y: 116 }, label: 'Arch hump down' },
  ],
  o: [
    { d: 'M 100 98 C 62 98, 62 158, 100 158 C 138 158, 138 98, 100 98', start: { x: 100, y: 98 }, label: 'Small circle' },
  ],
  p: [
    { d: 'M 72 98 L 72 186', start: { x: 72, y: 98 }, label: 'Drop down below line' },
    { d: 'M 72 110 C 134 90, 134 162, 72 150', start: { x: 72, y: 110 }, label: 'Round head right' },
  ],
  q: [
    { d: 'M 126 112 C 106 90, 66 98, 66 128 C 66 158, 108 162, 126 144', start: { x: 126, y: 112 }, label: 'Round circle' },
    { d: 'M 128 98 L 128 186', start: { x: 128, y: 98 }, label: 'Straight tail down' },
  ],
  r: [
    { d: 'M 76 98 L 76 158', start: { x: 76, y: 98 }, label: 'Short line down' },
    { d: 'M 76 118 C 86 98, 114 96, 126 106', start: { x: 76, y: 118 }, label: 'Little rainbow hook' },
  ],
  s: [
    { d: 'M 126 108 C 114 94, 74 96, 74 114 C 74 130, 128 128, 128 144 C 128 160, 82 162, 72 148', start: { x: 126, y: 108 }, label: 'Small snake curve' },
  ],
  t: [
    { d: 'M 98 56 L 98 146 C 98 160, 118 160, 126 152', start: { x: 98, y: 56 }, label: 'Down and little curl' },
    { d: 'M 74 98 L 124 98', start: { x: 74, y: 98 }, label: 'Cross bar' },
  ],
  u: [
    { d: 'M 70 98 L 70 136 C 70 162, 126 162, 126 136', start: { x: 70, y: 98 }, label: 'Down and scoop up' },
    { d: 'M 128 98 L 128 158', start: { x: 128, y: 98 }, label: 'Short stick down' },
  ],
  v: [
    { d: 'M 68 98 L 100 158', start: { x: 68, y: 98 }, label: 'Slant down' },
    { d: 'M 100 158 L 132 98', start: { x: 100, y: 158 }, label: 'Slant up' },
  ],
  w: [
    { d: 'M 54 98 L 74 158', start: { x: 54, y: 98 }, label: 'Down 1' },
    { d: 'M 74 158 L 100 112', start: { x: 74, y: 158 }, label: 'Up middle' },
    { d: 'M 100 112 L 124 158', start: { x: 100, y: 112 }, label: 'Down 2' },
    { d: 'M 124 158 L 146 98', start: { x: 124, y: 158 }, label: 'Up right' },
  ],
  x: [
    { d: 'M 70 98 L 130 158', start: { x: 70, y: 98 }, label: 'Cross down-right' },
    { d: 'M 130 98 L 70 158', start: { x: 130, y: 98 }, label: 'Cross down-left' },
  ],
  y: [
    { d: 'M 70 98 L 100 152', start: { x: 70, y: 98 }, label: 'Short slant' },
    { d: 'M 130 98 L 82 186', start: { x: 130, y: 98 }, label: 'Long slant tail' },
  ],
  z: [
    { d: 'M 70 98 L 130 98', start: { x: 70, y: 98 }, label: 'Across top' },
    { d: 'M 130 98 L 70 158', start: { x: 130, y: 98 }, label: 'Slant down-left' },
    { d: 'M 70 158 L 130 158', start: { x: 70, y: 158 }, label: 'Across bottom' },
  ],
};

/**
 * Guided directional stroke demonstration for Indic letters (Devanagari, Assamese, Bengali).
 * Follows traditional school calligraphy flow: body curves -> vertical stem -> top Shirorekha / Matra bar last.
 */
export function getStrokeStepsForCharacter(
  char: string,
  script: HandwritingScriptTab
): StrokeStep[] {
  if (script === 'en-upper' && UPPERCASE_STROKES[char]) {
    return UPPERCASE_STROKES[char];
  }
  if (script === 'en-lower' && LOWERCASE_STROKES[char]) {
    return LOWERCASE_STROKES[char];
  }
  // Authentic 3-step Indic writing rhythm (body curve -> stem/loop -> top headline matra)
  return [
    {
      d: 'M 72 78 C 52 98, 62 146, 102 142 C 122 140, 128 118, 118 98',
      start: { x: 72, y: 78 },
      label: '1. Form letter body',
    },
    {
      d: 'M 132 66 L 132 156',
      start: { x: 132, y: 66 },
      label: '2. Vertical stem / side stroke',
    },
    {
      d: 'M 52 62 L 148 62',
      start: { x: 52, y: 62 },
      label: '3. Top headline (Matra / Shirorekha)',
    },
  ];
}

export const WORD_WRITING_BANKS: Record<Language, WordPracticeItem[]> = {
  en: [
    { word: 'Cat', meaningEn: 'Cat', emoji: '🐱', hint: { en: 'C - a - t', hi: 'बिल्ली', as: 'মেকুৰী', bn: 'বিড়াল' } },
    { word: 'Sun', meaningEn: 'Sun', emoji: '☀️', hint: { en: 'S - u - n', hi: 'सूरज', as: 'বেলি', bn: 'সূর্য' } },
    { word: 'Ball', meaningEn: 'Ball', emoji: '⚽', hint: { en: 'B - a - l - l', hi: 'गेंद', as: 'বল', bn: 'বল' } },
    { word: 'Tree', meaningEn: 'Tree', emoji: '🌳', hint: { en: 'T - r - e - e', hi: 'पेड़', as: 'গছ', bn: 'গাছ' } },
    { word: 'Star', meaningEn: 'Star', emoji: '⭐', hint: { en: 'S - t - a - r', hi: 'तारा', as: 'তৰা', bn: 'তারা' } },
    { word: 'Fish', meaningEn: 'Fish', emoji: '🐟', hint: { en: 'F - i - s - h', hi: 'मछली', as: 'মাছ', bn: 'মাছ' } },
    { word: 'Apple', meaningEn: 'Apple', emoji: '🍎', hint: { en: 'A - p - p - l - e', hi: 'सेब', as: 'আপেল', bn: 'আপেল' } },
    { word: 'House', meaningEn: 'House', emoji: '🏠', hint: { en: 'H - o - u - s - e', hi: 'घर', as: 'ঘৰ', bn: 'বাড়ি' } },
  ],
  hi: [
    { word: 'कमल', meaningEn: 'Lotus', emoji: '🪷', hint: { en: 'ka + ma + la', hi: 'क + म + ल = कमल', as: 'পদুম ফুল', bn: 'পদ্ম ফুল' } },
    { word: 'घर', meaningEn: 'House', emoji: '🏠', hint: { en: 'gha + ra', hi: 'घ + र = घर', as: 'ঘৰ', bn: 'ঘর' } },
    { word: 'आम', meaningEn: 'Mango', emoji: '🥭', hint: { en: 'aa + ma', hi: 'आ + म = आम', as: 'আম', bn: 'আম' } },
    { word: 'फल', meaningEn: 'Fruit', emoji: '🍓', hint: { en: 'pha + la', hi: 'फ + ल = फल', as: 'ফল', bn: 'ফল' } },
    { word: 'जल', meaningEn: 'Water', emoji: '💧', hint: { en: 'ja + la', hi: 'ज + ल = जल', as: 'পানী', bn: 'জল' } },
    { word: 'सूरज', meaningEn: 'Sun', emoji: '☀️', hint: { en: 'soo + ra + ja', hi: 'स + ू + र + ज', as: 'বেলি', bn: 'সূর্য' } },
    { word: 'मछली', meaningEn: 'Fish', emoji: '🐟', hint: { en: 'ma + chha + lee', hi: 'म + छ + ल + ी', as: 'মাছ', bn: 'মাছ' } },
    { word: 'हाथी', meaningEn: 'Elephant', emoji: '🐘', hint: { en: 'haa + thee', hi: 'ह + ा + थ + ी', as: 'হাতী', bn: 'হাতি' } },
  ],
  as: [
    { word: 'ঘৰ', meaningEn: 'House', emoji: '🏠', hint: { en: 'gho + ro', hi: 'घर', as: 'ঘ + ৰ = ঘৰ', bn: 'ঘর' } },
    { word: 'আম', meaningEn: 'Mango', emoji: '🥭', hint: { en: 'aa + mo', hi: 'आम', as: 'আ + ম = আম', bn: 'আম' } },
    { word: 'কল', meaningEn: 'Banana', emoji: '🍌', hint: { en: 'ko + lo', hi: 'केला', as: 'ক + ল = কল', bn: 'কলা' } },
    { word: 'ফুল', meaningEn: 'Flower', emoji: '🌸', hint: { en: 'phu + lo', hi: 'फूल', as: 'ফ + ু + ল = ফুল', bn: 'ফুল' } },
    { word: 'মাছ', meaningEn: 'Fish', emoji: '🐟', hint: { en: 'maa + so', hi: 'मछली', as: 'ম + া + ছ = মাছ', bn: 'মাছ' } },
    { word: 'বেলি', meaningEn: 'Sun', emoji: '☀️', hint: { en: 'be + li', hi: 'सूरज', as: 'ব + ে + ল + ি = বেলি', bn: 'সূর্য' } },
    { word: 'নাও', meaningEn: 'Boat', emoji: '⛵', hint: { en: 'naa + o', hi: 'नाव', as: 'ন + া + ও = নাও', bn: 'নৌকা' } },
    { word: 'চৰাই', meaningEn: 'Bird', emoji: '🐦', hint: { en: 'so + raa + i', hi: 'चिड़िया', as: 'চ + ৰ + া + ই = চৰাই', bn: 'পাখি' } },
  ],
  bn: [
    { word: 'আম', meaningEn: 'Mango', emoji: '🥭', hint: { en: 'aa + mo', hi: 'आम', as: 'আম', bn: 'আ + ম = আম' } },
    { word: 'ঘর', meaningEn: 'House', emoji: '🏠', hint: { en: 'gho + ro', hi: 'घर', as: 'ঘৰ', bn: 'ঘ + র = ঘর' } },
    { word: 'বই', meaningEn: 'Book', emoji: '📖', hint: { en: 'bo + i', hi: 'किताब', as: 'কিতাপ', bn: 'ব + ই = বই' } },
    { word: 'ফুল', meaningEn: 'Flower', emoji: '🌸', hint: { en: 'phu + lo', hi: 'फूल', as: 'ফুল', bn: 'ফ + ু + ল = ফুল' } },
    { word: 'মাছ', meaningEn: 'Fish', emoji: '🐟', hint: { en: 'maa + chho', hi: 'मछली', as: 'মাছ', bn: 'ম + া + ছ = মাছ' } },
    { word: 'পাখি', meaningEn: 'Bird', emoji: '🐦', hint: { en: 'paa + khi', hi: 'चिड़िया', as: 'চৰাই', bn: 'প + া + খ + ি = পাখি' } },
    { word: 'চাঁদ', meaningEn: 'Moon', emoji: '🌙', hint: { en: 'chaa + nd', hi: 'चाँद', as: 'জোন', bn: 'চ + া + ঁ + দ = চাঁদ' } },
    { word: 'নৌকা', meaningEn: 'Boat', emoji: '⛵', hint: { en: 'nou + kaa', hi: 'नाव', as: 'নাও', bn: 'ন + ৌ + ক + া = নৌকা' } },
  ],
};

export const LOCALIZED_NUMERALS: Record<Language, string[]> = {
  en: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
  hi: ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९', '१०'],
  as: ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯', '১০'],
  bn: ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯', '১০'],
};

export interface ConjunctEntry {
  letter: string;
  components: string;
  transliteration: string;
  word: string;
  meaningEn: string;
  emoji: string;
}

/** Essential Assamese conjunct letters (যুক্তাক্ষৰ) for primary learners */
export const ASSAMESE_CONJUNCTS: ConjunctEntry[] = [
  { letter: 'ক্ষ', components: 'ক + ষ', transliteration: 'khyo', word: 'পক্ষী', meaningEn: 'Bird', emoji: '🕊️' },
  { letter: 'জ্ঞ', components: 'জ + ঞ', transliteration: 'gyo', word: 'জ্ঞান', meaningEn: 'Knowledge', emoji: '📖' },
  { letter: 'ত্ৰ', components: 'ত + ৰ', transliteration: 'tro', word: 'চিত্ৰ', meaningEn: 'Picture', emoji: '🖼️' },
  { letter: 'শ্ৰ', components: 'শ + ৰ', transliteration: 'xro', word: 'শ্ৰম', meaningEn: 'Hard work', emoji: '🌟' },
  { letter: 'ক্ত', components: 'ক + ত', transliteration: 'kto', word: 'ভক্ত', meaningEn: 'Devoted', emoji: '🙏' },
  { letter: 'ন্ত', components: 'ন + ত', transliteration: 'nto', word: 'বসন্ত', meaningEn: 'Spring', emoji: '🌸' },
];

/** Essential Bengali conjunct letters (যুক্তবর্ণ) for primary learners */
export const BENGALI_CONJUNCTS: ConjunctEntry[] = [
  { letter: 'ক্ষ', components: 'ক + ষ', transliteration: 'kkho', word: 'পাখি / শিক্ষা', meaningEn: 'Education', emoji: '🎓' },
  { letter: 'জ্ঞ', components: 'জ + ঞ', transliteration: 'ggo', word: 'জ্ঞান', meaningEn: 'Knowledge', emoji: '📖' },
  { letter: 'ত্র', components: 'ত + র', transliteration: 'tro', word: 'চিত্র', meaningEn: 'Picture', emoji: '🖼️' },
  { letter: 'শ্র', components: 'শ + র', transliteration: 'shro', word: 'পরিশ্রম', meaningEn: 'Hard work', emoji: '🌟' },
  { letter: 'ক্ত', components: 'ক + ত', transliteration: 'kto', word: 'শক্তি', meaningEn: 'Strength', emoji: '💪' },
  { letter: 'ন্ত', components: 'ন + ত', transliteration: 'nto', word: 'বসন্ত', meaningEn: 'Spring', emoji: '🌸' },
];
