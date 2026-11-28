import type { Metadata } from "next";
import Link from "next/link";
import { BlogShell } from "@/components/blog/BlogShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { TOOL_PAGES } from "@/content/tools";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const title = "Free survey and form tools";
const description = "Free calculators for surveys and forms: NPS calculator, survey sample size calculator and Typeform cost calculator. No signup.";

export const metadata: Metadata = {
  title: { absolute: `${title} · Formloom` },
  description,
  alternates: { canonical: "/tools" },
  openGraph: { type: "website", url: "/tools", title, description, images: ["/opengraph-image"] },
};

export default function ToolsIndex() {
  return (
    <BlogShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: title,
          description,
          url: `${SITE_URL}/tools`,
          hasPart: TOOL_PAGES.map((t) => ({ "@type": "WebApplication", name: t.h1, url: `${SITE_URL}/tools/${t.slug}` })),
        }}
      />
      <main className="mx-auto max-w-[1000px] px-5 pt-14 pb-24">
        <h1 className="font-heading text-[clamp(2.2rem,5vw,3.4rem)] leading-[1.02] font-medium tracking-[-0.04em]">{title}</h1>
        <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-ink-2">{description}</p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {TOOL_PAGES.map((t) => (
            <li key={t.slug}>
              <Link href={`/tools/${t.slug}`} className="block h-full rounded-3xl border border-line p-6 transition hover:border-line-2">
                <span className="font-heading text-xl font-medium tracking-tight">{t.h1}</span>
                <span className="mt-2 block text-sm leading-relaxed text-ink-2">{t.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </BlogShell>
  );
}
