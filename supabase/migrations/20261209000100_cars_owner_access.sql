begin;

alter table public.cars
  add column if not exists owner_id uuid references auth.users(id);

alter table public.cars
  alter column owner_id set default auth.uid();

create index if not exists cars_owner_id_idx on public.cars (owner_id);

alter table public.cars enable row level security;

revoke all on table public.cars from public, anon;
grant select, insert, update, delete on table public.cars to authenticated;

-- Existing permissive policies cannot expand access beyond the owner.
create policy cars_owner_boundary
  on public.cars as restrictive for all to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

create policy cars_owner_access
  on public.cars for all to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()));

commit;
