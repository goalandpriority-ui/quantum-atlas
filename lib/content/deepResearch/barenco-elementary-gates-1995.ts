import type { DeepProfile } from "../deepTypes";

export const barencoElementaryGates1995Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The claim in one sentence, and the two ways the paper counts",
      body: [
        "Stated plainly, the theorem is this: for every number of qubits n and every unitary matrix of size 2ⁿ × 2ⁿ, there is a finite circuit made only of controlled-NOT gates and one-qubit gates that equals that matrix exactly, and the circuit needs no qubits beyond the n it acts on. “Exactly” matters. The paper is not approximating anything in its main results; the one-qubit gates are allowed to have any real rotation angles, and with that freedom every target is reached on the nose.",
        "The second half of the paper is accounting, and it is easy to misread the numbers unless you know which unit is being counted. Through Sections 2 to 7, a basic operation is either a one-qubit gate, written ∧0(U), or a controlled-NOT, written ∧1(σx) and called XOR. Each costs one, regardless of angle. In Section 8 the unit changes: any two-qubit unitary at all counts as one operation. The Toffoli gate therefore costs “at most 16” in one place and “5” in another, and both statements are correct in their own unit.",
        "The notation ∧m(U) is the paper’s compact name for a controlled gate: m control bits, one target bit, and U applied to the target only when every control is 1. It makes the paper’s results easy to state. A controlled-NOT is ∧1(σx), the Toffoli gate is ∧2(σx), a controlled-Hadamard is ∧1(H), and the general object of Section 7 is ∧n−1(U), a gate on n bits with n − 1 controls.",
      ],
    },
    {
      heading: "The ladder of constructions, from one control to n − 1",
      body: [
        "The paper builds its results in a chain, each step reusing the one before. The table lists the main rungs with the costs as the paper states them. “Work bits” means spare qubits the construction may borrow; “borrowed, any value” means the spare bit can be in an unknown state, possibly entangled with other qubits, and is returned unchanged, which is what is now called a dirty ancilla.",
      ],
      table: {
        caption: "Main constructions in Barenco et al. (1995), with the costs stated in the paper (full text opened 29 December 2026). Basic operations are one-qubit gates and CNOTs unless the row says otherwise.",
        headers: ["Result", "Gate built", "Work bits", "Cost stated in the paper"],
        rows: [
          ["Corollary 5.3", "∧1(U), any one-qubit U", "None", "At most 6: four one-qubit gates, two CNOTs"],
          ["Lemma 5.4", "∧1(W) with W = Rz(α)·Ry(θ)·Rz(α)", "None", "Two one-qubit gates on the target suffice, and only for this form"],
          ["Corollary 6.2", "∧2(U), Toffoli included", "None", "At most 16: eight one-qubit gates, eight CNOTs"],
          ["Lemma 7.1", "∧n−1(U)", "None", "2ⁿ⁻¹ − 1 controlled-V or V† gates and 2ⁿ⁻¹ − 2 CNOTs; for n = 3 to 8, 3·2ⁿ⁻¹ − 4 CNOTs and 2·2ⁿ⁻¹ one-qubit gates"],
          ["Lemma 7.2", "∧m(σx), m from 3 to ⌈n/2⌉, on n ≥ 5 bits", "Borrowed, any value", "4(m − 2) Toffoli gates"],
          ["Corollary 7.4", "∧n−2(σx) on n ≥ 7 bits", "One borrowed bit", "8(n − 5) Toffolis, or 48n − 204 basic operations"],
          ["Corollary 7.6", "∧n−1(U)", "None", "Θ(n²), stated as 48n² + O(n)"],
          ["Lemma 7.7", "Any non-scalar ∧n−1(U)", "Any", "At least n − 1 basic operations"],
          ["Lemma 7.8", "∧n−1(U) to accuracy ε", "None", "Θ(n log(1/ε))"],
          ["Corollary 7.12", "∧n−2(U) on n bits", "One bit fixed at 0, returned", "Θ(n)"],
          ["Section 8", "Arbitrary n-bit unitary", "None", "Θ(n³4ⁿ) two-qubit gates"],
        ],
      },
      after: [
        "Two features of the ladder are worth noticing. First, the cost of a multi-controlled gate depends strongly on whether a spare qubit is available: with one borrowed bit the cost is linear in n (Corollary 7.4), with none it is quadratic (Corollary 7.6), and with an exact construction that ignores both tricks it is exponential (Lemma 7.1). Second, the lower bound the paper can actually prove, n − 1, is far below every upper bound; the gap between them is where much of the later literature lives.",
      ],
    },
    {
      heading: "Worked example: a controlled-U for a gate with no convenient angles",
      body: [
        "The site’s CNOT and Controlled Gates and Gate Decomposition lessons apply the ABC recipe to the controlled-T, the controlled-Hadamard and a controlled-Ry. Here we pick a gate that exercises every part of the recipe at once, including the phase correction of Lemma 5.2: U = e^(iπ/5)·Rz(π/3)·Ry(π/2)·Rz(π/6), with the convention Rz(a) = diag(e^(−ia/2), e^(ia/2)). Numerically U ≈ [[0.6984 − 0.1106i, −0.6601 − 0.2534i], [0.4450 + 0.5495i, 0.1106 + 0.6984i]]. These angles are our illustration, chosen so that no two of them are equal and the phase is not a multiple of π/2.",
        "Each step below was checked in NumPy (check.py, run 29 December 2026).",
      ],
      bullets: [
        "Step 1, split off the phase. det U = e^(2iπ/5), so the phase is δ = π/5 and W = e^(−iπ/5)·U has determinant 1. W = Rz(α)·Ry(θ)·Rz(β) with α = π/3, θ = π/2, β = π/6.",
        "Step 2, build A, B and C. A = Rz(α)·Ry(θ/2) = Rz(π/3)·Ry(π/4). B = Ry(−θ/2)·Rz(−(α + β)/2) = Ry(−π/4)·Rz(−π/4). C = Rz((β − α)/2) = Rz(−π/12), which is diag(0.9914 + 0.1305i, 0.9914 − 0.1305i).",
        "Step 3, control off. The target sees A·B·C = Rz(π/3)·Ry(π/4)·Ry(−π/4)·Rz(−π/4)·Rz(−π/12) = Rz(π/3 − π/4 − π/12) = Rz(0) = I.",
        "Step 4, control on. Conjugating by X flips the sign of y and z rotations, so X·B·X = Ry(π/4)·Rz(π/4). Then A·X·B·X·C = Rz(π/3)·Ry(π/2)·Rz(π/4 − π/12) = Rz(π/3)·Ry(π/2)·Rz(π/6) = W.",
        "Step 5, restore the phase. W differs from U by e^(iπ/5). Put the phase gate P(π/5) = diag(1, e^(iπ/5)) on the control qubit; it multiplies only the control-is-1 branch by e^(iπ/5).",
        "Step 6, the circuit in time order: C on the target, CNOT, B on the target, CNOT, A on the target, and P(π/5) on the control. NumPy confirms that the 4 × 4 product equals controlled-U to machine precision. On input |1⟩|0⟩ the output is |1⟩ ⊗ (0.6984 − 0.1106i, 0.4450 + 0.5495i), which is the first column of U.",
        "Step 7, count. Four one-qubit gates (A, B, C, P) and two CNOTs: exactly the bound of Corollary 5.3, with nothing to spare for a generic U.",
      ],
      after: [
        "Leaving out the phase gate is the most common error with this recipe, and the check shows why it matters. Without P(π/5) the circuit equals controlled-W, not controlled-U. For a control fixed at 0 or 1 the two differ only by an overall phase on the output, but if the control is in a superposition the phase e^(iπ/5), about 36 degrees, appears between the two branches and changes interference later in the circuit.",
        "Lemma 5.4 can be seen in the same numbers. If we had chosen β equal to α, then C = Rz((β − α)/2) = Rz(0) would be the identity, and only A and B would be needed on the target. NumPy confirms this for α = π/3 and θ = π/2. The lemma says the converse also holds: two one-qubit gates on the target are enough only when the outer z-angles of W are equal.",
      ],
    },
    {
      heading: "Second worked example: the square-root network of Lemma 6.1 for the same U",
      body: [
        "Lemma 6.1 builds ∧2(U), a doubly controlled U, from three controlled gates that use a square root V of U, plus two CNOTs. The Toffoli and Fredkin Gates lesson uses it with V = √X. To see that nothing depends on X being special, we apply it to the U of the previous section, whose square root has no simple closed form.",
        "Finding V: the eigenvalues of U are e^(−2iπ/15) and e^(8iπ/15) (phases −0.1333π and 0.5333π; their sum 6π/15 = 2π/5 matches det U). Taking the square root of each eigenvalue and keeping the eigenvectors gives V ≈ [[0.9128 − 0.0069i, −0.4077 − 0.0214i], [0.3424 + 0.2223i, 0.7344 + 0.5422i]], with eigenvalues e^(−iπ/15) and e^(4iπ/15). Any of the four sign choices for the two square roots would also work, since each gives V² = U.",
        "The network, in time order, is: controlled-V from bit 2 onto the target, CNOT from bit 1 onto bit 2, controlled-V† from bit 2 onto the target, CNOT from bit 1 onto bit 2 again, and controlled-V from bit 1 onto the target. Tracing the four control settings shows what the target receives. With bits (x1, x2) = (0, 0) it gets nothing. With (0, 1) it gets V and then V†, which cancel. With (1, 0) the first CNOT turns bit 2 into 1, so the target gets V† and then V from bit 1, which cancel. With (1, 1) it gets V from bit 2; the CNOT turns bit 2 into 0, so V† is skipped; then V from bit 1. The total is V·V = U, exactly when both controls are 1.",
      ],
      code: {
        caption: "Checking Lemma 6.1 for the example U. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "U = np.exp(1j*np.pi/5) * Rz(np.pi/3) @ Ry(np.pi/2) @ Rz(np.pi/6)",
          "w, S = np.linalg.eig(U)",
          "V = S @ np.diag(np.sqrt(w)) @ np.linalg.inv(S)       # V @ V == U",
          "net = (gate(0, 2, V) @ gate(0, 1, X) @ gate(1, 2, V.conj().T)",
          "       @ gate(0, 1, X) @ gate(1, 2, V))               # rightmost acts first",
          "CCU = np.eye(8, dtype=complex); CCU[6:, 6:] = U",
          "print(np.allclose(V @ V, U), np.allclose(net, CCU))",
          "print(np.abs(net - CCU).max())",
          "# output:",
          "# True True",
          "# 6.661338147750939e-16",
        ],
      },
      after: [
        "The listing is an excerpt; the full 22-line script defines Rz, Ry and a helper gate(ctrl, targ, G) that builds the 8 × 8 matrix of a controlled one-qubit gate. Counting the cost: each controlled-V or controlled-V† is a ∧1 gate and so costs at most two CNOTs and four one-qubit gates by Corollary 5.3. Three of them plus the two CNOTs give 3 × 2 + 2 = 8 CNOTs, which is the CNOT figure of Corollary 6.2. Naively that also gives 12 one-qubit gates; the corollary’s figure of eight implies that neighbouring one-qubit gates on the same wire are merged.",
      ],
    },
    {
      heading: "Exponential, quadratic or linear: what a spare qubit is worth",
      body: [
        "Section 7 offers three routes to a gate with many controls, and the paper gives their costs as formulas. The table evaluates them side by side for k controls. The first column extends the square-root network of Lemma 7.1, whose total is (3·2ⁿ⁻¹ − 4) + 2·2ⁿ⁻¹ = 5·2ⁿ⁻¹ − 4 basic operations with n = k + 1 bits; the paper states this for n = 3 to 8, and rows beyond that apply the same formula for comparison only. The second column is Corollary 7.4, which needs one borrowed bit, so n = k + 2, and applies for k ≥ 5. The third is the leading term 48n² of Corollary 7.6, with the unknown O(n) remainder ignored. The last is the proven floor of Lemma 7.7.",
      ],
      table: {
        caption: "Basic operations (one-qubit gates plus CNOTs) for a gate with k controls, evaluated from the paper’s formulas for this page (check.py, 29 December 2026). Columns 2 and 4 are for a general U; column 3 is for a NOT target.",
        headers: ["Controls k", "Lemma 7.1, no spare bit: 5·2ᵏ − 4", "Corollary 7.4, one borrowed bit: 48(k + 2) − 204", "Corollary 7.6 leading term: 48(k + 1)²", "Lemma 7.7 floor: k"],
        rows: [
          ["2", "16", "—", "432", "2"],
          ["3", "36", "—", "768", "3"],
          ["4", "76", "—", "1,200", "4"],
          ["5", "156", "132", "1,728", "5"],
          ["6", "316", "180", "2,352", "6"],
          ["7", "636", "228", "3,072", "7"],
          ["8", "1,276", "276", "3,888", "8"],
          ["10", "5,116", "372", "5,808", "10"],
          ["12", "20,476", "468", "8,112", "12"],
          ["15", "163,836", "612", "12,288", "15"],
        ],
      },
      after: [
        "Three lessons come out of the arithmetic. The quadratic construction, the paper’s answer to “can it be done without any workspace in polynomial cost?”, is not the cheapest choice for small gates: its leading term alone exceeds the exponential construction until 12 bits, that is 11 controls, where 48 × 144 = 6,912 falls below 5 × 2¹¹ − 4 = 10,236. That crossover is approximate because the O(n) term is unknown. Second, a single borrowed qubit, which does not even need a known value, turns the cost linear: 612 operations at 15 controls against 163,836. Third, every column sits far above the provable floor of k, which says only that each control must be touched at least once.",
        "The borrowed-bit idea is simple enough to check by hand in its smallest case, the pattern of Lemma 7.2 with three controls c1, c2, c3, one borrowed bit a and target t, as reconstructed and verified for this page. Apply four Toffolis in turn: (c3, a → t), (c1, c2 → a), (c3, a → t), (c1, c2 → a). Take all controls 1, a = 1 and t = 0. The first Toffoli flips t to 1, the second flips a to 0, the third does nothing because a is 0, and the fourth flips a back to 1. The target has flipped once and a is restored. With c1 = 0 instead, the second and fourth gates do nothing and the first and third flip t twice, so t is unchanged. Our script ran all 32 inputs and found the target correct and a restored in every case, whatever a started as.",
      ],
    },
    {
      heading: "Section 8’s parameter count and the records that followed",
      body: [
        "Section 8 conjectures a lower bound by counting parameters, an argument short enough to reconstruct. A unitary on n qubits, ignoring its global phase, has 4ⁿ − 1 real parameters. A final layer of one-qubit gates contributes 3 per qubit, so 3n. A general two-qubit gate has 16 parameters, but one is a global phase and 6 can be pushed into the one-qubit gates on its two wires, leaving at most 16 − 1 − 6 = 9 genuinely new ones. So at least (4ⁿ − 3n − 1)/9 two-qubit gates are needed for a generic target. For three qubits this is (64 − 9 − 1)/9 = 6, and the paper’s Section 8 names six for an arbitrary three-bit unitary. The paper calls the bound a conjecture because a parameter count of this kind is suggestive rather than a proof.",
        "Later authors counted CNOTs instead of arbitrary two-qubit gates. Shende, Markov and Bullock proved in 2004 that almost all n-qubit operators need at least ⌈(4ⁿ − 3n − 1)/4⌉ CNOTs, the same numerator with 4 in place of 9, and that three CNOTs and fifteen one-parameter rotations suffice and are generically necessary for two qubits. Vatan and Williams reached the same three-CNOT upper bound independently and showed that a purely real two-qubit gate needs at most two. For larger n, Möttönen, Vartiainen, Bergholm and Salomaa gave 4ⁿ − 2ⁿ⁺¹ CNOTs in 2004, and Shende, Bullock and Markov’s quantum Shannon decomposition, published in 2006, reached (23/48)·4ⁿ − (3/2)·2ⁿ + 4/3.",
      ],
      table: {
        caption: "Lower bounds and best-known CNOT counts for an arbitrary n-qubit unitary. Column 2 evaluated from the Section 8 formula of Barenco et al. (1995) for this page; columns 3 to 5 as tabulated by Shende, Bullock and Markov (2006), and recomputed from their formulas in check.py on 29 December 2026.",
        headers: ["Qubits n", "Barenco conjecture, two-qubit gates: (4ⁿ − 3n − 1)/9", "Proven CNOT lower bound: ⌈(4ⁿ − 3n − 1)/4⌉", "Möttönen et al. 2004: 4ⁿ − 2ⁿ⁺¹ CNOTs", "Quantum Shannon decomposition, optimised (2006)"],
        rows: [
          ["2", "1", "3", "8", "3"],
          ["3", "6", "14", "48", "20"],
          ["4", "27", "61", "224", "100"],
          ["5", "112", "252", "960", "444"],
          ["6", "453", "1,020", "3,968", "1,868"],
          ["7", "1,818", "4,091", "16,128", "7,660"],
        ],
      },
      after: [
        "The columns use different units, so they should not be compared across directly: the first counts arbitrary two-qubit gates, the others count CNOTs. Within the CNOT columns, the 2006 counts sit less than a factor of two above the lower bound, which is the claim Shende, Bullock and Markov make for their method. Barenco et al. gave no constant for their own Θ(n³4ⁿ) construction, so it cannot be placed in the table as a number; the 2024 survey by Yan and co-authors describes the line of work as bringing the general bound down from O(n³4ⁿ) to the 23/48 formula.",
        "Möttönen and co-authors also introduced a building block that the paper did not have: a uniformly controlled rotation, in which a different angle is applied to the target for each setting of k controls. They implement it as an alternating sequence of 2ᵏ CNOTs and 2ᵏ one-qubit rotations. That gadget now underlies standard state-preparation circuits, covered on the site’s Quantum State Preparation page.",
      ],
    },
    {
      heading: "From the blackboard to ion traps and compilers",
      body: [
        "The first laboratory Toffoli gates showed both the value and the limits of the paper’s cost model. Monz and co-workers reported in 2009 a Toffoli gate on three trapped calcium-40 ions. Instead of decomposing it into CNOTs, they used the ions’ shared motion as a carrier of the control information, which they say needs about half the resources of a decomposition into two-qubit gates. They report a process fidelity of 71(3)% from tomography, a truth-table fidelity of about 81(5)%, and a gate time of 1.5 ms. For comparison they estimate that a six-CNOT decomposition with their two-ion gate fidelity of 92.6% would reach about 0.926⁶ ≈ 63% and take about three times as long, an estimate they call optimistic. The point for readers of the 1995 paper is that counting gates is a model: a hardware-native multi-qubit operation can beat the best decomposition.",
        "On the compiler side, two recent papers revisit Section 7 directly. Da Silva and Park (arXiv, 2022) give an ancilla-free construction for a gate with n controls whose depth is 8n − 12, linear in n, where the paper’s quadratic construction has gate count and depth that grow as n². They ran tests on IBM devices, ibm_hanoi with 27 qubits and ibmq_guadalupe with 16, and report that their method has greater depth than the alternatives for small n, with a break-even point at n = 6 in those runs. Khattar and Gidney (Quantum, 2025) introduce conditionally clean ancillas, qubits borrowed from the system that can be treated as being in a known state within part of a computation, and build an n-controlled NOT from 2n Toffolis in O(log n) depth given two clean ancillas.",
      ],
      table: {
        caption: "Costs of a three-qubit Toffoli or doubly controlled gate, by source. Experimental values are the authors’ reported figures.",
        headers: ["Source and year", "What is counted", "Reported cost or result"],
        rows: [
          ["Barenco et al. 1995, Corollary 6.2", "One-qubit gates and CNOTs, any ∧2(U)", "At most 8 one-qubit gates and 8 CNOTs"],
          ["Barenco et al. 1995, Section 8", "Arbitrary two-qubit gates, exact Toffoli", "5"],
          ["Barenco et al. 1995, Section 8", "Arbitrary two-qubit gates, Toffoli up to signs", "3"],
          ["Shende and Markov 2008", "CNOTs, exact Toffoli", "6, proven optimal; at least 2n for the n-qubit analogue"],
          ["Monz et al. 2009 (experiment)", "One sequence using the ions’ shared motion", "Process fidelity 71(3)%, 1.5 ms"],
          ["Monz et al. 2009, authors’ estimate", "Six CNOTs at 92.6% each", "About 63%"],
        ],
      },
    },
    {
      heading: "What the paper is often credited with, and what it actually proved",
      body: [
        "Because the paper is cited for nearly every statement about gate decomposition, it is often credited with results that came later or earlier. The corrections below are checked against the full text and the follow-up papers listed in the references.",
      ],
      bullets: [
        "“Barenco et al. proved that three CNOTs suffice for any two-qubit gate.” They did not. That bound is from Vatan and Williams and from Shende, Markov and Bullock, both 2004.",
        "“The paper found the first universal gate set.” Its own introduction credits earlier universality results to Deutsch, DiVincenzo, Barenco and Lloyd. What was new was that a classical, non-universal two-bit gate becomes universal when combined with one-qubit gates, with exact constructions, no workspace, and gate counts.",
        "“The Toffoli gate needs six CNOTs, as shown by Barenco.” The paper’s general bound is eight CNOTs for any doubly controlled gate. The six-CNOT optimum for the Toffoli is Shende and Markov’s 2008 result.",
        "“CNOT plus one-qubit gates is a finite gate set.” It is not: the one-qubit gates form a continuous family. Fault-tolerant machines use finite sets such as Clifford plus T and approximate the rest, which is a different question from the one this paper answers.",
        "“Many-controlled gates need ancilla qubits.” The paper shows the opposite: none are needed, at quadratic cost. Spare qubits only make the gates cheaper.",
        "“Universal means every computation is efficient.” The paper’s own Section 8 count is exponential in n, and the authors note that the general method is unlikely to give efficient circuits for the unitaries that matter in algorithms.",
      ],
    },
    {
      heading: "Questions this paper left open, and where they stand",
      body: [
        "Some of the paper’s open ends have been closed. The cost of a general two-qubit gate is settled at three CNOTs, and the cost of an arbitrary n-qubit unitary is pinned to within a factor of two by the 2004 lower bound and the 2006 quantum Shannon decomposition. The exact Toffoli is settled at six CNOTs.",
        "Others remain active. For a gate with many controls and no spare qubit, the provable lower bounds are linear, n − 1 in this paper and 2n CNOTs for the n-qubit Toffoli in Shende and Markov’s 2008 paper, while the constructions in the papers opened for this page trade gate count against depth and ancilla type in different ways; the da Silva and Park and Khattar and Gidney results are recent steps, not a final answer. The paper’s Section 8 belief that 5 two-qubit gates is minimal for the Toffoli was supported only by numerical evidence there, and we did not find a proof in the sources opened for this page.",
        "Finally, the cost model itself has shifted. On error-corrected hardware the expensive resource is usually the number of non-Clifford gates, such as T gates or Toffolis, rather than CNOTs, so modern papers such as Khattar and Gidney’s report Toffoli counts and depth. The 1995 question, how many elementary gates a controlled operation needs, is still asked, but with a different gate standing in for “elementary”.",
      ],
    },
  ],
  refs: [
    {
      title: "Elementary gates for quantum computation (Barenco, Bennett, Cleve, DiVincenzo, Margolus, Shor, Sleator, Smolin, Weinfurter)",
      url: "https://arxiv.org/abs/quant-ph/9503016",
      publisher: "arXiv (published in Physical Review A 52, 3457, 1995)",
      note: "Opened 29 December 2026. Checked the title, the nine authors, the submission date of 23 March 1995, the abstract and the DOI 10.1103/PhysRevA.52.3457. The full text at arxiv.org/pdf/quant-ph/9503016 was also opened that day: checked the affiliations, the ∧m(U) notation, Lemma 4.3, Corollaries 5.3 and 6.2, Lemma 5.4, Lemma 6.1, Lemmas 7.1, 7.2, 7.7 and 7.8, Corollaries 7.4, 7.6 and 7.12, and the Section 8 counts (5 and 3 two-bit gates for the Toffoli, 13 for the four-bit Toffoli, Θ(n³4ⁿ) for general unitaries, the dimension-counting conjecture).",
    },
    {
      title: "Minimal Universal Two-qubit Quantum Circuits (Shende, Markov, Bullock)",
      url: "https://arxiv.org/pdf/quant-ph/0308033",
      publisher: "arXiv (published in Physical Review A 69, 062321, 2004)",
      note: "Opened 29 December 2026. Full text read; checked Theorem VI.1 (fifteen Ry and Rz gates and three CNOTs suffice for any two-qubit operator), Corollary III.2 (almost all need three CNOTs and fifteen one-qubit gates), Proposition III.1 (the ⌈(4ⁿ − 3n − 1)/4⌉ CNOT lower bound) and the statement that the basic and elementary gate libraries were introduced by Barenco et al.",
    },
    {
      title: "Optimal Quantum Circuits for General Two-Qubit Gates (Vatan, Williams)",
      url: "https://arxiv.org/abs/quant-ph/0308006",
      publisher: "arXiv (published in Physical Review A 69, 032315, 2004)",
      note: "Opened 29 December 2026. Checked the abstract: at most 3 CNOTs and 15 elementary one-qubit gates for a general two-qubit gate, at most 2 CNOTs and 12 one-qubit gates for a purely real one, and the journal reference.",
    },
    {
      title: "Quantum Circuits for General Multiqubit Gates (Möttönen, Vartiainen, Bergholm, Salomaa)",
      url: "https://arxiv.org/pdf/quant-ph/0404089",
      publisher: "arXiv (published in Physical Review Letters 93, 130502, 2004)",
      note: "Opened 29 December 2026. Full text read; checked the CNOT count 4ⁿ − 2ⁿ⁺¹ and one-qubit count 4ⁿ of the cosine-sine method, its values 8, 48 and 224 for n = 2, 3 and 4, and the uniformly controlled rotation built from 2ᵏ CNOTs and 2ᵏ rotations.",
    },
    {
      title: "Synthesis of Quantum Logic Circuits (Shende, Bullock, Markov)",
      url: "https://arxiv.org/pdf/quant-ph/0406176",
      publisher: "arXiv (published in IEEE Transactions on Computer-Aided Design 25(6), 1000–1010, 2006)",
      note: "Opened 29 December 2026. Full text read; checked the optimised quantum Shannon decomposition count (23/48)·4ⁿ − (3/2)·2ⁿ + 4/3, Table 1 values for n = 2 to 7 (3, 20, 100, 444, 1868, 7660) and the lower-bound row (3, 14, 61, 252, 1020, 4091), and the listing of Barenco et al. as O(n³4ⁿ).",
    },
    {
      title: "On the CNOT-cost of TOFFOLI gates (Shende, Markov)",
      url: "https://arxiv.org/abs/0803.2316",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Checked the abstract: six CNOTs are optimal for the three-qubit Toffoli, at least 2n CNOTs for its n-qubit analogue, and the classification of three-qubit diagonal operators; submitted March 2008.",
    },
    {
      title: "Realization of the quantum Toffoli gate with trapped ions (Monz et al.)",
      url: "https://arxiv.org/pdf/0804.0082",
      publisher: "arXiv (published in Physical Review Letters 102, 040501, 2009)",
      note: "Opened 29 December 2026. Full text read; checked three 40Ca+ ions, process fidelity 71(3)%, truth-table fidelity about 81(5)%, gate time 1.5 ms, the statement of half the resources of a two-qubit-gate decomposition, and the six-CNOT estimate (92.6%)⁶ ≈ 63%.",
    },
    {
      title: "Linear-depth quantum circuits for multiqubit controlled gates (da Silva, Park)",
      url: "https://arxiv.org/pdf/2203.11882",
      publisher: "arXiv",
      note: "Opened 29 December 2026. Full text read; checked the ancilla-free construction with depth 8n − 12 for n controls, the description of Barenco et al.’s decomposition as growing quadratically, the IBM test devices ibm_hanoi (27 qubits) and ibmq_guadalupe (16 qubits), and the reported break-even at n = 6.",
    },
    {
      title: "Rise of conditionally clean ancillae for efficient quantum circuit constructions (Khattar, Gidney)",
      url: "https://arxiv.org/abs/2407.17966",
      publisher: "arXiv (published in Quantum 9, 1752, 2025)",
      note: "Opened 29 December 2026. Checked the abstract: n-controlled NOT from 2n Toffolis in O(log n) depth given 2 clean ancillae, the definition of conditionally clean ancillae, and the journal reference with DOI 10.22331/q-2025-05-21-1752.",
    },
    {
      title: "Quantum Circuit Synthesis and Compilation Optimization: Overview and Prospects (Yan et al.)",
      url: "https://arxiv.org/abs/2407.00736",
      publisher: "arXiv (2024 survey)",
      note: "Opened 29 December 2026. The HTML full text at arxiv.org/html/2407.00736v2 was also read; checked the authors, the survey’s scope (circuit synthesis, optimisation, mapping and routing) and its summary that CNOT upper bounds for general unitaries fell from O(n³4ⁿ) to (23/48)·4ⁿ − (3/2)·2ⁿ + 4/3.",
    },
  ],
};
