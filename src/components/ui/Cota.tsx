"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  label: string;
  orientation?: "horizontal" | "vertical";
  className?: string;
  /** Desenha ao entrar na tela (padrão) ou imediatamente. */
  trigger?: "scroll" | "mount";
};

/** Linha de cota de desenho técnico (latão), que se desenha ao aparecer. */
export default function Cota({ label, orientation = "horizontal", className = "", trigger = "scroll" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const line = el.querySelector("[data-cota-line]");
    const ticks = el.querySelectorAll("[data-cota-tick]");
    const text = el.querySelector("[data-cota-label]");
    const axis = orientation === "horizontal" ? "scaleX" : "scaleY";
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        paused: trigger === "scroll",
        defaults: { ease: "expo.out" },
      });
      tl.from(ticks, { scale: 0, duration: 0.5, stagger: 0.05 })
        .from(line, { [axis]: 0, duration: 1.2 }, "<0.1")
        .from(text, { opacity: 0, y: 6, duration: 0.6 }, "<0.5");
      if (trigger === "scroll") {
        ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => tl.play() });
      }
    }, el);
    return () => ctx.revert();
  }, [orientation, trigger]);

  const h = orientation === "horizontal";
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative flex items-center text-latao ${h ? "h-6 w-full flex-row" : "h-full w-6 flex-col"} ${className}`}
    >
      <span data-cota-tick className={`block bg-current ${h ? "h-4 w-px" : "h-px w-4"}`} />
      <span
        data-cota-line
        className={`relative block flex-1 bg-current/70 ${h ? "h-px origin-left" : "w-px origin-top"}`}
      />
      <span data-cota-tick className={`block bg-current ${h ? "h-4 w-px" : "h-px w-4"}`} />
      <span
        data-cota-label
        className={`rotulo absolute bg-grafite/0 px-2 text-latao ${
          h ? "left-1/2 -top-3.5 -translate-x-1/2" : "top-1/2 left-4 -translate-y-1/2 [writing-mode:vertical-rl]"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
