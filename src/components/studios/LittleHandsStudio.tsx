import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { GameDifficulty, Language, tText } from '../../types/learning';
import {
  BEAD_COLORS,
  BEAD_PATTERNS,
  computeTraceCoverage,
  evaluateBeadPattern,
  evaluatePinboardMatch,
  LITTLE_HANDS_ACTIVITIES,
  LittleHandsActivityId,
  OBJECT_PLACEMENT_SCENES,
  OUTLINE_PUZZLES,
  PATTERN_CHALLENGES,
  PENCIL_CONTROL_PATHS,
  PINBOARD_SPECS,
  PLAY_DOUGH_MOLDS,
  SCISSOR_CUT_SPECS,
  SHAPE_SORT_COUNTS,
  SORT_SHAPES,
  SortShapeType,
} from '../../data/littleHandsData';
import {
  ENCOURAGING_MESSAGES,
  StudioAgeGroup,
  StudioProgress,
} from '../../utils/studioProgress';
import { playCelebrationChime, playGentleTone, speakText } from '../../utils/speechAndAudio';
import { StudioProgressBanner } from './StudioProgressBanner';

interface LittleHandsStudioProps {
  language: Language;
  progress: StudioProgress;
  onChangeAgeGroup: (age: StudioAgeGroup) => void;
  onCompleteActivity: (activityId: string, difficulty: GameDifficulty, stars?: number) => void;
}

const DIFF_LABELS: Record<GameDifficulty, Record<Language, string>> = {
  easy: { en: 'Easy', hi: 'आसान', as: 'সহজ', bn: 'সহজ' },
  medium: { en: 'Medium', hi: 'मध्यम', as: 'মধ্যম', bn: 'মাঝারি' },
  hard: { en: 'Advanced', hi: 'उन्नत', as: 'উন্নত', bn: 'উন্নত' },
};

function RenderSimpleShape({
  type,
  color,
  size = 48,
  outlineOnly = false,
}: {
  type: SortShapeType;
  color: string;
  size?: number;
  outlineOnly?: boolean;
}) {
  const fill = outlineOnly ? 'none' : color;
  const stroke = outlineOnly ? '#94A3B8' : '#1E293B';
  const dash = outlineOnly ? '5 4' : undefined;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      {type === 'circle' && (
        <circle cx="32" cy="32" r="24" fill={fill} stroke={stroke} strokeWidth="3" strokeDasharray={dash} />
      )}
      {type === 'square' && (
        <rect x="10" y="10" width="44" height="44" rx="8" fill={fill} stroke={stroke} strokeWidth="3" strokeDasharray={dash} />
      )}
      {type === 'triangle' && (
        <polygon points="32,8 56,54 8,54" fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" strokeDasharray={dash} />
      )}
      {type === 'star' && (
        <polygon
          points="32,6 39,23 58,24 43,36 48,55 32,44 16,55 21,36 6,24 25,23"
          fill={fill}
          stroke={stroke}
          strokeWidth="3"
          strokeLinejoin="round"
          strokeDasharray={dash}
        />
      )}
      {type === 'heart' && (
        <path
          d="M32 54 C20 44 8 34 8 22 C8 13 15 8 22 8 C27 8 30 11 32 15 C34 11 37 8 42 8 C49 8 56 13 56 22 C56 34 44 44 32 54 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="3"
          strokeLinejoin="round"
          strokeDasharray={dash}
        />
      )}
      {type === 'diamond' && (
        <polygon points="32,6 56,32 32,58 8,32" fill={fill} stroke={stroke} strokeWidth="3" strokeLinejoin="round" strokeDasharray={dash} />
      )}
    </svg>
  );
}

// =========================================================================
// A. BEAD THREADING
// =========================================================================
function BeadThreadingGame({
  language,
  difficulty,
  onSuccess,
}: {
  language: Language;
  difficulty: GameDifficulty;
  onSuccess: () => void;
}) {
  const patterns = BEAD_PATTERNS[difficulty];
  const [patternIdx, setPatternIdx] = useState(0);
  const [placed, setPlaced] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const target = patterns[patternIdx % patterns.length];

  useEffect(() => {
    setPatternIdx(0);
    setPlaced([]);
    setFeedback(null);
    setCompleted(false);
  }, [difficulty]);

  const handleAddBead = (colorId: string) => {
    if (completed) return;
    const nextSlot = placed.length;
    if (target[nextSlot] === colorId) {
      const nextPlaced = [...placed, colorId];
      setPlaced(nextPlaced);
      playGentleTone(440 + nextSlot * 55, 160);
      setFeedback(null);
      if (evaluateBeadPattern(target, nextPlaced)) {
        setCompleted(true);
        playCelebrationChime();
        onSuccess();
      }
    } else {
      playGentleTone(260, 140);
      setFeedback(
        language === 'hi'
          ? 'पैटर्न के अगले रंग को ध्यान से देखें और फिर कोशिश करें!'
          : language === 'as'
          ? 'আৰ্হিৰ পৰৱৰ্তী ৰংটো ভালদৰে চাই আকৌ চেষ্টা কৰক!'
          : language === 'bn'
          ? 'প্যাটার্নের পরের রংটি মন দিয়ে দেখে আবার চেষ্টা করো!'
          : 'Look at the next bead colour in the pattern and try again!'
      );
    }
  };

  const handleNextPattern = () => {
    setPatternIdx((i) => (i + 1) % patterns.length);
    setPlaced([]);
    setCompleted(false);
    setFeedback(null);
  };

  const getColorHex = (id: string) => BEAD_COLORS.find((c) => c.id === id)?.hex ?? '#94A3B8';

  return (
    <div className="space-y-6">
      {/* Target Pattern Necklace */}
      <div className="rounded-2xl bg-[#FFFDF8] border border-pink-200 p-5">
        <p className="text-xs font-bold text-slate-500 mb-3">
          {language === 'hi'
            ? 'इस पैटर्न को बनाएँ:'
            : language === 'as'
            ? 'এই আৰ্হিটো বনাওক:'
            : language === 'bn'
            ? 'এই প্যাটার্নটি বানাও:'
            : 'Match this bead pattern:'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {target.map((cid, idx) => (
            <div
              key={`${cid}-${idx}`}
              className="w-11 h-11 rounded-full shadow-xs border-2 border-white flex items-center justify-center text-white text-xs font-bold"
              style={{ backgroundColor: getColorHex(cid) }}
            >
              {idx + 1}
            </div>
          ))}
        </div>
      </div>

      {/* String Drop Zone */}
      <div
        data-drop-zone="bead-string"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const cid = e.dataTransfer.getData('text/plain');
          if (cid) handleAddBead(cid);
        }}
        className="rounded-2xl bg-pink-50/60 border-2 border-dashed border-pink-300 p-6 relative"
      >
        <div className="h-1.5 bg-amber-400/70 rounded-full absolute left-8 right-8 top-1/2 -translate-y-1/2" aria-hidden="true" />
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 min-h-[60px]">
          {target.map((cid, idx) => {
            const filled = placed[idx];
            const isNext = idx === placed.length && !completed;
            return (
              <div
                key={`slot-${idx}`}
                className={`w-13 h-13 rounded-full flex items-center justify-center transition-transform ${
                  filled
                    ? 'scale-105 border-3 border-white shadow-sm'
                    : isNext
                    ? 'bg-white border-3 border-dashed border-pink-500 animate-pulse'
                    : 'bg-white/80 border-2 border-dashed border-slate-300'
                }`}
                style={filled ? { backgroundColor: getColorHex(filled) } : undefined}
              >
                {!filled && <span className="text-xs font-bold text-slate-400">{idx + 1}</span>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bead Bowl (Draggable + Touch-Drag + Tappable) */}
      <div>
        <p className="text-sm font-bold text-slate-700 mb-3 text-center">
          {language === 'hi'
            ? 'मोती को खींचें या टैप करें:'
            : language === 'as'
            ? 'মণিটো টানি আনক বা টেপ কৰক:'
            : language === 'bn'
            ? 'পুঁতিটি টেনে আনো বা ট্যাপ করো:'
            : 'Drag a bead onto the string or tap a bead:'}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {BEAD_COLORS.map((bead) => (
            <button
              key={bead.id}
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', bead.id)}
              onTouchEnd={(e) => {
                const touch = e.changedTouches[0];
                if (!touch) return;
                const hits = document.elementsFromPoint(touch.clientX, touch.clientY);
                if (hits.some((el) => el.getAttribute('data-drop-zone') === 'bead-string')) {
                  e.preventDefault();
                  handleAddBead(bead.id);
                }
              }}
              onClick={() => handleAddBead(bead.id)}
              className="min-w-[84px] min-h-[64px] px-4 py-3 rounded-2xl bg-white border-2 border-slate-200 hover:border-pink-400 hover:scale-105 active:scale-95 transition-all flex flex-col items-center gap-1.5 shadow-xs touch-manipulation"
            >
              <span
                className="w-9 h-9 rounded-full border-2 border-white shadow-xs"
                style={{ backgroundColor: bead.hex }}
                aria-hidden="true"
              />
              <span className="text-xs font-bold text-slate-800">{tText(bead.label, language)}</span>
            </button>
          ))}
        </div>
      </div>

      {feedback && (
        <p role="status" className="text-center text-sm font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-2xl py-3 px-4">
          {feedback}
        </p>
      )}

      {completed && (
        <div role="status" className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
            <p className="font-display text-lg font-extrabold text-emerald-950">
              {tText(ENCOURAGING_MESSAGES.general[1], language)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleNextPattern}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm"
          >
            <span>
              {language === 'hi' ? 'अगला पैटर्न' : language === 'as' ? 'পৰৱৰ্তী আৰ্হি' : language === 'bn' ? 'পরের প্যাটার্ন' : 'Next Pattern'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// B. SHAPE SORTING
// =========================================================================
function ShapeSortingGame({
  language,
  difficulty,
  onSuccess,
}: {
  language: Language;
  difficulty: GameDifficulty;
  onSuccess: () => void;
}) {
  const count = SHAPE_SORT_COUNTS[difficulty];
  const shapes = useMemo(() => SORT_SHAPES.slice(0, count), [count]);
  const [selected, setSelected] = useState<SortShapeType | null>(null);
  const [matched, setMatched] = useState<SortShapeType[]>([]);
  const [hint, setHint] = useState<string | null>(null);

  useEffect(() => {
    setSelected(null);
    setMatched([]);
    setHint(null);
  }, [difficulty]);

  const tryPlace = (pieceId: SortShapeType, slotId: SortShapeType) => {
    if (matched.includes(slotId)) return;
    if (pieceId === slotId) {
      const next = [...matched, slotId];
      setMatched(next);
      setSelected(null);
      setHint(null);
      playGentleTone(523.25 + next.length * 40, 170);
      if (next.length === shapes.length) {
        playCelebrationChime();
        onSuccess();
      }
    } else {
      playGentleTone(250, 140);
      setHint(
        language === 'hi'
          ? 'इस आकृति के किनारों को देखें और सही जगह चुनें!'
          : language === 'as'
          ? 'আকৃতিটোৰ কাষবোৰ ভালদৰে চাই মিল থকা ঠাই বাছক!'
          : language === 'bn'
          ? 'আকৃতিটির ধারগুলো দেখে মিল থাকা ঘরটি বেছে নাও!'
          : 'Look closely at the shape outline and try its matching spot!'
      );
    }
  };

  const remaining = shapes.filter((s) => !matched.includes(s.id));

  return (
    <div className="space-y-6">
      {/* Target Shape Board */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {shapes.map((slot) => {
          const isPlaced = matched.includes(slot.id);
          return (
            <button
              key={`slot-${slot.id}`}
              type="button"
              data-drop-shape={slot.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                const pid = e.dataTransfer.getData('text/plain') as SortShapeType;
                if (pid) tryPlace(pid, slot.id);
              }}
              onClick={() => {
                if (selected) tryPlace(selected, slot.id);
              }}
              className={`min-h-[120px] rounded-2xl border-2 p-4 flex flex-col items-center justify-center gap-2 transition-all ${
                isPlaced
                  ? 'bg-emerald-50 border-emerald-300'
                  : selected
                  ? 'bg-sky-50/70 border-dashed border-sky-400 hover:bg-sky-100/70'
                  : 'bg-[#FFFDF8] border-dashed border-slate-300'
              }`}
            >
              <RenderSimpleShape type={slot.id} color={slot.color} size={56} outlineOnly={!isPlaced} />
              <span className="text-sm font-bold text-slate-800">{tText(slot.label, language)}</span>
            </button>
          );
        })}
      </div>

      {/* Draggable / Tappable Shapes Tray */}
      {remaining.length > 0 ? (
        <div className="rounded-2xl bg-sky-50/60 border border-sky-200 p-4">
          <p className="text-xs font-bold text-slate-600 mb-3 text-center">
            {language === 'hi'
              ? 'आकृति खींचें या टैप करके सही खाने में रखें:'
              : language === 'as'
              ? 'আকৃতিটো টানি আনক বা টেপ কৰি সঠিক ঠাইত থওক:'
              : language === 'bn'
              ? 'আকৃতিটি টেনে আনো বা ট্যাপ করে সঠিক ঘরে বসাও:'
              : 'Drag a shape or tap it, then tap its matching outline:'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {remaining.map((item) => (
              <button
                key={`piece-${item.id}`}
                type="button"
                draggable
                onDragStart={(e) => e.dataTransfer.setData('text/plain', item.id)}
                onTouchEnd={(e) => {
                  const touch = e.changedTouches[0];
                  if (!touch) return;
                  const hits = document.elementsFromPoint(touch.clientX, touch.clientY);
                  const targetEl = hits.find((el) => el.hasAttribute('data-drop-shape'));
                  if (targetEl) {
                    const targetId = targetEl.getAttribute('data-drop-shape') as SortShapeType;
                    e.preventDefault();
                    tryPlace(item.id, targetId);
                  }
                }}
                onClick={() => setSelected(item.id)}
                className={`min-w-[88px] min-h-[82px] p-3 rounded-2xl bg-white border-2 transition-all flex flex-col items-center gap-1 touch-manipulation ${
                  selected === item.id
                    ? 'border-[#D94A2B] ring-2 ring-[#D94A2B]/30 scale-105'
                    : 'border-slate-200 hover:border-sky-400'
                }`}
              >
                <RenderSimpleShape type={item.id} color={item.color} size={46} />
                <span className="text-xs font-bold text-slate-700">{tText(item.label, language)}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div role="status" className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-lg font-extrabold text-emerald-950">
            🌟 {tText(ENCOURAGING_MESSAGES.general[1], language)}
          </p>
          <button
            type="button"
            onClick={() => setMatched([])}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-bold"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{language === 'bn' ? 'আবার খেলো' : language === 'hi' ? 'फिर खेलें' : language === 'as' ? 'আকৌ খেলক' : 'Play Again'}</span>
          </button>
        </div>
      )}

      {hint && <p role="status" className="text-center text-sm font-bold text-amber-800">{hint}</p>}
    </div>
  );
}

// =========================================================================
// C. PENCIL CONTROL & D. VIRTUAL SCISSOR PRACTICE (Shared Smooth Pointer Engine)
// =========================================================================
function PathTracingActivity({
  language,
  difficulty,
  mode,
  onSuccess,
}: {
  language: Language;
  difficulty: GameDifficulty;
  mode: 'pencil' | 'scissor';
  onSuccess: () => void;
}) {
  const items = useMemo(() => {
    if (mode === 'pencil') {
      const matching = PENCIL_CONTROL_PATHS.filter((p) => p.difficulty === difficulty);
      return matching.length > 0 ? matching : PENCIL_CONTROL_PATHS;
    }
    const matching = SCISSOR_CUT_SPECS.filter((p) => p.difficulty === difficulty);
    return matching.length > 0 ? matching : SCISSOR_CUT_SPECS;
  }, [difficulty, mode]);

  const [itemIdx, setItemIdx] = useState(0);
  const [visited, setVisited] = useState<Set<number>>(new Set());
  const [trail, setTrail] = useState<{ x: number; y: number }[]>([]);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);
  const [done, setDone] = useState(false);
  const drawingRef = useRef(false);
  const visitedRef = useRef<Set<number>>(new Set());
  const doneRef = useRef(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const activeItem = items[itemIdx % items.length];
  const checkpoints =
    mode === 'pencil'
      ? (activeItem as (typeof PENCIL_CONTROL_PATHS)[number]).checkpoints
      : (activeItem as (typeof SCISSOR_CUT_SPECS)[number]).points;

  useEffect(() => {
    setItemIdx(0);
    visitedRef.current = new Set();
    doneRef.current = false;
    setVisited(new Set());
    setTrail([]);
    setCursorPos(null);
    setDone(false);
  }, [difficulty, mode]);

  const resetCurrent = () => {
    visitedRef.current = new Set();
    doneRef.current = false;
    setVisited(new Set());
    setTrail([]);
    setCursorPos(null);
    setDone(false);
  };

  const handlePointer = (e: React.PointerEvent<SVGSVGElement>, isStart = false) => {
    if (!isStart && !drawingRef.current) return;
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 600;
    const y = ((e.clientY - rect.top) / rect.height) * 260;
    setCursorPos({ x, y });
    setTrail((prev) => [...prev.slice(-160), { x, y }]);

    const next = new Set(visitedRef.current);
    let changed = false;
    checkpoints.forEach((pt, idx) => {
      const dist = Math.hypot(pt.x - x, pt.y - y);
      if (dist <= 38 && !next.has(idx)) {
        next.add(idx);
        changed = true;
      }
    });
    if (changed) {
      visitedRef.current = next;
      setVisited(next);
      if (!doneRef.current && next.size >= Math.ceil(checkpoints.length * 0.85)) {
        doneRef.current = true;
        setDone(true);
        playCelebrationChime();
        onSuccess();
      }
    }
  };

  const coverage = computeTraceCoverage(checkpoints, visited);
  const titleText =
    mode === 'pencil'
      ? tText((activeItem as (typeof PENCIL_CONTROL_PATHS)[number]).label, language)
      : tText((activeItem as (typeof SCISSOR_CUT_SPECS)[number]).title, language);
  const bgTint =
    mode === 'scissor'
      ? (activeItem as (typeof SCISSOR_CUT_SPECS)[number]).paperColor
      : '#FFFDF8';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {items.map((it, idx) => (
            <button
              key={it.id}
              type="button"
              onClick={() => {
                setItemIdx(idx);
                resetCurrent();
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                idx === itemIdx % items.length
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
              }`}
            >
              {mode === 'pencil'
                ? tText((it as (typeof PENCIL_CONTROL_PATHS)[number]).label, language)
                : tText((it as (typeof SCISSOR_CUT_SPECS)[number]).title, language)}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-extrabold text-emerald-800 tabular-nums">{coverage}%</span>
          <button
            type="button"
            onClick={resetCurrent}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{language === 'bn' ? 'আবার করো' : language === 'hi' ? 'फिर करें' : language === 'as' ? 'আকৌ কৰক' : 'Retry'}</span>
          </button>
        </div>
      </div>

      {/* Interactive SVG Tracing / Virtual Cutting Surface */}
      <div
        className="rounded-3xl border-2 border-amber-200 overflow-hidden touch-none select-none"
        style={{ backgroundColor: bgTint }}
      >
        <svg
          ref={svgRef}
          viewBox="0 0 600 260"
          className="w-full h-[240px] sm:h-[280px] cursor-crosshair"
          aria-label={titleText}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            drawingRef.current = true;
            handlePointer(e, true);
          }}
          onPointerMove={(e) => handlePointer(e)}
          onPointerUp={() => {
            drawingRef.current = false;
          }}
          onPointerCancel={() => {
            drawingRef.current = false;
          }}
        >
          {/* Paper snip split effect when virtual scissor finishes */}
          {mode === 'scissor' && done && (
            <rect x="0" y="0" width="600" height="260" fill="#ECFDF5" opacity="0.55" />
          )}

          {/* Dotted guide line */}
          <path
            d={activeItem.svgPath}
            fill="none"
            stroke={mode === 'scissor' ? '#059669' : '#94A3B8'}
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="12 14"
          />

          {/* Checkpoints */}
          {checkpoints.map((pt, idx) => (
            <circle
              key={`cp-${idx}`}
              cx={pt.x}
              cy={pt.y}
              r={visited.has(idx) ? 10 : 7}
              fill={visited.has(idx) ? '#10B981' : idx === 0 ? '#22C55E' : '#FFFFFF'}
              stroke={visited.has(idx) ? '#047857' : '#64748B'}
              strokeWidth="2.5"
            />
          ))}

          {/* Child's drawn trail */}
          {trail.length > 1 && (
            <polyline
              points={trail.map((p) => `${p.x},${p.y}`).join(' ')}
              fill="none"
              stroke={mode === 'scissor' ? '#047857' : '#D94A2B'}
              strokeWidth={mode === 'scissor' ? '5' : '9'}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={mode === 'scissor' ? '8 6' : undefined}
            />
          )}

          {/* Start & End cheerful icons */}
          <text x={checkpoints[0].x - 14} y={checkpoints[0].y - 18} fontSize="26">
            {mode === 'pencil'
              ? (activeItem as (typeof PENCIL_CONTROL_PATHS)[number]).emojiStart
              : '✂️'}
          </text>
          <text
            x={checkpoints[checkpoints.length - 1].x - 12}
            y={checkpoints[checkpoints.length - 1].y - 18}
            fontSize="26"
          >
            {mode === 'pencil'
              ? (activeItem as (typeof PENCIL_CONTROL_PATHS)[number]).emojiEnd
              : '⭐'}
          </text>

          {/* Animated virtual scissors following finger */}
          {mode === 'scissor' && cursorPos && (
            <text x={cursorPos.x - 14} y={cursorPos.y + 10} fontSize="28">
              ✂️
            </text>
          )}
        </svg>
      </div>

      {done && (
        <div role="status" className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-lg font-extrabold text-emerald-950">
            ✨ {tText(ENCOURAGING_MESSAGES.tracing[0], language)}
          </p>
          <button
            type="button"
            onClick={() => {
              setItemIdx((i) => (i + 1) % items.length);
              resetCurrent();
            }}
            className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-bold"
          >
            {language === 'bn' ? 'পরের পথ' : language === 'hi' ? 'अगला रास्ता' : language === 'as' ? 'পৰৱৰ্তী পথ' : 'Next Path'}
          </button>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// E. PLAY DOUGH STUDIO
// =========================================================================
function PlayDoughActivity({
  language,
  difficulty,
  onSuccess,
}: {
  language: Language;
  difficulty: GameDifficulty;
  onSuccess: () => void;
}) {
  const molds = useMemo(() => {
    const filtered = PLAY_DOUGH_MOLDS.filter((m) => m.difficulty === difficulty);
    return filtered.length > 0 ? filtered : PLAY_DOUGH_MOLDS;
  }, [difficulty]);

  const [moldIdx, setMoldIdx] = useState(0);
  const [doughColor, setDoughColor] = useState('#F43F5E');
  const [filledDots, setFilledDots] = useState<Record<number, string>>({});
  const [done, setDone] = useState(false);

  const activeMold = molds[moldIdx % molds.length];

  useEffect(() => {
    setMoldIdx(0);
    setFilledDots({});
    setDone(false);
  }, [difficulty]);

  const handlePressDot = (idx: number) => {
    playGentleTone(360 + idx * 35, 130);
    const next = { ...filledDots, [idx]: doughColor };
    setFilledDots(next);
    if (!done && Object.keys(next).length >= activeMold.dots.length) {
      setDone(true);
      playCelebrationChime();
      onSuccess();
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {molds.map((m, i) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMoldIdx(i);
                setFilledDots({});
                setDone(false);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border ${
                i === moldIdx % molds.length
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-violet-50'
              }`}
            >
              {tText(m.label, language)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {BEAD_COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setDoughColor(c.hex)}
              aria-label={tText(c.label, language)}
              aria-pressed={doughColor === c.hex}
              className={`w-9 h-9 rounded-full border-3 transition-transform ${
                doughColor === c.hex ? 'border-slate-900 scale-110' : 'border-white shadow-xs'
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>

      {/* Play Dough Mat */}
      <div className="relative mx-auto max-w-md aspect-[4/3] rounded-3xl bg-[#FAF5FF] border-2 border-violet-200 overflow-hidden">
        {activeMold.dots.map((pt, idx) => {
          const placedHex = filledDots[idx];
          return (
            <button
              key={`dough-${idx}`}
              type="button"
              onClick={() => handlePressDot(idx)}
              aria-label={`Clay dot ${idx + 1}`}
              style={{
                left: `${pt.x}%`,
                top: `${pt.y}%`,
                backgroundColor: placedHex ?? '#FFFFFF',
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full transition-all duration-150 flex items-center justify-center ${
                placedHex
                  ? 'scale-110 border-3 border-white shadow-md'
                  : 'border-2 border-dashed border-violet-400 hover:scale-105'
              }`}
            >
              {!placedHex && <span className="text-xs font-bold text-violet-400">{idx + 1}</span>}
            </button>
          );
        })}
      </div>

      {done && (
        <div role="status" className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-lg font-extrabold text-emerald-950">
            🫧 {tText(activeMold.label, language)} — {tText(ENCOURAGING_MESSAGES.general[1], language)}
          </p>
          <button
            type="button"
            onClick={() => {
              setFilledDots({});
              setDone(false);
            }}
            className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-bold"
          >
            {language === 'bn' ? 'আবার গড়ো' : language === 'hi' ? 'फिर बनाएँ' : language === 'as' ? 'আকৌ গঢ়ক' : 'Sculpt Again'}
          </button>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// F. PATTERN BUILDING
// =========================================================================
function PatternBuildingActivity({
  language,
  difficulty,
  onSuccess,
}: {
  language: Language;
  difficulty: GameDifficulty;
  onSuccess: () => void;
}) {
  const rounds = PATTERN_CHALLENGES[difficulty];
  const [roundIdx, setRoundIdx] = useState(0);
  const [filled, setFilled] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const active = rounds[roundIdx % rounds.length];

  useEffect(() => {
    setRoundIdx(0);
    setFilled([]);
    setFeedback(null);
    setDone(false);
  }, [difficulty]);

  const handlePick = (choice: string) => {
    if (done) return;
    const expected = active.answers[filled.length];
    if (choice === expected) {
      const next = [...filled, choice];
      setFilled(next);
      setFeedback(null);
      playGentleTone(560, 150);
      if (next.length === active.answers.length) {
        setDone(true);
        playCelebrationChime();
        onSuccess();
      }
    } else {
      playGentleTone(260, 140);
      setFeedback(
        language === 'hi'
          ? 'क्रम को फिर से पढ़ें — आप बिल्कुल करीब हैं!'
          : language === 'as'
          ? 'ক্ৰমটো আকৌ পঢ়ি চাওক — আপুনি প্ৰায় পাৰিছে!'
          : language === 'bn'
          ? 'ক্রমটি আরেকবার দেখো — তুমি প্রায় পেরেছ!'
          : 'Say the pattern out loud and try the next piece!'
      );
    }
  };

  let slotCounter = 0;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-[#FFFDF8] border border-orange-200 p-6 flex flex-wrap items-center justify-center gap-3">
        {active.sequence.map((token, idx) => {
          if (token === '?') {
            const val = filled[slotCounter];
            slotCounter += 1;
            return (
              <div
                key={`seq-${idx}`}
                className={`w-15 h-15 rounded-2xl border-2 flex items-center justify-center text-3xl ${
                  val
                    ? 'bg-emerald-50 border-emerald-400'
                    : 'bg-white border-dashed border-orange-400 text-orange-400 font-extrabold'
                }`}
              >
                {val ?? '?'}
              </div>
            );
          }
          return (
            <div
              key={`seq-${idx}`}
              className="w-15 h-15 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-3xl"
            >
              {token}
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {active.choices.map((ch) => (
          <button
            key={ch}
            type="button"
            onClick={() => handlePick(ch)}
            className="w-18 h-18 rounded-2xl bg-white border-2 border-slate-200 hover:border-orange-400 hover:scale-105 text-4xl flex items-center justify-center shadow-xs transition-all"
          >
            {ch}
          </button>
        ))}
      </div>

      {feedback && <p role="status" className="text-center text-sm font-bold text-amber-800">{feedback}</p>}

      {done && (
        <div role="status" className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-lg font-extrabold text-emerald-950">
            🌈 {tText(ENCOURAGING_MESSAGES.general[1], language)}
          </p>
          <button
            type="button"
            onClick={() => {
              setRoundIdx((i) => (i + 1) % rounds.length);
              setFilled([]);
              setDone(false);
            }}
            className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-bold"
          >
            {language === 'bn' ? 'পরের প্যাটার্ন' : language === 'hi' ? 'अगला पैटर्न' : language === 'as' ? 'পৰৱৰ্তী আৰ্হি' : 'Next Pattern'}
          </button>
        </div>
      )}
    </div>
  );
}

// =========================================================================
// G. PINBOARD PATTERNS
// =========================================================================
function PinboardPatternsActivity({
  language,
  difficulty,
  onSuccess,
}: {
  language: Language;
  difficulty: GameDifficulty;
  onSuccess: () => void;
}) {
  const spec = PINBOARD_SPECS.find((p) => p.difficulty === difficulty) ?? PINBOARD_SPECS[0];
  const [activeColor, setActiveColor] = useState<string>('#F43F5E');
  const [board, setBoard] = useState<(string | null)[]>(() => new Array(spec.size * spec.size).fill(null));
  const [done, setDone] = useState(false);

  useEffect(() => {
    setBoard(new Array(spec.size * spec.size).fill(null));
    setDone(false);
  }, [spec.id, spec.size]);

  const palette = Array.from(new Set(spec.grid.filter((c): c is string => Boolean(c))));

  useEffect(() => {
    if (palette.length > 0 && !palette.includes(activeColor)) {
      setActiveColor(palette[0]);
    }
  }, [spec.id]);

  const handleTapHole = (idx: number) => {
    const next = [...board];
    next[idx] = next[idx] === activeColor ? null : activeColor;
    setBoard(next);
    playGentleTone(480, 120);
    if (!done && evaluatePinboardMatch(spec.grid, next)) {
      setDone(true);
      playCelebrationChime();
      onSuccess();
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-600">
            {language === 'bn' ? 'পেগের রং:' : language === 'hi' ? 'पेग रंग:' : language === 'as' ? 'পেগৰ ৰং:' : 'Peg Colour:'}
          </span>
          {palette.map((hex) => (
            <button
              key={hex}
              type="button"
              onClick={() => setActiveColor(hex)}
              aria-pressed={activeColor === hex}
              className={`w-10 h-10 rounded-full border-3 transition-transform ${
                activeColor === hex ? 'border-slate-900 scale-110' : 'border-white shadow-xs'
              }`}
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setBoard(new Array(spec.size * spec.size).fill(null));
            setDone(false);
          }}
          className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
        >
          {language === 'bn' ? 'মুছে ফেলো' : language === 'hi' ? 'साफ़ करें' : language === 'as' ? 'মচি পেলাওক' : 'Clear Board'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Reference Pattern */}
        <div className="rounded-2xl bg-[#FFFDF8] border border-teal-200 p-5 text-center">
          <p className="text-xs font-bold text-slate-500 mb-3">
            {tText(spec.title, language)}
          </p>
          <div
            className="grid gap-2 mx-auto max-w-[220px]"
            style={{ gridTemplateColumns: `repeat(${spec.size}, minmax(0, 1fr))` }}
          >
            {spec.grid.map((cell, i) => (
              <div
                key={`ref-${i}`}
                className="aspect-square rounded-full border border-slate-200 flex items-center justify-center bg-white"
              >
                {cell ? (
                  <span className="w-4/5 h-4/5 rounded-full shadow-xs" style={{ backgroundColor: cell }} />
                ) : (
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Child's Interactive Pinboard */}
        <div className="rounded-2xl bg-teal-50/70 border-2 border-teal-300 p-5 text-center">
          <p className="text-xs font-bold text-teal-900 mb-3">
            {language === 'bn' ? 'তোমার পিনবোর্ড (ট্যাপ করো):' : language === 'hi' ? 'आपका पिनबोर्ड (टैप करें):' : language === 'as' ? 'আপোনাৰ পিনবৰ্ড (টেপ কৰক):' : 'Your Pinboard (Tap holes):'}
          </p>
          <div
            className="grid gap-2 mx-auto max-w-[260px]"
            style={{ gridTemplateColumns: `repeat(${spec.size}, minmax(0, 1fr))` }}
          >
            {board.map((cell, i) => (
              <button
                key={`peg-${i}`}
                type="button"
                onClick={() => handleTapHole(i)}
                aria-label={`Peg hole ${i + 1}`}
                className="aspect-square min-h-[44px] rounded-full bg-white border-2 border-teal-200 hover:border-teal-500 flex items-center justify-center transition-transform active:scale-95"
              >
                {cell ? (
                  <span className="w-4/5 h-4/5 rounded-full shadow-sm" style={{ backgroundColor: cell }} />
                ) : (
                  <span className="w-3 h-3 rounded-full bg-slate-200" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {done && (
        <div role="status" className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-center font-display text-lg font-extrabold text-emerald-950">
          📌 {tText(ENCOURAGING_MESSAGES.general[1], language)}
        </div>
      )}
    </div>
  );
}

// =========================================================================
// H. DRAG & DROP OUTLINE PUZZLES + I. OBJECT PLACEMENT
// =========================================================================
function DragDropOutlineActivity({
  language,
  difficulty,
  onSuccess,
}: {
  language: Language;
  difficulty: GameDifficulty;
  onSuccess: () => void;
}) {
  const puzzle = OUTLINE_PUZZLES[difficulty];
  const [selected, setSelected] = useState<string | null>(null);
  const [placed, setPlaced] = useState<string[]>([]);

  useEffect(() => {
    setSelected(null);
    setPlaced([]);
  }, [difficulty]);

  const placePiece = (pieceId: string, targetId: string) => {
    if (placed.includes(targetId)) return;
    if (pieceId === targetId) {
      const next = [...placed, targetId];
      setPlaced(next);
      setSelected(null);
      playGentleTone(540 + next.length * 35, 160);
      if (next.length === puzzle.pieces.length) {
        playCelebrationChime();
        onSuccess();
      }
    } else {
      playGentleTone(250, 120);
    }
  };

  const unplaced = puzzle.pieces.filter((p) => !placed.includes(p.id));

  return (
    <div className="space-y-5">
      <p className="text-sm font-bold text-indigo-900">{tText(puzzle.sceneTitle, language)}</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {puzzle.pieces.map((p) => {
          const isPlaced = placed.includes(p.id);
          return (
            <button
              key={`out-${p.id}`}
              type="button"
              data-drop-outline={p.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                placePiece(e.dataTransfer.getData('text/plain'), p.id);
              }}
              onClick={() => {
                if (selected) placePiece(selected, p.id);
              }}
              className={`min-h-[110px] rounded-2xl border-2 p-4 flex flex-col items-center justify-center gap-1.5 transition-all ${
                isPlaced
                  ? 'bg-emerald-50 border-emerald-300'
                  : 'bg-indigo-50/40 border-dashed border-indigo-300 hover:bg-indigo-50'
              }`}
            >
              <span
                className={`text-5xl transition-all ${isPlaced ? '' : 'grayscale opacity-25'}`}
                aria-hidden="true"
              >
                {p.emoji}
              </span>
              <span className="text-xs font-bold text-slate-700">{tText(p.label, language)}</span>
            </button>
          );
        })}
      </div>

      {unplaced.length > 0 ? (
        <div className="flex flex-wrap items-center justify-center gap-3 p-4 rounded-2xl bg-[#FFFDF8] border border-indigo-200">
          {unplaced.map((p) => (
            <button
              key={`drag-${p.id}`}
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', p.id)}
              onTouchEnd={(e) => {
                const touch = e.changedTouches[0];
                if (!touch) return;
                const hits = document.elementsFromPoint(touch.clientX, touch.clientY);
                const targetEl = hits.find((el) => el.hasAttribute('data-drop-outline'));
                if (targetEl) {
                  e.preventDefault();
                  placePiece(p.id, targetEl.getAttribute('data-drop-outline') || '');
                }
              }}
              onClick={() => setSelected(p.id)}
              className={`min-w-[84px] min-h-[76px] p-3 rounded-2xl bg-white border-2 flex flex-col items-center gap-1 transition-all touch-manipulation ${
                selected === p.id
                  ? 'border-[#D94A2B] scale-105 shadow-sm'
                  : 'border-slate-200 hover:border-indigo-400'
              }`}
            >
              <span className="text-4xl" aria-hidden="true">{p.emoji}</span>
              <span className="text-xs font-bold text-slate-700">{tText(p.label, language)}</span>
            </button>
          ))}
        </div>
      ) : (
        <div role="status" className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-center justify-between gap-3">
          <p className="font-display text-lg font-extrabold text-emerald-950">
            🧩 {tText(ENCOURAGING_MESSAGES.general[1], language)}
          </p>
          <button
            type="button"
            onClick={() => setPlaced([])}
            className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-bold"
          >
            {language === 'bn' ? 'আবার খেলো' : language === 'hi' ? 'फिर खेलें' : language === 'as' ? 'আকৌ খেলক' : 'Replay'}
          </button>
        </div>
      )}
    </div>
  );
}

function ObjectPlacementActivity({
  language,
  difficulty,
  onSuccess,
}: {
  language: Language;
  difficulty: GameDifficulty;
  onSuccess: () => void;
}) {
  const scene = OBJECT_PLACEMENT_SCENES[difficulty];
  const [selectedObj, setSelectedObj] = useState<string | null>(null);
  const [placedMap, setPlacedMap] = useState<Record<string, string[]>>({});
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    setSelectedObj(null);
    setPlacedMap({});
    setFeedback(null);
  }, [difficulty]);

  const placedIds = Object.values(placedMap).flat();
  const remaining = scene.objects.filter((o) => !placedIds.includes(o.id));

  const placeIntoZone = (objId: string, zoneId: string) => {
    const obj = scene.objects.find((o) => o.id === objId);
    if (!obj || placedIds.includes(objId)) return;
    if (obj.zoneId === zoneId) {
      const next = {
        ...placedMap,
        [zoneId]: [...(placedMap[zoneId] ?? []), objId],
      };
      setPlacedMap(next);
      setSelectedObj(null);
      setFeedback(null);
      playGentleTone(580, 150);
      if (Object.values(next).flat().length === scene.objects.length) {
        playCelebrationChime();
        onSuccess();
      }
    } else {
      playGentleTone(250, 130);
      setFeedback(
        language === 'bn'
          ? 'এই জিনিসটি কোথায় সবচেয়ে ভালো মানাবে? আরেকটি জায়গা দেখো!'
          : language === 'hi'
          ? 'यह चीज़ कहाँ सबसे सही रहेगी? दूसरी जगह आज़माएँ!'
          : language === 'as'
          ? 'এই বস্তুটো ক’ত থাকিব লাগে? আন এটা ঠাই চেষ্টা কৰক!'
          : 'Where does this item belong? Try another cosy spot!'
      );
    }
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {scene.zones.map((zone) => {
          const itemsHere = (placedMap[zone.id] ?? [])
            .map((id) => scene.objects.find((o) => o.id === id))
            .filter(Boolean);
          return (
            <button
              key={zone.id}
              type="button"
              data-drop-place={zone.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                placeIntoZone(e.dataTransfer.getData('text/plain'), zone.id);
              }}
              onClick={() => {
                if (selectedObj) placeIntoZone(selectedObj, zone.id);
              }}
              className={`min-h-[126px] rounded-2xl ${zone.pastelBg} border-2 border-dashed border-slate-300 hover:border-amber-500 p-4 text-left flex flex-col justify-between transition-colors`}
            >
              <div className="flex items-center gap-2">
                <span className="text-3xl" aria-hidden="true">{zone.emoji}</span>
                <span className="font-display text-base font-extrabold text-slate-900">
                  {tText(zone.label, language)}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 mt-3 min-h-[38px]">
                {itemsHere.map((o) => (
                  <span key={o!.id} className="text-3xl" title={tText(o!.label, language)}>
                    {o!.emoji}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>

      {remaining.length > 0 ? (
        <div className="flex flex-wrap items-center justify-center gap-3 p-4 rounded-2xl bg-[#FFFDF8] border border-yellow-300">
          {remaining.map((obj) => (
            <button
              key={obj.id}
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', obj.id)}
              onTouchEnd={(e) => {
                const touch = e.changedTouches[0];
                if (!touch) return;
                const hits = document.elementsFromPoint(touch.clientX, touch.clientY);
                const targetEl = hits.find((el) => el.hasAttribute('data-drop-place'));
                if (targetEl) {
                  e.preventDefault();
                  placeIntoZone(obj.id, targetEl.getAttribute('data-drop-place') || '');
                }
              }}
              onClick={() => setSelectedObj(obj.id)}
              className={`min-w-[84px] min-h-[76px] p-3 rounded-2xl bg-white border-2 flex flex-col items-center gap-1 transition-all touch-manipulation ${
                selectedObj === obj.id
                  ? 'border-[#D94A2B] scale-105'
                  : 'border-slate-200 hover:border-amber-400'
              }`}
            >
              <span className="text-3xl" aria-hidden="true">{obj.emoji}</span>
              <span className="text-xs font-bold text-slate-700">{tText(obj.label, language)}</span>
            </button>
          ))}
        </div>
      ) : (
        <div role="status" className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex items-center justify-between gap-3">
          <p className="font-display text-lg font-extrabold text-emerald-950">
            🧺 {tText(ENCOURAGING_MESSAGES.general[1], language)}
          </p>
          <button
            type="button"
            onClick={() => setPlacedMap({})}
            className="px-4 py-2 rounded-xl bg-emerald-700 text-white text-sm font-bold"
          >
            {language === 'bn' ? 'আবার সাজাও' : language === 'hi' ? 'फिर सजाएँ' : language === 'as' ? 'আকৌ সজাওক' : 'Arrange Again'}
          </button>
        </div>
      )}

      {feedback && <p role="status" className="text-center text-sm font-bold text-amber-800">{feedback}</p>}
    </div>
  );
}

// =========================================================================
// J. HAND-EYE COORDINATION (Calm, No-Countdown Floating Shape Catcher)
// =========================================================================
interface FloatingShape {
  uid: number;
  shape: SortShapeType;
  color: string;
  x: number; // %
  y: number; // %
  speed: number;
}

function HandEyeCatchActivity({
  language,
  difficulty,
  onSuccess,
}: {
  language: Language;
  difficulty: GameDifficulty;
  onSuccess: () => void;
}) {
  const goalCount = difficulty === 'easy' ? 5 : difficulty === 'medium' ? 7 : 9;
  const targetShape = useMemo(
    () => SORT_SHAPES[difficulty === 'easy' ? 3 : difficulty === 'medium' ? 0 : 4],
    [difficulty]
  );

  const [caught, setCaught] = useState(0);
  const [items, setItems] = useState<FloatingShape[]>([]);
  const [done, setDone] = useState(false);
  const nextUid = useRef(1);

  useEffect(() => {
    setCaught(0);
    setDone(false);
    const seed: FloatingShape[] = Array.from({ length: 6 }, (_, i) => {
      const s = i % 2 === 0 ? targetShape : SORT_SHAPES[(i + 1) % SORT_SHAPES.length];
      return {
        uid: nextUid.current++,
        shape: s.id,
        color: s.color,
        x: 12 + ((i * 15) % 76),
        y: 12 + ((i * 18) % 68),
        speed: difficulty === 'easy' ? 0.45 : difficulty === 'medium' ? 0.7 : 0.95,
      };
    });
    setItems(seed);
  }, [difficulty, targetShape]);

  useEffect(() => {
    if (done) return;
    const timer = window.setInterval(() => {
      setItems((prev) =>
        prev.map((it) => {
          const ny = it.y + it.speed;
          if (ny > 86) {
            return { ...it, y: 6, x: 10 + Math.floor(Math.random() * 80) };
          }
          return { ...it, y: ny };
        })
      );
    }, 60);
    return () => window.clearInterval(timer);
  }, [done]);

  const handleCatch = (item: FloatingShape) => {
    if (done) return;
    if (item.shape === targetShape.id) {
      playGentleTone(620, 150);
      setItems((prev) =>
        prev.map((it) =>
          it.uid === item.uid
            ? { ...it, y: 6, x: 10 + Math.floor(Math.random() * 80) }
            : it
        )
      );
      const next = caught + 1;
      setCaught(next);
      if (next >= goalCount) {
        setDone(true);
        playCelebrationChime();
        onSuccess();
      }
    } else {
      playGentleTone(280, 110);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-cyan-50 border border-cyan-200 px-4 py-3">
        <div className="flex items-center gap-3">
          <RenderSimpleShape type={targetShape.id} color={targetShape.color} size={36} />
          <p className="text-sm font-extrabold text-slate-900">
            {language === 'bn'
              ? `ধরো: ${tText(targetShape.label, language)}`
              : language === 'hi'
              ? `पकड़ें: ${tText(targetShape.label, language)}`
              : language === 'as'
              ? `ধৰক: ${tText(targetShape.label, language)}`
              : `Tap to catch: ${tText(targetShape.label, language)}`}
          </p>
        </div>
        <span className="font-display text-base font-extrabold text-cyan-900 tabular-nums">
          ⭐ {caught} / {goalCount}
        </span>
      </div>

      <div className="relative h-[300px] rounded-3xl bg-gradient-to-b from-[#ECFEFF] to-[#FFFDF8] border-2 border-cyan-200 overflow-hidden">
        {items.map((it) => (
          <button
            key={it.uid}
            type="button"
            onClick={() => handleCatch(it)}
            aria-label={`Catch ${it.shape}`}
            style={{ left: `${it.x}%`, top: `${it.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 w-15 h-15 rounded-2xl bg-white/90 border border-cyan-200 shadow-xs hover:scale-110 active:scale-95 flex items-center justify-center transition-transform"
          >
            <RenderSimpleShape type={it.shape} color={it.color} size={42} />
          </button>
        ))}

        {done && (
          <div className="absolute inset-0 bg-white/85 flex flex-col items-center justify-center gap-3 p-6 text-center">
            <p className="font-display text-2xl font-extrabold text-emerald-900">
              🎯 {tText(ENCOURAGING_MESSAGES.general[1], language)}
            </p>
            <button
              type="button"
              onClick={() => {
                setCaught(0);
                setDone(false);
              }}
              className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white text-sm font-bold"
            >
              {language === 'bn' ? 'আবার খেলো' : language === 'hi' ? 'फिर खेलें' : language === 'as' ? 'আকৌ খেলক' : 'Play Again'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// =========================================================================
// MAIN LITTLE HANDS STUDIO SHELL
// =========================================================================
export function LittleHandsStudio({
  language,
  progress,
  onChangeAgeGroup,
  onCompleteActivity,
}: LittleHandsStudioProps) {
  const [activeId, setActiveId] = useState<LittleHandsActivityId | null>(null);
  const [difficulty, setDifficulty] = useState<GameDifficulty>('easy');

  const activeMeta = LITTLE_HANDS_ACTIVITIES.find((a) => a.id === activeId) ?? null;

  const handleSuccess = () => {
    if (!activeId) return;
    onCompleteActivity(activeId, difficulty, 3);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="space-y-4">
        <div>
          <p className="text-xs font-bold text-rose-700 mb-1">
            {language === 'hi'
              ? 'फाइन मोटर और पेंसिल तैयारी · 10 गतिविधियाँ'
              : language === 'as'
              ? 'ফাইন মটৰ আৰু পেঞ্চিল প্ৰস্তুতি · ১০টা কাৰ্যকলাপ'
              : language === 'bn'
              ? 'ফাইন মোটর ও পেন্সিল প্রস্তুতি · ১০টি অ্যাক্টিভিটি'
              : 'Fine Motor & Pencil Readiness · 10 Interactive Activities'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            {language === 'hi'
              ? 'नन्हे हाथ स्टूडियो (Little Hands Studio)'
              : language === 'as'
              ? 'কণমানি হাত ষ্টুডিঅ’ (Little Hands Studio)'
              : language === 'bn'
              ? 'ছোট্ট হাতের স্টুডিও (Little Hands Studio)'
              : 'Little Hands Studio'}
          </h1>
          <p className="mt-2 text-base text-slate-600 max-w-2xl">
            {language === 'hi'
              ? 'उँगलियों का नियंत्रण, हाथ-आँख तालमेल और एकाग्रता बढ़ाने के लिए शांत, बिना टाइमर वाले खेल।'
              : language === 'as'
              ? 'আঙুলিৰ নিয়ন্ত্ৰণ, হাত-চকুৰ সমন্বয় আৰু মনোযোগ বঢ়াবলৈ শান্ত, সময়-চাপবিহীন খেল।'
              : language === 'bn'
              ? 'আঙুলের নিয়ন্ত্রণ, হাত-চোখের সমন্বয় ও মনোযোগ বাড়াতে শান্ত, কোনো সময়ের চাপ ছাড়া মজার অ্যাক্টিভিটি।'
              : 'Calm, no-countdown fine motor activities that strengthen finger control, hand-eye coordination, focus, and pencil readiness.'}
          </p>
        </div>

        <StudioProgressBanner
          language={language}
          progress={progress}
          onChangeAgeGroup={onChangeAgeGroup}
        />
      </header>

      {activeMeta ? (
        <section className="bg-white rounded-3xl border border-amber-200/90 p-5 sm:p-8 space-y-6 shadow-xs">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <button
              type="button"
              onClick={() => setActiveId(null)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>
                {language === 'bn' ? 'সব অ্যাক্টিভিটি' : language === 'hi' ? 'सभी गतिविधियाँ' : language === 'as' ? 'সকলো কাৰ্যকলাপ' : 'All Activities'}
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {(['easy', 'medium', 'hard'] as GameDifficulty[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDifficulty(d)}
                  aria-pressed={difficulty === d}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    difficulty === d
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
                  }`}
                >
                  {DIFF_LABELS[d][language]}
                </button>
              ))}
              <button
                type="button"
                onClick={() => speakText(tText(activeMeta.audioInstruction, language), language, 0.88)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold"
              >
                <Volume2 className="w-4 h-4" />
                <span>{language === 'bn' ? 'নির্দেশ শোনো' : language === 'hi' ? 'सुनें' : language === 'as' ? 'শুনক' : 'Listen'}</span>
              </button>
            </div>
          </div>

          {/* Activity Title & Calm Guidance */}
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2.5">
              <span aria-hidden="true">{activeMeta.emoji}</span>
              <span>{tText(activeMeta.title, language)}</span>
            </h2>
            <p className="mt-1 text-sm sm:text-base text-slate-600">
              {tText(activeMeta.audioInstruction, language)}
            </p>
          </div>

          {/* Active Interactive Engine */}
          {activeMeta.id === 'bead-threading' && (
            <BeadThreadingGame language={language} difficulty={difficulty} onSuccess={handleSuccess} />
          )}
          {activeMeta.id === 'shape-sorting' && (
            <ShapeSortingGame language={language} difficulty={difficulty} onSuccess={handleSuccess} />
          )}
          {activeMeta.id === 'pencil-control' && (
            <PathTracingActivity language={language} difficulty={difficulty} mode="pencil" onSuccess={handleSuccess} />
          )}
          {activeMeta.id === 'scissor-practice' && (
            <PathTracingActivity language={language} difficulty={difficulty} mode="scissor" onSuccess={handleSuccess} />
          )}
          {activeMeta.id === 'play-dough' && (
            <PlayDoughActivity language={language} difficulty={difficulty} onSuccess={handleSuccess} />
          )}
          {activeMeta.id === 'pattern-building' && (
            <PatternBuildingActivity language={language} difficulty={difficulty} onSuccess={handleSuccess} />
          )}
          {activeMeta.id === 'pinboard-patterns' && (
            <PinboardPatternsActivity language={language} difficulty={difficulty} onSuccess={handleSuccess} />
          )}
          {activeMeta.id === 'drag-drop-puzzle' && (
            <DragDropOutlineActivity language={language} difficulty={difficulty} onSuccess={handleSuccess} />
          )}
          {activeMeta.id === 'object-placement' && (
            <ObjectPlacementActivity language={language} difficulty={difficulty} onSuccess={handleSuccess} />
          )}
          {activeMeta.id === 'hand-eye-catch' && (
            <HandEyeCatchActivity language={language} difficulty={difficulty} onSuccess={handleSuccess} />
          )}
        </section>
      ) : (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {LITTLE_HANDS_ACTIVITIES.map((act) => {
            const doneCount = (['easy', 'medium', 'hard'] as GameDifficulty[]).reduce(
              (sum, d) => sum + (progress.completedFineMotor[`${act.id}:${d}`] ?? 0),
              0
            );
            return (
              <article
                key={act.id}
                className={`rounded-3xl ${act.pastelBg} border ${act.borderClass} p-6 flex flex-col justify-between transition-all hover:-translate-y-0.5 hover:shadow-sm`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <span className="w-14 h-14 rounded-2xl bg-white border border-white/80 shadow-xs flex items-center justify-center text-3xl" aria-hidden="true">
                      {act.emoji}
                    </span>
                    <span className="text-xs font-bold text-slate-600 tabular-nums">
                      {tText(act.ageTag, language)}
                      {doneCount > 0 ? ` · ⭐ ${doneCount}` : ''}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-extrabold text-slate-900">
                    {act.code}. {tText(act.title, language)}
                  </h2>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                    {tText(act.shortDesc, language)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveId(act.id)}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-sm transition-colors"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'अभ्यास शुरू करें'
                      : language === 'as'
                      ? 'অনুশীলন আৰম্ভ কৰক'
                      : language === 'bn'
                      ? 'অনুশীলন শুরু করো'
                      : 'Start Activity'}
                  </span>
                </button>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}
