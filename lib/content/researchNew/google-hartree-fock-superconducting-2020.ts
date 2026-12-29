import type { ResearchPaper } from "../researchTypes";

export const googleHartreeFockSuperconducting2020: ResearchPaper = {
  slug: "google-hartree-fock-superconducting-2020",
  title: "Hartree-Fock on a superconducting qubit quantum computer",
  authors: "Google AI Quantum and Collaborators: Frank Arute, Kunal Arya, Ryan Babbush and 79 others",
  institution: "Google Research (Google AI Quantum), with UMass Amherst, UC Santa Barbara, UC Berkeley, UC Riverside, University of Michigan, University of Washington, Pacific Northwest National Laboratory and Mercedes-Benz R&D North America",
  date: "2020",
  category: "hardware",
  difficulty: 3,
  plainSummary: "Google’s team used up to 12 qubits of its Sycamore chip to prepare Hartree–Fock states, the simplest standard picture of electrons in a molecule, for hydrogen chains and for diazene. The circuits rotate the orbital basis with Givens rotations, and three layers of error mitigation lifted the measured states from badly damaged to over 98% fidelity in most cases.",
  keyFindings: [
    "A half-filled N-qubit basis rotation used N²/4 Givens rotations; for 12 qubits that was 72 √iSWAP gates, 108 Z rotations and 36 parameters.",
    "Raw fidelity-witness bounds fell from 0.674 for H₆ to 0.010 for H₁₂; post-selection, purification and variational relaxation raised them to 0.9991 and 0.9913.",
    "McWeeny purification used the fact that a single determinant’s density matrix has eigenvalues 0 or 1.",
    "For diazene the measured gap between two transition states was 41 ± 6 mHa against an exact 40.2 mHa.",
    "Hartree–Fock is classically easy, so the authors present the run as a benchmark of a circuit primitive, not as a quantum advantage.",
  ],
  realWorldImpact: "The paper turned the orbital basis rotation, a step that many proposed chemistry algorithms need, into a tested hardware primitive, and it showed that physical constraints on fermion states can repair much of the noise. Google’s later chemistry and materials experiments, on 16 and 20 qubits, reused these tools. No classically hard chemistry problem was solved, and the authors say so.",
  technicalAbstract: "The authors run variational simulations of chemistry on a superconducting processor, the largest with twelve qubits, 78 two-qubit gates and 114 one-qubit gates. They compute binding curves of the hydrogen chains H₆, H₈, H₁₀ and H₁₂ and model the cis–trans isomerisation of diazene. Error-mitigation methods based on N-representability, the physical constraints on fermion density matrices, raise the effective fidelity substantially. The Hartree–Fock circuits describe non-interacting fermions, which are classically simulable yet give states that are highly entangled in the qubit basis, so they make a useful benchmark. The authors present the work as a step towards variational simulations of more correlated chemistry.",
  venue: "Science, volume 369, issue 6507, page 1084 (2020)",
  arxiv: "2004.04174",
  reference: "Google AI Quantum and Collaborators (Arute, F., Arya, K., Babbush, R., et al.) (2020). Hartree-Fock on a superconducting qubit quantum computer. Science, 369(6507), 1084. DOI 10.1126/science.abb9811. arXiv:2004.04174.",
  lastUpdated: "December 29, 2026",
};
