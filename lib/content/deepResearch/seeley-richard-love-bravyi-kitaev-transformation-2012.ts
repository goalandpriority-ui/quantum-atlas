import type { DeepProfile } from "../deepTypes";

export const seeleyRichardLoveBravyiKitaevTransformation2012Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Four claims of different strength",
      body: [
        "The paper makes four kinds of claim, and they deserve different amounts of trust. The first is a set of exact formulas: the update, parity, flip and remainder sets for each orbital, the operator forms of a†ⱼ and aⱼ in Eqs. 39 and 40, and the Pauli expressions for each class of Hamiltonian term. They can be checked mechanically: every set the paper prints for eight orbitals was recomputed for this page from the recursive matrix definition and matched, and the operators built from them satisfy all the fermionic anticommutation relations to machine precision on 256-dimensional matrices.",
        "The second is a worst-case scaling statement inherited from Bravyi and Kitaev: each fermion operator acts on O(log n) qubits. The third is a numerical result for one molecule: Eq. 79, Table IV and the step counts for ±10⁻⁴ hartree, all reproducible from the integrals in Table III and reproduced below.",
        "The fourth is a recommendation: that the Bravyi–Kitaev transformation should replace Jordan–Wigner for electronic structure in general. That is an inference from the scaling and one four-qubit example, and the authors call that example a poor showcase. Later studies, discussed below, tested the recommendation on dozens of molecules and found it broadly right with real exceptions.",
      ],
    },
    {
      heading: "What each qubit stores, traced on the paper’s eight-orbital state",
      body: [
        "The Bravyi–Kitaev basis is easiest to understand by writing down what each of eight qubits holds. With orbitals f0 to f7, the matrix β₈ printed in the paper gives b0 = f0, b1 = f0 + f1, b2 = f2, b3 = f0 + f1 + f2 + f3, b4 = f4, b5 = f4 + f5, b6 = f6 and b7 = f0 + … + f7, all modulo 2. Even-numbered qubits store a single occupation. Qubit 1 stores a block of two, qubit 3 a block of four, qubit 7 the whole register, and qubit 5 the block of two above qubit 3. The pattern is a binary tree: a qubit at index j stores the orbitals from j rounded down to the start of its block up to j itself.",
        "The paper’s own example state is |10100111⟩ in the occupation basis, written f7 down to f0, so f0 = f1 = f2 = 1, f5 = 1, f7 = 1 and the rest are empty. Working through the sums: b0 = 1, b1 = 1 + 1 = 0, b2 = 1, b3 = 1 + 1 + 1 + 0 = 1, b4 = 0, b5 = 0 + 1 = 1, b6 = 0, and b7 = 5 occupied orbitals, which is odd, so 1. Written b7 down to b0 that is |10101101⟩, the vector the paper prints, and the same result came out of the matrix product computed for this page.",
        "Is orbital 5 occupied? Qubit 5 holds f4 + f5, so read qubit 5 and qubit 4 and add: 1 + 0 = 1, occupied. What is the parity of all orbitals below 5? Qubits 3 and 4 hold f0 to f3 and f4, so add those: 1 + 0 = 1, odd. Each answer needed two qubits, not five. If orbital 5 changes, the stored sums that include it are qubits 5 and 7, so two flips are needed, not one. Those three groups of qubits are exactly the flip set {4}, the parity set {4, 3} and the update set {7} of orbital 5.",
      ],
    },
    {
      heading: "Worked example: the eight-orbital qubit sets, recomputed without matrices",
      body: [
        "The paper derives its sets from products of the matrices βₙ, βₙ⁻¹ and the parity matrix πₙ. Havlíček, Troyer and Whitfield later recast the encoding as a classical data structure, which the OpenFermion tutorial identifies as a Fenwick tree, a structure for prefix sums. That makes the sets computable with two bit tricks. In a Fenwick tree, j | (j + 1) moves to the next node whose range contains j, and (k & (k + 1)) − 1 jumps to the node just before the range stored at k. The short program below uses only those two operations.",
      ],
      code: {
        caption: "bk_sets.py: Bravyi–Kitaev update, parity, flip and remainder sets from index arithmetic. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (the listing itself needs only the standard library); the check script confirms the sets equal the matrix-based ones for 4, 8, 16, 32 and 64 orbitals.",
        lines: [
          "def update_set(j, n):            # qubits above j whose stored sum includes orbital j",
          "    out, k = [], j | (j + 1)",
          "    while k < n:",
          "        out.append(k); k |= k + 1",
          "    return out",
          "def prefix(k, stop=-1):          # qubits whose sums add up to orbitals stop+1..k",
          "    out = []",
          "    while k > stop:",
          "        out.append(k); k = (k & (k + 1)) - 1",
          "    return out",
          "def parity_set(j):               # parity of orbitals 0..j-1",
          "    return prefix(j - 1)",
          "def flip_set(j):                 # parity of the orbitals below j that qubit j also stores",
          "    return prefix(j - 1, (j & (j + 1)) - 1)",
          "n = 8",
          "for j in range(n):",
          "    P, U, F = parity_set(j), update_set(j, n), flip_set(j)",
          "    R = [k for k in P if k not in F]",
          "    print(j, \"P\", P, \"U\", U, \"F\", F, \"R\", R)",
          "for n in (16, 64, 1024):",
          "    w = [len(update_set(j, n)) + len(parity_set(j)) + 1 for j in range(n)]",
          "    print(n, \"max weight of X_U X_j Z_P:\", max(w), \" mean:\", round(sum(w) / n, 3))",
        ],
      },
      table: {
        caption: "Output of the listing for eight orbitals, with the operator a†ⱼ written out. Every set agrees with the paper’s Eqs. 28–30. ρ(j) is P(j) for even j and R(j) for odd j. Computed for this page.",
        headers: ["Orbital j", "Update U(j)", "Parity P(j)", "Flip F(j)", "Remainder R(j)", "a†ⱼ = ½(X-term) − i½(Y-term)"],
        rows: [
          ["0", "1, 3, 7", "none", "none", "none", "X7 X3 X1 X0;  X7 X3 X1 Y0"],
          ["1", "3, 7", "0", "0", "none", "X7 X3 X1 Z0;  X7 X3 Y1"],
          ["2", "3, 7", "1", "none", "1", "X7 X3 X2 Z1;  X7 X3 Y2 Z1"],
          ["3", "7", "2, 1", "2, 1", "none", "X7 X3 Z2 Z1;  X7 Y3"],
          ["4", "5, 7", "3", "none", "3", "X7 X5 X4 Z3;  X7 X5 Y4 Z3"],
          ["5", "7", "4, 3", "4", "3", "X7 X5 Z4 Z3;  X7 Y5 Z3"],
          ["6", "7", "5, 3", "none", "5, 3", "X7 X6 Z5 Z3;  X7 Y6 Z5 Z3"],
          ["7", "none", "6, 5, 3", "6, 5, 3", "none", "X7 Z6 Z5 Z3;  Y7"],
        ],
      },
      after: [
        "Trace orbital 5 against the previous section. The X-term X7 X5 Z4 Z3 flips qubits 7 and 5 (the update set and j) and multiplies by the parity of qubits 4 and 3, which is the parity of orbitals 0 to 4 and supplies the fermionic sign. The Y-term X7 Y5 Z3 drops Z4 because qubit 4 is in the flip set: the Y on qubit 5 already measures whether orbital 5 is occupied, and that needs f4 removed from b5. Taking ½(X-term − iY-term) gives an operator that fills orbital 5 when it is empty and gives zero when it is full.",
        "The program’s second loop gave a fact that the paper does not state: for 16, 64 and 1,024 orbitals every X-term has weight exactly log₂ n + 1 (5, 7 and 11), for every j. The update set and the parity set always split log₂ n qubits between them. Only the Y-terms, which drop the flip set, vary. The same index arithmetic reproduces the example in Google’s OpenFermion tutorial: for 100 modes, orbital 17 has update set {19, 23, 31, 63} and parity set {16, 15}, so its X-term acts on 7 qubits, against 18 under Jordan–Wigner.",
      ],
    },
    {
      heading: "Pauli weights from 4 to 64 orbitals: where the logarithm starts to pay",
      body: [
        "A worst-case bound says little about a typical term. The table counts the weight (number of non-identity Pauli factors) of three kinds of operator, over every orbital or pair: a single Majorana term of aⱼ, the number operator a†ⱼaⱼ, and the hopping operator a†ᵢaⱼ + a†ⱼaᵢ, taking for each hop the heavier of its two Pauli strings. The operators were built by multiplying Pauli strings symbolically in Python.",
      ],
      table: {
        caption: "Pauli weights under Jordan–Wigner (JW) and Bravyi–Kitaev (BK) for n orbitals, maximum and mean over all orbitals or pairs. The JW number operator always has weight 1. Computed for this page.",
        headers: ["n", "Majorana JW max / mean", "Majorana BK max / mean", "Number op BK max / mean", "Hopping JW max / mean", "Hopping BK max / mean"],
        rows: [
          ["4", "4 / 2.50", "3 / 2.63", "3 / 1.75", "4 / 2.67", "3 / 2.83"],
          ["8", "8 / 4.50", "4 / 3.56", "4 / 1.88", "8 / 4.00", "5 / 4.04"],
          ["16", "16 / 8.50", "5 / 4.53", "5 / 1.94", "16 / 6.67", "7 / 5.49"],
          ["32", "32 / 16.50", "6 / 5.52", "6 / 1.97", "32 / 12.00", "9 / 7.15"],
          ["64", "64 / 32.50", "7 / 6.51", "7 / 1.98", "64 / 22.67", "11 / 8.94"],
        ],
      },
      after: [
        "Three things stand out. At four and eight orbitals the average hopping weight is slightly higher under Bravyi–Kitaev (2.83 against 2.67, then 4.04 against 4.00), and at four orbitals so is the average Majorana weight. Majorana terms already favour Bravyi–Kitaev on average at eight orbitals, hopping terms only from 16, and by 64 the hopping average is 8.94 against 22.67, a factor of about 2.5. The Jordan–Wigner averages follow (n + 1)/2 for Majorana terms and (n + 4)/3 for hops, which the computation reproduces.",
        "The number operator gets worse, not better: under Jordan–Wigner it is always a single Z, while under Bravyi–Kitaev n₇ for eight orbitals is ½(1 − Z7 Z6 Z5 Z3). Its average weight approaches two, but its maximum is log₂ n + 1. Individual hops can also lose. For n = 8, the hop between orbitals 3 and 4 is X4X3 and Y4Y3 under Jordan–Wigner, but X5 X4 X3 and X5 Y4 Y3 Z2 Z1 under Bravyi–Kitaev. The hop between orbitals 0 and 7, the worst case for Jordan–Wigner at weight 8, drops to Z7 X3 X1 X0 and Z6 Z5 Y3 X1 Y0, weights 4 and 5.",
        "A molecule’s Hamiltonian has many number and Coulomb terms, which the encoding lengthens, and many excitation terms between distant orbitals, which it shortens, so the balance tips with size, as the paper’s poor-showcase remark anticipates.",
      ],
    },
    {
      heading: "Rebuilding Eq. 79 from the six integrals of Table III",
      body: [
        "The H₂ result can be reproduced from the paper’s Table III alone, which lists h00 = h11 = −1.252477, h22 = h33 = −0.475934, the Coulomb integrals 0.674493 (both electrons in ψg), 0.697397 (both in ψu) and 0.663472 (one in each), and the exchange-type integral 0.181287, all in hartree at 1.401 bohr. Building H = Σ hᵢⱼ a†ᵢaⱼ + ½ Σ hᵢⱼₖₗ a†ᵢa†ⱼaₖaₗ with the 24 index tuples that Table III and the symmetry hᵢⱼₖₗ = hⱼᵢₗₖ give, and converting with the operators of the previous sections, gave both Eq. 79 and Eq. 80 to every printed digit.",
        "One coefficient traced by hand shows where the numbers come from. Under Bravyi–Kitaev, n0 = ½(1 − Z0) and n1 = ½(1 − Z1Z0), because orbital 1’s flip set is {0}. Their product contains +¼Z1, so the Coulomb term for two electrons in ψg contributes 0.674493/4 = 0.16862325 to Z1, the coefficient Eq. 79 prints. Under Jordan–Wigner the same number sits on Z1Z0. The coefficient of Z0 collects five pieces: −h00/2 = 0.6262385 from the one-electron term, −0.674493/4 from the ψg Coulomb term, −0.663472/4 twice from the two ψg–ψu Coulomb terms, and +0.181287/4 from same-spin exchange. The sum is 0.171201, the value in both equations.",
      ],
      table: {
        caption: "The 15 Bravyi–Kitaev terms of Eq. 79 next to the Jordan–Wigner term that carries the same coefficient in Eq. 80. Strings are written with qubit 3 on the left, as in the paper. Coefficients in hartree, reproduced from Table III for this page.",
        headers: ["BK term (Eq. 79)", "Coefficient", "JW term with this coefficient (Eq. 80)", "BK weight", "JW weight"],
        rows: [
          ["1", "−0.81261", "1", "0", "0"],
          ["Z0", "+0.171201", "Z0", "1", "1"],
          ["Z1Z0", "+0.171201", "Z1", "2", "1"],
          ["Z2", "−0.2227965", "Z2", "1", "1"],
          ["Z3Z2Z1", "−0.2227965", "Z3", "3", "1"],
          ["Z1", "+0.16862325", "Z1Z0", "1", "2"],
          ["Z3Z1", "+0.17434925", "Z3Z2", "2", "2"],
          ["Z2Z0 and Z3Z2Z0", "+0.12054625 each", "Z2Z0 and Z3Z1", "2 and 3", "2 and 2"],
          ["Z2Z1Z0 and Z3Z2Z1Z0", "+0.165868 each", "Z2Z1 and Z3Z0", "3 and 4", "2 and 2"],
          ["X2Z1X0, Y2Z1Y0", "+0.04532175 each", "two of X3X2Y1Y0, X3Y2Y1X0, Y3X2X1Y0, Y3Y2X1X0", "3", "4"],
          ["Z3X2Z1X0, Z3Y2Z1Y0", "+0.04532175 each", "the other two (signs ± in Eq. 80)", "4", "4"],
        ],
      },
      after: [
        "The 16 × 16 matrices of the two Hamiltonians have identical eigenvalues, as the paper states. In the two-electron sector the lowest is −1.851046 hartree; adding the nuclear repulsion 1/1.401 = 0.713776 hartree gives a total of −1.137270 hartree at 0.7414 Å. The Hartree–Fock determinant, with both electrons in ψg, has electronic energy −1.830461, so the correlation energy in this basis is −0.020585 hartree. The paper does not print these energies; they were computed for this page from its integrals.",
        "The table also shows the bargain the encoding strikes at this size. Diagonal terms get heavier (total Z-part weight 22 against 16), while the four excitation terms get lighter or stay equal (14 against 16). Because excitation terms carry X and Y factors that each cost basis-change gates, trading Z weight for X/Y weight saves gates even though it adds CNOTs.",
      ],
    },
    {
      heading: "Why the Bravyi–Kitaev step has more CNOTs but fewer gates",
      body: [
        "The paper’s cost rule is simple: exponentiating a Pauli string with k non-identity factors takes 2(k − 1) CNOTs and one Z rotation, plus two single-qubit gates for each X or Y factor, one to rotate into the Z basis and one to rotate back. Applying the rule to each of the 14 non-identity terms reproduces Table IV exactly. Under Bravyi–Kitaev the ten Z terms have weights 1, 1, 1, 2, 2, 2, 3, 3, 3 and 4, giving 24 CNOTs and 10 rotations; the four X/Y terms have weights 3, 3, 4 and 4, giving 20 CNOTs and 4 rotations plus 16 basis changes. Under Jordan–Wigner the Z terms are four singles and six pairs (12 CNOTs, 10 rotations) and the X/Y terms are four weight-four strings (24 CNOTs, 4 rotations, 32 basis changes).",
      ],
      table: {
        caption: "Gates per first-order Trotter step for minimal-basis H₂, as reported in the paper’s Table IV and reproduced here by applying its cost rule term by term.",
        headers: ["Part of the Hamiltonian", "Single-qubit gates", "CNOTs", "Total"],
        rows: [
          ["Bravyi–Kitaev, Z terms", "10", "24", "34"],
          ["Bravyi–Kitaev, X/Y terms", "20", "20", "40"],
          ["Bravyi–Kitaev, one step", "30", "44", "74"],
          ["Jordan–Wigner, Z terms", "10", "12", "22"],
          ["Jordan–Wigner, X/Y terms", "36", "24", "60"],
          ["Jordan–Wigner, one step", "46", "36", "82"],
        ],
      },
      after: [
        "Per step, Bravyi–Kitaev uses 9.8 per cent fewer gates but 22 per cent more CNOTs (44 against 36). On most hardware a CNOT is several times noisier than a single-qubit gate, so a reader counting only two-qubit gates would reach the opposite verdict for a single step. Over the full calculations the paper reports, the picture reverses again: 3 Bravyi–Kitaev steps use 132 CNOTs and 4 Jordan–Wigner steps use 144. The paper counts all gates equally and does not discuss this distinction.",
      ],
    },
    {
      heading: "Term order: recomputing the Trotter step counts",
      body: [
        "The step counts in the paper depend on the order in which the 14 exponentials are applied, and the authors report two orders without listing every term of each. The method itself is fully specified: propagate for time 1, read the energy from the phase of ⟨g|U|g⟩, where |g⟩ is the exact ground state, and count first-order steps until the error is within 10⁻⁴ hartree. Repeating that calculation for this page with SciPy’s matrix exponential, for several orders, gives the table below. Gate totals use the per-step counts of Table IV.",
      ],
      table: {
        caption: "First-order Trotter steps needed for ±10⁻⁴ hartree on the paper’s H₂ Hamiltonians, propagation time 1. Paper rows are the authors’ reported values; the other rows were computed for this page (random orders from 200 shuffles with a fixed seed).",
        headers: ["Term order", "BK steps", "BK gates", "JW steps", "JW gates"],
        rows: [
          ["Paper, naive order", "11", "814", "11", "902"],
          ["Paper, interleaved order", "3", "222", "4", "328"],
          ["All Z terms, then all X/Y terms", "11", "814", "11", "902"],
          ["As printed in Eqs. 79 and 80", "8", "592", "11", "902"],
          ["Best of 200 random orders", "3", "222", "3", "246"],
          ["Median of 200 random orders", "6", "444", "5", "410"],
          ["Worst of 200 random orders", "11", "814", "11", "902"],
        ],
      },
      after: [
        "Grouping all diagonal terms before all excitation terms reproduces the paper’s naive count of 11 for both encodings, which suggests that is close to the order the authors used. The best orders found bring both encodings to 3 steps, so at equal step counts the saving is only the per-step one, 222 against 246 gates, not 222 against 328. Under random orders the median is lower for Jordan–Wigner. This does not contradict the paper, which says the optimal ordering is unknown, but at this size term order moves the cost more than the encoding does.",
      ],
    },
    {
      heading: "Two qubits that never flip: from Eq. 79 to qubit tapering",
      body: [
        "Look at which Pauli letters appear on each qubit of Eq. 79. Qubits 0 and 2 carry X, Y and Z; qubits 1 and 3 carry only I and Z. A qubit that sees only I and Z is never flipped by the Hamiltonian, so its value is a conserved quantity. In the Bravyi–Kitaev basis qubit 3 stores f0 + f1 + f2 + f3, the parity of the total electron number, and qubit 1 stores f0 + f1, the parity of the two ψg spin orbitals. For the Hartree–Fock state, occupations (1, 1, 0, 0) become Bravyi–Kitaev bits b0 = 1, b1 = 0, b2 = 0, b3 = 0, so both conserved qubits sit at 0 and every Z1 and Z3 can be replaced by +1.",
        "Doing that substitution for this page collapses the 15 terms into six on qubits 0 and 2: −0.4696375 times the identity, +0.342402 Z0, −0.445593 Z2, +0.5728285 Z0Z2, and +0.0906435 on each of X0X2 and Y0Y2, where each X/Y coefficient is the sum 2 × 0.04532175 of a pair of four-qubit terms. The 4 × 4 matrix has lowest eigenvalue −1.851046 hartree, exactly the two-electron ground energy of the full Hamiltonian.",
        "This is the reduction O’Malley and colleagues describe in Appendix A of their 2016 paper: they quote the four-qubit Bravyi–Kitaev Hamiltonian as reported by Seeley and colleagues, note that it acts off-diagonally only on qubits 0 and 2 and that starting from Hartree–Fock it never flips qubits 1 and 3, and obtain a two-qubit Hamiltonian with terms of the form 1, Z0, Z1, Z0Z1, X0X1 and Y0Y1, with coefficients recomputed at each bond length. Bravyi, Gambetta, Mezzacapo and Temme generalised it in 2017. The 2012 paper did not make the observation itself; its Hamiltonian made it easy to see.",
      ],
    },
    {
      heading: "Later comparisons and better encodings",
      body: [
        "The main follow-ups fall into three groups: fuller treatments of the same encoding, broad comparisons with Jordan–Wigner, and new encodings that keep the logarithmic idea but change the tree.",
      ],
      table: {
        caption: "Selected work building on the 2012 paper, as reported by the authors on the pages listed in the references.",
        headers: ["Year", "Authors", "What they reported", "Where"],
        rows: [
          ["2015", "Tranter, Sofia, Seeley and 7 others", "Recursive definitions of the qubit sets, transformation and inverse matrices, and a JW against BK comparison for methane in STO-6G", "Int. J. Quantum Chem. 115, 1431–1441"],
          ["2016", "O’Malley and 29 others", "BK Hamiltonian of Seeley et al. reduced to two qubits; VQE and phase estimation for H₂ on superconducting qubits", "DOI 10.1103/PhysRevX.6.031007"],
          ["2017", "Havlíček, Troyer, Whitfield", "BK recast as a classical data structure; a BK variant gives the most compact ancilla-free mapping for Hubbard-like lattice models", "DOI 10.1103/PhysRevA.95.032332"],
          ["2017", "Bravyi, Gambetta, Mezzacapo, Temme", "Tapering: removing qubits fixed by symmetries of fermionic Hamiltonians", "arXiv 1701.08213"],
          ["2018", "Tranter, Love, Mintert, Coveney", "86 systems; BK reliably shorter from about 30 spin orbitals, up to about 25% fewer gates unoptimised near 50, about 30–40% fewer after optimisation above roughly 10⁷ gates", "DOI 10.1021/acs.jctc.8b00450"],
          ["2020", "Jiang, Kalev, Mruczkiewicz, Neven", "Ternary-tree mapping: each Majorana on ⌈log₃(2n + 1)⌉ qubits; no mapping can average fewer than log₃(2n)", "DOI 10.22331/q-2020-06-04-276"],
        ],
      },
      after: [
        "Put next to the weights table, the ternary-tree result sets a target. At 64 orbitals the Bravyi–Kitaev Majorana terms average 6.51 qubits with a maximum of 7; the ternary tree gives every Majorana weight ⌈log₃ 129⌉ = 5, and the lower bound on the average is log₃ 128 ≈ 4.42. So the 2012 encoding is within about two qubits per Majorana of the best possible at that size. Tranter and colleagues also report that with magnitude ordering the Trotter errors of the two encodings are nearly identical.",
      ],
    },
    {
      heading: "What the paper is often quoted as saying, and what it left open",
      body: [
        "The abstract is short on caveats and the text is not, so the paper is often quoted in ways it does not support.",
      ],
      bullets: [
        "Quoted: Bravyi–Kitaev makes every term shorter. Shown: the worst case shrinks from n to about log₂ n, but number operators lengthen and many neighbouring hops do too; at 4 and 8 orbitals the average hop is slightly heavier.",
        "Quoted: Bravyi–Kitaev cut the H₂ cost by a third. Shown: 222 against 328 gates at one pair of orderings; per step the saving is 74 against 82, and the best random orders found for this page bring Jordan–Wigner to 246.",
        "Quoted: Bravyi–Kitaev reduces two-qubit gates. Shown: for one H₂ step it adds them, 44 CNOTs against 36; across the full reported runs it uses 132 against 144.",
        "Quoted: the paper ran H₂ on a quantum computer. Shown: all calculations were classical simulations of Trotterised propagators; the first hardware use of its Hamiltonian came in 2016.",
      ],
      after: [
        "Several questions stayed open. The paper did not find the best term ordering, and the 2018 comparison shows ordering still decides close cases. It counted gates rather than measurement cost, which matters for variational algorithms that estimate each Pauli term separately. And it left the choice of tree open: the Fenwick-tree and ternary-tree work shows that the binary blocks of 2012 are one point in a larger family of encodings, and which member is cheapest for a given molecule and device is still decided case by case.",
      ],
    },
  ],
  refs: [
    {
      title: "The Bravyi-Kitaev transformation for quantum computation of electronic structure (arXiv abstract page)",
      url: "https://arxiv.org/abs/1208.5986",
      publisher: "arXiv (J. T. Seeley, M. J. Richard, P. J. Love)",
      note: "Opened 29 December 2026. Checked the exact title, the three authors, the single version submitted 29 August 2012, the related journal DOI 10.1063/1.4768229, and the abstract’s statements on O(n) against O(log n) cost, the minimal-basis H₂ example, fewer gates per Trotter step and the general recommendation.",
    },
    {
      title: "The Bravyi-Kitaev transformation for quantum computation of electronic structure (full text)",
      url: "https://arxiv.org/pdf/1208.5986",
      publisher: "arXiv (J. T. Seeley, M. J. Richard, P. J. Love)",
      note: "Opened 29 December 2026. Read the full text: Haverford College affiliation; the parity and Bravyi–Kitaev bases and the β₈ matrix with the |10100111⟩ example; the sets in Eqs. 28–30; Eqs. 39–40; Tables I–IV; the orbital ordering; integrals at 1.401 bohr from PyQuante; Eqs. 79 and 80; the gate-cost rule; 11/11, 3/4 steps and 814/902, 222/328 gates; ±10⁻⁴ precision; the phase-of-overlap method; Figs. 5 and 7; the poor-showcase sentence; reference [11].",
    },
    {
      title: "Fermionic quantum computation",
      url: "https://arxiv.org/abs/quant-ph/0003137",
      publisher: "arXiv (S. Bravyi, A. Kitaev)",
      note: "Opened 29 December 2026. Checked the authors, submission on 29 March 2000 and version 2 of 1 April 2000, the DOI 10.1006/aphy.2002.6254, local fermionic modes, O(m) qubit gates per fermionic gate in the direct simulation and the reduction to O(log m) with another encoding.",
    },
    {
      title: "The Bravyi–Kitaev Transformation: Properties and Applications",
      url: "https://research.google/pubs/the-bravyikitaev-transformation-properties-and-applications/",
      publisher: "Google Research publication page (A. Tranter et al.)",
      note: "Opened 29 December 2026. Checked the ten authors from Tranter to Love, the year 2015, International Journal of Quantum Chemistry volume 115, pages 1431–1441, the O(log n)-local against O(n)-local statement, recursive set definitions, transformation and inverse matrices, and the methane STO-6G comparison.",
    },
    {
      title: "A comparison of the Bravyi-Kitaev and Jordan-Wigner transformations for the quantum simulation of quantum chemistry (full text)",
      url: "https://arxiv.org/pdf/1812.02233",
      publisher: "arXiv (A. Tranter, P. J. Love, F. Mintert, P. V. Coveney)",
      note: "Opened 29 December 2026. Read the full text: 86 systems mostly in STO-3G; BK reliably shorter from around 30 spin orbitals with up to about 25% savings unoptimised; about 30–40% shorter after optimisation above roughly 10⁷ gates; JW marginally shorter with optimised lexicographic ordering; nearly identical Trotter error with magnitude ordering; chemical accuracy taken as 1 kcal/mol; DOI 10.1021/acs.jctc.8b00450.",
    },
    {
      title: "Operator Locality in Quantum Simulation of Fermionic Models",
      url: "https://arxiv.org/abs/1701.07072",
      publisher: "arXiv (V. Havlíček, M. Troyer, J. D. Whitfield)",
      note: "Opened 29 December 2026. Checked the authors, submission on 24 January 2017, DOI 10.1103/PhysRevA.95.032332, the recasting of Bravyi–Kitaev as a classical data structure, its generalisation to rectangular lattices, and the conclusion that a Bravyi–Kitaev variant gives the most compact ancilla-free mapping for Hubbard-like models.",
    },
    {
      title: "Optimal fermion-to-qubit mapping via ternary trees with applications to reduced quantum states learning",
      url: "https://arxiv.org/abs/1910.10746",
      publisher: "arXiv (Z. Jiang, A. Kalev, W. Mruczkiewicz, H. Neven)",
      note: "Opened 29 December 2026. Checked the authors, submission on 23 October 2019 and version 2 of 26 May 2020, DOI 10.22331/q-2020-06-04-276, Majorana weight ⌈log₃(2n + 1)⌉ and the lower bound log₃(2n) on the average weight of any mapping.",
    },
    {
      title: "Tapering off qubits to simulate fermionic Hamiltonians",
      url: "https://arxiv.org/abs/1701.08213",
      publisher: "arXiv (S. Bravyi, J. M. Gambetta, A. Mezzacapo, K. Temme)",
      note: "Opened 29 December 2026. Checked the authors, submission on 27 January 2017, and the abstract’s use of symmetries to remove qubits, including the removal of qubits through discrete symmetries with known encodings illustrated on simple molecular Hamiltonians.",
    },
    {
      title: "Scalable Quantum Simulation of Molecular Energies (full text)",
      url: "https://arxiv.org/pdf/1512.06860",
      publisher: "arXiv (P. J. J. O’Malley et al.)",
      note: "Opened 29 December 2026. Read the full text: use of the Bravyi–Kitaev Hamiltonian as reported by Seeley et al. (their reference [42], J. Chem. Phys. 137, 224109, 2012); Appendix A’s removal of qubits 1 and 3, which are never flipped from the Hartree–Fock state; the six-term two-qubit form; two qubits for VQE and three for phase estimation.",
    },
    {
      title: "Simulation of Electronic Structure Hamiltonians Using Quantum Computers",
      url: "https://arxiv.org/abs/1001.3855",
      publisher: "arXiv (J. D. Whitfield, J. Biamonte, A. Aspuru-Guzik)",
      note: "Opened 29 December 2026. Checked the authors, submission on 21 January 2010 and version 3 of 19 December 2010, DOI 10.1080/00268976.2011.552441, explicit circuits built from precomputed integrals with phase estimation, and the complete hydrogen-molecule example that Seeley et al. use as their Jordan–Wigner benchmark.",
    },
    {
      title: "The Jordan-Wigner and Bravyi-Kitaev Transforms",
      url: "https://quantumai.google/openfermion/tutorials/jordan_wigner_and_bravyi_kitaev_transforms",
      publisher: "Google Quantum AI, OpenFermion documentation",
      note: "Opened 29 December 2026. Checked the functions jordan_wigner and bravyi_kitaev, the mention of bravyi_kitaev_tree for the Fenwick-tree variant, the note that the two variants differ when the number of modes is not a power of two, and the 100-mode example in which mode 17 acts on 18 qubits under Jordan–Wigner and 7 under Bravyi–Kitaev.",
    },
    {
      title: "Quantum computational chemistry",
      url: "https://arxiv.org/abs/1808.10402",
      publisher: "arXiv (S. McArdle, S. Endo, A. Aspuru-Guzik, S. Benjamin, X. Yuan)",
      note: "Opened 29 December 2026. Checked the authors, versions from 30 August 2018 to 27 January 2020, the journal reference Rev. Mod. Phys. 92, 015003 (2020), and the review’s focus on mapping chemistry problems to qubits with methods suited to near-term hardware.",
    },
  ],
};
