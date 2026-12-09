import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eraser,
  Pencil,
  Play,
  Redo2,
  RotateCcw,
  Sparkles,
  Undo2,
  Volume2,
} from 'lucide-react';
import { Language, tText } from '../../types/learning';
import {
  ASSAMESE_BYANJANBORNA,
  ASSAMESE_SWARABORNA,
  ASSAMESE_SWARACIHNA,
  BENGALI_BYANJANBORNA,
  BENGALI_SWARABORNA,
  BENGALI_SWARACIHNA,
  ENGLISH_ALPHABET,
  HINDI_ADDITIONAL,
  HINDI_MATRAS,
  HINDI_SWAR,
  HINDI_VYANJAN,
} from '../../data/languageAlphabets';
import {
  ASSAMESE_CONJUNCTS,
  BENGALI_CONJUNCTS,
  getStrokeStepsForCharacter,
  HandwritingMode,
  HandwritingScriptTab,
  IndicSubMode,
  PaperStyle,
  WORD_WRITING_BANKS,
} from '../../data/handwritingData';
import {
  ENCOURAGING_MESSAGES,
  StudioAgeGroup,
  StudioProgress,
} from '../../utils/studioProgress';
import { playCelebrationChime, playGentleTone, speakText } from '../../utils/speechAndAudio';
import { StudioProgressBanner } from './StudioProgressBanner';

interface HandwritingStudioProps {
  language: Language;
  progress: StudioProgress;
  onChangeAgeGroup: (age: StudioAgeGroup) => void;
  onRecordPractice: (script: HandwritingScriptTab, item: string, stars?: number) => void;
}

interface WritingEntry {
  id: string;
  display: string;
  word: string;
  emoji: string;
  phonicsOrHint: string;
  speakQuery: string;
  speechLang: Language;
}

const INK_COLORS = [
  { name: 'Slate Ink', hex: '#1E293B' },
  { name: 'Coral Red', hex: '#D94A2B' },
  { name: 'Ocean Blue', hex: '#2563EB' },
  { name: 'Forest Green', hex: '#059669' },
  { name: 'Grape Purple', hex: '#7C3AED' },
];

export function HandwritingStudio({
  language,
  progress,
  onChangeAgeGroup,
  onRecordPractice,
}: HandwritingStudioProps) {
  const [scriptTab, setScriptTab] = useState<HandwritingScriptTab>('en-upper');
  const [indicSubMode, setIndicSubMode] = useState<IndicSubMode>('vowels');
  const [englishIncludeWords, setEnglishIncludeWords] = useState(false);
  const [writingMode, setWritingMode] = useState<HandwritingMode>('trace');
  const [paperStyle, setPaperStyle] = useState<PaperStyle>('four-line');
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Canvas & Drawing State
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [tool, setTool] = useState<'pen' | 'eraser'>('pen');
  const [inkColor, setInkColor] = useState('#1E293B');
  const [penSize, setPenSize] = useState(11);
  const [history, setHistory] = useState<ImageData[]>([]);
  const [redoStack, setRedoStack] = useState<ImageData[]>([]);
  const [strokeCount, setStrokeCount] = useState(0);
  const [completionMessage, setCompletionMessage] = useState<string | null>(null);

  // Animated stroke direction playback
  const [animStepIdx, setAnimStepIdx] = useState(0);
  const [animPlaying, setAnimPlaying] = useState(true);
  const [animTick, setAnimTick] = useState(0);

  // Letter-to-picture matching mini-game state
  const [matchIdx, setMatchIdx] = useState(0);
  const [matchStatus, setMatchStatus] = useState<'correct' | 'wrong' | null>(null);

  const activeEntries: WritingEntry[] = useMemo(() => {
    if (scriptTab === 'en-lower') {
      if (englishIncludeWords) {
        return WORD_WRITING_BANKS.en.map((w) => ({
          id: `word-${w.word}`,
          display: w.word.toLowerCase(),
          word: w.word,
          emoji: w.emoji,
          phonicsOrHint: tText(w.hint, language),
          speakQuery: w.word,
          speechLang: 'en' as Language,
        }));
      }
      return ENGLISH_ALPHABET.map((e) => ({
        id: e.lower,
        display: e.lower,
        word: e.word,
        emoji: e.emoji,
        phonicsOrHint: e.soundCue,
        speakQuery: `${e.lower}. ${e.soundCue}. ${e.word}`,
        speechLang: 'en' as Language,
      }));
    }
    if (scriptTab === 'en-upper') {
      if (englishIncludeWords) {
        return WORD_WRITING_BANKS.en.map((w) => ({
          id: `word-${w.word}`,
          display: w.word,
          word: w.word,
          emoji: w.emoji,
          phonicsOrHint: tText(w.hint, language),
          speakQuery: w.word,
          speechLang: 'en' as Language,
        }));
      }
      return ENGLISH_ALPHABET.map((e) => ({
        id: e.upper,
        display: e.upper,
        word: e.word,
        emoji: e.emoji,
        phonicsOrHint: e.soundCue,
        speakQuery: `${e.upper}. ${e.soundCue}. ${e.word}`,
        speechLang: 'en' as Language,
      }));
    }
    if (scriptTab === 'hi') {
      if (indicSubMode === 'words') {
        return WORD_WRITING_BANKS.hi.map((w) => ({
          id: `hi-w-${w.word}`,
          display: w.word,
          word: `${w.word} (${w.meaningEn})`,
          emoji: w.emoji,
          phonicsOrHint: tText(w.hint, language),
          speakQuery: w.word,
          speechLang: 'hi' as Language,
        }));
      }
      if (indicSubMode === 'matra') {
        return HINDI_MATRAS.map((m) => ({
          id: `hi-m-${m.sign}`,
          display: m.combinedSample,
          word: `${m.word} (${m.meaningEn})`,
          emoji: m.emoji,
          phonicsOrHint: `${m.name} · ${m.baseSample} = ${m.combinedSample}`,
          speakQuery: `${m.combinedSample}, ${m.word}`,
          speechLang: 'hi' as Language,
        }));
      }
      const list =
        indicSubMode === 'vowels'
          ? HINDI_SWAR
          : indicSubMode === 'consonants'
          ? HINDI_VYANJAN
          : HINDI_ADDITIONAL;
      return list.map((it) => ({
        id: it.letter,
        display: it.letter,
        word: `${it.word} (${it.meaningEn})`,
        emoji: it.emoji,
        phonicsOrHint: `${it.transliteration} · ${it.word}`,
        speakQuery: `${it.letter} से ${it.word}`,
        speechLang: 'hi' as Language,
      }));
    }
    if (scriptTab === 'as') {
      if (indicSubMode === 'words') {
        return WORD_WRITING_BANKS.as.map((w) => ({
          id: `as-w-${w.word}`,
          display: w.word,
          word: `${w.word} (${w.meaningEn})`,
          emoji: w.emoji,
          phonicsOrHint: tText(w.hint, language),
          speakQuery: w.word,
          speechLang: 'as' as Language,
        }));
      }
      if (indicSubMode === 'matra') {
        return ASSAMESE_SWARACIHNA.map((m) => ({
          id: `as-m-${m.sign}`,
          display: m.combinedSample,
          word: `${m.word} (${m.meaningEn})`,
          emoji: m.emoji,
          phonicsOrHint: `${m.name} · ${m.baseSample} = ${m.combinedSample}`,
          speakQuery: `${m.combinedSample}, ${m.word}`,
          speechLang: 'as' as Language,
        }));
      }
      if (indicSubMode === 'additional') {
        return ASSAMESE_CONJUNCTS.map((c) => ({
          id: `as-conj-${c.letter}`,
          display: c.letter,
          word: `${c.word} (${c.meaningEn})`,
          emoji: c.emoji,
          phonicsOrHint: `${c.components} = ${c.letter} · ${c.transliteration}`,
          speakQuery: `${c.letter}, ${c.word}`,
          speechLang: 'as' as Language,
        }));
      }
      const list = indicSubMode === 'vowels' ? ASSAMESE_SWARABORNA : ASSAMESE_BYANJANBORNA;
      return list.map((it) => ({
        id: it.letter,
        display: it.letter,
        word: `${it.word} (${it.meaningEn})`,
        emoji: it.emoji,
        phonicsOrHint: `${it.transliteration} · ${it.word}`,
        speakQuery: `${it.letter}, ${it.word}`,
        speechLang: 'as' as Language,
      }));
    }
    // Bengali
    if (indicSubMode === 'words') {
      return WORD_WRITING_BANKS.bn.map((w) => ({
        id: `bn-w-${w.word}`,
        display: w.word,
        word: `${w.word} (${w.meaningEn})`,
        emoji: w.emoji,
        phonicsOrHint: tText(w.hint, language),
        speakQuery: w.word,
        speechLang: 'bn' as Language,
      }));
    }
    if (indicSubMode === 'matra') {
      return BENGALI_SWARACIHNA.map((m) => ({
        id: `bn-m-${m.sign}`,
        display: m.combinedSample,
        word: `${m.word} (${m.meaningEn})`,
        emoji: m.emoji,
        phonicsOrHint: `${m.name} · ${m.baseSample} = ${m.combinedSample}`,
        speakQuery: `${m.combinedSample}, ${m.word}`,
        speechLang: 'bn' as Language,
      }));
    }
    if (indicSubMode === 'additional') {
      return BENGALI_CONJUNCTS.map((c) => ({
        id: `bn-conj-${c.letter}`,
        display: c.letter,
        word: `${c.word} (${c.meaningEn})`,
        emoji: c.emoji,
        phonicsOrHint: `${c.components} = ${c.letter} · ${c.transliteration}`,
        speakQuery: `${c.letter}, ${c.word}`,
        speechLang: 'bn' as Language,
      }));
    }
    const list = indicSubMode === 'vowels' ? BENGALI_SWARABORNA : BENGALI_BYANJANBORNA;
    return list.map((it) => ({
      id: it.letter,
      display: it.letter,
      word: `${it.word} (${it.meaningEn})`,
      emoji: it.emoji,
      phonicsOrHint: `${it.transliteration} · ${it.word}`,
      speakQuery: `${it.letter}, ${it.word}`,
      speechLang: 'bn' as Language,
    }));
  }, [scriptTab, indicSubMode, englishIncludeWords, language]);

  const currentEntry = activeEntries[selectedIndex % activeEntries.length] ?? activeEntries[0];
  const strokeSteps = useMemo(
    () => getStrokeStepsForCharacter(currentEntry.display, scriptTab),
    [currentEntry.display, scriptTab]
  );

  // Cycle stroke animation gently
  useEffect(() => {
    setAnimStepIdx(0);
    setAnimPlaying(true);
  }, [currentEntry.id, scriptTab]);

  useEffect(() => {
    if (!animPlaying || strokeSteps.length === 0) return;
    const timer = window.setInterval(() => {
      setAnimStepIdx((prev) => (prev + 1) % strokeSteps.length);
      setAnimTick((t) => t + 1);
    }, 1600);
    return () => window.clearInterval(timer);
  }, [animPlaying, strokeSteps.length]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const blank = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setHistory([blank]);
    setRedoStack([]);
    setStrokeCount(0);
    setCompletionMessage(null);
  };

  useEffect(() => {
    clearCanvas();
  }, [currentEntry.id, scriptTab, writingMode, paperStyle]);

  const getCanvasCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const getStylusWidth = (e: React.PointerEvent<HTMLCanvasElement>, baseWidth: number) => {
    if (tool === 'eraser') return baseWidth * 1.8;
    if (e.pointerType === 'pen' && e.pressure > 0) {
      return Math.max(3, baseWidth * (0.6 + e.pressure * 0.8));
    }
    return baseWidth;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pos = getCanvasCoords(e);
    lastPointRef.current = pos;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const w = getStylusWidth(e, penSize);
    ctx.save();
    ctx.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over';
    ctx.fillStyle = inkColor;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, w / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const pos = getCanvasCoords(e);

    ctx.save();
    ctx.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over';
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = getStylusWidth(e, penSize);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    ctx.restore();

    lastPointRef.current = pos;
  };

  const handlePointerUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setHistory((prev) => [...prev.slice(-24), snap]);
    setRedoStack([]);
    if (tool === 'pen') {
      setStrokeCount((c) => c + 1);
    }
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    if (!canvas || history.length <= 1) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const current = history[history.length - 1];
    const previous = history[history.length - 2];
    ctx.putImageData(previous, 0, 0);
    setHistory((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [...prev, current]);
  };

  const handleRedo = () => {
    const canvas = canvasRef.current;
    if (!canvas || redoStack.length === 0) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const nextSnap = redoStack[redoStack.length - 1];
    ctx.putImageData(nextSnap, 0, 0);
    setRedoStack((prev) => prev.slice(0, -1));
    setHistory((prev) => [...prev, nextSnap]);
  };

  const handleMarkComplete = () => {
    playCelebrationChime();
    onRecordPractice(scriptTab, currentEntry.display, 2);
    const practicedCount = (progress.practicedLetters[scriptTab]?.length ?? 0) + 1;
    const msg =
      practicedCount >= 26 && (scriptTab === 'en-lower' || scriptTab === 'en-upper')
        ? tText(ENCOURAGING_MESSAGES.alphabet[0], language)
        : writingMode === 'trace'
        ? tText(ENCOURAGING_MESSAGES.tracing[0], language)
        : tText(ENCOURAGING_MESSAGES.writing[0], language);
    setCompletionMessage(msg);
  };

  // Picture matching pool for Indic languages
  const matchPool = useMemo(() => {
    if (scriptTab === 'hi') return [...HINDI_SWAR, ...HINDI_VYANJAN.slice(0, 12)];
    if (scriptTab === 'as') return [...ASSAMESE_SWARABORNA, ...ASSAMESE_BYANJANBORNA.slice(0, 12)];
    return [...BENGALI_SWARABORNA, ...BENGALI_BYANJANBORNA.slice(0, 12)];
  }, [scriptTab]);

  const matchTarget = matchPool[matchIdx % matchPool.length];
  const matchOptions = useMemo(() => {
    const target = matchPool[matchIdx % matchPool.length];
    const distractors = matchPool
      .filter((x) => x.letter !== target.letter)
      .slice((matchIdx * 3) % Math.max(1, matchPool.length - 4), ((matchIdx * 3) % Math.max(1, matchPool.length - 4)) + 3);
    return [target, ...distractors].sort((a, b) => a.letter.localeCompare(b.letter));
  }, [matchPool, matchIdx]);

  const practicedSet = new Set(progress.practicedLetters[scriptTab] ?? []);
  const isIndic = scriptTab === 'hi' || scriptTab === 'as' || scriptTab === 'bn';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="space-y-4">
        <div>
          <p className="text-xs font-bold text-sky-700 mb-1">
            {language === 'hi'
              ? 'चार भाषाओं का लेखन अभ्यास · English a–z & A–Z · हिन्दी · অসমীয়া · বাংলা'
              : language === 'as'
              ? 'চাৰি ভাষাৰ হস্তাক্ষৰ অনুশীলন · English a–z & A–Z · हिन्दी · অসমীয়া · বাংলা'
              : language === 'bn'
              ? 'চার ভাষার হাতের লেখার অনুশীলন · English a–z & A–Z · हिन्दी · অসমীয়া · বাংলা'
              : 'Four-Language Writing Studio · English a–z & A–Z · Hindi · Assamese · Bengali'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            {language === 'hi'
              ? 'हैंडराइटिंग स्टूडियो (Handwriting Studio)'
              : language === 'as'
              ? 'হস্তাক্ষৰ ষ্টুডিঅ’ (Handwriting Studio)'
              : language === 'bn'
              ? 'হাতের লেখার স্টুডিও (Handwriting Studio)'
              : 'Handwriting Studio'}
          </h1>
          <p className="mt-2 text-base text-slate-600 max-w-2xl">
            {language === 'hi'
              ? 'स्ट्रोक क्रम देखें, डॉटेड अक्षरों पर पेंसिल चलाएँ, कॉपी करें या तीन-लाइन, चार-लाइन व सादे कागज़ पर स्वतंत्र रूप से लिखें।'
              : language === 'as'
              ? 'ষ্ট্ৰ’ক দিশ চাওক, বিন্দু আখৰত পেঞ্চিল চলাওক, নকল কৰক বা তিনি-ৰেখা, চাৰি-ৰেখা আৰু উকা কাগজত মুক্তভাৱে লিখক।'
              : language === 'bn'
              ? 'স্ট্রোকের দিক দেখো, বিন্দু অক্ষরে ট্রেস করো, দেখে লেখো অথবা ৩-লাইন, ৪-লাইন ও সাদা কাগজে স্বাধীনভাবে লেখো।'
              : 'Watch guided stroke order, trace dotted outlines, copy above writing lines, or write freely on 3-line, 4-line, or blank paper.'}
          </p>
        </div>

        <StudioProgressBanner
          language={language}
          progress={progress}
          onChangeAgeGroup={onChangeAgeGroup}
        />
      </header>

      {/* Script Selection Tabs */}
      <div
        role="tablist"
        aria-label="Handwriting language scripts"
        className="flex flex-wrap gap-2 bg-sky-50/80 border border-sky-200 p-2 rounded-2xl"
      >
        {(
          [
            { id: 'en-lower', label: 'English (a–z)' },
            { id: 'en-upper', label: 'English (A–Z)' },
            { id: 'hi', label: 'हिन्दी (Hindi)' },
            { id: 'as', label: 'অসমীয়া (Assamese)' },
            { id: 'bn', label: 'বাংলা (Bengali)' },
          ] as { id: HandwritingScriptTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={scriptTab === tab.id}
            onClick={() => {
              setScriptTab(tab.id);
              setSelectedIndex(0);
              setIndicSubMode('vowels');
              setEnglishIncludeWords(false);
              setMatchStatus(null);
            }}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap ${
              scriptTab === tab.id
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-sky-100/70'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Sub-module Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {!isIndic ? (
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setEnglishIncludeWords(false);
                setSelectedIndex(0);
              }}
              aria-pressed={!englishIncludeWords}
              className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                !englishIncludeWords
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {scriptTab === 'en-lower' ? 'Small Letters (a–z · 26)' : 'Capital Letters (A–Z · 26)'}
            </button>
            <button
              type="button"
              onClick={() => {
                setEnglishIncludeWords(true);
                setSelectedIndex(0);
              }}
              aria-pressed={englishIncludeWords}
              className={`px-4 py-2 rounded-xl text-xs font-bold border ${
                englishIncludeWords
                  ? 'bg-sky-700 text-white border-sky-700'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {language === 'bn' ? 'শব্দ লেখা' : language === 'hi' ? 'शब्द लेखन' : language === 'as' ? 'শব্দ লিখন' : 'Word Writing'}
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {(
              [
                {
                  id: 'vowels',
                  label:
                    scriptTab === 'hi'
                      ? `स्वर (${HINDI_SWAR.length})`
                      : scriptTab === 'as'
                      ? `স্বৰবৰ্ণ (${ASSAMESE_SWARABORNA.length})`
                      : `স্বরবর্ণ (${BENGALI_SWARABORNA.length})`,
                },
                {
                  id: 'consonants',
                  label:
                    scriptTab === 'hi'
                      ? `व्यंजन (${HINDI_VYANJAN.length})`
                      : scriptTab === 'as'
                      ? `ব্যঞ্জনবৰ্ণ (${ASSAMESE_BYANJANBORNA.length})`
                      : `ব্যঞ্জনবর্ণ (${BENGALI_BYANJANBORNA.length})`,
                },
                {
                  id: 'additional' as IndicSubMode,
                  label:
                    scriptTab === 'hi'
                      ? `संयुक्त व अतिरिक्त (${HINDI_ADDITIONAL.length})`
                      : scriptTab === 'as'
                      ? `যুক্তাক্ষৰ (${ASSAMESE_CONJUNCTS.length})`
                      : `যুক্তবর্ণ (${BENGALI_CONJUNCTS.length})`,
                },
                {
                  id: 'matra',
                  label:
                    scriptTab === 'hi'
                      ? `मात्रा (${HINDI_MATRAS.length})`
                      : scriptTab === 'as'
                      ? `স্বৰচিহ্ন (${ASSAMESE_SWARACIHNA.length})`
                      : `কারচিহ্ন (${BENGALI_SWARACIHNA.length})`,
                },
                {
                  id: 'words',
                  label:
                    scriptTab === 'hi'
                      ? 'शब्द लेखन'
                      : scriptTab === 'as'
                      ? 'শব্দ লিখন'
                      : 'শব্দ লেখা',
                },
                {
                  id: 'match',
                  label:
                    scriptTab === 'hi'
                      ? 'अक्षर-चित्र मिलान'
                      : scriptTab === 'as'
                      ? 'আখৰ-ছবি মিলোৱা'
                      : 'অক্ষর-ছবি মেলানো',
                },
              ] as { id: IndicSubMode; label: string }[]
            ).map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => {
                  setIndicSubMode(sub.id);
                  setSelectedIndex(0);
                  setMatchStatus(null);
                }}
                aria-pressed={indicSubMode === sub.id}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                  indicSubMode === sub.id
                    ? 'bg-sky-700 text-white border-sky-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-sky-50'
                }`}
              >
                {sub.label}
              </button>
            ))}
          </div>
        )}

        <p className="text-xs font-bold text-slate-500 tabular-nums">
          {language === 'bn'
            ? `অনুশীলন করা হয়েছে: ${practicedSet.size}`
            : language === 'hi'
            ? `अभ्यास किए गए: ${practicedSet.size}`
            : language === 'as'
            ? `অনুশীলন কৰা হৈছে: ${practicedSet.size}`
            : `Practised in this script: ${practicedSet.size}`}
        </p>
      </div>

      {/* Letter-to-Picture Matching Mini-Practice (for Hindi, Assamese, Bengali) */}
      {isIndic && indicSubMode === 'match' ? (
        <section className="bg-white rounded-3xl border border-sky-200 p-6 sm:p-8 space-y-6 max-w-2xl mx-auto text-center">
          <p className="text-xs font-bold text-sky-700">
            {scriptTab === 'hi'
              ? 'सही अक्षर को चित्र से मिलाएँ'
              : scriptTab === 'as'
              ? 'ছবিখনৰ সৈতে সঠিক আখৰ মিলাওক'
              : 'ছবির সাথে সঠিক অক্ষর মেলাও'}
          </p>
          <div className="w-28 h-28 mx-auto rounded-3xl bg-amber-50 border border-amber-200 flex items-center justify-center text-6xl">
            {matchTarget.emoji}
          </div>
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            {matchTarget.word} <span className="text-base font-semibold text-slate-500">({matchTarget.meaningEn})</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {matchOptions.map((opt) => (
              <button
                key={opt.letter}
                type="button"
                onClick={() => {
                  if (opt.letter === matchTarget.letter) {
                    setMatchStatus('correct');
                    playCelebrationChime();
                    onRecordPractice(scriptTab, opt.letter, 2);
                  } else {
                    setMatchStatus('wrong');
                    playGentleTone(260, 140);
                  }
                }}
                className="min-h-[76px] rounded-2xl border-2 border-slate-200 hover:border-sky-500 bg-[#FFFDF8] font-display text-4xl font-extrabold text-slate-900 transition-transform active:scale-95"
              >
                {opt.letter}
              </button>
            ))}
          </div>
          {matchStatus && (
            <div role="status" className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <p className={`text-sm font-bold ${matchStatus === 'correct' ? 'text-emerald-800' : 'text-amber-800'}`}>
                {matchStatus === 'correct'
                  ? tText(ENCOURAGING_MESSAGES.writing[0], language)
                  : language === 'bn'
                  ? 'আরেকবার চেষ্টা করো!'
                  : language === 'hi'
                  ? 'फिर से प्रयास करें!'
                  : language === 'as'
                  ? 'আকৌ চেষ্টা কৰক!'
                  : 'Try another letter!'}
              </p>
              {matchStatus === 'correct' && (
                <button
                  type="button"
                  onClick={() => {
                    setMatchIdx((i) => i + 1);
                    setMatchStatus(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-xs font-bold"
                >
                  {language === 'bn' ? 'পরের ছবি' : language === 'hi' ? 'अगला चित्र' : language === 'as' ? 'পৰৱৰ্তী ছবি' : 'Next Picture'}
                </button>
              )}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Letter / Word Picker Strip */}
          <div className="flex flex-wrap gap-2 bg-white rounded-3xl border border-slate-200 p-4">
            {activeEntries.map((entry, idx) => {
              const isSelected = idx === selectedIndex % activeEntries.length;
              const isPractised = practicedSet.has(entry.display);
              return (
                <button
                  key={`${entry.id}-${idx}`}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-pressed={isSelected}
                  className={`min-w-[46px] min-h-[46px] px-3 py-1.5 rounded-xl font-display text-lg font-extrabold border-2 transition-all relative ${
                    isSelected
                      ? 'bg-[#D94A2B] text-white border-[#D94A2B] scale-105'
                      : isPractised
                      ? 'bg-emerald-50 text-emerald-950 border-emerald-300 hover:border-emerald-500'
                      : 'bg-[#FFFDF8] text-slate-900 border-slate-200 hover:border-sky-400'
                  }`}
                >
                  {entry.display}
                </button>
              );
            })}
          </div>

          {/* Two-Zone Interactive Handwriting Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT: Large Letter Display, Animated Stroke Order, Picture & Phonics */}
            <aside className="lg:col-span-4 bg-white rounded-3xl border border-sky-200/80 p-5 sm:p-6 space-y-5">
              {/* Example Picture & Word */}
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-[#FEF6E0] border border-amber-200 flex items-center justify-center text-5xl shrink-0" aria-hidden="true">
                  {currentEntry.emoji}
                </div>
                <div className="min-w-0">
                  <p className="font-display text-4xl font-extrabold text-slate-900 leading-none">
                    {currentEntry.display}
                  </p>
                  <p className="mt-1.5 font-display text-lg font-bold text-slate-800 truncate">
                    {currentEntry.word}
                  </p>
                  <p className="text-xs font-semibold text-slate-500">{currentEntry.phonicsOrHint}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => speakText(currentEntry.speakQuery, currentEntry.speechLang, 0.84)}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-sm font-bold transition-colors"
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? 'उच्चारण और ध्वनि सुनें'
                    : language === 'as'
                    ? 'উচ্চাৰণ আৰু ধ্বনি শুনক'
                    : language === 'bn'
                    ? 'উচ্চারণ ও ধ্বনি শোনো'
                    : 'Listen to Phonics & Word'}
                </span>
              </button>

              {/* Animated Stroke-Order Demonstration Box */}
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-extrabold text-slate-700">
                    {language === 'hi'
                      ? 'स्ट्रोक क्रम और दिशा'
                      : language === 'as'
                      ? 'ষ্ট্ৰ’ক ক্ৰম আৰু দিশ'
                      : language === 'bn'
                      ? 'স্ট্রোকের ক্রম ও দিক'
                      : 'Stroke Order & Direction'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setAnimStepIdx(0);
                      setAnimPlaying(true);
                      setAnimTick((t) => t + 1);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-100 hover:bg-sky-200 text-sky-900 text-[11px] font-bold"
                  >
                    <Play className="w-3 h-3" aria-hidden="true" />
                    <span>{language === 'bn' ? 'আবার দেখো' : language === 'hi' ? 'फिर देखें' : language === 'as' ? 'আকৌ চাওক' : 'Replay'}</span>
                  </button>
                </div>

                <div className="relative bg-white rounded-xl border border-slate-200 aspect-square max-w-[210px] mx-auto overflow-hidden">
                  <svg viewBox="0 0 200 200" className="w-full h-full" aria-label={`Stroke guide for ${currentEntry.display}`}>
                    {/* Four-line faint guides */}
                    <line x1="12" y1="42" x2="188" y2="42" stroke="#FCA5A5" strokeWidth="1" />
                    <line x1="12" y1="100" x2="188" y2="100" stroke="#93C5FD" strokeWidth="1" strokeDasharray="4 4" />
                    <line x1="12" y1="158" x2="188" y2="158" stroke="#60A5FA" strokeWidth="1.2" />

                    {/* Ghost character behind for Indic or words */}
                    {(isIndic || currentEntry.display.length > 1) && (
                      <text
                        x="100"
                        y="138"
                        textAnchor="middle"
                        fontSize={currentEntry.display.length > 2 ? '54' : '110'}
                        fontWeight="700"
                        fill="#E2E8F0"
                      >
                        {currentEntry.display}
                      </text>
                    )}

                    {/* Numbered directional stroke paths */}
                    {strokeSteps.map((step, i) => {
                      const isActive = i === animStepIdx % strokeSteps.length;
                      return (
                        <g key={`${step.d}-${i}-${animTick}`}>
                          <path
                            d={step.d}
                            fill="none"
                            stroke={isActive ? '#D94A2B' : '#94A3B8'}
                            strokeWidth={isActive ? '7' : '5'}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeDasharray={isActive ? undefined : '5 5'}
                            opacity={isActive ? 0.95 : 0.6}
                          />
                          <circle
                            cx={step.start.x}
                            cy={step.start.y}
                            r="10"
                            fill={isActive ? '#10B981' : '#334155'}
                          />
                          <text
                            x={step.start.x}
                            y={step.start.y + 4}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight="800"
                            fill="#FFFFFF"
                          >
                            {i + 1}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <ol className="space-y-1 text-xs font-semibold text-slate-600">
                  {strokeSteps.map((s, i) => (
                    <li
                      key={s.label + i}
                      className={`px-2.5 py-1 rounded-lg ${
                        i === animStepIdx % strokeSteps.length
                          ? 'bg-amber-100 text-amber-950 font-bold'
                          : ''
                      }`}
                    >
                      {i + 1}. {s.label}
                    </li>
                  ))}
                </ol>
              </div>
            </aside>

            {/* RIGHT: Interactive Writing Canvas + 3 Modes + 3 Paper Styles + Tools */}
            <section className="lg:col-span-8 bg-white rounded-3xl border border-amber-200/90 p-5 sm:p-6 space-y-4 shadow-xs">
              {/* Mode & Paper Style Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                {/* 3 Writing Modes */}
                <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-amber-50 border border-amber-200">
                  {(
                    [
                      {
                        id: 'trace',
                        label:
                          language === 'hi'
                            ? '1. ट्रेस करें'
                            : language === 'as'
                            ? '১. ট্ৰেচ কৰক'
                            : language === 'bn'
                            ? '১. ট্রেস করো'
                            : '1. Trace',
                      },
                      {
                        id: 'copy',
                        label:
                          language === 'hi'
                            ? '2. कॉपी करें'
                            : language === 'as'
                            ? '২. নকল কৰক'
                            : language === 'bn'
                            ? '২. দেখে লেখো'
                            : '2. Copy',
                      },
                      {
                        id: 'free',
                        label:
                          language === 'hi'
                            ? '3. स्वतंत्र लेखन'
                            : language === 'as'
                            ? '৩. মুক্ত লিখন'
                            : language === 'bn'
                            ? '৩. মুক্ত লেখা'
                            : '3. Free Writing',
                      },
                    ] as { id: HandwritingMode; label: string }[]
                  ).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setWritingMode(m.id)}
                      aria-pressed={writingMode === m.id}
                      className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                        writingMode === m.id
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-700 hover:bg-white'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {/* 3 Paper Styles */}
                <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-sky-50 border border-sky-200">
                  {(
                    [
                      {
                        id: 'three-line',
                        label:
                          language === 'hi'
                            ? '3-लाइन पेपर'
                            : language === 'as'
                            ? '৩-ৰেখা কাগজ'
                            : language === 'bn'
                            ? '৩-লাইন কাগজ'
                            : '3-Line Paper',
                      },
                      {
                        id: 'four-line',
                        label:
                          language === 'hi'
                            ? '4-लाइन पेपर'
                            : language === 'as'
                            ? '৪-ৰেখা কাগজ'
                            : language === 'bn'
                            ? '৪-লাইন কাগজ'
                            : '4-Line Paper',
                      },
                      {
                        id: 'blank',
                        label:
                          language === 'hi'
                            ? 'सादा पेपर'
                            : language === 'as'
                            ? 'উকা কাগজ'
                            : language === 'bn'
                            ? 'সাদা কাগজ'
                            : 'Blank Paper',
                      },
                    ] as { id: PaperStyle; label: string }[]
                  ).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPaperStyle(p.id)}
                      aria-pressed={paperStyle === p.id}
                      className={`px-3 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                        paperStyle === p.id
                          ? 'bg-sky-700 text-white'
                          : 'text-slate-700 hover:bg-white'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Copy Mode Sample Strip */}
              {writingMode === 'copy' && (
                <div className="rounded-2xl bg-sky-50/70 border border-sky-200 px-5 py-3 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold text-sky-900">
                      {language === 'bn'
                        ? 'নমুনা দেখে নিচের লাইনে লেখো:'
                        : language === 'hi'
                        ? 'ऊपर देखकर नीचे की रेखाओं पर लिखें:'
                        : language === 'as'
                        ? 'নমুনা চাই তলৰ ৰেখাত লিখক:'
                        : 'Sample Letter — Copy neatly onto the writing lines below:'}
                    </p>
                  </div>
                  <span className="font-display text-5xl font-extrabold text-slate-900">
                    {currentEntry.display}
                  </span>
                </div>
              )}

              {/* Interactive Canvas Stage with Paper Guides & Trace Overlay */}
              <div className="relative rounded-3xl border-2 border-amber-300 bg-[#FFFDF7] overflow-hidden touch-none select-none">
                {/* Underlying Paper Guide Lines + Trace Dotted Letter */}
                <svg
                  viewBox="0 0 720 340"
                  className="w-full h-[270px] sm:h-[340px] pointer-events-none block"
                  aria-hidden="true"
                >
                  {paperStyle === 'three-line' && (
                    <>
                      <line x1="24" y1="80" x2="696" y2="80" stroke="#93C5FD" strokeWidth="2" />
                      <line x1="24" y1="170" x2="696" y2="170" stroke="#93C5FD" strokeWidth="2" strokeDasharray="8 8" />
                      <line x1="24" y1="260" x2="696" y2="260" stroke="#3B82F6" strokeWidth="2.5" />
                    </>
                  )}
                  {paperStyle === 'four-line' && (
                    <>
                      <line x1="24" y1="68" x2="696" y2="68" stroke="#FCA5A5" strokeWidth="2" />
                      <line x1="24" y1="146" x2="696" y2="146" stroke="#93C5FD" strokeWidth="2" strokeDasharray="7 7" />
                      <line x1="24" y1="224" x2="696" y2="224" stroke="#60A5FA" strokeWidth="2.5" />
                      <line x1="24" y1="296" x2="696" y2="296" stroke="#FCA5A5" strokeWidth="2" />
                    </>
                  )}

                  {/* Mode 1: Dotted Trace Guide + Starting Green Dot */}
                  {writingMode === 'trace' && (
                    <>
                      <text
                        x="360"
                        y={paperStyle === 'four-line' ? '220' : '240'}
                        textAnchor="middle"
                        fontSize={currentEntry.display.length > 2 ? '112' : '190'}
                        fontWeight="700"
                        fill="none"
                        stroke="#94A3B8"
                        strokeWidth="3.5"
                        strokeDasharray="9 8"
                      >
                        {currentEntry.display}
                      </text>
                      {/* Starting guide marker aligned to first stroke start */}
                      {(() => {
                        const firstStart = strokeSteps[0]?.start ?? { x: 80, y: 70 };
                        const dotX = !isIndic && currentEntry.display.length === 1
                          ? 260 + firstStart.x
                          : 270;
                        const dotY = !isIndic && currentEntry.display.length === 1
                          ? 50 + firstStart.y * 1.15
                          : 108;
                        return (
                          <>
                            <circle cx={dotX} cy={dotY} r="10" fill="#22C55E" opacity="0.88" />
                            <text x={dotX} y={dotY + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">
                              1
                            </text>
                          </>
                        );
                      })()}
                    </>
                  )}
                </svg>

                {/* Live Pointer Drawing Canvas Overlay */}
                <canvas
                  ref={canvasRef}
                  width={720}
                  height={340}
                  data-testid="handwriting-canvas"
                  aria-label={`Interactive handwriting canvas for ${currentEntry.display}`}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
                />
              </div>

              {/* Drawing Toolbar: Pen, Eraser, Colours, Size, Undo, Redo, Clear */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTool('pen')}
                    aria-pressed={tool === 'pen'}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border ${
                      tool === 'pen'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'পেন্সিল' : language === 'hi' ? 'पेंसिल' : language === 'as' ? 'পেঞ্চিল' : 'Pencil'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setTool('eraser')}
                    aria-pressed={tool === 'eraser'}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border ${
                      tool === 'eraser'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200'
                    }`}
                  >
                    <Eraser className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'রবার' : language === 'hi' ? 'रबड़' : language === 'as' ? 'ৰবৰ' : 'Eraser'}</span>
                  </button>

                  <div className="flex items-center gap-1.5 pl-1">
                    {INK_COLORS.map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        onClick={() => {
                          setInkColor(c.hex);
                          setTool('pen');
                        }}
                        aria-label={c.name}
                        className={`w-7 h-7 rounded-full border-2 transition-transform ${
                          inkColor === c.hex && tool === 'pen' ? 'border-slate-900 scale-110' : 'border-white shadow-xs'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>

                  <label className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 ml-1">
                    <span>{penSize}px</span>
                    <input
                      type="range"
                      min={5}
                      max={22}
                      value={penSize}
                      onChange={(e) => setPenSize(Number(e.target.value))}
                      className="w-20 accent-[#D94A2B]"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleUndo}
                    disabled={history.length <= 1}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-xs font-bold"
                  >
                    <Undo2 className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'আগের ধাপ' : language === 'hi' ? 'पूर्ववत' : language === 'as' ? 'আগৰ' : 'Undo'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRedo}
                    disabled={redoStack.length === 0}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-xs font-bold"
                  >
                    <Redo2 className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'পুনরায়' : language === 'hi' ? 'पुनः' : language === 'as' ? 'পুনৰ' : 'Redo'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={clearCanvas}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 text-xs font-bold border border-rose-200"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'মুছে ফেলো' : language === 'hi' ? 'साफ़ करें' : language === 'as' ? 'মচি পেলাওক' : 'Clear & Retry'}</span>
                  </button>
                </div>
              </div>

              {/* Action Row: Finish & Next Letter */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleMarkComplete}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold transition-colors"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {language === 'hi'
                      ? 'मैंने लिख लिया! सितारा पाएँ'
                      : language === 'as'
                      ? 'মই লিখিলোঁ! তৰা লাভ কৰক'
                      : language === 'bn'
                      ? 'আমার লেখা হয়ে গেছে! তারা নাও'
                      : 'I Finished Writing! Earn Stars'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedIndex((i) => (i + 1) % activeEntries.length)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-sm font-bold transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>
                    {language === 'hi'
                      ? 'अगला अक्षर'
                      : language === 'as'
                      ? 'পৰৱৰ্তী আখৰ'
                      : language === 'bn'
                      ? 'পরের অক্ষর'
                      : 'Next Letter'}
                  </span>
                </button>
              </div>

              {completionMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-3.5 flex items-center gap-3 text-emerald-950 font-display font-extrabold text-base"
                >
                  <span aria-hidden="true">🌟</span>
                  <span>
                    {completionMessage}{' '}
                    {strokeCount > 0 ? `(${strokeCount} ${language === 'bn' ? 'স্ট্রোক' : 'strokes'})` : ''}
                  </span>
                </div>
              )}
            </section>
          </div>
        </>
      )}
    </div>
  );
}
