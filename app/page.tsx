import { otica } from "@/config/otica";
import LeadForm from "@/components/LeadForm";
import Animacoes from "@/components/Animacoes";
import { Depoimentos, FaixaVagas, FaixaVoucher, Faq, Lentes, Lojas, nomesLojas, Numeros, Rodape, SeloVagas, Topo, Vitrine, FotoDestaque } from "@/components/Secoes";

export default function Oferta() {
  const o = otica.ofertaPrincipal;
  return (
    <>
      <FaixaVagas />
      <Topo />
      <section className="hero">
        <div className="aurora" aria-hidden="true"><span /><span /><span /></div>
        <div className="container">
          <div className="hero-txt">
            <span className="selo entrar" style={{ animationDelay: "0ms" }}>{o.selo}</span>
            <h1 className="entrar" style={{ animationDelay: "90ms" }}>{o.titulo}</h1>
            <p className="sub entrar" style={{ animationDelay: "180ms" }}>{o.subtitulo}</p>
            <ul className="beneficios">
              {o.beneficios.map((b, i) => (
                <li className="entrar" style={{ animationDelay: `${270 + i * 80}ms` }} key={b}>{b}</li>
              ))}
            </ul>
            <div className="cta-linha hero-cta entrar" style={{ animationDelay: "500ms" }}>
              <a className="botao brilho" href="#voucher">{o.cta}</a>
              {otica.escassez?.destaqueBotao && <span className="chip-desconto claro">{otica.escassez.destaqueBotao}</span>}
            </div>
          </div>
          <div className="entrar" style={{ animationDelay: "200ms" }}>
            <FotoDestaque />
          </div>
        </div>
      </section>

      <Numeros />
      <Vitrine />
      <Lentes />
      <FaixaVoucher />

      <section className="bloco">
        <div className="container">
          <span className="rotulo revelar">Programa de indicação</span>
          <h2 className="revelar">Indique amigos e ganhe {otica.recompensa.percentual}% de desconto</h2>
          <div className="grade3 passos">
            <div className="caixa revelar">
              <h3>Cadastre-se</h3>
              <p>Você recebe um link só seu na hora.</p>
            </div>
            <div className="caixa revelar" style={{ transitionDelay: "90ms" }}>
              <h3>Compartilhe</h3>
              <p>Seu amigo ganha um {otica.ofertaIndicado.titulo.charAt(0).toLowerCase() + otica.ofertaIndicado.titulo.slice(1)}.</p>
            </div>
            <div className="caixa revelar" style={{ transitionDelay: "180ms" }}>
              <h3>Ganhe</h3>
              <p>Quando ele comprar, você ganha {otica.recompensa.descricao}. Sem limite.</p>
            </div>
          </div>
        </div>
      </section>

      <Depoimentos />
      <Lojas />
      <Faq />
      <section className="form-final" id="voucher">
        <div className="container">
          <div className="cartao revelar">
            <h2>Aproveite agora mesmo as melhores ofertas!</h2>
            <p className="leve">Complete o cadastro e receba seu voucher de desconto. Simples, rápido e vantajoso.</p>
            <SeloVagas />
            <LeadForm lojas={nomesLojas} cta={o.cta} destaque={otica.escassez?.destaqueBotao} />
          </div>
          <div className="revelar form-foto">
            <FotoDestaque variante="form" />
          </div>
        </div>
      </section>
      <Rodape />
      <Animacoes />
    </>
  );
}
