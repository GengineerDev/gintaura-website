-- GINTAURA portal, phase 1: people, products, batches, sticker codes and stock.
--
-- Everyone reads through row-level security. Nobody writes to a table directly:
-- every change goes through a function below, which checks the person's role and
-- records who did it.

create schema if not exists app;
revoke all on schema app from public;
grant usage on schema app to authenticated;

create type public.person_role as enum ('administrator', 'management', 'plantation');

-- printed: a code exists but the package is not in stock yet.
-- released: left the farm. Orders and deliveries arrive in phase 2.
create type public.package_state as enum
  ('printed', 'available', 'on_hold', 'damaged', 'missing', 'released', 'void');

-- Tables --------------------------------------------------------------------

create table public.people (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users (id) on delete set null,
  email text not null unique check (email = lower(email) and email like '%_@_%'),
  full_name text not null check (length(full_name) between 1 and 100),
  role public.person_role not null,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null unique check (length(name) between 1 and 100),
  batch_prefix text not null unique check (batch_prefix ~ '^[A-Z]{2}$')
);

create table public.package_sizes (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id),
  label text not null check (length(label) between 1 and 60),
  low_stock_limit integer check (low_stock_limit >= 0),
  unique (product_id, label),
  unique (id, product_id)
);

create table public.batches (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  product_id uuid not null references public.products (id),
  made_on date not null,
  run integer not null check (run between 1 and 99),
  expires_on date check (expires_on > made_on),
  created_at timestamptz not null default now(),
  unique (product_id, made_on, run),
  unique (id, product_id)
);

create table public.sticker_sheets (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null,
  size_id uuid not null,
  product_id uuid not null,
  quantity integer not null check (quantity between 1 and 500),
  created_at timestamptz not null default now(),
  -- A size can only be used for its own product.
  foreign key (batch_id, product_id) references public.batches (id, product_id),
  foreign key (size_id, product_id) references public.package_sizes (id, product_id)
);

create table public.packages (
  id bigint generated always as identity primary key,
  code text not null unique check (code ~ '^GTA-[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}$'),
  sheet_id uuid not null references public.sticker_sheets (id),
  state public.package_state not null default 'printed'
);
create index on public.packages (sheet_id, state);

-- The permanent list of stock movements. packages.state is always the last one.
create table public.movements (
  id bigint generated always as identity primary key,
  package_id bigint not null references public.packages (id),
  from_state public.package_state not null,
  to_state public.package_state not null check (to_state <> from_state),
  note text check (length(note) <= 300),
  person_id uuid not null references public.people (id),
  made_at timestamptz not null default now()
);
create index on public.movements (package_id, id);

create table public.audit_log (
  id bigint generated always as identity primary key,
  table_name text not null,
  action text not null,
  old_values jsonb,
  new_values jsonb,
  person_id uuid references public.people (id),
  made_at timestamptz not null default now()
);

-- Who is signed in ------------------------------------------------------------

-- Administrators count as signed in only after the second step (an
-- authenticator code), so a stolen password alone is not enough.
create function app.me() returns public.people
language sql stable security definer set search_path = '' as $$
  select p from public.people p
  where p.user_id = auth.uid() and p.active
    and (p.role <> 'administrator' or auth.jwt() ->> 'aal' = 'aal2')
$$;

create function app.my_role() returns public.person_role
language sql stable security definer set search_path = '' as $$
  select (app.me()).role
$$;

create function app.require(variadic allowed public.person_role[]) returns uuid
language plpgsql stable security definer set search_path = '' as $$
declare person public.people := app.me();
begin
  if person.id is null or not person.role = any (allowed) then
    raise exception 'You do not have permission to do this.' using errcode = '42501';
  end if;
  return person.id;
end $$;

-- Called right after signing in, including before the second step.
create function public.my_access()
returns table (full_name text, email text, role public.person_role, needs_second_step boolean)
language sql stable security definer set search_path = '' as $$
  select p.full_name, p.email, p.role,
    p.role = 'administrator' and coalesce(auth.jwt() ->> 'aal', '') <> 'aal2'
  from public.people p where p.user_id = auth.uid() and p.active
$$;

-- A login works only when its confirmed email is already on the people list.
create function app.link_login() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if new.email_confirmed_at is not null then
    update public.people set user_id = new.id
    where email = lower(new.email) and user_id is null;
  end if;
  return new;
end $$;
create trigger link_portal_login after insert or update of email, email_confirmed_at on auth.users
  for each row execute function app.link_login();

-- History that cannot be changed ----------------------------------------------

create function app.refuse_change() returns trigger
language plpgsql set search_path = '' as $$
begin
  raise exception 'History cannot be changed or deleted.' using errcode = '42501';
end $$;
create trigger keep_movements before update or delete or truncate on public.movements
  for each statement execute function app.refuse_change();
create trigger keep_audit_log before update or delete or truncate on public.audit_log
  for each statement execute function app.refuse_change();

create function app.write_audit() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.audit_log (table_name, action, old_values, new_values, person_id)
  values (tg_table_name, tg_op,
    case when tg_op <> 'INSERT' then to_jsonb(old) end,
    case when tg_op <> 'DELETE' then to_jsonb(new) end,
    (app.me()).id);
  return null;
end $$;
create trigger audit after insert or update or delete on public.people
  for each row execute function app.write_audit();
create trigger audit after insert or update or delete on public.products
  for each row execute function app.write_audit();
create trigger audit after insert or update or delete on public.package_sizes
  for each row execute function app.write_audit();
create trigger audit after insert or update or delete on public.batches
  for each row execute function app.write_audit();
create trigger audit after insert or update or delete on public.sticker_sheets
  for each row execute function app.write_audit();

-- Changes ----------------------------------------------------------------------

create function public.save_person(
  p_id uuid, p_email text, p_full_name text, p_role public.person_role, p_active boolean
) returns uuid
language plpgsql security definer set search_path = '' as $$
declare saved uuid;
begin
  perform app.require('administrator');
  -- One at a time, so two people cannot remove the last two administrators together.
  perform pg_advisory_xact_lock(hashtext('portal people'));
  if p_id is null then
    insert into public.people (email, full_name, role, active, user_id)
    values (lower(trim(p_email)), trim(p_full_name), p_role, p_active,
      (select u.id from auth.users u
       where lower(u.email) = lower(trim(p_email)) and u.email_confirmed_at is not null))
    returning id into saved;
  else
    update public.people set full_name = trim(p_full_name), role = p_role, active = p_active
    where id = p_id returning id into saved;
    if saved is null then raise exception 'That person was not found.'; end if;
  end if;
  if not exists (
    select 1 from public.people where role = 'administrator' and active and user_id is not null
  ) then
    raise exception 'The portal needs at least one active administrator.';
  end if;
  return saved;
exception when unique_violation then
  raise exception 'That email address is already on the list.';
end $$;

create function public.save_product(p_id uuid, p_name text, p_batch_prefix text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare saved uuid;
begin
  perform app.require('administrator');
  if p_id is null then
    insert into public.products (name, batch_prefix)
    values (trim(p_name), upper(trim(p_batch_prefix))) returning id into saved;
  else
    -- The prefix is part of printed codes, so it never changes.
    update public.products set name = trim(p_name) where id = p_id returning id into saved;
    if saved is null then raise exception 'That product was not found.'; end if;
  end if;
  return saved;
exception when unique_violation then
  raise exception 'Another product already uses that name or prefix.';
end $$;

create function public.save_size(p_id uuid, p_product_id uuid, p_label text, p_low_stock_limit integer)
returns uuid
language plpgsql security definer set search_path = '' as $$
declare saved uuid;
begin
  perform app.require('administrator');
  if p_id is null then
    insert into public.package_sizes (product_id, label, low_stock_limit)
    values (p_product_id, trim(p_label), p_low_stock_limit) returning id into saved;
  else
    -- The label is printed on stickers, so only the limit changes.
    update public.package_sizes set low_stock_limit = p_low_stock_limit
    where id = p_id returning id into saved;
    if saved is null then raise exception 'That size was not found.'; end if;
  end if;
  return saved;
exception when unique_violation then
  raise exception 'That product already has a size with this name.';
end $$;

create function public.create_batch(p_product_id uuid, p_made_on date, p_expires_on date) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  prefix text;
  next_run integer;
  saved uuid;
begin
  perform app.require('administrator');
  -- The lock gives two batches made at the same moment different run numbers.
  select batch_prefix into prefix from public.products where id = p_product_id for update;
  if prefix is null then raise exception 'Choose a product.'; end if;
  if p_made_on is null then raise exception 'Enter the production date.'; end if;
  if p_expires_on <= p_made_on then
    raise exception 'The expiry date must be after the production date.';
  end if;
  select coalesce(max(run), 0) + 1 into next_run
  from public.batches where product_id = p_product_id and made_on = p_made_on;
  if next_run > 99 then raise exception 'This product already has 99 batches for that date.'; end if;
  insert into public.batches (code, product_id, made_on, run, expires_on)
  values (prefix || '-' || to_char(p_made_on, 'YYMMDD') || '-' || lpad(next_run::text, 2, '0'),
    p_product_id, p_made_on, next_run, p_expires_on)
  returning id into saved;
  return saved;
end $$;

-- Seven random characters and one that catches typing mistakes. Easily confused
-- characters (0 O 1 I L) are left out. src/lib/codes.ts checks the same rule.
create function app.new_code() returns text
language plpgsql volatile set search_path = '' as $$
declare
  letters constant text := '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  random_bytes bytea;
  value integer;
  result text := '';
  total integer := 0;
begin
  while length(result) < 7 loop
    random_bytes := uuid_send(gen_random_uuid());
    -- Bytes 6 and 8 of a UUID are partly fixed. 248 and up would favour some letters.
    foreach value in array array[0, 1, 2, 3, 4, 5, 9, 10, 11, 12, 13, 14, 15] loop
      value := get_byte(random_bytes, value);
      if value < 248 and length(result) < 7 then
        value := value % 31;
        result := result || substr(letters, value + 1, 1);
        total := total + value * length(result);
      end if;
    end loop;
  end loop;
  result := result || substr(letters, total % 31 + 1, 1);
  return 'GTA-' || left(result, 4) || '-' || right(result, 4);
end $$;

create function public.create_stickers(p_batch_id uuid, p_size_id uuid, p_quantity integer) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  sheet uuid;
  made integer := 0;
begin
  perform app.require('administrator');
  if p_quantity is null or p_quantity not between 1 and 500 then
    raise exception 'Enter a number of stickers from 1 to 500.';
  end if;
  insert into public.sticker_sheets (batch_id, size_id, product_id, quantity)
  select b.id, s.id, b.product_id, p_quantity
  from public.batches b join public.package_sizes s on s.product_id = b.product_id
  where b.id = p_batch_id and s.id = p_size_id
  returning id into sheet;
  if sheet is null then raise exception 'Choose a size that belongs to this product.'; end if;
  while made < p_quantity loop
    insert into public.packages (code, sheet_id) values (app.new_code(), sheet)
    on conflict (code) do nothing;
    if found then made := made + 1; end if;
  end loop;
  return sheet;
end $$;

-- Which changes each role may make. Anything not listed is refused.
create function app.may_move(
  who public.person_role, from_state public.package_state, to_state public.package_state
) returns boolean
language sql immutable set search_path = '' as $$
  select case
    when who = 'plantation' then (from_state, to_state) in (
      ('printed', 'available'), ('available', 'on_hold'),
      ('available', 'damaged'), ('on_hold', 'damaged'))
    when who = 'administrator' then to_state <> 'printed' and case from_state
      when 'printed' then to_state in ('available', 'void')
      when 'void' then false
      else to_state <> 'void' end
    else false end
$$;

-- Moves up to 200 packages. Each code gets its own answer, so one bad scan does
-- not lose the others. Sending the same scan twice changes nothing the second time.
create function public.move_packages(p_codes text[], p_to_state public.package_state, p_note text)
returns table (code text, outcome text)
language plpgsql security definer set search_path = '' as $$
#variable_conflict use_column
declare
  person uuid := app.require('administrator', 'plantation');
  who public.person_role := app.my_role();
  clean_note text := nullif(trim(p_note), '');
  item record;
begin
  if coalesce(cardinality(p_codes), 0) not between 1 and 200 then
    raise exception 'Send between 1 and 200 codes at a time.';
  end if;
  if length(clean_note) > 300 then raise exception 'Keep the note under 300 characters.'; end if;
  for item in
    -- Ordered locks, so two people scanning the same packages cannot block each other.
    select k.id, k.code, k.state from public.packages k
    where k.code = any (p_codes) order by k.id for update
  loop
    code := item.code;
    if item.state = p_to_state then
      outcome := 'unchanged';
    elsif not app.may_move(who, item.state, p_to_state) then
      outcome := 'not_allowed';
    elsif clean_note is null and (item.state, p_to_state) <> ('printed', 'available') then
      outcome := 'needs_note';
    else
      update public.packages set state = p_to_state where id = item.id;
      insert into public.movements (package_id, from_state, to_state, note, person_id)
      values (item.id, item.state, p_to_state, clean_note, person);
      outcome := 'saved';
    end if;
    return next;
  end loop;
  return query
    select distinct c, 'not_found' from unnest(p_codes) c
    where not exists (select 1 from public.packages k where k.code = c);
end $$;

-- What people see ----------------------------------------------------------------

create view public.stock_summary with (security_invoker = true) as
select p.id as product_id, p.name as product, s.id as size_id, s.label as size, s.low_stock_limit,
  count(k.id) filter (where k.state = 'available')::integer as available,
  count(k.id) filter (where k.state = 'on_hold')::integer as on_hold,
  count(k.id) filter (where k.state = 'damaged')::integer as damaged,
  count(k.id) filter (where k.state = 'missing')::integer as missing,
  count(k.id) filter (where k.state = 'released')::integer as released,
  count(k.id) filter (where k.state = 'printed')::integer as not_received
from public.package_sizes s
join public.products p on p.id = s.product_id
left join public.sticker_sheets h on h.size_id = s.id
left join public.packages k on k.sheet_id = h.id
group by p.id, s.id;

create view public.batch_summary with (security_invoker = true) as
select b.id, b.code, p.name as product, b.product_id, b.made_on, b.expires_on,
  count(k.id) filter (where k.state = 'available')::integer as available,
  count(k.id) filter (where k.state = 'on_hold')::integer as on_hold,
  count(k.id) filter (where k.state = 'damaged')::integer as damaged,
  count(k.id) filter (where k.state = 'missing')::integer as missing,
  count(k.id) filter (where k.state = 'released')::integer as released,
  count(k.id) filter (where k.state = 'printed')::integer as not_received
from public.batches b
join public.products p on p.id = b.product_id
left join public.sticker_sheets h on h.batch_id = b.id
left join public.packages k on k.sheet_id = h.id
group by b.id, p.id;

create view public.package_details with (security_invoker = true) as
select k.id, k.code, k.state, h.id as sheet_id, h.batch_id, b.code as batch, p.name as product,
  s.label as size, b.made_on, b.expires_on
from public.packages k
join public.sticker_sheets h on h.id = k.sheet_id
join public.batches b on b.id = h.batch_id
join public.products p on p.id = b.product_id
join public.package_sizes s on s.id = h.size_id;

create view public.movement_history with (security_invoker = true) as
select m.id, m.made_at, k.code, k.batch, k.product, k.size, m.from_state, m.to_state, m.note,
  e.full_name as person
from public.movements m
join public.package_details k on k.id = m.package_id
left join public.people e on e.id = m.person_id;

-- Permissions --------------------------------------------------------------------

alter table public.people enable row level security;
alter table public.products enable row level security;
alter table public.package_sizes enable row level security;
alter table public.batches enable row level security;
alter table public.sticker_sheets enable row level security;
alter table public.packages enable row level security;
alter table public.movements enable row level security;
alter table public.audit_log enable row level security;

create policy read on public.people for select to authenticated
  using ((select app.my_role()) in ('administrator', 'management') or id = (select (app.me()).id));
create policy read on public.products for select to authenticated
  using ((select app.my_role()) is not null);
create policy read on public.package_sizes for select to authenticated
  using ((select app.my_role()) is not null);
create policy read on public.batches for select to authenticated
  using ((select app.my_role()) is not null);
create policy read on public.sticker_sheets for select to authenticated
  using ((select app.my_role()) is not null);
create policy read on public.packages for select to authenticated
  using ((select app.my_role()) is not null);
create policy read on public.movements for select to authenticated
  using ((select app.my_role()) is not null);
create policy read on public.audit_log for select to authenticated
  using ((select app.my_role()) = 'administrator');

-- Supabase grants wide access to new tables and functions. Take it all back first.
revoke all on all tables in schema public from public, anon, authenticated;
revoke all on all functions in schema public from public, anon, authenticated;
revoke all on all functions in schema app from public, anon, authenticated;
alter default privileges in schema public revoke all on tables from public, anon, authenticated;
alter default privileges in schema public revoke all on functions from public, anon, authenticated;

grant select on all tables in schema public to authenticated;
grant execute on function app.me(), app.my_role() to authenticated;
grant execute on function public.my_access(),
  public.save_person(uuid, text, text, public.person_role, boolean),
  public.save_product(uuid, text, text),
  public.save_size(uuid, uuid, text, integer),
  public.create_batch(uuid, date, date),
  public.create_stickers(uuid, uuid, integer),
  public.move_packages(text[], public.package_state, text) to authenticated;

-- The four products, with no sizes: sizes are not confirmed yet.
insert into public.products (name, batch_prefix) values
  ('Malunggay (Moringa) Capsules', 'CP'),
  ('Malunggay (Moringa) Powder', 'PW'),
  ('Malunggay (Moringa) Flakes', 'FL'),
  ('Malunggay (Moringa) Tea', 'TE');
