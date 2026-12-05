export type Loja = { nome: string; endereco: string; whatsapp: string };

export type Otica = {
  nome: string;
  slogan: string;
  cidade: string;
  logoUrl: string;
  cores: { primaria: string; destaque: string; fundo: string };
  gtmId: string;
  pixelId: string;
  // Faixa de escassez no topo e destaque ao lado do botão. Deixe vagas = 0 para esconder a faixa.
  escassez: { vagas: number; faixa: string; destaqueBotao: string; cabecalho?: string };
  ofertaPrincipal: { selo: string; titulo: string; subtitulo: string; cta: string; beneficios: string[] };
  ofertaIndicado: { titulo: string; subtitulo: string; cta: string };
  recompensa: { percentual: number; validadeDias: number; descricao: string; regra: string };
  lojas: Loja[];
  // Seções visuais (opcionais: se ficar vazio, a seção some)
  numeros?: { valor: string; rotulo: string }[];
  vitrine?: { titulo: string; texto: string; imagens: string[] }[];
  lentes?: { titulo: string; texto: string }[];
  fotosLoja?: string[];
  // Fotos recortadas (PNG/WebP com fundo transparente) em /public. Vazio = colagem de óculos (topo/formulário) ou nada.
  fotos?: { topo?: string; formulario?: string; obrigado?: string; quemSomos?: string };
  // Página de confirmação (obrigado). Tudo opcional: o que ficar vazio não aparece.
  quemSomos?: { texto: string; desde?: string; avaliacoes?: { fonte: string; nota: string; detalhe: string }[] };
  faqObrigado?: { p: string; r: string }[]; // fotos reais da fachada/loja em /public; vazio = ilustração com o nome da ótica
  // Planilha de RESUMO só da LTV (separada da planilha de agendamentos do cliente). O painel mostra o
  // resumo do mês só para quem entra com a senha da LTV (PAINEL_SENHA_LTV). Compartilhar com a conta de serviço (leitor).
  resumoLtv?: { planilhaId: string; aba?: string };
  depoimentos: { nome: string; loja: string; texto: string }[];
  faq: { p: string; r: string }[];
};
