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
  | 'english'
  | 'hindi'
  | 'assamese'
  | 'mathematics'
  | 'brain-games'
  | 'general-knowledge'
  | 'science'
  | 'drawing'
  | 'shapes-patterns'
  | 'puzzles';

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
  | 'phonics-sounds'
  | 'rhyming-words'
  | 'sentence-builder'
  | 'hindi-swar-vyanjan'
  | 'hindi-matra-match'
  | 'hindi-opposites'
  | 'assamese-swaraborna'
  | 'assamese-numbers'
  | 'assamese-word-builder'
  | 'missing-number'
  | 'compare-numbers'
  | 'clock-time'
  | 'multiplication-intro'
  | 'sequence-recall'
  | 'odd-one-out'
  | 'community-helpers'
  | 'seasons-calendar'
  | 'animal-habitats'
  | 'five-senses'
  | 'plant-parts-living'
  | 'colouring-book'
  | 'pattern-train'
  | 'colour-mixing'
  | 'mini-sudoku'
  | 'path-maze';

export type GameId = ExistingGameId | ExpandedGameId;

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
  | 'basic-subtraction'
  | 'skip-counting-sheet'
  | 'clock-reading-sheet'
  | 'multiplication-groups-sheet'
  | 'pattern-completion-sheet'
  | 'animal-habitats-sheet'
  | 'plant-parts-labelling'
  | 'colouring-maze-puzzle-sheet';

export type WorksheetId = ExistingWorksheetId | ExpandedWorksheetId;

export type WorksheetFilterCategory =
  | 'all'
  | 'math'
  | 'english'
  | 'hindi'
  | 'assamese'
  | 'shapes'
  | 'science'
  | 'creative';

export type AgeBand = '4-5' | '6-7' | '8';

export interface GameScoreRecord {
  bestScore: number;
  totalQuestions: number;
  plays: number;
  lastPlayedDate: string;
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
