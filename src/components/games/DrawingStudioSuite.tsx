import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Eraser,
  Paintbrush,
  Pencil,
  Redo2,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  Undo2,
  Volume2,
} from 'lucide-react';
import { GameId, Language, LocalizedText, SavedDrawing, tText } from '../../types/learning';
import { getActivityById } from '../../data/activitiesCatalog';
import { CONNECT_DOTS_PUZZLES } from '../../data/puzzleEngineLogic';
import {
  ASSAMESE_SWARABORNA,
  BENGALI_SWARABORNA,
  ENGLISH_ALPHABET,
  HINDI_SWAR,
} from '../../data/languageAlphabets';
import { playCelebrationChime, playGentleTone, speakText } from '../../utils/speechAndAudio';
import { GameArena } from './GameArena';

const PALETTE_24: { name: string; hex: string }[] = [
  { name: 'Coral Red', hex: '#D94A2B' },
  { name: 'Cherry', hex: '#EF4444' },
  { name: 'Rose Pink', hex: '#EC4899' },
  { name: 'Soft Peach', hex: '#FDBA74' },
  { name: 'Tangerine', hex: '#F97316' },
  { name: 'Marigold', hex: '#F59E0B' },
  { name: 'Sunshine', hex: '#FACC15' },
  { name: 'Buttercup', hex: '#FEF08A' },
  { name: 'Lime Leaf', hex: '#84CC16' },
  { name: 'Meadow Green', hex: '#22C55E' },
  { name: 'Forest', hex: '#15803D' },
  { name: 'Mint', hex: '#34D399' },
  { name: 'Teal', hex: '#0D9488' },
  { name: 'Aqua', hex: '#06B6D4' },
  { name: 'Sky Blue', hex: '#38BDF8' },
  { name: 'Ocean Blue', hex: '#2563EB' },
  { name: 'Indigo', hex: '#4F46E5' },
  { name: 'Lavender', hex: '#A78BFA' },
  { name: 'Grape Purple', hex: '#9333EA' },
  { name: 'Warm Brown', hex: '#92400E' },
  { name: 'Sand', hex: '#D6B88C' },
  { name: 'Slate Grey', hex: '#64748B' },
  { name: 'Charcoal', hex: '#1E293B' },
  { name: 'Pure White', hex: '#FFFFFF' },
];

const GALLERY_KEY = 'littlesteps_drawing_gallery_v1';

function loadSavedDrawings(): SavedDrawing[] {
  try {
    const raw = window.localStorage.getItem(GALLERY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveDrawingsToStorage(items: SavedDrawing[]): void {
  try {
    window.localStorage.setItem(GALLERY_KEY, JSON.stringify(items.slice(0, 8)));
  } catch {
    // Ignore storage quota issues
  }
}

// =========================================================================
// 1. UPGRADED FREEHAND ART CANVAS (24 colours, tools, undo/redo, gallery, PNG)
// =========================================================================
type DrawTool = 'pencil' | 'crayon' | 'brush' | 'eraser' | 'stamp-star' | 'stamp-heart' | 'stamp-sun';

export function UpgradedDrawingStudioGame({
  language,
  onBack,
  onComplete,
}: {
  language: Language;
  onBack: () => void;
  onComplete: (gameId: GameId, score: number, total: number) => void;
}) {
  const info = getActivityById('drawing-studio');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);

  const [tool, setTool] = useState<DrawTool>('brush');
  const [color, setColor] = useState<string>('#D94A2B');
  const [brushSize, setBrushSize] = useState<number>(10);
  const [paperBg, setPaperBg] = useState<'#FFFDF7' | '#F0F9FF' | '#FEF9C3'>('#FFFDF7');
  const [history, setHistory] = useState<ImageData[]>([]);
  const [redoStack, setRedoStack] = useState<ImageData[]>([]);
  const [gallery, setGallery] = useState<SavedDrawing[]>(() => loadSavedDrawings());
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [recordedArtStar, setRecordedArtStar] = useState(false);

  const pushSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setHistory((prev) => [...prev.slice(-19), snap]);
    setRedoStack([]);
  };

  const resetCanvasWithBg = (bgHex: string, recordHist = true) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (recordHist) {
      const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
      setHistory([snap]);
      setRedoStack([]);
    }
  };

  useEffect(() => {
    resetCanvasWithBg(paperBg, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const drawStamp = (
    ctx: CanvasRenderingContext2D,
    stampType: 'stamp-star' | 'stamp-heart' | 'stamp-sun',
    x: number,
    y: number
  ) => {
    ctx.save();
    ctx.fillStyle = color;
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2;
    const r = Math.max(20, brushSize * 2.2);

    if (stampType === 'stamp-star') {
      ctx.beginPath();
      for (let i = 0; i < 10; i += 1) {
        const rad = i % 2 === 0 ? r : r * 0.45;
        const angle = (Math.PI / 5) * i - Math.PI / 2;
        const px = x + Math.cos(angle) * rad;
        const py = y + Math.sin(angle) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (stampType === 'stamp-heart') {
      ctx.beginPath();
      ctx.moveTo(x, y + r * 0.65);
      ctx.bezierCurveTo(x - r, y - r * 0.1, x - r * 0.6, y - r, x, y - r * 0.35);
      ctx.bezierCurveTo(x + r * 0.6, y - r, x + r, y - r * 0.1, x, y + r * 0.65);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, r * 0.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      for (let i = 0; i < 8; i += 1) {
        const angle = (Math.PI / 4) * i;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(angle) * (r * 0.72), y + Math.sin(angle) * (r * 0.72));
        ctx.lineTo(x + Math.cos(angle) * (r * 1.05), y + Math.sin(angle) * (r * 1.05));
        ctx.stroke();
      }
    }
    ctx.restore();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pos = getCoords(e);

    if (tool === 'stamp-star' || tool === 'stamp-heart' || tool === 'stamp-sun') {
      drawStamp(ctx, tool, pos.x, pos.y);
      playGentleTone(660, 120);
      pushSnapshot();
      return;
    }

    drawingRef.current = true;
    lastPosRef.current = pos;

    // Single dot support on tap
    ctx.save();
    ctx.fillStyle = tool === 'eraser' ? paperBg : color;
    ctx.beginPath();
    const dotR = tool === 'pencil' ? Math.max(2, brushSize * 0.3) : brushSize * 0.55;
    ctx.arc(pos.x, pos.y, dotR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPosRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pos = getCoords(e);
    const prev = lastPosRef.current;

    ctx.save();
    if (tool === 'crayon') {
      // Soft textured crayon grain
      ctx.fillStyle = color;
      const dist = Math.hypot(pos.x - prev.x, pos.y - prev.y);
      const steps = Math.max(1, Math.ceil(dist / 2.5));
      for (let s = 0; s <= steps; s += 1) {
        const t = s / steps;
        const cx = prev.x + (pos.x - prev.x) * t;
        const cy = prev.y + (pos.y - prev.y) * t;
        for (let g = 0; g < 6; g += 1) {
          const ox = (Math.random() - 0.5) * brushSize * 1.25;
          const oy = (Math.random() - 0.5) * brushSize * 1.25;
          ctx.globalAlpha = 0.48;
          ctx.fillRect(cx + ox, cy + oy, 2.5, 2.5);
        }
      }
    } else {
      ctx.strokeStyle = tool === 'eraser' ? paperBg : color;
      ctx.lineWidth =
        tool === 'pencil'
          ? Math.max(2, brushSize * 0.45)
          : tool === 'eraser'
          ? brushSize * 1.8
          : brushSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    }
    ctx.restore();
    lastPosRef.current = pos;
  };

  const handlePointerUp = () => {
    if (drawingRef.current) {
      drawingRef.current = false;
      lastPosRef.current = null;
      pushSnapshot();
    }
  };

  const handleUndo = () => {
    if (history.length <= 1) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const current = history[history.length - 1];
    const previous = history[history.length - 2];
    ctx.putImageData(previous, 0, 0);
    setHistory((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [...prev, current]);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const nextSnap = redoStack[redoStack.length - 1];
    ctx.putImageData(nextSnap, 0, 0);
    setRedoStack((prev) => prev.slice(0, -1));
    setHistory((prev) => [...prev, nextSnap]);
  };

  const handleDownloadPng = (dataUrlOverride?: string, filename = 'littlesteps-artwork.png') => {
    const canvas = canvasRef.current;
    const url = dataUrlOverride || canvas?.toDataURL('image/png');
    if (!url) return;
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    if (!recordedArtStar) {
      setRecordedArtStar(true);
      onComplete('drawing-studio', 1, 1);
    }
  };

  const handleSaveToGallery = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const newItem: SavedDrawing = {
      id: `art-${Date.now()}`,
      title:
        language === 'hi'
          ? `मेरा चित्र #${gallery.length + 1}`
          : language === 'as'
          ? `মোৰ ছবি #${gallery.length + 1}`
          : language === 'bn'
          ? `আমার ছবি #${gallery.length + 1}`
          : `My Artwork #${gallery.length + 1}`,
      dataUrl,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    const next = [newItem, ...gallery].slice(0, 8);
    setGallery(next);
    saveDrawingsToStorage(next);
    playCelebrationChime();
    setStatusMessage(
      language === 'hi'
        ? 'चित्र आपकी गैलरी में सहेजा गया!'
        : language === 'as'
        ? 'ছবিখন আপোনাৰ গেলেৰীত সংৰক্ষিত হ’ল!'
        : language === 'bn'
        ? 'ছবিটি তোমার স্থানীয় গ্যালারিতে সংরক্ষিত হয়েছে!'
        : 'Saved to your local Drawing Gallery!'
    );
    if (!recordedArtStar) {
      setRecordedArtStar(true);
      onComplete('drawing-studio', 1, 1);
    }
    setTimeout(() => setStatusMessage(null), 2800);
  };

  const handleDeleteSaved = (id: string) => {
    const next = gallery.filter((g) => g.id !== id);
    setGallery(next);
    saveDrawingsToStorage(next);
  };

  const labels = {
    pencil: language === 'hi' ? 'पेंसिल' : language === 'as' ? 'পেঞ্চিল' : language === 'bn' ? 'পেন্সিল' : 'Pencil',
    crayon: language === 'hi' ? 'क्रेयॉन' : language === 'as' ? 'ক্ৰেয়ন' : language === 'bn' ? 'ক্রেয়ন' : 'Crayon',
    brush: language === 'hi' ? 'ब्रश' : language === 'as' ? 'ব্ৰাছ' : language === 'bn' ? 'ব্রাশ' : 'Brush',
    eraser: language === 'hi' ? 'रबर' : language === 'as' ? 'ৰবৰ' : language === 'bn' ? 'রবার' : 'Eraser',
    saveGallery: language === 'hi' ? 'गैलरी में सहेजें' : language === 'as' ? 'গেলেৰীত সঞ্চয়' : language === 'bn' ? 'গ্যালারিতে সংরক্ষণ' : 'Save to Gallery',
    download: language === 'hi' ? 'PNG डाउनलोड' : language === 'as' ? 'PNG ডাউনলোড' : language === 'bn' ? 'PNG ডাউনলোড' : 'Download PNG',
    clear: language === 'hi' ? 'साफ़ करें' : language === 'as' ? 'মচি পেলাওক' : language === 'bn' ? 'পরিষ্কার করো' : 'Clear',
    myGallery: language === 'hi' ? 'मेरी सहेजी हुई चित्रकला' : language === 'as' ? 'মোৰ সঞ্চিত চিত্ৰসমূহ' : language === 'bn' ? 'আমার সংরক্ষিত ছবির গ্যালারি' : 'My Local Drawing Gallery',
    undo: language === 'hi' ? 'पूर्ववत' : language === 'as' ? 'আগৰ অৱস্থা' : language === 'bn' ? 'পিছনে যাও' : 'Undo',
    redo: language === 'hi' ? 'पुनः करें' : language === 'as' ? 'পুনৰ কৰক' : language === 'bn' ? 'আবার করো' : 'Redo',
  };

  return (
    <GameArena
      language={language}
      title={tText(info.title, language)}
      instruction={tText(info.instruction, language)}
      ageRange={tText(info.ageRange, language)}
      categoryLabel={tText(info.categoryLabel, language)}
      score={0}
      total={0}
      completed={false}
      onBack={onBack}
      onPlayAgain={() => resetCanvasWithBg(paperBg)}
      extraControls={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length <= 1}
            aria-label="Undo"
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-amber-50 disabled:opacity-40"
          >
            <Undo2 className="w-4 h-4" />
            <span className="hidden sm:inline">{labels.undo}</span>
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={redoStack.length === 0}
            aria-label="Redo"
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-amber-50 disabled:opacity-40"
          >
            <Redo2 className="w-4 h-4" />
            <span className="hidden sm:inline">{labels.redo}</span>
          </button>
          <button
            type="button"
            onClick={handleSaveToGallery}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>{labels.saveGallery}</span>
          </button>
          <button
            type="button"
            onClick={() => handleDownloadPng()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-xs font-bold transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>{labels.download}</span>
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Tools, Size, Stamps & Paper */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FFFDF7] border border-amber-200/80">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'pencil', label: labels.pencil, icon: <Pencil className="w-3.5 h-3.5" /> },
                { id: 'crayon', label: labels.crayon, icon: <Sparkles className="w-3.5 h-3.5" /> },
                { id: 'brush', label: labels.brush, icon: <Paintbrush className="w-3.5 h-3.5" /> },
                { id: 'eraser', label: labels.eraser, icon: <Eraser className="w-3.5 h-3.5" /> },
                { id: 'stamp-star', label: '⭐', icon: null },
                { id: 'stamp-heart', label: '❤️', icon: null },
                { id: 'stamp-sun', label: '☀️', icon: null },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setTool(btn.id)}
                aria-pressed={tool === btn.id}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
                  tool === btn.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
                }`}
              >
                {btn.icon}
                <span>{btn.label}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Brush sizes */}
            {[
              { size: 5, label: 'S' },
              { size: 12, label: 'M' },
              { size: 22, label: 'L' },
            ].map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() => setBrushSize(s.size)}
                aria-pressed={brushSize === s.size}
                className={`w-9 h-9 rounded-xl text-xs font-extrabold border transition-colors ${
                  brushSize === s.size
                    ? 'bg-amber-500 text-white border-amber-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
                }`}
              >
                {s.label}
              </button>
            ))}

            {/* Paper tint */}
            {(
              [
                { bg: '#FFFDF7', label: 'Paper' },
                { bg: '#F0F9FF', label: 'Sky' },
                { bg: '#FEF9C3', label: 'Sunny' },
              ] as const
            ).map((p) => (
              <button
                key={p.bg}
                type="button"
                onClick={() => {
                  setPaperBg(p.bg);
                  resetCanvasWithBg(p.bg, true);
                }}
                aria-label={`${p.label} background`}
                className={`w-7 h-7 rounded-full border-2 ${
                  paperBg === p.bg ? 'border-slate-900 scale-110' : 'border-slate-300'
                }`}
                style={{ backgroundColor: p.bg }}
              />
            ))}

            <button
              type="button"
              onClick={() => resetCanvasWithBg(paperBg, true)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700 hover:bg-rose-100"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{labels.clear}</span>
            </button>
          </div>
        </div>

        {/* 24-Colour Swatch Bar */}
        <div className="grid grid-cols-8 sm:grid-cols-12 gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-200">
          {PALETTE_24.map((swatch) => (
            <button
              key={swatch.hex}
              type="button"
              onClick={() => {
                setColor(swatch.hex);
                if (tool === 'eraser') setTool('brush');
              }}
              aria-label={swatch.name}
              title={swatch.name}
              className={`h-8 w-full rounded-xl border-2 transition-transform ${
                color === swatch.hex && tool !== 'eraser'
                  ? 'border-slate-900 scale-110 shadow-sm'
                  : 'border-white hover:scale-105'
              }`}
              style={{ backgroundColor: swatch.hex }}
            />
          ))}
        </div>

        {statusMessage && (
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-sm font-bold text-emerald-800 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Responsive Canvas */}
        <div className="rounded-3xl border-2 border-amber-200 overflow-hidden bg-[#FFFDF7] shadow-inner">
          <canvas
            ref={canvasRef}
            width={800}
            height={440}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="w-full h-[300px] sm:h-[420px] touch-none cursor-crosshair block"
          />
        </div>

        {/* Local Saved Drawings Gallery */}
        {gallery.length > 0 && (
          <div className="pt-4 border-t border-slate-100">
            <h2 className="font-display text-lg font-extrabold text-slate-900 mb-3">
              {labels.myGallery} ({gallery.length})
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs"
                >
                  <img
                    src={item.dataUrl}
                    alt={item.title}
                    className="w-full h-24 object-cover bg-[#FFFDF7]"
                  />
                  <div className="p-2 flex items-center justify-between gap-1">
                    <span className="text-xs font-bold text-slate-700 truncate">{item.title}</span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleDownloadPng(item.dataUrl, `${item.id}.png`)}
                        aria-label="Download artwork"
                        className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSaved(item.id)}
                        aria-label="Delete artwork"
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </GameArena>
  );
}

// =========================================================================
// 2. CARTOON COLOURING BOOK (4 SVG Pages + Tap-to-Fill + Undo + Download PNG)
// =========================================================================
type ColouringPageId = 'elephant' | 'peacock' | 'lotus' | 'train';

const COLOURING_PAGES: { id: ColouringPageId; emoji: string; label: LocalizedText }[] = [
  { id: 'elephant', emoji: '🐘', label: { en: 'Baby Elephant', hi: 'नन्हा हाथी', as: 'পোৱালি হাতী', bn: 'ছোট্ট হাতি' } },
  { id: 'peacock', emoji: '🦚', label: { en: 'Dancing Peacock', hi: 'नाचता मोर', as: 'ময়ূৰ চৰাই', bn: 'নাচতে থাকা ময়ূর' } },
  { id: 'lotus', emoji: '🪷', label: { en: 'Pond Lotus', hi: 'तालाब का कमल', as: 'পুখুৰীৰ পদুম', bn: 'পুকুরের পদ্মফুল' } },
  { id: 'train', emoji: '🚂', label: { en: 'Happy Train', hi: 'छुक-छुक ट्रेन', as: 'মজাৰ ৰেলগাড়ী', bn: 'খুশি রেলগাড়ি' } },
];

export function ColouringBookGame({
  language,
  onBack,
  onComplete,
}: {
  language: Language;
  onBack: () => void;
  onComplete: (gameId: GameId, score: number, total: number) => void;
}) {
  const info = getActivityById('colouring-book');
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [page, setPage] = useState<ColouringPageId>('elephant');
  const [selectedColor, setSelectedColor] = useState<string>('#38BDF8');
  const [fills, setFills] = useState<Record<string, string>>({});
  const [fillHistory, setFillHistory] = useState<Record<string, string>[]>([{}]);
  const [awarded, setAwarded] = useState(false);

  const getFill = (partId: string) => fills[partId] ?? '#FFFFFF';

  const handleTapPart = (partId: string) => {
    const next = { ...fills, [partId]: selectedColor };
    setFills(next);
    setFillHistory((prev) => [...prev.slice(-24), next]);
    playGentleTone(520, 90);
    if (!awarded && Object.keys(next).length >= 4) {
      setAwarded(true);
      onComplete('colouring-book', 1, 1);
    }
  };

  const handleUndo = () => {
    if (fillHistory.length <= 1) return;
    const prevStack = fillHistory.slice(0, -1);
    setFillHistory(prevStack);
    setFills(prevStack[prevStack.length - 1]);
  };

  const handleSwitchPage = (nextPage: ColouringPageId) => {
    setPage(nextPage);
    setFills({});
    setFillHistory([{}]);
  };

  const handleDownloadSvgAsPng = () => {
    const svg = svgRef.current;
    if (!svg) return;
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svg);
    const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 960;
      canvas.height = 640;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `littlesteps-${page}-colouring.png`;
        link.click();
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
    if (!awarded) {
      setAwarded(true);
      onComplete('colouring-book', 1, 1);
    }
  };

  const partProps = (partId: string) => ({
    fill: getFill(partId),
    stroke: '#1E293B',
    strokeWidth: 4,
    strokeLinejoin: 'round' as const,
    className: 'cursor-pointer transition-opacity hover:opacity-90',
    onClick: () => handleTapPart(partId),
  });

  return (
    <GameArena
      language={language}
      title={tText(info.title, language)}
      instruction={tText(info.instruction, language)}
      ageRange={tText(info.ageRange, language)}
      categoryLabel={tText(info.categoryLabel, language)}
      score={0}
      total={0}
      completed={false}
      onBack={onBack}
      onPlayAgain={() => handleSwitchPage(page)}
      extraControls={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={fillHistory.length <= 1}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-amber-50 disabled:opacity-40"
          >
            <Undo2 className="w-4 h-4" />
            <span>{language === 'hi' ? 'पूर्ववत' : language === 'as' ? 'আগৰ অৱস্থা' : language === 'bn' ? 'পিছনে যাও' : 'Undo'}</span>
          </button>
          <button
            type="button"
            onClick={() => handleSwitchPage(page)}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-amber-50"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{language === 'hi' ? 'रीसेट' : language === 'as' ? 'পুনৰ আৰম্ভ' : language === 'bn' ? 'রিসেট' : 'Reset'}</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadSvgAsPng}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-xs font-bold"
          >
            <Download className="w-4 h-4" />
            <span>PNG</span>
          </button>
        </div>
      }
    >
      <div className="space-y-5">
        {/* Page Selector */}
        <div className="flex flex-wrap gap-2">
          {COLOURING_PAGES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSwitchPage(p.id)}
              aria-pressed={page === p.id}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border transition-colors ${
                page === p.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
              }`}
            >
              <span aria-hidden="true">{p.emoji}</span>
              <span>{tText(p.label, language)}</span>
            </button>
          ))}
        </div>

        {/* 24 Colour Swatches */}
        <div className="grid grid-cols-8 sm:grid-cols-12 gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-200">
          {PALETTE_24.map((swatch) => (
            <button
              key={swatch.hex}
              type="button"
              onClick={() => setSelectedColor(swatch.hex)}
              aria-label={swatch.name}
              title={swatch.name}
              className={`h-8 w-full rounded-xl border-2 transition-transform ${
                selectedColor === swatch.hex
                  ? 'border-slate-900 scale-110 shadow-sm'
                  : 'border-white hover:scale-105'
              }`}
              style={{ backgroundColor: swatch.hex }}
            />
          ))}
        </div>

        {/* Interactive SVG Canvas */}
        <div className="rounded-3xl border-2 border-amber-200 bg-white p-3 sm:p-6 flex justify-center">
          <svg
            ref={svgRef}
            viewBox="0 0 600 400"
            className="w-full max-w-2xl h-auto select-none"
            role="img"
            aria-label={COLOURING_PAGES.find((p) => p.id === page)?.label.en}
          >
            {/* Sky & Ground Backdrop */}
            <rect x="0" y="0" width="600" height="295" {...partProps('sky')} />
            <rect x="0" y="295" width="600" height="105" {...partProps('ground')} />
            <circle cx="515" cy="70" r="38" {...partProps('sun')} />

            {page === 'elephant' && (
              <g>
                {/* Clouds */}
                <ellipse cx="120" cy="70" rx="44" ry="22" {...partProps('cloud1')} />
                <ellipse cx="155" cy="78" rx="34" ry="18" {...partProps('cloud2')} />
                {/* Elephant Legs */}
                <rect x="215" y="250" width="38" height="82" rx="14" {...partProps('leg1')} />
                <rect x="280" y="255" width="38" height="77" rx="14" {...partProps('leg2')} />
                <rect x="360" y="250" width="38" height="82" rx="14" {...partProps('leg3')} />
                {/* Body */}
                <ellipse cx="305" cy="225" rx="115" ry="78" {...partProps('body')} />
                {/* Blanket */}
                <path d="M 245 152 Q 305 140 365 152 L 355 215 Q 305 232 255 215 Z" {...partProps('blanket')} />
                {/* Head */}
                <circle cx="195" cy="185" r="58" {...partProps('head')} />
                {/* Big Ear */}
                <ellipse cx="242" cy="186" rx="34" ry="48" {...partProps('ear')} />
                {/* Trunk */}
                <path
                  d="M 142 192 Q 95 205 102 260 Q 112 285 138 272 Q 124 252 135 230 Q 145 218 158 214 Z"
                  {...partProps('trunk')}
                />
                {/* Eye & Smile */}
                <circle cx="174" cy="175" r="7" fill="#1E293B" />
                <circle cx="172" cy="172" r="2.2" fill="#FFFFFF" />
                {/* Flower */}
                <circle cx="485" cy="330" r="18" {...partProps('flower-petal')} />
                <circle cx="485" cy="330" r="8" {...partProps('flower-center')} />
              </g>
            )}

            {page === 'peacock' && (
              <g>
                {/* Tail Feathers Fan */}
                <ellipse cx="205" cy="195" rx="38" ry="88" transform="rotate(-38 205 195)" {...partProps('feather1')} />
                <ellipse cx="255" cy="152" rx="38" ry="96" transform="rotate(-18 255 152)" {...partProps('feather2')} />
                <ellipse cx="305" cy="136" rx="40" ry="100" {...partProps('feather3')} />
                <ellipse cx="355" cy="152" rx="38" ry="96" transform="rotate(18 355 152)" {...partProps('feather4')} />
                <ellipse cx="405" cy="195" rx="38" ry="88" transform="rotate(38 405 195)" {...partProps('feather5')} />
                {/* Feather Eyes */}
                <circle cx="176" cy="152" r="15" {...partProps('eye1')} />
                <circle cx="242" cy="100" r="16" {...partProps('eye2')} />
                <circle cx="305" cy="82" r="17" {...partProps('eye3')} />
                <circle cx="368" cy="100" r="16" {...partProps('eye4')} />
                <circle cx="434" cy="152" r="15" {...partProps('eye5')} />
                {/* Peacock Body & Neck */}
                <ellipse cx="305" cy="272" rx="46" ry="62" {...partProps('p-body')} />
                <circle cx="305" cy="194" r="30" {...partProps('p-head')} />
                <polygon points="305,204 295,222 315,222" {...partProps('p-beak')} />
                <circle cx="294" cy="188" r="5" fill="#1E293B" />
                <circle cx="316" cy="188" r="5" fill="#1E293B" />
              </g>
            )}

            {page === 'lotus' && (
              <g>
                {/* Pond & Lily Pad */}
                <ellipse cx="300" cy="318" rx="220" ry="44" {...partProps('pond')} />
                <ellipse cx="295" cy="285" rx="140" ry="30" {...partProps('pad')} />
                {/* Outer Petals */}
                <ellipse cx="210" cy="235" rx="48" ry="26" transform="rotate(-22 210 235)" {...partProps('petal-l2')} />
                <ellipse cx="390" cy="235" rx="48" ry="26" transform="rotate(22 390 235)" {...partProps('petal-r2')} />
                {/* Middle Petals */}
                <ellipse cx="248" cy="202" rx="36" ry="64" transform="rotate(-25 248 202)" {...partProps('petal-l1')} />
                <ellipse cx="352" cy="202" rx="36" ry="64" transform="rotate(25 352 202)" {...partProps('petal-r1')} />
                {/* Center Petal */}
                <ellipse cx="300" cy="186" rx="38" ry="76" {...partProps('petal-center')} />
                {/* Friendly Dragonfly */}
                <ellipse cx="145" cy="128" rx="32" ry="12" {...partProps('wing1')} />
                <ellipse cx="195" cy="128" rx="32" ry="12" {...partProps('wing2')} />
                <rect x="164" y="114" width="12" height="46" rx="6" {...partProps('dfly')} />
              </g>
            )}

            {page === 'train' && (
              <g>
                {/* Puff clouds */}
                <circle cx="140" cy="96" r="24" {...partProps('puff1')} />
                <circle cx="176" cy="76" r="20" {...partProps('puff2')} />
                {/* Chimney & Boiler */}
                <rect x="128" y="128" width="32" height="58" rx="6" {...partProps('chimney')} />
                <rect x="115" y="182" width="150" height="92" rx="16" {...partProps('boiler')} />
                {/* Engine Cabin */}
                <rect x="255" y="132" width="98" height="142" rx="12" {...partProps('cabin')} />
                <rect x="275" y="152" width="58" height="48" rx="8" {...partProps('window1')} />
                {/* Second Coach */}
                <rect x="372" y="168" width="146" height="106" rx="14" {...partProps('coach')} />
                <rect x="394" y="190" width="42" height="42" rx="8" {...partProps('window2')} />
                <rect x="454" y="190" width="42" height="42" rx="8" {...partProps('window3')} />
                {/* Wheels */}
                <circle cx="165" cy="292" r="28" {...partProps('wheel1')} />
                <circle cx="298" cy="292" r="32" {...partProps('wheel2')} />
                <circle cx="410" cy="292" r="26" {...partProps('wheel3')} />
                <circle cx="485" cy="292" r="26" {...partProps('wheel4')} />
              </g>
            )}
          </svg>
        </div>
      </div>
    </GameArena>
  );
}

// =========================================================================
// 3. CONNECT-THE-DOTS REVEAL (1-10, 1-12, A-L)
// =========================================================================
export function ConnectTheDotsGame({
  language,
  bestScore,
  onBack,
  onComplete,
}: {
  language: Language;
  bestScore?: number;
  onBack: () => void;
  onComplete: (gameId: GameId, score: number, total: number) => void;
}) {
  const info = getActivityById('connect-the-dots');
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [connectedCount, setConnectedCount] = useState(0);
  const [completed, setCompleted] = useState(false);

  const puzzle = CONNECT_DOTS_PUZZLES[puzzleIdx];
  const totalDots = puzzle.points.length;

  const handleSelectPuzzle = (idx: number) => {
    setPuzzleIdx(idx);
    setConnectedCount(0);
    setCompleted(false);
  };

  const handleDotTap = (idx: number) => {
    if (completed) return;
    if (idx === connectedCount) {
      const next = connectedCount + 1;
      setConnectedCount(next);
      playGentleTone(440 + idx * 35, 130);
      speakText(puzzle.points[idx].label, 'en', 0.95);
      if (next === totalDots) {
        setCompleted(true);
        onComplete('connect-the-dots', totalDots, totalDots);
      }
    } else {
      playGentleTone(220, 120);
    }
  };

  const polygonPoints = puzzle.points.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <GameArena
      language={language}
      title={tText(info.title, language)}
      instruction={tText(info.instruction, language)}
      ageRange={tText(info.ageRange, language)}
      categoryLabel={tText(info.categoryLabel, language)}
      score={connectedCount}
      total={totalDots}
      currentStep={Math.max(0, connectedCount - 1)}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => handleSelectPuzzle((puzzleIdx + 1) % CONNECT_DOTS_PUZZLES.length)}
    >
      <div className="space-y-5">
        {/* Puzzle selector */}
        <div className="flex flex-wrap gap-2">
          {CONNECT_DOTS_PUZZLES.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectPuzzle(idx)}
              aria-pressed={puzzleIdx === idx}
              className={`px-4 py-2 rounded-xl text-sm font-bold border transition-colors ${
                puzzleIdx === idx
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
              }`}
            >
              {p.revealEmoji} {tText(p.title, language)}
            </button>
          ))}
        </div>

        <div className="rounded-3xl border-2 border-amber-200 bg-[#FFFDF7] p-4 flex flex-col items-center">
          <p className="text-sm font-bold text-amber-900 mb-3">
            {connectedCount < totalDots
              ? language === 'hi'
                ? `अगला बिंदु दबाएँ: ${puzzle.points[connectedCount].label}`
                : language === 'as'
                ? `পৰৱৰ্তী বিন্দুত টেপ কৰক: ${puzzle.points[connectedCount].label}`
                : language === 'bn'
                ? `পরের বিন্দুতে ট্যাপ করো: ${puzzle.points[connectedCount].label}`
                : `Tap next dot: ${puzzle.points[connectedCount].label}`
              : `${puzzle.revealEmoji} ${tText(puzzle.title, language)}`}
          </p>

          <svg viewBox="0 0 400 320" className="w-full max-w-lg h-auto select-none">
            {/* Revealed filled shape on completion */}
            {connectedCount === totalDots && (
              <polygon
                points={polygonPoints}
                fill={puzzle.fillHex}
                stroke="#D94A2B"
                strokeWidth="5"
                strokeLinejoin="round"
              />
            )}

            {/* Connected line segments */}
            {puzzle.points.map((pt, idx) => {
              if (idx === 0 || idx >= connectedCount) return null;
              const prev = puzzle.points[idx - 1];
              return (
                <line
                  key={`seg-${idx}`}
                  x1={prev.x}
                  y1={prev.y}
                  x2={pt.x}
                  y2={pt.y}
                  stroke="#D94A2B"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              );
            })}

            {/* Closing line when all connected */}
            {connectedCount === totalDots && (
              <line
                x1={puzzle.points[totalDots - 1].x}
                y1={puzzle.points[totalDots - 1].y}
                x2={puzzle.points[0].x}
                y2={puzzle.points[0].y}
                stroke="#D94A2B"
                strokeWidth="5"
                strokeLinecap="round"
              />
            )}

            {/* Dots */}
            {puzzle.points.map((pt, idx) => {
              const isDone = idx < connectedCount;
              const isNext = idx === connectedCount;
              return (
                <g
                  key={pt.label}
                  onClick={() => handleDotTap(idx)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Dot ${pt.label}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleDotTap(idx);
                    }
                  }}
                >
                  {isNext && (
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="22"
                      fill="#FDE68A"
                      opacity="0.7"
                    />
                  )}
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="15"
                    fill={isDone ? '#10B981' : isNext ? '#D94A2B' : '#FFFFFF'}
                    stroke="#1E293B"
                    strokeWidth="3"
                  />
                  <text
                    x={pt.x}
                    y={pt.y + 5}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="800"
                    fill={isDone || isNext ? '#FFFFFF' : '#1E293B'}
                  >
                    {pt.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </GameArena>
  );
}

// =========================================================================
// 4. GUIDED TRACING STUDIO (EN A-Z, Hindi, Assamese, Bengali, Numbers 1-20, Shapes)
// =========================================================================
type TraceMode = 'en' | 'hi' | 'as' | 'bn' | 'numbers' | 'shapes';

export function TracingStudioGame({
  language,
  onBack,
  onComplete,
}: {
  language: Language;
  onBack: () => void;
  onComplete: (gameId: GameId, score: number, total: number) => void;
}) {
  const info = getActivityById('tracing-studio');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);

  const [mode, setMode] = useState<TraceMode>(
    language === 'hi' ? 'hi' : language === 'as' ? 'as' : language === 'bn' ? 'bn' : 'en'
  );
  const [itemIndex, setItemIndex] = useState(0);
  const [penColor, setPenColor] = useState('#D94A2B');
  const [tracedCount, setTracedCount] = useState(0);

  const items: { display: string; speak: string; speakLang: Language; caption: string }[] =
    mode === 'en'
      ? ENGLISH_ALPHABET.map((l) => ({
          display: `${l.upper} ${l.lower}`,
          speak: `${l.upper}. ${l.word}`,
          speakLang: 'en',
          caption: `${l.emoji} ${l.word}`,
        }))
      : mode === 'hi'
      ? HINDI_SWAR.map((l) => ({
          display: l.letter,
          speak: `${l.letter}, ${l.word}`,
          speakLang: 'hi',
          caption: `${l.emoji} ${l.word} (${l.meaningEn})`,
        }))
      : mode === 'as'
      ? ASSAMESE_SWARABORNA.map((l) => ({
          display: l.letter,
          speak: `${l.letter}, ${l.word}`,
          speakLang: 'as',
          caption: `${l.emoji} ${l.word} (${l.meaningEn})`,
        }))
      : mode === 'bn'
      ? BENGALI_SWARABORNA.map((l) => ({
          display: l.letter,
          speak: `${l.letter}, ${l.word}`,
          speakLang: 'bn',
          caption: `${l.emoji} ${l.word} (${l.meaningEn})`,
        }))
      : mode === 'numbers'
      ? Array.from({ length: 20 }, (_, i) => ({
          display: String(i + 1),
          speak: String(i + 1),
          speakLang: language,
          caption: `#${i + 1}`,
        }))
      : [
          { display: '○', speak: 'Circle', speakLang: 'en', caption: '⭕ Circle' },
          { display: '△', speak: 'Triangle', speakLang: 'en', caption: '🔺 Triangle' },
          { display: '□', speak: 'Square', speakLang: 'en', caption: '🟦 Square' },
          { display: '☆', speak: 'Star', speakLang: 'en', caption: '⭐ Star' },
          { display: '♡', speak: 'Heart', speakLang: 'en', caption: '❤️ Heart' },
        ];

  const currentItem = items[itemIndex % items.length];

  const clearTraceCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  useEffect(() => {
    clearTraceCanvas();
  }, [mode, itemIndex]);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handleDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    lastPosRef.current = getCoords(e);
  };

  const handleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !lastPosRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const pos = getCoords(e);
    ctx.strokeStyle = penColor;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(lastPosRef.current.x, lastPosRef.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    lastPosRef.current = pos;
  };

  const handleUp = () => {
    if (drawingRef.current) {
      drawingRef.current = false;
      lastPosRef.current = null;
      const nextCount = tracedCount + 1;
      setTracedCount(nextCount);
      if (nextCount === 3) {
        onComplete('tracing-studio', 3, 3);
      }
    }
  };

  return (
    <GameArena
      language={language}
      title={tText(info.title, language)}
      instruction={tText(info.instruction, language)}
      ageRange={tText(info.ageRange, language)}
      categoryLabel={tText(info.categoryLabel, language)}
      score={0}
      total={0}
      completed={false}
      onBack={onBack}
      onPlayAgain={clearTraceCanvas}
    >
      <div className="space-y-5">
        {/* Mode tabs */}
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'en', label: 'English A–Z' },
              { id: 'hi', label: 'हिन्दी स्वर' },
              { id: 'as', label: 'অসমীয়া স্বৰবৰ্ণ' },
              { id: 'bn', label: 'বাংলা স্বরবর্ণ' },
              { id: 'numbers', label: '1–20' },
              {
                id: 'shapes',
                label: language === 'hi' ? 'आकार' : language === 'as' ? 'আকৃতি' : language === 'bn' ? 'আকার' : 'Shapes',
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setMode(tab.id);
                setItemIndex(0);
              }}
              aria-pressed={mode === tab.id}
              className={`px-4 py-2 rounded-xl text-sm font-bold border transition-colors ${
                mode === tab.id
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Character Selector Strip */}
        <div className="flex flex-wrap gap-1.5">
          {items.map((it, idx) => (
            <button
              key={`${mode}-${idx}`}
              type="button"
              onClick={() => setItemIndex(idx)}
              aria-pressed={itemIndex === idx}
              className={`min-w-[40px] px-2.5 py-2 rounded-xl text-sm font-extrabold border transition-colors ${
                itemIndex === idx
                  ? 'bg-[#D94A2B] text-white border-[#D94A2B]'
                  : 'bg-white text-slate-800 border-slate-200 hover:bg-amber-50'
              }`}
            >
              {it.display.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Trace Header + Audio + Colour choices */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="text-lg font-extrabold text-slate-900">{currentItem.caption}</span>
            <button
              type="button"
              onClick={() => speakText(currentItem.speak, currentItem.speakLang)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold"
            >
              <Volume2 className="w-4 h-4" />
              <span>{language === 'hi' ? 'सुनें' : language === 'as' ? 'শুনক' : language === 'bn' ? 'শোনো' : 'Listen'}</span>
            </button>
          </div>
          <div className="flex items-center gap-2">
            {['#D94A2B', '#2563EB', '#16A34A', '#9333EA', '#EA580C'].map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={() => setPenColor(hex)}
                aria-label={`Ink ${hex}`}
                className={`w-7 h-7 rounded-full border-2 ${
                  penColor === hex ? 'border-slate-900 scale-110' : 'border-white'
                }`}
                style={{ backgroundColor: hex }}
              />
            ))}
            <button
              type="button"
              onClick={clearTraceCanvas}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === 'hi' ? 'साफ़ करें' : language === 'as' ? 'মচক' : language === 'bn' ? 'মুছে ফেলো' : 'Clear'}</span>
            </button>
          </div>
        </div>

        {/* Guided Tracing Canvas Stage */}
        <div className="relative rounded-3xl border-2 border-dashed border-amber-300 bg-[#FFFDF7] overflow-hidden select-none">
          {/* Ruled guide lines + giant dotted outline underlay */}
          <div className="absolute inset-0 pointer-events-none flex flex-col justify-center items-center">
            <div className="w-full border-t border-dashed border-sky-200 absolute top-1/4" />
            <div className="w-full border-t border-dashed border-rose-200 absolute top-1/2" />
            <div className="w-full border-t border-dashed border-sky-200 absolute top-3/4" />
            <span
              className="font-display font-extrabold text-slate-200 leading-none tracking-wide"
              style={{
                fontSize: mode === 'en' ? '140px' : '170px',
                WebkitTextStroke: '3px #94A3B8',
                color: 'transparent',
              }}
            >
              {currentItem.display}
            </span>
          </div>

          <canvas
            ref={canvasRef}
            width={760}
            height={300}
            onPointerDown={handleDown}
            onPointerMove={handleMove}
            onPointerUp={handleUp}
            onPointerLeave={handleUp}
            className="relative z-10 w-full h-[260px] sm:h-[300px] touch-none cursor-crosshair block"
          />
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setItemIndex((prev) => (prev - 1 + items.length) % items.length)}
            className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm font-bold text-slate-800"
          >
            {language === 'hi' ? '← पिछला' : language === 'as' ? '← আগৰ' : language === 'bn' ? '← আগের' : '← Prev'}
          </button>
          <button
            type="button"
            onClick={() => setItemIndex((prev) => (prev + 1) % items.length)}
            className="px-5 py-2.5 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-sm font-bold"
          >
            {language === 'hi' ? 'अगला →' : language === 'as' ? 'পৰৱৰ্তী →' : language === 'bn' ? 'পরের →' : 'Next →'}
          </button>
        </div>
      </div>
    </GameArena>
  );
}
