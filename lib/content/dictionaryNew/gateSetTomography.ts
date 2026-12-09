import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const gateSetTomography: DictionaryTerm = {
  slug: "gate-set-tomography",
  term: "Gate Set Tomography",
  shortDefinition: "A characterisation protocol that reconstructs a device's gates, state preparation and measurement together, from the statistics of many circuits, without assuming any of them is already calibrated. Long repeated circuits amplify small errors, giving very precise estimates, but the result is only defined up to a 'gauge' transformation.",
  category: "Benchmarks & Metrics",
  definition: "Process tomography measures a gate by feeding it known input states and measuring the outputs with known measurements. On real hardware nothing is truly known: the input states and measurements are made with the same imperfect gates you are trying to measure. Gate set tomography (GST) accepts this. It treats the whole toolkit (the preparation, a set of gates and the measurement) as unknowns, runs a carefully designed list of circuits built from them, and fits all of them at once so that the predicted outcome probabilities match the data. Because circuits include the same short gate sequence repeated many times, a tiny over-rotation that would be invisible once becomes large after hundreds or thousands of repetitions, so GST can measure it very precisely. Two prices are paid. The number of circuits grows quickly with qubit number, so GST is mainly used for one and two qubits. And because only circuit outcomes are observed, certain changes of description (gauge transformations) leave all predictions unchanged, so some figures such as the fidelity of a single gate are not uniquely defined.",
  technicalDefinition: "Nielsen et al. (arXiv:2009.07301) describe GST as calibration-free: it estimates all operations in a gate set simultaneously and self-consistently. A gate set {ρ, E, G_1 … G_K} predicts p(circuit) = ⟨⟨E|G_(in)…G_(i1)|ρ⟩⟩ in superoperator form. Linear GST (LGST) uses short circuits F_i G F_j built from fiducials and solves linear equations, removing the pre-calibration problem but keeping process tomography's accuracy scaling. Long-sequence GST adds germ circuits g repeated so that their depth is about L = 1, 2, 4, 8, …; germs are chosen so that collectively they amplify every deviation from the target, giving Heisenberg-like O(1/L) precision. Estimates are found by maximum likelihood; Blume-Kohout et al. seed it with a χ² fit. Any invertible M maps (ρ, E, G) → (Mρ, EM⁻¹, MGM⁻¹) without changing predictions; gauge-invariant quantities include each gate's eigenvalues, and Nielsen et al. note almost every physical error cannot be removed by a gauge transformation. A model that fits poorly signals non-Markovian effects.",
  analogy: "Calibrating a set of rulers when you have no master ruler. You cannot measure any one ruler absolutely, but by laying them end to end in many combinations and checking which combinations agree, you can find each ruler's length relative to the others. Laying a ruler end to end a thousand times turns a hair's-width error into a visible one. What you cannot fix this way is the overall unit, which is the analogue of the gauge.",
  useCases: [
    "Debugging and improving single- and two-qubit gates by identifying specific error terms",
    "Certifying worst-case (diamond-norm) error bounds, as in Blume-Kohout et al.'s trapped-ion experiment",
    "Separating SPAM errors from gate errors self-consistently",
    "Detecting non-Markovian effects through poor goodness of fit",
  ],
  relatedTerms: [
    { slug: "quantum-process-tomography", term: "Quantum Process Tomography" },
    { slug: "quantum-state-tomography", term: "Quantum State Tomography" },
    { slug: "spam-errors", term: "SPAM Errors" },
    { slug: "randomized-benchmarking", term: "Randomized Benchmarking" },
    { slug: "pauli-transfer-matrix", term: "Pauli Transfer Matrix" },
    { slug: "coherent-error", term: "Coherent Error" },
    { slug: "non-markovian-noise", term: "Non-Markovian Noise" },
  ],
  misconceptions: [
    "GST does not report 'the' fidelity of a gate without further choices. Gate fidelities depend on the gauge; a gauge-fixing step chooses the description closest to the targets, and the reported numbers depend on that choice.",
    "Gauge freedom does not mean errors can be explained away. Nielsen et al. stress that gauge transformations cannot change a gate's eigenvalues, so stochastic errors that shrink them, and almost every physical error, remain visible.",
    "GST is not just process tomography with more data. Its key differences are that it is calibration-free and that long germ sequences give accuracy that improves as 1/L rather than as 1/√N.",
    "GST does not scale gracefully to many qubits. Nielsen et al.'s estimate is about 5,148 circuits for an ambitious one-qubit experiment and roughly 1.3 million for a direct two-qubit generalisation, before reduction techniques.",
  ],
  comparison: [
    "GST vs process tomography: process tomography assumes known preparations and measurements; GST estimates them with the gates (Nielsen et al. call process tomography's dependence on pre-calibrated fiducials a self-referentiality problem).",
    "GST vs randomized benchmarking: RB gives one average error rate, robust to SPAM, efficiently; GST gives a full, predictive model including coherent errors, at much higher cost. Blume-Kohout et al. note RB's error rate is not sensitive to all errors and cannot be compared directly with diamond-norm thresholds.",
    "LGST vs long-sequence GST: LGST uses short circuits and linear inversion; long-sequence GST adds repeated germs for Heisenberg-like precision.",
    "Fully parameterised vs TP vs CPTP models: adding trace-preservation and complete-positivity constraints reduces parameters and gauge freedom; CP is a non-linear inequality and harder to impose.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Origins", value: "Early versions around 2012–13 (Nielsen et al.)" },
    { label: "Key property", value: "Calibration-free: gates, preparation and measurement estimated together" },
    { label: "Precision", value: "O(1/L) from germs repeated to depth L = 1, 2, 4, …, up to 8192" },
    { label: "1-qubit experiment size", value: "6 fiducials × 6 × 11 germs × 13 lengths ≈ 5,148 circuits" },
    { label: "Trapped-ion result (Blume-Kohout et al.)", value: "Yb⁺ gates below diamond-norm threshold 6.7 × 10⁻⁴ with > 95% confidence" },
  ],
  article: [
    {
      h: "The self-referentiality problem",
      p: [
        "State tomography assumes known measurements; process tomography assumes known input states and measurements. Nielsen et al. call this self-referential: the fiducial states and measurements are produced with the very gates being characterised, so their errors leak into the result. Magesan et al. make the same complaint from the benchmarking side, calling the assumption of near-perfect preparation and measurement often unrealistic.",
        "GST's answer is to make everything a parameter. A gate set is a preparation |ρ⟩⟩, a measurement ⟨⟨E| and gates G_k, all written as superoperators. The probability of an outcome after any circuit is a product of these. GST chooses circuits so that the observed frequencies pin down all of them, relative to each other.",
      ],
      formula: [
        "p(E | circuit) = ⟨⟨E| G_(in) ⋯ G_(i2) G_(i1) |ρ⟩⟩",
        "Gauge: |ρ⟩⟩ → M|ρ⟩⟩,  ⟨⟨E| → ⟨⟨E|M⁻¹,  G_k → M G_k M⁻¹  leaves every p unchanged",
      ],
    },
    {
      h: "Fiducials, germs and long sequences",
      p: [
        "Linear GST uses short fiducial circuits before and after each gate, so that effectively a complete set of input states and measurements is created from the gate set itself. That removes the calibration problem but, as Nielsen et al. note, keeps the same accuracy-versus-effort scaling as process tomography.",
        "Long-sequence GST adds germs: short circuits that are repeated p times so that the total depth is about L. Each germ amplifies some set of deviations from the target by a factor of order L, and the germ set is chosen to amplify all of them together. Depths grow in powers of two, L = 1, 2, 4, 8, …, and all shorter circuits are kept as the experiment deepens. Nielsen et al. describe an ambitious one-qubit design with 6 fiducials, 11 germs and 13 lengths up to L = 8192, about 5,148 circuits, and estimate that a direct two-qubit generalisation would need roughly 1.3 × 10⁶, which is why they develop fiducial-pair reduction.",
      ],
      table: {
        head: ["Ingredient", "Role"],
        rows: [
          ["Fiducial circuits", "Prepare an informationally complete set of states and measurements from the gate set"],
          ["Germs", "Short circuits whose repetition amplifies specific deviations"],
          ["Lengths L = 1, 2, 4, …", "Grow amplification exponentially while keeping shorter data"],
          ["Maximum likelihood (Blume-Kohout et al. seed it with min-χ²)", "Fit the gate set to all circuit counts"],
          ["Gauge optimisation", "Choose, among equivalent gate sets, the one closest to the targets"],
          ["Goodness of fit", "Detect model violation (non-Markovianity)"],
        ],
        caption: "QuantumAtlas summary of the protocol described in Nielsen et al., arXiv:2009.07301.",
      },
    },
    {
      h: "Gauge freedom",
      p: [
        "Because only outcome probabilities are observed, any invertible transformation that is applied consistently to states, measurements and gates gives an equally good description. Nielsen et al. point out that these transformations do not change any circuit outcome, but they do change gate-by-gate quantities such as fidelities, and can even change whether a gate appears completely positive. A gauge-optimisation step therefore picks the equivalent gate set closest to the targets before reporting fidelities.",
        "The freedom is limited. Each gate's eigenvalues are gauge-invariant, and target gates are almost always unitary with unit-modulus eigenvalues, so errors that shrink eigenvalues cannot be hidden. Nielsen et al. state that almost every known physical error cannot be eliminated by a gauge transformation; even a tilt between the rotation axes of two gates can only be moved from one gate to the other.",
      ],
    },
    {
      h: "A landmark experiment",
      p: [
        "Blume-Kohout et al. at Sandia used GST over about a year to debug and improve single-qubit gates on a ¹⁷¹Yb⁺ ion in a surface-electrode trap. For the final gates they showed with more than 95% confidence that the diamond-norm error was below 6.7 × 10⁻⁴, a rigorous fault-tolerance threshold for general errors. They contrast this with randomized benchmarking, which reports a different error rate that is not sensitive to all errors. Their longest circuits reached L = 8192, and they report that analysis at that length took about 40 minutes on a laptop. They also give the coherent-error argument in a sentence: a rotation error θ repeated L times gives failure probability about L²θ², so a 10⁻³ rad error can cause a 1% failure after just 100 gates, whereas randomized circuits would need about 10⁴.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Why long sequences give Heisenberg-like precision",
      setup: "An X(π/2) gate over-rotates by ε = 10⁻³ rad. Apply it 4L times (ideally a multiple of 2π) to |0⟩ and compute P(1) for L = 1, 8, 64, 512, 4096.",
      steps: [
        "Net rotation error after 4L gates is 4Lε, so P(1) = sin²(2Lε).",
        "L = 1: 4.0 × 10⁻⁶. L = 8: 2.56 × 10⁻⁴. L = 64: 0.0163.",
        "L = 512: 0.730. L = 4096: 0.890 (the signal has wrapped past its maximum).",
        "Shot noise on a probability near 0.5 with 1,000 shots is about 0.016, independent of L.",
      ],
      result: "With fixed shots, the uncertainty in P(1) stays the same while the signal per unit ε grows with L, so the error bar on ε shrinks roughly as 1/L, not 1/√N. Very long sequences also wrap around, which is why GST keeps all shorter lengths to resolve the ambiguity. QuantumAtlas simulation with illustrative ε.",
    },
    {
      title: "Same predictions, different fidelity: a gauge transformation",
      setup: "Build Pauli transfer matrices for X(π/2) and Y(π/2) followed by 1% depolarising noise (Kraus weights 1 − 3p/4 and p/4). Apply a random TP gauge matrix M (3% perturbation of the identity block plus a small first column) to gates, state and measurement. Compare circuit probabilities and process fidelity of X(π/2) with its target.",
      steps: [
        "Circuit probabilities for x, xy, xxyy, yxyxx: 0.5, 0.5, 0.98030, 0.97550 in both descriptions, equal to 15 digits.",
        "Eigenvalues of G_x: {1, 0.99, ±0.99i} in both descriptions.",
        "Process fidelity: 0.99250 (original) vs 0.99227 (gauge-transformed); average fidelity 0.99500 vs 0.99485.",
      ],
      result: "Nothing observable changed, yet the per-gate infidelity moved by about 3%. A larger gauge change would move it more, which is why GST reports fidelities after an explicit gauge-optimisation step. QuantumAtlas simulation.",
    },
    {
      title: "Counting what GST can and cannot determine",
      setup: "Count parameters for a trace-preserving (TP) one-qubit gate set {G_x, G_y, ρ, two-outcome measurement}, and subtract the gauge.",
      steps: [
        "Each TP gate's 4 × 4 Pauli transfer matrix has a fixed first row: 12 free parameters. Two gates: 24.",
        "ρ with unit trace: 3. Measurement effect E (the other outcome is I − E): 4.",
        "TP gauge matrices M = [[1, 0], [v, A]]: 3 + 9 = 12 parameters.",
        "Gauge-invariant parameters: 24 + 3 + 4 − 12 = 19. Adding an idle gate: 31.",
      ],
      result: "Of 31 apparent numbers, 12 are pure description and 19 are physics. QuantumAtlas derivation; Nielsen et al. give the general counting rule in their Section 5.1.",
    },
  ],
  practice: [
    { q: "What does 'calibration-free' mean for GST?", a: "It does not assume pre-calibrated state preparations or measurements; it estimates all operations in the gate set together and self-consistently." },
    { q: "What is a germ?", a: "A short circuit that is repeated many times so that specific deviations from the target are amplified roughly in proportion to the depth L." },
    { q: "Why are gate eigenvalues useful in GST?", a: "They are invariant under gauge transformations, so errors that change them, such as stochastic shrinking, cannot be hidden by the choice of gauge." },
    { q: "How many circuits does Nielsen et al.'s ambitious one-qubit design use?", a: "About 6 × 6 × 11 × 13 = 5,148." },
    { q: "Using Blume-Kohout et al.'s argument, after how many repetitions does a 10⁻³ rad coherent error give a 1% failure probability?", a: "About L = 100, since L²θ² = (100 × 10⁻³)² = 10⁻²." },
  ],
  tryIt: [
    { label: "Tomography Lab", href: "/tomography-lab" },
    { label: "What tomography does not tell you (guide)", href: "/tomography-lab/what-tomography-does-not-tell-you" },
    { label: "Randomized Benchmarking Lab", href: "/randomized-benchmarking-lab" },
  ],
  sources: [
    { label: "E. Nielsen, J. K. Gamble, K. Rudinger, T. Scholten, K. Young, R. Blume-Kohout, “Gate Set Tomography”, arXiv:2009.07301", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the calibration-free framing, self-referentiality, LGST, germs and L = 1, 2, 4, …, the 5,148 and 1.3 × 10⁶ circuit counts, Heisenberg scaling, gauge freedom and its limits, and goodness of fit.", href: "https://arxiv.org/abs/2009.07301" },
    { label: "R. Blume-Kohout et al., “Demonstration of qubit operations below a rigorous fault tolerance threshold with gate set tomography”, arXiv:1605.07674", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the Yb⁺ experiment, the year of GST-guided improvement, the 6.7 × 10⁻⁴ diamond-norm threshold at > 95% confidence, L = 8192 and the 40-minute analysis, and the L²θ² example.", href: "https://arxiv.org/abs/1605.07674" },
    { label: "E. Magesan, J. M. Gambetta, J. Emerson, “Robust randomized benchmarking of quantum processes”, arXiv:1009.3639", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the criticism of process tomography's SPAM assumption.", href: "https://arxiv.org/abs/1009.3639" },
    { label: "QuantumAtlas calculation", note: "Long-sequence probabilities, the gauge-transformation demonstration and the parameter count computed with NumPy on 9 December 2026. The over-rotation, noise level and gauge matrix are illustrative." },
  ],
};
