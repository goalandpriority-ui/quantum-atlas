import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026 (constants from memory).
export const trappedIonQubit: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "Atoms held by electric fields",
      p: [
        "A trapped-ion qubit is a single charged atom, such as ytterbium-171, calcium-40 or barium-137, held in vacuum by oscillating electric fields (a Paul trap) or static electric and magnetic fields (a Penning trap). Two internal energy levels of the ion form the qubit. Because every ion of an isotope is identical, there is no fabrication spread: all qubits have the same frequency by nature.",
        "The ions repel each other, so in a linear trap they line up in a chain a few micrometres apart. Their shared motion in the trap (phonons) acts as a bus: laser or microwave fields that push on the ions depending on their internal state can entangle any pair in the chain. This is the source of the platform's all-to-all connectivity within a chain.",
      ],
    },
    {
      h: "Kinds of ion qubit",
      table: {
        head: ["Encoding", "Levels", "Typical splitting", "Notes"],
        rows: [
          ["Hyperfine", "Two hyperfine levels of the ground state", "About 1–13 GHz, set by the atom", "Very long coherence; driven by microwaves or Raman laser pairs"],
          ["Optical", "Ground state and a long-lived excited state", "Hundreds of THz", "Driven by one narrow laser; limited by excited-state lifetime (around a second for Ca-40)"],
          ["Zeeman", "Magnetic sublevels", "MHz, set by the field", "Simple but sensitive to magnetic noise"],
        ],
        caption: "Typical ranges cited from memory.",
      },
    },
    {
      h: "Gates, readout and scaling",
      p: [
        "Cirac and Zoller proposed the first ion gate in 1995. Most machines now use the Mølmer–Sørensen gate, which entangles ions through their shared motion without needing the motion cooled to its ground state. Readout uses state-dependent fluorescence: a laser makes one qubit state scatter many photons and the other stay dark, giving high readout fidelity.",
        "The main limits are speed and scaling. Two-qubit gates typically take tens to hundreds of microseconds, roughly a thousand times slower than superconducting gates, and long chains become crowded with vibrational modes. The quantum charge-coupled device (QCCD) design proposed by Kielpinski, Monroe and Wineland in 2002 shuttles ions between zones of a segmented trap; other routes link separate traps with photons.",
      ],
    },
    {
      h: "Strengths and weaknesses",
      list: [
        "Identical qubits and very long coherence times (seconds or longer for hyperfine qubits, cited from memory).",
        "Some of the highest reported gate and readout fidelities of any platform.",
        "All-to-all connectivity within a chain, so no SWAP routing is needed there.",
        "Slow gates and shuttling, which lengthen run times for deep circuits.",
        "Complex optics, ultra-high vacuum and stable lasers; many beams must be aimed precisely at individual ions.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How far apart are two ions?",
      setup: "Two Ca-40 ions in a trap with axial frequency 1 MHz. The spacing satisfies d³ = e²/(2πε₀ m ω²).",
      steps: [
        "m = 40 × 1.66 × 10⁻²⁷ kg, ω = 2π × 10⁶ s⁻¹",
        "d ≈ 5.6 µm",
      ],
      result: "Micrometre spacing is large enough to aim a focused laser at one ion, but small enough for strong coupling through shared motion.",
    },
    {
      title: "Gates within a coherence time",
      setup: "A hyperfine qubit with T₂ = 1 s and two-qubit gates of 100 µs.",
      steps: [
        "1 s / 100 µs = 10,000 gate durations",
        "Compare with a superconducting qubit with T₂ = 100 µs and 50 ns gates: 2,000",
      ],
      result: "Slower gates, but even longer coherence, so the ratio is favourable. Wall-clock run time, however, is much longer for ions.",
    },
    {
      title: "Run time of a deep circuit",
      setup: "A circuit has 10,000 two-qubit gate layers. Compare 100 µs ion gates with 50 ns superconducting gates (ignoring readout and shuttling).",
      steps: [
        "Ions: 10⁴ × 100 µs = 1 s per shot",
        "Superconducting: 10⁴ × 50 ns = 0.5 ms per shot",
        "For 1,000 shots: about 17 minutes versus 0.5 s",
      ],
      result: "Speed matters for algorithms needing many shots or long error-corrected runs.",
    },
  ],
  practice: [
    { q: "Why are all ions of an isotope identical qubits?", a: "Their energy levels are set by atomic physics, not by fabrication." },
    { q: "What carries the interaction between ions?", a: "Their shared vibrational motion in the trap." },
    { q: "What does the QCCD architecture do?", a: "Moves ions between zones of a segmented trap for storage, gates and readout." },
    { q: "How is an ion qubit read out?", a: "State-dependent fluorescence: one state scatters laser light, the other stays dark." },
    { q: "Name one weakness of trapped ions.", a: "Slow gates (or complex optics, or difficulty scaling long chains)." },
  ],
  tryIt: [
    { label: "Trapped Ion Lab", href: "/trapped-ion-lab" },
    { label: "Hardware: trapped-ion devices", href: "/hardware" },
    { label: "Dictionary: QCCD architecture", href: "/dictionary/qccd-architecture" },
    { label: "Dictionary: gate fidelity", href: "/dictionary/gate-fidelity" },
  ],
  sources: [
    { label: "J. I. Cirac and P. Zoller, “Quantum computations with cold trapped ions” (1995)", note: "First proposal.", href: "/research/cirac-zoller-trapped-ions-1995" },
    { label: "K. Mølmer and A. Sørensen, “Multiparticle entanglement of hot trapped ions” (1999)", note: "The standard ion gate.", href: "/research/molmer-sorensen-hot-ions-1999" },
    { label: "D. Kielpinski, C. Monroe and D. J. Wineland, “Architecture for a large-scale ion-trap quantum computer” (2002)", note: "QCCD.", href: "/research/kielpinski-ion-trap-architecture-2002" },
    { label: "C. D. Bruzewicz et al., “Trapped-ion quantum computing: progress and challenges,” Applied Physics Reviews 6 (2019)", note: "Typical parameters. Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "Ion spacing and timing recomputed in NumPy on 8 December 2026." },
  ],
};
