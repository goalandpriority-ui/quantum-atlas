import type { ResearchPaper } from "../researchTypes";

export const mitaraiQuantumCircuitLearning2018: ResearchPaper = {
  slug: "mitarai-quantum-circuit-learning-2018",
  title: "Quantum circuit learning",
  authors: "Kosuke Mitarai, Makoto Negoro, Masahiro Kitagawa, Keisuke Fujii",
  institution: "Graduate School of Engineering Science, Osaka University; JST PRESTO; Graduate School of Science, Kyoto University",
  date: "2018",
  category: "algorithms",
  difficulty: 3,
  plainSummary: "The authors treat a short parameterised quantum circuit as a trainable function: the input x sets rotation angles, the circuit runs, a qubit’s Z value is the output, and a classical optimiser tunes the angles. They argue such circuits can represent nonlinear functions, give an exact two-run formula for each gradient component, and test the idea in small simulations.",
  keyFindings: [
    "Inputs enter through R_Y(sin⁻¹ x) and R_Z(cos⁻¹ x²) on every qubit; the paper argues N qubits then carry polynomial terms in x up to order N.",
    "The derivative for a gate exp(−iθP/2) equals half the difference of two runs with θ shifted by +π/2 and −π/2 (their equation 3).",
    "Six-qubit, depth-6 simulations fitted x², eˣ and sin x from 100 samples each; |x| was fitted poorly.",
    "A 200-point two-class dataset and a 10-spin dynamics signal were also fitted, shown as figures without error figures.",
    "An appendix argues that unitarity caps the model’s coefficients, which limits overfitting compared with plain linear regression.",
  ],
  realWorldImpact: "This paper set the template most quantum machine-learning code still follows: angle encoding, a layered trainable circuit, an expectation-value output and gradients from shifted circuits. Schuld and co-authors generalised its gradient trick in 2019 as the parameter-shift rule, and software such as PennyLane made circuit gradients routine. Later analysis showed such models are Fourier series in the encoded angle, which explains both their reach and their limits. No quantum advantage was shown.",
  technicalAbstract: "The paper proposes quantum circuit learning, a hybrid method in which a low-depth parameterised circuit on a quantum processor and an optimiser on a classical computer share a learning task. Parameters are adjusted iteratively so the circuit’s measured output approaches a target, which avoids the deep circuits that algorithms built on phase estimation need. The authors argue on theoretical grounds that such circuits can approximate nonlinear functions and support the argument with numerical simulations. They present the combination of a shallow circuit and classical optimisation as a practical route to machine learning on near-term quantum devices.",
  venue: "Physical Review A, volume 98, article 032309 (2018)",
  arxiv: "1803.00745",
  reference: "Mitarai, K., Negoro, M., Kitagawa, M., and Fujii, K. (2018). Quantum circuit learning. Physical Review A, 98, 032309. DOI 10.1103/PhysRevA.98.032309. arXiv:1803.00745.",
  lastUpdated: "December 30, 2026",
};
