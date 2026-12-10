'use client';
import { createUserWithEmailAndPassword, onIdTokenChanged, sendEmailVerification, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { getFirebaseServices, useFirebaseBackend } from './firebase';
import { createClient } from '@/lib/supabase';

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
    const { auth } = services;
    try {
      if (name !== undefined) {
        const { user } = await createUserWithEmailAndPassword(auth, email, password);
        try {
          await updateProfile(user, { displayName: name });
          await sendEmailVerification(user);
        } finally {
          await signOut(auth);
        }
        return { kind: 'verification-sent' };
      }
      const { user } = await signInWithEmailAndPassword(auth, email, password);
      if (!user.emailVerified) {
        await signOut(auth);
        return { kind: 'error', code: 'email_not_confirmed' };
      }
      return { kind: 'signed-in', name: user.displayName ?? '' };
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

export function watchAccount(change: (id: string | null) => void) {
  if (useFirebaseBackend) {
    const services = getFirebaseServices();
    if (services) return onIdTokenChanged(services.auth, (user) => change(user?.emailVerified ? user.uid : null), () => change(null));
    change(null);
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
