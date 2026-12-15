import Link from "next/link";
import TrotterLab from "@/components/TrotterLab";
import { ModelTable, OrderTable, ErrorTable, BoundTable, CostTable } from "@/components/TrotterTables";
import { guides, references, TROTTER_REVIEWED } from "@/lib/content/trotterGuides";
import { buildModel, opError, stepsForError, gateCountTFIM } from "@/lib/quantum/trotter";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { InlineLabGuides, LabGuideContents } from "@/components/labs/InlineLabGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";

export const metadata = {
  title: "Hamiltonian Simulation Lab: Trotter formulas, error and gate cost",
  description:
    "Simulate small Ising and Heisenberg chains exactly, then compare first, second and fourth-order Trotter formulas: measured error, error scaling, commutator bound and CNOT cost. The full guide, Python and Qiskit checks with their output, and the opened sources are on this page.",
  alternates: { canonical: "/hamiltonian-simulation-lab" },
};

const faq = [
  { q: "What is Hamiltonian simulation?", a: "Building a quantum circuit that makes a system evolve under a given Hamiltonian, that is, that applies exp(−iHt). Lloyd's 1996 paper describes it as the task Feynman proposed quantum computers for in 1982, and shows that it can be done efficiently for local systems." },
  { q: "What is a Trotter formula?", a: "A way to approximate exp(−i(A+B)t) by slicing the time into r steps and applying exp(−iAt/r) and exp(−iBt/r) one after the other in each step. The error shrinks as r grows." },
  { q: "Why is there an error at all?", a: "Because A and B do not commute. If they did, the product would equal the exponential of the sum exactly." },
  { q: "How does the error scale with the number of steps?", a: "For a formula of order p it shrinks like 1/r^p. The lab measures slopes of about −1, −2 and −4 on a log-log plot for first, second and fourth order." },
  { q: "Is the commutator bound the actual error?", a: "It is an upper bound for first order, t²/(2r)·‖[A,B]‖. It is almost exact for very short evolutions and can be about 20 times too large at long times." },
  { q: "When is a higher-order formula worth it?", a: "When the target error is tight. For a 3-qubit Ising chain the fourth-order formula needs about 11 times fewer CNOT gates than second order at a target of 1e-6, but costs more at a target of 0.1." },
  { q: "Why do two-site Heisenberg chains have no error?", a: "The XX, YY and ZZ groups commute on a single bond, so the product formula is exact." },
  { q: "Is the simulation exact?", a: "Yes. The lab uses full matrices for 2 to 4 qubits and computes the exact evolution to compare against. The only limit is double-precision rounding near 1e-14." },
  { q: "Does Qiskit give the same errors?", a: "Yes. Qiskit's LieTrotter and SuzukiTrotter synthesis, given the same two groups, gives the same error as the lab on every case tested, and the unitaries agree to about 1e-13. Qiskit does not merge the half layers of neighbouring second-order steps, so its CNOT counts are higher than the lab's. The check guide below shows the scripts and their output." },
  { q: "Does the lab include hardware noise?", a: "No. It counts gates but does not model errors. See the Noise Lab for how errors accumulate." },
  { q: "What are the alternatives to Trotter?", a: "Methods such as qDRIFT, qubitization and quantum signal processing. Some have better dependence on accuracy, at the price of more complicated circuits." },
];

export default function Page() {
  const m = buildModel("tfim", 3);
  const e1 = opError(m, 1, 8, 1), e2 = opError(m, 1, 8, 2), e4 = opError(m, 1, 8, 4);
  const h2 = opError(buildModel("heisenberg", 2), 1.7, 1, 1);
  const r2 = stepsForError(m, 1, 1e-3, 2, 4096), r4 = stepsForError(m, 1, 1e-3, 4, 4096);
  const exercises = [
    { q: "3-qubit Ising chain, t = 1, r = 8. What are the three errors?", a: `First order ${e1.toExponential(2)}, second order ${e2.toExponential(2)}, fourth order ${e4.toExponential(2)}.` },
    { q: "If you double r from 8 to 16 with the second-order formula, by what factor should the error fall?", a: "By about 4, since second order has slope −2. The lab’s table shows 1.34e-2 at r = 8 and 3.33e-3 at r = 16." },
    { q: "Why can the fourth-order curve flatten at large r?", a: "It reaches the double-precision floor near 1e-14. This is the limit of the calculator, not of the formula." },
    { q: "Heisenberg chain with 2 qubits, one step. What is the first-order error?", a: `${h2.toExponential(1)}, at the rounding floor. The three groups commute on one bond, so the product formula is exact.` },
    { q: "How many CNOT gates for second order at a target error of 1e-3 (3 qubits, t = 1)?", a: `${r2} steps and ${r2 ? gateCountTFIM(3, r2, 2).cnot : "n/a"} CNOT gates. Fourth order needs ${r4} steps and ${r4 ? gateCountTFIM(3, r4, 4).cnot : "n/a"} CNOT gates.` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Hamiltonian Simulation Lab",
        url: `${SITE_URL}/hamiltonian-simulation-lab`,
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
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Hamiltonian Simulation Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Hamiltonian Simulation Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Make a spin chain evolve on a quantum circuit, and measure how wrong the circuit is. The lab computes the exact evolution of small Ising and Heisenberg chains, then compares first, second and fourth-order Trotter formulas: the error against steps, the slopes on a log-log plot, the commutator bound and the CNOT cost of reaching a target accuracy. Everything is exact and runs in your browser.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {TROTTER_REVIEWED}. New to this? Open the Scaling of the error tab and compare the three lines.</p>

      <TrotterLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Error against steps tab: leave the 3-qubit Ising chain, set r = 1 and read the three errors. Then raise r to 16.</li>
            <li>Compare the first-order error with the commutator bound below the table. The bound holds, and is tighter for small t.</li>
            <li>Choose the Heisenberg chain with 2 qubits and see the error vanish. Move to 3 qubits and watch it appear.</li>
            <li>Scaling of the error tab: read the three fitted slopes, close to −1, −2 and −4.</li>
            <li>Gate cost tab: set the target to 1e-6 and compare the CNOT counts. Then set it to 1e-2 and see the gap close.</li>
            <li>Dynamics over time tab: use first order with r = 1 and watch the curve drift. Switch to second order.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It uses full matrices on 2 to 4 qubits, so the true evolution is known and the errors are exact. Large systems cannot be checked this way.</li>
            <li>Errors are measured in the operator norm (worst case over all states) and as fidelity for the starting state you choose.</li>
            <li>Gate counts are this page’s own accounting for the transverse-field Ising chain, with merged layers. They are not compiled circuits and ignore hardware connectivity.</li>
            <li>There is no noise. Real gates add error, which shifts the best number of steps.</li>
            <li>The numbers were checked outside the browser with Python, SciPy and Qiskit 2.6.3 on 15 December 2026. The scripts and their output are in the guide below.</li>
          </ul>
        </div>
      </section>

      <section id="guide" className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The Hamiltonian simulation guide</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-6 leading-relaxed">Ten parts, from what Hamiltonian simulation is to the methods that go beyond Trotter. The tables are computed by the same code as the lab. The last two parts give the Python and Qiskit checks behind every number, with their output, and a summary of each source.</p>
        <LabGuideContents guides={guides} />
        <InlineLabGuides guides={guides} labPath="/hamiltonian-simulation-lab" tables={{ model: <ModelTable />, order: <OrderTable />, error: <ErrorTable />, bound: <BoundTable />, cost: <CostTable /> }} />
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Predict, then check</h2>
        <div className="space-y-2">
          {exercises.map((e) => (
            <details key={e.q} className="rounded-xl border border-line bg-surface p-4">
              <summary className="cursor-pointer text-sm text-ink">{e.q}</summary>
              <p className="text-sm text-ink-muted mt-2 font-mono">{e.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Related on QuantumAtlas</h2>
        <ul className="grid sm:grid-cols-2 gap-2 text-sm">
          <li><Link href="/algorithms/trotter-suzuki-decomposition" className="text-quantum hover:underline">Algorithm page: Trotter–Suzuki decomposition</Link></li>
          <li><Link href="/calculators/trotter-error-step-calculator" className="text-quantum hover:underline">Calculator: Trotter error and step count</Link></li>
          <li><Link href="/dictionary/hamiltonian" className="text-quantum hover:underline">Dictionary: Hamiltonian</Link></li>
          <li><Link href="/learn/quantum-simulation-deep-dive" className="text-quantum hover:underline">Learn: Quantum simulation deep dive</Link></li>
          <li><Link href="/research/feynman-simulating-physics-1982" className="text-quantum hover:underline">Research: Feynman, simulating physics with computers</Link></li>
          <li><Link href="/research/lloyd-universal-quantum-simulators-1996" className="text-quantum hover:underline">Research: Lloyd, universal quantum simulators</Link></li>
          <li><Link href="/vqe-qaoa-playground" className="text-quantum hover:underline">VQE and QAOA Playground</Link></li>
          <li><Link href="/quantum-noise-lab" className="text-quantum hover:underline">Noise and Decoherence Lab</Link></li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">
          {faq.map((f) => (
            <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Sources and further reading</h2>
        <ReferenceList refs={references} />
      </section>
    </div>
  );
      }
