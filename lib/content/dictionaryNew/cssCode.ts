import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const cssCode: DictionaryTerm = {
  slug: "css-code",
  term: "CSS Code (Calderbank–Shor–Steane Code)",
  shortDefinition: "A quantum stabilizer code whose checks split cleanly into all-X checks and all-Z checks, built from two classical linear codes; bit flips and phase flips are then detected and decoded separately. The Shor, Steane, surface, colour and most qLDPC codes are CSS codes.",
  category: "Error Correction",
  definition: "Classical coding theory had decades of good codes when quantum error correction began. Calderbank and Shor, and independently Steane, showed in 1996 how to turn pairs of classical codes into quantum codes. One classical code supplies Z-type checks that catch bit flips; the other supplies X-type checks that catch phase flips. The only requirement is that the two sets of checks commute, which in classical language means one code's dual must sit inside the other. The resulting quantum codes inherit the classical codes' decoders: bit-flip errors are decoded with one classical decoder, phase-flip errors with the other. Almost every code used in practice today is CSS, because separating X and Z makes syndrome circuits uniform, allows transversal CNOT gates between code blocks, and lets decoders be borrowed from classical coding theory.",
  technicalDefinition: "Given classical linear codes C₁ = [n, k₁] and C₂ = [n, k₂] with C₂^⊥ ⊆ C₁, the CSS code CSS(C₁, C₂) has Z-type stabilizers from the parity checks of C₁ (rows of H₁) and X-type stabilizers from the parity checks of C₂ (rows of H₂). Commutation requires H_X H_Zᵀ = 0 (mod 2). It encodes k = k₁ + k₂ − n logical qubits, and its distance is the smaller of two minimum weights: that of a codeword of C₁ not in C₂^⊥ (against X errors) and that of a codeword of C₂ not in C₁^⊥ (against Z errors). Codewords are |x + C₂^⊥⟩ = |C₂^⊥|^{−1/2} Σ_{y∈C₂^⊥} |x + y⟩ for x ∈ C₁. The transversal CNOT, applied qubit by qubit between two blocks of the same CSS code, is always a logical CNOT, because it maps X-type stabilizers to products of X-type stabilizers and Z-type to Z-type. Hypergraph products and other qLDPC constructions are CSS codes built from classical LDPC codes.",
  analogy: "A building with two independent alarm systems: motion sensors for intruders and smoke detectors for fire. Each system has its own control panel and its own repair crew, and they are wired so that neither sets off the other. A CSS code is a quantum memory with exactly this separation.",
  useCases: [
    "Building quantum codes from good classical codes",
    "Surface, colour, Steane and qLDPC codes used in hardware roadmaps",
    "Separate decoding of X and Z errors with classical decoders",
    "Transversal logical CNOT between code blocks",
  ],
  relatedTerms: [
    { slug: "stabilizer-code", term: "Stabilizer Code" },
    { slug: "steane-code", term: "Steane Code" },
    { slug: "surface-code", term: "Surface Code" },
    { slug: "qldpc-code", term: "qLDPC Code" },
    { slug: "five-qubit-code", term: "Five-Qubit Code" },
    { slug: "decoder", term: "Decoder" },
  ],
  misconceptions: [
    "Not every stabilizer code is CSS. The five-qubit code mixes X and Z in each check and cannot be rewritten as CSS.",
    "Separate decoding is not always optimal. Y errors create correlations between X and Z syndromes that separate decoders ignore.",
    "Any two classical codes do not make a CSS code. The dual-containment condition (commuting checks) must hold.",
    "CSS does not mean every gate is transversal. CNOT is always transversal between blocks, but H and S depend on the code.",
  ],
  comparison: [
    "CSS versus general stabilizer codes: CSS checks are pure X or pure Z; general stabilizer codes may mix them, sometimes achieving better parameters.",
    "CSS codes versus classical codes: a CSS code needs two classical codes satisfying a compatibility condition, one for each error type.",
    "Self-dual CSS codes (such as Steane) versus asymmetric CSS codes: self-dual codes use the same code for both error types and have transversal H; asymmetric codes can protect more against the commoner error, useful for biased noise.",
    "CSS versus subsystem codes: subsystem codes (such as Bacon–Shor) can also be CSS but add gauge degrees of freedom to simplify measurements.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Named after", value: "Calderbank, Shor and Steane (1996)" },
    { label: "Commutation condition", value: "H_X H_Zᵀ = 0 (mod 2)" },
    { label: "Logical qubits", value: "k = k₁ + k₂ − n" },
    { label: "Always transversal", value: "CNOT between two blocks" },
  ],
  article: [
    {
      h: "From two classical codes to one quantum code",
      p: [
        "A classical linear code is described by a parity-check matrix H: a bit string c is a codeword if H c = 0. For a CSS code, take one parity-check matrix as the pattern of Z-type checks and another as the pattern of X-type checks. An X error on some qubits changes the Z-type checks exactly as a bit flip changes classical parity checks, so the first classical decoder can locate it. Z errors are seen by the X-type checks and located by the second decoder.",
        "The two sets must commute: every X-type check must overlap every Z-type check on an even number of qubits, which is the matrix condition H_X H_Zᵀ = 0. The number of logical qubits is what is left after removing all independent checks: k = n − rank(H_X) − rank(H_Z). For the Steane code that is 7 − 3 − 3 = 1; for the 15-qubit quantum Hamming code it is 15 − 4 − 4 = 7.",
      ],
      formula: [
        "H_X H_Zᵀ = 0 (mod 2)",
        "k = n − rank H_X − rank H_Z = k₁ + k₂ − n",
        "Codeword: |x + C₂^⊥⟩ ∝ Σ_{y ∈ C₂^⊥} |x + y⟩",
        "Transversal CNOT: CNOT^⊗n = CNOT̄",
      ],
    },
    {
      h: "Familiar CSS codes",
      table: {
        head: ["Code", "[[n, k, d]]", "Classical ingredients"],
        rows: [
          ["Shor", "[[9, 1, 3]]", "Repetition codes (inner bit flip, outer phase flip)"],
          ["Steane", "[[7, 1, 3]]", "[7, 4, 3] Hamming code, used twice"],
          ["Quantum Hamming", "[[15, 7, 3]]", "[15, 11, 3] Hamming code, used twice"],
          ["Rotated surface code", "[[d², 1, d]]", "Local checks on a grid (a hypergraph product of repetition codes, up to rotation)"],
          ["Bivariate bicycle 'gross' code", "[[144, 12, 12]]", "Bivariate bicycle CSS code (Bravyi et al.)"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Checking the CSS condition for two codes",
      setup: "Verify H_X H_Zᵀ = 0 for the Shor code (H_X: two weight-6 rows; H_Z: six weight-2 rows) and for the 15-qubit Hamming parity-check matrix used for both X and Z.",
      steps: [
        "Shor: every weight-2 Z check sits inside one block and overlaps each X check on 0 or 2 qubits; H_X H_Zᵀ = 0, and k = 9 − 2 − 6 = 1",
        "Hamming-15: the 4 × 15 matrix whose columns are 1…15 in binary has H Hᵀ = 0 (mod 2), so it can be used for both types",
        "Quantum Hamming code: k = 15 − 4 − 4 = 7",
      ],
      result: "A single matrix multiplication modulo 2 tells whether a pair of classical codes makes a valid CSS code. The 15-qubit example shows that CSS codes can store several logical qubits at once at a much higher rate (7/15) than the Steane code (1/7).",
    },
    {
      title: "Transversal CNOT on two Steane blocks",
      setup: "Prepare the four logical basis states |0̄0̄⟩, |0̄1̄⟩, |1̄0̄⟩, |1̄1̄⟩ on two 7-qubit Steane blocks (14 qubits), apply CNOT from qubit i of block A to qubit i of block B for all i, and compare with the logical CNOT outputs.",
      steps: [
        "|0̄0̄⟩ → |0̄0̄⟩ and |0̄1̄⟩ → |0̄1̄⟩, overlap 1.000",
        "|1̄0̄⟩ → |1̄1̄⟩ and |1̄1̄⟩ → |1̄0̄⟩, overlap 1.000",
        "Each physical CNOT touches one qubit per block, so a single fault spreads to at most one qubit in each block",
      ],
      result: "Transversal CNOT is logical CNOT for every CSS code, not only Steane. That is one of the main practical reasons CSS codes dominate.",
    },
    {
      title: "What separate decoding ignores",
      setup: "Under depolarising noise with total error probability p = 0.3% per qubit, X, Y and Z each occur with probability 0.1%. How do the separate X and Z decoders see this?",
      steps: [
        "X-type component (X or Y): 0.2%; Z-type component (Z or Y): 0.2%",
        "Half of each component's errors (the Y errors, 0.1%) appear in both decoders at the same qubit",
        "Separate decoders treat the two as independent, missing that a Z syndrome at a qubit makes an X error there more likely",
      ],
      result: "Ignoring X–Z correlations costs some threshold and logical error performance under depolarising noise. Correlated decoders (for example matching with Y-aware weights or belief propagation over both syndromes) recover part of the loss.",
    },
    {
      title: "Rate versus distance in CSS families",
      setup: "Compare the encoding rate k/n of the Steane code, the quantum Hamming code and the rotated surface code at distance 3 and 11.",
      steps: [
        "Steane [[7, 1, 3]]: 0.14",
        "Quantum Hamming [[15, 7, 3]]: 0.47",
        "Rotated surface code d = 3: 1/9 = 0.11; d = 11: 1/121 = 0.008",
      ],
      result: "The surface code buys a growing distance and local checks at the cost of a vanishing rate. qLDPC CSS codes try to keep both a good rate and a growing distance, at the cost of long-range checks.",
    },
  ],
  practice: [
    { q: "What does CSS stand for?", a: "Calderbank–Shor–Steane." },
    { q: "What condition must the check matrices satisfy?", a: "H_X H_Zᵀ = 0 (mod 2)." },
    { q: "k for n = 15 with 4 X and 4 Z independent checks?", a: "7." },
    { q: "Is the five-qubit code CSS?", a: "No." },
    { q: "Which gate is always transversal between two blocks of a CSS code?", a: "CNOT." },
    { q: "Name three CSS codes.", a: "For example Shor, Steane and the surface code." },
  ],
  tryIt: [
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Surface Code Lab", href: "/surface-code-lab" },
    { label: "Dictionary: qLDPC code", href: "/dictionary/qldpc-code" },
    { label: "Dictionary: Steane code", href: "/dictionary/steane-code" },
  ],
  sources: [
    { label: "A. R. Calderbank and P. W. Shor, “Good quantum error-correcting codes exist”, arXiv:quant-ph/9512032 (DOI 10.1103/PhysRevA.54.1098)", note: "Opened 13 Dec 2026. Builds quantum codes that recover from arbitrary errors on any t of n qubits, with asymptotic rate k/n = 1 − 2H(2t/n).", href: "https://arxiv.org/abs/quant-ph/9512032" },
    { label: "A. M. Steane, “Multiple particle interference and quantum error correction”, arXiv:quant-ph/9601029 (DOI 10.1098/rspa.1996.0136)", note: "Opened 13 Dec 2026. Uses classical error-correcting codes to build quantum codes that recover from arbitrary decoherence of x qubits, at rates between 1 − 2H(2x/n) and 1 − 2H(x/n).", href: "https://arxiv.org/abs/quant-ph/9601029" },
    { label: "S. Bravyi, A. W. Cross, J. M. Gambetta, D. Maslov, P. Rall and T. J. Yoder, “High-threshold and low-overhead fault-tolerant quantum memory”, arXiv:2308.07915 (Nature, DOI 10.1038/s41586-024-07107-7)", note: "Opened 13 Dec 2026. Bivariate bicycle codes are CSS codes with check matrices H_X = [A|B] and H_Z = [Bᵀ|Aᵀ]; the [[144, 12, 12]] code is named as the most promising for near-term demonstrations, with a 0.8% threshold.", href: "https://arxiv.org/abs/2308.07915" },
    { label: "QuantumAtlas worked-example check", note: "CSS conditions, logical counts and the 14-qubit transversal CNOT computed in NumPy on 9 December 2026." },
  ],
};
