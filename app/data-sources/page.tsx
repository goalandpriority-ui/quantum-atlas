import Link from "next/link";
import { publisherFeeds } from "@/lib/newsFeeds";
import { POLICY_REVIEWED } from "@/lib/siteInfo";

export const metadata = {
  title: "Data Sources and Methods: How QuantumAtlas Collects Live Information",
  description:
    "Where the live news, job and salary data on QuantumAtlas comes from, how often it refreshes, how it is filtered and what its limits are.",
};

const faq = [
  { q: "Do you copy articles from other websites?", a: "No. News items show the publisher’s headline, a short excerpt from the feed and a link to the original. Reading the full article requires visiting the publisher." },
  { q: "How often does the data update?", a: "News refreshes about every 30 minutes and jobs and salary data about every six hours, subject to the availability of each source." },
  { q: "Do you verify every headline and job posting?", a: "No. Live items are collected automatically and shown with attribution. We filter for relevance, but we cannot verify each claim or listing." },
  { q: "What if a feed fails?", a: "Each source is fetched independently. If one fails, the others still appear and the news page lists which sources were unreachable. If all fail, the page shows our archive of selected stories." },
  { q: "Is any of my data sent to these services?", a: "No. The requests are made from our server, not from your browser, and carry no information about you." },
];

export default function DataSourcesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Trust and transparency</p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-5">Data Sources and Methods</h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-3">
        Parts of QuantumAtlas update automatically. This page lists exactly where that information comes from, how it is processed and what its limits are.
      </p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">Last reviewed {POLICY_REVIEWED}.</p>

      <div className="prose-quantum max-w-2xl">
        <h2>Quantum news</h2>
        <p>
          The <Link href="/news">news section</Link> collects headlines from the public feeds of the following sources and refreshes about every 30 minutes.
        </p>
        <ul>
          {publisherFeeds.map((f) => (<li key={f.id}>{f.name}</li>))}
          <li>Google News search results for country pages, using a search for quantum computing together with the country name.</li>
        </ul>
        <h3>How the news is processed</h3>
        <ol>
          <li><strong>Collection.</strong> Each feed is requested separately with a time limit. A failure in one feed does not affect the others.</li>
          <li><strong>Relevance filter.</strong> General science feeds are filtered for quantum-related terms.</li>
          <li><strong>De-duplication.</strong> Items with the same address or near-identical titles are merged.</li>
          <li><strong>Grouping.</strong> Stories whose headlines are very similar are grouped to show how many sources cover them.</li>
          <li><strong>Tagging.</strong> Items are tagged with topics and company names using keyword matching, which links them to our background pages. Tagging is automatic and can be wrong.</li>
        </ol>
        <h3>What we show</h3>
        <p>
          The headline, a short excerpt where the feed provides one, the publisher’s name, the date and a link to the original article. We do not republish full articles. Research preprints from arXiv are labelled as not peer reviewed.
        </p>
        <p>
          If you are a publisher and would like an item changed or removed, use the <Link href="/contact">contact page</Link>.
        </p>

        <h2>Jobs and salary data</h2>
        <p>
          Job postings come from the Adzuna search API and refresh about every six hours. For each country we run searches for quantum computing roles, then keep only postings whose title or description clearly refers to quantum computing, qubits, post-quantum cryptography or quantum software tools. This removes unrelated results such as health plans that use the word quantum.
        </p>
        <h3>How salary figures are calculated</h3>
        <ul>
          <li>We use only postings where the employer listed a minimum and maximum salary.</li>
          <li>We exclude salaries that Adzuna estimated itself.</li>
          <li>We take the midpoint of each range, drop midpoints below 5,000 in local currency as likely hourly or monthly, and report the median.</li>
          <li>We show a figure only when at least three postings qualify, and we always show how many were used.</li>
        </ul>
        <p>
          Limits: advertised ranges are not offers, many postings list no salary and the sample is small in some countries. See the <Link href="/salary">salary page</Link> for guidance on interpreting the figures. Job data from{" "}
          <a href="https://www.adzuna.com" target="_blank" rel="noopener noreferrer nofollow">Adzuna</a>.
        </p>

        <h2>Reference content</h2>
        <p>
          Dictionary entries, algorithm pages, hardware profiles, company pages, courses, country tracks and comparison guides are written and maintained by us. Facts that change often carry a review date. Our rules for sourcing and corrections are in the <Link href="/editorial-policy">editorial policy</Link>.
        </p>

        <h2>Reliability and fallbacks</h2>
        <ul>
          <li>Each external source can fail independently, and the pages are built to keep working when it does.</li>
          <li>The news page shows which sources were reachable at the last refresh.</li>
          <li>If the job service is unavailable, job pages show our written guides and links to search the major job boards.</li>
        </ul>

        <h2>Privacy of automated requests</h2>
        <p>
          All requests to these services are made by our server. Your browser does not contact them through our pages, and no information about you is sent. Outbound links open the publisher or job board directly and are governed by their own policies. See the <Link href="/privacy-policy">privacy policy</Link>.
        </p>

        <h2>Frequently asked questions</h2>
        {faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>
    </article>
  );
}
