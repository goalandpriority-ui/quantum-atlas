import Link from "next/link";
import SimulationWall from "@/components/SimulationWall";

export const metadata = {
  title: "Quantum Computers vs Supercomputers: The Complete Comparison | QuantumAtlas",
  description:
    "A deep comparison of quantum computers and classical supercomputers: how each is built, how they are measured, what the simulation wall means, real advantage claims and classical rebuttals, energy, hybrid HPC systems, and the future.",
};

export const revalidate = 86400;

const REVIEW = "November 2026";

const toc = [
  ["what-super", "What a supercomputer is"],
  ["what-quantum", "What a quantum computer is"],
  ["table", "Side-by-side comparison"],
  ["measure", "How each is measured"],
  ["wall", "The simulation wall"],
  ["claims", "Claims and classical rebuttals"],
  ["where", "Who wins where"],
  ["energy", "Energy and cost"],
  ["hybrid", "Hybrid HPC and quantum"],
  ["myths", "Myths"],
  ["future", "What to expect"],
  ["careers", "Careers and learning"],
  ["faq", "FAQ"],
  ["sources", "Sources"],
] as const;

const compareRows = [
  { a: "Building block", s: "Conventional CPUs and GPUs: millions of cores", q: "Qubits: from tens to a few thousand physical qubits today" },
  { a: "Scaling method", s: "Add more nodes, memory and network links", q: "Improve qubit count and quality together, then add error correction" },
  { a: "Performance unit", s: "Floating-point operations per second (FLOPS)", q: "No single unit: gate fidelity, circuit depth, coherence time, logical qubits" },
  { a: "Strength", s: "Massively parallel numerical work: weather, physics, AI training, engineering", q: "Specific structured problems: quantum simulation, factoring, some search" },
  { a: "Error behaviour", s: "Errors are rare and handled by standard checks", q: "Frequent errors; heavy correction needed for long computations" },
  { a: "Operating conditions", s: "Data centre cooling, around tens of megawatts for the largest", q: "Cryogenic or vacuum systems; the chip itself uses little power, but control and cooling add up" },
  { a: "Programming", s: "MPI, OpenMP, CUDA and mature compilers", q: "Circuit SDKs such as Qiskit, Cirq and PennyLane" },
  { a: "Users", s: "National labs, universities, industry, thousands of projects", q: "Researchers, companies exploring pilots, students via cloud access" },
  { a: "Maturity", s: "Decades of refinement; exascale reached", q: "Early stage; small error-corrected demonstrations in labs" },
  { a: "General purpose?", s: "Yes, for anything that can be programmed", q: "No; useful only for tasks with a quantum algorithm" },
];

const whereRows = [
  { task: "Weather and climate modelling", s: "Core use case", q: "No advantage expected soon", winner: "super" },
  { task: "Nuclear and fusion simulation", s: "Core use case", q: "Long-term research interest", winner: "super" },
  { task: "Training large AI models", s: "Standard platform", q: "No proven advantage", winner: "super" },
  { task: "Fluid dynamics and aircraft design", s: "Core use case", q: "Some research on quantum linear solvers; not practical", winner: "super" },
  { task: "Strongly correlated chemistry and materials", s: "Approximate methods; cost grows quickly with size", q: "Natural fit once error-corrected machines exist", winner: "quantum" },
  { task: "Factoring large integers", s: "Infeasible at cryptographic sizes", q: "Shor’s algorithm, at large scale", winner: "quantum" },
  { task: "Simulating quantum dynamics of small devices", s: "Tensor networks work well in many cases", q: "Active competition; claims keep being tested", winner: "mixed" },
  { task: "Combinatorial optimisation", s: "Excellent solvers and heuristics", q: "Unproven", winner: "mixed" },
  { task: "Decoding quantum error correction in real time", s: "Fast classical hardware does the decoding", q: "Needs it", winner: "mixed" },
];

const claimRows = [
  { year: "2019", who: "Google (Sycamore, 53 qubits)", claim: "Random circuit sampling in about 200 seconds, estimated at 10,000 years classically", response: "IBM argued disk-based simulation could do it in days; later tensor-network methods narrowed the gap further." },
  { year: "2023", who: "IBM (127-qubit Eagle)", claim: "Utility-scale experiment on the dynamics of a spin model, beyond brute-force simulation", response: "Several groups reproduced the results within weeks using tensor-network and related approximation methods." },
  { year: "2024", who: "Google (Willow, 105 qubits)", claim: "Below-threshold error correction, plus a random circuit sampling task estimated at an astronomically long classical time", response: "The error-correction result is widely seen as a real milestone. The sampling task is again a benchmark with no known practical use." },
  { year: "2025", who: "D-Wave (annealer)", claim: "Beyond-classical simulation of a magnetic material", response: "Classical researchers published tensor-network and other approaches that challenged the scope of the claim. The debate continued at the time of writing." },
];

const myths = [
  ["A quantum computer is a faster supercomputer.", "A supercomputer wins when a problem can be split into many pieces. A quantum computer helps only when the problem has structure that interference can use. They are different tools."],
  ["Quantum computers will replace supercomputers.", "Roadmaps from national labs and vendors place quantum processors next to supercomputers, as accelerators. Classical machines keep doing nearly all the work."],
  ["Adding qubits is like adding cores.", "Cores add throughput for independent work. Extra qubits add little unless they are high quality, well connected and error-corrected."],
  ["FLOPS can be compared with qubits.", "FLOPS count arithmetic operations. Qubits describe a different kind of state. A number of qubits says nothing about speed without quality and circuit depth."],
  ["If a supercomputer matches a quantum result, the quantum result was fake.", "Not necessarily. Matching a claim shows the benchmark was not beyond classical reach. It does not show quantum hardware is useless."],
  ["Quantum computers use less energy, so they are greener.", "Some analyses suggest potential energy benefits for specific tasks in the future, but there is no broad demonstration. Cooling and control systems use real power."],
  ["Supercomputers can already simulate any quantum computer.", "Only up to a limit. Exact simulation memory doubles with each qubit, and highly entangled circuits cannot be handled by approximation tricks."],
  ["Exascale means supercomputers have stopped improving.", "Classical high-performance computing keeps advancing in hardware, software and algorithms, so the target quantum machines must beat keeps moving."],
];

const faq = [
  { q: "Is a quantum computer more powerful than a supercomputer?", a: "Not in general. A quantum computer can outperform classical machines on specific problems, but it is not a faster general-purpose computer. For most workloads a supercomputer is much more capable and far more practical." },
  { q: "Can a supercomputer simulate a quantum computer?", a: "Yes, up to a limit. Exact state-vector simulation needs memory that doubles with each added qubit, so it tops out at roughly the high 40s of qubits on the largest machines. Approximate methods can go further for circuits with limited entanglement." },
  { q: "Why not just build a bigger supercomputer?", a: "More classical hardware cannot overcome exponential scaling for some problems. Simulating a quantum system with twice as many particles can need billions of times more resources, so adding machines does not help beyond a point." },
  { q: "How fast is the fastest supercomputer?", a: "The top systems on the TOP500 list have exceeded one exaflop, meaning a billion billion floating-point operations per second on a benchmark. The ranking changes, so check the current TOP500 list." },
  { q: "How many qubits equal one supercomputer?", a: "There is no such conversion. Qubits and FLOPS measure different things. What matters is whether a quantum algorithm exists for your task, and whether the hardware can run it reliably." },
  { q: "Which uses more energy, a quantum computer or a supercomputer?", a: "The largest supercomputers draw on the order of tens of megawatts. Today’s quantum systems use far less in total, but they also do far less. Future large machines will need more power, and efficiency comparisons depend on the task." },
  { q: "Do supercomputers and quantum computers work together?", a: "Increasingly yes. Several supercomputing centres have connected quantum processors to their classical systems for research, and fast classical computers are required for control and error decoding." },
  { q: "Did supercomputers beat Google’s quantum supremacy claim?", a: "They narrowed it. Improved classical algorithms reduced the estimated time for the 2019 task a great deal. The claim remains a landmark demonstration of hardware but not of practical usefulness." },
  { q: "Should students learn HPC or quantum computing?", a: "HPC skills are in steady demand and transfer well. Quantum skills are rarer and more specialised. Many hardware and software roles at the quantum frontier want a mix of both." },
];

const sources = [
  { t: "TOP500 list of the world’s most powerful supercomputers (updated twice a year).", u: "https://www.top500.org/" },
  { t: "Arute et al. (2019). Quantum supremacy using a programmable superconducting processor. Nature 574.", u: "https://arxiv.org/abs/1910.11574" },
  { t: "Pednault et al. (2019). Leveraging secondary storage to simulate deep 54-qubit Sycamore circuits.", u: "https://arxiv.org/abs/1910.09534" },
  { t: "Kim et al. (2023). Evidence for the utility of quantum computing before fault tolerance. Nature 618.", u: "" },
  { t: "Tindall et al. (2024). Efficient tensor network simulation of IBM’s Eagle kicked Ising experiment. PRX Quantum 5.", u: "https://arxiv.org/abs/2306.14887" },
  { t: "Google Quantum AI (2024/2025). Quantum error correction below the surface code threshold. Nature.", u: "https://arxiv.org/abs/2408.13687" },
  { t: "Häner, T. and Steiger, D. (2017). 0.5 petabyte simulation of a 45-qubit quantum circuit. SC17.", u: "https://arxiv.org/abs/1704.01127" },
  { t: "Preskill, J. (2018). Quantum computing in the NISQ era and beyond. Quantum 2, 79.", u: "https://arxiv.org/abs/1801.00862" },
  { t: "Feynman, R. P. (1982). Simulating physics with computers. International Journal of Theoretical Physics 21.", u: "" },
];

export default function QuantumVsSupercomputersPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "Article", headline: "Quantum Computers vs Supercomputers: The Complete Comparison", author: { "@type": "Organization", name: "QuantumAtlas" }, dateModified: "2026-11-30" },
    ],
  };

  return (
    <article className="max-w-content mx-auto px-6 py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Comparison guide</p>
      <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink mb-5 max-w-3xl">Quantum Computers vs Supercomputers: The Complete Comparison</h1>
      <p className="text-lg text-ink-muted leading-relaxed max-w-2xl mb-3">
        If supercomputers are already unimaginably fast, why build quantum computers at all? Because they are not
        competing on the same axis. This guide explains how each machine is built, how each is measured, where one
        stops and the other begins, and what the history of “quantum beats supercomputer” headlines really shows.
      </p>
      <p className="text-sm text-ink-soft max-w-2xl mb-10">About a 22 minute read. Last reviewed {REVIEW}. Sources at the end.</p>

      <nav aria-label="Contents" className="rounded-xl border border-line bg-paper p-5 max-w-2xl mb-12">
        <p className="font-mono text-[11px] uppercase tracking-widest text-ink-soft mb-3">In this guide</p>
        <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm list-decimal list-inside">
          {toc.map(([id, label]) => (<li key={id}><a href={`#${id}`} className="text-quantum hover:underline">{label}</a></li>))}
        </ol>
      </nav>

      <div className="prose-quantum max-w-2xl">
        <blockquote>
          <strong>The short version.</strong> A supercomputer is an enormous classical machine built for parallel number
          crunching. A quantum computer is a small, delicate machine built for a narrow set of problems that classical
          machines handle badly. More supercomputer does not turn into a quantum computer, and more qubits do not turn
          into a supercomputer. In the future they are expected to work side by side.
        </blockquote>

        <h2 id="what-super">What a supercomputer actually is</h2>
        <p>
          A supercomputer is a very large collection of ordinary processing hardware, thousands of nodes each with CPUs and
          usually GPUs, linked by a fast network and sharing a parallel file system. It uses the same bit-based logic as
          your phone. What makes it special is scale and coordination: a single job can be split across hundreds of
          thousands of cores that exchange data many times a second. The top systems, such as those listed by{" "}
          <a href="https://www.top500.org/" target="_blank" rel="noopener noreferrer">TOP500</a>, have crossed the exascale barrier of a billion billion floating-point operations per second.
        </p>
        <h3>What supercomputers are used for</h3>
        <ul>
          <li><strong>Weather and climate:</strong> grids of the atmosphere and oceans stepped forward in time.</li>
          <li><strong>Physics and engineering:</strong> fusion, nuclear stockpile science, fluid flow, crash tests and materials.</li>
          <li><strong>Life sciences:</strong> molecular dynamics, genomics and drug screening.</li>
          <li><strong>AI:</strong> training large models, which uses the same GPU-based hardware.</li>
          <li><strong>Cosmology and astrophysics:</strong> simulating the evolution of galaxies and the universe.</li>
        </ul>
        <p>
          The unifying feature is that these problems break into many pieces that can run in parallel. More hardware
          means a finer grid, a larger model or a faster answer. That is what makes classical scaling so dependable.
        </p>

        <h2 id="what-quantum">What a quantum computer actually is</h2>
        <p>
          A quantum computer controls a small number of <Link href="/dictionary/qubit">qubits</Link> with great precision. Through{" "}
          <Link href="/dictionary/superposition">superposition</Link>, <Link href="/dictionary/entanglement">entanglement</Link> and{" "}
          <Link href="/dictionary/quantum-interference">interference</Link>, it can run algorithms with no classical equivalent. The machine is
          not parallel in the supercomputer sense. It has no thousands of workers. It has a single quantum state whose
          amplitudes are shaped by gates, and the speedup comes from the mathematics of that state.
        </p>
        <p>
          That design has costs. Qubits are fragile, error rates are many orders of magnitude worse than classical logic, and
          the machines need cryogenic or vacuum systems and extensive control electronics. Today’s devices are{" "}
          <Link href="/dictionary/nisq">NISQ</Link> machines; the path to reliable ones runs through{" "}
          <Link href="/learn/quantum-error-correction">error correction</Link>. For the fundamentals, read{" "}
          <Link href="/quantum-vs-classical">quantum vs classical computing</Link>.
        </p>

        <h2 id="table">Side-by-side comparison</h2>
      </div>

      <div className="overflow-x-auto my-8 max-w-4xl">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-quantum-50">
              <th className="text-left p-3 border border-line font-semibold text-ink w-1/4">Aspect</th>
              <th className="text-left p-3 border border-line font-semibold text-ink w-[37.5%]">Supercomputer</th>
              <th className="text-left p-3 border border-line font-semibold text-quantum w-[37.5%]">Quantum computer</th>
            </tr>
          </thead>
          <tbody>
            {compareRows.map((r, i) => (
              <tr key={r.a} className={i % 2 === 0 ? "bg-surface" : "bg-paper"}>
                <td className="p-3 border border-line font-semibold text-ink">{r.a}</td>
                <td className="p-3 border border-line text-ink-muted">{r.s}</td>
                <td className="p-3 border border-line text-ink-muted">{r.q}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-quantum max-w-2xl">
        <h2 id="measure">How each is measured, and why the numbers cannot be compared</h2>
        <h3>Supercomputers: FLOPS and benchmarks</h3>
        <p>
          Supercomputers are ranked by the speed at which they solve a large dense system of linear equations (the LINPACK
          benchmark), reported in FLOPS. Other benchmarks test memory access and sparse problems, since real applications
          do not behave like LINPACK. A higher FLOPS number means more arithmetic per second, and it is a fair measure of
          throughput for parallel numerical work.
        </p>
        <h3>Quantum computers: quality over quantity</h3>
        <p>
          A qubit count alone is not a performance number. Useful measures include{" "}
          <Link href="/dictionary/gate-fidelity">gate fidelity</Link>, <Link href="/dictionary/coherence-time">coherence time</Link>,{" "}
          <Link href="/dictionary/circuit-depth">circuit depth</Link>, connectivity, <Link href="/dictionary/quantum-volume">quantum volume</Link> and, for
          error-corrected machines, the number and error rate of <Link href="/dictionary/logical-qubit">logical qubits</Link>. Vendors
          choose different headline metrics, which is another reason quantum marketing is hard to compare. See the{" "}
          <Link href="/hardware">hardware database</Link> for real specifications.
        </p>
        <p>
          The key point is that you cannot convert between the two. Asking how many qubits equal a supercomputer is like
          asking how many telescopes equal a microscope. What counts is whether a quantum algorithm exists for the
          task and whether the machine can run it reliably.
        </p>

        <h2 id="wall">The simulation wall: where classical stops scaling</h2>
        <p>
          The deepest reason to build quantum computers comes from a simple fact. To describe n qubits exactly, a classical
          computer must store 2^n numbers. Add one qubit and the memory doubles. A machine with roughly ten petabytes of
          memory, about the scale of a top supercomputer, can hold an exact state for only a little under 50 qubits. Ten more
          qubits needs a thousand times more memory. This is the exponential wall.
        </p>
      </div>

      <SimulationWall />

      <div className="prose-quantum max-w-2xl">
        <p>
          Simulating physical systems with many interacting quantum particles runs into the same wall, which is why
          Richard Feynman proposed quantum computers for the job in 1981. Chemists use clever approximations, such as
          density functional theory and tensor networks, that work well for many molecules. The problem arises for strongly
          correlated systems, where electrons are tightly entangled and approximations break down, such as certain catalysts
          and exotic materials. A quantum computer represents the state naturally and does not face that blow-up.
        </p>
        <h3>The wall is not absolute</h3>
        <p>
          Supercomputers have simulated quantum circuits of around 45 qubits exactly, using hundreds of terabytes of memory,
          as in a 2017 demonstration by Häner and Steiger. Tensor-network methods go much further for circuits that are shallow
          or lightly entangled, and noisy circuits are often easier to simulate than ideal ones because noise destroys
          entanglement. Part of the contest between supercomputers and quantum devices is exactly this: how entangled and
          deep a circuit must be before approximations stop working.
        </p>

        <h2 id="claims">Quantum advantage claims and classical rebuttals</h2>
        <p>
          Headlines about quantum devices beating supercomputers follow a pattern. A group announces a task that was
          hard for the best known classical method. Classical researchers then look for a smarter way. Sometimes the gap
          narrows or closes. The table lists the best-known cases.
        </p>
      </div>

      <div className="overflow-x-auto my-8 max-w-4xl">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-quantum-50">
              <th className="text-left p-3 border border-line font-semibold text-ink">Year</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Who</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Claim</th>
              <th className="text-left p-3 border border-line font-semibold text-ink">Classical response</th>
            </tr>
          </thead>
          <tbody>
            {claimRows.map((r, i) => (
              <tr key={r.year + r.who} className={i % 2 === 0 ? "bg-surface" : "bg-paper"}>
                <td className="p-3 border border-line font-mono text-quantum">{r.year}</td>
                <td className="p-3 border border-line font-semibold text-ink">{r.who}</td>
                <td className="p-3 border border-line text-ink-muted">{r.claim}</td>
                <td className="p-3 border border-line text-ink-muted">{r.response}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-quantum max-w-2xl">
        <p>
          This pattern does not mean the claims were dishonest, and it does not mean quantum computers are a dead end.
          Each round teaches both sides something, and the classical methods developed in response are valuable in
          their own right. What the history shows is that “beyond classical” is a moving line, and that any claim has to be
          judged against the best classical method available once experts have had time to respond. See{" "}
          <Link href="/dictionary/random-circuit-sampling">random circuit sampling</Link>, <Link href="/dictionary/quantum-supremacy">quantum supremacy</Link> and{" "}
          <Link href="/dictionary/quantum-advantage">quantum advantage</Link>, and our guide on{" "}
          <Link href="/news/how-to-read-quantum-news">how to read quantum news</Link>.
        </p>
        <p>
          The error-correction results are a different kind of milestone. When Google Quantum AI reported in 2024 that a
          larger error-correcting code produced fewer logical errors than a smaller one, it showed progress on the thing
          that must be solved for useful machines, regardless of any benchmark against a supercomputer.
        </p>

        <h2 id="where">Who wins where</h2>
      </div>

      <div className="overflow-x-auto my-8 max-w-4xl">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-quantum-50">
              <th className="text-left p-3 border border-line font-semibold text-ink w-1/4">Task</th>
              <th className="text-left p-3 border border-line font-semibold text-ink w-[30%]">Supercomputer</th>
              <th className="text-left p-3 border border-line font-semibold text-ink w-[30%]">Quantum computer</th>
              <th className="text-left p-3 border border-line font-semibold text-ink w-[12%]">Edge</th>
            </tr>
          </thead>
          <tbody>
            {whereRows.map((r, i) => (
              <tr key={r.task} className={i % 2 === 0 ? "bg-surface" : "bg-paper"}>
                <td className="p-3 border border-line font-medium text-ink">{r.task}</td>
                <td className="p-3 border border-line text-ink-muted">{r.s}</td>
                <td className="p-3 border border-line text-ink-muted">{r.q}</td>
                <td className="p-3 border border-line text-center">
                  {r.winner === "super" && <span className="inline-block bg-paper text-ink-soft font-mono text-[11px] px-2 py-0.5 rounded-full border border-line">Supercomputer</span>}
                  {r.winner === "quantum" && <span className="inline-block bg-quantum-50 text-quantum font-mono text-[11px] px-2 py-0.5 rounded-full font-semibold">Quantum (long term)</span>}
                  {r.winner === "mixed" && <span className="inline-block bg-collapse-50 text-collapse font-mono text-[11px] px-2 py-0.5 rounded-full">Mixed</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose-quantum max-w-2xl">
        <h3>A useful analogy</h3>
        <p>
          A supercomputer is a huge fleet of delivery trucks. You can always add more trucks to move more cargo. A quantum
          computer is like an MRI scanner, a specialised instrument built to see something trucks cannot. You would not
          deliver parcels with an MRI scanner, and no number of trucks will image a brain. The analogy has limits, since a
          quantum computer is still a computer, but it captures why the question “which is stronger” has no single answer.
        </p>

        <h2 id="energy">Energy and cost</h2>
        <p>
          The largest supercomputers draw on the order of tens of megawatts, comparable to a small town, and cost hundreds of
          millions of dollars to build. Quantum computers are cheaper in absolute terms today, but they are also tiny in
          capability. Power use depends on the platform. Superconducting systems need dilution refrigerators and a rack of
          control electronics; trapped-ion and neutral-atom systems need lasers, vacuum systems and optics. A system drawing tens
          of kilowatts is typical for current devices, though precise numbers vary by machine.
        </p>
        <p>
          Researchers have suggested that, for some tasks, a quantum computer could eventually use much less energy than the
          classical machine needed to match it. This is a promising argument but not yet a demonstrated one. A fair statement is
          that energy efficiency is an open research question, and that large fault-tolerant machines, which need many
          physical qubits and fast classical decoders, will have their own substantial energy needs. Most users reach quantum
          hardware through the <Link href="/dictionary/quantum-cloud-computing">cloud</Link> rather than owning it.
        </p>

        <h2 id="hybrid">Hybrid HPC and quantum: the real future</h2>
        <p>
          The consensus picture is integration. A quantum processor is installed in or near a supercomputing centre and used as
          one more accelerator, alongside CPUs and GPUs. A typical job runs mostly on classical hardware, calls the quantum
          processor for a specific step, and continues with the result. Several national laboratories and research centres in
          Europe, Japan and the United States have connected or are connecting quantum systems to their classical machines, and
          vendors and software providers offer tools aimed at this workflow.
        </p>
        <h3>Why classical hardware is essential to quantum</h3>
        <ul>
          <li><strong>Error decoding:</strong> error-correcting codes produce streams of syndrome data that must be processed within microseconds by fast classical hardware (<Link href="/dictionary/syndrome-measurement">syndrome measurement</Link>).</li>
          <li><strong>Control:</strong> pulse generation, calibration and scheduling are classical tasks.</li>
          <li><strong>Pre- and post-processing:</strong> preparing a problem for a quantum circuit and interpreting the results.</li>
          <li><strong>Variational loops:</strong> algorithms such as <Link href="/algorithms/vqe">VQE</Link> alternate between a quantum circuit and a classical optimiser.</li>
          <li><strong>Verification:</strong> checking quantum answers on smaller instances with classical simulation.</li>
        </ul>
        <p>
          In other words, quantum computers need supercomputers more than the other way round. This is why the quantum
          industry talks about “quantum-centric supercomputing” and why classical HPC skills are valuable in the field.
        </p>

        <h2 id="myths">Myths about quantum computers and supercomputers</h2>
        {myths.map(([m, c], i) => (
          <div key={i}>
            <h3>{i + 1}. “{m}”</h3>
            <p>{c}</p>
          </div>
        ))}
        <p>More in our <Link href="/myths">myths page</Link> and the <Link href="/hype-cycle">hype cycle</Link>.</p>

        <h2 id="future">What to expect</h2>
        <ol>
          <li><strong>Near term:</strong> supercomputers remain the workhorse. Quantum devices are used for research, algorithm testing and education, with growing integration into HPC centres.</li>
          <li><strong>Medium term:</strong> small error-corrected machines tackle chemistry and materials problems, with results checked against the best classical methods. Expect more claims and more rebuttals.</li>
          <li><strong>Long term:</strong> fault-tolerant machines of substantial size appear, if engineering milestones are met. Even then, nearly all everyday computation stays classical.</li>
        </ol>
        <p>
          Classical machines will not stand still either, so the point at which quantum beats classical on a given task is a
          moving target. Follow developments on the <Link href="/news">quantum news</Link> page.
        </p>

        <h2 id="careers">Careers and learning</h2>
        <p>
          High-performance computing is an established career path with openings in research labs, cloud providers and industry.
          Quantum roles are fewer and more specialised, though growing. People who combine both, for example in parallel
          programming, numerical methods and low-level performance engineering, are valuable to quantum hardware and software
          companies. Explore the <Link href="/jobs">jobs hub</Link>, the <Link href="/courses">course catalogue</Link> and{" "}
          <Link href="/tracks">country tracks</Link> to plan a path, or start with <Link href="/learn/quantum-hardware">quantum hardware explained</Link>.
        </p>

        <h2 id="faq">Frequently asked questions</h2>
        {faq.map((f) => (
          <div key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}

        <h2 id="sources">Sources and further reading</h2>
        <p>Rankings, power figures and recent claims change quickly. Check the TOP500 list and the latest papers before relying on specific numbers.</p>
        <ul>
          {sources.map((s) => (<li key={s.t}>{s.u ? <a href={s.u} target="_blank" rel="noopener noreferrer">{s.t}</a> : s.t}</li>))}
        </ul>
        <blockquote>
          This guide is educational and was last reviewed in {REVIEW}. If you notice an error, tell us through the{" "}
          <Link href="/contact">contact page</Link>.
        </blockquote>
      </div>

      <div className="mt-12 rounded-2xl bg-quantum-50 border border-quantum-100 p-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-quantum mb-2">Related comparisons</p>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/quantum-vs-classical" className="text-quantum hover:underline">→ Quantum vs classical computing</Link>
          <Link href="/quantum-vs-ai" className="text-quantum hover:underline">→ Quantum vs AI</Link>
          <Link href="/quantum-vs-blockchain" className="text-quantum hover:underline">→ Quantum vs blockchain</Link>
          <Link href="/hardware" className="text-quantum hover:underline">→ Hardware database</Link>
        </div>
      </div>
    </article>
  );
}
