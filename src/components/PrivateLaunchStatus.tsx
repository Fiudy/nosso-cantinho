'use client';

import { Component, useEffect, useState } from 'react';
import type { ReactNode } from 'react';

const RECOVERY_DELAY = 8000;
const reload = () => window.location.reload();

type Mode = 'bundle' | 'checking' | 'redirecting' | 'signing-out' | 'unavailable' | 'bundle-error';
const messages: Record<Mode, string> = {
  bundle: 'Abrindo o Cantinho…',
  checking: 'Verificando seu acesso…',
  redirecting: 'Indo para a tela de entrada…',
  'signing-out': 'Saindo da conta…',
  unavailable: 'Não conseguimos verificar seu acesso',
  'bundle-error': 'Não conseguimos abrir o Cantinho',
};

export function PrivateLaunchStatus({ mode, onRetry = reload, onSignOut, signOutError }: {
  mode: Mode;
  onRetry?: () => void;
  onSignOut?: () => void;
  signOutError?: boolean;
}) {
  const error = mode === 'unavailable' || mode === 'bundle-error';
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (error || mode === 'signing-out') return;
    const timer = window.setTimeout(() => setSlow(true), RECOVERY_DELAY);
    return () => window.clearTimeout(timer);
  }, [error, mode]);
  return <main id={mode === 'bundle' ? undefined : 'conteudo'} className="nc-auth nc-auth-wait nc-private-launch">
    <section className="nc-auth-panel" aria-label="Abertura do Nosso Cantinho">
      <p className="nc-eyebrow">NOSSO CANTINHO</p>
      <h1>{messages[mode]}</h1>
      <p role={error ? 'alert' : 'status'}>{error || slow
        ? 'Confira sua conexão e tente novamente. Seus registros não foram alterados.'
        : 'Só um instante.'}</p>
      {(error || slow) && <button className="nc-primary" type="button" onClick={onRetry}>Tentar novamente</button>}
      {onSignOut && <button className="nc-setup-link" type="button" onClick={onSignOut}>Sair da conta</button>}
      {signOutError && <p role="alert">Não foi possível sair. Tente novamente.</p>}
    </section>
  </main>;
}

export class PrivateLaunchBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed ? <PrivateLaunchStatus mode="bundle-error" /> : this.props.children;
  }
}
