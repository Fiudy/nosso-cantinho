create or replace function public.get_couple_invite()
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  pending_code text;
begin
  if auth.uid() is null then
    raise exception 'Você precisa estar autenticado.';
  end if;

  select c.invite_code into pending_code
  from public.couples c
  join public.couple_members owner_member on owner_member.couple_id = c.id
  where owner_member.user_id = auth.uid()
    and owner_member.role = 'owner'
    and c.invite_code is not null
    and (select count(*) from public.couple_members m where m.couple_id = c.id) = 1
  limit 1;

  return pending_code;
end;
$$;

revoke all on function public.get_couple_invite() from public, anon;
grant execute on function public.get_couple_invite() to authenticated;
