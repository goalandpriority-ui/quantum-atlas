import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const transmon: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Two energies decide everything",
      p: [
        "A transmon is a Josephson junction shunted by a large capacitor. Its behaviour is set by two energies: the Josephson energy E_J (how strongly Cooper pairs tunnel through the junction) and the charging energy E_C = e²/2C (the cost of adding charge to the capacitor). Transmons are designed with E_J/E_C around 50 or more. In that regime the qubit frequency barely depends on stray charges near the chip, which was the main noise source of the earlier Cooper pair box.",
      ],
      formula: [
        "f₀₁ ≈ √(8 E_J E_C) − E_C   (energies in frequency units)",
        "anharmonicity:  α = f₁₂ − f₀₁ ≈ −E_C",
        "charge dispersion ∝ e^(−√(8E_J/E_C))",
      ],
    },
    {
      h: "The trade-off at the heart of the design",
      p: [
        "Raising E_J/E_C suppresses charge sensitivity exponentially, but reduces anharmonicity only slowly (algebraically). Koch and colleagues showed that this trade is extremely favourable: charge noise can be made negligible while the 1 → 2 transition stays a couple of hundred megahertz away from 0 → 1. That gap is still small compared with the qubit frequency, so pulses must be shaped to avoid leakage into level 2, which limits how fast gates can be.",
      ],
      table: {
        head: ["E_J/E_C", "Charge sensitivity (relative, ∝ e^(−√(8E_J/E_C)))", "Anharmonicity"],
        rows: [
          ["1 (Cooper pair box regime)", "e^(−2.8) ≈ 0.06", "Large"],
          ["20", "e^(−12.6) ≈ 3 × 10⁻⁶", "≈ −E_C"],
          ["50", "e^(−20) ≈ 2 × 10⁻⁹", "≈ −E_C"],
          ["100", "e^(−28.3) ≈ 5 × 10⁻¹³", "≈ −E_C"],
        ],
        caption: "Exponential factor only; prefactors omitted. Values recomputed in NumPy.",
      },
    },
    {
      h: "Fixed-frequency and tunable transmons",
      p: [
        "Replacing the single junction with two junctions in a loop (a SQUID) makes E_J, and so the frequency, tunable with magnetic flux. Tunability helps bring qubits into resonance for gates and dodge defects, but makes the qubit sensitive to flux noise. Fixed-frequency transmons avoid flux noise but need gate schemes that work between qubits at different frequencies, such as cross-resonance. Both approaches are in use in current processors.",
      ],
    },
    {
      h: "Error sources specific to transmons",
      list: [
        "Leakage to level 2 and above, caused by fast pulses or by two-qubit gates; error-correction schemes add leakage-removal steps.",
        "Two-level-system defects in oxides and interfaces that absorb energy at particular frequencies and drift over time.",
        "Quasiparticles (broken Cooper pairs), some created by cosmic rays and background radioactivity, which can cause correlated errors across a chip.",
        "Residual ZZ coupling between neighbours: a qubit's frequency shifts slightly depending on its neighbour's state, which causes phase errors unless cancelled.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Frequencies from E_J and E_C",
      setup: "E_J/h = 12.5 GHz and E_C/h = 250 MHz (ratio 50). Find f₀₁ and f₁₂.",
      steps: [
        "√(8 × 12.5 × 0.25) = √25 = 5 GHz",
        "f₀₁ ≈ 5 − 0.25 = 4.75 GHz",
        "f₁₂ ≈ f₀₁ + α ≈ 4.75 − 0.25 = 4.50 GHz",
      ],
      result: "The two transitions are 250 MHz apart, so pulses must be spectrally narrower than that, or shaped, to avoid driving 1 → 2.",
    },
    {
      title: "How short can a pulse be?",
      setup: "With an anharmonicity of 250 MHz, a rule of thumb is that an unshaped pulse should last several times 1/|α|.",
      steps: [
        "1/|α| = 1/(250 MHz) = 4 ns",
        "Several times this: roughly 20 ns or more",
      ],
      result: "This is why transmon single-qubit gates usually take tens of nanoseconds; DRAG shaping allows shorter pulses with less leakage.",
    },
    {
      title: "Effect of raising E_J/E_C",
      setup: "Compare the exponential charge-dispersion factor at ratios 20 and 50.",
      steps: [
        "Ratio 20: e^(−√160) = e^(−12.6) ≈ 3.2 × 10⁻⁶",
        "Ratio 50: e^(−√400) = e^(−20) ≈ 2.1 × 10⁻⁹",
      ],
      result: "Charge sensitivity falls by about 1,500 times, while anharmonicity stays close to −E_C.",
    },
  ],
  practice: [
    { q: "What does the large shunt capacitor do?", a: "Lowers E_C, raising E_J/E_C, which suppresses sensitivity to charge noise exponentially." },
    { q: "What is the transmon's anharmonicity approximately?", a: "−E_C, typically a couple of hundred MHz." },
    { q: "Why is a SQUID used in tunable transmons?", a: "Its effective E_J depends on the magnetic flux through the loop, so the qubit frequency can be tuned." },
    { q: "What is leakage?", a: "Population leaving the 0/1 subspace into level 2 or higher." },
    { q: "If E_C/h = 200 MHz and E_J/h = 15 GHz, estimate f₀₁.", a: "√(8 × 15 × 0.2) − 0.2 = √24 − 0.2 ≈ 4.70 GHz." },
  ],
  tryIt: [
    { label: "Transmon Lab: change E_J and E_C and watch the levels", href: "/transmon-lab" },
    { label: "Pulse Calibration Lab: DRAG pulses and leakage", href: "/pulse-calibration-lab" },
    { label: "Dictionary: superconducting qubit", href: "/dictionary/superconducting-qubit" },
    { label: "Dictionary: leakage error", href: "/dictionary/leakage-error" },
  ],
  sources: [
    { label: "F. Motzoi, J. M. Gambetta, P. Rebentrost and F. K. Wilhelm, “Simple pulses for elimination of leakage in weakly nonlinear qubits”, arXiv:0901.0534 (Physical Review Letters 103, 110501, 2009)", note: "Opened 12 Dec 2026. DRAG: a second control proportional to the time derivative of the first cancels leakage to the third level, cutting the gate error by about an order of magnitude.", href: "https://arxiv.org/abs/0901.0534" },
    { label: "P. Krantz, M. Kjaergaard, F. Yan et al., “A quantum engineer's guide to superconducting qubits”, arXiv:1904.06560 (Applied Physics Reviews 6, 2019)", note: "Opened 11 Dec 2026. Section III.B.2 defines Γ1 = 1/T1 and Γ2 = 1/T2 = Γ1/2 + Γφ, explains T2* from Ramsey experiments and T2E from the Hahn echo, and notes T2 can never exceed 2T1; Section III.D.2 covers CPMG sequences; qubits run at dilution-refrigerator temperatures of about 10–20 mK.", href: "https://arxiv.org/abs/1904.06560" },
    { label: "J. Koch et al., “Charge-insensitive qubit design derived from the Cooper pair box,” Physical Review A 76 (2007)", note: "The transmon and its formulas.", href: "/research/koch-transmon-charge-insensitive-qubit-2007" },
    { label: "QuantumAtlas worked-example check", note: "All numbers recomputed in NumPy on 8 December 2026." },
  ],
};
