import Link from "next/link";
import EntanglementLab from "@/components/EntanglementLab";
import { FamilyTable, PureTable, PptTable, NoiseTable } from "@/components/EntanglementTables";
import { guides, references, ENTMEAS_REVIEWED } from "@/lib/content/entanglementGuides";
import { familyState, schmidtState, bellDiagonal, bellState, concurrence, negativity, eof, maxCHSH, entanglementEntropy, ptEigenvalues, applyLocal } from "@/lib/quantum/entanglement";
import { krausOf } from "@/lib/quantum/channels";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { InlineLabGuides, LabGuideContents } from "@/components/labs/InlineLabGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";

export const metadata = {
  title: "Entanglement Measures Lab: concurrence, negativity and the PPT test",
  description:
    "Compute concurrence, entanglement of formation, negativity, entropy of entanglement and the largest CHSH value for two-qubit states. Test separability with the partial transpose and watch noise remove entanglement. The full guide, Python and Qiskit checks and sources are on this page.",
  alternates: { canonical: "/entanglement-measures-lab" },
};

const faq = [
  { q: "What is entanglement?", a: "A state of two systems is entangled if it cannot be written as a mixture of product states. Separable states can still carry classical correlations." },
  { q: "What is concurrence?", a: "Wootters’ quantity for two qubits, computed from the spin-flipped state. It runs from 0 for separable states to 1 for a Bell state, and Wootters proved in 1997 that it gives the entanglement of formation of any two-qubit state through a closed formula." },
  { q: "What is negativity?", a: "The sum of the absolute values of the negative eigenvalues of the partial transpose, as defined by Vidal and Werner, who also proved it does not increase under local operations and classical communication. It is 0.5 for a Bell state." },
  { q: "What is the PPT criterion?", a: "Peres showed in 1996 that if the partial transpose has a negative eigenvalue the state is entangled. Horodecki and coauthors proved the same year that for two qubits the converse also holds, so the test is exact there. On 20,000 random states it agreed with the concurrence every time." },
  { q: "Does entanglement imply a Bell violation?", a: "No. A Bell state with white noise is entangled above p = 1/3 but violates CHSH only above p = 1/√2." },
  { q: "Does every entangled pure state violate CHSH?", a: "For two qubits, yes. The largest value is 2√(1 + sin² 2θ), which exceeds 2 for any entangled pure state." },
  { q: "Can local noise create entanglement?", a: "No. Local channels can only reduce it. Depolarizing noise on both halves of a Bell pair removes it at a finite noise level." },
  { q: "Is the lab exact?", a: "The measures are exact matrix calculations. In the guide, check 1 reproduces every table value with Qiskit's own functions, check 3 confirms the CHSH formula against a direct search over measurement settings, and check 4 confirms the noise values with Qiskit's Kraus channels. Statements on distillation and bound entanglement come from the papers in the sources and are not tested here." },
  { q: "Does it handle more than two qubits?", a: "No. Concurrence and the PPT test used here are two-qubit tools. For more qubits see the stabilizer and density-matrix labs." },
  { q: "How is it different from the Entanglement Visualizer?", a: "The Visualizer introduces entangled states and Bell tests. This lab quantifies entanglement in arbitrary two-qubit states." },
];

export default function Page() {
  const w = familyState("werner", 0.8), s30 = schmidtState(Math.PI / 6), bd = bellDiagonal([0.7, 0.1, 0.1, 0.1]);
  const dep = krausOf("depolarizing", 0.5)!;
  const ex = [
    { q: "Bell state with white noise, p = 0.8. Concurrence and negativity?", a: `${concurrence(w).toFixed(4)} and ${negativity(w).toFixed(4)} ((3p − 1)/2 and (3p − 1)/4).` },
    { q: "Same state: largest CHSH value, and is it above 2?", a: `${maxCHSH(w).toFixed(4)} (2√2 p), so yes.` },
    { q: "At what p does the white-noise Bell state stop being entangled? At what p does it stop violating CHSH?", a: "p = 1/3 and p = 1/√2 ≈ 0.7071." },
    { q: "Pure state at θ = 30°. Entropy of entanglement and concurrence?", a: `${entanglementEntropy(s30).toFixed(4)} bits and ${concurrence(s30).toFixed(4)}.` },
    { q: "Bell-diagonal weights 0.7, 0.1, 0.1, 0.1. Smallest partial-transpose eigenvalue?", a: `${Math.min(...ptEigenvalues(bd)).toFixed(4)} (1/2 − 0.7). Concurrence ${concurrence(bd).toFixed(4)}, largest CHSH ${maxCHSH(bd).toFixed(4)}.` },
    { q: "Depolarizing p = 0.5 on both halves of a Bell pair. Concurrence?", a: `${concurrence(applyLocal(bellState(0), dep, "both")).toFixed(4)}. Entanglement is gone.` },
    { q: "Entanglement of formation for concurrence 0.7?", a: `${eof(0.7).toFixed(4)} bits.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Entanglement Measures Lab", url: `${SITE_URL}/entanglement-measures-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Entanglement Measures Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Entanglement Measures Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        How entangled is a two-qubit state? This lab computes the concurrence, the entanglement of formation, the negativity, the entropy of entanglement and the largest CHSH value for pure and mixed states, tests separability with the partial transpose, and shows how local noise removes entanglement.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {ENTMEAS_REVIEWED}. New to this? On the first tab choose the white-noise Bell state and slide p down through 1/3, then open the PPT tab.</p>

      <EntanglementLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Two-qubit states tab, Bell state with white noise, p = 0.8: concurrence 0.7, negativity 0.35, largest CHSH 2.26.</li>
            <li>Lower p to 0.5. Entangled (concurrence 0.25) but the largest CHSH value is 1.41, so no violation.</li>
            <li>Lower p below 1/3. Every measure reads zero.</li>
            <li>Pure states tab: move θ from 0 to 45 degrees and compare the entropy with the concurrence.</li>
            <li>PPT tab: set the Φ+ weight above 0.5 and watch one eigenvalue go negative.</li>
            <li>Noise tab, depolarizing: find where the two-sided curve reaches zero, near 0.42.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>All measures are exact matrix calculations, checked against Qiskit and NumPy for Werner, partially entangled, mixed and Bell-diagonal states.</li>
            <li>Closed forms for the families agree with the lab: (3p − 1)/2 for concurrence, 2√2 p for CHSH.</li>
            <li>Two qubits only. No multipartite measures, no distillable entanglement, no bound entanglement.</li>
            <li>Monotonicity under local operations is not tested here. For the negativity it is proved by Vidal and Werner.</li>
            <li>The CHSH value is the best over all settings for ideal detectors. It is not a simulated experiment.</li>
          </ul>
        </div>
      </section>

      <section id="guide" className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The entanglement measures guide</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-6 leading-relaxed">From what entanglement is, through the Schmidt form, concurrence, the partial transpose test, mixed-state families, Bell violation and noise, to a NumPy script, checks in Python and Qiskit, and what the papers report. The tables are computed by the same code as the lab.</p>
        <LabGuideContents guides={guides} />
        <InlineLabGuides
          guides={guides}
          labPath="/entanglement-measures-lab"
          tables={{ family: <FamilyTable />, pure: <PureTable />, ppt: <PptTable />, noise: <NoiseTable /> }}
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
          <li><Link href="/density-matrix-lab" className="text-quantum hover:underline">Density Matrix Lab</Link></li>
          <li><Link href="/quantum-channels-lab" className="text-quantum hover:underline">Quantum Channels Lab</Link></li>
          <li><Link href="/entanglement-visualizer" className="text-quantum hover:underline">Entanglement Visualizer</Link></li>
          <li><Link href="/entanglement-visualizer/ghz-w-states-and-monogamy" className="text-quantum hover:underline">GHZ, W states and monogamy</Link></li>
          <li><Link href="/calculators/chsh-bell-test-calculator" className="text-quantum hover:underline">CHSH and Bell test calculator</Link></li>
          <li><Link href="/dictionary/bell-state" className="text-quantum hover:underline">Dictionary: Bell state</Link></li>
          <li><Link href="/dictionary/partial-trace" className="text-quantum hover:underline">Dictionary: Partial trace</Link></li>
          <li><Link href="/people/john-bell" className="text-quantum hover:underline">John Bell</Link></li>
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
