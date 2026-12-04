import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { otica } from "@/config/otica";
import { banco } from "@/nucleo/db";
import CompartilharLink from "@/components/CompartilharLink";
import Animacoes from "@/components/Animacoes";
import { Depoimentos, Faq, Lojas, Numeros, QuemSomos, Rodape, Topo } from "@/components/Secoes";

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
  // Quebras de linha e *negrito* do WhatsApp: a mensagem chega espaçada em parágrafos.
  const mensagem = [
    `Oii, eu fiz meu cadastro na ${otica.nome} e recebi um *link de indicação* para compartilhar com alguém. Estou te mandando porque achei que pode valer a pena pra você também. 😊`,
    "",
    "Se quiser acessar essa *condição especial*, entra por aqui:",
    `📲 ${link}`,
  ].join("\n");
  const r = otica.recompensa;

  return (
    <>
      <Topo cta={false} />
      <section className="obrigado">
        <div className="aurora clara" aria-hidden="true"><span /><span /><span /></div>
        <div className="container obrigado-grade">
          <div className="obrigado-txt">
            {indicador && <span className="selo-claro entrar">Você foi indicado por {indicador.nome.split(" ")[0]}</span>}
            <h1 className="parabens entrar">Parabéns, {primeiro}!</h1>
            <p className="confirmado entrar" style={{ animationDelay: "120ms" }}>Seu cadastro foi confirmado.</p>
            <p className="contato entrar" style={{ animationDelay: "220ms" }}>
              Em instantes, a <b>{loja?.nome ?? "loja"}</b> vai chamar você no <b>WhatsApp</b> para confirmar seu <b>atendimento</b> e passar os
              próximos passos da sua oferta.
            </p>
            <div className="seta seta1" aria-hidden="true">
              <svg viewBox="0 0 60 60" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M44 6C22 10 18 30 26 50" /><path d="M14 40l12 12 10-14" /></svg>
            </div>
            <div className="condicao entrar" style={{ animationDelay: "320ms" }}>Ative uma condição extra</div>
            <p className="incentivo entrar" style={{ animationDelay: "400ms" }}>
              <b>Compartilhe esta oferta com 1 amigo agora.</b> Ele ganha {otica.ofertaIndicado.titulo.charAt(0).toLowerCase() + otica.ofertaIndicado.titulo.slice(1)} e,
              quando ele comprar, <b>você ganha {r.descricao}</b>. Sem limite de indicações.
            </p>
            <div className="seta seta2" aria-hidden="true">
              <svg viewBox="0 0 60 60" width="52" height="52" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8c26 2 34 18 30 42" /><path d="M30 40l12 12 10-16" /></svg>
            </div>
          </div>
          {otica.fotos?.obrigado ? (
            <div className="obrigado-foto entrar" style={{ animationDelay: "250ms" }}>
              <span className="halo" aria-hidden="true" />
              <img src={otica.fotos.obrigado} alt="" />
            </div>
          ) : (
            <div className="celular entrar" style={{ animationDelay: "250ms" }} aria-hidden="true">
              <div className="celular-tela">
                <div className="celular-topo">
                  <span className="avatar-wa">{primeiro.charAt(0)}</span>
                  <span><b>Seu amigo</b><small>online</small></span>
                </div>
                <div className="chat">
                  <div className="balao eu">
                    {mensagem.split("\n").map((linha, i) => (
                      <span className="linha-wa" key={i}>
                        {linha.includes(link) ? (
                          <>📲 <span className="link-wa">{link}</span></>
                        ) : (
                          linha.split("*").map((t, k) => (k % 2 ? <b key={k}>{t}</b> : t))
                        )}
                        {!linha && "\u00a0"}
                      </span>
                    ))}
                  </div>
                  <div className="balao ele digitando"><i /><i /><i /></div>
                  <div className="balao ele resposta">Opa, vou entrar agora! 😍</div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="container compartilhar entrar" style={{ animationDelay: "500ms" }}>
          <CompartilharLink link={link} mensagem={mensagem} />
          <p className="regra">{r.regra}</p>
          {loja && (
            <p className="centro adiantar">
              Quer adiantar? <a href={`https://wa.me/${loja.whatsapp}`}>Fale com a {loja.nome} no WhatsApp</a>
            </p>
          )}
        </div>
      </section>
      <Lojas />
      <Numeros />
      <QuemSomos />
      <Depoimentos />
      <Faq itens={otica.faqObrigado?.length ? otica.faqObrigado : otica.faq} />
      <Rodape />
      <Animacoes />
    </>
  );
}
