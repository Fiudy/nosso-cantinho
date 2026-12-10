'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Eye, EyeOff, LockKeyhole } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { createClient } from '@/lib/supabase';

export function SignIn({ createAccount = false }: { createAccount?: boolean }) {
  const router = useRouter();
  const [revealed, setRevealed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; error: boolean } | null>(null);
  const [welcome, setWelcome] = useState<{ name: string } | null>(null);
  const continueRef = useRef<HTMLButtonElement>(null);
  const submitted = useRef(false);

  useEffect(() => {
    if (!welcome) return;
    continueRef.current?.focus({ preventScroll: true });
    const timeout = window.setTimeout(() => router.replace('/'), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1100 : 2400);
    return () => window.clearTimeout(timeout);
  }, [router, welcome]);

  async function authenticate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitted.current) return;
    const client = createClient();
    if (!client) { setFeedback({ text: 'O acesso está indisponível neste ambiente.', error: true }); return; }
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
      const { data, error } = createAccount
        ? await client.auth.signUp({ email, password, options: { data: { display_name: displayName } } })
        : await client.auth.signInWithPassword({ email, password });
      if (error) {
        const text = error.code === 'invalid_credentials' ? 'E-mail ou senha incorretos.'
          : error.code === 'email_not_confirmed' ? 'Confirme seu e-mail antes de entrar.'
          : error.code === 'weak_password' ? 'Escolha uma senha mais forte.'
          : 'Não foi possível concluir agora. Confira os dados e tente novamente.';
        setFeedback({ text, error: true });
      } else if (data.session) {
        const name: unknown = data.user?.user_metadata?.display_name;
        setWelcome({ name: typeof name === 'string' ? name.trim().split(/\s+/)[0].slice(0, 40) : '' });
      } else if (createAccount) {
        setFeedback({ text: 'Confira o link de confirmação no seu e-mail para concluir o cadastro.', error: false });
      } else {
        setFeedback({ text: 'Não foi possível iniciar a sessão. Tente novamente.', error: true });
      }
    } catch {
      setFeedback({ text: 'Não foi possível conectar. Confira sua internet e tente de novo.', error: true });
    } finally {
      submitted.current = false;
      setBusy(false);
    }
  }

  if (welcome) return <main id="conteudo" className="nc-welcome-scene">
    <span className="nc-welcome-kicker">NOSSO CANTINHO</span>
    <div className="nc-welcome-art"><Image src="/assets/brief/celebrating.webp" width={530} height={420} alt="" priority /></div>
    <div className="nc-welcome-copy"><h1>Que bom ter você aqui{welcome.name ? ', ' + welcome.name : ''}!</h1><p>Hoje tem mais um motivo pra se cuidar.</p></div>
    <button ref={continueRef} onClick={() => router.replace('/')}>Ir para o início</button>
  </main>;

  return <main id="conteudo" className="nc-auth">
    <div className="nc-auth-art">
      <Link href="/" className="nc-auth-back"><ArrowLeft size={19} /> Voltar ao início</Link>
      <div className="nc-auth-brand"><Image src="/assets/brief/app-icon.webp" width={43} height={44} alt="" /><b>Nosso Cantinho</b></div>
      <Image className="nc-auth-couple" src="/assets/brief/hero-couple.webp" width={577} height={342} alt="" priority />
    </div>
    <div className="nc-auth-panel">
      <p className="nc-eyebrow">VIDA SAUDÁVEL A DOIS</p>
      <h1>{createAccount ? 'Crie seu acesso' : 'Entre no seu cantinho'}</h1>
      <p>Cada um tem sua conta. O cantinho vocês compartilham.</p>
      <form onSubmit={authenticate}>
        {createAccount && <label>Seu nome<input name="name" autoComplete="name" maxLength={60} required /></label>}
        <label>E-mail<input name="email" type="email" autoComplete="email" placeholder="voce@email.com" required /></label>
        <label>Senha<span className="nc-password"><input name="password" type={revealed ? 'text' : 'password'} autoComplete={createAccount ? 'new-password' : 'current-password'} minLength={createAccount ? 8 : undefined} required /><button type="button" aria-label={revealed ? 'Ocultar senha' : 'Mostrar senha'} onClick={() => setRevealed(!revealed)}>{revealed ? <EyeOff size={21} /> : <Eye size={21} />}</button></span>{createAccount && <small>Use pelo menos 8 caracteres.</small>}</label>
        <button className="nc-primary" disabled={busy} type="submit">{busy ? 'Aguarde…' : createAccount ? 'Criar conta' : 'Entrar'}</button>
      </form>
      {feedback && <p className="nc-auth-feedback" role={feedback.error ? 'alert' : 'status'}>{feedback.text}</p>}
      <p className="nc-auth-switch">{createAccount ? 'Já tem conta? ' : 'Ainda não tem conta? '}<Link href={createAccount ? '/login' : '/cadastro'}>{createAccount ? 'Entre aqui' : 'Criar meu acesso'}</Link></p>
      <div className="nc-private-note"><LockKeyhole size={19} /><p>Sua hidratação é privada. Vocês só compartilham a lista de compras depois do convite.</p></div>
    </div>
  </main>;
}
