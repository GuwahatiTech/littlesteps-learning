import React, { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { Language, ViewId } from '../types/learning';
import { TRANSLATIONS } from '../i18n/translations';
import { BrandLogoMark } from './StorybookIllustrations';

interface HeaderProps {
  currentView: ViewId;
  language: Language;
  onNavigate: (view: ViewId) => void;
  onLanguageChange: (lang: Language) => void;
  onStartLearning: () => void;
}

const LANGUAGE_OPTIONS: { code: Language; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'hi', label: 'हिन्दी', short: 'हिं' },
  { code: 'as', label: 'অসমীয়া', short: 'অস' },
];

export function Header({
  currentView,
  language,
  onNavigate,
  onLanguageChange,
  onStartLearning,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = TRANSLATIONS[language];

  const navItems: { id: ViewId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'games', label: t.nav.games },
    { id: 'worksheets', label: t.nav.worksheets },
    { id: 'parents', label: t.nav.parents },
    { id: 'about', label: t.nav.about },
  ];

  const handleNavClick = (view: ViewId) => {
    onNavigate(view);
    setMobileOpen(false);
  };

  return (
    <header className="no-print sticky top-0 z-40 bg-[#FFFDF8]/95 backdrop-blur-md border-b border-amber-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94A2B] rounded-xl"
        >
          <BrandLogoMark className="w-9 h-9 shrink-0" />
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
            {t.brandName}
          </span>
        </button>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-[15px] font-semibold text-slate-700"
        >
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94A2B] ${
                  isActive
                    ? 'border-[#D94A2B] text-slate-950'
                    : 'border-transparent text-slate-600 hover:text-slate-950 hover:border-amber-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Selector + Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="flex items-center gap-1.5 bg-amber-50/90 border border-amber-200 rounded-xl px-2 py-1">
            <Globe className="w-4 h-4 text-amber-700 shrink-0 hidden xs:inline-block sm:inline-block" aria-hidden="true" />
            <label htmlFor="header-lang-select" className="sr-only">
              {t.nav.selectLanguage}
            </label>
            <select
              id="header-lang-select"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              aria-label={t.nav.selectLanguage}
              className="bg-transparent text-xs sm:text-sm font-semibold text-slate-800 pr-0.5 sm:pr-1 py-1 focus:outline-none cursor-pointer"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartLearning();
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] active:scale-[0.98] text-white text-sm font-bold shadow-sm transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94A2B]"
          >
            {t.nav.startLearning}
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-amber-200 bg-white text-slate-800 hover:bg-amber-50 focus-visible:outline-2 focus-visible:outline-[#D94A2B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-amber-200/80 bg-[#FFFDF8] px-4 pt-3 pb-5 space-y-4 shadow-lg">
          <nav aria-label="Mobile Primary" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                    isActive
                      ? 'bg-amber-100 text-slate-950'
                      : 'text-slate-700 hover:bg-amber-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile Language Switcher */}
          <div className="pt-2 border-t border-amber-100">
            <p className="text-xs font-semibold text-slate-500 mb-2 px-1">
              {t.nav.selectLanguage}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onLanguageChange(opt.code)}
                  aria-pressed={language === opt.code}
                  className={`py-2.5 px-3 rounded-xl text-sm font-bold border transition-colors ${
                    language === opt.code
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-amber-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartLearning();
            }}
            className="w-full py-3 px-5 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-base font-bold transition-colors"
          >
            {t.nav.startLearning}
          </button>
        </div>
      )}
    </header>
  );
}
