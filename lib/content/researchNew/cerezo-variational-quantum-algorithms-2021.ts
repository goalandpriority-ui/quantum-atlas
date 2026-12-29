import type { ResearchPaper } from "../researchTypes";

export const cerezoVariationalQuantumAlgorithms2021: ResearchPaper = {
  slug: "cerezo-variational-quantum-algorithms-2021",
  title: "Variational quantum algorithms",
  authors: "M. Cerezo, Andrew Arrasmith, Ryan Babbush, Simon C. Benjamin, Suguru Endo, Keisuke Fujii, Jarrod R. McClean, Kosuke Mitarai, Xiao Yuan, Lukasz Cincio, Patrick J. Coles",
  institution: "Los Alamos National Laboratory; Google Quantum AI; University of Oxford; NTT Secure Platform Laboratories; Osaka University; Peking University",
  date: "2021 (preprint December 2020)",
  category: "algorithms",
  difficulty: 3,
  plainSummary: "A review that defines a variational quantum algorithm as a parametrised circuit trained by a classical optimiser, and sorts the field into four building blocks: cost function, ansatz, gradient and optimiser. It surveys applications from chemistry to machine learning, then sets out three open problems: trainability (barren plateaus), measurement efficiency and accuracy under noise.",
  keyFindings: [
    "A good cost function must be faithful, efficiently estimable, operationally meaningful and trainable; the review adds that it should not be efficiently computable classically.",
    "Gradients can be measured on the same hardware with the parameter-shift rule: two shifted runs of the circuit per parameter for Pauli-rotation gates.",
    "Global cost functions and deep unstructured circuits show barren plateaus; local costs on circuits of depth O(log n) keep gradients at worst polynomially small.",
    "Noise can flatten the landscape by itself once circuit depth grows linearly with the number of qubits.",
    "Measurement cost is a central bottleneck: chemistry Hamiltonians have about n⁴ Pauli terms, reducible to about n³ measurement groups or fewer.",
  ],
  realWorldImpact: "The review became the standard map of near-term quantum algorithms and fixed much of the vocabulary used since. Its trainability section aged fastest: a 2025 review of barren plateaus by many of the same authors, and a 2023–2025 debate on whether barren-plateau-free circuits can be simulated classically, changed how its open problems are framed. No variational algorithm has yet shown a demonstrated advantage over the best classical methods on a useful problem.",
  technicalAbstract: "Classical computers struggle with large quantum simulations and some linear-algebra tasks, while fault-tolerant quantum computers remain years away. The authors present variational quantum algorithms, in which a classical optimiser tunes the parameters of a quantum circuit to minimise a cost measured on the device, as the leading approach for noisy hardware of limited size. They review how cost functions, circuit ansätze, gradient estimators and optimisers are built, catalogue proposed applications in simulation, optimisation, linear algebra, compilation and learning, and discuss the obstacles of trainability, accuracy and efficiency together with strategies to overcome them, arguing that these methods may offer the best route to an early quantum advantage.",
  venue: "Nature Reviews Physics 3, 625–644 (2021)",
  arxiv: "2012.09265",
  reference: "M. Cerezo, A. Arrasmith, R. Babbush, S. C. Benjamin, S. Endo, K. Fujii, J. R. McClean, K. Mitarai, X. Yuan, L. Cincio and P. J. Coles (2021). Variational quantum algorithms. Nature Reviews Physics 3, 625–644. DOI: 10.1038/s42254-021-00348-9. arXiv:2012.09265.",
  lastUpdated: "December 29, 2026",
};
