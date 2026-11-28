import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { BlogShell } from "@/components/blog/BlogShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { NpsCalculator } from "@/components/tools/NpsCalculator";
import { SampleSizeCalculator } from "@/components/tools/SampleSizeCalculator";
import { TypeformCostCalculator } from "@/components/tools/TypeformCostCalculator";
import { getToolPage, TOOL_PAGES } from "@/content/tools";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

const CALCULATORS: Record<string, () => ReactNode> = {
  "nps-calculator": () => <NpsCalculator />,
  "survey-sample-size-calculator": () => <SampleSizeCalculator />,
  "typeform-cost-calculator": () => <TypeformCostCalculator />,
};

export function generateStaticParams() {
  return TOOL_PAGES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tools/[slug]">): Promise<Metadata> {
  const t = getToolPage((await params).slug);
  if (!t) return {};
  const path = `/tools/${t.slug}`;
  return {
    title: { absolute: `${t.title} · Formloom` },
    description: t.description,
    keywords: t.keywords,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title: t.title, description: t.description, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: t.title, description: t.description },
  };
}

export default async function ToolPage({ params }: PageProps<"/tools/[slug]">) {
  const t = getToolPage((await params).slug);
  const calc = t && CALCULATORS[t.slug];
  if (!t || !calc) notFound();
  const url = `${SITE_URL}/tools/${t.slug}`;
  const useHref = `/use-template?key=${t.template}`;
  const others = TOOL_PAGES.filter((x) => x.slug !== t.slug);

  return (
    <BlogShell>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: t.h1,
            description: t.description,
            url,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Any (web browser)",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            publisher: { "@type": "Organization", name: "Formloom", url: SITE_URL },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Free tools", item: `${SITE_URL}/tools` },
              { "@type": "ListItem", position: 2, name: t.h1, item: url },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: t.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />
      <main className="mx-auto max-w-[880px] px-5 pt-14 pb-24">
        <nav aria-label="Breadcrumb" className="font-tech text-[11px] tracking-wide text-ink-3 uppercase">
          <Link href="/tools" className="hover:text-ink">Free tools</Link> / {t.h1}
        </nav>
        <h1 className="mt-6 font-heading text-[clamp(2.2rem,5vw,3.4rem)] leading-[1.02] font-medium tracking-[-0.04em]">{t.h1}</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink-2">{t.answer}</p>

        <div className="mt-10">
          {calc()}
        </div>

        {t.sections.map((s) => (
          <section key={s.h} className="mt-14">
            <h2 className="font-heading text-2xl font-medium tracking-tight">{s.h}</h2>
            {s.body.map((p) => (
              <p key={p} className="mt-4 leading-relaxed text-ink-2">{p}</p>
            ))}
          </section>
        ))}

        <aside className="mt-14 rounded-3xl border border-accent/40 bg-accent/[0.07] p-8">
          <p className="font-heading text-2xl font-medium tracking-tight">Collect the responses, free</p>
          <p className="mt-2 max-w-[62ch] text-ink-2">
            Formloom is the open-source Typeform alternative: one question at a time, logic, themes and live results. Free
            for 1,000 responses a month, no credit card.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={useHref} className="inline-flex h-11 items-center rounded-full bg-accent px-6 font-medium text-white transition hover:brightness-110">
              {t.templateLabel}
            </a>
            <Link href="/templates" className="inline-flex h-11 items-center rounded-full border border-line-2 px-6 transition hover:border-ink-3">
              Browse templates
            </Link>
          </div>
        </aside>

        <section className="mt-14" aria-labelledby="faq">
          <h2 id="faq" className="font-heading text-2xl font-medium tracking-tight">Frequently asked questions</h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {t.faq.map((f) => (
              <div key={f.q} className="py-5">
                <dt><h3 className="font-medium text-ink">{f.q}</h3></dt>
                <dd className="mt-2 leading-relaxed text-ink-2">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-14" aria-labelledby="more">
          <h2 id="more" className="font-heading text-xl font-medium tracking-tight">More free tools</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/tools/${o.slug}`} className="block rounded-2xl border border-line p-5 transition hover:border-line-2 hover:text-accent">
                  {o.h1}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </BlogShell>
  );
}
