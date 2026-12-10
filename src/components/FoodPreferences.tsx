'use client';
import { useEffect, useState } from 'react';
import { ChevronRight, Leaf, ListChecks, ShieldCheck } from 'lucide-react';
import { readFoodPreferences, storeFoodPreference } from '@/lib/backend/personal';
import type { FoodPreferences as Preference } from '@/lib/backend/personal';
const fields = [
  { key: 'dietary_style', label: 'Estilo alimentar', icon: Leaf, placeholder: 'Ex.: vegetariana' },
  { key: 'allergies', label: 'Restrições alimentares', icon: ShieldCheck, placeholder: 'Ex.: amendoim, leite' },
  { key: 'preferred_ingredients', label: 'Alimentos que preferimos', icon: ListChecks, placeholder: 'Ex.: frango, legumes, frutas' },
] as const;
export function FoodPreferences({ userId, onLogin }: { userId: string | null; onLogin: () => void }) {
  const [loaded, setLoaded] = useState<{ userId: string; value: Preference } | null>(null);
  const [editing, setEditing] = useState<(typeof fields)[number]['key'] | null>(null);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!userId) return;
    let current = true;
    void readFoodPreferences(userId).then(
      (value) => { if (current) setLoaded({userId,value}); },
      () => { if (current) setStatus('Não foi possível carregar as preferências.'); },
    );
    return () => { current = false; };
  }, [userId]);
  const record = loaded?.userId === userId ? loaded?.value : undefined;
  const labelValue = (key: keyof Preference) => {
    const value = record?.[key];
    return (Array.isArray(value) ? value.join(', ') : value) || '';
  };
  return <section className="brief-food-block">
    <h2 className="brief-list-title"><Leaf size={18} /> Preferências alimentares</h2>
    <div className="brief-food-fields">
      {fields.map(({ key, label, icon: Icon, placeholder }) =>
        <div key={key}>
          <button className="brief-setting" disabled={busy} aria-expanded={Boolean(userId && editing === key)} onClick={() => {
            if (!userId) { onLogin(); return; }
            setInput(labelValue(key)); setEditing(editing === key ? null : key); setStatus('');
          }}><Icon /><span><b>{label}</b><small>{labelValue(key) || (userId ? 'Não informado' : 'Entre para configurar')}</small></span><ChevronRight /></button>
          {userId && editing === key && <form className="brief-goal" onSubmit={async (event) => {
            event.preventDefault();
            if (busy) return;
            const value = key === 'dietary_style' ? input.trim() || null : input.split(',').map((item) => item.trim()).filter(Boolean);
            setBusy(true);
            try {
              const data = await storeFoodPreference(userId,key,value);
              setLoaded({ userId, value: data }); setEditing(null); setStatus('Preferência atualizada.');
            } catch { setStatus('Não foi possível salvar. Tente novamente.'); } finally { setBusy(false); }
          }}><label>{label}<input value={input} onChange={(event) => setInput(event.target.value)} placeholder={placeholder} maxLength={150} /></label><button disabled={busy}>Salvar</button></form>}
        </div>
      )}
    </div>
    {status && <p className="brief-hint" role="status">{status}</p>}
  </section>;
}
