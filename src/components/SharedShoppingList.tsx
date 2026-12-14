'use client';

import { CantinhoSelect } from '@/components/CantinhoSelect';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, ChevronRight, Plus, ShoppingBasket, Trash2 } from 'lucide-react';
import { createClient } from '@/lib/supabase';

type Category = 'Hortifruti' | 'Proteínas' | 'Grãos' | 'Outros';
type ShoppingList = { id: string; title: string };
type ShoppingItem = {
  id: string;
  name: string;
  quantity: string | null;
  category: Category;
  checked: boolean;
  created_at: string;
};

const CATEGORIES: Category[] = ['Hortifruti', 'Proteínas', 'Grãos', 'Outros'];

export function SharedShoppingList() {
  const supabase = useMemo(() => createClient(), []);
  const [userId, setUserId] = useState<string | null>(null);
  const [coupleId, setCoupleId] = useState<string | null>(null);
  const [list, setList] = useState<ShoppingList | null>(null);
  const [items, setItems] = useState<ShoppingItem[]>([]);
  const [filter, setFilter] = useState<'Todos' | Category>('Todos');
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [category, setCategory] = useState<Category>('Outros');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  const load = useCallback(async (currentUserId: string | null) => {
    setUserId(currentUserId);
    setMessage('');
    if (!supabase || !currentUserId) {
      setCoupleId(null);
      setList(null);
      setItems([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const membership = await supabase
      .from('couple_members')
      .select('couple_id')
      .eq('user_id', currentUserId)
      .maybeSingle();

    if (membership.error) {
      setMessage('Não foi possível verificar o espaço compartilhado.');
      setLoading(false);
      return;
    }
    if (!membership.data?.couple_id) {
      setCoupleId(null);
      setList(null);
      setItems([]);
      setLoading(false);
      return;
    }

    const currentCoupleId = membership.data.couple_id as string;
    setCoupleId(currentCoupleId);
    const listResult = await supabase
      .from('shopping_lists')
      .select('id, title')
      .eq('couple_id', currentCoupleId)
      .order('created_at', { ascending: true })
      .limit(1)
      .maybeSingle();
    let shoppingList = listResult.data;
    const listError = listResult.error;

    if (listError) {
      setMessage('Não foi possível carregar a lista compartilhada.');
      setLoading(false);
      return;
    }

    if (!shoppingList) {
      const created = await supabase
        .from('shopping_lists')
        .insert({ couple_id: currentCoupleId, title: 'Nossa lista' })
        .select('id, title')
        .single();
      if (created.error) {
        setMessage('Não foi possível criar a lista. Atualize a tela e tente novamente.');
        setLoading(false);
        return;
      }
      shoppingList = created.data;
    }

    setList(shoppingList as ShoppingList);
    const rows = await supabase
      .from('shopping_items')
      .select('id, name, quantity, category, checked, created_at')
      .eq('list_id', shoppingList.id)
      .order('created_at', { ascending: true });

    if (rows.error) {
      setMessage('Não foi possível carregar os itens da lista.');
      setItems([]);
    } else {
      setItems((rows.data ?? []) as ShoppingItem[]);
    }
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    let active = true;
    supabase.auth.getUser().then(({ data }) => {
      if (active) void load(data.user?.id ?? null);
    });
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (active) void load(session?.user.id ?? null);
    });
    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, [supabase, load]);

  useEffect(() => {
    if (!supabase || !list?.id) return;
    const channel = supabase
      .channel('shopping-list-' + list.id)
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'shopping_items',
        filter: 'list_id=eq.' + list.id,
      }, () => {
        if (userId) void load(userId);
      })
      .subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [supabase, list?.id, userId, load]);

  const addItem = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase || !list || !name.trim() || busy) return;
    setBusy(true);
    setMessage('');
    const { error } = await supabase.from('shopping_items').insert({
      list_id: list.id,
      name: name.trim().slice(0, 100),
      quantity: quantity.trim().slice(0, 50) || null,
      category,
      added_by: userId,
    });
    if (error) setMessage('Não foi possível adicionar o item. Tente novamente.');
    else {
      setName('');
      setQuantity('');
      await load(userId);
    }
    setBusy(false);
  };

  const toggleItem = async (item: ShoppingItem) => {
    if (!supabase || busy) return;
    setBusy(true);
    const { error } = await supabase.from('shopping_items').update({ checked: !item.checked }).eq('id', item.id);
    if (error) setMessage('Não foi possível atualizar este item.');
    else await load(userId);
    setBusy(false);
  };

  const removeItem = async (itemId: string) => {
    if (!supabase || busy) return;
    setBusy(true);
    const { error } = await supabase.from('shopping_items').delete().eq('id', itemId);
    if (error) setMessage('Não foi possível remover este item.');
    else await load(userId);
    setBusy(false);
  };

  const visibleItems = items.filter((item) => filter === 'Todos' || item.category === filter);
  const checkedCount = items.filter((item) => item.checked).length;
  const counts = CATEGORIES.reduce((result, current) => {
    result[current] = items.filter((item) => item.category === current).length;
    return result;
  }, {} as Record<Category, number>);

  if (!supabase) {
    return <section className="shopping-empty"><ShoppingBasket /><h2>Lista compartilhada</h2><p>Configure o Supabase para sincronizar a lista entre os dois perfis.</p></section>;
  }

  if (!userId) {
    return <section className="shopping-empty"><ShoppingBasket /><h2>Lista de compras</h2><p>Entre na sua conta para acessar a lista compartilhada.</p></section>;
  }

  if (!coupleId) {
    return <section className="shopping-empty"><ShoppingBasket /><h2>Um cantinho para dois</h2><p>Conectem as duas contas na área Perfil para criar a lista compartilhada.</p></section>;
  }

  return (
    <section className="shared-shopping">
      <header className="shopping-page-heading">
        <div><span className="eyebrow">ORGANIZAR TAMBÉM É CUIDAR</span><h1>Lista de Compras</h1></div>
        <ShoppingBasket size={22} />
      </header>
      <div className="shopping-shared-banner">
        <span><ShoppingBasket size={17} /><b>Nossa lista (compartilhada)</b></span>
        <ChevronRight size={16} />
      </div>
      <div className="shopping-filter-row">
        <button className={filter === 'Todos' ? 'active' : ''} onClick={() => setFilter('Todos')}>Todos <small>{items.length}</small></button>
        {CATEGORIES.map((value) => (
          <button key={value} className={filter === value ? 'active' : ''} onClick={() => setFilter(value)}>
            {value} <small>{counts[value]}</small>
          </button>
        ))}
      </div>
      {loading ? <div className="shopping-loading"><span /><span /><span /></div> : (
        <div className="shopping-items">
          {visibleItems.length ? visibleItems.map((item) => (
            <div className="shared-shopping-item" key={item.id}>
              <label>
                <input type="checkbox" checked={item.checked} onChange={() => void toggleItem(item)} disabled={busy} />
                <span className={item.checked ? 'completed' : ''}>{item.name}</span>
              </label>
              <small>{item.quantity ?? ''}</small>
              <button onClick={() => void removeItem(item.id)} aria-label={'Remover ' + item.name} disabled={busy}><Trash2 size={14} /></button>
            </div>
          )) : <div className="shopping-no-items"><ShoppingBasket size={22} /><p>A lista está prontinha para receber os primeiros itens.</p></div>}
        </div>
      )}
      <form className="shared-add-form" onSubmit={addItem}>
        <input value={name} onChange={(event) => setName(event.target.value)} maxLength={100} placeholder="Adicionar produto..." aria-label="Nome do produto" required />
        <input value={quantity} onChange={(event) => setQuantity(event.target.value)} maxLength={50} placeholder="Qtd. (opcional)" aria-label="Quantidade" />
        <CantinhoSelect<Category> label="Categoria" hideLabel value={category} onValueChange={setCategory} options={CATEGORIES.map(value=>({value,label:value}))} disabled={busy} />
        <button type="submit" disabled={busy || !name.trim()} aria-label="Adicionar item"><Plus size={20} /></button>
      </form>
      <div className="shopping-summary-line"><span>{checkedCount} de {items.length} itens marcados</span><span><Check size={14} /> Sincronizado entre vocês</span></div>
      {message && <p className="shopping-feedback" role="status">{message}</p>}
    </section>
  );
}
