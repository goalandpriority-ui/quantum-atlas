import Link from "next/link";
import StabilizerLab from "@/components/StabilizerLab";
import { StateMapTable, CountTable, EntropyTable, CostTable } from "@/components/StabilizerTables";
import { guides, references, STAB_REVIEWED } from "@/lib/content/stabilizerGuides";
import { runCircuit, stabStrings, entropy, presets, measureZ, stabilizerStateCount, tableauBits, stateVectorBytes } from "@/lib/quantum/stabilizer";
import { mulberry32 } from "@/lib/quantum/sim";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Stabilizer Formalism Lab: Clifford tableau simulator | QuantumAtlas",
  description:
    "Build Clifford circuits, watch the stabilizer generators and tableau update, measure, compute entanglement from bit matrices, count stabilizer states and simulate hundreds of qubits. 8 in-depth guides.",
  alternates: { canonical: "/stabilizer-formalism-lab" },
};

const faq = [
  { q: "What is a stabilizer state?", a: "A state that is the unique +1 eigenvector of n independent commuting Pauli operators, its generators. The Bell state is stabilized by XX and ZZ. GHZ, cluster and all code states of stabilizer codes are examples." },
  { q: "What is a Clifford gate?", a: "A gate that maps Pauli operators to Pauli operators when conjugated. H, S and CNOT generate them all. They send stabilizer states to stabilizer states." },
  { q: "What is the Gottesman–Knill theorem?", a: "Circuits made of stabilizer-state inputs, Clifford gates and Pauli measurements can be simulated efficiently on a classical computer, in memory about 4n² bits and time polynomial in n." },
  { q: "Why can’t Clifford circuits do everything?", a: "They are easy to simulate classically, so they cannot give a quantum advantage. A non-Clifford gate such as T makes the set universal, at the price of leaving the stabilizer family." },
  { q: "How is entanglement computed without amplitudes?", a: "The entropy across a cut is the rank, over arithmetic modulo 2, of the generator matrix restricted to one side, minus the number of qubits on that side. The result is a whole number of bits." },
  { q: "How many stabilizer states are there?", a: "2^n times the product of (2^k + 1) for k from 1 to n: 6, 60 and 1,080 for one, two and three qubits. The lab finds these by exhaustive search and confirms 36,720 for four qubits in its tests." },
  { q: "What is a tableau?", a: "A table of 2n Pauli strings stored as bits: n stabilizer generators and n destabilizers. Gates update it in about 6n bit operations and measurements in at most about 2n²." },
  { q: "Is the simulation exact?", a: "Yes. There is no sampling error apart from the random outcomes of measurements, which are drawn from a seeded generator. The engine is tested against an independent state-vector simulation." },
  { q: "What noise can it simulate?", a: "Pauli noise, which keeps stabilizer states as stabilizer states. Amplitude damping and other non-Pauli noise are outside the formalism." },
  { q: "How does this connect to error correction?", a: "Stabilizer codes are defined by commuting Pauli generators. Measuring them gives syndromes, and the tableau simulates those circuits at large scale. The Surface Code Lab builds on it." },
];

export default function Page() {
  const rng = mulberry32(3);
  const bell = runCircuit(2, presets.bell(2), rng).tab;
  const ghz5 = runCircuit(5, presets.ghz(5), rng).tab;
  const ghz4 = runCircuit(4, presets.ghz(4), rng).tab;
  const m0 = measureZ(ghz4, 0, mulberry32(3));
  const m1 = measureZ(ghz4, 1, mulberry32(3));
  const cl6 = runCircuit(6, presets.cluster(6), rng).tab;
  const exercises = [
    { q: "H on qubit 0, then CNOT from 0 to 1. What are the stabilizer generators?", a: `${stabStrings(bell).join(" and ")}. That is the Bell state.` },
    { q: "Five-qubit GHZ state. How much entanglement across a cut after qubit 1, in bits?", a: `${entropy(ghz5, [0, 1])} bit. Generators: ${stabStrings(ghz5).join(" ")}.` },
    { q: "Four-qubit GHZ. Measure qubit 0 in Z, then qubit 1. Which outcome is random?", a: `The first: it gave ${m0.outcome}${m0.random ? ", a fair coin" : ""}. The second gave ${m1.outcome} and was ${m1.random ? "random" : "certain"}.` },
    { q: "Six-qubit linear cluster state. Entropy across the middle cut?", a: `${entropy(cl6, [0, 1, 2])} bit. A cluster chain has one bit across every cut.` },
    { q: "How many stabilizer states on three qubits, and how many of them are products of single-qubit ones?", a: `${stabilizerStateCount(3).toLocaleString()} in all. ${6 ** 3} are products of the six single-qubit stabilizer states.` },
    { q: "Forty qubits: state-vector memory against tableau bits?", a: `${(stateVectorBytes(40) / 1e12).toFixed(1)} terabytes against ${tableauBits(40).toLocaleString()} bits.` },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Stabilizer Formalism Lab",
        url: `${SITE_URL}/stabilizer-formalism-lab`,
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
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Stabilizer Formalism Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Stabilizer Formalism Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-2 leading-relaxed">
        Describe a quantum state by the operators that leave it unchanged, and follow it through Clifford circuits without ever writing an amplitude. Build circuits gate by gate, watch the generators and the tableau update, measure qubits and see which outcomes are certain, read entanglement off a table of bits, count every stabilizer state by search, and simulate hundreds of qubits that no state-vector program could hold.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {STAB_REVIEWED}. New to this? On the first tab press the GHZ preset, then add Measure Z on qubit 0 and Measure Z on qubit 1.</p>

      <StabilizerLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Circuit and tableau tab: three qubits start with the GHZ circuit. Read the three generators, and note the lab recognises it.</li>
            <li>Press Reset, then add H on qubit 0 and CNOT from 0 to 1. The generators become +XXI, +ZZI and +IIZ: a Bell pair on qubits 0 and 1 and a spare qubit in |0⟩.</li>
            <li>Tick Show destabilizers. Each generator has a partner that anticommutes with it.</li>
            <li>Rebuild GHZ, add Measure Z on 0 and then on 1. The first is a fair coin, the second is fixed. Press Re-roll to see the coin change.</li>
            <li>Entanglement tab: compare GHZ and cluster states. Both have one bit across every cut.</li>
            <li>Choose Random Clifford and move the depth slider from 0 to 6. Watch the entropy climb and level off.</li>
            <li>How many states tab, then Cost tab: build a 400-qubit GHZ state and measure every qubit.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It simulates stabilizer circuits exactly with the Aaronson–Gottesman tableau. Gates: H, S, S†, X, Y, Z, CNOT, CZ and SWAP. Measurements: Z and X.</li>
            <li>The engine is tested against an independent full state-vector simulation: 300 random circuits, 1,200 generator checks, 320 measurement checks and 965 entropy checks.</li>
            <li>It cannot represent non-Clifford gates such as T. A state reached with one is outside the formalism.</li>
            <li>Random measurement outcomes come from a seeded pseudo-random generator, so results repeat. A real device gives true random outcomes.</li>
            <li>Noise is not applied. Pauli noise could be added, and the Surface Code Lab does it with plain parity arithmetic.</li>
          </ul>
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab.</p>
        <div className="space-y-6">
          <StateMapTable />
          <CountTable />
          <EntropyTable />
          <CostTable />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/stabilizer-formalism-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
              <p className="text-sm font-semibold text-ink">{g.title}</p>
              <p className="text-xs text-ink-soft mt-1">{g.minutes} min read</p>
              <p className="text-xs text-ink-muted mt-2">{g.summary}</p>
            </Link>
          ))}
        </div>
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
          <li><Link href="/dictionary/clifford-group" className="text-quantum hover:underline">Dictionary: Clifford group</Link></li>
          <li><Link href="/dictionary/stabilizer-code" className="text-quantum hover:underline">Dictionary: Stabilizer code</Link></li>
          <li><Link href="/dictionary/ghz-state" className="text-quantum hover:underline">Dictionary: GHZ state</Link></li>
          <li><Link href="/dictionary/bell-state" className="text-quantum hover:underline">Dictionary: Bell state</Link></li>
          <li><Link href="/research/gottesman-stabilizer-codes-thesis-1997" className="text-quantum hover:underline">Research: Gottesman, stabilizer codes</Link></li>
          <li><Link href="/people/daniel-gottesman" className="text-quantum hover:underline">People: Daniel Gottesman</Link></li>
          <li><Link href="/quantum-error-correction-lab/stabilizer-codes-and-syndromes" className="text-quantum hover:underline">Error Correction Lab: stabilizer codes and syndromes</Link></li>
          <li><Link href="/surface-code-lab" className="text-quantum hover:underline">Surface Code Lab</Link></li>
          <li><Link href="/entanglement-visualizer" className="text-quantum hover:underline">Entanglement Visualizer</Link></li>
          <li><Link href="/future/magic-states-non-clifford-future" className="text-quantum hover:underline">Future: Magic states and non-Clifford gates</Link></li>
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
        <ul className="space-y-2 text-sm text-ink-muted">
          {references.map((r) => <li key={r.label}>{r.href ? <Link href={r.href} className="text-quantum hover:underline">{r.label}</Link> : r.label}. {r.note}</li>)}
        </ul>
        <p className="text-xs text-ink-soft mt-2">References were written from memory of the original works. Check the originals for exact citations.</p>
      </section>
    </div>
  );
                                                                                                                          }
