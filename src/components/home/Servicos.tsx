"use client";

import { useState } from "react";
import Reveal, { Line } from "@/components/ui/Reveal";
import Container from "@/components/ui/Container";
import { servicos } from "@/content/servicos";

/** Uma imagem real de obra por serviço (preview sticky no desktop). */
const previews: Record<string, string> = {
  residencias: "/media/obras/residencia/g-2-5.webp",
  galpoes: "/media/obras/galpoes/g-28-5.webp",
  comerciais: "/media/obras/galpoes/g-22-5.webp",
  reformas: "/media/obras/retrofit/g7-27-5.webp",
  retrofit: "/media/obras/retrofit/g7-4-5.webp",
  gerenciamento: "/media/obras/residencia/g-1-5.webp",
  empreitada: "/media/obras/residencia/g-0-5.webp",
  "solucoes-tecnicas": "/media/obras/galpoes/g-15-5.webp",
};

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function Servicos() {
  const [open, setOpen] = useState(0);

  const hoverOpen = (i: number) => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setOpen(i);
  };

  return (
    <section id="servicos" className="relative bg-grafite py-24 md:py-40">
      <Container>
        <Reveal as="h2" mode="mask" className="max-w-4xl text-[length:var(--text-h2)] font-light">
          <Line>O que a LV executa{" "}</Line>
          <Line>e gerencia</Line>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12">
          <ul className="border-t border-white/15 lg:col-span-7">
            {servicos.map((s, i) => {
              const isOpen = open === i;
              return (
                <li key={s.slug} className="border-b border-white/15" onMouseEnter={() => hoverOpen(i)}>
                  <h3 className="!text-base !font-normal !leading-normal">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`servico-${s.slug}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      onFocus={() => hoverOpen(i)}
                      className="group flex min-h-16 w-full items-center gap-5 py-4 text-left md:gap-8"
                    >
                      <span className="rotulo w-7 shrink-0 transition-colors group-aria-expanded:text-latao">{pad(i)}</span>
                      <span
                        className={`flex-1 text-xl font-light transition-colors duration-500 md:text-[1.7rem] ${
                          isOpen ? "text-branco" : "text-concreto group-hover:text-branco"
                        }`}
                        style={{ fontVariationSettings: '"wdth" 112' }}
                      >
                        {s.nome}
                      </span>
                      <span aria-hidden="true" className="relative h-4 w-4 shrink-0 text-latao">
                        <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
                        <span
                          className={`absolute left-1/2 top-0 h-full w-px bg-current transition-transform duration-500 ${
                            isOpen ? "scale-y-0" : "scale-y-100"
                          }`}
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`servico-${s.slug}`}
                    role="region"
                    aria-label={s.nome}
                    className={`grid transition-[grid-template-rows,visibility] duration-500 ease-[var(--ease-obra)] [html:not(.js)_&]:visible [html:not(.js)_&]:grid-rows-[1fr] ${
                      isOpen ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="grid gap-6 pb-8 pl-12 md:grid-cols-2 md:pl-[3.75rem] md:pr-10">
                        <p className="leading-relaxed text-concreto">{s.resumo}</p>
                        <ul className="grid gap-2 text-sm">
                          {s.itens.map((it) => (
                            <li key={it} className="flex gap-3">
                              <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-latao" />
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="relative hidden lg:col-span-5 lg:block" aria-hidden="true">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-grafite-2">
              {servicos.map((s, i) => (
                <img
                  key={s.slug}
                  src={previews[s.slug]}
                  alt=""
                  width={900}
                  height={1600}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-obra)] ${
                    open === i || (open === -1 && i === 0) ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
                  }`}
                />
              ))}
              <span className="rotulo absolute bottom-4 left-4 bg-grafite/70 px-2 py-1">
                {open >= 0 ? pad(open) : "—"} / {pad(servicos.length - 1)}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
