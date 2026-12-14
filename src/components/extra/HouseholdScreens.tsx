'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, ChevronRight, LockKeyhole, ShoppingCart, Smartphone, UsersRound } from 'lucide-react';
import { CoupleSetup } from '@/components/CoupleSetup';
import { PushManager } from '@/components/PushManager';
import { createClient } from '@/lib/supabase';
import { localDay, weekDays } from '@/lib/calendar';

type Account = { userId: string | null; loading: boolean };

export function Couple({ account }: {account: Account}) {
  return <>
    <CoupleSetup />
    {!account.loading && !account.userId && <Link className="nc-primary" href="/login">Entrar para conectar os perfis</Link>}
    <Link className="brief-setting" href="/casal/progresso"><UsersRound size={21} /><b>Progresso do casal</b><ChevronRight /></Link>
  </>;
}

type Progress = { member: boolean; members: number; planned: number; bought: number; shopping: number };
type ProgressState = { userId: string; progress?: Progress; error?: boolean };

export function CoupleProgress({ account }: {account:Account}) {
  const client = useMemo(createClient, []);
  const [state, setState] = useState<ProgressState>();
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    if (!client || !account.userId) return;
    const userId = account.userId;
    const controller = new AbortController();
    const signal = controller.signal;

    async function run() {
      const { data: member, error: memberError } = await client!.from('couple_members').select('couple_id').eq('user_id', userId).abortSignal(signal).maybeSingle();
      if (memberError) throw memberError;
      if (!member) {
        if (!signal.aborted) setState({userId, progress:{member:false, members:0, planned:0, bought:0, shopping:0}});
        return;
      }

      const couple = member.couple_id;
      const days = weekDays(new Date());
      const [members, plans, list] = await Promise.all([
        client!.from('couple_members').select('user_id', {count:'exact', head:true}).eq('couple_id', couple).abortSignal(signal),
        client!.from('meal_plans').select('id', {count:'exact', head:true}).eq('couple_id', couple).gte('planned_for',localDay(days[0])).lte('planned_for',localDay(days[6])).abortSignal(signal),
        client!.from('shopping_lists').select('id').eq('couple_id', couple).order('created_at').limit(1).abortSignal(signal).maybeSingle(),
      ]);
      if (members.error || plans.error || list.error) throw new Error();
      let bought = 0, shopping = 0;
      if (list.data?.id) {
        const results = await Promise.all([
          client!.from('shopping_items').select('id', {count:'exact', head:true}).eq('list_id', list.data.id).abortSignal(signal),
          client!.from('shopping_items').select('id', {count:'exact', head:true}).eq('list_id', list.data.id).eq('checked', true).abortSignal(signal),
        ]);
        if (results.some((result) => result.error)) throw new Error();
        shopping = results[0].count ?? 0;
        bought = results[1].count ?? 0;
      }
      if (!signal.aborted) setState({userId, progress:{member:true, members:members.count ?? 0, planned:plans.count ?? 0, bought, shopping}});
    }

    void run().catch(() => { if (!signal.aborted) setState({userId, error:true}); });
    return () => controller.abort();
  }, [account.userId, client, retry]);

  if (account.loading || (account.userId && state?.userId !== account.userId)) return <p className="nc-extra-note" role="status">Abrindo o espaço do casal…</p>;
  if (!account.userId) return <section className="nc-extra-card"><h2>Acompanhem o que fazem juntos</h2><p>Entre e conecte os dois perfis para ver a rotina compartilhada.</p><Link href="/login" className="nc-primary">Entrar na minha conta</Link></section>;
  if (state?.error) return <section className="nc-extra-card"><p role="status">Não foi possível consultar o espaço compartilhado.</p><button type="button" className="nc-primary" onClick={() => setRetry(retry + 1)}>Tentar de novo</button></section>;
  const progress = state?.progress;
  if (!progress?.member || progress.members < 2) return <section className="nc-extra-card"><h2>Conectem os dois perfis</h2><p>Os indicadores aparecem quando as duas contas estiverem no mesmo espaço.</p><Link href="/casal" className="nc-primary">Ver conexão do casal</Link></section>;

  return <>
    <section className="nc-extra-card">
      <h2>Esta semana, em conjunto</h2>
      <div className="nc-extra-rows">
        <div className="nc-extra-row"><div><strong><CalendarDays size={20} /> Refeições compartilhadas</strong><small>Rascunhos deste navegador não entram aqui</small></div><strong>{progress.planned}</strong></div>
        <Link href="/compras" className="nc-extra-row"><div><strong><ShoppingCart size={20} /> Compras marcadas</strong><small>Abrir a lista compartilhada</small></div><strong>{progress.bought}/{progress.shopping}</strong></Link>
      </div>
    </section>
    <p className="nc-extra-note">O painel nunca soma o consumo de água das duas contas. Cada pessoa vê apenas os próprios registros.</p>
  </>;
}

export function Privacy({shareDaily = false}: {shareDaily?: boolean}) {
  return <>
    <section className="nc-extra-card">
      <h2><LockKeyhole size={21} /> Somente você</h2>
      <ul className="nc-extra-checks">
        <li><CheckCircle2 size={18} /> Seus registros e sua meta de hidratação.</li>
        <li><CheckCircle2 size={18} /> Suas preferências e restrições alimentares.</li>
        <li><CheckCircle2 size={18} /> As notificações da sua conta e dos seus dispositivos.</li>
      </ul>
      <Link href="/preferencias" className="brief-setting">Rever preferências<ChevronRight /></Link>
    </section>
    <section className="nc-extra-card">
      <h2><UsersRound size={22} /> Depois de aceitar o convite</h2>
      <p>Somente os perfis conectados veem a lista de compras{shareDaily ? ' e o total de água de hoje de cada pessoa' : ' e os indicadores compartilhados'}. Metas, medidas pessoais, horários e histórico de hidratação ficam individuais.</p>
      <Link href="/casal" className="brief-setting">Gerenciar o espaço do casal<ChevronRight /></Link>
    </section>
  </>;
}

type Device = { id: string; device_label: string | null; created_at: string };

export function Devices({ account }: {account:Account}) {
  const client = useMemo(createClient, []);
  const [records, setRecords] = useState<{userId:string; devices: Device[]; error?: boolean}>();
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    if (!client || !account.userId) return;
    const userId = account.userId;
    const controller = new AbortController();
    void client.from('push_subscriptions').select('id,device_label,created_at').eq('user_id', userId)
      .order('created_at', {ascending:false}).abortSignal(controller.signal).then(({data,error}) => {
        if (!controller.signal.aborted) setRecords({userId, devices:(data ?? []) as Device[], error: !!error});
      });
    return () => controller.abort();
  }, [client, account.userId, revision]);

  return <>
    <PushManager onChange={() => setRevision((old) => old + 1)} />
    <section className="nc-extra-card">
      <h2><Smartphone size={21} /> Dispositivos da conta</h2>
      {account.loading ? <p role="status">Carregando sua conta…</p> : !account.userId ? <>
        <p>Entre para ver onde os seus lembretes estão registrados.</p>
        <Link className="nc-primary" href="/login">Entrar na minha conta</Link>
      </> : records?.userId !== account.userId ? <p role="status">Buscando dispositivos…</p> : records.error ? <><p role="status">Não foi possível consultar os dispositivos.</p><button type="button" className="nc-primary" onClick={() => setRevision(revision + 1)}>Tentar de novo</button></> : records.devices.length ? <div className="nc-extra-rows">
        {records.devices.map((device) => <div className="nc-extra-row" key={device.id}><div><strong>{device.device_label || 'Navegador cadastrado'}</strong><small>Ativado em {new Date(device.created_at).toLocaleDateString('pt-BR')}</small></div><CheckCircle2 size={20} /></div>)}
      </div> : <p>Nenhum dispositivo registrado.</p>}
    </section>
  </>;
}
