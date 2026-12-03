import { NextResponse } from "next/server";
import { cadastrar, ErroCadastro } from "@/nucleo/regras";

export async function POST(req: Request) {
  try {
    const b = await req.json();
    const rastreio: Record<string, string> = {};
    if (b.rastreio && typeof b.rastreio === "object") {
      for (const [k, v] of Object.entries(b.rastreio)) rastreio[String(k).slice(0, 30)] = String(v).slice(0, 300);
    }
    rastreio.user_agent = (req.headers.get("user-agent") ?? "").slice(0, 300);
    const lead = await cadastrar({
      nome: String(b.nome ?? ""),
      telefone: String(b.telefone ?? ""),
      email: b.email ? String(b.email) : undefined,
      loja: b.loja ? String(b.loja) : undefined,
      ref: b.ref ? String(b.ref) : undefined,
      aceite: b.aceite === true,
      rastreio,
    });
    return NextResponse.json({ codigo: lead.codigo });
  } catch (e) {
    if (e instanceof ErroCadastro) return NextResponse.json({ erro: e.message }, { status: 400 });
    console.error(e);
    return NextResponse.json({ erro: "Erro ao salvar. Tente de novo." }, { status: 500 });
  }
}
