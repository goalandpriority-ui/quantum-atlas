import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const adiabaticTheorem: DictionaryTerm = {
  slug: "adiabatic-theorem",
  term: "Adiabatic Theorem",
  shortDefinition: "The result that a quantum system starting in an eigenstate of a slowly changing Hamiltonian stays in the corresponding instantaneous eigenstate, provided the change is slow compared with the energy gap to other levels.",
  category: "Core Principles",
  definition: "If you change the conditions acting on a quantum system slowly enough, the system follows along. A spin aligned with a magnetic field stays aligned if the field turns slowly; an atom in its ground state stays in the ground state if a laser is ramped up gently. The adiabatic theorem, stated by Born and Fock in 1928 for discrete spectra and proved in general by Kato in 1950, makes this precise: what counts as slow is set by the energy gap between the level the system is in and its neighbours. Fast changes cause transitions; slow ones do not. The theorem underlies adiabatic quantum computing and quantum annealing, adiabatic state transfer techniques in atomic physics, and robust pulse methods such as adiabatic rapid passage.",
  technicalDefinition: "Let H(s) depend smoothly on s = t/T ∈ [0, 1] with a non-degenerate instantaneous eigenstate |n(s)⟩ separated from the rest of the spectrum by a gap g(s) > 0. If the system starts in |n(0)⟩, then at s = 1 it is in |n(1)⟩ (up to a dynamical phase and a geometric Berry phase) with error that vanishes as T → ∞. A common sufficient condition (ħ = 1) is T ≫ max_s |⟨m(s)|∂_s H|n(s)⟩| / g(s)² for all m ≠ n; rigorous versions give error bounds of order ‖∂_s H‖/(T g_min²) plus higher-derivative terms. The Landau–Zener formula is the exactly solvable benchmark: for H = (vt/2)Z + (Δ/2)X swept linearly from t = −∞ to +∞, the probability of a diabatic transition is P = exp(−πΔ²/(2v)).",
  analogy: "Carry a full cup of tea across a room. Walk slowly and the surface stays level and nothing spills; walk fast and the tea sloshes over. How slow is slow enough depends on how easily the tea sloshes. In the quantum version, the energy gap plays the role of the tea's stiffness: a large gap tolerates faster movement.",
  useCases: [
    "Adiabatic quantum computing and quantum annealing",
    "Adiabatic rapid passage for robust population inversion",
    "STIRAP-type population transfer in atoms and molecules",
    "Designing gate pulses that avoid leakage to nearby levels",
  ],
  relatedTerms: [
    { slug: "hamiltonian", term: "Hamiltonian" },
    { slug: "ground-state", term: "Ground State" },
    { slug: "quantum-annealing", term: "Quantum Annealing" },
    { slug: "berry-phase", term: "Berry Phase" },
    { slug: "eigenstate", term: "Eigenstate" },
    { slug: "time-evolution-operator", term: "Time-Evolution Operator" },
  ],
  misconceptions: [
    "“Adiabatic” here does not mean “no heat exchange” as in thermodynamics. It means slow enough to avoid transitions between energy levels.",
    "Slow is not a fixed number of seconds. It is relative to the inverse square of the gap, which can shrink dramatically for hard problems.",
    "The theorem does not say the state is unchanged. The state changes a lot; it is the label (ground state, first excited state…) that is preserved.",
  ],
  comparison: [
    "Adiabatic versus sudden limit: in the sudden limit the Hamiltonian changes so fast that the state has no time to change at all; the adiabatic limit is the opposite extreme.",
    "Adiabatic theorem versus quantum annealing: annealing applies the adiabatic idea in noisy hardware at finite temperature, often without guaranteeing slow-enough evolution.",
    "Adiabatic passage versus resonant π pulse: a π pulse needs the right area; an adiabatic sweep through resonance inverts the population for a wide range of amplitudes and detunings.",
    "Adiabatic theorem versus shortcuts to adiabaticity: counter-diabatic driving adds extra terms that cancel transitions, allowing faster evolution with the same end result.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Proved by", value: "M. Born and V. Fock (1928)" },
    { label: "Rough condition", value: "T ≫ |⟨m|∂_sH|n⟩| / g_min²" },
    { label: "Landau–Zener", value: "P_diabatic = exp(−πΔ²/(2v)) (ħ = 1)" },
    { label: "Key quantity", value: "Minimum gap g_min along the path" },
  ],
  article: [
    {
      h: "Why the gap sets the speed",
      p: [
        "Write the state in the basis of instantaneous eigenstates. Their energies make each component's phase rotate; the change of the basis itself couples them with a strength proportional to how fast H changes, divided by the energy difference. When the phases rotate much faster than the coupling acts, the couplings average out and no population moves. When the gap is small, the phases rotate slowly and even gentle changes move population. The 1/g² in the usual condition comes from one factor of g in the coupling and another from the averaging.",
        "Most of the difficulty of adiabatic algorithms sits in that minimum gap. For easy problems it shrinks polynomially with problem size, so the run time grows polynomially. For hard problems it can shrink exponentially, often at a first-order phase transition, and then the adiabatic algorithm is exponentially slow.",
      ],
      formula: [
        "H(s) |n(s)⟩ = E_n(s) |n(s)⟩,   s = t/T",
        "T ≫ max_s |⟨m(s)|∂_s H|n(s)⟩| / g(s)²",
        "Landau–Zener:  P = exp(−πΔ² / (2v))",
      ],
    },
    {
      h: "Landau–Zener check (simulation)",
      table: {
        head: ["Sweep rate v (units of Δ²)", "Simulated diabatic probability", "Landau–Zener formula"],
        rows: [
          ["1", "0.207", "0.208"],
          ["2", "0.455", "0.456"],
          ["0.5", "≈ 0.04", "0.043"],
        ],
        caption: "QuantumAtlas simulation of H = (vt/2)Z + ½X swept over a long finite window; small differences come from the finite window.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Sweeping through an avoided crossing",
      setup: "A qubit with H = (vt/2)Z + (Δ/2)X starts in its ground state far before the crossing. With Δ = 1 (units where ħ = 1), find the probability of jumping to the excited branch for sweep rates v = 0.5, 1 and 2.",
      steps: [
        "Landau–Zener: P = exp(−π/(2v))",
        "v = 0.5: P = e^{−π} = 0.043",
        "v = 1: P = 0.208 (simulation over a long window: 0.207)",
        "v = 2: P = 0.456 (simulation: 0.455)",
      ],
      result: "Halving the sweep rate from 1 to 0.5 cuts the error by a factor of about 5, because the dependence is exponential in Δ²/v. Doubling the gap Δ would have the same effect as reducing v by a factor of 4.",
    },
    {
      title: "Translating to a real qubit",
      setup: "A flux-tunable qubit passes through an avoided crossing with minimum splitting Δ/2π = 10 MHz. How fast can the detuning be swept, in MHz per ns, if the diabatic error must stay below 1%?",
      steps: [
        "Need exp(−πΔ²/(2v)) ≤ 0.01, so v ≤ πΔ²/(2 ln 100)",
        "Δ = 2π × 10 MHz = 6.28 × 10⁷ rad/s; Δ² = 3.95 × 10¹⁵ s⁻²",
        "v ≤ π × 3.95 × 10¹⁵ / 9.21 = 1.35 × 10¹⁵ rad/s²",
        "As a frequency sweep: v/2π = 2.1 × 10¹⁴ Hz/s = 0.21 MHz per ns",
      ],
      result: "Sweeping the qubit frequency by more than about 0.2 MHz per nanosecond through a 10 MHz crossing causes over 1% error. This kind of estimate is used when tuning flux pulses for two-qubit gates, where unwanted crossings must be passed either very slowly or very fast.",
    },
    {
      title: "A spin following a rotating field",
      setup: "A spin is aligned with a field that suddenly starts rotating in a plane at angular speed ω_r, while the spin precesses at Larmor frequency ω_L. In the frame rotating with the field the spin sees an effective field tilted by angle θ with tan θ = ω_r/ω_L. Find the maximum probability of being found anti-aligned for ω_r/ω_L = 0.1 and 0.3.",
      steps: [
        "Maximum flip probability = sin²θ = r²/(1 + r²), with r = ω_r/ω_L",
        "r = 0.1: 0.0099",
        "r = 0.3: 0.083",
      ],
      result: "A field turning ten times slower than the Larmor frequency keeps the spin aligned to within 1%. The ratio of the rate of change to the energy splitting is the practical measure of “slow”.",
    },
    {
      title: "Run time from a minimum gap",
      setup: "An adiabatic algorithm on a small problem has a minimum gap g_min = 0.05 (in units of the Hamiltonian's energy scale) and |⟨1|∂_sH|0⟩| ≈ 1. Estimate the required run time and how it changes if g_min halves.",
      steps: [
        "T ≫ 1/g_min² = 1/0.0025 = 400 time units",
        "Taking a factor of 10 margin: T ≈ 4,000",
        "If g_min = 0.025: 1/g² = 1,600, so T ≈ 16,000",
      ],
      result: "Halving the gap quadruples the time. For a problem family whose gap shrinks exponentially with size, the run time grows exponentially, which is the main obstacle to adiabatic speed-ups on hard optimisation problems.",
    },
  ],
  practice: [
    { q: "In the adiabatic theorem, what must be slow compared with what?", a: "The change of the Hamiltonian compared with the inverse square of the energy gap (ħ = 1)." },
    { q: "Landau–Zener probability for v = Δ²?", a: "e^{−π/2} ≈ 0.208." },
    { q: "Does a degenerate crossing (zero gap) allow adiabatic following?", a: "No; with no gap, any finite speed can cause transitions." },
    { q: "What extra phase appears besides the dynamical phase?", a: "The geometric Berry phase." },
    { q: "If the minimum gap is divided by 3, how does the adiabatic run time scale?", a: "About 9 times longer." },
    { q: "Who proved the adiabatic theorem in its quantum form?", a: "Max Born and Vladimir Fock, 1928." },
  ],
  tryIt: [
    { label: "Lesson: adiabatic quantum computing", href: "/learn/adiabatic-quantum-computing" },
    { label: "Hamiltonian Simulation Lab", href: "/hamiltonian-simulation-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Dictionary: quantum annealing", href: "/dictionary/quantum-annealing" },
    { label: "Dictionary: ground state", href: "/dictionary/ground-state" },
  ],
  sources: [
    { label: "T. Albash and D. A. Lidar, “Adiabatic quantum computation”, arXiv:1611.04471 (2018)", note: "Opened 13 Dec 2026. Section II: the modern adiabatic approximation was put forth by Born and Fock in 1928 for discrete spectra, and Kato (1950) arguably proved the first quantum adiabatic theorem; the folklore condition is that the run time be large compared with the inverse square of the minimum gap, while rigorous general bounds scale at worst as 1/Δ³.", href: "https://arxiv.org/abs/1611.04471" },
    { label: "S. N. Shevchenko, S. Ashhab and F. Nori, “Landau–Zener–Stückelberg interferometry”, arXiv:0911.1917 (2010)", note: "Opened 13 Dec 2026. Section II.B, Eqs. (17)–(20): for H = −(Δ/2)σx − (vt/2)σz swept through the crossing, the Landau–Zener transition probability is exp(−2πδ) with δ = Δ²/(4v), the same as exp(−πΔ²/(2v)).", href: "https://arxiv.org/abs/0911.1917" },
    { label: "D. Aharonov, W. van Dam, J. Kempe, Z. Landau, S. Lloyd and O. Regev, “Adiabatic quantum computation is equivalent to standard quantum computation”, arXiv:quant-ph/0405098 (2004)", note: "Opened 11 Dec 2026. Shows that the adiabatic model and the standard circuit model are polynomially equivalent.", href: "https://arxiv.org/abs/quant-ph/0405098" },
    { label: "QuantumAtlas simulation", note: "Landau–Zener sweeps simulated with piecewise-exact propagation in NumPy on 9 December 2026." },
  ],
};
