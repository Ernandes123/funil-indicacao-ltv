-- Funil de Indicação LTV — rode uma vez no SQL Editor do Supabase

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nome text not null,
  telefone text not null unique,          -- só dígitos, com 55
  email text,
  loja text,
  codigo text not null unique,            -- link único: /i/CODIGO
  indicado_por text references leads(codigo),
  origem text not null default 'anuncio', -- 'anuncio' | 'indicacao'
  status text not null default 'cadastrado', -- 'cadastrado' | 'comprou'
  comprou_em timestamptz,
  aceite_lgpd boolean not null default false,
  rastreio jsonb not null default '{}'::jsonb
);
create index if not exists leads_indicado_por_idx on leads(indicado_por);

create table if not exists vouchers (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  codigo text not null unique,
  lead_id uuid not null references leads(id),             -- quem indicou (ganha)
  indicado_lead_id uuid not null unique references leads(id), -- 1 voucher por indicado que comprou
  percentual int not null default 20,
  expira_em timestamptz not null,
  status text not null default 'ativo',  -- 'ativo' | 'usado'
  usado_em timestamptz,
  notificado_em timestamptz
);

-- O site usa a service role key só no servidor; ninguém acessa as tabelas pelo navegador.
alter table leads enable row level security;
alter table vouchers enable row level security;
