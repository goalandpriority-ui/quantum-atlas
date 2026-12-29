import type { DeepProfile } from "../deepTypes";

export const vonBurgQuantumCatalysis2021Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The cost model in four formulas",
      body: [
        "The paper’s resource numbers come from one product. Qubitized phase estimation runs a quantum walk whose eigenphases are fixed functions of E/α, where E is an energy and α is the normalisation of the block encoding. To resolve E to an error ΔE, the walk is applied about πα/(2ΔE) times (the paper’s Equation 1 writes the total gate cost as the cost of one walk step times this number). So there are only two levers: make one walk step cheaper, or make α smaller.",
        "For the double-factorized Hamiltonian the paper gives both pieces explicitly. The normalisation (Equation 16) is the one-body part’s Schatten norm plus one quarter of the sum, over the R factors, of each factor’s squared Schatten norm, where the Schatten norm of a one-body operator is the sum of the absolute values of its eigenvalues. The Toffoli cost of one walk step (Equation 19) is at most 2M/(1 + λ) + 2λNβ + 8Nβ + 4N, plus lower-order terms, and the qubit count (Equation 20) is Nβ(1 + λ) + 2N plus a logarithmic term. Here N is the number of spatial orbitals, M the total number of kept eigenvectors, λ a free integer and β the number of bits used to store each rotation angle, β = ⌈5.652 + log₂(N/ΔW)⌉ with ΔW = 0.1ΔE/α.",
        "Read in words: the 2M/(1 + λ) term is the cost of loading the M eigenvector rotations from a table, and λ buys a faster lookup with more output qubits. The 8Nβ term pays for applying the rotations themselves. M is set by how aggressively the two factorizations are truncated, α hardly depends on truncation at all, and β grows only as a logarithm. That structure explains most of what the tables show, as the next sections trace.",
      ],
    },
    {
      heading: "Two factorizations traced on a six-orbital toy tensor",
      body: [
        "To see what the truncation does, this page builds a small tensor with the same symmetry as real electron-repulsion integrals. With N = 6 orbitals the index pairs (p, q) give a 36 × 36 matrix W whose entry in row pq and column rs is V_pqrs. The toy W is a weighted sum of 21 outer products of random symmetric 6 × 6 matrices, with weights falling as e^(−r/3), so it is positive semidefinite and has at most 21 nonzero eigenvalues, the number of symmetric index pairs, 6 × 7/2. These choices are illustrations, not chemistry.",
        "Step 1, the first factorization: diagonalise W. Its 21 nonzero eigenvalues run from 24.59 down to 3.9 × 10⁻⁸. Each eigenvector, folded back into a 6 × 6 matrix and scaled by the square root of its eigenvalue, is one factor L^(r), and W is exactly the sum of their outer products. Step 2, the incoherent cut used by the paper: drop the smallest eigenvalues for as long as the square root of the sum of their squares stays at or below a threshold ε. For ε = 0.01 the eleven smallest go, their combined size is 0.0089, and adding the next one (0.0212) would break the bound, so R = 10 factors remain.",
        "Step 3, the second factorization: diagonalise each kept 6 × 6 factor and drop its small eigenvalues by the same rule, after scaling them by the factor’s Schatten norm so that each dropped piece is measured by roughly its effect on the Hamiltonian. Step 4: count the kept eigenvectors, rebuild the tensor, and compare. The listing below does all four steps for five thresholds.",
      ],
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Toy tensor built for this page; error is the largest singular value of W minus its truncated version, and the last five lines are the printed output.",
        lines: [
          "import numpy as np",
          "rng = np.random.default_rng(7); N = 6",
          "sym = lambda A: (A + A.T) / 2",
          "W = sum(np.outer(L, L) for L in [np.exp(-r/3) * sym(rng.normal(size=(N, N))) for r in range(21)])",
          "w, U = np.linalg.eigh(W); w, U = w[::-1], U[:, ::-1]    # first factorisation",
          "def cut(v, eps):                                        # incoherent rule",
          "    keep, s = np.ones(len(v), bool), 0.0",
          "    for i in np.argsort(np.abs(v)):",
          "        if s + v[i]**2 > eps**2: break",
          "        s += v[i]**2; keep[i] = False",
          "    return keep",
          "for eps in (1e-6, 1e-3, 1e-2, 1e-1, 3e-1):",
          "    R = int(cut(w[:21], eps).sum()); Wt, M, a = 0 * W, 0, 0.0",
          "    for k in range(R):                                  # second factorisation",
          "        lam, v = np.linalg.eigh(np.sqrt(w[k]) * U[:, k].reshape(N, N))",
          "        kp = cut(np.abs(lam).sum() * lam, eps); Lt = (v[:, kp] * lam[kp]) @ v[:, kp].T",
          "        Wt += np.outer(Lt, Lt); M += int(kp.sum()); a += 0.25 * np.abs(lam[kp]).sum()**2",
          "    print(f'eps={eps:.0e} R={R:2d} M={M:3d} error={np.linalg.norm(W - Wt, 2):.4f} alpha={a:.2f}')",
          "# output:",
          "eps=1e-06 R=20 M=117 error=0.0000 alpha=42.65",
          "eps=1e-03 R=14 M= 77 error=0.0006 alpha=42.65",
          "eps=1e-02 R=10 M= 54 error=0.0074 alpha=42.62",
          "eps=1e-01 R= 8 M= 42 error=0.0513 alpha=42.48",
          "eps=3e-01 R= 6 M= 28 error=0.2666 alpha=41.60",
        ],
      },
      after: [
        "In the listing, sym() makes a matrix symmetric and cut() applies the incoherent rule. Two patterns carry over to the real molecules. First, the term count falls fast: from N⁴ = 1,296 tensor entries to at most 21 × 6 = 126 eigenvectors untruncated, and then to 28 at the loosest threshold, more than four times fewer than the 117 kept at ε = 10⁻⁶. Second, α barely moves, from 42.65 to 41.60, a drop of 2.5 percent, because α is dominated by the few largest factors that every threshold keeps. Cost per walk step tracks M; the number of walk steps tracks α. Truncation therefore buys cheaper steps but almost no reduction in their number.",
      ],
    },
    {
      heading: "Rebuilding Table I from Equations 19 and 20",
      body: [
        "The paper prints R, M and α for each structure, which is enough to re-derive its Toffoli and qubit counts. Take the transition state II-III: N = 65 orbitals, M = 38,122 and α = 416.0 Hartree. With ΔE = 1 mHartree, ΔW = 0.1 × 0.001/416.0 = 2.40 × 10⁻⁷, log₂(65/ΔW) = 28.01, and β = ⌈5.652 + 28.01⌉ = 34 bits.",
        "With λ = 3 the four terms of Equation 19 are 2 × 38,122/4 = 19,061, then 2 × 3 × 65 × 34 = 13,260, then 8 × 65 × 34 = 17,680, then 4 × 65 = 260, for 50,261 Toffolis per walk step; λ = 3 is the integer that minimises this sum for every structure in the table. For the number of steps this page uses the phase-estimation error of 0.0009 Hartree that Lee and co-authors (2021) say von Burg and co-authors allowed, leaving the rest of the 1 mHartree budget for truncation: π × 416.0/(2 × 0.0009) = 726,057 steps. The product is 3.65 × 10¹⁰ Toffolis against the paper’s 3.7 × 10¹⁰, and Equation 20 gives 65 × 34 × 4 + 130 = 8,970 qubits against the paper’s 8,900. Repeating with λ = 1 gives 4.39 × 10¹⁰ Toffolis and 4,550 qubits against the fewer-qubit column’s 4.5 × 10¹⁰ and 4,400.",
        "The table repeats this for all eight structures. That λ = 1 and λ = 3 reproduce the two columns is this page’s inference from the match; the paper describes the two columns only as the fewer-qubit and fewer-Toffoli settings. The small gaps (re-derived Toffolis slightly low, qubits slightly high) are what dropping the lower-order terms and rounding would produce.",
      ],
      table: {
        caption: "Paper’s Table I values (R, M, α and the reported counts) beside counts re-derived for this page from Equations 19 and 20 with the stated β, ΔE = 0.9 mHartree for the step count, and λ = 3 or λ = 1. Computed for this page.",
        headers: ["Structure", "N", "M", "α (Ha)", "β", "Toffolis, λ = 3 (re-derived / reported)", "Qubits, λ = 3 (re-derived / reported)", "Toffolis, λ = 1 (re-derived / reported)"],
        rows: [
          ["I", "52", "23,566", "177.3", "33", "1.11 / 1.1 × 10¹⁰", "6,968 / 6,900", "1.27 / 1.3 × 10¹⁰"],
          ["II", "62", "33,629", "374.4", "34", "3.04 / 3.1 × 10¹⁰", "8,556 / 8,400", "3.59 / 3.6 × 10¹⁰"],
          ["II-III", "65", "38,122", "416.0", "34", "3.65 / 3.7 × 10¹⁰", "8,970 / 8,900", "4.39 / 4.5 × 10¹⁰"],
          ["V", "60", "29,319", "371.1", "34", "2.81 / 2.9 × 10¹⁰", "8,280 / 8,200", "3.24 / 3.3 × 10¹⁰"],
          ["VIII", "65", "39,088", "425.7", "34", "3.77 / 3.8 × 10¹⁰", "8,970 / 8,900", "4.57 / 4.6 × 10¹⁰"],
          ["VIII-IX", "59", "29,286", "384.4", "34", "2.88 / 2.9 × 10¹⁰", "8,142 / 8,000", "3.33 / 3.4 × 10¹⁰"],
          ["IX", "62", "28,945", "396.6", "34", "3.06 / 3.1 × 10¹⁰", "8,556 / 8,400", "3.48 / 3.5 × 10¹⁰"],
          ["XVIII", "56", "29,594", "293.5", "33", "2.09 / 2.1 × 10¹⁰", "7,504 / 7,400", "2.47 / 2.5 × 10¹⁰"],
        ],
      },
      after: [
        "One more pattern is visible. Structure I needs the fewest gates not because it has the fewest orbitals (52 against 56 for XVIII) but because its α, 177.3 Hartree, is far below the others. Since the step count is proportional to α, the spread in α from 177 to 426 Hartree explains most of the factor of 3.5 between the cheapest and the dearest structure.",
      ],
    },
    {
      heading: "What the FeMoco threshold scan shows",
      body: [
        "For the 54-orbital FeMoco Hamiltonian the paper scans the incoherent threshold. At 1 mHartree it keeps R = 567 factors and M = 2.4 × 10⁴ eigenvectors, with α = 300.5 Hartree and 2.3 × 10¹⁰ Toffolis. At 100 mHartree R falls to 178 and M to 4.2 × 10³, almost six times fewer, but α falls only to 295.8 Hartree, 1.6 percent lower, and the Toffoli count only halves, to 1.16 × 10¹⁰. The 73 mHartree row, with R = 200, was chosen to match the rank Berry and co-authors had used and gives 1.22 × 10¹⁰ Toffolis; the paper marks it as optimistic. This is the toy tensor’s lesson on a real molecule.",
        "The average number of eigenvectors kept per factor, M/R, also falls with the threshold, from 42.3 at 1 mHartree to 23.6 at 100 mHartree (computed for this page), out of a maximum of 54. So the second factorization does real work: even at the tight threshold about a fifth of each factor’s eigenvalues are dropped. Feeding the 1 and 73 mHartree rows through Equation 19 with λ = 1, the value consistent with the reported 3,600 qubits, gives 2.2 × 10¹⁰ and 1.2 × 10¹⁰ Toffolis (computed for this page), close to the printed values.",
      ],
      table: {
        caption: "FeMoco (54 orbitals) and the ruthenium structures beside later estimates. Logical qubits and Toffolis as reported by each source; methods and Hamiltonians differ, so compare with care. Caesura and co-authors count memory qubits only.",
        headers: ["System (orbitals)", "Method", "Source", "Logical qubits", "Toffolis"],
        rows: [
          ["Ru structure I (52)", "Double factorization, fewer Toffolis", "von Burg et al. 2021", "6,900", "1.1 × 10¹⁰"],
          ["Ru structure VIII (65)", "Double factorization, fewer Toffolis", "von Burg et al. 2021", "8,900", "3.8 × 10¹⁰"],
          ["FeMoco (54)", "Trotter steps", "Reiher et al. 2017, as listed by von Burg et al.", "142", "1.5 × 10¹⁴"],
          ["FeMoco (54)", "Qubitization, unfactorized", "Berry et al. 2019, as listed by von Burg et al.", "5,100", "2.3 × 10¹¹"],
          ["FeMoco (54)", "Qubitization, single-factorized", "Berry et al. 2019, as listed by von Burg et al.", "3,000", "1.2 × 10¹²"],
          ["FeMoco (54)", "Double factorization, 1 mHartree", "von Burg et al. 2021", "3,600", "2.3 × 10¹⁰"],
          ["FeMoco (54)", "Double factorization, re-costed", "Lee et al. 2021", "3,725", "1.0 × 10¹⁰"],
          ["FeMoco (54)", "Tensor hypercontraction", "Lee et al. 2021", "2,142", "5.3 × 10⁹"],
          ["FeMoco (54)", "Symmetry-compressed double factorization", "Rocca et al. 2024", "3,722", "2.4 × 10⁹"],
          ["FeMoco (76, Li Hamiltonian)", "Double factorization, re-costed", "Lee et al. 2021", "6,404", "6.4 × 10¹⁰"],
          ["P450 Cpd I (58)", "Double factorization", "Rocca et al. 2024", "4,922", "1.9 × 10¹⁰"],
          ["P450 Cpd I (58)", "Symmetry-compressed double factorization", "Rocca et al. 2024", "2,596", "3.8 × 10⁹"],
          ["P450 Cpd I (58)", "BLISS tensor hypercontraction", "Caesura et al. 2025", "999 (memory)", "1.7 × 10⁹"],
        ],
      },
      after: [
        "Two readings follow. The ruthenium structures cost about the same as FeMoco, between half and twice its 1 mHartree count, so the catalyst is a comparable target rather than an easier one. And the double-factorization rows for FeMoco differ by a factor of 2.3 between the original paper and Lee and co-authors’ re-costing, which is a reminder that a single method can carry several numbers depending on truncation rule and error budget.",
      ],
    },
    {
      heading: "How much the gate-time assumption moves the runtime",
      body: [
        "The paper takes 10 µs per logical Toffoli as a mid-term figure and quotes a range of 10 µs to 10 ms for surface-code Toffolis depending on architecture, against the 100 ns that Reiher and co-authors had assumed in 2017 and that this paper calls a long-term goal. At 10 µs, the fewer-Toffoli column of Table I means 31 hours for structure I, 103 hours for II-III and 106 hours for VIII, and about 26 days for all eight structures in sequence (computed for this page). At 100 ns, 10¹⁰ Toffolis would take about 17 minutes; at 10 ms, about 3.2 years. These conversions ignore repetitions of phase estimation.",
        "Later papers made the physical layer explicit. The table collects runtimes and physical-qubit counts that later papers report for comparable chemistry problems, each under its own hardware model.",
      ],
      table: {
        caption: "Physical-layer estimates as reported by each source. The Beverland rows are their quantum-chemistry case (a ruthenium complex labelled XVIII, double-factorized qubitization, 1 mHartree), with qubit parameters given as gate time and physical error rate.",
        headers: ["Source", "Problem", "Hardware assumption", "Physical qubits", "Runtime"],
        rows: [
          ["von Burg et al. 2021", "One Ru structure, about 10¹⁰ Toffolis", "10 µs per logical Toffoli", "millions (hundreds to thousands per logical qubit)", "about 28 hours per 10¹⁰ Toffolis"],
          ["Lee et al. 2021", "FeMoco (54), tensor hypercontraction", "1 µs cycle, 0.1% gate error", "about 4 million", "under 4 days"],
          ["Goings et al. 2022", "P450 Cpd I (58), tensor hypercontraction", "0.1% physical error, four Toffoli factories", "about 4.6 million", "73 hours"],
          ["Beverland et al. 2022", "Ru complex XVIII", "(µs, 10⁻³)", "6.4 million", "260 years"],
          ["Beverland et al. 2022", "Ru complex XVIII", "(µs, 10⁻⁴)", "1.6 million", "130 years"],
          ["Beverland et al. 2022", "Ru complex XVIII", "(ns, 10⁻³)", "6.9 million", "2.0 months"],
          ["Beverland et al. 2022", "Ru complex XVIII", "(ns, 10⁻⁴)", "1.9 million", "1.0 month"],
        ],
      },
      after: [
        "The Beverland rows span a factor of about 1,560 in runtime between the slowest and the fastest gate-based settings (260 years against 2 months, computed for this page), for one and the same logical circuit. Their logical inputs, 2,740 logical qubits and 5.4 × 10¹¹ T states, are not the same as Table I’s XVIII row, so their compilation or settings differ from the paper’s; the comparison that holds is the spread across hardware, not the absolute values.",
      ],
    },
    {
      heading: "What later papers kept, changed and replaced",
      body: [
        "The paper’s lasting pieces are the double-factorized block encoding and the decision to cost a whole catalytic cycle. The algorithm entered open-source tools: PennyLane’s DoubleFactorization resource class cites Equations 15 to 17 of the Physical Review Research version for the Hamiltonian’s 1-norm while following Lee and co-authors for the gate and qubit costs. Several numbers and choices were revised.",
      ],
      bullets: [
        "Lee and co-authors (2021) write that the published algorithm had some errors, which their Appendix C corrects, and that they used a tighter truncation criterion and a phase-estimation error of 0.001 Hartree. Their re-costed FeMoco count, 1.0 × 10¹⁰ Toffolis, is the figure most later tables use for double factorization.",
        "The same paper’s tensor hypercontraction roughly halved the count on both FeMoco Hamiltonians (5.3 × 10⁹ against 1.0 × 10¹⁰ on the 54-orbital one, 3.2 × 10¹⁰ against 6.4 × 10¹⁰ on the 76-orbital one) with fewer logical qubits.",
        "Goings and co-authors (2022) fitted the growth of cost with active-space size for cytochrome P450 and report about N^3.0 Toffolis and N^1.3 logical qubits for double factorization, against N^2.5 and N^0.8 for tensor hypercontraction. That is close to the N^3.25 this paper reports for structure XVIII.",
        "Rocca and co-authors (2024) shifted the factorization to exploit symmetries and report α falling from 295.3 to 78.0 Hartree for FeMoco at the same rank, with Toffolis falling from 1.0 × 10¹⁰ to 2.4 × 10⁹; they state that this is under half the tensor-hypercontraction count.",
        "Caesura and co-authors (2025, revised 2026) report 1.7 × 10⁹ Toffolis and 999 memory qubits for the 58-orbital P450 model with a BLISS-modified tensor hypercontraction, more than eleven times below the 1.9 × 10¹⁰ that Rocca and co-authors list for plain double factorization on the same model (ratio computed for this page).",
      ],
    },
    {
      heading: "Misreadings to avoid",
      body: [
        "Because the paper is often cited in one sentence, a few claims get attached to it that it does not make.",
      ],
      bullets: [
        "It did not run anything on a quantum computer. All numbers are estimates from formulas and classical calculations of the integrals.",
        "It does not say that 4,000 qubits are enough. It says 4,000 logical qubits, each needing hundreds to thousands of physical qubits.",
        "The improvement of more than ten times is relative to earlier qubitized methods for FeMoco, not relative to classical chemistry, and not a demonstrated speed-up.",
        "The few-day runtimes assume a 10 µs logical Toffoli and a single phase-estimation run. Neither is guaranteed: the paper itself gives 10 ms as the slow end, and a run succeeds with a probability equal to the trial state’s squared overlap.",
        "It does not show that DMRG fails on these active spaces. It uses DMRG to obtain its reference data and overlaps, and it does not compare runtimes against a converged classical calculation.",
        "The 1.5 × 10¹⁴ figure for the 2017 FeMoco estimate appears in the paper’s comparison table as Toffolis, while its text quotes 6.0 × 10¹⁴ T gates for the same original estimate. The two are different gate counts and should not be mixed.",
      ],
    },
    {
      heading: "Open questions the paper leaves, with numbers",
      body: [
        "The first open question is dynamical correlation. The authors fit the cost of structure XVIII as roughly N^3.25 up to 250 orbitals. As an illustration only, applying that exponent to the 56-orbital row (2.5 × 10¹⁰ Toffolis, fewer-qubit setting) gives the counts in the table; these are not the paper’s values, and later methods have lower prefactors and exponents.",
        "The second is state preparation. The squared overlaps of 0.807 to 0.889 mean that a single phase-estimation run lands on the ground state with that probability. For structure IX, about 1.24 runs are needed on average and 2.8 runs give a 99 percent chance of at least one success (computed for this page), a modest overhead. Whether overlaps stay that high in 250-orbital spaces is not shown. The third is the classical baseline: the paper aims at exact active-space energies, but Lee and co-authors (2023) later argued that classical heuristics often reach chemically useful accuracy on such problems, so whether this catalyst is a case where the quantum route is needed remains an open, problem-specific question.",
      ],
      table: {
        caption: "Illustration computed for this page: the paper’s fitted N^3.25 scaling applied to its 56-orbital structure XVIII row, with runtimes at the paper’s 10 µs per Toffoli. Not reported values.",
        headers: ["Active orbitals N", "Factor (N/56)^3.25", "Toffolis", "Runtime at 10 µs"],
        rows: [
          ["56", "1.00", "2.5 × 10¹⁰", "about 2.9 days"],
          ["100", "6.58", "1.6 × 10¹¹", "about 19 days"],
          ["150", "24.6", "6.2 × 10¹¹", "about 71 days"],
          ["250", "129", "3.2 × 10¹²", "about 374 days"],
        ],
      },
    },
  ],
  refs: [
    {
      title: "Quantum computing enhanced computational catalysis (arXiv abstract page)",
      url: "https://arxiv.org/abs/2007.14460",
      publisher: "V. von Burg, G. H. Low, T. Häner, D. S. Steiger, M. Reiher, M. Roetteler, M. Troyer, arXiv:2007.14460; DOI 10.1103/PhysRevResearch.3.033055",
      note: "Opened 29 December 2026. Checked the title, the seven authors, submission on 28 July 2020 and version 2 dated 3 March 2021, the DOI for Physical Review Research 3, 033055, and the abstract’s claims: a ruthenium catalyst for CO₂ to methanol, new double-factorized algorithms, more than an order of magnitude lower cost than earlier methods.",
    },
    {
      title: "Quantum computing enhanced computational catalysis (full text)",
      url: "https://arxiv.org/pdf/2007.14460",
      publisher: "arXiv full text, version 2",
      note: "Opened 29 December 2026. Full text: checked affiliations (ETH Zürich and Microsoft Quantum), Table I (R, M, α, qubits and Toffolis for eight structures), Equations 1, 16, 19 and 20 and the β formula, the incoherent threshold of 1 mHartree, the FeMoco comparison and threshold tables, the 10 µs and 10 ms Toffoli times and 28 hours per 10¹⁰ Toffolis, the DFT spread of more than 50 kJ/mol, Table IV overlaps 0.807 to 0.889, the N^3.25 scaling, and the software used.",
    },
    {
      title: "Elucidating reaction mechanisms on quantum computers",
      url: "https://arxiv.org/abs/1605.03590",
      publisher: "M. Reiher, N. Wiebe, K. M. Svore, D. Wecker, M. Troyer, arXiv:1605.03590; DOI 10.1073/pnas.1619152114",
      note: "Opened 29 December 2026. Abstract page: checked title, authors, 2016 submission, the PNAS DOI and nitrogenase as the example. Its FeMoco cost figures are quoted on this page as listed by von Burg and co-authors.",
    },
    {
      title: "Low rank representations for quantum simulation of electronic structure",
      url: "https://arxiv.org/abs/1808.02625",
      publisher: "M. Motta, E. Ye, J. R. McClean, Z. Li, A. J. Minnich, R. Babbush, G. K.-L. Chan, npj Quantum Information 7, 83 (2021)",
      note: "Opened 29 December 2026. Abstract page: checked the two-step low-rank factorization with truncation, the Trotter-step scaling claims, the application to iron-sulfur clusters and the journal reference.",
    },
    {
      title: "Qubitization of arbitrary basis quantum chemistry leveraging sparsity and low rank factorization",
      url: "https://arxiv.org/abs/1902.02134",
      publisher: "D. W. Berry, C. Gidney, M. Motta, J. R. McClean, R. Babbush, Quantum 3, 208 (2019)",
      note: "Opened 29 December 2026. Abstract page: checked title, authors, the DOI 10.22331/q-2019-12-02-208, the Õ(N^(3/2)λ) T complexity and the claimed reduction in surface-code spacetime volume for FeMoco.",
    },
    {
      title: "Even more efficient quantum computations of chemistry through tensor hypercontraction",
      url: "https://arxiv.org/pdf/2011.03494",
      publisher: "J. Lee, D. W. Berry, C. Gidney, W. J. Huggins, J. R. McClean, N. Wiebe, R. Babbush, PRX Quantum 2, 030305 (2021)",
      note: "Opened 29 December 2026. Full text and abstract page: checked Table III (single, double and tensor-hypercontraction qubits and Toffolis for the 54- and 76-orbital FeMoco Hamiltonians), the statement that von Burg et al.’s algorithm had errors corrected in Appendix C, the tighter truncation criterion, the 0.0009 Hartree phase-estimation error in the original and 0.001 in the re-costing, and about 4 million physical qubits and under 4 days.",
    },
    {
      title: "Reliably assessing the electronic structure of cytochrome P450 on today’s classical computers and tomorrow’s quantum computers",
      url: "https://arxiv.org/pdf/2202.01244",
      publisher: "J. J. Goings, A. White, J. Lee, C. S. Tautermann, M. Degroote, C. Gidney, T. Shiozaki, R. Babbush, N. C. Rubin, PNAS (2022), DOI 10.1073/pnas.2203533119",
      note: "Opened 29 December 2026. Full text: checked the comparison of single, double and tensor-hypercontraction factorizations, the fitted scalings (N^3.0 and N^1.3 for double factorization, N^2.5 and N^0.8 for tensor hypercontraction), and about 4.6 million physical qubits and 73 hours at 0.1 percent error with four factories.",
    },
    {
      title: "Assessing requirements to scale to practical quantum advantage",
      url: "https://arxiv.org/pdf/2211.07629",
      publisher: "M. E. Beverland, P. Murali, M. Troyer, K. M. Svore, T. Hoefler, V. Kliuchnikov, G. H. Low, M. Soeken, A. Sundaram, A. Vaschillo, arXiv:2211.07629 (2022)",
      note: "Opened 29 December 2026. Full text: checked the three applications, the chemistry case (ruthenium complex XVIII, double-factorized qubitization, 1 mHartree), 2,740 logical qubits and 5.4 × 10¹¹ T states in Table I, and the gate-based rows of Table IV (6.4M qubits and 260 years to 1.9M qubits and 1.0 month).",
    },
    {
      title: "Reducing the runtime of fault-tolerant quantum simulations in chemistry through symmetry-compressed double factorization",
      url: "https://arxiv.org/pdf/2403.03502",
      publisher: "D. Rocca, C. L. Cortes, J. Gonthier, P. J. Ollitrault, R. M. Parrish, G.-L. Anselmetti, M. Degroote, N. Moll, R. Santagati, M. Streif, DOI 10.1021/acs.jctc.4c00352 (2024)",
      note: "Opened 29 December 2026. Full text: checked Table 2 (FeMoco: double factorization 295.3 Ha and 1.0 × 10¹⁰ Toffolis, symmetry-compressed 78.0 Ha and 2.4 × 10⁹, tensor hypercontraction 5.3 × 10⁹), Table 3 (P450: 4,922 qubits and 1.9 × 10¹⁰, symmetry-compressed 2,596 and 3.8 × 10⁹), and the claim of under half the tensor-hypercontraction count.",
    },
    {
      title: "Faster quantum chemistry simulations on a quantum computer with improved tensor factorization and active volume compilation",
      url: "https://arxiv.org/pdf/2501.06165",
      publisher: "A. Caesura, C. L. Cortes, W. Pol, S. Sim, M. Steudtner and others (PsiQuantum and Boehringer Ingelheim), arXiv:2501.06165, DOI 10.1103/yngp-5fpm",
      note: "Opened 29 December 2026. Full text and abstract page: checked submission on 10 January 2025 and version 3 of 30 July 2026, and Table II for the 58-orbital P450 model (double factorization 4,922 qubits and 1.9 × 10¹⁰ Toffolis, BLISS tensor hypercontraction 999 memory qubits and 1.7 × 10⁹).",
    },
    {
      title: "Is there evidence for exponential quantum advantage in quantum chemistry?",
      url: "https://arxiv.org/abs/2208.02199",
      publisher: "S. Lee, J. Lee, H. Zhai and 15 others, Nature Communications 14, 1952 (2023)",
      note: "Opened 29 December 2026. Abstract page: checked authors, journal reference and DOI, and the conclusion that evidence for exponential advantage in ground-state energy estimation has not been found across chemical space.",
    },
    {
      title: "Source code for pennylane.resource.second_quantization",
      url: "https://docs.pennylane.ai/en/stable/_modules/pennylane/resource/second_quantization.html",
      publisher: "PennyLane documentation (Xanadu)",
      note: "Opened 29 December 2026. Checked the DoubleFactorization class (qubits, Toffoli gates and 1-norm), its citation of Phys. Rev. Research 3, 033055 Equations 15 to 17 for the norm and of PRX Quantum 2, 030305 for gate and qubit costs, and its default error of 0.0016 Hartree.",
    },
  ],
};
