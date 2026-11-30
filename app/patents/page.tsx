import Link from "next/link";
import {
  jurisdictions,
  areas,
  whyCountsMislead,
  lifecycle,
  readingTips,
  faq,
  PATENTS_REVIEWED,
} from "@/lib/content/patents";
import PatentSearchBuilder from "@/components/PatentSearchBuilder";

export const metadata = {
  title: "Quantum Computing Patents: How They Work and How to Search Them | QuantumAtlas",
  description:
    "What can be patented in quantum computing, how patent rules differ in the US, Europe, China, India and Singapore, the classification codes to search, why patent counts mislead, and a search builder.",
  alternates: { canonical: "/patents" },
};

export default function PatentsPage() {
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
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Computing Patents</h1>
      <p className="text-ink-muted max-w-3xl leading-relaxed mb-3">
        Patents show where companies and research institutions put their effort, and they are public. This guide explains what can be
        patented in quantum technology, how the rules differ between countries, which classification codes to search, and why headline
        patent counts are harder to trust than they look.
      </p>
      <p className="text-sm text-ink-muted max-w-3xl mb-10">
        Reviewed {PATENTS_REVIEWED}. General education only, not legal advice. Classification codes and rules change, so confirm them on
        the patent office sites. See our <Link href="/editorial-policy" className="text-quantum hover:underline">editorial policy</Link>.
      </p>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Why there is no patent leaderboard here</h2>
        <p className="text-ink-muted leading-relaxed mb-3">
          An earlier version of this page ranked companies and countries by estimated patent counts. We removed it, because we could not
          trace those numbers to a reproducible search, and patent counts depend heavily on how a search is defined. Two honest analysts
          can produce rankings that disagree. Instead, this page shows you how to run the search yourself and how to judge a number
          someone else reports.
        </p>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">What can be patented in quantum technology</h2>
        <p className="text-ink-muted leading-relaxed mb-3">
          Most patent systems do not protect mathematical ideas or abstract methods as such. That matters for quantum computing, because
          algorithms such as Shor’s or Grover’s are mathematics. What tends to be patentable is the engineering around them:
        </p>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1 mb-3">
          <li>Qubit designs and chip layouts, such as a particular superconducting circuit or an ion-trap geometry.</li>
          <li>Control methods, for example pulse shapes that reduce gate errors, and calibration procedures.</li>
          <li>Error-correction and error-mitigation implementations tied to specific hardware.</li>
          <li>Cryogenic and control electronics, including cables, amplifiers and packaging.</li>
          <li>Quantum communication transmitters, receivers and network components.</li>
          <li>Compilation and scheduling methods when tied to a technical effect on a device.</li>
        </ul>
        <p className="text-ink-muted leading-relaxed">
          The line between a patentable technical method and an unpatentable idea differs by country, and it keeps being tested in the courts.
          If you plan to file, speak to a registered patent attorney or agent early, because publishing a paper before filing can
          prevent protection in many countries.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">How the main systems differ</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {jurisdictions.map((j) => (
            <div key={j.name} className="rounded-xl border border-line bg-surface p-5">
              <p className="font-mono text-xs text-quantum mb-1">{j.office}</p>
              <h3 className="font-serif text-lg font-semibold text-ink mb-1">{j.name}</h3>
              <p className="text-xs text-ink-soft mb-2">Term: {j.term}</p>
              <p className="text-sm text-ink-muted leading-relaxed mb-2">{j.note}</p>
              <p className="text-[11px] text-ink-soft">Where to search: {j.search}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">From idea to granted patent</h2>
        <ol className="border-l-2 border-quantum-100 space-y-4 pl-5">
          {lifecycle.map((l, i) => (
            <li key={l.step} className="relative">
              <span className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 rounded-full bg-quantum" />
              <p className="font-mono text-xs text-quantum">Step {i + 1}</p>
              <p className="text-sm font-semibold text-ink">{l.step}</p>
              <p className="text-sm text-ink-muted leading-relaxed">{l.text}</p>
            </li>
          ))}
        </ol>
        <p className="text-sm text-ink-muted mt-4 leading-relaxed">
          Because of the 18-month publication delay and the years taken by examination, patent data tells you about decisions made two or
          more years ago, not about what a company is building today.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Where to look: technology areas and classification codes</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-4 leading-relaxed">
          Patent offices classify documents using the Cooperative Patent Classification (CPC). Searching by class finds documents that
          do not use your keyword. The codes below are a starting point. They are summarised from the classification scheme, so check them in the
          official CPC browser before you rely on them.
        </p>
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="w-full text-sm">
            <thead className="bg-surface text-left text-xs font-mono uppercase text-ink-muted">
              <tr><th className="p-3">Area</th><th className="p-3">Classes to try</th><th className="p-3">What you find</th><th className="p-3">Active in this area</th></tr>
            </thead>
            <tbody>
              {areas.map((a) => (
                <tr key={a.area} className="border-t border-line align-top">
                  <td className="p-3 text-ink">{a.area}</td>
                  <td className="p-3 font-mono text-xs text-ink-muted">{a.cpc}</td>
                  <td className="p-3 text-ink-muted">{a.note}</td>
                  <td className="p-3 text-ink-muted">{a.players}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-ink-soft mt-3">
          The names in the last column are companies known to work in each area, not a ranking of patent holders. See the{" "}
          <Link href="/companies" className="text-quantum hover:underline">company profiles</Link> and{" "}
          <Link href="/hardware" className="text-quantum hover:underline">hardware database</Link>.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Search builder</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-4 leading-relaxed">
          Pick a topic, add a company or country if you like, and open the search in Google Patents. Try the same topic with and without
          the company filter, and compare the numbers you get.
        </p>
        <PatentSearchBuilder />
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Why patent counts mislead</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {whyCountsMislead.map((w) => (
            <div key={w.title} className="rounded-xl border border-line bg-surface p-4">
              <p className="font-semibold text-ink text-sm mb-1">{w.title}</p>
              <p className="text-xs text-ink-muted leading-relaxed">{w.text}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-ink-muted mt-4 leading-relaxed">
          Patents also tell you little about who is ahead technically. D-Wave, which has worked on annealing since 1999, has a long filing
          history in a narrow area, while newer companies may hold fewer patents and still report strong benchmarks. For a performance
          comparison, see the <Link href="/vendor-comparison" className="text-quantum hover:underline">vendor comparison</Link>.
        </p>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">How to read a patent</h2>
        <div className="space-y-3">
          {readingTips.map((t) => (
            <div key={t.title} className="rounded-xl border border-line bg-surface p-4">
              <p className="font-semibold text-ink text-sm mb-1">{t.title}</p>
              <p className="text-sm text-ink-muted leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Patents and open source</h2>
        <p className="text-ink-muted leading-relaxed">
          Many quantum software kits are open source. IBM’s Qiskit, for example, is released under the Apache 2.0 licence, which includes
          a grant of patent rights from contributors to users of that code. Hardware designs and control methods are where patents
          matter most. For the tools themselves, see our <Link href="/frameworks" className="text-quantum hover:underline">frameworks guide</Link>.
        </p>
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
          <Link href="/investment-tracker" className="text-quantum hover:underline">→ Investment tracker</Link>
          <Link href="/companies" className="text-quantum hover:underline">→ Company profiles</Link>
          <Link href="/hardware" className="text-quantum hover:underline">→ Hardware database</Link>
          <Link href="/hype-cycle" className="text-quantum hover:underline">→ Hype cycle tracker</Link>
        </div>
      </div>
    </div>
  );
}
