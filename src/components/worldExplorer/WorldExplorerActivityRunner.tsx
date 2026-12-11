import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Home,
  RotateCcw,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Language } from '../../types/learning';
import {
  pickWorldText,
  WorldActivityType,
  WorldAgeLevel,
  WorldCategoryId,
  WorldLanguageText,
} from '../../types/worldExplorer';
import { getCategoryMeta, WORLD_ACTIVITY_LIST } from '../../data/worldExplorer';
import {
  buildFindPictureRounds,
  buildFlashcards,
  buildListenIdentifyRounds,
  buildMatchWordRounds,
  buildMemoryDeck,
  buildOddOneOutRounds,
  buildPicturePuzzle,
  buildQuizRounds,
  buildRevisionTest,
  buildSortingRound,
  MultipleChoiceRound,
} from '../../utils/worldExplorerActivities';
import {
  getAudioPlaybackCapability,
  playCelebrationChime,
  playGentleTone,
  speakText,
} from '../../utils/speechAndAudio';
import { WorldItemPicture } from './WorldItemArtwork';

interface WorldExplorerActivityRunnerProps {
  categoryId: WorldCategoryId;
  activityType: WorldActivityType;
  ageLevel: WorldAgeLevel;
  language: Language;
  onBack: () => void;
  onGoHome: () => void;
  onNextActivity: () => void;
  onComplete: (starsEarned: number) => void;
}

const UI_TEXT: Record<string, WorldLanguageText> = {
  backToCategory: { en: 'Back', hi: 'वापस', as: 'পিছলৈ', bn: 'ফিরে যাও' },
  home: { en: 'Home', hi: 'होम', as: 'হোম', bn: 'হোম' },
  nextActivity: { en: 'Next Activity', hi: 'अगली गतिविधि', as: 'পৰৱৰ্তী কাৰ্যকলাপ', bn: 'পরের অ্যাক্টিভিটি' },
  playAgain: { en: 'Play Again', hi: 'फिर खेलें', as: 'পুনৰ খেলক', bn: 'আবার খেলো' },
  listen: { en: 'Listen', hi: 'सुनें', as: 'শুনক', bn: 'শোনো' },
  flipCard: { en: 'Tap card to flip for facts!', hi: 'तथ्य देखने के लिए कार्ड पर टैप करें!', as: 'তথ্য চাবলৈ কাৰ্ডত টিপক!', bn: 'তথ্য দেখতে কার্ডে ট্যাপ করো!' },
  nextCard: { en: 'Next', hi: 'अगला', as: 'পৰৱৰ্তী', bn: 'পরবর্তী' },
  prevCard: { en: 'Previous', hi: 'पिछला', as: 'পূৰ্বৱৰ্তী', bn: 'আগেরটি' },
  finish: { en: 'Finish & Collect Stars', hi: 'पूरा करें और सितारे पाएँ', as: 'সম্পূৰ্ণ কৰি তৰা লওক', bn: 'শেষ করো ও তারা নাও' },
  greatJob: { en: 'Wonderful Exploring!', hi: 'शाबाश नन्हे खोजकर्ता!', as: 'বাহ! বৰ ধুনীয়া হৈছে!', bn: 'দারুণ করেছ!' },
  tryAgainGentle: {
    en: 'Good try! Give another choice a tap — no hurry!',
    hi: 'अच्छा प्रयास! एक और विकल्प चुनकर देखें!',
    as: 'ভাল চেষ্টা! আন এটা বিকল্প বাছি চাওক!',
    bn: 'ভালো চেষ্টা! আরেকটা উত্তর বেছে দেখো!',
  },
  correctGentle: {
    en: 'Awesome! You got it right!',
    hi: 'बहुत बढ़िया! बिल्कुल सही उत्तर!',
    as: 'বৰ ভাল! একেবাৰে শুদ্ধ উত্তৰ!',
    bn: 'দারুণ! একদম সঠিক উত্তর!',
  },
  audioHint: {
    en: 'Audio is muted or unavailable here — read the word shown below!',
    hi: 'ऑडियो बंद है — नीचे लिखा शब्द पढ़ें!',
    as: 'অডিঅ’ বন্ধ আছে — তলত লিখা শব্দটো পঢ়ক!',
    bn: 'অডিও বন্ধ আছে — নিচে লেখা শব্দটি পড়ো!',
  },
  selectCardHint: {
    en: 'Tap a card below, then tap its matching basket (or drag & drop).',
    hi: 'नीचे कार्ड पर टैप करें, फिर सही टोकरी पर टैप करें (या खींचकर रखें)।',
    as: 'তলৰ কাৰ্ডত টিপি সঠিক খৰাহীত টিপক (বা টানি থওক)।',
    bn: 'নিচের কার্ডে ট্যাপ করে সঠিক ঝুড়িতে ট্যাপ করো (অথবা টেনে রাখো)।',
  },
  sortedAll: {
    en: 'Every card sorted cleanly!',
    hi: 'सभी कार्ड सही टोकरी में सज गए!',
    as: 'সকলো কাৰ্ড সঠিক খৰাহীত সাজি হৈ গ’ল!',
    bn: 'সব কার্ড সঠিক ঝুড়িতে সাজানো হয়ে গেছে!',
  },
  movesLabel: { en: 'Moves', hi: 'चालें', as: 'চাল', bn: 'চাল' },
  swapsLabel: { en: 'Swaps', hi: 'अदला-बदली', as: 'সলনি', bn: 'অদলবদল' },
  pairsFound: { en: 'Pairs Found', hi: 'जोड़े मिले', as: 'যোৰা মিলিল', bn: 'জোড়া মিলেছে' },
  adultOnlyTag: {
    en: 'Adults Only — Safety First!',
    hi: 'केवल बड़ों के लिए — सुरक्षा पहले!',
    as: 'কেৱল ডাঙৰৰ বাবে — সুৰক্ষা প্ৰথম!',
    bn: 'শুধু বড়দের জন্য — নিরাপত্তা আগে!',
  },
  safeForKidsTag: {
    en: 'Safe for Kids',
    hi: 'बच्चों के लिए सुरक्षित',
    as: 'শিশুৰ বাবে নিৰাপদ',
    bn: 'ছোটদের জন্য নিরাপদ',
  },
};

export function WorldExplorerActivityRunner({
  categoryId,
  activityType,
  ageLevel,
  language,
  onBack,
  onGoHome,
  onNextActivity,
  onComplete,
}: WorldExplorerActivityRunnerProps) {
  const [seed, setSeed] = useState(17);
  const [completed, setCompleted] = useState(false);
  const [earnedStars, setEarnedStars] = useState(3);
  const [audioFallbackShown, setAudioFallbackShown] = useState(false);

  const categoryMeta = getCategoryMeta(categoryId);
  const activityMeta =
    WORLD_ACTIVITY_LIST.find((a) => a.type === activityType) || WORLD_ACTIVITY_LIST[0];

  const handleSpeak = (text: string) => {
    const cap = getAudioPlaybackCapability();
    if (cap.muted || !cap.speechSupported) {
      setAudioFallbackShown(true);
      return;
    }
    const ok = speakText(text, language, 0.9);
    if (!ok) {
      setAudioFallbackShown(true);
    }
  };

  const finishActivity = (stars = 3) => {
    setEarnedStars(stars);
    setCompleted(true);
    playCelebrationChime();
    onComplete(stars);
  };

  const restartActivity = () => {
    setSeed((prev) => prev + 13);
    setCompleted(false);
    setAudioFallbackShown(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-amber-200/80 rounded-2xl px-4 py-3 shadow-xs">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-slate-800 text-sm font-bold border border-amber-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{pickWorldText(UI_TEXT.backToCategory, language)}</span>
          </button>
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold border border-slate-200 transition-colors"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>{pickWorldText(UI_TEXT.home, language)}</span>
          </button>
        </div>

        <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
          <span className="text-xl" aria-hidden="true">
            {activityMeta.emoji}
          </span>
          <span>{pickWorldText(activityMeta.title, language)}</span>
          <span className="text-slate-400">·</span>
          <span className="text-slate-600 font-semibold">
            {pickWorldText(categoryMeta.shortTitle, language)}
          </span>
        </div>

        <button
          type="button"
          onClick={onNextActivity}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-sm font-bold transition-colors"
        >
          <span>{pickWorldText(UI_TEXT.nextActivity, language)}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Completion Celebration Screen */}
      {completed ? (
        <div className="bg-white border-2 border-amber-200 rounded-3xl p-8 sm:p-10 text-center space-y-5 shadow-sm">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-amber-100 text-5xl">
            🎉
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            {pickWorldText(UI_TEXT.greatJob, language)}
          </h2>
          <div className="flex items-center justify-center gap-2" aria-label={`${earnedStars} stars`}>
            {Array.from({ length: 3 }, (_, idx) => (
              <Star
                key={idx}
                className={`w-10 h-10 ${
                  idx < earnedStars ? 'text-amber-400 fill-amber-400' : 'text-slate-200'
                }`}
              />
            ))}
          </div>
          <p className="text-slate-600 max-w-md mx-auto">
            {pickWorldText(activityMeta.title, language)} —{' '}
            {pickWorldText(categoryMeta.title, language)}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={restartActivity}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-100 hover:bg-amber-200 text-slate-900 font-bold text-base transition-colors"
            >
              <RotateCcw className="w-5 h-5" aria-hidden="true" />
              <span>{pickWorldText(UI_TEXT.playAgain, language)}</span>
            </button>
            <button
              type="button"
              onClick={onNextActivity}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-base shadow-sm transition-colors"
            >
              <span>{pickWorldText(UI_TEXT.nextActivity, language)}</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold text-base transition-colors"
            >
              <span>{pickWorldText(UI_TEXT.backToCategory, language)}</span>
            </button>
          </div>
        </div>
      ) : (
        <div key={`${categoryId}-${activityType}-${ageLevel}-${seed}`}>
          {activityType === 'flashcards' && (
            <FlashcardsActivity
              categoryId={categoryId}
              ageLevel={ageLevel}
              language={language}
              seed={seed}
              onSpeak={handleSpeak}
              onFinish={() => finishActivity(3)}
            />
          )}

          {(activityType === 'listen-identify' ||
            activityType === 'match-word' ||
            activityType === 'find-picture' ||
            activityType === 'quiz' ||
            activityType === 'revision-test') && (
            <MultipleChoiceActivity
              categoryId={categoryId}
              activityType={activityType}
              ageLevel={ageLevel}
              language={language}
              seed={seed}
              audioFallbackShown={audioFallbackShown}
              onSpeak={handleSpeak}
              onFinish={finishActivity}
            />
          )}

          {activityType === 'sorting' && (
            <SortingActivity
              categoryId={categoryId}
              ageLevel={ageLevel}
              language={language}
              seed={seed}
              onFinish={() => finishActivity(3)}
            />
          )}

          {activityType === 'memory' && (
            <MemoryActivity
              categoryId={categoryId}
              ageLevel={ageLevel}
              language={language}
              seed={seed}
              onFinish={() => finishActivity(3)}
            />
          )}

          {activityType === 'odd-one-out' && (
            <OddOneOutActivity
              categoryId={categoryId}
              ageLevel={ageLevel}
              language={language}
              seed={seed}
              onFinish={finishActivity}
            />
          )}

          {activityType === 'puzzle' && (
            <PicturePuzzleActivity
              categoryId={categoryId}
              ageLevel={ageLevel}
              language={language}
              seed={seed}
              onFinish={() => finishActivity(3)}
            />
          )}
        </div>
      )}
    </div>
  );
}

/* ==================== 1. FLASHCARDS ==================== */
function FlashcardsActivity({
  categoryId,
  ageLevel,
  language,
  seed,
  onSpeak,
  onFinish,
}: {
  categoryId: WorldCategoryId;
  ageLevel: WorldAgeLevel;
  language: Language;
  seed: number;
  onSpeak: (text: string) => void;
  onFinish: () => void;
}) {
  const cards = useMemo(() => buildFlashcards(categoryId, ageLevel, seed), [categoryId, ageLevel, seed]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = cards[index];
  if (!card) return null;

  const titleText = card.oppositeWord
    ? `${pickWorldText(card.name, language)} ↔ ${pickWorldText(card.oppositeWord, language)}`
    : pickWorldText(card.name, language);

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between text-sm font-bold text-slate-600 px-1">
        <span>
          {index + 1} / {cards.length}
        </span>
        <button
          type="button"
          onClick={() => onSpeak(titleText)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold transition-colors"
        >
          <Volume2 className="w-4 h-4" aria-hidden="true" />
          <span>{pickWorldText(UI_TEXT.listen, language)}</span>
        </button>
      </div>

      <button
        type="button"
        onClick={() => {
          setFlipped((prev) => !prev);
          playGentleTone(520, 0.08);
        }}
        className="w-full min-h-[300px] sm:min-h-[340px] rounded-3xl bg-white border-2 border-amber-200 hover:border-amber-300 shadow-sm p-6 sm:p-8 flex flex-col items-center justify-center text-center gap-4 transition-all cursor-pointer"
      >
        {!flipped ? (
          <>
            <div className="flex items-center justify-center gap-4 leading-none">
              <WorldItemPicture itemId={card.id} emoji={card.emoji} size="xl" />
              {card.oppositeEmoji && (
                <>
                  <span className="text-3xl text-slate-400">↔</span>
                  <span className="text-6xl sm:text-7xl">{card.oppositeEmoji}</span>
                </>
              )}
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {titleText}
            </h3>
            <p className="text-sm text-slate-500 font-medium">
              {card.oppositeWord
                ? `${card.name.en} ↔ ${card.oppositeWord.en} · ${card.name.hi} ↔ ${card.oppositeWord.hi} · ${card.name.as} ↔ ${card.oppositeWord.as} · ${card.name.bn} ↔ ${card.oppositeWord.bn}`
                : `${card.name.en} · ${card.name.hi} · ${card.name.as} · ${card.name.bn}`}
            </p>
            <span className="text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1.5 rounded-lg">
              {pickWorldText(UI_TEXT.flipCard, language)}
            </span>
          </>
        ) : (
          <div className="space-y-4 max-w-lg">
            <div className="flex justify-center">
              <WorldItemPicture itemId={card.id} emoji={card.emoji} size="md" />
            </div>
            <h3 className="font-display text-2xl font-extrabold text-slate-900">{titleText}</h3>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
              {pickWorldText(card.fact, language)}
            </p>
            {card.safetyNote && (
              <div
                className={`p-3.5 rounded-2xl text-sm font-bold text-left ${
                  card.safetyLevel === 'adult-only'
                    ? 'bg-rose-50 border border-rose-200 text-rose-900'
                    : 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                }`}
              >
                <p className="mb-1">
                  {card.safetyLevel === 'adult-only'
                    ? `🛡️ ${pickWorldText(UI_TEXT.adultOnlyTag, language)}`
                    : `✅ ${pickWorldText(UI_TEXT.safeForKidsTag, language)}`}
                </p>
                <p className="font-medium">{pickWorldText(card.safetyNote, language)}</p>
              </div>
            )}
            {card.roadSafety && (
              <p className="p-3 rounded-2xl bg-sky-50 border border-sky-200 text-sm text-sky-900 font-medium">
                🚦 {pickWorldText(card.roadSafety, language)}
              </p>
            )}
          </div>
        )}
      </button>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => {
            setIndex((i) => Math.max(0, i - 1));
            setFlipped(false);
          }}
          className="px-5 py-3 rounded-2xl bg-white border border-slate-200 text-slate-800 font-bold disabled:opacity-40 hover:bg-amber-50 transition-colors"
        >
          {pickWorldText(UI_TEXT.prevCard, language)}
        </button>

        {index < cards.length - 1 ? (
          <button
            type="button"
            onClick={() => {
              setIndex((i) => i + 1);
              setFlipped(false);
              playGentleTone(600, 0.08);
            }}
            className="px-6 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold shadow-sm transition-colors"
          >
            {pickWorldText(UI_TEXT.nextCard, language)}
          </button>
        ) : (
          <button
            type="button"
            onClick={onFinish}
            className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-sm transition-colors"
          >
            {pickWorldText(UI_TEXT.finish, language)}
          </button>
        )}
      </div>
    </div>
  );
}

/* ==================== 2, 3, 4, 5, 10: MULTIPLE-CHOICE ENGINE ==================== */
function MultipleChoiceActivity({
  categoryId,
  activityType,
  ageLevel,
  language,
  seed,
  audioFallbackShown,
  onSpeak,
  onFinish,
}: {
  categoryId: WorldCategoryId;
  activityType: 'listen-identify' | 'match-word' | 'find-picture' | 'quiz' | 'revision-test';
  ageLevel: WorldAgeLevel;
  language: Language;
  seed: number;
  audioFallbackShown: boolean;
  onSpeak: (text: string) => void;
  onFinish: (stars: number) => void;
}) {
  const rounds: MultipleChoiceRound[] = useMemo(() => {
    switch (activityType) {
      case 'listen-identify':
        return buildListenIdentifyRounds(categoryId, ageLevel, language, seed);
      case 'match-word':
        return buildMatchWordRounds(categoryId, ageLevel, language, seed);
      case 'find-picture':
        return buildFindPictureRounds(categoryId, ageLevel, language, seed);
      case 'quiz':
        return buildQuizRounds(categoryId, ageLevel, language, seed);
      case 'revision-test':
        return buildRevisionTest(categoryId, ageLevel, language, seed);
    }
  }, [activityType, ageLevel, categoryId, language, seed]);

  const [roundIdx, setRoundIdx] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'retry'>('idle');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [firstTryHits, setFirstTryHits] = useState(0);
  const [triedWrongThisRound, setTriedWrongThisRound] = useState(false);

  const round = rounds[roundIdx];
  if (!round) return null;

  const isPictureOnlyChoice = activityType === 'find-picture' || activityType === 'listen-identify';

  const handleSelect = (option: MultipleChoiceRound['options'][number]) => {
    if (feedback === 'correct') return;
    setSelectedId(option.id);
    if (option.isCorrect) {
      setFeedback('correct');
      if (!triedWrongThisRound) {
        setFirstTryHits((prev) => prev + 1);
      }
      playGentleTone(660, 0.14);
    } else {
      setFeedback('retry');
      setTriedWrongThisRound(true);
      playGentleTone(330, 0.1);
    }
  };

  const handleNext = () => {
    if (roundIdx + 1 < rounds.length) {
      setRoundIdx((i) => i + 1);
      setFeedback('idle');
      setSelectedId(null);
      setTriedWrongThisRound(false);
    } else {
      const ratio = firstTryHits / Math.max(1, rounds.length);
      const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
      onFinish(stars);
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white border-2 border-amber-200 rounded-3xl p-5 sm:p-8 space-y-6 shadow-xs">
      {/* Progress bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm font-bold text-slate-600">
          <span>
            {roundIdx + 1} / {rounds.length}
          </span>
          {round.spokenText && (
            <button
              type="button"
              onClick={() => onSpeak(round.spokenText!)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold text-sm transition-colors"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>{pickWorldText(UI_TEXT.listen, language)}</span>
            </button>
          )}
        </div>
        <div className="w-full h-2.5 rounded-full bg-amber-100 overflow-hidden">
          <div
            className="h-full bg-[#D94A2B] transition-all duration-300"
            style={{ width: `${((roundIdx + (feedback === 'correct' ? 1 : 0)) / rounds.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Prompt area */}
      <div className="text-center space-y-3">
        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
          {round.prompt}
        </h3>

        {activityType === 'listen-identify' && round.spokenText && (
          <div className="flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => onSpeak(round.spokenText!)}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-base shadow-sm transition-colors"
            >
              <Volume2 className="w-5 h-5" aria-hidden="true" />
              <span>{pickWorldText(UI_TEXT.listen, language)}</span>
            </button>
            <p className="text-base font-extrabold text-slate-800 bg-amber-50 border border-amber-200 px-4 py-2 rounded-xl">
              {round.spokenText}
            </p>
            {audioFallbackShown && (
              <p className="inline-flex items-center gap-1.5 text-xs text-amber-800">
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{pickWorldText(UI_TEXT.audioHint, language)}</span>
              </p>
            )}
          </div>
        )}

        {round.showTargetEmoji && round.targetEmoji && (
          <div className="inline-flex items-center justify-center w-28 h-28 rounded-3xl bg-amber-50 border-2 border-amber-200">
            <WorldItemPicture
              itemId={round.targetItemId}
              emoji={round.targetEmoji}
              size="lg"
            />
          </div>
        )}
      </div>

      {/* Choices Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {round.options.map((opt) => {
          const isPicked = selectedId === opt.id;
          const showCorrect = feedback === 'correct' && opt.isCorrect;
          const showRetry = feedback === 'retry' && isPicked && !opt.isCorrect;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt)}
              className={`min-h-[100px] sm:min-h-[120px] p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 text-center transition-all cursor-pointer ${
                showCorrect
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-950 scale-[1.02]'
                  : showRetry
                  ? 'bg-amber-50 border-amber-400 text-slate-900'
                  : 'bg-[#FFFDF8] border-amber-200 hover:border-[#D94A2B] hover:bg-amber-50/70 text-slate-900'
              }`}
            >
              <WorldItemPicture
                itemId={opt.itemId}
                emoji={opt.emoji}
                secondaryEmoji={opt.secondaryEmoji}
                size={isPictureOnlyChoice ? 'lg' : 'md'}
              />
              {opt.label && (
                <span className="font-display font-extrabold text-base sm:text-lg leading-tight">
                  {opt.label}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Encouraging Feedback */}
      {feedback === 'retry' && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 font-semibold text-center">
          💛 {pickWorldText(UI_TEXT.tryAgainGentle, language)}
        </div>
      )}

      {feedback === 'correct' && (
        <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left space-y-1">
            <p className="font-extrabold text-emerald-900 flex items-center justify-center sm:justify-start gap-1.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
              <span>{pickWorldText(UI_TEXT.correctGentle, language)}</span>
            </p>
            <p className="text-sm text-emerald-900/90">{round.explanation}</p>
          </div>
          <button
            type="button"
            onClick={handleNext}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-sm transition-colors"
          >
            <span>
              {roundIdx + 1 < rounds.length
                ? pickWorldText(UI_TEXT.nextCard, language)
                : pickWorldText(UI_TEXT.finish, language)}
            </span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

/* ==================== 6. DRAG-AND-DROP + TAP SORTING ==================== */
function SortingActivity({
  categoryId,
  ageLevel,
  language,
  seed,
  onFinish,
}: {
  categoryId: WorldCategoryId;
  ageLevel: WorldAgeLevel;
  language: Language;
  seed: number;
  onFinish: () => void;
}) {
  const data = useMemo(
    () => buildSortingRound(categoryId, ageLevel, language, seed),
    [categoryId, ageLevel, language, seed]
  );

  const [remainingIds, setRemainingIds] = useState<string[]>(() => data.cards.map((c) => c.id));
  const [placed, setPlaced] = useState<Record<string, string[]>>({});
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string>('');

  const remainingCards = data.cards.filter((c) => remainingIds.includes(c.id));

  const tryPlaceCard = (cardId: string, bucketId: string) => {
    const card = data.cards.find((c) => c.id === cardId);
    if (!card || !remainingIds.includes(cardId)) return;

    if (card.bucketId === bucketId) {
      const nextRemaining = remainingIds.filter((id) => id !== cardId);
      setRemainingIds(nextRemaining);
      setPlaced((prev) => ({
        ...prev,
        [bucketId]: [...(prev[bucketId] || []), cardId],
      }));
      setSelectedCardId(null);
      setFeedbackMsg(pickWorldText(UI_TEXT.correctGentle, language));
      playGentleTone(660, 0.12);
      if (nextRemaining.length === 0) {
        setTimeout(() => onFinish(), 500);
      }
    } else {
      setFeedbackMsg(pickWorldText(UI_TEXT.tryAgainGentle, language));
      playGentleTone(320, 0.1);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white border-2 border-amber-200 rounded-3xl p-5 sm:p-8 space-y-6">
      <div className="text-center space-y-2">
        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
          {data.prompt}
        </h3>
        <p className="text-sm text-slate-600">{pickWorldText(UI_TEXT.selectCardHint, language)}</p>
      </div>

      {/* Drop Baskets */}
      <div
        className={`grid gap-4 ${
          data.buckets.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'
        }`}
      >
        {data.buckets.map((bucket) => {
          const placedCards = (placed[bucket.id] || [])
            .map((id) => data.cards.find((c) => c.id === id))
            .filter(Boolean);

          return (
            <div
              key={bucket.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const droppedId = e.dataTransfer.getData('text/plain');
                if (droppedId) tryPlaceCard(droppedId, bucket.id);
              }}
              onClick={() => {
                if (selectedCardId) tryPlaceCard(selectedCardId, bucket.id);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && selectedCardId) {
                  e.preventDefault();
                  tryPlaceCard(selectedCardId, bucket.id);
                }
              }}
              className={`min-h-[150px] p-4 rounded-2xl border-2 border-dashed transition-all text-center space-y-3 cursor-pointer ${
                selectedCardId
                  ? 'bg-amber-50/90 border-[#D94A2B] hover:bg-amber-100/70'
                  : 'bg-[#FFFDF8] border-amber-300'
              }`}
            >
              <div className="flex items-center justify-center gap-2 font-display font-extrabold text-lg text-slate-900">
                <span className="text-2xl">{bucket.emoji}</span>
                <span>{bucket.label}</span>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                {placedCards.map(
                  (card) =>
                    card && (
                      <span
                        key={card.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-950 text-xs font-bold"
                      >
                        <WorldItemPicture itemId={card.item.id} emoji={card.item.emoji} size="sm" />
                        <span>{pickWorldText(card.item.name, language)}</span>
                      </span>
                    )
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Feedback Banner */}
      {feedbackMsg && (
        <div className="text-center text-sm font-bold text-slate-800 bg-amber-50 border border-amber-200 rounded-xl py-2.5 px-4">
          {feedbackMsg}
        </div>
      )}

      {/* Draggable / Tappable Unsorted Cards */}
      {remainingCards.length > 0 ? (
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {remainingCards.map((card) => {
            const isSelected = selectedCardId === card.id;
            return (
              <button
                key={card.id}
                type="button"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData('text/plain', card.id);
                  setSelectedCardId(card.id);
                }}
                onClick={() => setSelectedCardId(isSelected ? null : card.id)}
                className={`px-4 py-3 rounded-2xl border-2 flex items-center gap-2.5 text-left transition-all cursor-grab active:cursor-grabbing ${
                  isSelected
                    ? 'bg-[#D94A2B] border-[#D94A2B] text-white scale-105 shadow-md'
                    : 'bg-white border-amber-200 hover:border-amber-400 text-slate-900'
                }`}
              >
                <WorldItemPicture itemId={card.item.id} emoji={card.item.emoji} size="sm" />
                <span className="font-display font-bold text-base">
                  {pickWorldText(card.item.name, language)}
                </span>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="text-center font-extrabold text-emerald-800 text-lg">
          🎉 {pickWorldText(UI_TEXT.sortedAll, language)}
        </div>
      )}
    </div>
  );
}

/* ==================== 7. MEMORY MATCHING ==================== */
function MemoryActivity({
  categoryId,
  ageLevel,
  language,
  seed,
  onFinish,
}: {
  categoryId: WorldCategoryId;
  ageLevel: WorldAgeLevel;
  language: Language;
  seed: number;
  onFinish: () => void;
}) {
  const deck = useMemo(
    () => buildMemoryDeck(categoryId, ageLevel, language, seed),
    [categoryId, ageLevel, language, seed]
  );

  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const totalPairs = deck.length / 2;

  const handleFlip = (cardId: string) => {
    if (locked) return;
    const card = deck.find((c) => c.cardId === cardId);
    if (!card || flippedIds.includes(cardId) || matchedPairs.includes(card.pairId)) return;

    const nextFlipped = [...flippedIds, cardId];
    setFlippedIds(nextFlipped);
    playGentleTone(500, 0.06);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const first = deck.find((c) => c.cardId === nextFlipped[0]);
      const second = deck.find((c) => c.cardId === nextFlipped[1]);
      if (first && second && first.pairId === second.pairId) {
        const nextMatched = [...matchedPairs, first.pairId];
        setMatchedPairs(nextMatched);
        setFlippedIds([]);
        playGentleTone(720, 0.14);
        if (nextMatched.length === totalPairs) {
          setTimeout(() => onFinish(), 500);
        }
      } else {
        setLocked(true);
        setTimeout(() => {
          setFlippedIds([]);
          setLocked(false);
        }, 750);
      }
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white border-2 border-amber-200 rounded-3xl p-5 sm:p-8 space-y-5">
      <div className="flex items-center justify-between text-sm font-bold text-slate-700">
        <span>
          {pickWorldText(UI_TEXT.pairsFound, language)}: {matchedPairs.length} / {totalPairs}
        </span>
        <span>
          {pickWorldText(UI_TEXT.movesLabel, language)}: {moves}
        </span>
      </div>

      <div
        className={`grid gap-3 ${
          deck.length <= 8 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3 sm:grid-cols-4'
        }`}
      >
        {deck.map((card) => {
          const isOpen = flippedIds.includes(card.cardId) || matchedPairs.includes(card.pairId);
          const isMatched = matchedPairs.includes(card.pairId);

          return (
            <button
              key={card.cardId}
              type="button"
              onClick={() => handleFlip(card.cardId)}
              aria-label={isOpen ? card.label || card.emoji : 'Hidden card'}
              className={`min-h-[96px] sm:min-h-[112px] p-3 rounded-2xl border-2 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                isMatched
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                  : isOpen
                  ? 'bg-white border-[#D94A2B] text-slate-900'
                  : 'bg-amber-100/90 border-amber-300 hover:bg-amber-200/80 text-amber-800'
              }`}
            >
              {isOpen ? (
                <>
                  <WorldItemPicture itemId={card.itemId} emoji={card.emoji} size="md" />
                  {card.label && (
                    <span className="font-display font-bold text-xs sm:text-sm text-center leading-tight">
                      {card.label}
                    </span>
                  )}
                </>
              ) : (
                <Sparkles className="w-7 h-7 text-amber-600" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ==================== 8. ODD ONE OUT ==================== */
function OddOneOutActivity({
  categoryId,
  ageLevel,
  language,
  seed,
  onFinish,
}: {
  categoryId: WorldCategoryId;
  ageLevel: WorldAgeLevel;
  language: Language;
  seed: number;
  onFinish: (stars: number) => void;
}) {
  const rounds = useMemo(
    () => buildOddOneOutRounds(categoryId, ageLevel, language, seed),
    [categoryId, ageLevel, language, seed]
  );
  const [roundIdx, setRoundIdx] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'retry'>('idle');
  const [pickedId, setPickedId] = useState<string | null>(null);

  const round = rounds[roundIdx];
  if (!round) return null;

  return (
    <div className="max-w-3xl mx-auto bg-white border-2 border-amber-200 rounded-3xl p-5 sm:p-8 space-y-6">
      <div className="flex items-center justify-between text-sm font-bold text-slate-600">
        <span>
          {roundIdx + 1} / {rounds.length}
        </span>
      </div>

      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 text-center">
        {round.prompt}
      </h3>

      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {round.options.map((opt) => {
          const isCorrect = feedback === 'correct' && opt.isOdd;
          const isRetry = feedback === 'retry' && pickedId === opt.id && !opt.isOdd;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                if (feedback === 'correct') return;
                setPickedId(opt.id);
                if (opt.isOdd) {
                  setFeedback('correct');
                  playGentleTone(660, 0.14);
                } else {
                  setFeedback('retry');
                  playGentleTone(320, 0.1);
                }
              }}
              className={`min-h-[116px] p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                  : isRetry
                  ? 'bg-amber-50 border-amber-400 text-slate-900'
                  : 'bg-[#FFFDF8] border-amber-200 hover:border-[#D94A2B] text-slate-900'
              }`}
            >
              <WorldItemPicture itemId={opt.itemId} emoji={opt.emoji} size="md" />
              <span className="font-display font-extrabold text-base sm:text-lg">{opt.label}</span>
            </button>
          );
        })}
      </div>

      {feedback === 'retry' && (
        <p className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-center font-semibold text-amber-950">
          💛 {pickWorldText(UI_TEXT.tryAgainGentle, language)}
        </p>
      )}

      {feedback === 'correct' && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm sm:text-base font-bold text-emerald-950 text-center sm:text-left">
            ✅ {round.explanation}
          </p>
          <button
            type="button"
            onClick={() => {
              if (roundIdx + 1 < rounds.length) {
                setRoundIdx((i) => i + 1);
                setFeedback('idle');
                setPickedId(null);
              } else {
                onFinish(3);
              }
            }}
            className="shrink-0 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors"
          >
            {roundIdx + 1 < rounds.length
              ? pickWorldText(UI_TEXT.nextCard, language)
              : pickWorldText(UI_TEXT.finish, language)}
          </button>
        </div>
      )}
    </div>
  );
}

/* ==================== 9. PICTURE TILE PUZZLE ==================== */
function PicturePuzzleActivity({
  categoryId,
  ageLevel,
  language,
  seed,
  onFinish,
}: {
  categoryId: WorldCategoryId;
  ageLevel: WorldAgeLevel;
  language: Language;
  seed: number;
  onFinish: () => void;
}) {
  const puzzle = useMemo(
    () => buildPicturePuzzle(categoryId, ageLevel, language, seed),
    [categoryId, ageLevel, language, seed]
  );

  const [order, setOrder] = useState<number[]>(() => puzzle.initialOrder);
  const [selectedPos, setSelectedPos] = useState<number | null>(null);
  const [swaps, setSwaps] = useState(0);

  const handleTileTap = (pos: number) => {
    if (selectedPos === null) {
      setSelectedPos(pos);
      playGentleTone(480, 0.06);
      return;
    }
    if (selectedPos === pos) {
      setSelectedPos(null);
      return;
    }
    const next = [...order];
    const tmp = next[selectedPos];
    next[selectedPos] = next[pos];
    next[pos] = tmp;
    setOrder(next);
    setSelectedPos(null);
    setSwaps((s) => s + 1);
    playGentleTone(600, 0.09);

    if (next.every((tileIdx, idx) => tileIdx === idx)) {
      setTimeout(() => onFinish(), 450);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white border-2 border-amber-200 rounded-3xl p-5 sm:p-8 space-y-5 text-center">
      <div className="space-y-1.5">
        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
          🧩 {puzzle.title}
        </h3>
        <p className="text-sm text-slate-600">{puzzle.clue}</p>
        <p className="text-xs font-bold text-slate-500">
          {pickWorldText(UI_TEXT.swapsLabel, language)}: {swaps}
        </p>
      </div>

      <div
        className={`grid gap-3 max-w-md mx-auto ${
          puzzle.gridSize === 2 ? 'grid-cols-2' : 'grid-cols-3'
        }`}
      >
        {order.map((tileIdx, pos) => {
          const item = puzzle.featuredItems[tileIdx];
          const isInRightPlace = tileIdx === pos;
          const isSelected = selectedPos === pos;
          return (
            <button
              key={`${tileIdx}-${pos}`}
              type="button"
              onClick={() => handleTileTap(pos)}
              className={`aspect-square rounded-2xl border-2 p-3 flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#D94A2B] border-[#D94A2B] text-white scale-105 shadow-md'
                  : isInRightPlace
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                  : 'bg-amber-50/80 border-amber-300 hover:border-amber-500 text-slate-900'
              }`}
            >
              <span className="text-xs font-extrabold opacity-75">#{tileIdx + 1}</span>
              {item && (
                <WorldItemPicture
                  itemId={item.id}
                  emoji={item.emoji}
                  size={puzzle.gridSize === 2 ? 'md' : 'sm'}
                />
              )}
              <span className="font-display font-bold text-xs sm:text-sm leading-tight">
                {item ? pickWorldText(item.name, language) : ''}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
