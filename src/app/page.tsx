'use client';
import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, Bell, Bookmark, ChartNoAxesColumnIncreasing, ChefHat, ChevronRight, Clock3, Droplet, Heart, Home, Leaf, LockKeyhole, Mail, Minus, Plus, Search, ShoppingCart, Target, UserRound, X } from 'lucide-react';
import { createClient } from '@/lib/supabase';
import { useHydration } from '@/hooks/useHydration';
import { CoupleSetup } from '@/components/CoupleSetup';
import { PushManager } from '@/components/PushManager';
import { SharedShoppingList } from '@/components/SharedShoppingList';
import { FoodPreferences } from '@/components/FoodPreferences';
import { briefRecipes } from '@/lib/brief-recipes';

type Tab = 'home' | 'recipes' | 'water' | 'shopping' | 'profile';
const recipes = briefRecipes;
type Recipe = { title: string; time: string; tag: string; kcal: number; image: string; description: string; ingredients?: string[]; steps?: string[]; id?: string; sourceUrl?: string };
const volume = (ml: number) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 }).format(ml / 1000);
const art = (name: string) => '/assets/brief/' + name + '.webp';
const navigation: { id: Tab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Início', icon: Home }, { id: 'recipes', label: 'Receitas', icon: Heart }, { id: 'water', label: 'Água', icon: Droplet }, { id: 'shopping', label: 'Compras', icon: ShoppingCart }, { id: 'profile', label: 'Perfil', icon: UserRound },
];
function Avatar({ person = 'couple', size = 42 }: { person?: 'couple' | 'ana' | 'guilherme'; size?: number }) {
  return <span className="avatar" style={{ width: size, height: size }}><Image src={art(person)} alt="" fill sizes={`${size}px`} style={{ objectFit: 'cover' }} /></span>;
}
function Art({ name, width, height, className }: { name: string; width: number; height: number; className?: string }) {
  return <Image src={art(name)} alt="" width={width} height={height} className={className} />;
}
export default function Page() {
  const [tab, setTab] = useState<Tab>(() => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('tab') === 'water' ? 'water' : 'home');
  const hydration = useHydration();
  const water = hydration.totalMl;
  const [apiRecipes, setApiRecipes] = useState<Recipe[]>([]);
  const [selected, setSelected] = useState<Recipe | null>(null);
  const [detailTab, setDetailTab] = useState<'Resumo' | 'Ingredientes' | 'Preparo'>('Resumo');
  const [portions, setPortions] = useState(2);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState('');
  const [onlySaved, setOnlySaved] = useState(false);
  const [waterNotice, setWaterNotice] = useState('');
  const [waterReaction, setWaterReaction] = useState<'drinking' | 'celebrating' | null>(null);
  const [goalOpen, setGoalOpen] = useState(false);
  const [goalInput, setGoalInput] = useState('');
  useEffect(() => { try { const list: unknown = JSON.parse(localStorage.getItem('nc-favorites-v1') ?? '[]'); if (Array.isArray(list)) setFavorites(list.filter((x): x is string => typeof x === 'string')); } catch {} }, []);
  const toggleSaved = (title: string) => {
    const next = favorites.includes(title) ? favorites.filter((item) => item !== title) : [...favorites, title];
    setFavorites(next);
    try { localStorage.setItem('nc-favorites-v1', JSON.stringify(next)); } catch {}
  };
  const go = (page: Tab) => { setSelected(null); setTab(page); window.scrollTo(0, 0); };
  const viewRecipe = (recipe: Recipe) => { setTab('recipes'); setSelected(recipe); setDetailTab('Resumo'); setPortions(2); window.scrollTo(0, 0); };
  const addWater = async (amount: number) => {
    setWaterNotice('');
    if (await hydration.addWater(amount)) {
      setWaterNotice(`+${amount.toLocaleString('pt-BR')} mL registrados`);
      setWaterReaction(water < hydration.goalMl && water + amount >= hydration.goalMl ? 'celebrating' : 'drinking');
    }
  };
  const [recipeSearchLoading, setRecipeSearchLoading] = useState(false);
  const [recipeSearchError, setRecipeSearchError] = useState('');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('Todas');
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [account, setAccount] = useState<'Guilherme' | 'Ana Bia'>('Guilherme');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [authMessage, setAuthMessage] = useState('');
  const supabase = createClient();
  useEffect(() => {
    if (tab !== 'recipes' || query.trim().length < 2) { setApiRecipes([]); setRecipeSearchError(''); return; }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setRecipeSearchLoading(true); setRecipeSearchError('');
      try {
        const response = await fetch(`/api/recipes?q=${encodeURIComponent(query.trim())}`, { signal: controller.signal });
        const payload = await response.json() as { meals?: Array<{ id?: string; title: string; image: string | null; category: string | null }>; error?: string };
        if (!response.ok) throw new Error(payload.error ?? 'Não foi possível buscar receitas.');
        setApiRecipes((payload.meals ?? []).filter((meal) => Boolean(meal.image)).map((meal) => ({ id: meal.id, title: meal.title, time: 'Consulte o preparo', tag: meal.category ?? 'Receita', kcal: 0, image: meal.image ?? '', description: 'Receita encontrada no TheMealDB.' })));
      } catch (error) { if (!controller.signal.aborted) setRecipeSearchError(error instanceof Error ? error.message : 'Erro ao buscar receitas.'); }
      finally { if (!controller.signal.aborted) setRecipeSearchLoading(false); }
    }, 350);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [tab, query]);
  const selectedId = selected?.id;
  useEffect(() => {
    setDetailError('');
    setDetailLoading(Boolean(selectedId));
    if (!selectedId) return;
    const controller = new AbortController();
    fetch('/api/recipes/' + encodeURIComponent(selectedId), { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Não foi possível carregar o modo de preparo agora.');
        const recipe = await response.json() as { instructions: string | null; ingredients: { ingredient: string; measure: string | null }[]; sourceUrl?: string };
        setSelected((current) => current?.id === selectedId ? {
          ...current,
          ingredients: recipe.ingredients.map(({ ingredient, measure }) => [measure, ingredient].filter(Boolean).join(' ')),
          steps: recipe.instructions?.split(/\r?\n/).map((text) => text.trim()).filter(Boolean),
          sourceUrl: recipe.sourceUrl,
        } : current);
      }).catch((error) => { if (!controller.signal.aborted) setDetailError(error instanceof Error ? error.message : 'Receita indisponível.'); })
      .finally(() => { if (!controller.signal.aborted) setDetailLoading(false); });
    return () => controller.abort();
  }, [selectedId]);
  const visibleRecipes = useMemo(() => {
    const term = query.trim().toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const local = recipes.filter((recipe) => [recipe.title, ...recipe.ingredients].some((value) => value.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(term)));
    return [...local, ...apiRecipes.filter((item) => !local.some((recipe) => recipe.title === item.title))].filter((recipe) =>
      (!onlySaved || favorites.includes(recipe.title)) &&
      (filter === 'Todas' || (filter === 'Rápidas' && Number.parseInt(recipe.time) <= 25) || (filter === 'Leves' && ['Vegetariana', 'Equilibrada'].includes(recipe.tag)) || (filter === 'Proteicas' && ['Proteica', 'Equilibrada'].includes(recipe.tag))));
  }, [apiRecipes, favorites, filter, onlySaved, query]);
  const hydrationCards = () => <div className="brief-pair">
    <button className="brief-water-card" onClick={() => go('water')}>
      <Avatar person="guilherme" size={35} /><span><b>Você</b><strong>{hydration.loading ? '…' : volume(water)} L <small>/ {volume(hydration.goalMl)} L</small></strong></span>
      <div className="brief-meter"><i style={{ width: Math.min(100, water / hydration.goalMl * 100) + '%' }} /></div><small className="brief-percent">{Math.round(water / hydration.goalMl * 100)}%</small>
    </button>
    <div className="brief-water-card"><Avatar person="ana" size={35} /><span><b>Seu par</b><strong className="brief-private">Privado</strong></span><small className="brief-private-caption">Meta individual</small></div>
  </div>;
  const titlebar = (title: string, Icon: typeof Home, trailing?: React.ReactNode) => <header className="brief-top"><div className="brief-top-spacer" /><h1><Icon size={22} />{title}</h1><div className="brief-top-action">{trailing}</div></header>;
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
  return <main className="app-shell brief-shell">
    <aside className="desktop-rail"><div className="brand"><Art name="mark" width={38} height={38} /><span>Nosso<br />Cantinho</span></div><nav aria-label="Navegação lateral">{navigation.map(({ id, label, icon: Icon }) => <button key={id} aria-current={tab === id ? 'page' : undefined} className={tab === id ? 'active' : ''} onClick={() => go(id)}><Icon size={20} />{label}</button>)}</nav></aside>
    <section className="phone-content brief-content">
      {tab === 'home' && <>
        {titlebar('Nosso Cantinho', Heart, <button className="brief-icon" aria-label="Lembretes" onClick={() => go('profile')}><Bell size={20} /></button>)}
        <div className="brief-body">
          <section className="brief-welcome"><Art name="couple" width={120} height={87} /><div><h2>Bom dia, casal! <Heart size={18} fill="currentColor" /></h2><p>Que tal mais um dia de escolhas saudáveis juntos?</p></div></section>
          <section><button className="brief-section-title" onClick={() => go('water')}><Droplet /><h2>Hidratação hoje</h2><ChevronRight /></button>{hydrationCards()}</section>
          <section><button className="brief-section-title rose" onClick={() => go('recipes')}><Heart /><h2>Receita de hoje pra vocês</h2><ChevronRight /></button>
            <button className="brief-feature" onClick={() => viewRecipe(recipes[0])}><Image src={recipes[0].image} alt="" width={172} height={138} priority /><span><b>{recipes[0].title}</b><small><Clock3 size={14} /> {recipes[0].time}</small><small className="brief-good"><Leaf size={14} /> Equilibrada</small></span><ChevronRight size={19} /></button>
          </section>
          <section><button className="brief-section-title" onClick={() => go('water')}><ChartNoAxesColumnIncreasing /><h2>Nosso progresso</h2><ChevronRight /></button>
            <button className="brief-summary" onClick={() => go('water')}><span className="brief-leaf"><Leaf size={23} /></span><span><b>Sua meta de água</b><span className="brief-meter"><i style={{ width: Math.min(100, water / hydration.goalMl * 100) + '%' }} /></span></span><strong>{Math.round(water / hydration.goalMl * 100)}%</strong></button>
          </section>
        </div>
      </>}
      {tab === 'recipes' && (selected ? <>
        <header className="brief-top brief-detail-top"><button className="brief-icon" aria-label="Voltar às receitas" onClick={() => setSelected(null)}><ArrowLeft size={21} /></button><span /><button className="brief-icon" aria-label={favorites.includes(selected.title) ? 'Remover dos favoritos' : 'Salvar receita'} onClick={() => toggleSaved(selected.title)}><Heart size={22} fill={favorites.includes(selected.title) ? 'currentColor' : 'none'} /></button></header>
        <div className="brief-body brief-detail">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="brief-detail-image" src={selected.image} alt={selected.title} />
          <h2>{selected.title}</h2><p className="brief-meta"><Clock3 size={15} /> {selected.time} <Leaf size={15} /> {selected.tag}</p>
          <div className="brief-pills" aria-label="Seções da receita">{(['Resumo', 'Ingredientes', 'Preparo'] as const).map((section) => <button key={section} aria-pressed={detailTab === section} onClick={() => setDetailTab(section)}>{section}</button>)}</div>
          <div className="brief-portion"><span><UserRound size={19} /> <b>Porções</b></span><button aria-label="Diminuir porções" disabled={portions <= 1} onClick={() => setPortions(portions - 1)}><Minus size={17} /></button><output>{portions}</output><button aria-label="Aumentar porções" disabled={portions >= 8} onClick={() => setPortions(portions + 1)}><Plus size={17} /></button></div>
          {(detailLoading || detailError) && <p className="brief-hint" role="status">{detailLoading ? 'Carregando receita…' : detailError}</p>}
          {detailTab === 'Resumo' && <div className="brief-detail-copy"><p>{selected.description}</p><h3>Informação nutricional</h3><p>Valores por porção ainda não calculados.</p>{selected.id && <p>Receita fornecida por TheMealDB.</p>}</div>}
          {detailTab === 'Ingredientes' && <div className="brief-detail-copy">{selected.ingredients ? <><p>Lista base para 2 porções.{portions !== 2 && ` Para ${portions}, multiplique as medidas por ${volume(portions * 500)}.`}</p><ul>{selected.ingredients.map((item) => <li key={item}>{item}</li>)}</ul></> : <p>Ingredientes não disponíveis nesta sugestão.</p>}</div>}
          {detailTab === 'Preparo' && <div className="brief-detail-copy brief-recipe-prep"><Art name="cooking" width={125} height={105} />{selected.steps ? <ol>{selected.steps.map((step) => <li key={step}>{step}</li>)}</ol> : <p>Modo de preparo não disponível nesta sugestão.</p>}</div>}
          <div className="brief-detail-cta"><button onClick={() => toggleSaved(selected.title)}><Bookmark size={18} fill={favorites.includes(selected.title) ? 'currentColor' : 'none'} />{favorites.includes(selected.title) ? 'Salva' : 'Salvar'}</button><button onClick={() => setDetailTab('Preparo')}><ChefHat size={18} /> Cozinhar agora</button></div>
        </div>
      </> : <>
        {titlebar('Receitas', ChefHat, <button className="brief-icon" aria-label="Mostrar favoritos" aria-pressed={onlySaved} onClick={() => setOnlySaved(!onlySaved)}><Heart size={22} fill={onlySaved ? 'currentColor' : 'none'} /></button>)}
        <div className="brief-body">
          <label className="brief-search"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar receitas saudáveis" aria-label="Buscar receitas saudáveis" /></label>
          <div className="brief-pills">{['Todas', 'Rápidas', 'Leves', 'Proteicas'].map((value) => <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>)}</div>
          <h2 className="brief-list-title">{onlySaved ? 'Receitas favoritas' : 'Destaques para vocês'} <Heart size={17} fill="currentColor" /></h2>
          {recipeSearchLoading && <p role="status" className="brief-hint">Buscando mais ideias…</p>}
          {recipeSearchError && <p className="brief-hint" role="status">{recipeSearchError}</p>}
          {!visibleRecipes.length && !recipeSearchLoading && <p className="brief-hint">{onlySaved ? 'Nenhuma receita salva para esses filtros.' : 'Não encontramos receitas com esses filtros.'}</p>}
          <div className="brief-list">{visibleRecipes.map((recipe) => <article key={recipe.title}>
            <button className="brief-recipe-link" onClick={() => viewRecipe(recipe)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={recipe.image} alt="" /><span><b>{recipe.title}</b><small><Clock3 size={13} /> {recipe.time} <Leaf size={13} /> {recipe.tag}</small></span>
            </button><button className="brief-icon" onClick={() => toggleSaved(recipe.title)} aria-label={`${favorites.includes(recipe.title) ? 'Remover' : 'Salvar'} ${recipe.title}`}><Heart size={19} fill={favorites.includes(recipe.title) ? 'currentColor' : 'none'} /></button>
          </article>)}</div>
        </div>
      </>)}
      {tab === 'water' && <>
        {titlebar('Água', Droplet)}
        <div className="brief-body"><h2 className="brief-list-title centered">Hidratação do casal hoje <Heart size={17} fill="currentColor" /></h2>
          {hydrationCards()}
          <section className="brief-add-water"><Art key={waterReaction ?? "bottle"} name={waterReaction ?? "bottle"} width={150} height={183} className={waterReaction ? "brief-reaction" : undefined} /><div><h2>Adicionar água</h2>{[250, 500, 1000].map((amount) => <button key={amount} onClick={() => void addWater(amount)}><Plus size={16} />{amount === 1000 ? '1 L' : `${amount} mL`}</button>)}</div></section>
          {(waterNotice || hydration.error) && <p className="brief-hint" role="status">{hydration.error ?? waterNotice}</p>}
          <button className="brief-setting" aria-expanded={goalOpen} onClick={() => { setGoalInput(String(hydration.goalMl)); setGoalOpen(!goalOpen); }}><Target /><b>Meta diária</b><small>{volume(hydration.goalMl)} L por pessoa</small><ChevronRight /></button>
          {goalOpen && <form className="brief-goal" onSubmit={async (event) => { event.preventDefault(); if (await hydration.updateGoal(Number(goalInput))) { setGoalOpen(false); setWaterNotice('Meta atualizada.'); } else if (!hydration.userId) setWaterNotice('Entre na sua conta para alterar a meta.'); }}><label>Meta em mL<input type="number" min={250} max={8000} step={1} required value={goalInput} onChange={(event) => setGoalInput(event.target.value)} /></label><button type="submit">Salvar</button></form>}
          <button className="brief-setting" onClick={() => go('profile')}><Bell /><span><b>Lembrete de hidratação</b><small>Ajustar no perfil</small></span><ChevronRight /></button>
        </div>
      </>}
      {tab === 'shopping' && <>{titlebar('Lista de Compras', ShoppingCart)}<div className="brief-body brief-shopping"><SharedShoppingList />{!hydration.userId && <div className="brief-shopping-access"><Art name="planning" width={130} height={108} /><button className="brief-green" onClick={() => setAuthOpen(true)}>Entrar na minha conta</button></div>}</div></>}
      {tab === 'profile' && <>{titlebar('Perfil e Preferências', UserRound)}<div className="brief-body brief-profile">
        <div className="brief-welcome brief-profile-card"><Art name="couple" width={108} height={78} /><span><h2>Nosso Cantinho <Heart size={17} fill="currentColor" /></h2><p>Vocês dois, mais saudáveis e em sintonia.</p></span></div>
        <h2 className="brief-list-title"><Bell size={18} /> Notificações</h2><PushManager />
        <FoodPreferences key={hydration.userId ?? "guest"} userId={hydration.userId} onLogin={() => setAuthOpen(true)} />
        <h2 className="brief-list-title"><UserRound size={18} /> Acessos e privacidade</h2><CoupleSetup />
        <div className="brief-profile-accounts">{(['Guilherme', 'Ana Bia'] as const).map((name) => <button key={name} className="brief-setting" onClick={() => { setAccount(name); setAuthOpen(true); }}><Avatar person={name === 'Ana Bia' ? 'ana' : 'guilherme'} size={35} /><b>{name}</b><small>Entrar</small><ChevronRight /></button>)}</div>
      </div></>}
      <nav className="bottom-nav brief-nav" aria-label="Navegação principal">{navigation.map(({ id, label, icon: Icon }) => <button key={id} aria-current={tab === id ? 'page' : undefined} className={tab === id ? 'active' : ''} onClick={() => go(id)}><Icon size={21} /><small>{label}</small></button>)}</nav>
    </section>
    {authOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setAuthOpen(false); }}><section className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title"><button className="close-button" onClick={() => setAuthOpen(false)} aria-label="Fechar"><X /></button><div className="brief-auth-art"><Art name="mini" width={98} height={80} /></div><span className="eyebrow">BEM-VINDO AO NOSSO CANTINHO</span><h2 id="auth-title">{authMode === 'login' ? `Entrar como ${account}` : 'Criar seu acesso'}</h2><p>Uma conta para cada pessoa. O espaço compartilhado vem depois, com convite.</p><div className="account-switch">{(['Guilherme', 'Ana Bia'] as const).map((name) => <button key={name} className={account === name ? 'selected' : ''} onClick={() => setAccount(name)}><Avatar person={name === 'Ana Bia' ? 'ana' : 'guilherme'} size={26} />{name}</button>)}</div>{authMode === 'signup' && <label>Como podemos chamar você?<input value={displayName} onChange={(event) => setDisplayName(event.target.value)} placeholder={account} /></label>}<label><span><Mail size={14} /> E-mail</span><input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="voce@email.com" /></label><label><span><LockKeyhole size={14} /> Senha</span><input type="password" autoComplete={authMode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Mínimo de 8 caracteres" /></label><button className="primary-button full" onClick={authenticate}>{authMode === 'login' ? 'Entrar na minha conta' : 'Criar minha conta'}</button>{authMessage && <p className="auth-message" role="status">{authMessage}</p>}<button className="text-button" onClick={() => { setAuthMode(authMode === 'login' ? 'signup' : 'login'); setAuthMessage(''); }}>{authMode === 'login' ? 'Ainda não tem conta? Criar acesso' : 'Já tem conta? Entrar'}</button></section></div>}
  </main>;
}
