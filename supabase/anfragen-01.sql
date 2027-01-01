-- Anfrageformular der Startseite: Tabelle und Funktionen.
-- Kann gefahrlos mehrfach ausgeführt werden. Setzt rpg-01-schema.sql voraus (Admin-Prüfung, IP-Salz, rpg_actions).

create table if not exists public.anfragen(
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  region text not null check (region in ('sh','de','at')),
  empfaenger text not null check (empfaenger in ('botan','op')),
  betrieb text not null,
  name text not null,
  ort text not null,
  email text,
  telefon text,
  interesse text[] not null default '{}',
  nachricht text,
  status text not null default 'neu' check (status in ('neu','erledigt')),
  mail_ok boolean not null default false
);
create index if not exists anfragen_zeit_idx on public.anfragen(created_at desc);

-- Niemand liest oder schreibt die Tabelle direkt, nur die Funktionen unten.
alter table public.anfragen enable row level security;
revoke all on public.anfragen from anon, authenticated;

-- Wird nur von der Edge Function „anfrage“ aufgerufen. Die IP-Adresse wird nicht gespeichert, nur ein täglich wechselnder Hash.
create or replace function public.anfrage_speichern(p jsonb, p_ip text default null) returns uuid
language plpgsql security definer set search_path = public as $$
declare ih text; neu uuid;
begin
  if coalesce(p_ip,'') <> '' then
    ih := left(md5((select salt from public.rpg_secret where id=1) || current_date::text || trim(p_ip)), 16);
    if (select count(*) from public.rpg_actions where ip_hash = ih and kind = 'anfrage' and at > now() - interval '1 day') >= 5 then
      raise exception 'anfrage:limit';
    end if;
  end if;
  if (select count(*) from public.anfragen where created_at > now() - interval '1 day') >= 100 then
    raise exception 'anfrage:limit';
  end if;
  insert into public.anfragen(region, empfaenger, betrieb, name, ort, email, telefon, interesse, nachricht)
  values (p->>'region', case when p->>'region' = 'sh' then 'botan' else 'op' end, p->>'betrieb', p->>'name', p->>'ort',
    nullif(p->>'email',''), nullif(p->>'telefon',''),
    array(select jsonb_array_elements_text(coalesce(p->'interesse','[]'::jsonb))), nullif(p->>'nachricht',''))
  returning id into neu;
  insert into public.rpg_actions(ip_hash, kind) values (ih, 'anfrage');
  delete from public.rpg_actions where kind = 'anfrage' and at < now() - interval '30 days';
  return neu;
end $$;

create or replace function public.anfrage_mail_ok(p_id uuid) returns void
language sql security definer set search_path = public as $$
  update public.anfragen set mail_ok = true where id = p_id
$$;

-- Admin-Bereich
create or replace function public.admin_anfragen() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  return (select coalesce(jsonb_agg(to_jsonb(a) order by (a.status = 'neu') desc, a.created_at desc), '[]'::jsonb)
    from (select * from public.anfragen order by (status = 'neu') desc, created_at desc limit 300) a);
end $$;

create or replace function public.admin_anfrage_status(p_id uuid, p_status text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  update public.anfragen set status = p_status where id = p_id;
end $$;

create or replace function public.admin_anfrage_loeschen(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  delete from public.anfragen where id = p_id;
end $$;

revoke execute on function public.anfrage_speichern(jsonb,text), public.anfrage_mail_ok(uuid) from public, anon, authenticated;
grant execute on function public.anfrage_speichern(jsonb,text), public.anfrage_mail_ok(uuid) to service_role;
revoke execute on function public.admin_anfragen(), public.admin_anfrage_status(uuid,text), public.admin_anfrage_loeschen(uuid) from public, anon;
grant execute on function public.admin_anfragen(), public.admin_anfrage_status(uuid,text), public.admin_anfrage_loeschen(uuid) to authenticated;
