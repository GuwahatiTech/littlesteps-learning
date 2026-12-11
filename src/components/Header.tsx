import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, User, X } from 'lucide-react';
import { Language, LocalizedText, tText, ViewId } from '../types/learning';
import { TRANSLATIONS } from '../i18n/translations';
import { WORLD_TOTAL_ITEMS_COUNT } from '../data/worldExplorer/categoriesMeta';

const EASTERN_NAGARI_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const WORLD_TOTAL_EASTERN_NAGARI = String(WORLD_TOTAL_ITEMS_COUNT).replace(
  /[0-9]/g,
  (d) => EASTERN_NAGARI_DIGITS[Number(d)]
);

interface HeaderProps {
  currentView: ViewId;
  language: Language;
  isSignedIn?: boolean;
  userName?: string | null;
  userPhotoURL?: string | null;
  onNavigate: (view: ViewId) => void;
  onLanguageChange: (lang: Language) => void;
  onStartLearning: () => void;
  onOpenAccount: (tab?: 'login' | 'signup') => void;
}

const LANGUAGE_OPTIONS: { code: Language; label: string; short: string }[] = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'hi', label: 'हिन्दी', short: 'हिं' },
  { code: 'as', label: 'অসমীয়া', short: 'অস' },
  { code: 'bn', label: 'বাংলা', short: 'বাং' },
];

const AUTH_LABELS: Record<
  Language,
  { login: string; signup: string; loginSignup: string; account: string }
> = {
  en: {
    login: 'Log In',
    signup: 'Sign Up',
    loginSignup: 'Log In / Sign Up',
    account: 'My Account',
  },
  hi: {
    login: 'लॉग इन',
    signup: 'साइन अप',
    loginSignup: 'लॉग इन / साइन अप',
    account: 'मेरा अकाउंट',
  },
  as: {
    login: 'লগ ইন',
    signup: 'চাইন আপ',
    loginSignup: 'লগ ইন / চাইন আপ',
    account: 'মোৰ একাউণ্ট',
  },
  bn: {
    login: 'লগ ইন',
    signup: 'সাইন আপ',
    loginSignup: 'লগ ইন / সাইন আপ',
    account: 'আমার অ্যাকাউন্ট',
  },
};

const STUDIO_MENU_LABEL: LocalizedText = {
  en: 'Studios',
  hi: 'स्टूडियो',
  as: 'ষ্টুডিঅ’',
  bn: 'স্টুডিও',
};

const STUDIO_NAV_ITEMS: {
  id: 'world-explorer' | 'little-hands' | 'handwriting' | 'rhymes' | 'blackboard';
  emoji: string;
  label: LocalizedText;
  shortDesc: LocalizedText;
}[] = [
  {
    id: 'world-explorer',
    emoji: '🌍',
    label: {
      en: 'My World Explorer',
      hi: 'मेरी दुनिया एक्सप्लोरर',
      as: 'মোৰ জগত এক্সপ্ল’ৰাৰ',
      bn: 'আমার জগৎ এক্সপ্লোরার',
    },
    shortDesc: {
      en: `7 worlds, ${WORLD_TOTAL_ITEMS_COUNT} items & 10 activities`,
      hi: `7 विषय, ${WORLD_TOTAL_ITEMS_COUNT} शब्द व 10 गतिविधियाँ`,
      as: `৭টা জগত, ${WORLD_TOTAL_EASTERN_NAGARI}টা বিষয় আৰু ১০টা খেল`,
      bn: `৭টি জগৎ, ${WORLD_TOTAL_EASTERN_NAGARI}টি বিষয় ও ১০টি অ্যাক্টিভিটি`,
    },
  },
  {
    id: 'little-hands',
    emoji: '✋',
    label: {
      en: 'Little Hands Studio',
      hi: 'नन्हे हाथ स्टूडियो',
      as: 'কণমানি হাতৰ ষ্টুডিঅ’',
      bn: 'ছোট্ট হাতের স্টুডিও',
    },
    shortDesc: {
      en: '10 fine motor & pencil control skills',
      hi: '10 फाइन मोटर और पेंसिल अभ्यास',
      as: '১০টা সূক্ষ্ম হাতৰ দক্ষতা',
      bn: '১০টি ফাইন মোটর ও পেন্সিল দক্ষতা',
    },
  },
  {
    id: 'handwriting',
    emoji: '✍️',
    label: {
      en: 'Handwriting Studio',
      hi: 'हैंडराइटिंग स्टूडियो',
      as: 'হস্তাক্ষৰ ষ্টুডিঅ’',
      bn: 'হাতের লেখার স্টুডিও',
    },
    shortDesc: {
      en: 'EN, HI, AS & BN stroke tracing',
      hi: 'चार भाषाओं में अक्षर ट्रेसिंग',
      as: 'চাৰি ভাষাত আখৰ লিখা অনুশীলন',
      bn: 'চার ভাষায় অক্ষর ও মাত্রা লেখা',
    },
  },
  {
    id: 'rhymes',
    emoji: '🎵',
    label: {
      en: 'Rhymes & Poems Corner',
      hi: 'कविता और गीत कोना',
      as: 'কবিতা আৰু গীতৰ কোণ',
      bn: 'ছড়া ও কবিতার কোণ',
    },
    shortDesc: {
      en: '31 interactive sing-along rhymes',
      hi: '31 इंटरैक्टिव कविताएँ और गीत',
      as: '৩১টা মধুৰ শিশু কবিতা',
      bn: '৩১টি মজার ছড়া ও কবিতা',
    },
  },
  {
    id: 'blackboard',
    emoji: '🧑‍🏫',
    label: {
      en: 'My Blackboard',
      hi: 'मेरा ब्लैकबोर्ड',
      as: 'মোৰ ব্লেকবৰ্ড',
      bn: 'আমার ব্ল্যাকবোর্ড',
    },
    shortDesc: {
      en: 'Chalk slate, guides & PNG save',
      hi: 'चॉक स्लेट, गाइड और चित्र सहेजें',
      as: 'চক স্লেট, গাইড আৰু ছবি সংৰক্ষণ',
      bn: 'চক স্লেট, গাইড ও ছবি সেভ',
    },
  },
];

export function Header({
  currentView,
  language,
  isSignedIn = false,
  userName,
  userPhotoURL,
  onNavigate,
  onLanguageChange,
  onStartLearning,
  onOpenAccount,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [studiosOpen, setStudiosOpen] = useState(false);
  const studiosRef = useRef<HTMLDivElement | null>(null);
  const t = TRANSLATIONS[language];
  const authLabel = AUTH_LABELS[language];

  const isStudioActive =
    currentView === 'world-explorer' ||
    currentView === 'little-hands' ||
    currentView === 'handwriting' ||
    currentView === 'rhymes' ||
    currentView === 'blackboard';

  useEffect(() => {
    if (!studiosOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (studiosRef.current && !studiosRef.current.contains(e.target as Node)) {
        setStudiosOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setStudiosOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [studiosOpen]);

  const navItemsBeforeStudios: { id: ViewId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'games', label: t.nav.games },
  ];

  const navItemsAfterStudios: { id: ViewId; label: string }[] = [
    { id: 'worksheets', label: t.nav.worksheets },
    { id: 'parents', label: t.nav.parents },
    { id: 'about', label: t.nav.about },
  ];

  const handleNavClick = (view: ViewId) => {
    onNavigate(view);
    setMobileOpen(false);
    setStudiosOpen(false);
  };

  const firstName = userName?.trim().split(/\s+/)[0] || authLabel.account;
  const userInitial = firstName.slice(0, 1).toUpperCase() || 'A';

  return (
    <header className="no-print sticky top-0 z-40 bg-[#FFFDF8]/95 backdrop-blur-md border-b border-amber-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 xl:px-8 h-[72px] flex items-center justify-between gap-2.5 sm:gap-4 lg:gap-4 xl:gap-6">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 sm:gap-2.5 text-left shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94A2B] rounded-xl"
        >
          <img
            src={`${import.meta.env.BASE_URL}littlesteps-logo.png`}
            alt="LittleSteps Learning"
            className="w-10 h-10 sm:w-12 sm:h-12 object-contain shrink-0 rounded-lg"
          />
          <span className="font-display text-base sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
            {t.brandName}
          </span>
        </button>

        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-3 xl:gap-5 text-sm xl:text-[15px] font-semibold text-slate-700"
        >
          {navItemsBeforeStudios.map((item) => {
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

          {/* Early Learning Studios Dropdown */}
          <div className="relative" ref={studiosRef}>
            <button
              type="button"
              onClick={() => setStudiosOpen((prev) => !prev)}
              aria-expanded={studiosOpen}
              aria-haspopup="menu"
              className={`py-1.5 border-b-2 inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D94A2B] ${
                isStudioActive
                  ? 'border-[#D94A2B] text-slate-950'
                  : 'border-transparent text-slate-600 hover:text-slate-950 hover:border-amber-300'
              }`}
            >
              <span>{tText(STUDIO_MENU_LABEL, language)}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${studiosOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {studiosOpen && (
              <div
                role="menu"
                aria-label="Early Learning Studios"
                className="absolute left-0 top-full mt-2 w-72 rounded-2xl bg-white border border-amber-200 shadow-lg p-2 space-y-1 z-50"
              >
                {STUDIO_NAV_ITEMS.map((studio) => {
                  const active = currentView === studio.id;
                  return (
                    <button
                      key={studio.id}
                      type="button"
                      role="menuitem"
                      onClick={() => handleNavClick(studio.id)}
                      className={`w-full text-left flex items-start gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                        active
                          ? 'bg-amber-100/90 text-slate-950'
                          : 'hover:bg-amber-50 text-slate-800'
                      }`}
                    >
                      <span className="text-xl leading-none mt-0.5 shrink-0" aria-hidden="true">
                        {studio.emoji}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-extrabold text-slate-900">
                          {tText(studio.label, language)}
                        </span>
                        <span className="block text-xs text-slate-500">
                          {tText(studio.shortDesc, language)}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {navItemsAfterStudios.map((item) => {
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

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div className="flex items-center gap-1.5 bg-amber-50/90 border border-amber-200 rounded-xl px-2 py-1">
            <Globe className="w-4 h-4 text-amber-700 shrink-0 hidden sm:inline-block" aria-hidden="true" />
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

          {isSignedIn ? (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAccount('login');
              }}
              aria-label={authLabel.account}
              className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white hover:bg-amber-50 border border-amber-200 text-slate-900 text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94A2B]"
            >
              {userPhotoURL ? (
                <img
                  src={userPhotoURL}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-6 h-6 rounded-full object-cover shrink-0"
                />
              ) : (
                <span className="w-6 h-6 rounded-full bg-amber-200 text-amber-900 text-xs font-extrabold flex items-center justify-center shrink-0">
                  {userInitial}
                </span>
              )}
              <span className="max-w-[96px] truncate">{firstName}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAccount('login');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-amber-50 border border-amber-300 text-slate-800 text-sm font-bold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94A2B]"
            >
              <User className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
              <span>{authLabel.loginSignup}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartLearning();
            }}
            className="hidden xl:inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] active:scale-[0.98] text-white text-sm font-bold shadow-sm transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94A2B]"
          >
            {t.nav.startLearning}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-amber-200 bg-white text-slate-800 hover:bg-amber-50 focus-visible:outline-2 focus-visible:outline-[#D94A2B]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-amber-200/80 bg-[#FFFDF8] px-4 pt-3 pb-5 space-y-4 shadow-lg">
          <nav aria-label="Mobile Primary" className="flex flex-col gap-1">
            {[...navItemsBeforeStudios, ...navItemsAfterStudios].map((item) => {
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

            <div className="pt-2 mt-1 border-t border-amber-100">
              <p className="text-xs font-extrabold uppercase tracking-wide text-amber-800 px-3 mb-1.5">
                {tText(STUDIO_MENU_LABEL, language)}
              </p>
              <div className="grid grid-cols-1 gap-1">
                {STUDIO_NAV_ITEMS.map((studio) => {
                  const active = currentView === studio.id;
                  return (
                    <button
                      key={studio.id}
                      type="button"
                      onClick={() => handleNavClick(studio.id)}
                      className={`w-full text-left flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                        active
                          ? 'bg-amber-100 text-slate-950'
                          : 'text-slate-700 hover:bg-amber-50'
                      }`}
                    >
                      <span className="text-lg" aria-hidden="true">
                        {studio.emoji}
                      </span>
                      <span>{tText(studio.label, language)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </nav>

          <div className="pt-2 border-t border-amber-100">
            <p className="text-xs font-semibold text-slate-500 mb-2 px-1">
              {t.nav.selectLanguage}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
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

          {isSignedIn ? (
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAccount('login');
              }}
              className="w-full py-3 px-4 rounded-xl bg-white border border-amber-300 text-slate-900 text-base font-bold flex items-center justify-center gap-2 hover:bg-amber-50 transition-colors"
            >
              <User className="w-4 h-4 text-amber-700" aria-hidden="true" />
              <span>{firstName}</span>
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAccount('login');
                }}
                className="py-3 px-4 rounded-xl bg-white border border-amber-300 text-slate-900 text-sm font-bold hover:bg-amber-50 transition-colors"
              >
                {authLabel.login}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAccount('signup');
                }}
                className="py-3 px-4 rounded-xl bg-slate-900 text-white text-sm font-bold hover:bg-slate-800 transition-colors"
              >
                {authLabel.signup}
              </button>
            </div>
          )}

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
