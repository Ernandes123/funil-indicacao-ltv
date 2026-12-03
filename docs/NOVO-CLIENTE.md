# Como colocar uma ótica nova no ar

Um banco só (Supabase `funil-indicacao-ltv`) para todas as óticas, separado pela coluna `cliente`.
Um projeto da Vercel por ótica, todos ligados a este mesmo repositório.
A variável `CLIENTE` diz a cada projeto qual configuração usar.

## 1. Configuração (no código)

1. Copie `config/clientes/modelo.ts` para `config/clientes/<id>.ts`. O `<id>` é curto, minúsculo, sem espaço nem acento (ex.: `oticavisao`).
   **Nunca troque o id depois que houver cadastros**: ele fica gravado no banco.
2. No arquivo novo, troque `export const modelo` por `export const <id>` e edite nome, cores, ofertas, lojas (com WhatsApp), depoimentos, FAQ, GTM e Pixel. Logo vai em `/public`.
3. Registre em `config/clientes/index.ts`:
   ```ts
   import { oticavisao } from "./oticavisao";
   export const clientes = { modelo, oticavisao };
   ```
4. Suba para a `main` (todos os projetos da Vercel reconstroem; os outros clientes não mudam).

## 2. Projeto na Vercel (time LTV COMPANY)

1. **Add New → Project →** importe `Ernandes123/funil-indicacao-ltv` de novo, com o nome `funil-<id>`.
2. Em **Settings → Environment Variables** (Production), preencha:

| Variável | Valor |
|---|---|
| `CLIENTE` | o `<id>` do passo 1 |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | os mesmos do projeto `funil-indicacao-ltv` (banco único) |
| `PAINEL_SENHA` | senha própria da ótica |
| `PAINEL_SEGREDO` | texto aleatório longo, diferente por ótica |
| `CRON_SECRET` | texto aleatório longo |
| `SITE_URL` | domínio da ótica, ex.: `https://indique.oticavisao.com.br` |
| `GOOGLE_SHEET_ID`, `GOOGLE_SHEET_TAB`, `GOOGLE_SERVICE_ACCOUNT_JSON` | planilha de vendas da ótica (ver `docs/PLANILHA-VENDAS.md`) |
| `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_ID`, `WHATSAPP_TEMPLATE_VOUCHER` | quando o modelo da Meta for aprovado (ver `docs/WHATSAPP-MODELO.md`) |

3. **Settings → Domains**: adicione o domínio da ótica.
4. Faça um cadastro de teste com seu número, abra o painel e confira que só aparece esse cadastro.

Se `CLIENTE` tiver um id que não existe em `config/clientes/index.ts`, o build falha de propósito (assim nenhuma ótica grava no lugar de outra).

## Separação dos dados

- Toda leitura e escrita do site filtra por `cliente`. O painel de uma ótica nunca mostra cadastros de outra.
- O mesmo telefone pode se cadastrar em óticas diferentes (é único por ótica).
- Os códigos de link (`/i/CODIGO`) e de voucher são únicos no banco todo; um link de uma ótica não funciona no site de outra.
