import Link from "next/link";
import HHLLab from "@/components/HHLLab";
import { ClockTable, KappaTable, FourTable, ScalingTable } from "@/components/HHLTables";
import { guides, references, HHL_REVIEWED } from "@/lib/content/hhlGuides";
import { system2, system4, runHHL, exactSolution, ampRounds, kappa } from "@/lib/quantum/hhl";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { InlineLabGuides, LabGuideContents } from "@/components/labs/InlineLabGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";

export const metadata = {
  title: "HHL Linear Systems Lab: phase estimation, condition number and success probability",
  description:
    "Simulate the HHL quantum algorithm for linear systems on 2 by 2 and 4 by 4 matrices: exact phase estimation, the controlled rotation, fidelity with the classical solution, success probability, condition number and a cost sketch against classical solvers. The full guide, Python checks and sources are on this page.",
  alternates: { canonical: "/hhl-linear-systems-lab" },
};

const faq = [
  { q: "What does the HHL algorithm do?", a: "Given a Hermitian matrix A and a quantum state |b⟩, it prepares a state proportional to A⁻¹|b⟩, the solution of A x = b. It returns a quantum state, not the list of entries of x." },
  { q: "Does HHL give an exponential speedup for linear systems?", a: "Under assumptions: a sparse, well-conditioned matrix, efficient preparation of |b⟩, and an answer that is a property of x and not the whole vector. The original paper gives a running time of Õ(log(N) s² κ²/ε) for preparing the solution state, so the cost grows with log N, but loading and readout are separate costs." },
  { q: "What is the condition number and why does it matter?", a: "The ratio of the largest to the smallest eigenvalue. The rotation constant must be at most the smallest eigenvalue, so a large condition number lowers the success probability and raises the cost." },
  { q: "What is the clock register?", a: "A register of m qubits used by phase estimation to store an estimate of each eigenvalue on a grid of 2^m points. Eigenvalues between grid points are smeared, which creates error." },
  { q: "What is the success probability?", a: "The chance that the final measurement finds the ancilla in |1⟩ and the clock back at |0⟩. Only those runs hold the solution state." },
  { q: "How does amplitude amplification help?", a: "It boosts a low success probability P with about (π/4)/√P rounds of the circuit, at the cost of extra depth." },
  { q: "Can I read all entries of the solution?", a: "Not cheaply. Each entry has to be estimated from repeated runs, so reading all N takes at least of the order of N runs." },
  { q: "Has HHL been run on real hardware?", a: "Only on very small systems. In 2013 groups ran 2 by 2 systems on four photonic qubits and on a nuclear magnetic resonance processor, as proofs of concept. The guide below gives the reported fidelities." },
  { q: "Is this lab a circuit simulation?", a: "No. It simulates the algorithm exactly in the eigenbasis of A with the exact phase-estimation amplitudes. It does not count gates or simulate noise. A gate-by-gate Qiskit circuit in the Python checks gives the same output state." },
  { q: "Were the numbers checked?", a: "Yes. Five Python checks in the guide below recompute the phase-estimation probabilities, build the circuit in Qiskit, and recompute the condition-number sweep, the classical solver counts, the cost sketch and the readout statistics." },
  { q: "What is the cost sketch?", a: "A table of scaling expressions with constants dropped, comparing dense elimination, conjugate gradient as bounded in Shewchuk’s notes, and the running time from the original HHL paper. They show which parameters matter, and they are not runtimes." },
  { q: "Where does the original paper sit on this site?", a: "See the research page for Harrow, Hassidim and Lloyd, 2009, and the algorithm and learn pages linked below." },
];

const terms: [string, string][] = [
  ["Eigenvalue and eigenvector", "A direction that A only stretches, and the stretch factor. HHL works by splitting b into eigenvector pieces and dividing each by its eigenvalue."],
  ["Hermitian matrix", "A matrix equal to its conjugate transpose. Its eigenvalues are real, which is what phase estimation needs."],
  ["Condition number κ", "The largest eigenvalue magnitude divided by the smallest. A large value means the system is delicate and HHL is costly."],
  ["Sparse matrix", "One with few non-zero entries per row. Sparsity lets the evolution e^(iAt) be simulated efficiently."],
  ["Phase estimation", "A subroutine that writes an eigenvalue estimate into a register, with probabilities spread over neighbouring grid points when the eigenvalue is between them."],
  ["Clock register", "The register that holds the eigenvalue estimate. Its size sets the grid and the precision."],
  ["Controlled rotation", "A rotation of an ancilla qubit by an angle that depends on the clock value, writing an amplitude proportional to 1/λ."],
  ["Post-selection", "Keeping only the runs where the ancilla reads 1. The fraction kept is the success probability."],
  ["Amplitude amplification", "A procedure that raises the chance of a desired outcome using about one over the square root of its probability in repeats."],
  ["Fidelity", "The squared overlap between the output state and the exact normalised solution, 1 when they agree."],
];

const myths: [string, string][] = [
  ["HHL solves A x = b and gives you x.", "It gives a quantum state proportional to x. Reading all of x takes at least of the order of N runs."],
  ["The speedup is exponential, full stop.", "It is conditional on sparsity, small κ, efficient input and a property-type output, each of which can fail."],
  ["More clock qubits always means a better answer.", "On average they help, but a specific system can be exact at one size and slightly off at another, depending on where eigenvalues fall on the grid."],
  ["The success probability is a minor detail.", "It multiplies the cost, and it falls as the smallest eigenvalue shrinks."],
  ["A demonstration on a 2 by 2 matrix shows the speedup.", "It shows the building blocks work. The scaling claim concerns large systems."],
  ["Classical solvers are slow for all large systems.", "Sparse and structured systems have fast classical methods, and the comparison must name which one."],
];

export default function Page() {
  const s2 = system2(1, 0.25, 30, 20), s4 = system4([1, 0.7, 0.4, 0.2], [1, 2, 0, -1]);
  const r2 = runHHL(s2, 6), r4 = runHHL(s4, 4), x2 = exactSolution(s2).x;
  const ex = [
    { q: "2 by 2 system, eigenvalues 1 and 0.25, six clock qubits. Fidelity and success probability?", a: `${r2.fidelity.toFixed(6)} and ${r2.success.toFixed(5)}.` },
    { q: "Same system. Exact normalised solution?", a: `(${x2.map((x) => x.toFixed(4)).join(", ")}).` },
    { q: "Condition number of that system?", a: `${kappa(s2).toFixed(1)}.` },
    { q: "Amplification rounds for that success probability?", a: `about ${ampRounds(r2.success).toFixed(1)}.` },
    { q: "4 by 4 system with eigenvalues 1, 0.7, 0.4, 0.2 and four clock qubits. Fidelity?", a: `${r4.fidelity.toFixed(6)}. The weighted eigenvalues sit exactly on the clock grid.` },
    { q: "Same system, ideal success probability with C = 0.2?", a: `${r4.success.toFixed(4)} (0.167 × 0.04 + 0.667 × 0.25 + 0.167 × 1).` },
    { q: "Does halving the smallest eigenvalue double the cost?", a: "Not exactly. It lowers the rotation constant and the success probability, and the effect depends on how much of b lies along that direction." },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "HHL Linear Systems Lab", url: `${SITE_URL}/hhl-linear-systems-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / HHL Linear Systems Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">HHL Linear Systems Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        The Harrow–Hassidim–Lloyd algorithm is one of the best-known quantum algorithms and one of the most over-simplified. It does not solve a system of linear equations and hand you the answer. It prepares a quantum state whose amplitudes are proportional to the solution, under conditions about the matrix, the input and the output. This lab lets you run the algorithm on small systems, see exactly what comes out, and see which parameters drive the cost.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        On the first tab you choose a 2 by 2 or 4 by 4 system and a number of clock qubits. The lab computes the exact phase-estimation amplitudes, the controlled rotation and the output state, and compares it with the classical solution. The other tabs isolate the three things that matter: the precision of the clock register, the condition number and the comparison with classical solvers.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {HHL_REVIEWED}. New to this? Open the first tab, keep the defaults and move the clock qubits from 2 to 8, then read the guide on what HHL returns.</p>

      <HHLLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Solve tab, 2 by 2, six clock qubits: fidelity 0.99987 and success 0.089. The output is almost the exact solution.</li>
            <li>Lower the clock to two qubits and watch the fidelity drop to 0.964.</li>
            <li>Switch to 4 by 4 with eigenvalues 1, 0.7, 0.4, 0.2 and four clock qubits: fidelity exactly 1, because the eigenvalues fall on the grid.</li>
            <li>Condition number tab: raise κ from 2 to 20 and see the amplification rounds grow from 1.5 to 4.4.</li>
            <li>Cost sketch tab: set log₂ N = 30, κ = 100 and read the three expressions, then raise κ to 10,000 and see the order change.</li>
            <li>Read the guide on loading b and reading the answer, because it explains the costs the cost sketch leaves out.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>The output state, fidelity and success probability are exact calculations in the eigenbasis. An independent NumPy script and a gate-by-gate Qiskit circuit in the guide below give the same numbers.</li>
            <li>The classical solution comes from the eigen-decomposition, and the Python checks compare it with NumPy's linear solver.</li>
            <li>Phase estimation uses the exact output amplitudes, not a rounding of each eigenvalue.</li>
            <li>No circuit decomposition, no gate counts, no noise, no Hamiltonian-simulation error and no cost for loading b.</li>
            <li>Only systems with positive eigenvalues, of size 2 and 4. Larger sizes and signed spectra are left to the guides.</li>
            <li>The cost sketch evaluates scaling expressions taken from the HHL paper and Shewchuk's notes on conjugate gradient. They have constants dropped, so they are not runtimes.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Key ideas in plain words</h2>
        <dl className="grid md:grid-cols-2 gap-x-8 gap-y-3 text-sm">
          {terms.map(([t, d]) => <div key={t}><dt className="font-semibold text-ink">{t}</dt><dd className="text-ink-muted leading-relaxed">{d}</dd></div>)}
        </dl>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Common misconceptions</h2>
        <div className="space-y-3">
          {myths.map(([m, c]) => <div key={m} className="rounded-xl border border-line bg-surface p-4"><p className="text-sm font-semibold text-ink">{m}</p><p className="text-sm text-ink-muted mt-1 leading-relaxed">{c}</p></div>)}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Four questions to ask of any HHL claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
          <li>How is b loaded? If the data is a classical list of N numbers, the loading may already cost time proportional to N.</li>
          <li>How big is the condition number? The success probability and cost depend on it, and many practical matrices have large condition numbers.</li>
          <li>Is the matrix sparse, or structured so that e^(iAt) is cheap? Without that, the evolution subroutine is expensive.</li>
          <li>What is read out? A single number such as an overlap is cheap, and the whole vector is not.</li>
        </ol>
        <p className="text-sm text-ink-muted mt-3 leading-relaxed">If a claim does not answer all four, it is not yet a claim you can check. The guides on loading and readout and on classical solvers explain why each matters.</p>
      </section>

      <section id="guide" className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The HHL guide</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-6 leading-relaxed">From what HHL solves and what it returns, through phase estimation, the condition number, loading and readout and the comparison with classical solvers, to the experiments and the claims around them, then code, independent Python checks and what the papers report. The tables are computed by the same code as the lab.</p>
        <LabGuideContents guides={guides} />
        <InlineLabGuides
          guides={guides}
          labPath="/hhl-linear-systems-lab"
          tables={{
            clock: <ClockTable />,
            kappa: <KappaTable />,
            four: <FourTable />,
            scaling: <ScalingTable />,
          }}
        />
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Predict, then check</h2>
        <div className="space-y-2">
          {ex.map((e) => (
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
          <li><Link href="/algorithms/hhl-algorithm" className="text-quantum hover:underline">Algorithms: HHL algorithm</Link></li>
          <li><Link href="/learn/hhl-algorithm-explained" className="text-quantum hover:underline">Learn: HHL algorithm explained</Link></li>
          <li><Link href="/research/harrow-hassidim-lloyd-linear-systems-2009" className="text-quantum hover:underline">Research: Harrow, Hassidim and Lloyd, 2009</Link></li>
          <li><Link href="/qft-phase-estimation-lab" className="text-quantum hover:underline">QFT and Phase Estimation Lab</Link></li>
          <li><Link href="/hamiltonian-simulation-lab" className="text-quantum hover:underline">Hamiltonian Simulation Lab</Link></li>
          <li><Link href="/amplitude-estimation-lab" className="text-quantum hover:underline">Amplitude Estimation Lab</Link></li>
          <li><Link href="/oracle-algorithms-lab/what-a-query-advantage-does-not-mean" className="text-quantum hover:underline">What a query advantage does not mean</Link></li>
          <li><Link href="/future/quantum-advantage-2030-future" className="text-quantum hover:underline">Quantum advantage in 2030?</Link></li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">{faq.map((f) => <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>)}</div>
      </section>

      <ReferenceList refs={references} />
    </div>
  );
    }
