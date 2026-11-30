import Link from "next/link";
import {
  programmes,
  events,
  publicCompanies,
  bigTech,
  dataSources,
  readingRules,
  stockChecklist,
  INVESTMENT_REVIEWED,
} from "@/lib/content/investment";
import ProgrammeChart from "@/components/ProgrammeChart";

export const metadata = {
  title: "Quantum Computing Investment Tracker: Government Funding, Listings and Rounds | QuantumAtlas",
  description:
    "National quantum programmes compared (US, EU, UK, India, Singapore and more), a log of company listings and funding rounds, how to read funding numbers, and where to find primary data.",
  alternates: { canonical: "/investment-tracker" },
};

const faq = [
  {
    q: "How much money has gone into quantum computing?",
    a: "No single verified figure exists. Government programmes announce budgets of hundreds of millions to a few billion dollars over several years, private rounds add to that, and large companies fund work internally without disclosing it. Annual industry reports such as McKinsey’s Quantum Technology Monitor give estimates, and each counts things differently.",
  },
  {
    q: "Which country spends the most on quantum?",
    a: "It depends on what is counted. Among announced national programmes, the UK, Germany and France have large published figures. China is widely reported to fund heavily, but we have not found an official, reliable number, so we do not give one.",
  },
  {
    q: "What is India’s quantum budget?",
    a: "The National Quantum Mission was approved in April 2023 with an outlay of ₹6,003.65 crore for 2023–24 to 2030–31. Check the Department of Science and Technology for the current status.",
  },
  {
    q: "Are quantum stocks a good investment?",
    a: "We do not give investment advice. The page explains what to check in a company’s filings. Quantum computing is a long-term research field, and a company’s share price can move far from its results.",
  },
];

export default function InvestmentTrackerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Industry Data</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Computing Investment Tracker</h1>
      <p className="text-ink-muted max-w-3xl leading-relaxed mb-3">
        Who is paying for quantum computing, and how much? This page compares announced national programmes, logs notable
        company listings and funding rounds, and explains how to read funding numbers without being misled.
      </p>
      <p className="text-sm text-ink-muted max-w-3xl mb-10">
        Reviewed {INVESTMENT_REVIEWED}. We list only figures that come from a named announcement. Entries marked <span className="font-mono text-collapse text-xs">verify</span> were
        summarised from memory of public announcements and should be checked against the source before you rely on them. This is not
        investment advice: see our <Link href="/disclaimer" className="text-quantum hover:underline">disclaimer</Link>.
      </p>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Why there are no yearly totals here</h2>
        <p className="text-ink-muted leading-relaxed">
          An earlier version of this page showed yearly estimates of global venture and government funding. Verified, consistent global
          totals are not available from any free source, and different trackers disagree because they count different things. Rather than
          publish numbers we cannot source, we show what can be traced to an announcement and point to the reports that attempt the totals.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">National programmes compared</h2>
        <div className="max-w-3xl mb-6"><ProgrammeChart /></div>
        <div className="grid md:grid-cols-2 gap-4">
          {programmes.map((p) => (
            <div key={p.id} className="rounded-xl border border-line bg-surface p-5">
              <p className="font-mono text-xs text-quantum mb-1">{p.country} · {p.announced}</p>
              <h3 className="font-serif text-lg font-semibold text-ink mb-1">{p.name}</h3>
              <p className="text-sm text-ink mb-1">
                {p.localAmount}
                {p.confidence === "check" && <span className="ml-2 text-[10px] font-mono text-collapse">verify</span>}
              </p>
              <p className="text-xs text-ink-soft mb-2">{p.period}</p>
              <p className="text-sm text-ink-muted leading-relaxed mb-2">{p.note}</p>
              <p className="text-[11px] text-ink-soft">Source: {p.source}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-ink-muted max-w-3xl mt-5 leading-relaxed">
          China, Japan, South Korea, Australia and others also run large programmes. We have left them out of the chart because we could not
          match each to an official figure with a clear period. For China in particular, widely repeated totals are estimates and not
          official budgets.
        </p>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">India and Singapore in focus</h2>
        <p className="text-ink-muted leading-relaxed mb-3">
          India’s National Quantum Mission is the main public programme behind new quantum research jobs, fellowships and start-up support in
          the country. Its stated goals include building intermediate-scale quantum computers of 50 to 1,000 physical qubits, satellite and
          fibre quantum communication, sensing and metrology, and new materials and devices, organised through thematic hubs at leading institutes.
        </p>
        <p className="text-ink-muted leading-relaxed mb-3">
          Singapore’s strategy builds on more than a decade of research at the Centre for Quantum Technologies at the National University of Singapore.
          For learners, the practical effect of these programmes is on hiring and scholarships.
        </p>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link href="/tracks/india" className="text-quantum hover:underline">→ India learning track</Link>
          <Link href="/tracks/singapore" className="text-quantum hover:underline">→ Singapore learning track</Link>
          <Link href="/jobs/india" className="text-quantum hover:underline">→ Quantum jobs in India</Link>
          <Link href="/countries" className="text-quantum hover:underline">→ Country coverage</Link>
        </div>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Log of notable events</h2>
        <ol className="border-l-2 border-quantum-100 space-y-4 pl-5">
          {events.map((e) => (
            <li key={e.date + e.who + e.what} className="relative">
              <span className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full bg-quantum" />
              <p className="font-mono text-xs text-quantum">
                {e.date} · {e.who}
                {e.confidence === "check" && <span className="ml-2 text-[10px] text-collapse">verify</span>}
              </p>
              <p className="text-sm text-ink-muted leading-relaxed">{e.what}</p>
              <p className="text-[11px] text-ink-soft">Source: {e.source}</p>
            </li>
          ))}
        </ol>
        <p className="text-sm text-ink-muted mt-4 leading-relaxed">
          The 2026 entries come from our own company profiles, which were updated in September 2026. Check the company’s investor-relations page and filings for the latest status.
        </p>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Pure-play listed companies</h2>
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="w-full text-sm">
            <thead className="bg-surface text-left text-xs font-mono uppercase text-ink-muted">
              <tr><th className="p-3">Company</th><th className="p-3">Ticker</th><th className="p-3">Listed</th><th className="p-3">Technology</th></tr>
            </thead>
            <tbody>
              {publicCompanies.map((c) => (
                <tr key={c.ticker} className="border-t border-line">
                  <td className="p-3 text-ink">{c.name}</td>
                  <td className="p-3 font-mono text-ink-muted">{c.exchange}: {c.ticker}</td>
                  <td className="p-3 text-ink-muted">{c.listed}</td>
                  <td className="p-3 text-ink-muted">{c.tech}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-ink-muted mt-3 leading-relaxed">
          The first three listed through mergers with special purpose acquisition companies in 2021 and 2022. Four more listed or moved to list in 2026, according to our company profiles, which carry the dates and sources. Listing details change, so confirm tickers and status on the exchange. Large technology companies with quantum
          programmes include {bigTech.join(", ")}; their quantum spending is not reported separately. See our{" "}
          <Link href="/companies" className="text-quantum hover:underline">company profiles</Link> and{" "}
          <Link href="/hype-cycle/quantum-computing-stocks" className="text-quantum hover:underline">hype cycle entry on valuations</Link>.
        </p>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">How to read funding numbers</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {readingRules.map((r) => (
            <div key={r.title} className="rounded-xl border border-line bg-surface p-4">
              <p className="font-semibold text-ink text-sm mb-1">{r.title}</p>
              <p className="text-xs text-ink-muted leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">What to check in a company’s filings</h2>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2">
          {stockChecklist.map((s) => (<li key={s}>{s}</li>))}
        </ul>
        <p className="text-xs text-ink-soft mt-3">This is a reading guide, not a recommendation to buy or sell any security.</p>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Where to find primary data</h2>
        <ul className="space-y-2 text-sm">
          {dataSources.map((d) => (
            <li key={d.name} className="text-ink-muted">
              {d.url ? (
                <a href={d.url} target="_blank" rel="noopener noreferrer" className="text-quantum hover:underline font-medium">{d.name}</a>
              ) : (
                <span className="font-medium text-ink">{d.name}</span>
              )}
              : {d.what}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">
          {faq.map((f) => (
            <div key={f.q}>
              <h3 className="font-semibold text-ink mb-1">{f.q}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="rounded-2xl bg-quantum-50 border border-quantum-100 p-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Related</p>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/hype-cycle" className="text-quantum hover:underline">→ Hype cycle tracker</Link>
          <Link href="/race" className="text-quantum hover:underline">→ The quantum race</Link>
          <Link href="/industry-readiness" className="text-quantum hover:underline">→ Industry readiness</Link>
          <Link href="/data-sources" className="text-quantum hover:underline">→ Data sources and methods</Link>
        </div>
      </div>
    </div>
  );
}
}
