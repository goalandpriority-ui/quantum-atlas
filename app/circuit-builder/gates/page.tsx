import Link from "next/link";
import { gates, GATES_REVIEWED } from "@/lib/content/gates";

export const metadata = {
  title: "Quantum Gate Reference: H, X, CNOT, T, Toffoli and More | QuantumAtlas",
  description: "A plain-English reference for 17 quantum gates and measurement: matrices, what each does to |0⟩ and |1⟩, identities, uses, and Qiskit and OpenQASM code.",
  alternates: { canonical: "/circuit-builder/gates" },
};

export default function Page() {
  const groups = Array.from(new Set(gates.map((g) => g.kind)));
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav className="text-xs text-ink-soft mb-4"><Link href="/circuit-builder" className="hover:underline">Circuit Builder</Link> / Gates</nav>
      <h1 className="font-serif text-3xl font-semibold text-ink mb-3">Quantum gate reference</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Every gate in the Circuit Builder explained in one place: what it does, its matrix, useful identities, where it is used and the code to write it. Qubit order follows the builder: q0 is the leftmost bit.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {GATES_REVIEWED}.</p>
      {groups.map((k) => (
        <section key={k} className="mb-8">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">{k}</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {gates.filter((g) => g.kind === k).map((g) => (
              <Link key={g.slug} href={`/circuit-builder/gates/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
                <p className="text-sm font-semibold text-ink"><span className="font-mono text-quantum mr-2">{g.symbol}</span>{g.name}</p>
                <p className="text-xs text-ink-muted mt-1">{g.oneLine}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
      <p className="text-sm text-ink-muted">Ready to try them? <Link href="/circuit-builder" className="text-quantum hover:underline">Open the Circuit Builder</Link>.</p>
    </div>
  );
}
