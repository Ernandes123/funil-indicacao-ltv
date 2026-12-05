import "server-only";
import { otica } from "@/config/otica";
import { credencialGoogle, lerIntervalo } from "./sheets";
import { lerAbaResumo, type ResumoPlanilha } from "./resumo";

/** Id da planilha de resumo da LTV: variável RESUMO_SHEET_ID ou config do cliente. */
export function planilhaResumo(): string | null {
  return process.env.RESUMO_SHEET_ID?.trim() || otica.resumoLtv?.planilhaId || null;
}

export type ResumoMes = ({ ok: true } & ResumoPlanilha) | { ok: false; erro: string };

/** Lê a aba "RESUMO DO MÊS" (quadro do mês escolhido na célula dourada + tabela do ano). */
export async function lerResumoLtv(): Promise<ResumoMes | null> {
  const id = planilhaResumo();
  if (!id) return null;
  if (!credencialGoogle()) return { ok: false, erro: "Conta de serviço do Google não configurada." };
  const aba = otica.resumoLtv?.aba || "RESUMO DO MÊS";
  try {
    const valores = await lerIntervalo(id, `'${aba}'!A1:Z80`, "FORMATTED_VALUE");
    return { ok: true, ...lerAbaResumo(valores) };
  } catch (e) {
    const msg = String(e instanceof Error ? e.message : e);
    return {
      ok: false,
      erro: /\b(403|404)\b/.test(msg)
        ? "Sem acesso à planilha de resumo. Compartilhe a planilha com a conta de serviço (leitor)."
        : "Não foi possível ler a planilha de resumo agora.",
    };
  }
}
