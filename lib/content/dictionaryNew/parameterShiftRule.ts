import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026.
export const parameterShiftRule: DictionaryTerm = {
  slug: "parameter-shift-rule",
  term: "Parameter-Shift Rule",
  shortDefinition: "A way to get the exact derivative of a quantum circuit's expectation value by running the same circuit twice with one gate parameter shifted by a large fixed amount. For a rotation exp(−iθP/2) with P a Pauli operator, ∂f/∂θ = ½[f(θ + π/2) − f(θ − π/2)]. Introduced for qubit rotations by Mitarai et al. (2018) and generalised by Schuld et al. (2019).",
  category: "Algorithms",
  definition: "Variational quantum algorithms and quantum machine-learning models adjust circuit parameters θ to minimise a cost f(θ), which is an expectation value measured on hardware. Gradient-based optimisers need ∂f/∂θ. The obvious approach, finite differences with a tiny step, works badly on hardware: f is only known up to shot noise, and dividing a noisy difference by a tiny step amplifies that noise enormously. The parameter-shift rule avoids this. If a gate is G(θ) = exp(−iθG) and its generator G has only two eigenvalues ±r, then the derivative of any expectation value with respect to θ equals r[f(θ + s) − f(θ − s)] with s = π/(4r). For the usual single-qubit rotations RX, RY, RZ, r = 1/2 and the shift is π/2. The two shifted circuits are ordinary circuits that can run on the same hardware, and the formula is exact, not an approximation. Mitarai, Negoro, Kitagawa and Fujii used this ±π/2 insertion in their 2018 'quantum circuit learning' proposal; Schuld, Bergholm, Gogolin, Izaac and Killoran named and generalised it, noting that it covers gates with two-eigenvalue generators and that gates with more eigenvalues need other methods. When a parameter appears in several gates, each occurrence is shifted separately and the results summed.",
  technicalDefinition: "Let f(θ) = ⟨ψ|G†(θ) Q G(θ)|ψ⟩ with G(θ) = exp(−iθG) and spec(G) = {±r}. Then G(θ) = cos(rθ) I − i r⁻¹G sin(rθ), and Schuld et al. show ∂_θ f = r[f(θ + s) − f(θ − s)] with s = π/(4r) (their Eq. 14). For Pauli rotations exp(−iθσ/2), r = 1/2 and s = π/2, the case noted by Mitarai et al. Unlike the central difference [f(θ + Δ/2) − f(θ − Δ/2)]/Δ, which has bias O(Δ²) and, with N shots per term, variance ≈ 2σ²/(NΔ²), the shift rule is unbiased with variance r²[Var₊ + Var₋]/N, independent of any small step. For a gate whose generator has more than two distinct eigenvalues, such as the transmon cross-resonance-type example Schuld et al. give with four eigenvalues, the two-term rule does not apply directly; they discuss a linear-combination-of-unitaries approach. They also give shift rules for Gaussian gates in continuous-variable circuits.",
  analogy: "Finding the slope of a perfect sine wave. You do not need to measure two nearly identical points and divide by a tiny gap; because you know the curve is a sinusoid, two points a quarter-period either side give the slope exactly.",
  useCases: [
    "Training variational quantum eigensolver and QAOA circuits with gradient descent",
    "Computing gradients of quantum machine-learning models on hardware",
    "Automatic differentiation of hybrid quantum–classical programs in software frameworks",
    "Checking simulator gradients against hardware gradients for the same circuit",
  ],
  relatedTerms: [
    { slug: "expectation-value", term: "Expectation Value" },
    { slug: "variational-quantum-algorithm", term: "Variational Quantum Algorithm" },
    { slug: "variational-quantum-eigensolver", term: "Variational Quantum Eigensolver" },
    { slug: "ansatz", term: "Ansatz" },
    { slug: "barren-plateau", term: "Barren Plateau" },
    { slug: "shots", term: "Shots" },
    { slug: "qaoa", term: "QAOA" },
  ],
  misconceptions: [
    "The rule is not a finite difference with a large step. Finite differences approximate; the shift rule is exact for two-eigenvalue generators, as our check to 10⁻¹⁰ shows.",
    "Exact does not mean noise-free. On hardware each of the two terms carries shot noise; the rule only removes the approximation error and the small-step noise amplification.",
    "It does not apply unchanged to every gate. Schuld et al. note Pauli-based multi-qubit gates generally have more than two eigenvalues and need other strategies.",
    "The rule does not solve barren plateaus. If gradients are exponentially small, an exact estimator still needs exponentially many shots to resolve them.",
  ],
  comparison: [
    "Parameter shift vs finite difference: in our simulation with 1,000 shots per term, finite differences with step 0.01 had a standard deviation of 2.87 versus 0.017 for the shift rule.",
    "Parameter shift vs backpropagation: backpropagation reuses intermediate states, which hardware cannot store; the shift rule costs two circuit runs per parameter occurrence.",
    "Two-eigenvalue vs general gates: single-qubit rotations and gates like exp(−iθZ⊗Z/2) have two eigenvalues; gates with more need multi-term or other rules.",
    "Mitarai et al. vs Schuld et al.: the first used ±π/2 insertions for Pauli rotations; the second derived the general r and s = π/(4r) form and the continuous-variable version.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Rule", value: "∂f/∂θ = r[f(θ + s) − f(θ − s)], s = π/(4r), for generators with eigenvalues ±r" },
    { label: "Pauli rotations", value: "r = 1/2, s = π/2: ∂f = ½[f(θ + π/2) − f(θ − π/2)]" },
    { label: "Cost", value: "Two circuit evaluations per parameter occurrence" },
    { label: "Origins", value: "Mitarai et al. 2018 (quantum circuit learning); Schuld et al. 2019 (general form)" },
    { label: "Our noise test", value: "1,000 shots per term: shift rule SD 0.017 vs finite difference (step 0.01) SD 2.87" },
  ],
  article: [
    {
      h: "Why a sinusoid gives an exact rule",
      p: [
        "For a single-qubit rotation RY(θ) = exp(−iθY/2) applied to |0⟩, the expectation ⟨Z⟩ is cos θ. Its derivative is −sin θ, and ½[cos(θ + π/2) − cos(θ − π/2)] = ½[−sin θ − sin θ] = −sin θ. The identity holds for any expectation value that depends on θ through a single such gate, because that dependence is always of the form a + b cos θ + c sin θ.",
        "Schuld et al. state the general condition: the gate's generator has two eigenvalues ±r. Then G(θ) = cos(rθ) I − i r⁻¹ G sin(rθ), the expectation is a sinusoid of frequency 2r, and the derivative is r[f(θ + s) − f(θ − s)] with s = π/(4r). For Pauli rotations, r = 1/2 gives s = π/2, matching Mitarai et al.'s ±π/2 insertion.",
        "We checked this on a two-qubit circuit RY(a) on qubit 1, CNOT, RX(b) on qubit 2, with observable Z⊗Z + 0.5 I⊗Z at a = 0.7, b = 1.3. The shift rule gave ∂f/∂a = −0.0861637384 and ∂f/∂b = −1.3320431605; central differences with step 10⁻⁶ on the exact simulator agreed to about 10⁻¹⁰.",
      ],
      formula: [
        "∂f/∂θ = r [f(θ + s) − f(θ − s)],  s = π/(4r)",
        "Pauli rotation: ∂f/∂θ = ½ [f(θ + π/2) − f(θ − π/2)]",
      ],
    },
    {
      h: "Why not finite differences?",
      p: [
        "Schuld et al. point out that the high error of near-term devices can make finite-difference gradients unfeasible. The reason is arithmetic: each f value is estimated from shots with standard error σ/√N, and the difference is divided by the step Δ. A small Δ keeps the approximation error low but multiplies the shot noise by 1/Δ.",
        "We simulated estimating d⟨Z⟩/dθ at θ = 0.7 for RY(θ)|0⟩ (exact value −0.6442), with 1,000 shots per function evaluation, repeated 20,000 times. The shift rule averaged −0.6443 with standard deviation 0.0171, matching the formula ½√[(Var₊ + Var₋)/N] = 0.0171.",
        "Finite differences with step 0.5 had a small spread (0.059) but a biased mean of −0.638, since a finite step reproduces −sin θ · sin(Δ/2)/(Δ/2). Step 0.1 removed most of the bias but the standard deviation rose to 0.29; step 0.01 gave 2.87, useless for optimisation.",
      ],
      table: {
        head: ["Method (1,000 shots per term)", "Mean", "Standard deviation"],
        rows: [
          ["Parameter shift (±π/2)", "−0.6443", "0.017"],
          ["Finite difference, Δ = 0.5", "−0.6376", "0.059"],
          ["Finite difference, Δ = 0.1", "−0.6477", "0.289"],
          ["Finite difference, Δ = 0.01", "−0.6325", "2.866"],
        ],
        caption: "QuantumAtlas simulation with NumPy, 20,000 repetitions, 10 December 2026. Exact derivative −sin(0.7) = −0.6442.",
      },
    },
    {
      h: "Scope and cost",
      p: [
        "Each parameter needs two extra circuit runs, so a model with P parameters needs 2P shifted circuits per gradient, each with its own shots. If a parameter is shared by several gates, Schuld et al.'s product-rule recipe shifts each occurrence separately and sums the results, which multiplies the cost by the number of occurrences.",
        "Schuld et al. note that the gates native to Google's Xmon qubits, as described in Cirq's documentation, have generators with at most two eigenvalues, so the rule covers them. A transmon gate of the form exp(μ(σx⊗1 − b σz⊗σx + c 1⊗σx)) has four eigenvalues and does not fit the two-term rule; for such cases they discuss differentiating through a linear combination of unitaries.",
        "They also derive shift rules for Gaussian gates in continuous-variable photonic circuits, where a similar two-evaluation recipe applies.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Gradient of ⟨Z⟩ after RX(θ)",
      setup: "QuantumAtlas calculation. RX(θ)|0⟩ gives ⟨Z⟩ = cos θ. Take θ = π/3.",
      steps: [
        "f(θ + π/2) = cos(5π/6) = −0.866.",
        "f(θ − π/2) = cos(−π/6) = 0.866.",
        "∂f/∂θ = ½(−0.866 − 0.866) = −0.866.",
        "Exact: −sin(π/3) = −0.866.",
      ],
      result: "Two evaluations, exact derivative. QuantumAtlas calculation.",
    },
    {
      title: "Shots needed for a gradient of given accuracy",
      setup: "QuantumAtlas calculation. Shift-rule standard error ½√[(Var₊ + Var₋)/N] with Var ≤ 1 for ±1 observables.",
      steps: [
        "Worst case: SE ≤ ½√(2/N) = 1/√(2N).",
        "For SE = 0.01: N = 5,000 shots per shifted circuit, 10,000 per parameter.",
        "For a model with 50 parameters: 500,000 shots per gradient.",
        "With 200 gradient steps: 10⁸ shots in total.",
      ],
      result: "Exact gradients still carry a large shot budget. QuantumAtlas calculation; the 50 parameters and 200 steps are illustrative.",
    },
    {
      title: "Finding the shift for a different generator",
      setup: "QuantumAtlas calculation using s = π/(4r).",
      steps: [
        "Gate exp(−iθZ): generator Z with eigenvalues ±1, so r = 1.",
        "Shift s = π/4, and ∂f/∂θ = f(θ + π/4) − f(θ − π/4).",
        "Check on ⟨X⟩ after exp(−iθZ)|+⟩: f = cos 2θ; f(θ + π/4) − f(θ − π/4) = −2 sin 2θ, matching d/dθ cos 2θ.",
        "Gate exp(−iθZ/2): r = 1/2, back to s = π/2 with prefactor ½.",
      ],
      result: "The shift and prefactor scale with the generator's eigenvalues. QuantumAtlas calculation.",
    },
  ],
  practice: [
    {
      q: "What shift is used for RY(θ) = exp(−iθY/2)?",
      a: "±π/2, with prefactor ½.",
    },
    {
      q: "If f(θ + π/2) = 0.2 and f(θ − π/2) = 0.6 for a Pauli rotation, what is ∂f/∂θ?",
      a: "½(0.2 − 0.6) = −0.2.",
    },
    {
      q: "How many circuit runs does one gradient of a 30-parameter model need (each parameter used once)?",
      a: "60 shifted circuits, each with its own shots.",
    },
    {
      q: "Why does a finite difference with Δ = 0.01 perform badly on hardware?",
      a: "Shot noise in the two estimates is divided by 0.01, amplifying it about 100-fold.",
    },
    {
      q: "Can the two-term rule be used for a gate whose generator has four distinct eigenvalues?",
      a: "Not directly; Schuld et al. note such gates need other strategies.",
    },
  ],
  tryIt: [
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: expectation value", href: "/dictionary/expectation-value" },
  ],
  sources: [
    {
      label: "Mitarai, Negoro, Kitagawa and Fujii, Quantum Circuit Learning, arXiv:1803.00745",
      note: "arXiv abstract page and PDF opened 9 December 2026. Gradient of expectation values by inserting ±π/2 rotations.",
      href: "https://arxiv.org/abs/1803.00745",
    },
    {
      label: "Schuld, Bergholm, Gogolin, Izaac and Killoran, Evaluating analytic gradients on quantum hardware, arXiv:1811.11184",
      note: "arXiv abstract page and PDF opened 9 December 2026. General shift rule s = π/(4r), finite-difference discussion, Xmon gates, four-eigenvalue example, product rule, continuous-variable rules.",
      href: "https://arxiv.org/abs/1811.11184",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Two-qubit gradient check and shot-noise comparison of shift rule and finite differences computed with NumPy on 10 December 2026.",
    },
  ],
};
