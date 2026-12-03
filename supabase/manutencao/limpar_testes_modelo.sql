-- Limpar os dados de teste da demo (cliente 'modelo').
-- NÃO rode sem conferir o passo 1. Apaga de verdade e não tem como desfazer.
-- Só mexe no cliente 'modelo'; nenhuma ótica real é afetada.

-- 1) Conferir o que vai sair (rode sozinho primeiro):
select 'leads' as tabela, count(*) from leads where cliente = 'modelo'
union all
select 'vouchers', count(*) from vouchers where cliente = 'modelo';

select nome, telefone, codigo, origem, status, created_at
from leads where cliente = 'modelo' order by created_at;

-- 2) Apagar (selecione e rode este bloco só depois de conferir):
-- begin;
-- delete from vouchers where cliente = 'modelo';
-- update leads set indicado_por = null where cliente = 'modelo';  -- solta as indicações em cadeia
-- delete from leads where cliente = 'modelo';
-- commit;
