import Link from "next/link";
import type { Metadata } from "next";
import { gates, GATES_REVIEWED } from "@/lib/content/gates";
import { examples } from "@/lib/content/circuitLibrary";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { gatesIntro, GATES_REFERENCES } from "@/lib/content/gatesGuide";
import { GuideSections, ReferenceList } from "@/components/guide/GuideBlocks";

// One reference page for every gate in the Circuit Builder. Each gate used to have its
// own short page under /circuit-builder/gates/<slug>; those URLs now redirect here
// (next.config.mjs) and each gate keeps an anchor (#h, #cx, ...).

export const metadata: Metadata = {
  title: "Quantum Gate Reference: H, X, CNOT, T, Toffoli and More",
  description:
    "A plain-English reference for every gate in the Circuit Builder and measurement: matrices, what each does to |0⟩ and |1⟩, identities, uses, Qiskit and OpenQASM code, and worked examples.",
  alternates: { canonical: "/circuit-builder/gates" },
};

// Dictionary entries that cover each gate in more depth.
const dictionaryFor: Record<string, { label: string; href: string }> = {
  h: { label: "Hadamard gate", href: "/dictionary/hadamard-gate" },
  x: { label: "Pauli gates", href: "/dictionary/pauli-gates" },
  y: { label: "Pauli gates", href: "/dictionary/pauli-gates" },
  z: { label: "Pauli gates", href: "/dictionary/pauli-gates" },
  s: { label: "S gate", href: "/dictionary/s-gate" },
  sdg: { label: "S gate", href: "/dictionary/s-gate" },
  t: { label: "T gate", href: "/dictionary/t-gate" },
  tdg: { label: "T gate", href: "/dictionary/t-gate" },
  rx: { label: "Rotation gates", href: "/dictionary/rotation-gate" },
  ry: { label: "Rotation gates", href: "/dictionary/rotation-gate" },
  rz: { label: "Rotation gates", href: "/dictionary/rotation-gate" },
  cx: { label: "CNOT gate", href: "/dictionary/cnot-gate" },
  cz: { label: "Controlled-Z gate", href: "/dictionary/controlled-z-gate" },
  cp: { label: "Controlled-unitary gates", href: "/dictionary/controlled-unitary" },
  swap: { label: "SWAP gate", href: "/dictionary/swap-gate" },
  ccx: { label: "Toffoli gate", href: "/dictionary/toffoli-gate" },
  m: { label: "Measurement and collapse", href: "/dictionary/measurement-collapse" },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: "Quantum gate reference",
        mainEntityOfPage: `${SITE_URL}/circuit-builder/gates`,
        author: { "@type": "Organization", name: SITE_NAME },
        publisher: { "@type": "Organization", name: SITE_NAME },
      },
      {
        "@type": "FAQPage",
        mainEntity: gates.flatMap((g) => g.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))),
      },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/circuit-builder" className="hover:underline">Circuit Builder</Link> / Gates</nav>
      <h1 className="font-serif text-3xl font-semibold text-ink mb-3">Quantum gate reference</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Every gate in the Circuit Builder explained in one place: what it does, its matrix, useful identities, where it is used and the code to write it. Qubit order follows the builder: q0 is the leftmost bit.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {GATES_REVIEWED}.</p>

      <section className="mb-12 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-serif text-lg font-semibold text-ink mb-3">Jump to a gate</h2>
        <div className="flex flex-wrap gap-2">
          {gates.map((g) => (
            <a key={g.slug} href={`#${g.slug}`} className="rounded-full border border-line px-3 py-1 text-xs hover:border-quantum">
              <span className="font-mono text-quantum mr-1">{g.symbol}</span>{g.name}
            </a>
          ))}
        </div>
      </section>

      <section className="mb-12 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-serif text-lg font-semibold text-ink mb-3">Guide</h2>
        <ul className="grid sm:grid-cols-2 gap-1 text-sm">
          {gatesIntro.map((g) => <li key={g.id}><a href={`#${g.id}`} className="text-quantum hover:underline">{g.heading}</a></li>)}
          <li><a href="#references" className="text-quantum hover:underline">References</a></li>
        </ul>
      </section>

      <GuideSections sections={gatesIntro} />

      {gates.map((g) => {
        const related = g.related.map((s) => gates.find((x) => x.slug === s)).filter((x): x is (typeof gates)[number] => !!x);
        const usedIn = examples.filter((e) => e.circuit.cols.some((c) => c.some((o) => o.id === g.id)));
        const dict = dictionaryFor[g.slug];
        return (
          <section key={g.slug} id={g.slug} className="mb-14 scroll-mt-24 border-t border-line pt-8">
            <h2 className="font-serif text-2xl font-semibold text-ink mb-2">
              <span className="font-mono text-quantum mr-2">{g.symbol}</span>{g.name}
            </h2>
            <p className="text-ink-muted mb-1 leading-relaxed">{g.oneLine}</p>
            <p className="text-xs text-ink-soft mb-6">{g.kind} · {g.qubits} qubit{g.qubits === 1 ? "" : "s"}</p>

            <div className="grid md:grid-cols-2 gap-5 mb-6">
              <div className="rounded-2xl border border-line bg-surface p-5">
                <h3 className="font-serif text-lg font-semibold text-ink mb-2">Matrix</h3>
                <pre className="font-mono text-sm text-ink overflow-x-auto">{g.matrix.join("\n")}</pre>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-5">
                <h3 className="font-serif text-lg font-semibold text-ink mb-2">What it does</h3>
                <table className="w-full text-sm">
                  <tbody>
                    {g.effects.map((e) => (
                      <tr key={e.input} className="border-t border-line first:border-0">
                        <td className="py-1.5 pr-3 font-mono text-ink">{e.input}</td>
                        <td className="py-1.5 pr-3 text-ink-soft">→</td>
                        <td className="py-1.5 font-mono text-ink-muted">{e.output}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <h3 className="font-serif text-lg font-semibold text-ink mb-2">In plain words</h3>
            {g.explain.map((p, i) => <p key={i} className="text-sm text-ink-muted leading-relaxed mb-3">{p}</p>)}

            <div className="grid md:grid-cols-2 gap-5 my-6">
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink mb-2">Identities</h3>
                <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">{g.identities.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink mb-2">Where it is used</h3>
                <ul className="list-disc pl-5 text-sm text-ink-muted space-y-1">{g.uses.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>

            <h3 className="font-serif text-lg font-semibold text-ink mb-2">Code</h3>
            <pre className="rounded-lg bg-line/30 p-3 text-xs font-mono overflow-x-auto">{`# Qiskit\n${g.qiskit}\n\n// OpenQASM 2.0\n${g.qasm}`}</pre>
            <p className="text-xs text-ink-soft mt-2 mb-6">Qiskit prints qubit 0 on the right of a bitstring. The builder prints it on the left.</p>

            {usedIn.length > 0 && (
              <div className="mb-6">
                <h3 className="font-serif text-lg font-semibold text-ink mb-2">See it in an example</h3>
                <ul className="space-y-1 text-sm">
                  {usedIn.map((e) => <li key={e.slug}><Link href={`/circuit-builder/examples#${e.slug}`} className="text-quantum hover:underline">{e.title}</Link></li>)}
                </ul>
              </div>
            )}

            {(related.length > 0 || dict) && (
              <div className="mb-6 flex flex-wrap gap-2">
                {related.map((r) => <a key={r.slug} href={`#${r.slug}`} className="rounded-full border border-line px-3 py-1 text-xs hover:border-quantum">{r.symbol} · {r.name}</a>)}
                {dict && <Link href={dict.href} className="rounded-full border border-quantum px-3 py-1 text-xs text-quantum">Dictionary: {dict.label}</Link>}
              </div>
            )}

            <h3 className="font-serif text-lg font-semibold text-ink mb-3">Questions</h3>
            {g.faq.map((f) => (
              <div key={f.q} className="mb-3">
                <h4 className="text-sm font-semibold text-ink mb-1">{f.q}</h4>
                <p className="text-sm text-ink-muted leading-relaxed">{f.a}</p>
              </div>
            ))}
          </section>
        );
      })}

      <ReferenceList refs={GATES_REFERENCES} />

      <p className="text-sm text-ink-muted">Ready to try them? <Link href="/circuit-builder" className="text-quantum hover:underline">Open the Circuit Builder</Link> or work through the <Link href="/circuit-builder/examples" className="text-quantum hover:underline">circuit examples</Link>.</p>
    </div>
  );
}
