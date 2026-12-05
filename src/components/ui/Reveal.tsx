"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** "mask": cada filho direto sobe de dentro de uma máscara (títulos); "fade": sobe e aparece. */
  mode?: "mask" | "fade";
  delay?: number;
  stagger?: number;
};

/**
 * Revela conteúdo ao entrar na tela. O texto já está no HTML estático;
 * sem JS ou com movimento reduzido, nada fica escondido.
 */
export default function Reveal({ children, as: Tag = "div", className = "", mode = "fade", delay = 0, stagger = 0.08 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const targets = mode === "mask" ? el.querySelectorAll("[data-line]") : el.children;
      const items = targets.length ? targets : [el];
      gsap.from(items, {
        yPercent: mode === "mask" ? 105 : 0,
        y: mode === "fade" ? 28 : 0,
        opacity: mode === "fade" ? 0 : 1,
        duration: mode === "mask" ? 1.1 : 0.9,
        ease: "expo.out",
        delay,
        stagger,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, [mode, delay, stagger]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

/** Uma linha mascarada para usar dentro de <Reveal mode="mask">. */
export function Line({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <span data-line className={`block ${className}`}>
        {children}
      </span>
    </span>
  );
}
