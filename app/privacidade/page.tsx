import { otica } from "@/config/otica";
import { Rodape, Topo } from "@/components/Secoes";

export default function Privacidade() {
  return (
    <>
      <Topo cta={false} />
      <main className="container estreito" style={{ padding: "40px 20px" }}>
        <h1>Política de privacidade</h1>
        <p>A {otica.nome} coleta nome, WhatsApp, e-mail (opcional) e loja de preferência para entrar em contato sobre a oferta solicitada e para administrar o programa de indicação.</p>
        <p>Quando você se cadastra pelo link de um amigo, registramos quem indicou para que ele possa receber o benefício. Seu nome pode ser mostrado ao indicador apenas quando houver uma compra.</p>
        <p>Também registramos dados de origem do anúncio (como parâmetros de campanha) para medir nossos resultados.</p>
        <p>Não vendemos seus dados. Você pode pedir a correção ou exclusão dos seus dados a qualquer momento pelo WhatsApp de uma de nossas lojas.</p>
        <p style={{ color: "#5b6670" }}>Revise este texto com a ótica antes de publicar.</p>
      </main>
      <Rodape />
    </>
  );
}
