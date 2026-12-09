import React, { useState } from 'react';
import { Award, Play, Search, Sparkles, Star, X } from 'lucide-react';
import {
  ActivityContentKind,
  AgeBand,
  CategoryId,
  GameId,
  Language,
  LearningCentreId,
  NewActivityId,
  NewGameId,
  ScoreMap,
  tText,
} from '../types/learning';
import { TRANSLATIONS } from '../i18n/translations';
import {
  ACTIVITIES_CATALOG,
  filterActivities,
  getNextPlayableGame,
  LEARNING_CENTRES,
} from '../data/activitiesCatalog';
import {
  BADGE_DEFINITIONS,
  calculateStarsForRound,
  getTotalStars,
  getUnlockedBadges,
} from '../utils/rewardsLogic';
import {
  AlphabetRecognitionGame,
  ColourRecognitionGame,
  GeneralKnowledgeGame,
  MathQuizGame,
  NumberRecognitionGame,
  ShapeIdentificationGame,
} from './games/QuizGames';
import { WordMatchingGame } from './games/ActivityGames';
import {
  ColouringBookGame,
  ConnectTheDotsGame,
  TracingStudioGame,
  UpgradedDrawingStudioGame,
} from './games/DrawingStudioSuite';
import {
  ColourSequenceGame,
  MissingObjectGame,
  OddOneOutGame,
  PatternTrainGame,
  PictureMatchGame,
  SequenceRecallGame,
  ShadowMatchGame,
  SpotTheDifferenceGame,
  UpgradedMemoryCardsGame,
  VisualRecallGame,
} from './games/MemoryBrainSuite';
import {
  JigsawPuzzleGame,
  LogicPuzzlesGame,
  MiniSudokuGame,
  PathMazeGame,
  PictureOrderingGame,
  ShapeArrangementGame,
} from './games/PuzzleCentreSuite';
import {
  BeforeAfterGame,
  ClockAndGroupsGame,
  CompareNumbersGame,
  CountingExplorerGame,
  MissingNumberGame,
  NumberOrderingGame,
  ReverseCountingGame,
  SkipCountingGame,
} from './games/NumberCentreSuite';
import {
  AlphabetSequencingGame,
  AssameseBornamalaLabGame,
  BengaliBornamalaLabGame,
  EnglishAlphabetLabGame,
  HindiVarnamalaLabGame,
  MatraSwaracihnaQuizGame,
  MissingLettersGame,
  PhonicsSpellingGame,
  SentenceBuilderGame,
} from './games/LanguageLabsSuite';
import {
  BodyFiveSensesGame,
  FoodNutritionGame,
  FruitsVegNatureGame,
  HelpersSafetyHabitsGame,
  LivingPlantsHabitatsGame,
  SeasonsWeatherGame,
  SizesDirectionsGame,
  SolarSystemExplorerGame,
  TransportExplorerGame,
} from './games/VisualScienceSuite';
import {
  AdaptiveFractionsMoneyGame,
  AdaptiveMentalMathGame,
  AdaptiveReadingGrammarGame,
  AdaptiveScienceLogicGame,
} from './games/AdaptiveGamesSuite';
import { NewGameRouter } from './games/NewGamesSuite';
import { Batch1GameRouter } from './games/Batch1GamesSuite';
import { Batch2GameRouter } from './games/Batch2GamesSuite';
import { Batch3GameRouter } from './games/Batch3GamesSuite';
import { NewActivityRouter } from './games/NewActivitiesSuite';
import { FunActivity50Router } from './games/FunActivities50Suite';
import { GameNavigationProvider } from './games/GameArena';
import { NEW_GAMES_CATALOG } from '../data/newGamesBank';
import { isBatch1GameId } from '../data/batch1GamesBank';
import { isBatch2GameId } from '../data/batch2GamesBank';
import { isBatch3GameId } from '../data/batch3GamesBank';
import { NEW_ACTIVITIES_CATALOG } from '../data/newActivitiesBank';
import { isFunActivity50Id } from '../data/funActivities50Bank';

const NEW_GAME_ID_SET = new Set<string>(NEW_GAMES_CATALOG.map((g) => g.id));
const NEW_ACTIVITY_ID_SET = new Set<string>(NEW_ACTIVITIES_CATALOG.map((a) => a.id));

function isNewGameId(id: GameId): id is NewGameId {
  return NEW_GAME_ID_SET.has(id);
}

function isNewActivityId(id: GameId): id is NewActivityId {
  return NEW_ACTIVITY_ID_SET.has(id);
}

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

const CATEGORY_ORDER: CategoryId[] = [
  'mathematics',
  'english',
  'hindi',
  'assamese',
  'bengali',
  'brain-games',
  'puzzles',
  'shapes-patterns',
  'drawing',
  'science',
  'general-knowledge',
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
  const [selectedCentre, setSelectedCentre] = useState<LearningCentreId | 'all'>('all');
  const [selectedAge, setSelectedAge] = useState<AgeBand | 'all'>('all');
  const [adaptiveOnly, setAdaptiveOnly] = useState(false);
  const [contentKind, setContentKind] = useState<ActivityContentKind | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredActivities = filterActivities({
    centre: selectedCentre,
    category: selectedCategory,
    age: selectedAge,
    adaptiveOnly,
    contentKind,
    searchQuery,
  });

  // If a game is currently open, render its playable stage
  if (activeGame) {
    const best = scores[activeGame]?.bestScore;
    const finish = (score: number, total: number) => onRecordScore(activeGame, score, total);
    const commonProps = {
      language,
      bestScore: best,
      onBack: onExitGame,
      onFinish: finish,
    };

    const nextGame = getNextPlayableGame(activeGame, filteredActivities);
    const wrapStage = (node: React.ReactNode) => (
      <GameNavigationProvider
        key={activeGame}
        onNextGame={nextGame ? () => onLaunchGame(nextGame.id) : undefined}
        nextGameTitle={nextGame ? tText(nextGame.title, language) : undefined}
      >
        {node}
      </GameNavigationProvider>
    );

    if (isNewGameId(activeGame)) {
      return wrapStage(<NewGameRouter key={activeGame} gameId={activeGame} {...commonProps} />);
    }

    if (isBatch1GameId(activeGame)) {
      return wrapStage(<Batch1GameRouter key={activeGame} gameId={activeGame} {...commonProps} />);
    }

    if (isBatch2GameId(activeGame)) {
      return wrapStage(<Batch2GameRouter key={activeGame} gameId={activeGame} {...commonProps} />);
    }

    if (isBatch3GameId(activeGame)) {
      return wrapStage(<Batch3GameRouter key={activeGame} gameId={activeGame} {...commonProps} />);
    }

    if (isNewActivityId(activeGame)) {
      return wrapStage(<NewActivityRouter key={activeGame} activityId={activeGame} {...commonProps} />);
    }

    if (isFunActivity50Id(activeGame)) {
      return wrapStage(<FunActivity50Router key={activeGame} gameId={activeGame} {...commonProps} />);
    }

    const initialScript: Language =
      selectedCategory === 'hindi'
        ? 'hi'
        : selectedCategory === 'assamese'
        ? 'as'
        : selectedCategory === 'bengali'
        ? 'bn'
        : selectedCategory === 'english'
        ? 'en'
        : language;

    const renderCoreGame = (): React.ReactNode => {
      switch (activeGame) {
      // Preserved Core 9 Games (Drawing Studio & Memory Cards upgraded in place)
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
        return <UpgradedMemoryCardsGame {...commonProps} />;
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
        return (
          <UpgradedDrawingStudioGame
            language={language}
            onBack={onExitGame}
            onComplete={onRecordScore}
          />
        );

      // Drawing Studio Centre (3 new)
      case 'colouring-book':
        return (
          <ColouringBookGame
            language={language}
            onBack={onExitGame}
            onComplete={onRecordScore}
          />
        );
      case 'connect-the-dots':
        return (
          <ConnectTheDotsGame
            language={language}
            bestScore={best}
            onBack={onExitGame}
            onComplete={onRecordScore}
          />
        );
      case 'tracing-studio':
        return (
          <TracingStudioGame
            language={language}
            onBack={onExitGame}
            onComplete={onRecordScore}
          />
        );

      // Memory & Brain Centre (9 new)
      case 'picture-match':
        return <PictureMatchGame {...commonProps} />;
      case 'sequence-recall':
        return <SequenceRecallGame {...commonProps} />;
      case 'colour-sequence':
        return <ColourSequenceGame {...commonProps} />;
      case 'missing-object':
        return <MissingObjectGame {...commonProps} />;
      case 'spot-difference':
        return <SpotTheDifferenceGame {...commonProps} />;
      case 'odd-one-out':
        return <OddOneOutGame {...commonProps} />;
      case 'shadow-match':
        return <ShadowMatchGame {...commonProps} />;
      case 'pattern-train':
        return <PatternTrainGame {...commonProps} />;
      case 'visual-recall':
        return <VisualRecallGame {...commonProps} />;

      // Puzzle Centre (6 new)
      case 'jigsaw-puzzle':
        return <JigsawPuzzleGame {...commonProps} />;
      case 'picture-ordering':
        return <PictureOrderingGame {...commonProps} />;
      case 'path-maze':
        return <PathMazeGame {...commonProps} />;
      case 'shape-arrangement':
        return <ShapeArrangementGame {...commonProps} />;
      case 'mini-sudoku':
        return <MiniSudokuGame {...commonProps} />;
      case 'logic-puzzles':
        return <LogicPuzzlesGame {...commonProps} />;

      // Number Learning Centre (8 new)
      case 'counting-explorer':
        return <CountingExplorerGame {...commonProps} />;
      case 'reverse-counting':
        return <ReverseCountingGame {...commonProps} />;
      case 'missing-number':
        return <MissingNumberGame {...commonProps} />;
      case 'number-ordering':
        return <NumberOrderingGame {...commonProps} />;
      case 'before-after':
        return <BeforeAfterGame {...commonProps} />;
      case 'compare-numbers':
        return <CompareNumbersGame {...commonProps} />;
      case 'skip-counting':
        return <SkipCountingGame {...commonProps} />;
      case 'clock-and-groups':
        return <ClockAndGroupsGame {...commonProps} />;

      // Complete Language Labs (8 new)
      case 'english-alphabet-lab':
        return <EnglishAlphabetLabGame {...commonProps} />;
      case 'hindi-varnamala-lab':
        return <HindiVarnamalaLabGame {...commonProps} />;
      case 'assamese-bornamala-lab':
        return <AssameseBornamalaLabGame {...commonProps} />;
      case 'bengali-bornamala-lab':
        return <BengaliBornamalaLabGame {...commonProps} />;
      case 'missing-letters':
        return <MissingLettersGame {...commonProps} />;
      case 'alphabet-sequencing':
        return <AlphabetSequencingGame {...commonProps} />;
      case 'phonics-spelling':
        return <PhonicsSpellingGame {...commonProps} />;
      case 'sentence-builder':
        return <SentenceBuilderGame {...commonProps} />;
      case 'matra-swaracihna-quiz':
        return <MatraSwaracihnaQuizGame {...commonProps} />;

      // Visual Learning & Science/GK Centres (9 new)
      case 'sizes-directions':
        return <SizesDirectionsGame {...commonProps} />;
      case 'fruits-veg-nature':
        return <FruitsVegNatureGame {...commonProps} />;
      case 'transport-explorer':
        return <TransportExplorerGame {...commonProps} />;
      case 'body-five-senses':
        return <BodyFiveSensesGame {...commonProps} />;
      case 'seasons-weather':
        return <SeasonsWeatherGame {...commonProps} />;
      case 'solar-system':
        return <SolarSystemExplorerGame {...commonProps} />;
      case 'living-plants-habitats':
        return <LivingPlantsHabitatsGame {...commonProps} />;
      case 'food-nutrition':
        return <FoodNutritionGame {...commonProps} />;
      case 'helpers-safety-habits':
        return <HelpersSafetyHabitsGame {...commonProps} />;

      // Adaptive Learning Games for Ages 6–8 (4 new)
      case 'adaptive-mental-math':
        return (
          <AdaptiveMentalMathGame
            language={language}
            bestScore={best}
            onBack={onExitGame}
            onComplete={finish}
          />
        );
      case 'adaptive-reading-grammar':
        return (
          <AdaptiveReadingGrammarGame
            language={language}
            bestScore={best}
            onBack={onExitGame}
            onComplete={finish}
          />
        );
      case 'adaptive-fractions-money':
        return (
          <AdaptiveFractionsMoneyGame
            language={language}
            bestScore={best}
            onBack={onExitGame}
            onComplete={finish}
          />
        );
      case 'adaptive-science-logic':
        return (
          <AdaptiveScienceLogicGame
            language={language}
            bestScore={best}
            onBack={onExitGame}
            onComplete={finish}
          />
        );
      }
    };

    return wrapStage(renderCoreGame());
  }

  const totalStars = getTotalStars(scores);
  const unlockedBadges = getUnlockedBadges(scores);
  const totalGamesCount = ACTIVITIES_CATALOG.filter((a) => (a.contentKind ?? 'game') === 'game').length;
  const totalActivitiesCount = ACTIVITIES_CATALOG.filter((a) => a.contentKind === 'activity').length;

  const handleSelectCentre = (centreId: LearningCentreId | 'all') => {
    setSelectedCentre(centreId);
    if (centreId !== 'all') {
      onSelectCategory('all');
    }
  };

  const handleSelectCategory = (cat: CategoryId | 'all') => {
    onSelectCategory(cat);
    if (cat !== 'all') {
      setSelectedCentre('all');
    }
  };

  const ageLabels: { id: AgeBand | 'all'; label: string }[] = [
    {
      id: 'all',
      label:
        language === 'hi'
          ? 'सभी आयु (4–8)'
          : language === 'as'
          ? 'সকলো বয়স (৪–৮)'
          : language === 'bn'
          ? 'সব বয়স (৪–৮)'
          : 'All Ages (4–8)',
    },
    {
      id: '4-5',
      label:
        language === 'hi'
          ? '4–5 वर्ष'
          : language === 'as'
          ? '৪–৫ বছৰ'
          : language === 'bn'
          ? '৪–৫ বছর'
          : 'Ages 4–5',
    },
    {
      id: '6-7',
      label:
        language === 'hi'
          ? '6–7 वर्ष'
          : language === 'as'
          ? '৬–৭ বছৰ'
          : language === 'bn'
          ? '৬–৭ বছর'
          : 'Ages 6–7',
    },
    {
      id: '8',
      label:
        language === 'hi'
          ? '8 वर्ष'
          : language === 'as'
          ? '৮ বছৰ'
          : language === 'bn'
          ? '৮ বছর'
          : 'Age 8',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Header + Local Stars & Badges Ribbon */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-amber-800 mb-2">
            {t.hero.kicker} · {totalGamesCount}{' '}
            {language === 'hi'
              ? 'खेल'
              : language === 'as'
              ? 'খেল'
              : language === 'bn'
              ? 'খেলা'
              : 'Games'}{' '}
            · {totalActivitiesCount}{' '}
            {language === 'hi'
              ? 'गतिविधियाँ'
              : language === 'as'
              ? 'কাৰ্যকলাপ'
              : language === 'bn'
              ? 'অ্যাক্টিভিটি'
              : 'Activities'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            {t.sections.popularGamesTitle}
          </h1>
          <p className="mt-2.5 text-base sm:text-lg text-slate-600">
            {t.sections.popularGamesSubtitle}
          </p>
        </div>

        {/* Local Progress & Badges Summary */}
        <div className="rounded-3xl bg-[#FFF9EC] border border-amber-200 p-4 sm:p-5 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2.5 pr-4 border-r border-amber-200">
            <div className="w-11 h-11 rounded-2xl bg-amber-100 flex items-center justify-center">
              <Star className="w-6 h-6 fill-amber-400 text-amber-500" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-bold text-amber-900">
                {language === 'hi'
                  ? 'मेरे सितारे'
                  : language === 'as'
                  ? 'মোৰ তৰা'
                  : language === 'bn'
                  ? 'আমার তারা'
                  : 'My Stars'}
              </p>
              <p className="font-display text-2xl font-extrabold text-slate-900 tabular-nums leading-tight">
                {totalStars}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-slate-600 flex items-center gap-1 mb-1.5">
              <Award className="w-3.5 h-3.5 text-[#D94A2B]" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? `बैज (${unlockedBadges.length}/${BADGE_DEFINITIONS.length})`
                  : language === 'as'
                  ? `বেজ (${unlockedBadges.length}/${BADGE_DEFINITIONS.length})`
                  : language === 'bn'
                  ? `ব্যাজ (${unlockedBadges.length}/${BADGE_DEFINITIONS.length})`
                  : `Badges (${unlockedBadges.length}/${BADGE_DEFINITIONS.length})`}
              </span>
            </p>
            <div className="flex items-center gap-1.5">
              {BADGE_DEFINITIONS.map((b) => {
                const earned = unlockedBadges.includes(b.id);
                return (
                  <span
                    key={b.id}
                    title={`${tText(b.title, language)} — ${tText(b.description, language)}`}
                    className={`w-8 h-8 rounded-xl border flex items-center justify-center text-base transition-all ${
                      earned
                        ? `${b.pastelBg} ${b.borderClass} scale-100`
                        : 'bg-white/60 border-slate-200 opacity-40 grayscale'
                    }`}
                  >
                    {b.emoji}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 7 Learning Centres Selector Strip */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-lg font-extrabold text-slate-900">
            {language === 'hi'
              ? '7 लर्निंग सेंटर चुनें'
              : language === 'as'
              ? '৭টা শিক্ষণ কেন্দ্ৰ বাছক'
              : language === 'bn'
              ? '৭টি শেখার কেন্দ্র ঘুরে দেখুন'
              : 'Explore All 7 Learning Centres'}
          </h2>
          {selectedCentre !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedCentre('all')}
              className="text-xs font-bold text-[#D94A2B] hover:underline"
            >
              {language === 'hi'
                ? 'सभी सेंटर दिखाएँ'
                : language === 'as'
                ? 'সকলো কেন্দ্ৰ চাওক'
                : language === 'bn'
                ? 'সব কেন্দ্র দেখুন'
                : 'Show All Centres'}
            </button>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {LEARNING_CENTRES.map((centre) => {
            const active = selectedCentre === centre.id;
            const count = ACTIVITIES_CATALOG.filter((a) => a.centre === centre.id).length;
            return (
              <button
                key={centre.id}
                type="button"
                onClick={() => handleSelectCentre(active ? 'all' : centre.id)}
                aria-pressed={active}
                className={`text-left rounded-2xl border-2 p-3.5 transition-all ${
                  active
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                    : `${centre.pastelBg} ${centre.borderClass} text-slate-900 hover:border-[#D94A2B]`
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl" aria-hidden="true">
                    {centre.emoji}
                  </span>
                  <span
                    className={`text-[11px] font-extrabold px-2 py-0.5 rounded-lg ${
                      active ? 'bg-white/15 text-amber-200' : 'bg-white/80 text-slate-700'
                    }`}
                  >
                    {count}
                  </span>
                </div>
                <p className="font-display text-sm font-extrabold leading-snug">
                  {tText(centre.title, language)}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* 10 Category Filter Buttons */}
      <div
        className="mt-6 flex flex-wrap gap-2"
        role="group"
        aria-label={t.sections.subjectsTitle}
      >
        <button
          type="button"
          onClick={() => {
            handleSelectCategory('all');
            setSelectedCentre('all');
          }}
          aria-pressed={selectedCategory === 'all' && selectedCentre === 'all'}
          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors whitespace-nowrap ${
            selectedCategory === 'all' && selectedCentre === 'all'
              ? 'bg-slate-900 text-white border-slate-900'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
          }`}
        >
          {t.gameUi.allSubjects} ({ACTIVITIES_CATALOG.length})
        </button>
        {CATEGORY_ORDER.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => handleSelectCategory(cat)}
            aria-pressed={selectedCategory === cat}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
            }`}
          >
            {t.categories[cat].title}
          </button>
        ))}
      </div>

      {/* Content Type Toggle (All / Games / Activities) + Live Search Bar */}
      <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center gap-2" role="group" aria-label="Games and Activities filter">
          {(
            [
              {
                id: 'all' as const,
                label:
                  language === 'hi'
                    ? `सभी (${ACTIVITIES_CATALOG.length})`
                    : language === 'as'
                    ? `সকলো (${ACTIVITIES_CATALOG.length})`
                    : language === 'bn'
                    ? `সব (${ACTIVITIES_CATALOG.length})`
                    : `All (${ACTIVITIES_CATALOG.length})`,
              },
              {
                id: 'game' as const,
                label:
                  language === 'hi'
                    ? `खेल (${totalGamesCount})`
                    : language === 'as'
                    ? `খেল (${totalGamesCount})`
                    : language === 'bn'
                    ? `খেলা (${totalGamesCount})`
                    : `Games (${totalGamesCount})`,
              },
              {
                id: 'activity' as const,
                label:
                  language === 'hi'
                    ? `गतिविधियाँ (${totalActivitiesCount})`
                    : language === 'as'
                    ? `কাৰ্যকলাপ (${totalActivitiesCount})`
                    : language === 'bn'
                    ? `অ্যাক্টিভিটি (${totalActivitiesCount})`
                    : `Activities (${totalActivitiesCount})`,
              },
            ]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setContentKind(tab.id)}
              aria-pressed={contentKind === tab.id}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold border transition-colors ${
                contentKind === tab.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-80">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              language === 'hi'
                ? 'खेल या गतिविधि खोजें (जैसे: रंग, योग, पहेली)...'
                : language === 'as'
                ? 'খেল বা কাৰ্যকলাপ বিচাৰক (যেনে: ৰং, সাঁথৰ)...'
                : language === 'bn'
                ? `${ACTIVITIES_CATALOG.length}টি খেলা ও অ্যাক্টিভিটি খুঁজুন (যেমন: বাংলা, ধাঁধা)...`
                : `Search ${ACTIVITIES_CATALOG.length} games & activities...`
            }
            aria-label="Search games and activities"
            className="w-full pl-10 pr-9 py-2 rounded-xl bg-white border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#D94A2B]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-slate-400 hover:text-slate-700"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Age & Adaptive Filter Row */}
      <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Age group filters">
        {ageLabels.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => setSelectedAge(a.id)}
            aria-pressed={selectedAge === a.id}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
              selectedAge === a.id
                ? 'bg-[#D94A2B] text-white border-[#D94A2B]'
                : 'bg-[#FFF9EC] text-amber-950 border-amber-200 hover:bg-amber-100'
            }`}
          >
            {a.label}
          </button>
        ))}

        <button
          type="button"
          onClick={() => {
            const next = !adaptiveOnly;
            setAdaptiveOnly(next);
            if (next) {
              setSelectedCentre('all');
              onSelectCategory('all');
              setSelectedAge('all');
              setContentKind('all');
            }
          }}
          aria-pressed={adaptiveOnly}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
            adaptiveOnly
              ? 'bg-violet-700 text-white border-violet-700 shadow-xs'
              : 'bg-violet-50 text-violet-900 border-violet-200 hover:bg-violet-100'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {language === 'hi'
              ? 'एडेप्टिव 6–8 (4)'
              : language === 'as'
              ? 'এডাপ্টিভ ৬–৮ (৪)'
              : language === 'bn'
              ? 'অ্যাডাপ্টিভ ৬–৮ (৪)'
              : 'Adaptive 6–8 (4)'}
          </span>
        </button>

        <span className="ml-auto text-xs font-bold text-slate-500">
          {filteredActivities.length} / {ACTIVITIES_CATALOG.length}
        </span>
      </div>

      {/* Activities Grid (All 106 Games & Activities) */}
      <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredActivities.map((card) => {
          const record = scores[card.id];
          const stars = record
            ? record.bestStars ?? calculateStarsForRound(record.bestScore, record.totalQuestions)
            : 0;

          return (
            <article
              key={card.id}
              className="bg-white rounded-3xl border border-slate-200/90 p-6 flex flex-col justify-between hover:border-amber-300 transition-colors shadow-xs"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div
                    className={`w-14 h-14 rounded-2xl ${card.pastelBg} border ${card.borderClass} flex items-center justify-center text-3xl`}
                    aria-hidden="true"
                  >
                    {card.emoji}
                  </div>
                  {record && record.plays > 0 && (
                    <div className="flex flex-col items-end gap-0.5">
                      <span className="inline-flex items-center gap-0.5" aria-label={`${stars} stars`}>
                        {[1, 2, 3].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${
                              s <= stars
                                ? 'fill-amber-400 text-amber-500'
                                : 'fill-slate-100 text-slate-300'
                            }`}
                            aria-hidden="true"
                          />
                        ))}
                      </span>
                      {record.totalQuestions > 0 && (
                        <span className="text-[11px] font-bold text-amber-800 tabular-nums">
                          {t.gameUi.bestScoreLabel}: {record.bestScore}/{record.totalQuestions}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                  <p className="text-xs font-semibold text-slate-500">
                    {tText(card.categoryLabel, language)} · {tText(card.ageRange, language)} · {t.gameUi.freeLabel}
                  </p>
                  {card.isAdaptive && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-violet-50 border border-violet-200 text-[11px] font-extrabold text-violet-800">
                      <Sparkles className="w-3 h-3" aria-hidden="true" />
                      {language === 'hi'
                        ? 'एडेप्टिव'
                        : language === 'as'
                        ? 'এডাপ্টিভ'
                        : language === 'bn'
                        ? 'অ্যাডাপ্টিভ'
                        : 'Adaptive'}
                    </span>
                  )}
                  {card.contentKind === 'activity' && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] font-extrabold text-emerald-800">
                      {language === 'hi'
                        ? 'गतिविधि'
                        : language === 'as'
                        ? 'কাৰ্যকলাপ'
                        : language === 'bn'
                        ? 'অ্যাক্টিভিটি'
                        : 'Activity'}
                    </span>
                  )}
                </div>
                <h2 className="font-display text-xl font-extrabold text-slate-900">
                  {tText(card.title, language)}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {tText(card.shortDesc, language)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onLaunchGame(card.id)}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-sm transition-colors"
              >
                <Play className="w-4 h-4 fill-white" aria-hidden="true" />
                <span>
                  {card.contentKind === 'activity'
                    ? language === 'hi'
                      ? 'गतिविधि शुरू करें'
                      : language === 'as'
                      ? 'কাৰ্যকলাপ আৰম্ভ কৰক'
                      : language === 'bn'
                      ? 'অ্যাক্টিভিটি শুরু করো'
                      : 'Start Activity'
                    : t.gameUi.playNow}
                </span>
              </button>
            </article>
          );
        })}
      </div>

      {filteredActivities.length === 0 && (
        <div className="mt-8 rounded-3xl bg-[#FFF9EC] border border-amber-200 p-8 text-center">
          <p className="font-display text-xl font-extrabold text-slate-900">
            {language === 'hi'
              ? 'इस खोज से कोई खेल या गतिविधि नहीं मिली।'
              : language === 'as'
              ? 'এই অনুসন্ধানত কোনো খেল বা কাৰ্যকলাপ পোৱা নগ’ল।'
              : language === 'bn'
              ? 'এই খোঁজে কোনো খেলা বা অ্যাক্টিভিটি পাওয়া যায়নি।'
              : 'No matching games or activities found.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCentre('all');
              onSelectCategory('all');
              setSelectedAge('all');
              setAdaptiveOnly(false);
              setContentKind('all');
              setSearchQuery('');
            }}
            className="mt-4 px-5 py-2.5 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-sm"
          >
            {language === 'hi'
              ? `सभी ${ACTIVITIES_CATALOG.length} दिखाएँ`
              : language === 'as'
              ? `সকলো ${ACTIVITIES_CATALOG.length} চাওক`
              : language === 'bn'
              ? `সব ${ACTIVITIES_CATALOG.length}টি দেখুন`
              : `Show All ${ACTIVITIES_CATALOG.length}`}
          </button>
        </div>
      )}
    </section>
  );
}
