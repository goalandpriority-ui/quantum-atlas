import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026.
export const amplitudeEncoding: DictionaryTerm = {
  slug: "amplitude-encoding",
  term: "Amplitude Encoding",
  shortDefinition: "A way of loading a classical vector x of N numbers into the amplitudes of a quantum state of only log₂N qubits: |x⟩ = Σᵢ (xᵢ/‖x‖)|i⟩. It is exponentially compact in qubits, but preparing an arbitrary such state needs a circuit whose gate count grows roughly in proportion to N, so the loading step can cancel any speedup unless the data has special structure or a fast loading device exists.",
  category: "Algorithms",
  definition: "Amplitude encoding, also called wavefunction encoding, writes the entries of a normalised vector into the amplitudes of a quantum state. A vector of N = 2ⁿ numbers needs only n qubits: (3, 4, 0, 12) fits into 2 qubits as (3|00⟩ + 4|01⟩ + 0|10⟩ + 12|11⟩)/13. LaRose and Coyle define it as |x⟩ = (1/‖x‖) Σᵢ xᵢ|i⟩ and contrast it with angle encodings, which use one qubit per feature but only a constant-depth circuit. The compactness is the attraction: many quantum linear-algebra and machine-learning proposals assume their input arrives this way. The cost is in the loading. Möttönen et al. showed that transforming any n-qubit state into any other can be done with 2ⁿ⁺² − 4n − 4 CNOT gates and 2ⁿ⁺² − 5 single-qubit rotations using uniformly controlled rotations, and noted a lower bound of about ¼(2ⁿ⁺¹ − 3n − 2) CNOTs for the worst case. Both scale like N, so for unstructured data the circuit is as long as the data. Two other practical limits follow: the norm ‖x‖ is lost and must be stored separately, and reading amplitudes back out takes many measurement shots.",
  technicalDefinition: "E: x ∈ ℝᴺ ↦ |x⟩ = ‖x‖⁻¹ Σ_{i=0}^{N−1} xᵢ|i⟩, n = ⌈log₂N⌉ (pad with zeros). For real non-negative amplitudes, a binary tree of R_y rotations suffices: at level ℓ, for each prefix k, rotate by θ = 2 arctan(‖right half‖ / ‖left half‖) controlled on the prefix; signs and complex phases add uniformly controlled R_z layers. Möttönen et al.: an arbitrary state-to-state transformation costs 2ⁿ⁺² − 4n − 4 CNOTs and 2ⁿ⁺² − 5 one-qubit rotations; worst-case lower bound ⌈¼(2ⁿ⁺¹ − 3n − 2)⌉ CNOTs. Inner products: ⟨x|x'⟩ = x·x'/(‖x‖‖x'‖), so amplitude-encoded states give a linear (cosine-similarity) kernel, |⟨x|x'⟩|² for the squared version.",
  analogy: "Packing a thousand-page book into a tiny box by writing each word in invisible ink at a microscopic size. The box is small, but writing it took as long as copying the book, and reading any one word back out needs many attempts.",
  useCases: [
    "Input format assumed by many quantum machine-learning proposals, as LaRose and Coyle note",
    "Compact data loading in quantum machine-learning classifiers and kernels",
    "Preparing specific known states (for example Gaussians or probability distributions) whose structure allows short circuits",
    "Benchmarking state-preparation circuits and compilers",
  ],
  relatedTerms: [
    { slug: "angle-encoding", term: "Angle Encoding" },
    { slug: "feature-map", term: "Feature Map" },
    { slug: "quantum-machine-learning", term: "Quantum Machine Learning" },
    { slug: "data-re-uploading", term: "Data Re-uploading" },
    { slug: "dequantization", term: "Dequantization" },
    { slug: "block-encoding", term: "Block Encoding" },
    { slug: "superposition", term: "Superposition" },
  ],
  misconceptions: [
    "Storing N numbers in log₂N qubits does not mean the quantum computer 'holds' them usefully. You cannot read them back efficiently: each measurement returns one index i with probability xᵢ²/‖x‖².",
    "Amplitude encoding is not free. For arbitrary data the preparation circuit has on the order of N gates, which can erase an exponential speedup in later steps.",
    "The vector's length is not encoded. Only the direction x/‖x‖ survives; the norm must be kept classically if it matters.",
    "Fewer qubits does not mean a smaller circuit. The qubit count grows as log₂N but, for arbitrary data, the gate count in Möttönen et al.'s construction grows as about 4N.",
  ],
  comparison: [
    "Amplitude vs angle encoding: amplitude uses log₂N qubits and a deep circuit; angle encoding uses N qubits (or N/2 with the dense variant) and a depth-1 circuit.",
    "Amplitude vs basis encoding: basis encoding stores a bit string as a computational basis state (one qubit per bit) and holds one data point at a time; amplitude encoding holds a whole real vector.",
    "Amplitude encoding vs block encoding: amplitude encoding loads a vector into a state; block encoding loads a matrix into a corner of a unitary.",
    "Amplitude-encoded kernel vs feature-map kernel: amplitude encoding gives the linear (cosine) kernel; feature maps such as the ZZ map give non-linear kernels.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Definition", value: "|x⟩ = Σ xᵢ|i⟩ / ‖x‖, N numbers in log₂N qubits" },
    { label: "General circuit cost", value: "2ⁿ⁺² − 4n − 4 CNOTs, 2ⁿ⁺² − 5 rotations (Möttönen et al.)" },
    { label: "At n = 20 (N ≈ 10⁶)", value: "4,194,220 CNOTs by that formula" },
    { label: "Lost information", value: "The norm ‖x‖ and, for real data, the overall sign" },
    { label: "Kernel", value: "⟨x|x'⟩ = cosine similarity of x and x'" },
  ],
  article: [
    {
      h: "Encoding (3, 4, 0, 12) on two qubits",
      p: [
        "The vector has norm √(9 + 16 + 0 + 144) = 13, so the target state is (0.2308, 0.3077, 0, 0.9231) on |00⟩, |01⟩, |10⟩, |11⟩. With all amplitudes real and non-negative, a tree of R_y rotations is enough.",
        "The first rotation, on qubit 1, splits weight between the first half (3, 4) and the second half (0, 12): their norms are 5 and 12, so θ₁ = 2 arctan(12/5) = 2.3520 rad. Conditioned on qubit 1 = 0, qubit 2 splits (3, 4): θ = 2 arctan(4/3) = 1.8546 rad. Conditioned on qubit 1 = 1, it splits (0, 12): θ = 2 arctan(12/0) = π.",
        "We multiplied out the three rotations in NumPy and got exactly (0.2308, 0.3077, 0, 0.9231). The same routine loaded (1, 2, …, 8) into three qubits with 7 rotation angles, again reproducing the normalised vector. Each controlled rotation must then be compiled into CNOTs and single-qubit gates, which is where Möttönen et al.'s counts come in.",
      ],
      formula: [
        "|x⟩ = (1/‖x‖) Σᵢ xᵢ |i⟩",
        "θ = 2 arctan(‖x_right‖ / ‖x_left‖) at each tree node",
        "N = 2ⁿ amplitudes need 2ⁿ − 1 tree angles",
      ],
    },
    {
      h: "How the loading cost grows",
      p: [
        "Möttönen et al. built general state transformations from uniformly controlled rotations: a rotation on one qubit whose angle depends on the state of k control qubits. Their circuit uses 2ⁿ⁺² − 4n − 4 CNOT gates and 2ⁿ⁺² − 5 one-qubit rotations for an arbitrary n-qubit transformation, and they quote a worst-case lower bound of ⌈¼(2ⁿ⁺¹ − 3n − 2)⌉ CNOTs.",
        "Evaluating these formulas shows the problem. For n = 3 the circuit needs 16 CNOTs; for n = 10 (N = 1,024 numbers) it needs 4,052; for n = 20 (about a million numbers) it needs 4,194,220. Even the lower bound at n = 20 is 524,273 CNOTs. The qubit count is tiny, but the gate count tracks N.",
        "Loading data from |0…0⟩ is a special case of this general transformation, so these counts are an upper bound for it; the lower bound shows that for worst-case data the cost cannot fall below a constant fraction of N. Our own R_y-tree example above needs 2ⁿ − 1 angles, again one per amplitude.",
      ],
      table: {
        head: ["Qubits n", "Amplitudes N", "CNOTs, Möttönen circuit", "Rotations", "CNOT lower bound"],
        rows: [
          ["2", "4", "4", "11", "0"],
          ["3", "8", "16", "27", "2"],
          ["10", "1,024", "4,052", "4,091", "504"],
          ["20", "1,048,576", "4,194,220", "4,194,299", "524,273"],
        ],
        caption: "Formulas from Möttönen et al. (arXiv:quant-ph/0407010), evaluated by QuantumAtlas on 10 December 2026.",
      },
    },
    {
      h: "What you get and what you lose",
      p: [
        "The overlap between two amplitude-encoded vectors is ⟨x|x'⟩ = x·x'/(‖x‖‖x'‖), the cosine similarity. A swap test or similar circuit estimates |⟨x|x'⟩|² from measurement statistics, so amplitude encoding naturally provides a linear kernel. Non-linear behaviour requires something more, such as a non-linear feature map or several copies of the state.",
        "Reading data back is expensive. Measuring in the computational basis returns index i with probability xᵢ²/‖x‖². To estimate a single amplitude to precision ε takes on the order of 1/ε² shots. This is why careful analyses treat the full pipeline, loading plus processing plus readout, when judging any claimed speedup.",
        "Our dequantization entry covers a related point: if a classical algorithm is given the same kind of sampling access that amplitude encoding assumes, some quantum machine-learning speedups disappear.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Measurement probabilities",
      setup: "The state encodes x = (3, 4, 0, 12). What are the outcome probabilities when measuring both qubits?",
      steps: [
        "Probabilities are xᵢ²/‖x‖² with ‖x‖² = 169.",
        "|00⟩: 9/169 = 0.053; |01⟩: 16/169 = 0.095; |10⟩: 0; |11⟩: 144/169 = 0.852.",
        "Sum: 1.000.",
      ],
      result: "Index 3 appears 85% of the time. To learn that x₀ = 3 to within 1% would need thousands of shots.",
    },
    {
      title: "Cosine similarity from states",
      setup: "x = (1, 0, 1, 0) and x' = (1, 1, 0, 0). What is ⟨x|x'⟩?",
      steps: [
        "x·x' = 1.",
        "‖x‖ = ‖x'‖ = √2.",
        "⟨x|x'⟩ = 1/2; |⟨x|x'⟩|² = 1/4.",
      ],
      result: "A swap test would report overlap 0.25, the squared cosine similarity. No non-linear structure appears.",
    },
    {
      title: "Qubits vs gates for a 1-megapixel image",
      setup: "A greyscale image of 2²⁰ pixels is to be amplitude-encoded with the general Möttönen circuit.",
      steps: [
        "Qubits: n = 20.",
        "CNOTs: 2²² − 80 − 4 = 4,194,220.",
        "At an illustrative 99.9% two-qubit gate fidelity, the chance of no CNOT error is 0.999^4,194,220 ≈ e^{−4,196}, effectively zero.",
      ],
      result: "Twenty qubits but four million noisy gates: unstructured amplitude encoding is far out of reach on non-error-corrected hardware.",
    },
  ],
  practice: [
    { q: "How many qubits does amplitude encoding need for 512 numbers?", a: "9, since 2⁹ = 512." },
    { q: "What part of the original vector is lost?", a: "Its norm ‖x‖ (and a global sign or phase)." },
    { q: "How many CNOTs does Möttönen et al.'s circuit use for n = 4?", a: "2⁶ − 16 − 4 = 44." },
    { q: "What kernel does amplitude encoding give directly?", a: "The linear kernel: cosine similarity, or its square." },
    { q: "Why can loading cancel a quantum speedup?", a: "For arbitrary data the preparation circuit needs on the order of N gates, as many as reading the data classically." },
  ],
  tryIt: [
    { label: "Angle encoding: the shallow alternative", href: "/dictionary/angle-encoding" },
    { label: "Feature maps and quantum kernels", href: "/dictionary/feature-map" },
    { label: "Dequantization", href: "/dictionary/dequantization" },
  ],
  sources: [
    {
      label: "Möttönen, Vartiainen, Bergholm and Salomaa, Transformation of quantum states using uniformly controlled rotations, arXiv:quant-ph/0407010",
      note: "arXiv abstract page and PDF opened 10 December 2026. CNOT and rotation counts 2ⁿ⁺² − 4n − 4 and 2ⁿ⁺² − 5, worst-case lower bound.",
      href: "https://arxiv.org/abs/quant-ph/0407010",
    },
    {
      label: "LaRose and Coyle, Robust data encodings for quantum classifiers, arXiv:2003.01695",
      note: "arXiv abstract page and PDF opened 10 December 2026. Definition of wavefunction (amplitude) encoding and comparison with angle and dense angle encodings.",
      href: "https://arxiv.org/abs/2003.01695",
    },
    {
      label: "QuantumAtlas calculation",
      note: "R_y-tree preparation of (3, 4, 0, 12) and (1, …, 8) checked by multiplying out the circuit, evaluation of Möttönen et al.'s formulas, probabilities and overlaps, computed with NumPy on 10 December 2026.",
    },
  ],
};
