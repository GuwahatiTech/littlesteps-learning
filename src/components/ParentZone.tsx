import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileDown,
  Mail,
  Phone,
  Printer,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { GameId, Language, LocalizedText, ScoreMap, tText, ViewId, WorksheetId } from '../types/learning';
import { TRANSLATIONS } from '../i18n/translations';
import { CONTACT_LABELS, OFFICIAL_CONTACT } from '../data/contactInfo';
import { ACTIVITIES_CATALOG } from '../data/activitiesCatalog';
import { WORKSHEETS_CATALOG } from '../data/worksheetsCatalog';
import { MamaBearIllustration } from './StorybookIllustrations';
import { WeeklyLearningPlanner } from './WeeklyLearningPlanner';
import {
  AGE_PROGRESSION_PLANS,
  buildAchievementCertificateHtml,
  buildParentProgressReportHtml,
  DEFAULT_STUDIO_PROGRESS,
  getDistinctFineMotorCount,
  getTotalPracticedLetters,
  getUnlockedStudioBadges,
  STUDIO_BADGES,
  StudioAgeGroup,
  StudioProgress,
} from '../utils/studioProgress';

interface ParentZoneProps {
  language: Language;
  studioProgress?: StudioProgress;
  scores?: ScoreMap;
  onOpenWorksheets: () => void;
  onOpenGames: () => void;
  onLaunchGame?: (id: GameId) => void;
  onOpenWorksheet?: (id: WorksheetId) => void;
  onNavigate?: (view: ViewId) => void;
  onChangeStudioAge?: (age: StudioAgeGroup) => void;
}

const STUDIO_PARENT_GUIDE_TOPICS: {
  emoji: string;
  title: LocalizedText;
  body: LocalizedText;
}[] = [
  {
    emoji: '✋',
    title: {
      en: '1. Supporting Fine Motor Readiness',
      hi: '1. फाइन मोटर तैयारी में सहायता',
      as: '১. সূক্ষ্ম হাতৰ দক্ষতা গঢ়ি তোলা',
      bn: '১. ফাইন মোটর প্রস্তুতিতে সহায়তা',
    },
    body: {
      en: 'Before small letters feel comfortable, children build finger strength through bead threading, shape sorting, play dough moulding, and gentle line tracing. Encourage relaxed fingers and praise steady effort rather than speed.',
      hi: 'छोटे अक्षर लिखने से पहले मोती पिरोना, आकृति छाँटना, प्ले-डो और सीधी-घुमावदार ट्रेसिंग से उँगलियाँ मज़बूत होती हैं। गति की बजाय शांत और सधे हुए प्रयास की प्रशंसा करें।',
      as: 'সৰু আখৰ লিখাৰ আগতে মণি গাঁথা, আকৃতি সজোৱা, প্লে-ড’ আৰু ৰেখা ট্ৰেচিঙে আঙুলি শক্তিশালী কৰে। খৰধৰ নকৰি ধীৰ আৰু মনোযোগী চেষ্টাক উৎসাহ দিয়ক।',
      bn: 'ছোট অক্ষর লেখার আগে পুঁতি গাঁথা, আকৃতি সাজানো, প্লে-ডো ও দাগ ট্রেসিং আঙুলকে মজবুত করে। দ্রুততার চেয়ে শান্ত ও মন দিয়ে চেষ্টাকে উৎসাহ দিন।',
    },
  },
  {
    emoji: '✍️',
    title: {
      en: '2. Age-Wise Handwriting Progression (4–8)',
      hi: '2. आयु के अनुसार लेखन विकास (4–8 वर्ष)',
      as: '২. বয়স অনুযায়ী হস্তাক্ষৰ বিকাশ (৪–৮ বছৰ)',
      bn: '২. বয়স অনুযায়ী হাতের লেখার ধাপ (৪–৮ বছর)',
    },
    body: {
      en: 'Start ages 4–5 with straight/curved lines and Capital A–Z. At 5–6 add lowercase a–z and regional vowels. Ages 6–7 enjoy full consonants, matras/karcihna and Copy mode on 4-line paper; ages 7–8 flourish with Free Writing and short sentences.',
      hi: '4–5 वर्ष में रेखाएँ और बड़े A–Z से शुरू करें। 5–6 में छोटे a–z और स्वर जोड़ें। 6–7 वर्ष में व्यंजन, मात्राएँ और 4-लाइन कॉपी अभ्यास कराएँ; 7–8 में स्वतंत्र लेखन और शब्द-वाक्य।',
      as: '৪–৫ বছৰত ৰেখা আৰু বৰফলা A–Z-ৰে আৰম্ভ কৰক। ৫–৬ বছৰত সৰু a–z আৰু স্বৰবৰ্ণ শিকাওক। ৬–৭ বছৰত ব্যঞ্জনবৰ্ণ, স্বৰচিহ্ন আৰু চাৰি-ৰেখাৰ অনুশীলন; ৭–৮ বছৰত মুক্ত লিখন।',
      bn: '৪–৫ বছরে দাগ টানা ও বড় হাতের A–Z দিয়ে শুরু করুন। ৫–৬ বছরে ছোট a–z ও স্বরবর্ণ যোগ করুন। ৬–৭ বছরে ব্যঞ্জনবর্ণ, কারচিহ্ন ও ৪-লাইনে লেখা; ৭–৮ বছরে স্বাধীন লেখা।',
    },
  },
  {
    emoji: '⏱️',
    title: {
      en: '3. Recommended Daily Learning Duration',
      hi: '3. अनुशंसित दैनिक अभ्यास समय',
      as: '৩. দৈনিক উপযুক্ত অনুশীলন সময়',
      bn: '৩. প্রতিদিন শেখার আদর্শ সময়',
    },
    body: {
      en: 'Short, happy daily sessions work best: 15–20 minutes for ages 4–5, 20 minutes for ages 5–6, and 25–30 minutes for ages 6–8 — broken into one fine-motor or writing activity, one rhyme, and a few minutes on paper.',
      hi: 'छोटे और खुशहाल सत्र सबसे अच्छे होते हैं: 4–5 वर्ष के लिए 15–20 मिनट, 5–6 के लिए 20 मिनट और 6–8 वर्ष के लिए 25–30 मिनट — जिसमें लेखन, कविता और कागज़ अभ्यास शामिल हो।',
      as: 'চুটি আৰু আনন্দময় অভ্যাস সৰ্বশ্ৰেষ্ঠ: ৪–৫ বছৰৰ বাবে ১৫–২০ মিনিট, ৫–৬ৰ বাবে ২০ মিনিট আৰু ৬–৮ বছৰৰ বাবে ২৫–৩০ মিনিট।',
      bn: 'ছোট ও আনন্দময় সেশন সবচেয়ে ভালো: ৪–৫ বছরে ১৫–২০ মিনিট, ৫–৬ বছরে ২০ মিনিট এবং ৬–৮ বছরে ২৫–৩০ মিনিট — লেখা, ছড়া ও কাগজে অনুশীলন মিলিয়ে।',
    },
  },
  {
    emoji: '🎵',
    title: {
      en: '4. Practising Rhymes & Poems Together',
      hi: '4. साथ-साथ कविताएँ और गीत गाना',
      as: '৪. একেলগে কবিতা আৰু গীত গোৱা',
      bn: '৪. একসাথে ছড়া ও কবিতা চর্চা',
    },
    body: {
      en: 'Use Slow Pace and word-highlighting in Rhymes Corner so your child connects spoken rhythm with printed words. Clap along in English, Hindi, Assamese and Bengali to strengthen pronunciation, memory and listening confidence.',
      hi: 'कविता कोने में धीमी गति और शब्द हाइलाइट का उपयोग करें ताकि बच्चा लय के साथ पढ़े। चारों भाषाओं में ताली बजाकर गाने से उच्चारण और स्मरण शक्ति बढ़ती है।',
      as: 'কবিতা কোণত লাহে গতি আৰু শব্দ হাইলাইট ব্যৱহাৰ কৰি একেলগে গাওক। চাৰিওটা ভাষাত তাল মিলাই গোৱাৰ ফলত উচ্চাৰণ আৰু স্মৃতিশক্তি বাঢ়ে।',
      bn: 'ছড়ার কোণে ধীর গতি ও শব্দ হাইলাইট চালু করে একসাথে পড়ুন। চার ভাষায় তালি দিয়ে গাইলে উচ্চারণ, ছন্দবোধ ও স্মৃতিশক্তি মজবুত হয়।',
    },
  },
  {
    emoji: '🖨️',
    title: {
      en: '5. Pairing Screen Play with Printable Worksheets',
      hi: '5. प्रिंटेबल वर्कशीट के साथ अभ्यास जोड़ना',
      as: '৫. প্ৰিণ্টেবল ৱৰ্কশ্বীটৰ সৈতে অনুশীলন',
      bn: '৫. প্রিন্টেবল ওয়ার্কশিটের সাথে হাতে-কলমে চর্চা',
    },
    body: {
      en: 'After tracing a letter or shape in Handwriting Studio, print the matching A4 worksheet from our 32-sheet library. Moving from finger/stylus tracing to a real chunky pencil on paper cements muscle memory.',
      hi: 'हैंडराइटिंग स्टूडियो में अक्षर ट्रेस करने के बाद हमारी 32 वर्कशीट लाइब्रेरी से मिलती-जुलती A4 शीट प्रिंट करें। असली पेंसिल से कागज़ पर लिखने से अभ्यास पक्का होता है।',
      as: 'হস্তাক্ষৰ ষ্টুডিঅ’ত ট্ৰেচিং কৰাৰ পাছত আমাৰ ৩২খন ৱৰ্কশ্বীটৰ পৰা মিল থকা A4 শ্বীট প্ৰিণ্ট কৰি কাগজত পেঞ্চিলেৰে লিখিবলৈ দিয়ক।',
      bn: 'হাতের লেখার স্টুডিওতে ট্রেস করার পর আমাদের ৩২টি ওয়ার্কশিট থেকে মিলিয়ে A4 পাতা প্রিন্ট করে পেন্সিল দিয়ে লেখান।',
    },
  },
  {
    emoji: '🧑‍🏫',
    title: {
      en: '6. Using My Blackboard Effectively at Home',
      hi: '6. घर पर मेरा ब्लैकबोर्ड का सही उपयोग',
      as: '৬. ঘৰত মোৰ ব্লেকবৰ্ডৰ ফলপ্ৰসূ ব্যৱহাৰ',
      bn: '৬. বাসায় আমার ব্ল্যাকবোর্ডের সঠিক ব্যবহার',
    },
    body: {
      en: 'Play "Little Teacher": switch on Dotted Letter Guides or Ruled Guides, let your child teach you a letter or number with yellow chalk, then switch to Freehand Drawing for a relaxing creative wind-down and save locally as PNG.',
      hi: '“नन्हे शिक्षक” खेलें: बिंदु अक्षर या रेखा गाइड चालू करें, बच्चे को पीली चॉक से आपको कोई अक्षर सिखाने दें, फिर मुक्त चित्रकला से आराम करें और चित्र अपने डिवाइस में सहेजें।',
      as: '“কণমানি শিক্ষক” খেলক: বিন্দু আখৰ বা ৰেখা গাইড অন কৰি শিশুক হালধীয়া চকেৰে আপোনাক আখৰ শিকাবলৈ দিয়ক, তাৰ পাছত মুক্ত অংকন কৰি ছবি সংৰক্ষণ কৰক।',
      bn: '“ছোট্ট শিক্ষক” খেলুন: ডটেড অক্ষর বা রোল-টানা গাইড চালু করে সন্তানকে হলুদ চক দিয়ে আপনাকে একটি অক্ষর শেখাতে বলুন, এরপর ফ্রিহ্যান্ড এঁকে PNG সেভ করুন।',
    },
  },
];

export function ParentZone({
  language,
  studioProgress = DEFAULT_STUDIO_PROGRESS,
  scores = {},
  onOpenWorksheets,
  onOpenGames,
  onLaunchGame,
  onOpenWorksheet,
  onNavigate,
  onChangeStudioAge,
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

  const activeStudioAgePlan =
    AGE_PROGRESSION_PLANS.find((p) => p.age === studioProgress.selectedAgeGroup) ??
    AGE_PROGRESSION_PLANS[0];
  const unlockedStudioBadges = getUnlockedStudioBadges(studioProgress);
  const totalPractisedLetters = getTotalPracticedLetters(studioProgress);
  const distinctMotorCount = getDistinctFineMotorCount(studioProgress);

  const downloadHtmlDocument = (html: string, filename: string) => {
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleDownloadProgressReport = () => {
    const html = buildParentProgressReportHtml(studioProgress, scores, language);
    downloadHtmlDocument(html, `littlesteps-progress-report-${new Date().toISOString().slice(0, 10)}.html`);
  };

  const handleDownloadCertificate = () => {
    const html = buildAchievementCertificateHtml(studioProgress, language);
    downloadHtmlDocument(html, `littlesteps-achievement-certificate-${new Date().toISOString().slice(0, 10)}.html`);
  };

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
        {/* Early Learning Studio Guide for Parents + Local Progress Report */}
        <section
          aria-label="Early Learning Studio Guide for Parents"
          className="bg-white rounded-[2rem] border border-amber-200/80 p-6 sm:p-8 space-y-8 shadow-xs"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-1.5">
                {language === 'hi'
                  ? 'अर्ली लर्निंग स्टूडियो गाइड'
                  : language === 'as'
                  ? 'আৰম্ভণি শিক্ষণ ষ্টুডিঅ’ নিৰ্দেশিকা'
                  : language === 'bn'
                  ? 'আর্লি লার্নিং স্টুডিও গাইড'
                  : 'Early Learning Studio · Parent Guide'}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                {language === 'hi'
                  ? 'अभिभावकों के लिए अर्ली लर्निंग स्टूडियो मार्गदर्शन'
                  : language === 'as'
                  ? 'অভিভাৱকৰ বাবে আৰম্ভণি শিক্ষণ ষ্টুডিঅ’ গাইড'
                  : language === 'bn'
                  ? 'অভিভাবকদের জন্য আর্লি লার্নিং স্টুডিও গাইড'
                  : 'Early Learning Studio Guide for Parents'}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-slate-600">
                {language === 'hi'
                  ? 'फाइन मोटर तैयारी, आयु के अनुसार हस्तलेखन, दैनिक समय, कविता अभ्यास, वर्कशीट और ब्लैकबोर्ड के लिए व्यावहारिक सुझाव।'
                  : language === 'as'
                  ? 'সূক্ষ্ম হাতৰ দক্ষতা, বয়স অনুযায়ী হস্তাক্ষৰ, দৈনিক সময়, কবিতা অনুশীলন, ৱৰ্কশ্বীট আৰু ব্লেকবৰ্ড ব্যৱহাৰৰ সহজ টিপছ।'
                  : language === 'bn'
                  ? 'ফাইন মোটর প্রস্তুতি, বয়স অনুযায়ী হাতের লেখা, দৈনিক সময়, ছড়া চর্চা, ওয়ার্কশিট ও ব্ল্যাকবোর্ড ব্যবহারের সহজ নির্দেশিকা।'
                  : 'Practical home guidance for fine motor readiness, handwriting progression, daily routines, singing rhymes, printable worksheets, and blackboard play.'}
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={handleDownloadProgressReport}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-colors"
              >
                <FileDown className="w-4 h-4" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? 'प्रगति रिपोर्ट डाउनलोड करें'
                    : language === 'as'
                    ? 'প্ৰগতি প্ৰতিবেদন ডাউনলোড কৰক'
                    : language === 'bn'
                    ? 'প্রগতি রিপোর্ট ডাউনলোড করুন'
                    : 'Printable Progress Report'}
                </span>
              </button>
              <button
                type="button"
                onClick={handleDownloadCertificate}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs sm:text-sm font-bold transition-colors"
              >
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>
                  {language === 'hi'
                    ? 'प्रशंसा प्रमाण-पत्र'
                    : language === 'as'
                    ? 'প্ৰশংসা পত্ৰ'
                    : language === 'bn'
                    ? 'প্রশংসাপত্র ডাউনলোড'
                    : 'Achievement Certificate'}
                </span>
              </button>
            </div>
          </div>

          {/* Local Studio Progress Summary (Stored strictly in browser localStorage) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="rounded-2xl bg-amber-50/90 border border-amber-200 p-4">
              <p className="text-2xl font-display font-extrabold text-slate-900 tabular-nums">
                ⭐ {studioProgress.stars}
              </p>
              <p className="text-xs font-bold text-slate-600 mt-0.5">
                {language === 'hi' ? 'स्टूडियो सितारे' : language === 'as' ? 'ষ্টুডিঅ’ তৰা' : language === 'bn' ? 'স্টুডিও তারা' : 'Studio Stars'}
              </p>
            </div>
            <div className="rounded-2xl bg-rose-50/90 border border-rose-200 p-4">
              <p className="text-2xl font-display font-extrabold text-slate-900 tabular-nums">
                ✋ {distinctMotorCount} / 10
              </p>
              <p className="text-xs font-bold text-slate-600 mt-0.5">
                {language === 'hi' ? 'फाइन मोटर कौशल' : language === 'as' ? 'ফাইন মটৰ দক্ষতা' : language === 'bn' ? 'ফাইন মোটর দক্ষতা' : 'Little Hands Skills'}
              </p>
            </div>
            <div className="rounded-2xl bg-sky-50/90 border border-sky-200 p-4">
              <p className="text-2xl font-display font-extrabold text-slate-900 tabular-nums">
                ✍️ {totalPractisedLetters}
              </p>
              <p className="text-xs font-bold text-slate-600 mt-0.5">
                {language === 'hi' ? 'अभ्यास किए गए अक्षर' : language === 'as' ? 'অনুশীলন কৰা আখৰ' : language === 'bn' ? 'অনুশীলিত অক্ষর' : 'Letters Practised'}
              </p>
            </div>
            <div className="rounded-2xl bg-violet-50/90 border border-violet-200 p-4">
              <p className="text-2xl font-display font-extrabold text-slate-900 tabular-nums">
                🏅 {unlockedStudioBadges.length} / {STUDIO_BADGES.length}
              </p>
              <p className="text-xs font-bold text-slate-600 mt-0.5">
                {language === 'hi' ? 'स्टूडियो बैज' : language === 'as' ? 'ষ্টুডিঅ’ বেজ' : language === 'bn' ? 'স্টুডিও ব্যাজ' : 'Studio Badges'}
              </p>
            </div>
          </div>

          {/* 4-Age-Group Studio Progression Selector (4-5, 5-6, 6-7, 7-8) */}
          <div className="rounded-3xl bg-[#FFFDF8] border border-amber-200/80 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900">
                {language === 'hi'
                  ? 'आयु-अनुसार स्टूडियो प्रगति योजना (4–8 वर्ष)'
                  : language === 'as'
                  ? 'বয়স অনুযায়ী ষ্টুডিঅ’ প্ৰগতি পৰিকল্পনা (৪–৮ বছৰ)'
                  : language === 'bn'
                  ? 'বয়স অনুযায়ী স্টুডিও শেখার পরিকল্পনা (৪–৮ বছর)'
                  : 'Age-Wise Studio Progression Plan (Ages 4–8)'}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {AGE_PROGRESSION_PLANS.map((plan) => (
                  <button
                    key={plan.age}
                    type="button"
                    onClick={() => onChangeStudioAge?.(plan.age)}
                    aria-pressed={studioProgress.selectedAgeGroup === plan.age}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                      studioProgress.selectedAgeGroup === plan.age
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-amber-200 hover:bg-amber-50'
                    }`}
                  >
                    {tText(plan.label, language)}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              <strong className="text-amber-900">
                {tText(activeStudioAgePlan.dailyMinutes, language)}:
              </strong>{' '}
              {tText(activeStudioAgePlan.summary, language)}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {activeStudioAgePlan.focusAreas.map((area, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{tText(area, language)}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              {activeStudioAgePlan.recommendedTargets.map((target, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onNavigate?.(target.studio)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-extrabold transition-colors"
                >
                  <span>{tText(target.label, language)}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          {/* 6 Parent Guide Topics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {STUDIO_PARENT_GUIDE_TOPICS.map((topic, idx) => (
              <article
                key={idx}
                className="rounded-2xl bg-[#FFFDF8] border border-slate-200/80 p-5 flex flex-col gap-2"
              >
                <div className="text-2xl leading-none" aria-hidden="true">
                  {topic.emoji}
                </div>
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  {tText(topic.title, language)}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {tText(topic.body, language)}
                </p>
              </article>
            ))}
          </div>
        </section>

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

        {/* Parent & Guardian Assistance Contact */}
        <section
          aria-label={tText(CONTACT_LABELS.parentHelpHeading, language)}
          className="bg-[#F3FBF7] rounded-3xl border border-emerald-200/80 p-6 sm:p-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                {tText(CONTACT_LABELS.parentHelpHeading, language)}
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {tText(CONTACT_LABELS.parentHelpDescription, language)}
              </p>
              <p className="flex items-start gap-2 text-xs text-emerald-900 font-medium pt-1">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />
                <span>{tText(CONTACT_LABELS.adultPrivacyNote, language)}</span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <a
                href={OFFICIAL_CONTACT.emailHref}
                className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-amber-200 hover:border-[#D94A2B] text-sm font-bold text-slate-900 hover:text-[#D94A2B] transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#D94A2B]" aria-hidden="true" />
                <span>{OFFICIAL_CONTACT.email}</span>
              </a>
              <a
                href={OFFICIAL_CONTACT.phoneHref}
                className="inline-flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-emerald-200 hover:border-emerald-600 text-sm font-bold text-slate-900 hover:text-emerald-800 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0 text-emerald-700" aria-hidden="true" />
                <span>{OFFICIAL_CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
