// Conversão da aba "RESUMO DO MÊS" da planilha de resumo da LTV em dados para o painel.
// Sem dependências de servidor, para poder testar.

export type Situacao = "otimo" | "bom" | "abaixo" | null;
export type LinhaResumo = { rotulo: string; resultado: string; referencia: string; situacao: Situacao; textoSituacao: string };
export type ResumoAno = { cabecalho: string[]; linhas: string[][]; total: string[] | null };
export type ResumoPlanilha = { mes: string; linhas: LinhaResumo[]; ano: ResumoAno | null };

const txt = (v: unknown) => (v === undefined || v === null ? "" : String(v)).trim();
const sem = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase();

export function situacaoDe(texto: string): Situacao {
  const t = sem(texto);
  if (!t) return null;
  if (t.includes("OTIMO")) return "otimo";
  if (t.includes("ABAIXO") || t.includes("RUIM")) return "abaixo";
  if (t.includes("BOM")) return "bom";
  return null;
}

/** Linhas do quadro (rótulo, resultado, referência, situação) até a primeira linha vazia. */
export function linhasParaResumo(valores: unknown[][]): LinhaResumo[] {
  const linhas: LinhaResumo[] = [];
  const inicio = sem(txt(valores[0]?.[0])).includes("RESUMO") ? 1 : 0;
  for (const v of valores.slice(inicio)) {
    const rotulo = txt(v[0]).replace(/\s*\(digite aqui\)\s*/i, "").trim();
    if (!rotulo) break;
    const textoSituacao = txt(v[3]);
    linhas.push({ rotulo, resultado: txt(v[1]) || "—", referencia: txt(v[2]), situacao: situacaoDe(textoSituacao), textoSituacao });
  }
  return linhas;
}

/** Lê a aba inteira: mês escolhido (célula dourada), quadro do mês e tabela do ano. */
export function lerAbaResumo(valores: unknown[][]): ResumoPlanilha {
  const col0 = valores.map((v) => sem(txt(v?.[0])));
  const iMes = col0.findIndex((t) => t.startsWith("MES DO RESUMO"));
  const mes = iMes >= 0 ? txt(valores[iMes][1]) : "";
  const iQuadro = col0.findIndex((t) => t === "RESUMO DO MES");
  const linhas = iQuadro >= 0 ? linhasParaResumo(valores.slice(iQuadro)) : [];

  let ano: ResumoAno | null = null;
  const iAno = col0.findIndex((t) => t === "MES");
  if (iAno >= 0) {
    const cabecalho = (valores[iAno] ?? []).map(txt);
    const n = cabecalho.length;
    const linhasAno: string[][] = [];
    let total: string[] | null = null;
    for (const v of valores.slice(iAno + 1)) {
      const r = Array.from({ length: n }, (_, i) => txt(v?.[i]));
      if (!r[0]) break;
      if (sem(r[0]) === "TOTAL") { total = r; break; }
      // só meses com algum movimento (leads, investimento ou agendamentos)
      const temDado = r.slice(1).some((c) => c && !/^(R\$\s*)?0([,.]0+)?%?$/.test(c));
      if (temDado) linhasAno.push(r);
    }
    ano = { cabecalho, linhas: linhasAno, total };
  }
  return { mes, linhas, ano };
}
