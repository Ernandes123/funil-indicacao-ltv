-- Funil de Indicação LTV — rode uma vez no SQL Editor do Supabase (banco novo)
-- Um banco só para todas as óticas: a coluna "cliente" guarda o id de config/clientes/.
-- Banco que já existia antes do multi-cliente: rode supabase/migracoes/001_multi_cliente.sql.

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  cliente text not null,                  -- id da ótica (variável CLIENTE)
  created_at timestamptz not null default now(),
  nome text not null,
  telefone text not null,                 -- só dígitos, com 55 (único por ótica)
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
create unique index if not exists leads_cliente_telefone_key on leads (cliente, telefone);
create index if not exists leads_cliente_criado_idx on leads (cliente, created_at desc);

create table if not exists vouchers (
  id uuid primary key default gen_random_uuid(),
  cliente text not null,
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
create index if not exists vouchers_cliente_criado_idx on vouchers (cliente, created_at desc);

-- O site usa a service role key só no servidor; ninguém acessa as tabelas pelo navegador.
alter table leads enable row level security;
alter table vouchers enable row level security;
