"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { categorias, obras } from "@/content/obras";
import ObraCard from "./ObraCard";

gsap.registerPlugin(Flip);

type Filtro = "Todas" | (typeof categorias)[number];

const layout = [
  "lg:col-span-7",
  "lg:col-span-5 lg:mt-32",
  "lg:col-span-5 lg:col-start-1",
  "lg:col-span-6 lg:col-start-7 lg:mt-24",
];

export default function ObrasIndex() {
  const [filtro, setFiltro] = useState<Filtro>("Todas");
  const gridRef = useRef<HTMLDivElement>(null);
  const state = useRef<Flip.FlipState | null>(null);

  const lista = filtro === "Todas" ? obras : obras.filter((o) => o.categoria === filtro);

  const ctx = useRef<gsap.Context | null>(null);

  // Contexto único: tudo o que o filtro anima é revertido ao desmontar.
  useLayoutEffect(() => {
    ctx.current = gsap.context(() => {}, gridRef);
    return () => {
      ctx.current?.revert();
      ctx.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    if (!state.current || !gridRef.current || !ctx.current) return;
    const s = state.current;
    state.current = null;
    ctx.current.add(() => {
      Flip.from(s, {
        duration: 0.8,
        ease: "power3.inOut",
        absolute: false,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.15 }),
      });
    });
  }, [filtro]);

  const escolher = (f: Filtro) => {
    if (f === filtro) return;
    if (gridRef.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // encerra animações em andamento antes de capturar o novo estado
      Flip.killFlipsOf(gridRef.current.querySelectorAll("[data-flip-id]"));
      gsap.killTweensOf(gridRef.current.querySelectorAll("[data-flip-id]"));
      state.current = Flip.getState(gridRef.current.querySelectorAll("[data-flip-id]"));
    }
    setFiltro(f);
  };

  const opcoes: Filtro[] = ["Todas", ...categorias];

  return (
    <>
      <div role="group" aria-label="Filtrar obras por categoria" className="flex flex-wrap gap-x-2 gap-y-2">
        {opcoes.map((o) => (
          <button
            key={o}
            type="button"
            aria-pressed={filtro === o}
            onClick={() => escolher(o)}
            className={`min-h-11 border px-5 text-[0.9rem] transition-colors duration-300 ${
              filtro === o
                ? "border-latao bg-latao text-grafite"
                : "border-aco text-gelo hover:border-latao hover:text-latao"
            }`}
          >
            {o}
          </button>
        ))}
        <p className="rotulo ml-auto self-center" aria-live="polite">
          {String(lista.length).padStart(2, "0")} {lista.length === 1 ? "obra" : "obras"}
        </p>
      </div>

      <div ref={gridRef} className="mt-14 grid grid-cols-1 gap-x-10 gap-y-20 lg:mt-20 lg:grid-cols-12 lg:gap-y-28">
        {lista.map((obra, i) => (
          <ObraCard key={obra.slug} obra={obra} priority={i === 0} className={layout[i % layout.length]} />
        ))}
      </div>
    </>
  );
}
