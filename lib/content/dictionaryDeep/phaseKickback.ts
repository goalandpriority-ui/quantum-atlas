import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const phaseKickback: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "The effect",
      p: [
        "Phase kickback is what happens when a controlled operation acts on a target that is already an eigenstate of the operation. The target does not change at all, yet the eigenvalue's phase ends up on the control qubit. It looks backwards: the 'control' is the one that gets modified. It is not a separate physical effect, just a consequence of how controlled gates multiply amplitudes, but it is the mechanism behind Deutsch–Jozsa, Bernstein–Vazirani, phase estimation, Shor's algorithm and Grover's phase oracle.",
      ],
      formula: [
        "U|u⟩ = e^(iθ)|u⟩",
        "controlled-U:  (α|0⟩ + β|1⟩)|u⟩  →  (α|0⟩ + β·e^(iθ)|1⟩)|u⟩",
        "CNOT with target |−⟩:  |x⟩|−⟩  →  (−1)^x |x⟩|−⟩",
      ],
    },
    {
      h: "Why the target is left alone",
      p: [
        "Write the input as α|0⟩|u⟩ + β|1⟩|u⟩. The first term passes through untouched because the control is 0. In the second term U acts on |u⟩, which only multiplies it by e^(iθ). That number can be moved anywhere in the product, so it is equally fair to say it sits on the control qubit's |1⟩ amplitude. The target factors out as |u⟩ in both terms: no entanglement is created, and the target can be reused.",
        "A phase on the |1⟩ component alone is invisible in the Z basis, but it is a relative phase on the control, so a Hadamard on the control turns it into a change in measurement probabilities: P(0) = cos²(θ/2).",
      ],
    },
    {
      h: "Where it is used",
      list: [
        "Phase oracles: putting the oracle's output qubit in |−⟩ turns 'flip the output if f(x) = 1' into 'multiply |x⟩ by (−1)^f(x)'. Deutsch–Jozsa, Bernstein–Vazirani and Grover's algorithm all use this.",
        "Phase estimation: controlled-U^(2ᵏ) gates kick phases 2ᵏθ onto a register of control qubits, and an inverse quantum Fourier transform reads θ out as a binary number.",
        "Shor's algorithm: the eigenphases of modular multiplication carry the period, and kickback transfers them to the counting register.",
        "Hadamard tests and interferometric measurements in sensing and variational algorithms: an ancilla controls U and its final X or Y measurement estimates the real or imaginary part of ⟨ψ|U|ψ⟩.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "CNOT that changes its control",
      setup: "Control |+⟩, target |−⟩. Apply CNOT.",
      steps: [
        "Expand: ½(|0⟩ + |1⟩)(|0⟩ − |1⟩)",
        "CNOT flips the target only in the |1⟩ branch: |1⟩(|0⟩ − |1⟩) → |1⟩(|1⟩ − |0⟩) = −|1⟩(|0⟩ − |1⟩)",
        "Result: ½(|0⟩ − |1⟩)(|0⟩ − |1⟩) = |−⟩|−⟩",
      ],
      result: "The target is still |−⟩. The control went from |+⟩ to |−⟩.",
    },
    {
      title: "Reading a kicked phase",
      setup: "Control |+⟩, target an eigenstate of U with phase θ. After controlled-U, apply H to the control and measure. Find P(0) for θ = π/2 and θ = π/3.",
      steps: [
        "Control becomes (|0⟩ + e^(iθ)|1⟩)/√2",
        "After H: P(0) = cos²(θ/2)",
        "θ = π/2: P(0) = 0.5",
        "θ = π/3: P(0) = 0.75",
      ],
      result: "One run gives one bit with these odds. Phase estimation uses several controls and powers of U to get more precision.",
    },
    {
      title: "Deutsch's problem in one query",
      setup: "f maps one bit to one bit. Decide whether f(0) = f(1) using one oracle call. Input |+⟩|−⟩, apply the oracle |x⟩|y⟩ → |x⟩|y ⊕ f(x)⟩, then H on the first qubit.",
      steps: [
        "Kickback: |x⟩|−⟩ → (−1)^f(x)|x⟩|−⟩",
        "First qubit: ((−1)^f(0)|0⟩ + (−1)^f(1)|1⟩)/√2",
        "If f(0) = f(1) this is ±|+⟩, and H gives 0; otherwise ±|−⟩, and H gives 1",
      ],
      result: "One query decides what classically needs two. The answer comes from interference, not from evaluating both values and reading them.",
    },
    {
      title: "Kickback of a complex phase",
      setup: "Control |+⟩, target |1⟩. Apply controlled-S, where S|1⟩ = i|1⟩.",
      steps: [
        "Target |1⟩ is an eigenstate of S with eigenvalue i = e^(iπ/2)",
        "Control becomes (|0⟩ + i|1⟩)/√2 = |+i⟩, target still |1⟩",
      ],
      result: "The control moved a quarter turn around the Bloch-sphere equator, from +x to +y. Kickback works for any eigenphase, not only −1.",
    },
  ],
  practice: [
    { q: "Control |+⟩, target |1⟩, apply controlled-T. What is the control's state?", a: "(|0⟩ + e^(iπ/4)|1⟩)/√2: T's eigenvalue on |1⟩ is kicked back." },
    { q: "Does phase kickback entangle control and target?", a: "No, when the target is an eigenstate. The target factors out unchanged." },
    { q: "What does CZ do to |+⟩|1⟩?", a: "Z on |1⟩ gives −1, kicked back to the control: |−⟩|1⟩." },
    { q: "Why prepare an oracle's output qubit in |−⟩?", a: "So that flipping it multiplies the state by −1, turning a bit oracle into a phase oracle." },
    { q: "If θ = π, what does the H-and-measure readout give?", a: "P(0) = cos²(π/2) = 0: always 1." },
    { q: "What happens if the target is not an eigenstate?", a: "The control and target generally become entangled, and the control picks up a mixture of phases." },
  ],
  tryIt: [
    { label: "Oracle Algorithms Lab: Deutsch–Jozsa and Bernstein–Vazirani", href: "/oracle-algorithms-lab" },
    { label: "QFT and Phase Estimation Lab: kicked phases read by the inverse QFT", href: "/qft-phase-estimation-lab" },
    { label: "Circuit Builder: CNOT with target |−⟩", href: "/circuit-builder" },
    { label: "Algorithm: quantum phase estimation", href: "/algorithms/quantum-phase-estimation" },
    { label: "Dictionary: quantum oracle", href: "/dictionary/quantum-oracle" },
  ],
  sources: [
    { label: "R. Cleve, A. Ekert, C. Macchiavello and M. Mosca, “Quantum algorithms revisited”, arXiv:quant-ph/9708016", note: "Opened 12 Dec 2026. Section 2: Deutsch's problem is solved with one evaluation when the target starts in |0⟩ − |1⟩, because each |x⟩ picks up a phase (−1)^f(x) that is “kicked back”; Section 3 gives the one-evaluation Deutsch–Jozsa algorithm; Sections 5–6 cast phase estimation with the quantum Fourier transform as the core of order finding in Shor's algorithm.", href: "https://arxiv.org/abs/quant-ph/9708016" },
    { label: "D. Deutsch and R. Jozsa, “Rapid solution of problems by quantum computation”, Proceedings of the Royal Society A 439, 553–558 (1992), record on SciSpace", note: "Opened 12 Dec 2026. Abstract: a class of problems that quantum computation solves with certainty in exponentially less time than any classical deterministic computation.", href: "https://scispace.com/papers/rapid-solution-of-problems-by-quantum-computation-4ewbks2qie" },
    { label: "IBM Quantum Learning, Fundamentals of quantum algorithms, “Phase-estimation procedure”", note: "Opened 11 Dec 2026. For a unitary U with eigenvector |ψ⟩ and eigenvalue e^(2πiθ), phase kickback and an inverse quantum Fourier transform estimate θ; the best m-bit approximation is found with probability at least 4/π².", href: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure" },
    { label: "QuantumAtlas worked-example check", note: "States and probabilities recomputed in NumPy on 8 December 2026." },
  ],
};
