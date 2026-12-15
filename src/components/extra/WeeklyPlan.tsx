'use client';

import { CantinhoSelect } from '@/components/CantinhoSelect';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { CalendarDays, ChevronLeft, ChevronRight, Plus, Trash2 } from 'lucide-react';
import { briefRecipes } from '@/lib/brief-recipes';
import { dateLabel, localDay, weekDays, weekLabel } from '@/lib/calendar';
import { recipeSlug } from '@/lib/screens';
import { useFirebaseBackend } from '@/lib/backend/firebase';
import { deleteMeal, saveMeal, watchMeals } from '@/lib/backend/household';
import { useSpace } from '@/hooks/useSpace';
import { dayDirection } from '@/lib/rotina-motion';

type Slot = 'Almoço' | 'Jantar';
type Entry = { day: string; slot: Slot; recipe: string };
const storageKey = 'cantinho-weekly-plan-v1';
const slots: Slot[] = ['Almoço', 'Jantar'];
const codeFor = (slot:Slot) => slot === 'Almoço' ? 'almoco' as const : 'jantar' as const;
const recipes = briefRecipes.map(({title,mealCategory,tag})=>({title,slug:recipeSlug(title),group:mealCategory??tag}));
const recipeOptions=[{value:'',label:'Escolher…',disabled:true},
  ...[...recipes].sort((a,b)=>a.group.localeCompare(b.group,'pt-BR')||a.title.localeCompare(b.title,'pt-BR'))
    .map(item=>({value:item.slug,label:item.title,group:item.group})),
];

function readEntries(): Entry[] {
  try {
    const items: unknown = JSON.parse(window.localStorage.getItem(storageKey) ?? '[]');
    if (!Array.isArray(items)) return [];
    return items.filter((entry): entry is Entry => entry && /^\d{4}-\d{2}-\d{2}$/.test(entry.day) && slots.includes(entry.slot) && recipes.some(({slug}) => slug === entry.recipe));
  } catch {
    return [];
  }
}

export function WeeklyPlan({onCelebrate}:{onCelebrate:(detail:string)=>void}) {
  const [today, setToday] = useState<Date>();
  const [offset, setOffset] = useState(0);
  const [{day, direction}, setDay] = useState({day:'',direction:'still'});
  const lock=useRef(false);
  function selectDay(next:string) {
    if (lock.current || next===day) return;
    setDay({day:next,direction:dayDirection(day,next)});
    setMessage('');
  }
  const [entries, setEntries] = useState<Entry[]>([]);
  const [slot, setSlot] = useState<Slot>('Almoço');
  const [recipe, setRecipe] = useState('');
  const [message, setMessage] = useState('');
  const [saving,setSaving]=useState(false);
  const household=useSpace(useFirebaseBackend);
  const sharedId=household.space?.partner ? household.space.id : null;
  const [shared,setShared]=useState<{id:string;week:string;entries:Entry[]}>();
  const weekStart=today ? localDay(weekDays(today,offset)[0]) : '';
  const weekEnd=today ? localDay(weekDays(today,offset)[6]) : '';
  const visible=sharedId ? (shared?.id===sharedId && shared.week===weekStart ? shared.entries : []) : entries;

  useEffect(() => {
    const now = new Date();
    setToday(now);
    setDay({day:localDay(now),direction:'still'});
    setEntries(readEntries());
  }, []);

  useEffect(()=>{
    if (!sharedId||!weekStart||!weekEnd) return;
    return watchMeals(sharedId,weekStart,weekEnd,(rows)=>{
      setShared({id:sharedId,week:weekStart,entries:rows.map(row=>({day:row.day,slot:row.slot==='almoco'?'Almoço':'Jantar',recipe:row.recipe}))});
    },()=>setMessage('Não foi possível sincronizar esta semana.'));
  },[sharedId,weekStart,weekEnd]);

  async function change(entry:Entry, remove=false) {
    if (lock.current || household.loading || household.error) return;
    if (!sharedId) {
      const next=entries.filter(item=>item.day!==entry.day||item.slot!==entry.slot);
      commit(remove ? next : [...next,entry],remove ? 'Receita removida do dia.' : `${entry.slot} planejado.`, !remove);
      return;
    }
    lock.current=true;
    setSaving(true);
    try {
      if (remove) await deleteMeal(sharedId,entry.day,codeFor(entry.slot));
      else await saveMeal(sharedId,{day:entry.day,slot:codeFor(entry.slot),recipe:entry.recipe});
      setMessage(remove ? 'Receita removida do dia.' : `${entry.slot} planejado.`);
      if (!remove) {setRecipe('');onCelebrate(`${entry.slot} planejado.`);}
    } catch {setMessage('Não foi possível salvar a refeição. Tente novamente.');}
    finally {lock.current=false;setSaving(false);}
  }

  function commit(updated: Entry[], feedback: string, celebrate: boolean) {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(updated));
      setEntries(updated);
      setMessage(feedback);
      if (celebrate) {setRecipe('');onCelebrate(feedback);}
    } catch {
      setMessage('Não foi possível salvar neste navegador. Tente novamente.');
    }
  }

  if (!today || household.loading) return <p className="nc-extra-note" role="status">Abrindo o calendário…</p>;
  if (household.error) return <p className="nc-extra-note" role="alert">Não foi possível abrir o calendário do casal.</p>;
  const days = weekDays(today, offset);

  function chooseWeek(direction: number) {
    if (lock.current || !today) return;
    const next = offset + direction;
    setOffset(next);
    selectDay(localDay(next === 0 ? today : weekDays(today, next)[0]));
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
          return <button key={key} type="button" aria-label={date.toLocaleDateString('pt-BR', {dateStyle:'full'})} aria-pressed={key === day} aria-current={key===localDay(today) ? 'date' : undefined} aria-disabled={saving} onClick={() => selectDay(key)}>
            <small>{weekLabel.format(date).replace('.', '')}</small><strong>{date.getDate()}</strong>
            {visible.some((entry) => entry.day === key) && <i aria-hidden="true" />}
          </button>;
        })}
      </div>
    </section>
    <section className="nc-extra-card">
      <div className="nc-plan-heading"><h2><CalendarDays size={21} /> Refeições do dia</h2>
        <p>{days.find(date=>localDay(date)===day)?.toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'})}</p>
      </div>
      <div className="nc-extra-rows nc-plan-meals" key={day} data-direction={direction}>
        {slots.map((meal) => {
          const item = visible.find((entry) => entry.day === day && entry.slot === meal);
          const title = recipes.find((row) => row.slug === item?.recipe)?.title;
          return <div key={meal} className="nc-extra-row">
            <div><strong>{meal}</strong>{item && title ? <Link href={`/receitas/${item.recipe}`}>{title}</Link> : <small>Ainda sem receita</small>}</div>
            {item && <button type="button" aria-label={`Remover receita de ${meal.toLowerCase()}`} disabled={saving} onClick={() => void change(item,true)}><Trash2 size={18} /></button>}
          </div>;
        })}
      </div>
      <form className="nc-extra-form" onSubmit={(event) => {
        event.preventDefault();
        if (!day || !recipes.some((item) => item.slug === recipe)) return;
        void change({day,slot,recipe});
      }}>
        <div className="nc-form-pair">
          <CantinhoSelect<Slot> label="Refeição" value={slot} onValueChange={setSlot} options={slots.map(value=>({value,label:value}))} disabled={saving} />
          <CantinhoSelect label="Receita" required value={recipe} onValueChange={setRecipe} options={recipeOptions} disabled={saving} />
        </div>
        <button type="submit" className="nc-primary" disabled={saving}><Plus size={19} /> Planejar refeição</button>
      </form>
      {message && <p className="nc-extra-note" role="status">{message}</p>}
    </section>
    <p className="nc-extra-note">{sharedId ? 'O calendário está sincronizado com o espaço do casal.' : 'O planejamento fica neste navegador até os dois perfis se conectarem.'}</p>
  </>;
}
