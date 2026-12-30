import type { ResearchPaper } from "../researchTypes";

export const haffnerRoosBlattTrappedIons2008: ResearchPaper = {
  slug: "haffner-roos-blatt-trapped-ions-2008",
  title: "Quantum computing with trapped ions",
  authors: "H. Häffner, C. F. Roos and R. Blatt",
  institution: "Institute for Quantum Optics and Quantum Information (Austrian Academy of Sciences) and University of Innsbruck; University of California, Berkeley and Lawrence Berkeley National Laboratory",
  date: "2008",
  category: "hardware",
  difficulty: 3,
  plainSummary: "A long review, written by members of the Innsbruck ion-trap group, of how a string of trapped, laser-cooled ions is used as a quantum computer: which atomic levels make good qubits, how lasers prepare, rotate, entangle and read them, what destroys their coherence, and which small algorithms had been run on them by 2008.",
  keyFindings: [
    "Two qubit families are compared: optical qubits on an S to D transition (D5/2 lifetime over one second in ⁴⁰Ca⁺) and radio-frequency qubits on hyperfine or Zeeman levels below 10 GHz.",
    "Light couples to ion motion through the Lamb–Dicke parameter η = k·z₀; a sideband transition is slower than a plain qubit flip by about η√(n+1).",
    "The Cirac–Zoller, Mølmer–Sørensen and geometric phase gates are explained side by side; the review cites 99.3(1)% Bell-state fidelity for a Mølmer–Sørensen gate (Benhelm et al.).",
    "Typical 2008 figures: preparation about 0.99, coherence a few milliseconds, gates 0.1 to 500 µs, fluorescence readout above 0.99 in about 1 ms.",
    "Magnetic-field noise, laser intensity and phase noise, and electric-field heating of the motion are named as the main error sources, with measured rates for each.",
  ],
  realWorldImpact: "The review became a standard entry point for students joining ion-trap groups and is still cited for its explanations of the Lamb–Dicke regime and the three main entangling gates. Its error sources are the ones later work attacked: Oxford reported 99.9(1)% two-qubit gates in 2016, and a 2025 preprint reports gate errors near 10⁻⁴ without ground-state cooling.",
  technicalAbstract: "The authors survey experimental progress towards an ion-trap quantum computer. They set out how the DiVincenzo requirements are met with trapped ions, compare candidate ion species and qubit encodings, and explain initialisation by optical pumping and readout by state-dependent fluorescence. They derive single-ion and two-ion gate operations from a basic light–ion Hamiltonian, analyse bit-flip, dephasing and control errors and the heating of the motional bus, and describe the main experiments, including multi-ion entanglement, tomography, teleportation, error correction and quantum simulation.",
  venue: "Physics Reports, volume 469, page 155 (2008)",
  arxiv: "0809.4368",
  reference: "Häffner, H., Roos, C. F., and Blatt, R. (2008). Quantum computing with trapped ions. Physics Reports, 469, 155. DOI 10.1016/j.physrep.2008.09.003. arXiv:0809.4368.",
  lastUpdated: "December 30, 2026",
};
