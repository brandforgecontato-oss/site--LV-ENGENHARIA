"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal, { Line } from "@/components/ui/Reveal";
import Container from "@/components/ui/Container";
import { metodo } from "@/content/servicos";

gsap.registerPlugin(ScrollTrigger);

export default function Metodo() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bars = el.querySelectorAll<HTMLElement>("[data-prog]");
    const dots = Array.from(el.querySelectorAll<HTMLElement>("[data-dot]"));
    const ctx = gsap.context(() => {
      dots.forEach((d) => d.setAttribute("data-off", "true"));
      bars.forEach((b) => {
        const vertical = b.dataset.prog === "v";
        gsap.fromTo(
          b,
          vertical ? { scaleY: 0 } : { scaleX: 0 },
          {
            ...(vertical ? { scaleY: 1 } : { scaleX: 1 }),
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 70%",
              end: "bottom 55%",
              scrub: 0.4,
              onUpdate: (self) => {
                dots.forEach((d, i) => d.setAttribute("data-off", String(self.progress < i / (dots.length - 1) - 0.02)));
              },
            },
          },
        );
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section id="metodo" className="bg-gelo py-24 text-grafite md:py-40">
      <Container>
        <Reveal as="h2" mode="mask" className="max-w-3xl text-[length:var(--text-h2)] font-light">
          <Line>Método de trabalho:{" "}</Line>
          <Line>quatro etapas, uma sequência</Line>
        </Reveal>

        <div ref={root} className="relative mt-16 md:mt-28">
          {/* trilho e cota de progresso: vertical no celular, horizontal no desktop */}
          <div aria-hidden="true" className="absolute bottom-3 left-[7px] top-3 w-px bg-aco/25 md:hidden" />
          <div aria-hidden="true" data-prog="v" className="absolute bottom-3 left-[7px] top-3 w-px origin-top bg-latao md:hidden" />
          <div aria-hidden="true" className="absolute left-0 right-0 top-[7px] hidden h-px bg-aco/25 md:block" />
          <div aria-hidden="true" data-prog="h" className="absolute left-0 right-0 top-[7px] hidden h-px origin-left bg-latao md:block" />

          <ol className="grid gap-14 md:grid-cols-4 md:gap-8">
            {metodo.map((m, i) => (
              <li key={m.etapa} className="relative pl-10 md:pl-0 md:pt-14">
                <span
                  data-dot
                  aria-hidden="true"
                  className="absolute left-0 top-1 h-[15px] w-[15px] rounded-full border border-latao bg-latao transition-colors duration-500 data-[off=true]:bg-gelo md:top-0"
                />
                <p className="rotulo !text-aco">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-[length:var(--text-h3)] font-light">{m.etapa}</h3>
                <p className="mt-4 max-w-xs leading-relaxed text-aco">{m.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
