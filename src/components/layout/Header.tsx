"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import Logo from "@/components/ui/Logo";
import { prefersReducedMotion, useLenis } from "@/components/providers/SmoothScroll";
import { navegacao, site, whatsappLink } from "@/lib/site";

const links = navegacao.filter((n) => n.href !== "/orcamento/");

export default function Header() {
  const pathname = usePathname() ?? "/";
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef(false);
  openRef.current = open;

  const focusInRef = useRef(false);

  // Fundo sólido após rolar; esconde ao descer, mostra ao subir. Foco dentro do header mantém-no visível.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    let raf = 0;
    const header = headerRef.current;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setSolid(y > 40);
      if (focusInRef.current) {
        setHidden(false);
      } else if (!openRef.current && !prefersReducedMotion()) {
        const dy = y - last;
        if (y < 120) setHidden(false);
        else if (dy > 6) setHidden(true);
        else if (dy < -6) setHidden(false);
      }
      last = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(update);
      }
    };
    const onFocusIn = () => {
      focusInRef.current = true;
      setHidden(false);
    };
    const onFocusOut = (e: FocusEvent) => {
      if (!header?.contains(e.relatedTarget as Node | null)) focusInRef.current = false;
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    header?.addEventListener("focusin", onFocusIn);
    header?.addEventListener("focusout", onFocusOut);
    return () => {
      window.removeEventListener("scroll", onScroll);
      header?.removeEventListener("focusin", onFocusIn);
      header?.removeEventListener("focusout", onFocusOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // Fecha o menu ao trocar de página.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Bloqueio de rolagem, animação, Esc e armadilha de foco enquanto o menu está aberto.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    lenisRef.current?.stop();
    const prev = html.style.overflow;
    html.style.overflow = "hidden";

    const panel = panelRef.current;
    const ctx = gsap.context(() => {
      if (panel && !prefersReducedMotion()) {
        gsap.fromTo(
          panel.querySelectorAll("[data-menu-item]"),
          { yPercent: 60, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.07, delay: 0.12, clearProps: "transform,opacity" },
        );
      }
    }, panel ?? undefined);

    // Modal: tudo fora do painel fica inerte (link de pular, header, main, rodapé, botão flutuante do WhatsApp...).
    const background: HTMLElement[] = [];
    for (let node: HTMLElement | null = panel; node && node !== document.body; node = node.parentElement) {
      const parent = node.parentElement;
      if (!parent) break;
      for (const sib of Array.from(parent.children)) {
        if (sib !== node && sib instanceof HTMLElement && !sib.hasAttribute("inert") && sib.tagName !== "SCRIPT") {
          background.push(sib);
        }
      }
    }
    background.forEach((el) => el.setAttribute("inert", ""));

    panel?.querySelector<HTMLElement>("[data-menu-close]")?.focus();

    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    mq.addEventListener("change", onMq);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const nodes = Array.from(panelRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? []).filter(
        (el) => el.offsetParent !== null,
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const lastEl = nodes[nodes.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && active === lastEl) {
        e.preventDefault();
        first.focus();
      } else if (!nodes.includes(active as HTMLElement)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      ctx.revert();
      background.forEach((el) => el.removeAttribute("inert"));
      html.style.overflow = prev;
      lenisRef.current?.start();
      // devolve o foco a um controle visível: o botão do menu no celular, o logo quando a tela virou desktop
      const toggle = toggleRef.current;
      const target = toggle && toggle.offsetParent !== null ? toggle : headerRef.current?.querySelector<HTMLElement>("a[href]");
      target?.focus({ preventScroll: true });
    };
  }, [open]);

  // Lenis criado ou destruído com o menu aberto: mantém a rolagem parada sem reexecutar o efeito do menu.
  useEffect(() => {
    if (openRef.current) lenis?.stop();
  }, [lenis]);

  // Âncoras da home: rolagem suave com Lenis quando já estamos na home.
  const onNav = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    const wasOpen = openRef.current;
    if (wasOpen) setOpen(false);
    if (!href.startsWith("/#") || pathname !== "/") return;
    const target = document.querySelector<HTMLElement>(href.slice(1));
    if (!target) return;
    e.preventDefault();
    history.pushState(null, "", href);
    const go = () => {
      // lê a instância na hora: o Lenis pode ter sido recriado ou destruído durante o atraso
      const l = lenisRef.current;
      if (!target.isConnected) return;
      if (l) l.scrollTo(target, { offset: -72 });
      else target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    };
    // Se o menu estava aberto, o Lenis acabou de ser religado.
    if (wasOpen) setTimeout(go, 60);
    else go();
  };

  const isActive = (href: string) => href !== "/" && !href.includes("#") && pathname.startsWith(href.replace(/\/$/, ""));

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed inset-x-0 top-0 z-[70] transition-[transform,background-color,backdrop-filter] duration-500 ease-[var(--ease-obra)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${solid && !open ? "bg-grafite/80 backdrop-blur-md" : "bg-transparent"}`}
      >
        <div className="mx-auto flex h-[4.5rem] w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-14">
          <Link
            href="/"
            aria-label="LV Engenharia, página inicial"
            onClick={() => open && close()}
            className="flex min-h-11 items-center text-branco"
          >
            <Logo className="h-9 w-auto lg:h-10" />
          </Link>

          <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
            {links.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={(e) => onNav(e, n.href)}
                aria-current={isActive(n.href) ? "page" : undefined}
                className="group relative inline-flex min-h-11 items-center text-[0.95rem] text-branco/85 transition-colors hover:text-branco aria-[current=page]:text-branco"
              >
                {n.label}
                <span className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-latao transition-transform duration-500 ease-[var(--ease-obra)] group-hover:scale-x-100 group-aria-[current=page]:scale-x-100" />
              </Link>
            ))}
            <Link
              href="/orcamento/"
              className="inline-flex min-h-11 items-center bg-branco px-5 text-[0.9rem] font-medium text-grafite transition-colors duration-500 hover:bg-latao"
            >
              Solicitar orçamento
            </Link>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-haspopup="dialog"
            aria-label="Abrir menu"
            className="relative flex h-11 w-11 items-center justify-center text-branco lg:hidden"
          >
            <span aria-hidden="true" className="relative block h-3 w-7">
              <span
                className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ease-[var(--ease-obra)] ${
                  open ? "top-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ease-[var(--ease-obra)] ${
                  open ? "top-1/2 -rotate-45" : "bottom-0"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        id="menu-mobile"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        data-lenis-prevent
        className={`fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-grafite px-5 pb-8 pt-28 transition-[opacity,visibility] duration-500 sm:px-8 lg:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <div className="absolute inset-x-0 top-0 mx-auto flex h-[4.5rem] w-full max-w-[1440px] items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label="LV Engenharia, página inicial" onClick={close} className="flex min-h-11 items-center text-branco">
            <Logo className="h-9 w-auto" />
          </Link>
          <button
            type="button"
            data-menu-close
            onClick={close}
            aria-label="Fechar menu"
            className="relative flex h-11 w-11 items-center justify-center text-branco"
          >
            <span aria-hidden="true" className="relative block h-3 w-7">
              <span className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
              <span className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
            </span>
          </button>
        </div>
        <nav aria-label="Menu principal" className="flex flex-col">
          {links.map((n, i) => (
            <div key={n.href} className="overflow-hidden border-b border-aco/60">
              <Link
                data-menu-item
                href={n.href}
                onClick={(e) => onNav(e, n.href)}
                aria-current={isActive(n.href) ? "page" : undefined}
                className="flex min-h-16 items-baseline gap-4 py-4 text-[clamp(1.9rem,8vw,3rem)] font-light text-branco aria-[current=page]:text-latao"
              >
                <span className="rotulo w-7 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-expandida">{n.label}</span>
              </Link>
            </div>
          ))}
        </nav>
        <Link
          href="/orcamento/"
          onClick={close}
          className="mt-8 inline-flex min-h-14 items-center justify-center bg-branco px-7 text-base font-medium text-grafite"
        >
          Solicitar orçamento
        </Link>
        <div className="mt-auto pt-12">
          <p className="rotulo mb-3">Contato</p>
          <ul className="space-y-1 text-[0.98rem] text-branco">
            <li>
              <a className="inline-flex min-h-11 items-center" href={whatsappLink(site.whatsapp.comercial)} target="_blank" rel="noopener noreferrer">
                WhatsApp {site.whatsapp.comercialFormatado}
              </a>
            </li>
            <li>
              <a className="inline-flex min-h-11 items-center" href={site.instagram.url} target="_blank" rel="noopener noreferrer">
                Instagram @{site.instagram.usuario}
              </a>
            </li>
            {site.email && (
              <li>
                <a className="inline-flex min-h-11 items-center" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </li>
            )}
          </ul>
          <p className="rotulo mt-4">
            {site.endereco.logradouro}, {site.endereco.cidade}–{site.endereco.uf}
          </p>
        </div>
      </div>
    </>
  );
}
