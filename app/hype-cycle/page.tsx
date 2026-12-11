import Link from "next/link";
import {
  hypeItems,
  phaseInfo,
  categoryLabels,
  HypePhase,
  HYPE_REVIEWED,
} from "@/lib/content/hypeCycle";
import { hypeGuide, HYPE_GUIDE_REFERENCES } from "@/lib/content/hypeCycleGuide";
import type { Reference } from "@/lib/content/gatesGuide";
import { GuideSections, ReferenceList } from "@/components/guide/GuideBlocks";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import HypeChart from "@/components/HypeChart";
import HypeChecklist from "@/components/HypeChecklist";

export const metadata = {
  title: "Quantum Computing Hype Cycle Tracker: What Is Real and What Is Hype",
  description:
    "An evidence-based hype cycle for quantum technology: fault tolerance, neutral atoms, quantum machine learning, drug discovery, post-quantum cryptography, QKD, sensing and more, each with claims, evidence, scores and opened sources.",
  alternates: { canonical: "/hype-cycle" },
};

const phases: HypePhase[] = ["trigger", "peak", "trough", "slope", "plateau"];

const faq = [
  {
    q: "Is this the Gartner Hype Cycle?",
    a: "No. The hype cycle is a model popularised by Gartner. The placements on this page are our own editorial judgements, made from published results, and are not Gartner’s.",
  },
  {
    q: "Is quantum computing a bubble?",
    a: "Parts of the public story may be. Some application claims run ahead of the evidence, while the underlying science, including error correction, is advancing. The hype cycle model suggests expecting both: overshoot in expectations, and lasting technology afterwards.",
  },
  {
    q: "How often is the tracker updated?",
    a: `We review it periodically and show the review date at the top of the page. The current review is ${HYPE_REVIEWED}. Fast-moving claims can change between reviews, so check the sources.`,
  },
  {
    q: "What do the scores mean?",
    a: "Evidence rates how well the claim is supported by published, independently checked results. Readiness rates how usable the technology is today. Hype rates how far public claims exceed the evidence. Each is a 1 to 5 judgement.",
  },
  {
    q: "Why do some entries cite both a paper and a reply to it?",
    a: "Because an advantage claim is tested by whether classical researchers can match it. Reading the claim and the response together gives a fairer picture than either alone.",
  },
  {
    q: "Is this investment advice?",
    a: "No. We do not recommend buying or selling any security. See our disclaimer.",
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
  for (const r of HYPE_GUIDE_REFERENCES) {
    if (!seen.has(r.url)) {
      seen.add(r.url);
      out.push(r);
    }
  }
  for (const i of hypeItems) {
    for (const s of i.sources) {
      if (!seen.has(s.url)) {
        seen.add(s.url);
        out.push({ label: s.label, url: s.url, note: s.note });
      }
    }
  }
  return out;
}

export default function HypeCyclePage() {
  const refs = allReferences();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "The Quantum Computing Hype Cycle Tracker",
      description: metadata.description,
      author: { "@type": "Person", name: "Ajithkumar Eswaran" },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      mainEntityOfPage: `${SITE_URL}/hype-cycle`,
      citation: refs.map((r) => r.url),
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

  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Honest Assessment</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">The Quantum Computing Hype Cycle Tracker</h1>
      <p className="text-ink-muted max-w-3xl leading-relaxed mb-3">
        Quantum computing attracts both real science and loud marketing. This tracker places quantum technologies and the claims
        made about them on a hype cycle, so you can see which have strong evidence, which are early, and which are running ahead of
        the results. Every entry below has the full assessment on this page: the common claims, the evidence, our scores, what would
        change our view and the sources we read.
      </p>
      <p className="text-sm text-ink-muted max-w-3xl mb-8">
        Last reviewed {HYPE_REVIEWED}. Placements are editorial judgements. See the{" "}
        <Link href="/editorial-policy" className="text-quantum hover:underline">editorial policy</Link> and{" "}
        <Link href="/data-sources" className="text-quantum hover:underline">data sources</Link>, and the{" "}
        <a href="#references" className="text-quantum hover:underline">references</a> at the end.
      </p>

      <nav aria-label="On this page" className="rounded-xl border border-line bg-surface p-5 mb-12 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-wide text-quantum mb-2">On this page</p>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
          <li><a href="#chart" className="text-quantum hover:underline">The curve</a></li>
          <li><a href="#how-to-read" className="text-quantum hover:underline">How to read the curve</a></li>
          <li><a href="#how-we-place" className="text-quantum hover:underline">How we place things</a></li>
          {hypeGuide.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} className="text-quantum hover:underline">{s.heading}</a></li>
          ))}
          <li><a href="#entries" className="text-quantum hover:underline">Every entry, in full</a></li>
          <li><a href="#checklist" className="text-quantum hover:underline">A ten-point hype checklist</a></li>
          <li><a href="#faq" className="text-quantum hover:underline">Frequently asked questions</a></li>
          <li><a href="#references" className="text-quantum hover:underline">References</a></li>
        </ul>
      </nav>

      <section id="chart" className="mb-14 scroll-mt-24">
        <HypeChart />
      </section>

      <section id="how-to-read" className="mb-14 max-w-3xl scroll-mt-24">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">How to read the curve</h2>
        <p className="text-ink-muted leading-relaxed mb-5">
          The hype cycle describes how expectations for a new technology rise, fall and settle. A position in the trough is not a
          verdict that the technology is bad. It often means the early claims were too large and the useful version is smaller and more solid.
        </p>
        <div className="space-y-3">
          {phases.map((p) => (
            <div key={p} className="rounded-xl border border-line bg-surface p-4">
              <p className={`font-mono text-xs uppercase tracking-wide mb-1 ${phaseInfo[p].tone}`}>{phaseInfo[p].label}</p>
              <p className="text-sm text-ink-muted leading-relaxed">{phaseInfo[p].meaning}</p>
              <p className="text-xs text-ink-soft mt-2">
                {hypeItems
                  .filter((i) => i.phase === p)
                  .map((i, n, arr) => (
                    <span key={i.slug}>
                      <a href={`#${i.slug}`} className="hover:underline">{i.name}</a>
                      {n < arr.length - 1 ? ", " : ""}
                    </span>
                  ))}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="how-we-place" className="mb-14 max-w-3xl scroll-mt-24">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">How we place things</h2>
        <p className="text-ink-muted leading-relaxed mb-3">
          Each entry gets three scores from 1 to 5. <strong>Evidence</strong> is how well the main claim is supported by published results
          that others have checked. <strong>Readiness</strong> is how usable the technology is today for a real task.
          <strong> Hype</strong> is how far public statements run ahead of the evidence. We then place the entry on the curve by combining
          these with the trajectory of expectations: whether attention is still rising, has fallen after disappointment, or has settled.
        </p>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">
          <li>We prefer peer-reviewed papers and preprints over press releases, and we say so when a source is a company announcement.</li>
          <li>We ask whether a classical baseline was run, and how strong it was.</li>
          <li>We separate near-term noisy hardware from long-term fault-tolerant claims, because they have different evidence.</li>
          <li>We do not take money for placements, and we change a placement when new evidence appears.</li>
        </ul>
      </section>

      <div className="max-w-3xl">
        <GuideSections sections={hypeGuide} />
      </div>

      <section id="entries" className="mb-14 scroll-mt-24">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">Every entry, in full</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-8">
          Entries are grouped by phase, from the innovation trigger to the plateau. Each one ends with the sources it rests on.
        </p>
        <div className="space-y-14">
          {phases.map((p) => {
            const list = hypeItems.filter((i) => i.phase === p);
            if (!list.length) return null;
            return (
              <div key={p}>
                <h3 className={`font-mono text-sm uppercase tracking-wide mb-6 ${phaseInfo[p].tone}`}>{phaseInfo[p].label}</h3>
                <div className="space-y-12">
                  {list.map((item) => (
                    <article key={item.slug} id={item.slug} className="max-w-3xl scroll-mt-24 border-t border-line pt-8">
                      <p className="text-[11px] font-mono text-quantum mb-1">
                        {categoryLabels[item.category]} · Our placement: {phaseInfo[item.phase].label}
                      </p>
                      <h3 className="font-serif text-2xl font-semibold text-ink mb-3">{item.name}</h3>
                      <p className="text-ink-muted leading-relaxed mb-5">{item.summary}</p>

                      <div className="grid grid-cols-3 gap-4 max-w-md mb-6">
                        <Bar label="Evidence" v={item.scores.evidence} />
                        <Bar label="Readiness" v={item.scores.readiness} />
                        <Bar label="Hype" v={item.scores.hype} />
                      </div>

                      <h4 className="font-semibold text-ink mb-2">Our assessment</h4>
                      {item.assessment.map((para, n) => (
                        <p key={n} className="text-sm text-ink-muted leading-relaxed mb-3">{para}</p>
                      ))}

                      <h4 className="font-semibold text-ink mt-5 mb-2">Claims versus evidence</h4>
                      <div className="space-y-3 mb-5">
                        {item.claims.map((c) => (
                          <div key={c.claim} className="rounded-xl border border-line bg-surface p-4">
                            <p className="text-sm font-semibold text-ink mb-1">Claim: {c.claim}</p>
                            <p className="text-sm text-ink-muted leading-relaxed">Evidence: {c.reality}</p>
                          </div>
                        ))}
                      </div>

                      <h4 className="font-semibold text-ink mb-2">What would change our view</h4>
                      <div className="grid sm:grid-cols-2 gap-3 mb-3">
                        <div className="rounded-xl border border-line bg-surface p-4">
                          <p className="font-mono text-xs uppercase text-quantum mb-1">Would raise confidence</p>
                          <p className="text-sm text-ink-muted leading-relaxed">{item.moves.up}</p>
                        </div>
                        <div className="rounded-xl border border-line bg-surface p-4">
                          <p className="font-mono text-xs uppercase text-collapse mb-1">Would lower confidence</p>
                          <p className="text-sm text-ink-muted leading-relaxed">{item.moves.down}</p>
                        </div>
                      </div>
                      <p className="text-sm text-ink-muted mb-5">
                        <strong>Time horizon:</strong> {item.timeframe}
                      </p>

                      <h4 className="font-semibold text-ink mb-2">Sources</h4>
                      <ul className="text-sm text-ink-muted space-y-2 list-disc pl-5 mb-4">
                        {item.sources.map((s) => (
                          <li key={s.url}>
                            <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-quantum hover:underline">{s.label}</a>
                            <span className="block text-xs text-ink-soft">{s.note}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="text-sm">
                        <span className="text-ink-soft">Learn more: </span>
                        {item.links.map((l, n) => (
                          <span key={l.href + l.label}>
                            <Link href={l.href} className="text-quantum hover:underline">{l.label}</Link>
                            {n < item.links.length - 1 ? " · " : ""}
                          </span>
                        ))}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="checklist" className="mb-14 scroll-mt-24">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Is this headline hype? A ten-point checklist</h2>
        <p className="text-ink-muted max-w-3xl mb-5 text-sm leading-relaxed">
          Use this on any quantum announcement. It does not prove a claim false, but each warning sign is a reason to look for the original paper.
        </p>
        <HypeChecklist />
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

      <div className="rounded-2xl bg-quantum-50 border border-quantum-100 p-8 max-w-2xl mt-12">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Related</p>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/myths" className="text-quantum hover:underline">→ Myths debunked</Link>
          <Link href="/future" className="text-quantum hover:underline">→ Future predictions</Link>
          <Link href="/research" className="text-quantum hover:underline">→ Research papers explained</Link>
          <Link href="/news/how-to-read-quantum-news" className="text-quantum hover:underline">→ How to read quantum news</Link>
          <Link href="/investment-tracker" className="text-quantum hover:underline">→ Investment tracker</Link>
        </div>
      </div>
    </div>
  );
}
