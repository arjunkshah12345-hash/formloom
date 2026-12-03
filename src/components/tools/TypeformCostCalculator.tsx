"use client";

import { useState } from "react";
import { NumberField, Result, Segmented } from "./fields";

/** Typeform's published US prices for its main plans (see /blog/typeform-pricing). */
const TYPEFORM = [
  { name: "Free", cap: 10, yearly: 0, monthly: 0, brandingOff: false },
  { name: "Basic", cap: 100, yearly: 28, monthly: 39, brandingOff: false },
  { name: "Plus", cap: 1000, yearly: 56, monthly: 79, brandingOff: true },
  { name: "Business", cap: 10000, yearly: 91, monthly: 129, brandingOff: true },
];

export function typeformPlan(responses: number, noBranding: boolean) {
  return TYPEFORM.find((t) => responses <= t.cap && (!noBranding || t.brandingOff)) ?? null;
}

export function formloomYearly(responses: number, noBranding: boolean, billing: "yearly" | "monthly") {
  if (responses <= 1000 && !noBranding) return { plan: "Free", perYear: 0 };
  return { plan: "Pro", perYear: billing === "yearly" ? 72 : 96 };
}

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export function TypeformCostCalculator() {
  const [responses, setResponses] = useState(500);
  const [billing, setBilling] = useState<"yearly" | "monthly">("yearly");
  const [noBranding, setNoBranding] = useState(true);

  const tf = typeformPlan(responses, noBranding);
  const tfYear = tf ? (billing === "yearly" ? tf.yearly : tf.monthly) * 12 : null;
  const fl = formloomYearly(responses, noBranding, billing);
  const saved = tfYear !== null ? tfYear - fl.perYear : null;

  const shareText =
    saved && saved > 0
      ? `typeform would cost me ${usd(tfYear!)}/yr for ${responses.toLocaleString("en-US")} responses a month. formloom (open source) costs ${fl.perYear ? usd(fl.perYear) : "$0"}. saving ${usd(saved)}/yr`
      : "";
  const shareUrl = `https://x.com/intent/post?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent("https://formloom.app/tools/typeform-cost-calculator")}`;

  return (
    <div className="rounded-3xl border border-line p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <NumberField label="Responses per month" value={responses} onChange={setResponses} step={50} />
        <Segmented
          label="Billing"
          value={billing}
          onChange={setBilling}
          options={[
            { value: "yearly", label: "Yearly" },
            { value: "monthly", label: "Monthly" },
          ]}
        />
      </div>
      <label className="mt-5 flex items-center gap-3 text-sm text-ink-2">
        <input type="checkbox" checked={noBranding} onChange={(e) => setNoBranding(e.target.checked)} className="size-4 accent-[#ff5b2e]" />
        I need forms without the vendor&rsquo;s branding
      </label>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <Result
          label="Typeform per year"
          value={tfYear !== null ? usd(tfYear) : "Custom"}
          sub={tf ? `${tf.name} plan · up to ${tf.cap.toLocaleString("en-US")}/mo` : "Over 10,000/mo: add-ons or Enterprise"}
        />
        <Result
          label="Formloom per year"
          value={usd(fl.perYear)}
          sub={fl.plan === "Free" ? "Free plan · 1,000/mo" : `Pro · unlimited responses${billing === "yearly" ? " · $6/mo" : " · $8/mo"}`}
        />
        <Result
          label="You save"
          value={<span className="text-accent">{saved !== null ? usd(Math.max(0, saved)) : "Lots"}</span>}
          sub="per year"
        />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a
          href="/import/typeform"
          className="inline-flex h-11 items-center rounded-full bg-accent px-6 font-medium text-white transition hover:brightness-110"
        >
          Import your Typeform free
        </a>
        {shareText ? (
          <a
            href={shareUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center rounded-full border border-line-2 px-6 transition hover:border-ink-3"
          >
            Share your savings on X
          </a>
        ) : null}
        <span className="text-xs text-ink-3">Self-hosting is $0 at any volume (MIT).</span>
      </div>
    </div>
  );
}
