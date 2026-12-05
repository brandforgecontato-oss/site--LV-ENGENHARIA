"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Mídia com revelação por cortina (clip-path) e parallax sutil. O conteúdo está no HTML; sem JS fica visível. */
export default function CurtainMedia({
  children,
  className = "",
  parallax = 8,
}: {
  children: ReactNode;
  className?: string;
  parallax?: number;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.3,
          ease: "expo.inOut",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        },
      );
      if (inner.current && parallax) {
        gsap.fromTo(
          inner.current,
          { yPercent: -parallax },
          { yPercent: parallax, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      }
    }, el);
    return () => ctx.revert();
  }, [parallax]);

  return (
    <div ref={wrap} className={`relative overflow-hidden ${className}`}>
      <div ref={inner} className="absolute inset-x-0 -inset-y-[9%] will-change-transform">
        {children}
      </div>
    </div>
  );
}
