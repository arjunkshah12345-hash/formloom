"use client";

import { useState } from "react";
import { ArrowRight, Loader2, RotateCcw } from "lucide-react";
import Player from "@/components/player/Player";
import { QuestionHeadingLevel } from "@/components/player/shell";
import type { FormDefinition } from "@/lib/schema";

type Result = { definition: FormDefinition; imported: number; skipped: string[] };

const idOf = (s: string) =>
  s.match(/typeform\.com\/(?:to|form)\/([A-Za-z0-9]{4,16})/)?.[1] ?? (/^[A-Za-z0-9]{6,16}$/.test(s.trim()) ? s.trim() : "");

export function ImportTypeform({ initialError }: { initialError?: string }) {
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(initialError ?? "");
  const [result, setResult] = useState<Result | null>(null);
  const [run, setRun] = useState(0);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/import/typeform", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error ?? "Import failed.");
      else setResult(data);
    } catch {
      setError("Network error. Try again.");
    } finally {
      setBusy(false);
    }
  }

  const def = result?.definition;
  const logicCount = def?.fields.reduce((n, f) => n + (f.logic?.length ?? 0) + (f.fallbackTo ? 1 : 0), 0) ?? 0;

  return (
    <div>
      <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="tf-url">Typeform link</label>
        <input
          id="tf-url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://yourname.typeform.com/to/AbCd12"
          required
          className="h-12 flex-1 rounded-full border border-line-2 bg-white/[0.03] px-5 font-tech text-[14px] text-ink outline-none focus:border-accent"
        />
        <button
          type="submit"
          disabled={busy}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-7 font-medium text-white transition hover:brightness-110 disabled:opacity-60"
        >
          {busy ? <Loader2 className="size-4 animate-spin" /> : null}
          {busy ? "Importing…" : "Import"}
        </button>
      </form>
      <p className="mt-3 text-sm text-ink-3">
        {busy
          ? "Fetching your form from Typeform. Big forms can take 10–20 seconds."
          : "Use the share link of a published Typeform. Nothing is saved until you choose to."}
      </p>
      {error ? <p className="mt-4 rounded-2xl border border-accent/40 bg-accent/[0.07] px-4 py-3 text-sm text-ink">{error}</p> : null}

      {def && result ? (
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-ink-2">
              <strong className="text-ink">{def.title}</strong>: {result.imported} questions, {def.endings.length}{" "}
              {def.endings.length === 1 ? "ending" : "endings"}
              {logicCount ? `, ${logicCount} logic jumps` : ""} and your theme colours, running on Formloom.
              {result.skipped.length ? (
                <span className="block text-sm text-ink-3">Not imported: {result.skipped.join(", ")}.</span>
              ) : null}
            </p>
            <a
              href={`/import/typeform/run?url=${encodeURIComponent(idOf(url))}`}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 font-medium text-white transition hover:brightness-110"
            >
              Save it free <ArrowRight className="size-4" />
            </a>
          </div>
          <div className="mt-5 overflow-hidden rounded-3xl border border-line">
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <span className="truncate font-tech text-xs text-ink-3">Live preview · try it</span>
              <button
                type="button"
                onClick={() => setRun((r) => r + 1)}
                className="ml-auto inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-ink-3 transition hover:text-ink"
              >
                <RotateCcw className="size-3.5" /> Restart
              </button>
            </div>
            <div className="h-[560px]">
              <QuestionHeadingLevel.Provider value="h2">
                <Player key={run} definition={def} mode="preview" contained hidePreviewTag />
              </QuestionHeadingLevel.Provider>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
