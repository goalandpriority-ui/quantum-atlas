import type { DeepProfile } from "../deepTypes";

export const childsKothariSommaLinearSystemsPrecision2017Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Problem 1 and what the ε in the title measures",
      body: [
        "The paper’s Problem 1, the quantum linear systems problem, has five parts. A is an N × N Hermitian matrix with at most d nonzero entries per row and column. It is scaled so that ‖A‖ = 1 and every eigenvalue lies in D_κ = [−1, −1/κ] ∪ [1/κ, 1], which is what a known condition number κ means here. The oracle P_A answers two kinds of question: given a column j and an index ℓ, it returns the row of the ℓ-th nonzero entry; given a pair (j, k), it returns the entry A_jk. The oracle P_B prepares |b⟩, assumed to take time polynomial in log N. The output must be a state |x̃⟩ with ‖|x̃⟩ − |x⟩‖ ≤ ε, produced with probability at least 1/2 together with a flag that says whether the run succeeded.",
        "Two features of this definition carry through the whole paper. First, ε is a distance between quantum states, the error of the prepared |x⟩, not the error of any number read off afterwards. Second, the cost is counted in queries: how many times the algorithm calls P_A and P_B. Gate counts are given too, but the query count is the figure later papers compare against, and it is the one used in the tables on this page.",
        "A non-Hermitian matrix A is handled by solving the doubled system with the Hermitian block matrix [[0, A], [A†, 0]], which the paper notes keeps the condition number unchanged. The ±1/κ gap around zero matters for the method: the approximations of 1/x below only have to be accurate on D_κ, and they are allowed to do anything on the excluded interval (−1/κ, 1/κ), where 1/x blows up.",
      ],
    },
    {
      heading: "Why phase estimation ties HHL to 1/ε",
      body: [
        "The introduction states the obstacle directly: phase estimation needs Ω(1/ε) uses of a unitary to estimate its eigenvalues to precision ε, and HHL inherits that cost. The authors add that even with the best Hamiltonian-simulation method plugged into HHL, the total stays poly(1/ε). Their restatement of the HHL cost (Theorem 2 in their numbering) is O(dκ²/ε · poly(log(dκ/ε))) queries to P_A.",
        "Where the κ/ε comes from can be seen with one eigenvalue. Near λ = 1/κ, an absolute error δ in the estimate of λ gives a relative error of about δκ in 1/λ. Keeping that relative error at ε needs δ ≈ ε/κ, and phase estimation buys accuracy δ only by running e^(−iAt) for a time of order 1/δ = κ/ε. Amplitude amplification then has to repeat the whole procedure about κ times, because the 1/λ rotation leaves an amplitude as small as 1/κ on the success branch. That is the κ · κ/ε = κ²/ε leading term.",
        "The paper also explains why the obvious combination does not help. Ambainis’s variable-time amplitude amplification lowers the κ² to nearly κ, but, in the authors’ words, his approach “crucially uses phase estimation”, so applying it to their series methods would bring the ε dependence back to poly(1/ε). The fix had to remove phase estimation from the precision-critical step altogether, and the near-linear-κ version in Theorem 5 later reintroduces only a coarse kind of phase estimation that does not need ε accuracy.",
      ],
    },
    {
      heading: "Lemma 7: building A⁻¹|b⟩ from a weighted sum",
      body: [
        "Lemma 7 is the non-unitary linear-combination-of-unitaries lemma. Let M = Σᵢ αᵢTᵢ with αᵢ > 0, and suppose each Tᵢ, which need not be unitary, sits as a block inside a unitary Uᵢ: applying Uᵢ to |0…0⟩|φ⟩ gives |0…0⟩Tᵢ|φ⟩ plus a part orthogonal to the |0…0⟩ ancilla state. Let V prepare (1/√α) Σᵢ √αᵢ |i⟩ with α = Σᵢ αᵢ, and let U = Σᵢ |i⟩⟨i| ⊗ Uᵢ apply the right Uᵢ for each index. Running V, then U, then V† on |b⟩ leaves (1/α) M|b⟩ in the branch where all ancillas read zero.",
        "The success amplitude of one attempt is therefore ‖M|b⟩‖/α. The lemma uses amplitude amplification, which is possible because P_B can make fresh copies of |b⟩ and so a reflection about |b⟩ is available, and needs O(α/‖M|b⟩‖) uses of P_B, U and V in expectation. The output is M|b⟩/‖M|b⟩‖ exactly, with a success bit.",
        "Applied to M ≈ A⁻¹ this gives a clean cost formula. Every eigenvalue of A has size at most 1, so every eigenvalue of A⁻¹ has size at least 1 and ‖A⁻¹|b⟩‖ ≥ 1. The number of repetitions is then at most about α, the total weight of the series. The whole design problem reduces to two numbers for a series that approximates 1/x on D_κ: its total weight α, which sets the repetitions, and the cost of its most expensive term, which sets the price of each repetition. The next three sections compute both numbers for the paper’s two series.",
      ],
    },
    {
      heading: "The Fourier identity for 1/x, discretised at κ = 10 and κ = 50",
      body: [
        "The Fourier approach (Lemmas 11 and 12) starts from an exact identity: for x ≠ 0, 1/x = (i/√(2π)) ∫₀^∞ dy ∫ dz z e^(−z²/2) e^(−ixyz), the z integral running over the whole real line. The check is two lines. The z integral of z e^(−z²/2) e^(−ixyz) equals −i√(2π) x y e^(−x²y²/2), so the right side becomes ∫₀^∞ x y e^(−x²y²/2) dy, and that equals 1/x. A numerical quadrature for this page returned 10.000000, 2.000000 and 1.000000 at x = 0.1, 0.5 and 1. With x replaced by A, each e^(−ixyz) becomes a time evolution e^(−iA t) with t = yz, which Hamiltonian simulation can run.",
        "Three cuts turn the integral into a finite sum, and each has an error that can be written down. Cutting y at Y loses e^(−x²Y²/2)/x, largest at x = 1/κ, so Y = κ√(2 ln(4κ/ε)) keeps that loss at ε/4. Cutting z at ±Z loses at most Y√(2/π) e^(−Z²/2), which fixes Z. Replacing the integrals by sums with steps Δy and Δz adds discretisation error. The longest evolution time is Y·Z, and the total weight of the sum is close to Y√(2/π). Both grow like κ times a power of √log(κ/ε), which is where Theorem 3’s O(κ√log(κ/ε)) simulations and times up to O(κ log(κ/ε)) come from.",
        "The table puts numbers on this. For each case the sum was built with the paper’s grid y_j = jΔy and z_k = kΔz and evaluated at 300 points of [1/κ, 1]. The step Δz = 2π/(Y + 2Z) avoids aliasing of the fastest phase. For Δy this page used √(3ε), not the paper’s Θ(ε/√log(κ/ε)): because the y integrand vanishes at y = 0, the left-endpoint rule has error close to Δy² x/12, and the coarser step still met the target in every case. The paper’s choice is a safe sufficient step; the difference changes only the number of terms, and through log₂ of it the ancilla count, not the number of queries.",
      ],
      table: {
        caption: "Fourier-series approximation of 1/x on [1/κ, 1], error budget ε/4 per truncation. All values computed for this page with NumPy 2.5.3; the HHL column is the clock-time scale κ/ε with constants omitted.",
        headers: ["κ, ε", "Y, Z", "Longest time Y·Z", "Terms J × (2K + 1)", "Ancilla qubits", "Weight α", "Max error found", "HHL κ/ε"],
        rows: [
          ["10, 10⁻²", "40.7, 4.35", "177", "236 × 69 = 16,284", "14", "32.6", "2.7 × 10⁻³", "10³"],
          ["10, 10⁻⁴", "50.8, 5.35", "272", "2,933 × 106 = 310,898", "19", "40.5", "2.9 × 10⁻⁵", "10⁵"],
          ["50, 10⁻³", "247.0, 5.21", "1,287", "4,511 × 428 = 1,930,708", "21", "197.1", "2.6 × 10⁻⁴", "5 × 10⁴"],
        ],
      },
      after: [
        "Read across the κ = 10 rows. Tightening ε a hundredfold multiplies HHL’s clock time by 100, from 10³ to 10⁵, while the longest Fourier evolution grows from 177 to 272 and the weight from 32.6 to 40.5. Multiplying weight by longest time gives a rough total evolution time per output state: 5,770 and 11,016, against κ²/ε = 10⁴ and 10⁶ for HHL’s leading term. At ε = 10⁻² the two leading terms are within a factor of two of each other; the gap opens only as ε shrinks. These products ignore every constant and the simulation overhead, so they illustrate the scaling, not a real gate count.",
      ],
    },
    {
      heading: "The Chebyshev route by hand: b = 3, then b = 757",
      body: [
        "The Chebyshev approach avoids Hamiltonian simulation. Its starting point (Lemma 17) is f(x) = (1 − (1 − x²)^b)/x. On D_κ the difference from 1/x is (1 − x²)^b/|x|, largest at |x| = 1/κ, where it equals κ(1 − 1/κ²)^b, so it falls below any target once b is of order κ² log(κ/ε). Unlike 1/x, f is a polynomial of degree 2b − 1, and Lemma 18 gives its exact expansion in odd Chebyshev polynomials: f(x) = 4 Σⱼ (−1)^j [Σ_{i=j+1}^{b} C(2b, b+i)/2^(2b)] T_{2j+1}(x), with j from 0 to b − 1. The bracket is the probability that a fair coin tossed 2b times shows at least b + j + 1 heads, which makes the coefficients easy to compute and shows why they fall off fast: they are binomial tail probabilities.",
        "Take b = 3 to see the formula work. For six tosses, P(at least 4 heads) = 22/64, P(at least 5) = 7/64 and P(at least 6) = 1/64. The coefficients are 4 × 22/64 = 11/8, −4 × 7/64 = −7/16 and 4 × 1/64 = 1/16, so f(x) = (11/8)T₁(x) − (7/16)T₃(x) + (1/16)T₅(x). Substituting T₁ = x, T₃ = 4x³ − 3x and T₅ = 16x⁵ − 20x³ + 5x gives 3x − 3x³ + x⁵, which is exactly (1 − (1 − x²)³)/x expanded. At x = 1/2 this is 1.15625 against 1/x = 2, an error of 0.84375 = (3/4)³/(1/2), as the error formula says. A κ = 2 problem with ε = 10⁻² needs b = 21 to bring that error under ε/2. All of these figures were computed for this page.",
        "Each T_n(A/d) is produced exactly by a quantum walk. The paper’s walk operator is W = S(2TT† − 1), with S a swap and T an isometry built from P_A at a cost of O(1) queries per step. Lemma 16 shows that n steps act as W^n T|ψ⟩ = T T_n(H)|ψ⟩ + (orthogonal part) with H = A/d, so T_n(H) costs O(n) queries. In Lemma 7’s language, the Tᵢ are the Chebyshev polynomials, the weight α is the sum of the absolute coefficients (1.875 in the b = 3 example), and the most expensive term is the highest degree kept. Lemma 14 says how many terms to keep: with b = κ² log(κ/ε) the first j₀ + 1 terms, j₀ = √(b log(4b/ε)), approximate 1/x to within 2ε. Because the binomial tail drops off after about √b terms, the degree needed is of order κ log(κ/ε), far below the 2b − 1 of f itself. For κ = 10 and ε = 10⁻², b = 757 and only 66 odd terms, degree 131, are needed, as the next table shows.",
      ],
    },
    {
      heading: "Polynomial degree against precision for κ = 10, 50 and 200",
      body: [
        "This is the worked example for the page’s central question: how fast does the work grow when ε shrinks? For each κ and ε the calculation chose the smallest b that keeps f within ε/2 of 1/x, then added odd Chebyshev terms of Lemma 18’s series one at a time until the maximum error on [1/κ, 1], checked at 4,000 points, was at most ε. The weight α is the sum of the absolute values of the kept coefficients. The Lemma 14 column applies the paper’s formulas b = κ² ln(κ/ε) and degree 2√(b ln(4b/ε)) + 1, reading log as the natural logarithm, which is an assumption made for this page; the lemma is a sufficient bound, so it should come out larger than the degree actually needed, and it does.",
      ],
      table: {
        caption: "Odd Chebyshev approximations of 1/x on [1/κ, 1]. Degree found, weight α and the product α × degree (a rough query count with constants set to 1) computed for this page with NumPy 2.5.3 and SciPy 1.18.1; HHL leading term κ²/ε with constants omitted.",
        headers: ["κ", "ε", "b used", "Degree found", "Lemma 14 degree", "Weight α", "α × degree", "HHL κ²/ε"],
        rows: [
          ["10", "10⁻²", "757", "131", "187", "31.0", "4,065", "10⁴"],
          ["10", "10⁻⁴", "1,215", "213", "286", "39.3", "8,377", "10⁶"],
          ["10", "10⁻⁶", "1,673", "305", "383", "46.1", "14,076", "10⁸"],
          ["10", "10⁻⁸", "2,131", "395", "478", "52.1", "20,574", "10¹⁰"],
          ["50", "10⁻²", "23,022", "775", "1,167", "171.2", "132,674", "2.5 × 10⁵"],
          ["50", "10⁻⁸", "57,554", "2,143", "2,621", "270.7", "580,115", "2.5 × 10¹¹"],
          ["200", "10⁻²", "423,861", "3,697", "5,471", "734.6", "2,715,869", "4 × 10⁶"],
          ["200", "10⁻⁸", "976,474", "9,143", "11,288", "1,115.0", "10,194,691", "4 × 10¹²"],
        ],
      },
      after: [
        "Three patterns are visible. Each hundredfold tightening of ε adds a roughly fixed amount to the degree (82, then 92, then 90 for κ = 10), the signature of log(1/ε) growth, while HHL’s κ²/ε gains a factor of 100 each time. Across all rows the degree found is between 1.82 and 1.93 times κ ln(κ/ε), matching the κ log(κ/ε) order of Lemma 14. And the product α × degree grows like κ² times logarithms, the κ² that Theorem 4 still carries; at κ = 200 and ε = 10⁻² it is within a factor of two of HHL’s 4 × 10⁶, so for loose precision and large κ the series method’s advantage in this rough count is small.",
      ],
      code: {
        caption: "Finding the Chebyshev degree for κ = 10. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1 for the binomial tail). Output: degree 131, 213, 305 and 395 for ε = 10⁻², 10⁻⁴, 10⁻⁶ and 10⁻⁸, with b = 757, 1215, 1673 and 2131.",
        lines: [
          "import numpy as np, math",
          "from scipy.stats import binom",
          "def degree_needed(kappa, eps):",
          "    # b large enough that (1-(1-x^2)^b)/x is within eps/2 of 1/x on [1/kappa, 1]",
          "    b = math.ceil(math.log(2*kappa/eps) / -math.log(1 - 1/kappa**2))",
          "    x = np.geomspace(1/kappa, 1, 4000); theta = np.arccos(x)",
          "    g = np.zeros_like(x); j = 0",
          "    while True:   # add odd Chebyshev terms until the max error is <= eps",
          "        c = 4 * (-1)**j * binom.sf(b + j, 2*b, 0.5)",
          "        g += c * np.cos((2*j + 1) * theta)",
          "        if np.max(np.abs(g - 1/x)) <= eps:",
          "            return b, 2*j + 1",
          "        j += 1",
          "for eps in [1e-2, 1e-4, 1e-6, 1e-8]:",
          "    b, d = degree_needed(10, eps)",
          "    print(f\"kappa=10 eps={eps:.0e}  b={b}  degree={d}  HHL kappa/eps={10/eps:.0e}\")",
        ],
      },
    },
    {
      heading: "Removing a factor of κ: eigenvalue buckets and variable-time amplification",
      body: [
        "Both series cost about κ² because two things scale with κ: the weight α (the repetitions) and the longest term (the price of each repetition). Variable-time amplitude amplification attacks the product. Ambainis’s idea, used in the paper as Theorem 21, is that an algorithm whose branches stop at different times can be amplified at a cost of O(t_max + t_avg/√p_succ) times polylogarithmic factors, where t_max is the longest running time, p_succ the success probability and t_avg = √(Σⱼ pⱼtⱼ²) a root-mean-square stopping time. If most of the weight sits on branches that finish early, the cost is set by t_avg, not t_max.",
        "For a linear system the natural stopping time depends on the eigenvalue. An eigenvalue near 1 needs only a short approximation of 1/x, one near 1/κ needs the longest. The paper’s Lemma 22, a “gapped” phase estimation, sorts eigenvalues into buckets whose sizes change exponentially (picture ranges such as [1/2, 1], [1/4, 1/2], [1/8, 1/4] and so on down to 1/κ), with enough accuracy to tell buckets apart but no more, and the algorithm then applies, in each branch, an approximation of 1/x that is only as long as that bucket needs. Because separating buckets of doubling size needs only constant relative accuracy, this phase estimation does not bring back a 1/ε cost, and Theorem 5 ends at Õ(dκ) queries.",
        "The same mechanism explains the κ′ remark in Theorem 5. If |b⟩ has no weight on eigenvectors with eigenvalues below 1/κ′, no branch ever runs long, and κ′ replaces κ. This also lets the algorithm handle a singular A when b avoids the null space, a case the basic Problem 1 excludes.",
      ],
    },
    {
      heading: "Linear-system solvers after 2017, ranked by query count",
      body: [
        "The paper left two gaps: the series methods are quadratic in κ, and Theorem 5 is linear in κ only up to polylogarithmic factors and needs the variable-time machinery. Later work closed both. The table lists rows from Table 1 of Gao, Ji and Liu’s September 2026 preprint, which splits each solver’s cost into queries to the block encoding U_A of the matrix and to the state preparation U_b. In their notation p_succ = ‖A⁻¹b‖²/κ², so 1/√p_succ = κ/‖A⁻¹b‖, which is at most κ. Rows whose cells the extracted table text showed garbled are left out.",
      ],
      table: {
        caption: "Query complexities as listed in Table 1 of Gao, Ji and Liu, arXiv:2609.33686 (2026). Labels are theirs; the last row is their own claimed result, a preprint not yet peer reviewed as far as the pages opened show.",
        headers: ["Label in source", "Main technique", "Queries to U_A", "Queries to U_b"],
        rows: [
          ["CKS17", "Linear combination of quantum walks", "O((κ/√p_succ) polylog(κ/ε))", "O((1/√p_succ) log(κ/ε))"],
          ["CKS17", "Gapped phase estimation + quantum walk + VTAA", "O(κ polylog(κ/ε))", "O(κ polylog(κ/ε))"],
          ["SSO19", "Randomised adiabatic evolution", "O((κ/ε) log κ)", "O((κ/ε) log κ)"],
          ["AL22", "Continuous-time adiabatic evolution", "O(κ polylog(κ/ε))", "O(κ polylog(κ/ε))"],
          ["LT20", "Eigenstate filtering", "O(κ log(κ/ε))", "O(κ log(κ/ε))"],
          ["CAS+22", "Discrete adiabatic evolution", "O(κ log(1/ε))", "garbled in source"],
          ["JLP+25", "Randomised adiabatic evolution + filtering", "O(κ log(1/ε))", "O(κ log(1/ε))"],
          ["Gao, Ji, Liu (2026)", "Separate state preparation and precision refinement", "O(κ log(1/ε))", "O(κ/s), s = ‖A⁻¹b‖ in the normalised setting"],
        ],
      },
      after: [
        "The SSO19 row is Subaşı, Somma and Orsucci’s adiabatic-inspired method, whose abstract gives O(κ² log κ/ε) for a first algorithm and O(κ log κ/ε) for a second; Somma is a co-author of both that paper and the 2017 one. It traded the log(1/ε) of this paper for simplicity, avoiding phase estimation, variable-time amplification and large ancilla registers. Costa and co-authors’ abstract then reports O(κ log(1/ε)) with a discrete adiabatic theorem and says this matches a known lower bound and is optimal in the combined κ and ε scaling. Morales and co-authors’ 2024 survey lists this paper’s Fourier and Chebyshev methods as O(log(N) s κ polylog(sκ/ε)) in the sparse-oracle model, which is the Theorem 5 form.",
      ],
    },
    {
      heading: "Five ways the result is misread",
      body: [
        "The title’s “exponentially improved” is accurate and narrow, and it is easy to quote more widely than it applies. These are the misreadings that the paper’s own text or its successors contradict.",
      ],
      bullets: [
        "“Quantum linear solvers now cost log(1/ε) end to end.” Only the state-preparation error improved. The paper notes, citing HHL, that estimating an expectation value ⟨x|M|x⟩ to precision ε cannot cost poly(log(1/ε)) unless BQP = PP, so the final readout still costs about 1/ε repetitions.",
        "“The paper beats HHL in every parameter.” Theorems 3 and 4 keep a κ² factor, and the tables above show that at loose precision such as ε = 10⁻² the leading terms are close. Only Theorem 5 improves κ, and only up to polylogarithmic factors.",
        "“It removes the HHL caveats.” Aaronson’s four caveats, about loading b, applying A, the condition number and reading out x, are all about the problem setup. This paper changes how A⁻¹ is applied and nothing about the setup.",
        "“It has been dequantized.” Tang’s 2018 algorithm and the framework of Chia and co-authors cover close-to-low-rank matrices with ℓ²-norm sampling access. A sparse, well-conditioned, full-rank A given by oracles is outside those assumptions.",
        "“It was demonstrated on hardware.” The paper reports no experiment, and the closest run found for this page, Wen and co-authors’ four-qubit NMR solution of an 8-dimensional system, used an adiabatic-inspired algorithm, not this paper’s circuits.",
      ],
      after: [
        "Two questions the paper raised are still being worked on. One is constant factors: the 2017 bounds are asymptotic, and concrete gate counts for linear solvers came only later and for other algorithms. The other is which inputs make the speedup real, which Aaronson framed in 2015 and which no improvement in ε can settle.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum algorithm for systems of linear equations with exponentially improved dependence on precision",
      url: "https://arxiv.org/abs/1511.02306",
      publisher: "arXiv (A. M. Childs, R. Kothari, R. D. Somma), 2015; SIAM Journal on Computing 46 (2017), DOI 10.1137/16M1087072",
      note: "Opened 29 December 2026. Abstract page: checked the title, the three authors, v1 of 7 November 2015, v2 of 29 September 2017, the DOI and the abstract’s poly(log N, 1/ε) to polynomial in log(1/ε) claim. The full text at arxiv.org/pdf/1511.02306 was also opened: checked the affiliations, Problem 1 and its oracles, Lemma 7, Lemmas 11, 12, 14 and 17 to 19 with their parameters, the walk W = S(2TT† − 1) and Lemma 16, Theorems 2 to 5 with their query and gate counts, Theorem 21 and Lemma 22, the Ω(1/ε) remark on phase estimation, the quote on Ambainis’s use of phase estimation, the BQP = PP remark, the citations of the 2015 simulation papers and the finite element application.",
    },
    {
      title: "Papers by Andrew Childs",
      url: "https://www.cs.umd.edu/%7Eamchilds/papers/",
      publisher: "University of Maryland, Department of Computer Science",
      note: "Opened 29 December 2026. Checked the entry for this paper (SIAM Journal on Computing 46, 1920–1950, 2017, presented at QIP 2016) and the later entries by Berry, Childs, Ostrander and Wang (Communications in Mathematical Physics 356, 2017), Childs and Liu (2020) and Childs, Liu and Ostrander (Quantum 5, 2021) on differential equations.",
    },
    {
      title: "Variable time amplitude amplification and a faster quantum algorithm for solving systems of linear equations",
      url: "https://arxiv.org/abs/1010.4458",
      publisher: "arXiv (A. Ambainis), 2010",
      note: "Opened 29 December 2026. Checked the submission date of 21 October 2010 and the abstract: amplitude amplification for branches that stop at different times, and the claimed improvement of the HHL running time from O(κ² log N) to O(κ log³κ log N).",
    },
    {
      title: "Quantum algorithms for systems of linear equations inspired by adiabatic quantum computing",
      url: "https://arxiv.org/abs/1805.10549",
      publisher: "arXiv (Y. Subaşı, R. D. Somma, D. Orsucci), 2018; Physical Review Letters 122, 060504, DOI 10.1103/PhysRevLett.122.060504",
      note: "Opened 29 December 2026. Checked the submission date of 26 May 2018, the DOI and the abstract: evolution randomisation, O(κ² log κ/ε) and O(κ log κ/ε) running times, and the absence of phase estimation, variable-time amplification and large ancilla registers.",
    },
    {
      title: "Optimal scaling quantum linear systems solver via discrete adiabatic theorem",
      url: "https://arxiv.org/abs/2111.08152",
      publisher: "arXiv (P. C. S. Costa, D. An, Y. R. Sanders, Y. Su, R. Babbush, D. W. Berry), 2021",
      note: "Opened 29 December 2026. Checked the submission date of 16 November 2021 and the abstract: a discrete adiabatic theorem, O(κ log(1/ε)) query complexity, the statement that it matches a known lower bound and is optimal in combined κ and ε scaling, and that earlier adiabatic solvers were off by a log κ factor.",
    },
    {
      title: "Simultaneously Query-Optimal Quantum Linear-System Algorithm",
      url: "https://arxiv.org/abs/2609.33686",
      publisher: "arXiv (M. Gao, Z. Ji, C. Liu), 2026",
      note: "Opened 29 December 2026. Abstract page: checked the authors and the submission date of 27 September 2026. The full text at arxiv.org/pdf/2609.33686 was also opened: checked the claimed O(κ log(1/ε)) queries to U_A and O(κ/s) to U_b with matching lower bounds, the definition p_succ = ‖A⁻¹b‖²/κ², and the rows of Table 1 used on this page, leaving out cells that the extracted text showed garbled.",
    },
    {
      title: "Quantum singular value transformation and beyond: exponential improvements for quantum matrix arithmetics",
      url: "https://arxiv.org/abs/1806.01838",
      publisher: "arXiv (A. Gilyén, Y. Su, G. H. Low, N. Wiebe), 2018; STOC 2019, DOI 10.1145/3313276.3316366",
      note: "Opened 29 December 2026. Checked the submission date of 5 June 2018, the DOI and the abstract’s statement that the framework covers implementing the Moore–Penrose pseudoinverse with exponential precision.",
    },
    {
      title: "Read the fine print",
      url: "https://www.nature.com/articles/nphys3272",
      publisher: "Nature Physics 11, 291–293 (2015), S. Aaronson, DOI 10.1038/nphys3272",
      note: "Opened 29 December 2026. Checked the title, author, volume, pages and DOI on the journal page. The author’s copy at scottaaronson.com/papers/qml.pdf was also opened: checked the four caveats for HHL (input, applying the matrix, condition number, output) and that the article does not discuss the Childs–Kothari–Somma algorithm.",
    },
    {
      title: "A quantum-inspired classical algorithm for recommendation systems",
      url: "https://arxiv.org/abs/1807.04271",
      publisher: "arXiv (E. Tang), 2018; STOC 2019, DOI 10.1145/3313276.3316310",
      note: "Opened 29 December 2026. Checked the submission date of 10 July 2018, the DOI and the abstract: ℓ²-norm sampling access, a rank-k sample in time O(poly(k) log(mn)), and the conclusion that the Kerenidis–Prakash algorithm gives no exponential speedup.",
    },
    {
      title: "Sampling-based sublinear low-rank matrix arithmetic framework for dequantizing quantum machine learning",
      url: "https://arxiv.org/abs/1910.06151",
      publisher: "arXiv (N.-H. Chia, A. Gilyén, T. Li, H.-H. Lin, E. Tang, C. Wang), 2019; STOC 2020, DOI 10.1145/3357713.3384314",
      note: "Opened 29 December 2026. Checked the submission date of 14 October 2019, the DOI and the abstract: classical counterparts of singular value transformation for close-to-low-rank matrices under sampling assumptions, and the claim that in the QRAM input model these do not give exponential speedups.",
    },
    {
      title: "Experimental realization of quantum algorithms for linear system inspired by adiabatic quantum computing",
      url: "https://arxiv.org/abs/1806.03295",
      publisher: "arXiv (J. Wen, X. Kong, S. Wei, B. Wang, T. Xin, G. Long), 2018; Physical Review A 99, 012320, DOI 10.1103/PhysRevA.99.012320",
      note: "Opened 29 December 2026. Checked the submission date of 8 June 2018, the DOI and the abstract: an NMR experiment with four qubits solving an 8-dimensional linear system with an adiabatic-inspired algorithm. The abstract gives no fidelity figures, so none are quoted here.",
    },
    {
      title: "Quantum Linear System Solvers: A Survey of Algorithms and Applications",
      url: "https://arxiv.org/abs/2411.02522v3",
      publisher: "arXiv (M. E. S. Morales, L. Pira, P. Schleich, K. Koor, P. C. S. Costa, D. An, A. Aspuru-Guzik, L. Lin, P. Rebentrost, D. W. Berry), 2024",
      note: "Opened 29 December 2026. Abstract page: checked the authors and the dates (4 November 2024, v3 9 January 2025). The full text at arxiv.org/pdf/2411.02522v3 was also opened: checked Section IV A 2 on LCU implementations of the inverse, the description of the Fourier and Chebyshev approaches, the remark that the Chebyshev approach can be recovered with QSVT, and the Table I row listing this paper at O(log(N) s κ polylog(sκ/ε)).",
    },
  ],
};
