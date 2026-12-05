"use client";

import { useEffect, useRef } from "react";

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

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
  }, [mode]);

  return (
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
}
