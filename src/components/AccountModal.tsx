import React, { useEffect, useState } from 'react';
import {
  Award,
  Check,
  Cloud,
  ExternalLink,
  LogOut,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { Language, ScoreMap } from '../types/learning';
import { getTotalStars, getUnlockedBadges } from '../utils/rewardsLogic';
import { ACCOUNT_LIMITS, type UserAccountProfile } from '../utils/accountHelpers';
import type { AuthErrorDetails } from '../utils/authErrorHelper';

interface AccountModalProps {
  open: boolean;
  initialTab?: 'login' | 'signup';
  language: Language;
  user: User | null;
  profile: UserAccountProfile | null;
  scores: ScoreMap;
  dailyCompleted: boolean;
  authBusy: boolean;
  syncing: boolean;
  authError: string | null;
  authErrorDetails?: AuthErrorDetails | null;
  isInIframe?: boolean;
  onClose: () => void;
  onSignInWithGoogle: () => Promise<boolean>;
  onSignOut: () => Promise<void>;
  onUpdateDisplayName: (nextName: string) => Promise<boolean>;
  onLanguageChange: (lang: Language) => void;
  onResetProgress: () => Promise<void>;
  onClearError: () => void;
}

const COPY: Record<
  Language,
  {
    loginTab: string;
    signupTab: string;
    loginHeading: string;
    signupHeading: string;
    loginSubtitle: string;
    signupSubtitle: string;
    googleLoginBtn: string;
    googleSignupBtn: string;
    signingIn: string;
    guestBtn: string;
    benefit1: string;
    benefit2: string;
    benefit3: string;
    privacyNote: string;
    accountTitle: string;
    syncedLabel: string;
    syncingLabel: string;
    starsLabel: string;
    gamesLabel: string;
    badgesLabel: string;
    dailyLabel: string;
    dailyDone: string;
    dailyPending: string;
    displayNameLabel: string;
    saveNameBtn: string;
    savedToast: string;
    nameRequired: string;
    languageLabel: string;
    signOutBtn: string;
    resetBtn: string;
    resetConfirmTitle: string;
    resetConfirmBtn: string;
    cancelBtn: string;
    closeLabel: string;
  }
> = {
  en: {
    loginTab: 'Log In',
    signupTab: 'Sign Up',
    loginHeading: 'Welcome Back!',
    signupHeading: 'Create a Free Account',
    loginSubtitle: 'Sign in with your Google account to restore your stars, badges, and language preference.',
    signupSubtitle: 'Create a free family account with Google to save stars and learning progress across devices.',
    googleLoginBtn: 'Log In with Google',
    googleSignupBtn: 'Sign Up with Google',
    signingIn: 'Connecting to Google...',
    guestBtn: 'Continue as Guest (No Account Needed)',
    benefit1: 'Sync stars, badges & completed activities across phone and desktop',
    benefit2: 'Remember your preferred language (English, Hindi, Assamese, or Bengali)',
    benefit3: '100% ad-free & private — only you can view your account progress',
    privacyNote: 'Parent-friendly account. Guest mode always remains free and available without signing in.',
    accountTitle: 'My LittleSteps Account',
    syncedLabel: 'Cloud Sync Active',
    syncingLabel: 'Syncing progress...',
    starsLabel: 'Stars Earned',
    gamesLabel: 'Activities Played',
    badgesLabel: 'Badges Unlocked',
    dailyLabel: 'Daily Challenge',
    dailyDone: 'Done Today',
    dailyPending: 'Ready to Play',
    displayNameLabel: 'Account Display Name',
    saveNameBtn: 'Save Name',
    savedToast: 'Display name saved!',
    nameRequired: 'Please enter a display name (1–80 characters).',
    languageLabel: 'Preferred Language',
    signOutBtn: 'Sign Out',
    resetBtn: 'Reset Progress',
    resetConfirmTitle: 'Reset all saved stars and scores for this account?',
    resetConfirmBtn: 'Yes, Reset Progress',
    cancelBtn: 'Cancel',
    closeLabel: 'Close account dialog',
  },
  hi: {
    loginTab: 'लॉग इन',
    signupTab: 'साइन अप',
    loginHeading: 'वापसी पर स्वागत है!',
    signupHeading: 'मुफ़्त अकाउंट बनाएं',
    loginSubtitle: 'अपने सितारे, बैज और भाषा की पसंद वापस पाने के लिए Google अकाउंट से लॉग इन करें।',
    signupSubtitle: 'किसी भी डिवाइस पर सीखने की प्रगति और सितारे सहेजने के लिए मुफ़्त परिवार अकाउंट बनाएं।',
    googleLoginBtn: 'Google से लॉग इन करें',
    googleSignupBtn: 'Google से साइन अप करें',
    signingIn: 'Google से जुड़ रहे हैं...',
    guestBtn: 'अतिथि के रूप में जारी रखें (अकाउंट ज़रूरी नहीं)',
    benefit1: 'फ़ोन और कंप्यूटर पर सितारे, बैज और पूरे किए गए खेल सिंक रखें',
    benefit2: 'अपनी पसंदीदा भाषा (अंग्रेज़ी, हिन्दी, असमिया या बांग्ला) सुरक्षित रखें',
    benefit3: '100% विज्ञापन-मुक्त और निजी — केवल आप अपनी प्रगति देख सकते हैं',
    privacyNote: 'अभिभावक-अनुकूल अकाउंट। बिना लॉग इन किए भी सभी खेल और वर्कशीट मुफ़्त हैं।',
    accountTitle: 'मेरा LittleSteps अकाउंट',
    syncedLabel: 'क्लाउड सिंक चालू है',
    syncingLabel: 'प्रगति सिंक हो रही है...',
    starsLabel: 'कुल सितारे',
    gamesLabel: 'खेले गए खेल',
    badgesLabel: 'मिले बैज',
    dailyLabel: 'दैनिक चुनौती',
    dailyDone: 'आज पूर्ण',
    dailyPending: 'खेलने के लिए तैयार',
    displayNameLabel: 'अकाउंट का नाम',
    saveNameBtn: 'नाम सहेजें',
    savedToast: 'नाम सहेजा गया!',
    nameRequired: 'कृपया 1–80 अक्षरों का नाम दर्ज करें।',
    languageLabel: 'पसंदीदा भाषा',
    signOutBtn: 'साइन आउट',
    resetBtn: 'प्रगति रीसेट करें',
    resetConfirmTitle: 'क्या आप इस अकाउंट के सभी सितारे और स्कोर रीसेट करना चाहते हैं?',
    resetConfirmBtn: 'हाँ, रीसेट करें',
    cancelBtn: 'रद्द करें',
    closeLabel: 'अकाउंट विंडो बंद करें',
  },
  as: {
    loginTab: 'লগ ইন',
    signupTab: 'চাইন আপ',
    loginHeading: 'পুনৰ স্বাগতম!',
    signupHeading: 'বিনামূলীয়া একাউণ্ট খোলক',
    loginSubtitle: 'আপোনাৰ তৰা, বেজ আৰু ভাষাৰ পছন্দ ঘূৰাই পাবলৈ Google একাউণ্টেৰে লগ ইন কৰক।',
    signupSubtitle: 'ফোন বা কম্পিউটাৰত শিকাৰ অগ্ৰগতি আৰু তৰা সংৰক্ষণ কৰিবলৈ বিনামূলীয়া একাউণ্ট খোলক।',
    googleLoginBtn: 'Google ৰে লগ ইন কৰক',
    googleSignupBtn: 'Google ৰে চাইন আপ কৰক',
    signingIn: 'Google ৰ সৈতে সংযোগ হৈছে...',
    guestBtn: 'অতিথি হিচাপে খেলক (একাউণ্ট নালাগে)',
    benefit1: 'ফোন আৰু কম্পিউটাৰত তৰা, বেজ আৰু সম্পূৰ্ণ কৰা খেল চিংক কৰক',
    benefit2: 'আপোনাৰ পছন্দৰ ভাষা (ইংৰাজী, হিন্দী, অসমীয়া বা বাংলা) মনত ৰাখক',
    benefit3: '১০০% বিজ্ঞাপন-মুক্ত আৰু গোপনীয় — কেৱল আপুনিহে নিজৰ অগ্ৰগতি দেখিব',
    privacyNote: 'অভিভাৱক-বান্ধৱ একাউণ্ট। লগ ইন নকৰাকৈও সকলো খেল আৰু ৱৰ্কশ্বীট বিনামূলীয়াকৈ উপলব্ধ।',
    accountTitle: 'মোৰ LittleSteps একাউণ্ট',
    syncedLabel: 'ক্লাউড চিংক সক্ৰিয়',
    syncingLabel: 'অগ্ৰগতি চিংক হৈছে...',
    starsLabel: 'মুঠ তৰা',
    gamesLabel: 'খেলা কাৰ্যকলাপ',
    badgesLabel: 'পোৱা বেজ',
    dailyLabel: 'দৈনিক প্ৰত্যাহ্বান',
    dailyDone: 'আজি সম্পূৰ্ণ',
    dailyPending: 'খেলিবলৈ সাজু',
    displayNameLabel: 'একাউণ্টৰ নাম',
    saveNameBtn: 'নাম সংৰক্ষণ কৰক',
    savedToast: 'নাম সংৰক্ষণ কৰা হ’ল!',
    nameRequired: 'অনুগ্ৰহ কৰি ১–৮০ আখৰৰ নাম লিখক।',
    languageLabel: 'পছন্দৰ ভাষা',
    signOutBtn: 'চাইন আউট',
    resetBtn: 'অগ্ৰগতি ৰিছেট কৰক',
    resetConfirmTitle: 'এই একাউণ্টৰ সকলো তৰা আৰু নম্বৰ মচিব বিচাৰেনে?',
    resetConfirmBtn: 'হয়, ৰিছেট কৰক',
    cancelBtn: 'বাতিল কৰক',
    closeLabel: 'একাউণ্ট উইণ্ডো বন্ধ কৰক',
  },
  bn: {
    loginTab: 'লগ ইন',
    signupTab: 'সাইন আপ',
    loginHeading: 'আবার স্বাগতম!',
    signupHeading: 'বিনামূল্যে অ্যাকাউন্ট তৈরি করুন',
    loginSubtitle: 'আপনার তারা, ব্যাজ ও ভাষার পছন্দ ফিরে পেতে Google অ্যাকাউন্ট দিয়ে লগ ইন করুন।',
    signupSubtitle: 'যেকোনো ডিভাইসে শেখার অগ্রগতি ও তারা সংরক্ষণ করতে বিনামূল্যে পারিবারিক অ্যাকাউন্ট খুলুন।',
    googleLoginBtn: 'Google দিয়ে লগ ইন করুন',
    googleSignupBtn: 'Google দিয়ে সাইন আপ করুন',
    signingIn: 'Google-এর সাথে সংযুক্ত হচ্ছে...',
    guestBtn: 'অতিথি হিসেবে চালিয়ে যান (অ্যাকাউন্ট প্রয়োজন নেই)',
    benefit1: 'ফোন ও কম্পিউটারে তারা, ব্যাজ ও সম্পূর্ণ খেলা সিঙ্ক রাখুন',
    benefit2: 'আপনার পছন্দের ভাষা (ইংরেজি, হিন্দি, অসমীয়া বা বাংলা) মনে রাখুন',
    benefit3: '১০০% বিজ্ঞাপন-মুক্ত ও ব্যক্তিগত — শুধুমাত্র আপনিই নিজের অগ্রগতি দেখতে পারবেন',
    privacyNote: 'অভিভাবক-বান্ধব অ্যাকাউন্ট। সাইন ইন না করেও অতিথি মোড সবসময় সম্পূর্ণ বিনামূল্যে ব্যবহার করা যাবে।',
    accountTitle: 'আমার লিটলস্টেপস অ্যাকাউন্ট',
    syncedLabel: 'ক্লাউড সিঙ্ক সক্রিয়',
    syncingLabel: 'অগ্রগতি সিঙ্ক হচ্ছে...',
    starsLabel: 'অর্জিত তারা',
    gamesLabel: 'খেলা অ্যাক্টিভিটি',
    badgesLabel: 'অর্জিত ব্যাজ',
    dailyLabel: 'দৈনিক চ্যালেঞ্জ',
    dailyDone: 'আজ সম্পূর্ণ',
    dailyPending: 'খেলার জন্য প্রস্তুত',
    displayNameLabel: 'অ্যাকাউন্টের নাম',
    saveNameBtn: 'নাম সংরক্ষণ করুন',
    savedToast: 'নাম সংরক্ষিত হয়েছে!',
    nameRequired: 'অনুগ্রহ করে ১–৮০ অক্ষরের একটি নাম লিখুন।',
    languageLabel: 'পছন্দের ভাষা',
    signOutBtn: 'সাইন আউট',
    resetBtn: 'অগ্রগতি রিসেট করুন',
    resetConfirmTitle: 'এই অ্যাকাউন্টের সমস্ত তারা ও স্কোর কি রিসেট করতে চান?',
    resetConfirmBtn: 'হ্যাঁ, রিসেট করুন',
    cancelBtn: 'বাতিল করুন',
    closeLabel: 'অ্যাকাউন্ট ডায়ালগ বন্ধ করুন',
  },
};

function GoogleMark() {
  return (
    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.12 0-5.77-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.3a7.21 7.21 0 0 1 0-4.6V6.6H1.28a12 12 0 0 0 0 10.8l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.94 1.18 15.23 0 12 0 7.31 0 3.25 2.69 1.28 6.6l4 3.1c.95-2.84 3.6-4.95 6.72-4.95z"
      />
    </svg>
  );
}

export function AccountModal({
  open,
  initialTab = 'login',
  language,
  user,
  profile,
  scores,
  dailyCompleted,
  authBusy,
  syncing,
  authError,
  authErrorDetails,
  isInIframe = false,
  onClose,
  onSignInWithGoogle,
  onSignOut,
  onUpdateDisplayName,
  onLanguageChange,
  onResetProgress,
  onClearError,
}: AccountModalProps) {
  const [tab, setTab] = useState<'login' | 'signup'>(initialTab);
  const [nameInput, setNameInput] = useState('');
  const [nameError, setNameError] = useState<string | null>(null);
  const [nameSaved, setNameSaved] = useState(false);
  const [savingName, setSavingName] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetting, setResetting] = useState(false);

  const c = COPY[language];

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setConfirmReset(false);
      setNameSaved(false);
      setNameError(null);
      onClearError();
    }
  }, [open, initialTab, onClearError]);

  useEffect(() => {
    const resolved = profile?.displayName || user?.displayName || '';
    setNameInput(resolved);
  }, [profile?.displayName, user?.displayName]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const totalStars = getTotalStars(scores);
  const unlockedBadges = getUnlockedBadges(scores);
  const gamesPlayed = Object.keys(scores).length;
  const displayName = profile?.displayName || user?.displayName || 'LittleSteps Family';
  const photoURL = profile?.photoURL || user?.photoURL || '';
  const initials = displayName.trim().slice(0, 1).toUpperCase() || 'L';

  const handleGoogleAuth = async () => {
    const ok = await onSignInWithGoogle();
    if (ok) {
      setConfirmReset(false);
    }
  };

  const handleSaveName = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.replace(/\s+/g, ' ').trim();
    if (
      trimmed.length < ACCOUNT_LIMITS.DISPLAY_NAME_MIN ||
      trimmed.length > ACCOUNT_LIMITS.DISPLAY_NAME_MAX
    ) {
      setNameError(c.nameRequired);
      return;
    }
    setNameError(null);
    setSavingName(true);
    const ok = await onUpdateDisplayName(trimmed);
    setSavingName(false);
    if (ok) {
      setNameSaved(true);
      setTimeout(() => setNameSaved(false), 2500);
    }
  };

  const handleConfirmReset = async () => {
    setResetting(true);
    await onResetProgress();
    setResetting(false);
    setConfirmReset(false);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-3xl bg-[#FFFDF8] border-2 border-amber-200 shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label={c.closeLabel}
          className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-white border border-amber-200 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-amber-50 transition-colors focus-visible:outline-2 focus-visible:outline-[#D94A2B]"
        >
          <X className="w-5 h-5" />
        </button>

        {!user ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="inline-flex rounded-2xl bg-amber-100/80 p-1 border border-amber-200" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'login'}
                onClick={() => {
                  setTab('login');
                  onClearError();
                }}
                className={`px-5 py-2 rounded-xl text-sm font-bold transition-colors ${
                  tab === 'login'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {c.loginTab}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'signup'}
                onClick={() => {
                  setTab('signup');
                  onClearError();
                }}
                className={`px-5 py-2 rounded-xl text-sm font-bold transition-colors ${
                  tab === 'signup'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {c.signupTab}
              </button>
            </div>

            <div className="space-y-2 pr-8">
              <h2
                id="account-modal-title"
                className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900"
              >
                {tab === 'login' ? c.loginHeading : c.signupHeading}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {tab === 'login' ? c.loginSubtitle : c.signupSubtitle}
              </p>
            </div>

            <ul className="space-y-2.5 bg-white rounded-2xl border border-amber-200/80 p-4 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <Star className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{c.benefit1}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{c.benefit2}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{c.benefit3}</span>
              </li>
            </ul>

            {authError && (
              <div
                role="alert"
                className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm font-medium text-rose-900 space-y-2"
              >
                <p>{authError}</p>
                {authErrorDetails?.hint && (
                  <p className="text-xs text-rose-800/90 leading-relaxed">
                    {authErrorDetails.hint}
                  </p>
                )}
                {authErrorDetails?.showOpenInNewTab && typeof window !== 'undefined' && (
                  <a
                    href={window.location.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-1 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {language === 'hi'
                        ? 'साइन इन के लिए नए टैब में खोलें'
                        : language === 'as'
                        ? 'লগ ইনৰ বাবে নতুন টেবত খোলক'
                        : language === 'bn'
                        ? 'সাইন ইনের জন্য নতুন ট্যাবে খুলুন'
                        : 'Open in New Tab to Sign In'}
                    </span>
                  </a>
                )}
              </div>
            )}

            <div className="space-y-3">
              <button
                type="button"
                disabled={authBusy}
                onClick={handleGoogleAuth}
                className="w-full py-3.5 px-5 rounded-2xl bg-white hover:bg-amber-50 border-2 border-slate-900 text-slate-900 font-bold text-base shadow-xs flex items-center justify-center gap-3 transition-all active:scale-[0.99] disabled:opacity-60"
              >
                <GoogleMark />
                <span>
                  {authBusy
                    ? c.signingIn
                    : tab === 'login'
                      ? c.googleLoginBtn
                      : c.googleSignupBtn}
                </span>
              </button>

              {isInIframe && !authError && typeof window !== 'undefined' && (
                <a
                  href={window.location.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-2xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {language === 'hi'
                      ? 'पॉपअप न खुलने पर नए टैब में खोलें'
                      : language === 'as'
                      ? 'পপ-আপ নুখুলিলে নতুন টেবত খোলক'
                      : language === 'bn'
                      ? 'পপ-আপ না খুললে নতুন ট্যাবে খুলুন'
                      : 'Having trouble with the popup? Open in a new tab'}
                  </span>
                </a>
              )}

              <button
                type="button"
                onClick={onClose}
                className="w-full py-3 px-4 rounded-2xl bg-amber-50 hover:bg-amber-100 text-slate-700 font-semibold text-sm transition-colors"
              >
                {c.guestBtn}
              </button>
            </div>

            <p className="text-xs text-slate-500 text-center leading-relaxed">{c.privacyNote}</p>
          </div>
        ) : (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-4 pr-10">
              {photoURL ? (
                <img
                  src={photoURL}
                  alt={displayName}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-amber-200 shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-2xl bg-amber-200 text-amber-900 font-display font-extrabold text-2xl flex items-center justify-center shrink-0">
                  {initials}
                </div>
              )}
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
                  <Cloud className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{syncing ? c.syncingLabel : c.syncedLabel}</span>
                </p>
                <h2
                  id="account-modal-title"
                  className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 truncate"
                >
                  {displayName}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 truncate">{user.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3 text-center">
                <Star className="w-4 h-4 text-amber-500 mx-auto mb-1" aria-hidden="true" />
                <p className="font-display text-xl font-extrabold text-slate-900">{totalStars}</p>
                <p className="text-[11px] font-semibold text-slate-600">{c.starsLabel}</p>
              </div>
              <div className="rounded-2xl bg-sky-50 border border-sky-200 p-3 text-center">
                <Sparkles className="w-4 h-4 text-sky-600 mx-auto mb-1" aria-hidden="true" />
                <p className="font-display text-xl font-extrabold text-slate-900">{gamesPlayed}</p>
                <p className="text-[11px] font-semibold text-slate-600">{c.gamesLabel}</p>
              </div>
              <div className="rounded-2xl bg-purple-50 border border-purple-200 p-3 text-center">
                <Award className="w-4 h-4 text-purple-600 mx-auto mb-1" aria-hidden="true" />
                <p className="font-display text-xl font-extrabold text-slate-900">
                  {unlockedBadges.length}/6
                </p>
                <p className="text-[11px] font-semibold text-slate-600">{c.badgesLabel}</p>
              </div>
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 text-center">
                <Check className="w-4 h-4 text-emerald-600 mx-auto mb-1" aria-hidden="true" />
                <p className="font-display text-sm font-extrabold text-slate-900 mt-1">
                  {dailyCompleted ? c.dailyDone : c.dailyPending}
                </p>
                <p className="text-[11px] font-semibold text-slate-600">{c.dailyLabel}</p>
              </div>
            </div>

            <form onSubmit={handleSaveName} className="space-y-2 bg-white rounded-2xl border border-amber-200/80 p-4">
              <label
                htmlFor="account-display-name"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600"
              >
                {c.displayNameLabel}
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  id="account-display-name"
                  type="text"
                  value={nameInput}
                  maxLength={ACCOUNT_LIMITS.DISPLAY_NAME_MAX}
                  onChange={(e) => {
                    setNameInput(e.target.value);
                    setNameError(null);
                  }}
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#FFFDF8] text-sm font-semibold text-slate-900 focus:outline-2 focus:outline-[#D94A2B]"
                />
                <button
                  type="submit"
                  disabled={savingName}
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold whitespace-nowrap transition-colors disabled:opacity-60"
                >
                  {c.saveNameBtn}
                </button>
              </div>
              {nameError && <p className="text-xs font-semibold text-rose-700">{nameError}</p>}
              {nameSaved && (
                <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{c.savedToast}</span>
                </p>
              )}
            </form>

            <div className="bg-white rounded-2xl border border-amber-200/80 p-4 space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                {c.languageLabel}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(
                  [
                    { code: 'en', label: 'English' },
                    { code: 'hi', label: 'हिन्दी' },
                    { code: 'as', label: 'অসমীয়া' },
                    { code: 'bn', label: 'বাংলা' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    aria-pressed={language === opt.code}
                    onClick={() => onLanguageChange(opt.code)}
                    className={`py-2 px-3 rounded-xl text-sm font-bold border transition-colors ${
                      language === opt.code
                        ? 'bg-[#D94A2B] text-white border-[#D94A2B]'
                        : 'bg-[#FFFDF8] text-slate-700 border-amber-200 hover:bg-amber-50'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {authError && (
              <div
                role="alert"
                className="rounded-2xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm font-medium text-rose-800"
              >
                {authError}
              </div>
            )}

            {confirmReset ? (
              <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 space-y-3">
                <p className="text-sm font-bold text-rose-900">{c.resetConfirmTitle}</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={resetting}
                    onClick={handleConfirmReset}
                    className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold transition-colors disabled:opacity-60"
                  >
                    {c.resetConfirmBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-4 py-2 rounded-xl bg-white border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50"
                  >
                    {c.cancelBtn}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-amber-200/70">
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-rose-700 hover:bg-rose-50 transition-colors"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                  <span>{c.resetBtn}</span>
                </button>

                <button
                  type="button"
                  disabled={authBusy}
                  onClick={onSignOut}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold transition-colors disabled:opacity-60"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>{c.signOutBtn}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
