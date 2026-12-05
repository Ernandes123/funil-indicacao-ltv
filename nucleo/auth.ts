import "server-only";
import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "crypto";
import { modoDemo } from "./db";

export const COOKIE_PAINEL = "painel_sessao";

export type Papel = "otica" | "ltv";

/** Senha da ótica (cliente): vê indicações, vouchers e cadastros. */
export function senhaPainel(): string | null {
  return process.env.PAINEL_SENHA || (modoDemo ? "demo123" : null);
}

/** Senha só da LTV: vê tudo da ótica e também o resumo do mês dos agendamentos. */
export function senhaLtv(): string | null {
  return process.env.PAINEL_SENHA_LTV || (modoDemo ? "ltv123" : null);
}

export function tokenDaSenha(senha: string) {
  return createHash("sha256").update(`painel:${senha}:${process.env.PAINEL_SEGREDO || "ltv"}`).digest("hex");
}

function igual(a: string, b: string) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Papel da senha digitada (a da LTV tem prioridade se as duas forem iguais). */
export function papelDaSenha(tentativa: string): Papel | null {
  const t = tokenDaSenha(tentativa);
  const ltv = senhaLtv();
  if (ltv && igual(t, tokenDaSenha(ltv))) return "ltv";
  const s = senhaPainel();
  if (s && igual(t, tokenDaSenha(s))) return "otica";
  return null;
}

export function senhaConfere(tentativa: string): boolean {
  return papelDaSenha(tentativa) !== null;
}

export async function papel(): Promise<Papel | null> {
  const c = (await cookies()).get(COOKIE_PAINEL)?.value;
  if (!c) return null;
  const ltv = senhaLtv();
  if (ltv && igual(c, tokenDaSenha(ltv))) return "ltv";
  const s = senhaPainel();
  if (s && igual(c, tokenDaSenha(s))) return "otica";
  return null;
}

export async function logado(): Promise<boolean> {
  return (await papel()) !== null;
}
