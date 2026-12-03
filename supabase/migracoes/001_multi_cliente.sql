-- Migração 001 — multi-cliente (um banco só para todas as óticas)
-- Rode UMA vez no SQL Editor do Supabase ANTES de publicar a versão multi-cliente do site.
-- É segura: não apaga nada e não quebra o site que está no ar. Os cadastros que já existem ficam com cliente = 'modelo' (a demo).

begin;

alter table leads    add column if not exists cliente text not null default 'modelo';
alter table vouchers add column if not exists cliente text not null default 'modelo';

-- O padrão 'modelo' fica de propósito: a versão atual do site (que ainda não envia o cliente)
-- continua funcionando entre esta migração e a publicação da versão nova. A versão nova
-- sempre envia o cliente.

-- Um telefone só se cadastra uma vez POR ÓTICA (antes era uma vez no banco inteiro).
alter table leads drop constraint if exists leads_telefone_key;
create unique index if not exists leads_cliente_telefone_key on leads (cliente, telefone);

-- Códigos (link único e voucher) continuam únicos no banco todo.
create index if not exists leads_cliente_criado_idx    on leads (cliente, created_at desc);
create index if not exists vouchers_cliente_criado_idx on vouchers (cliente, created_at desc);

commit;

-- Conferência (deve mostrar só 'modelo' com o total de cadastros de hoje):
-- select cliente, count(*) from leads group by cliente;
