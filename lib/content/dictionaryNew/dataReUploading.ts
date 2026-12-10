import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy/SciPy on 10 Dec 2026.
export const dataReUploading: DictionaryTerm = {
  slug: "data-re-uploading",
  term: "Data Re-uploading",
  shortDefinition: "A circuit design for quantum machine learning in which the classical input x is encoded not once but repeatedly, interleaved with trainable gates: U(θ_L, x)…U(θ₂, x)U(θ₁, x)|0⟩. Repetition lets even a single qubit represent complicated functions of x. Pérez-Salinas et al. showed in 2020 that a single-qubit classifier built this way is universal, and Schuld, Sweke and Meyer explained why: each repetition adds higher frequencies to the Fourier series the model can express.",
  category: "Algorithms",
  definition: "In a simple variational classifier the data are encoded once, at the start, and then processed by trainable gates. Pérez-Salinas, Cervera-Lierta, Gil-Fuster and Latorre pointed out that this is a severe limit: a single qubit has only two degrees of freedom, and quantum gates are linear, so encoding once cannot create a complicated decision boundary. Their remedy is to load the data again in every layer, alternating 'data re-uploading' with 'processing' rotations, much as a classical neural network feeds the input through many neurons. They argued by analogy with the universal approximation theorem that a single qubit with enough re-uploading layers is a universal classifier, and tested it in simulation. On a circle-classification task, accuracy rose from 50% with one layer (chance level) to 85% with two and 95% with ten. Adding qubits with entanglement improved results further. Schuld, Sweke and Meyer later gave the clean explanation: a quantum model with Pauli-rotation encodings is a partial Fourier series in x, and encoding x r times gives access to frequencies up to r. Re-uploading therefore buys expressive power with circuit depth instead of qubits.",
  technicalDefinition: "Single-qubit re-uploading model (Pérez-Salinas et al.): |ψ(x)⟩ = L(N)⋯L(1)|0⟩ with layers L(i) = U(φᵢ)U(x), or merged into one rotation U(θᵢ + wᵢ ∘ x) with trainable weights wᵢ and offsets θᵢ; the label is read from the fidelity with class target states (cost χ²_f) or a weighted version (χ²_wf). Fourier view (Schuld, Sweke and Meyer): with encodings S(x) = e^{−ixH}, f_θ(x) = Σ_{ω∈Ω} c_ω(θ) e^{iωx}, where Ω is the set of differences of sums of eigenvalues of H across the encoding gates. For H = σ/2 used r times, Ω = {−r, …, r}. Coefficients c_ω are set by the trainable blocks; a richer trainable part is needed to reach arbitrary coefficients.",
  analogy: "Asking someone to judge a painting by glancing at it once versus walking past it ten times, each time from a slightly different angle chosen by experience. Each look on its own is simple, but the series of looks, each informed by the last, builds a detailed judgement.",
  useCases: [
    "Building expressive classifiers with very few qubits",
    "Function fitting and regression with variational circuits",
    "Studying the link between circuit structure and the functions a model can learn",
    "Small demonstrations on NISQ hardware where qubits are scarce",
  ],
  relatedTerms: [
    { slug: "angle-encoding", term: "Angle Encoding" },
    { slug: "quantum-neural-network", term: "Quantum Neural Network" },
    { slug: "feature-map", term: "Feature Map" },
    { slug: "amplitude-encoding", term: "Amplitude Encoding" },
    { slug: "variational-quantum-algorithm", term: "Variational Quantum Algorithm" },
    { slug: "quantum-machine-learning", term: "Quantum Machine Learning" },
    { slug: "bloch-sphere", term: "Bloch Sphere" },
  ],
  misconceptions: [
    "Re-uploading does not copy data in the forbidden 'cloning' sense. Classical data can be loaded as often as you like; it is just a classical parameter of each gate.",
    "Universality is not efficiency. The universal-classifier argument says enough layers can fit any boundary, not that few layers suffice or that training will find the right parameters.",
    "A single-qubit re-uploading model is classically simulable. Its value is as a compact, expressive model and a teaching tool, not as a route to quantum advantage.",
    "More layers do not always improve test accuracy. In Pérez-Salinas et al.'s table, accuracy is not strictly increasing with depth (for example 0.90 at 4 layers and 0.89 at 5).",
  ],
  comparison: [
    "Re-uploading vs single encoding: one encoding gives frequencies {−1, 0, 1}; r encodings give {−r, …, r}.",
    "Sequential vs parallel repetition: Schuld, Sweke and Meyer show that encoding x r times in series on one qubit or in parallel on r qubits gives the same frequency spectrum.",
    "Re-uploading QNN vs classical neural network: both apply the input to many units; the QNN's units are rotations of a quantum state rather than non-linear neurons.",
    "Re-uploading vs amplitude encoding: re-uploading uses depth and few qubits; amplitude encoding uses log₂N qubits and a deep loading circuit once.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "Proposed", value: "Pérez-Salinas, Cervera-Lierta, Gil-Fuster and Latorre (Quantum, 2020)" },
    { label: "Claim", value: "A single qubit with enough re-uploading layers is a universal classifier" },
    { label: "Circle task (1 qubit, χ²_f)", value: "0.50 at 1 layer, 0.85 at 2, 0.90 at 4, 0.95 at 10" },
    { label: "Fourier view", value: "r encodings give frequencies up to r (Schuld, Sweke and Meyer)" },
    { label: "Our simulation", value: "Test accuracy 0.75 (1 layer) → 0.94 (6 layers) on the same circle task" },
  ],
  article: [
    {
      h: "Why one encoding is not enough",
      p: [
        "A single qubit's state is a point on the Bloch sphere, and a classifier can only split the sphere with a plane. If x is encoded once by a rotation, the trainable part can tilt that plane but cannot bend it. In terms of x, the decision function is a + b cos x + c sin x per input direction: a gentle wave, not an arbitrary shape.",
        "Pérez-Salinas et al. compare this with a classical neural network, where the input is fed to many neurons and the non-linear combination builds complexity. Their quantum analogue applies the data again in each layer: the state after layer i is rotated by an angle that depends on x and on that layer's trainable weights, so the trajectory on the sphere depends on x in an increasingly complicated way.",
        "Schuld, Sweke and Meyer made this precise. Each Pauli-rotation encoding of x multiplies the state by phases e^{±ix/2}. After r encodings, the measured expectation can contain e^{iωx} for any integer ω from −r to r. Depth in the encoding turns directly into frequency content.",
      ],
      formula: [
        "|ψ(x)⟩ = U(θ_L, x) ⋯ U(θ₂, x) U(θ₁, x) |0⟩",
        "f(x) = Σ_{ω=−r}^{r} c_ω e^{iωx}  (r encodings, H = σ/2)",
      ],
    },
    {
      h: "The circle benchmark: published and reproduced",
      p: [
        "Pérez-Salinas et al. sample points uniformly in the square [−1, 1]² and label them by whether they are inside a circle of radius √(2/π), chosen so the two classes have equal area and random guessing scores 50%. Their single-qubit classifier with the fidelity cost χ²_f scored 0.50 with one layer, 0.85 with two and three, 0.90 with four, 0.89 with five, 0.92 with six, 0.93 with eight and 0.95 with ten.",
        "We reproduced the idea with our own single-qubit model: each layer applies R_z(a + w₁x₁) R_y(b + w₂x₂) R_z(c), five trainable numbers per layer, trained on 200 random points with SciPy's L-BFGS-B (three random restarts) and tested on 4,000 fresh points. Test accuracy was 0.752 with one layer, 0.896 with two, 0.900 with three, 0.914 with four and 0.944 with six.",
        "Our one-layer result is above 0.5 because our layer encodes both coordinates into different rotation axes, which already gives a curved boundary; the paper's single-layer model encodes differently. The trend, a large jump from one to two layers and slower gains after, matches theirs.",
      ],
      table: {
        head: ["Layers", "Pérez-Salinas et al., 1 qubit, χ²_f", "QuantumAtlas simulation, test accuracy", "Our trainable parameters"],
        rows: [
          ["1", "0.50", "0.752", "5"],
          ["2", "0.85", "0.896", "10"],
          ["3", "0.85", "0.900", "15"],
          ["4", "0.90", "0.914", "20"],
          ["6", "0.92", "0.944", "30"],
          ["10", "0.95", "—", "—"],
        ],
        caption: "Published values from Table 1 of arXiv:1907.02085. QuantumAtlas values: our own single-qubit model and training, NumPy/SciPy, 10 December 2026. The two models differ, so compare trends, not exact numbers.",
      },
    },
    {
      h: "Frequency spectrum checked numerically",
      p: [
        "To see the Fourier picture directly, we built one-qubit models f(x) = ⟨Z⟩ with r copies of R_x(x) separated by fixed random unitaries and took the FFT over 64 points in [0, 2π).",
        "With r = 1 the only non-zero coefficients were at frequencies 0 and 1 (magnitudes 0.001 and 0.496). With r = 2 they appeared at 0, 1 and 2 (0.011, 0.374, 0.198). With r = 3, at 0 to 3 (0.284, 0.232, 0.258, 0.246). Nothing appeared above r.",
        "This is the mechanism behind re-uploading: each extra layer raises the highest frequency the model can use by one. Fitting a function with sharp features needs high frequencies, and therefore many re-uploading layers.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Highest frequency from a layer count",
      setup: "A model encodes x₁ with an R_y rotation in each of 6 layers. What is the highest frequency in x₁ it can represent?",
      steps: [
        "Each R_y(x₁) = e^{−ix₁Y/2} contributes eigenvalues ±½.",
        "Six encodings: sums range from −3 to +3, so frequency differences reach 6.",
        "Ω = {−6, …, 6}.",
      ],
      result: "Frequency 6 in x₁. If x₁ is scaled to [−1, 1], one full period of the highest component spans about 1.05 units.",
    },
    {
      title: "Chance level for the circle task",
      setup: "Why does the circle radius √(2/π) make random guessing score 50%?",
      steps: [
        "The square [−1, 1]² has area 4.",
        "A circle of radius r has area πr² = π × 2/π = 2.",
        "Inside and outside each cover half the area.",
      ],
      result: "Equal class sizes, so a classifier that guesses randomly scores 50%. The one-layer result of 0.50 in Pérez-Salinas et al. means it learned nothing useful.",
    },
    {
      title: "Parameter count versus a classical network",
      setup: "Our 4-layer single-qubit model has 20 parameters and reaches 0.914 test accuracy. How does that compare with a small classical network with one hidden layer of 4 neurons on 2 inputs?",
      steps: [
        "Hidden layer: 4 × (2 weights + 1 bias) = 12.",
        "Output: 4 weights + 1 bias = 5.",
        "Total: 17 parameters.",
      ],
      result: "Similar parameter counts. The re-uploading model is competitive in size on this toy task, but this says nothing about quantum advantage, since both are cheap to simulate.",
    },
  ],
  practice: [
    { q: "What is repeated in data re-uploading?", a: "The encoding of the classical input x, once per layer, interleaved with trainable gates." },
    { q: "How many frequencies does an r-fold encoding with H = σ/2 give?", a: "Integer frequencies from −r to r." },
    { q: "What did Pérez-Salinas et al. claim about a single qubit?", a: "That with enough re-uploading layers it is a universal quantum classifier." },
    { q: "Why is the one-layer circle accuracy 0.50 in their table?", a: "One encoding layer cannot represent the circular boundary, so the model performs at chance on balanced classes." },
    { q: "Does re-uploading violate the no-cloning theorem?", a: "No. The input is classical and can be reused freely as gate parameters." },
  ],
  tryIt: [
    { label: "Angle encoding", href: "/dictionary/angle-encoding" },
    { label: "Quantum neural networks", href: "/dictionary/quantum-neural-network" },
    { label: "Bloch sphere", href: "/dictionary/bloch-sphere" },
  ],
  sources: [
    {
      label: "Pérez-Salinas, Cervera-Lierta, Gil-Fuster and Latorre, Data re-uploading for a universal quantum classifier, arXiv:1907.02085",
      note: "arXiv abstract page and PDF opened 10 December 2026. Single-qubit universality argument, layer structure, circle problem with r = √(2/π), Table 1 accuracies.",
      href: "https://arxiv.org/abs/1907.02085",
    },
    {
      label: "Schuld, Sweke and Meyer, The effect of data encoding on the expressive power of variational quantum machine learning models, arXiv:2008.08605",
      note: "arXiv abstract page and PDF opened 10 December 2026. Partial Fourier series view; r repetitions in series or parallel give r frequencies.",
      href: "https://arxiv.org/abs/2008.08605",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Single-qubit re-uploading classifier trained on the circle task (1, 2, 3, 4 and 6 layers, 200 training and 4,000 test points) and FFT frequency check (1–3 encodings), computed with NumPy and SciPy on 10 December 2026. Simulation.",
    },
  ],
};
