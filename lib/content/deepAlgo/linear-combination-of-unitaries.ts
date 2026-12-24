import type { DeepProfile } from "../deepTypes";

export const linearCombinationOfUnitaries: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "What Childs and Wiebe proved in 2012",
      body: [
        "The paper that named the method, Childs and Wiebe’s Hamiltonian Simulation Using Linear Combinations of Unitary Operations (arXiv:1202.5822, Quantum Information and Computation 12, 901–924, 2012), was not written to build block encodings. Its target was precision. Product formulas such as Lie–Trotter and Suzuki approximate e^(−iHt) by multiplying exponentials of the individual terms, and their cost grows like a power of 1/ε. Childs and Wiebe asked what happens if several product formulas with different step counts are added with chosen coefficients, so that their leading error terms cancel. That sum is a multiproduct formula, M_{k,χ}(t) = Σ_{q=1}^{k+1} C_q S_χ(t/ℓ_q)^{ℓ_q}, and it is accurate to O(t^(2(k+χ)+1)) by their Lemma 4. It is not unitary, so the paper needed a way to apply a sum of unitaries on a quantum computer.",
        "Lemma 2 is that way in its smallest form. For two unitaries U_a and U_b with Δ = ‖U_a − U_b‖ and a ratio κ ≥ 0, one ancilla qubit, a rotation V_κ, controlled U_a and U_b and a measurement implement an operator proportional to κU_a + U_b. The failure probability is at most Δ²κ/(κ + 1)², which is never above 4κ/(κ + 1)². The important feature is the Δ²: when the two unitaries are close, as two product formulas for the same evolution are, failure is rare. For κ = 3 and Δ = 0.2 the bound is 0.04 × 3/16 = 0.0075, computed for this page.",
        "Theorem 3 extends this to k + 1 terms with coefficients C_q of both signs. The positive terms are combined first, with failure probability P₊ ≤ kΔ²/4 (their Eq. 10), and the negative part is subtracted last, with P₋ ≤ 4κ/(κ + 1)², where κ is the ratio of the positive to the negative coefficient sums (Eq. 9). Appendix A argues that this success probability is optimal among a broad class of protocols. With the coefficients chosen so that one term dominates and κ is large, the overall cost in Theorem 1 is Õ(m²ht e^(1.6√log(mht/ε))) elementary operations and exponentials, for m terms each of norm at most h. The exponent 1.6√log(1/ε) grows more slowly than any power of 1/ε, which is the sense in which the abstract says the method scales better with the error than any earlier technique.",
      ],
    },
    {
      heading: "From fractional queries to the truncated Taylor series",
      body: [
        "Berry, Childs, Cleve, Kothari and Somma reached logarithmic precision first by a different route. Their paper Exponential improvement in precision for simulating sparse Hamiltonians (arXiv:1312.1414), works in the fractional-query model and states a cost of O(τ log(τ/ε)/log log(τ/ε)) queries for a d-sparse Hamiltonian, with τ = d²‖H‖_max t, plus O(τ log²(τ/ε)/log log(τ/ε) · n) two-qubit gates. Its abstract calls the query cost sublogarithmic in the inverse error.",
        "Their follow-up, Simulating Hamiltonian dynamics with a truncated Taylor series (arXiv:1412.4687, later published in Physical Review Letters), reaches the same scaling with LCU applied to the Taylor series of e^(−iHt) directly, and is the version usually taught. Its full text, opened for this page, makes four moves.",
      ],
      bullets: [
        "Write H = Σ_ℓ α_ℓ H_ℓ with unitary H_ℓ and set T = λt. Each segment of length τ is approximated by Σ_{k=0}^{K} (−iτH)^k/k!, which expands into products H_ℓ₁ ⋯ H_ℓk with weights τ^k α_ℓ₁ ⋯ α_ℓk / k!. The weights sum to s = Σ_k (λτ)^k/k!.",
        "Choose r segments with T/r = ln 2, so s is almost exactly 2 and the encoded block is half of a near-unitary. If T is not a multiple of ln 2, r = ⌈T/ln 2⌉ and the last segment has s < 2, which an extra ancilla qubit compensates for.",
        "Apply one round of oblivious amplitude amplification. With W the LCU circuit and R = 1 − 2P the reflection about the ancilla zero state, A = −W R W† R W satisfies A|0⟩|ψ⟩ = |0⟩U_e|ψ⟩ when the block is exactly U_e/2 for a unitary U_e (their Eq. 12). For the near-unitary case, Eq. 14 gives the result as (3/s)U_e − (4/s³)U_e U_e† U_e, and Eqs. 15–16 bound the error by O(δ) when |s − 2| and ‖U_e − U_r‖ are O(δ).",
        "Pick K so that the tail Σ_{k>K} (ln 2)^k/k! is at most ε/r (Eq. 19), giving K = O(log(T/ε)/log log(T/ε)) (Eq. 18). The ancilla count is O(log L · log(T/ε)/log log(T/ε)) (Eq. 22), using a unary register for the order k, and the gates per select operation are O(L(n + log L) log(T/ε)/log log(T/ε)) for L Pauli strings on n qubits (Eq. 24). The paper describes the total cost as the truncation order times the number of segments.",
      ],
      after: [
        "Why ln 2: in the amplitude picture the block holds U_e/s, so the yes amplitude is sin θ = 1/s. One round of amplification triples the angle. Exact success needs 3θ = 90°, so θ = 30° and s = 2, and Σ (λτ)^k/k! ≈ e^(λτ) = 2 means λτ = ln 2.",
      ],
    },
    {
      heading: "PREPARE and SELECT for the three-site Ising chain",
      body: [
        "The example used on this page is the open transverse-field Ising chain on three spins with coupling J = 1 and field h = 0.7: H = −Z₁Z₂ − Z₂Z₃ − 0.7(X₁ + X₂ + X₃). The site’s lessons and dictionary entries use other operators; this one has negative weights, mixed term weights and unused index labels, three things a small example usually hides.",
        "The five terms need a three-qubit index register. The minus signs are moved into the unitaries, so SELECT applies −P_j and every PREPARE amplitude is real and positive. The table lists all eight labels.",
      ],
      table: {
        caption: "Index labels for the LCU of H = −Z₁Z₂ − Z₂Z₃ − 0.7(X₁ + X₂ + X₃), λ = 4.1. Amplitudes computed in NumPy for this page.",
        headers: ["Label", "Term of H", "Weight α_j", "PREPARE amplitude √(α_j/λ)", "Unitary applied by SELECT"],
        rows: [
          ["000", "−Z₁Z₂", "1", "0.4939", "−Z⊗Z⊗I"],
          ["001", "−Z₂Z₃", "1", "0.4939", "−I⊗Z⊗Z"],
          ["010", "−0.7 X₁", "0.7", "0.4132", "−X⊗I⊗I"],
          ["011", "−0.7 X₂", "0.7", "0.4132", "−I⊗X⊗I"],
          ["100", "−0.7 X₃", "0.7", "0.4132", "−I⊗I⊗X"],
          ["101, 110, 111", "unused", "0", "0", "I (any unitary works)"],
        ],
      },
      code: {
        caption: "Building PREPARE, SELECT and the block encoding. Run on 24 December 2026 with Python 3.13, NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "I, X, Z = np.eye(2), np.array([[0, 1], [1, 0]]), np.diag([1, -1])",
          "k3 = lambda a, b, c: np.kron(np.kron(a, b), c)",
          "P = [k3(Z, Z, I), k3(I, Z, Z), k3(X, I, I), k3(I, X, I), k3(I, I, X)]",
          "c = np.array([-1, -1, -0.7, -0.7, -0.7])        # H = sum c_j P_j",
          "H = sum(cj * Pj for cj, Pj in zip(c, P))",
          "lam = np.abs(c).sum()                            # 4.1",
          "U = [np.sign(cj) * Pj for cj, Pj in zip(c, P)]   # signs moved into U_j",
          "p = np.zeros(8); p[:5] = np.sqrt(np.abs(c) / lam)",
          "v = p - np.eye(8)[0]",
          "PREP = np.eye(8) - 2 * np.outer(v, v) / (v @ v)  # Householder: PREP|0> = p",
          "SEL = sum(np.kron(np.diag(np.eye(8)[j]), U[j] if j < 5 else np.eye(8))",
          "          for j in range(8))",
          "W = np.kron(PREP.T, np.eye(8)) @ SEL @ np.kron(PREP, np.eye(8))",
          "print('lambda =', lam)",
          "print('max |block - H/lambda| =', np.abs(W[:8, :8] - H / lam).max())",
          "E = np.linalg.eigvalsh(H)",
          "print('E0 =', round(E[0], 4), ' ||H||/lambda =', round(abs(E).max() / lam, 4))",
          "print('P(success | ground state) =', round((E[0] / lam) ** 2, 4))",
        ],
      },
      after: [
        "Output: lambda = 4.1000000000000005; max |block − H/lambda| = 2.19 × 10⁻¹⁶; E0 = −2.7866; ‖H‖/lambda = 0.6797; P(success | ground state) = 0.4619. The longer check script for this page also confirms that W is unitary and Hermitian (each U_j squares to the identity and PREPARE is a real reflection), and that the operator-norm distance between the block and H/4.1 is 3.2 × 10⁻¹⁶.",
      ],
    },
    {
      heading: "Success probability of one LCU call, by input state",
      body: [
        "One call to W followed by a measurement of the index register succeeds with probability ‖H|ψ⟩‖²/λ² = ‖H|ψ⟩‖²/16.81. For an eigenstate with energy E this is (E/λ)², so states near the middle of the spectrum are hard to filter through one call, and states near the edges easy. The spectrum of this H is symmetric: ±2.7866, ±2.3563, ±0.7 and ±0.2697.",
      ],
      table: {
        caption: "Single-call success probability for the Ising LCU, computed in NumPy for this page. The last row averages over Haar-random inputs, tr(H²)/(8λ²) = Σα_j²/λ².",
        headers: ["Input", "‖H|ψ⟩‖²", "Success probability"],
        rows: [
          ["Ground state, E = −2.7866", "7.765", "0.4619"],
          ["Second state, E = −2.3563", "5.552", "0.3303"],
          ["|000⟩ (all spins up)", "5.47", "0.3254"],
          ["Eigenstate with E = −0.7", "0.49", "0.0292"],
          ["Eigenstate with E = −0.2697", "0.0727", "0.0043"],
          ["Random input (average)", "3.47", "0.2064"],
        ],
      },
      after: [
        "The |000⟩ row can be checked by hand: H|000⟩ = −2|000⟩ − 0.7(|100⟩ + |010⟩ + |001⟩), whose squared length is 4 + 3 × 0.49 = 5.47. These numbers are why a bare LCU call is not used as a filter on an unknown state, and why simulation instead applies LCU to e^(−iHτ), which is unitary, so that the success probability no longer depends on the input.",
      ],
    },
    {
      heading: "One Taylor segment of the Ising chain, traced",
      body: [
        "Take t = 1. Then T = λt = 4.1, r = ⌈4.1/ln 2⌉ = ⌈5.915⌉ = 6, and, using six equal segments, each has τ = 1/6 and λτ = 0.6833, slightly below ln 2 = 0.6931. The segment operator is Ṽ = Σ_{k≤K} (−iτH)^k/k!. In the direct encoding of Berry et al. each product of k terms gets its own index label, so the register must label Σ_{k≤K} 5^k tuples: 6 at K = 1, 31 at K = 2, 156 at K = 3 and 19,531 at K = 6. For K = 2 this page built the 31-term LCU explicitly, phases (−i)^k moved into the unitaries, on a 32-label register; its block matched Ṽ/s to 2.2 × 10⁻¹⁶.",
        "The weight sum s = Σ_{k≤K} 0.6833^k/k! approaches e^(0.6833) = 1.9805, not 2. A bare segment therefore succeeds with probability about 1/s², a little above 1/4, and one round of amplification gives sin²(3 arcsin(1/s)), a little below 1.",
      ],
      table: {
        caption: "One segment of length τ = 1/6 for the Ising chain (λτ = 0.6833). Segment error is the operator-norm distance ‖Ṽ − e^(−iHτ)‖; tail bound is Σ_{k>K} (λτ)^k/k!. All computed in NumPy and SciPy for this page.",
        headers: ["K", "Weight sum s", "Bare success 1/s²", "After one amplification round", "Segment error", "Tail bound"],
        rows: [
          ["1", "1.6833", "0.3529", "0.8904", "1.07 × 10⁻¹", "2.97 × 10⁻¹"],
          ["2", "1.9168", "0.2722", "0.9943", "1.66 × 10⁻²", "6.37 × 10⁻²"],
          ["3", "1.9700", "0.2577", "0.99930", "1.93 × 10⁻³", "1.05 × 10⁻²"],
          ["4", "1.9791", "0.2553", "0.99966", "1.80 × 10⁻⁴", "1.40 × 10⁻³"],
          ["5", "1.9803", "0.2550", "0.99970", "1.39 × 10⁻⁵", "1.57 × 10⁻⁴"],
          ["6", "1.9805", "0.2550", "0.99971", "9.24 × 10⁻⁷", "1.51 × 10⁻⁵"],
          ["8", "1.9805", "0.2550", "0.99971", "2.77 × 10⁻⁹", "9.60 × 10⁻⁸"],
        ],
      },
      after: [
        "Two facts stand out. The tail bound overestimates the true segment error by a factor of 3 to 35 here, because λ = 4.1 is larger than ‖H‖ = 2.79 and the bound uses λ. And without segmenting at all, the weight sum for the whole time would be about e^(4.1) = 60.3, a bare success probability of 2.7 × 10⁻⁴, and about 47 rounds of amplification that would no longer be exactly oblivious; segmentation turns one hopeless call into six easy ones.",
      ],
    },
    {
      heading: "Error of the whole simulation, and the cost of not padding to s = 2",
      body: [
        "The segment table says nothing yet about the end result. This page multiplied six amplified segments and compared them with exact e^(−iH) in two ways. In the first, each segment uses the robust amplification formula of Berry et al.’s Eq. 14 with the actual s = 1.9805. In the second, the weights are padded with a dummy term so that s = 2 exactly, as the paper recommends, which in that formula gives (3/2)Ṽ − (1/2)ṼṼ†Ṽ per segment.",
      ],
      table: {
        caption: "Total operator-norm error of six amplified Taylor segments against e^(−iH), t = 1, for the Ising chain. Index labels are Σ_{k≤K} 5^k. Computed in NumPy and SciPy for this page.",
        headers: ["K", "Index labels", "Error, s = 1.9805 unpadded", "Error, padded to s = 2"],
        rows: [
          ["3", "156", "4.52 × 10⁻³", "4.22 × 10⁻³"],
          ["4", "781", "1.41 × 10⁻³", "9.98 × 10⁻⁴"],
          ["5", "3,906", "8.95 × 10⁻⁴", "3.24 × 10⁻⁵"],
          ["6", "19,531", "8.79 × 10⁻⁴", "5.09 × 10⁻⁶"],
          ["7", "97,656", "8.78 × 10⁻⁴", "1.29 × 10⁻⁷"],
          ["8", "488,281", "8.78 × 10⁻⁴", "1.52 × 10⁻⁸"],
        ],
      },
      after: [
        "Without padding the error stalls at 8.8 × 10⁻⁴ however large K is, because the gap |s − 2| = 0.0195 enters each segment at first order, which is exactly the O(δ) dependence in the paper’s Eq. 15. With padding the error keeps falling with K. The paper’s own rule (tail at most ε/r) asks for K = 6 at ε = 10⁻³, while the padded circuit already reaches 10⁻³ at K = 4: the rule is safe and loose, by the triangle inequality and the λ-versus-‖H‖ gap.",
        "For t = 10 the same segment repeats 60 times and the padded errors scale almost exactly by 10: 1.29 × 10⁻⁶ at K = 7, 3.16 × 10⁻⁹ at K = 9 and 4.2 × 10⁻¹³ at K = 12.",
      ],
    },
    {
      heading: "Gate counts against target error: Taylor, Trotter and qubitization",
      body: [
        "The table below costs the Ising simulation three ways. For the Taylor method, K is the smallest order whose tail meets the paper’s ε/r rule, each segment uses the LCU circuit three times (W, W†, W), and each use applies K controlled copies of the Hamiltonian’s SELECT, so there are 3rK SELECT calls. Each SELECT applies seven controlled single-qubit Paulis (two per ZZ term, one per X term). The ancilla count 4K + 1 is a K-qubit unary register, K three-qubit index registers and one padding qubit. For second-order Trotter the Hamiltonian is split into its ZZ part and its X part, each a sum of commuting terms, and the smallest step count n with operator-norm error at most ε was found by bisection; merging half-steps gives 5n + 2 rotations. For qubitization the table gives the smallest degree d with 2Σ_{k>d} |J_k(λt)| ≤ ε, the Jacobi–Anger truncation that a qubitization circuit implements, as a proxy for its query count.",
      ],
      table: {
        caption: "Costs for H = −Z₁Z₂ − Z₂Z₃ − 0.7(X₁ + X₂ + X₃), λ = 4.1, computed in NumPy and SciPy for this page. Counts are for this 3-qubit example only and are not a forecast for large systems.",
        headers: ["t", "ε", "Segments r", "Order K", "SELECT calls 3rK", "Controlled Paulis", "Taylor ancillas", "Trotter-2 steps n", "Trotter-2 rotations", "Jacobi–Anger degree"],
        rows: [
          ["1", "10⁻³", "6", "6", "108", "756", "25", "23", "117", "9"],
          ["1", "10⁻⁶", "6", "8", "144", "1,008", "33", "718", "3,592", "13"],
          ["1", "10⁻⁹", "6", "11", "198", "1,386", "45", "22,684", "113,422", "17"],
          ["10", "10⁻³", "60", "7", "1,260", "8,820", "29", "594", "2,972", "52"],
          ["10", "10⁻⁶", "60", "9", "1,620", "11,340", "37", "18,780", "93,902", "60"],
          ["10", "10⁻⁹", "60", "12", "2,160", "15,120", "49", "593,876", "2,969,382", "66"],
        ],
      },
      after: [
        "Reading across: tightening ε by a factor of a million at t = 1 multiplies the Trotter steps by 986, close to the √(10⁶) = 1,000 expected for a second-order formula, while K goes from 6 to 11. Increasing t tenfold multiplies the Taylor segments by 10 and the Trotter steps by about 26 at ε = 10⁻³, close to the t^(3/2) = 31.6 expected from a second-order error bound. At low precision Trotter is cheaper once the ancillas and multi-controlled gates of the Taylor method are counted.",
        "Gate counts per SELECT depend on the construction. Sze and coauthors (2025) give 2^⌈log₂ L⌉(2n + 1) − n − 2 two-qubit gates for their multiplexed SELECT over L Pauli strings on n qubits; for L = 5 and n = 3 that formula gives 51, so the 108 SELECT calls in the first row would be of order 5,500 two-qubit gates before the unary control. This is an estimate from their formula, not a compiled circuit.",
      ],
    },
    {
      heading: "LCU oracles in published resource estimates",
      body: [
        "Most current fault-tolerant estimates no longer use the Taylor method, but they still build PREPARE and SELECT and pass them to qubitization. Babbush, Gidney, Berry, Wiebe, McClean, Paler, Fowler and Neven (arXiv:1805.03662, 2018) give, in the full text, a SELECT for electronic structure costing 12N + 8 log N + O(1) T gates on N spin-orbitals (their Fig. 14), a PREPARE costing 6N + O(µ + log N) (Fig. 16), and a general coefficient-loading PREPARE costing 4L + O(log 1/ε) T gates for L distinct coefficients. Phase estimation to energy error ΔE needs 2^m < √(2π) λ/ΔE walk steps (their Eq. 26; the constant reads as √2 × π = 4.443 in the extracted text, and that reading reproduces their tables), and Eq. 54 gives about 24 √(2π) λN/ΔE T gates for electronic structure.",
      ],
      table: {
        caption: "Three-dimensional spinful jellium at r_s = 10 Bohr and ΔE = 0.0016 Hartree. The first four columns are the authors’ reported values from Table III of arXiv:1805.03662; the last two were computed for this page from their Eqs. 26 and 54 and the SELECT formula.",
        headers: ["Spin-orbitals N", "λ (Hartree)", "Logical qubits", "Reported T count", "Walk steps 4.443 λ/ΔE", "SELECT T gates 12N + 8 log₂ N"],
        rows: [
          ["54", "5", "123", "1.8 × 10⁷", "1.39 × 10⁴", "694"],
          ["128", "23", "210", "1.9 × 10⁸", "6.39 × 10⁴", "1,592"],
          ["250", "64", "341", "1.1 × 10⁹", "1.78 × 10⁵", "3,064"],
          ["1024", "640", "1136", "4.3 × 10¹⁰", "1.78 × 10⁶", "12,368"],
        ],
      },
      after: [
        "Eq. 54 reproduces the reported T counts to within 4 percent in every row (1.80 × 10⁷, 1.96 × 10⁸, 1.07 × 10⁹ and 4.37 × 10¹⁰). The table also shows where the cost sits. SELECT grows linearly in N, but λ grows faster: from N = 54 to N = 1024 it rises by 128 times, a power-law exponent of ln 128/ln(1024/54) = 1.65, in line with the authors’ numerical observation of λ ≈ O(N^(5/3)) for jellium. The number of walk steps is set by λ, so most of the growth in the T count comes from λ, not from the oracles.",
        "The 2017 benchmark of Childs, Maslov, Nam, Ross and Su (arXiv:1711.10980) is the closest published head-to-head of the Taylor method against its rivals. For a 50-spin Heisenberg chain with random fields, h = 1, t = n and ε = 10⁻³, the authors report 171 qubits for the Taylor series algorithm, 67 for QSP and 50 for product formulas, and about 1.8 × 10⁸ CNOTs for segmented QSP with a rigorous bound against about 3 × 10⁶ CNOTs for product formulas with an empirical error bound. They give the Taylor method’s gate counts only in a figure and state that it used more gates than QSP, so QSP is preferred over it.",
      ],
    },
    {
      heading: "LCU outside simulation: linear systems and non-unitary functions",
      body: [
        "Childs, Kothari and Somma (arXiv:1511.02306) used LCU to replace phase estimation in the HHL linear-systems algorithm. Their Lemma 7, a non-unitary LCU lemma, takes M = Σ α_i T_i where each T_i is itself a block of a unitary U_i, and prepares M|b⟩/‖M|b⟩‖ with O(α/‖M|b⟩‖) expected uses of the state preparation and the unitaries, where α = Σ α_i. Here the success probability per attempt is (‖M|b⟩‖/α)² and oblivious amplification is not available, because the target M ≈ A⁻¹ is far from unitary; ordinary amplitude amplification with a reflection about |b⟩ is used.",
        "The paper gives two ways of writing 1/x as such a sum. The Fourier approach writes it as a discretised double integral, a weighted sum of time evolutions e^(−iAt) with times up to O(κ log(κ/ε)), and needs O(κ√log(κ/ε)) uses of Hamiltonian simulation (Theorem 3), giving O(dκ² log^2.5(κ/ε)) queries to the matrix oracle. The Chebyshev approach writes it as a polynomial of degree O(κ log(κ/ε)) and needs O(dκ² log²(dκ/ε)) queries (Theorem 4). Theorem 5 lowers the κ dependence to nearly linear with variable-time amplitude amplification. Against HHL’s poly(1/ε), this is the exponential improvement in precision of the title, and the same LCU pattern now appears inside QSVT, where a polynomial is applied directly without the sum.",
      ],
    },
    {
      heading: "What has been run on hardware, and what it showed",
      body: [
        "Ralli, Love, Tranter and Coveney (arXiv:2012.02765, 2021) used LCU inside a variational eigensolver for the hydrogen molecule in the STO-3G basis at 0.74 Å, reduced to two qubits, on IBM’s five-qubit ibmqx2. Their unitary-partitioning method groups anticommuting terms and rotates each group to a single Pauli with an operator R_l, which they apply as an LCU with one ancilla. For one group the table in the paper lists R_l = 0.09986 I + 0.99500 i X₀Y₁ and an ancilla state 0.3020|0⟩ + 0.9533|1⟩. Those amplitudes are exactly √(0.09986/1.09486) and √(0.99500/1.09486), the PREPARE amplitudes for λ = 1.0949, which this page checked; since R_l is unitary, the ideal success probability is 1/λ² = 0.834 for every input, a figure computed here, not reported by the authors. They report post-selected sample counts rather than a success probability, on a device with two-qubit gate errors of 2 to 5 percent.",
        "Sze, Tang, Dilkes, Muñoz Ramo, Duncan and Fitzpatrick at Quantinuum (arXiv:2501.18515, 2025) ran a truncated-Taylor LCU time evolution on the H1-1 trapped-ion computer. The model is a two-cavity Rabi–Hubbard system with at most two photons per cavity; its qubit Hamiltonian has 49 Pauli terms, symmetry tapering reduces it to five qubits, and the Taylor expansion at K = 8 has roughly 400 to 500 terms. The authors pre-select the terms that matter for their initial state, at most 11 Pauli strings, and compile SELECT with multiplexor gates. They report that this cut the circuit from about 13,400 two-qubit gates on 14 qubits to about 250 on 9 qubits, a 98 percent reduction, and that the hardware circuits had 175 to 180 two-qubit gates, run with 2,048 shots on H1-1 and 20,480 on the H1E emulator. Results are plotted as squared overlaps |⟨ψ(0)|ψ(t)⟩|² and success probabilities against Jt in (0, 1]; the authors note that hardware results deviate from the exact curve at early times.",
      ],
      bullets: [
        "Shown: small LCU circuits, including a full PREPARE–SELECT–PREPARE† Taylor propagator, run on real devices and produce results that can be compared with exact simulation.",
        "Shown: compilation choices (term pre-selection, multiplexed SELECT) change two-qubit gate counts by orders of magnitude; Sze et al. report multiplexed SELECT used about one sixth of the gates of unary iteration for their problem.",
        "Not shown: any problem size beyond exact classical simulation, any use of oblivious amplitude amplification at scale, or any advantage in time or accuracy over classical methods.",
      ],
    },
    {
      heading: "Open questions and how to read claims about LCU",
      body: [
        "The open problems are mostly about λ and constants rather than the circuit. How small can λ be made for a molecular Hamiltonian? How cheaply can PREPARE load millions of coefficients? When does a product formula with a tight error bound beat a block-encoding method at realistic precision? The 2017 benchmark above shows the answer depends on the instance.",
      ],
      bullets: [
        "Ask for λ and ‖H‖. A claimed query count means little without λ, and λ/‖H‖ tells how much the decomposition is costing; it is 1.47 for the Ising example on this page.",
        "Ask what is counted. Queries to SELECT, T gates, Toffolis, CNOTs and wall-clock hours differ by orders of magnitude for the same circuit.",
        "Check the precision. Logarithmic dependence on 1/ε matters most at high precision; at ε = 10⁻³ on small systems a product formula can be cheaper.",
        "Separate the oracle from the algorithm. LCU with the Taylor series, qubitization and QSVT can all use the same PREPARE and SELECT; a better oracle helps all of them.",
        "Treat hardware runs as demonstrations. Reported LCU experiments so far use up to about nine qubits and are compared with exact simulation.",
      ],
    },
  ],
  refs: [
    { title: "Hamiltonian simulation using linear combinations of unitary operations", url: "https://arxiv.org/abs/1202.5822", publisher: "A. M. Childs and N. Wiebe, arXiv:1202.5822 (2012), Quantum Information and Computation 12, 901–924", note: "Opened 24 December 2026. Abstract page: submission date 27 February 2012 and journal reference. Also opened the full text at arxiv.org/pdf/1202.5822: Lemma 2 (failure probability Δ²κ/(κ + 1)²), Theorem 3 with Eqs. 9–10, the multiproduct formula and Lemma 4, Theorem 1 cost with the e^(1.6√log) factor, Eqs. 77–81 and the Appendix A optimality remark." },
    { title: "Exponential improvement in precision for simulating sparse Hamiltonians", url: "https://arxiv.org/abs/1312.1414", publisher: "D. W. Berry, A. M. Childs, R. Cleve, R. Kothari, R. D. Somma, arXiv:1312.1414 (2013), DOI 10.1145/2591796.2591854", note: "Opened 24 December 2026. Abstract page: query count O(τ log(τ/ε)/log log(τ/ε)) with τ = d²‖H‖_max t, the additional two-qubit gate count, DOI and submission date 5 December 2013." },
    { title: "Simulating Hamiltonian dynamics with a truncated Taylor series", url: "https://arxiv.org/abs/1412.4687", publisher: "D. W. Berry, A. M. Childs, R. Cleve, R. Kothari, R. D. Somma, arXiv:1412.4687 (2014), DOI 10.1103/PhysRevLett.114.090502", note: "Opened 24 December 2026. Abstract page: truncated Taylor series applied with linear combinations of unitaries, logarithmic dependence on inverse precision described as optimal, Physical Review Letters DOI, submission date 15 December 2014." },
    { title: "Simulating Hamiltonian dynamics with a truncated Taylor series (full text)", url: "https://arxiv.org/pdf/1412.4687", publisher: "D. W. Berry, A. M. Childs, R. Cleve, R. Kothari, R. D. Somma, arXiv:1412.4687v1", note: "Opened 24 December 2026. Full-text PDF: segment choice T/r = ln 2 and r = ⌈T/ln 2⌉ with ancilla compensation, Eq. 12 (A = −W R W† R W), Eqs. 14–16 robust amplification, Eqs. 18–19 truncation order and tail rule, Eq. 22 ancilla count, Eq. 24 gate count for Pauli sums." },
    { title: "Hamiltonian simulation by qubitization", url: "https://arxiv.org/abs/1610.06546", publisher: "G. H. Low and I. L. Chuang, arXiv:1610.06546 (2016), published in Quantum, DOI 10.22331/q-2019-07-12-163", note: "Opened 24 December 2026. Abstract page: H as the projection of a unitary oracle onto a state from a second oracle, O(t + log 1/ε) queries, at most two additional ancilla qubits, submission date 20 October 2016 and DOI." },
    { title: "Quantum algorithm for systems of linear equations with exponentially improved dependence on precision", url: "https://arxiv.org/pdf/1511.02306", publisher: "A. M. Childs, R. Kothari, R. D. Somma, arXiv:1511.02306 (2015), DOI 10.1137/16M1087072", note: "Opened 24 December 2026. Full-text PDF: Lemma 7 (non-unitary LCU lemma), Theorems 3 and 4 query counts for the Fourier and Chebyshev approaches, Lemmas 11 and 14 for the series of 1/x, Theorem 5 with variable-time amplitude amplification." },
    { title: "Encoding electronic spectra in quantum circuits with linear T complexity", url: "https://arxiv.org/pdf/1805.03662", publisher: "R. Babbush, C. Gidney, D. W. Berry, N. Wiebe, J. McClean, A. Paler, A. Fowler, H. Neven, arXiv:1805.03662 (2018)", note: "Opened 24 December 2026. Full-text PDF: SELECT T count 12N + 8 log N + O(1), PREPARE 6N + O(µ + log N), coefficient loading 4L + O(log 1/ε), Eqs. 26, 27 and 54, the jellium remark λ ≈ O(N^(5/3)), and Table III rows for N = 54, 128, 250 and 1024." },
    { title: "Toward the first quantum simulation with quantum speedup", url: "https://arxiv.org/pdf/1711.10980", publisher: "A. M. Childs, D. Maslov, Y. Nam, N. J. Ross, Y. Su, arXiv:1711.10980 (2017)", note: "Opened 24 December 2026. Full-text PDF: Heisenberg chain with random fields, h = 1, t = n, ε = 10⁻³; 171 qubits for the Taylor series algorithm against 67 for QSP and 50 for product formulas at n = 50; about 1.8 × 10⁸ CNOTs for segmented QSP and 3 × 10⁶ for product formulas with empirical bounds; statement that QSP is preferred over the Taylor method." },
    { title: "Hamiltonian dynamics simulation using linear combination of unitaries on an ion trap quantum computer", url: "https://arxiv.org/pdf/2501.18515", publisher: "M. W. Sze, Y. Tang, S. Dilkes, D. Muñoz Ramo, R. Duncan, N. Fitzpatrick (Quantinuum), arXiv:2501.18515 (2025)", note: "Opened 24 December 2026. Full-text PDF: H1-1 device, Rabi–Hubbard model with 49 Pauli terms tapered to five qubits, K = 8, about 400 to 500 terms reduced to at most 11, 4 + 5 qubits, about 13,400 versus 250 two-qubit gates, 175 to 180 in the hardware circuits, 2,048 shots, the multiplexed SELECT gate formula, and the remark on early-time deviation." },
    { title: "Implementation of measurement reduction for the variational quantum eigensolver", url: "https://arxiv.org/pdf/2012.02765v2.pdf", publisher: "A. Ralli, P. J. Love, A. Tranter, P. V. Coveney, arXiv:2012.02765v2 (2021)", note: "Opened 24 December 2026. Full-text PDF: H₂ in STO-3G at 0.74 Å reduced to two qubits, LCU implementation of the unitary-partitioning rotation on ibmqx2, the coefficients and ancilla state in its Table VI, post-selected sample counts, and the reported device error rates." },
  ],
};
