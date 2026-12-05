import "server-only";
import { otica } from "@/config/otica";
import { credencialGoogle, lerIntervalo } from "./sheets";
import { linhasParaResumo, type LinhaResumo } from "./resumo";

export const MESES = [
  "JANEIRO", "FEVEREIRO", "MARÇO", "ABRIL", "MAIO", "JUNHO",
  "JULHO", "AGOSTO", "SETEMBRO", "OUTUBRO", "NOVEMBRO", "DEZEMBRO",
] as const;

/** Id da planilha de agendamentos: variável AGENDAMENTOS_SHEET_ID ou config do cliente. */
export function planilhaAgendamentos(): string | null {
  return process.env.AGENDAMENTOS_SHEET_ID?.trim() || otica.agendamentos?.planilhaId || null;
}

export function mesAtual(agora = new Date()): string {
  const n = Number(new Intl.DateTimeFormat("pt-BR", { month: "numeric", timeZone: "America/Sao_Paulo" }).format(agora));
  return MESES[n - 1];
}

export type ResumoMes =
  | { ok: true; mes: string; linhas: LinhaResumo[] }
  | { ok: false; mes: string; erro: string };

/** Lê o "resumo do mês" (colunas L a O, a partir da linha 10) da aba do mês. */
export async function lerResumoDoMes(mes: string): Promise<ResumoMes | null> {
  const id = planilhaAgendamentos();
  if (!id) return null;
  if (!credencialGoogle()) return { ok: false, mes, erro: "Conta de serviço do Google não configurada." };
  try {
    const valores = await lerIntervalo(id, `'${mes}'!L10:O30`, "FORMATTED_VALUE");
    return { ok: true, mes, linhas: linhasParaResumo(valores) };
  } catch (e) {
    const msg = String(e instanceof Error ? e.message : e);
    const semAcesso = /\b(403|404)\b/.test(msg);
    return {
      ok: false,
      mes,
      erro: semAcesso
        ? "Sem acesso à planilha de agendamentos. Compartilhe a planilha com a conta de serviço (leitor)."
        : "Não foi possível ler a planilha de agendamentos agora.",
    };
  }
}
