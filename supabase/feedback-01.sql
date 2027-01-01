-- Feedback-Formular (/feedback/): Tabelle und Funktionen.
-- Kann gefahrlos mehrfach ausgeführt werden. Setzt rpg-01-schema.sql voraus (Admin-Prüfung, rpg_ip_hash, rpg_actions).

create table if not exists public.feedback(
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  art text not null check (art in ('idee','fehler','frage')),
  nachricht text not null,
  email text,
  seite text,
  status text not null default 'neu' check (status in ('neu','erledigt'))
);
create index if not exists feedback_zeit_idx on public.feedback(created_at desc);

-- Niemand liest oder schreibt die Tabelle direkt, nur die Funktionen unten.
alter table public.feedback enable row level security;
revoke all on public.feedback from anon, authenticated;

-- Wird direkt vom Formular aufgerufen, Besucher sind nicht angemeldet. Die IP-Adresse wird nicht gespeichert, nur ein täglich wechselnder Hash.
create or replace function public.feedback_senden(p jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare
  ih text := public.rpg_ip_hash();
  v_art text := coalesce(p->>'art','');
  v_text text := left(btrim(coalesce(p->>'nachricht',''), E' \t\r\n'), 3000);
  v_mail text := btrim(coalesce(p->>'email',''));
  v_seite text := left(regexp_replace(btrim(coalesce(p->>'seite','')), '\s+', ' ', 'g'), 100);
begin
  -- Unsichtbares Feld: füllen nur Bots aus. Sie bekommen eine normale Antwort.
  if coalesce(p->>'webseite','') <> '' then return; end if;
  if v_art not in ('idee','fehler','frage') or v_text = '' or length(v_mail) > 200
     or (v_mail <> '' and v_mail !~ '^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$')
     or (v_art = 'frage' and v_mail = '') then
    raise exception 'feedback:ungueltig';
  end if;
  if ih is not null and (select count(*) from public.rpg_actions where ip_hash = ih and kind = 'feedback' and at > now() - interval '1 day') >= 5 then
    raise exception 'feedback:limit';
  end if;
  if (select count(*) from public.feedback where created_at > now() - interval '1 day') >= 100 then
    raise exception 'feedback:limit';
  end if;
  insert into public.feedback(art, nachricht, email, seite) values (v_art, v_text, nullif(v_mail,''), nullif(v_seite,''));
  insert into public.rpg_actions(ip_hash, kind) values (ih, 'feedback');
  delete from public.rpg_actions where kind = 'feedback' and at < now() - interval '30 days';
end $$;

-- Admin-Bereich
create or replace function public.admin_feedback() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  return (select coalesce(jsonb_agg(to_jsonb(f) order by (f.status = 'neu') desc, f.created_at desc), '[]'::jsonb)
    from (select * from public.feedback order by (status = 'neu') desc, created_at desc limit 300) f);
end $$;

create or replace function public.admin_feedback_status(p_id uuid, p_status text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  update public.feedback set status = p_status where id = p_id;
end $$;

create or replace function public.admin_feedback_loeschen(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  delete from public.feedback where id = p_id;
end $$;

revoke execute on function public.feedback_senden(jsonb) from public;
grant execute on function public.feedback_senden(jsonb) to anon, authenticated;
revoke execute on function public.admin_feedback(), public.admin_feedback_status(uuid,text), public.admin_feedback_loeschen(uuid) from public, anon;
grant execute on function public.admin_feedback(), public.admin_feedback_status(uuid,text), public.admin_feedback_loeschen(uuid) to authenticated;
