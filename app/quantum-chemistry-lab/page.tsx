import Link from "next/link";
import QuantumChemistryLab from "@/components/QuantumChemistryLab";
import { CurveTable, PauliTable, VqeTable, SizeTable } from "@/components/QuantumChemistryTables";
import { guides, references, CHEM_REVIEWED } from "@/lib/content/chemGuides";
import { energies, spinHamiltonian, pauliDecompose, vqeEnergy, vqeOptimum, noisyEnergySigma, sizes } from "@/lib/quantum/chem";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";
import { LabGuideContents, InlineLabGuides } from "@/components/labs/InlineLabGuides";
import { ReferenceList } from "@/components/guide/GuideBlocks";

export const metadata = {
  title: "Quantum Chemistry Lab: the hydrogen molecule from integrals to qubits",
  description:
    "Compute the hydrogen molecule from first principles: Gaussian integrals, Hartree-Fock, the exact energy in a minimal basis, the 15-term qubit Hamiltonian and a one-angle variational circuit with realistic measurement noise. Honest about what a two-electron example can and cannot show. A ten-part guide on the page, checked against PySCF, OpenFermion and Qiskit, with twelve opened sources.",
  alternates: { canonical: "/quantum-chemistry-lab" },
};

const faq = [
  { q: "Why do chemists want quantum computers?", a: "The exact electronic energy of a molecule needs a number of configurations that grows combinatorially with the system size, which exceeds classical memory for large molecules." },
  { q: "What does the lab compute?", a: "Every integral for H2 in a minimal Gaussian basis, the Hartree-Fock and exact energies, the qubit Hamiltonian, and a one-angle trial state with sampled measurements." },
  { q: "What is Hartree-Fock?", a: "A mean-field method in which each electron moves in the average field of the others. It misses the correlation energy." },
  { q: "What is the correlation energy?", a: "The exact energy in a basis minus the Hartree-Fock energy. In the lab it is −0.0206 hartree at 1.4 bohr." },
  { q: "Why does Hartree-Fock fail for a stretched bond?", a: "It keeps both electrons in the bonding orbital, which forces an ionic part into the wave function." },
  { q: "How many qubits does H2 need?", a: "Four in the plain mapping, one per spin orbital, and the Hamiltonian has 15 Pauli terms." },
  { q: "What is a variational circuit?", a: "A circuit with adjustable angles whose measured energy is minimised by a classical optimiser." },
  { q: "How many shots are needed?", a: "In the lab's term-by-term model, about 6,200 per Pauli term for chemical accuracy at 1.4 bohr." },
  { q: "What is chemical accuracy?", a: "About 1.6 millihartree, or one kilocalorie per mole, as defined in the O'Malley experiment listed in the sources." },
  { q: "Is the lab's answer the true energy of H2?", a: "No. It is exact only within the minimal basis. A larger basis lowers it by a few hundredths of a hartree." },
  { q: "Does this show a quantum advantage?", a: "No. H2 is solved by a 2 by 2 matrix. The lab shows the machinery, not an advantage." },
  { q: "Were the numbers checked?", a: "Yes. Against an independent Python implementation to 3e-14, and against PySCF, OpenFermion and Qiskit, which agree on every integral, energy and Pauli term to about 10⁻⁸ or better." },
];

const terms: [string, string][] = [
  ["Basis set", "The finite set of functions in which the electron orbitals are written."],
  ["Orbital", "A one-electron wave function. Each holds up to two electrons of opposite spin."],
  ["Bonding orbital", "The sum of the atomic functions, with electron density between the nuclei."],
  ["Antibonding orbital", "The difference of the atomic functions, with a node between the nuclei."],
  ["Hartree-Fock", "The best single-configuration description of the electrons."],
  ["Correlation energy", "Exact energy minus Hartree-Fock energy, within a basis."],
  ["Configuration interaction", "Writing the state as a combination of electron arrangements."],
  ["Jordan-Wigner mapping", "A way to write fermion operators as products of Pauli matrices."],
  ["Pauli string", "A product of I, X, Y and Z matrices, one per qubit."],
  ["Ansatz", "The form of the trial state, here one angle."],
  ["Shot", "One run of the circuit with one measurement of all qubits."],
  ["Chemical accuracy", "An error of about 1.6 millihartree."],
];

const myths: [string, string][] = [
  ["A quantum computer will simply solve any molecule.", "The state is easy to store but hard to prepare and measure accurately. Costs depend on the molecule, the circuit and the measurement."],
  ["Hartree-Fock is exact for two electrons.", "In the lab it misses 20.6 millihartree at equilibrium and 288 millihartree at 6 bohr."],
  ["The exact answer in a small basis is the true energy.", "The basis limits it. A larger basis lowers the energy."],
  ["One qubit per orbital is enough.", "One per spin orbital, so H2 needs four, and the circuit and measurements cost far more than the register."],
  ["More shots remove all error.", "They remove statistical scatter, not the bias from hardware noise."],
  ["The one-angle circuit shows variational methods are easy.", "H2 has a two-dimensional active space. Larger molecules have hard landscapes."],
  ["The lab's sizes table says how large a quantum computer is needed.", "It counts configurations only. Circuit size is not modelled."],
];

const checks = [
  "Which basis set, and what is its error against the complete-basis answer?",
  "Is the reference method exact in that basis, or an approximation with its own error?",
  "Is the correlation weak, as near equilibrium, or strong, as in a stretched bond?",
  "How many qubits, how deep a circuit, and how many shots per energy estimate?",
  "Is hardware noise included, and is the error statistical or biased?",
  "Is the claim about energy at one geometry, or about a curve or a difference that chemistry needs?",
];

export default function Page() {
  const e14 = energies(1.4), e6 = energies(6), e2 = energies(2);
  const terms14 = pauliDecompose(spinHamiltonian(1.4));
  const opt = vqeOptimum(e14);
  const sg = noisyEnergySigma(terms14, opt, 1000);
  const sz = sizes();
  const ex = [
    { q: "At R = 1.4 bohr, what is the Hartree-Fock energy of H2 in the lab's basis?", a: `${e14.hf.toFixed(4)} hartree.` },
    { q: "What is the exact energy there, and the correlation energy?", a: `${e14.fci.toFixed(4)} and ${e14.corr.toFixed(4)} hartree.` },
    { q: "How many times chemical accuracy (1.6 millihartree) is that correlation energy?", a: `About ${(Math.abs(e14.corr) / 0.0016).toFixed(0)} times.` },
    { q: "At R = 6 bohr, how much of the exact state is the doubly excited configuration?", a: `${(100 * e6.ci[1] * e6.ci[1]).toFixed(1)} percent, close to the 50 percent limit.` },
    { q: "Hartree-Fock against exact at R = 2?", a: `${e2.hf.toFixed(4)} against ${e2.fci.toFixed(4)} hartree.` },
    { q: "How many Pauli terms does the qubit Hamiltonian have?", a: `${terms14.length}.` },
    { q: "What is the best angle for the one-angle circuit at R = 1.4, and its energy?", a: `${opt.toFixed(3)} radians and ${vqeEnergy(e14, opt).toFixed(4)} hartree.` },
    { q: "How large is the scatter of one energy estimate with 1,000 shots per term?", a: `About ${(1000 * sg).toFixed(1)} millihartree.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Quantum Chemistry Lab", url: `${SITE_URL}/quantum-chemistry-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Quantum Chemistry Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Chemistry Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        Chemistry is the application most often named as the first useful job for a quantum computer. The reasoning is simple. Electrons obey quantum mechanics, the number of states needed to describe them grows very fast with the size of a molecule, and a quantum register grows only linearly. But the reasoning hides a long chain of steps: choose a basis, compute integrals, build a Hamiltonian, map it to qubits, prepare a state, measure an energy to a fraction of a percent. This lab walks the whole chain on the smallest molecule where every step can be done and checked.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        The first tab computes the bond curve of H2 from the Gaussian integrals up, with Hartree-Fock and the exact answer in the basis, and shows where mean-field theory breaks down. The second shows the 15 Pauli terms that the Hamiltonian becomes on four qubits. The third prepares a trial state with one adjustable angle and measures its energy with a number of shots you choose. The fourth shows how fast the exact problem grows for larger molecules.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it cannot do is show an advantage. H2 is solved by a 2 by 2 matrix, and the minimal basis gives an energy a few hundredths of a hartree above the truth. The lab shows the machinery honestly and exposes the cost of measurement. Whether the same machinery will beat the best classical methods on molecules that matter is an open question, and the lab does not claim to answer it.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {CHEM_REVIEWED}. New to this? Open the first tab, slide the bond length from 1.4 to 6, and watch the dashed Hartree-Fock curve leave the solid exact one.</p>

      <QuantumChemistryLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Bond curve tab: R = 1.4. Read the Hartree-Fock energy of −1.1167 and the exact energy of −1.1373.</li>
            <li>Slide R to 3 and then 6. The correlation energy and the weight of the antibonding configuration grow.</li>
            <li>Qubit Hamiltonian tab: count the 15 terms and find the four exchange terms with X and Y.</li>
            <li>Variational circuit tab: move the angle and find the minimum near 0.11 radians.</li>
            <li>Set the shots to 100, press Measure again a few times, and see the scatter.</li>
            <li>Why it gets hard tab: read the counts from H2 to the larger systems.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>All integrals are computed from the Gaussian functions. Energies agree with an independent Python implementation to 3e-14.</li>
            <li>PySCF gives the same integrals, Hartree-Fock energies and exact energies at twelve bond lengths, to about 10⁻⁸ hartree, as the ninth part of the guide shows.</li>
            <li>The Pauli decomposition has 15 terms and matches the independent decomposition to 8e-16.</li>
            <li>Measurement noise follows a simple term-by-term model, checked against random sampling in two programs.</li>
            <li>The basis exponents are the ones in PySCF's STO-3G library, and every source cited was opened and read.</li>
            <li>No larger molecules, no noise in gates, no circuit compilation, no grouping of measurements and no claim of advantage.</li>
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
          {myths.map(([mm, c]) => <div key={mm} className="rounded-xl border border-line bg-surface p-4"><p className="text-sm font-semibold text-ink">{mm}</p><p className="text-sm text-ink-muted mt-1 leading-relaxed">{c}</p></div>)}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any quantum chemistry claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section id="guide" className="mt-12">
        <h2 className="font-serif text-2xl font-semibold text-ink mb-2">The guide: from Gaussian integrals to qubits</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-4 leading-relaxed">Ten parts, in order. The first says why chemistry is a natural problem for quantum computers, and the second builds the hydrogen molecule from Gaussian functions and integrals. The third covers Hartree-Fock and what it misses, and the fourth the exact answer in a small basis. The fifth maps orbitals to qubits, the sixth runs a one-angle variational circuit, and the seventh counts the cost of measurement. The eighth reproduces the lab in Python, the ninth checks every number against PySCF, OpenFermion and Qiskit, and the tenth says what the twelve sources report. The tables are computed by the same code as the lab.</p>
        <LabGuideContents guides={guides} />
        <InlineLabGuides guides={guides} labPath="/quantum-chemistry-lab" tables={{ curve: <CurveTable />, qubits: <PauliTable />, vqe: <VqeTable />, size: <SizeTable /> }} />
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Predict, then check</h2>
        <div className="space-y-2">
          {ex.map((e) => (
            <details key={e.q} className="rounded-xl border border-line bg-surface p-4">
              <summary className="cursor-pointer text-sm text-ink">{e.q}</summary>
              <p className="text-sm text-ink-muted mt-2">{e.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Related on QuantumAtlas</h2>
        <ul className="grid sm:grid-cols-2 gap-2 text-sm">
          <li><Link href="/hamiltonian-simulation-lab" className="text-quantum hover:underline">Hamiltonian Simulation Lab</Link></li>
          <li><Link href="/quantum-annealing-lab" className="text-quantum hover:underline">Quantum Annealing Lab</Link></li>
          <li><Link href="/amplitude-estimation-lab" className="text-quantum hover:underline">Amplitude Estimation Lab</Link></li>
          <li><Link href="/density-matrix-lab" className="text-quantum hover:underline">Density Matrix Lab</Link></li>
          <li><Link href="/surface-code-lab" className="text-quantum hover:underline">Surface Code Lab</Link></li>
          <li><Link href="/learn/quantum-error-correction" className="text-quantum hover:underline">Learn: quantum error correction</Link></li>
          <li><Link href="/dictionary/nisq" className="text-quantum hover:underline">Dictionary: NISQ</Link></li>
          <li><Link href="/future/benchmarking-verification-future" className="text-quantum hover:underline">Future: benchmarking and verification</Link></li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">{faq.map((f) => <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>)}</div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Sources and further reading</h2>
        <ReferenceList refs={references} />
      </section>
    </div>
  );
}
