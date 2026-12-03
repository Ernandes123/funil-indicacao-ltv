import "server-only";
import type { Lead, Voucher } from "./db";
import { otica } from "@/config/otica";
import { formatarData, linkWhatsApp } from "./util";

/** Texto do aviso de recompensa (usado no botão do painel e como referência para o modelo da Meta). */
export function textoVoucher(indicador: Lead, indicado: Lead | undefined, v: Voucher) {
  const primeiro = indicador.nome.split(" ")[0];
  const amigo = indicado ? indicado.nome.split(" ")[0] : "Seu indicado";
  return (
    `Oi, ${primeiro}! ${amigo} comprou na ${otica.nome} pela sua indicação. ` +
    `Você ganhou ${v.percentual}% de desconto na sua próxima compra. ` +
    `Código: ${v.codigo}. Válido até ${formatarData(v.expira_em)}, não cumulativo com outras promoções.`
  );
}

export function linkAvisoManual(indicador: Lead, indicado: Lead | undefined, v: Voucher) {
  return linkWhatsApp(indicador.telefone, textoVoucher(indicador, indicado, v));
}

/**
 * Envio automático pela API oficial (WhatsApp Cloud API).
 * Só roda se WHATSAPP_TOKEN, WHATSAPP_PHONE_ID e WHATSAPP_TEMPLATE_VOUCHER estiverem configurados.
 * O modelo aprovado na Meta deve ter 4 variáveis: {{1}} nome, {{2}} percentual, {{3}} código, {{4}} validade.
 * Texto pronto para enviar à Meta: docs/WHATSAPP-MODELO.md.
 */
export function whatsappAutomatico() {
  return Boolean(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_ID && process.env.WHATSAPP_TEMPLATE_VOUCHER);
}

export async function avisarVoucher(indicador: Lead, _indicado: Lead, v: Voucher): Promise<boolean> {
  const token = process.env.WHATSAPP_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_ID;
  const template = process.env.WHATSAPP_TEMPLATE_VOUCHER;
  if (!token || !phoneId || !template) return false;
  const versao = process.env.WHATSAPP_API_VERSION || "v23.0";
  const idioma = process.env.WHATSAPP_TEMPLATE_IDIOMA || "pt_BR";
  try {
    const r = await fetch(`https://graph.facebook.com/${versao}/${phoneId}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: indicador.telefone,
        type: "template",
        template: {
          name: template,
          language: { code: idioma },
          components: [
            {
              type: "body",
              parameters: [
                { type: "text", text: indicador.nome.split(" ")[0] },
                { type: "text", text: String(v.percentual) },
                { type: "text", text: v.codigo },
                { type: "text", text: formatarData(v.expira_em) },
              ],
            },
          ],
        },
      }),
    });
    if (!r.ok) console.error("WhatsApp API", r.status, await r.text());
    return r.ok;
  } catch (e) {
    console.error("WhatsApp API", e);
    return false;
  }
}
