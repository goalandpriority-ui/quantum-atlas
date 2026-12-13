import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const measurementBasedQuantumComputing: DictionaryTerm = {
  slug: "measurement-based-quantum-computing",
  term: "Measurement-Based Quantum Computing",
  shortDefinition: "A model of quantum computation in which a large entangled resource state (usually a cluster state) is prepared first, and the computation is then carried out entirely by single-qubit measurements whose bases depend on earlier outcomes.",
  category: "Gates & Circuits",
  definition: "In the usual circuit model, a computation is a sequence of gates. Measurement-based quantum computing (MBQC), introduced by Raussendorf and Briegel in 2001 as the “one-way quantum computer”, works differently. All the entanglement is created at the start, in a lattice of qubits called a cluster state. After that, only single-qubit measurements are performed. Choosing the measurement angle on each qubit chooses the gate, and later measurement bases are adjusted using earlier outcomes (feed-forward) to correct the randomness of measurement. MBQC is exactly as powerful as the circuit model, but it suits hardware where entangling gates are probabilistic or where qubits fly past, such as photons. Photonic companies build their architectures around measurement-based or fusion-based variants.",
  technicalDefinition: "Start from a graph state |G⟩ built by CZ gates on |+⟩ qubits along the edges of a 2D lattice. Measuring qubit j in the basis {(|0⟩ ± e^{iθ_j}|1⟩)/√2} with outcome m_j teleports the logical state to the neighbouring qubit while applying X^{m_j} H R_z(−θ_j) (checked numerically for a two-qubit link). A chain of such measurements implements any single-qubit unitary (an arbitrary rotation uses a chain of 5 qubits, Raussendorf, Browne and Briegel), and the 2D lattice supplies entangling gates. Because outcomes are random, later angles must be adapted: θ_j → (−1)^{s_j} θ_j, where s_j is a parity of earlier outcomes. Pauli-basis measurements (θ = 0, π/2) need no adaptation and can be done in parallel at the start, which corresponds to the Clifford part of a circuit. MBQC with cluster states is universal; with suitable error-correcting structures (e.g. the Raussendorf–Harrington–Goyal lattice) it is fault-tolerant.",
  analogy: "Think of a block of marble with a statue hidden inside. All the material is there from the start; the sculptor's choices of where to chip away decide which statue emerges. In MBQC the cluster state is the marble and each measurement is a chip, chosen in light of the previous ones.",
  useCases: [
    "Photonic quantum computing (fusion-based and cluster-state architectures)",
    "Blind and verifiable quantum computing protocols",
    "Theory: relating entanglement structure to computational power",
    "Fault-tolerant schemes built on 3D cluster states",
  ],
  relatedTerms: [
    { slug: "cluster-state", term: "Cluster State" },
    { slug: "graph-state", term: "Graph State" },
    { slug: "controlled-z-gate", term: "Controlled-Z Gate (CZ)" },
    { slug: "quantum-teleportation", term: "Quantum Teleportation" },
    { slug: "photonic-qubit", term: "Photonic Qubit" },
    { slug: "mid-circuit-measurement", term: "Mid-Circuit Measurement" },
  ],
  misconceptions: [
    "Measurements in MBQC do not destroy the computation. They consume the resource state and move the logical information along it, as in teleportation.",
    "MBQC is not more powerful than the circuit model. The two can simulate each other with polynomial overhead.",
    "The randomness of outcomes is not an error. It is corrected by adapting later measurement angles and by tracking Pauli frames.",
  ],
  comparison: [
    "MBQC versus circuit model: circuits apply gates in sequence; MBQC prepares entanglement up front and computes with measurements and feed-forward.",
    "MBQC versus fusion-based quantum computing: fusion-based schemes build the resource from small entangled states joined by two-qubit (fusion) measurements, which suits probabilistic photonic hardware.",
    "MBQC versus teleportation-based gates: both move information through entanglement by measurement; MBQC uses a large pre-built lattice instead of separate Bell pairs per gate.",
    "Clifford versus non-Clifford measurements: Pauli measurements need no adaptation and can be done in one parallel round; non-Pauli angles create time ordering through feed-forward.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Introduced", value: "R. Raussendorf and H. J. Briegel, 2001" },
    { label: "Resource", value: "2D cluster state (graph state on a lattice)" },
    { label: "Elementary step", value: "Measure at angle θ → X^m H R_z(−θ) on the next qubit" },
    { label: "Feed-forward", value: "θ → (−1)^s θ using earlier outcomes" },
  ],
  article: [
    {
      h: "Teleporting through a cluster",
      p: [
        "Take an input qubit |ψ⟩ and a fresh qubit in |+⟩, join them with a CZ and measure the first in a basis on the equator of the Bloch sphere, rotated by θ from X. Whatever the outcome m, the second qubit ends up in X^m H R_z(−θ)|ψ⟩. The input has moved one step along the chain and has had a rotation applied to it. The X^m is a known byproduct, corrected later or absorbed into later measurement angles. A chain of such steps applies a sequence of rotations, which is enough for any single-qubit gate. Neighbouring chains linked by vertical CZ bonds in a 2D lattice provide entangling gates.",
        "Feed-forward is the price of measurement randomness. When a byproduct X has occurred, the next rotation's sign must flip to produce the intended gate. The classical processing needed is simple parity arithmetic, but it must be fast, which is a key engineering constraint for photonic MBQC.",
      ],
      formula: [
        "|ψ⟩ ⊗ |+⟩  →  CZ  →  measure qubit 1 at angle θ",
        "Output on qubit 2:  X^m H R_z(−θ) |ψ⟩",
        "Adaptation:  θ_j → (−1)^{s_j} θ_j",
      ],
    },
    {
      h: "Resource costs in MBQC (illustrative)",
      table: {
        head: ["Operation", "Cluster qubits consumed", "Adaptive?"],
        rows: [
          ["Single-qubit Pauli/Clifford step", "1 per step", "No"],
          ["Arbitrary single-qubit rotation", "Chain of 5 (4 measured, 1 output)", "Yes"],
          ["CNOT on a 2D cluster", "15 in the original scheme", "No (Clifford)"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "One step of measurement-based computation",
      setup: "Input |ψ⟩ = 0.6|0⟩ + 0.8i|1⟩ on qubit 1, |+⟩ on qubit 2. Apply CZ, then measure qubit 1 in the basis (|0⟩ ± e^{iθ}|1⟩)/√2 with θ = 0.7.",
      steps: [
        "Each outcome m = 0, 1 occurs with probability 0.5",
        "Qubit 2's state is compared with X^m H R_z(−0.7)|ψ⟩",
        "Overlap magnitude = 1.000000 for both outcomes (and only 0.79 for the opposite sign of θ)",
      ],
      result: "The measurement angle chooses the rotation, and the outcome only adds a known X. Keeping track of the sign convention matters: with the wrong sign of θ, the overlap is only 0.79 (fidelity 0.62).",
    },
    {
      title: "Correcting with feed-forward",
      setup: "Two steps in a row with angles θ₁ and θ₂. The first outcome is m₁ = 1. What angle must be used on the second qubit to get H R_z(−θ₂) H R_z(−θ₁)?",
      steps: [
        "After step 1: X H R_z(−θ₁)|ψ⟩",
        "Moving the X past the next R_z flips the rotation's sign: R_z(−θ) X = X R_z(θ)",
        "So measure the second qubit at −θ₂ instead of θ₂; the X then becomes a Z byproduct after the next H, which is tracked classically",
      ],
      result: "Earlier outcomes decide the signs of later angles. This dependency creates a time order in MBQC, even though the resource state was made all at once.",
    },
    {
      title: "Pauli measurements can go first",
      setup: "A circuit is 80% Clifford gates. In MBQC, which measurements can be done in the first round?",
      steps: [
        "Clifford parts correspond to Pauli-basis measurements (θ = 0 or π/2)",
        "Pauli measurements commute with byproduct corrections up to relabelling, so they need no adaptation",
        "All of them can be done in parallel in the first round; only the non-Clifford measurements wait for feed-forward",
      ],
      result: "The depth of an MBQC computation is set by its non-Clifford part, not by its total size. This is one reason measurement-based schemes are attractive for photonic hardware, where waiting is costly.",
    },
    {
      title: "How big a cluster?",
      setup: "Estimate the cluster size for 10 logical qubits running 100 layers of arbitrary single-qubit rotations, using 5 cluster qubits per rotation along each logical wire.",
      steps: [
        "Per wire: 100 × 5 = 500 qubits",
        "10 wires: 5,000 qubits, plus vertical links for entangling gates",
      ],
      result: "Even small computations need thousands of cluster qubits, which is why MBQC suits platforms where qubits are cheap to create and consume, such as photons generated on demand, rather than fixed arrays.",
    },
    {
      "title": "Spectator error from slow feed-forward",
      "setup": "In a photonic or matter-based MBQC device, each measurement result must reach the controller before the next adaptive angle is set. If feed-forward takes 1 µs and unmeasured qubits have T2 = 100 µs, estimate the dephasing per waiting qubit per step and over 20 adaptive steps.",
      "steps": [
        "Per step: 1 − e^{−1/100} = 0.995%",
        "After 20 steps: 1 − e^{−20/100} = 18%"
      ],
      "result": "Feed-forward latency directly costs fidelity. This is why photonic schemes, where photons cannot wait, use delay lines or generate the cluster just in time, and why Pauli measurements that need no adaptive angle are done first."
    },
  ],
  practice: [
    { q: "What is the resource state in standard MBQC?", a: "A cluster state." },
    { q: "What does a measurement at angle θ do to the next qubit?", a: "Applies X^m H R_z(−θ) to the transported state." },
    { q: "Why is feed-forward needed?", a: "Measurement outcomes are random and create byproduct Paulis that change later angles." },
    { q: "Which measurements can be done in parallel first?", a: "Pauli-basis measurements (the Clifford part)." },
    { q: "Who introduced the one-way quantum computer?", a: "Raussendorf and Briegel, 2001." },
    { q: "Is MBQC more powerful than the circuit model?", a: "No; they are equivalent up to polynomial overhead." },
    {"q": "Can all MBQC measurements be done at once?", "a": "No: non-Clifford angles depend on earlier outcomes; only Pauli measurements can be done up front."},
  ],
  tryIt: [
    { label: "Photonic Lab", href: "/photonic-lab" },
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: quantum teleportation", href: "/dictionary/quantum-teleportation" },
    { label: "Dictionary: photonic qubit", href: "/dictionary/photonic-qubit" },
  ],
  sources: [
    { label: "R. Raussendorf and H. J. Briegel, “Quantum computing via measurements only” (published as “A one-way quantum computer”), arXiv:quant-ph/0010033", note: "Opened 13 Dec 2026. The cluster state, prepared at the start, is a universal resource: information is written, processed and read out by one-qubit measurements only.", href: "https://arxiv.org/abs/quant-ph/0010033" },
    { label: "R. Raussendorf, D. E. Browne and H. J. Briegel, “Measurement-based quantum computation on cluster states”, arXiv:quant-ph/0301052 (DOI 10.1103/PhysRevA.68.022312)", note: "Opened 13 Dec 2026. An arbitrary SU(2) rotation is realised on a chain of 5 qubits, and a CNOT on a cluster of 15 qubits (Fig. 2).", href: "https://arxiv.org/abs/quant-ph/0301052" },
    { label: "S. Bartolucci, P. Birchall, H. Bombin et al., “Fusion-based quantum computation”, arXiv:2101.09310", note: "Opened 13 Dec 2026. Universal computation by entangling fusion measurements on small resource states; the ballistic scheme tolerates 10.4% photon loss per fusion.", href: "https://arxiv.org/abs/2101.09310" },
    { label: "QuantumAtlas worked-example check", note: "One-step teleportation identity checked in NumPy on 9 December 2026." },
  ],
};
