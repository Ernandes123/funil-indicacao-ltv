import { NextResponse } from "next/server";
import { COOKIE_PAINEL, senhaConfere, tokenDaSenha } from "@/nucleo/auth";

export async function POST(req: Request) {
  const f = await req.formData();
  const senha = String(f.get("senha") ?? "");
  if (!senhaConfere(senha)) return NextResponse.redirect(new URL("/painel/login?erro=1", req.url), 303);
  const r = NextResponse.redirect(new URL("/painel", req.url), 303);
  r.cookies.set(COOKIE_PAINEL, tokenDaSenha(senha), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return r;
}
