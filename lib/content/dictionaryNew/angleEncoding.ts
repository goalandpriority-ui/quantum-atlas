import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026.
export const angleEncoding: DictionaryTerm = {
  slug: "angle-encoding",
  term: "Angle Encoding",
  shortDefinition: "A data-loading method that writes each classical feature xᵢ into a rotation angle of its own qubit, giving the product state ⊗ᵢ(cos xᵢ|0⟩ + sin xᵢ|1⟩). It needs one qubit per feature (or one per two features in the 'dense' variant) but only a single layer of single-qubit gates, which makes it practical on today's noisy hardware. A single encoding gives only simple, low-frequency functions of the data unless it is repeated.",
  category: "Algorithms",
  definition: "Angle encoding turns a feature vector x = (x₁, …, x_N) into a quantum state by rotating qubit i by an angle set by xᵢ. LaRose and Coyle define it with the rotation Uᵢ = [[cos xᵢ, −sin xᵢ], [sin xᵢ, cos xᵢ]] acting on |0⟩, giving ⊗ᵢ (cos xᵢ|0⟩ + sin xᵢ|1⟩), and note that it uses N qubits with a constant-depth circuit, which suits NISQ machines. Their 'dense angle encoding' also uses the relative phase to fit two features per qubit: cos(πx₁)|0⟩ + e^{2πix₂} sin(πx₁)|1⟩. The price of shallowness is expressiveness. The encoded state is a product state with no entanglement, the overlap of two encoded points factorises into a product of one-dimensional terms, and Schuld, Sweke and Meyer showed that a single Pauli-rotation encoding gives a model that is a Fourier series in x with only frequencies −1, 0 and +1 per feature. Richer functions need the encoding to be repeated, which leads to data re-uploading, or to be combined with entangling gates, as in feature maps. Because angles are periodic, feature scaling also matters: x and x + π give the same state up to a sign.",
  technicalDefinition: "E(x) = ⊗_{i=1}^{N} R(xᵢ)|0⟩ with R(x) = e^{−ixY} = [[cos x, −sin x], [sin x, cos x]], so |x⟩ = ⊗ᵢ(cos xᵢ|0⟩ + sin xᵢ|1⟩) (LaRose and Coyle, Eq. 14–15). Kernel: |⟨x|x'⟩|² = Πᵢ cos²(xᵢ − x'ᵢ). Dense angle encoding (their Definition 2): ⊗_{i=1}^{⌈N/2⌉} [cos(πx₂ᵢ₋₁)|0⟩ + e^{2πix₂ᵢ} sin(πx₂ᵢ₋₁)|1⟩]. Fourier view (Schuld, Sweke and Meyer): with encoding gates e^{−ixσ/2}, f(x) = ⟨M⟩ is a partial Fourier series with spectrum determined by the eigenvalues of the encoding generator; one encoding of each feature gives frequencies {−1, 0, 1}, and r repetitions give {−r, …, r}.",
  analogy: "Setting a row of dimmer switches, one per feature: each knob's position is the data value. It is quick to set up, but each knob only knows about its own value, so on its own the row can only express simple patterns.",
  useCases: [
    "Loading low-dimensional data into variational classifiers on NISQ hardware",
    "First layer of quantum neural networks and data re-uploading circuits",
    "Building block inside more complex feature maps that add entangling gates",
    "Teaching and benchmarking quantum machine-learning pipelines",
  ],
  relatedTerms: [
    { slug: "amplitude-encoding", term: "Amplitude Encoding" },
    { slug: "feature-map", term: "Feature Map" },
    { slug: "data-re-uploading", term: "Data Re-uploading" },
    { slug: "quantum-neural-network", term: "Quantum Neural Network" },
    { slug: "rotation-gate", term: "Rotation Gate" },
    { slug: "bloch-sphere", term: "Bloch Sphere" },
    { slug: "quantum-machine-learning", term: "Quantum Machine Learning" },
  ],
  misconceptions: [
    "Angle encoding does not create entanglement or any 'quantum advantage' on its own. The encoded state is a product state that a classical computer can describe with 2N numbers.",
    "More qubits does not mean more expressive. N qubits with one rotation each still only give frequency-1 functions of each feature.",
    "Raw feature values are not safe angles. Because angles are periodic, unscaled features (for example 0–100) wrap around and unrelated points can map to nearly identical states.",
    "Angle encoding is not the same as amplitude encoding. Angle encoding is shallow and qubit-hungry; amplitude encoding is qubit-cheap and gate-hungry.",
  ],
  comparison: [
    "Angle vs amplitude encoding: N qubits and depth 1, versus log₂N qubits and about 4N CNOTs for arbitrary data (Möttönen et al.).",
    "Angle vs dense angle encoding: one feature per qubit versus two (amplitude angle and relative phase), halving the qubit count.",
    "Single angle encoding vs re-uploading: one rotation per feature gives frequency 1; repeating it r times gives frequencies up to r (Schuld, Sweke and Meyer).",
    "Angle encoding vs ZZ feature map: the ZZ map adds products like (π − x₁)(π − x₂) on entangling gates, making a non-product state and a non-factorising kernel.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "State", value: "⊗ᵢ (cos xᵢ|0⟩ + sin xᵢ|1⟩)" },
    { label: "Resources", value: "N qubits, one layer of single-qubit rotations" },
    { label: "Dense variant", value: "Two features per qubit: angle and relative phase" },
    { label: "Kernel", value: "Πᵢ cos²(xᵢ − x'ᵢ)" },
    { label: "Fourier spectrum", value: "Frequencies {−1, 0, 1} per feature for one encoding" },
  ],
  article: [
    {
      h: "Encoding three features and comparing two points",
      p: [
        "Take a = (0.1, 0.7, 1.2) and b = (0.4, 0.2, 1.0), already scaled to radians. Angle encoding puts each on its own qubit: a becomes (cos 0.1|0⟩ + sin 0.1|1⟩) ⊗ (cos 0.7|0⟩ + sin 0.7|1⟩) ⊗ (cos 1.2|0⟩ + sin 1.2|1⟩), and likewise for b.",
        "The overlap factorises: ⟨a|b⟩ = Πᵢ (cos aᵢ cos bᵢ + sin aᵢ sin bᵢ) = Πᵢ cos(aᵢ − bᵢ). The differences are −0.3, 0.5 and 0.2, so |⟨a|b⟩|² = cos²(0.3) cos²(0.5) cos²(0.2) = 0.9127 × 0.7702 × 0.9605 = 0.6751. We computed the full 8-dimensional state vectors in NumPy and got the same 0.6751.",
        "That factorisation is both a strength and a limit. It means the kernel can be computed classically in O(N) time, so there is no quantum advantage from the encoding alone. It also means the kernel cannot capture interactions between features; those need entangling gates or repeated encoding.",
      ],
      formula: [
        "|x⟩ = ⊗ᵢ (cos xᵢ |0⟩ + sin xᵢ |1⟩)",
        "|⟨x|x'⟩|² = Πᵢ cos²(xᵢ − x'ᵢ)",
      ],
    },
    {
      h: "The dense variant and the role of scaling",
      p: [
        "LaRose and Coyle's dense angle encoding uses the relative phase as a second dial: x ↦ cos(πx₁)|0⟩ + e^{2πix₂} sin(πx₁)|1⟩, with features scaled to [0, 1]. Two features fit on one qubit, at the Bloch-sphere coordinates (polar angle 2πx₁, azimuth 2πx₂).",
        "The phase feature only matters when the qubit is in superposition. For a = (0.25, 0.10) and b = (0.25, 0.35), both points sit on the equator and their phases differ by 2π × 0.25 = π/2; we computed |⟨a|b⟩|² = 0.500. For a = (0.1, 0) and b = (0.3, 0), the overlap is cos²(0.2π) = 0.6545.",
        "Scaling decides what 'similar' means. Two raw features 0.2 and 0.9 encoded directly as angles give overlap cos²(0.7) = 0.585; if they are first multiplied by π (so [0, 1] maps to [0, π]), the overlap is cos²(0.7π) = 0.345. The same data look more or less alike depending on a preprocessing choice, and LaRose and Coyle show that different encodings also lead to different decision boundaries and different robustness to noise.",
      ],
    },
    {
      h: "Why one layer of angles is not enough",
      p: [
        "Schuld, Sweke and Meyer showed that any variational model of the form f(x) = ⟨0|U†(x, θ)MU(x, θ)|0⟩, where x enters through Pauli rotations, is a partial Fourier series in x. The available frequencies come from the eigenvalues of the encoding generator; for a single rotation e^{−ixσ/2} they are −1, 0 and +1.",
        "We checked this numerically. A one-qubit model with one R_x(x) encoding between random fixed unitaries had non-zero Fourier coefficients only at frequencies 0 and 1. With two encodings, 0 to 2; with three, 0 to 3.",
        "So a single angle-encoding layer, however good the trainable part, can only fit functions like a + b cos x + c sin x in each feature. That is the motivation for data re-uploading: repeating the encoding r times extends the spectrum to r frequencies.",
      ],
      table: {
        head: ["Encodings of x", "Non-zero frequencies found", "Function family"],
        rows: [
          ["1", "0, 1", "a + b cos x + c sin x"],
          ["2", "0, 1, 2", "Fourier series up to cos 2x, sin 2x"],
          ["3", "0, 1, 2, 3", "Fourier series up to cos 3x, sin 3x"],
        ],
        caption: "QuantumAtlas NumPy check, 10 December 2026: one-qubit model with R_x(x) encodings between Haar-random unitaries, 64-point FFT.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Encoding a single feature",
      setup: "Encode x = π/6 with R(x) = [[cos x, −sin x], [sin x, cos x]] acting on |0⟩. What is P(1)?",
      steps: [
        "State: cos(π/6)|0⟩ + sin(π/6)|1⟩ = 0.866|0⟩ + 0.5|1⟩.",
        "P(1) = 0.5² = 0.25.",
      ],
      result: "P(1) = 0.25. Note this convention uses angle x, not x/2; with R_y(θ) = e^{−iθY/2} the same state needs θ = 2x.",
    },
    {
      title: "Qubit budget",
      setup: "A dataset has 30 features. How many qubits for angle, dense angle and amplitude encoding?",
      steps: [
        "Angle: 30.",
        "Dense angle: ⌈30/2⌉ = 15.",
        "Amplitude: ⌈log₂30⌉ = 5 (pad to 32).",
      ],
      result: "30, 15 and 5 qubits, with circuit depth going the other way: 1, 1 and on the order of 100 CNOTs for amplitude encoding (Möttönen et al.'s formula gives 2⁷ − 24 = 104).",
    },
    {
      title: "Periodicity trap",
      setup: "Features 0.5 and 0.5 + π ≈ 3.642 are encoded directly as angles. What is their overlap?",
      steps: [
        "|⟨x|x'⟩|² = cos²(π) = 1.",
        "The two states differ only by a global sign.",
      ],
      result: "They are indistinguishable. Rescale features to a range shorter than π before encoding.",
    },
  ],
  practice: [
    { q: "How many qubits does plain angle encoding use for N features?", a: "N, one per feature." },
    { q: "Is an angle-encoded state entangled?", a: "No, it is a product state." },
    { q: "What is |⟨x|x'⟩|² for one-feature angle encoding with x − x' = π/3?", a: "cos²(π/3) = 0.25." },
    { q: "What frequencies can a model with one Pauli-rotation encoding of x represent?", a: "0 and ±1: a + b cos x + c sin x." },
    { q: "What does the dense angle encoding use as its second dial?", a: "The relative phase between |0⟩ and |1⟩." },
  ],
  tryIt: [
    { label: "Data re-uploading", href: "/dictionary/data-re-uploading" },
    { label: "Amplitude encoding", href: "/dictionary/amplitude-encoding" },
    { label: "Bloch sphere", href: "/dictionary/bloch-sphere" },
  ],
  sources: [
    {
      label: "LaRose and Coyle, Robust data encodings for quantum classifiers, arXiv:2003.01695",
      note: "arXiv abstract page and PDF opened 10 December 2026. Angle encoding (Eqs. 14–15), dense angle encoding (Definition 2), constant depth, effect of encodings on decision boundaries and robustness.",
      href: "https://arxiv.org/abs/2003.01695",
    },
    {
      label: "Schuld, Sweke and Meyer, The effect of data encoding on the expressive power of variational quantum machine learning models, arXiv:2008.08605",
      note: "arXiv abstract page and PDF opened 10 December 2026. Quantum models as partial Fourier series; r repetitions give r frequencies.",
      href: "https://arxiv.org/abs/2008.08605",
    },
    {
      label: "Möttönen et al., Transformation of quantum states using uniformly controlled rotations, arXiv:quant-ph/0407010",
      note: "arXiv abstract page and PDF opened 10 December 2026. CNOT count used in the qubit-budget comparison.",
      href: "https://arxiv.org/abs/quant-ph/0407010",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Angle and dense-angle kernels, scaling examples and the Fourier-spectrum check (1–3 encodings), computed with NumPy on 10 December 2026.",
    },
  ],
};
