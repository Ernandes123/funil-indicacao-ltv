# Funil de Indicação LTV — documento de passagem

Produto da LTV Company para óticas clientes: landing page de oferta + sistema de indicação com link único por cliente, painel de quem indicou/quem comprou e voucher automático. Inspirado no funil da Óticas Prevent (que não rastreia quem indicou — aqui rastreia).

## Onde está cada coisa

| Item | Onde |
|---|---|
| Código | GitHub privado: `Ernandes123/funil-indicacao-ltv` (branch `main`) |
| Site no ar (demo "Ótica Modelo") | https://funil-indicacao-ltv.vercel.app |
| Painel | https://funil-indicacao-ltv.vercel.app/painel (senha = variável `PAINEL_SENHA`) |
| Hospedagem | Vercel, time **LTV COMPANY** (`team_vkFeW1jbHPSX12buhPXg7eE5`), projeto `funil-indicacao-ltv` (`prj_U0pXMEfPFzAWpLEuacEpUlJysqWQ`) |
| Banco | Supabase, organização **LTV Company 01**, projeto `funil-indicacao-ltv` (ref `civaqitbcebzwjbuzwps`, região us-east-1) |
| Configuração da ótica | `config/clientes/<id>.ts`, escolhida pela variável `CLIENTE` (padrão `modelo`); passo a passo em `docs/NOVO-CLIENTE.md` |
| Estrutura do banco | `supabase/schema.sql` (tabelas `leads` e `vouchers`, coluna `cliente`); migração `supabase/migracoes/001_multi_cliente.sql` |
| Guia técnico | `LEIA-ME.md` |

## Como funciona

1. `/` — oferta principal (anúncio). Formulário: nome, WhatsApp, e-mail opcional, loja, aceite LGPD; captura UTMs, fbclid, gclid, _fbp/_fbc.
2. `/obrigado` — confirma, mostra quem indicou (se houver) e entrega o **link único** `/i/CODIGO` + botão de enviar no WhatsApp.
3. `/i/CODIGO` — página do indicado: "Você chegou por indicação de X" + oferta exclusiva.
4. `/painel` — KPIs, ranking de quem indica, indicações, vouchers; botões "Marcar compra", "Avisar no WhatsApp", "Marcar usado", "Ler planilha de vendas agora".

**Regras decididas por Ernandes:**
- Indicador ganha **20% de desconto na próxima compra** quando o indicado **compra**.
- Sem limite de indicações; voucher vale **90 dias**; **não cumulativo** com outras promoções.
- Indicado ganha **óculos completo por R$ 149**.
- Um telefone só se cadastra uma vez; vale o primeiro link; não vale indicar a si mesmo; compra só conta se for depois do cadastro.
- Venda registrada pela **planilha Google Sheets** da ótica (aba Vendas, cruzamento pelo WhatsApp: DDD + 8 últimos dígitos) ou pelo botão "Marcar compra".
- Aviso de voucher: hoje por clique no painel (wa.me); envio automático pela **API oficial da Meta** já programado, liga com variáveis de ambiente (custo ~R$ 0,035 utilidade / ~R$ 0,32 marketing por mensagem).

**Mensagem padrão que o cliente envia no WhatsApp:**
"Oi! Eu fiz meu cadastro na [ótica] e recebi um link de indicação para compartilhar com alguém. Estou te mandando porque achei que pode valer a pena para você também. Se quiser acessar essa condição especial, entra por aqui: [link]"

## Variáveis de ambiente (Vercel → Settings → Environment Variables)

Configuradas: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (chave nova `sb_secret_`), `PAINEL_SENHA`, `PAINEL_SEGREDO`.
Pendentes: `CRON_SECRET`, `SITE_URL`, `GOOGLE_SHEET_ID`, `GOOGLE_SHEET_TAB`, `GOOGLE_SERVICE_ACCOUNT_JSON`, `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_ID`, `WHATSAPP_TEMPLATE_VOUCHER`.
Nunca colar valores de chaves no chat.

## Situação em 03/12/2026

- Fluxo completo testado em produção: cadastro → link único → indicação (inclusive em cadeia) → marcar compra → voucher VALE20 → avisado → usado.
- Segurança: chave service_role legacy apareceu num print; chaves legacy foram **desativadas** e a chave de assinatura HS256 antiga foi **revogada**. Site usa só a `sb_secret_` nova.
- Proteção da Vercel: só nas prévias; o site principal é público.
- Banco ainda tem **dados de teste** (TESTE PEDRO, DANIELLE, Victoria, Elenice, Thays, Hélio...).

## Próximos passos (sequência combinada)

**Fase 1 — Fechar o modelo**
1. ✅ Código no GitHub.
2. ✅ Projeto da Vercel conectado ao repositório (deploy automático a cada alteração em `main`).
3. 🔧 (código pronto; falta rodar a migração 001 no Supabase antes do merge) Tornar multi-cliente: **um banco só** (coluna de cliente em `leads`/`vouchers`), **um projeto Vercel por ótica**, um arquivo de configuração por cliente escolhido por variável de ambiente.
4. 🔧 (`CRON_SECRET` e guia `docs/PLANILHA-VENDAS.md` prontos; falta conta de serviço + planilha real) Ligar e testar a planilha de vendas com uma planilha real + `CRON_SECRET` (leitura diária).
5. 🔧 (texto do modelo em `docs/WHATSAPP-MODELO.md`; falta cadastrar e aprovar na Meta) Deixar o envio automático do WhatsApp pronto (texto do modelo para aprovar na Meta).
6. Limpar dados de teste (`supabase/manutencao/limpar_testes_modelo.sql`, só com OK do Ernandes).

**Fase 2 — Ótica piloto (a definir)**
7. Personalizar (nome, cores, logo, lojas + WhatsApp, depoimentos, ofertas) e ligar domínio próprio.
8. Conectar a planilha de vendas da ótica.
9. Treinar a equipe: lançar venda com WhatsApp do cliente; marcar voucher como usado.
10. Acompanhar 1–2 semanas e ajustar.

**Fase 3 — Kit de replicação**
11. Checklist de implantação (meta: < 1 hora por cliente).
12. Formulário de briefing para a ótica.
13. Guia da loja em 1 página.

**Precificação sugerida (planilha "Precificação Funil Ótica"):** Funil básico R$ 2.500–4.000; Funil completo R$ 4.500–7.000; Indicação de verdade R$ 8.000–12.000; mensalidade R$ 300–600.

## Como continuar num chat novo

Peça ao Claude para adicionar o repositório `Ernandes123/funil-indicacao-ltv` à sessão e leia este arquivo (`docs/PASSAGEM.md`). Ele tem acesso à Vercel (time LTV COMPANY) pelo conector.
