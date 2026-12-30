import type { ResearchPaper } from "../researchTypes";

export const blaisCavityQedSuperconductingCircuits2004: ResearchPaper = {
  slug: "blais-cavity-qed-superconducting-circuits-2004",
  title: "Cavity quantum electrodynamics for superconducting electrical circuits: an architecture for quantum computation",
  authors: "Alexandre Blais, Ren-Shou Huang, Andreas Wallraff, S. M. Girvin, R. J. Schoelkopf",
  institution: "Departments of Physics and Applied Physics, Yale University; Department of Physics, Indiana University",
  date: "2004",
  category: "hardware",
  difficulty: 4,
  plainSummary:
    "The Yale team proposed putting a Cooper-pair-box qubit inside a centimetre-scale superconducting transmission-line resonator on a chip, so that the qubit and one microwave photon exchange energy faster than either is lost. Detuning the qubit makes the resonator frequency depend on the qubit state, which gives a non-destructive readout, a shield against decay and a bus for two-qubit gates. The design became circuit QED.",
  keyFindings: [
    "A one-dimensional coplanar resonator squeezes the vacuum field into about 10⁻⁵ cubic wavelengths, giving a zero-point voltage of about 2 μV and a field of about 0.2 V/m.",
    "With β = 0.1 the authors estimate g/π ≈ 100 MHz at 10 GHz, enough for roughly 100 vacuum Rabi oscillations before the photon or qubit is lost.",
    "At detuning Δ = 0.1ω_r the resonator shifts by ±g²/Δ, 2.5 linewidths, so its transmitted phase reveals the qubit state without flipping it.",
    "The same detuning stretches the cavity-limited qubit lifetime to about 64 μs, and virtual photons couple distant qubits in a √iSWAP of about 50 ns.",
    "Their readout estimate gives a signal-to-noise ratio near 200 if the qubit decays only through the cavity, falling to about 6 for a 2 μs qubit.",
  ],
  realWorldImpact:
    "The same group built the architecture within months, and its two main pieces, dispersive readout through a resonator and resonator-mediated coupling, remain how most superconducting qubits are measured and many are coupled. The 2007 transmon kept this circuit and changed only the qubit. Superconducting processors still read each qubit through a resonator in the regime this paper analysed.",
  technicalAbstract:
    "The authors propose superconducting coplanar transmission-line resonators as on-chip cavities for Cooper-pair-box charge qubits. Because the mode volume is tiny and the qubit dipole is large, the vacuum Rabi frequency should exceed both the cavity and qubit damping rates, the strong-coupling limit of cavity QED. They analyse the Jaynes–Cummings model in this circuit, show that large detuning suppresses spontaneous emission, propose a quantum non-demolition readout through the resonator’s qubit-dependent frequency shift, describe single-qubit control by driving the resonator and entanglement of distant qubits through virtual photons, and outline encoded universality in a decoherence-free subspace.",
  venue: "Physical Review A, volume 69, article 062320 (2004)",
  arxiv: "cond-mat/0402216",
  reference:
    "A. Blais, R.-S. Huang, A. Wallraff, S. M. Girvin and R. J. Schoelkopf (2004), “Cavity quantum electrodynamics for superconducting electrical circuits: an architecture for quantum computation”, Physical Review A 69, 062320; DOI 10.1103/PhysRevA.69.062320; preprint arXiv:cond-mat/0402216, submitted 7 February 2004.",
  lastUpdated: "December 30, 2026",
};
