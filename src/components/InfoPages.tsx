import React, { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Mail, Phone, ShieldCheck } from 'lucide-react';
import { Language, tText } from '../types/learning';
import { TRANSLATIONS } from '../i18n/translations';
import { CONTACT_LABELS, OFFICIAL_CONTACT } from '../data/contactInfo';
import {
  ContactFormFieldErrors,
  isValidSenderRole,
  SenderRole,
  submitContactEnquiry,
  validateContactFormFields,
} from '../utils/contactFormService';

interface InfoPageProps {
  language: Language;
  page: 'about' | 'contact' | 'privacy' | 'terms';
}

export function InfoPages({ language, page }: InfoPageProps) {
  const t = TRANSLATIONS[language];
  const [role, setRole] = useState<SenderRole | ''>('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<ContactFormFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const isSubmittingRef = useRef(false);

  if (page === 'contact') {
    const cf = t.infoPages.contactForm;

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if (isSubmittingRef.current) return;

      const validation = validateContactFormFields({ email, role, message });
      if (!validation.valid || !isValidSenderRole(role)) {
        setFieldErrors(validation.errors);
        setSubmitError(null);
        return;
      }

      setFieldErrors({});
      setSubmitError(null);
      isSubmittingRef.current = true;
      setIsSubmitting(true);

      try {
        const result = await submitContactEnquiry({
          email,
          role,
          message,
        });

        if (result.ok) {
          setRole('');
          setEmail('');
          setMessage('');
          setFieldErrors({});
          setSubmitError(null);
          setSubmitted(true);
        } else {
          setSubmitError(result.errorDetail ? `${cf.submitError} (${result.errorDetail})` : cf.submitError);
        }
      } finally {
        isSubmittingRef.current = false;
        setIsSubmitting(false);
      }
    };

    const roleErrorMsg = fieldErrors.role ? cf.roleRequiredError : null;
    const emailErrorMsg =
      fieldErrors.email === 'required'
        ? cf.emailRequiredError
        : fieldErrors.email === 'invalid'
        ? cf.emailInvalidError
        : null;
    const messageErrorMsg = fieldErrors.message ? cf.messageRequiredError : null;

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
            <div className="text-center py-6 space-y-3" role="status" aria-live="polite">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" aria-hidden="true" />
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                {cf.sentTitle}
              </h2>
              <p className="text-base text-slate-700 max-w-lg mx-auto leading-relaxed">
                {cf.sentBody}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setRole('');
                  setEmail('');
                  setMessage('');
                  setFieldErrors({});
                  setSubmitError(null);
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
                  {cf.roleLabel} <span className="text-rose-600" aria-hidden="true">*</span>
                </label>
                <select
                  id="contact-role"
                  name="senderCategory"
                  required
                  disabled={isSubmitting}
                  value={role}
                  aria-invalid={Boolean(roleErrorMsg)}
                  aria-describedby={roleErrorMsg ? 'contact-role-error' : undefined}
                  onChange={(e) => {
                    const nextVal = e.target.value as SenderRole | '';
                    setRole(nextVal);
                    if (fieldErrors.role) {
                      setFieldErrors((prev) => ({ ...prev, role: undefined }));
                    }
                  }}
                  className={`w-full rounded-xl border bg-white px-4 py-3 text-sm font-medium text-slate-900 focus:outline-none disabled:bg-slate-50 disabled:text-slate-500 ${
                    roleErrorMsg
                      ? 'border-rose-400 focus:border-rose-600'
                      : 'border-slate-300 focus:border-[#D94A2B]'
                  }`}
                >
                  <option value="">{cf.rolePlaceholder}</option>
                  <option value="parent">{cf.roleParent}</option>
                  <option value="teacher">{cf.roleTeacher}</option>
                  <option value="other">{cf.roleOther}</option>
                </select>
                {roleErrorMsg && (
                  <p id="contact-role-error" role="alert" className="mt-1.5 text-xs font-semibold text-rose-700">
                    {roleErrorMsg}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-bold text-slate-800 mb-1.5">
                  {cf.emailLabel} <span className="text-rose-600" aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  disabled={isSubmitting}
                  value={email}
                  aria-invalid={Boolean(emailErrorMsg)}
                  aria-describedby={emailErrorMsg ? 'contact-email-error' : undefined}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) {
                      setFieldErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  placeholder="parent@example.com"
                  className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none disabled:bg-slate-50 disabled:text-slate-500 ${
                    emailErrorMsg
                      ? 'border-rose-400 focus:border-rose-600'
                      : 'border-slate-300 focus:border-[#D94A2B]'
                  }`}
                />
                {emailErrorMsg && (
                  <p id="contact-email-error" role="alert" className="mt-1.5 text-xs font-semibold text-rose-700">
                    {emailErrorMsg}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-bold text-slate-800 mb-1.5">
                  {cf.messageLabel} <span className="text-rose-600" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  disabled={isSubmitting}
                  value={message}
                  aria-invalid={Boolean(messageErrorMsg)}
                  aria-describedby={messageErrorMsg ? 'contact-message-error' : undefined}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (fieldErrors.message) {
                      setFieldErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder={cf.messagePlaceholder}
                  className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 focus:outline-none disabled:bg-slate-50 disabled:text-slate-500 ${
                    messageErrorMsg
                      ? 'border-rose-400 focus:border-rose-600'
                      : 'border-slate-300 focus:border-[#D94A2B]'
                  }`}
                />
                {messageErrorMsg && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs font-semibold text-rose-700">
                    {messageErrorMsg}
                  </p>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 text-sm font-semibold text-rose-800 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] disabled:bg-slate-400 disabled:cursor-not-allowed text-white text-sm font-bold transition-colors"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                <span>{isSubmitting ? cf.sendingButton : cf.sendButton}</span>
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
