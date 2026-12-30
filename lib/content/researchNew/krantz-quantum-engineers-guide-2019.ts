import type { ResearchPaper } from "../researchTypes";

export const krantzQuantumEngineersGuide2019: ResearchPaper = {
  slug: "krantz-quantum-engineers-guide-2019",
  title: "A Quantum Engineer’s Guide to Superconducting Qubits",
  authors: "Philip Krantz, Morten Kjaergaard, Fei Yan, Terry P. Orlando, Simon Gustavsson, William D. Oliver",
  institution: "Research Laboratory of Electronics, MIT; MIT Lincoln Laboratory; Wallenberg Centre for Quantum Technology, Chalmers University of Technology",
  date: "2019 (preprint April 2019)",
  category: "hardware",
  difficulty: 3,
  plainSummary: "A tutorial review from MIT that walks an engineer from the LC oscillator to working superconducting qubits. It explains how transmon, flux and fluxonium circuits are designed, how noise and decoherence are modelled and measured, how single- and two-qubit gates are made, and how qubits are read out with resonators and parametric amplifiers. It reports no new experiment.",
  keyFindings: [
    "States the transmon recipe in engineering terms: H = 4E_C n² − E_J cos φ, E_C = e²/2C_Σ, E_J = I_c Φ0/2π, run at E_J/E_C ≥ 50 with α ≈ −E_C designed at 100–300 MHz.",
    "Separates noise strength (a materials, wiring and electronics question) from susceptibility (a design question), and systematic errors from stochastic ones.",
    "Links T1 and Tφ to noise power spectra, with Γ2 = Γ1/2 + Γφ, Gaussian decay for 1/f noise and filter functions for Ramsey, echo and CPMG sequences.",
    "Gives a full section to gates: virtual Z, DRAG, the iSWAP and CPHASE gates of tunable transmons, cross-resonance and other microwave-only gates, and tunable couplers.",
    "Treats dispersive readout end to end: IQ mixing, homodyne and heterodyne demodulation, Purcell filters, and Josephson and travelling-wave parametric amplifiers.",
  ],
  realWorldImpact: "The guide is written as first reading for students and engineers joining superconducting-qubit groups, and it gathers in one place formulas and lab practice spread across two decades of papers. Its device numbers are a 2019 snapshot: its example transmon has T1 = 85 µs, while Place and colleagues reported tantalum transmons above 0.3 ms in 2021 and Bland and colleagues up to 1.68 ms in a 2025 preprint.",
  technicalAbstract: "The authors write for new quantum engineers in academia and industry who know classical mechanics, quantum mechanics and electrical engineering. Starting from the quantum harmonic oscillator, they show how a Josephson junction makes a circuit anharmonic enough to serve as a qubit, then survey transmon, split-transmon, flux-qubit and fluxonium Hamiltonians and the transverse and longitudinal couplings between circuits. They model noise with Bloch–Redfield theory and power spectral densities, discuss charge, flux, photon and quasiparticle noise and their mitigation, derive single- and two-qubit gate schemes, and close with dispersive readout and quantum-limited amplification, linking circuit QED to gate-model quantum computing.",
  venue: "Applied Physics Reviews 6, 021318 (2019)",
  arxiv: "1904.06560",
  reference: "Krantz, P., Kjaergaard, M., Yan, F., Orlando, T. P., Gustavsson, S., & Oliver, W. D. (2019). A quantum engineer’s guide to superconducting qubits. Applied Physics Reviews, 6(2), 021318. DOI: 10.1063/1.5089550. arXiv:1904.06560.",
  lastUpdated: "December 30, 2026",
};
