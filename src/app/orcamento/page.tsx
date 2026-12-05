import type { Metadata } from "next";
import { Suspense } from "react";
import Container from "@/components/ui/Container";
import Cota from "@/components/ui/Cota";
import QuoteForm from "@/components/orcamento/QuoteForm";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Solicite seu orçamento",
  description:
    "Responda cinco perguntas rápidas sobre a sua obra em Goiânia e envie o pedido de orçamento já organizado para o WhatsApp da LV Engenharia.",
  alternates: { canonical: "/orcamento/" },
  openGraph: {
    url: "/orcamento/",
    title: "Solicite seu orçamento | LV Engenharia",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
};

const garantias = [
  { t: "Acesso direto aos engenheiros", d: "Quem responde é a equipe técnica, sem intermediários." },
  { t: "Orçamento personalizado", d: "Cada obra é orçada pelo seu escopo, local e complexidade." },
  { t: "Sem tabela pública de preços", d: "Valores genéricos seriam imprecisos. Avaliamos o seu caso." },
];

export default function Orcamento() {
  return (
    <div className="pb-24 pt-32 sm:pt-40">
      <Container>
        <p className="rotulo mb-4">Orçamento</p>
        <h1 className="text-h1 max-w-4xl">Solicite seu orçamento</h1>
        <p className="mt-5 max-w-2xl text-lead text-concreto">
          Cinco etapas curtas para entendermos a sua obra. Ao final, o pedido segue organizado para o WhatsApp da LV Engenharia.
        </p>
        <Cota label="5 ETAPAS" trigger="mount" className="mt-10 max-w-md" />

        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Suspense fallback={<p className="rotulo" aria-live="polite">Carregando formulário…</p>}>
              <QuoteForm />
            </Suspense>
            <noscript>
              <p className="border border-aco bg-grafite-2 p-5 text-concreto">
                Este formulário precisa de JavaScript. Para pedir um orçamento agora, fale direto pelo WhatsApp:{" "}
                <a className="text-branco underline underline-offset-4" href={whatsappLink(site.whatsapp.comercial)}>
                  {site.whatsapp.comercialFormatado}
                </a>
                .
              </p>
            </noscript>
          </div>

          <aside className="lg:col-span-5 lg:pl-8" aria-label="Como funciona">
            <p className="rotulo mb-6">Como funciona</p>
            <ul className="divide-y divide-aco border-y border-aco">
              {garantias.map((g, i) => (
                <li key={g.t} className="grid grid-cols-[2.5rem_1fr] gap-3 py-5">
                  <span className="rotulo !text-latao">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-medium text-branco">{g.t}</p>
                    <p className="mt-1 text-[0.95rem] text-concreto">{g.d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[0.95rem] text-concreto">
              Prefere falar direto?{" "}
              <a
                href={whatsappLink(site.whatsapp.comercial)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-branco underline underline-offset-4 transition-colors hover:text-latao"
              >
                WhatsApp {site.whatsapp.comercialFormatado}
              </a>
            </p>
          </aside>
        </div>
      </Container>
    </div>
  );
}
