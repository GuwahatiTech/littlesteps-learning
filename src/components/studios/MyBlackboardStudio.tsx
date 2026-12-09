import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  Eraser,
  Maximize2,
  Minimize2,
  Pencil,
  Redo2,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  Undo2,
  Volume2,
} from 'lucide-react';
import { Language, LocalizedText, tText } from '../../types/learning';
import {
  ASSAMESE_BYANJANBORNA,
  ASSAMESE_SWARABORNA,
  BENGALI_BYANJANBORNA,
  BENGALI_SWARABORNA,
  ENGLISH_ALPHABET,
  HINDI_SWAR,
  HINDI_VYANJAN,
} from '../../data/languageAlphabets';
import { LOCALIZED_NUMERALS, WORD_WRITING_BANKS } from '../../data/handwritingData';
import {
  BLACKBOARD_GALLERY_KEY,
  ENCOURAGING_MESSAGES,
  StudioAgeGroup,
  StudioProgress,
} from '../../utils/studioProgress';
import { playCelebrationChime, playGentleTone, speakText } from '../../utils/speechAndAudio';
import { StudioProgressBanner } from './StudioProgressBanner';

interface MyBlackboardStudioProps {
  language: Language;
  progress: StudioProgress;
  onChangeAgeGroup: (age: StudioAgeGroup) => void;
  onRecordBlackboard: () => void;
}

type BoardMode =
  | 'blank'
  | 'ruled'
  | 'alphabet'
  | 'dotted'
  | 'numbers'
  | 'words'
  | 'freehand'
  | 'shapes';

type BoardTheme = 'green' | 'slate';

type ChalkShapeId = 'circle' | 'square' | 'triangle' | 'star' | 'heart' | 'house' | 'sun' | 'boat';

interface SavedBlackboardArt {
  id: string;
  title: string;
  dataUrl: string;
  createdAt: string;
  theme: BoardTheme;
}

const CANVAS_W = 960;
const CANVAS_H = 540;

const CHALK_COLORS = [
  { id: 'white', hex: '#F8FAFC', label: { en: 'White', hi: 'सफ़ेद', as: 'বগা', bn: 'সাদা' } },
  { id: 'yellow', hex: '#FEF08A', label: { en: 'Yellow', hi: 'पीला', as: 'হালধীয়া', bn: 'হলুদ' } },
  { id: 'pink', hex: '#FBCFE8', label: { en: 'Pink', hi: 'गुलाबी', as: 'গুলপীয়া', bn: 'গোলাপি' } },
  { id: 'blue', hex: '#BAE6FD', label: { en: 'Blue', hi: 'नीला', as: 'নীলা', bn: 'নীল' } },
  { id: 'green', hex: '#BBF7D0', label: { en: 'Green', hi: 'हरा', as: 'সেউজীয়া', bn: 'সবুজ' } },
];

const BOARD_MODES: { id: BoardMode; emoji: string; label: LocalizedText }[] = [
  { id: 'blank', emoji: '⬛', label: { en: 'Blank Board', hi: 'खाली बोर्ड', as: 'খালী বৰ্ড', bn: 'খালি বোর্ড' } },
  { id: 'ruled', emoji: '📏', label: { en: 'Ruled Guides', hi: 'रेखा गाइड', as: 'ৰেখা গাইড', bn: 'রোল-টানা গাইড' } },
  { id: 'alphabet', emoji: '🔤', label: { en: 'Alphabet Practice', hi: 'वर्णमाला अभ्यास', as: 'বৰ্ণমালা অনুশীলন', bn: 'বর্ণমালা অনুশীলন' } },
  { id: 'dotted', emoji: '✨', label: { en: 'Dotted Letters', hi: 'बिंदु अक्षर', as: 'বিন্দু আখৰ', bn: 'ডটেড অক্ষর' } },
  { id: 'numbers', emoji: '🔢', label: { en: 'Number Writing', hi: 'अंक लेखन', as: 'সংখ্যা লিখন', bn: 'সংখ্যা লেখা' } },
  { id: 'words', emoji: '📝', label: { en: 'Word Writing', hi: 'शब्द लेखन', as: 'শব্দ লিখন', bn: 'শব্দ লেখা' } },
  { id: 'freehand', emoji: '🎨', label: { en: 'Freehand Draw', hi: 'मुक्त चित्रकला', as: 'মুক্ত অংকন', bn: 'ফ্রিহ্যান্ড আঁকা' } },
  { id: 'shapes', emoji: '⭐', label: { en: 'Shape Drawing', hi: 'आकृति चित्रण', as: 'আকৃতি অংকন', bn: 'আকৃতি আঁকা' } },
];

const CHALK_SHAPES: { id: ChalkShapeId; emoji: string; label: LocalizedText }[] = [
  { id: 'circle', emoji: '⭕', label: { en: 'Circle', hi: 'वृत्त', as: 'বৃত্ত', bn: 'বৃত্ত' } },
  { id: 'square', emoji: '⬜', label: { en: 'Square', hi: 'वर्ग', as: 'বৰ্গ', bn: 'বর্গক্ষেত্র' } },
  { id: 'triangle', emoji: '🔺', label: { en: 'Triangle', hi: 'त्रिभुज', as: 'ত্ৰিভুজ', bn: 'ত্রিভুজ' } },
  { id: 'star', emoji: '⭐', label: { en: 'Star', hi: 'तारा', as: 'তৰা', bn: 'তারা' } },
  { id: 'heart', emoji: '💛', label: { en: 'Heart', hi: 'दिल', as: 'হৃদয়', bn: 'হৃদয়' } },
  { id: 'house', emoji: '🏠', label: { en: 'House', hi: 'घर', as: 'ঘৰ', bn: 'বাড়ি' } },
  { id: 'sun', emoji: '☀️', label: { en: 'Sun', hi: 'सूरज', as: 'বেলি', bn: 'সূর্য' } },
  { id: 'boat', emoji: '⛵', label: { en: 'Boat', hi: 'नाव', as: 'নাও', bn: 'নৌকা' } },
];

const FREEHAND_IDEAS: { emoji: string; label: LocalizedText }[] = [
  { emoji: '🌈', label: { en: 'Draw a rainbow & clouds', hi: 'इंद्रधनुष और बादल बनाएँ', as: 'ৰামধেনু আৰু ডাৱৰ আঁকা', bn: 'রংধনু আর মেঘ আঁকো' } },
  { emoji: '🌳', label: { en: 'Draw a tree with birds', hi: 'पेड़ और चिड़िया बनाएँ', as: 'গছ আৰু চৰাই আঁকা', bn: 'গাছ আর পাখি আঁকো' } },
  { emoji: '🚀', label: { en: 'Draw a space rocket', hi: 'अंतरिक्ष रॉकेट बनाएँ', as: 'মহাকাশ ৰকেট আঁকা', bn: 'একটা মহাকাশ রকেট আঁকো' } },
  { emoji: '🐟', label: { en: 'Draw a smiling fish in water', hi: 'पानी में मुस्कुराती मछली बनाएँ', as: 'পানীত হাঁহি থকা মাছ আঁকা', bn: 'জলে হাসিমুখ মাছ আঁকো' } },
  { emoji: '🌸', label: { en: 'Draw a garden of flowers', hi: 'फूलों का बगीचा बनाएँ', as: 'ফুলনি বাগিচা আঁকা', bn: 'ফুলের বাগান আঁকো' } },
];

const LANG_TABS: { id: Language; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'as', label: 'অসমীয়া' },
  { id: 'bn', label: 'বাংলা' },
];

function loadSavedGallery(): SavedBlackboardArt[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(BLACKBOARD_GALLERY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 12) : [];
  } catch {
    return [];
  }
}

function saveGallery(items: SavedBlackboardArt[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(BLACKBOARD_GALLERY_KEY, JSON.stringify(items.slice(0, 12)));
  } catch {
    // Ignore storage quota errors
  }
}

function getAlphabetForLanguage(lang: Language): { symbol: string; word: string; emoji: string }[] {
  if (lang === 'hi') {
    return [...HINDI_SWAR, ...HINDI_VYANJAN].map((item) => ({
      symbol: item.letter,
      word: item.word,
      emoji: item.emoji,
    }));
  }
  if (lang === 'as') {
    return [...ASSAMESE_SWARABORNA, ...ASSAMESE_BYANJANBORNA].map((item) => ({
      symbol: item.letter,
      word: item.word,
      emoji: item.emoji,
    }));
  }
  if (lang === 'bn') {
    return [...BENGALI_SWARABORNA, ...BENGALI_BYANJANBORNA].map((item) => ({
      symbol: item.letter,
      word: item.word,
      emoji: item.emoji,
    }));
  }
  return ENGLISH_ALPHABET.map((item) => ({
    symbol: `${item.upper} ${item.lower}`,
    word: item.word,
    emoji: item.emoji,
  }));
}

function drawShapeGuideOnCtx(ctx: CanvasRenderingContext2D, shape: ChalkShapeId) {
  ctx.save();
  ctx.strokeStyle = 'rgba(248, 250, 252, 0.36)';
  ctx.lineWidth = 5;
  ctx.setLineDash([12, 12]);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const cx = CANVAS_W / 2;
  const cy = CANVAS_H / 2;

  ctx.beginPath();
  if (shape === 'circle') {
    ctx.arc(cx, cy, 155, 0, Math.PI * 2);
  } else if (shape === 'square') {
    ctx.rect(cx - 150, cy - 150, 300, 300);
  } else if (shape === 'triangle') {
    ctx.moveTo(cx, cy - 165);
    ctx.lineTo(cx + 180, cy + 145);
    ctx.lineTo(cx - 180, cy + 145);
    ctx.closePath();
  } else if (shape === 'star') {
    const outer = 165;
    const inner = 72;
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const angle = (Math.PI * i) / 5 - Math.PI / 2;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  } else if (shape === 'heart') {
    ctx.moveTo(cx, cy + 145);
    ctx.bezierCurveTo(cx - 210, cy + 15, cx - 190, cy - 175, cx, cy - 55);
    ctx.bezierCurveTo(cx + 190, cy - 175, cx + 210, cy + 15, cx, cy + 145);
  } else if (shape === 'house') {
    // Roof
    ctx.moveTo(cx - 175, cy - 20);
    ctx.lineTo(cx, cy - 175);
    ctx.lineTo(cx + 175, cy - 20);
    ctx.closePath();
    // Base
    ctx.rect(cx - 135, cy - 20, 270, 185);
    // Door
    ctx.rect(cx - 35, cy + 65, 70, 100);
  } else if (shape === 'sun') {
    ctx.arc(cx, cy, 92, 0, Math.PI * 2);
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * 2 * i) / 12;
      ctx.moveTo(cx + Math.cos(a) * 114, cy + Math.sin(a) * 114);
      ctx.lineTo(cx + Math.cos(a) * 172, cy + Math.sin(a) * 172);
    }
  } else if (shape === 'boat') {
    // Hull
    ctx.moveTo(cx - 190, cy + 60);
    ctx.lineTo(cx + 190, cy + 60);
    ctx.lineTo(cx + 135, cy + 145);
    ctx.lineTo(cx - 135, cy + 145);
    ctx.closePath();
    // Mast & sail
    ctx.moveTo(cx, cy + 60);
    ctx.lineTo(cx, cy - 155);
    ctx.lineTo(cx + 130, cy + 35);
    ctx.lineTo(cx, cy + 35);
  }
  ctx.stroke();
  ctx.restore();
}

export function MyBlackboardStudio({
  language,
  progress,
  onChangeAgeGroup,
  onRecordBlackboard,
}: MyBlackboardStudioProps) {
  const [boardLang, setBoardLang] = useState<Language>(language);
  const [mode, setMode] = useState<BoardMode>('alphabet');
  const [theme, setTheme] = useState<BoardTheme>('green');
  const [chalkColor, setChalkColor] = useState<string>(CHALK_COLORS[0].hex);
  const [chalkSize, setChalkSize] = useState<number>(10);
  const [isEraser, setIsEraser] = useState(false);
  const [fullScreen, setFullScreen] = useState(false);

  const [letterIndex, setLetterIndex] = useState(0);
  const [numberIndex, setNumberIndex] = useState(1);
  const [wordIndex, setWordIndex] = useState(0);
  const [shapeId, setShapeId] = useState<ChalkShapeId>('star');
  const [ideaIndex, setIdeaIndex] = useState(0);

  const [gallery, setGallery] = useState<SavedBlackboardArt[]>(loadSavedGallery);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [undoCount, setUndoCount] = useState(0);
  const [redoCount, setRedoCount] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const undoStackRef = useRef<string[]>([]);
  const redoStackRef = useRef<string[]>([]);
  const recordedThisBoardRef = useRef(false);

  useEffect(() => {
    setBoardLang(language);
  }, [language]);

  const alphabetItems = useMemo(() => getAlphabetForLanguage(boardLang), [boardLang]);
  const numerals = LOCALIZED_NUMERALS[boardLang];
  const wordBank = WORD_WRITING_BANKS[boardLang];

  useEffect(() => {
    setLetterIndex(0);
    setWordIndex(0);
  }, [boardLang]);

  const activeAlphabet = alphabetItems[letterIndex % alphabetItems.length];
  const activeNumber = numerals[numberIndex % numerals.length];
  const activeWord = wordBank[wordIndex % wordBank.length];
  const activeIdea = FREEHAND_IDEAS[ideaIndex % FREEHAND_IDEAS.length];

  const pushSnapshot = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    undoStackRef.current = [...undoStackRef.current.slice(-24), dataUrl];
    redoStackRef.current = [];
    setUndoCount(undoStackRef.current.length);
    setRedoCount(0);
  }, []);

  const restoreDataUrl = useCallback((dataUrl: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };
    img.src = dataUrl;
  }, []);

  const handleClearBoard = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    pushSnapshot();
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    recordedThisBoardRef.current = false;
    setFeedback(null);
    playGentleTone(330, 80);
  }, [pushSnapshot]);

  const handleUndo = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || undoStackRef.current.length === 0) return;
    const current = canvas.toDataURL('image/png');
    redoStackRef.current = [...redoStackRef.current.slice(-24), current];
    const prev = undoStackRef.current.pop()!;
    setUndoCount(undoStackRef.current.length);
    setRedoCount(redoStackRef.current.length);
    restoreDataUrl(prev);
  }, [restoreDataUrl]);

  const handleRedo = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || redoStackRef.current.length === 0) return;
    const current = canvas.toDataURL('image/png');
    undoStackRef.current = [...undoStackRef.current.slice(-24), current];
    const next = redoStackRef.current.pop()!;
    setUndoCount(undoStackRef.current.length);
    setRedoCount(redoStackRef.current.length);
    restoreDataUrl(next);
  }, [restoreDataUrl]);

  // Escape exits full-screen cleanly
  useEffect(() => {
    if (!fullScreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullScreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullScreen]);

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const drawChalkSegment = (
    ctx: CanvasRenderingContext2D,
    from: { x: number; y: number },
    to: { x: number; y: number },
    pressureScale = 1
  ) => {
    const effectiveSize = Math.max(3, chalkSize * pressureScale);
    ctx.save();
    if (isEraser) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(24, chalkSize * 3);
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      // Soft chalk outer halo
      ctx.strokeStyle = chalkColor;
      ctx.globalAlpha = 0.25;
      ctx.lineWidth = effectiveSize + 4;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();

      // Core chalk stroke
      ctx.globalAlpha = 0.92;
      ctx.lineWidth = effectiveSize;
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();

      // Subtle chalk dust grain along segment
      const dist = Math.hypot(to.x - from.x, to.y - from.y);
      const steps = Math.max(1, Math.floor(dist / 5));
      ctx.fillStyle = chalkColor;
      for (let i = 0; i < steps; i++) {
        const t = i / steps;
        const gx = from.x + (to.x - from.x) * t + (Math.random() - 0.5) * effectiveSize * 0.9;
        const gy = from.y + (to.y - from.y) * t + (Math.random() - 0.5) * effectiveSize * 0.9;
        ctx.globalAlpha = 0.35 + Math.random() * 0.35;
        ctx.fillRect(gx, gy, 1.8, 1.8);
      }
    }
    ctx.restore();
  };

  const getPressureScale = (e: React.PointerEvent<HTMLCanvasElement>) =>
    e.pointerType === 'pen' && e.pressure > 0 ? 0.6 + e.pressure * 0.8 : 1;

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture(e.pointerId);
    pushSnapshot();
    const pt = getCanvasPoint(e);
    isDrawingRef.current = true;
    lastPointRef.current = pt;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      drawChalkSegment(ctx, pt, { x: pt.x + 0.4, y: pt.y + 0.4 }, getPressureScale(e));
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pt = getCanvasPoint(e);
    drawChalkSegment(ctx, lastPointRef.current, pt, getPressureScale(e));
    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    if (isDrawingRef.current && !recordedThisBoardRef.current) {
      recordedThisBoardRef.current = true;
    }
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  // Composites the blackboard background + active guide + chalk canvas for local save or PNG export
  const buildCompositeDataUrl = useCallback((): string => {
    const offscreen = document.createElement('canvas');
    offscreen.width = CANVAS_W;
    offscreen.height = CANVAS_H;
    const ctx = offscreen.getContext('2d');
    if (!ctx) return '';

    // 1. Slate background
    const grad = ctx.createRadialGradient(
      CANVAS_W * 0.5,
      CANVAS_H * 0.45,
      60,
      CANVAS_W * 0.5,
      CANVAS_H * 0.5,
      CANVAS_W * 0.72
    );
    if (theme === 'green') {
      grad.addColorStop(0, '#21533E');
      grad.addColorStop(1, '#163729');
    } else {
      grad.addColorStop(0, '#293548');
      grad.addColorStop(1, '#172030');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Subtle wooden inner border accent
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, CANVAS_W - 20, CANVAS_H - 20);

    // 2. Guide layer
    if (mode === 'ruled' || mode === 'alphabet' || mode === 'words') {
      ctx.save();
      const lines = [120, 220, 320, 420];
      lines.forEach((y, idx) => {
        ctx.beginPath();
        ctx.strokeStyle =
          idx === 1 || idx === 2 ? 'rgba(254, 240, 138, 0.28)' : 'rgba(248, 250, 252, 0.18)';
        ctx.setLineDash(idx === 1 ? [10, 10] : []);
        ctx.lineWidth = 2;
        ctx.moveTo(40, y);
        ctx.lineTo(CANVAS_W - 40, y);
        ctx.stroke();
      });
      ctx.restore();
    }

    if (mode === 'alphabet' && activeAlphabet) {
      ctx.save();
      ctx.fillStyle = 'rgba(248, 250, 252, 0.18)';
      ctx.font = '800 220px "Noto Sans Devanagari", "Noto Sans Bengali", Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(activeAlphabet.symbol, CANVAS_W / 2, CANVAS_H / 2 + 12);
      ctx.restore();
    } else if (mode === 'dotted' && activeAlphabet) {
      ctx.save();
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.45)';
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 10]);
      ctx.font = '800 230px "Noto Sans Devanagari", "Noto Sans Bengali", Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeText(activeAlphabet.symbol, CANVAS_W / 2, CANVAS_H / 2 + 12);
      ctx.restore();
    } else if (mode === 'numbers') {
      ctx.save();
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.42)';
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 10]);
      ctx.font = '800 250px "Noto Sans Devanagari", "Noto Sans Bengali", Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.strokeText(activeNumber, CANVAS_W / 2, CANVAS_H / 2 + 10);
      ctx.restore();
    } else if (mode === 'words' && activeWord) {
      ctx.save();
      ctx.fillStyle = 'rgba(248, 250, 252, 0.2)';
      ctx.font = '800 140px "Noto Sans Devanagari", "Noto Sans Bengali", Outfit, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(activeWord.word, CANVAS_W / 2, CANVAS_H / 2 + 8);
      ctx.restore();
    } else if (mode === 'shapes') {
      drawShapeGuideOnCtx(ctx, shapeId);
    }

    // 3. Chalk strokes
    const canvas = canvasRef.current;
    if (canvas) {
      ctx.drawImage(canvas, 0, 0, CANVAS_W, CANVAS_H);
    }

    return offscreen.toDataURL('image/png');
  }, [activeAlphabet, activeNumber, activeWord, mode, shapeId, theme]);

  const handleSaveLocally = () => {
    const dataUrl = buildCompositeDataUrl();
    if (!dataUrl) return;
    const modeTitle = tText(BOARD_MODES.find((m) => m.id === mode)?.label, language);
    const newItem: SavedBlackboardArt = {
      id: `bb-${Date.now()}`,
      title: `${modeTitle} · ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
      dataUrl,
      createdAt: new Date().toISOString(),
      theme,
    };
    const updated = [newItem, ...gallery].slice(0, 12);
    setGallery(updated);
    saveGallery(updated);
    onRecordBlackboard();
    playCelebrationChime();
    setFeedback(tText(ENCOURAGING_MESSAGES.blackboard[0], language));
  };

  const handleExportPng = () => {
    const dataUrl = buildCompositeDataUrl();
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `littlesteps-blackboard-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onRecordBlackboard();
    playCelebrationChime();
    setFeedback(
      language === 'hi'
        ? 'आपका ब्लैकबोर्ड PNG चित्र के रूप में डाउनलोड हो गया!'
        : language === 'as'
        ? 'তোমাৰ ব্লেকবৰ্ড ছবি PNG হিচাপে ডাউনলোড হ’ল!'
        : language === 'bn'
        ? 'তোমার ব্ল্যাকবোর্ডের ছবি PNG হিসেবে ডাউনলোড হয়েছে!'
        : 'Your blackboard creation has been downloaded as a PNG!'
    );
  };

  const handleDeleteArt = (id: string) => {
    const updated = gallery.filter((g) => g.id !== id);
    setGallery(updated);
    saveGallery(updated);
  };

  const handleSpeakGuide = () => {
    if ((mode === 'alphabet' || mode === 'dotted') && activeAlphabet) {
      speakText(`${activeAlphabet.symbol} — ${activeAlphabet.word}`, boardLang);
    } else if (mode === 'numbers') {
      speakText(activeNumber, boardLang);
    } else if (mode === 'words' && activeWord) {
      speakText(activeWord.word, boardLang);
    } else if (mode === 'shapes') {
      const shp = CHALK_SHAPES.find((s) => s.id === shapeId);
      if (shp) speakText(tText(shp.label, boardLang), boardLang);
    } else if (mode === 'freehand') {
      speakText(tText(activeIdea.label, boardLang), boardLang);
    }
  };

  const boardBgStyle =
    theme === 'green'
      ? 'bg-[radial-gradient(ellipse_at_center,_#21533E_0%,_#1B4332_60%,_#143326_100%)]'
      : 'bg-[radial-gradient(ellipse_at_center,_#293548_0%,_#1E293B_65%,_#151D2B_100%)]';

  // Render active SVG guide overlay inside the wooden frame (underneath the chalk canvas)
  const renderGuideOverlay = () => {
    if (mode === 'blank' || mode === 'freehand') return null;

    return (
      <svg
        viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
        aria-hidden="true"
      >
        {/* Ruled horizontal lines */}
        {(mode === 'ruled' || mode === 'alphabet' || mode === 'words') && (
          <g>
            <line x1="36" y1="120" x2={CANVAS_W - 36} y2="120" stroke="rgba(248,250,252,0.2)" strokeWidth="2" />
            <line
              x1="36"
              y1="220"
              x2={CANVAS_W - 36}
              y2="220"
              stroke="rgba(254,240,138,0.34)"
              strokeWidth="2"
              strokeDasharray="12 10"
            />
            <line x1="36" y1="320" x2={CANVAS_W - 36} y2="320" stroke="rgba(254,240,138,0.34)" strokeWidth="2" />
            <line x1="36" y1="420" x2={CANVAS_W - 36} y2="420" stroke="rgba(248,250,252,0.2)" strokeWidth="2" />
          </g>
        )}

        {/* Alphabet Faint Exemplar */}
        {mode === 'alphabet' && activeAlphabet && (
          <text
            x={CANVAS_W / 2}
            y={CANVAS_H / 2 + 22}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="rgba(248,250,252,0.18)"
            fontSize="210"
            fontWeight="800"
            style={{ fontFamily: '"Noto Sans Devanagari", "Noto Sans Bengali", Outfit, sans-serif' }}
          >
            {activeAlphabet.symbol}
          </text>
        )}

        {/* Dotted Letter Guide */}
        {mode === 'dotted' && activeAlphabet && (
          <text
            x={CANVAS_W / 2}
            y={CANVAS_H / 2 + 22}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="none"
            stroke="rgba(254,240,138,0.52)"
            strokeWidth="4"
            strokeDasharray="10 10"
            fontSize="225"
            fontWeight="800"
            style={{ fontFamily: '"Noto Sans Devanagari", "Noto Sans Bengali", Outfit, sans-serif' }}
          >
            {activeAlphabet.symbol}
          </text>
        )}

        {/* Number Writing Guide + Counting Dots */}
        {mode === 'numbers' && (
          <g>
            <text
              x={CANVAS_W / 2}
              y={CANVAS_H / 2 + 12}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="none"
              stroke="rgba(254,240,138,0.5)"
              strokeWidth="4"
              strokeDasharray="10 10"
              fontSize="240"
              fontWeight="800"
              style={{ fontFamily: '"Noto Sans Devanagari", "Noto Sans Bengali", Outfit, sans-serif' }}
            >
              {activeNumber}
            </text>
            {/* Visual counting dots along top */}
            {Array.from({ length: numberIndex }).map((_, i) => {
              const spacing = 42;
              const startX = CANVAS_W / 2 - ((numberIndex - 1) * spacing) / 2;
              return (
                <circle
                  key={i}
                  cx={startX + i * spacing}
                  cy={64}
                  r={12}
                  fill="rgba(254, 240, 138, 0.55)"
                />
              );
            })}
          </g>
        )}

        {/* Word Writing Guide */}
        {mode === 'words' && activeWord && (
          <text
            x={CANVAS_W / 2}
            y={CANVAS_H / 2 + 16}
            textAnchor="middle"
            dominantBaseline="middle"
            fill="rgba(248,250,252,0.2)"
            fontSize="140"
            fontWeight="800"
            style={{ fontFamily: '"Noto Sans Devanagari", "Noto Sans Bengali", Outfit, sans-serif' }}
          >
            {activeWord.word}
          </text>
        )}

        {/* Dotted Chalk Shapes */}
        {mode === 'shapes' && (
          <g
            fill="none"
            stroke="rgba(254,240,138,0.48)"
            strokeWidth="5"
            strokeDasharray="14 12"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {shapeId === 'circle' && <circle cx={CANVAS_W / 2} cy={CANVAS_H / 2} r={155} />}
            {shapeId === 'square' && (
              <rect x={CANVAS_W / 2 - 150} y={CANVAS_H / 2 - 150} width={300} height={300} />
            )}
            {shapeId === 'triangle' && (
              <polygon
                points={`${CANVAS_W / 2},${CANVAS_H / 2 - 165} ${CANVAS_W / 2 + 180},${CANVAS_H / 2 + 145} ${CANVAS_W / 2 - 180},${CANVAS_H / 2 + 145}`}
              />
            )}
            {shapeId === 'star' && (
              <polygon
                points="480,105 522,208 637,216 549,289 577,399 480,338 383,399 411,289 323,216 438,208"
              />
            )}
            {shapeId === 'heart' && (
              <path d="M 480 415 C 270 285, 290 95, 480 215 C 670 95, 690 285, 480 415 Z" />
            )}
            {shapeId === 'house' && (
              <>
                <polygon points="305,250 480,95 655,250" />
                <rect x="345" y="250" width="270" height="185" />
                <rect x="445" y="335" width="70" height="100" />
              </>
            )}
            {shapeId === 'sun' && (
              <>
                <circle cx="480" cy="270" r="92" />
                {Array.from({ length: 12 }).map((_, i) => {
                  const a = (Math.PI * 2 * i) / 12;
                  return (
                    <line
                      key={i}
                      x1={480 + Math.cos(a) * 114}
                      y1={270 + Math.sin(a) * 114}
                      x2={480 + Math.cos(a) * 172}
                      y2={270 + Math.sin(a) * 172}
                    />
                  );
                })}
              </>
            )}
            {shapeId === 'boat' && (
              <>
                <polygon points="290,330 670,330 615,415 345,415" />
                <path d="M 480 330 L 480 115 L 610 305 L 480 305" />
              </>
            )}
          </g>
        )}
      </svg>
    );
  };

  const blackboardWorkspace = (
    <div
      className={
        fullScreen
          ? 'fixed inset-0 z-50 bg-slate-950/95 p-3 sm:p-6 flex flex-col gap-3 overflow-y-auto'
          : 'space-y-4'
      }
    >
      {/* Top Toolbar */}
      <div className="bg-white rounded-3xl border border-emerald-200/80 p-3.5 sm:p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
        {/* Chalk Colours */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-extrabold text-slate-600 uppercase tracking-wide mr-1">
            {language === 'hi' ? 'चॉक:' : language === 'as' ? 'চক:' : language === 'bn' ? 'চক:' : 'Chalk:'}
          </span>
          {CHALK_COLORS.map((c) => {
            const active = !isEraser && chalkColor === c.hex;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setIsEraser(false);
                  setChalkColor(c.hex);
                }}
                aria-label={tText(c.label, language)}
                aria-pressed={active}
                title={tText(c.label, language)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border-2 text-xs font-bold transition-all ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white scale-105'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-400'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full border border-slate-400/60 shrink-0"
                  style={{ backgroundColor: c.hex }}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">{tText(c.label, language)}</span>
              </button>
            );
          })}
        </div>

        {/* Thickness + Eraser + Undo/Redo/Clear */}
        <div className="flex flex-wrap items-center gap-2">
          <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700">
            <Pencil className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
            <input
              type="range"
              min={4}
              max={24}
              value={chalkSize}
              onChange={(e) => {
                setIsEraser(false);
                setChalkSize(Number(e.target.value));
              }}
              aria-label="Chalk thickness"
              className="w-20 sm:w-24 accent-emerald-700 cursor-pointer"
            />
            <span className="tabular-nums w-5 text-right">{chalkSize}</span>
          </label>

          <button
            type="button"
            onClick={() => setIsEraser((prev) => !prev)}
            aria-pressed={isEraser}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
              isEraser
                ? 'bg-amber-500 text-white border-amber-600'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
            }`}
          >
            <Eraser className="w-4 h-4" aria-hidden="true" />
            <span>
              {language === 'hi' ? 'डस्टर' : language === 'as' ? 'মচনী' : language === 'bn' ? 'ডাস্টার' : 'Eraser'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleUndo}
            disabled={undoCount === 0}
            aria-label="Undo"
            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 text-xs font-bold"
          >
            <Undo2 className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Undo</span>
          </button>

          <button
            type="button"
            onClick={handleRedo}
            disabled={redoCount === 0}
            aria-label="Redo"
            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 text-xs font-bold"
          >
            <Redo2 className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Redo</span>
          </button>

          <button
            type="button"
            onClick={handleClearBoard}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-800 text-xs font-bold"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {language === 'hi' ? 'साफ़ करें' : language === 'as' ? 'পৰিষ্কাৰ' : language === 'bn' ? 'পরিষ্কার' : 'Clear'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setTheme((prev) => (prev === 'green' ? 'slate' : 'green'))}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 text-xs font-bold"
          >
            <span>
              {theme === 'green'
                ? language === 'hi'
                  ? 'स्लेट रंग'
                  : language === 'as'
                  ? 'স্লেট ৰং'
                  : language === 'bn'
                  ? 'স্লেট রং'
                  : 'Charcoal Slate'
                : language === 'hi'
                ? 'हरा बोर्ड'
                : language === 'as'
                ? 'সেউজীয়া বৰ্ড'
                : language === 'bn'
                ? 'সবুজ বোর্ড'
                : 'Classic Green'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setFullScreen((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
          >
            {fullScreen ? (
              <>
                <Minimize2 className="w-4 h-4" aria-hidden="true" />
                <span>Exit Full Screen</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Full Screen</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Wooden Framed Traditional Blackboard */}
      <div className="rounded-[2rem] bg-gradient-to-b from-[#8B5A2B] via-[#7A4B21] to-[#633B17] p-3 sm:p-4 shadow-lg border-2 border-[#523012]">
        <div
          className={`relative w-full aspect-[16/9] rounded-2xl overflow-hidden ${boardBgStyle} shadow-[inset_0_0_40px_rgba(0,0,0,0.45)] border border-white/10`}
        >
          {/* Active Mode Prompt Chip inside top-left of board */}
          <div className="absolute top-3 left-3 z-10 flex items-center gap-2 pointer-events-auto">
            {(mode === 'alphabet' || mode === 'dotted') && activeAlphabet && (
              <button
                type="button"
                onClick={handleSpeakGuide}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/35 hover:bg-black/50 text-amber-100 border border-white/15 text-xs sm:text-sm font-bold backdrop-blur-xs"
              >
                <span aria-hidden="true">{activeAlphabet.emoji}</span>
                <span>{activeAlphabet.word}</span>
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
            {mode === 'words' && activeWord && (
              <button
                type="button"
                onClick={handleSpeakGuide}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/35 hover:bg-black/50 text-amber-100 border border-white/15 text-xs sm:text-sm font-bold backdrop-blur-xs"
              >
                <span aria-hidden="true">{activeWord.emoji}</span>
                <span>{activeWord.word}</span>
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
            {mode === 'freehand' && (
              <button
                type="button"
                onClick={() => setIdeaIndex((i) => (i + 1) % FREEHAND_IDEAS.length)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/35 hover:bg-black/50 text-amber-100 border border-white/15 text-xs sm:text-sm font-bold backdrop-blur-xs"
              >
                <span aria-hidden="true">{activeIdea.emoji}</span>
                <span>{tText(activeIdea.label, boardLang)}</span>
              </button>
            )}
          </div>

          {renderGuideOverlay()}

          <canvas
            ref={canvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label="My Blackboard interactive chalk canvas"
            className="relative z-[5] w-full h-full touch-none cursor-crosshair block"
          />
        </div>

        {/* Wooden Chalk Ledge with Visual Chalk Sticks & Duster */}
        <div className="mt-2.5 px-3 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {CHALK_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setIsEraser(false);
                  setChalkColor(c.hex);
                }}
                aria-label={`Pick ${c.label.en} chalk`}
                className={`h-3 w-10 sm:w-14 rounded-full shadow-xs border border-black/20 transition-transform ${
                  !isEraser && chalkColor === c.hex ? '-translate-y-1 ring-2 ring-amber-300' : 'hover:-translate-y-0.5'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>

          {/* Classroom Felt Duster */}
          <button
            type="button"
            onClick={() => setIsEraser((prev) => !prev)}
            aria-label="Toggle chalk duster"
            className={`px-3 py-1 rounded-lg bg-[#D4A373] border-b-4 border-[#334155] text-[11px] font-extrabold text-slate-900 shadow-xs transition-transform ${
              isEraser ? '-translate-y-1 ring-2 ring-amber-300' : 'hover:-translate-y-0.5'
            }`}
          >
            {language === 'hi' ? 'डस्टर' : language === 'as' ? 'মচনী' : language === 'bn' ? 'ডাস্টার' : 'Duster'}
          </button>
        </div>
      </div>

      {/* Save Locally & Export PNG Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleSaveLocally}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold shadow-xs transition-colors"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? 'यहीं सहेजें (लोकल)'
                : language === 'as'
                ? 'ইয়াত সংৰক্ষণ কৰক'
                : language === 'bn'
                ? 'এখানে সেভ করো'
                : 'Save Locally'}
            </span>
          </button>
          <button
            type="button"
            onClick={handleExportPng}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-sm font-bold shadow-xs transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? 'PNG डाउनलोड करें'
                : language === 'as'
                ? 'PNG ডাউনলোড কৰক'
                : language === 'bn'
                ? 'PNG ডাউনলোড করো'
                : 'Export as PNG'}
            </span>
          </button>
        </div>

        <p className="text-xs font-semibold text-slate-500">
          {language === 'hi'
            ? '🔒 सभी चित्र केवल आपके डिवाइस में सहेजे जाते हैं — कभी अपलोड नहीं होते।'
            : language === 'as'
            ? '🔒 সকলো ছবি কেৱল আপোনাৰ ডিভাইচত থাকে — কেতিয়াও আপলোড নহয়।'
            : language === 'bn'
            ? '🔒 সব ছবি শুধু তোমার ডিভাইসেই সেভ থাকে — কখনো আপলোড হয় না।'
            : '🔒 Drawings stay strictly on your device — never uploaded.'}
        </p>
      </div>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm font-bold text-emerald-900 flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="pb-16">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#ECFDF5] via-[#F4FBF7] to-[#FFFDF8] border-b border-emerald-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-6">
          <div className="max-w-3xl">
            <p className="text-sm font-bold text-emerald-800 mb-2">
              {language === 'hi'
                ? 'क्लासरूम चॉक और स्लेट स्टूडियो · आयु 4–8'
                : language === 'as'
                ? 'শ্ৰেণীকোঠাৰ চক-স্লেট ষ্টুডিঅ’ · বয়স ৪–৮'
                : language === 'bn'
                ? 'ক্লাসরুম চক-স্লেট স্টুডিও · বয়স ৪–৮'
                : 'Classic Classroom Slate & Chalk · Ages 4–8'}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900">
              {language === 'hi'
                ? 'मेरा ब्लैकबोर्ड'
                : language === 'as'
                ? 'মোৰ ব্লেকবৰ্ড'
                : language === 'bn'
                ? 'আমার ব্ল্যাকবোর্ড'
                : 'My Blackboard'}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              {language === 'hi'
                ? 'रंगीन चॉक से लिखें, अक्षर और अंक सीखें, आकृतियाँ बनाएँ और अपनी कलाकृति को अपने डिवाइस में सहेजें।'
                : language === 'as'
                ? 'ৰঙীন চক পেঞ্চিলেৰে লিখা, বৰ্ণমালা আৰু সংখ্যা শিকা, আকৃতি আঁকা আৰু তোমাৰ ছবি ডিভাইচত সংৰক্ষণ কৰা।'
                : language === 'bn'
                ? 'রঙিন চক দিয়ে লেখো, বর্ণমালা ও সংখ্যা শেখো, আকৃতি আঁকো আর তোমার ছবি নিজের ডিভাইসে সেভ করো।'
                : 'Write with colourful classroom chalk on a wooden-framed green blackboard. Practise alphabets, numbers, words, shapes, or draw freely in 4 languages.'}
            </p>
          </div>

          <StudioProgressBanner
            language={language}
            progress={progress}
            onChangeAgeGroup={onChangeAgeGroup}
          />
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
        {/* Language Tabs + 8 Board Mode Selectors */}
        <div className="bg-white rounded-3xl border border-emerald-200/70 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Blackboard Language">
              {LANG_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={boardLang === tab.id}
                  onClick={() => setBoardLang(tab.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold border transition-colors ${
                    boardLang === tab.id
                      ? 'bg-emerald-800 text-white border-emerald-900'
                      : 'bg-emerald-50/70 text-emerald-950 border-emerald-200 hover:bg-emerald-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleSpeakGuide}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-bold"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>
                {language === 'hi' ? 'सुनें' : language === 'as' ? 'শুনক' : language === 'bn' ? 'শোনো' : 'Hear Prompt'}
              </span>
            </button>
          </div>

          {/* 8 Modes */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {BOARD_MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                aria-pressed={mode === m.id}
                className={`px-2.5 py-2.5 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1 transition-all ${
                  mode === m.id
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-200'
                }`}
              >
                <span className="text-lg leading-none" aria-hidden="true">
                  {m.emoji}
                </span>
                <span className="text-center leading-tight">{tText(m.label, language)}</span>
              </button>
            ))}
          </div>

          {/* Sub-selector for Alphabet / Dotted / Numbers / Words / Shapes */}
          {(mode === 'alphabet' || mode === 'dotted') && (
            <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
              {alphabetItems.map((item, idx) => (
                <button
                  key={`${item.symbol}-${idx}`}
                  type="button"
                  onClick={() => {
                    setLetterIndex(idx);
                    speakText(item.symbol, boardLang);
                  }}
                  aria-pressed={letterIndex === idx}
                  className={`min-w-[44px] h-10 px-2.5 rounded-xl border font-display text-sm font-extrabold transition-colors ${
                    letterIndex === idx
                      ? 'bg-emerald-700 text-white border-emerald-800'
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-emerald-50'
                  }`}
                >
                  {item.symbol}
                </button>
              ))}
            </div>
          )}

          {mode === 'numbers' && (
            <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
              {numerals.map((num, idx) => (
                <button
                  key={`${num}-${idx}`}
                  type="button"
                  onClick={() => {
                    setNumberIndex(idx);
                    speakText(num, boardLang);
                  }}
                  aria-pressed={numberIndex === idx}
                  className={`min-w-[48px] h-11 px-3 rounded-xl border font-display text-lg font-extrabold transition-colors ${
                    numberIndex === idx
                      ? 'bg-emerald-700 text-white border-emerald-800'
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-emerald-50'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          )}

          {mode === 'words' && (
            <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
              {wordBank.map((w, idx) => (
                <button
                  key={w.word}
                  type="button"
                  onClick={() => {
                    setWordIndex(idx);
                    speakText(w.word, boardLang);
                  }}
                  aria-pressed={wordIndex === idx}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-sm font-bold transition-colors ${
                    wordIndex === idx
                      ? 'bg-emerald-700 text-white border-emerald-800'
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-emerald-50'
                  }`}
                >
                  <span aria-hidden="true">{w.emoji}</span>
                  <span>{w.word}</span>
                </button>
              ))}
            </div>
          )}

          {mode === 'shapes' && (
            <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
              {CHALK_SHAPES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setShapeId(s.id)}
                  aria-pressed={shapeId === s.id}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-sm font-bold transition-colors ${
                    shapeId === s.id
                      ? 'bg-emerald-700 text-white border-emerald-800'
                      : 'bg-white text-slate-800 border-slate-200 hover:bg-emerald-50'
                  }`}
                >
                  <span aria-hidden="true">{s.emoji}</span>
                  <span>{tText(s.label, language)}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Interactive Wooden Blackboard */}
        {blackboardWorkspace}

        {/* Saved Local Blackboard Gallery */}
        {gallery.length > 0 && (
          <section className="bg-white rounded-3xl border border-emerald-200/70 p-6 space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-extrabold text-slate-900">
                {language === 'hi'
                  ? `मेरे सहेजे गए ब्लैकबोर्ड चित्र (${gallery.length})`
                  : language === 'as'
                  ? `মোৰ সংৰক্ষিত ব্লেকবৰ্ড ছবি (${gallery.length})`
                  : language === 'bn'
                  ? `আমার সেভ করা ব্ল্যাকবোর্ড ছবি (${gallery.length})`
                  : `My Saved Blackboard Gallery (${gallery.length})`}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {gallery.map((art) => (
                <div
                  key={art.id}
                  className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50 flex flex-col"
                >
                  <img
                    src={art.dataUrl}
                    alt={art.title}
                    className="w-full aspect-[16/9] object-cover bg-[#1B4332]"
                  />
                  <div className="p-3 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-700 truncate">{art.title}</span>
                    <div className="flex items-center gap-1 shrink-0">
                      <a
                        href={art.dataUrl}
                        download={`${art.id}.png`}
                        aria-label="Download saved blackboard artwork"
                        className="p-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-emerald-50"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleDeleteArt(art.id)}
                        aria-label="Delete saved blackboard artwork"
                        className="p-1.5 rounded-lg bg-white border border-slate-200 text-rose-700 hover:bg-rose-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
