import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Minus } from "lucide-react";
import { AsciiBackground } from "@/components/ascii/ascii-background";
import { LogoMark } from "@/components/app/Logo";
import { TypeIcon } from "@/components/builder/TypeIcon";
import { GradientBorder } from "@/components/gradients/gradient-border";
import { CodeTabs } from "@/components/landing/CodeTabs";
import { CODE, COMPARE, FAQ, PRICING } from "@/components/landing/content";
import {
  AnalyticsPanel,
  AsciiWordmark,
  CtaBackdrop,
  Globe,
} from "@/components/landing/fx";
import { Reveal } from "@/components/landing/Reveal";
import {
  H2,
  HowItWorks,
  Label,
  OpenSource,
  Privacy,
  TemplateGallery,
  ThemeShowcase,
  UseCaseMarquee,
} from "@/components/landing/sections";
import { HeroHorizon } from "@/components/landing/hero-horizon";
import { ThemedDemoLazy } from "@/components/landing/ThemedDemoLazy";
import { getCurrentUser } from "@/lib/auth";
import { COMPETITOR_PRICES, dollars, launchActive, launchEndsLabel, LIFETIME_PRICE, PRO_PRICE } from "@/lib/plans";
import { demoForm } from "@/lib/demo";
import { FIELD_META, FIELD_TYPES } from "@/lib/schema";
import { appUrl, REPO_URL } from "@/lib/url";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Formloom — the free, open-source Typeform alternative" },
  description:
    "The free, open-source Typeform alternative: one-question-at-a-time forms with 1,000 free responses a month, logic, themes and webhooks. Pro is $6/month.",
  alternates: { canonical: "/" },
  openGraph: { url: "/", title: "Formloom — the free, open-source Typeform alternative" },
  twitter: { card: "summary_large_image" },
};


export default async function Home() {
  const user = await getCurrentUser();
  const cta = user ? "/forms" : "/signup";
  const launch = launchActive();

  return (
    <div className="dark min-h-dvh overflow-x-clip bg-paper font-sans text-ink selection:bg-accent selection:text-white">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: "Formloom",
            url: SITE_URL,
            logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png`, width: 512, height: 512 },
            description: "The free, open-source Typeform alternative: conversational forms and surveys.",
            sameAs: [REPO_URL],
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            name: "Formloom",
            alternateName: ["formloom.app", "Formloom forms"],
            url: SITE_URL,
            publisher: { "@id": `${SITE_URL}/#organization` },
          },
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Formloom",
            url: SITE_URL,
            description: "The open-source Typeform alternative: conversational forms and surveys with logic, themes, webhooks, a REST API and an MCP server. MIT licensed and self-hostable.",
            applicationCategory: "BusinessApplication",
            applicationSubCategory: "Form builder",
            operatingSystem: "Web, Docker, Node.js, Cloudflare Workers",
            license: "https://opensource.org/licenses/MIT",
            sameAs: [REPO_URL],
            offers: [
              { "@type": "Offer", name: "Free", price: "0", priceCurrency: "USD", description: "1,000 responses a month, every feature" },
              { "@type": "Offer", name: "Pro (yearly)", price: String(PRO_PRICE.year / 100), priceCurrency: "USD", description: "Unlimited responses, billed yearly" },
              { "@type": "Offer", name: "Pro (monthly)", price: String(PRO_PRICE.month / 100), priceCurrency: "USD" },
              { "@type": "Offer", name: "Lifetime", price: String(LIFETIME_PRICE / 100), priceCurrency: "USD", description: "Pro, paid once" },
              { "@type": "Offer", name: "Self-hosted", price: "0", priceCurrency: "USD", description: "Unlimited, MIT licensed" },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />
      {/* ================================================================ nav */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-3 flex h-12 max-w-[1240px] items-center justify-between rounded-full border border-white/10 bg-black/40 pr-1.5 pl-4 backdrop-blur-xl sm:mx-5 lg:mx-auto">
          <Link
            href="/"
            className="flex items-center gap-2 text-[15px] font-medium tracking-tight"
            aria-label="Formloom home"
          >
            <LogoMark className="size-6" />
            <span className="font-heading">formloom</span>
          </Link>
          <nav className="flex items-center gap-0.5 font-tech text-[11px] tracking-wide uppercase">
            {[
              ["Product", "#product"],
              ["Templates", "#templates"],
              ["Results", "#results"],
              ["Developers", "#developers"],
              ["Pricing", "#pricing"],
              ["Blog", "/blog"],
            ].map(([l, h]) => (
              <a
                key={l}
                href={h}
                className="rounded-full px-3 py-2 text-ink-3 transition hover:text-ink max-lg:hidden"
              >
                {l}
              </a>
            ))}
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-3 py-2 text-ink-3 transition hover:text-ink max-sm:hidden"
            >
              GitHub ↗
            </a>
            {user ? null : (
              <Link
                href="/login"
                className="rounded-full px-3 py-2 text-ink-3 transition hover:text-ink max-sm:hidden"
              >
                Log in
              </Link>
            )}
            <Link
              href={cta}
              className="ml-1 rounded-full bg-ink px-4 py-2 font-medium text-paper transition hover:bg-white"
            >
              {user ? "Dashboard" : "Get started"}
            </Link>
          </nav>
        </div>
      </header>

      {/* =============================================================== hero */}
      <HeroHorizon cta={cta} repo={REPO_URL} base={await appUrl()} launchEnds={launch ? launchEndsLabel() : null} />

      {/* =============================================================== demo */}
      <section id="demo" className="relative scroll-mt-24 px-5 pt-10 pb-28">
        <div className="mx-auto max-w-[1240px]">
          <div className="mb-6 flex items-end justify-between gap-6">
            <Label n="00">Live demo</Label>
            <span className="fl-shimmer font-tech text-[11px] tracking-[0.12em] text-ink-3 uppercase max-sm:hidden">
              This is a real form — go ahead, type
            </span>
          </div>
          <Reveal>
            <GradientBorder
              radius={22}
              borderWidth={1}
              colors={["#ff5b2e", "#ffb069", "#3a0f05", "#ff5b2e"]}
              className="shadow-[0_60px_160px_-60px_rgba(255,91,46,.45)]"
            >
              <div className="overflow-hidden rounded-[21px]">
                <ThemedDemoLazy definition={demoForm()} />
              </div>
            </GradientBorder>
          </Reveal>
        </div>
      </section>

      {/* ============================================================ numbers */}
      <section className="border-y border-line">
        <div className="mx-auto grid max-w-[1240px] grid-cols-2 md:grid-cols-4">
          {[
            ["16", "question types"],
            ["09", "themes · 12 fonts"],
            ["01", "sqlite file to back up"],
            ["00", "trackers, ever"],
          ].map(([n, l], i) => (
            <div
              key={l}
              className={`px-5 py-10 ${i > 0 ? "md:border-l" : ""} ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t md:border-t-0" : ""} border-line`}
            >
              <div className="font-heading text-6xl font-medium tracking-[-0.05em] tabular-nums sm:text-7xl">
                {n}
              </div>
              <div className="mt-2 font-tech text-[11px] tracking-[0.12em] text-ink-3 uppercase">
                {l}
              </div>
            </div>
          ))}
        </div>
      </section>

      <UseCaseMarquee />

      {/* ============================================================ product */}
      <section
        id="product"
        className="mx-auto max-w-[1240px] scroll-mt-24 px-5 py-28"
      >
        <Reveal>
          <Label n="01">Build · Share · Learn</Label>
          <H2 className="mt-5 max-w-[16ch]">
            One question at a time. Zero friction.
          </H2>
        </Reveal>
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {[
            {
              t: "Build",
              b: "Type straight onto the canvas. Drag to reorder, switch types without losing content, undo anything. Autosaves as you go.",
              art: <BuilderArt />,
            },
            {
              t: "Share",
              b: "A link, a QR code, an inline embed or a popup button. Close on a date or after a set number of responses.",
              art: <ShareArt />,
            },
            {
              t: "Learn",
              b: "Completion rate, time to finish, drop-off per question, NPS and a chart for every answer. Export anytime.",
              art: <LearnArt />,
            },
          ].map(({ t, b, art }, i) => (
            <Reveal key={t} delay={i * 0.06} className="bg-paper">
              <div className="flex h-full flex-col">
                <div className="relative h-60 overflow-hidden border-b border-line">
                  {art}
                </div>
                <div className="p-7">
                  <div className="flex items-baseline gap-3">
                    <span className="font-tech text-[11px] text-accent">
                      0{i + 1}
                    </span>
                    <h3 className="font-heading text-2xl font-medium tracking-tight">
                      {t}
                    </h3>
                  </div>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
                    {b}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <HowItWorks n="02" />

      {/* ============================================================== logic */}
      <section className="relative border-y border-line bg-surface">
        <div className="[&>*]:min-w-0 mx-auto grid max-w-[1240px] items-center gap-16 px-5 py-28 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <Label n="03">Logic & recall</Label>
            <H2 className="mt-5">Ask the right next question.</H2>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-ink-2">
              Branch on any answer with and/or rules, skip what doesn&apos;t
              apply, and route people to different endings. Greet them by name,
              and carry campaign data in through hidden URL fields.
            </p>
            <ul className="mt-8 grid gap-3 font-tech text-[12px] text-ink-2">
              {[
                "jump → any question or ending",
                "conditions on text, numbers, choices",
                "{{field:name}} recall in any title",
                "hidden fields like ?source=newsletter",
                "skipped answers never stored",
              ].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="text-accent">▪</span> {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <LogicDiagram />
          </Reveal>
        </div>
      </section>

      {/* ============================================================== types */}
      <section className="mx-auto max-w-[1240px] px-5 py-28">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Label n="04">Question types</Label>
              <H2 className="mt-5">Sixteen ways to ask.</H2>
            </div>
            <p className="max-w-[36ch] text-ink-2">
              Keyboard shortcuts on every one: <Kbd>↵</Kbd> to continue,{" "}
              <Kbd>A</Kbd>–<Kbd>Z</Kbd> to choose, <Kbd>Y</Kbd>/<Kbd>N</Kbd>,
              numbers for scales.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-4">
            {FIELD_TYPES.map((t, i) => (
              <div
                key={t}
                className="group relative bg-paper p-5 transition hover:bg-surface sm:p-6"
              >
                <div className="flex items-start justify-between">
                  <TypeIcon type={t} />
                  <span className="font-tech text-[10px] text-ink-3">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-8 font-heading text-lg font-medium tracking-tight">
                  {FIELD_META[t].label}
                </div>
                <div className="mt-0.5 text-[13px] text-ink-3">
                  {FIELD_META[t].hint}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <ThemeShowcase n="05" />
      <TemplateGallery n="06" cta={cta} />

      {/* ============================================================ results */}
      <section id="results" className="scroll-mt-24 border-t border-line">
        <div className="[&>*]:min-w-0 mx-auto grid max-w-[1240px] gap-16 px-5 py-28 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <Reveal>
            <Label n="07">Results</Label>
            <H2 className="mt-5">See exactly where people stop.</H2>
            <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-ink-2">
              Views, starts, completions and time to finish. A drop-off funnel
              that points at the question to fix, NPS worked out for you, and
              every response searchable.
            </p>
            <Link
              href={cta}
              className="mt-8 inline-flex items-center gap-2 font-tech text-[12px] tracking-wide text-accent uppercase hover:underline"
            >
              Try it on your own form <ArrowUpRight className="size-3.5" />
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <AnalyticsPanel />
          </Reveal>
        </div>
      </section>

      {/* ========================================================= developers */}
      <section
        id="developers"
        className="relative isolate scroll-mt-24 overflow-hidden border-y border-line bg-[#080807]"
      >
        <AsciiBackground
          variant="topography"
          speed={0.4}
          className="absolute inset-0 -z-10 size-full text-accent/25"
        />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_60%_at_30%_50%,#080807_20%,transparent_100%)]" />
        <div className="[&>*]:min-w-0 mx-auto grid max-w-[1240px] items-center gap-16 px-5 py-28 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <Label n="08">Developers</Label>
            <H2 className="mt-5">Plugs into everything.</H2>
            <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-ink-2">
              HMAC-signed webhooks with retries and a delivery log. A REST API
              with personal keys. A one-line popup embed. And all of it is
              TypeScript you can read and fork.
            </p>
            <div className="mt-8 flex flex-wrap gap-2 font-tech text-[11px] tracking-wide text-ink-2 uppercase">
              {[
                "webhooks",
                "rest api",
                "api keys",
                "iframe",
                "popup.js",
                "csv / json",
              ].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-line-2 bg-black/40 px-3 py-1.5 backdrop-blur"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <CodeTabs tabs={CODE} />
          </Reveal>
        </div>
      </section>

      <Privacy n="09" />

      {/* ============================================================ compare */}
      <section className="mx-auto max-w-[1240px] px-5 py-28">
        <Reveal>
          <Label n="10">Why formloom</Label>
          <H2 className="mt-5 max-w-[18ch]">
            All the polish. None of the lock-in.
          </H2>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="mt-14 overflow-x-auto rounded-3xl border border-line">
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="border-b border-line font-tech text-[11px] tracking-[0.12em] uppercase">
                  <th className="px-6 py-5 font-normal text-ink-3" />
                  <th className="bg-accent/[0.07] px-6 py-5 font-normal text-accent">
                    formloom
                  </th>
                  <th className="px-6 py-5 font-normal text-ink-3">
                    Hosted builders
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map(([label, us, them]) => (
                  <tr
                    key={label}
                    className="border-t border-line first:border-t-0"
                  >
                    <td className="px-6 py-4 text-ink-2">{label}</td>
                    <td className="bg-accent/[0.07] px-6 py-4 font-medium">
                      <Cell v={us} strong />
                    </td>
                    <td className="px-6 py-4 text-ink-3">
                      <Cell v={them} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      {/* ============================================================ pricing */}
      <section id="pricing" className="mx-auto max-w-[1240px] scroll-mt-24 border-t border-line px-5 py-28">
        <Reveal>
          <Label n="11">Pricing</Label>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-6">
            <H2 className="max-w-[10ch]">Pay less. Or pay nothing.</H2>
            <p className="max-w-[44ch] text-lg leading-relaxed text-ink-2">
              The hosted version has a generous free plan and one flat Pro price, the lowest of any form builder
              we know of. Self-hosted Formloom has every feature, free, forever.
            </p>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {PRICING.map((p, i) => (
            <Reveal key={p.name} delay={0.05 * i}>
              <div
                className={`flex h-full flex-col rounded-3xl border p-7 ${
                  p.featured ? "border-accent/50 bg-accent/[0.07]" : "border-line"
                }`}
              >
                <div className="flex items-center justify-between font-tech text-[11px] tracking-[0.12em] uppercase">
                  <span className={p.featured ? "text-accent" : "text-ink-3"}>{p.name}</span>
                  {p.featured && launch ? (
                    <span className="rounded-full bg-accent px-2.5 py-1 text-white">Launch · 50% off</span>
                  ) : p.tag ? (
                    <span className="rounded-full bg-accent px-2.5 py-1 text-white">{p.tag}</span>
                  ) : null}
                </div>
                <p className="mt-6 font-heading text-6xl font-medium tracking-[-0.045em]">
                  {p.featured && launch ? (
                    <>
                      <s className="mr-2 text-3xl text-ink-3 decoration-2">{p.price}</s>
                      {dollars(PRO_PRICE.year / 24)}
                    </>
                  ) : (
                    p.price
                  )}
                  <span className="ml-1 font-sans text-base tracking-normal text-ink-3">{p.per}</span>
                </p>
                <p className="mt-2 min-h-10 text-sm text-ink-3">
                  {p.featured && launch
                    ? `Your first year at half price (${dollars(PRO_PRICE.year / 2)}), then ${dollars(PRO_PRICE.year)}/year. Or ${dollars(PRO_PRICE.month / 2)} for your first month. Offer ends ${launchEndsLabel()}.`
                    : p.note}
                </p>
                <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-6 text-[15px] text-ink-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <Check className="mt-1 size-4 shrink-0 text-accent" strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>
                {p.href.startsWith("http") ? (
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-8 inline-flex h-11 items-center justify-center rounded-full border border-line-2 text-[15px] transition hover:border-ink-3"
                  >
                    {p.cta}
                  </a>
                ) : (
                  <Link
                    href={p.href === "cta" ? cta : p.href === "pro" ? "/upgrade?plan=year" : p.href}
                    className={`mt-8 inline-flex h-11 items-center justify-center rounded-full text-[15px] font-medium transition ${
                      p.featured ? "bg-accent text-white hover:brightness-110" : "bg-ink text-paper hover:bg-white"
                    }`}
                  >
                    {p.cta}
                  </Link>
                )}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-dashed border-line-2 px-7 py-5">
            <p className="text-[15px] text-ink-2">
              <span className="font-medium text-ink">Hate subscriptions?</span> Get Pro for life for{" "}
              {dollars(LIFETIME_PRICE)}, paid once.
              {launch ? ` Launch offer: half off your first Pro payment, applied at checkout until ${launchEndsLabel()}.` : null}
            </p>
            <Link
              href="/upgrade?plan=lifetime"
              className="inline-flex h-10 items-center rounded-full border border-line-2 px-5 text-sm transition hover:border-ink-3"
            >
              Get Lifetime, {dollars(LIFETIME_PRICE)}
            </Link>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
            <div>
              <p className="font-tech text-[11px] tracking-[0.12em] text-ink-3 uppercase">The same thing, elsewhere</p>
              <p className="mt-3 font-heading text-3xl font-medium tracking-tight">
                Up to {Math.round(COMPETITOR_PRICES.at(-1)!.from / (PRO_PRICE.year / 1200))}× cheaper than the
                form builders you know.
              </p>
              <p className="mt-3 text-sm text-ink-3">
                Cheapest paid plan of each, per month at its lowest advertised price, checked November 2026. Most
                also cap responses and charge per seat. Formloom Pro has neither.
              </p>
            </div>
            <ul className="space-y-2.5">
              {[{ name: "Formloom Pro", from: PRO_PRICE.year / 1200 }, ...COMPETITOR_PRICES].map((c, i) => {
                const max = COMPETITOR_PRICES.at(-1)!.from;
                const us = i === 0;
                return (
                  <li key={c.name} className="grid grid-cols-[7.5rem_1fr_3.5rem] items-center gap-3 text-sm">
                    <span className={us ? "font-medium text-ink" : "text-ink-3"}>{c.name}</span>
                    <span className="h-7 overflow-hidden rounded-full bg-line/60">
                      <span
                        className={`block h-full rounded-full ${us ? "bg-accent" : "bg-ink-3/40"}`}
                        style={{ width: `${Math.max(4, (c.from / max) * 100)}%` }}
                      />
                    </span>
                    <span className={`text-right font-tech ${us ? "text-accent" : "text-ink-2"}`}>${c.from}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>

        <p className="mt-14 text-center text-sm text-ink-3">
          Go past the free limit and nothing breaks: your form keeps working and every response is saved. Cancel Pro
          whenever you like and keep all your data.
        </p>
      </section>

      {/* ========================================================== self-host */}
      <section
        id="self-host"
        className="scroll-mt-24 border-t border-line bg-surface"
      >
        <div className="[&>*]:min-w-0 mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-28 lg:grid-cols-2">
          <Reveal>
            <Label n="12">Self-host</Label>
            <H2 className="mt-5">Your server. Anywhere on earth.</H2>
            <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-ink-2">
              One Next.js process and one SQLite file. No Postgres, no Redis, no
              queue to babysit. Docker or any host with Node 22.13+.
            </p>
            <div className="mt-8 overflow-hidden rounded-2xl border border-line-2 bg-[#080807]">
              <div className="flex items-center gap-2 border-b border-line px-4 py-2.5 font-tech text-[10px] text-ink-3">
                <span className="size-2 rounded-full bg-white/15" />
                <span className="size-2 rounded-full bg-white/15" />
                <span className="size-2 rounded-full bg-white/15" />
                <span className="ml-2">~/formloom</span>
              </div>
              <pre className="overflow-x-auto p-5 font-tech text-[12px] leading-7 text-ink-2">
                <span className="text-accent">$</span> docker build -t formloom
                .{"\n"}
                <span className="text-accent">$</span> docker run -p 3000:3000
                -v formloom:/app/data formloom{"\n"}
                <span className="text-emerald-400">✓</span> ready on
                http://localhost:3000
                <span className="fl-caret ml-1 inline-block h-[1.1em] w-[2px] translate-y-[0.2em] bg-accent" />
              </pre>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Globe />
          </Reveal>
        </div>
      </section>

      <OpenSource n="13" repo={REPO_URL} />

      {/* ================================================================ faq */}
      <section
        id="faq"
        className="[&>*]:min-w-0 mx-auto grid max-w-[1240px] scroll-mt-24 gap-12 px-5 py-28 lg:grid-cols-[0.8fr_1.2fr]"
      >
        <Reveal>
          <Label n="14">FAQ</Label>
          <H2 className="mt-5">Questions, answered.</H2>
          <p className="mt-5 text-ink-2">
            Something else?{" "}
            <a
              href={`${REPO_URL}/issues`}
              target="_blank"
              rel="noreferrer"
              className="text-accent hover:underline"
            >
              Open an issue ↗
            </a>
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <div className="border-t border-line">
            {FAQ.map(({ q, a }, i) => (
              <details key={q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center gap-5 py-6 [&::-webkit-details-marker]:hidden">
                  <span className="font-tech text-[11px] text-ink-3">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-heading text-xl font-medium tracking-tight">
                    {q}
                  </span>
                  <span className="relative size-4 shrink-0 text-ink-3">
                    <Minus className="absolute inset-0 size-4" />
                    <Minus className="absolute inset-0 size-4 rotate-90 transition group-open:rotate-0" />
                  </span>
                </summary>
                <p className="max-w-[60ch] pb-6 pl-11 leading-relaxed text-ink-2">
                  {a}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ================================================================ cta */}
      <section className="px-5 pb-10">
        <Reveal>
          <div className="relative isolate mx-auto max-w-[1240px] overflow-hidden rounded-[32px] border border-white/10">
            <CtaBackdrop />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgb(10_5_3/.85)_0%,rgb(10_5_3/.45)_50%,transparent_100%)]" />
            <div className="relative px-8 py-24 sm:px-16 sm:py-32">
              <H2 className="max-w-[14ch] text-white">
                Your next form deserves better.
              </H2>
              <p className="mt-6 max-w-[40ch] text-lg text-white/75">
                Build one in two minutes, or start from a template. Free to
                start, open source forever.
              </p>
              <div className="mt-10 flex flex-wrap gap-2">
                <Link
                  href={cta}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[15px] font-medium text-black transition hover:bg-white/90"
                >
                  Create a form <ArrowRight className="size-4" />
                </Link>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-12 items-center rounded-full border border-white/30 bg-black/20 px-6 text-[15px] text-white backdrop-blur transition hover:bg-black/30"
                >
                  Star on GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============================================================= footer */}
      <footer className="mx-auto max-w-[1240px] px-5 pt-16 pb-10">
        <div className="[&>*]:min-w-0 grid gap-10 border-b border-line pb-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <LogoMark className="size-6" />
              <span className="font-heading text-lg font-medium tracking-tight">
                formloom
              </span>
            </div>
            <p className="mt-4 max-w-[32ch] text-sm leading-relaxed text-ink-3">
              Open-source conversational forms. Beautiful for respondents,
              simple to run, yours to keep.
            </p>
          </div>
          <FooterCol
            title="Product"
            links={[
              ["Features", "#product"],
              ["Templates", "#templates"],
              ["Results", "#results"],
              ["Privacy", "#privacy"],
              ["Self-host", "#self-host"],
              ["Pricing", "#pricing"],
              ["FAQ", "#faq"],
              ["Blog", "/blog"],
              ["Free templates", "/templates"],
              ["Free tools", "/tools"],
              ["Import from Typeform", "/import/typeform"],
            ]}
          />
          <FooterCol
            title="Developers"
            links={[
              ["Webhooks", "#developers"],
              ["REST API", "#developers"],
              ["Embeds", "#developers"],
              ["AI agents & MCP", "/docs/agents"],
              ["llms.txt", "/llms.txt"],
              ["Source", REPO_URL],
            ]}
          />
          <FooterCol
            title="Compare"
            links={[
              ["Free Typeform alternative", "/typeform-alternative"],
              ["Best Typeform alternatives", "/blog/best-typeform-alternatives"],
              ["Formloom vs Typeform", "/blog/formloom-vs-typeform"],
              ["Is Typeform free?", "/blog/is-typeform-free"],
              ["Typeform pricing", "/blog/typeform-pricing"],
              ["Typeform vs Google Forms", "/blog/typeform-vs-google-forms"],
              ["Typeform vs Tally", "/blog/typeform-vs-tally"],
              ["Tally alternatives", "/blog/tally-alternatives"],
              ["Google Forms alternatives", "/blog/google-forms-alternatives"],
              ["Jotform alternatives", "/blog/jotform-alternatives"],
            ]}
          />
          <FooterCol
            title="Account"
            links={
              user
                ? [
                    ["Dashboard", "/forms"],
                    ["API keys", "/account"],
                  ]
                : [
                    ["Sign up", "/signup"],
                    ["Log in", "/login"],
                  ]
            }
          />
        </div>
        <div className="py-10">
          <AsciiWordmark text="formloom" />
        </div>
        <div className="flex flex-wrap justify-between gap-3 font-tech text-[10px] tracking-wide text-ink-3 uppercase">
          <p>
            © {new Date().getFullYear()} formloom contributors · MIT ·{" "}
            <Link href="/privacy" className="hover:text-ink-2">Privacy</Link> ·{" "}
            <Link href="/terms" className="hover:text-ink-2">Terms</Link>
          </p>
          <p>
            Not affiliated with Typeform. NPS® is a trademark of its owners.
          </p>
        </div>
      </footer>
    </div>
  );
}

/* ============================================================== primitives */

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <span className="mx-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded border border-line-2 bg-surface px-1 align-[1px] font-tech text-[10px] text-ink">
      {children}
    </span>
  );
}

function Cell({ v, strong }: { v: string | boolean; strong?: boolean }) {
  if (v === true)
    return (
      <Check
        className={`size-4 ${strong ? "text-accent" : "text-ink-3"}`}
        strokeWidth={2.5}
      />
    );
  if (v === false) return <Minus className="size-4 text-ink-3/60" />;
  return <>{v}</>;
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: [string, string][];
}) {
  return (
    <div>
      <div className="font-tech text-[10px] tracking-[0.14em] text-ink-3 uppercase">
        {title}
      </div>
      <ul className="mt-4 space-y-2.5 text-sm">
        {links.map(([label, href]) => (
          <li key={label}>
            <a
              href={href}
              className="text-ink-2 transition hover:text-ink"
              {...(href.startsWith("http")
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ============================================================ illustrations */

function BuilderArt() {
  return (
    <div className="absolute inset-6 flex overflow-hidden rounded-xl border border-line-2 bg-surface">
      <div className="w-[40%] space-y-1 border-r border-line p-2.5">
        {(["short_text", "email", "multiple_choice", "rating"] as const).map(
          (t, i) => (
            <div
              key={t}
              className={`flex items-center gap-2 rounded-md px-1.5 py-1.5 ${i === 2 ? "bg-white/[0.06] ring-1 ring-line-2" : ""}`}
            >
              <TypeIcon type={t} />
              <span className="h-1.5 flex-1 rounded-full bg-white/10" />
            </div>
          ),
        )}
        <div className="flex items-center gap-1.5 px-1.5 pt-2 font-tech text-[9px] text-ink-3">
          saving{" "}
          <span className="fl-dots">
            <i />
            <i />
            <i />
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-center bg-[#16241a] px-4">
        <div className="font-heading text-[12px] text-[#f4ecd8]">
          What brings you here?
        </div>
        {["A", "B", "C"].map((k, i) => (
          <div
            key={k}
            className={`mt-1.5 flex items-center gap-1.5 rounded border px-1.5 py-1 text-[9px] ${
              i === 1
                ? "border-[#e9c46a] bg-[#e9c46a]/20 text-[#f4ecd8]"
                : "border-[#e9c46a]/35 text-[#e9c46a]"
            }`}
          >
            <span className="rounded-sm border border-current px-0.5 font-tech text-[7px]">
              {k}
            </span>
            <span className="h-1 w-12 rounded bg-current opacity-50" />
          </div>
        ))}
      </div>
    </div>
  );
}

function ShareArt() {
  const cells = Array.from({ length: 121 }, (_, i) => {
    const x = i % 11;
    const y = Math.floor(i / 11);
    const finder = (x < 3 && y < 3) || (x > 7 && y < 3) || (x < 3 && y > 7);
    return finder || (x * 7 + y * 13 + x * y) % 5 < 2;
  });
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-5 p-6">
      <div className="grid size-28 shrink-0 grid-cols-11 gap-px rounded-xl bg-ink p-2.5">
        {cells.map((on, i) => (
          <span key={i} className={on ? "bg-paper" : ""} />
        ))}
      </div>
      <div className="w-40 space-y-2 font-tech text-[10px]">
        <div className="rounded-md border border-line-2 bg-surface px-2.5 py-2 text-ink-2">
          <span className="text-accent">↗</span> /f/feedback
        </div>
        <div className="rounded-md border border-line-2 bg-surface px-2.5 py-2 leading-snug text-ink-3">
          &lt;iframe src=&quot;…?embed=1&quot;&gt;
        </div>
        <div className="inline-flex rounded-full bg-accent px-3 py-1.5 text-white">
          give feedback
        </div>
      </div>
    </div>
  );
}

function LearnArt() {
  const bars = [100, 92, 81, 77, 58];
  return (
    <div className="absolute inset-6 rounded-xl border border-line-2 bg-surface p-4">
      <div className="flex items-baseline justify-between">
        <span className="font-heading text-3xl font-medium tracking-tight">
          58%
        </span>
        <span className="font-tech text-[9px] text-ink-3 uppercase">
          completion
        </span>
      </div>
      <div className="mt-4 flex h-24 items-end gap-2">
        {bars.map((b, i) => (
          <div
            key={i}
            className="flex h-full flex-1 flex-col items-center justify-end gap-1"
          >
            <div
              className={`w-full rounded-sm ${i === 4 ? "bg-accent" : "bg-white/15"}`}
              style={{
                height: `${b}%`,
                backgroundImage:
                  i === 4
                    ? undefined
                    : "radial-gradient(circle at 1px 1px, rgb(255 255 255 / .35) 1px, transparent 0)",
                backgroundSize: "3px 3px",
              }}
            />
            <span className="font-tech text-[8px] text-ink-3">Q{i + 1}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function FlowNode({
  sub,
  label,
  tone = "default",
}: {
  sub: string;
  label: string;
  tone?: "default" | "low" | "high" | "end";
}) {
  const tones = {
    default: "border-line-2 bg-paper",
    low: "border-rose-400/30 bg-rose-500/10",
    high: "border-emerald-400/30 bg-emerald-500/10",
    end: "border-accent bg-accent text-white",
  };
  return (
    <div className={`rounded-xl border px-4 py-3 ${tones[tone]}`}>
      <div
        className={`font-tech text-[9px] tracking-wide uppercase ${tone === "end" ? "text-white/70" : "text-ink-3"}`}
      >
        {sub}
      </div>
      <div className="mt-1 text-sm font-medium">{label}</div>
    </div>
  );
}

function LogicDiagram() {
  return (
    <div className="relative rounded-3xl border border-line-2 bg-paper p-6 sm:p-8">
      <div className="absolute inset-0 rounded-3xl [background-image:radial-gradient(circle_at_1px_1px,rgb(255_255_255/.07)_1px,transparent_0)] [background-size:16px_16px]" />
      <div className="relative">
        <div className="mx-auto max-w-xs">
          <FlowNode
            sub="Q1 · NPS"
            label="How likely are you to recommend Acme?"
          />
        </div>
        <svg
          viewBox="0 0 400 70"
          preserveAspectRatio="none"
          className="block h-[70px] w-full"
          fill="none"
          aria-hidden
        >
          <path
            d="M200 0 C200 35 100 30 100 70"
            stroke="#fb7185"
            strokeWidth="1.2"
            strokeDasharray="3 4"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M200 0 C200 35 300 30 300 70"
            stroke="#34d399"
            strokeWidth="1.2"
            strokeDasharray="3 4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="relative grid grid-cols-2 gap-4">
          <span className="absolute -top-11 left-[25%] -translate-x-1/2 rounded-full border border-rose-400/30 bg-paper px-2 py-0.5 font-tech text-[9px] text-rose-300">
            score &lt; 7
          </span>
          <span className="absolute -top-11 left-[75%] -translate-x-1/2 rounded-full border border-emerald-400/30 bg-paper px-2 py-0.5 font-tech text-[9px] text-emerald-300">
            otherwise
          </span>
          <FlowNode tone="low" sub="Q2" label="What should we fix first?" />
          <FlowNode tone="high" sub="Q3" label="What do you love most?" />
        </div>
        <svg
          viewBox="0 0 400 50"
          preserveAspectRatio="none"
          className="block h-[50px] w-full"
          fill="none"
          aria-hidden
        >
          <path
            d="M100 0 C100 30 200 20 200 50"
            stroke="#7d7b74"
            strokeWidth="1.2"
            strokeDasharray="3 4"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M300 0 C300 30 200 20 200 50"
            stroke="#7d7b74"
            strokeWidth="1.2"
            strokeDasharray="3 4"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="mx-auto max-w-xs">
          <FlowNode
            sub="Q4 · Email"
            label="Thanks, {{name}} — can we follow up?"
          />
        </div>
        <div className="mx-auto h-6 w-px border-l border-dashed border-ink-3" />
        <div className="mx-auto max-w-[220px]">
          <FlowNode tone="end" sub="Ending" label="Thank you!" />
        </div>
      </div>
    </div>
  );
}
