import { NextResponse } from "next/server";
import { COOKIE_PAINEL } from "@/nucleo/auth";

export async function POST(req: Request) {
  const r = NextResponse.redirect(new URL("/painel/login", req.url), 303);
  r.cookies.delete(COOKIE_PAINEL);
  return r;
}
