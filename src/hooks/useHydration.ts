'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { watchAccount } from '@/lib/backend/auth';
import { readHydrationGoal, readWaterLogs, recordWater, storeHydrationGoal } from '@/lib/backend/personal';
import { moveHydrationDay, startOfHydrationDay } from '@/lib/calendar';

export function useHydration() {
  const current = useRef<string|null>(null);
  const request = useRef(0);
  const [userId, setUserId] = useState<string | null>(null);
  const [totalMl, setTotalMl] = useState(0);
  const [goalMl, setGoalMl] = useState(2300);
  const [loading, setLoading] = useState(true);
  const [readError, setReadError] = useState<string | null>(null);
  const [day, setDay] = useState(() => startOfHydrationDay(new Date()));
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async (uid: string | null, quiet=false) => {
    const revision = ++request.current;
    if (!quiet) setLoading(!!uid);
    setReadError(null);
    if (!uid) return;
    const start = startOfHydrationDay(new Date());
    if (!quiet) setDay(previous => +previous === +start ? previous : start);

    try {
      const [goal, logs] = await Promise.all([readHydrationGoal(uid), readWaterLogs(uid,start,moveHydrationDay(start,1))]);
      if (request.current !== revision) return;
      setDay(previous => +previous === +start ? previous : start);
      setGoalMl(goal);
      setTotalMl(logs.reduce((sum,row) => sum + row.amount_ml,0));
    } catch {
      if (request.current === revision) setReadError('Não foi possível carregar seus registros de água.');
    } finally {
      if (request.current === revision) setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const stop = watchAccount((id) => {
      if (!active) return;
      if (id !== current.current) {
        current.current = id;
        setUserId(id);
        setGoalMl(2300);
        setTotalMl(0);
        setError(null);
      }
      void refresh(id);
    });
    const invalidate = () => { request.current++; };
    return () => { active=false; invalidate(); stop(); };
  }, [refresh]);

  useEffect(() => {
    const resume = () => { void refresh(current.current, +day === +startOfHydrationDay(new Date())); };
    const timer = window.setTimeout(resume, Math.max(0, +moveHydrationDay(day,1) - Date.now()) + 50);
    window.addEventListener('focus', resume);
    return () => { window.clearTimeout(timer); window.removeEventListener('focus', resume); };
  }, [day, refresh]);

  const addWater = useCallback(async (amountMl: number) => {
    const uid = current.current;
    setError(null);
    if (!uid) { setError('Entre na sua conta para salvar seu consumo de água.'); return false; }
    if (!Number.isInteger(amountMl) || amountMl < 30 || amountMl > 2000) {
      setError('Informe um volume entre 30 ml e 2.000 ml.');
      return false;
    }
    try {
      await recordWater(uid, amountMl);
      if (current.current !== uid) return false;
      await refresh(uid,true);
      return current.current === uid;
    } catch {
      if (current.current === uid) setError('Não foi possível salvar este registro. Tente novamente.');
      return false;
    }
  }, [refresh]);

  const updateGoal = useCallback(async (nextGoal: number) => {
    const uid = current.current;
    if (!uid || !Number.isInteger(nextGoal) || nextGoal < 250 || nextGoal > 8000) return false;
    try {
      await storeHydrationGoal(uid,nextGoal);
      if (current.current !== uid) return false;
      setGoalMl(nextGoal);
      void refresh(uid);
      return true;
    } catch {
      if (current.current === uid) setError('Não foi possível atualizar sua meta.');
      return false;
    }
  }, [refresh]);

  return {userId,totalMl,goalMl,loading,error,readError,day,addWater,updateGoal,refresh:()=>refresh(current.current)};
}
