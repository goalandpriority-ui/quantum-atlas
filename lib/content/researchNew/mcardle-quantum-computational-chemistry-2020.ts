import type { ResearchPaper } from "../researchTypes";

export const mcardleQuantumComputationalChemistry2020: ResearchPaper = {
  slug: "mcardle-quantum-computational-chemistry-2020",
  title: "Quantum computational chemistry",
  authors: "Sam McArdle, Suguru Endo, Alán Aspuru-Guzik, Simon C. Benjamin, Xiao Yuan",
  institution: "Department of Materials, University of Oxford; Departments of Chemistry and Computer Science, University of Toronto; Vector Institute; CIFAR",
  date: "2020 (preprint 2018)",
  category: "applications",
  difficulty: 3,
  plainSummary: "A long review, written mainly from Oxford, that teaches chemists enough quantum computing and quantum-computing researchers enough chemistry to follow the field. It walks from the electronic structure problem through basis sets and qubit encodings to phase estimation, variational eigensolvers and error mitigation, with a clear bias toward what small, noisy machines might do first.",
  keyFindings: [
    "Sets chemical accuracy at 1.6 × 10⁻³ hartree and ties it to predicting room-temperature reaction rates to within an order of magnitude.",
    "Compares storage: N electrons in M spin orbitals need N⌈log₂M⌉ qubits in first quantisation but M qubits in second quantisation.",
    "Contrasts encodings: Jordan–Wigner operators carry O(M) Pauli weight, Bravyi–Kitaev O(log₂M), and electron-number and spin symmetry remove two qubits.",
    "Gives classical baselines: second-quantised Hamiltonians have at most order M⁴ terms, CCSD scales as O((M−N)⁴N²) and CCSD(T) roughly as M⁷.",
    "Treats variational methods and error mitigation (extrapolation, probabilistic cancellation, subspace expansion, symmetry checks) as the near-term route, and phase estimation as the error-corrected one.",
  ],
  realWorldImpact: "The review became a standard first reading for students entering quantum chemistry on quantum computers, and its vocabulary (encodings, tapering, mitigation for chemistry) is now routine. It did not report new results. Since 2020, fault-tolerant estimates for FeMoco have fallen by more than three orders of magnitude in Toffoli count, while a 2023 study questioned whether exponential speedups for ground-state chemistry are generic.",
  technicalAbstract: "The authors argue that quantum computers may eventually solve chemistry problems beyond classical reach, with applications such as catalysis, high-temperature superconductivity and biochemical reactions, and that methods using few quantum resources matter most while large machines remain hard to build. The review introduces computational chemistry and quantum computation for readers from either field, explains how molecular problems are mapped onto qubits and solved with phase estimation or variational algorithms, surveys error mitigation tailored to chemistry, works through small illustrative molecules, and closes with an outlook on classical limits and the quantum resources required in the near and longer term.",
  venue: "Reviews of Modern Physics 92, 015003 (2020)",
  arxiv: "1808.10402",
  reference: "S. McArdle, S. Endo, A. Aspuru-Guzik, S. C. Benjamin and X. Yuan (2020). Quantum computational chemistry. Reviews of Modern Physics 92, 015003. DOI: 10.1103/RevModPhys.92.015003. arXiv:1808.10402.",
  lastUpdated: "December 29, 2026",
};
