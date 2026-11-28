"use client";

import type { ReactNode } from "react";

export function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  hint,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  step?: number;
  hint?: ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm text-ink-2">{label}</span>
      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        step={step}
        value={Number.isFinite(value) ? value : ""}
        onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
        className="mt-1.5 h-11 w-full rounded-xl border border-line-2 bg-white/[0.03] px-3.5 font-tech text-[15px] text-ink tabular-nums outline-none focus:border-accent"
      />
      {hint ? <span className="mt-1 block text-xs text-ink-3">{hint}</span> : null}
    </label>
  );
}

export function Segmented<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div>
      <span className="text-sm text-ink-2">{label}</span>
      <div className="mt-1.5 flex rounded-xl border border-line-2 p-1" role="radiogroup" aria-label={label}>
        {options.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={o.value === value}
            onClick={() => onChange(o.value)}
            className={`h-9 flex-1 rounded-lg text-sm transition ${
              o.value === value ? "bg-ink font-medium text-paper" : "text-ink-2 hover:text-ink"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Result({ label, value, sub }: { label: string; value: ReactNode; sub?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-line bg-white/[0.02] p-5">
      <div className="font-tech text-[11px] tracking-wide text-ink-3 uppercase">{label}</div>
      <div className="mt-1 font-heading text-4xl font-medium tracking-tight tabular-nums">{value}</div>
      {sub ? <div className="mt-1 text-sm text-ink-3">{sub}</div> : null}
    </div>
  );
}
