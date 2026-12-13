import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const spin: DictionaryTerm = {
  slug: "spin",
  term: "Spin",
  shortDefinition: "An intrinsic angular momentum carried by particles such as electrons, protons and many nuclei; for spin-½ it has exactly two measured values along any axis, which makes it a natural qubit.",
  category: "Core Principles",
  definition: "Spin is a built-in form of angular momentum that particles carry even when they are not moving. It is quantised: measuring the spin of an electron along any chosen axis gives only one of two values, called up and down. Spin also gives particles a small magnetic moment, so a magnetic field splits the up and down states into two energy levels. That pair of levels is a ready-made qubit, and it is the basis of spin qubits in silicon, of NV-centre sensors in diamond, of nuclear magnetic resonance and of MRI. Spin also decides whether a particle is a fermion or a boson, which shapes all of chemistry.",
  technicalDefinition: "Spin is described by operators S_x, S_y, S_z satisfying [S_x, S_y] = iħ S_z (and cyclic), with S² = s(s + 1)ħ². A particle of spin s has a (2s + 1)-dimensional spin space with S_z eigenvalues mħ, m = −s, …, s. For s = ½, S = (ħ/2)σ with σ the Pauli matrices. In a field B along z the Zeeman Hamiltonian is H = −μ·B = (g μ_B/ħ) B S_z for an electron, with g ≈ 2.0023 and μ_B the Bohr magneton, giving a level splitting g μ_B B. A rotation by angle θ about axis n acts as e^(−iθ n·S/ħ); for spin-½, a 2π rotation gives −I. Integer-spin particles are bosons and half-integer-spin particles are fermions (spin–statistics theorem).",
  analogy: "Spin is often pictured as a tiny spinning top, and the picture helps for one thing: spin carries angular momentum and a magnetic moment, like a spinning charged ball. It fails for everything else. A real top can point anywhere and spin at any rate; an electron's spin always comes out as exactly up or down along whatever axis you measure, and it has no size or surface that could be spinning.",
  useCases: [
    "Spin qubits in silicon and germanium quantum dots",
    "NV centres in diamond for magnetometry and sensing",
    "NMR, MRI and early NMR quantum computing",
    "Spintronics and magnetic memory",
  ],
  relatedTerms: [
    { slug: "spin-qubit", term: "Spin Qubit" },
    { slug: "pauli-gates", term: "Pauli Gates" },
    { slug: "bloch-sphere", term: "Bloch Sphere" },
    { slug: "fermion", term: "Fermion" },
    { slug: "boson", term: "Boson" },
    { slug: "nitrogen-vacancy-center", term: "Nitrogen-Vacancy Center" },
  ],
  misconceptions: [
    "Electrons are not literally spinning balls. A point-like electron spinning fast enough to give its angular momentum would need a surface moving faster than light; spin is an intrinsic property with no classical rotation behind it.",
    "Spin up and down are not the only states. Any superposition α|↑⟩ + β|↓⟩ is allowed, and it is “up” along some other axis.",
    "A 360° rotation does not return a spin-½ state to itself exactly. It returns −|ψ⟩, which is the same physical state on its own but shows up in interference with an unrotated reference.",
  ],
  comparison: [
    "Spin versus orbital angular momentum: orbital angular momentum comes from motion through space and takes only integer values of l; spin is intrinsic and can be half-integer. Both obey the same commutation relations and add together into total angular momentum.",
    "Electron spin versus nuclear spin: an electron's magnetic moment is about 1,000 times larger than a proton's, so electron spins respond faster but also pick up more noise. Nuclear spins in silicon or in molecules can keep coherence for seconds or longer.",
    "Spin qubit versus transmon: a spin qubit stores information in the spin of an electron or nucleus; a transmon stores it in the lowest two levels of a superconducting circuit. Spin qubits are tiny and potentially compatible with chip fabrication; transmons are larger and currently more mature.",
    "Spin-½ versus higher spin: spin-½ has two levels and is a qubit; spin-1 has three and is a qutrit; nuclei with larger spin provide qudits.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Spin-½ operators", value: "S = (ħ/2)σ" },
    { label: "Levels", value: "2s + 1" },
    { label: "Electron g-factor", value: "≈ 2.0023" },
    { label: "Electron Zeeman frequency", value: "≈ 28.0 GHz per tesla" },
  ],
  article: [
    {
      h: "Spin as a qubit",
      p: [
        "A spin-½ particle is the cleanest physical qubit there is: its state space is exactly two-dimensional, with no extra levels to leak into. The Pauli matrices are, up to a factor ħ/2, the spin operators, and the Bloch sphere is literally the set of directions the spin can point. A magnetic field along z sets the qubit frequency; an oscillating field at that frequency rotates the spin (electron spin resonance), which is a single-qubit gate. Two spins interact through the exchange interaction J S₁·S₂, whose eigenstates are the singlet and the triplet, and pulsing J on and off gives a two-qubit gate.",
        "Silicon spin qubits use electrons trapped in quantum dots a few tens of nanometres across, in fields of order 0.1 to 1 T. Silicon can be enriched in the isotope ²⁸Si, which has no nuclear spin, removing a major source of magnetic noise. NV centres in diamond use an electron spin-1 system whose levels are split by about 2.87 GHz at zero field and room temperature (Doherty et al.) and can be read out optically at room temperature.",
      ],
      formula: [
        "S = (ħ/2)σ,   [S_x, S_y] = iħ S_z",
        "S² = s(s + 1)ħ²   (¾ħ² for spin-½)",
        "electron Zeeman:  ΔE = g μ_B B,   f = ΔE/h ≈ 28.0 GHz/T",
        "R_n(θ) = e^(−iθ n·σ/2),   R(2π) = −I",
        "exchange:  H = J S₁·S₂ / ħ²,  singlet −¾J, triplet +¼J",
      ],
    },
    {
      h: "Adding two spins",
      p: [
        "Two spin-½ particles have four joint states. Grouped by total spin, they split into one singlet with total spin 0, (|↑↓⟩ − |↓↑⟩)/√2, and three triplet states with total spin 1: |↑↑⟩, (|↑↓⟩ + |↓↑⟩)/√2 and |↓↓⟩. The singlet is the same entangled state used in Bell experiments. Many spin-qubit devices read out by distinguishing singlet from triplet (Pauli spin blockade), because the Pauli exclusion principle stops two electrons in the same dot from forming a triplet in the lowest orbital.",
      ],
    },
    {
      h: "Spin values of common particles",
      table: {
        head: ["Particle", "Spin", "Type", "Used in quantum technology as"],
        rows: [
          ["Electron", "½", "Fermion", "Spin qubits, NV centres"],
          ["Proton, ¹H nucleus", "½", "Fermion", "NMR qubits, MRI"],
          ["²⁹Si nucleus", "½", "Fermion", "Nuclear-spin qubits; noise source in natural silicon"],
          ["Photon", "1 (two polarisations)", "Boson", "Polarisation qubits"],
          ["NV centre ground state", "1", "Electronic triplet", "Sensing qubit"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Qubit frequency of an electron spin",
      setup: "Find the Zeeman splitting and transition frequency of an electron spin in fields of 1 T and 0.5 T, with g = 2.0023 and μ_B = 5.788 × 10⁻⁵ eV/T.",
      steps: [
        "ΔE at 1 T: 2.0023 × 5.788 × 10⁻⁵ eV = 1.159 × 10⁻⁴ eV",
        "f = ΔE/h = 1.159 × 10⁻⁴ eV / 4.136 × 10⁻¹⁵ eV·s = 28.0 GHz",
        "At 0.5 T: 14.0 GHz",
      ],
      result: "Electron spin qubits sit in the microwave range at fields of a fraction of a tesla, comparable with superconducting qubits, so similar microwave electronics can drive them. The splitting, about 0.1 meV, is far above the thermal energy at 100 mK (about 9 µeV), which is why the spin relaxes to its ground state when cold.",
    },
    {
      title: "A full turn gives a minus sign",
      setup: "Rotate a spin-½ about z by 2π and by 4π using R(θ) = cos(θ/2) I − i sin(θ/2) Z.",
      steps: [
        "θ = 2π: cos π = −1, sin π = 0, so R = −I",
        "θ = 4π: cos 2π = 1, so R = +I",
        "On its own, −|ψ⟩ is the same physical state as |ψ⟩",
        "In an interferometer where only one path is rotated, the −1 flips the interference pattern",
      ],
      result: "Spin-½ states need two full turns to return exactly. Neutron interferometry in 1975 observed this sign change directly (Werner, Colella, Overhauser and Eagen). In quantum circuits the same effect appears as the difference between controlled-R(2π), which is a controlled −1, and the identity.",
    },
    {
      title: "Singlet and triplet energies under exchange",
      setup: "Two spin-½ particles interact by H = J S₁·S₂/ħ². Find the eigenvalues of total spin S² and of H.",
      steps: [
        "Total S² (in units of ħ²) has eigenvalues 0 once (singlet) and 2 three times (triplet), since s(s + 1) = 0 or 2",
        "S₁·S₂ = (S² − S₁² − S₂²)/2 = (S² − 3/2)/2",
        "Energies: −¾J for the singlet, +¼J for each triplet state (checked numerically)",
        "Splitting between them: J",
      ],
      result: "Turning the exchange on for a time t = h/(2J) swaps the two spins' states; half that time gives a √SWAP, an entangling gate. This is how many silicon spin-qubit processors make two-qubit gates.",
    },
  ],
  practice: [
    { q: "How many levels does a spin-3/2 particle have?", a: "2 × 3/2 + 1 = 4." },
    { q: "What is S² for an electron, in units of ħ²?", a: "½ × 3/2 = ¾." },
    { q: "Electron spin frequency at 0.25 T?", a: "About 7.0 GHz." },
    { q: "What does a 2π rotation do to a spin-½ state?", a: "Multiplies it by −1." },
    { q: "Is the photon a fermion or a boson?", a: "A boson: spin 1." },
  ],
  tryIt: [
    { label: "Spin Qubit Lab", href: "/spin-qubit-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Lesson: spin and the Stern–Gerlach experiment", href: "/learn/spin-and-stern-gerlach" },
    { label: "Dictionary: spin qubit", href: "/dictionary/spin-qubit" },
    { label: "Dictionary: nitrogen-vacancy center", href: "/dictionary/nitrogen-vacancy-center" },
  ],
  sources: [
    { label: "NIST, CODATA recommended values of the fundamental constants (2022 adjustment), full table", note: "Opened 13 Dec 2026. Bohr magneton 5.7883817982 × 10⁻⁵ eV/T; electron g factor −2.00231930436092; Planck constant 6.62607015 × 10⁻³⁴ J/Hz (exact).", href: "https://physics.nist.gov/cuu/Constants/Table/allascii.txt" },
    { label: "S. A. Werner, R. Colella, A. W. Overhauser and C. F. Eagen, “Observation of the phase shift of a neutron due to precession in a magnetic field”, Physical Review Letters 35, 1053 (1975)", note: "Opened 13 Dec 2026. Abstract page: neutron interferometry shows the sign change of a fermion wave function when its spin precesses through 2π.", href: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.35.1053" },
    { label: "M. W. Doherty, N. B. Manson, P. Delaney, F. Jelezko, J. Wrachtrup and L. C. L. Hollenberg, “The nitrogen-vacancy colour centre in diamond”, arXiv:1302.3288", note: "Opened 13 Dec 2026. The ground-state zero-field splitting is about 2.87 GHz at room temperature, and the ground-state spin is read out optically at room temperature.", href: "https://arxiv.org/abs/1302.3288" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 9 December 2026." },
  ],
};
