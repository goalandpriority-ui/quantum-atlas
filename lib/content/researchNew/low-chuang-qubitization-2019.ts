import type { ResearchPaper } from "../researchTypes";

export const lowChuangQubitization2019: ResearchPaper = {
  slug: "low-chuang-qubitization-2019",
  title: "Hamiltonian Simulation by Qubitization",
  authors: "Guang Hao Low, Isaac L. Chuang",
  institution: "Massachusetts Institute of Technology (Department of Physics; Department of Electrical Engineering and Computer Science; Research Laboratory of Electronics)",
  date: "2019 (preprint 2016)",
  category: "algorithms",
  difficulty: 5,
  plainSummary:
    "Low and Chuang show that any Hamiltonian written as a block of a unitary circuit can be turned into a walk operator that rotates inside one two-dimensional plane per eigenvalue. Quantum signal processing on that walk applies e^(−iHt) with a query count that adds the time and the log of the inverse error instead of multiplying them, using at most two extra qubits.",
  keyFindings: [
    "If ⟨G|U|G⟩ = H, the iterate W = (2|G⟩⟨G| − I)·S·U rotates by arccos(E) in its own plane for each eigenvalue E, provided S·U squares to I on that block (Theorem 2).",
    "Any such U can be repaired with one extra qubit and one use each of controlled U and controlled U† (Theorem 3).",
    "Time evolution costs Θ(t + log(1/ε)/log log(1/ε)) queries, with q + 2 qubits in total (Theorem 1).",
    "For H = Σ α_j U_j the cost is O(αt + log(1/ε)/log log(1/ε)) with ⌈log₂ d⌉ + 2 ancillas (Corollary 8).",
    "A density matrix prepared by a circuit can itself serve as the Hamiltonian, at the same additive cost (Corollary 9).",
  ],
  realWorldImpact:
    "The paper gave fault-tolerant chemistry estimates their standard engine. Babbush and coauthors (2018) built their chemistry circuits as oracles for the qubitization framework and ran phase estimation within it, and later estimates such as Lee and coauthors’ 2021 tensor-hypercontraction work compete mainly on λ and the cost of one walk step. Its plane-by-plane picture also fed into quantum singular value transformation. No useful-scale run on hardware exists; small signal-processing tests do.",
  technicalAbstract:
    "The task is to approximate e^(−iHt) to error ε when H is the projection of one unitary oracle onto a state that a second oracle prepares. The authors give an algorithm using O(t + log(1/ε)) queries to the two oracles, a count they argue is optimal for every value of t and ε, not only asymptotically, and it needs at most two ancilla qubits. It generalises earlier methods for sparse Hamiltonians and for linear combinations of unitaries with lower space and gate costs, and it allows new inputs such as density matrices. The key step, qubitization, uses controlled oracles to place H inside invariant SU(2) subspaces, so many functions of H, not only time evolution, can be applied with optimal query cost.",
  venue: "Quantum 3, 163 (2019)",
  arxiv: "1610.06546",
  reference:
    "G. H. Low and I. L. Chuang (2019), “Hamiltonian Simulation by Qubitization”, Quantum 3, 163 (published 12 July 2019); arXiv:1610.06546 (submitted 20 October 2016); DOI 10.22331/q-2019-07-12-163.",
  lastUpdated: "December 29, 2026",
};
