"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Props = {
  src: string;
  poster: string;
  w: number;
  h: number;
  /** "inview": toca ao entrar na tela. "hover": toca ao passar o mouse (desktop) ou ao entrar na tela (toque). */
  mode?: "inview" | "hover";
  className?: string;
  alt?: string;
};

/** Poster em HTML estático + vídeo que só carrega e toca quando necessário. */
export default function LazyVideo({ src, poster, w, h, mode = "inview", className = "", alt = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduced || paused) {
      v.pause();
      return;
    }
    const play = () => void v.play().catch(() => {});
    const pause = () => v.pause();
    const fine = window.matchMedia("(pointer: fine)").matches;

    if (mode === "hover" && fine) {
      const host = (v.closest("[data-video-host]") as HTMLElement | null) ?? v;
      host.addEventListener("pointerenter", play);
      host.addEventListener("pointerleave", pause);
      host.addEventListener("focusin", play);
      host.addEventListener("focusout", pause);
      return () => {
        host.removeEventListener("pointerenter", play);
        host.removeEventListener("pointerleave", pause);
        host.removeEventListener("focusin", play);
        host.removeEventListener("focusout", pause);
      };
    }

    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? play() : pause()), { threshold: 0.45 });
    io.observe(v);
    return () => io.disconnect();
  }, [mode, reduced, paused]);

  const video = (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      width={w}
      height={h}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={`h-full w-full object-cover ${className}`}
    >
      <source src={src} type="video/mp4" />
    </video>
  );

  // Modo "hover": o vídeo fica dentro de um link e só toca por ação do usuário; sem botão (evita controle dentro de <a>).
  if (mode === "hover") return video;

  return (
    <div className="relative h-full w-full">
      {video}
      {!reduced && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-pressed={paused}
          aria-label={paused ? "Reproduzir vídeo" : "Pausar vídeo"}
          className="rotulo absolute bottom-3 right-3 z-10 inline-flex min-h-11 min-w-11 items-center justify-center bg-grafite/70 px-3 text-branco transition-colors hover:text-latao focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-latao"
        >
          <span aria-hidden="true">{paused ? "Play" : "Pausa"}</span>
        </button>
      )}
    </div>
  );
}
