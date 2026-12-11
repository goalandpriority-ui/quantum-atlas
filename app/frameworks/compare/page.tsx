import Link from "next/link";
import { pairs, frameworks, getFramework, CRITERIA, FRAMEWORKS_REVIEWED } from "@/lib/content/frameworks";
import { compareGuide, COMPARE_GUIDE_REFERENCES, TESTED_ON, TESTED_VERSIONS } from "@/lib/content/frameworkCompare";
import type { Reference } from "@/lib/content/gatesGuide";
import { GuideSections, ReferenceList } from "@/components/guide/GuideBlocks";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Quantum Framework Comparisons: Qiskit, Cirq, PennyLane, Braket, pytket, Q# and CUDA-Q",
  description:
    "Head-to-head comparisons of quantum programming frameworks with the same Bell-state code in each, tested in December 2026: Qiskit vs Cirq, PennyLane, Braket, pytket, Q# and CUDA-Q, plus how circuits move between them, compilation, simulation memory and hardware access, with sources.",
  alternates: { canonical: "/frameworks/compare" },
};

const faq = [
  { q: "Which quantum framework should a beginner learn first?", a: "For most beginners who want a route to real hardware, Qiskit is the direct path, because it covers building circuits, transpiling them and running them on IBM devices. Choose by task rather than brand: PennyLane for training circuits, Cirq for detailed circuit timing on grid hardware, Braket for several hardware vendors." },
  { q: "Can I move a circuit from one framework to another?", a: "Usually, through OpenQASM or a converter. Qiskit and Cirq export OpenQASM, PennyLane imports OpenQASM and Qiskit circuits, and pytket-qiskit converts between pytket and Qiskit. Importers often support only part of the format, so test converted circuits." },
  { q: "Was the code on this page tested?", a: "Yes. Every Bell-state example was run on 11 December 2026 with the package versions listed on this page, and each gave the expected half 00 and half 11 result. One example, the Q# version, was corrected during testing." },
  { q: "Are the 0 to 3 ratings benchmarks?", a: "No. They are this site’s editorial judgement of how well each framework suits a task. The factual statements on the page come from each framework’s documentation." },
  { q: "How many qubits can I simulate on a laptop?", a: "A full state vector needs 2 to the power n complex amplitudes. At 16 bytes each, 30 qubits take 16 GiB, so around 30 qubits is the practical ceiling for exact simulation on a machine with that much free memory." },
  { q: "Which framework estimates resources for error-corrected machines?", a: "Microsoft’s resource estimator, part of the QDK Python package, estimates physical qubits and run time on a fault-tolerant machine. It accepts Q#, Cirq, OpenQASM and QIR as input." },
];

function allReferences(): Reference[] {
  const seen = new Set<string>();
  const out: Reference[] = [];
  for (const r of [...COMPARE_GUIDE_REFERENCES, ...pairs.flatMap((p) => p.sources)]) {
    if (seen.has(r.url)) continue;
    seen.add(r.url);
    out.push(r);
  }
  return out;
}

export default function Page() {
  const refs = allReferences();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Quantum framework comparisons",
        description: metadata.description,
        url: `${SITE_URL}/frameworks/compare`,
        mainEntityOfPage: `${SITE_URL}/frameworks/compare`,
        publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        citation: refs.map((r) => r.url),
      },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/frameworks" className="hover:underline">Frameworks Compared</Link> / Head-to-head</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum framework comparisons</h1>
      <p className="text-ink-muted mb-2 leading-relaxed max-w-3xl">
        Qiskit, Cirq, PennyLane, Amazon Braket, pytket, Q# and CUDA-Q compared in the pairs people actually weigh up: who each one suits, the same Bell-state program in both, whether they work together, and what to choose. The code was run before publishing, and every claim about a framework is tied to its own documentation.
      </p>
      <p className="text-xs text-ink-soft mb-10">Reviewed {FRAMEWORKS_REVIEWED}. Code tested on {TESTED_ON}.</p>

      <nav aria-label="Contents" className="rounded-2xl border border-line bg-surface p-6 mb-12">
        <p className="font-mono text-xs uppercase tracking-widest text-ink-soft mb-3">On this page</p>
        <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
          {compareGuide.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} className="text-quantum hover:underline">{s.heading}</a></li>
          ))}
          <li><a href="#tested-versions" className="text-quantum hover:underline">Tested versions</a></li>
          <li><a href="#ratings" className="text-quantum hover:underline">Editorial ratings</a></li>
          {pairs.map((p) => (
            <li key={p.slug}><a href={`#${p.slug}`} className="text-quantum hover:underline">{p.title}</a></li>
          ))}
          <li><a href="#faq" className="text-quantum hover:underline">Frequently asked questions</a></li>
          <li><a href="#references" className="text-quantum hover:underline">References</a></li>
        </ul>
      </nav>

      <GuideSections sections={compareGuide} />

      <section id="tested-versions" className="mb-10 scroll-mt-24">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Tested versions</h2>
        <p className="text-sm text-ink-muted leading-relaxed mb-3">The Bell-state examples on this page were run on {TESTED_ON} in a fresh Python environment with these packages.</p>
        <table className="text-sm">
          <tbody>
            {TESTED_VERSIONS.map((v) => (
              <tr key={v.pkg} className="border-t border-line"><td className="py-1 pr-6 font-mono text-xs text-ink">{v.pkg}</td><td className="py-1 font-mono text-xs text-ink-muted">{v.version}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="ratings" className="mb-14 scroll-mt-24">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-3">Editorial ratings</h2>
        <p className="text-sm text-ink-muted leading-relaxed mb-3">These scores from 0 to 3 are this site’s judgement of how well each framework suits a task, based on the documentation described above. They are not benchmark results.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ minWidth: 640 }}>
            <thead>
              <tr>
                <th className="py-1 pr-3 text-left text-xs text-ink-soft font-normal"> </th>
                {frameworks.map((f) => <th key={f.slug} className="py-1 pr-3 text-left text-xs text-ink">{f.short}</th>)}
              </tr>
            </thead>
            <tbody>
              {CRITERIA.map((c) => (
                <tr key={c.id} className="border-t border-line">
                  <td className="py-1.5 pr-3 text-xs text-ink-soft">{c.label}</td>
                  {frameworks.map((f) => <td key={f.slug} className="py-1.5 pr-3 font-mono text-xs text-ink-muted">{f.scores[c.id]}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="space-y-14">
        {pairs.map((p) => {
          const a = getFramework(p.a)!, b = getFramework(p.b)!;
          return (
            <article key={p.slug} id={p.slug} className="scroll-mt-24 border-t border-line pt-10">
              <h2 className="font-serif text-2xl font-semibold text-ink mb-2">{p.title}</h2>
              <p className="text-sm text-ink-soft mb-4">{p.summary}</p>
              {p.intro.map((t) => <p key={t} className="text-sm text-ink-muted leading-relaxed mb-3">{t}</p>)}

              <div className="my-6 grid md:grid-cols-2 gap-5">
                <div className="rounded-xl border border-line bg-surface p-4"><h3 className="font-serif text-lg font-semibold text-ink mb-2">Choose {a.short} if</h3><ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">{p.chooseA.map((x) => <li key={x}>{x}</li>)}</ul></div>
                <div className="rounded-xl border border-line bg-surface p-4"><h3 className="font-serif text-lg font-semibold text-ink mb-2">Choose {b.short} if</h3><ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">{p.chooseB.map((x) => <li key={x}>{x}</li>)}</ul></div>
              </div>

              <h3 className="font-serif text-lg font-semibold text-ink mb-2">The same Bell state</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-2">
                {[a, b].map((f) => (
                  <div key={f.slug}><p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft mb-1">{f.short}</p><pre className="rounded-lg bg-paper border border-line p-3 font-mono text-[11px] text-ink whitespace-pre overflow-x-auto leading-relaxed">{f.bell}</pre><p className="text-xs text-ink-soft mt-1">{f.bellNote}</p></div>
                ))}
              </div>

              <h3 className="font-serif text-lg font-semibold text-ink mt-6 mb-2">Can you use both?</h3>
              <p className="text-sm text-ink-muted leading-relaxed mb-5">{p.together}</p>

              <div className="rounded-xl border border-quantum bg-quantum-50 p-5 mb-5">
                <h3 className="font-serif text-lg font-semibold text-ink mb-1">Bottom line</h3>
                <p className="text-sm text-ink-muted leading-relaxed">{p.verdict}</p>
              </div>

              <p className="text-sm mb-4">
                <Link href={`/frameworks/${a.slug}`} className="text-quantum hover:underline">Full guide: {a.name}</Link>
                <span className="text-ink-soft"> · </span>
                <Link href={`/frameworks/${b.slug}`} className="text-quantum hover:underline">Full guide: {b.name}</Link>
              </p>

              <h3 className="font-mono text-[10px] uppercase tracking-widest text-ink-soft mb-2">Sources for this comparison</h3>
              <ul className="space-y-1 text-xs text-ink-muted">
                {p.sources.map((s) => (
                  <li key={s.url}><a href={s.url} className="text-quantum hover:underline" rel="noopener noreferrer" target="_blank">{s.label}</a> <span className="text-ink-soft">{s.note}</span></li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <section id="faq" className="mt-14 scroll-mt-24">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">
          {faq.map((f) => (
            <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>
          ))}
        </div>
      </section>

      <ReferenceList refs={refs} />

      <section className="mt-12 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-serif text-lg font-semibold text-ink mb-2">Related</h2>
        <ul className="space-y-1 text-sm">
          <li><Link href="/frameworks" className="text-quantum hover:underline">All frameworks and the picker</Link></li>
          <li><Link href="/quantum-circuit-converter" className="text-quantum hover:underline">Circuit Converter</Link></li>
        </ul>
      </section>
    </div>
  );
}
