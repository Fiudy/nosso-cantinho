'use client';
import { fetchFood } from '@/lib/backend/food-client';

import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Barcode, Search } from 'lucide-react';

type LookupSource = { label: string; status: 'ok' | 'unavailable' | 'not-configured' };
type Nutrient = { name: string; value: number | null; unit: string | null };
type Food = { id: string | number; name: string; source: string; nutrients: Nutrient[]; brand?: string | null; basis?: string };
const label = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 });
const packaged = [
  ['energy-kcal_100g', 'Energia', 'kcal'], ['proteins_100g', 'Proteína', 'g'],
  ['carbohydrates_100g', 'Carboidratos', 'g'], ['fat_100g', 'Gordura', 'g'],
  ['fiber_100g', 'Fibra', 'g'], ['salt_100g', 'Sal', 'g'],
] as const;

export function NutritionLookup() {
  const [mode, setMode] = useState<'name' | 'code'>('name');
  const [source, setSource] = useState<'all' | 'taco'>(() => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('fonte') === 'taco' ? 'taco' : 'all');
  const [term, setTerm] = useState('');
  const [foods, setFoods] = useState<Food[]>([]);
  const [categories, setCategories] = useState<{name:string; foods:number}[]>([]);
  const [category, setCategory] = useState('');
  const [catalogTotal, setCatalogTotal] = useState<number>();
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);
  const request = useRef<AbortController | null>(null);
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => {
    if (mode !== 'name' || source !== 'taco') return;
    const controller = new AbortController();
    void fetchFood('/api/nutrition/catalog?view=categories',{signal:controller.signal})
      .then(r => r.ok ? r.json() : null)
      .then(data => {
        if (controller.signal.aborted || !Array.isArray(data?.categories)) return;
        setCategories(data.categories);
        setCatalogTotal(data.total);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [mode,source]);

  async function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await runSearch(term);
  }

  async function runSearch(searchTerm: string) {
    const query = searchTerm.trim();
    if (mode === 'name' ? (!category || source !== 'taco') && query.length < 2 : !/^\d{8,14}$/.test(query)) {
      setMessage(mode === 'name' ? 'Digite pelo menos 2 caracteres.' : 'Informe de 8 a 14 dígitos, sem espaços.');
      return;
    }

    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    setFoods([]);
    setMessage('');

    try {
      const endpoint = mode === 'code' ? '/api/products/' + query
        : source === 'taco' && category ? '/api/nutrition/catalog?category=' + encodeURIComponent(category) + '&q=' + encodeURIComponent(query)
        : '/api/nutrition/search?q=' + encodeURIComponent(query) + '&source=' + source;
      const response = await fetchFood(endpoint, { signal: controller.signal });
      const result = await response.json();
      if (controller.signal.aborted) return;
      if (!response.ok) {
        setMessage(typeof result.error === 'string' ? result.error : 'Não foi possível consultar a fonte.');
        return;
      }
      if (mode === 'name') {
        const found = Array.isArray(result.foods) ? result.foods as Food[] : [];
        setFoods(found);
        const sources = Array.isArray(result.sources) ? result.sources as LookupSource[] : [];
        const unavailable = sources.filter((source) => source.status === 'unavailable').map((source) => source.label);
        const unconfigured = sources.filter((source) => source.status === 'not-configured').map((source) => source.label);
        setMessage([
          !found.length && 'Não encontramos alimentos com esse nome nas fontes que responderam. Tente outro termo.',
          unavailable.length > 0 && ('Temporariamente indisponível: ' + unavailable.join(', ') + '.'),
          unconfigured.length > 0 && ('Ainda não configurado: ' + unconfigured.join(', ') + '.'),
        ].filter(Boolean).join(' '));
      } else {
        const nutrition = result.nutrition ?? {};
        setFoods([{
          id: result.barcode,
          name: result.name,
          brand: result.brand,
          source: result.source,
          basis: 'Por 100 g ou 100 mL, conforme o rótulo.',
          nutrients: packaged.flatMap(([key, name, unit]) => {
            const value = nutrition[key];
            return typeof value === 'number' && Number.isFinite(value) ? [{name, value, unit}] : [];
          }),
        }]);
      }
    } catch {
      if (!controller.signal.aborted) setMessage('Sem conexão com o catálogo. Tente de novo.');
    } finally {
      if (!controller.signal.aborted) setPending(false);
    }
  }

  function changeMode(next: typeof mode) {
    request.current?.abort();
    setMode(next);
    setCategory('');
    setPending(false);
    setTerm('');
    setMessage('');
    setFoods([]);
  }

  return <>
    <section className="nc-extra-card">
      <div className="brief-pills" aria-label="Tipo de busca">
        <button type="button" aria-pressed={mode === 'name'} onClick={() => changeMode('name')}>Por nome</button>
        <button type="button" aria-pressed={mode === 'code'} onClick={() => changeMode('code')}>Código de barras</button>
      </div>
      {mode === 'name' && <>
        <div className="brief-pills" aria-label="Fonte dos alimentos">
          <button type="button" aria-pressed={source === 'all'} onClick={() => { changeMode('name'); setSource('all'); }}>Todas as fontes</button>
          <button type="button" aria-pressed={source === 'taco'} onClick={() => { changeMode('name'); setSource('taco'); }}>TACO · Brasil</button>
        </div>
        {source === 'taco' && catalogTotal !== undefined && <p className="nc-extra-note">{catalogTotal} alimentos da TACO · NEPA/UNICAMP</p>}
        {source === 'taco' && <div className="brief-pills" aria-label="Sugestões para consultar na TACO">
          {['Feijão','Arroz','Banana','Mandioca','Aveia','Frango'].map(food => (
            <button key={food} type="button" onClick={() => { setTerm(food); void runSearch(food); }}>{food}</button>
          ))}
        </div>}
      </>}
      <form onSubmit={search} className="nc-extra-form">
        {mode === 'name' && source === 'taco' && categories.length > 0 &&
          <label>Categoria
            <select value={category} onChange={event => setCategory(event.target.value)}>
              <option value="">Todas as categorias</option>
              {categories.map(item => <option value={item.name} key={item.name}>{item.name} ({item.foods})</option>)}
            </select>
          </label>}

        <label>{mode === 'name' ? category && source === 'taco' ? 'Nome do alimento (opcional)' : 'Nome do alimento' : 'Número do código de barras'}
          <input value={term} onChange={(event) => setTerm(event.target.value)} type={mode === 'name' ? 'search' : 'text'}
            inputMode={mode === 'code' ? 'numeric' : undefined} placeholder={mode === 'name' ? 'Ex.: banana ou feijão' : 'Ex.: 7891234567890'}
            minLength={mode === 'name' ? category && source === 'taco' ? undefined : 2 : 8} maxLength={mode === 'name' ? 80 : 14} required={!category || source !== 'taco' || mode === 'code'} />
        </label>
        <button type="submit" className="nc-primary" disabled={pending}>{mode === 'name' ? <Search size={19} /> : <Barcode size={21} />}{pending ? 'Buscando…' : 'Consultar alimento'}</button>
      </form>
      {message && <p className="nc-extra-note" role="status">{message}</p>}
    </section>
    {foods.length > 0 && <section className="nc-extra-card">
      <h2>{foods.length === 1 ? 'Resultado da consulta' : `${foods.length} alimentos encontrados`}</h2>
      <div className="nc-extra-rows">
        {foods.map((food) => {
          const nutrients = (food.nutrients ?? []).filter((item) => typeof item.value === 'number' && Number.isFinite(item.value)).slice(0, 24);
          return <details key={food.id} className="nc-food-result" open={foods.length === 1}>
            <summary><strong>{food.name}</strong><small>{food.brand ? food.brand + ' · ' : ''}{food.source}</small></summary>
            {food.basis && <p className="nc-extra-note">{food.basis}</p>}
            {nutrients.length ? <dl>{nutrients.map((item,index) => <div key={item.name + index}><dt>{item.name}</dt><dd>{label.format(item.value!)} {item.unit}</dd></div>)}</dl> : <p className="nc-extra-note">O catálogo não trouxe valores para este item.</p>}
          </details>;
        })}
      </div>
    </section>}
    <p className="nc-extra-note">Os dados variam conforme o produto e a fonte. Confira o rótulo ao lado das informações do catálogo.</p>
  </>;
}
