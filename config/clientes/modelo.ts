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

  // Faixa no topo do site + destaque ao lado do botão "Quero meu voucher".
  // {vagas} é trocado pelo número. Use um número real (vagas = 0 esconde a faixa).
  escassez: {
    vagas: 17,
    faixa: "{vagas} vagas limitadas",
    destaqueBotao: "Desconto para usar na loja",
    cabecalho: "{vagas} vouchers de desconto para usar na loja",
  },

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

  // Números da ótica. EXEMPLO da demonstração: para cliente real, use só números verdadeiros.
  numeros: [
    { valor: "+800", rotulo: "modelos de armação" },
    { valor: "2", rotulo: "lojas para te atender" },
    { valor: "1h", rotulo: "para o óculos ficar pronto" },
  ],

  // Vitrine de óculos: 4 fotos por categoria (carrossel) + botão "Quero meu voucher".
  // Imagens em /public/img (fotos quadradas, fundo branco).
  vitrine: [
    { titulo: "Óculos de grau", texto: "Precisão e estilo para enxergar bem todos os dias.", imagens: ["/img/grau-1.webp", "/img/grau-2.webp", "/img/grau-3.webp", "/img/grau-4.webp"] },
    { titulo: "Óculos de sol", texto: "Proteção UV com design moderno para qualquer ocasião.", imagens: ["/img/sol-1.webp", "/img/sol-2.webp", "/img/sol-3.webp", "/img/sol-4.webp"] },
    { titulo: "Clip-on", texto: "Um óculos de grau que vira óculos de sol em segundos.", imagens: ["/img/clipon-1.webp", "/img/clipon-2.webp", "/img/clipon-3.webp", "/img/clipon-4.webp"] },
    { titulo: "Infantil", texto: "Armações leves, coloridas e resistentes para os pequenos.", imagens: ["/img/infantil-1.webp", "/img/infantil-2.webp", "/img/infantil-3.webp", "/img/infantil-4.webp"] },
  ],

  lentes: [
    { titulo: "Monofocais", texto: "Para miopia, hipermetropia ou astigmatismo: corrigem a visão de perto ou de longe." },
    { titulo: "Multifocais", texto: "Visão nítida em todas as distâncias, sem precisar trocar de óculos." },
    { titulo: "Antirreflexo", texto: "Menos reflexo e cansaço nas telas e ao dirigir à noite." },
    { titulo: "Filtro de luz azul", texto: "Mais conforto para quem passa o dia no computador e no celular." },
  ],

  fotosLoja: [], // ex.: ["/lojas/fachada.jpg", "/lojas/interior.jpg"]

  // Fotos da campanha (recortadas, fundo transparente), em public/fotos.
  fotos: {
    topo: "/fotos/moca-aponta.webp",
    formulario: "/fotos/moca-oculos.webp",
    obrigado: "/fotos/moca-pensa.webp",
    quemSomos: "/fotos/moca-bracos.webp",
  },

  // Página de confirmação. "desde" e "avaliacoes" só com dados reais da ótica (vazio = não aparece).
  quemSomos: {
    texto: "Somos uma ótica de Caruaru focada em atendimento próximo: exame de vista, armações modernas e lentes de qualidade, com o óculos pronto em até 1 hora.",
    desde: "2015", // EXEMPLO da demonstração
    avaliacoes: [
      // ex.: { fonte: "Google", nota: "4,9", detalhe: "Loja Centro · 320 avaliações" },
    ],
  },
  faqObrigado: [
    { p: "Quando vou receber o contato?", r: "Em instantes a loja chama você no WhatsApp, em horário comercial." },
    { p: "O que preciso levar?", r: "Um documento com foto. Se usa óculos, leve o atual e a receita, se tiver." },
    { p: "Posso remarcar?", r: "Pode sim. É só responder a mensagem da loja no WhatsApp." },
    { p: "Como funciona o meu link de indicação?", r: "Cada amigo que comprar pelo seu link libera 20% de desconto na sua próxima compra. Sem limite." },
  ],

  // Planilha "RESUMO LTV - Agendamentos Ótica Modelo (só LTV)", aba "RESUMO DO MÊS". O cliente não tem acesso.
  resumoLtv: { planilhaId: "1junVTHBHB_KfmUrCI2mtaLZRNWYIX495mMX6hyf8n3A" },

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
