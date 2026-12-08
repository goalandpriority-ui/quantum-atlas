import Link from "next/link";
import { labGroups, allLabs, extraTools } from "@/lib/content/labsRegistry";

export const metadata = {
  title: `Interactive Quantum Computing Labs: ${allLabs.length} Free Browser Simulations | QuantumAtlas`,
  description:
    "Every interactive lab on QuantumAtlas, grouped by topic: qubits and entanglement, circuits, algorithms, optimisation, cryptography, noise, error correction and qubit hardware. Each lab runs in your browser and comes with in-depth guides.",
  alternates: { canonical: "/labs" },
};

export default function LabsPage() {
  return (
    <div className="max-w-content mx-auto px-6 py-14">
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Interactive · {allLabs.length} Labs</p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-6 max-w-3xl">Interactive Quantum Labs</h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-4">
        Hands-on simulations that run in your browser. Each lab is labelled as a simulation, uses the same numbers as the
        matching lessons, and says what it does not show.
      </p>

      <nav className="flex flex-wrap gap-2 mb-12">
        {labGroups.map((g) => (
          <a key={g.id} href={`#${g.id}`} className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink-muted hover:border-quantum hover:text-quantum">
            {g.title} ({g.labs.length})
          </a>
        ))}
      </nav>

      {labGroups.map((g) => (
        <section key={g.id} id={g.id} className="mb-12 scroll-mt-24">
          <h2 className="font-serif text-2xl font-semibold text-ink mb-2">{g.title}</h2>
          <p className="text-ink-muted max-w-2xl mb-4">{g.intro}</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {g.labs.map((l) => (
              <Link key={l.route} href={l.route} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
                <p className="text-sm font-semibold text-ink">{l.name}</p>
                <p className="text-xs text-ink-muted mt-1">{l.blurb}</p>
                {l.guides && <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft mt-2">With guides</p>}
              </Link>
            ))}
          </div>
        </section>
      ))}

      <section className="rounded-2xl bg-quantum-50 border border-quantum-100 p-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">More tools</p>
        <div className="flex flex-col gap-2 text-sm">
          {extraTools.map((t) => (
            <Link key={t.route} href={t.route} className="text-quantum hover:underline">→ {t.name}: <span className="text-ink-muted">{t.blurb}</span></Link>
          ))}
        </div>
      </section>
    </div>
  );
}
