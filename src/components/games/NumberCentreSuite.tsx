import React, { useState } from 'react';
import {
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { Difficulty, GameId, Language } from '../../types/learning';
import { TRANSLATIONS } from '../../i18n/translations';
import { getActivityById } from '../../data/activitiesCatalog';
import {
  CountingRange,
  generateBeforeAfterRounds,
  generateClockAndGroupQuestions,
  generateCompareRounds,
  generateCountingQuiz,
  generateMissingNumberRounds,
  generateNumberOrderRounds,
  generateReverseCountingRounds,
  generateSkipCountRounds,
  getCountingRangeNumbers,
  getNumberWord,
} from '../../data/numberCentreLogic';
import { GameArena } from './GameArena';
import { playGentleTone, speakText } from '../../utils/speechAndAudio';

interface CommonGameProps {
  language: Language;
  bestScore?: number;
  onFinish: (score: number, total: number) => void;
  onBack: () => void;
}

function useMeta(id: GameId, language: Language) {
  const item = getActivityById(id);
  return {
    title: item?.title[language] ?? id,
    instruction: item?.instruction[language] ?? '',
    ageRange: item?.ageRange[language] ?? 'Ages 4–8',
    categoryLabel: item?.categoryLabel[language] ?? 'Mathematics',
  };
}

function DifficultyTabs({
  language,
  difficulty,
  onChange,
  labels,
}: {
  language: Language;
  difficulty: Difficulty;
  onChange: (d: Difficulty) => void;
  labels?: Record<Difficulty, string>;
}) {
  const defaults: Record<Difficulty, string> = {
    easy: language === 'hi' ? 'आसान (1–10)' : language === 'as' ? 'সহজ (১–১০)' : language === 'bn' ? 'সহজ (১–১০)' : 'Easy (1–10)',
    medium: language === 'hi' ? 'मध्यम (1–50)' : language === 'as' ? 'মধ্যম (১–৫০)' : language === 'bn' ? 'মধ্যম (১–৫০)' : 'Medium (1–50)',
    hard: language === 'hi' ? 'बड़ा (1–100)' : language === 'as' ? 'কঠিন (১–১০০)' : language === 'bn' ? 'কঠিন (১–১০০)' : 'Hard (1–100)',
  };
  const active = labels ?? defaults;

  return (
    <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-amber-50 border border-amber-200">
      {(['easy', 'medium', 'hard'] as Difficulty[]).map((lvl) => (
        <button
          key={lvl}
          type="button"
          onClick={() => onChange(lvl)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
            difficulty === lvl ? 'bg-[#D94A2B] text-white' : 'text-slate-700 hover:bg-amber-100'
          }`}
        >
          {active[lvl]}
        </button>
      ))}
    </div>
  );
}

// ============================================================================
// 1. COUNTING EXPLORER (1–10, 1–20, 1–50, 1–100 + Interactive Quiz Mode)
// ============================================================================
export function CountingExplorerGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('counting-explorer', language);
  const [range, setRange] = useState<CountingRange>(20);
  const [mode, setMode] = useState<'explore' | 'quiz'>('explore');
  const [activeNum, setActiveNum] = useState<number>(1);
  const [tappedCount, setTappedCount] = useState<number>(0);

  // Quiz state
  const questions = generateCountingQuiz(range);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const numbers = getCountingRangeNumbers(range);
  const q = questions[step] ?? questions[0];

  const handleRangeChange = (next: CountingRange) => {
    setRange(next);
    setActiveNum(1);
    setStep(0);
    setScore(0);
    setSelected(null);
    setCompleted(false);
  };

  const handleTapNumber = (n: number) => {
    setActiveNum(n);
    setTappedCount((c) => c + 1);
    playGentleTone(360 + (n % 10) * 32, 100);
    speakText(getNumberWord(n, language), language);
  };

  const handleQuizAnswer = (opt: number) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === q.target) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
    } else {
      playGentleTone(280, 180);
    }
  };

  const handleNextQuiz = () => {
    if (step + 1 >= questions.length) {
      setCompleted(true);
      onFinish(score, questions.length);
      return;
    }
    setStep((s) => s + 1);
    setSelected(null);
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={mode === 'quiz' ? score : Math.min(tappedCount, 10)}
      total={mode === 'quiz' ? questions.length : 10}
      currentStep={mode === 'quiz' ? step : undefined}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => {
        setStep(0);
        setScore(0);
        setSelected(null);
        setCompleted(false);
      }}
      extraControls={
        <div className="inline-flex gap-1 p-1 rounded-xl bg-amber-50 border border-amber-200">
          <button
            type="button"
            onClick={() => {
              setMode('explore');
              setCompleted(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              mode === 'explore' ? 'bg-[#D94A2B] text-white' : 'text-slate-700 hover:bg-amber-100'
            }`}
          >
            {language === 'hi' ? 'गिनती चार्ट' : language === 'as' ? 'গণনা তালিকা' : language === 'bn' ? 'গণনা চার্ট' : 'Explore Chart'}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('quiz');
              setStep(0);
              setScore(0);
              setSelected(null);
              setCompleted(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              mode === 'quiz' ? 'bg-[#D94A2B] text-white' : 'text-slate-700 hover:bg-amber-100'
            }`}
          >
            {language === 'hi' ? 'क्विज़ खेलें' : language === 'as' ? 'কুইজ খেলক' : language === 'bn' ? 'গণনা কুইজ' : 'Count Quiz'}
          </button>
        </div>
      }
    >
      {/* Range Selector: 1-10, 1-20, 1-50, 1-100 */}
      <div className="flex flex-wrap justify-center gap-2 mb-5">
        {([10, 20, 50, 100] as CountingRange[]).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => handleRangeChange(r)}
            className={`px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors ${
              range === r
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
            }`}
          >
            1 – {r}
          </button>
        ))}
      </div>

      {mode === 'explore' ? (
        <div>
          {/* Spotlight Card */}
          <div className="p-5 rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 mb-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-2xl bg-[#D94A2B] text-white font-display text-4xl font-extrabold flex items-center justify-center shadow-xs">
                {activeNum}
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold text-slate-900">
                  {getNumberWord(activeNum, language)}
                </p>
                {activeNum <= 20 && (
                  <div className="mt-1.5 flex flex-wrap gap-1 max-w-md" aria-hidden="true">
                    {Array.from({ length: activeNum }).map((_, i) => (
                      <span key={i} className="text-lg leading-none">
                        🍎
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => speakText(getNumberWord(activeNum, language), language)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-amber-300 text-amber-900 font-bold text-sm hover:bg-amber-100"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>{language === 'hi' ? 'सुनें' : language === 'as' ? 'শুনক' : language === 'bn' ? 'শোনো' : 'Hear Number'}</span>
            </button>
          </div>

          {/* Interactive 1..Range Grid */}
          <div
            className={`grid gap-2 ${
              range === 10
                ? 'grid-cols-5'
                : range === 20
                ? 'grid-cols-5 sm:grid-cols-10'
                : 'grid-cols-5 sm:grid-cols-10'
            }`}
          >
            {numbers.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => handleTapNumber(n)}
                className={`h-12 rounded-xl border-2 font-display text-lg font-extrabold transition-all ${
                  activeNum === n
                    ? 'bg-[#D94A2B] border-[#D94A2B] text-white scale-105'
                    : n % 10 === 0
                    ? 'bg-amber-50 border-amber-300 text-amber-900 hover:border-[#D94A2B]'
                    : 'bg-white border-slate-200 text-slate-800 hover:border-amber-400'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="max-w-xl mx-auto text-center">
          <div className="p-6 rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 mb-6">
            <p className="text-sm font-bold text-slate-500 mb-2">1 – {range}</p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {q.promptType === 'next'
                ? language === 'hi'
                  ? `${q.target - 1} के ठीक बाद कौन-सी संख्या आती है?`
                  : language === 'as'
                  ? `${q.target - 1}-ৰ ঠিক পাছত কোনটো সংখ্যা আহে?`
                  : language === 'bn'
                  ? `${q.target - 1}-এর ঠিক পরে কোন সংখ্যা আসে?`
                  : `Which number comes right after ${q.target - 1}?`
                : language === 'hi'
                ? `संख्या पहचानें: "${getNumberWord(q.target, language)}"`
                : language === 'as'
                ? `সংখ্যাটো বাছক: "${getNumberWord(q.target, language)}"`
                : language === 'bn'
                ? `সংখ্যাটি বেছে নাও: "${getNumberWord(q.target, language)}"`
                : `Tap the number: "${getNumberWord(q.target, language)}"`}
            </p>
            <button
              type="button"
              onClick={() => speakText(getNumberWord(q.target, language), language)}
              className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-amber-300 text-xs font-bold text-amber-900"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>{language === 'hi' ? 'सुनें' : language === 'as' ? 'শুনক' : language === 'bn' ? 'শোনো' : 'Listen'}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {q.options.map((opt) => {
              const isRight = opt === q.target;
              const isPicked = selected === opt;
              let cls = 'bg-white border-slate-200 hover:border-[#D94A2B]';
              if (selected !== null) {
                if (isRight) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900';
                else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                else cls = 'bg-slate-50 border-slate-200 opacity-60';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={selected !== null}
                  onClick={() => handleQuizAnswer(opt)}
                  className={`h-20 rounded-2xl border-2 font-display text-3xl font-extrabold transition-colors ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-amber-50 border border-amber-200">
              <span className="font-bold text-slate-900">
                {selected === q.target
                  ? TRANSLATIONS[language].gameUi.correctFeedback
                  : `${TRANSLATIONS[language].gameUi.tryAgainFeedback} (${q.target})`}
              </span>
              <button
                type="button"
                onClick={handleNextQuiz}
                className="px-5 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm"
              >
                {TRANSLATIONS[language].gameUi.nextQuestion}
              </button>
            </div>
          )}
        </div>
      )}
    </GameArena>
  );
}

// ============================================================================
// 2. REVERSE COUNTING 100–1 (Rocket Countdown)
// ============================================================================
export function ReverseCountingGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('reverse-counting', language);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const rounds = generateReverseCountingRounds(difficulty);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const r = rounds[step] ?? rounds[0];

  const reset = (d: Difficulty) => {
    setDifficulty(d);
    setStep(0);
    setScore(0);
    setSelected(null);
    setCompleted(false);
  };

  const pick = (opt: number) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === r.answer) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
    } else {
      playGentleTone(280, 180);
    }
  };

  const next = () => {
    if (step + 1 >= rounds.length) {
      setCompleted(true);
      onFinish(score, rounds.length);
      return;
    }
    setStep((s) => s + 1);
    setSelected(null);
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={score}
      total={rounds.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => reset(difficulty)}
      extraControls={
        <DifficultyTabs
          language={language}
          difficulty={difficulty}
          onChange={reset}
          labels={{
            easy: '10 → 1',
            medium: '50 → 1',
            hard: '100 → 1',
          }}
        />
      }
    >
      <div className="max-w-2xl mx-auto text-center">
        <div className="text-4xl mb-2" aria-hidden="true">
          🚀
        </div>
        <p className="font-bold text-slate-600 mb-4">
          {language === 'hi'
            ? 'उल्टी गिनती पूरी करें!'
            : language === 'as'
            ? 'উল্টা গণনা সম্পূৰ্ণ কৰক!'
            : language === 'bn'
            ? 'রকেট ওড়াতে উল্টো গণনা সম্পূর্ণ করো!'
            : 'Count backwards to launch the rocket!'}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-5 rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 mb-6">
          {r.sequence.map((val, idx) => (
            <div
              key={idx}
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 font-display text-2xl sm:text-3xl font-extrabold flex items-center justify-center ${
                val === null
                  ? 'bg-amber-100 border-dashed border-[#D94A2B] text-[#D94A2B]'
                  : 'bg-white border-amber-200 text-slate-900'
              }`}
            >
              {val === null ? (selected !== null ? r.answer : '?') : val}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto">
          {r.options.map((opt) => {
            const isRight = opt === r.answer;
            const isPicked = selected === opt;
            let cls = 'bg-white border-slate-200 hover:border-[#D94A2B]';
            if (selected !== null) {
              if (isRight) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900';
              else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
              else cls = 'bg-slate-50 border-slate-200 opacity-60';
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={selected !== null}
                onClick={() => pick(opt)}
                className={`h-16 rounded-2xl border-2 font-display text-2xl font-extrabold transition-colors ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <span className="font-bold text-slate-900">
              {selected === r.answer
                ? TRANSLATIONS[language].gameUi.correctFeedback
                : `${TRANSLATIONS[language].gameUi.tryAgainFeedback} (${r.answer})`}
            </span>
            <button
              type="button"
              onClick={next}
              className="px-5 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm"
            >
              {TRANSLATIONS[language].gameUi.nextQuestion}
            </button>
          </div>
        )}
      </div>
    </GameArena>
  );
}

// ============================================================================
// 3. MISSING NUMBER STEPPING STONES
// ============================================================================
export function MissingNumberGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('missing-number', language);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const rounds = generateMissingNumberRounds(difficulty);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const r = rounds[step] ?? rounds[0];

  const reset = (d: Difficulty) => {
    setDifficulty(d);
    setStep(0);
    setScore(0);
    setSelected(null);
    setCompleted(false);
  };

  const pick = (opt: number) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === r.answer) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
    } else {
      playGentleTone(280, 180);
    }
  };

  const next = () => {
    if (step + 1 >= rounds.length) {
      setCompleted(true);
      onFinish(score, rounds.length);
      return;
    }
    setStep((s) => s + 1);
    setSelected(null);
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={score}
      total={rounds.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => reset(difficulty)}
      extraControls={<DifficultyTabs language={language} difficulty={difficulty} onChange={reset} />}
    >
      <div className="max-w-2xl mx-auto text-center">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-5 rounded-3xl bg-sky-50 border-2 border-sky-200 mb-6">
          {r.sequence.map((val, idx) => (
            <div
              key={idx}
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 font-display text-2xl sm:text-3xl font-extrabold flex items-center justify-center ${
                val === null
                  ? 'bg-amber-100 border-dashed border-[#D94A2B] text-[#D94A2B]'
                  : 'bg-white border-sky-300 text-slate-900'
              }`}
            >
              {val === null ? (selected !== null ? r.answer : '?') : val}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto">
          {r.options.map((opt) => {
            const isRight = opt === r.answer;
            const isPicked = selected === opt;
            let cls = 'bg-white border-slate-200 hover:border-[#D94A2B]';
            if (selected !== null) {
              if (isRight) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900';
              else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
              else cls = 'bg-slate-50 border-slate-200 opacity-60';
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={selected !== null}
                onClick={() => pick(opt)}
                className={`h-16 rounded-2xl border-2 font-display text-2xl font-extrabold transition-colors ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <span className="font-bold text-slate-900">
              {selected === r.answer
                ? TRANSLATIONS[language].gameUi.correctFeedback
                : `${TRANSLATIONS[language].gameUi.tryAgainFeedback} (${r.answer})`}
            </span>
            <button
              type="button"
              onClick={next}
              className="px-5 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm"
            >
              {TRANSLATIONS[language].gameUi.nextQuestion}
            </button>
          </div>
        )}
      </div>
    </GameArena>
  );
}

// ============================================================================
// 4. ASCENDING & DESCENDING NUMBER ORDERING
// ============================================================================
export function NumberOrderingGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('number-ordering', language);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const rounds = generateNumberOrderRounds(difficulty);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [result, setResult] = useState<boolean | null>(null);
  const [completed, setCompleted] = useState(false);

  const r = rounds[step] ?? rounds[0];

  const reset = (d: Difficulty) => {
    setDifficulty(d);
    setStep(0);
    setScore(0);
    setPicked([]);
    setResult(null);
    setCompleted(false);
  };

  const handleTap = (num: number) => {
    if (result !== null || picked.includes(num)) return;
    playGentleTone(520, 110);
    const nextPicked = [...picked, num];
    setPicked(nextPicked);
    if (nextPicked.length === r.numbers.length) {
      const ok = r.expected.every((v, i) => nextPicked[i] === v);
      setResult(ok);
      if (ok) {
        setScore((s) => s + 1);
        playGentleTone(700, 200);
      } else {
        playGentleTone(280, 200);
      }
    }
  };

  const nextRound = () => {
    if (step + 1 >= rounds.length) {
      setCompleted(true);
      onFinish(score, rounds.length);
      return;
    }
    setStep((s) => s + 1);
    setPicked([]);
    setResult(null);
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={score}
      total={rounds.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => reset(difficulty)}
      extraControls={<DifficultyTabs language={language} difficulty={difficulty} onChange={reset} />}
    >
      <div className="max-w-xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-amber-100 border border-amber-300 font-display text-lg font-extrabold text-amber-950 mb-5">
          <span>{r.direction === 'asc' ? '📈' : '📉'}</span>
          <span>
            {r.direction === 'asc'
              ? language === 'hi'
                ? 'छोटे से बड़े क्रम में लगाएँ (Ascending)'
                : language === 'as'
                ? 'সৰুৰ পৰা ডাঙৰলৈ সজাওক (Ascending)'
                : language === 'bn'
                ? 'ছোট থেকে বড় ক্রমে সাজাও (Ascending)'
                : 'Smallest → Biggest (Ascending)'
              : language === 'hi'
              ? 'बड़े से छोटे क्रम में लगाएँ (Descending)'
              : language === 'as'
              ? 'ডাঙৰৰ পৰা সৰুলৈ সজাওক (Descending)'
              : language === 'bn'
              ? 'বড় থেকে ছোট ক্রমে সাজাও (Descending)'
              : 'Biggest → Smallest (Descending)'}
          </span>
        </div>

        {/* Answer Slots */}
        <div className="flex flex-wrap justify-center gap-2.5 p-4 rounded-3xl bg-[#FFF9EC] border-2 border-dashed border-amber-300 mb-6 min-h-[84px]">
          {r.numbers.map((_, i) => (
            <div
              key={i}
              className="w-16 h-16 rounded-2xl bg-white border-2 border-amber-200 font-display text-2xl font-extrabold text-slate-900 flex items-center justify-center"
            >
              {picked[i] ?? <span className="text-slate-300">{i + 1}</span>}
            </div>
          ))}
        </div>

        {/* Available Number Tiles */}
        <div className="flex flex-wrap justify-center gap-3">
          {r.numbers.map((num) => {
            const used = picked.includes(num);
            return (
              <button
                key={num}
                type="button"
                disabled={used || result !== null}
                onClick={() => handleTap(num)}
                className={`w-16 h-16 rounded-2xl border-2 font-display text-2xl font-extrabold transition-all ${
                  used
                    ? 'bg-slate-100 border-slate-200 text-slate-400 opacity-50'
                    : 'bg-white border-[#D94A2B]/40 text-slate-900 hover:border-[#D94A2B] hover:bg-orange-50 shadow-xs'
                }`}
              >
                {num}
              </button>
            );
          })}
        </div>

        {result === null && picked.length > 0 && (
          <button
            type="button"
            onClick={() => setPicked([])}
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{language === 'hi' ? 'साफ़ करें' : language === 'as' ? 'মচক' : language === 'bn' ? 'মুছে ফেলো' : 'Clear'}</span>
          </button>
        )}

        {result !== null && (
          <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <span className="font-bold text-slate-900 flex items-center gap-2">
              {result ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-600" aria-hidden="true" />
              )}
              {result
                ? TRANSLATIONS[language].gameUi.correctFeedback
                : `${r.expected.join(' → ')}`}
            </span>
            <button
              type="button"
              onClick={nextRound}
              className="px-5 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm"
            >
              {TRANSLATIONS[language].gameUi.nextQuestion}
            </button>
          </div>
        )}
      </div>
    </GameArena>
  );
}

// ============================================================================
// 5. BEFORE, BETWEEN & AFTER NUMBERS
// ============================================================================
export function BeforeAfterGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('before-after', language);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const rounds = generateBeforeAfterRounds(difficulty);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const r = rounds[step] ?? rounds[0];

  const reset = (d: Difficulty) => {
    setDifficulty(d);
    setStep(0);
    setScore(0);
    setSelected(null);
    setCompleted(false);
  };

  const pick = (opt: number) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === r.answer) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
    } else {
      playGentleTone(280, 180);
    }
  };

  const next = () => {
    if (step + 1 >= rounds.length) {
      setCompleted(true);
      onFinish(score, rounds.length);
      return;
    }
    setStep((s) => s + 1);
    setSelected(null);
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={score}
      total={rounds.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => reset(difficulty)}
      extraControls={<DifficultyTabs language={language} difficulty={difficulty} onChange={reset} />}
    >
      <div className="max-w-xl mx-auto text-center">
        <p className="font-display text-xl font-extrabold text-slate-900 mb-4">
          {r.kind === 'before'
            ? language === 'hi'
              ? `${r.anchor} से ठीक पहले क्या आता है?`
              : language === 'as'
              ? `${r.anchor}-ৰ ঠিক আগত কি আহে?`
              : language === 'bn'
              ? `${r.anchor}-এর ঠিক আগে কোন সংখ্যা আসে?`
              : `What comes BEFORE ${r.anchor}?`
            : r.kind === 'after'
            ? language === 'hi'
              ? `${r.anchor} के ठीक बाद क्या आता है?`
              : language === 'as'
              ? `${r.anchor}-ৰ ঠিক পাছত কি আহে?`
              : language === 'bn'
              ? `${r.anchor}-এর ঠিক পরে কোন সংখ্যা আসে?`
              : `What comes AFTER ${r.anchor}?`
            : language === 'hi'
            ? `${r.anchor} और ${r.secondAnchor} के बीच क्या आता है?`
            : language === 'as'
            ? `${r.anchor} আৰু ${r.secondAnchor}-ৰ মাজত কি আহে?`
            : language === 'bn'
            ? `${r.anchor} আর ${r.secondAnchor}-এর মাঝে কোন সংখ্যা আসে?`
            : `What comes BETWEEN ${r.anchor} and ${r.secondAnchor}?`}
        </p>

        <div className="flex items-center justify-center gap-3 p-6 rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 mb-6">
          {r.kind === 'before' && (
            <>
              <div className="w-20 h-20 rounded-2xl bg-amber-100 border-2 border-dashed border-[#D94A2B] font-display text-3xl font-extrabold text-[#D94A2B] flex items-center justify-center">
                {selected !== null ? r.answer : '?'}
              </div>
              <div className="w-20 h-20 rounded-2xl bg-white border-2 border-amber-300 font-display text-3xl font-extrabold text-slate-900 flex items-center justify-center">
                {r.anchor}
              </div>
            </>
          )}
          {r.kind === 'after' && (
            <>
              <div className="w-20 h-20 rounded-2xl bg-white border-2 border-amber-300 font-display text-3xl font-extrabold text-slate-900 flex items-center justify-center">
                {r.anchor}
              </div>
              <div className="w-20 h-20 rounded-2xl bg-amber-100 border-2 border-dashed border-[#D94A2B] font-display text-3xl font-extrabold text-[#D94A2B] flex items-center justify-center">
                {selected !== null ? r.answer : '?'}
              </div>
            </>
          )}
          {r.kind === 'between' && (
            <>
              <div className="w-20 h-20 rounded-2xl bg-white border-2 border-amber-300 font-display text-3xl font-extrabold text-slate-900 flex items-center justify-center">
                {r.anchor}
              </div>
              <div className="w-20 h-20 rounded-2xl bg-amber-100 border-2 border-dashed border-[#D94A2B] font-display text-3xl font-extrabold text-[#D94A2B] flex items-center justify-center">
                {selected !== null ? r.answer : '?'}
              </div>
              <div className="w-20 h-20 rounded-2xl bg-white border-2 border-amber-300 font-display text-3xl font-extrabold text-slate-900 flex items-center justify-center">
                {r.secondAnchor}
              </div>
            </>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {r.options.map((opt) => {
            const isRight = opt === r.answer;
            const isPicked = selected === opt;
            let cls = 'bg-white border-slate-200 hover:border-[#D94A2B]';
            if (selected !== null) {
              if (isRight) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900';
              else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
              else cls = 'bg-slate-50 border-slate-200 opacity-60';
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={selected !== null}
                onClick={() => pick(opt)}
                className={`h-16 rounded-2xl border-2 font-display text-2xl font-extrabold transition-colors ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <span className="font-bold text-slate-900">
              {selected === r.answer
                ? TRANSLATIONS[language].gameUi.correctFeedback
                : `${TRANSLATIONS[language].gameUi.tryAgainFeedback} (${r.answer})`}
            </span>
            <button
              type="button"
              onClick={next}
              className="px-5 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm"
            >
              {TRANSLATIONS[language].gameUi.nextQuestion}
            </button>
          </div>
        )}
      </div>
    </GameArena>
  );
}

// ============================================================================
// 6. GREATER THAN, LESS THAN & EQUAL (Hungry Gator < = >)
// ============================================================================
export function CompareNumbersGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('compare-numbers', language);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const rounds = generateCompareRounds(difficulty);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<'<' | '=' | '>' | null>(null);
  const [completed, setCompleted] = useState(false);

  const r = rounds[step] ?? rounds[0];

  const reset = (d: Difficulty) => {
    setDifficulty(d);
    setStep(0);
    setScore(0);
    setSelected(null);
    setCompleted(false);
  };

  const choose = (sym: '<' | '=' | '>') => {
    if (selected !== null) return;
    setSelected(sym);
    if (sym === r.answer) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
    } else {
      playGentleTone(280, 180);
    }
  };

  const next = () => {
    if (step + 1 >= rounds.length) {
      setCompleted(true);
      onFinish(score, rounds.length);
      return;
    }
    setStep((s) => s + 1);
    setSelected(null);
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={score}
      total={rounds.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => reset(difficulty)}
      extraControls={<DifficultyTabs language={language} difficulty={difficulty} onChange={reset} />}
    >
      <div className="max-w-xl mx-auto text-center">
        <p className="text-sm font-bold text-slate-600 mb-4">
          🐊{' '}
          {language === 'hi'
            ? 'भूखा मगरमच्छ हमेशा बड़ी संख्या की ओर मुँह खोलता है!'
            : language === 'as'
            ? 'ভোকাতুৰ ঘঁৰিয়ালটোৱে সদায় ডাঙৰ সংখ্যাটোৰ ফালে মুখ মেলে!'
            : language === 'bn'
            ? 'ক্ষুধার্ত কুমির সবসময় বড় সংখ্যার দিকে মুখ খোলে!'
            : 'The friendly gator always opens its mouth toward the BIGGER number!'}
        </p>

        <div className="flex items-center justify-center gap-4 sm:gap-6 p-6 rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 mb-6">
          <div className="w-24 sm:w-28 py-4 rounded-2xl bg-white border-2 border-amber-300">
            <div className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900">
              {r.left}
            </div>
            {r.left <= 10 && (
              <div className="mt-2 flex flex-wrap justify-center gap-0.5 px-2 text-xs">
                {Array.from({ length: r.left }).map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>
            )}
          </div>

          <div className="w-16 h-16 rounded-2xl bg-amber-100 border-2 border-dashed border-[#D94A2B] font-display text-4xl font-extrabold text-[#D94A2B] flex items-center justify-center">
            {selected ?? '?'}
          </div>

          <div className="w-24 sm:w-28 py-4 rounded-2xl bg-white border-2 border-amber-300">
            <div className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900">
              {r.right}
            </div>
            {r.right <= 10 && (
              <div className="mt-2 flex flex-wrap justify-center gap-0.5 px-2 text-xs">
                {Array.from({ length: r.right }).map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
          {(
            [
              { sym: '<' as const, label: { en: 'Less than', hi: 'छोटा (<)', as: 'সৰু (<)', bn: 'ছোট (<)' } },
              { sym: '=' as const, label: { en: 'Equal to', hi: 'बराबर (=)', as: 'সমান (=)', bn: 'সমান (=)' } },
              { sym: '>' as const, label: { en: 'Greater than', hi: 'बड़ा (>)', as: 'ডাঙৰ (>)', bn: 'বড় (>)' } },
            ]
          ).map((item) => {
            const isRight = item.sym === r.answer;
            const isPicked = selected === item.sym;
            let cls = 'bg-white border-slate-200 hover:border-[#D94A2B]';
            if (selected !== null) {
              if (isRight) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900';
              else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
              else cls = 'bg-slate-50 border-slate-200 opacity-60';
            }
            return (
              <button
                key={item.sym}
                type="button"
                disabled={selected !== null}
                onClick={() => choose(item.sym)}
                className={`py-4 rounded-2xl border-2 flex flex-col items-center transition-colors ${cls}`}
              >
                <span className="font-display text-4xl font-extrabold">{item.sym}</span>
                <span className="mt-1 text-xs font-bold text-slate-600">{item.label[language]}</span>
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <span className="font-bold text-slate-900">
              {selected === r.answer
                ? TRANSLATIONS[language].gameUi.correctFeedback
                : `${r.left} ${r.answer} ${r.right}`}
            </span>
            <button
              type="button"
              onClick={next}
              className="px-5 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm"
            >
              {TRANSLATIONS[language].gameUi.nextQuestion}
            </button>
          </div>
        )}
      </div>
    </GameArena>
  );
}

// ============================================================================
// 7. SKIP COUNTING BY 2s, 5s, 10s (Frog Hops)
// ============================================================================
export function SkipCountingGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('skip-counting', language);
  const [jumpStep, setJumpStep] = useState<2 | 5 | 10>(2);
  const rounds = generateSkipCountRounds(jumpStep);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const r = rounds[step] ?? rounds[0];

  const changeJump = (nextStep: 2 | 5 | 10) => {
    setJumpStep(nextStep);
    setStep(0);
    setScore(0);
    setSelected(null);
    setCompleted(false);
  };

  const pick = (opt: number) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === r.answer) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
    } else {
      playGentleTone(280, 180);
    }
  };

  const next = () => {
    if (step + 1 >= rounds.length) {
      setCompleted(true);
      onFinish(score, rounds.length);
      return;
    }
    setStep((s) => s + 1);
    setSelected(null);
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={score}
      total={rounds.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => changeJump(jumpStep)}
      extraControls={
        <div className="inline-flex gap-1 p-1 rounded-xl bg-emerald-50 border border-emerald-200">
          {([2, 5, 10] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => changeJump(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                jumpStep === s ? 'bg-[#D94A2B] text-white' : 'text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              +{s}
            </button>
          ))}
        </div>
      }
    >
      <div className="max-w-2xl mx-auto text-center">
        <p className="font-bold text-emerald-900 mb-4">
          🐸{' '}
          {language === 'hi'
            ? `मेंढक हर बार +${jumpStep} कूदता है!`
            : language === 'as'
            ? `ভেকুলীটোৱে প্ৰতিবাৰ +${jumpStep} জাঁপ মাৰে!`
            : language === 'bn'
            ? `ব্যাঙটি প্রতিবার +${jumpStep} করে লাফ দেয়!`
            : `Friendly frog hops by +${jumpStep} on every lily pad!`}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-5 rounded-3xl bg-emerald-50 border-2 border-emerald-200 mb-6">
          {r.sequence.map((val, idx) => (
            <div
              key={idx}
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 font-display text-2xl sm:text-3xl font-extrabold flex items-center justify-center ${
                val === null
                  ? 'bg-amber-100 border-dashed border-[#D94A2B] text-[#D94A2B]'
                  : 'bg-white border-emerald-300 text-emerald-950'
              }`}
            >
              {val === null ? (selected !== null ? r.answer : '?') : val}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto">
          {r.options.map((opt) => {
            const isRight = opt === r.answer;
            const isPicked = selected === opt;
            let cls = 'bg-white border-slate-200 hover:border-[#D94A2B]';
            if (selected !== null) {
              if (isRight) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900';
              else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
              else cls = 'bg-slate-50 border-slate-200 opacity-60';
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={selected !== null}
                onClick={() => pick(opt)}
                className={`h-16 rounded-2xl border-2 font-display text-2xl font-extrabold transition-colors ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <span className="font-bold text-slate-900">
              {selected === r.answer
                ? TRANSLATIONS[language].gameUi.correctFeedback
                : `${TRANSLATIONS[language].gameUi.tryAgainFeedback} (${r.answer})`}
            </span>
            <button
              type="button"
              onClick={next}
              className="px-5 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm"
            >
              {TRANSLATIONS[language].gameUi.nextQuestion}
            </button>
          </div>
        )}
      </div>
    </GameArena>
  );
}

// ============================================================================
// 8. CLOCK TIME & EQUAL GROUPS (Analogue SVG Clock + Visual Multiplication)
// ============================================================================
function AnalogueClockSvg({ hour, minute }: { hour: number; minute: number }) {
  const minuteDeg = minute * 6;
  const hourDeg = (hour % 12) * 30 + minute * 0.5;
  return (
    <svg viewBox="0 0 200 200" className="w-44 h-44 mx-auto" role="img" aria-label={`Clock showing ${hour}:${minute === 0 ? '00' : minute}`}>
      <circle cx="100" cy="100" r="92" fill="#FFFDF7" stroke="#D94A2B" strokeWidth="8" />
      <circle cx="100" cy="100" r="82" fill="#FFFFFF" stroke="#FDE68A" strokeWidth="3" />
      {[12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((num, idx) => {
        const angle = ((idx * 30 - 90) * Math.PI) / 180;
        const x = 100 + Math.cos(angle) * 66;
        const y = 100 + Math.sin(angle) * 66 + 6;
        return (
          <text
            key={num}
            x={x}
            y={y}
            textAnchor="middle"
            fontSize="16"
            fontWeight="800"
            fill="#0F172A"
          >
            {num}
          </text>
        );
      })}
      {/* Minute Hand */}
      <line
        x1="100"
        y1="100"
        x2="100"
        y2="42"
        stroke="#0284C7"
        strokeWidth="5"
        strokeLinecap="round"
        transform={`rotate(${minuteDeg} 100 100)`}
      />
      {/* Hour Hand */}
      <line
        x1="100"
        y1="100"
        x2="100"
        y2="58"
        stroke="#D94A2B"
        strokeWidth="7"
        strokeLinecap="round"
        transform={`rotate(${hourDeg} 100 100)`}
      />
      <circle cx="100" cy="100" r="6" fill="#0F172A" />
    </svg>
  );
}

export function ClockAndGroupsGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('clock-and-groups', language);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const questions = generateClockAndGroupQuestions(difficulty);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const q = questions[step] ?? questions[0];

  const reset = (d: Difficulty) => {
    setDifficulty(d);
    setStep(0);
    setScore(0);
    setSelected(null);
    setCompleted(false);
  };

  const pick = (opt: string) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === q.answer) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
    } else {
      playGentleTone(280, 180);
    }
  };

  const next = () => {
    if (step + 1 >= questions.length) {
      setCompleted(true);
      onFinish(score, questions.length);
      return;
    }
    setStep((s) => s + 1);
    setSelected(null);
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={score}
      total={questions.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => reset(difficulty)}
      extraControls={
        <div className="inline-flex gap-1 p-1 rounded-xl bg-amber-50 border border-amber-200">
          {(['easy', 'medium'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => reset(lvl)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                difficulty === lvl ? 'bg-[#D94A2B] text-white' : 'text-slate-700 hover:bg-amber-100'
              }`}
            >
              {lvl === 'easy'
                ? language === 'hi'
                  ? 'आसान (पूरा घंटा)'
                  : language === 'as'
                  ? 'সহজ (সম্পূৰ্ণ ঘণ্টা)'
                  : language === 'bn'
                  ? 'সহজ (পূর্ণ ঘণ্টা)'
                  : 'O’Clock & Small Groups'
                : language === 'hi'
                ? 'मध्यम (आधा घंटा)'
                : language === 'as'
                ? 'মধ্যম (আধা ঘণ্টা)'
                : language === 'bn'
                ? 'মধ্যম (আধা ঘণ্টা)'
                : 'Half-Past & Groups'}
            </button>
          ))}
        </div>
      }
    >
      <div className="max-w-xl mx-auto text-center">
        <div className="p-6 rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 mb-6">
          {q.kind === 'clock' ? (
            <>
              <AnalogueClockSvg hour={q.hour ?? 3} minute={q.minute ?? 0} />
              <p className="mt-4 font-display text-xl font-extrabold text-slate-900">
                {language === 'hi'
                  ? 'घड़ी में कितना समय हुआ है?'
                  : language === 'as'
                  ? 'ঘড়ীটোত কিমান বাজিছে?'
                  : language === 'bn'
                  ? 'ঘড়িতে কয়টা বাজে?'
                  : 'What time does the clock show?'}
              </p>
            </>
          ) : (
            <>
              <div className="flex flex-wrap justify-center gap-3 mb-4">
                {Array.from({ length: q.groups ?? 2 }).map((_, g) => (
                  <div
                    key={g}
                    className="px-3.5 py-2.5 rounded-2xl bg-white border-2 border-amber-300 flex items-center gap-1 text-2xl"
                  >
                    {Array.from({ length: q.perGroup ?? 3 }).map((__, i) => (
                      <span key={i} aria-hidden="true">
                        {q.emoji}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
              <p className="font-display text-xl font-extrabold text-slate-900">
                {q.groups} × {q.perGroup} = ?
              </p>
              <p className="text-sm font-semibold text-slate-600 mt-1">
                {language === 'hi'
                  ? `${q.groups} समूहों में हर बार ${q.perGroup} — कुल कितने हुए?`
                  : language === 'as'
                  ? `${q.groups}টা গোটত প্ৰত্যেকতে ${q.perGroup}টা — মুঠ কিমান হ’ল?`
                  : language === 'bn'
                  ? `${q.groups}টি দলে প্রতিটিতে ${q.perGroup}টি করে — মোট কত হলো?`
                  : `${q.groups} equal groups of ${q.perGroup} — how many in total?`}
              </p>
            </>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {q.options.map((opt) => {
            const isRight = opt === q.answer;
            const isPicked = selected === opt;
            let cls = 'bg-white border-slate-200 hover:border-[#D94A2B]';
            if (selected !== null) {
              if (isRight) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900';
              else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
              else cls = 'bg-slate-50 border-slate-200 opacity-60';
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={selected !== null}
                onClick={() => pick(opt)}
                className={`h-16 rounded-2xl border-2 font-display text-2xl font-extrabold transition-colors ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <span className="font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-600" aria-hidden="true" />
              {selected === q.answer
                ? TRANSLATIONS[language].gameUi.correctFeedback
                : `${TRANSLATIONS[language].gameUi.tryAgainFeedback} (${q.answer})`}
            </span>
            <button
              type="button"
              onClick={next}
              className="px-5 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm"
            >
              {TRANSLATIONS[language].gameUi.nextQuestion}
            </button>
          </div>
        )}
      </div>
    </GameArena>
  );
}
