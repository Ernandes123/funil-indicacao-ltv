import { otica } from "@/config/otica";
import LeadForm from "@/components/LeadForm";
import { Depoimentos, Faq, Lojas, nomesLojas, Rodape, Topo } from "@/components/Secoes";

export default function Oferta() {
  const o = otica.ofertaPrincipal;
  return (
    <>
      <Topo />
      <section className="hero">
        <div className="container">
          <div>
            <span className="selo">{o.selo}</span>
            <h1>{o.titulo}</h1>
            <p className="sub">{o.subtitulo}</p>
            <ul className="beneficios">
              {o.beneficios.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
          <div className="cartao" id="voucher">
            <h2>Garanta seu voucher</h2>
            <p className="leve">Preencha e nossa equipe chama você no WhatsApp.</p>
            <LeadForm lojas={nomesLojas} cta={o.cta} />
          </div>
        </div>
      </section>

      <section className="bloco">
        <div className="container">
          <h2>Indique amigos e ganhe {otica.recompensa.percentual}% de desconto</h2>
          <div className="grade3 passos">
            <div className="caixa">
              <h3>Cadastre-se</h3>
              <p>Você recebe um link só seu na hora.</p>
            </div>
            <div className="caixa">
              <h3>Compartilhe</h3>
              <p>Seu amigo ganha um {otica.ofertaIndicado.titulo.charAt(0).toLowerCase() + otica.ofertaIndicado.titulo.slice(1)}.</p>
            </div>
            <div className="caixa">
              <h3>Ganhe</h3>
              <p>Quando ele comprar, você ganha {otica.recompensa.descricao}. Sem limite.</p>
            </div>
          </div>
        </div>
      </section>

      <Depoimentos />
      <Lojas />
      <Faq />
      <section className="bloco centro">
        <div className="container estreito">
          <a className="botao" href="#voucher">{o.cta}</a>
        </div>
      </section>
      <Rodape />
    </>
  );
}
