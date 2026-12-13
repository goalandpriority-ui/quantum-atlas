import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const steaneCode: DictionaryTerm = {
  slug: "steane-code",
  term: "Steane Code",
  shortDefinition: "A seven-qubit code (Andrew Steane, 1996) built from the classical [7, 4] Hamming code; it corrects any single-qubit error, and every Clifford gate (H, S, CNOT) can be applied transversally, one physical gate per qubit, which made it the workhorse of early fault-tolerance theory.",
  category: "Error Correction",
  definition: "The Steane code takes a famous classical code, the Hamming code that corrects one flipped bit in seven, and uses it twice: once in the usual basis to catch bit flips and once in the Hadamard-rotated basis to catch phase flips. The result stores one logical qubit in seven physical qubits with distance 3. Its standout property is that many logical gates are trivial to apply. Applying a Hadamard to every one of the seven qubits performs a logical Hadamard; applying CNOTs pairwise between two code blocks performs a logical CNOT; S on every qubit gives a logical S†. Because each physical gate touches only one qubit per block, a single fault cannot spread into two errors in the same block. This 'transversal' structure is what fault tolerance needs, and it made the Steane code the standard example in the threshold proofs of the late 1990s. It is also the smallest member of the two-dimensional colour codes.",
  technicalDefinition: "The Steane code is the [[7, 1, 3]] CSS code built with C₁ = C₂ = the [7, 4, 3] Hamming code, whose dual [7, 3, 4] code is contained in it. With the Hamming parity-check matrix H (rows 0001111, 0110011, 1010101), the stabilizers are three X-type and three Z-type generators with the supports of the rows of H. |0̄⟩ is the uniform superposition of the 8 even-weight Hamming codewords (the dual code), each with amplitude 1/√8; |1̄⟩ is the uniform superposition of the 8 odd-weight codewords. Logical operators X̄ = X^⊗7 and Z̄ = Z^⊗7, with weight-3 representatives. Transversal gates: H^⊗7 = H̄, S^⊗7 = S̄† (equivalently (S†)^⊗7 = S̄), CNOT^⊗7 between blocks = CNOT̄. T^⊗7 is not a logical gate: it takes states out of the code space, consistent with the Eastin–Knill theorem that no code has a universal transversal gate set (Eastin and Knill).",
  analogy: "A seven-seat committee where each member's vote can be checked by three overlapping sub-committees. Any single dishonest member is identified by which sub-committees report trouble, and the arrangement works the same whether the trouble is a changed vote (bit flip) or a changed sign on the vote (phase flip).",
  useCases: [
    "Textbook model of fault-tolerant computation with transversal gates",
    "Steane-style syndrome extraction with encoded ancilla blocks",
    "Small logical-qubit demonstrations on trapped ions and neutral atoms",
    "Smallest example of a 2D colour code",
  ],
  relatedTerms: [
    { slug: "css-code", term: "CSS Code" },
    { slug: "color-code", term: "Colour Code" },
    { slug: "shor-code", term: "Shor Code" },
    { slug: "five-qubit-code", term: "Five-Qubit Code" },
    { slug: "fault-tolerance", term: "Fault Tolerance" },
    { slug: "magic-state-distillation", term: "Magic State Distillation" },
  ],
  misconceptions: [
    "Transversal does not mean every gate is easy. T is not transversal in the Steane code; it must be supplied by magic states or other methods.",
    "S on every qubit is not logical S. It implements S†, so the physical gate is S† on every qubit to get logical S.",
    "The Steane code is not the smallest distance-3 code. The five-qubit code uses fewer qubits but lacks the CSS structure and transversal Cliffords.",
    "Seven qubits are not enough in practice. Fault-tolerant syndrome extraction needs extra ancilla qubits or flag qubits.",
  ],
  comparison: [
    "Steane versus Shor code: 7 against 9 qubits, both distance 3 and CSS; Steane has transversal H and S.",
    "Steane versus five-qubit code: the five-qubit code saves two qubits but has weight-4 mixed checks and no transversal H.",
    "Steane versus surface code: the Steane code has transversal Cliffords but does not scale its distance without concatenation; the surface code scales on a 2D grid but needs lattice surgery for logical gates.",
    "Steane versus colour codes: the Steane code is the distance-3 triangular colour code; larger colour codes keep its transversal Clifford gates.",
  ],
  lastUpdated: "December 13, 2026",
  keyFacts: [
    { label: "Parameters", value: "[[7, 1, 3]]" },
    { label: "Built from", value: "[7, 4, 3] Hamming code (twice)" },
    { label: "Transversal gates", value: "H, S (as S̄†), CNOT" },
    { label: "Not transversal", value: "T (leaves the code space)" },
  ],
  article: [
    {
      h: "Why the Hamming code works twice",
      p: [
        "The Hamming code's parity checks are three rows of a 3 × 7 matrix whose columns are the numbers 1 to 7 in binary. A single flipped bit at position j makes the three checks read out j in binary. Using the same three rows as Z-type checks catches bit flips; using them as X-type checks catches phase flips. The two sets commute because every pair of rows overlaps on an even number of positions (the matrix H Hᵀ is zero modulo 2), which is the condition for building a CSS code from a classical code and its dual.",
        "The codewords make the transversal Hadamard visible. |0̄⟩ is an equal superposition of the 8 even-weight Hamming codewords; |1̄⟩ is the superposition of the 8 odd-weight ones. Applying H to all seven qubits maps an equal superposition over a classical code to an equal superposition over its dual code, and here that turns |0̄⟩ into |+̄⟩ = (|0̄⟩ + |1̄⟩)/√2. The NumPy check below confirms that H^⊗7 acts on the code space as the 2 × 2 Hadamard.",
      ],
      formula: [
        "H = [0001111; 0110011; 1010101],   H Hᵀ = 0 (mod 2)",
        "|0̄⟩ = (1/√8) Σ_{even-weight codewords c} |c⟩",
        "H^⊗7 = H̄,   S^⊗7 = S̄†,   CNOT^⊗7 = CNOT̄",
      ],
    },
    {
      h: "Syndrome extraction options",
      table: {
        head: ["Method", "Two-qubit gates per round", "Extra qubits"],
        rows: [
          ["One ancilla per check (not fault tolerant as is)", "24 (6 checks × weight 4)", "6"],
          ["Steane-style: two encoded ancilla blocks", "14 transversal CNOTs (+ ancilla preparation)", "14"],
          ["Flag qubits (Chao and Reichardt)", "About 24 plus flag CNOTs", "2 or more"],
        ],
      },
    },
  ],
  workedExamples: [
    {
      title: "Checking the transversal gates",
      setup: "Build the Steane code space numerically and test whether H^⊗7, S^⊗7 and T^⊗7 keep the code space and which logical gate they apply.",
      steps: [
        "H^⊗7: stays in the code space; logical matrix [[0.707, 0.707], [0.707, −0.707]], the Hadamard",
        "S^⊗7: stays in the code space; logical matrix diag(1, −i), which is S†",
        "T^⊗7: applied to |0̄⟩, |1̄⟩ or |+̄⟩, 43.75% of the probability ends up outside the code space, so it is not a logical gate",
      ],
      result: "Every Clifford gate is available transversally, but T is not, so a Steane-code computer still needs magic-state distillation for universality. The S result is a classic trap: the transversal gate is S†, not S.",
    },
    {
      title: "What the logical zero looks like",
      setup: "List the computational basis states in |0̄⟩ and their amplitudes.",
      steps: [
        "Support: 8 basis states, the even-weight codewords of the Hamming code (0000000 and the seven weight-4 words)",
        "Every amplitude is 1/√8 = 0.354",
        "|1̄⟩ = X^⊗7|0̄⟩ contains the 8 odd-weight codewords (1111111 and the seven weight-3 words)",
      ],
      result: "Measuring all seven qubits of |0̄⟩ in the Z basis always gives an even-weight Hamming codeword. That makes a logical Z measurement simple and robust: measure every qubit, correct one flipped bit with the Hamming decoder, then read the parity.",
    },
    {
      title: "Steane-style syndrome extraction",
      setup: "In Steane's method, an ancilla block prepared in |+̄⟩ receives transversal CNOTs from the data block, and its seven qubits are measured in the Z basis to read all three Z-type checks at once. A second block in |0̄⟩ handles the X-type checks. Count the two-qubit gates.",
      steps: [
        "Bit-flip syndrome: 7 transversal CNOTs (data to ancilla block)",
        "Phase-flip syndrome: 7 transversal CNOTs (ancilla block to data)",
        "Total 14 CNOTs per round, plus the cost of preparing and verifying the two ancilla blocks",
      ],
      result: "Steane-style extraction reads every check with transversal gates, so a single fault cannot spread within a block. The price is preparing high-quality encoded ancillas, which is where most of the effort goes.",
    },
    {
      title: "Building the code from Hamming",
      setup: "Check that the Hamming parity-check matrix satisfies the CSS condition and count the logical qubits.",
      steps: [
        "H Hᵀ mod 2 = 0 (all three row pairs overlap on 2 positions, each row has weight 4)",
        "3 X-type and 3 Z-type independent checks on 7 qubits",
        "Logical qubits: 7 − 6 = 1",
      ],
      result: "The same recipe with longer Hamming codes gives the quantum Hamming family, for example [[15, 7, 3]] from the 15-bit Hamming code: seven logical qubits in fifteen physical ones, still at distance 3.",
    },
  ],
  practice: [
    { q: "What are the Steane code's parameters?", a: "[[7, 1, 3]]." },
    { q: "Which classical code is it built from?", a: "The [7, 4, 3] Hamming code." },
    { q: "Which logical gate does S on all qubits apply?", a: "S†." },
    { q: "Is T transversal in the Steane code?", a: "No." },
    { q: "How many basis states appear in |0̄⟩?", a: "Eight." },
    { q: "How many CNOTs does Steane-style extraction use per round?", a: "14 transversal CNOTs, plus ancilla preparation." },
  ],
  tryIt: [
    { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" },
    { label: "Stabilizer Formalism Lab", href: "/stabilizer-formalism-lab" },
    { label: "Learn: quantum error correction", href: "/learn/quantum-error-correction" },
    { label: "Dictionary: CSS code", href: "/dictionary/css-code" },
    { label: "Dictionary: fault tolerance", href: "/dictionary/fault-tolerance" },
  ],
  sources: [
    { label: "A. M. Steane, “Error correcting codes in quantum theory”, Physical Review Letters 77, 793 (1996), author's copy", note: "Opened 13 Dec 2026. Builds code states from the [7, 3, 4] simplex code and its dual, the [7, 4, 3] Hamming code; the general error-correcting construction is given in later work.", href: "https://users.physics.ox.ac.uk/~Steane/qec/Steane_PRL95.pdf" },
    { label: "A. M. Steane, “Multiple particle interference and quantum error correction”, arXiv:quant-ph/9601029 (DOI 10.1098/rspa.1996.0136)", note: "Opened 13 Dec 2026. Uses classical error-correcting codes to build quantum codes that recover from arbitrary decoherence of x qubits, at rates between 1 − 2H(2x/n) and 1 − 2H(x/n).", href: "https://arxiv.org/abs/quant-ph/9601029" },
    { label: "B. Eastin and E. Knill, “Restrictions on transversal encoded quantum gate sets”, arXiv:0811.4262 (DOI 10.1103/PhysRevLett.102.110502)", note: "Opened 13 Dec 2026. A code that can detect any error on a single subsystem cannot have a universal set of transversal encoded gates.", href: "https://arxiv.org/abs/0811.4262" },
    { label: "R. Chao and B. W. Reichardt, “Quantum error correction with only two extra qubits”, arXiv:1705.02329 (DOI 10.1103/PhysRevLett.121.050502)", note: "Opened 13 Dec 2026. Flag-based syndrome extraction with only two ancilla qubits, applied to the [[7, 1, 3]] and [[15, 7, 3]] Hamming codes.", href: "https://arxiv.org/abs/1705.02329" },
    { label: "QuantumAtlas worked-example check", note: "Code space, transversal gate actions and codeword supports computed in NumPy on 9 December 2026." },
  ],
};
