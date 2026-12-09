import React from 'react';
import {
  ArrowLeft,
  Download,
  FileText,
  Gamepad2,
  Printer,
  Scissors,
  Sparkles,
} from 'lucide-react';
import { GameId, Language, tText, WorksheetId } from '../types/learning';
import {
  buildDownloadableBundleHtml,
  SEASONAL_BUNDLES,
  type SeasonalBundle,
} from '../data/seasonalBundles';
import { getActivityById } from '../data/activitiesCatalog';
import { getWorksheetById } from '../data/worksheetsCatalog';

interface SeasonalBundlesSectionProps {
  language: Language;
  activeBundle: SeasonalBundle | null;
  onSelectBundle: (bundle: SeasonalBundle | null) => void;
  onSelectWorksheet: (id: WorksheetId) => void;
  onLaunchGame?: (id: GameId) => void;
}

export function triggerHtmlDownload(filename: string, html: string) {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function SeasonalBundlePreview({
  bundle,
  language,
  onBack,
  onSelectWorksheet,
  onLaunchGame,
}: {
  bundle: SeasonalBundle;
  language: Language;
  onBack: () => void;
  onSelectWorksheet: (id: WorksheetId) => void;
  onLaunchGame?: (id: GameId) => void;
}) {
  const handleDownload = () => {
    const html = buildDownloadableBundleHtml(bundle, language);
    triggerHtmlDownload(`littlesteps-${bundle.id}-bundle.html`, html);
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:bg-amber-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>
            {language === 'hi'
              ? 'सभी वर्कशीट और बंडल देखें'
              : language === 'as'
              ? 'সকলো পাত আৰু বাণ্ডিল চাওক'
              : language === 'bn'
              ? 'সব ওয়ার্কশিট ও বান্ডিল দেখো'
              : 'Back to Worksheets & Bundles'}
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-amber-300 hover:bg-amber-50 text-amber-950 font-bold text-sm transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? 'ऑफ़लाइन पैक डाउनलोड (.html)'
                : language === 'as'
                ? 'অফলাইন পেক ডাউনলোড (.html)'
                : language === 'bn'
                ? 'অফলাইন প্যাক ডাউনলোড (.html)'
                : 'Download Offline Pack (.html)'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-sm shadow-sm transition-colors"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? 'A4 बंडल प्रिंट करें'
                : language === 'as'
                ? 'A4 বাণ্ডিল প্ৰিন্ট কৰক'
                : language === 'bn'
                ? 'A4 বান্ডিল প্রিন্ট করো'
                : 'Print A4 Bundle'}
            </span>
          </button>
        </div>
      </div>

      {/* Printable A4 Bundle Sheet */}
      <article className="print-sheet bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-8">
        {/* Bundle Header */}
        <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b-2 border-slate-200">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-1">
              LittleSteps Learning · {tText(bundle.seasonTag, language)} · {tText(bundle.ageRange, language)}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {bundle.emoji} {tText(bundle.title, language)}
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 max-w-2xl">
              {tText(bundle.subtitle, language)}
            </p>
          </div>
          <div className="text-xs font-semibold text-slate-700 space-y-2 shrink-0 min-w-[200px]">
            <div className="flex items-center gap-2">
              <span>Name:</span>
              <span className="flex-1 border-b border-slate-400 h-4" />
            </div>
            <div className="flex items-center gap-2">
              <span>Date:</span>
              <span className="flex-1 border-b border-slate-400 h-4" />
            </div>
          </div>
        </header>

        {/* Part 1: Trilingual Vocabulary Cards */}
        <div>
          <h2 className="font-display text-lg font-extrabold text-slate-900 mb-3">
            {language === 'hi'
              ? 'भाग 1: चार भाषाओं के शब्द कार्ड (पढ़ें और लिखें)'
              : language === 'as'
              ? 'অংশ ১: চাৰি ভাষাৰ শব্দ কাৰ্ড (পঢ়ক আৰু লিখক)'
              : language === 'bn'
              ? 'অংশ ১: চার ভাষার ছবির শব্দ কার্ড (পড়ো ও লেখো)'
              : 'Part 1: Picture Word Cards (Read & Copy)'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {bundle.words.map((card) => (
              <div
                key={card.en}
                className={`rounded-2xl border ${bundle.borderClass} ${bundle.pastelBg} p-4`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl" aria-hidden="true">
                    {card.emoji}
                  </span>
                  <div className="text-sm leading-snug">
                    <p className="font-extrabold text-slate-900">{card.en}</p>
                    <p className="font-semibold text-slate-700">{card.hi}</p>
                    <p className="font-semibold text-slate-700">{card.as}</p>
                    {card.bn && <p className="font-semibold text-slate-700">{card.bn}</p>}
                  </div>
                </div>
                <div className="border-b border-dashed border-slate-400 h-5 bg-white/60 rounded-sm" />
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Paper Challenges */}
        <div>
          <h2 className="font-display text-lg font-extrabold text-slate-900 mb-3">
            {language === 'hi'
              ? 'भाग 2: पेपर गतिविधियाँ और पहेलियाँ'
              : language === 'as'
              ? 'অংশ ২: কাগজৰ কাৰ্যকলাপ আৰু সাঁথৰ'
              : language === 'bn'
              ? 'অংশ ২: প্রিন্ট করার কাগজের অ্যাক্টিভিটি'
              : 'Part 2: Printable Paper Challenges'}
          </h2>
          <div className="space-y-4">
            {bundle.miniChallenges.map((ch, idx) => (
              <div key={ch.en} className="rounded-2xl border border-slate-300 p-4">
                <p className="font-display text-base font-extrabold text-slate-900">
                  {idx + 1}. {tText(ch, language)}
                </p>
                <div className="mt-3 space-y-2.5">
                  <div className="border-b border-dashed border-slate-400 h-6" />
                  <div className="border-b border-dashed border-slate-400 h-6" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 3: Offline Family Craft */}
        <div className="rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/50 p-5">
          <p className="font-display text-base font-extrabold text-slate-900 flex items-center gap-2 mb-1.5">
            <Scissors className="w-4 h-4 text-amber-800" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? 'भाग 3: घर पर ऑफ़लाइन क्राफ्ट'
                : language === 'as'
                ? 'অংশ ৩: ঘৰুৱা অফলাইন ক্ৰাফ্ট'
                : language === 'bn'
                ? 'অংশ ৩: ঘরে বসে অফলাইন ক্রাফট'
                : 'Part 3: Offline Family Craft'}
            </span>
          </p>
          <p className="text-sm text-slate-700 leading-relaxed">{tText(bundle.offlineCraft, language)}</p>
        </div>

        {/* Interactive Links (hidden when printing) */}
        <div className="no-print pt-4 border-t border-slate-200">
          <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
            {language === 'hi'
              ? 'इस बंडल के साथ जुड़े खेल और वर्कशीट'
              : language === 'as'
              ? 'এই বাণ্ডিলৰ লগত জড়িত খেল আৰু পাত'
              : language === 'bn'
              ? 'এই বান্ডিলের সাথে যুক্ত খেলা ও ওয়ার্কশিট'
              : 'Companion Games & Printable Worksheets in This Bundle'}
          </p>
          <div className="flex flex-wrap gap-2.5">
            {bundle.linkedWorksheets.map((wId) => {
              const sheet = getWorksheetById(wId);
              return (
                <button
                  key={wId}
                  type="button"
                  onClick={() => onSelectWorksheet(wId)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 hover:bg-amber-100 text-xs font-bold text-amber-950 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {sheet.emoji} {tText(sheet.title, language)}
                  </span>
                </button>
              );
            })}
            {onLaunchGame &&
              bundle.linkedGames.map((gId) => {
                const game = getActivityById(gId);
                return (
                  <button
                    key={gId}
                    type="button"
                    onClick={() => onLaunchGame(gId)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-50 border border-violet-200 hover:bg-violet-100 text-xs font-bold text-violet-950 transition-colors"
                  >
                    <Gamepad2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {game.emoji} {tText(game.title, language)}
                    </span>
                  </button>
                );
              })}
          </div>
        </div>
      </article>
    </section>
  );
}

export function SeasonalBundlesSection({
  language,
  onSelectBundle,
}: Omit<SeasonalBundlesSectionProps, 'activeBundle' | 'onSelectWorksheet' | 'onLaunchGame'>) {
  return (
    <div className="mt-14 rounded-3xl bg-[#FFF9EC] border border-amber-200 p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-1">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? 'निःशुल्क डाउनलोड और प्रिंट बंडल'
                : language === 'as'
                ? 'বিনামূলীয়া ডাউনলোড আৰু প্ৰিন্ট বাণ্ডিল'
                : language === 'bn'
                ? 'বিনামূল্যে ডাউনলোড ও প্রিন্ট প্যাক'
                : 'Free Downloadable & Printable Packs'}
            </span>
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
            {language === 'hi'
              ? 'मौसमी थीम गतिविधि बंडल'
              : language === 'as'
              ? 'ঋতুভিত্তিক থিম কাৰ্যকলাপ বাণ্ডিল'
              : language === 'bn'
              ? 'ঋতুভিত্তিক থিম অ্যাক্টিভিটি বান্ডিল'
              : 'Themed Seasonal Activity Bundles'}
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600 max-w-2xl">
            {language === 'hi'
              ? 'त्योहारों और छुट्टियों के लिए 4 तैयार ऑफ़लाइन पैक — शब्द कार्ड, पेपर पहेलियाँ और पारिवारिक क्राफ्ट सहित।'
              : language === 'as'
              ? 'উৎসৱ আৰু বন্ধৰ বাবে ৪টা সাজু অফলাইন পেক — শব্দ কাৰ্ড, কাগজৰ সাঁথৰ আৰু ঘৰুৱা ক্ৰাফ্ট সহ।'
              : language === 'bn'
              ? 'উৎসব ও ছুটির জন্য ৪টি প্রস্তুত অফলাইন প্যাক — শব্দ কার্ড, কাগজের ধাঁধা, পারিবারিক ক্রাফট এবং তাৎক্ষণিক .html ডাউনলোডসহ।'
              : 'Four ready-to-print holiday and seasonal packs with word cards, paper challenges, offline crafts, and instant .html downloads.'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SEASONAL_BUNDLES.map((bundle) => (
          <article
            key={bundle.id}
            className="bg-white rounded-3xl border border-amber-200/90 p-5 sm:p-6 flex flex-col justify-between shadow-xs hover:border-amber-400 transition-colors"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div
                  className={`w-13 h-13 rounded-2xl ${bundle.pastelBg} border ${bundle.borderClass} flex items-center justify-center text-3xl shrink-0`}
                  aria-hidden="true"
                >
                  {bundle.emoji}
                </div>
                <span className="text-xs font-extrabold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                  {tText(bundle.seasonTag, language)} · {tText(bundle.ageRange, language)}
                </span>
              </div>

              <h3 className="font-display text-xl font-extrabold text-slate-900">
                {tText(bundle.title, language)}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                {tText(bundle.subtitle, language)}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-bold text-slate-700">
                <span className="px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200">
                  {language === 'bn'
                    ? `${bundle.words.length}টি শব্দ কার্ড (EN·HI·AS·BN)`
                    : `${bundle.words.length} Word Cards (EN·HI·AS·BN)`}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-sky-50 border border-sky-200">
                  {language === 'bn'
                    ? `${bundle.miniChallenges.length}টি কাগজের চ্যালেঞ্জ`
                    : `${bundle.miniChallenges.length} Paper Challenges`}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200">
                  {language === 'bn' ? '১টি পারিবারিক ক্রাফট' : '1 Family Craft'}
                </span>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => onSelectBundle(bundle)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-sm transition-colors"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? 'खोलें और प्रिंट करें'
                    : language === 'as'
                    ? 'খোলক আৰু প্ৰিন্ট কৰক'
                    : language === 'bn'
                    ? 'খোলো ও প্রিন্ট করো'
                    : 'Open & Print Pack'}
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  triggerHtmlDownload(
                    `littlesteps-${bundle.id}-bundle.html`,
                    buildDownloadableBundleHtml(bundle, language)
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition-colors"
                title="Download offline printable pack"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>.html</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
