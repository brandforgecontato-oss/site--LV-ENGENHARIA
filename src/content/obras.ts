import type { Midia, Obra } from "./types";

const M = "/media/obras";
const retrato = (src: string, alt: string): Midia => ({ src, alt, w: 900, h: 1600 });

/**
 * Conteúdo factual: tudo aqui foi observado nos vídeos do cliente.
 * Não acrescente metragem, local, prazo ou nome de cliente sem confirmação da LV.
 */
export const obras: Obra[] = [
  {
    slug: "apartamento-alto-padrao",
    titulo: "Apartamento alto padrão",
    categoria: "Residencial",
    status: "Concluída",
    resumo: "Finalização completa de apartamento: marcenaria planejada, pedra natural e iluminação embutida.",
    descricao: [
      "Execução dos acabamentos de um apartamento de alto padrão, com compatibilização entre marcenaria, marmoraria, iluminação e instalações.",
      "Cozinha com ilha em pedra natural e bancada em madeira, cuba de embutir, eletros integrados à marcenaria, painéis ripados, sancas com perfis de LED e closet com iluminação dedicada.",
    ],
    servicos: [
      "Gerenciamento e execução de acabamentos",
      "Compatibilização de marcenaria e marmoraria",
      "Iluminação embutida em forro e marcenaria",
      "Revestimentos e painéis ripados",
    ],
    caracteristicas: [
      "Ilha em pedra natural com cuba de embutir",
      "Bancada em madeira integrada à pedra",
      "Forro com sancas e perfis de LED",
      "Painéis ripados e cabeceira estofada",
      "Closet planejado com iluminação",
    ],
    local: null,
    video: { src: `${M}/apartamento/clip.mp4`, poster: `${M}/apartamento/clip-poster.webp`, w: 720, h: 1280 },
    video2: { src: `${M}/apartamento/clip-2.mp4`, poster: `${M}/apartamento/clip-2-poster.webp`, w: 720, h: 1280 },
    capa: retrato(`${M}/apartamento/g-17-5.webp`, "Cozinha com ilha em pedra natural e janela em fita com vista para a cidade"),
    galeria: [
      retrato(`${M}/apartamento/g-7.webp`, "Cozinha planejada com bancada em pedra natural e cooktop embutido"),
      retrato(`${M}/apartamento/g-12.webp`, "Bancada com cuba e parede em pedra junto à janela"),
      retrato(`${M}/apartamento/g-20.webp`, "Torre de eletros integrada à marcenaria"),
      retrato(`${M}/apartamento/g-22-5.webp`, "Detalhe da cuba e torneira sobre pedra natural"),
      retrato(`${M}/apartamento/g-26-5.webp`, "Conferência do acabamento da bancada em pedra"),
      retrato(`${M}/apartamento/g-29-5.webp`, "Bancada em madeira encontrando a ilha de pedra"),
      retrato(`${M}/apartamento/g-34-5.webp`, "Painel ripado executado do piso ao forro"),
      retrato(`${M}/apartamento/g-38.webp`, "Forro com recorte iluminado"),
      retrato(`${M}/apartamento/g-41.webp`, "Suíte com cabeceira estofada e painel ripado"),
      retrato(`${M}/apartamento/g-44-5.webp`, "Closet com marcenaria e perfis de LED"),
      retrato(`${M}/apartamento/g-47.webp`, "Corredor do closet com nichos iluminados"),
      retrato(`${M}/apartamento/g-49-5.webp`, "Banheiro com box em vidro e bancada em pedra"),
    ],
  },
  {
    slug: "galpoes-comerciais",
    titulo: "Galpões comerciais e industriais",
    categoria: "Comercial e industrial",
    status: "Concluída",
    resumo: "Galpão em estrutura metálica com mezanino, fachada em vidro e instalações entregues prontas para operar.",
    descricao: [
      "Execução de galpão comercial do estrutural ao acabamento, com cobertura em tesouras metálicas, mezanino com guarda-corpo, paredes rebocadas e fachada em vidro.",
      "A LV acompanhou a compatibilização dos serviços especializados, incluindo o quadro de distribuição elétrica, para entregar um imóvel funcional e adequado a usos como comércio, academia ou operação logística.",
    ],
    servicos: [
      "Execução de estrutura e cobertura metálica",
      "Mezanino e guarda-corpos",
      "Alvenaria, reboco e acabamentos",
      "Compatibilização de instalações elétricas",
    ],
    caracteristicas: [
      "Cobertura em tesouras metálicas de grande vão",
      "Mezanino com guarda-corpo metálico",
      "Fachada com pele de vidro",
      "Quadro de distribuição elétrica organizado",
    ],
    local: null,
    video: { src: `${M}/galpoes/clip.mp4`, poster: `${M}/galpoes/clip-poster.webp`, w: 720, h: 1280 },
    video2: { src: `${M}/galpoes/clip-2.mp4`, poster: `${M}/galpoes/clip-2-poster.webp`, w: 720, h: 1280 },
    capa: retrato(`${M}/galpoes/g-22-5.webp`, "Fachada do galpão com pele de vidro e volume escuro"),
    galeria: [
      retrato(`${M}/galpoes/g-10-5.webp`, "Fachada em vidro do galpão concluído"),
      retrato(`${M}/galpoes/g-12-5.webp`, "Vão livre interno do galpão"),
      retrato(`${M}/galpoes/g-15-5.webp`, "Tesouras metálicas da cobertura"),
      retrato(`${M}/galpoes/g-17-5.webp`, "Mezanino com guarda-corpo metálico"),
      retrato(`${M}/galpoes/g-19-5.webp`, "Estrutura metálica vista do piso"),
      retrato(`${M}/galpoes/g-25-5.webp`, "Detalhe das tesouras e terças da cobertura"),
      retrato(`${M}/galpoes/g-28-5.webp`, "Vista ampla do mezanino e do vão principal"),
      retrato(`${M}/galpoes/g-30-5.webp`, "Mezanino concluído com acessos"),
      retrato(`${M}/galpoes/g-32-5.webp`, "Quadro de distribuição elétrica instalado"),
    ],
  },
  {
    slug: "retrofit-de-fachada",
    titulo: "Retrofit residencial",
    categoria: "Reforma e retrofit",
    status: "Concluída",
    resumo: "Reforma completa com nova fachada, esquadrias, bancadas e acabamentos: veja o antes e o depois.",
    descricao: [
      "Modernização de um imóvel existente, da estrutura aparente à fachada concluída, com novo revestimento, frisos e molduras, esquadrias e paisagismo de entrada.",
      "Nos interiores, a obra incluiu bancadas em pedra, painéis ripados e banheiros refeitos, com conferência de cada acabamento antes da entrega.",
    ],
    servicos: [
      "Reforma e retrofit completo",
      "Revestimento e molduras de fachada",
      "Esquadrias e serralheria",
      "Bancadas, banheiros e acabamentos internos",
    ],
    caracteristicas: [
      "Fachada com revestimento texturizado e molduras",
      "Colunas e beirais redesenhados",
      "Bancadas em pedra sob medida",
      "Placa de obra com responsáveis técnicos",
    ],
    local: null,
    video: { src: `${M}/retrofit/clip.mp4`, poster: `${M}/retrofit/clip-poster.webp`, w: 720, h: 1280 },
    video2: { src: `${M}/retrofit/clip-2.mp4`, poster: `${M}/retrofit/clip-2-poster.webp`, w: 720, h: 1280 },
    capa: retrato(`${M}/retrofit/g7-4-5.webp`, "Fachada concluída do retrofit com molduras e esquadrias novas"),
    galeria: [
      retrato(`${M}/retrofit/g8-20-5.webp`, "Fachada frontal concluída com paisagismo"),
      retrato(`${M}/retrofit/g7-35-5.webp`, "Coluna e beiral da fachada reformada"),
      retrato(`${M}/retrofit/g7-6-5.webp`, "Lateral do imóvel após o retrofit"),
      retrato(`${M}/retrofit/g8-7-5.webp`, "Área externa com banco em alvenaria revestida"),
      retrato(`${M}/retrofit/g7-8-5.webp`, "Bancada com base ripada durante a finalização"),
      retrato(`${M}/retrofit/g7-25-5.webp`, "Bancada em pedra sob medida"),
      retrato(`${M}/retrofit/g7-27-5.webp`, "Banheiro com bancada em pedra"),
      retrato(`${M}/retrofit/g8-1-5.webp`, "Imóvel antes do retrofit, com estrutura aparente"),
      retrato(`${M}/retrofit/g8-3-5.webp`, "Início da obra de retrofit"),
      retrato(`${M}/retrofit/g7-10-5.webp`, "Placa da obra com os responsáveis técnicos"),
    ],
    antesDepois: [
      {
        antes: { src: `${M}/retrofit/antes-1.webp`, alt: "Fachada antes: estrutura aparente e escoramentos", w: 900, h: 562 },
        depois: { src: `${M}/retrofit/depois-1.webp`, alt: "Fachada depois: revestimento, molduras e esquadrias", w: 900, h: 562 },
        legenda: "Fachada",
      },
      {
        antes: { src: `${M}/retrofit/antes-2.webp`, alt: "Interior antes: escada e paredes em obra", w: 900, h: 562 },
        depois: { src: `${M}/retrofit/depois-2.webp`, alt: "Interior depois: bancada com base ripada", w: 900, h: 562 },
        legenda: "Interior",
      },
      {
        antes: { src: `${M}/retrofit/antes-3.webp`, alt: "Lateral antes: alvenaria e estrutura expostas", w: 900, h: 562 },
        depois: { src: `${M}/retrofit/depois-3.webp`, alt: "Lateral depois: corredor revestido e esquadrias", w: 900, h: 562 },
        legenda: "Lateral",
      },
    ],
  },
  {
    slug: "residencia-em-alvenaria",
    titulo: "Residência unifamiliar",
    categoria: "Residencial",
    status: "Em andamento",
    resumo: "Casa em execução com projetos arquitetônico, estrutural e complementares acompanhados em obra.",
    descricao: [
      "Residência em construção, com alvenaria e estrutura executadas a partir dos projetos arquitetônico, estrutural e complementares.",
      "A equipe técnica acompanha o canteiro e a leitura dos projetos em cada etapa, para que a casa seja entregue conforme o planejado.",
    ],
    servicos: [
      "Construção de residência",
      "Execução de alvenaria e estrutura",
      "Leitura e compatibilização de projetos",
      "Gestão de canteiro e equipe",
    ],
    caracteristicas: [
      "Projetos arquitetônico, estrutural e complementares",
      "Pilares e cintas em concreto armado",
      "Acompanhamento técnico em obra",
    ],
    local: null,
    video: { src: `${M}/residencia/clip.mp4`, poster: `${M}/residencia/clip-poster.webp`, w: 720, h: 534 },
    capa: { src: `${M}/residencia/g-2-5.webp`, alt: "Alvenaria da residência em execução sob céu aberto", w: 900, h: 666 },
    galeria: [
      { src: `${M}/residencia/g-0-5.webp`, alt: "Paredes em alvenaria com pilares e esperas de armadura", w: 900, h: 666 },
      { src: `${M}/residencia/g-1-5.webp`, alt: "Vista do canteiro com alvenaria em elevação", w: 900, h: 666 },
      { src: `${M}/residencia/g3-22.webp`, alt: "Alvenaria e pilares da residência", w: 900, h: 750 },
    ],
  },
];

export function getObra(slug: string): Obra | undefined {
  return obras.find((o) => o.slug === slug);
}

export const categorias = ["Residencial", "Comercial e industrial", "Reforma e retrofit"] as const;
