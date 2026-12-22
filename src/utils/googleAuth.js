import { getRedirectResult, signInWithPopup, signInWithRedirect } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from '../firebase';
import api from './api';
import { LIMITS } from './validation';

let redirectResultPromise = null;

export function getGoogleRedirectResultOnce() {
  if (!redirectResultPromise) {
    redirectResultPromise = getRedirectResult(auth);
  }
  return redirectResultPromise;
}

export async function startGoogleSignIn() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const isNewUser = await ensureGoogleUserProfile(result.user);
    return { user: result.user, isNewUser, redirected: false };
  } catch (error) {
    if (error?.code === 'auth/popup-blocked' || error?.code === 'auth/operation-not-supported-in-this-environment') {
      await signInWithRedirect(auth, googleProvider);
      return { user: null, isNewUser: false, redirected: true };
    }
    throw error;
  }
}

const sanitizeString = (value, maxLength = 255) => {
  if (!value || typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength).replace(/[<>"']/g, '');
};

export async function ensureGoogleUserProfile(user) {
  if (!user.email || !user.uid) {
    throw new Error('Invalid user data received from Google');
  }

  const email = user.email.toLowerCase().trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Invalid email format from Google');
  }

  const userDocRef = doc(db, 'users', user.uid);
  const userDoc = await getDoc(userDocRef);
  if (userDoc.exists()) return false;

  const fullName = sanitizeString(user.displayName || '', LIMITS.NAME.max);
  await setDoc(userDocRef, {
    fullName,
    email,
    phone: '',
    stats: {
      totalClients: 0,
      totalCases: 0,
      totalDocuments: 0,
      totalReminders: 0,
      totalTemplates: 0,
    },
    preferences: {
      dateFormat: 'MM/DD/YYYY',
      emailNotifications: false,
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    authProvider: 'google',
  });

  api.auth.sendWelcomeEmail({ email, fullName }).catch((error) => {
    console.error('Failed to send welcome email:', error);
  });

  return true;
}

export function googleAuthErrorMessage(error, action) {
  let errorMessage = `An error occurred during Google ${action}. Please try again.`;

  if (error.code === 'auth/popup-closed-by-user' || error.code === 'auth/redirect-cancelled-by-user') {
    errorMessage = `${action === 'sign in' ? 'Sign in' : 'Sign up'} was cancelled. Please try again.`;
  } else if (error.code === 'auth/popup-blocked') {
    errorMessage = 'Popup was blocked. Please allow popups and try again.';
  } else if (error.code === 'auth/network-request-failed') {
    errorMessage = 'Network error. Please check your connection and try again.';
  } else if (error.code === 'auth/unauthorized-domain') {
    errorMessage = 'This domain is not authorized. Please contact support.';
    console.error('Unauthorized domain attempt');
  } else if (error.code === 'auth/operation-not-allowed') {
    errorMessage = 'Google sign-in is not enabled. Please contact support.';
    console.error('Google provider not enabled');
  } else if (error.code === 'auth/account-exists-with-different-credential') {
    errorMessage = action === 'sign in'
      ? 'An account already exists with this email. Please use email/password login.'
      : 'An account already exists with this email. Please sign in instead.';
  } else if (error.code === 'permission-denied') {
    errorMessage = 'Permission denied. Please check your Firestore rules.';
    console.error('Firestore permission error:', error);
  } else if (error.message && (error.message.includes('Invalid user data') || error.message.includes('Invalid email'))) {
    errorMessage = 'Validation failed. Please try again.';
    console.error('Invalid user data from Google', error.message);
  }

  console.error(`Google ${action} error:`, {
    code: error.code,
    message: error.message?.substring(0, 100),
    timestamp: new Date().toISOString(),
  });

  return errorMessage;
}
