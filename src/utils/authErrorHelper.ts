import type { Language } from '../types/learning';

export interface AuthErrorContext {
  hostname?: string;
  isInIframe?: boolean;
  projectId?: string;
}

export interface AuthErrorDetails {
  code: string;
  message: string;
  hint?: string;
  showOpenInNewTab: boolean;
  unauthorizedHostname?: string;
}

export function detectIsInIframe(): boolean {
  try {
    return typeof window !== 'undefined' && window.self !== window.top;
  } catch {
    return true;
  }
}

export function extractAuthErrorCode(err: unknown): string {
  if (typeof err === 'object' && err !== null && 'code' in err) {
    return String((err as { code?: unknown }).code || '');
  }
  return '';
}

export function formatAuthErrorDetails(
  err: unknown,
  context: AuthErrorContext = {},
  language: Language = 'en'
): AuthErrorDetails {
  const code = extractAuthErrorCode(err);
  const hostname =
    context.hostname ??
    (typeof window !== 'undefined' ? window.location.hostname : '');
  const isInIframe = context.isInIframe ?? detectIsInIframe();
  const projectId = context.projectId || 'gen-lang-client-0114630157';

  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return {
      code,
      message:
        language === 'hi'
          ? 'साइन-इन विंडो पूरी होने से पहले बंद हो गई। आप फिर से कोशिश कर सकते हैं।'
          : language === 'as'
          ? 'চাইন-ইন উইণ্ডো সম্পূৰ্ণ হোৱাৰ আগতেই বন্ধ হ’ল। আপুনি আকৌ চেষ্টা কৰিব পাৰে।'
          : language === 'bn'
          ? 'সাইন-ইন উইন্ডোটি সম্পূর্ণ হওয়ার আগেই বন্ধ হয়ে গেছে। আপনি আবার চেষ্টা করতে পারেন।'
          : 'The Google sign-in window was closed before finishing. You can try again anytime.',
      showOpenInNewTab: isInIframe,
    };
  }

  if (code === 'auth/popup-blocked') {
    return {
      code,
      message:
        language === 'hi'
          ? 'आपके ब्राउज़र ने Google साइन-इन पॉपअप को रोक दिया है। कृपया पॉपअप की अनुमति दें या ऐप को नए टैब में खोलें।'
          : language === 'as'
          ? 'আপোনাৰ ব্ৰাউজাৰে Google চাইন-ইন পপ-আপ বন্ধ কৰিছে। অনুগ্ৰহ কৰি পপ-আপৰ অনুমতি দিয়ক বা নতুন টেবত খোলক।'
          : language === 'bn'
          ? 'আপনার ব্রাউজার Google সাইন-ইন পপ-আপটি আটকে দিয়েছে। অনুগ্রহ করে পপ-আপের অনুমতি দিন বা নতুন ট্যাবে খুলুন।'
          : 'Your browser blocked the Google sign-in popup. Please allow popups for this site or open the app in a new tab.',
      showOpenInNewTab: true,
    };
  }

  if (code === 'auth/unauthorized-domain') {
    const domainLabel = hostname || 'this domain';
    return {
      code,
      message:
        language === 'hi'
          ? `यह डोमेन (${domainLabel}) अभी Firebase Authorized Domains में जुड़ा नहीं है।`
          : language === 'as'
          ? `এই ড’মেইন (${domainLabel}) এতিয়ালৈকে Firebase Authorized Domains-ত যোগ কৰা হোৱা নাই।`
          : language === 'bn'
          ? `এই ডোমেইন (${domainLabel}) এখনো Firebase Authorized Domains-এ যোগ করা হয়নি।`
          : `Google sign-in is not yet enabled for "${domainLabel}" in Firebase Authorized Domains.`,
      hint: `Add "${domainLabel}" in Firebase Console → Project "${projectId}" → Authentication → Settings → Authorized domains, or open the authorized app URL.`,
      showOpenInNewTab: false,
      unauthorizedHostname: hostname || undefined,
    };
  }

  if (
    code === 'auth/operation-not-supported-in-this-environment' ||
    code === 'auth/web-storage-unsupported' ||
    code === 'auth/internal-error'
  ) {
    return {
      code,
      message:
        language === 'hi'
          ? 'ब्राउज़र की एम्बेडेड प्रीव्यू या थर्ड-पार्टी कुकी सेटिंग के कारण Google साइन-इन पूरा नहीं हो सका। कृपया ऐप को नए टैब में खोलकर लॉग इन करें।'
          : language === 'as'
          ? 'ব্ৰাউজাৰৰ প্ৰিভিউ ফ্ৰেম বা কুকি ছেটিঙৰ বাবে Google চাইন-ইন সম্পূৰ্ণ নহ’ল। অনুগ্ৰহ কৰি নতুন টেবত খুলি লগ ইন কৰক।'
          : language === 'bn'
          ? 'ব্রাউজারের প্রিভিউ ফ্রেম বা কুকি সেটিংসের কারণে Google সাইন-ইন সম্পন্ন হয়নি। অনুগ্রহ করে নতুন ট্যাবে খুলে লগ ইন করুন।'
          : isInIframe
          ? 'Google sign-in was blocked by embedded preview browser privacy settings. Open LittleSteps in a full browser tab to sign in with Gmail.'
          : 'Your browser blocked storage or cookies needed for Google sign-in. Please enable cookies for Google sign-in or try a regular browser window.',
      hint: isInIframe
        ? 'Click "Open in New Tab" below, then tap Log In with Google.'
        : 'If you are in Incognito/Private mode or blocking third-party cookies, try a normal tab.',
      showOpenInNewTab: true,
    };
  }

  if (code === 'auth/operation-not-allowed') {
    return {
      code,
      message:
        'Google Sign-In is currently disabled in Firebase Authentication for this project.',
      hint: `Enable Google under Firebase Console → Project "${projectId}" → Authentication → Sign-in method.`,
      showOpenInNewTab: false,
    };
  }

  if (code === 'auth/network-request-failed') {
    return {
      code,
      message:
        language === 'hi'
          ? 'इंटरनेट कनेक्शन में समस्या आई है। कृपया नेटवर्क जाँचें और फिर से कोशिश करें।'
          : language === 'as'
          ? 'ইণ্টাৰনেট সংযোগত সমস্যা হৈছে। অনুগ্ৰহ কৰি নেটৱৰ্ক পৰীক্ষা কৰি আকৌ চেষ্টা কৰক।'
          : language === 'bn'
          ? 'ইন্টারনেট সংযোগে সমস্যা হয়েছে। অনুগ্রহ করে নেটওয়ার্ক যাচাই করে আবার চেষ্টা করুন।'
          : 'Network connection error while signing in. Please check your internet connection and try again.',
      showOpenInNewTab: false,
    };
  }

  if (code === 'auth/account-exists-with-different-credential') {
    return {
      code,
      message:
        'An account already exists with this email using a different sign-in method.',
      showOpenInNewTab: false,
    };
  }

  return {
    code: code || 'auth/unknown',
    message:
      language === 'hi'
        ? `अभी Google साइन-इन पूरा नहीं हो सका। कृपया नए टैब में खोलकर फिर से कोशिश करें।${code ? ` (${code})` : ''}`
        : language === 'as'
        ? `বৰ্তমান Google চাইন-ইন সম্পূৰ্ণ কৰিব পৰা নগ’ল। অনুগ্ৰহ কৰি নতুন টেবত খুলি আকৌ চেষ্টা কৰক।${code ? ` (${code})` : ''}`
        : language === 'bn'
        ? `এই মুহূর্তে Google সাইন-ইন সম্পূর্ণ করা যায়নি। অনুগ্রহ করে নতুন ট্যাবে খুলে আবার চেষ্টা করুন।${code ? ` (${code})` : ''}`
        : `Could not complete Google sign-in right now.${code ? ` (${code})` : ''} Please try opening the app in a new tab or try again.`,
    showOpenInNewTab: isInIframe,
  };
}
