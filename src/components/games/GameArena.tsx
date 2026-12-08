import React, { createContext, useContext, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Star, Volume2, VolumeX } from 'lucide-react';
import { Language } from '../../types/learning';
import { TRANSLATIONS } from '../../i18n/translations';
import { OwlMascotIllustration } from '../StorybookIllustrations';
import { calculateStarsForRound } from '../../utils/rewardsLogic';
import {
  isAudioMuted,
  playCelebrationChime,
  setAudioMuted,
} from '../../utils/speechAndAudio';

interface GameNavContextValue {
  onNextGame?: () => void;
  nextGameTitle?: string;
}

const GameNavigationContext = createContext<GameNavContextValue>({});

export function GameNavigationProvider({
  onNextGame,
  nextGameTitle,
  children,
}: GameNavContextValue & { children: React.ReactNode }) {
  return (
    <GameNavigationContext.Provider value={{ onNextGame, nextGameTitle }}>
      {children}
    </GameNavigationContext.Provider>
  );
}

interface GameArenaProps {
  language: Language;
  title: string;
  instruction: string;
  ageRange: string;
  categoryLabel: string;
  score: number;
  total: number;
  currentStep?: number;
  bestScore?: number;
  completed: boolean;
  onBack: () => void;
  onPlayAgain: () => void;
  onNextGame?: () => void;
  nextGameTitle?: string;
  extraControls?: React.ReactNode;
  children: React.ReactNode;
}

export function GameArena({
  language,
  title,
  instruction,
  ageRange,
  categoryLabel,
  score,
  total,
  currentStep,
  bestScore,
  completed,
  onBack,
  onPlayAgain,
  onNextGame,
  nextGameTitle,
  extraControls,
  children,
}: GameArenaProps) {
  const t = TRANSLATIONS[language];
  const navCtx = useContext(GameNavigationContext);
  const resolvedOnNextGame = onNextGame ?? navCtx.onNextGame;
  const resolvedNextTitle = nextGameTitle ?? navCtx.nextGameTitle;
  const [muted, setMuted] = useState<boolean>(() => isAudioMuted());

  useEffect(() => {
    if (completed) {
      playCelebrationChime();
    }
  }, [completed]);

  const toggleAudio = () => {
    const next = !muted;
    setMuted(next);
    setAudioMuted(next);
  };

  const earnedStars = calculateStarsForRound(score, total);

  const nextGameLabel =
    language === 'hi'
      ? 'अगला खेल'
      : language === 'as'
      ? 'পৰৱৰ্তী খেল'
      : language === 'bn'
      ? 'পরের খেলা'
      : 'Next Game';

  const audioLabels = {
    on:
      language === 'hi'
        ? 'ध्वनि चालू'
        : language === 'as'
        ? 'শব্দ অন'
        : language === 'bn'
        ? 'শব্দ চালু'
        : 'Sound On',
    off:
      language === 'hi'
        ? 'ध्वनि बंद'
        : language === 'as'
        ? 'শব্দ বন্ধ'
        : language === 'bn'
        ? 'শব্দ বন্ধ'
        : 'Muted',
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
      {/* Top Action & Score Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:bg-amber-50 hover:border-amber-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.gameUi.backToGames}</span>
          </button>

          <button
            type="button"
            onClick={toggleAudio}
            aria-pressed={!muted}
            aria-label={muted ? audioLabels.off : audioLabels.on}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-colors ${
              muted
                ? 'bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200'
                : 'bg-amber-50 border-amber-200 text-amber-900 hover:bg-amber-100'
            }`}
          >
            {muted ? (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{muted ? audioLabels.off : audioLabels.on}</span>
          </button>

          {resolvedOnNextGame && !completed && (
            <button
              type="button"
              onClick={resolvedOnNextGame}
              title={resolvedNextTitle ? `${nextGameLabel}: ${resolvedNextTitle}` : nextGameLabel}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-900 hover:bg-emerald-100 transition-colors"
            >
              <span>{nextGameLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm font-bold text-slate-800 tabular-nums">
          {typeof currentStep === 'number' && total > 0 && !completed && (
            <span>
              {t.gameUi.questionLabel}: {Math.min(currentStep + 1, total)} / {total}
            </span>
          )}
          {total > 0 && (
            <span className="inline-flex items-center gap-1.5 text-amber-800">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" aria-hidden="true" />
              <span>
                {t.gameUi.scoreLabel}: {score} / {total}
              </span>
            </span>
          )}
          {typeof bestScore === 'number' && total > 0 && (
            <span className="text-slate-500 font-semibold">
              {t.gameUi.bestScoreLabel}: {bestScore}/{total}
            </span>
          )}
        </div>
      </div>

      {/* Main Rounded Stage */}
      <div className="bg-white rounded-3xl border border-amber-200/80 shadow-sm p-5 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-1">
              {categoryLabel} · {ageRange}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {title}
            </h1>
            <p className="mt-1.5 text-base text-slate-600">{instruction}</p>
          </div>
          {extraControls && <div className="shrink-0">{extraControls}</div>}
        </div>

        {/* Progress Bar */}
        {total > 0 && typeof currentStep === 'number' && !completed && (
          <div className="mt-5 mb-6">
            <div className="h-2.5 w-full bg-amber-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#D94A2B] rounded-full transition-all duration-300"
                style={{ width: `${Math.min(100, ((currentStep + 1) / total) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Active Game or Celebration Screen */}
        {completed ? (
          <div className="py-8 text-center flex flex-col items-center">
            <OwlMascotIllustration className="w-36 h-36 mb-4" />

            {/* 1-3 Golden Stars */}
            <div
              className="flex items-center justify-center gap-2 mb-3"
              aria-label={`${earnedStars} out of 3 stars`}
            >
              {[1, 2, 3].map((starNum) => (
                <Star
                  key={starNum}
                  className={`w-10 h-10 transition-transform ${
                    starNum <= earnedStars
                      ? 'fill-amber-400 text-amber-500 scale-110'
                      : 'fill-slate-100 text-slate-300'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {t.gameUi.wellDoneTitle}
            </h2>
            <p className="mt-2 text-base text-slate-600 max-w-md">
              {t.gameUi.wellDoneSubtitle}
            </p>
            {total > 0 && (
              <div className="mt-5 inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-amber-50 border border-amber-200 text-lg font-extrabold text-slate-900 tabular-nums">
                <Star className="w-6 h-6 fill-amber-400 text-amber-500" aria-hidden="true" />
                <span>
                  {t.gameUi.scoreLabel}: {score} / {total}
                </span>
              </div>
            )}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onPlayAgain}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-base shadow-sm transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{t.gameUi.playAgain}</span>
              </button>
              {resolvedOnNextGame && (
                <button
                  type="button"
                  onClick={resolvedOnNextGame}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-sm transition-colors"
                >
                  <span>
                    {resolvedNextTitle
                      ? `${nextGameLabel}: ${resolvedNextTitle}`
                      : nextGameLabel}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-base transition-colors"
              >
                <span>{t.gameUi.chooseAnother}</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6">{children}</div>
        )}
      </div>
    </section>
  );
}
