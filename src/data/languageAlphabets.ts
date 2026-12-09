import { Language, LocalizedText } from '../types/learning';

export interface EnglishLetterEntry {
  upper: string;
  lower: string;
  soundCue: string;
  word: string;
  emoji: string;
  sentence: string;
}

export interface IndicLetterEntry {
  letter: string;
  transliteration: string;
  word: string;
  meaningEn: string;
  emoji: string;
  group: 'vowel' | 'consonant' | 'additional';
}

export interface MatraEntry {
  sign: string;
  vowel: string;
  name: string;
  baseSample: string;
  combinedSample: string;
  word: string;
  meaningEn: string;
  emoji: string;
}

export interface PhonicsQuizItem {
  id: string;
  mode: 'sound' | 'rhyme' | 'spell';
  emoji: string;
  prompt: LocalizedText;
  answer: string;
  options: string[];
  hint: LocalizedText;
  wordLetters?: string[];
}

export interface SentenceBuilderItem {
  id: string;
  emoji: string;
  words: string[];
  meaningHint?: string;
}

/** Complete English Alphabet: all 26 letters A-Z */
export const ENGLISH_ALPHABET: EnglishLetterEntry[] = [
  { upper: 'A', lower: 'a', soundCue: 'ah as in Apple', word: 'Apple', emoji: '🍎', sentence: 'A red apple is sweet.' },
  { upper: 'B', lower: 'b', soundCue: 'buh as in Ball', word: 'Ball', emoji: '⚽', sentence: 'Bounce the big blue ball.' },
  { upper: 'C', lower: 'c', soundCue: 'kuh as in Cat', word: 'Cat', emoji: '🐱', sentence: 'The cute cat sleeps softly.' },
  { upper: 'D', lower: 'd', soundCue: 'duh as in Duck', word: 'Duck', emoji: '🦆', sentence: 'The duck swims in the pond.' },
  { upper: 'E', lower: 'e', soundCue: 'eh as in Elephant', word: 'Elephant', emoji: '🐘', sentence: 'The friendly elephant has big ears.' },
  { upper: 'F', lower: 'f', soundCue: 'fff as in Fish', word: 'Fish', emoji: '🐟', sentence: 'A bright fish swims fast.' },
  { upper: 'G', lower: 'g', soundCue: 'guh as in Grapes', word: 'Grapes', emoji: '🍇', sentence: 'Green grapes grow in bunches.' },
  { upper: 'H', lower: 'h', soundCue: 'huh as in House', word: 'House', emoji: '🏠', sentence: 'Our warm house has a garden.' },
  { upper: 'I', lower: 'i', soundCue: 'ih as in Igloo', word: 'Igloo', emoji: '🧊', sentence: 'An igloo is made of snow blocks.' },
  { upper: 'J', lower: 'j', soundCue: 'juh as in Jug', word: 'Jug', emoji: '🏺', sentence: 'Pour cool water from the jug.' },
  { upper: 'K', lower: 'k', soundCue: 'kuh as in Kite', word: 'Kite', emoji: '🪁', sentence: 'The colourful kite flies high.' },
  { upper: 'L', lower: 'l', soundCue: 'lll as in Lion', word: 'Lion', emoji: '🦁', sentence: 'The lion rests in the shade.' },
  { upper: 'M', lower: 'm', soundCue: 'mmm as in Mango', word: 'Mango', emoji: '🥭', sentence: 'Summer brings juicy yellow mangoes.' },
  { upper: 'N', lower: 'n', soundCue: 'nnn as in Nest', word: 'Nest', emoji: '🪺', sentence: 'Little birds build a cosy nest.' },
  { upper: 'O', lower: 'o', soundCue: 'oh as in Owl', word: 'Owl', emoji: '🦉', sentence: 'The wise owl hoots at night.' },
  { upper: 'P', lower: 'p', soundCue: 'puh as in Parrot', word: 'Parrot', emoji: '🦜', sentence: 'The green parrot loves guava.' },
  { upper: 'Q', lower: 'q', soundCue: 'kwuh as in Queen', word: 'Queen', emoji: '👑', sentence: 'The kind queen wears a crown.' },
  { upper: 'R', lower: 'r', soundCue: 'rrr as in Rabbit', word: 'Rabbit', emoji: '🐰', sentence: 'The white rabbit hops happily.' },
  { upper: 'S', lower: 's', soundCue: 'sss as in Sun', word: 'Sun', emoji: '☀️', sentence: 'The warm sun lights the morning.' },
  { upper: 'T', lower: 't', soundCue: 'tuh as in Tree', word: 'Tree', emoji: '🌳', sentence: 'A tall tree gives cool shade.' },
  { upper: 'U', lower: 'u', soundCue: 'uh as in Umbrella', word: 'Umbrella', emoji: '☂️', sentence: 'Open your umbrella in the rain.' },
  { upper: 'V', lower: 'v', soundCue: 'vvv as in Van', word: 'Van', emoji: '🚐', sentence: 'The school van stops safely.' },
  { upper: 'W', lower: 'w', soundCue: 'wuh as in Whale', word: 'Whale', emoji: '🐋', sentence: 'The gentle whale lives in the ocean.' },
  { upper: 'X', lower: 'x', soundCue: 'ks as in Xylophone', word: 'Xylophone', emoji: '🎵', sentence: 'Tap the xylophone to make music.' },
  { upper: 'Y', lower: 'y', soundCue: 'yuh as in Yak', word: 'Yak', emoji: '🐃', sentence: 'The fluffy yak lives on snowy hills.' },
  { upper: 'Z', lower: 'z', soundCue: 'zzz as in Zebra', word: 'Zebra', emoji: '🦓', sentence: 'The zebra has black and white stripes.' },
];

/** Complete Hindi स्वर (13) */
export const HINDI_SWAR: IndicLetterEntry[] = [
  { letter: 'अ', transliteration: 'a', word: 'अनार', meaningEn: 'Pomegranate', emoji: '🍎', group: 'vowel' },
  { letter: 'आ', transliteration: 'aa', word: 'आम', meaningEn: 'Mango', emoji: '🥭', group: 'vowel' },
  { letter: 'इ', transliteration: 'i', word: 'इमली', meaningEn: 'Tamarind', emoji: '🌿', group: 'vowel' },
  { letter: 'ई', transliteration: 'ee', word: 'ईख', meaningEn: 'Sugarcane', emoji: '🎋', group: 'vowel' },
  { letter: 'उ', transliteration: 'u', word: 'उल्लू', meaningEn: 'Owl', emoji: '🦉', group: 'vowel' },
  { letter: 'ऊ', transliteration: 'oo', word: 'ऊन', meaningEn: 'Wool', emoji: '🧶', group: 'vowel' },
  { letter: 'ऋ', transliteration: 'ri', word: 'ऋषि', meaningEn: 'Sage', emoji: '🧘', group: 'vowel' },
  { letter: 'ए', transliteration: 'e', word: 'एड़ी', meaningEn: 'Heel', emoji: '🦶', group: 'vowel' },
  { letter: 'ऐ', transliteration: 'ai', word: 'ऐनक', meaningEn: 'Glasses', emoji: '👓', group: 'vowel' },
  { letter: 'ओ', transliteration: 'o', word: 'ओखली', meaningEn: 'Mortar', emoji: '🥣', group: 'vowel' },
  { letter: 'औ', transliteration: 'au', word: 'औजार', meaningEn: 'Tools', emoji: '🛠️', group: 'vowel' },
  { letter: 'अं', transliteration: 'am', word: 'अंगूर', meaningEn: 'Grapes', emoji: '🍇', group: 'vowel' },
  { letter: 'अः', transliteration: 'ah', word: 'प्रातः', meaningEn: 'Morning', emoji: '🌅', group: 'vowel' },
];

/** Complete Hindi व्यंजन (33) */
export const HINDI_VYANJAN: IndicLetterEntry[] = [
  { letter: 'क', transliteration: 'ka', word: 'कमल', meaningEn: 'Lotus', emoji: '🪷', group: 'consonant' },
  { letter: 'ख', transliteration: 'kha', word: 'खरगोश', meaningEn: 'Rabbit', emoji: '🐰', group: 'consonant' },
  { letter: 'ग', transliteration: 'ga', word: 'गाय', meaningEn: 'Cow', emoji: '🐄', group: 'consonant' },
  { letter: 'घ', transliteration: 'gha', word: 'घर', meaningEn: 'House', emoji: '🏠', group: 'consonant' },
  { letter: 'ङ', transliteration: 'nga', word: 'रंग', meaningEn: 'Colour (nasal)', emoji: '🎨', group: 'consonant' },
  { letter: 'च', transliteration: 'cha', word: 'चाँद', meaningEn: 'Moon', emoji: '🌙', group: 'consonant' },
  { letter: 'छ', transliteration: 'chha', word: 'छतरी', meaningEn: 'Umbrella', emoji: '☂️', group: 'consonant' },
  { letter: 'ज', transliteration: 'ja', word: 'जहाज़', meaningEn: 'Ship', emoji: '🚢', group: 'consonant' },
  { letter: 'झ', transliteration: 'jha', word: 'झंडा', meaningEn: 'Flag', emoji: '🚩', group: 'consonant' },
  { letter: 'ञ', transliteration: 'nya', word: 'चंचल', meaningEn: 'Playful (nasal)', emoji: '✨', group: 'consonant' },
  { letter: 'ट', transliteration: 'ta', word: 'टमाटर', meaningEn: 'Tomato', emoji: '🍅', group: 'consonant' },
  { letter: 'ठ', transliteration: 'tha', word: 'ठेला', meaningEn: 'Cart', emoji: '🛒', group: 'consonant' },
  { letter: 'ड', transliteration: 'da', word: 'डमरू', meaningEn: 'Drum', emoji: '🥁', group: 'consonant' },
  { letter: 'ढ', transliteration: 'dha', word: 'ढोल', meaningEn: 'Dhol drum', emoji: '🪘', group: 'consonant' },
  { letter: 'ण', transliteration: 'na', word: 'किरण', meaningEn: 'Sunbeam', emoji: '☀️', group: 'consonant' },
  { letter: 'त', transliteration: 'ta', word: 'तारा', meaningEn: 'Star', emoji: '⭐', group: 'consonant' },
  { letter: 'थ', transliteration: 'tha', word: 'थाली', meaningEn: 'Plate', emoji: '🍽️', group: 'consonant' },
  { letter: 'द', transliteration: 'da', word: 'दीया', meaningEn: 'Lamp', emoji: '🪔', group: 'consonant' },
  { letter: 'ध', transliteration: 'dha', word: 'धनुष', meaningEn: 'Bow', emoji: '🏹', group: 'consonant' },
  { letter: 'न', transliteration: 'na', word: 'नल', meaningEn: 'Tap', emoji: '🚰', group: 'consonant' },
  { letter: 'प', transliteration: 'pa', word: 'पतंग', meaningEn: 'Kite', emoji: '🪁', group: 'consonant' },
  { letter: 'फ', transliteration: 'pha', word: 'फल', meaningEn: 'Fruit', emoji: '🍓', group: 'consonant' },
  { letter: 'ब', transliteration: 'ba', word: 'बत्तख', meaningEn: 'Duck', emoji: '🦆', group: 'consonant' },
  { letter: 'भ', transliteration: 'bha', word: 'भालू', meaningEn: 'Bear', emoji: '🐻', group: 'consonant' },
  { letter: 'म', transliteration: 'ma', word: 'मछली', meaningEn: 'Fish', emoji: '🐟', group: 'consonant' },
  { letter: 'य', transliteration: 'ya', word: 'यात्रा', meaningEn: 'Journey', emoji: '🚂', group: 'consonant' },
  { letter: 'र', transliteration: 'ra', word: 'रथ', meaningEn: 'Chariot', emoji: '🛞', group: 'consonant' },
  { letter: 'ल', transliteration: 'la', word: 'लड्डू', meaningEn: 'Sweet laddu', emoji: '🟠', group: 'consonant' },
  { letter: 'व', transliteration: 'va', word: 'वन', meaningEn: 'Forest', emoji: '🌳', group: 'consonant' },
  { letter: 'श', transliteration: 'sha', word: 'शेर', meaningEn: 'Lion', emoji: '🦁', group: 'consonant' },
  { letter: 'ष', transliteration: 'sha', word: 'षट्कोण', meaningEn: 'Hexagon', emoji: '⬡', group: 'consonant' },
  { letter: 'स', transliteration: 'sa', word: 'सूरज', meaningEn: 'Sun', emoji: '☀️', group: 'consonant' },
  { letter: 'ह', transliteration: 'ha', word: 'हाथी', meaningEn: 'Elephant', emoji: '🐘', group: 'consonant' },
];

/** Additional Devanagari conjunct & flapped letters (6) */
export const HINDI_ADDITIONAL: IndicLetterEntry[] = [
  { letter: 'क्ष', transliteration: 'ksha', word: 'कक्षा', meaningEn: 'Classroom', emoji: '🏫', group: 'additional' },
  { letter: 'त्र', transliteration: 'tra', word: 'चित्र', meaningEn: 'Picture', emoji: '🖼️', group: 'additional' },
  { letter: 'ज्ञ', transliteration: 'gya', word: 'ज्ञान', meaningEn: 'Knowledge', emoji: '📖', group: 'additional' },
  { letter: 'श्र', transliteration: 'shra', word: 'परिश्रम', meaningEn: 'Hard work', emoji: '🌟', group: 'additional' },
  { letter: 'ड़', transliteration: 'da', word: 'पेड़', meaningEn: 'Tree', emoji: '🌳', group: 'additional' },
  { letter: 'ढ़', transliteration: 'dha', word: 'पढ़ना', meaningEn: 'Reading', emoji: '📚', group: 'additional' },
];

/** Hindi मात्रा (12) */
export const HINDI_MATRAS: MatraEntry[] = [
  { sign: 'ा', vowel: 'आ', name: 'आ की मात्रा', baseSample: 'क + ा', combinedSample: 'का', word: 'कान', meaningEn: 'Ear', emoji: '👂' },
  { sign: 'ि', vowel: 'इ', name: 'छोटी इ की मात्रा', baseSample: 'क + ि', combinedSample: 'कि', word: 'किताब', meaningEn: 'Book', emoji: '📖' },
  { sign: 'ी', vowel: 'ई', name: 'बड़ी ई की मात्रा', baseSample: 'क + ी', combinedSample: 'की', word: 'कील', meaningEn: 'Nail', emoji: '📌' },
  { sign: 'ु', vowel: 'उ', name: 'छोटे उ की मात्रा', baseSample: 'ग + ु', combinedSample: 'गु', word: 'गुलाब', meaningEn: 'Rose', emoji: '🌹' },
  { sign: 'ू', vowel: 'ऊ', name: 'बड़े ऊ की मात्रा', baseSample: 'फ + ू', combinedSample: 'फू', word: 'फूल', meaningEn: 'Flower', emoji: '🌻' },
  { sign: 'ृ', vowel: 'ऋ', name: 'ऋ की मात्रा', baseSample: 'व + ृ', combinedSample: 'वृ', word: 'वृक्ष', meaningEn: 'Tree', emoji: '🌳' },
  { sign: 'े', vowel: 'ए', name: 'ए की मात्रा', baseSample: 'क + े', combinedSample: 'के', word: 'केला', meaningEn: 'Banana', emoji: '🍌' },
  { sign: 'ै', vowel: 'ऐ', name: 'ऐ की मात्रा', baseSample: 'थ + ै', combinedSample: 'थै', word: 'थैला', meaningEn: 'Bag', emoji: '🎒' },
  { sign: 'ो', vowel: 'ओ', name: 'ओ की मात्रा', baseSample: 'म + ो', combinedSample: 'मो', word: 'मोर', meaningEn: 'Peacock', emoji: '🦚' },
  { sign: 'ौ', vowel: 'औ', name: 'औ की मात्रा', baseSample: 'न + ौ', combinedSample: 'नौ', word: 'नौका', meaningEn: 'Boat', emoji: '⛵' },
  { sign: 'ं', vowel: 'अं', name: 'अनुस्वार (अं)', baseSample: 'ह + ं', combinedSample: 'हं', word: 'हंस', meaningEn: 'Swan', emoji: '🦢' },
  { sign: 'ः', vowel: 'अः', name: 'विसर्ग (अः)', baseSample: 'न + म + ः', combinedSample: 'नमः', word: 'प्रातः', meaningEn: 'Dawn', emoji: '🌅' },
];

/** Complete Assamese স্বৰবৰ্ণ (11) */
export const ASSAMESE_SWARABORNA: IndicLetterEntry[] = [
  { letter: 'অ', transliteration: 'o', word: 'অজগৰ', meaningEn: 'Python', emoji: '🐍', group: 'vowel' },
  { letter: 'আ', transliteration: 'aa', word: 'আম', meaningEn: 'Mango', emoji: '🥭', group: 'vowel' },
  { letter: 'ই', transliteration: 'i', word: 'ইটা', meaningEn: 'Brick', emoji: '🧱', group: 'vowel' },
  { letter: 'ঈ', transliteration: 'ee', word: 'ঈগল', meaningEn: 'Eagle', emoji: '🦅', group: 'vowel' },
  { letter: 'উ', transliteration: 'u', word: 'উট', meaningEn: 'Camel', emoji: '🐪', group: 'vowel' },
  { letter: 'ঊ', transliteration: 'oo', word: 'ঊণ', meaningEn: 'Wool', emoji: '🧶', group: 'vowel' },
  { letter: 'ঋ', transliteration: 'ri', word: 'ঋতু', meaningEn: 'Season', emoji: '🌦️', group: 'vowel' },
  { letter: 'এ', transliteration: 'e', word: 'একতা', meaningEn: 'Unity', emoji: '🤝', group: 'vowel' },
  { letter: 'ঐ', transliteration: 'oi', word: 'ঐৰাৱত', meaningEn: 'White elephant', emoji: '🐘', group: 'vowel' },
  { letter: 'ও', transliteration: 'o', word: 'ওৰণি', meaningEn: 'Scarf / Veil', emoji: '🧣', group: 'vowel' },
  { letter: 'ঔ', transliteration: 'ou', word: 'ঔটেঙা', meaningEn: 'Elephant apple', emoji: '🍏', group: 'vowel' },
];

/** Complete Assamese ব্যঞ্জনবৰ্ণ (40 — including ৰ, ৱ, ক্ষ, ড়, ঢ়, য়, ৎ, ং, ঃ, ঁ) */
export const ASSAMESE_BYANJANBORNA: IndicLetterEntry[] = [
  { letter: 'ক', transliteration: 'ko', word: 'কল', meaningEn: 'Banana', emoji: '🍌', group: 'consonant' },
  { letter: 'খ', transliteration: 'kho', word: 'খৰগোচ', meaningEn: 'Rabbit', emoji: '🐰', group: 'consonant' },
  { letter: 'গ', transliteration: 'go', word: 'গৰু', meaningEn: 'Cow', emoji: '🐄', group: 'consonant' },
  { letter: 'ঘ', transliteration: 'gho', word: 'ঘৰ', meaningEn: 'House', emoji: '🏠', group: 'consonant' },
  { letter: 'ঙ', transliteration: 'ngo', word: 'বেঙ', meaningEn: 'Frog', emoji: '🐸', group: 'consonant' },
  { letter: 'চ', transliteration: 'so', word: 'চৰাই', meaningEn: 'Bird', emoji: '🐦', group: 'consonant' },
  { letter: 'ছ', transliteration: 'sho', word: 'ছাতি', meaningEn: 'Umbrella', emoji: '☂️', group: 'consonant' },
  { letter: 'জ', transliteration: 'zo', word: 'জাহাজ', meaningEn: 'Ship', emoji: '🚢', group: 'consonant' },
  { letter: 'ঝ', transliteration: 'zho', word: 'ঝাৰু', meaningEn: 'Broom', emoji: '🧹', group: 'consonant' },
  { letter: 'ঞ', transliteration: 'nyo', word: 'মিঞা', meaningEn: 'Soft nasal', emoji: '✨', group: 'consonant' },
  { letter: 'ট', transliteration: 'to', word: 'টুপী', meaningEn: 'Cap', emoji: '🧢', group: 'consonant' },
  { letter: 'ঠ', transliteration: 'tho', word: 'ঠোঁট', meaningEn: 'Beak', emoji: '🦜', group: 'consonant' },
  { letter: 'ড', transliteration: 'do', word: 'ডালিম', meaningEn: 'Pomegranate', emoji: '🍎', group: 'consonant' },
  { letter: 'ঢ', transliteration: 'dho', word: 'ঢোল', meaningEn: 'Bihu Dhol', emoji: '🥁', group: 'consonant' },
  { letter: 'ণ', transliteration: 'no', word: 'হৰিণ', meaningEn: 'Deer', emoji: '🦌', group: 'consonant' },
  { letter: 'ত', transliteration: 'to', word: 'তৰা', meaningEn: 'Star', emoji: '⭐', group: 'consonant' },
  { letter: 'থ', transliteration: 'tho', word: 'থাল', meaningEn: 'Plate', emoji: '🍽️', group: 'consonant' },
  { letter: 'দ', transliteration: 'do', word: 'দোলা', meaningEn: 'Swing', emoji: '🌿', group: 'consonant' },
  { letter: 'ধ', transliteration: 'dho', word: 'ধান', meaningEn: 'Paddy', emoji: '🌾', group: 'consonant' },
  { letter: 'ন', transliteration: 'no', word: 'নাও', meaningEn: 'Boat', emoji: '⛵', group: 'consonant' },
  { letter: 'প', transliteration: 'po', word: 'পদুম', meaningEn: 'Lotus', emoji: '🪷', group: 'consonant' },
  { letter: 'ফ', transliteration: 'pho', word: 'ফুল', meaningEn: 'Flower', emoji: '🌸', group: 'consonant' },
  { letter: 'ব', transliteration: 'bo', word: 'বেলি', meaningEn: 'Sun', emoji: '☀️', group: 'consonant' },
  { letter: 'ভ', transliteration: 'bho', word: 'ভালুক', meaningEn: 'Bear', emoji: '🐻', group: 'consonant' },
  { letter: 'ম', transliteration: 'mo', word: 'মাছ', meaningEn: 'Fish', emoji: '🐟', group: 'consonant' },
  { letter: 'য', transliteration: 'zo', word: 'যন্ত্ৰ', meaningEn: 'Tool / Wheel', emoji: '⚙️', group: 'consonant' },
  { letter: 'ৰ', transliteration: 'ro', word: 'ৰামধেনু', meaningEn: 'Rainbow', emoji: '🌈', group: 'consonant' },
  { letter: 'ল', transliteration: 'lo', word: 'লতা', meaningEn: 'Creeper vine', emoji: '🌿', group: 'consonant' },
  { letter: 'ৱ', transliteration: 'wo', word: 'নাৱৰীয়া', meaningEn: 'Boatman', emoji: '🚣', group: 'additional' },
  { letter: 'শ', transliteration: 'xo', word: 'শিয়াল', meaningEn: 'Fox', emoji: '🦊', group: 'consonant' },
  { letter: 'ষ', transliteration: 'xo', word: 'ষাঁড়', meaningEn: 'Ox', emoji: '🐂', group: 'consonant' },
  { letter: 'স', transliteration: 'xo', word: 'সিংহ', meaningEn: 'Lion', emoji: '🦁', group: 'consonant' },
  { letter: 'হ', transliteration: 'ho', word: 'হাতী', meaningEn: 'Elephant', emoji: '🐘', group: 'consonant' },
  { letter: 'ক্ষ', transliteration: 'khyo', word: 'পক্ষী', meaningEn: 'Bird', emoji: '🕊️', group: 'additional' },
  { letter: 'ড়', transliteration: 'ro', word: 'গাড়ী', meaningEn: 'Car', emoji: '🚗', group: 'additional' },
  { letter: 'ঢ়', transliteration: 'rho', word: 'আষাঢ়', meaningEn: 'Monsoon month', emoji: '🌧️', group: 'additional' },
  { letter: 'য়', transliteration: 'yo', word: 'ময়ূৰ', meaningEn: 'Peacock', emoji: '🦚', group: 'additional' },
  { letter: 'ৎ', transliteration: 't', word: 'উৎসৱ', meaningEn: 'Festival', emoji: '🎉', group: 'additional' },
  { letter: 'ং', transliteration: 'ng', word: 'ৰং', meaningEn: 'Colour', emoji: '🎨', group: 'additional' },
  { letter: 'ঃ', transliteration: 'h', word: 'দুঃখ', meaningEn: 'Visarga sign', emoji: '💧', group: 'additional' },
  { letter: 'ঁ', transliteration: 'n', word: 'হাঁহ', meaningEn: 'Duck', emoji: '🦆', group: 'additional' },
];

/** Assamese স্বৰচিহ্ন (10) */
export const ASSAMESE_SWARACIHNA: MatraEntry[] = [
  { sign: 'া', vowel: 'আ', name: 'আ-কাৰ', baseSample: 'ক + া', combinedSample: 'কা', word: 'কাণ', meaningEn: 'Ear', emoji: '👂' },
  { sign: 'ি', vowel: 'ই', name: 'হ্ৰস্ব ই-কাৰ', baseSample: 'ক + ি', combinedSample: 'কি', word: 'কিতাপ', meaningEn: 'Book', emoji: '📖' },
  { sign: 'ী', vowel: 'ঈ', name: 'দীৰ্ঘ ঈ-কাৰ', baseSample: 'ন + ী', combinedSample: 'নী', word: 'নীলা', meaningEn: 'Blue', emoji: '🔵' },
  { sign: 'ু', vowel: 'উ', name: 'হ্ৰস্ব উ-কাৰ', baseSample: 'ফ + ু', combinedSample: 'ফু', word: 'ফুল', meaningEn: 'Flower', emoji: '🌸' },
  { sign: 'ূ', vowel: 'ঊ', name: 'দীৰ্ঘ ঊ-কাৰ', baseSample: 'স + ূ', combinedSample: 'সূ', word: 'সূৰ্য', meaningEn: 'Sun', emoji: '☀️' },
  { sign: 'ৃ', vowel: 'ঋ', name: 'ঋ-কাৰ', baseSample: 'ব + ৃ', combinedSample: 'বৃ', word: 'বৃক্ষ', meaningEn: 'Tree', emoji: '🌳' },
  { sign: 'ে', vowel: 'এ', name: 'এ-কাৰ', baseSample: 'ব + ে', combinedSample: 'বে', word: 'বেলি', meaningEn: 'Sun', emoji: '🌞' },
  { sign: 'ৈ', vowel: 'ঐ', name: 'ঐ-কাৰ', baseSample: 'ব + ৈ', combinedSample: 'বৈ', word: 'বৈঠা', meaningEn: 'Oar', emoji: '🚣' },
  { sign: 'ো', vowel: 'ও', name: 'ও-কাৰ', baseSample: 'জ + ো', combinedSample: 'জো', word: 'জোন', meaningEn: 'Moon', emoji: '🌙' },
  { sign: 'ৌ', vowel: 'ঔ', name: 'ঔ-কাৰ', baseSample: 'ম + ৌ', combinedSample: 'মৌ', word: 'মৌমাখি', meaningEn: 'Honeybee', emoji: '🐝' },
];

/** Complete Bengali স্বরবর্ণ (11) */
export const BENGALI_SWARABORNA: IndicLetterEntry[] = [
  { letter: 'অ', transliteration: 'o', word: 'অজগর', meaningEn: 'Python', emoji: '🐍', group: 'vowel' },
  { letter: 'আ', transliteration: 'aa', word: 'আম', meaningEn: 'Mango', emoji: '🥭', group: 'vowel' },
  { letter: 'ই', transliteration: 'i', word: 'ইঁদুর', meaningEn: 'Mouse', emoji: '🐭', group: 'vowel' },
  { letter: 'ঈ', transliteration: 'ee', word: 'ঈগল', meaningEn: 'Eagle', emoji: '🦅', group: 'vowel' },
  { letter: 'উ', transliteration: 'u', word: 'উট', meaningEn: 'Camel', emoji: '🐪', group: 'vowel' },
  { letter: 'ঊ', transliteration: 'oo', word: 'ঊষা', meaningEn: 'Dawn', emoji: '🌅', group: 'vowel' },
  { letter: 'ঋ', transliteration: 'ri', word: 'ঋতু', meaningEn: 'Season', emoji: '🌦️', group: 'vowel' },
  { letter: 'এ', transliteration: 'e', word: 'একতারা', meaningEn: 'Ektara', emoji: '🪕', group: 'vowel' },
  { letter: 'ঐ', transliteration: 'oi', word: 'ঐরাবত', meaningEn: 'Elephant', emoji: '🐘', group: 'vowel' },
  { letter: 'ও', transliteration: 'o', word: 'ওড়না', meaningEn: 'Scarf', emoji: '🧣', group: 'vowel' },
  { letter: 'ঔ', transliteration: 'ou', word: 'ঔষধ', meaningEn: 'Medicine', emoji: '🌿', group: 'vowel' },
];

/** Complete Bengali ব্যঞ্জনবর্ণ (39) */
export const BENGALI_BYANJANBORNA: IndicLetterEntry[] = [
  { letter: 'ক', transliteration: 'ko', word: 'কলা', meaningEn: 'Banana', emoji: '🍌', group: 'consonant' },
  { letter: 'খ', transliteration: 'kho', word: 'খরগোশ', meaningEn: 'Rabbit', emoji: '🐰', group: 'consonant' },
  { letter: 'গ', transliteration: 'go', word: 'গরু', meaningEn: 'Cow', emoji: '🐄', group: 'consonant' },
  { letter: 'ঘ', transliteration: 'gho', word: 'ঘর', meaningEn: 'House', emoji: '🏠', group: 'consonant' },
  { letter: 'ঙ', transliteration: 'ngo', word: 'ব্যাঙ', meaningEn: 'Frog', emoji: '🐸', group: 'consonant' },
  { letter: 'চ', transliteration: 'cho', word: 'চাঁদ', meaningEn: 'Moon', emoji: '🌙', group: 'consonant' },
  { letter: 'ছ', transliteration: 'chho', word: 'ছাতা', meaningEn: 'Umbrella', emoji: '☂️', group: 'consonant' },
  { letter: 'জ', transliteration: 'jo', word: 'জাহাজ', meaningEn: 'Ship', emoji: '🚢', group: 'consonant' },
  { letter: 'ঝ', transliteration: 'jho', word: 'ঝুড়ি', meaningEn: 'Basket', emoji: '🧺', group: 'consonant' },
  { letter: 'ঞ', transliteration: 'nyo', word: 'মিঞা', meaningEn: 'Soft nasal', emoji: '✨', group: 'consonant' },
  { letter: 'ট', transliteration: 'to', word: 'টুপি', meaningEn: 'Cap', emoji: '🧢', group: 'consonant' },
  { letter: 'ঠ', transliteration: 'tho', word: 'ঠোঁট', meaningEn: 'Beak', emoji: '🦜', group: 'consonant' },
  { letter: 'ড', transliteration: 'do', word: 'ডালিম', meaningEn: 'Pomegranate', emoji: '🍎', group: 'consonant' },
  { letter: 'ঢ', transliteration: 'dho', word: 'ঢাক', meaningEn: 'Dhak Drum', emoji: '🥁', group: 'consonant' },
  { letter: 'ণ', transliteration: 'no', word: 'হরিণ', meaningEn: 'Deer', emoji: '🦌', group: 'consonant' },
  { letter: 'ত', transliteration: 'to', word: 'তারা', meaningEn: 'Star', emoji: '⭐', group: 'consonant' },
  { letter: 'থ', transliteration: 'tho', word: 'থালা', meaningEn: 'Plate', emoji: '🍽️', group: 'consonant' },
  { letter: 'দ', transliteration: 'do', word: 'দোলনা', meaningEn: 'Swing', emoji: '🌿', group: 'consonant' },
  { letter: 'ধ', transliteration: 'dho', word: 'ধান', meaningEn: 'Paddy', emoji: '🌾', group: 'consonant' },
  { letter: 'ন', transliteration: 'no', word: 'নৌকা', meaningEn: 'Boat', emoji: '⛵', group: 'consonant' },
  { letter: 'প', transliteration: 'po', word: 'পদ্ম', meaningEn: 'Lotus', emoji: '🪷', group: 'consonant' },
  { letter: 'ফ', transliteration: 'pho', word: 'ফুল', meaningEn: 'Flower', emoji: '🌸', group: 'consonant' },
  { letter: 'ব', transliteration: 'bo', word: 'বই', meaningEn: 'Book', emoji: '📖', group: 'consonant' },
  { letter: 'ভ', transliteration: 'bho', word: 'ভালুক', meaningEn: 'Bear', emoji: '🐻', group: 'consonant' },
  { letter: 'ম', transliteration: 'mo', word: 'মাছ', meaningEn: 'Fish', emoji: '🐟', group: 'consonant' },
  { letter: 'য', transliteration: 'jo', word: 'যন্ত্র', meaningEn: 'Tool / Machine', emoji: '⚙️', group: 'consonant' },
  { letter: 'র', transliteration: 'ro', word: 'রংধনু', meaningEn: 'Rainbow', emoji: '🌈', group: 'consonant' },
  { letter: 'ল', transliteration: 'lo', word: 'লাটিম', meaningEn: 'Spinning Top', emoji: '🪀', group: 'consonant' },
  { letter: 'শ', transliteration: 'sho', word: 'শাপলা', meaningEn: 'Water Lily', emoji: '🪷', group: 'consonant' },
  { letter: 'ষ', transliteration: 'sho', word: 'ষাঁড়', meaningEn: 'Bull', emoji: '🐂', group: 'consonant' },
  { letter: 'স', transliteration: 'so', word: 'সূর্য', meaningEn: 'Sun', emoji: '☀️', group: 'consonant' },
  { letter: 'হ', transliteration: 'ho', word: 'হাতি', meaningEn: 'Elephant', emoji: '🐘', group: 'consonant' },
  { letter: 'ড়', transliteration: 'ro', word: 'গাড়ি', meaningEn: 'Car', emoji: '🚗', group: 'additional' },
  { letter: 'ঢ়', transliteration: 'rho', word: 'আষাঢ়', meaningEn: 'Monsoon month', emoji: '🌧️', group: 'additional' },
  { letter: 'য়', transliteration: 'yo', word: 'ময়ূর', meaningEn: 'Peacock', emoji: '🦚', group: 'additional' },
  { letter: 'ৎ', transliteration: 't', word: 'উৎসব', meaningEn: 'Festival', emoji: '🎉', group: 'additional' },
  { letter: 'ং', transliteration: 'ng', word: 'রং', meaningEn: 'Colour', emoji: '🎨', group: 'additional' },
  { letter: 'ঃ', transliteration: 'h', word: 'দুঃখ', meaningEn: 'Visarga sign', emoji: '💧', group: 'additional' },
  { letter: 'ঁ', transliteration: 'n', word: 'হাঁস', meaningEn: 'Duck', emoji: '🦆', group: 'additional' },
];

/** Bengali স্বরচিহ্ন / কার-চিহ্ন (10) */
export const BENGALI_SWARACIHNA: MatraEntry[] = [
  { sign: 'া', vowel: 'আ', name: 'আ-কার', baseSample: 'ক + া', combinedSample: 'কা', word: 'কান', meaningEn: 'Ear', emoji: '👂' },
  { sign: 'ি', vowel: 'ই', name: 'হ্রস্ব ই-কার', baseSample: 'ক + ি', combinedSample: 'কি', word: 'কিরণ', meaningEn: 'Sunbeam', emoji: '☀️' },
  { sign: 'ী', vowel: 'ঈ', name: 'দীর্ঘ ঈ-কার', baseSample: 'ন + ী', combinedSample: 'নী', word: 'নীল', meaningEn: 'Blue', emoji: '🔵' },
  { sign: 'ু', vowel: 'উ', name: 'হ্রস্ব উ-কার', baseSample: 'ফ + ু', combinedSample: 'ফু', word: 'ফুল', meaningEn: 'Flower', emoji: '🌸' },
  { sign: 'ূ', vowel: 'ঊ', name: 'দীর্ঘ ঊ-কার', baseSample: 'স + ূ', combinedSample: 'সূ', word: 'সূর্য', meaningEn: 'Sun', emoji: '🌞' },
  { sign: 'ৃ', vowel: 'ঋ', name: 'ঋ-কার', baseSample: 'ব + ৃ', combinedSample: 'বৃ', word: 'বৃষ্টি', meaningEn: 'Rain', emoji: '🌧️' },
  { sign: 'ে', vowel: 'এ', name: 'এ-কার', baseSample: 'ম + ে', combinedSample: 'মে', word: 'মেঘ', meaningEn: 'Cloud', emoji: '☁️' },
  { sign: 'ৈ', vowel: 'ঐ', name: 'ঐ-কার', baseSample: 'ব + ৈ', combinedSample: 'বৈ', word: 'বৈঠা', meaningEn: 'Oar', emoji: '🚣' },
  { sign: 'ো', vowel: 'ও', name: 'ও-কার', baseSample: 'গ + ো', combinedSample: 'গো', word: 'গোলাপ', meaningEn: 'Rose', emoji: '🌹' },
  { sign: 'ৌ', vowel: 'ঔ', name: 'ঔ-কার', baseSample: 'ন + ৌ', combinedSample: 'নৌ', word: 'নৌকা', meaningEn: 'Boat', emoji: '⛵' },
];

export const PHONICS_QUIZ_BANK: PhonicsQuizItem[] = [
  // Beginning sounds (Easy)
  {
    id: 'ph-sound-1',
    mode: 'sound',
    emoji: '☀️',
    prompt: { en: 'Which letter makes the first sound in "Sun"?', hi: '"Sun" की पहली ध्वनि किस अक्षर से आती है?', as: '"Sun" শব্দৰ প্ৰথম ধ্বনি কোনটো আখৰৰ?', bn: '"Sun" শব্দের প্রথম ধ্বনি কোন অক্ষর থেকে আসে?' },
    answer: 'S',
    options: ['S', 'M', 'P', 'T'],
    hint: { en: 'S says /sss/ as in Sun and Star.', hi: 'S से /स/ — Sun!', as: 'S-ৰ ধ্বনি /চ/ — Sun!', bn: 'S-এর ধ্বনি /স/ — Sun আর Star!' },
  },
  {
    id: 'ph-sound-2',
    mode: 'sound',
    emoji: '🥭',
    prompt: { en: 'Which letter starts the word "Mango"?', hi: '"Mango" शब्द किस अक्षर से शुरू होता है?', as: '"Mango" শব্দটো কোনটো আখৰেৰে আৰম্ভ হয়?', bn: '"Mango" শব্দটি কোন অক্ষর দিয়ে শুরু হয়?' },
    answer: 'M',
    options: ['B', 'M', 'K', 'R'],
    hint: { en: 'M says /mmm/ as in Mango and Moon.', hi: 'M से /म/ — Mango!', as: 'M-ৰ ধ্বনি /ম/ — Mango!', bn: 'M-এর ধ্বনি /ম/ — Mango আর Moon!' },
  },
  {
    id: 'ph-sound-3',
    mode: 'sound',
    emoji: '🪁',
    prompt: { en: 'Which letter starts the word "Kite"?', hi: '"Kite" शब्द किस अक्षर से शुरू होता है?', as: '"Kite" শব্দটো কোনটো আখৰেৰে আৰম্ভ হয়?', bn: '"Kite" শব্দটি কোন অক্ষর দিয়ে শুরু হয়?' },
    answer: 'K',
    options: ['F', 'L', 'K', 'N'],
    hint: { en: 'K says /kuh/ as in Kite.', hi: 'K से /क/ — Kite!', as: 'K-ৰ ধ্বনি /ক/ — Kite!', bn: 'K-এর ধ্বনি /ক/ — Kite!' },
  },
  {
    id: 'ph-sound-4',
    mode: 'sound',
    emoji: '🐰',
    prompt: { en: 'Which letter starts the word "Rabbit"?', hi: '"Rabbit" शब्द किस अक्षर से शुरू होता है?', as: '"Rabbit" শব্দটো কোনটো আখৰেৰে আৰম্ভ হয়?', bn: '"Rabbit" শব্দটি কোন অক্ষর দিয়ে শুরু হয়?' },
    answer: 'R',
    options: ['R', 'D', 'G', 'V'],
    hint: { en: 'R says /rrr/ as in Rabbit and Rainbow.', hi: 'R से /र/ — Rabbit!', as: 'R-ৰ ধ্বনি /ৰ/ — Rabbit!', bn: 'R-এর ধ্বনি /র/ — Rabbit আর Rainbow!' },
  },
  {
    id: 'ph-sound-5',
    mode: 'sound',
    emoji: '🦓',
    prompt: { en: 'Which letter starts the word "Zebra"?', hi: '"Zebra" शब्द किस अक्षर से शुरू होता है?', as: '"Zebra" শব্দটো কোনটো আখৰেৰে আৰম্ভ হয়?', bn: '"Zebra" শব্দটি কোন অক্ষর দিয়ে শুরু হয়?' },
    answer: 'Z',
    options: ['H', 'W', 'Z', 'P'],
    hint: { en: 'Z says /zzz/ as in Zebra.', hi: 'Z से /ज़/ — Zebra!', as: 'Z-ৰ ধ্বনি /জ/ — Zebra!', bn: 'Z-এর ধ্বনি /জ়/ — Zebra!' },
  },
  // Rhyming (Medium)
  {
    id: 'ph-rhyme-1',
    mode: 'rhyme',
    emoji: '🐱',
    prompt: { en: 'Which word rhymes with "CAT"?', hi: '"CAT" से कौन-सा शब्द तुक मिलाता है?', as: '"CAT"-ৰ লগত কোনটো শব্দৰ ছন্দ মিলে?', bn: '"CAT"-এর সাথে কোন শব্দের ছন্দ মেলে?' },
    answer: 'HAT',
    options: ['HAT', 'DOG', 'SUN', 'CUP'],
    hint: { en: 'Cat and Hat both end in -AT.', hi: 'CAT और HAT दोनों -AT पर खत्म होते हैं।', as: 'CAT আৰু HAT দুয়োটা -AT-ত শেষ হয়।', bn: 'CAT আর HAT দুটিই -AT দিয়ে শেষ হয়।' },
  },
  {
    id: 'ph-rhyme-2',
    mode: 'rhyme',
    emoji: '☀️',
    prompt: { en: 'Which word rhymes with "SUN"?', hi: '"SUN" से कौन-सा शब्द तुक मिलाता है?', as: '"SUN"-ৰ লগত কোনটো শব্দৰ ছন্দ মিলে?', bn: '"SUN"-এর সাথে কোন শব্দের ছন্দ মেলে?' },
    answer: 'BUN',
    options: ['FISH', 'BUN', 'TREE', 'STAR'],
    hint: { en: 'Sun and Bun both end in -UN.', hi: 'SUN और BUN दोनों -UN पर खत्म होते हैं।', as: 'SUN আৰু BUN দুয়োটা -UN-ত শেষ হয়।', bn: 'SUN আর BUN দুটিই -UN দিয়ে শেষ হয়।' },
  },
  {
    id: 'ph-rhyme-3',
    mode: 'rhyme',
    emoji: '🐝',
    prompt: { en: 'Which word rhymes with "BEE"?', hi: '"BEE" से कौन-सा शब्द तुक मिलाता है?', as: '"BEE"-ৰ লগত কোনটো শব্দৰ ছন্দ মিলে?', bn: '"BEE"-এর সাথে কোন শব্দের ছন্দ মেলে?' },
    answer: 'TREE',
    options: ['BALL', 'TREE', 'MILK', 'FROG'],
    hint: { en: 'Bee and Tree both end with the long /ee/ sound.', hi: 'BEE और TREE की अंतिम आवाज़ एक जैसी है।', as: 'BEE আৰু TREE-ৰ শেষৰ ধ্বনি একে।', bn: 'BEE আর TREE দুটির শেষের ধ্বনি একই।' },
  },
  {
    id: 'ph-rhyme-4',
    mode: 'rhyme',
    emoji: '⭐',
    prompt: { en: 'Which word rhymes with "STAR"?', hi: '"STAR" से कौन-सा शब्द तुक मिलाता है?', as: '"STAR"-ৰ লগত কোনটো শব্দৰ ছন্দ মিলে?', bn: '"STAR"-এর সাথে কোন শব্দের ছন্দ মেলে?' },
    answer: 'CAR',
    options: ['CAR', 'PEN', 'DUCK', 'BOOK'],
    hint: { en: 'Star and Car both end in -AR.', hi: 'STAR और CAR दोनों -AR पर खत्म होते हैं।', as: 'STAR আৰু CAR দুয়োটা -AR-ত শেষ হয়।', bn: 'STAR আর CAR দুটিই -AR দিয়ে শেষ হয়।' },
  },
  {
    id: 'ph-rhyme-5',
    mode: 'rhyme',
    emoji: '🎂',
    prompt: { en: 'Which word rhymes with "CAKE"?', hi: '"CAKE" से कौन-सा शब्द तुक मिलाता है?', as: '"CAKE"-ৰ লগত কোনটো শব্দৰ ছন্দ মিলে?', bn: '"CAKE"-এর সাথে কোন শব্দের ছন্দ মেলে?' },
    answer: 'LAKE',
    options: ['BOAT', 'LAKE', 'BIRD', 'DRUM'],
    hint: { en: 'Cake and Lake both end in -AKE.', hi: 'CAKE और LAKE दोनों -AKE पर खत्म होते हैं।', as: 'CAKE আৰু LAKE দুয়োটা -AKE-ত শেষ হয়।', bn: 'CAKE আর LAKE দুটিই -AKE দিয়ে শেষ হয়।' },
  },
  // Spelling (Hard)
  {
    id: 'ph-spell-1',
    mode: 'spell',
    emoji: '🐟',
    prompt: { en: 'Spell the picture word:', hi: 'चित्र का अंग्रेज़ी शब्द बनाएँ:', as: 'ছবিটোৰ ইংৰাজী বানান সাজাওক:', bn: 'ছবিটির ইংরেজি বানান সাজাও:' },
    answer: 'FISH',
    options: ['F', 'I', 'S', 'H'],
    wordLetters: ['F', 'I', 'S', 'H'],
    hint: { en: 'F - I - S - H swims in water!', hi: 'F - I - S - H पानी में तैरती है।', as: 'F - I - S - H পানীত সাঁতোৰে।', bn: 'F - I - S - H জলে সাঁতার কাটে!' },
  },
  {
    id: 'ph-spell-2',
    mode: 'spell',
    emoji: '🦆',
    prompt: { en: 'Spell the picture word:', hi: 'चित्र का अंग्रेज़ी शब्द बनाएँ:', as: 'ছবিটোৰ ইংৰাজী বানান সাজাওক:', bn: 'ছবিটির ইংরেজি বানান সাজাও:' },
    answer: 'DUCK',
    options: ['D', 'U', 'C', 'K'],
    wordLetters: ['D', 'U', 'C', 'K'],
    hint: { en: 'D - U - C - K says quack!', hi: 'D - U - C - K — बत्तख!', as: 'D - U - C - K — হাঁহ!', bn: 'D - U - C - K — হাঁস!' },
  },
  {
    id: 'ph-spell-3',
    mode: 'spell',
    emoji: '🌳',
    prompt: { en: 'Spell the picture word:', hi: 'चित्र का अंग्रेज़ी शब्द बनाएँ:', as: 'ছবিটোৰ ইংৰাজী বানান সাজাওক:', bn: 'ছবিটির ইংরেজি বানান সাজাও:' },
    answer: 'TREE',
    options: ['T', 'R', 'E', 'E'],
    wordLetters: ['T', 'R', 'E', 'E'],
    hint: { en: 'T - R - E - E has green leaves!', hi: 'T - R - E - E — हरा पेड़!', as: 'T - R - E - E — সেউজীয়া গছ!', bn: 'T - R - E - E — সবুজ গাছ!' },
  },
  {
    id: 'ph-spell-4',
    mode: 'spell',
    emoji: '⭐',
    prompt: { en: 'Spell the picture word:', hi: 'चित्र का अंग्रेज़ी शब्द बनाएँ:', as: 'ছবিটোৰ ইংৰাজী বানান সাজাওক:', bn: 'ছবিটির ইংরেজি বানান সাজাও:' },
    answer: 'STAR',
    options: ['S', 'T', 'A', 'R'],
    wordLetters: ['S', 'T', 'A', 'R'],
    hint: { en: 'S - T - A - R twinkles at night!', hi: 'S - T - A - R — रात का तारा!', as: 'S - T - A - R — ৰাতিৰ তৰা!', bn: 'S - T - A - R — রাতের তারা!' },
  },
  {
    id: 'ph-spell-5',
    mode: 'spell',
    emoji: '🐸',
    prompt: { en: 'Spell the picture word:', hi: 'चित्र का अंग्रेज़ी शब्द बनाएँ:', as: 'ছবিটোৰ ইংৰাজী বানান সাজাওক:', bn: 'ছবিটির ইংরেজি বানান সাজাও:' },
    answer: 'FROG',
    options: ['F', 'R', 'O', 'G'],
    wordLetters: ['F', 'R', 'O', 'G'],
    hint: { en: 'F - R - O - G hops near the pond!', hi: 'F - R - O - G — मेंढक!', as: 'F - R - O - G — ভেকুলী!', bn: 'F - R - O - G — ব্যাঙ!' },
  },
];

export const SENTENCE_BUILDER_BANK: Record<Language, SentenceBuilderItem[]> = {
  en: [
    { id: 'sen-en-1', emoji: '☀️', words: ['The', 'sun', 'is', 'bright.'] },
    { id: 'sen-en-2', emoji: '🦆', words: ['A', 'duck', 'can', 'swim.'] },
    { id: 'sen-en-3', emoji: '🌳', words: ['Green', 'trees', 'give', 'shade.'] },
    { id: 'sen-en-4', emoji: '🐱', words: ['The', 'cat', 'drinks', 'milk.'] },
    { id: 'sen-en-5', emoji: '📚', words: ['I', 'love', 'to', 'read.'] },
  ],
  hi: [
    { id: 'sen-hi-1', emoji: '☀️', words: ['सूरज', 'रोज़', 'चमकता', 'है।'] },
    { id: 'sen-hi-2', emoji: '🐟', words: ['मछली', 'पानी', 'में', 'तैरती', 'है।'] },
    { id: 'sen-hi-3', emoji: '🪷', words: ['कमल', 'तालाब', 'में', 'खिलता', 'है।'] },
    { id: 'sen-hi-4', emoji: '📚', words: ['मुझे', 'पढ़ना', 'पसंद', 'है।'] },
    { id: 'sen-hi-5', emoji: '🐘', words: ['हाथी', 'बहुत', 'बड़ा', 'है।'] },
  ],
  as: [
    { id: 'sen-as-1', emoji: '☀️', words: ['বেলিয়ে', 'পোহৰ', 'দিয়ে।'] },
    { id: 'sen-as-2', emoji: '🐟', words: ['মাছ', 'পানীত', 'সাঁতোৰে।'] },
    { id: 'sen-as-3', emoji: '🐦', words: ['চৰাই', 'আকাশত', 'উৰে।'] },
    { id: 'sen-as-4', emoji: '📚', words: ['মই', 'কিতাপ', 'পঢ়োঁ।'] },
    { id: 'sen-as-5', emoji: '🐘', words: ['হাতী', 'বৰ', 'ডাঙৰ।'] },
  ],
  bn: [
    { id: 'sen-bn-1', emoji: '☀️', words: ['সূর্য', 'আলো', 'দেয়।'] },
    { id: 'sen-bn-2', emoji: '🐟', words: ['মাছ', 'জলে', 'সাঁতার', 'কাটে।'] },
    { id: 'sen-bn-3', emoji: '🐦', words: ['পাখি', 'আকাশে', 'ওড়ে।'] },
    { id: 'sen-bn-4', emoji: '📚', words: ['আমি', 'বই', 'পড়তে', 'ভালোবাসি।'] },
    { id: 'sen-bn-5', emoji: '🐘', words: ['হাতি', 'খুব', 'বড়', 'প্রাণী।'] },
  ],
};

export interface MissingLetterQuestion {
  id: string;
  emoji: string;
  fullWord: string;
  maskedWord: string;
  missingLetter: string;
  options: string[];
}

export function getMissingLetterQuestions(script: Language): MissingLetterQuestion[] {
  if (script === 'hi') {
    return [
      { id: 'ml-hi-1', emoji: '🪷', fullWord: 'कमल', maskedWord: '_मल', missingLetter: 'क', options: ['क', 'ग', 'च', 'प'] },
      { id: 'ml-hi-2', emoji: '🏠', fullWord: 'घर', maskedWord: '_र', missingLetter: 'घ', options: ['ब', 'घ', 'न', 'त'] },
      { id: 'ml-hi-3', emoji: '🥭', fullWord: 'आम', maskedWord: '_म', missingLetter: 'आ', options: ['इ', 'आ', 'उ', 'ए'] },
      { id: 'ml-hi-4', emoji: '🐟', fullWord: 'मछली', maskedWord: '_छली', missingLetter: 'म', options: ['र', 'ल', 'म', 'स'] },
      { id: 'ml-hi-5', emoji: '🐘', fullWord: 'हाथी', maskedWord: '_ाथी', missingLetter: 'ह', options: ['ह', 'द', 'फ', 'ज'] },
      { id: 'ml-hi-6', emoji: '⭐', fullWord: 'तारा', maskedWord: '_ारा', missingLetter: 'त', options: ['क', 'त', 'प', 'म'] },
    ];
  }
  if (script === 'as') {
    return [
      { id: 'ml-as-1', emoji: '🍌', fullWord: 'কল', maskedWord: '_ল', missingLetter: 'ক', options: ['ক', 'গ', 'চ', 'প'] },
      { id: 'ml-as-2', emoji: '🏠', fullWord: 'ঘৰ', maskedWord: '_ৰ', missingLetter: 'ঘ', options: ['ব', 'ঘ', 'ন', 'ত'] },
      { id: 'ml-as-3', emoji: '🥭', fullWord: 'আম', maskedWord: '_ম', missingLetter: 'আ', options: ['ই', 'আ', 'উ', 'এ'] },
      { id: 'ml-as-4', emoji: '🐟', fullWord: 'মাছ', maskedWord: '_াছ', missingLetter: 'ম', options: ['ৰ', 'ল', 'ম', 'হ'] },
      { id: 'ml-as-5', emoji: '🐘', fullWord: 'হাতী', maskedWord: '_াতী', missingLetter: 'হ', options: ['হ', 'দ', 'ফ', 'জ'] },
      { id: 'ml-as-6', emoji: '⭐', fullWord: 'তৰা', maskedWord: '_ৰা', missingLetter: 'ত', options: ['ক', 'ত', 'প', 'ম'] },
    ];
  }
  if (script === 'bn') {
    return [
      { id: 'ml-bn-1', emoji: '🍌', fullWord: 'কলা', maskedWord: '_লা', missingLetter: 'ক', options: ['ক', 'গ', 'চ', 'প'] },
      { id: 'ml-bn-2', emoji: '🏠', fullWord: 'ঘর', maskedWord: '_র', missingLetter: 'ঘ', options: ['ব', 'ঘ', 'ন', 'ত'] },
      { id: 'ml-bn-3', emoji: '🥭', fullWord: 'আম', maskedWord: '_ম', missingLetter: 'আ', options: ['ই', 'আ', 'উ', 'এ'] },
      { id: 'ml-bn-4', emoji: '🐟', fullWord: 'মাছ', maskedWord: '_াছ', missingLetter: 'ম', options: ['র', 'ল', 'ম', 'হ'] },
      { id: 'ml-bn-5', emoji: '🐘', fullWord: 'হাতি', maskedWord: '_াতি', missingLetter: 'হ', options: ['হ', 'দ', 'ফ', 'জ'] },
      { id: 'ml-bn-6', emoji: '⭐', fullWord: 'তারা', maskedWord: '_ারা', missingLetter: 'ত', options: ['ক', 'ত', 'প', 'ম'] },
    ];
  }
  return [
    { id: 'ml-en-1', emoji: '🍎', fullWord: 'APPLE', maskedWord: '_PPLE', missingLetter: 'A', options: ['A', 'E', 'O', 'U'] },
    { id: 'ml-en-2', emoji: '🐱', fullWord: 'CAT', maskedWord: 'C_T', missingLetter: 'A', options: ['A', 'I', 'O', 'U'] },
    { id: 'ml-en-3', emoji: '☀️', fullWord: 'SUN', maskedWord: 'S_N', missingLetter: 'U', options: ['A', 'E', 'U', 'I'] },
    { id: 'ml-en-4', emoji: '🐟', fullWord: 'FISH', maskedWord: 'F_SH', missingLetter: 'I', options: ['O', 'I', 'A', 'E'] },
    { id: 'ml-en-5', emoji: '🦆', fullWord: 'DUCK', maskedWord: '_UCK', missingLetter: 'D', options: ['B', 'D', 'T', 'P'] },
    { id: 'ml-en-6', emoji: '🌳', fullWord: 'TREE', maskedWord: 'TR_E', missingLetter: 'E', options: ['A', 'O', 'E', 'U'] },
  ];
}

export interface SequenceLettersRound {
  id: string;
  ordered: string[];
  shuffled: string[];
}

export function getAlphabetSequenceRounds(script: Language): SequenceLettersRound[] {
  if (script === 'hi') {
    return [
      { id: 'seq-hi-1', ordered: ['अ', 'आ', 'इ', 'ई'], shuffled: ['इ', 'अ', 'ई', 'आ'] },
      { id: 'seq-hi-2', ordered: ['उ', 'ऊ', 'ए', 'ऐ'], shuffled: ['ए', 'उ', 'ऐ', 'ऊ'] },
      { id: 'seq-hi-3', ordered: ['क', 'ख', 'ग', 'घ'], shuffled: ['ग', 'क', 'घ', 'ख'] },
      { id: 'seq-hi-4', ordered: ['च', 'छ', 'ज', 'झ'], shuffled: ['ज', 'च', 'झ', 'छ'] },
      { id: 'seq-hi-5', ordered: ['प', 'फ', 'ब', 'भ', 'म'], shuffled: ['ब', 'प', 'म', 'फ', 'भ'] },
    ];
  }
  if (script === 'as') {
    return [
      { id: 'seq-as-1', ordered: ['অ', 'আ', 'ই', 'ঈ'], shuffled: ['ই', 'অ', 'ঈ', 'আ'] },
      { id: 'seq-as-2', ordered: ['উ', 'ঊ', 'এ', 'ঐ'], shuffled: ['এ', 'উ', 'ঐ', 'ঊ'] },
      { id: 'seq-as-3', ordered: ['ক', 'খ', 'গ', 'ঘ'], shuffled: ['গ', 'ক', 'ঘ', 'খ'] },
      { id: 'seq-as-4', ordered: ['চ', 'ছ', 'জ', 'ঝ'], shuffled: ['জ', 'চ', 'ঝ', 'ছ'] },
      { id: 'seq-as-5', ordered: ['প', 'ফ', 'ব', 'ভ', 'ম'], shuffled: ['ব', 'প', 'ম', 'ফ', 'ভ'] },
    ];
  }
  if (script === 'bn') {
    return [
      { id: 'seq-bn-1', ordered: ['অ', 'আ', 'ই', 'ঈ'], shuffled: ['ই', 'অ', 'ঈ', 'আ'] },
      { id: 'seq-bn-2', ordered: ['উ', 'ঊ', 'এ', 'ঐ'], shuffled: ['এ', 'উ', 'ঐ', 'ঊ'] },
      { id: 'seq-bn-3', ordered: ['ক', 'খ', 'গ', 'ঘ'], shuffled: ['গ', 'ক', 'ঘ', 'খ'] },
      { id: 'seq-bn-4', ordered: ['চ', 'ছ', 'জ', 'ঝ'], shuffled: ['জ', 'চ', 'ঝ', 'ছ'] },
      { id: 'seq-bn-5', ordered: ['প', 'ফ', 'ব', 'ভ', 'ম'], shuffled: ['ব', 'প', 'ম', 'ফ', 'ভ'] },
    ];
  }
  return [
    { id: 'seq-en-1', ordered: ['A', 'B', 'C', 'D'], shuffled: ['C', 'A', 'D', 'B'] },
    { id: 'seq-en-2', ordered: ['E', 'F', 'G', 'H'], shuffled: ['G', 'E', 'H', 'F'] },
    { id: 'seq-en-3', ordered: ['M', 'N', 'O', 'P'], shuffled: ['O', 'M', 'P', 'N'] },
    { id: 'seq-en-4', ordered: ['R', 'S', 'T', 'U'], shuffled: ['T', 'R', 'U', 'S'] },
    { id: 'seq-en-5', ordered: ['V', 'W', 'X', 'Y', 'Z'], shuffled: ['X', 'V', 'Z', 'W', 'Y'] },
  ];
}
