import type { DeepProfile } from "../deepTypes";

export const yamakawaZhandryAdvantage: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "What Yamakawa and Zhandry proved, result by result",
      body: [
        "Takashi Yamakawa and Mark Zhandry posted “Verifiable Quantum Advantage without Structure” as arXiv 2204.02063 on 5 April 2022. Princeton’s publication record lists the conference version in the proceedings of the 63rd IEEE Symposium on Foundations of Computer Science (FOCS 2022, Denver, 31 October to 3 November 2022), pages 69 to 74, DOI 10.1109/FOCS54457.2022.00014. The arXiv abstract page shows a third version dated 11 November 2024 and the DOI 10.1145/3658665, the Journal of the ACM version; the full text’s acknowledgements thank reviewers of FOCS 2022, QIP 2023 and the Journal of the ACM. When the talk slides hosted by the Simons Institute were prepared, Yamakawa was at NTT Social Informatics Laboratories and Zhandry at NTT Research and Princeton University.",
        "Every result in the paper is relative to a random oracle: a function chosen uniformly at random that all parties, classical or quantum, may query. The quantum party may query it in superposition. Lower bounds count classical queries and allow unbounded computation between them, so they are information-theoretic statements, not assumptions about running time. The table lists the main results as stated in the full text.",
      ],
      table: {
        caption: "Main results of Yamakawa and Zhandry, from the arXiv full text (version 3), all relative to a random oracle.",
        headers: ["Result", "Statement in the paper", "Extra assumption"],
        rows: [
          ["Search separation (Corollary 1.3)", "An NP search problem solvable by BQP machines but not by BPP machines", "None"],
          ["Proof of quantumness (Theorem 1.2)", "Non-interactive and publicly verifiable, sound against unbounded uniform adversaries making polynomially many classical queries; two-message public-coin against non-uniform adversaries", "None"],
          ["One-wayness gap (Section 1.3)", "A function one-way against classical algorithms making polynomially many (indeed sub-exponentially many) queries, but invertible in quantum polynomial time", "None"],
          ["Collision resistance gap (Theorem 1.4)", "A compressing function collision-resistant against unbounded classical adversaries with polynomially many queries, but not even one-way against quantum adversaries", "None"],
          ["Signatures and encryption", "Analogous classical-secure, quantum-broken digital signatures and CPA-secure public-key encryption", "For encryption, a classically CPA-secure scheme"],
          ["Certified randomness (Theorem 1.5)", "One-message (uniform) or two-message (non-uniform) certifiable randomness", "The Aaronson–Ambainis conjecture"],
        ],
      },
      after: [
        "The abstract adds two limits. The separation does not necessarily extend to every primitive, with pseudorandom generators named as an example, and replacing the oracle by a concrete hash function such as SHA-2 gives only what the authors call plausible Minicrypt instantiations. Minicrypt is the world in which one-way functions exist but no public-key structure is assumed, so these candidates rely on hashing alone.",
      ],
    },
    {
      heading: "The folded Reed–Solomon instance and its size at real security levels",
      body: [
        "Section 4.3.2 of the paper fixes the code. Let q = 2^(2⌊log λ⌋), so the field F_q has q − 1 = N nonzero elements, and evaluate polynomials of degree at most k = αN, for a constant 5/6 < α < 1, at the powers of a generator γ of F_q*. That gives a Reed–Solomon codeword of length N. Folding groups consecutive evaluations into blocks of m = 2^⌊log λ⌋ + 1, so a folded codeword has n = N/m = 2^⌊log λ⌋ − 1 symbols, each symbol being m field elements. The alphabet Σ = F_q^m is therefore exponentially large in λ, which is what lets the classical lower bound hold even though the codeword has only about λ symbols.",
        "The table applies these formulas at four values of λ. The bit counts are our arithmetic from the paper’s formulas, not figures printed in the paper, and the query estimate of 2n assumes each oracle 0-set covers about half of Σ, so that repeat-until-success needs 2 tries per position on average. The paper’s honest prover is allowed up to λ tries per position, which gives the cap in the last column.",
      ],
      table: {
        caption: "Instantiation sizes from the paper’s Section 4.3.2 formulas, computed for this page (α = 0.9 chosen as an example inside 5/6 < α < 1).",
        headers: ["λ", "Field size q", "N = q − 1", "Fold m", "Symbols n", "Bits per symbol", "Bits per codeword", "k at α = 0.9", "Queries, estimate 2n", "Query cap nλ"],
        rows: [
          ["64", "2^12 = 4,096", "4,095", "65", "63", "780", "49,140", "≈ 3,686", "126", "4,032"],
          ["128", "2^14 = 16,384", "16,383", "129", "127", "1,806", "229,362", "≈ 14,745", "254", "16,256"],
          ["256", "2^16 = 65,536", "65,535", "257", "255", "4,112", "1,048,560", "≈ 58,982", "510", "65,280"],
          ["1,024", "2^20 = 1,048,576", "1,048,575", "1,025", "1,023", "20,500", "20,971,500", "≈ 943,718", "2,046", "1,047,552"],
        ],
      },
      after: [
        "Two features stand out. The query count is modest, a few hundred at λ = 128, because each position needs only a handful of oracle calls. The register size is not modest: one codeword at λ = 128 is 229,362 bits, so a quantum register holding it needs that many logical qubits, and the algorithm holds at least two such registers while a list decoder over F_(2^14) runs reversibly beside them. No resource estimate in logical or physical qubits was found in the opened sources, and none is offered here beyond this register count.",
      ],
    },
    {
      heading: "Decoding the dual code past half its length",
      body: [
        "The quantum step that can fail is decoding. After the Fourier transform, the register holds d + e, where d is a uniformly random codeword of the dual code C⊥ and e is an error vector. Lemma 4.2 of the paper models each error symbol as zero with probability 1/2 and otherwise a uniformly random nonzero element of Σ. With half of the symbols wrong, the error weight is about N/2 in field-element terms, far beyond the unique-decoding radius of any code with nontrivial rate. Worst-case decoding is therefore hopeless; the argument needs the errors to be random.",
        "The paper notes that the dual of a folded Reed–Solomon code is a folded generalised Reed–Solomon code and decodes it with the Guruswami–Sudan list decoder, which corrects up to N − √(dN) errors, where d is the degree bound of the dual. Its decoder returns the unique codeword within distance (1/2 + ε)N of the received word, and the paper shows this succeeds with probability 1 − 2^(−Ω(λ)). With k = αN, the dual has dimension about (1 − α)N, so the Guruswami–Sudan radius as a fraction of N is about 1 − √(1 − α). The condition α > 5/6 makes that fraction larger than 1 − √(1/6) ≈ 0.5918, just above 1/2 + ε for the paper’s ε < 0.09. The numbers below were computed for this page.",
      ],
      table: {
        caption: "Guruswami–Sudan radius fraction 1 − √(1 − α) for the dual code at several rates α, computed for this page.",
        headers: ["Rate α", "1 − √(1 − α)", "Covers (1/2 + ε) for ε up to"],
        rows: [
          ["5/6 ≈ 0.833", "0.5918", "0.0918"],
          ["0.85", "0.6127", "0.1127"],
          ["0.90", "0.6838", "0.1838"],
          ["0.95", "0.7764", "0.2764"],
        ],
      },
      after: [
        "A second subtlety, which the authors’ slides flag, is that decoding with high probability is not enough on its own. Each error pattern enters the final state with an amplitude, and a decoding failure on a small set of patterns can be magnified when the state is renormalised. The slides describe the needed analysis as delicate; in the full text it is Claim 6.4, which bounds the bad part of the state with Fourier-analytic estimates and a symmetry argument over random oracles, and Lemma 6.3, which uses it to show that the honest proof verifies with probability 1 − negl(λ).",
      ],
    },
    {
      heading: "Worked example: a rate-5/6 Reed–Solomon toy over F₇, traced step by step",
      body: [
        "To see the amplitudes, this page simulates the whole algorithm exactly for a code small enough to hold in memory. The field is F₇ and the code is the ordinary, unfolded Reed–Solomon code of polynomials of degree below 5 evaluated at x = 1, 2, …, 6, so n = 6, k = 5 and the rate is 5/6. The oracle bit for symbol a at position i is the first bit of SHA-256 applied to a fixed text label followed by i and a; the label was the first one, in a numbered sequence, for which every 0-set has 3 or 4 of the 7 values. That mirrors the paper’s Lemma 6.3, under which each acceptance set holds between one-third and two-thirds of Σ for almost all oracles. All of these parameters are illustrations. With 7 values per position the entire oracle is 42 bits, which a classical solver can read in 42 queries and then solve offline, so the toy has no query separation.",
        "The simulation stores complex amplitudes on all 7⁶ = 117,649 words of F₇⁶, applies the quantum Fourier transform over F₇ on each coordinate with NumPy’s FFT, and decodes with a maximum-likelihood rule: given d + e, choose the dual codeword d′ that makes d + e − d′ the most probable error, breaking exact ties by taking the first in lexicographic order. The trace below follows the registers through the seven steps of the algorithm.",
      ],
      table: {
        caption: "Step-by-step trace of the F₇ toy (n = 6, k = 5), from an exact state-vector simulation run on 29 December 2026 with Python 3.13 and NumPy 2.5.3.",
        headers: ["Step", "What happens", "Numbers for this instance"],
        rows: [
          ["1. Oracle sets", "The 0-sets A₁ to A₆ are read off the toy oracle", "{1, 4, 5, 6}, {2, 5, 6}, {1, 2, 5}, {0, 1, 6}, {2, 3, 4, 6}, {1, 4, 5}; sizes 4, 3, 3, 3, 4, 3"],
          ["2. Solution count", "Codewords with every symbol in its 0-set", "184 of 16,807 codewords, a fraction 0.0109 (1 in 91.3)"],
          ["3. Dual register", "Uniform superposition over C⊥", "7 words t·(1, 2, 3, 4, 5, 6) for t = 0, …, 6; minimum distance 6"],
          ["4. Position states", "Repeat-until-success preparation of the uniform superposition over each Aᵢ", "Expected 4 × 7/3 + 2 × 7/4 ≈ 12.83 oracle queries"],
          ["5. Error register", "Fourier transform of the position states", "Pr[eᵢ = 0] = 4/7 or 3/7; mean error weight 3.143; Pr[weight ≤ 2] = 0.2981"],
          ["6. Add and decode", "Form d + e, decode, subtract from the d register", "d register returns to 0 with probability 0.9304"],
          ["7. Inverse transform and measure", "Measure the d + e register after the inverse Fourier transform", "Valid solution with probability 0.9320 given step 6 succeeded, 0.8736 overall; fidelity 0.9301 with the uniform superposition over the 184 solutions"],
          ["8. Verify", "Check 6 oracle bits and membership in C", "6 queries; for (4, 5, 1, 0, 6, 5), the dot product with (1, 2, 3, 4, 5, 6) is 77 ≡ 0 mod 7"],
        ],
      },
      after: [
        "Two checks in the script confirm the algebra rather than just the outcome. The squared amplitudes of every intermediate state sum to 1 to twelve decimal places, and the Fourier transform of the ideal uniform superposition over the 184 solutions has overlap 1.000000000000 with the normalised sum over all dual codewords d of the error amplitude at w − d, which is the convolution identity the algorithm relies on. The sample solution (4, 5, 1, 0, 6, 5) is the evaluation of x⁴ + 3x³ at 1 to 6; its symbols lie in A₁ to A₆ in order, and it is orthogonal to the dual generator, as a codeword must be.",
        "The error distribution in the toy is not quite the paper’s idealised one. At the two positions whose 0-set has 4 elements, each nonzero error value has probability 0.0714, exactly uniform. At the four positions with 3 elements the nonzero values are lumpy, with two values at 0.2404 and the others at 0.0306 or 0.0147. In the paper’s large alphabet the analysis controls this; in F₇ it is one more reason the toy decodes less reliably than the asymptotic bound promises.",
      ],
    },
    {
      heading: "Lowering the rate: where the toy breaks",
      body: [
        "The same simulation was run at dimensions k = 3 and k = 4 with the same oracle. Lowering k shrinks the code C but grows its dual C⊥ from 7 words to 49 and then 343, and the larger the dual code, the more likely a random error carries d + e closer to a wrong dual word. The table shows the effect; the random-codeword column is the success rate of guessing a codeword uniformly at random.",
      ],
      table: {
        caption: "The F₇ toy at three code dimensions, same oracle, exact simulation (run on 29 December 2026 with Python 3.13 and NumPy 2.5.3).",
        headers: ["k", "Rate", "Codewords", "Solutions", "Dual words", "Dual distance", "Pr[decode succeeds]", "Pr[valid output]", "Random codeword"],
        rows: [
          ["3", "1/2", "343", "3", "343", "4", "0.3615", "0.1511", "0.0087"],
          ["4", "2/3", "2,401", "33", "49", "5", "0.6531", "0.5411", "0.0137"],
          ["5", "5/6", "16,807", "184", "7", "6", "0.9304", "0.8736", "0.0109"],
        ],
      },
      code: {
        caption: "Core of the k = 5 simulation (the full check script also builds the trace and the lower-rate rows). Run on 29 December 2026 with Python 3.13, NumPy 2.5.3. Output: solutions: 184  Pr[valid output] = 0.8736  random codeword: 0.0109",
        lines: [
          "import itertools, numpy as np",
          "p, n, k = 7, 6, 5                       # RS code over F_7, points 1..6, degree < 5",
          "A = [[1,4,5,6],[2,5,6],[1,2,5],[0,1,6],[2,3,4,6],[1,4,5]]   # toy oracle sets",
          "W = np.array(list(itertools.product(range(p), repeat=n)))",
          "G = np.array([[pow(x, j, p) for x in range(1, p)] for j in range(k)])",
          "D = W[np.all(W @ G.T % p == 0, axis=1)]                    # dual code (7 words)",
          "w = np.exp(2j*np.pi/p)",
          "th = [np.array([sum(w**(a*e) for a in Ai) for e in range(p)])/np.sqrt(p*len(Ai)) for Ai in A]",
          "tau = lambda E: np.prod([th[i][E[:, i]] for i in range(n)], axis=0)",
          "dec = np.argmax([np.abs(tau((W - d) % p))**2 for d in D], axis=0)   # ML decoder",
          "inA = np.all([np.isin(W[:, i], A[i]) for i in range(n)], axis=0)",
          "S = inA & np.all(W @ D.T % p == 0, axis=1)                  # in A and in the code",
          "win = 0.0",
          "for r in D:                                                  # every first-register outcome",
          "    psi = tau((W - D[dec] - r) % p) / np.sqrt(len(D))",
          "    x = np.fft.fftn(psi.reshape((p,)*n), norm=\"ortho\").ravel()   # inverse QFT",
          "    win += np.sum(np.abs(x[S])**2)",
          "print(\"solutions:\", S.sum(), \" Pr[valid output] = %.4f\" % win, \" random codeword: %.4f\" % (S.sum()/p**k))",
        ],
      },
      after: [
        "The pattern matches the paper’s choice of a rate above 5/6: high rate keeps the dual code small and well separated, so random errors in about half of the positions can still be undone. The quantum advantage in the table, 0.8736 against 0.0109 at rate 5/6, is a ratio of success probabilities in one toy, not a query separation, since a classical solver could read all 42 oracle bits.",
      ],
    },
    {
      heading: "Why adding two registers multiplies two wave functions",
      body: [
        "Write the code state as φ(x) = 1/√|C| for x ∈ C and 0 otherwise, and the oracle state as τ(x) = Πᵢ τᵢ(xᵢ), with τᵢ(a) = 1/√|Aᵢ| for a in the 0-set Aᵢ and 0 otherwise. Their point-wise product is nonzero exactly on the solutions, and after normalisation it is the uniform superposition over solutions, the state the algorithm wants. Use the quantum Fourier transform over F_p for a prime p, which sends |x⟩ to (1/√p) Σ_y ω^(xy) |y⟩ with ω = e^(2πi/p), applied to every coordinate; over F_(2^t) the product xy in the exponent is replaced by a trace map.",
        "Two facts carry the argument. First, the transform of φ is uniform over the dual code: the sum over codewords x of ω^(x·y) equals |C| when y ∈ C⊥ and 0 otherwise, because the map from C to F_p given by x ↦ x·y is either identically zero or uniformly distributed. Second, the convolution theorem: the transform of a point-wise product is, up to a constant, the convolution of the transforms. So the transform of the solution state is proportional to Σ_{d ∈ C⊥} τ̂(w − d), a sum of shifted copies of the error amplitudes, one copy centred on each dual codeword.",
        "The algorithm builds exactly this sum. It prepares Σ_d Σ_e τ̂(e) |d⟩|e⟩, maps |d⟩|e⟩ to |d⟩|d + e⟩, and then needs to remove d from the first register so that the two terms with the same w = d + e interfere. If a decoder recovers d from w, subtracting it leaves |0⟩|w⟩ with amplitude τ̂(w − Dec(w)) on w. The ideal state has the whole sum over d at each w; the decoder keeps only the term with d = Dec(w). When errors are random and the dual code is sparse, that term dominates, which is why the F₇ toy reaches fidelity 0.9301 at rate 5/6 but not at rate 1/2.",
        "The τ̂ factors also explain the zero-error probability. At e = 0 the transform gives τ̂ᵢ(0) = |Aᵢ|/√(p|Aᵢ|) = √(|Aᵢ|/p), so Pr[eᵢ = 0] = |Aᵢ|/p, which is 4/7 or 3/7 in the toy and close to 1/2 in the paper’s construction, where 0-sets are near half of Σ.",
      ],
    },
    {
      heading: "Classical hardness: list recovery and the 2^(λ^c) bound",
      body: [
        "The classical side needs a different property of the same code. A code is list-recoverable if, whenever each position is allowed a list of up to ℓ symbols, at most L codewords use only allowed symbols. In the paper’s parameters ℓ = 2^(λ^c) and L = 2^(Õ(λ^(c′))) with 0 < c < c′ < 1. The overview argument runs as follows. After polynomially many classical queries, the solver has seen, for each position, a set of symbols known to map to 0. List recoverability says few codewords use only such symbols. Every other codeword contains at least one unqueried symbol, whose oracle bit is a fresh coin, so it is a solution with probability at most about 2^(−n) given what the solver knows. A union bound over the solver’s candidates finishes the argument; the paper says that handling adaptive queries takes some extra work.",
        "The formal statement is Lemma 6.9: the proof of quantumness is sound against uniform, oracle-dependent adversaries making up to 2^(λ^c) classical queries, with success probability 2^(−Ω(λ)). The authors’ slides give the same shape, a success bound of the form 2^(nε′) × 2^(−δn), which is small when ε′ is below δ. The constants c, ε′ and δ are not fixed numerically, so the bound shows a superpolynomial separation without giving a concrete security level. The table shows how much the unknown exponent c matters, with values chosen as illustrations only.",
      ],
      table: {
        caption: "Size of 2^(λ^c) for illustrative exponents c (the paper does not fix c), computed for this page.",
        headers: ["λ", "c = 0.5", "c = 0.9"],
        rows: [
          ["128", "2^11.3 ≈ 10^3.4", "2^78.8 ≈ 10^23.7"],
          ["1,024", "2^32 ≈ 10^9.6", "2^512 ≈ 10^154.1"],
          ["4,096", "2^64 ≈ 10^19.3", "2^1,782.9 ≈ 10^536.7"],
        ],
      },
      after: [
        "So for λ = 128, the lower bound may mean anything from a few thousand queries to about 10^24, depending on a constant the asymptotic proof does not need to pin down. A concrete security estimate would need explicit list-recovery parameters, which is a separate piece of work from the theorem.",
      ],
    },
    {
      heading: "Structure, the Aaronson–Ambainis conjecture and the link to decoded quantum interferometry",
      body: [
        "Aaronson and Ambainis’s 2009 paper, “The Need for Structure in Quantum Speedups”, proves that for problems symmetric under permuting inputs and outputs, such as collision finding, quantum query complexity is at least the seventh root of classical randomised query complexity. It also states a conjecture that every bounded low-degree polynomial has a highly influential variable, and shows that the conjecture implies any T-query quantum algorithm can be simulated on most inputs by a poly(T)-query classical algorithm. Since a random oracle is a typical input, that would rule out large quantum speed-ups for decision problems relative to random oracles.",
        "Yamakawa and Zhandry state that their results do not appear to contradict the conjecture, because their problem is a search problem. A random oracle guarantees many solutions, so the yes-or-no question of whether a solution exists has a trivial answer, while finding one is hard classically. Aaronson, in his 23 April 2022 post, called the result fully consistent with the conjecture and confirmed in comments that the problem lies in TFNP, the class of search problems that always have checkable solutions, relative to a random oracle. The paper even uses the conjecture as a hypothesis, in Theorem 1.5 on certified randomness.",
        "The decoded quantum interferometry paper of Jordan, Shutty, Wootters, Zalcman, Schmidhuber, King, Isakov, Khattar and Babbush (arXiv 2408.08292, version 5 of 22 October 2025) uses the same pattern of Fourier transform, error register and reversible decoding for optimisation. Its section on related work describes the Yamakawa–Zhandry problem as essentially max-LINSAT over an exponentially large field, with the random oracle making half of each constraint’s values acceptable, and calls the Yamakawa–Zhandry algorithm different from DQI but similar in spirit. Its Remark 5.1 adds that the Yamakawa–Zhandry algorithm does not apply to DQI’s optimal polynomial intersection parameters, because there the dual code cannot be decoded from the fraction of random errors that arise. The DQI authors also note that the exponential field size is what gives Yamakawa and Zhandry an information-theoretic classical lower bound, which DQI’s polynomial-size fields cannot have.",
        "The relationship with the site’s pages on Simon’s algorithm, Bernstein–Vazirani and the hidden subgroup problem is one of contrast. Those algorithms use a single Fourier sample to read a hidden linear or group structure out of the oracle. Here the Fourier transform is used to multiply two states that are each easy to prepare, and the oracle contributes only independent random bits.",
      ],
    },
    {
      heading: "Follow-up work and how to read claims about it",
      body: [
        "Three later lines of work, each read from its own paper for this page, show where the construction went next. None of them is a hardware demonstration; the search of sources for this page found no experimental run of the Yamakawa–Zhandry algorithm at any size.",
      ],
      table: {
        caption: "Selected follow-up work, as described in each paper opened for this page.",
        headers: ["Work", "Date", "What it does with Yamakawa–Zhandry", "Status"],
        rows: [
          ["Jordan et al., decoded quantum interferometry (arXiv 2408.08292)", "August 2024, v5 October 2025", "Treats the YZ problem as a large-field limiting case of max-LINSAT and contrasts decoding requirements", "Different algorithm, similar in spirit, per its authors"],
          ["Briaud, Dinur, Ghosal, Jain, Lou and Sahai (arXiv 2509.07276)", "September 2025", "Aims to un-relativise YZ by replacing oracle constraints with cubic equations over F₂, keeping Regev’s paradigm and a Reed–Solomon dual code", "Classical hardness for degree above 2 is conjectured; linear constraints are classically easy and some quadratic families have attacks, per the authors"],
          ["Fleming, Göös, Guan, Korten, Mitropolsky, Pitassi, Riazanov, Sokolov, Yang and Yuan (arXiv 2611.05308)", "November 2026", "Modifies the YZ hypergraph so the search problem becomes total, to show PPAD is hard on average relative to a random oracle", "Complexity-theory result; uses the hypergraph’s well-spreadness rather than the quantum algorithm"],
        ],
      },
      bullets: [
        "Check the model. A claim of verifiable quantum advantage without structure is a statement relative to a random oracle. Ask whether a real hash or a new assumption replaced the oracle, as in the Briaud and co-authors proposal, and whether classical hardness is then proved or conjectured.",
        "Check search versus decision. The separation is for finding solutions. A claim that random oracles give exponential speed-ups for yes-or-no questions would contradict the Aaronson–Ambainis conjecture, which the paper does not do.",
        "Check the size. The asymptotic theorem needs symbols of thousands of bits. A small-alphabet run, like this page’s F₇ toy, has no query separation, because a classical solver can read the whole oracle.",
        "Check what is verified. A Yamakawa–Zhandry proof is checked with n hash evaluations and a membership test. Sampling experiments, by contrast, rely on statistical tests whose computation grows exponentially with size.",
        "Check uniformity. The single-message proof is sound against uniform adversaries; adversaries with advice need the two-message version, and proofs of randomness against quantum advice remain open, as the paper states.",
      ],
      after: [
        "The 2018 LWE-based test of Brakerski, Christiano, Mahadev, Vazirani and Vidick remains the main comparison point for proofs of quantumness. It runs interactively between a classical verifier and one quantum device and draws its security from learning with errors through trapdoor claw-free functions with an adaptive hardcore bit. The certified randomness page covers that line; this page’s point is that Yamakawa and Zhandry reach public, non-interactive verification with nothing but a hash, at the price of a far larger quantum computation.",
      ],
    },
  ],
  refs: [
    {
      title: "Verifiable Quantum Advantage without Structure (full text, version 3)",
      url: "https://arxiv.org/pdf/2204.02063v3",
      publisher: "arXiv:2204.02063, T. Yamakawa and M. Zhandry",
      note: "Opened 29 December 2026. Full text, read in the PDF and in arXiv’s HTML rendering of version 3: the definition of f and the search problem, the parameters of Section 4.3.2, Lemma 4.2 on list recovery and the error distribution, the Guruswami–Sudan decoding of the dual, Corollary 1.3, Theorems 1.2, 1.4 and 1.5, Definition 3.4, Lemma 6.3 and Claim 6.4 on correctness, Lemma 6.9 on soundness with 2^(λ^c) queries, the open problem on quantum advice, and the acknowledgements naming FOCS 2022, QIP 2023 and the Journal of the ACM.",
    },
    {
      title: "Verifiable Quantum Advantage without Structure (abstract page)",
      url: "https://arxiv.org/abs/2204.02063v3",
      publisher: "arXiv:2204.02063, T. Yamakawa and M. Zhandry",
      note: "Opened 29 December 2026. Abstract page: the original submission date of 5 April 2022, version 3 dated 11 November 2024, the DOI 10.1145/3658665, and the abstract’s list of results, including the remark on pseudorandom generators, the Aaronson–Ambainis discussion and the SHA-2 Minicrypt instantiation.",
    },
    {
      title: "Verifiable Quantum Advantage without Structure (FOCS 2022 record)",
      url: "https://collaborate.princeton.edu/en/publications/verifiable-quantum-advantage-without-structure/",
      publisher: "Princeton University research portal",
      note: "Opened 29 December 2026. Checked the venue: Proceedings of the 63rd IEEE Symposium on Foundations of Computer Science (FOCS 2022), Denver, 31 October to 3 November 2022, pages 69 to 74, DOI 10.1109/FOCS54457.2022.00014.",
    },
    {
      title: "Verifiable Quantum Advantage without Structure (talk slides)",
      url: "https://simons.berkeley.edu/sites/default/files/docs/21259/quantumadvantage.pdf",
      publisher: "Simons Institute for the Theory of Computing (slides by T. Yamakawa and M. Zhandry)",
      note: "Opened 29 December 2026. Checked the affiliations (NTT Social Informatics Laboratories; NTT Research and Princeton), the three-step summary of the algorithm, folded Reed–Solomon and random linear codes as list-recoverable examples, the success bound of the form 2^(nε′) × 2^(−δn), and the remark that the decoding analysis is delicate.",
    },
    {
      title: "Back (Shtetl-Optimized blog post)",
      url: "https://scottaaronson.blog/?p=6362",
      publisher: "S. Aaronson, Shtetl-Optimized, 23 April 2022",
      note: "Opened 29 December 2026. Checked the quoted assessment of the result, the statement that it is consistent with the Aaronson–Ambainis conjecture because it concerns search problems, the comment placing the problem in TFNP relative to a random oracle, and his doubts about uses and about running it without a full scalable quantum computer.",
    },
    {
      title: "The Need for Structure in Quantum Speedups",
      url: "https://arxiv.org/abs/0911.0996",
      publisher: "arXiv:0911.0996, S. Aaronson and A. Ambainis",
      note: "Opened 29 December 2026. Abstract page: the seventh-root bound for permutation-symmetric problems, the conjecture that bounded low-degree polynomials have an influential variable, and its consequence that T-query quantum algorithms could be simulated on most inputs with poly(T) classical queries.",
    },
    {
      title: "A Cryptographic Test of Quantumness and Certifiable Randomness from a Single Quantum Device",
      url: "https://arxiv.org/abs/1804.00640v4",
      publisher: "arXiv:1804.00640, Z. Brakerski, P. Christiano, U. Mahadev, U. Vazirani and T. Vidick",
      note: "Opened 29 December 2026. Abstract page: submitted 2 April 2018; checked that the test uses one quantum device interacting with a classical verifier, relies on the learning-with-errors assumption, and uses trapdoor claw-free functions with an adaptive hardcore bit.",
    },
    {
      title: "Optimization by Decoded Quantum Interferometry",
      url: "https://arxiv.org/html/2408.08292v5",
      publisher: "arXiv:2408.08292, S. P. Jordan et al. (version 5, 22 October 2025)",
      note: "Opened 29 December 2026. Full text in arXiv HTML: the passages on Yamakawa and Zhandry in Sections 3 and 7, describing their problem as max-LINSAT over an exponentially large field, the algorithm as different but similar in spirit, the information-theoretic lower bound from the field size, and Remark 5.1 on why the algorithm does not apply to the optimal polynomial intersection parameters.",
    },
    {
      title: "Quantum Advantage via Solving Multivariate Polynomials",
      url: "https://arxiv.org/html/2509.07276v1",
      publisher: "arXiv:2509.07276, P. Briaud, I. Dinur, R. Ghosal, A. Jain, P. Lou and A. Sahai",
      note: "Opened 29 December 2026. Full text in arXiv HTML, first part: the aim of un-relativising Yamakawa–Zhandry with cubic equations over F₂, the conjectured classical hardness for degree above 2, the remarks that linear constraints are easy and some quadratic families have attacks, and the reuse of Regev’s paradigm with a Reed–Solomon dual code.",
    },
    {
      title: "TFNP in the Random Oracle Model",
      url: "https://arxiv.org/pdf/2611.05308",
      publisher: "arXiv:2611.05308, N. Fleming, M. Göös, Z. Guan, O. Korten, D. Mitropolsky, T. Pitassi, A. Riazanov, D. Sokolov, T. Yang and W. Yuan",
      note: "Opened 29 December 2026. Full text, first part: the result that PPAD is hard on average in the random oracle model, proved by modifying the Yamakawa–Zhandry hypergraph so the search problem becomes total, and the role of the hypergraph’s well-spreadness; the original YZ problem is noted as not total.",
    },
  ],
};
