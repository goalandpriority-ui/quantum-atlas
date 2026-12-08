import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026. The rubidium quantum defect (≈3.13 for nS states) is cited from memory.
export const rydbergState: Partial<DictionaryTerm> = {
  lastUpdated: "December 8, 2026",
  article: [
    {
      h: "An atom with one electron far from home",
      p: [
        "A Rydberg state is an atomic state in which one electron is excited to a very high principal quantum number n, typically 50 to 100 in quantum computing experiments. The electron then orbits far from the ionic core, and the atom becomes huge: hundreds of nanometres across, a thousand times larger than in its ground state. Its properties change dramatically with n. It reacts strongly to electric fields, it interacts strongly with other Rydberg atoms over micrometre distances, and it lives for tens to hundreds of microseconds before decaying.",
        "Those strong, switchable interactions are why Rydberg states are used to entangle neutral atoms: in the ground state two atoms barely notice each other, but when both are excited to Rydberg states they interact strongly enough to block each other's excitation. The neutral atom qubit entry and lab describe how this blockade is used for gates; this entry is about the Rydberg state itself.",
      ],
    },
    {
      h: "Energy levels: almost hydrogen",
      p: [
        "For a highly excited alkali atom, the outer electron sees the nucleus screened by all the inner electrons, so it behaves much like the electron in hydrogen. The difference is captured by a quantum defect δ that depends on the orbital angular momentum: the electron in a low-l orbit dips into the core and is bound slightly more tightly. Replacing n by the effective quantum number n* = n − δ gives energies accurate enough for most purposes.",
      ],
      formula: [
        "E_n = − Ry / (n − δ_l)²,   Ry ≈ 13.606 eV",
        "spacing between neighbouring levels:  ΔE ≈ 2 Ry / n*³",
        "orbit size:  ⟨r⟩ ∼ n*² a₀,   a₀ ≈ 0.0529 nm",
      ],
    },
    {
      h: "How properties scale with n",
      table: {
        head: ["Property", "Scaling", "Consequence"],
        rows: [
          ["Orbit radius", "n²", "Atom hundreds of nm across"],
          ["Binding energy", "n⁻²", "Easy to ionise with small fields"],
          ["Level spacing", "n⁻³", "Neighbouring levels tens of GHz apart, reachable with microwaves"],
          ["Transition dipole between neighbours", "n²", "Strong coupling to microwaves and to each other"],
          ["Radiative lifetime", "n³", "Tens to hundreds of µs; shortened by blackbody radiation at room temperature"],
          ["Polarisability", "n⁷", "Very sensitive to stray electric fields"],
          ["Van der Waals coefficient C₆", "n¹¹", "Interactions over several µm"],
        ],
        caption: "Standard scaling laws for alkali Rydberg atoms (see Gallagher's textbook, cited from memory).",
      },
    },
    {
      h: "Using Rydberg states in practice",
      list: [
        "Excitation: usually two lasers via an intermediate level (for rubidium, about 780 nm then 480 nm), or a single ultraviolet laser; cited from memory.",
        "Gate error from decay: the atom must spend as little time as possible in the Rydberg state, so gates are fast compared with the lifetime.",
        "Field control: electrodes cancel stray electric fields, because the large polarisability shifts the levels.",
        "Choice of n: higher n gives stronger interactions but more field sensitivity and, with blackbody radiation, not always longer effective lifetimes. Experiments pick a compromise, often n of 50–80.",
        "Beyond computing: Rydberg atoms are used as sensitive electric-field and microwave sensors, and in quantum simulation of spin models.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Binding energy of rubidium 70S",
      setup: "n = 70, quantum defect δ ≈ 3.13, so n* ≈ 66.87.",
      steps: [
        "E = 13.606 eV / 66.87² ≈ 3.04 meV",
        "As a frequency: 3.04 meV / h ≈ 736 GHz",
      ],
      result: "The electron is bound by less than a thousandth of its ground-state binding energy (about 4.2 eV for rubidium). A modest electric field can pull it off.",
    },
    {
      title: "Size and level spacing",
      setup: "Same state, n* ≈ 66.87.",
      steps: [
        "Orbit size: n*² a₀ ≈ 4,470 × 0.0529 nm ≈ 237 nm",
        "Spacing to the next level: 2 Ry / n*³ ≈ 22 GHz (direct difference of the two energies gives 21.5 GHz)",
      ],
      result: "The atom is about as big as a small virus, and its neighbouring levels are separated by microwave frequencies.",
    },
    {
      title: "Going from n = 50 to n = 70",
      setup: "Use the scaling laws with the ratio 70/50 = 1.4.",
      steps: [
        "Lifetime (n³): 1.4³ ≈ 2.7 times longer",
        "C₆ (n¹¹): 1.4¹¹ ≈ 40 times stronger",
        "Blockade radius (C₆^(1/6) ∝ n^(11/6)): 1.4^(11/6) ≈ 1.85 times larger",
        "Polarisability (n⁷): 1.4⁷ ≈ 10.5 times more field-sensitive",
      ],
      result: "Higher n helps interactions and lifetime but makes the atom ten times more sensitive to stray fields, which is why n is a design choice.",
    },
    {
      title: "Decay error during a gate",
      setup: "An atom spends 250 ns in the Rydberg state during a gate. Effective lifetime 100 µs.",
      steps: [
        "Error ≈ t / τ = 250 ns / 100 µs = 0.0025",
      ],
      result: "About 0.25% error from decay alone, which sets a floor on Rydberg gate fidelity unless gates get faster or lifetimes longer.",
    },
  ],
  practice: [
    { q: "How does the radius of a Rydberg orbit scale with n?", a: "As n²." },
    { q: "What is the quantum defect?", a: "A correction to n that accounts for the outer electron penetrating the inner electron core; n* = n − δ." },
    { q: "Why are Rydberg atoms sensitive to electric fields?", a: "Their polarisability grows as n⁷." },
    { q: "How does C₆ scale with n?", a: "As n¹¹." },
    { q: "Why must atoms spend little time in the Rydberg state during a gate?", a: "The state decays, so time spent there adds error." },
  ],
  tryIt: [
    { label: "Neutral Atom Lab", href: "/neutral-atom-lab" },
    { label: "Rydberg blockade radius calculator", href: "/calculators/rydberg-blockade-radius-calculator" },
    { label: "Guide: Rydberg atoms and the blockade", href: "/neutral-atom-lab/rydberg-atoms-and-the-blockade" },
    { label: "Dictionary: neutral atom qubit", href: "/dictionary/neutral-atom-qubit" },
  ],
  sources: [
    { label: "T. F. Gallagher, Rydberg Atoms (Cambridge University Press, 1994)", note: "Scaling laws. Cited from memory." },
    { label: "D. Jaksch et al., “Fast quantum gates for neutral atoms” (2000)", note: "", href: "/research/jaksch-fast-gates-neutral-atoms-2000" },
    { label: "S. J. Evered et al., “High-fidelity parallel entangling gates on a neutral-atom quantum computer” (2023)", note: "", href: "/research/evered-parallel-entangling-gates-atoms-2023" },
    { label: "M. Saffman, T. G. Walker and K. Mølmer, “Quantum information with Rydberg atoms” (2010)", note: "Review. Cited from memory." },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
