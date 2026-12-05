/** Fonte única dos dados institucionais. Campos `null` escondem o bloco correspondente na interface. */
export const site = {
  nome: "LV Engenharia",
  url: "https://www.lvengenharia.com.br", // provisório: trocar quando o domínio for registrado
  descricao:
    "Construção, reforma e gestão de obras residenciais, comerciais e industriais em Goiânia. Planejamento, acompanhamento técnico e atenção aos detalhes, da estrutura ao acabamento.",
  cidade: "Goiânia",
  uf: "GO",
  whatsapp: {
    comercial: "5562995745335",
    comercialFormatado: "(62) 99574-5335",
    secundario: "5562985106970",
    secundarioFormatado: "(62) 98510-6970",
  },
  email: null as string | null,
  instagram: { usuario: "_lvengenharia", url: "https://www.instagram.com/_lvengenharia/" },
  endereco: {
    logradouro: "Avenida Portugal, 808, Sala 207, Galeria CCL",
    bairro: null as string | null,
    cidade: "Goiânia",
    uf: "GO",
    cep: "74150-030",
  },
  creaPJ: null as string | null,
  responsaveis: [
    { nome: "Vitor Rodrigues Pinheiro", titulo: "Engenheiro Civil", crea: "CREA-GO 1022460188D-GO" as string | null },
    { nome: "Lucas da Silva Melo", titulo: "Engenheiro Civil", crea: null as string | null },
  ],
} as const;

export type Site = typeof site;

/** Monta link wa.me. `text` é codificado aqui; não codifique antes. */
export function whatsappLink(number: string, text?: string): string {
  const base = `https://wa.me/${number}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const navegacao = [
  { href: "/#empresa", label: "Empresa" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/obras/", label: "Obras" },
  { href: "/#metodo", label: "Método" },
  { href: "/orcamento/", label: "Orçamento" },
] as const;
