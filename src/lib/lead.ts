import { site, whatsappLink } from "./site";

/** Opções do formulário (texto verbatim da spec §7). Fonte única para a interface e para a pontuação. */
export const OPCOES = {
  tipo: [
    { value: "residencia", label: "Residência" },
    { value: "galpao", label: "Galpão comercial/industrial" },
    { value: "comercial", label: "Estabelecimento comercial" },
    { value: "reforma", label: "Reforma" },
    { value: "retrofit", label: "Retrofit/modernização" },
    { value: "gerenciamento", label: "Gerenciamento de obra" },
    { value: "outro", label: "Outro" },
  ],
  metragem: ["Até 100 m²", "100–250 m²", "250–500 m²", "500–1.000 m²", "Acima de 1.000 m²", "Não sei"],
  inicio: ["Imediato", "Até 3 meses", "3 a 6 meses", "Acima de 6 meses", "Ainda pesquisando"],
  projeto: ["Sim", "Em desenvolvimento", "Não"],
  terreno: ["Sim", "Não"],
  investimento: ["Até R$ 150 mil", "R$ 150–500 mil", "R$ 500 mil–1,5 mi", "Acima de R$ 1,5 mi", "Prefiro conversar"],
} as const;

export const OBSERVACOES_MAX = 500;

export type Lead = {
  /** Rótulo legível do tipo de obra (ex.: "Residência"). */
  tipo: string;
  cidade: string;
  metragem: string;
  inicio: string;
  projeto: string;
  terreno: string;
  investimento: string;
  nome: string;
  whatsapp: string;
  observacoes?: string;
};

export type Prioridade = "Alta" | "Média" | "Baixa";

/** Remove tudo que não é dígito, tira o 55 do país e valida o DDD (11–99). Retorna só dígitos ou null. */
export function normalizePhoneBR(input: string): string | null {
  let d = (input ?? "").replace(/\D/g, "");
  if ((d.length === 12 || d.length === 13) && d.startsWith("55")) d = d.slice(2);
  if (d.length !== 10 && d.length !== 11) return null;
  const ddd = Number(d.slice(0, 2));
  if (ddd < 11 || ddd > 99) return null;
  return d;
}

const norm = (s: string) => s.trim().toLowerCase().replace(/[‐-―−]/g, "-");

function pontosInicio(v: string): number {
  switch (norm(v)) {
    case "imediato":
      return 3;
    case "até 3 meses":
      return 2;
    case "3 a 6 meses":
      return 1;
    default:
      return 0;
  }
}

function pontosInvestimento(v: string): number {
  switch (norm(v)) {
    case "acima de r$ 1,5 mi":
    case "r$ 500 mil-1,5 mi":
      return 3;
    case "r$ 150-500 mil":
      return 2;
    case "até r$ 150 mil":
    case "prefiro conversar":
      return 1;
    default:
      return 0;
  }
}

export function scoreLead(l: Lead): Prioridade {
  let p = pontosInicio(l.inicio) + pontosInvestimento(l.investimento);
  const projeto = norm(l.projeto);
  if (projeto === "sim") p += 2;
  else if (projeto === "em desenvolvimento") p += 1;
  if (norm(l.terreno) === "sim") p += 1;
  return p >= 7 ? "Alta" : p >= 4 ? "Média" : "Baixa";
}

export function buildWhatsAppMessage(l: Lead): string {
  const obs = (l.observacoes ?? "").trim().slice(0, OBSERVACOES_MAX);
  const linhas = [
    "Olá, LV Engenharia! Gostaria de solicitar um orçamento.",
    "",
    `Tipo de obra: ${l.tipo}`,
    `Local: ${l.cidade}`,
    `Metragem: ${l.metragem}`,
    `Previsão de início: ${l.inicio}`,
    `Projeto arquitetônico: ${l.projeto}`,
    `Terreno/imóvel: ${l.terreno}`,
    `Investimento previsto: ${l.investimento}`,
    `Nome: ${l.nome}`,
    `WhatsApp: ${l.whatsapp}`,
  ];
  if (obs) linhas.push(`Observações: ${obs}`);
  linhas.push("", `Prioridade: ${scoreLead(l)}`);
  return linhas.join("\n");
}

export function leadToWhatsAppUrl(l: Lead): string {
  return whatsappLink(site.whatsapp.comercial, buildWhatsAppMessage(l));
}
