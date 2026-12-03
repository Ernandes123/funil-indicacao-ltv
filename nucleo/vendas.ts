// Funções puras de leitura e cruzamento de vendas (testadas em tests/)
import { chaveTelefone, lerData } from "./util.ts";

export type Venda = { telefone: string; data: Date | null };
type LeadMin = { id: string; telefone: string; created_at: string; status: string };

const COL_TELEFONE = /(telefone|whats|celular|fone|contato)/i;
const COL_DATA = /^\s*data/i;

/** Converte as linhas da aba em vendas. O cabeçalho é a primeira linha (até a 10ª) com coluna de telefone. */
export function linhasParaVendas(linhas: unknown[][]): Venda[] {
  const iCab = linhas.slice(0, 10).findIndex((l) => l.some((c) => COL_TELEFONE.test(String(c ?? ""))));
  if (iCab < 0) throw new Error("Não achei a coluna de telefone/WhatsApp na aba de vendas.");
  const cab = linhas[iCab].map((c) => String(c ?? ""));
  const iTel = cab.findIndex((c) => COL_TELEFONE.test(c));
  const iData = cab.findIndex((c) => COL_DATA.test(c));
  return linhas
    .slice(iCab + 1)
    .filter((l) => l[iTel])
    .map((l) => ({ telefone: String(l[iTel]), data: iData >= 0 ? lerData(l[iData]) : null }));
}

/**
 * Quais cadastros compraram: o telefone bate (DDD + 8 últimos dígitos) e a venda não é
 * anterior ao cadastro (1 dia de tolerância). Venda sem data conta.
 */
export function comprasQualificadas<L extends LeadMin>(leads: L[], vendas: Venda[]): { lead: L; data: Date | null }[] {
  const porChave = new Map<string, (Date | null)[]>();
  for (const v of vendas) {
    const k = chaveTelefone(v.telefone);
    if (k) porChave.set(k, [...(porChave.get(k) ?? []), v.data]);
  }
  const res: { lead: L; data: Date | null }[] = [];
  for (const l of leads) {
    if (l.status === "comprou") continue;
    const datas = porChave.get(chaveTelefone(l.telefone) ?? "");
    if (!datas) continue;
    const limite = new Date(l.created_at).getTime() - 86400000;
    const valida = datas.find((d) => d === null || d.getTime() >= limite);
    if (valida !== undefined) res.push({ lead: l, data: valida });
  }
  return res;
}
