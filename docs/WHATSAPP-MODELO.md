# Aviso automático do voucher no WhatsApp (API oficial da Meta)

O código já está pronto (`nucleo/whatsapp.ts`). Quando o indicado compra, o voucher é criado e, se as variáveis abaixo existirem, o aviso sai sozinho para quem indicou. Sem elas, o painel continua com o botão "Avisar no WhatsApp" (um clique).

## Modelo para cadastrar na Meta

WhatsApp Manager → **Modelos de mensagem → Criar modelo**

- **Categoria:** Utilidade (a Meta pode reclassificar para Marketing por falar de desconto; se isso acontecer, aceite: funciona igual, só custa mais por mensagem)
- **Nome:** `voucher_indicacao`
- **Idioma:** Português (BR) — `pt_BR`
- **Cabeçalho:** nenhum
- **Corpo** (troque `[NOME DA ÓTICA]` pelo nome da ótica; mantenha as variáveis na ordem):

```
Olá, {{1}}! Uma pessoa que você indicou fez uma compra na [NOME DA ÓTICA].

Por isso você ganhou {{2}}% de desconto na sua próxima compra.

Seu código: {{3}}
Válido até: {{4}}

Apresente este código na loja. Não é cumulativo com outras promoções.
```

- **Exemplos das variáveis** (a Meta pede para aprovar):
  - `{{1}}` → `Maria`
  - `{{2}}` → `20`
  - `{{3}}` → `VALE20-7K2M9Q`
  - `{{4}}` → `03/03/2027`
- **Rodapé (opcional):** `Responda SAIR para não receber mais avisos.`

Regras da Meta que este texto já cumpre: não começa nem termina com variável, variáveis em sequência ({{1}} a {{4}}), texto fixo suficiente entre elas.

## Depois de aprovado

No projeto da ótica na Vercel (Settings → Environment Variables, Production, marcar *Sensitive*):

| Variável | O que é |
|---|---|
| `WHATSAPP_TOKEN` | token permanente de um **usuário do sistema** do Business Manager com permissão `whatsapp_business_messaging` |
| `WHATSAPP_PHONE_ID` | *Phone number ID* do número (WhatsApp Manager → API → número) |
| `WHATSAPP_TEMPLATE_VOUCHER` | `voucher_indicacao` |
| `WHATSAPP_TEMPLATE_IDIOMA` | opcional, padrão `pt_BR` |
| `WHATSAPP_API_VERSION` | opcional, padrão `v23.0` |

Faça um Redeploy e teste marcando uma compra de um indicado seu: a mensagem deve chegar e o voucher aparece como avisado no painel.

## O que é preciso ter antes (da ótica ou da LTV)

1. Business Manager (Meta) verificado.
2. Conta do WhatsApp Business Platform com um **número dedicado** (não pode estar em uso no app do WhatsApp).
3. Forma de pagamento na conta do WhatsApp.

Custo aproximado por mensagem no Brasil: utilidade ~R$ 0,035; marketing ~R$ 0,32 (confira a tabela atual da Meta).
