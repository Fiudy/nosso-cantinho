'use client';
import { useEffect, useRef, useState } from 'react';
import { useFirebaseBackend } from '@/lib/backend/firebase';
import { readFavorites, storeFavorite } from '@/lib/backend/personal';

const legacyKey = 'nc-favorites-v1';

export function useFavorites(uid:string|null, active:boolean) {
  const [legacy,setLegacy] = useState<string[]>([]);
  const [remote,setRemote] = useState<{uid:string; ids:string[]; error?:string}>();
  const [retry,setRetry] = useState(0);
  const [saving,setSaving] = useState(false);
  const lock = useRef(false);
  const scoped = remote?.uid === uid ? remote : undefined;

  useEffect(() => {
    if (!active) return;
    if (!useFirebaseBackend) {
      try {
        const data: unknown = JSON.parse(localStorage.getItem(legacyKey) ?? '[]');
        if (Array.isArray(data)) setLegacy(data.filter((entry): entry is string => typeof entry === 'string'));
      } catch {}
      return;
    }
    if (!uid) { setRemote(undefined); return; }
    let live = true;
    void readFavorites(uid).then(ids => { if (live) setRemote({uid,ids}); },
      () => { if (live) setRemote({uid,ids:[],error:'Não foi possível carregar seus favoritos.'}); });
    return () => { live = false; };
  },[uid, active, retry]);

  const toggle = async (id:string, title:string) => {
    if (!useFirebaseBackend) {
      const next = legacy.includes(title) ? legacy.filter(entry => entry !== title) : [...legacy,title];
      try { localStorage.setItem(legacyKey, JSON.stringify(next)); setLegacy(next); return next.includes(title) ? 'added' : 'removed'; } catch {}
      return;
    }
    if (!uid || !scoped || scoped.error || lock.current) return;
    lock.current = true;
    setSaving(true);
    const next = !scoped.ids.includes(id);
    try {
      await storeFavorite(uid,id,next);
      setRemote(previous => previous?.uid !== uid ? previous : {uid, ids:next ? [...new Set([...previous.ids,id])] : previous.ids.filter(value => value !== id)});
      return next ? 'added' : 'removed';
    } catch {
      setRemote(previous => previous?.uid !== uid ? previous : {...previous,error:'Não foi possível atualizar seus favoritos. Tente novamente.'});
    } finally { lock.current = false; setSaving(false); }
  };

  return {
    ids: useFirebaseBackend ? scoped?.ids ?? [] : legacy,
    has: (id:string,title:string) => (useFirebaseBackend ? scoped?.ids ?? [] : legacy).includes(useFirebaseBackend ? id : title),
    loading: useFirebaseBackend && Boolean(uid) && !scoped,
    error: scoped?.error,
    retry: () => { setRemote(undefined); setRetry(value => value + 1); },
    toggle, saving,
  };
}
