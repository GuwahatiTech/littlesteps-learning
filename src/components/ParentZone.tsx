import React, { useState } from 'react';
import { BookOpen, CheckCircle2, Clock, Printer, ShieldCheck, Sparkles } from 'lucide-react';
import { GameId, Language, WorksheetId } from '../types/learning';
import { TRANSLATIONS } from '../i18n/translations';
import { ACTIVITIES_CATALOG } from '../data/activitiesCatalog';
import { WORKSHEETS_CATALOG } from '../data/worksheetsCatalog';
import { MamaBearIllustration } from './StorybookIllustrations';
import { WeeklyLearningPlanner } from './WeeklyLearningPlanner';

interface ParentZoneProps {
  language: Language;
  onOpenWorksheets: () => void;
  onOpenGames: () => void;
  onLaunchGame?: (id: GameId) => void;
  onOpenWorksheet?: (id: WorksheetId) => void;
}

export function ParentZone({
  language,
  onOpenWorksheets,
  onOpenGames,
  onLaunchGame,
  onOpenWorksheet,
}: ParentZoneProps) {
  const t = TRANSLATIONS[language];
  const [selectedAge, setSelectedAge] = useState<'4-5' | '5-6' | '6-8'>('4-5');
  const playableGamesCount = ACTIVITIES_CATALOG.filter(
    (item) => (item.contentKind ?? 'game') === 'game'
  ).length;
  const interactiveActivitiesCount = ACTIVITIES_CATALOG.filter(
    (item) => (item.contentKind ?? 'game') === 'activity'
  ).length;
  const worksheetsCount = WORKSHEETS_CATALOG.length;

  const activeAgeTab =
    t.parentZone.ageTabs.find((tab) => tab.id === selectedAge) ?? t.parentZone.ageTabs[0];

  return (
    <div className="pb-16">
      {/* Intro Banner */}
      <section className="bg-[#F3FBF7] border-b border-emerald-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-emerald-800 mb-2">{t.hero.kicker}</p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900">
              {t.parentZone.heroTitle}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
              {t.parentZone.heroDesc}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onOpenWorksheets}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>{t.sections.viewAllWorksheets}</span>
              </button>
              <button
                type="button"
                onClick={onOpenGames}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white hover:bg-emerald-50 border border-emerald-200 text-slate-800 text-sm font-bold transition-colors"
              >
                <span>{t.sections.viewAllGames}</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="h-full rounded-3xl overflow-hidden border border-emerald-200/80 bg-white p-3">
              <MamaBearIllustration className="w-full h-full rounded-2xl" />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        {/* Structured Age-Wise Weekly Home Learning Planner */}
        <section aria-label="Structured age-wise weekly home learning planner">
          <WeeklyLearningPlanner
            language={language}
            onLaunchGame={onLaunchGame}
            onOpenWorksheet={onOpenWorksheet}
          />
        </section>

        {/* Age-Wise Learning Guidance */}
        <section>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            {t.parentZone.ageGuidanceTitle}
          </h2>

          <div className="mt-5 inline-flex p-1.5 bg-amber-50 border border-amber-200 rounded-2xl gap-1.5">
            {t.parentZone.ageTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedAge(tab.id)}
                aria-pressed={selectedAge === tab.id}
                className={`px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap ${
                  selectedAge === tab.id
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-6 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8">
            <p className="text-xs font-semibold text-amber-800 mb-1">{activeAgeTab.label}</p>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
              {activeAgeTab.focusTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {activeAgeTab.skills.map((skill) => (
                <li key={skill} className="flex items-start gap-3 text-slate-700">
                  <CheckCircle2
                    className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-base leading-relaxed">{skill}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 pt-5 border-t border-slate-100 text-sm font-semibold text-slate-800">
              {activeAgeTab.homeTip}
            </p>
          </div>
        </section>

        {/* Learning Activity Suggestions + Printable Info */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-[#FFF9EC] rounded-3xl border border-amber-200/80 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-5">
              <BookOpen className="w-5 h-5 text-amber-700" aria-hidden="true" />
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                {t.parentZone.activitiesTitle}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {t.parentZone.activities.map((act) => (
                <div key={act.title} className="bg-white rounded-2xl border border-amber-100 p-5">
                  <h3 className="font-display text-base font-extrabold text-slate-900">
                    {act.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{act.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F0F9FF] rounded-3xl border border-sky-200/80 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <Printer className="w-5 h-5 text-sky-700" aria-hidden="true" />
                <h2 className="font-display text-2xl font-extrabold text-slate-900">
                  {t.parentZone.worksheetsInfoTitle}
                </h2>
              </div>
              <p className="text-base text-slate-700 leading-relaxed">
                {t.parentZone.worksheetsInfoBody}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenWorksheets}
              className="mt-6 w-full py-3 px-4 rounded-2xl bg-sky-700 hover:bg-sky-800 text-white font-bold text-sm transition-colors"
            >
              {t.sections.viewAllWorksheets}
            </button>
          </div>
        </section>

        {/* Screen-Time & Child Safety */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-5">
              <Clock className="w-5 h-5 text-violet-700" aria-hidden="true" />
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                {t.parentZone.screenTimeTitle}
              </h2>
            </div>
            <ul className="space-y-3 text-slate-700">
              {t.parentZone.screenTimePoints.map((pt) => (
                <li key={pt} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-violet-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm sm:text-base leading-relaxed">{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-5">
              <ShieldCheck className="w-5 h-5 text-emerald-700" aria-hidden="true" />
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                {t.parentZone.safetyTitle}
              </h2>
            </div>
            <ul className="space-y-3 text-slate-700">
              {t.parentZone.safetyPoints.map((pt) => (
                <li key={pt} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm sm:text-base leading-relaxed">{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Business Model Preparation: Free Today & Future Premium (Informational Only) */}
        <section className="pt-4">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {t.parentZone.plansTitle}
            </h2>
            <p className="mt-2 text-base text-slate-600">{t.parentZone.plansSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl border-2 border-emerald-200 p-6 sm:p-8">
              <p className="text-xs font-bold text-emerald-800 mb-1">
                {t.parentZone.freePlanBadge}
              </p>
              <h3 className="font-display text-2xl font-extrabold text-slate-900">
                {t.parentZone.freePlanTitle}
              </h3>
              <ul className="mt-5 space-y-3">
                {t.parentZone.freePlanItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm sm:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#FFF9EC] rounded-3xl border-2 border-amber-300 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-900 mb-1">
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'अब सभी के लिए निःशुल्क उपलब्ध'
                      : language === 'as'
                      ? 'এতিয়া সকলোৰে বাবে বিনামূলীয়াকৈ উপলব্ধ'
                      : language === 'bn'
                      ? 'এখন প্রতিটি পরিবারের জন্য সম্পূর্ণ বিনামূল্যে'
                      : 'Now Live & Free For Every Family'}
                  </span>
                </p>
                <h3 className="font-display text-2xl font-extrabold text-slate-900">
                  {language === 'hi'
                    ? 'विस्तारित होम लर्निंग पैक'
                    : language === 'as'
                    ? 'সম্পূৰ্ণ ঘৰুৱা শিক্ষণ পেকেজ'
                    : language === 'bn'
                    ? 'বিস্তৃত হোম লার্নিং প্যাক'
                    : 'Expanded Home Learning Suite'}
                </h3>
                <ul className="mt-5 space-y-3">
                  {t.parentZone.premiumPlanItems.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-slate-700">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-sm sm:text-base font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-amber-200/70 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={onOpenWorksheets}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
                >
                  {language === 'hi'
                    ? `${worksheetsCount} वर्कशीट और बंडल खोलें`
                    : language === 'as'
                    ? `${worksheetsCount} খন ৱৰ্কশ্বীট আৰু বাণ্ডিল খোলক`
                    : language === 'bn'
                    ? `${worksheetsCount}টি ওয়ার্কশিট ও বান্ডেল খুলুন`
                    : `Open ${worksheetsCount} Worksheets & Bundles`}
                </button>
                <button
                  type="button"
                  onClick={onOpenGames}
                  className="px-4 py-2 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-xs font-bold transition-colors"
                >
                  {language === 'hi'
                    ? `${playableGamesCount} खेल और ${interactiveActivitiesCount} गतिविधियाँ खोलें`
                    : language === 'as'
                    ? `${playableGamesCount}টা খেল আৰু ${interactiveActivitiesCount}টা কাৰ্যকলাপ খোলক`
                    : language === 'bn'
                    ? `${playableGamesCount}টি খেলা ও ${interactiveActivitiesCount}টি অ্যাক্টিভিটি খুলুন`
                    : `Play ${playableGamesCount} Games & ${interactiveActivitiesCount} Activities`}
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
