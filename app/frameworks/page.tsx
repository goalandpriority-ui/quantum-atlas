import Link from "next/link";
import FrameworkPicker from "@/components/FrameworkPicker";
import { frameworks, pairs, CRITERIA, rosettaRows, FRAMEWORKS_REVIEWED } from "@/lib/content/frameworks";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Quantum Computing Frameworks Compared: Qiskit, Cirq, PennyLane, Q#, Braket, pytket, CUDA-Q | QuantumAtlas",
  description:
    "An honest comparison of seven quantum programming frameworks: what each is for, side-by-side Bell state code, a ratings table, a picker that matches your goal, full guides to each framework and head-to-head comparisons.",
  alternates: { canonical: "/frameworks" },
};

const diffColor: Record<string, string> = { "Beginner-friendly": "text-quantum", Moderate: "text-ink", Steep: "text-collapse" };

const faq = [
  { q: "Which quantum framework should a beginner learn first?", a: "Qiskit is the usual recommendation because it has the largest set of tutorials, courses and answers, and a free route to real hardware. The Circuit Builder on this site needs no install at all." },
  { q: "Do I need to learn more than one framework?", a: "Not at first. The ideas (qubits, gates, measurement, circuits) are the same everywhere, and circuits can be converted between frameworks with OpenQASM." },
  { q: "Which framework is best for quantum machine learning?", a: "PennyLane is built around differentiable circuits and integrates with PyTorch, TensorFlow and JAX." },
  { q: "Which framework runs on the most hardware?", a: "Amazon Braket and pytket are designed around many providers. Check each provider’s current device list, because it changes." },
  { q: "Is Q# still worth learning?", a: "If you want to design fault-tolerant algorithms and estimate their resources, yes. For general learning in Python, Qiskit has more material." },
  { q: "Why do old tutorials not work?", a: "Frameworks change quickly. For example, Qiskit 2.0 removed several long-deprecated features. Always check the version a tutorial was written for." },
  { q: "Are the ratings on this page objective?", a: "No. They are editorial 0–3 judgements, shown openly, and the picker multiplies them by weights you can inspect. They are not benchmarks." },
  { q: "Has the code on these pages been run?", a: "The code was written from documentation and is not executed in this site’s build environment. Install the current version and check it, and report anything that has changed." },
];

export default function FrameworksPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Quantum Computing Frameworks Compared",
        url: `${SITE_URL}/frameworks`,
        publisher: { "@type": "Organization", name: SITE_NAME },
        hasPart: frameworks.map((f) => ({ "@type": "Article", headline: `${f.name}: guide and comparison`, url: `${SITE_URL}/frameworks/${f.slug}` })),
      },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Developer Guide</p>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Frameworks Compared</h1>
      <p className="text-ink-muted max-w-2xl mb-2 leading-relaxed">
        Qiskit, Cirq, PennyLane, Q#, Amazon Braket, pytket and CUDA-Q: what each one is for, the same Bell state written in all seven, a picker that matches your goal, a full guide to each framework, and head-to-head comparisons.
      </p>
      <p className="text-xs text-ink-soft mb-10">Reviewed {FRAMEWORKS_REVIEWED}. Frameworks change fast, so check the linked documentation for current versions, devices and prices.</p>

      <section className="mb-14">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Which one fits you?</h2>
        <FrameworkPicker />
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">The seven frameworks</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {frameworks.map((f) => (
            <Link key={f.slug} href={`/frameworks/${f.slug}`} className="rounded-xl border border-line bg-surface p-5 hover:border-quantum">
              <div className="flex items-start justify-between gap-3 mb-1">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-ink">{f.name}</h3>
                  <p className="text-xs text-ink-soft">by {f.maker} · {f.language}</p>
                </div>
                <span className={`font-mono text-[10px] uppercase tracking-wide shrink-0 ${diffColor[f.difficulty]}`}>{f.difficulty}</span>
              </div>
              <p className="text-sm text-ink-muted leading-relaxed">{f.tagline}</p>
              <p className="text-xs text-quantum mt-3">Full guide →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">At a glance</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ minWidth: 760 }}>
            <thead><tr>{["Framework", "Maker", "Language", "Difficulty", "Best known for"].map((h) => <th key={h} className="py-1 pr-3 text-left text-xs text-ink-soft font-normal">{h}</th>)}</tr></thead>
            <tbody>{frameworks.map((f) => (
              <tr key={f.slug} className="border-t border-line align-top">
                <td className="py-2 pr-3"><Link href={`/frameworks/${f.slug}`} className="text-quantum hover:underline">{f.short}</Link></td>
                <td className="py-2 pr-3 text-xs text-ink-muted">{f.maker}</td>
                <td className="py-2 pr-3 text-xs text-ink-muted">{f.language}</td>
                <td className="py-2 pr-3 text-xs text-ink-muted">{f.difficulty}</td>
                <td className="py-2 pr-3 text-xs text-ink-muted">{f.bestFor[0]}</td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Ratings used by the picker</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Editorial ratings from 0 (not a focus) to 3 (a main strength). They express this site’s judgement from the documentation and community, and they are not benchmark results.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ minWidth: 760 }}>
            <thead><tr><th className="py-1 pr-3 text-left text-xs text-ink-soft font-normal">Criterion</th>{frameworks.map((f) => <th key={f.slug} className="py-1 pr-3 text-left text-xs text-ink-soft font-normal">{f.short}</th>)}</tr></thead>
            <tbody>{CRITERIA.map((c) => (
              <tr key={c.id} className="border-t border-line">
                <td className="py-1.5 pr-3 text-xs text-ink" title={c.note}>{c.label}</td>
                {frameworks.map((f) => <td key={f.slug} className="py-1.5 pr-3 font-mono text-xs text-ink-muted">{f.scores[c.id]}</td>)}
              </tr>
            ))}</tbody>
          </table>
        </div>
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">One task, seven spellings</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">The basic steps of the Bell state circuit in each framework. Written from the documentation, not executed here.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" style={{ minWidth: 900 }}>
            <thead><tr><th className="py-1 pr-3 text-left text-xs text-ink-soft font-normal">Step</th>{frameworks.map((f) => <th key={f.slug} className="py-1 pr-3 text-left text-xs text-ink-soft font-normal">{f.short}</th>)}</tr></thead>
            <tbody>{rosettaRows.map((r) => (
              <tr key={r.key} className="border-t border-line align-top">
                <td className="py-1.5 pr-3 text-xs text-ink">{r.label}</td>
                {frameworks.map((f) => <td key={f.slug} className="py-1.5 pr-3 font-mono text-[11px] text-ink-muted">{f.cheat[r.key]}</td>)}
              </tr>
            ))}</tbody>
          </table>
        </div>
        <p className="text-xs text-ink-soft mt-2">Qiskit prints qubit 0 as the rightmost bit while most others print it on the left. See the <Link href="/quantum-circuit-converter" className="text-quantum hover:underline">Circuit Converter</Link> bit-order tab, which also generates this circuit in several frameworks.</p>
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Head-to-head comparisons</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {pairs.map((p) => (
            <Link key={p.slug} href={`/frameworks/compare/${p.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
              <p className="text-sm font-semibold text-ink">{p.title}</p>
              <p className="text-xs text-ink-muted mt-1">{p.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">How to choose, in short</h2>
        <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
          <li>First time, or you want the most tutorials and IBM hardware: <Link href="/frameworks/qiskit" className="text-quantum hover:underline">Qiskit</Link>.</li>
          <li>Machine learning and variational circuits: <Link href="/frameworks/pennylane" className="text-quantum hover:underline">PennyLane</Link>.</li>
          <li>Explicit qubit layout, noise and Google’s tools: <Link href="/frameworks/cirq" className="text-quantum hover:underline">Cirq</Link>.</li>
          <li>Several hardware vendors through AWS: <Link href="/frameworks/amazon-braket" className="text-quantum hover:underline">Amazon Braket</Link>.</li>
          <li>Fault-tolerant algorithm design and resource estimates: <Link href="/frameworks/q-sharp" className="text-quantum hover:underline">Q#</Link>.</li>
          <li>Circuit optimisation and moving circuits between tools: <Link href="/frameworks/pytket" className="text-quantum hover:underline">pytket</Link>.</li>
          <li>Fast GPU simulation and hybrid workflows: <Link href="/frameworks/cuda-q" className="text-quantum hover:underline">CUDA-Q</Link>.</li>
        </ul>
      </section>

      <section className="mb-14">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">
          {faq.map((f) => <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>)}
        </div>
      </section>

      <div className="rounded-2xl bg-quantum-50 border border-quantum-100 p-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Start coding</p>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/circuit-builder" className="text-quantum hover:underline">→ Circuit Builder (no install needed)</Link>
          <Link href="/quantum-circuit-converter" className="text-quantum hover:underline">→ Circuit Converter: Qiskit, Cirq, PennyLane and OpenQASM</Link>
          <Link href="/learn/your-first-qiskit-circuit" className="text-quantum hover:underline">→ Your First Qiskit Circuit (tutorial)</Link>
          <Link href="/learn/choosing-your-first-quantum-framework" className="text-quantum hover:underline">→ Choosing Your First Framework (article)</Link>
          <Link href="/vqe-qaoa-playground" className="text-quantum hover:underline">→ VQE and QAOA Playground</Link>
          <Link href="/interview-questions" className="text-quantum hover:underline">→ Interview Questions, framework questions included</Link>
        </div>
      </div>
    </div>
  );
}
