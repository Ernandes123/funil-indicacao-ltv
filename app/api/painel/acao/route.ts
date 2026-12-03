import { NextResponse } from "next/server";
import { logado } from "@/nucleo/auth";
import { banco } from "@/nucleo/db";
import { registrarCompra } from "@/nucleo/regras";
import { sincronizarPlanilha } from "@/nucleo/sync";

function voltar(req: Request, msg: string, tipo: "ok" | "erro" = "ok") {
  return NextResponse.redirect(new URL(`/painel?${tipo}=${encodeURIComponent(msg)}`, req.url), 303);
}

export async function POST(req: Request) {
  if (!(await logado())) return NextResponse.redirect(new URL("/painel/login", req.url), 303);
  const f = await req.formData();
  const acao = String(f.get("acao") ?? "");
  const id = String(f.get("id") ?? "");
  const db = banco();
  try {
    if (acao === "sync") {
      const r = await sincronizarPlanilha();
      return voltar(req, `Planilha lida: ${r.vendasLidas} vendas, ${r.comprasNovas} compras novas de cadastrados, ${r.vouchersGerados} vouchers gerados.`);
    }
    if (acao === "compra") {
      const lead = (await db.listarLeads()).find((l) => l.id === id);
      if (!lead) return voltar(req, "Cadastro não encontrado.", "erro");
      const v = await registrarCompra(lead);
      return voltar(req, v ? `Compra registrada. Voucher ${v.codigo} gerado para quem indicou.` : "Compra registrada.");
    }
    if (acao === "usado") {
      await db.atualizarVoucher(id, { status: "usado", usado_em: new Date().toISOString() });
      return voltar(req, "Voucher marcado como usado.");
    }
    return voltar(req, "Ação desconhecida.", "erro");
  } catch (e) {
    return voltar(req, (e as Error).message, "erro");
  }
}
