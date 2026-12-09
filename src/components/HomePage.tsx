import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Play,
  Printer,
  RotateCcw,
  Star,
} from 'lucide-react';
import {
  CategoryId,
  GameId,
  Language,
  ScoreMap,
  tText,
  WorksheetId,
} from '../types/learning';
import { TRANSLATIONS } from '../i18n/translations';
import { getDailyChallenge, validateEmail } from '../utils/gameLogic';
import {
  CategoryArtwork,
  CountableObjectIcon,
  GeometricShapeSvg,
  HeroMeadowIllustration,
  MamaBearIllustration,
  OwlMascotIllustration,
} from './StorybookIllustrations';
import {
  ACTIVITIES_CATALOG,
  getActivityById,
} from '../data/activitiesCatalog';
import { WORKSHEETS_CATALOG } from '../data/worksheetsCatalog';

interface HomePageProps {
  language: Language;
  scores: ScoreMap;
  dailyCompleted: boolean;
  subscribedEmail: string | null;
  onStartLearning: () => void;
  onSelectCategory: (cat: CategoryId) => void;
  onLaunchGame: (game: GameId) => void;
  onOpenWorksheet: (id: WorksheetId) => void;
  onOpenWorksheetsLibrary: () => void;
  onOpenGamesHub: () => void;
  onOpenParentZone: () => void;
  onDailyComplete: () => void;
  onNewsletterSubscribe: (email: string | null) => void;
}

const CATEGORIES_META: {
  id: CategoryId;
  bgClass: string;
  borderClass: string;
}[] = [
  { id: 'mathematics', bgClass: 'bg-[#FEF6E0]', borderClass: 'border-amber-200/80' },
  { id: 'english', bgClass: 'bg-[#EAF6FF]', borderClass: 'border-sky-200/80' },
  { id: 'hindi', bgClass: 'bg-[#FFF1E6]', borderClass: 'border-orange-200/80' },
  { id: 'assamese', bgClass: 'bg-[#EBFBF2]', borderClass: 'border-emerald-200/80' },
  { id: 'bengali', bgClass: 'bg-[#FFF5E4]', borderClass: 'border-amber-300/80' },
  { id: 'brain-games', bgClass: 'bg-[#F3EEFF]', borderClass: 'border-violet-200/80' },
  { id: 'puzzles', bgClass: 'bg-[#DCFCE7]', borderClass: 'border-emerald-200/80' },
  { id: 'shapes-patterns', bgClass: 'bg-[#FEF9C3]', borderClass: 'border-yellow-200/80' },
  { id: 'drawing', bgClass: 'bg-[#FFF0F5]', borderClass: 'border-pink-200/80' },
  { id: 'science', bgClass: 'bg-[#EAFAF7]', borderClass: 'border-teal-200/80' },
  { id: 'general-knowledge', bgClass: 'bg-[#EBF4FF]', borderClass: 'border-blue-200/80' },
];

const FEATURED_GAMES: GameId[] = [
  'drawing-studio',
  'jigsaw-puzzle',
  'english-alphabet-lab',
  'hindi-varnamala-lab',
  'assamese-bornamala-lab',
  'bengali-bornamala-lab',
  'memory-cards',
  'solar-system',
  'math-quiz',
];

const FEATURED_WORKSHEETS: { id: WorksheetId; emoji: string; pastelBg: string }[] = [
  { id: 'number-tracing', emoji: '✏️', pastelBg: 'bg-[#FEF3C7]' },
  { id: 'counting-objects', emoji: '🍎', pastelBg: 'bg-[#FFE4E6]' },
  { id: 'vocabulary-practice', emoji: '📚', pastelBg: 'bg-[#FFEDD5]' },
];

export function HomePage({
  language,
  scores,
  dailyCompleted,
  subscribedEmail,
  onStartLearning,
  onSelectCategory,
  onLaunchGame,
  onOpenWorksheet,
  onOpenWorksheetsLibrary,
  onOpenGamesHub,
  onOpenParentZone,
  onDailyComplete,
  onNewsletterSubscribe,
}: HomePageProps) {
  const t = TRANSLATIONS[language];
  const playableGamesCount = useMemo(
    () => ACTIVITIES_CATALOG.filter((a) => (a.contentKind ?? 'game') === 'game').length,
    []
  );
  const interactiveActivitiesCount = useMemo(
    () => ACTIVITIES_CATALOG.filter((a) => a.contentKind === 'activity').length,
    []
  );

  // Daily Learning Challenge interactive state
  const todayKey = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const dailyQuestions = useMemo(
    () => getDailyChallenge(todayKey, language),
    [todayKey, language]
  );
  const [dailyStep, setDailyStep] = useState(0);
  const [dailyStatus, setDailyStatus] = useState<'correct' | 'wrong' | null>(null);
  const [dailyDoneLocal, setDailyDoneLocal] = useState(dailyCompleted);

  // Newsletter form state
  const [emailInput, setEmailInput] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);

  const activeDaily = dailyQuestions[dailyStep];

  const handleDailyOption = (option: string) => {
    if (dailyStatus === 'correct') return;
    if (option === activeDaily.correctAnswer) {
      setDailyStatus('correct');
    } else {
      setDailyStatus('wrong');
    }
  };

  const handleDailyNext = () => {
    if (dailyStep + 1 >= dailyQuestions.length) {
      setDailyDoneLocal(true);
      onDailyComplete();
    } else {
      setDailyStep((s) => s + 1);
      setDailyStatus(null);
    }
  };

  const handleDailyReplay = () => {
    setDailyStep(0);
    setDailyStatus(null);
    setDailyDoneLocal(false);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(emailInput)) {
      setEmailError(t.newsletter.invalidError);
      return;
    }
    setEmailError(null);
    onNewsletterSubscribe(emailInput.trim());
    setEmailInput('');
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-b from-[#FFF7E6] via-[#FFFDF8] to-[#FFFDF8] border-b border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-bold text-amber-800 mb-3">{t.hero.kicker}</p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.08]">
              {t.hero.headline}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {t.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onStartLearning}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] active:scale-[0.98] text-white font-display font-bold text-base sm:text-lg shadow-sm transition-all whitespace-nowrap"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenWorksheetsLibrary}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white hover:bg-amber-50 border-2 border-amber-200 text-slate-900 font-display font-bold text-base transition-colors whitespace-nowrap"
              >
                <Printer className="w-4 h-4 text-amber-700" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </button>
            </div>

            {/* Clean unboxed trust metadata */}
            <div className="mt-8 pt-6 border-t border-amber-200/70 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-slate-600">
              <span>{t.hero.metaAges}</span>
              <span aria-hidden="true" className="text-amber-400">
                ·
              </span>
              <span>
                {playableGamesCount}{' '}
                {language === 'hi'
                  ? 'खेल'
                  : language === 'as'
                  ? 'খেল'
                  : language === 'bn'
                  ? 'খেলা'
                  : 'Games'}{' '}
                · {interactiveActivitiesCount}{' '}
                {language === 'hi'
                  ? 'गतिविधियाँ'
                  : language === 'as'
                  ? 'কাৰ্যকলাপ'
                  : language === 'bn'
                  ? 'অ্যাক্টিভিটি'
                  : 'Activities'}{' '}
                · {WORKSHEETS_CATALOG.length}{' '}
                {language === 'hi'
                  ? 'वर्कशीट'
                  : language === 'as'
                  ? 'কৰ্মপত্ৰ'
                  : language === 'bn'
                  ? 'ওয়ার্কশিট'
                  : 'Worksheets'}
              </span>
              <span aria-hidden="true" className="text-amber-400">
                ·
              </span>
              <span>{t.hero.metaLanguages}</span>
              <span aria-hidden="true" className="text-amber-400">
                ·
              </span>
              <span>{t.hero.metaSafety}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full rounded-[2rem] bg-white border border-amber-200/80 p-3 shadow-sm">
              <HeroMeadowIllustration className="w-full h-full rounded-[1.5rem]" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. EXPLORE SUBJECTS (10 Learning Categories) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            {t.sections.subjectsTitle}
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-slate-600">
            {t.sections.subjectsSubtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {CATEGORIES_META.map((cat) => {
            const info = t.categories[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`group text-left rounded-3xl ${cat.bgClass} border ${cat.borderClass} p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94A2B]`}
              >
                <div>
                  <div className="mb-4">
                    <CategoryArtwork category={cat.id} />
                  </div>
                  <p className="text-xs font-semibold text-slate-600 mb-1">{info.ageRange}</p>
                  <h3 className="font-display text-xl font-extrabold text-slate-900">
                    {info.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                    {info.description}
                  </p>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 group-hover:text-[#D94A2B] transition-colors">
                  <span>{info.actionLabel}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. POPULAR LEARNING GAMES */}
      <section className="bg-[#F4F9FF] border-y border-sky-100 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
                {t.sections.popularGamesTitle}
              </h2>
              <p className="mt-2 text-base sm:text-lg text-slate-600">
                {t.sections.popularGamesSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenGamesHub}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 hover:text-[#D94A2B] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.sections.viewAllGames}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED_GAMES.map((gameId) => {
              const card = getActivityById(gameId);
              if (!card) return null;
              const record = scores[gameId];
              return (
                <article
                  key={gameId}
                  className="bg-white rounded-3xl border border-sky-200/70 p-6 flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div
                        className={`w-14 h-14 rounded-2xl ${card.pastelBg} flex items-center justify-center text-3xl`}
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
                    <p className="text-xs font-semibold text-slate-500 mb-1">
                      {tText(card.categoryLabel, language)} · {tText(card.ageRange, language)}
                    </p>
                    <h3 className="font-display text-xl font-extrabold text-slate-900">
                      {tText(card.title, language)}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {tText(card.shortDesc, language)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onLaunchGame(gameId)}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-sm transition-colors"
                  >
                    <Play className="w-4 h-4 fill-white" aria-hidden="true" />
                    <span>{t.gameUi.playNow}</span>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. DAILY LEARNING CHALLENGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="bg-[#FAF5FF] rounded-[2rem] border border-violet-200/80 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            <OwlMascotIllustration className="w-36 h-36 mb-4" />
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {t.sections.dailyChallengeTitle}
            </h2>
            <p className="mt-2 text-base text-slate-600">{t.sections.dailyChallengeSubtitle}</p>
            {!dailyDoneLocal && (
              <p className="mt-4 text-sm font-bold text-violet-900 tabular-nums">
                {t.dailyChallenge.questionProgress} {dailyStep + 1} / {dailyQuestions.length}
              </p>
            )}
          </div>

          <div className="lg:col-span-8 bg-white rounded-3xl border border-violet-200/70 p-6 sm:p-8">
            {dailyDoneLocal ? (
              <div className="text-center py-4 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" aria-hidden="true" />
                <h3 className="font-display text-2xl font-extrabold text-slate-900">
                  {t.dailyChallenge.completedTitle}
                </h3>
                <p className="text-base text-slate-600 max-w-md mx-auto">
                  {t.dailyChallenge.completedBody}
                </p>
                <button
                  type="button"
                  onClick={handleDailyReplay}
                  className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>{t.dailyChallenge.replayChallenge}</span>
                </button>
              </div>
            ) : (
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                  {activeDaily.prompt}
                </h3>

                {/* Visual Stimulus */}
                <div className="my-5 p-5 rounded-2xl bg-[#FFFDF8] border border-amber-100 flex flex-wrap items-center justify-center gap-3 min-h-[104px]">
                  {activeDaily.visualType === 'count' &&
                    Array.from({ length: Number(activeDaily.visualValue) }).map((_, idx) => (
                      <CountableObjectIcon key={idx} type="star" size={40} />
                    ))}
                  {activeDaily.visualType === 'shape' && (
                    <GeometricShapeSvg
                      shape={
                        activeDaily.visualValue as
                          | 'circle'
                          | 'square'
                          | 'triangle'
                          | 'star'
                          | 'rectangle'
                          | 'heart'
                      }
                      color="#8B5CF6"
                      size={88}
                    />
                  )}
                  {activeDaily.visualType === 'animal' && (
                    <span className="text-6xl leading-none" aria-hidden="true">
                      {activeDaily.visualValue}
                    </span>
                  )}
                </div>

                {/* Options */}
                <div className="grid grid-cols-2 gap-3">
                  {activeDaily.options.map((opt) => {
                    const isSolved =
                      dailyStatus === 'correct' && opt === activeDaily.correctAnswer;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleDailyOption(opt)}
                        className={`min-h-[54px] px-4 py-3 rounded-2xl border-2 font-display text-lg font-bold transition-all ${
                          isSolved
                            ? 'bg-emerald-600 text-white border-emerald-700'
                            : 'bg-white text-slate-900 border-slate-200 hover:border-violet-400 hover:bg-violet-50'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {dailyStatus && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`mt-5 p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${
                      dailyStatus === 'correct'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-amber-50 border-amber-200 text-amber-950'
                    }`}
                  >
                    <div>
                      <p className="font-bold text-sm">
                        {dailyStatus === 'correct'
                          ? t.dailyChallenge.correctBadge
                          : t.dailyChallenge.gentleRetry}
                      </p>
                      {dailyStatus === 'correct' && (
                        <p className="text-xs mt-0.5 opacity-90">{activeDaily.funFact}</p>
                      )}
                    </div>
                    {dailyStatus === 'correct' && (
                      <button
                        type="button"
                        onClick={handleDailyNext}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold"
                      >
                        <span>{t.dailyChallenge.nextStep}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. FEATURED WORKSHEETS */}
      <section className="bg-[#FFF8EB] border-y border-amber-100 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
                {t.sections.worksheetsTitle}
              </h2>
              <p className="mt-2 text-base sm:text-lg text-slate-600">
                {t.sections.worksheetsSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenWorksheetsLibrary}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 hover:text-[#D94A2B] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{t.sections.viewAllWorksheets}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURED_WORKSHEETS.map((item) => {
              const sheet = WORKSHEETS_CATALOG.find((w) => w.id === item.id);
              if (!sheet) return null;
              return (
                <article
                  key={item.id}
                  className="bg-white rounded-3xl border border-amber-200/80 p-6 flex flex-col justify-between shadow-xs"
                >
                  <div>
                    <div
                      className={`w-14 h-14 rounded-2xl ${item.pastelBg} flex items-center justify-center text-3xl mb-4`}
                      aria-hidden="true"
                    >
                      {item.emoji}
                    </div>
                    <p className="text-xs font-semibold text-slate-500 mb-1">
                      {tText(sheet.subject, language)} · {tText(sheet.ageRange, language)}
                    </p>
                    <h3 className="font-display text-xl font-extrabold text-slate-900">
                      {tText(sheet.title, language)}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {tText(sheet.description, language)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenWorksheet(item.id)}
                    className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors"
                  >
                    <Printer className="w-4 h-4" aria-hidden="true" />
                    <span>{t.worksheetUi.previewAndPrint}</span>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. WHY PARENTS CHOOSE US */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            {t.sections.whyParentsTitle}
          </h2>
          <p className="mt-2.5 text-base sm:text-lg text-slate-600">
            {t.sections.whyParentsSubtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.whyParents.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="bg-white rounded-3xl border border-slate-200/90 p-6"
            >
              <p className="font-display text-sm font-extrabold text-[#D94A2B] mb-2 tabular-nums">
                0{idx + 1}.
              </p>
              <h3 className="font-display text-lg font-extrabold text-slate-900">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. PARENT ZONE PREVIEW */}
      <section className="bg-[#F3FBF7] border-y border-emerald-100 py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5">
            <div className="h-full rounded-3xl bg-white border border-emerald-200/80 p-3">
              <MamaBearIllustration className="w-full h-full rounded-2xl" />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
              {t.sections.parentZonePreviewTitle}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
              {t.sections.parentZonePreviewSubtitle}
            </p>
            <ul className="mt-6 space-y-3">
              {t.parentZone.safetyPoints.slice(0, 3).map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-sm sm:text-base">{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <button
                type="button"
                onClick={onOpenParentZone}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm sm:text-base transition-colors"
              >
                <span>{t.sections.visitParentZone}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. NEWSLETTER SUBSCRIPTION SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="bg-[#FFF9EC] rounded-[2rem] border border-amber-200 p-7 sm:p-10 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            {t.sections.newsletterTitle}
          </h2>
          <p className="mt-2.5 text-base text-slate-600 max-w-xl mx-auto">
            {t.sections.newsletterSubtitle}
          </p>

          {subscribedEmail ? (
            <div className="mt-6 bg-white rounded-2xl border border-emerald-200 p-5 max-w-lg mx-auto" role="status">
              <div className="flex items-center justify-center gap-2 text-emerald-800 font-bold text-base">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                <span>{t.newsletter.successTitle}</span>
              </div>
              <p className="mt-1.5 text-sm text-slate-600">{t.newsletter.successBody}</p>
              <p className="mt-2 text-xs font-semibold text-slate-500">{subscribedEmail}</p>
              <button
                type="button"
                onClick={() => onNewsletterSubscribe(null)}
                className="mt-3 text-xs font-bold text-[#D94A2B] hover:underline"
              >
                {t.newsletter.resetButton}
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="mt-7 max-w-lg mx-auto"
              noValidate
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  {t.newsletter.emailLabel}
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  placeholder={t.newsletter.emailPlaceholder}
                  className="flex-1 rounded-2xl border border-amber-300 bg-white px-4 py-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-[#D94A2B] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-base transition-colors whitespace-nowrap shrink-0"
                >
                  {t.newsletter.submitButton}
                </button>
              </div>
              {emailError && (
                <p
                  role="alert"
                  className="mt-3 text-sm font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2 text-left"
                >
                  {emailError}
                </p>
              )}
              <p className="mt-3 text-xs text-slate-500">{t.newsletter.privacyNote}</p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
