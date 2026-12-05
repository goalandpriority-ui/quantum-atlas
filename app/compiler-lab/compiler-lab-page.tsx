import Link from "next/link";
import CompilerLab from "@/components/CompilerLab";
import { GateTable, OptimizeTable, RouteTable, SuccessTable } from "@/components/CompilerTables";
import { guides, references, QC_REVIEWED } from "@/lib/content/compilerGuides";
import { benchmark, compile, successEstimate } from "@/lib/quantum/qc";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Quantum Compiler Lab: native gates, optimization, routing and success | QuantumAtlas",
  description:
    "Compile small circuits to the native gates rz, sx and cx, merge and cancel gates, route them onto a line, ring or star coupling map with SWAPs, search layouts, and see how gate counts turn into a success estimate. Every compiled circuit is checked against the original. Honest about what a five-qubit compiler can and cannot show. 8 in-depth guides.",
  alternates: { canonical: "/compiler-lab" },
};

const faq = [
  { q: "What does a quantum compiler do?", a: "It rewrites a circuit written with convenient gates into the native gates of a device, keeps it within the device's connectivity, and tries to keep the number of noisy operations small. It must not change what the circuit computes." },
  { q: "What is the native gate set in the lab?", a: "rz, sx and cx. Any one-qubit gate becomes at most five of the first two, and every multi-qubit gate becomes cx plus one-qubit gates. It is one common choice and not the only one." },
  { q: "How much does a Toffoli gate cost?", a: "In the lab, 6 cx, 11 rz and 2 sx at level 0, with a depth of 14. The decomposition is the standard one, and I recall that 6 is the least number of cx for a Toffoli without extra qubits, which I did not verify." },
  { q: "Why does a SWAP cost three cx?", a: "Three alternating cx gates exchange the values of two qubits, in the same way that three XOR steps swap two bits. The matrix equals the SWAP exactly in the lab's check." },
  { q: "What is a coupling map?", a: "The list of qubit pairs on which a two-qubit gate can act. The lab offers all-to-all, a line, a ring and a star." },
  { q: "How does the lab know the compiled circuit is correct?", a: "It builds the unitary matrix of both circuits and compares them, up to a global phase and, after routing, the final order of the qubits. The largest difference is about 10 to the minus 15." },
  { q: "What does optimization remove?", a: "Merging one-qubit gates removes one-qubit gates and depth, 51 to 32 on a random four-qubit circuit. Cancelling cx pairs helps after routing. On the unrouted benchmarks it removed no cx." },
  { q: "How much can the layout matter?", a: "For the random five-qubit circuit on a line, the identity layout needs 52 cx and a search of 20 layouts finds 22. For the QFT the gain is smaller, 59 to 53." },
  { q: "How is the success estimate computed?", a: "As (1 − e1) to the number of sx gates times (1 − e2) to the number of cx gates, with rz free. It was within 0.003 of a density-matrix simulation at a 0.5 percent error and within 0.017 at 2 percent, for five four-qubit circuits." },
  { q: "Is the router optimal?", a: "No. It is greedy, moving one qubit along a shortest path for each gate, and it does not look ahead. Its SWAP counts match an independent Python implementation of the same rule, which shows the code is right and not that the rule is good." },
  { q: "Does the lab simulate a real device?", a: "No. It has one error rate for every gate, no decoherence, no crosstalk, bidirectional couplings and at most five qubits." },
  { q: "Is this how Qiskit or tket work?", a: "They use the same ideas at much larger scale with stronger methods. The lab is a small teaching version, and its counts are not their counts." },
];

const terms: [string, string][] = [
  ["Compiler or transpiler", "A program that rewrites a circuit for a particular device without changing what it computes."],
  ["Native gate", "A gate the device can run directly, here rz, sx and cx."],
  ["Decomposition", "Rewriting a gate as a sequence of simpler ones, for example a Toffoli as 6 cx plus one-qubit gates."],
  ["Global phase", "A factor of modulus one on the whole state, which has no physical effect."],
  ["Peephole optimization", "Replacing a short pattern of neighbouring gates by a cheaper equivalent."],
  ["Coupling map", "The graph of qubit pairs that can interact."],
  ["SWAP", "A gate that exchanges two qubits, three cx in the lab."],
  ["Routing", "Inserting SWAPs so that every two-qubit gate acts on a coupled pair."],
  ["Layout", "The assignment of logical qubits to physical qubits at the start."],
  ["Depth", "The number of time steps of the circuit when gates on different qubits run together."],
  ["Success estimate", "The product of the success probabilities of the gates, a rough guide to the chance of an error-free run."],
  ["Equivalence check", "A comparison of the unitary matrices of two circuits, possible only for a few qubits."],
];

const myths: [string, string][] = [
  ["A compiler changes what the algorithm computes.", "It changes only how the circuit is written. The lab checks the matrices agree up to a phase and a qubit relabelling."],
  ["Fewer gates is always better.", "Depth, the kind of gate and which qubits it acts on also matter. On a device where rz is virtual, only the cx and sx count."],
  ["Connectivity is a detail.", "A five-qubit QFT needs 26 cx on an all-to-all device and 59 on a line with the identity layout."],
  ["The identity layout is neutral.", "It is one layout among 120 for five qubits, and for the random circuit on a line it is far from the best, 52 cx against 19."],
  ["The optimizer finds the cheapest circuit.", "The lab's optimizer is local. It found no cx to remove from the QFT or the Toffoli chain."],
  ["The success estimate is the chance of the right answer.", "It is the chance that no gate fails in an independent-error model, and some errors do not change the answer."],
  ["The lab's counts are what Qiskit would give.", "They are the counts of a small greedy compiler and are not those of a production tool."],
];

const checks = [
  "Which native gate set and which coupling map were assumed?",
  "How many two-qubit gates does the compiled circuit have, and how many were added by routing?",
  "Which layout was used, and was it searched or chosen by default?",
  "Was the compiled circuit checked against the original, and how?",
  "Which error rates were used, and are they the same for every qubit?",
  "Are depth and decoherence counted, or only the number of gates?",
];

export default function Page() {
  const q5 = benchmark("qft", 5, 1);
  const t3 = benchmark("toffoli", 3, 1);
  const g5 = benchmark("ghz", 5, 1);
  const r5 = benchmark("random", 5, 1);
  const tof = compile(t3, "all", 0, 1, 3).stats;
  const qAll = compile(q5, "all", 2, 1, 3), qLine = compile(q5, "line", 2, 1, 3);
  const gLine = compile(g5, "line", 2, 1, 3), gStar = compile(g5, "star", 2, 1, 3);
  const rLine1 = compile(r5, "line", 2, 1, 3), rLine20 = compile(r5, "line", 2, 20, 3);
  const ex = [
    { q: "How many cx and sx does a Toffoli gate cost at level 0?", a: `${tof.cx} cx and ${tof.sx} sx, with ${tof.rz} rz.` },
    { q: "A SWAP is three cx. How many cx does it add to a circuit that needs 11 SWAPs?", a: `${3 * 11}, before any cancellation.` },
    { q: "What does the five-qubit QFT cost on an all-to-all device, and on a line with the identity layout?", a: `${qAll.stats.cx} cx and ${qLine.stats.cx} cx, with ${qLine.swaps} SWAPs on the line.` },
    { q: "How many SWAPs does the five-qubit GHZ fan-out need on a line, and on a star?", a: `${gLine.swaps} on the line and ${gStar.swaps} on the star, since every gate of the fan-out already acts on the hub.` },
    { q: "What is the estimated success of the all-to-all QFT at a 1 percent two-qubit error and 0.03 percent one-qubit error?", a: `${successEstimate(qAll.stats, 0.0003, 0.01).toFixed(3)}.` },
    { q: "And on the line with the identity layout?", a: `${successEstimate(qLine.stats, 0.0003, 0.01).toFixed(3)}.` },
    { q: "The random five-qubit circuit on a line: how many cx with one layout and with the best of 20?", a: `${rLine1.stats.cx} and ${rLine20.stats.cx}.` },
    { q: "What does that change in the success estimate?", a: `From ${successEstimate(rLine1.stats, 0.0003, 0.01).toFixed(3)} to ${successEstimate(rLine20.stats, 0.0003, 0.01).toFixed(3)}.` },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Quantum Compiler Lab", url: `${SITE_URL}/compiler-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Quantum Compiler Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Compiler Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        An algorithm is written with convenient gates: a Hadamard, a controlled phase, a Toffoli, a SWAP between any two qubits. A device offers a short list of gates it can run well, and often lets only some pairs of qubits interact. A quantum compiler, also called a transpiler, translates one into the other. It has to keep the operation exactly the same, and it should keep the number of noisy gates small, because on today&apos;s devices every extra two-qubit gate costs fidelity.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab lets you watch that work on circuits of up to five qubits. You can rewrite a gate into the native set rz, sx and cx and read its cost. You can merge one-qubit gates and cancel cx pairs and see how much each saves. You can route a circuit onto a line, a ring or a star with SWAPs, search for a better starting layout, and see how the cost changes. A last tab turns the gate counts into a success estimate at an error rate you choose. Every compiled circuit is compared with the original by building both matrices.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        What it cannot show is a production compiler or a real device. The router is greedy, the layout search is random, the optimizer is local, and the error is one number for every gate, with no decoherence, no crosstalk and no differences between qubits. The counts are those of a small teaching compiler. For what real tools achieve, use their documentation and the papers.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {QC_REVIEWED}. New to this? Open the routing tab, pick the QFT, and compare the all-to-all map with a line. Then go to the success tab and watch how the two curves separate as the error grows.</p>

      <CompilerLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Gate decomposition tab: pick the Toffoli and read the counts. Then pick the SWAP and note that it is three cx and nothing else.</li>
            <li>Check the equivalence line. It should be about 10 to the minus 15, which is rounding error.</li>
            <li>Optimization tab: choose the random circuit and move from level 0 to level 1. The one-qubit gates fall and the cx count does not move.</li>
            <li>Routing tab: choose the QFT on five qubits and switch from all-to-all to a line. Count the SWAPs and the cx.</li>
            <li>Choose the random circuit on a line and slide the layout tries from 1 to 20. The cx count drops by more than half.</li>
            <li>Success tab: raise the two-qubit error to 2 percent and see which circuits fall below one half first.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Every compiled circuit matches the original to about 10 to the minus 15, up to a global phase and the final qubit order. The identities were also checked in NumPy, including 200 random one-qubit unitaries.</li>
            <li>The router&apos;s SWAP counts match an independent Python implementation of the same greedy rule. That shows the code follows the rule and not that the rule is good.</li>
            <li>The success estimate was within 0.003 of a density-matrix simulation at a 0.5 percent error and within 0.017 at 2 percent, on five four-qubit circuits with depolarizing noise.</li>
            <li>The decompositions are standard ones and are not claimed to be the cheapest. Literature is cited from memory.</li>
            <li>There are no per-qubit errors, no decoherence, no directional couplings, no other native gates and no more than five qubits.</li>
            <li>No claim is made about any named compiler or device.</li>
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
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any compilation claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((q) => <li key={q}>{q}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab, so they agree with it. Routing and success tables use five qubits, the benchmark seed 1, a two-qubit error of 1 percent and a one-qubit error of 0.03 percent.</p>
        <div className="space-y-6"><GateTable /><OptimizeTable /><RouteTable /><SuccessTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g2) => (
            <Link key={g2.slug} href={`/compiler-lab/${g2.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/dictionary/transpilation" className="text-quantum hover:underline">Dictionary: transpilation</Link></li>
          <li><Link href="/dictionary/universal-gate-set" className="text-quantum hover:underline">Dictionary: universal gate set</Link></li>
          <li><Link href="/dictionary/nisq" className="text-quantum hover:underline">Dictionary: NISQ</Link></li>
          <li><Link href="/quantum-volume-lab" className="text-quantum hover:underline">Quantum Volume Lab</Link></li>
          <li><Link href="/randomized-benchmarking-lab" className="text-quantum hover:underline">Randomized Benchmarking Lab</Link></li>
          <li><Link href="/tomography-lab" className="text-quantum hover:underline">Quantum Tomography Lab</Link></li>
          <li><Link href="/pulse-calibration-lab" className="text-quantum hover:underline">Pulse Calibration Lab</Link></li>
          <li><Link href="/transmon-lab" className="text-quantum hover:underline">Transmon Lab</Link></li>
          <li><Link href="/trapped-ion-lab" className="text-quantum hover:underline">Trapped-Ion Lab</Link></li>
          <li><Link href="/neutral-atom-lab" className="text-quantum hover:underline">Neutral-Atom Lab</Link></li>
          <li><Link href="/qft-phase-estimation-lab" className="text-quantum hover:underline">QFT and Phase Estimation Lab</Link></li>
          <li><Link href="/future/benchmarking-verification-future" className="text-quantum hover:underline">Future: benchmarking and verification</Link></li>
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
