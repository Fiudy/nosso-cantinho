'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { moveHydrationDay, formatLitres } from '@/lib/calendar';
import { useSpace } from '@/hooks/useSpace';
import { shareDailyWater, watchSharedWater } from '@/lib/backend/household';
import { watchDailyWaterTotal } from '@/lib/backend/personal';
import { useFirebaseBackend } from '@/lib/backend/firebase';
import { coupleHref, type CoupleOrigin } from '@/lib/couple-navigation';

export const coupleWaterEnabled = useFirebaseBackend && process.env.NEXT_PUBLIC_COUPLE_WATER_ENABLED === 'true';

export function CoupleWaterSync({ day }: { day: Date }) {
  const {uid,space} = useSpace();
  const id = space?.partner ? space.id : undefined;
  const time = day.getTime();

  useEffect(() => {
    if (!uid || !id) return;
    const start = new Date(time);
    let raw: number | undefined;
    let shared: number | null | undefined;
    let inFlight = false;
    let active = true;
    const publish = () => {
      if (!active || inFlight || raw === undefined || shared === undefined || raw === shared || Date.now() >= +moveHydrationDay(start,1)) return;
      const total = raw;
      inFlight = true;
      void shareDailyWater(id,uid,start,total).then(() => {
        shared = total;
        inFlight = false;
        publish();
      }).catch(() => { inFlight = false; });
    };
    const stopShared = watchSharedWater(id,uid,start, value => {
      const first = shared === undefined;
      shared = value;
      if (first) publish();
    }, () => { shared = undefined; });
    const stopRaw = watchDailyWaterTotal(uid,start,moveHydrationDay(start,1),value => { raw = value; publish(); }, () => { raw = undefined; });
    window.addEventListener('online',publish);
    window.addEventListener('focus',publish);
    return () => {
      active = false;
      stopRaw(); stopShared();
      window.removeEventListener('online',publish);
      window.removeEventListener('focus',publish);
    };
  },[uid,id,time]);

  return null;
}

export function PartnerWaterCard({day,avatar,origin}: {day: Date; avatar: ReactNode; origin?: CoupleOrigin}) {
  const {uid,space,loading,error} = useSpace(coupleWaterEnabled);
  const id = space?.partner ? space.id : undefined;
  const partner = uid && space?.partner ? (space.owner === uid ? space.partner : space.owner) : undefined;
  const time = day.getTime();
  const key = id && uid && partner ? [id,uid,partner,time].join(':') : undefined;
  const [result,setResult] = useState<{key: string; total: number | null; failed?: boolean}>();

  useEffect(() => {
    if (!key || !id || !partner) return;
    return watchSharedWater(id,partner,new Date(time),
      total => setResult({key,total}),
      () => setResult({key,total:null,failed:true}));
  },[key,id,partner,time]);

  const latest = result?.key === key ? result : undefined;
  const label = !coupleWaterEnabled ? 'Espaço do casal' : error ? 'Não foi possível consultar' :
    loading ? 'Carregando…' : !key ? 'Conectar perfis' : !latest ? 'Carregando…' :
    latest.failed ? 'Não foi possível consultar' : latest.total === null ? 'Aguardando o primeiro acesso' :
    latest.total === 0 ? 'Sem registros hoje' : formatLitres(latest.total) + ' L';
  const caption = coupleWaterEnabled && key ? 'Total de hoje' : 'Veja como funciona';

  const body = <>
    {avatar}<span className="nc-pair-copy"><b>Meu par</b><strong className="nc-pair-value" aria-live="polite">{label}</strong></span>
    <small className="brief-private-caption">{caption}</small>
  </>;
  return origin
    ? <Link href={coupleHref(origin)} className="brief-water-card" aria-label={'Meu par: ' + label}>{body}</Link>
    : <div className="brief-water-card">{body}</div>;
}
