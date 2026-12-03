import { otica } from "@/config/otica";

export function Topo() {
  return (
    <header className="topo">
      <div className="container">
        <div className="marca">{otica.logoUrl ? <img src={otica.logoUrl} alt={otica.nome} /> : otica.nome}</div>
        <small>{otica.cidade}</small>
      </div>
    </header>
  );
}

export function Depoimentos() {
  return (
    <section className="bloco">
      <div className="container">
        <h2>Quem já comprou recomenda</h2>
        <div className="grade3">
          {otica.depoimentos.map((d) => (
            <div className="caixa" key={d.nome}>
              <p>“{d.texto}”</p>
              <h3 style={{ marginTop: 12, fontSize: 15 }}>
                {d.nome} <span style={{ fontWeight: 400, color: "#5b6670" }}>· {d.loja}</span>
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Lojas() {
  return (
    <section className="bloco faixa">
      <div className="container">
        <h2>Nossas lojas</h2>
        <div className="grade2">
          {otica.lojas.map((l) => (
            <div className="caixa" key={l.nome}>
              <h3>{l.nome}</h3>
              <p>{l.endereco}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="bloco">
      <div className="container estreito">
        <h2>Perguntas frequentes</h2>
        {otica.faq.map((f) => (
          <details key={f.p}>
            <summary>{f.p}</summary>
            <p>{f.r}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Rodape() {
  return (
    <footer className="rodape">
      <div className="container">
        <a href="/regulamento">Regulamento</a>
        <a href="/privacidade">Política de privacidade</a>
        <p style={{ margin: "12px 0 0" }}>© {new Date().getFullYear()} {otica.nome}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

export const nomesLojas = otica.lojas.map((l) => l.nome);
