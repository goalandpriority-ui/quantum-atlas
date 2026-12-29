import type { DeepProfile } from "../deepTypes";

export const ambainisQuantumAdversaryLowerBounds2000Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Theorem 2 stated in plain words, and the matrix form it later took",
      body: [
        "Ambainis’s general theorem asks for three choices. X is a set of inputs on which the function is 0, Y is a set of inputs on which it is 1, and R is a set of pairs (x, y), one from each side, that you consider hard to tell apart.",
        "Then you count. m is the smallest number of partners any x has in Y. m′ is the smallest number of partners any y has in X. For a fixed x and a fixed position i, look at x’s partners and count how many of them differ from x at position i; ℓ is the largest such count over all x and i. ℓ′ is the same count from the y side. The theorem says that any algorithm that answers correctly with probability at least 1 − ε, for some ε below 1/2, makes Ω(√(mm′/(ℓℓ′))) queries.",
        "Later papers rewrote the theorem in the language of matrices, and that form is now standard. Put a nonnegative symmetric matrix Γ on all inputs, with Γ_xy = 0 whenever f(x) = f(y). For each position i let Γ_i keep only the entries for pairs that differ at i. Høyer, Lee and Špalek define ADV(f) as the largest value of ‖Γ‖ / max_i ‖Γ_i‖, where ‖·‖ is the spectral norm, and quote Barnum, Saks and Szegedy’s theorem that Q_ε(f) ≥ (1 − 2√(ε(1−ε)))/2 · ADV(f). Taking Γ to be the 0-1 matrix of Ambainis’s relation R gives back Theorem 2, because the spectral norm of a 0-1 matrix is at least √(mm′) and the norm of each Γ_i is at most √(ℓℓ′).",
      ],
      bullets: [
        "Smallest example, computed for this page: OR on 4 bits, with X = {0000} and Y the four strings with a single 1. Γ is a 5 × 5 star with ones between 0000 and each weight-one string. Its spectral norm is 2.",
        "Each Γ_i keeps a single entry, the pair 0000 and the string with its 1 at position i, so ‖Γ_i‖ = 1 for all four positions.",
        "The ratio is 2 = √4, the familiar √N for search, obtained here from a five-input matrix rather than from counting arguments.",
      ],
    },
    {
      heading: "The entanglement bookkeeping, one query at a time",
      body: [
        "The proof in Sections 3 to 5 treats the input as a quantum register that the algorithm never measures and asks what the algorithm’s queries do to that register’s reduced density matrix.",
        "Start the joint system in the state that puts amplitude 1/√(2|X|) on each x in X and 1/√(2|Y|) on each y in Y, with the algorithm’s workspace in its fixed starting state. Because the workspace is not yet correlated with the input, the reduced density matrix ρ₀ of the input register is a rank-one matrix whose entry for any pair (x, y) has size 1/(2√(|X||Y|)). Summed over the pairs in R, these entries give the starting weight S₀.",
        "Gates between queries act only on the workspace, so they do not change ρ at all. Only queries can. A query to position i multiplies by −1 the parts of the state where the input has x_i = 1, and so it changes an off-diagonal entry ρ_xy only if x and y differ at position i. That is why the counts ℓ and ℓ′ appear: they say how many of the weight’s terms a single position can touch.",
        "At the end of the algorithm the workspace for input x must point to answer f(x) with probability at least 1 − ε. Lemma 1 of the paper uses the Cauchy–Schwarz inequality on the answer register to show that, when f(x) ≠ f(y), the entry ρ_xy has shrunk to at most 2√(ε(1−ε)) times its starting size. At ε = 0 that factor is 0, so the entries vanish; at ε = 1/3 it is about 0.943, so they need only shrink by about 6 percent. The weight must fall from S₀ to at most 2√(ε(1−ε))·S₀.",
        "The last step bounds the fall per query. Ambainis writes the change in each touched entry as a product of two amplitudes and splits it with the inequality 2ab ≤ c·a² + b²/c, choosing c = √(ℓ′/ℓ). Summing over pairs and using the four counts, the weight falls by at most an amount proportional to √(ℓℓ′) per query, while the total fall required is proportional to (1 − 2√(ε(1−ε)))·√(mm′). Dividing one by the other gives the theorem.",
      ],
    },
    {
      heading: "Worked example: an AND of four ORs on 16 bits",
      body: [
        "Theorem 4 of the paper is the bound for an AND of ORs, and it is easiest to understand by building the relation for a small case and counting everything by brute force. Take N = 16 bits split into 4 blocks of 4. The function is 1 when every block contains at least one 1.",
        "Follow Ambainis’s choice. One side holds inputs with exactly one 1 in every block; the AND of ORs is 1 on all of them. There are 4 choices of position in each of the 4 blocks, so 4⁴ = 256 such inputs. The other side holds inputs with one block entirely zero and exactly one 1 in each of the other three blocks; the function is 0 on all of them. There are 4 choices for the empty block and 4³ = 64 fillings of the rest, again 256 inputs. Two inputs are related when they differ in exactly one bit, which means one of them has a 1 where the other has an empty block.",
        "Now count, exactly as Theorem 2 asks. An input with a 1 in every block can be turned into a related input by deleting any one of its four 1s, so it has m = 4 partners. An input with an empty block can be turned into a related input by putting a 1 in any of the four positions of that block, so m′ = 4. Fix an input and a position i: among its partners, only one differs from it at i, because each partner differs in exactly one position. So ℓ = ℓ′ = 1.",
        "The bound is √(mm′/(ℓℓ′)) = √(4 × 4 / 1) = 4, which is √16. In general, with √N blocks of √N bits the same counting gives m = m′ = √N and ℓ = ℓ′ = 1, so the bound is √N. The script below confirms the counts and the matrix form at the same time: the 256 × 256 relation matrix has spectral norm 4, and each of its 16 pieces Γ_i is a partial matching with norm 1.",
        "To see what the bound means in queries, multiply by the error constant. At ε = 0.01 the constant (1 − 2√(ε(1−ε)))/2 is about 0.4005, so the proven bound for this 16-bit case is about 1.6 queries, computed for this page. The content of the theorem is the √N growth: for a million bits in 1,000 blocks of 1,000 it means Ω(1,000) queries.",
      ],
      table: {
        caption: "Counts for the 16-bit AND of ORs, found by enumerating every input (computed for this page).",
        headers: ["Quantity", "Meaning", "Value"],
        rows: [
          ["Inputs with a 1 in every block", "Function value 1", "256"],
          ["Inputs with one empty block", "Function value 0", "256"],
          ["Related pairs", "Differ in exactly one bit", "1,024"],
          ["m", "Partners of each value-1 input", "4"],
          ["m′", "Partners of each value-0 input", "4"],
          ["ℓ and ℓ′", "Partners differing at any one position", "1 and 1"],
          ["√(mm′/(ℓℓ′))", "Theorem 2 value", "4"],
          ["‖Γ‖ / max_i ‖Γ_i‖", "Spectral form of the same relation", "4.0 / 1.0 = 4"],
        ],
      },
      code: {
        caption: "Building the 16-bit relation and its spectral adversary ratio. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import itertools, numpy as np",
          "k = 4  # four OR blocks of four bits, N = 16",
          "ones = list(itertools.product(range(k), repeat=k))      # every block has one 1",
          "zeros = [(z, p) for z in range(k) for p in itertools.product(range(k), repeat=k - 1)]",
          "def bits_one(pos):",
          "    x = np.zeros(k * k, int); x[[j * k + q for j, q in enumerate(pos)]] = 1; return x",
          "def bits_zero(z, p):",
          "    x = np.zeros(k * k, int); it = iter(p)",
          "    for j in range(k):",
          "        if j != z: x[j * k + next(it)] = 1",
          "    return x",
          "A = np.array([bits_one(p) for p in ones]); B = np.array([bits_zero(z, p) for z, p in zeros])",
          "G = ((A[:, None, :] != B[None, :, :]).sum(2) == 1).astype(float)   # relation: differ in one bit",
          "norm = np.linalg.norm(G, 2)",
          "parts = [np.linalg.norm(G * (A[:, i][:, None] != B[:, i][None, :]), 2) for i in range(k * k)]",
          "print(\"inputs per side:\", len(A), len(B), \" related pairs:\", int(G.sum()))",
          "print(\"||Gamma|| =\", round(norm, 6), \" max_i ||Gamma_i|| =\", round(max(parts), 6))",
          "print(\"adversary bound =\", round(norm / max(parts), 6))",
          "# Output:",
          "# inputs per side: 256 256  related pairs: 1024",
          "# ||Gamma|| = 4.0  max_i ||Gamma_i|| = 1.0",
          "# adversary bound = 4.0",
        ],
      },
    },
    {
      heading: "Why inverting a permutation needed the sharper Theorem 6",
      body: [
        "Section 6 is where the basic theorem fails and has to be repaired, and the repair is the seed of the weighted adversaries that followed. The problem: the input x₁ … x_n is a permutation of 1 … n, and the algorithm must find the index i with x_i = 1. Ambainis turns it into a yes-no question by asking whether that index is even or odd.",
        "His relation pairs a permutation x whose 1 sits at an even position with the permutation y obtained by swapping that 1 with the entry at some odd position. For a small check this page takes n = 6. There are 3 × 5! = 360 permutations with the 1 at an even position and 360 with it at an odd position. Each x has 3 partners, one for each odd position, so m = 3, and likewise m′ = 3.",
        "Now the problem shows. Fix x and look at the position where x has its 1. Every one of x’s 3 partners moved the 1 away from there, so all 3 differ from x at that position: ℓ = 3. By the same reasoning from the other side, ℓ′ = 3. Theorem 2 then gives √(3 × 3 / (3 × 3)) = 1, which proves nothing. For general n it gives √((n/2)²/(n/2)²) = 1 as well.",
        "The loss comes from multiplying two worst cases that never happen together. For a related pair (x, y), they differ at exactly two positions: where x has its 1 and where y has its 1. At x’s position, x has 3 partners differing there but y has only 1 (its partner x). At y’s position it is the other way round. So the product ℓ_{x,i}·ℓ_{y,i} is 3 at both positions, never 9. Theorem 6 uses the largest such product, ℓ_max = 3, and gives √(3 × 3 / 3) = √3 ≈ 1.732, which for general n is √(n/2), the Ω(√N) of Theorem 7.",
        "The spectral form, which did not exist in 2000, sees this automatically. The 360 × 360 relation matrix has norm 3; each piece Γ_i is a union of stars with 3 leaves, whose norm is √3; and the ratio is 3/√3 = √3, the same value as Theorem 6.",
      ],
      table: {
        caption: "Inverting a permutation of 6 elements: what each form of the bound gives for Ambainis’s relation (enumerated for this page).",
        headers: ["Version", "Quantities used", "Value for n = 6", "General n"],
        rows: [
          ["Theorem 2", "m = m′ = 3, ℓ = ℓ′ = 3", "1", "1 (no bound)"],
          ["Theorem 6", "m = m′ = 3, ℓ_max = 3", "√3 ≈ 1.732", "√(n/2)"],
          ["Spectral ratio", "‖Γ‖ = 3, max_i ‖Γ_i‖ = √3", "√3 ≈ 1.732", "√(n/2)"],
        ],
      },
    },
    {
      heading: "What the constant in front of the bound means",
      body: [
        "The paper states its results with Ω, which hides constants, and its proofs carry the factor 1 − 2√(ε(1−ε)). In the normalised matrix form quoted by Høyer, Lee and Špalek, the bound is (1 − 2√(ε(1−ε)))/2 · ADV(f), and for Boolean functions the same constant applies to their negative-weight ADV±. That factor is worth computing, because it explains why adversary bounds are statements about growth and not about exact counts.",
        "The factor falls quickly as the allowed error grows. At ε = 0 it is 1/2. At ε = 1/3, the conventional choice for bounded error, it is about 0.029. Repeating an algorithm and taking a majority vote lowers its error at a constant-factor cost, so the true query count barely moves, but the bound starts much lower.",
        "For a sense of scale, take search over N = 2³⁰ items, where the spectral adversary value is √N = 32,768. Grover’s algorithm with ⌊(π/4)√N⌋ iterations uses 25,735 queries. The adversary bound with ε = 0.01 proves at least about 13,124, about half the Grover count; with ε = 1/3 it proves only about 937. Sharper bounds for search, closer to the Grover count, come from search-specific arguments by Boyer, Brassard, Høyer and Tapp and by Zalka, which the Grover lesson on this site covers.",
      ],
      table: {
        caption: "The error factor (1 − 2√(ε(1−ε)))/2 and the resulting bound for search over 2³⁰ items, against Grover’s iteration count (all computed for this page).",
        headers: ["Allowed error ε", "Factor", "Proven lower bound for N = 2³⁰", "Grover iterations ⌊(π/4)√N⌋"],
        rows: [
          ["0", "0.5000", "16,384", "25,735"],
          ["0.001", "0.4684", "about 15,350", "25,735"],
          ["0.01", "0.4005", "about 13,124", "25,735"],
          ["0.1", "0.2000", "about 6,554", "25,735"],
          ["1/3", "0.0286", "about 937", "25,735"],
        ],
      },
    },
    {
      heading: "From one relation to weighted pairs: the 1.321 exponent",
      body: [
        "Ambainis’s 2000 relation gives every related pair the same weight. Three years later he showed that unequal weights are worth having, and the example is a clean way to see the adversary method doing something the polynomial method cannot. His 2003 arXiv paper, “Polynomial degree vs. quantum query complexity”, reports a function of polynomial degree M whose quantum query complexity is Ω(M^1.321…), which the abstract calls the first superlinear separation between the two measures. The lower bound uses what the abstract describes as a more general version of the quantum adversary method.",
        "The base function, as Høyer, Lee and Špalek describe it in 2007, is Ambainis’s four-bit sortedness function, which this page reads as: output 1 when the four bits are in sorted order, either increasing or decreasing. Eight of the 16 inputs qualify: 0000, 0001, 0011, 0111, 1111, 1000, 1100 and 1110. Expanding it as a multilinear polynomial over the 16 inputs, done for this page, gives exact degree 2 with seven nonzero monomials. Høyer, Lee and Špalek give its positive adversary value as 2.5.",
        "Iterating the function, by feeding the outputs of four copies into a fifth and so on, multiplies degrees and, by the composition theorem the 2007 paper quotes from Ambainis and from Laplante, Lee and Szegedy, raises the adversary value to the power d. After d levels the degree is at most 2^d while the adversary bound is 2.5^d. The exponent relating the two is log 2.5 / log 2 = log₂ 2.5 ≈ 1.3219, computed for this page, which matches the 1.321 in Ambainis’s abstract.",
        "Negative weights push the same construction further. Høyer, Lee and Špalek show that ADV± of the sortedness function is at least 2.5135, and the same composition gives an exponent of log₂ 2.5135 ≈ 1.3297 by this page’s arithmetic; the paper itself reports 1.3296, the small difference coming from rounding of the base value. That small step was their first example of negative weights beating positive ones.",
      ],
      table: {
        caption: "Iterated sortedness function: degree against the adversary bound by depth. Base values from Ambainis (2003) and Høyer, Lee and Špalek (2007); powers computed for this page.",
        headers: ["Depth d", "Input bits 4^d", "Degree at most 2^d", "Positive adversary 2.5^d", "Ratio of exponents"],
        rows: [
          ["1", "4", "2", "2.50", "1.3219"],
          ["2", "16", "4", "6.25", "1.3219"],
          ["3", "64", "8", "15.625", "1.3219"],
          ["5", "1,024", "32", "97.66", "1.3219"],
          ["10", "1,048,576", "1,024", "9,536.74", "1.3219"],
        ],
      },
    },
    {
      heading: "Two ceilings on the positive-weight method",
      body: [
        "Every positive-weight version of the method, including Ambainis’s original, has limits that can be proved. Shengyu Zhang’s 2003 paper “On the power of Ambainis’s lower bounds” gives the first general ones. For any Boolean function on N variables the bounds are at most √(N·C₋(f)), where C₋ is the smaller of the 0- and 1-certificate complexities, and for total functions they are at most √(C₀(f)·C₁(f)). A certificate is a set of positions whose values alone force the answer.",
        "The AND of ORs, Ambainis’s first new result, shows the ceiling in action. Zhang’s Corollary 9 says the AND-OR tree’s bound from these methods is at most √N, so the Ω(√N) from Theorem 4 is the most any positive adversary can say about it. Here that costs nothing, since √N is the right answer up to logarithms.",
        "Element distinctness is where the ceiling bites. To certify that two of N values are equal you need to show just those two positions, so one certificate complexity is 2. Zhang’s introduction uses the bound √(N·min(C₀, C₁)) = √(2N) to show that the positive method cannot reach the true answer of Θ(N^(2/3)); Høyer, Lee and Špalek make the same point and note that the tight bound came from the polynomial method of Aaronson and Shi. The site’s summary of Ambainis’s element distinctness algorithm covers the matching upper bound.",
        "The second ceiling, which Høyer, Lee and Špalek call the property-testing barrier, applies to partial functions whose yes- and no-inputs are far apart in Hamming distance. Their abstract lists it, with the certificate barrier, as one of the two limits that negative weights avoid.",
      ],
      table: {
        caption: "Ceiling versus truth for element distinctness with N = 10⁶ values. Formulas from Zhang (2003) and the 2004 Ambainis bound; numbers computed for this page.",
        headers: ["Quantity", "Formula", "Value for N = 10⁶"],
        rows: [
          ["Ceiling on positive adversary bounds", "√(N·min(C₀, C₁)) = √(2N)", "about 1,414"],
          ["Search-style bound", "√N", "1,000"],
          ["True quantum query complexity", "Θ(N^(2/3))", "10,000 (up to a constant)"],
          ["Classical queries", "order N", "1,000,000 (up to a constant)"],
        ],
      },
    },
    {
      heading: "Negative weights, span programs and a tight characterisation",
      body: [
        "By 2004 the positive-weight variants had multiplied: Barnum, Saks and Szegedy’s spectral adversary, Ambainis’s weighted adversary, Zhang’s strong weighted adversary and Laplante and Magniez’s Kolmogorov-complexity adversary. Špalek and Szegedy proved that all four are equal, so there is, in their words, essentially one quantum adversary method, and its known limits follow from their formulation.",
        "Høyer, Lee and Špalek’s 2006 paper “Negative weights make adversaries stronger” removed the sign restriction on Γ. The resulting ADV± is never smaller than ADV, still lower-bounds bounded-error query complexity, composes well under function composition, and its square lower-bounds formula size. Their abstract reports a monotone function with ADV±(f) = Ω(ADV(f)^1.098), and their full text gives a six-bit partial function with ADV± at least 2 + 3√5/5, about 3.34.",
        "Reichardt’s 2009 paper then turned the lower bound into an upper bound. He showed that the semidefinite program dual to ADV± outputs, for any Boolean function, a span program whose optimal witness size equals ADV±, and that span programs can be evaluated by a quantum algorithm with only a logarithmic overhead. So ADV± is tight up to a log factor for every Boolean function, and optimal algorithms follow for balanced formulas over any finite gate set. Lee, Mittal, Reichardt, Špalek and Szegedy extended this in 2011 to Q(f) = Θ(ADV±(f)) for every function with finite input and output sets.",
        "The lower-bound side kept producing results that no other technique gave. Belovs and Špalek’s 2012 paper proves an Ω(n^(k/(k+1))) bound for deciding whether k of n numbers sum to a given value, for a large enough alphabet, and calls it tight.",
      ],
      table: {
        caption: "The adversary family after 2000, with the claims as stated in each source opened for this page.",
        headers: ["Year", "Authors", "Claim", "What changed"],
        rows: [
          ["2000", "Ambainis", "Ω(√(mm′/(ℓℓ′))); new Ω(√N) for AND of ORs and permutation inversion", "Quantum adversary introduced"],
          ["2003", "Ambainis", "Degree M function needing Ω(M^1.321) queries", "Weighted pairs beat polynomials"],
          ["2004", "Špalek, Szegedy", "Spectral, weighted, strong weighted and Kolmogorov adversaries are equal", "One positive method"],
          ["2006", "Høyer, Lee, Špalek", "ADV± ≥ ADV, with ADV± = Ω(ADV^1.098) for a monotone function", "Negative weights"],
          ["2009", "Reichardt", "ADV± tight up to a log factor for Boolean functions", "Lower bound becomes algorithm"],
          ["2011", "Lee, Mittal, Reichardt, Špalek, Szegedy", "Q(f) = Θ(ADV±(f)) for all finite functions", "Exact characterisation"],
          ["2012", "Belovs, Špalek", "k-sum needs Ω(n^(k/(k+1))) queries; for n = 10⁶ that is 10,000 (k = 2), about 31,623 (k = 3), about 63,096 (k = 4)", "Tight bound beyond earlier methods"],
        ],
      },
      after: [
        "The k-sum values in the last row are this page’s arithmetic on Belovs and Špalek’s exponent, ignoring constants. Andrew Childs’s lecture notes on quantum algorithms, dated 17 April 2025, now teach the sequence in this order, with chapters on the quantum adversary method, span programs and formula evaluation, and learning graphs.",
      ],
    },
    {
      heading: "Common misreadings and what is still open",
      body: [
        "The 2000 paper is often credited with what its later forms proved. The list separates the two.",
      ],
      bullets: [
        "Misreading: Ambainis proved Grover search optimal. The optimality of search was shown in 1997 by Bennett, Bernstein, Brassard and Vazirani; Section 4 of this paper gives a new proof of it.",
        "Misreading: the adversary method is always tight. The 2000 version, with positive weights, cannot exceed √(C₀C₁) for total functions; tightness holds for the negative-weight version, proved by Reichardt and by Lee and coauthors.",
        "Misreading: a query lower bound limits quantum computers on real problems. It limits black-box algorithms only, counts queries and not gates, and is silent on explicit inputs with structure.",
        "Misreading: the method replaced the polynomial method. The tight element distinctness bound came from polynomials; the two methods see different things, and Ambainis’s 2003 separation is in the other direction.",
        "Open in 2000 and later answered: whether some form of the adversary bound is tight for every function, settled in 2009 for Boolean functions up to a log factor and in 2011 up to a constant.",
        "Still open as a practical matter: ADV± is a semidefinite program over all pairs of inputs, so computing it exactly for a function of more than a few dozen input bits is out of reach, and most uses still rely on clever hand-built matrices, as Ambainis’s original relations were.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum lower bounds by quantum arguments (arXiv abstract page)",
      url: "https://arxiv.org/abs/quant-ph/0002066",
      publisher: "arXiv quant-ph/0002066, A. Ambainis (2000)",
      note: "Opened 29 December 2026. Checked the title, the single author, the submission date of 24 February 2000 with one version, the subjects quant-ph and cs.CC, and that the abstract describes a quantum adversary on a superposition of inputs and new Ω(√N) bounds for AND of ORs and inverting a permutation.",
    },
    {
      title: "Quantum lower bounds by quantum arguments (full text)",
      url: "https://arxiv.org/pdf/quant-ph/0002066",
      publisher: "arXiv quant-ph/0002066, A. Ambainis (2000)",
      note: "Opened 29 December 2026. Read the full text and checked the Berkeley affiliation and Microsoft Research visit, the section list, Theorems 1, 2, 4, 6 and 7 with their sets, relations and counts, Lemma 1’s factor 2√(ε(1−ε)), the per-query inequality, the O(√N log N) two-level Grover upper bound for AND of ORs, and the open problems on collision, ordered search and small-error search.",
    },
    {
      title: "Negative weights make adversaries stronger",
      url: "https://arxiv.org/pdf/quant-ph/0611054",
      publisher: "arXiv quant-ph/0611054, P. Høyer, T. Lee, R. Špalek (2006; STOC 2007, DOI 10.1145/1250790.1250867)",
      note: "Opened 29 December 2026. Read the abstract page and the full text and checked the definitions of ADV and ADV± as spectral-norm ratios, the constant (1 − 2√(ε(1−ε)))/2, the separation ADV± = Ω(ADV^1.098), the sortedness function with ADV 2.5 and ADV± ≥ 2.5135, the 1.3296 exponent, the six-bit bound 2 + 3√5/5, the certificate barrier √(C₀C₁) and the composition theorems.",
    },
    {
      title: "All Quantum Adversary Methods are Equivalent",
      url: "https://arxiv.org/abs/quant-ph/0409116",
      publisher: "arXiv quant-ph/0409116, R. Špalek, M. Szegedy (2004)",
      note: "Opened 29 December 2026. Checked the submission date of 17 September 2004 and the abstract’s claim that the spectral, weighted, strong weighted and Kolmogorov-complexity adversaries are equivalent, giving essentially one method.",
    },
    {
      title: "Polynomial degree vs. quantum query complexity",
      url: "https://arxiv.org/abs/quant-ph/0305028",
      publisher: "arXiv quant-ph/0305028, A. Ambainis (2003)",
      note: "Opened 29 December 2026. Checked the submission date of 6 May 2003 and the abstract’s claim of a function with polynomial degree M and quantum query complexity Ω(M^1.321…), shown with a more general quantum adversary method.",
    },
    {
      title: "On the power of Ambainis’s lower bounds",
      url: "https://arxiv.org/pdf/quant-ph/0311060",
      publisher: "arXiv quant-ph/0311060, S. Zhang (2003)",
      note: "Opened 29 December 2026. Read the full text and checked the limits √(N·C₋(f)) for all Boolean functions and √(C₀(f)·C₁(f)) for total functions, Corollary 9 on the AND-OR tree, and the use of element distinctness with √(2N) to show the bounds are not tight.",
    },
    {
      title: "Span programs and quantum query complexity: The general adversary bound is nearly tight for every boolean function",
      url: "https://arxiv.org/abs/0904.2759",
      publisher: "arXiv 0904.2759, B. W. Reichardt (2009; FOCS 2009, DOI 10.1109/FOCS.2009.55)",
      note: "Opened 29 December 2026. Checked the submission date of 17 April 2009 and the abstract’s claims: an SDP giving a span program with witness size equal to the general adversary bound, evaluation with logarithmic overhead, and optimal algorithms for balanced formulas over finite gate sets.",
    },
    {
      title: "Quantum query complexity of state conversion",
      url: "https://arxiv.org/pdf/1011.3020",
      publisher: "arXiv 1011.3020, T. Lee, R. Mittal, B. W. Reichardt, R. Špalek, M. Szegedy (2011)",
      note: "Opened 29 December 2026. Read the full text and checked Theorem 1.1, Q(f) = Θ(Adv±(f)) for functions with finite input and output sets, and the composition statements in Lemmas 5.1 and 5.2.",
    },
    {
      title: "Adversary Lower Bound for the k-sum Problem",
      url: "https://www.arxiv.org/abs/1206.6528",
      publisher: "arXiv 1206.6528, A. Belovs, R. Špalek (2012)",
      note: "Opened 29 December 2026. Checked the submission date of 27 June 2012 and the abstract’s claim of a tight Ω(n^(k/(k+1))) quantum query lower bound for k-sum with a sufficiently large alphabet.",
    },
    {
      title: "Lecture Notes on Quantum Algorithms",
      url: "https://www.cs.umd.edu/~amchilds/qa/qa.pdf",
      publisher: "A. M. Childs, University of Maryland (version of 17 April 2025)",
      note: "Opened 29 December 2026. Checked the date and the table of contents: Chapter 23 on the quantum adversary method, Chapter 24 on span programs and formula evaluation, Chapter 25 on learning graphs, used here as a current teaching review.",
    },
  ],
};
