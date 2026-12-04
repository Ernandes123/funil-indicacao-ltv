import { otica } from "@/config/otica";

export function FaixaVagas() {
  const e = otica.escassez;
  if (!e || !e.vagas) return null;
  const texto = e.faixa.replace("{vagas}", String(e.vagas));
  const item = (
    <>
      <span className="ponto" aria-hidden="true" />
      <b>{texto}</b>
      <span className="sep" aria-hidden="true">•</span>
      <span>{e.destaqueBotao}</span>
      <span className="sep" aria-hidden="true">•</span>
    </>
  );
  return (
    <div className="faixa-vagas" role="status">
      <a href="#voucher" className="faixa-trilho">
        <span className="faixa-item">{item}</span>
        <span className="faixa-item" aria-hidden="true">{item}</span>
        <span className="faixa-item" aria-hidden="true">{item}</span>
        <span className="faixa-item" aria-hidden="true">{item}</span>
      </a>
    </div>
  );
}

export function Topo({ cta = true }: { cta?: boolean }) {
  const e = otica.escassez;
  const aviso = e?.vagas && e.cabecalho ? e.cabecalho.replace("{vagas}", String(e.vagas)) : "";
  return (
    <header className="topo">
      <div className="container">
        <div className="marca">{otica.logoUrl ? <img src={otica.logoUrl} alt={otica.nome} /> : otica.nome}</div>
        {cta ? (
          <div className="topo-cta">
            {aviso && (
              <span className="topo-aviso">
                <span className="ponto" aria-hidden="true" />
                {aviso.split(String(e.vagas)).map((t, i, a) => (i < a.length - 1 ? <span key={i}>{t}<b>{e.vagas}</b></span> : <span key={i}>{t}</span>))}
              </span>
            )}
            <a className="botao topo-botao" href="#voucher">{otica.ofertaPrincipal.cta}</a>
          </div>
        ) : (
          <small>{otica.cidade}</small>
        )}
      </div>
    </header>
  );
}

export function FotoDestaque({ variante = "topo" }: { variante?: "topo" | "form" }) {
  const foto = variante === "topo" ? otica.fotos?.topo : otica.fotos?.formulario;
  if (foto) {
    return (
      <div className={`foto-recorte v-${variante}`}>
        <span className="halo" aria-hidden="true" />
        <img src={foto} alt="Cliente usando óculos" fetchPriority={variante === "topo" ? "high" : "auto"} loading={variante === "topo" ? "eager" : "lazy"} />
      </div>
    );
  }
  const imgs = (otica.vitrine ?? []).flatMap((v) => v.imagens).slice(0, 5);
  return (
    <div className={`colagem v-${variante}`} aria-hidden="true">
      <span className="anel a1" />
      <span className="anel a2" />
      {imgs.map((src, i) => (
        <img key={src} src={src} alt="" className={`peca p${i + 1}`} />
      ))}
    </div>
  );
}

export function SeloVagas() {
  const e = otica.escassez;
  if (!e || !e.vagas) return null;
  return (
    <div className="medidor" aria-label={e.faixa.replace("{vagas}", String(e.vagas))}>
      <div className="medidor-txt">
        <span className="ponto" aria-hidden="true" />
        <span>
          Restam <b>{e.vagas} vagas</b> nesta condição
        </span>
      </div>
      <div className="medidor-barra"><span /></div>
    </div>
  );
}

export function Depoimentos() {
  return (
    <section className="bloco">
      <div className="container">
        <span className="rotulo revelar">Depoimentos</span>
        <h2 className="revelar">Quem já comprou recomenda</h2>
        <div className="grade3">
          {otica.depoimentos.map((d, i) => (
            <div className="caixa depo revelar" style={{ transitionDelay: `${i * 90}ms` }} key={d.nome}>
              <div className="estrelas" aria-label="5 estrelas">★★★★★</div>
              <p>“{d.texto}”</p>
              <div className="autor">
                <span className="avatar" aria-hidden="true">{d.nome.charAt(0)}</span>
                <span>
                  <b>{d.nome}</b>
                  <small>{d.loja}</small>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Numeros() {
  const n = otica.numeros ?? [];
  if (!n.length) return null;
  return (
    <section className="numeros">
      <div className="container">
        {n.map((x, i) => (
          <div className="numero revelar" style={{ transitionDelay: `${i * 100}ms` }} key={x.rotulo}>
            <b>{x.valor}</b>
            <span>{x.rotulo}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Vitrine() {
  const v = otica.vitrine ?? [];
  if (!v.length) return null;
  return (
    <section className="bloco">
      <div className="container">
        <span className="rotulo revelar">Nossa vitrine</span>
        <h2 className="revelar">Qualidade e variedade para o seu estilo</h2>
        <div className="vitrine">
          {v.map((c, i) => (
            <div className="produto revelar" style={{ transitionDelay: `${i * 90}ms` }} key={c.titulo}>
              <div className={`produto-img n${Math.min(c.imagens.length, 3)}`}>
                {c.imagens.map((src, k) => (
                  <img key={src} src={src} alt={`${c.titulo} modelo ${k + 1}`} loading="lazy" style={{ animationDelay: `${k * 4 + i * 0.7}s` }} />
                ))}
              </div>
              <h3>{c.titulo}</h3>
              <p>{c.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Lentes() {
  const l = otica.lentes ?? [];
  if (!l.length) return null;
  return (
    <section className="bloco faixa">
      <div className="container">
        <span className="rotulo revelar">Lentes</span>
        <h2 className="revelar">Lentes certas para a sua rotina</h2>
        <div className="grade4">
          {l.map((x, i) => (
            <div className="caixa lente revelar" style={{ transitionDelay: `${i * 90}ms` }} key={x.titulo}>
              <span className="icone" aria-hidden="true">
                <svg viewBox="0 0 48 24" width="44" height="22" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><rect x="3" y="5" width="17" height="14" rx="6" /><rect x="28" y="5" width="17" height="14" rx="6" /><path d="M20 10q4-4 8 0" /></svg>
              </span>
              <h3>{x.titulo}</h3>
              <p>{x.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaixaVoucher() {
  const e = otica.escassez;
  return (
    <section className="faixa-voucher">
      <div className="container">
        <div className="revelar">
          <h2>Vantagens que esperam por você</h2>
          <p>Preencha o cadastro, agende sua visita e receba seu voucher em minutos. Simples e rápido.</p>
          <a className="botao brilho" href="#voucher">{otica.ofertaPrincipal.cta}</a>
        </div>
        <div className="ticket revelar" aria-hidden="true">
          <span className="ticket-tag">VOUCHER</span>
          <b>{e?.destaqueBotao || "Desconto na loja"}</b>
          {e?.vagas ? <small>Apenas {e.vagas} vagas</small> : null}
        </div>
      </div>
    </section>
  );
}

export function Fachada() {
  const vitrines = [0, 1, 2];
  return (
    <svg className="fachada" viewBox="0 0 800 460" role="img" aria-label={`Ilustração da fachada da ${otica.nome}`}>
      <defs>
        <linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfe9f1" /><stop offset="1" stopColor="#f6efe2" /></linearGradient>
        <linearGradient id="vidro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity=".95" /><stop offset="1" stopColor="#e6f1f3" stopOpacity=".9" /></linearGradient>
        <linearGradient id="brilhoVidro" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".7" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width="800" height="460" fill="url(#ceu)" />
      <circle cx="690" cy="70" r="34" fill="#fff4c9" />
      <rect x="40" y="70" width="720" height="330" rx="6" style={{ fill: "var(--primaria)" }} />
      <rect x="40" y="70" width="720" height="18" style={{ fill: "var(--destaque)" }} opacity=".9" />
      <rect x="120" y="104" width="560" height="64" rx="12" fill="#fff" opacity=".96" />
      <text x="400" y="147" textAnchor="middle" fontFamily="Plus Jakarta Sans, Arial, sans-serif" fontWeight="800" fontSize="34" style={{ fill: "var(--primaria)" }}>{otica.nome}</text>
      {vitrines.map((i) => {
        const x = 70 + i * 230;
        if (i === 1) {
          return (
            <g key={i}>
              <rect x={x + 40} y="200" width="140" height="200" rx="4" fill="url(#vidro)" stroke="#0b0b0b" strokeOpacity=".25" strokeWidth="4" />
              <line x1={x + 110} y1="204" x2={x + 110} y2="398" stroke="#0b0b0b" strokeOpacity=".2" strokeWidth="3" />
              <rect x={x + 92} y="290" width="6" height="30" rx="3" style={{ fill: "var(--destaque)" }} />
              <rect x={x + 122} y="290" width="6" height="30" rx="3" style={{ fill: "var(--destaque)" }} />
            </g>
          );
        }
        return (
          <g key={i}>
            <rect x={x} y="200" width="200" height="170" rx="4" fill="url(#vidro)" stroke="#0b0b0b" strokeOpacity=".25" strokeWidth="4" />
            {[240, 290, 340].map((y) => (
              <g key={y}>
                <rect x={x + 14} y={y + 12} width="172" height="5" rx="2" fill="#cfd8dc" />
                {[0, 1, 2, 3].map((k) => (
                  <g key={k} transform={`translate(${x + 26 + k * 42},${y - 2})`} fill="none" stroke={["#1d2327", "#8a5a33", "#c2185b", "#1e88e5"][(k + y / 50) % 4 | 0]} strokeWidth="2.4">
                    <rect x="0" y="0" width="14" height="10" rx="4" />
                    <rect x="18" y="0" width="14" height="10" rx="4" />
                    <path d="M14 3q2-2 4 0" />
                  </g>
                ))}
              </g>
            ))}
            <rect x={x} y="200" width="200" height="170" fill="url(#brilhoVidro)" opacity=".5" className="reflexo-vidro" />
          </g>
        );
      })}
      <rect x="0" y="400" width="800" height="60" fill="#d9d3c6" />
      <rect x="0" y="400" width="800" height="6" fill="#bfb7a6" />
      {[30, 770].map((x) => (
        <g key={x}>
          <rect x={x - 16} y="372" width="32" height="30" rx="4" fill="#8a6a4a" />
          <circle cx={x} cy="360" r="22" fill="#3f7d4f" />
          <circle cx={x - 10} cy="352" r="14" fill="#4f9a62" />
        </g>
      ))}
    </svg>
  );
}

export function Lojas() {
  return (
    <section className="bloco faixa">
      <div className="container">
        <span className="rotulo revelar">Onde estamos</span>
        <h2 className="revelar">Conheça nossas lojas</h2>
        <div className="loja-visual revelar">
          {otica.fotosLoja && otica.fotosLoja.length ? (
            <div className="fotos-loja">
              {otica.fotosLoja.map((f, i) => (
                <img key={f} src={f} alt={`${otica.nome}, foto ${i + 1}`} loading="lazy" />
              ))}
            </div>
          ) : (
            <Fachada />
          )}
          {otica.quemSomos?.desde && (
            <div className="selo-desde" aria-label={`Desde ${otica.quemSomos.desde}`}>
              <small>DESDE</small>
              <b>{otica.quemSomos.desde}</b>
            </div>
          )}
        </div>
        <div className="grade2">
          {otica.lojas.map((l, i) => (
            <div className="caixa loja revelar" style={{ transitionDelay: `${i * 90}ms` }} key={l.nome}>
              <span className="icone" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>
              </span>
              <div>
                <h3>{l.nome}</h3>
                <p>{l.endereco}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuemSomos() {
  const q = otica.quemSomos;
  if (!q?.texto) return null;
  const av = q.avaliacoes ?? [];
  const foto = otica.fotos?.quemSomos;
  return (
    <section className="bloco quem-bloco">
      <div className={`container quem${av.length || foto ? "" : " sem-av"}`}>
        <div className="revelar">
          <span className="rotulo esq">Quem somos</span>
          <h2 className="esq">{otica.nome}</h2>
          <p className="quem-txt">{q.texto}</p>
        </div>
        {foto && (
          <div className="quem-foto revelar">
            <img src={foto} alt="" loading="lazy" />
          </div>
        )}
        {av.length > 0 && (
          <div className="avaliacoes revelar">
            {av.map((a) => (
              <div className="avaliacao" key={a.fonte + a.detalhe}>
                <b>{a.nota}</b>
                <span className="estrelas">★★★★★</span>
                <small>{a.fonte} · {a.detalhe}</small>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function Faq({ itens = otica.faq }: { itens?: { p: string; r: string }[] }) {
  return (
    <section className="bloco">
      <div className="container estreito">
        <span className="rotulo revelar">Dúvidas</span>
        <h2 className="revelar">Perguntas frequentes</h2>
        {itens.map((f) => (
          <details className="revelar" key={f.p}>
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
        <a href="#" className="topo-link">↑ Voltar ao topo</a>
        <p style={{ margin: "12px 0 0" }}>© {new Date().getFullYear()} {otica.nome}. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

export const nomesLojas = otica.lojas.map((l) => l.nome);
