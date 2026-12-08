import { GameId, GameScoreRecord, Language, ScoreMap } from '../types/learning';
import { calculateStarsForRound, getTotalStars } from './rewardsLogic';

// Validation constants synchronized verbatim with firebase-blueprint.json & firestore.rules
export const ACCOUNT_LIMITS = {
  UID_MAX: 128,
  GAME_ID_MAX: 64,
  DISPLAY_NAME_MIN: 1,
  DISPLAY_NAME_MAX: 80,
  EMAIL_MAX: 254,
  PHOTO_URL_MAX: 500,
  MAX_SCORE: 1000,
  MAX_PLAYS: 100000,
  MAX_STARS: 100000,
  MAX_GAMES_COMPLETED: 10000,
  ID_PATTERN: /^[a-zA-Z0-9_\-]+$/,
  DATE_PATTERN: /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/,
  ALLOWED_LANGUAGES: ['en', 'hi', 'as', 'bn'] as readonly Language[],
} as const;

export interface UserAccountProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  preferredLanguage: Language;
  dailyCompletedDate: string;
  totalStars: number;
  gamesCompletedCount: number;
}

export function sanitizeDisplayName(
  raw: string | null | undefined,
  fallback = 'LittleSteps Family'
): string {
  const cleaned = (raw ?? '').replace(/\s+/g, ' ').trim().slice(0, ACCOUNT_LIMITS.DISPLAY_NAME_MAX);
  return cleaned.length >= ACCOUNT_LIMITS.DISPLAY_NAME_MIN ? cleaned : fallback;
}

export function sanitizePhotoURL(raw: string | null | undefined): string {
  const cleaned = (raw ?? '').trim();
  if (!cleaned || cleaned.length > ACCOUNT_LIMITS.PHOTO_URL_MAX) return '';
  if (!cleaned.startsWith('https://') && !cleaned.startsWith('http://')) return '';
  return cleaned;
}

export function sanitizeLanguage(raw: string | null | undefined): Language {
  if (raw === 'en' || raw === 'hi' || raw === 'as' || raw === 'bn') return raw;
  return 'en';
}

export function sanitizeIsoDateOrEmpty(raw: string | null | undefined): string {
  const cleaned = (raw ?? '').trim();
  return ACCOUNT_LIMITS.DATE_PATTERN.test(cleaned) ? cleaned : '';
}

export function sanitizeIsoDate(raw: string | null | undefined): string {
  const cleaned = (raw ?? '').trim();
  if (ACCOUNT_LIMITS.DATE_PATTERN.test(cleaned)) return cleaned;
  return new Date().toISOString().slice(0, 10);
}

export function sanitizeGameRecord(entry: GameScoreRecord): GameScoreRecord {
  const totalQuestions = Math.max(
    1,
    Math.min(ACCOUNT_LIMITS.MAX_SCORE, Math.round(entry.totalQuestions || 1))
  );
  const bestScore = Math.max(0, Math.min(totalQuestions, Math.round(entry.bestScore || 0)));
  const plays = Math.max(1, Math.min(ACCOUNT_LIMITS.MAX_PLAYS, Math.round(entry.plays || 1)));
  const lastPlayedDate = sanitizeIsoDate(entry.lastPlayedDate);
  const computedStars = calculateStarsForRound(bestScore, totalQuestions);
  const bestStars = Math.max(computedStars, Math.min(3, Math.round(entry.bestStars || 0)));
  return { bestScore, totalQuestions, plays, lastPlayedDate, bestStars };
}

export function mergeScoreMaps(localScores: ScoreMap, cloudScores: ScoreMap): ScoreMap {
  const merged: ScoreMap = {};
  const allKeys = new Set([...Object.keys(localScores), ...Object.keys(cloudScores)]);
  for (const key of allKeys) {
    if (!ACCOUNT_LIMITS.ID_PATTERN.test(key) || key.length > ACCOUNT_LIMITS.GAME_ID_MAX) continue;
    const gId = key as GameId;
    const loc = localScores[gId];
    const cld = cloudScores[gId];
    if (loc && !cld) {
      merged[gId] = sanitizeGameRecord(loc);
    } else if (!loc && cld) {
      merged[gId] = sanitizeGameRecord(cld);
    } else if (loc && cld) {
      const sLoc = sanitizeGameRecord(loc);
      const sCld = sanitizeGameRecord(cld);
      const totalQuestions = Math.max(sLoc.totalQuestions, sCld.totalQuestions);
      const bestScore = Math.min(totalQuestions, Math.max(sLoc.bestScore, sCld.bestScore));
      const plays = Math.min(ACCOUNT_LIMITS.MAX_PLAYS, Math.max(sLoc.plays, sCld.plays));
      const lastPlayedDate =
        sLoc.lastPlayedDate >= sCld.lastPlayedDate ? sLoc.lastPlayedDate : sCld.lastPlayedDate;
      const bestStars = Math.max(
        sLoc.bestStars ?? 1,
        sCld.bestStars ?? 1,
        calculateStarsForRound(bestScore, totalQuestions)
      );
      merged[gId] = { bestScore, totalQuestions, plays, lastPlayedDate, bestStars };
    }
  }
  return merged;
}

export function computeSummaryStats(scores: ScoreMap): {
  totalStars: number;
  gamesCompletedCount: number;
} {
  const totalStars = Math.max(0, Math.min(ACCOUNT_LIMITS.MAX_STARS, Math.round(getTotalStars(scores))));
  const gamesCompletedCount = Math.max(
    0,
    Math.min(ACCOUNT_LIMITS.MAX_GAMES_COMPLETED, Object.keys(scores).length)
  );
  return { totalStars, gamesCompletedCount };
}
