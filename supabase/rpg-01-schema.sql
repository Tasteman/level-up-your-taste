-- =====================================================================
-- Level up YOUR Taste – Food-RPG (Teil 1 von 2: Tabellen und Regeln)
-- Einmal im Supabase "SQL Editor" einfügen und auf "Run" klicken.
-- Danach Teil 2 (rpg-02-shops.sql) genauso ausführen.
-- Das Skript kann gefahrlos mehrfach laufen. Bestehende Bewertungen
-- (Tabelle public.docs) werden NICHT verändert, nur gesichert und gelesen.
-- =====================================================================

-- ---------- 0. Sicherung der bestehenden Daten ----------
create schema if not exists rpg_backup;
revoke all on schema rpg_backup from public;
do $$ begin
  if not exists (select 1 from information_schema.tables where table_schema='rpg_backup' and table_name='docs_vor_rpg') then
    execute 'create table rpg_backup.docs_vor_rpg as select *, now() as gesichert_am from public.docs';
  end if;
end $$;

-- ---------- 1. Einstellungen (im Admin-Bereich änderbar) ----------
create table if not exists public.rpg_settings(
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);
insert into public.rpg_settings(key, value) values
 ('xp', '{"rate":50,"add_shop":100,"first_rater":100,"photo":25,"new_city":150,"new_category":100,"ten_shops":250}'),
 ('gastro', '{"provisional_min":5,"leaderboard_min":25,"provisional_cap":"Gold","ranks":[{"min":9.5,"name":"Legendary Boss"},{"min":9.0,"name":"Diamond"},{"min":8.0,"name":"Platinum"},{"min":7.0,"name":"Gold"},{"min":6.0,"name":"Silber"},{"min":5.0,"name":"Bronze"},{"min":0,"name":"Newcomer"}]}'),
 ('limits', '{"ratings_per_hour":20,"ratings_per_day":60,"ip_ratings_per_day":120,"suggestions_per_day":5,"reports_per_day":20}'),
 ('lands', '[{"code":"SH","name":"Schleswig-Holstein","enabled":true},{"code":"HH","name":"Hamburg","enabled":false},{"code":"NI","name":"Niedersachsen","enabled":false},{"code":"MV","name":"Mecklenburg-Vorpommern","enabled":false},{"code":"HB","name":"Bremen","enabled":false},{"code":"BE","name":"Berlin","enabled":false},{"code":"BB","name":"Brandenburg","enabled":false},{"code":"NW","name":"Nordrhein-Westfalen","enabled":false},{"code":"HE","name":"Hessen","enabled":false},{"code":"RP","name":"Rheinland-Pfalz","enabled":false},{"code":"SL","name":"Saarland","enabled":false},{"code":"BW","name":"Baden-Württemberg","enabled":false},{"code":"BY","name":"Bayern","enabled":false},{"code":"SN","name":"Sachsen","enabled":false},{"code":"ST","name":"Sachsen-Anhalt","enabled":false},{"code":"TH","name":"Thüringen","enabled":false}]'),
 ('blocked_words', '["arschloch","wichser","hurensohn","fotze","missgeburt","spast","schlampe","bastard","fick","drecksau","kanake","neger","schwuchtel","penner"]')
on conflict (key) do nothing;

create table if not exists public.rpg_secret(id int primary key default 1 check (id=1), salt text not null default md5(random()::text||clock_timestamp()::text));
insert into public.rpg_secret(id) values (1) on conflict do nothing;

create or replace function public.rpg_setting(k text) returns jsonb
language sql stable security definer set search_path = public as $$
  select value from public.rpg_settings where key = k
$$;
create or replace function public.rpg_xp_value(k text) returns int
language sql stable security definer set search_path = public as $$
  select coalesce((public.rpg_setting('xp')->>k)::int, 0)
$$;
create or replace function public.rpg_limit(k text) returns int
language sql stable security definer set search_path = public as $$
  select coalesce((public.rpg_setting('limits')->>k)::int, 1000000)
$$;

-- ---------- 2. Admins ----------
create table if not exists public.rpg_admins(user_id uuid primary key, added_at timestamptz not null default now());
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null
     and coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false
     and exists (select 1 from public.rpg_admins where user_id = auth.uid())
$$;
create or replace function public.rpg_require_admin() returns void
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'rpg:not_admin'; end if;
end $$;

-- ---------- 3. Läden (Server-Wissen über Ort, Kreis, Land, Kategorien) ----------
create table if not exists public.shops(
  id text primary key check (id ~ '^[A-Za-z0-9_-]{1,80}$'),
  name text not null,
  ort text not null default '',
  kreis text not null default '',
  land text not null default 'SH',
  addr text not null default '',
  plz text not null default '',
  lat double precision,
  lon double precision,
  cats text not null default 'd',
  status text not null default 'active' check (status in ('active','pending','rejected','merged')),
  merged_into text,
  source text not null default 'osm',
  added_by uuid,
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  info jsonb not null default '{}'::jsonb,     -- z. B. {"vegan":{"v":true,"src":"verified"}}
  mission jsonb                                 -- Official Taste Mission (Folge, Cover, Videos)
);
create index if not exists shops_status_idx on public.shops(status);
create index if not exists shops_added_by_idx on public.shops(added_by);

-- ---------- 4. Profile, Level, XP ----------
create table if not exists public.profiles(
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null check (char_length(username) between 3 and 20),
  avatar text not null default 'knight' check (avatar ~ '^[a-z0-9_-]{1,20}$'),
  xp int not null default 0,
  level int not null default 1,
  show_history boolean not null default false,
  created_at timestamptz not null default now()
);
create unique index if not exists profiles_username_lower on public.profiles(lower(username));

create table if not exists public.rpg_levels(
  level int primary key check (level between 1 and 999),
  xp int not null check (xp >= 0),
  title text not null
);
do $$
declare
  anchors int[][] := array[[1,0],[5,1000],[10,3000],[15,6000],[20,10000],[30,25000],[40,50000],[50,100000],[75,250000],[99,500000]];
  titles text[] := array['Food Rookie','Taste Explorer','Street Food Hunter','Taste Fighter','Food Champion','Taste Master','Food Legend','Legendary Boss','Taste Titan','Ultimate Taste Legend'];
  i int; l int; a1 int; a2 int; x1 int; x2 int;
begin
  if exists (select 1 from public.rpg_levels) then return; end if;
  for i in 1..array_length(anchors,1)-1 loop
    a1 := anchors[i][1]; x1 := anchors[i][2]; a2 := anchors[i+1][1]; x2 := anchors[i+1][2];
    for l in a1..a2-1 loop
      insert into public.rpg_levels values (l, (round((x1 + (x2-x1)::numeric*(l-a1)/(a2-a1))/10)*10)::int, titles[i]);
    end loop;
  end loop;
  insert into public.rpg_levels values (99, 500000, titles[10]);
end $$;

create table if not exists public.xp_events(
  id bigserial primary key,
  user_id uuid not null,
  kind text not null,
  ref text not null,
  xp int not null,
  meta jsonb,
  created_at timestamptz not null default now(),
  unique (user_id, kind, ref)
);
create index if not exists xp_events_user_idx on public.xp_events(user_id, created_at desc);
create index if not exists xp_events_kind_idx on public.xp_events(kind, created_at);

-- Jede Bewertung einmal als Zeile (wird automatisch aus public.docs gepflegt)
create table if not exists public.rating_log(
  user_id uuid not null,
  rkey text not null,
  shop_id text not null,
  cat text not null,
  scores jsonb,
  total numeric(4,2),
  has_text boolean not null default false,
  has_photo boolean not null default false,
  first_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  edits int not null default 0,
  ip_hash text,
  primary key (user_id, rkey)
);
create index if not exists rating_log_shop_idx on public.rating_log(shop_id);
create index if not exists rating_log_time_idx on public.rating_log(updated_at);

-- Protokoll für Rate-Limits (wird nach 30 Tagen gelöscht)
create table if not exists public.rpg_actions(
  id bigserial primary key,
  user_id uuid,
  ip_hash text,
  kind text not null,
  at timestamptz not null default now()
);
create index if not exists rpg_actions_user_idx on public.rpg_actions(user_id, kind, at);
create index if not exists rpg_actions_ip_idx on public.rpg_actions(ip_hash, kind, at);

create table if not exists public.rpg_bans(
  user_id uuid primary key,
  reason text,
  created_at timestamptz not null default now()
);

-- ---------- 5. Erfolge und Quests ----------
create table if not exists public.achievements(
  code text primary key check (code ~ '^[a-z0-9_-]{2,40}$'),
  name text not null,
  description text not null,
  icon text not null default 'shield',
  kind text not null,              -- shops, cities, lands, categories, first_rater, added, ratings, level, quest
  params jsonb not null default '{}'::jsonb,
  target int not null default 1,
  xp int not null default 0,
  sort int not null default 100,
  active boolean not null default true
);
insert into public.achievements(code,name,description,icon,kind,params,target,sort) values
 ('first-bite','First Bite','Gib deine erste Bewertung ab.','bite','ratings','{}',1,10),
 ('first-discovery','First Discovery','Füg deinen ersten Laden hinzu, der freigeschaltet wird.','flag','added','{}',1,20),
 ('pioneer','Pioneer','Bewerte als erste Person einen Laden.','compass','first_rater','{}',1,30),
 ('doener-hunter','Döner Hunter','Teste 10 verschiedene Döner.','doener','shops','{"cat":"d"}',10,40),
 ('doener-master','Döner Master','Teste 50 verschiedene Döner.','doener2','shops','{"cat":"d"}',50,41),
 ('doener-legend','Döner Legend','Teste 100 verschiedene Döner.','doener3','shops','{"cat":"d"}',100,42),
 ('smash-hunter','Smash Hunter','Teste 10 verschiedene Burger.','burger','shops','{"cat":"b"}',10,50),
 ('pizza-master','Pizza Master','Bewerte 50 Pizzerien.','pizza','shops','{"cat":"p"}',50,60),
 ('kiel-explorer','Kiel Explorer','Teste 25 Läden in Kiel.','anchor','shops','{"ort":"Kiel"}',25,70),
 ('sh-explorer','Schleswig-Holstein Explorer','Entdecke 10 verschiedene Städte.','map','cities','{}',10,80),
 ('allrounder','Allrounder','Bewerte jede Kategorie mindestens einmal (Döner, Pizza, Burger, Bowl, Schnitzel, Sonstiges).','star','categories','{}',6,90),
 ('hidden-gem-hunter','Hidden Gem Hunter','Entdecke 10 bisher unbewertete Läden.','gem','first_rater','{}',10,100),
 ('world-traveler','World Traveler','Bewerte Läden in mehreren Bundesländern.','globe','lands','{}',2,110),
 ('monthly-boss','Monthly Boss','Exklusives Abzeichen aus der Monthly Boss Quest.','crown','quest','{}',1,120)
on conflict (code) do nothing;

create table if not exists public.user_achievements(
  user_id uuid not null,
  code text not null references public.achievements(code) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (user_id, code)
);

create table if not exists public.quests(
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  kind text not null,              -- shops, cities, categories, first_rater, added, ratings
  params jsonb not null default '{}'::jsonb,
  target int not null default 1,
  xp int not null default 0,
  badge_code text references public.achievements(code) on delete set null,
  period text not null default 'none' check (period in ('none','week','month')),
  starts_at timestamptz not null default now(),
  ends_at timestamptz,
  published boolean not null default false,
  created_at timestamptz not null default now()
);
insert into public.quests(title,description,kind,params,target,xp,period,published)
select * from (values
 ('Weekly Quest – Döner Hunter','Bewerte drei verschiedene Dönerläden.','shops','{"cat":"d"}'::jsonb,3,300,'week',true),
 ('Hidden Gem','Entdecke einen bisher unbewerteten Laden.','first_rater','{}'::jsonb,1,200,'week',true),
 ('Taste Explorer','Bewerte Läden in drei verschiedenen Städten.','cities','{}'::jsonb,3,500,'month',true),
 ('Monthly Boss Quest','Entdecke fünf unterschiedliche Gerichtskategorien.','categories','{}'::jsonb,5,750,'month',true)
) v(a,b,c,d,e,f,g,h)
where not exists (select 1 from public.quests);
update public.quests set badge_code='monthly-boss' where title='Monthly Boss Quest' and badge_code is null;

-- ---------- 6. Meldungen ----------
create table if not exists public.reports(
  id bigserial primary key,
  reporter uuid,
  target_type text not null check (target_type in ('rating','shop','user','photo')),
  target_id text not null check (length(target_id) <= 200),
  reason text not null check (reason in ('beleidigung','spam','falsch','duplikat','geschlossen','fake','sonstiges')),
  note text check (length(note) <= 500),
  status text not null default 'open' check (status in ('open','done','rejected')),
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

-- ---------- 7. Zugriffsrechte (Row Level Security) ----------
alter table public.rpg_settings enable row level security;
alter table public.rpg_secret enable row level security;
alter table public.rpg_admins enable row level security;
alter table public.shops enable row level security;
alter table public.profiles enable row level security;
alter table public.rpg_levels enable row level security;
alter table public.xp_events enable row level security;
alter table public.rating_log enable row level security;
alter table public.rpg_actions enable row level security;
alter table public.rpg_bans enable row level security;
alter table public.achievements enable row level security;
alter table public.user_achievements enable row level security;
alter table public.quests enable row level security;
alter table public.reports enable row level security;

drop policy if exists "lesen" on public.rpg_settings;
create policy "lesen" on public.rpg_settings for select using (key <> 'blocked_words' or public.is_admin());
drop policy if exists "lesen" on public.shops;
create policy "lesen" on public.shops for select using (status in ('active','merged') or added_by = auth.uid() or public.is_admin());
drop policy if exists "lesen" on public.profiles;
create policy "lesen" on public.profiles for select using (true);
drop policy if exists "lesen" on public.rpg_levels;
create policy "lesen" on public.rpg_levels for select using (true);
drop policy if exists "eigene" on public.xp_events;
create policy "eigene" on public.xp_events for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists "eigene" on public.rating_log;
create policy "eigene" on public.rating_log for select using (user_id = auth.uid() or public.is_admin());
drop policy if exists "lesen" on public.achievements;
create policy "lesen" on public.achievements for select using (active or public.is_admin());
drop policy if exists "lesen" on public.user_achievements;
create policy "lesen" on public.user_achievements for select using (true);
drop policy if exists "lesen" on public.quests;
create policy "lesen" on public.quests for select using (published or public.is_admin());
drop policy if exists "admin" on public.reports;
create policy "admin" on public.reports for select using (public.is_admin());
drop policy if exists "admin" on public.rpg_admins;
create policy "admin" on public.rpg_admins for select using (public.is_admin());

grant select on public.rpg_settings, public.shops, public.profiles, public.rpg_levels, public.xp_events,
  public.rating_log, public.achievements, public.user_achievements, public.quests, public.reports, public.rpg_admins
  to anon, authenticated;
-- Schreiben geht ausschließlich über die Funktionen unten (security definer).

-- ---------- 8. Hilfsfunktionen ----------
create or replace function public.rpg_uid_registered(u uuid) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from auth.users where id = u and coalesce(is_anonymous,false) = false)
$$;

create or replace function public.rpg_is_registered() returns boolean
language sql stable security definer set search_path = public as $$
  select auth.uid() is not null and coalesce((auth.jwt()->>'is_anonymous')::boolean, false) = false
$$;

-- IP-Adresse wird nie gespeichert, nur ein gekürzter Hash mit täglich wechselndem Salz.
create or replace function public.rpg_ip_hash() returns text
language plpgsql stable security definer set search_path = public as $$
declare h json; ip text;
begin
  begin h := current_setting('request.headers', true)::json; exception when others then h := null; end;
  ip := coalesce(split_part(h->>'x-forwarded-for', ',', 1), h->>'x-real-ip', '');
  if ip = '' then return null; end if;
  return left(md5((select salt from public.rpg_secret where id=1) || current_date::text || trim(ip)), 16);
end $$;

create or replace function public.rpg_check_rate(u uuid, k text, per_hour int, per_day int, ip_per_day int default null)
returns void language plpgsql security definer set search_path = public as $$
declare ih text := public.rpg_ip_hash();
begin
  if per_hour is not null and (select count(*) from public.rpg_actions where user_id = u and kind = k and at > now() - interval '1 hour') >= per_hour then
    raise exception 'rpg:rate_limit';
  end if;
  if per_day is not null and (select count(*) from public.rpg_actions where user_id = u and kind = k and at > now() - interval '1 day') >= per_day then
    raise exception 'rpg:rate_limit';
  end if;
  if ip_per_day is not null and ih is not null and (select count(*) from public.rpg_actions where ip_hash = ih and kind = k and at > now() - interval '1 day') >= ip_per_day then
    raise exception 'rpg:rate_limit';
  end if;
  insert into public.rpg_actions(user_id, ip_hash, kind) values (u, ih, k);
  if random() < 0.01 then delete from public.rpg_actions where at < now() - interval '30 days'; end if;
end $$;

create or replace function public.rpg_text_ok(t text) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare w text; n text;
begin
  if t is null or t = '' then return true; end if;
  n := lower(t);
  for w in select jsonb_array_elements_text(coalesce(public.rpg_setting('blocked_words'), '[]'::jsonb)) loop
    if position(lower(w) in n) > 0 then return false; end if;
  end loop;
  if n ~ '(https?://|www\.)' then return false; end if;   -- keine Links (Spam)
  return true;
end $$;

create or replace function public.rpg_award(u uuid, k text, r text, amount int, m jsonb default null)
returns boolean language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if amount is null then return false; end if;
  insert into public.xp_events(user_id, kind, ref, xp, meta, created_at)
  values (u, k, r, amount, m, coalesce(nullif(current_setting('rpg.at', true), '')::timestamptz, now()))
  on conflict (user_id, kind, ref) do nothing;
  get diagnostics n = row_count;
  return n > 0;
end $$;

-- Prüft eine einzelne Bewertung (ein Eintrag in docs.data.shops)
create or replace function public.rpg_validate_rating(k text, v jsonb) returns void
language plpgsql stable security definer set search_path = public as $$
declare s text; x jsonb;
begin
  if k !~ '^[A-Za-z0-9_-]{1,80}(\|[dpbosx])?$' then raise exception 'rpg:invalid'; end if;
  if v is null or jsonb_typeof(v) <> 'object' then raise exception 'rpg:invalid'; end if;
  if pg_column_size(v) > 4000 then raise exception 'rpg:invalid'; end if;
  if coalesce(v->>'v','') <> '2' then raise exception 'rpg:invalid'; end if;
  foreach s in array array['f','b','s','p'] loop
    if jsonb_typeof(v->s) <> 'number' or (v->>s)::numeric not in (1,2,3,4,5,6,7,8,9,10) then raise exception 'rpg:invalid'; end if;
  end loop;
  if length(coalesce(v->>'text','')) > 280 then raise exception 'rpg:invalid'; end if;
  if not public.rpg_text_ok(v->>'text') then raise exception 'rpg:text'; end if;
  if v ? 'x' then
    if jsonb_typeof(v->'x') <> 'array' or jsonb_array_length(v->'x') > 3 then raise exception 'rpg:invalid'; end if;
    for x in select * from jsonb_array_elements(v->'x') loop
      if length(coalesce(x->>'n','')) > 30 or coalesce((x->>'v')::numeric,0) not in (1,2,3,4,5,6,7,8,9,10) then raise exception 'rpg:invalid'; end if;
      if not public.rpg_text_ok(x->>'n') then raise exception 'rpg:text'; end if;
    end loop;
  end if;
  if v ? 'ph' and coalesce(v->>'ph','') !~ '^[0-9a-f-]{36}/[A-Za-z0-9_-]{1,90}\.(jpg|webp)$' then raise exception 'rpg:invalid'; end if;
  if v ? 'veg' and (jsonb_typeof(v->'veg') <> 'array' or exists (select 1 from jsonb_array_elements_text(v->'veg') e where e not in ('vegetarisch','vegan','halal'))) then
    raise exception 'rpg:invalid';
  end if;
end $$;

-- ---------- 9. Kennzahlen für Erfolge und Quests ----------
create or replace function public.rpg_metric(u uuid, k text, p jsonb, t0 timestamptz default null, t1 timestamptz default null)
returns int language plpgsql stable security definer set search_path = public as $$
declare n int;
begin
  t0 := coalesce(t0, '-infinity'); t1 := coalesce(t1, 'infinity');
  if k = 'shops' then
    select count(distinct r.shop_id) into n from public.rating_log r join public.shops s on s.id = r.shop_id and s.status = 'active'
     where r.user_id = u and r.first_at >= t0 and r.first_at < t1
       and (p->>'cat' is null or r.cat = p->>'cat')
       and (p->>'ort' is null or lower(s.ort) = lower(p->>'ort'))
       and (p->>'kreis' is null or lower(s.kreis) = lower(p->>'kreis'))
       and (p->>'land' is null or s.land = p->>'land');
  elsif k = 'ratings' then
    select count(*) into n from public.rating_log r where r.user_id = u and r.first_at >= t0 and r.first_at < t1 and (p->>'cat' is null or r.cat = p->>'cat');
  elsif k = 'cities' then
    select count(distinct lower(s.ort)) into n from public.rating_log r join public.shops s on s.id = r.shop_id and s.status = 'active'
     where r.user_id = u and r.first_at >= t0 and r.first_at < t1 and s.ort <> '';
  elsif k = 'lands' then
    select count(distinct s.land) into n from public.rating_log r join public.shops s on s.id = r.shop_id and s.status = 'active'
     where r.user_id = u and r.first_at >= t0 and r.first_at < t1;
  elsif k = 'categories' then
    select count(distinct r.cat) into n from public.rating_log r where r.user_id = u and r.first_at >= t0 and r.first_at < t1;
  elsif k = 'first_rater' then
    select count(*) into n from public.xp_events e where e.user_id = u and e.kind = 'first_rater' and e.created_at >= t0 and e.created_at < t1;
  elsif k = 'added' then
    select count(*) into n from public.shops s where s.added_by = u and s.status = 'active' and coalesce(s.reviewed_at, s.created_at) >= t0 and coalesce(s.reviewed_at, s.created_at) < t1;
  elsif k = 'level' then
    select coalesce(max(level),0) into n from public.profiles where id = u;
  else
    n := 0;
  end if;
  return coalesce(n, 0);
end $$;

create or replace function public.rpg_quest_window(q public.quests, at timestamptz default now())
returns tstzrange language sql stable as $$
  select case q.period
    when 'week'  then tstzrange(date_trunc('week', at, 'Europe/Berlin'), date_trunc('week', at, 'Europe/Berlin') + interval '7 days')
    when 'month' then tstzrange(date_trunc('month', at, 'Europe/Berlin'), date_trunc('month', at, 'Europe/Berlin') + interval '1 month')
    else tstzrange(q.starts_at, coalesce(q.ends_at, 'infinity')) end
$$;

-- Prüft Erfolge, Quests und aktualisiert XP/Level im Profil
create or replace function public.rpg_eval(u uuid) returns void
language plpgsql security definer set search_path = public as $$
declare a record; q public.quests; w tstzrange; total int; lvl int; qref text;
begin
  if public.rpg_metric(u, 'shops', '{}'::jsonb) >= 10 then
    perform public.rpg_award(u, 'ten_shops', '10', public.rpg_xp_value('ten_shops'));
  end if;
  for q in select * from public.quests where published and starts_at <= now() and (ends_at is null or ends_at > now()) loop
    w := public.rpg_quest_window(q);
    qref := q.id::text || ':' || to_char(lower(w), 'YYYY-MM-DD');
    if public.rpg_metric(u, q.kind, q.params, lower(w), upper(w)) >= q.target then
      if public.rpg_award(u, 'quest', qref, q.xp, jsonb_build_object('title', q.title)) and q.badge_code is not null then
        insert into public.user_achievements(user_id, code) values (u, q.badge_code) on conflict do nothing;
      end if;
    end if;
  end loop;
  select coalesce(sum(xp),0) into total from public.xp_events where user_id = u;
  select coalesce(max(level),1) into lvl from public.rpg_levels where xp <= total;
  update public.profiles set xp = total, level = lvl where id = u;
  for a in select * from public.achievements where active and kind <> 'quest' loop
    if not exists (select 1 from public.user_achievements where user_id = u and code = a.code)
       and public.rpg_metric(u, a.kind, a.params) >= a.target then
      insert into public.user_achievements(user_id, code) values (u, a.code) on conflict do nothing;
      if a.xp > 0 then perform public.rpg_award(u, 'achievement', a.code, a.xp); end if;
    end if;
  end loop;
  select coalesce(sum(xp),0) into total from public.xp_events where user_id = u;
  select coalesce(max(level),1) into lvl from public.rpg_levels where xp <= total;
  update public.profiles set xp = total, level = lvl where id = u;
end $$;

-- Vergibt die XP für eine erstmalige Bewertung (Laden + Kategorie).
-- Die Höhe der Bewertung spielt dabei keine Rolle.
create or replace function public.rpg_award_rating(u uuid, s public.shops, c text, at timestamptz)
returns void language plpgsql security definer set search_path = public as $$
begin
  if s.id is null or s.status <> 'active' then return; end if;
  if not exists (select 1 from public.rating_log where shop_id = s.id and user_id <> u and first_at < at) then
    perform public.rpg_award(u, 'first_rater', s.id, public.rpg_xp_value('first_rater'), jsonb_build_object('shop', s.name));
  end if;
  perform public.rpg_award(u, 'rate', s.id || '|' || c, public.rpg_xp_value('rate'), jsonb_build_object('shop', s.name, 'cat', c));
  if s.ort <> '' then
    perform public.rpg_award(u, 'new_city', lower(s.ort), public.rpg_xp_value('new_city'), jsonb_build_object('ort', s.ort));
  end if;
  perform public.rpg_award(u, 'new_category', c, public.rpg_xp_value('new_category'), jsonb_build_object('cat', c));
end $$;

-- Verarbeitet eine neue oder geänderte Bewertung
create or replace function public.rpg_process_rating(u uuid, k text, v jsonb, at timestamptz, ih text)
returns void language plpgsql security definer set search_path = public as $$
declare sid text := split_part(k, '|', 1); c text := coalesce(nullif(split_part(k, '|', 2), ''), 'd');
  s public.shops; existed boolean; tot numeric;
begin
  select * into s from public.shops where id = sid;
  if s.status = 'merged' and s.merged_into is not null then select * into s from public.shops where id = s.merged_into; end if;
  existed := exists (select 1 from public.rating_log where user_id = u and rkey = k);
  tot := ((v->>'f')::numeric + (v->>'b')::numeric + (v->>'s')::numeric + (v->>'p')::numeric) / 4;
  if (v->>'v') is distinct from '2' then tot := tot * 2; end if;
  -- XP nur einmal pro Laden und Kategorie (eine neue Bewertung desselben Ladens ersetzt die alte)
  if not existed then perform public.rpg_award_rating(u, s, c, at); end if;
  if s.id is not null and s.status = 'active' and coalesce(v->>'ph','') <> '' then
    perform public.rpg_award(u, 'photo', s.id || '|' || c, public.rpg_xp_value('photo'), jsonb_build_object('shop', s.name));
  end if;
  insert into public.rating_log(user_id, rkey, shop_id, cat, scores, total, has_text, has_photo, first_at, updated_at, ip_hash)
  values (u, k, coalesce(s.id, sid), c, jsonb_build_object('f', v->'f', 'b', v->'b', 's', v->'s', 'p', v->'p'), tot,
          coalesce(v->>'text','') <> '', coalesce(v->>'ph','') <> '', at, at, ih)
  on conflict (user_id, rkey) do update set scores = excluded.scores, total = excluded.total, has_text = excluded.has_text,
     has_photo = excluded.has_photo, updated_at = excluded.updated_at, edits = rating_log.edits + 1, ip_hash = coalesce(excluded.ip_hash, rating_log.ip_hash);
end $$;

-- ---------- 10. Trigger auf die bestehende Bewertungstabelle ----------
create or replace function public.rpg_on_docs() returns trigger
language plpgsql security definer set search_path = public as $$
declare ns jsonb; os jsonb; k text; v jsonb; changed int := 0; ih text;
begin
  if coalesce(current_setting('rpg.bypass', true), '') = 'on' then return new; end if;
  if new.collection <> 'ratings' then return new; end if;
  if exists (select 1 from public.rpg_bans where user_id = new.id) then raise exception 'rpg:banned'; end if;
  ns := coalesce(new.data->'shops', '{}'::jsonb);
  os := case when tg_op = 'UPDATE' then coalesce(old.data->'shops', '{}'::jsonb) else '{}'::jsonb end;
  if jsonb_typeof(ns) <> 'object' then raise exception 'rpg:invalid'; end if;
  if (select count(*) from jsonb_object_keys(ns)) > 3000 then raise exception 'rpg:invalid'; end if;
  ih := public.rpg_ip_hash();
  for k, v in select * from jsonb_each(ns) loop
    if os->k is not distinct from v then continue; end if;      -- unverändert
    perform public.rpg_validate_rating(k, v);
    perform public.rpg_check_rate(new.id, 'rating', public.rpg_limit('ratings_per_hour'), public.rpg_limit('ratings_per_day'), public.rpg_limit('ip_ratings_per_day'));
    perform public.rpg_process_rating(new.id, k, v, now(), ih);
    changed := changed + 1;
  end loop;
  -- gelöschte Bewertungen aus dem Protokoll nehmen (XP bleiben, es gibt sie aber kein zweites Mal)
  delete from public.rating_log where user_id = new.id and not (ns ? rkey);
  if changed > 0 then perform public.rpg_eval(new.id); end if;
  return new;
end $$;
drop trigger if exists rpg_docs_trigger on public.docs;
create trigger rpg_docs_trigger after insert or update on public.docs
  for each row execute function public.rpg_on_docs();

-- ---------- 11. Funktionen für die Webseite ----------
-- Alles, was die Karte beim Laden braucht, in einem Aufruf
create or replace function public.rpg_config() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'xp', public.rpg_setting('xp'),
    'gastro', public.rpg_setting('gastro'),
    'lands', public.rpg_setting('lands'),
    'levels', (select jsonb_agg(jsonb_build_array(level, xp, title) order by level) from public.rpg_levels),
    'achievements', (select jsonb_agg(jsonb_build_object('code',code,'name',name,'description',description,'icon',icon,'kind',kind,'params',params,'target',target) order by sort, code) from public.achievements where active),
    'shops', (select jsonb_agg(jsonb_build_object('id',id,'name',name,'ort',ort,'kreis',kreis,'land',land,'addr',addr,'plz',plz,'lat',lat,'lon',lon,'cats',cats,'status',status,'merged_into',merged_into,'source',source,'info',info,'mission',mission))
              from public.shops where (status in ('active','merged') or (status = 'pending' and added_by = auth.uid()))
                and (status = 'merged' or source <> 'osm' or info <> '{}'::jsonb or mission is not null or land <> 'SH')),
    'is_admin', public.is_admin()
  )
$$;

create or replace function public.rpg_level_info(total int) returns jsonb
language sql stable security definer set search_path = public as $$
  with cur as (select * from public.rpg_levels where xp <= total order by level desc limit 1),
       nxt as (select * from public.rpg_levels where xp > total order by level asc limit 1)
  select jsonb_build_object('level', coalesce((select level from cur),1), 'title', (select title from cur),
    'cur_xp', coalesce((select xp from cur),0), 'next_level', (select level from nxt), 'next_xp', (select xp from nxt), 'next_title', (select title from nxt))
$$;

create or replace function public.rpg_user_stats(u uuid) returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'shops', public.rpg_metric(u,'shops','{}'),
    'cities', public.rpg_metric(u,'cities','{}'),
    'lands', public.rpg_metric(u,'lands','{}'),
    'categories', public.rpg_metric(u,'categories','{}'),
    'ratings', public.rpg_metric(u,'ratings','{}'),
    'first_rater', public.rpg_metric(u,'first_rater','{}'),
    'added', public.rpg_metric(u,'added','{}'),
    'achievements', (select count(*) from public.user_achievements where user_id = u),
    'by_cat', (select coalesce(jsonb_object_agg(cat, n), '{}'::jsonb) from (select cat, count(distinct shop_id) n from public.rating_log where user_id = u group by cat) x),
    'favorites', (select coalesce(jsonb_agg(jsonb_build_object('shop', shop_id, 'cat', cat, 'total', total) order by total desc, updated_at desc), '[]'::jsonb)
                    from (select * from public.rating_log where user_id = u order by total desc, updated_at desc limit 5) f)
  )
$$;

create or replace function public.rpg_me() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare u uuid := auth.uid(); p public.profiles; total int;
begin
  if u is null then return null; end if;
  select * into p from public.profiles where id = u;
  select coalesce(sum(xp),0) into total from public.xp_events where user_id = u;
  return jsonb_build_object(
    'uid', u,
    'registered', public.rpg_is_registered(),
    'banned', exists (select 1 from public.rpg_bans where user_id = u),
    'profile', case when p.id is null then null else to_jsonb(p) end,
    'xp', total,
    'level', public.rpg_level_info(total),
    'stats', public.rpg_user_stats(u),
    'achievements', (select coalesce(jsonb_agg(jsonb_build_object('code', code, 'at', unlocked_at) order by unlocked_at), '[]'::jsonb) from public.user_achievements where user_id = u),
    'events', (select coalesce(jsonb_agg(jsonb_build_object('id', id, 'kind', kind, 'ref', ref, 'xp', xp, 'meta', meta, 'at', created_at) order by id desc), '[]'::jsonb)
                 from (select * from public.xp_events where user_id = u order by id desc limit 30) e),
    'shops', (select coalesce(jsonb_agg(distinct shop_id), '[]'::jsonb) from public.rating_log where user_id = u),
    'is_admin', public.is_admin()
  );
end $$;

create or replace function public.rpg_my_quests() returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare u uuid := auth.uid(); res jsonb := '[]'::jsonb; q public.quests; w tstzrange; qref text;
begin
  for q in select * from public.quests where published and starts_at <= now() and (ends_at is null or ends_at > now()) order by xp loop
    w := public.rpg_quest_window(q);
    qref := q.id::text || ':' || to_char(lower(w), 'YYYY-MM-DD');
    res := res || jsonb_build_object('id', q.id, 'title', q.title, 'description', q.description, 'target', q.target, 'xp', q.xp,
      'badge', q.badge_code, 'period', q.period, 'ends', upper(w),
      'progress', case when u is null then 0 else least(q.target, public.rpg_metric(u, q.kind, q.params, lower(w), upper(w))) end,
      'done', u is not null and exists (select 1 from public.xp_events e where e.user_id = u and e.kind = 'quest' and e.ref = qref));
  end loop;
  return res;
end $$;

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

create or replace function public.rpg_public_profile(p_username text) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare p public.profiles;
begin
  select * into p from public.profiles where lower(username) = lower(p_username);
  if p.id is null or exists (select 1 from public.rpg_bans where user_id = p.id) then return null; end if;
  return jsonb_build_object(
    'username', p.username, 'avatar', p.avatar, 'xp', p.xp, 'level', public.rpg_level_info(p.xp), 'since', p.created_at,
    'stats', public.rpg_user_stats(p.id) - 'favorites',
    'achievements', (select coalesce(jsonb_agg(jsonb_build_object('code', code, 'at', unlocked_at) order by unlocked_at), '[]'::jsonb) from public.user_achievements where user_id = p.id),
    'history', case when p.show_history then (select coalesce(jsonb_agg(jsonb_build_object('shop', shop_id, 'cat', cat, 'total', total, 'at', first_at) order by first_at desc), '[]'::jsonb)
                                                 from (select * from public.rating_log where user_id = p.id order by first_at desc limit 100) h) else null end
  );
end $$;

create or replace function public.rpg_leaderboard(p_kind text) returns jsonb
language sql stable security definer set search_path = public as $$
  with base as (
    select p.id, p.username, p.avatar, p.level, p.xp from public.profiles p
    where not exists (select 1 from public.rpg_bans b where b.user_id = p.id)
  ), val as (
    select b.*, case p_kind
      when 'level' then b.xp
      when 'shops' then public.rpg_metric(b.id, 'shops', '{}')
      when 'cities' then public.rpg_metric(b.id, 'cities', '{}')
      when 'achievements' then (select count(*)::int from public.user_achievements a where a.user_id = b.id)
      when 'month' then (select coalesce(sum(e.xp),0)::int from public.xp_events e where e.user_id = b.id and e.created_at >= date_trunc('month', now()))
      else 0 end as value
    from base b
  )
  select coalesce(jsonb_agg(jsonb_build_object('username', username, 'avatar', avatar, 'level', level, 'value', value) order by value desc, level desc, username), '[]'::jsonb)
  from (select * from val where value > 0 order by value desc, level desc limit 50) t
$$;

create or replace function public.rpg_suggest_shop(p jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid(); nid text; dup record; la double precision; lo double precision; c text;
begin
  if u is null then raise exception 'rpg:not_signed_in'; end if;
  if exists (select 1 from public.rpg_bans where user_id = u) then raise exception 'rpg:banned'; end if;
  if length(trim(coalesce(p->>'name',''))) < 2 or length(p->>'name') > 80 or length(trim(coalesce(p->>'ort',''))) < 2 or length(p->>'ort') > 60 then raise exception 'rpg:invalid'; end if;
  if not public.rpg_text_ok(p->>'name') then raise exception 'rpg:text'; end if;
  c := coalesce(p->>'cats','d'); if c !~ '^[dpbosx]{1,6}$' then c := 'd'; end if;
  la := nullif(p->>'lat','')::double precision; lo := nullif(p->>'lon','')::double precision;
  if la is null or lo is null or la not between 47 and 56 or lo not between 5 and 16 then raise exception 'rpg:invalid'; end if;
  -- Dublettenprüfung: gleicher Name im Umkreis von 300 m
  select id, name, status into dup from public.shops
   where status in ('active','pending') and lat between la - 0.003 and la + 0.003 and lon between lo - 0.005 and lo + 0.005
     and (lower(name) = lower(trim(p->>'name')) or similarity_simple(lower(name), lower(trim(p->>'name'))))
   limit 1;
  if dup.id is not null then return jsonb_build_object('duplicate', dup.id, 'name', dup.name, 'status', dup.status); end if;
  perform public.rpg_check_rate(u, 'suggest', null, public.rpg_limit('suggestions_per_day'), public.rpg_limit('suggestions_per_day') * 3);
  nid := 'fan_' || replace(gen_random_uuid()::text, '-', '');
  insert into public.shops(id, name, ort, kreis, land, addr, plz, lat, lon, cats, status, source, added_by)
  values (nid, trim(p->>'name'), trim(p->>'ort'), coalesce(p->>'kreis',''), coalesce(nullif(p->>'land',''),'SH'), left(coalesce(p->>'addr',''),80),
          left(regexp_replace(coalesce(p->>'plz',''), '\D', '', 'g'),5), la, lo, c, 'pending', 'fan', u);
  return jsonb_build_object('id', nid, 'status', 'pending');
end $$;

-- sehr einfache Ähnlichkeit: ein Name enthält den anderen
create or replace function public.similarity_simple(a text, b text) returns boolean
language sql immutable as $$
  select length(a) >= 4 and length(b) >= 4 and (position(a in b) > 0 or position(b in a) > 0)
$$;

create or replace function public.rpg_report(p_type text, p_target text, p_reason text, p_note text default null)
returns boolean language plpgsql security definer set search_path = public as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'rpg:not_signed_in'; end if;
  perform public.rpg_check_rate(u, 'report', null, public.rpg_limit('reports_per_day'), public.rpg_limit('reports_per_day') * 3);
  if exists (select 1 from public.reports where reporter = u and target_type = p_type and target_id = p_target and status = 'open') then return true; end if;
  insert into public.reports(reporter, target_type, target_id, reason, note) values (u, p_type, p_target, p_reason, left(p_note, 500));
  return true;
end $$;

grant execute on function public.rpg_username_free(text), public.rpg_config(), public.rpg_me(), public.rpg_my_quests(), public.rpg_public_profile(text),
  public.rpg_leaderboard(text), public.rpg_level_info(int), public.is_admin() to anon, authenticated;
grant execute on function public.rpg_save_profile(text,text,boolean), public.rpg_suggest_shop(jsonb),
  public.rpg_report(text,text,text,text) to authenticated;
-- interne Funktionen nicht direkt aufrufbar
revoke execute on function public.rpg_award_rating(uuid,public.shops,text,timestamptz), public.rpg_award(uuid,text,text,int,jsonb), public.rpg_eval(uuid), public.rpg_process_rating(uuid,text,jsonb,timestamptz,text),
  public.rpg_check_rate(uuid,text,int,int,int), public.rpg_metric(uuid,text,jsonb,timestamptz,timestamptz), public.rpg_user_stats(uuid),
  public.rpg_uid_registered(uuid), public.rpg_setting(text), public.rpg_xp_value(text), public.rpg_limit(text), public.rpg_ip_hash(),
  public.rpg_validate_rating(text,jsonb), public.rpg_text_ok(text), public.rpg_username_valid(text), public.rpg_on_docs()
  from public, anon, authenticated;

-- ---------- 12. Admin-Funktionen ----------
create or replace function public.admin_stats(p_days int default 30) returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare d0 date := current_date - (greatest(7, least(p_days, 365)) - 1);
begin
  perform public.rpg_require_admin();
  return jsonb_build_object(
    'totals', jsonb_build_object(
      'users', (select count(*) from public.profiles),
      'visitors', (select count(*) from auth.users),
      'ratings', (select count(*) from public.rating_log),
      'shops', (select count(*) from public.shops where status = 'active'),
      'pending_shops', (select count(*) from public.shops where status = 'pending'),
      'quests_done', (select count(*) from public.xp_events where kind = 'quest'),
      'open_reports', (select count(*) from public.reports where status = 'open'),
      'xp', (select coalesce(sum(xp),0) from public.xp_events)),
    'days', (select jsonb_agg(jsonb_build_object('d', d,
        'users', (select count(*) from public.profiles where created_at::date = d),
        'ratings', (select count(*) from public.rating_log where first_at::date = d),
        'shops', (select count(*) from public.shops where source = 'fan' and status = 'active' and coalesce(reviewed_at, created_at)::date = d),
        'quests', (select count(*) from public.xp_events where kind = 'quest' and created_at::date = d)) order by d)
      from generate_series(d0, current_date, interval '1 day') g(d))
  );
end $$;

create or replace function public.admin_set_setting(p_key text, p_value jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  if p_key not in ('xp','gastro','limits','lands','blocked_words') then raise exception 'rpg:invalid'; end if;
  insert into public.rpg_settings(key, value, updated_at) values (p_key, p_value, now())
  on conflict (key) do update set value = excluded.value, updated_at = now();
end $$;

create or replace function public.admin_set_levels(p_levels jsonb) returns void
language plpgsql security definer set search_path = public as $$
declare e jsonb; prev int := -1;
begin
  perform public.rpg_require_admin();
  for e in select * from jsonb_array_elements(p_levels) order by (value->>0)::int loop
    if (e->>1)::int <= prev then raise exception 'rpg:levels_not_rising'; end if;
    prev := (e->>1)::int;
  end loop;
  delete from public.rpg_levels;
  insert into public.rpg_levels(level, xp, title) select (value->>0)::int, (value->>1)::int, value->>2 from jsonb_array_elements(p_levels);
  update public.profiles p set level = coalesce((select max(level) from public.rpg_levels l where l.xp <= p.xp), 1);
end $$;

create or replace function public.admin_save_achievement(p jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  insert into public.achievements(code, name, description, icon, kind, params, target, xp, sort, active)
  values (p->>'code', p->>'name', coalesce(p->>'description',''), coalesce(p->>'icon','shield'), p->>'kind', coalesce(p->'params','{}'),
          coalesce((p->>'target')::int,1), coalesce((p->>'xp')::int,0), coalesce((p->>'sort')::int,100), coalesce((p->>'active')::boolean,true))
  on conflict (code) do update set name = excluded.name, description = excluded.description, icon = excluded.icon, kind = excluded.kind,
    params = excluded.params, target = excluded.target, xp = excluded.xp, sort = excluded.sort, active = excluded.active;
end $$;

create or replace function public.admin_delete_achievement(p_code text) returns void
language plpgsql security definer set search_path = public as $$
begin perform public.rpg_require_admin(); delete from public.achievements where code = p_code; end $$;

create or replace function public.admin_save_quest(p jsonb) returns uuid
language plpgsql security definer set search_path = public as $$
declare qid uuid := coalesce(nullif(p->>'id','')::uuid, gen_random_uuid());
begin
  perform public.rpg_require_admin();
  insert into public.quests(id, title, description, kind, params, target, xp, badge_code, period, starts_at, ends_at, published)
  values (qid, p->>'title', coalesce(p->>'description',''), p->>'kind', coalesce(p->'params','{}'), coalesce((p->>'target')::int,1),
          coalesce((p->>'xp')::int,0), nullif(p->>'badge_code',''), coalesce(nullif(p->>'period',''),'none'),
          coalesce(nullif(p->>'starts_at','')::timestamptz, now()), nullif(p->>'ends_at','')::timestamptz, coalesce((p->>'published')::boolean,false))
  on conflict (id) do update set title = excluded.title, description = excluded.description, kind = excluded.kind, params = excluded.params,
    target = excluded.target, xp = excluded.xp, badge_code = excluded.badge_code, period = excluded.period, starts_at = excluded.starts_at,
    ends_at = excluded.ends_at, published = excluded.published;
  return qid;
end $$;

create or replace function public.admin_delete_quest(p_id uuid) returns void
language plpgsql security definer set search_path = public as $$
begin perform public.rpg_require_admin(); delete from public.quests where id = p_id; end $$;

create or replace function public.admin_reports(p_status text default 'open') returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  return (select coalesce(jsonb_agg(jsonb_build_object('id', r.id, 'type', r.target_type, 'target', r.target_id, 'reason', r.reason, 'note', r.note,
      'status', r.status, 'at', r.created_at, 'reporter', (select username from public.profiles where id = r.reporter)) order by r.created_at desc), '[]'::jsonb)
    from public.reports r where r.status = p_status);
end $$;

create or replace function public.admin_resolve_report(p_id bigint, p_status text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  update public.reports set status = p_status, resolved_at = now() where id = p_id;
end $$;

-- Entfernt eine Bewertung (inkl. Foto) aus den Daten eines Nutzers
create or replace function public.admin_remove_rating(p_user uuid, p_key text, p_only_photo boolean default false) returns void
language plpgsql security definer set search_path = public as $$
declare d jsonb;
begin
  perform public.rpg_require_admin();
  select data into d from public.docs where collection = 'ratings' and id = p_user;
  if d is null or not (d->'shops' ? p_key) then return; end if;
  insert into rpg_backup.removed_ratings(user_id, rkey, value) values (p_user, p_key, d->'shops'->p_key);
  perform set_config('rpg.bypass', 'on', true);
  if p_only_photo then
    update public.docs set data = jsonb_set(data, array['shops', p_key], (data->'shops'->p_key) - 'ph'), updated_at = now()
     where collection = 'ratings' and id = p_user;
    update public.rating_log set has_photo = false where user_id = p_user and rkey = p_key;
    delete from public.xp_events where user_id = p_user and kind = 'photo' and ref = split_part(p_key,'|',1) || '|' || coalesce(nullif(split_part(p_key,'|',2),''),'d');
  else
    update public.docs set data = jsonb_set(data, array['shops'], (data->'shops') - p_key), updated_at = now()
     where collection = 'ratings' and id = p_user;
    delete from public.rating_log where user_id = p_user and rkey = p_key;
    delete from public.xp_events where user_id = p_user and kind in ('rate','photo') and ref = split_part(p_key,'|',1) || '|' || coalesce(nullif(split_part(p_key,'|',2),''),'d');
  end if;
  perform set_config('rpg.bypass', 'off', true);
  perform public.rpg_eval(p_user);
end $$;
create table if not exists rpg_backup.removed_ratings(user_id uuid, rkey text, value jsonb, removed_at timestamptz not null default now());

create or replace function public.admin_users(p_q text default '') returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  return (select coalesce(jsonb_agg(x order by (x->>'xp')::int desc), '[]'::jsonb) from (
    select jsonb_build_object('id', p.id, 'username', p.username, 'avatar', p.avatar, 'xp', p.xp, 'level', p.level, 'since', p.created_at,
      'email', u.email, 'ratings', (select count(*) from public.rating_log r where r.user_id = p.id),
      'banned', exists (select 1 from public.rpg_bans b where b.user_id = p.id),
      'admin', exists (select 1 from public.rpg_admins a where a.user_id = p.id)) x
    from public.profiles p left join auth.users u on u.id = p.id
    where p_q = '' or p.username ilike '%' || p_q || '%' or u.email ilike '%' || p_q || '%'
    order by p.xp desc limit 200) t);
end $$;

create or replace function public.admin_ban(p_user uuid, p_ban boolean, p_reason text default null) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  if p_ban then insert into public.rpg_bans(user_id, reason) values (p_user, p_reason) on conflict (user_id) do update set reason = excluded.reason;
  else delete from public.rpg_bans where user_id = p_user; end if;
end $$;

create or replace function public.admin_adjust_xp(p_user uuid, p_xp int, p_note text) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  perform public.rpg_award(p_user, 'admin', gen_random_uuid()::text, p_xp, jsonb_build_object('note', p_note));
  perform public.rpg_eval(p_user);
end $$;

create or replace function public.admin_user_ratings(p_user uuid) returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  return jsonb_build_object(
    'ratings', (select coalesce(jsonb_agg(to_jsonb(r) order by r.updated_at desc), '[]'::jsonb) from public.rating_log r where r.user_id = p_user),
    'doc', (select data from public.docs where collection = 'ratings' and id = p_user),
    'events', (select coalesce(jsonb_agg(to_jsonb(e) order by e.id desc), '[]'::jsonb) from public.xp_events e where e.user_id = p_user));
end $$;

-- Auffällige Muster: viele Bewertungen in kurzer Zeit, nur Extremnoten,
-- Häufung neuer Konten an einem Laden, mehrere Konten mit gleichem IP-Hash am selben Laden
create or replace function public.admin_suspicious() returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  return jsonb_build_object(
    'bursts', (select coalesce(jsonb_agg(t), '[]'::jsonb) from (
       select r.user_id, (select username from public.profiles where id = r.user_id) username, count(*) n, min(r.first_at) von, max(r.first_at) bis
       from public.rating_log r where r.first_at > now() - interval '7 days'
       group by r.user_id, date_trunc('hour', r.first_at) having count(*) >= 8 order by n desc limit 50) t),
    'extreme', (select coalesce(jsonb_agg(t), '[]'::jsonb) from (
       select r.user_id, (select username from public.profiles where id = r.user_id) username, count(*) n,
              round(avg(r.total),1) schnitt, bool_and(r.total <= 1.5) nur_tiefst, bool_and(r.total >= 9.75) nur_hoechst
       from public.rating_log r group by r.user_id
       having count(*) >= 5 and (bool_and(r.total <= 1.5) or bool_and(r.total >= 9.75)) limit 50) t),
    'shop_waves', (select coalesce(jsonb_agg(t), '[]'::jsonb) from (
       select r.shop_id, (select name from public.shops where id = r.shop_id) name, count(*) n, round(avg(r.total),1) schnitt
       from public.rating_log r join auth.users u on u.id = r.user_id
       where r.first_at > now() - interval '3 days' and r.first_at - u.created_at < interval '1 day'
       group by r.shop_id having count(*) >= 4 order by n desc limit 50) t),
    'same_ip', (select coalesce(jsonb_agg(t), '[]'::jsonb) from (
       select r.shop_id, (select name from public.shops where id = r.shop_id) name, r.ip_hash, count(distinct r.user_id) konten, round(avg(r.total),1) schnitt
       from public.rating_log r where r.ip_hash is not null and r.updated_at > now() - interval '30 days'
       group by r.shop_id, r.ip_hash having count(distinct r.user_id) >= 2 order by konten desc limit 50) t),
    'recent', (select coalesce(jsonb_agg(t), '[]'::jsonb) from (
       select r.user_id, (select username from public.profiles where id = r.user_id) username, r.rkey, r.shop_id,
              (select name from public.shops where id = r.shop_id) name, r.total, r.first_at, r.updated_at, r.edits,
              (select d.data->'shops'->r.rkey->>'text' from public.docs d where d.collection = 'ratings' and d.id = r.user_id) text,
              (select d.data->'shops'->r.rkey->>'ph' from public.docs d where d.collection = 'ratings' and d.id = r.user_id) photo
       from public.rating_log r order by r.updated_at desc limit 100) t)
  );
end $$;

create or replace function public.admin_shops(p_status text default 'pending', p_q text default '') returns jsonb
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  return (select coalesce(jsonb_agg(to_jsonb(s) || jsonb_build_object('added_by_name', (select username from public.profiles where id = s.added_by),
            'ratings', (select count(*) from public.rating_log r where r.shop_id = s.id)) order by s.created_at desc), '[]'::jsonb)
    from (select * from public.shops where (p_status = '' or status = p_status)
            and (p_q = '' or name ilike '%' || p_q || '%' or ort ilike '%' || p_q || '%' or id = p_q)
          order by created_at desc limit 300) s);
end $$;

create or replace function public.admin_review_shop(p_id text, p_approve boolean) returns void
language plpgsql security definer set search_path = public as $$
declare s public.shops; r record; u uuid;
begin
  perform public.rpg_require_admin();
  select * into s from public.shops where id = p_id;
  if s.id is null then raise exception 'rpg:not_found'; end if;
  update public.shops set status = case when p_approve then 'active' else 'rejected' end, reviewed_at = now() where id = p_id;
  if p_approve then
    select * into s from public.shops where id = p_id;
    if s.added_by is not null then
      perform public.rpg_award(s.added_by, 'add_shop', p_id, public.rpg_xp_value('add_shop'), jsonb_build_object('shop', s.name));
    end if;
    -- Bewertungen, die schon vor der Freischaltung abgegeben wurden, bekommen jetzt ihre XP
    for r in select * from public.rating_log where shop_id = p_id order by first_at loop
      perform set_config('rpg.at', r.first_at::text, true);
      perform public.rpg_award_rating(r.user_id, s, r.cat, r.first_at);
    end loop;
    perform set_config('rpg.at', '', true);
    for u in select distinct user_id from public.rating_log where shop_id = p_id union select s.added_by where s.added_by is not null loop
      perform public.rpg_eval(u);
    end loop;
  end if;
end $$;

create or replace function public.admin_save_shop(p jsonb) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  insert into public.shops(id, name, ort, kreis, land, addr, plz, lat, lon, cats, status, source, info, mission)
  values (p->>'id', p->>'name', coalesce(p->>'ort',''), coalesce(p->>'kreis',''), coalesce(nullif(p->>'land',''),'SH'), coalesce(p->>'addr',''),
          coalesce(p->>'plz',''), (p->>'lat')::double precision, (p->>'lon')::double precision, coalesce(nullif(p->>'cats',''),'d'),
          coalesce(nullif(p->>'status',''),'active'), coalesce(nullif(p->>'source',''),'admin'), coalesce(p->'info','{}'), nullif(p->'mission','null'::jsonb))
  on conflict (id) do update set name = excluded.name, ort = excluded.ort, kreis = excluded.kreis, land = excluded.land, addr = excluded.addr,
    plz = excluded.plz, lat = excluded.lat, lon = excluded.lon, cats = excluded.cats, status = excluded.status, info = excluded.info,
    mission = excluded.mission,
    -- geänderte Basis-Läden müssen an die Karte übertragen werden
    source = case when shops.source = 'osm' then 'osm-edit' else shops.source end;
end $$;

-- Zwei Einträge zusammenführen: alle Bewertungen wandern zum Ziel-Laden
create or replace function public.admin_merge_shops(p_from text, p_into text) returns int
language plpgsql security definer set search_path = public as $$
declare d record; ns jsonb; k text; nk text; moved int := 0;
begin
  perform public.rpg_require_admin();
  if p_from = p_into or not exists (select 1 from public.shops where id = p_into and status = 'active') then raise exception 'rpg:invalid'; end if;
  perform set_config('rpg.bypass', 'on', true);
  for d in select * from public.docs where collection = 'ratings' and exists (select 1 from jsonb_object_keys(data->'shops') kk where split_part(kk,'|',1) = p_from) loop
    ns := d.data->'shops';
    for k in select kk from jsonb_object_keys(d.data->'shops') kk where split_part(kk,'|',1) = p_from loop
      nk := p_into || case when position('|' in k) > 0 then '|' || split_part(k,'|',2) else '' end;
      if not (ns ? nk) or coalesce((ns->k->>'at')::bigint,0) > coalesce((ns->nk->>'at')::bigint,0) then ns := jsonb_set(ns, array[nk], ns->k); end if;
      ns := ns - k; moved := moved + 1;
      update public.rating_log set rkey = nk, shop_id = p_into where user_id = d.id and rkey = k
        and not exists (select 1 from public.rating_log x where x.user_id = d.id and x.rkey = nk);
      delete from public.rating_log where user_id = d.id and rkey = k;
    end loop;
    update public.docs set data = jsonb_set(data, '{shops}', ns), updated_at = now() where collection = d.collection and id = d.id;
  end loop;
  perform set_config('rpg.bypass', 'off', true);
  update public.shops set status = 'merged', merged_into = p_into, reviewed_at = now() where id = p_from;
  return moved;
end $$;

create or replace function public.admin_set_admin(p_user uuid, p_admin boolean) returns void
language plpgsql security definer set search_path = public as $$
begin
  perform public.rpg_require_admin();
  if p_admin then insert into public.rpg_admins(user_id) values (p_user) on conflict do nothing;
  elsif p_user <> auth.uid() then delete from public.rpg_admins where user_id = p_user; end if;
end $$;

grant execute on function public.admin_stats(int), public.admin_set_setting(text,jsonb), public.admin_set_levels(jsonb),
  public.admin_save_achievement(jsonb), public.admin_delete_achievement(text), public.admin_save_quest(jsonb), public.admin_delete_quest(uuid),
  public.admin_reports(text), public.admin_resolve_report(bigint,text), public.admin_remove_rating(uuid,text,boolean),
  public.admin_users(text), public.admin_ban(uuid,boolean,text), public.admin_adjust_xp(uuid,int,text), public.admin_user_ratings(uuid),
  public.admin_suspicious(), public.admin_shops(text,text), public.admin_review_shop(text,boolean), public.admin_save_shop(jsonb),
  public.admin_merge_shops(text,text), public.admin_set_admin(uuid,boolean) to authenticated;

-- ---------- 13. Fotos (Supabase Storage) ----------
do $$ begin
  if exists (select 1 from information_schema.schemata where schema_name = 'storage') then
    insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
    values ('photos', 'photos', true, 1500000, array['image/jpeg','image/webp'])
    on conflict (id) do nothing;
    execute 'drop policy if exists "rpg fotos hochladen" on storage.objects';
    execute $p$create policy "rpg fotos hochladen" on storage.objects for insert to authenticated
      with check (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text
                  and not exists (select 1 from public.rpg_bans where user_id = auth.uid()))$p$;
    execute 'drop policy if exists "rpg fotos ersetzen" on storage.objects';
    execute $p$create policy "rpg fotos ersetzen" on storage.objects for update to authenticated
      using (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text)$p$;
    execute 'drop policy if exists "rpg fotos admin" on storage.objects';
    execute $p$create policy "rpg fotos admin" on storage.objects for delete to authenticated
      using (bucket_id = 'photos' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()))$p$;
  end if;
end $$;

-- Webseite sofort über die neuen Funktionen informieren
notify pgrst, 'reload schema';
