-- Muse instructions table for Zain Self Learning app (run in zain-websites Supabase SQL Editor)
create table if not exists public.app_instructions (
  id uuid primary key default gen_random_uuid(),
  owner text not null default 'zain',
  instruction text not null check (char_length(instruction) between 1 and 2000),
  status text not null default 'pending',
  created_at timestamptz not null default now()
);
alter table public.app_instructions enable row level security;
drop policy if exists "anon zain instructions" on public.app_instructions;
create policy "anon zain instructions" on public.app_instructions
  for all to anon, authenticated using (owner='zain') with check (owner='zain');
