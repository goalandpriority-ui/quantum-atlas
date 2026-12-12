import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 8 Dec 2026.
export const barrenPlateau: Partial<DictionaryTerm> = {
  lastUpdated: "December 12, 2026",
  article: [
    {
      h: "A landscape too flat to navigate",
      p: [
        "A barren plateau is a region of a variational algorithm's cost landscape where the gradient is exponentially small in the number of qubits. McClean and colleagues showed in 2018 that for sufficiently deep random parameterised circuits, the variance of each gradient component shrinks like 2⁻ⁿ (see the research page). With n = 50 qubits, typical gradients are around 10⁻⁸, far below what can be estimated with any feasible number of measurements. The optimiser sees noise, not a slope.",
        "This is not a problem of poor optimisers. Gradient-free methods fail too, because cost differences between nearby parameter settings are just as small. The cause is concentration of measure: in a space of dimension 2ⁿ, almost every random state gives nearly the same expectation value for a fixed observable.",
      ],
      formula: [
        "Var[∂C/∂θ] ∈ O(b⁻ⁿ),  b > 1  (often b = 2)",
        "Haar-random n-qubit state:  Var[⟨Z₁⟩] = 1/(2ⁿ + 1)",
        "shots to resolve a gradient of size σ:  N ≈ 1/σ²",
      ],
    },
    {
      h: "Sources of barren plateaus",
      table: {
        head: ["Source", "Mechanism", "Typical fix"],
        rows: [
          ["Expressive (deep random) ansatz", "Circuit approaches a random unitary", "Shallow or structured ansätze"],
          ["Global cost function", "Cost depends on all qubits at once (e.g. fidelity with a target)", "Local cost functions"],
          ["Entanglement", "Too much entanglement between visible and hidden qubits in learning models", "Limit entanglement, local structure"],
          ["Hardware noise", "Each noisy layer shrinks all expectation values towards zero", "Fewer layers, lower noise; mitigation does not remove it"],
          ["Encoding of data", "Some feature maps concentrate states", "Choose encodings carefully"],
        ],
        caption: "Global versus local costs: Cerezo et al. (2021). Noise-induced plateaus: Wang et al. (2021).",
      },
    },
    {
      h: "Mitigation strategies",
      list: [
        "Problem-inspired ansätze (UCC, Hamiltonian variational, QAOA) that do not behave like random circuits.",
        "Initialisation near the identity or near a known good state (for example Hartree–Fock), so the circuit starts away from the random regime.",
        "Layer-by-layer training, freezing earlier layers while new ones are added.",
        "Local cost functions that act on few qubits at a time.",
        "Warm starts from classical solutions.",
      ],
    },
    {
      h: "A deeper worry",
      p: [
        "Recent work suggests a trade-off: the structures that provably avoid barren plateaus tend to confine the problem to small subspaces, and Cerezo and colleagues argue in a 2023 preprint that many such cost functions may then be simulated classically once some data has been gathered from the quantum device. If true in general, variational algorithms would need a carefully chosen middle ground, or a warm start that the classical computer cannot reproduce, to offer an advantage. The question is still open.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "How small do gradients get?",
      setup: "Take gradient variance 2⁻ⁿ, so the typical gradient size is σ = 2^(−n/2).",
      steps: [
        "n = 10: σ ≈ 0.031",
        "n = 20: σ ≈ 0.00098",
        "n = 50: σ ≈ 3.0 × 10⁻⁸",
      ],
      result: "At 50 qubits, gradients are smaller than any realistic measurement can resolve.",
    },
    {
      title: "Shots needed to see the slope",
      setup: "To resolve a gradient of size σ from shot noise, roughly N ≈ 1/σ² = 2ⁿ shots are needed per gradient component.",
      steps: [
        "n = 20: about 10⁶ shots",
        "n = 50: about 1.1 × 10¹⁵ shots",
      ],
      result: "The first is expensive but possible; the second is not, which is why plateaus make large variational algorithms untrainable.",
    },
    {
      title: "Concentration for a random state",
      setup: "For a random n-qubit state, the variance of ⟨Z₁⟩ is 1/(2ⁿ + 1).",
      steps: [
        "n = 10: 1/1025 ≈ 9.8 × 10⁻⁴, typical |⟨Z₁⟩| ≈ 0.031",
        "n = 20: ≈ 9.5 × 10⁻⁷",
      ],
      result: "A random state gives almost exactly zero for any single-qubit observable. Deep random circuits produce such states, so the cost barely depends on the parameters.",
    },
    {
      title: "Noise flattens the landscape",
      setup: "Each layer of a noisy circuit keeps 99% of the signal. The circuit has 200 layers.",
      steps: [
        "Signal remaining: 0.99²⁰⁰ ≈ 0.134",
        "All cost differences and gradients shrink by the same factor",
      ],
      result: "Depth growing with qubit number makes this decay exponential in n: a noise-induced barren plateau, independent of the ansatz.",
    },
  ],
  practice: [
    { q: "Who first described barren plateaus in variational circuits?", a: "McClean et al., 2018." },
    { q: "Do gradient-free optimisers avoid barren plateaus?", a: "No. Cost differences are equally small." },
    { q: "What kind of cost function reduces the problem for shallow circuits?", a: "A local cost function, acting on few qubits." },
    { q: "With gradient variance 2⁻³⁰, roughly how many shots are needed per gradient component?", a: "About 2³⁰ ≈ 10⁹." },
    { q: "Can noise alone cause a barren plateau?", a: "Yes. Noise shrinks expectation values with depth, flattening the landscape." },
  ],
  tryIt: [
    { label: "VQE and QAOA Playground", href: "/vqe-qaoa-playground" },
    { label: "Guide: optimisers, local minima and shot noise", href: "/vqe-qaoa-playground/optimisers-local-minima-and-shot-noise" },
    { label: "Shot count calculator", href: "/calculators/shot-count-calculator" },
    { label: "Dictionary: ansatz", href: "/dictionary/ansatz" },
  ],
  sources: [
    { label: "M. Cerezo, A. Sone, T. Volkoff, L. Cincio and P. J. Coles, “Cost function dependent barren plateaus in shallow parametrized quantum circuits”, arXiv:2001.00550 (Nature Communications, 2021)", note: "Opened 12 Dec 2026. Global cost functions give exponentially vanishing gradients even for shallow circuits; local costs give at worst polynomially vanishing gradients at O(log n) depth.", href: "https://arxiv.org/abs/2001.00550" },
    { label: "S. Wang, E. Fontana, M. Cerezo, K. Sharma, A. Sone, L. Cincio and P. J. Coles, “Noise-induced barren plateaus in variational quantum algorithms”, arXiv:2007.14384 (Nature Communications, 2021)", note: "Opened 12 Dec 2026. Under local Pauli noise the gradient vanishes exponentially in n when ansatz depth grows linearly with n.", href: "https://arxiv.org/abs/2007.14384" },
    { label: "M. Cerezo, M. Larocca, D. García-Martín et al., “Does provable absence of barren plateaus imply classical simulability?”, arXiv:2312.09121 (preprint)", note: "Opened 12 Dec 2026. Argues that the structure used to avoid barren plateaus tends to confine the problem to small subspaces, so many such losses may be classically simulable once data is gathered from a quantum device; lists caveats.", href: "https://arxiv.org/abs/2312.09121" },
    { label: "J. R. McClean et al., “Barren plateaus in quantum neural network training landscapes” (2018)", note: "", href: "/research/mcclean-barren-plateaus-2018" },
    { label: "QuantumAtlas worked-example check", note: "Numbers recomputed in NumPy on 8 December 2026." },
  ],
};
