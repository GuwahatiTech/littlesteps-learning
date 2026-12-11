import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Delete,
  Lightbulb,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { Language } from '../../types/learning';
import {
  pickWorldText,
  WorldAgeLevel,
  WorldCategoryId,
  WorldLanguageText,
} from '../../types/worldExplorer';
import {
  buildConceptConnectRounds,
  buildPictureSequenceRounds,
  buildSoundClueRounds,
  buildTrueFalseRounds,
  buildWordBuilderRounds,
  SoundClueMotif,
} from '../../utils/worldExplorerActivities';
import { playGentleTone } from '../../utils/speechAndAudio';
import { WorldItemPicture } from './WorldItemArtwork';

export interface ActivityCompletionResult {
  stars: number;
  scoreSummary: string;
}

const NEW_ACT_UI: Record<string, WorldLanguageText> = {
  playSoundClue: {
    en: 'Play Sound Clue',
    hi: 'ध्वनि संकेत सुनें',
    as: 'শব্দৰ ইংগিত শুনক',
    bn: 'শব্দের ইঙ্গিত শোনো',
  },
  clueLabel: {
    en: 'Readable Clue',
    hi: 'संकेत पढ़ें',
    as: 'ইংগিত পঢ়ক',
    bn: 'লেখা ইঙ্গিত',
  },
  audioFallback: {
    en: 'Audio is muted or unavailable — use the clue box right above!',
    hi: 'ऑडियो बंद है — ऊपर दिए गए संकेत को पढ़ें!',
    as: 'অডিঅ’ বন্ধ আছে — ওপৰৰ ইংগিত বাকচটো পঢ়ক!',
    bn: 'অডিও বন্ধ আছে — ওপরের ইঙ্গিত বাক্সটি পড়ো!',
  },
  next: { en: 'Next', hi: 'अगला', as: 'পৰৱৰ্তী', bn: 'পরবর্তী' },
  finish: {
    en: 'Finish & Collect Stars',
    hi: 'पूरा करें और सितारे पाएँ',
    as: 'সম্পূৰ্ণ কৰি তৰা লওক',
    bn: 'শেষ করো ও তারা নাও',
  },
  correctGentle: {
    en: 'Awesome! You got it right!',
    hi: 'बहुत बढ़िया! बिल्कुल सही उत्तर!',
    as: 'বৰ ভাল! একেবাৰে শুদ্ধ উত্তৰ!',
    bn: 'দারুণ! একদম সঠিক উত্তর!',
  },
  tryAgainGentle: {
    en: 'Good try! Have another look — you can do it!',
    hi: 'अच्छा प्रयास! एक बार फिर से कोशिश करें!',
    as: 'ভাল চেষ্টা! আকৌ এবাৰ চেষ্টা কৰক!',
    bn: 'ভালো চেষ্টা! আরেকবার চেষ্টা করে দেখো!',
  },
  stepLabel: { en: 'Step', hi: 'चरण', as: 'স্তৰ', bn: 'ধাপ' },
  yourOrder: {
    en: 'Your Story Order',
    hi: 'आपका सजाया क्रम',
    as: 'আপুনি সজোৱা ক্ৰম',
    bn: 'তোমার সাজানো ক্রম',
  },
  tapCardsBelow: {
    en: 'Tap cards below to fill Step 1 to the end:',
    hi: 'नीचे दिए चित्रों पर क्रम से टैप करें:',
    as: 'তলৰ ছবিবোৰত ক্ৰম অনুসৰি টিপক:',
    bn: 'নিচের কার্ডগুলোতে ক্রমানুসারে ট্যাপ করো:',
  },
  checkOrder: {
    en: 'Check Order',
    hi: 'क्रम जाँचें',
    as: 'ক্ৰম পৰীক্ষা কৰক',
    bn: 'ক্রম যাচাই করো',
  },
  undo: { en: 'Undo', hi: 'पीछे हटें', as: 'উভতাওক', bn: 'পেছনে যাও' },
  clear: { en: 'Clear', hi: 'साफ करें', as: 'মচক', bn: 'মুছে ফেলো' },
  sequenceRetry: {
    en: 'Almost there! Green cards are in the right spot—tap Undo or Clear to adjust the amber ones.',
    hi: 'बहुत करीब! हरे कार्ड सही जगह पर हैं—बाकी कार्ड बदलने के लिए पीछे हटें या साफ करें दबाएँ।',
    as: 'প্ৰায় মিলিছে! সেউজীয়া কাৰ্ডবোৰ সঠিক ঠাইত আছে—বাকীখিনি সলাবলৈ উভতাওক বা মচক টিপক।',
    bn: 'প্রায় হয়ে গেছে! সবুজ কার্ডগুলো ঠিক জায়গায় আছে—বাকিগুলো ঠিক করতে পেছনে যাও বা মুছে ফেলো চাপো।',
  },
  sequenceSolved: {
    en: 'Perfect sequence! Every step is in logical order!',
    hi: 'बिल्कुल सही क्रम! हर चरण सही जगह पर है!',
    as: 'একেবাৰে সঠিক ক্ৰম! প্ৰতিটো স্তৰ ঠিক ঠাইত আছে!',
    bn: 'একদম সঠিক ক্রম! প্রতিটি ধাপ ঠিক জায়গায় বসেছে!',
  },
  hint: { en: 'Hint (+1 tile)', hi: 'संकेत (+1 अक्षर)', as: 'ইংগিত (+১টা আখৰ)', bn: 'ইঙ্গিত (+১টি অক্ষর)' },
  checkWord: { en: 'Check Word', hi: 'शब्द जाँचें', as: 'শব্দ পৰীক্ষা কৰক', bn: 'শব্দ যাচাই করো' },
  hearClue: { en: 'Hear Clue', hi: 'संकेत सुनें', as: 'ইংগিত শুনক', bn: 'ইঙ্গিত শোনো' },
  wordRetry: {
    en: 'Close! Look at the picture and clue, then tap Undo or Clear to rearrange the tiles.',
    hi: 'अच्छा प्रयास! चित्र और संकेत देखें, फिर पीछे हटें या साफ करें दबाकर अक्षर ठीक करें।',
    as: 'ভাল চেষ্টা! ছবি আৰু ইংগিত চাই উভতাওক বা মচক টিপি আখৰবোৰ ঠিক কৰক।',
    bn: 'ভালো চেষ্টা! ছবি ও ইঙ্গিত দেখে পেছনে যাও বা মুছে ফেলো চেপে অক্ষরগুলো ঠিক করো।',
  },
  wordSolved: {
    en: 'Super spelling! You built the word!',
    hi: 'शाबाश! आपने बिल्कुल सही शब्द बनाया!',
    as: 'চাব্বাছ! আপুনি সঠিক শব্দটো গঢ়িলে!',
    bn: 'দারুণ বানান! তুমি একদম সঠিক শব্দ বানিয়েছ!',
  },
  picturesCol: { en: 'Pictures', hi: 'चित्र', as: 'ছবি', bn: 'ছবি' },
  conceptsCol: { en: 'Matching Clues', hi: 'सही संबंध', as: 'সঠিক ইংগিত', bn: 'সঠিক সম্পর্ক' },
  matchedCount: { en: 'Matched', hi: 'मिले जोड़े', as: 'মিলোৱা যোৰা', bn: 'মিলেছে' },
  connectWrong: {
    en: 'Not quite that pair—try connecting another clue card!',
    hi: 'यह जोड़ी सही नहीं है—दूसरा संबंध कार्ड चुनकर देखें!',
    as: 'এই যোৰাটো নিমিলে—আন এটা ইংগিত কাৰ্ড বাছি চাওক!',
    bn: 'এই জোড়াটি মিলল না—অন্য একটি সম্পর্কের কার্ড বেছে দেখো!',
  },
  connectMatch: {
    en: 'Nice connection! Keep going!',
    hi: 'बहुत बढ़िया जोड़ी! आगे बढ़ें!',
    as: 'বৰ ভাল মিল! আগবাঢ়ক!',
    bn: 'দারুণ মিলিয়েছ! চালিয়ে যাও!',
  },
  trueBtn: { en: 'True', hi: 'सही', as: 'শুদ্ধ', bn: 'সত্য' },
  falseBtn: { en: 'False', hi: 'गलत', as: 'অশুদ্ধ', bn: 'মিথ্যা' },
  tfRetry: {
    en: 'Good thinking—give the other choice a tap to discover the real fact!',
    hi: 'अच्छी कोशिश—सही तथ्य जानने के लिए दूसरे विकल्प पर टैप करें!',
    as: 'ভাল চিন্তা—সঠিক তথ্য জানিবলৈ আনটো বিকল্পত টিপক!',
    bn: 'ভালো চেষ্টা—সঠিক তথ্য জানতে অন্য বিকল্পটিতে ট্যাপ করো!',
  },
  firstTryScore: {
    en: 'First-try score',
    hi: 'पहली बार में सही',
    as: 'প্ৰথম চেষ্টাত শুদ্ধ',
    bn: 'প্রথম চেষ্টায় সঠিক',
  },
  pairsScore: {
    en: 'Pairs matched',
    hi: 'जोड़े मिलाए',
    as: 'যোৰা মিলাইছে',
    bn: 'জোড়া মিলিয়েছে',
  },
  storiesScore: {
    en: 'Stories ordered',
    hi: 'कहानियाँ सजाईं',
    as: 'সাধু সজাইছে',
    bn: 'গল্প সাজিয়েছে',
  },
  wordsScore: {
    en: 'Words built',
    hi: 'शब्द बनाए',
    as: 'শব্দ গঢ়িছে',
    bn: 'শব্দ বানিয়েছে',
  },
};

function playSoundClueMotif(motif: SoundClueMotif): void {
  if (motif === 'animal') {
    playGentleTone(440, 120);
    setTimeout(() => playGentleTone(554.37, 150), 110);
  } else if (motif === 'transport') {
    playGentleTone(349.23, 130);
    setTimeout(() => playGentleTone(440, 130), 130);
    setTimeout(() => playGentleTone(523.25, 160), 260);
  } else if (motif === 'nature') {
    playGentleTone(587.33, 140);
    setTimeout(() => playGentleTone(659.25, 180), 130);
  } else if (motif === 'home') {
    playGentleTone(523.25, 120);
    setTimeout(() => playGentleTone(392, 160), 120);
  } else {
    playGentleTone(523.25, 120);
    setTimeout(() => playGentleTone(659.25, 150), 110);
  }
}

/* ==================== 11. LISTEN & CHOOSE (SOUND CLUE) ==================== */
export function SoundClueActivity({
  categoryId,
  ageLevel,
  language,
  seed,
  audioFallbackShown,
  onSpeak,
  onFinish,
}: {
  categoryId: WorldCategoryId;
  ageLevel: WorldAgeLevel;
  language: Language;
  seed: number;
  audioFallbackShown: boolean;
  onSpeak: (text: string) => void;
  onFinish: (result: ActivityCompletionResult) => void;
}) {
  const rounds = useMemo(
    () => buildSoundClueRounds(categoryId, ageLevel, language, seed),
    [categoryId, ageLevel, language, seed]
  );

  const [roundIdx, setRoundIdx] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'retry'>('idle');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [firstTryHits, setFirstTryHits] = useState(0);
  const [triedWrong, setTriedWrong] = useState(false);

  const round = rounds[roundIdx];
  if (!round) return null;

  const handlePlayClue = () => {
    playSoundClueMotif(round.soundMotif);
    setTimeout(() => onSpeak(round.spokenText), 240);
  };

  const handleSelect = (opt: (typeof round.options)[number]) => {
    if (feedback === 'correct') return;
    setSelectedId(opt.id);
    if (opt.isCorrect) {
      setFeedback('correct');
      if (!triedWrong) setFirstTryHits((prev) => prev + 1);
      playGentleTone(660, 140);
    } else {
      setFeedback('retry');
      setTriedWrong(true);
      playGentleTone(330, 100);
    }
  };

  const handleNext = () => {
    if (roundIdx + 1 < rounds.length) {
      setRoundIdx((i) => i + 1);
      setFeedback('idle');
      setSelectedId(null);
      setTriedWrong(false);
    } else {
      const ratio = firstTryHits / Math.max(1, rounds.length);
      const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
      onFinish({
        stars,
        scoreSummary: `${pickWorldText(NEW_ACT_UI.firstTryScore, language)}: ${firstTryHits} / ${rounds.length}`,
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white border-2 border-amber-200 rounded-3xl p-5 sm:p-8 space-y-6 shadow-xs">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm font-bold text-slate-600">
          <span>
            {roundIdx + 1} / {rounds.length}
          </span>
          <span className="text-emerald-700">
            ✓ {firstTryHits} / {rounds.length}
          </span>
        </div>
        <div className="w-full h-2.5 rounded-full bg-amber-100 overflow-hidden">
          <div
            className="h-full bg-[#D94A2B] transition-all duration-300"
            style={{ width: `${((roundIdx + (feedback === 'correct' ? 1 : 0)) / rounds.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="text-center space-y-4">
        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
          {round.prompt}
        </h3>

        <div className="flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={handlePlayClue}
            className="min-h-[48px] inline-flex items-center gap-2.5 px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-base shadow-sm transition-colors cursor-pointer"
          >
            <Volume2 className="w-5 h-5" aria-hidden="true" />
            <span>{pickWorldText(NEW_ACT_UI.playSoundClue, language)}</span>
          </button>

          <div className="w-full max-w-xl rounded-2xl bg-amber-50 border-2 border-amber-200 px-5 py-3.5 text-center space-y-1">
            <p className="text-xs font-extrabold uppercase tracking-wide text-amber-800">
              {pickWorldText(NEW_ACT_UI.clueLabel, language)}
            </p>
            <p className="font-display text-base sm:text-lg font-extrabold text-slate-900 leading-snug">
              {round.clueText}
            </p>
          </div>

          {audioFallbackShown && (
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800">
              <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{pickWorldText(NEW_ACT_UI.audioFallback, language)}</span>
            </p>
          )}
        </div>
      </div>

      <div className={`grid gap-3 sm:gap-4 ${round.options.length === 3 ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-2'}`}>
        {round.options.map((opt) => {
          const isPicked = selectedId === opt.id;
          const showCorrect = feedback === 'correct' && opt.isCorrect;
          const showRetry = feedback === 'retry' && isPicked && !opt.isCorrect;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => handleSelect(opt)}
              aria-label={opt.label || opt.itemId}
              className={`min-h-[112px] sm:min-h-[128px] p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 text-center transition-all cursor-pointer ${
                showCorrect
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-950 scale-[1.02]'
                  : showRetry
                  ? 'bg-amber-50 border-amber-400 text-slate-900'
                  : 'bg-[#FFFDF8] border-amber-200 hover:border-[#D94A2B] hover:bg-amber-50/70 text-slate-900'
              }`}
            >
              <WorldItemPicture
                itemId={opt.itemId}
                emoji={opt.emoji}
                secondaryEmoji={opt.secondaryEmoji}
                size="lg"
              />
              {opt.label && (
                <span className="font-display font-extrabold text-base leading-tight">{opt.label}</span>
              )}
            </button>
          );
        })}
      </div>

      <div aria-live="polite" className="min-h-[24px]">
        {feedback === 'retry' && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 font-semibold text-center">
            💛 {pickWorldText(NEW_ACT_UI.tryAgainGentle, language)}
          </div>
        )}

        {feedback === 'correct' && (
          <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left space-y-1">
              <p className="font-extrabold text-emerald-900 flex items-center justify-center sm:justify-start gap-1.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                <span>{pickWorldText(NEW_ACT_UI.correctGentle, language)}</span>
              </p>
              <p className="text-sm text-emerald-900/90">{round.explanation}</p>
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="shrink-0 min-h-[44px] inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-sm transition-colors cursor-pointer"
            >
              <span>
                {roundIdx + 1 < rounds.length
                  ? pickWorldText(NEW_ACT_UI.next, language)
                  : pickWorldText(NEW_ACT_UI.finish, language)}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== 12. PICTURE SEQUENCE STORY ==================== */
export function PictureSequenceActivity({
  categoryId,
  ageLevel,
  language,
  seed,
  onFinish,
}: {
  categoryId: WorldCategoryId;
  ageLevel: WorldAgeLevel;
  language: Language;
  seed: number;
  onFinish: (result: ActivityCompletionResult) => void;
}) {
  const rounds = useMemo(
    () => buildPictureSequenceRounds(categoryId, ageLevel, language, seed),
    [categoryId, ageLevel, language, seed]
  );

  const [roundIdx, setRoundIdx] = useState(0);
  const [placedIds, setPlacedIds] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [solved, setSolved] = useState(false);
  const [attemptsThisRound, setAttemptsThisRound] = useState(0);
  const [firstTryStories, setFirstTryStories] = useState(0);

  const round = rounds[roundIdx];
  if (!round) return null;

  const totalSteps = round.correctSteps.length;
  const stepById = new Map(round.correctSteps.map((s) => [s.id, s]));
  const remainingSteps = round.shuffledSteps.filter((s) => !placedIds.includes(s.id));

  const handlePickCard = (stepId: string) => {
    if (solved || placedIds.includes(stepId) || placedIds.length >= totalSteps) return;
    setPlacedIds((prev) => [...prev, stepId]);
    setChecked(false);
    playGentleTone(520, 80);
  };

  const handleRemoveSlot = (slotIdx: number) => {
    if (solved) return;
    setPlacedIds((prev) => prev.filter((_, i) => i !== slotIdx));
    setChecked(false);
    playGentleTone(420, 70);
  };

  const handleUndo = () => {
    if (solved || placedIds.length === 0) return;
    setPlacedIds((prev) => prev.slice(0, -1));
    setChecked(false);
  };

  const handleClear = () => {
    if (solved) return;
    setPlacedIds([]);
    setChecked(false);
  };

  const handleCheck = () => {
    if (placedIds.length < totalSteps || solved) return;
    const isExactMatch = placedIds.every((id, i) => id === round.correctSteps[i].id);
    setChecked(true);
    if (isExactMatch) {
      setSolved(true);
      if (attemptsThisRound === 0) setFirstTryStories((prev) => prev + 1);
      playGentleTone(700, 160);
    } else {
      setAttemptsThisRound((prev) => prev + 1);
      playGentleTone(320, 120);
    }
  };

  const handleNext = () => {
    if (roundIdx + 1 < rounds.length) {
      setRoundIdx((i) => i + 1);
      setPlacedIds([]);
      setChecked(false);
      setSolved(false);
      setAttemptsThisRound(0);
    } else {
      const stars = firstTryStories === rounds.length ? 3 : firstTryStories >= 1 ? 2 : 1;
      onFinish({
        stars,
        scoreSummary: `${pickWorldText(NEW_ACT_UI.storiesScore, language)}: ${rounds.length} / ${rounds.length}`,
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white border-2 border-amber-200 rounded-3xl p-5 sm:p-8 space-y-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-slate-600">
        <span>
          {roundIdx + 1} / {rounds.length} · {round.title}
        </span>
        <span className="text-amber-800">
          {placedIds.length} / {totalSteps}
        </span>
      </div>

      <div className="text-center space-y-1">
        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
          {round.title}
        </h3>
        <p className="text-sm sm:text-base text-slate-600">{round.prompt}</p>
      </div>

      {/* Ordered Story Slots */}
      <div className="space-y-2.5">
        <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
          {pickWorldText(NEW_ACT_UI.yourOrder, language)}
        </p>
        <div
          className={`grid gap-3 ${
            totalSteps === 3
              ? 'grid-cols-1 sm:grid-cols-3'
              : totalSteps === 4
              ? 'grid-cols-2 sm:grid-cols-4'
              : 'grid-cols-2 sm:grid-cols-5'
          }`}
        >
          {Array.from({ length: totalSteps }, (_, slotIdx) => {
            const stepId = placedIds[slotIdx];
            const step = stepId ? stepById.get(stepId) : undefined;
            const slotCorrect = checked && stepId === round.correctSteps[slotIdx].id;
            const slotWrong = checked && Boolean(stepId) && !slotCorrect;

            return (
              <button
                key={slotIdx}
                type="button"
                disabled={!step || solved}
                onClick={() => handleRemoveSlot(slotIdx)}
                className={`min-h-[132px] p-3 rounded-2xl border-2 flex flex-col items-center justify-center gap-1.5 text-center transition-all ${
                  slotCorrect
                    ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                    : slotWrong
                    ? 'bg-amber-50 border-amber-400 text-amber-950 cursor-pointer'
                    : step
                    ? 'bg-[#FFFDF8] border-sky-400 hover:border-[#D94A2B] text-slate-900 cursor-pointer'
                    : 'bg-slate-50 border-dashed border-amber-300 text-slate-400'
                }`}
              >
                <span className="text-xs font-extrabold uppercase tracking-wide opacity-80">
                  {pickWorldText(NEW_ACT_UI.stepLabel, language)} {slotIdx + 1}
                </span>
                {step ? (
                  <>
                    <WorldItemPicture itemId={step.itemId} emoji={step.emoji} size="sm" />
                    <span className="font-display font-extrabold text-sm leading-tight">{step.label}</span>
                  </>
                ) : (
                  <span className="text-2xl font-extrabold opacity-40">{slotIdx + 1}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      {!solved && (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            disabled={placedIds.length === 0}
            onClick={handleUndo}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-amber-50 border border-slate-200 text-slate-800 text-sm font-bold disabled:opacity-40 transition-colors cursor-pointer"
          >
            <Delete className="w-4 h-4" aria-hidden="true" />
            <span>{pickWorldText(NEW_ACT_UI.undo, language)}</span>
          </button>
          <button
            type="button"
            disabled={placedIds.length === 0}
            onClick={handleClear}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-amber-50 border border-slate-200 text-slate-800 text-sm font-bold disabled:opacity-40 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{pickWorldText(NEW_ACT_UI.clear, language)}</span>
          </button>
          <button
            type="button"
            disabled={placedIds.length < totalSteps}
            onClick={handleCheck}
            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-sm font-extrabold disabled:opacity-40 shadow-xs transition-colors cursor-pointer"
          >
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>{pickWorldText(NEW_ACT_UI.checkOrder, language)}</span>
          </button>
        </div>
      )}

      {/* Available Shuffled Cards */}
      {remainingSteps.length > 0 && !solved && (
        <div className="space-y-2.5 pt-1">
          <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
            {pickWorldText(NEW_ACT_UI.tapCardsBelow, language)}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {remainingSteps.map((step) => (
              <button
                key={step.id}
                type="button"
                onClick={() => handlePickCard(step.id)}
                className="min-h-[76px] p-3.5 rounded-2xl border-2 border-amber-200 hover:border-[#D94A2B] bg-[#FFFDF8] hover:bg-amber-50/70 flex items-center gap-3 text-left transition-all cursor-pointer"
              >
                <WorldItemPicture itemId={step.itemId} emoji={step.emoji} size="sm" />
                <div>
                  <p className="font-display font-extrabold text-base text-slate-900 leading-tight">
                    {step.label}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5 leading-snug">{step.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Feedback */}
      <div aria-live="polite" className="min-h-[24px]">
        {checked && !solved && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 font-semibold text-center text-sm sm:text-base">
            💛 {pickWorldText(NEW_ACT_UI.sequenceRetry, language)}
          </div>
        )}

        {solved && (
          <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left space-y-1">
              <p className="font-extrabold text-emerald-900 flex items-center justify-center sm:justify-start gap-1.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                <span>{pickWorldText(NEW_ACT_UI.sequenceSolved, language)}</span>
              </p>
              <p className="text-sm text-emerald-900/90">{round.explanation}</p>
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="shrink-0 min-h-[44px] inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-sm transition-colors cursor-pointer"
            >
              <span>
                {roundIdx + 1 < rounds.length
                  ? pickWorldText(NEW_ACT_UI.next, language)
                  : pickWorldText(NEW_ACT_UI.finish, language)}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== 13. BUILD THE WORD ==================== */
export function BuildWordActivity({
  categoryId,
  ageLevel,
  language,
  seed,
  onSpeak,
  onFinish,
}: {
  categoryId: WorldCategoryId;
  ageLevel: WorldAgeLevel;
  language: Language;
  seed: number;
  onSpeak: (text: string) => void;
  onFinish: (result: ActivityCompletionResult) => void;
}) {
  const rounds = useMemo(
    () => buildWordBuilderRounds(categoryId, ageLevel, language, seed),
    [categoryId, ageLevel, language, seed]
  );

  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedTileIds, setSelectedTileIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'retry'>('idle');
  const [usedHintOrRetry, setUsedHintOrRetry] = useState(false);
  const [cleanSolves, setCleanSolves] = useState(0);

  const round = rounds[roundIdx];
  if (!round) return null;

  const tileMap = new Map(round.tileBank.map((t) => [t.tileId, t]));
  const totalSlots = round.targetTiles.length;

  const handlePickTile = (tileId: string) => {
    if (feedback === 'correct' || selectedTileIds.includes(tileId) || selectedTileIds.length >= totalSlots) {
      return;
    }
    setSelectedTileIds((prev) => [...prev, tileId]);
    setFeedback('idle');
    playGentleTone(540, 75);
  };

  const handleRemoveAt = (idx: number) => {
    if (feedback === 'correct') return;
    setSelectedTileIds((prev) => prev.filter((_, i) => i !== idx));
    setFeedback('idle');
  };

  const handleUndo = () => {
    if (feedback === 'correct' || selectedTileIds.length === 0) return;
    setSelectedTileIds((prev) => prev.slice(0, -1));
    setFeedback('idle');
  };

  const handleClear = () => {
    if (feedback === 'correct') return;
    setSelectedTileIds([]);
    setFeedback('idle');
  };

  const handleHint = () => {
    if (feedback === 'correct') return;
    // Find first mismatched or empty slot and place a matching unused tile there
    let firstMismatchIdx = 0;
    while (
      firstMismatchIdx < selectedTileIds.length &&
      firstMismatchIdx < totalSlots &&
      tileMap.get(selectedTileIds[firstMismatchIdx])?.text === round.targetTiles[firstMismatchIdx]
    ) {
      firstMismatchIdx++;
    }
    if (firstMismatchIdx >= totalSlots) return;

    const keptPrefix = selectedTileIds.slice(0, firstMismatchIdx);
    const neededText = round.targetTiles[firstMismatchIdx];
    const matchTile = round.tileBank.find(
      (t) => t.text === neededText && !keptPrefix.includes(t.tileId)
    );
    if (!matchTile) return;

    setSelectedTileIds([...keptPrefix, matchTile.tileId]);
    setUsedHintOrRetry(true);
    setFeedback('idle');
    playGentleTone(580, 90);
  };

  const handleCheck = () => {
    if (selectedTileIds.length < totalSlots || feedback === 'correct') return;
    const built = selectedTileIds.map((id) => tileMap.get(id)?.text || '');
    const isRight = built.every((txt, i) => txt === round.targetTiles[i]);
    if (isRight) {
      setFeedback('correct');
      if (!usedHintOrRetry) setCleanSolves((prev) => prev + 1);
      playGentleTone(680, 150);
    } else {
      setFeedback('retry');
      setUsedHintOrRetry(true);
      playGentleTone(320, 110);
    }
  };

  const handleNext = () => {
    if (roundIdx + 1 < rounds.length) {
      setRoundIdx((i) => i + 1);
      setSelectedTileIds([]);
      setFeedback('idle');
      setUsedHintOrRetry(false);
    } else {
      const ratio = cleanSolves / Math.max(1, rounds.length);
      const stars = ratio >= 0.75 ? 3 : ratio >= 0.4 ? 2 : 1;
      onFinish({
        stars,
        scoreSummary: `${pickWorldText(NEW_ACT_UI.wordsScore, language)}: ${rounds.length} / ${rounds.length}`,
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white border-2 border-amber-200 rounded-3xl p-5 sm:p-8 space-y-6 shadow-xs">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm font-bold text-slate-600">
          <span>
            {roundIdx + 1} / {rounds.length}
          </span>
          <button
            type="button"
            onClick={() => onSpeak(feedback === 'correct' ? round.spokenText : round.clue)}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold text-sm transition-colors cursor-pointer"
          >
            <Volume2 className="w-4 h-4" aria-hidden="true" />
            <span>{pickWorldText(NEW_ACT_UI.hearClue, language)}</span>
          </button>
        </div>
        <div className="w-full h-2.5 rounded-full bg-amber-100 overflow-hidden">
          <div
            className="h-full bg-[#D94A2B] transition-all duration-300"
            style={{ width: `${((roundIdx + (feedback === 'correct' ? 1 : 0)) / rounds.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Picture + Spoiler-free Clue */}
      <div className="text-center space-y-3">
        <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
          {round.prompt}
        </h3>
        <div className="flex justify-center">
          <div className="inline-flex items-center justify-center w-32 h-32 rounded-3xl bg-amber-50 border-2 border-amber-200">
            <WorldItemPicture itemId={round.itemId} emoji={round.emoji} size="lg" />
          </div>
        </div>
        <p className="inline-block max-w-xl text-sm font-semibold text-amber-900 bg-amber-50 border border-amber-200 px-4 py-2 rounded-xl">
          💡 {round.clue}
        </p>
      </div>

      {/* Answer Slots */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
        {Array.from({ length: totalSlots }, (_, idx) => {
          const tileId = selectedTileIds[idx];
          const tile = tileId ? tileMap.get(tileId) : undefined;
          return (
            <button
              key={idx}
              type="button"
              disabled={!tile || feedback === 'correct'}
              onClick={() => handleRemoveAt(idx)}
              aria-label={tile ? `Slot ${idx + 1}: ${tile.text}` : `Empty slot ${idx + 1}`}
              className={`min-w-[52px] min-h-[54px] px-3 rounded-2xl border-2 font-display text-xl sm:text-2xl font-extrabold flex items-center justify-center transition-all ${
                feedback === 'correct'
                  ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                  : tile
                  ? 'bg-sky-50 border-sky-400 hover:border-[#D94A2B] text-slate-900 cursor-pointer'
                  : 'bg-slate-50 border-dashed border-amber-300 text-slate-300'
              }`}
            >
              {tile ? tile.text : '•'}
            </button>
          );
        })}
      </div>

      {/* Scrambled Tile Bank */}
      {feedback !== 'correct' && (
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
          {round.tileBank.map((tile) => {
            const isUsed = selectedTileIds.includes(tile.tileId);
            return (
              <button
                key={tile.tileId}
                type="button"
                disabled={isUsed || selectedTileIds.length >= totalSlots}
                onClick={() => handlePickTile(tile.tileId)}
                className={`min-w-[52px] min-h-[52px] px-3.5 rounded-2xl border-2 font-display text-xl font-extrabold transition-all ${
                  isUsed
                    ? 'bg-slate-100 border-slate-200 text-slate-300 opacity-45 cursor-not-allowed'
                    : 'bg-[#FFFDF8] border-amber-300 hover:border-[#D94A2B] hover:bg-amber-50 text-slate-900 shadow-2xs cursor-pointer'
                }`}
              >
                {tile.text}
              </button>
            );
          })}
        </div>
      )}

      {/* Action Controls */}
      {feedback !== 'correct' && (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            disabled={selectedTileIds.length === 0}
            onClick={handleUndo}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-amber-50 border border-slate-200 text-slate-800 text-sm font-bold disabled:opacity-40 transition-colors cursor-pointer"
          >
            <Delete className="w-4 h-4" aria-hidden="true" />
            <span>{pickWorldText(NEW_ACT_UI.undo, language)}</span>
          </button>
          <button
            type="button"
            disabled={selectedTileIds.length === 0}
            onClick={handleClear}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-amber-50 border border-slate-200 text-slate-800 text-sm font-bold disabled:opacity-40 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{pickWorldText(NEW_ACT_UI.clear, language)}</span>
          </button>
          <button
            type="button"
            onClick={handleHint}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 text-sm font-bold transition-colors cursor-pointer"
          >
            <Lightbulb className="w-4 h-4" aria-hidden="true" />
            <span>{pickWorldText(NEW_ACT_UI.hint, language)}</span>
          </button>
          <button
            type="button"
            disabled={selectedTileIds.length < totalSlots}
            onClick={handleCheck}
            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-sm font-extrabold disabled:opacity-40 shadow-xs transition-colors cursor-pointer"
          >
            <Check className="w-4 h-4" aria-hidden="true" />
            <span>{pickWorldText(NEW_ACT_UI.checkWord, language)}</span>
          </button>
        </div>
      )}

      {/* Feedback */}
      <div aria-live="polite" className="min-h-[24px]">
        {feedback === 'retry' && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 font-semibold text-center text-sm sm:text-base">
            💛 {pickWorldText(NEW_ACT_UI.wordRetry, language)}
          </div>
        )}

        {feedback === 'correct' && (
          <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left space-y-1">
              <p className="font-extrabold text-emerald-900 flex items-center justify-center sm:justify-start gap-1.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                <span>{pickWorldText(NEW_ACT_UI.wordSolved, language)}</span>
              </p>
              <p className="text-sm text-emerald-900/90">{round.explanation}</p>
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="shrink-0 min-h-[44px] inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-sm transition-colors cursor-pointer"
            >
              <span>
                {roundIdx + 1 < rounds.length
                  ? pickWorldText(NEW_ACT_UI.next, language)
                  : pickWorldText(NEW_ACT_UI.finish, language)}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== 14. CONCEPT CONNECTOR ==================== */
export function ConceptConnectActivity({
  categoryId,
  ageLevel,
  language,
  seed,
  onFinish,
}: {
  categoryId: WorldCategoryId;
  ageLevel: WorldAgeLevel;
  language: Language;
  seed: number;
  onFinish: (result: ActivityCompletionResult) => void;
}) {
  const rounds = useMemo(
    () => buildConceptConnectRounds(categoryId, ageLevel, language, seed),
    [categoryId, ageLevel, language, seed]
  );

  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [selectedRight, setSelectedRight] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<'idle' | 'match' | 'wrong'>('idle');
  const [mistakes, setMistakes] = useState(0);
  const [totalPairsMatched, setTotalPairsMatched] = useState(0);

  const round = rounds[roundIdx];
  if (!round) return null;

  const roundDone = matchedIds.length === round.leftItems.length;

  const evaluatePair = (leftId: string, rightId: string) => {
    if (leftId === rightId) {
      setMatchedIds((prev) => [...prev, leftId]);
      setTotalPairsMatched((prev) => prev + 1);
      setSelectedLeft(null);
      setSelectedRight(null);
      setFeedback('match');
      playGentleTone(690, 140);
    } else {
      setMistakes((prev) => prev + 1);
      setFeedback('wrong');
      playGentleTone(320, 110);
      setTimeout(() => {
        setSelectedLeft(null);
        setSelectedRight(null);
      }, 450);
    }
  };

  const handleSelectLeft = (pairId: string) => {
    if (matchedIds.includes(pairId)) return;
    if (selectedRight) {
      setSelectedLeft(pairId);
      evaluatePair(pairId, selectedRight);
    } else {
      setSelectedLeft(selectedLeft === pairId ? null : pairId);
      setFeedback('idle');
      playGentleTone(480, 60);
    }
  };

  const handleSelectRight = (pairId: string) => {
    if (matchedIds.includes(pairId)) return;
    if (selectedLeft) {
      setSelectedRight(pairId);
      evaluatePair(selectedLeft, pairId);
    } else {
      setSelectedRight(selectedRight === pairId ? null : pairId);
      setFeedback('idle');
      playGentleTone(480, 60);
    }
  };

  const handleNext = () => {
    if (roundIdx + 1 < rounds.length) {
      setRoundIdx((i) => i + 1);
      setSelectedLeft(null);
      setSelectedRight(null);
      setMatchedIds([]);
      setFeedback('idle');
    } else {
      const totalPairsAllRounds = rounds.reduce((acc, r) => acc + r.leftItems.length, 0);
      const stars = mistakes <= 1 ? 3 : mistakes <= 4 ? 2 : 1;
      onFinish({
        stars,
        scoreSummary: `${pickWorldText(NEW_ACT_UI.pairsScore, language)}: ${totalPairsMatched} / ${totalPairsAllRounds}`,
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white border-2 border-amber-200 rounded-3xl p-5 sm:p-8 space-y-6 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-slate-600">
        <span>
          {roundIdx + 1} / {rounds.length}
        </span>
        <span className="text-emerald-700">
          {pickWorldText(NEW_ACT_UI.matchedCount, language)}: {matchedIds.length} / {round.leftItems.length}
        </span>
      </div>

      <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 text-center leading-snug">
        {round.prompt}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Left Column: Pictures */}
        <div className="space-y-2.5">
          <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
            {pickWorldText(NEW_ACT_UI.picturesCol, language)}
          </p>
          <div className="space-y-2.5">
            {round.leftItems.map((item) => {
              const isMatched = matchedIds.includes(item.pairId);
              const isSelected = selectedLeft === item.pairId;
              return (
                <button
                  key={item.pairId}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectLeft(item.pairId)}
                  aria-pressed={isSelected}
                  className={`w-full min-h-[68px] px-4 py-3 rounded-2xl border-2 flex items-center justify-between gap-3 text-left transition-all ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : isSelected
                      ? 'bg-[#D94A2B] border-[#D94A2B] text-white shadow-sm'
                      : 'bg-[#FFFDF8] border-amber-200 hover:border-[#D94A2B] text-slate-900 cursor-pointer'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <WorldItemPicture itemId={item.itemId} emoji={item.emoji} size="sm" />
                    <span className="font-display font-extrabold text-base leading-tight">
                      {item.label}
                    </span>
                  </div>
                  {isMatched && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Matching Concepts */}
        <div className="space-y-2.5">
          <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
            {pickWorldText(NEW_ACT_UI.conceptsCol, language)}
          </p>
          <div className="space-y-2.5">
            {round.rightConcepts.map((concept) => {
              const isMatched = matchedIds.includes(concept.pairId);
              const isSelected = selectedRight === concept.pairId;
              return (
                <button
                  key={concept.pairId}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectRight(concept.pairId)}
                  aria-pressed={isSelected}
                  className={`w-full min-h-[68px] px-4 py-3 rounded-2xl border-2 flex items-center justify-between gap-3 text-left transition-all ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : isSelected
                      ? 'bg-sky-600 border-sky-600 text-white shadow-sm'
                      : 'bg-[#FFFDF8] border-amber-200 hover:border-sky-500 text-slate-900 cursor-pointer'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-xl shrink-0" aria-hidden="true">
                      {concept.badgeEmoji}
                    </span>
                    <span className="font-semibold text-sm sm:text-base leading-snug">
                      {concept.label}
                    </span>
                  </div>
                  {isMatched && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Feedback */}
      <div aria-live="polite" className="min-h-[24px]">
        {feedback === 'wrong' && !roundDone && (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 font-semibold text-center text-sm sm:text-base">
            💛 {pickWorldText(NEW_ACT_UI.connectWrong, language)}
          </div>
        )}

        {feedback === 'match' && !roundDone && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-bold text-center text-sm sm:text-base">
            ✨ {pickWorldText(NEW_ACT_UI.connectMatch, language)}
          </div>
        )}

        {roundDone && (
          <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm sm:text-base font-bold text-emerald-950 text-center sm:text-left">
              ✅ {round.explanation}
            </p>
            <button
              type="button"
              onClick={handleNext}
              className="shrink-0 min-h-[44px] inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-sm transition-colors cursor-pointer"
            >
              <span>
                {roundIdx + 1 < rounds.length
                  ? pickWorldText(NEW_ACT_UI.next, language)
                  : pickWorldText(NEW_ACT_UI.finish, language)}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ==================== 15. TRUE OR FALSE EXPLORER ==================== */
export function TrueFalseExplorerActivity({
  categoryId,
  ageLevel,
  language,
  seed,
  onSpeak,
  onFinish,
}: {
  categoryId: WorldCategoryId;
  ageLevel: WorldAgeLevel;
  language: Language;
  seed: number;
  onSpeak: (text: string) => void;
  onFinish: (result: ActivityCompletionResult) => void;
}) {
  const rounds = useMemo(
    () => buildTrueFalseRounds(categoryId, ageLevel, language, seed),
    [categoryId, ageLevel, language, seed]
  );

  const [roundIdx, setRoundIdx] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'retry'>('idle');
  const [pickedBool, setPickedBool] = useState<boolean | null>(null);
  const [firstTryHits, setFirstTryHits] = useState(0);
  const [triedWrong, setTriedWrong] = useState(false);

  const round = rounds[roundIdx];
  if (!round) return null;

  const handleAnswer = (answer: boolean) => {
    if (feedback === 'correct') return;
    setPickedBool(answer);
    if (answer === round.isTrue) {
      setFeedback('correct');
      if (!triedWrong) setFirstTryHits((prev) => prev + 1);
      playGentleTone(660, 140);
    } else {
      setFeedback('retry');
      setTriedWrong(true);
      playGentleTone(320, 110);
    }
  };

  const handleNext = () => {
    if (roundIdx + 1 < rounds.length) {
      setRoundIdx((i) => i + 1);
      setFeedback('idle');
      setPickedBool(null);
      setTriedWrong(false);
    } else {
      const ratio = firstTryHits / Math.max(1, rounds.length);
      const stars = ratio >= 0.8 ? 3 : ratio >= 0.5 ? 2 : 1;
      onFinish({
        stars,
        scoreSummary: `${pickWorldText(NEW_ACT_UI.firstTryScore, language)}: ${firstTryHits} / ${rounds.length}`,
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white border-2 border-amber-200 rounded-3xl p-5 sm:p-8 space-y-6 shadow-xs">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm font-bold text-slate-600">
          <span>
            {roundIdx + 1} / {rounds.length}
          </span>
          <button
            type="button"
            onClick={() => onSpeak(round.statement)}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-bold text-sm transition-colors cursor-pointer"
          >
            <Volume2 className="w-4 h-4" aria-hidden="true" />
            <span>{pickWorldText(NEW_ACT_UI.hearClue, language)}</span>
          </button>
        </div>
        <div className="w-full h-2.5 rounded-full bg-amber-100 overflow-hidden">
          <div
            className="h-full bg-[#D94A2B] transition-all duration-300"
            style={{ width: `${((roundIdx + (feedback === 'correct' ? 1 : 0)) / rounds.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Picture + Statement Card */}
      <div className="text-center space-y-4">
        <div className="inline-flex flex-col items-center gap-2">
          <div className="inline-flex items-center justify-center w-28 h-28 rounded-3xl bg-amber-50 border-2 border-amber-200">
            <WorldItemPicture
              itemId={round.itemId}
              emoji={round.emoji}
              secondaryEmoji={round.secondaryEmoji}
              size="lg"
            />
          </div>
          <span className="font-display text-lg font-extrabold text-slate-800">{round.itemLabel}</span>
        </div>

        <div className="rounded-2xl bg-[#FFFDF8] border-2 border-amber-200 px-5 py-4 max-w-2xl mx-auto">
          <p className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
            “{round.statement}”
          </p>
        </div>
      </div>

      {/* True / False Large Touch Buttons */}
      <div className="grid grid-cols-2 gap-4 max-w-xl mx-auto">
        {[true, false].map((choice) => {
          const isPicked = pickedBool === choice;
          const isCorrectChoice = feedback === 'correct' && choice === round.isTrue;
          const isRetryChoice = feedback === 'retry' && isPicked && choice !== round.isTrue;
          return (
            <button
              key={choice ? 'true' : 'false'}
              type="button"
              onClick={() => handleAnswer(choice)}
              className={`min-h-[84px] p-4 rounded-2xl border-2 flex items-center justify-center gap-2.5 font-display text-xl sm:text-2xl font-extrabold transition-all cursor-pointer ${
                isCorrectChoice
                  ? 'bg-emerald-600 border-emerald-600 text-white scale-[1.02] shadow-sm'
                  : isRetryChoice
                  ? 'bg-amber-50 border-amber-400 text-amber-950'
                  : choice
                  ? 'bg-emerald-50 hover:bg-emerald-100 border-emerald-300 text-emerald-950'
                  : 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-950'
              }`}
            >
              {choice ? (
                <Check className="w-6 h-6" aria-hidden="true" />
              ) : (
                <X className="w-6 h-6" aria-hidden="true" />
              )}
              <span>{pickWorldText(choice ? NEW_ACT_UI.trueBtn : NEW_ACT_UI.falseBtn, language)}</span>
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      <div aria-live="polite" className="min-h-[24px]">
        {feedback === 'retry' && (
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 font-semibold text-center text-sm sm:text-base">
            💛 {pickWorldText(NEW_ACT_UI.tfRetry, language)}
          </div>
        )}

        {feedback === 'correct' && (
          <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left space-y-1">
              <p className="font-extrabold text-emerald-900 flex items-center justify-center sm:justify-start gap-1.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                <span>{pickWorldText(NEW_ACT_UI.correctGentle, language)}</span>
              </p>
              <p className="text-sm text-emerald-900/90">{round.explanation}</p>
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="shrink-0 min-h-[44px] inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-sm transition-colors cursor-pointer"
            >
              <span>
                {roundIdx + 1 < rounds.length
                  ? pickWorldText(NEW_ACT_UI.next, language)
                  : pickWorldText(NEW_ACT_UI.finish, language)}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
