import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Eraser, HelpCircle, Sparkles } from 'lucide-react';
import { GameId, Language } from '../../types/learning';
import { TRANSLATIONS } from '../../i18n/translations';
import {
  createMemoryDeck,
  getWordMatchPairs,
  isMemoryPairMatch,
} from '../../utils/gameLogic';
import { GameArena } from './GameArena';

interface SharedActivityProps {
  language: Language;
  bestScore?: number;
  onBack: () => void;
  onComplete: (gameId: GameId, score: number, total: number) => void;
}

/** 7. Word Matching Game */
export function WordMatchingGame({
  language,
  bestScore,
  onBack,
  onComplete,
}: SharedActivityProps) {
  const t = TRANSLATIONS[language];
  const pairs = useMemo(() => getWordMatchPairs(language), [language]);
  // Stable shuffled right-hand column
  const shuffledWords = useMemo(() => {
    return [pairs[2], pairs[4], pairs[0], pairs[3], pairs[1]].filter(Boolean);
  }, [pairs]);

  const [selectedPictureId, setSelectedPictureId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<'match' | 'miss' | null>(null);
  const [completed, setCompleted] = useState(false);

  const handleWordClick = (wordId: string) => {
    if (!selectedPictureId || matchedIds.includes(wordId)) return;
    if (selectedPictureId === wordId) {
      const nextMatched = [...matchedIds, wordId];
      setMatchedIds(nextMatched);
      setSelectedPictureId(null);
      setFeedback('match');
      if (nextMatched.length === pairs.length) {
        const finalScore = Math.max(1, pairs.length - Math.min(mistakes, pairs.length - 1));
        setCompleted(true);
        onComplete('word-matching', finalScore, pairs.length);
      }
    } else {
      setMistakes((m) => m + 1);
      setFeedback('miss');
    }
  };

  const handleRestart = () => {
    setSelectedPictureId(null);
    setMatchedIds([]);
    setMistakes(0);
    setFeedback(null);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={t.games['word-matching'].title}
      instruction={t.games['word-matching'].instruction}
      ageRange={t.games['word-matching'].ageRange}
      categoryLabel={t.games['word-matching'].categoryLabel}
      score={matchedIds.length}
      total={pairs.length}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
    >
      <p className="text-sm font-bold text-slate-700 mb-4 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5">
        {selectedPictureId ? t.gameUi.pickWordPrompt : t.gameUi.pickPicturePrompt}
      </p>

      <div className="grid grid-cols-2 gap-4 sm:gap-8">
        {/* Left Column: Pictures */}
        <div className="space-y-3">
          {pairs.map((pair) => {
            const isMatched = matchedIds.includes(pair.id);
            const isSelected = selectedPictureId === pair.id;
            return (
              <button
                key={`pic-${pair.id}`}
                type="button"
                disabled={isMatched}
                onClick={() => {
                  setSelectedPictureId(pair.id);
                  setFeedback(null);
                }}
                aria-pressed={isSelected}
                aria-label={pair.hint}
                className={`w-full min-h-[72px] px-4 py-3 rounded-2xl border-2 flex items-center justify-between gap-3 transition-all ${
                  isMatched
                    ? 'bg-emerald-50 border-emerald-300 opacity-75 cursor-default'
                    : isSelected
                    ? 'bg-sky-50 border-sky-500 ring-2 ring-sky-200'
                    : 'bg-white border-slate-200 hover:border-sky-300 hover:bg-sky-50/40'
                }`}
              >
                <span className="text-4xl" aria-hidden="true">
                  {pair.emoji}
                </span>
                <span className="text-xs sm:text-sm text-slate-600 text-right font-medium">
                  {pair.hint}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Column: Words */}
        <div className="space-y-3">
          {shuffledWords.map((pair) => {
            const isMatched = matchedIds.includes(pair.id);
            return (
              <button
                key={`word-${pair.id}`}
                type="button"
                disabled={isMatched}
                onClick={() => handleWordClick(pair.id)}
                className={`w-full min-h-[72px] px-4 py-3 rounded-2xl border-2 font-display text-xl sm:text-2xl font-extrabold flex items-center justify-center gap-2 transition-all ${
                  isMatched
                    ? 'bg-emerald-600 text-white border-emerald-700 cursor-default'
                    : 'bg-white text-slate-900 border-slate-200 hover:border-amber-400 hover:bg-amber-50'
                }`}
              >
                <span>{pair.word}</span>
                {isMatched && <CheckCircle2 className="w-5 h-5" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-5 p-4 rounded-2xl border flex items-center gap-3 text-sm font-bold ${
            feedback === 'match'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          {feedback === 'match' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
          ) : (
            <HelpCircle className="w-5 h-5 text-amber-600 shrink-0" aria-hidden="true" />
          )}
          <span>
            {feedback === 'match' ? t.gameUi.correctFeedback : t.gameUi.tryAgainFeedback}
          </span>
        </div>
      )}
    </GameArena>
  );
}

/** 8. Memory Card Game (12 animal cards / 6 pairs) */
export function MemoryCardGame({
  language,
  bestScore,
  onBack,
  onComplete,
}: SharedActivityProps) {
  const t = TRANSLATIONS[language];
  const [seed, setSeed] = useState(1);
  const deck = useMemo(() => createMemoryDeck(seed), [seed]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [completed, setCompleted] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleCardTap = (index: number) => {
    if (locked) return;
    const card = deck[index];
    if (!card || matchedPairIds.includes(card.pairId) || flippedIndices.includes(index)) return;

    const nextFlipped = [...flippedIndices, index];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [first, second] = nextFlipped;
      if (isMemoryPairMatch(deck, first, second)) {
        const nextMatched = [...matchedPairIds, card.pairId];
        setMatchedPairIds(nextMatched);
        setFlippedIndices([]);
        if (nextMatched.length === 6) {
          setCompleted(true);
          onComplete('memory-cards', 6, 6);
        }
      } else {
        setLocked(true);
        timerRef.current = window.setTimeout(() => {
          setFlippedIndices([]);
          setLocked(false);
        }, 700);
      }
    }
  };

  const handleRestart = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setSeed((s) => s + 1);
    setFlippedIndices([]);
    setMatchedPairIds([]);
    setMoves(0);
    setLocked(false);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={t.games['memory-cards'].title}
      instruction={t.games['memory-cards'].instruction}
      ageRange={t.games['memory-cards'].ageRange}
      categoryLabel={t.games['memory-cards'].categoryLabel}
      score={matchedPairIds.length}
      total={6}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
      extraControls={
        <div className="flex items-center gap-4 text-sm font-bold text-slate-700 tabular-nums">
          <span>
            {t.gameUi.matchesLabel}: {matchedPairIds.length}/6
          </span>
          <span>
            {t.gameUi.movesLabel}: {moves}
          </span>
        </div>
      }
    >
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4">
        {deck.map((card, index) => {
          const isRevealed =
            flippedIndices.includes(index) || matchedPairIds.includes(card.pairId);
          const isMatched = matchedPairIds.includes(card.pairId);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleCardTap(index)}
              aria-label={
                isRevealed
                  ? `${card.label[language]}`
                  : `${t.games['memory-cards'].title} ${index + 1}`
              }
              aria-pressed={isRevealed}
              className={`aspect-square rounded-2xl border-2 flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
                isRevealed
                  ? `${card.bgClass} ${
                      isMatched ? 'border-emerald-400' : 'border-amber-400'
                    }`
                  : 'bg-[#FFF5E4] border-amber-200 hover:border-amber-400 hover:bg-amber-100/70 active:scale-[0.97]'
              }`}
            >
              {isRevealed ? (
                <>
                  <span className="text-4xl sm:text-5xl leading-none" aria-hidden="true">
                    {card.emoji}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-800">
                    {card.label[language]}
                  </span>
                </>
              ) : (
                <span className="font-display text-3xl font-extrabold text-amber-500" aria-hidden="true">
                  ?
                </span>
              )}
            </button>
          );
        })}
      </div>
    </GameArena>
  );
}

/** 9. Bonus Pastel Sketch Pad for "Drawing and Creativity" category */
const CRAYON_COLORS = [
  { name: 'Coral', hex: '#EF4444' },
  { name: 'Tangerine', hex: '#F97316' },
  { name: 'Sunshine', hex: '#EAB308' },
  { name: 'Meadow', hex: '#22C55E' },
  { name: 'Sky', hex: '#0EA5E9' },
  { name: 'Berry', hex: '#8B5CF6' },
  { name: 'Rose', hex: '#EC4899' },
  { name: 'Charcoal', hex: '#1E293B' },
];

export function DrawingStudioGame({
  language,
  onBack,
}: {
  language: Language;
  onBack: () => void;
}) {
  const t = TRANSLATIONS[language];
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [color, setColor] = useState(CRAYON_COLORS[0].hex);
  const [brushSize, setBrushSize] = useState(8);
  const [isDrawing, setIsDrawing] = useState(false);
  const [strokeCount, setStrokeCount] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#FFFDF9';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    canvas.setPointerCapture(e.pointerId);
    const { x, y } = getCoords(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;
    ctx.lineWidth = brushSize;
    setIsDrawing(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getCoords(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    if (isDrawing) {
      setIsDrawing(false);
      setStrokeCount((c) => c + 1);
    }
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.fillStyle = '#FFFDF9';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setStrokeCount(0);
  };

  const handleStamp = (symbol: string) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const x = 90 + ((strokeCount * 113) % (canvas.width - 180));
    const y = 90 + ((strokeCount * 79) % (canvas.height - 160));
    ctx.font = '56px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(symbol, x, y);
    setStrokeCount((c) => c + 1);
  };

  return (
    <GameArena
      language={language}
      title={t.games['drawing-studio'].title}
      instruction={t.games['drawing-studio'].instruction}
      ageRange={t.games['drawing-studio'].ageRange}
      categoryLabel={t.games['drawing-studio'].categoryLabel}
      score={0}
      total={0}
      completed={false}
      onBack={onBack}
      onPlayAgain={handleClear}
      extraControls={
        <button
          type="button"
          onClick={handleClear}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold transition-colors"
        >
          <Eraser className="w-4 h-4" aria-hidden="true" />
          <span>{t.gameUi.clearCanvas}</span>
        </button>
      }
    >
      {/* Crayon & Brush Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 p-3 rounded-2xl bg-[#FFF9EC] border border-amber-200/80">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Crayon colours">
          {CRAYON_COLORS.map((c) => (
            <button
              key={c.hex}
              type="button"
              onClick={() => setColor(c.hex)}
              aria-label={c.name}
              aria-pressed={color === c.hex}
              className={`w-10 h-10 rounded-full border-2 transition-transform ${
                color === c.hex ? 'scale-110 border-slate-900 ring-2 ring-amber-300' : 'border-white shadow-xs'
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { size: 4, label: t.gameUi.brushSmall },
            { size: 10, label: t.gameUi.brushMedium },
            { size: 18, label: t.gameUi.brushBig },
          ].map((b) => (
            <button
              key={b.size}
              type="button"
              onClick={() => setBrushSize(b.size)}
              aria-pressed={brushSize === b.size}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                brushSize === b.size
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {/* Fun Stamp Buttons */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <button
          type="button"
          onClick={() => handleStamp('⭐')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-sm font-bold text-slate-800"
        >
          <Sparkles className="w-4 h-4 text-amber-600" aria-hidden="true" />
          <span>{t.gameUi.stampStar}</span>
        </button>
        <button
          type="button"
          onClick={() => handleStamp('❤️')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-sm font-bold text-slate-800"
        >
          <span>{t.gameUi.stampHeart}</span>
        </button>
        <button
          type="button"
          onClick={() => handleStamp('☀️')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sm font-bold text-slate-800"
        >
          <span>{t.gameUi.stampSun}</span>
        </button>
      </div>

      {/* Touch-friendly Drawing Canvas */}
      <div className="rounded-2xl overflow-hidden border-2 border-amber-200 bg-[#FFFDF9]">
        <canvas
          ref={canvasRef}
          width={800}
          height={420}
          data-testid="drawing-canvas"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="w-full h-[300px] sm:h-[380px] touch-none cursor-crosshair block"
        />
      </div>
    </GameArena>
  );
}
