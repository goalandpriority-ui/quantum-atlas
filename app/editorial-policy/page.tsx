import Link from "next/link";
import { CONTACT_EMAIL, POLICY_REVIEWED, SITE_OWNER } from "@/lib/siteInfo";

export const metadata = {
  title: "Editorial Policy: How QuantumAtlas Researches, Checks and Corrects Content",
  description:
    "How QuantumAtlas sources and verifies information, labels estimates and live data, handles corrections, discloses advertising and uses AI tools.",
};

const levels = [
  { t: "Established science", d: "Concepts found in standard textbooks, such as superposition, gates and algorithm structure. Explained in our own words and checked against textbooks and review articles.", ex: "Learning Center, Dictionary, Algorithms" },
  { t: "Published research", d: "Specific results from papers. We name the work and link to the source where we can, and describe limitations. Preprints are marked as not yet peer reviewed.", ex: "Research pages, comparison guides" },
  { t: "Company and government claims", d: "Announcements, roadmaps and programme details. Attributed to the source and treated as claims, not facts, unless independently confirmed.", ex: "Companies, Hardware, Country pages" },
  { t: "Estimates and illustrations", d: "Calculators, scenarios and teaching examples. Labelled as illustrative, with assumptions stated.", ex: "Tools, Future predictions" },
  { t: "Live data", d: "Automatically collected headlines and job postings. Shown with attribution, refreshed on a schedule and not individually verified by us.", ex: "News, Jobs, Salary" },
];

const rules = [
  "We prefer primary sources: papers, standards, official announcements, and government or laboratory pages.",
  "We do not publish figures we cannot trace. If a number cannot be sourced, we leave it out or label it clearly as an estimate.",
  "We separate what is proven, what is widely believed and what is speculative, and we say which is which.",
  "We name the best classical alternative when discussing a claimed quantum advantage, because advantage is always relative to a baseline.",
  "Company roadmaps are reported as intentions. We note when past roadmaps slipped.",
  "Pages that depend on changing facts show a review date, and we recheck them on a regular cycle.",
  "We link out to primary sources and to rival views where they exist.",
];

const faq = [
  { q: "Who writes QuantumAtlas?", a: `QuantumAtlas is built and maintained by ${SITE_OWNER}. See the About page for more.` },
  { q: "Do you use AI tools?", a: "Yes. AI tools help with drafting and code. They are not treated as a source of facts. Claims are meant to be checked against primary sources, and anything not yet checked should be labelled or removed." },
  { q: "Do advertisers influence your content?", a: "No. Ads are served by Google AdSense. Advertisers do not choose, review or pay for editorial coverage." },
  { q: "How do I report a mistake?", a: "Use the contact page. We correct valid reports and update the page’s review date." },
];

export default function EditorialPolicyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Trust and transparency</p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-5">Editorial Policy</h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-3">
        Quantum computing is a field full of bold claims. This page explains the rules we follow so that you can judge how far to trust what you read here.
      </p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">Last reviewed {POLICY_REVIEWED}.</p>

      <div className="prose-quantum max-w-2xl">
        <h2>Our purpose</h2>
        <p>
          QuantumAtlas exists to explain quantum computing clearly and honestly for students, engineers, job seekers and curious readers. We aim to sit between dense academic papers and marketing copy, and to be explicit about uncertainty.
        </p>

        <h2>Five kinds of content, five levels of checking</h2>
        <p>Not everything on the site carries the same level of certainty. We group content like this.</p>
      </div>

      <div className="grid gap-4 my-6 max-w-3xl">
        {levels.map((l, i) => (
          <div key={l.t} className="rounded-xl border border-line bg-surface p-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-quantum mb-1">Level {i + 1}</p>
            <h3 className="font-serif text-lg font-semibold text-ink mb-1">{l.t}</h3>
            <p className="text-sm text-ink-muted mb-1">{l.d}</p>
            <p className="text-xs text-ink-soft">Where you will see it: {l.ex}</p>
          </div>
        ))}
      </div>

      <div className="prose-quantum max-w-2xl">
        <h2>Sourcing and verification rules</h2>
        <ul>{rules.map((r) => (<li key={r}>{r}</li>))}</ul>

        <h2>How we handle uncertainty</h2>
        <p>
          Where we are unsure, we say so. Some pages carry a note such as “check current details”, which means the fact changes often and should be confirmed with the official source before you act on it. Review dates show when a page was last checked. If you see a claim without a source that you think should have one, tell us.
        </p>

        <h2>Research summaries</h2>
        <p>
          Pages in the <Link href="/research">research section</Link> summarise published work in plain language and give citation details where available. The explanations are our own and simplify the originals. Details such as dates, venues and figures can contain mistakes, so anyone who needs to cite or rely on a result should check the original publication. If you find an error, tell us.
        </p>

        <h2>Live data and automation</h2>
        <p>
          The <Link href="/news">news</Link>, <Link href="/jobs">jobs</Link> and <Link href="/salary">salary</Link> pages use automated feeds. Their content comes from third parties, is shown with attribution and is not individually checked by us. Details are on the <Link href="/data-sources">data sources page</Link>.
        </p>

        <h2>Corrections</h2>
        <p>
          Mistakes happen. When a reader or we find one, we correct the page, update the review date and, if the error was significant, note the change. To report an issue, use the <Link href="/contact">contact page</Link> or email {CONTACT_EMAIL}. We aim to review reports within a few business days.
        </p>

        <h2>Independence and advertising</h2>
        <ul>
          <li>The site shows Google AdSense advertising. This is our funding.</li>
          <li>We do not accept payment for coverage, rankings or favourable descriptions of any company, product or course.</li>
          <li>Company names appear because they are relevant to the topic, not because of a commercial relationship.</li>
          <li>If we ever add affiliate links or sponsored content, they will be clearly labelled.</li>
        </ul>

        <h2>Use of AI tools</h2>
        <p>
          We use AI tools to help draft text and write code. AI output is treated as a draft that needs checking, not as a source of truth. We do not publish invented quotations, fake reviews or fabricated records.
        </p>

        <h2>What we do not do</h2>
        <ul>
          <li>We do not give personal career, investment, legal or security advice.</li>
          <li>We do not copy articles from other sites. News items show a headline, a short excerpt and a link to the publisher.</li>
          <li>We do not collect personal information through the site beyond what is described in the <Link href="/privacy-policy">privacy policy</Link>.</li>
        </ul>

        <h2>Frequently asked questions</h2>
        {faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
        <blockquote>
          Related: <Link href="/about">About</Link>, <Link href="/disclaimer">Disclaimer</Link>, <Link href="/terms-of-service">Terms of Service</Link>, <Link href="/news/how-to-read-quantum-news">How to read quantum news</Link>.
        </blockquote>
      </div>
    </article>
  );
}
