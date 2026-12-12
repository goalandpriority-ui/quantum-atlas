import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026, using h and μB from the NIST CODATA 2022 wallet card.
export const spinQubit: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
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
        "Natural silicon is about 5% spin-carrying ²⁹Si, which isotopic enrichment removes. In such enriched silicon, Veldhorst and colleagues measured T2* = 120 µs and T2 = 28 ms for a quantum-dot qubit (2014).",
        "Yang and colleagues operated a two-qubit silicon unit cell at about 1.5 K, where pumped helium-4 cooling offers orders of magnitude more cooling power than a dilution refrigerator (2020). That headroom could ease placing control electronics nearby.",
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
    { label: "D. Loss and D. P. DiVincenzo, “Quantum computation with quantum dots”, arXiv:cond-mat/9701055 (Physical Review A 57, 120, 1998)", note: "Opened 11 Dec 2026. Proposes electron spins in coupled single-electron quantum dots as qubits, with gates made by tuning the tunnel barrier between dots.", href: "https://arxiv.org/abs/cond-mat/9701055" },
    { label: "B. E. Kane, “A silicon-based nuclear spin quantum computer”, Nature 393, 133–137 (1998), RePEc record with abstract", note: "Opened 12 Dec 2026. Encodes information on the nuclear spins of donor atoms in doped silicon, with logic done by externally applied electric fields and readout by spin-polarised currents.", href: "https://ideas.repec.org/a/nat/nature/v393y1998i6681d10.1038_30156.html" },
    { label: "G. Burkard, T. D. Ladd, J. M. Nichol, A. Pan and J. R. Petta, “Semiconductor spin qubits”, arXiv:2112.08863 (Reviews of Modern Physics 95, 025003, 2023)", note: "Opened 12 Dec 2026. Sec. II.B: Kane proposed phosphorus-31 nuclear spins in silicon as qubits; the 5% of spin-½ ²⁹Si can be removed by isotopic enrichment. Sec. II.C: singlet–triplet qubits have full electrical control with baseband voltage pulses. Sec. III.D: hole spin qubits exploit valence-band anisotropy and strong spin–orbit coupling.", href: "https://arxiv.org/abs/2112.08863" },
    { label: "M. Veldhorst, J. C. C. Hwang, C. H. Yang et al., “An addressable quantum dot qubit with fault-tolerant control fidelity”, arXiv:1407.1950 (Nature Nanotechnology, 2014)", note: "Opened 12 Dec 2026. Quantum-dot qubit in isotopically engineered silicon: T2* = 120 µs, T2 = 28 ms, control fidelity 99.6% by randomized benchmarking.", href: "https://arxiv.org/abs/1407.1950" },
    { label: "C. H. Yang, R. C. C. Leon, J. C. C. Hwang et al., “Silicon quantum processor unit cell operation above one Kelvin”, arXiv:1902.09126 (Nature, 2020)", note: "Opened 12 Dec 2026. A two-qubit silicon unit cell operated at about 1.5 K, where pumped helium-4 cooling gives orders of magnitude more cooling power than dilution refrigerators.", href: "https://arxiv.org/abs/1902.09126" },
    { label: "NIST, CODATA internationally recommended 2022 values of the fundamental physical constants (wallet card)", note: "Opened 11 Dec 2026. Planck constant h = 6.626 070 15 × 10⁻³⁴ J Hz⁻¹ and Boltzmann constant k = 1.380 649 × 10⁻²³ J K⁻¹, both exact defining constants of the SI; Bohr magneton μB = 9.274 010 0657 × 10⁻²⁴ J T⁻¹.", href: "https://pml.nist.gov/cuu/pdf/wallet_2022.pdf" },
    { label: "D. Loss and D. P. DiVincenzo, “Quantum computation with quantum dots” (1998)", note: "The proposal.", href: "/research/loss-divincenzo-spin-qubits-quantum-dots-1998" },
    { label: "X. Xue et al., spin qubits above the surface-code threshold (2022)", note: "Two-qubit fidelity milestone.", href: "/research/xue-spin-qubits-surface-code-threshold-2022" },
    { label: "QuantumAtlas worked-example check", note: "Frequencies and timings recomputed in NumPy on 8 December 2026." },
  ],
};
