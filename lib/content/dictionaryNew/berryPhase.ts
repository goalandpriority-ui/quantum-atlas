import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const berryPhase: DictionaryTerm = {
  slug: "berry-phase",
  term: "Berry Phase",
  shortDefinition: "A phase a quantum state picks up when the Hamiltonian is taken slowly around a closed loop in parameter space; it depends only on the geometry of the loop, not on how long the trip took.",
  category: "Core Principles",
  definition: "When a quantum system is carried adiabatically around a loop (a magnetic field turned in a cone and brought back to where it started, for example), it returns to the same physical state, but with an extra phase. Part of that phase is dynamical: energy multiplied by time. Michael Berry showed in 1984 that there is a second, geometric part that depends only on the path taken through parameter space. For a spin-½ it equals minus half the solid angle the field direction sweeps out. Berry phases explain the Aharonov–Bohm effect, appear in topological band theory and the quantum Hall effect, and are used to build geometric quantum gates that are insensitive to some timing errors.",
  technicalDefinition: "For a non-degenerate eigenstate |n(R)⟩ of H(R) carried around a closed loop C in parameter space, the acquired phase is γ_n(C) = i ∮_C ⟨n(R)|∇_R n(R)⟩·dR, which is gauge-invariant modulo 2π. It can be written as a surface integral of the Berry curvature Ω_n = ∇ × A_n with Berry connection A_n = i⟨n|∇n⟩. For a spin-½ aligned with a field of direction n̂, γ = −Ω/2, where Ω is the solid angle enclosed by the path of n̂ (the anti-aligned state gets +Ω/2). For spin s with magnetic quantum number m, γ = −mΩ. Numerically, the discrete Berry phase γ = −arg Π_k ⟨n(R_k)|n(R_{k+1})⟩ converges to the continuous value and is gauge-invariant.",
  analogy: "Walk on the Earth carrying a spear that you always keep pointing “straight ahead” without twisting it. Start at the North Pole, walk down to the equator, along it, and back up. When you return, the spear points in a different direction, even though you never turned it. The rotation depends only on the area of the loop you walked, not on your speed. The Berry phase is the quantum version of that turn.",
  useCases: [
    "Geometric and holonomic quantum gates",
    "Topological band theory, Chern numbers and the quantum Hall effect",
    "Explaining the Aharonov–Bohm effect and molecular conical intersections",
    "NMR and atomic-physics demonstrations of geometric phase",
  ],
  relatedTerms: [
    { slug: "adiabatic-theorem", term: "Adiabatic Theorem" },
    { slug: "bloch-sphere", term: "Bloch Sphere" },
    { slug: "spin", term: "Spin" },
    { slug: "topological-qubit", term: "Topological Qubit" },
    { slug: "hamiltonian", term: "Hamiltonian" },
    { slug: "quantum-interference", term: "Quantum Interference" },
  ],
  misconceptions: [
    "The Berry phase is not a global phase that can be ignored. It becomes observable when one part of a superposition gets a different geometric phase than another, as in interferometers and geometric gates.",
    "It is not only for adiabatic loops. Aharonov and Anandan generalised it to any cyclic evolution, giving a geometric phase without the slow-change assumption.",
    "It does not depend on how fast the loop is traversed (as long as it is adiabatic). The dynamical phase depends on time; the Berry phase only on the path.",
  ],
  comparison: [
    "Berry phase versus dynamical phase: the dynamical phase is −∫E dt/ħ and grows with time; the Berry phase is fixed by the loop's geometry.",
    "Berry phase versus Aharonov–Anandan phase: Berry's assumes adiabatic, Hamiltonian-driven loops; Aharonov–Anandan's applies to any cyclic state evolution.",
    "Abelian versus non-Abelian (Wilczek–Zee) phase: for a degenerate level the geometric phase becomes a matrix, which is the basis of holonomic quantum computing.",
    "Berry phase versus topological invariants: integrating Berry curvature over a closed surface gives an integer (Chern number), which classifies topological phases of matter.",
    "Berry phase versus Aharonov–Bohm phase: the Aharonov–Bohm phase of a charge taken around a magnetic flux is a special case of a geometric phase, fixed by the enclosed flux rather than the path's details.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Discovered", value: "M. V. Berry, 1984" },
    { label: "Formula", value: "γ = i ∮ ⟨n|∇_R n⟩ · dR" },
    { label: "Spin-½ aligned", value: "γ = −Ω/2 (Ω = solid angle)" },
    { label: "Spin s, state m", value: "γ = −mΩ" },
  ],
  article: [
    {
      h: "Phase from geometry",
      p: [
        "Suppose a spin-½ follows a magnetic field whose direction traces a cone of half-angle θ. After one full turn, the field is back where it started, and by the adiabatic theorem the spin is back in the aligned state. The state's overall phase has two parts: the dynamical part, energy × time, and the geometric part, −Ω/2 with Ω = 2π(1 − cos θ) the solid angle of the cone. The geometric part does not care whether the turn took a microsecond or a second, which makes it robust to timing and amplitude errors that only change the speed.",
        "A single Berry phase is a global phase and invisible. It becomes measurable when two states pick up different geometric phases, for example the aligned and anti-aligned spin states, which get −Ω/2 and +Ω/2. Their relative phase, Ω, then shows up in a Ramsey or spin-echo experiment. Combining the loop with an echo can cancel the dynamical phase and leave only the geometric part.",
      ],
      formula: [
        "γ_n = i ∮ ⟨n(R)|∇_R n(R)⟩ · dR",
        "Spin-½ (aligned):  γ = −Ω/2,   Ω = 2π(1 − cos θ)",
        "Discrete:  γ = −arg Π_k ⟨n_k|n_{k+1}⟩",
      ],
    },
    {
      h: "Berry phase for cones of different opening angle",
      table: {
        head: ["Cone half-angle θ", "Solid angle Ω", "γ (aligned state)", "Relative phase aligned vs anti-aligned"],
        rows: [
          ["60°", "π", "−π/2", "π"],
          ["90° (equator)", "2π", "−π (sign flip)", "2π ≡ 0"],
          ["120°", "3π", "−3π/2 ≡ +π/2", "3π ≡ π"],
        ],
        caption: "Checked with the discrete Berry-phase formula on 2,000 points around each loop.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Numerical Berry phase for a 60° cone",
      setup: "A spin-½ follows a field tilted 60° from the z axis that rotates once about z. Compute the Berry phase of the aligned state numerically and compare with −Ω/2.",
      steps: [
        "Aligned state: |n(φ)⟩ = cos 30° |0⟩ + e^{iφ} sin 30° |1⟩",
        "Discrete formula with 2,000 points: γ = −1.570795",
        "Formula: Ω = 2π(1 − cos 60°) = π, so γ = −π/2 = −1.570796",
      ],
      result: "The numerical and analytic values agree to six digits. The computation needs only overlaps of neighbouring states, which is also how Berry phases and Chern numbers are computed in band-structure codes.",
    },
    {
      title: "A sign flip from going round the equator",
      setup: "The field direction moves once around the equator (θ = 90°). What phase does the aligned state acquire?",
      steps: [
        "Ω = 2π(1 − cos 90°) = 2π",
        "γ = −Ω/2 = −π, i.e. a factor of −1",
      ],
      result: "The spin comes back with its sign flipped. Such a geometric minus sign is invisible on its own, but in an interferometer where only one arm takes the loop it shows up as a shifted fringe.",
    },
    {
      title: "A geometric phase gate",
      setup: "To build a Z rotation geometrically, take the qubit states |↑⟩ and |↓⟩ (aligned and anti-aligned with a field) around a loop with solid angle Ω, and use an echo to cancel the dynamical phase. What Ω gives a Z gate, and what gives an S gate?",
      steps: [
        "Relative geometric phase between |↑⟩ and |↓⟩: (+Ω/2) − (−Ω/2) = Ω",
        "Z gate needs a relative phase π: Ω = π, i.e. a cone of half-angle 60°",
        "S gate needs π/2: Ω = π/2, i.e. cos θ = 3/4, θ ≈ 41.4°",
      ],
      result: "Geometric gates turn a phase into an area. If an amplitude error changes the speed of the loop but not its shape, the gate is unaffected; errors that distort the loop's shape still matter.",
    },
    {
      title: "Spin-1 picks up twice the phase",
      setup: "A spin-1 particle in its m = +1 state follows the same 60° cone. Find the Berry phase.",
      steps: [
        "γ = −mΩ = −1 × π = −π",
        "The m = 0 state gets 0 and m = −1 gets +π",
      ],
      result: "The geometric phase scales with the spin projection. This scaling is a quick experimental check that a measured phase is geometric rather than dynamical.",
    },
  ],
  practice: [
    { q: "Berry phase of a spin-½ aligned state for a cone with Ω = π/2?", a: "−π/4." },
    { q: "Does the Berry phase depend on how long the loop takes?", a: "No, only on the path (for adiabatic loops)." },
    { q: "Who introduced the geometric phase in 1984?", a: "Michael Berry." },
    { q: "Relative geometric phase between aligned and anti-aligned spin-½ states?", a: "Ω, the solid angle." },
    { q: "Name a solid-state effect explained by Berry curvature.", a: "The quantum Hall effect (Chern numbers)." },
    { q: "Why use an echo in geometric-gate experiments?", a: "To cancel the dynamical phase and leave only the geometric part." },
    {"q": "Berry phase of the m = −1 state of a spin-1 on a loop with Ω = π?", "a": "+π."},
  ],
  tryIt: [
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Hamiltonian Simulation Lab", href: "/hamiltonian-simulation-lab" },
    { label: "Lesson: spin and Stern–Gerlach", href: "/learn/spin-and-stern-gerlach" },
    { label: "Dictionary: adiabatic theorem", href: "/dictionary/adiabatic-theorem" },
    { label: "Dictionary: topological qubit", href: "/dictionary/topological-qubit" },
  ],
  sources: [
    { label: "D. Xiao, M.-C. Chang and Q. Niu, “Berry phase effects on electronic properties”, arXiv:0907.2021 (Reviews of Modern Physics 82, 1959, 2010)", note: "Opened 13 Dec 2026. Section I credits Berry (1984), defines the Berry connection and the Berry phase as its loop integral (Eqs. 1.6, 1.10), shows the loop phase is gauge invariant and independent of the rate of change, likens it to the Aharonov–Bohm phase, and notes Wilczek and Zee (1984) found non-Abelian curvature for degenerate levels (Sec. I.C.2).", href: "https://arxiv.org/abs/0907.2021" },
    { label: "P. Zanardi and M. Rasetti, “Holonomic quantum computation”, arXiv:quant-ph/9904011 (DOI 10.1016/S0375-9601(99)00803-8)", note: "Opened 13 Dec 2026. Proposes using non-Abelian holonomies, the generalised Berry phase of an n-fold degenerate eigenspace, to carry out quantum gates by adiabatic loops in control space.", href: "https://arxiv.org/abs/quant-ph/9904011" },
    { label: "QuantumAtlas worked-example check", note: "Discrete Berry phases computed in NumPy on 9 December 2026." },
  ],
};
