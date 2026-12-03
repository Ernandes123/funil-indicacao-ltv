# Planilha de vendas + leitura diária

O sistema lê a aba de vendas da ótica, acha quem é cadastrado pelo WhatsApp (DDD + 8 últimos dígitos) e, se a pessoa veio por indicação e comprou depois do cadastro, libera o voucher de quem indicou.

## Formato da aba `Vendas`

Basta ter no cabeçalho (até a 10ª linha) uma coluna com **WhatsApp**, **Telefone**, **Celular**, **Fone** ou **Contato**, e de preferência uma coluna que comece com **Data**. As outras colunas são ignoradas.

| Data | Cliente | WhatsApp | Valor | Vendedor |
|---|---|---|---|---|
| 03/12/2026 | Maria Silva | (81) 99999-1234 | 450 | Ana |

Venda sem data conta. Venda com data anterior ao cadastro (com 1 dia de tolerância) não conta.

## Ligar (feito uma vez pela LTV)

1. **Conta de serviço** (uma só para a LTV serve para todas as óticas): no Google Cloud Console, crie um projeto, ative a **Google Sheets API**, crie uma **conta de serviço** e baixe a chave JSON.
2. **Compartilhe** a planilha da ótica com o e-mail da conta de serviço (termina em `iam.gserviceaccount.com`) como **Leitor**.
3. Na Vercel, no projeto da ótica, preencha:
   - `GOOGLE_SHEET_ID`: o trecho da URL entre `/d/` e `/edit`
   - `GOOGLE_SHEET_TAB`: nome da aba, se não for `Vendas`
   - `GOOGLE_SERVICE_ACCOUNT_JSON`: o conteúdo inteiro do arquivo JSON (marque como *Sensitive*)
   - Se o campo da Vercel não aceitar colar o JSON (várias linhas), use no lugar duas variáveis: `GOOGLE_CLIENT_EMAIL` (o e-mail da conta de serviço) e `GOOGLE_PRIVATE_KEY` (só o texto entre aspas do campo `private_key` do arquivo, que é uma linha só).
4. Faça um **Redeploy** e clique em **"Ler planilha de vendas agora"** no painel. A mensagem verde mostra quantas vendas foram lidas e quantos vouchers saíram.

Nunca cole o JSON nem as chaves no chat.

## Leitura diária automática

`vercel.json` agenda `/api/cron/sync` todo dia às 12:00 UTC (9h em Brasília). A Vercel envia o `CRON_SECRET` do projeto; sem ele a rota responde 401.
Se a planilha ainda não estiver ligada, a leitura diária só registra o aviso "Planilha de vendas ainda não configurada" e não mexe em nada.

## Teste de ponta a ponta

1. Cadastre A pelo site. Abra o link único de A e cadastre B (outro número).
2. Na planilha, lance uma venda com o WhatsApp de B e a data de hoje.
3. No painel, clique em "Ler planilha de vendas agora": deve aparecer 1 compra nova e 1 voucher para A.
