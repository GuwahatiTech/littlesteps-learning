import React, { useState } from 'react';
import { CheckCircle2, Sparkles, Volume2, XCircle } from 'lucide-react';
import { GameId, Language, tText } from '../../types/learning';
import { TRANSLATIONS } from '../../i18n/translations';
import { getActivityById } from '../../data/activitiesCatalog';
import {
  BODY_FIVE_SENSES_BANK,
  FOOD_NUTRITION_BANK,
  FRUITS_VEG_NATURE_BANK,
  HELPERS_SAFETY_HABITS_BANK,
  LIVING_PLANTS_HABITATS_BANK,
  SEASONS_WEATHER_BANK,
  SIZES_DIRECTIONS_BANK,
  SOLAR_SYSTEM_PLANETS,
  SOLAR_SYSTEM_QUIZ,
  TRANSPORT_BANK,
  VisualQuizItem,
} from '../../data/visualScienceBanks';
import { GameArena } from './GameArena';
import { playGentleTone, speakText } from '../../utils/speechAndAudio';

interface CommonGameProps {
  language: Language;
  bestScore?: number;
  onFinish: (score: number, total: number) => void;
  onBack: () => void;
}

function useMeta(id: GameId, language: Language) {
  const item = getActivityById(id);
  return {
    title: item ? tText(item.title, language) : id,
    instruction: item ? tText(item.instruction, language) : '',
    ageRange: item ? tText(item.ageRange, language) : 'Ages 4–8',
    categoryLabel: item ? tText(item.categoryLabel, language) : 'Visual Learning',
  };
}

// ============================================================================
// GENERIC VISUAL & SCIENCE QUIZ ENGINE (with Audio Read-Aloud & Fact Cards)
// ============================================================================
export function VisualLearningQuizGame({
  gameId,
  bank,
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps & {
  gameId: GameId;
  bank: VisualQuizItem[];
}) {
  const meta = useMeta(gameId, language);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const q = bank[step] ?? bank[0];

  const handleChoose = (optId: string) => {
    if (selected !== null) return;
    setSelected(optId);
    if (optId === q.correctId) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
    } else {
      playGentleTone(280, 180);
    }
  };

  const handleNext = () => {
    if (step + 1 >= bank.length) {
      setCompleted(true);
      onFinish(score, bank.length);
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
      total={bank.length}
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
      <div className="max-w-2xl mx-auto text-center">
        <div className="p-6 rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 mb-6">
          <div className="text-5xl sm:text-6xl mb-3 leading-tight" aria-hidden="true">
            {q.visual}
          </div>
          <div className="flex items-center justify-center gap-2.5">
            <p className="font-display text-lg sm:text-2xl font-extrabold text-slate-900">
              {q.prompt[language] ?? q.prompt.en}
            </p>
            <button
              type="button"
              onClick={() => speakText(q.prompt[language] ?? q.prompt.en, language)}
              aria-label="Read question aloud"
              className="p-2 rounded-xl bg-white border border-amber-200 text-amber-900 hover:bg-amber-100 shrink-0"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className={`grid gap-3 ${
            q.options.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'
          }`}
        >
          {q.options.map((opt) => {
            const isRight = opt.id === q.correctId;
            const isPicked = selected === opt.id;
            let cls = 'bg-white border-slate-200 hover:border-[#D94A2B]';
            if (selected !== null) {
              if (isRight) cls = 'bg-emerald-50 border-emerald-400 text-emerald-950';
              else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-950';
              else cls = 'bg-slate-50 border-slate-200 opacity-60';
            }
            return (
              <button
                key={opt.id}
                type="button"
                disabled={selected !== null}
                onClick={() => handleChoose(opt.id)}
                className={`rounded-2xl border-2 p-4 flex items-center justify-center gap-3 font-bold text-base text-slate-900 transition-colors min-h-[68px] ${cls}`}
              >
                <span className="text-3xl" aria-hidden="true">
                  {opt.emoji}
                </span>
                <span>{tText(opt.label, language)}</span>
              </button>
            );
          })}
        </div>

        {selected !== null && (
          <div className="mt-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-start gap-2.5 text-left text-sm font-semibold text-slate-800">
              {selected === q.correctId ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <span>{tText(q.fact, language)}</span>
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
// SPECIALIZED SOLAR SYSTEM EXPLORER (Interactive 8-Planet Map + Space Quiz)
// ============================================================================
export function SolarSystemExplorerGame({
  language,
  bestScore,
  onFinish,
  onBack,
}: CommonGameProps) {
  const meta = useMeta('solar-system', language);
  const [mode, setMode] = useState<'explore' | 'quiz'>('explore');
  const [selectedPlanetId, setSelectedPlanetId] = useState<string>('earth');
  const [visitedIds, setVisitedIds] = useState<string[]>(['earth']);

  // Quiz state
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const activePlanet =
    SOLAR_SYSTEM_PLANETS.find((p) => p.id === selectedPlanetId) ?? SOLAR_SYSTEM_PLANETS[2];
  const q = SOLAR_SYSTEM_QUIZ[step] ?? SOLAR_SYSTEM_QUIZ[0];

  const handleSelectPlanet = (id: string) => {
    setSelectedPlanetId(id);
    if (!visitedIds.includes(id)) setVisitedIds([...visitedIds, id]);
    const p = SOLAR_SYSTEM_PLANETS.find((x) => x.id === id);
    if (p) {
      playGentleTone(520, 120);
      speakText(`${tText(p.name, language)}. ${tText(p.funFact, language)}`, language);
    }
  };

  const handleAnswer = (id: string) => {
    if (picked !== null) return;
    setPicked(id);
    if (id === q.correctId) {
      setScore((s) => s + 1);
      playGentleTone(660, 180);
    } else {
      playGentleTone(280, 180);
    }
  };

  const handleNext = () => {
    if (step + 1 >= SOLAR_SYSTEM_QUIZ.length) {
      setCompleted(true);
      onFinish(score, SOLAR_SYSTEM_QUIZ.length);
      return;
    }
    setStep((s) => s + 1);
    setPicked(null);
  };

  return (
    <GameArena
      language={language}
      title={meta.title}
      instruction={meta.instruction}
      ageRange={meta.ageRange}
      categoryLabel={meta.categoryLabel}
      score={mode === 'quiz' ? score : visitedIds.length}
      total={mode === 'quiz' ? SOLAR_SYSTEM_QUIZ.length : SOLAR_SYSTEM_PLANETS.length}
      currentStep={mode === 'quiz' ? step : undefined}
      bestScore={bestScore}
      completed={completed}
      onBack={onBack}
      onPlayAgain={() => {
        setStep(0);
        setScore(0);
        setPicked(null);
        setCompleted(false);
      }}
      extraControls={
        <div className="inline-flex gap-1 p-1 rounded-xl bg-amber-50 border border-amber-200">
          <button
            type="button"
            onClick={() => {
              setMode('explore');
              setCompleted(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              mode === 'explore' ? 'bg-[#D94A2B] text-white' : 'text-slate-700 hover:bg-amber-100'
            }`}
          >
            {language === 'hi' ? 'ग्रह जानें' : language === 'as' ? 'গ্ৰহ চিনাকী' : language === 'bn' ? 'গ্রহ চেনো' : 'Explore Planets'}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('quiz');
              setStep(0);
              setScore(0);
              setPicked(null);
              setCompleted(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
              mode === 'quiz' ? 'bg-[#D94A2B] text-white' : 'text-slate-700 hover:bg-amber-100'
            }`}
          >
            {language === 'hi' ? 'अंतरिक्ष क्विज़' : language === 'as' ? 'মহাকাশ কুইজ' : language === 'bn' ? 'মহাকাশ কুইজ' : 'Space Quiz'}
          </button>
        </div>
      }
    >
      {mode === 'explore' ? (
        <div>
          {/* Deep Indigo Storybook Sky Strip */}
          <div className="rounded-3xl bg-gradient-to-r from-[#1E1B4B] via-[#1E293B] to-[#0F172A] p-5 sm:p-7 overflow-x-auto">
            <div className="flex items-center gap-4 sm:gap-6 min-w-[640px] justify-between">
              {/* Sun */}
              <div className="flex flex-col items-center shrink-0">
                <div
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-300 to-orange-500 shadow-[0_0_24px_rgba(250,204,21,0.75)] flex items-center justify-center text-2xl"
                  aria-hidden="true"
                >
                  ☀️
                </div>
                <span className="mt-2 text-xs font-bold text-amber-200">
                  {language === 'hi' ? 'सूरज' : language === 'as' ? 'সূৰ্য' : language === 'bn' ? 'সূর্য' : 'Sun'}
                </span>
              </div>

              {SOLAR_SYSTEM_PLANETS.map((planet) => {
                const active = planet.id === selectedPlanetId;
                return (
                  <button
                    key={planet.id}
                    type="button"
                    onClick={() => handleSelectPlanet(planet.id)}
                    className={`flex flex-col items-center group focus:outline-none transition-transform ${
                      active ? 'scale-115' : 'hover:scale-105'
                    }`}
                  >
                    <div className="relative flex items-center justify-center h-14">
                      <span
                        className={`rounded-full block transition-shadow ${
                          active ? 'ring-4 ring-amber-300' : ''
                        }`}
                        style={{
                          width: `${planet.sizePx}px`,
                          height: `${planet.sizePx}px`,
                          backgroundColor: planet.color,
                        }}
                      />
                      {planet.ring && (
                        <span
                          className="absolute w-14 h-3 rounded-full border-2 border-amber-200/90 -rotate-12 pointer-events-none"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <span
                      className={`mt-1.5 text-xs font-bold ${
                        active ? 'text-amber-300' : 'text-slate-200 group-hover:text-white'
                      }`}
                    >
                      {tText(planet.name, language)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Planet Fact Card */}
          <div className="mt-5 p-6 rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-full shrink-0 border-4 border-white shadow-sm"
                style={{ backgroundColor: activePlanet.color }}
              />
              <div>
                <p className="text-xs font-bold text-amber-800 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'ग्रह जानकारी'
                      : language === 'as'
                      ? 'গ্ৰহৰ তথ্য'
                      : language === 'bn'
                      ? 'গ্রহের তথ্য'
                      : 'Planet Discovery'}
                  </span>
                </p>
                <h2 className="font-display text-2xl font-extrabold text-slate-900">
                  {tText(activePlanet.name, language)}
                </h2>
                <p className="mt-1 text-base font-medium text-slate-700">
                  {tText(activePlanet.funFact, language)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                speakText(`${tText(activePlanet.name, language)}. ${tText(activePlanet.funFact, language)}`, language)
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D94A2B] text-white font-bold text-sm shrink-0"
            >
              <Volume2 className="w-4 h-4" aria-hidden="true" />
              <span>{language === 'hi' ? 'सुनें' : language === 'as' ? 'শুনক' : language === 'bn' ? 'শোনো' : 'Hear Fact'}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="max-w-xl mx-auto text-center">
          <div className="p-6 rounded-3xl bg-[#FFF9EC] border-2 border-amber-200 mb-6">
            <div className="text-6xl mb-3" aria-hidden="true">
              {q.visual}
            </div>
            <p className="font-display text-xl font-extrabold text-slate-900">
              {tText(q.prompt, language)}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {q.options.map((opt) => {
              const isRight = opt.id === q.correctId;
              const isPicked = picked === opt.id;
              let cls = 'bg-white border-slate-200 hover:border-[#D94A2B]';
              if (picked !== null) {
                if (isRight) cls = 'bg-emerald-50 border-emerald-400';
                else if (isPicked) cls = 'bg-rose-50 border-rose-400';
                else cls = 'bg-slate-50 border-slate-200 opacity-60';
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handleAnswer(opt.id)}
                  className={`rounded-2xl border-2 p-4 flex flex-col items-center gap-1.5 font-bold text-slate-900 transition-colors ${cls}`}
                >
                  <span className="text-4xl" aria-hidden="true">
                    {opt.emoji}
                  </span>
                  <span>{tText(opt.label, language)}</span>
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="mt-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-sm font-semibold text-slate-800 text-left">
                {tText(q.fact, language)}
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
      )}
    </GameArena>
  );
}

// ============================================================================
// NAMED EXPORTS FOR ALL 9 VISUAL & SCIENCE ACTIVITIES
// ============================================================================
export function SizesDirectionsGame(props: CommonGameProps) {
  return <VisualLearningQuizGame {...props} gameId="sizes-directions" bank={SIZES_DIRECTIONS_BANK} />;
}

export function FruitsVegNatureGame(props: CommonGameProps) {
  return <VisualLearningQuizGame {...props} gameId="fruits-veg-nature" bank={FRUITS_VEG_NATURE_BANK} />;
}

export function TransportExplorerGame(props: CommonGameProps) {
  return <VisualLearningQuizGame {...props} gameId="transport-explorer" bank={TRANSPORT_BANK} />;
}

export function BodyFiveSensesGame(props: CommonGameProps) {
  return <VisualLearningQuizGame {...props} gameId="body-five-senses" bank={BODY_FIVE_SENSES_BANK} />;
}

export function SeasonsWeatherGame(props: CommonGameProps) {
  return <VisualLearningQuizGame {...props} gameId="seasons-weather" bank={SEASONS_WEATHER_BANK} />;
}

export function LivingPlantsHabitatsGame(props: CommonGameProps) {
  return <VisualLearningQuizGame {...props} gameId="living-plants-habitats" bank={LIVING_PLANTS_HABITATS_BANK} />;
}

export function FoodNutritionGame(props: CommonGameProps) {
  return <VisualLearningQuizGame {...props} gameId="food-nutrition" bank={FOOD_NUTRITION_BANK} />;
}

export function HelpersSafetyHabitsGame(props: CommonGameProps) {
  return <VisualLearningQuizGame {...props} gameId="helpers-safety-habits" bank={HELPERS_SAFETY_HABITS_BANK} />;
}
