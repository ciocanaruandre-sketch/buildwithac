-- „Nu mai sunați”: omul care cere să nu mai fie sunat ajunge pe o listă de numere.
-- Lista ține doar numărul (nu numele) și rămâne și după ce lead-ul e anonimizat (rostul ei).
-- Numărul iese de pe listă doar dacă omul scrie singur, din formularul site-ului (lib/intrare.ts),
-- sau dacă îl scoate Adminul.

-- ───────────── motivul nou de la „Descalificat” ─────────────
alter table public.lead_uri drop constraint if exists lead_uri_motiv_categorie_check;
alter table public.lead_uri add constraint lead_uri_motiv_categorie_check check (motiv_categorie in (
  'prea_scump', 'alt_furnizor', 'nu_mai_are_nevoie', 'nu_mai_raspunde',
  'nu_are_firma', 'numar_gresit', 'nu_e_interesat', 'nu_mai_sunati', 'cauta_altceva', 'altceva'));

-- ───────────── lista ─────────────
create table public.nu_mai_sunati (
  telefon_norm text primary key,
  adaugat_de uuid references public.profiluri (id) on delete set null,
  adaugat_la timestamptz not null default now()
);
alter table public.nu_mai_sunati enable row level security;

create policy nu_mai_sunati_citire on public.nu_mai_sunati for select to authenticated
  using (public.rol_curent() in ('admin', 'caller', 'closer'));
create policy nu_mai_sunati_stergere on public.nu_mai_sunati for delete to authenticated
  using (public.rol_curent() = 'admin');
-- fără insert/update direct: se scrie doar prin funcția de mai jos
grant select, delete on public.nu_mai_sunati to authenticated;

-- ───────────── butonul: lista + „Descalificat”, într-o singură tranzacție ─────────────
-- Are voie cine poate descalifica lead-ul. Schimbarea stării trece prin trigger-ul
-- `inainte_de_schimbare_lead`, cu omul conectat (auth.uid()), deci regulile sunt aceleași ca la orice buton.
create function public.nu_mai_sunati(p_lead uuid) returns void
language plpgsql security definer set search_path = ''
as $$
declare
  eu uuid := auth.uid();
  rol public.rol := public.rol_curent();
  l record;
begin
  if eu is null or rol is null or rol = 'constructor' then
    raise exception 'Nu ai voie să faci asta pe lead-ul ăsta.' using errcode = '42501';
  end if;
  select id, stare, caller_id, closer_id, telefon_norm into l from public.lead_uri where id = p_lead;
  if not found then
    raise exception 'Nu ai voie să faci asta pe lead-ul ăsta.' using errcode = '42501';
  end if;
  if rol <> 'admin' and (l.stare = 'client' or not (l.caller_id = eu or (rol = 'closer' and l.closer_id = eu))) then
    raise exception 'Nu ai voie să faci asta pe lead-ul ăsta.' using errcode = '42501';
  end if;
  if l.telefon_norm is null then
    raise exception 'Lead-ul n-are telefon: n-am ce pune pe listă.' using errcode = '22023';
  end if;

  insert into public.nu_mai_sunati (telefon_norm, adaugat_de) values (l.telefon_norm, eu)
    on conflict (telefon_norm) do nothing;
  update public.lead_uri
     set stare = 'descalificat', motiv_categorie = 'nu_mai_sunati', motiv = null, callback_la = null
   where id = p_lead;
end $$;
revoke execute on function public.nu_mai_sunati(uuid) from public, anon;
grant execute on function public.nu_mai_sunati(uuid) to authenticated;

-- ───────────── un număr de pe listă nu se adaugă de mână ─────────────
-- Doar oamenii conectați (Lead nou, API-ul cu sesiune); cheia de serviciu (formularul site-ului) trece:
-- acolo omul a scris singur.
create or replace function public.inainte_de_adaugare_lead() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  eu uuid := auth.uid();
begin
  if eu is not null and new.telefon_norm is not null
     and exists (select 1 from public.nu_mai_sunati n where n.telefon_norm = new.telefon_norm) then
    raise exception 'Numărul e pe lista „Nu mai sunați”.' using errcode = '42501';
  end if;
  -- cheia de serviciu (formularul site-ului) și Adminul trec
  if eu is null or public.rol_curent() = 'admin' then
    return new;
  end if;
  if new.caller_id is distinct from eu then
    raise exception 'Lead-ul adăugat de tine e al tău.' using errcode = '42501';
  end if;
  new.stare := 'nou';
  new.closer_id := null;
  new.callback_la := null;
  new.incercari := 0;
  new.motiv := null;
  new.intrat_la := now();
  new.creat_la := now();
  return new;
end $$;
revoke execute on function public.inainte_de_adaugare_lead() from public, anon, authenticated;
