import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const coherentError: DictionaryTerm = {
  slug: "coherent-error",
  term: "Coherent Error",
  shortDefinition: "An error that is itself a unitary operation: the qubit is rotated by slightly the wrong angle or about slightly the wrong axis, the same way every time. Because repeated coherent errors add up in amplitude rather than probability, they can grow quadratically with circuit depth and make average-fidelity numbers look far better than worst-case behaviour.",
  category: "Hardware & Errors",
  definition: "Not all errors are random. If a π pulse is 1% too strong, every X gate over-rotates by the same small angle. If a qubit's frequency is slightly off, it picks up the same extra phase every microsecond. These are coherent errors: the actual operation is still unitary, just not the unitary you wanted. They are usually caused by miscalibration, drift, or unwanted always-on couplings between qubits. Their danger is that they add in amplitude. Two over-rotations of 0.01 rad make an over-rotation of 0.02 rad, and the error probability, which goes as the square of the angle, quadruples. Random (stochastic) errors such as depolarising noise only add in probability. Two circuits with the same average gate fidelity can therefore behave very differently once gates are repeated, and threshold theorems, which care about worst-case behaviour, can be much harder to meet than the average fidelity suggests.",
  technicalDefinition: "A coherent error channel is E(ρ) = VρV† for a unitary V ≠ I acting after (or before) the ideal gate. For a single qubit rotated by an unintended angle θ about some axis, the average gate infidelity is r = (2/3)sin²(θ/2), while the diamond-norm distance from the identity (half the diamond norm of the difference, in Kueng et al.'s convention) is D = |sin(θ/2)| = √(3r/2). Kueng, Long, Doherty and Flammia (arXiv:1510.05653) show that for unitary errors √((d+1)/d)·√r ≤ D ≤ √(d(d+1)r), whereas for Pauli (stochastic) noise D = (d+1)r/d. Coherent errors therefore make D scale as √r instead of r. Wallman and Emerson's randomized compiling (arXiv:1512.01098) inserts random single-qubit gates that average any noise into a stochastic Pauli channel with the same average error, removing the √r penalty.",
  analogy: "A rifle whose sight is slightly misaligned versus a shooter whose hands shake. The shaky shooter's misses scatter and partly cancel; over many shots the spread grows slowly. The misaligned sight sends every shot off in the same direction; walk a hundred steps further from the target and the miss grows a hundred times.",
  useCases: [
    "Explaining why an average gate fidelity does not certify fault-tolerant performance",
    "Choosing calibration experiments that repeat a gate to amplify a small systematic angle error",
    "Motivating randomized compiling and Pauli twirling, which convert coherent errors into stochastic ones",
    "Interpreting quadratic error growth with circuit depth in experiments",
  ],
  relatedTerms: [
    { slug: "qubit-calibration", term: "Qubit Calibration" },
    { slug: "pauli-errors", term: "Pauli Errors" },
    { slug: "depolarizing-channel", term: "Depolarizing Channel" },
    { slug: "gate-fidelity", term: "Gate Fidelity" },
    { slug: "randomized-benchmarking", term: "Randomized Benchmarking" },
    { slug: "threshold-theorem", term: "Threshold Theorem" },
    { slug: "crosstalk", term: "Crosstalk" },
    { slug: "gate-set-tomography", term: "Gate Set Tomography" },
  ],
  misconceptions: [
    "A coherent error is not 'harmless because it is reversible'. In principle it could be undone if known exactly; in practice it is unknown and it compounds.",
    "The same average fidelity does not mean the same risk. Kueng et al. show that worst-case error can be orders of magnitude larger than average error for calibration errors, but not for dephasing or depolarising noise.",
    "Randomized benchmarking does not see coherent errors 'as coherent'. Random Clifford sequences average them out, so RB reports the average error r and hides the √r worst-case behaviour.",
    "Coherent errors are not only over-rotations. Unwanted interactions with neighbouring qubits that are never fully switched off are coherent too.",
  ],
  comparison: [
    "Coherent vs stochastic (incoherent) error: coherent errors add amplitudes, so N repetitions of an angle error δ give error probability ∝ (Nδ)²; stochastic errors add probabilities, so the error grows ∝ N.",
    "Coherent error vs leakage: a coherent error stays inside the qubit subspace; leakage moves population out of it.",
    "Average infidelity r vs diamond distance D: equal up to a constant for Pauli noise; D ∝ √r for unitary errors (Kueng et al.).",
    "Randomized compiling vs better calibration: randomized compiling changes the error's form at almost no cost; calibration reduces its size. Both are used together.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Single-qubit unitary error", value: "r = (2/3)sin²(θ/2), D = |sin(θ/2)| = √(3r/2)" },
    { label: "Bounds (Kueng et al.)", value: "Unitary: √((d+1)/d)·√r ≤ D ≤ √(d(d+1)r)" },
    { label: "Two-qubit example (Sanders et al.)", value: "99% average fidelity only guarantees error rate below 45%" },
    { label: "Remedy (Wallman & Emerson)", value: "Randomized compiling tailors noise into stochastic Pauli errors with little or no overhead" },
    { label: "Growth with N repetitions", value: "Coherent: ∝ N²; stochastic: ∝ N (small-error regime)" },
  ],
  article: [
    {
      h: "Where coherent errors come from",
      p: [
        "Kueng et al. analyse a single-qubit gate driven by a control Hamiltonian J(t)σ_z. If the control deviates from its target by δJ that fluctuates from one use of the gate to the next, the result is dephasing, a stochastic error. If δJ takes the same fixed value every time, the result is a calibration error: the gate rotates by a fixed wrong angle. Wallman and Emerson describe coherent errors more generally as the typical result of imperfect control, as opposed to decoherence from the environment.",
        "In practice the sources include pulse amplitudes and durations that are slightly off, frequency offsets that produce an extra phase, and couplings to neighbouring qubits that are never fully switched off. All of them have the same structure: a deterministic unitary that is slightly wrong.",
      ],
    },
    {
      h: "Amplitudes add: quadratic growth",
      p: [
        "Repeat a rotation error θ N times and, if the errors are about the same axis, the result is a single rotation by Nθ. Its infidelity is (2/3)sin²(Nθ/2), roughly N² times the one-gate value while Nθ is small. A stochastic channel with the same single-gate error instead accumulates roughly N times the single-gate error. The two agree for one gate and drift apart quickly.",
        "This is not only bad news. The same amplification is why calibration experiments repeat a gate many times: a 0.01 rad error that is invisible in one gate becomes a large signal after 100 gates. It is also why gate set tomography uses long repeated sequences.",
      ],
      formula: [
        "Coherent: r_N = (2/3)·sin²(Nθ/2) ≈ N² · r_1",
        "Stochastic Pauli flip with probability q per gate: P_flip,N = [1 − (1 − 2q)^N]/2 ≈ N·q",
      ],
    },
    {
      h: "Average error vs worst-case error",
      p: [
        "Randomized benchmarking measures the average error r, the infidelity averaged over all input states. Threshold theorems are stated in terms of worst-case measures such as the diamond distance D. Kueng et al. show that for some noise, such as pure dephasing and depolarising noise, the two essentially coincide, but for calibration and detuning errors D scales as √r and can be orders of magnitude larger in the regime r ≪ 1. They conclude that it is coherent errors that cause the enormous mismatch between average and worst case.",
        "Sanders, Wallman and Sanders make the same point with numbers. Starting from the general bound on error rate in terms of average fidelity, they note that a two-qubit gate with 99% fidelity is only guaranteed to have an error rate below 45%, and give an explicit example with 99% fidelity and an error rate just under 13%. They introduce the Pauli distance, which measures how far the noise is from Pauli noise, as an extra figure that tightens the estimate.",
      ],
      table: {
        head: ["Noise type", "Diamond distance D in terms of r", "r = 10⁻⁴ (one qubit)"],
        rows: [
          ["Pauli / depolarising", "D = (d + 1)r/d = 1.5r", "1.5 × 10⁻⁴"],
          ["Unitary (lower bound)", "√((d + 1)/d)·√r", "1.22 × 10⁻²"],
          ["Unitary (upper bound)", "√(d(d + 1)r)", "2.45 × 10⁻²"],
        ],
        caption: "Bounds from Kueng et al. (arXiv:1510.05653); numerical values for d = 2 computed by QuantumAtlas.",
      },
    },
    {
      h: "Turning coherent errors into stochastic ones",
      p: [
        "Wallman and Emerson propose randomized compiling: insert independent random single-qubit gates into the circuit, and compensating gates later, so that the logical circuit is unchanged. They prove that this tailors the noise into stochastic Pauli errors, which can dramatically reduce the worst-case error, with little or no experimental overhead, and that the method is robust to the randomising gates themselves being slightly gate-dependent. They also note that the worst-case error of the tailored noise can then be measured directly with randomized benchmarking. The average error is not reduced; what changes is that errors no longer add coherently, so the worst case collapses towards the average.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "100 over-rotations vs 100 random flips",
      setup: "A gate over-rotates by θ = 0.01 rad. Compare N repetitions of this coherent error with a stochastic Pauli-X channel that has the same single-gate average error, for N = 1, 10, 100, 300.",
      steps: [
        "Single gate: r₁ = (2/3)sin²(0.005) = 1.67 × 10⁻⁵. The equivalent flip probability is q = sin²(0.005) = 2.5 × 10⁻⁵.",
        "Coherent, N = 10: (2/3)sin²(0.05) = 1.67 × 10⁻³. N = 100: (2/3)sin²(0.5) = 0.153. N = 300: (2/3)sin²(1.5) = 0.663.",
        "Stochastic, average infidelity (2/3)·[1 − (1 − 2q)^N]/2: N = 10: 1.67 × 10⁻⁴. N = 100: 1.66 × 10⁻³. N = 300: 4.96 × 10⁻³.",
      ],
      result: "After 100 gates the coherent error is about 90 times larger than the stochastic one with the same per-gate fidelity; after 300 gates the coherent circuit is mostly wrong while the stochastic one is still at 0.5%. QuantumAtlas calculation with illustrative θ.",
    },
    {
      title: "Same r, very different worst case",
      setup: "A single-qubit gate has measured average error r = 10⁻⁴. Compute the diamond distance if the error is depolarising, and if it is a pure rotation.",
      steps: [
        "Depolarising (Pauli) noise: D = (d + 1)r/d = 1.5 × 10⁻⁴.",
        "Rotation: solve (2/3)sin²(θ/2) = 10⁻⁴ → θ = 0.0245 rad. Then D = sin(θ/2) = 0.0122.",
        "Ratio: 0.0122 / 1.5 × 10⁻⁴ ≈ 82.",
      ],
      result: "The same benchmarking number corresponds to a worst-case error about 80 times larger when the error is coherent. Comparing the RB value directly to a threshold would be misleading in that case, which is the point of Kueng et al. QuantumAtlas calculation using their bounds.",
    },
    {
      title: "Checking the 45% figure",
      setup: "Sanders et al. say a two-qubit gate with 99% average fidelity is only guaranteed an error rate below 45%. Check this with the upper bound D ≤ √(d(d + 1)r).",
      steps: [
        "Two qubits: d = 4. Average infidelity r = 0.01.",
        "√(4 × 5 × 0.01) = √0.2 = 0.447.",
      ],
      result: "The bound gives 44.7%, matching the 45% statement. QuantumAtlas arithmetic.",
    },
  ],
  practice: [
    { q: "Why do coherent errors grow faster with depth than stochastic ones?", a: "They are rotations; repeated rotations about the same axis add their angles, and the error probability goes as the square of the total angle." },
    { q: "For a single-qubit rotation error with r = 10⁻⁶, what is the diamond distance?", a: "D = √(3r/2) = √(1.5 × 10⁻⁶) ≈ 1.2 × 10⁻³." },
    { q: "Name two noise types for which Kueng et al. say average and worst-case error essentially coincide.", a: "Pure dephasing and depolarising noise." },
    { q: "What does randomized compiling change: the size of the average error or its form?", a: "Its form. It tailors the noise into stochastic Pauli errors, so errors stop adding coherently and the worst case falls towards the average." },
    { q: "Why can randomized benchmarking not reveal whether an error is coherent?", a: "The random Clifford sequences twirl the noise, so RB measures only the average error r, which is the same for coherent and stochastic channels of equal fidelity." },
  ],
  tryIt: [
    { label: "Pulse Calibration Lab", href: "/pulse-calibration-lab" },
    { label: "Error amplification and pulse trains (guide)", href: "/pulse-calibration-lab/error-amplification-and-pulse-trains" },
    { label: "Quantum Noise Lab", href: "/quantum-noise-lab" },
  ],
  sources: [
    { label: "R. Kueng, D. M. Long, A. C. Doherty, S. T. Flammia, “Comparing Experiments to the Fault-Tolerance Threshold”, arXiv:1510.05653", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the J(t)σ_z dephasing and calibration model, the average vs worst-case bounds and the conclusion that coherent errors cause the mismatch.", href: "https://arxiv.org/abs/1510.05653" },
    { label: "Y. R. Sanders, J. J. Wallman, B. C. Sanders, “Bounding quantum gate error rate based on reported average fidelity”, arXiv:1501.04932", note: "arXiv abstract page and PDF opened 9 December 2026. Source of the 45% and 13% two-qubit examples and the Pauli distance.", href: "https://arxiv.org/abs/1501.04932" },
    { label: "J. J. Wallman, J. Emerson, “Noise tailoring for scalable quantum computation via randomized compiling”, arXiv:1512.01098", note: "arXiv abstract page and PDF opened 9 December 2026. Source of randomized compiling, its tailoring of noise into stochastic Pauli errors and its low overhead.", href: "https://arxiv.org/abs/1512.01098" },
    { label: "QuantumAtlas calculation", note: "Coherent vs stochastic accumulation and diamond-distance values computed with NumPy on 9 December 2026. θ = 0.01 rad and r = 10⁻⁴ are illustrative values." },
  ],
};
