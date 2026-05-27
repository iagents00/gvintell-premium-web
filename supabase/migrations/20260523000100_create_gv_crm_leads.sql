create extension if not exists pgcrypto;

create table if not exists public.gv_crm_leads (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (char_length(trim(name)) >= 2),
  company text,
  stage text not null default 'Contáctame ya' check (
    stage in ('Contáctame ya', 'Segundo intento', 'Zoom agendado', 'Seguimiento', 'Cierre')
  ),
  estimated_value numeric(14, 2) not null default 0 check (estimated_value >= 0),
  score integer not null default 50 check (score between 0 and 100),
  advisor text not null default 'Admin',
  next_action text not null default 'Definir siguiente acción',
  next_action_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists gv_crm_leads_owner_stage_idx on public.gv_crm_leads (owner_id, stage);
create index if not exists gv_crm_leads_owner_score_idx on public.gv_crm_leads (owner_id, score desc);

create or replace function public.gv_set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists gv_crm_leads_updated_at on public.gv_crm_leads;
create trigger gv_crm_leads_updated_at
before update on public.gv_crm_leads
for each row execute function public.gv_set_updated_at();

alter table public.gv_crm_leads enable row level security;

drop policy if exists "GVINTELL users view own leads" on public.gv_crm_leads;
create policy "GVINTELL users view own leads"
on public.gv_crm_leads for select
to authenticated
using (owner_id = auth.uid());

drop policy if exists "GVINTELL users create own leads" on public.gv_crm_leads;
create policy "GVINTELL users create own leads"
on public.gv_crm_leads for insert
to authenticated
with check (owner_id = auth.uid());

drop policy if exists "GVINTELL users update own leads" on public.gv_crm_leads;
create policy "GVINTELL users update own leads"
on public.gv_crm_leads for update
to authenticated
using (owner_id = auth.uid())
with check (owner_id = auth.uid());

drop policy if exists "GVINTELL users delete own leads" on public.gv_crm_leads;
create policy "GVINTELL users delete own leads"
on public.gv_crm_leads for delete
to authenticated
using (owner_id = auth.uid());
