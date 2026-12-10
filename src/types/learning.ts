export type Language = 'en' | 'hi' | 'as' | 'bn';

export type ViewId =
  | 'home'
  | 'games'
  | 'worksheets'
  | 'parents'
  | 'world-explorer'
  | 'little-hands'
  | 'handwriting'
  | 'rhymes'
  | 'blackboard'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms';

export type CategoryId =
  | 'mathematics'
  | 'english'
  | 'hindi'
  | 'assamese'
  | 'bengali'
  | 'brain-games'
  | 'general-knowledge'
  | 'science'
  | 'drawing'
  | 'shapes-patterns'
  | 'puzzles';

export type ExistingCategoryId =
  | 'mathematics'
  | 'english'
  | 'hindi'
  | 'assamese'
  | 'bengali'
  | 'brain-games'
  | 'general-knowledge'
  | 'science'
  | 'drawing';

export type LearningCentreId =
  | 'drawing-studio'
  | 'memory-brain'
  | 'puzzle-centre'
  | 'number-centre'
  | 'language-centre'
  | 'visual-learning'
  | 'science-gk';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type AgeBand = '4-5' | '6-7' | '8';

export type ExistingGameId =
  | 'number-recognition'
  | 'math-quiz'
  | 'alphabet-recognition'
  | 'word-matching'
  | 'memory-cards'
  | 'shape-identification'
  | 'colour-recognition'
  | 'general-knowledge'
  | 'drawing-studio';

export type ExpandedGameId =
  // Drawing Studio (3 new + 1 upgraded drawing-studio)
  | 'colouring-book'
  | 'connect-the-dots'
  | 'tracing-studio'
  // Memory & Brain Games (9 new + 1 upgraded memory-cards)
  | 'picture-match'
  | 'sequence-recall'
  | 'colour-sequence'
  | 'missing-object'
  | 'spot-difference'
  | 'odd-one-out'
  | 'shadow-match'
  | 'pattern-train'
  | 'visual-recall'
  // Puzzle Centre (6 new)
  | 'jigsaw-puzzle'
  | 'picture-ordering'
  | 'path-maze'
  | 'shape-arrangement'
  | 'mini-sudoku'
  | 'logic-puzzles'
  // Number Learning Centre (8 new + 2 existing)
  | 'counting-explorer'
  | 'reverse-counting'
  | 'missing-number'
  | 'number-ordering'
  | 'before-after'
  | 'compare-numbers'
  | 'skip-counting'
  | 'clock-and-groups'
  // Complete Language Learning (8 new + 2 existing)
  | 'english-alphabet-lab'
  | 'hindi-varnamala-lab'
  | 'assamese-bornamala-lab'
  | 'bengali-bornamala-lab'
  | 'missing-letters'
  | 'alphabet-sequencing'
  | 'phonics-spelling'
  | 'sentence-builder'
  | 'matra-swaracihna-quiz'
  // Visual Learning Centre (4 new + 2 existing)
  | 'sizes-directions'
  | 'fruits-veg-nature'
  | 'transport-explorer'
  | 'body-five-senses'
  // Science & General Knowledge Centre (5 new + 1 existing)
  | 'seasons-weather'
  | 'solar-system'
  | 'living-plants-habitats'
  | 'food-nutrition'
  | 'helpers-safety-habits'
  // Advanced Adaptive Learning Games for Ages 6–8 (4 new)
  | 'adaptive-mental-math'
  | 'adaptive-reading-grammar'
  | 'adaptive-fractions-money'
  | 'adaptive-science-logic';

export type NewGameId =
  // 5 Sorting Bucket Games
  | 'sort-fruits-veggies'
  | 'sort-living-nonliving'
  | 'sort-land-water-air'
  | 'sort-even-odd'
  | 'sort-healthy-treats'
  // 7 Builder & Pair-Match Games
  | 'word-scramble-animals'
  | 'word-scramble-nature'
  | 'make-ten-pairs'
  | 'make-twenty-pairs'
  | 'opposite-pairs-match'
  | 'animal-baby-match'
  | 'animal-sound-match'
  // 8 Custom Visual & Brain Challenge Games
  | 'number-line-hopper'
  | 'place-value-blocks'
  | 'balance-scale-math'
  | 'shape-tangram-count'
  | 'emoji-code-breaker'
  | 'rhyme-catcher-game'
  | 'calendar-days-months'
  | 'compound-word-fusion';

export type NewActivityId =
  // 12 Interactive Tap-to-Discover Picture Boards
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
  // 10 Guided Life-Skill, Sequence & Eco Activities
  | 'act-good-manners'
  | 'act-feelings-emotions'
  | 'act-daily-routine'
  | 'act-life-cycle-butterfly'
  | 'act-life-cycle-plant'
  | 'act-water-saving'
  | 'act-recycle-sort'
  | 'act-home-safety'
  | 'act-action-verbs'
  | 'act-prepositions-play'
  // 8 Trilingual Language, Number & Creative Studio Activities
  | 'act-hindi-numbers'
  | 'act-assamese-numbers'
  | 'act-hindi-two-letter-words'
  | 'act-assamese-two-letter-words'
  | 'act-english-sight-words'
  | 'act-trilingual-greetings'
  | 'act-color-mixing-lab'
  | 'act-rhythm-xylophone';

export type FunActivity50Id =
  // 14 Fun Tap-to-Discover Picture Boards
  | 'fun-dinosaur-park'
  | 'fun-space-rockets'
  | 'fun-bugs-butterflies'
  | 'fun-sweet-fruits'
  | 'fun-crunchy-veggies'
  | 'fun-yummy-snacks'
  | 'fun-baby-animals'
  | 'fun-ocean-wonders'
  | 'fun-fairy-castles'
  | 'fun-helper-vehicles'
  | 'fun-animal-tracks'
  | 'fun-world-landmarks'
  | 'fun-cozy-home'
  | 'fun-playground-fun'
  // 10 Interactive Creative Pretend-Play Builders
  | 'fun-build-snowman'
  | 'fun-decorate-cake'
  | 'fun-grow-sunflower'
  | 'fun-pack-schoolbag'
  | 'fun-weather-dressup'
  | 'fun-fruit-salad'
  | 'fun-feed-pets'
  | 'fun-tidy-toyroom'
  | 'fun-friendly-monster'
  | 'fun-dream-treehouse'
  // 10 Fun Riddles & Mystery Detective Activities
  | 'fun-animal-riddles'
  | 'fun-fruit-riddles'
  | 'fun-sky-riddles'
  | 'fun-home-riddles'
  | 'fun-helper-riddles'
  | 'fun-story-riddles'
  | 'fun-silly-rhymes'
  | 'fun-sound-detective'
  | 'fun-day-or-night'
  | 'fun-big-or-small'
  // 8 Tactile Pop, Movement & Play Activities
  | 'fun-bubble-pop-count'
  | 'fun-balloon-rainbow-pop'
  | 'fun-simon-happy-moves'
  | 'fun-animal-yoga'
  | 'fun-mood-story'
  | 'fun-treasure-steps'
  | 'fun-mirror-symmetry'
  | 'fun-star-catcher'
  // 8 Multilingual Word, Number & Bengali Fun Activities
  | 'fun-bengali-numbers'
  | 'fun-bengali-two-letter-words'
  | 'fun-magic-polite-words'
  | 'fun-days-of-week'
  | 'fun-months-seasons'
  | 'fun-body-action-song'
  | 'fun-opposites-flip'
  | 'fun-fun-chants';

export type Batch1GameId =
  | 'b1-coin-piggy-bank'
  | 'b1-times-array-garden'
  | 'b1-vowel-train-builder'
  | 'b1-hindi-shabd-jodo'
  | 'b1-assamese-shobdo-gohon'
  | 'b1-bengali-shobdo-gothon'
  | 'b1-firefly-memory-grid'
  | 'b1-pattern-quilt-matrix'
  | 'b1-food-chain-builder'
  | 'b1-pixel-mosaic-studio';

export type Batch2GameId =
  | 'b2-symmetry-sketch-studio'
  | 'b2-sticker-scene-matcher'
  | 'b2-bengali-kar-jadu'
  | 'b2-hindi-matra-mantra'
  | 'b2-assamese-swaracihna-khel'
  | 'b2-colour-alchemy-mixer'
  | 'b2-shape-riddle-builder'
  | 'b2-river-bridge-coder'
  | 'b2-scale-logic-weights'
  | 'b2-india-world-wonders';

export type Batch3GameId =
  | 'b3-animal-rescue-mission'
  | 'b3-space-rocket-numbers'
  | 'b3-treasure-island-maths'
  | 'b3-jungle-spelling-adventure'
  | 'b3-musical-memory-challenge'
  | 'b3-fruit-sorting-challenge'
  | 'b3-little-chef-measurement'
  | 'b3-traffic-rules-adventure'
  | 'b3-world-map-explorer'
  | 'b3-rainbow-logic-master';

export type GameDifficulty = 'easy' | 'medium' | 'hard';

export type GameId =
  | ExistingGameId
  | ExpandedGameId
  | NewGameId
  | Batch1GameId
  | Batch2GameId
  | Batch3GameId
  | NewActivityId
  | FunActivity50Id;

export type ActivityContentKind = 'game' | 'activity';

export type AdaptiveTier = 1 | 2 | 3;

export type WorksheetLevel = 'starter' | 'builder' | 'challenge';

export type ExistingWorksheetId =
  | 'number-tracing'
  | 'alphabet-tracing'
  | 'counting-objects'
  | 'basic-addition'
  | 'shape-matching'
  | 'vocabulary-practice';

export type ExpandedWorksheetId =
  | 'alphabet-tracing-i-z'
  | 'phonics-beginning-sheet'
  | 'cvc-word-writing'
  | 'hindi-swar-tracing'
  | 'hindi-vyanjan-tracing'
  | 'assamese-swaraborna-tracing'
  | 'assamese-byanjan-tracing'
  | 'bengali-swarabarna-tracing'
  | 'bengali-byanjan-tracing'
  | 'number-tracing-11-20'
  | 'hundred-chart-missing'
  | 'basic-subtraction'
  | 'skip-counting-sheet'
  | 'compare-order-numbers'
  | 'pattern-sizes-sheet'
  | 'connect-dots-sheet'
  | 'garden-maze-sudoku-sheet'
  | 'animal-habitats-sheet'
  | 'plant-body-senses-sheet'
  | 'solar-safety-habits-sheet'
  // Upper-Level Multi-Level Worksheets (6 new for Ages 6–8)
  | 'multiplication-arrays-sheet'
  | 'fractions-money-sheet'
  | 'reading-grammar-sheet'
  | 'trilingual-sentences-sheet'
  | 'logic-coding-grid-sheet'
  | 'water-cycle-ecosystems-sheet';

export type WorksheetId = ExistingWorksheetId | ExpandedWorksheetId;

export type WorksheetFilterCategory =
  | 'all'
  | 'math'
  | 'english'
  | 'hindi'
  | 'assamese'
  | 'bengali'
  | 'visual'
  | 'drawing'
  | 'puzzles'
  | 'science';

export type BadgeId =
  | 'first-star'
  | 'math-explorer'
  | 'trilingual-reader'
  | 'little-artist'
  | 'puzzle-master'
  | 'science-curious';

export interface SavedDrawing {
  id: string;
  title: string;
  dataUrl: string;
  createdAt: string;
}

export interface GameScoreRecord {
  bestScore: number;
  totalQuestions: number;
  plays: number;
  lastPlayedDate: string;
  bestStars?: number;
}

export type ScoreMap = Partial<Record<GameId, GameScoreRecord>>;

export interface DailyChallengeQuestion {
  id: string;
  prompt: string;
  visualType: 'count' | 'shape' | 'colour' | 'animal';
  visualValue: string;
  options: string[];
  correctAnswer: string;
  funFact: string;
}

export interface LocalizedText {
  en: string;
  hi: string;
  as: string;
  bn?: string;
}

/** Safely resolves localized text for any supported language, falling back to English if bn is omitted. */
export function tText(
  text: LocalizedText | undefined,
  lang: Language,
  fallback = ''
): string {
  if (!text) return fallback;
  if (lang === 'bn') return text.bn ?? text.en;
  return text[lang] ?? text.en;
}
