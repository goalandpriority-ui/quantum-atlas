import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const quantumPhaseEstimation: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Reading an eigenvalue's angle",
      p: [
        "Quantum phase estimation (QPE) measures the phase φ in an eigenvalue e^(2πiφ) of a unitary U, given a way to apply U (and its powers) under control and a state that is, or overlaps with, the matching eigenvector. It is one of the few genuinely central subroutines in quantum computing: Shor's algorithm is phase estimation of a modular-multiplication unitary; chemistry algorithms on fault-tolerant machines are phase estimation of time evolution e^(−iHt), whose phases are energies; quantum counting is phase estimation of a Grover iteration.",
        "The algorithm turns a hard measurement problem into an easy one. Each controlled application of U kicks the phase φ back onto a control qubit. Applying U, U², U⁴, … to successive control qubits writes φ, 2φ, 4φ, … onto them, which is the same pattern of phases that a quantum Fourier transform produces from a binary number. An inverse QFT then converts the pattern into the binary digits of φ, which are measured directly.",
        "The QuantumAtlas algorithm page, lesson and lab show the exact case φ = 3/8. This entry looks at the inexact case, the cost in controlled operations, the single-ancilla variant used on real hardware, and why QPE beats repeated sampling for precision.",
      ],
      formula: [
        "eigen-relation:  U|u⟩ = e^(2πiφ)|u⟩",
        "after controlled powers:  2^(−t/2) Σ_x e^(2πiφx) |x⟩|u⟩",
        "counting qubits for n bits with failure ≤ ε:  t = n + ⌈log₂(2 + 1/(2ε))⌉",
        "probability of the nearest t-bit value:  at least 4/π² ≈ 0.405",
        "total controlled-U applications:  2^t − 1",
      ],
    },
    {
      h: "When φ is not a t-bit fraction",
      p: [
        "If φ can be written exactly with t binary digits, phase estimation returns it with certainty. Most phases cannot. Then the output is spread over several values, peaked at the nearest t-bit fraction and falling off roughly as one over the square of the distance. The nearest value always has probability at least 4/π², and the two nearest values together at least 8/π² ≈ 0.81. Extra counting qubits push the probability of a large error down quickly, which is the reason for the formula above.",
      ],
    },
    {
      h: "Variants",
      table: {
        head: ["Variant", "Idea", "Why it is used"],
        rows: [
          ["Textbook QPE", "t counting qubits, controlled powers, inverse QFT", "Clear analysis; used in Shor's algorithm"],
          ["Iterative (Kitaev-style) QPE", "One control qubit reused; bits measured one at a time with classical feedback", "Far fewer qubits; needs mid-circuit measurement and reset"],
          ["Bayesian and robust phase estimation", "Many short runs, phase inferred statistically", "Tolerates noise; suits early hardware"],
          ["Qubitization-based QPE", "Estimates the phase of a quantum walk built from H instead of e^(−iHt)", "Lower cost for chemistry; used in most fault-tolerant resource estimates"],
        ],
      },
    },
    {
      h: "Precision and the Heisenberg limit",
      p: [
        "Estimating a phase by repeating a simple experiment N times gives an error that falls as 1/√N, the standard quantum limit. Phase estimation applies U up to 2^(t−1) times in a single coherent run and reaches an error that falls as 1/N in the total number of applications, the Heisenberg limit. For a target precision of 10⁻³, that is about a thousand applications instead of about a million. The price is coherence: the whole sequence of controlled powers must run without an error, which is why large-scale QPE belongs to the error-corrected era.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Three counting qubits, φ = 0.7",
      setup: "0.7 is not a multiple of 1/8, so the output spreads. Compute the probability of each 3-bit outcome y (estimate y/8).",
      steps: [
        "y = 6 (0.750): 0.578",
        "y = 5 (0.625): 0.259",
        "y = 7 (0.875): 0.052; y = 4 (0.500): 0.041; others below 0.022 each",
      ],
      result: "The two neighbours of 0.7, 0.625 and 0.75, carry 84% of the probability, matching the 8/π² guarantee. A single run can still land far away, so results are repeated or extra qubits are added.",
    },
    {
      title: "Five counting qubits, φ = 0.7",
      setup: "Now the grid is 1/32. The nearest values are 22/32 = 0.6875 and 23/32 = 0.71875.",
      steps: [
        "P(22) ≈ 0.573, P(23) ≈ 0.255, P(21) ≈ 0.047",
        "Within ±1 grid step of 22: about 0.875",
      ],
      result: "Two extra qubits cut the grid spacing by four. The best estimate is now 0.0125 from the truth instead of 0.05.",
    },
    {
      title: "Counting qubits and controlled operations",
      setup: "Target: 10 correct bits of φ with failure probability at most 1%.",
      steps: [
        "t = 10 + ⌈log₂(2 + 1/(2 × 0.01))⌉ = 10 + ⌈log₂ 52⌉ = 10 + 6 = 16",
        "Controlled-U applications: 2¹⁶ − 1 = 65,535",
      ],
      result: "Each extra bit of precision doubles the number of controlled operations. When U is time evolution under a molecular Hamiltonian, that doubling is the main cost driver in chemistry resource estimates.",
    },
  ],
  practice: [
    { q: "What does phase estimation need besides controlled-U?", a: "A state that is an eigenvector of U, or has good overlap with one." },
    { q: "If φ = 0.25 and t = 2, what is measured?", a: "01, that is 1/4, with probability 1." },
    { q: "What is the minimum probability of getting the nearest t-bit estimate?", a: "4/π² ≈ 0.405." },
    { q: "How many controlled-U applications does t = 12 require?", a: "2¹² − 1 = 4,095." },
    { q: "What advantage does iterative phase estimation have?", a: "It uses a single control qubit, reused with mid-circuit measurement." },
  ],
  tryIt: [
    { label: "Algorithm: quantum phase estimation", href: "/algorithms/quantum-phase-estimation" },
    { label: "Algorithm: iterative phase estimation", href: "/algorithms/iterative-phase-estimation" },
    { label: "Lesson: quantum phase estimation", href: "/learn/quantum-phase-estimation" },
    { label: "Phase estimation precision calculator", href: "/calculators/phase-estimation-precision-calculator" },
    { label: "QFT and Phase Estimation Lab", href: "/qft-phase-estimation-lab" },
  ],
  sources: [
    { label: "R. Cleve, A. Ekert, C. Macchiavello and M. Mosca, “Quantum algorithms revisited”, arXiv:quant-ph/9708016", note: "Opened 12 Dec 2026. Section 2: Deutsch's problem is solved with one evaluation when the target starts in |0⟩ − |1⟩, because each |x⟩ picks up a phase (−1)^f(x) that is “kicked back”; Section 3 gives the one-evaluation Deutsch–Jozsa algorithm; Sections 5–6 cast phase estimation with the quantum Fourier transform as the core of order finding in Shor's algorithm.", href: "https://arxiv.org/abs/quant-ph/9708016" },
    { label: "IBM Quantum Learning, Fundamentals of quantum algorithms, “Phase-estimation procedure”", note: "Opened 11 Dec 2026. For a unitary U with eigenvector |ψ⟩ and eigenvalue e^(2πiθ), phase kickback and an inverse quantum Fourier transform estimate θ; the best m-bit approximation is found with probability at least 4/π².", href: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure" },
    { label: "A. Y. Kitaev, “Quantum measurements and the Abelian stabilizer problem” (1995)", note: "", href: "/research/kitaev-abelian-stabilizer-phase-estimation-1995" },
    { label: "QuantumAtlas worked-example check", note: "Output distributions recomputed in NumPy on 8 December 2026." },
  ],
};
