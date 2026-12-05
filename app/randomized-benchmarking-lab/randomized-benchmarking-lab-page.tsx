import Link from "next/link";
import RandomizedBenchmarkingLab from "@/components/RandomizedBenchmarkingLab";
import { DecayTable, NoiseTable, PrecisionTable, InterleavedTable } from "@/components/RandomizedBenchmarkingTables";
import { guides, references, RB_REVIEWED } from "@/lib/content/rbGuides";
import { depolarizing, coherentX, relaxation, avgInfidelity, sequenceSurvival, rng, pFromR, bestLength, sigmaR } from "@/lib/quantum/rb";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Randomized Benchmarking Lab: Clifford sequences, decay fits, noise types and interleaved gates | QuantumAtlas",
  description:
    "Explore randomized benchmarking of a single qubit: the decay of survival with sequence length, why the error rate does not depend on state preparation and measurement, coherent against incoherent noise, the best sequence length and its precision, and interleaved benchmarking of one gate. Honest about what one average number cannot tell you. 8 in-depth guides.",
  alternates: { canonical: "/randomized-benchmarking-lab" },
};

const faq = [
  { q: "What is randomized benchmarking?", a: "A way to measure the average error of quantum gates. Random sequences of Clifford gates are applied, followed by one gate that undoes them, and the probability that the qubit returns to its starting state is measured against the length of the sequence. The decay gives the error per gate." },
  { q: "Why is it insensitive to state preparation and measurement errors?", a: "Those errors happen once per sequence, whatever its length. They change the height and the floor of the decay curve and not the rate at which it falls, and the rate carries the gate error." },
  { q: "Why Clifford gates?", a: "Averaging noise over the Clifford group turns it into depolarizing noise, which gives a clean exponential decay, and the gate that undoes a Clifford sequence is another Clifford that a classical computer can find efficiently even for many qubits." },
  { q: "How is the error rate related to the decay constant?", a: "For one qubit r = (1 − p)/2, where p is the decay constant. This is the same as the average gate infidelity of the noise channel, which for a channel with matrix M on the Bloch vector is (3 − Tr M)/6." },
  { q: "Does randomized benchmarking distinguish coherent from incoherent errors?", a: "Not in the average. A coherent rotation and a depolarizing error with the same average infidelity decay in the same way on average. Single sequences scatter far more for coherent errors, so they need many more sequences." },
  { q: "How long should the sequences be?", a: "The most precise length is where the signal has fallen to about 0.73, which is near 0.4 divided by r. This is this page's derivation in the shot-noise limit." },
  { q: "How precise is the result?", a: "In the shot-noise limit the relative error of r at the best length is about 2.5 divided by the square root of the number of shots, for any r. A real experiment is less precise because it fits three parameters and has scatter between sequences." },
  { q: "What is interleaved benchmarking?", a: "A method that inserts one gate between the random Cliffords. The ratio of the decay constants with and without the inserted gate gives its error, as (1 − p_interleaved / p_reference)/2. It is exact for depolarizing noise in the lab and is an estimate in general." },
  { q: "Does a good benchmarking number mean a circuit will work?", a: "Not necessarily. It is an average over random circuits. Coherent errors, crosstalk and leakage can matter more in a structured circuit." },
  { q: "Does the lab simulate a real device?", a: "No. It simulates one ideal qubit with the same noise after every gate. It has no leakage, no crosstalk, no gate-dependent noise and no two-qubit gates." },
  { q: "How accurate is the engine?", a: "The survival probabilities match an independent density-matrix calculation with Kraus operators to about 10⁻¹⁴, using Cliffords generated from the Hadamard and phase gates. The precision formula matches random sampling within the sampling error." },
  { q: "How does it relate to calibration?", a: "Calibration tunes a gate and benchmarking measures how good it is. The Pulse Calibration Lab covers the first, and the amplitude error that it studies appears here as a coherent rotation." },
];

const terms: [string, string][] = [
  ["Clifford group", "A set of gates, 24 for one qubit, that map the six axis points of the Bloch sphere to each other."],
  ["Recovery gate", "The last gate of a sequence, chosen to undo all the earlier ones so that the ideal outcome is known."],
  ["Survival probability", "The probability that the qubit is found in its starting state after a sequence."],
  ["Decay constant p", "The factor by which the signal above its floor shrinks for each added gate."],
  ["Error per Clifford r", "The average gate infidelity per Clifford, (1 − p)/2 for one qubit."],
  ["SPAM", "State preparation and measurement errors, which benchmarking is designed to be insensitive to."],
  ["Twirling", "Averaging a noise channel over a group so that it becomes simpler, here depolarizing."],
  ["Depolarizing noise", "Noise that shrinks the Bloch vector equally in all directions."],
  ["Coherent error", "A systematic rotation that is the same each time, and adds up as a rotation."],
  ["Sequence-to-sequence scatter", "The spread of survival probabilities between different random sequences of the same length."],
  ["Interleaved benchmarking", "A variant that inserts one gate into every sequence to measure its error."],
  ["Shot noise", "The statistical noise from counting a finite number of measurement outcomes."],
];

const myths: [string, string][] = [
  ["Benchmarking measures the error of each gate.", "It measures the average error per Clifford. Interleaving can estimate one gate, with caveats."],
  ["A low error rate means small coherent errors.", "It means the average over random sequences is small. Coherent errors can add up in a structured circuit."],
  ["A few sequences are enough.", "For depolarizing noise yes, for coherent errors no. The lab's fit with 50 sequences for a small rotation finds no decay at all."],
  ["State preparation and measurement errors spoil the result.", "They change the height and the floor of the curve and leave the decay constant alone."],
  ["More shots always give a better answer.", "Shots reduce counting noise. For coherent errors, the number of different sequences is what matters."],
  ["The same error rate means the same device quality.", "Different protocols, gate sets, numbers of gates per Clifford and lengths give numbers that cannot be compared directly."],
  ["The lab's numbers are device numbers.", "They are model results for one ideal qubit with simple noise."],
];

const checks = [
  "Is the quoted error per Clifford, per physical gate, or per layer, and how many physical gates does a Clifford contain?",
  "Is it an average gate infidelity or a process infidelity?",
  "How many sequences and lengths were used, and what is the spread between sequences?",
  "Was one qubit measured at a time or all together, and was crosstalk checked?",
  "Is there any check for leakage and for coherent errors, such as interleaved or amplified sequences?",
  "How does the benchmarked error compare with the limit set by T1 and T2 over the gate time?",
];

export default function Page() {
  const rr = (r: number, m: number) => sequenceSurvival(m, depolarizing(pFromR(r)), rng(1));
  const b = bestLength(pFromR(0.01));
  const ex = [
    { q: "What is the survival probability after 10 random Cliffords with depolarizing noise of r = 0.01?", a: `${rr(0.01, 10).toFixed(4)}, which is (1 + 0.98^11)/2. The exponent is 11 because the recovery gate is a gate too.` },
    { q: "How does the survival at 100 gates compare for r = 0.001 and r = 0.01?", a: `${rr(0.001, 100).toFixed(4)} for r = 0.001 and ${rr(0.01, 100).toFixed(4)} for r = 0.01. The second is close to the one-half floor.` },
    { q: "What is the average gate infidelity of a coherent rotation by 0.1 rad?", a: `${avgInfidelity(coherentX(0.1)).toExponential(3)}, from (1 − cos 0.1)/3, which is close to 0.1²/6.` },
    { q: "What error does relaxation give for a 50 ns gate with T1 = 50 µs and T2 = 40 µs?", a: `${avgInfidelity(relaxation(0.05, 50, 40)).toExponential(3)}, close to t/(3T2) + t/(6T1) = ${(0.05 / 120 + 0.05 / 300).toExponential(3)}.` },
    { q: "What is the best sequence length for r = 0.01?", a: `About ${b.m.toFixed(0)} Cliffords, where the decay has fallen to ${(b.x).toFixed(2)} of its initial excess. The rule of thumb 0.4/r gives ${(0.4 / 0.01).toFixed(0)}.` },
    { q: "With 10,000 shots at the best length, how precisely is r = 0.01 known in the shot-noise limit?", a: `σr = ${sigmaR(b.m, pFromR(0.01), 1e4).toExponential(2)}, which is ${(100 * sigmaR(b.m, pFromR(0.01), 1e4) / 0.01).toFixed(1)} percent of r.` },
    { q: "If the preparation and measurement errors are both 10 percent, how much does the prefactor A fall?", a: "To (1 − 0.2)² = 0.64 of its value. The decay constant, and so r, does not change." },
    { q: "The reference sequences decay with p = 0.99 and the sequences with the gate interleaved decay with p = 0.9702. What error does the interleaved method give for the gate?", a: `(1 − 0.9702/0.99)/2 = ${((1 - 0.9702 / 0.99) / 2).toFixed(3)}, which is the error of a gate with its own p = 0.98, since 0.99 × 0.98 = 0.9702.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Randomized Benchmarking Lab", url: `${SITE_URL}/randomized-benchmarking-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Randomized Benchmarking Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Randomized Benchmarking Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        How good are the gates of a quantum computer? Measuring them directly is hard, because any measurement uses state preparation and a readout that have errors of their own. Randomized benchmarking sidesteps this. It applies random sequences of gates from the Clifford group, adds one last gate that would undo them all if the gates were perfect, and watches the probability that the qubit comes back to its start fall as the sequence gets longer. The speed of that fall is the error per gate, and the preparation and the readout do not change it.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab simulates the experiment on one qubit. You can run a decay with a chosen error, finite sequences, finite shots and preparation and measurement errors, and see the fit recover the error. You can compare three kinds of noise, including a coherent rotation whose single sequences scatter widely, find the sequence length that gives the most precise answer, and insert one gate between the random ones to measure it alone. Every number comes from the same engine, which is checked against an independent density-matrix calculation.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it cannot show is a benchmarked device. It has one ideal qubit, the same noise after every gate, no leakage, no crosstalk and no two-qubit gates. A benchmarking number is also an average over random circuits, and the guides explain why it is a weaker guide to a particular algorithm. The lab quotes no device numbers, and for those you should use the research and hardware pages and the papers themselves.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {RB_REVIEWED}. New to this? Open the first tab and raise the preparation error to 10 percent while watching the fitted error, then go to the types-of-noise tab and compare the fit for a coherent rotation with 20 and with 2,000 sequences.</p>

      <RandomizedBenchmarkingLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Decay tab: with the error at 10⁻² the survival falls from 0.98 at one gate to 0.57 at a hundred. Read the fitted error and compare it with the input.</li>
            <li>Raise the state preparation error and the measurement error to 10 percent. The prefactor A falls to 0.64 of its value and the fitted error stays where it was.</li>
            <li>Lower the number of sequences to 3 and press the new-draw button a few times to see the scatter of the fit.</li>
            <li>Types-of-noise tab: choose the coherent rotation at 0.1 rad and set 2,000 sequences. The fit lands near 1.67 × 10⁻³. Set 20 sequences and watch it wander.</li>
            <li>How-precise tab: with 10,000 shots, move the error from 10⁻³ to 10⁻¹ and watch the relative error stay near 2.5 percent at the best length.</li>
            <li>Interleaved tab: with a depolarizing gate error the estimate matches the truth. Switch to a coherent error and lower the number of sequences.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>The 24 Cliffords, the sequences with a recovery gate, and the noise channels match an independent density-matrix calculation with Kraus operators to about 10⁻¹⁴, using Cliffords generated from the Hadamard and phase gates.</li>
            <li>The relation r = (3 − Tr M)/6 and the decay constant p = Tr M/3 are standard results that the engine reproduces for sequences with the same noise after every gate.</li>
            <li>The relaxation formula t/(3T1) + t/(3Tφ), the best sequence length where the decay has fallen to 0.45 of its excess, and the 2.5/√shots precision are this page's own derivations, checked against random sampling.</li>
            <li>The interleaved estimate is exact for depolarizing noise in the lab and an estimate otherwise. The published bounds are cited from memory and not reproduced.</li>
            <li>There is no leakage, crosstalk, gate-dependent noise, drift or two-qubit gate.</li>
            <li>Fits for coherent errors with few sequences can fail, and the lab shows that rather than hiding it.</li>
            <li>No claim is made about the performance of any named device.</li>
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
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any randomized-benchmarking claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab, so they agree with it. All spins are ideal, with square pulses, and the only noise is the quasi-static noise named in each caption.</p>
        <div className="space-y-6"><DecayTable /><NoiseTable /><PrecisionTable /><InterleavedTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g2) => (
            <Link key={g2.slug} href={`/randomized-benchmarking-lab/${g2.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
              <p className="text-sm font-semibold text-ink">{g2.title}</p>
              <p className="text-xs text-ink-soft mt-1">{g2.minutes} min read</p>
              <p className="text-xs text-ink-muted mt-2">{g2.summary}</p>
            </Link>
          ))}
        </div>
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
          <li><Link href="/dictionary/randomized-benchmarking" className="text-quantum hover:underline">Dictionary: randomized benchmarking</Link></li>
          <li><Link href="/dictionary/gate-fidelity" className="text-quantum hover:underline">Dictionary: gate fidelity</Link></li>
          <li><Link href="/dictionary/cross-entropy-benchmarking" className="text-quantum hover:underline">Dictionary: cross-entropy benchmarking</Link></li>
          <li><Link href="/dictionary/t1-t2-times" className="text-quantum hover:underline">Dictionary: T1 and T2 times</Link></li>
          <li><Link href="/future/benchmarking-verification-future" className="text-quantum hover:underline">Future: benchmarking and verification</Link></li>
          <li><Link href="/research/divincenzo-physical-implementation-2000" className="text-quantum hover:underline">Research: DiVincenzo, 2000</Link></li>
          <li><Link href="/pulse-calibration-lab" className="text-quantum hover:underline">Pulse Calibration Lab</Link></li>
          <li><Link href="/decoherence-t1-t2-lab" className="text-quantum hover:underline">Decoherence T1 and T2 Lab</Link></li>
          <li><Link href="/transmon-lab" className="text-quantum hover:underline">Transmon Qubit Lab</Link></li>
          <li><Link href="/spin-qubit-lab" className="text-quantum hover:underline">Spin Qubit Lab</Link></li>
          <li><Link href="/learn/quantum-error-correction" className="text-quantum hover:underline">Learn: quantum error correction</Link></li>
          <li><Link href="/quantum-noise-lab/measuring-t1-and-t2-experiments" className="text-quantum hover:underline">Measuring T1 and T2 in experiments</Link></li>
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Frequently asked questions</h2>
        <div className="space-y-4">{faq.map((f) => <div key={f.q}><h3 className="text-sm font-semibold text-ink mb-1">{f.q}</h3><p className="text-sm text-ink-muted leading-relaxed">{f.a}</p></div>)}</div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Sources and further reading</h2>
        <ul className="space-y-2 text-sm text-ink-muted">{references.map((r) => <li key={r.label}>{r.href ? <Link href={r.href} className="text-quantum hover:underline">{r.label}</Link> : r.label}. {r.note}</li>)}</ul>
        <p className="text-xs text-ink-soft mt-2">Items marked as cited from memory were written from memory of the original works. Check the originals for exact citations and for exact statements.</p>
      </section>
    </div>
  );
}
