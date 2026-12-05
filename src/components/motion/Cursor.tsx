"use client";

import { useEffect, useRef, useState } from "react";

/** Cursor customizado: só com mouse (pointer: fine) e sem movimento reduzido. Cresce e mostra "Ver obra" sobre [data-cursor="obra"]. */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ok =
      window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(ok);
  }, []);

  useEffect(() => {
    const el = ring.current;
    if (!enabled || !el) return;
    let x = -100,
      y = -100,
      tx = -100,
      ty = -100,
      raf = 0,
      big = false,
      seen = false;

    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!seen) {
        seen = true;
        x = tx;
        y = ty;
        el.style.opacity = "1";
      }
      const over = (e.target as Element | null)?.closest?.('[data-cursor="obra"]');
      if (!!over !== big) {
        big = !!over;
        el.dataset.big = String(big);
      }
    };
    const leave = () => {
      el.style.opacity = "0";
      seen = false;
    };
    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={ring} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[90] opacity-0 transition-opacity duration-300 group/c" data-big="false">
      <div className="-translate-x-1/2 -translate-y-1/2">
        <div className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-branco/80 bg-branco/10 backdrop-blur-[1px] transition-[width,height,background-color,border-color] duration-500 ease-[var(--ease-obra)] [[data-big=true]_&]:h-24 [[data-big=true]_&]:w-24 [[data-big=true]_&]:border-transparent [[data-big=true]_&]:bg-branco">
          <span
            ref={label}
            className="rotulo !text-grafite scale-75 whitespace-nowrap opacity-0 transition-[opacity,transform] duration-300 [[data-big=true]_&]:scale-100 [[data-big=true]_&]:opacity-100"
          >
            Ver obra
          </span>
        </div>
      </div>
    </div>
  );
}
