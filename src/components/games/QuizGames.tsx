import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';
import { GameId, Language } from '../../types/learning';
import { TRANSLATIONS } from '../../i18n/translations';
import {
  generateAlphabetQuestions,
  generateMathQuestions,
  generateNumberQuestions,
  getColourQuestions,
  getGeneralKnowledgeQuestions,
  getShapeQuestions,
} from '../../utils/gameLogic';
import { CountableObjectIcon, GeometricShapeSvg } from '../StorybookIllustrations';
import { GameArena } from './GameArena';

interface SharedQuizGameProps {
  language: Language;
  bestScore?: number;
  onBack: () => void;
  onComplete: (gameId: GameId, score: number, total: number) => void;
}

function FeedbackBanner({
  status,
  message,
  detail,
  nextLabel,
  onNext,
}: {
  status: 'correct' | 'wrong' | null;
  message: string;
  detail?: string;
  nextLabel: string;
  onNext: () => void;
}) {
  if (!status) return null;
  const isCorrect = status === 'correct';
  return (
    <div
      role="status"
      aria-live="polite"
      className={`mt-6 p-4 sm:p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
        isCorrect
          ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
          : 'bg-amber-50 border-amber-200 text-amber-950'
      }`}
    >
      <div className="flex items-start gap-3">
        {isCorrect ? (
          <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
        ) : (
          <HelpCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
        )}
        <div>
          <p className="font-bold text-base">{message}</p>
          {detail && <p className="text-sm mt-0.5 opacity-90">{detail}</p>}
        </div>
      </div>

      {isCorrect && (
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm shrink-0 transition-colors"
        >
          <span>{nextLabel}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

/** 1. Number Recognition Game */
export function NumberRecognitionGame({
  language,
  bestScore,
  onBack,
  onComplete,
}: SharedQuizGameProps) {
  const t = TRANSLATIONS[language];
  const questions = useMemo(() => generateNumberQuestions(language), [language]);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [wrongAttempted, setWrongAttempted] = useState(false);
  const [status, setStatus] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);

  const current = questions[step];

  const handleAnswer = (choice: number) => {
    if (status === 'correct') return;
    if (choice === current.count) {
      const gained = wrongAttempted ? 0 : 1;
      setScore((prev) => prev + gained);
      setStatus('correct');
    } else {
      setWrongAttempted(true);
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    if (step + 1 >= questions.length) {
      setCompleted(true);
      onComplete('number-recognition', score, questions.length);
    } else {
      setStep((s) => s + 1);
      setStatus(null);
      setWrongAttempted(false);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setWrongAttempted(false);
    setStatus(null);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={t.games['number-recognition'].title}
      instruction={t.games['number-recognition'].instruction}
      ageRange={t.games['number-recognition'].ageRange}
      categoryLabel={t.games['number-recognition'].categoryLabel}
      score={score}
      total={questions.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
    >
      <div className="bg-[#FFF9EC] rounded-2xl border border-amber-200/70 p-6 sm:p-8 flex flex-wrap items-center justify-center gap-4 min-h-[168px]">
        {Array.from({ length: current.count }).map((_, i) => (
          <div key={i} className="p-2 bg-white rounded-2xl border border-amber-100 shadow-xs">
            <CountableObjectIcon type={current.objectType} size={52} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6">
        {current.options.map((num) => {
          const isSolved = status === 'correct' && num === current.count;
          return (
            <button
              key={num}
              type="button"
              onClick={() => handleAnswer(num)}
              className={`min-h-[68px] rounded-2xl font-display text-3xl font-extrabold border-2 transition-colors duration-75 tabular-nums inline-flex items-center justify-center gap-2 ${
                isSolved
                  ? 'bg-emerald-700 text-white border-emerald-800'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-amber-400 hover:bg-amber-50 active:scale-[0.98]'
              }`}
            >
              <span>{num}</span>
              {isSolved && <CheckCircle2 className="w-6 h-6" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      <FeedbackBanner
        status={status}
        message={status === 'correct' ? t.gameUi.correctFeedback : t.gameUi.tryAgainFeedback}
        detail={status === 'correct' ? `${current.count} — ${current.numberWord}` : undefined}
        nextLabel={t.gameUi.nextQuestion}
        onNext={handleNext}
      />
    </GameArena>
  );
}

/** 2. Addition & Subtraction Quiz */
export function MathQuizGame({
  language,
  bestScore,
  onBack,
  onComplete,
}: SharedQuizGameProps) {
  const t = TRANSLATIONS[language];
  const [difficulty, setDifficulty] = useState<'easy' | 'challenge'>('easy');
  const questions = useMemo(() => generateMathQuestions(difficulty), [difficulty]);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [wrongAttempted, setWrongAttempted] = useState(false);
  const [status, setStatus] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);

  const current = questions[step];

  const switchDifficulty = (nextDiff: 'easy' | 'challenge') => {
    setDifficulty(nextDiff);
    setStep(0);
    setScore(0);
    setWrongAttempted(false);
    setStatus(null);
    setCompleted(false);
  };

  const handleAnswer = (val: number) => {
    if (status === 'correct') return;
    if (val === current.answer) {
      setScore((prev) => prev + (wrongAttempted ? 0 : 1));
      setStatus('correct');
    } else {
      setWrongAttempted(true);
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    if (step + 1 >= questions.length) {
      setCompleted(true);
      onComplete('math-quiz', score, questions.length);
    } else {
      setStep((s) => s + 1);
      setStatus(null);
      setWrongAttempted(false);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setWrongAttempted(false);
    setStatus(null);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={t.games['math-quiz'].title}
      instruction={t.games['math-quiz'].instruction}
      ageRange={t.games['math-quiz'].ageRange}
      categoryLabel={t.games['math-quiz'].categoryLabel}
      score={score}
      total={questions.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
      extraControls={
        <div className="inline-flex p-1 bg-slate-100 rounded-xl gap-1">
          <button
            type="button"
            onClick={() => switchDifficulty('easy')}
            aria-pressed={difficulty === 'easy'}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
              difficulty === 'easy'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.gameUi.difficultyEasy}
          </button>
          <button
            type="button"
            onClick={() => switchDifficulty('challenge')}
            aria-pressed={difficulty === 'challenge'}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
              difficulty === 'challenge'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.gameUi.difficultyChallenge}
          </button>
        </div>
      }
    >
      <div className="bg-[#F0F9FF] rounded-2xl border border-sky-200/80 p-6 sm:p-8 text-center">
        <div className="font-display text-5xl sm:text-6xl font-extrabold text-slate-900 tabular-nums tracking-tight">
          {current.a} {current.operator} {current.b} = ?
        </div>

        {/* Visual counting dots helper for young learners */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-6">
          <div className="flex flex-wrap gap-1.5 max-w-[180px] justify-center p-3 rounded-xl bg-white border border-sky-100">
            {Array.from({ length: current.a }).map((_, idx) => (
              <span
                key={`a-${idx}`}
                className="w-4 h-4 rounded-full bg-sky-500 inline-block"
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="font-display text-2xl font-extrabold text-slate-500">
            {current.operator}
          </span>
          <div className="flex flex-wrap gap-1.5 max-w-[180px] justify-center p-3 rounded-xl bg-white border border-sky-100">
            {Array.from({ length: current.b }).map((_, idx) => (
              <span
                key={`b-${idx}`}
                className={`w-4 h-4 rounded-full inline-block ${
                  current.operator === '+' ? 'bg-amber-400' : 'bg-rose-400'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6">
        {current.options.map((opt) => {
          const isSolved = status === 'correct' && opt === current.answer;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleAnswer(opt)}
              className={`min-h-[68px] rounded-2xl font-display text-3xl font-extrabold border-2 transition-colors duration-75 tabular-nums inline-flex items-center justify-center gap-2 ${
                isSolved
                  ? 'bg-emerald-700 text-white border-emerald-800'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-sky-400 hover:bg-sky-50 active:scale-[0.98]'
              }`}
            >
              <span>{opt}</span>
              {isSolved && <CheckCircle2 className="w-6 h-6" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      <FeedbackBanner
        status={status}
        message={status === 'correct' ? t.gameUi.correctFeedback : t.gameUi.tryAgainFeedback}
        detail={
          status === 'correct'
            ? `${current.a} ${current.operator} ${current.b} = ${current.answer}`
            : undefined
        }
        nextLabel={t.gameUi.nextQuestion}
        onNext={handleNext}
      />
    </GameArena>
  );
}

/** 3. Alphabet Recognition (English, Hindi, Assamese script switcher included!) */
export function AlphabetRecognitionGame({
  language,
  initialScript,
  bestScore,
  onBack,
  onComplete,
}: SharedQuizGameProps & { initialScript?: Language }) {
  const t = TRANSLATIONS[language];
  const [scriptLang, setScriptLang] = useState<Language>(initialScript ?? language);
  const questions = useMemo(() => generateAlphabetQuestions(scriptLang), [scriptLang]);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [wrongAttempted, setWrongAttempted] = useState(false);
  const [status, setStatus] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);

  const current = questions[step];

  const handleScriptSwitch = (nextScript: Language) => {
    setScriptLang(nextScript);
    setStep(0);
    setScore(0);
    setWrongAttempted(false);
    setStatus(null);
    setCompleted(false);
  };

  const handleAnswer = (letter: string) => {
    if (status === 'correct') return;
    if (letter === current.letter) {
      setScore((prev) => prev + (wrongAttempted ? 0 : 1));
      setStatus('correct');
    } else {
      setWrongAttempted(true);
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    if (step + 1 >= questions.length) {
      setCompleted(true);
      onComplete('alphabet-recognition', score, questions.length);
    } else {
      setStep((s) => s + 1);
      setStatus(null);
      setWrongAttempted(false);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setWrongAttempted(false);
    setStatus(null);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={t.games['alphabet-recognition'].title}
      instruction={t.games['alphabet-recognition'].instruction}
      ageRange={t.games['alphabet-recognition'].ageRange}
      categoryLabel={t.games['alphabet-recognition'].categoryLabel}
      score={score}
      total={questions.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
      extraControls={
        <div className="inline-flex p-1 bg-slate-100 rounded-xl gap-1">
          {(
            [
              { code: 'en', label: t.gameUi.scriptEnglish },
              { code: 'hi', label: t.gameUi.scriptHindi },
              { code: 'as', label: t.gameUi.scriptAssamese },
              { code: 'bn', label: t.gameUi.scriptBengali },
            ] as { code: Language; label: string }[]
          ).map((item) => (
            <button
              key={item.code}
              type="button"
              onClick={() => handleScriptSwitch(item.code)}
              aria-pressed={scriptLang === item.code}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                scriptLang === item.code
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      }
    >
      <div className="bg-[#F5F3FF] rounded-2xl border border-violet-200/80 p-8 flex flex-col items-center justify-center text-center">
        <span className="text-7xl leading-none select-none" role="img" aria-label={current.word}>
          {current.emoji}
        </span>
        <p className="mt-4 font-display text-3xl font-extrabold text-slate-900">
          {status === 'correct' ? current.word : `___ ${current.word.slice(1)}`}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6">
        {current.options.map((opt) => {
          const isSolved = status === 'correct' && opt === current.letter;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleAnswer(opt)}
              className={`min-h-[72px] rounded-2xl font-display text-4xl font-extrabold border-2 transition-colors duration-75 inline-flex items-center justify-center gap-2 ${
                isSolved
                  ? 'bg-emerald-700 text-white border-emerald-800'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-violet-400 hover:bg-violet-50 active:scale-[0.98]'
              }`}
            >
              <span>{opt}</span>
              {isSolved && <CheckCircle2 className="w-6 h-6" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      <FeedbackBanner
        status={status}
        message={status === 'correct' ? t.gameUi.correctFeedback : t.gameUi.tryAgainFeedback}
        detail={status === 'correct' ? `${current.letter} — ${current.word}` : undefined}
        nextLabel={t.gameUi.nextQuestion}
        onNext={handleNext}
      />
    </GameArena>
  );
}

/** 4. Shape Identification Game */
export function ShapeIdentificationGame({
  language,
  bestScore,
  onBack,
  onComplete,
}: SharedQuizGameProps) {
  const t = TRANSLATIONS[language];
  const questions = useMemo(() => getShapeQuestions(language), [language]);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [wrongAttempted, setWrongAttempted] = useState(false);
  const [status, setStatus] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);

  const current = questions[step];

  const handleAnswer = (opt: string) => {
    if (status === 'correct') return;
    if (opt === current.correctName) {
      setScore((prev) => prev + (wrongAttempted ? 0 : 1));
      setStatus('correct');
    } else {
      setWrongAttempted(true);
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    if (step + 1 >= questions.length) {
      setCompleted(true);
      onComplete('shape-identification', score, questions.length);
    } else {
      setStep((s) => s + 1);
      setStatus(null);
      setWrongAttempted(false);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setWrongAttempted(false);
    setStatus(null);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={t.games['shape-identification'].title}
      instruction={t.games['shape-identification'].instruction}
      ageRange={t.games['shape-identification'].ageRange}
      categoryLabel={t.games['shape-identification'].categoryLabel}
      score={score}
      total={questions.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
    >
      <div className="bg-[#ECFDF5] rounded-2xl border border-emerald-200/80 p-8 flex flex-col items-center justify-center text-center">
        <GeometricShapeSvg shape={current.shapeId} color={current.colorHex} size={136} />
        <p className="mt-4 text-base font-medium text-slate-700">{current.clue}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-6">
        {current.options.map((opt) => {
          const isSolved = status === 'correct' && opt === current.correctName;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleAnswer(opt)}
              className={`min-h-[64px] px-4 rounded-2xl font-display text-xl sm:text-2xl font-bold border-2 transition-colors duration-75 inline-flex items-center justify-center gap-2 ${
                isSolved
                  ? 'bg-emerald-700 text-white border-emerald-800'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-emerald-400 hover:bg-emerald-50 active:scale-[0.98]'
              }`}
            >
              <span>{opt}</span>
              {isSolved && <CheckCircle2 className="w-5 h-5" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      <FeedbackBanner
        status={status}
        message={status === 'correct' ? t.gameUi.correctFeedback : t.gameUi.tryAgainFeedback}
        nextLabel={t.gameUi.nextQuestion}
        onNext={handleNext}
      />
    </GameArena>
  );
}

/** 5. Colour Recognition Game */
export function ColourRecognitionGame({
  language,
  bestScore,
  onBack,
  onComplete,
}: SharedQuizGameProps) {
  const t = TRANSLATIONS[language];
  const questions = useMemo(() => getColourQuestions(language), [language]);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [wrongAttempted, setWrongAttempted] = useState(false);
  const [status, setStatus] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);

  const current = questions[step];

  const handleAnswer = (opt: string) => {
    if (status === 'correct') return;
    if (opt === current.correctName) {
      setScore((prev) => prev + (wrongAttempted ? 0 : 1));
      setStatus('correct');
    } else {
      setWrongAttempted(true);
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    if (step + 1 >= questions.length) {
      setCompleted(true);
      onComplete('colour-recognition', score, questions.length);
    } else {
      setStep((s) => s + 1);
      setStatus(null);
      setWrongAttempted(false);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setWrongAttempted(false);
    setStatus(null);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={t.games['colour-recognition'].title}
      instruction={t.games['colour-recognition'].instruction}
      ageRange={t.games['colour-recognition'].ageRange}
      categoryLabel={t.games['colour-recognition'].categoryLabel}
      score={score}
      total={questions.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
    >
      <div className="bg-[#FFF7ED] rounded-2xl border border-orange-200/80 p-8 flex flex-col items-center justify-center text-center">
        <div
          className="w-32 h-32 rounded-3xl border-4 border-white shadow-md flex items-center justify-center text-5xl"
          style={{ backgroundColor: current.hex }}
          aria-label={current.clue}
        >
          <span className="bg-white/90 rounded-2xl px-3 py-1.5 shadow-xs" aria-hidden="true">
            {current.clueEmoji}
          </span>
        </div>
        <p className="mt-4 text-lg font-semibold text-slate-800">{current.clue}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-6">
        {current.options.map((opt) => {
          const isSolved = status === 'correct' && opt === current.correctName;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleAnswer(opt)}
              className={`min-h-[64px] px-4 rounded-2xl font-display text-xl sm:text-2xl font-bold border-2 transition-colors duration-75 inline-flex items-center justify-center gap-2 ${
                isSolved
                  ? 'bg-emerald-700 text-white border-emerald-800'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-orange-400 hover:bg-orange-50 active:scale-[0.98]'
              }`}
            >
              <span>{opt}</span>
              {isSolved && <CheckCircle2 className="w-5 h-5" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      <FeedbackBanner
        status={status}
        message={status === 'correct' ? t.gameUi.correctFeedback : t.gameUi.tryAgainFeedback}
        nextLabel={t.gameUi.nextQuestion}
        onNext={handleNext}
      />
    </GameArena>
  );
}

/** 6. Simple General Knowledge & Kids Science Quiz */
export function GeneralKnowledgeGame({
  language,
  bestScore,
  onBack,
  onComplete,
}: SharedQuizGameProps) {
  const t = TRANSLATIONS[language];
  const questions = useMemo(() => getGeneralKnowledgeQuestions(language), [language]);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [wrongAttempted, setWrongAttempted] = useState(false);
  const [status, setStatus] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);

  const current = questions[step];

  const handleAnswer = (opt: string) => {
    if (status === 'correct') return;
    if (opt === current.correctAnswer) {
      setScore((prev) => prev + (wrongAttempted ? 0 : 1));
      setStatus('correct');
    } else {
      setWrongAttempted(true);
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    if (step + 1 >= questions.length) {
      setCompleted(true);
      onComplete('general-knowledge', score, questions.length);
    } else {
      setStep((s) => s + 1);
      setStatus(null);
      setWrongAttempted(false);
    }
  };

  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setWrongAttempted(false);
    setStatus(null);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={t.games['general-knowledge'].title}
      instruction={t.games['general-knowledge'].instruction}
      ageRange={t.games['general-knowledge'].ageRange}
      categoryLabel={t.games['general-knowledge'].categoryLabel}
      score={score}
      total={questions.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
    >
      <div className="bg-[#F0FDF4] rounded-2xl border border-emerald-200/80 p-7 sm:p-9 text-center">
        <span className="text-6xl block mb-4 select-none" aria-hidden="true">
          {current.emoji}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 max-w-2xl mx-auto">
          {current.prompt}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mt-6">
        {current.options.map((opt) => {
          const isSolved = status === 'correct' && opt === current.correctAnswer;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handleAnswer(opt)}
              className={`min-h-[64px] px-5 rounded-2xl font-display text-xl font-bold border-2 transition-colors duration-75 inline-flex items-center justify-center gap-2 ${
                isSolved
                  ? 'bg-emerald-700 text-white border-emerald-800'
                  : 'bg-white text-slate-900 border-slate-200 hover:border-emerald-400 hover:bg-emerald-50 active:scale-[0.98]'
              }`}
            >
              <span>{opt}</span>
              {isSolved && <CheckCircle2 className="w-5 h-5" aria-hidden="true" />}
            </button>
          );
        })}
      </div>

      <FeedbackBanner
        status={status}
        message={status === 'correct' ? t.gameUi.correctFeedback : t.gameUi.tryAgainFeedback}
        detail={status === 'correct' ? current.explanation : undefined}
        nextLabel={t.gameUi.nextQuestion}
        onNext={handleNext}
      />
    </GameArena>
  );
}
