"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import SceneErrorBoundary from "@/components/three/SceneErrorBoundary";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal, { Line } from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import HeroStatic from "./HeroStatic";

gsap.registerPlugin(ScrollTrigger);

const BuildingScene = dynamic(() => import("@/components/three/BuildingScene"), { ssr: false });

function canRun3D(): boolean {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4) return false;
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2");
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export default function Hero() {
  const [mode, setMode] = useState<"static" | "3d">("static");
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(true);
  const progress = useRef(0);
  const section = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const fallbackStatic = useCallback(() => {
    setReady(false);
    setMode("static");
  }, []);

  // movimento reduzido ativado durante a sessão: volta ao hero estático
  useEffect(() => {
    if (reduced) fallbackStatic();
  }, [reduced, fallbackStatic]);

  useEffect(() => {
    // Adia a decisão para depois do primeiro paint: o hero estático (com H1 e CTAs) já está na tela.
    const id = window.setTimeout(() => {
      if (canRun3D()) setMode("3d");
    }, 150);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const el = section.current;
    if (mode !== "3d" || !el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progress.current = self.progress;
      },
    });
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { threshold: 0 });
    io.observe(el);
    // a altura da seção mudou: recalcula as posições dos demais ScrollTriggers da página
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      st.kill();
      io.disconnect();
    };
  }, [mode]);

  // Voltou do 3D para o estático (falha de WebGL ou movimento reduzido): a altura mudou de novo.
  const was3d = useRef(false);
  useEffect(() => {
    if (mode === "3d") {
      was3d.current = true;
      return;
    }
    if (!was3d.current) return;
    was3d.current = false;
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(raf);
  }, [mode]);

  const is3d = mode === "3d";

  return (
    <section ref={section} aria-label="Apresentação" className={`relative ${is3d ? "h-[260svh]" : "h-dvh min-h-[640px]"}`}>
      <div className="sticky top-0 h-dvh min-h-[640px] overflow-hidden">
        {/* composição estática: sempre no HTML; some quando a cena 3D está pronta */}
        <div
          className={`absolute inset-x-0 top-[8%] bottom-[42%] transition-opacity duration-700 md:inset-y-0 md:left-[42%] md:right-0 ${
            ready ? "opacity-0" : "opacity-100"
          }`}
        >
          <HeroStatic className="h-full w-full" />
        </div>

        {is3d && (
          <div className="absolute inset-0" aria-hidden="true">
            <SceneErrorBoundary onError={fallbackStatic}>
              <BuildingScene progress={progress} active={active} onReady={() => setReady(true)} onLost={fallbackStatic} />
            </SceneErrorBoundary>
          </div>
        )}

        {/* leitura do texto sobre a cena */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-grafite via-grafite/80 to-transparent md:hidden" />

        <Container className="pointer-events-none relative flex h-full flex-col justify-end pb-10 pt-28 md:justify-center md:pb-0">
          <div className="max-w-[46rem]">
            <Reveal as="h1" mode="mask" className="text-[clamp(2.4rem,1.1rem+3.4vw,4.25rem)] font-light">
              <Line>Construção e gestão{" "}</Line>
              <Line>de obras de alto padrão{" "}</Line>
              <Line>em Goiânia</Line>
            </Reveal>
            <Reveal className="mt-6 max-w-xl text-[length:var(--text-lead)] leading-relaxed text-concreto" delay={0.5}>
              <p>
                Planejamento, acompanhamento técnico e atenção aos detalhes, da estrutura ao acabamento, com os engenheiros
                responsáveis à frente de cada etapa.
              </p>
            </Reveal>
            <Reveal className="pointer-events-auto mt-8 flex flex-wrap gap-3" delay={0.7}>
              <Button href="/orcamento/">Solicitar orçamento</Button>
              <Button href="/obras/" variant="ghost">
                Ver obras
              </Button>
            </Reveal>
          </div>
          {is3d && (
            <p className="rotulo mt-8 hidden md:block" aria-hidden="true">
              Role para erguer a estrutura
            </p>
          )}
        </Container>
      </div>
    </section>
  );
}
