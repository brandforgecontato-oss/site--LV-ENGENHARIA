"use client";

import { useEffect, useRef } from "react";
import type { Video } from "@/content/types";

type Props = {
  video: Video;
  className?: string;
  /** "hero": toca ao montar. "view": toca apenas enquanto visível. */
  mode?: "hero" | "view";
  alt: string;
  eager?: boolean;
};

/** Vídeo mudo em loop. Com movimento reduzido, mostra só o poster. */
export default function VideoPlayer({ video, className = "", mode = "hero", alt, eager = false }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
  }, [mode]);

  return (
    <video
      ref={ref}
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
  );
}
