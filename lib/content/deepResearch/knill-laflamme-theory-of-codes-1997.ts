import type { DeepProfile } from "../deepTypes";

export const knillLaflammeTheoryOfCodes1997Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Two equations, and what each one forbids",
      body: [
        "Theorem 3.2 is easiest to read as a table. Take an orthonormal basis of the code, |0_L⟩ and |1_L⟩ for one logical qubit, and list the error operators A_1, A_2, …. For every ordered pair (a, b), form the 2 × 2 matrix whose entries are ⟨i_L|A_a†A_b|j_L⟩. The theorem says the code can be given a perfect recovery for that error set exactly when each of these little matrices is a multiple of the identity: zero off the diagonal (the paper’s Eq. 20) and equal on the diagonal (Eq. 19). Collecting the multiples gives a Hermitian matrix c_ab, and with the code projector P the whole statement compresses to P A_a†A_b P = c_ab P.",
        "Each half rules out a different failure. A nonzero off-diagonal entry means that error b applied to |1_L⟩ overlaps with error a applied to |0_L⟩, so after the noise some state could have come from either code word; no operation can then separate them. Unequal diagonal entries are subtler. With a = b, ⟨i_L|A_a†A_a|i_L⟩ is the probability that error a occurs when code word i is stored. If it depends on i, the very fact that error a happened is evidence about the logical state, and extracting it, as any recovery must, acts like a partial measurement of the logical qubit. With a ≠ b the diagonal terms describe how the two errors interfere, and they too must not depend on the code word.",
        "Because the conditions are bilinear in the errors, they hold for every linear combination of the listed operators once they hold for the list. This is why it suffices to check a basis of the noise, for example the Paulis I, X, Y and Z on each qubit, and why a code that corrects those corrects every single-qubit error. Diagonalising c_ab gives new error operators that send the code to mutually orthogonal subspaces, one for each nonzero eigenvalue; a zero eigenvalue marks a combination of errors that does nothing to the code. Codes with such zero eigenvalues are called degenerate in later work. Detecting an error, as opposed to correcting it, needs only the weaker condition P A P = c_A P for each error alone.",
      ],
    },
    {
      heading: "How Theorem 3.2 builds a recovery from nothing but inner products",
      body: [
        "The proof is constructive, and following it shows why the two equations are enough. Start with Theorem 3.1: a recovery R = {R_r} works for an interaction A if and only if every product R_r A_a restricted to the code is a number times the identity. Then each error is undone up to a scalar, and the scalars add up to probability one by completeness. The remaining task is to build such R_r from the conditions alone.",
        "Step one: for each code word |i_L⟩ collect the states A_a|i_L⟩ and call their span V^i. Eq. 20 makes V^0, V^1, … mutually orthogonal, so a measurement can tell which V^i a state is in without disturbing anything else. Step two: Eq. 19 says the inner products among the A_a|i_L⟩ are the same for every i, so the vectors in V^0 and in V^1 have the same geometry and a single unitary U_i maps A_a|0_L⟩ to A_a|i_L⟩ for all a at once. Step three: pick an orthonormal basis |ν_r^0⟩ of V^0, carry it to every V^i with U_i, and let R_r = V_r Σ_i |ν_r^i⟩⟨ν_r^i|, where the unitary V_r sends |ν_r^i⟩ back to |i_L⟩. The paper’s Eq. 25 then reads R_r A_a|Ψ⟩ = β_ar|Ψ⟩ for every encoded state |Ψ⟩.",
        "The number of recovery operators equals the dimension of V^0, not the number of errors. In the paper’s two-qubit example on code words |00⟩ and |11⟩, three interaction operators A_0, A_1, A_2 depending on a parameter q give images of |00⟩ that span only two dimensions, because, as the authors note, one image is a linear combination of the other two. Two recovery operators, R_0 = |00⟩⟨00| + |11⟩⟨11| and R_1 = |00⟩⟨10| + |11⟩⟨01|, suffice. The same example shows A_0|00⟩ and A_1|00⟩ overlapping, which a classical decoder could never tolerate.",
        "We rechecked this example numerically at q = 0.1. One caution: in the text we extracted from the PDF, A_2 carries minus signs on the entries |00⟩ → |10⟩ and |11⟩ → |11⟩, and with those signs the diagonal condition fails for the pair (A_0, A_2): ⟨00|A_0†A_2|00⟩ = +0.2 but ⟨11|A_0†A_2|11⟩ = −0.2. Moving the second minus sign to the entry |11⟩ → |01⟩ makes every condition hold and makes both recovery operators work, so we used that reading for the table below and flag the sign as unverified against the printed page.",
      ],
      table: {
        caption: "The two-qubit example at q = 0.1, with A_2’s second minus sign on |11⟩ → |01⟩ (our reading). Each entry is the number β with R_r A_a = β × identity on the code. Computed for this page in NumPy.",
        headers: ["Recovery operator", "A_0 (no error)", "A_1", "A_2"],
        rows: [
          ["R_0 = |00⟩⟨00| + |11⟩⟨11|", "√(1 − 2q) = 0.894427", "√(q/2) = 0.223607", "√(q/2) = 0.223607"],
          ["R_1 = |00⟩⟨10| + |11⟩⟨01|", "0", "0.223607", "−0.223607"],
          ["Check", "|β|² sum over all six entries", "= 0.8 + 4 × 0.05", "= 1.000000"],
        ],
      },
      after: [
        "The squared coefficients add to one: the input is recovered with probability one. The overlap ⟨00|A_0†A_1|00⟩ = √(1 − 2q)√(q/2) = 0.2 is nonzero, yet the same overlap appears for |11⟩, so it carries no logical information and does no harm.",
      ],
    },
    {
      heading: "Worked example: the four-qubit code against amplitude damping, entry by entry",
      body: [
        "To see the conditions doing real work we test a code the paper does not discuss: the four-qubit code of Leung, Nielsen, Chuang and Yamamoto (1997), with |0_L⟩ = (|0000⟩ + |1111⟩)/√2 and |1_L⟩ = (|0011⟩ + |1100⟩)/√2, against amplitude damping, the noise of energy loss. Its one-qubit Kraus operators are A_0 = diag(1, √(1 − γ)), the no-decay branch, and A_1 = √γ |0⟩⟨1|, a decay, with γ the probability that |1⟩ decays. We use γ = 0.1 as an illustration.",
        "Step 1, the error list. Take E_0 = A_0 ⊗ A_0 ⊗ A_0 ⊗ A_0 (no decay anywhere) and E_k = A_1 on qubit k with A_0 on the others, for k = 1 to 4. These five are the events of probability order 1 and γ; two or more decays are order γ² and left out of the list.",
        "Step 2, the off-diagonal entries. A decay on qubit k turns one 1 into a 0, so E_k|0_L⟩ lives on strings with three 1s or none, while E_k|1_L⟩ lives on strings with exactly one 1. These never overlap, and E_0 does not change any string. All 25 entries ⟨0_L|E_a†E_b|1_L⟩, and their mirror images, come out exactly 0, so Eq. 20 holds.",
        "Step 3, the diagonal entries for the no-decay event. E_0†E_0 multiplies a string with m ones by (1 − γ)^m. For |0_L⟩ the strings have m = 0 and m = 4, giving (1 + (1 − γ)⁴)/2 = 0.82805. For |1_L⟩ both strings have m = 2, giving (1 − γ)² = 0.81. The mismatch is 0.01805, which equals (γ(2 − γ))²/2 exactly.",
        "Step 4, the diagonal entries for one decay. For E_1, only strings with a 1 on qubit 1 contribute. In |0_L⟩ that is |1111⟩, giving γ(1 − γ)³/2 = 0.03645; in |1_L⟩ it is |1100⟩, giving γ(1 − γ)/2 = 0.045. The other three qubits give the same numbers by symmetry. All cross terms E_a†E_b with a ≠ b vanish on both code words, because different decays leave different strings.",
        "Step 5, where the mismatch comes from. Expand E_0†E_0 = Π_k (1 − γ n_k), with n_k = |1⟩⟨1| on qubit k. The first-order term −γ Σ n_k has the same expectation, 2, on both code words, so the code passes at first order. The second-order term γ² Σ_(j<k) n_j n_k has expectation 3 on |0_L⟩ (all six pairs of 1s in |1111⟩, weight one half) but 1 on |1_L⟩ (only pairs (1,2) and (3,4)). The difference, 2γ², is the leading part of the 0.01805. If the error list is idealised to I and the four bare jumps |0⟩⟨1|_k, the conditions hold exactly, with c = diag(1, ½, ½, ½, ½).",
      ],
      table: {
        caption: "Knill–Laflamme diagonal entries for the four-qubit code under amplitude damping at γ = 0.1 (illustrative value). Computed for this page in NumPy; closed forms derived above.",
        headers: ["Pair (a, b)", "⟨0_L|E_a†E_b|0_L⟩", "⟨1_L|E_a†E_b|1_L⟩", "Mismatch", "Closed form of mismatch"],
        rows: [
          ["(E_0, E_0)", "0.82805", "0.81", "+0.01805", "(γ(2 − γ))²/2 ≈ 2γ²"],
          ["(E_k, E_k), any k", "0.03645", "0.045", "−0.00855", "γ((1 − γ)³ − (1 − γ))/2 ≈ −γ²"],
          ["(E_a, E_b), a ≠ b", "0", "0", "0", "exact"],
          ["Any off-diagonal ⟨0_L|·|1_L⟩", "—", "—", "0 (all 25 pairs)", "exact"],
        ],
      },
      code: {
        caption: "Checking the conditions for the four-qubit code at γ = 0.1. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "import numpy as np",
          "from functools import reduce",
          "g = 0.1                                     # damping probability per qubit",
          "A0 = np.array([[1, 0], [0, np.sqrt(1 - g)]])",
          "A1 = np.array([[0, np.sqrt(g)], [0, 0]])",
          "def ket(s): return reduce(np.kron, [np.eye(2)[int(b)] for b in s])",
          "L0 = (ket(\"0000\") + ket(\"1111\")) / np.sqrt(2)",
          "L1 = (ket(\"0011\") + ket(\"1100\")) / np.sqrt(2)",
          "E = [reduce(np.kron, [A0] * 4)]            # no decay",
          "for k in range(4):                         # one decay on qubit k",
          "    ops = [A0] * 4; ops[k] = A1",
          "    E.append(reduce(np.kron, ops))",
          "worst_off, worst_diag = 0.0, 0.0",
          "for a in range(5):",
          "    for b in range(5):",
          "        M = E[a].T @ E[b]",
          "        worst_off = max(worst_off, abs(L0 @ M @ L1))",
          "        worst_diag = max(worst_diag, abs(L0 @ M @ L0 - L1 @ M @ L1))",
          "print(\"largest |<0L|Ea'Eb|1L>|:\", round(worst_off, 6))",
          "print(\"largest diagonal mismatch:\", round(worst_diag, 6))",
        ],
      },
      after: [
        "Output: largest |⟨0L|Ea†Eb|1L⟩| = 0.0 and largest diagonal mismatch = 0.01805, matching step 3.",
      ],
    },
    {
      heading: "What an order-γ² violation costs in fidelity",
      body: [
        "The conditions say the code is not perfect; they do not say how imperfect. To put a number on it we applied the full amplitude-damping channel on four qubits, all 16 Kraus products including multiple decays, followed by the transpose recovery (also called the Petz recovery), R(σ) = Σ_a P E_a† N^(−1/2) σ N^(−1/2) E_a P with N = Σ_a E_a P E_a†. This is a standard general-purpose recovery, not necessarily the best one for this code, so the fidelities below are lower bounds on what an optimised recovery can achieve.",
        "We report entanglement fidelity F_e, the measure Knill and Laflamme recommend in Section 5.3: the overlap with a maximally entangled state after one half has been encoded, damped, recovered and decoded. For the unencoded qubit it is (1 + √(1 − γ))²/4, which falls like 1 − γ/2. For the four-qubit code the loss falls like γ²: the ratio (1 − F_e)/γ² is 1.750 at γ = 0.001 and 1.762 at γ = 0.1. For comparison we ran the same recovery on the five-qubit code, which satisfies the exact conditions for every single-qubit Pauli error but, like the four-qubit code, only approximately for amplitude damping, because the no-decay operator contains terms on two or more qubits.",
      ],
      table: {
        caption: "Entanglement fidelity under amplitude damping on every qubit, with transpose recovery for the codes. γ values are illustrations. Computed for this page in NumPy 2.5.3.",
        headers: ["γ", "Unencoded qubit", "Four-qubit code", "Five-qubit code", "Four-qubit (1 − F_e)/γ²"],
        rows: [
          ["0.01", "0.994994", "0.999825", "0.999804", "1.753"],
          ["0.05", "0.974840", "0.995599", "0.995471", "1.761"],
          ["0.10", "0.949342", "0.982376", "0.982706", "1.762"],
          ["0.20", "0.897214", "0.930476", "0.934728", "1.738"],
        ],
      },
      after: [
        "Three things follow. First, at γ = 0.1 the four-qubit code cuts the infidelity from 0.0507 to 0.0176, a factor of about 2.9, and the advantage grows as γ shrinks because one loss is linear and the other quadratic. Second, the code stops helping near γ ≈ 0.315, where our root finder puts the crossing of the two curves. Third, with this recovery the four-qubit code is level with the five-qubit code: slightly better at small γ (coefficient 1.75 against about 2.07 at γ = 0.001) and slightly worse at γ = 0.1 and 0.2. The worst-case pure-state fidelity tells the same story: 0.9833 for the encoded qubit at γ = 0.1 against 0.9 for an unprotected |1⟩.",
        "This is the phenomenon Leung and coauthors described: one qubit fewer than Theorem 5.1 demands for perfect correction of arbitrary errors, bought by aiming at one known noise and accepting an error of second order. Their paper reports a fidelity of 1 − O(γ²) for their own recovery; our coefficients belong to the transpose recovery and are not theirs.",
      ],
    },
    {
      heading: "Five qubits as a floor: Theorem 5.1 and the four-qubit impossibility",
      body: [
        "Section 5 asks how small a code can be when the noise is independent and arbitrary on each qubit. The naive count goes like the classical Hamming bound: a non-degenerate code on r qubits for one logical qubit must fit the two code words and their images under the 3r single-qubit Paulis into orthogonal places, so 2(1 + 3r) ≤ 2^r. That gives r ≥ 5, with equality at r = 5, where 2 × 16 = 32 = 2⁵. The authors point out that this count is incomplete, because degenerate codes do not need orthogonal images, so it does not by itself rule out four qubits.",
        "Their argument for r = 4 uses reduced density matrices instead. Write the code words in the 16-dimensional basis and trace out qubits 3 and 4, giving ρ⁰ and ρ¹ for the first two qubits. Arbitrary errors on qubits 3 and 4 must keep the two code words distinguishable, which forces ρ⁰ρ¹ = 0. Arbitrary errors on qubits 1 and 2 must not reveal which code word is present, which forces ρ⁰ = ρ¹. Together these give (ρ⁰)² = 0 for a Hermitian matrix, so ρ⁰ = 0, impossible for a density matrix with trace one. Hence no four-qubit code corrects an arbitrary single error, and five is the minimum.",
        "Theorem 5.1 generalises this to r ≥ 4e + ⌈log₂K⌉ for e errors and K code words; its proof was deferred to later work. With one logical qubit and the code distance d = 2e + 1 it reads r − 1 ≥ 2(d − 1), the quantum analogue of the classical Singleton bound n − k ≥ d − 1. For e ≥ 2 it asks for fewer qubits than the non-degenerate Hamming count, but unlike that count it holds for degenerate codes too.",
      ],
      table: {
        caption: "Smallest qubit count r for one logical qubit (K = 2) and e arbitrary errors: Theorem 5.1 against the non-degenerate Hamming count 2 Σ_(j≤e) C(r, j) 3^j ≤ 2^r. Computed for this page.",
        headers: ["Errors e", "Theorem 5.1 (any code)", "Hamming count (non-degenerate codes)", "Check at the Hamming minimum"],
        rows: [
          ["1", "r ≥ 5", "r ≥ 5", "2 × 16 = 32 ≤ 32"],
          ["2", "r ≥ 9", "r ≥ 10", "2 × 436 = 872 ≤ 1024"],
          ["3", "r ≥ 13", "r ≥ 15", "2 × 13,276 = 26,552 ≤ 32,768"],
        ],
      },
      after: [
        "The four-qubit code of the previous section does not break this theorem. It corrects one known type of error, and only to first order; Theorem 5.1 is about perfect correction of every operator on any single qubit.",
      ],
    },
    {
      heading: "Two fidelities, a phase-damping warm-up and the binomial tail",
      body: [
        "The paper’s opening example deserves a check of its own. Phase damping multiplies a qubit’s coherence by e^(−γ). The authors write it with A_0 = diag(1, e^(−γ)) and A_1 = diag(0, √(1 − e^(−2γ))), then rewrite it as a₊I and a₋σ_z with a₊ = √((1 + e^(−γ))/2) and a₋ = √((1 − e^(−γ))/2). We confirmed numerically that both Kraus sets give the same channel (identical Choi matrices at γ = 0.1 and 0.01). The unencoded minimum fidelity is (1 + e^(−γ))/2: 0.952419 at γ = 0.1.",
        "The three-qubit code with code words (|0⟩ + |1⟩)^⊗3 and (|0⟩ − |1⟩)^⊗3 and recovery operators P_L and P_L σ_z^j fails only when two or three qubits suffer a phase flip, which has probability 3a₋⁴a₊² + a₋⁶. Simulating the code with its four recovery operators gives minimum fidelity 0.993424 at γ = 0.1 and 0.999926 at γ = 0.01, exactly 1 − (3a₋⁴a₊² + a₋⁶), and close to the paper’s approximation 1 − (3/4)γ² (0.9925 and 0.999925). The printed Eq. 18, 1 − (a₋³ + 3a₋²a₊), matches this if its symbols are read as the probabilities a₋² and a₊²; read as amplitudes, it would not give the stated (3/4)γ².",
        "Theorem 5.3 compares the two fidelity notions. Pure-state fidelity F_p asks how well the worst encoded pure state survives; entangled-state fidelity F_e asks the same of a code half that is entangled with an untouched reference. The theorem gives F_e ≥ 1 − 3ε/2 when F_p = 1 − ε. The paper’s extreme example, the channel with Kraus operators σ_x/√3, σ_y/√3 and σ_z/√3, has F_p = 1/3, so the bound gives F_e ≥ 0, and indeed F_e = 0: every Pauli maps the Bell state to an orthogonal one. Our grid search over the Bloch sphere and the trace formula reproduce both values.",
        "Theorem 5.5 converts error counting into a probability. With one-qubit noise {√(1 − p) I, A′}, the recovered fidelity of any e-error-correcting code on r qubits is at least one minus the probability of more than e successes in r trials of probability p, exactly the classical bound. The table shows what that gives.",
      ],
      table: {
        caption: "Theorem 5.5 lower bound on recovered fidelity, 1 − Σ_(k>e) C(r, k) p^k (1 − p)^(r−k), for illustrative p. Computed for this page.",
        headers: ["Code size r", "Errors corrected e", "p", "Fidelity at least", "Leading term C(r, 2)p²"],
        rows: [
          ["1 (no code)", "0", "0.01", "0.99000000", "—"],
          ["5", "1", "0.01", "0.99901985", "1.0 × 10⁻³"],
          ["5", "1", "0.001", "0.99999002", "1.0 × 10⁻⁵"],
          ["9", "1", "0.01", "0.99656427", "3.6 × 10⁻³"],
        ],
      },
      after: [
        "The last row shows why size alone is not protection: a nine-qubit code that still corrects only one error has more ways to suffer two, and its bound is worse than the five-qubit code’s. The paper itself remarks that the bound can be pessimistic, since some two-error events may still be corrected.",
      ],
    },
    {
      heading: "What the paper is often quoted as saying, and what it says",
      body: [
        "Each point below can be checked against the arXiv full text.",
      ],
      bullets: [
        "“Knill and Laflamme wrote P E_a†E_b P = c_ab P.” They wrote the equivalent basis form, Eqs. 19 and 20; the projector form is the compact restatement used in later papers, for example in Leung and coauthors’ criterion P_C A_m†A_n P_C = p_n δ_mn P_C.",
        "“The paper introduced the five-qubit code.” It cites Laflamme, Miquel, Paz and Zurek for it and proves that five is the minimum; Bennett, DiVincenzo, Smolin and Wootters also present a five-qubit code.",
        "“Correctable errors must be distinguishable.” The paper shows the opposite with its two-qubit example: images of one code word may overlap, as long as they overlap identically for every code word.",
        "“The conditions guarantee fault tolerance.” They assume perfect recovery operations, as the conclusion states; noisy syndrome measurement is a separate problem.",
        "“A code either satisfies the conditions or is useless.” Codes routinely satisfy them for the leading errors only; the four-qubit example above improves fidelity from 0.949 to 0.982 at γ = 0.1 while failing the exact test at order γ².",
        "“The arXiv DOI points to this paper.” The arXiv record lists 10.1103/PhysRevLett.84.2525, which Crossref assigns to Knill, Laflamme and Viola’s 2000 letter; this paper is 10.1103/PhysRevA.55.900.",
      ],
    },
    {
      heading: "After 1997: subsystems, approximate recovery and codes in one cavity",
      body: [
        "The first extension came from the same group. Knill, Laflamme and Viola (Physical Review Letters 84, 2525–2528, March 2000) defined how many errors a code handles for arbitrary interactions, by grading the algebra the interaction operators generate, and treated codes as subsystems of the Hilbert space rather than subspaces. Noiseless subsystems then appear as codes of infinite distance. Kribs, Laflamme and Poulin (Physical Review Letters, 2005) merged active correction, decoherence-free subspaces and noiseless subsystems into operator quantum error correction and argued that the standard error-correction condition is necessary for every known method.",
        "The approximate side was settled more slowly. Leung, Nielsen, Chuang and Yamamoto’s 1997 criteria required each error’s image to be close to an undeformed copy of the code, with deviations of order ε^(t+1). Bény and Oreshkov (Physical Review Letters, 2010) gave necessary and sufficient conditions for approximate correctability that reduce to Knill–Laflamme in the exact case, showed that the optimal worst-case entanglement fidelity can be computed from a dual problem on the environment, and constructed recovery channels within twice the minimal error.",
        "On hardware the conditions are a design rule. In a microwave cavity, Ni and coauthors (Nature, 2023) used code words (|0⟩ + |4⟩)/√2 and |2⟩, for which one photon loss leads to the orthogonal states |3⟩ and |1⟩, measured parity repeatedly with an ancilla qubit, and report logical lifetimes of 755 ± 9 μs with one layer and 805 ± 18 μs with two layers of correction, about 16 percent beyond break-even by their account. Their paper describes the design in terms of orthogonal error spaces rather than naming the conditions. Terhal’s review in Reviews of Modern Physics (2015) treats the general conditions as standard background for stabilizer and subsystem codes.",
        "Open questions sit at the paper’s edges. Finding the optimal approximate recovery for large codes is a hard optimisation, and decoding stabilizer codes efficiently is a field of its own. Whether codes tailored to one noise type, like the four-qubit amplitude-damping code, keep their advantage once syndrome measurement is itself noisy has to be checked case by case.",
      ],
    },
  ],
  refs: [
    { title: "A Theory of Quantum Error-Correcting Codes", url: "https://arxiv.org/abs/quant-ph/9604034", publisher: "arXiv quant-ph/9604034, E. Knill and R. Laflamme (v1, 26 April 1996)", note: "Opened 30 December 2026. Abstract page: title, two authors, single version submitted 26 April 1996, the abstract’s list of results (recovery-independent definition, four equivalent definitions, two fidelities, linear bound, independent interactions, classical bound), and the listed DOI 10.1103/PhysRevLett.84.2525." },
    { title: "A Theory of Quantum Error-Correcting Codes (full text)", url: "https://arxiv.org/pdf/quant-ph/9604034v1", publisher: "arXiv quant-ph/9604034v1, full text", note: "Opened 30 December 2026. Full text: Los Alamos affiliations (CIC-3, T-6), Section 2 phase-damping example with Eqs. 12–18, Theorems 3.1–3.6 with Eqs. 19–25, the two-qubit example Eqs. 26–29, Theorem 5.1 and the r = 4 argument, Theorem 5.3 with its Pauli example, Theorem 5.5, the conclusion on error-free operations, and the DOE contract acknowledgment." },
    { title: "Theory of quantum error-correcting codes (Crossref record)", url: "https://api.crossref.org/works/10.1103/PhysRevA.55.900", publisher: "Crossref metadata for Physical Review A 55, 900", note: "Opened 30 December 2026. Checked the published title, authors Knill and Laflamme, Physical Review A volume 55, issue 2, pages 900–911, publication date 1 February 1997, the DOI, and a cited-by count of 1,336 (snapshot)." },
    { title: "Theory of Quantum Error Correction for General Noise (Crossref record)", url: "https://api.crossref.org/works/10.1103/PhysRevLett.84.2525", publisher: "Crossref metadata for Physical Review Letters 84, 2525", note: "Opened 30 December 2026. Checked that DOI 10.1103/PhysRevLett.84.2525 belongs to Knill, Laflamme and Viola, Physical Review Letters 84, issue 11, pages 2525–2528, 13 March 2000, which explains the DOI shown on the 1996 preprint’s arXiv page." },
    { title: "Theory of Quantum Error Correction for General Noise", url: "https://arxiv.org/abs/quant-ph/9908066", publisher: "arXiv quant-ph/9908066, E. Knill, R. Laflamme and L. Viola (19 August 1999)", note: "Opened 30 December 2026. Abstract page: error counting for arbitrary interactions via a grading of the interaction algebra, codes as subsystems, noiseless subsystems as codes with infinite distance, and the collective-interaction example." },
    { title: "Mixed State Entanglement and Quantum Error Correction", url: "https://arxiv.org/abs/quant-ph/9604024", publisher: "arXiv quant-ph/9604024, C. H. Bennett, D. P. DiVincenzo, J. A. Smolin and W. K. Wootters (v1 23 April 1996, v2 8 August 1996); DOI 10.1103/PhysRevA.54.3824", note: "Opened 30 December 2026. Abstract page: submission date 23 April 1996, equivalence of one-way purification protocols and codes, the encoder-as-inverse-of-decoder condition, hashing codes with rate 1 − S, and the five-bit single-error-correcting code." },
    { title: "Perfect Quantum Error Correction Code", url: "https://arxiv.org/abs/quant-ph/9602019", publisher: "arXiv quant-ph/9602019, R. Laflamme, C. Miquel, J. P. Paz and W. H. Zurek (27 February 1996)", note: "Opened 30 December 2026. Abstract page: submission date 27 February 1996, five qubits described as the minimum, encoding with four ancillas in |0⟩, and identification of sixteen cases (no error or fifteen single-qubit errors)." },
    { title: "Approximate quantum error correction can lead to better codes", url: "https://arxiv.org/pdf/quant-ph/9704002", publisher: "arXiv quant-ph/9704002, D. W. Leung, M. A. Nielsen, I. L. Chuang and Y. Yamamoto (2 April 1997); DOI 10.1103/PhysRevA.56.2567", note: "Opened 30 December 2026. Abstract page and full text: the four-qubit code words, the amplitude-damping Kraus operators, the exact criterion P_C A_m†A_n P_C = p_n δ_mn P_C, the relaxed criteria with order ε^(t+1), fidelity 1 − O(γ²), the recovery construction, and the remark that the five-qubit codes satisfy only the approximate criteria for amplitude damping." },
    { title: "A Unified and Generalized Approach to Quantum Error Correction", url: "https://arxiv.org/abs/quant-ph/0412076", publisher: "arXiv quant-ph/0412076, D. Kribs, R. Laflamme and D. Poulin (December 2004); DOI 10.1103/PhysRevLett.94.180501", note: "Opened 30 December 2026. Abstract page: operator quantum error correction, standard correction, decoherence-free subspaces and noiseless subsystems as special cases, and the argument that the standard error-correction condition is necessary for all known methods." },
    { title: "General conditions for approximate quantum error correction and near-optimal recovery channels", url: "https://arxiv.org/abs/0907.5391", publisher: "arXiv 0907.5391, C. Bény and O. Oreshkov (v1 30 July 2009, v4 24 March 2010); DOI 10.1103/PhysRevLett.104.120501", note: "Opened 30 December 2026. Abstract page: necessary and sufficient approximate conditions generalising Knill–Laflamme, worst-case entanglement fidelity as the measure, optimal fidelity from a dual problem on the environment, and near-optimal recovery within twice the minimal error." },
    { title: "Quantum Error Correction for Quantum Memories", url: "https://arxiv.org/abs/1302.3428", publisher: "arXiv 1302.3428, B. M. Terhal (v7 10 April 2015); DOI 10.1103/RevModPhys.87.307", note: "Opened 30 December 2026. Abstract page: scope of the review, including the general error-correction conditions, stabilizer and subsystem codes, thresholds and the surface code." },
    { title: "Beating the break-even point with a discrete-variable-encoded logical qubit", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10076216/", publisher: "Z. Ni et al., Nature 616, 56–60 (2023), PubMed Central full text; arXiv 2211.09319", note: "Opened 30 December 2026. Full text: binomial code words (|0⟩ + |4⟩)/√2 and |2⟩, parity syndrome, single-photon-loss correction, logical lifetimes 755 ± 9 μs and 805 ± 18 μs, the 16 percent enhancement in the abstract, and that the conditions are described via orthogonal error spaces without naming Knill–Laflamme." },
  ],
};
