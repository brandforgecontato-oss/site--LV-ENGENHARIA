"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { gsap } from "gsap";
import { site } from "@/lib/site";
import { CIDADE_MAX, NOME_MAX, OBSERVACOES_MAX, OPCOES, leadToWhatsAppUrl, normalizePhoneBR, type Lead } from "@/lib/lead";
import { OptionGroup, ProgressCota, TextField } from "./Fields";

const TOTAL = 5;
const TITULOS = ["Tipo de obra", "Local e tamanho", "Momento", "Investimento", "Contato"] as const;

type Data = {
  tipo: string;
  cidade: string;
  metragem: string;
  inicio: string;
  projeto: string;
  terreno: string;
  investimento: string;
  nome: string;
  whatsapp: string;
  observacoes: string;
  aceite: boolean;
};

type Errors = Partial<Record<keyof Data, string>>;

const strOpt = (arr: readonly string[]) => arr.map((v) => ({ value: v, label: v }));

const vazio: Data = {
  tipo: "",
  cidade: "",
  metragem: "",
  inicio: "",
  projeto: "",
  terreno: "",
  investimento: "",
  nome: "",
  whatsapp: "",
  observacoes: "",
  aceite: false,
};

/** Máscara (62) 90000-0000 enquanto digita; aceita colagem com +55. */
function maskPhone(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
  d = d.slice(0, 11);
  if (d.length === 0) return "";
  if (d.length <= 2) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function validate(step: number, d: Data): Errors {
  const e: Errors = {};
  if (step === 0 && !d.tipo) e.tipo = "Escolha o tipo de obra para continuar.";
  if (step === 1) {
    if (d.cidade.trim().length < 2) e.cidade = "Informe a cidade ou o bairro da obra.";
    if (!d.metragem) e.metragem = "Escolha uma faixa de metragem (ou “Não sei”).";
  }
  if (step === 2) {
    if (!d.inicio) e.inicio = "Escolha a previsão de início.";
    if (!d.projeto) e.projeto = "Informe a situação do projeto arquitetônico.";
    if (!d.terreno) e.terreno = "Informe se o terreno ou imóvel já está disponível.";
  }
  if (step === 3 && !d.investimento) e.investimento = "Escolha uma faixa ou “Prefiro conversar”.";
  if (step === 4) {
    if (d.nome.trim().length < 2) e.nome = "Informe seu nome.";
    if (!normalizePhoneBR(d.whatsapp)) e.whatsapp = "Informe um WhatsApp válido com DDD, por exemplo (62) 90000-0000.";
    if (!d.aceite) e.aceite = "Para enviar, é preciso concordar com a política de privacidade.";
  }
  return e;
}

export default function QuoteForm() {
  const params = useSearchParams();
  const tipoParam = params.get("tipo");

  const [data, setData] = useState<Data>(() => {
    const t = OPCOES.tipo.find((o) => o.value === tipoParam);
    return { ...vazio, tipo: t ? t.value : "" };
  });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [focusTick, setFocusTick] = useState(0);
  const [sent, setSent] = useState<{ url: string; lead: Lead } | null>(null);
  const [submitError, setSubmitError] = useState("");

  const panelRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const dirRef = useRef(1);
  const movedRef = useRef(false);

  const set = useCallback(<K extends keyof Data>(key: K, value: Data[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  }, []);

  // Transição entre etapas (GSAP) e foco no título da nova etapa.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (movedRef.current) headingRef.current?.focus({ preventScroll: true });
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        panel,
        { opacity: 0, x: movedRef.current ? dirRef.current * 36 : 0, y: movedRef.current ? 0 : 16 },
        { opacity: 1, x: 0, y: 0, duration: 0.7, ease: "expo.out", clearProps: "transform,opacity" },
      );
      gsap.from(panel.querySelectorAll("[data-tile]"), {
        opacity: 0,
        y: 14,
        duration: 0.6,
        ease: "expo.out",
        stagger: 0.04,
        delay: 0.08,
        clearProps: "transform,opacity",
      });
    }, panel);
    return () => ctx.revert();
  }, [step, sent]);

  // Foca o primeiro campo inválido após uma tentativa de avanço.
  useEffect(() => {
    if (!focusTick) return;
    const el = panelRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    el?.focus();
  }, [focusTick]);

  const goTo = (n: number, dir: 1 | -1) => {
    dirRef.current = dir;
    movedRef.current = true;
    setErrors({});
    setStep(n);
    window.scrollTo({ top: Math.max(0, (panelRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY - 140), behavior: "auto" });
  };

  const next = () => {
    const e = validate(step, data);
    if (Object.keys(e).length) {
      setErrors(e);
      setFocusTick((t) => t + 1);
      return;
    }
    goTo(step + 1, 1);
  };

  const submit = () => {
    const e = validate(4, data);
    if (Object.keys(e).length) {
      setErrors(e);
      setFocusTick((t) => t + 1);
      return;
    }
    const digits = normalizePhoneBR(data.whatsapp)!;
    const lead: Lead = {
      tipo: OPCOES.tipo.find((o) => o.value === data.tipo)?.label ?? data.tipo,
      cidade: data.cidade.trim(),
      metragem: data.metragem,
      inicio: data.inicio,
      projeto: data.projeto,
      terreno: data.terreno,
      investimento: data.investimento,
      nome: data.nome.trim(),
      whatsapp: maskPhone(digits),
      observacoes: data.observacoes.trim() || undefined,
    };
    let url: string;
    try {
      url = leadToWhatsAppUrl(lead);
    } catch {
      setSubmitError("Não foi possível montar a mensagem. Revise os textos digitados (remova caracteres incomuns) e tente de novo.");
      return;
    }
    setSubmitError("");
    movedRef.current = true;
    setSent({ url, lead });
    // Navegação direta (não depende de pop-up; funciona no navegador do Instagram).
    window.location.href = url;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (step < TOTAL - 1) next();
    else submit();
  };

  if (sent) return <Sucesso sent={sent} panelRef={panelRef} headingRef={headingRef} />;

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Formulário de orçamento">
      <ProgressCota step={step} total={TOTAL} title={TITULOS[step]} />

      <div ref={panelRef}>
        {step === 0 && (
          <div className="space-y-6">
            <h2 ref={headingRef} tabIndex={-1} className="text-h3 outline-none">
              Que tipo de obra você precisa?
            </h2>
            <OptionGroup
              name="tipo"
              legend={<span className="sr-only">Tipo de obra</span>}
              options={OPCOES.tipo}
              value={data.tipo}
              onChange={(v) => set("tipo", v)}
              error={errors.tipo}
            />
          </div>
        )}

        {step === 1 && (
          <div className="space-y-8">
            <h2 ref={headingRef} tabIndex={-1} className="text-h3 outline-none">
              Onde será a obra e qual o tamanho?
            </h2>
            <TextField
              id="cidade"
              label="Cidade e bairro"
              maxLength={CIDADE_MAX}
              value={data.cidade}
              onChange={(e) => set("cidade", e.target.value)}
              error={errors.cidade}
              placeholder="Ex.: Goiânia, Setor Bueno"
              autoComplete="address-level2"
            />
            <OptionGroup
              name="metragem"
              legend="Metragem aproximada"
              options={strOpt(OPCOES.metragem)}
              value={data.metragem}
              onChange={(v) => set("metragem", v)}
              error={errors.metragem}
              columns={3}
            />
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8">
            <h2 ref={headingRef} tabIndex={-1} className="text-h3 outline-none">
              Em que momento está a sua obra?
            </h2>
            <OptionGroup
              name="inicio"
              legend="Previsão de início"
              options={strOpt(OPCOES.inicio)}
              value={data.inicio}
              onChange={(v) => set("inicio", v)}
              error={errors.inicio}
              columns={3}
            />
            <OptionGroup
              name="projeto"
              legend="Já possui projeto arquitetônico?"
              options={strOpt(OPCOES.projeto)}
              value={data.projeto}
              onChange={(v) => set("projeto", v)}
              error={errors.projeto}
              columns={3}
            />
            <OptionGroup
              name="terreno"
              legend="Terreno ou imóvel já disponível?"
              options={strOpt(OPCOES.terreno)}
              value={data.terreno}
              onChange={(v) => set("terreno", v)}
              error={errors.terreno}
            />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 ref={headingRef} tabIndex={-1} className="text-h3 outline-none">
              Qual a faixa de investimento prevista?
            </h2>
            <OptionGroup
              name="investimento"
              legend={<span className="sr-only">Investimento previsto</span>}
              hint="Serve apenas para direcionar a conversa. Não é proposta nem compromisso."
              options={strOpt(OPCOES.investimento)}
              value={data.investimento}
              onChange={(v) => set("investimento", v)}
              error={errors.investimento}
            />
          </div>
        )}

        {step === 4 && (
          <div className="space-y-7">
            <h2 ref={headingRef} tabIndex={-1} className="text-h3 outline-none">
              Como falamos com você?
            </h2>
            <TextField
              id="nome"
              label="Nome"
              maxLength={NOME_MAX}
              value={data.nome}
              onChange={(e) => set("nome", e.target.value)}
              error={errors.nome}
              autoComplete="name"
            />
            <TextField
              id="whatsapp"
              label="WhatsApp"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="(62) 90000-0000"
              value={data.whatsapp}
              onChange={(e) => set("whatsapp", maskPhone(e.target.value))}
              error={errors.whatsapp}
            />
            <TextField
              id="observacoes"
              label="Observações"
              optional
              multiline
              maxLength={OBSERVACOES_MAX}
              value={data.observacoes}
              onChange={(e) => set("observacoes", e.target.value)}
              hint={`${data.observacoes.length} / ${OBSERVACOES_MAX} caracteres`}
            />
            <div>
              <label htmlFor="aceite" className="flex min-h-11 cursor-pointer items-start gap-3 text-[0.95rem] text-concreto">
                <input
                  id="aceite"
                  type="checkbox"
                  checked={data.aceite}
                  onChange={(e) => set("aceite", e.target.checked)}
                  aria-invalid={errors.aceite ? true : undefined}
                  aria-describedby={errors.aceite ? "aceite-err" : undefined}
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className="relative mt-0.5 h-5 w-5 shrink-0 border border-concreto/70 transition-colors peer-checked:border-latao peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-latao after:absolute after:inset-[4px] after:scale-0 after:bg-latao after:transition-transform peer-checked:after:scale-100"
                />
                <span>Li e concordo com a política de privacidade. Meus dados serão usados apenas para montar a mensagem de WhatsApp.</span>
              </label>
              <p className="mt-1 pl-8 text-[0.95rem] text-concreto">
                <Link
                  href="/politica-de-privacidade/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-branco underline underline-offset-4 hover:text-latao"
                >
                  Ler a política de privacidade <span className="text-concreto">(abre em nova aba)</span>
                </Link>
              </p>
              {errors.aceite && (
                <p id="aceite-err" role="alert" className="mt-2 flex items-start gap-2 text-sm text-branco">
                  <span aria-hidden="true" className="rotulo mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center border border-latao text-latao">
                    !
                  </span>
                  {errors.aceite}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {step === TOTAL - 1 && (
        <p className="mt-8 text-sm text-concreto">
          Ao continuar, suas respostas e uma linha de prioridade (Alta, Média ou Baixa) são inseridas num link do WhatsApp e saem do seu aparelho para o WhatsApp/Meta ao abrir o link. Este site não guarda nada. A mensagem só chega à LV Engenharia quando você tocar em Enviar.
        </p>
      )}
      {submitError && (
        <p role="alert" className="mt-4 text-sm text-branco">
          {submitError}
        </p>
      )}

      <div className="mt-4 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => goTo(step - 1, -1)}
            className="inline-flex min-h-12 items-center justify-center border border-white/25 px-7 text-[0.95rem] font-medium text-branco transition-colors duration-500 hover:border-latao hover:text-latao"
          >
            Voltar
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center gap-3 bg-branco px-7 text-[0.95rem] font-medium text-grafite transition-colors duration-500 hover:bg-latao"
        >
          {step < TOTAL - 1 ? "Continuar" : "Abrir mensagem no WhatsApp"}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </form>
  );
}

function Sucesso({
  sent,
  panelRef,
  headingRef,
}: {
  sent: { url: string; lead: Lead };
  panelRef: React.RefObject<HTMLDivElement | null>;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
}) {
  const { lead, url } = sent;
  const linhas: [string, string][] = [
    ["Tipo de obra", lead.tipo],
    ["Local", lead.cidade],
    ["Metragem", lead.metragem],
    ["Previsão de início", lead.inicio],
    ["Projeto arquitetônico", lead.projeto],
    ["Terreno/imóvel", lead.terreno],
    ["Investimento previsto", lead.investimento],
    ["Nome", lead.nome],
    ["WhatsApp", lead.whatsapp],
  ];
  if (lead.observacoes) linhas.push(["Observações", lead.observacoes]);
  return (
    <div ref={panelRef} role="status" aria-live="polite">
      <p className="rotulo mb-4 !text-latao">Concluído</p>
      <h2 ref={headingRef} tabIndex={-1} className="text-h2 outline-none">
        Mensagem pronta no WhatsApp
      </h2>
      <p className="mt-5 max-w-xl text-lead text-concreto">
        Abrimos o WhatsApp com as suas respostas. Falta só tocar em enviar. Se ele não abrir, use o botão abaixo.
      </p>
      <a
        href={url}
        className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 bg-branco px-7 text-[0.95rem] font-medium text-grafite transition-colors duration-500 hover:bg-latao"
      >
        Abrir WhatsApp novamente <span aria-hidden="true">→</span>
      </a>

      <dl className="mt-12 divide-y divide-aco border-y border-aco">
        {linhas.map(([k, v]) => (
          <div key={k} className="grid gap-1 py-3 sm:grid-cols-[13rem_1fr] sm:gap-6">
            <dt className="rotulo">{k}</dt>
            <dd className="whitespace-pre-line break-words text-branco">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="rotulo mt-6 max-w-xl leading-relaxed">
        Este site não guarda o que você digitou. As respostas e a linha de prioridade seguiram no link wa.me aberto, passando pelo WhatsApp/Meta (o link pode ficar no histórico do navegador), e só chegam à LV Engenharia se você enviar a mensagem. Contato direto: {site.whatsapp.comercialFormatado}.
      </p>
    </div>
  );
}
