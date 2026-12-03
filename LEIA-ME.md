# Funil de Indicação LTV — modelo para óticas

Três páginas + painel:

| Endereço | O que é |
|---|---|
| `/` | Oferta principal (anúncio). Formulário com WhatsApp, loja, aceite LGPD e UTMs/fbclid/gclid/_fbp/_fbc |
| `/obrigado` | Confirma o cadastro e entrega o **link único** do cliente (`/i/CODIGO`) com botão de enviar no WhatsApp |
| `/i/CODIGO` | Página do indicado: "Você chegou por indicação de Maria" + óculos por R$ 149 |
| `/painel` | Painel com senha: ranking de quem indica, indicações, quem comprou, vouchers |
| `/regulamento`, `/privacidade` | Textos base — revisar com a ótica |

**Regra da recompensa:** quando o indicado compra, o indicador ganha um voucher de 20% para a próxima compra, válido por 90 dias, não cumulativo, sem limite de indicações. Um telefone só se cadastra uma vez, vale o primeiro link e ninguém indica a si mesmo. A compra só conta se for depois do cadastro do indicado.

## 1. Personalizar para o cliente (multi-cliente)

Cada ótica tem um arquivo em `config/clientes/<id>.ts` (nome, cores, logo em `/public`, ofertas, lojas com WhatsApp, depoimentos, FAQ, GTM e Pixel), registrado em `config/clientes/index.ts`. Cada projeto da Vercel escolhe o seu pela variável `CLIENTE`. Todas as óticas usam o mesmo banco, separadas pela coluna `cliente`. Passo a passo: `docs/NOVO-CLIENTE.md`.

## 2. Banco de dados (Supabase) — um só da LTV para todas as óticas

1. Banco novo: em **SQL Editor**, cole e rode `supabase/schema.sql`. Banco que já existia antes do multi-cliente: rode `supabase/migracoes/001_multi_cliente.sql`.
3. Em **Project Settings → API**, copie a *Project URL* e a *service_role key*.

## 3. Publicar (Vercel)

Importe a pasta como projeto e preencha as variáveis em **Settings → Environment Variables**:

| Variável | Obrigatória | O que é |
|---|---|---|
| `CLIENTE` | sim | id da ótica em `config/clientes/` (padrão `modelo`) |
| `SUPABASE_URL` | sim | Project URL do Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | sim | service_role key (fica só no servidor) |
| `PAINEL_SENHA` | sim | senha do painel da ótica |
| `PAINEL_SEGREDO` | sim | qualquer texto longo aleatório |
| `SITE_URL` | recomendado | ex.: `https://indique.oticax.com.br` (usado no link único) |
| `CRON_SECRET` | sim | texto aleatório; a Vercel usa para rodar a leitura diária da planilha |
| `GOOGLE_SHEET_ID` | para a planilha | o ID que aparece na URL da planilha |
| `GOOGLE_SHEET_TAB` | não | nome da aba (padrão `Vendas`) |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | para a planilha | conteúdo do arquivo JSON da conta de serviço |
| `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_ID`, `WHATSAPP_TEMPLATE_VOUCHER` | não | aviso automático pela API oficial |

Sem as variáveis do Supabase o site roda em **modo demonstração** (senha do painel `demo123`, dados não ficam salvos).

## 4. Ligar a planilha de vendas (Google Sheets)

Detalhes e teste de ponta a ponta: `docs/PLANILHA-VENDAS.md`.

1. No Google Cloud Console, crie um projeto, ative a **Google Sheets API** e crie uma **conta de serviço** com uma chave JSON.
2. Compartilhe a planilha de vendas com o e-mail da conta de serviço como **Leitor**.
3. A aba `Vendas` precisa ter uma coluna com "WhatsApp", "Telefone" ou "Celular" no cabeçalho, e de preferência uma coluna "Data".

O sistema lê a aba uma vez por dia (plano gratuito da Vercel) e também quando alguém clica **"Ler planilha de vendas agora"** no painel. Ele compara por DDD + 8 últimos dígitos, então "(81) 99999-1234" e "81 9999-1234" batem. Sem a planilha, o vendedor usa **"Marcar compra"** no painel.

## 5. Aviso automático no WhatsApp (opcional)

Sem a API, o painel mostra **"Avisar no WhatsApp"**, que abre a conversa com a mensagem pronta (um clique).

Com a API oficial da Meta (Cloud API):
1. Conta empresarial verificada + número dedicado.
2. Crie o modelo `voucher_indicacao` em português (`pt_BR`) com 4 variáveis ({{1}} nome, {{2}} percentual, {{3}} código, {{4}} validade). Texto pronto e exemplos: `docs/WHATSAPP-MODELO.md`.
3. Após a aprovação, preencha `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_ID` e `WHATSAPP_TEMPLATE_VOUCHER` (nome do modelo). O voucher passa a ser avisado sozinho.

## Rotina da loja

1. Lançar as vendas na aba Vendas, com o WhatsApp do cliente.
2. Quando o cliente aparecer com um código `VALE20-…`, conferir no painel se está **Ativo** e clicar **"Marcar usado"**.

## Desenvolvimento

```
npm install
npm run dev      # http://localhost:3000
npm test         # testes das regras
```
