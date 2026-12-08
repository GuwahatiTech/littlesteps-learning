import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  FunActivity50Id,
  Language,
  LocalizedText,
  tText,
} from '../../types/learning';
import { GameArena } from './GameArena';
import {
  evaluateBuilderProgress,
  FUN_ACTIVITIES_50_CATALOG,
  FUN_BUILDERS,
  FUN_DISCOVER_BOARDS,
  FUN_LANGUAGE_PACKS,
  FUN_MOVEMENT_CARDS,
  FUN_RIDDLES,
  FunBuilderId,
  FunDiscoverBoardId,
  FunLanguagePackId,
  FunPlayId,
  FunRiddleId,
  getFunActivityEngine,
  getNextPopTarget,
} from '../../data/funActivities50Bank';
import { playGentleTone, speakText } from '../../utils/speechAndAudio';

interface FunActivityProps {
  gameId: FunActivity50Id;
  language: Language;
  bestScore?: number;
  onBack: () => void;
  onFinish: (score: number, total: number) => void;
}

const CATALOG_BY_ID = new Map(FUN_ACTIVITIES_50_CATALOG.map((item) => [item.id, item]));

const L = (en: string, hi: string, as: string, bn: string): LocalizedText => ({
  en,
  hi,
  as,
  bn,
});

const UI = {
  exploreMode: L('Explore & Listen', 'खोजें और सुनें', 'অন্বেষণ আৰু শুনক', 'ঘুরে দেখো ও শোনো'),
  findMode: L('Find It Game!', 'खोजें खेल!', 'বিচৰা খেল!', 'খুঁজে বের করো!'),
  listenAgain: L('Read Aloud', 'सुनें', 'পঢ়ি শুনোৱা', 'পড়ে শোনাও'),
  finishEarnStars: L('Finish & Earn Stars ⭐', 'पूरा करें और तारे पाएँ ⭐', 'সম্পূৰ্ণ কৰি তৰা জিকক ⭐', 'শেষ করে তারা জেতো ⭐'),
  exploredCount: L('Discovered', 'खोजे गए', 'আৱিষ্কৃত', 'দেখা হয়েছে'),
  tapToFind: L('Tap this picture:', 'यह चित्र खोजें:', 'এই ছবিখন বিচাৰক:', 'এই ছবিটিতে ট্যাপ করো:'),
  greatJob: L('Wonderful! You found it!', 'शाबाश! बिल्कुल सही!', 'বৰ ধুনীয়া! শুদ্ধ উত্তৰ!', 'দারুণ! একদম ঠিক ধরেছ!'),
  tryAgain: L('Almost! Let us try another picture.', 'फिर से कोशिश करें, आप कर सकते हैं!', 'আকৌ এবাৰ চেষ্টা কৰা!', 'আরেকবার চেষ্টা করো, তুমি পারবে!'),
  peekHint: L('Peek a Hint', 'संकेत देखें', 'ইংগিত চাওক', 'হিন্ট দেখো'),
  nextClue: L('Next Clue →', 'अगली पहेली →', 'পৰৱৰ্তী সাঁথৰ →', 'পরের ধাঁধা →'),
  seeResult: L('See My Stars ⭐', 'मेरे तारे देखें ⭐', 'মোৰ তৰা চাওক ⭐', 'আমার তারা দেখো ⭐'),
  clearStage: L('Start Fresh', 'फिर से सजाएँ', 'নতুনকৈ সজাওক', 'নতুন করে সাজাও'),
  showCreation: L('Show My Creation ⭐', 'मेरी रचना दिखाएँ ⭐', 'মোৰ সৃষ্টি চাওক ⭐', 'আমার তৈরি দেখাও ⭐'),
  addedPieces: L('Items Added', 'जोड़े गए हिस्से', 'যোগ কৰা অংশ', 'যোগ করা হয়েছে'),
  tapItemsBelow: L('Tap items below to add or remove them:', 'जोड़ने या हटाने के लिए नीचे टैप करें:', 'যোগ বা আঁতৰাবলৈ তলত টিপক:', 'যোগ করতে বা সরাতে নিচের আইটেমে ট্যাপ করো:'),
  didIt: L('I Did It! ✅', 'मैंने किया! ✅', 'মই কৰিলোঁ! ✅', 'আমি করেছি! ✅'),
  completedLabel: L('Done!', 'पूरा हुआ!', 'হৈ গ’ল!', 'হয়ে গেছে!'),
  tapNextNumber: L('Pop bubble number:', 'इस संख्या का बुलबुला फोड़ें:', 'এই সংখ্যাৰ বুদবুদ ফুটাওক:', 'এই সংখ্যার বুদবুদ ফাটাও:'),
  popAllColour: L('Pop all balloons of this colour:', 'इस रंग के सभी गुब्बारे फोड़ें:', 'এই ৰঙৰ সকলো বেলুন ফুটাওক:', 'এই রঙের সব বেলুন ফাটাও:'),
  flipCardHint: L('Tap any card to hear it & flip for a fun clue!', 'सुनने और पलटने के लिए कार्ड पर टैप करें!', 'শুনিবলৈ আৰু লুটিয়াবলৈ কাৰ্ডত টিপক!', 'শোনার আর উল্টে দেখার জন্য কার্ডে ট্যাপ করো!'),
  saveFace: L('Save This Face ✨', 'यह चेहरा सहेजें ✨', 'এই মুখখন ৰাখক ✨', 'এই মুখটি সেভ করো ✨'),
  savedFaces: L('Saved Faces', 'सहेजे गए चेहरे', 'সংৰক্ষিত মুখ', 'সেভ করা মুখ'),
  starsCaught: L('Stars in Jar', 'जार में तारे', 'বটলত তৰা', 'জারে জমা তারা'),
  wingsMatched: L('Tiles Matched', 'मिले हुए खाने', 'মিলা ঘৰ', 'মেলানো ঘর'),
  leftWing: L('Left Wing (Pattern)', 'बायाँ पंख (पैटर्न)', 'বাওঁ পাখি (নমুনা)', 'বাম ডানা (নমুনা)'),
  rightWing: L('Right Wing (Tap to Match!)', 'दायाँ पंख (टैप कर मिलाएँ!)', 'সোঁ পাখি (টিপি মিলাওক!)', 'ডান ডানা (ট্যাপ করে মেলাও!)'),
  stepCount: L('Steps Taken', 'चले गए कदम', 'খোজ', 'পদক্ষেপ'),
  treasureHint: L('Walk around rocks 🪨 to reach the treasure chest 🎁!', 'पत्थरों 🪨 से बचकर खज़ाने 🎁 तक पहुँचें!', 'শিল 🪨 এৰাই গুপ্তধন 🎁 লৈ যাওক!', 'পাথর 🪨 এড়িয়ে গুপ্তধনের বাক্সে 🎁 পৌঁছে যাও!'),
};

function getCatalogMeta(gameId: FunActivity50Id) {
  return CATALOG_BY_ID.get(gameId) ?? FUN_ACTIVITIES_50_CATALOG[0];
}

// =========================================================================
// ENGINE 1: 14 TAP-TO-DISCOVER PICTURE BOARDS (Explore + Find It!)
// =========================================================================
function FunDiscoverBoardActivity({
  gameId,
  language,
  bestScore,
  onBack,
  onFinish,
}: FunActivityProps) {
  const meta = getCatalogMeta(gameId);
  const board = FUN_DISCOVER_BOARDS[gameId as FunDiscoverBoardId];
  const [mode, setMode] = useState<'explore' | 'find'>('explore');
  const [selectedId, setSelectedId] = useState<string>(board.items[0].id);
  const [exploredIds, setExploredIds] = useState<string[]>([board.items[0].id]);
  const [findIdx, setFindIdx] = useState(0);
  const [findScore, setFindScore] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'retry'>('idle');
  const [completed, setCompleted] = useState(false);

  const selectedItem = board.items.find((i) => i.id === selectedId) ?? board.items[0];
  const findTarget = board.items[findIdx % board.items.length];
  const total = board.items.length;

  const handleExploreTap = (itemId: string) => {
    const item = board.items.find((i) => i.id === itemId);
    if (!item) return;
    setSelectedId(itemId);
    playGentleTone(523.25, 130);
    speakText(`${tText(item.label, language)}. ${tText(item.fact, language)}`, language);
    setExploredIds((prev) => (prev.includes(itemId) ? prev : [...prev, itemId]));
  };

  const handleFindTap = (itemId: string) => {
    if (feedback === 'correct') return;
    if (itemId === findTarget.id) {
      playGentleTone(659.25, 180);
      speakText(tText(findTarget.label, language), language);
      const nextScore = findScore + 1;
      setFindScore(nextScore);
      setFeedback('correct');
      setTimeout(() => {
        if (findIdx + 1 >= total) {
          setCompleted(true);
          onFinish(nextScore, total);
        } else {
          setFindIdx((i) => i + 1);
          setFeedback('idle');
        }
      }, 650);
    } else {
      playGentleTone(330, 140);
      setFeedback('retry');
    }
  };

  const handleFinishExplore = () => {
    const finalScore = Math.max(exploredIds.length, total);
    setCompleted(true);
    onFinish(finalScore, total);
  };

  const handleReset = () => {
    setMode('explore');
    setSelectedId(board.items[0].id);
    setExploredIds([board.items[0].id]);
    setFindIdx(0);
    setFindScore(0);
    setFeedback('idle');
    setCompleted(false);
  };

  const activeScore = mode === 'find' ? findScore : exploredIds.length;

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={activeScore}
      total={total}
      currentStep={mode === 'find' ? findIdx : undefined}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleReset}
      extraControls={
        <div className="inline-flex items-center gap-1.5 bg-amber-50 border border-amber-200 p-1 rounded-2xl">
          <button
            type="button"
            onClick={() => {
              setMode('explore');
              setFeedback('idle');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-colors ${
              mode === 'explore'
                ? 'bg-slate-900 text-white'
                : 'text-slate-700 hover:bg-amber-100'
            }`}
          >
            {tText(UI.exploreMode, language)}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('find');
              setFindIdx(0);
              setFindScore(0);
              setFeedback('idle');
              speakText(tText(board.items[0].label, language), language);
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-colors ${
              mode === 'find'
                ? 'bg-[#D94A2B] text-white'
                : 'text-slate-700 hover:bg-amber-100'
            }`}
          >
            {tText(UI.findMode, language)}
          </button>
        </div>
      }
    >
      {/* Spotlight / Prompt Banner */}
      {mode === 'explore' ? (
        <div className={`rounded-3xl ${board.bgClass} border border-amber-200/80 p-5 sm:p-6 mb-6`}>
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <div className="w-24 h-24 rounded-3xl bg-white shadow-xs border border-amber-200 flex items-center justify-center text-6xl shrink-0">
              {selectedItem.emoji}
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                {tText(selectedItem.label, language)}
              </h2>
              <p className="mt-1.5 text-base text-slate-700 leading-relaxed">
                {tText(selectedItem.fact, language)}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                speakText(
                  `${tText(selectedItem.label, language)}. ${tText(selectedItem.fact, language)}`,
                  language
                )
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-amber-300 text-sm font-extrabold text-amber-950 hover:bg-amber-100 transition-colors shrink-0"
            >
              <Volume2 className="w-4 h-4 text-[#D94A2B]" aria-hidden="true" />
              <span>{tText(UI.listenAgain, language)}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-3xl bg-[#FFF9EC] border-2 border-amber-300 p-5 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-amber-800">
              {tText(UI.tapToFind, language)}
            </p>
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              {tText(findTarget.label, language)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => speakText(tText(findTarget.label, language), language)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border border-amber-300 text-sm font-extrabold text-slate-800 hover:bg-amber-100"
          >
            <Volume2 className="w-4 h-4 text-[#D94A2B]" aria-hidden="true" />
            <span>{tText(UI.listenAgain, language)}</span>
          </button>
        </div>
      )}

      {mode === 'find' && feedback !== 'idle' && (
        <div
          className={`mb-5 px-4 py-3 rounded-2xl text-sm font-bold text-center ${
            feedback === 'correct'
              ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border border-amber-200 text-amber-900'
          }`}
        >
          {feedback === 'correct'
            ? tText(UI.greatJob, language)
            : tText(UI.tryAgain, language)}
        </div>
      )}

      {/* Picture Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {board.items.map((item) => {
          const isSelected = mode === 'explore' && selectedId === item.id;
          const isExplored = exploredIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                mode === 'explore' ? handleExploreTap(item.id) : handleFindTap(item.id)
              }
              className={`relative rounded-3xl border-2 p-5 flex flex-col items-center text-center transition-all ${
                isSelected
                  ? 'bg-[#FFF9EC] border-[#D94A2B] shadow-sm scale-[1.01]'
                  : 'bg-white border-slate-200 hover:border-amber-300 hover:bg-amber-50/40'
              }`}
            >
              {mode === 'explore' && isExplored && (
                <CheckCircle2
                  className="w-5 h-5 text-emerald-500 absolute top-3 right-3"
                  aria-hidden="true"
                />
              )}
              <span className="text-5xl sm:text-6xl mb-3" aria-hidden="true">
                {item.emoji}
              </span>
              <span className="font-display text-base sm:text-lg font-extrabold text-slate-900">
                {mode === 'explore' ? tText(item.label, language) : ' '}
              </span>
              {mode === 'find' && (
                <span className="text-xs font-bold text-slate-500 mt-1">
                  {tText(UI.findMode, language)}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Action Bar in Explore Mode */}
      {mode === 'explore' && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <p className="text-sm font-bold text-slate-600 tabular-nums">
            {tText(UI.exploredCount, language)}: {exploredIds.length} / {total}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setMode('find');
                setFindIdx(0);
                setFindScore(0);
                setFeedback('idle');
                speakText(tText(board.items[0].label, language), language);
              }}
              className="px-5 py-2.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-extrabold text-sm transition-colors"
            >
              {tText(UI.findMode, language)}
            </button>
            {exploredIds.length >= 3 && (
              <button
                type="button"
                onClick={handleFinishExplore}
                className="px-5 py-2.5 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-extrabold text-sm transition-colors"
              >
                {tText(UI.finishEarnStars, language)}
              </button>
            )}
          </div>
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// ENGINE 2: 10 CREATIVE BUILDER & DRESS-UP ACTIVITIES
// =========================================================================
function FunCreativeBuilderActivity({
  gameId,
  language,
  bestScore,
  onBack,
  onFinish,
}: FunActivityProps) {
  const meta = getCatalogMeta(gameId);
  const spec = FUN_BUILDERS[gameId as FunBuilderId];
  const [addedIds, setAddedIds] = useState<string[]>([]);
  const [lastCheer, setLastCheer] = useState<string>('');
  const [completed, setCompleted] = useState(false);

  const progress = evaluateBuilderProgress(spec.id, addedIds);
  const addedPieces = spec.pieces.filter((p) => addedIds.includes(p.id));

  const togglePiece = (pieceId: string) => {
    const piece = spec.pieces.find((p) => p.id === pieceId);
    if (!piece) return;
    if (addedIds.includes(pieceId)) {
      setAddedIds((prev) => prev.filter((id) => id !== pieceId));
      playGentleTone(392, 100);
    } else {
      setAddedIds((prev) => [...prev, pieceId]);
      const cheerText = tText(piece.cheer, language);
      setLastCheer(cheerText);
      playGentleTone(587.33, 150);
      speakText(`${tText(piece.label, language)}! ${cheerText}`, language);
    }
  };

  const handleFinishBuild = () => {
    setCompleted(true);
    onFinish(Math.min(progress.count, spec.pieces.length), spec.goalCount);
  };

  const handleReset = () => {
    setAddedIds([]);
    setLastCheer('');
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={Math.min(progress.count, progress.goal)}
      total={progress.goal}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleReset}
      extraControls={
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-700"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{tText(UI.clearStage, language)}</span>
        </button>
      }
    >
      {/* Live Storybook Stage */}
      <div
        className={`rounded-3xl ${spec.stageBg} border-2 border-amber-200/90 p-6 sm:p-8 text-center mb-6`}
      >
        <p className="text-xs font-extrabold uppercase tracking-wide text-slate-600 mb-3">
          {tText(spec.stageLabel, language)}
        </p>

        <div className="flex flex-col items-center justify-center min-h-[168px]">
          <div className="text-7xl sm:text-8xl leading-none mb-4 select-none" aria-hidden="true">
            {spec.baseEmoji}
          </div>

          {/* Added Pieces Showcase */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-xl">
            {addedPieces.length === 0 ? (
              <p className="text-sm font-semibold text-slate-500">
                {tText(UI.tapItemsBelow, language)}
              </p>
            ) : (
              addedPieces.map((p) => (
                <span
                  key={p.id}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white/95 border border-amber-200 shadow-xs text-sm font-extrabold text-slate-800"
                >
                  <span className="text-2xl" aria-hidden="true">
                    {p.emoji}
                  </span>
                  <span>{tText(p.label, language)}</span>
                </span>
              ))
            )}
          </div>
        </div>

        {lastCheer && (
          <p className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-white/90 border border-emerald-200 text-sm font-extrabold text-emerald-900">
            <Sparkles className="w-4 h-4 text-amber-500" aria-hidden="true" />
            <span>{lastCheer}</span>
          </p>
        )}
      </div>

      {/* Piece Tray */}
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-bold text-slate-700">{tText(UI.tapItemsBelow, language)}</p>
        <p className="text-sm font-extrabold text-amber-900 tabular-nums">
          {tText(UI.addedPieces, language)}: {progress.count} / {progress.goal}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
        {spec.pieces.map((piece) => {
          const isAdded = addedIds.includes(piece.id);
          return (
            <button
              key={piece.id}
              type="button"
              onClick={() => togglePiece(piece.id)}
              aria-pressed={isAdded}
              className={`rounded-2xl border-2 p-4 flex items-center gap-3 text-left transition-all ${
                isAdded
                  ? 'bg-emerald-50 border-emerald-400 text-emerald-950 shadow-xs'
                  : 'bg-white border-slate-200 hover:border-amber-300 hover:bg-amber-50/40 text-slate-900'
              }`}
            >
              <span className="text-3xl shrink-0" aria-hidden="true">
                {piece.emoji}
              </span>
              <span className="font-display text-sm sm:text-base font-extrabold leading-snug flex-1">
                {tText(piece.label, language)}
              </span>
              {isAdded && (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>

      {/* Show Creation / Finish CTA */}
      {progress.isReady && (
        <div className="mt-6 rounded-3xl bg-emerald-50 border border-emerald-200 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-display text-lg font-extrabold text-emerald-950 text-center sm:text-left">
            {tText(spec.finishBanner, language)}
          </p>
          <button
            type="button"
            onClick={handleFinishBuild}
            className="px-6 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-extrabold text-sm shadow-xs transition-colors shrink-0"
          >
            {tText(UI.showCreation, language)}
          </button>
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// ENGINE 3: 10 PICTURE RIDDLES, RHYMES & DETECTIVE CHALLENGES
// =========================================================================
function FunRiddleDetectiveActivity({
  gameId,
  language,
  bestScore,
  onBack,
  onFinish,
}: FunActivityProps) {
  const meta = getCatalogMeta(gameId);
  const questions = FUN_RIDDLES[gameId as FunRiddleId];
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [completed, setCompleted] = useState(false);

  const q = questions[step];
  const total = questions.length;
  const isAnsweredCorrect = pickedIndex === q.correctIndex;

  const handlePick = (idx: number) => {
    if (isAnsweredCorrect) return;
    setPickedIndex(idx);
    if (idx === q.correctIndex) {
      playGentleTone(659.25, 180);
      speakText(tText(q.options[idx].label, language), language);
      if (pickedIndex === null) {
        setScore((s) => s + 1);
      }
    } else {
      playGentleTone(330, 140);
    }
  };

  const handleNext = () => {
    if (step + 1 >= total) {
      setCompleted(true);
      onFinish(score, total);
    } else {
      setStep((s) => s + 1);
      setPickedIndex(null);
      setShowHint(false);
    }
  };

  const handleReset = () => {
    setStep(0);
    setScore(0);
    setShowHint(false);
    setPickedIndex(null);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={score}
      total={total}
      currentStep={step}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleReset}
    >
      {/* Clue Card */}
      <div className="rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 p-6 sm:p-7 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <span className="text-xs font-extrabold uppercase tracking-wide text-amber-800">
            {step + 1} / {total}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => speakText(tText(q.clue, language), language)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-amber-300 text-xs font-extrabold text-amber-950 hover:bg-amber-100"
            >
              <Volume2 className="w-3.5 h-3.5 text-[#D94A2B]" aria-hidden="true" />
              <span>{tText(UI.listenAgain, language)}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowHint(true);
                speakText(tText(q.hint, language), language);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-amber-300 text-xs font-extrabold text-slate-700 hover:bg-amber-100"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
              <span>{tText(UI.peekHint, language)}</span>
            </button>
          </div>
        </div>

        <p className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
          “{tText(q.clue, language)}”
        </p>

        {showHint && (
          <p className="mt-3 px-4 py-2.5 rounded-2xl bg-white/90 border border-amber-200 text-sm font-bold text-amber-900">
            💡 {tText(q.hint, language)}
          </p>
        )}
      </div>

      {/* Answer Cards */}
      <div
        className={`grid gap-4 ${
          q.options.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2'
        }`}
      >
        {q.options.map((opt, idx) => {
          const isPicked = pickedIndex === idx;
          const isCorrectChoice = isPicked && idx === q.correctIndex;
          const isWrongChoice = isPicked && idx !== q.correctIndex;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handlePick(idx)}
              className={`rounded-3xl border-2 p-5 sm:p-6 flex flex-col items-center text-center transition-all ${
                isCorrectChoice
                  ? 'bg-emerald-50 border-emerald-400 shadow-sm'
                  : isWrongChoice
                  ? 'bg-amber-50 border-amber-300'
                  : 'bg-white border-slate-200 hover:border-[#D94A2B] hover:bg-amber-50/40'
              }`}
            >
              <span className="text-5xl sm:text-6xl mb-3" aria-hidden="true">
                {opt.emoji}
              </span>
              <span className="font-display text-base sm:text-lg font-extrabold text-slate-900">
                {tText(opt.label, language)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Gentle Feedback & Next */}
      {pickedIndex !== null && (
        <div
          className={`mt-6 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 ${
            isAnsweredCorrect
              ? 'bg-emerald-50 border border-emerald-200 text-emerald-950'
              : 'bg-amber-50 border border-amber-200 text-amber-950'
          }`}
        >
          <p className="font-bold text-sm sm:text-base">
            {isAnsweredCorrect
              ? tText(UI.greatJob, language)
              : tText(UI.tryAgain, language)}
          </p>
          {isAnsweredCorrect && (
            <button
              type="button"
              onClick={handleNext}
              className="px-5 py-2.5 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-extrabold text-sm shrink-0"
            >
              {step + 1 >= total
                ? tText(UI.seeResult, language)
                : tText(UI.nextClue, language)}
            </button>
          )}
        </div>
      )}
    </GameArena>
  );
}

// =========================================================================
// ENGINE 4: 8 TACTILE POP, MOVEMENT, FACE, ISLAND, SYMMETRY & STAR PLAY
// =========================================================================

// 4A. Pop Bubbles 1 to 10
function BubblePopCountActivity({
  gameId,
  language,
  bestScore,
  onBack,
  onFinish,
}: FunActivityProps) {
  const meta = getCatalogMeta(gameId);
  const bubbleLayout = useMemo(
    () => [3, 7, 1, 9, 5, 2, 10, 4, 8, 6],
    []
  );
  const [popped, setPopped] = useState<number[]>([]);
  const [gentleHint, setGentleHint] = useState(false);
  const [completed, setCompleted] = useState(false);

  const nextTarget = getNextPopTarget(popped, 10);

  const handlePop = (num: number) => {
    if (popped.includes(num) || nextTarget === null) return;
    if (num === nextTarget) {
      const updated = [...popped, num];
      setPopped(updated);
      setGentleHint(false);
      playGentleTone(440 + num * 42, 160);
      speakText(String(num), language);
      if (updated.length >= 10) {
        setTimeout(() => {
          setCompleted(true);
          onFinish(10, 10);
        }, 450);
      }
    } else {
      playGentleTone(280, 130);
      setGentleHint(true);
    }
  };

  const handleReset = () => {
    setPopped([]);
    setGentleHint(false);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={popped.length}
      total={10}
      currentStep={Math.min(popped.length, 9)}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleReset}
    >
      <div className="rounded-3xl bg-sky-50 border border-sky-200 p-5 mb-6 text-center">
        <p className="text-sm font-bold text-sky-900">{tText(UI.tapNextNumber, language)}</p>
        <p className="font-display text-4xl font-extrabold text-[#D94A2B] mt-1 tabular-nums">
          {nextTarget ?? '10 🎉'}
        </p>
        {gentleHint && nextTarget !== null && (
          <p className="mt-2 text-xs font-bold text-amber-800">
            🫧 {tText(UI.tapNextNumber, language)} {nextTarget}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {bubbleLayout.map((num) => {
          const isPopped = popped.includes(num);
          const isTarget = gentleHint && num === nextTarget;
          return (
            <button
              key={num}
              type="button"
              disabled={isPopped}
              onClick={() => handlePop(num)}
              className={`h-24 rounded-full border-2 font-display text-3xl font-extrabold transition-all flex items-center justify-center ${
                isPopped
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-500 scale-90 opacity-60'
                  : isTarget
                  ? 'bg-amber-100 border-[#D94A2B] text-slate-900 scale-105 shadow-md'
                  : 'bg-gradient-to-b from-white to-sky-100 border-sky-300 text-sky-950 hover:scale-105 hover:border-[#D94A2B] shadow-xs'
              }`}
            >
              {isPopped ? '✨' : num}
            </button>
          );
        })}
      </div>
    </GameArena>
  );
}

// 4B. Rainbow Balloon Pop
interface RainbowBalloonRound {
  colourKey: string;
  label: LocalizedText;
  swatchClass: string;
  balloons: { id: string; colourKey: string; bgClass: string }[];
}

const BALLOON_ROUNDS: RainbowBalloonRound[] = [
  {
    colourKey: 'red',
    label: L('Red Balloons', 'लाल गुब्बारे', 'ৰঙা বেলুন', 'লাল বেলুন'),
    swatchClass: 'bg-rose-500',
    balloons: [
      { id: 'r1', colourKey: 'red', bgClass: 'bg-rose-400 border-rose-500' },
      { id: 'b1', colourKey: 'blue', bgClass: 'bg-sky-400 border-sky-500' },
      { id: 'r2', colourKey: 'red', bgClass: 'bg-rose-400 border-rose-500' },
      { id: 'y1', colourKey: 'yellow', bgClass: 'bg-amber-300 border-amber-400' },
      { id: 'r3', colourKey: 'red', bgClass: 'bg-rose-400 border-rose-500' },
      { id: 'g1', colourKey: 'green', bgClass: 'bg-emerald-400 border-emerald-500' },
    ],
  },
  {
    colourKey: 'blue',
    label: L('Blue Balloons', 'नीले गुब्बारे', 'নীলা বেলুন', 'নীল বেলুন'),
    swatchClass: 'bg-sky-500',
    balloons: [
      { id: 'b1', colourKey: 'blue', bgClass: 'bg-sky-400 border-sky-500' },
      { id: 'y1', colourKey: 'yellow', bgClass: 'bg-amber-300 border-amber-400' },
      { id: 'b2', colourKey: 'blue', bgClass: 'bg-sky-400 border-sky-500' },
      { id: 'r1', colourKey: 'red', bgClass: 'bg-rose-400 border-rose-500' },
      { id: 'g1', colourKey: 'green', bgClass: 'bg-emerald-400 border-emerald-500' },
      { id: 'b3', colourKey: 'blue', bgClass: 'bg-sky-400 border-sky-500' },
    ],
  },
  {
    colourKey: 'yellow',
    label: L('Yellow Balloons', 'पीले गुब्बारे', 'হালধীয়া বেলুন', 'হলুদ বেলুন'),
    swatchClass: 'bg-amber-400',
    balloons: [
      { id: 'g1', colourKey: 'green', bgClass: 'bg-emerald-400 border-emerald-500' },
      { id: 'y1', colourKey: 'yellow', bgClass: 'bg-amber-300 border-amber-400' },
      { id: 'y2', colourKey: 'yellow', bgClass: 'bg-amber-300 border-amber-400' },
      { id: 'b1', colourKey: 'blue', bgClass: 'bg-sky-400 border-sky-500' },
      { id: 'y3', colourKey: 'yellow', bgClass: 'bg-amber-300 border-amber-400' },
      { id: 'r1', colourKey: 'red', bgClass: 'bg-rose-400 border-rose-500' },
    ],
  },
  {
    colourKey: 'green',
    label: L('Green Balloons', 'हरे गुब्बारे', 'সেউজীয়া বেলুন', 'সবুজ বেলুন'),
    swatchClass: 'bg-emerald-500',
    balloons: [
      { id: 'g1', colourKey: 'green', bgClass: 'bg-emerald-400 border-emerald-500' },
      { id: 'r1', colourKey: 'red', bgClass: 'bg-rose-400 border-rose-500' },
      { id: 'g2', colourKey: 'green', bgClass: 'bg-emerald-400 border-emerald-500' },
      { id: 'y1', colourKey: 'yellow', bgClass: 'bg-amber-300 border-amber-400' },
      { id: 'b1', colourKey: 'blue', bgClass: 'bg-sky-400 border-sky-500' },
      { id: 'g3', colourKey: 'green', bgClass: 'bg-emerald-400 border-emerald-500' },
    ],
  },
];

function BalloonRainbowPopActivity({
  gameId,
  language,
  bestScore,
  onBack,
  onFinish,
}: FunActivityProps) {
  const meta = getCatalogMeta(gameId);
  const [roundIdx, setRoundIdx] = useState(0);
  const [poppedIds, setPoppedIds] = useState<string[]>([]);
  const [totalPopped, setTotalPopped] = useState(0);
  const [completed, setCompleted] = useState(false);

  const round = BALLOON_ROUNDS[roundIdx];
  const targetCount = round.balloons.filter((b) => b.colourKey === round.colourKey).length;

  const handleTapBalloon = (b: { id: string; colourKey: string }) => {
    if (poppedIds.includes(b.id)) return;
    if (b.colourKey === round.colourKey) {
      const nextPopped = [...poppedIds, b.id];
      const nextTotal = totalPopped + 1;
      setPoppedIds(nextPopped);
      setTotalPopped(nextTotal);
      playGentleTone(660, 150);
      if (nextPopped.length >= targetCount) {
        setTimeout(() => {
          if (roundIdx + 1 >= BALLOON_ROUNDS.length) {
            setCompleted(true);
            onFinish(nextTotal, 12);
          } else {
            setRoundIdx((r) => r + 1);
            setPoppedIds([]);
          }
        }, 450);
      }
    } else {
      playGentleTone(300, 130);
    }
  };

  const handleReset = () => {
    setRoundIdx(0);
    setPoppedIds([]);
    setTotalPopped(0);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={totalPopped}
      total={12}
      currentStep={roundIdx}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleReset}
    >
      <div className="rounded-3xl bg-[#FFF9EC] border border-amber-200 p-5 mb-6 flex items-center justify-center gap-3">
        <span className={`w-7 h-7 rounded-full ${round.swatchClass} shadow-xs shrink-0`} />
        <p className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
          {tText(UI.popAllColour, language)} {tText(round.label, language)}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
        {round.balloons.map((b) => {
          const isPopped = poppedIds.includes(b.id);
          return (
            <button
              key={b.id}
              type="button"
              disabled={isPopped}
              onClick={() => handleTapBalloon(b)}
              className={`h-32 rounded-[48%] border-2 flex flex-col items-center justify-center transition-all ${
                isPopped
                  ? 'bg-slate-50 border-dashed border-slate-200 scale-90 opacity-50'
                  : `${b.bgClass} hover:scale-105 shadow-sm text-white`
              }`}
            >
              <span className="text-4xl" aria-hidden="true">
                {isPopped ? '💥' : '🎈'}
              </span>
            </button>
          );
        })}
      </div>
    </GameArena>
  );
}

// 4C. Movement & Yoga Checklist Cards
function MovementCardsActivity({
  gameId,
  language,
  bestScore,
  onBack,
  onFinish,
}: FunActivityProps) {
  const meta = getCatalogMeta(gameId);
  const cards = FUN_MOVEMENT_CARDS[gameId as 'fun-simon-happy-moves' | 'fun-animal-yoga'];
  const [doneIds, setDoneIds] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);

  const toggleDone = (id: string) => {
    if (doneIds.includes(id)) return;
    const next = [...doneIds, id];
    setDoneIds(next);
    playGentleTone(659.25, 160);
    if (next.length >= cards.length) {
      setTimeout(() => {
        setCompleted(true);
        onFinish(cards.length, cards.length);
      }, 450);
    }
  };

  const handleReset = () => {
    setDoneIds([]);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={doneIds.length}
      total={cards.length}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleReset}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((card) => {
          const isDone = doneIds.includes(card.id);
          return (
            <div
              key={card.id}
              className={`rounded-3xl border-2 p-5 flex flex-col justify-between transition-all ${
                isDone
                  ? 'bg-emerald-50 border-emerald-300'
                  : 'bg-[#FFFDF8] border-amber-200/80'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-2xl bg-white border border-amber-200 flex items-center justify-center text-4xl shrink-0">
                  {card.emoji}
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-extrabold text-slate-900">
                    {tText(card.title, language)}
                  </h3>
                  <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                    {tText(card.action, language)}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() =>
                    speakText(
                      `${tText(card.title, language)}. ${tText(card.action, language)}`,
                      language
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-amber-50"
                >
                  <Volume2 className="w-3.5 h-3.5 text-[#D94A2B]" aria-hidden="true" />
                  <span>{tText(UI.listenAgain, language)}</span>
                </button>
                <button
                  type="button"
                  disabled={isDone}
                  onClick={() => toggleDone(card.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-colors ${
                    isDone
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#D94A2B] hover:bg-[#BE3D21] text-white'
                  }`}
                >
                  {isDone ? tText(UI.completedLabel, language) : tText(UI.didIt, language)}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </GameArena>
  );
}

// 4D. Make a Happy Mood Face
const MOOD_EYES = ['👀', '😄', '🤩', '😌'];
const MOOD_MOUTHS = ['😊', '😁', '😋', '🥳'];
const MOOD_HATS = ['🎩', '👑', '🎀', '🧢'];
const MOOD_BADGES: { emoji: string; label: LocalizedText }[] = [
  { emoji: '☀️', label: L('Happy', 'खुश', 'সুখী', 'খুশি') },
  { emoji: '🌈', label: L('Calm', 'शांत', 'শান্ত', 'শান্ত') },
  { emoji: '⭐', label: L('Proud', 'गर्वित', 'গৌৰৱিত', 'গর্বিত') },
  { emoji: '🎈', label: L('Silly', 'मज़ेदार', 'মজাৰ', 'মজার') },
];

function MoodFaceBuilderActivity({
  gameId,
  language,
  bestScore,
  onBack,
  onFinish,
}: FunActivityProps) {
  const meta = getCatalogMeta(gameId);
  const [eyeIdx, setEyeIdx] = useState(0);
  const [mouthIdx, setMouthIdx] = useState(0);
  const [hatIdx, setHatIdx] = useState(0);
  const [badgeIdx, setBadgeIdx] = useState(0);
  const [savedFaces, setSavedFaces] = useState<string[]>([]);
  const [completed, setCompleted] = useState(false);

  const handleSave = () => {
    const face = `${MOOD_HATS[hatIdx]} ${MOOD_MOUTHS[mouthIdx]} ${MOOD_BADGES[badgeIdx].emoji}`;
    const next = [...savedFaces, face];
    setSavedFaces(next);
    playGentleTone(659.25, 160);
    speakText(tText(MOOD_BADGES[badgeIdx].label, language), language);
    if (next.length >= 3) {
      setTimeout(() => {
        setCompleted(true);
        onFinish(3, 3);
      }, 450);
    }
  };

  const handleReset = () => {
    setEyeIdx(0);
    setMouthIdx(0);
    setHatIdx(0);
    setBadgeIdx(0);
    setSavedFaces([]);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={savedFaces.length}
      total={3}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleReset}
    >
      <div className="rounded-3xl bg-[#FEF9C3] border-2 border-amber-200 p-6 text-center mb-6">
        <div className="text-4xl mb-1" aria-hidden="true">
          {MOOD_HATS[hatIdx]}
        </div>
        <div className="w-32 h-32 mx-auto rounded-full bg-amber-200 border-4 border-amber-300 flex flex-col items-center justify-center shadow-xs">
          <span className="text-3xl leading-none" aria-hidden="true">
            {MOOD_EYES[eyeIdx]}
          </span>
          <span className="text-4xl leading-none mt-1" aria-hidden="true">
            {MOOD_MOUTHS[mouthIdx]}
          </span>
        </div>
        <p className="mt-3 font-display text-xl font-extrabold text-slate-900">
          {MOOD_BADGES[badgeIdx].emoji} {tText(MOOD_BADGES[badgeIdx].label, language)}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleSave}
            className="px-6 py-2.5 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-extrabold text-sm"
          >
            {tText(UI.saveFace, language)} ({savedFaces.length}/3)
          </button>
        </div>

        {savedFaces.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-bold text-slate-600">
              {tText(UI.savedFaces, language)}:
            </span>
            {savedFaces.map((f, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-xl bg-white border border-amber-200 text-sm font-bold"
              >
                {f}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { items: MOOD_HATS, active: hatIdx, set: setHatIdx },
          { items: MOOD_EYES, active: eyeIdx, set: setEyeIdx },
          { items: MOOD_MOUTHS, active: mouthIdx, set: setMouthIdx },
        ].map((group, gIdx) => (
          <div key={gIdx} className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-center justify-around gap-2">
            {group.items.map((icon, idx) => (
              <button
                key={icon}
                type="button"
                onClick={() => {
                  group.set(idx);
                  playGentleTone(523.25, 100);
                }}
                className={`w-14 h-14 rounded-2xl text-3xl flex items-center justify-center border-2 transition-all ${
                  group.active === idx
                    ? 'bg-white border-[#D94A2B] scale-105 shadow-xs'
                    : 'bg-white/70 border-slate-200 hover:border-amber-300'
                }`}
              >
                {icon}
              </button>
            ))}
          </div>
        ))}

        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex flex-wrap items-center justify-around gap-2">
          {MOOD_BADGES.map((b, idx) => (
            <button
              key={b.emoji}
              type="button"
              onClick={() => {
                setBadgeIdx(idx);
                playGentleTone(587.33, 100);
              }}
              className={`px-3 py-2 rounded-xl text-xs font-extrabold border-2 transition-all ${
                badgeIdx === idx
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-amber-300'
              }`}
            >
              {b.emoji} {tText(b.label, language)}
            </button>
          ))}
        </div>
      </div>
    </GameArena>
  );
}

// 4E. Treasure Island Hop (4x4 stepping stone grid)
const ISLAND_ROCKS = new Set(['0,2', '1,1', '2,3', '3,1']);
const TREASURE_POS = { r: 3, c: 3 };

function TreasureStepsActivity({
  gameId,
  language,
  bestScore,
  onBack,
  onFinish,
}: FunActivityProps) {
  const meta = getCatalogMeta(gameId);
  const [pos, setPos] = useState({ r: 0, c: 0 });
  const [steps, setSteps] = useState(0);
  const [completed, setCompleted] = useState(false);

  const move = (dr: number, dc: number) => {
    const nr = pos.r + dr;
    const nc = pos.c + dc;
    if (nr < 0 || nr > 3 || nc < 0 || nc > 3) {
      playGentleTone(260, 100);
      return;
    }
    if (ISLAND_ROCKS.has(`${nr},${nc}`)) {
      playGentleTone(260, 120);
      return;
    }
    setPos({ r: nr, c: nc });
    setSteps((s) => s + 1);
    playGentleTone(523.25, 110);
    if (nr === TREASURE_POS.r && nc === TREASURE_POS.c) {
      setTimeout(() => {
        setCompleted(true);
        onFinish(5, 5);
      }, 350);
    }
  };

  const handleReset = () => {
    setPos({ r: 0, c: 0 });
    setSteps(0);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={completed ? 5 : Math.min(4, pos.r + pos.c)}
      total={5}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleReset}
    >
      <p className="text-center text-sm font-bold text-amber-900 mb-5">
        {tText(UI.treasureHint, language)} ({tText(UI.stepCount, language)}: {steps})
      </p>

      <div className="flex flex-col md:flex-row items-center justify-center gap-8">
        <div className="grid grid-cols-4 gap-2.5 p-4 rounded-3xl bg-sky-100 border-2 border-sky-200">
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => {
              const isPlayer = pos.r === r && pos.c === c;
              const isRock = ISLAND_ROCKS.has(`${r},${c}`);
              const isChest = r === TREASURE_POS.r && c === TREASURE_POS.c;
              return (
                <div
                  key={`${r}-${c}`}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 flex items-center justify-center text-3xl sm:text-4xl transition-all ${
                    isPlayer
                      ? 'bg-amber-200 border-[#D94A2B] scale-105 shadow-xs'
                      : isRock
                      ? 'bg-slate-200 border-slate-300'
                      : isChest
                      ? 'bg-emerald-100 border-emerald-400'
                      : 'bg-[#FFFDF8] border-amber-200'
                  }`}
                >
                  {isPlayer ? '🧭' : isRock ? '🪨' : isChest ? '🎁' : '🌿'}
                </div>
              );
            })
          )}
        </div>

        {/* Big Touch-Friendly Arrows */}
        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => move(-1, 0)}
            aria-label="Move Up"
            className="w-16 h-16 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white flex items-center justify-center shadow-xs"
          >
            <ArrowUp className="w-7 h-7" />
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => move(0, -1)}
              aria-label="Move Left"
              className="w-16 h-16 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white flex items-center justify-center shadow-xs"
            >
              <ArrowLeft className="w-7 h-7" />
            </button>
            <button
              type="button"
              onClick={() => move(1, 0)}
              aria-label="Move Down"
              className="w-16 h-16 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white flex items-center justify-center shadow-xs"
            >
              <ArrowDown className="w-7 h-7" />
            </button>
            <button
              type="button"
              onClick={() => move(0, 1)}
              aria-label="Move Right"
              className="w-16 h-16 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white flex items-center justify-center shadow-xs"
            >
              <ArrowRight className="w-7 h-7" />
            </button>
          </div>
        </div>
      </div>
    </GameArena>
  );
}

// 4F. Butterfly Wing Mirror Symmetry (3x3 left wing mirrored on right wing)
const SYMMETRY_PALETTE = ['bg-white', 'bg-rose-400', 'bg-amber-300', 'bg-sky-400'];
// Left wing rows [col0, col1, col2]; mirror target on right wing is reversed per row [col2, col1, col0]
const LEFT_WING_PATTERN = [
  [1, 2, 0],
  [2, 3, 1],
  [0, 1, 2],
];
const RIGHT_TARGET = LEFT_WING_PATTERN.map((row) => [...row].reverse());

function MirrorSymmetryActivity({
  gameId,
  language,
  bestScore,
  onBack,
  onFinish,
}: FunActivityProps) {
  const meta = getCatalogMeta(gameId);
  const [rightGrid, setRightGrid] = useState<number[][]>([
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ]);
  const [completed, setCompleted] = useState(false);

  const countMatched = (grid: number[][]) => {
    let matched = 0;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (grid[r][c] === RIGHT_TARGET[r][c]) matched++;
      }
    }
    return matched;
  };

  const matchedCount = countMatched(rightGrid);

  const cycleTile = (r: number, c: number) => {
    const next = rightGrid.map((row, ri) =>
      row.map((val, ci) => (ri === r && ci === c ? (val + 1) % SYMMETRY_PALETTE.length : val))
    );
    setRightGrid(next);
    const nextMatched = countMatched(next);
    playGentleTone(next[r][c] === RIGHT_TARGET[r][c] ? 659.25 : 440, 120);
    if (nextMatched === 9) {
      setTimeout(() => {
        setCompleted(true);
        onFinish(9, 9);
      }, 450);
    }
  };

  const handleReset = () => {
    setRightGrid([
      [0, 0, 0],
      [0, 0, 0],
      [0, 0, 0],
    ]);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={matchedCount}
      total={9}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleReset}
    >
      <p className="text-center text-sm font-bold text-purple-900 mb-5 tabular-nums">
        🦋 {tText(UI.wingsMatched, language)}: {matchedCount} / 9
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
        {/* Left Wing */}
        <div className="text-center">
          <p className="text-xs font-extrabold text-slate-600 mb-2">
            {tText(UI.leftWing, language)}
          </p>
          <div className="grid grid-cols-3 gap-2 p-3 rounded-3xl bg-purple-50 border-2 border-purple-200">
            {LEFT_WING_PATTERN.map((row, r) =>
              row.map((val, c) => (
                <div
                  key={`l-${r}-${c}`}
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 border-purple-200 ${SYMMETRY_PALETTE[val]}`}
                />
              ))
            )}
          </div>
        </div>

        {/* Butterfly Body Divider */}
        <div className="text-4xl select-none" aria-hidden="true">
          🦋
        </div>

        {/* Right Wing (Interactive) */}
        <div className="text-center">
          <p className="text-xs font-extrabold text-[#D94A2B] mb-2">
            {tText(UI.rightWing, language)}
          </p>
          <div className="grid grid-cols-3 gap-2 p-3 rounded-3xl bg-amber-50 border-2 border-amber-300">
            {rightGrid.map((row, r) =>
              row.map((val, c) => {
                const isRight = val === RIGHT_TARGET[r][c];
                return (
                  <button
                    key={`r-${r}-${c}`}
                    type="button"
                    onClick={() => cycleTile(r, c)}
                    aria-label={`Right wing row ${r + 1} column ${c + 1}`}
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 transition-all flex items-center justify-center ${
                      SYMMETRY_PALETTE[val]
                    } ${isRight ? 'border-emerald-500' : 'border-slate-300 hover:border-[#D94A2B]'}`}
                  >
                    {isRight && val !== 0 && (
                      <span className="text-sm font-black text-white drop-shadow-xs">✓</span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      </div>
    </GameArena>
  );
}

// 4G. Twinkle Star Catcher (calm night sky, zero timer)
const STAR_SPOTS = [1, 7, 4, 10, 2, 11, 5, 8];

function StarCatcherActivity({
  gameId,
  language,
  bestScore,
  onBack,
  onFinish,
}: FunActivityProps) {
  const meta = getCatalogMeta(gameId);
  const [caught, setCaught] = useState(0);
  const [completed, setCompleted] = useState(false);

  const activeCell = STAR_SPOTS[caught % STAR_SPOTS.length];

  const handleCatch = () => {
    const next = caught + 1;
    setCaught(next);
    playGentleTone(523.25 + next * 40, 160);
    if (next >= 8) {
      setTimeout(() => {
        setCompleted(true);
        onFinish(8, 8);
      }, 400);
    }
  };

  const handleReset = () => {
    setCaught(0);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={caught}
      total={8}
      currentStep={Math.min(caught, 7)}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleReset}
    >
      <div className="mb-4 flex items-center justify-between px-4 py-3 rounded-2xl bg-indigo-50 border border-indigo-200">
        <span className="text-sm font-extrabold text-indigo-950">
          ✨ {tText(UI.starsCaught, language)}: {caught} / 8
        </span>
        <span className="text-lg tracking-widest" aria-hidden="true">
          {'⭐'.repeat(caught)}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-3 p-5 rounded-3xl bg-slate-900 border-2 border-indigo-300">
        {Array.from({ length: 12 }, (_, idx) => {
          const isStar = idx === activeCell && !completed;
          return (
            <button
              key={idx}
              type="button"
              onClick={isStar ? handleCatch : undefined}
              disabled={!isStar}
              aria-label={isStar ? 'Catch glowing star' : 'Night sky'}
              className={`h-24 rounded-2xl flex items-center justify-center transition-all ${
                isStar
                  ? 'bg-amber-300/20 border-2 border-amber-300 hover:scale-105 cursor-pointer'
                  : 'bg-slate-800/70 border border-slate-700/60 cursor-default'
              }`}
            >
              <span className={isStar ? 'text-5xl animate-bounce' : 'text-lg opacity-25'}>
                {isStar ? '⭐' : '✦'}
              </span>
            </button>
          );
        })}
      </div>
    </GameArena>
  );
}

function FunTactilePlayRouter(props: FunActivityProps) {
  switch (props.gameId as FunPlayId) {
    case 'fun-bubble-pop-count':
      return <BubblePopCountActivity {...props} />;
    case 'fun-balloon-rainbow-pop':
      return <BalloonRainbowPopActivity {...props} />;
    case 'fun-simon-happy-moves':
    case 'fun-animal-yoga':
      return <MovementCardsActivity {...props} />;
    case 'fun-mood-story':
      return <MoodFaceBuilderActivity {...props} />;
    case 'fun-treasure-steps':
      return <TreasureStepsActivity {...props} />;
    case 'fun-mirror-symmetry':
      return <MirrorSymmetryActivity {...props} />;
    case 'fun-star-catcher':
      return <StarCatcherActivity {...props} />;
  }
}

// =========================================================================
// ENGINE 5: 8 MULTILINGUAL, BENGALI & RHYME FLIP-AND-SPEAK PACKS
// =========================================================================
function FunLanguageFlipActivity({
  gameId,
  language,
  bestScore,
  onBack,
  onFinish,
}: FunActivityProps) {
  const meta = getCatalogMeta(gameId);
  const pack = FUN_LANGUAGE_PACKS[gameId as FunLanguagePackId];
  const [flippedIds, setFlippedIds] = useState<string[]>([]);
  const [activeCardId, setActiveCardId] = useState<string>(pack.cards[0].id);
  const [completed, setCompleted] = useState(false);

  const total = pack.cards.length;
  const finishTarget = Math.min(total, 6);

  const handleTapCard = (cardId: string) => {
    const card = pack.cards.find((c) => c.id === cardId);
    if (!card) return;
    setActiveCardId(cardId);
    playGentleTone(523.25, 130);
    speakText(card.primary, card.speakLang);
    setFlippedIds((prev) => (prev.includes(cardId) ? prev : [...prev, cardId]));
  };

  const handleFinish = () => {
    const finalScore = Math.max(flippedIds.length, finishTarget);
    setCompleted(true);
    onFinish(Math.min(finalScore, total), total);
  };

  const handleReset = () => {
    setFlippedIds([]);
    setActiveCardId(pack.cards[0].id);
    setCompleted(false);
  };

  return (
    <GameArena
      language={language}
      title={tText(meta.title, language)}
      instruction={tText(meta.instruction, language)}
      ageRange={tText(meta.ageRange, language)}
      categoryLabel={tText(meta.categoryLabel, language)}
      score={flippedIds.length}
      total={total}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={handleReset}
    >
      <p className="text-sm font-bold text-slate-600 mb-5 text-center">
        {tText(UI.flipCardHint, language)}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {pack.cards.map((card) => {
          const isFlipped = flippedIds.includes(card.id);
          const isActive = activeCardId === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleTapCard(card.id)}
              className={`rounded-3xl border-2 p-5 text-left transition-all flex flex-col justify-between ${
                isActive
                  ? `${pack.accentBg} border-[#D94A2B] shadow-sm`
                  : isFlipped
                  ? 'bg-emerald-50/60 border-emerald-200 hover:border-amber-300'
                  : 'bg-white border-slate-200 hover:border-amber-300 hover:bg-amber-50/40'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-3xl" aria-hidden="true">
                    {card.emoji}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/90 border border-slate-200 text-xs font-bold text-slate-700">
                    <Volume2 className="w-3.5 h-3.5 text-[#D94A2B]" aria-hidden="true" />
                    {isFlipped && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                    )}
                  </span>
                </div>
                <p className="font-display text-xl font-extrabold text-slate-900 leading-snug">
                  {card.primary}
                </p>
                <p className="mt-1 text-xs font-bold text-slate-600">
                  {tText(card.sublabel, language)}
                </p>
              </div>

              {isFlipped && (
                <p className="mt-3 pt-3 border-t border-slate-200/70 text-sm font-semibold text-slate-700 leading-relaxed">
                  {tText(card.backDetail, language)}
                </p>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
        <p className="text-sm font-bold text-slate-600 tabular-nums">
          {tText(UI.exploredCount, language)}: {flippedIds.length} / {total}
        </p>
        {flippedIds.length >= Math.min(3, total) && (
          <button
            type="button"
            onClick={handleFinish}
            className="px-6 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-extrabold text-sm shadow-xs transition-colors"
          >
            {tText(UI.finishEarnStars, language)}
          </button>
        )}
      </div>
    </GameArena>
  );
}

// =========================================================================
// MAIN ROUTER FOR ALL 50 NEW FUN ACTIVITIES
// =========================================================================
export function FunActivity50Router(props: FunActivityProps) {
  const engine = getFunActivityEngine(props.gameId);
  switch (engine) {
    case 'discover':
      return <FunDiscoverBoardActivity {...props} />;
    case 'builder':
      return <FunCreativeBuilderActivity {...props} />;
    case 'riddle':
      return <FunRiddleDetectiveActivity {...props} />;
    case 'language-fun':
      return <FunLanguageFlipActivity {...props} />;
    case 'play':
      return <FunTactilePlayRouter {...props} />;
  }
}
