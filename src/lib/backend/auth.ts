'use client';
import { EmailAuthProvider, onIdTokenChanged, reauthenticateWithCredential, signInWithEmailAndPassword, signOut, updatePassword } from 'firebase/auth';
import { doc, getDocFromServer } from 'firebase/firestore';
import { getFirebaseServices, useFirebaseBackend } from './firebase';
import { createClient } from '@/lib/supabase';
import { decideAccess } from '@/lib/private-launch';

export type LoginResult =
  | { kind: 'signed-in'; name: string }
  | { kind: 'verification-sent' }
  | { kind: 'error'; code: string };

function errorCode(error: unknown) {
  return error && typeof error === 'object' && 'code' in error && typeof error.code === 'string' ? error.code : 'unknown';
}

export async function authenticateAccount(email: string, password: string, name?: string): Promise<LoginResult> {
  if (useFirebaseBackend) {
    const services = getFirebaseServices();
    if (!services) return { kind: 'error', code: 'unavailable' };
    const { auth, db } = services;
    if (name !== undefined) return { kind: 'error', code: 'access_closed' };
    try {
      const { user } = await signInWithEmailAndPassword(auth, email, password);
      const access = await getDocFromServer(doc(db, 'access', user.uid)).catch(async (error: unknown) => {
        await signOut(auth);
        throw error;
      });
      if (!access.exists()) {
        await signOut(auth);
        return { kind: 'error', code: 'invalid_credentials' };
      }
      const displayName: unknown = access.data().name;
      return { kind: 'signed-in', name: typeof displayName === 'string' ? displayName : '' };
    } catch (error) {
      const code = errorCode(error);
      if (['auth/invalid-credential','auth/wrong-password','auth/user-not-found','auth/invalid-login-credentials'].includes(code)) return {kind:'error',code:'invalid_credentials'};
      if (code === 'auth/weak-password') return {kind:'error',code:'weak_password'};
      return {kind:'error',code};
    }
  }
  const client = createClient();
  if (!client) return {kind:'error',code:'unavailable'};
  const { data, error } = name !== undefined
    ? await client.auth.signUp({email,password,options:{data:{display_name:name}}})
    : await client.auth.signInWithPassword({email,password});
  if (error) return {kind:'error', code:error.code ?? 'unknown'};
  if (!data.session) return name !== undefined ? {kind:'verification-sent'} : {kind:'error',code:'no_session'};
  const display: unknown = data.user?.user_metadata?.display_name;
  return {kind:'signed-in',name:typeof display === 'string' ? display : ''};
}

export function watchAccount(change: (id: string | null) => void, checking?: (id: string) => void, onUnavailable?: () => void) {
  const reportUnavailable = onUnavailable ?? (() => change(null));
  if (useFirebaseBackend) {
    const services = getFirebaseServices();
    if (services) {
      let generation = 0;
      const unsubscribe = onIdTokenChanged(services.auth, async (user) => {
        const current = ++generation;
        if (!user) { change(null); return; }
        checking?.(user.uid);
        const access = await decideAccess(async () => (await getDocFromServer(doc(services.db, 'access', user.uid))).exists());
        if (generation !== current) return;
        if (access === 'unavailable') reportUnavailable();
        else change(access === 'granted' ? user.uid : null);
      }, () => { generation++; reportUnavailable(); });
      return () => { generation++; unsubscribe(); };
    }
    reportUnavailable();
    return () => {};
  }
  const client = createClient();
  if (!client) { change(null); return () => {}; }
  let active = true;
  const {data} = client.auth.onAuthStateChange((_event, session) => {
    if (active) change(session?.user.id ?? null);
  });
  return () => { active = false; data.subscription.unsubscribe(); };
}

export async function closeAccountSession() {
  if (useFirebaseBackend) {
    const services = getFirebaseServices();
    if (!services) throw new Error('Configuração indisponível.');
    await signOut(services.auth);
  } else {
    const client = createClient();
    if (!client) throw new Error('Configuração indisponível.');
    const {error} = await client.auth.signOut();
    if (error) throw error;
  }
}

export async function changeAccountPassword(uid: string, current: string, next: string) {
  const auth = getFirebaseServices()?.auth;
  const user = auth?.currentUser;
  if (!auth || !user?.email || user.uid !== uid) return 'no_session';
  if (next.length < 8 || next.length > 4096 || next === current || !next.trim()) return 'weak_password';
  try {
    await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, current));
    if (auth.currentUser?.uid !== uid) return 'no_session';
    await updatePassword(user, next);
    return 'ok';
  } catch (error) {
    const code = errorCode(error);
    if (['auth/wrong-password','auth/invalid-credential','auth/invalid-login-credentials'].includes(code)) return 'wrong_password';
    if (['auth/weak-password','auth/password-does-not-meet-requirements'].includes(code)) return 'weak_password';
    if (code === 'auth/too-many-requests') return 'too_many_requests';
    return 'unavailable';
  }
}
