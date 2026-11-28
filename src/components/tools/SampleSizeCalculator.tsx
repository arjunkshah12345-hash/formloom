"use client";

import { useState } from "react";
import { NumberField, Result, Segmented } from "./fields";

const Z: Record<number, number> = { 90: 1.645, 95: 1.96, 99: 2.576 };

export function sampleSize({ confidence, margin, population, p = 0.5 }: { confidence: number; margin: number; population: number; p?: number }) {
  const z = Z[confidence] ?? 1.96;
  const e = margin / 100;
  if (e <= 0) return null;
  const n0 = (z * z * p * (1 - p)) / (e * e);
  const n = population > 0 ? n0 / (1 + (n0 - 1) / population) : n0;
  return Math.ceil(n);
}

export function SampleSizeCalculator() {
  const [confidence, setConfidence] = useState(95);
  const [margin, setMargin] = useState(5);
  const [population, setPopulation] = useState(10000);
  const [rate, setRate] = useState(20);
  const n = sampleSize({ confidence, margin, population });
  const invite = n && rate > 0 ? Math.ceil(n / (rate / 100)) : null;

  return (
    <div className="rounded-3xl border border-line p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Segmented
          label="Confidence level"
          value={confidence}
          onChange={setConfidence}
          options={[90, 95, 99].map((v) => ({ value: v, label: `${v}%` }))}
        />
        <NumberField label="Margin of error (±%)" value={margin} onChange={setMargin} min={0.5} max={20} step={0.5} />
        <NumberField
          label="Population size"
          value={population}
          onChange={setPopulation}
          hint="How many people could answer. Use 0 if it's very large or unknown."
        />
        <NumberField label="Expected response rate (%)" value={rate} onChange={setRate} min={1} max={100} hint="Used to estimate how many people to invite." />
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Result label="Responses needed" value={n ? n.toLocaleString("en-US") : "–"} sub={`${confidence}% confidence, ±${margin}% margin`} />
        <Result label="People to invite" value={invite ? invite.toLocaleString("en-US") : "–"} sub={`At a ${rate}% response rate`} />
      </div>
    </div>
  );
}
