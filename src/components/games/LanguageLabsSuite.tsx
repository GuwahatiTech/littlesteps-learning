import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eraser,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import { GameId, Language, tText } from '../../types/learning';
import { TRANSLATIONS } from '../../i18n/translations';
import { getActivityById } from '../../data/activitiesCatalog';
import {
  ASSAMESE_BYANJANBORNA,
  ASSAMESE_SWARABORNA,
  ASSAMESE_SWARACIHNA,
  BENGALI_BYANJANBORNA,
  BENGALI_SWARABORNA,
  BENGALI_SWARACIHNA,
  ENGLISH_ALPHABET,
  getAlphabetSequenceRounds,
  getMissingLetterQuestions,
  HINDI_ADDITIONAL,
  HINDI_MATRAS,
  HINDI_SWAR,
  HINDI_VYANJAN,
  PHONICS_QUIZ_BANK,
  SENTENCE_BUILDER_BANK,
} from '../../data/languageAlphabets';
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
    title: tText(item?.title, language, id),
    instruction: tText(item?.instruction, language, ''),
    ageRange: tText(item?.ageRange, language, 'Ages 4–8'),
    categoryLabel: tText(item?.categoryLabel, language, 'Language'),
  };
}

// ============================================================================
// REUSABLE INLINE MINI LETTER TRACING PAD (Smooth Pointer Canvas)
// ============================================================================
function MiniTracingPad({
  glyph,
  language,
  onStrokeComplete,
}: {
  glyph: string;
  language: Language;
  onStrokeComplete?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, [glyph]);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.strokeStyle = '#D94A2B';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const end = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    onStrokeComplete?.();
  };

  const clearPad = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="rounded-2xl bg-white border-2 border-amber-200 p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-slate-600">
          {language === 'hi'
            ? 'उँगली या माउस से अक्षर ट्रेस करें:'
            : language === 'as'
            ? 'আঙুলি বা মাউছেৰে আখৰটো লিখি চাওক:'
            : language === 'bn'
            ? 'আঙুল বা মাউস দিয়ে অক্ষরটি ট্রেস করো:'
            : 'Trace over the letter:'}
        </span>
        <button
          type="button"
          onClick={clearPad}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"
        >
          <Eraser className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {language === 'hi'
              ? 'साफ़ करें'
              : language === 'as'
              ? 'মচক'
              : language === 'bn'
              ? 'মুছে ফেলো'
              : 'Clear'}
          </span>
        </button>
      </div>
      <div className="relative w-full h-44 rounded-xl bg-[#FFFDF7] border border-dashed border-amber-300 overflow-hidden select-none">
        {/* Writing Ruled Lines */}
        <div className="absolute inset-x-4 top-1/3 border-t border-dashed border-sky-200 pointer-events-none" />
        <div className="absolute inset-x-4 bottom-1/4 border-t border-dashed border-sky-200 pointer-events-none" />
        {/* Faint Guide Glyph */}
        <div
          className="absolute inset-0 flex items-center justify-center font-display text-8xl font-extrabold text-amber-200/80 pointer-events-none select-none"
          aria-hidden="true"
        >
          {glyph}
        </div>
        <canvas
          ref={canvasRef}
          width={360}
          height={176}
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={end}
          onPointerCancel={end}
          className="relative z-10 w-full h-full touch-none cursor-crosshair"
        />
      </div>
    </div>
  );
}

// ============================================================================
// 1. COMPLETE ENGLISH A–Z LAB (All 26 Uppercase & Lowercase + Phonics + Tracing)
// ============================================================================
export function EnglishAlphabetLabGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('english-alphabet-lab', language);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [visited, setVisited] = useState<number[]>([0]);
  const [completed, setCompleted] = useState(false);

  const entry = ENGLISH_ALPHABET[selectedIdx];

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    const nextVisited = visited.includes(idx) ? visited : [...visited, idx];
    setVisited(nextVisited);
    const item = ENGLISH_ALPHABET[idx];
    speakText(`${item.upper}. ${item.word}`, 'en');
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={visited.length}
      total={ENGLISH_ALPHABET.length}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => {
        setSelectedIdx(0);
        setVisited([0]);
        setCompleted(false);
      }}
      extraControls={
        <button
          type="button"
          onClick={() => {
            setCompleted(true);
            onFinish(Math.max(visited.length, 10), ENGLISH_ALPHABET.length);
          }}
          className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
        >
          {language === 'hi'
            ? 'अभ्यास पूरा करें ⭐'
            : language === 'as'
            ? 'অনুশীলন সম্পূৰ্ণ ⭐'
            : language === 'bn'
            ? 'অনুশীলন সম্পূর্ণ ⭐'
            : 'Finish Practice ⭐'}
        </button>
      }
    >
      {/* All 26 Letters Grid */}
      <div className="grid grid-cols-7 sm:grid-cols-13 gap-1.5 mb-6">
        {ENGLISH_ALPHABET.map((item, idx) => (
          <button
            key={item.upper}
            type="button"
            onClick={() => handleSelect(idx)}
            className={`h-11 rounded-xl border-2 font-display text-base font-extrabold transition-all ${
              selectedIdx === idx
                ? 'bg-[#D94A2B] border-[#D94A2B] text-white scale-105'
                : visited.includes(idx)
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-white border-slate-200 text-slate-800 hover:border-amber-400'
            }`}
          >
            {item.upper}
          </button>
        ))}
      </div>

      {/* Selected Letter Card + Inline Tracing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-6xl font-extrabold text-[#D94A2B]">
                {entry.upper}
              </span>
              <span className="font-display text-5xl font-extrabold text-slate-700">
                {entry.lower}
              </span>
            </div>
            <span className="text-6xl" aria-hidden="true">
              {entry.emoji}
            </span>
          </div>

          <div className="mt-4 space-y-1.5">
            <p className="font-display text-2xl font-extrabold text-slate-900">
              {entry.upper} is for {entry.word}
            </p>
            <p className="text-sm font-bold text-amber-800">Phonics: “{entry.soundCue}”</p>
            <p className="text-sm text-slate-700 bg-white rounded-xl px-3.5 py-2.5 border border-amber-100">
              {entry.sentence}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => speakText(`${entry.upper}. ${entry.word}. ${entry.sentence}`, 'en')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm hover:bg-[#BE3D21]"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'उच्चारण सुनें'
                  : language === 'as'
                  ? 'উচ্চাৰণ শুনক'
                  : language === 'bn'
                  ? 'অক্ষর ও বাক্য শোনো'
                  : 'Hear Letter & Sentence'}
              </span>
            </button>
          </div>
        </div>

        <MiniTracingPad glyph={`${entry.upper} ${entry.lower}`} language={language} />
      </div>
    </GameArena>
  );
}

// ============================================================================
// 2. COMPLETE HINDI VARNAMALA & MATRA LAB (स्वर 13, व्यंजन 33, अतिरिक्त 6, मात्रा 12)
// ============================================================================
type HindiTab = 'swar' | 'vyanjan' | 'additional' | 'matra';

export function HindiVarnamalaLabGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('hindi-varnamala-lab', language);
  const [tab, setTab] = useState<HindiTab>('swar');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [visitedCount, setVisitedCount] = useState(1);
  const [completed, setCompleted] = useState(false);

  const list =
    tab === 'swar' ? HINDI_SWAR : tab === 'vyanjan' ? HINDI_VYANJAN : HINDI_ADDITIONAL;
  const activeLetter = list[selectedIdx] ?? list[0];
  const activeMatra = HINDI_MATRAS[selectedIdx] ?? HINDI_MATRAS[0];

  const switchTab = (next: HindiTab) => {
    setTab(next);
    setSelectedIdx(0);
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={Math.min(visitedCount, 12)}
      total={12}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => {
        setTab('swar');
        setSelectedIdx(0);
        setVisitedCount(1);
        setCompleted(false);
      }}
      extraControls={
        <button
          type="button"
          onClick={() => {
            setCompleted(true);
            onFinish(Math.max(visitedCount, 8), 12);
          }}
          className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
        >
          {language === 'hi'
            ? 'अभ्यास पूरा करें ⭐'
            : language === 'as'
            ? 'সম্পূৰ্ণ কৰক ⭐'
            : language === 'bn'
            ? 'অনুশীলন সম্পূর্ণ ⭐'
            : 'Finish Practice ⭐'}
        </button>
      }
    >
      {/* 4 Hindi Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-5">
        {(
          [
            { id: 'swar' as const, label: `स्वर (${HINDI_SWAR.length})` },
            { id: 'vyanjan' as const, label: `व्यंजन (${HINDI_VYANJAN.length})` },
            { id: 'additional' as const, label: `संयुक्त / अतिरिक्त (${HINDI_ADDITIONAL.length})` },
            { id: 'matra' as const, label: `मात्रा अभ्यास (${HINDI_MATRAS.length})` },
          ]
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => switchTab(t.id)}
            className={`px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors ${
              tab === t.id
                ? 'bg-[#D94A2B] border-[#D94A2B] text-white'
                : 'bg-amber-50 border-amber-200 text-amber-950 hover:bg-amber-100'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'matra' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
            {HINDI_MATRAS.map((m, idx) => (
              <button
                key={m.name}
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  setVisitedCount((c) => c + 1);
                  speakText(`${m.combinedSample}, ${m.word}`, 'hi');
                }}
                className={`p-3 rounded-2xl border-2 text-center transition-all ${
                  selectedIdx === idx
                    ? 'bg-[#D94A2B] border-[#D94A2B] text-white'
                    : 'bg-white border-amber-200 text-slate-900 hover:border-[#D94A2B]'
                }`}
              >
                <div className="font-display text-2xl font-extrabold">{m.combinedSample}</div>
                <div className="text-[11px] font-bold opacity-85">{m.vowel} ({m.sign})</div>
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 p-6 text-center">
            <span className="text-6xl" aria-hidden="true">
              {activeMatra.emoji}
            </span>
            <p className="mt-3 font-display text-3xl font-extrabold text-[#D94A2B]">
              {activeMatra.baseSample} + {activeMatra.sign} = {activeMatra.combinedSample}
            </p>
            <p className="mt-2 text-lg font-bold text-slate-900">
              {activeMatra.word} ({activeMatra.meaningEn})
            </p>
            <p className="text-sm text-slate-600 mt-1">{activeMatra.name}</p>
            <button
              type="button"
              onClick={() => speakText(`${activeMatra.combinedSample}, ${activeMatra.word}`, 'hi')}
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>सुनें / Listen</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-6 sm:grid-cols-11 gap-2 mb-6">
            {list.map((item, idx) => (
              <button
                key={item.letter}
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  setVisitedCount((c) => c + 1);
                  speakText(`${item.letter}, ${item.word}`, 'hi');
                }}
                className={`h-12 rounded-xl border-2 font-display text-xl font-extrabold transition-all ${
                  selectedIdx === idx
                    ? 'bg-[#D94A2B] border-[#D94A2B] text-white scale-105'
                    : 'bg-white border-amber-200 text-slate-900 hover:border-[#D94A2B]'
                }`}
              >
                {item.letter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-display text-6xl font-extrabold text-[#D94A2B]">
                    {activeLetter.letter}
                  </span>
                  <span className="ml-3 text-base font-bold text-slate-500">
                    ({activeLetter.transliteration})
                  </span>
                </div>
                <span className="text-6xl" aria-hidden="true">
                  {activeLetter.emoji}
                </span>
              </div>
              <p className="mt-4 font-display text-2xl font-extrabold text-slate-900">
                {activeLetter.letter} से {activeLetter.word}
              </p>
              <p className="text-sm font-semibold text-slate-600 mt-1">
                Meaning: {activeLetter.meaningEn}
              </p>
              <button
                type="button"
                onClick={() => speakText(`${activeLetter.letter} से ${activeLetter.word}`, 'hi')}
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm"
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                <span>उच्चारण सुनें / Listen</span>
              </button>
            </div>

            <MiniTracingPad glyph={activeLetter.letter} language={language} />
          </div>
        </>
      )}
    </GameArena>
  );
}

// ============================================================================
// 3. COMPLETE ASSAMESE BORNAMALA & SWARACIHNA LAB (স্বৰবৰ্ণ 11, ব্যঞ্জনবৰ্ণ 41, স্বৰচিহ্ন 10)
// ============================================================================
type AssameseTab = 'swaraborna' | 'byanjanborna' | 'swaracihna';

export function AssameseBornamalaLabGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('assamese-bornamala-lab', language);
  const [tab, setTab] = useState<AssameseTab>('swaraborna');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [visitedCount, setVisitedCount] = useState(1);
  const [completed, setCompleted] = useState(false);

  const list = tab === 'swaraborna' ? ASSAMESE_SWARABORNA : ASSAMESE_BYANJANBORNA;
  const activeLetter = list[selectedIdx] ?? list[0];
  const activeSign = ASSAMESE_SWARACIHNA[selectedIdx] ?? ASSAMESE_SWARACIHNA[0];

  const switchTab = (next: AssameseTab) => {
    setTab(next);
    setSelectedIdx(0);
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={Math.min(visitedCount, 12)}
      total={12}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => {
        setTab('swaraborna');
        setSelectedIdx(0);
        setVisitedCount(1);
        setCompleted(false);
      }}
      extraControls={
        <button
          type="button"
          onClick={() => {
            setCompleted(true);
            onFinish(Math.max(visitedCount, 8), 12);
          }}
          className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
        >
          {language === 'as'
            ? 'অনুশীলন সম্পূৰ্ণ ⭐'
            : language === 'hi'
            ? 'अभ्यास पूरा करें ⭐'
            : language === 'bn'
            ? 'অনুশীলন সম্পূর্ণ ⭐'
            : 'Finish Practice ⭐'}
        </button>
      }
    >
      {/* 3 Assamese Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-5">
        {(
          [
            { id: 'swaraborna' as const, label: `স্বৰবৰ্ণ (${ASSAMESE_SWARABORNA.length})` },
            { id: 'byanjanborna' as const, label: `ব্যঞ্জনবৰ্ণ (${ASSAMESE_BYANJANBORNA.length})` },
            { id: 'swaracihna' as const, label: `স্বৰচিহ্ন (${ASSAMESE_SWARACIHNA.length})` },
          ]
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => switchTab(t.id)}
            className={`px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors ${
              tab === t.id
                ? 'bg-[#D94A2B] border-[#D94A2B] text-white'
                : 'bg-teal-50 border-teal-200 text-teal-950 hover:bg-teal-100'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'swaracihna' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {ASSAMESE_SWARACIHNA.map((s, idx) => (
              <button
                key={s.name}
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  setVisitedCount((c) => c + 1);
                  speakText(`${s.combinedSample}, ${s.word}`, 'as');
                }}
                className={`p-3 rounded-2xl border-2 text-center transition-all ${
                  selectedIdx === idx
                    ? 'bg-[#D94A2B] border-[#D94A2B] text-white'
                    : 'bg-white border-teal-200 text-slate-900 hover:border-[#D94A2B]'
                }`}
              >
                <div className="font-display text-2xl font-extrabold">{s.combinedSample}</div>
                <div className="text-[11px] font-bold opacity-85">{s.vowel} ({s.sign})</div>
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 p-6 text-center">
            <span className="text-6xl" aria-hidden="true">
              {activeSign.emoji}
            </span>
            <p className="mt-3 font-display text-3xl font-extrabold text-[#D94A2B]">
              {activeSign.baseSample} + {activeSign.sign} = {activeSign.combinedSample}
            </p>
            <p className="mt-2 text-lg font-bold text-slate-900">
              {activeSign.word} ({activeSign.meaningEn})
            </p>
            <p className="text-sm text-slate-600 mt-1">{activeSign.name}</p>
            <button
              type="button"
              onClick={() => speakText(`${activeSign.combinedSample}, ${activeSign.word}`, 'as')}
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>শুনক / Listen</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-6 sm:grid-cols-11 gap-2 mb-6">
            {list.map((item, idx) => (
              <button
                key={item.letter}
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  setVisitedCount((c) => c + 1);
                  speakText(`${item.letter}, ${item.word}`, 'as');
                }}
                className={`h-12 rounded-xl border-2 font-display text-xl font-extrabold transition-all ${
                  selectedIdx === idx
                    ? 'bg-[#D94A2B] border-[#D94A2B] text-white scale-105'
                    : 'bg-white border-teal-200 text-slate-900 hover:border-[#D94A2B]'
                }`}
              >
                {item.letter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-display text-6xl font-extrabold text-[#D94A2B]">
                    {activeLetter.letter}
                  </span>
                  <span className="ml-3 text-base font-bold text-slate-500">
                    ({activeLetter.transliteration})
                  </span>
                </div>
                <span className="text-6xl" aria-hidden="true">
                  {activeLetter.emoji}
                </span>
              </div>
              <p className="mt-4 font-display text-2xl font-extrabold text-slate-900">
                {activeLetter.letter} — {activeLetter.word}
              </p>
              <p className="text-sm font-semibold text-slate-600 mt-1">
                Meaning: {activeLetter.meaningEn}
              </p>
              <button
                type="button"
                onClick={() => speakText(`${activeLetter.letter}, ${activeLetter.word}`, 'as')}
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm"
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                <span>উচ্চাৰণ শুনক / Listen</span>
              </button>
            </div>

            <MiniTracingPad glyph={activeLetter.letter} language={language} />
          </div>
        </>
      )}
    </GameArena>
  );
}

// ============================================================================
// 3B. COMPLETE BENGALI BORNOMALA & SWARACIHNA LAB (স্বরবর্ণ 11, ব্যঞ্জনবর্ণ 39, স্বরচিহ্ন 10)
// ============================================================================
type BengaliTab = 'swaraborna' | 'byanjanborna' | 'swaracihna';

export function BengaliBornamalaLabGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('bengali-bornamala-lab', language);
  const [tab, setTab] = useState<BengaliTab>('swaraborna');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [visitedCount, setVisitedCount] = useState(1);
  const [completed, setCompleted] = useState(false);

  const list = tab === 'swaraborna' ? BENGALI_SWARABORNA : BENGALI_BYANJANBORNA;
  const activeLetter = list[selectedIdx] ?? list[0];
  const activeSign = BENGALI_SWARACIHNA[selectedIdx] ?? BENGALI_SWARACIHNA[0];

  const switchTab = (next: BengaliTab) => {
    setTab(next);
    setSelectedIdx(0);
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={Math.min(visitedCount, 12)}
      total={12}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => {
        setTab('swaraborna');
        setSelectedIdx(0);
        setVisitedCount(1);
        setCompleted(false);
      }}
      extraControls={
        <button
          type="button"
          onClick={() => {
            setCompleted(true);
            onFinish(Math.max(visitedCount, 8), 12);
          }}
          className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
        >
          {language === 'bn'
            ? 'অনুশীলন সম্পূর্ণ ⭐'
            : language === 'as'
            ? 'অনুশীলন সম্পূৰ্ণ ⭐'
            : language === 'hi'
            ? 'अभ्यास पूरा करें ⭐'
            : 'Finish Practice ⭐'}
        </button>
      }
    >
      {/* 3 Bengali Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-5">
        {(
          [
            { id: 'swaraborna' as const, label: `স্বরবর্ণ (${BENGALI_SWARABORNA.length})` },
            { id: 'byanjanborna' as const, label: `ব্যঞ্জনবর্ণ (${BENGALI_BYANJANBORNA.length})` },
            { id: 'swaracihna' as const, label: `স্বরচিহ্ন (${BENGALI_SWARACIHNA.length})` },
          ]
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => switchTab(t.id)}
            className={`px-4 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors ${
              tab === t.id
                ? 'bg-[#D94A2B] border-[#D94A2B] text-white'
                : 'bg-amber-50 border-amber-200 text-amber-950 hover:bg-amber-100'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'swaracihna' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {BENGALI_SWARACIHNA.map((s, idx) => (
              <button
                key={s.name}
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  setVisitedCount((c) => c + 1);
                  speakText(`${s.combinedSample}, ${s.word}`, 'bn');
                }}
                className={`p-3 rounded-2xl border-2 text-center transition-all ${
                  selectedIdx === idx
                    ? 'bg-[#D94A2B] border-[#D94A2B] text-white'
                    : 'bg-white border-amber-200 text-slate-900 hover:border-[#D94A2B]'
                }`}
              >
                <div className="font-display text-2xl font-extrabold">{s.combinedSample}</div>
                <div className="text-[11px] font-bold opacity-85">{s.vowel} ({s.sign})</div>
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 p-6 text-center">
            <span className="text-6xl" aria-hidden="true">
              {activeSign.emoji}
            </span>
            <p className="mt-3 font-display text-3xl font-extrabold text-[#D94A2B]">
              {activeSign.baseSample} + {activeSign.sign} = {activeSign.combinedSample}
            </p>
            <p className="mt-2 text-lg font-bold text-slate-900">
              {activeSign.word} ({activeSign.meaningEn})
            </p>
            <p className="text-sm text-slate-600 mt-1">{activeSign.name}</p>
            <button
              type="button"
              onClick={() => speakText(`${activeSign.combinedSample}, ${activeSign.word}`, 'bn')}
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>শুনুন / Listen</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-6 sm:grid-cols-11 gap-2 mb-6">
            {list.map((item, idx) => (
              <button
                key={item.letter}
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  setVisitedCount((c) => c + 1);
                  speakText(`${item.letter}, ${item.word}`, 'bn');
                }}
                className={`h-12 rounded-xl border-2 font-display text-xl font-extrabold transition-all ${
                  selectedIdx === idx
                    ? 'bg-[#D94A2B] border-[#D94A2B] text-white scale-105'
                    : 'bg-white border-amber-200 text-slate-900 hover:border-[#D94A2B]'
                }`}
              >
                {item.letter}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-display text-6xl font-extrabold text-[#D94A2B]">
                    {activeLetter.letter}
                  </span>
                  <span className="ml-3 text-base font-bold text-slate-500">
                    ({activeLetter.transliteration})
                  </span>
                </div>
                <span className="text-6xl" aria-hidden="true">
                  {activeLetter.emoji}
                </span>
              </div>
              <p className="mt-4 font-display text-2xl font-extrabold text-slate-900">
                {activeLetter.letter} — {activeLetter.word}
              </p>
              <p className="text-sm font-semibold text-slate-600 mt-1">
                Meaning: {activeLetter.meaningEn}
              </p>
              <button
                type="button"
                onClick={() => speakText(`${activeLetter.letter}, ${activeLetter.word}`, 'bn')}
                className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm"
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                <span>উচ্চারণ শুনুন / Listen</span>
              </button>
            </div>

            <MiniTracingPad glyph={activeLetter.letter} language={language} />
          </div>
        </>
      )}
    </GameArena>
  );
}

// ============================================================================
// 4. MISSING LETTERS (EN / HI / AS / BN Switchable)
// ============================================================================
function ScriptSwitcher({
  script,
  onChange,
}: {
  script: Language;
  onChange: (l: Language) => void;
}) {
  return (
    <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-amber-50 border border-amber-200">
      {(
        [
          { id: 'en' as const, label: 'English' },
          { id: 'hi' as const, label: 'हिन्दी' },
          { id: 'as' as const, label: 'অসমীয়া' },
          { id: 'bn' as const, label: 'বাংলা' },
        ]
      ).map((s) => (
        <button
          key={s.id}
          type="button"
          onClick={() => onChange(s.id)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
            script === s.id ? 'bg-[#D94A2B] text-white' : 'text-slate-700 hover:bg-amber-100'
          }`}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}

export function MissingLettersGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('missing-letters', language);
  const [script, setScript] = useState<Language>(language);
  const questions = getMissingLetterQuestions(script);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const q = questions[step] ?? questions[0];

  const reset = (sc: Language) => {
    setScript(sc);
    setStep(0);
    setScore(0);
    setSelected(null);
    setCompleted(false);
  };

  const pick = (opt: string) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === q.missingLetter) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
      speakText(q.fullWord, script);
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
      onPlayAgain={() => reset(script)}
      extraControls={<ScriptSwitcher script={script} onChange={reset} />}
    >
      <div className="max-w-xl mx-auto text-center">
        <div className="p-6 rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 mb-6">
          <div className="text-6xl mb-3" aria-hidden="true">
            {q.emoji}
          </div>
          <p className="font-display text-4xl font-extrabold tracking-widest text-slate-900">
            {selected !== null ? q.fullWord : q.maskedWord}
          </p>
          <button
            type="button"
            onClick={() => speakText(q.fullWord, script)}
            className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-amber-300 text-xs font-bold text-amber-900"
          >
            <Volume2 className="w-4 h-4" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? 'शब्द सुनें'
                : language === 'as'
                ? 'শব্দ শুনক'
                : language === 'bn'
                ? 'শব্দ শোনো'
                : 'Hear Word'}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {q.options.map((opt) => {
            const isRight = opt === q.missingLetter;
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
                className={`h-16 rounded-2xl border-2 font-display text-3xl font-extrabold transition-colors ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <span className="font-bold text-slate-900">
              {selected === q.missingLetter
                ? TRANSLATIONS[language].gameUi.correctFeedback
                : `${q.fullWord}`}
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
// 5. ALPHABET SEQUENCING (EN / HI / AS)
// ============================================================================
export function AlphabetSequencingGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('alphabet-sequencing', language);
  const [script, setScript] = useState<Language>(language);
  const rounds = getAlphabetSequenceRounds(script);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [result, setResult] = useState<boolean | null>(null);
  const [completed, setCompleted] = useState(false);

  const r = rounds[step] ?? rounds[0];

  const reset = (sc: Language) => {
    setScript(sc);
    setStep(0);
    setScore(0);
    setPicked([]);
    setResult(null);
    setCompleted(false);
  };

  const tapLetter = (ch: string) => {
    if (result !== null || picked.includes(ch)) return;
    playGentleTone(520, 100);
    const next = [...picked, ch];
    setPicked(next);
    if (next.length === r.ordered.length) {
      const ok = r.ordered.every((v, i) => next[i] === v);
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
      onPlayAgain={() => reset(script)}
      extraControls={<ScriptSwitcher script={script} onChange={reset} />}
    >
      <div className="max-w-xl mx-auto text-center">
        <div className="flex flex-wrap justify-center gap-2.5 p-5 rounded-3xl bg-[#FFF9EC] border-2 border-dashed border-amber-300 mb-6">
          {r.ordered.map((_, idx) => (
            <div
              key={idx}
              className="w-16 h-16 rounded-2xl bg-white border-2 border-amber-200 font-display text-3xl font-extrabold text-slate-900 flex items-center justify-center"
            >
              {picked[idx] ?? <span className="text-slate-300 text-lg">{idx + 1}</span>}
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {r.shuffled.map((ch) => {
            const used = picked.includes(ch);
            return (
              <button
                key={ch}
                type="button"
                disabled={used || result !== null}
                onClick={() => tapLetter(ch)}
                className={`w-16 h-16 rounded-2xl border-2 font-display text-3xl font-extrabold transition-all ${
                  used
                    ? 'bg-slate-100 border-slate-200 text-slate-400 opacity-50'
                    : 'bg-white border-amber-300 text-slate-900 hover:border-[#D94A2B] hover:bg-orange-50'
                }`}
              >
                {ch}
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
            <span>
              {language === 'hi'
                ? 'फिर से चुनें'
                : language === 'as'
                ? 'আকৌ বাছক'
                : language === 'bn'
                ? 'মুছে ফেলো'
                : 'Clear'}
            </span>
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
              {result ? TRANSLATIONS[language].gameUi.correctFeedback : r.ordered.join(' → ')}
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
// 6. PHONICS, RHYMING & SPELLING BUILDER
// ============================================================================
export function PhonicsSpellingGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('phonics-spelling', language);
  const [mode, setMode] = useState<'sound' | 'rhyme' | 'spell'>('sound');
  const pool = PHONICS_QUIZ_BANK.filter((p) => p.mode === mode);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [spelledIdx, setSpelledIdx] = useState<number[]>([]);
  const [completed, setCompleted] = useState(false);

  const q = pool[step] ?? pool[0];
  const scrambledSpell = q.wordLetters
    ? [...q.wordLetters].reverse().map((ch, idx) => ({ ch, idx }))
    : [];

  const switchMode = (nextMode: 'sound' | 'rhyme' | 'spell') => {
    setMode(nextMode);
    setStep(0);
    setScore(0);
    setSelected(null);
    setSpelledIdx([]);
    setCompleted(false);
  };

  const handleOption = (opt: string) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === q.answer) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
    } else {
      playGentleTone(280, 180);
    }
  };

  const handleSpellTile = (tileIdx: number) => {
    if (selected !== null || spelledIdx.includes(tileIdx)) return;
    const nextIdx = [...spelledIdx, tileIdx];
    setSpelledIdx(nextIdx);
    playGentleTone(520, 100);
    if (nextIdx.length === scrambledSpell.length) {
      const built = nextIdx.map((i) => scrambledSpell[i].ch).join('');
      setSelected(built);
      if (built === q.answer) {
        setScore((s) => s + 1);
        playGentleTone(700, 200);
        speakText(q.answer, 'en');
      } else {
        playGentleTone(280, 200);
      }
    }
  };

  const next = () => {
    if (step + 1 >= pool.length) {
      setCompleted(true);
      onFinish(score, pool.length);
      return;
    }
    setStep((s) => s + 1);
    setSelected(null);
    setSpelledIdx([]);
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={score}
      total={pool.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => switchMode(mode)}
      extraControls={
        <div className="inline-flex gap-1 p-1 rounded-xl bg-amber-50 border border-amber-200">
          {(
            [
              { id: 'sound' as const, label: language === 'hi' ? 'ध्वनि' : language === 'as' ? 'ধ্বনি' : language === 'bn' ? 'ধ্বনি' : 'Sounds' },
              { id: 'rhyme' as const, label: language === 'hi' ? 'तुकबंदी' : language === 'as' ? 'ছন্দ' : language === 'bn' ? 'ছন্দ' : 'Rhyming' },
              { id: 'spell' as const, label: language === 'hi' ? 'स्पेलिंग' : language === 'as' ? 'বানান' : language === 'bn' ? 'বানান' : 'Spelling' },
            ]
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => switchMode(m.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                mode === m.id ? 'bg-[#D94A2B] text-white' : 'text-slate-700 hover:bg-amber-100'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      }
    >
      <div className="max-w-xl mx-auto text-center">
        <div className="p-6 rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 mb-6">
          <div className="text-6xl mb-3" aria-hidden="true">
            {q.emoji}
          </div>
          <p className="font-display text-xl font-extrabold text-slate-900">
            {tText(q.prompt, language)}
          </p>
        </div>

        {mode === 'spell' ? (
          <>
            <div className="flex justify-center gap-2 mb-5">
              {scrambledSpell.map((_, slot) => (
                <div
                  key={slot}
                  className="w-14 h-14 rounded-2xl bg-amber-50 border-2 border-dashed border-amber-300 font-display text-3xl font-extrabold text-slate-900 flex items-center justify-center"
                >
                  {spelledIdx[slot] !== undefined ? scrambledSpell[spelledIdx[slot]].ch : ''}
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-3">
              {scrambledSpell.map((item, idx) => {
                const used = spelledIdx.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={used || selected !== null}
                    onClick={() => handleSpellTile(idx)}
                    className={`w-16 h-16 rounded-2xl border-2 font-display text-3xl font-extrabold ${
                      used
                        ? 'bg-slate-100 border-slate-200 opacity-45'
                        : 'bg-white border-amber-300 hover:border-[#D94A2B]'
                    }`}
                  >
                    {item.ch}
                  </button>
                );
              })}
            </div>
            {selected === null && spelledIdx.length > 0 && (
              <button
                type="button"
                onClick={() => setSpelledIdx([])}
                className="mt-4 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 text-xs font-bold text-slate-700"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{language === 'hi' ? 'साफ़ करें' : language === 'as' ? 'মচক' : language === 'bn' ? 'মুছে ফেলো' : 'Clear'}</span>
              </button>
            )}
          </>
        ) : (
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
                  onClick={() => handleOption(opt)}
                  className={`h-16 rounded-2xl border-2 font-display text-2xl font-extrabold transition-colors ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {selected !== null && (
          <div className="mt-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-sm font-bold text-slate-900">{tText(q.hint, language)}</span>
            <button
              type="button"
              onClick={next}
              className="px-5 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm shrink-0"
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
// 7. SIMPLE SENTENCE BUILDER (EN / HI / AS)
// ============================================================================
export function SentenceBuilderGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('sentence-builder', language);
  const [script, setScript] = useState<Language>(language);
  const bank = SENTENCE_BUILDER_BANK[script];
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [checked, setChecked] = useState<boolean | null>(null);
  const [completed, setCompleted] = useState(false);

  const item = bank[step] ?? bank[0];
  // Deterministic scramble
  const scrambled = item.words.map((w, i) => ({ w, origIdx: i })).reverse();

  const reset = (sc: Language) => {
    setScript(sc);
    setStep(0);
    setScore(0);
    setPickedIndices([]);
    setChecked(null);
    setCompleted(false);
  };

  const tapWord = (idx: number) => {
    if (checked !== null || pickedIndices.includes(idx)) return;
    const next = [...pickedIndices, idx];
    setPickedIndices(next);
    playGentleTone(520, 100);
    if (next.length === scrambled.length) {
      const sentenceBuilt = next.map((i) => scrambled[i].w).join(' ');
      const expected = item.words.join(' ');
      const ok = sentenceBuilt === expected;
      setChecked(ok);
      if (ok) {
        setScore((s) => s + 1);
        playGentleTone(700, 200);
        speakText(expected, script);
      } else {
        playGentleTone(280, 200);
      }
    }
  };

  const next = () => {
    if (step + 1 >= bank.length) {
      setCompleted(true);
      onFinish(score, bank.length);
      return;
    }
    setStep((s) => s + 1);
    setPickedIndices([]);
    setChecked(null);
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={score}
      total={bank.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => reset(script)}
      extraControls={<ScriptSwitcher script={script} onChange={reset} />}
    >
      <div className="max-w-xl mx-auto text-center">
        <div className="text-6xl mb-4" aria-hidden="true">
          {item.emoji}
        </div>

        {/* Built Sentence Strip */}
        <div className="min-h-[76px] p-4 rounded-3xl bg-[#FFF9EC] border-2 border-dashed border-amber-300 flex flex-wrap items-center justify-center gap-2 mb-6">
          {pickedIndices.length === 0 ? (
            <span className="text-sm font-semibold text-slate-400">
              {language === 'hi'
                ? 'सही वाक्य बनाने के लिए नीचे से शब्दों पर टैप करें...'
                : language === 'as'
                ? 'সঠিক বাক্য সাজিবলৈ তলৰ শব্দবোৰত টিপক...'
                : language === 'bn'
                ? 'সঠিক বাক্য তৈরি করতে নিচের শব্দগুলো ক্রমানুসারে ট্যাপ করো...'
                : 'Tap the word tiles below in order to build the sentence...'}
            </span>
          ) : (
            pickedIndices.map((idx) => (
              <span
                key={idx}
                className="px-4 py-2 rounded-xl bg-white border-2 border-amber-300 font-display text-lg font-extrabold text-slate-900"
              >
                {scrambled[idx].w}
              </span>
            ))
          )}
        </div>

        {/* Word Tiles */}
        <div className="flex flex-wrap justify-center gap-3">
          {scrambled.map((tok, idx) => {
            const used = pickedIndices.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                disabled={used || checked !== null}
                onClick={() => tapWord(idx)}
                className={`px-5 py-3 rounded-2xl border-2 font-display text-lg font-extrabold transition-all ${
                  used
                    ? 'bg-slate-100 border-slate-200 text-slate-400 opacity-50'
                    : 'bg-white border-amber-300 text-slate-900 hover:border-[#D94A2B] shadow-xs'
                }`}
              >
                {tok.w}
              </button>
            );
          })}
        </div>

        {checked === null && pickedIndices.length > 0 && (
          <button
            type="button"
            onClick={() => setPickedIndices([])}
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{language === 'hi' ? 'साफ़ करें' : language === 'as' ? 'মচক' : language === 'bn' ? 'মুছে ফেলো' : 'Clear'}</span>
          </button>
        )}

        {checked !== null && (
          <div className="mt-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="font-bold text-slate-900 flex items-center gap-2">
              {checked ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-600" aria-hidden="true" />
              )}
              <span>{item.words.join(' ')}</span>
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
// 8. HINDI MATRA, ASSAMESE & BENGALI SWARACIHNA QUIZ
// ============================================================================
export function MatraSwaracihnaQuizGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('matra-swaracihna-quiz', language);
  const [script, setScript] = useState<'hi' | 'as' | 'bn'>(
    language === 'as' ? 'as' : language === 'bn' ? 'bn' : 'hi'
  );
  const fullPool =
    script === 'hi' ? HINDI_MATRAS : script === 'as' ? ASSAMESE_SWARACIHNA : BENGALI_SWARACIHNA;
  const bank = fullPool.slice(0, 6);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const q = bank[step] ?? bank[0];
  const distractorIndices = [(step + 1) % fullPool.length, (step + 3) % fullPool.length, (step + 5) % fullPool.length];
  const options = Array.from(
    new Set([q.combinedSample, ...distractorIndices.map((i) => fullPool[i].combinedSample)])
  ).slice(0, 4);

  const reset = (sc: 'hi' | 'as' | 'bn') => {
    setScript(sc);
    setStep(0);
    setScore(0);
    setSelected(null);
    setCompleted(false);
  };

  const pick = (opt: string) => {
    if (selected !== null) return;
    setSelected(opt);
    if (opt === q.combinedSample) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
      speakText(`${q.combinedSample}, ${q.word}`, script);
    } else {
      playGentleTone(280, 180);
    }
  };

  const next = () => {
    if (step + 1 >= bank.length) {
      setCompleted(true);
      onFinish(score, bank.length);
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
      total={bank.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => reset(script)}
      extraControls={
        <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-amber-50 border border-amber-200">
          <button
            type="button"
            onClick={() => reset('hi')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              script === 'hi' ? 'bg-[#D94A2B] text-white' : 'text-slate-700 hover:bg-amber-100'
            }`}
          >
            हिन्दी मात्रा
          </button>
          <button
            type="button"
            onClick={() => reset('as')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              script === 'as' ? 'bg-[#D94A2B] text-white' : 'text-slate-700 hover:bg-amber-100'
            }`}
          >
            অসমীয়া স্বৰচিহ্ন
          </button>
          <button
            type="button"
            onClick={() => reset('bn')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              script === 'bn' ? 'bg-[#D94A2B] text-white' : 'text-slate-700 hover:bg-amber-100'
            }`}
          >
            বাংলা স্বরচিহ্ন
          </button>
        </div>
      }
    >
      <div className="max-w-xl mx-auto text-center">
        <div className="p-6 rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 mb-6">
          <div className="text-5xl mb-2" aria-hidden="true">
            {q.emoji}
          </div>
          <p className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            {q.baseSample} + {q.sign} ({q.vowel}) = ?
          </p>
          <p className="text-sm font-semibold text-slate-600 mt-2">
            {q.name} · {q.word} ({q.meaningEn})
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {options.map((opt) => {
            const isRight = opt === q.combinedSample;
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
                className={`h-16 rounded-2xl border-2 font-display text-3xl font-extrabold transition-colors ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <span className="font-bold text-slate-900">
              {selected === q.combinedSample
                ? TRANSLATIONS[language].gameUi.correctFeedback
                : `${q.baseSample} + ${q.sign} = ${q.combinedSample}`}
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
