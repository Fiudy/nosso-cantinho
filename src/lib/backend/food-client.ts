'use client';

import { getFirebaseServices, useFirebaseBackend } from './firebase';

export async function fetchFood(path: string, options: RequestInit = {}) {
  const headers = new Headers(options.headers);
  if (useFirebaseBackend) {
    const auth = getFirebaseServices()?.auth;
    await auth?.authStateReady();
    const token = await auth?.currentUser?.getIdToken();
    if (token) headers.set('Authorization', 'Bearer ' + token);
  }
  return fetch(path, {...options, headers, cache:'no-store'});
}
