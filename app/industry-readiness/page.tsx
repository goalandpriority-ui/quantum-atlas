import Link from "next/link";
import {
  readiness,
  stageInfo,
  scoreLabels,
  commonVendorQs,
  READINESS_REVIEWED,
  Stage,
} from "@/lib/content/industryReadiness";
import ReadinessExplorer from "@/components/ReadinessExplorer";
import OrgReadinessCheck from "@/components/OrgReadinessCheck";

export const metadata = {
  title: "Is My Industry Quantum-Ready? Readiness Guide for 24 Industries | QuantumAtlas",
  description:
    "An honest quantum readiness assessment for 24 industries: what is credible now, what is not, what to do in the next 90 days, and questions to ask vendors. Includes an organisation self-check.",
  alternates: { canonical: "/industry-readiness" },
};

const stageOrder: Stage[] = ["act-now", "pilot", "learn", "watch"];

const faq = [
  {
    q: "Does my company need a quantum strategy now?",
    a: "Almost every organisation needs a post-quantum cryptography plan now, because data recorded today could be decrypted later. A broader quantum computing strategy depends on your sector. Sectors with heavy chemistry, materials or risk simulation have a stronger case for a small pilot. Most others should build awareness and watch.",
  },
  {
    q: "What is the difference between quantum computing and post-quantum cryptography?",
    a: "Quantum computing uses quantum hardware to run certain calculations. Post-quantum cryptography is ordinary software and protocols designed to resist attacks from future quantum computers. You can adopt it on current hardware.",
  },
  {
    q: "How were the scores decided?",
    a: "They are our editorial judgements from 1 to 5, based on published algorithms, resource estimates, demonstrations and the strength of classical alternatives. They are not measurements, and they will change as results appear.",
  },
  {
    q: "Should I hire a quantum scientist?",
    a: "Usually not at first. Train existing simulation or optimisation staff, and partner with a university or consortium. Hire when a specific pilot needs expertise you cannot borrow.",
  },
];

export default function IndustryReadinessPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const rows = readiness.map((r) => ({
    slug: r.slug,
    label: r.label,
    stage: r.stage,
    stageLabel: stageInfo[r.stage].label,
    verdict: r.verdict,
    scores: r.scores,
  }));
  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Industry Assessment</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Is My Industry Quantum-Ready?</h1>
      <p className="text-ink-muted max-w-3xl leading-relaxed mb-3">
        Every industry gets pitched on quantum computing. This guide tells you, for {readiness.length} industries, what is credible
        today, what is not, and what a sensible organisation should do next, rated honestly by evidence and not by marketing.
        Each industry has its own page with a plan for the next 90 days and questions to ask vendors.
      </p>
      <p className="text-sm text-ink-muted max-w-3xl mb-10">
        Reviewed {READINESS_REVIEWED}. Scores are editorial judgements. This is general information, not professional advice.
        See our <Link href="/editorial-policy" className="text-quantum hover:underline">editorial policy</Link>.
      </p>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">The four stages</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {stageOrder.map((s) => (
            <div key={s} className="rounded-xl border border-line bg-surface p-5">
              <p className="font-mono text-xs uppercase tracking-wide text-quantum mb-1">{stageInfo[s].label}</p>
              <p className="text-sm text-ink-muted leading-relaxed mb-2">{stageInfo[s].meaning}</p>
              <p className="text-xs text-ink-soft">Who: {stageInfo[s].who}</p>
              <p className="text-xs text-ink-soft mt-1">
                {readiness.filter((r) => r.stage === s).length} industries
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Pick your industry</h2>
        <ReadinessExplorer rows={rows} />
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">How we score</h2>
        <p className="text-ink-muted leading-relaxed mb-3">Each industry gets four scores from 1 to 5. A higher number means more ready or more urgent.</p>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1 mb-3">
          <li><strong>{scoreLabels.fit}:</strong> how well the industry’s core problems match known quantum algorithms, such as simulation of quantum systems.</li>
          <li><strong>{scoreLabels.hardware}:</strong> whether today’s or near-term devices can do relevant work, as opposed to needing large error-corrected machines.</li>
          <li><strong>{scoreLabels.evidence}:</strong> how much published, independently checked evidence supports the main claims.</li>
          <li><strong>{scoreLabels.urgency}:</strong> how costly it is to wait, mainly through security exposure or competitive pressure.</li>
        </ul>
        <p className="text-sm text-ink-muted leading-relaxed">
          A high fit with low hardware readiness, as in chemistry, means a strong long-term case that needs patience. A low fit with
          little evidence, as in retail, means the sensible move is to spend effort on classical tools first.
          For wider context see the <Link href="/hype-cycle" className="text-quantum hover:underline">hype cycle tracker</Link> and <Link href="/future" className="text-quantum hover:underline">future predictions</Link>.
        </p>
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Organisation self-check</h2>
        <OrgReadinessCheck />
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Five questions to ask any quantum vendor</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2">
          {commonVendorQs.map((q) => (<li key={q}>{q}</li>))}
        </ol>
        <p className="text-sm text-ink-muted mt-3">
          More help: <Link href="/news/how-to-read-quantum-news" className="text-quantum hover:underline">how to read quantum news</Link>.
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
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Go deeper</p>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/industries" className="text-quantum hover:underline">→ Full industry guides</Link>
          <Link href="/quiz" className="text-quantum hover:underline">→ Quantum readiness quiz (cybersecurity)</Link>
          <Link href="/investment-tracker" className="text-quantum hover:underline">→ Investment tracker</Link>
          <Link href="/jobs" className="text-quantum hover:underline">→ Quantum jobs</Link>
        </div>
      </div>
    </div>
  );
}
