'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, LockKeyhole } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { authenticateAccount } from '@/lib/backend/auth';
import { useFirebaseBackend } from '@/lib/backend/firebase';
import { CantinhoWelcome } from '@/components/CantinhoWelcome';
import { welcomeName } from '@/lib/welcome-scene';

export function SignIn({ createAccount: requestedSignup = false }: { createAccount?: boolean }) {
  const router = useRouter();
  const createAccount = requestedSignup && !useFirebaseBackend;
  const [revealed, setRevealed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; error: boolean } | null>(null);
  const [welcome, setWelcome] = useState<{ name: string } | null>(null);
  const submitted = useRef(false);
  const continueHome = useCallback(() => router.replace('/'), [router]);

  async function authenticate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitted.current) return;
    const form = new FormData(event.currentTarget);
    const email = String(form.get('email') ?? '').trim();
    const password = String(form.get('password') ?? '');
    const displayName = String(form.get('name') ?? '').trim();
    if (createAccount && !displayName) {
      setFeedback({ text: 'Informe como podemos chamar você.', error: true });
      return;
    }
    submitted.current = true;
    setBusy(true);
    setFeedback(null);
    try {
      const result = await authenticateAccount(email,password,createAccount ? displayName : undefined);
      if (result.kind === 'error') {
        const text = result.code === 'invalid_credentials' ? 'E-mail ou senha incorretos.'
          : result.code === 'access_closed' ? 'O acesso é exclusivo do casal.'
          : result.code === 'weak_password' ? 'Escolha uma senha mais forte.'
          : result.code === 'unavailable' ? 'O acesso está indisponível neste ambiente.'
          : 'Não foi possível concluir agora. Confira os dados e tente novamente.';
        setFeedback({ text, error: true });
      } else if (result.kind === 'signed-in') {
        setWelcome({ name: welcomeName(result.name) });
      } else {
        setFeedback({ text: 'Confira o link de confirmação no seu e-mail para concluir o cadastro.', error: false });
      }
    } catch {
      setFeedback({ text: 'Não foi possível conectar. Confira sua internet e tente de novo.', error: true });
    } finally {
      submitted.current = false;
      setBusy(false);
    }
  }

  if (welcome) return <CantinhoWelcome name={welcome.name} onContinue={continueHome} />;

  return <main id="conteudo" className="nc-auth nc-auth-arrive">
    <div className="nc-auth-art">
      <div className="nc-auth-brand"><Image src="/assets/brief/app-icon.webp" width={43} height={44} alt="" /><b>Nosso Cantinho</b></div>
      <Image className="nc-auth-couple" src="/assets/brief/hero-couple.webp" width={577} height={342} alt="" priority />
    </div>
    <div className="nc-auth-panel">
      <p className="nc-eyebrow">VIDA SAUDÁVEL A DOIS</p>
      <h1>{createAccount ? 'Crie seu acesso' : 'Entre no seu cantinho'}</h1>
      <p>Cada um tem sua conta. O cantinho vocês compartilham.</p>
      <form onSubmit={authenticate} aria-busy={busy}>
        {createAccount && <label>Seu nome<input name="name" autoComplete="name" maxLength={60} required /></label>}
        <label>E-mail<input name="email" type="email" autoComplete="email" placeholder="voce@email.com" required /></label>
        <label>Senha<span className="nc-password"><input name="password" type={revealed ? 'text' : 'password'} autoComplete={createAccount ? 'new-password' : 'current-password'} minLength={createAccount ? 8 : undefined} required /><button type="button" aria-label={revealed ? 'Ocultar senha' : 'Mostrar senha'} onClick={() => setRevealed(!revealed)}>{revealed ? <EyeOff size={21} /> : <Eye size={21} />}</button></span>{createAccount && <small>Use pelo menos 8 caracteres.</small>}</label>
        <button className="nc-primary" disabled={busy} type="submit">{busy ? (createAccount ? 'Criando conta…' : 'Entrando…') : createAccount ? 'Criar conta' : 'Entrar'}</button>
      </form>
      {feedback && <p className="nc-auth-feedback" role={feedback.error ? 'alert' : 'status'}>{feedback.text}</p>}
      {!useFirebaseBackend && <p className="nc-auth-switch">{createAccount ? 'Já tem conta? ' : 'Ainda não tem conta? '}<Link href={createAccount ? '/login' : '/cadastro'}>{createAccount ? 'Entre aqui' : 'Criar meu acesso'}</Link></p>}
      <div className="nc-private-note"><LockKeyhole size={19} /><p>O espaço do casal só aparece para as duas contas conectadas. Seus dados pessoais não ficam públicos.</p></div>
    </div>
  </main>;
}
