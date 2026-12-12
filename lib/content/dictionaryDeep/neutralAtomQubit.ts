import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const neutralAtomQubit: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "Atoms in tweezers of light",
      p: [
        "A neutral-atom qubit is an uncharged atom, commonly rubidium, caesium, strontium or ytterbium, held in a tightly focused laser beam called an optical tweezer. Arrays of hundreds of tweezers are made with spatial light modulators or acousto-optic deflectors. The qubit is stored in two long-lived internal levels, usually hyperfine or nuclear-spin states.",
        "Loading is random: each tweezer catches an atom only about half the time. The 2016 Harvard–MIT technique images the array and uses moving tweezers to rearrange atoms into a defect-free pattern. Moving atoms mid-computation has since become a computing tool in its own right: atoms can be shuttled to new partners, giving flexible connectivity.",
      ],
    },
    {
      h: "Entangling with Rydberg states",
      p: [
        "Neutral atoms barely interact in their ground states. To entangle them, a laser briefly excites atoms to a Rydberg state, a very high-lying level in which the outer electron orbits far from the core. Two Rydberg atoms interact strongly through the van der Waals force, which grows as 1/r⁶. Within the blockade radius R_b, the interaction shifts the doubly excited state so far that the laser cannot excite both atoms at once. That conditional behaviour gives a controlled-phase gate.",
      ],
      formula: [
        "van der Waals interaction:  V(r) = C₆ / r⁶",
        "blockade radius:  R_b = (C₆ / ħΩ)^(1/6)",
      ],
    },
    {
      h: "Strengths and weaknesses",
      list: [
        "Large, identical arrays: hundreds of atoms have been used in programmable simulators (256 in a 2021 Harvard–MIT experiment).",
        "Parallel gates: a single global laser pulse can apply the same gate to many pairs; the 2023 Evered et al. result reported about 99.5% CZ fidelity in parallel.",
        "Reconfigurable connectivity by moving atoms, which suits codes with long-range checks.",
        "Atom loss: atoms can escape the tweezers, which must be detected and replaced. Loss can be treated as an erasure error, which codes handle more easily.",
        "Slow cycle times, especially imaging and reloading, which take milliseconds.",
        "Rydberg states are short-lived and sensitive to stray electric fields, which limits gate fidelity.",
      ],
    },
    {
      h: "Analog and digital modes",
      p: [
        "Neutral-atom machines can run as analog simulators, with the Rydberg interaction shaping a whole-array Hamiltonian (useful for studying phases of matter and for optimisation problems mapped to independent sets on graphs), or as digital gate-based processors. The Bluvstein et al. 2023 logical processor used the digital mode with atom shuttling to run circuits on up to 48 encoded qubits.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Blockade radius",
      setup: "Rubidium in a high Rydberg state with C₆/h ≈ 860 GHz·µm⁶ (state-dependent; close to the 862.69 GHz·µm⁶ calculated for the ⁸⁷Rb 70S pair state) and Rabi frequency Ω/2π = 2 MHz.",
      steps: [
        "R_b = (C₆/hΩ)^(1/6) = (860 × 10⁹ / 2 × 10⁶)^(1/6) µm",
        "= (4.3 × 10⁵)^(1/6) ≈ 8.7 µm",
      ],
      result: "Atoms spaced a few micrometres apart are well inside the blockade; atoms 15 µm apart barely interact. Spacing sets who can be entangled.",
    },
    {
      title: "Why rearrangement is needed",
      setup: "Each of 100 tweezers is filled with probability 0.5. What is the chance all are filled by random loading alone?",
      steps: [
        "0.5¹⁰⁰ ≈ 7.9 × 10⁻³¹",
      ],
      result: "Essentially never. Imaging and rearranging is what makes defect-free arrays possible.",
    },
    {
      title: "Interaction falls fast with distance",
      setup: "How much weaker is the van der Waals interaction at twice the distance?",
      steps: [
        "V ∝ 1/r⁶, so doubling r gives 2⁶ = 64 times weaker",
      ],
      result: "Sharp distance dependence makes gates local and controllable, but means atoms must be brought close to interact.",
    },
    {
      title: "What erasure conversion buys",
      setup: "A distance-5 code. Compare how many failures it can fix when their locations are unknown versus known (for example, a lost atom detected by imaging).",
      steps: [
        "Unknown locations: ⌊(5 − 1)/2⌋ = 2",
        "Known locations (erasures): 5 − 1 = 4",
      ],
      result: "Turning errors into detected losses doubles what the same code can handle, which is why several neutral-atom proposals aim to convert dominant errors into erasures.",
    },
  ],
  practice: [
    { q: "How many erasures can a distance-7 code correct?", a: "6, compared with 3 errors at unknown locations." },
    { q: "What holds a neutral-atom qubit in place?", a: "An optical tweezer: a tightly focused laser beam." },
    { q: "What makes two atoms interact for a gate?", a: "Excitation to Rydberg states, which interact strongly through the van der Waals force." },
    { q: "What is the Rydberg blockade?", a: "Within a certain radius the interaction prevents both atoms from being excited at once." },
    { q: "Why is atom loss called an erasure error?", a: "The location of the failure is known, so codes can correct more of them." },
    { q: "If the blockade radius scales as Ω^(−1/6), what happens when Ω is increased 64 times?", a: "R_b halves." },
  ],
  tryIt: [
    { label: "Neutral Atom Lab", href: "/neutral-atom-lab" },
    { label: "Rydberg blockade radius calculator", href: "/calculators/rydberg-blockade-radius-calculator" },
    { label: "Dictionary: optical tweezers", href: "/dictionary/optical-tweezers" },
    { label: "Dictionary: Rydberg state", href: "/dictionary/rydberg-state" },
  ],
  sources: [
    { label: "W.-X. Li, J.-L. Wu, S.-L. Su and J. Qian, “High-tolerance antiblockade SWAP gates using optimal pulse drivings”, arXiv:2309.06013", note: "Opened 12 Dec 2026. Figure 1 caption: for the ⁸⁷Rb pair state |70S₁/₂; 70S₁/₂⟩, C₆/2π = 862.69 GHz·µm⁶, calculated with the ARC library.", href: "https://arxiv.org/abs/2309.06013" },
    { label: "D. Jaksch et al., “Fast quantum gates for neutral atoms” (2000)", note: "Rydberg blockade gates.", href: "/research/jaksch-fast-gates-neutral-atoms-2000" },
    { label: "M. Endres et al., “Atom-by-atom assembly of defect-free one-dimensional cold atom arrays” (2016)", note: "Rearrangement.", href: "/research/endres-atom-by-atom-assembly-2016" },
    { label: "S. Ebadi et al., 256-atom programmable simulator (2021)", note: "Array size.", href: "/research/ebadi-256-atom-quantum-simulator-2021" },
    { label: "S. J. Evered et al., “High-fidelity parallel entangling gates on a neutral-atom quantum computer” (2023)", note: "About 99.5% CZ fidelity.", href: "/research/evered-parallel-entangling-gates-atoms-2023" },
    { label: "D. Bluvstein et al. (2023)", note: "Logical processor.", href: "/research/bluvstein-logical-quantum-processor-2023" },
    { label: "QuantumAtlas worked-example check", note: "Blockade radius and probabilities recomputed in NumPy on 8 December 2026." },
  ],
};
