'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, Copy, HeartHandshake, Link2, LockKeyhole, UsersRound } from 'lucide-react';
import { createClient } from '@/lib/supabase';

type Membership = { couple_id: string; role: 'owner' | 'member' };

export function CoupleSetup() {
  const supabase = useMemo(() => createClient(), []);
  const [userId, setUserId] = useState<string | null>(null);
  const [membership, setMembership] = useState<Membership | null>(null);
  const [inviteCode, setInviteCode] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  const load = useCallback(async (id: string | null) => {
    setUserId(id);
    if (!supabase || !id) {
      setMembership(null);
      return;
    }
    const { data } = await supabase.from('couple_members').select('couple_id, role').eq('user_id', id).maybeSingle();
    setMembership(data as Membership | null);
    if (data?.role === 'owner') {
      const { data: pendingInvite } = await supabase.rpc('get_couple_invite');
      setInviteCode(typeof pendingInvite === 'string' ? pendingInvite : '');
    } else {
      setInviteCode('');
    }
  }, [supabase]);

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (active) void load(data.user?.id ?? null);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) void load(session?.user.id ?? null);
    });
    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [supabase, load]);

  const createSpace = async () => {
    if (!supabase || !userId) return;
    setBusy(true);
    setMessage('');
    const { data, error } = await supabase.rpc('create_couple_space', { p_name: 'Nosso Cantinho' });
    const result = Array.isArray(data) ? data[0] : data;
    if (error) setMessage(error.message);
    else if (result?.invite_code) {
      setInviteCode(result.invite_code);
      await load(userId);
      setMessage('Espaço criado! Compartilhe este convite com a outra pessoa.');
    }
    setBusy(false);
  };

  const joinSpace = async () => {
    if (!supabase || !userId || !joinCode.trim()) return;
    setBusy(true);
    setMessage('');
    const { error } = await supabase.rpc('join_couple_space', { p_invite_code: joinCode.trim() });
    if (error) setMessage(error.message);
    else {
      setInviteCode('');
      setJoinCode('');
      await load(userId);
      setMessage('Vocês estão conectados! O espaço compartilhado já está ativo.');
    }
    setBusy(false);
  };

  const copyInvite = async () => {
    if (!inviteCode || !navigator.clipboard) return;
    await navigator.clipboard.writeText(inviteCode);
    setCopied(true);
  };

  if (!supabase) return <section className="couple-setup"><LockKeyhole /><div><b>Conexão ainda não configurada</b><small>Adicione as variáveis do Supabase para habilitar o espaço compartilhado.</small></div></section>;
  if (!userId) return <section className="couple-setup"><LockKeyhole /><div><b>Entre na sua conta primeiro</b><small>Depois vocês poderão criar ou aceitar um convite para conectar os dois perfis.</small></div></section>;
  if (membership) return <section className="couple-connected-wrap"><section className="couple-connected"><div className="couple-connected-icon"><HeartHandshake /></div><div><b>Espaço compartilhado ativo</b><small>Seu perfil está conectado ao cantinho do casal. Dados pessoais continuam privados por padrão.</small></div><Check size={18} /></section>{inviteCode && <div className="invite-code"><span><small>CONVITE DE USO ÚNICO</small><strong>{inviteCode}</strong></span><button onClick={copyInvite} aria-label="Copiar convite">{copied ? <Check /> : <Copy />}</button></div>}</section>;

  return <section className="couple-setup-card">
    <div className="couple-setup-title"><UsersRound /><div><b>Conectar nossos perfis</b><small>Um cria o espaço e o outro entra com um convite de uso único.</small></div></div>
    <button className="primary-button full" onClick={createSpace} disabled={busy}>{busy ? 'Criando...' : 'Criar nosso espaço'}</button>
    {inviteCode && <div className="invite-code"><span><small>CONVITE DE USO ÚNICO</small><strong>{inviteCode}</strong></span><button onClick={copyInvite} aria-label="Copiar convite">{copied ? <Check /> : <Copy />}</button></div>}
    <div className="join-divider"><span>ou entre com um convite</span></div>
    <div className="join-code"><input value={joinCode} onChange={(event) => setJoinCode(event.target.value.toUpperCase())} maxLength={18} placeholder="Cole o código recebido" aria-label="Código de convite" /><button onClick={joinSpace} disabled={busy || joinCode.trim().length < 12}><Link2 size={16} /> Conectar</button></div>
    {message && <p className="couple-message" role="status">{message}</p>}
    <p className="couple-privacy"><LockKeyhole size={13} /> O código só pode ser usado uma vez e o espaço aceita apenas duas contas.</p>
  </section>;
}
