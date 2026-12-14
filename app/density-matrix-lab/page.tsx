import Link from "next/link";
import DensityMatrixLab from "@/components/DensityMatrixLab";
import { QubitTable, ReducedTable, DistanceTable, ChordTable, MeasureTable } from "@/components/DensityTables";
import { guides, references, DENSITY_REVIEWED } from "@/lib/content/densityGuides";
import { blochToRho, purity, entropy, fidelity, traceDistance, partialTrace, multiQubitState } from "@/lib/quantum/density";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { InlineLabGuides, LabGuideContents } from "@/components/labs/InlineLabGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";

export const metadata = {
  title: "Density Matrix Lab: mixed states, partial trace, fidelity and trace distance",
  description:
    "Build qubit density matrices from the Bloch vector, compute purity and entropy, see why different mixtures give the same state, trace out qubits of GHZ and W states, and compare states by fidelity and trace distance. The full guide, Python checks and sources are on this page.",
  alternates: { canonical: "/density-matrix-lab" },
};

const faq = [
  { q: "What is a density matrix?", a: "A matrix ρ that describes a quantum state that may be mixed. It is Hermitian, has trace 1 and no negative eigenvalues. For a pure state it equals |ψ⟩⟨ψ|." },
  { q: "How is a qubit density matrix related to the Bloch vector?", a: "ρ = (I + xX + yY + zZ)/2. The Bloch vector (x, y, z) has length at most 1, and length 1 means a pure state." },
  { q: "What are purity and entropy?", a: "Purity is Tr ρ², equal to (1 + r²)/2 for a qubit with Bloch vector length r. The von Neumann entropy is −Tr ρ log ρ, and is 0 for pure states and 1 bit for a maximally mixed qubit." },
  { q: "Why do different mixtures give the same state?", a: "Because the density matrix holds everything measurable. Equal mixtures of |0⟩ and |1⟩, of |+⟩ and |−⟩, and of |+i⟩ and |−i⟩ all give I/2." },
  { q: "What is the partial trace?", a: "The operation that gives the state of part of a system by summing over the basis states of the rest. For a pure whole, a mixed part means entanglement." },
  { q: "How do GHZ and W states differ under partial trace?", a: "For three qubits every one-qubit or two-qubit part of GHZ has purity 1/2, and of W has purity 5/9. Dür, Vidal and Cirac describe the GHZ state as unentangled after one qubit is traced out, while W keeps maximal bipartite entanglement. The Peres partial-transpose test on this page confirms that the W pair is entangled." },
  { q: "What is fidelity?", a: "A measure of overlap, equal to (Tr √(√ρ σ √ρ))², with 1 for equal states. This squared form is the Uhlmann–Jozsa fidelity. Fuchs and van de Graaf and some other authors use it without the square, so check which is used." },
  { q: "What is trace distance?", a: "Half the sum of the absolute eigenvalues of ρ − σ. It is the largest difference in outcome chances that any measurement can show." },
  { q: "Are the numbers checked?", a: "Yes. Five Python checks in the guide below recompute purity, entropy, ensembles, partial traces, fidelity, trace distance and measurement chances with NumPy and SciPy, and test the Fuchs–van de Graaf inequality on 2,000 random pairs in dimensions two and three." },
  { q: "How many qubits does the lab handle?", a: "Up to four in the subsystem tab, which means 16 by 16 matrices." },
];

export default function Page() {
  const a = blochToRho(0.3, -0.4, 0.5), b = blochToRho(-0.2, 0.1, 0.6);
  const ghz = multiQubitState("ghz", 3), w = multiQubitState("w", 3);
  const ex = [
    { q: "A qubit with Bloch vector (0.3, −0.4, 0.5). Length, purity and entropy?", a: `Length ${Math.hypot(0.3, 0.4, 0.5).toFixed(4)}, purity ${purity(a).toFixed(4)}, entropy ${entropy(a).toFixed(4)} bits.` },
    { q: "The same state. Chance that a Z measurement gives +1, and an X measurement?", a: "0.75 and 0.65, which are (1 + z)/2 and (1 + x)/2." },
    { q: "Equal mixture of |0⟩ and |1⟩, and of |+⟩ and |−⟩. Are they different states?", a: "No. Both are I/2, with purity 0.5 and entropy 1 bit." },
    { q: "Three-qubit GHZ state. Purity and entropy of any one qubit?", a: `${purity(partialTrace(ghz, 3, [0])).toFixed(4)} and ${entropy(partialTrace(ghz, 3, [0])).toFixed(4)} bits.` },
    { q: "Three-qubit W state. Same question?", a: `${purity(partialTrace(w, 3, [0])).toFixed(4)} (= 5/9) and ${entropy(partialTrace(w, 3, [0])).toFixed(4)} bits.` },
    { q: "Fidelity and trace distance of the state above and (−0.2, 0.1, 0.6)?", a: `F = ${fidelity(a, b).toFixed(4)}, T = ${traceDistance(a, b).toFixed(4)}.` },
    { q: "Two pure states 60° apart on the Bloch sphere. F and T?", a: "F = cos²30° = 0.75 and T = sin 30° = 0.5, so T = √(1 − F)." },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Density Matrix Lab", url: `${SITE_URL}/density-matrix-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Density Matrix Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Density Matrix Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        A density matrix describes a quantum state that may be uncertain, noisy or part of something larger. This lab builds qubit density matrices from the Bloch vector, reads off purity and entropy, shows why different mixtures of pure states are the same state, traces out qubits of GHZ and W states, and compares states by fidelity and trace distance. Every number comes from a matrix calculation and is checked against NumPy and SciPy.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {DENSITY_REVIEWED}. New to this? On the first tab press Maximally mixed, then |0⟩, and watch purity and entropy. Then try the Ensembles tab.</p>

      <DensityMatrixLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>One qubit tab: press |+⟩, then lower r to 0.5. Purity falls to 0.625 and entropy rises to 0.811.</li>
            <li>Ensembles tab: three different 50/50 mixtures all show the same matrix I/2.</li>
            <li>On the same tab, turn the chord direction and watch the weights change while the difference from ρ stays near zero.</li>
            <li>Subsystems tab: GHZ with three qubits, keep one qubit. Purity 0.5. Switch to W and see 0.556.</li>
            <li>Select four qubits and compare the W state’s one-qubit and two-qubit rows.</li>
            <li>Fidelity tab: set B equal to A, then rotate it 60°. F = 0.75 and T = 0.5.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Eigenvalues come from a Jacobi routine on the real embedding of the Hermitian matrix. Purity, entropy, fidelity, trace distance and partial traces match the independent NumPy and SciPy checks in the guide below.</li>
            <li>The inequality between fidelity and trace distance is proved by Fuchs and van de Graaf. The Python checks test it on 2,000 random pairs without violation, which shows that the code agrees with the theorem.</li>
            <li>The ensemble decompositions are checked by rebuilding ρ, with differences at the level of 10⁻¹⁶.</li>
            <li>It handles up to four qubits in the subsystem tab. No noise models and no tomography; those are later labs.</li>
            <li>Fidelity here is the squared form. Some sources use the unsquared form.</li>
          </ul>
        </div>
      </section>

      <section id="guide" className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The density matrix guide</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-6 leading-relaxed">From what a density matrix is and the Bloch ball to the ensemble ambiguity, partial traces of GHZ and W states, fidelity and trace distance, measurement and dephasing, and where density matrices are used, then code, independent Python checks and what the papers report. The tables are computed by the same code as the lab.</p>
        <LabGuideContents guides={guides} />
        <InlineLabGuides
          guides={guides}
          labPath="/density-matrix-lab"
          tables={{
            qubit: <QubitTable />,
            reduced: <ReducedTable />,
            distance: <DistanceTable />,
            chord: <ChordTable />,
            measure: <MeasureTable />,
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
          <li><Link href="/dictionary/density-matrix" className="text-quantum hover:underline">Dictionary: Density matrix</Link></li>
          <li><Link href="/dictionary/partial-trace" className="text-quantum hover:underline">Dictionary: Partial trace</Link></li>
          <li><Link href="/dictionary/quantum-state-fidelity" className="text-quantum hover:underline">Dictionary: Quantum state fidelity</Link></li>
          <li><Link href="/dictionary/quantum-state-tomography" className="text-quantum hover:underline">Dictionary: Quantum state tomography</Link></li>
          <li><Link href="/learn/density-matrices-mixed-states" className="text-quantum hover:underline">Learn: Density matrices and mixed states</Link></li>
          <li><Link href="/bloch-sphere/bloch-sphere-limits-mixed-and-entangled" className="text-quantum hover:underline">Bloch sphere: mixed and entangled states</Link></li>
          <li><Link href="/quantum-noise-lab" className="text-quantum hover:underline">Quantum Noise Lab</Link></li>
          <li><Link href="/entanglement-visualizer" className="text-quantum hover:underline">Entanglement Visualizer</Link></li>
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
