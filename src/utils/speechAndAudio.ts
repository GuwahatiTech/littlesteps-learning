import { Language } from '../types/learning';

const MUTE_KEY = 'littlesteps_audio_muted';

export function isAudioMuted(): boolean {
  try {
    return typeof window !== 'undefined' && window.localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export function setAudioMuted(muted: boolean): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
    }
  } catch {
    // Ignore storage restriction
  }
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

/**
 * Browser-native pronunciation using window.speechSynthesis (zero external APIs).
 * Falls back gracefully when regional voices are unavailable.
 */
export function speakText(text: string, lang: Language = 'en', rate = 0.85): boolean {
  if (isAudioMuted() || !isSpeechSupported() || !text.trim()) {
    return false;
  }
  try {
    const synth = window.speechSynthesis;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const preferredLocales: Record<Language, string[]> = {
      en: ['en-IN', 'en-GB', 'en-US', 'en'],
      hi: ['hi-IN', 'hi', 'en-IN'],
      as: ['as-IN', 'bn-IN', 'bn-BD', 'hi-IN', 'en-IN'],
      bn: ['bn-IN', 'bn-BD', 'bn', 'hi-IN', 'en-IN'],
    };
    const voices = synth.getVoices();
    const locales = preferredLocales[lang];
    let matchedVoice: SpeechSynthesisVoice | undefined;
    for (const loc of locales) {
      matchedVoice = voices.find((v) => v.lang.toLowerCase().startsWith(loc.toLowerCase()));
      if (matchedVoice) break;
    }
    if (matchedVoice) {
      utterance.voice = matchedVoice;
      utterance.lang = matchedVoice.lang;
    } else {
      utterance.lang = locales[0];
    }
    utterance.rate = rate;
    utterance.pitch = 1.05;
    synth.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function isWebAudioSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(
    window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  );
}

export interface AudioPlaybackCapability {
  muted: boolean;
  speechSupported: boolean;
  webAudioSupported: boolean;
  canPlayAnySound: boolean;
}

export function getAudioPlaybackCapability(): AudioPlaybackCapability {
  const muted = isAudioMuted();
  const speechSupported = isSpeechSupported();
  const webAudioSupported = isWebAudioSupported();
  return {
    muted,
    speechSupported,
    webAudioSupported,
    canPlayAnySound: !muted && (speechSupported || webAudioSupported),
  };
}

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

/**
 * Gentle synthesized chime using Web Audio API (used for colour sequence & cheerful feedback).
 * durationMs is in milliseconds (e.g. 140 = 0.14s).
 */
export function playGentleTone(frequencyHz: number, durationMs = 240): boolean {
  if (isAudioMuted()) return false;
  try {
    const ctx = getAudioContext();
    if (!ctx) return false;
    const safeDurationSec = Math.max(0.05, durationMs / 1000);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequencyHz, ctx.currentTime);
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + safeDurationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + safeDurationSec + 0.02);
    return true;
  } catch {
    // Ignore audio context errors on restricted devices
    return false;
  }
}

export function playCelebrationChime(): void {
  if (isAudioMuted()) return;
  playGentleTone(523.25, 160);
  setTimeout(() => playGentleTone(659.25, 160), 130);
  setTimeout(() => playGentleTone(783.99, 260), 260);
}
