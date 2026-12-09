import React, { useEffect, useState } from 'react';
import { ArrowLeft, CheckSquare, Download, Printer } from 'lucide-react';
import {
  AgeBand,
  ExpandedWorksheetId,
  GameId,
  Language,
  tText,
  WorksheetFilterCategory,
  WorksheetId,
  WorksheetLevel,
} from '../types/learning';
import { TRANSLATIONS } from '../i18n/translations';
import {
  buildDownloadableWorksheetHtml,
  filterWorksheets,
  getWorksheetById,
  WORKSHEET_LEVEL_META,
  WORKSHEETS_CATALOG,
} from '../data/worksheetsCatalog';
import { type SeasonalBundle } from '../data/seasonalBundles';
import { ExpandedWorksheetBody } from './ExpandedWorksheetBodies';
import {
  isNewMultiLevelWorksheet,
  MultiLevelWorksheetBody,
  MultiLevelWorksheetExtras,
} from './MultiLevelWorksheetAdditions';
import {
  SeasonalBundlePreview,
  SeasonalBundlesSection,
  triggerHtmlDownload,
} from './SeasonalBundlesSection';
import {
  BrandLogoMark,
  CountableObjectIcon,
  GeometricShapeSvg,
} from './StorybookIllustrations';

interface WorksheetsLibraryProps {
  language: Language;
  activeWorksheet: WorksheetId | null;
  onSelectWorksheet: (id: WorksheetId | null) => void;
  onLaunchGame?: (id: GameId) => void;
}

function PrintableWorksheetBody({
  worksheetId,
  language,
  level,
}: {
  worksheetId: WorksheetId;
  language: Language;
  level: WorksheetLevel;
}) {
  if (worksheetId === 'number-tracing') {
    const rows = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {rows.map((num) => (
          <div
            key={num}
            className="border border-slate-300 rounded-xl p-3.5 flex items-center justify-between gap-4 bg-white"
          >
            <div className="flex items-center gap-4">
              <span className="font-display text-4xl font-extrabold text-slate-900 w-11 text-center tabular-nums">
                {num}
              </span>
              <span className="trace-letter text-4xl font-extrabold select-none tabular-nums">
                {num}
              </span>
              <span className="trace-letter text-4xl font-extrabold select-none tabular-nums">
                {num}
              </span>
            </div>
            <div className="flex-1 border-b-2 border-dashed border-slate-300 h-9 min-w-[60px]" />
          </div>
        ))}
      </div>
    );
  }

  if (worksheetId === 'alphabet-tracing') {
    const letters = [
      { big: 'A', small: 'a', word: 'Apple', emoji: '🍎' },
      { big: 'B', small: 'b', word: 'Ball', emoji: '⚽' },
      { big: 'C', small: 'c', word: 'Cat', emoji: '🐱' },
      { big: 'D', small: 'd', word: 'Duck', emoji: '🦆' },
      { big: 'E', small: 'e', word: 'Elephant', emoji: '🐘' },
      { big: 'F', small: 'f', word: 'Fish', emoji: '🐟' },
      { big: 'G', small: 'g', word: 'Grapes', emoji: '🍇' },
      { big: 'H', small: 'h', word: 'House', emoji: '🏠' },
    ];
    return (
      <div className="space-y-3">
        {letters.map((item) => (
          <div
            key={item.big}
            className="border border-slate-300 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-4 bg-white"
          >
            <div className="flex items-center gap-3 min-w-[140px]">
              <span className="text-2xl" aria-hidden="true">
                {item.emoji}
              </span>
              <span className="font-display text-3xl font-extrabold text-slate-900">
                {item.big} {item.small}
              </span>
              <span className="text-xs font-semibold text-slate-500">{item.word}</span>
            </div>
            <div className="flex items-center gap-6 flex-1 justify-around">
              <span className="trace-letter text-3xl font-extrabold">
                {item.big} {item.small}
              </span>
              <span className="trace-letter text-3xl font-extrabold">
                {item.big} {item.small}
              </span>
              <span className="w-24 border-b-2 border-dashed border-slate-300 inline-block h-7" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (worksheetId === 'counting-objects') {
    const rows: {
      type: 'apple' | 'star' | 'duck' | 'leaf' | 'butterfly' | 'sun';
      count: number;
    }[] = [
      { type: 'apple', count: 4 },
      { type: 'star', count: 6 },
      { type: 'duck', count: 3 },
      { type: 'leaf', count: 7 },
      { type: 'butterfly', count: 5 },
      { type: 'sun', count: 8 },
    ];
    return (
      <div className="space-y-4">
        {rows.map((row, idx) => (
          <div
            key={idx}
            className="border border-slate-300 rounded-xl p-4 flex items-center justify-between gap-4 bg-white"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              {Array.from({ length: row.count }).map((_, i) => (
                <CountableObjectIcon key={i} type={row.type} size={38} />
              ))}
            </div>
            <div className="w-16 h-16 rounded-xl border-2 border-slate-400 shrink-0 flex items-center justify-center text-xs text-slate-300">
              &nbsp;
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (worksheetId === 'basic-addition') {
    const sums: {
      a: number;
      b: number;
      type: 'apple' | 'star' | 'duck' | 'leaf' | 'sun';
    }[] = [
      { a: 2, b: 1, type: 'apple' },
      { a: 3, b: 2, type: 'star' },
      { a: 4, b: 2, type: 'leaf' },
      { a: 3, b: 3, type: 'duck' },
      { a: 5, b: 2, type: 'sun' },
    ];
    return (
      <div className="space-y-4">
        {sums.map((row, idx) => (
          <div
            key={idx}
            className="border border-slate-300 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4 bg-white"
          >
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">
                {Array.from({ length: row.a }).map((_, i) => (
                  <CountableObjectIcon key={`a-${i}`} type={row.type} size={30} />
                ))}
              </div>
              <span className="font-display text-2xl font-extrabold text-slate-700">+</span>
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-50 border border-slate-200">
                {Array.from({ length: row.b }).map((_, i) => (
                  <CountableObjectIcon key={`b-${i}`} type={row.type} size={30} />
                ))}
              </div>
              <span className="font-display text-2xl font-extrabold text-slate-700">=</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-display text-lg font-bold text-slate-600 tabular-nums">
                {row.a} + {row.b} =
              </span>
              <div className="w-14 h-14 rounded-xl border-2 border-slate-400" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (worksheetId === 'shape-matching') {
    const shapes: {
      id: 'circle' | 'square' | 'triangle' | 'star' | 'heart';
      color: string;
    }[] = [
      { id: 'circle', color: '#FDBA74' },
      { id: 'triangle', color: '#86EFAC' },
      { id: 'square', color: '#93C5FD' },
      { id: 'star', color: '#FDE047' },
      { id: 'heart', color: '#F9A8D4' },
    ];
    const labels: Record<Language, string[]> = {
      en: ['Star', 'Circle', 'Heart', 'Triangle', 'Square'],
      hi: ['तारा', 'गोला', 'दिल', 'त्रिभुज', 'वर्ग'],
      as: ['তৰা', 'গোল', 'হৃদয়', 'ত্ৰিভুজ', 'বৰ্গ'],
      bn: ['তারা', 'বৃত্ত', 'হৃদয়', 'ত্রিভুজ', 'বর্গ'],
    };
    return (
      <div className="grid grid-cols-2 gap-10 sm:gap-16 py-2">
        <div className="space-y-5">
          {shapes.map((s) => (
            <div
              key={s.id}
              className="flex items-center justify-between border border-slate-200 rounded-xl px-4 py-2.5 bg-white"
            >
              <GeometricShapeSvg shape={s.id} color={s.color} size={56} />
              <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-700 inline-block" />
            </div>
          ))}
        </div>
        <div className="space-y-5">
          {labels[language].map((lbl) => (
            <div
              key={lbl}
              className="flex items-center gap-4 border border-slate-200 rounded-xl px-4 py-5 bg-white"
            >
              <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-700 inline-block shrink-0" />
              <span className="font-display text-2xl font-bold text-slate-900">{lbl}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (worksheetId === 'vocabulary-practice') {
    const vocab = [
      { emoji: '☀️', en: 'Sun', hi: 'सूरज', as: 'বেলি', bn: 'সূর্য' },
      { emoji: '🍎', en: 'Apple', hi: 'सेब', as: 'আপেল', bn: 'আপেল' },
      { emoji: '🌳', en: 'Tree', hi: 'पेड़', as: 'গছ', bn: 'গাছ' },
      { emoji: '🐟', en: 'Fish', hi: 'मछली', as: 'মাছ', bn: 'মাছ' },
      { emoji: '🏠', en: 'House', hi: 'घर', as: 'ঘৰ', bn: 'বাড়ি' },
      { emoji: '⭐', en: 'Star', hi: 'तारा', as: 'তৰা', bn: 'তারা' },
    ];
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-xs font-bold text-amber-950">
          <span>
            {language === 'hi'
              ? 'चार भाषाएँ शामिल हैं:'
              : language === 'as'
              ? 'চাৰিটা ভাষা অন্তৰ্ভুক্ত:'
              : language === 'bn'
              ? 'চারটি ভাষা অন্তর্ভুক্ত:'
              : 'All 4 Languages Included:'}
          </span>
          <span>EN: English · HI: हिन्दी · AS: অসমীয়া · BN: বাংলা</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {vocab.map((v) => (
            <div
              key={v.en}
              className="border border-slate-300 rounded-xl p-4 bg-white space-y-3"
            >
              <div className="flex items-start gap-3">
                <span className="text-4xl shrink-0" aria-hidden="true">
                  {v.emoji}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-xl font-extrabold text-slate-900">{v[language]}</p>
                  <p className="mt-1 text-xs font-semibold text-slate-600 leading-relaxed">
                    EN: {v.en} · HI: {v.hi} · AS: {v.as} · BN: {v.bn}
                  </p>
                </div>
              </div>
              <div className="pt-2 space-y-3">
                <div className="border-b-2 border-dashed border-slate-300 h-6" />
                <div className="border-b-2 border-dashed border-slate-300 h-6" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (isNewMultiLevelWorksheet(worksheetId)) {
    return (
      <MultiLevelWorksheetBody
        id={worksheetId}
        language={language}
        level={level}
      />
    );
  }

  return (
    <ExpandedWorksheetBody
      worksheetId={worksheetId as ExpandedWorksheetId}
      language={language}
    />
  );
}

export function WorksheetsLibrary({
  language,
  activeWorksheet,
  onSelectWorksheet,
  onLaunchGame,
}: WorksheetsLibraryProps) {
  const t = TRANSLATIONS[language];
  const [filter, setFilter] = useState<WorksheetFilterCategory>('all');
  const [ageFilter, setAgeFilter] = useState<AgeBand | 'all'>('all');
  const [levelFilter, setLevelFilter] = useState<WorksheetLevel | 'all'>('all');
  const [previewLevel, setPreviewLevel] = useState<WorksheetLevel>('starter');
  const [showParentKey, setShowParentKey] = useState<boolean>(true);
  const [activeBundle, setActiveBundle] = useState<SeasonalBundle | null>(null);

  useEffect(() => {
    if (activeWorksheet) {
      setPreviewLevel(getWorksheetById(activeWorksheet).level);
    }
  }, [activeWorksheet]);

  if (activeBundle && !activeWorksheet) {
    return (
      <SeasonalBundlePreview
        bundle={activeBundle}
        language={language}
        onBack={() => setActiveBundle(null)}
        onSelectWorksheet={(id) => {
          setActiveBundle(null);
          onSelectWorksheet(id);
        }}
        onLaunchGame={onLaunchGame}
      />
    );
  }

  if (activeWorksheet) {
    const sheet = getWorksheetById(activeWorksheet);
    const levelMeta = WORKSHEET_LEVEL_META[previewLevel];
    const handleDownloadSheet = () => {
      const html = buildDownloadableWorksheetHtml(sheet, previewLevel, language);
      triggerHtmlDownload(`littlesteps-${sheet.id}-${previewLevel}.html`, html);
    };

    return (
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        {/* Screen-only toolbar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-4">
          <button
            type="button"
            onClick={() => onSelectWorksheet(null)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-bold text-slate-700 hover:bg-amber-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.worksheetUi.backToLibrary}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadSheet}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-amber-300 hover:bg-amber-50 text-amber-950 text-sm font-bold transition-colors"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>
                {language === 'hi'
                  ? 'ऑफ़लाइन डाउनलोड (.html)'
                  : language === 'as'
                  ? 'অফলাইন ডাউনলোড (.html)'
                  : language === 'bn'
                  ? 'অফলাইন ডাউনলোড (.html)'
                  : 'Download (.html)'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-sm font-bold shadow-sm transition-colors"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>{t.worksheetUi.printWorksheet}</span>
            </button>
          </div>
        </div>

        {/* Multi-Level Switcher & Parent Guide Toggle */}
        <div className="no-print mb-5 rounded-2xl bg-[#FFF9EC] border border-amber-200 p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Worksheet level switcher">
            <span className="text-xs font-extrabold text-amber-900 mr-1">
              {language === 'hi'
                ? 'प्रिंट स्तर:'
                : language === 'as'
                ? 'প্ৰিন্ট স্তৰ:'
                : language === 'bn'
                ? 'প্রিন্ট স্তর:'
                : 'Print Level:'}
            </span>
            {(['starter', 'builder', 'challenge'] as WorksheetLevel[]).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setPreviewLevel(lvl)}
                aria-pressed={previewLevel === lvl}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
                  previewLevel === lvl
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-100'
                }`}
              >
                {tText(WORKSHEET_LEVEL_META[lvl].label, language)}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowParentKey((prev) => !prev)}
            aria-pressed={showParentKey}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
              showParentKey
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <CheckSquare className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {language === 'hi'
                ? 'अभिभावक उत्तर कुंजी'
                : language === 'as'
                ? 'অভিভাৱক উত্তৰ-সংকেত'
                : language === 'bn'
                ? 'অভিভাবক উত্তর নির্দেশিকা'
                : 'Parent Guide & Key'}
            </span>
          </button>
        </div>

        <p className="no-print text-xs text-slate-500 mb-4">{t.worksheetUi.printHint}</p>

        {/* Printable A4 Sheet */}
        <article className="print-only-sheet bg-white rounded-3xl border-2 border-slate-200 shadow-sm p-6 sm:p-10">
          <header className="flex flex-wrap items-start justify-between gap-4 pb-5 mb-6 border-b-2 border-slate-200">
            <div className="flex items-center gap-3">
              <BrandLogoMark className="w-10 h-10 shrink-0" />
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-0.5">
                  <p className="text-xs font-bold text-slate-500">
                    {t.brandName} · {tText(sheet.subject, language)} · {tText(sheet.ageRange, language)}
                  </p>
                  <span
                    className={`px-2 py-0.5 rounded-md border text-[11px] font-extrabold ${levelMeta.badgeClass}`}
                  >
                    {tText(levelMeta.label, language)}
                  </span>
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {tText(sheet.title, language)}
                </h1>
              </div>
            </div>
            <p className="text-sm font-semibold text-slate-600 pt-1">
              {t.worksheetUi.dateLine}
            </p>
          </header>

          <p className="text-base font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 mb-6">
            {tText(sheet.sheetInstruction, language)}
          </p>

          <PrintableWorksheetBody
            worksheetId={activeWorksheet}
            language={language}
            level={previewLevel}
          />

          <MultiLevelWorksheetExtras
            sheet={sheet}
            level={previewLevel}
            language={language}
            showParentKey={showParentKey}
          />

          <footer className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
            <span>
              {t.brandName} — {t.tagline}
            </span>
            <span>{t.hero.metaSafety}</span>
          </footer>
        </article>
      </section>
    );
  }

  const visibleWorksheets = filterWorksheets({
    filter,
    age: ageFilter,
    level: levelFilter,
  });

  const subjectTabs: { id: WorksheetFilterCategory; label: string }[] = [
    { id: 'all', label: `${t.worksheetUi.filterAll} (${WORKSHEETS_CATALOG.length})` },
    { id: 'math', label: t.worksheetUi.filterMath },
    { id: 'english', label: language === 'hi' ? 'अंग्रेज़ी' : language === 'as' ? 'ইংৰাজী' : language === 'bn' ? 'ইংরেজি' : 'English' },
    { id: 'hindi', label: 'हिन्दी' },
    { id: 'assamese', label: 'অসমীয়া' },
    { id: 'bengali', label: 'বাংলা' },
    { id: 'visual', label: language === 'hi' ? 'आकार व पैटर्न' : language === 'as' ? 'আকৃতি আৰু আৰ্হি' : language === 'bn' ? 'আকার ও প্যাটার্ন' : 'Shapes & Patterns' },
    { id: 'drawing', label: language === 'hi' ? 'चित्रकला' : language === 'as' ? 'চিত্ৰকলা' : language === 'bn' ? 'ছবি আঁকা' : 'Drawing' },
    { id: 'puzzles', label: language === 'hi' ? 'पहेलियाँ' : language === 'as' ? 'সাঁথৰ' : language === 'bn' ? 'ধাঁধা' : 'Puzzles' },
    { id: 'science', label: language === 'hi' ? 'विज्ञान व GK' : language === 'as' ? 'বিজ্ঞান ও GK' : language === 'bn' ? 'বিজ্ঞান ও GK' : 'Science & GK' },
  ];

  const ageTabs: { id: AgeBand | 'all'; label: string }[] = [
    { id: 'all', label: language === 'hi' ? 'सभी आयु (4–8)' : language === 'as' ? 'সকলো বয়স (৪–৮)' : language === 'bn' ? 'সব বয়স (৪–৮)' : 'All Ages (4–8)' },
    { id: '4-5', label: language === 'hi' ? '4–5 वर्ष' : language === 'as' ? '৪–৫ বছৰ' : language === 'bn' ? '৪–৫ বছর' : 'Ages 4–5' },
    { id: '6-7', label: language === 'hi' ? '6–7 वर्ष' : language === 'as' ? '৬–৭ বছৰ' : language === 'bn' ? '৬–৭ বছর' : 'Ages 6–7' },
    { id: '8', label: language === 'hi' ? '8 वर्ष' : language === 'as' ? '৮ বছৰ' : language === 'bn' ? '৮ বছর' : 'Age 8' },
  ];

  const levelTabs: { id: WorksheetLevel | 'all'; label: string }[] = [
    {
      id: 'all',
      label:
        language === 'hi'
          ? `सभी स्तर (${WORKSHEETS_CATALOG.length})`
          : language === 'as'
          ? `সকলো স্তৰ (${WORKSHEETS_CATALOG.length})`
          : language === 'bn'
          ? `সব স্তর (${WORKSHEETS_CATALOG.length})`
          : `All Levels (${WORKSHEETS_CATALOG.length})`,
    },
    { id: 'starter', label: tText(WORKSHEET_LEVEL_META.starter.label, language) },
    { id: 'builder', label: tText(WORKSHEET_LEVEL_META.builder.label, language) },
    { id: 'challenge', label: tText(WORKSHEET_LEVEL_META.challenge.label, language) },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold text-amber-800 mb-2">
          {t.worksheetUi.freeLibraryHeading} · {WORKSHEETS_CATALOG.length}{' '}
          {language === 'hi'
            ? 'बहु-स्तरीय प्रिंट करने योग्य शीट'
            : language === 'as'
            ? 'বহু-স্তৰৰ প্ৰিণ্ট কৰিব পৰা পত্ৰ'
            : language === 'bn'
            ? 'বহু-স্তরের প্রিন্টযোগ্য ওয়ার্কশিট'
            : 'Multi-Level Printable Sheets'}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          {t.sections.worksheetsTitle}
        </h1>
        <p className="mt-2.5 text-base sm:text-lg text-slate-600">
          {t.sections.worksheetsSubtitle}
        </p>
      </div>

      {/* Subject Filter Bar */}
      <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Worksheet subject filters">
        {subjectTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            aria-pressed={filter === tab.id}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors ${
              filter === tab.id
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Multi-Level Filter Row */}
      <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Worksheet level filters">
        {levelTabs.map((lvl) => (
          <button
            key={lvl.id}
            type="button"
            onClick={() => setLevelFilter(lvl.id)}
            aria-pressed={levelFilter === lvl.id}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-colors ${
              levelFilter === lvl.id
                ? 'bg-violet-700 text-white border-violet-700'
                : 'bg-violet-50 text-violet-900 border-violet-200 hover:bg-violet-100'
            }`}
          >
            {lvl.label}
          </button>
        ))}
      </div>

      {/* Age Filter Row */}
      <div className="mt-2.5 flex flex-wrap items-center gap-2" role="group" aria-label="Worksheet age filters">
        {ageTabs.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => setAgeFilter(a.id)}
            aria-pressed={ageFilter === a.id}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
              ageFilter === a.id
                ? 'bg-[#D94A2B] text-white border-[#D94A2B]'
                : 'bg-[#FFF9EC] text-amber-950 border-amber-200 hover:bg-amber-100'
            }`}
          >
            {a.label}
          </button>
        ))}
        <span className="ml-auto text-xs font-bold text-slate-500">
          {visibleWorksheets.length} / {WORKSHEETS_CATALOG.length}
        </span>
      </div>

      {/* Free Multi-Level Worksheets Grid */}
      <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleWorksheets.map((item) => {
          const lvlMeta = WORKSHEET_LEVEL_META[item.level];
          return (
            <article
              key={item.id}
              className="bg-white rounded-3xl border border-slate-200/90 p-6 flex flex-col justify-between hover:border-amber-300 transition-colors shadow-xs"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div
                    className={`w-14 h-14 rounded-2xl ${item.pastelBg} flex items-center justify-center text-3xl`}
                    aria-hidden="true"
                  >
                    {item.emoji}
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-lg border text-[11px] font-extrabold ${lvlMeta.badgeClass}`}
                  >
                    {tText(lvlMeta.label, language)}
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-500 mb-1.5">
                  {tText(item.subject, language)} · {tText(item.ageRange, language)} · {t.gameUi.freeLabel}
                </p>
                <h2 className="font-display text-xl font-extrabold text-slate-900">
                  {tText(item.title, language)}
                </h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {tText(item.description, language)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectWorksheet(item.id)}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>{t.worksheetUi.previewAndPrint}</span>
              </button>
            </article>
          );
        })}
      </div>

      {/* Live Downloadable Themed Seasonal Activity Bundles */}
      <SeasonalBundlesSection
        language={language}
        onSelectBundle={(bundle) => {
          setActiveBundle(bundle);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </section>
  );
}
