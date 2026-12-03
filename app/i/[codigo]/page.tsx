import { redirect } from "next/navigation";
import { otica } from "@/config/otica";
import { banco } from "@/nucleo/db";
import LeadForm from "@/components/LeadForm";
import { Depoimentos, Faq, Lojas, nomesLojas, Rodape, Topo } from "@/components/Secoes";

export const dynamic = "force-dynamic";

export default async function PaginaIndicado({ params }: { params: Promise<{ codigo: string }> }) {
  const { codigo } = await params;
  const indicador = await banco().leadPorCodigo(decodeURIComponent(codigo).toUpperCase());
  if (!indicador) redirect("/");
  const primeiro = indicador.nome.split(" ")[0];
  const o = otica.ofertaIndicado;
  return (
    <>
      <Topo />
      <section className="hero">
        <div className="container">
          <div>
            <span className="selo">Você chegou por indicação de {primeiro}</span>
            <h1>{o.titulo}</h1>
            <p className="sub">{o.subtitulo}</p>
            <ul className="beneficios">
              {otica.ofertaPrincipal.beneficios.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="cartao" id="voucher">
            <h2>Garanta sua condição</h2>
            <p className="leve">Preencha e a loja chama você no WhatsApp para agendar.</p>
            <LeadForm lojas={nomesLojas} cta={o.cta} refCodigo={indicador.codigo} />
          </div>
        </div>
      </section>
      <Depoimentos />
      <Lojas />
      <Faq />
      <Rodape />
    </>
  );
}
