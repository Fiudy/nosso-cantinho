create extension if not exists pgcrypto;

create table if not exists public.couples (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Nosso Cantinho',
  invite_code text unique default encode(gen_random_bytes(6), 'hex'),
  created_at timestamptz not null default now()
);
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  avatar_path text,
  created_at timestamptz not null default now()
);
create table if not exists public.couple_members (
  couple_id uuid not null references public.couples(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null default 'member' check (role in ('owner','member')),
  joined_at timestamptz not null default now(),
  primary key (couple_id,user_id),
  unique (user_id)
);
create table if not exists public.hydration_goals (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  daily_goal_ml integer not null default 2300 check (daily_goal_ml between 250 and 8000),
  reminder_enabled boolean not null default true,
  quiet_start time,
  quiet_end time,
  updated_at timestamptz not null default now()
);
create table if not exists public.water_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  amount_ml integer not null check (amount_ml between 1 and 3000),
  consumed_at timestamptz not null default now(),
  note text
);
create index if not exists water_logs_user_date_idx on public.water_logs(user_id, consumed_at desc);
create table if not exists public.food_preferences (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  dietary_style text,
  allergies text[] not null default '{}',
  disliked_ingredients text[] not null default '{}',
  preferred_ingredients text[] not null default '{}',
  updated_at timestamptz not null default now()
);
create table if not exists public.recipes (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  image_url text,
  prep_minutes integer,
  servings integer not null default 2,
  source_name text,
  source_url text,
  nutrition jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create table if not exists public.recipe_favorites (
  user_id uuid not null references public.profiles(id) on delete cascade,
  recipe_id uuid not null references public.recipes(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(user_id,recipe_id)
);
create table if not exists public.meal_plans (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references public.couples(id) on delete cascade,
  recipe_id uuid references public.recipes(id) on delete set null,
  planned_for date not null,
  meal_type text not null,
  servings integer not null default 2,
  created_by uuid not null references public.profiles(id),
  created_at timestamptz not null default now()
);
create table if not exists public.shopping_lists (
  id uuid primary key default gen_random_uuid(),
  couple_id uuid not null references public.couples(id) on delete cascade,
  title text not null default 'Compras da semana',
  created_at timestamptz not null default now()
);
create table if not exists public.shopping_items (
  id uuid primary key default gen_random_uuid(),
  list_id uuid not null references public.shopping_lists(id) on delete cascade,
  name text not null,
  quantity text,
  checked boolean not null default false,
  added_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);
create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  device_label text,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);
create table if not exists public.notification_preferences (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  hydration_enabled boolean not null default true,
  meal_enabled boolean not null default true,
  couple_activity_enabled boolean not null default true,
  quiet_start time,
  quiet_end time
);

create or replace function public.is_couple_member(target_couple uuid)
returns boolean language sql stable security definer set search_path=public
as $$ select exists(select 1 from public.couple_members where couple_id=target_couple and user_id=auth.uid()) $$;

alter table public.couples enable row level security;
alter table public.profiles enable row level security;
alter table public.couple_members enable row level security;
alter table public.hydration_goals enable row level security;
alter table public.water_logs enable row level security;
alter table public.food_preferences enable row level security;
alter table public.recipes enable row level security;
alter table public.recipe_favorites enable row level security;
alter table public.meal_plans enable row level security;
alter table public.shopping_lists enable row level security;
alter table public.shopping_items enable row level security;
alter table public.push_subscriptions enable row level security;
alter table public.notification_preferences enable row level security;

create policy "profile self select" on public.profiles for select using (id=auth.uid() or exists (
  select 1 from public.couple_members mine join public.couple_members partner on partner.couple_id=mine.couple_id
  where mine.user_id=auth.uid() and partner.user_id=profiles.id
));
create policy "profile self insert" on public.profiles for insert with check (id=auth.uid());
create policy "profile self update" on public.profiles for update using (id=auth.uid()) with check (id=auth.uid());
create policy "couple members see own space" on public.couples for select using (public.is_couple_member(id));
create policy "members see membership" on public.couple_members for select using (user_id=auth.uid() or public.is_couple_member(couple_id));
create policy "own hydration goal" on public.hydration_goals for all using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy "own water logs" on public.water_logs for all using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy "own food preferences" on public.food_preferences for all using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy "recipes readable by signed in users" on public.recipes for select to authenticated using (true);
create policy "own favorites" on public.recipe_favorites for all using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy "couple meal plans" on public.meal_plans for all using (public.is_couple_member(couple_id)) with check (public.is_couple_member(couple_id) and created_by=auth.uid());
create policy "couple shopping lists" on public.shopping_lists for all using (public.is_couple_member(couple_id)) with check (public.is_couple_member(couple_id));
create policy "couple shopping items" on public.shopping_items for all using (exists(select 1 from public.shopping_lists l where l.id=list_id and public.is_couple_member(l.couple_id))) with check (exists(select 1 from public.shopping_lists l where l.id=list_id and public.is_couple_member(l.couple_id)));
create policy "own push subscriptions" on public.push_subscriptions for all using (user_id=auth.uid()) with check (user_id=auth.uid());
create policy "own notification preferences" on public.notification_preferences for all using (user_id=auth.uid()) with check (user_id=auth.uid());
