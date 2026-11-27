import React, { useEffect, useState } from 'react';
import {
  CategoryId,
  GameId,
  Language,
  ScoreMap,
  ViewId,
  WorksheetId,
} from './types/learning';
import { TRANSLATIONS } from './i18n/translations';
import { updateBestScore } from './utils/gameLogic';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { GamesHub } from './components/GamesHub';
import { WorksheetsLibrary } from './components/WorksheetsLibrary';
import { ParentZone } from './components/ParentZone';
import { InfoPages } from './components/InfoPages';

const STORAGE_KEYS = {
  lang: 'littlesteps_lang',
  scores: 'littlesteps_scores',
  dailyDate: 'littlesteps_daily_date',
  newsletter: 'littlesteps_newsletter_email',
};

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.lang);
    if (saved === 'en' || saved === 'hi' || saved === 'as') return saved;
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

function readInitialDailyDone(): boolean {
  try {
    const today = new Date().toISOString().slice(0, 10);
    return window.localStorage.getItem(STORAGE_KEYS.dailyDate) === today;
  } catch {
    return false;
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
    'about',
    'contact',
    'privacy',
    'terms',
  ];
  return valid.includes(hash) ? hash : 'home';
}

export default function App() {
  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const [currentView, setCurrentView] = useState<ViewId>(parseHashView);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [activeWorksheet, setActiveWorksheet] = useState<WorksheetId | null>(null);
  const [scores, setScores] = useState<ScoreMap>(readInitialScores);
  const [dailyCompleted, setDailyCompleted] = useState<boolean>(readInitialDailyDone);
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(readInitialNewsletter);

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
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (view: ViewId) => {
    setCurrentView(view);
    setActiveGame(null);
    setActiveWorksheet(null);
    if (view !== 'games') {
      setSelectedCategory('all');
    }
    const targetHash = view === 'home' ? '' : `#${view}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    const today = new Date().toISOString().slice(0, 10);
    setScores((prev) => {
      const updated = updateBestScore(prev, gameId, score, total, today);
      try {
        window.localStorage.setItem(STORAGE_KEYS.scores, JSON.stringify(updated));
      } catch {
        // Ignore
      }
      return updated;
    });
  };

  const handleDailyComplete = () => {
    setDailyCompleted(true);
    try {
      const today = new Date().toISOString().slice(0, 10);
      window.localStorage.setItem(STORAGE_KEYS.dailyDate, today);
    } catch {
      // Ignore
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
        onNavigate={navigate}
        onLanguageChange={setLanguage}
        onStartLearning={handleStartLearning}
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
            onLaunchGame={handleLaunchGame}
            onOpenWorksheet={handleOpenWorksheet}
            onOpenWorksheetsLibrary={() => navigate('worksheets')}
            onOpenGamesHub={handleStartLearning}
            onOpenParentZone={() => navigate('parents')}
            onDailyComplete={handleDailyComplete}
            onNewsletterSubscribe={handleNewsletterSubscribe}
          />
        )}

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
          />
        )}

        {currentView === 'parents' && (
          <ParentZone
            language={language}
            onOpenWorksheets={() => navigate('worksheets')}
            onOpenGames={handleStartLearning}
          />
        )}

        {(currentView === 'about' ||
          currentView === 'contact' ||
          currentView === 'privacy' ||
          currentView === 'terms') && (
          <InfoPages language={language} page={currentView} />
        )}
      </main>

      <Footer
        language={language}
        onNavigate={navigate}
        onLanguageChange={setLanguage}
      />
    </div>
  );
}
