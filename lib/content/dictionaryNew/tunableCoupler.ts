import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const tunableCoupler: DictionaryTerm = {
  slug: "tunable-coupler",
  term: "Tunable Coupler",
  shortDefinition: "A circuit element, usually a frequency-tunable superconducting mode placed between two qubits, whose frequency setting controls how strongly the qubits interact: it can switch their coupling off while they idle and turn it on for a two-qubit gate.",
  category: "Hardware & Errors",
  definition: "Two superconducting qubits sitting next to each other on a chip interact through stray capacitance whether you want them to or not. With a fixed coupling, every idle moment produces small unwanted interactions, and neighbouring qubits must be kept at carefully chosen, different frequencies to avoid them, which gets harder as the chip grows. A tunable coupler adds a third element between the two qubits, typically a transmon-like mode with a SQUID so its frequency can be changed with flux. The qubits interact both directly and indirectly through the coupler. The indirect part depends on the coupler's frequency and has the opposite sign to the direct part, so at one particular coupler frequency the two cancel and the qubits are decoupled. Moving the coupler away from that point turns the interaction on, and gates such as CZ and iSWAP are performed by pulsing the coupler's flux. Sung et al. note that coupler elements have improved fidelity in many-qubit systems by reducing parasitic coupling and frequency crowding, and recent work has focused on modelling the coupler's own higher levels to push gate fidelities close to the limit set by qubit lifetime.",
  technicalDefinition: "In Yan et al.'s model (Phys. Rev. Applied 10, 054062, 2018), qubits ω₁, ω₂ couple to a coupler ω_c with strengths g_j and to each other directly with g₁₂. A Schrieffer–Wolff transformation in the dispersive regime g_j ≪ |Δ_j|, Δ_j = ω_j − ω_c, gives an effective qubit–qubit exchange g̃ = g₁g₂/Δ + g₁₂ with 1/Δ = (1/Δ₁ + 1/Δ₂)/2. For a coupler above the qubits, Δ < 0, so the virtual exchange term is negative and can cancel the positive direct coupling at ω_c^off; with counter-rotating and multilevel terms included (needed for weakly anharmonic transmons) the expression gains terms in 1/Σ_j, Σ_j = ω_j + ω_c, which shift the off point. Two-qubit gates are made by moving ω_c to give a finite g̃ (iSWAP between resonant qubits) or by bringing |11⟩ near |02⟩/|20⟩ (CZ). Sung et al. (PRX 11, 021058, 2021) go beyond the dispersive approximation to handle coherent leakage into the coupler and parasitic ZZ interaction.",
  analogy: "Two rooms connected by a wall and by a corridor. Sound leaks straight through the wall, and also travels round through the corridor, arriving with its wave flipped. Adjust a door in the corridor so the two paths are equally loud, and they cancel: the rooms are silent to each other. Open the door further and they can talk. The coupler is the adjustable corridor.",
  useCases: [
    "Switching qubit-qubit coupling off during idling to reduce crosstalk",
    "Fast CZ and iSWAP gates by flux pulses on the coupler",
    "Reducing frequency crowding in many-qubit chips",
    "Suppressing parasitic ZZ interaction between neighbours",
  ],
  relatedTerms: [
    { slug: "squid", term: "SQUID" },
    { slug: "transmon", term: "Transmon" },
    { slug: "crosstalk", term: "Crosstalk" },
    { slug: "iswap-gate", term: "iSWAP Gate" },
    { slug: "gate-fidelity", term: "Gate Fidelity" },
    { slug: "cross-resonance-gate", term: "Cross-Resonance Gate" },
  ],
  misconceptions: [
    "The off point is not where the coupler is far away in frequency. It is where the indirect coupling through the coupler exactly cancels the direct coupling, at a finite detuning.",
    "A simple dispersive formula is not enough for precise design. Counter-rotating terms and the coupler's higher levels shift the off point and cause leakage and ZZ.",
    "A tunable coupler does not replace good qubit frequencies. It relaxes the constraints but adds a control line and its own flux noise.",
    "Zero exchange coupling does not automatically mean zero ZZ interaction. They depend differently on the coupler frequency.",
  ],
  comparison: [
    "Fixed capacitive coupling: simple, always on; needs careful frequency allocation and cross-resonance or similar gates.",
    "Tunable coupler: an extra mode and flux line; coupling can be switched off and on.",
    "Bus-resonator coupling: qubits share a resonator mode; coupling is mediated, usually fixed.",
    "Parametric coupling: interaction switched on by modulating a parameter at a difference frequency rather than by moving a static bias.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Effective coupling (dispersive)", value: "g̃ = g₁g₂/Δ + g₁₂" },
    { label: "Switch mechanism", value: "Indirect (negative) and direct (positive) couplings cancel at ω_c^off" },
    { label: "Proposed scheme", value: "Yan et al., Phys. Rev. Applied 10, 054062 (2018)" },
    { label: "Reported fidelities (Sung et al. 2021)", value: "CZ 99.76 ± 0.07%, ZZ-free iSWAP 99.87 ± 0.23%" },
    { label: "Simulated in Yan et al.", value: "Gate fidelity above 99.999% in 100 ns without decoherence" },
  ],
  article: [
    {
      h: "How the switch works",
      p: [
        "Yan and collaborators describe a chain of three modes: two qubits and a tunable coupler between them, with nearest-neighbour coupling g_j between each qubit and the coupler and a weaker next-nearest-neighbour coupling g₁₂ directly between the qubits. Eliminating the coupler in the dispersive regime gives an effective exchange made of two parts. The virtual exchange through the coupler is negative when the coupler is above the qubits in frequency, because 1/Δ < 0. The direct part is positive. Because the coupler frequency can be tuned continuously, there is always a value at which the two cancel, as long as the coupler's range allows it.",
        "The paper lists three advantages. The unavoidable next-nearest-neighbour coupling becomes part of the switch instead of a nuisance. Operating the coupler in the dispersive limit suppresses the higher-order parasitic effects left out of the simple formula. And a gate can be done by changing only the coupler, leaving the qubits where they are. For resonant qubits, an iSWAP is made by turning the coupling on for the right time. In their simulations, parasitic errors fell sharply with longer gate time, and a gate fidelity above 99.999% was reached in 100 ns without decoherence.",
      ],
      formula: [
        "g̃ = g₁g₂/Δ + g₁₂,   1/Δ = (1/Δ₁ + 1/Δ₂)/2,   Δ_j = ω_j − ω_c",
        "Off point (g₁ = g₂ = g, ω₁ = ω₂ = ω_q): ω_c^off = ω_q + g²/g₁₂",
        "With counter-rotating terms: g̃ ≈ (g²/2)(1/Δ₁ + 1/Δ₂ − 1/Σ₁ − 1/Σ₂) + g₁₂",
      ],
    },
    {
      h: "Coupling against coupler frequency, computed",
      p: [
        "The table uses illustrative values: two qubits at 4.0 GHz, qubit–coupler coupling g/2π = 100 MHz, direct coupling g₁₂/2π = 7 MHz. Three columns compare (a) exact diagonalisation of the single-excitation three-mode Hamiltonian in the rotating-wave approximation, giving |g̃| as half the splitting of the two qubit-like states, (b) the dispersive formula g²/Δ + g₁₂, and (c) the same with the counter-rotating 1/Σ terms, following the form of Eq. (33) in the appendix of Yan et al., written here for equal couplings.",
        "The dispersive formula predicts an off point at 5.43 GHz; adding the counter-rotating terms moves it to 5.68 GHz, about 250 MHz higher. Close to the qubits (4.5 GHz, where g/|Δ| = 0.2) the dispersive formula overestimates the coupling by about 10%. For a real transmon design the coupler's higher levels matter too, which is the gap Sung et al. set out to close.",
      ],
      table: {
        head: ["ω_c (GHz)", "|g̃| exact, RWA (MHz)", "g²/Δ + g₁₂ (MHz)", "With 1/Σ terms (MHz)"],
        rows: [
          ["4.5", "11.84", "−13.00", "−14.18"],
          ["5.0", "2.87", "−3.00", "−4.11"],
          ["5.43", "0.04", "0.01", "−1.05"],
          ["6.0", "2.01", "2.00", "1.00"],
          ["7.0", "3.67", "3.67", "2.76"],
          ["8.0", "4.50", "4.50", "3.67"],
        ],
        caption: "QuantumAtlas calculation, NumPy, illustrative parameters (qubits at 4.0 GHz, g = 100 MHz, g₁₂ = 7 MHz). The exact column is a two-level, single-excitation model; a full transmon model with higher levels would differ.",
      },
    },
    {
      h: "Gates at high fidelity",
      p: [
        "Sung et al. (Physical Review X 11, 021058, 2021) argue that the framework for tunable couplers based on the dispersive approximation does not fully include three-body multilevel dynamics, which matter for coherent leakage into the coupler and for parasitic longitudinal (ZZ) interactions during gates. Going beyond that approximation, and exploiting the engineered level structure of the coupler, they report a CZ gate with two-qubit interaction fidelity 99.76 ± 0.07% and a ZZ-free iSWAP with 99.87 ± 0.23%, both close to their T₁ limits.",
        "Krantz et al.'s review summarises why couplers are worth their cost: a wide range of coupling strengths, a high on/off ratio for reducing gate errors, and more ways to make high-fidelity entangling gates. The trade-off they name is an additional control line per coupler.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Finding the off point",
      setup: "Two qubits at ω_q/2π = 4.0 GHz each couple to the coupler with g/2π = 100 MHz and to each other with g₁₂/2π = 7 MHz. Where is the off point in the dispersive model?",
      steps: [
        "g̃ = g²/(ω_q − ω_c) + g₁₂ = 0",
        "ω_c − ω_q = g²/g₁₂ = (0.1 GHz)² / 0.007 GHz = 1.429 GHz",
        "ω_c^off = 4.0 + 1.429 = 5.43 GHz",
      ],
      result: "Parking the coupler at 5.43 GHz switches the exchange coupling off in this model. With counter-rotating terms the same parameters give 5.68 GHz, so a real device is calibrated by measurement, not by formula.",
    },
    {
      title: "How accurately must the coupler be parked?",
      setup: "Near the off point, how much residual coupling results if the coupler sits 10 MHz away from 5.43 GHz?",
      steps: [
        "dg̃/dω_c = g²/Δ² = 0.01 / 1.429² = 4.9 × 10⁻³",
        "Residual: 10 MHz × 4.9 × 10⁻³ = 0.049 MHz = 49 kHz",
        "A 49 kHz exchange swaps the qubits fully in 1/(4 × 49 kHz) ≈ 5.1 µs",
      ],
      result: "A 10 MHz parking error leaves an exchange that would swap excitations within about 5 µs, a fraction of typical coherence times. Coupler flux has to be calibrated and stable.",
    },
    {
      title: "iSWAP duration from the coupling",
      setup: "For resonant qubits with exchange coupling g̃, the iSWAP is complete when 2π g̃ t = π/2. Find t for g̃ = 5 MHz and for 11.84 MHz (coupler at 4.5 GHz in the table).",
      steps: [
        "t = 1 / (4 g̃)",
        "g̃ = 5 MHz: t = 50 ns",
        "g̃ = 11.84 MHz: t = 21 ns",
      ],
      result: "Moving the coupler closer to the qubits shortens the gate, but also increases its population and the risk of leakage into it. That is the trade-off behind Yan et al.'s emphasis on operating in the dispersive regime.",
    },
    {
      title: "Errors implied by a reported fidelity",
      setup: "Sung et al. report a CZ interaction fidelity of 99.76% and an iSWAP of 99.87%. How many such gates in a row before the product of fidelities falls to 50%?",
      steps: [
        "CZ: n = ln 0.5 / ln 0.9976 = 288",
        "iSWAP: n = ln 0.5 / ln 0.9987 = 533",
      ],
      result: "A few hundred gates on one pair before half the fidelity is gone, ignoring single-qubit gates and readout. That is why error correction, not just better gates, is needed for long computations.",
    },
  ],
  practice: [
    { q: "Why is the virtual exchange term negative for a coupler above the qubits?", a: "Because Δ = ω_q − ω_c is negative, so g₁g₂/Δ < 0." },
    { q: "With g = 80 MHz and g₁₂ = 5 MHz, how far above the qubits is the dispersive off point?", a: "g²/g₁₂ = 0.0064/0.005 = 1.28 GHz." },
    { q: "What does Yan et al.'s scheme change to perform a gate?", a: "Only the coupler frequency; the qubits stay at their frequencies." },
    { q: "What fidelities did Sung et al. report?", a: "CZ 99.76 ± 0.07% and ZZ-free iSWAP 99.87 ± 0.23%." },
    { q: "What do counter-rotating terms do to the off point in the example?", a: "They move it from 5.43 GHz to about 5.68 GHz." },
    { q: "What is the main cost of adding a tunable coupler?", a: "An additional control line per coupler (plus its flux noise and calibration)." },
    { q: "How long does an iSWAP take with g̃ = 10 MHz?", a: "1/(4 × 10 MHz) = 25 ns." },
  ],
  tryIt: [
    { label: "SQUID", href: "/dictionary/squid" },
    { label: "iSWAP Gate", href: "/dictionary/iswap-gate" },
  ],
  sources: [
    { label: "F. Yan et al., “A tunable coupling scheme for implementing high-fidelity two-qubit gates”, Phys. Rev. Applied 10, 054062 (2018)", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the effective-coupling formula (Eq. 2 and appendix Eq. 33), the off-point argument, the three advantages and the 99.999% simulated fidelity.", href: "https://arxiv.org/abs/1803.09813" },
    { label: "Y. Sung et al., “Realization of high-fidelity CZ and ZZ-free iSWAP gates with a tunable coupler”, Phys. Rev. X 11, 021058 (2021)", note: "arXiv abstract page opened 9 December 2026.", href: "https://arxiv.org/abs/2011.01261" },
    { label: "P. Krantz et al., “A quantum engineer's guide to superconducting qubits”, Appl. Phys. Rev. 6, 021318 (2019)", note: "arXiv abstract page and PDF opened 9 December 2026.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "QuantumAtlas calculation", note: "Three-mode single-excitation diagonalisation and perturbative formulas with NumPy, illustrative parameters, 9 December 2026." },
  ],
};
