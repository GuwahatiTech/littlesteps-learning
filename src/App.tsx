import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import {
  CategoryId,
  GameDifficulty,
  GameId,
  Language,
  ScoreMap,
  ViewId,
  WorksheetId,
} from './types/learning';
import type { WorldCategoryId } from './types/worldExplorer';
import { TRANSLATIONS } from './i18n/translations';
import { updateBestScore } from './utils/gameLogic';
import { useAuth } from './context/AuthContext';
import {
  clearCloudGameProgress,
  ensureUserAccount,
  loadCloudGameProgress,
  mergeScoreMaps,
  updateAccountDisplayName,
  updateAccountLanguage,
  updateAccountStats,
  upsertCloudGameProgress,
  type UserAccountProfile,
} from './utils/accountSync';
import {
  loadStudioProgress,
  recordBlackboardSession,
  recordFineMotorCompletion,
  recordHandwritingPractice,
  recordRhymePlayed,
  setStudioAgeGroup,
  StudioAgeGroup,
  StudioProgress,
} from './utils/studioProgress';
import type { HandwritingScriptTab } from './data/handwritingData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';

const GamesHub = lazy(() =>
  import('./components/GamesHub').then((m) => ({ default: m.GamesHub }))
);
const WorksheetsLibrary = lazy(() =>
  import('./components/WorksheetsLibrary').then((m) => ({ default: m.WorksheetsLibrary }))
);
const ParentZone = lazy(() =>
  import('./components/ParentZone').then((m) => ({ default: m.ParentZone }))
);
const InfoPages = lazy(() =>
  import('./components/InfoPages').then((m) => ({ default: m.InfoPages }))
);
const AccountModal = lazy(() =>
  import('./components/AccountModal').then((m) => ({ default: m.AccountModal }))
);
const LittleHandsStudio = lazy(() =>
  import('./components/studios/LittleHandsStudio').then((m) => ({
    default: m.LittleHandsStudio,
  }))
);
const HandwritingStudio = lazy(() =>
  import('./components/studios/HandwritingStudio').then((m) => ({
    default: m.HandwritingStudio,
  }))
);
const RhymesCornerStudio = lazy(() =>
  import('./components/studios/RhymesCornerStudio').then((m) => ({
    default: m.RhymesCornerStudio,
  }))
);
const MyBlackboardStudio = lazy(() =>
  import('./components/studios/MyBlackboardStudio').then((m) => ({
    default: m.MyBlackboardStudio,
  }))
);
const MyWorldExplorer = lazy(() =>
  import('./components/worldExplorer/MyWorldExplorer').then((m) => ({
    default: m.MyWorldExplorer,
  }))
);

function ViewLoadingFallback({ language }: { language: Language }) {
  const label =
    language === 'hi'
      ? 'सीखने की दुनिया खुल रही है...'
      : language === 'as'
      ? 'শিকাৰ জগত খোল খাই আছে...'
      : language === 'bn'
      ? 'শেখার জগৎ খুলছে...'
      : 'Opening your learning space...';

  return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center" role="status" aria-live="polite">
      <div className="inline-flex flex-col items-center gap-3 rounded-3xl bg-amber-50/90 border-2 border-amber-200 px-8 py-7 shadow-xs">
        <span className="text-4xl animate-bounce" aria-hidden="true">
          🌟
        </span>
        <p className="font-display text-lg font-extrabold text-slate-800">{label}</p>
      </div>
    </div>
  );
}

const STORAGE_KEYS = {
  lang: 'littlesteps_lang',
  scores: 'littlesteps_scores',
  dailyDate: 'littlesteps_daily_date',
  newsletter: 'littlesteps_newsletter_email',
};

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.lang);
    if (saved === 'en' || saved === 'hi' || saved === 'as' || saved === 'bn') return saved;
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'en';
}

function readInitialScores(): ScoreMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.scores);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed as ScoreMap;
    }
  } catch {
    // Ignore invalid JSON
  }
  return {};
}

function readInitialDailyDate(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEYS.dailyDate) || '';
  } catch {
    return '';
  }
}

function readInitialNewsletter(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEYS.newsletter);
  } catch {
    return null;
  }
}

function parseHashView(): ViewId {
  const hash = window.location.hash.replace(/^#\/?/, '') as ViewId;
  const valid: ViewId[] = [
    'home',
    'games',
    'worksheets',
    'parents',
    'world-explorer',
    'little-hands',
    'handwriting',
    'rhymes',
    'blackboard',
    'about',
    'contact',
    'privacy',
    'terms',
  ];
  return valid.includes(hash) ? hash : 'home';
}

export default function App() {
  const {
    user,
    authReady,
    authBusy,
    authError,
    authErrorDetails,
    isInIframe,
    signInWithGoogle,
    signOutAccount,
    clearAuthError,
  } = useAuth();

  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const [currentView, setCurrentView] = useState<ViewId>(parseHashView);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [worldExplorerCategory, setWorldExplorerCategory] = useState<WorldCategoryId | null>(null);
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [activeWorksheet, setActiveWorksheet] = useState<WorksheetId | null>(null);
  const [scores, setScores] = useState<ScoreMap>(readInitialScores);
  const [studioProgress, setStudioProgress] = useState<StudioProgress>(loadStudioProgress);
  const [dailyCompletedDate, setDailyCompletedDate] = useState<string>(readInitialDailyDate);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(readInitialNewsletter);

  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [accountModalTab, setAccountModalTab] = useState<'login' | 'signup'>('login');
  const [accountProfile, setAccountProfile] = useState<UserAccountProfile | null>(null);
  const [syncingAccount, setSyncingAccount] = useState(false);

  const scoresRef = useRef(scores);
  scoresRef.current = scores;
  const languageRef = useRef(language);
  languageRef.current = language;
  const dailyDateRef = useRef(dailyCompletedDate);
  dailyDateRef.current = dailyCompletedDate;

  const dailyCompleted = dailyCompletedDate === getTodayIso();

  // Sync HTML lang attribute and document title
  useEffect(() => {
    document.documentElement.lang = language;
    const t = TRANSLATIONS[language];
    document.title = `${t.brandName} — ${t.tagline}`;
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, language);
    } catch {
      // Ignore
    }
  }, [language]);

  // Sync hash navigation so back/forward buttons work on GitHub Pages
  useEffect(() => {
    const onHashChange = () => {
      setCurrentView(parseHashView());
      setActiveGame(null);
      setActiveWorksheet(null);
      setWorldExplorerCategory(null);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Load and merge Firestore account + game progress once user signs in
  useEffect(() => {
    if (!authReady) return;
    if (!user) {
      setAccountProfile(null);
      setSyncingAccount(false);
      return;
    }

    let cancelled = false;
    setSyncingAccount(true);

    (async () => {
      try {
        const profile = await ensureUserAccount(
          user,
          languageRef.current,
          dailyDateRef.current,
          scoresRef.current
        );
        if (cancelled) return;
        setAccountProfile(profile);

        if (profile.preferredLanguage && profile.preferredLanguage !== languageRef.current) {
          setLanguage(profile.preferredLanguage);
        }

        const cloudScores = await loadCloudGameProgress(user.uid);
        if (cancelled) return;

        const merged = mergeScoreMaps(scoresRef.current, cloudScores);
        setScores(merged);
        try {
          window.localStorage.setItem(STORAGE_KEYS.scores, JSON.stringify(merged));
        } catch {
          // Ignore
        }

        const latestDaily =
          dailyDateRef.current >= profile.dailyCompletedDate
            ? dailyDateRef.current
            : profile.dailyCompletedDate;
        if (latestDaily) {
          setDailyCompletedDate(latestDaily);
          try {
            window.localStorage.setItem(STORAGE_KEYS.dailyDate, latestDaily);
          } catch {
            // Ignore
          }
        }

        // Push any local-only or higher-score activities up to Firestore
        const entriesToSync = Object.entries(merged).filter(([gId, mergedEntry]) => {
          if (!mergedEntry) return false;
          const cloudEntry = cloudScores[gId as GameId];
          if (!cloudEntry) return true;
          return (
            mergedEntry.bestScore > cloudEntry.bestScore ||
            mergedEntry.plays > cloudEntry.plays ||
            mergedEntry.totalQuestions > cloudEntry.totalQuestions
          );
        });

        for (const [gId, entry] of entriesToSync) {
          if (cancelled || !entry) return;
          await upsertCloudGameProgress(user.uid, gId as GameId, entry);
        }

        if (entriesToSync.length > 0 || latestDaily !== profile.dailyCompletedDate) {
          await updateAccountStats(user.uid, merged, latestDaily);
        }
      } catch (err) {
        console.error('Account sync error:', err);
      } finally {
        if (!cancelled) setSyncingAccount(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  const navigate = (view: ViewId) => {
    setCurrentView(view);
    setActiveGame(null);
    setActiveWorksheet(null);
    setWorldExplorerCategory(null);
    if (view !== 'games') {
      setSelectedCategory('all');
    }
    const targetHash = view === 'home' ? '' : `#${view}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenWorldCategory = useCallback((categoryId: WorldCategoryId) => {
    setWorldExplorerCategory(categoryId);
    setActiveGame(null);
    setActiveWorksheet(null);
    setCurrentView('world-explorer');
    if (window.location.hash !== '#world-explorer') {
      window.history.pushState(null, '', '#world-explorer');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLanguageChange = useCallback(
    (nextLang: Language) => {
      setLanguage(nextLang);
      if (user) {
        setAccountProfile((prev) => (prev ? { ...prev, preferredLanguage: nextLang } : prev));
        void updateAccountLanguage(user.uid, nextLang).catch((err) => {
          console.error('Language sync error:', err);
        });
      }
    },
    [user]
  );

  const handleStartLearning = () => {
    setSelectedCategory('all');
    setActiveGame(null);
    setCurrentView('games');
    window.history.pushState(null, '', '#games');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategoryFromHome = (cat: CategoryId) => {
    setSelectedCategory(cat);
    setActiveGame(null);
    setCurrentView('games');
    window.history.pushState(null, '', '#games');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchGame = (game: GameId) => {
    setActiveGame(game);
    setCurrentView('games');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenWorksheet = (id: WorksheetId) => {
    setActiveWorksheet(id);
    setCurrentView('worksheets');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRecordScore = (gameId: GameId, score: number, total: number) => {
    const today = getTodayIso();
    const updated = updateBestScore(scoresRef.current, gameId, score, total, today);
    setScores(updated);
    try {
      window.localStorage.setItem(STORAGE_KEYS.scores, JSON.stringify(updated));
    } catch {
      // Ignore
    }

    const updatedEntry = updated[gameId];
    if (user && updatedEntry) {
      void (async () => {
        try {
          await upsertCloudGameProgress(user.uid, gameId, updatedEntry);
          await updateAccountStats(user.uid, updated, dailyDateRef.current);
        } catch (err) {
          console.error('Cloud score save error:', err);
        }
      })();
    }
  };

  const handleDailyComplete = () => {
    const today = getTodayIso();
    setDailyCompletedDate(today);
    try {
      window.localStorage.setItem(STORAGE_KEYS.dailyDate, today);
    } catch {
      // Ignore
    }
    if (user) {
      void updateAccountStats(user.uid, scoresRef.current, today).catch((err) => {
        console.error('Cloud daily sync error:', err);
      });
    }
  };

  const handleNewsletterSubscribe = (email: string | null) => {
    setSubscribedEmail(email);
    try {
      if (email) {
        window.localStorage.setItem(STORAGE_KEYS.newsletter, email);
      } else {
        window.localStorage.removeItem(STORAGE_KEYS.newsletter);
      }
    } catch {
      // Ignore
    }
  };

  const handleStudioAgeChange = useCallback((age: StudioAgeGroup) => {
    setStudioProgress((prev) => setStudioAgeGroup(prev, age));
  }, []);

  const handleFineMotorComplete = useCallback(
    (activityId: string, difficulty: GameDifficulty, stars = 3) => {
      setStudioProgress((prev) => recordFineMotorCompletion(prev, activityId, difficulty, stars));
    },
    []
  );

  const handleHandwritingPractice = useCallback(
    (script: HandwritingScriptTab, item: string, stars = 2) => {
      setStudioProgress((prev) => recordHandwritingPractice(prev, script, item, stars));
    },
    []
  );

  const handleRhymePlayed = useCallback((rhymeId: string) => {
    setStudioProgress((prev) => recordRhymePlayed(prev, rhymeId));
  }, []);

  const handleBlackboardSession = useCallback(() => {
    setStudioProgress((prev) => recordBlackboardSession(prev));
  }, []);

  const handleOpenAccount = useCallback((tab: 'login' | 'signup' = 'login') => {
    setAccountModalTab(tab);
    setAccountModalOpen(true);
  }, []);

  const handleUpdateDisplayName = useCallback(
    async (nextName: string): Promise<boolean> => {
      if (!user) return false;
      try {
        const cleanName = await updateAccountDisplayName(
          user.uid,
          nextName,
          accountProfile?.photoURL ?? user.photoURL ?? ''
        );
        setAccountProfile((prev) => (prev ? { ...prev, displayName: cleanName } : prev));
        return true;
      } catch (err) {
        console.error('Display name update error:', err);
        return false;
      }
    },
    [user, accountProfile?.photoURL]
  );

  const handleResetProgress = useCallback(async () => {
    setScores({});
    setDailyCompletedDate('');
    try {
      window.localStorage.removeItem(STORAGE_KEYS.scores);
      window.localStorage.removeItem(STORAGE_KEYS.dailyDate);
    } catch {
      // Ignore
    }
    if (user) {
      try {
        await clearCloudGameProgress(user.uid);
        setAccountProfile((prev) =>
          prev
            ? { ...prev, totalStars: 0, gamesCompletedCount: 0, dailyCompletedDate: '' }
            : prev
        );
      } catch (err) {
        console.error('Cloud reset error:', err);
      }
    }
  }, [user]);

  const handleSignOut = useCallback(async () => {
    await signOutAccount();
    setAccountProfile(null);
    setAccountModalOpen(false);
  }, [signOutAccount]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#1E293B]">
      <a
        href="#main-content"
        className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-slate-900 focus:text-white focus:font-bold"
      >
        Skip to main content
      </a>

      <Header
        currentView={currentView}
        language={language}
        isSignedIn={Boolean(user)}
        userName={accountProfile?.displayName || user?.displayName}
        userPhotoURL={accountProfile?.photoURL || user?.photoURL}
        onNavigate={navigate}
        onLanguageChange={handleLanguageChange}
        onStartLearning={handleStartLearning}
        onOpenAccount={handleOpenAccount}
      />

      <main id="main-content" className="flex-1">
        {currentView === 'home' && (
          <HomePage
            language={language}
            scores={scores}
            dailyCompleted={dailyCompleted}
            subscribedEmail={subscribedEmail}
            onStartLearning={handleStartLearning}
            onSelectCategory={handleSelectCategoryFromHome}
            onOpenWorldCategory={handleOpenWorldCategory}
            onLaunchGame={handleLaunchGame}
            onOpenWorksheet={handleOpenWorksheet}
            onOpenWorksheetsLibrary={() => navigate('worksheets')}
            onOpenGamesHub={handleStartLearning}
            onOpenParentZone={() => navigate('parents')}
            onNavigate={navigate}
            onDailyComplete={handleDailyComplete}
            onNewsletterSubscribe={handleNewsletterSubscribe}
          />
        )}

        <Suspense fallback={<ViewLoadingFallback language={language} />}>
          {currentView === 'games' && (
            <GamesHub
              language={language}
              activeGame={activeGame}
              selectedCategory={selectedCategory}
              scores={scores}
              onSelectCategory={setSelectedCategory}
              onLaunchGame={handleLaunchGame}
              onExitGame={() => setActiveGame(null)}
              onRecordScore={handleRecordScore}
            />
          )}

          {currentView === 'worksheets' && (
            <WorksheetsLibrary
              language={language}
              activeWorksheet={activeWorksheet}
              onSelectWorksheet={setActiveWorksheet}
              onLaunchGame={handleLaunchGame}
            />
          )}

          {currentView === 'world-explorer' && (
            <MyWorldExplorer
              language={language}
              initialCategoryId={worldExplorerCategory}
              onCategoryChange={setWorldExplorerCategory}
              onGoHome={() => navigate('home')}
            />
          )}

          {currentView === 'little-hands' && (
            <LittleHandsStudio
              language={language}
              progress={studioProgress}
              onChangeAgeGroup={handleStudioAgeChange}
              onCompleteActivity={handleFineMotorComplete}
            />
          )}

          {currentView === 'handwriting' && (
            <HandwritingStudio
              language={language}
              progress={studioProgress}
              onChangeAgeGroup={handleStudioAgeChange}
              onRecordPractice={handleHandwritingPractice}
            />
          )}

          {currentView === 'rhymes' && (
            <RhymesCornerStudio
              language={language}
              progress={studioProgress}
              onChangeAgeGroup={handleStudioAgeChange}
              onRecordRhyme={handleRhymePlayed}
            />
          )}

          {currentView === 'blackboard' && (
            <MyBlackboardStudio
              language={language}
              progress={studioProgress}
              onChangeAgeGroup={handleStudioAgeChange}
              onRecordBlackboard={handleBlackboardSession}
            />
          )}

          {currentView === 'parents' && (
            <ParentZone
              language={language}
              studioProgress={studioProgress}
              scores={scores}
              onOpenWorksheets={() => navigate('worksheets')}
              onOpenGames={handleStartLearning}
              onLaunchGame={handleLaunchGame}
              onOpenWorksheet={handleOpenWorksheet}
              onNavigate={navigate}
              onChangeStudioAge={handleStudioAgeChange}
            />
          )}

          {(currentView === 'about' ||
            currentView === 'contact' ||
            currentView === 'privacy' ||
            currentView === 'terms') && (
            <InfoPages language={language} page={currentView} />
          )}
        </Suspense>
      </main>

      <Footer
        language={language}
        onNavigate={navigate}
        onLanguageChange={handleLanguageChange}
      />

      {accountModalOpen && (
        <Suspense fallback={null}>
          <AccountModal
            open={accountModalOpen}
            initialTab={accountModalTab}
            language={language}
            user={user}
            profile={accountProfile}
            scores={scores}
            dailyCompleted={dailyCompleted}
            authBusy={authBusy}
            syncing={syncingAccount}
            authError={authError}
            authErrorDetails={authErrorDetails}
            isInIframe={isInIframe}
            onClose={() => setAccountModalOpen(false)}
            onSignInWithGoogle={() => signInWithGoogle(language)}
            onSignOut={handleSignOut}
            onUpdateDisplayName={handleUpdateDisplayName}
            onLanguageChange={handleLanguageChange}
            onResetProgress={handleResetProgress}
            onClearError={clearAuthError}
          />
        </Suspense>
      )}
    </div>
  );
}
