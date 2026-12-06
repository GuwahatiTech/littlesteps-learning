export type Language = 'en' | 'hi' | 'as';

export type ViewId =
  | 'home'
  | 'games'
  | 'worksheets'
  | 'parents'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms';

export type CategoryId =
  | 'mathematics'
  | 'english'
  | 'hindi'
  | 'assamese'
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

export type GameId = ExistingGameId | ExpandedGameId;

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
}
