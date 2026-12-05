"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";

let firstMount = true;

/**
 * Cortina grafite com o traço do logo, em cada navegação (template.tsx remonta a cada rota).
 * Começa invisível: sem JS ou no primeiro carregamento nada cobre o conteúdo. Dura ~650ms.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const curtain = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = curtain.current;
    if (firstMount) {
      firstMount = false;
      return;
    }
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const paths = el.querySelectorAll("path");
    const ctx = gsap.context(() => {
      gsap.set(el, { autoAlpha: 1, yPercent: 0 });
      gsap.set(paths, { strokeDashoffset: 1 });
      gsap
        .timeline()
        .to(paths, { strokeDashoffset: 0, duration: 0.4, ease: "power2.inOut", stagger: 0.05 })
        .to(el, { yPercent: -100, duration: 0.45, ease: "expo.inOut" }, ">0.02")
        .set(el, { autoAlpha: 0 });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <div
        ref={curtain}
        aria-hidden="true"
        className="pointer-events-none invisible fixed inset-0 z-[80] flex items-center justify-center bg-grafite opacity-0"
      >
        <svg viewBox="0 0 150 116" fill="none" className="w-40 text-branco md:w-56">
          <g stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path pathLength={1} strokeDasharray="1" d="M5 110V40L60 8l16 9" />
            <path pathLength={1} strokeDasharray="1" d="M42 96V40L92 8l48 30" />
            <path pathLength={1} strokeDasharray="1" d="M97 46l-1 50h17" />
            <path pathLength={1} strokeDasharray="1" d="M118 70l10 30 12-38" />
            <path pathLength={1} strokeDasharray="1" d="M5 110H145" strokeWidth="2" />
          </g>
        </svg>
      </div>
      {children}
    </>
  );
}
