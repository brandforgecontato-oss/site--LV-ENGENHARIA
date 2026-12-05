"use client";

import { useEffect, useRef, useState } from "react";
import type { Video } from "@/content/types";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Props = {
  video: Video;
  className?: string;
  /** "hero": toca ao montar. "view": toca apenas enquanto visível. */
  mode?: "hero" | "view";
  alt: string;
  eager?: boolean;
};

/** Vídeo mudo em loop, com botão de pausa. Com movimento reduzido, mostra só o poster. */
export default function VideoPlayer({ video, className = "", mode = "hero", alt, eager = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  // estado real do elemento (play() pode ser recusado pelo navegador), não só a intenção do usuário
  const [playing, setPlaying] = useState(false);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (!v.paused) {
      setPaused(true);
      return;
    }
    if (paused) {
      // retomada: o efeito volta a tocar respeitando a regra de visibilidade
      setPaused(false);
      return;
    }
    // o navegador recusou o autoplay: tenta de novo por gesto do usuário (o botão está sobre o vídeo, visível)
    v.play().catch(() => {});
  };

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduced || paused) {
      v.pause();
      return;
    }
    if (mode === "hero") {
      v.play().catch(() => {});
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [mode, reduced, paused]);

  const content = (
    <>
      <video
        ref={ref}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        src={video.src}
        poster={video.poster}
        width={video.w}
        height={video.h}
        muted
        loop
        playsInline
        preload={eager ? "metadata" : "none"}
        aria-label={alt}
        className={className}
      />
      {!reduced && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pausar vídeo" : "Reproduzir vídeo"}
          className="rotulo absolute bottom-3 right-3 z-10 inline-flex min-h-11 min-w-11 items-center justify-center bg-grafite/70 px-3 text-branco transition-colors hover:text-latao focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-latao"
        >
          <span aria-hidden="true">{playing ? "Pausa" : "Play"}</span>
        </button>
      )}
    </>
  );

  // "hero": o vídeo é um bloco no fluxo; o wrapper dá a referência de posição ao botão.
  // "view": o vídeo é absoluto dentro de uma seção relativa; o botão usa essa seção.
  return mode === "hero" ? <div className="relative">{content}</div> : content;
}
