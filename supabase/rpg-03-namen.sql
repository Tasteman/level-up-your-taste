-- Food-RPG Update 3: Namen mit Leerzeichen und Umlauten erlauben
-- Einfach komplett im Supabase SQL Editor ausführen. Ändert keine Daten.

-- Namensregel der Tabelle an die neue Regel anpassen (Leerzeichen und Umlaute)
do $$ declare c text; begin
  for c in select conname from pg_constraint where conrelid = 'public.profiles'::regclass and contype = 'c' and pg_get_constraintdef(oid) like '%username%' loop
    execute format('alter table public.profiles drop constraint %I', c);
  end loop;
  alter table public.profiles add constraint profiles_username_check check (char_length(username) between 3 and 20);
end $$;

-- Namen: 3 bis 20 Zeichen, Buchstaben (auch Umlaute), Zahlen, _ . - und einzelne Leerzeichen zwischen Wörtern
create or replace function public.rpg_username_valid(p_username text) returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce(p_username, '') ~ '^[A-Za-z0-9ÄÖÜäöüß_.-][A-Za-z0-9ÄÖÜäöüß_. -]{1,18}[A-Za-z0-9ÄÖÜäöüß_.-]$'
     and p_username !~ '  '
     and public.rpg_text_ok(p_username)
     and lower(regexp_replace(p_username, '[\s_.-]', '', 'g')) !~ '(admin|tasteman|levelup|moderator)'
$$;

create or replace function public.rpg_save_profile(p_username text, p_avatar text, p_show_history boolean default false)
returns jsonb language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid();
begin
  if u is null or not public.rpg_is_registered() then raise exception 'rpg:not_registered'; end if;
  if exists (select 1 from public.rpg_bans where user_id = u) then raise exception 'rpg:banned'; end if;
  p_username := regexp_replace(trim(p_username), '\s+', ' ', 'g');
  if not public.rpg_username_valid(p_username) then raise exception 'rpg:username_invalid'; end if;
  if exists (select 1 from public.profiles where lower(username) = lower(p_username) and id <> u) then raise exception 'rpg:username_taken'; end if;
  if coalesce(p_avatar,'') !~ '^[a-z0-9_-]{1,20}$' then p_avatar := 'knight'; end if;
  insert into public.profiles(id, username, avatar, show_history) values (u, p_username, p_avatar, coalesce(p_show_history,false))
  on conflict (id) do update set username = excluded.username, avatar = excluded.avatar, show_history = excluded.show_history;
  perform public.rpg_eval(u);
  return public.rpg_me();
end $$;

create or replace function public.rpg_username_free(p_username text) returns boolean
language sql stable security definer set search_path = public as $$
  select public.rpg_username_valid(regexp_replace(trim(p_username), '\s+', ' ', 'g'))
     and not exists (select 1 from public.profiles where lower(username) = lower(regexp_replace(trim(p_username), '\s+', ' ', 'g')))
$$;

revoke execute on function public.rpg_username_valid(text) from public, anon, authenticated;
grant execute on function public.rpg_username_free(text) to anon, authenticated;
grant execute on function public.rpg_save_profile(text,text,boolean) to authenticated;

notify pgrst, 'reload schema';
