import "server-only";
import { banco, Lead, Voucher } from "./db";
import { gerarCodigo, gerarCodigoVoucher, normalizarTelefone, somarDias } from "./util";
import { comprasQualificadas, type Venda } from "./vendas";
import { otica } from "@/config/otica";
import { avisarVoucher } from "./whatsapp";

export type DadosCadastro = {
  nome: string;
  telefone: string;
  email?: string;
  loja?: string;
  ref?: string;
  aceite: boolean;
  rastreio?: Record<string, string>;
};

export class ErroCadastro extends Error {}

/** Cadastra (ou reencontra) um lead e devolve o código do link único dele. */
export async function cadastrar(d: DadosCadastro): Promise<Lead> {
  const nome = (d.nome || "").trim().slice(0, 120);
  const telefone = normalizarTelefone(d.telefone);
  if (nome.length < 2) throw new ErroCadastro("Informe seu nome.");
  if (!telefone) throw new ErroCadastro("Informe um WhatsApp válido com DDD.");
  if (!d.aceite) throw new ErroCadastro("É preciso aceitar a política de privacidade.");

  const db = banco();
  const existente = await db.leadPorTelefone(telefone);
  if (existente) return existente; // mantém o primeiro indicador, nunca troca

  let indicadoPor: string | null = null;
  if (d.ref) {
    const indicador = await db.leadPorCodigo(d.ref.toUpperCase().slice(0, 20));
    if (indicador && indicador.telefone !== telefone) indicadoPor = indicador.codigo;
  }

  for (let tentativa = 0; tentativa < 5; tentativa++) {
    const codigo = gerarCodigo(nome);
    if (await db.leadPorCodigo(codigo)) continue;
    try {
      return await db.criarLead({
        nome,
        telefone,
        email: d.email?.trim().slice(0, 160) || null,
        loja: d.loja?.slice(0, 80) || null,
        codigo,
        indicado_por: indicadoPor,
        origem: indicadoPor ? "indicacao" : "anuncio",
        aceite_lgpd: true,
        rastreio: d.rastreio ?? {},
      });
    } catch (e) {
      const ja = await db.leadPorTelefone(telefone); // cadastro duplo simultâneo
      if (ja) return ja;
      if (tentativa === 4) throw e;
    }
  }
  throw new Error("Não foi possível gerar o código.");
}

/** Marca o indicado como comprador e libera o voucher de quem indicou. */
export async function registrarCompra(indicado: Lead, quando = new Date()): Promise<Voucher | null> {
  const db = banco();
  if (indicado.status !== "comprou") {
    await db.atualizarLead(indicado.id, { status: "comprou", comprou_em: quando.toISOString() });
  }
  if (!indicado.indicado_por) return null;
  const indicador = await db.leadPorCodigo(indicado.indicado_por);
  if (!indicador) return null;
  const jaTem = (await db.listarVouchers()).find((v) => v.indicado_lead_id === indicado.id);
  if (jaTem) return null;
  const voucher = await db.criarVoucher({
    codigo: gerarCodigoVoucher(otica.recompensa.percentual),
    lead_id: indicador.id,
    indicado_lead_id: indicado.id,
    percentual: otica.recompensa.percentual,
    expira_em: somarDias(quando, otica.recompensa.validadeDias).toISOString(),
  });
  if (await avisarVoucher(indicador, indicado, voucher)) {
    await db.atualizarVoucher(voucher.id, { notificado_em: new Date().toISOString() });
  }
  return voucher;
}

export type { Venda };

/** Cruza as vendas da planilha com os cadastros e libera os vouchers. */
export async function processarVendas(vendas: Venda[]) {
  const leads = await banco().listarLeads();
  let vouchers = 0;
  const compras = comprasQualificadas(leads, vendas);
  for (const c of compras) {
    if (await registrarCompra(c.lead, c.data ?? new Date())) vouchers++;
  }
  return { vendasLidas: vendas.length, comprasNovas: compras.length, vouchersGerados: vouchers };
}

export function voucherValido(v: Voucher, agora = new Date()) {
  return v.status === "ativo" && new Date(v.expira_em) > agora;
}
