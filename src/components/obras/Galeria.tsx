"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import type { Midia } from "@/content/types";
import { useLenis } from "@/components/providers/SmoothScroll";
import Curtain from "./Curtain";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Galeria({ itens, titulo }: { itens: Midia[]; titulo: string }) {
  const [aberto, setAberto] = useState<number | null>(null);
  const [montado, setMontado] = useState(false);
  const gatilho = useRef<HTMLElement | null>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const fechar = useRef<HTMLButtonElement>(null);
  const touchX = useRef<number | null>(null);
  const lenis = useLenis();
  const total = itens.length;

  useEffect(() => setMontado(true), []);

  const abrir = (i: number, e: MouseEvent<HTMLButtonElement>) => {
    gatilho.current = e.currentTarget;
    setAberto(i);
  };
  const fecharTudo = useCallback(() => setAberto(null), []);
  const ir = useCallback((d: number) => setAberto((i) => (i === null ? i : (i + d + total) % total)), [total]);

  // Trava o scroll e foca o diálogo.
  useEffect(() => {
    if (aberto === null) return;
    lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // tudo fora do diálogo (portado no body) fica inerte enquanto ele está aberto
    const inerted: HTMLElement[] = [];
    for (const el of Array.from(document.body.children)) {
      if (!(el instanceof HTMLElement) || el === dialog.current || el.inert) continue;
      if (el.tagName === "SCRIPT" || el.tagName === "STYLE") continue;
      el.inert = true;
      inerted.push(el);
    }
    fechar.current?.focus();
    return () => {
      for (const el of inerted) el.inert = false;
      document.body.style.overflow = prev;
      lenis?.start();
      gatilho.current?.focus();
    };
  }, [aberto === null, lenis]); // eslint-disable-line react-hooks/exhaustive-deps

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      fecharTudo();
    } else if (e.key === "ArrowRight") ir(1);
    else if (e.key === "ArrowLeft") ir(-1);
    else if (e.key === "Tab") {
      const f = dialog.current?.querySelectorAll<HTMLElement>("button");
      if (!f?.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  const atual = aberto !== null ? itens[aberto] : null;

  return (
    <>
      <div className="columns-2 gap-3 sm:gap-4 lg:columns-3">
        {itens.map((m, i) => (
          <Curtain key={m.src} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={(e) => abrir(i, e)}
              aria-label={`Ampliar imagem ${i + 1} de ${total}: ${m.alt}`}
              data-cursor="obra"
              className="group block w-full overflow-hidden bg-grafite-2"
            >
              <img
                src={m.src}
                alt={m.alt}
                width={m.w}
                height={m.h}
                loading="lazy"
                decoding="async"
                className="h-auto w-full transition-transform duration-[1200ms] ease-[var(--ease-obra)] group-hover:scale-[1.04]"
              />
            </button>
          </Curtain>
        ))}
      </div>

      {montado &&
        atual &&
        aberto !== null &&
        createPortal(
          <div
            ref={dialog}
            role="dialog"
            aria-modal="true"
            aria-label={`Galeria de imagens: ${titulo}`}
            data-lenis-prevent
            onKeyDown={onKey}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              touchX.current = null;
              if (Math.abs(dx) > 50) ir(dx < 0 ? 1 : -1);
            }}
            className="fixed inset-0 z-[200] flex flex-col bg-grafite/95 backdrop-blur-sm"
          >
            <div className="flex items-center justify-between px-5 py-4 sm:px-8">
              <p className="rotulo" aria-live="polite">
                {pad(aberto + 1)} / {pad(total)}
              </p>
              <button
                ref={fechar}
                type="button"
                onClick={fecharTudo}
                className="min-h-11 min-w-11 px-3 text-[0.9rem] text-gelo transition-colors hover:text-latao"
              >
                Fechar
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
              <img
                key={atual.src}
                src={atual.src}
                alt={atual.alt}
                width={atual.w}
                height={atual.h}
                decoding="async"
                className="max-h-full max-w-full object-contain"
              />
              <button
                type="button"
                onClick={() => ir(-1)}
                aria-label="Imagem anterior"
                className="absolute left-1 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-gelo transition-colors hover:text-latao sm:left-6"
              >
                <svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                  <path d="M10 1 1 10l9 9" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => ir(1)}
                aria-label="Próxima imagem"
                className="absolute right-1 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-gelo transition-colors hover:text-latao sm:right-6"
              >
                <svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                  <path d="m2 1 9 9-9 9" />
                </svg>
              </button>
            </div>
            <p className="px-5 py-4 text-center text-[0.9rem] text-concreto sm:px-8">{atual.alt}</p>
          </div>,
          document.body,
        )}
    </>
  );
}
