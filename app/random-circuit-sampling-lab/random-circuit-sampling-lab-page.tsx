import Link from "next/link";
import RcsLab from "@/components/RcsLab";
import { DepthTable, NoiseTable, ShortcutTable, MemoryTable } from "@/components/RcsTables";
import { guides, references, RCS_REVIEWED } from "@/lib/content/rcsGuides";
import { randomCircuit, run, probs, gateCounts, memoryBytes } from "@/lib/quantum/rcs";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Random Circuit Sampling Lab: Porter-Thomas statistics, cross-entropy benchmarking, noise and classical simulation | QuantumAtlas",
  description:
    "Simulate random quantum circuits exactly and explore the benchmark behind supremacy claims: Porter-Thomas output statistics, linear cross-entropy benchmarking, the effect of gate noise, classical shortcuts and the memory wall. Honest about what small simulations cannot show. 8 in-depth guides.",
  alternates: { canonical: "/random-circuit-sampling-lab" },
};

const faq = [
  { q: "What is random circuit sampling?", a: "A benchmark in which a quantum device runs a random circuit many times and returns bit strings, and the task is to reproduce the circuit's ideal output distribution. It is designed to be easy for a quantum device and hard to simulate classically at large size." },
  { q: "What is cross-entropy benchmarking?", a: "A score, F = N · average of the ideal probability over the device's samples − 1. It is zero for uniformly random output and close to one for a perfect device on a deep random circuit." },
  { q: "What is the Porter-Thomas distribution?", a: "The exponential distribution of N times the output probabilities, e to the minus x, which deep random circuits approach. It means the output is spread over nearly all bit strings with exponentially varying weight." },
  { q: "Does the lab show a quantum advantage?", a: "No. It simulates up to twelve qubits on your computer, which is easy classically. The task becomes hard only at sizes far beyond what the lab can do." },
  { q: "Is the lab's circuit the one Google used?", a: "No. It is a simplified one-dimensional circuit with CZ gates and three single-qubit gates, chosen so that it can be simulated and checked exactly." },
  { q: "How was the engine checked?", a: "For a fixed six-qubit, eight-layer circuit, the 64 probabilities match an independent NumPy calculation to about 2 × 10⁻¹⁶. The ten-qubit, depth-20 averages match Porter-Thomas values within a few percent." },
  { q: "How well does the product of gate fidelities predict XEB?", a: "In the lab's small circuits it is a rough guide that underestimates the measured score at high noise, for example 0.18 against 0.26 at a 3 percent CZ error. For large circuits it is expected to be better, as I recall, but I have not tested that." },
  { q: "Can crude classical shortcuts earn a good score?", a: "Not in these circuits. Deleting 10 percent of the CZ gates drops the score from 1.10 to 0.075. More refined classical methods are a separate matter, covered in the guide on classical simulation." },
  { q: "Why does noise matter for the hardness argument?", a: "Theory suggests that with constant noise per gate, large circuits become classically easy. This site has a page on a 2023 paper making that argument, and I describe it as I recall it." },
  { q: "How many samples does a benchmark need?", a: "The standard error falls roughly as one over the square root of the number of samples. A score of 0.002 needs millions of samples to be measured well." },
  { q: "Is random circuit sampling useful?", a: "No known use. It is a test of whether hardware can do something that classical simulation cannot match, not a solution to a problem anyone has." },
  { q: "Where can I read the original work?", a: "The sources list gives the 2019 experiment, the proposal paper, the noisy-circuit analysis and a tensor-network response, with the site's own research pages linked where they exist." },
];

const terms: [string, string][] = [
  ["Random circuit", "A circuit built from randomly chosen single-qubit gates alternating with fixed entangling gates, layer after layer."],
  ["Layer or cycle", "One round of single-qubit gates plus one round of two-qubit gates."],
  ["Depth", "The number of layers."],
  ["Sampling", "Producing random bit strings that follow the circuit's output distribution, rather than one fixed answer."],
  ["Porter-Thomas", "The exponential distribution that scaled output probabilities approach for deep random circuits."],
  ["Anti-concentration", "The property that probability is spread over most outcomes and not piled on a few."],
  ["Linear XEB", "Cross-entropy benchmarking score: N times the average ideal probability of the samples, minus one."],
  ["Fidelity", "Here, the XEB score used as a proxy for how close the device is to the ideal circuit."],
  ["State vector", "The list of 2 to the n amplitudes that describe n qubits. Storing it takes memory that doubles per qubit."],
  ["Tensor network", "A way of storing a circuit as small connected pieces, efficient when entanglement is limited."],
  ["Spoofing", "A classical method that produces samples scoring well on the benchmark without simulating the circuit exactly."],
  ["Digital error model", "The simple prediction that the circuit score is the product of the fidelities of all gates."],
];

const myths: [string, string][] = [
  ["A supremacy experiment proves quantum computers are better than classical ones.", "It shows a device did a specific task, and compares it with the best known classical method at the time. That is a narrower claim, and the baseline moves."],
  ["The score of a large experiment is a measured fidelity of the state.", "It is a cross-entropy score that stands in for fidelity under a noise model, and for the largest circuits it is inferred from smaller ones."],
  ["A tiny score means the experiment failed.", "A score of a fraction of a percent is expected for large noisy circuits. It is a real signal if enough samples were taken."],
  ["Classical simulations of part of an experiment show it was fake.", "They change the classical baseline. The hardware achievement and the classical result can both stand."],
  ["Random means structureless, so anything can be simulated by guessing.", "Random circuits scramble quickly, and a single deleted gate destroys most of the score in the lab's circuits."],
  ["More qubits always means harder to simulate.", "The cost depends on entanglement and noise as well. Shallow or very noisy circuits can be simulated at large qubit numbers."],
  ["The task has a use that the experiment demonstrated.", "No use for the output of random circuit sampling is known."],
];

const checks = [
  "How many qubits and layers, and in what geometry?",
  "What score was reached, with how many samples and what statistical error?",
  "How was the score verified, and on circuits of what size?",
  "Does the score agree with the product of the reported gate fidelities?",
  "What classical method was the comparison, how much effort did the classical side get, and what has been published since?",
  "Is the claimed noise level in the regime where noisy-circuit theory says classical algorithms exist?",
];

export default function Page() {
  const c = randomCircuit(8, 12, 5), g = gateCounts(c), p = probs(run(c)), N = 256;
  const coll = N * p.reduce((a, x) => a + x * x, 0);
  const ex = [
    { q: "How many amplitudes does a 53-qubit state vector have, and how much memory at 16 bytes each?", a: `2 to the 53 is about ${Math.pow(2, 53).toExponential(2)} amplitudes, which is about ${(memoryBytes(53) / 1e15).toFixed(0)} petabytes. This is this page's arithmetic.` },
    { q: "What is the XEB of a device that outputs uniformly random bits?", a: "Zero, for any circuit. The average of N times the ideal probability over a uniform bit string is one." },
    { q: "For the lab's eight-qubit, twelve-layer circuit, how many gates are there?", a: `${g.one} one-qubit gates and ${g.two} CZ gates.` },
    { q: "With a CZ error of 0.6 percent and one-qubit error of 0.12 percent, what does the product of gate fidelities give for that circuit?", a: "About 0.69, from (0.9988)^96 × (0.994)^42." },
    { q: "What is N · Σp² for a Porter-Thomas distribution at eight qubits?", a: "2N/(N+1) = 512/257, about 1.992. A single circuit at seed 5 here gives " + coll.toFixed(2) + ", which shows the scatter between circuits." },
    { q: "Roughly how many samples are needed to measure a score near 0.002 to a standard error of 0.0004?", a: "About six million, from 1 over root M equal to 0.0004. This is an order-of-magnitude estimate." },
    { q: "What does the lab's table say about deleting 10 percent of the CZ gates?", a: "The score drops from about 1.10 to about 0.075, so crude shortcuts of that kind do not work in these circuits." },
    { q: "Why can noise make classical simulation easier?", a: "Errors reduce long-range correlations, so large circuits behave like collections of smaller ones. Theory for this exists, and I describe it as I recall." },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Random Circuit Sampling Lab", url: `${SITE_URL}/random-circuit-sampling-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Random Circuit Sampling Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Random Circuit Sampling Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        Random circuit sampling is the benchmark behind the best-known quantum supremacy and advantage claims. A quantum device runs a randomly generated circuit, layer after layer of random single-qubit gates and entangling gates, and returns bit strings. The ideal output follows a statistical pattern that is easy to state and, for large circuits, believed to be very hard for a classical computer to reproduce. The task has no use of its own. Its value is as a test of whether hardware can do something that classical simulation cannot easily match.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab simulates the circuits exactly on up to twelve qubits so that you can see every piece of the argument. You can watch the output probabilities settle into the Porter-Thomas shape as depth grows, compute the cross-entropy score for noisy and ideal devices, check how fast the score falls with gate errors, test crude classical shortcuts and see how memory and time grow with the number of qubits.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it cannot show is a quantum advantage, because everything in it is easy to simulate. The claims about large devices rest on circuits that cannot be simulated exactly, on inference from smaller circuits, and on classical cost estimates that have been contested and revised. The guides set out that structure so that you can read a claim critically without having to take either side.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {RCS_REVIEWED}. New to this? Open the first tab and compare depth 2 with depth 20 at ten qubits, then go to the XEB tab and raise the error rate.</p>

      <RcsLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Circuit tab: set 10 qubits and depth 2. The histogram of N·p is far from the curve. Raise the depth to 20 and watch it settle onto e⁻ˣ.</li>
            <li>Read N · Σp² and the entropy deficit and compare with the Porter-Thomas values 2 and 0.423.</li>
            <li>XEB tab: 8 qubits, 12 layers, error 0.6 percent. Run, then raise the error to 3 percent and compare measured and predicted scores.</li>
            <li>Shortcuts tab: delete a fraction of the CZ gates and watch the score collapse. Then sample the ideal circuit and see how the spread falls with the number of samples.</li>
            <li>Memory tab: run the timing, then read the memory table for 30, 50 and 53 qubits.</li>
            <li>Read the guide on classical simulation, then the guide on what the claims show.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It simulates the full state vector exactly for 4 to 12 qubits and up to 24 layers. A fixed six-qubit circuit matches an independent NumPy calculation to about 2 × 10⁻¹⁶.</li>
            <li>The circuit is a one-dimensional chain with the gates √X, √Y, √W and CZ. The Google experiment, as I recall, used a two-dimensional layout and a different entangling gate. This is a teaching version.</li>
            <li>Noise is random Pauli errors after each gate. Readout error, leakage, crosstalk and correlated noise are not modelled.</li>
            <li>The noisy distribution is averaged over 120 or 150 random error patterns, so the measured scores have some statistical scatter.</li>
            <li>The shortcut tests delete entangling gates at random and then compute the exact score of the resulting distribution. They are crude, and cleverer methods exist.</li>
            <li>The memory and time results are arithmetic and a browser timing that depends on your machine.</li>
            <li>The product-of-fidelities formula is tested only on small circuits. Whether it holds for large circuits is cited from memory and untested here.</li>
            <li>No claim is made about any published experiment beyond pointing to the site pages.</li>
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
          {myths.map(([m, c2]) => <div key={m} className="rounded-xl border border-line bg-surface p-4"><p className="text-sm font-semibold text-ink">{m}</p><p className="text-sm text-ink-muted mt-1 leading-relaxed">{c2}</p></div>)}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any random circuit sampling claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab. The noise table averages 3 circuits with 150 noisy runs each and takes a fraction of a second to build.</p>
        <div className="space-y-6"><DepthTable /><NoiseTable /><ShortcutTable /><MemoryTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g2) => (
            <Link key={g2.slug} href={`/random-circuit-sampling-lab/${g2.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/algorithms/quantum-supremacy-sampling" className="text-quantum hover:underline">Algorithms: quantum supremacy sampling</Link></li>
          <li><Link href="/dictionary/random-circuit-sampling" className="text-quantum hover:underline">Dictionary: random circuit sampling</Link></li>
          <li><Link href="/dictionary/quantum-supremacy" className="text-quantum hover:underline">Dictionary: quantum supremacy</Link></li>
          <li><Link href="/research/arute-quantum-supremacy-2019" className="text-quantum hover:underline">Research: Arute et al., 2019</Link></li>
          <li><Link href="/research/boixo-characterizing-supremacy-2018" className="text-quantum hover:underline">Research: Boixo et al., 2018</Link></li>
          <li><Link href="/research/aharonov-noisy-random-circuit-sampling-2023" className="text-quantum hover:underline">Research: noisy random circuit sampling</Link></li>
          <li><Link href="/hype-cycle/random-circuit-sampling-advantage" className="text-quantum hover:underline">Hype cycle: random circuit sampling</Link></li>
          <li><Link href="/myths/quantum-supremacy-means-better-than-classical" className="text-quantum hover:underline">Myth: supremacy means better than classical</Link></li>
          <li><Link href="/boson-sampling-lab" className="text-quantum hover:underline">Boson Sampling Lab</Link></li>
          <li><Link href="/future/quantum-advantage-2030-future" className="text-quantum hover:underline">Quantum advantage in 2030?</Link></li>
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
