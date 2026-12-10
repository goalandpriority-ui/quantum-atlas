import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026.
export const earlyFaultTolerance: DictionaryTerm = {
  slug: "early-fault-tolerance",
  term: "Early Fault Tolerance (EFTQC)",
  shortDefinition: "The expected stage between noisy intermediate-scale devices and fully fault-tolerant machines, in which error correction works but only a limited number of logical qubits and logical operations are available. Katabarwa et al. tie it to physical error rates that still worsen as devices grow; Lin and Tong describe it as having few logical qubits, few controlled operations and a strong preference for short circuits. Algorithms for this stage trade deep circuits for more repetitions.",
  category: "Industry & Era",
  definition: "Early fault-tolerant quantum computing (EFTQC) names a stage, not a device type. Machines in this stage run quantum error correction and can therefore suppress errors below the physical level, but they cannot yet scale that protection without limit. Katabarwa, Gratsea, Caesura and Johnson (2023) make the idea quantitative. The threshold theorems assume that the physical error rate stays fixed as a machine grows; in real devices problems such as frequency crowding in superconducting chips or cross-mode coupling in ion traps make the worst-case error rate rise with qubit number. They model this as p_phys = p₀ Q_phys^{1/s}, where s is a 'scalability' parameter, and show that any finite s creates a largest useful machine and therefore a largest problem it can solve. They define EFTQC as the regime where the largest computations are limited by this maximum useful number of physical qubits. Lin and Tong (2021) list the practical traits algorithm designers should expect: limited logical qubits, few controlled operations, and a preference for running a shallow circuit many times over a deep circuit a few times. Algorithms built for these traits, such as single-ancilla phase estimation methods, can keep Heisenberg-limited precision while cutting circuit depth. In Katabarwa et al.'s example, one such algorithm extends the largest solvable phase-estimation instance from about 90 to over 130 logical qubits on a machine of about one million physical qubits.",
  technicalDefinition: "Scalability model: p_phys(Q_phys) = p₀ Q_phys^{1/s}. The physical error rate reaches the threshold p_th at Q_max = (p_th/p₀)^s; with the surface-code model p_L = A (p_phys/p_th)^{(d+1)/2}, Q_phys = 2(d+1)² Q_L and the requirement p_L ≤ p_C/G_C with G_C = α Q_L^β, the best machine size is Q_opt = (1/e²)(p_th/p₀)^s. Parameters in their example: A = 0.1, p_th = 0.01, p₀ = 10⁻⁴, s = 3.5, α = 4.12 × 10⁹, β = 0.515, p_C = 0.1, giving Q_opt ≈ 1.35 × 10⁶ and a maximum of about 90 logical qubits for standard phase estimation. Lin–Tong algorithm: one ancilla, Hadamard-test circuits with e^{−iτkH}, total evolution time Õ(ε⁻¹ poly(p₀⁻¹)) (Heisenberg-limited) and maximal evolution time Õ(ε⁻¹ polylog(ε⁻¹p₀⁻¹)), where p₀ there is the overlap with the ground state.",
  analogy: "A new airline with a few good planes but no large fleet yet. It can already fly safely, so it is past the 'experimental aircraft' stage, but it cannot run long-haul routes that need many planes in rotation. It does better by planning many short flights than a few very long ones. Early fault-tolerant algorithms make the same choice: many short, protected circuits instead of one long one.",
  useCases: [
    "Choosing algorithms (single-ancilla phase estimation, robust phase estimation) for machines with tens to hundreds of logical qubits",
    "Ground-state energy estimation with short circuits and classical post-processing",
    "Planning hardware: how much the scalability of error rates limits useful machine size",
    "Comparing the value of better algorithms against more qubits",
  ],
  relatedTerms: [
    { slug: "fault-tolerant-quantum-computer", term: "Fault-Tolerant Quantum Computer" },
    { slug: "nisq", term: "NISQ" },
    { slug: "quantum-phase-estimation", term: "Quantum Phase Estimation" },
    { slug: "threshold-theorem", term: "Threshold Theorem" },
    { slug: "logical-qubit", term: "Logical Qubit" },
    { slug: "surface-code", term: "Surface Code" },
    { slug: "quantum-roadmap", term: "Quantum Roadmap" },
  ],
  misconceptions: [
    "Early fault tolerance is not NISQ with a new name. The computation runs on error-corrected logical qubits; NISQ runs directly on physical qubits.",
    "It is not defined by a fixed qubit count. Katabarwa et al. place the NISQ-to-EFTQC transition at roughly 100 to 10,000 physical qubits and the move to full fault tolerance around 10⁶–10⁸, depending on parameters.",
    "Shallow-circuit algorithms do not lose precision for free. They keep Heisenberg scaling in total evolution time but need many more circuit repetitions.",
    "Adding qubits does not always help. If error rates rise with machine size, beyond the optimal size a larger code adds more errors than it removes.",
  ],
  comparison: [
    "EFTQC vs NISQ: both have limited resources, but EFTQC uses error correction and can suppress errors; NISQ relies on error mitigation.",
    "EFTQC vs FTQC: Katabarwa et al. call it FTQC when computations are limited by run time and energy rather than by how many physical qubits can usefully be built.",
    "Textbook phase estimation vs single-ancilla methods: the textbook version needs many ancilla qubits and an inverse QFT; Lin–Tong uses one ancilla and post-processing.",
    "Scale-independent vs scale-dependent error: the threshold theorem assumes the first; EFTQC is defined by the transition away from the second.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Scalability model", value: "p_phys = p₀ Q_phys^{1/s} (Katabarwa et al., 2023)" },
    { label: "Optimal size, s = 3.5, p₀ = 10⁻⁴", value: "≈ 1.35 × 10⁶ physical qubits" },
    { label: "Reach of standard QPE there", value: "≈ 90 logical qubits; > 130 with an early-FT algorithm" },
    { label: "Trade-off in that example", value: "100× fewer operations per circuit, 10,000× more repetitions" },
    { label: "Lin–Tong method", value: "One ancilla, Heisenberg-limited ground-state energy estimation (arXiv 2021)" },
  ],
  article: [
    {
      h: "Why 'early' and 'fault-tolerant' pull against each other",
      p: [
        "Fault tolerance promises that errors can be suppressed as much as needed, at polylogarithmic cost, once the physical error rate is below threshold. The catch is the assumption hidden in the proofs: that each physical operation keeps the same error rate however large the machine becomes. Katabarwa et al. call this the scalability requirement. In today's hardware it fails in specific, engineering ways. More fixed-frequency transmons on a chip leave fewer safe frequencies for each gate; more control lines mean more stray coupling and harder calibration; more ions in a trap mean more motional modes that a gate can disturb by accident.",
        "Their model captures this with one parameter. Infinite s means scale-independent error, the threshold-theorem world. A finite s means that the worst-case error grows as a power of the qubit count, so at Q_max = (p_th/p₀)^s the device reaches threshold and error correction stops helping. Before that point there is an optimum, Q_opt = Q_max/e², beyond which making the code larger buys less than it costs. The largest problem the machine can solve, its 'reach', follows from these numbers.",
        "In this picture the early fault-tolerant era is the period when machines can run error correction usefully but their reach is capped by Q_opt. Katabarwa et al. sketch the NISQ-to-EFTQC transition in the range of 100 to 10,000 physical qubits and the EFTQC-to-FTQC transition between about 10⁶ and 10⁸, the scale at which problems like the chemistry estimates they cite become limited by a month of run time rather than by qubit count. Those ranges depend on their chosen parameters and are a framework for thinking, not a forecast.",
      ],
      formula: ["p_phys(Q) = p₀ Q^{1/s}", "Q_max = (p_th/p₀)^s,   Q_opt = Q_max / e²"],
    },
    {
      h: "Algorithms for limited machines",
      p: [
        "Lin and Tong set three design goals for ground-state energy estimation on early fault-tolerant hardware: Heisenberg-limited precision (total evolution time of order 1/ε up to factors in the overlap with the ground state), at most one ancilla qubit, and a maximal single-circuit evolution time of order 1/ε up to polylog factors. Their method samples a Hadamard-test circuit with controlled time evolution, builds an approximate cumulative distribution function of the spectral measure from the samples, and reads the ground-state energy off where that function first jumps. They report it as the first method meeting all three goals.",
        "Katabarwa et al. use a related method, randomized Fourier estimation, as their example. Each run picks a random power k between 0 and K − 1 and a random phase φ, runs the Hadamard test, and records a ±1 outcome with probabilities ½(1 ± cos(kθ + φ)). Lowering K shortens each circuit; to keep precision, the number of repetitions goes up. Because a shorter circuit needs a less demanding logical error rate, the same machine can hold more logical qubits, which is how the reach grows from about 90 to over 130.",
        "The common idea is to trade circuit depth for repetitions and classical processing. That trade fits early fault-tolerant hardware because logical errors accumulate with circuit depth but not with the number of independent runs.",
      ],
      table: {
        head: ["Feature", "Textbook QPE", "Early-FT style (e.g. Lin–Tong, RFE)"],
        rows: [
          ["Ancilla qubits", "Many (one per bit of precision)", "One"],
          ["Inverse QFT", "Required", "Not required; classical post-processing instead"],
          ["Depth per circuit", "Of order 1/ε controlled evolutions", "Tunable, can be much shorter"],
          ["Repetitions", "Few", "Many"],
          ["Precision scaling in total time", "Heisenberg limit", "Heisenberg limit (with the stated assumptions)"],
        ],
        caption: "Comparison drawn from the descriptions in Lin and Tong (arXiv:2102.11340) and Katabarwa et al. (arXiv:2311.14814).",
      },
    },
    {
      h: "Reading the model's limits",
      p: [
        "The scalability model is a power-law fit, and Katabarwa et al. also examine a more optimistic logarithmic version in an appendix. Their surface-code formula and threshold are numerical estimates under particular noise assumptions. The phase-estimation gate count G_C = 4.12 × 10⁹ · Q_L^0.515 is a fit to one published resource table. Each choice could move the numbers by large factors.",
        "What survives these caveats is the shape of the argument: if error rates grow with scale, there is a best machine size, and algorithms that need fewer operations per circuit let that machine do more. Whether a given vendor's hardware sits in this regime is an empirical question about its scalability profile, which the paper illustrates with data from IBM devices in an appendix.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Where the useful machine stops growing",
      setup: "With p_th = 0.01 and p₀ = 10⁻⁴, compute Q_max = (p_th/p₀)^s and Q_opt = Q_max/e² for s = 3, 3.5, 4 and 4.5.",
      steps: [
        "p_th/p₀ = 100.",
        "s = 3: Q_max = 10⁶, Q_opt = 1.35 × 10⁵.",
        "s = 3.5: Q_max = 10⁷, Q_opt = 1.35 × 10⁶ (matching the 1.35 × 10⁶ in Katabarwa et al.).",
        "s = 4: Q_max = 10⁸, Q_opt = 1.35 × 10⁷.",
        "s = 4.5: Q_max = 10⁹, Q_opt = 1.35 × 10⁸.",
      ],
      result: "Each half-step in scalability multiplies the useful machine size by 10. (QuantumAtlas calculation.)",
    },
    {
      title: "Reproducing the 90 → 130 reach",
      setup: "Search for the largest Q_L such that some Q_phys with p_phys = 10⁻⁴ Q_phys^{1/3.5} < 0.01 satisfies 0.1 (p_phys/0.01)^{(d+1)/2} ≤ 0.1 / (4.12 × 10⁹ Q_L^0.515), with d + 1 = √(Q_phys / 2Q_L) treated as continuous.",
      steps: [
        "Scan Q_phys from 10³ to 10⁹ on a fine logarithmic grid and Q_L from 1 upward.",
        "Standard QPE: the largest feasible Q_L is 92, reached near Q_phys ≈ 1.2 × 10⁶. The paper reports about 90.",
        "Divide the operation count per circuit by 100 (the early-FT trade): the largest feasible Q_L rises to 137. The paper reports over 130.",
        "Repeat with s = 3: the reach drops to 13 logical qubits.",
        "Repeat with s = 4: Q_L exceeds 399, the upper end of the scan, so this machine is no longer qubit-limited in the range tested.",
      ],
      result: "The model is very sensitive to s: between s = 3 and s = 4 the reach goes from about a dozen to several hundred logical qubits. (QuantumAtlas calculation reproducing Katabarwa et al.'s example.)",
    },
    {
      title: "Depth versus repetitions in the Hadamard test",
      setup: "In the Hadamard test with k uniformly chosen from {1, …, K} and random φ, one shot carries Fisher information k² about θ. With N = 1,000 shots, compare the best possible error 1/√(N·mean(k²)) for K = 1, 10 and 100, and the total evolution time N·mean(k).",
      steps: [
        "K = 1: mean(k²) = 1; error ≥ 0.0316; total time 1,000.",
        "K = 10: mean(k²) = 38.5; error ≥ 0.00510; total time 5,500.",
        "K = 100: mean(k²) = 3,383.5; error ≥ 0.000544; total time 50,500.",
        "Error × total time stays near 27–32: error falls in proportion to total evolution time, the Heisenberg-type scaling.",
        "Cutting K by 10 at fixed precision needs about 100× more shots: depth is traded for repetitions.",
      ],
      result: "Longer circuits buy precision efficiently, but on a machine where long circuits fail, many short ones can reach the same accuracy with more shots. (QuantumAtlas calculation of the Cramér–Rao bound.)",
    },
  ],
  practice: [
    { q: "What does the scalability parameter s describe?", a: "How fast the worst-case physical error rate grows with the number of physical qubits; s = ∞ means it does not grow." },
    { q: "Why is there an optimal machine size when s is finite?", a: "Adding qubits for a larger code also raises the physical error rate; beyond Q_opt the logical error rate stops improving." },
    { q: "Name Lin and Tong's three design goals.", a: "Heisenberg-limited precision, at most one ancilla qubit, and short maximal evolution time." },
    { q: "In Katabarwa et al.'s example, what trade extends the reach to over 130 logical qubits?", a: "100× fewer operations per circuit in exchange for 10,000× more circuit repetitions." },
    { q: "How does EFTQC differ from NISQ?", a: "EFTQC uses error-corrected logical qubits, with limited scale; NISQ runs directly on noisy physical qubits." },
  ],
  tryIt: [
    { label: "Fault-tolerant quantum computer", href: "/dictionary/fault-tolerant-quantum-computer" },
    { label: "Quantum phase estimation", href: "/dictionary/quantum-phase-estimation" },
    { label: "NISQ", href: "/dictionary/nisq" },
  ],
  sources: [
    {
      label: "Katabarwa, Gratsea, Caesura and Johnson, Early fault-tolerant quantum computing, arXiv:2311.14814",
      note: "arXiv abstract page and PDF opened 10 December 2026. Scalability requirement, model p₀Q^{1/s}, Q_max and Q_opt, parameters A, p_th, α, β, p_C, reach ≈ 90 vs > 130, 100× and 10,000× trade, transition ranges, randomized Fourier estimation.",
      href: "https://arxiv.org/abs/2311.14814",
    },
    {
      label: "Lin and Tong, Heisenberg-limited ground state energy estimation for early fault-tolerant quantum computers, arXiv:2102.11340",
      note: "arXiv abstract page and PDF opened 10 December 2026. Expected characteristics of early fault-tolerant machines, one-ancilla method, CDF of the spectral measure, the three design goals.",
      href: "https://arxiv.org/abs/2102.11340",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Q_max/Q_opt table, grid search reproducing the reach of 92 and 137 logical qubits, and Cramér–Rao bounds for the Hadamard test, computed with NumPy on 10 December 2026.",
    },
  ],
};
