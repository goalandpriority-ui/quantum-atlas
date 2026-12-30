import type { DeepProfile } from "../deepTypes";

export const bravyiKitaevFermionicQuantumComputation2002Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The claim in one paragraph: two media, four simulation costs",
      body: [
        "Bravyi and Kitaev’s paper is a comparison of two kinds of hardware. One is the familiar qubit machine. The other is a machine whose cells are local fermionic modes, each either empty or holding one fermion, where the only allowed operations are those that keep the total number of fermions even or odd as it was. The paper proves that each can imitate the other and measures the cost both ways.",
        "The table below collects the four costs as the paper states them. All are per elementary gate and are given only up to constant factors; the paper does not count gates for any specific case. The symbol m is the number of fermionic modes (or qubits), and d is the largest number of neighbours of any site on a graph.",
      ],
      table: {
        caption: "Simulation costs stated by Bravyi and Kitaev (2000 preprint, Sections 3, 5 and 8). Scaling only; constants are not given in the paper.",
        headers: ["Direction", "Encoding", "Cost per gate", "Condition"],
        rows: [
          ["Fermions on qubits", "Standard: qubit j holds occupation nⱼ (Jordan–Wigner)", "O(m)", "Any parity-preserving gate on two modes"],
          ["Fermions on qubits", "Binary tree of partial parities", "O(log m)", "Any parity-preserving gate on two modes"],
          ["Fermions on qubits", "One qubit per edge of the interaction graph", "O(d), constant if d is bounded", "Gates only between neighbouring modes; even-parity states only"],
          ["Qubits on fermions", "Standard identification", "O(m)", "Any two-qubit gate"],
          ["Qubits on fermions", "Two modes per qubit, |0⟩ ↦ |00⟩, |1⟩ ↦ |11⟩", "Constant", "Any two-qubit gate"],
        ],
      },
      after: [
        "Polynomial equivalence follows at once. What the paper adds is the size of the gap. It shows that the O(m) overhead of the straightforward method, the bound Abrams and Lloyd had established in 1997 and which the paper cites, is not forced on us.",
      ],
    },
    {
      heading: "Where the sign hides: the swap defect",
      body: [
        "The paper reduces all fermionic non-locality to one gate. Take two neighbouring modes stored in two qubits. Swapping the qubits moves the occupations but not the sign: a fermionic swap must give a factor −1 when both modes are occupied, because moving one fermion past another reorders two anticommuting operators. Bravyi and Kitaev call the missing factor the swap defect and identify it as a controlled-Z gate. A fermionic swap is a qubit swap followed by a controlled-Z.",
        "We checked this for two modes with the Jordan–Wigner operators a₀ and a₁ written as 4 × 4 matrices. The product SWAP · CZ maps a₀ to a₁ and a₁ to a₀ under conjugation, as a fermionic swap must. The plain SWAP alone does not; the difference is exactly the −1 on the doubly occupied state |11⟩.",
        "This one gate explains the cost of the standard encoding. To apply a gate to modes j and k that are far apart, you move them next to each other by a chain of fermionic swaps. Each swap past an occupied mode contributes a sign, so the total sign depends on the parity of every mode in between. A qubit computer has to compute that parity, and with occupations stored one per qubit, the parity of the modes before j needs up to j qubits. The Jordan–Wigner Z string is this parity written as an operator.",
        "Read this way, the problem in Section 5 is a data-structure problem. You need two queries on a list of m bits, the value of bit j and the parity of all bits before j, and one update, flipping bit j. Storing the bits directly makes the parity query cost O(m). Storing all prefix parities makes the query cheap and the update cost O(m), since flipping bit j changes every later prefix. The authors’ answer stores parities of blocks whose sizes are powers of two, so that both queries and the update touch only O(log m) stored bits.",
      ],
    },
    {
      heading: "The binary-tree encoding, read off the paper’s eight-mode example",
      body: [
        "Write the mode index j as a binary string. The paper defines a partial order: s ⪯ j when s and j agree on all bits from some position l₀ upward and every bit of j below l₀ is 1. The stored bit xⱼ is the sum modulo two of all nₛ with s ⪯ j. If j ends in a run of k ones, xⱼ covers the block of 2ᵏ modes ending at j. For eight modes this gives the paper’s own list: the even-numbered bits store single occupations, x₁ = n₀ + n₁, x₅ = n₄ + n₅, x₃ = n₀ + n₁ + n₂ + n₃ and x₇ = n₀ + … + n₇.",
        "Two more index sets do the work. K(j) lists the stored bits to subtract from xⱼ to recover the single occupation nⱼ (the paper’s equation 20), and L(j) lists the stored bits whose sum is the prefix parity n₀ + … + nⱼ₋₁ (equation 21). We generated both sets from the paper’s bit-string rules and tested the two formulas on all 256 occupation patterns of eight modes; all 2,048 checks of each formula passed. The update column counts how many stored bits change when one occupation flips, which is what an X-type operation must touch.",
      ],
      table: {
        caption: "Index sets for m = 8, generated for this page from the definitions in Section 5 of the paper and checked on all 256 occupation patterns.",
        headers: ["Mode j (binary)", "Stored bit xⱼ covers modes", "Bits changed when nⱼ flips", "K(j), to recover nⱼ", "L(j), for the prefix parity"],
        rows: [
          ["0 (000)", "0", "x₀, x₁, x₃, x₇", "none", "none"],
          ["1 (001)", "0–1", "x₁, x₃, x₇", "x₀", "x₀"],
          ["2 (010)", "2", "x₂, x₃, x₇", "none", "x₁"],
          ["3 (011)", "0–3", "x₃, x₇", "x₁, x₂", "x₁, x₂"],
          ["4 (100)", "4", "x₄, x₅, x₇", "none", "x₃"],
          ["5 (101)", "4–5", "x₅, x₇", "x₄", "x₃, x₄"],
          ["6 (110)", "6", "x₆, x₇", "none", "x₃, x₅"],
          ["7 (111)", "0–7", "x₇", "x₃, x₅, x₆", "x₃, x₅, x₆"],
        ],
      },
      after: [
        "No column has more than four entries, which is log₂8 + 1. We repeated the count for larger powers of two from the same rules: the largest update set has 5 entries at 16 modes, 7 at 64 and 11 at 1,024, always log₂m + 1, while the largest K and L sets have log₂m entries. The same structure is known to computer scientists as a Fenwick tree; the paper does not use that name, and Havlíček, Troyer and Whitfield (2017) describe the transformation in terms of a classical data structure.",
      ],
    },
    {
      heading: "Worked example: adding one electron to an eight-mode state",
      body: [
        "Take eight modes with modes 0, 2, 3 and 5 occupied, so n = (1, 0, 1, 1, 0, 1, 0, 0), four fermions in all. The numbers are our choice, for illustration. Under Jordan–Wigner the eight qubits hold n itself. Under the binary-tree encoding they hold x: x₀ = 1, x₁ = 1 + 0 = 1, x₂ = 1, x₃ = 1 + 0 + 1 + 1 = 1 (mod 2), x₄ = 0, x₅ = 0 + 1 = 1, x₆ = 0 and x₇ = 4 = 0 (mod 2). So the stored string is x = (1, 1, 1, 1, 0, 1, 0, 0).",
        "Now apply the creation operator a₆†. The fermionic rule says the result picks up the sign (−1) raised to the number of occupied modes before 6, here 1 + 0 + 1 + 1 + 0 + 1 = 4, so the sign is +1. Jordan–Wigner finds this by reading six qubits through the string Z₀Z₁Z₂Z₃Z₄Z₅. The binary-tree encoding reads L(6) = {3, 5}: x₃ + x₅ = 1 + 1 = 0, the same parity from two qubits. The update set of mode 6 is {6, 7}, so the new stored string is (1, 1, 1, 1, 0, 1, 1, 1), which is exactly the encoding of the new occupation vector with n₆ = 1.",
        "Apply a₄† to the original state instead. The prefix parity is 1 + 0 + 1 + 1 = 3, odd, so the sign is −1. The binary-tree encoding reads L(4) = {3}, a single qubit with x₃ = 1, and gets the same −1; Jordan–Wigner reads four qubits. Three stored bits change, x₄, x₅ and x₇, giving (1, 1, 1, 1, 1, 0, 0, 1). We built both encodings of all eight creation operators as 256 × 256 matrices and applied them to this state: the signs and the output strings matched the hand calculation in both cases, and all 128 anticommutation relations held to machine precision in both encodings.",
        "The listing derives each Majorana’s binary-tree Pauli string from its Jordan–Wigner string: an X on qubit j becomes X on every stored bit containing nⱼ, and a Z pattern b becomes β⁻ᵀb, with β the matrix whose rows are the blocks above. Phases are dropped.",
      ],
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Prints each mode’s two Majorana strings, Jordan–Wigner on the left and binary tree on the right (qubit 0 first). The first two of sixteen output lines are shown at the end.",
        lines: [
          "import numpy as np",
          "m, t = 8, 3",
          "def below(s, j):  # paper's order s ⪯ j: equal high bits, low bits of j all 1",
          "    return any((s >> l) == (j >> l) and (j & ((1 << l) - 1)) == (1 << l) - 1",
          "               for l in range(t + 1))",
          "beta = np.array([[int(below(s, j)) for s in range(m)] for j in range(m)])",
          "inv = np.round(np.linalg.inv(beta)).astype(int) % 2      # beta⁻¹ over GF(2)",
          "def word(x, z):",
          "    return ''.join('IXZY'[a + 2 * b] for a, b in zip(x, z))",
          "for j in range(m):",
          "    e = np.eye(m, dtype=int)[j]",
          "    zs = np.r_[np.ones(j, int), np.zeros(m - j, int)]  # JW: X_j or Y_j, Z on modes < j",
          "    x_bk = beta @ e % 2                                # an X flip of n_j flips these x's",
          "    for z_jw in (zs, (zs + e) % 2):",
          "        z_bk = inv.T @ z_jw % 2                        # Z parts transform by beta⁻ᵀ",
          "        print(j, word(e, z_jw), '->', word(x_bk, z_bk))",
          "# output, first two lines:",
          "# 0 XIIIIIII -> XXIXIIIX",
          "# 0 YIIIIIII -> YXIXIIIX",
        ],
      },
      after: [
        "The last line of the full output is 7 ZZZZZZZY -> IIIIIIIY: the second Majorana of mode 7 becomes a single Y, because x₇ already holds the parity of everything. The first Majorana of every mode comes out with weight exactly 4 = log₂8 + 1, while Jordan–Wigner weights run from 1 to 8.",
      ],
    },
    {
      heading: "Counting Pauli weight from 8 to 128 modes",
      body: [
        "The cost of simulating a fermionic term on hardware grows with the number of qubits its Pauli strings touch, called the Pauli weight. We computed weights for three encodings: Jordan–Wigner, the binary-tree encoding of this paper, and the ternary-tree encoding of Jiang, Kalev, Mruczkiewicz and Neven (2020), for which the authors prove that every Majorana has weight ⌈log₃(2n + 1)⌉. For hopping terms aⱼ†aₖ + aₖ†aⱼ, which split into two Pauli strings, we take the heavier of the two and average over all pairs j < k. The hopping averages depend on the fixed mode order 0, 1, …, n − 1.",
      ],
      table: {
        caption: "Pauli weights computed for this page (NumPy 2.5.3, symplectic representation; the 8-mode values were also checked with full matrices). JW = Jordan–Wigner, BK = binary tree. Ternary-tree weights are the formula of Jiang et al. (2020).",
        headers: ["Modes n", "Mean Majorana weight JW", "Mean Majorana weight BK", "Largest Majorana weight BK", "Ternary tree, every Majorana", "Mean hopping weight JW", "Mean hopping weight BK", "Largest hopping weight JW / BK"],
        rows: [
          ["8", "4.50", "3.56", "4", "3", "4.00", "4.04", "8 / 5"],
          ["16", "8.50", "4.53", "5", "4", "6.67", "5.49", "16 / 7"],
          ["32", "16.50", "5.52", "6", "4", "12.00", "7.15", "32 / 9"],
          ["64", "32.50", "6.51", "7", "5", "22.67", "8.94", "64 / 11"],
          ["128", "64.50", "7.50", "8", "6", "44.00", "10.82", "128 / 13"],
        ],
      },
      after: [
        "Three things stand out. First, at eight modes the binary tree gives no advantage on the average hopping term: 4.04 against 4.00. Individual terms can be worse; the hop between modes 2 and 5 has weight 4 under Jordan–Wigner and 5 under the binary tree. The worst case still improves, from 8 to 5. Second, from 16 modes on, the averages separate quickly, and at 128 modes the mean hopping weight is about four times smaller. Third, the number operator nⱼ, a single Z under Jordan–Wigner, is no longer always weight one: in the binary tree its weight averages about 2 and reaches log₂n + 1 for the last mode.",
        "This lines up with what Tranter, Love, Mintert and Coveney reported in 2018 from real molecular Hamiltonians: Bravyi–Kitaev is reliably shorter from about 30 spin orbitals, with up to about 25 per cent fewer unoptimised gates per Trotter step at about 50 spin orbitals, and 30 to 40 per cent fewer for circuits above about 10⁷ gates once cancellations are applied. They estimate the crossover at about 32 spin orbitals. Those are the authors’ reported values for their 86 systems and their gate model; our table counts Pauli weight only, not gates.",
      ],
    },
    {
      heading: "Gates, Majoranas and why quadratic is not enough",
      body: [
        "Section 4 of the paper turns the question of universal fermionic gates into one about qubits. Because fermionic gates match parity-preserving qubit gates up to swap defects, it is enough to find a universal set of parity-preserving qubit gates. The construction keeps an extra qubit that tracks parity, plus an ancilla trick. Translated back, their universal list contains a phase on one occupied mode, two-mode gates that are exponentials of quadratic expressions, and one quartic gate, the interaction exp(iπ n₀n₁).",
        "Section 6 says the same thing in Majorana language. Each mode k has two Majoranas, c₂ₖ = aₖ + aₖ† and c₂ₖ₊₁ = −i(aₖ − aₖ†) in a common convention, and the paper’s universal set is exp(π/8 c₀c₁) together with exp(iπ/4 c₀c₁c₂c₃). We checked what these are in qubit language for two modes under Jordan–Wigner. The product c₀c₁ equals iZ₀, so exp(π/8 c₀c₁) = exp(iπ/8 Z₀), a phase gate that puts a relative phase e^(−iπ/4) on |1⟩: up to a global phase, the inverse of the T gate (the T gate itself with the opposite sign convention), a non-Clifford gate. The product c₀c₁c₂c₃ equals −Z₀Z₁, so the quartic gate is exp(−iπ/4 Z₀Z₁), which becomes a controlled-Z after single-qubit Z rotations. A non-Clifford phase and an entangling gate: a familiar pair.",
        "The paper also explains why the quartic gate cannot be dropped. Any gate built from operators on at most three Majoranas transforms the Majoranas linearly among themselves, cⱼ ↦ Σ βⱼₖcₖ with β a rotation matrix in SO(m). For n modes there are 2n Majoranas, so that group has dimension n(2n − 1), while the parity-preserving unitaries on n modes form a group of dimension 2 · 4ⁿ⁻¹. For four modes that is 28 against 128, and the gap grows exponentially, so these quadratic, or Gaussian, operations reach only a thin slice of what is needed.",
        "Section 7 offers a route around the hard quartic unitary: measure the four-Majorana product instead. With a pair of ancilla Majoranas prepared in a known state, two measurements of Majorana products, each outcome pattern occurring with probability 1/4, and a correction that depends on the outcomes, the protocol applies exp(iπ/4 c₀c₁c₂c₃) exactly and leaves the ancilla as it was. This is an early instance of applying gates by measuring parities, an idea that recurs in proposals for Majorana-based qubits.",
      ],
    },
    {
      heading: "The edge encoding on a graph, and what later local mappings changed",
      body: [
        "For fermions that hop only between neighbours on a graph, Section 8 places one qubit on each edge rather than on each vertex. It works with two kinds of even fermionic operators: Bₖ = −i c₂ₖc₂ₖ₊₁ on each vertex, which is the parity of mode k, and Aⱼₖ = −i c₂ⱼc₂ₖ on each edge, a hopping-like term. Their qubit images are built from Pauli operators on the edges touching the vertices involved: the vertex parity becomes a product of Z on its edges, and the edge operator becomes an X on its own edge times Z operators on some neighbouring edges fixed by an ordering. Any product of edge operators around a closed loop is the identity in fermionic language, so its qubit image is imposed as a stabilizer.",
        "We tried the smallest loop: four modes on a square, with four edges and therefore four qubits. Building the paper’s equation 35 operators as 16 × 16 matrices, edge operators sharing a vertex anticommuted, those sharing none commuted, and each Aⱼₖ anticommuted with Bⱼ and Bₖ and commuted with the other two. The loop operator is Hermitian, squares to the identity and commutes with every A and B. Its +1 eigenspace has dimension 8 = 2³, matching the paper’s count 2^(m−1) for the even-parity sector of m = 4 modes. The square is special in one way: the number of edges equals the number of vertices. On larger lattices the edge encoding needs more qubits than modes.",
      ],
      table: {
        caption: "Local encodings of an L × L square lattice of spinless modes. Qubit counts, ratios and largest hopping weights as listed in Table I of Derby and Klassen (2021); the last two columns are computed for this page from their qubit formulas.",
        headers: ["Mapping (as named by Derby and Klassen)", "Qubits", "Qubits per mode, large L", "Largest hopping weight", "Encoded sector", "Qubits per mode at L = 4", "Qubits per mode at L = 10"],
        rows: [
          ["Verstraete–Cirac / Whitfield et al.", "2L²", "2", "4", "Full", "2.00", "2.00"],
          ["Bravyi–Kitaev (one qubit per edge)", "2L(L − 1)", "2 − 2/L", "6", "Even", "1.50", "1.80"],
          ["Superfast variant they cite", "3L²", "3", "4", "Even", "3.00", "3.00"],
          ["Steudtner–Wehner", "2L² − L", "2 − 1/L", "5", "Full", "1.75", "1.90"],
          ["Compact (Derby–Klassen, even faces)", "1.5L² − L", "1.5 − 2/L", "3", "Full", "1.25", "1.40"],
        ],
      },
      after: [
        "The row with 2L(L − 1) qubits is the edge construction of the 2002 paper: a square lattice of L × L sites has exactly 2L(L − 1) edges. Derby and Klassen describe their own mapping as using fewer than 1.5 qubits per mode with hopping terms of weight at most 3. Verstraete and Cirac (2005) had shown that auxiliary Majorana modes make local fermionic problems local on spins in any dimension, and Setia and Whitfield (2018) implemented the superfast encoding for molecules in OpenFermion. Molecules are the hard case: every orbital interacts with every other, so d is not bounded.",
      ],
    },
    {
      heading: "From a paper about hardware to a standard chemistry tool",
      body: [
        "Seeley, Richard and Love state in 2012 that Bravyi and Kitaev were concerned with the power of fermions as hardware for a quantum computer rather than with simulating fermions on qubits. Their paper turned Section 5 into a recipe for chemists: a matrix β that maps occupation vectors to stored bits, built recursively, and explicit qubit forms of the creation and annihilation operators. They describe the original construction as having an elegant binary grouping structure. Their H₂ gate counts are discussed in the lesson Quantum Simulation Deep Dive and in the summary of their paper.",
        "The first hardware use followed quickly. O’Malley and colleagues, in the 2016 Google experiment on molecular hydrogen with superconducting qubits, represented the minimal-basis Hamiltonian on four qubits with the Bravyi–Kitaev transformation. They note that, starting from the Hartree–Fock state, the Hamiltonian never flips qubits 1 and 3, which let them run the variational eigensolver on two qubits and phase estimation on three.",
        "For a wider view of where fermion-to-qubit mappings sit in a full chemistry calculation, McArdle, Endo, Aspuru-Guzik, Benjamin and Yuan’s 2020 review in Reviews of Modern Physics explains how chemical problems are mapped onto quantum computers, with an emphasis on near-term methods; it is summarised separately on this site.",
      ],
    },
    {
      heading: "What the paper is often taken to say, and what is still open",
      body: [
        "The paper is cited mainly for one encoding, so its claims often get stretched. Common readings, set against the text:",
      ],
      bullets: [
        "“Bravyi–Kitaev is always cheaper than Jordan–Wigner.” The paper proves O(log m) against O(m) per gate. At small sizes the averages can be equal or slightly worse: 4.04 against 4.00 for eight-mode hopping terms in our count.",
        "“The paper introduced the β matrix used in chemistry codes.” The paper defines the encoding through a partial order on binary strings and an eight-mode example; the matrix form and the explicit operator tables were set out by Seeley, Richard and Love in 2012.",
        "“Fermionic computers are more powerful than qubit computers.” The paper proves polynomial equivalence. It is about the size of overheads, not about extra computational power.",
        "“Majorana operations alone give universal quantum computing.” The paper shows that gates on at most three Majoranas only rotate the Majoranas among themselves; a four-Majorana gate or an equivalent measurement is required.",
        "“The superfast encoding makes any fermion simulation constant cost.” Only for nearest-neighbour gates on graphs of bounded degree, only in the even-parity sector, and at the price of one qubit per edge.",
        "“The paper describes a Majorana qubit device.” It discusses separating two Majoranas as a protected memory and cites Kitaev’s forthcoming work on quantum wires, but it reports no device or measurement.",
      ],
      after: [
        "Several questions the paper raises remain active. The lowest qubit count for a local encoding of a two-dimensional lattice with low-weight terms is not settled; Derby and Klassen’s 1.5 qubits per mode is a construction, not a proven floor. For molecules, compilation and term ordering matter as much as Pauli weight. The ternary-tree result of Jiang et al. settles the average Majorana weight, about log₃(2n), but the weight of products such as hopping and Coulomb terms can be shaped further by choosing the tree and the pairing of Majoranas. Whether fermionic hardware will ever run the gates this paper defined is an experimental question.",
      ],
    },
  ],
  refs: [
    {
      title: "Fermionic quantum computation (arXiv abstract page)",
      url: "https://arxiv.org/abs/quant-ph/0003137",
      publisher: "arXiv, S. Bravyi and A. Kitaev",
      note: "Opened 29 December 2026. Checked the title, the two authors, the submission dates (29 March 2000 and version 2 on 1 April 2000), the DOI 10.1006/aphy.2002.6254, and the abstract: O(m) costs in the standard correspondence, O(log m) and constant costs with other encodings, constant cost for nearest-neighbour gates on bounded-degree graphs, universal gate set, Majorana fermions and quantum codes.",
    },
    {
      title: "Fermionic quantum computation (full text)",
      url: "https://arxiv.org/pdf/quant-ph/0003137",
      publisher: "arXiv, S. Bravyi and A. Kitaev",
      note: "Opened 29 December 2026. Full text. Checked the affiliations and the date of 31 March 2000, the parity rule for physical operators, the swap defect as controlled-Z, the universal gate set with one quartic generator, the partial order on binary strings, the eight-mode example of stored bits, the index sets K(j) and L(j) in equations 20 and 21, the extraction circuit of equation 22, the two-modes-per-qubit encoding, the Majorana universal set and SO(m) restriction, the measurement protocol with outcome probability 1/4, the edge operators of equation 35, the loop stabilizer of equation 36, the O(d) and O(u²) costs, the l² qubit modified Shor code with distance l, and the reference list including Abrams and Lloyd (1997).",
    },
    {
      title: "The Bravyi–Kitaev transformation for quantum computation of electronic structure",
      url: "https://arxiv.org/pdf/1208.5986",
      publisher: "arXiv, J. T. Seeley, M. J. Richard and P. J. Love (2012, DOI 10.1063/1.4768229)",
      note: "Opened 29 December 2026. Full text. Checked their bibliography entry giving Annals of Physics 298, 210 (2002) and the first-page page range 210–226, their remark that Bravyi and Kitaev studied fermions as hardware rather than simulation, the description of the binary grouping structure, and the recursive matrix β that maps occupation vectors to the encoded basis.",
    },
    {
      title: "A comparison of the Bravyi–Kitaev and Jordan–Wigner transformations for the quantum simulation of quantum chemistry",
      url: "https://arxiv.org/pdf/1812.02233",
      publisher: "arXiv, A. Tranter, P. J. Love, F. Mintert and P. V. Coveney (2018, DOI 10.1021/acs.jctc.8b00450)",
      note: "Opened 29 December 2026. Full text. Checked the 86 molecular systems, the statement that Bravyi–Kitaev is typically at least about as efficient as Jordan–Wigner, the savings of up to about 25 per cent unoptimised at about 50 spin orbitals and 30 to 40 per cent with cancellation above about 10⁷ gates, and the crossover estimate of about 32 spin orbitals.",
    },
    {
      title: "Optimal fermion-to-qubit mapping via ternary trees with applications to reduced quantum states learning",
      url: "https://arxiv.org/abs/1910.10746",
      publisher: "arXiv, Z. Jiang, A. Kalev, W. Mruczkiewicz and H. Neven (Quantum, 2020)",
      note: "Opened 29 December 2026. Checked the abstract: each Majorana operator maps to a Pauli operator on ⌈log₃(2n + 1)⌉ qubits, and no mapping can have average Majorana weight below log₃(2n).",
    },
    {
      title: "A Compact Fermion to Qubit Mapping",
      url: "https://arxiv.org/pdf/2003.06939",
      publisher: "arXiv, C. Derby and J. Klassen (Physical Review B, 2021)",
      note: "Opened 29 December 2026. Full text. Checked the claim of fewer than 1.5 qubits per mode with hopping weight at most 3 on a square lattice, and Table I listing qubit counts, qubit-to-mode ratios, largest hopping weights and encoded sectors for the Verstraete–Cirac, Bravyi–Kitaev, superfast, Steudtner–Wehner and compact mappings.",
    },
    {
      title: "Mapping local Hamiltonians of fermions to local Hamiltonians of spins",
      url: "https://arxiv.org/abs/cond-mat/0508353",
      publisher: "arXiv, F. Verstraete and J. I. Cirac (2005, DOI 10.1088/1742-5468/2005/09/P09012)",
      note: "Opened 29 December 2026. Checked the abstract: local fermionic problems map to local spin problems in any dimension by adding auxiliary Majorana degrees of freedom that extend the Jordan–Wigner transformation.",
    },
    {
      title: "Bravyi-Kitaev Superfast simulation of fermions on a quantum computer",
      url: "https://arxiv.org/abs/1712.00446",
      publisher: "arXiv, K. Setia and J. D. Whitfield (2018, DOI 10.1063/1.5019371)",
      note: "Opened 29 December 2026. Checked the abstract: first detailed description of the superfast encoding for molecular simulation, its implementation in OpenFermion, and the hydrogen comparison with Jordan–Wigner and Bravyi–Kitaev under Trotterisation.",
    },
    {
      title: "Operator Locality in Quantum Simulation of Fermionic Models",
      url: "https://arxiv.org/abs/1701.07072",
      publisher: "arXiv, V. Havlíček, M. Troyer and J. D. Whitfield (Physical Review A, 2017)",
      note: "Opened 29 December 2026. Checked the abstract: the Bravyi–Kitaev transform reformulated as a classical data structure and generalised for rectangular lattices, the auxiliary fermion scheme as most compact with ancillas, and a Bravyi–Kitaev variant as most compact without ancillas for Hubbard-like models.",
    },
    {
      title: "Scalable Quantum Simulation of Molecular Energies",
      url: "https://arxiv.org/pdf/1512.06860",
      publisher: "arXiv, P. J. J. O’Malley and coauthors (Physical Review X, 2016)",
      note: "Opened 29 December 2026. Full text. Checked that the H₂ Hamiltonian in the STO-6G basis was represented with the Bravyi–Kitaev transformation on four qubits, that qubits 1 and 3 are never flipped when starting from the Hartree–Fock state, and that the experiment used two qubits for the variational eigensolver and three for phase estimation.",
    },
    {
      title: "Unpaired Majorana fermions in quantum wires",
      url: "https://arxiv.org/abs/cond-mat/0010440",
      publisher: "arXiv, A. Kitaev",
      note: "Opened 29 December 2026. Checked the October 2000 submission date and the abstract: boundary Majorana modes in one-dimensional gapped Fermi systems, ground-state splitting proportional to exp(−L/l₀), and the proposal to use them as qubits protected from decoherence.",
    },
    {
      title: "Quantum computational chemistry",
      url: "https://arxiv.org/abs/1808.10402",
      publisher: "arXiv, S. McArdle, S. Endo, A. Aspuru-Guzik, S. Benjamin and X. Yuan (Reviews of Modern Physics 92, 015003, 2020)",
      note: "Opened 29 December 2026. Checked the journal reference, the 2020 revision date and the abstract, which describes a review of how chemical problems are mapped onto quantum computers with emphasis on near-term methods.",
    },
  ],
};
