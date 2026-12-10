import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026.
export const featureMap: DictionaryTerm = {
  slug: "feature-map",
  term: "Quantum Feature Map",
  shortDefinition: "A circuit U_Φ(x) that maps a classical data point x to a quantum state |Φ(x)⟩, so that the data are represented in the large Hilbert space of the qubits. The overlap |⟨Φ(x)|Φ(x')⟩|² then acts as a kernel, a similarity measure that a classical support vector machine can use. Feature maps with entangling, data-dependent gates, such as Havlíček et al.'s ZZ map, give kernels that are believed hard to compute classically, though that alone does not guarantee better learning.",
  category: "Algorithms",
  definition: "In classical machine learning, a feature map φ sends data into a higher-dimensional space where patterns become easier to separate, and a kernel κ(x, x') = ⟨φ(x), φ(x')⟩ lets an algorithm work in that space without writing it out. Schuld and Killoran pointed out in 2018 that loading data into a quantum state is exactly such a feature map, with the quantum Hilbert space as the feature space. Two ways to use it follow. In the kernel approach, the quantum computer only estimates the overlaps between pairs of encoded points, and a classical support vector machine does the rest. In the variational approach, a trainable circuit acts on |Φ(x)⟩ and a measurement gives the label. Havlíček and co-authors at IBM demonstrated both on two superconducting qubits in 2018–19, using a feature map that alternates Hadamard layers with diagonal gates carrying single features xᵢ and products (π − x₁)(π − x₂). They note that computing such overlaps exactly is #P-hard even for one diagonal layer, and conjecture that estimating them to additive error is hard for their two-layer circuit. On artificial data designed to be separable by this map, they reached 100% classification success on two of three test sets. Whether real data benefit is a separate question; a hard-to-compute kernel is not automatically a useful one.",
  technicalDefinition: "Havlíček et al.: 𝒰_Φ(x) = U_Φ(x) H^{⊗n} U_Φ(x) H^{⊗n} acting on |0⟩ⁿ, with U_Φ(x) = exp(i Σ_{S⊆[n]} φ_S(x) Π_{i∈S} Zᵢ). For n = 2 they use φ_{i}(x) = xᵢ and φ_{1,2}(x) = (π − x₁)(π − x₂) with x ∈ (0, 2π]². Kernel estimation: K(x, x') = |⟨Φ(x)|Φ(x')⟩|² = |⟨0ⁿ|𝒰_Φ†(x')𝒰_Φ(x)|0ⁿ⟩|², estimated as the frequency of the all-zeros outcome; the Gram matrix of any such kernel is positive semidefinite. Variational classifier: W(θ) with l layers and 2n(l + 1) parameters, label from the parity f = Z₁Z₂ with a bias b. Schuld and Killoran: κ(x, x') = ⟨φ(x)|φ(x')⟩ with φ: 𝒳 → ℋ; continuous-variable maps such as squeezing give infinite-dimensional feature spaces.",
  analogy: "Plotting points on paper that you then fold in a clever way. Points that looked tangled on the flat sheet may end up neatly on opposite sides after folding. The feature map is the folding; the kernel tells you how close two points ended up after it.",
  useCases: [
    "Quantum kernel estimation for support vector machines",
    "Input layer of variational quantum classifiers",
    "Studying which data structures quantum kernels can and cannot capture",
    "Benchmarks on small superconducting and trapped-ion devices",
  ],
  relatedTerms: [
    { slug: "angle-encoding", term: "Angle Encoding" },
    { slug: "amplitude-encoding", term: "Amplitude Encoding" },
    { slug: "quantum-machine-learning", term: "Quantum Machine Learning" },
    { slug: "quantum-neural-network", term: "Quantum Neural Network" },
    { slug: "data-re-uploading", term: "Data Re-uploading" },
    { slug: "dequantization", term: "Dequantization" },
    { slug: "hadamard-gate", term: "Hadamard Gate" },
  ],
  misconceptions: [
    "A big Hilbert space does not guarantee better learning. Havlíček et al.'s 100% results used artificial data built to suit their feature map.",
    "Hard to simulate is not the same as useful. A kernel can be classically intractable yet give poor generalisation on real data.",
    "The quantum computer does not train the support vector machine. In the kernel method it only estimates overlaps; training is classical.",
    "Kernel estimates are not exact. Each entry is estimated from a finite number of shots, so the Gram matrix carries statistical noise.",
  ],
  comparison: [
    "Feature map vs encoding: an encoding is any way to load data; a feature map is the same idea viewed as a map into a space where a kernel is computed.",
    "Quantum kernel method vs variational classifier: the kernel method estimates all pairwise overlaps and trains classically; the variational method trains circuit parameters directly.",
    "ZZ feature map vs angle encoding: angle encoding gives a product state and a kernel that factorises over features; the ZZ map entangles qubits and mixes features.",
    "Quantum vs classical kernels: classical kernels such as the Gaussian kernel are cheap and well understood; quantum kernels are proposed for cases where they capture structure classical ones cannot.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Kernel", value: "K(x, x') = |⟨Φ(x)|Φ(x')⟩|²" },
    { label: "ZZ feature map", value: "U_Φ H⊗ⁿ U_Φ H⊗ⁿ with φᵢ = xᵢ, φ₁₂ = (π − x₁)(π − x₂)" },
    { label: "Hardness", value: "Exact overlaps #P-hard for one diagonal layer; two-layer additive-error case conjectured hard" },
    { label: "IBM 2019 demo", value: "2 qubits; 100%, 100% and 94.75% success on three test sets (kernel method)" },
    { label: "Origin of the framing", value: "Schuld and Killoran, 2018: encoding = feature map into Hilbert space" },
  ],
  article: [
    {
      h: "From classical kernels to quantum feature maps",
      p: [
        "Schuld and Killoran's paper starts from a classical idea. A support vector machine looks for a hyperplane separating two classes. When none exists in the original space, one maps the data to a larger space where it might, and the 'kernel trick' means the algorithm only needs inner products κ(x, x') in that space, never the coordinates themselves.",
        "Their observation is that encoding x into a quantum state |φ(x)⟩ is a feature map, and the inner product ⟨φ(x)|φ(x')⟩ is a kernel. A quantum device can estimate it even when the feature space has 2ⁿ dimensions, or infinitely many in continuous-variable systems: their example is a squeezing-based map in an optical mode.",
        "That gives two designs. In the implicit (kernel) design, the device estimates a Gram matrix and a classical SVM is trained on it. In the explicit design, a variational circuit after the feature map acts as a linear classifier in Hilbert space.",
      ],
      formula: [
        "κ(x, x') = ⟨φ(x)|φ(x')⟩",
        "K(x, x') = |⟨0ⁿ| 𝒰_Φ†(x') 𝒰_Φ(x) |0ⁿ⟩|²",
      ],
    },
    {
      h: "The ZZ feature map, computed",
      p: [
        "Havlíček et al.'s two-qubit map applies H ⊗ H, then the diagonal gate exp(i[x₁Z₁ + x₂Z₂ + (π − x₁)(π − x₂)Z₁Z₂]), and repeats both steps once more. We built it in NumPy and computed the kernel for four points: A = (0.5, 1.0), B = (0.6, 1.0), C = (2.0, 4.0) and D = (5.0, 0.3).",
        "Nearby points A and B have kernel 0.964. A and C have 0.150, A and D 0.248, C and D 0.375. The 4 × 4 Gram matrix had eigenvalues 0.035, 0.619, 1.201 and 2.145, all positive, as any valid kernel matrix must be.",
        "Unlike angle encoding, this kernel does not factorise into one-dimensional pieces: the Z₁Z₂ term ties the features together through (π − x₁)(π − x₂). Havlíček et al. note that for a single diagonal layer the exact overlap is #P-hard to compute, though additive-error approximation is classically easy in that case; they conjecture that their two-layer version is hard even to approximate.",
      ],
      table: {
        head: ["", "A (0.5, 1.0)", "B (0.6, 1.0)", "C (2.0, 4.0)", "D (5.0, 0.3)"],
        rows: [
          ["A", "1.000", "0.964", "0.150", "0.248"],
          ["B", "0.964", "1.000", "0.128", "0.209"],
          ["C", "0.150", "0.128", "1.000", "0.375"],
          ["D", "0.248", "0.209", "0.375", "1.000"],
        ],
        caption: "QuantumAtlas exact state-vector calculation of Havlíček et al.'s two-qubit ZZ feature-map kernel, 10 December 2026. Hardware would estimate each entry from shots.",
      },
    },
    {
      h: "What the IBM experiment showed, and what it did not",
      p: [
        "Havlíček et al. generated artificial data in (0, 2π]² labelled by a random unitary combined with the parity Z₁Z₂ after their feature map, keeping only points with a separation gap of 0.3. They used 20 training points per label and ran both methods on two superconducting transmon qubits.",
        "The variational classifier was tested with depths l = 0 to 4, and improved with depth, reaching 100% success at l = 4 on the set shown. The kernel-estimation method gave 100% success on two data sets and 94.75% on the third.",
        "The data were constructed so that this feature map could separate them, which the authors state. The experiment therefore shows that the pipeline works on hardware, not that quantum kernels beat classical ones on natural data. Our dequantization entry covers results showing that some claimed quantum machine-learning advantages vanish against suitably equipped classical algorithms.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Estimating a kernel entry from shots",
      setup: "To estimate K(A, B) = 0.964, the circuit 𝒰_Φ†(B)𝒰_Φ(A) is run R times and the fraction of '00' outcomes is recorded. How large is the standard error for R = 1,000?",
      steps: [
        "Each shot is a Bernoulli trial with p = 0.964.",
        "Standard error = √(p(1 − p)/R) = √(0.964 × 0.036 / 1000).",
        "= √(3.47 × 10⁻⁵) ≈ 0.0059.",
      ],
      result: "About ±0.006. For m training points the Gram matrix needs m(m − 1)/2 such entries: 780 for m = 40, as in Havlíček et al.'s 20 points per label.",
    },
    {
      title: "Checking a kernel is valid",
      setup: "Why must every eigenvalue of a kernel Gram matrix be ≥ 0?",
      steps: [
        "K_ij = |⟨Φᵢ|Φⱼ⟩|² = ⟨Φᵢ ⊗ Φᵢ*|Φⱼ ⊗ Φⱼ*⟩ is an inner product of vectors.",
        "Any Gram matrix of inner products is positive semidefinite.",
        "Our four-point matrix had eigenvalues 0.035 to 2.145, all positive.",
      ],
      result: "Positive semidefinite, so it is a valid kernel for an SVM. Shot noise can push small eigenvalues slightly negative on hardware, which is usually repaired by projection.",
    },
    {
      title: "Counting variational parameters",
      setup: "Havlíček et al.'s classifier W(θ) has 2n(l + 1) parameters. How many for n = 2 and l = 4?",
      steps: [
        "2 × 2 × (4 + 1) = 20.",
        "Plus the bias b: 21 trainable numbers.",
      ],
      result: "21 parameters, small enough to train with a classical optimiser from shot-estimated costs.",
    },
  ],
  practice: [
    { q: "What does a quantum kernel method run on the quantum computer?", a: "Only the overlap (kernel) estimates between pairs of encoded points; training is classical." },
    { q: "Which product term appears in the two-qubit ZZ feature map?", a: "φ₁₂(x) = (π − x₁)(π − x₂), multiplying Z₁Z₂." },
    { q: "Why is a hard-to-compute kernel not automatically useful?", a: "Learning performance depends on whether the kernel matches the structure of the data, not on its computational hardness." },
    { q: "What test-set successes did the kernel method reach in Havlíček et al.?", a: "100%, 100% and 94.75% on three artificial data sets." },
    { q: "Who framed quantum encoding as a feature map into Hilbert space?", a: "Schuld and Killoran, 2018." },
  ],
  tryIt: [
    { label: "Angle encoding", href: "/dictionary/angle-encoding" },
    { label: "Quantum neural networks", href: "/dictionary/quantum-neural-network" },
    { label: "Dequantization", href: "/dictionary/dequantization" },
  ],
  sources: [
    {
      label: "Schuld and Killoran, Quantum machine learning in feature Hilbert spaces, arXiv:1803.07128",
      note: "arXiv abstract page and PDF opened 10 December 2026. Encoding as a feature map, quantum kernels, implicit and explicit approaches, squeezing feature map.",
      href: "https://arxiv.org/abs/1803.07128",
    },
    {
      label: "Havlíček et al., Supervised learning with quantum enhanced feature spaces, arXiv:1804.11326",
      note: "arXiv abstract page and PDF opened 10 December 2026. ZZ feature map definition, #P-hardness and conjecture, data with gap 0.3, 20 points per label, depths l = 0–4, 2n(l + 1) parameters, 100%/100%/94.75% kernel results.",
      href: "https://arxiv.org/abs/1804.11326",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Exact two-qubit ZZ feature-map kernel for four points, Gram-matrix eigenvalues and shot-noise estimate, computed with NumPy on 10 December 2026.",
    },
  ],
};
