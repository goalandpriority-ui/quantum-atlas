import type { DeepProfile } from "../deepTypes";

export const quantumWalkGraphIsomorphism: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "The walk signature as a one-sided isomorphism test",
      body: [
        "Every method on this page computes a graph invariant and compares it. Let G be a graph on n vertices with adjacency matrix A, and let π be a relabelling, written as a permutation matrix P. The relabelled graph has adjacency matrix PAPᵀ, and any Hamiltonian built from it by a rule that does not look at vertex names becomes P′HP′ᵀ, where P′ is the induced permutation of single vertices, pairs or triples. Then e^(−iP′HP′ᵀt) = P′e^(−iHt)P′ᵀ, so the evolution operator of the relabelled graph has the same entries, only shuffled. Sorting the list of entry magnitudes removes the shuffle.",
        "That gives a test with one reliable answer. If the sorted lists of two graphs differ, no relabelling can connect them and the graphs are certainly non-isomorphic. If the lists agree, the graphs might be isomorphic or might simply share the invariant. Gamble, Friesen, Zhou, Joynt and Coppersmith, in the 2010 arXiv paper whose full text we read, define the comparison number Δ = Σ_j |X_A[j] − X_B[j]| over the two sorted lists of |U| entries, report numerical errors in Δ between 10⁻¹⁴ and 10⁻⁹, and treat any Δ above that error as a separation.",
        "The same paper explains why magnitudes, not signed amplitudes, are compared. For fermions the sign of a two-particle basis state depends on the order in which its two vertices are written, so the signed entries of U change with an arbitrary convention. They show two isomorphic three-vertex graphs whose signed fermion operators differ only by such signs, and they attribute an earlier report, by Shiau and coauthors, that non-interacting fermions beat bosons to this ambiguity. Checking all 2ⁿ sign conventions instead would be infeasible, so the magnitudes are the honest invariant.",
      ],
      bullets: [
        "Input: two adjacency matrices of equal size.",
        "Choice: particle number p, statistics (boson, fermion, hard-core), interaction energy, time t.",
        "Output: “different” with a certificate (Δ > error) or “undecided”. Never “isomorphic”.",
      ],
    },
    {
      heading: "Rook’s graph and Shrikhande graph: the hard pair, computed for this page",
      body: [
        "The 4 × 4 rook’s graph and the Shrikhande graph are the smallest standard example of two strongly regular graphs with the same parameters. Both have 16 vertices of degree 6; adjacent vertices share 2 neighbours and non-adjacent vertices share 2 neighbours. We built both from their definitions in NumPy (rook: same row or column; Shrikhande: difference in Z₄ × Z₄ equal to ±(0,1), ±(1,0) or ±(1,1)) and checked every number in the table below by direct computation. The automorphism counts come from a backtracking search over vertex maps.",
      ],
      table: {
        caption: "Invariants of the two graphs, computed 25 December 2026 with Python 3.13 and NumPy 2.5.3",
        headers: ["Quantity", "4 × 4 rook’s graph", "Shrikhande graph", "Separates them?"],
        rows: [
          ["Vertices, degree", "16, 6", "16, 6", "No"],
          ["Common neighbours of adjacent / non-adjacent pairs", "2 / 2", "2 / 2", "No"],
          ["Eigenvalues with multiplicity", "6¹, 2⁶, (−2)⁹", "6¹, 2⁶, (−2)⁹", "No"],
          ["Triangles", "32", "32", "No"],
          ["4-cliques", "8", "0", "Yes"],
          ["Edges whose two common neighbours are adjacent", "48 of 48", "0 of 48", "Yes"],
          ["Non-adjacent pairs whose two common neighbours are adjacent", "0 of 72", "48 of 72", "Yes"],
          ["Automorphisms", "1,152", "192", "Yes"],
        ],
      },
      after: [
        "The last four rows are the kind of information a walk must detect. They concern how the neighbourhoods of pairs fit together, not single vertices. In the rook’s graph every edge sits inside a row or column, which is a 4-clique, so the two common neighbours of an edge are themselves joined. In the Shrikhande graph that never happens, and instead two thirds of the non-adjacent pairs have joined common neighbours. A test that only sees vertices and their degree-k, λ, μ counts cannot see this.",
      ],
    },
    {
      heading: "Why one walker and two free walkers see three numbers",
      body: [
        "For a strongly regular graph the identity A² = kI + λA + μ(J − I − A) holds, with J the all-ones matrix. It says that the number of two-step walks between two vertices depends only on whether they are equal, adjacent or neither. Multiplying again shows that A^m has the same form for every m, so the power series e^(−iAt) = Σ (−it)^m A^m / m! does too: U(t) = a(t)·I + b(t)·A + c(t)·(J − I − A), with a, b, c fixed by (n, k, λ, μ) and t. One walker therefore produces exactly three magnitudes, each with a multiplicity set by the parameters.",
        "At t = 1 our computation gives |U|² equal to 0.144312 on the 16 diagonal entries, 0.078524 on the 96 ordered adjacent pairs and 0.042727 on the 144 ordered non-adjacent pairs, for both graphs. Each row sums to 0.144312 + 6 × 0.078524 + 9 × 0.042727 = 1.000. The diagonal value can be checked by hand from the spectrum: since the graph is vertex-transitive the return amplitude is the average of e^(−iλt) over the 16 eigenvalues, (e^(−6i) + 6e^(−2i) + 9e^(2i))/16 ≈ −0.3301 + 0.1880i, whose squared magnitude is 0.1443.",
        "Two non-interacting particles do not escape this. Gamble and coauthors write the two-boson operator as ½(I + S)(U₁ ⊗ U₁), where S swaps the particles, so each two-particle entry is a sum of products of one-particle entries. Since those take only three values arranged by the parameters, every two-particle magnitude and its multiplicity is fixed by the parameters too; the paper tabulates 22 possible values in seven classes for bosons and does the same for fermions. Our computation agrees: for the pair above, Δ = 0 to machine precision for both statistics at t = 0.5, 1 and 2.",
      ],
    },
    {
      heading: "Interaction and particle number: which walks separate the pair",
      body: [
        "We then added interaction in three ways and a third particle without interaction. Bose–Hubbard bosons pay an energy U when both sit on one vertex; hard-core bosons are the U → ∞ limit, where the doubly occupied states are removed; and a nearest-neighbour energy V is charged when the two particles sit on adjacent vertices, which also works for fermions. The table gives Δ over the sorted |U| lists at three times, together with whether the two many-particle Hamiltonians have the same eigenvalues.",
      ],
      table: {
        caption: "Δ for the rook’s graph against the Shrikhande graph, computed 25 December 2026 (Python 3.13, NumPy 2.5.3, SciPy 1.18.1); a value of 0 means equal within 10⁻⁹",
        headers: ["Walk", "States", "Same Hamiltonian spectrum?", "Δ at t = 0.5", "Δ at t = 1", "Δ at t = 2"],
        rows: [
          ["One walker", "16", "Yes", "0", "0", "0"],
          ["Two bosons, no interaction", "136", "Yes", "0", "0", "0"],
          ["Two fermions, no interaction", "120", "Yes", "0", "0", "0"],
          ["Two bosons, on-site U = 1", "136", "Yes", "8.086", "35.565", "48.793"],
          ["Two bosons, on-site U = 3", "136", "Yes", "20.934", "47.678", "96.933"],
          ["Two hard-core bosons", "120", "Yes", "37.955", "94.273", "141.241"],
          ["Two fermions, neighbour V = 1", "120", "No", "31.019", "110.578", "123.545"],
          ["Two bosons, neighbour V = 1", "136", "No", "30.778", "61.924", "83.173"],
          ["Three fermions, no interaction", "560", "Yes", "not run", "21.780", "not run"],
          ["Three bosons, no interaction", "816", "Yes", "not run", "49.782", "not run"],
        ],
      },
      after: [
        "Three results stand out. First, the hard-core value 94.2734 at t = 1 agrees to the printed digits with the 94.273 that Gamble and coauthors list as the minimum Δ in the first 16-vertex row of their Table III; that row’s parameter label is printed inconsistently in the PDF, and the match suggests both that the row is this family and that their runs used t = 1. Second, for on-site and hard-core interaction, and for three free particles, the two many-particle Hamiltonians have identical eigenvalues (largest difference below 4 × 10⁻¹⁴) and yet Δ > 0, so the separating information sits in the eigenvectors; only the neighbour interaction, which adds a term built from the adjacency matrix itself, also changes the spectrum. Third, three free particles already separate the pair, matching Rudinger and coauthors’ report of zero failures for the (16, 6, 2, 2) family with three bosons and three fermions.",
        "As a control we relabelled the rook’s graph with a random permutation (NumPy generator seed 2026) and recomputed: Δ = 0 for the on-site and neighbour-interaction walks, as the invariance argument requires.",
        "The diagonal of U shows where the difference comes from. With on-site U = 1 at t = 1, the probability of staying in a two-boson state is 0.014812 on doubly occupied states in both graphs. On adjacent pairs it is 0.025773 for all 48 rook pairs and 0.025693 for all 48 Shrikhande pairs. On non-adjacent pairs the rook’s graph gives 0.013785 for all 72, while the Shrikhande graph splits them, 0.013785 for the 24 pairs whose common neighbours are not joined and 0.013856 for the 48 whose common neighbours are joined. The interacting walk has detected exactly the structure in the last rows of the earlier invariants table.",
      ],
      code: {
        caption: "Hard-core two-boson signature for the pair. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1. Output: rook eigenvalues [−2. 2. 6.]; Shrikhande eigenvalues [−2. 2. 6.]; one walker Delta = 0.0; two hard-core bosons Delta = 94.2734",
        lines: [
          "import numpy as np, itertools",
          "from scipy.linalg import expm",
          "V = [(a // 4, a % 4) for a in range(16)]",
          "D = {(0, 1), (0, 3), (1, 0), (3, 0), (1, 1), (3, 3)}",
          "rook = np.array([[float(u != w and (u[0] == w[0] or u[1] == w[1])) for w in V] for u in V])",
          "shri = np.array([[float(((w[0] - u[0]) % 4, (w[1] - u[1]) % 4) in D) for w in V] for u in V])",
          "pairs = list(itertools.combinations(range(16), 2))  # hard-core bosons: no shared vertex",
          "def hardcore_H(A):",
          "    H = np.zeros((120, 120))",
          "    for m, p in enumerate(pairs):",
          "        for k, q in enumerate(pairs):",
          "            s, r = set(p) - set(q), set(q) - set(p)",
          "            if len(s) == 1:                  # one particle hops along an edge",
          "                H[m, k] = A[s.pop(), r.pop()]",
          "    return H",
          "def signature(A, t=1.0):",
          "    return np.sort(np.abs(expm(-1j * t * A)).ravel())",
          "for name, A in [('rook', rook), ('Shrikhande', shri)]:",
          "    print(name, 'eigenvalues', np.unique(np.round(np.linalg.eigvalsh(A), 6)))",
          "d1 = np.abs(signature(rook) - signature(shri)).sum()",
          "d2 = np.abs(signature(hardcore_H(rook)) - signature(hardcore_H(shri))).sum()",
          "print('one walker  Delta =', round(d1, 6))",
          "print('two hard-core bosons  Delta =', round(d2, 4))",
        ],
      },
    },
    {
      heading: "A cospectral pair that one walker already separates",
      body: [
        "Equal spectra are not the reason the strongly regular pair is hard; the extra regularity is. The smallest standard cospectral pair shows this. The star K₁,₄ (one centre joined to four leaves) and the 4-cycle plus an isolated vertex both have eigenvalues 2, 0, 0, 0 and −2, so the trace of e^(−iAt), which only sees eigenvalues, is the same for both: 3 + 2cos 2 ≈ 2.1677 at t = 1. The entries of U(t) also depend on eigenvectors, and these graphs are not even regular.",
      ],
      table: {
        caption: "One-walker return probabilities |⟨v|e^(−iA)|v⟩|² at t = 1, computed 25 December 2026",
        headers: ["Graph", "Degrees", "Return probabilities", "Trace of U"],
        rows: [
          ["Star K₁,₄", "4, 1, 1, 1, 1", "centre 0.1732; each leaf 0.4173", "2.1677"],
          ["4-cycle plus isolated vertex", "2, 2, 2, 2, 0", "cycle vertices 0.0852 each; isolated vertex 1", "2.1677"],
        ],
      },
      after: [
        "The degree sequences already differ, so no walk is needed for this pair. The point of the example is the contrast: a walk signature is strictly stronger than the spectrum, and strongly regular graphs are hard because their eigenvectors are as constrained as their eigenvalues. The Quantum Walks lesson uses other graphs to show spreading; this pair is chosen to isolate what the signature reads.",
      ],
    },
    {
      heading: "Published tests, counterexamples and the theorems that bound them",
      body: [
        "Large tests come from tables of known strongly regular graphs. The numbers below are the authors’ reported values from the pages we opened. Gamble and coauthors’ largest family, (36, 15, 6, 6), has 32,548 graphs, which alone gives 32,548 × 32,547 / 2 = 529,669,878 pairwise comparisons; our recomputation of that product matches the paper. Rudinger and coauthors’ 12 families give 70,712 three-particle comparisons, and their failures add up to 256 (1 + 38 + 89 + 8 + 7 + 21 + 92), which is 0.36 percent; both sums were rechecked in our script.",
      ],
      table: {
        caption: "Reported tests of walk signatures on hard graphs (authors’ reported values)",
        headers: ["Source", "Walk", "Graphs tested", "Reported result"],
        rows: [
          ["Gamble et al. 2010", "Two non-interacting bosons or fermions", "Same-parameter strongly regular graphs", "Proved unable to separate them; fermion runs on six families gave Δ = 0"],
          ["Gamble et al. 2010", "Two hard-core bosons", "13 families, up to 64 vertices, over 500 million comparisons", "Every non-isomorphic pair separated"],
          ["Rudinger et al. 2012", "Three non-interacting bosons or fermions", "12 families, 70,712 comparisons", "256 failures for each, on the same pairs; over 99.6 percent separated"],
          ["Rudinger et al. 2012", "Four non-interacting fermions", "The 136 failures from four families", "135 separated, one pair in (36, 14, 4, 6) not"],
          ["Qiang et al. 2021", "Single-walker certificates with edge phases, levels up to C(4)", "Over 226 million non-isomorphic pairs, 46,119 of them strongly regular", "All separated in simulation"],
          ["Kasture et al. 2025", "k interacting hard-core bosons (XY model)", "Cai–Fürer–Immerman type graphs, k = 1 to 3, up to 40 vertices", "k-particle walks with uniform input separate graphs that k-dimensional Weisfeiler–Leman cannot; non-interacting bosons give Δ near 10⁻¹⁵"],
        ],
      },
      after: [
        "Two theorems limit what more numbers can show. Smith’s 2010 paper defines k-equivalence of graphs through their cellular algebras and proves that a k-boson walk cannot separate k-equivalent graphs; it cites Ponomarenko and coauthors for the existence of such pairs, so every fixed particle number has blind spots. Rudinger and coauthors prove by counting that no non-interacting walk with fixed p separates all strongly regular graphs: Latin squares of order m give strongly regular graphs with parameters (m², 3(m − 1), m, 6), their number grows faster than any polynomial, while the number of distinct p-particle signatures grows only polynomially in the vertex count, because the number of distinct entry values depends on p but not on the graph size.",
        "Neither theorem covers interacting walks on strongly regular graphs directly. Kasture and coauthors, at the company PASQAL, argue that the distinguishing power of a k-particle interacting walk is comparable to the k-dimensional Weisfeiler–Leman test, a classical refinement method, and that a two-particle walk started in a uniform superposition cannot separate same-parameter strongly regular graphs, while the same walk read out from localised starting states can, for example by noticing 4-cliques in 16-vertex graphs. Our table uses every matrix entry, which is the localised-start version, and it does separate the pair. Their argument is presented as strong evidence rather than a proved equivalence.",
      ],
    },
    {
      heading: "Why Fourier sampling over the symmetric group stalls",
      body: [
        "The algebraic route casts graph isomorphism as a hidden subgroup problem. For graph automorphism the group is Sₙ, the n! relabellings, and the function sends a permutation to the relabelled graph; it is constant exactly on cosets of the automorphism group. The Hidden Subgroup Problem lesson builds this reduction and the standard Fourier sampling algorithm, which works for the abelian groups behind Simon’s and Shor’s algorithms. Even for 16 vertices the group is large: 16! = 20,922,789,888,000, about 2^44.25, so a coset state lives on a 45-qubit register.",
        "Hallgren, Russell and Ta-Shma’s SIAM Journal on Computing paper (2003; preliminary version at STOC 2000), whose full text we read, gives two results. Their Algorithm 4.1 repeats the measurement of the representation label about 4 log₂|G| times and intersects kernels, and Theorem 4.3 shows that it returns the largest normal subgroup contained in the hidden subgroup with probability at least 1 − 2e^(−log²|G|/8). So weak Fourier sampling solves the problem when the hidden subgroup is normal. But Theorem 3.2 shows the label distribution depends only on the character restricted to the hidden subgroup, so conjugate subgroups look identical, and Theorem 5.1 makes this quantitative for rigid graphs: the trivial subgroup and a subgroup {e, τ}, with τ a product of n/2 disjoint transpositions, give label distributions within total variation 2^(−Ω(n)). That two-element subgroup is exactly what an isomorphism between two rigid graphs produces.",
        "Moore, Russell and Schulman’s 2005 paper, of which we read the abstract, closes the next door: strong Fourier sampling, which also measures inside the representation, cannot efficiently solve the symmetric group case even with an arbitrary POVM on the coset state, and the result covers the special case relevant to graph isomorphism. This is why research moved to measurements across many coset states at once, and to quite different ideas such as the walks on this page.",
      ],
    },
    {
      heading: "What the 2021 photonic chip run did and did not show",
      body: [
        "Qiang and coauthors, in Science Advances volume 7 (2021), article eabb8375, report a silicon photonic processor that implements entangled two-photon quantum walks on any five-vertex graph, with tunable exchange symmetry and indistinguishability, and use the two-particle walk to emulate one-walker evolutions on graphs of up to 15 vertices. Their abstract reports up to 100 sampled time steps on each of 292 different graphs. We read the full text in an open repository copy.",
        "Their isomorphism method is not the two-particle signature. It builds “hierarchical graph certificates” C(0) to C(4) from one-walker evolutions with phases added to edges, and compares two certificates with a classical fidelity F = Σ√(C_G(i)·C_H(i)), which is 1 for isomorphic pairs and below 1 for separated pairs. On the chip they tested 763 pairs, 85 isomorphic and 678 non-isomorphic, and report high agreement between measured and theoretical fidelities, with example pairs of 4 to 10 vertices shown in a figure. In simulation they report that certificates up to C(4) separated more than 226 million non-isomorphic pairs, including 46,119 same-parameter strongly regular pairs.",
      ],
      bullets: [
        "Shown: a programmable two-photon chip reproduces walk statistics well enough to run the test on small graphs.",
        "Not shown: any speedup. The authors state that the walk operators were computed classically and then loaded, so the experiment does not establish quantum advantage.",
        "Not shown: completeness. The authors say further analysis is needed to show whether C(4) or a higher level suffices, and that not all strongly regular graphs were tested.",
        "Cost, as the authors report it: up to O(N¹¹) classical work to construct C(4); they suggest a quantum implementation might reduce this for some families, untested.",
      ],
    },
    {
      heading: "Classical yardsticks: refinement, canonical labelling and Babai’s bound",
      body: [
        "Any quantum claim here has to beat classical methods that are already strong. Colour refinement, the one-dimensional Weisfeiler–Leman test, gives every vertex of a regular graph the same colour and so cannot separate any two regular graphs of equal size and degree. Higher-dimensional versions colour pairs or triples of vertices; Kasture and coauthors cite work showing that strongly regular graphs need the three-dimensional level or higher. The walk results line up with this ladder: one walker and two free walkers behave like refinement on vertices, interacting pairs and free triples reach further.",
        "Babai’s 2015 paper, of which we read the abstract, solves graph isomorphism in quasipolynomial time exp((log n)^O(1)) and cites Luks’s 1983 bound exp(O(√(n log n))) as the previous best; the abstract also says the work runs through Luks’s string isomorphism framework and identifies Johnson graphs as the only obstructions to effective canonical partitioning. Gamble and coauthors, writing before Babai, quote the older subexponential bound. Douglas and Wang’s abstract describes both classical and quantum isomorphism algorithms built from discrete-time walks, argues that many quantum walks can be simulated efficiently on classical computers, and reports sorting large databases of strongly regular graphs, but gives no running-time bound.",
      ],
      table: {
        caption: "Where each approach stands (sources as named; resource counts computed for this page)",
        headers: ["Approach", "Guarantee", "Size of the object computed", "Status"],
        rows: [
          ["One-walker signature", "Separates some cospectral pairs", "n² entries (256 at n = 16)", "Blind to same-parameter strongly regular graphs"],
          ["Two free particles", "None beyond one walker on strongly regular graphs", "About n⁴/4 entries (18,496 bosonic at n = 16)", "Proved blind (Gamble et al.)"],
          ["Two interacting particles", "None proved", "About n⁴/4 entries (4,326,400 bosonic at n = 64)", "Separated all published strongly regular pairs"],
          ["p free particles", "Fails for every fixed p (Rudinger et al.)", "About (nᵖ/p!)² entries", "Three particles miss 0.36 percent of tested pairs"],
          ["Fourier sampling over Sₙ", "Fails on single coset states", "Register for n! elements (45 qubits at n = 16, since log₂ 16! ≈ 44.25)", "Proven obstacles"],
          ["Babai’s algorithm (classical)", "Exact, worst case", "exp((log n)^O(1)) time", "Best proven bound"],
        ],
      },
    },
    {
      heading: "Open questions, and how to read a claim about quantum graph isomorphism",
      body: [
        "The central open question is whether interacting walks with a fixed particle number fail on some strongly regular graphs, or more generally on some pairs that need many dimensions of Weisfeiler–Leman. Smith’s k-equivalence result and Kasture and coauthors’ argument both point towards a ladder in which each fixed particle number has blind spots, which would make the walks a polynomial-time heuristic of bounded power, like the classical hierarchy. Gamble and coauthors noted that if the hard-core two-boson walk separated all graphs, graph isomorphism would be in P, because a fixed particle number keeps the classical simulation polynomial. A complete fixed-particle walk test would therefore itself be a new classical polynomial-time algorithm, a much stronger result than Babai’s.",
        "A second question is whether hardware could ever make the test cheaper than simulation. The signature needs every entry of a large operator, while a device returns samples; some of the separating differences in our pair are as small as 8 × 10⁻⁵, which takes about 35 million samples per entry to resolve at three standard deviations with a probability near 0.026, an estimate computed for this page.",
      ],
      bullets: [
        "Ask whether a reported separation is a certificate (Δ above stated numerical error) or just a fidelity below 1 with experimental noise.",
        "Ask whether the operators were computed on the device or classically and loaded, as in the 2021 photonic run.",
        "Ask which graphs were tested. Random graphs are separated by degree sequences; only strongly regular or Cai–Fürer–Immerman type pairs are a real test.",
        "Ask what the comparison is: a quantum test must be set against Weisfeiler–Leman refinement and canonical labelling tools, not against brute-force search over n! relabellings.",
        "Treat “quantum algorithm for graph isomorphism” as a heuristic unless a paper states and proves a running-time bound with a correctness guarantee.",
      ],
    },
  ],
  refs: [
    { title: "Two-particle quantum walks applied to the graph isomorphism problem", url: "https://arxiv.org/pdf/1002.3003", publisher: "J. K. Gamble, M. Friesen, D. Zhou, R. Joynt, S. N. Coppersmith, arXiv:1002.3003 (2010)", note: "Opened 25 December 2026. Read: full PDF. Checked the proof that two non-interacting bosons or fermions cannot separate same-parameter strongly regular graphs (22 values in seven classes), the fermion sign ambiguity and the Shiau et al. claim, the Δ definition, hard-core bosons, the 13 families up to 64 vertices, 529,669,878 comparisons in (36,15,6,6), error 10⁻¹⁴ to 10⁻⁹, and the 94.273 minimum Δ in the first 16-vertex row of Table III." },
    { title: "Non-interacting multi-particle quantum random walks applied to the graph isomorphism problem for strongly regular graphs", url: "https://ar5iv.arxiv.org/html/1206.2999", publisher: "K. Rudinger, J. K. Gamble, M. Wellons, E. Bach, M. Friesen, R. Joynt, S. N. Coppersmith, Physical Review A 86, 022334 (2012), arXiv:1206.2999", note: "Opened 25 December 2026. Read: abstract page and ar5iv full text. Checked Table I (12 families, 70,712 three-particle comparisons, 256 failures for bosons and fermions on the same pairs, zero for (16,6,2,2)), Table II (four fermions, 136 pairs, one failure in (36,14,4,6)), the Latin square counting proof and the 91,390-state largest run." },
    { title: "k-Boson Quantum Walks Do Not Distinguish Arbitrary Graphs", url: "https://www.arxiv.org/abs/1004.0206", publisher: "J. Smith, arXiv:1004.0206 (2010)", note: "Opened 25 December 2026. Read: abstract page. Checked the definition of k-equivalence through cellular algebras, the statement that a k-boson walk cannot separate k-equivalent graphs, the citation of Ponomarenko et al. for such pairs, and that it answers a question of Gamble et al. in the negative." },
    { title: "Classical approach to the graph isomorphism problem using quantum walks", url: "https://arxiv.org/abs/0705.2531", publisher: "B. L. Douglas, J. B. Wang, Journal of Physics A 41, 075303 (2008), arXiv:0705.2531", note: "Opened 25 December 2026. Read: abstract page. Checked submission in May 2007, the classical and quantum isomorphism algorithms built from discrete-time walks, the claim of sorting databases of strongly regular graphs, and that no running-time bound is given in the abstract." },
    { title: "The Hidden Subgroup Problem and Quantum Computation Using Group Representations", url: "https://www.cs.tau.ac.il/~amnon/Papers/HRT.siam02.pdf", publisher: "S. Hallgren, A. Russell, A. Ta-Shma, SIAM Journal on Computing 32(4), 916–934 (2003); author copy, Tel Aviv University", note: "Opened 25 December 2026. Read: full PDF. Checked Algorithm 4.1 and Theorem 4.3 (normal subgroups found with about 4 log₂|G| samples, success at least 1 − 2e^(−log²|G|/8)), Theorem 3.2 (conjugate subgroups indistinguishable), and Theorem 5.1 (total variation 2^(−Ω(n)) for the order-2 subgroup from rigid graphs)." },
    { title: "The Symmetric Group Defies Strong Fourier Sampling: Part I", url: "https://arxiv.org/abs/quant-ph/0501056", publisher: "C. Moore, A. Russell, L. J. Schulman, arXiv:quant-ph/0501056 (2005)", note: "Opened 25 December 2026. Read: abstract page. Checked the statement that strong Fourier sampling cannot efficiently solve the symmetric group hidden subgroup problem even with an arbitrary POVM on the coset state, including the graph isomorphism case." },
    { title: "Graph Isomorphism in Quasipolynomial Time", url: "https://arxiv.org/abs/1512.03547", publisher: "L. Babai, arXiv:1512.03547 (2015, v2 January 2016)", note: "Opened 25 December 2026. Read: abstract page. Checked the exp((log n)^O(1)) bound for graph isomorphism, string isomorphism and coset intersection, the cited previous bound exp(O(√(n log n))) of Luks (1983), and the role of Johnson graphs." },
    { title: "Implementing graph-theoretic quantum algorithms on a silicon photonic quantum walk processor", url: "https://core.ac.uk/download/395428181.pdf", publisher: "X. Qiang et al., Science Advances 7, eabb8375 (2021); open repository copy", note: "Opened 25 December 2026. Read: full text; the LMU repository record at epub.ub.uni-muenchen.de/101294 was also opened for the abstract. Checked the five-vertex two-photon design, chip components and 11 × 3 mm² size, 292 graphs and 100 time steps, 763 tested pairs (85 isomorphic), 226 million simulated pairs with 46,119 strongly regular, the O(N¹¹) cost and the no-advantage caveat." },
    { title: "Multiparticle quantum walks for distinguishing hard graphs", url: "https://arxiv.org/html/2501.03683v2", publisher: "S. Kasture, S. Acheche, L. Henriet, L.-P. Henry (PASQAL), arXiv:2501.03683 (2025)", note: "Opened 25 December 2026. Read: HTML full text, v2. Checked the XY hard-core boson model, the comparison with k-dimensional Weisfeiler–Leman, the Cai–Fürer–Immerman tables (for example 40 vertices, 9,880 three-particle states), and the argument that uniform-input two-particle walks miss same-parameter strongly regular graphs while localised inputs do not." },
  ],
};
