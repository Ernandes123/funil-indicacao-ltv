import "server-only";
import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "crypto";
import { modoDemo } from "./db";

export const COOKIE_PAINEL = "painel_sessao";

export function senhaPainel(): string | null {
  return process.env.PAINEL_SENHA || (modoDemo ? "demo123" : null);
}

export function tokenDaSenha(senha: string) {
  return createHash("sha256").update(`painel:${senha}:${process.env.PAINEL_SEGREDO || "ltv"}`).digest("hex");
}

export function senhaConfere(tentativa: string): boolean {
  const s = senhaPainel();
  if (!s) return false;
  const a = Buffer.from(tokenDaSenha(tentativa));
  const b = Buffer.from(tokenDaSenha(s));
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function logado(): Promise<boolean> {
  const s = senhaPainel();
  if (!s) return false;
  const c = (await cookies()).get(COOKIE_PAINEL)?.value;
  return c === tokenDaSenha(s);
}
