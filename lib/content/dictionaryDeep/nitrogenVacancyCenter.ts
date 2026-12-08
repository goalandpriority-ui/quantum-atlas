import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026 (NV constants from memory).
export const nitrogenVacancyCenter: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "A defect that behaves like a trapped atom",
      p: [
        "A nitrogen-vacancy (NV) centre is a point defect in diamond: one carbon atom is replaced by nitrogen, and the neighbouring site is empty. In its negatively charged form the defect holds two electrons whose combined spin (spin 1) has three sublevels, m_s = 0 and ±1. Diamond's rigid, nearly spin-free lattice protects that spin so well that it stays coherent for milliseconds even at room temperature, which is rare among solid-state qubits.",
        "Green laser light does two useful things. It pumps the spin into m_s = 0 (initialisation), and the amount of red fluorescence that comes back depends on the spin state, because the ±1 states have a dark decay path. That gives optical readout of a single spin.",
      ],
      formula: [
        "zero-field splitting:  D ≈ 2.87 GHz between m_s = 0 and ±1",
        "Zeeman shift:  ≈ 28 MHz per mT (γ ≈ 28 GHz/T)",
        "transitions in a field B along the NV axis:  f± ≈ D ± γB",
      ],
    },
    {
      h: "Main uses",
      list: [
        "Sensing: magnetic fields shift the m_s = ±1 levels, so measuring the resonance frequencies measures the field. Because the NV is atom-sized, it can image fields at nanometre scale, for example from magnetic materials, currents in chips or, in research, single molecules near a diamond surface.",
        "Quantum networks: NV centres can emit photons entangled with their spin. In 2015 the Delft group used NV centres 1.3 km apart for one of the first loophole-free Bell tests, and later built small multi-node networks (cited from memory).",
        "Small quantum registers: nearby carbon-13 nuclear spins can be controlled through the electron spin and serve as long-lived memory qubits.",
        "Temperature, strain and electric-field sensing, through the dependence of D on these quantities.",
      ],
    },
    {
      h: "Limits as a computing platform",
      list: [
        "Defects form at random positions, so building many coupled NV qubits in a designed layout is hard.",
        "Photon collection from diamond is inefficient because of its high refractive index, which slows remote entanglement.",
        "Spin–photon interfaces work best at cryogenic temperatures, even though the spin itself is coherent at room temperature.",
        "Related colour centres such as silicon-vacancy and tin-vacancy centres in diamond, and defects in silicon carbide, are studied for better optical properties.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Reading a magnetic field from the spectrum",
      setup: "An NV centre in a 1 mT field aligned with its axis. Where are the two resonances?",
      steps: [
        "Shift: 28 MHz/mT × 1 mT = 28 MHz",
        "f₊ ≈ 2.870 + 0.028 = 2.898 GHz",
        "f₋ ≈ 2.870 − 0.028 = 2.842 GHz",
      ],
      result: "The splitting between the two dips, 56 MHz, gives the field directly: B ≈ splitting / (2 × 28 MHz/mT).",
    },
    {
      title: "Field from a measured splitting",
      setup: "The two resonances are 2.820 GHz and 2.920 GHz.",
      steps: [
        "Splitting = 100 MHz",
        "B ≈ 100 / (2 × 28) ≈ 1.79 mT along the NV axis",
      ],
      result: "Simple arithmetic; real measurements fit the full spin Hamiltonian, especially when the field is not aligned with the axis.",
    },
    {
      title: "Why a tiny sensor helps",
      setup: "A magnetic dipole field falls as 1/r³. Compare a sensor 10 nm away with one 1 µm away.",
      steps: [
        "Distance ratio: 100",
        "Field ratio: 100³ = 10⁶",
      ],
      result: "Getting a million times more signal by being close is why atom-sized sensors can see what bulk sensors cannot.",
    },
  ],
  practice: [
    { q: "What is missing in an NV centre's structure?", a: "A carbon atom: one site is a vacancy, next to a substituted nitrogen atom." },
    { q: "How is the NV spin initialised?", a: "By green laser light, which pumps it into m_s = 0." },
    { q: "Why does fluorescence reveal the spin state?", a: "The m_s = ±1 states have a non-radiative decay path, so they fluoresce less." },
    { q: "What is the zero-field splitting?", a: "About 2.87 GHz." },
    { q: "Name one reason NV centres are hard to scale for computing.", a: "Random defect positions, or inefficient photon collection." },
  ],
  tryIt: [
    { label: "Quantum sensing precision calculator", href: "/calculators/quantum-sensing-precision-calculator" },
    { label: "Quantum Metrology Lab", href: "/quantum-metrology-lab" },
    { label: "Dictionary: quantum sensing", href: "/dictionary/quantum-sensing" },
    { label: "Dictionary: Bell inequality (the 2015 Delft test)", href: "/dictionary/bell-inequality" },
  ],
  sources: [
    { label: "M. W. Doherty et al., “The nitrogen-vacancy colour centre in diamond,” Physics Reports 528 (2013)", note: "D ≈ 2.87 GHz, optical cycle. Cited from memory." },
    { label: "B. Hensen et al., “Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres,” Nature 526 (2015)", note: "Cited from memory." },
    { label: "C. L. Degen, F. Reinhard and P. Cappellaro, “Quantum sensing,” Reviews of Modern Physics 89 (2017)", note: "Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "Arithmetic recomputed in Python on 8 December 2026." },
  ],
};
