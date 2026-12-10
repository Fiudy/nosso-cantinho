'use client';

import { useEffect, useMemo, useState } from 'react';
import { BellRing, Check, Smartphone } from 'lucide-react';
import { createClient } from '@/lib/supabase';
import { useFirebaseBackend } from '@/lib/backend/firebase';

function decodeBase64Url(value: string) {
  const padding = '='.repeat((4 - value.length % 4) % 4);
  const base64 = (value + padding).replace(/-/g, '+').replace(/_/g, '/');
  const raw = window.atob(base64);
  return Uint8Array.from(raw, (character) => character.charCodeAt(0));
}

export function PushManager({ onChange }: { onChange?: () => void } = {}) {
  const supabase = useMemo(() => createClient(), []);
  const [state, setState] = useState<'idle' | 'busy' | 'enabled' | 'unsupported' | 'error'>('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (useFirebaseBackend || !('serviceWorker' in navigator)) return;
    let active = true;
    navigator.serviceWorker.getRegistration('/sw.js').then(async (registration) => {
      const existing = await registration?.pushManager.getSubscription();
      if (active && existing) setState('enabled');
    });
    return () => { active = false; };
  }, []);

  const enable = async () => {
    if (!supabase) { setState('error'); setMessage('Configure o Supabase antes de ativar os lembretes.'); return; }
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setState('error'); setMessage('Entre na sua conta antes de ativar os lembretes.'); return; }

    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) {
      setState('unsupported');
      setMessage('Este navegador não oferece suporte a notificações push.');
      return;
    }

    const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
    if (!publicKey) {
      setState('error');
      setMessage('A chave pública VAPID ainda não foi configurada.');
      return;
    }

    setState('busy');
    setMessage('');
    try {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') {
        setState('error');
        setMessage('As notificações não foram autorizadas no navegador.');
        return;
      }

      const registration = await navigator.serviceWorker.register('/sw.js');
      const subscription = await registration.pushManager.getSubscription()
        ?? await registration.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: decodeBase64Url(publicKey),
        });

      const response = await fetch('/api/push/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(subscription),
      });
      const payload = await response.json() as { error?: string };
      if (!response.ok) throw new Error(payload.error ?? 'Não foi possível ativar os lembretes.');

      setState('enabled');
      setMessage('Pronto! Este dispositivo poderá receber seus lembretes.');
      onChange?.();
    } catch (error) {
      setState('error');
      setMessage(error instanceof Error ? error.message : 'Não foi possível ativar as notificações.');
    }
  };

  const disable = async () => {
    setState('busy');
    setMessage('');
    try {
      const registration = await navigator.serviceWorker.getRegistration('/sw.js');
      const subscription = await registration?.pushManager.getSubscription();
      if (subscription) {
        const response = await fetch('/api/push/subscribe', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ endpoint: subscription.endpoint }),
        });
        if (response.ok) await subscription.unsubscribe();
        else if (response.status === 401) await subscription.unsubscribe();
        else throw new Error('Não foi possível remover este dispositivo da sua conta.');
      }
      setState('idle');
      setMessage('Lembretes desativados neste dispositivo.');
      onChange?.();
    } catch (error) {
      setState('error');
      setMessage(error instanceof Error ? error.message : 'Não foi possível desativar os lembretes.');
    }
  };

  if (useFirebaseBackend) return <section className="nc-extra-card"><h2>Lembretes em preparação</h2><p>As notificações ainda não estão habilitadas neste ambiente.</p></section>;
  return <section className="push-manager">
    <div className="push-manager-icon"><BellRing size={19} /></div>
    <div className="push-manager-copy"><b>Cuidados que chegam até você</b><small>Ative lembretes de água neste dispositivo. Você pode desativá-los quando quiser.</small></div>
    {state === 'enabled'
      ? <button className="push-disable" onClick={disable}><Check size={15} /> Ativo · Desativar</button>
      : <button onClick={enable} disabled={state === 'busy'}>{state === 'busy' ? 'Aguarde...' : <><Smartphone size={15} /> Ativar</>}</button>}
    {message && <p role="status">{message}</p>}
  </section>;
}
