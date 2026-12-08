import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  browserPopupRedirectResolver,
  getRedirectResult,
  inMemoryPersistence,
  onAuthStateChanged,
  setPersistence,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import { auth, firebaseProjectId, googleProvider } from '../firebase';
import {
  detectIsInIframe,
  extractAuthErrorCode,
  formatAuthErrorDetails,
  type AuthErrorDetails,
} from '../utils/authErrorHelper';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  authBusy: boolean;
  authError: string | null;
  authErrorDetails: AuthErrorDetails | null;
  isInIframe: boolean;
  signInWithGoogle: (language?: 'en' | 'hi' | 'as' | 'bn') => Promise<boolean>;
  signOutAccount: () => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authErrorDetails, setAuthErrorDetails] = useState<AuthErrorDetails | null>(null);
  const isInIframe = detectIsInIframe();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });

    // Complete any pending redirect sign-in gracefully if present
    void getRedirectResult(auth, browserPopupRedirectResolver).catch(() => {
      // Ignore benign errors when no redirect flow is active
    });

    return unsubscribe;
  }, []);

  const signInWithGoogle = useCallback(async (language?: 'en' | 'hi' | 'as' | 'bn'): Promise<boolean> => {
    setAuthBusy(true);
    setAuthErrorDetails(null);
    try {
      await signInWithPopup(auth, googleProvider, browserPopupRedirectResolver);
      return true;
    } catch (err) {
      const code = extractAuthErrorCode(err);
      const isBenignDismiss =
        code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request';

      if (!isBenignDismiss) {
        console.warn('Google sign-in issue:', code);
      }

      // If browser storage/IndexedDB is blocked, retry once with in-memory persistence
      if (
        code === 'auth/web-storage-unsupported' ||
        code === 'auth/operation-not-supported-in-this-environment'
      ) {
        try {
          await setPersistence(auth, inMemoryPersistence);
          await signInWithPopup(auth, googleProvider, browserPopupRedirectResolver);
          return true;
        } catch (retryErr) {
          const retryCode = extractAuthErrorCode(retryErr);
          if (
            retryCode !== 'auth/popup-closed-by-user' &&
            retryCode !== 'auth/cancelled-popup-request'
          ) {
            console.warn('Google sign-in memory-persistence retry failed:', retryCode);
          }
          setAuthErrorDetails(
            formatAuthErrorDetails(
              retryErr,
              {
                hostname: typeof window !== 'undefined' ? window.location.hostname : '',
                isInIframe,
                projectId: firebaseProjectId,
              },
              language
            )
          );
          return false;
        }
      }

      setAuthErrorDetails(
        formatAuthErrorDetails(
          err,
          {
            hostname: typeof window !== 'undefined' ? window.location.hostname : '',
            isInIframe,
            projectId: firebaseProjectId,
          },
          language
        )
      );
      return false;
    } finally {
      setAuthBusy(false);
    }
  }, [isInIframe]);

  const signOutAccount = useCallback(async (): Promise<void> => {
    setAuthBusy(true);
    setAuthErrorDetails(null);
    try {
      await signOut(auth);
    } catch (err) {
      console.error('Sign-out failed:', err);
      setAuthErrorDetails(
        formatAuthErrorDetails(err, {
          hostname: typeof window !== 'undefined' ? window.location.hostname : '',
          isInIframe,
          projectId: firebaseProjectId,
        })
      );
    } finally {
      setAuthBusy(false);
    }
  }, [isInIframe]);

  const clearAuthError = useCallback(() => {
    setAuthErrorDetails(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        authBusy,
        authError: authErrorDetails?.message ?? null,
        authErrorDetails,
        isInIframe,
        signInWithGoogle,
        signOutAccount,
        clearAuthError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
