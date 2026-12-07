import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { GameId, GameScoreRecord, Language, ScoreMap } from '../types/learning';
import {
  ACCOUNT_LIMITS,
  computeSummaryStats,
  mergeScoreMaps,
  sanitizeDisplayName,
  sanitizeGameRecord,
  sanitizeIsoDateOrEmpty,
  sanitizeLanguage,
  sanitizePhotoURL,
  type UserAccountProfile,
} from './accountHelpers';

export {
  ACCOUNT_LIMITS,
  computeSummaryStats,
  mergeScoreMaps,
  sanitizeDisplayName,
  sanitizeGameRecord,
  sanitizeIsoDateOrEmpty,
  sanitizeLanguage,
  sanitizePhotoURL,
  type UserAccountProfile,
};

export async function ensureUserAccount(
  user: User,
  initialLanguage: Language,
  initialDailyDate: string,
  initialScores: ScoreMap
): Promise<UserAccountProfile> {
  const uid = user.uid;
  const userPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);

  try {
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      const data = snap.data();
      return {
        uid,
        displayName: sanitizeDisplayName(data.displayName, sanitizeDisplayName(user.displayName)),
        email: typeof data.email === 'string' ? data.email : (user.email ?? ''),
        photoURL: sanitizePhotoURL(data.photoURL ?? user.photoURL),
        preferredLanguage: sanitizeLanguage(data.preferredLanguage),
        dailyCompletedDate: sanitizeIsoDateOrEmpty(data.dailyCompletedDate),
        totalStars: typeof data.totalStars === 'number' ? data.totalStars : 0,
        gamesCompletedCount:
          typeof data.gamesCompletedCount === 'number' ? data.gamesCompletedCount : 0,
      };
    }

    const email = (user.email ?? '').trim().slice(0, ACCOUNT_LIMITS.EMAIL_MAX);
    const stats = computeSummaryStats(initialScores);
    const profile: UserAccountProfile = {
      uid,
      displayName: sanitizeDisplayName(user.displayName, email.split('@')[0] || 'LittleSteps Family'),
      email,
      photoURL: sanitizePhotoURL(user.photoURL),
      preferredLanguage: sanitizeLanguage(initialLanguage),
      dailyCompletedDate: sanitizeIsoDateOrEmpty(initialDailyDate),
      totalStars: stats.totalStars,
      gamesCompletedCount: stats.gamesCompletedCount,
    };

    await setDoc(userRef, {
      ...profile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return profile;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, userPath);
  }
}

export async function loadCloudGameProgress(uid: string): Promise<ScoreMap> {
  const colPath = `users/${uid}/gameProgress`;
  try {
    const q = query(
      collection(db, 'users', uid, 'gameProgress'),
      where('ownerId', '==', uid),
      limit(200)
    );
    const snapshot = await getDocs(q);
    const result: ScoreMap = {};
    snapshot.forEach((docSnap) => {
      const data = docSnap.data();
      const gameId = typeof data.gameId === 'string' ? data.gameId : docSnap.id;
      if (ACCOUNT_LIMITS.ID_PATTERN.test(gameId) && gameId.length <= ACCOUNT_LIMITS.GAME_ID_MAX) {
        result[gameId as GameId] = sanitizeGameRecord({
          bestScore: Number(data.best ?? 0),
          totalQuestions: Number(data.total ?? 1),
          plays: Number(data.plays ?? 1),
          lastPlayedDate: typeof data.lastPlayedDate === 'string' ? data.lastPlayedDate : '',
        });
      }
    });
    return result;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, colPath);
  }
}

export async function upsertCloudGameProgress(
  uid: string,
  gameId: GameId,
  entry: GameScoreRecord
): Promise<void> {
  if (!ACCOUNT_LIMITS.ID_PATTERN.test(gameId) || gameId.length > ACCOUNT_LIMITS.GAME_ID_MAX) return;
  const sanitized = sanitizeGameRecord(entry);
  const docPath = `users/${uid}/gameProgress/${gameId}`;
  const docRef = doc(db, 'users', uid, 'gameProgress', gameId);

  try {
    const existingSnap = await getDoc(docRef);
    if (existingSnap.exists()) {
      const prevPlays = Number(existingSnap.data().plays ?? 1);
      await updateDoc(docRef, {
        best: sanitized.bestScore,
        total: sanitized.totalQuestions,
        plays: Math.max(prevPlays, sanitized.plays),
        lastPlayedDate: sanitized.lastPlayedDate,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(docRef, {
        ownerId: uid,
        gameId,
        best: sanitized.bestScore,
        total: sanitized.totalQuestions,
        plays: sanitized.plays,
        lastPlayedDate: sanitized.lastPlayedDate,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export async function updateAccountStats(
  uid: string,
  scores: ScoreMap,
  dailyCompletedDate: string
): Promise<void> {
  const userPath = `users/${uid}`;
  const stats = computeSummaryStats(scores);
  try {
    await updateDoc(doc(db, 'users', uid), {
      dailyCompletedDate: sanitizeIsoDateOrEmpty(dailyCompletedDate),
      totalStars: stats.totalStars,
      gamesCompletedCount: stats.gamesCompletedCount,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
}

export async function updateAccountLanguage(uid: string, language: Language): Promise<void> {
  const userPath = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      preferredLanguage: sanitizeLanguage(language),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
}

export async function updateAccountDisplayName(
  uid: string,
  displayName: string,
  photoURL: string
): Promise<string> {
  const userPath = `users/${uid}`;
  const cleanName = sanitizeDisplayName(displayName);
  const cleanPhoto = sanitizePhotoURL(photoURL);
  try {
    await updateDoc(doc(db, 'users', uid), {
      displayName: cleanName,
      photoURL: cleanPhoto,
      updatedAt: serverTimestamp(),
    });
    return cleanName;
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, userPath);
  }
}

export async function clearCloudGameProgress(uid: string): Promise<void> {
  const colPath = `users/${uid}/gameProgress`;
  try {
    const q = query(
      collection(db, 'users', uid, 'gameProgress'),
      where('ownerId', '==', uid),
      limit(200)
    );
    const snapshot = await getDocs(q);
    await Promise.all(snapshot.docs.map((d) => deleteDoc(d.ref)));
    await updateDoc(doc(db, 'users', uid), {
      dailyCompletedDate: '',
      totalStars: 0,
      gamesCompletedCount: 0,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, colPath);
  }
}
