import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Lightbulb,
  Music,
  RotateCcw,
  Sparkles,
  Undo2,
  Volume2,
} from 'lucide-react';
import {
  Batch3GameId,
  GameDifficulty,
  Language,
  LocalizedText,
  tText,
} from '../../types/learning';
import { GameArena } from './GameArena';
import { playGentleTone, speakText } from '../../utils/speechAndAudio';
import {
  ANIMAL_RESCUE_ROUNDS,
  BATCH3_GAMES_CATALOG,
  CHEF_MEASUREMENT_ROUNDS,
  checkFruitSort,
  checkJungleSpelling,
  ContinentId,
  CONTINENTS_META,
  evaluateChefPour,
  evaluateMelodyStep,
  evaluateRainbowBoard,
  FRUIT_SORT_STAGES,
  HABITAT_META,
  HabitatId,
  JUNGLE_SPELLING_WORDS,
  MUSIC_PADS,
  MUSICAL_MEMORY_ROUNDS,
  RAINBOW_GEMS,
  RAINBOW_LOGIC_PUZZLES,
  RainbowGemId,
  ROCKET_MATH_ROUNDS,
  TRAFFIC_ADVENTURE_ROUNDS,
  TrafficSceneVisual,
  TREASURE_ISLAND_ROUNDS,
  WORLD_MAP_ROUNDS,
} from '../../data/batch3GamesBank';

export interface Batch3GameProps {
  language: Language;
  bestScore?: number;
  onBack: () => void;
  onFinish: (score: number, total: number) => void;
}

const META_BY_ID = new Map(BATCH3_GAMES_CATALOG.map((m) => [m.id, m]));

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
  tryAgain: L('Almost! Have another gentle try!', 'लगभग सही! एक बार फिर कोशिश करें!', 'প্ৰায় শুদ্ধ! আকৌ এবাৰ চেষ্টা কৰক!', 'প্রায় হয়েছিল! আরেকবার চেষ্টা করো!'),
  listen: L('Listen', 'सुनें', 'শুনক', 'শোনো'),
  hint: L('Show Hint', 'संकेत देखें', 'ইংগিত চাওক', 'ইঙ্গিত দেখো'),
  clear: L('Clear', 'साफ़ करें', 'মচি পেলাওক', 'মুছে ফেলো'),
  undo: L('Undo', 'वापस लें', 'উভতাই আনক', 'আগের ধাপ'),
  nextRound: L('Next →', 'अगला →', 'পৰৱৰ্তী →', 'পরেরটি →'),
  finishStars: L('See My Stars ⭐', 'मेरे तारे देखें ⭐', 'মোৰ তৰা চাওক ⭐', 'আমার তারা দেখো ⭐'),
  rescued: L('Safe & Rescued!', 'सुरक्षित बचाया गया!', 'নিৰাপদে উদ্ধাৰ হ’ল!', 'নিরাপদে উদ্ধার হয়েছে!'),
  altitude: L('Rocket Boost', 'रॉकेट ऊँचाई', 'ৰকেটৰ উচ্চতা', 'রকেটের উচ্চতা'),
  replayMelody: L('Replay Melody', 'धुन फिर सुनें', 'সুৰ আকৌ শুনক', 'সুর আবার শোনো'),
  listenMelody: L('Listen closely to the melody…', 'धुन ध्यान से सुनें…', 'সুৰটো মনোযোগেৰে শুনক…', 'সুরটি মন দিয়ে শোনো…'),
  yourTurnMelody: L('Your turn! Tap the animals in the same order!', 'अब आपकी बारी! उसी क्रम में जानवरों पर टैप करें!', 'এতিয়া আপোনাৰ পাল! একে ক্ৰমত টেপ কৰক!', 'এবার তোমার পালা! ঠিক একই ক্রমে ট্যাপ করো!'),
  pourOut: L('Empty Jug', 'जग खाली करें', 'জগ খালী কৰক', 'জগ খালি করো'),
  serveDish: L('Serve Dish!', 'परोसें!', 'পৰিৱেশন কৰক!', 'পরিবেশন করো!'),
  recipeTarget: L('Recipe Target', 'रेसिपी मात्रा', 'ৰেচিপিৰ জোখ', 'রেসিপির মাপ'),
  tooFull: L('Oops, too much! Empty the jug and pour the exact recipe amount.', 'ओह, थोड़ा ज़्यादा हो गया! जग खाली कर फिर से नापें।', 'অলপ বেছি হ’ল! জগটো খালী কৰি আকৌ জুখি ঢালক।', 'ওহো, একটু বেশি হয়ে গেছে! জগ খালি করে আবার ঠিকমতো মাপো।'),
  needMore: L('Needs a little more to reach the dashed recipe line!', 'सही रेखा तक पहुँचने के लिए थोड़ा और डालें!', 'ৰেচিপিৰ ৰেখালৈকে অলপ আৰু ঢালক!', 'রেসিপির দাগ পর্যন্ত পৌঁছাতে আরও একটু ঢালো!'),
  safetyTip: L('Road Safety Tip', 'सड़क सुरक्षा टिप', 'পথ সুৰক্ষা টিপ', 'সড়ক নিরাপত্তা টিপ'),
  worldFact: L('Explorer Fact', 'रोचक तथ्य', 'অভিযাত্ৰী তথ্য', 'অভিযাত্রী তথ্য'),
  passportStamps: L('Passport Stamps', 'पासपोर्ट स्टैम्प', 'পাছপ’ৰ্ট ষ্টাম্প', 'পাসপোর্ট স্ট্যাম্প'),
  pickGemFirst: L('Pick a rainbow gem below, then tap any unlocked puzzle slot:', 'नीचे से एक रंग चुनें, फिर किसी खाली खाने पर टैप करें:', 'তলৰ পৰা এটা ৰং বাছক, তাৰ পাছত খালী ঘৰত টেপ কৰক:', 'নিচ থেকে একটি রঙিন রত্ন বেছে যেকোনো খালি ঘরে ট্যাপ করো:'),
  cluesHeading: L('Rainbow Clues', 'इंद्रधनुष संकेत', 'ৰামধেনু সূত্ৰ', 'রামধনু শর্ত'),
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
// CUSTOM PASTEL SVG ILLUSTRATIONS FOR BATCH 3
// =========================================================================
function SpaceRocketSvg({ progressPct }: { progressPct: number }) {
  const rocketY = 175 - Math.round((Math.min(100, Math.max(0, progressPct)) / 100) * 128);
  return (
    <svg
      viewBox="0 0 220 220"
      className="w-full max-w-[210px] h-auto mx-auto rounded-3xl border border-indigo-200 shadow-xs"
      role="img"
      aria-label="Space rocket climbing toward planets"
    >
      <defs>
        <linearGradient id="b3SpaceSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="55%" stopColor="#312E81" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="220" height="220" fill="url(#b3SpaceSky)" />
      {/* Stars */}
      <circle cx="32" cy="34" r="2.2" fill="#FEF08A" />
      <circle cx="72" cy="22" r="1.8" fill="#FFFFFF" />
      <circle cx="176" cy="38" r="2.5" fill="#FDE047" />
      <circle cx="188" cy="84" r="1.8" fill="#FFFFFF" />
      <circle cx="38" cy="96" r="2" fill="#BAE6FD" />
      {/* Saturn planet top */}
      <circle cx="164" cy="48" r="16" fill="#FDBA74" />
      <ellipse cx="164" cy="48" rx="28" ry="6" fill="none" stroke="#FDE68A" strokeWidth="3" transform="rotate(-14 164 48)" />
      {/* Moon */}
      <circle cx="52" cy="64" r="13" fill="#FEF9C3" />
      <circle cx="48" cy="61" r="3" fill="#FDE68A" />
      {/* Dashed flight line */}
      <line x1="110" y1="36" x2="110" y2="196" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="5 6" opacity="0.45" />
      {/* Earth grass pad */}
      <ellipse cx="110" cy="215" rx="120" ry="26" fill="#34D399" />
      {/* Animated Rocket */}
      <g transform={`translate(110, ${rocketY})`} style={{ transition: 'transform 450ms ease' }}>
        {/* Flame */}
        <polygon points="-8,18 0,34 8,18" fill="#FB923C" />
        <polygon points="-4,18 0,28 4,18" fill="#FEF08A" />
        {/* Fins */}
        <polygon points="-14,6 -24,20 -12,18" fill="#FB7185" />
        <polygon points="14,6 24,20 12,18" fill="#FB7185" />
        {/* Body */}
        <path d="M 0,-28 C 14,-14 15,6 13,18 L -13,18 C -15,6 -14,-14 0,-28 Z" fill="#F8FAFC" stroke="#334155" strokeWidth="2.2" />
        <path d="M 0,-28 C 6,-22 10,-16 11,-12 L -11,-12 C -10,-16 -6,-22 0,-28 Z" fill="#FB7185" />
        {/* Window */}
        <circle cx="0" cy="-1" r="6.5" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2" />
      </g>
    </svg>
  );
}

function TreasureMapSvg({ totalSteps, currentStep }: { totalSteps: number; currentStep: number }) {
  const nodes = Array.from({ length: totalSteps }, (_, i) => {
    const t = totalSteps === 1 ? 0.5 : i / (totalSteps - 1);
    const x = 44 + t * 352;
    const y = i % 2 === 0 ? 78 : 42;
    return { x, y, i };
  });
  const pathD = nodes.map((n, idx) => `${idx === 0 ? 'M' : 'L'} ${n.x} ${n.y}`).join(' ');
  const activeNode = nodes[Math.min(currentStep, nodes.length - 1)] ?? nodes[0];

  return (
    <svg
      viewBox="0 0 440 120"
      className="w-full max-w-xl h-auto mx-auto rounded-2xl border border-amber-200 bg-[#E0F2FE]"
      role="img"
      aria-label="Treasure Island sailing map"
    >
      {/* Ocean waves */}
      <path d="M 15 24 Q 35 16 55 24 T 95 24" fill="none" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />
      <path d="M 320 98 Q 340 90 360 98 T 400 98" fill="none" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />
      {/* Dashed map trail */}
      <path d={pathD} fill="none" stroke="#B45309" strokeWidth="3" strokeDasharray="7 6" opacity="0.7" />
      {/* Stepping-stone Islands */}
      {nodes.map((n) => {
        const passed = n.i < currentStep;
        const isCurrent = n.i === currentStep;
        const isLast = n.i === nodes.length - 1;
        return (
          <g key={n.i}>
            <ellipse
              cx={n.x}
              cy={n.y + 4}
              rx="22"
              ry="14"
              fill={passed ? '#86EFAC' : isCurrent ? '#FDE68A' : '#FEF3C7'}
              stroke={isCurrent ? '#D94A2B' : '#B45309'}
              strokeWidth={isCurrent ? '3' : '2'}
            />
            <text x={n.x} y={n.y + 9} textAnchor="middle" fontSize="15" fontWeight="800" fill="#1E293B">
              {passed ? '✓' : isLast ? '👑' : `${n.i + 1}`}
            </text>
          </g>
        );
      })}
      {/* Sailing boat marker */}
      <g transform={`translate(${activeNode.x}, ${activeNode.y - 20})`} style={{ transition: 'transform 350ms ease' }}>
        <text x="0" y="6" textAnchor="middle" fontSize="22">⛵</text>
      </g>
    </svg>
  );
}

function MeasuringJugSvg({
  currentAmount,
  targetAmount,
  maxCapacity,
  liquidColor,
  unitText,
}: {
  currentAmount: number;
  targetAmount: number;
  maxCapacity: number;
  liquidColor: string;
  unitText: string;
}) {
  const jugTop = 36;
  const jugHeight = 148;
  const clampedCur = Math.min(maxCapacity, Math.max(0, currentAmount));
  const fillH = Math.round((clampedCur / maxCapacity) * jugHeight);
  const fillY = jugTop + jugHeight - fillH;
  const targetY = jugTop + jugHeight - Math.round((targetAmount / maxCapacity) * jugHeight);

  return (
    <svg
      viewBox="0 0 220 210"
      className="w-full max-w-[205px] h-auto mx-auto"
      role="img"
      aria-label={`Measuring jug showing ${currentAmount} of ${targetAmount} ${unitText}`}
    >
      {/* Jug handle */}
      <path d="M 164 60 C 194 60 194 148 164 148" fill="none" stroke="#94A3B8" strokeWidth="10" strokeLinecap="round" />
      <path d="M 164 60 C 194 60 194 148 164 148" fill="none" stroke="#E2E8F0" strokeWidth="5" strokeLinecap="round" />
      {/* Jug body background */}
      <rect x="46" y={jugTop} width="118" height={jugHeight} rx="14" fill="#FFFFFF" stroke="#64748B" strokeWidth="4" />
      {/* Animated Liquid Fill */}
      {fillH > 0 && (
        <rect
          x="50"
          y={fillY}
          width="110"
          height={fillH}
          rx="10"
          fill={liquidColor}
          style={{ transition: 'all 280ms ease' }}
        />
      )}
      {/* Measurement Tick Marks */}
      {[0.25, 0.5, 0.75].map((ratio) => {
        const y = jugTop + jugHeight - Math.round(ratio * jugHeight);
        return <line key={ratio} x1="50" y1={y} x2="70" y2={y} stroke="#94A3B8" strokeWidth="2" />;
      })}
      {/* Dashed Recipe Target Line */}
      <line x1="42" y1={targetY} x2="168" y2={targetY} stroke="#D94A2B" strokeWidth="3" strokeDasharray="6 4" />
      <rect x="132" y={targetY - 12} width="76" height="22" rx="8" fill="#D94A2B" />
      <text x="170" y={targetY + 3} textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">
        {targetAmount} {unitText}
      </text>
      {/* Pour spout lip */}
      <path d="M 46 36 L 34 36 L 46 52 Z" fill="#FFFFFF" stroke="#64748B" strokeWidth="3" strokeLinejoin="round" />
      {/* Current readout at bottom */}
      <text x="105" y="203" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0F172A">
        {currentAmount} / {targetAmount} {unitText}
      </text>
    </svg>
  );
}

function TrafficSceneSvg({ visual }: { visual: TrafficSceneVisual }) {
  const isLight = visual === 'light-red' || visual === 'light-yellow' || visual === 'light-green';
  if (isLight) {
    return (
      <svg viewBox="0 0 200 175" className="w-full max-w-[180px] h-auto mx-auto" role="img" aria-label="Traffic signal illustration">
        <rect x="88" y="138" width="24" height="34" fill="#64748B" rx="4" />
        <rect x="64" y="12" width="72" height="132" rx="18" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
        <circle cx="100" cy="40" r="16" fill={visual === 'light-red' ? '#EF4444' : '#475569'} />
        <circle cx="100" cy="78" r="16" fill={visual === 'light-yellow' ? '#FACC15' : '#475569'} />
        <circle cx="100" cy="116" r="16" fill={visual === 'light-green' ? '#22C55E' : '#475569'} />
      </svg>
    );
  }
  const badgeMap: Record<Exclude<TrafficSceneVisual, 'light-red' | 'light-yellow' | 'light-green'>, { bg: string; emoji: string; sub: string }> = {
    zebra: { bg: '#E0F2FE', emoji: '🚶', sub: 'ZEBRA' },
    helmet: { bg: '#FEF3C7', emoji: '🚴', sub: 'BIKE' },
    seatbelt: { bg: '#FCE7F3', emoji: '🚗', sub: 'CAR' },
    'school-zone': { bg: '#FEF9C3', emoji: '🎒', sub: 'SCHOOL' },
    ambulance: { bg: '#FFE4E6', emoji: '🚑', sub: 'SIREN' },
    footpath: { bg: '#DCFCE7', emoji: '🛣️', sub: 'WALK' },
    'look-both-ways': { bg: '#EDE9FE', emoji: '👀', sub: 'LOOK' },
  };
  const info = badgeMap[visual];
  return (
    <svg viewBox="0 0 220 150" className="w-full max-w-[205px] h-auto mx-auto rounded-3xl border border-slate-200" role="img" aria-label={`Road safety scene: ${info.sub}`}>
      <rect x="0" y="0" width="220" height="150" fill={info.bg} />
      {/* Road strip */}
      <rect x="0" y="102" width="220" height="48" fill="#475569" />
      {visual === 'zebra' ? (
        [24, 62, 100, 138, 176].map((x) => (
          <rect key={x} x={x} y="108" width="22" height="36" rx="3" fill="#F8FAFC" />
        ))
      ) : (
        <line x1="12" y1="126" x2="208" y2="126" stroke="#FDE047" strokeWidth="4" strokeDasharray="16 12" />
      )}
      {visual === 'school-zone' ? (
        <g>
          <polygon points="110,16 160,92 60,92" fill="#FEF08A" stroke="#DC2626" strokeWidth="6" strokeLinejoin="round" />
          <text x="110" y="76" textAnchor="middle" fontSize="34">{info.emoji}</text>
        </g>
      ) : (
        <g>
          <circle cx="110" cy="54" r="36" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="3" />
          <text x="110" y="67" textAnchor="middle" fontSize="38">{info.emoji}</text>
        </g>
      )}
    </svg>
  );
}

// =========================================================================
// GAME 98: ANIMAL RESCUE MISSION
// =========================================================================
function AnimalRescueMissionGame({ language, bestScore, onBack, onFinish }: Batch3GameProps) {
  const meta = META_BY_ID.get('b3-animal-rescue-mission')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = ANIMAL_RESCUE_ROUNDS[difficulty];
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<HabitatId | null>(null);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const current = rounds[step];
  const shuffledOptions = useMemo(
    () => (current ? deterministicShuffle(current.options, step + 3) : []),
    [current, step]
  );

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setSelected(null);
    setFirstTryClean(true);
    setScore(0);
    setCompleted(false);
  };

  const handlePickHabitat = (hab: HabitatId) => {
    if (!current || selected === current.habitat) return;
    setSelected(hab);
    if (hab === current.habitat) {
      playGentleTone(760, 170);
      speakText(tText(current.fact, language), language);
      if (firstTryClean) setScore((s) => s + 1);
    } else {
      playGentleTone(250, 140);
      setFirstTryClean(false);
    }
  };

  const handleNext = () => {
    if (step + 1 >= rounds.length) {
      setCompleted(true);
      onFinish(score, rounds.length);
    } else {
      setStep((s) => s + 1);
      setSelected(null);
      setFirstTryClean(true);
    }
  };

  const solved = current && selected === current.habitat;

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
      extraControls={<DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />}
    >
      {current && (
        <div className="space-y-5">
          {/* Stranded Animal Rescue Card */}
          <div className="rounded-3xl bg-[#F0FDF4] border-2 border-emerald-200 p-5 sm:p-6 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-white border border-emerald-200 text-xs font-extrabold text-emerald-900 mb-3">
              <span>🚑</span>
              <span>{tText(current.animalName, language)}</span>
            </div>
            <div className="text-7xl my-1" aria-hidden="true">
              {current.animalEmoji}
            </div>
            <p className="mt-2 font-display text-lg sm:text-xl font-extrabold text-slate-900 max-w-xl mx-auto">
              “{tText(current.clue, language)}”
            </p>
            <button
              type="button"
              onClick={() => speakText(tText(current.clue, language), language)}
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>{tText(UI.listen, language)}</span>
            </button>
          </div>

          {/* Safe Habitat Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {shuffledOptions.map((habId) => {
              const h = HABITAT_META[habId];
              const isPicked = selected === habId;
              const isRight = habId === current.habitat;
              return (
                <button
                  key={habId}
                  type="button"
                  onClick={() => handlePickHabitat(habId)}
                  className={`min-h-[72px] rounded-2xl border-2 p-4 flex items-center gap-3.5 text-left transition-all ${
                    isPicked && isRight
                      ? 'bg-emerald-100 border-emerald-500 text-emerald-950 scale-[1.01]'
                      : isPicked && !isRight
                      ? 'bg-rose-50 border-rose-400 text-rose-900'
                      : `${h.bg} ${h.border} hover:border-[#D94A2B] text-slate-900`
                  }`}
                >
                  <span className="text-4xl shrink-0" aria-hidden="true">
                    {h.emoji}
                  </span>
                  <span className="font-display text-lg font-extrabold">{tText(h.label, language)}</span>
                </button>
              );
            })}
          </div>

          {selected && !solved && (
            <p className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-center text-sm font-bold text-amber-950">
              {tText(UI.tryAgain, language)}
            </p>
          )}

          {solved && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-display text-base font-extrabold text-emerald-900">
                  🎉 {tText(UI.rescued, language)}
                </p>
                <p className="mt-1 text-sm font-semibold text-emerald-950">
                  {tText(current.fact, language)}
                </p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="shrink-0 px-5 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-extrabold text-sm"
              >
                {step + 1 >= rounds.length ? tText(UI.finishStars, language) : tText(UI.nextRound, language)}
              </button>
            </div>
          )}
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 99: SPACE ROCKET NUMBER CHALLENGE
// =========================================================================
function SpaceRocketNumbersGame({ language, bestScore, onBack, onFinish }: Batch3GameProps) {
  const meta = META_BY_ID.get('b3-space-rocket-numbers')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = ROCKET_MATH_ROUNDS[difficulty];
  const [step, setStep] = useState(0);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef<number | null>(null);

  const current = rounds[step];
  const shuffledOpts = useMemo(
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

  const handleChoose = (opt: number) => {
    if (!current || feedback === 'correct') return;
    if (opt === current.answer) {
      playGentleTone(780, 170);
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
      }, 900);
    } else {
      playGentleTone(250, 140);
      setFirstTryClean(false);
      setFeedback('wrong');
    }
  };

  const boostPct = Math.round(((step + (feedback === 'correct' ? 1 : 0)) / rounds.length) * 100);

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
      extraControls={<DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />}
    >
      {current && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-5 text-center space-y-2">
            <SpaceRocketSvg progressPct={boostPct} />
            <p className="text-xs font-extrabold uppercase tracking-wide text-indigo-800">
              {tText(UI.altitude, language)}: {boostPct}%
            </p>
          </div>
          <div className="md:col-span-7 space-y-4">
            <div className="rounded-3xl bg-[#F0F9FF] border-2 border-sky-200 p-5 text-center">
              <span className="inline-block px-3 py-1 rounded-xl bg-sky-100 text-sky-900 text-xs font-extrabold mb-2">
                🚀 {tText(current.missionTag, language)}
              </span>
              <p className="text-base font-bold text-slate-700">{tText(current.prompt, language)}</p>
              <p className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-wide">
                {feedback === 'correct'
                  ? current.equationDisplay.replace('?', String(current.answer))
                  : current.equationDisplay}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {shuffledOpts.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleChoose(opt)}
                  className={`min-h-[64px] rounded-2xl border-2 font-display text-2xl font-extrabold transition-all ${
                    feedback === 'correct' && opt === current.answer
                      ? 'bg-emerald-100 border-emerald-500 text-emerald-950 scale-105'
                      : 'bg-white border-sky-200 hover:border-[#D94A2B] hover:bg-amber-50 text-slate-900'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            {feedback === 'correct' && (
              <p className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-center text-sm font-extrabold text-emerald-900">
                🚀 {tText(UI.greatJob, language)}
              </p>
            )}
            {feedback === 'wrong' && (
              <p className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-center text-sm font-bold text-amber-950">
                {tText(UI.tryAgain, language)}
              </p>
            )}
          </div>
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 100: TREASURE ISLAND MATHS QUEST
// =========================================================================
function TreasureIslandMathsGame({ language, bestScore, onBack, onFinish }: Batch3GameProps) {
  const meta = META_BY_ID.get('b3-treasure-island-maths')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = TREASURE_ISLAND_ROUNDS[difficulty];
  const [step, setStep] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef<number | null>(null);

  const current = rounds[step];
  const shuffledOpts = useMemo(
    () => (current ? deterministicShuffle(current.options, step + 4) : []),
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
      playGentleTone(800, 180);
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
      playGentleTone(250, 140);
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
      extraControls={<DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />}
    >
      {current && (
        <div className="space-y-5">
          <TreasureMapSvg totalSteps={rounds.length} currentStep={step} />

          <div className="rounded-3xl bg-[#FFFBEB] border-2 border-amber-200 p-5 text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-amber-100 text-amber-950 text-xs font-extrabold">
              <span>{current.visualEmoji}</span>
              <span>{tText(current.islandName, language)}</span>
            </div>
            <p className="font-display text-lg sm:text-xl font-extrabold text-slate-900 max-w-2xl mx-auto leading-snug">
              {tText(current.storyPrompt, language)}
            </p>
            <div>
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-amber-300 hover:bg-amber-100 text-xs font-extrabold text-amber-950"
              >
                <Lightbulb className="w-4 h-4 text-amber-700" aria-hidden="true" />
                <span>{tText(UI.hint, language)}</span>
              </button>
              {showHint && (
                <p className="mt-2 font-display text-xl font-extrabold text-amber-900">
                  {current.mathHint}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {shuffledOpts.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleChoose(opt)}
                className={`min-h-[64px] rounded-2xl border-2 font-display text-2xl font-extrabold transition-all ${
                  feedback === 'correct' && opt === current.answer
                    ? 'bg-emerald-100 border-emerald-500 text-emerald-950 scale-105'
                    : 'bg-white border-amber-200 hover:border-[#D94A2B] hover:bg-amber-50 text-slate-900'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          {feedback === 'correct' && (
            <p className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-center text-sm font-extrabold text-emerald-900">
              🪙 {tText(UI.greatJob, language)}
            </p>
          )}
          {feedback === 'wrong' && (
            <p className="rounded-2xl bg-rose-50 border border-rose-200 p-3 text-center text-sm font-bold text-rose-900">
              {tText(UI.tryAgain, language)}
            </p>
          )}
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 101: JUNGLE SPELLING ADVENTURE
// =========================================================================
function JungleSpellingAdventureGame({ language, bestScore, onBack, onFinish }: Batch3GameProps) {
  const meta = META_BY_ID.get('b3-jungle-spelling-adventure')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const words = JUNGLE_SPELLING_WORDS[difficulty];
  const [step, setStep] = useState(0);
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef<number | null>(null);

  const current = words[step];
  const trayLetters = useMemo(() => {
    if (!current) return [];
    return deterministicShuffle([...current.word.split(''), ...current.distractors], step + 6);
  }, [current, step]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setPickedIndices([]);
    setFirstTryClean(true);
    setScore(0);
    setFeedback(null);
    setCompleted(false);
  };

  const handleTapTile = (tileIdx: number) => {
    if (!current || feedback === 'correct' || pickedIndices.includes(tileIdx)) return;
    const nextPicked = [...pickedIndices, tileIdx];
    setPickedIndices(nextPicked);
    playGentleTone(560, 80);

    if (nextPicked.length === current.word.length) {
      const built = nextPicked.map((i) => trayLetters[i]);
      if (checkJungleSpelling(built, current.word)) {
        playGentleTone(780, 180);
        speakText(current.word, 'en');
        const nextScore = firstTryClean ? score + 1 : score;
        setScore(nextScore);
        setFeedback('correct');
        timerRef.current = window.setTimeout(() => {
          if (step + 1 >= words.length) {
            setCompleted(true);
            onFinish(nextScore, words.length);
          } else {
            setStep((s) => s + 1);
            setPickedIndices([]);
            setFirstTryClean(true);
            setFeedback(null);
          }
        }, 1050);
      } else {
        playGentleTone(250, 140);
        setFirstTryClean(false);
        setFeedback('wrong');
      }
    } else {
      setFeedback(null);
    }
  };

  const handleHintNext = () => {
    if (!current || feedback === 'correct') return;
    const nextChar = current.word[pickedIndices.length];
    if (!nextChar) return;
    const matchIdx = trayLetters.findIndex((ch, idx) => ch === nextChar && !pickedIndices.includes(idx));
    if (matchIdx !== -1) {
      handleTapTile(matchIdx);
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
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => resetGame()}
      extraControls={<DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />}
    >
      {current && (
        <div className="space-y-5">
          <div className="rounded-3xl bg-[#ECFDF5] border-2 border-emerald-200 p-5 text-center">
            <div className="text-7xl mb-2" aria-hidden="true">
              {current.emoji}
            </div>
            <p className="font-display text-lg font-extrabold text-slate-900">
              {tText(current.clue, language)}
            </p>
            <button
              type="button"
              onClick={() => speakText(current.word, 'en')}
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>{tText(UI.listen, language)}</span>
            </button>

            {/* Vine Letter Slots */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              {current.word.split('').map((_, idx) => {
                const tileIdx = pickedIndices[idx];
                const letter = tileIdx !== undefined ? trayLetters[tileIdx] : '';
                return (
                  <span
                    key={idx}
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 flex items-center justify-center font-display text-3xl font-extrabold transition-all ${
                      feedback === 'correct'
                        ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                        : feedback === 'wrong'
                        ? 'bg-rose-50 border-rose-400 text-rose-900'
                        : letter
                        ? 'bg-amber-50 border-amber-400 text-slate-900'
                        : 'bg-white border-dashed border-emerald-300 text-slate-300'
                    }`}
                  >
                    {letter || '_'}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Wooden Jungle Letter Tiles */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {trayLetters.map((ch, idx) => {
              const used = pickedIndices.includes(idx);
              return (
                <button
                  key={`${ch}-${idx}`}
                  type="button"
                  disabled={used || feedback === 'correct'}
                  onClick={() => handleTapTile(idx)}
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 font-display text-2xl sm:text-3xl font-extrabold transition-all ${
                    used
                      ? 'bg-slate-100 border-slate-200 text-slate-300 scale-95'
                      : 'bg-[#FEF3C7] border-amber-300 hover:border-[#D94A2B] hover:bg-amber-100 text-amber-950 shadow-xs active:scale-95'
                  }`}
                >
                  {ch}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              disabled={pickedIndices.length === 0 || feedback === 'correct'}
              onClick={() => {
                setPickedIndices((prev) => prev.slice(0, -1));
                setFeedback(null);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-xs font-extrabold text-slate-800"
            >
              <Undo2 className="w-4 h-4" aria-hidden="true" />
              <span>{tText(UI.undo, language)}</span>
            </button>
            <button
              type="button"
              disabled={pickedIndices.length === 0 || feedback === 'correct'}
              onClick={() => {
                setPickedIndices([]);
                setFeedback(null);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-xs font-extrabold text-slate-800"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>{tText(UI.clear, language)}</span>
            </button>
            <button
              type="button"
              disabled={feedback === 'correct'}
              onClick={handleHintNext}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-xs font-extrabold text-amber-950"
            >
              <Lightbulb className="w-4 h-4" aria-hidden="true" />
              <span>{tText(UI.hint, language)}</span>
            </button>
          </div>

          {feedback === 'correct' && (
            <p className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-center text-sm font-extrabold text-emerald-900">
              🦜 {tText(UI.greatJob, language)} {current.word}!
            </p>
          )}
          {feedback === 'wrong' && (
            <p className="rounded-2xl bg-rose-50 border border-rose-200 p-3 text-center text-sm font-bold text-rose-900">
              {tText(UI.tryAgain, language)}
            </p>
          )}
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 102: MUSICAL MEMORY CHALLENGE
// =========================================================================
function MusicalMemoryChallengeGame({ language, bestScore, onBack, onFinish }: Batch3GameProps) {
  const meta = META_BY_ID.get('b3-musical-memory-challenge')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = MUSICAL_MEMORY_ROUNDS[difficulty];
  const [step, setStep] = useState(0);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [litPad, setLitPad] = useState<number | null>(null);
  const [playedSeq, setPlayedSeq] = useState<number[]>([]);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);
  const timersRef = useRef<number[]>([]);

  const current = rounds[step];
  const activePads = useMemo(
    () => MUSIC_PADS.slice(0, current?.padCount ?? 4),
    [current]
  );

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const playMelodyDemo = (seq: number[]) => {
    clearTimers();
    setIsPlayingDemo(true);
    setLitPad(null);
    setPlayedSeq([]);
    setFeedback(null);

    seq.forEach((padId, i) => {
      const tOn = window.setTimeout(() => {
        setLitPad(padId);
        const pad = MUSIC_PADS[padId];
        if (pad) playGentleTone(pad.freq, 260);
      }, 280 + i * 560);
      const tOff = window.setTimeout(() => {
        setLitPad(null);
      }, 280 + i * 560 + 340);
      timersRef.current.push(tOn, tOff);
    });

    const tDone = window.setTimeout(() => {
      setIsPlayingDemo(false);
      setLitPad(null);
    }, 280 + seq.length * 560 + 80);
    timersRef.current.push(tDone);
  };

  useEffect(() => {
    if (!completed && current) {
      playMelodyDemo(current.sequence);
    }
    return () => clearTimers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, difficulty, completed]);

  const resetGame = (nextDiff?: GameDifficulty) => {
    clearTimers();
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setPlayedSeq([]);
    setFirstTryClean(true);
    setScore(0);
    setFeedback(null);
    setCompleted(false);
  };

  const handlePadTap = (padId: number) => {
    if (!current || isPlayingDemo || feedback === 'correct') return;
    const pad = MUSIC_PADS[padId];
    if (pad) playGentleTone(pad.freq, 200);
    setLitPad(padId);
    const tOff = window.setTimeout(() => setLitPad(null), 220);
    timersRef.current.push(tOff);

    const outcome = evaluateMelodyStep(current.sequence, playedSeq, padId);
    if (outcome === 'continue') {
      setPlayedSeq((prev) => [...prev, padId]);
      setFeedback(null);
    } else if (outcome === 'complete') {
      setPlayedSeq((prev) => [...prev, padId]);
      const nextScore = firstTryClean ? score + 1 : score;
      setScore(nextScore);
      setFeedback('correct');
      const tNext = window.setTimeout(() => {
        if (step + 1 >= rounds.length) {
          setCompleted(true);
          onFinish(nextScore, rounds.length);
        } else {
          setStep((s) => s + 1);
          setFirstTryClean(true);
        }
      }, 950);
      timersRef.current.push(tNext);
    } else {
      playGentleTone(220, 180);
      setFirstTryClean(false);
      setPlayedSeq([]);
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
      extraControls={<DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />}
    >
      {current && (
        <div className="space-y-5">
          {/* Status + Replay Melody Ribbon */}
          <div className="rounded-2xl bg-violet-50 border border-violet-200 p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-display text-base font-extrabold text-violet-950">
                {isPlayingDemo
                  ? `🎵 ${tText(UI.listenMelody, language)}`
                  : `✨ ${tText(UI.yourTurnMelody, language)}`}
              </p>
              <div className="mt-2 flex items-center gap-1.5">
                {current.sequence.map((_, idx) => (
                  <span
                    key={idx}
                    className={`w-6 h-2.5 rounded-full transition-colors ${
                      idx < playedSeq.length ? 'bg-emerald-500' : 'bg-violet-200'
                    }`}
                  />
                ))}
              </div>
            </div>
            <button
              type="button"
              disabled={isPlayingDemo}
              onClick={() => playMelodyDemo(current.sequence)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 disabled:opacity-40 text-white text-xs font-extrabold"
            >
              <Music className="w-4 h-4" aria-hidden="true" />
              <span>{tText(UI.replayMelody, language)}</span>
            </button>
          </div>

          {/* Orchestra Animal Instrument Pads */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {activePads.map((pad) => {
              const glowing = litPad === pad.id;
              return (
                <button
                  key={pad.id}
                  type="button"
                  disabled={isPlayingDemo}
                  onClick={() => handlePadTap(pad.id)}
                  className={`min-h-[116px] rounded-3xl border-2 p-4 flex flex-col items-center justify-center gap-1.5 transition-all ${
                    glowing
                      ? `${pad.activeBg} border-slate-900 text-white scale-105 shadow-md`
                      : `${pad.pastelBg} ${pad.borderClass} hover:border-[#D94A2B] text-slate-900`
                  }`}
                >
                  <span className="text-4xl" aria-hidden="true">
                    {pad.emoji}
                  </span>
                  <span className="font-display text-lg font-extrabold">
                    {pad.note} · {tText(pad.label, language)}
                  </span>
                </button>
              );
            })}
          </div>

          {feedback === 'correct' && (
            <p className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-center text-sm font-extrabold text-emerald-900">
              🎼 {tText(UI.greatJob, language)}
            </p>
          )}
          {feedback === 'wrong' && (
            <p className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-center text-sm font-bold text-amber-950">
              {tText(UI.tryAgain, language)}
            </p>
          )}
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 103: FRUIT SORTING CHALLENGE
// =========================================================================
function FruitSortingChallengeGame({ language, bestScore, onBack, onFinish }: Batch3GameProps) {
  const meta = META_BY_ID.get('b3-fruit-sorting-challenge')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const stage = FRUIT_SORT_STAGES[difficulty];
  const [step, setStep] = useState(0);
  const [sortedByBasket, setSortedByBasket] = useState<Record<string, string[]>>({});
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);

  const currentItem = stage.items[step];

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setSortedByBasket({});
    setFirstTryClean(true);
    setScore(0);
    setFeedback(null);
    setCompleted(false);
  };

  const handleBasketPick = (basketId: string) => {
    if (!currentItem || completed) return;
    if (checkFruitSort(currentItem, basketId)) {
      playGentleTone(740, 140);
      const nextScore = firstTryClean ? score + 1 : score;
      setScore(nextScore);
      setSortedByBasket((prev) => ({
        ...prev,
        [basketId]: [...(prev[basketId] ?? []), currentItem.emoji],
      }));
      setFeedback('correct');
      if (step + 1 >= stage.items.length) {
        setCompleted(true);
        onFinish(nextScore, stage.items.length);
      } else {
        setStep((s) => s + 1);
        setFirstTryClean(true);
      }
    } else {
      playGentleTone(250, 130);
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
      total={stage.items.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => resetGame()}
      extraControls={<DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />}
    >
      {currentItem && (
        <div className="space-y-5">
          {/* Sorting Rule + Current Fruit Spotlight */}
          <div className="rounded-3xl bg-[#FFF1F2] border-2 border-rose-200 p-5 text-center">
            <p className="text-sm font-extrabold text-rose-900">
              🧺 {tText(stage.ruleTitle, language)}
            </p>
            <div className="mt-3 inline-flex flex-col items-center justify-center px-8 py-4 rounded-3xl bg-white border-2 border-rose-200 shadow-xs">
              <span className="text-7xl" aria-hidden="true">
                {currentItem.emoji}
              </span>
              <span className="mt-1 font-display text-xl font-extrabold text-slate-900">
                {tText(currentItem.name, language)}
              </span>
            </div>
          </div>

          {/* Orchard Baskets */}
          <div
            className={`grid gap-3.5 ${
              stage.baskets.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'
            }`}
          >
            {stage.baskets.map((basket) => {
              const collected = sortedByBasket[basket.id] ?? [];
              return (
                <button
                  key={basket.id}
                  type="button"
                  onClick={() => handleBasketPick(basket.id)}
                  className={`min-h-[124px] rounded-3xl border-2 p-4 flex flex-col items-center justify-between gap-2 transition-all hover:-translate-y-0.5 hover:border-[#D94A2B] ${basket.bg} ${basket.border}`}
                >
                  <span className="text-3xl" aria-hidden="true">
                    {basket.emoji}
                  </span>
                  <span className="font-display text-lg font-extrabold text-slate-900">
                    {tText(basket.label, language)}
                  </span>
                  <div className="min-h-[26px] flex flex-wrap items-center justify-center gap-1 text-xl">
                    {collected.length === 0 ? (
                      <span className="text-xs font-bold text-slate-400">🧺</span>
                    ) : (
                      collected.map((em, i) => <span key={i}>{em}</span>)
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {feedback === 'wrong' && (
            <p className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-center text-sm font-bold text-amber-950">
              {tText(UI.tryAgain, language)}
            </p>
          )}
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 104: LITTLE CHEF MEASUREMENT GAME
// =========================================================================
function LittleChefMeasurementGame({ language, bestScore, onBack, onFinish }: Batch3GameProps) {
  const meta = META_BY_ID.get('b3-little-chef-measurement')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = CHEF_MEASUREMENT_ROUNDS[difficulty];
  const [step, setStep] = useState(0);
  const [poured, setPoured] = useState(0);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [statusMsg, setStatusMsg] = useState<'exact' | 'under' | 'over' | null>(null);
  const [completed, setCompleted] = useState(false);

  const current = rounds[step];

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setPoured(0);
    setFirstTryClean(true);
    setScore(0);
    setStatusMsg(null);
    setCompleted(false);
  };

  const handlePour = (amount: number) => {
    if (!current || statusMsg === 'exact') return;
    playGentleTone(520 + amount * 3, 90);
    const nextVal = Math.min(current.maxCapacity, poured + amount);
    setPoured(nextVal);
    if (nextVal > current.targetAmount) {
      setStatusMsg('over');
      setFirstTryClean(false);
    } else {
      setStatusMsg(null);
    }
  };

  const handleServe = () => {
    if (!current || statusMsg === 'exact') return;
    const result = evaluateChefPour(poured, current.targetAmount);
    setStatusMsg(result);
    if (result === 'exact') {
      playGentleTone(800, 190);
      if (firstTryClean) setScore((s) => s + 1);
    } else {
      playGentleTone(250, 140);
      setFirstTryClean(false);
    }
  };

  const handleNext = () => {
    if (step + 1 >= rounds.length) {
      setCompleted(true);
      onFinish(score, rounds.length);
    } else {
      setStep((s) => s + 1);
      setPoured(0);
      setFirstTryClean(true);
      setStatusMsg(null);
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
      extraControls={<DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />}
    >
      {current && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-5 rounded-3xl bg-[#FFF7ED] border-2 border-orange-200 p-4 text-center">
            <MeasuringJugSvg
              currentAmount={poured}
              targetAmount={current.targetAmount}
              maxCapacity={current.maxCapacity}
              liquidColor={current.liquidColor}
              unitText={tText(current.unitLabel, language)}
            />
          </div>

          <div className="md:col-span-7 space-y-4">
            <div className="rounded-3xl bg-white border-2 border-orange-200 p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <span className="text-4xl" aria-hidden="true">
                  {current.dishEmoji}
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wide text-orange-800">
                    {tText(UI.recipeTarget, language)}
                  </p>
                  <p className="font-display text-xl font-extrabold text-slate-900">
                    {tText(current.dishName, language)}
                  </p>
                </div>
              </div>
              <p className="mt-2.5 text-base font-bold text-slate-700">
                👩‍🍳 {tText(current.ingredientName, language)}:{' '}
                <span className="font-display text-xl font-extrabold text-[#D94A2B]">
                  {current.targetAmount} {tText(current.unitLabel, language)}
                </span>
              </p>
            </div>

            {/* Measuring Scoop Buttons */}
            <div className="flex flex-wrap gap-2.5">
              {current.scoops.map((sc) => (
                <button
                  key={sc}
                  type="button"
                  disabled={statusMsg === 'exact' || poured >= current.maxCapacity}
                  onClick={() => handlePour(sc)}
                  className="flex-1 min-w-[96px] min-h-[60px] rounded-2xl bg-[#FEF3C7] border-2 border-amber-300 hover:border-[#D94A2B] hover:bg-amber-100 disabled:opacity-40 font-display text-lg font-extrabold text-amber-950 transition-all active:scale-95"
                >
                  +{sc} {tText(current.unitLabel, language)}
                </button>
              ))}
            </div>

            {/* Serve / Empty Jug Actions */}
            <div className="flex flex-wrap gap-2.5">
              {statusMsg === 'exact' ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex-1 min-h-[54px] px-5 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-extrabold text-sm inline-flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {step + 1 >= rounds.length ? tText(UI.finishStars, language) : tText(UI.nextRound, language)}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  disabled={poured === 0}
                  onClick={handleServe}
                  className="flex-1 min-h-[54px] px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-40 text-white font-extrabold text-sm"
                >
                  🍽️ {tText(UI.serveDish, language)}
                </button>
              )}
              <button
                type="button"
                disabled={poured === 0 || statusMsg === 'exact'}
                onClick={() => {
                  setPoured(0);
                  setStatusMsg(null);
                }}
                className="min-h-[54px] px-4 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-sm font-extrabold text-slate-800 inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{tText(UI.pourOut, language)}</span>
              </button>
            </div>

            {statusMsg === 'exact' && (
              <p className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-center text-sm font-extrabold text-emerald-900">
                🎉 {tText(UI.greatJob, language)} {current.dishEmoji}
              </p>
            )}
            {statusMsg === 'over' && (
              <p className="rounded-2xl bg-rose-50 border border-rose-200 p-3 text-center text-sm font-bold text-rose-900">
                {tText(UI.tooFull, language)}
              </p>
            )}
            {statusMsg === 'under' && (
              <p className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-center text-sm font-bold text-amber-950">
                {tText(UI.needMore, language)}
              </p>
            )}
          </div>
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 105: TRAFFIC RULES ADVENTURE
// =========================================================================
function TrafficRulesAdventureGame({ language, bestScore, onBack, onFinish }: Batch3GameProps) {
  const meta = META_BY_ID.get('b3-traffic-rules-adventure')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = TRAFFIC_ADVENTURE_ROUNDS[difficulty];
  const [step, setStep] = useState(0);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const current = rounds[step];
  const shuffledOpts = useMemo(
    () => (current ? deterministicShuffle(current.options, step + 2) : []),
    [current, step]
  );

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setPickedId(null);
    setFirstTryClean(true);
    setScore(0);
    setCompleted(false);
  };

  const handlePick = (optId: string) => {
    if (!current || pickedId === current.answerId) return;
    setPickedId(optId);
    if (optId === current.answerId) {
      playGentleTone(760, 170);
      speakText(tText(current.safetyTip, language), language);
      if (firstTryClean) setScore((s) => s + 1);
    } else {
      playGentleTone(250, 140);
      setFirstTryClean(false);
    }
  };

  const handleNext = () => {
    if (step + 1 >= rounds.length) {
      setCompleted(true);
      onFinish(score, rounds.length);
    } else {
      setStep((s) => s + 1);
      setPickedId(null);
      setFirstTryClean(true);
    }
  };

  const solved = current && pickedId === current.answerId;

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
      extraControls={<DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />}
    >
      {current && (
        <div className="space-y-5">
          <div className="rounded-3xl bg-[#FEFCE8] border-2 border-yellow-200 p-5 flex flex-col sm:flex-row items-center gap-5">
            <div className="shrink-0">
              <TrafficSceneSvg visual={current.visual} />
            </div>
            <div className="text-center sm:text-left">
              <p className="font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                {tText(current.question, language)}
              </p>
              <button
                type="button"
                onClick={() => speakText(tText(current.question, language), language)}
                className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold"
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
                <span>{tText(UI.listen, language)}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {shuffledOpts.map((opt) => {
              const isPicked = pickedId === opt.id;
              const isRight = opt.id === current.answerId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handlePick(opt.id)}
                  className={`min-h-[64px] rounded-2xl border-2 px-5 py-3.5 flex items-center gap-3.5 text-left transition-all ${
                    isPicked && isRight
                      ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                      : isPicked && !isRight
                      ? 'bg-rose-50 border-rose-400 text-rose-900'
                      : 'bg-white border-slate-200 hover:border-[#D94A2B] hover:bg-amber-50 text-slate-900'
                  }`}
                >
                  <span className="text-3xl shrink-0" aria-hidden="true">
                    {opt.emoji}
                  </span>
                  <span className="font-display text-base sm:text-lg font-extrabold">
                    {tText(opt.label, language)}
                  </span>
                </button>
              );
            })}
          </div>

          {pickedId && !solved && (
            <p className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-center text-sm font-bold text-amber-950">
              {tText(UI.tryAgain, language)}
            </p>
          )}

          {solved && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wide text-emerald-800">
                  🚦 {tText(UI.safetyTip, language)}
                </p>
                <p className="mt-1 text-sm sm:text-base font-bold text-emerald-950">
                  {tText(current.safetyTip, language)}
                </p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="shrink-0 px-5 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-extrabold text-sm"
              >
                {step + 1 >= rounds.length ? tText(UI.finishStars, language) : tText(UI.nextRound, language)}
              </button>
            </div>
          )}
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 106: WORLD MAP EXPLORER
// =========================================================================
const CONTINENT_ORDER: ContinentId[] = [
  'north-america',
  'south-america',
  'europe',
  'africa',
  'asia',
  'australia',
  'antarctica',
];

function WorldMapExplorerGame({ language, bestScore, onBack, onFinish }: Batch3GameProps) {
  const meta = META_BY_ID.get('b3-world-map-explorer')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = WORLD_MAP_ROUNDS[difficulty];
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<ContinentId | null>(null);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const current = rounds[step];

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setPicked(null);
    setFirstTryClean(true);
    setScore(0);
    setCompleted(false);
  };

  const handleSelectContinent = (cid: ContinentId) => {
    if (!current || picked === current.answer) return;
    setPicked(cid);
    if (cid === current.answer) {
      playGentleTone(780, 180);
      speakText(tText(current.funFact, language), language);
      if (firstTryClean) setScore((s) => s + 1);
    } else {
      playGentleTone(250, 140);
      setFirstTryClean(false);
    }
  };

  const handleNext = () => {
    if (step + 1 >= rounds.length) {
      setCompleted(true);
      onFinish(score, rounds.length);
    } else {
      setStep((s) => s + 1);
      setPicked(null);
      setFirstTryClean(true);
    }
  };

  const solved = current && picked === current.answer;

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
      extraControls={<DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />}
    >
      {current && (
        <div className="space-y-4">
          {/* Clue Ribbon */}
          <div className="rounded-3xl bg-[#F0FDFA] border-2 border-teal-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-4xl shrink-0" aria-hidden="true">
                {current.clueEmoji}
              </span>
              <p className="font-display text-base sm:text-lg font-extrabold text-slate-900">
                {tText(current.clue, language)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => speakText(tText(current.clue, language), language)}
              className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-extrabold self-start sm:self-center"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>{tText(UI.listen, language)}</span>
            </button>
          </div>

          {/* Interactive Pastel Cartoon World Map SVG */}
          <div className="rounded-3xl bg-[#E0F2FE] border-2 border-sky-200 p-3">
            <svg
              viewBox="0 0 560 280"
              className="w-full max-w-2xl h-auto mx-auto rounded-2xl"
              role="img"
              aria-label="Interactive pastel world map of 7 continents"
            >
              <rect x="0" y="0" width="560" height="280" fill="#BAE6FD" rx="18" />
              {/* Gentle ocean grid arcs */}
              <line x1="0" y1="140" x2="560" y2="140" stroke="#7DD3FC" strokeWidth="1.5" strokeDasharray="6 6" />
              {/* Continent Paths */}
              {(
                [
                  { id: 'north-america' as const, d: 'M 42 54 C 76 34 156 32 184 64 C 194 84 176 112 146 126 C 122 134 94 126 70 110 C 44 96 34 72 42 54 Z' },
                  { id: 'south-america' as const, d: 'M 142 136 C 166 130 198 148 202 174 C 204 202 182 232 162 234 C 146 234 134 202 132 176 C 130 156 132 140 142 136 Z' },
                  { id: 'europe' as const, d: 'M 234 52 C 262 38 308 42 320 68 C 324 88 302 102 272 102 C 244 102 224 84 234 52 Z' },
                  { id: 'africa' as const, d: 'M 238 114 C 272 106 318 118 326 150 C 330 184 304 216 280 218 C 258 218 240 188 232 158 C 228 136 228 118 238 114 Z' },
                  { id: 'asia' as const, d: 'M 326 48 C 378 32 464 46 492 84 C 504 114 474 148 426 150 C 378 152 332 132 324 98 C 318 74 316 54 326 48 Z' },
                  { id: 'australia' as const, d: 'M 398 176 C 424 164 466 168 480 192 C 488 214 462 230 434 228 C 406 226 386 202 398 176 Z' },
                  { id: 'antarctica' as const, d: 'M 120 250 C 200 236 360 236 444 250 C 460 258 456 272 430 274 L 134 274 C 106 272 102 258 120 250 Z' },
                ]
              ).map((c) => {
                const info = CONTINENTS_META[c.id];
                const isPicked = picked === c.id;
                const isRight = c.id === current.answer;
                return (
                  <g
                    key={c.id}
                    role="button"
                    tabIndex={0}
                    aria-label={tText(info.name, language)}
                    className="cursor-pointer transition-opacity hover:opacity-90 focus:outline-none"
                    onClick={() => handleSelectContinent(c.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectContinent(c.id);
                      }
                    }}
                  >
                    <path
                      d={c.d}
                      fill={isPicked && isRight ? '#4ADE80' : isPicked && !isRight ? '#FDA4AF' : info.color}
                      stroke={isPicked ? '#0F172A' : info.stroke}
                      strokeWidth={isPicked ? '3.5' : '2.2'}
                    />
                    <circle cx={info.pinX} cy={info.pinY} r="13" fill="#FFFFFF" stroke={info.stroke} strokeWidth="2" />
                    <text x={info.pinX} y={info.pinY + 5} textAnchor="middle" fontSize="14">
                      {info.emoji}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Accessible Continent Buttons Grid */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CONTINENT_ORDER.map((cid) => {
              const info = CONTINENTS_META[cid];
              const isPicked = picked === cid;
              const isRight = cid === current.answer;
              return (
                <button
                  key={cid}
                  type="button"
                  onClick={() => handleSelectContinent(cid)}
                  className={`min-h-[46px] px-3.5 py-2 rounded-2xl border-2 text-xs sm:text-sm font-extrabold inline-flex items-center gap-1.5 transition-all ${
                    isPicked && isRight
                      ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                      : isPicked && !isRight
                      ? 'bg-rose-50 border-rose-400 text-rose-900'
                      : 'bg-white border-sky-200 hover:border-[#D94A2B] hover:bg-amber-50 text-slate-900'
                  }`}
                >
                  <span aria-hidden="true">{info.emoji}</span>
                  <span>{tText(info.name, language)}</span>
                </button>
              );
            })}
          </div>

          {picked && !solved && (
            <p className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-center text-sm font-bold text-amber-950">
              {tText(UI.tryAgain, language)}
            </p>
          )}

          {solved && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wide text-emerald-800">
                  🌍 {tText(UI.worldFact, language)} · {tText(UI.passportStamps, language)}: {step + 1}/{rounds.length}
                </p>
                <p className="mt-1 text-sm sm:text-base font-bold text-emerald-950">
                  {tText(current.funFact, language)}
                </p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="shrink-0 px-5 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-extrabold text-sm"
              >
                {step + 1 >= rounds.length ? tText(UI.finishStars, language) : tText(UI.nextRound, language)}
              </button>
            </div>
          )}
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 107: RAINBOW LOGIC MASTER
// =========================================================================
function buildInitialRainbowSlots(
  slotCount: number,
  locked: Record<number, RainbowGemId>
): (RainbowGemId | null)[] {
  return Array.from({ length: slotCount }, (_, i) => locked[i] ?? null);
}

function RainbowLogicMasterGame({ language, bestScore, onBack, onFinish }: Batch3GameProps) {
  const meta = META_BY_ID.get('b3-rainbow-logic-master')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const puzzles = RAINBOW_LOGIC_PUZZLES[difficulty];
  const [step, setStep] = useState(0);
  const current = puzzles[step];

  const [slots, setSlots] = useState<(RainbowGemId | null)[]>(() =>
    buildInitialRainbowSlots(current.slotCount, current.lockedSlots)
  );
  const [selectedGem, setSelectedGem] = useState<RainbowGemId>(current.palette[0]);
  const [score, setScore] = useState(0);
  const [solved, setSolved] = useState(false);
  const [completed, setCompleted] = useState(false);

  const resetPuzzleState = (p: (typeof puzzles)[number]) => {
    setSlots(buildInitialRainbowSlots(p.slotCount, p.lockedSlots));
    setSelectedGem(p.palette[0]);
    setSolved(false);
  };

  const resetGame = (nextDiff?: GameDifficulty) => {
    const targetDiff = nextDiff ?? difficulty;
    if (nextDiff) setDifficulty(nextDiff);
    const first = RAINBOW_LOGIC_PUZZLES[targetDiff][0];
    setStep(0);
    setScore(0);
    setCompleted(false);
    resetPuzzleState(first);
  };

  const evalResult = useMemo(
    () => evaluateRainbowBoard(current, slots),
    [current, slots]
  );

  const handleTapSlot = (idx: number) => {
    if (solved || current.lockedSlots[idx]) return;
    playGentleTone(600, 90);
    const next = [...slots];
    next[idx] = next[idx] === selectedGem ? null : selectedGem;
    setSlots(next);

    const check = evaluateRainbowBoard(current, next);
    if (check.isComplete) {
      playGentleTone(820, 200);
      setSolved(true);
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (step + 1 >= puzzles.length) {
      setCompleted(true);
      onFinish(score, puzzles.length);
    } else {
      const nextStep = step + 1;
      setStep(nextStep);
      resetPuzzleState(puzzles[nextStep]);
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
      extraControls={<DifficultySwitcher language={language} difficulty={difficulty} onChange={(d) => resetGame(d)} />}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Live Rainbow Clues Checklist */}
        <div className="lg:col-span-5 rounded-3xl bg-[#FDF2F8] border-2 border-pink-200 p-4 sm:p-5 space-y-3">
          <p className="font-display text-base font-extrabold text-pink-950">
            🌈 {tText(current.title, language)}
          </p>
          <p className="text-xs font-extrabold uppercase tracking-wide text-pink-800">
            {tText(UI.cluesHeading, language)} ({evalResult.passedIds.length}/{current.clues.length})
          </p>
          <ul className="space-y-2">
            {current.clues.map((clue) => {
              const passed = evalResult.passedIds.includes(clue.id);
              return (
                <li
                  key={clue.id}
                  className={`rounded-2xl border px-3.5 py-2.5 text-sm font-bold flex items-start gap-2 transition-colors ${
                    passed
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-white border-pink-200 text-slate-800'
                  }`}
                >
                  <CheckCircle2
                    className={`w-4 h-4 mt-0.5 shrink-0 ${passed ? 'text-emerald-600' : 'text-slate-300'}`}
                    aria-hidden="true"
                  />
                  <span>{tText(clue.text, language)}</span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: Puzzle Slots + Gem Palette */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-3xl bg-white border-2 border-slate-200 p-5">
            <div
              className="grid gap-3 max-w-sm mx-auto"
              style={{ gridTemplateColumns: `repeat(${current.gridCols}, minmax(0, 1fr))` }}
            >
              {slots.map((gemId, idx) => {
                const locked = Boolean(current.lockedSlots[idx]);
                const gem = gemId ? RAINBOW_GEMS[gemId] : null;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={locked || solved}
                    onClick={() => handleTapSlot(idx)}
                    aria-label={`Slot ${idx + 1}${gem ? ` ${gem.label.en}` : ' empty'}${locked ? ' locked' : ''}`}
                    className={`aspect-square min-h-[72px] rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition-all ${
                      locked
                        ? 'border-slate-300 bg-slate-50 cursor-default'
                        : gem
                        ? 'border-slate-900 bg-white shadow-xs hover:scale-105'
                        : 'border-dashed border-pink-300 bg-pink-50/40 hover:border-[#D94A2B]'
                    }`}
                  >
                    {gem ? (
                      <>
                        <span
                          className="w-10 h-10 rounded-full border-2 border-black/15 shadow-xs"
                          style={{ backgroundColor: gem.hex }}
                          aria-hidden="true"
                        />
                        <span className="text-[11px] font-extrabold text-slate-700">
                          {locked ? `🔒 ${idx + 1}` : `${idx + 1}`}
                        </span>
                      </>
                    ) : (
                      <span className="font-display text-lg font-extrabold text-pink-400">
                        {idx + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {solved ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 text-center space-y-3">
              <p className="font-display text-lg font-extrabold text-emerald-900">
                🌈 {tText(UI.greatJob, language)}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-extrabold text-sm"
              >
                {step + 1 >= puzzles.length ? tText(UI.finishStars, language) : tText(UI.nextRound, language)}
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              <p className="text-xs font-bold text-slate-600 text-center">
                {tText(UI.pickGemFirst, language)}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {current.palette.map((gid) => {
                  const gem = RAINBOW_GEMS[gid];
                  const active = selectedGem === gid;
                  return (
                    <button
                      key={gid}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedGem(gid)}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 text-sm font-extrabold min-h-[48px] transition-all ${
                        active
                          ? 'bg-slate-900 text-white border-slate-900 scale-105'
                          : 'bg-white text-slate-800 border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <span
                        className="w-5 h-5 rounded-full border border-black/20"
                        style={{ backgroundColor: gem.hex }}
                        aria-hidden="true"
                      />
                      <span>{tText(gem.label, language)}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setSlots(buildInitialRainbowSlots(current.slotCount, current.lockedSlots))}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-sm font-bold text-slate-700 min-h-[48px]"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>{tText(UI.clear, language)}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </GameArena>
  );
}

// =========================================================================
// UNIFIED BATCH 3 ROUTER (GAMES 98–107)
// =========================================================================
export function Batch3GameRouter({
  gameId,
  ...props
}: Batch3GameProps & { gameId: Batch3GameId }) {
  switch (gameId) {
    case 'b3-animal-rescue-mission':
      return <AnimalRescueMissionGame {...props} />;
    case 'b3-space-rocket-numbers':
      return <SpaceRocketNumbersGame {...props} />;
    case 'b3-treasure-island-maths':
      return <TreasureIslandMathsGame {...props} />;
    case 'b3-jungle-spelling-adventure':
      return <JungleSpellingAdventureGame {...props} />;
    case 'b3-musical-memory-challenge':
      return <MusicalMemoryChallengeGame {...props} />;
    case 'b3-fruit-sorting-challenge':
      return <FruitSortingChallengeGame {...props} />;
    case 'b3-little-chef-measurement':
      return <LittleChefMeasurementGame {...props} />;
    case 'b3-traffic-rules-adventure':
      return <TrafficRulesAdventureGame {...props} />;
    case 'b3-world-map-explorer':
      return <WorldMapExplorerGame {...props} />;
    case 'b3-rainbow-logic-master':
      return <RainbowLogicMasterGame {...props} />;
  }
}
