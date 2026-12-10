'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { Droplet, Target } from 'lucide-react';
import { dateLabel, formatLitres, localDay, moveDay, startOfDay, weekLabel } from '@/lib/calendar';
import { useHydration } from '@/hooks/useHydration';
import { createClient } from '@/lib/supabase';

type Hydration = ReturnType<typeof useHydration>;
type WaterLog = { id: string; consumed_at: string; amount_ml: number };

export function History({ hydration }: { hydration: Hydration }) {
  const supabase = useMemo(createClient, []);
  const [today] = useState(() => startOfDay(new Date()));
  const [data, setData] = useState<{user: string; rows: WaterLog[]; error?: boolean}>();
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    if (!supabase || !hydration.userId) return;
    const user = hydration.userId;
    const controller = new AbortController();
    void supabase.from('water_logs').select('id,consumed_at,amount_ml').eq('user_id', user)
      .gte('consumed_at', moveDay(today, -6).toISOString()).lt('consumed_at', moveDay(today, 1).toISOString())
      .order('consumed_at', { ascending: false }).limit(500).abortSignal(controller.signal)
      .then(({data: logs, error}) => {
        if (!controller.signal.aborted) setData({user, rows: (logs ?? []) as WaterLog[], error: !!error});
      });
    return () => controller.abort();
  }, [supabase, hydration.userId, today, retry]);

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
        return <div className="nc-extra-row" key={row.id}><span>{dateLabel.format(date)} · {date.toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'})}</span><strong>{row.amount_ml.toLocaleString('pt-BR')} mL</strong></div>;
      })}</div> : <p>Nenhum copo registrado nesse período.</p>}
      <Link className="nc-primary" href="/agua">Registrar um copo</Link>
    </section>
  </>;
}

export function Goal({ hydration }: { hydration: Hydration }) {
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
        } else setMessage('Não foi possível salvar. Confira o volume e tente de novo.');
      } finally { setSaving(false); }
    }}>
      <label>Meta de água em mL<input type="number" min={250} max={8000} step={1} value={goal} onChange={(event) => setDraft(event.target.value)} required /></label>
      <button type="submit" disabled={saving} className="nc-primary">{saving ? 'Salvando…' : 'Salvar minha meta'}</button>
    </form> : <Link href="/login" className="nc-primary">Entrar para definir minha meta</Link>}
    {message && <p className="nc-extra-note" role="status">{message}</p>}
    <Link href="/agua/historico">Ver meus registros</Link>
  </section>;
}
