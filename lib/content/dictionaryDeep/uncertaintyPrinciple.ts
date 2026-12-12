import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy (CODATA constants) on 8 Dec 2026.
export const uncertaintyPrinciple: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "A limit on sharp values, not on instruments",
      p: [
        "The uncertainty principle says that some pairs of quantities cannot both have sharp values in the same quantum state. Position and momentum are the famous pair: the narrower the spread of positions, the wider the spread of momenta, and the product of the two spreads is at least ħ/2. Werner Heisenberg stated the idea in 1927; the precise inequality for any pair of observables was proved by Robertson in 1929.",
        "It is a property of states, not a statement about clumsy measuring devices. Even a perfect instrument measuring many identically prepared systems would find the spreads obey the bound. The QuantumAtlas lesson on the uncertainty principle covers the wave picture, atoms and energy–time relations; this entry focuses on the forms used in quantum information: qubit observables, entropic bounds and squeezing.",
      ],
      formula: [
        "position–momentum:  Δx Δp ≥ ħ/2",
        "Robertson (any A, B):  ΔA ΔB ≥ ½ |⟨[A, B]⟩|",
        "Pauli operators:  [X, Y] = 2iZ  ⇒  ΔX ΔY ≥ |⟨Z⟩|",
        "entropic (Maassen–Uffink, qubit Z and X):  H(Z) + H(X) ≥ 1 bit",
      ],
    },
    {
      h: "For qubits",
      p: [
        "For a qubit, the observables are X, Y and Z. They do not commute, so no state has sharp values for all three. A state on the Bloch sphere's north pole, |0⟩, has a definite Z value and completely random X and Y results. The Robertson bound for X and Y depends on ⟨Z⟩, so it is state-dependent; entropic uncertainty relations give bounds that hold for every state and are the form used in security proofs for quantum key distribution.",
      ],
    },
    {
      h: "Where it shows up in quantum technology",
      table: {
        head: ["Setting", "What the principle does"],
        rows: [
          ["Quantum key distribution", "An eavesdropper cannot learn both bases' values; entropic bounds quantify how much she can know"],
          ["Quantum sensing", "Squeezed states reduce noise in one quadrature at the cost of the other, below the vacuum level"],
          ["Gravitational-wave detectors", "Inject squeezed vacuum to beat shot noise; up to 3 dB better sensitivity above 50 Hz in LIGO's 2019 run"],
          ["Trapped ions and atoms", "Ground-state motion has a minimum spread, setting how well atoms are localised"],
          ["Measurement back-action", "Measuring one observable disturbs incompatible ones, a constraint on readout and feedback design"],
        ],
      },
    },
    {
      h: "Preparation versus disturbance",
      p: [
        "Two different statements are often mixed up. The preparation uncertainty relation (Robertson's) is about spreads in a single state. The measurement–disturbance trade-off is about how much measuring one quantity disturbs another. Heisenberg's original microscope argument was about disturbance; Ozawa (2003) showed that the naive form ε(x)η(p) ≥ ħ/2 can be violated and gave a corrected inequality, later tested with neutron spins by Erhart and colleagues (2012), whose data violated the naive form and obeyed Ozawa's. Both kinds of statement are true in their proper forms; they are not the same statement.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Robertson bound for |0⟩",
      setup: "Qubit in |0⟩. Compute ΔX, ΔY and ⟨Z⟩.",
      steps: [
        "⟨X⟩ = ⟨Y⟩ = 0 and X² = Y² = I, so ΔX = ΔY = 1",
        "⟨Z⟩ = 1",
        "ΔX ΔY = 1 ≥ |⟨Z⟩| = 1, with equality",
      ],
      result: "|0⟩ is a minimum-uncertainty state for this pair. For |+⟩, ⟨Z⟩ = 0, so the bound is trivial even though ΔY = 1 and ΔX = 0.",
    },
    {
      title: "Entropic bound for a tilted state",
      setup: "|ψ⟩ = cos(π/8)|0⟩ + sin(π/8)|1⟩, halfway between |0⟩ and |+⟩ on the Bloch sphere.",
      steps: [
        "P(Z = 0) = cos²(π/8) ≈ 0.854, so H(Z) ≈ 0.601 bits",
        "P(X = +) = (1 + sin(π/4))/2 ≈ 0.854, so H(X) ≈ 0.601 bits",
        "Sum ≈ 1.20 ≥ 1",
      ],
      result: "No state can make both outcomes predictable. The bound is reached at |0⟩ (0 + 1) and |+⟩ (1 + 0), not at the halfway state.",
    },
    {
      title: "Squeezed light",
      setup: "In units where the vacuum has Δx² = Δp² = ½ (ħ = 1), squeeze x by 10 dB.",
      steps: [
        "Δx² = ½ × 10⁻¹ = 0.05",
        "For a minimum-uncertainty state, Δp² = ½ × 10 = 5",
        "Δx² Δp² = 0.25, so Δx Δp = ½, exactly the bound",
      ],
      result: "Squeezing moves noise from one quadrature to the other; it never beats the product limit.",
    },
    {
      title: "How localised is a trapped ion?",
      setup: "A ⁴⁰Ca⁺ ion in its motional ground state in a 1 MHz trap. Spread x₀ = √(ħ/(2mω)).",
      steps: [
        "m = 40 × 1.661 × 10⁻²⁷ kg, ω = 2π × 10⁶ s⁻¹",
        "x₀ ≈ 1.1 × 10⁻⁸ m ≈ 11 nm",
      ],
      result: "Even when cooled to its lowest state, the ion is smeared over about 11 nm, far smaller than the laser wavelength, which is what makes the gate physics manageable.",
    },
  ],
  practice: [
    { q: "What is the lower bound on Δx Δp?", a: "ħ/2." },
    { q: "Why can no qubit state have sharp X and Z values at once?", a: "X and Z do not commute." },
    { q: "What is the entropic uncertainty bound for qubit Z and X?", a: "H(Z) + H(X) ≥ 1 bit." },
    { q: "Does squeezing violate the uncertainty principle?", a: "No. It reduces one quadrature's spread while increasing the other's." },
    { q: "Is the uncertainty principle about imperfect instruments?", a: "No. It is a property of quantum states (the disturbance trade-off is a separate statement)." },
  ],
  tryIt: [
    { label: "Lesson: the uncertainty principle", href: "/learn/uncertainty-principle" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Quantum Metrology Lab", href: "/quantum-metrology-lab" },
    { label: "Dictionary: quantum key distribution", href: "/dictionary/quantum-key-distribution" },
  ],
  sources: [
    { label: "P. J. Coles, M. Berta, M. Tomamichel and S. Wehner, “Entropic uncertainty relations and their applications”, arXiv:1511.04857 (Reviews of Modern Physics 89, 015002, 2017)", note: "Opened 12 Dec 2026. Reviews Heisenberg's 1927 argument, notes that Kennard (1927) gave the first rigorous position–momentum relation, states Robertson's 1929 relation (Eq. 2) and the Maassen–Uffink 1988 entropic relation H(X) + H(Z) ≥ log(1/c) (Eq. 31).", href: "https://arxiv.org/abs/1511.04857" },
    { label: "M. Ozawa, “Universally valid reformulation of the Heisenberg uncertainty principle on noise and disturbance in measurement”, arXiv:quant-ph/0207121 (Physical Review A 67, 042105, 2003)", note: "Opened 12 Dec 2026. Shows that the naive noise–disturbance product bound can fail and proves a corrected inequality that holds for all measurements.", href: "https://arxiv.org/abs/quant-ph/0207121" },
    { label: "J. Erhart, S. Sponar, G. Sulyok, G. Badurek, M. Ozawa and Y. Hasegawa, “Experimental demonstration of a universally valid error–disturbance uncertainty relation in spin measurements”, arXiv:1201.1833 (Nature Physics, 2012, DOI 10.1038/nphys2194)", note: "Opened 12 Dec 2026. Neutron spin measurements violated Heisenberg's original error–disturbance product and obeyed Ozawa's generalised relation.", href: "https://arxiv.org/abs/1201.1833" },
    { label: "M. Tse et al., “Quantum-Enhanced Advanced LIGO Detectors in the Era of Gravitational-Wave Astronomy”, Physical Review Letters 123, 231107 (2019), Caltech repository record", note: "Opened 12 Dec 2026. First use of squeezed vacuum in direct gravitational-wave measurement; up to 3 dB better sensitivity above 50 Hz in the O3 run.", href: "https://authors.library.caltech.edu/records/crg0q-cxa33" },
    { label: "SciPy physical constants (CODATA)", note: "", href: "https://docs.scipy.org/doc/scipy/reference/constants.html" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
