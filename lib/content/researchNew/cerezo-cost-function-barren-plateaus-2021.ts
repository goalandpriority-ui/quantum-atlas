import type { ResearchPaper } from "../researchTypes";

export const cerezoCostFunctionBarrenPlateaus2021: ResearchPaper = {
  slug: "cerezo-cost-function-barren-plateaus-2021",
  title: "Cost Function Dependent Barren Plateaus in Shallow Parametrized Quantum Circuits",
  authors: "M. Cerezo, Akira Sone, Tyler Volkoff, Lukasz Cincio, Patrick J. Coles",
  institution: "Los Alamos National Laboratory (Theoretical Division and Center for Nonlinear Studies)",
  date: "2021 (preprint 2020)",
  category: "algorithms",
  difficulty: 4,
  plainSummary: "The authors prove that whether a shallow variational circuit can be trained depends on what it is asked to measure. A cost that checks all qubits at once has exponentially small gradients even at small depth, while a cost built from single-qubit checks keeps gradients that shrink only polynomially if the depth grows no faster than log n.",
  keyFindings: [
    "For alternating layered circuits made of local 2-design blocks, global cost functions give exponentially vanishing gradients even when the circuit is shallow.",
    "Local cost functions, sums of terms acting on a few neighbouring qubits, give gradients that vanish at worst polynomially when depth is O(log n).",
    "A one-layer product-state example already shows the split: gradient variance (1/8)(3/8)ⁿ⁻¹ for the global cost against 1/(8n²) for the local one.",
    "Between log n and polynomial depth there is a transition region where local costs also lose trainability.",
    "Quantum autoencoder simulations up to 100 qubits trained with a local cost; the global cost trained only up to 20 trash qubits.",
  ],
  realWorldImpact: "The paper turned “use a local cost” into a standard design rule for variational algorithms and made cost-function choice part of every trainability argument. It also exposed a trade-off the field still works on: local costs are easier to train but are only indirectly tied to the quantity one wants, and later work asks whether circuits that are provably trainable this way can be simulated classically.",
  technicalAbstract: "Variational quantum algorithms train the parameters of a circuit V(θ) to minimise a cost C, but their scaling is unproven. Assuming V(θ) is an alternating layered ansatz whose blocks form local 2-designs, the authors prove two results. Costs defined through global observables have barren plateaus, meaning exponentially vanishing gradients, even for shallow V(θ), so several proposed algorithms need different costs. Costs defined through local observables have gradients that vanish at worst polynomially when the depth is O(log n). This links locality to trainability, and simulations of a quantum autoencoder with up to 100 qubits illustrate it.",
  venue: "Nature Communications, volume 12, article 1791",
  arxiv: "2001.00550",
  reference: "Cerezo, M., Sone, A., Volkoff, T., Cincio, L., & Coles, P. J. (2021). Cost function dependent barren plateaus in shallow parametrized quantum circuits. Nature Communications, 12, 1791. DOI 10.1038/s41467-021-21728-w. arXiv:2001.00550.",
  lastUpdated: "December 29, 2026",
};
