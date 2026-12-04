/**
 * Dados institucionais centralizados.
 * Tudo que é contato, registro profissional ou link externo vive aqui —
 * altere neste arquivo e o site inteiro (header, rodapé, SEO, CTAs) acompanha.
 */
export const site = {
  url: "https://drlucasfraga.com.br",
  name: "Dr. Lucas Fraga",
  role: "Ortopedista e Traumatologista",
  focus: "Cirurgia do Ombro e Cotovelo",
  tagline: "Traumatologia · Ortopedia · Cirurgia de Ombro e Cotovelo",
  crm: "CREMEB 22.124",
  /**
   * Registro de Qualificação de Especialista (RQE).
   * A Resolução CFM nº 2.336/2023 pede o RQE quando a especialidade é anunciada.
   * Preencha (ex.: "RQE 12.345") para exibi-lo automaticamente no rodapé e no "Sobre".
   */
  rqe: "",
  cnpj: "47.133.865/0001-90",
  phone: { display: "(71) 98260-8047", href: "tel:+5571982608047", e164: "+55-71-98260-8047" },
  whatsapp: {
    number: "5571982608047",
    message: "Olá! Acessei o site e gostaria de agendar uma consulta com o Dr. Lucas Fraga.",
    /**
     * Mensagem por página de entrada. Usada pelos CTAs gerais da página e pelos
     * botões globais (header e WhatsApp flutuante) quando o visitante está nela.
     */
    pages: {
      "/medicina-regenerativa":
        "Olá! Vi a página de medicina regenerativa do Dr. Lucas Fraga e gostaria de agendar uma avaliação.",
    },
  },
  email: "falecom@drlucasfraga.com.br",
  instagram: { handle: "@lucasfragacunha", url: "https://www.instagram.com/lucasfragacunha/" },
  /** Aplicativo do consultório. Deixe vazio para ocultar o link. */
  app: {
    android: "https://play.google.com/store/apps/details?id=br.com.lucas.fraga.app",
    ios: "",
  },
  /**
   * Convênios: fonte única do site (faixa da medicina regenerativa e bloco de contato da home).
   * Confirmar disponibilidade por local antes de publicar.
   */
  insurance: [
    "Bradesco Saúde",
    "SulAmérica",
    "Mediservice",
    "GEAP",
    "Postal Saúde",
    "Saúde Petrobras",
    "CASSI",
    "ASFEB",
  ],
  /** Aviso único sobre cobertura, exibido junto à lista de convênios. */
  insuranceNote:
    "A disponibilidade de tratamentos e a cobertura dos convênios variam conforme a unidade. Consulte nossa equipe.",
} as const;

export function whatsappHref(message: string = site.whatsapp.message) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

/** Mensagem do WhatsApp para a rota atual (aceita barra final da exportação estática). */
export function whatsappMessageFor(pathname: string | null) {
  const path = (pathname ?? "/").replace(/\/+$/, "") || "/";
  const pages: Record<string, string> = site.whatsapp.pages;
  return pages[path] ?? site.whatsapp.message;
}

export const navigation = [
  { label: "Início", href: "/#inicio", id: "inicio" },
  { label: "Sobre", href: "/#sobre", id: "sobre" },
  { label: "Ombro", href: "/#ombro", id: "ombro" },
  { label: "Cotovelo", href: "/#cotovelo", id: "cotovelo" },
  { label: "Tratamentos", href: "/#tratamentos", id: "tratamentos" },
  { label: "Conteúdos", href: "/conteudos", id: "conteudos" },
  { label: "Contato", href: "/#contato", id: "contato" },
] as const;
