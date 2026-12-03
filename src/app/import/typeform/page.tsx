import type { Metadata } from "next";
import Link from "next/link";
import { BlogShell } from "@/components/blog/BlogShell";
import { ImportTypeform } from "@/components/import/ImportTypeform";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/site";

const title = "Import a Typeform into Formloom (free migration tool)";
const description =
  "Paste a Typeform link and get the same form on Formloom in seconds: questions, choices, logic jumps, endings, hidden fields and theme colours. Free for 1,000 responses a month.";

export const metadata: Metadata = {
  title: { absolute: `${title} · Formloom` },
  description,
  keywords: ["typeform import", "migrate from typeform", "export typeform", "move typeform form", "typeform migration"],
  alternates: { canonical: "/import/typeform" },
  openGraph: { type: "website", url: "/import/typeform", title, description, images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description },
};

const FAQ = [
  {
    q: "What carries over from Typeform?",
    a: "Questions and their settings (required, choices, multiple selection, “Other”, rating steps, scale labels, date format), images and layouts, logic jumps, answer recall, welcome and ending screens, hidden fields and your theme colours.",
  },
  {
    q: "What doesn't carry over?",
    a: "Typeform-only question types (file upload, payment, matrix, ranking, Calendly, contact info, address), scoring and calculations, and past responses. The importer lists anything it skipped before you save.",
  },
  {
    q: "Do I need a Typeform API key?",
    a: "No. The form just has to be published. The importer reads the same public definition your respondents load.",
  },
  {
    q: "What does it cost?",
    a: "Importing is free. Formloom's free plan includes 1,000 responses a month; Pro is $6/month billed yearly for unlimited responses. Typeform's free plan allows 10.",
  },
];

export default async function ImportTypeformPage({ searchParams }: PageProps<"/import/typeform">) {
  const { error } = await searchParams;
  return (
    <BlogShell>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "Typeform to Formloom importer",
            description,
            url: `${SITE_URL}/import/typeform`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Any (web browser)",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />
      <main className="mx-auto max-w-[960px] px-5 pt-14 pb-24">
        <p className="font-tech text-[11px] tracking-wide text-accent uppercase">Free migration tool</p>
        <h1 className="mt-4 font-heading text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.02] font-medium tracking-[-0.04em]">
          Paste a Typeform link. Get it back free.
        </h1>
        <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-ink-2">
          Formloom rebuilds your Typeform in seconds, with its questions, logic, endings and colours, and gives you
          1,000 responses a month free instead of 10. Try the import below before you sign up.
        </p>
        <div className="mt-10">
          <ImportTypeform initialError={typeof error === "string" ? error.slice(0, 200) : undefined} />
        </div>

        <section className="mt-20 max-w-[820px]">
          <h2 className="font-heading text-2xl font-medium tracking-tight">How to move from Typeform</h2>
          <ol className="mt-5 list-decimal space-y-2 pl-6 text-ink-2">
            <li>In Typeform, open your form, click <strong className="text-ink">Share</strong> and copy the link.</li>
            <li>Paste it above and press <strong className="text-ink">Import</strong>. You&rsquo;ll see a live preview.</li>
            <li>Click <strong className="text-ink">Save it free</strong>, create an account, and the form opens in the editor.</li>
            <li>Publish, then swap the old link or embed for the new one.</li>
          </ol>
        </section>

        <section className="mt-16 max-w-[820px]" aria-labelledby="faq">
          <h2 id="faq" className="font-heading text-2xl font-medium tracking-tight">Frequently asked questions</h2>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {FAQ.map((f) => (
              <div key={f.q} className="py-5">
                <dt><h3 className="font-medium text-ink">{f.q}</h3></dt>
                <dd className="mt-2 leading-relaxed text-ink-2">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-12 text-ink-2">
          Still deciding? See <Link href="/tools/typeform-cost-calculator" className="text-accent hover:underline">what Typeform costs you</Link>{" "}
          or the <Link href="/blog/formloom-vs-typeform" className="text-accent hover:underline">full comparison</Link>.
        </p>
      </main>
    </BlogShell>
  );
}
