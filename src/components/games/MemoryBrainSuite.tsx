import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Play,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { Difficulty, GameId, Language, LocalizedText, tText } from '../../types/learning';
import { TRANSLATIONS } from '../../i18n/translations';
import { getActivityById } from '../../data/activitiesCatalog';
import {
  ODD_ONE_OUT_BANK,
  PATTERN_TRAIN_BANK,
  VISUAL_RECALL_SCENES,
} from '../../data/visualScienceBanks';
import { GameArena } from './GameArena';
import { playGentleTone, speakText } from '../../utils/speechAndAudio';

interface CommonGameProps {
  language: Language;
  bestScore?: number;
  onFinish: (score: number, total: number) => void;
  onBack: () => void;
}

function useActivityMeta(id: GameId, language: Language) {
  const item = getActivityById(id);
  return {
    title: item ? tText(item.title, language) : id,
    instruction: item ? tText(item.instruction, language) : '',
    ageRange: item ? tText(item.ageRange, language) : 'Ages 4–8',
    categoryLabel: item ? tText(item.categoryLabel, language) : 'Memory & Brain',
  };
}

function DifficultyBar({
  language,
  difficulty,
  onChange,
  labels,
}: {
  language: Language;
  difficulty: Difficulty;
  onChange: (d: Difficulty) => void;
  labels?: Record<Difficulty, string>;
}) {
  const defaultLabels: Record<Difficulty, string> = {
    easy: language === 'hi' ? 'आसान' : language === 'as' ? 'সহজ' : language === 'bn' ? 'সহজ' : 'Easy',
    medium: language === 'hi' ? 'मध्यम' : language === 'as' ? 'মধ্যম' : language === 'bn' ? 'মাঝারি' : 'Medium',
    hard: language === 'hi' ? 'चुनौती' : language === 'as' ? 'কঠিন' : language === 'bn' ? 'কঠিন' : 'Challenge',
  };
  const activeLabels = labels ?? defaultLabels;

  return (
    <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-amber-50 border border-amber-200">
      {(['easy', 'medium', 'hard'] as Difficulty[]).map((level) => (
        <button
          key={level}
          type="button"
          onClick={() => onChange(level)}
          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
            difficulty === level
              ? 'bg-[#D94A2B] text-white shadow-xs'
              : 'text-slate-700 hover:bg-amber-100'
          }`}
        >
          {activeLabels[level]}
        </button>
      ))}
    </div>
  );
}

// ============================================================================
// 1. UPGRADED ANIMAL MEMORY CARDS (Easy 8 / Medium 12 / Hard 16)
// ============================================================================
const ANIMAL_DECK = [
  { key: 'owl', emoji: '🦉', name: { en: 'Owl', hi: 'उल्लू', as: 'ফেঁচা', bn: 'পেঁচা' } },
  { key: 'elephant', emoji: '🐘', name: { en: 'Elephant', hi: 'हाथी', as: 'হাতী', bn: 'হাতি' } },
  { key: 'duck', emoji: '🦆', name: { en: 'Duck', hi: 'बत्तख', as: 'হাঁহ', bn: 'হাঁস' } },
  { key: 'rabbit', emoji: '🐰', name: { en: 'Rabbit', hi: 'खरगोश', as: 'খৰগোচ', bn: 'খরগোশ' } },
  { key: 'lion', emoji: '🦁', name: { en: 'Lion', hi: 'शेर', as: 'সিংহ', bn: 'সিংহ' } },
  { key: 'turtle', emoji: '🐢', name: { en: 'Turtle', hi: 'कछुआ', as: 'কাছ', bn: 'কচ্ছপ' } },
  { key: 'butterfly', emoji: '🦋', name: { en: 'Butterfly', hi: 'तितली', as: 'পখিলা', bn: 'প্রজাপতি' } },
  { key: 'panda', emoji: '🐼', name: { en: 'Panda', hi: 'पांडा', as: 'পাণ্ডা', bn: 'পান্ডা' } },
];

interface DeckCard {
  uid: string;
  key: string;
  emoji: string;
  label: string;
}

function createShuffledPairs(
  source: { key: string; emoji: string; name: LocalizedText }[],
  pairCount: number,
  language: Language
): DeckCard[] {
  const chosen = source.slice(0, pairCount);
  const doubled: DeckCard[] = [];
  chosen.forEach((item) => {
    const label = tText(item.name, language);
    doubled.push({ uid: `${item.key}-a`, key: item.key, emoji: item.emoji, label });
    doubled.push({ uid: `${item.key}-b`, key: item.key, emoji: item.emoji, label });
  });
  for (let i = doubled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = doubled[i];
    doubled[i] = doubled[j];
    doubled[j] = tmp;
  }
  return doubled;
}

export function UpgradedMemoryCardsGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useActivityMeta('memory-cards', language);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const pairCount = difficulty === 'easy' ? 4 : difficulty === 'medium' ? 6 : 8;

  const [cards, setCards] = useState<DeckCard[]>(() =>
    createShuffledPairs(ANIMAL_DECK, 4, language)
  );
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [matchedKeys, setMatchedKeys] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);
  const [completed, setCompleted] = useState(false);

  const resetDeck = (nextDiff: Difficulty) => {
    const nextPairs = nextDiff === 'easy' ? 4 : nextDiff === 'medium' ? 6 : 8;
    setDifficulty(nextDiff);
    setCards(createShuffledPairs(ANIMAL_DECK, nextPairs, language));
    setFlippedIds([]);
    setMatchedKeys([]);
    setMoves(0);
    setLocked(false);
    setCompleted(false);
  };

  useEffect(() => {
    setCards((prev) =>
      prev.map((c) => {
        const found = ANIMAL_DECK.find((d) => d.key === c.key);
        return found ? { ...c, label: tText(found.name, language) } : c;
      })
    );
  }, [language]);

  const handleCardTap = (card: DeckCard) => {
    if (locked || completed) return;
    if (matchedKeys.includes(card.key) || flippedIds.includes(card.uid)) return;

    playGentleTone(520, 120);
    const nextFlipped = [...flippedIds, card.uid];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setLocked(true);
      setMoves((m) => m + 1);
      const first = cards.find((c) => c.uid === nextFlipped[0]);
      if (first && first.key === card.key) {
        const nextMatched = [...matchedKeys, card.key];
        setTimeout(() => {
          playGentleTone(680, 180);
          setMatchedKeys(nextMatched);
          setFlippedIds([]);
          setLocked(false);
          if (nextMatched.length === pairCount) {
            setCompleted(true);
            onFinish(pairCount, pairCount);
          }
        }, 380);
      } else {
        setTimeout(() => {
          setFlippedIds([]);
          setLocked(false);
        }, 720);
      }
    }
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={matchedKeys.length}
      total={pairCount}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => resetDeck(difficulty)}
      extraControls={
        <DifficultyBar
          language={language}
          difficulty={difficulty}
          onChange={resetDeck}
          labels={{
            easy: language === 'hi' ? '8 कार्ड' : language === 'as' ? '৮ কাৰ্ড' : language === 'bn' ? '৮ কার্ড' : '8 Cards',
            medium: language === 'hi' ? '12 कार्ड' : language === 'as' ? '১২ কাৰ্ড' : language === 'bn' ? '১২ কার্ড' : '12 Cards',
            hard: language === 'hi' ? '16 कार्ड' : language === 'as' ? '১৬ কাৰ্ড' : language === 'bn' ? '১৬ কার্ড' : '16 Cards',
          }}
        />
      }
    >
      <div className="flex items-center justify-between text-sm font-bold text-slate-600 mb-4">
        <span>
          {language === 'hi' ? 'जोड़े मिले' : language === 'as' ? 'যোৰা মিলিল' : language === 'bn' ? 'জোড়া মিলেছে' : 'Pairs Matched'}:{' '}
          {matchedKeys.length} / {pairCount}
        </span>
        <span>
          {language === 'hi' ? 'चालें' : language === 'as' ? 'খোজ' : language === 'bn' ? 'চাল' : 'Moves'}: {moves}
        </span>
      </div>

      <div
        className={`grid gap-3 sm:gap-4 max-w-2xl mx-auto ${
          pairCount === 4 ? 'grid-cols-4' : pairCount === 6 ? 'grid-cols-3 sm:grid-cols-4' : 'grid-cols-4'
        }`}
      >
        {cards.map((card) => {
          const isRevealed = flippedIds.includes(card.uid) || matchedKeys.includes(card.key);
          const isMatched = matchedKeys.includes(card.key);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardTap(card)}
              aria-label={isRevealed ? card.label : 'Hidden card'}
              className={`aspect-square rounded-2xl border-2 flex flex-col items-center justify-center p-2 transition-all min-h-[76px] ${
                isMatched
                  ? 'bg-emerald-50 border-emerald-300 scale-[0.98]'
                  : isRevealed
                  ? 'bg-amber-50 border-amber-400 shadow-sm'
                  : 'bg-[#FFF5EC] border-orange-200 hover:border-[#D94A2B] hover:bg-orange-50'
              }`}
            >
              {isRevealed ? (
                <>
                  <span className="text-3xl sm:text-4xl leading-none" aria-hidden="true">
                    {card.emoji}
                  </span>
                  <span className="mt-1 text-[11px] sm:text-xs font-bold text-slate-700 truncate max-w-full">
                    {card.label}
                  </span>
                </>
              ) : (
                <span className="text-2xl sm:text-3xl text-[#D94A2B] font-extrabold" aria-hidden="true">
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

// ============================================================================
// 2. PICTURE MATCHING (Themed: Fruits, Vehicles, Nature)
// ============================================================================
type PictureTheme = 'fruits' | 'vehicles' | 'nature';

const PICTURE_THEMES: Record<
  PictureTheme,
  {
    label: LocalizedText;
    items: { key: string; emoji: string; name: LocalizedText }[];
  }
> = {
  fruits: {
    label: { en: 'Fruits', hi: 'फल', as: 'ফল', bn: 'ফল' },
    items: [
      { key: 'apple', emoji: '🍎', name: { en: 'Apple', hi: 'सेब', as: 'আপেল', bn: 'আপেল' } },
      { key: 'mango', emoji: '🥭', name: { en: 'Mango', hi: 'आम', as: 'আম', bn: 'আম' } },
      { key: 'banana', emoji: '🍌', name: { en: 'Banana', hi: 'केला', as: 'কল', bn: 'কলা' } },
      { key: 'grapes', emoji: '🍇', name: { en: 'Grapes', hi: 'अंगूर', as: 'আঙুৰ', bn: 'আঙুর' } },
      { key: 'melon', emoji: '🍉', name: { en: 'Watermelon', hi: 'तरबूज़', as: 'তৰমুজ', bn: 'তরমুজ' } },
      { key: 'berry', emoji: '🍓', name: { en: 'Berry', hi: 'स्ट्रॉबेरी', as: 'ষ্ট্ৰবেৰী', bn: 'স্ট্রবেরি' } },
    ],
  },
  vehicles: {
    label: { en: 'Vehicles', hi: 'वाहन', as: 'বাহন', bn: 'যানবাহন' },
    items: [
      { key: 'bus', emoji: '🚌', name: { en: 'Bus', hi: 'बस', as: 'বাছ', bn: 'বাস' } },
      { key: 'train', emoji: '🚂', name: { en: 'Train', hi: 'रेल', as: 'ৰেল', bn: 'ট্রেন' } },
      { key: 'boat', emoji: '⛵', name: { en: 'Boat', hi: 'नाव', as: 'নাও', bn: 'নৌকা' } },
      { key: 'plane', emoji: '✈️', name: { en: 'Plane', hi: 'जहाज़', as: 'উৰাজাহাজ', bn: 'উড়োজাহাজ' } },
      { key: 'bike', emoji: '🚲', name: { en: 'Bicycle', hi: 'साइकिल', as: 'চাইকেল', bn: 'সাইকেল' } },
      { key: 'car', emoji: '🚗', name: { en: 'Car', hi: 'कार', as: 'গাড়ী', bn: 'গাড়ি' } },
    ],
  },
  nature: {
    label: { en: 'Nature', hi: 'प्रकृति', as: 'প্ৰকৃতি', bn: 'প্রকৃতি' },
    items: [
      { key: 'sun', emoji: '☀️', name: { en: 'Sun', hi: 'सूरज', as: 'বেলি', bn: 'সূর্য' } },
      { key: 'lotus', emoji: '🪷', name: { en: 'Lotus', hi: 'कमल', as: 'পদুম', bn: 'পদ্ম' } },
      { key: 'tree', emoji: '🌳', name: { en: 'Tree', hi: 'पेड़', as: 'গছ', bn: 'গাছ' } },
      { key: 'rainbow', emoji: '🌈', name: { en: 'Rainbow', hi: 'इंद्रधनुष', as: 'ৰামধেনু', bn: 'রামধনু' } },
      { key: 'star', emoji: '⭐', name: { en: 'Star', hi: 'तारा', as: 'তৰা', bn: 'তারা' } },
      { key: 'flower', emoji: '🌻', name: { en: 'Sunflower', hi: 'सूरजमुखी', as: 'সূৰ্যমুখী', bn: 'সূর্যমুখী' } },
    ],
  },
};

export function PictureMatchGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useActivityMeta('picture-match', language);
  const [theme, setTheme] = useState<PictureTheme>('fruits');
  const [cards, setCards] = useState<DeckCard[]>(() =>
    createShuffledPairs(PICTURE_THEMES.fruits.items, 6, language)
  );
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [locked, setLocked] = useState(false);
  const [completed, setCompleted] = useState(false);

  const resetTheme = (nextTheme: PictureTheme) => {
    setTheme(nextTheme);
    setCards(createShuffledPairs(PICTURE_THEMES[nextTheme].items, 6, language));
    setFlipped([]);
    setMatched([]);
    setLocked(false);
    setCompleted(false);
  };

  const handleTap = (card: DeckCard) => {
    if (locked || completed || matched.includes(card.key) || flipped.includes(card.uid)) return;
    playGentleTone(490, 120);
    const nextFlipped = [...flipped, card.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setLocked(true);
      const first = cards.find((c) => c.uid === nextFlipped[0]);
      if (first && first.key === card.key) {
        const nextMatched = [...matched, card.key];
        setTimeout(() => {
          playGentleTone(700, 180);
          setMatched(nextMatched);
          setFlipped([]);
          setLocked(false);
          if (nextMatched.length === 6) {
            setCompleted(true);
            onFinish(6, 6);
          }
        }, 360);
      } else {
        setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 700);
      }
    }
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={matched.length}
      total={6}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => resetTheme(theme)}
      extraControls={
        <div className="inline-flex gap-1 p-1 rounded-xl bg-sky-50 border border-sky-200">
          {(['fruits', 'vehicles', 'nature'] as PictureTheme[]).map((th) => (
            <button
              key={th}
              type="button"
              onClick={() => resetTheme(th)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                theme === th ? 'bg-[#D94A2B] text-white' : 'text-slate-700 hover:bg-sky-100'
              }`}
            >
              {tText(PICTURE_THEMES[th].label, language)}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl mx-auto">
        {cards.map((card) => {
          const open = flipped.includes(card.uid) || matched.includes(card.key);
          const done = matched.includes(card.key);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleTap(card)}
              className={`aspect-square rounded-2xl border-2 flex flex-col items-center justify-center p-2 transition-all min-h-[80px] ${
                done
                  ? 'bg-emerald-50 border-emerald-300'
                  : open
                  ? 'bg-sky-50 border-sky-400'
                  : 'bg-[#FFFDF7] border-slate-200 hover:border-[#D94A2B]'
              }`}
            >
              {open ? (
                <>
                  <span className="text-3xl sm:text-4xl" aria-hidden="true">
                    {card.emoji}
                  </span>
                  <span className="mt-1 text-xs font-bold text-slate-700">{card.label}</span>
                </>
              ) : (
                <Sparkles className="w-7 h-7 text-amber-500" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </GameArena>
  );
}

// ============================================================================
// 3. REMEMBER THE SEQUENCE (Animal Tiles)
// ============================================================================
const SEQ_ANIMALS = [
  { id: 0, emoji: '🐘', label: { en: 'Elephant', hi: 'हाथी', as: 'হাতী', bn: 'হাতি' }, freq: 392 },
  { id: 1, emoji: '🦉', label: { en: 'Owl', hi: 'उल्लू', as: 'ফেঁচা', bn: 'পেঁচা' }, freq: 440 },
  { id: 2, emoji: '🐰', label: { en: 'Bunny', hi: 'खरगोश', as: 'খৰগোচ', bn: 'খরগোশ' }, freq: 523 },
  { id: 3, emoji: '🦆', label: { en: 'Duck', hi: 'बत्तख', as: 'হাঁহ', bn: 'হাঁস' }, freq: 587 },
];

function generateSequence(len: number): number[] {
  return Array.from({ length: len }, () => Math.floor(Math.random() * 4));
}

export function SequenceRecallGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useActivityMeta('sequence-recall', language);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const totalRounds = 4;
  const seqLength = difficulty === 'easy' ? 3 : difficulty === 'medium' ? 4 : 5;

  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [sequence, setSequence] = useState<number[]>(() => generateSequence(3));
  const [activeTile, setActiveTile] = useState<number | null>(null);
  const [phase, setPhase] = useState<'ready' | 'showing' | 'input' | 'feedback'>('ready');
  const [userInput, setUserInput] = useState<number[]>([]);
  const [roundResult, setRoundResult] = useState<'correct' | 'wrong' | null>(null);
  const [completed, setCompleted] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const playSequence = (seq: number[]) => {
    clearTimers();
    setPhase('showing');
    setUserInput([]);
    setRoundResult(null);
    seq.forEach((tileId, idx) => {
      const t1 = window.setTimeout(() => {
        setActiveTile(tileId);
        playGentleTone(SEQ_ANIMALS[tileId].freq, 260);
      }, idx * 720 + 200);
      const t2 = window.setTimeout(() => {
        setActiveTile(null);
      }, idx * 720 + 580);
      timersRef.current.push(t1, t2);
    });
    const endTimer = window.setTimeout(() => {
      setPhase('input');
    }, seq.length * 720 + 280);
    timersRef.current.push(endTimer);
  };

  const resetAll = (nextDiff: Difficulty) => {
    clearTimers();
    const len = nextDiff === 'easy' ? 3 : nextDiff === 'medium' ? 4 : 5;
    setDifficulty(nextDiff);
    setRound(0);
    setScore(0);
    setSequence(generateSequence(len));
    setUserInput([]);
    setRoundResult(null);
    setPhase('ready');
    setCompleted(false);
  };

  const handleTileTap = (tileId: number) => {
    if (phase !== 'input') return;
    playGentleTone(SEQ_ANIMALS[tileId].freq, 200);
    setActiveTile(tileId);
    window.setTimeout(() => setActiveTile(null), 220);

    const nextInput = [...userInput, tileId];
    setUserInput(nextInput);

    const stepIdx = nextInput.length - 1;
    if (sequence[stepIdx] !== tileId) {
      setPhase('feedback');
      setRoundResult('wrong');
      return;
    }

    if (nextInput.length === sequence.length) {
      const nextScore = score + 1;
      setScore(nextScore);
      setPhase('feedback');
      setRoundResult('correct');
    }
  };

  const handleNextRound = () => {
    if (round + 1 >= totalRounds) {
      setCompleted(true);
      onFinish(score, totalRounds);
      return;
    }
    const nextSeq = generateSequence(seqLength);
    setRound((r) => r + 1);
    setSequence(nextSeq);
    setUserInput([]);
    setRoundResult(null);
    setPhase('ready');
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={score}
      total={totalRounds}
      currentStep={round}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => resetAll(difficulty)}
      extraControls={
        <DifficultyBar
          language={language}
          difficulty={difficulty}
          onChange={resetAll}
          labels={{
            easy: language === 'hi' ? '3 कदम' : language === 'as' ? '৩ খোজ' : language === 'bn' ? '৩ ধাপ' : '3 Steps',
            medium: language === 'hi' ? '4 कदम' : language === 'as' ? '৪ খোজ' : language === 'bn' ? '৪ ধাপ' : '4 Steps',
            hard: language === 'hi' ? '5 कदम' : language === 'as' ? '৫ খোজ' : language === 'bn' ? '৫ ধাপ' : '5 Steps',
          }}
        />
      }
    >
      <div className="max-w-lg mx-auto text-center">
        <div className="mb-5">
          {phase === 'ready' && (
            <button
              type="button"
              onClick={() => playSequence(sequence)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-base shadow-sm"
            >
              <Play className="w-5 h-5" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'क्रम देखें'
                  : language === 'as'
                  ? 'ক্ৰমটো চাওক'
                  : language === 'bn'
                  ? 'ক্রমটি দেখো'
                  : 'Watch Sequence'}
              </span>
            </button>
          )}
          {phase === 'showing' && (
            <p className="text-base font-bold text-amber-800">
              {language === 'hi'
                ? 'ध्यान से देखें...'
                : language === 'as'
                ? 'মনোযোগেৰে চাওক...'
                : language === 'bn'
                ? 'মন দিয়ে দেখো...'
                : 'Watch closely...'}
            </p>
          )}
          {phase === 'input' && (
            <p className="text-base font-bold text-emerald-800">
              {language === 'hi'
                ? `अब उसी क्रम में टैप करें (${userInput.length}/${sequence.length})`
                : language === 'as'
                ? `একেটা ক্ৰমত টিপক (${userInput.length}/${sequence.length})`
                : language === 'bn'
                ? `এখন একই ক্রমে ট্যাপ করো! (${userInput.length}/${sequence.length})`
                : `Now tap in the same order! (${userInput.length}/${sequence.length})`}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {SEQ_ANIMALS.map((animal) => {
            const lit = activeTile === animal.id;
            return (
              <button
                key={animal.id}
                type="button"
                disabled={phase !== 'input'}
                onClick={() => handleTileTap(animal.id)}
                className={`rounded-3xl border-2 p-6 flex flex-col items-center justify-center transition-all ${
                  lit
                    ? 'bg-amber-200 border-[#D94A2B] scale-105 shadow-md'
                    : 'bg-[#FFFDF7] border-amber-200 hover:border-amber-400'
                }`}
              >
                <span className="text-5xl" aria-hidden="true">
                  {animal.emoji}
                </span>
                <span className="mt-2 font-bold text-slate-800">{tText(animal.label, language)}</span>
              </button>
            );
          })}
        </div>

        {phase === 'feedback' && (
          <div className="mt-6 p-4 rounded-2xl border bg-amber-50 border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 font-bold text-slate-900">
              {roundResult === 'correct' ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-600" aria-hidden="true" />
              ) : (
                <XCircle className="w-6 h-6 text-rose-600" aria-hidden="true" />
              )}
              <span>
                {roundResult === 'correct'
                  ? language === 'hi'
                    ? 'वाह! बिल्कुल सही क्रम!'
                    : language === 'as'
                    ? 'বৰ ধুনীয়া! একদম সঠিক ক্ৰম!'
                    : language === 'bn'
                    ? 'দারুণ! একদম সঠিক ক্রম!'
                    : 'Awesome! Exact sequence!'
                  : language === 'hi'
                  ? 'अच्छा प्रयास! अगला क्रम खेलें।'
                  : language === 'as'
                  ? 'ভাল চেষ্টা! পৰৱৰ্তী ক্ৰম খেলক।'
                  : language === 'bn'
                  ? 'ভালো চেষ্টা! পরের রাউন্ডের জন্য তৈরি।'
                  : 'Good try! Ready for the next round.'}
              </span>
            </div>
            <button
              type="button"
              onClick={handleNextRound}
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
// 4. COLOUR SEQUENCE MEMORY (Musical Glowing Pads)
// ============================================================================
const COLOUR_PADS = [
  { id: 0, bg: 'bg-rose-400', lit: 'bg-rose-300 ring-4 ring-rose-500 scale-105', label: { en: 'Coral Red', hi: 'लाल', as: 'ৰঙা', bn: 'লাল' }, freq: 329.6 },
  { id: 1, bg: 'bg-sky-400', lit: 'bg-sky-300 ring-4 ring-sky-500 scale-105', label: { en: 'Sky Blue', hi: 'नीला', as: 'নীলা', bn: 'নীল' }, freq: 440.0 },
  { id: 2, bg: 'bg-amber-400', lit: 'bg-amber-200 ring-4 ring-amber-500 scale-105', label: { en: 'Sunny Yellow', hi: 'पीला', as: 'হালধীয়া', bn: 'হলুদ' }, freq: 523.3 },
  { id: 3, bg: 'bg-emerald-400', lit: 'bg-emerald-300 ring-4 ring-emerald-500 scale-105', label: { en: 'Mint Green', hi: 'हरा', as: 'সেউজীয়া', bn: 'সবুজ' }, freq: 659.3 },
];

export function ColourSequenceGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useActivityMeta('colour-sequence', language);
  const totalLevels = 4; // lengths 2, 3, 4, 5
  const [level, setLevel] = useState(0);
  const [score, setScore] = useState(0);
  const [pattern, setPattern] = useState<number[]>(() => generateSequence(2));
  const [litPad, setLitPad] = useState<number | null>(null);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'input' | 'feedback'>('ready');
  const [input, setInput] = useState<number[]>([]);
  const [success, setSuccess] = useState<boolean | null>(null);
  const [completed, setCompleted] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => () => timersRef.current.forEach((id) => window.clearTimeout(id)), []);

  const playPattern = (seq: number[]) => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setPhase('playing');
    setInput([]);
    seq.forEach((padId, i) => {
      timersRef.current.push(
        window.setTimeout(() => {
          setLitPad(padId);
          playGentleTone(COLOUR_PADS[padId].freq, 280);
        }, i * 680 + 200),
        window.setTimeout(() => setLitPad(null), i * 680 + 540)
      );
    });
    timersRef.current.push(window.setTimeout(() => setPhase('input'), seq.length * 680 + 260));
  };

  const tapPad = (padId: number) => {
    if (phase !== 'input') return;
    playGentleTone(COLOUR_PADS[padId].freq, 200);
    setLitPad(padId);
    window.setTimeout(() => setLitPad(null), 200);

    const next = [...input, padId];
    setInput(next);
    if (pattern[next.length - 1] !== padId) {
      setSuccess(false);
      setPhase('feedback');
      return;
    }
    if (next.length === pattern.length) {
      setScore((s) => s + 1);
      setSuccess(true);
      setPhase('feedback');
    }
  };

  const nextLevel = () => {
    if (level + 1 >= totalLevels) {
      setCompleted(true);
      onFinish(score, totalLevels);
      return;
    }
    const nextLvl = level + 1;
    setLevel(nextLvl);
    setPattern(generateSequence(nextLvl + 2));
    setInput([]);
    setSuccess(null);
    setPhase('ready');
  };

  const reset = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    setLevel(0);
    setScore(0);
    setPattern(generateSequence(2));
    setInput([]);
    setSuccess(null);
    setPhase('ready');
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={score}
      total={totalLevels}
      currentStep={level}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={reset}
    >
      <div className="max-w-md mx-auto text-center">
        <div className="mb-5">
          {phase === 'ready' && (
            <button
              type="button"
              onClick={() => playPattern(pattern)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold"
            >
              <Play className="w-5 h-5" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? `रंग चमक देखें (${pattern.length} रंग)`
                  : language === 'as'
                  ? `ৰঙৰ ক্ৰম চাওক (${pattern.length} ৰং)`
                  : language === 'bn'
                  ? `${pattern.length}টি রঙের ক্রম দেখো`
                  : `Play ${pattern.length} Colours`}
              </span>
            </button>
          )}
          {phase === 'playing' && (
            <p className="font-bold text-amber-800">
              {language === 'hi' ? 'देखें और सुनें...' : language === 'as' ? 'চাওক আৰু শুনক...' : language === 'bn' ? 'দেখো আর শোনো...' : 'Watch & listen...'}
            </p>
          )}
          {phase === 'input' && (
            <p className="font-bold text-emerald-800">
              {language === 'hi'
                ? `अब रंग टैप करें (${input.length}/${pattern.length})`
                : language === 'as'
                ? `এতিয়া ৰংবোৰ টিপক (${input.length}/${pattern.length})`
                : language === 'bn'
                ? `এবার তোমার পালা! ${pattern.length}টি রঙে ট্যাপ করো (${input.length}/${pattern.length})`
                : `Your turn! Tap ${pattern.length} colours (${input.length}/${pattern.length})`}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          {COLOUR_PADS.map((pad) => (
            <button
              key={pad.id}
              type="button"
              disabled={phase !== 'input'}
              onClick={() => tapPad(pad.id)}
              className={`h-32 rounded-3xl text-white font-extrabold text-lg shadow-sm transition-all flex items-center justify-center ${
                litPad === pad.id ? pad.lit : `${pad.bg} hover:opacity-95`
              }`}
            >
              <span className="drop-shadow-xs">{tText(pad.label, language)}</span>
            </button>
          ))}
        </div>

        {phase === 'feedback' && (
          <div className="mt-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3">
            <span className="font-bold text-slate-900 flex items-center gap-2">
              {success ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-600" aria-hidden="true" />
              )}
              {success
                ? language === 'hi'
                  ? 'बिल्कुल सही!'
                  : language === 'as'
                  ? 'একদম সঠিক!'
                  : language === 'bn'
                  ? 'দারুণ সুর! একদম সঠিক!'
                  : 'Musical star! Correct!'
                : language === 'hi'
                ? 'कोई बात नहीं, आगे बढ़ें!'
                : language === 'as'
                ? 'চিন্তা নাই, আগবাঢ়ক!'
                : language === 'bn'
                ? 'ভালো চেষ্টা! পরের সুরে যাও।'
                : 'Nice try! Move to the next tune.'}
            </span>
            <button
              type="button"
              onClick={nextLevel}
              className="px-4 py-2 rounded-xl bg-[#D94A2B] text-white font-bold text-sm"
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
// 5. FIND THE MISSING OBJECT
// ============================================================================
const TRAY_ROUNDS = [
  {
    items: [
      { id: 'apple', emoji: '🍎', label: { en: 'Apple', hi: 'सेब', as: 'আপেল', bn: 'আপেল' } },
      { id: 'book', emoji: '📖', label: { en: 'Book', hi: 'किताब', as: 'কিতাপ', bn: 'বই' } },
      { id: 'duck', emoji: '🦆', label: { en: 'Duck', hi: 'बत्तख', as: 'হাঁহ', bn: 'হাঁস' } },
      { id: 'ball', emoji: '⚽', label: { en: 'Ball', hi: 'गेंद', as: 'বল', bn: 'বল' } },
      { id: 'flower', emoji: '🌻', label: { en: 'Flower', hi: 'फूल', as: 'ফুল', bn: 'ফুল' } },
    ],
    hiddenId: 'duck',
  },
  {
    items: [
      { id: 'car', emoji: '🚗', label: { en: 'Car', hi: 'कार', as: 'গাড়ী', bn: 'গাড়ি' } },
      { id: 'umbrella', emoji: '☂️', label: { en: 'Umbrella', hi: 'छाता', as: 'ছাতি', bn: 'ছাতা' } },
      { id: 'mango', emoji: '🥭', label: { en: 'Mango', hi: 'आम', as: 'আম', bn: 'আম' } },
      { id: 'bell', emoji: '🔔', label: { en: 'Bell', hi: 'घंटी', as: 'ঘণ্টা', bn: 'ঘণ্টা' } },
      { id: 'star', emoji: '⭐', label: { en: 'Star', hi: 'तारा', as: 'তৰা', bn: 'তারা' } },
    ],
    hiddenId: 'umbrella',
  },
  {
    items: [
      { id: 'owl', emoji: '🦉', label: { en: 'Owl', hi: 'उल्लू', as: 'ফেঁচা', bn: 'পেঁচা' } },
      { id: 'crayon', emoji: '🖍️', label: { en: 'Crayon', hi: 'क्रेयॉन', as: 'ৰং পেঞ্চিল', bn: 'রঙ পেন্সিল' } },
      { id: 'kite', emoji: '🪁', label: { en: 'Kite', hi: 'पतंग', as: 'চিলা', bn: 'ঘুড়ি' } },
      { id: 'cake', emoji: '🧁', label: { en: 'Cupcake', hi: 'कपकेक', as: 'কেক', bn: 'কাপকেক' } },
      { id: 'boat', emoji: '⛵', label: { en: 'Boat', hi: 'नाव', as: 'নাও', bn: 'নৌকা' } },
    ],
    hiddenId: 'kite',
  },
  {
    items: [
      { id: 'butterfly', emoji: '🦋', label: { en: 'Butterfly', hi: 'तितली', as: 'পখিলা', bn: 'প্রজাপতি' } },
      { id: 'carrot', emoji: '🥕', label: { en: 'Carrot', hi: 'गाजर', as: 'গাজৰ', bn: 'গাজর' } },
      { id: 'drum', emoji: '🥁', label: { en: 'Drum', hi: 'ढोल', as: 'ঢোল', bn: 'ঢোল' } },
      { id: 'moon', emoji: '🌙', label: { en: 'Moon', hi: 'चाँद', as: 'জোন', bn: 'চাঁদ' } },
      { id: 'hat', emoji: '🧢', label: { en: 'Cap', hi: 'टोपी', as: 'টুপী', bn: 'টুপি' } },
    ],
    hiddenId: 'drum',
  },
];

export function MissingObjectGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useActivityMeta('missing-object', language);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState<'study' | 'guess'>('study');
  const [picked, setPicked] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const current = TRAY_ROUNDS[step];
  const visibleAfterHide = current.items.filter((i) => i.id !== current.hiddenId);

  const handlePick = (id: string) => {
    if (picked) return;
    setPicked(id);
    if (id === current.hiddenId) {
      setScore((s) => s + 1);
      playGentleTone(660, 200);
    } else {
      playGentleTone(280, 200);
    }
  };

  const handleNext = () => {
    if (step + 1 >= TRAY_ROUNDS.length) {
      setCompleted(true);
      onFinish(score, TRAY_ROUNDS.length);
      return;
    }
    setStep((s) => s + 1);
    setPhase('study');
    setPicked(null);
  };

  const reset = () => {
    setStep(0);
    setScore(0);
    setPhase('study');
    setPicked(null);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={score}
      total={TRAY_ROUNDS.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={reset}
    >
      <div className="max-w-2xl mx-auto">
        {phase === 'study' ? (
          <div className="text-center">
            <p className="text-base font-bold text-slate-800 mb-4">
              {language === 'hi'
                ? 'ट्रे पर रखी सभी 5 चीज़ों को ध्यान से याद करें!'
                : language === 'as'
                ? 'ট্ৰে’ত থকা ৫টা বস্তু মনত ৰাখক!'
                : language === 'bn'
                ? 'ট্রে-তে থাকা সব ৫টি জিনিস মন দিয়ে মনে রাখো!'
                : 'Look carefully and remember all 5 objects on the tray!'}
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 p-5 rounded-3xl bg-[#FFF9EC] border-2 border-amber-200">
              {current.items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-3 border border-amber-100 flex flex-col items-center"
                >
                  <span className="text-4xl" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <span className="mt-1 text-xs font-bold text-slate-700">{tText(item.label, language)}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPhase('guess')}
              className="mt-6 inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold"
            >
              <EyeOff className="w-5 h-5" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'मैं तैयार हूँ — एक चीज़ छिपाएँ!'
                  : language === 'as'
                  ? 'মই সাজু — এটা বস্তু লুকুৱাওক!'
                  : language === 'bn'
                  ? 'আমি তৈরি — একটি জিনিস লুকাও!'
                  : 'I Remember — Hide One!'}
              </span>
            </button>
          </div>
        ) : (
          <div>
            <p className="text-center text-sm font-bold text-slate-600 mb-3">
              {language === 'hi'
                ? 'अब ट्रे पर केवल 4 चीज़ें हैं:'
                : language === 'as'
                ? 'এতিয়া ট্ৰে’ত ৪টা বস্তু আছে:'
                : language === 'bn'
                ? 'এখন ট্রে-তে মাত্র ৪টি জিনিস আছে:'
                : 'Now only 4 objects remain on the tray:'}
            </p>
            <div className="grid grid-cols-4 gap-3 p-4 rounded-3xl bg-slate-50 border border-slate-200 mb-6">
              {visibleAfterHide.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-3 border border-slate-200 flex flex-col items-center"
                >
                  <span className="text-3xl sm:text-4xl" aria-hidden="true">
                    {item.emoji}
                  </span>
                  <span className="mt-1 text-xs font-bold text-slate-700">{tText(item.label, language)}</span>
                </div>
              ))}
            </div>

            <p className="text-center font-display text-lg font-extrabold text-slate-900 mb-3">
              {language === 'hi'
                ? 'कौन-सी चीज़ गायब है?'
                : language === 'as'
                ? 'কোনটো বস্তু নাইকিয়া হ’ল?'
                : language === 'bn'
                ? 'কোন জিনিসটি হারিয়ে গেছে?'
                : 'Which object is MISSING?'}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {current.items.map((opt) => {
                const isSelected = picked === opt.id;
                const isRight = opt.id === current.hiddenId;
                let cls = 'bg-white border-slate-200 hover:border-[#D94A2B]';
                if (picked) {
                  if (isRight) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900';
                  else if (isSelected) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                  else cls = 'bg-slate-50 border-slate-200 opacity-60';
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={!!picked}
                    onClick={() => handlePick(opt.id)}
                    className={`rounded-2xl border-2 p-3 flex flex-col items-center transition-colors ${cls}`}
                  >
                    <span className="text-3xl" aria-hidden="true">
                      {opt.emoji}
                    </span>
                    <span className="mt-1 text-xs font-bold">{tText(opt.label, language)}</span>
                  </button>
                );
              })}
            </div>

            {picked && (
              <div className="mt-5 flex items-center justify-between p-4 rounded-2xl bg-amber-50 border border-amber-200">
                <span className="font-bold text-slate-900 flex items-center gap-2">
                  {picked === current.hiddenId ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600" aria-hidden="true" />
                  )}
                  {picked === current.hiddenId
                    ? TRANSLATIONS[language].gameUi.correctFeedback
                    : TRANSLATIONS[language].gameUi.tryAgainFeedback}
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
        )}
      </div>
    </GameArena>
  );
}

// ============================================================================
// 6. SPOT THE DIFFERENCE (Two Side-by-Side Illustrated SVG Scenes)
// ============================================================================
interface DiffHotspot {
  id: string;
  cx: number;
  cy: number;
  r: number;
  label: LocalizedText;
}

const PARK_DIFFERENCES: DiffHotspot[] = [
  { id: 'sun', cx: 52, cy: 48, r: 28, label: { en: 'Smiling Sun rays', hi: 'सूरज की किरणें', as: 'বেলিৰ কিৰণ', bn: 'হাসিখুশি সূর্যের রশ্মি' } },
  { id: 'roof', cx: 195, cy: 96, r: 30, label: { en: 'Cottage roof colour', hi: 'छत का रंग', as: 'ঘৰৰ চালৰ ৰং', bn: 'ঘরের চালের রঙ' } },
  { id: 'bird', cx: 292, cy: 58, r: 26, label: { en: 'Extra flying bird', hi: 'उड़ती चिड़िया', as: 'উৰি থকা চৰাই', bn: 'উড়ন্ত পাখি' } },
  { id: 'flower', cx: 112, cy: 196, r: 26, label: { en: 'Pink flower on grass', hi: 'गुलाबी फूल', as: 'গুলপীয়া ফুল', bn: 'ঘাসের ওপর গোলাপি ফুল' } },
  { id: 'pond-duck', cx: 282, cy: 190, r: 28, label: { en: 'Little yellow duck', hi: 'पीली बत्तख', as: 'হালধীয়া হাঁহ', bn: 'ছোট্ট হলুদ হাঁস' } },
];

export function SpotTheDifferenceGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useActivityMeta('spot-difference', language);
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);

  const handleFind = (spot: DiffHotspot) => {
    if (foundIds.includes(spot.id) || completed) return;
    playGentleTone(660, 180);
    const next = [...foundIds, spot.id];
    setFoundIds(next);
    if (next.length === PARK_DIFFERENCES.length) {
      setTimeout(() => {
        setCompleted(true);
        onFinish(PARK_DIFFERENCES.length, PARK_DIFFERENCES.length);
      }, 450);
    }
  };

  const reset = () => {
    setFoundIds([]);
    setCompleted(false);
  };

  const renderParkSvg = (variant: 'A' | 'B') => (
    <svg
      viewBox="0 0 340 230"
      className="w-full h-auto rounded-2xl border-2 border-amber-200 bg-[#E0F2FE] select-none"
      role="img"
      aria-label={variant === 'A' ? 'Picture A' : 'Picture B with 5 differences'}
    >
      {/* Sky & Hills */}
      <rect x="0" y="0" width="340" height="150" fill="#E0F2FE" />
      <ellipse cx="90" cy="175" rx="140" ry="60" fill="#BBF7D0" />
      <ellipse cx="265" cy="180" rx="135" ry="65" fill="#86EFAC" />
      <rect x="0" y="165" width="340" height="65" fill="#A7F3D0" />

      {/* Sun (Diff 1: smiley face & orange ring only in B) */}
      <circle cx="52" cy="48" r="22" fill={variant === 'B' ? '#F97316' : '#FACC15'} />
      {variant === 'B' && (
        <g stroke="#F97316" strokeWidth="3" strokeLinecap="round">
          <line x1="52" y1="16" x2="52" y2="23" />
          <line x1="52" y1="73" x2="52" y2="80" />
          <line x1="20" y1="48" x2="27" y2="48" />
          <line x1="77" y1="48" x2="84" y2="48" />
        </g>
      )}

      {/* Fluffy Cloud */}
      <g fill="#FFFFFF">
        <circle cx="135" cy="45" r="14" />
        <circle cx="152" cy="42" r="17" />
        <circle cx="168" cy="46" r="13" />
      </g>

      {/* Tree */}
      <rect x="46" y="128" width="16" height="44" rx="4" fill="#92400E" />
      <circle cx="54" cy="116" r="26" fill="#22C55E" />
      <circle cx="42" cy="110" r="5" fill="#EF4444" />
      <circle cx="64" cy="118" r="5" fill="#EF4444" />

      {/* Cottage (Diff 2: roof colour coral in A vs purple in B) */}
      <rect x="160" y="112" width="70" height="58" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
      <polygon
        points="152,114 195,78 238,114"
        fill={variant === 'B' ? '#8B5CF6' : '#EF4444'}
      />
      <rect x="184" y="138" width="22" height="32" rx="4" fill="#B45309" />
      <rect x="167" y="122" width="14" height="14" rx="2" fill="#BAE6FD" />

      {/* Pond */}
      <ellipse cx="282" cy="192" rx="44" ry="22" fill="#38BDF8" />

      {/* Diff 3: Flying bird in B */}
      {variant === 'B' && (
        <g transform="translate(278,44)">
          <ellipse cx="14" cy="14" rx="12" ry="8" fill="#FB7185" />
          <polygon points="24,14 32,12 25,18" fill="#F59E0B" />
          <circle cx="19" cy="12" r="2" fill="#0F172A" />
        </g>
      )}

      {/* Diff 4: Pink Flower on grass in B */}
      {variant === 'B' && (
        <g transform="translate(112,196)">
          <line x1="0" y1="0" x2="0" y2="18" stroke="#15803D" strokeWidth="3" />
          <circle cx="-7" cy="-2" r="6" fill="#F472B6" />
          <circle cx="7" cy="-2" r="6" fill="#F472B6" />
          <circle cx="0" cy="-9" r="6" fill="#F472B6" />
          <circle cx="0" cy="4" r="6" fill="#F472B6" />
          <circle cx="0" cy="-2" r="5" fill="#FACC15" />
        </g>
      )}

      {/* Diff 5: Duck in pond in B */}
      {variant === 'B' && (
        <g transform="translate(268,176)">
          <ellipse cx="14" cy="14" rx="12" ry="8" fill="#FACC15" />
          <circle cx="22" cy="7" r="7" fill="#FACC15" />
          <polygon points="28,7 34,9 28,11" fill="#F97316" />
          <circle cx="24" cy="6" r="1.5" fill="#0F172A" />
        </g>
      )}

      {/* Clickable hotspots on Picture B */}
      {variant === 'B' &&
        PARK_DIFFERENCES.map((spot) => {
          const isFound = foundIds.includes(spot.id);
          return (
            <g
              key={spot.id}
              onClick={() => handleFind(spot)}
              className="cursor-pointer"
              role="button"
              tabIndex={0}
              aria-label={tText(spot.label, language)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleFind(spot);
              }}
            >
              <circle
                cx={spot.cx}
                cy={spot.cy}
                r={spot.r}
                fill={isFound ? 'rgba(16,185,129,0.18)' : 'transparent'}
                stroke={isFound ? '#059669' : 'transparent'}
                strokeWidth="4"
                strokeDasharray={isFound ? undefined : '4 4'}
              />
            </g>
          );
        })}
    </svg>
  );

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={foundIds.length}
      total={PARK_DIFFERENCES.length}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={reset}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <p className="text-sm font-bold text-slate-700 mb-2 text-center">
            {language === 'hi'
              ? 'चित्र A (मूल)'
              : language === 'as'
              ? 'ছবি A (মূল)'
              : language === 'bn'
              ? 'ছবি A (আসল)'
              : 'Picture A (Original)'}
          </p>
          {renderParkSvg('A')}
        </div>
        <div>
          <p className="text-sm font-bold text-[#D94A2B] mb-2 text-center">
            {language === 'hi'
              ? 'चित्र B — 5 अंतरों पर टैप करें!'
              : language === 'as'
              ? 'ছবি B — ৫টা পাৰ্থক্যত টিপক!'
              : language === 'bn'
              ? 'ছবি B — এখানে ৫টি পার্থক্যে ট্যাপ করো!'
              : 'Picture B — Tap all 5 differences here!'}
          </p>
          {renderParkSvg('B')}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {PARK_DIFFERENCES.map((spot, idx) => {
          const isFound = foundIds.includes(spot.id);
          return (
            <span
              key={spot.id}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border ${
                isFound
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-slate-50 border-slate-200 text-slate-500'
              }`}
            >
              {isFound ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              ) : (
                <span>#{idx + 1}</span>
              )}
              <span>{isFound ? tText(spot.label, language) : '???'}</span>
            </span>
          );
        })}
      </div>
    </GameArena>
  );
}

// ============================================================================
// 7. ODD ONE OUT
// ============================================================================
export function OddOneOutGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useActivityMeta('odd-one-out', language);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const item = ODD_ONE_OUT_BANK[step];

  const handleSelect = (id: string) => {
    if (selected) return;
    setSelected(id);
    if (id === item.oddId) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
    } else {
      playGentleTone(290, 180);
    }
  };

  const handleNext = () => {
    if (step + 1 >= ODD_ONE_OUT_BANK.length) {
      setCompleted(true);
      onFinish(score, ODD_ONE_OUT_BANK.length);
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
      total={ODD_ONE_OUT_BANK.length}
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
      <div className="max-w-xl mx-auto">
        <p className="text-center font-display text-xl font-extrabold text-slate-900 mb-5">
          {language === 'hi'
            ? 'इन 4 चित्रों में से कौन-सा अलग है?'
            : language === 'as'
            ? 'এই ৪খন ছবিৰ মাজত কোনখন বেলেগ?'
            : language === 'bn'
            ? 'এই ৪টির মধ্যে কোনটি অন্যগুলোর থেকে আলাদা?'
            : 'Which one does NOT belong with the other three?'}
        </p>

        <div className="grid grid-cols-2 gap-4">
          {item.choices.map((c) => {
            const isPicked = selected === c.id;
            const isOdd = c.id === item.oddId;
            let style = 'bg-[#FFFDF7] border-amber-200 hover:border-[#D94A2B]';
            if (selected) {
              if (isOdd) style = 'bg-emerald-50 border-emerald-400';
              else if (isPicked) style = 'bg-rose-50 border-rose-400';
              else style = 'bg-slate-50 border-slate-200 opacity-65';
            }
            return (
              <button
                key={c.id}
                type="button"
                disabled={!!selected}
                onClick={() => handleSelect(c.id)}
                className={`rounded-3xl border-2 p-6 flex flex-col items-center transition-all ${style}`}
              >
                <span className="text-5xl" aria-hidden="true">
                  {c.emoji}
                </span>
                <span className="mt-2 font-bold text-slate-800 text-base">{tText(c.label, language)}</span>
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="mt-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-sm font-semibold text-slate-800">
              {selected === item.oddId ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <span>{tText(item.reason, language)}</span>
            </div>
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

// ============================================================================
// 8. MATCH THE SHADOWS
// ============================================================================
const SHADOW_ROUNDS = [
  {
    target: { id: 'elephant', emoji: '🐘', label: { en: 'Elephant', hi: 'हाथी', as: 'হাতী', bn: 'হাতি' } },
    options: [
      { id: 'elephant', emoji: '🐘', label: { en: 'Elephant', hi: 'हाथी', as: 'হাতী', bn: 'হাতি' } },
      { id: 'duck', emoji: '🦆', label: { en: 'Duck', hi: 'बत्तख', as: 'হাঁহ', bn: 'হাঁস' } },
      { id: 'butterfly', emoji: '🦋', label: { en: 'Butterfly', hi: 'तितली', as: 'পখিলা', bn: 'প্রজাপতি' } },
      { id: 'tree', emoji: '🌳', label: { en: 'Tree', hi: 'पेड़', as: 'গছ', bn: 'গাছ' } },
    ],
  },
  {
    target: { id: 'umbrella', emoji: '☂️', label: { en: 'Umbrella', hi: 'छाता', as: 'ছাতি', bn: 'ছাতা' } },
    options: [
      { id: 'car', emoji: '🚗', label: { en: 'Car', hi: 'कार', as: 'গাড়ী', bn: 'গাড়ি' } },
      { id: 'umbrella', emoji: '☂️', label: { en: 'Umbrella', hi: 'छाता', as: 'ছাতি', bn: 'ছাতা' } },
      { id: 'rocket', emoji: '🚀', label: { en: 'Rocket', hi: 'रॉकेट', as: 'ৰকেট', bn: 'রকেট' } },
      { id: 'apple', emoji: '🍎', label: { en: 'Apple', hi: 'सेब', as: 'আপেল', bn: 'আপেল' } },
    ],
  },
  {
    target: { id: 'butterfly', emoji: '🦋', label: { en: 'Butterfly', hi: 'तितली', as: 'পখিলা', bn: 'প্রজাপতি' } },
    options: [
      { id: 'turtle', emoji: '🐢', label: { en: 'Turtle', hi: 'कछुआ', as: 'কাছ', bn: 'কচ্ছপ' } },
      { id: 'owl', emoji: '🦉', label: { en: 'Owl', hi: 'उल्लू', as: 'ফেঁচা', bn: 'পেঁচা' } },
      { id: 'butterfly', emoji: '🦋', label: { en: 'Butterfly', hi: 'तितली', as: 'পখিলা', bn: 'প্রজাপতি' } },
      { id: 'boat', emoji: '⛵', label: { en: 'Sailboat', hi: 'नाव', as: 'নাও', bn: 'নৌকা' } },
    ],
  },
  {
    target: { id: 'rocket', emoji: '🚀', label: { en: 'Rocket', hi: 'रॉकेट', as: 'ৰকেট', bn: 'রকেট' } },
    options: [
      { id: 'rocket', emoji: '🚀', label: { en: 'Rocket', hi: 'रॉकेट', as: 'ৰকেট', bn: 'রকেট' } },
      { id: 'bus', emoji: '🚌', label: { en: 'Bus', hi: 'बस', as: 'বাছ', bn: 'বাস' } },
      { id: 'star', emoji: '⭐', label: { en: 'Star', hi: 'तारा', as: 'তৰা', bn: 'তারা' } },
      { id: 'carrot', emoji: '🥕', label: { en: 'Carrot', hi: 'गाजर', as: 'গাজৰ', bn: 'গাজর' } },
    ],
  },
  {
    target: { id: 'boat', emoji: '⛵', label: { en: 'Sailboat', hi: 'नाव', as: 'নাও', bn: 'নৌকা' } },
    options: [
      { id: 'bicycle', emoji: '🚲', label: { en: 'Bicycle', hi: 'साइकिल', as: 'চাইকেল', bn: 'সাইকেল' } },
      { id: 'house', emoji: '🏠', label: { en: 'House', hi: 'घर', as: 'ঘৰ', bn: 'বাড়ি' } },
      { id: 'flower', emoji: '🌻', label: { en: 'Sunflower', hi: 'सूरजमुखी', as: 'সূৰ্যমুখী', bn: 'সূর্যমুখী' } },
      { id: 'boat', emoji: '⛵', label: { en: 'Sailboat', hi: 'नाव', as: 'নাও', bn: 'নৌকা' } },
    ],
  },
];

export function ShadowMatchGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useActivityMeta('shadow-match', language);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const current = SHADOW_ROUNDS[step];

  const handleChoose = (id: string) => {
    if (selected) return;
    setSelected(id);
    if (id === current.target.id) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
    } else {
      playGentleTone(280, 180);
    }
  };

  const handleNext = () => {
    if (step + 1 >= SHADOW_ROUNDS.length) {
      setCompleted(true);
      onFinish(score, SHADOW_ROUNDS.length);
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
      total={SHADOW_ROUNDS.length}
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
        <div className="inline-flex flex-col items-center justify-center w-44 h-44 rounded-3xl bg-amber-50 border-2 border-dashed border-amber-300 mb-6">
          <span
            className="text-7xl select-none transition-all duration-300"
            style={{
              filter: selected ? 'none' : 'brightness(0) contrast(1.2)',
            }}
            aria-label="Mystery shadow"
          >
            {current.target.emoji}
          </span>
          <span className="mt-2 text-xs font-bold text-slate-500">
            {selected
              ? tText(current.target.label, language)
              : language === 'hi'
              ? 'यह किसकी परछाई है?'
              : language === 'as'
              ? 'এইটো কাৰ ছাঁ?'
              : language === 'bn'
              ? 'এটা কার ছায়া?'
              : 'Whose shadow is this?'}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {current.options.map((opt) => {
            const isRight = opt.id === current.target.id;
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
                onClick={() => handleChoose(opt.id)}
                className={`rounded-2xl border-2 p-4 flex flex-col items-center transition-colors ${cls}`}
              >
                <span className="text-4xl" aria-hidden="true">
                  {opt.emoji}
                </span>
                <span className="mt-1.5 text-sm font-bold text-slate-800">{tText(opt.label, language)}</span>
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="mt-5 flex items-center justify-between p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <span className="font-bold text-slate-900">
              {selected === current.target.id
                ? TRANSLATIONS[language].gameUi.correctFeedback
                : TRANSLATIONS[language].gameUi.tryAgainFeedback}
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
    </GameArena>
  );
}

// ============================================================================
// 9. COMPLETE THE PATTERN TRAIN
// ============================================================================
export function PatternTrainGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useActivityMeta('pattern-train', language);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const pool = PATTERN_TRAIN_BANK.filter((p) => p.difficulty === difficulty);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const current = pool[step] ?? pool[0];

  const reset = (nextDiff: Difficulty) => {
    setDifficulty(nextDiff);
    setStep(0);
    setScore(0);
    setSelected(null);
    setCompleted(false);
  };

  const handlePick = (opt: string) => {
    if (selected) return;
    setSelected(opt);
    if (opt === current.answer) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
    } else {
      playGentleTone(280, 180);
    }
  };

  const handleNext = () => {
    if (step + 1 >= pool.length) {
      setCompleted(true);
      onFinish(score, pool.length);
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
      total={pool.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => reset(difficulty)}
      extraControls={<DifficultyBar language={language} difficulty={difficulty} onChange={reset} />}
    >
      <div className="max-w-2xl mx-auto text-center">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 p-5 rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 mb-6">
          <span className="text-3xl sm:text-4xl mr-1" aria-hidden="true">
            🚂
          </span>
          {current.sequence.map((tok, i) => (
            <div
              key={i}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white border-2 border-amber-200 flex items-center justify-center text-3xl sm:text-4xl shadow-xs"
            >
              {tok}
            </div>
          ))}
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-amber-100 border-2 border-dashed border-[#D94A2B] flex items-center justify-center text-3xl font-extrabold text-[#D94A2B]">
            {selected ? current.answer : '?'}
          </div>
        </div>

        <p className="font-bold text-slate-700 mb-4">
          {language === 'hi'
            ? 'अगले डिब्बे में क्या आएगा?'
            : language === 'as'
            ? 'পৰৱৰ্তী ডবাত কি আহিব?'
            : language === 'bn'
            ? 'প্যাটার্ন ট্রেনের পরের বগিতে কী আসবে?'
            : 'What comes next in the pattern train?'}
        </p>

        <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
          {current.options.map((opt) => {
            const isRight = opt === current.answer;
            const isPicked = selected === opt;
            let cls = 'bg-white border-slate-200 hover:border-[#D94A2B]';
            if (selected) {
              if (isRight) cls = 'bg-emerald-50 border-emerald-400';
              else if (isPicked) cls = 'bg-rose-50 border-rose-400';
              else cls = 'bg-slate-50 border-slate-200 opacity-60';
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={!!selected}
                onClick={() => handlePick(opt)}
                className={`h-20 rounded-2xl border-2 text-4xl flex items-center justify-center transition-all ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selected && (
          <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <span className="font-bold text-slate-900">
              {selected === current.answer
                ? TRANSLATIONS[language].gameUi.correctFeedback
                : TRANSLATIONS[language].gameUi.tryAgainFeedback}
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
    </GameArena>
  );
}

// ============================================================================
// 10. VISUAL RECALL CHALLENGE (Calm untimed Study -> Answer)
// ============================================================================
export function VisualRecallGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useActivityMeta('visual-recall', language);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState<'study' | 'question'>('study');
  const [selected, setSelected] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const scene = VISUAL_RECALL_SCENES[step];

  const handleAnswer = (ans: string) => {
    if (selected) return;
    setSelected(ans);
    if (ans === scene.correctAnswer) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
    } else {
      playGentleTone(280, 180);
    }
  };

  const handleNext = () => {
    if (step + 1 >= VISUAL_RECALL_SCENES.length) {
      setCompleted(true);
      onFinish(score, VISUAL_RECALL_SCENES.length);
      return;
    }
    setStep((s) => s + 1);
    setPhase('study');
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
      total={VISUAL_RECALL_SCENES.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => {
        setStep(0);
        setScore(0);
        setPhase('study');
        setSelected(null);
        setCompleted(false);
      }}
    >
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="font-display text-xl font-extrabold text-slate-900 mb-4">
          {tText(scene.title, language)}
        </h2>

        {phase === 'study' ? (
          <div>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {scene.items.map((it, idx) => (
                <div
                  key={idx}
                  className={`${it.color} rounded-2xl border border-amber-200/80 p-4 flex flex-col items-center`}
                >
                  <div className="flex flex-wrap justify-center gap-1 text-3xl sm:text-4xl">
                    {Array.from({ length: it.count }).map((_, n) => (
                      <span key={n} aria-hidden="true">
                        {it.emoji}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 text-sm font-bold text-slate-800">{tText(it.label, language)}</p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setPhase('question')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold"
            >
              <Eye className="w-5 h-5" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'मैं तैयार हूँ — सवाल पूछें!'
                  : language === 'as'
                  ? 'মই সাজু — প্ৰশ্ন সোধক!'
                  : language === 'bn'
                  ? 'আমি তৈরি — প্রশ্ন করো!'
                  : "I'm Ready — Ask Me!"}
              </span>
            </button>
          </div>
        ) : (
          <div>
            <div className="p-5 rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 mb-5 flex items-center justify-center gap-3">
              <p className="font-display text-xl font-extrabold text-slate-900">
                {tText(scene.question, language)}
              </p>
              <button
                type="button"
                onClick={() => speakText(tText(scene.question, language), language)}
                aria-label="Read question aloud"
                className="p-2 rounded-xl bg-white border border-amber-200 text-amber-800 hover:bg-amber-100 shrink-0"
              >
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-3 max-w-md mx-auto">
              {scene.options.map((opt) => {
                const isRight = opt === scene.correctAnswer;
                const isPicked = selected === opt;
                let cls = 'bg-white border-slate-200 hover:border-[#D94A2B]';
                if (selected) {
                  if (isRight) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900';
                  else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                  else cls = 'bg-slate-50 border-slate-200 opacity-60';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={!!selected}
                    onClick={() => handleAnswer(opt)}
                    className={`h-16 rounded-2xl border-2 font-display text-2xl font-extrabold transition-colors ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selected && (
              <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-amber-50 border border-amber-200">
                <span className="font-bold text-slate-900">
                  {selected === scene.correctAnswer
                    ? TRANSLATIONS[language].gameUi.correctFeedback
                    : `${TRANSLATIONS[language].gameUi.tryAgainFeedback} (${scene.correctAnswer})`}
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
        )}
      </div>
    </GameArena>
  );
}
