import Link from "next/link";
import { examples, CIRCUITS_REVIEWED } from "@/lib/content/circuitLibrary";

export const metadata = {
  title: "Quantum Circuit Examples: Bell State, Teleportation, Grover, QFT and More | QuantumAtlas",
  description: "13 worked quantum circuits with step-by-step explanations, expected results and exercises. Open each one in the free Circuit Builder and change it yourself.",
  alternates: { canonical: "/circuit-builder/examples" },
};

export default function Page() {
  const levels = ["Beginner", "Intermediate", "Advanced"] as const;
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <nav className="text-xs text-ink-soft mb-4"><Link href="/circuit-builder" className="hover:underline">Circuit Builder</Link> / Examples</nav>
      <h1 className="font-serif text-3xl font-semibold text-ink mb-3">Quantum circuit examples</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Each example is a real circuit you can open in the builder, step through and edit. The expected results on these pages were checked by running the same simulator that powers the builder.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {CIRCUITS_REVIEWED}.</p>
      {levels.map((lv) => (
        <section key={lv} className="mb-8">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">{lv}</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {examples.filter((e) => e.level === lv).map((e) => (
              <Link key={e.slug} href={`/circuit-builder/examples/${e.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
                <p className="text-sm font-semibold text-ink">{e.title}</p>
                <p className="text-xs text-ink-soft mt-1">{e.qubits} qubit{e.qubits === 1 ? "" : "s"}</p>
                <p className="text-xs text-ink-muted mt-2">{e.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
