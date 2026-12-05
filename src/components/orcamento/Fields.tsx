"use client";

import type { ChangeEvent, ReactNode } from "react";

export const inputCls =
  "block w-full min-h-12 border bg-grafite-2 px-4 py-3 text-base text-branco placeholder:text-concreto/60 transition-colors duration-300 focus:border-latao focus:outline-none focus-visible:outline-2 focus-visible:outline-latao focus-visible:outline-offset-2";

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 flex items-start gap-2 text-sm text-branco">
      <span aria-hidden="true" className="rotulo mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center border border-latao text-latao">
        !
      </span>
      <span>{message}</span>
    </p>
  );
}

type Option = { value: string; label: string };

type GroupProps = {
  name: string;
  legend: ReactNode;
  hint?: string;
  options: readonly Option[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  /** Colunas em telas ≥ sm. */
  columns?: 1 | 2 | 3;
};

/** Grupo de opções em blocos grandes (radio nativo estilizado, acessível por teclado). */
export function OptionGroup({ name, legend, hint, options, value, onChange, error, columns = 2 }: GroupProps) {
  const errId = `${name}-err`;
  const hintId = `${name}-hint`;
  const cols = columns === 3 ? "sm:grid-cols-3" : columns === 2 ? "sm:grid-cols-2" : "";
  return (
    <fieldset aria-describedby={[hint ? hintId : "", error ? errId : ""].filter(Boolean).join(" ") || undefined} className="min-w-0">
      <legend className="mb-3 text-base font-medium text-branco">{legend}</legend>
      {hint && (
        <p id={hintId} className="-mt-1 mb-3 text-sm text-concreto">
          {hint}
        </p>
      )}
      <div className={`grid grid-cols-1 gap-2.5 ${cols}`}>
        {options.map((o) => (
          <label
            key={o.value}
            data-tile
            className="group relative flex min-h-14 cursor-pointer items-center justify-between gap-4 border border-aco bg-grafite-2 px-4 py-3 text-[0.98rem] text-branco transition-colors duration-300 hover:border-concreto has-[:checked]:border-latao has-[:checked]:bg-grafite has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-latao"
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              aria-invalid={error ? true : undefined}
              className="peer sr-only"
            />
            <span>{o.label}</span>
            <span
              aria-hidden="true"
              className="relative h-4 w-4 shrink-0 border border-concreto/70 transition-colors duration-300 peer-checked:border-latao after:absolute after:inset-[3px] after:scale-0 after:bg-latao after:transition-transform after:duration-300 peer-checked:after:scale-100"
            />
          </label>
        ))}
      </div>
      <FieldError id={errId} message={error} />
    </fieldset>
  );
}

type TextProps = {
  id: string;
  label: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  error?: string;
  hint?: string;
  optional?: boolean;
  placeholder?: string;
  type?: string;
  inputMode?: "text" | "tel" | "numeric";
  autoComplete?: string;
  multiline?: boolean;
  maxLength?: number;
};

export function TextField({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  optional,
  placeholder,
  type = "text",
  inputMode,
  autoComplete,
  multiline,
  maxLength,
}: TextProps) {
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  const describedBy = [hint ? hintId : "", error ? errId : ""].filter(Boolean).join(" ") || undefined;
  const common = {
    id,
    name: id,
    value,
    onChange,
    placeholder,
    maxLength,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: `${inputCls} ${error ? "border-branco" : "border-aco"}`,
  };
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-base font-medium text-branco">
        <span>{label}</span>
        {optional && <span className="rotulo">opcional</span>}
      </label>
      {multiline ? (
        <textarea {...common} rows={4} className={`${common.className} resize-y`} />
      ) : (
        <input {...common} type={type} inputMode={inputMode} autoComplete={autoComplete} />
      )}
      {hint && (
        <p id={hintId} className="mt-2 text-sm text-concreto">
          {hint}
        </p>
      )}
      <FieldError id={errId} message={error} />
    </div>
  );
}

/** Progresso em forma de linha de cota (latão). */
export function ProgressCota({ step, total, title }: { step: number; total: number; title: string }) {
  const pct = (step / (total - 1)) * 100;
  return (
    <div
      role="progressbar"
      aria-label="Progresso do formulário"
      aria-valuemin={1}
      aria-valuemax={total}
      aria-valuenow={step + 1}
      aria-valuetext={`Etapa ${step + 1} de ${total}: ${title}`}
      className="mb-10"
    >
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <span className="rotulo !text-latao">
          Etapa {step + 1} / {total}
        </span>
        <span className="rotulo hidden sm:inline">{title}</span>
      </div>
      <div className="relative h-5 text-latao" aria-hidden="true">
        <span className="absolute left-0 right-0 top-1/2 h-px bg-aco" />
        <span
          className="absolute left-0 top-1/2 h-px origin-left bg-latao transition-transform duration-700 ease-[var(--ease-obra)]"
          style={{ width: "100%", transform: `scaleX(${pct / 100})` }}
        />
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={`absolute top-1/2 block h-3.5 w-px -translate-y-1/2 transition-colors duration-500 ${i <= step ? "bg-latao" : "bg-aco"}`}
            style={{ left: `${(i / (total - 1)) * 100}%` }}
          />
        ))}
      </div>
    </div>
  );
}
