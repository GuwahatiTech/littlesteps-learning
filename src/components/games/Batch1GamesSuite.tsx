import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eraser,
  Eye,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Undo2,
  Volume2,
} from 'lucide-react';
import {
  Batch1GameId,
  GameDifficulty,
  Language,
  LocalizedText,
  tText,
} from '../../types/learning';
import {
  BATCH1_GAMES_CATALOG,
  buildShuffledTileTray,
  checkIndicWordBuilt,
  COIN_CHALLENGES,
  evaluateCoinSum,
  evaluatePixelMosaic,
  FIREFLY_CONFIG,
  FOOD_CHAIN_ROUNDS,
  GARDEN_ARRAY_ROUNDS,
  generateFireflyTargets,
  INDIC_WORD_BANKS,
  IndicWordGameId,
  isQuiltTileEqual,
  PIXEL_MOSAIC_PUZZLES,
  PIXEL_PALETTE,
  QUILT_MATRIX_ROUNDS,
  QuiltColor,
  QuiltTile,
  VOWEL_TRAIN_ROUNDS,
} from '../../data/batch1GamesBank';
import { GameArena } from './GameArena';
import { playGentleTone, speakText } from '../../utils/speechAndAudio';

interface Batch1GameProps {
  gameId: Batch1GameId;
  language: Language;
  bestScore?: number;
  onBack: () => void;
  onFinish: (score: number, total: number) => void;
}

const META_BY_ID = new Map(BATCH1_GAMES_CATALOG.map((item) => [item.id, item]));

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
  tryAgain: L('Almost! Let us try again.', 'लगभग सही! एक बार फिर कोशिश करें।', 'প্ৰায় হ’ল! আকৌ এবাৰ চেষ্টা কৰক।', 'প্রায় হয়ে গিয়েছিল! আরেকবার চেষ্টা করো।'),
  listen: L('Listen', 'सुनें', 'শুনক', 'শোনো'),
  clear: L('Clear', 'साफ़ करें', 'মচি দিয়ক', 'মুছে ফেলো'),
  undo: L('Undo', 'वापस लें', 'উভতাই আনক', 'আগের ধাপ'),
  hint: L('Show Hint', 'संकेत देखें', 'ইংগিত চাওক', 'হিন্ট দেখো'),
  nextRound: L('Next →', 'अगला →', 'পৰৱৰ্তী →', 'পরেরটা →'),
  finishStars: L('See My Stars ⭐', 'मेरे तारे देखें ⭐', 'মোৰ তৰা চাওক ⭐', 'আমার তারা দেখো ⭐'),
  targetPrice: L('Price Tag', 'कीमत', 'মূল্য', 'দাম'),
  inPiggyBank: L('In Piggy Bank', 'गुल्लक में', 'পিগি বেংকত', 'পিগি ব্যাংকে'),
  tooMuchCoins: L('A little too much! Tap Undo to take a coin back.', 'थोड़ा ज़्यादा हो गया! वापस लें पर टैप करें।', 'অলপ বেছি হ’ল! উভতাই আনকত টিপক।', 'একটু বেশি হয়ে গেছে! আগের ধাপে ট্যাপ করে কয়েন ফেরত নাও।'),
  tapCoinsHint: L('Tap coins to drop them in:', 'सिक्के डालने के लिए टैप करें:', 'মুদ্ৰা পেলাবলৈ টেপ কৰক:', 'কয়েন ফেলতে ট্যাপ করো:'),
  tapRowHint: L('Tap any row to skip-count!', 'गिनने के लिए किसी भी पंक्ति पर टैप करें!', 'গণিবলৈ যিকোনো শাৰীত টেপ কৰক!', 'গোনার জন্য যেকোনো সারিতে ট্যাপ করো!'),
  rowsOf: L('rows of', 'पंक्तियाँ ×', 'শাৰী ×', 'সারি ×'),
  watchFireflies: L('Watch the glowing fireflies...', 'चमकते जुगनुओं को ध्यान से देखें...', 'জ্বলি থকা জোনাকী পৰুৱাবোৰ মনত ৰাখক...', 'জ্বলে থাকা জোনাকিগুলো মন দিয়ে দেখো...'),
  findFireflies: L('Now tap every leaf where a firefly lit up!', 'अब उन सभी पत्तियों पर टैप करें जहाँ जुगनू थे!', 'এতিয়া জোনাকী জ্বলা পাতবোৰত টেপ কৰক!', 'এবার যে পাতাগুলোতে জোনাকি ছিল তাতে ট্যাপ করো!'),
  peekAgain: L('Peek Again', 'फिर से देखें', 'আকৌ চাওক', 'আবার দেখো'),
  firefliesFound: L('Found', 'मिले', 'পোৱা গ’ল', 'পাওয়া গেছে'),
  wrongLeaf: L('Not that leaf! Try another green leaf.', 'वह पत्ती नहीं थी! दूसरी पत्ती आज़माएँ।', 'সেই পাতটো নহয়! আন এটা পাতত টেপ কৰক।', 'ওটা নয়! অন্য আরেকটা পাতায় ট্যাপ করো।'),
  tapTilesOrder: L('Tap letter tiles in order to spell:', 'शब्द बनाने के लिए सही क्रम में अक्षर टैप करें:', 'শব্দটো গঢ়িবলৈ সঠিক ক্ৰমত আখৰ টেপ কৰক:', 'শব্দটি বানাতে সঠিক ক্রমে অক্ষরগুলোতে ট্যাপ করো:'),
  tapFoodOrder: L('Tap nature cards in order from start to finish:', 'शुरुआत से अंत तक सही क्रम में कार्ड टैप करें:', 'আৰম্ভণিৰ পৰা শেষলৈ সঠিক ক্ৰমত কাৰ্ড টেপ কৰক:', 'শুরু থেকে শেষ পর্যন্ত সঠিক ক্রমে কার্ডে ট্যাপ করো:'),
  foodChainWrong: L('Hmm, check who starts the energy chain! Tap a slot to remove or Clear.', 'सोचें कि ऊर्जा कहाँ से शुरू होती है! साफ़ करें दबाकर फिर चुनें।', 'শক্তি ক’ৰ পৰা আৰম্ভ হয় ভাবক! আকৌ সজাই চাওক।', 'ভাবো তো শক্তি কোথা থেকে শুরু হয়! মুছে আবার সাজিয়ে দেখো।'),
  targetPicture: L('Copy This Picture', 'इस चित्र की नकल करें', 'এই ছবিখনৰ দৰে আঁকক', 'এই ছবিটির মতো আঁকো'),
  yourCanvas: L('Your Pixel Canvas', 'आपका पिक्सेल कैनवास', 'আপোনাৰ পিক্সেল কেনভাছ', 'তোমার পিক্সেল ক্যানভাস'),
  eraser: L('Eraser', 'रबड़', 'ৰবৰ', 'ইরেজার'),
  matchedTiles: L('Tiles Matched', 'मिले हुए खाने', 'মিলা ঘৰ', 'মেলানো ঘর'),
  extraTilesWarning: L('Some extra squares are coloured — use the Eraser to clean them!', 'कुछ अतिरिक्त खाने रंग गए हैं — रबड़ से साफ़ करें!', 'কিছুমান অতিৰিক্ত ঘৰ ৰঙীন হ’ল — ৰবৰেৰে মচক!', 'কিছু বাড়তি ঘর রঙিন হয়েছে — ইরেজার দিয়ে মুছে ফেলো!'),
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

// =========================================================================
// CUSTOM PASTEL CARTOON SVG ILLUSTRATIONS
// =========================================================================
function PiggyBankSvg({ totalRupees, happy }: { totalRupees: number; happy: boolean }) {
  return (
    <svg
      viewBox="0 0 220 155"
      className="w-48 sm:w-56 h-auto mx-auto select-none"
      role="img"
      aria-label={`Piggy bank holding ${totalRupees} rupees`}
    >
      {/* Ground shadow */}
      <ellipse cx="110" cy="142" rx="72" ry="9" fill="#FDE68A" opacity="0.6" />
      {/* Tail */}
      <path
        d="M35 84 C20 76, 18 62, 30 60 C38 59, 40 69, 32 72"
        fill="none"
        stroke="#F472B6"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Legs */}
      <rect x="64" y="114" width="18" height="24" rx="8" fill="#F472B6" />
      <rect x="132" y="114" width="18" height="24" rx="8" fill="#F472B6" />
      {/* Ears */}
      <path d="M138 38 L156 18 L164 44 Z" fill="#F9A8D4" stroke="#F472B6" strokeWidth="3" strokeLinejoin="round" />
      <path d="M120 34 L132 16 L142 38 Z" fill="#FBCFE8" stroke="#F472B6" strokeWidth="3" strokeLinejoin="round" />
      {/* Piggy body */}
      <ellipse cx="110" cy="84" rx="72" ry="48" fill="#FBCFE8" stroke="#F472B6" strokeWidth="4" />
      {/* Coin slot on top */}
      <rect x="88" y="42" width="38" height="7" rx="3.5" fill="#9D174D" />
      {/* Dropping golden coin sparkle */}
      <circle cx="107" cy="24" r="13" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
      <text x="107" y="29" textAnchor="middle" fontSize="13" fontWeight="800" fill="#713F12">
        ₹
      </text>
      {/* Snout */}
      <ellipse cx="182" cy="86" rx="18" ry="15" fill="#F9A8D4" stroke="#F472B6" strokeWidth="3.5" />
      <ellipse cx="177" cy="85" rx="3" ry="4.5" fill="#9D174D" />
      <ellipse cx="187" cy="85" rx="3" ry="4.5" fill="#9D174D" />
      {/* Eye */}
      <circle cx="152" cy="70" r="6" fill="#1E293B" />
      <circle cx="154" cy="68" r="2" fill="#FFFFFF" />
      {/* Rosy cheek */}
      <ellipse cx="148" cy="86" rx="8" ry="5" fill="#FB7185" opacity="0.45" />
      {/* Smile */}
      {happy ? (
        <path d="M148 96 Q158 106 168 96" fill="none" stroke="#9D174D" strokeWidth="3.5" strokeLinecap="round" />
      ) : (
        <path d="M150 96 Q158 101 166 96" fill="none" stroke="#9D174D" strokeWidth="3" strokeLinecap="round" />
      )}
      {/* Belly Rupee Counter */}
      <rect x="64" y="69" width="66" height="32" rx="14" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2.5" />
      <text x="97" y="91" textAnchor="middle" fontSize="18" fontWeight="800" fill="#0F172A">
        ₹{totalRupees}
      </text>
    </svg>
  );
}

function VowelTrainSvg({
  before,
  filledVowel,
  after,
  isSolved,
}: {
  before: string;
  filledVowel: string | null;
  after: string;
  isSolved: boolean;
}) {
  return (
    <svg
      viewBox="0 0 420 140"
      className="w-full max-w-md h-auto mx-auto select-none"
      role="img"
      aria-label={`Word train ${before} ${filledVowel ?? 'blank'} ${after}`}
    >
      {/* Track */}
      <line x1="12" y1="126" x2="408" y2="126" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
      {/* Steam puffs */}
      <circle cx="62" cy="22" r="10" fill="#E0F2FE" />
      <circle cx="82" cy="15" r="13" fill="#E0F2FE" />
      <circle cx="105" cy="18" r="9" fill="#BAE6FD" />

      {/* Engine front */}
      <rect x="26" y="48" width="94" height="62" rx="14" fill="#38BDF8" stroke="#0284C7" strokeWidth="3.5" />
      <rect x="44" y="28" width="22" height="22" rx="5" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
      <rect x="82" y="34" width="38" height="30" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
      {/* Engine letter */}
      <text x="73" y="93" textAnchor="middle" fontSize="28" fontWeight="900" fill="#FFFFFF">
        {before}
      </text>

      {/* Connector 1 */}
      <rect x="120" y="88" width="22" height="8" rx="4" fill="#64748B" />

      {/* Center Vowel Car */}
      <rect
        x="142"
        y="42"
        width="120"
        height="68"
        rx="16"
        fill={isSolved ? '#DCFCE7' : '#FEF3C7'}
        stroke={isSolved ? '#16A34A' : '#D97706'}
        strokeWidth="4"
        strokeDasharray={isSolved ? undefined : '8 5'}
      />
      <text
        x="202"
        y="88"
        textAnchor="middle"
        fontSize="34"
        fontWeight="900"
        fill={isSolved ? '#15803D' : '#B45309'}
      >
        {filledVowel ?? '?'}
      </text>

      {/* Connector 2 */}
      <rect x="262" y="88" width="22" height="8" rx="4" fill="#64748B" />

      {/* Rear Car */}
      <rect x="284" y="48" width="108" height="62" rx="14" fill="#A78BFA" stroke="#7C3AED" strokeWidth="3.5" />
      <text x="338" y="90" textAnchor="middle" fontSize="28" fontWeight="900" fill="#FFFFFF">
        {after || '✨'}
      </text>

      {/* Wheels */}
      {[54, 96, 172, 232, 314, 362].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="116" r="12" fill="#334155" stroke="#0F172A" strokeWidth="2.5" />
          <circle cx={cx} cy="116" r="4.5" fill="#FDE047" />
        </g>
      ))}
    </svg>
  );
}

const QUILT_FILL: Record<QuiltColor, { fill: string; stroke: string; bg: string }> = {
  coral: { fill: '#FB7185', stroke: '#BE123C', bg: '#FFF1F2' },
  sky: { fill: '#38BDF8', stroke: '#0369A1', bg: '#F0F9FF' },
  emerald: { fill: '#34D399', stroke: '#047857', bg: '#ECFDF5' },
  amber: { fill: '#FBBF24', stroke: '#B45309', bg: '#FFFBEB' },
  violet: { fill: '#A78BFA', stroke: '#6D28D9', bg: '#F5F3FF' },
};

function QuiltTileSvg({ tile, size = 64 }: { tile: QuiltTile; size?: number }) {
  const palette = QUILT_FILL[tile.color];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      className="mx-auto block"
      aria-label={`${tile.color} ${tile.shape}${tile.innerDot ? ' with centre dot' : ''}`}
    >
      <rect x="3" y="3" width="74" height="74" rx="16" fill={palette.bg} stroke="#E2E8F0" strokeWidth="2" />
      {tile.shape === 'circle' && (
        <circle cx="40" cy="40" r="23" fill={palette.fill} stroke={palette.stroke} strokeWidth="3.5" />
      )}
      {tile.shape === 'square' && (
        <rect x="18" y="18" width="44" height="44" rx="8" fill={palette.fill} stroke={palette.stroke} strokeWidth="3.5" />
      )}
      {tile.shape === 'triangle' && (
        <polygon points="40,14 66,62 14,62" fill={palette.fill} stroke={palette.stroke} strokeWidth="3.5" strokeLinejoin="round" />
      )}
      {tile.shape === 'diamond' && (
        <polygon points="40,13 66,40 40,67 14,40" fill={palette.fill} stroke={palette.stroke} strokeWidth="3.5" strokeLinejoin="round" />
      )}
      {tile.shape === 'star' && (
        <polygon
          points="40,12 48,30 67,32 52,45 56,64 40,54 24,64 28,45 13,32 32,30"
          fill={palette.fill}
          stroke={palette.stroke}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      )}
      {tile.shape === 'heart' && (
        <path
          d="M40 63 C22 50, 14 39, 14 29 C14 20, 21 15, 29 15 C34 15, 38 18, 40 22 C42 18, 46 15, 51 15 C59 15, 66 20, 66 29 C66 39, 58 50, 40 63 Z"
          fill={palette.fill}
          stroke={palette.stroke}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      )}
      {tile.innerDot && (
        <circle cx="40" cy="41" r="7.5" fill="#FFFFFF" stroke={palette.stroke} strokeWidth="2.5" />
      )}
    </svg>
  );
}

// =========================================================================
// GAME 1: PIGGY BANK RUPEE COUNTER
// =========================================================================
function CoinPiggyBankGame({ language, bestScore, onBack, onFinish }: Batch1GameProps) {
  const meta = META_BY_ID.get('b1-coin-piggy-bank')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = COIN_CHALLENGES[difficulty];
  const [step, setStep] = useState(0);
  const [coins, setCoins] = useState<number[]>([]);
  const [hadOvershoot, setHadOvershoot] = useState(false);
  const [score, setScore] = useState(0);
  const [solved, setSolved] = useState(false);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef<number | null>(null);

  const current = rounds[step];
  const evalState = evaluateCoinSum(coins, current?.targetRupees ?? 0);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setCoins([]);
    setHadOvershoot(false);
    setScore(0);
    setSolved(false);
    setCompleted(false);
  };

  const handleAddCoin = (val: number) => {
    if (solved || !current) return;
    const nextCoins = [...coins, val];
    const nextEval = evaluateCoinSum(nextCoins, current.targetRupees);
    setCoins(nextCoins);

    if (nextEval.status === 'exact') {
      playGentleTone(740, 170);
      const nextScore = hadOvershoot ? score : score + 1;
      setScore(nextScore);
      setSolved(true);
      timerRef.current = window.setTimeout(() => {
        if (step + 1 >= rounds.length) {
          setCompleted(true);
          onFinish(nextScore, rounds.length);
        } else {
          setStep((s) => s + 1);
          setCoins([]);
          setHadOvershoot(false);
          setSolved(false);
        }
      }, 950);
    } else if (nextEval.status === 'over') {
      playGentleTone(260, 140);
      setHadOvershoot(true);
    } else {
      playGentleTone(520 + val * 14, 90);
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
        <DifficultySwitcher
          language={language}
          difficulty={difficulty}
          onChange={(d) => resetGame(d)}
        />
      }
    >
      {current && (
        <div className="space-y-6">
          {/* Top Price & Piggy Stage */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center rounded-3xl bg-[#FFFDF7] border border-amber-200 p-5 sm:p-6">
            {/* Target Toy Card */}
            <div className="text-center rounded-2xl bg-white border border-amber-100 p-5 shadow-xs">
              <p className="text-xs font-extrabold uppercase tracking-wide text-amber-800">
                {tText(UI.targetPrice, language)}
              </p>
              <div className="text-6xl my-2" aria-hidden="true">
                {current.emoji}
              </div>
              <p className="font-display text-xl font-extrabold text-slate-900">
                {tText(current.itemName, language)}
              </p>
              <div className="mt-3 inline-flex items-center justify-center px-5 py-2 rounded-2xl bg-[#D94A2B] text-white font-display text-2xl font-extrabold tabular-nums">
                ₹{current.targetRupees}
              </div>
            </div>

            {/* Piggy Bank & Live Coins */}
            <div className="text-center">
              <PiggyBankSvg totalRupees={evalState.sum} happy={solved} />
              <p className="mt-1 text-sm font-bold text-slate-600 tabular-nums">
                {tText(UI.inPiggyBank, language)}: <span className="text-slate-900">₹{evalState.sum}</span> / ₹{current.targetRupees}
              </p>
              {/* Visual coin chips dropped */}
              <div className="mt-3 min-h-[38px] flex flex-wrap items-center justify-center gap-1.5">
                {coins.map((c, idx) => (
                  <span
                    key={`${c}-${idx}`}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-amber-100 border-2 border-amber-400 text-xs font-extrabold text-amber-950 tabular-nums"
                  >
                    ₹{c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Feedback Banner */}
          {solved && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-center font-bold text-emerald-900 flex items-center justify-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
              <span>{tText(UI.greatJob, language)} ₹{current.targetRupees}!</span>
            </div>
          )}
          {evalState.status === 'over' && (
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-3.5 text-center font-bold text-rose-900">
              {tText(UI.tooMuchCoins, language)}
            </div>
          )}

          {/* Coin Tray + Undo / Clear */}
          <div className="flex flex-col items-center gap-4">
            <p className="text-sm font-bold text-slate-700">{tText(UI.tapCoinsHint, language)}</p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {current.availableCoins.map((coinVal) => {
                const coinStyles: Record<number, string> = {
                  1: 'bg-sky-100 border-sky-400 text-sky-950 hover:bg-sky-200',
                  2: 'bg-emerald-100 border-emerald-400 text-emerald-950 hover:bg-emerald-200',
                  5: 'bg-amber-100 border-amber-400 text-amber-950 hover:bg-amber-200',
                  10: 'bg-violet-100 border-violet-400 text-violet-950 hover:bg-violet-200',
                };
                return (
                  <button
                    key={coinVal}
                    type="button"
                    disabled={solved}
                    onClick={() => handleAddCoin(coinVal)}
                    className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 font-display text-2xl sm:text-3xl font-extrabold shadow-sm transition-transform active:scale-95 tabular-nums ${
                      coinStyles[coinVal] ?? 'bg-amber-100 border-amber-400 text-amber-950'
                    }`}
                  >
                    +₹{coinVal}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={coins.length === 0 || solved}
                onClick={() => setCoins((prev) => prev.slice(0, -1))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-sm font-bold text-slate-800"
              >
                <Undo2 className="w-4 h-4" aria-hidden="true" />
                <span>{tText(UI.undo, language)}</span>
              </button>
              <button
                type="button"
                disabled={coins.length === 0 || solved}
                onClick={() => setCoins([])}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-sm font-bold text-slate-800"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{tText(UI.clear, language)}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 2: GARDEN ARRAY MULTIPLIER
// =========================================================================
function GardenArrayMultiplierGame({ language, bestScore, onBack, onFinish }: Batch1GameProps) {
  const meta = META_BY_ID.get('b1-times-array-garden')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = GARDEN_ARRAY_ROUNDS[difficulty];
  const [step, setStep] = useState(0);
  const [highlightedRows, setHighlightedRows] = useState<number[]>([]);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef<number | null>(null);

  const current = rounds[step];
  const answer = current ? current.rows * current.cols : 0;

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setHighlightedRows([]);
    setFirstTryClean(true);
    setScore(0);
    setFeedback(null);
    setCompleted(false);
  };

  const toggleRow = (rowIdx: number) => {
    playGentleTone(480 + rowIdx * 65, 110);
    setHighlightedRows((prev) =>
      prev.includes(rowIdx) ? prev.filter((r) => r !== rowIdx) : [...prev, rowIdx].sort((a, b) => a - b)
    );
  };

  const handleChoose = (opt: number) => {
    if (!current || feedback === 'correct') return;
    if (opt === answer) {
      playGentleTone(740, 170);
      const nextScore = firstTryClean ? score + 1 : score;
      setScore(nextScore);
      setFeedback('correct');
      setHighlightedRows(Array.from({ length: current.rows }, (_, i) => i));
      timerRef.current = window.setTimeout(() => {
        if (step + 1 >= rounds.length) {
          setCompleted(true);
          onFinish(nextScore, rounds.length);
        } else {
          setStep((s) => s + 1);
          setHighlightedRows([]);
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
        <DifficultySwitcher
          language={language}
          difficulty={difficulty}
          onChange={(d) => resetGame(d)}
        />
      }
    >
      {current && (
        <div className="space-y-6">
          {/* Equation Banner */}
          <div className="rounded-3xl bg-[#F0FDF4] border border-emerald-200 p-5 text-center">
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
              {current.rows} × {current.cols} = ?
            </p>
            <p className="mt-1 text-sm font-semibold text-emerald-900">
              {current.rows} {tText(UI.rowsOf, language)} {current.cols} {tText(current.itemPlural, language)} · {tText(UI.tapRowHint, language)}
            </p>

            {/* Interactive Garden Rows */}
            <div className="mt-4 space-y-2.5 max-w-xl mx-auto">
              {Array.from({ length: current.rows }, (_, rIdx) => {
                const isLit = highlightedRows.includes(rIdx);
                const litIndex = highlightedRows.indexOf(rIdx);
                const runningSum = litIndex >= 0 ? (litIndex + 1) * current.cols : null;
                return (
                  <button
                    key={rIdx}
                    type="button"
                    onClick={() => toggleRow(rIdx)}
                    aria-pressed={isLit}
                    className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl border-2 transition-all ${
                      isLit
                        ? 'bg-emerald-100 border-emerald-400 shadow-xs'
                        : 'bg-white border-emerald-200/80 hover:border-emerald-400'
                    }`}
                  >
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      {Array.from({ length: current.cols }, (_, cIdx) => (
                        <span key={cIdx} className="text-2xl sm:text-3xl" aria-hidden="true">
                          {current.emoji}
                        </span>
                      ))}
                    </div>
                    <span
                      className={`px-3 py-1 rounded-xl text-sm font-extrabold tabular-nums ${
                        isLit ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-800'
                      }`}
                    >
                      {runningSum !== null ? `${runningSum}` : `+${current.cols}`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {feedback === 'correct' && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-center font-bold text-emerald-900">
              {tText(UI.greatJob, language)} {current.rows} × {current.cols} = {answer}!
            </div>
          )}
          {feedback === 'wrong' && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-center font-bold text-amber-950">
              {tText(UI.tryAgain, language)}
            </div>
          )}

          {/* Answer Buttons */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto">
            {current.options.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={feedback === 'correct'}
                onClick={() => handleChoose(opt)}
                className="min-h-[64px] rounded-2xl bg-white border-2 border-slate-200 hover:border-[#D94A2B] hover:bg-amber-50 font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums transition-colors shadow-xs"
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
// GAME 3: MISSING VOWEL EXPRESS (English)
// =========================================================================
function VowelTrainBuilderGame({ language, bestScore, onBack, onFinish }: Batch1GameProps) {
  const meta = META_BY_ID.get('b1-vowel-train-builder')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = VOWEL_TRAIN_ROUNDS[difficulty];
  const [step, setStep] = useState(0);
  const [filled, setFilled] = useState<string | null>(null);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef<number | null>(null);

  const current = rounds[step];

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setFilled(null);
    setFirstTryClean(true);
    setScore(0);
    setFeedback(null);
    setCompleted(false);
  };

  const handlePickVowel = (opt: string) => {
    if (!current || feedback === 'correct') return;
    if (opt === current.missing) {
      setFilled(opt);
      setFeedback('correct');
      playGentleTone(720, 160);
      speakText(current.fullWord.toLowerCase(), 'en');
      const nextScore = firstTryClean ? score + 1 : score;
      setScore(nextScore);
      timerRef.current = window.setTimeout(() => {
        if (step + 1 >= rounds.length) {
          setCompleted(true);
          onFinish(nextScore, rounds.length);
        } else {
          setStep((s) => s + 1);
          setFilled(null);
          setFirstTryClean(true);
          setFeedback(null);
        }
      }, 1050);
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
        <DifficultySwitcher
          language={language}
          difficulty={difficulty}
          onChange={(d) => resetGame(d)}
        />
      }
    >
      {current && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-[#F0F9FF] border border-sky-200 p-5 sm:p-6 text-center">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <div className="w-20 h-20 rounded-2xl bg-white border border-sky-200 flex items-center justify-center text-5xl shadow-xs">
                {current.emoji}
              </div>
              <div className="text-center sm:text-left">
                <p className="text-base font-bold text-slate-800">
                  {tText(current.meaningHint, language)}
                </p>
                <button
                  type="button"
                  onClick={() => speakText(current.fullWord.toLowerCase(), 'en')}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>{tText(UI.listen, language)}</span>
                </button>
              </div>
            </div>

            <VowelTrainSvg
              before={current.before}
              filledVowel={filled}
              after={current.after}
              isSolved={feedback === 'correct'}
            />
          </div>

          {feedback === 'correct' && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-center font-bold text-emerald-900">
              {tText(UI.greatJob, language)} {current.fullWord}!
            </div>
          )}
          {feedback === 'wrong' && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-center font-bold text-amber-950">
              {tText(UI.tryAgain, language)}
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-xl mx-auto">
            {current.options.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={feedback === 'correct'}
                onClick={() => handlePickVowel(opt)}
                className="min-h-[68px] rounded-2xl bg-white border-2 border-sky-200 hover:border-[#D94A2B] hover:bg-amber-50 font-display text-3xl font-extrabold text-slate-900 shadow-xs transition-transform active:scale-95"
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
// GAMES 4, 5, 6: INDIC WORD TILE BUILDERS (Hindi, Assamese, Bengali)
// =========================================================================
function IndicWordTileBuilderGame({
  gameId,
  language,
  bestScore,
  onBack,
  onFinish,
}: Batch1GameProps & { gameId: IndicWordGameId }) {
  const meta = META_BY_ID.get(gameId)!;
  const bank = INDIC_WORD_BANKS[gameId];
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = bank.rounds[difficulty];
  const [step, setStep] = useState(0);
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef<number | null>(null);

  const current = rounds[step];
  const tray = useMemo(
    () => (current ? buildShuffledTileTray(current, step) : []),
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
    setSelectedKeys([]);
    setFirstTryClean(true);
    setScore(0);
    setFeedback(null);
    setCompleted(false);
  };

  const handleTapTile = (tileKey: string) => {
    if (!current || feedback === 'correct') return;
    if (selectedKeys.includes(tileKey) || selectedKeys.length >= current.tiles.length) return;

    playGentleTone(560, 90);
    const nextKeys = [...selectedKeys, tileKey];
    setSelectedKeys(nextKeys);
    setFeedback(null);

    if (nextKeys.length === current.tiles.length) {
      const builtGlyphs = nextKeys.map((k) => tray.find((t) => t.key === k)?.glyph ?? '');
      if (checkIndicWordBuilt(builtGlyphs, current.word)) {
        playGentleTone(760, 170);
        speakText(current.word, bank.speechLang);
        const nextScore = firstTryClean ? score + 1 : score;
        setScore(nextScore);
        setFeedback('correct');
        timerRef.current = window.setTimeout(() => {
          if (step + 1 >= rounds.length) {
            setCompleted(true);
            onFinish(nextScore, rounds.length);
          } else {
            setStep((s) => s + 1);
            setSelectedKeys([]);
            setFirstTryClean(true);
            setFeedback(null);
          }
        }, 1100);
      } else {
        playGentleTone(260, 140);
        setFirstTryClean(false);
        setFeedback('wrong');
      }
    }
  };

  const removeSlotAt = (idx: number) => {
    if (feedback === 'correct') return;
    setSelectedKeys((prev) => prev.filter((_, i) => i !== idx));
    setFeedback(null);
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
        <DifficultySwitcher
          language={language}
          difficulty={difficulty}
          onChange={(d) => resetGame(d)}
        />
      }
    >
      {current && (
        <div className="space-y-6">
          {/* Clue & Audio Stage */}
          <div className="rounded-3xl bg-[#FFFDF5] border border-amber-200 p-6 text-center">
            <div className="text-7xl mb-2" aria-hidden="true">
              {current.emoji}
            </div>
            <p className="font-display text-xl font-extrabold text-slate-900">
              {feedback === 'correct'
                ? current.word
                : language === bank.speechLang
                ? current.meaning.en
                : tText(current.meaning, language)}
            </p>
            <button
              type="button"
              onClick={() => speakText(current.word, bank.speechLang)}
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-sm font-bold"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>{tText(UI.listen, language)}</span>
            </button>

            {/* Word Slots */}
            <div className="mt-6 flex items-center justify-center gap-3 flex-wrap">
              {current.tiles.map((_, idx) => {
                const key = selectedKeys[idx];
                const glyph = key ? tray.find((t) => t.key === key)?.glyph : null;
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={!glyph || feedback === 'correct'}
                    onClick={() => removeSlotAt(idx)}
                    className={`min-w-[76px] h-[76px] px-4 rounded-2xl border-3 font-display text-4xl font-extrabold transition-all ${
                      feedback === 'correct'
                        ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                        : glyph
                        ? 'bg-white border-amber-400 text-slate-900 shadow-xs hover:bg-rose-50'
                        : 'bg-amber-50/70 border-dashed border-amber-300 text-amber-400'
                    }`}
                  >
                    {glyph ?? '?'}
                  </button>
                );
              })}
            </div>
          </div>

          {feedback === 'correct' && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-center font-bold text-emerald-900 text-lg">
              {tText(UI.greatJob, language)} {current.word}!
            </div>
          )}
          {feedback === 'wrong' && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-center font-bold text-amber-950">
              {tText(UI.tryAgain, language)}
            </div>
          )}

          {/* Tile Tray */}
          <div className="text-center space-y-4">
            <p className="text-sm font-bold text-slate-700">{tText(UI.tapTilesOrder, language)}</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {tray.map((tile) => {
                const used = selectedKeys.includes(tile.key);
                return (
                  <button
                    key={tile.key}
                    type="button"
                    disabled={used || feedback === 'correct'}
                    onClick={() => handleTapTile(tile.key)}
                    className={`min-w-[74px] h-[74px] px-4 rounded-2xl border-2 font-display text-3xl sm:text-4xl font-extrabold transition-all ${
                      used
                        ? 'bg-slate-100 border-slate-200 text-slate-300 scale-95'
                        : 'bg-white border-violet-200 text-slate-900 hover:border-[#D94A2B] hover:bg-amber-50 shadow-xs active:scale-95'
                    }`}
                  >
                    {tile.glyph}
                  </button>
                );
              })}
            </div>
            <div>
              <button
                type="button"
                disabled={selectedKeys.length === 0 || feedback === 'correct'}
                onClick={() => {
                  setSelectedKeys([]);
                  setFeedback(null);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-sm font-bold text-slate-700"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{tText(UI.clear, language)}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 7: FIREFLY GARDEN MEMORY GRID
// =========================================================================
function FireflyMemoryGridGame({ language, bestScore, onBack, onFinish }: Batch1GameProps) {
  const meta = META_BY_ID.get('b1-firefly-memory-grid')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const cfg = FIREFLY_CONFIG[difficulty];
  const [roundIdx, setRoundIdx] = useState(0);
  const [seedBase, setSeedBase] = useState(11);
  const [phase, setPhase] = useState<'preview' | 'recall' | 'roundWon'>('preview');
  const [foundCells, setFoundCells] = useState<number[]>([]);
  const [wrongCell, setWrongCell] = useState<number | null>(null);
  const [cleanRound, setCleanRound] = useState(true);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  const targets = useMemo(
    () => generateFireflyTargets(cfg.gridSize, cfg.fireflyCount, seedBase + roundIdx * 37),
    [cfg.gridSize, cfg.fireflyCount, seedBase, roundIdx]
  );

  useEffect(() => {
    if (completed || phase !== 'preview') return;
    const t = window.setTimeout(() => {
      setPhase('recall');
    }, cfg.previewMs);
    return () => window.clearTimeout(t);
  }, [phase, cfg.previewMs, completed, roundIdx, difficulty, seedBase]);

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (nextDiff) setDifficulty(nextDiff);
    setRoundIdx(0);
    setSeedBase((s) => s + 13);
    setPhase('preview');
    setFoundCells([]);
    setWrongCell(null);
    setCleanRound(true);
    setScore(0);
    setCompleted(false);
  };

  const handlePeek = () => {
    if (phase !== 'recall') return;
    setCleanRound(false);
    setWrongCell(null);
    setPhase('preview');
  };

  const handleTapCell = (cellIdx: number) => {
    if (phase !== 'recall' || foundCells.includes(cellIdx)) return;

    if (targets.includes(cellIdx)) {
      playGentleTone(660 + foundCells.length * 60, 120);
      const nextFound = [...foundCells, cellIdx];
      setFoundCells(nextFound);
      setWrongCell(null);

      if (nextFound.length === targets.length) {
        const nextScore = cleanRound ? score + 1 : score;
        setScore(nextScore);
        setPhase('roundWon');
        window.setTimeout(() => {
          if (roundIdx + 1 >= cfg.rounds) {
            setCompleted(true);
            onFinish(nextScore, cfg.rounds);
          } else {
            setRoundIdx((r) => r + 1);
            setFoundCells([]);
            setWrongCell(null);
            setCleanRound(true);
            setPhase('preview');
          }
        }, 900);
      }
    } else {
      playGentleTone(260, 130);
      setCleanRound(false);
      setWrongCell(cellIdx);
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
      total={cfg.rounds}
      currentStep={roundIdx}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => resetGame()}
      extraControls={
        <DifficultySwitcher
          language={language}
          difficulty={difficulty}
          onChange={(d) => resetGame(d)}
        />
      }
    >
      <div className="space-y-5 text-center">
        {/* Status Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-indigo-50 border border-indigo-200 px-4 py-3">
          <p className="text-sm sm:text-base font-extrabold text-indigo-950 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-500" aria-hidden="true" />
            <span>
              {phase === 'preview'
                ? tText(UI.watchFireflies, language)
                : phase === 'roundWon'
                ? tText(UI.greatJob, language)
                : tText(UI.findFireflies, language)}
            </span>
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold text-indigo-800 bg-white px-3 py-1.5 rounded-xl border border-indigo-200 tabular-nums">
              {tText(UI.firefliesFound, language)}: {foundCells.length} / {targets.length}
            </span>
            {phase === 'recall' && (
              <button
                type="button"
                onClick={handlePeek}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 border border-indigo-200 text-xs font-extrabold text-indigo-900"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{tText(UI.peekAgain, language)}</span>
              </button>
            )}
          </div>
        </div>

        {/* Meadow Grid */}
        <div
          className="grid gap-3 max-w-sm mx-auto p-4 rounded-3xl bg-[#1E1B4B] border-4 border-indigo-300 shadow-sm"
          style={{ gridTemplateColumns: `repeat(${cfg.gridSize}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: cfg.gridSize * cfg.gridSize }, (_, idx) => {
            const isTarget = targets.includes(idx);
            const isFound = foundCells.includes(idx);
            const showFirefly = (phase === 'preview' && isTarget) || isFound || (phase === 'roundWon' && isTarget);
            const isWrong = wrongCell === idx;
            return (
              <button
                key={idx}
                type="button"
                disabled={phase !== 'recall'}
                onClick={() => handleTapCell(idx)}
                aria-label={`Garden leaf ${idx + 1}`}
                className={`aspect-square rounded-2xl border-2 flex items-center justify-center text-3xl sm:text-4xl transition-all ${
                  showFirefly
                    ? 'bg-amber-200 border-amber-400 scale-100 shadow-sm'
                    : isWrong
                    ? 'bg-rose-200 border-rose-400'
                    : 'bg-emerald-800/80 border-emerald-500/60 hover:bg-emerald-700 active:scale-95'
                }`}
              >
                {showFirefly ? '✨' : '🌿'}
              </button>
            );
          })}
        </div>

        {wrongCell !== null && (
          <p className="text-sm font-bold text-rose-700">{tText(UI.wrongLeaf, language)}</p>
        )}
      </div>
    </GameArena>
  );
}

// =========================================================================
// GAME 8: PATTERN QUILT DETECTIVE
// =========================================================================
function PatternQuiltMatrixGame({ language, bestScore, onBack, onFinish }: Batch1GameProps) {
  const meta = META_BY_ID.get('b1-pattern-quilt-matrix')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = QUILT_MATRIX_ROUNDS[difficulty];
  const [step, setStep] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [solvedTile, setSolvedTile] = useState<QuiltTile | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef<number | null>(null);

  const current = rounds[step];

  const displayOptions = useMemo(() => {
    if (!current) return [];
    const copy = [...current.options];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 5 + step * 3 + current.id.charCodeAt(current.id.length - 1)) % (i + 1);
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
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
    setShowHint(false);
    setFirstTryClean(true);
    setScore(0);
    setSolvedTile(null);
    setFeedback(null);
    setCompleted(false);
  };

  const handleChoose = (opt: QuiltTile) => {
    if (!current || feedback === 'correct') return;
    if (isQuiltTileEqual(opt, current.answer)) {
      playGentleTone(740, 170);
      setSolvedTile(opt);
      setFeedback('correct');
      const nextScore = firstTryClean ? score + 1 : score;
      setScore(nextScore);
      timerRef.current = window.setTimeout(() => {
        if (step + 1 >= rounds.length) {
          setCompleted(true);
          onFinish(nextScore, rounds.length);
        } else {
          setStep((s) => s + 1);
          setShowHint(false);
          setFirstTryClean(true);
          setSolvedTile(null);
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
        <DifficultySwitcher
          language={language}
          difficulty={difficulty}
          onChange={(d) => resetGame(d)}
        />
      }
    >
      {current && (
        <div className="space-y-6">
          {/* Quilt Board */}
          <div className="flex flex-col items-center">
            <div
              className="grid gap-3 p-4 rounded-3xl bg-[#FFFBEB] border-2 border-amber-200 shadow-xs"
              style={{ gridTemplateColumns: `repeat(${current.gridSize}, minmax(0, 1fr))` }}
            >
              {current.cells.map((cell, idx) => (
                <div
                  key={idx}
                  className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center ${
                    cell === null
                      ? solvedTile
                        ? 'bg-emerald-50 border-3 border-emerald-400'
                        : 'bg-amber-100/80 border-3 border-dashed border-amber-500'
                      : 'bg-white border border-slate-200'
                  }`}
                >
                  {cell ? (
                    <QuiltTileSvg tile={cell} size={72} />
                  ) : solvedTile ? (
                    <QuiltTileSvg tile={solvedTile} size={72} />
                  ) : (
                    <span className="font-display text-4xl font-extrabold text-amber-700">?</span>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs font-extrabold text-amber-950"
            >
              <Lightbulb className="w-4 h-4 text-amber-600" aria-hidden="true" />
              <span>{tText(UI.hint, language)}</span>
            </button>

            {showHint && (
              <p className="mt-2 max-w-lg text-center text-sm font-semibold text-amber-950 bg-amber-50 border border-amber-200 rounded-2xl px-4 py-2.5">
                {tText(current.ruleHint, language)}
              </p>
            )}
          </div>

          {feedback === 'correct' && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-center font-bold text-emerald-900">
              {tText(UI.greatJob, language)}
            </div>
          )}
          {feedback === 'wrong' && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-center font-bold text-amber-950">
              {tText(UI.tryAgain, language)}
            </div>
          )}

          {/* 4 Patch Choices */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-xl mx-auto">
            {displayOptions.map((opt, idx) => (
              <button
                key={`${opt.shape}-${opt.color}-${idx}`}
                type="button"
                disabled={feedback === 'correct'}
                onClick={() => handleChoose(opt)}
                className="p-3 rounded-2xl bg-white border-2 border-slate-200 hover:border-[#D94A2B] hover:bg-amber-50 transition-all shadow-xs active:scale-95 flex items-center justify-center"
              >
                <QuiltTileSvg tile={opt} size={74} />
              </button>
            ))}
          </div>
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 9: NATURE FOOD CHAIN BUILDER
// =========================================================================
function FoodChainBuilderGame({ language, bestScore, onBack, onFinish }: Batch1GameProps) {
  const meta = META_BY_ID.get('b1-food-chain-builder')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const rounds = FOOD_CHAIN_ROUNDS[difficulty];
  const [step, setStep] = useState(0);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState<'building' | 'correct' | 'wrong'>('building');
  const [completed, setCompleted] = useState(false);

  const current = rounds[step];

  const shuffledNodes = useMemo(() => {
    if (!current) return [];
    const copy = [...current.orderedChain];
    // Deterministic non-trivial shuffle so cards aren't already in order
    for (let i = copy.length - 1; i > 0; i--) {
      const j = (i * 5 + step + 1) % (i + 1);
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    if (copy.every((n, i) => n.id === current.orderedChain[i].id) && copy.length > 1) {
      const tmp = copy[0];
      copy[0] = copy[copy.length - 1];
      copy[copy.length - 1] = tmp;
    }
    return copy;
  }, [current, step]);

  const resetGame = (nextDiff?: GameDifficulty) => {
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setSelectedIds([]);
    setFirstTryClean(true);
    setScore(0);
    setStatus('building');
    setCompleted(false);
  };

  const handleTapCard = (nodeId: string) => {
    if (!current || status === 'correct') return;
    if (selectedIds.includes(nodeId)) return;

    playGentleTone(540, 100);
    const next = [...selectedIds, nodeId];
    setSelectedIds(next);
    setStatus('building');

    if (next.length === current.orderedChain.length) {
      const isValid = current.orderedChain.every((node, i) => next[i] === node.id);
      if (isValid) {
        playGentleTone(760, 180);
        const nextScore = firstTryClean ? score + 1 : score;
        setScore(nextScore);
        setStatus('correct');
      } else {
        playGentleTone(260, 150);
        setFirstTryClean(false);
        setStatus('wrong');
      }
    }
  };

  const handleNext = () => {
    if (step + 1 >= rounds.length) {
      setCompleted(true);
      onFinish(score, rounds.length);
    } else {
      setStep((s) => s + 1);
      setSelectedIds([]);
      setFirstTryClean(true);
      setStatus('building');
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
        <DifficultySwitcher
          language={language}
          difficulty={difficulty}
          onChange={(d) => resetGame(d)}
        />
      }
    >
      {current && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-[#F0FDF4] border border-emerald-200 p-5 sm:p-6">
            <p className="text-center text-sm font-extrabold text-emerald-900 mb-4">
              🌍 {tText(current.habitat, language)}
            </p>

            {/* Ordered Energy Slots */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {current.orderedChain.map((_, idx) => {
                const chosenId = selectedIds[idx];
                const chosenNode = current.orderedChain.find((n) => n.id === chosenId);
                return (
                  <React.Fragment key={idx}>
                    <button
                      type="button"
                      disabled={!chosenNode || status === 'correct'}
                      onClick={() => {
                        setSelectedIds((prev) => prev.filter((_, i) => i !== idx));
                        setStatus('building');
                      }}
                      className={`min-w-[96px] sm:min-w-[112px] p-3 rounded-2xl border-2 text-center transition-all ${
                        status === 'correct'
                          ? 'bg-emerald-100 border-emerald-500'
                          : chosenNode
                          ? 'bg-white border-emerald-400 hover:bg-rose-50'
                          : 'bg-white/60 border-dashed border-emerald-300'
                      }`}
                    >
                      <div className="text-3xl sm:text-4xl" aria-hidden="true">
                        {chosenNode ? chosenNode.emoji : `${idx + 1}`}
                      </div>
                      <p className="mt-1 text-xs font-extrabold text-slate-800">
                        {chosenNode ? tText(chosenNode.label, language) : '___'}
                      </p>
                    </button>
                    {idx < current.orderedChain.length - 1 && (
                      <ArrowRight className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {status === 'correct' && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-center space-y-3">
              <p className="font-display text-lg font-extrabold text-emerald-900">
                {tText(UI.greatJob, language)}
              </p>
              <p className="text-sm font-semibold text-slate-700 max-w-xl mx-auto">
                {tText(current.scienceFact, language)}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => speakText(tText(current.scienceFact, language), language)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-emerald-300 text-xs font-extrabold text-emerald-900 hover:bg-emerald-100"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>{tText(UI.listen, language)}</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-sm font-extrabold"
                >
                  <span>
                    {step + 1 >= rounds.length
                      ? tText(UI.finishStars, language)
                      : tText(UI.nextRound, language)}
                  </span>
                </button>
              </div>
            </div>
          )}

          {status === 'wrong' && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-center font-bold text-amber-950">
              {tText(UI.foodChainWrong, language)}
            </div>
          )}

          {/* Shuffled Nature Cards */}
          {status !== 'correct' && (
            <div className="text-center space-y-4">
              <p className="text-sm font-bold text-slate-700">{tText(UI.tapFoodOrder, language)}</p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {shuffledNodes.map((node) => {
                  const used = selectedIds.includes(node.id);
                  return (
                    <button
                      key={node.id}
                      type="button"
                      disabled={used}
                      onClick={() => handleTapCard(node.id)}
                      className={`min-w-[104px] p-3.5 rounded-2xl border-2 transition-all ${
                        used
                          ? 'bg-slate-100 border-slate-200 opacity-40 scale-95'
                          : 'bg-white border-emerald-200 hover:border-[#D94A2B] hover:bg-amber-50 shadow-xs active:scale-95'
                      }`}
                    >
                      <div className="text-4xl" aria-hidden="true">
                        {node.emoji}
                      </div>
                      <p className="mt-1 text-sm font-extrabold text-slate-900">
                        {tText(node.label, language)}
                      </p>
                    </button>
                  );
                })}
              </div>
              <div>
                <button
                  type="button"
                  disabled={selectedIds.length === 0}
                  onClick={() => {
                    setSelectedIds([]);
                    setStatus('building');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-sm font-bold text-slate-700"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>{tText(UI.clear, language)}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// GAME 10: PIXEL ART MOSAIC COPY (Drawing & Creativity)
// =========================================================================
function PixelMosaicStudioGame({ language, bestScore, onBack, onFinish }: Batch1GameProps) {
  const meta = META_BY_ID.get('b1-pixel-mosaic-studio')!;
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');
  const puzzles = PIXEL_MOSAIC_PUZZLES[difficulty];
  const [step, setStep] = useState(0);
  const current = puzzles[step];

  const [activeBrush, setActiveBrush] = useState<string>(() => current?.paletteCodes[0] ?? 'R');
  const [grid, setGrid] = useState<string[]>(() =>
    Array.from({ length: (current?.size ?? 4) * (current?.size ?? 4) }, () => '.')
  );
  const [score, setScore] = useState(0);
  const [roundSolved, setRoundSolved] = useState(false);
  const [completed, setCompleted] = useState(false);

  const loadPuzzle = (nextDiff: GameDifficulty, nextStep: number) => {
    const nextPuzzle = PIXEL_MOSAIC_PUZZLES[nextDiff][nextStep];
    setActiveBrush(nextPuzzle.paletteCodes[0]);
    setGrid(Array.from({ length: nextPuzzle.size * nextPuzzle.size }, () => '.'));
    setRoundSolved(false);
  };

  const resetGame = (nextDiff?: GameDifficulty) => {
    const d = nextDiff ?? difficulty;
    if (nextDiff) setDifficulty(nextDiff);
    setStep(0);
    setScore(0);
    setCompleted(false);
    loadPuzzle(d, 0);
  };

  const progress = current
    ? evaluatePixelMosaic(current.rows, grid)
    : { matchedColored: 0, totalColored: 0, wrongFilled: 0, isComplete: false };

  const handlePaintCell = (idx: number) => {
    if (!current || roundSolved) return;
    const nextGrid = [...grid];
    // Clicking an already-same-colour square toggles it off for easy kids' correction
    nextGrid[idx] = nextGrid[idx] === activeBrush ? '.' : activeBrush;
    setGrid(nextGrid);
    playGentleTone(activeBrush === '.' ? 360 : 580, 75);

    const nextProgress = evaluatePixelMosaic(current.rows, nextGrid);
    if (nextProgress.isComplete) {
      playGentleTone(780, 200);
      setRoundSolved(true);
      setScore((s) => s + 1);
    }
  };

  const handleNextArtwork = () => {
    if (step + 1 >= puzzles.length) {
      setCompleted(true);
      onFinish(score, puzzles.length);
    } else {
      const nextStep = step + 1;
      setStep(nextStep);
      loadPuzzle(difficulty, nextStep);
    }
  };

  const flatTarget = current ? current.rows.join('').split('') : [];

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
        <DifficultySwitcher
          language={language}
          difficulty={difficulty}
          onChange={(d) => resetGame(d)}
        />
      }
    >
      {current && (
        <div className="space-y-6">
          {/* Header status */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3">
            <p className="font-display text-lg font-extrabold text-slate-900">
              {current.emoji} {tText(current.name, language)} ({current.size}×{current.size})
            </p>
            <span className="text-sm font-extrabold text-amber-950 tabular-nums">
              {tText(UI.matchedTiles, language)}: {progress.matchedColored} / {progress.totalColored}
            </span>
          </div>

          {/* Two-Zone Mosaic Stage */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Reference Picture */}
            <div className="rounded-3xl bg-[#FFFDF7] border border-amber-200 p-5 text-center">
              <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500 mb-3">
                {tText(UI.targetPicture, language)}
              </p>
              <div
                className="grid gap-1.5 max-w-[260px] mx-auto p-3 rounded-2xl bg-white border border-slate-200"
                style={{ gridTemplateColumns: `repeat(${current.size}, minmax(0, 1fr))` }}
              >
                {flatTarget.map((code, idx) => (
                  <div
                    key={idx}
                    className="aspect-square rounded-lg border border-slate-200"
                    style={{
                      backgroundColor: code === '.' ? '#F8FAFC' : PIXEL_PALETTE[code]?.hex ?? '#F8FAFC',
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Interactive Paint Canvas */}
            <div className="rounded-3xl bg-[#F8FAFC] border-2 border-sky-200 p-5 text-center">
              <p className="text-xs font-extrabold uppercase tracking-wide text-sky-900 mb-3">
                {tText(UI.yourCanvas, language)}
              </p>
              <div
                className="grid gap-1.5 max-w-[280px] mx-auto p-3 rounded-2xl bg-white border border-sky-200 shadow-xs"
                style={{ gridTemplateColumns: `repeat(${current.size}, minmax(0, 1fr))` }}
              >
                {grid.map((code, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={roundSolved}
                    onClick={() => handlePaintCell(idx)}
                    aria-label={`Canvas tile ${idx + 1}`}
                    className="aspect-square rounded-lg border-2 border-slate-200 hover:border-slate-500 transition-transform active:scale-90"
                    style={{
                      backgroundColor: code === '.' ? '#FFFFFF' : PIXEL_PALETTE[code]?.hex ?? '#FFFFFF',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {progress.wrongFilled > 0 && !roundSolved && (
            <p className="text-center text-xs sm:text-sm font-bold text-amber-900 bg-amber-50 border border-amber-200 rounded-xl py-2 px-4">
              {tText(UI.extraTilesWarning, language)}
            </p>
          )}

          {roundSolved ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-center space-y-3">
              <p className="font-display text-xl font-extrabold text-emerald-900">
                🎉 {tText(UI.greatJob, language)} {current.emoji}
              </p>
              <button
                type="button"
                onClick={handleNextArtwork}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-extrabold text-sm"
              >
                <span>
                  {step + 1 >= puzzles.length
                    ? tText(UI.finishStars, language)
                    : tText(UI.nextRound, language)}
                </span>
              </button>
            </div>
          ) : (
            /* Paint Pots + Eraser + Clear */
            <div className="flex flex-wrap items-center justify-center gap-3">
              {current.paletteCodes.map((code) => {
                const color = PIXEL_PALETTE[code];
                const selected = activeBrush === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setActiveBrush(code)}
                    aria-pressed={selected}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 text-sm font-extrabold transition-all min-h-[48px] ${
                      selected
                        ? 'border-slate-900 bg-slate-900 text-white scale-105 shadow-sm'
                        : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400'
                    }`}
                  >
                    <span
                      className="w-6 h-6 rounded-full border border-black/20 shrink-0"
                      style={{ backgroundColor: color.hex }}
                      aria-hidden="true"
                    />
                    <span>{tText(color.label, language)}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setActiveBrush('.')}
                aria-pressed={activeBrush === '.'}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl border-2 text-sm font-extrabold min-h-[48px] ${
                  activeBrush === '.'
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Eraser className="w-4 h-4" aria-hidden="true" />
                <span>{tText(UI.eraser, language)}</span>
              </button>

              <button
                type="button"
                onClick={() => setGrid(Array.from({ length: current.size * current.size }, () => '.'))}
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
// UNIFIED ROUTER FOR ALL 10 BATCH 1 GAMES
// =========================================================================
export function Batch1GameRouter(props: Batch1GameProps) {
  switch (props.gameId) {
    case 'b1-coin-piggy-bank':
      return <CoinPiggyBankGame {...props} />;
    case 'b1-times-array-garden':
      return <GardenArrayMultiplierGame {...props} />;
    case 'b1-vowel-train-builder':
      return <VowelTrainBuilderGame {...props} />;
    case 'b1-hindi-shabd-jodo':
    case 'b1-assamese-shobdo-gohon':
    case 'b1-bengali-shobdo-gothon':
      return <IndicWordTileBuilderGame {...props} gameId={props.gameId} />;
    case 'b1-firefly-memory-grid':
      return <FireflyMemoryGridGame {...props} />;
    case 'b1-pattern-quilt-matrix':
      return <PatternQuiltMatrixGame {...props} />;
    case 'b1-food-chain-builder':
      return <FoodChainBuilderGame {...props} />;
    case 'b1-pixel-mosaic-studio':
      return <PixelMosaicStudioGame {...props} />;
  }
}
