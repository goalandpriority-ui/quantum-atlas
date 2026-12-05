import Link from "next/link";
import QuantumVolumeLab from "@/components/QuantumVolumeLab";
import { ModelTable, NoiseTable, StatsTable, ScaleTable } from "@/components/QuantumVolumeTables";
import { guides, references, QV_REVIEWED } from "@/lib/content/qvGuides";
import { meanHop, sweepHop, qFromInfidelity, blocksFor, hopEstimate, passTest, PT_HEAVY } from "@/lib/quantum/qv";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Quantum Volume Lab: model circuits, heavy outputs, noise and the pass test | QuantumAtlas",
  description:
    "Explore the quantum volume test: random square circuits, heavy outputs above the median, how noise lowers the heavy output probability, the two-thirds pass criterion with its statistical margin, and the largest size that passes. Honest about what one number cannot tell you. 8 in-depth guides.",
  alternates: { canonical: "/quantum-volume-lab" },
};

const faq = [
  { q: "What is quantum volume?", a: "A single number, 2 to the power n, where n is the largest size of random square circuit (n qubits, n layers) that a device runs well enough to pass a statistical test. It is meant to combine the number of qubits, the gate quality, the connectivity and the compiler." },
  { q: "What is a heavy output?", a: "A bit string that the ideal circuit produces with a probability above the median of all 2^n probabilities. Half of the strings are heavy. A perfect device lands on one about 85 percent of the time for large circuits, and a device that outputs pure noise lands on one half of the time." },
  { q: "What is the pass criterion?", a: "The heavy output probability, measured over many random circuits, less a margin for statistics, must be above two thirds. The lab uses two binomial standard errors over the total number of shots, which is a simplification of the published treatment." },
  { q: "Where does 0.85 come from?", a: "For large random circuits the ideal probabilities follow an exponential distribution. The weight above its median is (1 + ln 2)/2, which is 0.8466. Small circuits give different values, 0.79 at two qubits and about 0.84 to 0.86 at three to five in the lab." },
  { q: "How is the noise modelled?", a: "After each two-qubit block, the pair is replaced by the maximally mixed state with probability q, which gives an average infidelity of r = 3q/4 per block. A readout flip on each qubit can be added. The full density matrix is simulated." },
  { q: "Is the error per block the error of a native gate?", a: "No. A random block is built from native gates, and I recall that it takes up to three two-qubit gates. To first order the error of a block is about three times that of the native gate, ignoring single-qubit errors." },
  { q: "Why do some sizes tolerate more error than smaller ones?", a: "The number of blocks goes 2, 3, 8, 10, 18 for n = 2 to 6 and the ideal signal is smaller at two qubits. In the lab, three qubits tolerate an infidelity of about 0.26 per block and two qubits about 0.17." },
  { q: "Why does the margin matter?", a: "A device near its limit passes only part of the time. In the lab's repeated runs at four qubits, the pass rate was 100 percent at r = 0.06, 42 percent at 0.075 and 2 percent at 0.09." },
  { q: "Does the test need a classical computer?", a: "Yes. The heavy outputs come from the ideal probabilities, which need 2^n amplitudes. This limits the test to sizes a classical computer can handle." },
  { q: "Does a high volume mean a useful computer?", a: "Not by itself. The circuits are random, and a useful algorithm has structure. The volume says nothing about error-corrected computing." },
  { q: "Does the lab simulate a real device?", a: "No. It has all-to-all connectivity, depolarizing noise only, perfect single-qubit gates and up to six qubits. It quotes no device numbers." },
  { q: "How accurate is the engine?", a: "For a fixed circuit it matches an independent NumPy density-matrix calculation to about 10 digits. Averages over random circuits match a second implementation within sampling error." },
];

const terms: [string, string][] = [
  ["Model circuit", "A random circuit with n qubits and n layers, each layer pairing the qubits at random and applying a random two-qubit unitary to each pair."],
  ["Block", "One random two-qubit unitary in the circuit."],
  ["Heavy output", "A bit string whose ideal probability is above the median."],
  ["Heavy output probability", "The probability that a device's output is a heavy output."],
  ["Porter-Thomas distribution", "The exponential shape of the ideal probabilities for large random circuits."],
  ["Pass criterion", "The measured heavy output probability less two standard errors must be above two thirds."],
  ["Quantum volume", "Two to the power of the largest size that passes."],
  ["Pair depolarizing", "The lab's noise: the pair of qubits is replaced by the maximally mixed state with some probability after each block."],
  ["Average infidelity", "One minus the average fidelity of a noisy operation, here per block."],
  ["Connectivity", "Which pairs of qubits can interact directly."],
  ["SWAP", "A gate that exchanges two qubits, built from three CNOT gates, used to bring distant qubits together."],
  ["Compiler", "The software that turns the model circuit into native gates, and which the test allows to optimise."],
];

const myths: [string, string][] = [
  ["Quantum volume is the number of qubits.", "It is 2 to the power of the largest size that passes, and it depends on gate quality and connectivity."],
  ["A higher volume means a better computer for every task.", "It means better on this family of random circuits. Structured algorithms can behave differently."],
  ["Gate error alone sets the volume.", "Connectivity, compilation, crosstalk and readout also matter, and the lab models only an error per block."],
  ["A pass is a sharp yes or no.", "Near the limit a device passes only part of the time. The lab shows 42 percent at one setting."],
  ["The error per block is the native gate error.", "A block is built from up to about three native two-qubit gates, plus single-qubit gates."],
  ["The test works for any number of qubits.", "It needs a classical calculation of the ideal outputs, so it is limited by what a classical computer can do."],
  ["The lab's numbers are device numbers.", "They are model results for an idealised machine."],
];

const checks = [
  "What sizes were tested, and which passed and failed?",
  "How many circuits and how many shots were used, and how was the confidence interval found?",
  "Which qubits were used, and what was the connectivity?",
  "What compiler was used and what optimisations were allowed?",
  "Was the result repeated, and how often did it pass?",
  "Were gate errors measured separately, for example by randomized benchmarking?",
];

export default function Page() {
  const mh = (n: number, r: number) => meanHop(n, 100, 31, qFromInfidelity(r), 0);
  const a4 = mh(4, 0.05), a5 = mh(5, 0.05);
  const ex = [
    { q: "How many outputs does a 4-qubit model circuit have, and how many are heavy?", a: "16 outputs and 8 heavy ones, since the median splits the set in half." },
    { q: "How many two-qubit blocks does the lab's model circuit have for n = 5?", a: `${blocksFor(5)}, which is 2 pairs in each of 5 layers.` },
    { q: "What does the large-circuit theory give for the ideal heavy output probability?", a: `(1 + ln 2)/2 = ${PT_HEAVY.toFixed(4)}.` },
    { q: "What is the average infidelity of a block when the pair is depolarized with probability q = 0.04?", a: `3q/4 = ${(0.75 * 0.04).toFixed(3)}.` },
    { q: "With r = 0.05 per block, what is the mean heavy output probability for four qubits, from 100 circuits in the engine?", a: `${a4.noisy.toFixed(3)}, against an ideal ${a4.ideal.toFixed(3)}. It is above two thirds.` },
    { q: "And for five qubits?", a: `${a5.noisy.toFixed(3)}, against an ideal ${a5.ideal.toFixed(3)}, which is a little lower.` },
    { q: "The crude estimate 1/2 + (ideal − 1/2)(1 − q)^G for n = 4, r = 0.05. What does it give with the engine's ideal value?", a: `${hopEstimate(a4.ideal, qFromInfidelity(0.05), blocksFor(4)).toFixed(3)}, which is below the exact ${a4.noisy.toFixed(3)}.` },
    { q: "A device shows a heavy fraction of 0.700 over 10,000 shots. Does it pass?", a: `The lower end is ${passTest(0.7, 10000).lower.toFixed(3)}, above 0.667, so yes.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Quantum Volume Lab", url: `${SITE_URL}/quantum-volume-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Quantum Volume Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Volume Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        How do you compare quantum computers that differ in size, gate quality and wiring? Counting qubits is not enough, because a device with many noisy qubits can do less than one with fewer good ones. Quantum volume asks one practical question instead: what is the largest random circuit, with as many layers as qubits, that the machine runs well enough to be told apart from guessing? The circuits are random so that no device can be tuned to them, and the answer is reported as 2 to the power of that size.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab simulates the test for up to six qubits. You can look at one random circuit and its heavy outputs, the strings that the ideal circuit favours, and watch the noise flatten the distribution. You can see how the heavy output probability falls with the error of each two-qubit block and with the size of the circuit, and why a device must stay above two thirds with a margin for statistics. A last tab finds the largest size that passes for a chosen error, and compares the exact result with a crude estimate. Every number comes from one engine, checked against an independent calculation.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it cannot show is a real machine. The lab has all-to-all connectivity, one kind of noise, perfect single-qubit gates and at most six qubits. The error per block is not the error of a native gate, and the guides explain how far apart the two are. The lab quotes no device volumes, and for those you should use the papers and the vendors' own reports, read with the questions on this page.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {QV_REVIEWED}. New to this? Open the first tab and raise the error per block while watching the heavy output probability, then go to the last tab and set the infidelity to 0.05 and then 0.08 to see the largest passing size change.</p>

      <QuantumVolumeLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>One circuit tab: set n = 4 and r near zero. The noisy curve lies on the ideal one. Raise r and watch it flatten towards the dashed median.</li>
            <li>Read the heavy output probability of the circuit. Press the new-circuit button several times and see that single circuits scatter around the mean.</li>
            <li>Noise tab: compare n = 3, 4 and 5. At r = 0.05 the four-qubit mean is about 0.73 and the five-qubit mean about 0.71.</li>
            <li>Find where each curve crosses the dotted two-thirds line.</li>
            <li>Pass or fail tab: set 50 circuits and 100 shots and press the new-experiment button, then raise the shots to 1,000 and see the lower bound move up.</li>
            <li>Last tab: set r = 0.05, then 0.08, and read the largest passing size and the volume.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>The random circuits, the density-matrix simulation and the heavy output probabilities match an independent NumPy calculation for a fixed circuit to about 10 digits, and agree on averages with a second implementation that uses SciPy for the random unitaries.</li>
            <li>The definition of the test follows the Cross et al. paper as I recall it, and the lab states where it simplifies, namely the standard error.</li>
            <li>The value (1 + ln 2)/2 for large circuits, the relation r = 3q/4, the rough estimate with (1 − q)^G and the cost of a block in native gates are standard or my own derivations, labelled in the guides.</li>
            <li>Observations such as the pass rates near the threshold come from the lab's own repeated runs, with 60 repetitions, and are not claims about devices.</li>
            <li>There is no limited connectivity, crosstalk, leakage, coherent error, gate-dependent noise or compiler.</li>
            <li>Six-qubit results use only a few circuits, and are noisier than the rest.</li>
            <li>No claim is made about the volume of any named device.</li>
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
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any quantum-volume claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab, so they agree with it. All spins are ideal, with square pulses, and the only noise is the quasi-static noise named in each caption.</p>
        <div className="space-y-6"><ModelTable /><NoiseTable /><StatsTable /><ScaleTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g2) => (
            <Link key={g2.slug} href={`/quantum-volume-lab/${g2.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/dictionary/quantum-volume" className="text-quantum hover:underline">Dictionary: quantum volume</Link></li>
          <li><Link href="/dictionary/random-circuit-sampling" className="text-quantum hover:underline">Dictionary: random circuit sampling</Link></li>
          <li><Link href="/dictionary/cross-entropy-benchmarking" className="text-quantum hover:underline">Dictionary: cross-entropy benchmarking</Link></li>
          <li><Link href="/dictionary/gate-fidelity" className="text-quantum hover:underline">Dictionary: gate fidelity</Link></li>
          <li><Link href="/dictionary/nisq" className="text-quantum hover:underline">Dictionary: NISQ</Link></li>
          <li><Link href="/future/benchmarking-verification-future" className="text-quantum hover:underline">Future: benchmarking and verification</Link></li>
          <li><Link href="/research/cross-quantum-volume-2019" className="text-quantum hover:underline">Research: Cross et al., quantum volume, 2019</Link></li>
          <li><Link href="/randomized-benchmarking-lab" className="text-quantum hover:underline">Randomized Benchmarking Lab</Link></li>
          <li><Link href="/random-circuit-sampling-lab" className="text-quantum hover:underline">Random Circuit Sampling Lab</Link></li>
          <li><Link href="/pulse-calibration-lab" className="text-quantum hover:underline">Pulse Calibration Lab</Link></li>
          <li><Link href="/transmon-lab" className="text-quantum hover:underline">Transmon Qubit Lab</Link></li>
          <li><Link href="/learn/quantum-error-correction" className="text-quantum hover:underline">Learn: quantum error correction</Link></li>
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
