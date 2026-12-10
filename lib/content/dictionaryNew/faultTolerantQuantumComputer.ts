import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 10 Dec 2026.
export const faultTolerantQuantumComputer: DictionaryTerm = {
  slug: "fault-tolerant-quantum-computer",
  term: "Fault-Tolerant Quantum Computer",
  shortDefinition: "A quantum computer that runs algorithms on error-corrected logical qubits, with every step (state preparation, gates, measurement and the error correction itself) designed so that a few faulty physical parts cannot spoil the result. The threshold theorems show this is possible in principle once physical error rates are below a constant threshold, at a cost that grows only polylogarithmically with the size of the computation. No machine has yet run a large algorithm this way.",
  category: "Hardware & Errors",
  definition: "A fault-tolerant quantum computer (FTQC) is the machine that the threshold theorems promise. Its user writes a circuit of logical operations; underneath, each logical qubit is spread across many physical qubits by a quantum error-correcting code, and every operation is built so that one fault in a physical component causes at most a correctable error in each code block. Shor's 1996 scheme needed a gate error rate that shrinks as the computation grows; Aharonov and Ben-Or showed that a constant error rate below a threshold is enough, with polylogarithmic overhead. Their best-case threshold was about 10⁻⁶; numerical studies of the surface code put its threshold near 1%. A full FTQC therefore has several layers: physical qubits with error rates well below threshold; repeated syndrome measurement; a classical decoder fast enough to keep up; a way to perform a universal logical gate set, usually Clifford gates plus magic states for T or Toffoli gates; and a compiler that turns algorithms into these logical operations.",
  technicalDefinition: "Requirement used by Katabarwa et al. (2023) to size a machine: the total circuit failure probability must stay below p_C, so with G_C logical operations the union bound asks p_L ≤ p_C / G_C. For a surface code they model p_L = A (p_phys / p_th)^{(d+1)/2} with A = 0.1 and p_th = 0.01, and count 2(d + 1)² physical qubits per logical qubit, Q_phys = 2(d + 1)² Q_L. With p_phys fixed below p_th, d grows like log(1/p_L), so overhead is polylogarithmic, consistent with the threshold theorem.",
  analogy: "A large bank's ledger. Individual clerks make mistakes at a small, steady rate, so the bank writes every entry several times, checks the copies against each other continuously, and has a rule for fixing a disagreement before the next entry is made. As long as clerks make mistakes rarely enough, the ledger can run for years without a wrong balance.",
  useCases: [
    "Running long algorithms such as Shor's factoring or phase estimation for chemistry, which need billions of reliable operations",
    "Setting hardware targets: the physical error rate and qubit count a design must reach",
    "Resource estimates that convert an algorithm into physical qubits and run time",
    "Comparing machines by logical error rate per operation rather than physical qubit count",
  ],
  relatedTerms: [
    { slug: "fault-tolerance", term: "Fault Tolerance" },
    { slug: "threshold-theorem", term: "Threshold Theorem" },
    { slug: "logical-qubit", term: "Logical Qubit" },
    { slug: "logical-gate", term: "Logical Gate" },
    { slug: "surface-code", term: "Surface Code" },
    { slug: "early-fault-tolerance", term: "Early Fault Tolerance" },
    { slug: "resource-estimation", term: "Resource Estimation" },
  ],
  misconceptions: [
    "A machine with logical qubits is not automatically fault-tolerant. Every operation, including syndrome extraction and magic-state preparation, must keep errors from spreading, and the logical error rate must fall as the code grows.",
    "The threshold is not a single universal number. Aharonov and Ben-Or estimated about 10⁻⁶ for their scheme; surface-code simulations give about 1% under particular noise assumptions.",
    "Below threshold does not mean errors stop. Logical errors still happen; they just become rarer as more physical qubits are spent per logical qubit.",
    "Physical qubit count is a poor measure of a fault-tolerant machine. What matters is how many logical qubits it supports and how many logical operations they can run before failing.",
  ],
  comparison: [
    "FTQC vs NISQ: a NISQ device runs circuits directly on physical qubits and accepts the noise; an FTQC runs on encoded logical qubits with continuous error correction.",
    "FTQC vs early fault tolerance: an early FTQC already uses error correction but has limited scale, so algorithms are chosen to need few logical qubits and short circuits.",
    "Shor 1996 vs Aharonov–Ben-Or: Shor's scheme needed error rates of order 1/polylog(t); Aharonov–Ben-Or showed a constant error rate below threshold is enough.",
    "Concatenated codes vs surface code: both give fault tolerance; concatenation was used in the original threshold proofs, while the surface code is favoured in planar hardware for its high numerical threshold and local checks.",
  ],
  lastUpdated: "December 10, 2026",
  keyFacts: [
    { label: "First FT construction", value: "Shor, 1996 (arXiv quant-ph/9605011): error rate must shrink as O(1/log^c t)" },
    { label: "Constant-threshold result", value: "Aharonov and Ben-Or (STOC 1997; arXiv 1999): polylog overhead below a constant η_c" },
    { label: "Early threshold estimate", value: "η_c ≈ 10⁻⁶ (Aharonov–Ben-Or, best case, not optimised)" },
    { label: "Surface-code model used for sizing", value: "p_L = 0.1 (p/0.01)^{(d+1)/2}, 2(d+1)² qubits per logical qubit (Katabarwa et al.)" },
    { label: "Error target for a 1e8-operation run", value: "About 1e-9 per operation for 90% success (QuantumAtlas calculation)" },
  ],
  article: [
    {
      h: "From a code to a computer",
      p: [
        "An error-correcting code protects stored quantum information. A computer must also act on that information, and every action can introduce new faults. A CNOT between two physical qubits in the same block can copy one error onto a second qubit; a faulty syndrome measurement can report the wrong error and cause the decoder to add one. Fault tolerance is the discipline of designing every gadget so that a single fault produces at most one error per code block, which the code can then remove.",
        "Shor's 1996 paper set out the main tools. Syndrome bits are measured through ancilla 'cat states' that are first checked for errors, so that a faulty ancilla cannot spread errors into the data; measurements are repeated (O(log t) times in his construction) until the same syndrome appears enough times in a row to be trusted; and the Toffoli gate is performed with the help of a specially prepared ancillary state. His result tolerated error rates that decrease as O(1/log^c t) for a computation of t gates.",
        "Aharonov and Ben-Or's key theorem says that applying computation on encoded states recursively achieves fault tolerance against a constant error rate. In a concatenated scheme each level replaces every gate with a small fault-tolerant gadget made of gates from the level below; if one gadget fails with probability about c·p², then after k levels the failure rate is about (cp)^{2^k}/c, which falls doubly exponentially once p < 1/c. The cost per level is a constant factor, so reaching a target error needs only O(log log) levels and polylogarithmic total overhead. The result also covers general noise, including decoherence, and errors whose correlations decay exponentially.",
      ],
    },
    {
      h: "The layers of a fault-tolerant machine",
      p: [
        "Physical layer: qubits, gates and measurement with error rates comfortably below the code's threshold. A rate just under threshold gives little benefit: the logical error rate falls with the factor (p/p_th) raised to a power that grows with distance, so p = p_th/2 needs a much larger code than p = p_th/10 for the same target.",
        "Error-correction layer: stabilizer measurements repeated every cycle, and a classical decoder that turns the stream of syndrome bits into corrections. The decoder must keep pace with the hardware; if syndrome data pile up faster than they are processed, the computation stalls.",
        "Logical-operation layer: Clifford gates by transversal operations, lattice surgery or code deformation, and non-Clifford gates by consuming magic states produced in distillation factories. The Eastin–Knill theorem rules out a universal set of transversal gates for any code that detects arbitrary single-qubit errors, which is why one of these extra mechanisms is always needed.",
        "Compilation layer: the algorithm is expressed in logical operations, scheduled around the availability of magic states and routing space, and its total operation count G_C sets the logical error rate the lower layers must deliver.",
      ],
      table: {
        head: ["Layer", "What it must achieve", "Typical bottleneck"],
        rows: [
          ["Physical qubits", "Error rate well below threshold, stable as the device grows", "Crosstalk, calibration, scale-dependent errors"],
          ["Syndrome extraction", "Repeated stabilizer measurement without spreading errors", "Measurement time and ancilla errors"],
          ["Decoder", "Corrections computed as fast as syndromes arrive", "Classical latency and throughput"],
          ["Logical gates", "Universal gate set at the logical level", "Magic-state supply for T or Toffoli gates"],
          ["Compiler", "Algorithm mapped to logical operations within the error budget", "Total operation count G_C"],
        ],
        caption: "A schematic of the layers. The bottleneck column describes common concerns discussed in the cited papers; real designs differ.",
      },
    },
    {
      h: "Sizing a machine with a simple model",
      p: [
        "Katabarwa, Gratsea, Caesura and Johnson use a compact model that makes the trade-offs visible. The algorithm tolerates a total failure probability p_C (they take 0.1). If it needs G_C logical operations, each one must fail with probability at most p_C/G_C. A distance-d surface code is modelled as failing with p_L = 0.1 (p_phys/0.01)^{(d+1)/2} per operation and costs 2(d + 1)² physical qubits. For quantum phase estimation they fit G_C = α Q_L^β with α = 4.12 × 10⁹ and β = 0.515, where Q_L is the number of logical qubits.",
        "Feeding in numbers shows why a fault-tolerant computer is a large object. For 100 logical qubits, G_C ≈ 4.4 × 10¹⁰ operations, so each must fail with probability below about 2.3 × 10⁻¹². With physical error 10⁻³ the model needs distance 21, i.e. 2 × 22² = 968 physical qubits per logical qubit and about 97,000 for the data qubits alone. Magic-state factories, routing space and decoder hardware come on top. Halving the physical error rate to 5 × 10⁻⁴ cuts the distance to 17 and the count to about 65,000: improving the physical layer pays off directly.",
        "The model assumes the physical error rate stays the same as the machine grows; Katabarwa et al. relax that assumption in their study of early fault tolerance.",
      ],
      formula: ["p_L ≤ p_C / G_C", "p_L = A (p_phys/p_th)^{(d+1)/2},  A = 0.1, p_th = 0.01", "Q_phys = 2(d + 1)² Q_L"],
    },
  ],
  workedExamples: [
    {
      title: "Why a constant threshold matters",
      setup: "Without error correction, a circuit of t gates with per-gate error p succeeds with probability about e^{−pt}. What p is needed for t = 10⁹ gates and 90% success, and how does the threshold theorem change the picture?",
      steps: [
        "Unprotected: e^{−p·10⁹} ≥ 0.9 gives p ≤ −ln 0.9 / 10⁹ ≈ 1.05 × 10⁻¹⁰.",
        "No physical gate is anywhere near this; Bluvstein et al. note that useful algorithms generally need error rates below about 10⁻¹⁰.",
        "Shor's 1996 scheme tolerated errors of order 1/polylog(t), so the required physical accuracy still tightened as t grew.",
        "Aharonov–Ben-Or: a fixed physical rate below η_c suffices for any t; only the code size grows, and only polylogarithmically.",
              ],
      result: "Fault tolerance turns an impossible demand on hardware (10⁻¹⁰ per gate) into a reachable one (below ~10⁻² for the surface code), paid for in qubits.",
    },
    {
      title: "Code distance for three targets",
      setup: "Using the surface-code model p_L = 0.1 (p/0.01)^{(d+1)/2} with odd d, find the distance and the physical qubits per logical qubit, 2(d + 1)², for logical targets 10⁻⁶, 10⁻⁹ and 10⁻¹².",
      steps: [
        "p = 10⁻³: d = 11, 17, 23; qubits per logical = 288, 648, 1,152.",
        "p = 2 × 10⁻³: d = 15, 23, 31; qubits = 512, 1,152, 2,048.",
        "p = 5 × 10⁻³: d = 33, 53, 73; qubits = 2,312, 5,832, 10,952.",
        "Each factor of 1,000 in the target adds a fixed number of distance steps (6 at p = 10⁻³, 20 at p = 5 × 10⁻³).",
        "Going from p = 10⁻³ to p = 5 × 10⁻³ multiplies the qubit cost by about 8–10 for the same target.",
      ],
      result: "Distance grows logarithmically with the target, but the slope depends strongly on how far below threshold the hardware sits. (QuantumAtlas calculation with the model quoted by Katabarwa et al.)",
    },
    {
      title: "An error budget for a 100-logical-qubit algorithm",
      setup: "With Katabarwa et al.'s phase-estimation fit G_C = 4.12 × 10⁹ · Q_L^0.515 and p_C = 0.1, size the data qubits for Q_L = 50 and Q_L = 100.",
      steps: [
        "Q_L = 50: G_C = 3.09 × 10¹⁰; per-operation target p_C/G_C = 3.24 × 10⁻¹².",
        "Q_L = 100: G_C = 4.42 × 10¹⁰; target 2.27 × 10⁻¹².",
        "At p = 10⁻³ both need d = 21 (p_L = 1.0 × 10⁻¹²): 968 physical per logical; 48,400 and 96,800 data qubits.",
        "At p = 5 × 10⁻⁴ both need d = 17 (p_L ≈ 2.0 × 10⁻¹³): 648 per logical; 32,400 and 64,800 data qubits.",
        "These counts exclude magic-state factories and routing, which Katabarwa et al. fold into their model's assumptions.",
      ],
      result: "Doubling the problem size here doubles the qubits but does not change the distance, because the required error rate shifts only slightly. (QuantumAtlas calculation.)",
    },
  ],
  practice: [
    { q: "What did Aharonov and Ben-Or improve over Shor's 1996 scheme?", a: "They showed reliable computation with a constant error rate below a threshold, instead of an error rate that must shrink polylogarithmically with computation size." },
    { q: "What threshold did Aharonov and Ben-Or estimate?", a: "About 10⁻⁶ in their best case, without trying to optimise it." },
    { q: "Why does a fault-tolerant computer need magic states or similar tricks?", a: "No code that detects arbitrary single-qubit errors has a universal set of transversal gates (Eastin–Knill), so at least one gate needs another mechanism." },
    { q: "In the model p_L = 0.1 (p/0.01)^{(d+1)/2}, what distance gives 10⁻⁹ at p = 10⁻³?", a: "d = 17, using 2 × 18² = 648 physical qubits per logical qubit." },
    { q: "Why is physical qubit count a weak figure of merit for an FTQC?", a: "Usefulness depends on the number of logical qubits and the logical error rate per operation, which together set how long an algorithm can run." },
  ],
  tryIt: [
    { label: "Threshold theorem", href: "/dictionary/threshold-theorem" },
    { label: "Early fault tolerance", href: "/dictionary/early-fault-tolerance" },
    { label: "Resource estimation", href: "/dictionary/resource-estimation" },
  ],
  sources: [
    {
      label: "Shor, Fault-tolerant quantum computation, arXiv:quant-ph/9605011",
      note: "arXiv abstract page and PDF opened 10 December 2026. O(1/log^c t) error tolerance, verified cat states for syndrome measurement, repeated measurement O(log t) times, ancilla-assisted Toffoli.",
      href: "https://arxiv.org/abs/quant-ph/9605011",
    },
    {
      label: "Aharonov and Ben-Or, Fault-tolerant quantum computation with constant error rate, arXiv:quant-ph/9906129",
      note: "arXiv abstract page and PDF opened 10 December 2026. Constant threshold, polylogarithmic cost, general noise with decaying correlations, recursive simulation, η_c ≈ 10⁻⁶ best case.",
      href: "https://arxiv.org/abs/quant-ph/9906129",
    },
    {
      label: "Katabarwa, Gratsea, Caesura and Johnson, Early fault-tolerant quantum computing, arXiv:2311.14814",
      note: "arXiv abstract page and PDF opened 10 December 2026. Surface-code model with A = 0.1 and p_th = 0.01, 2(d+1)² qubits per logical qubit, p_C = 0.1, G_C fit α = 4.12 × 10⁹, β = 0.515, threshold discussion (10⁻⁵–10⁻⁶ early proofs, ~1% surface code).",
      href: "https://arxiv.org/abs/2311.14814",
    },
    {
      label: "Eastin and Knill, Restrictions on transversal encoded quantum gate sets, arXiv:0811.4262",
      note: "arXiv abstract page and PDF opened 10 December 2026. No universal transversal gate set for codes that detect arbitrary single-subsystem errors.",
      href: "https://arxiv.org/abs/0811.4262",
    },
    {
      label: "Bluvstein et al., Logical quantum processor based on reconfigurable atom arrays, arXiv:2312.03982",
      note: "arXiv abstract page and PDF opened 10 December 2026. Statement that useful large-scale algorithms generally need gate error rates below about 10⁻¹⁰.",
      href: "https://arxiv.org/abs/2312.03982",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Unprotected success-probability bound, surface-code distance tables and the 50/100-logical-qubit error budget, computed with NumPy on 10 December 2026 from the models quoted above.",
    },
  ],
};
