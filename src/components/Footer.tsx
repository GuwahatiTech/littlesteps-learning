import React from 'react';
import { Mail, Phone, ShieldCheck } from 'lucide-react';
import { Language, tText, ViewId } from '../types/learning';
import { TRANSLATIONS } from '../i18n/translations';
import { CONTACT_LABELS, OFFICIAL_CONTACT } from '../data/contactInfo';
import { BrandLogoMark } from './StorybookIllustrations';

interface FooterProps {
  language: Language;
  onNavigate: (view: ViewId) => void;
  onLanguageChange: (lang: Language) => void;
}

export function Footer({ language, onNavigate, onLanguageChange }: FooterProps) {
  const t = TRANSLATIONS[language];

  return (
    <footer className="no-print bg-[#F7F3EA] border-t border-amber-200/70 text-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2.5 min-h-[44px] py-1 text-left focus-visible:outline-2 focus-visible:outline-[#D94A2B] rounded-lg"
            >
              <BrandLogoMark className="w-9 h-9" />
              <span className="font-display text-lg font-extrabold text-slate-900">
                {t.brandName}
              </span>
            </button>
            <p className="text-sm leading-relaxed text-slate-600">{t.footer.summary}</p>
            <div className="flex items-start gap-2 text-xs text-emerald-800 pt-1">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />
              <span>{t.footer.safetyStatement}</span>
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 mb-2">
              {t.footer.exploreHeading}
            </h3>
            <ul className="space-y-0.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="inline-flex items-center min-h-[44px] py-2 text-left hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
                >
                  {t.nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('games')}
                  className="inline-flex items-center min-h-[44px] py-2 text-left hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
                >
                  {t.nav.games}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('worksheets')}
                  className="inline-flex items-center min-h-[44px] py-2 text-left hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
                >
                  {t.nav.worksheets}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('parents')}
                  className="inline-flex items-center min-h-[44px] py-2 text-left hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
                >
                  {t.nav.parents}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('world-explorer')}
                  className="inline-flex items-center min-h-[44px] py-2 text-left hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
                >
                  {language === 'hi'
                    ? 'मेरी दुनिया एक्सप्लोरर'
                    : language === 'as'
                    ? 'মোৰ জগত এক্সপ্ল’ৰাৰ'
                    : language === 'bn'
                    ? 'আমার জগৎ এক্সপ্লোরার'
                    : 'My World Explorer'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('little-hands')}
                  className="inline-flex items-center min-h-[44px] py-2 text-left hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
                >
                  {language === 'hi'
                    ? 'नन्हे हाथ स्टूडियो'
                    : language === 'as'
                    ? 'কণমানি হাতৰ ষ্টুডিঅ’'
                    : language === 'bn'
                    ? 'ছোট্ট হাতের স্টুডিও'
                    : 'Little Hands Studio'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('handwriting')}
                  className="inline-flex items-center min-h-[44px] py-2 text-left hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
                >
                  {language === 'hi'
                    ? 'हैंडराइटिंग स्टूडियो'
                    : language === 'as'
                    ? 'হস্তাক্ষৰ ষ্টুডিঅ’'
                    : language === 'bn'
                    ? 'হাতের লেখার স্টুডিও'
                    : 'Handwriting Studio'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('rhymes')}
                  className="inline-flex items-center min-h-[44px] py-2 text-left hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
                >
                  {language === 'hi'
                    ? 'कविता और गीत कोना'
                    : language === 'as'
                    ? 'কবিতা আৰু গীতৰ কোণ'
                    : language === 'bn'
                    ? 'ছড়া ও কবিতার কোণ'
                    : 'Rhymes & Poems Corner'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('blackboard')}
                  className="inline-flex items-center min-h-[44px] py-2 text-left hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
                >
                  {language === 'hi'
                    ? 'मेरा ब्लैकबोर्ड'
                    : language === 'as'
                    ? 'মোৰ ব্লেকবৰ্ড'
                    : language === 'bn'
                    ? 'আমার ব্ল্যাকবোর্ড'
                    : 'My Blackboard'}
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & About Links */}
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 mb-2">
              {t.footer.infoHeading}
            </h3>
            <ul className="space-y-0.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center min-h-[44px] py-2 text-left hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
                >
                  {t.footer.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center min-h-[44px] py-2 text-left hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
                >
                  {t.footer.contact}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="inline-flex items-center min-h-[44px] py-2 text-left hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
                >
                  {t.footer.privacy}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="inline-flex items-center min-h-[44px] py-2 text-left hover:text-slate-950 hover:underline underline-offset-4 transition-colors"
                >
                  {t.footer.terms}
                </button>
              </li>
            </ul>

            <div className="mt-5 pt-5 border-t border-amber-200/70 space-y-1">
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wide text-amber-900 mb-1">
                {tText(CONTACT_LABELS.footerHeading, language)}
              </h4>
              <a
                href={OFFICIAL_CONTACT.emailHref}
                className="flex items-center gap-2 min-h-[44px] py-2 text-sm font-medium text-slate-700 hover:text-[#D94A2B] hover:underline underline-offset-4 transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#D94A2B]" aria-hidden="true" />
                <span>{OFFICIAL_CONTACT.email}</span>
              </a>
              <a
                href={OFFICIAL_CONTACT.phoneHref}
                className="flex items-center gap-2 min-h-[44px] py-2 text-sm font-medium text-slate-700 hover:text-[#D94A2B] hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0 text-emerald-700" aria-hidden="true" />
                <span>{OFFICIAL_CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Languages Column */}
          <div>
            <h3 className="font-display text-sm font-bold text-slate-900 mb-4">
              {t.footer.languagesHeading}
            </h3>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { code: 'en', label: 'English' },
                  { code: 'hi', label: 'हिन्दी' },
                  { code: 'as', label: 'অসমীয়া' },
                  { code: 'bn', label: 'বাংলা' },
                ] as { code: Language; label: string }[]
              ).map((langOpt) => (
                <button
                  key={langOpt.code}
                  type="button"
                  onClick={() => onLanguageChange(langOpt.code)}
                  aria-pressed={language === langOpt.code}
                  className={`min-h-[44px] px-3.5 py-2.5 rounded-xl text-sm font-semibold border transition-colors ${
                    language === langOpt.code
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-amber-200 hover:bg-amber-50'
                  }`}
                >
                  {langOpt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-amber-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
          <p>{t.footer.copyright}</p>
          <p>{t.hero.kicker}</p>
        </div>
      </div>
    </footer>
  );
}
