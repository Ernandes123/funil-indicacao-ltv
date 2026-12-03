import { NextResponse } from "next/server";
import { logado } from "@/nucleo/auth";
import { banco } from "@/nucleo/db";
import { linkAvisoManual } from "@/nucleo/whatsapp";

// Marca o voucher como avisado e abre o WhatsApp com a mensagem pronta.
export async function GET(req: Request) {
  if (!(await logado())) return NextResponse.redirect(new URL("/painel/login", req.url), 303);
  const id = new URL(req.url).searchParams.get("id") ?? "";
  const db = banco();
  const v = (await db.listarVouchers()).find((x) => x.id === id);
  if (!v) return NextResponse.redirect(new URL("/painel?erro=Voucher+não+encontrado", req.url), 303);
  const leads = await db.listarLeads();
  const indicador = leads.find((l) => l.id === v.lead_id)!;
  const indicado = leads.find((l) => l.id === v.indicado_lead_id);
  if (!v.notificado_em) await db.atualizarVoucher(v.id, { notificado_em: new Date().toISOString() });
  return NextResponse.redirect(linkAvisoManual(indicador, indicado, v), 303);
}
