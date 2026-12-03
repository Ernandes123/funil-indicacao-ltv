// Funções puras (testadas em tests/util.test.ts)

/** Normaliza telefone brasileiro para só dígitos com 55. Retorna null se inválido. */
export function normalizarTelefone(entrada: string | null | undefined): string | null {
  if (!entrada) return null;
  let d = String(entrada).replace(/\D/g, "");
  d = d.replace(/^0+/, "");
  if (d.length === 10 || d.length === 11) d = "55" + d;
  if (!(d.startsWith("55") && (d.length === 12 || d.length === 13))) return null;
  return d;
}

/** Chave de comparação: DDD + últimos 8 dígitos (ignora o 9º dígito digitado ou não). */
export function chaveTelefone(tel: string | null | undefined): string | null {
  const n = normalizarTelefone(tel);
  if (!n) return null;
  return n.slice(2, 4) + n.slice(-8);
}

const ALFABETO = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sem 0/O/1/I

export function aleatorio(n: number): string {
  let s = "";
  const bytes = crypto.getRandomValues(new Uint8Array(n));
  for (const b of bytes) s += ALFABETO[b % ALFABETO.length];
  return s;
}

/** Código do link único: primeiro nome (até 6 letras) + 3 caracteres. Ex.: MARIA7K2 */
export function gerarCodigo(nome: string): string {
  const primeiro = (nome || "")
    .trim()
    .split(/\s+/)[0]
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zA-Z]/g, "")
    .toUpperCase()
    .slice(0, 6);
  return (primeiro || "AMIGO") + aleatorio(3);
}

export function gerarCodigoVoucher(percentual: number): string {
  return `VALE${percentual}-${aleatorio(6)}`;
}

const MEIO_DIA = 12 * 3600000;

export function somarDias(data: Date, dias: number): Date {
  return new Date(data.getTime() + dias * 86400000);
}

/**
 * Lê datas comuns de planilha: 25/12/2026, 25/12/26, 2026-12-25, serial do Sheets.
 * Data sem hora vira 12:00 UTC (9h em Brasília), para não cair no dia anterior ao mostrar no fuso do Brasil.
 */
export function lerData(valor: unknown): Date | null {
  if (valor === null || valor === undefined || valor === "") return null;
  if (typeof valor === "number") {
    const ms = Date.UTC(1899, 11, 30) + valor * 86400000;
    return new Date(Number.isInteger(valor) ? ms + MEIO_DIA : ms);
  }
  const s = String(valor).trim();
  let m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
  if (m) {
    const ano = m[3].length === 2 ? 2000 + Number(m[3]) : Number(m[3]);
    return new Date(Date.UTC(ano, Number(m[2]) - 1, Number(m[1]), 12));
  }
  m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12));
  return null;
}

export function linkWhatsApp(telefone: string, texto: string): string {
  return `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;
}

export function formatarTelefone(t: string): string {
  const d = t.startsWith("55") ? t.slice(2) : t;
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return t;
}

export function formatarData(iso: string | null | undefined): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
}
