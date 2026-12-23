import type { DeepProfile } from "../deepTypes";

export const hhlAlgorithm: DeepProfile = {
  checkedOn: "December 23, 2026",
  sections: [
    {
      heading: "What the 2009 paper proves: a state, a bit, and a κ²/ε bill",
      body: [
        "Harrow, Hassidim and Lloyd frame the task in their abstract as approximating an expectation value such as x†Mx, not as finding x. Section I scales A so that its singular values lie between 1/κ and 1, which fixes κ as the ratio of the largest to the smallest eigenvalue size. Section V makes the output precise: the algorithm produces a bit that equals 1 with probability ⟨x|M|x⟩ ± ε, where |x⟩ is the normalised solution. Everything else in the analysis is the cost of producing that bit.",
        "The cost has three named parts. Phase estimation runs the evolution e^(iAt) for times up to t₀ = O(κ/ε), long enough to separate eigenvalues near 1/κ to relative accuracy ε. The rotation constant is C = O(1/κ), so the post-selected ancilla succeeds with probability at least Ω(1/κ²). Amplitude amplification brings the number of repetitions to O(κ); because the success probability is not known in advance, Appendix A1 uses a schedule of geometrically growing repetitions and reaches constant success with at most 4κ of them. Section II combines these with the cost of simulating an s-sparse Hamiltonian to give Õ(log(N) s² κ²/ε).",
        "Section I is explicit about what the algorithm cannot do: reading out all components of x would need at least N runs, and the dependence on error is worse than that of classical solvers. Appendix A5 states the estimation version of the problem at Õ(log(N) κ² s²/ε³).",
      ],
      bullets: [
        "Hardness (Section III): a quantum circuit on n qubits with T gates can be simulated by inverting an O(1)-sparse matrix of dimension O(2ⁿκ), with κ = O(T²) for a positive definite construction or O(T) otherwise. So the matrix-inversion problem is BQP-complete.",
        "Consequence for κ (Section III): an algorithm running in κ^(1−δ) polylog(N) for any δ > 0 would imply BQP = PSPACE.",
        "Consequence for ε (Section III): improving the error dependence of the estimation task to poly log(1/ε) would imply that BQP contains PP. The error here is the error of the estimated expectation value, which is why later algorithms with poly log(1/ε) state-preparation error do not contradict it.",
        "Classical baseline (abstract and Section III): conjugate gradient at O(N s √κ log(1/ε)) for positive definite A and O(N s κ log(1/ε)) otherwise.",
      ],
    },
    {
      heading: "A 4×4 indefinite system with b = |++⟩",
      body: [
        "The site’s HHL lesson works the 2×2 matrix with rows (1.5, 0.5) and (0.5, 1.5) and b = (1, 0); that is also the matrix of the 2013 photonic experiment by Cai et al. The HHL lab guides use 4×4 matrices with Hadamard-basis eigenvectors and positive eigenvalues 1, 0.7, 0.4 and 0.2. This page uses a different case on purpose: a 4×4 matrix with a negative eigenvalue, eigenvectors built from the 3-4-5 triangle, two non-zero entries per row, and a right-hand side that costs only two Hadamard gates to load.",
        "A = (1/25)[[20, 0, 0, 60], [0, 34, 12, 0], [0, 12, 41, 0], [60, 0, 0, 55]], that is, rows (0.8, 0, 0, 2.4), (0, 1.36, 0.48, 0), (0, 0.48, 1.64, 0) and (2.4, 0, 0, 2.2). The matrix splits into two 2×2 blocks, on indices {0, 3} and {1, 2}. The first block has trace 3 and determinant −4, so eigenvalues 4 and −1; the second has trace 3 and determinant 2, so eigenvalues 2 and 1. Hence κ = 4/1 = 4, and A is indefinite, so the conjugate gradient bound that applies is the O(N s κ) one, not the √κ one.",
      ],
      table: {
        caption: "Eigen-decomposition of the example and the weights of b = (1, 1, 1, 1)/2. Computed for this page with NumPy 2.5.3; each eigenvector was checked against A u = λ u.",
        headers: ["Eigenvalue λ", "Eigenvector u", "Weight β = ⟨u|b⟩", "β/λ (component of x)"],
        rows: [
          ["4", "(3, 0, 0, 4)/5", "0.7", "0.175"],
          ["2", "(0, 3, 4, 0)/5", "0.7", "0.35"],
          ["1", "(0, 4, −3, 0)/5", "0.1", "0.1"],
          ["−1", "(4, 0, 0, −3)/5", "0.1", "−0.1"],
        ],
      },
      after: [
        "Adding the four eigenvectors with these coefficients gives x = (0.025, 0.29, 0.22, 0.2), which is (5, 58, 44, 40)/200. Direct substitution confirms A x = b: the first row gives 0.8 × 0.025 + 2.4 × 0.2 = 0.5. The squared length is ‖x‖² = 0.173125 = 6925/40000, so the target state is |x⟩ = (5, 58, 44, 40)/√6925 ≈ (0.0601, 0.6970, 0.5287, 0.4807). Note that 98% of b sits on the two large eigenvalues, yet the two small ones contribute 0.02/0.173125 ≈ 11.6% of ‖x‖², because their components are divided by 1 rather than by 2 or 4.",
      ],
    },
    {
      heading: "Tracing the seven-qubit circuit: clock values, rotation angles, success probability",
      body: [
        "The circuit has 2 data qubits, a 4-qubit clock and 1 ancilla. Choose t₀ = 2π/16, so that U = e^(iAt₀) gives an eigenvector the phase λ/16 of a full turn. Clock qubit j controls U^(2ʲ) for j = 0 to 3, which is 15 applications of e^(iAπ/8) in total. Because every λ/16 is a whole number of sixteenths, phase estimation is exact: after the inverse Fourier transform the state is 0.7|u₄⟩|0100⟩ + 0.7|u₂⟩|0010⟩ + 0.1|u₁⟩|0001⟩ + 0.1|u₋₁⟩|1111⟩, where 1111 is 15, read as −1 in two’s complement.",
        "The rotation sets the ancilla’s |1⟩ amplitude to C/λ with C = 1, the smallest eigenvalue size. After uncomputing the clock, the ancilla-1 branch holds Σ β(C/λ)|u⟩, and its squared length is the success probability.",
      ],
      table: {
        caption: "Stage-by-stage numbers for the example with a 4-qubit clock and C = 1. Values computed for this page. The full seven-qubit circuit was also simulated gate by gate with Qiskit 2.6.3 (Statevector) on 23 December 2026 and returned P = 0.173125 and the target state with fidelity 1.",
        headers: ["Eigenvalue", "Clock bits (signed value)", "Ry angle 2 arcsin(C/λ)", "Ancilla |1⟩ amplitude", "Contribution β²C²/λ² to P"],
        rows: [
          ["4", "0100 (4)", "0.5054 rad = 28.96°", "0.25", "0.49/16 = 0.030625"],
          ["2", "0010 (2)", "1.0472 rad = 60°", "0.5", "0.49/4 = 0.1225"],
          ["1", "0001 (1)", "π = 180°", "1", "0.01"],
          ["−1", "1111 (−1)", "−π = −180°", "−1", "0.01"],
          ["Total", "", "", "", "0.173125"],
        ],
      },
      code: {
        caption: "Eigenbasis model of the circuit, with exact phase estimation and a signed clock. Run on 23 December 2026 with Python 3.13, NumPy 2.5.3; the printed output follows the listing as comments.",
        lines: [
          "import numpy as np",
          "A = np.array([[20, 0, 0, 60], [0, 34, 12, 0], [0, 12, 41, 0], [60, 0, 0, 55]]) / 25",
          "b = np.full(4, 0.5)                       # |++> on two data qubits",
          "lam, U = np.linalg.eigh(A)                # eigenvalues -1, 1, 2, 4",
          "beta = U.T @ b                            # weights of b on the eigenvectors",
          "def hhl(n_clock, C=1.0):",
          "    d = 2 ** n_clock                      # t0 = 2*pi/d, so eigenvalue L lands on clock value L",
          "    k = np.round(lam) % d                 # exact phase estimation: clock value of each eigenvalue",
          "    signed = np.where(k < d // 2, k, k - d)   # signed (twos-complement) clock reading",
          "    out = U @ (beta * C / signed)         # ancilla-|1> branch after uncomputing the clock",
          "    return out @ out, out / np.linalg.norm(out)",
          "x = np.linalg.solve(A, b); x_hat = x / np.linalg.norm(x)",
          "print(\"eigenvalues\", lam, \" beta\", beta.round(3))",
          "print(\"classical x\", x, \" x*200\", (200 * x).round(3))",
          "for n in (4, 3):",
          "    p, state = hhl(n)",
          "    print(f\"clock {n}: P(ancilla=1) {p:.6f}  state {state.round(4)}  fidelity {(state @ x_hat) ** 2:.4f}\")",
          "print(\"P(|00>,|01>,|10>,|11>)\", (x_hat ** 2).round(5), \" <Z on first qubit>\", round(x_hat @ np.diag([1, 1, -1, -1]) @ x_hat, 5))",
          "# output:",
          "# eigenvalues [-1.  1.  2.  4.]  beta [ 0.1 -0.1 -0.7 -0.7]",
          "# classical x [0.025 0.29  0.22  0.2  ]  x*200 [ 5. 58. 44. 40.]",
          "# clock 4: P(ancilla=1) 0.173125  state [0.0601 0.697  0.5287 0.4807]  fidelity 1.0000",
          "# clock 3: P(ancilla=1) 0.173125  state [-0.4446  0.697   0.5287 -0.1923]  fidelity 0.4176",
          "# P(|00>,|01>,|10>,|11>) [0.00361 0.48578 0.27957 0.23105]  <Z on first qubit> -0.02123",
        ],
      },
      after: [
        "The success probability equals ‖x‖² exactly. That is a general identity when ‖b‖ = 1 and C equals the smallest eigenvalue size, and it gives a quick sanity check on any HHL simulation: P = C²‖A⁻¹b‖². The eigenvector signs returned by NumPy differ from the table (the weights print as −0.7 and −0.1), which changes nothing in the output because each eigenvector appears twice in U diag(·) Uᵀ.",
      ],
    },
    {
      heading: "From |x⟩ to numbers: what each readout costs",
      body: [
        "Measuring the two data qubits of |x⟩ in the computational basis gives 00, 01, 10 and 11 with probabilities 25/6925 = 0.0036, 3364/6925 = 0.4858, 1936/6925 = 0.2796 and 1600/6925 = 0.2310. These are squares, so a computational-basis measurement never reveals a sign; here all four entries of x happen to be positive, but the circuit would give the same statistics for (−5, 58, −44, 40). Signs need an interference measurement, for example an overlap with a reference state: ⟨b|x⟩ = 147/(2√6925) ≈ 0.8832.",
        "Each estimate below is a binomial or ±1 average, so its standard deviation after n successful runs is √(variance/n). Dividing by the success probability 0.173125 gives the number of full attempts without amplitude amplification.",
      ],
      table: {
        caption: "Runs needed for one-standard-deviation targets on the example’s output. Computed for this page; “successful runs” are runs with ancilla outcome 1.",
        headers: ["Quantity", "Exact value", "Target", "Successful runs", "Attempts at P = 0.173125"],
        rows: [
          ["⟨Z⟩ on the first data qubit", "−147/6925 ≈ −0.0212", "± 0.01", "about 9,995", "about 57,700"],
          ["⟨Z⟩ on the first data qubit", "−0.0212", "± 0.005", "about 39,980", "about 230,900"],
          ["P(00), the smallest entry squared", "0.00361", "10% relative", "about 27,600", "about 159,400"],
          ["⟨Z⟩ on the second data qubit", "−3003/6925 ≈ −0.4336", "± 0.01", "about 8,120", "about 46,900"],
        ],
      },
      after: [
        "Amplitude amplification changes only the last column. The ancilla amplitude is sin θ with θ = arcsin(√0.173125) = 0.4291 rad, and k rounds give success sin²((2k + 1)θ): 0.1731, 0.9218, 0.7044 and 0.0188 for k = 0, 1, 2, 3. One round is right here; three rounds overshoot almost to zero. A real run does not know θ in advance, which is why HHL’s Appendix A1 uses a growing schedule rather than a fixed count.",
        "The first row is the useful warning. An observable whose value is close to zero needs about 1/δ² samples to fix even its sign, and nothing in the quantum part of the algorithm reduces that; amplitude estimation can improve 1/δ² to about 1/δ, at the price of a much deeper circuit.",
      ],
    },
    {
      heading: "When the clock is too small: the eigenvalue 4 read as −4",
      body: [
        "A clock of m qubits read in two’s complement represents the integers −2^(m−1) to 2^(m−1) − 1. With m = 3 and t₀ = 2π/8, the eigenvalues still land on whole clock values, but the range is −4 to 3, so the eigenvalue 4 gives clock value 4, which reads as −4. The rotation then applies −1/4 instead of +1/4 to that component.",
        "The output becomes (−0.4446, 0.6970, 0.5287, −0.1923) instead of (0.0601, 0.6970, 0.5287, 0.4807), a fidelity of 0.4176 with the true solution. The success probability is still exactly 0.173125, because flipping a sign does not change any squared amplitude. A check of the ancilla statistics alone would not reveal the error. The Qiskit simulation with a 3-qubit clock reproduced both numbers, and a 5-qubit clock with t₀ = 2π/32 gave fidelity 1 again.",
        "The rule that follows: if t₀ is chosen so the smallest eigenvalue size lands on clock value 1, the largest lands on κ, so a signed clock needs 2^(m−1) − 1 ≥ κ, or m ≥ log₂(κ + 1) + 1 qubits, before any extra bits for eigenvalues that are not whole multiples of the grid step. For κ = 4 that gives m = 4, as used above. Real matrices do not have eigenvalues on a grid, so the probability spreads over neighbouring clock values; the site’s HHL lesson and lab guides show that smearing, and this page does not repeat it.",
      ],
    },
    {
      heading: "Shrinking two eigenvalues: κ from 4 to 128 in one table",
      body: [
        "Keep the eigenvectors and b of the example, keep the eigenvalues 4 and 2, and replace 1 and −1 by 1/m and −1/m for m = 1, 2, 4, 8, 16, 32, so that κ = 4m. Set C = 1/m and choose t₀ = 2πm/2ⁿ so that 1/m lands on clock value 1. The table compares this b with the worst case for success probability, b equal to the eigenvector of the largest eigenvalue, where P = C²/16 = 1/κ² exactly.",
      ],
      table: {
        caption: "Condition-number sweep for the example family. Computed for this page with NumPy 2.5.3. Rounds are the integer k nearest below π/(4θ), with the success probability after k rounds in brackets. Illustrations, not hardware data.",
        headers: ["κ", "Clock qubits", "U applications per phase estimation", "P, b = |++⟩", "Rounds (success)", "P, worst-case b", "Rounds (success)", "Weight of |x⟩ on the two small-eigenvalue directions"],
        rows: [
          ["4", "4", "15", "0.1731", "1 (0.922)", "0.0625", "3 (0.961)", "0.116"],
          ["8", "5", "31", "0.0583", "3 (0.982)", "0.0156", "6 (0.997)", "0.343"],
          ["16", "6", "63", "0.0296", "4 (0.9998)", "0.00391", "12 (0.99995)", "0.676"],
          ["32", "7", "127", "0.0224", "5 (0.993)", "0.000977", "25 (0.9995)", "0.893"],
          ["64", "8", "255", "0.0206", "5 (0.9998)", "0.000244", "50 (0.99995)", "0.971"],
          ["128", "9", "511", "0.0201", "5 (0.99998)", "0.0000610", "100 (0.9999998)", "0.993"],
        ],
      },
      after: [
        "Three effects show. First, the total evolution time per phase estimation, (2ⁿ − 1)t₀, is about 2πm, so it grows in proportion to κ, as Section II of the paper predicts. Second, the success probability depends on where b points: for |++⟩ it levels off at 0.02, the weight of b on the small-eigenvalue directions, while for the worst-case b it falls as 1/κ² and the amplification rounds grow as κ. Third, the solution itself changes character: by κ = 128 more than 99% of |x⟩ lies along the two eigenvectors that carry only 2% of b, so a small error in those components of b, or in their estimated eigenvalues, dominates the answer. That sensitivity belongs to the linear system, and no algorithm removes it.",
      ],
    },
    {
      heading: "From κ²/ε to κ log(1/ε): solvers that replaced the original circuit",
      body: [
        "Two costs in HHL looked improvable: the κ² that comes from multiplying order-κ evolution time by order-κ amplification rounds, and the 1/ε that comes from phase estimation. Ambainis (arXiv:1010.4458, 2010) attacked the first with variable-time amplitude amplification, which stops the computation early on branches with large eigenvalues; the abstract states an improvement from O(κ² log N) to O(κ log³κ log N). Childs, Kothari and Somma (arXiv:1511.02306, 2015) attacked the second by writing A⁻¹ as a Fourier or Chebyshev series and implementing the series directly, which their abstract says bypasses phase estimation and makes the cost polynomial in log(1/ε). The site’s LCU and QSVT lessons explain those two implementation techniques.",
      ],
      table: {
        caption: "Query complexities of quantum linear-system solvers as listed in Table I of Costa et al. (arXiv:2111.08152); the Ambainis row is taken from the abstract of that paper instead, because the PDF rendering of that table row was garbled.",
        headers: ["Year", "Solver", "Query complexity"],
        rows: [
          ["2008", "Harrow, Hassidim, Lloyd", "O(κ²/ε)"],
          ["2010", "Ambainis (variable-time amplitude amplification)", "O(κ log³κ log N) against O(κ² log N), from the abstract"],
          ["2017", "Childs, Kothari, Somma", "O(κ polylog(κ/ε))"],
          ["2018", "Subaşı, Somma, Orsucci", "O((κ log κ)/ε)"],
          ["2019", "An, Lin", "O(κ polylog(κ/ε))"],
          ["2019", "Lin, Tong", "O(κ log(κ/ε))"],
          ["2021", "Costa, An, Sanders, Su, Babbush, Berry", "O(κ log(1/ε)), matching the lower bound"],
        ],
      },
      after: [
        "Costa et al. prove that O(κ log(1/ε)) is optimal by matching a lower bound of Ω(κ log(1/ε)) that they credit to Harrow and Kothari. Their Section V also gives concrete constants: with the numerically fitted error constant of about 638, about 834κ steps of the discrete adiabatic walk reach success probability at least 1/2, followed by a filtering step of at most κ ln(2/ε) block-encoding calls. As an illustration computed for this page, at κ = 100 and ε = 0.01 that is 83,400 walk steps plus about 530 filter calls, against κ²/ε = 10⁶ for the leading term of HHL with its constant omitted. The comparison is between leading terms only, and each “query” is a call to a block encoding of A whose own gate cost depends on the matrix.",
      ],
    },
    {
      heading: "Hardware so far: the 2013 photonic 2×2 runs",
      body: [
        "Both experiments below were posted to arXiv in February 2013 and both solve 2×2 systems with eigenvalues chosen so that one or two clock bits represent them exactly. They test whether the full sequence (phase estimation, rotation, uncomputation, post-selection) can be run coherently; at this size the classical answer is trivial, so they say nothing about speed.",
      ],
      table: {
        caption: "HHL hardware demonstrations whose papers were opened for this page, with the values reported by the authors.",
        headers: ["Experiment", "Platform and size", "System solved", "Reported output fidelities"],
        rows: [
          ["Cai et al., USTC (arXiv:1302.4310)", "Linear optics, four photonic qubits, four controlled gates", "A = [[1.5, 0.5], [0.5, 1.5]], eigenvalues 1 and 2; b = (1, 1)/√2, (1, −1)/√2 and (1, 0)", "0.993(3), 0.825(13) and 0.836(16)"],
          ["Barz et al. (arXiv:1302.1210)", "Polarisation-encoded photons; circuit reduced to two qubits with two consecutive CNOT gates", "A = R†diag(λ₁, λ₂)R with eigenvalue pairs such as 1/2 and 3/4", "0.953 ± 0.026 and 0.976 ± 0.010 for the two rotations of Figure 3; 0.647 to 0.981 across all inputs"],
        ],
      },
      after: [
        "Both papers name their limits. Cai et al. attribute the lower fidelities for two of the inputs to higher-order photon emission and to post-selection in the CNOT gates, and note that a larger matrix needs more register qubits and more controlled gates. Barz et al. note that with one eigenvalue qubit the two eigenvalues may differ only in their last binary digit, that the success probability is (λ₁/λ₂)², and that their result gives expectation values rather than the solution vector. This page lists only experiments whose papers were opened for it.",
      ],
    },
    {
      heading: "A costed application: scattering with N = 332,020,680",
      body: [
        "Scherer, Valiron, Mau, Alexander, van den Berg and Chapuran (arXiv:1505.06552, posted May 2015) compiled HHL down to logical gates for a concrete problem: the electromagnetic scattering cross section of a square target, discretised by finite elements. Their accounting includes the oracles that supply matrix entries, which earlier analyses usually left out, and they found that Hamiltonian simulation and its oracle calls dominate.",
      ],
      table: {
        caption: "Inputs and estimates reported by Scherer et al. (authors’ values; one run, logical gates, no error-correction overhead), with a classical illustration computed for this page.",
        headers: ["Quantity", "Value", "Note"],
        rows: [
          ["System size N", "332,020,680", "Finite-element grid of 12,885 × 12,885 vertices"],
          ["Non-zero entries per row", "7", "Arranged in 9 bands"],
          ["Condition number κ", "10⁴", "Taken from the problem specification; the authors’ own estimate differed"],
          ["Accuracy ε", "0.01", ""],
          ["Circuit width", "about 340 qubits; order 10⁸ with oracles", "Authors’ estimate"],
          ["Circuit depth", "order 10²⁵; order 10²⁹ with oracles", "Authors’ estimate"],
          ["Time at 1 ns per logical gate", "about 3 × 10⁸ years", "Authors’ figure for depth 10²⁵"],
          ["Classical CG, N s κ ln(1/ε)", "about 1.1 × 10¹⁴ operations", "Illustration for this page, constants omitted; 1.1 × 10¹² with √κ"],
        ],
      },
      after: [
        "The last row is a rough order-of-magnitude count, not a benchmark: at 10¹⁰ simple operations per second, 1.1 × 10¹⁴ operations is about three hours on one machine. The authors’ conclusion is that resource requirements must fall by many orders of magnitude before such an application is practical. The newer solvers in the previous section improve the κ and ε factors, but no comparable end-to-end estimate that uses them was opened for this page.",
      ],
    },
    {
      heading: "Dequantization, the fine print, and how to read an HHL headline",
      body: [
        "Aaronson’s 2015 commentary names four conditions: |b⟩ must be loaded quickly, which usually needs a fairly uniform vector or a QRAM holding partial sums; e^(−iAt) must be applied quickly; κ must not grow polynomially with N; and the user must be content with a quantum state. The commentary adds that a QRAM must be passive, since a memory with a processor per entry would let a classical parallel algorithm solve the system in O(log² n) steps.",
        "Tang (arXiv:1807.04271, 2018) showed what happens when the loading assumption is given to a classical computer too. With a data structure that supports length-squared sampling of rows and entries, the classical algorithm in that paper samples from a rank-k approximation in O(poly(k) log(mn)) time, matching the quantum recommendation algorithm of Kerenidis and Prakash up to polynomial factors. Chia, Gilyén, Li, Lin, Tang and Wang (arXiv:1910.06151) turned this into a framework covering low-rank regression, principal component analysis, support vector machines and singular value transformations. Their bound for low-rank inversion grows as ‖A‖_F⁶‖A‖²²/(σ²⁸η⁶ε⁶), polylogarithmic in dimension but steeply polynomial in the other parameters. They also note that a QRAM data structure gives exactly this sampling access, so QRAM-based quantum algorithms for low-rank data cannot be exponentially faster, while block encodings from sparsity are out of reach of their techniques and sparse matrix inversion stays BQP-complete.",
      ],
      bullets: [
        "Ask how |b⟩ is prepared. If b is arbitrary classical data, count the loading circuit; if the answer is a QRAM, ask whether a sampling-based classical algorithm gets the same access.",
        "Ask how κ grows with N for the actual application, and whether a preconditioner was used and costed.",
        "Ask what is read out. One expectation value to error δ costs order 1/δ² runs; a full vector costs at least N.",
        "Ask what the classical comparison is: the best solver with the same output requirement, not dense Gaussian elimination.",
        "For hardware news, ask the matrix size and whether the eigenvalues were chosen to fit the clock, and read reported fidelities as checks of the circuit, not of a speedup.",
      ],
    },
  ],
  refs: [
    { title: "Quantum algorithm for solving linear systems of equations", url: "https://arxiv.org/pdf/0811.3171", publisher: "arXiv:0811.3171, A. W. Harrow, A. Hassidim, S. Lloyd; Physical Review Letters 103, 150502 (2009)", note: "Opened 23 December 2026. Full-text PDF (v3, 30 September 2009); the abstract page, also opened, gives the 19 November 2008 submission date and DOI 10.1103/PhysRevLett.103.150502, and the published version in MIT’s DSpace repository, also opened, shows publication on 7 October 2009. Checked the problem framing as estimating x†Mx, singular values scaled into [1/κ, 1], t₀ = O(κ/ε), C = O(1/κ), success probability Ω(1/κ²), O(κ) amplification rounds and at most 4κ in Appendix A1, the running time Õ(log(N) s² κ²/ε), the conjugate gradient costs O(N s √κ log(1/ε)) and O(N s κ log(1/ε)), the N-runs remark on readout, the Hermitian embedding of a non-Hermitian A, and the Section III hardness statements on κ^(1−δ) and poly log(1/ε)." },
    { title: "Read the fine print", url: "https://scottaaronson.com/papers/qml.pdf", publisher: "S. Aaronson, Nature Physics 11, 291–293 (2015), author’s PDF", note: "Opened 23 December 2026. Author’s PDF; the Nature Physics article page, also opened, gives volume 11, pages 291–293 and the year 2015. Checked the four caveats (loading b, applying e^(−iAt), conditioning, quantum-state output), the running time described as roughly log(n) κ s/ε, the passive-QRAM remark with the O(log² n) parallel classical alternative, and the account of Clader, Jacobs and Sprouse not ruling out a comparable classical algorithm." },
    { title: "Variable time amplitude amplification and a faster quantum algorithm for solving systems of linear equations", url: "https://arxiv.org/abs/1010.4458", publisher: "arXiv:1010.4458, A. Ambainis (2010)", note: "Opened 23 December 2026. Abstract page. Checked the 21 October 2010 submission date and the stated improvement of the HHL running time from O(κ² log N) to O(κ log³κ log N)." },
    { title: "Quantum algorithm for systems of linear equations with exponentially improved dependence on precision", url: "https://arxiv.org/abs/1511.02306v2", publisher: "arXiv:1511.02306, A. M. Childs, R. Kothari, R. D. Somma, DOI 10.1137/16M1087072", note: "Opened 23 December 2026. Abstract page (v2). Checked the 7 November 2015 submission date, the claim of running time polynomial in log(1/ε) with essentially unchanged dependence on other parameters, and the use of Fourier and Chebyshev series representations to bypass phase estimation." },
    { title: "Optimal scaling quantum linear systems solver via discrete adiabatic theorem", url: "https://arxiv.org/pdf/2111.08152", publisher: "arXiv:2111.08152, P. C. S. Costa, D. An, Y. R. Sanders, Y. Su, R. Babbush, D. W. Berry (2021)", note: "Opened 23 December 2026. Full-text PDF. Checked Table I of earlier solvers and their query complexities, the main result O(κ log(1/ε)) and its optimality against the Ω(κ log(1/ε)) lower bound, the numerically fitted constant of about 638, the estimate of about 834κ walk steps for success probability at least 1/2, and the filtering cost of at most κ ln(2/ε) block-encoding calls." },
    { title: "A quantum-inspired classical algorithm for recommendation systems", url: "https://arxiv.org/abs/1807.04271v3", publisher: "arXiv:1807.04271, E. Tang, DOI 10.1145/3313276.3316310", note: "Opened 23 December 2026. Abstract page (v3). Checked the 10 July 2018 submission date, the O(poly(k) log(mn)) running time for sampling from a rank-k approximation given an ℓ²-norm sampling data structure, and the conclusion that the Kerenidis–Prakash algorithm does not give an exponential speedup." },
    { title: "Sampling-based sublinear low-rank matrix arithmetic framework for dequantizing quantum machine learning", url: "https://arxiv.org/pdf/1910.06151", publisher: "arXiv:1910.06151, N.-H. Chia, A. Gilyén, T. Li, H.-H. Lin, E. Tang, C. Wang", note: "Opened 23 December 2026. Full-text PDF. Checked the list of dequantized tasks, the definition of sampling and query access, the remark that a QRAM data structure provides that access, the low-rank inversion bound with ‖A‖_F⁶‖A‖²² over σ²⁸η⁶ε⁶, and the statements that sparsity-based block encodings remain out of reach and that sparse matrix inversion is BQP-complete." },
    { title: "Experimental quantum computing to solve systems of linear equations", url: "https://arxiv.org/pdf/1302.4310", publisher: "arXiv:1302.4310, X.-D. Cai, C. Weedbrook, Z.-E. Su, M.-C. Chen, M. Gu, M.-J. Zhu, L. Li, N.-L. Liu, C.-Y. Lu, J.-W. Pan (2013)", note: "Opened 23 December 2026. Full-text PDF. Checked the four-photonic-qubit circuit with four controlled gates, the matrix [[1.5, 0.5], [0.5, 1.5]] with eigenvalues 1 and 2, the three input vectors, the fidelities 0.993(3), 0.825(13) and 0.836(16), and the stated limits from photon sources, detectors and post-selected CNOT gates." },
    { title: "Solving systems of linear equations on a quantum computer", url: "https://www.arxiv.org/pdf/1302.1210", publisher: "arXiv:1302.1210, S. Barz, I. Kassal, M. Ringbauer, Y. O. Lipp, B. Dakić, A. Aspuru-Guzik, P. Walther (2013)", note: "Opened 23 December 2026. Full-text PDF. Checked the polarisation-encoded photonic implementation reduced to two qubits with two consecutive CNOT gates, the eigenvalue pairs such as 1/2 and 3/4, the fidelities 0.953 ± 0.026 and 0.976 ± 0.010 in Figure 3 and the overall range 0.647 to 0.981, the success probability (λ₁/λ₂)², and the description as proof-of-principle." },
    { title: "Concrete resource analysis of the quantum linear system algorithm used to compute the electromagnetic scattering cross section of a 2D target", url: "https://arxiv.org/pdf/1505.06552", publisher: "arXiv:1505.06552, A. Scherer, B. Valiron, S.-C. Mau, S. Alexander, E. van den Berg, T. E. Chapuran, DOI 10.1007/s11128-016-1495-5", note: "Opened 23 December 2026. Full-text PDF; the abstract page, also opened, gives the 25 May 2015 submission date and the DOI. Checked N = 332,020,680 from a 12,885 × 12,885 grid, 7 non-zeros per row in 9 bands, κ = 10⁴, ε = 0.01, width about 340 (order 10⁸ with oracles), depth order 10²⁵ (order 10²⁹ with oracles), the Trotter factor of about 2.5 × 10¹², the figure of about 3 × 10⁸ years at 1 ns per gate, and the conclusion that oracle costs dominate." },
  ],
};
