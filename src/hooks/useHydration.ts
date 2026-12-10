'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { createClient } from '@/lib/supabase';

export function useHydration() {
  const supabase = useMemo(() => createClient(), []);
  const [userId, setUserId] = useState<string | null>(null);
  const [totalMl, setTotalMl] = useState(0);
  const [goalMl, setGoalMl] = useState(2300);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async (currentUserId: string | null) => {
    if (!supabase || !currentUserId) {
      setUserId(currentUserId);
      setTotalMl(0);
      setGoalMl(2300);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setDate(end.getDate() + 1);

    const [goalResult, logsResult] = await Promise.all([
      supabase.from('hydration_goals').select('daily_goal_ml').eq('user_id', currentUserId).maybeSingle(),
      supabase.from('water_logs').select('amount_ml').eq('user_id', currentUserId).gte('consumed_at', start.toISOString()).lt('consumed_at', end.toISOString()),
    ]);

    if (goalResult.error || logsResult.error) {
      setError('Não foi possível carregar seus registros de água.');
    } else {
      setGoalMl(goalResult.data?.daily_goal_ml ?? 2300);
      setTotalMl((logsResult.data ?? []).reduce((sum, row) => sum + row.amount_ml, 0));
    }
    setUserId(currentUserId);
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (active) void refresh(data.user?.id ?? null);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) void refresh(session?.user.id ?? null);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [supabase, refresh]);

  const addWater = useCallback(async (amountMl: number) => {
    if (!supabase || !userId) {
      setError('Entre na sua conta para salvar seu consumo de água.');
      return false;
    }
    if (!Number.isInteger(amountMl) || amountMl < 30 || amountMl > 2000) {
      setError('Informe um volume entre 30 ml e 2.000 ml.');
      return false;
    }

    const { error: insertError } = await supabase.from('water_logs').insert({
      user_id: userId,
      amount_ml: amountMl,
    });

    if (insertError) {
      setError('Não foi possível salvar este registro. Tente novamente.');
      return false;
    }

    setTotalMl((current) => current + amountMl);
    setError(null);
    return true;
  }, [supabase, userId]);

  const updateGoal = useCallback(async (nextGoal: number) => {
    if (!supabase || !userId || !Number.isInteger(nextGoal) || nextGoal < 250 || nextGoal > 8000) return false;
    const { error: upsertError } = await supabase.from('hydration_goals').upsert({
      user_id: userId,
      daily_goal_ml: nextGoal,
      updated_at: new Date().toISOString(),
    });
    if (upsertError) {
      setError('Não foi possível atualizar sua meta.');
      return false;
    }
    setGoalMl(nextGoal);
    return true;
  }, [supabase, userId]);

  return { userId, totalMl, goalMl, loading, error, addWater, updateGoal, refresh: () => refresh(userId) };
}
