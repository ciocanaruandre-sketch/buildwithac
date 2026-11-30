-- CRM buildwithac: serviciul „crm” (vândut de pe site din 2026-11-28; până acum intra ca „altceva” cu „[CRM]” în față).
-- Valoarea nouă a enum-ului nu se poate folosi în aceeași tranzacție, așa că mai jos se compară doar ca text.

alter type public.serviciu add value if not exists 'crm' before 'site';

-- Titlul proiectului creat la „client”.
create or replace function public.titlu_implicit(s public.serviciu) returns text
language sql immutable set search_path = ''
as $$
  select case s::text
    when 'crm' then 'CRM'
    when 'site' then 'Site'
    when 'automatizari' then 'Automatizări'
    when '1la1' then 'Sesiune 1 la 1 / ghid'
    else 'Proiect'
  end
$$;

-- Procentele de bază: rândurile pentru CRM, goale (nestabilite) până le pune Admin în Finanțe.
alter table public.procente_baza drop constraint procente_baza_categorie_check;
alter table public.procente_baza add constraint procente_baza_categorie_check
  check (categorie in ('crm', 'site', 'automatizari', '1la1', 'altceva', 'mentenanta'));
insert into public.procente_baza (categorie, rol)
select 'crm', r::public.rol from unnest(array['caller', 'closer', 'constructor']) r
on conflict do nothing;
