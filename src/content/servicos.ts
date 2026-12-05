import type { Pergunta, Servico } from "./types";

/** Os 8 serviços do briefing, nesta ordem. */
export const servicos: Servico[] = [
  {
    slug: "residencias",
    nome: "Residências de médio e alto padrão",
    resumo: "Da fundação ao acabamento, com projetos compatibilizados e acompanhamento técnico em cada etapa.",
    itens: ["Fundação e estrutura", "Alvenaria e instalações", "Acabamentos de alto padrão"],
  },
  {
    slug: "galpoes",
    nome: "Galpões comerciais e industriais",
    resumo: "Estrutura metálica, mezaninos e instalações para imóveis funcionais, seguros e prontos para operar.",
    itens: ["Estrutura e cobertura metálica", "Mezaninos", "Compatibilização de instalações"],
  },
  {
    slug: "comerciais",
    nome: "Estabelecimentos comerciais",
    resumo: "Lojas, salas e pontos comerciais executados com foco em prazo, funcionalidade e padrão de acabamento.",
    itens: ["Obras novas", "Adequação de espaços", "Fachadas"],
  },
  {
    slug: "reformas",
    nome: "Reformas residenciais e comerciais",
    resumo: "Intervenções planejadas para reduzir imprevistos, com controle de etapas e cuidado com o que já existe.",
    itens: ["Reformas completas", "Banheiros e cozinhas", "Interiores"],
  },
  {
    slug: "retrofit",
    nome: "Retrofit e modernização de imóveis",
    resumo: "Atualização de fachadas, sistemas e acabamentos para valorizar e prolongar a vida útil do imóvel.",
    itens: ["Fachadas", "Esquadrias", "Atualização de instalações"],
  },
  {
    slug: "gerenciamento",
    nome: "Gerenciamento e administração de obras",
    resumo: "Planejamento, cronograma, compras e fornecedores coordenados por responsáveis técnicos.",
    itens: ["Cronograma físico-financeiro", "Gestão de fornecedores", "Relatórios de acompanhamento"],
  },
  {
    slug: "empreitada",
    nome: "Execução de obras por empreitada",
    resumo: "Execução com escopo definido e responsabilidade técnica clara do início ao fim.",
    itens: ["Escopo e orçamento detalhados", "Equipe própria e parceira", "Entrega conforme projeto"],
  },
  {
    slug: "solucoes-tecnicas",
    nome: "Projetos e soluções técnicas de engenharia",
    resumo: "Análise técnica, compatibilização de projetos e soluções para cada particularidade da obra.",
    itens: ["Compatibilização de projetos", "Soluções construtivas", "Consultoria técnica"],
  },
];

export const diferenciais = [
  {
    titulo: "Acesso direto à direção",
    texto: "Você fala com os engenheiros responsáveis, não com intermediários. Decisões mais rápidas e comunicação clara.",
  },
  {
    titulo: "Planejamento das etapas",
    texto: "Cada fase é planejada antes de começar, para reduzir improvisos, retrabalho e surpresas de custo.",
  },
  {
    titulo: "Acompanhamento técnico",
    texto: "Presença técnica no canteiro, conferência de execução e compatibilização dos serviços especializados.",
  },
  {
    titulo: "Atenção aos detalhes",
    texto: "Da estrutura aos acabamentos finais, o mesmo cuidado: é no detalhe que a qualidade da obra aparece.",
  },
] as const;

export const metodo = [
  { etapa: "Planejamento", texto: "Entendimento do objetivo, leitura dos projetos, escopo, orçamento e cronograma." },
  { etapa: "Execução", texto: "Obra conduzida por etapas, com equipe organizada e controle de materiais e fornecedores." },
  { etapa: "Acompanhamento", texto: "Presença técnica, registros e comunicação direta com você durante toda a obra." },
  { etapa: "Entrega", texto: "Conferência final de cada acabamento e entrega do imóvel pronto para uso." },
] as const;

export const perfilCliente = [
  "Pessoas que vão construir ou reformar a casa da família e querem fazer certo da primeira vez.",
  "Empresários que precisam de um galpão ou ponto comercial funcional, seguro e no prazo.",
  "Investidores que buscam execução técnica confiável para valorizar o patrimônio.",
] as const;

export const faq: Pergunta[] = [
  {
    pergunta: "A LV Engenharia atende quais tipos de obra?",
    resposta:
      "Construímos residências de médio e alto padrão, galpões comerciais e industriais e estabelecimentos comerciais, e fazemos reformas, retrofit, gerenciamento de obras e execução por empreitada.",
  },
  {
    pergunta: "Vocês atendem em quais cidades?",
    resposta:
      "Nosso escritório fica em Goiânia (GO). Informe a localização da obra no formulário de orçamento e avaliamos o atendimento para a sua região.",
  },
  {
    pergunta: "Como é feito o orçamento?",
    resposta:
      "Cada obra é orçada individualmente, considerando escopo, características técnicas, materiais, localização e complexidade. Comece pelo formulário: com essas informações, preparamos uma conversa objetiva sobre o seu projeto.",
  },
  {
    pergunta: "Preciso ter o projeto arquitetônico pronto?",
    resposta:
      "Não necessariamente. Se o projeto ainda estiver em desenvolvimento, podemos orientar sobre a compatibilização com os projetos estrutural e complementares desde o início.",
  },
  {
    pergunta: "Vou ter contato direto com os engenheiros?",
    resposta:
      "Sim. O cliente tem acesso direto à direção da empresa e aos responsáveis técnicos durante toda a obra.",
  },
  {
    pergunta: "Por que vocês não divulgam preços?",
    resposta:
      "Porque cada empreendimento tem exigências técnicas próprias. Um valor genérico seria impreciso; preferimos avaliar o seu caso e apresentar um orçamento personalizado.",
  },
];
