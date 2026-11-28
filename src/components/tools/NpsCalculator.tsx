"use client";

import { useMemo, useState } from "react";
import { NumberField, Result, Segmented } from "./fields";

export function npsFromCounts(p: number, pa: number, d: number) {
  const total = p + pa + d;
  if (total <= 0) return null;
  return { total, nps: Math.round(((p - d) / total) * 1000) / 10, pp: (p / total) * 100, pa: (pa / total) * 100, pd: (d / total) * 100 };
}

function parseScores(text: string) {
  const nums = (text.match(/-?\d+(\.\d+)?/g) ?? []).map(Number).filter((n) => n >= 0 && n <= 10);
  return {
    p: nums.filter((n) => n >= 9).length,
    pa: nums.filter((n) => n >= 7 && n < 9).length,
    d: nums.filter((n) => n < 7).length,
  };
}

const label = (n: number) => (n >= 70 ? "Exceptional" : n >= 50 ? "Excellent" : n >= 30 ? "Good" : n > 0 ? "Positive" : n === 0 ? "Neutral" : "Needs work");

export function NpsCalculator() {
  const [mode, setMode] = useState<"counts" | "scores">("counts");
  const [p, setP] = useState(60);
  const [pa, setPa] = useState(25);
  const [d, setD] = useState(15);
  const [raw, setRaw] = useState("10, 9, 8, 10, 6, 9, 7, 10, 3, 9");

  const counts = mode === "counts" ? { p, pa, d } : parseScores(raw);
  const r = useMemo(() => npsFromCounts(counts.p, counts.pa, counts.d), [counts.p, counts.pa, counts.d]);

  return (
    <div className="rounded-3xl border border-line p-6 sm:p-8">
      <Segmented
        label="Input"
        value={mode}
        onChange={setMode}
        options={[
          { value: "counts", label: "Counts" },
          { value: "scores", label: "Paste raw scores" },
        ]}
      />
      {mode === "counts" ? (
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <NumberField label="Promoters (9–10)" value={p} onChange={setP} />
          <NumberField label="Passives (7–8)" value={pa} onChange={setPa} />
          <NumberField label="Detractors (0–6)" value={d} onChange={setD} />
        </div>
      ) : (
        <label className="mt-5 block">
          <span className="text-sm text-ink-2">Scores from 0 to 10, separated by commas, spaces or new lines</span>
          <textarea
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            rows={4}
            className="mt-1.5 w-full rounded-xl border border-line-2 bg-white/[0.03] p-3.5 font-tech text-[15px] text-ink outline-none focus:border-accent"
          />
        </label>
      )}

      <div className="mt-6 grid gap-3 sm:grid-cols-[1.3fr_1fr]">
        <Result
          label="Net Promoter Score"
          value={<span className={r && r.nps < 0 ? "text-accent" : ""}>{r ? (r.nps > 0 ? `+${r.nps}` : r.nps) : "–"}</span>}
          sub={r ? `${label(r.nps)} · ${r.total.toLocaleString("en-US")} responses` : "Add some responses"}
        />
        <div className="rounded-2xl border border-line p-5 text-sm">
          {r ? (
            <>
              <div className="flex h-3 overflow-hidden rounded-full" aria-hidden>
                <span style={{ width: `${r.pd}%` }} className="bg-accent" />
                <span style={{ width: `${r.pa}%` }} className="bg-ink-3/50" />
                <span style={{ width: `${r.pp}%` }} className="bg-ink" />
              </div>
              <dl className="mt-4 space-y-1.5 tabular-nums">
                <div className="flex justify-between"><dt className="text-ink-2">Promoters</dt><dd>{r.pp.toFixed(1)}%</dd></div>
                <div className="flex justify-between"><dt className="text-ink-2">Passives</dt><dd>{r.pa.toFixed(1)}%</dd></div>
                <div className="flex justify-between"><dt className="text-ink-2">Detractors</dt><dd>{r.pd.toFixed(1)}%</dd></div>
              </dl>
            </>
          ) : (
            <span className="text-ink-3">The breakdown appears here.</span>
          )}
        </div>
      </div>
    </div>
  );
}
