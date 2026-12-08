insert into public.client_references (id, name, logo_url, note, sort_order, published)
values ('00000000-0000-4000-8000-000000000201', 'TUI Magic Life Jacaranda', '/images/referanslar/magic-life.png', 'Side, Manavgat', 1, true)
on conflict (id) do nothing;

insert into public.client_references (id, name, logo_url, note, sort_order, published)
values ('00000000-0000-4000-8000-000000000202', 'Oldies Hotel', '/images/referanslar/oldies.png', 'Kaleiçi', 2, true)
on conflict (id) do nothing;

insert into public.client_references (id, name, logo_url, note, sort_order, published)
values ('00000000-0000-4000-8000-000000000203', 'Regnum', '/images/referanslar/regnum.svg', 'Belek. Regnum Carya ve Regnum The Crown.', 3, true)
on conflict (id) do nothing;

insert into public.client_references (id, name, logo_url, note, sort_order, published)
values ('00000000-0000-4000-8000-000000000204', 'Lokman Ecza Deposu', '/images/referanslar/lokman.png', 'Tam Zamanında. Muratpaşa.', 4, true)
on conflict (id) do nothing;

insert into public.client_references (id, name, logo_url, note, sort_order, published)
values ('00000000-0000-4000-8000-000000000205', 'Mevlana Petrol', '/images/referanslar/mevlana.png', 'Antalya', 5, true)
on conflict (id) do nothing;

insert into public.client_references (id, name, logo_url, note, sort_order, published)
select '00000000-0000-4000-8000-000000000207', 'Lavanta Ride', '/images/referanslar/lavanta.svg', 'Scooter kiralama. Muratpaşa.', 6, true
where not exists (
  select 1
  from public.client_references
  where lower(replace(replace(name, ' ', ''), '.', '')) = 'lavantaride'
);

update public.client_references
set logo_url = '/images/referanslar/lavanta.svg'
where logo_url = ''
  and lower(replace(replace(name, ' ', ''), '.', '')) = 'lavantaride';

update public.client_references set logo_url = '/images/referanslar/magic-life.png' where logo_url = '/images/referanslar/magic-life.svg';
update public.client_references set logo_url = '/images/referanslar/oldies.png' where logo_url = '/images/referanslar/oldies.svg';
update public.client_references set logo_url = '/images/referanslar/lokman.png' where logo_url = '/images/referanslar/lokman.svg';
update public.client_references set logo_url = '/images/referanslar/mevlana.png' where logo_url = '/images/referanslar/mevlana.svg';

create or replace function public.reference_names()
returns table (id uuid, name text)
language sql
stable
security definer
set search_path = public
as $$
  select id, name from public.client_references;
$$;

revoke all on function public.reference_names() from public;
grant execute on function public.reference_names() to anon, authenticated;
