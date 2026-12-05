import { describe, expect, it } from "vitest";
import { buildWhatsAppMessage, leadToWhatsAppUrl, normalizePhoneBR, scoreLead, type Lead } from "./lead";

const base: Lead = {
  tipo: "Residência",
  cidade: "Goiânia, Setor Bueno",
  metragem: "250–500 m²",
  inicio: "Imediato",
  projeto: "Sim",
  terreno: "Sim",
  investimento: "Acima de R$ 1,5 mi",
  nome: "Maria da Conceição",
  whatsapp: "62995745335",
};

describe("normalizePhoneBR", () => {
  it("aceita máscara", () => expect(normalizePhoneBR("(62) 99574-5335")).toBe("62995745335"));
  it("remove +55", () => expect(normalizePhoneBR("+55 62 99574 5335")).toBe("62995745335"));
  it("aceita fixo de 10 dígitos", () => expect(normalizePhoneBR("(62) 3333-4444")).toBe("6233334444"));
  it("rejeita curto", () => expect(normalizePhoneBR("1234")).toBeNull());
  it("rejeita DDD inválido", () => expect(normalizePhoneBR("(05) 99574-5335")).toBeNull());
  it("rejeita vazio", () => expect(normalizePhoneBR("")).toBeNull());
});

describe("scoreLead", () => {
  it("Alta", () => expect(scoreLead(base)).toBe("Alta"));
  it("Baixa", () =>
    expect(
      scoreLead({ ...base, inicio: "Ainda pesquisando", investimento: "Prefiro conversar", projeto: "Não", terreno: "Não" }),
    ).toBe("Baixa"));
  it("Média", () =>
    expect(
      scoreLead({ ...base, inicio: "3 a 6 meses", investimento: "R$ 150–500 mil", projeto: "Em desenvolvimento", terreno: "Não" }),
    ).toBe("Média"));
});

describe("mensagem do WhatsApp", () => {
  const obs = "ção & #1 😀\nlinha 2";
  const lead = { ...base, observacoes: obs };

  it("URL começa no número comercial", () => {
    expect(leadToWhatsAppUrl(lead).startsWith("https://wa.me/5562995745335?text=")).toBe(true);
  });
  it("preserva acentos, &, #, emoji e quebra de linha", () => {
    const text = decodeURIComponent(new URL(leadToWhatsAppUrl(lead)).searchParams.get("text")!);
    expect(text).toContain(obs);
    expect(text).toContain("Prioridade: Alta");
  });
  it("trunca observações em 500 caracteres", () => {
    const msg = buildWhatsAppMessage({ ...base, observacoes: "x".repeat(600) });
    expect(msg).toContain("x".repeat(500));
    expect(msg).not.toContain("x".repeat(501));
  });
  it("truncamento mantém emoji na fronteira intacto", () => {
    const msg = buildWhatsAppMessage({ ...base, observacoes: "x".repeat(499) + "😀😀" });
    expect(msg).toContain("x".repeat(499) + "😀\n");
    expect(msg).not.toContain("😀😀");
    expect(() => encodeURIComponent(msg)).not.toThrow();
  });
  it("surrogate solitário não quebra encodeURIComponent", () => {
    const msg = buildWhatsAppMessage({ ...base, observacoes: "a\uD83Db", nome: "Jo\uDE00ão" });
    expect(() => encodeURIComponent(msg)).not.toThrow();
    expect(() => leadToWhatsAppUrl({ ...base, cidade: "\uD800" })).not.toThrow();
    expect(msg).toContain("�");
  });
  it("limita cidade (120) e nome (80)", () => {
    const msg = buildWhatsAppMessage({ ...base, cidade: "c".repeat(200), nome: "n".repeat(200) });
    expect(msg).toContain("Local: " + "c".repeat(120) + "\n");
    expect(msg).toContain("Nome: " + "n".repeat(80) + "\n");
  });
  it("omite observações vazias", () => {
    expect(buildWhatsAppMessage(base)).not.toContain("Observações");
  });
  it("prioridade é a última linha", () => {
    const lines = buildWhatsAppMessage(base).trimEnd().split("\n");
    expect(lines[lines.length - 1]).toBe("Prioridade: Alta");
  });
});
