import type { ResearchPaper } from "../researchTypes";

export const blaisCircuitQedReview2021: ResearchPaper = {
  slug: "blais-circuit-qed-review-2021",
  title: "Circuit Quantum Electrodynamics",
  authors: "Alexandre Blais, Arne L. Grimsmo, S. M. Girvin, Andreas Wallraff",
  institution: "Université de Sherbrooke and CIFAR; University of Sydney; Yale Quantum Institute; ETH Zurich",
  date: "2021 (preprint 2020)",
  category: "hardware",
  difficulty: 4,
  plainSummary:
    "Four researchers who helped found circuit QED wrote an 82-page review of how superconducting qubits exchange energy with microwave photons on a chip. It derives the circuit Hamiltonians from scratch, explains the dispersive regime used for readout, treats losses and measurement, and surveys gates, quantum optics and oscillator encodings built on the same toolkit.",
  keyFindings: [
    "The qubit–resonator coupling follows from circuit elements: g grows with √Z_r, with (E_J/E_C)^¼ and with the capacitance ratio C_g/C_Σ (the review’s Eq. 31).",
    "For a transmon the dispersive shift is χ = −g²E_C/[Δ(Δ − E_C)], not the two-level value g²/Δ; the review warns that the two-level formula predicts transmon devices poorly.",
    "When 0 < Δ < E_C the shift changes sign; the review calls this the straddling regime and recommends exact diagonalisation there.",
    "Loss through the resonator appears as Purcell decay (g/Δ)²κ plus dressed dephasing; Purcell filters make the qubit’s environment reactive at its own frequency.",
    "The text quotes aluminium transmons at T₁ and T₂ of about 50–120 μs and tantalum-pad devices above 300 μs, values later work has passed.",
  ],
  realWorldImpact:
    "The review is a standard graduate reference for the physics inside superconducting processors: how a junction and a capacitor make a qubit, why a readout resonator shifts, and where the approximations fail. Designers of chips such as Google’s Willow or IBM’s Heron work with the same formulas for coupling, dispersive shift, Purcell loss and flux tuning, then check real layouts with full numerical models.",
  technicalAbstract:
    "The authors review circuit quantum electrodynamics, the study of superconducting artificial atoms coupled strongly to quantised microwave fields in resonators and waveguides. They derive the quantum LC oscillator, transmission-line and three-dimensional resonators and the transmon from circuit theory, then the Jaynes–Cummings model and its dispersive limit by Schrieffer–Wolff and Bogoliubov methods, with multimode and multilevel corrections. They treat input–output theory, relaxation, dephasing and the Purcell effect, dispersive readout, the resonant, dispersive and ultrastrong coupling regimes, single- and two-qubit gates, oscillator encodings, and on-chip quantum optics such as amplification, itinerant photons, remote entanglement and waveguide QED.",
  venue: "Reviews of Modern Physics, volume 93, article 025005 (2021)",
  arxiv: "2005.12667",
  reference:
    "A. Blais, A. L. Grimsmo, S. M. Girvin and A. Wallraff (2021), “Circuit quantum electrodynamics”, Reviews of Modern Physics 93, 025005; DOI 10.1103/RevModPhys.93.025005; preprint arXiv:2005.12667, submitted 26 May 2020.",
  lastUpdated: "December 30, 2026",
};
