import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const optimalControl: DictionaryTerm = {
  slug: "optimal-control",
  term: "Quantum Optimal Control",
  shortDefinition: "Designing control pulses by numerical optimisation: the pulse is split into many adjustable pieces, and an algorithm such as GRAPE or CRAB tunes them to maximise gate fidelity, possibly while also making the gate robust to errors and respecting hardware limits.",
  category: "Gates & Circuits",
  definition: "Analytic pulse recipes, such as a Gaussian with a DRAG correction, work well when the physics is simple. When it is not, for example a very short gate, several coupled levels, a two-qubit interaction with unwanted terms, or a need for robustness against drifting parameters, there may be no neat formula. Quantum optimal control treats pulse design as an optimisation problem. The control signal is described by many numbers (the amplitude in each of N time slices, or coefficients of smooth basis functions). A model of the system predicts the gate each choice produces, and an optimiser adjusts the numbers to make that gate as close as possible to the target. GRAPE, introduced for NMR, uses exact gradients; CRAB and its variants search in a small set of smooth functions. Optimal control is used to design fast transmon gates, robust ion and atom pulses, and state transfers in NMR and NV centres. Its limits come from the accuracy of the model and the bandwidth of real electronics.",
  technicalDefinition: "Given H(t) = H₀ + Σ_k u_k(t) H_k with controls u_k, piecewise-constant over N slices of length Δt, the propagator is U = Π_j exp(−i H_j Δt). GRAPE, which updates all controls at once (Machnes et al., 2011), maximises Φ = |Tr(U_target† U)|²/d² by gradient ascent, using exact first-order derivatives ∂Φ/∂u_k(j) computed from forward and backward propagators; quasi-Newton variants (L-BFGS) converge faster. CRAB expands u_k(t) in a truncated random basis and optimises few coefficients with gradient-free methods. Robust control optimises an average of Φ over an ensemble of parameter values (for example amplitude scales or detunings). Constraints include amplitude bounds, bandwidth (smoothness) and filtering by the control electronics. The minimum time for which Φ = 1 is reachable defines a quantum speed limit for the gate under the given constraints.",
  analogy: "Tuning a car for a race track by simulation: instead of following a standard setup sheet, you let a computer adjust hundreds of settings and drive virtual laps until the time cannot be improved. The result is only as good as the track model, so drivers still test on the real track.",
  useCases: [
    "Fast, low-leakage single- and two-qubit gates for transmons",
    "Robust pulses tolerant of amplitude or frequency drift",
    "State transfer and spectroscopy pulses in NMR and NV centres",
    "Gates for qudits and multi-level systems with no simple analytic pulse",
  ],
  relatedTerms: [
    { slug: "pulse-level-control", term: "Pulse-Level Control" },
    { slug: "drag-pulse", term: "DRAG Pulse" },
    { slug: "composite-pulse", term: "Composite Pulse" },
    { slug: "gate-fidelity", term: "Gate Fidelity" },
    { slug: "hamiltonian", term: "Hamiltonian" },
    { slug: "variational-quantum-algorithm", term: "Variational Quantum Algorithm" },
  ],
  misconceptions: [
    "Optimal control does not guarantee the best possible real gate. It optimises a model; mismatches between model and device limit the result, so closed-loop calibration on hardware is often added.",
    "A perfect numerical fidelity does not mean the pulse is practical. Fast-oscillating or very strong pulses may be distorted by the electronics.",
    "Optimal control cannot beat physics. Below the quantum speed limit set by the available drive, no pulse reaches the target.",
    "It is not only for exotic gates. Many standard calibrated pulses started as optimised shapes that were then simplified.",
  ],
  comparison: [
    "Optimal control versus DRAG: DRAG is a one- or two-parameter analytic correction; optimal control can use hundreds of parameters and handle more complex error models.",
    "Optimal control versus composite pulses: composite pulses are short, analytic, provably robust sequences; optimal control is numerical and flexible but harder to interpret.",
    "GRAPE versus CRAB: GRAPE uses many piecewise-constant slices with exact gradients; CRAB uses few smooth basis functions and gradient-free search.",
    "Open-loop versus closed-loop control: open-loop optimises a model; closed-loop measures the real device and adjusts, which corrects model errors but costs experiment time.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Main algorithms", value: "GRAPE, Krotov, CRAB, L-BFGS variants" },
    { label: "Figure of merit", value: "Φ = |Tr(U_target† U)|² / d²" },
    { label: "Robust control", value: "Average Φ over parameter ensembles" },
    { label: "Hard limit", value: "Quantum speed limit for given drive strength" },
  ],
  article: [
    {
      h: "How GRAPE works",
      p: [
        "Split the gate time into N slices. In each slice the controls are constant, so the slice's propagator is a matrix exponential. The full gate is their product. Changing one slice's amplitude changes only one factor, and its effect on the fidelity can be computed exactly from the product of propagators before and after it. That gives the gradient with respect to every control at the cost of about two passes over the slices. An optimiser then follows the gradient until the fidelity stops improving.",
        "Real devices add complications. Electronics have finite bandwidth, so very jagged pulses are smoothed out; amplitudes are capped; the model's parameters (anharmonicity, coupling strengths) are known only approximately. Practical optimal control therefore penalises roughness, limits amplitudes, includes filter models, and often optimises for robustness across a range of parameters. The resulting pulses are then fine-tuned on hardware.",
      ],
      formula: [
        "U = Π_{j=N}^{1} exp(−i (H₀ + Σ_k u_k(j) H_k) Δt)",
        "Φ = |Tr(U_target† U)|² / d²",
        "Robust: maximise ⟨Φ⟩ over parameter samples",
        "Speed limit for an X gate with Rabi rate Ω along x: T ≥ π/Ω",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Finding the speed limit numerically",
      setup: "Optimise a 12-slice pulse with x and y controls, each limited to a Rabi rate of 2π × 20 MHz, to make an X gate in 20, 25 and 30 ns. Use a simple gradient optimiser with three random starts.",
      steps: [
        "With x drive alone the minimum time is π/Ω = 25 ns",
        "20 ns: best infidelity 9.6 × 10⁻² (fidelity 0.904, equal to sin²(ΩT/2) for a full-strength x drive)",
        "25 ns: 5 × 10⁻⁶",
        "30 ns: 10⁻¹²",
      ],
      result: "Below the speed limit the optimiser cannot reach the target, however many parameters it has; at the limit it finds the obvious square pulse; above it there are many solutions, and that freedom is what robust control uses.",
    },
    {
      title: "Buying robustness with extra time",
      setup: "Optimise a 75 ns, 16-slice pulse for an X gate averaged over amplitude scales 0.95, 1.00 and 1.05. Compare its infidelity across amplitude errors with a plain π pulse.",
      steps: [
        "At −5% amplitude: optimised 5.1 × 10⁻⁴, plain 6.2 × 10⁻³",
        "At −2%: 6.3 × 10⁻⁵ against 9.9 × 10⁻⁴",
        "At 0%: 8 × 10⁻⁶ against 0",
        "At +5%: 3.8 × 10⁻⁴ against 6.2 × 10⁻³",
      ],
      result: "The optimised pulse is about 10–16 times less sensitive to a ±5% amplitude error, at the cost of a slightly imperfect nominal gate and three times the duration. This is the same trade-off composite pulses make, found here numerically rather than analytically.",
    },
    {
      title: "Counting parameters",
      setup: "A two-qubit gate on two transmons is optimised with 4 control channels (x and y drives on each qubit), 1 ns slices and a 60 ns gate. How many parameters, and how many matrix exponentials per gradient evaluation?",
      steps: [
        "Parameters: 4 × 60 = 240",
        "Each slice needs one exponential of the full Hamiltonian; with 3 levels per transmon that is a 9 × 9 matrix",
        "One forward and one backward pass: about 120 exponentials per gradient",
      ],
      result: "Even a modest two-qubit problem has hundreds of parameters, but exact gradients make that manageable. The bottleneck shifts to model accuracy and to verifying the pulse on hardware.",
    },
    {
      title: "When the electronics smooth the pulse",
      setup: "An optimised pulse changes amplitude every 1 ns. The arbitrary waveform generator and wiring act like a filter with about 300 MHz bandwidth. Why can this matter?",
      steps: [
        "A 1 ns step contains frequency components up to roughly 500 MHz",
        "The filter attenuates the components above about 300 MHz, so the pulse the qubit sees is smoother than designed",
        "The fidelity of the distorted pulse must be recomputed with the filter included",
      ],
      result: "Practical optimal control includes the transfer function of the electronics, or penalises rapid changes, so that the designed pulse and the delivered pulse agree.",
    },
  ],
  practice: [
    { q: "What does GRAPE stand for?", a: "Gradient Ascent Pulse Engineering." },
    { q: "Minimum time for an X gate with Ω/2π = 50 MHz along x?", a: "π/Ω = 10 ns." },
    { q: "How is robustness built in?", a: "By optimising average fidelity over a range of parameter values." },
    { q: "Why can't optimal control beat the speed limit?", a: "The available drive cannot rotate the state fast enough." },
    { q: "Name one difference between GRAPE and CRAB.", a: "GRAPE uses many slices and exact gradients; CRAB uses few smooth basis functions and gradient-free search." },
    { q: "What limits optimal control in practice?", a: "Model accuracy and electronics bandwidth." },
  ],
  tryIt: [
    { label: "Pulse Calibration Lab", href: "/pulse-calibration-lab" },
    { label: "Transmon Lab", href: "/transmon-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Dictionary: DRAG pulse", href: "/dictionary/drag-pulse" },
    { label: "Dictionary: composite pulse", href: "/dictionary/composite-pulse" },
  ],
  sources: [
    { label: "S. Machnes, U. Sander, S. J. Glaser et al., “Comparing, optimising and benchmarking quantum control algorithms in a unifying programming framework”, arXiv:1011.4874 (DOI 10.1103/PhysRevA.84.022305)", note: "Opened 13 Dec 2026. Compares the most used numerical optimal-control methods for piecewise-constant pulses: GRAPE, which updates all controls at once, and Krotov-type methods, which update them one after another.", href: "https://arxiv.org/abs/1011.4874" },
    { label: "P. Doria, T. Calarco and S. Montangero, “Optimal control technique for many-body quantum dynamics”, arXiv:1003.3750 (Physical Review Letters 106, 190501, 2011)", note: "Opened 13 Dec 2026. Introduces an optimal-control strategy for one-dimensional many-body systems that works with tensor-network simulations, speeding up a superfluid-to-Mott-insulator transition by about two orders of magnitude.", href: "https://arxiv.org/abs/1003.3750" },
    { label: "QuantumAtlas simulation", note: "GRAPE-style optimisations with numerical gradients and the Adam optimiser, run in NumPy on 9 December 2026. Simulations of an ideal qubit, not device data." },
  ],
};
