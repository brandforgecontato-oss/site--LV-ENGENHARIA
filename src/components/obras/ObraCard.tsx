"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Obra } from "@/content/types";
import { useReducedMotion } from "@/lib/useReducedMotion";

export default function ObraCard({ obra, className = "", priority = false }: { obra: Obra; className?: string; priority?: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  // Movimento reduzido ativado durante a sessão: pausa o que estiver tocando.
  useEffect(() => {
    if (reduced) videoRef.current?.pause();
  }, [reduced]);

  // Toque: reproduz quando >= 60% visível.
  useEffect(() => {
    const v = videoRef.current;
    const box = boxRef.current;
    if (!v || !box || reduced || !window.matchMedia("(pointer: coarse)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.6) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: [0, 0.6, 1] },
    );
    io.observe(box);
    return () => io.disconnect();
  }, [reduced]);

  const play = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || reduced) return;
    videoRef.current?.play().catch(() => {});
  };
  const stop = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    videoRef.current?.pause();
  };

  const { capa, video } = obra;

  return (
    <article data-flip-id={obra.slug} className={className}>
      <Link
        href={`/obras/${obra.slug}/`}
        data-cursor="obra"
        className="group block"
        onPointerEnter={play}
        onPointerLeave={stop}
      >
        <div ref={boxRef} className="relative aspect-[4/5] overflow-hidden bg-grafite-2">
          <img
            src={capa.src}
            alt={capa.alt}
            width={capa.w}
            height={capa.h}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-obra)] group-hover:scale-[1.03]"
          />
          <video
            ref={videoRef}
            src={video.src}
            poster={video.poster}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 [@media(pointer:coarse)]:opacity-100"
          />
          <span
            className={`rotulo absolute left-4 top-4 px-2 py-1 backdrop-blur-sm ${
              obra.status === "Em andamento" ? "bg-latao text-grafite" : "bg-grafite/70 text-gelo"
            }`}
          >
            {obra.status}
          </span>
        </div>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <div className="max-w-md">
            <p className="rotulo">{obra.categoria}</p>
            <h2 className="mt-2 text-h3 font-light transition-colors duration-500 group-hover:text-latao">{obra.titulo}</h2>
          </div>
          <p className="max-w-sm text-[0.95rem] leading-relaxed text-concreto sm:pt-6">{obra.resumo}</p>
        </div>
      </Link>
    </article>
  );
}
