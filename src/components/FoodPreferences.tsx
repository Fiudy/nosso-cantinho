'use client';
import { useEffect, useMemo, useState } from 'react';
import { ChevronRight, Leaf, ListChecks, ShieldCheck } from 'lucide-react';
import { createClient } from '@/lib/supabase';

type Preference = { dietary_style: string | null; allergies: string[]; preferred_ingredients: string[] };
const fields = [
  { key: 'dietary_style', label: 'Estilo alimentar', icon: Leaf, placeholder: 'Ex.: vegetariana' },
  { key: 'allergies', label: 'Restrições alimentares', icon: ShieldCheck, placeholder: 'Ex.: amendoim, leite' },
  { key: 'preferred_ingredients', label: 'Alimentos que preferimos', icon: ListChecks, placeholder: 'Ex.: frango, legumes, frutas' },
] as const;
const empty: Preference = { dietary_style: null, allergies: [], preferred_ingredients: [] };
export function FoodPreferences({ userId, onLogin }: { userId: string | null; onLogin: () => void }) {
  const supabase = useMemo(createClient, []);
  const [loaded, setLoaded] = useState<{ userId: string; value: Preference } | null>(null);
  const [editing, setEditing] = useState<(typeof fields)[number]['key'] | null>(null);
  const [input, setInput] = useState('');
  const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!supabase || !userId) return;
    let current = true;
    supabase.from('food_preferences').select('dietary_style,allergies,preferred_ingredients').eq('user_id', userId).maybeSingle().then(({ data, error }) => {
      if (!current) return;
      if (error) setStatus('Não foi possível carregar as preferências.');
      else setLoaded({ userId, value: data ?? empty });
    });
    return () => { current = false; };
  }, [supabase, userId]);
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
            if (!supabase || busy) return;
            const value = key === 'dietary_style' ? input.trim() || null : input.split(',').map((item) => item.trim()).filter(Boolean);
            setBusy(true);
            try {
              const { data, error } = await supabase.from('food_preferences').upsert({ user_id: userId, [key]: value, updated_at: new Date().toISOString() }).select('dietary_style,allergies,preferred_ingredients').single();
              if (error) setStatus('Não foi possível salvar. Tente novamente.');
              else { setLoaded({ userId, value: data }); setEditing(null); setStatus('Preferência atualizada.'); }
            } finally { setBusy(false); }
          }}><label>{label}<input value={input} onChange={(event) => setInput(event.target.value)} placeholder={placeholder} maxLength={150} /></label><button disabled={busy}>Salvar</button></form>}
        </div>
      )}
    </div>
    {status && <p className="brief-hint" role="status">{status}</p>}
  </section>;
}
