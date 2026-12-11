import Link from "next/link";
import type { Metadata } from "next";
import { examples, CIRCUITS_REVIEWED } from "@/lib/content/circuitLibrary";
import { gates } from "@/lib/content/gates";
import { toQiskit, stats } from "@/lib/quantum/sim";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { examplesIntro, EXAMPLES_REFERENCES } from "@/lib/content/circuitExamplesGuide";
import { GuideSections, ReferenceList } from "@/components/guide/GuideBlocks";

// All worked circuits on one page. Each example used to have its own short page under
// /circuit-builder/examples/<slug>; those URLs now redirect here (next.config.mjs) and
// each example keeps an anchor (#bell-state, ...). "Open in the Circuit Builder" still
// loads the circuit through /circuit-builder?load=<slug>.

export const metadata: Metadata = {
  title: "Quantum Circuit Examples: Bell State, Teleportation, Grover, QFT and More",
  description:
    "Worked quantum circuits from one Hadamard to Grover and the QFT, each with a step-by-step explanation, expected result, Qiskit code and exercises. Open any of them in the free Circuit Builder.",
  alternates: { canonical: "/circuit-builder/examples" },
};

const levels = ["Beginner", "Intermediate", "Advanced"] as const;

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Quantum circuit examples",
        mainEntityOfPage: `${SITE_URL}/circuit-builder/examples`,
        author: { "@type": "Organization", name: SITE_NAME },
        publisher: { "@type": "Organization", name: SITE_NAME },
      },
      {
        "@type": "FAQPage",
        mainEntity: examples.flatMap((e) => e.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/circuit-builder" className="hover:underline">Circuit Builder</Link> / Examples</nav>
      <h1 className="font-serif text-3xl font-semibold text-ink mb-3">Quantum circuit examples</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Each example is a real circuit you can open in the builder, step through and edit. They run from a single Hadamard to Grover search and the quantum Fourier transform, so reading them in order is a short course in how circuits work. The expected results were checked by running the same simulator that powers the builder.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {CIRCUITS_REVIEWED}.</p>

      <section className="mb-12 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-serif text-lg font-semibold text-ink mb-3">Contents</h2>
        {levels.map((lv) => (
          <div key={lv} className="mb-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-ink-soft mb-1">{lv}</p>
            <ul className="space-y-1 text-sm">
              {examples.filter((e) => e.level === lv).map((e) => (
                <li key={e.slug}><a href={`#${e.slug}`} className="text-quantum hover:underline">{e.title}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="mb-12 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-serif text-lg font-semibold text-ink mb-3">Guide</h2>
        <ul className="grid sm:grid-cols-2 gap-1 text-sm">
          {examplesIntro.map((g) => <li key={g.id}><a href={`#${g.id}`} className="text-quantum hover:underline">{g.heading}</a></li>)}
          <li><a href="#references" className="text-quantum hover:underline">References</a></li>
        </ul>
      </section>

      <GuideSections sections={examplesIntro} />

      {levels.map((lv) => (
        <div key={lv}>
          {examples.filter((e) => e.level === lv).map((e) => {
            const info = stats(e.circuit);
            const used = Array.from(new Set(e.circuit.cols.flat().map((o) => o.id)));
            const usedGates = gates.filter((g) => used.includes(g.id));
            return (
              <section key={e.slug} id={e.slug} className="mb-14 scroll-mt-24 border-t border-line pt-8">
                <h2 className="font-serif text-2xl font-semibold text-ink mb-2">{e.title}</h2>
                <p className="text-ink-muted mb-1 leading-relaxed">{e.summary}</p>
                <p className="text-xs text-ink-soft mb-5">{e.level} · {e.qubits} qubit{e.qubits === 1 ? "" : "s"} · {info.gates} gates · {info.twoQ} two-qubit · T count {info.tCount} · depth {info.depth}</p>

                <Link href={`/circuit-builder?load=${e.slug}`} className="inline-block rounded-lg bg-quantum px-4 py-2 text-sm font-semibold text-white mb-6">Open in the Circuit Builder</Link>

                <h3 className="font-serif text-lg font-semibold text-ink mb-2">What is happening</h3>
                {e.explain.map((p, i) => <p key={i} className="text-sm text-ink-muted leading-relaxed mb-3">{p}</p>)}

                <h3 className="font-serif text-lg font-semibold text-ink mt-6 mb-3">Step by step</h3>
                <ol className="space-y-3 mb-6">
                  {e.steps.map((s, i) => (
                    <li key={i} className="rounded-xl border border-line bg-surface p-4">
                      <p className="text-sm font-semibold text-ink mb-1">{i + 1}. {s.title}</p>
                      <p className="text-sm text-ink-muted leading-relaxed">{s.text}</p>
                    </li>
                  ))}
                </ol>

                <div className="mb-6 rounded-2xl border border-quantum bg-quantum-50 p-5">
                  <h3 className="font-serif text-lg font-semibold text-ink mb-2">Expected result</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{e.expected}</p>
                  <p className="text-xs text-ink-soft mt-2">Qubit 0 is the leftmost bit. In Qiskit, bitstrings are printed in the reverse order.</p>
                </div>

                <h3 className="font-serif text-lg font-semibold text-ink mb-2">Qiskit code</h3>
                <pre className="rounded-lg bg-line/30 p-3 text-xs font-mono overflow-x-auto mb-6">{toQiskit(e.circuit)}</pre>

                <h3 className="font-serif text-lg font-semibold text-ink mb-2">Try this</h3>
                <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1 mb-6">{e.tryThis.map((t) => <li key={t}>{t}</li>)}</ul>

                {e.misconceptions && (
                  <div className="mb-6">
                    <h3 className="font-serif text-lg font-semibold text-ink mb-2">Common misunderstanding</h3>
                    {e.misconceptions.map((m) => (
                      <div key={m.myth} className="rounded-xl border border-line bg-surface p-4 mb-2">
                        <p className="text-sm text-ink"><span className="font-semibold">Myth:</span> {m.myth}</p>
                        <p className="text-sm text-ink-muted mt-1"><span className="font-semibold text-ink">Fact:</span> {m.fact}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mb-6 flex flex-wrap gap-2">
                  {usedGates.map((g) => <Link key={g.slug} href={`/circuit-builder/gates#${g.slug}`} className="rounded-full border border-line px-3 py-1 text-xs hover:border-quantum">{g.symbol} · {g.name}</Link>)}
                </div>

                <h3 className="font-serif text-lg font-semibold text-ink mb-2">Related reading</h3>
                <ul className="space-y-1 text-sm mb-6">
                  {e.links.map((l) => <li key={l.href}><Link href={l.href} className="text-quantum hover:underline">{l.label}</Link></li>)}
                </ul>

                <h3 className="font-serif text-lg font-semibold text-ink mb-3">Questions</h3>
                {e.faq.map((f) => (
                  <div key={f.q} className="mb-3">
                    <h4 className="text-sm font-semibold text-ink mb-1">{f.q}</h4>
                    <p className="text-sm text-ink-muted leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </section>
            );
          })}
        </div>
      ))}

      <ReferenceList refs={EXAMPLES_REFERENCES} />

      <p className="text-sm text-ink-muted">Every gate used above is explained in the <Link href="/circuit-builder/gates" className="text-quantum hover:underline">gate reference</Link>.</p>
    </div>
  );
}
