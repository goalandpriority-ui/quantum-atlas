import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026. Rubidium nS quantum defect (≈3.13) and ionization energy from Mack et al. (2011); Ry and a₀ from the NIST CODATA 2022 wallet card.
export const rydbergState: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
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
          ["Radiative lifetime", "n³", "Longer than about 50 µs at room temperature for n above 50, blackbody effects included"],
          ["Polarisability", "n⁷", "Very sensitive to stray electric fields"],
          ["Van der Waals coefficient C₆", "n¹¹", "Interactions reach micrometres (crossover near 9.5 µm for the 100s state)"],
        ],
        caption: "Lifetime, dipole and van der Waals scalings from Saffman, Walker and Mølmer (2010); radius, binding energy and spacing follow from E = −Ry/n*².",
      },
    },
    {
      h: "Using Rydberg states in practice",
      list: [
        "Excitation: usually two lasers via an intermediate level (for rubidium, 780 nm to the 5p₃/₂ level, then light near 480 nm).",
        "Gate error from decay: the atom must spend as little time as possible in the Rydberg state, so gates are fast compared with the lifetime.",
        "Field control: electrodes cancel stray electric fields, because the large polarisability shifts the levels.",
        "Choice of n: higher n gives stronger interactions but more field sensitivity and, with blackbody radiation, not always longer effective lifetimes. Experiments pick a compromise; the Saffman review works through examples at n = 50 and n = 100.",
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
    { label: "M. Mack, F. Karlewski, H. Hattermann, S. Höckh, F. Jessen, D. Cano and J. Fortágh, “Measurement of absolute transition frequencies of ⁸⁷Rb to nS and nD Rydberg states by means of electromagnetically induced transparency”, arXiv:1103.6221 (Physical Review A 83, 052515, 2011)", note: "Opened 12 Dec 2026. Table I gives the ⁸⁷Rb nS₁/₂ quantum defect δ₀ = 3.131 180 7(8) with δ₂ = 0.178 7(2); Table II gives the ionization energy as 1 010.029 164 6 THz (33 690.946 44 cm⁻¹), about 4.18 eV.", href: "https://arxiv.org/abs/1103.6221" },
    { label: "M. Saffman, T. G. Walker and K. Mølmer, “Quantum information with Rydberg atoms”, arXiv:0909.4777 (Reviews of Modern Physics 82, 2313, 2010)", note: "Opened 12 Dec 2026. Radiative lifetimes scale as n³ and van der Waals interactions as about n¹¹; dipole matrix elements are of order 0.5–1.5 n²a₀; for n above 50, lifetimes exceed about 50 µs at room temperature with blackbody effects included; the crossover length for the 100s state is about 9.5 µm; worked examples at n = 50 and n = 100.", href: "https://arxiv.org/abs/0909.4777" },
    { label: "NIST, CODATA internationally recommended 2022 values of the fundamental physical constants (wallet card)", note: "Opened 12 Dec 2026. Rydberg frequency cR∞ = 3.289 841 960 2500(36) × 10¹⁵ Hz, Planck constant h = 6.626 070 15 × 10⁻³⁴ J Hz⁻¹ and Bohr radius a₀ = 5.291 772 105 44(82) × 10⁻¹¹ m; QuantumAtlas derived Ry = h·cR∞ ≈ 13.606 eV from these.", href: "https://pml.nist.gov/cuu/pdf/wallet_2022.pdf" },
    { label: "D. Jaksch et al., “Fast quantum gates for neutral atoms” (2000)", note: "", href: "/research/jaksch-fast-gates-neutral-atoms-2000" },
    { label: "S. J. Evered et al., “High-fidelity parallel entangling gates on a neutral-atom quantum computer” (2023)", note: "", href: "/research/evered-parallel-entangling-gates-atoms-2023" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
