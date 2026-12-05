"use client";

import { useCallback, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { AntesDepois as Par } from "@/content/types";

function Slider({ par }: { par: Par }) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const fromX = useCallback((x: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)));
  }, []);

  const onDown = (e: PointerEvent) => {
    dragging.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    fromX(e.clientX);
  };
  const onMove = (e: PointerEvent) => {
    if (dragging.current) fromX(e.clientX);
  };
  const onUp = () => {
    dragging.current = false;
  };

  const onKey = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 5;
    let next = pos;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = pos - step;
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") next = pos + step;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = 100;
    else return;
    e.preventDefault();
    setPos(Math.min(100, Math.max(0, next)));
  };

  const { antes, depois } = par;

  return (
    <div
      ref={box}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      data-cursor="arrastar"
      className="relative w-full select-none overflow-hidden bg-grafite-2 [touch-action:pan-y]"
      style={{ aspectRatio: `${antes.w} / ${antes.h}` }}
    >
      <img
        src={antes.src}
        alt={antes.alt}
        width={antes.w}
        height={antes.h}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <img
        src={depois.src}
        alt={depois.alt}
        width={depois.w}
        height={depois.h}
        loading="lazy"
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
      />
      <span className="rotulo pointer-events-none absolute left-3 top-3 bg-grafite/75 px-2 py-1 text-gelo">Antes</span>
      <span className="rotulo pointer-events-none absolute right-3 top-3 bg-grafite/75 px-2 py-1 text-gelo">Depois</span>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-latao" style={{ left: `${pos}%` }} />
      <div
        role="slider"
        tabIndex={0}
        aria-label={`Comparar antes e depois: ${par.legenda}`}
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)}% antes visível`}
        onKeyDown={onKey}
        className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full border border-latao bg-grafite/80 text-latao backdrop-blur-sm"
        style={{ left: `${pos}%` }}
      >
        <svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
          <path d="M6 1 1 6l5 5M14 1l5 5-5 5" />
        </svg>
      </div>
    </div>
  );
}

export default function AntesDepois({ pares }: { pares: Par[] }) {
  const [ativo, setAtivo] = useState(0);
  const id = useId();

  return (
    <div>
      <div role="tablist" aria-label="Comparações" className="mb-6 flex flex-wrap gap-2">
        {pares.map((p, i) => (
          <button
            key={p.legenda}
            role="tab"
            type="button"
            id={`${id}-tab-${i}`}
            aria-selected={ativo === i}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={ativo === i ? 0 : -1}
            onClick={() => setAtivo(i)}
            onKeyDown={(e) => {
              const n = pares.length;
              let next: number;
              if (e.key === "ArrowRight") next = (i + 1) % n;
              else if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
              else if (e.key === "Home") next = 0;
              else if (e.key === "End") next = n - 1;
              else return;
              e.preventDefault();
              setAtivo(next);
              (e.currentTarget.parentElement?.querySelectorAll<HTMLElement>('[role="tab"]')[next])?.focus();
            }}
            className={`min-h-11 border px-5 text-[0.9rem] transition-colors duration-300 ${
              ativo === i ? "border-latao bg-latao text-grafite" : "border-aco text-gelo hover:border-latao hover:text-latao"
            }`}
          >
            {p.legenda}
          </button>
        ))}
      </div>
      {pares.map((p, i) => (
        <div key={p.legenda} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} hidden={ativo !== i}>
          <Slider par={p} />
          <p className="rotulo mt-3">
            {String(i + 1).padStart(2, "0")} / {String(pares.length).padStart(2, "0")} · {p.legenda}. Arraste ou use as setas do teclado.
          </p>
        </div>
      ))}
    </div>
  );
}
