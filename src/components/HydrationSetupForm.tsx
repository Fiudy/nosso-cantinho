'use client';

import { useRef, useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Droplet, LockKeyhole } from 'lucide-react';
import { storeHydrationSetup } from '@/lib/backend/personal';
import { hydrationEstimate, parseWeightGrams, validHydrationSetup, type HydrationSetup } from '@/lib/hydration-setup';

type Props = {
  uid: string; profile: HydrationSetup | null; previousGoal: number | null;
  editing: boolean; signingOut: boolean; signOutError: boolean;
  onSignOut: () => void; onSaved: (profile: HydrationSetup) => void;
};

export function HydrationSetupForm({ uid, profile, previousGoal, editing, signingOut, signOutError, onSignOut, onSaved }: Props) {
  const [weight, setWeight] = useState(profile ? String(profile.weightGrams / 1000).replace('.', ',') : '');
  const [height, setHeight] = useState(profile ? String(profile.heightCm) : '');
  const [goal, setGoal] = useState(previousGoal === null ? '' : String(previousGoal));
  const [manual, setManual] = useState(previousGoal !== null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);
  const grams = parseWeightGrams(weight);
  const estimate = hydrationEstimate(grams);
  const target = manual ? goal : estimate === null ? '' : String(estimate);
  const format = (ml: number) => new Intl.NumberFormat('pt-BR', {maximumFractionDigits:3}).format(ml / 1000);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (savingRef.current || signingOut) return;
    const data = {weightGrams:grams, heightCm:Number(height), goalMl:Number(target)};
    if (!validHydrationSetup(data)) {
      setError('Informe o peso e a altura em kg e cm e uma meta válida em mL.');
      return;
    }
    savingRef.current = true;
    setSaving(true);
    setError('');
    try { await storeHydrationSetup(uid,data); onSaved(data); }
    catch { setError('Não foi possível salvar agora. Confira sua conexão e tente novamente.'); }
    finally { savingRef.current = false; setSaving(false); }
  }

  return <main id="conteudo" className="nc-auth nc-hydration-setup nc-auth-arrive">
    <div className="nc-auth-art">
      <div className="nc-auth-brand"><Image src="/assets/brief/app-icon.webp" width={43} height={44} alt="" /><b>Nosso Cantinho</b></div>
      <Image className="nc-setup-art" src="/assets/brief/couple-water.webp" width={340} height={255} alt="" priority />
    </div>
    <section className="nc-auth-panel">
      <p className="nc-eyebrow">UM CUIDADO POR VEZ</p>
      <h1>{editing ? 'Ajuste sua hidratação' : 'Vamos definir sua meta de água?'}</h1>
      <p>Use uma estimativa inicial ou escolha a meta que já funciona para você.</p>
      <form onSubmit={save}>
        <div className="nc-setup-measurements">
          <label>Peso (kg)<input required inputMode="decimal" maxLength={7} placeholder="Ex.: 70,5" value={weight} onChange={e => setWeight(e.target.value)} /></label>
          <label>Altura (cm)<input required inputMode="numeric" type="number" min={100} max={250} step={1} placeholder="Ex.: 170" value={height} onChange={e => setHeight(e.target.value)} /></label>
        </div>
        <div className="nc-setup-estimate" data-estimate-ready={estimate !== null} aria-live="polite"><Droplet size={22} aria-hidden="true" /><div>
          <strong>{estimate !== null ? 'Estimativa inicial: ' + format(estimate) + ' L por dia' : 'Sua meta é ajustável'}</strong>
          <p>{estimate === null && grams !== null ? 'Para este peso, escolha uma meta manual em vez de extrapolar a estimativa.' : 'A estimativa usa o peso. A altura fica registrada no seu perfil, mas não muda o cálculo.'}</p>
          {estimate !== null && manual && <button type="button" className="nc-setup-link" onClick={() => setManual(false)}>Usar esta estimativa</button>}
        </div></div>
        <label>Meta diária (mL)<input required type="number" min={250} max={8000} step={1} value={target}
          onChange={e => { setManual(true); setGoal(e.target.value); }} placeholder="Ex.: 2300" /></label>
        <small>É uma referência geral para adultos, não uma prescrição. Se você recebeu uma orientação de saúde, use a meta indicada para você.</small>
        {error && <p className="nc-auth-feedback" role="alert">{error}</p>}
        <button className="nc-primary" type="submit" disabled={saving || signingOut}>{saving ? 'Salvando…' : editing ? 'Salvar alterações' : 'Salvar e entrar'}</button>
      </form>
      <div className="nc-private-note"><LockKeyhole size={19} aria-hidden="true" /><p>Seu peso, sua altura e seu consumo ficam privados na sua conta.</p></div>
      {editing ? <Link href="/agua/meta" className="nc-setup-link">Voltar sem alterar</Link> : <button type="button" className="nc-setup-link" disabled={saving || signingOut} onClick={onSignOut}>Sair da conta</button>}
      {signOutError && <p role="alert">Não foi possível sair. Tente novamente.</p>}
    </section>
  </main>;
}
