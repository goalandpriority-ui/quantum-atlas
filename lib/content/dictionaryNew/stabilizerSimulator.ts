import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy and Stim 1.16.0 on 9 Dec 2026.
export const stabilizerSimulator: DictionaryTerm = {
  slug: "stabilizer-simulator",
  term: "Stabilizer Simulator",
  shortDefinition: "A classical simulator for circuits built only from Clifford gates (CNOT, Hadamard, phase) and Pauli measurements. Instead of 2ⁿ amplitudes it tracks the n Pauli operators that stabilise the state, using about 4n² bits, so thousands of qubits are easy. Aaronson and Gottesman's CHP and Gidney's Stim are the best-known examples.",
  category: "Software & Tools",
  definition: "The Gottesman–Knill theorem says that circuits made only of CNOT, Hadamard and phase gates, with measurements in the computational basis, can be simulated efficiently on a classical computer. A stabilizer simulator does this by describing the state not by its amplitudes but by a list of n Pauli operators (strings of I, X, Y and Z with a sign) that leave the state unchanged. Each Clifford gate maps Pauli operators to Pauli operators, so the simulator only has to rewrite the list: a Hadamard swaps X and Z on one qubit, a CNOT copies X forward and Z backward. Measurement is the expensive step. In 2004 Aaronson and Gottesman added n 'destabiliser' rows to the table, doubling memory to about 4n² bits but making every measurement take O(n²) time without Gaussian elimination. Their program CHP handled about 3,000 qubits practically and up to about 20,000 qubits in 256 MB of memory. Later simulators, notably Stim, made deterministic measurements linear time and added fast noisy sampling. Because error-correcting circuits are mostly Clifford, stabilizer simulators are the standard tool for estimating thresholds and logical error rates.",
  technicalDefinition: "The Aaronson–Gottesman tableau has 2n rows of 2n + 1 bits: rows 1…n are destabilisers, rows n+1…2n stabilisers, each stored as x and z bit vectors plus a phase bit r. Gates update columns in O(n): H on qubit a swaps x_a and z_a and sets r ^= x_a z_a; the phase gate sets r ^= x_a z_a and z_a ^= x_a; CNOT(a→b) sets r ^= x_a z_b (x_b ⊕ z_a ⊕ 1), x_b ^= x_a, z_a ^= z_b. Measuring Z_a: if some stabiliser row has x_a = 1 the outcome is random, and O(n) rowsum operations (Pauli products with phase tracking) update the tableau in O(n²) total; otherwise the outcome is deterministic and is computed by summing the stabiliser rows indicated by the destabilisers' x_a bits into a scratch row, also O(n²). Aaronson and Gottesman also prove that simulating stabilizer circuits is complete for the complexity class ⊕L, so these circuits are probably not even universal for classical computation.",
  analogy: "Describing a crowd by its rules instead of listing every person. 'Everyone in row 3 wears red; seats 4 and 7 always match.' A few rules can pin down an enormous configuration, and when someone swaps seats you only rewrite the rules. Stabilizer simulators keep n rules instead of 2ⁿ entries.",
  useCases: [
    "Estimating logical error rates and thresholds of surface codes and other stabilizer codes",
    "Debugging syndrome-extraction circuits with thousands of qubits",
    "Simulating protocols such as dense coding, the GHZ experiment, Simon's algorithm and Shor's nine-qubit code, which CHP provides as example programs",
    "Checking circuits built from random Clifford gates, as in CHP's own benchmark",
  ],
  relatedTerms: [
    { slug: "gottesman-knill-theorem", term: "Gottesman–Knill Theorem" },
    { slug: "stabilizer-state", term: "Stabilizer State" },
    { slug: "clifford-group", term: "Clifford Group" },
    { slug: "stabilizer-generator", term: "Stabilizer Generator" },
    { slug: "stim", term: "Stim" },
    { slug: "state-vector-simulator", term: "State-Vector Simulator" },
    { slug: "pauli-group", term: "Pauli Group" },
  ],
  misconceptions: [
    "Efficient simulation of Clifford circuits does not mean quantum computers are easy to simulate. Adding T gates breaks the method; Aaronson and Gottesman's extension costs time exponential in the number of non-stabilizer gates.",
    "Entanglement alone does not make a circuit hard to simulate. A 1,000-qubit GHZ state is highly entangled but is a stabilizer state, stored in about 4 million bits.",
    "Measurement outcomes are not all random. Our check found 123 of 300 random four-qubit Clifford circuits gave a deterministic first measurement.",
    "The ⊕L result does not mean stabilizer circuits are useless. It means they cannot even perform all classical computation efficiently, so they cannot offer a quantum speed-up on their own.",
  ],
  comparison: [
    "Stabilizer vs state-vector simulation: about 4n² bits versus 16 · 2ⁿ bytes; 20,000 qubits fit in 191 MiB as a tableau.",
    "CHP vs earlier tableau methods: CHP doubles memory to make deterministic measurements O(n²) instead of O(n³) by Gaussian elimination.",
    "CHP vs Stim: Stim stores the inverse tableau to make deterministic measurements O(n), and adds SIMD and Pauli-frame sampling.",
    "Stabilizer vs tensor-network simulation: stabilizer methods are polynomial at any depth but Clifford-only; tensor networks handle any gate but scale with contraction width.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Gate set", value: "CNOT, Hadamard, phase (S) and computational-basis measurement" },
    { label: "Memory (CHP)", value: "2n(2n + 1) ≈ 4n² bits" },
    { label: "Cost", value: "O(n) per gate, O(n²) per measurement (Aaronson and Gottesman 2004)" },
    { label: "Scale reported", value: "About 3,000 qubits practical; about 20,000 in 256 MB (CHP)" },
    { label: "Complexity class", value: "Simulating stabilizer circuits is ⊕L-complete" },
  ],
  article: [
    {
      h: "Tracking stabilisers instead of amplitudes",
      p: [
        "The state |00⟩ is the unique state left unchanged by Z⊗I and I⊗Z. Apply a Hadamard to the first qubit and the stabilisers become X⊗I and I⊗Z; apply a CNOT and they become X⊗X and Z⊗Z, which stabilise the Bell state (|00⟩ + |11⟩)/√2. The list of n Pauli strings determines the state uniquely, and Clifford gates always map Pauli strings to Pauli strings.",
        "Each Pauli string needs 2 bits per qubit plus a sign bit, so n generators take n(2n + 1) bits; Aaronson and Gottesman note this is what Gottesman and Knill showed could be updated efficiently. Their improvement stores n extra destabiliser rows, which together with the stabilisers generate the whole Pauli group. That doubles memory to 2n(2n + 1) bits but removes Gaussian elimination from measurement.",
        "We implemented the tableau rules from their paper in about 50 lines of Python and checked them against our state-vector simulator: for 300 random four-qubit circuits of 12 Clifford gates, the first measurement was deterministic in 123 cases and random in 177, and in every case the tableau agreed with the exact probability. A 40-qubit GHZ circuit gave one random outcome followed by 39 deterministic outcomes equal to it.",
      ],
      formula: [
        "Memory = 2n(2n + 1) bits",
        "H: r ⊕= x_a z_a;  x_a ↔ z_a",
        "S: r ⊕= x_a z_a;  z_a ⊕= x_a",
        "CNOT(a→b): r ⊕= x_a z_b (x_b ⊕ z_a ⊕ 1);  x_b ⊕= x_a;  z_a ⊕= z_b",
      ],
    },
    {
      h: "What CHP showed in practice",
      p: [
        "Aaronson and Gottesman wrote CHP (for CNOT–Hadamard–Phase) and measured its speed. Time per gate grew linearly in n, as expected, while time per measurement grew somewhere between linearly and quadratically depending on the state. Measurements therefore dominate. In their benchmark they generated circuits on 200 to 3,200 qubits with ⌊β n log₂ n⌋ random gates for β from 0.6 to 1.2, then measured every qubit.",
        "Packing 8 bits per byte gave an eightfold memory saving, 183% more storable qubits, and about 50% faster runs; 32-bit words added another 10%. With 256 MB of RAM, CHP handled about 20,000 qubits before swapping. They contrast this with a decision-diagram package that took more than 22 hours to simulate Grover's algorithm on 40 qubits.",
        "We repeated their style of benchmark with Stim's tableau simulator (version 1.16.0), with β = 1: measuring every qubit took 0.021 ms per measurement at 200 qubits, 0.25 ms at 800 and 5.4 ms at 3,200. Going from 800 to 3,200 qubits (4×) raised the time 21.6×, between the linear and quadratic regimes the paper describes. Timings depend on our hardware.",
      ],
      table: {
        head: ["Qubits", "Tableau bits 2n(2n+1)", "Memory", "State vector (16 B × 2ⁿ)"],
        rows: [
          ["100", "40,200", "5.0 kB", "2 × 10³¹ bytes"],
          ["1,000", "4,002,000", "0.48 MiB", "Beyond any computer"],
          ["3,000", "36,006,000", "4.3 MiB", "Beyond any computer"],
          ["20,000", "1,600,040,000", "191 MiB", "Beyond any computer"],
        ],
        caption: "QuantumAtlas calculation. The 20,000-qubit row matches CHP's reported limit of about 20,000 qubits in 256 MB.",
      },
    },
    {
      h: "Limits and extensions",
      p: [
        "The method works only while every gate is Clifford. Aaronson and Gottesman extend it to mixed states, to circuits with a few non-stabilizer gates, and to product initial states with few measurements, but the non-stabilizer extension costs time exponential in the number of such gates. Their ⊕L-completeness proof shows that, informally, any stabilizer circuit can be simulated with CNOT gates alone, so Hadamard and phase add at most limited power.",
        "Error correction fits the method well: syndrome extraction is Clifford, and Pauli noise maps to Pauli flips. That is why stabilizer simulators are the workhorse for threshold estimates, and why Stim focused on making measurement and repeated sampling fast.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Building a Bell state by hand",
      setup: "QuantumAtlas calculation with the update rules above, two qubits starting in |00⟩.",
      steps: [
        "Start: stabilisers +Z₁, +Z₂ (destabilisers X₁, X₂).",
        "H on qubit 1: Z₁ → X₁, so stabilisers +X₁, +Z₂.",
        "CNOT 1→2: X₁ → X₁X₂ and Z₂ → Z₁Z₂, so stabilisers +X₁X₂, +Z₁Z₂.",
        "Measuring Z₁: X₁X₂ anticommutes with Z₁, so the outcome is random; afterwards Z₁ (with the observed sign) replaces X₁X₂, and Z₁Z₂ forces qubit 2 to agree.",
      ],
      result: "The tableau reproduces Bell-state correlations with 2 × 2 × (2·2 + 1) = 20 bits. QuantumAtlas calculation.",
    },
    {
      title: "Memory for a distance-25 surface code",
      setup: "QuantumAtlas calculation. A rotated surface code of distance d uses d² data qubits and d² − 1 measurement qubits.",
      steps: [
        "d = 25: 625 + 624 = 1,249 qubits.",
        "Tableau: 2 × 1,249 × 2,499 = 6,242,502 bits ≈ 0.74 MiB.",
        "State vector: 16 × 2¹²⁴⁹ bytes, a number with 378 digits.",
        "Even at 20,000 qubits the tableau stays under 200 MB.",
      ],
      result: "Large error-correction experiments are routine for stabilizer simulators. QuantumAtlas calculation.",
    },
    {
      title: "Why measurement dominates",
      setup: "QuantumAtlas calculation in the setting of CHP's benchmark: n qubits, n log₂ n gates, then n measurements.",
      steps: [
        "Gates: n log₂ n gates × O(n) each ≈ n² log₂ n bit operations.",
        "Measurements: n measurements × up to O(n²) each ≈ n³ in the worst case.",
        "For n = 3,200: n² log₂ n ≈ 1.2 × 10⁸; n³ ≈ 3.3 × 10¹⁰.",
        "In our Stim run the measured scaling from 800 to 3,200 qubits was about n^2.2 for the per-measurement time.",
      ],
      result: "Measurements are the bottleneck, which is what Stim's linear-time deterministic measurement targets. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "How many bits does CHP's tableau need for 500 qubits?",
      a: "2 × 500 × 1,001 = 1,001,000 bits, about 125 kB.",
    },
    {
      q: "What does a Hadamard do to the Pauli X on its qubit?",
      a: "It maps X to Z (and Z to X), so the tableau swaps those bit columns.",
    },
    {
      q: "Can a stabilizer simulator run a circuit containing a T gate?",
      a: "Not directly. The T gate is not Clifford; extensions handle a few such gates at exponential cost in their number.",
    },
    {
      q: "How is it decided whether measuring qubit a gives a random outcome?",
      a: "The outcome is random if any stabiliser row has an X or Y on qubit a (x_a = 1), meaning it anticommutes with Z_a.",
    },
    {
      q: "What memory improvement did storing 8 bits per byte give CHP?",
      a: "An eightfold memory reduction, 183% more storable qubits, and about 50% faster runs.",
    },
  ],
  tryIt: [
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Dictionary: Stim", href: "/dictionary/stim" },
  ],
  sources: [
    {
      label: "Aaronson and Gottesman, Improved Simulation of Stabilizer Circuits, arXiv:quant-ph/0406196",
      note: "arXiv abstract page and PDF opened 9 December 2026. Tableau algorithm, 2n(2n+1) bits, O(n²) measurement, CHP benchmarks, memory figures, ⊕L completeness, extensions.",
      href: "https://arxiv.org/abs/quant-ph/0406196",
    },
    {
      label: "Gidney, Stim: a fast stabilizer circuit simulator, arXiv:2103.02202",
      note: "arXiv abstract page and PDF opened 9 December 2026. Linear-time deterministic measurement, Pauli frames.",
      href: "https://arxiv.org/abs/2103.02202",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Own Python tableau checked against a NumPy state vector on 300 random circuits, GHZ test, Stim 1.16.0 timing, memory table, computed on 9 December 2026.",
    },
  ],
};
