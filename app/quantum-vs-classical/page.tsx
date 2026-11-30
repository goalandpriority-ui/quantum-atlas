import Link from "next/link";
import ScalingDiagram from "@/components/diagrams/ScalingDiagram";
import SpeedupComparisonDiagram from "@/components/diagrams/SpeedupComparisonDiagram";
import BitQubitCompareDiagram from "@/components/diagrams/BitQubitCompareDiagram";
import StateSpaceCalculator from "@/components/StateSpaceCalculator";
import ProblemFitChecker from "@/components/ProblemFitChecker";

export const metadata = {
  title: "Quantum vs Classical Computing: The Complete Comparison | QuantumAtlas",
  description:
    "A deep, plain-language comparison of quantum and classical computing: bits vs qubits, how speedups really work, complexity classes, algorithms, hardware, real advantage claims, myths, and what it means for you.",
};

export const revalidate = 86400;

const REVIEW = "November 2026";

const toc = [
  ["quick-answer", "The short answer"],
  ["information", "Bits vs qubits"],
  ["logic", "Gates and circuits"],
  ["speedup", "Where a speedup comes from"],
  ["complexity", "Complexity classes"],
  ["comparison", "Side-by-side table"],
  ["algorithms", "Algorithms and their speedups"],
  ["hardware", "Hardware reality"],
  ["advantage", "Advantage claims so far"],
  ["use-cases", "Who wins where"],
  ["myths", "Ten myths"],
  ["hybrid", "The hybrid future"],
  ["timeline", "What to expect and when"],
  ["for-you", "What this means for you"],
  ["faq", "FAQ"],
  ["sources", "Sources"],
] as const;

const comparisonRows = [
  { aspect: "Basic unit", classical: "Bit: 0 or 1", quantum: "Qubit: a state described by two complex amplitudes; gives 0 or 1 when measured" },
  { aspect: "State of n units", classical: "One of 2^n possible strings at a time", quantum: "A vector of 2^n amplitudes describing all strings at once" },
  { aspect: "Reading the result", classical: "Read freely, copy freely", quantum: "Measurement gives one outcome and disturbs the state; unknown states cannot be copied" },
  { aspect: "Gates", classical: "AND, OR, NOT; most are irreversible", quantum: "Unitary gates (Hadamard, CNOT, phase); always reversible until measurement" },
  { aspect: "Source of speed", classical: "Faster clocks, more cores, better algorithms", quantum: "Interference that cancels wrong answers and strengthens right ones" },
  { aspect: "Error behaviour", classical: "Errors are rare and handled by cheap redundancy", quantum: "Qubits are fragile; errors are frequent and need heavy error correction" },
  { aspect: "Typical best gate error", classical: "Negligible in normal operation", quantum: "Around 0.1% to 1% on most systems; the best two-qubit gates reported are better, but still far from classical reliability" },
  { aspect: "Environment", classical: "Room temperature", quantum: "Superconducting: millikelvin fridges. Trapped ions and neutral atoms: vacuum chambers and lasers" },
  { aspect: "Programming", classical: "Mature languages, compilers, libraries, millions of developers", quantum: "Circuit-based SDKs (Qiskit, Cirq, PennyLane); a small but growing community" },
  { aspect: "Best suited for", classical: "Almost everything: apps, data, graphics, AI training", quantum: "A narrow set: quantum simulation, factoring, some search and structured problems" },
  { aspect: "Cost to use", classical: "Cheap and ubiquitous", quantum: "Expensive to build; accessed through the cloud, with free tiers for learning" },
  { aspect: "Maturity", classical: "Over 70 years of engineering", quantum: "Early stage; error-corrected machines are only beginning to appear in labs" },
];

const complexityRows = [
  { cls: "P", means: "Problems a classical computer solves in polynomial time", example: "Sorting, shortest path, multiplying numbers" },
  { cls: "BPP", means: "Like P, but allowed to use randomness and be wrong with small probability", example: "Many randomised algorithms; widely believed to equal P" },
  { cls: "NP", means: "Problems where a proposed answer can be checked quickly", example: "Sudoku, travelling salesman (decision form), factoring" },
  { cls: "BQP", means: "Problems a quantum computer solves in polynomial time with small error", example: "Factoring, discrete logarithm, simulating quantum systems" },
  { cls: "NP-complete", means: "The hardest problems in NP; a fast solution to one gives a fast solution to all", example: "Boolean satisfiability, many scheduling problems" },
];

const algoRows = [
  { name: "Shor’s algorithm", href: "/algorithms/shors-algorithm", task: "Factoring and discrete logarithms", speed: "Superpolynomial over best known classical methods", note: "Needs large fault-tolerant machines. Drives the move to post-quantum cryptography." },
  { name: "Grover’s algorithm", href: "/algorithms/grovers-algorithm", task: "Unstructured search", speed: "Quadratic (√N vs N), proven optimal for this task", note: "Real speedup is smaller once slower quantum clock speeds and error correction are included." },
  { name: "Quantum simulation", href: "/learn/quantum-simulation-deep-dive", task: "Chemistry and materials", speed: "Potentially exponential for some systems", note: "The original motivation (Feynman, 1981). Resource needs for useful molecules are still large." },
  { name: "VQE", href: "/algorithms/vqe", task: "Ground-state energies on noisy devices", speed: "Unproven", note: "Heuristic. Faces noise and optimisation difficulties such as barren plateaus." },
  { name: "QAOA", href: "/algorithms/qaoa", task: "Combinatorial optimisation", speed: "Unproven; at best modest", note: "Competes with very strong classical solvers." },
  { name: "HHL", href: "/algorithms/hhl-algorithm", task: "Solving linear systems", speed: "Exponential only under strict conditions", note: "Loading data and reading results can remove the advantage; see the caveats below." },
  { name: "Quantum annealing", href: "/algorithms/quantum-annealing", task: "Optimisation on annealers", speed: "Debated", note: "A different model from gate-based computing; benefits remain under study." },
];

const platformRows = [
  { p: "Superconducting", pros: "Very fast gates; mature chip fabrication", cons: "Needs millikelvin cooling; qubits connect mainly to neighbours; shorter coherence", href: "/dictionary/superconducting-qubit" },
  { p: "Trapped ions", pros: "Excellent gate fidelity; long coherence; flexible connectivity", cons: "Slower gates; scaling the trap is hard", href: "/dictionary/trapped-ion-qubit" },
  { p: "Neutral atoms", pros: "Large arrays of identical qubits; reconfigurable layouts", cons: "Slower cycles; atom loss and readout are active challenges", href: "/dictionary/neutral-atom-qubit" },
  { p: "Photonic", pros: "Works at or near room temperature for parts of the system; good for networking", cons: "Photon loss; making photons interact is hard", href: "/dictionary/photonic-qubit" },
];

const useCaseRows = [
  { task: "Breaking RSA and elliptic-curve encryption", classical: "Infeasible at real key sizes", quantum: "Shor’s algorithm, once large error-corrected machines exist", winner: "quantum" },
  { task: "Simulating strongly correlated molecules", classical: "Approximations get expensive and inaccurate as size grows", quantum: "Natural fit; early results are small-scale", winner: "quantum" },
  { task: "Searching an unsorted database", classical: "N/2 checks on average", quantum: "About √N oracle calls, with large practical overheads", winner: "mixed" },
  { task: "Training large neural networks", classical: "GPUs and TPUs, huge ecosystem", quantum: "No proven advantage; data loading is a barrier", winner: "classical" },
  { task: "Logistics and scheduling optimisation", classical: "Excellent solvers and heuristics exist", quantum: "Research stage; advantage not established", winner: "mixed" },
  { task: "Financial risk (Monte Carlo)", classical: "Mature, parallel, cheap", quantum: "Amplitude estimation gives a quadratic gain in theory; needs fault tolerance", winner: "mixed" },
  { task: "Web, apps, databases, video, games", classical: "Instant and efficient", quantum: "No benefit", winner: "classical" },
  { task: "Secure key distribution", classical: "Post-quantum cryptography in software", quantum: "QKD with special hardware; niche deployments", winner: "mixed" },
];

const myths = [
  ["Quantum computers try every answer at once.", "A register in superposition holds many amplitudes, but a measurement returns only one outcome. The skill in algorithm design is arranging interference so that the useful answer is the likely one. Without that, you just get a random result."],
  ["Quantum computers will replace your laptop.", "They are specialised accelerators. Nothing about email, video or spreadsheets gets faster. The expected model is a classical computer calling a quantum processor for a narrow job."],
  ["More qubits always means more power.", "Quality matters as much as quantity. Noisy qubits with high error rates cannot run deep circuits, so a smaller high-fidelity machine can beat a larger noisy one."],
  ["Quantum computers will break all encryption soon.", "Today’s machines are far too small to threaten real encryption. The risk is mainly about future machines, and the response (post-quantum cryptography and migration plans) is already under way."],
  ["Quantum computers solve NP-complete problems instantly.", "There is no evidence of this, and most researchers do not expect it. For unstructured search, Grover’s quadratic speedup is provably the best possible."],
  ["Quantum advantage has already changed industry.", "Specific demonstrations exist on carefully chosen tasks, but no widely accepted, commercially useful advantage has been established yet."],
  ["Quantum computers are just very fast classical ones.", "They compute differently. For most problems there is no speedup at all, and for some the quantum approach is slower."],
  ["Entanglement lets you send messages faster than light.", "Entanglement creates correlations, but it cannot carry information by itself. Using it for communication still needs a classical channel."],
  ["Quantum computing is only theory.", "Real devices exist and run on the cloud today. What is missing is scale and reliability, not existence."],
  ["Classical computing has stopped progressing.", "Classical hardware and algorithms keep improving, and several quantum advantage claims were narrowed by better classical methods. The comparison target keeps moving."],
];

const faq = [
  { q: "What is the main difference between quantum and classical computers?", a: "Classical computers store information as bits that are 0 or 1 and process it with logic gates. Quantum computers store information in qubits, which are described by amplitudes, and process it with reversible gates that create interference. The difference matters only for specific problems." },
  { q: "Is a quantum computer faster than a classical computer?", a: "Only for certain problems. For most everyday tasks, classical computers are faster, cheaper and more reliable. Quantum computers offer speedups for particular tasks such as simulating quantum systems and factoring, and a smaller speedup for unstructured search." },
  { q: "Can quantum computers run normal software?", a: "In principle a quantum computer can simulate any classical computation, but it would be slower and far more expensive than using a classical machine. Normal software is not a reason to use quantum hardware." },
  { q: "Why are quantum computers so hard to build?", a: "Qubits are extremely sensitive to heat, vibration, stray fields and imperfect control. They lose their quantum state quickly through decoherence. Fixing this requires error correction, which uses many physical qubits for each reliable logical qubit." },
  { q: "How many qubits are needed to break RSA?", a: "Published estimates change as methods improve. A 2025 analysis by Craig Gidney estimated that RSA-2048 could be factored with fewer than one million noisy physical qubits in under a week, assuming strong hardware error rates. No machine close to that exists today. Treat the figure as an estimate that may keep changing." },
  { q: "What is quantum advantage?", a: "Quantum advantage means a quantum computer performs a defined task better than the best known classical method. The claim needs a careful classical baseline, and several early claims were later narrowed when classical algorithms improved." },
  { q: "Does quantum computing threaten Bitcoin?", a: "In the long term, large quantum computers could threaten the elliptic-curve signatures used by many blockchains. This needs machines far beyond today’s, and migration to quantum-resistant signatures is possible. See our quantum vs blockchain comparison for details." },
  { q: "Will quantum computers replace GPUs for AI?", a: "There is no evidence of that. AI training depends on moving huge amounts of data through matrix operations, which GPUs do very well. Loading large datasets into a quantum computer is itself a major obstacle." },
  { q: "Do I need to understand physics to learn quantum computing?", a: "No. The basics need linear algebra, complex numbers and probability. You can start with a simulator, build small circuits, and learn the physics as you need it." },
  { q: "When will quantum computers become useful?", a: "Nobody knows precisely. Many experts expect useful, error-corrected machines for specialised tasks sometime in the next decade or so, and wider impact later. Treat any single date with caution." },
];

const sources = [
  { t: "Feynman, R. P. (1982). Simulating physics with computers. International Journal of Theoretical Physics 21.", u: "" },
  { t: "Shor, P. W. (1994/1997). Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer. SIAM Journal on Computing 26.", u: "https://arxiv.org/abs/quant-ph/9508027" },
  { t: "Grover, L. K. (1996). A fast quantum mechanical algorithm for database search. STOC 1996.", u: "https://arxiv.org/abs/quant-ph/9605043" },
  { t: "Bennett, Bernstein, Brassard, Vazirani (1997). Strengths and weaknesses of quantum computing. SIAM Journal on Computing 26.", u: "https://arxiv.org/abs/quant-ph/9701001" },
  { t: "Aaronson, S. (2015). Read the fine print. Nature Physics 11, 291–293.", u: "" },
  { t: "Preskill, J. (2018). Quantum computing in the NISQ era and beyond. Quantum 2, 79.", u: "https://arxiv.org/abs/1801.00862" },
  { t: "Arute et al. (2019). Quantum supremacy using a programmable superconducting processor. Nature 574, 505–510.", u: "https://arxiv.org/abs/1910.11574" },
  { t: "Tang, E. (2019). A quantum-inspired classical algorithm for recommendation systems. STOC 2019.", u: "https://arxiv.org/abs/1807.04271" },
  { t: "Google Quantum AI (2024/2025). Quantum error correction below the surface code threshold. Nature.", u: "https://arxiv.org/abs/2408.13687" },
  { t: "Gidney, C. (2025). How to factor 2048 bit RSA integers with less than a million noisy qubits.", u: "https://arxiv.org/abs/2505.15917" },
  { t: "Nielsen, M. A. and Chuang, I. L. Quantum Computation and Quantum Information. Cambridge University Press (textbook).", u: "" },
];

export default function QuantumVsClassicalPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "Article",
        headline: "Quantum vs Classical Computing: The Complete Comparison",
        author: { "@type": "Organization", name: "QuantumAtlas" },
        dateModified: "2026-11-30",
      },
    ],
  };

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Comparison guide</p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-5 max-w-3xl">
        Quantum vs Classical Computing: The Complete Comparison
      </h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-3">
        Quantum computers are not faster classical computers. They are a different kind of machine that is very good at a
        small set of problems and no help at all for most others. This guide explains the difference from the ground up:
        how information is stored, where a speedup really comes from, what the hardware can do today, and what the claims
        in the news actually mean.
      </p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">
        About a 25 minute read. Last reviewed {REVIEW}. Figures that change quickly are marked, and the sources are listed at the end.
      </p>

      <nav aria-label="Contents" className="rounded-xl border border-line bg-paper p-5 max-w-2xl mb-12">
        <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft mb-3">In this guide</p>
        <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm list-decimal list-inside">
          {toc.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className="text-quantum hover:underline">{label}</a></li>
          ))}
        </ol>
      </nav>

      <div className="prose-quantum max-w-2xl">
        <h2 id="quick-answer">The short answer</h2>
        <p>
          A classical computer is a general-purpose machine. A quantum computer is a specialised one. Almost everything you
          do on a device, from messaging to editing video to training a language model, is best done on classical hardware
          and will stay that way. A quantum computer becomes interesting when a problem has a hidden mathematical structure
          that quantum interference can exploit, such as simulating molecules or factoring large numbers.
        </p>
        <blockquote>
          <strong>Key takeaways.</strong> (1) Qubits are not “bits that are both 0 and 1”; they carry amplitudes, and
          interference is what produces speedups. (2) Speedups exist only for specific problems, some exponential, some
          only quadratic, many none. (3) Today’s machines are small and noisy, and no accepted commercially useful
          advantage exists yet. (4) The realistic future is hybrid: classical computers in charge, quantum processors as accelerators.
        </blockquote>

        <h2 id="information">Bits vs qubits: how information is stored</h2>
        <h3>The classical bit</h3>
        <p>
          A bit is a physical system with two distinguishable states, usually a voltage that is low or high. Everything a
          classical computer handles, text, images, sound, programs, is encoded as long strings of bits. A register of 8
          bits is in exactly one of 256 possible states at any moment, and you can read it, copy it and store it without changing it.
        </p>
        <h3>The qubit</h3>
        <p>
          A <Link href="/dictionary/qubit">qubit</Link> is a two-level quantum system, such as the spin of an electron, the energy level of an
          ion, or the current state of a tiny superconducting circuit. Its state is described by two complex numbers,
          called amplitudes, one for “0” and one for “1”. Those amplitudes are not probabilities themselves. When you
          measure, the probability of seeing 0 or 1 is the squared size of the matching amplitude. Before measurement the
          qubit is said to be in <Link href="/dictionary/superposition">superposition</Link>. The{" "}
          <Link href="/dictionary/bloch-sphere">Bloch sphere</Link> is a popular way to picture a single qubit&apos;s state.
        </p>
        <p>
          The important detail is that amplitudes can be negative or complex. That is what lets them cancel each other out,
          which has no counterpart in ordinary probability. A coin that is 50% heads and 50% tails is a classical
          mixture. A qubit with equal amplitudes of 0 and 1 is a different thing, because the signs and phases of those
          amplitudes affect what happens next. Our lesson on the{" "}
          <Link href="/learn/the-math-of-a-qubit">math of a qubit</Link> and the{" "}
          <Link href="/learn/bit-vs-qubit">bit vs qubit comparison</Link> walk through this slowly.
        </p>
      </div>

      <div className="rounded-xl border border-line bg-surface p-6 my-8 max-w-2xl">
        <BitQubitCompareDiagram />
      </div>

      <div className="prose-quantum max-w-2xl">
        <h3>Why the numbers explode</h3>
        <p>
          A register of n bits holds one of 2^n values. A register of n qubits needs 2^n amplitudes to describe it. With
          just 50 qubits that is about a quadrillion amplitudes, which needs petabytes of memory to store exactly. This is
          the strongest reason quantum computing is taken seriously: a classical computer simulating a quantum system pays
          that exponential cost, while a quantum computer is the system. Move the slider below to see the growth.
        </p>
      </div>

      <StateSpaceCalculator />

      <div className="prose-quantum max-w-2xl">
        <h3>The catch: measurement</h3>
        <p>
          It would be wrong to conclude that n qubits can store 2^n bits of usable information. A result known as
          Holevo&apos;s bound says that n qubits can deliver at most n classical bits when measured. The amplitudes are a
          working space during the computation. You only ever read out a small amount at the end, and{" "}
          <Link href="/dictionary/measurement-collapse">measurement collapses</Link> the state. Quantum states also cannot be copied
          perfectly (the <Link href="/dictionary/no-cloning-theorem">no-cloning theorem</Link>), which means classical tricks like “make a
          backup and try again” do not work the same way.
        </p>
        <p>
          Two qubits can also be <Link href="/dictionary/entanglement">entangled</Link>, meaning their joint state cannot be written as a
          separate state for each. Entanglement is how quantum computers build up correlations across many qubits, and it
          is a necessary ingredient in many speedups, though not a magic ingredient on its own.
        </p>

        <h2 id="logic">Gates and circuits: how computation happens</h2>
        <p>
          Classical programs are built from logic gates. Most of them, such as AND and OR, destroy information: given the
          output of an AND gate that read 0, you cannot tell which inputs produced it. Quantum gates are different.
          Every quantum gate is a reversible transformation (mathematically, a unitary matrix), so no information is lost
          until the final measurement. A quantum program is therefore a{" "}
          <Link href="/dictionary/quantum-circuit">circuit</Link>: a sequence of gates applied to qubits, followed by measurement.
        </p>
        <p>
          A few gates do most of the work. The Hadamard gate creates superposition. The CNOT gate links two qubits and is
          the standard way to create entanglement. Phase gates shift the sign or phase of an amplitude, which is what
          makes interference possible. A set of such gates is universal, meaning it can approximate any quantum
          computation. Read the <Link href="/learn/quantum-gates">quantum gates lesson</Link> and{" "}
          <Link href="/learn/reading-a-quantum-circuit-diagram">how to read a circuit diagram</Link> for details.
        </p>
        <p>
          One practical consequence follows. Classical programs have loops, branches and memory you can inspect in the
          middle of a run. Quantum circuits cannot be paused and inspected without disturbing them, and the circuit has
          to finish before the qubits lose their state. This is why <Link href="/dictionary/circuit-depth">circuit depth</Link> and{" "}
          <Link href="/dictionary/coherence-time">coherence time</Link> are such central numbers when comparing machines.
        </p>

        <h2 id="speedup">Where a quantum speedup really comes from</h2>
        <p>
          The popular explanation says quantum computers “try all answers at the same time”. That is misleading. If it
          were true, a quantum computer could simply read out the right answer, but measuring a superposition returns just
          one random outcome. The real mechanism has three steps.
        </p>
        <ol>
          <li><strong>Create a superposition</strong> over many possible inputs, so the computation acts on all of them together.</li>
          <li><strong>Apply operations that use structure in the problem</strong>, so that amplitudes of wrong answers have opposite signs and cancel, while amplitudes of right answers add up.</li>
          <li><strong>Measure</strong>, and the remaining probability is concentrated on a useful answer.</li>
        </ol>
        <p>
          This is <Link href="/dictionary/quantum-interference">quantum interference</Link>, similar to how waves reinforce or cancel when they overlap.
          It only works if the problem has structure you can use. Shor&apos;s algorithm uses the periodic structure hidden
          in factoring. Grover&apos;s algorithm uses a clever repeated reflection to rotate the state toward the target.
          For a problem with no such structure to exploit, there is no speedup. See the{" "}
          <Link href="/learn/interference-visual">interference visual</Link> for an animated version.
        </p>
      </div>

      <div className="rounded-xl border border-line bg-surface p-6 my-8 max-w-2xl">
        <ScalingDiagram />
      </div>

      <div className="prose-quantum max-w-2xl">
        <p>
          The chart above shows the idea behind the headline claims. When a classical method scales exponentially and a
          quantum method scales polynomially, the gap grows without bound as problems get bigger. But the crossover can
          sit at large problem sizes, because the quantum computer starts out slower and noisier. A speedup on paper is
          not the same as a speedup on a real machine.
        </p>

        <h2 id="complexity">Complexity classes: what “harder” means</h2>
        <p>
          Computer scientists sort problems by how their cost grows with input size. A few classes help make sense of the
          quantum story.
        </p>
      </div>

      <div className="overflow-x-auto my-8 max-w-4xl">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-quantum-50">
              <th className="text-left p-3 border border-line font-semibold text-ink">Class</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Meaning</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Examples</th>
            </tr>
          </thead>
          <tbody>
            {complexityRows.map((r, i) => (
              <tr key={r.cls} className={i % 2 === 0 ? "bg-surface" : "bg-paper"}>
                <td className="p-3 border border-line font-mono font-semibold text-quantum">{r.cls}</td>
                <td className="p-3 border border-line text-ink-muted">{r.means}</td>
                <td className="p-3 border border-line text-ink-muted">{r.example}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-quantum max-w-2xl">
        <p>
          Three points are worth remembering. First, a quantum computer can do everything a classical computer can, so
          BQP contains BPP; quantum computers do not lose ground on anything in principle. Second, no one has proven that
          BQP is strictly larger than BPP, so the claim that quantum computers are more powerful rests on strong
          evidence, such as the lack of any known efficient classical factoring method, rather than on a mathematical
          proof. Third, factoring is believed to sit inside BQP but outside BPP, while NP-complete problems are not
          believed to be in BQP. Quantum computers are not expected to crack the hardest problems in NP. See{" "}
          <Link href="/learn/quantum-complexity-theory">quantum complexity theory</Link> for a gentler tour.
        </p>
        <p>
          Researchers have also shown a useful limit. Bennett, Bernstein, Brassard and Vazirani proved in 1997 that for
          unstructured search no quantum algorithm can beat roughly the square root of N queries. So a quantum computer
          cannot brute-force its way through hard search problems; it can only shave the exponent in half.
        </p>

        <h2 id="comparison">Side-by-side comparison</h2>
      </div>

      <div className="overflow-x-auto my-8 max-w-4xl">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-quantum-50">
              <th className="text-left p-3 border border-line font-semibold text-ink w-1/4">Aspect</th>
              <th className="text-left p-3 border border-line font-semibold text-ink w-[37.5%]">Classical computing</th>
              <th className="text-left p-3 border border-line font-semibold text-quantum w-[37.5%]">Quantum computing</th>
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row, i) => (
              <tr key={row.aspect} className={i % 2 === 0 ? "bg-surface" : "bg-paper"}>
                <td className="p-3 border border-line font-semibold text-ink text-sm">{row.aspect}</td>
                <td className="p-3 border border-line text-ink-muted text-sm">{row.classical}</td>
                <td className="p-3 border border-line text-ink-muted text-sm">{row.quantum}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-quantum max-w-2xl">
        <h2 id="algorithms">Algorithms and the speedups they offer</h2>
        <p>
          The list of quantum algorithms with a well-understood advantage is short. Knowing which kind of speedup each
          one gives is the best defence against hype, because “quantum speedup” can mean anything from enormous to
          negligible.
        </p>
      </div>

      <div className="overflow-x-auto my-8 max-w-4xl">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-quantum-50">
              <th className="text-left p-3 border border-line font-semibold text-ink">Algorithm</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Task</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Type of speedup</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Caveat</th>
            </tr>
          </thead>
          <tbody>
            {algoRows.map((r, i) => (
              <tr key={r.name} className={i % 2 === 0 ? "bg-surface" : "bg-paper"}>
                <td className="p-3 border border-line font-semibold"><Link href={r.href} className="text-quantum hover:underline">{r.name}</Link></td>
                <td className="p-3 border border-line text-ink-muted">{r.task}</td>
                <td className="p-3 border border-line text-ink-muted">{r.speed}</td>
                <td className="p-3 border border-line text-ink-muted">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-xl border border-line bg-surface p-6 my-8 max-w-2xl">
        <SpeedupComparisonDiagram />
      </div>

      <div className="prose-quantum max-w-2xl">
        <h3>Exponential versus quadratic: why the difference matters</h3>
        <p>
          A quadratic speedup sounds impressive, but it is easily eaten up in practice. Searching a million items drops
          from about 500,000 checks to under 800 oracle calls, which looks large. But a quantum gate takes much longer
          than a classical clock tick, and fault-tolerant quantum operations are slower still. Studies of realistic
          error-corrected machines suggest that quadratic speedups only pay off for very large problems that run for a
          long time. Exponential speedups, such as those expected for Shor&apos;s algorithm and quantum chemistry, can survive
          those overheads at moderate sizes.
        </p>

        <h3>The fine print: input, output and dequantization</h3>
        <p>
          Scott Aaronson summarised the common traps in an article titled “Read the fine print”. Algorithms like HHL
          for linear systems promise exponential speedups, but they assume you can load classical data into a quantum state
          cheaply, and that you only need a summary of the answer rather than the full solution vector. Loading a large
          dataset can itself take time proportional to the data size, which cancels the advantage. In 2018, Ewin Tang
          showed that a celebrated quantum recommendation-system algorithm could be matched by a classical algorithm with
          only a polynomial slowdown. This work, often called dequantization, is a reminder that a claimed quantum
          speedup always needs to be compared against the best classical method, including ones not yet invented.
        </p>
        <p>
          The same lesson applies to <Link href="/dictionary/quantum-machine-learning">quantum machine learning</Link>. It is an active
          research field, and some proposals look promising, but there is currently no proven, practical advantage over
          classical machine learning for common tasks. See our <Link href="/quantum-vs-ai">quantum vs AI</Link> page for a
          fuller discussion.
        </p>

        <h2 id="hardware">Hardware reality: why this is so hard</h2>
        <p>
          Classical bits are robust. A transistor is either on or off, and noise has to be huge to flip it. A qubit holds
          delicate amplitudes that leak away through <Link href="/dictionary/decoherence">decoherence</Link>: heat, stray electromagnetic
          fields, vibrations or imperfect control pulses all disturb it. Even the best qubits today make errors in roughly
          one operation in several hundred to several thousand, compared with astronomically rare errors in classical logic.
          A useful algorithm may need billions of operations, so uncorrected errors would swamp the result.
        </p>
        <h3>Error correction and its overhead</h3>
        <p>
          The answer is <Link href="/learn/quantum-error-correction">quantum error correction</Link>. Many physical qubits are combined
          into one more reliable <Link href="/dictionary/logical-qubit">logical qubit</Link>, with extra measurements (
          <Link href="/dictionary/syndrome-measurement">syndromes</Link>) catching errors without reading the data itself. The{" "}
          <Link href="/dictionary/surface-code">surface code</Link> is the leading approach. It works only if physical error rates are below
          a threshold. In 2024, Google Quantum AI reported results on its Willow chip showing that making the code larger
          reduced the logical error rate, the first clear demonstration of improving error correction with scale on
          a superconducting platform. Reaching useful logical qubit counts will still need engineering at a much larger
          scale, and published resource estimates are typically in the hundreds to thousands of physical qubits per logical
          qubit, depending on the hardware quality.
        </p>
        <p>
          Today&apos;s machines are often called <Link href="/dictionary/nisq">NISQ</Link> devices (noisy intermediate-scale quantum), a term
          coined by John Preskill in 2018. The long road from there to{" "}
          <Link href="/dictionary/fault-tolerance">fault tolerance</Link> is covered in{" "}
          <Link href="/learn/path-to-fault-tolerance">path to fault tolerance</Link>.
        </p>
        <h3>The main hardware approaches</h3>
      </div>

      <div className="overflow-x-auto my-8 max-w-4xl">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-quantum-50">
              <th className="text-left p-3 border border-line font-semibold text-ink">Platform</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Strengths</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Challenges</th>
            </tr>
          </thead>
          <tbody>
            {platformRows.map((r, i) => (
              <tr key={r.p} className={i % 2 === 0 ? "bg-surface" : "bg-paper"}>
                <td className="p-3 border border-line font-semibold"><Link href={r.href} className="text-quantum hover:underline">{r.p}</Link></td>
                <td className="p-3 border border-line text-ink-muted">{r.pros}</td>
                <td className="p-3 border border-line text-ink-muted">{r.cons}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-quantum max-w-2xl">
        <p>
          No platform has clearly won. Browse specifications for real processors in the{" "}
          <Link href="/hardware">hardware database</Link>, or read <Link href="/learn/quantum-hardware">quantum hardware explained</Link>.
          Superconducting machines need <Link href="/dictionary/dilution-refrigerator">dilution refrigerators</Link> that reach temperatures
          colder than outer space, which is one reason quantum computers are expensive to build and run. Most users reach
          them through the <Link href="/dictionary/quantum-cloud-computing">cloud</Link> rather than owning one.
        </p>

        <h2 id="advantage">Advantage claims so far: what has actually been shown</h2>
        <p>
          Over the past several years, groups have announced results where a quantum device outperformed classical
          computers on specific tasks. Reading these correctly is a good exercise in the habits this guide recommends.
        </p>
        <h3>Google, 2019: sampling random circuits</h3>
        <p>
          Google reported in <em>Nature</em> that its 53-qubit Sycamore processor sampled the output of a random circuit in about 200
          seconds, a task it estimated would take a leading supercomputer around 10,000 years. IBM responded that with
          better use of disk storage the classical task could be done in a few days. Later classical simulation methods
          using tensor networks narrowed the gap further. The task, called{" "}
          <Link href="/dictionary/random-circuit-sampling">random circuit sampling</Link>, was chosen to be hard for classical computers and has no known practical use. The
          result showed a quantum device can do something hard to simulate, but not that it can do something useful.
        </p>
        <h3>Later claims</h3>
        <p>
          Subsequent demonstrations by Google, USTC in China, Quantinuum, D-Wave and others have used larger or different
          devices and tasks, including new sampling experiments, and a materials-simulation task on an annealer. Some of
          these have drawn counter-claims from classical researchers who matched the result with improved algorithms. The
          pattern is consistent: a claim is made against the best classical method known at the time, then classical
          researchers respond. Our <Link href="/hype-cycle">hype cycle page</Link> and{" "}
          <Link href="/dictionary/quantum-supremacy">quantum supremacy</Link> entry track how the terminology has evolved, and the{" "}
          <Link href="/dictionary/quantum-advantage">quantum advantage</Link> entry gives the modern definition.
        </p>
        <h3>How to judge a new claim</h3>
        <ul>
          <li>What exact task was solved, and does anyone outside the experiment care about its answer?</li>
          <li>What was the classical baseline, and did classical experts have time to respond?</li>
          <li>Can the result be verified without redoing the classical computation?</li>
          <li>Is the work peer reviewed, and has another group reproduced it?</li>
        </ul>
        <p>
          More on this in <Link href="/news/how-to-read-quantum-news">how to read quantum news without falling for hype</Link>.
        </p>

        <h2 id="use-cases">Who wins where</h2>
        <p>
          Putting algorithms, hardware and evidence together gives a practical scorecard. “Mixed” means the answer
          depends on details or remains an open research question.
        </p>
      </div>

      <div className="overflow-x-auto my-8 max-w-4xl">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-quantum-50">
              <th className="text-left p-3 border border-line font-semibold text-ink w-1/4">Task</th>
              <th className="text-left p-3 border border-line font-semibold text-ink w-[30%]">Classical</th>
              <th className="text-left p-3 border border-line font-semibold text-ink w-[30%]">Quantum</th>
              <th className="text-left p-3 border border-line font-semibold text-ink w-[12%]">Edge</th>
            </tr>
          </thead>
          <tbody>
            {useCaseRows.map((row, i) => (
              <tr key={row.task} className={i % 2 === 0 ? "bg-surface" : "bg-paper"}>
                <td className="p-3 border border-line font-medium text-ink text-sm">{row.task}</td>
                <td className="p-3 border border-line text-ink-muted text-sm">{row.classical}</td>
                <td className="p-3 border border-line text-ink-muted text-sm">{row.quantum}</td>
                <td className="p-3 border border-line text-center">
                  {row.winner === "quantum" && <span className="inline-block bg-quantum-50 text-quantum font-mono text-[11px] px-2 py-0.5 rounded-full font-semibold">Quantum (long term)</span>}
                  {row.winner === "classical" && <span className="inline-block bg-paper text-ink-soft font-mono text-[11px] px-2 py-0.5 rounded-full border border-line">Classical</span>}
                  {row.winner === "mixed" && <span className="inline-block bg-collapse-50 text-collapse font-mono text-[11px] px-2 py-0.5 rounded-full">Mixed</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ProblemFitChecker />

      <div className="prose-quantum max-w-2xl">
        <h3>Cryptography: the one urgent case</h3>
        <p>
          Most public-key cryptography in use today, including RSA and elliptic-curve schemes, relies on the difficulty
          of factoring or discrete logarithms, exactly what Shor&apos;s algorithm solves efficiently. Public resource
          estimates have fallen over time. A 2025 analysis by Craig Gidney estimated that RSA-2048 could be factored with
          under a million noisy qubits in under a week, down from earlier estimates of tens of millions of qubits. No
          machine anywhere near that size exists, so existing encryption is safe today. But data encrypted now could be
          stored and decrypted later, an approach known as{" "}
          <Link href="/dictionary/harvest-now-decrypt-later">harvest now, decrypt later</Link>, which is why governments and companies are moving to{" "}
          <Link href="/dictionary/post-quantum-cryptography">post-quantum cryptography</Link>. In 2024, NIST published its first finalised
          post-quantum standards. Symmetric encryption such as AES is much less affected: Grover&apos;s algorithm roughly
          halves the effective key length, so larger keys cover the risk.
        </p>

        <h3>Chemistry and materials: the most promising constructive case</h3>
        <p>
          Molecules are quantum systems, and the cost of simulating them exactly on classical hardware explodes with
          size. Quantum computers could one day model catalysts, battery materials or enzymes more accurately than
          approximate classical methods such as density functional theory. This is the application the field was founded
          on, and many researchers consider it the most credible early commercial use. The honest picture is that
          useful simulations need error-corrected machines with many logical qubits, and classical chemistry methods
          keep improving, so the dividing line is still moving. Learn more in{" "}
          <Link href="/dictionary/quantum-chemistry-simulation">quantum chemistry simulation</Link>.
        </p>

        <h3>Optimisation and finance: promising, but unproven</h3>
        <p>
          Logistics, scheduling and portfolio problems are often described as natural quantum targets. In reality,
          classical solvers for these problems are extremely strong, and a proven quantum advantage has not been
          shown. Amplitude estimation gives a quadratic improvement for Monte Carlo risk calculations in theory, but it
          needs fault-tolerant hardware. Be sceptical of consultants who promise near-term savings from quantum optimisation.
        </p>

        <h2 id="myths">Ten myths, corrected</h2>
        {myths.map(([m, c], i) => (
          <div key={i}>
            <h3>{i + 1}. “{m}”</h3>
            <p>{c}</p>
          </div>
        ))}
        <p>
          More corrections in our <Link href="/myths">myths page</Link> and the <Link href="/learn/common-beginner-mistakes">common beginner mistakes</Link> lesson.
        </p>

        <h2 id="hybrid">The hybrid future</h2>
        <p>
          The most realistic picture is not replacement but collaboration. A classical program handles data loading,
          control flow, post-processing and everything else. When it reaches a sub-problem that suits a quantum
          processor, it sends a circuit to the quantum device, receives measurement results, and continues. Variational
          algorithms such as <Link href="/algorithms/vqe">VQE</Link> already work this way, with a classical optimiser repeatedly adjusting parameters of a
          quantum circuit. Quantum processors are also being placed next to supercomputers, so the classical side can
          perform real-time error decoding and feedback, a key requirement for error correction.
        </p>
        <p>
          The analogy is the GPU. Graphics processors did not replace CPUs. They became accelerators for workloads
          with a particular shape, and software learned to offload those workloads. Quantum processors are likely to
          follow the same path, but with an even narrower set of workloads. For how a quantum computer compares with
          the largest classical machines directly, see <Link href="/quantum-vs-supercomputers">quantum vs supercomputers</Link>.
        </p>

        <h3>Classical computing is also moving</h3>
        <p>
          It is easy to compare a future quantum computer against today’s classical systems. A fairer comparison is
          against the classical computing available at the time the quantum machine works. Better chips, specialised
          accelerators, improved algorithms and machine-learning-based methods keep pushing the classical frontier,
          which is why the boundary of “quantum advantage” keeps shifting and why claims need to be re-tested.
        </p>

        <h2 id="timeline">What to expect, and when</h2>
        <p>
          Forecasts vary widely, and no one can promise dates, so it is more useful to think in stages.
        </p>
        <ol>
          <li><strong>Now: noisy devices.</strong> Tens to a few thousand physical qubits, used for research, education and experiments. Value comes from learning and early algorithm research.</li>
          <li><strong>Emerging: small error-corrected systems.</strong> A few to dozens of logical qubits, demonstrating that error correction scales. This stage is beginning in laboratories.</li>
          <li><strong>Next: early useful fault-tolerant machines.</strong> Hundreds of logical qubits, aimed at chemistry and materials problems. Many roadmaps from major companies point to the end of this decade, but roadmaps often slip.</li>
          <li><strong>Later: large-scale fault tolerance.</strong> Thousands of logical qubits, enough for cryptographically relevant factoring and broader applications.</li>
        </ol>
        <p>
          Company roadmaps are statements of intent, not guarantees. Track them against published results and see the
          current <Link href="/news">quantum news</Link> and <Link href="/hype-cycle">hype cycle</Link> pages.
        </p>

        <h2 id="for-you">What this means for you</h2>
        <h3>If you are a student</h3>
        <p>
          You do not need a physics degree to start. Linear algebra, complex numbers and basic probability are
          enough for the fundamentals. Build small circuits on a simulator, then run one on real hardware through a free
          cloud tier. A good starting sequence is <Link href="/learn/what-is-a-qubit">what is a qubit</Link>, then{" "}
          <Link href="/learn/quantum-gates">gates</Link>, then <Link href="/learn/your-first-qiskit-circuit">your first Qiskit circuit</Link>. Browse the{" "}
          <Link href="/courses">course catalogue</Link> and the <Link href="/tracks">country tracks</Link> for structured plans.
        </p>
        <h3>If you are a developer</h3>
        <p>
          Learn the circuit model, one SDK and the main algorithm families, but keep expectations realistic. The most
          transferable skills are linear algebra, numerical methods and hybrid workflow design. Read{" "}
          <Link href="/learn/from-simulator-to-real-hardware">from simulator to real hardware</Link> to see what changes when noise appears.
        </p>
        <h3>If you work in security</h3>
        <p>
          Start a cryptographic inventory, identify long-lived sensitive data, and follow standards bodies on
          post-quantum migration. This is the one area where preparing now has a clear payoff.
        </p>
        <h3>If you run a business or invest</h3>
        <p>
          Treat quantum as a long-term research bet rather than a near-term efficiency tool. Ask vendors for
          benchmarks against the best classical solver on your actual problem. Our{" "}
          <Link href="/investment-tracker">investment tracker</Link> and <Link href="/vendor-comparison">vendor comparison</Link> can help you
          compare players, but none of this is financial advice.
        </p>
        <h3>If you are thinking about a career</h3>
        <p>
          The field needs physicists, engineers, software developers, and people in sales, policy and operations. Check
          live openings on the <Link href="/jobs">jobs hub</Link>.
        </p>

        <h2 id="faq">Frequently asked questions</h2>
        {faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <h2 id="sources">Sources and further reading</h2>
        <p>
          The numbers and claims above come from the following papers and books. Figures that change quickly, such as
          error rates, qubit counts and resource estimates, should be checked against the latest publications before you rely on them.
        </p>
        <ul>
          {sources.map((s) => (
            <li key={s.t}>{s.u ? <a href={s.u} target="_blank" rel="noopener noreferrer">{s.t}</a> : s.t}</li>
          ))}
        </ul>
        <blockquote>
          This guide is educational and was last reviewed in {REVIEW}. It is not professional, investment or security advice.
          If you find an error, tell us through the <Link href="/contact">contact page</Link>.
        </blockquote>
      </div>

      <div className="mt-12 rounded-2xl bg-quantum-50 border border-quantum-100 p-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Keep exploring</p>
        <h2 className="font-serif text-xl font-semibold text-ink mb-4">Go deeper</h2>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/learn" className="text-quantum hover:underline">→ Learning Center: start from the basics</Link>
          <Link href="/guide/quantum-computing-complete-guide" className="text-quantum hover:underline">→ The complete guide to quantum computing</Link>
          <Link href="/quantum-vs-supercomputers" className="text-quantum hover:underline">→ Quantum vs supercomputers</Link>
          <Link href="/quantum-vs-ai" className="text-quantum hover:underline">→ Quantum vs AI</Link>
          <Link href="/quantum-vs-blockchain" className="text-quantum hover:underline">→ Quantum vs blockchain</Link>
          <Link href="/hardware" className="text-quantum hover:underline">→ Hardware database</Link>
        </div>
      </div>
    </article>
  );
}
