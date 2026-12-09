import React, { useMemo, useState } from 'react';
import { Lightbulb, Sparkles, TrendingDown, TrendingUp } from 'lucide-react';
import { AdaptiveTier, Language, tText } from '../../types/learning';
import {
  AdaptiveDomainId,
  AdaptiveQuestion,
  computeAdaptiveStep,
  createInitialAdaptiveState,
  getTierLabel,
  pickAdaptiveQuestion,
} from '../../data/adaptiveEngine';
import { getActivityById } from '../../data/activitiesCatalog';
import { GameArena } from './GameArena';
import { playGentleTone, speakText } from '../../utils/speechAndAudio';

interface AdaptiveGameProps {
  language: Language;
  bestScore?: number;
  onBack: () => void;
  onComplete: (score: number, total: number) => void;
}

const TOTAL_ADAPTIVE_QUESTIONS = 6;

const TIER_STYLES: Record<AdaptiveTier, { badge: string; bar: string }> = {
  1: {
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    bar: 'bg-emerald-400',
  },
  2: {
    badge: 'bg-amber-50 text-amber-900 border-amber-200',
    bar: 'bg-amber-400',
  },
  3: {
    badge: 'bg-violet-50 text-violet-900 border-violet-200',
    bar: 'bg-violet-500',
  },
};

function AdaptiveGameRunner({
  domain,
  language,
  bestScore,
  onBack,
  onComplete,
}: AdaptiveGameProps & { domain: AdaptiveDomainId }) {
  const meta = getActivityById(domain);

  const [adaptiveState, setAdaptiveState] = useState(() => createInitialAdaptiveState(1));
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [usedIds, setUsedIds] = useState<string[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<AdaptiveQuestion>(() =>
    pickAdaptiveQuestion(domain, 1, new Set<string>())
  );
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [levelNotice, setLevelNotice] = useState<'up' | 'down' | null>(null);
  const [completed, setCompleted] = useState(false);

  const tierLabel = useMemo(
    () => getTierLabel(adaptiveState.tier, language),
    [adaptiveState.tier, language]
  );

  const handleRestart = () => {
    const fresh = createInitialAdaptiveState(1);
    const firstQ = pickAdaptiveQuestion(domain, 1, new Set<string>());
    setAdaptiveState(fresh);
    setStep(0);
    setScore(0);
    setUsedIds([firstQ.id]);
    setCurrentQuestion(firstQ);
    setSelectedIndex(null);
    setShowHint(false);
    setLevelNotice(null);
    setCompleted(false);
  };

  const handleSelectOption = (optionIdx: number) => {
    if (selectedIndex !== null) return;
    setSelectedIndex(optionIdx);

    const isCorrect = optionIdx === currentQuestion.correctIndex;
    const nextScore = isCorrect ? score + 1 : score;
    setScore(nextScore);

    if (isCorrect) {
      playGentleTone(660, 140);
    } else {
      playGentleTone(280, 140);
    }

    const transition = computeAdaptiveStep(adaptiveState, isCorrect);
    setAdaptiveState(transition.nextState);
    if (transition.direction === 'up' || transition.direction === 'down') {
      setLevelNotice(transition.direction);
    } else {
      setLevelNotice(null);
    }

    const nextUsed = Array.from(new Set([...usedIds, currentQuestion.id]));
    setUsedIds(nextUsed);
  };

  const handleNext = () => {
    if (step + 1 >= TOTAL_ADAPTIVE_QUESTIONS) {
      setCompleted(true);
      onComplete(score, TOTAL_ADAPTIVE_QUESTIONS);
      return;
    }

    const nextQ = pickAdaptiveQuestion(domain, adaptiveState.tier, new Set(usedIds));
    setStep((prev) => prev + 1);
    setCurrentQuestion(nextQ);
    setSelectedIndex(null);
    setShowHint(false);
    setLevelNotice(null);
  };

  const uiText = {
    hintBtn:
      language === 'hi' ? 'संकेत देखें' : language === 'as' ? 'ইংগিত চাওক' : language === 'bn' ? 'ইঙ্গিত দেখো' : 'Show Clue',
    nextBtn:
      step + 1 >= TOTAL_ADAPTIVE_QUESTIONS
        ? language === 'hi'
          ? 'परिणाम देखें'
          : language === 'as'
          ? 'ফলাফল চাওক'
          : language === 'bn'
          ? 'ফলাফল দেখো'
          : 'See Results'
        : language === 'hi'
        ? 'अगला सवाल'
        : language === 'as'
        ? 'পৰৱৰ্তী প্ৰশ্ন'
        : language === 'bn'
        ? 'পরবর্তী প্রশ্ন'
        : 'Next Question',
    levelUp:
      language === 'hi'
        ? `शानदार! स्तर बढ़कर ${tierLabel} हो गया!`
        : language === 'as'
        ? `বঢ়িয়া! স্তৰ উন্নীত হৈ ${tierLabel} হ’ল!`
        : language === 'bn'
        ? `দারুণ! স্তর বেড়ে ${tierLabel} হয়েছে!`
        : `Level Up! Now exploring ${tierLabel}!`,
    levelDown:
      language === 'hi'
        ? `कोई बात नहीं — चलिए ${tierLabel} में अभ्यास करें!`
        : language === 'as'
        ? `চিন্তা নাই — আহক ${tierLabel} ত অনুশীলন কৰোঁ!`
        : language === 'bn'
        ? `কোনো চিন্তা নেই — চলো ${tierLabel}-এ অনুশীলন করি!`
        : `Gentle step back to ${tierLabel} with helpful clues!`,
    correctTitle:
      language === 'hi'
        ? 'बहुत बढ़िया! सही उत्तर!'
        : language === 'as'
        ? 'অতি সুন্দৰ! শুদ্ধ উত্তৰ!'
        : language === 'bn'
        ? 'খুব সুন্দর! একদম সঠিক উত্তর!'
        : 'Great thinking! Spot on!',
    tryAgainTitle:
      language === 'hi'
        ? 'अच्छा प्रयास! सही उत्तर देखें:'
        : language === 'as'
        ? 'ভাল চেষ্টা! শুদ্ধ উত্তৰটো চাওক:'
        : language === 'bn'
        ? 'ভালো চেষ্টা! সঠিক উত্তরটি দেখে নাও:'
        : 'Good effort! Here is why:',
    highestReached:
      language === 'hi'
        ? 'उच्चतम स्तर पहुँचा'
        : language === 'as'
        ? 'সৰ্বোচ্চ স্তৰ'
        : language === 'bn'
        ? 'সর্বোচ্চ স্তর'
        : 'Highest Tier Reached',
    readAloud:
      language === 'hi' ? 'सुनें' : language === 'as' ? 'শুনক' : language === 'bn' ? 'শোনো' : 'Read Aloud',
  };

  const tierStyle = TIER_STYLES[adaptiveState.tier];

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={score}
      total={TOTAL_ADAPTIVE_QUESTIONS}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
      extraControls={
        <div className="flex flex-col items-end gap-1.5">
          <span
            data-testid="adaptive-tier-badge"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-extrabold ${tierStyle.badge}`}
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{tierLabel}</span>
          </span>
          <div className="flex items-center gap-1" aria-label={`Adaptive level ${adaptiveState.tier} of 3`}>
            {([1, 2, 3] as AdaptiveTier[]).map((tNum) => (
              <span
                key={tNum}
                className={`h-1.5 w-7 rounded-full transition-colors ${
                  tNum <= adaptiveState.tier ? tierStyle.bar : 'bg-slate-200'
                }`}
              />
            ))}
          </div>
        </div>
      }
    >
      {/* Highest Tier Banner if needed */}
      <div className="max-w-3xl mx-auto space-y-5">
        {levelNotice && (
          <div
            role="status"
            className={`rounded-2xl border px-4 py-3 text-sm font-bold flex items-center gap-2.5 ${
              levelNotice === 'up'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-sky-50 border-sky-200 text-sky-900'
            }`}
          >
            {levelNotice === 'up' ? (
              <TrendingUp className="w-4 h-4 shrink-0 text-emerald-600" aria-hidden="true" />
            ) : (
              <TrendingDown className="w-4 h-4 shrink-0 text-sky-600" aria-hidden="true" />
            )}
            <span>{levelNotice === 'up' ? uiText.levelUp : uiText.levelDown}</span>
          </div>
        )}

        {/* Question Card */}
        <div className="rounded-3xl bg-[#FFFDF8] border border-amber-200/80 p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex items-center gap-3">
              <span className="text-4xl" aria-hidden="true">
                {currentQuestion.emoji}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {uiText.highestReached}: {getTierLabel(adaptiveState.highestTierReached, language)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => speakText(tText(currentQuestion.prompt, language), language)}
                className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-amber-50 text-xs font-bold text-slate-700 transition-colors"
              >
                🔊 {uiText.readAloud}
              </button>
              {selectedIndex === null && (
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 hover:bg-amber-100 text-xs font-bold text-amber-900 transition-colors"
                >
                  <Lightbulb className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{uiText.hintBtn}</span>
                </button>
              )}
            </div>
          </div>

          {currentQuestion.passage && (
            <div className="mb-4 rounded-2xl bg-white border border-slate-200 p-4 text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              {tText(currentQuestion.passage, language)}
            </div>
          )}

          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
            {tText(currentQuestion.prompt, language)}
          </h2>

          {showHint && selectedIndex === null && (
            <div className="mt-4 rounded-2xl bg-amber-50/90 border border-amber-200 px-4 py-3 text-sm font-medium text-amber-950 flex items-start gap-2">
              <span aria-hidden="true">💡</span>
              <span>{tText(currentQuestion.hint, language)}</span>
            </div>
          )}
        </div>

        {/* Large Touch-Friendly Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {currentQuestion.options.map((opt, idx) => {
            const isChosen = selectedIndex === idx;
            const isRight = idx === currentQuestion.correctIndex;
            let buttonStyle =
              'bg-white border-slate-200 text-slate-900 hover:border-amber-400 hover:bg-amber-50/60';

            if (selectedIndex !== null) {
              if (isRight) {
                buttonStyle = 'bg-emerald-50 border-emerald-400 text-emerald-950 ring-2 ring-emerald-200';
              } else if (isChosen && !isRight) {
                buttonStyle = 'bg-rose-50 border-rose-300 text-rose-900';
              } else {
                buttonStyle = 'bg-slate-50 border-slate-200 text-slate-400';
              }
            }

            return (
              <button
                key={`${currentQuestion.id}-opt-${idx}`}
                type="button"
                disabled={selectedIndex !== null}
                onClick={() => handleSelectOption(idx)}
                data-correct={isRight ? 'true' : 'false'}
                className={`min-h-[64px] px-5 py-4 rounded-2xl border-2 text-left font-bold text-base sm:text-lg transition-all flex items-center justify-between gap-3 ${buttonStyle}`}
              >
                <span>{tText(opt, language)}</span>
                {selectedIndex !== null && isRight && <span aria-hidden="true">✅</span>}
                {selectedIndex !== null && isChosen && !isRight && <span aria-hidden="true">💭</span>}
              </button>
            );
          })}
        </div>

        {/* Friendly Feedback & Next Step */}
        {selectedIndex !== null && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p
                className={`font-display text-base font-extrabold ${
                  selectedIndex === currentQuestion.correctIndex
                    ? 'text-emerald-700'
                    : 'text-amber-800'
                }`}
              >
                {selectedIndex === currentQuestion.correctIndex
                  ? uiText.correctTitle
                  : uiText.tryAgainTitle}
              </p>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                {tText(currentQuestion.explanation, language)}
              </p>
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="shrink-0 px-6 py-3.5 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-base shadow-sm transition-colors"
            >
              {uiText.nextBtn} →
            </button>
          </div>
        )}
      </div>
    </GameArena>
  );
}

export function AdaptiveMentalMathGame(props: AdaptiveGameProps) {
  return <AdaptiveGameRunner {...props} domain="adaptive-mental-math" />;
}

export function AdaptiveReadingGrammarGame(props: AdaptiveGameProps) {
  return <AdaptiveGameRunner {...props} domain="adaptive-reading-grammar" />;
}

export function AdaptiveFractionsMoneyGame(props: AdaptiveGameProps) {
  return <AdaptiveGameRunner {...props} domain="adaptive-fractions-money" />;
}

export function AdaptiveScienceLogicGame(props: AdaptiveGameProps) {
  return <AdaptiveGameRunner {...props} domain="adaptive-science-logic" />;
}
