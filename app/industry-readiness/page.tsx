import Link from "next/link";
import {
  readiness,
  stageInfo,
  scoreLabels,
  commonVendorQs,
  READINESS_REVIEWED,
  Stage,
} from "@/lib/content/industryReadiness";
import { readinessGuide, READINESS_GUIDE_REFERENCES } from "@/lib/content/industryReadinessGuide";
import type { Reference } from "@/lib/content/gatesGuide";
import { GuideSections, ReferenceList } from "@/components/guide/GuideBlocks";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import ReadinessExplorer from "@/components/ReadinessExplorer";
import OrgReadinessCheck from "@/components/OrgReadinessCheck";

export const metadata = {
  title: "Is My Industry Quantum-Ready? Sector-by-Sector Readiness Guide",
  description:
    "An evidence-based quantum readiness assessment for every major sector: what is credible now, what is not, what to do in the next 90 days, questions to ask vendors, and the opened sources behind each judgement.",
  alternates: { canonical: "/industry-readiness" },
};

const stageOrder: Stage[] = ["act-now", "pilot", "learn", "watch"];

const mat = {
  early: "Early research",
  piloting: "Active piloting",
  promising: "Most promising",
} as const;

const faq = [
  {
    q: "Does my company need a quantum strategy now?",
    a: "Almost every organisation needs a post-quantum cryptography plan now, because data recorded today could be decrypted later and NIST plans to retire today’s public-key algorithms after 2030. A broader quantum computing strategy depends on your sector. Sectors with heavy chemistry, materials or risk simulation have a stronger case for a small pilot. Most others should build awareness and watch.",
  },
  {
    q: "What is the difference between quantum computing and post-quantum cryptography?",
    a: "Quantum computing uses quantum hardware to run certain calculations. Post-quantum cryptography is ordinary software and protocols designed to resist attacks from future quantum computers. You can adopt it on current hardware, and NIST published the first standards for it in August 2024.",
  },
  {
    q: "Should we buy quantum key distribution?",
    a: "For most organisations, no. The US National Security Agency does not recommend QKD for national security systems and calls post-quantum cryptography the more cost-effective and easily maintained choice. QKD remains worth watching for specialised links.",
  },
  {
    q: "How were the scores decided?",
    a: "They are our editorial judgements from 1 to 5, based on published algorithms, resource estimates, demonstrations and the strength of classical alternatives. The sources for each sector are listed under it. They are not measurements, and they will change as results appear.",
  },
  {
    q: "Should I hire a quantum scientist?",
    a: "Usually not at first. Train existing simulation or optimisation staff, and partner with a university or consortium. Hire when a specific pilot needs expertise you cannot borrow.",
  },
  {
    q: "Is this professional or investment advice?",
    a: "No. It is general information to help you ask better questions. Security, legal and investment decisions should rest on your own systems, contracts and specialists.",
  },
];

function Bar({ label, v }: { label: string; v: number }) {
  return (
    <div>
      <p className="text-xs text-ink-muted mb-1">{label}</p>
      <div className="h-1.5 rounded bg-line">
        <div className="h-1.5 rounded bg-quantum" style={{ width: `${(v / 5) * 100}%` }} />
      </div>
      <p className="font-mono text-xs mt-1 text-ink">{v}/5</p>
    </div>
  );
}

function allReferences(): Reference[] {
  const seen = new Set<string>();
  const out: Reference[] = [];
  for (const r of READINESS_GUIDE_REFERENCES) {
    if (!seen.has(r.url)) {
      seen.add(r.url);
      out.push(r);
    }
  }
  for (const i of readiness) {
    for (const s of i.sources) {
      if (!seen.has(s.url)) {
        seen.add(s.url);
        out.push({ label: s.label, url: s.url, note: s.note });
      }
    }
  }
  return out;
}

export default function IndustryReadinessPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Is my industry quantum-ready? A sector-by-sector readiness guide",
      description: metadata.description,
      author: { "@type": "Person", name: "Ajithkumar Eswaran" },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      mainEntityOfPage: `${SITE_URL}/industry-readiness`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
  const rows = readiness.map((r) => ({
    slug: r.slug,
    label: r.label,
    stage: r.stage,
    stageLabel: stageInfo[r.stage].label,
    verdict: r.verdict,
    scores: r.scores,
  }));
  const refs = allReferences();

  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Industry Assessment</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Is My Industry Quantum-Ready?</h1>
      <p className="text-ink-muted max-w-3xl leading-relaxed mb-3">
        Every industry gets pitched on quantum computing. This guide tells you, sector by sector, what is credible today, what is
        not, and what a sensible organisation should do next, judged by published evidence and not by marketing. Each sector
        below has a plan for the next 90 days, questions to ask vendors, and the sources behind its assessment.
      </p>
      <p className="text-sm text-ink-muted max-w-3xl mb-8">
        Reviewed {READINESS_REVIEWED}. Scores are editorial judgements. This is general information, not professional advice.
        See our <Link href="/editorial-policy" className="text-quantum hover:underline">editorial policy</Link>.
      </p>

      <nav aria-label="On this page" className="rounded-xl border border-line bg-surface p-5 max-w-3xl mb-14">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">On this page</p>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
          <li><a href="#stages" className="text-quantum hover:underline">The four stages</a></li>
          <li><a href="#pick" className="text-quantum hover:underline">Pick your industry</a></li>
          <li><a href="#scoring" className="text-quantum hover:underline">How we score</a></li>
          {readinessGuide.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} className="text-quantum hover:underline">{s.heading}</a></li>
          ))}
          <li><a href="#sectors" className="text-quantum hover:underline">Sector assessments</a></li>
          <li><a href="#self-check" className="text-quantum hover:underline">Organisation self-check</a></li>
          <li><a href="#vendor-questions" className="text-quantum hover:underline">Questions for any vendor</a></li>
          <li><a href="#faq" className="text-quantum hover:underline">Frequently asked questions</a></li>
          <li><a href="#references" className="text-quantum hover:underline">References</a></li>
        </ul>
      </nav>

      <section id="stages" className="mb-14 max-w-3xl scroll-mt-24">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">The four stages</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {stageOrder.map((s) => (
            <div key={s} className="rounded-xl border border-line bg-surface p-5">
              <p className="font-mono text-xs uppercase tracking-wide text-quantum mb-1">{stageInfo[s].label}</p>
              <p className="text-sm text-ink-muted leading-relaxed mb-2">{stageInfo[s].meaning}</p>
              <p className="text-xs text-ink-soft mb-2">Who: {stageInfo[s].who}</p>
              <p className="text-xs text-ink-soft leading-relaxed">
                {readiness
                  .filter((r) => r.stage === s)
                  .map((r, i, arr) => (
                    <span key={r.slug}>
                      <a href={`#${r.slug}`} className="text-quantum hover:underline">{r.label}</a>
                      {i < arr.length - 1 ? ", " : ""}
                    </span>
                  ))}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="pick" className="mb-14 scroll-mt-24">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Pick your industry</h2>
        <ReadinessExplorer rows={rows} />
      </section>

      <section id="scoring" className="mb-14 max-w-3xl scroll-mt-24">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">How we score</h2>
        <p className="text-ink-muted leading-relaxed mb-3">Each sector gets four scores from 1 to 5. A higher number means more ready or more urgent.</p>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1 mb-3">
          <li><strong>{scoreLabels.fit}:</strong> how well the sector’s core problems match known quantum algorithms, such as simulation of quantum systems.</li>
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

      <div className="max-w-3xl">
        <GuideSections sections={readinessGuide} />
      </div>

      <section id="sectors" className="mt-14 mb-14 scroll-mt-24">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Sector assessments</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-8">
          Each assessment gives our verdict, the four scores, where quantum could matter and how mature each idea is, what not to
          expect, what to do now, a 90-day plan and questions for vendors. The sources listed under each sector are the documents its
          factual statements rest on.
        </p>
        <div className="space-y-10">
          {readiness.map((r) => (
            <article key={r.slug} id={r.slug} className="rounded-2xl border border-line bg-surface p-6 md:p-8 scroll-mt-24 max-w-4xl">
              <p className="font-mono text-xs uppercase tracking-wide text-quantum mb-1">Recommended stage: {stageInfo[r.stage].label}</p>
              <h3 className="font-serif text-2xl font-semibold text-ink mb-3">Is {r.label.toLowerCase()} quantum-ready?</h3>
              <p className="text-ink-muted leading-relaxed mb-2">{r.verdict}</p>
              <p className="text-sm text-ink-muted mb-6">{stageInfo[r.stage].meaning}</p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl mb-8">
                <Bar label={scoreLabels.fit} v={r.scores.fit} />
                <Bar label={scoreLabels.hardware} v={r.scores.hardware} />
                <Bar label={scoreLabels.evidence} v={r.scores.evidence} />
                <Bar label={scoreLabels.urgency} v={r.scores.urgency} />
              </div>

              <h4 className="font-semibold text-ink mb-3">Where quantum could matter</h4>
              <div className="space-y-3 mb-6">
                {r.bestBets.map((b) => (
                  <div key={b.name} className="rounded-xl border border-line p-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="font-semibold text-ink text-sm">{b.name}</p>
                      <span className="font-mono text-[10px] uppercase tracking-wide text-quantum shrink-0">{mat[b.maturity]}</span>
                    </div>
                    <p className="text-sm text-ink-muted leading-relaxed">{b.why}</p>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="font-semibold text-ink mb-2">What not to expect</h4>
                  <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">
                    {r.notYet.map((n) => (<li key={n}>{n}</li>))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-ink mb-2">What to do now</h4>
                  <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">
                    {r.doNow.map((d) => (<li key={d}>{d}</li>))}
                  </ul>
                </div>
              </div>

              <h4 className="font-semibold text-ink mb-2">Your first 90 days</h4>
              <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-1 mb-2">
                {r.ninety.map((n) => (<li key={n}>{n}</li>))}
              </ol>
              <p className="text-sm text-ink-muted mb-6"><strong>Who to involve:</strong> {r.teams.join(", ")}.</p>

              <h4 className="font-semibold text-ink mb-2">Questions to ask vendors in this sector</h4>
              <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1 mb-6">
                {r.vendorQs.map((q) => (<li key={q}>{q}</li>))}
              </ul>

              <h4 className="font-semibold text-ink mb-2">Sources for this assessment</h4>
              <ul className="text-sm space-y-1 mb-4">
                {r.sources.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-quantum hover:underline">{s.label}</a>
                    <span className="text-ink-muted">. {s.note}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm">
                <Link href={`/industries/${r.slug}`} className="text-quantum hover:underline">Read the full {r.label.toLowerCase()} industry guide</Link>
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="self-check" className="mb-14 scroll-mt-24">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Organisation self-check</h2>
        <OrgReadinessCheck />
      </section>

      <section id="vendor-questions" className="mb-14 max-w-3xl scroll-mt-24">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Five questions to ask any quantum vendor</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2">
          {commonVendorQs.map((q) => (<li key={q}>{q}</li>))}
        </ol>
        <p className="text-sm text-ink-muted mt-3">
          More help: <Link href="/news/how-to-read-quantum-news" className="text-quantum hover:underline">how to read quantum news</Link>.
        </p>
      </section>

      <section id="faq" className="mb-14 max-w-3xl scroll-mt-24">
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

      <div className="max-w-3xl">
        <ReferenceList refs={refs} />
      </div>

      <div className="rounded-2xl bg-quantum-50 border border-quantum-100 p-8 max-w-2xl mt-14">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Go deeper</p>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/industries" className="text-quantum hover:underline">→ Full industry guides</Link>
          <Link href="/quiz" className="text-quantum hover:underline">→ Quantum readiness quiz (cybersecurity)</Link>
          <Link href="/hype-cycle" className="text-quantum hover:underline">→ Hype cycle tracker</Link>
        </div>
      </div>
    </div>
  );
}
