'use client';

import { useRef, useState, type FormEvent } from 'react';
import { LockKeyhole } from 'lucide-react';
import { changeAccountPassword } from '@/lib/backend/auth';
import { useFirebaseBackend } from '@/lib/backend/firebase';

export function AccountPassword({ uid }: { uid: string | null }) {
  const locked = useRef(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{text:string; ok:boolean} | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!uid || locked.current) return;
    const target = event.currentTarget;
    const fields = new FormData(target);
    const current = String(fields.get('current') ?? '');
    const next = String(fields.get('next') ?? '');
    if (next !== fields.get('confirm')) {
      setFeedback({text:'As duas senhas novas precisam ser iguais.',ok:false});
      return;
    }
    locked.current = true;
    setBusy(true);
    setFeedback(null);
    try {
      const result = await changeAccountPassword(uid,current,next);
      if (result === 'ok') { target.reset(); setFeedback({text:'Sua nova senha foi salva.',ok:true}); return; }
      const text = result === 'wrong_password' ? 'A senha atual não confere.'
        : result === 'weak_password' ? 'Escolha uma senha diferente da atual e com pelo menos 8 caracteres.'
        : result === 'no_session' ? 'Entre novamente antes de trocar sua senha.'
        : result === 'too_many_requests' ? 'Muitas tentativas. Aguarde um pouco e tente novamente.'
        : 'Não foi possível salvar agora. Confira sua conexão e tente novamente.';
      setFeedback({text,ok:false});
    } finally { locked.current = false; setBusy(false); }
  }

  return <section className="nc-extra-card">
    <h2><LockKeyhole size={21} /> Alterar minha senha</h2>
    {useFirebaseBackend ? <>
      <p>Use pelo menos 8 caracteres. A alteração vale só para esta conta.</p>
      <form onSubmit={submit} className="nc-extra-form">
        <label>Senha atual<input name="current" type="password" autoComplete="current-password" maxLength={4096} required /></label>
        <label>Nova senha<input name="next" type="password" autoComplete="new-password" minLength={8} maxLength={4096} required /></label>
        <label>Confirme a nova senha<input name="confirm" type="password" autoComplete="new-password" minLength={8} maxLength={4096} required /></label>
        <button type="submit" className="nc-primary" disabled={busy || !uid}>{busy ? 'Salvando…' : 'Salvar nova senha'}</button>
      </form>
      {feedback && <p className="nc-extra-note" role={feedback.ok ? 'status' : 'alert'}>{feedback.text}</p>}
    </> : <p>A alteração de senha não está disponível neste ambiente.</p>}
  </section>;
}
