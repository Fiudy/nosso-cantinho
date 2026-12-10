'use client';

import { getApp, getApps, initializeApp } from 'firebase/app';
import { connectAuthEmulator, getAuth } from 'firebase/auth';
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore';

export const useFirebaseBackend = process.env.NEXT_PUBLIC_DATA_BACKEND === 'firebase';

let services: { auth: ReturnType<typeof getAuth>; db: ReturnType<typeof getFirestore> } | null = null;

export function getFirebaseServices() {
  if (!useFirebaseBackend) return null;
  if (services) return services;
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID;
  const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
  if (!apiKey || !projectId || !appId || !authDomain) return null;

  const instance = getApps().find((item) => item.name === 'nosso-cantinho')
    ? getApp('nosso-cantinho') : initializeApp({ apiKey, projectId, appId, authDomain }, 'nosso-cantinho');
  const auth = getAuth(instance);
  const db = getFirestore(instance);
  if (process.env.NEXT_PUBLIC_FIREBASE_EMULATORS === 'true') {
    if (!projectId.startsWith('demo-')) throw new Error('O emulador exige ID de projeto demo.');
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
    connectFirestoreEmulator(db, '127.0.0.1', 8080);
  }
  services = {auth,db};
  return services;
}
