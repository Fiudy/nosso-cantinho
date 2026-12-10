'use client';
import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { Bell, CalendarDays, Check, ChevronRight, Droplets, Heart, Home, Leaf, ListChecks, LockKeyhole, Mail, Plus, Search, ShoppingBasket, Sparkles, Utensils, UserRound, X } from 'lucide-react';
import { createClient } from '@/lib/supabase';
import { useHydration } from '@/hooks/useHydration';
import { CoupleSetup } from '@/components/CoupleSetup';
import { PushManager } from '@/components/PushManager';

type Tab = 'home' | 'recipes' | 'water' | 'shopping' | 'profile';
const recipes = [
  { title: 'Bowl colorido de frango', time: '25 min', tag: 'Equilibrada', kcal: 420, image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1000&q=85', description: 'Frango grelhado, grãos e vegetais frescos para uma refeição completa.' },
  { title: 'Salada mediterrânea', time: '20 min', tag: 'Vegetariana', kcal: 360, image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1000&q=85', description: 'Folhas, legumes, grãos e um molho cítrico delicado.' },
  { title: 'Panquecas de banana e aveia', time: '15 min', tag: 'Café da manhã', kcal: 280, image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=1000&q=85', description: 'Uma opção simples, macia e gostosa para começar o dia.' },
];
const navigation: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Início', icon: Home }, { id: 'recipes', label: 'Receitas', icon: Utensils }, { id: 'water', label: 'Água', icon: Droplets }, { id: 'shopping', label: 'Compras', icon: ShoppingBasket }, { id: 'profile', label: 'Perfil', icon: UserRound },
];
function Avatar({ person = 'couple', size = 42 }: { person?: 'couple' | 'ana' | 'guilherme'; size?: number }) {
  return <span className="avatar" style={{ width: size, height: size }}><Image src="/assets/avatars/couple-pixel-avatar.svg" alt={`Avatar ${person}`} fill sizes={`${size}px`} style={{ objectFit: 'cover', objectPosition: person === 'ana' ? '30% center' : '70% center' }} /></span>;
}
export default function Page() {
  const [tab, setTab] = useState<Tab>(() => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('tab') === 'water' ? 'water' : 'home');
  const hydration = useHydration();
  const water = hydration.totalMl;
  const [apiRecipes, setApiRecipes] = useState<Array<{ title: string; time: string; tag: string; kcal: number; image: string; description: string }>>([]);
  const [recipeSearchLoading, setRecipeSearchLoading] = useState(false);
  const [recipeSearchError, setRecipeSearchError] = useState('');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('Todas');
  const [items, setItems] = useState(['Tomate-cereja', 'Ovos', 'Aveia', 'Iogurte natural']);
  const [done, setDone] = useState<string[]>(['Tomate-cereja']);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [account, setAccount] = useState<'Guilherme' | 'Ana Bia'>('Guilherme');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [authMessage, setAuthMessage] = useState('');
  const [newItem, setNewItem] = useState('');
  const supabase = createClient();
  useEffect(() => {
    if (tab !== 'recipes' || query.trim().length < 2) { setApiRecipes([]); setRecipeSearchError(''); return; }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setRecipeSearchLoading(true); setRecipeSearchError('');
      try {
        const response = await fetch(`/api/recipes?q=${encodeURIComponent(query.trim())}`, { signal: controller.signal });
        const payload = await response.json() as { meals?: Array<{ title: string; image: string | null; category: string | null }>; error?: string };
        if (!response.ok) throw new Error(payload.error ?? 'Não foi possível buscar receitas.');
        setApiRecipes((payload.meals ?? []).filter((meal) => Boolean(meal.image)).map((meal) => ({ title: meal.title, time: 'Consulte o preparo', tag: meal.category ?? 'Receita', kcal: 0, image: meal.image ?? '', description: 'Receita encontrada no TheMealDB.' })));
      } catch (error) { if (!controller.signal.aborted) setRecipeSearchError(error instanceof Error ? error.message : 'Erro ao buscar receitas.'); }
      finally { if (!controller.signal.aborted) setRecipeSearchLoading(false); }
    }, 350);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [tab, query]);
  const visibleRecipes = useMemo(() => (query.trim().length >= 2 ? apiRecipes : recipes).filter((recipe) => (filter === 'Todas' || recipe.tag === filter) && recipe.title.toLowerCase().includes(query.toLowerCase())), [apiRecipes, filter, query]);
  const authenticate = async () => {
    if (!supabase) { setAuthMessage('O Supabase ainda não foi configurado. Adicione as variáveis de ambiente para ativar os dois acessos.'); return; }
    if (!email.trim() || password.length < 8) { setAuthMessage('Informe seu e-mail e uma senha com pelo menos 8 caracteres.'); return; }
    if (authMode === 'signup') {
      const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { display_name: displayName.trim() || account } } });
      setAuthMessage(error?.message ?? (data.user ? 'Conta criada. Confira seu e-mail para confirmar o cadastro.' : 'Não foi possível criar a conta.'));
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setAuthMessage(error?.message ?? 'Acesso realizado.');
    }
  };
  const heading = (eyebrow: string, title: string, description: string) => <div className="page-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>;
  return <main className="app-shell">
    <aside className="desktop-rail"><div className="brand"><span className="brand-heart">♡</span><span>Nosso<br />Cantinho</span></div><p className="rail-caption">NOSSO ESPAÇO</p><nav>{navigation.map(({ id, label, icon: Icon }) => <button key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}><Icon size={19} />{label}</button>)}</nav><div className="rail-couple"><Avatar /><span><b>Nosso cantinho</b><small>Guilherme + Ana Bia</small></span></div></aside>
    <section className="phone-content">
      <header className="topbar"><div className="brand-inline"><Avatar size={36} /><span><b>Nosso Cantinho</b><small>saúde a dois ♡</small></span></div><button className="icon-button" aria-label="Notificações"><Bell size={19} /><i /></button></header>
      {tab === 'home' && <>
        <section className="welcome"><div><span className="eyebrow">UM DIA DE CADA VEZ</span><h1>Bom ter vocês aqui. <em>♡</em></h1><p>Pequenos cuidados, grandes momentos juntos.</p></div><Image src="/assets/avatars/couple-pixel-avatar.svg" alt="Ilustração do casal" width={88} height={88} priority /></section>
        <section className="section"><div className="section-heading"><div><Droplets /><h2>Hidratação de hoje</h2></div><button onClick={() => setTab('water')}>Ver detalhes <ChevronRight size={15} /></button></div><div className="hydration-pair"><button className="hydration-card" onClick={() => setTab('water')}><span><Avatar size={30} /> Você</span><strong>{(water / 1000).toFixed(2).replace('.', ',')} L <small>/ {(hydration.goalMl / 1000).toFixed(1).replace('.', ',')} L</small></strong><div className="progress"><i style={{ width: `${Math.min(100, water / hydration.goalMl * 100)}%` }} /></div></button><button className="hydration-card ana" onClick={() => setTab('water')}><span><Avatar person="ana" size={30} /> Ana Bia</span><strong>Privado <small>· perfil individual</small></strong><div className="progress"><i style={{ width: '0%' }} /></div></button></div></section>
        <section className="section"><div className="section-heading"><div><Heart /><h2>Uma ideia para hoje</h2></div><button onClick={() => setTab('recipes')}>Receitas <ChevronRight size={15} /></button></div><button className="featured-recipe" onClick={() => setTab('recipes')}><img src={recipes[0].image} alt="Bowl de frango e vegetais" /><span><small>SUGESTÃO DO CASAL</small><b>{recipes[0].title}</b><em>{recipes[0].time} · {recipes[0].kcal} kcal</em></span><ChevronRight /></button></section>
        <section className="section"><div className="section-heading"><div><Sparkles /><h2>Um carinho na rotina</h2></div></div><div className="gentle-note"><Heart size={18} /><p>Não precisa fazer tudo hoje. Um copo de água e uma boa refeição já são um ótimo começo.</p></div></section>
        <div className="quick-actions"><button onClick={() => setTab('recipes')}><Utensils /><span><b>Encontrar receitas</b><small>Ideias para preparar juntos</small></span><ChevronRight /></button><button onClick={() => setTab('shopping')}><ListChecks /><span><b>Lista de compras</b><small>Organizada pelos dois</small></span><ChevronRight /></button></div>
      </>}
      {tab === 'recipes' && <><div className="page-heading"><span className="eyebrow">COMER BEM PODE SER LEVE</span><h1>Receitas</h1><p>Ideias gostosas para vocês dois.</p></div><label className="search-box"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar pratos e ingredientes" /></label><div className="filters">{['Todas', 'Equilibrada', 'Vegetariana', 'Café da manhã'].map((value) => <button key={value} className={filter === value ? 'selected' : ''} onClick={() => setFilter(value)}>{value}</button>)}</div><div className="section-heading list-heading"><h2>Para experimentar</h2><small>{recipeSearchLoading ? 'Buscando...' : `${visibleRecipes.length} sugestões`}</small></div>{recipeSearchError && <p className="auth-message" role="status">{recipeSearchError}</p>}{query.trim().length >= 2 && !recipeSearchLoading && visibleRecipes.length === 0 && !recipeSearchError && <p className="footnote">Não encontramos receitas com esse termo. Tente outro ingrediente ou prato.</p>}<div className="recipe-list">{visibleRecipes.map((recipe) => <article className="recipe-row" key={recipe.title}><img src={recipe.image} alt={recipe.title} /><div><b>{recipe.title}</b><small>{recipe.time} · {recipe.tag}</small>{recipe.kcal > 0 && <small>{recipe.kcal} kcal por porção</small>}</div><button aria-label={`Salvar ${recipe.title}`}><Heart size={18} /></button></article>)}</div></>}
      {tab === 'water' && <>{heading('SEU RITMO, SEU CUIDADO', 'Hidratação', 'Acompanhe seu consumo sem pressão.') }<div className="water-panel"><div className="water-drop"><Droplets size={35} /></div><div><small>SEU CONSUMO HOJE</small><strong>{(water / 1000).toFixed(2).replace('.', ',')} L</strong><p>Meta diária: {(hydration.goalMl / 1000).toFixed(1).replace('.', ',')} litros</p></div></div><div className="water-progress"><span style={{ width: `${Math.min(100, water / hydration.goalMl * 100)}%` }} /></div><div className="water-buttons">{[150, 250, 350].map((amount) => <button key={amount} onClick={() => void hydration.addWater(amount)}><Plus size={15} /> {amount} ml</button>)}</div><div className="gentle-note"><Leaf size={18} /><p>{hydration.userId ? 'Seus registros ficam salvos na sua conta. A meta é individual e pode ser ajustada.' : 'Entre na sua conta para salvar seus registros. A meta será individual e ajustável.'}</p></div>{hydration.error && <p className="auth-message" role="status">{hydration.error}</p>}<div className="partner-summary"><Avatar person="ana" /><span><b>Ana Bia</b><small>O consumo dela é privado por padrão.</small></span><strong>♡</strong></div></>}
      {tab === 'shopping' && <>{heading('ORGANIZAR TAMBÉM É CUIDAR', 'Lista de compras', 'Uma lista compartilhada para facilitar a semana.') }<div className="shopping-progress"><ShoppingBasket /><span><b>{done.length} de {items.length} itens</b><small>marcados como comprados</small></span></div><form className="add-item" onSubmit={(event) => { event.preventDefault(); if (newItem.trim()) { setItems((value) => [...value, newItem.trim()]); setNewItem(''); } }}><input value={newItem} onChange={(event) => setNewItem(event.target.value)} placeholder="Adicionar um item" /><button aria-label="Adicionar item"><Plus /></button></form><div className="shopping-list">{items.map((item) => <label key={item}><input type="checkbox" checked={done.includes(item)} onChange={(event) => setDone((value) => event.target.checked ? [...value, item] : value.filter((name) => name !== item))} /><span className={done.includes(item) ? 'completed' : ''}>{item}</span><Check size={16} /></label>)}</div><p className="footnote">Esta lista funciona localmente no protótipo. A sincronização entre contas será ativada com o Supabase.</p></>}
      {tab === 'profile' && <>{heading('CADA UM COM SEU JEITO', 'Perfis e preferências', 'Dois acessos individuais, um cantinho compartilhado.') }<CoupleSetup /><PushManager /><div className="profile-card"><Avatar person="guilherme" size={54} /><div><b>Guilherme</b><small>Perfil individual</small></div><button onClick={() => { setAccount('Guilherme'); setAuthOpen(true); }}>Entrar</button></div><div className="profile-card"><Avatar person="ana" size={54} /><div><b>Ana Bia</b><small>Perfil individual</small></div><button onClick={() => { setAccount('Ana Bia'); setAuthOpen(true); }}>Entrar</button></div><div className="privacy-card"><LockKeyhole /><span><b>Privacidade em primeiro lugar</b><small>Metas, consumo de água e preferências são individuais. O casal compartilha apenas o que escolher.</small></span></div><button className="primary-button full" onClick={() => { setAccount('Guilherme'); setAuthOpen(true); }}>Acessar minha conta</button></>}
      <nav className="bottom-nav" aria-label="Navegação principal">{navigation.map(({ id, label, icon: Icon }) => <button key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}><Icon size={20} /><small>{label}</small></button>)}</nav>
    </section>
    {authOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setAuthOpen(false); }}><section className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title"><button className="close-button" onClick={() => setAuthOpen(false)} aria-label="Fechar"><X /></button><div className="auth-heart">♡</div><span className="eyebrow">BEM-VINDO AO NOSSO CANTINHO</span><h2 id="auth-title">{authMode === 'login' ? `Entrar como ${account}` : 'Criar seu acesso'}</h2><p>Uma conta para cada pessoa. O espaço compartilhado vem depois, com convite.</p><div className="account-switch">{(['Guilherme', 'Ana Bia'] as const).map((name) => <button key={name} className={account === name ? 'selected' : ''} onClick={() => setAccount(name)}><Avatar person={name === 'Ana Bia' ? 'ana' : 'guilherme'} size={26} />{name}</button>)}</div>{authMode === 'signup' && <label>Como podemos chamar você?<input value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder={account} /></label>}<label><span><Mail size={14} /> E-mail</span><input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@email.com" /></label><label><span><LockKeyhole size={14} /> Senha</span><input type="password" autoComplete={authMode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Mínimo de 8 caracteres" /></label><button className="primary-button full" onClick={authenticate}>{authMode === 'login' ? 'Entrar na minha conta' : 'Criar minha conta'}</button>{authMessage && <p className="auth-message" role="status">{authMessage}</p>}<button className="text-button" onClick={() => { setAuthMode(authMode === 'login' ? 'signup' : 'login'); setAuthMessage(''); }}>{authMode === 'login' ? 'Ainda não tem conta? Criar acesso' : 'Já tem conta? Entrar'}</button></section></div>}
    <footer className="app-footer">Feito com carinho, para cuidar de vocês. <Heart size={12} /></footer>
  </main>;
}
