-- Shared shopping list: categories, explicit API grants and realtime delivery.
-- Existing RLS policies from 0001 remain the authorization boundary.
alter table public.shopping_items
  add column if not exists category text not null default 'Outros';

alter table public.shopping_items
  drop constraint if exists shopping_items_category_check;

alter table public.shopping_items
  add constraint shopping_items_category_check
  check (category in ('Hortifruti', 'Proteínas', 'Grãos', 'Outros'));

create index if not exists shopping_items_list_created_idx
  on public.shopping_items (list_id, created_at asc);

grant select, insert, update, delete
  on public.shopping_lists, public.shopping_items
  to authenticated;

-- Keep helper access limited to authenticated users. The function only checks
-- membership for auth.uid(), but it should not be exposed to anonymous callers.
revoke all on function public.is_couple_member(uuid) from public, anon;
grant execute on function public.is_couple_member(uuid) to authenticated;

-- Supabase projects created after the Data API exposure change may require
-- explicit schema/table grants; RLS still determines which rows are accessible.
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (
       select 1 from pg_publication_tables
       where pubname = 'supabase_realtime'
         and schemaname = 'public'
         and tablename = 'shopping_items'
     ) then
    alter publication supabase_realtime add table public.shopping_items;
  end if;
end
$$;
