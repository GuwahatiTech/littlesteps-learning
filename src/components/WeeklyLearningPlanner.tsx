import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Download,
  FileText,
  Gamepad2,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { AgeBand, GameId, Language, tText, WorksheetId } from '../types/learning';
import {
  buildDownloadableWeeklyPlanHtml,
  getWeeklyPlanByAge,
  WEEKLY_LEARNING_PLANS,
} from '../data/weeklyPlans';
import { getActivityById } from '../data/activitiesCatalog';
import { getWorksheetById } from '../data/worksheetsCatalog';
import { triggerHtmlDownload } from './SeasonalBundlesSection';

interface WeeklyLearningPlannerProps {
  language: Language;
  onLaunchGame?: (id: GameId) => void;
  onOpenWorksheet?: (id: WorksheetId) => void;
}

const WEEKLY_STORAGE_KEY = 'littlesteps_weekly_plan_v1';

type WeeklyCompletionState = Record<AgeBand, string[]>;

function readWeeklyProgress(): WeeklyCompletionState {
  const empty: WeeklyCompletionState = { '4-5': [], '6-7': [], '8': [] };
  try {
    const raw = window.localStorage.getItem(WEEKLY_STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<WeeklyCompletionState>;
    return {
      '4-5': Array.isArray(parsed['4-5']) ? parsed['4-5'] : [],
      '6-7': Array.isArray(parsed['6-7']) ? parsed['6-7'] : [],
      '8': Array.isArray(parsed['8']) ? parsed['8'] : [],
    };
  } catch {
    return empty;
  }
}

export function WeeklyLearningPlanner({
  language,
  onLaunchGame,
  onOpenWorksheet,
}: WeeklyLearningPlannerProps) {
  const [selectedAge, setSelectedAge] = useState<AgeBand>('6-7');
  const [completedDays, setCompletedDays] = useState<WeeklyCompletionState>(readWeeklyProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(WEEKLY_STORAGE_KEY, JSON.stringify(completedDays));
    } catch {
      // Ignore restricted storage
    }
  }, [completedDays]);

  const plan = getWeeklyPlanByAge(selectedAge);
  const doneIds = completedDays[selectedAge];
  const doneCount = doneIds.length;

  const toggleDay = (dayKey: string) => {
    setCompletedDays((prev) => {
      const current = prev[selectedAge];
      const next = current.includes(dayKey)
        ? current.filter((d) => d !== dayKey)
        : [...current, dayKey];
      return { ...prev, [selectedAge]: next };
    });
  };

  const resetWeek = () => {
    setCompletedDays((prev) => ({ ...prev, [selectedAge]: [] }));
  };

  const handleDownloadSchedule = () => {
    const html = buildDownloadableWeeklyPlanHtml(plan, language);
    triggerHtmlDownload(`littlesteps-weekly-plan-ages-${plan.age}.html`, html);
  };

  const ageTabLabel = (age: AgeBand) =>
    age === '4-5'
      ? language === 'hi'
        ? '4–5 वर्ष'
        : language === 'as'
        ? '৪–৫ বছৰ'
        : language === 'bn'
        ? '৪–৫ বছর'
        : 'Ages 4–5'
      : age === '6-7'
      ? language === 'hi'
        ? '6–7 वर्ष'
        : language === 'as'
        ? '৬–৭ বছৰ'
        : language === 'bn'
        ? '৬–৭ বছর'
        : 'Ages 6–7'
      : language === 'hi'
      ? '8 वर्ष'
      : language === 'as'
      ? '৮ বছৰ'
      : language === 'bn'
      ? '৮ বছর'
      : 'Age 8';

  return (
    <div className="rounded-3xl bg-white border border-amber-200/90 p-6 sm:p-8 shadow-xs">
      {/* Planner Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-slate-100">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-1.5">
            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? '7-दिवसीय साप्ताहिक गृह-अध्ययन योजना'
                : language === 'as'
                ? '৭-দিনীয়া ঘৰুৱা শিক্ষণ পৰিকল্পনা'
                : language === 'bn'
                ? '৭-দিনের গোছানো ঘরোয়া শেখার পরিকল্পনা'
                : 'Structured 7-Day Home Learning Plan'}
            </span>
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            {tText(plan.title, language)}
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-2xl">
            {tText(plan.goalSummary, language)}
          </p>
        </div>

        {/* Print & Download Controls */}
        <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleDownloadSchedule}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 hover:bg-amber-100 text-amber-950 font-bold text-xs sm:text-sm transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? 'शेड्यूल डाउनलोड (.html)'
                : language === 'as'
                ? 'সূচী ডাউনলোড (.html)'
                : language === 'bn'
                ? 'রুটিন ডাউনলোড (.html)'
                : 'Download Schedule (.html)'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition-colors"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? 'फ्रिज शेड्यूल प्रिंट'
                : language === 'as'
                ? 'সূচী প্ৰিন্ট কৰক'
                : language === 'bn'
                ? 'রুটিন প্রিন্ট করো'
                : 'Print Plan'}
            </span>
          </button>
        </div>
      </div>

      {/* Age Group Switcher + Progress Bar */}
      <div className="mt-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Age-wise weekly plan selector">
          {WEEKLY_LEARNING_PLANS.map((p) => {
            const active = p.age === selectedAge;
            return (
              <button
                key={p.age}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedAge(p.age)}
                className={`px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold border transition-colors ${
                  active
                    ? 'bg-[#D94A2B] text-white border-[#D94A2B] shadow-xs'
                    : 'bg-[#FFF9EC] text-amber-950 border-amber-200 hover:bg-amber-100'
                }`}
              >
                {ageTabLabel(p.age)}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <div className="min-w-[170px]">
            <div className="flex items-center justify-between text-xs font-extrabold text-slate-700 mb-1">
              <span>
                {language === 'hi'
                  ? 'साप्ताहिक प्रगति'
                  : language === 'as'
                  ? 'সাপ্তাহিক অগ্ৰগতি'
                  : language === 'bn'
                  ? 'সাপ্তাহিক অগ্রগতি'
                  : 'Weekly Progress'}
              </span>
              <span className="tabular-nums text-emerald-700">{doneCount} / 7</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                style={{ width: `${Math.round((doneCount / 7) * 100)}%` }}
              />
            </div>
          </div>
          {doneCount > 0 && (
            <button
              type="button"
              onClick={resetWeek}
              className="no-print inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-600"
              title="Reset week checklist"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{language === 'hi' ? 'रीसेट' : language === 'as' ? 'ৰিছেট' : language === 'bn' ? 'রিসেট' : 'Reset'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Daily Routine Summary */}
      <div className="mt-4 rounded-2xl bg-[#FFFDF8] border border-amber-200/80 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
        <span className="font-bold text-amber-950 flex items-center gap-1.5">
          <Clock className="w-4 h-4 text-amber-700" aria-hidden="true" />
          <span>{tText(plan.dailyDuration, language)}</span>
        </span>
        <span className="text-slate-600 font-medium">{tText(plan.goalSummary, language)}</span>
      </div>

      {/* 7-Day Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {plan.days.map((day) => {
          const isDone = doneIds.includes(day.dayId);
          const game = getActivityById(day.gameId);
          const sheet = getWorksheetById(day.worksheetId);

          return (
            <article
              key={`${plan.age}-${day.dayId}`}
              className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between transition-colors ${
                isDone
                  ? 'bg-emerald-50/50 border-emerald-300'
                  : 'bg-[#FFFDF8] border-slate-200/90 hover:border-amber-300'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2.5">
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                      {tText(day.dayLabel, language)} · {day.minutes} min
                    </p>
                    <h3 className="font-display text-lg font-extrabold text-slate-900 mt-0.5">
                      {game.emoji} {tText(day.theme, language)}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleDay(day.dayId)}
                    aria-pressed={isDone}
                    aria-label={`Mark ${day.dayLabel.en} complete`}
                    className={`no-print inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-bold border transition-colors shrink-0 ${
                      isDone
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-emerald-50 hover:text-emerald-800'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Circle className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {isDone
                        ? language === 'hi'
                          ? 'पूर्ण'
                          : language === 'as'
                          ? 'সম্পূৰ্ণ'
                          : language === 'bn'
                          ? 'সম্পন্ন'
                          : 'Done'
                        : language === 'hi'
                        ? 'टिक करें'
                        : language === 'as'
                        ? 'টিক দিয়ক'
                        : language === 'bn'
                        ? 'টিক দাও'
                        : 'Mark'}
                    </span>
                  </button>
                </div>

                {/* Linked Interactive Game & Printable Worksheet */}
                <div className="space-y-2 mt-3">
                  <button
                    type="button"
                    onClick={() => onLaunchGame?.(day.gameId)}
                    className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200 hover:border-[#D94A2B] hover:bg-amber-50/40 text-xs font-bold text-slate-800 transition-colors"
                  >
                    <Gamepad2 className="w-4 h-4 text-[#D94A2B] shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      {game.emoji} {tText(game.title, language)}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenWorksheet?.(day.worksheetId)}
                    className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-900 hover:bg-slate-50 text-xs font-bold text-slate-800 transition-colors"
                  >
                    <FileText className="w-4 h-4 text-slate-700 shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      {sheet.emoji} {tText(sheet.title, language)}
                    </span>
                  </button>
                </div>
              </div>

              {/* Offline Home Activity */}
              <p className="mt-3 pt-3 border-t border-slate-200/70 text-xs text-slate-600 leading-relaxed">
                <strong className="text-slate-800">
                  {language === 'hi'
                    ? 'ऑफ़लाइन गतिविधि:'
                    : language === 'as'
                    ? 'অফলাইন কাৰ্যকলাপ:'
                    : language === 'bn'
                    ? 'অফলাইন অ্যাক্টিভিটি:'
                    : 'Offline Activity:'}
                </strong>{' '}
                {tText(day.offlineActivity, language)}
              </p>
            </article>
          );
        })}
      </div>
    </div>
  );
}
