'use client';

import Link from 'next/link';
import { useFirebaseBackend } from '@/lib/backend/firebase';
import { useEffect, useState } from 'react';
import { Droplet, Target } from 'lucide-react';
import { formatLitres, hydrationDateLabel as dateLabel, hydrationDay as localDay, moveHydrationDay as moveDay, hydrationWeekLabel as weekLabel, hydrationTimeLabel } from '@/lib/calendar';
import { useHydration } from '@/hooks/useHydration';
import { editWaterLog, readWaterLogs } from '@/lib/backend/personal';
import type { WaterLog } from '@/lib/backend/personal';

type Hydration = ReturnType<typeof useHydration>;

export function History({ hydration }: { hydration: Hydration }) {
  const today = hydration.day;
  const [data, setData] = useState<{user: string; rows: WaterLog[]; error?: boolean}>();
  const [retry, setRetry] = useState(0);
  const [pending, setPending] = useState<{uid:string; id:string; mode:'edit'|'delete'}>();
  const [draft, setDraft] = useState('');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{uid:string; text:string}>();
  const save = async (uid:string, id:string, amount:number|null) => {
    setSaving(true);
    try {
      await editWaterLog(uid,id,amount);
      setPending(undefined);
      setRetry(value => value + 1);
      setNotice({uid,text:amount === null ? 'Registro removido.' : 'Volume corrigido.'});
    } catch {
      setNotice({uid,text:'Não foi possível atualizar este registro. Tente de novo.'});
    } finally { setSaving(false); }
  };

  useEffect(() => {
    if (!hydration.userId) return;
    const user = hydration.userId;
    let active = true;
    void readWaterLogs(user,moveDay(today,-6),moveDay(today,1)).then(
      (rows) => { if (active) setData({user,rows}); },
      () => { if (active) setData({user, rows:[], error:true}); },
    );
    return () => { active=false; };
  }, [hydration.userId, today, retry]);

  if (hydration.loading) return <p role="status" className="nc-extra-note">Carregando sua conta…</p>;
  if (!hydration.userId) return <section className="nc-extra-card"><h2>Seus copos, só para você</h2><p>Entre para ver o que registrou nos últimos sete dias.</p><Link className="nc-primary" href="/login">Entrar na minha conta</Link></section>;
  if (!data || data.user !== hydration.userId) return <p role="status" className="nc-extra-note">Buscando seus registros…</p>;
  if (data.error) return <section className="nc-extra-card"><p role="status">Não foi possível carregar seus registros.</p><button type="button" className="nc-primary" onClick={() => setRetry(retry + 1)}>Tentar de novo</button></section>;

  const days = Array.from({length:7}, (_, i) => moveDay(today, i - 6));
  const totals = days.map((date) => data.rows.filter((row) => localDay(new Date(row.consumed_at)) === localDay(date)).reduce((sum,row) => sum + row.amount_ml, 0));
  const ceiling = Math.max(1, ...totals);
  return <>
    <section className="nc-extra-card">
      <h2><Droplet size={21} /> Últimos sete dias</h2>
      <div className="nc-chart">
        {days.map((date,i) => <div key={localDay(date)} aria-label={`${dateLabel.format(date)}: ${formatLitres(totals[i])} litros`} role="img">
          <span>{formatLitres(totals[i])} L</span><i style={{'--height': Math.max(3, Math.round(100 * totals[i] / ceiling)) + '%'} as React.CSSProperties} /><small>{weekLabel.format(date).replace('.', '')}</small>
        </div>)}
      </div>
    </section>
    <section className="nc-extra-card"><h2>Registros recentes</h2>
      {data.rows.length ? <div className="nc-extra-rows">{data.rows.slice(0,12).map((row) => {
        const date = new Date(row.consumed_at);
        return <div key={row.id}><div className="nc-extra-row"><span>{dateLabel.format(date)} · {hydrationTimeLabel.format(date)}</span><strong>{row.amount_ml.toLocaleString('pt-BR')} mL</strong></div>
          {pending?.id === row.id && pending.uid === data.user ? <form className="nc-extra-form" onSubmit={event => {
            event.preventDefault();
            if (!saving) void save(data.user,row.id,pending.mode === 'delete' ? null : Number(draft));
          }}>
            {pending.mode === 'edit' ? <label>Volume em mL<input type="number" required step={1} min={30} max={2000} value={draft} onChange={event => setDraft(event.target.value)} /></label> : <p>Remover este registro do histórico?</p>}
            <button className="nc-primary" disabled={saving}>{pending.mode === 'edit' ? 'Salvar correção' : 'Confirmar remoção'}</button>
            <button type="button" disabled={saving} onClick={() => setPending(undefined)}>Cancelar</button>
          </form> : <div className="nc-extra-row"><button type="button" disabled={saving} onClick={() => {setDraft(String(row.amount_ml));setPending({uid:data.user,id:row.id,mode:'edit'});}}>Corrigir volume</button><button type="button" disabled={saving} onClick={() => setPending({uid:data.user,id:row.id,mode:'delete'})}>Remover</button></div>}</div>;
      })}</div> : <p>Nenhum copo registrado nesse período.</p>}
      <div role="status">{notice?.uid === data.user ? notice.text : null}</div>
      <Link className="nc-primary" href="/agua">Registrar um copo</Link>
    </section>
  </>;
}

export function Goal({ hydration, onCelebrate }: { hydration: Hydration; onCelebrate:(detail:string)=>void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const goal = draft ?? String(hydration.goalMl);

  return <section className="nc-extra-card">
    <h2><Target size={21} /> Sua meta diária</h2>
    <p>Escolha um volume confortável para a sua rotina. É uma meta pessoal, não uma recomendação médica.</p>
    {hydration.loading ? <p role="status">Carregando sua conta…</p> : hydration.userId ? <form className="nc-extra-form" onSubmit={async (event) => {
      event.preventDefault();
      setMessage('');
      setSaving(true);
      try {
        if (await hydration.updateGoal(Number(goal))) {
          setDraft(null);
          setMessage('Meta atualizada.');
          onCelebrate('Meta diária atualizada.');
        } else setMessage('Não foi possível salvar. Confira o volume e tente de novo.');
      } finally { setSaving(false); }
    }}>
      <label>Meta de água em mL<input type="number" min={250} max={8000} step={1} value={goal} onChange={(event) => setDraft(event.target.value)} required /></label>
      <button type="submit" disabled={saving} className="nc-primary">{saving ? 'Salvando…' : 'Salvar minha meta'}</button>
    </form> : <Link href="/login" className="nc-primary">Entrar para definir minha meta</Link>}
    {message && <p className="nc-extra-note" role="status">{message}</p>}
    {useFirebaseBackend && process.env.NEXT_PUBLIC_HYDRATION_SETUP_ENABLED === 'true' && <Link href="/agua/configurar">Editar peso, altura e meta</Link>}
    <Link href="/agua/historico">Ver meus registros</Link>
  </section>;
}
