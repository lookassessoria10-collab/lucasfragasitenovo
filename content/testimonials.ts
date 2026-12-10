/**
 * Avaliações de pacientes publicadas no Google (perfil do Dr. Lucas Fraga), transcritas como estão,
 * com correção apenas de erro de digitação evidente. A data da avaliação não é exibida.
 *
 * Publicidade médica (Res. CFM 2.336/2023): não usar avaliações como promessa de resultado.
 * Antes de acrescentar novas, confirmar com o Dr. Lucas; para retirar uma, apague o item.
 */
export type Testimonial = {
  name: string;
  text: string;
  /** Nota em estrelas (1 a 5). */
  rating: number;
};

export const testimonialsSection = {
  eyebrow: "Avaliações de pacientes",
  title: "O que dizem os pacientes",
  source: "Avaliação no Google",
};

export const testimonials: Testimonial[] = [
  {
    name: "Monica Dias",
    rating: 5,
    text: "Conheci esse profissional através de um atendimento ao meu filho. Estou operada faz 15 dias. Em todas as etapas do pré e pós operatório fui atendida com excelência por toda a equipe. Excelente profissional. Competente e amoroso.",
  },
  {
    name: "Vânia Rebouças",
    rating: 5,
    text: "Fui atendida por Dr. Lucas Fraga quando estava com muita dor e já havia passado por outros profissionais! Ele me tranquilizou, ajustou meu tratamento e graças a Deus estou bem melhor!",
  },
  {
    name: "Fabio Mota",
    rating: 5,
    text: "Bastante satisfeito sempre me atendeu muito bem mesmo quando fiz contato por telefone ou zap recomendo pra quem precisar",
  },
  {
    name: "Rivonei Nascimento",
    rating: 5,
    text: "Médico muito bom, além do profissionalismo é muito atencioso, fiz a cirurgia no ombro com ele e estou me recuperando bem! Super recomendo o doutor Lucas!",
  },
  {
    name: "Ricardo Luís de Lima",
    rating: 5,
    text: "Excelente médico. Muito humano, ético e atencioso. Recomendo a todos!",
  },
  {
    name: "Fernando Machado",
    rating: 5,
    text: "Estou muito satisfeito tanto com atendimento prestado, quanto com o resultado já obtido até o momento.",
  },
];
