'use client';

import { CantinhoSelect } from '@/components/CantinhoSelect';
import { CoupleWaterReminder } from '@/components/CoupleWaterReminder';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { CalendarDays, CheckCircle2, ChevronRight, Copy, Droplet, HeartHandshake, Plus, ShoppingBasket, Trash2 } from 'lucide-react';
import { useSpace } from '@/hooks/useSpace';
import { coupleWaterEnabled, PartnerWaterCard } from '@/components/PartnerWaterCard';
import { BrandIcon } from '@/components/BrandIcon';
import type { useHydration } from '@/hooks/useHydration';
import { addShopping, changeShopping, createSpace, removeShopping, shoppingCategories, acceptInvite, watchMeals, watchShopping } from '@/lib/backend/household';
import type { Category, Meal, ShoppingItem } from '@/lib/backend/household';
import { formatLitres, localDay, weekDays } from '@/lib/calendar';
import { shoppingProgress } from '@/lib/rotina-motion';

export function FirebaseCouple({hydration}: {hydration: ReturnType<typeof useHydration>}) {
  const {uid,space,error,loading}=useSpace();
  const [invalid,setInvalid]=useState('');
  const [busy,setBusy]=useState(false);
  const [code,setCode]=useState('');
  const [status,setStatus]=useState('');

  async function action(kind:'create'|'join') {
    if (!uid || busy) return;
    setBusy(true);setStatus('');setInvalid('');
    try {
      if (kind==='create') {await createSpace(uid);setStatus('Espaço criado. Compartilhe o convite com seu par.');}
      else {await acceptInvite(uid,code);setCode('');setStatus('Vocês já podem compartilhar a rotina.');}
    } catch (e) {setInvalid(e instanceof Error && kind==='join' ? e.message : 'Não foi possível criar o espaço agora.');}
    finally {setBusy(false);}
  }

  if (loading) return <p className="nc-extra-note" role="status">Carregando seu espaço…</p>;
  if (error) return <p className="nc-extra-note" role="status">Não foi possível carregar o espaço. Atualize e tente de novo.</p>;
  if (!uid) return <Link className="nc-primary" href="/login">Entrar para conectar os perfis</Link>;
  if (space?.partner) {
    const own = hydration.userId !== uid || hydration.loading ? 'Carregando…'
      : hydration.readError ? 'Não foi possível consultar'
      : hydration.totalMl === 0 ? 'Sem registros hoje' : formatLitres(hydration.totalMl) + ' L';
    return <>
      {coupleWaterEnabled && <section className="nc-extra-card nc-pair-dashboard" aria-labelledby="pair-water-title">
        <h2 id="pair-water-title"><Droplet size={22} /> Água de hoje</h2>
        <div className="brief-pair">
          <Link href="/agua" className="brief-water-card"><BrandIcon name="water" size={35} />
            <span className="nc-pair-copy"><b>Você</b><strong className="nc-pair-value" aria-live="polite">{own}</strong></span>
            <small className="brief-private-caption">Registrar água</small>
          </Link>
          <PartnerWaterCard day={hydration.day} avatar={<BrandIcon name="heart" size={35} />} />
        </div>
        <CoupleWaterReminder key={uid} uid={uid} />
      </section>}
      <section className="nc-extra-card nc-pair-dashboard" aria-labelledby="pair-routine-title">
        <h2 id="pair-routine-title"><HeartHandshake size={22} /> Rotina em dupla</h2>
        <Link className="nc-extra-row" href="/planejamento"><CalendarDays size={19} /><b>Planejar refeições</b><ChevronRight size={18} /></Link>
        <Link className="nc-extra-row" href="/compras"><ShoppingBasket size={19} /><b>Abrir lista de compras</b><ChevronRight size={18} /></Link>
        <Link className="nc-extra-row" href="/casal/progresso"><CheckCircle2 size={19} /><b>Ver progresso da semana</b><ChevronRight size={18} /></Link>
      </section>
    </>;
  }
  return <section className="nc-extra-card">
    {space ? <>
      <h2><HeartHandshake size={22}/>Convide seu par</h2>
      {coupleWaterEnabled && <p>Depois de conectar, vocês veem quanto cada um bebeu hoje. Peso, altura, meta e histórico ficam na conta de cada pessoa.</p>}
      {!space.partner && space.owner===uid && <>
        <p>O convite é de uso único e expira em até 24 horas.</p>
        <label className="nc-extra-form">Código para compartilhar<input value={space.inviteCode} readOnly aria-label="Código para compartilhar" /></label>
        <button type="button" className="nc-primary" onClick={async()=>{
          try {await navigator.clipboard.writeText(space.inviteCode);setStatus('Convite copiado.');}
          catch {setStatus('Selecione e copie o código pelo campo acima.');}
        }}><Copy size={18}/> Copiar convite</button>
      </>}
    </> : <>
      <h2><HeartHandshake size={22}/> Conectar nossos perfis</h2>
      <button type="button" className="nc-primary" disabled={busy} onClick={()=>void action('create')}>Criar nosso espaço</button>
      <form className="nc-extra-form" onSubmit={(e)=>{e.preventDefault();void action('join');}}>
        <label>Código do convite<input value={code} onChange={(e)=>setCode(e.target.value)} maxLength={32} required /></label>
        <button type="submit" className="nc-primary" disabled={busy}>Aceitar convite</button>
      </form>
    </>}
    {status&&<p role="status">{status}</p>}{invalid&&<p role="alert">{invalid}</p>}
  </section>;
}

export function FirebaseShopping({onLogin,onCelebrate}:{onLogin:()=>void;onCelebrate:(detail:string)=>void}) {
  const {uid,space,loading,error}=useSpace();
  const [list,setList]=useState<{id:string;rows:ShoppingItem[]}>();
  const [filter,setFilter]=useState<'Todos'|Category>('Todos');
  const [category,setCategory]=useState<Category>('Outros');
  const [name,setName]=useState('');
  const [quantity,setQuantity]=useState('');
  const [message,setMessage]=useState('');
  const [busy,setBusy]=useState(false);
  const id=space?.partner ? space.id : undefined;
  const lock=useRef(false);
  const current=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    if (!id) return;
    return watchShopping(id,(rows)=>setList({id,rows}),()=>setMessage('Não foi possível consultar a lista.'),true);
  },[id]);

  async function submit(op:()=>Promise<void>) {
    if (lock.current) return;
    lock.current=true;
    setBusy(true);setMessage('');
    try {await op();} catch {setMessage('Não foi possível salvar a mudança. Tente novamente.');}
    finally {lock.current=false;setBusy(false);}
  }

  if (loading) return <p role="status">Carregando a lista…</p>;
  if (error) return <p role="status">Não foi possível abrir o seu espaço.</p>;
  if (!uid) return <section className="nc-extra-card"><p>Entre para ver as compras do casal.</p><button type="button" className="nc-primary" onClick={onLogin}>Entrar na minha conta</button></section>;
  if (!space?.partner) return <section className="nc-extra-card"><p>Conectem os dois perfis para usar a lista compartilhada.</p><Link className="nc-primary" href="/casal">Conectar perfis</Link></section>;
  const rows=list?.id===id ? list?.rows??[] : [];
  const progress=shoppingProgress(rows);
  const visible=rows.filter((row)=>filter==='Todos'||row.category===filter);
  return <section className="nc-extra-card nc-shopping-motion">
    <h2>Nossa lista compartilhada</h2>
    {list?.id===id && <div className="nc-shopping-meter">
      <p role="status"><strong>{progress.total>0 && progress.checked===progress.total ? 'Tudo comprado' : 'Compras da vez'}</strong><span>{progress.checked} de {progress.total} {progress.total===1?'item':'itens'}</span></p>
      <div aria-hidden="true"><span style={{transform:`scaleX(${progress.ratio})`}}/></div>
    </div>}
    <div className="brief-pills">{(['Todos',...shoppingCategories] as const).map(item=><button type="button" key={item} aria-pressed={filter===item} onClick={()=>setFilter(item)}>{item}</button>)}</div>
    <div className="nc-extra-rows" ref={current} tabIndex={-1} aria-label="Itens da lista">{visible.map(row=><div className="nc-extra-row" data-checked={row.checked} key={row.id}>
      <label><input type="checkbox" checked={row.checked} aria-disabled={busy} onChange={(e)=>{if (lock.current) return;const checked=e.target.checked; void submit(async()=>{await changeShopping(space.id,row.id,checked); if(checked) onCelebrate('Compra marcada como concluída.');});}}/> <span><strong>{row.name}</strong>{row.quantity&&<small>{row.quantity}</small>}</span></label>
      <button type="button" aria-disabled={busy} aria-label={'Remover '+row.name} onClick={(event)=>{const focused=event.currentTarget===document.activeElement; void submit(async()=>{await removeShopping(space.id,row.id); if (focused && document.activeElement===document.body) current.current?.focus();});}}><Trash2 size={18}/></button>
    </div>)}</div>
    {!visible.length&&<p>{list?.id===id?'Nenhum item nessa seleção.':'Carregando os itens…'}</p>}
    <form className="nc-extra-form" onSubmit={(event)=>{
      event.preventDefault();
      if (!name.trim()) return;
      void submit(async()=>{await addShopping(space.id,uid,{name:name.trim(),quantity:quantity.trim(),category});setName('');setQuantity('');setFilter('Todos');onCelebrate('Item adicionado à lista.');});
    }}>
      <label>Produto<input value={name} onChange={(e)=>setName(e.target.value)} maxLength={100} required/></label>
      <div className="nc-form-pair">
        <label>Quantidade<input value={quantity} onChange={(e)=>setQuantity(e.target.value)} maxLength={50}/></label>
        <CantinhoSelect<Category> label="Categoria" value={category} onValueChange={setCategory} options={shoppingCategories.map(value=>({value,label:value}))} disabled={busy} />
      </div>
      <button className="nc-primary" disabled={busy} type="submit"><Plus size={18}/> Adicionar item</button>
    </form>
    {message&&<p role="status">{message}</p>}
  </section>;
}

export function FirebaseProgress() {
  const {uid,space,loading,error}=useSpace();
  const [shopping,setShopping]=useState<{id:string;rows:ShoppingItem[]}>();
  const [meals,setMeals]=useState<{id:string;rows:Meal[]}>();
  const [failed,setFailed]=useState(false);
  const id=space?.partner ? space.id : null;
  useEffect(()=>{
    if (!id) return;
    const days=weekDays(new Date());
    const a=watchShopping(id,(rows)=>setShopping({id,rows}),()=>setFailed(true));
    const b=watchMeals(id,localDay(days[0]),localDay(days[6]),(rows)=>setMeals({id,rows}),()=>setFailed(true));
    return ()=>{a();b();};
  },[id]);
  if (loading) return <p role="status">Abrindo o espaço…</p>;
  if (error||failed) return <p role="status">Não foi possível carregar o progresso.</p>;
  if (!uid) return <Link className="nc-primary" href="/login">Entrar na minha conta</Link>;
  if (!id) return <Link className="nc-primary" href="/casal">Conectar os dois perfis</Link>;
  if (shopping?.id!==id || meals?.id!==id) return <p role="status">Carregando a rotina da semana…</p>;
  const purchases = shoppingProgress(shopping.rows);
  return <section className="nc-extra-card">
    <h2><CheckCircle2 size={20}/> Esta semana, em conjunto</h2>
    <Link className="nc-extra-row" href="/planejamento"><b>Refeições planejadas</b><strong>{meals.rows.length}</strong></Link>
    <Link className="nc-extra-row nc-pair-shopping" href="/compras">
      <b>Itens comprados</b><strong>{purchases.checked}/{purchases.total}</strong>
      {purchases.total > 0 && <span className="nc-pair-progress" aria-hidden="true"><span style={{width: (purchases.ratio * 100) + '%'}} /></span>}
    </Link>
    <p>{coupleWaterEnabled ? 'O total de água de hoje aparece no Início. Os registros detalhados ficam individuais.' : 'Os registros de água continuam individuais.'}</p>
  </section>;
}
