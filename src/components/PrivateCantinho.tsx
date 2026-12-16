'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Cantinho } from '@/components/Cantinho';
import { PrivateLaunchStatus } from '@/components/PrivateLaunchStatus';
import { HydrationSetupForm } from '@/components/HydrationSetupForm';
import { closeAccountSession, watchAccount } from '@/lib/backend/auth';
import { useFirebaseBackend } from '@/lib/backend/firebase';
import { readHydrationSetup } from '@/lib/backend/personal';
import type { HydrationSetup } from '@/lib/hydration-setup';

const hydrationSetupEnabled = useFirebaseBackend && process.env.NEXT_PUBLIC_HYDRATION_SETUP_ENABLED === 'true';

type Access =
  | { state: 'checking' | 'guest' | 'unavailable' }
  | { state: 'error'; uid: string }
  | { state: 'ready'; uid: string; profile: HydrationSetup | null; previousGoal: number | null };

export function PrivateCantinho({ pathname }: { pathname: string }) {
  const router = useRouter();
  const [access, setAccess] = useState<Access>({state:'checking'});
  const [retry, setRetry] = useState(0);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState(false);
  const editing = pathname === '/agua/configurar';

  useEffect(() => {
    let generation = 0;
    const stop = watchAccount((uid) => {
      const current = ++generation;
      if (!uid) { setAccess({state:'guest'}); return; }
      if (!hydrationSetupEnabled) { setAccess({state:'ready',uid,profile:null,previousGoal:null}); return; }
      // Unmount any previous account immediately while validating the current one.
      setAccess(old => old.state === 'ready' && old.uid === uid ? old : {state:'checking'});
      void readHydrationSetup(uid).then(
        data => { if (generation === current) setAccess({state:'ready',uid,...data}); },
        () => { if (generation === current) setAccess({state:'error',uid}); },
      );
    }, (uid) => {
      generation++;
      setAccess(old => old.state === 'ready' && old.uid === uid ? old : {state:'checking'});
    }, () => {
      generation++;
      setAccess({state:'unavailable'});
    });
    return () => { generation++; stop(); };
  }, [retry]);

  useEffect(() => {
    if (access.state === 'guest' && !signingOut) router.replace('/login');
    if (access.state === 'ready' && editing && !hydrationSetupEnabled) router.replace('/agua/meta');
  }, [access.state, editing, router, signingOut]);

  async function leave() {
    setSigningOut(true);
    setSignOutError(false);
    try { await closeAccountSession(); setAccess({state:'guest'}); }
    catch { setSignOutError(true); }
    finally { setSigningOut(false); }
  }

  function retryAccess() {
    setSignOutError(false);
    setAccess({state:'checking'});
    setRetry(value => value + 1);
  }

  if (signingOut) return <PrivateLaunchStatus key="exit" mode="signing-out" />;
  if (access.state === 'ready' && hydrationSetupEnabled && (!access.profile || editing)) {
    const uid = access.uid;
    return <HydrationSetupForm key={uid} uid={uid} profile={access.profile} previousGoal={access.previousGoal}
      editing={editing && Boolean(access.profile)} signingOut={signingOut} signOutError={signOutError} onSignOut={leave}
      onSaved={profile => {
        setAccess(old => old.state === 'ready' && old.uid === uid ? { ...old, profile, previousGoal: profile.goalMl } : old);
        if (editing) router.replace('/agua/meta');
      }} />;
  }
  if (access.state === 'ready' && !editing) return <Cantinho key={access.uid} pathname={pathname} onSignOut={leave} signOutError={signOutError} />;
  if (access.state === 'unavailable') return <PrivateLaunchStatus key="connection" mode="unavailable"
    onRetry={retryAccess} onSignOut={() => void leave()} signOutError={signOutError} />;
  if (access.state === 'guest') return <PrivateLaunchStatus key="guest" mode="redirecting" />;
  if (access.state !== 'error') return <PrivateLaunchStatus key={retry} mode="checking" onRetry={retryAccess} />;
  return <main id="conteudo" className="nc-auth nc-auth-wait"><div className="nc-auth-panel">
    <p className="nc-eyebrow">NOSSO CANTINHO</p>
    <h1>Não conseguimos carregar sua configuração</h1>
    <>
      <p role="alert">Confira sua conexão e tente novamente. Seus registros não foram alterados.</p>
      <button className="nc-primary" onClick={retryAccess}>Tentar novamente</button>
      <button type="button" disabled={signingOut} onClick={() => void leave()}>Sair da conta</button>
      {signOutError && <p role="alert">Não foi possível sair. Tente novamente.</p>}
    </>
  </div></main>;
}
