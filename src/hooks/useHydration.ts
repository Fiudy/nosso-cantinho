'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { watchAccount } from '@/lib/backend/auth';
import { readHydrationGoal, readWaterLogs, recordWater, storeHydrationGoal } from '@/lib/backend/personal';
import { moveDay, startOfDay } from '@/lib/calendar';

export function useHydration() {
  const current = useRef<string|null>(null);
  const request = useRef(0);
  const [userId, setUserId] = useState<string | null>(null);
  const [totalMl, setTotalMl] = useState(0);
  const [goalMl, setGoalMl] = useState(2300);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async (uid: string | null) => {
    const revision = ++request.current;
    setLoading(!!uid);
    setError(null);
    if (!uid) return;
    const start = startOfDay(new Date());
    try {
      const [goal, logs] = await Promise.all([readHydrationGoal(uid), readWaterLogs(uid,start,moveDay(start,1))]);
      if (request.current !== revision) return;
      setGoalMl(goal);
      setTotalMl(logs.reduce((sum,row) => sum + row.amount_ml,0));
    } catch {
      if (request.current === revision) setError('Não foi possível carregar seus registros de água.');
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
      }
      void refresh(id);
    });
    const invalidate = () => { request.current++; };
    return () => { active=false; invalidate(); stop(); };
  }, [refresh]);

  const addWater = useCallback(async (amountMl: number) => {
    const uid = current.current;
    if (!uid) { setError('Entre na sua conta para salvar seu consumo de água.'); return false; }
    if (!Number.isInteger(amountMl) || amountMl < 30 || amountMl > 2000) {
      setError('Informe um volume entre 30 ml e 2.000 ml.');
      return false;
    }
    try {
      await recordWater(uid, amountMl);
      if (current.current !== uid) return false;
      void refresh(uid);
      return true;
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

  return {userId,totalMl,goalMl,loading,error,addWater,updateGoal,refresh:()=>refresh(current.current)};
}
