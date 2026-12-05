import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost" | "light";
  external?: boolean;
  className?: string;
  "aria-label"?: string;
};

const base =
  "group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden px-7 text-[0.95rem] font-medium transition-colors duration-500 ease-[var(--ease-obra)]";

const variants = {
  primary: "bg-branco text-grafite hover:bg-latao",
  ghost: "border border-white/25 text-branco hover:border-latao hover:text-latao",
  light: "bg-grafite text-branco hover:bg-aco",
} as const;

/** Botão-link. Texto descreve a ação ("Solicitar orçamento"), nunca "Enviar". */
export default function Button({ href, children, variant = "primary", external, className = "", ...rest }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
