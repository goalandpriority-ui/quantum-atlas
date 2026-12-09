import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const quantumFisherInformation: DictionaryTerm = {
  slug: "quantum-fisher-information",
  term: "Quantum Fisher Information",
  shortDefinition: "A number H(λ) that says how much a quantum state can reveal about a parameter λ, maximised over every possible measurement. It sets the quantum Cramér–Rao bound: after M repetitions, no estimator can have variance below 1/(M H). For a pure state changed by exp(−iλG), H = 4 × the variance of G.",
  category: "Applications",
  definition: "Suppose a quantum state depends on a parameter you want to know: a phase, a magnetic field, a temperature. You choose a measurement, repeat it M times and estimate the parameter from the results. Classical statistics already tells you the best possible precision for a given measurement: the Fisher information F of the outcome probabilities sets the Cramér–Rao bound, variance ≥ 1/(M F). In the quantum case you also get to choose the measurement. The quantum Fisher information (QFI) is the Fisher information of the best measurement, and it depends only on how the state changes with the parameter. It is therefore the ultimate figure of merit for a quantum sensor: if the QFI is small, no measurement or data analysis can rescue the experiment. The QFI explains the standard quantum limit and the Heisenberg limit in a single formula. For N independent qubits it grows like N; for an entangled GHZ state it grows like N². It also tells you how noise hurts: a qubit whose Bloch vector has shrunk to length r has QFI r² for a phase. Paris's review gives practical formulas, including how many measurements are needed for a given relative error.",
  technicalDefinition: "For a family of states ρ_λ, the symmetric logarithmic derivative L_λ is defined by (L_λ ρ_λ + ρ_λ L_λ)/2 = ∂_λ ρ_λ. The Fisher information of any measurement satisfies F(λ) ≤ H(λ) = Tr[ρ_λ L_λ²], and the quantum Cramér–Rao bound is Var(λ) ≥ 1/(M H(λ)) (Paris, arXiv:0804.2981). In the eigenbasis ρ_λ = Σ ρ_n |ψ_n⟩⟨ψ_n|, H = 2 Σ_{n,m} |⟨ψ_m|∂_λ ρ_λ|ψ_n⟩|² / (ρ_n + ρ_m) over terms with ρ_n + ρ_m ≠ 0. For pure states H = 4[⟨∂_λψ|∂_λψ⟩ − |⟨∂_λψ|ψ⟩|²], which for a unitary family |ψ_λ⟩ = exp(−iλG)|ψ₀⟩ reduces to H = 4⟨ΔG²⟩. Paris defines the quantum signal-to-noise ratio Q_λ = λ² H(λ); reaching a 3σ (99.9%) confidence interval with relative error δ takes M_δ = 9/(δ² Q_λ) measurements.",
  analogy: "Testing how sensitive a map is to your position. If the landmarks on the map shift a lot when you move slightly, you can tell where you are precisely; if they barely change, you cannot, however carefully you look. The QFI measures how fast the quantum state 'shifts' as the parameter changes, in the best direction to look.",
  useCases: [
    "Finding the best possible precision of a quantum sensor before building the measurement",
    "Comparing probe states: product vs entangled, coherent vs squeezed",
    "Choosing the measurement basis that reaches the bound",
    "Giving an operational meaning to multipartite entanglement, an application area Paris lists in the review's introduction",
  ],
  relatedTerms: [
    { slug: "heisenberg-limit", term: "Heisenberg Limit" },
    { slug: "standard-quantum-limit", term: "Standard Quantum Limit" },
    { slug: "density-matrix", term: "Density Matrix" },
    { slug: "ghz-state", term: "GHZ State" },
    { slug: "trace-distance", term: "Trace Distance" },
    { slug: "quantum-sensing", term: "Quantum Sensing" },
    { slug: "bloch-sphere", term: "Bloch Sphere" },
  ],
  misconceptions: [
    "The QFI is not automatically achieved. It is the Fisher information of the optimal measurement; a poor choice can give much less. Our example shows measuring a qubit phase in the Z basis gives zero information.",
    "The bound is asymptotic. Paris notes that the Cramér–Rao bound is saturated asymptotically, for example by maximum-likelihood estimation; with few repetitions the actual error can be larger.",
    "QFI is not only about entanglement. A simple mixture p|0⟩⟨0| + (1 − p)|1⟩⟨1| has QFI 1/[p(1 − p)] for p, the classical Fisher information of a coin.",
    "The optimal measurement may depend on the unknown value. For mixed states in our qubit example, the best axis is perpendicular to the Bloch vector, which depends on the phase you are estimating; adaptive schemes are often needed.",
  ],
  comparison: [
    "Classical vs quantum Fisher information: F belongs to a fixed measurement's outcome distribution; H is the maximum of F over all measurements.",
    "QFI vs trace distance: both quantify distinguishability; the QFI is the local version, for infinitesimal changes in λ, and is the natural metric for parameter estimation.",
    "Pure vs mixed states: for pure unitary families H = 4⟨ΔG²⟩; mixing reduces it, for a qubit by the square of the Bloch-vector length.",
    "Product vs entangled probes: for G = Σ g_i the QFI is additive on product states (∝ N) but can reach N² on entangled states, the Heisenberg scaling.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Quantum Cramér–Rao bound", value: "Var(λ) ≥ 1/(M H(λ))" },
    { label: "Pure unitary family", value: "H = 4⟨ΔG²⟩" },
    { label: "Qubit phase, Bloch length r", value: "H = r² (QuantumAtlas calculation)" },
    { label: "N-qubit GHZ, G = Σ Z_i/2", value: "H = N² (QuantumAtlas calculation)" },
    { label: "Measurements for 3σ, relative error δ", value: "M_δ = 9/(δ² λ² H) (Paris)" },
  ],
  article: [
    {
      h: "From Fisher information to the quantum bound",
      p: [
        "Classical estimation starts with the probability p(x|λ) of each outcome x. The Fisher information F(λ) = Σ_x (∂_λ p)²/p measures how sharply those probabilities change with λ, and the Cramér–Rao inequality says the mean-square error of any unbiased estimator after M measurements is at least 1/(M F).",
        "In quantum mechanics p(x|λ) = Tr[Π_x ρ_λ] for a measurement {Π_x}. Paris introduces the symmetric logarithmic derivative L_λ and shows a chain of inequalities ending in F(λ) ≤ Tr[ρ_λ L_λ²] = H(λ). The bound depends only on the family of states, not on the measurement, so it is the ultimate limit.",
        "Measurements that reach H exist: Paris notes that the projectors onto the eigenvectors of L_λ do it. Because L_λ usually depends on λ, the optimal measurement often depends on the parameter itself, which is why practical schemes may need adaptive or two-step strategies.",
      ],
      formula: [
        "F(λ) = Σ_x [∂_λ p(x|λ)]² / p(x|λ)",
        "F(λ) ≤ H(λ) = Tr[ρ_λ L_λ²],   Var(λ) ≥ 1/(M H)",
        "Pure unitary family: H = 4 ⟨ΔG²⟩",
      ],
    },
    {
      h: "Worked formulas for qubits",
      p: [
        "Take a qubit on the equator of the Bloch sphere, rotated about z by an unknown phase φ. The generator is G = Z/2, whose variance in an equatorial pure state is 1/4, so H = 1. Measuring along any equatorial axis other than the state's own direction gives Fisher information 1, reaching the bound; measuring along z gives 0, because the z populations do not depend on φ. A measurement axis tilted 45° out of the equatorial plane gives 0.5.",
        "Now shrink the Bloch vector to length r, a dephased state. Our NumPy evaluation of the eigenbasis formula gives H = 0.81 for r = 0.9 and 0.25 for r = 0.5: H = r². The measurement along the axis perpendicular to the Bloch vector reaches it, but an axis 45° away gives only 0.68 for r = 0.9. For mixed states, the measurement must track the unknown phase.",
        "For N qubits with G = Σ Z_i/2, product states give H = N and GHZ states give H = N², which is the origin of the standard quantum limit and the Heisenberg limit.",
      ],
      table: {
        head: ["State / measurement", "Fisher information", "Comment"],
        rows: [
          ["Pure equatorial qubit, QFI", "1", "H = 4 × 1/4"],
          ["Measure along equator ⟂ state", "1", "Reaches the QFI"],
          ["Measure along z", "0", "Insensitive to φ"],
          ["Measure 45° above equator", "0.5", "Half the information"],
          ["Bloch length r = 0.9, QFI", "0.81", "H = r²"],
          ["r = 0.9, axis 45° from ⟂", "0.68", "Measurement must track φ"],
        ],
        caption: "QuantumAtlas calculation with NumPy.",
      },
    },
    {
      h: "How many measurements do you need?",
      p: [
        "Paris turns the QFI into a practical count. Define the quantum signal-to-noise ratio Q_λ = λ² H(λ). Using the Cramér–Rao bound, a 99.9% (3σ) confidence interval with relative error δ needs M_δ = 9/(δ² Q_λ) measurements, in the best case.",
        "If Q_λ is small, M_δ blows up: the parameter is hard to estimate however clever the measurement. Paris calls a parameter effectively estimable when Q_λ is large. This is a useful check before building an experiment.",
        "Paris also notes that the theory applies to quantities that are not observables at all, such as the purity of a state, the amount of entanglement, or a coupling constant: anything that can be written as a parameter of a family of states.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Checking the bound by simulation",
      setup: "QuantumAtlas simulation. Qubit phase φ = 1.0, measured along x, so p = (1 + cos φ)/2 and F = 1 = H. Repeat M = 1,000 measurements, estimate φ = arccos(2k/M − 1), and repeat the whole experiment 20,000 times.",
      steps: [
        "Cramér–Rao prediction: Var(φ) ≥ 1/(M H) = 10⁻³.",
        "Simulated variance × M = 0.999.",
        "The simple estimator saturates the quantum bound in this case.",
        "Measuring along z instead would give no information: the estimate would be pure noise.",
      ],
      result: "For a pure qubit, an equatorial measurement reaches the QFI. QuantumAtlas simulation.",
    },
    {
      title: "How dephasing reduces precision",
      setup: "QuantumAtlas calculation for a qubit phase with Bloch-vector length r, M = 10,000 repetitions.",
      steps: [
        "r = 1: H = 1, minimum error √(1/(10⁴ × 1)) = 0.0100 rad.",
        "r = 0.9: H = 0.81, error 0.0111 rad.",
        "r = 0.5: H = 0.25, error 0.0200 rad.",
        "To recover the r = 1 precision with r = 0.5 you need M = 40,000: dephasing to half the Bloch length costs a factor of 4 in time.",
      ],
      result: "Precision falls as 1/r and time cost rises as 1/r². QuantumAtlas calculation.",
    },
    {
      title: "Paris's measurement count",
      setup: "Estimate a phase λ = 0.5 rad with a probe of H = 1 to a relative error δ = 1% at 3σ confidence.",
      steps: [
        "Q_λ = λ² H = 0.25.",
        "M_δ = 9/(δ² Q) = 9/(10⁻⁴ × 0.25) = 360,000.",
        "With an N = 10 GHZ probe (H = 100): Q = 25, M_δ = 3,600.",
        "With N = 10 independent qubits measured together (H = 10): M_δ = 36,000.",
      ],
      result: "The QFI turns directly into an experiment's repetition budget. QuantumAtlas calculation using Paris's formula.",
    },
  ],
  practice: [
    {
      q: "A pure state evolves as exp(−iλG) with ⟨ΔG²⟩ = 2.5. What is H?",
      a: "H = 4 × 2.5 = 10.",
    },
    {
      q: "With H = 10 and M = 1,000, what is the smallest possible standard deviation of λ?",
      a: "√(1/(1000 × 10)) = 0.01.",
    },
    {
      q: "What is the QFI for estimating p in the mixture p|0⟩⟨0| + (1 − p)|1⟩⟨1| at p = 0.1?",
      a: "1/(0.1 × 0.9) ≈ 11.1.",
    },
    {
      q: "Why is measuring a qubit phase in the Z basis useless?",
      a: "Rotations about z do not change the Z populations, so the outcome distribution does not depend on the phase and the Fisher information is zero.",
    },
    {
      q: "A probe has Q_λ = 100. How many measurements give 1% relative error at 3σ?",
      a: "M = 9/(10⁻⁴ × 100) = 900.",
    },
  ],
  tryIt: [
    { label: "Quantum Metrology Lab", href: "/quantum-metrology-lab" },
    { label: "Bloch Sphere", href: "/bloch-sphere" },
    { label: "Density Matrix Lab", href: "/density-matrix-lab" },
  ],
  sources: [
    {
      label: "Paris, Quantum estimation for quantum technology, arXiv:0804.2981",
      note: "arXiv abstract page and PDF opened 9 December 2026. SLD definition, F ≤ H, quantum Cramér–Rao bound, eigenbasis formula, pure and unitary-family formulas, quantum SNR, M_δ = 9/(δ²Q), estimating non-observables.",
      href: "https://arxiv.org/abs/0804.2981",
    },
    {
      label: "Giovannetti, Lloyd and Maccone, Advances in quantum metrology, arXiv:1102.2318",
      note: "arXiv abstract page and PDF opened 9 December 2026. Use of the quantum Cramér–Rao bound for interferometric phase estimation and the Heisenberg bound.",
      href: "https://arxiv.org/abs/1102.2318",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Qubit Fisher information for several axes, mixed-state QFI via the eigenbasis formula, the Cramér–Rao simulation and measurement counts, computed with NumPy on 9 December 2026.",
    },
  ],
};
