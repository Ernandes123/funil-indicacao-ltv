// ============================================================
// CLIENTE "modelo" — Ótica Modelo (demonstração da LTV)
// Para um cliente novo: copie este arquivo para config/clientes/<id>.ts,
// edite os textos e registre o <id> em config/clientes/index.ts.
// ============================================================

import type { Otica } from "../tipos";

export const modelo: Otica = {
  nome: "Ótica Modelo",
  slogan: "Seu óculos completo, pronto em até 1 hora",
  cidade: "Caruaru - PE",
  logoUrl: "", // ex.: "/logo.png" (coloque o arquivo em /public)
  cores: {
    primaria: "#0E3B43",
    destaque: "#F2B705",
    fundo: "#F7F5F0",
  },

  // Rastreamento (deixe vazio se não usar)
  gtmId: "",   // ex.: "GTM-XXXXXXX"
  pixelId: "", // ex.: "123456789012345"

  // Oferta de quem chega pelo anúncio
  ofertaPrincipal: {
    selo: "Vouchers limitados",
    titulo: "Óculos completo a partir de 10x de R$ 14,90",
    subtitulo: "Armação + lentes com antirreflexo. Pronto em até 1 hora e garantia de 1 ano.",
    cta: "Quero meu voucher",
    beneficios: ["Pronto em até 1 hora", "Garantia de 1 ano", "Exame de vista na loja"],
  },

  // Oferta de quem chega por indicação
  ofertaIndicado: {
    titulo: "Óculos completo por R$ 149",
    subtitulo: "Condição exclusiva para quem chegou por indicação. Sujeito a regulamento e disponibilidade.",
    cta: "Garantir meu óculos de R$ 149",
  },

  // Recompensa de quem indica
  recompensa: {
    percentual: 20,
    validadeDias: 90,
    descricao: "20% de desconto na sua próxima compra",
    regra: "O desconto é liberado quando o seu indicado comprar na loja. Sem limite de indicações. Válido por 90 dias e não cumulativo com outras promoções.",
  },

  lojas: [
    { nome: "Loja Centro", endereco: "Rua Exemplo, 100 - Centro", whatsapp: "5581999990001" },
    { nome: "Loja Shopping", endereco: "Shopping Exemplo, piso L1", whatsapp: "5581999990002" },
  ],

  depoimentos: [
    { nome: "Maria S.", loja: "Loja Centro", texto: "Saí com meu óculos pronto no mesmo dia. Atendimento excelente!" },
    { nome: "João P.", loja: "Loja Shopping", texto: "Preço justo e lente de qualidade. Já indiquei para minha família." },
    { nome: "Ana L.", loja: "Loja Centro", texto: "Fiz o exame e escolhi a armação com ajuda da equipe. Recomendo." },
  ],

  faq: [
    { p: "Como uso o voucher?", r: "Depois do cadastro nossa equipe chama você no WhatsApp para agendar. É só apresentar o voucher na loja." },
    { p: "O óculos fica pronto em quanto tempo?", r: "A maioria fica pronta em até 1 hora. Lentes especiais podem levar até 7 dias úteis." },
    { p: "Como funciona a indicação?", r: "Depois do cadastro você recebe um link só seu. Cada amigo que comprar pelo seu link libera 20% de desconto na sua próxima compra." },
    { p: "Preciso levar algo?", r: "Um documento com foto." },
  ],
};
