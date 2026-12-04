import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { otica } from "@/config/otica";
import { banco } from "@/nucleo/db";
import CompartilharLink from "@/components/CompartilharLink";
import { Faq, Rodape, Topo } from "@/components/Secoes";

export const dynamic = "force-dynamic";

export default async function Obrigado({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  const lead = c ? await banco().leadPorCodigo(c.toUpperCase()) : null;
  if (!lead) redirect("/");
  const indicador = lead.indicado_por ? await banco().leadPorCodigo(lead.indicado_por) : null;
  const h = await headers();
  const base = process.env.SITE_URL || `${h.get("x-forwarded-proto") ?? "https"}://${h.get("host")}`;
  const link = `${base}/i/${lead.codigo}`;
  const primeiro = lead.nome.split(" ")[0];
  const loja = otica.lojas.find((l) => l.nome === lead.loja) ?? otica.lojas[0];
  const mensagem = `Oi! Eu fiz meu cadastro na ${otica.nome} e recebi um link de indicação para compartilhar com alguém. Estou te mandando porque achei que pode valer a pena para você também. Se quiser acessar essa condição especial, entra por aqui: ${link}`;
  const r = otica.recompensa;

  return (
    <>
      <Topo />
      <section className="hero">
        <div className="aurora" aria-hidden="true"><span /><span /><span /></div>
        <div className="container" style={{ gridTemplateColumns: "1fr" }}>
          <div className="estreito centro">
            <span className="selo">
              {indicador ? `Cadastro confirmado · Você foi indicado por ${indicador.nome.split(" ")[0]}` : "Cadastro confirmado"}
            </span>
            <h1>Parabéns, {primeiro}!</h1>
            <p className="sub">
              A {loja?.nome ?? "loja"} vai chamar você no WhatsApp para confirmar o atendimento.
            </p>
          </div>
        </div>
      </section>

      <section className="bloco">
        <div className="container estreito">
          <div className="cartao">
            <h2>Ganhe {r.percentual}% de desconto indicando amigos</h2>
            <p className="leve">
              Este é o seu link. Cada amigo que comprar por ele ganha {otica.ofertaIndicado.titulo.charAt(0).toLowerCase() + otica.ofertaIndicado.titulo.slice(1)}, e você ganha{" "}
              <b>{r.descricao}</b>. Sem limite de indicações.
            </p>
            <CompartilharLink link={link} mensagem={mensagem} />
            <p className="leve" style={{ marginTop: 14, marginBottom: 0 }}>{r.regra}</p>
          </div>
          {loja && (
            <p className="centro" style={{ marginTop: 20 }}>
              Quer adiantar? <a href={`https://wa.me/${loja.whatsapp}`}>Fale com a {loja.nome} no WhatsApp</a>
            </p>
          )}
        </div>
      </section>
      <Faq />
      <Rodape />
    </>
  );
}
