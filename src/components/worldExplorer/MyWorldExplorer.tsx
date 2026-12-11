import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Gamepad2,
  Home,
  ShieldAlert,
  ShieldCheck,
  Star,
  Volume2,
  X,
} from 'lucide-react';
import { Language } from '../../types/learning';
import {
  pickWorldText,
  WorldActivityType,
  WorldAgeLevel,
  WorldCategoryId,
  WorldLanguageText,
  WorldLearningItem,
} from '../../types/worldExplorer';
import {
  AGE_LEVEL_META,
  ALL_WORLD_ITEMS,
  getCategoryItems,
  getCategoryMeta,
  WORLD_ACTIVITY_LIST,
  WORLD_CATEGORIES,
} from '../../data/worldExplorer';
import {
  loadWorldExplorerProgress,
  makeActivityProgressKey,
  recordCompletedActivity,
  recordExploredItem,
  updatePreferredAgeLevel,
} from '../../utils/worldExplorerProgress';
import { playGentleTone, speakText } from '../../utils/speechAndAudio';
import { ExplorerGuideMascot, WorldCategoryIllustration } from './WorldExplorerArtwork';
import { WorldItemPicture } from './WorldItemArtwork';
import { WorldExplorerActivityRunner } from './WorldExplorerActivityRunner';

interface MyWorldExplorerProps {
  language: Language;
  initialCategoryId?: WorldCategoryId | null;
  onCategoryChange?: (categoryId: WorldCategoryId | null) => void;
  onGoHome: () => void;
}

const COPY: Record<string, WorldLanguageText> = {
  title: {
    en: 'My World Explorer',
    hi: 'मेरी दुनिया एक्सप्लोरर',
    as: 'মোৰ জগত এক্সপ্ল’ৰাৰ',
    bn: 'আমার জগৎ এক্সপ্লোরার',
  },
  subtitle: {
    en: 'Discover fruits, insects, Indian seasons, opposites, animals, safe homes and vehicles in four languages!',
    hi: 'चार भाषाओं में फल-सब्जियाँ, कीट, भारतीय ऋतुएँ, विलोम शब्द, जानवर, सुरक्षित घर और यातायात सीखें!',
    as: 'চাৰি ভাষাত ফল-পাচলি, পোক-পতংগ, ভাৰতীয় ঋতু, বিপৰীত শব্দ, প্ৰাণী, ঘৰ আৰু যাতায়াত শিকক!',
    bn: 'চার ভাষায় ফল-সবজি, পোকামাকড়, ভারতীয় ঋতু, বিপরীত শব্দ, প্রাণী, নিরাপদ বাড়ি ও যানবাহন শেখো!',
  },
  guideLine: {
    en: 'Hi Explorer! Pick your age level and choose any colourful world below to start discovering.',
    hi: 'नमस्ते नन्हे खोजकर्ता! अपनी आयु चुनें और नीचे किसी भी रंगीन दुनिया की सैर शुरू करें।',
    as: 'নমস্কাৰ কণমানি! তোমাৰ বয়স বাছি লোৱা আৰু তলৰ যিকোনো ৰঙীন জগতত ভ্ৰমণ আৰম্ভ কৰা।',
    bn: 'হ্যালো ছোট্ট বন্ধু! তোমার বয়স বেছে নাও আর নিচের যেকোনো রঙিন জগতে ঘুরে দেখা শুরু করো।',
  },
  home: { en: 'Home', hi: 'होम', as: 'হোম', bn: 'হোম' },
  allWorlds: { en: 'All Worlds', hi: 'सभी दुनिया', as: 'সকলো জগত', bn: 'সব জগৎ' },
  nextWorld: { en: 'Next World', hi: 'अगली दुनिया', as: 'পৰৱৰ্তী জগত', bn: 'পরের জগৎ' },
  ageHeading: {
    en: 'Choose Learning Level',
    hi: 'सीखने का स्तर चुनें',
    as: 'শিকাৰ স্তৰ বাছক',
    bn: 'শেখার স্তর বেছে নাও',
  },
  stars: { en: 'Stars', hi: 'सितारे', as: 'তৰা', bn: 'তারা' },
  discovered: { en: 'Discovered', hi: 'सीखे गए विषय', as: 'শিকা বিষয়', bn: 'শেখা হয়েছে' },
  activitiesDone: { en: 'Activities Done', hi: 'पूरी गतिविधियाँ', as: 'সম্পূৰ্ণ কাৰ্য', bn: 'সম্পন্ন অ্যাক্টিভিটি' },
  itemsLabel: { en: 'items', hi: 'विषय', as: 'বিষয়', bn: 'টি বিষয়' },
  exploreNow: { en: 'Explore', hi: 'खोजें', as: 'চাওক', bn: 'ঘুরে দেখো' },
  tabDiscover: { en: 'Discover Cards', hi: 'चित्र और तथ्य', as: 'ছবি আৰু তথ্য', bn: 'ছবি ও তথ্য' },
  tabActivities: { en: '15 Play Activities', hi: '15 मजेदार गतिविधियाँ', as: '১৫টা খেলা কাৰ্য', bn: '১৫টি মজার অ্যাক্টিভিটি' },
  activitiesShort: { en: 'Play Activities', hi: 'मजेदार गतिविधियाँ', as: 'খেলা কাৰ্য', bn: 'মজার অ্যাক্টিভিটি' },
  allSubgroups: { en: 'All', hi: 'सभी', as: 'সকলো', bn: 'সব' },
  listen: { en: 'Listen', hi: 'सुनें', as: 'শুনক', bn: 'শোনো' },
  play: { en: 'Play', hi: 'खेलें', as: 'খেলক', bn: 'খেলো' },
  completedLabel: { en: 'Done', hi: 'पूरा हुआ', as: 'সম্পূৰ্ণ', bn: 'সম্পন্ন' },
  close: { en: 'Close', hi: 'बंद करें', as: 'বন্ধ কৰক', bn: 'বন্ধ করো' },
  colourLabel: { en: 'Colour', hi: 'रंग', as: 'ৰং', bn: 'রঙ' },
  shapeLabel: { en: 'Shape', hi: 'आकार', as: 'আকৃতি', bn: 'আকার' },
  bodyPartsLabel: { en: 'Body Parts', hi: 'शरीर के अंग', as: 'দেহৰ অংগ', bn: 'দেহের অঙ্গ' },
  habitatLabel: { en: 'Habitat', hi: 'आवास', as: 'বাসস্থান', bn: 'বাসস্থান' },
  lifeCycleLabel: { en: 'Life Cycle', hi: 'जीवन चक्र', as: 'জীৱন চক্ৰ', bn: 'জীবনচক্র' },
  weatherLabel: { en: 'Weather', hi: 'मौसम', as: 'বতৰ', bn: 'আবহাওয়া' },
  clothingLabel: { en: 'What We Wear', hi: 'कपड़े', as: 'সাজপাৰ', bn: 'পোশাক' },
  activitiesLabel: { en: 'Activities', hi: 'गतिविधियाँ', as: 'কাৰ্যকলাপ', bn: 'কাজকর্ম' },
  natureLabel: { en: 'In Nature', hi: 'प्रकृति में बदलाव', as: 'প্ৰকৃতিত পৰিৱৰ্তন', bn: 'প্রকৃতিতে পরিবর্তন' },
  soundLabel: { en: 'Sound', hi: 'आवाज', as: 'মাত / শব্দ', bn: 'ডাক / শব্দ' },
  homeLabel: { en: 'Home', hi: 'घर', as: 'বাহ / ঘৰ', bn: 'বাসা / ঘর' },
  babyLabel: { en: 'Baby Name', hi: 'बच्चे का नाम', as: 'পোৱালিৰ নাম', bn: 'ছানার নাম' },
  foodLabel: { en: 'Favourite Food', hi: 'भोजन', as: 'খাদ্য', bn: 'খাবার' },
  useLabel: { en: 'How It Is Used', hi: 'उपयोग', as: 'ব্যৱহাৰ', bn: 'ব্যবহার' },
  movementLabel: { en: 'How It Moves', hi: 'कैसे चलता है', as: 'কেনেকৈ চলে', bn: 'কীভাবে চলে' },
  safetyHeading: { en: 'Safety Rule', hi: 'सुरक्षा नियम', as: 'সুৰক্ষা নিয়ম', bn: 'নিরাপত্তার নিয়ম' },
  roadSafetyHeading: { en: 'Travel & Road Safety', hi: 'सड़क सुरक्षा नियम', as: 'পথ সুৰক্ষা নিয়ম', bn: 'সড়ক নিরাপত্তা' },
  adultOnlyBadge: {
    en: 'Adults Only — Do Not Touch',
    hi: 'केवल बड़ों के लिए — न छुएँ',
    as: 'কেৱল ডাঙৰৰ বাবে — নুচুবা',
    bn: 'শুধু বড়দের জন্য — ছোঁবে না',
  },
  safeKidBadge: {
    en: 'Safe for Kids',
    hi: 'बच्चों के लिए सुरक्षित',
    as: 'শিশুৰ বাবে নিৰাপদ',
    bn: 'ছোটদের জন্য নিরাপদ',
  },
  helpfulInsect: { en: 'Helpful Insect', hi: 'उपयोगी कीट', as: 'উপকাৰী পোক', bn: 'উপকারী পোকা' },
  harmfulInsect: { en: 'Harmful Insect', hi: 'हानिकारक कीट', as: 'অপকাৰী পোক', bn: 'ক্ষতিকর পোকা' },
  helpfulArachnid: {
    en: 'Arachnid (Not an Insect) · Helpful',
    hi: 'अरैक्निड (कीट नहीं) · उपयोगी',
    as: 'এৰেকনিড (পোক নহয়) · উপকাৰী',
    bn: 'অ্যারাকনিড (পোকা নয়) · উপকারী',
  },
  helpfulSmallCreature: {
    en: 'Small Creature · Helpful',
    hi: 'छोटा जीव · उपयोगी',
    as: 'সৰু জীৱ · উপকাৰী',
    bn: 'ছোট জীব · উপকারী',
  },
  creatureGroupLabel: {
    en: 'Creature Group',
    hi: 'जीव वर्ग',
    as: 'জীৱৰ শ্ৰেণী',
    bn: 'জীবের শ্রেণি',
  },
  groupInsect: {
    en: 'Insect (6 legs)',
    hi: 'कीट (6 पैर)',
    as: 'পোক-পতংগ (৬খন ঠেং)',
    bn: 'পোকা / পতঙ্গ (৬টি পা)',
  },
  groupArachnid: {
    en: 'Arachnid (8 legs — not an insect!)',
    hi: 'अरैक्निड (8 पैर — यह कीट नहीं है!)',
    as: 'এৰেকনিড (৮খন ঠেং — পোক নহয়!)',
    bn: 'অ্যারাকনিড (৮টি পা — এটি পোকা নয়!)',
  },
  groupSmallCreature: {
    en: 'Small Garden Creature (not an insect)',
    hi: 'बगीचे का छोटा जीव (कीट नहीं)',
    as: 'বাগিচাৰ সৰু জীৱ (পোক নহয়)',
    bn: 'বাগানের ছোট জীব (পোকা নয়)',
  },
  fourLanguagesHeading: {
    en: 'In All 4 Languages',
    hi: 'सभी 4 भाषाओं में नाम',
    as: 'চাৰিওটা ভাষাত নাম',
    bn: 'চারটি ভাষায় নাম',
  },
  safetyNoticeHome: {
    en: 'Home Safety Reminder: Children should never operate electrical appliances, sharp tools, gas stoves, or touch cleaning liquids. Always ask a grown-up!',
    hi: 'घरेलू सुरक्षा संदेश: बच्चों को कभी भी बिजली के उपकरण, तेज चाकू-कैंची, गैस चूल्हा या सफाई के रसायन नहीं छूने चाहिए। हमेशा बड़ों की मदद लें!',
    as: 'ঘৰুৱা সুৰক্ষা বাৰ্তা: শিশুৱে কেতিয়াও বিদ্যুৎ সঁজুলি, চোকা কটাৰী-কেঁচী, গেছ চৌকা বা চাফাই দ্ৰব্য চুব নালাগে। সদায় ডাঙৰৰ সহায় ল’বা!',
    bn: 'বাড়ির নিরাপত্তার কথা: ছোটদের কখনোই বৈদ্যুতিক যন্ত্র, ধারালো ছুরি-কাঁচি, গ্যাসের উনুন বা পরিষ্কারক তরল ছোঁয়া উচিত নয়। সবসময় বড়দের সাহায্য নাও!',
  },
};

export function MyWorldExplorer({
  language,
  initialCategoryId = null,
  onCategoryChange,
  onGoHome,
}: MyWorldExplorerProps) {
  const [progress, setProgress] = useState(() => loadWorldExplorerProgress());
  const [activeCategoryId, setActiveCategoryId] = useState<WorldCategoryId | null>(
    initialCategoryId
  );
  const [activeTab, setActiveTab] = useState<'discover' | 'activities'>('discover');
  const [activeSubgroup, setActiveSubgroup] = useState<string>('all');
  const [activeActivity, setActiveActivity] = useState<WorldActivityType | null>(null);
  const [selectedItem, setSelectedItem] = useState<WorldLearningItem | null>(null);

  useEffect(() => {
    if (initialCategoryId && initialCategoryId !== activeCategoryId) {
      setActiveCategoryId(initialCategoryId);
      setActiveSubgroup('all');
      setActiveTab('discover');
      setActiveActivity(null);
      setSelectedItem(null);
    }
  }, [initialCategoryId]);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  const ageLevel = progress.preferredAgeLevel;

  const handleAgeChange = (nextAge: WorldAgeLevel) => {
    setProgress((prev) => updatePreferredAgeLevel(prev, nextAge));
    playGentleTone(540, 0.07);
  };

  const openCategory = (categoryId: WorldCategoryId) => {
    setActiveCategoryId(categoryId);
    onCategoryChange?.(categoryId);
    setActiveSubgroup('all');
    setActiveTab('discover');
    setActiveActivity(null);
    setSelectedItem(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openNextCategory = () => {
    if (!activeCategoryId) return;
    const idx = WORLD_CATEGORIES.findIndex((c) => c.id === activeCategoryId);
    const nextCat = WORLD_CATEGORIES[(idx + 1) % WORLD_CATEGORIES.length];
    openCategory(nextCat.id);
  };

  const openItemDetail = (item: WorldLearningItem) => {
    setSelectedItem(item);
    setProgress((prev) => recordExploredItem(prev, item.id));
    playGentleTone(580, 0.07);
  };

  const activeCategoryMeta = activeCategoryId ? getCategoryMeta(activeCategoryId) : null;
  const categoryItems = useMemo(
    () => (activeCategoryId ? getCategoryItems(activeCategoryId) : []),
    [activeCategoryId]
  );

  const filteredItems = useMemo(() => {
    if (activeSubgroup === 'all') return categoryItems;
    return categoryItems.filter(
      (item) =>
        item.subgroup === activeSubgroup ||
        (item.transportTags && item.transportTags.includes(activeSubgroup))
    );
  }, [activeSubgroup, categoryItems]);

  const handleNextActivity = () => {
    if (!activeActivity) return;
    const idx = WORLD_ACTIVITY_LIST.findIndex((a) => a.type === activeActivity);
    const next = WORLD_ACTIVITY_LIST[(idx + 1) % WORLD_ACTIVITY_LIST.length];
    setActiveActivity(next.type);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      {/* ==================== VIEW 3: ACTIVE INTERACTIVE ACTIVITY ==================== */}
      {activeCategoryId && activeActivity ? (
        <WorldExplorerActivityRunner
          categoryId={activeCategoryId}
          activityType={activeActivity}
          ageLevel={ageLevel}
          language={language}
          onBack={() => setActiveActivity(null)}
          onGoHome={onGoHome}
          onNextActivity={handleNextActivity}
          onComplete={(stars) => {
            setProgress((prev) =>
              recordCompletedActivity(prev, activeCategoryId, activeActivity, ageLevel, stars)
            );
          }}
        />
      ) : activeCategoryId && activeCategoryMeta ? (
        /* ==================== VIEW 2: CATEGORY EXPLORER ==================== */
        <div className="space-y-6">
          {/* Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveCategoryId(null);
                  onCategoryChange?.(null);
                  setSelectedItem(null);
                }}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-slate-900 font-bold text-sm border border-amber-200 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>{pickWorldText(COPY.allWorlds, language)}</span>
              </button>
              <button
                type="button"
                onClick={onGoHome}
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm border border-slate-200 transition-colors cursor-pointer"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
                <span>{pickWorldText(COPY.home, language)}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={openNextCategory}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white font-bold text-sm shadow-xs transition-colors cursor-pointer"
            >
              <span>{pickWorldText(COPY.nextWorld, language)}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Category Banner */}
          <div
            className={`rounded-3xl border-2 ${activeCategoryMeta.bgClass} ${activeCategoryMeta.borderClass} p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center`}
          >
            <div className="md:col-span-8 space-y-3">
              <p className="text-sm font-bold text-slate-600 flex items-center gap-2">
                <span>{activeCategoryMeta.badgeEmoji}</span>
                <span>{pickWorldText(COPY.title, language)}</span>
                <span>·</span>
                <span>
                  {categoryItems.length} {pickWorldText(COPY.itemsLabel, language)}
                </span>
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {pickWorldText(activeCategoryMeta.title, language)}
              </h1>
              <p className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-2xl">
                {pickWorldText(activeCategoryMeta.description, language)}
              </p>

              {/* Age Level Switcher inside Category */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {(['4-5', '5-6', '7-8'] as WorldAgeLevel[]).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => handleAgeChange(lvl)}
                    aria-pressed={ageLevel === lvl}
                    className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                      ageLevel === lvl
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white/90 text-slate-700 border-amber-200 hover:bg-white'
                    }`}
                  >
                    {pickWorldText(AGE_LEVEL_META[lvl].label, language)}
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-4">
              <WorldCategoryIllustration
                categoryId={activeCategoryId}
                className="w-full h-36 sm:h-40 rounded-2xl shadow-xs"
              />
            </div>
          </div>

          {/* Important Home Safety Banner for Things at Home */}
          {activeCategoryId === 'things-at-home' && (
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 flex items-start gap-3 text-rose-950">
              <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-sm font-semibold leading-relaxed">
                {pickWorldText(COPY.safetyNoticeHome, language)}
              </p>
            </div>
          )}

          {/* Discover vs 10 Activities Primary Mode Switch */}
          <div className="flex flex-wrap items-center gap-3 border-b border-amber-200 pb-4">
            <button
              type="button"
              onClick={() => setActiveTab('discover')}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-display font-extrabold text-base transition-colors ${
                activeTab === 'discover'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-amber-200 hover:bg-amber-50'
              }`}
            >
              <BookOpen className="w-5 h-5" aria-hidden="true" />
              <span>
                {pickWorldText(COPY.tabDiscover, language)} ({categoryItems.length})
              </span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('activities')}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl font-display font-extrabold text-base transition-colors ${
                activeTab === 'activities'
                  ? 'bg-[#D94A2B] text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-amber-200 hover:bg-amber-50'
              }`}
            >
              <Gamepad2 className="w-5 h-5" aria-hidden="true" />
              <span>{pickWorldText(COPY.tabActivities, language)}</span>
            </button>
          </div>

          {activeTab === 'discover' ? (
            <div className="space-y-5">
              {/* Subgroup Filters */}
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveSubgroup('all')}
                  aria-pressed={activeSubgroup === 'all'}
                  className={`min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-bold border transition-colors ${
                    activeSubgroup === 'all'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-amber-200 hover:bg-amber-50'
                  }`}
                >
                  {pickWorldText(COPY.allSubgroups, language)} ({categoryItems.length})
                </button>
                {activeCategoryMeta.subgroups.map((sg) => {
                  const count = categoryItems.filter(
                    (i) =>
                      i.subgroup === sg.id || (i.transportTags && i.transportTags.includes(sg.id))
                  ).length;
                  return (
                    <button
                      key={sg.id}
                      type="button"
                      onClick={() => setActiveSubgroup(sg.id)}
                      aria-pressed={activeSubgroup === sg.id}
                      className={`min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-bold border inline-flex items-center gap-1.5 transition-colors ${
                        activeSubgroup === sg.id
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-amber-200 hover:bg-amber-50'
                      }`}
                    >
                      <span aria-hidden="true">{sg.emoji}</span>
                      <span>
                        {pickWorldText(sg.label, language)} ({count})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Discovery Item Cards Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
                {filteredItems.map((item) => {
                  const isExplored = progress.exploredItemIds.includes(item.id);
                  const displayName = item.oppositeWord
                    ? `${pickWorldText(item.name, language)} ↔ ${pickWorldText(item.oppositeWord, language)}`
                    : pickWorldText(item.name, language);

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openItemDetail(item)}
                      className="group text-left bg-white hover:bg-amber-50/70 border-2 border-amber-200/80 hover:border-[#D94A2B] rounded-2xl p-4 flex flex-col justify-between gap-3 transition-all cursor-pointer shadow-2xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <WorldItemPicture
                          itemId={item.id}
                          emoji={item.emoji}
                          secondaryEmoji={item.oppositeEmoji}
                          size="md"
                        />
                        {isExplored && (
                          <CheckCircle2
                            className="w-5 h-5 text-emerald-600 shrink-0"
                            aria-label="Explored"
                          />
                        )}
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-display font-extrabold text-base sm:text-lg text-slate-900 group-hover:text-[#D94A2B] leading-snug">
                          {displayName}
                        </h3>
                        {item.colorName && item.shapeName && (
                          <p className="text-xs text-slate-500 font-medium">
                            {pickWorldText(item.colorName, language)} ·{' '}
                            {pickWorldText(item.shapeName, language)}
                          </p>
                        )}
                        {item.insectRole && (
                          <p
                            className={`text-xs font-bold ${
                              item.creatureClass === 'arachnid'
                                ? 'text-violet-700'
                                : item.insectRole === 'helpful'
                                  ? 'text-emerald-700'
                                  : 'text-rose-700'
                            }`}
                          >
                            {item.creatureClass === 'arachnid'
                              ? pickWorldText(COPY.helpfulArachnid, language)
                              : item.creatureClass === 'small-creature'
                                ? pickWorldText(COPY.helpfulSmallCreature, language)
                                : item.insectRole === 'helpful'
                                  ? pickWorldText(COPY.helpfulInsect, language)
                                  : pickWorldText(COPY.harmfulInsect, language)}
                          </p>
                        )}
                        {item.safetyLevel && (
                          <p
                            className={`text-xs font-bold flex items-center gap-1 ${
                              item.safetyLevel === 'adult-only'
                                ? 'text-rose-700'
                                : 'text-emerald-700'
                            }`}
                          >
                            {item.safetyLevel === 'adult-only' ? (
                              <>
                                <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>{pickWorldText(COPY.adultOnlyBadge, language)}</span>
                              </>
                            ) : (
                              <>
                                <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>{pickWorldText(COPY.safeKidBadge, language)}</span>
                              </>
                            )}
                          </p>
                        )}
                        {item.sound && categoryIdIsAnimal(item.categoryId) && (
                          <p className="text-xs text-slate-600 font-medium truncate">
                            🔊 {pickWorldText(item.sound, language)}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            /* 10 Reusable Activities Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {WORLD_ACTIVITY_LIST.map((activity) => {
                const doneKey = makeActivityProgressKey(activeCategoryId, activity.type, ageLevel);
                const isDone = progress.completedActivities.includes(doneKey);

                return (
                  <button
                    key={activity.type}
                    type="button"
                    onClick={() => {
                      setActiveActivity(activity.type);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-left bg-white hover:bg-amber-50/70 border-2 border-amber-200 hover:border-[#D94A2B] rounded-2xl p-5 flex flex-col justify-between gap-4 transition-all cursor-pointer shadow-2xs"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-4xl leading-none" aria-hidden="true">
                          {activity.emoji}
                        </span>
                        {isDone && (
                          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-emerald-700">
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            <span>{pickWorldText(COPY.completedLabel, language)}</span>
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-lg font-extrabold text-slate-900">
                        {pickWorldText(activity.title, language)}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {pickWorldText(activity.shortDesc, language)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-amber-100 text-sm font-extrabold text-[#D94A2B]">
                      <span>{pickWorldText(COPY.play, language)}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Rich Item Detail Modal */}
          {selectedItem && (
            <div
              className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4"
              role="dialog"
              aria-modal="true"
              aria-label={pickWorldText(selectedItem.name, language)}
              onClick={() => setSelectedItem(null)}
            >
              <div
                className="bg-[#FFFDF8] border-2 border-amber-200 rounded-3xl max-w-xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-7 space-y-5 shadow-xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <WorldItemPicture
                      itemId={selectedItem.id}
                      emoji={selectedItem.emoji}
                      secondaryEmoji={selectedItem.oppositeEmoji}
                      size="lg"
                    />
                    <div>
                      <h2 className="font-display text-2xl font-extrabold text-slate-900">
                        {selectedItem.oppositeWord
                          ? `${pickWorldText(selectedItem.name, language)} ↔ ${pickWorldText(selectedItem.oppositeWord, language)}`
                          : pickWorldText(selectedItem.name, language)}
                      </h2>
                      <button
                        type="button"
                        onClick={() =>
                          speakText(
                            selectedItem.oppositeWord
                              ? `${pickWorldText(selectedItem.name, language)}, ${pickWorldText(selectedItem.oppositeWord, language)}`
                              : pickWorldText(selectedItem.name, language),
                            language,
                            0.9
                          )
                        }
                        className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 text-xs font-bold transition-colors"
                      >
                        <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{pickWorldText(COPY.listen, language)}</span>
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    aria-label={pickWorldText(COPY.close, language)}
                    className="min-w-[44px] min-h-[44px] rounded-xl bg-white border border-slate-200 hover:bg-amber-50 flex items-center justify-center text-slate-700 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* All 4 Languages Showcase */}
                <div className="rounded-2xl bg-white border border-amber-200 p-4 space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-wide text-amber-900">
                    {pickWorldText(COPY.fourLanguagesHeading, language)}
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <p className="text-slate-800">
                      <span className="font-bold text-slate-500">EN:</span> {selectedItem.name.en}
                      {selectedItem.oppositeWord ? ` / ${selectedItem.oppositeWord.en}` : ''}
                    </p>
                    <p className="text-slate-800">
                      <span className="font-bold text-slate-500">हिन्दी:</span> {selectedItem.name.hi}
                      {selectedItem.oppositeWord ? ` / ${selectedItem.oppositeWord.hi}` : ''}
                    </p>
                    <p className="text-slate-800">
                      <span className="font-bold text-slate-500">অসমীয়া:</span> {selectedItem.name.as}
                      {selectedItem.oppositeWord ? ` / ${selectedItem.oppositeWord.as}` : ''}
                    </p>
                    <p className="text-slate-800">
                      <span className="font-bold text-slate-500">বাংলা:</span> {selectedItem.name.bn}
                      {selectedItem.oppositeWord ? ` / ${selectedItem.oppositeWord.bn}` : ''}
                    </p>
                  </div>
                </div>

                {/* Fact */}
                <p className="text-base text-slate-800 leading-relaxed font-medium">
                  {pickWorldText(selectedItem.fact, language)}
                </p>

                {/* Category-Specific Educational Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  {selectedItem.creatureClass && (
                    <DetailRow
                      label={pickWorldText(COPY.creatureGroupLabel, language)}
                      value={pickWorldText(
                        selectedItem.creatureClass === 'arachnid'
                          ? COPY.groupArachnid
                          : selectedItem.creatureClass === 'small-creature'
                            ? COPY.groupSmallCreature
                            : COPY.groupInsect,
                        language
                      )}
                    />
                  )}
                  {selectedItem.colorName && (
                    <DetailRow
                      label={pickWorldText(COPY.colourLabel, language)}
                      value={pickWorldText(selectedItem.colorName, language)}
                    />
                  )}
                  {selectedItem.shapeName && (
                    <DetailRow
                      label={pickWorldText(COPY.shapeLabel, language)}
                      value={pickWorldText(selectedItem.shapeName, language)}
                    />
                  )}
                  {selectedItem.bodyParts && (
                    <DetailRow
                      label={pickWorldText(COPY.bodyPartsLabel, language)}
                      value={pickWorldText(selectedItem.bodyParts, language)}
                    />
                  )}
                  {selectedItem.habitat && (
                    <DetailRow
                      label={pickWorldText(COPY.habitatLabel, language)}
                      value={pickWorldText(selectedItem.habitat, language)}
                    />
                  )}
                  {selectedItem.lifeCycle && (
                    <DetailRow
                      label={pickWorldText(COPY.lifeCycleLabel, language)}
                      value={pickWorldText(selectedItem.lifeCycle, language)}
                    />
                  )}
                  {selectedItem.weatherType && (
                    <DetailRow
                      label={pickWorldText(COPY.weatherLabel, language)}
                      value={pickWorldText(selectedItem.weatherType, language)}
                    />
                  )}
                  {selectedItem.clothing && (
                    <DetailRow
                      label={pickWorldText(COPY.clothingLabel, language)}
                      value={pickWorldText(selectedItem.clothing, language)}
                    />
                  )}
                  {selectedItem.activities && (
                    <DetailRow
                      label={pickWorldText(COPY.activitiesLabel, language)}
                      value={pickWorldText(selectedItem.activities, language)}
                    />
                  )}
                  {selectedItem.natureChange && (
                    <DetailRow
                      label={pickWorldText(COPY.natureLabel, language)}
                      value={pickWorldText(selectedItem.natureChange, language)}
                    />
                  )}
                  {selectedItem.sound && (
                    <DetailRow
                      label={pickWorldText(COPY.soundLabel, language)}
                      value={pickWorldText(selectedItem.sound, language)}
                    />
                  )}
                  {selectedItem.home && (
                    <DetailRow
                      label={pickWorldText(COPY.homeLabel, language)}
                      value={pickWorldText(selectedItem.home, language)}
                    />
                  )}
                  {selectedItem.baby && (
                    <DetailRow
                      label={pickWorldText(COPY.babyLabel, language)}
                      value={pickWorldText(selectedItem.baby, language)}
                    />
                  )}
                  {selectedItem.food && (
                    <DetailRow
                      label={pickWorldText(COPY.foodLabel, language)}
                      value={pickWorldText(selectedItem.food, language)}
                    />
                  )}
                  {selectedItem.useInfo && (
                    <DetailRow
                      label={pickWorldText(COPY.useLabel, language)}
                      value={pickWorldText(selectedItem.useInfo, language)}
                    />
                  )}
                  {selectedItem.movement && (
                    <DetailRow
                      label={pickWorldText(COPY.movementLabel, language)}
                      value={pickWorldText(selectedItem.movement, language)}
                    />
                  )}
                </div>

                {/* Safety Guidance (Things at Home & Transport) */}
                {selectedItem.safetyNote && (
                  <div
                    className={`rounded-2xl p-4 border text-sm space-y-1 ${
                      selectedItem.safetyLevel === 'adult-only'
                        ? 'bg-rose-50 border-rose-300 text-rose-950'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    }`}
                  >
                    <p className="font-extrabold flex items-center gap-1.5">
                      {selectedItem.safetyLevel === 'adult-only' ? (
                        <ShieldAlert className="w-4 h-4 text-rose-600" aria-hidden="true" />
                      ) : (
                        <ShieldCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                      )}
                      <span>
                        {pickWorldText(COPY.safetyHeading, language)} —{' '}
                        {selectedItem.safetyLevel === 'adult-only'
                          ? pickWorldText(COPY.adultOnlyBadge, language)
                          : pickWorldText(COPY.safeKidBadge, language)}
                      </span>
                    </p>
                    <p className="leading-relaxed">
                      {pickWorldText(selectedItem.safetyNote, language)}
                    </p>
                  </div>
                )}

                {selectedItem.roadSafety && (
                  <div className="rounded-2xl p-4 bg-sky-50 border border-sky-200 text-sky-950 text-sm space-y-1">
                    <p className="font-extrabold">
                      🚦 {pickWorldText(COPY.roadSafetyHeading, language)}
                    </p>
                    <p className="leading-relaxed">
                      {pickWorldText(selectedItem.roadSafety, language)}
                    </p>
                  </div>
                )}

                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors"
                  >
                    {pickWorldText(COPY.close, language)}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* ==================== VIEW 1: COLOURFUL MY WORLD EXPLORER LANDING ==================== */
        <div className="space-y-8">
          {/* Top Back-to-Home Control */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white hover:bg-amber-50 border border-amber-200 text-slate-800 font-bold text-sm transition-colors"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>{pickWorldText(COPY.home, language)}</span>
            </button>

            <div className="flex items-center gap-4 text-sm font-bold text-slate-700">
              <span className="inline-flex items-center gap-1.5 text-amber-800">
                <Star className="w-4 h-4 text-amber-500 fill-amber-400" aria-hidden="true" />
                <span>
                  {progress.stars} {pickWorldText(COPY.stars, language)}
                </span>
              </span>
              <span className="hidden sm:inline text-slate-400">·</span>
              <span className="hidden sm:inline text-slate-700">
                {progress.exploredItemIds.length}/{ALL_WORLD_ITEMS.length}{' '}
                {pickWorldText(COPY.discovered, language)}
              </span>
            </div>
          </div>

          {/* Friendly Hero with Cartoon Explorer Guide */}
          <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-[#FFFDF8] to-sky-50 border-2 border-amber-200/90 p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-xs">
            <div className="lg:col-span-8 space-y-4">
              <p className="inline-flex items-center gap-2 text-sm font-extrabold text-[#D94A2B] tracking-wide uppercase">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>
                  7 {pickWorldText(COPY.allWorlds, language)} · {ALL_WORLD_ITEMS.length}{' '}
                  {pickWorldText(COPY.itemsLabel, language)} · {WORLD_ACTIVITY_LIST.length}{' '}
                  {pickWorldText(COPY.activitiesShort, language)}
                </span>
              </p>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                {pickWorldText(COPY.title, language)}
              </h1>

              <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
                {pickWorldText(COPY.subtitle, language)}
              </p>

              {/* Learning Progression Level Selector */}
              <div className="pt-2 space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
                  {pickWorldText(COPY.ageHeading, language)}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {(['4-5', '5-6', '7-8'] as WorldAgeLevel[]).map((lvl) => {
                    const active = ageLevel === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => handleAgeChange(lvl)}
                        aria-pressed={active}
                        className={`text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                          active
                            ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                            : 'bg-white border-amber-200 hover:border-amber-400 text-slate-900'
                        }`}
                      >
                        <span className="block font-display font-extrabold text-base">
                          {pickWorldText(AGE_LEVEL_META[lvl].label, language)}
                        </span>
                        <span
                          className={`block text-xs mt-0.5 leading-snug ${
                            active ? 'text-amber-200' : 'text-slate-600'
                          }`}
                        >
                          {pickWorldText(AGE_LEVEL_META[lvl].focus, language)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center text-center gap-3">
              <ExplorerGuideMascot className="w-36 h-36 sm:w-44 sm:h-44" />
              <div className="bg-white/95 border border-amber-200 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 max-w-xs shadow-2xs">
                “{pickWorldText(COPY.guideLine, language)}”
              </div>
            </div>
          </div>

          {/* 7 Large Illustrated Category Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WORLD_CATEGORIES.map((category) => {
              const items = getCategoryItems(category.id);
              const exploredCount = items.filter((item) =>
                progress.exploredItemIds.includes(item.id)
              ).length;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => openCategory(category.id)}
                  className={`group text-left rounded-3xl border-2 ${category.bgClass} ${category.borderClass} hover:border-[#D94A2B] p-5 flex flex-col justify-between gap-4 transition-all hover:-translate-y-0.5 shadow-2xs hover:shadow-md cursor-pointer`}
                >
                  <div className="space-y-4">
                    <WorldCategoryIllustration
                      categoryId={category.id}
                      className="w-full h-36 rounded-2xl"
                    />
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-600">
                        <span>
                          {items.length} {pickWorldText(COPY.itemsLabel, language)}
                        </span>
                        {exploredCount > 0 && (
                          <span className="text-emerald-700">
                            ✓ {exploredCount}/{items.length}
                          </span>
                        )}
                      </div>
                      <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900 group-hover:text-[#D94A2B] transition-colors">
                        {pickWorldText(category.title, language)}
                      </h2>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {pickWorldText(category.description, language)}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-black/5 flex items-center justify-between text-sm font-extrabold text-slate-900 group-hover:text-[#D94A2B]">
                    <span>{pickWorldText(COPY.exploreNow, language)}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white border border-amber-200/80 p-3">
      <p className="text-xs font-extrabold uppercase tracking-wide text-amber-800">{label}</p>
      <p className="text-slate-800 font-semibold mt-0.5 leading-snug">{value}</p>
    </div>
  );
}

function categoryIdIsAnimal(categoryId: WorldCategoryId): boolean {
  return categoryId === 'animals' || categoryId === 'transport';
}
