-- Safe onboarding, couple pairing and account bootstrap.
-- The invite code is single-use and becomes NULL after the second member joins.

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  resolved_name text;
begin
  resolved_name := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''),
    nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
    'Pessoa'
  );

  insert into public.profiles (id, display_name)
  values (new.id, resolved_name)
  on conflict (id) do nothing;

  insert into public.hydration_goals (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  insert into public.food_preferences (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  insert into public.notification_preferences (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.create_couple_space(p_name text default 'Nosso Cantinho')
returns table (couple_id uuid, invite_code text)
language plpgsql
security definer
set search_path = public
as $$
declare
  current_user_id uuid := auth.uid();
  new_couple_id uuid;
  new_invite_code text;
begin
  if current_user_id is null then
    raise exception 'Você precisa estar autenticado.';
  end if;

  if exists (select 1 from public.couple_members where user_id = current_user_id) then
    raise exception 'Esta conta já está vinculada a um espaço.';
  end if;

  insert into public.profiles (id, display_name)
  values (current_user_id, 'Pessoa')
  on conflict (id) do nothing;

  new_invite_code := upper(encode(gen_random_bytes(9), 'hex'));

  insert into public.couples (name, invite_code)
  values (coalesce(nullif(trim(p_name), ''), 'Nosso Cantinho'), new_invite_code)
  returning id into new_couple_id;

  insert into public.couple_members (couple_id, user_id, role)
  values (new_couple_id, current_user_id, 'owner');

  return query select new_couple_id, new_invite_code;
end;
$$;

create or replace function public.join_couple_space(p_invite_code text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  current_user_id uuid := auth.uid();
  target_couple_id uuid;
  member_count integer;
begin
  if current_user_id is null then
    raise exception 'Você precisa estar autenticado.';
  end if;

  if exists (select 1 from public.couple_members where user_id = current_user_id) then
    raise exception 'Esta conta já está vinculada a um espaço.';
  end if;

  insert into public.profiles (id, display_name)
  values (current_user_id, 'Pessoa')
  on conflict (id) do nothing;

  select c.id into target_couple_id
  from public.couples c
  where c.invite_code = upper(trim(p_invite_code))
  for update;

  if target_couple_id is null then
    raise exception 'Este convite não existe ou já foi utilizado.';
  end if;

  select count(*) into member_count
  from public.couple_members
  where couple_id = target_couple_id;

  if member_count >= 2 then
    raise exception 'Este espaço já atingiu o limite de duas pessoas.';
  end if;

  insert into public.couple_members (couple_id, user_id, role)
  values (target_couple_id, current_user_id, 'member');

  update public.couples
  set invite_code = null
  where id = target_couple_id;

  return target_couple_id;
end;
$$;

revoke all on function public.create_couple_space(text) from public, anon;
revoke all on function public.join_couple_space(text) from public, anon;
grant execute on function public.create_couple_space(text) to authenticated;
grant execute on function public.join_couple_space(text) to authenticated;

-- Users can inspect their own membership; inserts happen only through the
-- SECURITY DEFINER pairing functions above.
drop policy if exists "members see membership" on public.couple_members;
create policy "members see membership"
on public.couple_members
for select
to authenticated
using (user_id = auth.uid() or public.is_couple_member(couple_id));

-- Couple membership is deliberately immutable from the client.
