alter table public.notification_preferences
  add column if not exists timezone text not null default 'America/Bahia';

create table if not exists public.push_delivery_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null,
  delivery_key text not null,
  status text not null default 'pending' check (status in ('pending','sent','failed')),
  error_message text,
  created_at timestamptz not null default now(),
  sent_at timestamptz,
  unique (user_id, kind, delivery_key)
);

alter table public.push_delivery_log enable row level security;
-- No client policies: only trusted server code using the service-role key can access delivery logs.
