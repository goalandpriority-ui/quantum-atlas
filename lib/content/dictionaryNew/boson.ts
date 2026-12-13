import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const boson: DictionaryTerm = {
  slug: "boson",
  term: "Boson",
  shortDefinition: "A particle with integer spin, such as a photon, phonon or helium-4 atom, whose joint state is unchanged when two identical copies are swapped; any number of bosons can share one state, which leads to bunching, lasers and Bose–Einstein condensates.",
  category: "Core Principles",
  definition: "Bosons are particles that like company. Swapping two identical bosons leaves their joint state unchanged, and as a result any number of them can sit in the same quantum state, and they tend to bunch together. Photons are bosons, which is why a laser can put enormous numbers of photons into one mode. Atoms with an even number of constituent fermions are bosons too, and at very low temperatures they can collapse into a single shared state, a Bose–Einstein condensate. In quantum technology, bosonic modes such as microwave resonators and light pulses carry information, and the difficulty of predicting where many interfering photons end up is the basis of boson sampling.",
  technicalDefinition: "Bosons have integer spin s = 0, 1, 2, …. Many-boson states are symmetric under exchange. Creation and annihilation operators satisfy [a_p, a_q†] = δ_pq, [a_p, a_q] = 0, and a mode can hold any occupation n = 0, 1, 2, … with a†|n⟩ = √(n + 1)|n + 1⟩. Thermal occupation follows the Bose–Einstein distribution n̄ = 1/(e^((E − μ)/kT) − 1); for photons μ = 0. The amplitude for n bosons passing through a linear network U from inputs to outputs is the permanent of an n × n submatrix of U (divided by normalisation factors for repeated modes). Computing permanents is #P-hard in general, which underlies the complexity argument for boson sampling. The number of ways to place n bosons in m modes is C(m + n − 1, n).",
  analogy: "Bosons are like people at a concert who drift towards where others are already standing. The more people at one spot, the more likely the next one joins them. A laser is this tendency taken to the extreme: once some photons are in a mode, new photons are steered into the same mode.",
  useCases: [
    "Photonic qubits and linear optical quantum computing",
    "Bosonic codes in microwave cavities (cat and GKP qubits)",
    "Boson sampling experiments",
    "Lasers, masers and Bose–Einstein condensates for sensing and simulation",
  ],
  relatedTerms: [
    { slug: "fermion", term: "Fermion" },
    { slug: "photonic-qubit", term: "Photonic Qubit" },
    { slug: "cat-qubit", term: "Cat Qubit" },
    { slug: "gkp-qubit", term: "GKP Qubit" },
    { slug: "spin", term: "Spin" },
    { slug: "quantum-interference", term: "Quantum Interference" },
  ],
  misconceptions: [
    "Bosons are not attracted to each other by a force. Bunching comes from the symmetric wave function, i.e. from interference, not from an interaction.",
    "A single photon is not “half a boson” because it has two polarisations. Photons have spin 1; the missing third polarisation is a consequence of being massless.",
    "Bose–Einstein condensation is not just “very cold gas”. It is a phase transition in which a macroscopic fraction of atoms occupies one single-particle state.",
  ],
  comparison: [
    "Boson versus fermion: bosons have symmetric states and unlimited occupation; fermions have antisymmetric states and at most one per state. Two identical bosons on a beam splitter always leave together; two identical fermions always leave separately.",
    "Bosonic mode versus qubit: a bosonic mode has infinitely many levels; a qubit has two. Bosonic codes use the extra levels to encode one protected qubit in one physical mode.",
    "Permanent versus determinant: amplitudes for bosons are permanents; for fermions, determinants. Determinants are easy to compute, permanents are not, which is why non-interacting fermions are easy to simulate and boson sampling is believed hard.",
    "Thermal versus coherent light: both are bosonic. Thermal light has Bose–Einstein photon-number fluctuations; laser light has Poisson statistics.",
    "Elementary versus composite bosons: photons and gluons are elementary; atoms such as ⁸⁷Rb are composite bosons and behave as bosons only as long as their internal structure is not probed.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Spin", value: "Integer" },
    { label: "Commutation", value: "[a_p, a_q†] = δ_pq" },
    { label: "Thermal occupation", value: "n̄ = 1/(e^(E/kT) − 1) for photons" },
    { label: "n bosons in m modes", value: "C(m + n − 1, n) configurations" },
  ],
  article: [
    {
      h: "Bunching and the Hong–Ou–Mandel dip",
      p: [
        "Send two identical photons into the two inputs of a 50:50 beam splitter at the same moment. Classically each photon independently chooses an output, so half the time they leave by different ports. Quantum mechanically there are two ways for them to leave separately: both transmitted, or both reflected. For bosons these two amplitudes have opposite signs and cancel, so the photons always leave together. This Hong–Ou–Mandel effect (1987) is the simplest demonstration of bosonic bunching and is used every day to test whether two photons from different sources are truly identical: the depth of the dip in coincidence counts measures their indistinguishability.",
        "With many photons in many modes, the amplitude for each output pattern is a permanent of a submatrix of the network's unitary. A device that samples from these patterns, a boson sampler, is believed to be hard to simulate classically for large enough numbers of photons and modes, which is why it was used in early quantum-advantage claims.",
      ],
      formula: [
        "[a, a†] = 1,   a†|n⟩ = √(n + 1)|n + 1⟩",
        "n̄ = 1/(e^(hν/kT) − 1)",
        "Perm [[a, b], [c, d]] = ad + bc   (Det = ad − bc)",
        "configurations of n bosons in m modes:  C(m + n − 1, n)",
      ],
    },
    {
      h: "Bosonic modes as quantum memories",
      p: [
        "A superconducting microwave cavity is a single bosonic mode with a long lifetime. Because it has many levels, it can hold a qubit encoded in a clever superposition of photon numbers. Cat codes use superpositions of coherent states; GKP codes use grid-like states in phase space; binomial codes use specific photon-number superpositions. The dominant error in such cavities is photon loss, a single, well-understood error type, and the codes are designed so that one lost photon can be detected and corrected without destroying the encoded qubit.",
      ],
    },
    {
      h: "Common bosons",
      table: {
        head: ["Particle or excitation", "Spin", "Where it appears"],
        rows: [
          ["Photon", "1", "Photonic qubits, readout, communication"],
          ["Phonon", "0 (quasiparticle)", "Ion-trap gates, mechanical resonators"],
          ["Microwave cavity photon", "1", "Bosonic codes, transmon readout"],
          ["⁴He atom", "0", "Superfluid helium"],
          ["⁸⁷Rb atom", "Integer total", "Bose–Einstein condensates, atom interferometers"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Hong–Ou–Mandel from a permanent",
      setup: "A 50:50 beam splitter has U = (1/√2)[[1, 1], [1, −1]]. One photon enters each input. Find the amplitude for one photon in each output.",
      steps: [
        "The amplitude is the permanent of U: U₀₀U₁₁ + U₀₁U₁₀",
        "= (1/2)(1 × (−1) + 1 × 1) = 0",
        "Distinguishable particles: probability for separate outputs = |U₀₀U₁₁|² + |U₀₁U₁₀|² = ¼ + ¼ = ½",
        "For fermions the amplitude would be the determinant: (1/2)(−1 − 1) = −1, so they always leave separately",
      ],
      result: "Identical bosons never give a coincidence; identical fermions always do; distinguishable particles do half the time. The difference is a single sign in a 2 × 2 formula.",
    },
    {
      title: "Thermal photons in a qubit readout resonator",
      setup: "A 5 GHz resonator sits at an effective temperature of 20 mK. Find the mean thermal photon number. Compare with a mode where hν = kT.",
      steps: [
        "hν/kT = (6.626 × 10⁻³⁴ × 5 × 10⁹)/(1.381 × 10⁻²³ × 0.02) = 12.0",
        "n̄ = 1/(e^12.0 − 1) = 6.2 × 10⁻⁶",
        "If hν = kT: n̄ = 1/(e − 1) = 0.58",
      ],
      result: "At 20 mK a 5 GHz mode is almost perfectly empty, which is why superconducting circuits are run in dilution refrigerators. Real devices often show higher effective temperatures, and even 0.1% residual photons can dephase a qubit through the dispersive shift.",
    },
    {
      title: "How many outcomes does a small boson sampler have?",
      setup: "Three identical photons enter a 6-mode interferometer. Count the possible output patterns.",
      steps: [
        "Bosons can share modes, so count multisets: C(6 + 3 − 1, 3) = C(8, 3) = 56",
        "For distinguishable particles: 6³ = 216 ordered outcomes",
        "With 50 photons in 2,500 modes the count exceeds 10¹⁰⁰ (order of magnitude)",
      ],
      result: "The number of output patterns grows combinatorially. Each probability needs a permanent, and there are far too many patterns to list, which is the intuition behind the hardness of boson sampling.",
    },
  ],
  practice: [
    { q: "Two distinguishable photons enter a 50:50 beam splitter, one in each input. What is the chance they leave by the same output?", a: "½. For identical photons it is 1." },
    { q: "Why can a laser put so many photons in one mode?", a: "Photons are bosons: stimulated emission adds photons to an already occupied mode with probability proportional to n + 1." },
    { q: "Permanent of [[1, 2], [3, 4]]?", a: "1×4 + 2×3 = 10." },
    { q: "Is a ⁴He atom a boson?", a: "Yes: 2 protons, 2 neutrons, 2 electrons, an even number of fermions." },
    { q: "How many ways can 2 bosons occupy 3 modes?", a: "C(4, 2) = 6." },
    { q: "Mean thermal photon number when hν = 2kT?", a: "1/(e² − 1) = 0.157." },
    { q: "What does a full-depth HOM dip show?", a: "That the two photons are indistinguishable." },
  ],
  tryIt: [
    { label: "Boson Sampling Lab", href: "/boson-sampling-lab" },
    { label: "Photonic Lab", href: "/photonic-lab" },
    { label: "Dictionary: photonic qubit", href: "/dictionary/photonic-qubit" },
    { label: "Dictionary: cat qubit", href: "/dictionary/cat-qubit" },
    { label: "Dictionary: GKP qubit", href: "/dictionary/gkp-qubit" },
  ],
  sources: [
    { label: "F. Bouchard, A. Sit, Y. Zhang et al., “Two-photon interference: the Hong–Ou–Mandel effect”, arXiv:2006.09335 (Reports on Progress in Physics, DOI 10.1088/1361-6633/abcd7a)", note: "Opened 13 Dec 2026. Credits Hong, Ou and Mandel with the two-photon interference at a beam splitter; for identical photons the terms with photons leaving by opposite ports cancel, so the coincidence rate dips to zero when they arrive together (Sec. I.B, Fig. 2); generalisations of this interference underlie boson sampling (Sec. VII.B).", href: "https://arxiv.org/abs/2006.09335" },
    { label: "S. Aaronson and A. Arkhipov, “The computational complexity of linear optics”, arXiv:1011.3245 (2010)", note: "Opened 13 Dec 2026. Identical photons sent through a linear-optical network and counted at the outputs; efficient classical sampling from that distribution would collapse the polynomial hierarchy, and the matrix permanent is central to the argument.", href: "https://arxiv.org/abs/1011.3245" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
