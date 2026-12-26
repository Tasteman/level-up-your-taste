-- Einmal im Supabase "SQL Editor" einfügen und auf "Run" klicken.
create table if not exists public.docs (
  collection text not null check (collection in ('ratings','laeden')),
  id         uuid not null,
  data       jsonb not null check (pg_column_size(data) < 200000),
  updated_at timestamptz not null default now(),
  primary key (collection, id)
);
alter table public.docs enable row level security;

-- Jeder darf alle Bewertungen und Läden lesen.
drop policy if exists "alle lesen" on public.docs;
create policy "alle lesen" on public.docs for select using (true);

-- Jeder Besucher darf nur seinen eigenen Eintrag anlegen und ändern.
drop policy if exists "eigenes anlegen" on public.docs;
create policy "eigenes anlegen" on public.docs for insert to authenticated with check (id = auth.uid());
drop policy if exists "eigenes aendern" on public.docs;
create policy "eigenes aendern" on public.docs for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

grant select on public.docs to anon, authenticated;
grant insert, update on public.docs to authenticated;
