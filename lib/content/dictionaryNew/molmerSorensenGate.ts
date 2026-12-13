import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const molmerSorensenGate: DictionaryTerm = {
  slug: "molmer-sorensen-gate",
  term: "Mølmer–Sørensen Gate",
  shortDefinition: "The standard entangling gate for trapped-ion qubits: a spin-dependent force from two laser (or microwave) tones drives the ions' shared motion around closed loops, leaving the qubits with an XX-type interaction exp(−iθ X⊗X) that does not depend on the ions' temperature.",
  category: "Gates & Circuits",
  definition: "Trapped ions do not touch each other, so a two-qubit gate has to use something they share: their collective vibration in the trap. Klaus Mølmer and Anders Sørensen proposed in 1999 to illuminate the ions with two frequencies placed symmetrically above and below the qubit transition. Neither frequency alone is resonant, but together they push the ions with a force whose direction depends on the qubits' states. The motion is driven around a loop in phase space and returns exactly to where it started, so the qubits end up unentangled from the motion but entangled with each other. The result is the gate exp(−iθ X⊗X), which at θ = π/4 turns |00⟩ into a Bell state. Because the motion returns to its start, the gate works even when the ions are not cooled to their motional ground state, which was the key practical advance. The same interaction applied to many ions at once creates GHZ states in a single step.",
  technicalDefinition: "With bichromatic driving at frequencies ω₀ ± (ν − δ), in the Lamb–Dicke regime and rotating-wave approximation, the interaction is H = ħ η Ω S_x (a e^{iδt} + a† e^{−iδt}) with collective spin S_x = Σ_j X_j/2. The Magnus expansion gives U(t) = D(α(t)S_x) exp(−iΦ(t)S_x²), where the displacement α(t) returns to zero at t = 2πK/δ for integer K. At those times U = exp(−iΦ S_x²) with Φ ∝ (ηΩ)²t/δ. For two ions S_x² = (1 + X₁X₂)/2, giving the two-qubit gate MS(θ) = exp(−iθ X⊗X) up to a global phase; θ = π/4 is maximally entangling and locally equivalent to CNOT. Global MS on N ions with Φ chosen for θ = π/2 on S_x² produces an N-qubit GHZ state from |0…0⟩, directly for even N and after one extra global rotation for odd N (checked numerically here).",
  analogy: "Imagine two children on a shared trampoline. A coach pushes the trampoline in a pattern that depends on which way each child is facing, and times the pushes so the trampoline ends exactly where it started. The trampoline has forgotten everything, but the children have been nudged in a way that links them. How bouncy the trampoline was to begin with (its temperature) does not matter, because it always comes back to its starting point.",
  useCases: [
    "Native two-qubit gate on trapped-ion processors",
    "One-step preparation of multi-qubit GHZ states",
    "Quantum simulation of spin models with long-range XX interactions",
    "Entangling gates on microwave-driven ion and some spin platforms",
  ],
  relatedTerms: [
    { slug: "trapped-ion-qubit", term: "Trapped-Ion Qubit" },
    { slug: "quantum-harmonic-oscillator", term: "Quantum Harmonic Oscillator" },
    { slug: "ghz-state", term: "GHZ State" },
    { slug: "cnot-gate", term: "CNOT Gate" },
    { slug: "cross-resonance-gate", term: "Cross-Resonance Gate" },
    { slug: "kak-decomposition", term: "KAK Decomposition" },
  ],
  misconceptions: [
    "The MS gate does not require ground-state cooling. It is insensitive to the initial motional state to first order, although large thermal motion still causes errors beyond the Lamb–Dicke approximation.",
    "It is not a CNOT. It is an XX rotation; a CNOT needs one MS gate plus single-qubit rotations.",
    "Turning the lasers on longer does not keep improving the gate. The gate only closes the phase-space loop at specific times t = 2πK/δ.",
  ],
  comparison: [
    "Mølmer–Sørensen versus Cirac–Zoller gate: Cirac–Zoller (1995) maps a qubit onto the motion and needs ground-state cooling and individual addressing; MS uses a spin-dependent force and is temperature-insensitive.",
    "MS versus light-shift (σ_z) gate: both use a state-dependent force; the light-shift gate acts in the Z basis, giving exp(−iθ Z⊗Z).",
    "MS versus cross-resonance: both are two-qubit gates locally equivalent to CNOT; MS uses shared motion in ions, cross-resonance uses a static coupling between fixed-frequency transmons.",
    "MS versus iSWAP: MS's XX interaction does not conserve excitation number; iSWAP's XX + YY interaction does.",
    "MS gate versus light-shift (σ_z σ_z) gate: both are geometric phase gates on ions; the light-shift gate acts in the Z basis and is insensitive to some qubit-frequency errors but does not work for clock-state qubits.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Proposed", value: "K. Mølmer and A. Sørensen, 1999" },
    { label: "Gate", value: "MS(θ) = exp(−iθ X⊗X); θ = π/4 maximally entangling" },
    { label: "Loop closure", value: "t = 2πK/δ (K loops)" },
    { label: "Global version", value: "One step to an N-qubit GHZ state" },
  ],
  article: [
    {
      h: "Why closing the loop removes temperature",
      p: [
        "The spin-dependent force displaces the motional state by an amount proportional to the qubits' X-basis eigenvalue. In phase space the motion traces a circle whose size depends on the qubit state. When the circle closes, the motion is back to its original state, whatever that state was, thermal or not, and the only trace left is a geometric phase proportional to the enclosed area, which in turn depends on S_x². That phase is the gate. Because the final motional state equals the initial one, the qubits are not entangled with the motion at the end, and the motional temperature drops out to first order.",
        "The detuning δ sets how fast the loop closes, and the laser power sets how large the loop is. Combining them, a gate with K loops takes t = 2πK/δ. Choosing more loops reduces sensitivity to some errors but lengthens the gate. Real gates also shape the laser amplitude in time so that loops close for several motional modes at once.",
      ],
      formula: [
        "H = ħηΩ S_x (a e^{iδt} + a† e^{−iδt}),   S_x = Σ X_j / 2",
        "U(t = 2πK/δ) = exp(−iΦ S_x²)",
        "Two ions:  MS(θ) = exp(−iθ X⊗X)",
        "MS(π/4)|00⟩ = (|00⟩ − i|11⟩)/√2",
      ],
    },
    {
      h: "Global MS on N ions (numerical check)",
      table: {
        head: ["Ions N", "GHZ fidelity directly after global MS", "After one extra global X rotation"],
        rows: [
          ["2", "1.000", "—"],
          ["3", "0.25", "1.000"],
          ["4", "1.000", "—"],
          ["5", "0.0625", "1.000"],
        ],
        caption: "U = exp(−i(π/2)S_x²) applied to |0…0⟩; fidelity measured as the population of |0…0⟩ plus |1…1⟩ (the relative phase is set by local phases).",
      },
    },
  ],
  workedExamples: [
    {
      title: "A Bell state in one gate",
      setup: "Apply MS(π/4) = exp(−i(π/4)X⊗X) to |00⟩.",
      steps: [
        "X⊗X has eigenvalues ±1, so exp(−iπ/4 X⊗X) = (I − iX⊗X)/√2",
        "Acting on |00⟩: (|00⟩ − i|11⟩)/√2",
        "Numerical result: (0.7071, 0, 0, −0.7071i)",
      ],
      result: "One MS gate makes a maximally entangled state directly from |00⟩. A single-qubit phase on one ion turns it into |Φ⁺⟩.",
    },
    {
      title: "Gate time from the detuning",
      setup: "A gate uses a single phase-space loop (K = 1) and a detuning δ/2π = 10 kHz from the motional sideband. How long does it take, and what if two loops are used at the same laser power?",
      steps: [
        "t = 2πK/δ = K/(10 kHz)",
        "K = 1: 100 µs",
        "K = 2 at the same power: the detuning must be raised so the loops are smaller but the accumulated phase still reaches π/4; in the simplest analysis t grows by √2 to about 141 µs",
      ],
      result: "Gate times of tens to hundreds of microseconds are typical for ions, much slower than superconducting gates but with long coherence times to compensate. Faster gates need more laser power or larger Lamb–Dicke parameters.",
    },
    {
      title: "GHZ states with one global gate",
      setup: "Apply exp(−i(π/2)S_x²) to |0000⟩ on four ions, and to |000⟩ on three.",
      steps: [
        "N = 4: populations of |0000⟩ and |1111⟩ are 0.5 each, total 1.000: a GHZ state",
        "N = 3: populations of |000⟩ and |111⟩ total only 0.25",
        "N = 3 followed by a global X rotation (scanned numerically): GHZ population 1.000",
      ],
      result: "The same global interaction makes GHZ states for any number of ions, with a simple extra rotation for odd N. Experiments with trapped ions have used this approach to make GHZ states of up to 14 ions (Monz et al., 2011).",
    },
    {
      title: "From MS to CNOT",
      setup: "Show that MS(π/4) is locally equivalent to CNOT using two-qubit invariants.",
      steps: [
        "Compute the Makhlin invariants (G₁, G₂) of both gates",
        "CNOT: (0, 1); MS(π/4) = exp(−iπ/4 XX): (0, 1)",
        "Equal invariants mean the two gates differ only by single-qubit gates before and after",
      ],
      result: "One MS gate plus single-qubit rotations makes a CNOT. Compilers for trapped ions therefore express circuits in MS gates and single-qubit rotations rather than CNOTs.",
    },
  ],
  practice: [
    { q: "What two-qubit interaction does the MS gate produce?", a: "XX, i.e. exp(−iθ X⊗X)." },
    { q: "Which θ makes MS maximally entangling?", a: "π/4." },
    { q: "At what times does the motional loop close?", a: "t = 2πK/δ." },
    { q: "Why is MS insensitive to temperature?", a: "The motion returns to its initial state, so only a geometric phase that depends on the spins remains." },
    { q: "How many MS gates make a CNOT?", a: "One, plus single-qubit rotations." },
    { q: "Gate time for K = 1 and δ/2π = 20 kHz?", a: "50 µs." },
    {"q": "Which Makhlin class does MS(π/4) belong to?", "a": "The CNOT class (G₁ = 0, G₂ = 1)."},
  ],
  tryIt: [
    { label: "Trapped Ion Lab", href: "/trapped-ion-lab" },
    { label: "Entanglement Visualizer", href: "/entanglement-visualizer" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: trapped-ion qubit", href: "/dictionary/trapped-ion-qubit" },
    { label: "Dictionary: GHZ state", href: "/dictionary/ghz-state" },
  ],
  sources: [
    { label: "K. Mølmer and A. Sørensen, “Multiparticle entanglement of hot trapped ions”, arXiv:quant-ph/9810040 (DOI 10.1103/PhysRevLett.82.1835)", note: "Opened 13 Dec 2026. Proposes entangling trapped ions through their shared motion without needing that motion to be cooled or controlled, and without addressing individual ions.", href: "https://arxiv.org/abs/quant-ph/9810040" },
    { label: "A. Sørensen and K. Mølmer, “Quantum computation with ions in thermal motion”, arXiv:quant-ph/9810039 (DOI 10.1103/PhysRevLett.82.1971)", note: "Opened 13 Dec 2026. Gates use virtual vibrational excitations whose paths interfere so that the gate does not depend on the vibrational quantum numbers.", href: "https://arxiv.org/abs/quant-ph/9810039" },
    { label: "J. I. Cirac and P. Zoller, “Quantum computations with cold trapped ions”, Physical Review Letters 74, 4091 (1995)", note: "Opened 13 Dec 2026. Abstract page: gates between ions in a linear trap through their shared quantised motion, driven by laser beams.", href: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.74.4091" },
    { label: "T. Monz, P. Schindler, J. T. Barreiro et al., “14-qubit entanglement: creation and coherence”, arXiv:1009.6126 (DOI 10.1103/PhysRevLett.106.130506)", note: "Opened 13 Dec 2026. Creates GHZ states of up to 14 ions with a Mølmer–Sørensen interaction; the 14-qubit state has fidelity 50.8%.", href: "https://arxiv.org/abs/1009.6126" },
    { label: "QuantumAtlas worked-example check", note: "Gate actions, GHZ fidelities and invariants computed in NumPy on 9 December 2026." },
  ],
};
