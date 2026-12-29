/// <reference types="vite/client" />
import { getApps, initializeApp, type FirebaseOptions } from 'firebase/app';
import { getAuth, GoogleAuthProvider, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore/lite';
import { firebaseAuthOrigin } from './firebaseAuthDomain';

export const GUIDE_SLUG = 'ff1' as const;

const env = import.meta.env ?? {};
const apiKey = (env.VITE_FIREBASE_API_KEY ?? '').trim();
const authDomain = (env.VITE_FIREBASE_AUTH_DOMAIN ?? '').trim();
const projectId = (env.VITE_FIREBASE_PROJECT_ID ?? '').trim();
const appId = (env.VITE_FIREBASE_APP_ID ?? '').trim();
const storageBucket = (env.VITE_FIREBASE_STORAGE_BUCKET ?? '').trim();
const messagingSenderId = (env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? '').trim();
const measurementId = (env.VITE_FIREBASE_MEASUREMENT_ID ?? '').trim();
const configuredSlug = (env.VITE_GUIDE_SLUG ?? GUIDE_SLUG).trim();

const safeAuthOrigin = firebaseAuthOrigin(authDomain);

export const firebaseEnabled: boolean = Boolean(
  apiKey &&
    safeAuthOrigin &&
    projectId &&
    appId &&
    configuredSlug === GUIDE_SLUG,
);

let authInstance: Auth | null = null;
let dbInstance: Firestore | null = null;
let googleProviderInstance: GoogleAuthProvider | null = null;

if (firebaseEnabled) {
  const firebaseConfig: FirebaseOptions = {
    apiKey,
    authDomain: authDomain.toLowerCase(),
    projectId,
    appId,
    ...(storageBucket ? { storageBucket } : {}),
    ...(messagingSenderId ? { messagingSenderId } : {}),
    ...(measurementId ? { measurementId } : {}),
  };

  const app = getApps().length > 0 ? getApps()[0]! : initializeApp(firebaseConfig);
  authInstance = getAuth(app);
  dbInstance = getFirestore(app);
  googleProviderInstance = new GoogleAuthProvider();
  googleProviderInstance.setCustomParameters({ prompt: 'select_account' });
}

export const auth: Auth | null = authInstance;
export const db: Firestore | null = dbInstance;
export const googleProvider: GoogleAuthProvider | null = googleProviderInstance;
