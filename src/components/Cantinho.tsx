'use client';
import { coupleHref } from '@/lib/couple-navigation';
import { fetchFood } from '@/lib/backend/food-client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { BrandIcon } from '@/components/BrandIcon';
import type { BrandIconName } from '@/components/BrandIcon';
import { activeTab, isExtraPage, recipeSlug, tabs } from '@/lib/screens';
import type { Tab } from '@/lib/screens';
import { ArrowLeft, Bookmark, ChartNoAxesColumnIncreasing, ChefHat, ChevronRight, Clock3, Droplet, Globe, Heart, Leaf, LogOut, Minus, Plus, Search, Target, UserRound } from 'lucide-react';
import { useFavorites } from '@/hooks/useFavorites';
import { useHydration } from '@/hooks/useHydration';
import { ExtraScreen, RecipeShortcuts } from '@/components/extra/ExtraScreen';
import { PushManager } from '@/components/PushManager';
import { SharedShoppingList } from '@/components/SharedShoppingList';
import { useFirebaseBackend } from '@/lib/backend/firebase';
import { FirebaseShopping } from '@/components/extra/FirebaseSpace';
import { FoodPreferences } from '@/components/FoodPreferences';
import { CoupleWaterSync, PartnerWaterCard, coupleWaterEnabled } from '@/components/PartnerWaterCard';
import { COUPLE_SPRITE_URL, WaterCelebration } from '@/components/WaterCelebration';
import { waterCelebration } from '@/lib/water-celebration';
import { savedOnDay } from '@/lib/rotina-motion';
import { HydrationPour } from '@/components/HydrationPour';
import { startOfHydrationDay } from '@/lib/calendar';
import { briefRecipes } from '@/lib/brief-recipes';
import { RecipeArtwork } from '@/components/RecipeArtwork';
import { RecipePhoto } from '@/components/RecipePhoto';
import { recipePhoto } from '@/lib/recipe-photos';
import { RecipeVideo } from '@/components/RecipeVideo';
import { recipeVideo } from '@/lib/recipe-videos';
import { catalogMatches, dailyRecipePicks, dedupeExternalRecipes, MEAL_CATEGORIES, mixRecipeCategories, recipeCategory, scaledIngredient } from '@/lib/recipe-catalog-ui';
import type { CatalogFilter, MealCategory } from '@/lib/recipe-catalog-ui';

const recipes = mixRecipeCategories(briefRecipes);
const RECIPE_PAGE_SIZE = 20;
const hasIllustration = (image:string) => !image || image.startsWith('category:');
const isAtlas = (image: string) => image.startsWith('atlas:');
function AtlasPhoto({ image, className = '' }: {image:string; className?:string}) {
  return <div aria-hidden="true" className={'nc-recipe-atlas ' + className} data-food={image.slice(6)} />;
}
const recipeKey = (recipe: Recipe) => recipe.id ? 'meal-' + recipe.id : recipeSlug(recipe.title);
type Recipe = { unavailable?: boolean; title: string; time: string; tag: string; kcal: number; image: string; description: string; ingredients?: string[]; steps?: string[]; id?: string; sourceUrl?: string; videoId?: string; mealCategory?:MealCategory; prepMinutes?:number; servings?:number };
const volume = (ml: number) => new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 }).format(ml / 1000);
const art = (name: string) => '/assets/brief/' + name + '.webp';
const navigation: { id: Tab; label: string; icon: BrandIconName }[] = [
  { id: 'home', label: 'Início', icon: 'home' }, { id: 'recipes', label: 'Receitas', icon: 'recipes' }, { id: 'water', label: 'Água', icon: 'water' }, { id: 'shopping', label: 'Compras', icon: 'cart' }, { id: 'profile', label: 'Perfil', icon: 'profile' },
];
function Navigation({active, desktop = false}: { active: Tab; desktop?: boolean }) {
  return <nav className={desktop ? undefined : 'bottom-nav brief-nav nc-nav'} aria-label={desktop ? 'Navegação lateral' : 'Navegação principal'}>
    {navigation.map(({id,label,icon}) => <Link key={id} href={tabs[id]} aria-current={active === id ? 'page' : undefined} className={active === id ? 'active' : ''}><BrandIcon name={icon} size={28} /><span>{label}</span></Link>)}
  </nav>;
}
function Avatar({ person = 'couple', size = 42 }: { person?: 'couple' | 'ana' | 'guilherme'; size?: number }) {
  return <span className="avatar" style={{ width: size, height: size }}><Image src={art(person)} alt="" fill sizes={`${size}px`} style={{ objectFit: 'cover' }} /></span>;
}
function Art({ name, width, height, className }: { name: string; width: number; height: number; className?: string }) {
  return <Image src={art(name)} alt="" width={width} height={height} className={className} />;
}
export function Cantinho({ pathname, onSignOut, signOutError }: { pathname: string; onSignOut: () => Promise<void>; signOutError: boolean }) {
  const router = useRouter();
  const tab = activeTab(pathname);
  const extraPage = isExtraPage(pathname) ? pathname : null;
  const detailSlug = pathname.startsWith('/receitas/') ? pathname.split('/')[2] : '';
  const externalId = detailSlug.startsWith('meal-') ? detailSlug.slice(5) : '';
  const favoritesOnly = pathname === '/favoritos';
  const hydration = useHydration();
  const water = hydration.totalMl;
  const realWater = Boolean(hydration.userId && !hydration.loading && !hydration.readError);
  const waterPercent = Math.round(water / hydration.goalMl * 100);
  const waterLabel = hydration.loading ? 'Carregando…' : !hydration.userId ? 'Entre para registrar' : hydration.readError ? 'Registros indisponíveis' : water ? volume(water) + ' L' : 'Nenhum registro hoje';
  const [apiRecipes, setApiRecipes] = useState<Recipe[]>([]);
  const currentLocal = recipes.find((item) => recipeSlug(item.title) === detailSlug);
  const [external, setExternal] = useState<Recipe | null>(null);
  const selected: Recipe | null = currentLocal ?? (externalId && external?.id === externalId ? external : null);
  const [detailTab, setDetailTab] = useState<'Resumo' | 'Ingredientes' | 'Preparo'>('Resumo');
  const [portions, setPortions] = useState(2);
  const favorites = useFavorites(hydration.userId, tab === 'recipes');
  const [remoteSaved, setRemoteSaved] = useState<{uid:string; recipes:Recipe[]}>();
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState('');
  const [waterNotice, setWaterNotice] = useState('');
  const adding = useRef(false);
  const [addingWater, setAddingWater] = useState<number|null>(null);
  const reactionId = useRef(0);
  const [reaction, setReaction] = useState<{id:number; uid:string; path:string; kind:'glass'|'goal'|'action'; detail:string} | null>(null);
  const clearReaction = useCallback(() => setReaction(null), []);
  useEffect(() => {
    if (!hydration.userId) return;
    const sprites = new window.Image();
    sprites.src = COUPLE_SPRITE_URL;
  }, [hydration.userId]);
  useEffect(() => { clearReaction(); }, [pathname, hydration.userId, clearReaction]);
  const celebrateAction = (detail: string) => {
    if (!hydration.userId) return;
    setReaction({id:++reactionId.current, uid:hydration.userId, path:pathname, kind:'action', detail});
  };
  const savedExternalKey = favorites.ids.filter(id => /^meal-\d+$/.test(id)).join(',');
  useEffect(() => {
    if (!favoritesOnly || !useFirebaseBackend || !hydration.userId || !savedExternalKey) { setRemoteSaved(undefined); return; }
    const uid = hydration.userId;
    const controller = new AbortController();
    setRemoteSaved(undefined);
    const ids = savedExternalKey.split(',');
    void Promise.all(ids.map(async (key): Promise<Recipe> => {
      const id = key.slice(5);
      try {
        const response = await fetchFood('/api/recipes/' + id,{signal:controller.signal});
        if (!response.ok) throw new Error();
        const recipe = await response.json() as {title:string; image:string|null; category:string|null};
        return {id,title:recipe.title,image:recipe.image ?? '',tag:recipe.category ?? 'Receita',time:'Consulte o preparo',kcal:0,description:''};
      } catch {
        return {id,title:'Receita temporariamente indisponível',image:'',tag:'TheMealDB',time:'',kcal:0,description:'',unavailable:true};
      }
    })).then(recipes => { if (!controller.signal.aborted) setRemoteSaved({uid,recipes}); });
    return () => controller.abort();
  }, [favoritesOnly, hydration.userId, savedExternalKey]);
  const toggleSaved = async (recipe:Recipe) => {
    if (useFirebaseBackend && !hydration.userId) router.push('/login');
    else if (await favorites.toggle(recipeKey(recipe),recipe.title) === 'added') celebrateAction('Receita salva nos favoritos.');
  };
  const isSaved = favorites.has;
  const savedSearchLoading = favoritesOnly && useFirebaseBackend && Boolean(savedExternalKey) && remoteSaved?.uid !== hydration.userId;
  const go = (page: Tab) => router.push(tabs[page]);
  const login = () => router.push('/login');
  const viewRecipe = (recipe: Recipe) => router.push('/receitas/' + (recipe.id ? 'meal-' + recipe.id : recipeSlug(recipe.title)));
  useEffect(() => {
    setDetailTab('Resumo');
    setPortions(2);
  }, [detailSlug]);
  const addWater = async (amount: number) => {
    if (adding.current) return;
    adding.current = true;
    setAddingWater(amount);
    setWaterNotice('');
    try {
      const uid = hydration.userId;
      const start = +startOfHydrationDay(new Date());
      const confirmed = await hydration.addWater(amount);
      const saved = savedOnDay(confirmed, start, +startOfHydrationDay(new Date()));
      const prior = realWater && +hydration.day === start ? water : null;
      const kind = waterCelebration(saved, prior, amount, hydration.goalMl);
      if (uid && kind) {
        setWaterNotice(`${kind === 'goal' ? 'Meta batida! ' : ''}+${amount.toLocaleString('pt-BR')} mL registrados`);
        setReaction({id: ++reactionId.current, uid, path: pathname, kind, detail: `+${amount.toLocaleString('pt-BR')} mL registrados`});
      }
    } finally { adding.current = false; setAddingWater(null); }
  };
  const [recipeSearchLoading, setRecipeSearchLoading] = useState(false);
  const [recipeSearchError, setRecipeSearchError] = useState('');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<CatalogFilter>('Todas');
  const [quick, setQuick] = useState(false);
  const [origin, setOrigin] = useState<'house'|'external'>('house');
  const [recipeLimit, setRecipeLimit] = useState(RECIPE_PAGE_SIZE);
  const externalMode = pathname === '/receitas' && origin === 'external';
  const featuredRecipes = useMemo(() => {
    const withPhotos = dailyRecipePicks(recipes.filter(item => recipePhoto(item.title)),hydration.day,3);
    return [...new Set([...withPhotos,...dailyRecipePicks(recipes,hydration.day)])].slice(0,4);
  }, [hydration.day]);
  const selectedPhoto = selected && !selected.id ? recipePhoto(selected.title) : undefined;
  const selectedVideo = selected && (selected.id
    ? selected.videoId && { id: selected.videoId, title: selected.title, channel: '' }
    : recipeVideo(selected.title));
  const baseServings = selected?.servings ?? (selected && !selected.id ? 2 : null);
  useEffect(() => {
    setApiRecipes([]);
    setRecipeSearchError('');
    setRecipeSearchLoading(externalMode && query.trim().length >= 2);
    if (!externalMode || query.trim().length < 2) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setRecipeSearchLoading(true); setRecipeSearchError('');
      try {
        const response = await fetchFood(`/api/recipes?q=${encodeURIComponent(query.trim())}`, { signal: controller.signal });
        const payload = await response.json() as { meals?: Array<{ id?: string; title: string; image: string | null; category: string | null }>; error?: string };
        if (!response.ok) throw new Error(payload.error ?? 'Não foi possível buscar receitas.');
        setApiRecipes(dedupeExternalRecipes(payload.meals ?? []).filter((meal) => /^\d+$/.test(meal.id ?? '')).map((meal) => ({ id: meal.id, title: meal.title, time: 'Consulte o preparo', tag: meal.category ?? 'Receita', kcal: 0, image: meal.image ?? '', description: 'Receita encontrada no TheMealDB.' })));
      } catch (error) { if (!controller.signal.aborted) setRecipeSearchError(error instanceof Error ? error.message : 'Erro ao buscar receitas.'); }
      finally { if (!controller.signal.aborted) setRecipeSearchLoading(false); }
    }, 350);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [externalMode, query]);
  useEffect(() => {
    setDetailError('');
    setDetailLoading(Boolean(externalId));
    if (!externalId) return;
    const controller = new AbortController();
    fetchFood('/api/recipes/' + encodeURIComponent(externalId), { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Não foi possível carregar esta receita agora.');
        const recipe = await response.json() as { title: string; image: string | null; category: string | null; instructions: string | null; ingredients: { ingredient: string; measure: string | null }[]; sourceUrl?: string; videoId?: string };
        setExternal({
          id: externalId, title: recipe.title, image: recipe.image ?? '', tag: recipe.category ?? 'Receita', time: 'Consulte o preparo', kcal: 0, description: 'Receita encontrada no TheMealDB.',
          ingredients: recipe.ingredients.map(({ ingredient, measure }) => [measure, ingredient].filter(Boolean).join(' ')),
          steps: recipe.instructions?.split(/\r?\n/).map((text) => text.trim()).filter(Boolean),
          sourceUrl: recipe.sourceUrl, videoId: recipe.videoId,
        });
      }).catch((error) => { if (!controller.signal.aborted) setDetailError(error instanceof Error ? error.message : 'Receita indisponível.'); })
      .finally(() => { if (!controller.signal.aborted) setDetailLoading(false); });
    return () => controller.abort();
  }, [externalId]);
  const visibleRecipes = useMemo<Recipe[]>(() => {
    if (externalMode) return apiRecipes;
    const local = recipes.filter(recipe => catalogMatches(recipe,query,filter,quick));
    if (!favoritesOnly) return local;
    const saved = useFirebaseBackend && remoteSaved?.uid === hydration.userId ? remoteSaved?.recipes ?? [] : [];
    return [...local, ...saved.filter(recipe => catalogMatches(recipe,query,filter,quick))]
      .filter(item => isSaved(recipeKey(item),item.title));
  }, [apiRecipes, externalMode, isSaved, favoritesOnly, filter, query, quick, remoteSaved, hydration.userId]);
  const hydrationCards = () => <div className="brief-pair">
    <button className="brief-water-card" onClick={() => (hydration.userId ? go('water') : login())}>
      <BrandIcon name="water" size={35} /><span><b>Você</b><strong>{waterLabel}{realWater && water > 0 ? <small> / {volume(hydration.goalMl)} L</small> : null}</strong></span>
      {realWater && <><div className="brief-meter"><i style={{ width: Math.min(100, waterPercent) + '%' }} /></div><small className="brief-percent">{waterPercent}%</small></>}
    </button>
    <PartnerWaterCard origin={tab === 'water' ? 'agua' : 'inicio'} day={hydration.day} avatar={<Avatar person="couple" size={35} />} />
  </div>;
  const titlebar = (title: string, icon: BrandIconName, trailing?: React.ReactNode) => <header className="brief-top nc-top"><Link aria-label="Voltar ao início" href="/"><Art name="app-icon" width={34} height={34} /></Link><h1><BrandIcon name={icon} size={27} />{title}</h1><div className="brief-top-action">{trailing}</div></header>;
  return <main className="app-shell brief-shell nc-shell" id="conteudo">
    {coupleWaterEnabled && <CoupleWaterSync day={hydration.day} />}
    <aside className="desktop-rail"><Link href="/" className="brand"><Art name="app-icon" width={45} height={45} /><span>Nosso<br />Cantinho</span></Link><Navigation active={tab} desktop /><div className="nc-rail-note"><Art name="couple" width={132} height={100} /><p>Vida saudável a dois</p></div></aside>
    <section className="phone-content brief-content">
      <div className="nc-route-stage" key={pathname}>
      {extraPage && <ExtraScreen key={extraPage} path={extraPage} hydration={hydration} onCelebrate={celebrateAction} />}
      {!extraPage && tab === 'home' && <>
        <header className="nc-hero nc-home-hero"><div className="nc-hero-copy"><Art name="app-icon" width={42} height={42} /><span>Nosso Cantinho</span><h1>Bom dia, casal!</h1><p>Vida saudável a dois.</p></div><Art name="hero-couple" width={577} height={342} className="nc-hero-art" /><Link aria-label="Abrir notificações" href="/notificacoes"><BrandIcon name="bell" size={30} /></Link></header>
        <div className="brief-body nc-home-flow">
          <section className="nc-home-motion-beat"><button className="brief-section-title" onClick={() => go('water')}><Droplet /><h2>Hidratação hoje</h2><ChevronRight /></button>{hydrationCards()}</section>
          <section className="nc-catalog nc-home-motion-beat" aria-labelledby="catalog-title">
            <Link className="brief-section-title rose" href="/receitas"><BrandIcon name="recipes" size={26} /><h2 id="catalog-title">Ideias de hoje</h2><ChevronRight /></Link>
            <div className="nc-catalog-grid">{featuredRecipes.map(recipe => { const photo = recipePhoto(recipe.title); return (
              <Link className="nc-catalog-card" href={'/receitas/' + recipeSlug(recipe.title)} key={recipe.title}>
                {photo ? <RecipePhoto photo={photo} /> : isAtlas(recipe.image) ? <AtlasPhoto image={recipe.image} /> : hasIllustration(recipe.image) ? <RecipeArtwork recipe={recipe} /> : <Image src={recipe.image} alt="" width={320} height={240} sizes="(max-width: 799px) 45vw, 22vw" />}
                <span><strong>{recipe.title}</strong><small>{recipe.time} · {recipeCategory(recipe) ?? recipe.tag}</small></span>
              </Link>
            ); })}</div>
            <Link href="/receitas" className="nc-taco-link">Ver as {recipes.length} receitas do nosso catálogo <ChevronRight size={17} /></Link>
            <Link href="/alimentos?fonte=taco" className="nc-taco-link"><BrandIcon name="habits" size={24} />Explorar alimentos brasileiros na TACO<ChevronRight size={17} /></Link>
          </section>
          <section className="nc-home-motion-beat"><Link className="brief-section-title" href="/agua/historico"><ChartNoAxesColumnIncreasing /><h2>Seu progresso de água</h2><ChevronRight /></Link>
            <button className="brief-summary" onClick={() => go('water')}><span className="brief-leaf"><Leaf size={23} /></span><span><b>Sua meta de água</b>{realWater && <span className="brief-meter"><i style={{ width: Math.min(100, waterPercent) + '%' }} /></span>}</span><strong>{realWater ? waterPercent + '%' : waterLabel}</strong></button>
          </section>
          <RecipeShortcuts />
          <Link href="/notificacoes" className="nc-home-note"><span><b>Hora de se cuidar</b><small>{useFirebaseBackend ? 'Veja a disponibilidade dos lembretes.' : 'Uma pausa também faz bem. Configure seus lembretes.'}</small></span><Art name="couple-water" width={96} height={72} /></Link>
        </div>
      </>}
      {!extraPage && tab === 'recipes' && (detailSlug && !selected ? <>{titlebar('Receitas', 'recipes')}<div className="brief-body"><p className="brief-hint" role="status">{detailError || (externalId && detailLoading ? 'Carregando receita…' : 'Receita não encontrada.')}</p><Link href="/receitas">Voltar às receitas</Link></div></> : selected ? <>
        <header className="brief-top brief-detail-top"><button className="brief-icon" aria-label="Voltar às receitas" onClick={() => go('recipes')}><ArrowLeft size={21} /></button><span /><button className="brief-icon" aria-label={isSaved(recipeKey(selected),selected.title) ? 'Remover dos favoritos' : 'Salvar receita'} disabled={hydration.loading || favorites.saving || favorites.loading} onClick={() => toggleSaved(selected)}><Heart size={22} fill={isSaved(recipeKey(selected),selected.title) ? 'currentColor' : 'none'} /></button></header>
        <div className="brief-body brief-detail">{favorites.error && <p role="status">{favorites.error} <button onClick={favorites.retry}>Tentar de novo</button></p>}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {selectedPhoto ? <RecipePhoto photo={selectedPhoto} detail /> : isAtlas(selected.image) ? <figure className="nc-atlas-detail"><AtlasPhoto image={selected.image} /><figcaption>Imagem ilustrativa</figcaption></figure> : hasIllustration(selected.image) ? <figure className="nc-dish-art-detail"><RecipeArtwork recipe={selected} /><figcaption>Ilustração da receita</figcaption></figure> : <img className="brief-detail-image" src={selected.image} alt={selected.title} />}
          <h1>{selected.title}</h1><p className="brief-meta"><Clock3 size={15} /> {selected.time} <Leaf size={15} /> {recipeCategory(selected) ?? selected.tag}</p>
          <div className="brief-pills" aria-label="Seções da receita">{(['Resumo', 'Ingredientes', 'Preparo'] as const).map((section) => <button key={section} aria-pressed={detailTab === section} onClick={() => setDetailTab(section)}>{section}</button>)}</div>
          {baseServings && <div className="brief-portion"><span><UserRound size={19} /> <b>Porções</b></span><button aria-label="Diminuir porções" disabled={portions <= 1} onClick={() => setPortions(portions - 1)}><Minus size={17} /></button><output aria-label="Porções selecionadas">{portions}</output><button aria-label="Aumentar porções" disabled={portions >= 8} onClick={() => setPortions(portions + 1)}><Plus size={17} /></button></div>}
          {(detailLoading || detailError) && <p className="brief-hint" role="status">{detailLoading ? 'Carregando receita…' : detailError}</p>}
          {detailTab === 'Resumo' && <div className="brief-detail-copy nc-recipe-panel"><p>{selected.description}</p><h3>Informação nutricional</h3><p>{selected.kcal > 0 ? `${selected.kcal} kcal por porção` : 'Esta receita não tem valores nutricionais publicados.'}</p>{selected.id && <p>Receita fornecida por TheMealDB.</p>}</div>}
          {detailTab === 'Ingredientes' && <div className="brief-detail-copy nc-recipe-panel">{selected.ingredients ? <><p>{baseServings ? `Ingredientes para ${portions} ${portions===1?'porção':'porções'}.` : 'Medidas originais da fonte. O rendimento não foi informado.'}</p>
            {baseServings && portions !== baseServings && <p>As medidas numéricas foram ajustadas. Temperos a gosto e intervalos permanecem como no original.</p>}<ul>{selected.ingredients.map((item) => <li key={item}>{baseServings ? scaledIngredient(item,portions,baseServings) : item}</li>)}</ul>{!selected.id && <Link className="nc-taco-link" href="/alimentos?fonte=taco">Consultar ingredientes na TACO<ChevronRight size={17}/></Link>}</> : <p>Ingredientes não disponíveis nesta sugestão.</p>}</div>}
          {detailTab === 'Preparo' && <div className="brief-detail-copy nc-recipe-panel brief-recipe-prep"><Art name="cooking" width={125} height={105} />{baseServings && portions !== baseServings && <p>O preparo original rende {baseServings} porções; use as medidas ajustadas da aba Ingredientes.</p>}{selected.steps ? <ol>{selected.steps.map((step) => <li key={step}>{step}</li>)}</ol> : <p>Modo de preparo não disponível nesta sugestão.</p>}{selectedVideo && <RecipeVideo key={selectedVideo.id} video={selectedVideo} />}</div>}
          <div className="brief-detail-cta"><button disabled={hydration.loading || favorites.saving || favorites.loading} onClick={() => toggleSaved(selected)}><Bookmark size={18} fill={isSaved(recipeKey(selected),selected.title) ? 'currentColor' : 'none'} />{isSaved(recipeKey(selected),selected.title) ? 'Salva' : 'Salvar'}</button><button onClick={() => setDetailTab('Preparo')}><ChefHat size={18} /> Cozinhar agora</button></div>
        </div>
      </> : <>
        {titlebar(favoritesOnly ? 'Favoritos' : 'Receitas', favoritesOnly ? 'heart' : 'recipes', <Link href={favoritesOnly ? '/receitas' : '/favoritos'} className="brief-icon" aria-label={favoritesOnly ? 'Todas as receitas' : 'Mostrar favoritos'}><BrandIcon name={favoritesOnly ? 'recipes' : 'heart'} /></Link>)}
        <div className="brief-body">
          {!favoritesOnly && <RecipeShortcuts />}
          {!favoritesOnly && <div className="nc-recipe-origin brief-pills" aria-label="Fonte das receitas" role="group">
            <button type="button" aria-pressed={!externalMode} onClick={() => {setOrigin('house');setRecipeLimit(RECIPE_PAGE_SIZE);}}><ChefHat size={17} /> Nosso catálogo</button>
            <button type="button" aria-pressed={externalMode} onClick={() => {setOrigin('external');setRecipeLimit(RECIPE_PAGE_SIZE);}}><Globe size={17} /> Buscar no TheMealDB</button>
          </div>}
          <label className="brief-search"><Search size={18} /><input value={query} maxLength={80} onChange={(event) => {setQuery(event.target.value);setRecipeLimit(RECIPE_PAGE_SIZE);}} placeholder={externalMode ? 'Ex.: chicken ou soup' : 'Ex.: feijão, banana ou salada'} aria-label={externalMode ? 'Buscar no TheMealDB' : 'Buscar por nome ou ingrediente'} /></label>
          {externalMode ? <p className="nc-extra-note">Busca em inglês no TheMealDB. As receitas aparecem no idioma da fonte.</p> :
            <div className="nc-recipe-filters" role="group" aria-label="Filtrar receitas">
              <div className="brief-pills">{(['Todas', ...MEAL_CATEGORIES] as const).map(value => <button key={value} type="button" aria-pressed={filter === value} onClick={() => {setFilter(value);setRecipeLimit(RECIPE_PAGE_SIZE);}}>{value}</button>)}</div>
              <button className="nc-recipe-quick" type="button" aria-pressed={quick} onClick={() => {setQuick(!quick);setRecipeLimit(RECIPE_PAGE_SIZE);}}><Clock3 size={15} /> Até 20 min</button>
            </div>}
          <div className="nc-recipe-list-status"><h2 className="brief-list-title">{favoritesOnly ? 'Receitas favoritas' : externalMode ? 'Receitas do TheMealDB' : 'Receitas do nosso catálogo'} <Heart size={17} fill="currentColor" /></h2>
            {!recipeSearchLoading && <small role="status">{visibleRecipes.length} {visibleRecipes.length === 1 ? 'receita' : 'receitas'}</small>}
          </div>
          {recipeSearchLoading && <p role="status" className="brief-hint">Buscando mais ideias…</p>}
          {recipeSearchError && <p className="brief-hint" role="status">{recipeSearchError}</p>}
          {favoritesOnly && useFirebaseBackend && !hydration.userId && !hydration.loading && <Link className="nc-primary" href="/login">Entrar para ver meus favoritos</Link>}
          {favorites.error && <p role="status">{favorites.error} <button onClick={favorites.retry}>Tentar de novo</button></p>}
          {(favorites.loading || savedSearchLoading) && <p role="status">Carregando receitas salvas…</p>}
          {!visibleRecipes.length && !recipeSearchLoading && !favorites.error && !favorites.loading && !savedSearchLoading && (!favoritesOnly || !useFirebaseBackend || hydration.userId) && <p className="brief-hint">{favoritesOnly ? 'Nenhuma receita salva para esses filtros.' : externalMode && query.trim().length < 2 ? 'Digite pelo menos duas letras para buscar.' : 'Não encontramos receitas com esses filtros.'}</p>}
          <div className="brief-list nc-recipe-library nc-recipe-motion">{visibleRecipes.slice(0,recipeLimit).map((recipe) => { const photo = recipe.id ? undefined : recipePhoto(recipe.title); return <article key={recipeKey(recipe)}>
            <button className="brief-recipe-link" onClick={() => viewRecipe(recipe)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {photo ? <RecipePhoto photo={photo} /> : isAtlas(recipe.image) ? <AtlasPhoto image={recipe.image} /> : hasIllustration(recipe.image) ? <RecipeArtwork recipe={recipe} /> : <img loading="lazy" src={recipe.image} alt="" />}<span><b>{recipe.title}</b><small><Clock3 size={13} /> {recipe.time} <Leaf size={13} /> {recipeCategory(recipe) ?? recipe.tag}</small></span>
            </button><button className="brief-icon" disabled={hydration.loading || favorites.saving || favorites.loading} onClick={() => toggleSaved(recipe)} aria-label={`${isSaved(recipeKey(recipe),recipe.title) ? 'Remover' : 'Salvar'} ${recipe.title}`}><Heart size={19} fill={isSaved(recipeKey(recipe),recipe.title) ? 'currentColor' : 'none'} /></button>
          </article>; })}</div>
          {visibleRecipes.length > recipeLimit && <button className="nc-recipe-more" type="button" onClick={() => setRecipeLimit(count => count+RECIPE_PAGE_SIZE)}>Mostrar mais receitas <ChevronRight size={17} /></button>}
        </div>
      </>)}
      {!extraPage && tab === 'water' && <>
        {titlebar('Água', 'water')}
        <div className="brief-body"><h2 className="brief-list-title centered">Hidratação do casal hoje <Heart size={17} fill="currentColor" /></h2>
          {hydrationCards()}
          <HydrationPour total={realWater ? water : null} goal={hydration.goalMl} pending={addingWater} disabled={hydration.loading || !hydration.userId} onAdd={amount=>void addWater(amount)}/>
          <p className="brief-hint water-live" role="status">{hydration.error ?? hydration.readError ?? waterNotice}</p>
          {hydration.readError && hydration.userId && <button className="nc-primary" onClick={() => void hydration.refresh()}>Tentar carregar de novo</button>}
          <Link className="brief-setting" href="/agua/meta"><Target /><b>Meta diária</b><small>{realWater ? volume(hydration.goalMl) + ' L' : 'Configurar'}</small><ChevronRight /></Link>
          <Link className="brief-setting" href="/agua/historico"><Droplet /><span><b>Histórico de água</b><small>Registros dos últimos sete dias</small></span><ChevronRight /></Link>
          <Link className="brief-setting" href="/notificacoes"><BrandIcon name="bell" /><span><b>Lembrete de hidratação</b><small>Ajustar notificações</small></span><ChevronRight /></Link>
        </div>
      </>}
      {!extraPage && tab === 'shopping' && <>{titlebar('Lista de compras', 'cart')}<div className="brief-body brief-shopping">{useFirebaseBackend ? <FirebaseShopping onLogin={login} onCelebrate={celebrateAction} /> : <SharedShoppingList />}{!useFirebaseBackend && !hydration.userId && <div className="brief-shopping-access"><Art name="planning" width={130} height={108} /><button className="brief-green" onClick={login}>Entrar na minha conta</button></div>}</div></>}
      {!extraPage && tab === 'profile' && (pathname === '/notificacoes' ? <>
        {titlebar('Notificações', 'bell')}<div className="brief-body brief-profile">
          <div className="nc-sub-hero"><Art name="drinking" width={154} height={130} /><div><h2>Um lembrete com carinho</h2><p>Escolha se este aparelho recebe avisos para beber água.</p></div></div>
          <PushManager /><Link className="brief-setting" href="/dispositivos"><BrandIcon name="bell" /><span><b>Dispositivos</b><small>Veja onde seus lembretes estão ativos</small></span><ChevronRight /></Link><Link className="brief-setting" href="/perfil">Voltar ao perfil<ChevronRight /></Link>
        </div>
      </> : pathname === '/preferencias' ? <>
        {titlebar('Preferências', 'habits')}<div className="brief-body brief-profile">
          <div className="nc-sub-hero"><Art name="cooking" width={154} height={127} /><div><h2>Comida do seu jeito</h2><p>Guarde o que você gosta e o que precisa evitar.</p></div></div>
          <FoodPreferences key={hydration.userId ?? 'guest'} userId={hydration.userId} onLogin={login} />
          <Link className="brief-setting" href="/perfil">Voltar ao perfil<ChevronRight /></Link>
        </div>
      </> : <>
        {titlebar('Perfil e preferências', 'profile')}<div className="brief-body brief-profile nc-main-profile">
          <div className="nc-sub-hero"><Art name="couple" width={143} height={111} /><div><h2>O cantinho de vocês</h2><p>Contas individuais. Um espaço para cuidar da rotina a dois.</p></div></div>
          <Link className="brief-setting" href="/notificacoes"><BrandIcon name="bell" /><span><b>Notificações</b><small>Gerencie lembretes neste aparelho</small></span><ChevronRight /></Link>
          <Link className="brief-setting" href="/preferencias"><BrandIcon name="habits" /><span><b>Preferências alimentares</b><small>Estilo, restrições e ingredientes</small></span><ChevronRight /></Link>
          <Link className="brief-setting" href="/favoritos"><BrandIcon name="heart" /><span><b>Receitas favoritas</b><small>{useFirebaseBackend ? 'Salvas na sua conta' : 'Salvas neste navegador'}</small></span><ChevronRight /></Link>
          <Link className="brief-setting" href={coupleHref('perfil')}><BrandIcon name="heart" /><span><b>Nosso espaço</b><small>Água, refeições e compras a dois</small></span><ChevronRight /></Link>
          {useFirebaseBackend && <Link className="brief-setting" href="/seguranca"><BrandIcon name="security" /><span><b>Segurança da conta</b><small>Alterar minha senha</small></span><ChevronRight /></Link>}
          <Link className="brief-setting" href="/privacidade"><BrandIcon name="profile" /><span><b>Privacidade</b><small>O que é individual e compartilhado</small></span><ChevronRight /></Link>
          {hydration.userId ? <><button className="brief-setting" onClick={() => void onSignOut()}><LogOut size={22} /><b>Sair da conta</b><ChevronRight /></button></> : <div className="nc-profile-access"><p>Entre para guardar seus registros de água e conectar as duas contas.</p><Link className="nc-primary" href="/login">Entrar na minha conta</Link></div>}
          {signOutError && <p role="alert" className="brief-hint">Não foi possível sair. Tente novamente.</p>}
        </div>
      </>)}
      </div>
      {reaction && reaction.uid === hydration.userId && reaction.path === pathname && <WaterCelebration key={reaction.id} kind={reaction.kind} detail={reaction.detail} onFinish={clearReaction} />}
      <span className="water-action-live" role="status">{reaction?.kind === 'action' && reaction.uid === hydration.userId && reaction.path === pathname ? reaction.detail : ''}</span>
      <Navigation active={tab} />
    </section>
  </main>;
}
