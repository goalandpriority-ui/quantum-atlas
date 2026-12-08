import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026 (constants from memory).
export const spinQubit: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "A qubit in the spin of one electron",
      p: [
        "A spin qubit stores information in the spin of a single electron (or hole, or nucleus) confined in a semiconductor. In a magnetic field the two spin orientations have different energies, and those two levels are |0⟩ and |1⟩. Loss and DiVincenzo proposed in 1998 to trap single electrons in gate-defined quantum dots, tiny regions of a semiconductor where electric fields from metal gates confine one electron at a time, and to entangle neighbours by switching on the exchange interaction between them.",
        "The appeal is that the devices look like transistors. Silicon spin qubits can be made with processes close to those of the semiconductor industry, and each qubit occupies around 100 nm, which in principle allows millions of qubits on one chip.",
      ],
      formula: [
        "Zeeman splitting:  f = g μ_B B / h  (about 28 GHz per tesla for g = 2)",
        "exchange gate:  H = J(t) S₁·S₂  gives √SWAP when on for the right time",
      ],
    },
    {
      h: "Variants",
      table: {
        head: ["Type", "Where the qubit lives", "Notes"],
        rows: [
          ["Single-electron spin in a quantum dot", "Electron in Si/SiGe or Si-MOS", "Loss–DiVincenzo design; driven by microwaves or by electric fields with a micromagnet"],
          ["Hole spin", "Hole in germanium or silicon", "Strong spin–orbit coupling allows fast all-electric control"],
          ["Singlet–triplet qubit", "Two electrons in a double dot", "Controlled by voltage pulses alone"],
          ["Donor spin", "Electron or nucleus of a phosphorus atom in silicon", "Kane's 1998 proposal; very long nuclear-spin coherence"],
        ],
      },
    },
    {
      h: "Strengths and weaknesses",
      list: [
        "Tiny footprint and compatibility with semiconductor manufacturing.",
        "Isotopically purified silicon-28 removes most nuclear spins that would otherwise cause decoherence, extending coherence substantially (cited from memory).",
        "Some devices operate around 1 kelvin, where cooling power is much larger than at 10 mK, easing the integration of control electronics (reported by research groups; cited from memory).",
        "Small qubit counts so far compared with superconducting and atomic platforms.",
        "Device variability: each dot's tuning depends on atomic-scale disorder, so automated tuning is an active research area.",
        "Charge noise from the surrounding material couples to the qubit through spin–orbit effects and micromagnets.",
      ],
    },
    {
      h: "Readout",
      p: [
        "Reading a single electron spin directly is hard, so it is converted into a charge signal. In spin-to-charge conversion, the electron is allowed to tunnel out of the dot only if it is in the higher-energy spin state, or (in Pauli spin blockade) two electrons can only move into the same dot if they form a singlet. A nearby charge sensor then detects whether the charge moved.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Qubit frequency in a magnetic field",
      setup: "An electron with g = 2 in B = 0.5 T.",
      steps: [
        "f = g μ_B B / h = 2 × 9.274 × 10⁻²⁴ × 0.5 / 6.626 × 10⁻³⁴",
        "f ≈ 14.0 GHz",
      ],
      result: "Spin qubit frequencies are set by the applied field and the g-factor, typically in the 10–40 GHz range for fields under about 1.5 T.",
    },
    {
      title: "Qubits per area, in principle",
      setup: "Suppose each qubit and its gates need a 100 nm × 100 nm cell.",
      steps: [
        "Cell area: 10⁻² µm²",
        "1 mm² = 10⁶ µm², so 10⁸ cells per mm²",
      ],
      result: "Density is not the limit; wiring, control electronics and uniformity are. Shared control lines and cryogenic electronics are active research topics.",
    },
    {
      title: "Exchange as a gate",
      setup: "With exchange strength J, the swap of two spins completes after a time h/(2J) and √SWAP after half of that. Take J/h = 10 MHz.",
      steps: [
        "Full SWAP: 1/(2 × 10 MHz) = 50 ns",
        "√SWAP: 25 ns",
      ],
      result: "Exchange gates can be fast; their accuracy depends on how precisely J(t) is pulsed and how quiet the charge environment is.",
    },
  ],
  practice: [
    { q: "What separates the energies of |0⟩ and |1⟩ in an electron spin qubit?", a: "The Zeeman splitting in an applied magnetic field." },
    { q: "What interaction entangles neighbouring spin qubits?", a: "The exchange interaction, switched by gate voltages." },
    { q: "Why use silicon-28?", a: "It has no nuclear spin, removing a major source of magnetic noise." },
    { q: "How is a single spin read out?", a: "By converting it to a charge signal (spin-to-charge conversion or Pauli spin blockade) and detecting the charge." },
    { q: "At B = 1 T and g = 2, what is the qubit frequency?", a: "About 28 GHz." },
  ],
  tryIt: [
    { label: "Spin Qubit Lab", href: "/spin-qubit-lab" },
    { label: "Dictionary: SWAP gate (√SWAP from exchange)", href: "/dictionary/swap-gate" },
    { label: "Dictionary: cryo-CMOS", href: "/dictionary/cryo-cmos" },
    { label: "Hardware: device pages", href: "/hardware" },
  ],
  sources: [
    { label: "D. Loss and D. P. DiVincenzo, “Quantum computation with quantum dots” (1998)", note: "The proposal.", href: "/research/loss-divincenzo-spin-qubits-quantum-dots-1998" },
    { label: "B. E. Kane, “A silicon-based nuclear spin quantum computer,” Nature 393 (1998)", note: "Donor qubits. Cited from memory." },
    { label: "G. Burkard, T. D. Ladd, A. Pan, J. M. Nichol and J. R. Petta, “Semiconductor spin qubits,” Reviews of Modern Physics 95 (2023)", note: "Review. Cited from memory." },
    { label: "X. Xue et al., spin qubits above the surface-code threshold (2022)", note: "Two-qubit fidelity milestone.", href: "/research/xue-spin-qubits-surface-code-threshold-2022" },
    { label: "QuantumAtlas worked-example check", note: "Frequencies and timings recomputed in NumPy on 8 December 2026." },
  ],
};
