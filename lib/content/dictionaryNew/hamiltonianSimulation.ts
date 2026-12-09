import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy on 9 Dec 2026.
export const hamiltonianSimulation: DictionaryTerm = {
  slug: "hamiltonian-simulation",
  term: "Hamiltonian Simulation",
  shortDefinition: "The task of building a quantum circuit that approximates the time evolution e^{−iHt} of a given Hamiltonian H for time t, to error ε. It is the original motivation for quantum computers and a subroutine in phase estimation, chemistry and linear-systems algorithms. Main methods: product (Trotter) formulas, truncated Taylor series, quantum signal processing and qubitization.",
  category: "Complexity & Theory",
  definition: "A Hamiltonian describes the energy of a physical system, and Schrödinger's equation says the state after time t is e^{−iHt} applied to the starting state. For n spins the matrix e^{−iHt} has 2ⁿ rows, so a classical computer storing it runs out of memory beyond a few dozen spins. A quantum computer instead applies the evolution directly to n qubits. The catch is that a quantum computer only offers simple gates, so e^{−iHt} has to be built out of them. Hamiltonian simulation is the study of how to do that with as few gates and queries as possible, as a function of the time t, the error ε, the size of the system and the structure of H. The oldest method splits H into pieces that are easy to exponentiate and alternates them in small time steps; this is a product formula, also called Trotterization. Later methods write e^{−iHt} as a weighted sum of unitaries (truncated Taylor series), or turn the eigenvalues of H into rotation angles of a single qubit and reshape them with a sequence of rotations (quantum signal processing and qubitization). These later methods have an error cost that grows only logarithmically in 1/ε. In concrete circuit counts for spin chains, however, high-order product formulas are often the cheapest.",
  technicalDefinition: "Given H on n qubits, time t and error ε, produce a circuit V with ‖V − e^{−iHt}‖ ≤ ε. For H = Σ_j H_j, the first-order product formula is (Π_j e^{−iH_j t/r})^r with error O((t²/r) Σ_{j<k} ‖[H_j, H_k]‖); a symmetric 2k-th-order Suzuki formula has error O(t^{2k+1}/r^{2k}). For d-sparse H given by an oracle, Berry, Childs, Cleve, Kothari and Somma (arXiv:1312.1414) achieve O(τ log(τ/ε)/log log(τ/ε)) queries with τ = d²‖H‖_max t. The truncated Taylor series method (arXiv:1412.4687) applies Σ_{k≤K} (−iHt)^k/k! as a linear combination of unitaries with oblivious amplitude amplification. Low and Chuang's quantum signal processing (arXiv:1606.02685) reaches O(t d ‖H‖_max + log(1/ε)/log log(1/ε)) queries, matching lower bounds in all parameters, and qubitization (arXiv:1610.06546) reaches O(t + log(1/ε)) queries for H block-encoded with normalisation 1.",
  analogy: "Driving along a curved road by alternating short straight moves north and east. Short steps stay close to the curve; long steps cut corners. Product formulas are this staircase. The newer methods are closer to programming the steering wheel directly, so the error does not depend on step size.",
  useCases: [
    "Simulating the dynamics of spin chains and lattice models beyond the reach of classical computers",
    "Building the controlled evolutions used by quantum phase estimation for chemistry and materials",
    "Subroutine in quantum linear-systems (HHL-type) algorithms",
    "Testing near-term hardware on small Trotter circuits whose exact answer is known",
  ],
  relatedTerms: [
    { slug: "hamiltonian", term: "Hamiltonian" },
    { slug: "qubitization", term: "Qubitization" },
    { slug: "block-encoding", term: "Block Encoding" },
    { slug: "quantum-phase-estimation", term: "Quantum Phase Estimation" },
    { slug: "quantum-chemistry-simulation", term: "Quantum Chemistry Simulation" },
    { slug: "unitary-operator", term: "Unitary Operator" },
    { slug: "bqp", term: "BQP" },
  ],
  misconceptions: [
    "Optimal asymptotic scaling does not mean fewest gates in practice. Childs et al. (arXiv:1711.10980) found that, with empirical error estimates, sixth-order product formulas beat the asymptotically better methods for spin chains of tens to hundreds of qubits.",
    "Trotter error is not set by the size of H alone. It is set by commutators between the pieces; pieces that commute give no error at all.",
    "Rigorous error bounds are often very loose. In the Childs et al. benchmark the empirical step counts were far below the proven ones, and Childs, Su, Tran, Wiebe and Zhu (arXiv:1912.08854) later gave a commutator bound that overestimates a 1D Heisenberg case by only a factor of about 5.",
    "Hamiltonian simulation does not give the ground state by itself. It gives dynamics; phase estimation or adiabatic methods are needed on top to reach energies or ground states.",
  ],
  comparison: [
    "Product formulas vs post-Trotter methods: product formulas need no ancilla qubits and have simple circuits; post-Trotter methods (Taylor series, QSP, qubitization) use ancillas but cost only logarithmically in 1/ε.",
    "Hamiltonian simulation vs analog quantum simulation: a digital simulation compiles e^{−iHt} into gates for any H; an analog simulator builds hardware whose own Hamiltonian imitates H.",
    "Hamiltonian simulation vs variational eigensolvers: simulation reproduces time evolution with a controlled error; a VQE searches for a low-energy state with a parametrised circuit and no error guarantee.",
    "Sparse-oracle input vs sum-of-Paulis input: sparse methods query entries of H; for local spin and chemistry Hamiltonians, H is usually written as a weighted sum of Pauli strings, which suits LCU and qubitization.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Goal", value: "Circuit V with ‖V − e^{−iHt}‖ ≤ ε" },
    { label: "Optimal sparse query cost", value: "O(t d‖H‖_max + log(1/ε)/log log(1/ε)), Low–Chuang, arXiv:1606.02685" },
    { label: "Qubitization query cost", value: "O(t + log(1/ε)) for normalised block-encoding, arXiv:1610.06546" },
    { label: "50-spin benchmark (PF, empirical)", value: "About 3 × 10⁶ CNOTs and 1.8 × 10⁸ T gates, Childs et al. 2017" },
    { label: "Classical frontier cited there", value: "Most extensive classical study of the model: at most 22 spins" },
  ],
  article: [
    {
      h: "The main families of methods",
      p: [
        "Product formulas approximate e^{−i(A+B)t} by alternating e^{−iAt/r} and e^{−iBt/r} r times. Each step is wrong only by terms involving the commutator [A, B], so the error shrinks as r grows: as 1/r for the first-order formula and 1/r² for the symmetric second-order one. Higher orders reduce the power further at the price of more exponentials per step. These formulas need no extra qubits.",
        "The second family began with Berry, Childs, Cleve, Kothari and Somma's 2014 paper (arXiv:1312.1414), titled 'Exponential improvement in precision'. They simulate a d-sparse Hamiltonian with a query cost whose dependence on 1/ε is sublogarithmic, using a new tool they called oblivious amplitude amplification. A companion paper (arXiv:1412.4687) simplified the method: write the truncated Taylor series Σ_k (−iHt)^k/k! as a linear combination of unitaries and apply it with ancilla qubits. Its abstract puts the gain plainly: roughly, doubling the number of digits of accuracy only doubles the complexity.",
        "Low and Chuang then gave quantum signal processing (arXiv:1606.02685), which reaches a query complexity matching lower bounds in all parameters. Its three steps are to transduce the eigenvalues of H into a single ancilla qubit, transform them with a sequence of single-qubit rotations, and project the ancilla. Qubitization (arXiv:1610.06546) extends this to any Hamiltonian given as a block of a unitary, at cost O(t + log(1/ε)) queries.",
      ],
      table: {
        head: ["Method", "Key paper", "Error dependence", "Extra qubits"],
        rows: [
          ["First-order product formula", "(classical idea)", "Error ∝ t²/r", "None"],
          ["2k-th-order product formula", "Suzuki construction", "Error ∝ t^{2k+1}/r^{2k}", "None"],
          ["Fractional queries, OAA", "arXiv:1312.1414", "log(1/ε)/log log(1/ε)", "Yes"],
          ["Truncated Taylor series (LCU)", "arXiv:1412.4687", "log(1/ε)/log log(1/ε)", "Yes"],
          ["Quantum signal processing", "arXiv:1606.02685", "Additive log(1/ε)/log log(1/ε)", "Few"],
          ["Qubitization", "arXiv:1610.06546", "Additive log(1/ε)", "At most two beyond the block-encoding"],
        ],
        caption: "QuantumAtlas summary of the opened papers. Product-formula error forms are the standard ones; the post-Trotter entries follow each paper's abstract.",
      },
    },
    {
      h: "What it costs to beat classical simulation",
      p: [
        "Childs, Maslov, Nam, Ross and Su (arXiv:1711.10980) asked which practical problem would need the fewest resources to go beyond classical computers. They chose a one-dimensional Heisenberg chain with random fields, H = Σ_j (σ⃗_j · σ⃗_{j+1} + h_j σ_j^z) with periodic boundary conditions and h_j drawn uniformly from [−1, 1]. This model is studied for many-body localization, and they note that the most extensive classical numerical study they knew of was limited to 22 spins.",
        "They synthesised full circuits for product formulas (PF), the truncated Taylor series (TS) and QSP, with evolution time t = n and error 10⁻³. For n = 50, TS needs 171 qubits, QSP 67 and PF 50. The best rigorously analysed method, segmented QSP, needs about 1.8 × 10⁸ CNOT gates and 2.4 × 10⁹ T gates. Using an empirical error estimate, the product formula needs about 3 × 10⁶ CNOTs and 1.8 × 10⁸ T gates.",
        "For comparison they quote 3,132 qubits and about 5.7 × 10⁹ T gates for factoring a 1,024-bit number, and 111 qubits with 1.0 × 10¹⁴ T gates for a low-precision FeMoco chemistry simulation. Their conclusion is that spin-system simulation is a significantly easier first target than factoring or chemistry.",
      ],
      table: {
        head: ["Order", "Empirical steps r (fit)", "r at n = 50", "Gate-count fit"],
        rows: [
          ["1st", "2417 n^1.964", "5.2 × 10⁶", "9668 n^2.964"],
          ["2nd", "39.47 n^1.883", "6.2 × 10⁴", "315.8 n^2.883"],
          ["4th", "4.035 n^1.555", "1.8 × 10³", "161.4 n^2.555"],
          ["6th", "1.789 n^1.311", "302", "357.8 n^2.311"],
          ["8th", "1.144 n^1.141", "99", "1144 n^2.141"],
        ],
        caption: "Fits from Childs et al., arXiv:1711.10980, Appendix F.3 (empirical bounds from n = 5 to 12, error 10⁻³). The 'r at n = 50' column is a QuantumAtlas evaluation of their fits.",
      },
    },
    {
      h: "Why higher order wins and where error bounds stand",
      p: [
        "The fits show the trade-off. The first-order formula needs over five million steps at n = 50, while the eighth-order one needs about a hundred. But each high-order step contains many more exponentials: the gate-count fits have prefactors of 9,668 for first order and 1,144 for eighth order, and the exponents fall from 2.964 to 2.141. Childs et al. report that fourth- and sixth-order formulas performed best for tens to hundreds of qubits, and that sixth order overtakes fourth for systems of about 30 or more qubits when empirical error estimates are used.",
        "The gap between rigorous and empirical counts motivated better bounds. Childs, Su, Tran, Wiebe and Zhu (arXiv:1912.08854) built a theory of Trotter error that exploits commutativity of the summands directly. For the one-dimensional Heisenberg model with even–odd ordering, they state their bound overestimates the complexity by only a factor of 5. They also report that, for k-local Hamiltonians, their product-formula analysis gives a simulation faster than the qubitization algorithm of Low and Chuang.",
        "So the choice of method depends on the setting. For local spin models and near-term budgets, product formulas are competitive and need no ancillas. For high precision, or when H is given as a block of a unitary, such as in chemistry phase estimation, qubitization and QSP are the standard tools.",
      ],
    },
  ],
  workedExamples: [
    {
      title: "Trotter error for a four-spin Heisenberg ring",
      setup: "QuantumAtlas simulation: the Childs et al. model with n = 4, periodic boundary, fields h = (−0.118, 0.405, −0.431, 0.143) drawn from [−1, 1] (NumPy, seed 7), t = 1. Split H into even bonds (1–2, 3–4), odd bonds (2–3, 4–1) and the Z fields; terms inside each group commute. Error is the spectral norm ‖S − e^{−iHt}‖.",
      steps: [
        "First order, r = 4: error 0.835. r = 8: 0.402. r = 16: 0.196. r = 32: 0.0975.",
        "Each doubling of r halves the first-order error (0.402/0.196 = 2.05), the expected 1/r scaling.",
        "Second order (symmetric), r = 4: 0.539. r = 8: 0.135. r = 16: 0.0335. r = 32: 0.00836.",
        "Each doubling of r divides the second-order error by about 4 (0.135/0.0335 = 4.0), the expected 1/r² scaling.",
        "At r = 1 and 2 both errors are above 1, meaning the steps are too large for the formula to be useful at all.",
      ],
      result: "For error 0.01 at t = 1, second order needs about 32 steps while first order would need about 300. QuantumAtlas simulation.",
    },
    {
      title: "Evaluating the 50-spin step counts",
      setup: "Use the empirical fits r_p from Childs et al. (arXiv:1711.10980, eq. 147) at n = 50.",
      steps: [
        "r₁ = 2417 × 50^1.964 ≈ 5.25 × 10⁶.",
        "r₂ = 39.47 × 50^1.883 ≈ 6.24 × 10⁴.",
        "r₄ = 4.035 × 50^1.555 ≈ 1.77 × 10³.",
        "r₆ = 1.789 × 50^1.311 ≈ 302; r₈ = 1.144 × 50^1.141 ≈ 99.",
        "Gate-count fits at n = 50: fourth order 161.4 × 50^2.555 ≈ 3.5 × 10⁶, sixth order 357.8 × 50^2.311 ≈ 3.0 × 10⁶, eighth order 1144 × 50^2.141 ≈ 5.0 × 10⁶.",
      ],
      result: "Sixth order gives the lowest count of the three at n = 50, in line with the paper's statement that sixth order wins above about 30 qubits; it is of the same order as the paper's reported figure of about 3 × 10⁶ CNOTs for the product formula. QuantumAtlas calculation from the published fits.",
    },
    {
      title: "Logarithmic precision cost in numbers",
      setup: "Compare how the error term grows for a product formula and a qubitization-style method. Illustrative constants: take t = 100 and ignore prefactors.",
      steps: [
        "Second-order product formula: error ∝ t³/r², so r ∝ t^{3/2}/ε^{1/2}. Going from ε = 10⁻³ to 10⁻⁶ multiplies r by (10³)^{1/2} ≈ 31.6.",
        "Qubitization: cost ∝ t + log(1/ε). For ε = 10⁻³, t + ln(10³) = 100 + 6.9 = 106.9; for ε = 10⁻⁶, 100 + 13.8 = 113.8.",
        "So a thousandfold tighter precision costs a factor of 31.6 for second-order Trotter and about 1.06 for qubitization.",
        "Truncated Taylor series sits between: doubling the digits of accuracy roughly doubles the precision part of the cost, as its abstract says.",
      ],
      result: "Post-Trotter methods pay off when high precision is needed, such as phase estimation for chemistry. QuantumAtlas calculation with illustrative constants.",
    },
  ],
  practice: [
    {
      q: "If a first-order product formula has error 0.1 at r = 30, roughly how many steps give error 0.01?",
      a: "About 300, since first-order error scales as 1/r.",
    },
    {
      q: "Why does splitting a 1D chain into even and odd bonds help?",
      a: "Bonds within each group act on disjoint qubits and commute, so each group exponentiates exactly as a product of two-qubit gates. Only the commutators between groups create error.",
    },
    {
      q: "In the Childs et al. study, how many qubits does each method need at n = 50?",
      a: "Product formulas 50, QSP 67 and the truncated Taylor series 171.",
    },
    {
      q: "What query complexity does qubitization give, and what is its additive feature?",
      a: "O(t + log(1/ε)) for a block-encoding with normalisation 1. The time and precision costs add rather than multiply.",
    },
    {
      q: "Name one reason product formulas remain popular despite worse asymptotic scaling.",
      a: "They need no ancilla qubits, have simple circuits, and in practice their error is much smaller than the rigorous bounds; Childs et al. found high-order formulas cheapest for spin chains with empirical error estimates.",
    },
  ],
  tryIt: [
    { label: "Hamiltonian Simulation Lab", href: "/hamiltonian-simulation-lab" },
    { label: "Guide: beyond Trotter, other simulation methods", href: "/hamiltonian-simulation-lab/beyond-trotter-other-simulation-methods" },
    { label: "Trotter–Suzuki decomposition (algorithm page)", href: "/algorithms/trotter-suzuki-decomposition" },
  ],
  sources: [
    {
      label: "Childs, Maslov, Nam, Ross and Su, Toward the first quantum simulation with quantum speedup, arXiv:1711.10980",
      note: "arXiv abstract page and PDF opened 9 December 2026. Model, the 22-spin remark, qubit and gate counts at n = 50, factoring and FeMoco comparisons, empirical fits (Appendix F.3).",
      href: "https://arxiv.org/abs/1711.10980",
    },
    {
      label: "Berry, Childs, Cleve, Kothari and Somma, Exponential improvement in precision for simulating sparse Hamiltonians, arXiv:1312.1414",
      note: "arXiv abstract page and PDF opened 9 December 2026. Query and gate complexity, τ = d²‖H‖_max t, oblivious amplitude amplification.",
      href: "https://arxiv.org/abs/1312.1414",
    },
    {
      label: "Berry, Childs, Cleve, Kothari and Somma, Simulating Hamiltonian dynamics with a truncated Taylor series, arXiv:1412.4687",
      note: "arXiv abstract page and PDF opened 9 December 2026. LCU method and the 'doubling digits' remark.",
      href: "https://arxiv.org/abs/1412.4687",
    },
    {
      label: "Low and Chuang, Optimal Hamiltonian simulation by quantum signal processing, arXiv:1606.02685",
      note: "arXiv abstract page and PDF opened 9 December 2026. Optimal query complexity and three-step method.",
      href: "https://arxiv.org/abs/1606.02685",
    },
    {
      label: "Low and Chuang, Hamiltonian simulation by qubitization, arXiv:1610.06546",
      note: "arXiv abstract page and PDF opened 9 December 2026. O(t + log(1/ε)) query complexity.",
      href: "https://arxiv.org/abs/1610.06546",
    },
    {
      label: "Childs, Su, Tran, Wiebe and Zhu, A theory of Trotter error, arXiv:1912.08854",
      note: "arXiv abstract page and PDF opened 9 December 2026. Factor-of-5 tightness for the 1D Heisenberg model and the k-local comparison with qubitization.",
      href: "https://arxiv.org/abs/1912.08854",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Four-spin Trotter error simulation, evaluation of the published fits at n = 50, and the precision-scaling comparison, computed with NumPy on 9 December 2026.",
    },
  ],
};
