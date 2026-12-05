export type Categoria = "Residencial" | "Comercial e industrial" | "Reforma e retrofit";

export interface Midia {
  src: string;
  alt: string;
  w: number;
  h: number;
}

export interface Video {
  src: string;
  poster: string;
  w: number;
  h: number;
}

export interface AntesDepois {
  antes: Midia;
  depois: Midia;
  legenda: string;
}

export interface Obra {
  slug: string;
  titulo: string;
  categoria: Categoria;
  status: "Concluída" | "Em andamento";
  /** Uma frase para cards. */
  resumo: string;
  /** Parágrafos da página da obra. */
  descricao: string[];
  servicos: string[];
  caracteristicas: string[];
  /** null = ainda não informado pelo cliente; esconder o campo. */
  local: string | null;
  video: Video;
  video2?: Video;
  capa: Midia;
  galeria: Midia[];
  antesDepois?: AntesDepois[];
}

export interface Servico {
  slug: string;
  nome: string;
  resumo: string;
  itens: string[];
}

export interface Pergunta {
  pergunta: string;
  resposta: string;
}
