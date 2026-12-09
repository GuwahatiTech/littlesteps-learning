import React, { useState } from 'react';
import { CheckCircle2, Mail, Phone, ShieldCheck } from 'lucide-react';
import { Language, tText } from '../types/learning';
import { TRANSLATIONS } from '../i18n/translations';
import { CONTACT_LABELS, OFFICIAL_CONTACT } from '../data/contactInfo';
import { validateContactSubmission } from '../utils/gameLogic';

interface InfoPageProps {
  language: Language;
  page: 'about' | 'contact' | 'privacy' | 'terms';
}

export function InfoPages({ language, page }: InfoPageProps) {
  const t = TRANSLATIONS[language];
  const [role, setRole] = useState<'parent' | 'teacher' | 'other'>('parent');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (page === 'contact') {
    const cf = t.infoPages.contactForm;
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!validateContactSubmission(email, message)) {
        setError(cf.validationError);
        return;
      }
      setError(null);
      setSubmitted(true);
    };

    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <p className="text-sm font-semibold text-amber-800 mb-2">{t.brandName}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          {t.infoPages.contactTitle}
        </h1>
        <p className="mt-3 text-base sm:text-lg text-slate-600">{t.infoPages.contactLead}</p>
        <p className="mt-2 text-sm text-emerald-800 font-medium">{t.infoPages.contactNote}</p>

        {/* Official Contact Information */}
        <div
          aria-label={tText(CONTACT_LABELS.sectionHeading, language)}
          className="mt-8 bg-[#FFF9EC] rounded-3xl border border-amber-200/80 p-6 sm:p-7 space-y-4"
        >
          <h2 className="font-display text-xl font-extrabold text-slate-900">
            {tText(CONTACT_LABELS.sectionHeading, language)}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-4">
            <a
              href={OFFICIAL_CONTACT.emailHref}
              className="group flex items-start gap-3 rounded-2xl bg-white border border-amber-200/80 hover:border-[#D94A2B] p-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D94A2B]"
            >
              <span className="w-10 h-10 rounded-xl bg-rose-50 text-[#D94A2B] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                  {tText(CONTACT_LABELS.emailLabel, language)}
                </span>
                <span className="mt-0.5 block text-sm font-extrabold text-slate-900 group-hover:text-[#D94A2B] break-words">
                  {OFFICIAL_CONTACT.email}
                </span>
                <span className="mt-1 block text-xs font-semibold text-[#D94A2B]">
                  {tText(CONTACT_LABELS.emailAction, language)}
                </span>
              </span>
            </a>

            <a
              href={OFFICIAL_CONTACT.phoneHref}
              className="group flex items-start gap-3 rounded-2xl bg-white border border-emerald-200/80 hover:border-emerald-600 p-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-bold uppercase tracking-wide text-slate-500">
                  {tText(CONTACT_LABELS.phoneLabel, language)}
                </span>
                <span className="mt-0.5 block text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-emerald-800 whitespace-nowrap">
                  {OFFICIAL_CONTACT.phoneDisplay}
                </span>
                <span className="mt-1 block text-xs font-semibold text-emerald-700">
                  {tText(CONTACT_LABELS.phoneAction, language)}
                </span>
              </span>
            </a>
          </div>
          <p className="flex items-start gap-2 text-xs text-emerald-900 font-medium pt-1">
            <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />
            <span>{tText(CONTACT_LABELS.adultPrivacyNote, language)}</span>
          </p>
        </div>

        <div className="mt-8 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          {submitted ? (
            <div className="text-center py-6 space-y-3" role="status">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" aria-hidden="true" />
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                {cf.sentTitle}
              </h2>
              <p className="text-base text-slate-600 max-w-md mx-auto">{cf.sentBody}</p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setEmail('');
                  setMessage('');
                }}
                className="mt-3 inline-flex px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors"
              >
                {cf.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="contact-role" className="block text-sm font-bold text-slate-800 mb-1.5">
                  {cf.roleLabel}
                </label>
                <select
                  id="contact-role"
                  value={role}
                  onChange={(e) => setRole(e.target.value as 'parent' | 'teacher' | 'other')}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-900 focus:border-[#D94A2B] focus:outline-none"
                >
                  <option value="parent">{cf.roleParent}</option>
                  <option value="teacher">{cf.roleTeacher}</option>
                  <option value="other">{cf.roleOther}</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-bold text-slate-800 mb-1.5">
                  {cf.emailLabel}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="parent@example.com"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-[#D94A2B] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-bold text-slate-800 mb-1.5">
                  {cf.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={cf.messagePlaceholder}
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-[#D94A2B] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-sm font-bold transition-colors"
              >
                {cf.sendButton}
              </button>
            </form>
          )}
        </div>
      </section>
    );
  }

  const content =
    page === 'about'
      ? {
          title: t.infoPages.aboutTitle,
          lead: t.infoPages.aboutLead,
          sections: t.infoPages.aboutSections,
        }
      : page === 'privacy'
      ? {
          title: t.infoPages.privacyTitle,
          lead: t.infoPages.privacyLead,
          sections: t.infoPages.privacySections,
        }
      : {
          title: t.infoPages.termsTitle,
          lead: t.infoPages.termsLead,
          sections: t.infoPages.termsSections,
        };

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <p className="text-sm font-semibold text-amber-800 mb-2">{t.brandName}</p>
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
        {content.title}
      </h1>
      <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">{content.lead}</p>

      <div className="mt-10 space-y-6">
        {content.sections.map((sec) => (
          <article
            key={sec.heading}
            className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7"
          >
            <h2 className="font-display text-xl font-extrabold text-slate-900">{sec.heading}</h2>
            <p className="mt-2 text-base text-slate-600 leading-relaxed">{sec.body}</p>
          </article>
        ))}

        {(page === 'about' || page === 'privacy') && (
          <article
            aria-label={tText(CONTACT_LABELS.aboutHeading, language)}
            className="bg-[#FFF9EC] rounded-3xl border border-amber-200/80 p-6 sm:p-7 space-y-4"
          >
            <h2 className="font-display text-xl font-extrabold text-slate-900">
              {tText(CONTACT_LABELS.aboutHeading, language)}
            </h2>
            <p className="text-base text-slate-700 leading-relaxed">
              {tText(CONTACT_LABELS.aboutDescription, language)}
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">
              <a
                href={OFFICIAL_CONTACT.emailHref}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-amber-200 hover:border-[#D94A2B] text-sm font-bold text-slate-900 hover:text-[#D94A2B] transition-colors break-all"
              >
                <Mail className="w-4 h-4 shrink-0 text-[#D94A2B]" aria-hidden="true" />
                <span>{OFFICIAL_CONTACT.email}</span>
              </a>
              <a
                href={OFFICIAL_CONTACT.phoneHref}
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-emerald-200 hover:border-emerald-600 text-sm font-bold text-slate-900 hover:text-emerald-800 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0 text-emerald-700" aria-hidden="true" />
                <span>{OFFICIAL_CONTACT.phoneDisplay}</span>
              </a>
            </div>
            <p className="flex items-start gap-2 text-xs text-emerald-900 font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />
              <span>{tText(CONTACT_LABELS.adultPrivacyNote, language)}</span>
            </p>
          </article>
        )}
      </div>
    </section>
  );
}
