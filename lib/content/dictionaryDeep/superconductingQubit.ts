import type { DictionaryTerm } from "../dictionary";

// Physics numbers recomputed with NumPy on 8 Dec 2026 (CODATA constants from memory).
export const superconductingQubit: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "An electrical circuit that behaves like an atom",
      p: [
        "A superconducting qubit is a small circuit of capacitors, inductors and Josephson junctions patterned from a superconductor such as aluminium or niobium on a silicon or sapphire chip. Cooled to around 10 millikelvin, the circuit loses all electrical resistance and its electromagnetic oscillation becomes quantised: it has discrete energy levels, like an atom, and the lowest two serve as |0⟩ and |1⟩.",
        "An ordinary LC circuit would not work, because its levels are equally spaced: a pulse that drives 0 → 1 would also drive 1 → 2. The Josephson junction, two superconductors separated by a nanometre-thin insulating barrier, acts as a non-linear inductor. It makes the level spacings unequal (anharmonic), so the 0 → 1 transition can be addressed on its own.",
      ],
      formula: [
        "LC resonance:  f = 1 / (2π√(LC))",
        "Josephson energy:  E_J cos φ  (non-linear in the phase φ)",
        "qubit frequency:  typically a few GHz (microwave range)",
      ],
    },
    {
      h: "Main families",
      table: {
        head: ["Type", "Key idea", "Typical use"],
        rows: [
          ["Cooper pair box (charge qubit)", "Number of Cooper pairs on an island; very sensitive to stray charge", "First superconducting qubit (NEC, 1999); historical"],
          ["Transmon", "Charge qubit shunted by a large capacitor, so charge noise barely matters", "Most current superconducting processors"],
          ["Fluxonium", "Junction in series with a very large inductance; low frequency, large anharmonicity", "Research devices with long coherence"],
          ["Flux qubit / rf-SQUID", "Persistent currents circulating in opposite directions", "Quantum annealers"],
          ["Bosonic (cat, GKP) encodings", "Store the qubit in a microwave cavity, with a transmon as the controller", "Hardware-efficient error correction"],
        ],
        caption: "Overview from the research literature; see the linked research pages for specific milestones.",
      },
    },
    {
      h: "Strengths and weaknesses",
      list: [
        "Fast gates: single-qubit gates in tens of nanoseconds and two-qubit gates in tens to a few hundred nanoseconds are typical (cited from memory; varies by device).",
        "Fabrication uses lithography similar to chip making, so layouts are flexible and many qubits fit on a chip.",
        "Coherence times have improved from nanoseconds in 1999 to tens or hundreds of microseconds in common transmons, with millisecond-scale results reported in research devices (cited from memory).",
        "Each qubit is slightly different after fabrication, so every device needs individual calibration.",
        "Connectivity is usually nearest-neighbour on a grid or lattice, which costs SWAP gates for distant interactions.",
        "Everything sits in a dilution refrigerator; wiring, heat load and control electronics are major scaling problems.",
        "Microscopic defects in materials (two-level systems) and stray radiation cause fluctuating coherence and occasional correlated errors.",
      ],
    },
    {
      h: "How a gate is done",
      p: [
        "Single-qubit gates are microwave pulses at the qubit frequency, shaped (for example with DRAG pulses) to avoid exciting level 2. Z rotations are usually done in software by shifting the phase of later pulses. Two-qubit gates use a coupling between qubits, either fixed or tunable, and come in several forms: cross-resonance (drive one qubit at its neighbour's frequency), tunable-coupler CZ or iSWAP-type gates, and parametric gates. Readout couples each qubit to a resonator whose frequency shifts depending on the qubit state.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Resonant frequency of a small circuit",
      setup: "L = 10 nH and C = 100 fF. Find the LC resonance frequency.",
      steps: [
        "√(LC) = √(10⁻⁸ × 10⁻¹³) = √(10⁻²¹) ≈ 3.16 × 10⁻¹¹ s",
        "f = 1 / (2π × 3.16 × 10⁻¹¹) ≈ 5.03 GHz",
      ],
      result: "Ordinary-looking component values give a frequency in the microwave range, which is why the control electronics are microwave electronics.",
    },
    {
      title: "Why it needs millikelvin temperatures",
      setup: "Compare a 5 GHz qubit's energy hf with thermal energy kT at 4 K and at 10 mK.",
      steps: [
        "hf = 6.626 × 10⁻³⁴ × 5 × 10⁹ ≈ 3.3 × 10⁻²⁴ J",
        "At 4 K: kT ≈ 5.5 × 10⁻²³ J, about 17 times larger than hf, so the qubit would be thermally scrambled",
        "At 10 mK: kT ≈ 1.4 × 10⁻²⁵ J, about 24 times smaller than hf",
      ],
      result: "Only at millikelvin temperatures does |0⟩ stay reliably the ground state. Superconductivity alone (which aluminium reaches near 1.2 K) is not enough.",
    },
    {
      title: "Operations within a coherence time",
      setup: "A qubit has T₂ = 100 µs and two-qubit gates take 50 ns.",
      steps: [
        "100 µs / 50 ns = 2,000 gate durations",
      ],
      result: "A useful rough figure of merit, but gate error rates, not this ratio alone, decide how deep a circuit can be.",
    },
  ],
  practice: [
    { q: "Why can't a plain LC circuit be a qubit?", a: "Its levels are equally spaced, so pulses cannot address 0 → 1 without also driving higher transitions." },
    { q: "What element supplies the non-linearity?", a: "The Josephson junction." },
    { q: "Why are superconducting qubits kept near 10 mK and not just below the superconducting transition?", a: "Thermal energy must be much smaller than the qubit energy hf, which needs millikelvin temperatures for GHz qubits." },
    { q: "Name one weakness of superconducting qubits.", a: "Limited connectivity, device-to-device variation, cryogenic wiring, or material defects." },
    { q: "How are Z rotations usually done?", a: "Virtually, by changing the phase of later pulses in software." },
  ],
  tryIt: [
    { label: "Transmon Lab: energy levels and anharmonicity", href: "/transmon-lab" },
    { label: "Pulse Calibration Lab: Rabi and DRAG pulses", href: "/pulse-calibration-lab" },
    { label: "Coherence and gate error calculator", href: "/calculators/coherence-gate-error-calculator" },
    { label: "Hardware: device pages", href: "/hardware" },
    { label: "Dictionary: transmon", href: "/dictionary/transmon" },
  ],
  sources: [
    { label: "Y. Nakamura, Yu. A. Pashkin and J. S. Tsai, coherent control in a Cooper pair box (1999)", note: "First superconducting qubit.", href: "/research/nakamura-cooper-pair-box-1999" },
    { label: "J. Koch et al., “Charge-insensitive qubit design derived from the Cooper pair box” (2007)", note: "The transmon.", href: "/research/koch-transmon-charge-insensitive-qubit-2007" },
    { label: "M. Kjaergaard et al., “Superconducting qubits: current state of play,” Annual Review of Condensed Matter Physics 11 (2020)", note: "Typical gate times and coherence. Cited from memory." },
    { label: "P. Krantz et al., “A quantum engineer's guide to superconducting qubits” (2019)", note: "Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "Frequencies and energy ratios recomputed in NumPy on 8 December 2026." },
  ],
};
