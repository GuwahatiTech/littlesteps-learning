import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Music,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Turtle,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Language, tText } from '../../types/learning';
import { getRhymesByLanguage, RhymeItem } from '../../data/rhymesCatalog';
import {
  ENCOURAGING_MESSAGES,
  StudioAgeGroup,
  StudioProgress,
} from '../../utils/studioProgress';
import {
  getAudioPlaybackCapability,
  playGentleTone,
  setAudioMuted,
  speakText,
} from '../../utils/speechAndAudio';
import { StudioProgressBanner } from './StudioProgressBanner';

interface RhymesCornerStudioProps {
  language: Language;
  progress: StudioProgress;
  onChangeAgeGroup: (age: StudioAgeGroup) => void;
  onRecordRhyme: (rhymeId: string) => void;
}

function RhymeSceneBackdrop({ theme, emoji }: { theme: RhymeItem['sceneTheme']; emoji: string }) {
  const palette: Record<RhymeItem['sceneTheme'], { skyTop: string; skyBot: string; hill: string }> = {
    night: { skyTop: '#312E81', skyBot: '#4F46E5', hill: '#1E1B4B' },
    meadow: { skyTop: '#BAE6FD', skyBot: '#FEF9C3', hill: '#86EFAC' },
    water: { skyTop: '#E0F2FE', skyBot: '#BAE6FD', hill: '#38BDF8' },
    rain: { skyTop: '#CBD5E1', skyBot: '#E0F2FE', hill: '#6EE7B7' },
    school: { skyTop: '#FEF3C7', skyBot: '#FFEDD5', hill: '#FDBA74' },
    farm: { skyTop: '#FEF9C3', skyBot: '#DCFCE7', hill: '#4ADE80' },
    garden: { skyTop: '#FCE7F3', skyBot: '#FEF9C3', hill: '#86EFAC' },
  };
  const colors = palette[theme];
  const isNight = theme === 'night';

  return (
    <div className="relative rounded-3xl overflow-hidden border border-slate-200/80 h-44 sm:h-52 flex items-center justify-center">
      <svg viewBox="0 0 600 220" className="absolute inset-0 w-full h-full" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={`bg-${theme}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={colors.skyTop} />
            <stop offset="100%" stopColor={colors.skyBot} />
          </linearGradient>
        </defs>
        <rect width="600" height="220" fill={`url(#bg-${theme})`} />
        {isNight ? (
          <>
            <circle cx="88" cy="54" r="22" fill="#FEF08A" />
            <circle cx="170" cy="42" r="3" fill="#FFFFFF" />
            <circle cx="480" cy="48" r="4" fill="#FEF08A" />
            <circle cx="520" cy="86" r="2.5" fill="#FFFFFF" />
            <circle cx="380" cy="34" r="3" fill="#FFFFFF" />
          </>
        ) : (
          <>
            <circle cx="520" cy="52" r="26" fill="#FDE047" opacity="0.9" />
            <ellipse cx="140" cy="58" rx="44" ry="18" fill="#FFFFFF" opacity="0.75" />
            <ellipse cx="410" cy="70" rx="38" ry="15" fill="#FFFFFF" opacity="0.7" />
          </>
        )}
        <path d="M 0 170 Q 150 130 300 165 T 600 155 L 600 220 L 0 220 Z" fill={colors.hill} opacity="0.9" />
      </svg>
      <div className="relative z-10 w-24 h-24 rounded-3xl bg-white/90 shadow-md flex items-center justify-center text-6xl">
        {emoji}
      </div>
    </div>
  );
}

export function RhymesCornerStudio({
  language,
  progress,
  onChangeAgeGroup,
  onRecordRhyme,
}: RhymesCornerStudioProps) {
  const [rhymeLang, setRhymeLang] = useState<Language>(language);
  const rhymes = useMemo(() => getRhymesByLanguage(rhymeLang), [rhymeLang]);
  const [activeIndex, setActiveIndex] = useState(0);

  // Player state
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [slowMode, setSlowMode] = useState(false);
  const [singAlongMode, setSingAlongMode] = useState(false); // Melody + highlighted words without voice so child sings!
  const [fullScreen, setFullScreen] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [activeWordIdx, setActiveWordIdx] = useState(-1);
  const [completedBanner, setCompletedBanner] = useState(false);
  const [audioCap, setAudioCap] = useState(() => getAudioPlaybackCapability());
  const [actualAudioPlaying, setActualAudioPlaying] = useState(false);

  const timersRef = useRef<number[]>([]);
  const repeatRef = useRef(repeat);
  const slowModeRef = useRef(slowMode);
  const singAlongRef = useRef(singAlongMode);
  const activeLineRef = useRef(activeLineIdx);

  repeatRef.current = repeat;
  slowModeRef.current = slowMode;
  singAlongRef.current = singAlongMode;
  activeLineRef.current = activeLineIdx;

  const activeRhyme = rhymes[activeIndex % rhymes.length] ?? rhymes[0];

  const refreshAudioCap = useCallback(() => {
    const cap = getAudioPlaybackCapability();
    setAudioCap(cap);
    return cap;
  }, []);

  const clearTimersAndSpeech = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }, []);

  const stopPlayback = useCallback(
    (preservePausePosition = false) => {
      clearTimersAndSpeech();
      setIsPlaying(false);
      setActualAudioPlaying(false);
      setIsPaused(preservePausePosition);
    },
    [clearTimersAndSpeech]
  );

  useEffect(() => {
    return () => clearTimersAndSpeech();
  }, [clearTimersAndSpeech]);

  // Escape exits full-screen cleanly
  useEffect(() => {
    if (!fullScreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullScreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullScreen]);

  // Keep mute status synced if changed from header or another tab
  useEffect(() => {
    const onFocus = () => refreshAudioCap();
    window.addEventListener('focus', onFocus);
    window.addEventListener('storage', onFocus);
    return () => {
      window.removeEventListener('focus', onFocus);
      window.removeEventListener('storage', onFocus);
    };
  }, [refreshAudioCap]);

  // Stop when switching poem
  useEffect(() => {
    stopPlayback(false);
    setActiveLineIdx(0);
    setActiveWordIdx(-1);
    setCompletedBanner(false);
  }, [activeRhyme.id, stopPlayback]);

  const scheduleRhymePlayback = useCallback(
    (startLine = 0, overrides?: { slow?: boolean; singAlong?: boolean }) => {
      clearTimersAndSpeech();
      const cap = refreshAudioCap();
      const useSlow = overrides?.slow ?? slowModeRef.current;
      const useSingAlong = overrides?.singAlong ?? singAlongRef.current;

      setIsPlaying(true);
      setIsPaused(false);
      setCompletedBanner(false);
      onRecordRhyme(activeRhyme.id);

      const speedFactor = useSlow ? 1.4 : 1.0;
      const wordStepMs = Math.round(460 * speedFactor);
      let cursorMs = 0;

      const remainingLines = activeRhyme.lines.slice(startLine);
      const estimatedMs = Math.max(
        4000,
        remainingLines.reduce((sum, l) => sum + l.split(/\s+/).length * wordStepMs + 420, 0)
      );

      // Schedule gentle music-box melody notes alongside lyrics only when sound is enabled & supported
      let melodyScheduled = false;
      if (!cap.muted && cap.webAudioSupported && activeRhyme.melody.length > 0) {
        melodyScheduled = true;
        let noteTimeMs = 0;
        const beatMs = Math.round(420 * speedFactor);
        let noteIdx = 0;
        while (noteTimeMs < estimatedMs && noteIdx < 96) {
          const note = activeRhyme.melody[noteIdx % activeRhyme.melody.length];
          const scheduledMs = noteTimeMs;
          const durMs = Math.max(140, Math.round(note.beats * beatMs * 0.85));
          const tId = window.setTimeout(() => {
            if (note.freq > 0) {
              playGentleTone(note.freq, durMs);
            }
          }, scheduledMs);
          timersRef.current.push(tId);
          noteTimeMs += Math.round(note.beats * beatMs);
          noteIdx += 1;
        }
      }

      const voiceScheduled = !cap.muted && !useSingAlong && cap.speechSupported;
      setActualAudioPlaying(melodyScheduled || voiceScheduled);

      // Schedule synchronized line + word highlighting and optional read-along voice
      for (let li = startLine; li < activeRhyme.lines.length; li += 1) {
        const line = activeRhyme.lines[li];
        const words = line.split(/\s+/).filter(Boolean);
        const lineStartMs = cursorMs;

        const lineTimer = window.setTimeout(() => {
          setActiveLineIdx(li);
          setActiveWordIdx(0);
          if (!singAlongRef.current && cap.speechSupported && !getAudioPlaybackCapability().muted) {
            speakText(line, activeRhyme.language, useSlow ? 0.72 : 0.92);
          }
        }, lineStartMs);
        timersRef.current.push(lineTimer);

        words.forEach((_, wi) => {
          const wTimer = window.setTimeout(() => {
            setActiveLineIdx(li);
            setActiveWordIdx(wi);
          }, lineStartMs + wi * wordStepMs);
          timersRef.current.push(wTimer);
        });

        cursorMs += Math.max(1500, words.length * wordStepMs + 380);
      }

      const endTimer = window.setTimeout(() => {
        if (repeatRef.current) {
          scheduleRhymePlayback(0);
        } else {
          setIsPlaying(false);
          setIsPaused(false);
          setActualAudioPlaying(false);
          setActiveLineIdx(0);
          setActiveWordIdx(-1);
          setCompletedBanner(true);
        }
      }, cursorMs + 250);
      timersRef.current.push(endTimer);
    },
    [activeRhyme, clearTimersAndSpeech, onRecordRhyme, refreshAudioCap]
  );

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopPlayback(true);
    } else if (isPaused) {
      scheduleRhymePlayback(activeLineRef.current);
    } else {
      scheduleRhymePlayback(0);
    }
  };

  const handleRestart = () => {
    scheduleRhymePlayback(0);
  };

  const handleToggleMute = () => {
    const nextMuted = !audioCap.muted;
    setAudioMuted(nextMuted);
    const updated = refreshAudioCap();
    if (nextMuted) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
      setActualAudioPlaying(false);
    } else if (isPlaying && updated.canPlayAnySound) {
      scheduleRhymePlayback(activeLineRef.current);
    }
  };

  const handleToggleSlow = () => {
    const next = !slowMode;
    setSlowMode(next);
    if (isPlaying) {
      scheduleRhymePlayback(activeLineRef.current, { slow: next });
    }
  };

  const handleToggleSingAlong = () => {
    const next = !singAlongMode;
    setSingAlongMode(next);
    if (isPlaying) {
      scheduleRhymePlayback(activeLineRef.current, { singAlong: next });
    }
  };

  const handlePrev = () => {
    setActiveIndex((i) => (i - 1 + rhymes.length) % rhymes.length);
  };

  const handleNext = () => {
    setActiveIndex((i) => (i + 1) % rhymes.length);
  };

  // Honest audio status description — never falsely claims audio is playing when idle, muted, or unsupported
  const statusBannerText = (() => {
    if (audioCap.muted) {
      if (isPlaying) {
        return language === 'bn'
          ? 'অডিও মিউট করা আছে — শুধু ভিজ্যুয়াল রিড-অ্যালং হাইলাইট চলছে।'
          : language === 'hi'
          ? 'ऑडियो म्यूट है — केवल विज़ुअल रीड-अलोंग हाइलाइट चल रहा है।'
          : language === 'as'
          ? 'অডিঅ’ মিউট হৈ আছে — কেৱল দৃশ্যমান শব্দ-হাইলাইট চলি আছে।'
          : 'Audio is muted — silent visual Read-Along highlighting only.';
      }
      return language === 'bn'
        ? 'অডিও মিউট করা আছে। শব্দ শুনতে "আনমিউট" চাপো।'
        : language === 'hi'
        ? 'ऑडियो म्यूट है। सुनने के लिए "अनम्यूट" दबाएँ।'
        : language === 'as'
        ? 'অডিঅ’ মিউট হৈ আছে। শুনিবলৈ "আনমিউট" টিপক।'
        : 'Audio is muted. Tap Unmute to hear melody and speech synthesis.';
    }

    if (!audioCap.canPlayAnySound) {
      return language === 'bn'
        ? 'এই ব্রাউজারে অডিও উপলব্ধ নয় — ভিজ্যুয়াল রিড-অ্যালং মোড ব্যবহার করা হচ্ছে।'
        : language === 'hi'
        ? 'इस ब्राउज़र में ऑडियो उपलब्ध नहीं है — केवल विज़ुअल रीड-अलोंग मोड सक्रिय।'
        : language === 'as'
        ? 'এই ব্ৰাউজাৰত অডিঅ’ উপলব্ধ নহয় — দৃশ্যমান পঠন মোড উপলব্ধ।'
        : 'Audio playback is unavailable in this browser — visual Read-Along highlighting only.';
    }

    if (isPlaying && actualAudioPlaying) {
      if (singAlongMode) {
        return language === 'bn'
          ? 'বাজছে (সিং-অ্যালং): মিষ্টি সুর বাজছে — হাইলাইট শব্দ দেখে নিজে গাও!'
          : language === 'hi'
          ? 'चल रहा है (सिंग-अलोंग): मधुर धुन बज रही है — शब्दों के साथ गाएँ!'
          : language === 'as'
          ? 'বাজি আছে (চিং-এলং): মিঠা সুৰ বাজি আছে — শব্দ চাই নিজে গাওক!'
          : 'Playing (Sing-Along): Gentle music-box melody is playing — sing along with the highlighted words!';
      }
      if (audioCap.speechSupported) {
        return language === 'bn'
          ? 'বাজছে: মিষ্টি সুর ও ব্রাউজার রিড-অ্যালং কণ্ঠ (স্পিচ সিন্থেসিস) চালু আছে।'
          : language === 'hi'
          ? 'चल रहा है: मधुर धुन और ब्राउज़र वाचन (स्पीच सिंथेसिस) सक्रिय है।'
          : language === 'as'
          ? 'বাজি আছে: মিঠা সুৰ আৰু ব্ৰাউজাৰ পঠন কণ্ঠ সক্ৰিয় আছে।'
          : 'Playing: Music-box melody + browser speech synthesis Read-Along with word highlighting.';
      }
      return language === 'bn'
        ? 'বাজছে: মিষ্টি সুর ও ভিজ্যুয়াল শব্দ-হাইলাইট (এই ব্রাউজারে ভয়েস সিন্থেসিস নেই)।'
        : language === 'hi'
        ? 'चल रहा है: मधुर धुन और विज़ुअल शब्द-हाइलाइट (वॉइस सिंथेसिस उपलब्ध नहीं)।'
        : language === 'as'
        ? 'বাজি আছে: মিঠা সুৰ আৰু শব্দ-হাইলাইট (ভইচ উপলব্ধ নহয়)।'
        : 'Playing: Music-box melody + visual word highlighting (speech synthesis unavailable).';
    }

    if (isPaused) {
      return language === 'bn'
        ? 'বিরতি দেওয়া হয়েছে — যেখান থেকে থেমেছ সেখান থেকে আবার শুরু করতে "চালিয়ে যাও" চাপো।'
        : language === 'hi'
        ? 'रोका गया है — वहीं से आगे सुनने के लिए "जारी रखें" दबाएँ।'
        : language === 'as'
        ? 'বিৰতি দিয়া হৈছে — আগৰ পৰাই আৰম্ভ কৰিবলৈ "আগবঢ়াওক" টিপক।'
        : 'Paused — tap Resume to continue from this line, or Restart from the beginning.';
    }

    return audioCap.speechSupported
      ? language === 'bn'
        ? 'প্রস্তুত: সুর ও ব্রাউজার স্পিচ সিন্থেসিস শুনতে "চালাও" চাপো।'
        : language === 'hi'
        ? 'तैयार: धुन और वाचन सुनने के लिए "चलाएँ" दबाएँ।'
        : language === 'as'
        ? 'প্ৰস্তুত: সুৰ আৰু পঠন শুনিবলৈ "চলাওক" টিপক।'
        : 'Ready: Tap Play to hear gentle music-box melody + browser speech synthesis Read-Along.'
      : language === 'bn'
      ? 'প্রস্তুত: মিষ্টি সুর ও ভিজ্যুয়াল রিড-অ্যালং দেখতে "চালাও" চাপো (এই ব্রাউজারে ভয়েস সিন্থেসিস নেই)।'
      : language === 'hi'
      ? 'तैयार: मधुर धुन और विज़ुअल रीड-अलोंग के लिए "चलाएँ" दबाएँ (ब्राउज़र वॉइस उपलब्ध नहीं)।'
      : language === 'as'
      ? 'প্ৰস্তুত: মিঠা সুৰ আৰু দৃশ্যমান পঠনৰ বাবে "চলাওক" টিপক (ব্ৰাউজাৰ ভইচ উপলব্ধ নহয়)।'
      : 'Ready: Tap Play for music-box melody + visual Read-Along (browser voice synthesis unavailable).';
  })();

  const playerContent = (
    <div className="space-y-5">
      {/* Scene Illustration & Header */}
      <RhymeSceneBackdrop theme={activeRhyme.sceneTheme} emoji={activeRhyme.emoji} />

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-bold text-slate-500">
            {tText(activeRhyme.originNote, language)} · Ages {activeRhyme.ageTag}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
            {activeRhyme.title}
          </h2>
          <p className="text-sm font-medium text-slate-500">{activeRhyme.subtitleEn}</p>
        </div>

        <button
          type="button"
          onClick={() => setFullScreen((f) => !f)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold"
        >
          {fullScreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          <span>
            {fullScreen
              ? language === 'bn' ? 'স্বাভাবিক ভিউ' : language === 'hi' ? 'सामान्य दृश्य' : language === 'as' ? 'সাধাৰণ দৃশ্য' : 'Exit Full Screen'
              : language === 'bn' ? 'ফুল স্ক্রিন' : language === 'hi' ? 'फ़ुल स्क्रीन' : language === 'as' ? 'পূৰ্ণ স্ক্ৰীন' : 'Full Screen'}
          </span>
        </button>
      </div>

      {/* Audio / Read-Along Mode Status (Honest & Clear — never falsely indicates audio playback) */}
      <div
        role="status"
        aria-live="polite"
        data-audio-state={
          audioCap.muted
            ? 'muted'
            : !audioCap.canPlayAnySound
            ? 'unavailable'
            : isPlaying && actualAudioPlaying
            ? 'playing'
            : isPaused
            ? 'paused'
            : 'idle'
        }
        className={`rounded-2xl border px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold ${
          audioCap.muted || !audioCap.canPlayAnySound
            ? 'bg-slate-100 border-slate-300 text-slate-800'
            : isPlaying && actualAudioPlaying
            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
            : 'bg-amber-50/80 border-amber-200 text-amber-950'
        }`}
      >
        <span className="inline-flex items-center gap-1.5">
          {audioCap.muted || !audioCap.canPlayAnySound ? (
            <VolumeX className="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />
          ) : (
            <Music className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
          )}
          <span>{statusBannerText}</span>
        </span>
        <button
          type="button"
          onClick={handleToggleMute}
          aria-pressed={audioCap.muted}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 text-[11px] font-bold shrink-0"
        >
          {audioCap.muted ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span>
            {audioCap.muted
              ? language === 'bn' ? 'আনমিউট' : language === 'hi' ? 'अनम्यूट' : language === 'as' ? 'আনমিউট' : 'Unmute'
              : language === 'bn' ? 'মিউট' : language === 'hi' ? 'म्यूट' : language === 'as' ? 'মিউট' : 'Mute'}
          </span>
        </button>
      </div>

      {/* Large Readable Lyrics with Real-Time Word Highlighting */}
      <div
        className={`rounded-3xl ${activeRhyme.pastelBg} border ${activeRhyme.borderClass} p-6 sm:p-8 space-y-3`}
      >
        {activeRhyme.lines.map((line, li) => {
          const words = line.split(/\s+/).filter(Boolean);
          const isCurrentLine = (isPlaying || isPaused) && li === activeLineIdx;
          return (
            <p
              key={`${activeRhyme.id}-l-${li}`}
              className={`font-display leading-relaxed transition-all rounded-xl px-3 py-1.5 ${
                fullScreen ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-2xl'
              } ${
                isCurrentLine
                  ? 'bg-white/90 text-slate-950 shadow-xs font-extrabold'
                  : 'text-slate-800 font-bold'
              }`}
            >
              {words.map((word, wi) => {
                const isWordActive = isCurrentLine && wi === activeWordIdx;
                return (
                  <span
                    key={`${li}-${wi}`}
                    className={`inline-block mr-2 px-1 rounded-md transition-colors ${
                      isWordActive ? 'bg-amber-300 text-slate-950 scale-105' : ''
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
            </p>
          );
        })}
      </div>

      {/* Player Control Deck */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous rhyme"
            className="inline-flex items-center gap-1 px-3.5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">
              {language === 'bn' ? 'আগের' : language === 'hi' ? 'पिछली' : language === 'as' ? 'আগৰ' : 'Prev'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#D94A2B] hover:bg-[#BE3D21] text-white text-sm sm:text-base font-bold shadow-xs transition-colors"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white" />}
            <span>
              {isPlaying
                ? language === 'bn' ? 'বিরতি' : language === 'hi' ? 'रोकें' : language === 'as' ? 'বিৰতি' : 'Pause'
                : isPaused
                ? language === 'bn' ? 'চালিয়ে যাও' : language === 'hi' ? 'जारी रखें' : language === 'as' ? 'আগবঢ়াওক' : 'Resume'
                : audioCap.muted || !audioCap.canPlayAnySound
                ? language === 'bn' ? 'রিড-অ্যালং চালাও' : language === 'hi' ? 'रीड-अलोंग चलाएँ' : language === 'as' ? 'ৰিড-এলং চলাওক' : 'Start Read-Along'
                : language === 'bn' ? 'চালাও' : language === 'hi' ? 'चलाएँ' : language === 'as' ? 'চলাওক' : 'Play Rhyme'}
            </span>
          </button>

          {(isPlaying || isPaused) && (
            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart rhyme"
              className="inline-flex items-center gap-1 px-3 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold"
            >
              <RotateCcw className="w-4 h-4" />
              <span className="hidden sm:inline">
                {language === 'bn' ? 'আবার শুরু' : language === 'hi' ? 'फिर से' : language === 'as' ? 'আকৌ আৰম্ভ' : 'Restart'}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next rhyme"
            className="inline-flex items-center gap-1 px-3.5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold"
          >
            <span className="hidden sm:inline">
              {language === 'bn' ? 'পরের' : language === 'hi' ? 'अगली' : language === 'as' ? 'পৰৱৰ্তী' : 'Next'}
            </span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setRepeat((r) => !r)}
            aria-pressed={repeat}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-colors ${
              repeat
                ? 'bg-emerald-700 text-white border-emerald-700'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50'
            }`}
          >
            <Repeat className="w-4 h-4" />
            <span>{language === 'bn' ? 'পুনরাবৃত্তি' : language === 'hi' ? 'दोहराएँ' : language === 'as' ? 'পুনৰাবৃত্তি' : 'Repeat'}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleSlow}
            aria-pressed={slowMode}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-colors ${
              slowMode
                ? 'bg-sky-700 text-white border-sky-700'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-sky-50'
            }`}
          >
            <Turtle className="w-4 h-4" />
            <span>{language === 'bn' ? 'ধীরে শোনো' : language === 'hi' ? 'धीमी गति' : language === 'as' ? 'ধীৰ গতি' : 'Slow Pace'}</span>
          </button>

          <button
            type="button"
            onClick={handleToggleSingAlong}
            aria-pressed={singAlongMode}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border transition-colors ${
              singAlongMode
                ? 'bg-violet-700 text-white border-violet-700'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-violet-50'
            }`}
          >
            <Volume2 className="w-4 h-4" />
            <span>{language === 'bn' ? 'সিং-অ্যালং' : language === 'hi' ? 'सिंग-अलोंग' : language === 'as' ? 'চিং-এলং' : 'Sing-Along'}</span>
          </button>
        </div>
      </div>

      {/* Parent Action Tip */}
      <div className="rounded-2xl bg-[#F3FBF7] border border-emerald-200 p-4 text-sm text-emerald-950">
        <span className="font-extrabold">
          {language === 'bn'
            ? 'অভিভাবকদের জন্য মজার আইডিয়া: '
            : language === 'hi'
            ? 'माता-पिता के लिए गतिविधि सुझाव: '
            : language === 'as'
            ? 'অভিভাৱকৰ বাবে ধেমালিৰ টিপছ: '
            : 'Sing-Together Tip: '}
        </span>
        {tText(activeRhyme.parentActivityTip, language)}
      </div>

      {completedBanner && (
        <div role="status" className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-center font-display text-lg font-extrabold text-emerald-950">
          🎵 {tText(ENCOURAGING_MESSAGES.rhyme[0], language)}
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="space-y-4">
        <div>
          <p className="text-xs font-bold text-emerald-700 mb-1">
            {language === 'hi'
              ? '4 भाषाएँ · 31 बाल कविताएँ और राइम्स'
              : language === 'as'
              ? '৪টা ভাষা · ৩১টা শিশু কবিতা আৰু ছড়া'
              : language === 'bn'
              ? '৪ ভাষা · ৩১টি নার্সারি ছড়া ও শিশুতোষ কবিতা'
              : '4 Languages · 31 Nursery Rhymes & Regional Children’s Poems'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            {language === 'hi'
              ? 'राइम्स और बाल कविता कोना (Rhymes & Poems Corner)'
              : language === 'as'
              ? 'কবিতা আৰু ছড়া কোণ (Rhymes & Poems Corner)'
              : language === 'bn'
              ? 'ছড়া ও কবিতার কোণ (Rhymes & Poems Corner)'
              : 'Rhymes & Poems Corner'}
          </h1>
          <p className="mt-2 text-base text-slate-600 max-w-2xl">
            {language === 'hi'
              ? 'अंग्रेज़ी राइम्स, हिंदी बाल कविताएँ, असमिया শিশু কবিতা और बांग्ला ছড়া — साथ-साथ गाएँ, सुनें और पढ़ें।'
              : language === 'as'
              ? 'ইংৰাজী ৰাইমছ, হিন্দী বাল কবিতা, মৌলিক অসমীয়া শিশু কবিতা আৰু বাংলা ছড়া — মিঠা সুৰ আৰু শব্দ হাইলাইটসহ পঢ়ক।'
              : language === 'bn'
              ? 'ইংরেজি নার্সারি রাইমস, হিন্দি বাল কবিতা, অসমীয়া শিশু কবিতা এবং বাংলা ছড়া — মিষ্টি সুর ও শব্দ হাইলাইটসহ গাও ও পড়ো।'
              : 'Enjoy English nursery rhymes, Hindi Bal Kavitayen, authentic Assamese Shishu Kobita, and Bengali Chhora with melody, read-along, and sing-along modes.'}
          </p>
        </div>

        <StudioProgressBanner
          language={language}
          progress={progress}
          onChangeAgeGroup={onChangeAgeGroup}
        />
      </header>

      {/* Four Language Categories */}
      <div
        role="tablist"
        aria-label="Rhyme language categories"
        className="flex flex-wrap gap-2 bg-emerald-50/80 border border-emerald-200 p-2 rounded-2xl"
      >
        {(
          [
            { code: 'en', label: 'English Nursery Rhymes (10)' },
            { code: 'hi', label: 'हिन्दी बाल कविताएँ (7)' },
            { code: 'as', label: 'অসমীয়া শিশু কবিতা (7)' },
            { code: 'bn', label: 'বাংলা ছড়া (7)' },
          ] as { code: Language; label: string }[]
        ).map((tab) => (
          <button
            key={tab.code}
            type="button"
            role="tab"
            aria-selected={rhymeLang === tab.code}
            onClick={() => {
              setRhymeLang(tab.code);
              setActiveIndex(0);
            }}
            className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap ${
              rhymeLang === tab.code
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-emerald-100/70'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Split: Poem Selector List + Interactive Rhyme Player */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-2.5">
          {rhymes.map((item, idx) => {
            const isSelected = idx === activeIndex % rhymes.length;
            const listened = progress.listenedRhymes.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-current={isSelected ? 'true' : undefined}
                className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center gap-3.5 ${
                  isSelected
                    ? 'bg-white border-[#D94A2B] shadow-xs'
                    : 'bg-white/80 border-slate-200 hover:border-emerald-300'
                }`}
              >
                <span
                  className={`w-12 h-12 rounded-xl ${item.pastelBg} flex items-center justify-center text-2xl shrink-0`}
                  aria-hidden="true"
                >
                  {item.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-base font-extrabold text-slate-900 truncate">
                    {item.title}
                  </p>
                  <p className="text-xs font-medium text-slate-500 truncate">
                    {item.subtitleEn} {listened ? '· ⭐' : ''}
                  </p>
                </div>
              </button>
            );
          })}
        </aside>

        <section className="lg:col-span-8 bg-white rounded-3xl border border-amber-200/80 p-5 sm:p-8 shadow-xs">
          {playerContent}
        </section>
      </div>

      {/* Full-Screen Mode Overlay */}
      {fullScreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeRhyme.title} full screen player`}
          className="fixed inset-0 z-50 bg-[#FFFDF8] overflow-y-auto p-4 sm:p-8"
        >
          <div className="max-w-4xl mx-auto">{playerContent}</div>
        </div>
      )}
    </div>
  );
}
