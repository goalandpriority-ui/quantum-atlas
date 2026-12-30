import type { ResearchPaper } from "../researchTypes";

export const wallraffStrongCouplingCircuitQed2004: ResearchPaper = {
  slug: "wallraff-strong-coupling-circuit-qed-2004",
  title: "Strong coupling of a single photon to a superconducting qubit using circuit quantum electrodynamics",
  authors: "A. Wallraff, D. I. Schuster, A. Blais, L. Frunzio, R.-S. Huang, J. Majer, S. Kumar, S. M. Girvin and R. J. Schoelkopf",
  institution: "Departments of Applied Physics and Physics, Yale University; Department of Physics, Indiana University (R.-S. Huang)",
  date: "2004",
  category: "hardware",
  difficulty: 3,
  plainSummary: "The Yale team put a Cooper pair box qubit inside a 24 mm superconducting wire resonator on a chip and tuned the two into resonance. The single transmission line at 6.04 GHz split into two lines about 11.6 MHz apart, while each loss rate was below 1 MHz. A circuit and one microwave photon were exchanging energy faster than either lost it.",
  keyFindings: [
    "A niobium coplanar resonator at 6.044 GHz (κ/2π = 0.8 MHz) and a Cooper pair box tuned by gate charge and magnetic flux formed one coupled system.",
    "On resonance the authors measured a vacuum Rabi splitting of about 11.6 MHz, far larger than the cavity and qubit loss rates of 0.8 and 0.7 MHz.",
    "Sweeping the gate charge through resonance gave the avoided crossing predicted by the Jaynes–Cummings model, fitted with E_J,max/h = 8.0 GHz and E_C/h = 5.2 GHz.",
    "A thermal-photon fit showed the resonator held about 0.06 thermal photons or fewer, so the doublet came from the near-empty ground state, not a warm field.",
    "Detuned, the qubit shifted the resonator’s phase without absorbing photons: the dispersive measurement that later circuit QED readout was built on.",
  ],
  realWorldImpact: "This was the first experiment of circuit quantum electrodynamics, the layout in which superconducting qubits sit next to on-chip microwave resonators. Within three years the same group used the layout to resolve single photon numbers and to link two qubits through a cavity bus, and proposed the transmon qubit. Superconducting processors still read qubits through resonators in this way, though their qubits and coupling strengths are very different from the 2004 device.",
  technicalAbstract: "The authors build a solid-state version of the simplest light–matter system, one two-level atom and one photon. The atom is a Cooper pair box, a superconducting two-level circuit, and the cavity is a full-wave transmission-line resonator on the same chip. Because the resonator mode is tiny and the box has a large effective dipole, the coupling exceeds both the photon decay rate and the qubit decoherence rate. They observe this as a vacuum Rabi splitting in the weak-probe transmission spectrum and as an avoided crossing when the qubit is tuned through the resonance. They suggest the approach for quantum information processing, quantum communication and single-photon sources and detectors.",
  venue: "Nature 431, 162–167 (2004)",
  arxiv: "cond-mat/0407325",
  reference: "A. Wallraff, D. I. Schuster, A. Blais, L. Frunzio, R.-S. Huang, J. Majer, S. Kumar, S. M. Girvin and R. J. Schoelkopf (2004). Strong coupling of a single photon to a superconducting qubit using circuit quantum electrodynamics. Nature, 431, 162–167. DOI: 10.1038/nature02851. arXiv:cond-mat/0407325 (preprint title: Circuit Quantum Electrodynamics: Coherent Coupling of a Single Photon to a Cooper Pair Box).",
  lastUpdated: "December 30, 2026",
};
