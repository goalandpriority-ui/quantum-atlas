import Link from "next/link";
import AnnealingLab from "@/components/AnnealingLab";
import { ProblemTable, SuccessTable, SATable, ScalingTable } from "@/components/AnnealingTables";
import { guides, references, ANNEAL_REVIEWED } from "@/lib/content/annealingGuides";
import { PRESETS, RING5_UNWEIGHTED, bruteForce } from "@/lib/quantum/annealing";
import { SITE_URL, SITE_NAME } from "@/lib/siteInfo";

export const metadata = {
  title: "Quantum Annealing Lab: Ising energies, the minimum gap, anneal time and simulated annealing | QuantumAtlas",
  description:
    "Simulate quantum annealing exactly on small Ising and Max-Cut problems: energy levels and the minimum gap, success probability against anneal time, a classical simulated-annealing comparison, and gap statistics of random instances. Honest about what small simulations cannot show. 8 in-depth guides.",
  alternates: { canonical: "/quantum-annealing-lab" },
};

const faq = [
  { q: "What is quantum annealing?", a: "A heuristic for finding low-energy configurations of an Ising problem. The system starts in the ground state of a simple transverse-field Hamiltonian and the Hamiltonian is changed slowly until only the problem energy remains. If the change is slow enough and the gap stays open, the system ends in the ground state, which encodes the answer." },
  { q: "What is the minimum gap?", a: "The smallest distance between the lowest two energy levels, over the whole sweep. It is the main quantity in the adiabatic condition: a small minimum gap means the sweep must be slow." },
  { q: "Does the lab predict how a real annealer performs?", a: "No. It simulates a closed, noiseless system of up to six spins with a linear schedule and dimensionless time. Real devices are open systems with noise, limited connectivity, embedding overhead and calibrated schedules." },
  { q: "Is one over gap squared the anneal time?", a: "It is a rough scale. In the lab the time to reach 90 percent success is between about 2 and 6 times that figure, and the ratio changes from problem to problem." },
  { q: "Why does the unweighted five-cycle succeed so fast?", a: "It has ten lowest-energy configurations out of 32, so almost any outcome near the bottom counts as a correct answer. Success means the probability of any of them." },
  { q: "Does quantum annealing beat simulated annealing?", a: "The lab does not show that. Both solve six-spin problems trivially, the costs are measured in different units and the simulated-annealing schedule is untuned. Careful hardware benchmarks are a separate and contested literature." },
  { q: "What does stoquastic mean?", a: "A Hamiltonian whose off-diagonal elements in a chosen basis are zero or negative. The lab's Hamiltonian is stoquastic, so its ground state has non-negative amplitudes, which I checked on the lab's problems." },
  { q: "Why does the lab treat flip symmetry specially?", a: "Without local fields, reversing every spin leaves the energy unchanged. The starting state is even under that reversal, so only the even sector is reachable, and the gap that matters is within it." },
  { q: "How accurate is the simulation?", a: "The engine uses second-order split steps. For the unweighted five-cycle and the five-spin chain with fields it agrees with an independent SciPy matrix-exponential calculation to within about 10⁻⁴ or better. Other presets use the same code and were not separately cross-checked." },
  { q: "Why are some random instances very hard?", a: "In the lab's samples, every instance that failed to reach 90 percent has two configurations of nearly equal energy, so telling them apart takes a very long sweep." },
  { q: "Can I enter my own problem?", a: "Not in this version. The engine accepts any small Ising problem, and the last guide shows how to build one in Python." },
  { q: "Where can I read the original work?", a: "The sources list gives the Kadowaki and Nishimori paper, the early superconducting annealer paper, the adiabatic-computation papers and a benchmarking study. Items cited from memory are marked." },
];

const terms: [string, string][] = [
  ["Ising problem", "An energy built from spins that are plus or minus one, with a field on each spin and a coupling between pairs. The task is to find the lowest-energy configuration."],
  ["Ground state", "The lowest-energy state. For the problem term alone it is the answer. For the full Hamiltonian it changes as the sweep proceeds."],
  ["Transverse field", "The driver term, minus the sum of X operators. It creates superposition and lets the state change between configurations."],
  ["Schedule", "The rule that sets how the weights of the driver and problem terms change with time. The lab uses a straight line from the driver to the problem."],
  ["Adiabatic", "Changing slowly enough that a system stays in its instantaneous ground state."],
  ["Gap", "The energy difference between the lowest level and the next one. The smallest value along the sweep is the minimum gap."],
  ["Avoided crossing", "A place where two levels approach and repel instead of crossing. Often where the minimum gap occurs."],
  ["Degenerate", "Having several states with the same energy. A degenerate problem has several equally good answers."],
  ["Stoquastic", "A Hamiltonian with no positive off-diagonal elements in the working basis, so its ground state needs no negative amplitudes."],
  ["Success probability", "The chance that one measurement at the end returns a lowest-energy configuration."],
  ["Embedding", "Mapping a logical problem onto the connections that a real chip has, often by chaining several physical qubits to represent one variable."],
  ["Simulated annealing", "A classical heuristic that flips spins at random and accepts uphill moves with a probability that falls as the temperature is lowered."],
];

const myths: [string, string][] = [
  ["Quantum annealing tries every answer at once and picks the best.", "The state is a superposition, but a measurement returns one configuration. Success depends on how much amplitude the evolution has put on the lowest-energy states at the end, which is what the success table reports."],
  ["A slower anneal always works.", "In the closed model it does when the gap stays open. Real devices lose coherence and exchange energy with their surroundings, so very long anneals do not behave like the ideal limit."],
  ["Annealing solves hard problems quickly.", "The time depends on the minimum gap, which for hard families may be exponentially small. The lab's small samples cannot tell either way, and the literature is unsettled."],
  ["More qubits on a chip means bigger problems.", "Dense problems need chains of physical qubits for one logical variable, so the usable problem size is much smaller than the qubit count."],
  ["A low energy from hardware shows quantum behaviour.", "Classical thermal methods also find low energies. A quantum claim needs a test that rules those out."],
  ["Quantum annealing and the gate-model computer are the same thing.", "They share physics but not hardware, control or the problems they target. Annealers are restricted to Ising-type problems."],
  ["A small simulation shows how annealing scales.", "Three to six spins cannot reveal a scaling law, and the table of random instances shows scatter of a factor of a hundred in the gap."],
];

const checks = [
  "What was the problem family, and how many variables did it have after embedding, not just before?",
  "What was the classical comparison, how was it tuned, and how long did it run?",
  "What was measured: ground-state probability, best energy found, time to solution, or a quantum-simulation property? Each has a different standard.",
  "How many instances were tested, and how was the instance set chosen?",
  "Were embedding, programming and readout times counted, or only the anneal itself?",
  "Is there evidence that the dynamics were quantum, or could thermal hopping explain the result?",
];

export default function Page() {
  const cyc = PRESETS[0].problem, cycB = bruteForce(cyc), unw = bruteForce(RING5_UNWEIGHTED);
  const ex = [
    { q: "What is the lowest energy of the weighted five-cycle?", a: `${cycB.e0.toFixed(1)}. The total weight is 5.5 and the odd cycle must leave the lightest edge (0.9) uncut, so the cut is 4.6 and E = 0.9 − 4.6 = −3.7.` },
    { q: "How many lowest-energy configurations does the unweighted five-cycle have?", a: `${unw.ground.length}: five choices of the one uncut edge, each with its mirror image.` },
    { q: "What is the classical gap of the weighted five-cycle?", a: `${cycB.gap.toFixed(1)}. Leaving the edge of weight 1.0 uncut gives −3.5, which is 0.2 above −3.7.` },
    { q: "In the even sector of a problem with no local fields, what is the gap at s = 0?", a: "4. The lowest excitation of the driver that is even under flipping every spin needs two flipped qubits, each costing 2. The full-spectrum gap, with one flipped qubit, is 2." },
    { q: "Why does the unweighted five-cycle reach over 90 percent at T = 2?", a: "Ten of the 32 configurations are correct answers, so a state that has moved towards low energy at all has a good chance of landing on one." },
    { q: "For the six-node graph, minimum gap 0.4381 and time to 90 percent 19.8: what is the time times gap squared?", a: "About 3.8, so one over gap squared understates the time by that factor in this case." },
    { q: "Why is the field chain slower than the six-spin glass?", a: "Its minimum gap is 0.131 against 0.851, a ratio of 6.5, and its time to 90 percent is 159 against 8.8." },
    { q: "Why does simulated annealing plateau near 65 percent on the weighted cycle?", a: "With a fixed ramp, runs that freeze into the wrong basin early cannot escape. More sweeps with the same ramp do not fix it, restarts do." },
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebApplication", name: "Quantum Annealing Lab", url: `${SITE_URL}/quantum-annealing-lab`, applicationCategory: "EducationalApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, publisher: { "@type": "Organization", name: SITE_NAME } },
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="text-xs text-ink-soft mb-4"><Link href="/tools" className="hover:underline">Tools</Link> / Quantum Annealing Lab</nav>
      <h1 className="font-serif text-3xl md:text-4xl font-semibold text-ink mb-3">Quantum Annealing Lab</h1>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        Quantum annealing is a way of searching for the lowest-energy configuration of a problem written as an Ising energy: a set of spins, each pointing up or down, with fields on single spins and couplings between pairs. The method starts every spin in an equal superposition, which is easy to prepare, and then slowly changes the Hamiltonian until only the problem energy is left. If the change is slow enough, the state follows the lowest energy level and ends on the answer. Whether it is slow enough depends on how close the lowest two levels come to each other along the way.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        This lab lets you watch that happen on problems small enough to simulate exactly: five or six spins, with the full set of energy levels and the full state vector available at every moment. You can see the levels approach and separate, run the sweep for different total times and read off the probability of finding a correct answer, and compare with a classical simulated-annealing routine. A last tab draws random problems and shows how widely the minimum gap varies from instance to instance.
      </p>
      <p className="text-ink-muted max-w-3xl mb-3 leading-relaxed">
        The honest limits are as important as the features. The simulation is a closed, noiseless system with dimensionless time. Real annealing machines are open systems with noise, a thermal environment, limited connectivity and calibrated schedules, and they run problems with thousands of variables that no exact simulation can touch. So the lab teaches the mechanism, the role of the gap and the shape of a fair comparison. It does not tell you how fast, accurate or advantageous any real machine is.
      </p>
      <p className="text-xs text-ink-soft mb-8">Reviewed {ANNEAL_REVIEWED}. New to this? Open the first tab with the six-spin glass, drag the schedule position, then go to the second tab and compare the weighted five-cycle with the chain that has local fields.</p>

      <AnnealingLab />

      <section className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">A five-minute path</h2>
          <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>Spectrum tab, six-spin glass: drag the schedule position from 0 to 1 and watch the lowest two levels. Note the gap at the start and the closest approach near s = 0.6.</li>
            <li>Switch to the weighted five-cycle. The closest approach is now near the end of the sweep, at 0.925, and the gap is smaller.</li>
            <li>Run tab, weighted six-node graph: set T to 5, 20 and 80 and watch the success probability climb, and look at how the population on the answer rises late in the sweep.</li>
            <li>Same tab, chain with local fields: even at T = 160 the success is about 90 percent. Its gap is the smallest of the field problems.</li>
            <li>Simulated annealing tab: run the six-node graph and notice how the success grows with the number of sweeps. Then read the warning about comparing the two.</li>
            <li>Gap scaling tab: run the random instances and look at the spread, not the trend.</li>
            <li>Read the guide on the minimum gap, then the guide on fair comparison.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-serif text-xl font-semibold text-ink mb-3">What the lab does and does not do</h2>
          <ul className="list-disc pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">
            <li>It integrates the Schrödinger equation exactly for up to six spins, with second-order split steps. For the unweighted five-cycle and the five-spin chain with fields it agrees with an independent SciPy matrix-exponential calculation, and the field chain's minimum gap agrees to six digits. The other presets use the same code and were not cross-checked one by one.</li>
            <li>The Hamiltonian is H(s) = −(1 − s) ΣX + s H_P with a linear schedule and dimensionless time. Real machines use physical units and tabulated schedules, and none of that is modelled.</li>
            <li>There is no noise, no temperature, no decoherence and no control error. It cannot predict hardware accuracy.</li>
            <li>There is no embedding step. Variables are logical spins, and a real run would need chains of qubits for dense problems.</li>
            <li>The gap scan uses 41 points, and for problems without local fields only the even sector that the starting state can reach.</li>
            <li>The simulated-annealing routine is a plain fixed-ramp Metropolis loop that I wrote for this page and have not cross-checked against another implementation. It is untuned and weak, so no winner is implied.</li>
            <li>The random-instance table has twelve problems at each of three sizes. It shows spread, not a scaling law.</li>
            <li>Problems are fixed presets in this version. You cannot enter your own.</li>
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
        <h2 className="font-serif text-xl font-semibold text-ink mb-3">Six questions to ask of any quantum annealing claim</h2>
        <ol className="list-decimal pl-5 text-sm text-ink-muted space-y-2 leading-relaxed">{checks.map((c) => <li key={c}>{c}</li>)}</ol>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-2">Reference tables</h2>
        <p className="text-sm text-ink-muted max-w-3xl mb-3">Computed by the same code as the lab. The problem and scaling tables take a second or two to build. The lowest-energy count in the first table counts a configuration and its mirror image separately.</p>
        <div className="space-y-6"><ProblemTable /><SuccessTable /><SATable /><ScalingTable /></div>
      </section>

      <section className="mt-10">
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Eight guides</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {guides.map((g) => (
            <Link key={g.slug} href={`/quantum-annealing-lab/${g.slug}`} className="rounded-xl border border-line bg-surface p-4 hover:border-quantum">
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
          <li><Link href="/algorithms/quantum-annealing" className="text-quantum hover:underline">Algorithms: quantum annealing</Link></li>
          <li><Link href="/hardware/dwave-advantage2" className="text-quantum hover:underline">Hardware: D-Wave Advantage2</Link></li>
          <li><Link href="/dictionary/quantum-annealing" className="text-quantum hover:underline">Dictionary: quantum annealing</Link></li>
          <li><Link href="/research/kadowaki-nishimori-quantum-annealing-1998" className="text-quantum hover:underline">Research: Kadowaki and Nishimori, 1998</Link></li>
          <li><Link href="/research/johnson-quantum-annealing-manufactured-spins-2011" className="text-quantum hover:underline">Research: quantum annealing with manufactured spins</Link></li>
          <li><Link href="/hype-cycle/quantum-annealing" className="text-quantum hover:underline">Hype cycle: quantum annealing</Link></li>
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
