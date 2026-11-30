import Link from "next/link";
import {
  hypeItems,
  phaseInfo,
  categoryLabels,
  HypePhase,
  HYPE_REVIEWED,
} from "@/lib/content/hypeCycle";
import { SITE_URL } from "@/lib/siteInfo";
import HypeChart from "@/components/HypeChart";
import HypeChecklist from "@/components/HypeChecklist";

export const metadata = {
  title: "Quantum Computing Hype Cycle Tracker: What Is Real and What Is Hype | QuantumAtlas",
  description: `Where ${hypeItems.length} quantum technologies and claims stand on a hype cycle, from fault tolerance and QML to post-quantum cryptography and stocks. Evidence scores, sources and a hype checklist.`,
  alternates: { canonical: "/hype-cycle" },
};

const phases: HypePhase[] = ["trigger", "peak", "trough", "slope", "plateau"];

const lessons = [
  {
    title: "Railway mania, 1840s",
    text: "Investors in Britain poured money into railway companies, and many collapsed. The railways themselves became the backbone of the economy. The technology was real, and the valuations were not.",
  },
  {
    title: "Artificial intelligence winters",
    text: "Funding for AI fell sharply in the 1970s and again in the late 1980s after promised capabilities did not arrive on time. Research continued, and the later boom built on it.",
  },
  {
    title: "The dot-com crash, 2000 to 2002",
    text: "Many internet companies failed and share prices fell steeply. The internet went on to become central to daily life, with a different set of winners.",
  },
  {
    title: "Blockchain, 2017 to 2018",
    text: "A wave of token sales and large claims gave way to a long period with a handful of lasting uses. Some of the early promises have still not materialised.",
  },
];

const faq = [
  {
    q: "Is this the Gartner Hype Cycle?",
    a: "No. The hype cycle is a model popularised by Gartner. The placements on this page are our own editorial judgements, made from published results, and are not Gartner’s.",
  },
  {
    q: "Is quantum computing a bubble?",
    a: "Parts of it may be. Company valuations and some application claims run ahead of evidence, while the underlying science, including error correction, is advancing. The hype cycle model suggests expecting both: overshoot in expectations, and lasting technology afterwards.",
  },
  {
    q: "How often is the tracker updated?",
    a: `We review it periodically and show the last review date on each entry. The current review is ${HYPE_REVIEWED}. Fast-moving claims can change between reviews, so check the sources.`,
  },
  {
    q: "What do the scores mean?",
    a: "Evidence rates how well the claim is supported by published, independently checked results. Readiness rates how usable the technology is today. Hype rates how far public claims exceed the evidence. Each is a 1 to 5 judgement.",
  },
  {
    q: "Is this investment advice?",
    a: "No. We do not recommend buying or selling any security. See our disclaimer.",
  },
];

export default function HypeCyclePage() {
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
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Honest Assessment</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">The Quantum Computing Hype Cycle Tracker</h1>
      <p className="text-ink-muted max-w-3xl leading-relaxed mb-3">
        Quantum computing attracts both real science and loud marketing. This tracker places {hypeItems.length} technologies
        and claims on a hype cycle so you can see which ones have strong evidence, which are early, and which are running
        ahead of the results. Each entry has its own page with the claims, the evidence, the sources and what would change our view.
      </p>
      <p className="text-sm text-ink-muted max-w-3xl mb-10">
        Last reviewed {HYPE_REVIEWED}. Placements are editorial judgements, and some figures are summarised from
        publications that you should read directly. See the <Link href="/editorial-policy" className="text-quantum hover:underline">editorial policy</Link> and{" "}
        <Link href="/data-sources" className="text-quantum hover:underline">data sources</Link>.
      </p>

      <section className="mb-14">
        <HypeChart />
      </section>

      <section className="mb-14 max-w-3xl">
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
                {hypeItems.filter((i) => i.phase === p).length} entries
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">How we place things</h2>
        <p className="text-ink-muted leading-relaxed mb-3">
          Each entry gets three scores from 1 to 5. <strong>Evidence</strong> is how well the main claim is supported by published results
          that others have checked. <strong>Readiness</strong> is how usable the technology is today for a real task.
          <strong> Hype</strong> is how far public statements run ahead of the evidence. We then place the entry on the curve by combining
          these with the trajectory of expectations: whether attention is still rising, has fallen after disappointment, or has settled.
        </p>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">
          <li>We prefer peer-reviewed papers and preprints over press releases.</li>
          <li>We ask whether a classical baseline was run, and how strong it was.</li>
          <li>We separate near-term noisy hardware from long-term fault-tolerant claims, because they have different evidence.</li>
          <li>We do not take money for placements, and we change a placement when new evidence appears.</li>
        </ul>
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-5">All entries by phase</h2>
        <div className="space-y-10">
          {phases.map((p) => {
            const list = hypeItems.filter((i) => i.phase === p);
            if (!list.length) return null;
            return (
              <div key={p}>
                <h3 className={`font-mono text-xs uppercase tracking-wide mb-3 ${phaseInfo[p].tone}`}>{phaseInfo[p].label}</h3>
                <div className="grid md:grid-cols-2 gap-3">
                  {list.map((i) => (
                    <Link
                      key={i.slug}
                      href={`/hype-cycle/${i.slug}`}
                      className="rounded-xl border border-line bg-surface p-4 hover:border-quantum transition-colors"
                    >
                      <p className="text-[11px] font-mono text-quantum mb-1">{categoryLabels[i.category]}</p>
                      <p className="font-medium text-ink text-sm mb-1">{i.name}</p>
                      <p className="text-xs text-ink-muted leading-relaxed">{i.summary}</p>
                      <p className="text-[11px] font-mono text-ink-soft mt-2">
                        Evidence {i.scores.evidence}/5 · Readiness {i.scores.readiness}/5 · Hype {i.scores.hype}/5
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Is this headline hype? A ten-point checklist</h2>
        <p className="text-ink-muted max-w-3xl mb-5 text-sm leading-relaxed">
          Use this on any quantum announcement. It does not prove a claim false, but each warning sign is a reason to look for the original paper.
        </p>
        <HypeChecklist />
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">What earlier technology booms teach</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {lessons.map((l) => (
            <div key={l.title} className="rounded-xl border border-line bg-surface p-4">
              <p className="font-semibold text-ink text-sm mb-1">{l.title}</p>
              <p className="text-xs text-ink-muted leading-relaxed">{l.text}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-ink-muted leading-relaxed mt-4">
          The common pattern is that the technology and the investment boom are separate things. A correction in expectations does not by
          itself say whether quantum computing will work. It does suggest planning for a period when announcements get ahead of results,
          and when skilled people and funding move in cycles. For a learner or job seeker, fundamentals last longer than any single company’s fortunes.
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
