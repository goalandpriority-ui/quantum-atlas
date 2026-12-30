import type { ResearchPaper } from "../researchTypes";

export const vidalSlightlyEntangledSimulation2003: ResearchPaper = {
  slug: "vidal-slightly-entangled-simulation-2003",
  title: "Efficient classical simulation of slightly entangled quantum computations",
  authors: "Guifré Vidal",
  institution: "Institute for Quantum Information, California Institute of Technology",
  date: "2003",
  category: "theory",
  difficulty: 4,
  plainSummary: "Vidal showed that an ordinary computer can efficiently copy a pure-state quantum computation whenever its entanglement stays small, measured by the Schmidt rank χ across every split of the qubits. His bookkeeping, the Γλ decomposition, is what is now called a matrix product state in canonical form, and it became the basis of the TEBD simulation method.",
  keyFindings: [
    "Defines χ as the largest Schmidt rank over all ways of splitting the n qubits into two groups, and E_χ = log₂ χ as an entanglement measure.",
    "Stores an n-qubit state with about (2χ² + χ)n numbers using n tensors Γ and n − 1 vectors λ of Schmidt coefficients.",
    "A one-qubit gate costs O(χ²) operations and a gate on two neighbouring qubits costs O(χ³), independent of n.",
    "If χ grows at most polynomially in n, the computation runs classically in polynomial time and memory (Theorem 1); subexponential χ gives subexponential cost (Theorem 2).",
    "So a pure-state quantum computation can be exponentially faster than classical computers only if its entanglement grows with the problem size.",
  ],
  realWorldImpact: "The paper turned “entanglement is what makes quantum computers hard to simulate” into a theorem with a cost formula. Its data structure became standard: matrix product state circuit simulators and DMRG codes store Γ and λ or an equivalent canonical form, and judge a simulation by how fast the Schmidt rank grows. Claims of quantum advantage are now routinely tested against such simulators.",
  technicalAbstract: "The paper gives a classical method for simulating the evolution of an n-qubit pure state whose entanglement is restricted. The state is written as a chain of local tensors joined through the Schmidt coefficients of each cut, which needs memory linear in n and exponential in the entanglement measure E_χ = log₂ χ, with χ the largest Schmidt rank over all bipartitions. One- and two-qubit gates and local measurements update this description at a cost polynomial in χ and independent of n. A computation whose χ grows polynomially in n can therefore be simulated in polynomial time, and exponential speed-up for pure states requires entanglement that grows with n. A version for mixed states uses total correlations in place of entanglement.",
  venue: "Physical Review Letters 91, 147902 (2003)",
  arxiv: "quant-ph/0301063",
  reference: "G. Vidal (2003). Efficient classical simulation of slightly entangled quantum computations. Physical Review Letters 91, 147902. DOI: 10.1103/PhysRevLett.91.147902. arXiv:quant-ph/0301063.",
  lastUpdated: "December 30, 2026",
};
