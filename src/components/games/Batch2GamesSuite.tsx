import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Eraser,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  Undo2,
  Volume2,
} from 'lucide-react';
import {
  Batch2GameId,
  GameDifficulty,
  Language,
  LocalizedText,
  tText,
} from '../../types/learning';
import {
  BASE_PAINT_BOTTLES,
  BasePaintId,
  BATCH2_GAMES_CATALOG,
  COLOUR_MIX_CHALLENGES,
  evaluatePaintMix,
  evaluateSymmetryProgress,
  EXPLORER_GK_ROUNDS,
  fuseMatraWord,
  GEO_CLUE_ROUNDS,
  GEO_SHAPE_NAMES,
  GeoShapeId,
  MATRA_MAGIC_BANKS,
  MatraMagicGameId,
  ROBOT_PUZZLES,
  RobotDir,
  ScaleClue,
  simulateRobotProgram,
  STICKER_SCENES,
  SYMMETRY_ARTWORKS,
  SYMMETRY_PALETTE,
  WEIGHT_LOGIC_ROUNDS,
} from '../../data/batch2GamesBank';
import { GameArena } from './GameArena';
import { playGentleTone, speakText } from '../../utils/speechAndAudio';

interface Batch2GameProps {
  gameId: Batch2GameId;
  language: Language;
  bestScore?: number;
  onBack: () => void;
  onFinish: (score: number, total: number) => void;
}

const META_BY_ID = new Map(BATCH2_GAMES_CATALOG.map((item) => [item.id, item]));

const L = (en: string, hi: string, as: string, bn: string): LocalizedText => ({
  en,
  hi,
  as,
  bn,
});

const DIFFICULTY_LABELS: Record<GameDifficulty, LocalizedText> = {
  easy: L('Easy', 'आसान', 'সহজ', 'সহজ'),
  medium: L('Medium', 'मध्यम', 'মধ্যম', 'মাঝারি'),
  hard: L('Hard', 'कठिन', 'কঠিন', 'কঠিন'),
};

const UI = {
  greatJob: L('Awesome! Spot on!', 'शाबाश! बिल्कुल सही!', 'বৰ ধুনীয়া! একদম শুদ্ধ!', 'দারুণ! একদম ঠিক হয়েছে!'),
  tryAgain: L('Almost! Let us try another one.', 'लगभग सही! एक बार फिर कोशिश करें।', 'প্ৰায় হ’ল! আকৌ এবাৰ চেষ্টা কৰক।', 'প্রায় হয়ে গিয়েছিল! আরেকবার চেষ্টা করো।'),
  listen: L('Listen', 'सुनें', 'শুনক', 'শোনো'),
  clear: L('Clear', 'साफ़ करें', 'মচি দিয়ক', 'মুছে ফেলো'),
  undo: L('Undo', 'वापस लें', 'উভতাই আনক', 'আগের ধাপ'),
  hint: L('Show Hint', 'संकेत देखें', 'ইংগিত চাওক', 'হিন্ট দেখো'),
  nextRound: L('Next →', 'अगला →', 'পৰৱৰ্তী →', 'পরেরটা →'),
  finishStars: L('See My Stars ⭐', 'मेरे तारे देखें ⭐', 'মোৰ তৰা চাওক ⭐', 'আমার তারা দেখো ⭐'),
  mirrorMatched: L('Mirror Parts Matched', 'दर्पण हिस्से मिले', 'মিলা অংশ', 'মেলানো অংশ'),
  mirrorLeftLabel: L('Copy This Side', 'इसे देखें', 'এইফাল চাওক', 'এই পাশ দেখো'),
  mirrorRightLabel: L('Paint Mirror Side', 'इधर रंग भरें', 'এইফালে ৰং ভৰাওক', 'এই পাশে রং করো'),
  eraser: L('Eraser', 'रबड़', 'ৰবৰ', 'ইরেজার'),
  stickerPlaced: L('Stickers Placed', 'स्टिकर लगे', 'ষ্টিকাৰ লগোৱা হ’ল', 'স্টিকার বসানো হয়েছে'),
  selectStickerFirst: L('Step 1: Tap a sticker below, then tap its matching glowing spot!', 'कदम 1: नीचे से स्टिकर चुनें, फिर चित्र में सही स्थान पर टैप करें!', 'প্ৰথমে তলৰ পৰা ষ্টিকাৰ বাছক, তাৰ পাছত ছবিৰ শুদ্ধ ঠাইত টেপ কৰক!', 'প্রথমে নিচ থেকে একটি স্টিকার বেছে নাও, তারপর ছবির সঠিক ঘরে ট্যাপ করো!'),
  nowTapSpot: L('Step 2: Now tap the glowing spot where this sticker belongs!', 'कदम 2: अब चित्र में सही चमकते स्थान पर टैप करें!', 'এতিয়া ছবিৰ শুদ্ধ উজ্জ্বল ঠাইত টেপ কৰক!', 'এবার ছবির সঠিক উজ্জ্বল ঘরটিতে ট্যাপ করো!'),
  wrongSpot: L('Oops! Check the story clue on that spot and try another!', 'ओह! उस स्थान का संकेत पढ़ें और फिर कोशिश करें!', 'সেই ঠাইৰ ইংগিতটো পঢ়ি আকৌ চেষ্টা কৰক!', 'ওহো! ওই ঘরের গল্পের ইঙ্গিত পড়ে আবার চেষ্টা করো!'),
  targetShade: L('Make This Colour', 'यह रंग बनाएँ', 'এই ৰংটো বনাওক', 'এই রংটি বানাও'),
  tapTwoBottles: L('Tap 2 paint bottles to pour into the mixing bowl:', 'प्याले में मिलाने के लिए 2 रंग चुनें:', 'পাত্ৰত মিহলাবলৈ ২টা ৰঙৰ বটল বাছক:', 'পাত্রে মেশাতে ২টি রঙের বোতলে ট্যাপ করো:'),
  mixingBowl: L('Magic Mixing Bowl', 'जादुई रंग प्याला', 'যাদুকৰী ৰঙৰ পাত্ৰ', 'জাদুর রং মেশানোর পাত্র'),
  notQuiteMix: L('Ooh, interesting shade! Clear the bowl or peek at a hint to match!', 'अच्छा प्रयास! प्याला साफ़ कर फिर से दो रंग मिलाएँ!', 'ধুনীয়া চেষ্টা! পাত্ৰটো খালী কৰি আকৌ দুটা ৰং মিহলাই চাওক!', 'ভালো চেষ্টা! পাত্র খালি করে আরেকবার দুটি রং মিশিয়ে দেখো!'),
  runCode: L('Run Code', 'कोड चलाएँ', 'চলাওক', 'কোড চালাও'),
  stepProgram: L('Your Robot Steps', 'रोबोट के कदम', 'ৰবটৰ খোজবোৰ', 'রোবটের ধাপগুলো'),
  tapArrowsPrompt: L('Tap arrows to queue steps, then tap Run Code!', 'कदम जोड़ने के लिए तीर दबाएँ, फिर कोड चलाएँ दबाएँ!', 'কাঁড়ত টিপি খোজ সজাওক, তাৰ পাছত চলাওক টিপক!', 'তীরগুলোতে ট্যাপ করে পথ সাজাও, তারপর কোড চালাও টিপো!'),
  robotBlocked: L('Bonk! Robot bumped an obstacle or edge. Clear or Undo to reroute!', 'अरे! रास्ता बंद है। वापस लें या साफ़ कर नया रास्ता बनाएँ!', 'বাট বন্ধ আছে! উভতাই আনক বা মচি আকৌ পথ সজাওক!', 'আরে! সামনে বাধা আছে। আগের ধাপ বা মুছে নতুন পথ সাজাও!'),
  robotShort: L('So close! Robot needs a few more steps to reach the star.', 'बिल्कुल पास! तारे तक पहुँचने के लिए थोड़े और कदम जोड़ें।', 'খুব ওচৰ পালেগৈ! তৰাটোলৈ আৰু কেইটামান খোজ যোগ দিয়ক।', 'একদম কাছেই! তারার কাছে পৌঁছাতে আরও কয়েকটি ধাপ যোগ করো।'),
  findWeightOf: L('What is the secret weight of', 'इसका छिपा वज़न क्या है:', 'ইয়াৰ গোপন ওজন কিমান:', 'এর গোপন ওজন কত:'),
  didYouKnow: L('Did You Know?', 'क्या आप जानते हैं?', 'আপুনি জানেনে?', 'তুমি কি জানো?'),
};

function DifficultySwitcher({
  language,
  difficulty,
  onChange,
}: {
  language: Language;
  difficulty: GameDifficulty;
  onChange: (level: GameDifficulty) => void;
}) {
  const levels: GameDifficulty[] = ['easy', 'medium', 'hard'];
  return (
    <div
      className="inline-flex items-center gap-1 p-1 rounded-2xl bg-amber-50 border border-amber-200"
      role="group"
      aria-label="Difficulty"
    >
      {levels.map((lvl) => {
        const active = difficulty === lvl;
        return (
          <button
            key={lvl}
            type="button"
            onClick={() => onChange(lvl)}
            aria-pressed={active}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-colors min-h-[36px] ${
              active
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-amber-950 hover:bg-amber-100'
            }`}
          >
            {tText(DIFFICULTY_LABELS[lvl], language)}
          </button>
        );
      })}
    </div>
  );
}

function deterministicShuffle<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = (i * 5 + seed * 3 + 1) % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

// =========================================================================
// CUSTOM PASTEL SVG RENDERERS
// =========================================================================
function GeoShapeSvg({ shape, size = 76 }: { shape: GeoShapeId; size?: number }) {
  const colorMap: Record<GeoShapeId, { fill: string; stroke: string; bg: string }> = {
    circle: { fill: '#38BDF8', stroke: '#0284C7', bg: '#F0F9FF' },
    triangle: { fill: '#FB7185', stroke: '#BE123C', bg: '#FFF1F2' },
    square: { fill: '#34D399', stroke: '#047857', bg: '#ECFDF5' },
    rectangle: { fill: '#FBBF24', stroke: '#B45309', bg: '#FFFBEB' },
    oval: { fill: '#A78BFA', stroke: '#6D28D9', bg: '#F5F3FF' },
    diamond: { fill: '#F472B6', stroke: '#BE185D', bg: '#FDF2F8' },
    pentagon: { fill: '#60A5FA', stroke: '#1D4ED8', bg: '#EFF6FF' },
    hexagon: { fill: '#F59E0B', stroke: '#92400E', bg: '#FEF3C7' },
    star: { fill: '#FACC15', stroke: '#A16207', bg: '#FEFCE8' },
    crescent: { fill: '#818CF8', stroke: '#4338CA', bg: '#EEF2FF' },
    semicircle: { fill: '#2DD4BF', stroke: '#0F766E', bg: '#F0FDFA' },
    trapezoid: { fill: '#FB923C', stroke: '#C2410C', bg: '#FFF7ED' },
  };
  const c = colorMap[shape];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="mx-auto block" aria-hidden="true">
      <rect x="4" y="4" width="92" height="92" rx="20" fill={c.bg} stroke="#E2E8F0" strokeWidth="2" />
      {shape === 'circle' && <circle cx="50" cy="50" r="30" fill={c.fill} stroke={c.stroke} strokeWidth="4" />}
      {shape === 'triangle' && <polygon points="50,18 82,78 18,78" fill={c.fill} stroke={c.stroke} strokeWidth="4" strokeLinejoin="round" />}
      {shape === 'square' && <rect x="22" y="22" width="56" height="56" rx="6" fill={c.fill} stroke={c.stroke} strokeWidth="4" />}
      {shape === 'rectangle' && <rect x="14" y="30" width="72" height="40" rx="6" fill={c.fill} stroke={c.stroke} strokeWidth="4" />}
      {shape === 'oval' && <ellipse cx="50" cy="50" rx="34" ry="22" fill={c.fill} stroke={c.stroke} strokeWidth="4" />}
      {shape === 'diamond' && <polygon points="50,14 80,50 50,86 20,50" fill={c.fill} stroke={c.stroke} strokeWidth="4" strokeLinejoin="round" />}
      {shape === 'pentagon' && <polygon points="50,15 83,39 70,79 30,79 17,39" fill={c.fill} stroke={c.stroke} strokeWidth="4" strokeLinejoin="round" />}
      {shape === 'hexagon' && <polygon points="50,15 80,32 80,68 50,85 20,68 20,32" fill={c.fill} stroke={c.stroke} strokeWidth="4" strokeLinejoin="round" />}
      {shape === 'star' && (
        <polygon
          points="50,13 60,37 86,39 66,56 72,82 50,68 28,82 34,56 14,39 40,37"
          fill={c.fill}
          stroke={c.stroke}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      )}
      {shape === 'crescent' && (
        <path
          d="M 64 20 A 30 30 0 1 0 64 80 A 22 22 0 1 1 64 20 Z"
          fill={c.fill}
          stroke={c.stroke}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      )}
      {shape === 'semicircle' && (
        <path
          d="M 18 68 A 32 32 0 0 1 82 68 Z"
          fill={c.fill}
          stroke={c.stroke}
          strokeWidth="4"
          strokeLinejoin="round"
        />
      )}
      {shape === 'trapezoid' && (
        <polygon points="30,28 70,28 84,74 16,74" fill={c.fill} stroke={c.stroke} strokeWidth="4" strokeLinejoin="round" />
      )}
    </svg>
  );
}

function BalanceScaleSvg({ clue }: { clue: ScaleClue }) {
  return (
    <div className="rounded-2xl bg-white border-2 border-amber-200 px-4 py-3 shadow-xs">
      <div className="flex items-center justify-between gap-3">
        {/* Left Pan */}
        <div className="flex-1 flex flex-col items-center">
          <div className="min-h-[44px] flex items-center justify-center gap-1.5 text-2xl sm:text-3xl">
            {clue.leftItems.map((em, i) => (
              <span key={i} aria-hidden="true">
                {em}
              </span>
            ))}
          </div>
          <div className="w-full h-2.5 rounded-full bg-amber-300 border border-amber-500" />
        </div>

        {/* Balance Fulcrum */}
        <div className="flex flex-col items-center shrink-0">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 border border-emerald-400 font-display text-lg font-extrabold text-emerald-900">
            =
          </span>
          <div className="w-0 h-0 border-l-[10px] border-r-[10px] border-b-[14px] border-l-transparent border-r-transparent border-b-amber-500 mt-1" />
        </div>

        {/* Right Pan */}
        <div className="flex-1 flex flex-col items-center">
          <div className="min-h-[44px] flex items-center justify-center">
            <span className="inline-flex items-center justify-center px-4 py-1 rounded-xl bg-sky-100 border-2 border-sky-400 font-display text-2xl font-extrabold text-sky-950 tabular-nums">
              {clue.rightWeight}
            </span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-amber-300 border border-amber-500" />
        </div>
      </div>
    </div>
  );
}

// =========================================================================
// GAME 1 (88): MAGIC MIRROR ART PAINTER
// =========================================================================
function SymmetrySketchStudioGame({ language, bestScore, onBack, onFinish }: Batch2GameProps) {
  const meta = META_BY_ID.get('b2-symmetry-sketch-studio')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const artworks = SYMMETRY_ARTWORKS[difficulty];
  const [step, setStep] = useState(0);
  const current = artworks[step];

  const [activeColor, setActiveColor] = useState<string>(() => current?.paletteIds[0] ?? 'pink');
  const [paintedMap, setPaintedMap] = useState<Record<string, string>>({});
  const [score, setScore] = useState(0);
  const [solved, setSolved] = useState(false);
  const [completed, setCompleted] = useState(false);

  const loadArt = (diff: GameDifficulty, idx: number) => {
    const nextArt = SYMMETRY_ARTWORKS[diff][idx];
    setActiveColor(nextArt.paletteIds[0]);
    setPaintedMap({});
    setSolved(false);
  };

  const resetGame = (nextDiff?: GameDifficulty) => {
    const d = nextDiff ?? difficulty;
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setScore(0);
    setCompleted(false);
    loadArt(d, 0);
  };

  const progress = current
    ? evaluateSymmetryProgress(current.zones, paintedMap)
    : { matched: 0, total: 0, isComplete: false };

  const handlePaintRightZone = (zoneId: string) => {
    if (!current || solved) return;
    const nextMap = { ...paintedMap };
    if (activeColor === 'erase') {
      delete nextMap[zoneId];
      playGentleTone(340, 80);
    } else {
      nextMap[zoneId] = activeColor;
      const target = current.zones.find((z) => z.id === zoneId)?.targetColor;
      playGentleTone(target === activeColor ? 660 : 420, 95);
    }
    setPaintedMap(nextMap);

    const nextEval = evaluateSymmetryProgress(current.zones, nextMap);
    if (nextEval.isComplete) {
      playGentleTone(780, 200);
      setSolved(true);
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (step + 1 >= artworks.length) {
      setCompleted(true);
      onFinish(score, artworks.length);
    } else {
      const nextStep = step + 1;
      setStep(nextStep);
      loadArt(difficulty, nextStep);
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
      total={artworks.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => resetGame()}
      extraControls={
        <DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />
      }
    >
      {current && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-pink-50 border border-pink-200 px-4 py-2.5">
            <p className="font-display text-lg font-extrabold text-slate-900">
              {current.emoji} {tText(current.name, language)}
            </p>
            <span className="text-sm font-extrabold text-pink-900 tabular-nums">
              {tText(UI.mirrorMatched, language)}: {progress.matched} / {progress.total}
            </span>
          </div>

          {/* Mirror SVG Canvas */}
          <div className="rounded-3xl bg-[#FFFDF9] border-2 border-pink-200 p-3 sm:p-4">
            <div className="flex items-center justify-between max-w-[340px] mx-auto mb-1.5 text-xs font-extrabold uppercase tracking-wide text-slate-500">
              <span>{tText(UI.mirrorLeftLabel, language)}</span>
              <span>{tText(UI.mirrorRightLabel, language)}</span>
            </div>
            <svg
              viewBox="0 0 280 220"
              className="w-full max-w-[340px] h-auto mx-auto rounded-2xl bg-white border border-slate-200 shadow-xs"
              role="img"
              aria-label={`Mirror painting canvas for ${current.name.en}`}
            >
              {/* Subtle half tints */}
              <rect x="0" y="0" width="140" height="220" fill="#FFFBEB" opacity="0.4" />
              <rect x="140" y="0" width="140" height="220" fill="#F0F9FF" opacity="0.35" />

              {/* Left Reference Half (pre-coloured) */}
              <g>
                {current.zones.map((z) => (
                  <path
                    key={`left-${z.id}`}
                    d={z.leftPath}
                    fill={SYMMETRY_PALETTE[z.targetColor]?.hex ?? '#F472B6'}
                    stroke="#334155"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                ))}
              </g>

              {/* Right Interactive Mirror Half */}
              <g transform="translate(280, 0) scale(-1, 1)">
                {current.zones.map((z) => {
                  const chosen = paintedMap[z.id];
                  const fillHex = chosen ? SYMMETRY_PALETTE[chosen]?.hex ?? '#FFFFFF' : '#FFFFFF';
                  const isCorrect = chosen === z.targetColor;
                  return (
                    <path
                      key={`right-${z.id}`}
                      d={z.leftPath}
                      fill={fillHex}
                      stroke={chosen && !isCorrect ? '#E11D48' : '#334155'}
                      strokeWidth={chosen && !isCorrect ? '3.5' : '2.5'}
                      strokeLinejoin="round"
                      role="button"
                      tabIndex={0}
                      aria-label={`Mirror zone ${z.id}`}
                      className="cursor-pointer transition-opacity hover:opacity-85 focus:outline-none"
                      onClick={() => handlePaintRightZone(z.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handlePaintRightZone(z.id);
                        }
                      }}
                    />
                  );
                })}
              </g>

              {/* Glowing Mirror Axis */}
              <line
                x1="140"
                y1="6"
                x2="140"
                y2="214"
                stroke="#EC4899"
                strokeWidth="3"
                strokeDasharray="6 6"
              />
            </svg>
          </div>

          {solved ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-center space-y-3">
              <p className="font-display text-xl font-extrabold text-emerald-900">
                🎉 {tText(UI.greatJob, language)} {current.emoji}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-extrabold text-sm"
              >
                <span>
                  {step + 1 >= artworks.length
                    ? tText(UI.finishStars, language)
                    : tText(UI.nextRound, language)}
                </span>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {current.paletteIds.map((pid) => {
                const c = SYMMETRY_PALETTE[pid];
                const selected = activeColor === pid;
                return (
                  <button
                    key={pid}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveColor(pid)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 text-sm font-extrabold min-h-[48px] transition-all ${
                      selected
                        ? 'border-slate-900 bg-slate-900 text-white scale-105 shadow-xs'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'
                    }`}
                  >
                    <span
                      className="w-6 h-6 rounded-full border border-black/20 shrink-0"
                      style={{ backgroundColor: c.hex }}
                      aria-hidden="true"
                    />
                    <span>{tText(c.label, language)}</span>
                  </button>
                );
              })}
              <button
                type="button"
                aria-pressed={activeColor === 'erase'}
                onClick={() => setActiveColor('erase')}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border-2 text-sm font-extrabold min-h-[48px] ${
                  activeColor === 'erase'
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Eraser className="w-4 h-4" aria-hidden="true" />
                <span>{tText(UI.eraser, language)}</span>
              </button>
              <button
                type="button"
                onClick={() => setPaintedMap({})}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border-2 border-slate-200 bg-slate-100 hover:bg-slate-200 text-sm font-bold text-slate-700 min-h-[48px]"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{tText(UI.clear, language)}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 2 (89): STORYBOOK STICKER SCENE QUEST
// =========================================================================
function StickerSceneMatcherGame({ language, bestScore, onBack, onFinish }: Batch2GameProps) {
  const meta = META_BY_ID.get('b2-sticker-scene-matcher')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const scenes = STICKER_SCENES[difficulty];
  const [step, setStep] = useState(0);
  const current = scenes[step];

  const [selectedStickerId, setSelectedStickerId] = useState<string | null>(null);
  const [placedMap, setPlacedMap] = useState<Record<string, string>>({});
  const [activeClue, setActiveClue] = useState<string | null>(null);
  const [wrongMsg, setWrongMsg] = useState(false);
  const [cleanRound, setCleanRound] = useState(true);
  const [score, setScore] = useState(0);
  const [solved, setSolved] = useState(false);
  const [completed, setCompleted] = useState(false);

  const trayItems = useMemo(
    () => (current ? deterministicShuffle(current.tray, step + 7) : []),
    [current, step]
  );

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setSelectedStickerId(null);
    setPlacedMap({});
    setActiveClue(null);
    setWrongMsg(false);
    setCleanRound(true);
    setScore(0);
    setSolved(false);
    setCompleted(false);
  };

  const handleTapSpot = (spotId: string, expectedStickerId: string, clueText: string) => {
    if (!current || solved || placedMap[spotId]) return;
    setActiveClue(clueText);
    if (!selectedStickerId) {
      playGentleTone(480, 90);
      return;
    }
    if (selectedStickerId === expectedStickerId) {
      playGentleTone(720, 150);
      const nextPlaced = { ...placedMap, [spotId]: selectedStickerId };
      setPlacedMap(nextPlaced);
      setSelectedStickerId(null);
      setWrongMsg(false);
      if (Object.keys(nextPlaced).length === current.spots.length) {
        playGentleTone(820, 200);
        setSolved(true);
        setScore((s) => (cleanRound ? s + 1 : s));
      }
    } else {
      playGentleTone(250, 130);
      setCleanRound(false);
      setWrongMsg(true);
    }
  };

  const handleNext = () => {
    if (step + 1 >= scenes.length) {
      setCompleted(true);
      onFinish(score, scenes.length);
    } else {
      setStep((s) => s + 1);
      setSelectedStickerId(null);
      setPlacedMap({});
      setActiveClue(null);
      setWrongMsg(false);
      setCleanRound(true);
      setSolved(false);
    }
  };

  const placedStickerIds = new Set(Object.values(placedMap));

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={score}
      total={scenes.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => resetGame()}
      extraControls={
        <DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />
      }
    >
      {current && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-amber-50 border border-amber-200 px-4 py-2.5">
            <p className="font-display text-lg font-extrabold text-slate-900">
              🖼️ {tText(current.title, language)}
            </p>
            <span className="text-sm font-extrabold text-amber-900 tabular-nums">
              {tText(UI.stickerPlaced, language)}: {Object.keys(placedMap).length} / {current.spots.length}
            </span>
          </div>

          {/* Illustrated Storybook Backdrop */}
          <div
            className={`relative w-full h-[300px] sm:h-[340px] rounded-3xl overflow-hidden border-2 border-amber-200 bg-gradient-to-b ${current.skyGrad} shadow-xs`}
          >
            {/* Optional Water Band */}
            {current.waterBand && (
              <div
                className="absolute inset-x-0 bottom-[26%] h-[22%] bg-sky-300/70 border-t border-sky-400/50"
                aria-hidden="true"
              />
            )}
            {/* Ground Hill */}
            <div
              className="absolute inset-x-0 bottom-0 h-[32%] rounded-t-[45%]"
              style={{ backgroundColor: current.groundColor }}
              aria-hidden="true"
            />

            {/* Interactive Glowing Spots */}
            {current.spots.map((spot, idx) => {
              const placedId = placedMap[spot.id];
              const placedItem = current.tray.find((t) => t.id === placedId);
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => handleTapSpot(spot.id, spot.stickerId, tText(spot.clue, language))}
                  style={{ left: `${spot.xPct}%`, top: `${spot.yPct}%` }}
                  aria-label={tText(spot.clue, language)}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 min-w-[68px] min-h-[68px] sm:min-w-[78px] sm:min-h-[78px] px-2 rounded-2xl flex flex-col items-center justify-center transition-all ${
                    placedItem
                      ? 'bg-white/95 border-2 border-emerald-400 shadow-md scale-105'
                      : selectedStickerId
                      ? 'bg-white/85 border-3 border-dashed border-[#D94A2B] hover:scale-105 shadow-sm'
                      : 'bg-white/80 border-2 border-dashed border-amber-500 hover:bg-white'
                  }`}
                >
                  {placedItem ? (
                    <span className="text-4xl sm:text-5xl leading-none" aria-hidden="true">
                      {placedItem.emoji}
                    </span>
                  ) : (
                    <>
                      <span className="font-display text-lg font-extrabold text-amber-800">
                        #{idx + 1}
                      </span>
                      <span className="text-[10px] font-bold text-slate-700 leading-tight max-w-[82px] line-clamp-2 text-center">
                        {tText(spot.clue, language)}
                      </span>
                    </>
                  )}
                </button>
              );
            })}
          </div>

          {/* Helper Clue / Feedback */}
          {wrongMsg ? (
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-3 text-center text-sm font-bold text-rose-900">
              {tText(UI.wrongSpot, language)}
            </div>
          ) : !solved ? (
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3 text-center text-sm font-bold text-sky-950">
              {activeClue && !selectedStickerId
                ? `💡 ${activeClue}`
                : selectedStickerId
                ? tText(UI.nowTapSpot, language)
                : tText(UI.selectStickerFirst, language)}
            </div>
          ) : null}

          {solved ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-center space-y-3">
              <p className="font-display text-xl font-extrabold text-emerald-900">
                🎉 {tText(UI.greatJob, language)}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-extrabold text-sm"
              >
                <span>
                  {step + 1 >= scenes.length
                    ? tText(UI.finishStars, language)
                    : tText(UI.nextRound, language)}
                </span>
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-3">
              {trayItems.map((item) => {
                const used = placedStickerIds.has(item.id);
                const selected = selectedStickerId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={used}
                    aria-pressed={selected}
                    onClick={() => {
                      playGentleTone(520, 80);
                      setSelectedStickerId(selected ? null : item.id);
                      setWrongMsg(false);
                    }}
                    className={`min-w-[84px] p-3 rounded-2xl border-2 flex flex-col items-center transition-all ${
                      used
                        ? 'bg-slate-100 border-slate-200 opacity-35 scale-95'
                        : selected
                        ? 'bg-amber-100 border-[#D94A2B] scale-105 shadow-sm'
                        : 'bg-white border-amber-200 hover:border-[#D94A2B]'
                    }`}
                  >
                    <span className="text-3xl sm:text-4xl" aria-hidden="true">
                      {item.emoji}
                    </span>
                    <span className="mt-1 text-xs font-extrabold text-slate-800">
                      {tText(item.label, language)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAMES 3, 4, 5 (90–92): BENGALI KAR-CHINHO, HINDI MATRA, ASSAMESE SWARACIHNA
// =========================================================================
function MatraMagicGame({
  gameId,
  language,
  bestScore,
  onBack,
  onFinish,
}: Batch2GameProps & { gameId: MatraMagicGameId }) {
  const meta = META_BY_ID.get(gameId)!;
  const bank = MATRA_MAGIC_BANKS[gameId];
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = bank.rounds[difficulty];
  const [step, setStep] = useState(0);
  const [pickedMark, setPickedMark] = useState<string | null>(null);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef<number | null>(null);

  const current = rounds[step];
  const shuffledOptions = useMemo(
    () => (current ? deterministicShuffle(current.options, step + 3) : []),
    [current, step]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setPickedMark(null);
    setFirstTryClean(true);
    setScore(0);
    setFeedback(null);
    setCompleted(false);
  };

  const handlePickMark = (mark: string) => {
    if (!current || feedback === 'correct') return;
    setPickedMark(mark);
    if (fuseMatraWord(current, mark) === current.fullWord) {
      playGentleTone(760, 170);
      speakText(current.fullWord, bank.speechLang);
      const nextScore = firstTryClean ? score + 1 : score;
      setScore(nextScore);
      setFeedback('correct');
      timerRef.current = window.setTimeout(() => {
        if (step + 1 >= rounds.length) {
          setCompleted(true);
          onFinish(nextScore, rounds.length);
        } else {
          setStep((s) => s + 1);
          setPickedMark(null);
          setFirstTryClean(true);
          setFeedback(null);
        }
      }, 1150);
    } else {
      playGentleTone(260, 140);
      setFirstTryClean(false);
      setFeedback('wrong');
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
      total={rounds.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => resetGame()}
      extraControls={
        <DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />
      }
    >
      {current && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-[#FFFDF5] border border-rose-200 p-6 text-center">
            <div className="text-7xl mb-2" aria-hidden="true">
              {current.emoji}
            </div>
            {/* Non-spoiler meaning clue when UI matches target script */}
            <p className="font-display text-xl font-extrabold text-slate-900">
              {feedback === 'correct'
                ? `${current.fullWord} (${current.markName})`
                : language === bank.speechLang
                ? current.meaning.en
                : tText(current.meaning, language)}
            </p>
            <button
              type="button"
              onClick={() => speakText(current.fullWord, bank.speechLang)}
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-sm font-bold"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>{tText(UI.listen, language)}</span>
            </button>

            {/* Word Fusion Equation */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <span className="min-w-[68px] h-[68px] px-4 rounded-2xl bg-white border-2 border-slate-200 flex items-center justify-center font-display text-4xl font-extrabold text-slate-900">
                {current.baseConsonant}
              </span>
              <span className="font-display text-2xl font-extrabold text-slate-400">+</span>
              <span
                className={`min-w-[76px] h-[68px] px-4 rounded-2xl border-3 flex items-center justify-center font-display text-4xl font-extrabold ${
                  feedback === 'correct'
                    ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                    : 'bg-amber-50 border-dashed border-amber-400 text-amber-700'
                }`}
              >
                {feedback === 'correct' ? current.missingMark : '?'}
              </span>
              {current.afterPart && (
                <>
                  <span className="font-display text-2xl font-extrabold text-slate-400">+</span>
                  <span className="min-w-[68px] h-[68px] px-4 rounded-2xl bg-white border-2 border-slate-200 flex items-center justify-center font-display text-4xl font-extrabold text-slate-900">
                    {current.afterPart}
                  </span>
                </>
              )}
              <span className="font-display text-2xl font-extrabold text-slate-400">=</span>
              <span
                className={`min-w-[104px] h-[68px] px-5 rounded-2xl border-2 flex items-center justify-center font-display text-4xl font-extrabold ${
                  feedback === 'correct'
                    ? 'bg-emerald-500 border-emerald-600 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-500'
                }`}
              >
                {feedback === 'correct' ? current.fullWord : '✨'}
              </span>
            </div>
          </div>

          {feedback === 'correct' && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-center font-bold text-emerald-900 text-lg">
              {tText(UI.greatJob, language)} {current.fullWord}!
            </div>
          )}
          {feedback === 'wrong' && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-center font-bold text-amber-950">
              {tText(UI.tryAgain, language)}
            </div>
          )}

          {/* Mark Option Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-xl mx-auto">
            {shuffledOptions.map((opt) => {
              const isWrongPicked = feedback === 'wrong' && pickedMark === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={feedback === 'correct'}
                  onClick={() => handlePickMark(opt)}
                  className={`min-h-[76px] rounded-2xl border-2 font-display text-4xl font-extrabold transition-all shadow-xs active:scale-95 ${
                    isWrongPicked
                      ? 'bg-rose-50 border-rose-300 text-rose-800'
                      : 'bg-white border-rose-200 text-slate-900 hover:border-[#D94A2B] hover:bg-amber-50'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 6 (93): RAINBOW PAINT POT MIXER
// =========================================================================
function ColourAlchemyMixerGame({ language, bestScore, onBack, onFinish }: Batch2GameProps) {
  const meta = META_BY_ID.get('b2-colour-alchemy-mixer')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const challenges = COLOUR_MIX_CHALLENGES[difficulty];
  const [step, setStep] = useState(0);
  const current = challenges[step];

  const [picked, setPicked] = useState<BasePaintId[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setPicked([]);
    setShowHint(false);
    setFirstTryClean(true);
    setScore(0);
    setFeedback(null);
    setCompleted(false);
  };

  const handlePour = (bottleId: BasePaintId) => {
    if (!current || feedback === 'correct' || picked.includes(bottleId)) return;
    const next = picked.length >= 2 ? [bottleId] : [...picked, bottleId];
    setPicked(next);
    setFeedback(null);
    playGentleTone(520, 95);

    if (next.length === 2) {
      if (evaluatePaintMix(next, current.requiredPair)) {
        playGentleTone(780, 180);
        const nextScore = firstTryClean ? score + 1 : score;
        setScore(nextScore);
        setFeedback('correct');
        timerRef.current = window.setTimeout(() => {
          if (step + 1 >= challenges.length) {
            setCompleted(true);
            onFinish(nextScore, challenges.length);
          } else {
            setStep((s) => s + 1);
            setPicked([]);
            setShowHint(false);
            setFirstTryClean(true);
            setFeedback(null);
          }
        }, 1050);
      } else {
        playGentleTone(260, 140);
        setFirstTryClean(false);
        setFeedback('wrong');
      }
    }
  };

  const bowlFill =
    feedback === 'correct' && current
      ? current.targetHex
      : picked.length === 1
      ? BASE_PAINT_BOTTLES[picked[0]].hex
      : picked.length === 2
      ? '#CBD5E1'
      : '#F8FAFC';

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={score}
      total={challenges.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => resetGame()}
      extraControls={
        <DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />
      }
    >
      {current && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center rounded-3xl bg-[#F5F3FF] border border-violet-200 p-5 sm:p-6">
            {/* Target Colour Swatch */}
            <div className="rounded-2xl bg-white border border-violet-100 p-5 text-center shadow-xs">
              <p className="text-xs font-extrabold uppercase tracking-wide text-violet-800">
                {tText(UI.targetShade, language)}
              </p>
              <div className="my-3 flex items-center justify-center gap-4">
                <span className="text-5xl" aria-hidden="true">
                  {current.customerEmoji}
                </span>
                <div
                  className="w-20 h-20 rounded-full border-4 border-white shadow-md ring-2 ring-slate-200"
                  style={{ backgroundColor: current.targetHex }}
                />
              </div>
              <p className="font-display text-xl font-extrabold text-slate-900">
                {tText(current.targetName, language)}
              </p>
            </div>

            {/* Magic Mixing Bowl SVG */}
            <div className="text-center">
              <svg viewBox="0 0 200 135" className="w-48 h-auto mx-auto" role="img" aria-label="Magic mixing bowl">
                {/* Paint liquid inside */}
                <ellipse cx="100" cy="56" rx="64" ry="18" fill={bowlFill} stroke="#475569" strokeWidth="3" />
                {/* Bowl body */}
                <path
                  d="M 36 56 C 36 108, 66 124, 100 124 C 134 124, 164 108, 164 56 Z"
                  fill="#FFFBEB"
                  stroke="#94A3B8"
                  strokeWidth="3.5"
                />
                {/* Cute sparkle */}
                {feedback === 'correct' && (
                  <text x="100" y="30" textAnchor="middle" fontSize="24">
                    ✨
                  </text>
                )}
              </svg>
              <p className="text-xs font-extrabold text-slate-600">{tText(UI.mixingBowl, language)}</p>
              <div className="mt-2 flex items-center justify-center gap-2 min-h-[34px]">
                {picked.map((pid) => (
                  <span
                    key={pid}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200 text-xs font-extrabold text-slate-800"
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/20"
                      style={{ backgroundColor: BASE_PAINT_BOTTLES[pid].hex }}
                    />
                    {tText(BASE_PAINT_BOTTLES[pid].label, language)}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {feedback === 'correct' && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-center font-bold text-emerald-900 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
              <span>
                {tText(UI.greatJob, language)} {tText(current.targetName, language)}!
              </span>
            </div>
          )}
          {feedback === 'wrong' && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-center font-bold text-amber-950">
              {tText(UI.notQuiteMix, language)}
            </div>
          )}

          {/* Paint Bottles */}
          <div className="text-center space-y-4">
            <p className="text-sm font-bold text-slate-700">{tText(UI.tapTwoBottles, language)}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {current.availableBottles.map((bid) => {
                const bottle = BASE_PAINT_BOTTLES[bid];
                const isSelected = picked.includes(bid);
                return (
                  <button
                    key={bid}
                    type="button"
                    disabled={feedback === 'correct'}
                    aria-pressed={isSelected}
                    onClick={() => handlePour(bid)}
                    className={`min-w-[104px] px-4 py-3 rounded-2xl border-2 flex flex-col items-center gap-1.5 transition-all ${
                      isSelected
                        ? 'border-slate-900 bg-slate-900 text-white scale-105 shadow-sm'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-[#D94A2B]'
                    }`}
                  >
                    <span
                      className="w-10 h-10 rounded-full border-2 border-black/15 shadow-xs"
                      style={{ backgroundColor: bottle.hex }}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-extrabold">{tText(bottle.label, language)}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs font-extrabold text-amber-950"
              >
                <Lightbulb className="w-4 h-4 text-amber-600" aria-hidden="true" />
                <span>{tText(UI.hint, language)}</span>
              </button>
              <button
                type="button"
                disabled={picked.length === 0 || feedback === 'correct'}
                onClick={() => {
                  setPicked([]);
                  setFeedback(null);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-xs font-bold text-slate-700"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{tText(UI.clear, language)}</span>
              </button>
            </div>

            {showHint && (
              <p className="max-w-md mx-auto text-sm font-semibold text-amber-950 bg-amber-50 border border-amber-200 rounded-2xl px-4 py-2.5">
                {tText(current.hint, language)}
              </p>
            )}
          </div>
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 7 (94): GEOMETRY CLUE DETECTIVE
// =========================================================================
function GeometryClueDetectiveGame({ language, bestScore, onBack, onFinish }: Batch2GameProps) {
  const meta = META_BY_ID.get('b2-shape-riddle-builder')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = GEO_CLUE_ROUNDS[difficulty];
  const [step, setStep] = useState(0);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef<number | null>(null);

  const current = rounds[step];
  const shuffledOptions = useMemo(
    () => (current ? deterministicShuffle(current.options, step + 5) : []),
    [current, step]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setFirstTryClean(true);
    setScore(0);
    setFeedback(null);
    setCompleted(false);
  };

  const handleChoose = (shapeId: GeoShapeId) => {
    if (!current || feedback === 'correct') return;
    if (shapeId === current.answer) {
      playGentleTone(740, 170);
      const nextScore = firstTryClean ? score + 1 : score;
      setScore(nextScore);
      setFeedback('correct');
      timerRef.current = window.setTimeout(() => {
        if (step + 1 >= rounds.length) {
          setCompleted(true);
          onFinish(nextScore, rounds.length);
        } else {
          setStep((s) => s + 1);
          setFirstTryClean(true);
          setFeedback(null);
        }
      }, 950);
    } else {
      playGentleTone(260, 140);
      setFirstTryClean(false);
      setFeedback('wrong');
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
      total={rounds.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => resetGame()}
      extraControls={
        <DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />
      }
    >
      {current && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-[#F0F9FF] border border-sky-200 p-6 text-center space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-sky-200 text-xs font-extrabold text-sky-900">
              📐 {tText(current.sidesLabel, language)}
            </span>
            <p className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 max-w-2xl mx-auto">
              “{tText(current.clue, language)}”
            </p>
            <button
              type="button"
              onClick={() => speakText(tText(current.clue, language), language)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>{tText(UI.listen, language)}</span>
            </button>
          </div>

          {feedback === 'correct' && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-center font-bold text-emerald-900">
              {tText(UI.greatJob, language)} {tText(GEO_SHAPE_NAMES[current.answer], language)}!
            </div>
          )}
          {feedback === 'wrong' && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-center font-bold text-amber-950">
              {tText(UI.tryAgain, language)}
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto">
            {shuffledOptions.map((shapeId) => (
              <button
                key={shapeId}
                type="button"
                disabled={feedback === 'correct'}
                onClick={() => handleChoose(shapeId)}
                className="p-4 rounded-2xl bg-white border-2 border-slate-200 hover:border-[#D94A2B] hover:bg-amber-50 transition-all shadow-xs active:scale-95 flex flex-col items-center gap-2"
              >
                <GeoShapeSvg shape={shapeId} size={78} />
                <span className="font-display text-sm sm:text-base font-extrabold text-slate-900">
                  {tText(GEO_SHAPE_NAMES[shapeId], language)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 8 (95): LITTLE ROBOT STEP CODER
// =========================================================================
const DIR_EMOJI: Record<RobotDir, string> = {
  up: '⬆️',
  down: '⬇️',
  left: '⬅️',
  right: '➡️',
};

function RobotStepCoderGame({ language, bestScore, onBack, onFinish }: Batch2GameProps) {
  const meta = META_BY_ID.get('b2-river-bridge-coder')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const puzzles = ROBOT_PUZZLES[difficulty];
  const [step, setStep] = useState(0);
  const puzzle = puzzles[step];

  const [commands, setCommands] = useState<RobotDir[]>([]);
  const [robotPos, setRobotPos] = useState<{ row: number; col: number }>(() => puzzle.start);
  const [visitedKeys, setVisitedKeys] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [runOutcome, setRunOutcome] = useState<'idle' | 'goal' | 'blocked' | 'short'>('idle');
  const [cleanRound, setCleanRound] = useState(true);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const loadPuzzle = (nextDiff: GameDifficulty, nextStep: number) => {
    clearTimers();
    const p = ROBOT_PUZZLES[nextDiff][nextStep];
    setCommands([]);
    setRobotPos(p.start);
    setVisitedKeys([]);
    setIsRunning(false);
    setRunOutcome('idle');
    setCleanRound(true);
  };

  const resetGame = (nextDiff?: GameDifficulty) => {
    const d = nextDiff ?? difficulty;
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setScore(0);
    setCompleted(false);
    loadPuzzle(d, 0);
  };

  const handleAddDir = (dir: RobotDir) => {
    if (isRunning || runOutcome === 'goal' || commands.length >= puzzle.maxSteps) return;
    playGentleTone(520, 75);
    setCommands((prev) => [...prev, dir]);
    setRunOutcome('idle');
    setRobotPos(puzzle.start);
    setVisitedKeys([]);
  };

  const handleRun = () => {
    if (isRunning || commands.length === 0) return;
    clearTimers();
    setIsRunning(true);
    setRunOutcome('idle');
    setRobotPos(puzzle.start);
    setVisitedKeys([`${puzzle.start.row}-${puzzle.start.col}`]);

    const sim = simulateRobotProgram(puzzle, commands);
    sim.path.slice(1).forEach((pos, idx) => {
      const id = window.setTimeout(() => {
        playGentleTone(480 + idx * 35, 85);
        setRobotPos(pos);
        setVisitedKeys((prev) => [...prev, `${pos.row}-${pos.col}`]);
      }, (idx + 1) * 260);
      timersRef.current.push(id);
    });

    const endTimer = window.setTimeout(() => {
      setIsRunning(false);
      setRunOutcome(sim.outcome);
      if (sim.outcome === 'goal') {
        playGentleTone(800, 200);
        const nextScore = cleanRound ? score + 1 : score;
        setScore(nextScore);
      } else {
        playGentleTone(250, 140);
        setCleanRound(false);
      }
    }, sim.path.length * 260 + 80);
    timersRef.current.push(endTimer);
  };

  const handleNext = () => {
    if (step + 1 >= puzzles.length) {
      setCompleted(true);
      onFinish(score, puzzles.length);
    } else {
      const nextStep = step + 1;
      setStep(nextStep);
      loadPuzzle(difficulty, nextStep);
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
      total={puzzles.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => resetGame()}
      extraControls={
        <DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Robot Grid */}
        <div className="rounded-3xl bg-[#F0FDF4] border-2 border-emerald-200 p-4 sm:p-5">
          <div
            className="grid gap-2 max-w-[300px] mx-auto"
            style={{ gridTemplateColumns: `repeat(${puzzle.size}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: puzzle.size * puzzle.size }, (_, idx) => {
              const r = Math.floor(idx / puzzle.size);
              const c = idx % puzzle.size;
              const isRobot = robotPos.row === r && robotPos.col === c;
              const isGoal = puzzle.goal.row === r && puzzle.goal.col === c;
              const obs = puzzle.obstacles.find((o) => o.row === r && o.col === c);
              const visited = visitedKeys.includes(`${r}-${c}`);
              return (
                <div
                  key={`${r}-${c}`}
                  className={`aspect-square rounded-xl border-2 flex items-center justify-center text-2xl sm:text-3xl transition-colors ${
                    isRobot
                      ? 'bg-sky-200 border-sky-500 shadow-xs'
                      : isGoal
                      ? 'bg-amber-100 border-amber-400'
                      : obs
                      ? 'bg-slate-200/80 border-slate-300'
                      : visited
                      ? 'bg-emerald-100 border-emerald-300'
                      : 'bg-white border-emerald-200/70'
                  }`}
                >
                  {isRobot ? '🤖' : isGoal ? '⭐' : obs ? obs.emoji : visited ? '·' : ''}
                </div>
              );
            })}
          </div>
        </div>

        {/* Coding Controls */}
        <div className="space-y-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                {tText(UI.stepProgram, language)}
              </p>
              <span className="text-xs font-extrabold text-slate-500 tabular-nums">
                {commands.length} / {puzzle.maxSteps}
              </span>
            </div>
            <div className="min-h-[56px] p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap gap-1.5 items-center">
              {commands.length === 0 ? (
                <span className="text-xs font-semibold text-slate-400">
                  {tText(UI.tapArrowsPrompt, language)}
                </span>
              ) : (
                commands.map((dir, i) => (
                  <span
                    key={`${dir}-${i}`}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white border border-emerald-300 text-lg shadow-xs"
                  >
                    {DIR_EMOJI[dir]}
                  </span>
                ))
              )}
            </div>
          </div>

          {/* Direction Pad */}
          <div className="grid grid-cols-4 gap-2.5">
            {(
              [
                { dir: 'up' as const, icon: ArrowUp, label: 'Up' },
                { dir: 'down' as const, icon: ArrowDown, label: 'Down' },
                { dir: 'left' as const, icon: ArrowLeft, label: 'Left' },
                { dir: 'right' as const, icon: ArrowRight, label: 'Right' },
              ]
            ).map(({ dir, icon: Icon, label }) => (
              <button
                key={dir}
                type="button"
                disabled={isRunning || runOutcome === 'goal' || commands.length >= puzzle.maxSteps}
                onClick={() => handleAddDir(dir)}
                aria-label={label}
                className="min-h-[56px] rounded-2xl bg-white border-2 border-emerald-200 hover:border-[#D94A2B] hover:bg-amber-50 disabled:opacity-40 flex items-center justify-center text-slate-900 shadow-xs active:scale-95"
              >
                <Icon className="w-6 h-6" aria-hidden="true" />
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            {runOutcome === 'goal' ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex-1 min-h-[52px] px-5 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-extrabold text-sm inline-flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>
                  {step + 1 >= puzzles.length
                    ? tText(UI.finishStars, language)
                    : tText(UI.nextRound, language)}
                </span>
              </button>
            ) : (
              <button
                type="button"
                disabled={isRunning || commands.length === 0}
                onClick={handleRun}
                className="flex-1 min-h-[52px] px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-extrabold text-sm inline-flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                <span>{tText(UI.runCode, language)}</span>
              </button>
            )}
            <button
              type="button"
              disabled={isRunning || commands.length === 0 || runOutcome === 'goal'}
              onClick={() => {
                setCommands((prev) => prev.slice(0, -1));
                setRobotPos(puzzle.start);
                setVisitedKeys([]);
                setRunOutcome('idle');
              }}
              className="min-h-[52px] px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-sm font-bold text-slate-800 inline-flex items-center gap-1.5"
            >
              <Undo2 className="w-4 h-4" aria-hidden="true" />
              <span>{tText(UI.undo, language)}</span>
            </button>
            <button
              type="button"
              disabled={isRunning || commands.length === 0 || runOutcome === 'goal'}
              onClick={() => {
                setCommands([]);
                setRobotPos(puzzle.start);
                setVisitedKeys([]);
                setRunOutcome('idle');
              }}
              className="min-h-[52px] px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-sm font-bold text-slate-800 inline-flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{tText(UI.clear, language)}</span>
            </button>
          </div>

          {runOutcome === 'goal' && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-center text-sm font-extrabold text-emerald-900">
              🎉 {tText(UI.greatJob, language)}
            </div>
          )}
          {runOutcome === 'blocked' && (
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-3 text-center text-sm font-bold text-rose-900">
              {tText(UI.robotBlocked, language)}
            </div>
          )}
          {runOutcome === 'short' && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-center text-sm font-bold text-amber-950">
              {tText(UI.robotShort, language)}
            </div>
          )}
        </div>
      </div>
    </GameArena>
  );
}

// =========================================================================
// GAME 9 (96): MYSTERY WEIGHT BALANCE LOGIC
// =========================================================================
function ScaleLogicWeightsGame({ language, bestScore, onBack, onFinish }: Batch2GameProps) {
  const meta = META_BY_ID.get('b2-scale-logic-weights')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = WEIGHT_LOGIC_ROUNDS[difficulty];
  const [step, setStep] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef<number | null>(null);

  const current = rounds[step];
  const shuffledOpts = useMemo(
    () => (current ? deterministicShuffle(current.options, step + 2) : []),
    [current, step]
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setShowHint(false);
    setFirstTryClean(true);
    setScore(0);
    setFeedback(null);
    setCompleted(false);
  };

  const handleChoose = (opt: number) => {
    if (!current || feedback === 'correct') return;
    if (opt === current.answer) {
      playGentleTone(760, 170);
      const nextScore = firstTryClean ? score + 1 : score;
      setScore(nextScore);
      setFeedback('correct');
      timerRef.current = window.setTimeout(() => {
        if (step + 1 >= rounds.length) {
          setCompleted(true);
          onFinish(nextScore, rounds.length);
        } else {
          setStep((s) => s + 1);
          setShowHint(false);
          setFirstTryClean(true);
          setFeedback(null);
        }
      }, 950);
    } else {
      playGentleTone(260, 140);
      setFirstTryClean(false);
      setFeedback('wrong');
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
      total={rounds.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => resetGame()}
      extraControls={
        <DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />
      }
    >
      {current && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-[#FEFCE8] border border-amber-200 p-5 sm:p-6 space-y-4">
            <div
              className={
                current.clues.length === 1
                  ? 'max-w-sm mx-auto'
                  : 'grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto'
              }
            >
              {current.clues.map((clue, idx) => (
                <BalanceScaleSvg key={idx} clue={clue} />
              ))}
            </div>

            {/* Target Question */}
            <div className="pt-2 text-center">
              <p className="text-sm font-extrabold text-amber-900">
                {tText(UI.findWeightOf, language)} {tText(current.targetName, language)}?
              </p>
              <div className="mt-2 inline-flex items-center gap-3 px-6 py-2.5 rounded-2xl bg-white border-2 border-amber-300 shadow-xs">
                <span className="text-4xl" aria-hidden="true">
                  {current.targetEmoji}
                </span>
                <span className="font-display text-3xl font-extrabold text-slate-900">
                  = {feedback === 'correct' ? current.answer : '?'}
                </span>
              </div>
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100/80 hover:bg-amber-200/70 text-xs font-extrabold text-amber-950"
                >
                  <Lightbulb className="w-4 h-4 text-amber-700" aria-hidden="true" />
                  <span>{tText(UI.hint, language)}</span>
                </button>
              </div>
              {showHint && (
                <p className="mt-2 max-w-md mx-auto text-sm font-semibold text-amber-950 bg-white border border-amber-200 rounded-xl px-4 py-2">
                  {tText(current.hint, language)}
                </p>
              )}
            </div>
          </div>

          {feedback === 'correct' && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-center font-bold text-emerald-900">
              {tText(UI.greatJob, language)} {current.targetEmoji} = {current.answer}!
            </div>
          )}
          {feedback === 'wrong' && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-center font-bold text-amber-950">
              {tText(UI.tryAgain, language)}
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-xl mx-auto">
            {shuffledOpts.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={feedback === 'correct'}
                onClick={() => handleChoose(opt)}
                className="min-h-[64px] rounded-2xl bg-white border-2 border-slate-200 hover:border-[#D94A2B] hover:bg-amber-50 font-display text-3xl font-extrabold text-slate-900 tabular-nums shadow-xs transition-transform active:scale-95"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 10 (97): INDIA, NORTHEAST & WORLD EXPLORER (General Knowledge)
// =========================================================================
function IndiaWorldExplorerGame({ language, bestScore, onBack, onFinish }: Batch2GameProps) {
  const meta = META_BY_ID.get('b2-india-world-wonders')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = EXPLORER_GK_ROUNDS[difficulty];
  const [step, setStep] = useState(0);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);

  const current = rounds[step];
  const shuffledOpts = useMemo(
    () => (current ? deterministicShuffle(current.options, step + 4) : []),
    [current, step]
  );

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setFirstTryClean(true);
    setScore(0);
    setFeedback(null);
    setCompleted(false);
  };

  const handleChoose = (optId: string) => {
    if (!current || feedback === 'correct') return;
    if (optId === current.answerId) {
      playGentleTone(760, 170);
      const nextScore = firstTryClean ? score + 1 : score;
      setScore(nextScore);
      setFeedback('correct');
    } else {
      playGentleTone(260, 140);
      setFirstTryClean(false);
      setFeedback('wrong');
    }
  };

  const handleNext = () => {
    if (step + 1 >= rounds.length) {
      setCompleted(true);
      onFinish(score, rounds.length);
    } else {
      setStep((s) => s + 1);
      setFirstTryClean(true);
      setFeedback(null);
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
      total={rounds.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => resetGame()}
      extraControls={
        <DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />
      }
    >
      {current && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-[#FFF7ED] border border-orange-200 p-6 text-center space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-orange-200 text-xs font-extrabold text-orange-900">
              {current.emoji} {tText(current.regionTag, language)}
            </span>
            <p className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 max-w-2xl mx-auto">
              {tText(current.question, language)}
            </p>
            <button
              type="button"
              onClick={() => speakText(tText(current.question, language), language)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-extrabold"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>{tText(UI.listen, language)}</span>
            </button>
          </div>

          {feedback === 'correct' ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center space-y-3">
              <p className="font-display text-lg font-extrabold text-emerald-900">
                🎉 {tText(UI.greatJob, language)}
              </p>
              <p className="text-sm font-semibold text-slate-800 max-w-xl mx-auto">
                <span className="font-extrabold text-emerald-800">
                  {tText(UI.didYouKnow, language)}{' '}
                </span>
                {tText(current.funFact, language)}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => speakText(tText(current.funFact, language), language)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-emerald-300 text-xs font-extrabold text-emerald-900 hover:bg-emerald-100"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>{tText(UI.listen, language)}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-sm font-extrabold"
                >
                  <span>
                    {step + 1 >= rounds.length
                      ? tText(UI.finishStars, language)
                      : tText(UI.nextRound, language)}
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {feedback === 'wrong' && (
                <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-center font-bold text-amber-950">
                  {tText(UI.tryAgain, language)}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 max-w-2xl mx-auto">
                {shuffledOpts.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleChoose(opt.id)}
                    className="min-h-[72px] p-4 rounded-2xl bg-white border-2 border-slate-200 hover:border-[#D94A2B] hover:bg-amber-50 flex items-center gap-3.5 text-left transition-all shadow-xs active:scale-98"
                  >
                    <span className="text-4xl shrink-0" aria-hidden="true">
                      {opt.emoji}
                    </span>
                    <span className="font-display text-lg font-extrabold text-slate-900">
                      {tText(opt.label, language)}
                    </span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// UNIFIED ROUTER FOR ALL 10 BATCH 2 GAMES
// =========================================================================
export function Batch2GameRouter(props: Batch2GameProps) {
  switch (props.gameId) {
    case 'b2-symmetry-sketch-studio':
      return <SymmetrySketchStudioGame {...props} />;
    case 'b2-sticker-scene-matcher':
      return <StickerSceneMatcherGame {...props} />;
    case 'b2-bengali-kar-jadu':
    case 'b2-hindi-matra-mantra':
    case 'b2-assamese-swaracihna-khel':
      return <MatraMagicGame {...props} gameId={props.gameId} />;
    case 'b2-colour-alchemy-mixer':
      return <ColourAlchemyMixerGame {...props} />;
    case 'b2-shape-riddle-builder':
      return <GeometryClueDetectiveGame {...props} />;
    case 'b2-river-bridge-coder':
      return <RobotStepCoderGame {...props} />;
    case 'b2-scale-logic-weights':
      return <ScaleLogicWeightsGame {...props} />;
    case 'b2-india-world-wonders':
      return <IndiaWorldExplorerGame {...props} />;
  }
}
