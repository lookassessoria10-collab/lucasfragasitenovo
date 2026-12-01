/**
 * Textos da página /medicina-regenerativa, na ordem das seções.
 *
 * Tom: próximo e profissional, frases curtas, exemplos da rotina.
 * Regras desta página (publicidade médica):
 * - sem promessa de cura, regeneração garantida ou substituição de cirurgia;
 * - PRP restrito a situações específicas (Resolução CFM 2.464/2026);
 * - ondas de choque e SIS são tecnologias físicas, sem o mecanismo biológico do PRP;
 * - aspirado de medula óssea apenas como bloco educativo (Parecer CFM 43/2016, uso experimental);
 * - todo CTA leva à consulta de avaliação.
 */
import { site } from "@/content/site";

export const regenerativePath = "/medicina-regenerativa";

export const regenerativeWhatsapp = {
  /** Botões gerais da página (também usada pelo header e pelo botão flutuante nesta rota). */
  general: site.whatsapp.pages[regenerativePath],
  /** Botões por cidade, na seção de locais. */
  city: (city: string) =>
    `Olá! Vi a página de medicina regenerativa do Dr. Lucas Fraga e gostaria de agendar uma avaliação em ${city}.`,
};

export const regenerativeSeo = {
  title: "Medicina regenerativa em ortopedia",
  description:
    "Entenda quando a medicina regenerativa pode fazer parte do tratamento ortopédico e agende uma avaliação com o Dr. Lucas Fraga em Salvador e região.",
};

/* 1. A dor do paciente ------------------------------------------------------ */
export const regenerativeHero = {
  eyebrow: "Medicina regenerativa em ortopedia",
  title: "Qual movimento você evita porque dói?",
  lead: "Levantar o braço para vestir uma camisa, caminhar até o mercado ou encontrar uma posição para dormir. Quando a dor muda sua rotina, entender o que está acontecendo é o primeiro passo para escolher o tratamento.",
  primaryCta: "Agendar avaliação pelo WhatsApp",
  secondaryCta: "Como funciona o tratamento",
  /** Legendas da ilustração (decorativas; a ideia está no texto). */
  figure: {
    where: "Onde dói",
    what: "Qual estrutura está envolvida?",
    description:
      "Ilustração do contorno de um joelho com uma pequena área destacada e, em detalhe, uma trama de fibras: o ponto onde dói e a estrutura que a avaliação investiga.",
  },
};

/* 2. Como a medicina regenerativa entra no tratamento ----------------------- */
export const regenerativeExplainer = {
  id: "como-funciona",
  eyebrow: "Como funciona o tratamento",
  title: "O que está por trás da sua dor?",
  paragraphs: [
    "Uma dor no ombro pode dificultar o sono. Uma dor no quadril pode encurtar uma caminhada. Na consulta, o Dr. Lucas avalia quando o incômodo aparece, quais movimentos ficaram difíceis e se os achados do exame ajudam a explicar o que você sente.",
    "Na ortopedia, a medicina regenerativa estuda formas de favorecer a resposta dos tecidos a determinadas lesões. Dependendo do diagnóstico, alguns recursos podem complementar a reabilitação. A escolha considera a região afetada, o que já foi tentado e o movimento que você quer recuperar.",
  ],
  /** Passagem visual: da articulação ao detalhe do tecido. */
  steps: [
    { label: "Onde dói", text: "O que você sente, quando aparece e o que ficou difícil." },
    { label: "Qual estrutura está envolvida", text: "Os achados do exame que ajudam a explicar a dor." },
  ],
};

/* 3. Procedimentos e recursos ----------------------------------------------- */
export type Resource = {
  id: string;
  /** Título que faz sentido com a lista recolhida. */
  title: string;
  /** Resumo de uma linha, visível com a lista recolhida. */
  summary: string;
  /** Texto do detalhe expandido. */
  text: string;
};

export type ResourceGroup = {
  id: string;
  label: string;
  description: string;
  items: Resource[];
};

export const regenerativeResources = {
  id: "recursos",
  eyebrow: "Procedimentos e recursos",
  title: "Quais recursos podem fazer parte do tratamento?",
  lead: "A escolha depende do diagnóstico. Conheça alguns dos recursos que podem ser discutidos durante a avaliação.",
  groups: [
    {
      id: "biologico",
      label: "Recurso biológico",
      description: "Preparado a partir do próprio paciente.",
      items: [
        {
          id: "prp",
          title: "PRP, plasma rico em plaquetas",
          summary: "Preparado a partir do sangue do próprio paciente.",
          // Resolução CFM 2.464/2026: não estender a indicação a toda artrose, tendinite, hérnia ou dor nas costas.
          text: "O PRP é preparado a partir do sangue do próprio paciente. Na ortopedia, pode complementar o tratamento em situações específicas, como determinados casos de artrose do joelho. A indicação depende da avaliação médica.",
        },
      ],
    },
    {
      id: "fisico",
      label: "Tecnologias físicas",
      description: "Equipamentos que atuam por estímulo físico na região tratada.",
      items: [
        {
          id: "ondas-de-choque",
          title: "Ondas de choque",
          summary: "Ondas acústicas aplicadas na região tratada.",
          text: "Um aplicador transmite ondas acústicas à região tratada. É um recurso que pode ser considerado em algumas condições dos tendões, conforme a avaliação e o plano de reabilitação.",
        },
        {
          id: "sis",
          title: "SIS, Sistema Super Indutivo",
          summary: "Campo eletromagnético sobre estruturas neuromusculares.",
          text: "O equipamento utiliza um campo eletromagnético para estimular estruturas neuromusculares. O médico avalia se esse recurso tem lugar no plano de tratamento.",
        },
      ],
    },
  ] satisfies ResourceGroup[],
  /**
   * Bloco educativo, separado dos recursos clínicos (Parecer CFM 43/2016: uso ortopédico experimental).
   * Não é serviço, item de orçamento nem motivo de agendamento. Defina `published: false` para ocultar.
   */
  research: {
    published: true,
    eyebrow: "Em pesquisa",
    title: "Aspirado de medula óssea (BMA)",
    text: "O uso do aspirado de medula óssea em lesões ortopédicas é estudado em protocolos de pesquisa.",
  },
  note: "A indicação de qualquer recurso depende do diagnóstico e da avaliação médica. Conteúdo informativo; não substitui a consulta.",
};

/**
 * RESERVADO PARA REVISÃO DO DR. LUCAS — não é renderizado na página.
 * O briefing cita "enxerto de tecido adiposo" sem especificar a técnica.
 * Antes de publicar, confirmar: técnica, indicação e enquadramento regulatório aplicável.
 * Não tratar enxerto, gordura microfragmentada e terapia com células-tronco como sinônimos.
 * Para publicar, mova o item para um grupo de `regenerativeResources.groups` após a aprovação.
 */
export const regenerativeDraftResources: (Resource & { published: false; reviewNote: string })[] = [
  {
    id: "enxerto-adiposo",
    published: false,
    title: "Enxerto de tecido adiposo",
    summary: "",
    text: "",
    reviewNote:
      "Aguardando definição da técnica, da indicação e do enquadramento aplicável pelo Dr. Lucas Fraga.",
  },
];

/* 4. Quando procurar avaliação ---------------------------------------------- */
export const regenerativeMoments = {
  id: "quando-procurar",
  eyebrow: "Quando procurar avaliação",
  title: "Em que momento a dor aparece?",
  lead: "Estes são motivos para conversar com o médico. A avaliação define o que faz sentido para cada caso.",
  items: [
    {
      region: "Joelho",
      title: "O joelho dói para subir escadas?",
      text: "Se você tem artrose e passou a evitar degraus ou caminhadas, vale avaliar como a dor e a rigidez estão afetando seus movimentos.",
    },
    {
      region: "Ombro",
      title: "Dormir sobre o ombro ficou difícil?",
      text: "A dor ao deitar de lado ou ao alcançar uma prateleira pode ter diferentes causas. As tendinopatias do ombro estão entre as condições avaliadas na consulta.",
    },
    {
      region: "Quadril",
      title: "O lado do quadril incomoda ao caminhar?",
      text: "Conte se a dor aparece na caminhada, na escada ou quando você se deita sobre esse lado. Esse detalhe ajuda na avaliação dos tendões da região.",
    },
    {
      region: "Coluna",
      title: "A dor nas costas mudou sua rotina?",
      text: "Se você já recebeu um diagnóstico de hérnia de disco, a consulta ajuda a entender se o achado explica os sintomas e quais opções considerar.",
    },
  ],
};

/* 5. Quem é o Dr. Lucas ----------------------------------------------------- */
export const regenerativeAbout = {
  eyebrow: "Quem vai atender você",
  subtitle: "Ortopedista e traumatologista.",
  paragraphs: [
    "Dr. Lucas Fraga é ortopedista e traumatologista, com residência no Hospital Santa Izabel, em Salvador, e formação complementar em cirurgia do ombro e cotovelo na Tulane University e na Cleveland Clinic. Durante a avaliação, relaciona o que você sente aos achados do exame e conversa com você sobre as opções de tratamento.",
  ],
};

/* 6. Locais de atendimento -------------------------------------------------- */
export const regenerativeContact = {
  eyebrow: "Locais de atendimento",
  title: "Onde você prefere ser atendido?",
  lead: "Estes são os locais onde o Dr. Lucas atende. Escolha a cidade mais perto de você e agende sua avaliação pelo WhatsApp.",
  note: "A disponibilidade de cada recurso e a cobertura dos convênios variam conforme a unidade. Confirme com a equipe ao agendar.",
  ctaLabel: "Agendar avaliação pelo WhatsApp",
};

/* 7. Chamada final ---------------------------------------------------------- */
export const regenerativeFinal = {
  eyebrow: "Agende sua avaliação",
  title: "Qual movimento você gostaria de voltar a fazer com mais conforto?",
  lead: "Conte ao Dr. Lucas onde dói e o que ficou difícil na sua rotina. Na consulta, vocês podem conversar sobre o diagnóstico e as opções para o seu caso.",
  cta: "Agendar avaliação pelo WhatsApp",
};
