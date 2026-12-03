import { NextResponse } from "next/server";
import { sincronizarPlanilha } from "@/nucleo/sync";

export const dynamic = "force-dynamic";

// Chamado pela Vercel Cron (vercel.json). A Vercel envia "Authorization: Bearer <CRON_SECRET>".
export async function GET(req: Request) {
  const segredo = process.env.CRON_SECRET;
  if (!segredo || req.headers.get("authorization") !== `Bearer ${segredo}`) {
    return NextResponse.json({ erro: "não autorizado" }, { status: 401 });
  }
  try {
    return NextResponse.json(await sincronizarPlanilha());
  } catch (e) {
    return NextResponse.json({ erro: (e as Error).message }, { status: 500 });
  }
}
