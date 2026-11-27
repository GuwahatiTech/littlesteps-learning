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
  | 'drawing';

export type GameId =
  | 'number-recognition'
  | 'math-quiz'
  | 'alphabet-recognition'
  | 'word-matching'
  | 'memory-cards'
  | 'shape-identification'
  | 'colour-recognition'
  | 'general-knowledge'
  | 'drawing-studio';

export type WorksheetId =
  | 'number-tracing'
  | 'alphabet-tracing'
  | 'counting-objects'
  | 'basic-addition'
  | 'shape-matching'
  | 'vocabulary-practice';

export type AgeBand = '4-5' | '5-6' | '6-8';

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
