import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const clops: DictionaryTerm = {
  slug: "clops",
  term: "CLOPS",
  shortDefinition: "Circuit Layer Operations Per Second: a speed benchmark proposed by IBM that counts how many quantum-volume circuit layers a whole system (cloud, compiler, control electronics and qubits together) can execute per second on a fixed workload of parameterised circuits.",
  category: "Benchmarks & Metrics",
  definition: "Gate times say how fast a single operation is on the chip, but a user waits for much more than gates: the circuit has to be compiled for the control electronics, uploaded, run shot after shot with delays between shots, and the results sent back, often before the next circuit can be chosen. CLOPS, proposed by Wack and colleagues at IBM in 2021, measures the speed of that whole pipeline. It uses the same kind of random circuits as the quantum volume test, but leaves the two-qubit blocks parameterised. One hundred circuit templates are each run ten times, with new parameters generated from the previous run's results, and 100 shots each. CLOPS is the total number of circuit layers executed divided by the total wall-clock time. In the original paper, a small 5-qubit device scored 1,419 CLOPS and a 65-qubit device 753, even though the larger chip ran the actual circuits slightly faster; almost all the time went into compilation and data transfer.",
  technicalDefinition: "Wack et al. (arXiv:2110.14108) define CLOPS = M × K × S × D / (time taken), with M = 100 parameterised quantum-volume template circuits, K = 10 parameter updates per template, S = 100 shots per circuit and D = log₂ QV layers per circuit. Each template fixes the random permutation layers of a QV model circuit and leaves every SU(4) block parameterised. The parameters for update k > 0 are generated from a pseudo-random generator seeded by the output of update k − 1, so each circuit must wait for its predecessor's results. Circuits must use the same qubits, gate lengths and inter-circuit delays used to establish the device's QV; otherwise they may be executed in any order. The timer covers parameter updates, job submission, run-time compilation, control-electronics loading, execution, shot delays and returning results.",
  analogy: "Judging a restaurant's kitchen not by how fast the chef chops an onion, but by how many complete orders it serves per hour, including taking the order, plating and carrying it out. A brilliant chef in a kitchen with a slow ordering system still serves few meals.",
  useCases: [
    "Comparing the end-to-end throughput of quantum computing systems on a common workload",
    "Finding where time goes in the execution stack (compilation, data transfer, shot delays, gates)",
    "Tracking improvements in control software and electronics, not only in qubits",
    "Estimating how long iterative hybrid algorithms will take on a system",
  ],
  relatedTerms: [
    { slug: "quantum-volume", term: "Quantum Volume" },
    { slug: "layer-fidelity", term: "Layer Fidelity" },
    { slug: "variational-quantum-algorithm", term: "Variational Quantum Algorithm" },
    { slug: "transpilation", term: "Transpilation" },
    { slug: "superconducting-qubit", term: "Superconducting Qubit" },
    { slug: "trapped-ion-qubit", term: "Trapped-Ion Qubit" },
    { slug: "mirror-circuits", term: "Mirror Circuits" },
  ],
  misconceptions: [
    "CLOPS is not gate speed. In Wack et al.'s measurements, time actually spent executing circuits was about 2–2.5 seconds out of 350–660 seconds; run-time compilation and data transfer dominated.",
    "A larger device is not automatically faster or slower. Wack et al. found the 65-qubit system slowest overall, although its circuit execution time was the shortest of the three broken down, because more control electronics had to be initialised and loaded.",
    "CLOPS cannot be compared across different quality levels without care. Circuit depth D = log₂ QV, so a system with higher quantum volume runs deeper circuits in the same benchmark.",
    "Faster qubits do not alone give high CLOPS. Wack et al. note that superconducting repetition and gate rates can be orders of magnitude faster than trapped ions, but the software and data-transfer stack also matters.",
  ],
  comparison: [
    "CLOPS vs quantum volume: QV measures quality (the largest square random circuit run reliably); CLOPS measures speed on QV-type circuits at the device's QV.",
    "CLOPS vs number of qubits: Wack et al. propose scale (qubit count), quality (QV) and speed (CLOPS) as three separate attributes.",
    "CLOPS vs gate time: gate time is one component of circuit execution; CLOPS also counts shot delays, compilation, electronics loading and data transfer.",
    "CLOPS vs layer fidelity: layer fidelity is a quality measure across many qubits; McKay et al. mention CLOPS as one of the few speed benchmarks.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Proposed by", value: "Wack et al. (IBM Quantum), arXiv:2110.14108, October 2021" },
    { label: "Formula", value: "CLOPS = M × K × S × D / time, with M = 100, K = 10, S = 100, D = log₂ QV" },
    { label: "Measured (QV 32 systems)", value: "1,419 CLOPS (5 qubits) down to 753 CLOPS (65 qubits)" },
    { label: "Shot delay", value: "250 µs between shots on all three systems" },
    { label: "Main cost", value: "Run-time compilation and data transfer, two orders of magnitude above circuit execution" },
  ],
  article: [
    {
      h: "Why a separate speed benchmark",
      p: [
        "Wack et al. argue that performance is the amount of useful work done per unit time, and that it has three attributes: scale (number of qubits), quality (quantum volume) and speed. Applications increasingly combine quantum circuits with classical processing, so a speed benchmark has to include the interaction between the two. They compare this with synthetic classical benchmarks that report a processor's clock rate while ignoring data movement between CPU, cache and memory, and note that quantum data cannot be kept between invocations, so data transfer matters even more.",
      ],
    },
    {
      h: "The procedure",
      p: [
        "One hundred quantum-volume model circuits are generated with their random permutation layers fixed and every SU(4) two-qubit block left as a parameterised template. Each template is run ten times. The first parameters come from a pseudo-random generator; each later set is generated from a generator seeded with the previous run's output, so a circuit cannot start until its predecessor has returned. Wack et al. describe this as simulating the parameter updates of iterative quantum algorithms. Each circuit runs 100 shots, a compromise between measuring only setup time and the shot counts typical for estimating an observable.",
        "Circuits must run on the same qubits with the same gate lengths and delays used when the device's QV was established, so that the circuits produce meaningful results. Within those rules they can be scheduled in any order to make the best use of the system. The clock starts after the templates are generated and stops when every result is back.",
      ],
      formula: ["CLOPS = (M × K × S × D) / (total time)", "M = 100, K = 10, S = 100, D = log₂ QV"],
    },
    {
      h: "What the first measurements showed",
      p: [
        "Wack et al. benchmarked three IBM systems, all with quantum volume 32 and the same 250 µs delay between shots, ranging from 5 to 65 qubits. The 5-qubit ibmq_bogota reached 1,419 CLOPS and the 65-qubit ibmq_brooklyn 753. Their breakdown shows why: the time spent executing circuits was only 2.0–2.5 s on every device, the shot delay a fixed 25 s, and run-time compilation plus data transfer 325–637 s. Larger machines need larger control-electronics complexes that take longer to initialise and load, and circuits must be compiled into instructions for those electronics. The authors expected these overheads to fall with a new compiler for OpenQASM 3 and other software changes.",
      ],
      table: {
        head: ["System", "Total time (s)", "Circuit execution (s)", "Shot delay (s)", "Compilation and data transfer (s)", "CLOPS"],
        rows: [
          ["ibmq_bogota (5 qubits)", "352.2", "2.5", "25.0", "324.7", "1,419"],
          ["ibmq_toronto", "525.7", "2.4", "25.0", "498.4", "≈951 (QuantumAtlas)"],
          ["ibmq_brooklyn (65 qubits)", "663.6", "2.0", "25.0", "636.6", "753"],
        ],
        caption: "Times from Fig. 5 of Wack et al., arXiv:2110.14108. CLOPS for bogota and brooklyn are quoted in the paper's text; the toronto value is 500,000 / 525.7 computed by QuantumAtlas.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Reproducing the reported CLOPS",
      setup: "For QV = 32, compute the total number of layers in the benchmark, then divide by the measured times.",
      steps: [
        "D = log₂ 32 = 5.",
        "Layers = 100 × 10 × 100 × 5 = 500,000.",
        "Bogota: 500,000 / 352.2 s = 1,420. Brooklyn: 500,000 / 663.6 s = 753.",
      ],
      result: "These match the 1,419 and 753 CLOPS quoted in the paper (the small difference is rounding of the time). QuantumAtlas arithmetic.",
    },
    {
      title: "Where does the 25 s of shot delay come from?",
      setup: "Each system waits 250 µs between shots. Count all shots in the benchmark.",
      steps: [
        "Shots = M × K × S = 100 × 10 × 100 = 100,000.",
        "Delay = 100,000 × 250 µs = 25 s.",
        "Share of bogota's total: 25 / 352.2 = 7%. Circuit execution: 2.5 / 352.2 = 0.7%.",
      ],
      result: "The delay between shots alone takes ten times longer than running the gates, and compilation plus data transfer takes over 90%. QuantumAtlas arithmetic from the paper's breakdown.",
    },
    {
      title: "What if compilation and transfer were removed?",
      setup: "As a thought experiment, keep circuit execution and shot delay from bogota's breakdown but set compilation and data transfer to zero.",
      steps: [
        "Time = 2.5 + 25.0 = 27.5 s.",
        "CLOPS = 500,000 / 27.5 ≈ 18,000.",
        "If the shot delay were also cut tenfold to 25 µs: time = 2.5 + 2.5 = 5 s → 100,000 CLOPS.",
      ],
      result: "The software stack, not the qubits, limited speed by more than an order of magnitude in 2021, and after that the inter-shot delay is the next bottleneck. Hypothetical scenario; QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "What does each of M, K, S and D stand for in the CLOPS formula?", a: "M: number of circuit templates (100); K: parameter updates per template (10); S: shots per circuit (100); D: layers per circuit, log₂ QV." },
    { q: "Why are parameters for run k generated from the output of run k − 1?", a: "To simulate the parameter updates of iterative quantum algorithms, so a circuit cannot run until the previous one has returned its results." },
    { q: "For a system with QV = 128 that takes 1,000 s, what is CLOPS?", a: "D = 7; layers = 100 × 10 × 100 × 7 = 700,000; CLOPS = 700." },
    { q: "In Wack et al.'s data, what dominated total time?", a: "Run-time compilation and data transfer." },
    { q: "Why must the benchmark use the same qubits and delays as the QV measurement?", a: "So the circuits run in a regime where the system produces meaningful (quality-certified) results; speed is measured at the stated quality." },
  ],
  tryIt: [
    { label: "Quantum Volume Lab", href: "/quantum-volume-lab" },
    { label: "Model circuits and heavy outputs (guide)", href: "/quantum-volume-lab/model-circuits-and-heavy-outputs" },
    { label: "Quantum Volume (dictionary)", href: "/dictionary/quantum-volume" },
  ],
  sources: [
    { label: "A. Wack, H. Paik, A. Javadi-Abhari, P. Jurcevic, I. Faro, J. M. Gambetta, B. R. Johnson, “Scale, Quality, and Speed: three key attributes to measure the performance of near-term quantum computers”, arXiv:2110.14108", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the definition, procedure, formula, the three-system measurements (QV 32, 250 µs delay, 5–65 qubits, 1,419 and 753 CLOPS) and the Fig. 5 time breakdown.", href: "https://arxiv.org/abs/2110.14108" },
    { label: "D. C. McKay et al., “Benchmarking Quantum Processor Performance at Scale”, arXiv:2311.05933", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the remark that CLOPS is one of few proposed speed benchmarks.", href: "https://arxiv.org/abs/2311.05933" },
    { label: "QuantumAtlas calculation", note: "Layer counts, CLOPS recomputations, shot-delay totals and the hypothetical scenarios computed with NumPy on 9 December 2026." },
  ],
};
