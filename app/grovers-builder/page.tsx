import Link from "next/link";
import GroverLab from "@/components/GroverLab";
import { SuccessTable, ScaleTable } from "@/components/GroverTables";
import { guides, references, GROVER_REVIEWED } from "@/lib/content/groverGuides";
import { pSuccess, optimalK } from "@/lib/quantum/grover";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Grover’s Algorithm Simulator: Interactive Lab, Step-by-Step Guide and Qiskit Code | QuantumAtlas",
  description:
    "Explore Grover’s search algorithm with an exact simulator: mark items, step through oracle and diffusion, see the success curve and overshoot, compare with classical search, add noise, and export Qiskit code. With 8 in-depth guides.",
  alternates: { canonical: "/grovers-builder" },
};

const faq = [
  { q: "What does Grover’s algorithm do?", a: "It finds an item that passes a yes/no check among N unsorted candidates using about (π/4)·√N checks, where a classical search needs about N/2 on average." },
  { q: "Is Grover’s algorithm exponentially faster?", a: "No. The speedup is quadratic, and it has been proved to be the best possible for unstructured search." },
  { q: "Why does running more iterations make it worse?", a: "Each iteration rotates the state by a fixed angle. After the best count the state passes the target and swings back, so the success probability falls." },
  { q: "Does the lab simulate a real quantum computer?", a: "It is an exact, ideal calculation of the algorithm. Because the algorithm treats all marked items alike and all unmarked items alike, it can be computed exactly for up to 4,096 items. The noise slider is a simple teaching model." },
  { q: "What is the oracle?", a: "A circuit that flips the sign of the amplitude of every correct answer. In real use it is built from a checker. In this lab the marked items are chosen by you, so the oracle is built from them." },
  { q: "What happens if half the items are marked?", a: "The algorithm stops helping. With exactly half marked, a guess already succeeds half the time and each iteration lands the state back at the same probability." },
  { q: "Can I run the circuit in Qiskit?", a: "Yes. The Code tab produces Qiskit source for your settings. Qiskit prints qubit 0 on the right of a result string, so reverse strings to compare with this page." },
  { q: "Can Grover’s algorithm break encryption?", a: "It reduces the effective strength of symmetric keys roughly by a square root, which longer keys can offset. It is a different and smaller threat than Shor’s algorithm against public-key cryptography." },
  { q: "Will it speed up database searches?", a: "Not for ordinary databases, which have indexes and cannot be loaded into a quantum computer cheaply. See the real-world limits guide." },
  { q: "Who invented it?", a: "Lov Grover, then at Bell Labs, published it in 1996." },
];

const exercises = [
  { q: "N = 16 with one marked item. What is the best number of iterations, and how likely is success?", a: `k = ${optimalK(16, 1)}, success ${(pSuccess(16, 1, optimalK(16, 1)) * 100).toFixed(1)}%.` },
  { q: "N = 8 with one marked item. What happens if you run 3 iterations instead of 2?", a: `Success falls from ${(pSuccess(8, 1, 2) * 100).toFixed(1)}% to ${(pSuccess(8, 1, 3) * 100).toFixed(1)}%. Three is an overshoot.` },
  { q: "N = 4 with two marked items. How likely is success after one iteration?", a: `${(pSuccess(4, 2, 1) * 100).toFixed(1)}%, the same as a plain guess. Half the items are marked, so the algorithm cannot help.` },
  { q: "N = 64 with four marked items. Best count, and success?", a: `k = ${optimalK(64, 4)}, success ${(pSuccess(64, 4, optimalK(64, 4)) * 100).toFixed(1)}%.` },
  { q: "About a million items (2^20), one marked. How many iterations?", a: `${optimalK(1 << 20, 1)} iterations, success ${(pSuccess(1 << 20, 1, optimalK(1 << 20, 1)) * 100).toFixed(3)}%.` },
];

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Grover’s Algorithm Lab",
        url: `${SITE_URL}/grovers-builder`,
        applicationCategory: "EducationalApplication",
        operatingSystem: "Any (web browser)",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        publisher: { "@type": "Organization", name: SITE_NAME },
      },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Grover’s Algorithm Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Grover’s Algorithm Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Mark the answers, choose how many Grover iterations to run, and watch the amplitudes change after every oracle and diffusion step. See why the best count is about √N, what happens when you overshoot, how it compares with classical search, and how noise erodes it. Everything runs in your browser.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {GROVER_REVIEWED}. Written for learners; no maths beyond square roots and averages is needed to start.</p>

      <GroverLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">The idea in four lines</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Put n qubits into an equal superposition, so each of the N = 2ⁿ items has amplitude 1/√N.</li>
            <li>The oracle flips the sign of the correct items. No probability changes yet.</li>
            <li>Diffusion reflects every amplitude about the mean, which boosts the flipped ones.</li>
            <li>Repeat about (π/4)·√N times, then measure. Check the result with the classical checker.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">How to use the lab</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Try the presets first: the 4-item case is exact, the 8-item cases show the best count and an overshoot, and the half-marked case shows the trap.</li>
            <li>In the Amplitudes tab, move the stage slider and watch the dashed mean line. The oracle drops a bar below zero; diffusion lifts it far above the mean.</li>
            <li>In the Success curve tab, drag the iteration slider past the best count and see the dot move down the wave.</li>
            <li>In Shots and noise, raise the error per iteration to see long runs fail.</li>
            <li>In Code, copy the Qiskit code, or open the 2- and 3-qubit versions gate by gate in the Circuit Builder.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">What the numbers look like</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-2">These tables come from the same code as the lab. Notice that with 8 items the third iteration is worse than the second.</p>
        <div className="grid md:grid-cols-2 gap-6">
          <SuccessTable n={3} M={1} maxK={5} />
          <ScaleTable />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/grovers-builder/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
              <p className="text-sm font-semibold text-ink">{g.title}</p>
              <p className="text-xs text-ink-soft mt-1">{g.minutes} min read</p>
              <p className="text-xs text-ink-muted mt-2">{g.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Predict, then check</h2>
        <p className="text-sm text-ink-muted mb-3">Work these out first, then reveal the answer and verify it in the lab.</p>
        <div className="space-y-2">
          {exercises.map((x) => (
            <details key={x.q} className="rounded-xl border border-line bg-surface p-4">
              <summary className="cursor-pointer text-sm text-ink">{x.q}</summary>
              <p className="text-sm text-ink-muted mt-2 font-mono">{x.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It computes Grover’s algorithm exactly, assuming perfect gates, with an oracle that marks the items you chose.</li>
            <li>The oracle “knows” the answers. That is for teaching. A real oracle is a checker circuit, and its cost is what decides whether the speedup matters.</li>
            <li>The noise slider is a simple model, not a model of any real machine.</li>
            <li>Counts of queries do not include the cost of the oracle, the cost of error correction, or the speed of the hardware.</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">Related on QuantumAtlas</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/algorithms/grovers-algorithm" className="text-quantum hover:underline">Algorithm page: Grover’s algorithm</Link></li>
            <li><Link href="/learn/grovers-algorithm" className="text-quantum hover:underline">Lesson: Grover’s algorithm</Link></li>
            <li><Link href="/circuit-builder/examples/grover-two-qubits" className="text-quantum hover:underline">Two-qubit Grover in the Circuit Builder</Link></li>
            <li><Link href="/calculators/grover-search-calculator" className="text-quantum hover:underline">Grover search calculator</Link></li>
            <li><Link href="/people/lov-grover" className="text-quantum hover:underline">Lov Grover</Link></li>
            <li><Link href="/learn/interference-visual" className="text-quantum hover:underline">Interference, visually</Link></li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">
          {faq.map((f) => (
            <div key={f.q}>
              <h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3>
              <p className="text-sm text-ink-muted leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Sources and further reading</h2>
        <ul className="space-y-2 text-sm text-ink-muted">
          {references.map((r) => (
            <li key={r.label}>{r.href ? <Link href={r.href} className="text-quantum hover:underline">{r.label}</Link> : r.label}. {r.note}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
