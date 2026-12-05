// Conversão do bloco "RESUMO DO MÊS" da planilha de agendamentos em linhas para o painel.
// Sem dependências de servidor, para poder testar.

export type Situacao = "otimo" | "bom" | "abaixo" | null;
export type LinhaResumo = { rotulo: string; resultado: string; referencia: string; situacao: Situacao; textoSituacao: string };

const txt = (v: unknown) => (v === undefined || v === null ? "" : String(v)).trim();

export function situacaoDe(texto: string): Situacao {
  const t = texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase();
  if (!t) return null;
  if (t.includes("OTIMO")) return "otimo";
  if (t.includes("ABAIXO") || t.includes("RUIM")) return "abaixo";
  if (t.includes("BOM")) return "bom";
  return null;
}

/** Recebe as linhas de L10:O… (a 1ª é o cabeçalho) e devolve até a primeira linha vazia. */
export function linhasParaResumo(valores: unknown[][]): LinhaResumo[] {
  const linhas: LinhaResumo[] = [];
  const inicio = txt(valores[0]?.[0]).toUpperCase().includes("RESUMO") ? 1 : 0;
  for (const v of valores.slice(inicio)) {
    const rotulo = txt(v[0]).replace(/\s*\(digite aqui\)\s*/i, "").trim();
    if (!rotulo) break;
    const textoSituacao = txt(v[3]);
    linhas.push({ rotulo, resultado: txt(v[1]) || "—", referencia: txt(v[2]), situacao: situacaoDe(textoSituacao), textoSituacao });
  }
  return linhas;
}
