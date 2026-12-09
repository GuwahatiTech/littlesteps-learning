import React, { useMemo, useState } from 'react';
import { RotateCcw, Sparkles, Volume2 } from 'lucide-react';
import { Language, NewGameId, tText } from '../../types/learning';
import { getActivityById } from '../../data/activitiesCatalog';
import {
  BALANCE_SCALE_ROUNDS,
  CALENDAR_ROUNDS,
  CODE_BREAKER_ROUNDS,
  COMPOUND_WORD_ROUNDS,
  generateNumberBondBoard,
  NUMBER_LINE_ROUNDS,
  PAIR_MATCH_GAMES_DATA,
  PLACE_VALUE_TARGETS,
  RHYME_CATCHER_ROUNDS,
  SCRAMBLE_GAMES_DATA,
  SHAPE_COUNT_ROUNDS,
  SORTING_GAMES_DATA,
  type PairMatchGameId,
  type ScrambleGameId,
  type SortingGameId,
} from '../../data/newGamesBank';
import { GameArena } from './GameArena';
import { playGentleTone, speakText } from '../../utils/speechAndAudio';

interface NewGameProps {
  gameId: NewGameId;
  language: Language;
  bestScore?: number;
  onBack: () => void;
  onFinish: (score: number, total: number) => void;
}

// =========================================================================
// 1. INTERACTIVE SORTING BUCKET ENGINE (5 GAMES)
// =========================================================================
function SortingBucketGame({
  gameId,
  language,
  bestScore,
  onBack,
  onFinish,
}: NewGameProps & { gameId: SortingGameId }) {
  const meta = getActivityById(gameId);
  const data = SORTING_GAMES_DATA[gameId];

  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [firstTryClean, setFirstTryClean] = useState(true);
  const [sortedMap, setSortedMap] = useState<Record<string, string[]>>({});
  const [feedback, setFeedback] = useState<'correct' | 'try' | null>(null);
  const [completed, setCompleted] = useState(false);

  const current = data.items[step];

  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setFirstTryClean(true);
    setSortedMap({});
    setFeedback(null);
    setCompleted(false);
  };

  const handleDrop = (bucketId: string) => {
    if (!current || feedback === 'correct') return;

    if (bucketId === current.bucketId) {
      playGentleTone(660, 140);
      const nextScore = firstTryClean ? score + 1 : score;
      setScore(nextScore);
      setSortedMap((prev) => ({
        ...prev,
        [bucketId]: [...(prev[bucketId] ?? []), current.emoji],
      }));
      setFeedback('correct');

      window.setTimeout(() => {
        if (step + 1 >= data.items.length) {
          setCompleted(true);
          onFinish(nextScore, data.items.length);
        } else {
          setStep((s) => s + 1);
          setFirstTryClean(true);
          setFeedback(null);
        }
      }, 550);
    } else {
      playGentleTone(280, 120);
      setFirstTryClean(false);
      setFeedback('try');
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
      total={data.items.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
    >
      {current && (
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Active Item Card */}
          <div className="rounded-3xl bg-[#FFFDF8] border-2 border-amber-200 p-6 text-center flex flex-col items-center">
            <span className="text-6xl mb-3" aria-hidden="true">
              {current.emoji}
            </span>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {tText(current.label, language)}
            </p>
            <button
              type="button"
              onClick={() => speakText(tText(current.label, language), language)}
              className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-amber-50 text-xs font-bold text-slate-700"
            >
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{language === 'hi' ? 'सुनें' : language === 'as' ? 'শুনক' : language === 'bn' ? 'শোনো' : 'Hear Word'}</span>
            </button>
            {feedback === 'try' && (
              <p className="mt-3 text-sm font-bold text-amber-800">
                {language === 'hi'
                  ? 'अच्छा प्रयास! दूसरी टोकरी आज़माएँ 💛'
                  : language === 'as'
                  ? 'ভাল চেষ্টা! আনটো পাচিত চেষ্টা কৰক 💛'
                  : language === 'bn'
                  ? 'ভালো চেষ্টা! অন্য ঝুড়িটি চেষ্টা করো 💛'
                  : 'Nice try! Let’s test another basket 💛'}
              </p>
            )}
            {feedback === 'correct' && (
              <p className="mt-3 text-sm font-bold text-emerald-700">
                {language === 'hi'
                  ? 'शाबाश! सही टोकरी! ⭐'
                  : language === 'as'
                  ? 'বঢ়িয়া! শুদ্ধ পাচি! ⭐'
                  : language === 'bn'
                  ? 'দারুণ! সঠিক ঝুড়ি! ⭐'
                  : 'Awesome! Right basket! ⭐'}
              </p>
            )}
          </div>

          {/* Interactive Baskets */}
          <div
            className={`grid gap-4 ${
              data.buckets.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
            }`}
          >
            {data.buckets.map((bucket) => {
              const collected = sortedMap[bucket.id] ?? [];
              return (
                <button
                  key={bucket.id}
                  type="button"
                  onClick={() => handleDrop(bucket.id)}
                  data-correct={bucket.id === current.bucketId ? 'true' : 'false'}
                  className={`rounded-3xl border-2 p-5 text-center transition-transform hover:scale-[1.02] active:scale-[0.98] ${bucket.bgClass}`}
                >
                  <span className="text-4xl block mb-2" aria-hidden="true">
                    {bucket.emoji}
                  </span>
                  <span className="font-display text-xl font-extrabold text-slate-900 block">
                    {tText(bucket.label, language)}
                  </span>
                  <div className="mt-3 min-h-[36px] rounded-2xl bg-white/80 px-3 py-1.5 flex flex-wrap items-center justify-center gap-1.5 text-xl">
                    {collected.length === 0 ? (
                      <span className="text-xs font-semibold text-slate-400">
                        {language === 'hi'
                          ? 'यहाँ टैप करें'
                          : language === 'as'
                          ? 'ইয়াত টেপ কৰক'
                          : language === 'bn'
                          ? 'এখানে ট্যাপ করো'
                          : 'Tap to drop here'}
                      </span>
                    ) : (
                      collected.map((e, i) => <span key={i}>{e}</span>)
                    )}
                  </div>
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
// 2. WORD SCRAMBLE BUILDER ENGINE (2 GAMES)
// =========================================================================
function scrambleLetters(word: string): string[] {
  const arr = word.split('');
  if (arr.length <= 1) return arr;
  // Deterministic non-identical rotation + swap so scrambled order differs from answer
  const rotated = [...arr.slice(1), arr[0]];
  if (rotated.length >= 4) {
    [rotated[0], rotated[2]] = [rotated[2], rotated[0]];
  }
  return rotated.join('') === word ? [...arr].reverse() : rotated;
}

function WordScrambleGame({
  gameId,
  language,
  bestScore,
  onBack,
  onFinish,
}: NewGameProps & { gameId: ScrambleGameId }) {
  const meta = getActivityById(gameId);
  const words = SCRAMBLE_GAMES_DATA[gameId];

  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [completed, setCompleted] = useState(false);

  const current = words[step];
  const letters = useMemo(() => (current ? scrambleLetters(current.word) : []), [current]);

  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setPickedIndices([]);
    setStatus('idle');
    setCompleted(false);
  };

  const handleTapTile = (tileIdx: number) => {
    if (status === 'correct' || pickedIndices.includes(tileIdx) || !current) return;
    playGentleTone(520, 90);
    const next = [...pickedIndices, tileIdx];
    setPickedIndices(next);
    setStatus('idle');

    if (next.length === current.word.length) {
      const built = next.map((i) => letters[i]).join('');
      if (built === current.word) {
        playGentleTone(700, 180);
        speakText(current.word, 'en');
        const nextScore = score + 1;
        setScore(nextScore);
        setStatus('correct');
        window.setTimeout(() => {
          if (step + 1 >= words.length) {
            setCompleted(true);
            onFinish(nextScore, words.length);
          } else {
            setStep((s) => s + 1);
            setPickedIndices([]);
            setStatus('idle');
          }
        }, 700);
      } else {
        playGentleTone(260, 140);
        setStatus('wrong');
      }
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
      onPlayAgain={handleRestart}
    >
      {current && (
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <div className="rounded-3xl bg-[#FFFDF8] border border-amber-200 p-6">
            <span className="text-6xl block mb-2" aria-hidden="true">
              {current.emoji}
            </span>
            <p className="text-base font-bold text-slate-700">{tText(current.clue, language)}</p>
            <button
              type="button"
              onClick={() => speakText(current.word, 'en')}
              className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-amber-50 text-xs font-bold text-slate-700"
            >
              <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'अंग्रेज़ी शब्द सुनें'
                  : language === 'as'
                  ? 'ইংৰাজী শব্দ শুনক'
                  : language === 'bn'
                  ? 'ইংরেজি শব্দ শোনো'
                  : 'Hear English Word'}
              </span>
            </button>
          </div>

          {/* Letter Slots */}
          <div className="flex items-center justify-center gap-2.5 flex-wrap">
            {current.word.split('').map((_, slotIdx) => {
              const tileIdx = pickedIndices[slotIdx];
              const char = tileIdx !== undefined ? letters[tileIdx] : '';
              return (
                <div
                  key={slotIdx}
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 flex items-center justify-center font-display text-2xl sm:text-3xl font-extrabold ${
                    status === 'correct'
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-800'
                      : status === 'wrong'
                      ? 'bg-rose-50 border-rose-300 text-rose-800'
                      : 'bg-white border-amber-300 text-slate-900'
                  }`}
                >
                  {char}
                </div>
              );
            })}
          </div>

          {/* Shuffled Tiles */}
          <div className="flex items-center justify-center gap-3 flex-wrap">
            {letters.map((ch, idx) => {
              const used = pickedIndices.includes(idx);
              return (
                <button
                  key={`${step}-${idx}`}
                  type="button"
                  disabled={used}
                  onClick={() => handleTapTile(idx)}
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 font-display text-2xl font-extrabold transition-all ${
                    used
                      ? 'bg-slate-100 border-slate-200 text-slate-300 scale-95'
                      : 'bg-[#FFF9EC] border-amber-300 text-slate-900 hover:bg-amber-100 hover:-translate-y-0.5 shadow-xs'
                  }`}
                >
                  {ch}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setPickedIndices([]);
                setStatus('idle');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'साफ़ करें'
                  : language === 'as'
                  ? 'পুনৰ চেষ্টা'
                  : language === 'bn'
                  ? 'আবার সাজাও'
                  : 'Clear Letters'}
              </span>
            </button>
            {status === 'wrong' && (
              <span className="text-sm font-bold text-amber-800">
                {language === 'hi'
                  ? 'अक्षरों को दूसरे क्रम में टैप करके देखें!'
                  : language === 'as'
                  ? 'আখৰবোৰ বেলেগ ক্ৰমত টেপ কৰি চাওক!'
                  : language === 'bn'
                  ? 'অক্ষরগুলো অন্য ক্রমে ট্যাপ করে দেখো!'
                  : 'Try tapping the letters in a different order!'}
              </span>
            )}
          </div>
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// 3. MAKE 10 / MAKE 20 NUMBER BONDS BOARD (2 GAMES)
// =========================================================================
function NumberBondsGame({
  gameId,
  target,
  language,
  bestScore,
  onBack,
  onFinish,
}: NewGameProps & { target: 10 | 20 }) {
  const meta = getActivityById(gameId);
  const tiles = useMemo(() => generateNumberBondBoard(target), [target]);
  const totalPairs = tiles.length / 2;

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [message, setMessage] = useState<string>('');
  const [completed, setCompleted] = useState(false);

  const handleRestart = () => {
    setSelectedId(null);
    setMatchedIds([]);
    setMessage('');
    setCompleted(false);
  };

  const handleTap = (tileId: string) => {
    if (matchedIds.includes(tileId)) return;
    if (selectedId === tileId) {
      setSelectedId(null);
      return;
    }

    if (!selectedId) {
      playGentleTone(480, 80);
      setSelectedId(tileId);
      setMessage('');
      return;
    }

    const first = tiles.find((t) => t.id === selectedId);
    const second = tiles.find((t) => t.id === tileId);
    if (!first || !second) return;

    if (first.value + second.value === target) {
      playGentleTone(680, 150);
      const nextMatched = [...matchedIds, first.id, second.id];
      setMatchedIds(nextMatched);
      setSelectedId(null);
      setMessage(`✨ ${first.value} + ${second.value} = ${target}!`);
      if (nextMatched.length === tiles.length) {
        window.setTimeout(() => {
          setCompleted(true);
          onFinish(totalPairs, totalPairs);
        }, 450);
      }
    } else {
      playGentleTone(260, 120);
      setMessage(
        language === 'hi'
          ? `${first.value} + ${second.value} = ${first.value + second.value} — ${target} बनाने की कोशिश करें!`
          : language === 'as'
          ? `${first.value} + ${second.value} = ${first.value + second.value} — ${target} বনাবলৈ চেষ্টা কৰক!`
          : language === 'bn'
          ? `${first.value} + ${second.value} = ${first.value + second.value} — ${target} বানানোর চেষ্টা করো!`
          : `${first.value} + ${second.value} = ${first.value + second.value} — try making ${target}!`
      );
      setSelectedId(null);
    }
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={matchedIds.length / 2}
      total={totalPairs}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
    >
      <div className="max-w-2xl mx-auto space-y-5">
        <div className="rounded-2xl bg-[#FFF9EC] border border-amber-200 px-4 py-3 text-center">
          <p className="font-display text-lg font-extrabold text-amber-950">
            🎯{' '}
            {language === 'hi'
              ? 'लक्ष्य जोड़:'
              : language === 'as'
              ? 'লক্ষ্য যোগফল:'
              : language === 'bn'
              ? 'লক্ষ্য যোগফল:'
              : 'Target Sum:'}{' '}
            {target} {message ? `· ${message}` : ''}
          </p>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3.5">
          {tiles.map((tile) => {
            const isMatched = matchedIds.includes(tile.id);
            const isSelected = selectedId === tile.id;
            return (
              <button
                key={tile.id}
                type="button"
                disabled={isMatched}
                onClick={() => handleTap(tile.id)}
                className={`h-20 rounded-2xl border-2 font-display text-3xl font-extrabold tabular-nums transition-all ${
                  isMatched
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-600 opacity-60'
                    : isSelected
                    ? 'bg-[#D94A2B] border-[#D94A2B] text-white scale-105 shadow-sm'
                    : 'bg-white border-amber-200 text-slate-900 hover:bg-amber-50 hover:border-amber-400'
                }`}
              >
                {tile.value}
              </button>
            );
          })}
        </div>
      </div>
    </GameArena>
  );
}

// =========================================================================
// 4. TWO-COLUMN PAIR MATCH ENGINE (3 GAMES)
// =========================================================================
function PairMatchBoardGame({
  gameId,
  language,
  bestScore,
  onBack,
  onFinish,
}: NewGameProps & { gameId: PairMatchGameId }) {
  const meta = getActivityById(gameId);
  const pairs = PAIR_MATCH_GAMES_DATA[gameId];
  const rightOrder = useMemo(
    () => [...pairs].sort((a, b) => a.rightLabel.en.localeCompare(b.rightLabel.en)),
    [pairs]
  );

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [oops, setOops] = useState(false);
  const [completed, setCompleted] = useState(false);

  const handleRestart = () => {
    setSelectedLeft(null);
    setMatchedIds([]);
    setOops(false);
    setCompleted(false);
  };

  const handlePickLeft = (id: string, label: string) => {
    if (matchedIds.includes(id)) return;
    setSelectedLeft(id);
    setOops(false);
    speakText(label, language);
  };

  const handlePickRight = (id: string) => {
    if (!selectedLeft || matchedIds.includes(id)) return;
    if (selectedLeft === id) {
      playGentleTone(660, 150);
      const next = [...matchedIds, id];
      setMatchedIds(next);
      setSelectedLeft(null);
      setOops(false);
      if (next.length === pairs.length) {
        window.setTimeout(() => {
          setCompleted(true);
          onFinish(pairs.length, pairs.length);
        }, 450);
      }
    } else {
      playGentleTone(260, 130);
      setOops(true);
    }
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={matchedIds.length}
      total={pairs.length}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
    >
      <div className="max-w-3xl mx-auto space-y-4">
        {oops && (
          <p className="text-center text-sm font-bold text-amber-800">
            {language === 'hi'
              ? 'अभी जोड़ी नहीं बनी — दाईं ओर का दूसरा कार्ड आज़माएँ! 💛'
              : language === 'as'
              ? 'এতিয়াও যোৰা মিলা নাই — সোঁফালৰ আন এখন কাৰ্ড চাওক! 💛'
              : language === 'bn'
              ? 'এখনো জোড়া মেলেনি — ডান পাশের অন্য কার্ডটি চেষ্টা করো! 💛'
              : 'Not a match yet — try another card on the right! 💛'}
          </p>
        )}
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          <div className="space-y-3">
            {pairs.map((p) => {
              const matched = matchedIds.includes(p.id);
              const active = selectedLeft === p.id;
              return (
                <button
                  key={`L-${p.id}`}
                  type="button"
                  disabled={matched}
                  onClick={() => handlePickLeft(p.id, tText(p.leftLabel, language))}
                  className={`w-full px-4 py-3.5 rounded-2xl border-2 text-left font-bold flex items-center gap-3 transition-all ${
                    matched
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                      : active
                      ? 'bg-[#D94A2B] border-[#D94A2B] text-white shadow-sm'
                      : 'bg-white border-slate-200 hover:border-amber-400 text-slate-900'
                  }`}
                >
                  <span className="text-2xl">{p.leftEmoji}</span>
                  <span className="text-sm sm:text-base">{tText(p.leftLabel, language)}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            {rightOrder.map((p) => {
              const matched = matchedIds.includes(p.id);
              return (
                <button
                  key={`R-${p.id}`}
                  type="button"
                  disabled={matched || !selectedLeft}
                  onClick={() => handlePickRight(p.id)}
                  className={`w-full px-4 py-3.5 rounded-2xl border-2 text-left font-bold flex items-center gap-3 transition-all ${
                    matched
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                      : selectedLeft
                      ? 'bg-[#FFF9EC] border-amber-300 hover:bg-amber-100 text-slate-900'
                      : 'bg-slate-50 border-slate-200 text-slate-500'
                  }`}
                >
                  <span className="text-2xl">{p.rightEmoji}</span>
                  <span className="text-sm sm:text-base">{tText(p.rightLabel, language)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </GameArena>
  );
}

// =========================================================================
// 5. FROG NUMBER LINE HOPPER GAME
// =========================================================================
function NumberLineHopperGame({ language, bestScore, onBack, onFinish }: Omit<NewGameProps, 'gameId'>) {
  const meta = getActivityById('number-line-hopper');
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [landed, setLanded] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const round = NUMBER_LINE_ROUNDS[step];

  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setLanded(null);
    setCompleted(false);
  };

  const handleTapStone = (num: number) => {
    if (landed !== null || !round) return;
    if (num === round.answer) {
      playGentleTone(680, 150);
      setLanded(num);
      const nextScore = score + 1;
      setScore(nextScore);
      window.setTimeout(() => {
        if (step + 1 >= NUMBER_LINE_ROUNDS.length) {
          setCompleted(true);
          onFinish(nextScore, NUMBER_LINE_ROUNDS.length);
        } else {
          setStep((s) => s + 1);
          setLanded(null);
        }
      }, 750);
    } else {
      playGentleTone(270, 120);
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
      total={NUMBER_LINE_ROUNDS.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
    >
      {round && (
        <div className="space-y-6 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-3xl bg-[#DCFCE7] border-2 border-emerald-300">
            <span className="text-3xl">🐸</span>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums">
              {round.start} {round.op} {round.hops} = ?
            </p>
          </div>
          <p className="text-sm font-semibold text-slate-600">
            {language === 'hi' ? (
              <>
                पत्थर <strong>{round.start}</strong> से शुरू करें और <strong>{round.hops}</strong> कदम{' '}
                {round.op === '+' ? 'आगे →' : 'पीछे ←'} कूदें!
              </>
            ) : language === 'as' ? (
              <>
                শিল <strong>{round.start}</strong> ৰ পৰা আৰম্ভ কৰি <strong>{round.hops}</strong> খোজ{' '}
                {round.op === '+' ? 'আগলৈ →' : 'পিছলৈ ←'} জঁপিয়াওক!
              </>
            ) : language === 'bn' ? (
              <>
                পাথর <strong>{round.start}</strong> থেকে শুরু করে <strong>{round.hops}</strong> ধাপ{' '}
                {round.op === '+' ? 'সামনে →' : 'পিছনে ←'} লাফ দাও!
              </>
            ) : (
              <>
                Start on stone <strong>{round.start}</strong> and hop <strong>{round.hops}</strong> stones{' '}
                {round.op === '+' ? 'forward →' : 'backward ←'}!
              </>
            )}
          </p>

          <div className="grid grid-cols-7 sm:grid-cols-11 gap-2 max-w-4xl mx-auto">
            {Array.from({ length: 21 }, (_, n) => {
              const isStart = n === round.start && landed === null;
              const isLanded = landed === n;
              return (
                <button
                  key={n}
                  type="button"
                  onClick={() => handleTapStone(n)}
                  data-correct={n === round.answer ? 'true' : 'false'}
                  className={`h-14 rounded-2xl border-2 font-display text-lg font-extrabold tabular-nums flex flex-col items-center justify-center transition-all ${
                    isLanded
                      ? 'bg-emerald-500 border-emerald-600 text-white scale-110'
                      : isStart
                      ? 'bg-amber-200 border-amber-400 text-slate-900'
                      : 'bg-white border-slate-200 hover:border-emerald-400 hover:bg-emerald-50 text-slate-800'
                  }`}
                >
                  {(isStart || isLanded) && <span className="text-xs leading-none">🐸</span>}
                  <span>{n}</span>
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
// 6. TENS & ONES PLACE VALUE BLOCK BUILDER
// =========================================================================
function PlaceValueBlocksGame({ language, bestScore, onBack, onFinish }: Omit<NewGameProps, 'gameId'>) {
  const meta = getActivityById('place-value-blocks');
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [tens, setTens] = useState(0);
  const [ones, setOnes] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'ok' | 'hint'>('idle');
  const [completed, setCompleted] = useState(false);

  const target = PLACE_VALUE_TARGETS[step];
  const currentTotal = tens * 10 + ones;

  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setTens(0);
    setOnes(0);
    setFeedback('idle');
    setCompleted(false);
  };

  const handleCheck = () => {
    if (currentTotal === target) {
      playGentleTone(700, 180);
      const nextScore = score + 1;
      setScore(nextScore);
      setFeedback('ok');
      window.setTimeout(() => {
        if (step + 1 >= PLACE_VALUE_TARGETS.length) {
          setCompleted(true);
          onFinish(nextScore, PLACE_VALUE_TARGETS.length);
        } else {
          setStep((s) => s + 1);
          setTens(0);
          setOnes(0);
          setFeedback('idle');
        }
      }, 650);
    } else {
      playGentleTone(280, 120);
      setFeedback('hint');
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
      total={PLACE_VALUE_TARGETS.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
    >
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-[#E0F2FE] border-2 border-sky-200 p-5">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-sky-800">
              {language === 'hi'
                ? 'लक्ष्य संख्या'
                : language === 'as'
                ? 'লক্ষ্য সংখ্যা'
                : language === 'bn'
                ? 'লক্ষ্য সংখ্যা'
                : 'Target Number'}
            </p>
            <p className="font-display text-4xl font-extrabold text-slate-900 tabular-nums">{target}</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-600">
              {language === 'hi'
                ? 'आपके ब्लॉक'
                : language === 'as'
                ? 'আপোনাৰ ব্লক'
                : language === 'bn'
                ? 'তোমার ব্লক'
                : 'Your Blocks'}
            </p>
            <p className="font-display text-3xl font-extrabold text-sky-900 tabular-nums">
              {tens}0 + {ones} = {currentTotal}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Tens Column */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="font-display font-extrabold text-slate-900">
                {language === 'hi'
                  ? `दहाई छड़ें (10): ${tens}`
                  : language === 'as'
                  ? `দহক দণ্ড (10): ${tens}`
                  : language === 'bn'
                  ? `দশকের দণ্ড (10): ${tens}`
                  : `Tens Rods (10s): ${tens}`}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setTens((t) => Math.max(0, t - 1))}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 font-extrabold text-sm"
                >
                  −10
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playGentleTone(440, 80);
                    setTens((t) => Math.min(9, t + 1));
                    setFeedback('idle');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-sm"
                >
                  +10
                </button>
              </div>
            </div>
            <div className="min-h-[92px] flex flex-wrap items-end gap-2 bg-slate-50 rounded-2xl p-3">
              {Array.from({ length: tens }).map((_, i) => (
                <div
                  key={i}
                  className="w-6 h-16 rounded-lg bg-sky-400 border-2 border-sky-600 flex items-center justify-center text-[10px] font-extrabold text-white"
                >
                  10
                </div>
              ))}
            </div>
          </div>

          {/* Ones Column */}
          <div className="rounded-3xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="font-display font-extrabold text-slate-900">
                {language === 'hi'
                  ? `इकाई घन (1): ${ones}`
                  : language === 'as'
                  ? `একক ঘনক (1): ${ones}`
                  : language === 'bn'
                  ? `এককের ঘনক (1): ${ones}`
                  : `Ones Cubes (1s): ${ones}`}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setOnes((o) => Math.max(0, o - 1))}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 font-extrabold text-sm"
                >
                  −1
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playGentleTone(580, 80);
                    setOnes((o) => Math.min(9, o + 1));
                    setFeedback('idle');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-sm"
                >
                  +1
                </button>
              </div>
            </div>
            <div className="min-h-[92px] flex flex-wrap items-end gap-2 bg-slate-50 rounded-2xl p-3">
              {Array.from({ length: ones }).map((_, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-lg bg-amber-400 border-2 border-amber-600 flex items-center justify-center text-xs font-extrabold text-amber-950"
                >
                  1
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center space-y-2">
          <button
            type="button"
            onClick={handleCheck}
            className="px-8 py-3.5 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-extrabold text-base shadow-sm"
          >
            {language === 'hi'
              ? 'मेरे ब्लॉक जाँचें ✓'
              : language === 'as'
              ? 'মোৰ ব্লক পৰীক্ষা কৰক ✓'
              : language === 'bn'
              ? 'আমার ব্লক যাচাই করো ✓'
              : 'Check My Blocks ✓'}
          </button>
          {feedback === 'hint' && (
            <p className="text-sm font-bold text-amber-800">
              {language === 'hi'
                ? `आपके ब्लॉक ${currentTotal} दिखाते हैं। ${Math.floor(target / 10)} दहाई और ${target % 10} इकाई आज़माएँ!`
                : language === 'as'
                ? `আপোনাৰ ব্লকে ${currentTotal} দেখুৱাইছে। ${Math.floor(target / 10)} দহক আৰু ${target % 10} একক চেষ্টা কৰক!`
                : language === 'bn'
                ? `তোমার ব্লকে ${currentTotal} হয়েছে। ${Math.floor(target / 10)}টি দশক ও ${target % 10}টি একক চেষ্টা করো!`
                : `Your blocks show ${currentTotal}. Try ${Math.floor(target / 10)} Tens and ${target % 10} Ones!`}
            </p>
          )}
          {feedback === 'ok' && (
            <p className="text-sm font-bold text-emerald-700">
              {language === 'hi'
                ? `बिलकुल सही! ${target} शानदार तरीके से बना! ⭐`
                : language === 'as'
                ? `অতি সুন্দৰ! ${target} শুদ্ধকৈ বনোৱা হ’ল! ⭐`
                : language === 'bn'
                ? `দারুণ! ${target} একদম ঠিকভাবে তৈরি হয়েছে! ⭐`
                : `Perfect! ${target} built cleanly! ⭐`}
            </p>
          )}
        </div>
      </div>
    </GameArena>
  );
}

// =========================================================================
// 7. OWL BALANCE SCALE MATH GAME
// =========================================================================
function BalanceScaleMathGame({ language, bestScore, onBack, onFinish }: Omit<NewGameProps, 'gameId'>) {
  const meta = getActivityById('balance-scale-math');
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const round = BALANCE_SCALE_ROUNDS[step];
  const balanced = chosen === round?.answer;

  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setChosen(null);
    setCompleted(false);
  };

  const handlePick = (val: number) => {
    if (balanced || !round) return;
    setChosen(val);
    if (val === round.answer) {
      playGentleTone(680, 160);
      const nextScore = score + 1;
      setScore(nextScore);
      window.setTimeout(() => {
        if (step + 1 >= BALANCE_SCALE_ROUNDS.length) {
          setCompleted(true);
          onFinish(nextScore, BALANCE_SCALE_ROUNDS.length);
        } else {
          setStep((s) => s + 1);
          setChosen(null);
        }
      }, 750);
    } else {
      playGentleTone(260, 130);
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
      total={BALANCE_SCALE_ROUNDS.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
    >
      {round && (
        <div className="max-w-2xl mx-auto space-y-6 text-center">
          {/* Visual Tilting Scale */}
          <div className="rounded-3xl bg-[#FFFDF8] border border-amber-200 p-6">
            <div
              className={`mx-auto max-w-md transition-transform duration-300 ${
                balanced ? 'rotate-0' : '-rotate-6'
              }`}
            >
              <div className="flex items-end justify-between px-4">
                <div className="px-4 py-3 rounded-2xl bg-amber-100 border-2 border-amber-400 font-display text-xl font-extrabold text-slate-900">
                  {round.leftKnown} + {chosen ?? '?'}
                </div>
                <div className="px-5 py-3 rounded-2xl bg-emerald-100 border-2 border-emerald-400 font-display text-xl font-extrabold text-slate-900">
                  {round.rightTotal}
                </div>
              </div>
              <div className="h-3 bg-slate-700 rounded-full mt-2" />
            </div>
            <div className="w-0 h-0 border-l-[20px] border-r-[20px] border-b-[28px] border-l-transparent border-r-transparent border-b-amber-500 mx-auto" />
            <p className="mt-3 text-sm font-bold text-slate-600">
              {balanced
                ? language === 'hi'
                  ? `⚖️ संतुलित! ${round.leftKnown} + ${round.answer} = ${round.rightTotal}!`
                  : language === 'as'
                  ? `⚖️ ভাৰসাম্য মিলিল! ${round.leftKnown} + ${round.answer} = ${round.rightTotal}!`
                  : language === 'bn'
                  ? `⚖️ সমান হয়েছে! ${round.leftKnown} + ${round.answer} = ${round.rightTotal}!`
                  : `⚖️ Balanced! ${round.leftKnown} + ${round.answer} = ${round.rightTotal}!`
                : language === 'hi'
                ? 'तराजू बराबर करने के लिए छूटा वज़न चुनें!'
                : language === 'as'
                ? 'তুলাচনী সমান কৰিবলৈ বাকী থকা ওজন বাছক!'
                : language === 'bn'
                ? 'দাঁড়িপাল্লা সমান করতে বাকি সংখ্যাটি বেছে নাও!'
                : 'Pick the missing weight to level the scale!'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {round.options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => handlePick(opt)}
                data-correct={opt === round.answer ? 'true' : 'false'}
                className={`py-4 rounded-2xl border-2 font-display text-2xl font-extrabold tabular-nums transition-colors ${
                  chosen === opt && opt === round.answer
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                    : chosen === opt
                    ? 'bg-rose-50 border-rose-300 text-rose-900'
                    : 'bg-white border-slate-200 hover:border-amber-400 hover:bg-amber-50 text-slate-900'
                }`}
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
// 8. HIDDEN SHAPE DETECTIVE (SVG SCENES)
// =========================================================================
function ShapeTangramCountGame({ language, bestScore, onBack, onFinish }: Omit<NewGameProps, 'gameId'>) {
  const meta = getActivityById('shape-tangram-count');
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const round = SHAPE_COUNT_ROUNDS[step];

  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setPicked(null);
    setCompleted(false);
  };

  const handleChoose = (opt: number) => {
    if (picked !== null || !round) return;
    setPicked(opt);
    const ok = opt === round.answer;
    if (ok) playGentleTone(680, 150);
    else playGentleTone(270, 120);
    const nextScore = ok ? score + 1 : score;
    setScore(nextScore);

    window.setTimeout(() => {
      if (step + 1 >= SHAPE_COUNT_ROUNDS.length) {
        setCompleted(true);
        onFinish(nextScore, SHAPE_COUNT_ROUNDS.length);
      } else {
        setStep((s) => s + 1);
        setPicked(null);
      }
    }, 700);
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={score}
      total={SHAPE_COUNT_ROUNDS.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
    >
      {round && (
        <div className="max-w-2xl mx-auto space-y-5 text-center">
          <div className="rounded-3xl bg-[#FFFDF8] border border-violet-200 p-5 flex flex-col items-center">
            <svg viewBox="0 0 320 190" className="w-full max-w-sm h-48">
              <rect width="320" height="190" rx="18" fill="#F8FAFC" />
              {round.id === 'house' && (
                <>
                  {/* 4 exact squares: main body + 2 windows + door */}
                  <polygon points="80,75 160,20 240,75" fill="#FCA5A5" stroke="#1E293B" strokeWidth="3" />
                  <rect x="95" y="75" width="130" height="100" fill="#FEF3C7" stroke="#1E293B" strokeWidth="3" />
                  <rect x="110" y="92" width="32" height="32" fill="#93C5FD" stroke="#1E293B" strokeWidth="2.5" />
                  <rect x="178" y="92" width="32" height="32" fill="#93C5FD" stroke="#1E293B" strokeWidth="2.5" />
                  <rect x="145" y="138" width="30" height="30" fill="#FDBA74" stroke="#1E293B" strokeWidth="2.5" />
                  <circle cx="275" cy="36" r="18" fill="#FDE047" />
                </>
              )}
              {round.id === 'rocket' && (
                <>
                  {/* 3 exact triangles: nose cone + 2 side fins */}
                  <polygon points="160,18 125,70 195,70" fill="#F87171" stroke="#1E293B" strokeWidth="3" />
                  <rect x="125" y="70" width="70" height="86" fill="#E0F2FE" stroke="#1E293B" strokeWidth="3" />
                  <polygon points="125,112 88,156 125,156" fill="#FBBF24" stroke="#1E293B" strokeWidth="3" />
                  <polygon points="195,112 232,156 195,156" fill="#FBBF24" stroke="#1E293B" strokeWidth="3" />
                  <circle cx="160" cy="105" r="16" fill="#60A5FA" stroke="#1E293B" strokeWidth="2.5" />
                </>
              )}
              {round.id === 'train' && (
                <>
                  {/* 5 exact circles: 4 wheels + 1 sun */}
                  <circle cx="275" cy="36" r="18" fill="#FDE047" stroke="#D97706" strokeWidth="2.5" />
                  <rect x="45" y="88" width="90" height="58" rx="8" fill="#93C5FD" stroke="#1E293B" strokeWidth="3" />
                  <rect x="150" y="76" width="105" height="70" rx="8" fill="#FCA5A5" stroke="#1E293B" strokeWidth="3" />
                  <circle cx="72" cy="152" r="16" fill="#475569" stroke="#1E293B" strokeWidth="3" />
                  <circle cx="115" cy="152" r="16" fill="#475569" stroke="#1E293B" strokeWidth="3" />
                  <circle cx="176" cy="152" r="16" fill="#475569" stroke="#1E293B" strokeWidth="3" />
                  <circle cx="228" cy="152" r="16" fill="#475569" stroke="#1E293B" strokeWidth="3" />
                </>
              )}
              {round.id === 'trees' && (
                <>
                  {/* 6 exact green triangles: 2 stacked pine trees x 3 */}
                  <rect x="82" y="138" width="16" height="34" fill="#92400E" />
                  <polygon points="90,34 55,82 125,82" fill="#4ADE80" stroke="#166534" strokeWidth="2.5" />
                  <polygon points="90,66 48,116 132,116" fill="#22C55E" stroke="#166534" strokeWidth="2.5" />
                  <polygon points="90,96 42,144 138,144" fill="#16A34A" stroke="#166534" strokeWidth="2.5" />
                  <rect x="218" y="138" width="16" height="34" fill="#92400E" />
                  <polygon points="226,34 191,82 261,82" fill="#4ADE80" stroke="#166534" strokeWidth="2.5" />
                  <polygon points="226,66 184,116 268,116" fill="#22C55E" stroke="#166534" strokeWidth="2.5" />
                  <polygon points="226,96 178,144 274,144" fill="#16A34A" stroke="#166534" strokeWidth="2.5" />
                </>
              )}
            </svg>
            <h2 className="mt-4 font-display text-xl font-extrabold text-slate-900">
              {tText(round.prompt, language)}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {round.options.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={picked !== null}
                onClick={() => handleChoose(opt)}
                className={`py-4 rounded-2xl border-2 font-display text-2xl font-extrabold tabular-nums ${
                  picked !== null && opt === round.answer
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                    : picked === opt
                    ? 'bg-rose-50 border-rose-300 text-rose-900'
                    : 'bg-white border-slate-200 hover:border-violet-400 text-slate-900'
                }`}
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
// 9. EMOJI SECRET CODE BREAKER
// =========================================================================
function EmojiCodeBreakerGame({ language, bestScore, onBack, onFinish }: Omit<NewGameProps, 'gameId'>) {
  const meta = getActivityById('emoji-code-breaker');
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const round = CODE_BREAKER_ROUNDS[step];

  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setPicked(null);
    setCompleted(false);
  };

  const handleChoose = (opt: string) => {
    if (picked !== null || !round) return;
    setPicked(opt);
    const ok = opt === round.answer;
    if (ok) playGentleTone(700, 150);
    else playGentleTone(270, 120);
    const nextScore = ok ? score + 1 : score;
    setScore(nextScore);
    window.setTimeout(() => {
      if (step + 1 >= CODE_BREAKER_ROUNDS.length) {
        setCompleted(true);
        onFinish(nextScore, CODE_BREAKER_ROUNDS.length);
      } else {
        setStep((s) => s + 1);
        setPicked(null);
      }
    }, 700);
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={score}
      total={CODE_BREAKER_ROUNDS.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
    >
      {round && (
        <div className="max-w-2xl mx-auto space-y-6 text-center">
          {/* Secret Cipher Key */}
          <div className="grid grid-cols-4 gap-2.5">
            {round.key.map((k) => (
              <div
                key={k.emoji}
                className="rounded-2xl bg-[#FFF9EC] border border-amber-200 p-3 flex flex-col items-center"
              >
                <span className="text-3xl">{k.emoji}</span>
                <span className="font-mono text-lg font-extrabold text-slate-900 mt-1">= {k.digit}</span>
              </div>
            ))}
          </div>

          {/* Code Sequence to Crack */}
          <div className="rounded-3xl bg-white border-2 border-pink-200 p-6">
            <p className="text-xs font-extrabold uppercase tracking-wider text-pink-800 mb-3">
              🔐{' '}
              {language === 'hi'
                ? 'इस गुप्त कोड को सुलझाएँ'
                : language === 'as'
                ? 'এই গোপন কোডটো ভাঙক'
                : language === 'bn'
                ? 'এই গোপন কোডটি ভাঙো'
                : 'Crack This Secret Code'}
            </p>
            <div className="flex items-center justify-center gap-5 text-5xl">
              {round.sequence.map((e, i) => (
                <span key={i}>{e}</span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {round.options.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={picked !== null}
                onClick={() => handleChoose(opt)}
                className={`py-4 rounded-2xl border-2 font-mono text-2xl font-extrabold ${
                  picked !== null && opt === round.answer
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                    : picked === opt
                    ? 'bg-rose-50 border-rose-300 text-rose-900'
                    : 'bg-white border-slate-200 hover:border-pink-400 text-slate-900'
                }`}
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
// 10. RHYME BALLOON POP GAME
// =========================================================================
function RhymeCatcherGame({ language, bestScore, onBack, onFinish }: Omit<NewGameProps, 'gameId'>) {
  const meta = getActivityById('rhyme-catcher-game');
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [popped, setPopped] = useState<string[]>([]);
  const [wrongWord, setWrongWord] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const round = RHYME_CATCHER_ROUNDS[step];
  const requiredRhymes = round ? round.balloons.filter((b) => b.rhymes).length : 0;

  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setPopped([]);
    setWrongWord(null);
    setCompleted(false);
  };

  const handlePop = (word: string, rhymes: boolean) => {
    if (popped.includes(word) || !round) return;
    speakText(word, 'en');
    if (rhymes) {
      playGentleTone(700, 120);
      const next = [...popped, word];
      setPopped(next);
      setWrongWord(null);
      if (next.length >= requiredRhymes) {
        const nextScore = score + 1;
        setScore(nextScore);
        window.setTimeout(() => {
          if (step + 1 >= RHYME_CATCHER_ROUNDS.length) {
            setCompleted(true);
            onFinish(nextScore, RHYME_CATCHER_ROUNDS.length);
          } else {
            setStep((s) => s + 1);
            setPopped([]);
            setWrongWord(null);
          }
        }, 650);
      }
    } else {
      playGentleTone(260, 120);
      setWrongWord(word);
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
      total={RHYME_CATCHER_ROUNDS.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
    >
      {round && (
        <div className="max-w-2xl mx-auto space-y-6 text-center">
          <div className="rounded-3xl bg-[#FFE4E6] border-2 border-rose-200 p-5">
            <span className="text-4xl block mb-1">{round.emoji}</span>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {language === 'hi'
                ? `“${round.target}” की तुकबंदी (${popped.length}/${requiredRhymes})`
                : language === 'as'
                ? `“${round.target}” ৰ ছন্দমিল (${popped.length}/${requiredRhymes})`
                : language === 'bn'
                ? `“${round.target}”-এর ছন্দমিল (${popped.length}/${requiredRhymes})`
                : `Rhymes with “${round.target}” (${popped.length}/${requiredRhymes})`}
            </p>
            {wrongWord && (
              <p className="mt-1.5 text-xs font-bold text-rose-800">
                {language === 'hi'
                  ? `“${wrongWord}” की आवाज़ “${round.target}” से अलग है — तुकबंदी वाले गुब्बारे फोड़ते रहें!`
                  : language === 'as'
                  ? `“${wrongWord}” ৰ উচ্চাৰণ “${round.target}” তকৈ বেলেগ — ছন্দমিল বেলুন ফুটাই থাকক!`
                  : language === 'bn'
                  ? `“${wrongWord}”-এর উচ্চারণ “${round.target}” থেকে আলাদা — মিল থাকা বেলুন ফাটাও!`
                  : `“${wrongWord}” sounds different from “${round.target}” — keep popping matching rhymes!`}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {round.balloons.map((b, idx) => {
              const isPopped = popped.includes(b.word);
              const colors = [
                'bg-rose-100 border-rose-300',
                'bg-amber-100 border-amber-300',
                'bg-sky-100 border-sky-300',
                'bg-emerald-100 border-emerald-300',
                'bg-violet-100 border-violet-300',
                'bg-pink-100 border-pink-300',
              ];
              return (
                <button
                  key={b.word}
                  type="button"
                  disabled={isPopped}
                  onClick={() => handlePop(b.word, b.rhymes)}
                  className={`py-6 rounded-full border-2 font-display text-2xl font-extrabold transition-all ${
                    isPopped
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-700 scale-90 opacity-60'
                      : `${colors[idx % colors.length]} text-slate-900 hover:scale-105 shadow-xs`
                  }`}
                >
                  {isPopped ? `✨ ${b.word}` : `🎈 ${b.word}`}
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
// 11. CALENDAR DAYS & MONTHS QUEST
// =========================================================================
function CalendarQuestGame({ language, bestScore, onBack, onFinish }: Omit<NewGameProps, 'gameId'>) {
  const meta = getActivityById('calendar-days-months');
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const round = CALENDAR_ROUNDS[step];
  const weekRibbon =
    language === 'hi'
      ? ['सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि', 'रवि']
      : language === 'as'
      ? ['সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি', 'দেও']
      : language === 'bn'
      ? ['সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি', 'রবি']
      : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setSelected(null);
    setCompleted(false);
  };

  const handleSelect = (idx: number) => {
    if (selected !== null || !round) return;
    setSelected(idx);
    const ok = idx === round.correctIndex;
    if (ok) playGentleTone(680, 150);
    else playGentleTone(270, 120);
    const nextScore = ok ? score + 1 : score;
    setScore(nextScore);

    window.setTimeout(() => {
      if (step + 1 >= CALENDAR_ROUNDS.length) {
        setCompleted(true);
        onFinish(nextScore, CALENDAR_ROUNDS.length);
      } else {
        setStep((s) => s + 1);
        setSelected(null);
      }
    }, 850);
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={score}
      total={CALENDAR_ROUNDS.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
    >
      {round && (
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="grid grid-cols-7 gap-1.5 text-center">
            {weekRibbon.map((d) => (
              <div
                key={d}
                className="py-2 rounded-xl bg-[#FFF9EC] border border-amber-200 text-xs font-extrabold text-amber-900"
              >
                {d}
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-white border-2 border-orange-200 p-6 text-center">
            <span className="text-4xl block mb-2">📅</span>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
              {tText(round.prompt, language)}
            </h2>
            <p className="mt-2 text-xs font-semibold text-slate-500">💡 {tText(round.hint, language)}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {round.options.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                disabled={selected !== null}
                onClick={() => handleSelect(idx)}
                className={`py-4 px-5 rounded-2xl border-2 font-bold text-base sm:text-lg ${
                  selected !== null && idx === round.correctIndex
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                    : selected === idx
                    ? 'bg-rose-50 border-rose-300 text-rose-900'
                    : 'bg-white border-slate-200 hover:border-orange-400 text-slate-900'
                }`}
              >
                {tText(opt, language)}
              </button>
            ))}
          </div>
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// 12. COMPOUND WORD FUSION FACTORY
// =========================================================================
function CompoundWordFusionGame({ language, bestScore, onBack, onFinish }: Omit<NewGameProps, 'gameId'>) {
  const meta = getActivityById('compound-word-fusion');
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const round = COMPOUND_WORD_ROUNDS[step];

  const handleRestart = () => {
    setStep(0);
    setScore(0);
    setPicked(null);
    setCompleted(false);
  };

  const handleChoose = (opt: string) => {
    if (picked !== null || !round) return;
    setPicked(opt);
    const ok = opt === round.answer;
    if (ok) {
      playGentleTone(700, 160);
      speakText(round.answer, 'en');
    } else {
      playGentleTone(270, 120);
    }
    const nextScore = ok ? score + 1 : score;
    setScore(nextScore);

    window.setTimeout(() => {
      if (step + 1 >= COMPOUND_WORD_ROUNDS.length) {
        setCompleted(true);
        onFinish(nextScore, COMPOUND_WORD_ROUNDS.length);
      } else {
        setStep((s) => s + 1);
        setPicked(null);
      }
    }, 900);
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={score}
      total={COMPOUND_WORD_ROUNDS.length}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleRestart}
    >
      {round && (
        <div className="max-w-2xl mx-auto space-y-6 text-center">
          <div className="rounded-3xl bg-[#CCFBF1]/60 border-2 border-teal-200 p-6 flex flex-wrap items-center justify-center gap-4">
            <div className="px-5 py-3 rounded-2xl bg-white border border-teal-200">
              <span className="text-4xl block">{round.leftEmoji}</span>
              <span className="font-display font-extrabold text-slate-900">{round.leftWord}</span>
            </div>
            <span className="font-display text-3xl font-extrabold text-teal-800">+</span>
            <div className="px-5 py-3 rounded-2xl bg-white border border-teal-200">
              <span className="text-4xl block">{round.rightEmoji}</span>
              <span className="font-display font-extrabold text-slate-900">{round.rightWord}</span>
            </div>
            <span className="font-display text-3xl font-extrabold text-teal-800">=</span>
            <div className="px-5 py-3 rounded-2xl bg-amber-50 border-2 border-dashed border-amber-400 min-w-[110px]">
              <span className="text-4xl block">{picked === round.answer ? round.resultEmoji : '⚡'}</span>
              <span className="font-display font-extrabold text-amber-900">
                {picked === round.answer ? round.answer : '?'}
              </span>
            </div>
          </div>

          {picked && (
            <p className="text-sm font-bold text-teal-900 inline-flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>{tText(round.meaning, language)}</span>
            </p>
          )}

          <div className="grid grid-cols-2 gap-3.5">
            {round.options.map((opt) => (
              <button
                key={opt}
                type="button"
                disabled={picked !== null}
                onClick={() => handleChoose(opt)}
                className={`py-4 rounded-2xl border-2 font-display text-xl font-extrabold ${
                  picked !== null && opt === round.answer
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                    : picked === opt
                    ? 'bg-rose-50 border-rose-300 text-rose-900'
                    : 'bg-white border-slate-200 hover:border-teal-400 text-slate-900'
                }`}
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
// UNIFIED ROUTER FOR ALL 20 NEW GAMES
// =========================================================================
export function NewGameRouter(props: NewGameProps) {
  switch (props.gameId) {
    case 'sort-fruits-veggies':
    case 'sort-living-nonliving':
    case 'sort-land-water-air':
    case 'sort-even-odd':
    case 'sort-healthy-treats':
      return <SortingBucketGame {...props} gameId={props.gameId} />;

    case 'word-scramble-animals':
    case 'word-scramble-nature':
      return <WordScrambleGame {...props} gameId={props.gameId} />;

    case 'make-ten-pairs':
      return <NumberBondsGame {...props} target={10} />;
    case 'make-twenty-pairs':
      return <NumberBondsGame {...props} target={20} />;

    case 'opposite-pairs-match':
    case 'animal-baby-match':
    case 'animal-sound-match':
      return <PairMatchBoardGame {...props} gameId={props.gameId} />;

    case 'number-line-hopper':
      return <NumberLineHopperGame {...props} />;
    case 'place-value-blocks':
      return <PlaceValueBlocksGame {...props} />;
    case 'balance-scale-math':
      return <BalanceScaleMathGame {...props} />;
    case 'shape-tangram-count':
      return <ShapeTangramCountGame {...props} />;
    case 'emoji-code-breaker':
      return <EmojiCodeBreakerGame {...props} />;
    case 'rhyme-catcher-game':
      return <RhymeCatcherGame {...props} />;
    case 'calendar-days-months':
      return <CalendarQuestGame {...props} />;
    case 'compound-word-fusion':
      return <CompoundWordFusionGame {...props} />;
  }
}
