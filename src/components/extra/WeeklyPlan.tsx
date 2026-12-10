'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { briefRecipes } from '@/lib/brief-recipes';
import { dateLabel, localDay, weekDays, weekLabel } from '@/lib/calendar';
import { recipeSlug } from '@/lib/screens';

type Slot = 'Almoço' | 'Jantar';
type Entry = { day: string; slot: Slot; recipe: string };
const storageKey = 'cantinho-weekly-plan-v1';
const slots: Slot[] = ['Almoço', 'Jantar'];
const recipes = briefRecipes.map(({ title }) => ({ title, slug: recipeSlug(title) }));

function readEntries(): Entry[] {
  try {
    const items: unknown = JSON.parse(window.localStorage.getItem(storageKey) ?? '[]');
    if (!Array.isArray(items)) return [];
    return items.filter((entry): entry is Entry => entry && /^\d{4}-\d{2}-\d{2}$/.test(entry.day) && slots.includes(entry.slot) && recipes.some(({slug}) => slug === entry.recipe));
  } catch {
    return [];
  }
}

export function WeeklyPlan() {
  const [today, setToday] = useState<Date>();
  const [offset, setOffset] = useState(0);
  const [day, setDay] = useState('');
  const [entries, setEntries] = useState<Entry[]>([]);
  const [slot, setSlot] = useState<Slot>('Almoço');
  const [recipe, setRecipe] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const now = new Date();
    setToday(now);
    setDay(localDay(now));
    setEntries(readEntries());
  }, []);

  function commit(updated: Entry[], feedback: string) {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(updated));
      setEntries(updated);
      setMessage(feedback);
    } catch {
      setMessage('Não foi possível salvar neste navegador. Tente novamente.');
    }
  }

  if (!today) return <p className="nc-extra-note" role="status">Abrindo o calendário…</p>;
  const days = weekDays(today, offset);

  function chooseWeek(direction: number) {
    const next = offset + direction;
    setOffset(next);
    setDay(localDay(next === 0 ? today! : weekDays(today!, next)[0]));
    setMessage('');
  }

  return <>
    <section className="nc-extra-card">
      <div className="nc-week-header">
        <button type="button" aria-label="Semana anterior" onClick={() => chooseWeek(-1)}><ChevronLeft /></button>
        <h2>{dateLabel.format(days[0])} a {dateLabel.format(days[6])}</h2>
        <button type="button" aria-label="Próxima semana" onClick={() => chooseWeek(1)}><ChevronRight /></button>
      </div>
      <div className="nc-week-grid" aria-label="Dias desta semana">
        {days.map((date) => {
          const key = localDay(date);
          return <button key={key} type="button" aria-label={date.toLocaleDateString('pt-BR', {dateStyle:'full'})} aria-pressed={key === day} onClick={() => setDay(key)}>
            <small>{weekLabel.format(date).replace('.', '')}</small><strong>{date.getDate()}</strong>
            {entries.some((entry) => entry.day === key) && <i aria-hidden="true" />}
          </button>;
        })}
      </div>
    </section>
    <section className="nc-extra-card">
      <h2><CalendarDays size={21} /> Refeições do dia</h2>
      <div className="nc-extra-rows">
        {slots.map((meal) => {
          const item = entries.find((entry) => entry.day === day && entry.slot === meal);
          const title = recipes.find((row) => row.slug === item?.recipe)?.title;
          return <div key={meal} className="nc-extra-row">
            <div><strong>{meal}</strong>{item && title ? <Link href={`/receitas/${item.recipe}`}>{title}</Link> : <small>Ainda sem receita</small>}</div>
            {item && <button type="button" aria-label={`Remover receita de ${meal.toLowerCase()}`} onClick={() => commit(entries.filter((entry) => entry !== item), 'Receita removida do dia.')}><Trash2 size={18} /></button>}
          </div>;
        })}
      </div>
      <form className="nc-extra-form" onSubmit={(event) => {
        event.preventDefault();
        if (!day || !recipes.some((item) => item.slug === recipe)) return;
        commit([...entries.filter((entry) => entry.day !== day || entry.slot !== slot), {day, slot, recipe}], `${slot} planejado.`);
        setRecipe('');
      }}>
        <div className="nc-form-pair">
          <label>Refeição<select aria-label="Refeição" value={slot} onChange={(event) => setSlot(event.target.value as Slot)}>{slots.map((value) => <option key={value}>{value}</option>)}</select></label>
          <label>Receita<select aria-label="Receita" required value={recipe} onChange={(event) => setRecipe(event.target.value)}><option value="">Escolher…</option>{recipes.map((item) => <option key={item.slug} value={item.slug}>{item.title}</option>)}</select></label>
        </div>
        <button type="submit" className="nc-primary"><Plus size={19} /> Planejar refeição</button>
      </form>
      {message && <p className="nc-extra-note" role="status">{message}</p>}
    </section>
    <p className="nc-extra-note">Por enquanto, o planejamento fica neste navegador. Ele ainda não sincroniza entre vocês.</p>
  </>;
}
