import Link from "next/link";
import { pairs, FRAMEWORKS_REVIEWED } from "@/lib/content/frameworks";

export const metadata = {
  title: "Quantum Framework Comparisons: Qiskit, Cirq, PennyLane, Braket and More | QuantumAtlas",
  description: "Head-to-head comparisons of quantum programming frameworks: Qiskit vs Cirq, Qiskit vs PennyLane, Braket, pytket, Q# and CUDA-Q, with side-by-side Bell state code and clear advice on when to pick which.",
  alternates: { canonical: "/frameworks/compare" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <nav className="text-xs text-ink-soft mb-4"><Link href="/frameworks" className="hover:underline">Frameworks Compared</Link> / Head-to-head</nav>
      <h1 className="font-serif text-3xl font-semibold text-ink mb-2">Head-to-head framework comparisons</h1>
      <p className="text-ink-muted mb-1 leading-relaxed">Each page puts two frameworks side by side: who each is for, the same Bell state in both, and whether you can use them together.</p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {FRAMEWORKS_REVIEWED}</p>
      <div className="space-y-3">
        {pairs.map((p) => (
          <Link key={p.slug} href={`/frameworks/compare/${p.slug}`} className="block rounded-xl border border-line bg-surface p-4 hover:border-quantum">
            <p className="text-sm font-semibold text-ink">{p.title}</p>
            <p className="text-xs text-ink-muted mt-1">{p.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
