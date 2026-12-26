import type { DeepProfile } from "../deepTypes";

export const hiddenSubgroupProblem: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "What Kitaev, Mosca–Ekert and Jozsa each established for abelian groups",
      body: [
        "Kitaev’s 1995 preprint does not use the phrase hidden subgroup. It poses the abelian stabilizer problem: a group Zᵏ acts on a finite set of n-bit strings through a black box F with F(0, x) = x and F(g + h, x) = F(g, F(h, x)), and the task is to find the stabilizer of a given element a, the set of g with F(g, a) = a. That stabilizer is a subgroup of Zᵏ, and Kitaev shows how factoring (through the order of an element) and discrete logarithms (through the pairs (m, r) with ζᵐgʳ = 1) are special cases. His stated costs are n + 4 registers, O(kn² log(kn)) calls to F on inputs of size O(n), a gate sequence of length poly(k + n) that a classical machine can write down in polynomial time, and total error at most 1/3. The engine is phase estimation: Lemma 10 of the paper measures an eigenphase to precision 2^(−l−2) using controlled powers U^(2ʲ).",
        "Mosca and Ekert’s paper states the hidden subgroup problem for a finitely generated group G and a function f constant on the cosets of K and distinct on different cosets, with the goal of a generating set for K. Their algorithms apply to abelian groups given as tuples of integers. They show that examining the target register in an eigenvector basis turns Kitaev’s eigenvalue estimation into Fourier sampling and back, that O(n) repetitions give enough independent linear relations to fix K, and that a single control qubit, measured and reset with rotations that depend on earlier outcomes, can replace a full control register.",
        "Jozsa’s 2000 article is the expository bridge. It defines the symmetry group of f, notes that it is necessarily a subgroup, and samples it through coset states and the Fourier transform: in its words, the procedure lets one uniformly sample from the set of labels whose characters are trivial on the hidden subgroup. Childs and van Dam’s review gives the clean statement used on this page. For a finite abelian G, the transformed coset state is √(|H|/|G|) Σ ψ(s)|ψ⟩ over characters ψ trivial on H; after T = O(log|G|) samples, the intersection of their kernels equals H with high probability, and with efficient group operations on unique encodings the whole procedure runs in time poly(log|G|).",
      ],
    },
    {
      heading: "Z₄ × Z₂ with H = {(0, 0), (2, 1)}, amplitude by amplitude",
      body: [
        "The example uses five qubits. The Z₄ coordinate a is stored as a = a₀ + 2a₁ in two qubits, the Z₂ coordinate b in one, and the two output qubits t₀, t₁ receive f(a, b) = (a + 2b) mod 4. Writing f in bits, its low bit is a₀ and its high bit is a₁ ⊕ b, so the oracle is three CNOTs: a₀ to t₀, a₁ to t₁ and b to t₁. A loop over all eight inputs confirmed this matches f. The Fourier transform over Z₄ × Z₂ is a two-qubit QFT on (a₀, a₁) and a Hadamard on b; the two-qubit QFT as Hadamard on a₁, controlled-S, Hadamard on a₀ and a swap equals the 4 × 4 Fourier matrix e^(2πixy/4)/2 exactly in NumPy, with a₀ as the low bit.",
        "Discarding the output register leaves one of four coset states at random, each with probability 1/4. The table gives the amplitudes of each coset state after the Fourier transform, on the four outcomes that can occur. Every other amplitude is exactly 0.",
      ],
      table: {
        caption: "Fourier transform over Z₄ × Z₂ of each coset state of H = {(0, 0), (2, 1)}; outcome (u, v) labels the character iᵘᵃ(−1)ᵛᵇ (NumPy, 26 December 2026).",
        headers: ["Coset (value of f)", "(0, 0)", "(1, 1)", "(2, 0)", "(3, 1)"],
        rows: [
          ["{(0, 0), (2, 1)} (0)", "½", "½", "½", "½"],
          ["{(1, 0), (3, 1)} (1)", "½", "½i", "−½", "−½i"],
          ["{(0, 1), (2, 0)} (2)", "½", "−½", "½", "−½"],
          ["{(1, 1), (3, 0)} (3)", "½", "−½i", "−½", "½i"],
        ],
      },
      code: {
        caption: "Run on 26 December 2026 with Python 3.13, NumPy 2.5.3. Fourier sampling on Z₄ × Z₂ and recovery of H from three samples.",
        lines: [
          "import numpy as np",
          "G = [(a, b) for a in range(4) for b in range(2)]        # Z4 x Z2, 8 elements",
          "f = lambda a, b: (a + 2*b) % 4                          # hides H = {(0,0), (2,1)}",
          "F = np.array([[np.exp(2j*np.pi*(u*a/4 + v*b/2)) for (a, b) in G]",
          "              for (u, v) in G]) / np.sqrt(8)            # Fourier transform over Z4 x Z2",
          "P = np.zeros(8)",
          "for val in range(4):                                    # one term per value of f",
          "    psi = np.array([1.0 if f(a, b) == val else 0.0 for (a, b) in G]) / np.sqrt(8)",
          "    P += np.abs(F @ psi)**2",
          "for g, p in zip(G, P):",
          "    if p > 1e-12: print(g, round(p, 4))",
          "rng = np.random.default_rng(26)",
          "samples = [G[i] for i in rng.choice(8, size=3, p=P/P.sum())]",
          "K = [x for x in G if all(np.isclose(np.exp(2j*np.pi*(u*x[0]/4 + v*x[1]/2)), 1)",
          "                         for (u, v) in samples)]",
          "print('samples', samples, '-> recovered H =', K)",
        ],
      },
      after: [
        "Output: (0, 0) 0.25, (1, 1) 0.25, (2, 0) 0.25, (3, 1) 0.25, then samples [(1, 1), (0, 0), (0, 0)] -> recovered H = [(0, 0), (2, 1)]. The rows of the table differ only by the phases χ(x₀) of the coset offset, which is why the four probabilities are the same whichever coset the query picked. The outcome (1, 1) alone was enough here: the elements of Z₄ × Z₂ on which i^a(−1)^b equals 1 are exactly (0, 0) and (2, 1).",
        "The group was chosen because neither shortcut from the lesson applies. Z₄ × Z₂ is not Z₂ⁿ, so the outcomes are not vectors over GF(2), and it is not cyclic, so no single fraction y/N carries the answer. The character of (1, 1) has order 4 while that of (2, 0) has order 2, and post-processing must intersect kernels of characters of mixed order.",
      ],
    },
    {
      heading: "All eight subgroups of Z₄ × Z₂: what one sample rules out and how many samples suffice",
      body: [
        "An exhaustive search over subsets finds exactly eight subgroups of Z₄ × Z₂. For each one the table gives H⊥, the probability that a single sample already pins H (that is, the kernel of the sampled character equals H), and the smallest number of samples for which the exact success probability reaches 99 per cent, computed by tracking the subgroup generated by the samples so far.",
      ],
      table: {
        caption: "The subgroups of Z₄ × Z₂ and their Fourier-sampling statistics (exact rational arithmetic in Python, 26 December 2026).",
        headers: ["Hidden subgroup H", "|H|", "H⊥ (possible outcomes)", "One sample pins H", "Samples for ≥ 99%"],
        rows: [
          ["{(0, 0)}", "1", "all 8 elements", "0", "9 (0.9941)"],
          ["⟨(0, 1)⟩", "2", "(0, 0), (1, 0), (2, 0), (3, 0)", "1/2", "7 (0.9922)"],
          ["⟨(2, 0)⟩", "2", "(0, 0), (0, 1), (2, 0), (2, 1)", "0", "9 (0.9941)"],
          ["⟨(2, 1)⟩ (this page’s example)", "2", "(0, 0), (1, 1), (2, 0), (3, 1)", "1/2", "7 (0.9922)"],
          ["⟨(2, 0), (0, 1)⟩", "4", "(0, 0), (2, 0)", "1/2", "7 (0.9922)"],
          ["⟨(1, 0)⟩", "4", "(0, 0), (0, 1)", "1/2", "7 (0.9922)"],
          ["⟨(1, 1)⟩", "4", "(0, 0), (2, 1)", "1/2", "7 (0.9922)"],
          ["Z₄ × Z₂", "8", "(0, 0) only", "1", "1 (1)"],
        ],
      },
      after: [
        "The pattern is set by the shape of H⊥, not by its size. When H⊥ is cyclic, any generator found pins H, and a run fails only if every sample lands in the proper subgroup of index 2, so k samples succeed with probability 1 − (1/2)ᵏ, giving 127/128 at k = 7. When H⊥ needs two generators, as for the trivial subgroup (H⊥ is all of Z₄ × Z₂) and for ⟨(2, 0)⟩ (H⊥ is a four-element group with every element of order 2), no single sample can succeed and 9 samples are needed for the same confidence.",
        "For the example subgroup ⟨(2, 1)⟩, the four outcomes act differently. (1, 1) or (3, 1) leaves a kernel equal to H, consistent only with H itself and the trivial subgroup; the method outputs the kernel and is right. (2, 0) leaves the kernel {(0, 0), (0, 1), (2, 0), (2, 1)}, inside which five of the eight subgroups still fit. (0, 0) rules out nothing. Further samples are what make the trivial subgroup implausible: if H were trivial, seven samples staying inside a four-element H⊥ would happen with probability (1/2)⁷ = 1/128.",
      ],
    },
    {
      heading: "Which textbook problems are hidden subgroup instances, and where Deutsch–Jozsa falls",
      body: [
        "The table collects the instances as the sources opened for this page state them. Jozsa’s discrete-logarithm form uses f(a, b) = gᵃx⁻ᵇ mod p on Z_(p−1) × Z_(p−1); a check with p = 11, g = 2 and y = 7 (so x = 2⁷ mod 11 = 7) confirmed over all 100 × 100 input pairs that this f hides the subgroup generated by (7, 1).",
      ],
      table: {
        caption: "Hidden subgroup instances, with the group and subgroup each source uses.",
        headers: ["Problem", "Group G", "Hidden subgroup", "Source"],
        rows: [
          ["Simon’s problem", "Z₂ⁿ under XOR", "{0, s}", "Jozsa (2000)"],
          ["Order finding, factoring", "Z_N", "Multiples of the order r of a mod N", "Jozsa (2000)"],
          ["Discrete logarithm", "Z_(p−1) × Z_(p−1)", "Generated by (y, 1), y = log_g x", "Jozsa (2000)"],
          ["Abelian stabilizer", "Zᵏ acting on n-bit strings", "Stabilizer of a given element", "Kitaev (1995)"],
          ["Dihedral HSP", "D_N", "{identity, one hidden reflection}", "Kuperberg (2003)"],
          ["Graph isomorphism", "(Pₙ × Pₙ) ∪ σ(Pₙ × Pₙ)", "Symmetry group of the union of the two graphs", "Jozsa (2000)"],
        ],
      },
      after: [
        "Deutsch–Jozsa is often listed with these, but it fits only at small sizes. A one-bit function hides a subgroup of Z₂ⁿ only if it has at most two cosets, so a balanced function must be constant on the cosets of a subgroup of index 2. Those subgroups are the kernels of the 2ⁿ − 1 nonzero linear maps x ↦ s·x, and each gives two labellings, so exactly 2(2ⁿ − 1) balanced functions are HSP instances: the affine functions s·x ⊕ c. An exhaustive count for this page confirms it: n = 1, 2 of 2; n = 2, 6 of 6; n = 3, 14 of 70; n = 4, 30 of 12,870. Constant functions hide all of Z₂ⁿ. On the affine functions the Deutsch–Jozsa circuit reads out s itself, which is the Bernstein–Vazirani task; for the other balanced functions no subgroup is hidden at all.",
      ],
    },
    {
      heading: "Quantum samples against the classical Ω(√N) bound",
      body: [
        "Childs and van Dam give the classical side in one statement: if G contains N subgroups whose pairwise intersections are trivial, any classical algorithm needs Ω(√N) queries. The idea is a birthday argument; a classical algorithm learns nothing until two queried inputs collide. The order-2 subgroups {0, s} of Z₂ⁿ meet only in 0, so N = 2ⁿ − 1. The lines through the origin in Z_p × Z_p, p + 1 of them, also meet only in 0; an exhaustive check at p = 5 found 6 such subgroups with pairwise trivial intersections.",
        "On the quantum side, the hidden subgroup {0, s} has H⊥ of dimension n − 1 over GF(2), and k uniform samples span it with probability Π (1 − 2^(i−k)) over i = 0 to n − 2. The table gives the smallest k reaching 99 per cent. The classical column shows √N only; the Ω hides a constant, so read it as an order of magnitude.",
      ],
      table: {
        caption: "Classical lower bound √N against exact quantum sample counts (Python, 26 December 2026; illustration).",
        headers: ["Group, hidden family", "N", "√N", "Quantum samples for ≥ 99%"],
        rows: [
          ["Z₂¹⁶, H = {0, s}", "65,535", "≈ 2⁸ = 256", "22"],
          ["Z₂³², H = {0, s}", "2³² − 1", "≈ 2¹⁶ = 65,536", "38"],
          ["Z₂⁶⁴, H = {0, s}", "2⁶⁴ − 1", "≈ 2³² ≈ 4.29 × 10⁹", "70"],
          ["Z₂¹²⁸, H = {0, s}", "2¹²⁸ − 1", "≈ 2⁶⁴ ≈ 1.84 × 10¹⁹", "134"],
          ["Z_p × Z_p, p = 65,537, H a line", "65,538", "≈ 256", "1 (success 0.999985)"],
        ],
      },
      after: [
        "In every Z₂ⁿ row the answer is n + 6 samples with success probability 0.9922, because the product converges quickly once k exceeds the dimension. For Z_p × Z_p the hidden line’s H⊥ is itself a line of p points, and any nonzero sample pins it, so one sample succeeds with probability (p − 1)/p and two samples fail together only with probability 1/p², about 2.3 × 10⁻¹⁰ at p = 65,537. That row shows why large prime moduli make the quantum post-processing almost trivial while the classical bound still grows like √p.",
      ],
    },
    {
      heading: "S₃: what weak and strong Fourier sampling can see",
      body: [
        "S₃, the six permutations of {0, 1, 2}, is the smallest non-abelian group. Its irreducible representations are the trivial one, the sign, and a two-dimensional standard representation obtained by restricting the 3 × 3 permutation matrices to the plane of vectors whose entries sum to zero. With the orthonormal basis b₀ = (1, −1, 0)/√2 and b₁ = (1, 1, −2)/√6 of that plane, the transform sends |g⟩ to Σ √(d_ρ/6) ρ(g)ᵢⱼ |ρ, i, j⟩; the resulting 6 × 6 matrix was checked to be unitary. Coset states were built for all six subgroups, transformed, and averaged over the random coset.",
        "Weak Fourier sampling measures only the label ρ. Its probabilities, computed both from the simulation and from the formula P(ρ) = (d_ρ/|G|) Σ χ_ρ(h) over h in H, are below.",
      ],
      table: {
        caption: "Weak Fourier sampling on S₃: probability of each irreducible-representation label (NumPy, 26 December 2026).",
        headers: ["Hidden subgroup", "Trivial", "Sign", "Standard (2-dim)"],
        rows: [
          ["{e}", "1/6", "1/6", "2/3"],
          ["{e, (0 1)}, {e, (0 2)} or {e, (1 2)}", "1/3", "0", "2/3"],
          ["A₃ = {e, (0 1 2), (0 2 1)}", "1/2", "1/2", "0"],
          ["S₃", "1", "0", "0"],
        ],
      },
      after: [
        "The three two-element subgroups are conjugate, and weak sampling cannot tell them apart at all; it can only say that some transposition subgroup is hidden. The normal subgroup A₃ stands out by its missing standard representation, matching the result of Hallgren, Russell and Ta-Shma, as Jozsa reports it, that normal subgroups can be recovered when the Fourier transform over G is efficient.",
        "Strong Fourier sampling also measures the column index inside the standard representation. For H = {e, τ}, the averaged state in that block is proportional to the projector onto the line fixed by τ, so the column probabilities are 2/3 times the squared overlap of each basis vector with that line. The three fixed lines are 60 degrees apart. In the basis b₀, b₁, the column pairs are (0, 2/3) for (0 1), and (1/2, 1/6) for both (0 2) and (1 2), because b₁ is the fixed line of (0 1) and the other two lines are mirror images about it. Rotating the basis by 15 degrees gives (0.0447, 0.622), (1/3, 1/3) and (0.622, 0.0447): all three subgroups now give different statistics. Basis choice decides what a single coset state reveals, the effect O’Brien’s 2026 experiment tests on larger groups. For the symmetric group in general, Moore, Russell and Schulman showed that strong Fourier sampling cannot solve the problem efficiently even with an arbitrary measurement of the coset state, including the case relevant to graph isomorphism.",
      ],
    },
    {
      heading: "Non-abelian groups: solved, partly solved and open",
      body: [
        "Results on non-abelian groups come in two kinds that are easy to mix up: bounds on queries and algorithms with bounded running time. The table keeps them apart, citing only the papers opened for this page.",
      ],
      table: {
        caption: "Status of the hidden subgroup problem by group family, as stated in the sources listed.",
        headers: ["Group family", "What is known", "Source"],
        rows: [
          ["Finite abelian groups; Zᵏ", "Polynomial time and queries", "Kitaev (1995); Mosca and Ekert (1998); Childs and van Dam (2010)"],
          ["Normal hidden subgroups, efficient Fourier transform over G", "Efficient by weak Fourier sampling", "Hallgren, Russell, Ta-Shma, as reported by Jozsa (2000)"],
          ["Z_pʳ ⋊ Z_p for fixed r, including the Heisenberg group (r = 2); certain metacyclic groups", "Efficient, using the pretty good measurement across several coset states", "Bacon, Childs, van Dam (2005)"],
          ["Dihedral D_N", "Time and queries O(exp(C√log N)); classical queries O(√N)", "Kuperberg (2003)"],
          ["Dihedral, via coset sampling", "Would solve unique SVP; quantum reduction from Θ(n^2.5)-unique-SVP to average-case subset sum", "Regev (2003)"],
          ["Any finite group", "Polynomial in log|G| queries with certainty; exponential time", "Ettinger, Høyer, Knill (2004)"],
          ["Symmetric Sₙ (graph automorphism, isomorphism)", "No efficient algorithm; strong Fourier sampling fails", "Moore, Russell, Schulman (2005); Jozsa (2000)"],
        ],
      },
      after: [
        "Two lessons follow. First, query efficiency is settled: Ettinger, Høyer and Knill’s algorithm is error-free and uses polynomially many queries for every finite group, which their abstract calls exponentially better than the best classical algorithm. The open problem is turning that information into an answer in polynomial time. Second, the efficient non-abelian cases so far are groups close to abelian, and Bacon, Childs and van Dam’s abstract draws the moral that entangled measurements across several copies of the coset state can be necessary. Kuperberg’s dihedral algorithm also works across many states, combining irreducible representations by tensoring them and extracting useful summands, and the same idea solves the hidden shift problem in any finitely generated abelian group. The Kuperberg dihedral HSP page covers it in detail.",
      ],
    },
    {
      heading: "The 2026 trapped-ion run on q-hedral groups and its limits",
      body: [
        "Oliver O’Brien’s preprint, posted on 5 November 2026 and read here in full, studies the q-hedral groups Z_q ⋉ Z_p with q dividing p − 1, which run from the dihedral case q = 2 to the affine case q = p − 1. The hidden subgroups have order q and are labelled by a secret b in Z_p. The experiments ran on IonQ’s Forte trapped-ion computer between 9 and 12 October 2026, with p in {3, 5, 7}; at p = 7 the examples are q = 2 (order 14) and q = 6 (order 42). The author reports 62 circuits at 2,048 shots each plus gate-folded copies of 13 circuits, 75 jobs and 153,600 shots in all, and gives the reason for stopping at p = 7 as noise in larger circuits. The paper does not state the qubit count.",
        "Four strategies were compared: weak Fourier sampling, strong Fourier sampling in an adapted basis, strong sampling of adjacent pairs, and forgetful abelian sampling. The paper’s predicted success probability for the adapted basis is (p − 1)q/p², which is 36/49 ≈ 0.735 at p = 7, q = 6, and the forgetful abelian strategy is capped at (p + q − 1)/(pq), which is 2/7 ≈ 0.286 for q = 6 and 4/7 ≈ 0.571 for q = 2; those values were recomputed for this page. The author reports that weak sampling gave the same label distribution for every b, that hardware followed the adapted-basis prediction (shown as curves, not a table), and that at p = 7, q = 6 the hardware exceeded an exhaustively optimised classical algorithm for up to three oracle queries.",
      ],
      bullets: [
        "Shown, on the author’s account: the predictions of Moore, Rockmore, Russell and Schulman for these groups survive on a noisy device, and the measurement basis matters; a single gate change decides whether b can be told apart from −b. The author describes it as, to their knowledge, the first experimental demonstration of strong Fourier sampling and of an end-to-end non-abelian hidden subgroup algorithm.",
        "Not shown: any speed-up in running time. The comparison counts queries, the classical baseline uses a perfect oracle while each quantum query is noisy, the secret b is compiled into the oracle by a third party, and some operations on the discarded register are omitted.",
        "Not shown: scaling. Only three primes were tested, so the predicted O(log p) sample scaling for adjacent pairs could not be checked, and zero-noise extrapolation was not used for the query-comparison plots.",
      ],
      after: [
        "The abelian side has its own hardware record, mostly runs of Simon’s problem; the Simon’s algorithm page reports them with their devices and dates.",
      ],
    },
    {
      heading: "Reading claims that cite the hidden subgroup problem",
      body: [
        "Papers and announcements often invoke the HSP to borrow the credibility of Shor’s algorithm. A few questions separate a real advance from a restatement.",
      ],
      bullets: [
        "Which group? An abelian result restates known efficiency unless it improves constants or circuits. A non-abelian result matters in proportion to how far the group is from abelian; the dihedral and symmetric groups are the benchmarks.",
        "Queries or time? A polynomial query bound for a new group family repeats, in a special case, what Ettinger, Høyer and Knill proved for all finite groups.",
        "Which subgroups? Many hardness results concern specific families, such as the order-2 reflection subgroups of the dihedral group or the subgroups that arise from graph isomorphism. Solving other families of the same group does not touch them.",
        "Single coset states or many? Moore, Russell and Schulman closed the single-state route for the symmetric group, so a claimed graph isomorphism algorithm built on measuring one coset state at a time contradicts a theorem.",
        "Hardware size and baseline: count the group order and check whether the classical comparison is a query count against a perfect oracle or a wall-clock time, as the 2026 trapped-ion preprint is careful to say of itself.",
      ],
    },
  ],
  refs: [
    { title: "Quantum measurements and the Abelian Stabilizer Problem", url: "https://arxiv.org/pdf/quant-ph/9511026", publisher: "A. Yu. Kitaev, arXiv:quant-ph/9511026 (November 1995)", note: "Opened 26 December 2026. Read the full PDF and the abstract page: the definition of the abelian stabilizer problem with F(g + h, x) = F(g, F(h, x)), factoring and discrete logarithms as special cases, the cost bounds (n + 4 registers, O(kn² log(kn)) calls to F, error at most 1/3), Lemma 10 on phase measurement and the claim of a polynomial Fourier transform for any finite abelian group." },
    { title: "The Hidden Subgroup Problem and Eigenvalue Estimation on a Quantum Computer", url: "https://arxiv.org/pdf/quant-ph/9903071", publisher: "M. Mosca and A. Ekert, arXiv:quant-ph/9903071", note: "Opened 26 December 2026. Read the full PDF and the abstract page: the HSP definition for finitely generated groups, the restriction to abelian groups given as integer tuples, the equivalence of eigenvalue estimation and Fourier sampling, O(n) repetitions, the one-control-qubit method, and the May 1998 header date with the March 1999 arXiv posting." },
    { title: "Quantum factoring, discrete logarithms and the hidden subgroup problem", url: "https://arxiv.org/abs/quant-ph/0012084", publisher: "R. Jozsa, arXiv:quant-ph/0012084 (December 2000)", note: "Opened 26 December 2026. Read the abstract page and the full PDF: the symmetry-group definition, Simon on Z₂ⁿ, factoring on Z_N, discrete logarithms on Z_(p−1) × Z_(p−1) with f(a, b) = gᵃx⁻ᵇ, the remark that Kitaev’s approximate transform suffices for general abelian groups, the report of Hallgren–Russell–Ta-Shma on normal subgroups, the graph isomorphism reduction and the statement that no efficient general algorithm is known." },
    { title: "Quantum algorithms for algebraic problems", url: "https://arxiv.org/abs/0812.0380", publisher: "A. M. Childs and W. van Dam, Reviews of Modern Physics 82, 1–52 (2010); arXiv:0812.0380", note: "Opened 26 December 2026. Read the abstract page (journal reference) and the PDF text through the abelian HSP and number-theory sections: the HSP definition, Algorithm 4 with T = O(log|G|) samples and poly(log|G|) running time, the classical Ω(√N) bound for N subgroups with trivial pairwise intersections, and Hallgren’s Pell’s equation algorithm via period finding over the reals." },
    { title: "The quantum query complexity of the hidden subgroup problem is polynomial", url: "https://arxiv.org/abs/quant-ph/0401083", publisher: "M. Ettinger, P. Høyer and E. Knill, arXiv:quant-ph/0401083 (January 2004)", note: "Opened 26 December 2026. Abstract page: polynomially many queries in log|G| for any finite group, identification with certainty, exponential running time, and the comparison with the best classical algorithm." },
    { title: "A subexponential-time quantum algorithm for the dihedral hidden subgroup problem", url: "https://arxiv.org/abs/quant-ph/0302112", publisher: "G. Kuperberg, arXiv:quant-ph/0302112 (February 2003)", note: "Opened 26 December 2026. Abstract page: time and query complexity O(exp(C√log N)) for D_N, classical query complexity O(√N), the method of tensoring irreducible representations and extracting summands, and the extension to hidden shifts in finitely generated abelian groups." },
    { title: "Quantum Computation and Lattice Problems", url: "https://arxiv.org/abs/cs/0304005", publisher: "O. Regev, arXiv:cs/0304005 (April 2003)", note: "Opened 26 December 2026. Abstract page: unique SVP solvable given a dihedral HSP algorithm based on coset sampling, and the quantum reduction from Θ(n^2.5)-unique-SVP to average-case subset sum." },
    { title: "From optimal measurement to efficient quantum algorithms for the hidden subgroup problem over semidirect product groups", url: "https://arxiv.org/abs/quant-ph/0504083", publisher: "D. Bacon, A. M. Childs and W. van Dam, arXiv:quant-ph/0504083 (April 2005)", note: "Opened 26 December 2026. Abstract page: the pretty good measurement is optimal for semidirect products of an abelian and a cyclic group, efficient algorithms for certain metacyclic groups and for Z_pʳ ⋊ Z_p with fixed r including the Heisenberg group, and the point that entangled multi-copy measurements can be useful." },
    { title: "The Symmetric Group Defies Strong Fourier Sampling: Part I", url: "https://arxiv.org/abs/quant-ph/0501056", publisher: "C. Moore, A. Russell and L. J. Schulman, arXiv:quant-ph/0501056 (January 2005)", note: "Opened 26 December 2026. Abstract page: the HSP over the symmetric group cannot be solved efficiently by strong Fourier sampling, even with an arbitrary POVM on the coset state, including the case relevant to graph isomorphism." },
    { title: "Solving a non-abelian hidden subgroup problem on a trapped-ion quantum computer: the power of the measurement basis", url: "https://arxiv.org/pdf/2611.06716", publisher: "O. O’Brien, arXiv:2611.06716 (November 2026, preprint)", note: "Opened 26 December 2026. Read the abstract page and the full PDF: the q-hedral groups Z_q ⋉ Z_p with p in {3, 5, 7}, the IonQ Forte runs of 9–12 October 2026, 75 jobs and 153,600 shots, the four measurement strategies, the formulas (p − 1)q/p² and (p + q − 1)/(pq), the comparison with an optimised classical algorithm for up to three queries, and the stated limitations." },
  ],
};
