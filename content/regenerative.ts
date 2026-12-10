/**
 * Textos da página /medicina-regenerativa, na ordem das seções.
 *
 * Narrativa (percepção do paciente):
 *   eu sinto essa dor → ela interfere na minha vida → existem possibilidades de tratamento →
 *   este médico pode avaliar meu caso → meu convênio → onde sou atendido → agendar.
 *
 * Regras desta página (publicidade médica):
 * - sem promessa de cura, regeneração garantida ou substituição de cirurgia;
 * - PRP restrito a situações específicas (Resolução CFM 2.464/2026);
 * - ondas de choque e SIS são tecnologias físicas, sem o mecanismo biológico do PRP;
 * - aspirado de medula óssea apenas como bloco educativo (Parecer CFM 43/2016, uso experimental);
 * - o seletor de regiões é ferramenta de identificação e navegação, não teste diagnóstico,
 *   e não sugere procedimento por região;
 * - todo CTA leva à consulta de avaliação.
 */
import { site } from "@/content/site";

export const regenerativePath = "/medicina-regenerativa";

/** Âncoras usadas por botões e links internos da página. */
export const regenerativeAnchors = {
  insurance: "convenios",
  selector: "onde-doi",
  resources: "possibilidades",
};

export type BodyRegion = "ombro" | "cotovelo" | "coluna" | "quadril" | "joelho" | "pe";

export const regenerativeWhatsapp = {
  /** Botões gerais da página (também usada pelo header e pela barra/botão flutuante nesta rota). */
  general: site.whatsapp.pages[regenerativePath],
  /** Botões por cidade, na seção de locais. */
  city: (city: string) =>
    `Olá! Vi a página de medicina regenerativa do Dr. Lucas Fraga e gostaria de agendar uma avaliação em ${city}.`,
  /** Seletor de regiões: cita só a região, sem sintomas nem diagnóstico. */
  region: (label: string) =>
    `Olá! Acessei o site do Dr. Lucas Fraga e gostaria de agendar uma avaliação ortopédica (${label.toLowerCase()}).`,
};

export const regenerativeSeo = {
  title: "Medicina regenerativa em ortopedia",
  description:
    "Dor no joelho, ombro, quadril ou coluna mudando sua rotina? Conheça as possibilidades de tratamento e agende uma avaliação ortopédica com o Dr. Lucas Fraga em Salvador e região.",
};

/* 1. Primeira dobra --------------------------------------------------------- */
export const regenerativeHero = {
  eyebrow: "Medicina regenerativa em ortopedia",
  /** O título é montado no componente para destacar "rotina" e "dor". */
  title: { before: "Quanto da sua ", routine: "rotina", middle: " você já mudou por causa da ", pain: "dor", after: "?" },
  lead: "Dormir, caminhar, treinar ou simplesmente realizar tarefas do dia a dia. Se a dor começou a limitar seus movimentos, é hora de entender suas causas e conhecer as possibilidades de tratamento.",
  primaryCta: "Agendar minha avaliação",
  secondaryCta: "Conheça as possibilidades de tratamento",
  /** Situações que se alternam na ilustração (o visitante também pode escolher). */
  situations: [
    { region: "joelho", label: "Joelho", phrase: "Subir escadas se tornou um desafio?" },
    { region: "ombro", label: "Ombro", phrase: "A dor está atrapalhando suas noites?" },
    { region: "quadril", label: "Quadril", phrase: "Caminhar já não é tão confortável?" },
    { region: "coluna", label: "Coluna", phrase: "A dor nas costas mudou sua rotina?" },
    { region: "pe", label: "Pé e tornozelo", phrase: "Os primeiros passos do dia estão doendo?" },
  ] satisfies { region: BodyRegion; label: string; phrase: string }[],
};

/* 2. Faixa de convênios: dados em `site.insurance` e aviso em `site.insuranceNote`. */
export const regenerativeInsurance = { eyebrow: "Convênios" };

/* 3. Onde a dor está limitando você? ---------------------------------------- */
export const regenerativeSelector = {
  title: "Onde a dor está limitando você?",
  lead: "Selecione a região que mais incomoda e conheça situações que podem indicar a necessidade de uma avaliação ortopédica.",
  question: "Você sente dor ao:",
  /** Título da lista de patologias (exemplos; não é diagnóstico nem indicação de procedimento). */
  conditionsTitle: "Condições que costumam ser avaliadas",
  cta: "Quero avaliar essa dor",
  disclaimer: "Não é um teste nem um diagnóstico: é um ponto de partida para a conversa na consulta.",
  regions: [
    {
      id: "ombro",
      label: "Ombro",
      items: ["Levantar o braço?", "Vestir uma camisa?", "Dormir de lado?", "Alcançar objetos?"],
      conditions: ["Lesões do manguito rotador", "Tendinites", "Bursites", "Artrose do ombro"],
    },
    {
      id: "cotovelo",
      label: "Cotovelo",
      items: ["Segurar objetos?", "Carregar sacolas?", "Realizar movimentos repetitivos?", "Praticar esportes?"],
      conditions: ["Epicondilite lateral", "Tendinites do cotovelo"],
    },
    {
      id: "coluna",
      label: "Coluna",
      items: [
        "Permanecer sentado por muito tempo?",
        "Abaixar para pegar objetos?",
        "Levantar da cama?",
        "Realizar atividades do dia a dia?",
      ],
      conditions: ["Dor na coluna", "Dor no pescoço (cervical)"],
    },
    {
      id: "quadril",
      label: "Quadril",
      items: ["Caminhar?", "Levantar depois de muito tempo sentado?", "Subir escadas?", "Dormir de lado?"],
      conditions: ["Bursite do quadril", "Tendinopatias do quadril", "Artrose do quadril"],
    },
    {
      id: "joelho",
      label: "Joelho",
      items: ["Subir ou descer escadas?", "Levantar de uma cadeira?", "Caminhar por longos períodos?", "Praticar exercícios?"],
      conditions: ["Osteoartrite (artrose) do joelho", "Lesões de cartilagem", "Tendinopatias"],
    },
    {
      id: "pe",
      label: "Pé e tornozelo",
      items: ["Dar os primeiros passos ao acordar?", "Ficar muito tempo em pé?", "Caminhar ou correr?", "Praticar esportes?"],
      conditions: ["Fascite plantar", "Tendinopatias relacionadas ao esporte"],
    },
  ] satisfies { id: BodyRegion; label: string; items: string[]; conditions: string[] }[],
  /** Região aberta ao carregar. */
  initial: "joelho" as BodyRegion,
};

/* 4. Impacto da dor na rotina ----------------------------------------------- */
export type ImpactScene = "descanso" | "atividade" | "autonomia" | "convivio";

export const regenerativeImpact = {
  title: "A dor não interfere apenas no movimento.",
  lead: "Ela pode mudar seus hábitos, seu descanso e até os momentos que você gosta de viver.",
  /**
   * Fotografias: coloque o arquivo em /public/images/rotina/ e preencha `image`.
   * Use fotos naturais, sem dramatizar sofrimento e sem médicos apontando para radiografias.
   * Enquanto `image` estiver vazio, o card mostra uma ilustração da situação.
   */
  items: [
    {
      id: "descanso",
      label: "Descanso",
      text: "Quando encontrar uma posição confortável para dormir se torna difícil.",
      image: undefined as { src: string; alt: string } | undefined,
    },
    {
      id: "atividade",
      label: "Atividade física",
      text: "Quando você precisa interromper ou adaptar seus exercícios.",
      image: undefined as { src: string; alt: string } | undefined,
    },
    {
      id: "autonomia",
      label: "Autonomia",
      text: "Quando tarefas simples passam a exigir mais esforço.",
      image: undefined as { src: string; alt: string } | undefined,
    },
    {
      id: "convivio",
      label: "Convívio",
      text: "Quando você começa a evitar passeios e atividades com outras pessoas.",
      image: undefined as { src: string; alt: string } | undefined,
    },
  ] satisfies { id: ImpactScene; label: string; text: string; image?: { src: string; alt: string } }[],
  closing: "Entender a origem da dor é o primeiro passo para definir as possibilidades de tratamento.",
};

/* 5. Medicina regenerativa e possibilidades --------------------------------- */
export type Resource = {
  id: string;
  /** Ilustração do card. */
  icon: "prp" | "ondas" | "sis";
  /** Natureza do recurso (mantém a separação biológico × físico). */
  kind: string;
  title: string;
  /** Resumo de uma linha, visível com o card recolhido. */
  summary: string;
  /** Texto do detalhe expandido. */
  text: string;
};

export const regenerativeResources = {
  id: regenerativeAnchors.resources,
  eyebrow: "Medicina regenerativa",
  title: "Conheça outras possibilidades para o seu tratamento.",
  lead: "A medicina regenerativa estuda abordagens que buscam favorecer as respostas biológicas dos tecidos. Na ortopedia, determinados recursos podem complementar o tratamento e a reabilitação, conforme o diagnóstico e as características de cada paciente.",
  items: [
    {
      id: "prp",
      icon: "prp",
      kind: "Recurso biológico",
      title: "PRP, plasma rico em plaquetas",
      summary: "Preparado a partir do sangue do próprio paciente.",
      // Resolução CFM 2.464/2026: não estender a indicação a toda artrose, tendinite, hérnia ou dor nas costas.
      text: "O PRP é preparado a partir do sangue do próprio paciente. Na ortopedia, pode complementar o tratamento em situações específicas, como determinados casos de artrose do joelho. A indicação depende da avaliação médica.",
    },
    {
      id: "ondas-de-choque",
      icon: "ondas",
      kind: "Tecnologia física",
      title: "Ondas de choque",
      summary: "Ondas acústicas aplicadas na região tratada.",
      text: "Um aplicador transmite ondas acústicas à região tratada. É um recurso que pode ser considerado em algumas condições dos tendões, conforme a avaliação e o plano de reabilitação.",
    },
    {
      id: "sis",
      icon: "sis",
      kind: "Tecnologia física",
      title: "SIS, Sistema Super Indutivo",
      summary: "Campo eletromagnético sobre estruturas neuromusculares.",
      text: "O equipamento utiliza um campo eletromagnético para estimular estruturas neuromusculares. O médico avalia se esse recurso tem lugar no plano de tratamento.",
    },
  ] satisfies Resource[],
  more: "Saiba mais",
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
 * Para publicar, mova o item para `regenerativeResources.items` após a aprovação.
 */
export const regenerativeDraftResources: (Omit<Resource, "icon" | "kind"> & { published: false; reviewNote: string })[] = [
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

/* 6. Quem vai avaliar a sua dor? -------------------------------------------- */
export const regenerativeDoctor = {
  eyebrow: "Quem vai atender você",
  title: "Quem vai avaliar a sua dor?",
  paragraphs: [
    "Dr. Lucas Fraga é ortopedista e traumatologista, com residência no Hospital Santa Izabel, em Salvador, e formação complementar em cirurgia do ombro e cotovelo na Tulane University e na Cleveland Clinic.",
    "Na avaliação, ele escuta o que mudou na sua rotina, relaciona o que você sente aos achados do exame e conversa com você sobre as opções de tratamento.",
  ],
  education: "Ver formação completa",
  cta: "Agendar minha avaliação",
};

/* 7. Locais de atendimento -------------------------------------------------- */
export const regenerativeContact = {
  eyebrow: "Locais de atendimento",
  title: "Onde você prefere ser atendido?",
  lead: "Escolha a cidade mais perto de você e agende sua avaliação pelo WhatsApp.",
  ctaLabel: "Agendar minha avaliação",
  insuranceLink: "Consultar convênios",
};

/* 8. Encerramento ----------------------------------------------------------- */
export const regenerativeFinal = {
  eyebrow: "Agende sua avaliação",
  title: "O que você gostaria de voltar a fazer sem que a dor fosse uma preocupação?",
  lead: "Cada paciente tem uma rotina, uma história e diferentes necessidades. Uma avaliação ortopédica permite compreender suas limitações e discutir as possibilidades de tratamento para o seu caso.",
  cta: "Agendar minha avaliação",
  /** Atividades da composição visual (sem sugerir resultado). */
  activities: ["Caminhar", "Dormir bem", "Treinar", "Brincar", "Viajar", "Trabalhar"],
};
