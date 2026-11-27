import React from 'react';
import { Play, Star } from 'lucide-react';
import { CategoryId, GameId, Language, ScoreMap } from '../types/learning';
import { TRANSLATIONS } from '../i18n/translations';
import { GAME_CATEGORIES } from '../utils/gameLogic';
import {
  AlphabetRecognitionGame,
  ColourRecognitionGame,
  GeneralKnowledgeGame,
  MathQuizGame,
  NumberRecognitionGame,
  ShapeIdentificationGame,
} from './games/QuizGames';
import {
  DrawingStudioGame,
  MemoryCardGame,
  WordMatchingGame,
} from './games/ActivityGames';

interface GamesHubProps {
  language: Language;
  activeGame: GameId | null;
  selectedCategory: CategoryId | 'all';
  scores: ScoreMap;
  onSelectCategory: (cat: CategoryId | 'all') => void;
  onLaunchGame: (game: GameId) => void;
  onExitGame: () => void;
  onRecordScore: (gameId: GameId, score: number, total: number) => void;
}

const GAME_CARDS_META: {
  id: GameId;
  emoji: string;
  pastelBg: string;
  borderClass: string;
}[] = [
  { id: 'number-recognition', emoji: '🔢', pastelBg: 'bg-[#FEF3C7]', borderClass: 'border-amber-200' },
  { id: 'math-quiz', emoji: '➕', pastelBg: 'bg-[#E0F2FE]', borderClass: 'border-sky-200' },
  { id: 'alphabet-recognition', emoji: '🔤', pastelBg: 'bg-[#EDE9FE]', borderClass: 'border-violet-200' },
  { id: 'word-matching', emoji: '📖', pastelBg: 'bg-[#FFEDD5]', borderClass: 'border-orange-200' },
  { id: 'memory-cards', emoji: '🦊', pastelBg: 'bg-[#FFE4E6]', borderClass: 'border-rose-200' },
  { id: 'shape-identification', emoji: '🔺', pastelBg: 'bg-[#DCFCE7]', borderClass: 'border-emerald-200' },
  { id: 'colour-recognition', emoji: '🌈', pastelBg: 'bg-[#FEF9C3]', borderClass: 'border-yellow-200' },
  { id: 'general-knowledge', emoji: '🌍', pastelBg: 'bg-[#CCFBF1]', borderClass: 'border-teal-200' },
  { id: 'drawing-studio', emoji: '🎨', pastelBg: 'bg-[#FCE7F3]', borderClass: 'border-pink-200' },
];

const CATEGORY_ORDER: CategoryId[] = [
  'mathematics',
  'english',
  'hindi',
  'assamese',
  'brain-games',
  'general-knowledge',
  'science',
  'drawing',
];

export function GamesHub({
  language,
  activeGame,
  selectedCategory,
  scores,
  onSelectCategory,
  onLaunchGame,
  onExitGame,
  onRecordScore,
}: GamesHubProps) {
  const t = TRANSLATIONS[language];

  // If a game is currently open, render its playable stage
  if (activeGame) {
    const best = scores[activeGame]?.bestScore;
    const initialScript: Language =
      selectedCategory === 'hindi'
        ? 'hi'
        : selectedCategory === 'assamese'
        ? 'as'
        : selectedCategory === 'english'
        ? 'en'
        : language;

    switch (activeGame) {
      case 'number-recognition':
        return (
          <NumberRecognitionGame
            language={language}
            bestScore={best}
            onBack={onExitGame}
            onComplete={onRecordScore}
          />
        );
      case 'math-quiz':
        return (
          <MathQuizGame
            language={language}
            bestScore={best}
            onBack={onExitGame}
            onComplete={onRecordScore}
          />
        );
      case 'alphabet-recognition':
        return (
          <AlphabetRecognitionGame
            language={language}
            initialScript={initialScript}
            bestScore={best}
            onBack={onExitGame}
            onComplete={onRecordScore}
          />
        );
      case 'word-matching':
        return (
          <WordMatchingGame
            language={language}
            bestScore={best}
            onBack={onExitGame}
            onComplete={onRecordScore}
          />
        );
      case 'memory-cards':
        return (
          <MemoryCardGame
            language={language}
            bestScore={best}
            onBack={onExitGame}
            onComplete={onRecordScore}
          />
        );
      case 'shape-identification':
        return (
          <ShapeIdentificationGame
            language={language}
            bestScore={best}
            onBack={onExitGame}
            onComplete={onRecordScore}
          />
        );
      case 'colour-recognition':
        return (
          <ColourRecognitionGame
            language={language}
            bestScore={best}
            onBack={onExitGame}
            onComplete={onRecordScore}
          />
        );
      case 'general-knowledge':
        return (
          <GeneralKnowledgeGame
            language={language}
            bestScore={best}
            onBack={onExitGame}
            onComplete={onRecordScore}
          />
        );
      case 'drawing-studio':
        return <DrawingStudioGame language={language} onBack={onExitGame} />;
    }
  }

  const filteredGames =
    selectedCategory === 'all'
      ? GAME_CARDS_META
      : GAME_CARDS_META.filter((g) => GAME_CATEGORIES[g.id].includes(selectedCategory));

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-amber-800 mb-2">{t.hero.kicker}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          {t.sections.popularGamesTitle}
        </h1>
        <p className="mt-2.5 text-base sm:text-lg text-slate-600">
          {t.sections.popularGamesSubtitle}
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div
        className="mt-8 flex flex-wrap gap-2"
        role="group"
        aria-label={t.sections.subjectsTitle}
      >
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          aria-pressed={selectedCategory === 'all'}
          className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition-colors whitespace-nowrap ${
            selectedCategory === 'all'
              ? 'bg-slate-900 text-white border-slate-900'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
          }`}
        >
          {t.gameUi.allSubjects}
        </button>
        {CATEGORY_ORDER.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => onSelectCategory(cat)}
            aria-pressed={selectedCategory === cat}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold border transition-colors whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
            }`}
          >
            {t.categories[cat].title}
          </button>
        ))}
      </div>

      {/* Games Grid */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredGames.map((card) => {
          const info = t.games[card.id];
          const record = scores[card.id];
          return (
            <article
              key={card.id}
              className="bg-white rounded-3xl border border-slate-200/90 p-6 flex flex-col justify-between hover:border-amber-300 transition-colors shadow-xs"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div
                    className={`w-16 h-16 rounded-2xl ${card.pastelBg} border ${card.borderClass} flex items-center justify-center text-3xl`}
                    aria-hidden="true"
                  >
                    {card.emoji}
                  </div>
                  {record && record.totalQuestions > 0 && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 tabular-nums">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" aria-hidden="true" />
                      {t.gameUi.bestScoreLabel}: {record.bestScore}/{record.totalQuestions}
                    </span>
                  )}
                </div>

                <p className="text-xs font-semibold text-slate-500 mb-1.5">
                  {info.categoryLabel} · {info.ageRange} · {t.gameUi.freeLabel}
                </p>
                <h2 className="font-display text-xl font-extrabold text-slate-900">
                  {info.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{info.shortDesc}</p>
              </div>

              <button
                type="button"
                onClick={() => onLaunchGame(card.id)}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-sm transition-colors"
              >
                <Play className="w-4 h-4 fill-white" aria-hidden="true" />
                <span>{t.gameUi.playNow}</span>
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
