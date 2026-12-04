import { redirect } from "next/navigation";
import { otica } from "@/config/otica";
import { banco } from "@/nucleo/db";
import LeadForm from "@/components/LeadForm";
import Animacoes from "@/components/Animacoes";
import { Depoimentos, FaixaVagas, Faq, Lentes, Lojas, nomesLojas, Numeros, Rodape, SeloVagas, Topo, Vitrine } from "@/components/Secoes";

export const dynamic = "force-dynamic";

export default async function PaginaIndicado({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  const indicador = await banco().leadPorCodigo(decodeURIComponent(codigo).toUpperCase());
  if (!indicador) redirect("/");
  const primeiro = indicador.nome.split(" ")[0];
  const o = otica.ofertaIndicado;
  return (
    <>
      <FaixaVagas />
      <Topo />
      <section className="hero">
        <div className="aurora" aria-hidden="true"><span /><span /><span /></div>
        <div className="container">
          <div className="hero-txt">
            <span className="selo entrar">Você chegou por indicação de {primeiro}</span>
            <h1 className="entrar" style={{ animationDelay: "90ms" }}>{o.titulo}</h1>
            <p className="sub entrar" style={{ animationDelay: "180ms" }}>{o.subtitulo}</p>
            <ul className="beneficios">
              {otica.ofertaPrincipal.beneficios.map((b) => (
                <li className="entrar" style={{ animationDelay: "270ms" }} key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="cartao entrar" style={{ animationDelay: "200ms" }} id="voucher">
            <h2>Garanta sua condição</h2>
            <p className="leve">Preencha e a loja chama você no WhatsApp para agendar.</p>
            <SeloVagas />
            <LeadForm lojas={nomesLojas} cta={o.cta} refCodigo={indicador.codigo} destaque={otica.escassez?.destaqueBotao} />
          </div>
        </div>
      </section>
      <Numeros />
      <Vitrine />
      <Lentes />
      <Depoimentos />
      <Lojas />
      <Faq />
      <Rodape />
      <Animacoes />
    </>
  );
}
