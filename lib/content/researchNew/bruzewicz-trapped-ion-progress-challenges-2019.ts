import type { ResearchPaper } from "../researchTypes";

export const bruzewiczTrappedIonProgressChallenges2019: ResearchPaper = {
  slug: "bruzewicz-trapped-ion-progress-challenges-2019",
  title: "Trapped-Ion Quantum Computing: Progress and Challenges",
  authors: "Colin D. Bruzewicz, John Chiaverini, Robert McConnell and Jeremy M. Sage",
  institution: "Lincoln Laboratory, Massachusetts Institute of Technology, Lexington, Massachusetts",
  date: "2019",
  category: "hardware",
  difficulty: 3,
  plainSummary: "Four physicists at MIT Lincoln Laboratory surveyed where trapped-ion quantum computers stood in early 2019 and what stops them from growing. Ions already met the textbook requirements for a quantum computer, with record gate and readout fidelities, yet the largest fully controlled register held 20 ions. The review lists the obstacles to hundreds of qubits: slow gates, motional heating, light delivery, crosstalk, ion loss and connectivity.",
  keyFindings: [
    "Ions had met DiVincenzo’s five criteria since about 2004, the authors argue, yet the largest fully controlled trapped-ion register in April 2019 held only 20 qubits.",
    "Records collected in the review: single-qubit gates up to 99.9999% (microwave, ⁴³Ca⁺, 12 µs) and two-qubit gates up to 99.9% for hyperfine qubits.",
    "Readout above 99.99% in under 200 µs, combined preparation and readout at 99.93%, and hyperfine coherence of about 50 s, or up to 600 s with dynamical decoupling.",
    "Two-qubit gates usually take 10–100 µs; the fastest high-fidelity gate took 1.6 µs, and sub-microsecond gates had not passed 76% fidelity.",
    "Anomalous motional heating, scaling roughly as d⁻⁴ with ion–electrode distance d, is named the practical limit on multi-qubit gates; electrodes near 4 K cut it about a hundredfold.",
    "For scale the authors point to moving ions between zones (QCCD), photonic links between traps and chip-integrated optics and electronics, and flag ion loss and reloading as open.",
  ],
  realWorldImpact: "The review is a dated checklist of what ion hardware lacked in 2019, and it can be checked against later results. Several items have moved: QCCD machines from Honeywell and then Quantinuum went from 6-qubit circuits (2021) to 98 qubits (2025) with two-qubit errors below 10⁻³, other teams reported 10⁻⁷ single-qubit errors and a gate teleported between two traps, and a team including the four authors delivered laser light through waveguides in a trap chip. Gate speed and ion loss remain open.",
  technicalAbstract: "The authors argue that trapped ions are among the strongest candidates for practical quantum computing, since every basic requirement for universal operation has been shown with them and small algorithms have run on registers of a few ions. They describe how ions serve as qubits, including traps, internal-level choices and motional modes, and how qubits are prepared, gated, characterised and read out, weighing strengths against weaknesses. They then examine what it takes to scale ion processors to many more qubits while keeping decoherence and control errors low, covering architectures, error reduction and chip-integrated technology. The review ends with an outlook on near-term uses, design choices such as ion species, qubit type and operating temperature, and experiments that would inform future systems.",
  venue: "Applied Physics Reviews, volume 6, article 021314 (2019)",
  arxiv: "1904.04178",
  reference: "Bruzewicz, C. D., Chiaverini, J., McConnell, R., and Sage, J. M. (2019). Trapped-ion quantum computing: Progress and challenges. Applied Physics Reviews, 6, 021314. DOI 10.1063/1.5088164. arXiv:1904.04178.",
  lastUpdated: "December 30, 2026",
};
