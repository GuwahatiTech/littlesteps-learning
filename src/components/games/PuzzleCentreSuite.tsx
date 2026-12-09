import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Eye,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { Difficulty, GameId, Language } from '../../types/learning';
import { TRANSLATIONS } from '../../i18n/translations';
import { getActivityById } from '../../data/activitiesCatalog';
import {
  canMoveInMaze,
  createShuffledJigsawPieces,
  isJigsawSolved,
  isValidSudokuSolution,
  JIGSAW_ARTWORKS,
  JIGSAW_CONFIGS,
  JigsawArtworkId,
  JigsawGridConfig,
  LOGIC_PUZZLES_BANK,
  MAZE_SPECS,
  MINI_SUDOKU_PUZZLES,
  STORY_ORDER_PUZZLES,
  SudokuSymbol,
  swapJigsawPieces,
} from '../../data/puzzleEngineLogic';
import { GameArena } from './GameArena';
import { playGentleTone } from '../../utils/speechAndAudio';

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
    categoryLabel: item?.categoryLabel[language] ?? 'Puzzles',
  };
}

// ============================================================================
// 1. ANIMAL & NATURE JIGSAW PUZZLE (4, 9, 12, 16, 25 Pieces!)
// ============================================================================
function renderJigsawArtworkContent(artworkId: JigsawArtworkId) {
  switch (artworkId) {
    case 'elephant-meadow':
      return (
        <>
          <rect x="0" y="0" width="400" height="250" fill="#BAE6FD" />
          <circle cx="330" cy="65" r="36" fill="#FDE047" />
          <g fill="#FFFFFF">
            <circle cx="85" cy="62" r="20" />
            <circle cx="110" cy="58" r="24" />
            <circle cx="135" cy="64" r="18" />
          </g>
          <ellipse cx="120" cy="300" rx="180" ry="90" fill="#86EFAC" />
          <ellipse cx="300" cy="315" rx="180" ry="95" fill="#4ADE80" />
          <rect x="0" y="290" width="400" height="110" fill="#86EFAC" />
          {/* Friendly Baby Elephant */}
          <ellipse cx="205" cy="245" rx="76" ry="56" fill="#93C5FD" stroke="#3B82F6" strokeWidth="4" />
          <circle cx="145" cy="200" r="44" fill="#93C5FD" stroke="#3B82F6" strokeWidth="4" />
          <ellipse cx="176" cy="202" rx="28" ry="34" fill="#BFDBFE" stroke="#3B82F6" strokeWidth="4" />
          <path
            d="M 106 205 Q 72 232 96 266 Q 112 276 118 258"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="16"
            strokeLinecap="round"
          />
          <circle cx="130" cy="192" r="6" fill="#0F172A" />
          <rect x="148" y="284" width="26" height="52" rx="12" fill="#60A5FA" />
          <rect x="232" y="284" width="26" height="52" rx="12" fill="#60A5FA" />
          {/* Flowers */}
          <circle cx="66" cy="336" r="12" fill="#F472B6" />
          <circle cx="66" cy="336" r="5" fill="#FACC15" />
          <circle cx="332" cy="338" r="12" fill="#FB923C" />
          <circle cx="332" cy="338" r="5" fill="#FEF08A" />
        </>
      );
    case 'owl-forest':
      return (
        <>
          <rect x="0" y="0" width="400" height="400" fill="#DBEAFE" />
          <circle cx="70" cy="70" r="34" fill="#FDE68A" />
          {/* Trees */}
          <rect x="52" y="210" width="28" height="150" fill="#92400E" />
          <circle cx="66" cy="195" r="56" fill="#22C55E" />
          <rect x="316" y="200" width="30" height="160" fill="#92400E" />
          <circle cx="330" cy="185" r="60" fill="#16A34A" />
          <rect x="0" y="325" width="400" height="75" fill="#4ADE80" />
          {/* Branch */}
          <rect x="90" y="248" width="220" height="18" rx="9" fill="#B45309" />
          {/* Wise Owl */}
          <ellipse cx="200" cy="195" rx="56" ry="66" fill="#F59E0B" stroke="#B45309" strokeWidth="4" />
          <ellipse cx="200" cy="212" rx="34" ry="40" fill="#FEF3C7" />
          <circle cx="178" cy="168" r="18" fill="#FFFFFF" stroke="#B45309" strokeWidth="3" />
          <circle cx="222" cy="168" r="18" fill="#FFFFFF" stroke="#B45309" strokeWidth="3" />
          <circle cx="178" cy="168" r="8" fill="#0F172A" />
          <circle cx="222" cy="168" r="8" fill="#0F172A" />
          <polygon points="190,182 210,182 200,198" fill="#EA580C" />
          <polygon points="154,138 172,144 162,122" fill="#D97706" />
          <polygon points="246,138 228,144 238,122" fill="#D97706" />
        </>
      );
    case 'sailboat-river':
      return (
        <>
          <rect x="0" y="0" width="400" height="235" fill="#E0F2FE" />
          <circle cx="325" cy="70" r="38" fill="#FACC15" />
          <ellipse cx="90" cy="225" rx="135" ry="50" fill="#86EFAC" />
          <ellipse cx="320" cy="228" rx="130" ry="48" fill="#4ADE80" />
          <rect x="0" y="235" width="400" height="165" fill="#38BDF8" />
          {/* Waves */}
          <path d="M 20 315 Q 60 295 100 315 T 180 315 T 260 315 T 340 315 T 395 315" fill="none" stroke="#E0F2FE" strokeWidth="6" strokeLinecap="round" />
          <path d="M 10 355 Q 50 338 90 355 T 170 355 T 250 355 T 330 355 T 395 355" fill="none" stroke="#BAE6FD" strokeWidth="5" strokeLinecap="round" />
          {/* Sailboat */}
          <rect x="195" y="90" width="10" height="155" fill="#78350F" />
          <polygon points="205,98 308,218 205,218" fill="#FB7185" />
          <polygon points="195,120 118,218 195,218" fill="#FDE047" />
          <polygon points="102,235 298,235 268,286 132,286" fill="#EA580C" />
          <circle cx="170" cy="260" r="10" fill="#FEF3C7" />
          <circle cx="230" cy="260" r="10" fill="#FEF3C7" />
        </>
      );
    case 'sunflower-garden':
    default:
      return (
        <>
          <rect x="0" y="0" width="400" height="280" fill="#FEF9C3" />
          <rect x="0" y="275" width="400" height="125" fill="#86EFAC" />
          {/* Rainbow */}
          <path d="M 40 275 A 160 160 0 0 1 360 275" fill="none" stroke="#FCA5A5" strokeWidth="18" />
          <path d="M 60 275 A 140 140 0 0 1 340 275" fill="none" stroke="#FDE047" strokeWidth="18" />
          <path d="M 80 275 A 120 120 0 0 1 320 275" fill="none" stroke="#7DD3FC" strokeWidth="18" />
          {/* Giant Sunflower */}
          <rect x="192" y="190" width="16" height="145" rx="6" fill="#15803D" />
          <ellipse cx="162" cy="262" rx="30" ry="15" fill="#22C55E" transform="rotate(-25 162 262)" />
          <ellipse cx="238" cy="276" rx="30" ry="15" fill="#22C55E" transform="rotate(25 238 276)" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <ellipse
              key={deg}
              cx="200"
              cy="126"
              rx="16"
              ry="32"
              fill="#FACC15"
              stroke="#EA580C"
              strokeWidth="2"
              transform={`rotate(${deg} 200 175)`}
            />
          ))}
          <circle cx="200" cy="175" r="38" fill="#78350F" />
          <circle cx="188" cy="168" r="5" fill="#FFFFFF" />
          <circle cx="212" cy="168" r="5" fill="#FFFFFF" />
          <path d="M 186 188 Q 200 202 214 188" fill="none" stroke="#FEF08A" strokeWidth="4" strokeLinecap="round" />
          {/* Butterfly */}
          <circle cx="88" cy="135" r="18" fill="#F472B6" />
          <circle cx="114" cy="135" r="18" fill="#F472B6" />
          <rect x="98" y="122" width="6" height="32" rx="3" fill="#0F172A" />
        </>
      );
  }
}

export function JigsawPuzzleGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('jigsaw-puzzle', language);
  const [artwork, setArtwork] = useState<JigsawArtworkId>('elephant-meadow');
  const [config, setConfig] = useState<JigsawGridConfig>(JIGSAW_CONFIGS[0]);
  const [seed, setSeed] = useState(1);
  const [pieces, setPieces] = useState<number[]>(() =>
    createShuffledJigsawPieces(JIGSAW_CONFIGS[0].pieceCount, 1)
  );
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [completed, setCompleted] = useState(false);

  const resetPuzzle = (nextArt: JigsawArtworkId, nextCfg: JigsawGridConfig, nextSeed: number) => {
    setArtwork(nextArt);
    setConfig(nextCfg);
    setSeed(nextSeed);
    setPieces(createShuffledJigsawPieces(nextCfg.pieceCount, nextSeed));
    setSelectedIdx(null);
    setMoves(0);
    setCompleted(false);
  };

  const correctCount = pieces.filter((val, idx) => val === idx).length;

  const handlePieceTap = (idx: number) => {
    if (completed) return;
    if (selectedIdx === null) {
      setSelectedIdx(idx);
      playGentleTone(440, 100);
      return;
    }
    if (selectedIdx === idx) {
      setSelectedIdx(null);
      return;
    }
    const nextPieces = swapJigsawPieces(pieces, selectedIdx, idx);
    setPieces(nextPieces);
    setSelectedIdx(null);
    setMoves((m) => m + 1);
    playGentleTone(560, 140);

    if (isJigsawSolved(nextPieces)) {
      setTimeout(() => {
        setCompleted(true);
        onFinish(config.pieceCount, config.pieceCount);
      }, 360);
    }
  };

  const tileW = 400 / config.cols;
  const tileH = 400 / config.rows;

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={correctCount}
      total={config.pieceCount}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => resetPuzzle(artwork, config, seed + 1)}
      extraControls={
        <button
          type="button"
          onClick={() => setShowPreview((p) => !p)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900 hover:bg-amber-100"
        >
          <Eye className="w-4 h-4" aria-hidden="true" />
          <span>
            {showPreview
              ? language === 'hi'
                ? 'चित्र छिपाएँ'
                : language === 'as'
                ? 'ছবি লুকুৱাওক'
                : language === 'bn'
                ? 'ছবি লুকাও'
                : 'Hide Preview'
              : language === 'hi'
              ? 'पूरा चित्र देखें'
              : language === 'as'
              ? 'সম্পূৰ্ণ ছবি চাওক'
              : language === 'bn'
              ? 'পুরো ছবি দেখো'
              : 'Peek Picture'}
          </span>
        </button>
      }
    >
      {/* Artwork Selector */}
      <div className="flex flex-wrap justify-center gap-2 mb-4">
        {JIGSAW_ARTWORKS.map((art) => (
          <button
            key={art.id}
            type="button"
            onClick={() => resetPuzzle(art.id, config, seed + 1)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold transition-colors ${
              artwork === art.id
                ? 'bg-[#D94A2B] border-[#D94A2B] text-white'
                : 'bg-white border-slate-200 text-slate-700 hover:bg-amber-50'
            }`}
          >
            <span aria-hidden="true">{art.emoji}</span>
            <span>{art.title[language]}</span>
          </button>
        ))}
      </div>

      {/* Piece Count Selector (4, 9, 12, 16, 25) */}
      <div className="flex flex-wrap justify-center gap-2 mb-5">
        {JIGSAW_CONFIGS.map((cfg) => (
          <button
            key={cfg.id}
            type="button"
            onClick={() => resetPuzzle(artwork, cfg, seed + 1)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-bold transition-colors ${
              config.id === cfg.id
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-emerald-50 border-emerald-200 text-emerald-900 hover:bg-emerald-100'
            }`}
          >
            {cfg.label[language]}
          </button>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-6">
        {/* Interactive Jigsaw Board */}
        <div className="w-full max-w-[420px]">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-2">
            <span>
              {language === 'hi'
                ? 'दो टुकड़ों को बदलें'
                : language === 'as'
                ? 'দুটা টুকুৰা সলনি কৰিবলৈ টিপক'
                : language === 'bn'
                ? 'অদলবদল করতে দুটি টুকরোতে ট্যাপ করো'
                : 'Tap any two tiles to swap them'}
            </span>
            <span>
              {correctCount}/{config.pieceCount} · {moves}{' '}
              {language === 'hi' ? 'चालें' : language === 'as' ? 'খোজ' : language === 'bn' ? 'বদল' : 'swaps'}
            </span>
          </div>

          <div
            className="grid gap-1 p-2 rounded-2xl bg-amber-100/80 border-2 border-amber-300 aspect-square"
            style={{
              gridTemplateColumns: `repeat(${config.cols}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${config.rows}, minmax(0, 1fr))`,
            }}
          >
            {pieces.map((pieceId, slotIdx) => {
              const origRow = Math.floor(pieceId / config.cols);
              const origCol = pieceId % config.cols;
              const isSelected = selectedIdx === slotIdx;
              const isCorrectSpot = pieceId === slotIdx;

              return (
                <button
                  key={slotIdx}
                  type="button"
                  onClick={() => handlePieceTap(slotIdx)}
                  aria-label={`Puzzle tile ${slotIdx + 1}`}
                  className={`relative w-full h-full rounded-lg overflow-hidden border-2 transition-transform ${
                    isSelected
                      ? 'border-[#D94A2B] ring-2 ring-[#D94A2B] scale-[0.95] z-10'
                      : isCorrectSpot
                      ? 'border-emerald-400'
                      : 'border-white hover:border-amber-400'
                  }`}
                >
                  <svg
                    viewBox={`${origCol * tileW} ${origRow * tileH} ${tileW} ${tileH}`}
                    className="w-full h-full block"
                    preserveAspectRatio="none"
                  >
                    {renderJigsawArtworkContent(artwork)}
                  </svg>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Reference Preview */}
        {showPreview && (
          <div className="w-44 sm:w-52 shrink-0 text-center">
            <p className="text-xs font-bold text-slate-600 mb-2">
              {language === 'hi' ? 'मार्गदर्शक चित्र' : language === 'as' ? 'সহায়ক ছবি' : language === 'bn' ? 'সহায়ক ছবি' : 'Guide Picture'}
            </p>
            <svg
              viewBox="0 0 400 400"
              className="w-full aspect-square rounded-2xl border-2 border-amber-300 shadow-xs"
            >
              {renderJigsawArtworkContent(artwork)}
            </svg>
          </div>
        )}
      </div>
    </GameArena>
  );
}

// ============================================================================
// 2. PICTURE STORY ORDERING
// ============================================================================
export function PictureOrderingGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('picture-ordering', language);
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [pickedIds, setPickedIds] = useState<string[]>([]);
  const [checked, setChecked] = useState<boolean | null>(null);
  const [completed, setCompleted] = useState(false);

  const current = STORY_ORDER_PUZZLES[puzzleIdx];
  // Deterministic scrambled order
  const scrambled = [current.steps[2], current.steps[0], current.steps[3], current.steps[1]];

  const handleTapStep = (stepId: string) => {
    if (checked !== null || pickedIds.includes(stepId)) return;
    playGentleTone(520, 120);
    const next = [...pickedIds, stepId];
    setPickedIds(next);

    if (next.length === current.steps.length) {
      const isExact = current.steps.every((s, i) => next[i] === s.id);
      setChecked(isExact);
      if (isExact) {
        setScore((sc) => sc + 1);
        playGentleTone(700, 220);
      } else {
        playGentleTone(290, 220);
      }
    }
  };

  const handleNext = () => {
    if (puzzleIdx + 1 >= STORY_ORDER_PUZZLES.length) {
      setCompleted(true);
      onFinish(score, STORY_ORDER_PUZZLES.length);
      return;
    }
    setPuzzleIdx((p) => p + 1);
    setPickedIds([]);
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
      total={STORY_ORDER_PUZZLES.length}
      currentStep={puzzleIdx}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => {
        setPuzzleIdx(0);
        setScore(0);
        setPickedIds([]);
        setChecked(null);
        setCompleted(false);
      }}
    >
      <div className="max-w-2xl mx-auto">
        <h2 className="text-center font-display text-xl font-extrabold text-slate-900 mb-4">
          {current.title[language]}
        </h2>

        {/* Timeline Slots 1 -> 4 */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[0, 1, 2, 3].map((slot) => {
            const pickedStep = current.steps.find((s) => s.id === pickedIds[slot]);
            return (
              <div
                key={slot}
                className="rounded-2xl border-2 border-dashed border-amber-300 bg-[#FFF9EC] p-3 min-h-[110px] flex flex-col items-center justify-center text-center"
              >
                <span className="text-xs font-extrabold text-[#D94A2B] mb-1">#{slot + 1}</span>
                {pickedStep ? (
                  <>
                    <span className="text-3xl" aria-hidden="true">
                      {pickedStep.emoji}
                    </span>
                    <span className="mt-1 text-xs font-bold text-slate-800">
                      {pickedStep.label[language]}
                    </span>
                  </>
                ) : (
                  <span className="text-xs text-slate-400 font-semibold">
                    {language === 'hi' ? 'चुनें' : language === 'as' ? 'বাছক' : language === 'bn' ? 'বেছে নাও' : 'Tap step'}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Scrambled Step Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {scrambled.map((st) => {
            const used = pickedIds.includes(st.id);
            return (
              <button
                key={st.id}
                type="button"
                disabled={used || checked !== null}
                onClick={() => handleTapStep(st.id)}
                className={`rounded-2xl border-2 p-4 flex flex-col items-center text-center transition-all ${
                  used
                    ? 'bg-slate-100 border-slate-200 opacity-45'
                    : 'bg-white border-amber-200 hover:border-[#D94A2B] shadow-xs'
                }`}
              >
                <span className="text-4xl" aria-hidden="true">
                  {st.emoji}
                </span>
                <span className="mt-2 text-xs sm:text-sm font-bold text-slate-800">
                  {st.label[language]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          {checked === null && pickedIds.length > 0 && (
            <button
              type="button"
              onClick={() => setPickedIds([])}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 text-slate-700 font-bold text-sm"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'फिर से क्रम चुनें'
                  : language === 'as'
                  ? 'আকৌ বাছক'
                  : language === 'bn'
                  ? 'আবার সাজাও'
                  : 'Clear Order'}
              </span>
            </button>
          )}

          {checked !== null && (
            <div className="w-full p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3">
              <span className="font-bold text-slate-900 flex items-center gap-2">
                {checked ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600" aria-hidden="true" />
                )}
                {checked
                  ? TRANSLATIONS[language].gameUi.correctFeedback
                  : language === 'hi'
                  ? 'सही क्रम: 1 → 2 → 3 → 4'
                  : language === 'as'
                  ? 'সঠিক ক্ৰম: ১ → ২ → ৩ → ৪'
                  : language === 'bn'
                  ? 'সঠিক ক্রম: ১ → ২ → ৩ → ৪'
                  : 'Good try! Every story has a beginning, middle, and end.'}
              </span>
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm"
              >
                {TRANSLATIONS[language].gameUi.nextQuestion}
              </button>
            </div>
          )}
        </div>
      </div>
    </GameArena>
  );
}

// ============================================================================
// 3. GARDEN & FOREST PATH MAZES (5x5, 7x7, 9x9 + Touch D-pad + Arrow Keys)
// ============================================================================
export function PathMazeGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('path-maze', language);
  const [mazeIdx, setMazeIdx] = useState(0);
  const spec = MAZE_SPECS[mazeIdx];
  const [pos, setPos] = useState(spec.start);
  const [steps, setSteps] = useState(0);
  const [completed, setCompleted] = useState(false);

  const selectMaze = (idx: number) => {
    setMazeIdx(idx);
    setPos(MAZE_SPECS[idx].start);
    setSteps(0);
    setCompleted(false);
  };

  const move = (dRow: number, dCol: number) => {
    if (completed) return;
    const nr = pos.row + dRow;
    const nc = pos.col + dCol;
    if (!canMoveInMaze(spec.grid, nr, nc)) {
      playGentleTone(220, 90);
      return;
    }
    setPos({ row: nr, col: nc });
    setSteps((s) => s + 1);
    playGentleTone(540, 80);
    if (nr === spec.goal.row && nc === spec.goal.col) {
      setTimeout(() => {
        setCompleted(true);
        onFinish(1, 1);
      }, 280);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        move(-1, 0);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        move(1, 0);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        move(0, -1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        move(0, 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={completed ? 1 : 0}
      total={1}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => selectMaze(mazeIdx)}
      extraControls={
        <div className="inline-flex gap-1 p-1 rounded-xl bg-emerald-50 border border-emerald-200">
          {MAZE_SPECS.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => selectMaze(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                mazeIdx === idx ? 'bg-[#D94A2B] text-white' : 'text-emerald-900 hover:bg-emerald-100'
              }`}
            >
              {m.grid.length}×{m.grid.length}
            </button>
          ))}
        </div>
      }
    >
      <div className="flex flex-col md:flex-row items-center justify-center gap-8">
        <div>
          <p className="text-center font-bold text-slate-800 mb-3">
            {spec.title[language]} · {steps} {language === 'hi' ? 'कदम' : language === 'as' ? 'খোজ' : language === 'bn' ? 'ধাপ' : 'steps'}
          </p>
          <div
            className="grid gap-1 p-2.5 rounded-2xl bg-emerald-100 border-2 border-emerald-300"
            style={{
              gridTemplateColumns: `repeat(${spec.grid.length}, minmax(0, 1fr))`,
            }}
          >
            {spec.grid.map((row, r) =>
              row.map((cell, c) => {
                const isPlayer = pos.row === r && pos.col === c;
                const isGoal = spec.goal.row === r && spec.goal.col === c;
                const isWall = cell === 1;
                const sizeCls =
                  spec.grid.length === 5
                    ? 'w-12 h-12 sm:w-14 sm:h-14 text-2xl'
                    : spec.grid.length === 7
                    ? 'w-10 h-10 sm:w-11 sm:h-11 text-xl'
                    : 'w-8 h-8 sm:w-9 sm:h-9 text-base';

                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    disabled={isWall}
                    onClick={() => {
                      const dr = r - pos.row;
                      const dc = c - pos.col;
                      if (Math.abs(dr) + Math.abs(dc) === 1) move(dr, dc);
                    }}
                    className={`${sizeCls} rounded-lg flex items-center justify-center transition-colors ${
                      isWall
                        ? 'bg-emerald-700/85'
                        : isPlayer
                        ? 'bg-amber-200 ring-2 ring-[#D94A2B]'
                        : isGoal
                        ? 'bg-yellow-100 ring-2 ring-amber-400'
                        : 'bg-[#FFFDF7]'
                    }`}
                  >
                    {isPlayer ? spec.startEmoji : isGoal ? spec.goalEmoji : isWall ? '🌿' : ''}
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Big Touch Arrow Pad */}
        <div className="flex flex-col items-center gap-2">
          <p className="text-xs font-bold text-slate-500 mb-1">
            {language === 'hi' ? 'तीर दबाकर चलें' : language === 'as' ? 'কাঁড় টিপি আগবাঢ়ক' : language === 'bn' ? 'তীর টিপে এগিয়ে চলো' : 'Tap Arrows to Move'}
          </p>
          <button
            type="button"
            onClick={() => move(-1, 0)}
            aria-label="Move Up"
            className="w-16 h-14 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white flex items-center justify-center shadow-sm"
          >
            <ArrowUp className="w-7 h-7" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => move(0, -1)}
              aria-label="Move Left"
              className="w-16 h-14 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white flex items-center justify-center shadow-sm"
            >
              <ArrowLeft className="w-7 h-7" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => move(1, 0)}
              aria-label="Move Down"
              className="w-16 h-14 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white flex items-center justify-center shadow-sm"
            >
              <ArrowDown className="w-7 h-7" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => move(0, 1)}
              aria-label="Move Right"
              className="w-16 h-14 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white flex items-center justify-center shadow-sm"
            >
              <ArrowRight className="w-7 h-7" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </GameArena>
  );
}

// ============================================================================
// 4. SHAPE ARRANGEMENT STUDIO (Build House, Rocket, Sailboat)
// ============================================================================
interface ShapeSlot {
  id: string;
  shapeType: 'triangle' | 'square' | 'rectangle' | 'circle';
  color: string;
  label: Record<Language, string>;
  svgPath: string;
}

const SHAPE_BLUEPRINTS: {
  id: string;
  title: Record<Language, string>;
  slots: ShapeSlot[];
}[] = [
  {
    id: 'house',
    title: { en: 'Sunny Cottage', hi: 'प्यारा घर', as: 'ধুনীয়া ঘৰ', bn: 'সুন্দর ঘর' },
    slots: [
      { id: 'roof', shapeType: 'triangle', color: '#F87171', label: { en: 'Red Triangle Roof', hi: 'त्रिकोण छत', as: 'ত্ৰিভুজ চাল', bn: 'লাল ত্রিভুজ ছাদ' }, svgPath: 'M 80 130 L 180 48 L 280 130 Z' },
      { id: 'wall', shapeType: 'square', color: '#FDE68A', label: { en: 'Yellow Square Wall', hi: 'वर्ग दीवार', as: 'বৰ্গ বেৰ', bn: 'হলুদ বর্গ দেয়াল' }, svgPath: 'M 105 130 H 255 V 250 H 105 Z' },
      { id: 'door', shapeType: 'rectangle', color: '#93C5FD', label: { en: 'Blue Rectangle Door', hi: 'आयत दरवाज़ा', as: 'আয়ত দুৱাৰ', bn: 'নীল আয়ত দরজা' }, svgPath: 'M 160 185 H 200 V 250 H 160 Z' },
      { id: 'sun', shapeType: 'circle', color: '#FACC15', label: { en: 'Circle Sun', hi: 'गोल सूरज', as: 'বৃত্ত বেলি', bn: 'গোল সূর্য' }, svgPath: 'M 305 60 m -26 0 a 26 26 0 1 0 52 0 a 26 26 0 1 0 -52 0' },
    ],
  },
  {
    id: 'rocket',
    title: { en: 'Space Rocket', hi: 'अंतरिक्ष रॉकेट', as: 'মহাকাশ ৰকেট', bn: 'মহাকাশ রকেট' },
    slots: [
      { id: 'nose', shapeType: 'triangle', color: '#FB7185', label: { en: 'Triangle Nose Cone', hi: 'त्रिकोण सिरा', as: 'ত্ৰিভুজ মূৰ', bn: 'ত্রিভুজ মাথা' }, svgPath: 'M 140 105 L 180 35 L 220 105 Z' },
      { id: 'body', shapeType: 'rectangle', color: '#E0E7FF', label: { en: 'Rectangle Body', hi: 'आयत भाग', as: 'আয়ত শৰীৰ', bn: 'আয়ত দেহ' }, svgPath: 'M 140 105 H 220 V 230 H 140 Z' },
      { id: 'window', shapeType: 'circle', color: '#38BDF8', label: { en: 'Circle Window', hi: 'गोल खिड़की', as: 'বৃত্ত খিৰিকী', bn: 'গোল জানালা' }, svgPath: 'M 180 155 m -20 0 a 20 20 0 1 0 40 0 a 20 20 0 1 0 -40 0' },
      { id: 'base', shapeType: 'square', color: '#FDBA74', label: { en: 'Orange Booster', hi: 'वर्ग बूस्टर', as: 'বৰ্গ বুষ্টাৰ', bn: 'কমলা বুস্টার' }, svgPath: 'M 155 230 H 205 V 265 H 155 Z' },
    ],
  },
];

export function ShapeArrangementGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('shape-arrangement', language);
  const [bpIdx, setBpIdx] = useState(0);
  const blueprint = SHAPE_BLUEPRINTS[bpIdx];
  const [activeShape, setActiveShape] = useState<string | null>(blueprint.slots[0].id);
  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);

  const switchBp = (idx: number) => {
    setBpIdx(idx);
    setActiveShape(SHAPE_BLUEPRINTS[idx].slots[0].id);
    setPlacedIds([]);
    setCompleted(false);
  };

  const handleSlotTap = (slot: ShapeSlot) => {
    if (placedIds.includes(slot.id)) return;
    if (activeShape === slot.id) {
      playGentleTone(660, 180);
      const next = [...placedIds, slot.id];
      setPlacedIds(next);
      const remaining = blueprint.slots.find((s) => !next.includes(s.id));
      setActiveShape(remaining ? remaining.id : null);
      if (next.length === blueprint.slots.length) {
        setTimeout(() => {
          setCompleted(true);
          onFinish(blueprint.slots.length, blueprint.slots.length);
        }, 380);
      }
    } else {
      playGentleTone(260, 150);
    }
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={placedIds.length}
      total={blueprint.slots.length}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => switchBp(bpIdx)}
      extraControls={
        <div className="inline-flex gap-1 p-1 rounded-xl bg-amber-50 border border-amber-200">
          {SHAPE_BLUEPRINTS.map((bp, i) => (
            <button
              key={bp.id}
              type="button"
              onClick={() => switchBp(i)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                bpIdx === i ? 'bg-[#D94A2B] text-white' : 'text-slate-700 hover:bg-amber-100'
              }`}
            >
              {bp.title[language]}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <svg
          viewBox="0 0 360 290"
          className="w-full rounded-3xl bg-[#FFFDF7] border-2 border-amber-200 shadow-xs"
        >
          {blueprint.slots.map((slot) => {
            const placed = placedIds.includes(slot.id);
            return (
              <path
                key={slot.id}
                d={slot.svgPath}
                fill={placed ? slot.color : '#F8FAFC'}
                stroke={placed ? '#0F172A' : activeShape === slot.id ? '#D94A2B' : '#94A3B8'}
                strokeWidth={placed ? 3 : 3}
                strokeDasharray={placed ? undefined : '8 6'}
                onClick={() => handleSlotTap(slot)}
                className="cursor-pointer transition-all"
              />
            );
          })}
        </svg>

        <div className="space-y-3">
          <p className="text-sm font-bold text-slate-700">
            {language === 'hi'
              ? '1. नीचे से आकार चुनें · 2. चित्र में उसकी सही जगह पर टैप करें!'
              : language === 'as'
              ? '১. তলৰ পৰা আকৃতি বাছক · ২. ছবিত সঠিক ঠাইত টিপক!'
              : language === 'bn'
              ? '১. নিচ থেকে একটি আকার বেছে নাও · ২. ছবিতে তার সঠিক জায়গায় ট্যাপ করো!'
              : '1. Pick a shape piece below · 2. Tap its matching dashed spot on the board!'}
          </p>
          {blueprint.slots.map((slot) => {
            const placed = placedIds.includes(slot.id);
            const selected = activeShape === slot.id;
            return (
              <button
                key={slot.id}
                type="button"
                disabled={placed}
                onClick={() => setActiveShape(slot.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl border-2 font-bold text-sm transition-all ${
                  placed
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : selected
                    ? 'bg-amber-50 border-[#D94A2B] text-slate-900 shadow-xs'
                    : 'bg-white border-slate-200 text-slate-700 hover:border-amber-400'
                }`}
              >
                <span className="flex items-center gap-3">
                  <span
                    className="w-6 h-6 rounded-md border border-slate-400 inline-block"
                    style={{ backgroundColor: slot.color }}
                  />
                  <span>{slot.label[language]}</span>
                </span>
                {placed ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                ) : selected ? (
                  <Sparkles className="w-4 h-4 text-[#D94A2B]" aria-hidden="true" />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </GameArena>
  );
}

// ============================================================================
// 5. 4x4 PICTURE SUDOKU
// ============================================================================
const SUDOKU_EMOJI: Record<SudokuSymbol, { emoji: string; label: Record<Language, string> }> = {
  apple: { emoji: '🍎', label: { en: 'Apple', hi: 'सेब', as: 'আপেল', bn: 'আপেল' } },
  star: { emoji: '⭐', label: { en: 'Star', hi: 'तारा', as: 'তৰা', bn: 'তারা' } },
  duck: { emoji: '🦆', label: { en: 'Duck', hi: 'बत्तख', as: 'হাঁহ', bn: 'হাঁস' } },
  leaf: { emoji: '🍃', label: { en: 'Leaf', hi: 'पत्ता', as: 'পাত', bn: 'পাতা' } },
};

export function MiniSudokuGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('mini-sudoku', language);
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const puzzle = MINI_SUDOKU_PUZZLES[puzzleIdx];
  const [grid, setGrid] = useState<(SudokuSymbol | null)[][]>(() =>
    puzzle.initialGrid.map((r) => [...r])
  );
  const [selectedSymbol, setSelectedSymbol] = useState<SudokuSymbol>('leaf');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const loadPuzzle = (idx: number) => {
    setPuzzleIdx(idx);
    setGrid(MINI_SUDOKU_PUZZLES[idx].initialGrid.map((r) => [...r]));
    setStatusMsg(null);
    setCompleted(false);
  };

  const handleCellTap = (r: number, c: number) => {
    if (puzzle.initialGrid[r][c] !== null || completed) return;
    const next = grid.map((row, ri) =>
      row.map((val, ci) => (ri === r && ci === c ? selectedSymbol : val))
    );
    setGrid(next);
    setStatusMsg(null);
    playGentleTone(520, 120);

    if (isValidSudokuSolution(next)) {
      setTimeout(() => {
        setCompleted(true);
        onFinish(1, 1);
      }, 300);
    }
  };

  const checkBoard = () => {
    if (isValidSudokuSolution(grid)) {
      setCompleted(true);
      onFinish(1, 1);
    } else {
      playGentleTone(260, 160);
      setStatusMsg(
        language === 'hi'
          ? 'हर पंक्ति और कॉलम में चारों चित्र एक-एक बार होने चाहिए!'
          : language === 'as'
          ? 'প্ৰতিটো শাৰী আৰু স্তম্ভত চাৰিওটা ছবি এবাৰকৈ থাকিব লাগে!'
          : language === 'bn'
          ? 'প্রতিটি সারি ও স্তম্ভে চারটি ছবিই একবার করে থাকতে হবে!'
          : 'Check each row & column — each one needs all 4 different pictures!'
      );
    }
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={completed ? 1 : 0}
      total={1}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => loadPuzzle(puzzleIdx)}
      extraControls={
        <div className="inline-flex gap-1 p-1 rounded-xl bg-amber-50 border border-amber-200">
          {MINI_SUDOKU_PUZZLES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => loadPuzzle(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                puzzleIdx === idx ? 'bg-[#D94A2B] text-white' : 'text-slate-700 hover:bg-amber-100'
              }`}
            >
              {p.difficulty === 'easy'
                ? language === 'hi'
                  ? 'आसान'
                  : language === 'as'
                  ? 'সহজ'
                  : language === 'bn'
                  ? 'সহজ'
                  : 'Easy'
                : language === 'hi'
                ? 'मध्यम'
                : language === 'as'
                ? 'মধ্যম'
                : language === 'bn'
                ? 'মধ্যম'
                : 'Medium'}
            </button>
          ))}
        </div>
      }
    >
      <div className="max-w-md mx-auto text-center">
        {/* Picture Picker */}
        <p className="text-xs font-bold text-slate-600 mb-2">
          {language === 'hi'
            ? 'पहले चित्र चुनें, फिर खाली बॉक्स में रखें:'
            : language === 'as'
            ? 'প্ৰথমে ছবি বাছক, তাৰ পাছত খালী বাকচত বহুৱাওক:'
            : language === 'bn'
            ? 'প্রথমে নিচ থেকে ছবি বাছো, তারপর খালি ঘরে বসাও:'
            : 'Pick a picture below, then tap an empty box:'}
        </p>
        <div className="grid grid-cols-4 gap-2 mb-5">
          {(['apple', 'star', 'duck', 'leaf'] as SudokuSymbol[]).map((sym) => (
            <button
              key={sym}
              type="button"
              onClick={() => setSelectedSymbol(sym)}
              className={`py-2.5 rounded-2xl border-2 flex flex-col items-center transition-all ${
                selectedSymbol === sym
                  ? 'bg-amber-100 border-[#D94A2B] scale-105'
                  : 'bg-white border-slate-200 hover:border-amber-300'
              }`}
            >
              <span className="text-3xl" aria-hidden="true">
                {SUDOKU_EMOJI[sym].emoji}
              </span>
              <span className="text-[11px] font-bold text-slate-700">
                {SUDOKU_EMOJI[sym].label[language]}
              </span>
            </button>
          ))}
        </div>

        {/* 4x4 Grid */}
        <div className="grid grid-cols-4 gap-2 p-3 rounded-3xl bg-amber-100/70 border-2 border-amber-300">
          {grid.map((row, r) =>
            row.map((cell, c) => {
              const isLocked = puzzle.initialGrid[r][c] !== null;
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  disabled={isLocked}
                  onClick={() => handleCellTap(r, c)}
                  className={`aspect-square rounded-2xl border-2 text-3xl sm:text-4xl flex items-center justify-center transition-colors ${
                    isLocked
                      ? 'bg-[#FFF9EC] border-amber-200 cursor-default'
                      : cell
                      ? 'bg-white border-emerald-400 hover:border-[#D94A2B]'
                      : 'bg-white border-dashed border-[#D94A2B]/60 hover:bg-amber-50'
                  }`}
                >
                  {cell ? SUDOKU_EMOJI[cell].emoji : <span className="text-slate-300 text-lg">?</span>}
                </button>
              );
            })
          )}
        </div>

        <button
          type="button"
          onClick={checkBoard}
          className="mt-5 px-6 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-sm"
        >
          {language === 'hi' ? 'मेरा उत्तर जाँचें' : language === 'as' ? 'উত্তৰ পৰীক্ষা কৰক' : language === 'bn' ? 'আমার সুডোকু যাচাই করো' : 'Check My Sudoku'}
        </button>

        {statusMsg && (
          <p className="mt-3 text-sm font-bold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2">
            {statusMsg}
          </p>
        )}
      </div>
    </GameArena>
  );
}

// ============================================================================
// 6. SIMPLE LOGIC PUZZLES
// ============================================================================
export function LogicPuzzlesGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('logic-puzzles', language);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const q = LOGIC_PUZZLES_BANK[step];

  const handleAnswer = (id: string) => {
    if (selected) return;
    setSelected(id);
    if (id === q.correctId) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
    } else {
      playGentleTone(280, 180);
    }
  };

  const handleNext = () => {
    if (step + 1 >= LOGIC_PUZZLES_BANK.length) {
      setCompleted(true);
      onFinish(score, LOGIC_PUZZLES_BANK.length);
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
      total={LOGIC_PUZZLES_BANK.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => {
        setStep(0);
        setScore(0);
        setSelected(null);
        setCompleted(false);
      }}
    >
      <div className="max-w-xl mx-auto text-center">
        <div className="p-6 rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 mb-6">
          <div className="text-4xl sm:text-5xl mb-3" aria-hidden="true">
            {q.visual}
          </div>
          <p className="font-display text-lg sm:text-xl font-extrabold text-slate-900">
            {q.prompt[language]}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {q.options.map((opt) => {
            const isRight = opt.id === q.correctId;
            const isPicked = selected === opt.id;
            let cls = 'bg-white border-slate-200 hover:border-[#D94A2B]';
            if (selected) {
              if (isRight) cls = 'bg-emerald-50 border-emerald-400';
              else if (isPicked) cls = 'bg-rose-50 border-rose-400';
              else cls = 'bg-slate-50 border-slate-200 opacity-60';
            }
            return (
              <button
                key={opt.id}
                type="button"
                disabled={!!selected}
                onClick={() => handleAnswer(opt.id)}
                className={`rounded-2xl border-2 p-4 flex items-center justify-center gap-3 font-bold text-base text-slate-800 transition-colors ${cls}`}
              >
                <span className="text-3xl" aria-hidden="true">
                  {opt.emoji}
                </span>
                <span>{opt.label[language]}</span>
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="mt-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-sm font-semibold text-slate-800 flex items-center gap-2 text-left">
              {selected === q.correctId ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-600 shrink-0" aria-hidden="true" />
              )}
              <span>{q.explanation[language]}</span>
            </span>
            <button
              type="button"
              onClick={handleNext}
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
