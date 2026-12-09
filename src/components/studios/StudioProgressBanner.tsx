import React, { useState } from 'react';
import { Award, Download, Flame, Printer, Star, X } from 'lucide-react';
import { Language, tText } from '../../types/learning';
import {
  AGE_PROGRESSION_PLANS,
  buildAchievementCertificateHtml,
  getDistinctFineMotorCount,
  getTotalPracticedLetters,
  getUnlockedStudioBadges,
  STUDIO_BADGES,
  StudioAgeGroup,
  StudioProgress,
} from '../../utils/studioProgress';

interface StudioProgressBannerProps {
  language: Language;
  progress: StudioProgress;
  onChangeAgeGroup: (age: StudioAgeGroup) => void;
}

export function StudioProgressBanner({
  language,
  progress,
  onChangeAgeGroup,
}: StudioProgressBannerProps) {
  const [certOpen, setCertOpen] = useState(false);
  const unlockedIds = getUnlockedStudioBadges(progress);
  const totalLetters = getTotalPracticedLetters(progress);
  const motorCount = getDistinctFineMotorCount(progress);

  const handleDownloadCertificate = () => {
    const html = buildAchievementCertificateHtml(progress, language);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `littlesteps-achievement-certificate-${language}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="no-print bg-white rounded-3xl border border-amber-200/80 p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-bold text-slate-700">
          <span className="inline-flex items-center gap-1.5 text-amber-800 tabular-nums">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" aria-hidden="true" />
            {progress.stars}{' '}
            {language === 'hi' ? 'सितारे' : language === 'as' ? 'তৰা' : language === 'bn' ? 'তারা' : 'Stars'}
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="inline-flex items-center gap-1.5 text-orange-700 tabular-nums">
            <Flame className="w-4 h-4 text-orange-500" aria-hidden="true" />
            {progress.streakDays}{' '}
            {language === 'hi'
              ? 'दिन क्रम'
              : language === 'as'
              ? 'দিনৰ ধাৰা'
              : language === 'bn'
              ? 'দিনের ধারা'
              : 'Day Streak'}
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="inline-flex items-center gap-1.5 text-emerald-800 tabular-nums">
            <Award className="w-4 h-4 text-emerald-600" aria-hidden="true" />
            {unlockedIds.length}/{STUDIO_BADGES.length}{' '}
            {language === 'hi' ? 'बैज' : language === 'as' ? 'বেজ' : language === 'bn' ? 'ব্যাজ' : 'Badges'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            role="group"
            aria-label={
              language === 'hi'
                ? 'आयु वर्ग चुनें'
                : language === 'as'
                ? 'বয়স গোট বাছক'
                : language === 'bn'
                ? 'বয়স অনুযায়ী বাছাই'
                : 'Select Age Group'
            }
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-amber-50 border border-amber-200"
          >
            {AGE_PROGRESSION_PLANS.map((plan) => (
              <button
                key={plan.age}
                type="button"
                onClick={() => onChangeAgeGroup(plan.age)}
                aria-pressed={progress.selectedAgeGroup === plan.age}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors whitespace-nowrap ${
                  progress.selectedAgeGroup === plan.age
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-white'
                }`}
              >
                {tText(plan.label, language)}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setCertOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold transition-colors whitespace-nowrap"
          >
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? 'प्रमाण-पत्र'
                : language === 'as'
                ? 'প্ৰশংসা পত্ৰ'
                : language === 'bn'
                ? 'প্রশংসাপত্র'
                : 'Certificate'}
            </span>
          </button>
        </div>
      </div>

      {/* Printable Achievement Certificate Modal */}
      {certOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Achievement Certificate"
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-xl border border-amber-200 relative">
            <button
              type="button"
              onClick={() => setCertOpen(false)}
              aria-label="Close certificate preview"
              className="no-print absolute top-4 right-4 w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="print-only-sheet rounded-2xl border-4 border-double border-amber-400 bg-[#FFFDF8] p-6 sm:p-8 text-center">
              <p className="text-xs font-extrabold tracking-widest uppercase text-amber-700">
                🌟 LittleSteps Early Learning Studio 🌟
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                {language === 'hi'
                  ? 'प्रशंसा प्रमाण-पत्र'
                  : language === 'as'
                  ? 'প্ৰশংসা পত্ৰ'
                  : language === 'bn'
                  ? 'প্রশংসাপত্র'
                  : 'Achievement Certificate'}
              </h2>
              <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
                {language === 'hi'
                  ? 'खुशी से सीखने, सुंदर लिखावट और रचनात्मक अभ्यास के लिए!'
                  : language === 'as'
                  ? 'আনন্দেৰে শিকা, ধুনীয়া হাতৰ আখৰ আৰু সৃজনশীল অনুশীলনৰ বাবে!'
                  : language === 'bn'
                  ? 'আনন্দের সাথে শেখা, সুন্দর হাতের লেখা ও সৃজনশীল অনুশীলনের জন্য!'
                  : 'Presented for joyful curiosity, steady writing practice, and creative play!'}
              </p>

              <div className="mt-5 mb-6 max-w-xs mx-auto">
                <p className="text-xs font-bold text-slate-500">
                  {language === 'hi'
                    ? 'नाम (अभिभावक हाथ से लिखें):'
                    : language === 'as'
                    ? 'নাম (অভিভাৱকে হাতেৰে লিখক):'
                    : language === 'bn'
                    ? 'নাম (অভিভাবক হাতে লিখে দেবেন):'
                    : 'Awarded with pride to (hand-write name):'}
                </p>
                <div className="mt-5 border-b-2 border-dashed border-slate-400" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="rounded-xl bg-white border border-amber-200 p-3">
                  <p className="font-display text-xl font-extrabold text-slate-900 tabular-nums">
                    ⭐ {progress.stars}
                  </p>
                  <p className="text-[11px] font-semibold text-slate-500">
                    {language === 'bn' ? 'তারা' : language === 'hi' ? 'सितारे' : language === 'as' ? 'তৰা' : 'Stars'}
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-sky-200 p-3">
                  <p className="font-display text-xl font-extrabold text-slate-900 tabular-nums">
                    ✍️ {totalLetters}
                  </p>
                  <p className="text-[11px] font-semibold text-slate-500">
                    {language === 'bn' ? 'অক্ষর' : language === 'hi' ? 'अक्षर' : language === 'as' ? 'আখৰ' : 'Letters'}
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-rose-200 p-3">
                  <p className="font-display text-xl font-extrabold text-slate-900 tabular-nums">
                    ✋ {motorCount}/10
                  </p>
                  <p className="text-[11px] font-semibold text-slate-500">
                    {language === 'bn' ? 'হাতের দক্ষতা' : language === 'hi' ? 'फाइन मोटर' : language === 'as' ? 'হাতৰ দক্ষতা' : 'Fine Motor'}
                  </p>
                </div>
                <div className="rounded-xl bg-white border border-emerald-200 p-3">
                  <p className="font-display text-xl font-extrabold text-slate-900 tabular-nums">
                    🏅 {unlockedIds.length}/{STUDIO_BADGES.length}
                  </p>
                  <p className="text-[11px] font-semibold text-slate-500">
                    {language === 'bn' ? 'ব্যাজ' : language === 'hi' ? 'बैज' : language === 'as' ? 'বেজ' : 'Badges'}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {STUDIO_BADGES.map((b) => {
                  const earned = unlockedIds.includes(b.id);
                  return (
                    <span
                      key={b.id}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border ${
                        earned
                          ? `${b.pastelBg} ${b.borderClass} text-slate-900`
                          : 'bg-slate-50 border-slate-200 text-slate-400'
                      }`}
                    >
                      <span aria-hidden="true">{b.emoji}</span>
                      <span>{tText(b.title, language)}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="no-print mt-5 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleDownloadCertificate}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-sm font-bold"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? 'डाउनलोड (.html)'
                    : language === 'as'
                    ? 'ডাউনলোড (.html)'
                    : language === 'bn'
                    ? 'ডাউনলোড (.html)'
                    : 'Download (.html)'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? 'प्रिंट करें'
                    : language === 'as'
                    ? 'প্ৰিন্ট কৰক'
                    : language === 'bn'
                    ? 'প্রিন্ট করো'
                    : 'Print Certificate'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
