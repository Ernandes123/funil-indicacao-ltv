export type Loja = { nome: string; endereco: string; whatsapp: string };

export type Otica = {
  nome: string;
  slogan: string;
  cidade: string;
  logoUrl: string;
  cores: { primaria: string; destaque: string; fundo: string };
  gtmId: string;
  pixelId: string;
  ofertaPrincipal: { selo: string; titulo: string; subtitulo: string; cta: string; beneficios: string[] };
  ofertaIndicado: { titulo: string; subtitulo: string; cta: string };
  recompensa: { percentual: number; validadeDias: number; descricao: string; regra: string };
  lojas: Loja[];
  depoimentos: { nome: string; loja: string; texto: string }[];
  faq: { p: string; r: string }[];
};
