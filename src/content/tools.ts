/** Free calculators. Evergreen search traffic that ends at a matching template. */
export type ToolPage = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  keywords: string[];
  /** One-paragraph direct answer shown under the H1 (and quoted by AI search). */
  answer: string;
  /** Template the CTA copies into a new account. */
  template: string;
  templateLabel: string;
  sections: { h: string; body: string[] }[];
  faq: { q: string; a: string }[];
};

export const TOOL_PAGES: ToolPage[] = [
  {
    slug: "nps-calculator",
    title: "NPS Calculator: work out your Net Promoter Score free",
    h1: "NPS calculator",
    description:
      "Free Net Promoter Score calculator. Enter how many promoters, passives and detractors you have, or paste raw 0–10 scores, and get your NPS instantly.",
    keywords: ["nps calculator", "net promoter score calculator", "how to calculate nps", "nps score formula"],
    answer:
      "Net Promoter Score = % of promoters (scores 9–10) minus % of detractors (scores 0–6). Passives (7–8) count toward the total but not the score, so NPS runs from −100 to +100. Enter your counts or paste raw scores below and the calculator does the rest.",
    template: "nps",
    templateLabel: "Use the free NPS survey template",
    sections: [
      {
        h: "The NPS formula",
        body: [
          "Ask one question: “How likely are you to recommend us to a friend or colleague?” on a 0–10 scale. Group the answers: 9–10 are promoters, 7–8 are passives, 0–6 are detractors.",
          "NPS = (promoters ÷ total × 100) − (detractors ÷ total × 100). With 60 promoters, 25 passives and 15 detractors out of 100 responses, NPS = 60 − 15 = 45.",
        ],
      },
      {
        h: "What is a good NPS?",
        body: [
          "Anything above 0 means you have more promoters than detractors. A common rule of thumb treats 30+ as good, 50+ as excellent and 70+ as exceptional, but scores vary a lot by industry, so the most useful benchmark is your own score over time.",
          "Always ask a follow-up (“What’s the main reason for your score?”). The number tells you where you stand; the comments tell you what to fix.",
        ],
      },
      {
        h: "Collect NPS without a response cap",
        body: [
          "Formloom’s free NPS template asks the 0–10 question, branches detractors to a “what went wrong” follow-up, and shows results as they arrive. The free plan includes 1,000 responses a month, enough for most NPS programs.",
        ],
      },
    ],
    faq: [
      { q: "How do you calculate NPS?", a: "Subtract the percentage of detractors (0–6) from the percentage of promoters (9–10). Passives (7–8) are part of the total but don’t add or subtract." },
      { q: "Can NPS be negative?", a: "Yes. If more people score you 0–6 than 9–10, the score is below zero. The range is −100 (everyone a detractor) to +100 (everyone a promoter)." },
      { q: "How many responses do I need for a reliable NPS?", a: "More is better, but a few hundred responses usually gives a stable score. Use the survey sample size calculator to work out a number for your audience size and margin of error." },
      { q: "Is this NPS calculator free?", a: "Yes, it runs in your browser and nothing you type is sent anywhere." },
    ],
  },
  {
    slug: "survey-sample-size-calculator",
    title: "Survey Sample Size Calculator (free, with formula)",
    h1: "Survey sample size calculator",
    description:
      "Work out how many survey responses you need. Free sample size calculator with confidence level, margin of error and population size, plus the formula explained.",
    keywords: ["sample size calculator", "survey sample size calculator", "how many survey responses do i need", "sample size formula"],
    answer:
      "For a large audience, 95% confidence and a ±5% margin of error you need 385 responses. Smaller audiences need fewer: 278 for 1,000 people, 218 for 500. Set your own numbers below.",
    template: "product",
    templateLabel: "Start a free survey",
    sections: [
      {
        h: "The sample size formula",
        body: [
          "n₀ = z² × p(1 − p) ÷ e², where z is the z-score for your confidence level (1.645 for 90%, 1.96 for 95%, 2.576 for 99%), p is the expected proportion (use 0.5 if you don’t know, it gives the safest, largest sample) and e is the margin of error as a decimal.",
          "For a finite population N, correct it: n = n₀ ÷ (1 + (n₀ − 1) ÷ N). Always round up.",
        ],
      },
      {
        h: "Responses vs. invitations",
        body: [
          "The result is completed responses, not invitations. If you expect a 20% response rate and need 385 responses, invite about 1,925 people. One-question-at-a-time forms tend to get more people to the end, which shrinks the list you need to invite.",
        ],
      },
    ],
    faq: [
      { q: "How many responses do I need for a survey?", a: "With 95% confidence and a ±5% margin of error, about 385 for a large population. For a population of 1,000 it’s 278; for 100 it’s 80." },
      { q: "What margin of error should I use?", a: "±5% is the usual default. Use ±3% when small differences matter (it needs roughly 2.8× the responses), or ±10% for a quick directional read." },
      { q: "Why use 50% as the expected proportion?", a: "p = 0.5 maximizes p(1 − p), so it gives the largest, most conservative sample size when you don’t know the answer in advance." },
      { q: "Does the sample size calculator store my data?", a: "No. It runs entirely in your browser." },
    ],
  },
  {
    slug: "typeform-cost-calculator",
    title: "Typeform Cost Calculator: what will Typeform cost you?",
    h1: "Typeform cost calculator",
    description:
      "See what Typeform costs for your monthly responses, billed yearly or monthly, and how much you’d save with Formloom, the open-source Typeform alternative.",
    keywords: ["typeform cost", "typeform pricing calculator", "how much does typeform cost", "typeform price per response"],
    answer:
      "Typeform’s free plan allows 10 responses a month. Paid plans billed yearly are Basic $28/mo (100 responses), Plus $56/mo (1,000) and Business $91/mo (10,000); monthly billing is $39, $79 and $129. Enter your volume below to see your plan, your yearly cost and what Formloom would cost instead.",
    template: "product",
    templateLabel: "Build your form free",
    sections: [
      {
        h: "How Typeform pricing works",
        body: [
          "Each Typeform plan caps responses per month. When you hit the cap, your forms stop accepting responses until the month resets, you buy more, or you upgrade. Removing the Typeform branding starts on the Plus plan.",
          "Prices here are Typeform’s published US prices for its main plans (Basic, Plus, Business). Higher tiers (Growth, Enterprise) cost more. Check typeform.com/pricing for the latest.",
        ],
      },
      {
        h: "What Formloom costs",
        body: [
          "Formloom is free for 1,000 responses a month with unlimited forms, logic, themes, webhooks and API. Pro is $6/month billed yearly ($8 monthly) with unlimited responses and no badge. Or pay $99 once for lifetime Pro, or self-host the MIT-licensed code for free.",
        ],
      },
    ],
    faq: [
      { q: "How much does Typeform cost per month?", a: "Billed yearly: Basic $28, Plus $56, Business $91. Billed monthly: $39, $79 and $129. The free plan allows 10 responses a month." },
      { q: "Which Typeform plan removes the branding?", a: "Plus and above. On Formloom, Pro ($6/month billed yearly) removes the badge." },
      { q: "What happens when I go over my Typeform response limit?", a: "Your forms stop collecting responses until the month resets unless you buy more responses or upgrade. Formloom keeps forms working past the free limit and holds new responses until you upgrade." },
      { q: "Is there a cheaper Typeform alternative?", a: "Formloom gives you the same one-question-at-a-time experience free for 1,000 responses a month, and unlimited for $6/month billed yearly. It’s open source, so you can also self-host it for free." },
    ],
  },
];

export const getToolPage = (slug: string) => TOOL_PAGES.find((t) => t.slug === slug);
