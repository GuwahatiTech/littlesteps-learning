import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Music, RefreshCw, Sparkles, Volume2 } from 'lucide-react';
import { Language, NewActivityId, tText } from '../../types/learning';
import { GameArena } from './GameArena';
import { playGentleTone, speakText } from '../../utils/speechAndAudio';
import {
  ASSAMESE_NUMBERS_1_20,
  ASSAMESE_TWO_LETTER_WORDS,
  COLOR_MIX_RECIPES,
  DISCOVERY_BOARDS,
  DiscoveryBoardId,
  DiscoveryCard,
  ENGLISH_SIGHT_WORDS,
  FEELINGS_LIST,
  HINDI_NUMBERS_1_20,
  HINDI_TWO_LETTER_WORDS,
  NEW_ACTIVITIES_CATALOG,
  PAINT_BOTTLES,
  resolveColorMix,
  SCENARIO_ACTIVITIES,
  ScenarioActivityId,
  SEQUENCE_ACTIVITIES,
  SequenceActivityId,
  XYLOPHONE_KEYS,
  XYLOPHONE_MELODIES,
} from '../../data/newActivitiesBank';

interface CommonActivityProps {
  language: Language;
  bestScore?: number;
  onBack: () => void;
  onFinish: (score: number, total: number) => void;
}

function getActivityMeta(id: NewActivityId) {
  return NEW_ACTIVITIES_CATALOG.find((a) => a.id === id) ?? NEW_ACTIVITIES_CATALOG[0];
}

function deterministicShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = seed + 17;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = s % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickQuizChoices<T>(
  all: T[],
  target: T,
  seed: number,
  count = 4
): T[] {
  const others = deterministicShuffle(
    all.filter((item) => item !== target),
    seed
  ).slice(0, count - 1);
  return deterministicShuffle([target, ...others], seed + 7);
}

// =========================================================================
// 1. INTERACTIVE DISCOVERY BOARDS (14 ACTIVITIES)
// =========================================================================
function DiscoveryBoardActivity({
  activityId,
  language,
  bestScore,
  onBack,
  onFinish,
}: CommonActivityProps & { activityId: DiscoveryBoardId }) {
  const meta = getActivityMeta(activityId);
  const cards = DISCOVERY_BOARDS[activityId];
  const [seed, setSeed] = useState(1);
  const [mode, setMode] = useState<'explore' | 'check'>('explore');
  const [activeCardId, setActiveCardId] = useState<string>(cards[0]?.id ?? '');
  const [exploredIds, setExploredIds] = useState<string[]>([cards[0]?.id ?? '']);

  // 3-question mini discovery check
  const quizCards = useMemo(() => deterministicShuffle(cards, seed + 3).slice(0, 3), [cards, seed]);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'try'>('idle');
  const [completed, setCompleted] = useState(false);

  const selectedCard: DiscoveryCard = cards.find((c) => c.id === activeCardId) ?? cards[0];
  const currentQuizCard = quizCards[qIdx];
  const currentOptions = useMemo(
    () => (currentQuizCard ? pickQuizChoices(cards, currentQuizCard, seed + qIdx * 13, 4) : []),
    [cards, currentQuizCard, seed, qIdx]
  );

  const reset = () => {
    setSeed((s) => s + 1);
    setMode('explore');
    setActiveCardId(cards[0]?.id ?? '');
    setExploredIds([cards[0]?.id ?? '']);
    setQIdx(0);
    setScore(0);
    setFeedback('idle');
    setCompleted(false);
  };

  const handleCardTap = (card: DiscoveryCard) => {
    setActiveCardId(card.id);
    if (!exploredIds.includes(card.id)) {
      setExploredIds((prev) => [...prev, card.id]);
    }
    if (card.toneHz) {
      playGentleTone(card.toneHz, 320);
    } else {
      playGentleTone(440, 140);
    }
    speakText(tText(card.name, language), language);
  };

  const handleCheckAnswer = (picked: DiscoveryCard) => {
    if (feedback !== 'idle' || !currentQuizCard) return;
    if (picked.id === currentQuizCard.id) {
      const nextScore = score + 1;
      setScore(nextScore);
      setFeedback('correct');
      playGentleTone(660, 200);
      speakText(tText(currentQuizCard.name, language), language);
      setTimeout(() => {
        if (qIdx + 1 >= quizCards.length) {
          setCompleted(true);
          onFinish(nextScore, quizCards.length);
        } else {
          setQIdx((i) => i + 1);
          setFeedback('idle');
        }
      }, 850);
    } else {
      setFeedback('try');
      playGentleTone(260, 160);
      setTimeout(() => setFeedback('idle'), 750);
    }
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={mode === 'check' ? score : exploredIds.length}
      total={mode === 'check' ? quizCards.length : cards.length}
      currentStep={mode === 'check' ? qIdx + 1 : exploredIds.length}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={reset}
      extraControls={
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('explore')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
              mode === 'explore'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
            }`}
          >
            {language === 'hi' ? 'खोज बोर्ड' : language === 'as' ? 'অন্বেষণ ব’ৰ্ড' : language === 'bn' ? 'অন্বেষণ বোর্ড' : 'Explore Board'}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('check');
              setQIdx(0);
              setScore(0);
              setFeedback('idle');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
              mode === 'check'
                ? 'bg-[#D94A2B] text-white border-[#D94A2B]'
                : 'bg-[#FFF9EC] text-amber-950 border-amber-200 hover:bg-amber-100'
            }`}
          >
            {language === 'hi' ? '3-प्रश्न अभ्यास' : language === 'as' ? '৩-প্ৰশ্ন অনুশীলন' : language === 'bn' ? '৩-প্রশ্ন অনুশীলন' : '3-Step Check'}
          </button>
        </div>
      }
    >
      {mode === 'explore' ? (
        <div className="space-y-5">
          {/* Spotlight Card */}
          <div className={`rounded-3xl ${meta.pastelBg} border-2 ${meta.borderClass} p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-5`}>
            <div className="w-24 h-24 rounded-3xl bg-white/90 border border-white flex items-center justify-center text-6xl shrink-0 shadow-xs">
              {selectedCard.emoji}
            </div>
            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {tText(selectedCard.name, language)}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    if (selectedCard.toneHz) playGentleTone(selectedCard.toneHz, 320);
                    speakText(`${tText(selectedCard.name, language)}. ${tText(selectedCard.fact, language)}`, language);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 border border-slate-200 text-xs font-bold text-slate-800 shadow-xs"
                >
                  <Volume2 className="w-4 h-4 text-[#D94A2B]" aria-hidden="true" />
                  <span>{language === 'hi' ? 'सुनें' : language === 'as' ? 'শুনক' : language === 'bn' ? 'শোনো' : 'Listen'}</span>
                </button>
              </div>
              <p className="mt-2 text-base text-slate-700 font-medium leading-relaxed">
                {tText(selectedCard.fact, language)}
              </p>
            </div>
          </div>

          {/* 6 Interactive Picture Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {cards.map((card) => {
              const isSelected = card.id === selectedCard.id;
              const isExplored = exploredIds.includes(card.id);
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleCardTap(card)}
                  className={`relative rounded-2xl border-2 p-4 text-center transition-all ${
                    isSelected
                      ? 'bg-[#FFF9EC] border-[#D94A2B] shadow-sm scale-[1.01]'
                      : 'bg-white border-slate-200 hover:border-amber-300 hover:bg-amber-50/40'
                  }`}
                >
                  {isExplored && (
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-500 absolute top-2.5 right-2.5"
                      aria-hidden="true"
                    />
                  )}
                  <span className="text-4xl sm:text-5xl block mb-2" aria-hidden="true">
                    {card.emoji}
                  </span>
                  <span className="font-display text-sm sm:text-base font-extrabold text-slate-900 block">
                    {tText(card.name, language)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Progress Bar + Launch Check CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <p className="text-sm font-bold text-slate-600">
              {language === 'hi'
                ? `खोजे गए कार्ड: ${exploredIds.length} / ${cards.length}`
                : language === 'as'
                ? `শিকা কাৰ্ড: ${exploredIds.length} / ${cards.length}`
                : language === 'bn'
                ? `দেখা কার্ড: ${exploredIds.length} / ${cards.length}`
                : `Cards Explored: ${exploredIds.length} / ${cards.length}`}
            </p>
            <button
              type="button"
              onClick={() => {
                setMode('check');
                setQIdx(0);
                setScore(0);
                setFeedback('idle');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-sm transition-colors"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? '3-प्रश्न खोज अभ्यास शुरू करें'
                  : language === 'as'
                  ? '৩-প্ৰশ্নৰ অনুশীলন আৰম্ভ কৰক'
                  : language === 'bn'
                  ? '৩-প্রশ্নের অনুশীলন শুরু করো'
                  : 'Start 3-Step Discovery Check'}
              </span>
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-3xl bg-[#FFF9EC] border border-amber-200 p-6 text-center">
            <p className="text-xs font-extrabold uppercase tracking-wide text-amber-800 mb-2">
              {language === 'hi'
                ? `सुराग ${qIdx + 1} / ${quizCards.length}`
                : language === 'as'
                ? `সূত্ৰ ${qIdx + 1} / ${quizCards.length}`
                : language === 'bn'
                ? `ইঙ্গিত ${qIdx + 1} / ${quizCards.length}`
                : `Discovery Clue ${qIdx + 1} of ${quizCards.length}`}
            </p>
            <p className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug max-w-2xl mx-auto">
              “{(currentQuizCard ? tText(currentQuizCard.fact, language) : "")}”
            </p>
            <button
              type="button"
              onClick={() => currentQuizCard && speakText(tText(currentQuizCard.fact, language), language)}
              className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-amber-200 text-xs font-bold text-amber-900 hover:bg-amber-50"
            >
              <Volume2 className="w-4 h-4 text-[#D94A2B]" aria-hidden="true" />
              <span>{language === 'hi' ? 'सुराग सुनें' : language === 'as' ? 'সূত্ৰ শুনক' : language === 'bn' ? 'ইঙ্গিত শোনো' : 'Read Clue Aloud'}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {currentOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleCheckAnswer(opt)}
                className="rounded-2xl bg-white border-2 border-slate-200 hover:border-[#D94A2B] hover:bg-[#FFF9EC] p-5 flex flex-col items-center gap-2 transition-all"
              >
                <span className="text-5xl" aria-hidden="true">
                  {opt.emoji}
                </span>
                <span className="font-display text-base sm:text-lg font-extrabold text-slate-900">
                  {tText(opt.name, language)}
                </span>
              </button>
            ))}
          </div>

          {feedback === 'correct' && (
            <p className="text-center font-display text-lg font-extrabold text-emerald-700">
              ⭐ {language === 'hi' ? 'बहुत बढ़िया! बिलकुल सही पहचाना!' : language === 'as' ? 'অতি সুন্দৰ! সঠিক উত্তৰ!' : language === 'bn' ? 'দারুণ! একদম ঠিক চিনেছ!' : 'Wonderful! You spotted it!'}
            </p>
          )}
          {feedback === 'try' && (
            <p className="text-center font-display text-base font-bold text-amber-800">
              💛 {language === 'hi' ? 'अच्छी कोशिश! सुराग पढ़कर फिर से चुनें।' : language === 'as' ? 'ভাল চেষ্টা! আকৌ এবাৰ চেষ্টা কৰক।' : language === 'bn' ? 'ভালো চেষ্টা! ইঙ্গিতটি পড়ে অন্য কার্ড বেছে নাও।' : 'Nice try! Read the clue gently and try another card.'}
            </p>
          )}
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// 2. SEQUENCE BUILDER ACTIVITIES (3 ACTIVITIES: Routine, Butterfly, Plant)
// =========================================================================
function SequenceBuilderActivity({
  activityId,
  language,
  bestScore,
  onBack,
  onFinish,
}: CommonActivityProps & { activityId: SequenceActivityId }) {
  const meta = getActivityMeta(activityId);
  const steps = SEQUENCE_ACTIVITIES[activityId];
  const [seed, setSeed] = useState(1);
  const shuffledSteps = useMemo(() => deterministicShuffle(steps, seed + 11), [steps, seed]);
  const [placedSteps, setPlacedSteps] = useState<number[]>([]);
  const [hintMsg, setHintMsg] = useState<string>('');
  const [completed, setCompleted] = useState(false);

  const reset = () => {
    setSeed((s) => s + 1);
    setPlacedSteps([]);
    setHintMsg('');
    setCompleted(false);
  };

  const nextExpectedStep = placedSteps.length + 1;

  const handlePickStep = (stepNumber: number, label: string) => {
    if (placedSteps.includes(stepNumber)) return;
    if (stepNumber === nextExpectedStep) {
      const next = [...placedSteps, stepNumber];
      setPlacedSteps(next);
      setHintMsg('');
      playGentleTone(440 + stepNumber * 60, 200);
      speakText(label, language);
      if (next.length === steps.length) {
        setTimeout(() => {
          setCompleted(true);
          onFinish(steps.length, steps.length);
        }, 700);
      }
    } else {
      playGentleTone(240, 160);
      setHintMsg(
        language === 'hi'
          ? `कृपया चरण ${nextExpectedStep} के लिए सही कार्ड चुनें!`
          : language === 'as'
          ? `অনুগ্ৰহ কৰি স্তৰ ${nextExpectedStep} ৰ বাবে সঠিক কাৰ্ড বাছনি কৰক!`
          : language === 'bn'
          ? `অনুগ্রহ করে ধাপ ${nextExpectedStep}-এর সঠিক কার্ডটি বেছে নাও!`
          : `Look carefully for Step ${nextExpectedStep} next!`
      );
    }
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={placedSteps.length}
      total={steps.length}
      currentStep={Math.min(placedSteps.length + 1, steps.length)}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={reset}
    >
      <div className="space-y-6">
        {/* Ordered Timeline Slots */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {steps.map((s) => {
            const isPlaced = placedSteps.includes(s.step);
            const isNext = s.step === nextExpectedStep;
            return (
              <div
                key={s.step}
                className={`rounded-2xl border-2 p-3.5 text-center transition-all min-h-[116px] flex flex-col items-center justify-center ${
                  isPlaced
                    ? 'bg-emerald-50 border-emerald-300'
                    : isNext
                    ? 'bg-[#FFF9EC] border-[#D94A2B] border-dashed'
                    : 'bg-slate-50 border-slate-200 border-dashed'
                }`}
              >
                <span className="text-xs font-extrabold text-slate-500 mb-1">
                  {language === 'hi' ? `चरण ${s.step}` : language === 'as' ? `স্তৰ ${s.step}` : language === 'bn' ? `ধাপ ${s.step}` : `Step ${s.step}`}
                </span>
                {isPlaced ? (
                  <>
                    <span className="text-4xl" aria-hidden="true">
                      {s.emoji}
                    </span>
                    <span className="mt-1 text-xs font-bold text-slate-800 leading-snug">
                      {tText(s.label, language)}
                    </span>
                  </>
                ) : (
                  <span className="text-2xl font-display font-extrabold text-slate-300">?</span>
                )}
              </div>
            );
          })}
        </div>

        {hintMsg && (
          <p className="text-center text-sm font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-2xl py-2.5 px-4">
            💡 {hintMsg}
          </p>
        )}

        {/* Shuffled Cards to Tap */}
        <div>
          <p className="text-xs font-extrabold text-slate-500 uppercase tracking-wide mb-3">
            {language === 'hi'
              ? `अब चरण ${nextExpectedStep} के लिए कार्ड टैप करें:`
              : language === 'as'
              ? `এতিয়া স্তৰ ${nextExpectedStep} ৰ বাবে কাৰ্ড টেপ কৰক:`
              : language === 'bn'
              ? `এখন ধাপ ${nextExpectedStep}-এর কার্ডে ট্যাপ করো:`
              : `Tap the card that comes at Step ${nextExpectedStep}:`}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {shuffledSteps.map((s) => {
              const used = placedSteps.includes(s.step);
              return (
                <button
                  key={s.step}
                  type="button"
                  disabled={used}
                  onClick={() => handlePickStep(s.step, tText(s.label, language))}
                  className={`rounded-2xl border-2 p-4 flex items-center gap-3.5 text-left transition-all ${
                    used
                      ? 'bg-slate-50 border-slate-200 opacity-40 cursor-not-allowed'
                      : 'bg-white border-slate-200 hover:border-[#D94A2B] hover:bg-[#FFF9EC]'
                  }`}
                >
                  <span className="text-4xl shrink-0" aria-hidden="true">
                    {s.emoji}
                  </span>
                  <span className="font-display text-base font-extrabold text-slate-900">
                    {tText(s.label, language)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </GameArena>
  );
}

// =========================================================================
// 3. GUIDED SCENARIO CHOICE ACTIVITIES (5 ACTIVITIES)
// =========================================================================
function ScenarioChoiceActivity({
  activityId,
  language,
  bestScore,
  onBack,
  onFinish,
}: CommonActivityProps & { activityId: ScenarioActivityId }) {
  const meta = getActivityMeta(activityId);
  const prompts = SCENARIO_ACTIVITIES[activityId];
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [completed, setCompleted] = useState(false);

  const current = prompts[idx];

  const reset = () => {
    setIdx(0);
    setScore(0);
    setStatus('idle');
    setCompleted(false);
  };

  const handleChoose = (optIndex: number) => {
    if (status === 'correct') return;
    if (optIndex === current.correctIndex) {
      const nextScore = score + 1;
      setScore(nextScore);
      setStatus('correct');
      playGentleTone(660, 220);
      speakText(tText(current.praise, language), language);
      setTimeout(() => {
        if (idx + 1 >= prompts.length) {
          setCompleted(true);
          onFinish(nextScore, prompts.length);
        } else {
          setIdx((i) => i + 1);
          setStatus('idle');
        }
      }, 1300);
    } else {
      setStatus('wrong');
      playGentleTone(250, 170);
    }
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={score}
      total={prompts.length}
      currentStep={idx + 1}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={reset}
    >
      <div className="space-y-6">
        <div className={`rounded-3xl ${meta.pastelBg} border-2 ${meta.borderClass} p-6 sm:p-8 text-center`}>
          <div className="text-6xl mb-3" aria-hidden="true">
            {current.emoji}
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 max-w-2xl mx-auto leading-snug">
            {tText(current.scene, language)}
          </h2>
          <button
            type="button"
            onClick={() => speakText(tText(current.scene, language), language)}
            className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/90 border border-slate-200 text-xs font-bold text-slate-800 hover:bg-white"
          >
            <Volume2 className="w-4 h-4 text-[#D94A2B]" aria-hidden="true" />
            <span>{language === 'hi' ? 'सुनें' : language === 'as' ? 'শুনক' : language === 'bn' ? 'শোনো' : 'Read Aloud'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {current.options.map((opt, optIdx) => {
            const isCorrectShown = status === 'correct' && optIdx === current.correctIndex;
            return (
              <button
                key={opt.en}
                type="button"
                onClick={() => handleChoose(optIdx)}
                className={`rounded-2xl border-2 p-5 text-left font-display text-base sm:text-lg font-extrabold transition-all ${
                  isCorrectShown
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                    : 'bg-white border-slate-200 text-slate-900 hover:border-[#D94A2B] hover:bg-[#FFF9EC]'
                }`}
              >
                {tText(opt, language)}
              </button>
            );
          })}
        </div>

        {status === 'correct' && (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-center font-bold text-emerald-900">
            🌟 {tText(current.praise, language)}
          </div>
        )}
        {status === 'wrong' && (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-center font-bold text-amber-900">
            💛{' '}
            {language === 'hi'
              ? 'आइए सोचें — कौन-सा विकल्प सबसे सुरक्षित और दयालु है?'
              : language === 'as'
              ? 'অলপ ভাবি চাওক — কোনটো আটাইতকৈ ভাল আৰু সুৰক্ষিত?'
              : language === 'bn'
              ? 'একটু ভেবে দেখো — কোন বিকল্পটি সবচেয়ে দয়ালু ও নিরাপদ?'
              : 'Let’s think together — which choice is kinder or safer?'}
          </div>
        )}
      </div>
    </GameArena>
  );
}

// =========================================================================
// 4. FEELINGS & CALM BREATHING BUBBLE ACTIVITY
// =========================================================================
function FeelingsBreathingActivity({
  language,
  bestScore,
  onBack,
  onFinish,
}: CommonActivityProps) {
  const meta = getActivityMeta('act-feelings-emotions');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [explored, setExplored] = useState<number[]>([0]);
  const [breathStage, setBreathStage] = useState<'ready' | 'in' | 'hold' | 'out'>('ready');
  const [breathCount, setBreathCount] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (breathStage === 'ready') return;
    const ms = breathStage === 'hold' ? 2000 : 3200;
    const timer = setTimeout(() => {
      if (breathStage === 'in') {
        setBreathStage('hold');
      } else if (breathStage === 'hold') {
        setBreathStage('out');
      } else if (breathStage === 'out') {
        setBreathCount((c) => c + 1);
        setBreathStage('ready');
        playGentleTone(523, 220);
      }
    }, ms);
    return () => clearTimeout(timer);
  }, [breathStage]);

  const currentFeeling = FEELINGS_LIST[selectedIdx];

  const reset = () => {
    setSelectedIdx(0);
    setExplored([0]);
    setBreathStage('ready');
    setBreathCount(0);
    setCompleted(false);
  };

  const breathLabel =
    breathStage === 'in'
      ? language === 'hi'
        ? 'धीरे-धीरे साँस अंदर लें...'
        : language === 'as'
        ? 'লাহে লাহে উশাহ লওক...'
        : language === 'bn'
        ? 'ধীরে ধীরে শ্বাস নাও...'
        : 'Breathe In Slowly...'
      : breathStage === 'hold'
      ? language === 'hi'
        ? 'आराम से रोकें...'
        : language === 'as'
        ? 'অলপ ৰখক...'
        : language === 'bn'
        ? 'একটু থামো...'
        : 'Hold Gently...'
      : breathStage === 'out'
      ? language === 'hi'
        ? 'धीरे से साँस छोड़ें...'
        : language === 'as'
        ? 'লাহে লাহে নিশাহ এৰক...'
        : language === 'bn'
        ? 'ধীরে ধীরে শ্বাস ছাড়ো...'
        : 'Breathe Out Softly...'
      : language === 'hi'
      ? 'शांत साँस बबल शुरू करें'
      : language === 'as'
      ? 'শান্ত উশাহ বেলুন আৰম্ভ কৰক'
      : language === 'bn'
      ? 'শান্ত শ্বাসের বুদবুদ শুরু করো'
      : 'Tap to Start Calm Breath';

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={Math.min(explored.length + breathCount, 6)}
      total={6}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={reset}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: 6 Feelings Explorer */}
        <div className="space-y-4">
          <div className="rounded-3xl bg-[#FCE7F3] border-2 border-pink-200 p-5 text-center">
            <span className="text-6xl block" aria-hidden="true">
              {currentFeeling.emoji}
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900">
              {tText(currentFeeling.name, language)}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-700 font-medium">
              {tText(currentFeeling.tip, language)}
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {FEELINGS_LIST.map((f, i) => (
              <button
                key={f.name.en}
                type="button"
                onClick={() => {
                  setSelectedIdx(i);
                  if (!explored.includes(i)) setExplored((p) => [...p, i]);
                  playGentleTone(440 + i * 35, 160);
                  speakText(`${tText(f.name, language)}. ${tText(f.tip, language)}`, language);
                }}
                className={`rounded-2xl border-2 p-3 text-center transition-all ${
                  selectedIdx === i
                    ? 'bg-[#FFF9EC] border-[#D94A2B]'
                    : 'bg-white border-slate-200 hover:border-pink-300'
                }`}
              >
                <span className="text-3xl block" aria-hidden="true">
                  {f.emoji}
                </span>
                <span className="text-xs font-extrabold text-slate-800 block mt-1">
                  {tText(f.name, language)}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right: Calm Breathing Bubble */}
        <div className="rounded-3xl bg-[#E0F2FE] border-2 border-sky-200 p-6 flex flex-col items-center justify-between text-center">
          <div>
            <h3 className="font-display text-xl font-extrabold text-slate-900">
              {language === 'hi'
                ? 'शांत साँस बबल'
                : language === 'as'
                ? 'শান্ত উশাহৰ বেলুন'
                : language === 'bn'
                ? 'শান্ত শ্বাসের বুদবুদ'
                : 'Calm Breathing Bubble'}
            </h3>
            <p className="text-xs font-bold text-sky-900 mt-1">
              {language === 'hi'
                ? `पूरे किए गए शांत श्वास: ${breathCount}`
                : language === 'as'
                ? `সম্পূৰ্ণ কৰা শান্ত উশাহ: ${breathCount}`
                : language === 'bn'
                ? `সম্পূর্ণ শান্ত শ্বাস: ${breathCount}`
                : `Calm breaths completed: ${breathCount}`}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (breathStage === 'ready') {
                setBreathStage('in');
                playGentleTone(330, 260);
              }
            }}
            className={`my-6 rounded-full bg-white/90 border-4 border-sky-400 shadow-sm flex items-center justify-center p-4 transition-all duration-[3000ms] ease-in-out ${
              breathStage === 'in' || breathStage === 'hold'
                ? 'w-48 h-48 bg-sky-100'
                : 'w-36 h-36 bg-white'
            }`}
          >
            <span className="font-display text-sm sm:text-base font-extrabold text-sky-950">
              {breathLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setCompleted(true);
              onFinish(6, 6);
            }}
            className="w-full py-3 px-5 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-sm transition-colors"
          >
            ⭐{' '}
            {language === 'hi'
              ? 'गतिविधि पूरी करें और सितारे पाएँ'
              : language === 'as'
              ? 'কাৰ্যকলাপ সম্পূৰ্ণ কৰি তৰা লাভ কৰক'
              : language === 'bn'
              ? 'কার্যক্রম শেষ করে তারা সংগ্রহ করো'
              : 'Complete Activity & Collect Stars'}
          </button>
        </div>
      </div>
    </GameArena>
  );
}

// =========================================================================
// 5. HINDI & ASSAMESE NUMBERS 1–20 (2 ACTIVITIES)
// =========================================================================
function RegionalNumbersActivity({
  activityId,
  language,
  bestScore,
  onBack,
  onFinish,
}: CommonActivityProps & { activityId: 'act-hindi-numbers' | 'act-assamese-numbers' }) {
  const meta = getActivityMeta(activityId);
  const isHindi = activityId === 'act-hindi-numbers';
  const list = isHindi ? HINDI_NUMBERS_1_20 : ASSAMESE_NUMBERS_1_20;
  const speechLang: Language = isHindi ? 'hi' : 'as';

  const [mode, setMode] = useState<'chart' | 'quiz'>('chart');
  const [selectedVal, setSelectedVal] = useState(1);
  const [seed, setSeed] = useState(1);
  const quizItems = useMemo(() => deterministicShuffle(list, seed + 5).slice(0, 5), [list, seed]);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [completed, setCompleted] = useState(false);

  const selectedItem = list.find((i) => i.value === selectedVal) ?? list[0];
  const currentQ = quizItems[qIdx];
  const options = useMemo(
    () => (currentQ ? pickQuizChoices(list, currentQ, seed + qIdx * 9, 4) : []),
    [list, currentQ, seed, qIdx]
  );

  const reset = () => {
    setSeed((s) => s + 1);
    setMode('chart');
    setSelectedVal(1);
    setQIdx(0);
    setScore(0);
    setFeedback('idle');
    setCompleted(false);
  };

  const handleAnswer = (val: number) => {
    if (feedback !== 'idle' || !currentQ) return;
    if (val === currentQ.value) {
      const next = score + 1;
      setScore(next);
      setFeedback('correct');
      playGentleTone(660, 200);
      speakText(currentQ.word, speechLang);
      setTimeout(() => {
        if (qIdx + 1 >= quizItems.length) {
          setCompleted(true);
          onFinish(next, quizItems.length);
        } else {
          setQIdx((i) => i + 1);
          setFeedback('idle');
        }
      }, 850);
    } else {
      setFeedback('wrong');
      playGentleTone(250, 150);
      setTimeout(() => setFeedback('idle'), 700);
    }
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={mode === 'quiz' ? score : selectedVal}
      total={mode === 'quiz' ? quizItems.length : 20}
      currentStep={mode === 'quiz' ? qIdx + 1 : undefined}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={reset}
      extraControls={
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('chart')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
              mode === 'chart'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            {isHindi ? '१–२० चार्ट' : '১–২০ তালিকা'}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('quiz');
              setQIdx(0);
              setScore(0);
              setFeedback('idle');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
              mode === 'quiz'
                ? 'bg-[#D94A2B] text-white border-[#D94A2B]'
                : 'bg-[#FFF9EC] text-amber-950 border-amber-200'
            }`}
          >
            {language === 'hi' ? '5-प्रश्न क्विज़' : language === 'as' ? '৫-প্ৰশ্ন কুইজ' : language === 'bn' ? '৫-প্রশ্নের কুইজ' : '5-Number Quiz'}
          </button>
        </div>
      }
    >
      {mode === 'chart' ? (
        <div className="space-y-5">
          <div className={`rounded-3xl ${meta.pastelBg} border-2 ${meta.borderClass} p-6 flex flex-col sm:flex-row items-center justify-between gap-4`}>
            <div className="flex items-center gap-5">
              <div className="w-24 h-24 rounded-3xl bg-white flex items-center justify-center font-display text-5xl font-extrabold text-[#D94A2B] shadow-xs">
                {selectedItem.numeral}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500">
                  {language === 'hi' ? `संख्या ${selectedItem.value}` : language === 'as' ? `সংখ্যা ${selectedItem.value}` : language === 'bn' ? `সংখ্যা ${selectedItem.value}` : `Number ${selectedItem.value}`}
                </p>
                <p className="font-display text-3xl font-extrabold text-slate-900">
                  {selectedItem.word}
                </p>
                <p className="text-sm font-bold text-slate-600">
                  ({selectedItem.pronunciation})
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => speakText(selectedItem.word, speechLang)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>{language === 'hi' ? 'उच्चारण सुनें' : language === 'as' ? 'উচ্চাৰণ শুনক' : language === 'bn' ? 'উচ্চারণ শোনো' : 'Hear Pronunciation'}</span>
            </button>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
            {list.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => {
                  setSelectedVal(item.value);
                  playGentleTone(340 + item.value * 16, 140);
                  speakText(item.word, speechLang);
                }}
                className={`rounded-2xl border-2 p-3 text-center transition-all ${
                  selectedVal === item.value
                    ? 'bg-[#FFF9EC] border-[#D94A2B] shadow-xs'
                    : 'bg-white border-slate-200 hover:border-amber-300'
                }`}
              >
                <span className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 block">
                  {item.numeral}
                </span>
                <span className="text-xs font-bold text-slate-600 block mt-0.5">
                  {item.word} ({item.value})
                </span>
              </button>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setMode('quiz');
                setQIdx(0);
                setScore(0);
                setFeedback('idle');
              }}
              className="px-6 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-sm"
            >
              {language === 'hi' ? '5-प्रश्न संख्या क्विज़ खेलें →' : language === 'as' ? '৫-প্ৰশ্নৰ সংখ্যা কুইজ খেলক →' : language === 'bn' ? '৫-প্রশ্নের সংখ্যা কুইজ খেলো →' : 'Try 5-Number Quiz →'}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-3xl bg-[#FFF9EC] border border-amber-200 p-6 text-center">
            <p className="text-sm font-bold text-amber-900 mb-2">
              {language === 'hi'
                ? 'सही अंक पहचानें:'
                : language === 'as'
                ? 'সঠিক সংখ্যাটো বাছনি কৰক:'
                : language === 'bn'
                ? 'সঠিক সংখ্যাটি বেছে নাও:'
                : 'Tap the matching numeral for:'}
            </p>
            <p className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900">
              {currentQ?.word} <span className="text-2xl text-slate-500">({currentQ?.value})</span>
            </p>
            <p className="text-sm font-bold text-slate-500 mt-1">{currentQ?.pronunciation}</p>
            <button
              type="button"
              onClick={() => currentQ && speakText(currentQ.word, speechLang)}
              className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-amber-200 text-xs font-bold text-amber-900"
            >
              <Volume2 className="w-4 h-4 text-[#D94A2B]" aria-hidden="true" />
              <span>{language === 'hi' ? 'सुनें' : language === 'as' ? 'শুনক' : language === 'bn' ? 'শোনো' : 'Listen'}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {options.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleAnswer(opt.value)}
                className="rounded-2xl bg-white border-2 border-slate-200 hover:border-[#D94A2B] hover:bg-[#FFF9EC] py-6 font-display text-5xl font-extrabold text-slate-900 transition-all"
              >
                {opt.numeral}
              </button>
            ))}
          </div>

          {feedback === 'correct' && (
            <p className="text-center font-display text-lg font-extrabold text-emerald-700">
              ⭐ {language === 'hi' ? 'शाबाश! सही अंक!' : language === 'as' ? 'বঢ়িয়া! শুদ্ধ সংখ্যা!' : language === 'bn' ? 'দারুণ! একদম সঠিক সংখ্যা!' : 'Awesome! Exact match!'}
            </p>
          )}
          {feedback === 'wrong' && (
            <p className="text-center font-bold text-amber-800">
              💛 {language === 'hi' ? 'फिर से कोशिश करें!' : language === 'as' ? 'আকৌ এবাৰ চেষ্টা কৰক!' : language === 'bn' ? 'আবার চেষ্টা করো!' : 'Try another numeral!'}
            </p>
          )}
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// 6. TWO-LETTER WORD BLENDING (HINDI & ASSAMESE — 2 ACTIVITIES)
// =========================================================================
function TwoLetterWordBlendActivity({
  activityId,
  language,
  bestScore,
  onBack,
  onFinish,
}: CommonActivityProps & {
  activityId: 'act-hindi-two-letter-words' | 'act-assamese-two-letter-words';
}) {
  const meta = getActivityMeta(activityId);
  const isHindi = activityId === 'act-hindi-two-letter-words';
  const words = isHindi ? HINDI_TWO_LETTER_WORDS : ASSAMESE_TWO_LETTER_WORDS;
  const speechLang: Language = isHindi ? 'hi' : 'as';

  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [completed, setCompleted] = useState(false);

  const current = words[idx];
  const options = useMemo(
    () => deterministicShuffle([current.word, ...current.distractors], idx * 17 + 5),
    [current, idx]
  );

  const reset = () => {
    setIdx(0);
    setScore(0);
    setFeedback('idle');
    setCompleted(false);
  };

  const handlePick = (pickedWord: string) => {
    if (feedback !== 'idle') return;
    if (pickedWord === current.word) {
      const nextScore = score + 1;
      setScore(nextScore);
      setFeedback('correct');
      playGentleTone(660, 220);
      speakText(current.word, speechLang);
      setTimeout(() => {
        if (idx + 1 >= words.length) {
          setCompleted(true);
          onFinish(nextScore, words.length);
        } else {
          setIdx((i) => i + 1);
          setFeedback('idle');
        }
      }, 900);
    } else {
      setFeedback('wrong');
      playGentleTone(250, 150);
      setTimeout(() => setFeedback('idle'), 700);
    }
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={score}
      total={words.length}
      currentStep={idx + 1}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={reset}
    >
      <div className="space-y-6">
        <div className={`rounded-3xl ${meta.pastelBg} border-2 ${meta.borderClass} p-6 sm:p-8 text-center`}>
          <div className="text-6xl mb-3" aria-hidden="true">
            {current.emoji}
          </div>
          <p className="text-sm font-bold text-slate-600 mb-4">{tText(current.meaning, language)}</p>
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span className="w-20 h-20 rounded-2xl bg-white border-2 border-slate-200 flex items-center justify-center font-display text-4xl font-extrabold text-slate-900 shadow-xs">
              {current.first}
            </span>
            <span className="font-display text-3xl font-extrabold text-[#D94A2B]">+</span>
            <span className="w-20 h-20 rounded-2xl bg-white border-2 border-slate-200 flex items-center justify-center font-display text-4xl font-extrabold text-slate-900 shadow-xs">
              {current.second}
            </span>
            <span className="font-display text-3xl font-extrabold text-[#D94A2B]">=</span>
            <span className="w-24 h-20 rounded-2xl bg-[#FFF9EC] border-2 border-dashed border-[#D94A2B] flex items-center justify-center font-display text-3xl font-extrabold text-[#D94A2B]">
              {feedback === 'correct' ? current.word : '?'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => speakText(current.word, speechLang)}
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800"
          >
            <Volume2 className="w-4 h-4 text-[#D94A2B]" aria-hidden="true" />
            <span>{language === 'hi' ? 'शब्द सुनें' : language === 'as' ? 'শব্দ শুনক' : language === 'bn' ? 'শব্দ শোনো' : 'Hear Word'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {options.map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => handlePick(w)}
              className="rounded-2xl bg-white border-2 border-slate-200 hover:border-[#D94A2B] hover:bg-[#FFF9EC] py-5 font-display text-3xl font-extrabold text-slate-900 transition-all"
            >
              {w}
            </button>
          ))}
        </div>

        {feedback === 'correct' && (
          <p className="text-center font-display text-lg font-extrabold text-emerald-700">
            ⭐ {current.first} + {current.second} = {current.word}!
          </p>
        )}
        {feedback === 'wrong' && (
          <p className="text-center font-bold text-amber-800">
            💛{' '}
            {language === 'hi'
              ? 'दोनों अक्षरों को जोड़कर फिर से देखें!'
              : language === 'as'
              ? 'দুটা আখৰ একেলগ কৰি আকৌ চাওক!'
              : language === 'bn'
              ? 'দুটি অক্ষর একসাথে জুড়ে আবার দেখো!'
              : 'Blend the two letters together and try again!'}
          </p>
        )}
      </div>
    </GameArena>
  );
}

// =========================================================================
// 7. ENGLISH SIGHT WORDS FLASH & SPOT (1 ACTIVITY)
// =========================================================================
function SightWordsFlashActivity({
  language,
  bestScore,
  onBack,
  onFinish,
}: CommonActivityProps) {
  const meta = getActivityMeta('act-english-sight-words');
  const [mode, setMode] = useState<'flash' | 'spot'>('flash');
  const [cardIdx, setCardIdx] = useState(0);
  const [qIdx, setQIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [completed, setCompleted] = useState(false);

  const flashItem = ENGLISH_SIGHT_WORDS[cardIdx];
  const quizItem = ENGLISH_SIGHT_WORDS[qIdx];
  const quizOptions = useMemo(
    () => pickQuizChoices(ENGLISH_SIGHT_WORDS, quizItem, qIdx * 19 + 3, 4),
    [quizItem, qIdx]
  );

  const reset = () => {
    setMode('flash');
    setCardIdx(0);
    setQIdx(0);
    setScore(0);
    setFeedback('idle');
    setCompleted(false);
  };

  const handleSpot = (pickedWord: string) => {
    if (feedback !== 'idle') return;
    if (pickedWord === quizItem.word) {
      const next = score + 1;
      setScore(next);
      setFeedback('correct');
      playGentleTone(660, 200);
      speakText(quizItem.sentence, 'en');
      setTimeout(() => {
        if (qIdx + 1 >= ENGLISH_SIGHT_WORDS.length) {
          setCompleted(true);
          onFinish(next, ENGLISH_SIGHT_WORDS.length);
        } else {
          setQIdx((i) => i + 1);
          setFeedback('idle');
        }
      }, 950);
    } else {
      setFeedback('wrong');
      playGentleTone(250, 150);
      setTimeout(() => setFeedback('idle'), 700);
    }
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={mode === 'spot' ? score : cardIdx + 1}
      total={ENGLISH_SIGHT_WORDS.length}
      currentStep={mode === 'spot' ? qIdx + 1 : cardIdx + 1}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={reset}
      extraControls={
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('flash')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
              mode === 'flash'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            {language === 'hi' ? 'फ़्लैश कार्ड' : language === 'as' ? 'ফ্লেছ কাৰ্ড' : language === 'bn' ? 'ফ্ল্যাশ কার্ড' : 'Flash Cards'}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('spot');
              setQIdx(0);
              setScore(0);
              setFeedback('idle');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
              mode === 'spot'
                ? 'bg-[#D94A2B] text-white border-[#D94A2B]'
                : 'bg-[#FFF9EC] text-amber-950 border-amber-200'
            }`}
          >
            {language === 'hi' ? 'शब्द पहचानें' : language === 'as' ? 'শব্দ চিনক' : language === 'bn' ? 'শব্দ খোঁজো' : 'Spot the Word'}
          </button>
        </div>
      }
    >
      {mode === 'flash' ? (
        <div className="space-y-5">
          <div className="rounded-3xl bg-[#EDE9FE] border-2 border-violet-200 p-8 text-center">
            <span className="text-5xl block mb-2" aria-hidden="true">
              {flashItem.emoji}
            </span>
            <p className="font-display text-5xl sm:text-6xl font-extrabold text-slate-900 tracking-wide">
              {flashItem.word}
            </p>
            <p className="mt-3 text-lg font-bold text-violet-950">“{flashItem.sentence}”</p>
            <p className="mt-1 text-sm font-medium text-slate-600">{tText(flashItem.meaning, language)}</p>
            <button
              type="button"
              onClick={() => speakText(`${flashItem.word}. ${flashItem.sentence}`, 'en')}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'शब्द और वाक्य सुनें'
                  : language === 'as'
                  ? 'শব্দ আৰু বাক্য শুনক'
                  : language === 'bn'
                  ? 'শব্দ ও বাক্য শোনো'
                  : 'Hear Word & Sentence'}
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              {ENGLISH_SIGHT_WORDS.map((sw, i) => (
                <button
                  key={sw.word}
                  type="button"
                  onClick={() => {
                    setCardIdx(i);
                    speakText(sw.word, 'en');
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-extrabold border ${
                    i === cardIdx
                      ? 'bg-[#D94A2B] text-white border-[#D94A2B]'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
                  }`}
                >
                  {sw.word}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setMode('spot');
                setQIdx(0);
                setScore(0);
                setFeedback('idle');
                speakText(ENGLISH_SIGHT_WORDS[0].word, 'en');
              }}
              className="px-5 py-2.5 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-sm"
            >
              {language === 'hi'
                ? 'शब्द खोज अभ्यास शुरू करें →'
                : language === 'as'
                ? 'শব্দ চিনাক্ত অনুশীলন আৰম্ভ কৰক →'
                : language === 'bn'
                ? 'শব্দ খোঁজার অনুশীলন শুরু করো →'
                : 'Start Spot-the-Word Check →'}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-3xl bg-[#FFF9EC] border border-amber-200 p-6 text-center">
            <span className="text-5xl block mb-2" aria-hidden="true">
              {quizItem.emoji}
            </span>
            <p className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
              {quizItem.sentence.replace(quizItem.word, '______')}
            </p>
            <p className="text-sm text-slate-600 mt-1">{tText(quizItem.meaning, language)}</p>
            <button
              type="button"
              onClick={() => speakText(quizItem.word, 'en')}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-amber-200 text-xs font-bold text-amber-900"
            >
              <Volume2 className="w-4 h-4 text-[#D94A2B]" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'दृष्टि शब्द सुनें'
                  : language === 'as'
                  ? 'শব্দটো শুনক'
                  : language === 'bn'
                  ? 'শব্দটি শোনো'
                  : 'Hear the Sight Word'}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {quizOptions.map((opt) => (
              <button
                key={opt.word}
                type="button"
                onClick={() => handleSpot(opt.word)}
                className="rounded-2xl bg-white border-2 border-slate-200 hover:border-[#D94A2B] hover:bg-[#FFF9EC] py-5 font-display text-2xl font-extrabold text-slate-900"
              >
                {opt.word}
              </button>
            ))}
          </div>

          {feedback === 'correct' && (
            <p className="text-center font-display text-lg font-extrabold text-emerald-700">
              ⭐ {language === 'hi' ? 'शाबाश!' : language === 'as' ? 'বঢ়িয়া!' : language === 'bn' ? 'দারুণ!' : 'Brilliant!'} “{quizItem.sentence}”
            </p>
          )}
          {feedback === 'wrong' && (
            <p className="text-center font-bold text-amber-800">
              💛{' '}
              {language === 'hi'
                ? '“शब्द सुनें” पर टैप करें और दूसरा कार्ड आज़माएँ!'
                : language === 'as'
                ? '“শব্দটো শুনক” টেপ কৰি আন এখন কাৰ্ড চেষ্টা কৰক!'
                : language === 'bn'
                ? '“শব্দটি শোনো” ট্যাপ করে অন্য কার্ডটি চেষ্টা করো!'
                : 'Tap “Hear the Sight Word” and try another card!'}
            </p>
          )}
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// 8. MAGIC PAINT COLOUR MIXING LAB (1 ACTIVITY)
// =========================================================================
function ColorMixingLabActivity({
  language,
  bestScore,
  onBack,
  onFinish,
}: CommonActivityProps) {
  const meta = getActivityMeta('act-color-mixing-lab');
  const [selectedPaints, setSelectedPaints] = useState<string[]>([]);
  const [discoveredKeys, setDiscoveredKeys] = useState<string[]>([]);
  const [lastRecipe, setLastRecipe] = useState<(typeof COLOR_MIX_RECIPES)[number] | null>(null);
  const [completed, setCompleted] = useState(false);

  const reset = () => {
    setSelectedPaints([]);
    setDiscoveredKeys([]);
    setLastRecipe(null);
    setCompleted(false);
  };

  const handlePourPaint = (paintId: string) => {
    if (selectedPaints.includes(paintId)) return;
    playGentleTone(420, 150);

    if (selectedPaints.length === 0) {
      setSelectedPaints([paintId]);
      setLastRecipe(null);
      return;
    }

    const first = selectedPaints[0];
    const recipe = resolveColorMix(first, paintId);
    setSelectedPaints([first, paintId]);
    if (recipe) {
      setLastRecipe(recipe);
      const key = [...recipe.pair].sort().join('+');
      playGentleTone(660, 240);
      speakText(tText(recipe.resultName, language), language);
      if (!discoveredKeys.includes(key)) {
        const nextDiscovered = [...discoveredKeys, key];
        setDiscoveredKeys(nextDiscovered);
        if (nextDiscovered.length === COLOR_MIX_RECIPES.length) {
          setTimeout(() => {
            setCompleted(true);
            onFinish(COLOR_MIX_RECIPES.length, COLOR_MIX_RECIPES.length);
          }, 1100);
        }
      }
    }
  };

  const bowlHex = lastRecipe
    ? lastRecipe.resultHex
    : selectedPaints.length === 1
    ? PAINT_BOTTLES.find((p) => p.id === selectedPaints[0])?.hex ?? '#FFF9EC'
    : '#FFF9EC';

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={discoveredKeys.length}
      total={COLOR_MIX_RECIPES.length}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={reset}
    >
      <div className="space-y-6">
        {/* Paint Bottles */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {PAINT_BOTTLES.map((bottle) => {
            const isPicked = selectedPaints.includes(bottle.id);
            return (
              <button
                key={bottle.id}
                type="button"
                onClick={() => {
                  if (selectedPaints.length >= 2) {
                    setSelectedPaints([bottle.id]);
                    setLastRecipe(null);
                    playGentleTone(420, 150);
                  } else {
                    handlePourPaint(bottle.id);
                  }
                }}
                className={`rounded-2xl border-2 p-4 flex flex-col items-center gap-2 transition-all ${
                  isPicked
                    ? 'border-slate-900 bg-[#FFF9EC] scale-[1.02] shadow-sm'
                    : 'border-slate-200 bg-white hover:border-amber-300'
                }`}
              >
                <span
                  className="w-14 h-14 rounded-2xl border-2 border-slate-300 shadow-inner block"
                  style={{ backgroundColor: bottle.hex }}
                  aria-hidden="true"
                />
                <span className="font-display text-base font-extrabold text-slate-900">
                  {tText(bottle.label, language)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mixing Bowl */}
        <div className="rounded-3xl bg-slate-50 border-2 border-slate-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div
              className="w-28 h-28 rounded-full border-4 border-white shadow-md flex items-center justify-center text-4xl transition-colors duration-500"
              style={{ backgroundColor: bowlHex }}
            >
              {lastRecipe ? lastRecipe.emoji : '🎨'}
            </div>
            <div>
              {lastRecipe ? (
                <>
                  <p className="text-xs font-extrabold uppercase tracking-wide text-emerald-700">
                    {language === 'hi' ? 'नया रंग बना!' : language === 'as' ? 'নতুন ৰং তৈয়াৰ হ’ল!' : language === 'bn' ? 'নতুন রঙ তৈরি হয়েছে!' : 'New Colour Created!'}
                  </p>
                  <h2 className="font-display text-3xl font-extrabold text-slate-900">
                    {tText(lastRecipe.resultName, language)}
                  </h2>
                </>
              ) : (
                <>
                  <p className="font-display text-xl font-extrabold text-slate-800">
                    {selectedPaints.length === 1
                      ? language === 'hi'
                        ? 'अब एक और रंग की बोतल चुनें!'
                        : language === 'as'
                        ? 'এতিয়া আন এটা ৰং বাছনি কৰক!'
                        : language === 'bn'
                        ? 'এখন আরও একটি রঙের বোতল বেছে নাও!'
                        : 'Now tap a 2nd paint bottle to mix!'
                      : language === 'hi'
                      ? 'कोई भी 2 रंग चुनकर मिलाएँ'
                      : language === 'as'
                      ? 'যিকোনো ২টা ৰং বাছনি কৰি মিহলাওক'
                      : language === 'bn'
                      ? 'যেকোনো ২টি রঙ বেছে মেশাও'
                      : 'Tap any 2 paint bottles to pour & mix'}
                  </p>
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setSelectedPaints([]);
              setLastRecipe(null);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white border border-slate-200 hover:bg-amber-50 text-xs font-bold text-slate-800"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>{language === 'hi' ? 'कटोरा साफ़ करें' : language === 'as' ? 'বাটি পৰিষ্কাৰ কৰক' : language === 'bn' ? 'বাটি পরিষ্কার করো' : 'Clear Bowl'}</span>
          </button>
        </div>

        {/* Recipe Discovery Shelf */}
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500 mb-2.5">
            {language === 'hi'
              ? `खोजे गए रंग (${discoveredKeys.length} / ${COLOR_MIX_RECIPES.length})`
              : language === 'as'
              ? `আৱিষ্কাৰ কৰা ৰং (${discoveredKeys.length} / ${COLOR_MIX_RECIPES.length})`
              : language === 'bn'
              ? `আবিষ্কৃত রঙ (${discoveredKeys.length} / ${COLOR_MIX_RECIPES.length})`
              : `Discovered Colour Recipes (${discoveredKeys.length} / ${COLOR_MIX_RECIPES.length})`}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {COLOR_MIX_RECIPES.map((r) => {
              const key = [...r.pair].sort().join('+');
              const found = discoveredKeys.includes(key);
              return (
                <div
                  key={key}
                  className={`rounded-2xl border p-3 flex items-center gap-3 ${
                    found ? 'bg-white border-emerald-200' : 'bg-slate-50 border-slate-200 opacity-60'
                  }`}
                >
                  <span
                    className="w-9 h-9 rounded-xl border border-slate-200 shrink-0 flex items-center justify-center text-lg"
                    style={{ backgroundColor: found ? r.resultHex : '#E2E8F0' }}
                  >
                    {found ? r.emoji : '?'}
                  </span>
                  <span className="font-display text-sm font-extrabold text-slate-800">
                    {found ? tText(r.resultName, language) : '???'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </GameArena>
  );
}

// =========================================================================
// 9. RAINBOW XYLOPHONE & GUIDED MELODIES (1 ACTIVITY)
// =========================================================================
function RainbowXylophoneActivity({
  language,
  bestScore,
  onBack,
  onFinish,
}: CommonActivityProps) {
  const meta = getActivityMeta('act-rhythm-xylophone');
  const [melodyIdx, setMelodyIdx] = useState<number>(0);
  const [freePlay, setFreePlay] = useState(false);
  const [noteStep, setNoteStep] = useState(0);
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const melody = XYLOPHONE_MELODIES[melodyIdx];
  const expectedNote = !freePlay ? melody.notes[noteStep] : null;

  const reset = () => {
    setNoteStep(0);
    setActiveNote(null);
    setCompleted(false);
  };

  const handleTapKey = (note: string, freq: number) => {
    setActiveNote(note);
    playGentleTone(freq, 300);
    setTimeout(() => setActiveNote(null), 220);

    if (freePlay) return;

    if (note === expectedNote) {
      const nextStep = noteStep + 1;
      setNoteStep(nextStep);
      if (nextStep >= melody.notes.length) {
        setTimeout(() => {
          setCompleted(true);
          onFinish(melody.notes.length, melody.notes.length);
        }, 650);
      }
    }
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={freePlay ? 8 : noteStep}
      total={freePlay ? 8 : melody.notes.length}
      currentStep={freePlay ? undefined : Math.min(noteStep + 1, melody.notes.length)}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={reset}
    >
      <div className="space-y-6">
        {/* Melody Selector */}
        <div className="flex flex-wrap items-center gap-2">
          {XYLOPHONE_MELODIES.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setFreePlay(false);
                setMelodyIdx(idx);
                setNoteStep(0);
                setCompleted(false);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
                !freePlay && melodyIdx === idx
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
              }`}
            >
              <Music className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{tText(m.title, language)}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setFreePlay(true);
              setCompleted(false);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-colors ${
              freePlay
                ? 'bg-[#D94A2B] text-white border-[#D94A2B]'
                : 'bg-[#FFF9EC] text-amber-950 border-amber-200 hover:bg-amber-100'
            }`}
          >
            🎹 {language === 'hi' ? 'फ्री प्ले मोड' : language === 'as' ? 'মুক্ত বাদন' : language === 'bn' ? 'মুক্ত বাজানো' : 'Free Play Mode'}
          </button>
        </div>

        {/* Guided Melody Sheet */}
        {!freePlay && (
          <div className="rounded-2xl bg-[#FFF9EC] border border-amber-200 p-4 flex flex-wrap items-center justify-center gap-2">
            {melody.notes.map((n, i) => {
              const done = i < noteStep;
              const current = i === noteStep;
              return (
                <span
                  key={`${n}-${i}`}
                  className={`w-10 h-10 rounded-xl font-display font-extrabold text-sm flex items-center justify-center border-2 transition-all ${
                    done
                      ? 'bg-emerald-100 border-emerald-400 text-emerald-900'
                      : current
                      ? 'bg-[#D94A2B] border-[#D94A2B] text-white scale-110 shadow-sm'
                      : 'bg-white border-slate-200 text-slate-500'
                  }`}
                >
                  {n}
                </span>
              );
            })}
          </div>
        )}

        {/* 8-Bar Rainbow Xylophone */}
        <div className="rounded-3xl bg-amber-50/70 border-2 border-amber-200 p-4 sm:p-6">
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5 items-end min-h-[240px]">
            {XYLOPHONE_KEYS.map((k) => {
              const isTarget = expectedNote === k.note;
              const isPressed = activeNote === k.note;
              return (
                <button
                  key={k.note}
                  type="button"
                  onClick={() => handleTapKey(k.note, k.freq)}
                  className={`${k.color} ${k.heightClass} rounded-2xl text-white font-display font-extrabold flex flex-col items-center justify-between py-3 px-2 shadow-sm transition-transform ${
                    isTarget ? 'ring-4 ring-slate-900 scale-[1.03]' : ''
                  } ${isPressed ? 'scale-95 brightness-110' : ''}`}
                >
                  <span className="w-3 h-3 rounded-full bg-white/70" aria-hidden="true" />
                  <div className="text-center">
                    <span className="text-lg sm:text-xl block leading-none">{k.note}</span>
                    <span className="text-[11px] font-bold opacity-90">{k.label}</span>
                  </div>
                  <span className="w-3 h-3 rounded-full bg-white/70" aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </GameArena>
  );
}

// =========================================================================
// UNIFIED ROUTER FOR ALL 30 NEW ACTIVITIES
// =========================================================================
export function NewActivityRouter({
  activityId,
  language,
  bestScore,
  onBack,
  onFinish,
}: CommonActivityProps & { activityId: NewActivityId }) {
  const common = { language, bestScore, onBack, onFinish };

  if (activityId in DISCOVERY_BOARDS) {
    return (
      <DiscoveryBoardActivity
        activityId={activityId as DiscoveryBoardId}
        {...common}
      />
    );
  }
  if (activityId in SEQUENCE_ACTIVITIES) {
    return (
      <SequenceBuilderActivity
        activityId={activityId as SequenceActivityId}
        {...common}
      />
    );
  }
  if (activityId in SCENARIO_ACTIVITIES) {
    return (
      <ScenarioChoiceActivity
        activityId={activityId as ScenarioActivityId}
        {...common}
      />
    );
  }

  switch (activityId) {
    case 'act-feelings-emotions':
      return <FeelingsBreathingActivity {...common} />;
    case 'act-hindi-numbers':
    case 'act-assamese-numbers':
      return <RegionalNumbersActivity activityId={activityId} {...common} />;
    case 'act-hindi-two-letter-words':
    case 'act-assamese-two-letter-words':
      return <TwoLetterWordBlendActivity activityId={activityId} {...common} />;
    case 'act-english-sight-words':
      return <SightWordsFlashActivity {...common} />;
    case 'act-color-mixing-lab':
      return <ColorMixingLabActivity {...common} />;
    case 'act-rhythm-xylophone':
      return <RainbowXylophoneActivity {...common} />;
  }
}
