import type { DictionaryTerm } from "../dictionary";

// Numbers recomputed with NumPy and Qiskit 2.6.3 on 9 Dec 2026.
export const circuitOptimization: DictionaryTerm = {
  slug: "circuit-optimization",
  term: "Circuit Optimization",
  shortDefinition: "Rewriting a quantum circuit into an equivalent one with fewer or cheaper gates, usually fewer two-qubit gates, fewer T gates or less depth. Techniques range from cancelling adjacent inverse gates to merging rotations through a phase-polynomial description of a whole block. Nam et al. (2018) report, for example, T-count reductions of up to 5.2× on adder circuits and over 36% fewer gates on large approximate QFTs.",
  category: "Software & Tools",
  definition: "Two circuits are equivalent if they implement the same unitary (sometimes up to a global phase or a relabelling of qubits). Circuit optimisation searches for an equivalent circuit that is cheaper to run. What 'cheaper' means depends on the hardware: on today's devices, two-qubit gates are slower and noisier than single-qubit gates, so the two-qubit count and the depth matter most; in fault-tolerant schemes, non-Clifford gates such as T, or arbitrary-angle rz rotations, are the expensive resource. The simplest rewrites are local. Two Hadamards in a row cancel, two identical CNOTs cancel, and two rotations about the same axis merge into one. These 'peephole' rules become far more powerful once the optimiser can commute gates past each other to bring cancelling pairs together. Nam, Ross, Su, Childs and Maslov built an optimiser from five such routines (Hadamard reduction, single-qubit cancellation, two-qubit cancellation, rotation merging with phase polynomials and floating rz gates) and applied it to circuits with up to thousands of qubits, keeping the algorithm's structure largely intact. Optimisation is one stage inside every quantum compiler.",
  technicalDefinition: "For a block of NOT, CNOT and rz gates, Nam et al. use the phase-polynomial representation |x₁…xₙ⟩ ↦ e^{ip(x)} |h(x)⟩, where h is an affine reversible Boolean map and p(x) = Σᵢ (θᵢ mod 2π) fᵢ(x) is a sum of affine Boolean functions with rotation-angle coefficients. Two rotations whose functions fᵢ and fⱼ are equal can be merged into one rotation by θᵢ + θⱼ placed at any point where that function is available. Single- and two-qubit cancellation remove U and U† separated by a subcircuit A that commutes with U, found using commutation rules (rz commutes with a CNOT's control; Hadamard identities convert some patterns into forms without Hadamards). Each routine runs in time roughly linear or quadratic in gate count g, and the 'Light' and 'Heavy' optimisers apply them in fixed sequences; Heavy adds more expensive rewrites. Gate counts reported include total gates, CNOTs, and T or rz counts.",
  analogy: "Editing a long set of driving directions: 'turn left, turn right' cancels; 'go north 2 km, go north 3 km' becomes 'go north 5 km'; and if a stop at a shop can be moved earlier without changing anything, two separate trips past the same street can become one.",
  useCases: [
    "Reducing two-qubit gate counts before running on noisy hardware",
    "Reducing T-count or rz-count for fault-tolerant cost estimates",
    "Simplifying arithmetic circuits (adders, multipliers) used in Shor's algorithm",
    "Cutting CNOT counts in Hamiltonian-simulation product formulas",
  ],
  relatedTerms: [
    { slug: "quantum-compiler", term: "Quantum Compiler" },
    { slug: "transpilation", term: "Transpilation" },
    { slug: "t-count", term: "T-Count" },
    { slug: "native-gate-set", term: "Native Gate Set" },
    { slug: "quantum-fourier-transform", term: "Quantum Fourier Transform" },
    { slug: "clifford-group", term: "Clifford Group" },
    { slug: "qubit-routing", term: "Qubit Routing" },
  ],
  misconceptions: [
    "Optimisation does not change what the circuit computes. Every rewrite must preserve the unitary, possibly up to global phase or a recorded qubit permutation.",
    "Fewer total gates is not always better. On hardware, two-qubit gates dominate error; in fault-tolerant estimates, T or rz gates dominate cost.",
    "Generic optimisation cannot always shrink entangling-gate counts. The tket benchmark notes that most benchmark circuits saw little to no change in two-qubit count with generic passes.",
    "Dropping tiny rotations is approximation, not optimisation. Nam et al. remove QFT rotations by angles at most π/2¹³ before optimising, and report their savings separately from that step.",
  ],
  comparison: [
    "Peephole vs global optimisation: peephole looks at small windows of adjacent gates; phase-polynomial methods treat a whole NOT/CNOT/rz block at once.",
    "Light vs Heavy (Nam et al.): Heavy adds costlier routines; for the Quipper adder it cut CNOTs by 2.7× versus 1.7× for Light, while for QFT circuits it gave no extra gain.",
    "Optimisation vs routing: optimisation removes gates; routing usually adds SWAPs to satisfy connectivity. Compilers alternate both.",
    "Exact vs approximate: exact rewrites preserve the unitary; approximate synthesis trades small error for fewer gates.",
  ],
  lastUpdated: "December 9, 2026",
  keyFacts: [
    { label: "Five routines (Nam et al.)", value: "Hadamard reduction, single-qubit cancellation, two-qubit cancellation, rotation merging via phase polynomials, floating rz gates" },
    { label: "Approximate QFT", value: "Over 36% total gate savings for 512 or more qubits, all from fewer rz gates" },
    { label: "Quipper adder", value: "T-count reduced by up to 5.2×; CNOTs by 2.7× (Heavy) vs 1.7× (Light)" },
    { label: "Product formulas", value: "About 33.3% fewer CNOTs for 2nd-, 4th- and 6th-order formulas" },
    { label: "Our peephole test", value: "H H CX CX RZ RZ compiled to a single RZ (Qiskit 2.6.3, level 1)" },
  ],
  article: [
    {
      h: "Local rewrites and commutation",
      p: [
        "The smallest optimisations need no theory. HH = I, a CNOT followed by the same CNOT is the identity, and rz(a) followed by rz(b) on the same qubit is rz(a + b). We gave Qiskit 2.6.3 a two-qubit circuit H, H on qubit 0, two identical CNOTs, then rz(0.3) and rz(0.4) on qubit 1. At optimisation level 0, translated into the CX, RZ, SX, X basis, it had 6 RZ, 2 SX and 2 CX gates. At level 1 it became a single RZ(0.7).",
        "In real circuits, cancelling pairs are rarely adjacent. Nam et al.'s cancellation routines look for U and U† separated by a subcircuit that commutes with U, using rules such as: an rz on a CNOT's control commutes with the CNOT. Hadamard gates block many such moves, so their first routine applies circuit identities that remove Hadamards or move them out of the way.",
        "Each routine is fast, roughly linear or quadratic in the number of gates, which is what lets the method handle circuits with tens of thousands of gates. The paper reports, for comparison, a previous approach taking more than 100 seconds on a 20-qubit, 1,000-gate circuit.",
      ],
    },
    {
      h: "Merging rotations with phase polynomials",
      p: [
        "A block made only of NOT, CNOT and rz gates has a compact description: each basis state |x⟩ is sent to e^{ip(x)} |h(x)⟩, where h is a reversible linear (affine) map of the bits and p(x) is a sum of rotation angles times parity functions such as x, y or x ⊕ y. Nam et al.'s example has p(x, y) = θ₁y + θ₂(x ⊕ y) + θ₃x + θ₄y.",
        "Two terms with the same parity function, here θ₁y and θ₄y, can be merged into one rotation. We built a two-qubit circuit with that phase polynomial from seven gates (four phase rotations and three CNOTs) and checked in NumPy that its 4 × 4 matrix equals the formula. Replacing the first rotation by θ₁ + θ₄ and deleting the last gave an identical matrix with six gates.",
        "This is how the optimiser removed over 36% of the gates in approximate QFTs of 512 or more qubits: entirely by cutting rz gates, which the paper calls the most expensive resource in fault-tolerant implementations.",
      ],
      formula: [
        "|x, y⟩ ↦ e^{i p(x, y)} |x ⊕ y, y⟩",
        "p(x, y) = θ₁ y + θ₂ (x ⊕ y) + θ₃ x + θ₄ y = (θ₁ + θ₄) y + θ₂ (x ⊕ y) + θ₃ x",
      ],
    },
    {
      h: "Results on large circuits",
      p: [
        "Nam et al. benchmarked integer adders (an in-place adder from the Quipper library and a QFT-based adder), approximate QFTs, Hamiltonian-simulation product formulas and a standard suite of smaller circuits. The simplified Quipper adder outperformed the QFT-based adder by a wide margin, and its T-count fell by up to 5.2× through automated optimisation alone.",
        "For product formulas of order 2, 4 and 6 they found about 33.3% fewer CNOTs and about 28.5% fewer rz gates, with the Heavy optimiser adding nothing beyond Light. For multiple-control Toffoli benchmarks their optimiser matched the T-count of the T-par tool and substantially reduced the CNOT count, though neither reached the best hand-built constructions; for Galois-field multipliers they stopped Heavy when it exceeded 200 times Light's runtime.",
        "A design goal was minimal structural change: the optimised circuit keeps the layout of the original algorithm, which matters when circuits are later routed onto hardware.",
      ],
      table: {
        head: ["Circuit family (Nam et al.)", "Reported reduction"],
        rows: [
          ["Approximate QFT, ≥ 512 qubits", "> 36% total gates (all from rz)"],
          ["Quipper adder, T-count", "Up to 5.2×"],
          ["Quipper adder, CNOT count", "2.7× (Heavy), 1.7× (Light)"],
          ["Product formulas, orders 2/4/6", "~33.3% CNOT, ~28.5% rz"],
        ],
        caption: "From arXiv:1710.07345, opened 9 December 2026.",
      },
    },
  ],
  workedExamples: [
    {
      title: "Commuting to cancel",
      setup: "QuantumAtlas calculation. Circuit on qubits a (control) and b: rz(π/4) on a, CNOT(a→b), rz(−π/4) on a.",
      steps: [
        "rz on a CNOT's control commutes with the CNOT (both are diagonal in the control's basis).",
        "Move rz(−π/4) to the left past the CNOT.",
        "Now rz(π/4) rz(−π/4) are adjacent: they cancel to the identity.",
        "Result: a single CNOT, from three gates.",
      ],
      result: "Commutation rules expose cancellations that are invisible in the original order. QuantumAtlas calculation.",
    },
    {
      title: "The phase-polynomial merge, checked numerically",
      setup: "QuantumAtlas calculation: θ₁ = 0.3, θ₂ = 0.7, θ₃ = 1.1, θ₄ = 0.5 with phase gates diag(1, e^{iθ}).",
      steps: [
        "Original: P_y(θ₁), CNOT x→y, P_y(θ₂), CNOT x→y, P_x(θ₃), CNOT y→x, P_y(θ₄): 7 gates.",
        "Its matrix equals |x, y⟩ ↦ e^{i[θ₁y + θ₂(x⊕y) + θ₃x + θ₄y]} |x ⊕ y, y⟩ (NumPy check).",
        "Merged: P_y(θ₁ + θ₄ = 0.8) at the start, last gate removed: 6 gates.",
        "Matrices of the two circuits agree to machine precision.",
      ],
      result: "One rotation saved, exactly. On fault-tolerant hardware each arbitrary rotation costs many T gates. QuantumAtlas calculation.",
    },
    {
      title: "Error budget saved by a CNOT reduction",
      setup: "QuantumAtlas calculation using Nam et al.'s 2.7× CNOT reduction for the Quipper adder and an assumed 0.5% CNOT error.",
      steps: [
        "Suppose an adder has 1,000 CNOTs before optimisation; after, 1,000 / 2.7 ≈ 370.",
        "Probability of no CNOT error: 0.995¹⁰⁰⁰ = 0.0067 before, 0.995³⁷⁰ = 0.157 after.",
        "That is about a 23-fold increase in the chance of an error-free run.",
        "The 1,000 and the 0.5% are illustrative values, not from the paper.",
      ],
      result: "Constant-factor gate reductions translate into exponential gains in success probability. QuantumAtlas calculation with illustrative inputs.",
    },
  ],
  practice: [
    {
      q: "What do rz(0.2) followed by rz(0.5) on the same qubit simplify to?",
      a: "rz(0.7).",
    },
    {
      q: "Why do Hadamard gates hinder phase-polynomial optimisation?",
      a: "Phase polynomials describe only NOT, CNOT and rz blocks; a Hadamard breaks the block and blocks commutation, so Nam et al. first reduce Hadamards.",
    },
    {
      q: "In p(x, y) = θ₁y + θ₂(x⊕y) + θ₃x + θ₄y, which terms can be merged?",
      a: "θ₁y and θ₄y, since both multiply the same function y.",
    },
    {
      q: "Which resource did Nam et al. reduce in the approximate QFT?",
      a: "rz gates; the whole >36% saving came from fewer rz rotations.",
    },
    {
      q: "Does an rz on a CNOT's target commute with the CNOT?",
      a: "No. rz commutes through the control, not the target; on the target an X-type rotation would commute instead.",
    },
  ],
  tryIt: [
    { label: "Compiler Lab", href: "/compiler-lab" },
    { label: "Circuit Builder", href: "/circuit-builder" },
    { label: "Dictionary: T-count", href: "/dictionary/t-count" },
  ],
  sources: [
    {
      label: "Nam, Ross, Su, Childs and Maslov, Automated optimization of large quantum circuits with continuous parameters, arXiv:1710.07345",
      note: "arXiv abstract page and PDF opened 9 December 2026. Five routines, phase polynomials, Light and Heavy optimisers, QFT, adder and product-formula results.",
      href: "https://arxiv.org/abs/1710.07345",
    },
    {
      label: "Sivarajah et al., t|ket⟩: A Retargetable Compiler for NISQ Devices, arXiv:2003.10611",
      note: "arXiv abstract page and PDF opened 9 December 2026. Observation that generic passes rarely reduce two-qubit counts on benchmark circuits.",
      href: "https://arxiv.org/abs/2003.10611",
    },
    {
      label: "QuantumAtlas calculation",
      note: "Qiskit 2.6.3 peephole run, NumPy phase-polynomial check and error-budget arithmetic on 9 December 2026.",
    },
  ],
};
