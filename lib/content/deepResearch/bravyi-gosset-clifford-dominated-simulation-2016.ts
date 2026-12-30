import type { DeepProfile } from "../deepTypes";

export const bravyiGossetCliffordDominatedSimulation2016Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "Two algorithms, two decompositions, two exponents",
      body: [
        "The paper is often summarised by a single number, 2^(0.23t), but it contains two separate algorithms that solve different problems and rely on different mathematical objects. Keeping them apart avoids most of the confusion in later citations.",
        "Both algorithms take the same input: a circuit on n qubits made of c Clifford gates and t T gates, followed by a measurement of w of the qubits. The first algorithm is handed a particular w-bit string x and returns an estimate of its probability P_out(x) with small relative error. The second algorithm never names a string in advance; it outputs random strings whose distribution is within ε of the true output distribution, measured in L1 distance. The paper calls these tasks probability estimation and sampling, and some later papers call them strong and weak simulation.",
      ],
      table: {
        caption: "The two main results as stated in the arXiv full text of Bravyi and Gosset (Eq. 2 to Eq. 4); polynomial terms in n, c and w are left out.",
        headers: ["", "Probability estimation", "Approximate sampling"],
        rows: [
          ["Output", "Estimate of P_out(x) for a given x", "Random x from a distribution ε-close to P_out"],
          ["Decomposition of |A⟩^⊗t used", "Exact, χ ≤ 2^(βt) terms", "Approximate, χ ≈ 2^(γt) terms"],
          ["Exponent", "β ≤ 0.5; about 0.47 with Bravyi–Smith–Smolin", "γ = −2 log₂ cos(π/8) ≈ 0.228"],
          ["Other factors", "t³ · ε^(−2) · log(1/p_f)", "t³ · w³ · ε^(−4)"],
          ["Abstract’s rounded form", "poly(n, m) + 2^(0.5t) t³", "poly(n, m) + 2^(0.23t) t³ w³"],
        ],
      },
      after: [
        "The factor w³ in the sampling cost comes from producing the output one bit at a time: each of the w bits needs a conditional probability, and each conditional probability is a ratio of two estimated norms. The factor ε^(−4) reflects that each of those estimates must be accurate enough for the errors not to pile up across w steps. Neither factor depends on t, so for small w and modest ε the exponential term dominates once t is a few dozen.",
      ],
    },
    {
      heading: "Freezing the T gates into the input state",
      body: [
        "Every T gate in the circuit is replaced by a gadget that consumes one ancilla qubit prepared in |A⟩ = (|0⟩ + e^(iπ/4)|1⟩)/√2, which is simply T applied to |+⟩. The gadget applies a CNOT between the data qubit and the ancilla, measures the ancilla in the standard basis, and applies an S gate if the outcome is 1. Whatever the outcome, the data qubit ends up as if T had been applied. The gadget itself uses only Clifford operations; all the non-Clifford content has moved into the ancilla’s initial state.",
        "Bravyi and Gosset then make a choice that simplifies the analysis: they pretend every ancilla measurement gave 0. Then no S corrections are needed, and the circuit becomes a fixed Clifford unitary V acting on |0^n⟩ ⊗ |A⟩^⊗t. Each outcome 0 occurs with probability exactly 1/2, independently, so the chance that all t outcomes are 0 is 2^(−t), and the paper’s Eq. (10) restores the correct probability by multiplying by 2^t: P_out(x) = 2^t · ⟨0^n A^⊗t| V† Π V |0^n A^⊗t⟩, where Π projects onto the output x and onto the outcome 0 for every ancilla.",
        "Because V is Clifford and Π is a product of Pauli projectors, the operator V† Π V is again a projector built from Pauli operators. Standard stabilizer manipulations reduce it to a projector Π_𝒢 acting on the t ancilla qubits alone, giving the paper’s Eq. (9): P_out(x) = 2^(−u) ⟨A^⊗t| Π_𝒢 |A^⊗t⟩ for an integer u found during the reduction. All of this costs polynomial time. The only exponential cost left is evaluating an expectation value in the t-qubit magic state, and that is where the stabilizer decompositions come in.",
        "This reduction explains why the number of qubits drops out. Forty or four hundred data qubits only change the polynomial bookkeeping; the hard object always has exactly t qubits.",
      ],
    },
    {
      heading: "Why two magic states fit in two stabilizer terms",
      body: [
        "The simplest decomposition in the paper can be checked by hand. Write e^(iπ/4) as ω. Then |A⟩ ⊗ |A⟩ = ½(|00⟩ + ω|01⟩ + ω|10⟩ + ω²|11⟩), and ω² = e^(iπ/2) = i. Group the four terms in two pairs.",
      ],
      bullets: [
        "Pair one: ½(|00⟩ + i|11⟩). This is (I ⊗ S) applied to the Bell state (|00⟩ + |11⟩)/√2, scaled by 1/√2, so it is a stabilizer state up to its weight 1/√2.",
        "Pair two: (ω/2)(|01⟩ + |10⟩). The bracket is the Bell state (|01⟩ + |10⟩)/√2, also a stabilizer state, with weight ω/√2.",
        "So |A⟩^⊗2 is a sum of two stabilizer states; a numerical check of the identity for this page gives a largest entry-wise error of about 1 × 10^(−16), which is rounding.",
        "For t copies with t even, apply the identity to each of the t/2 pairs and multiply out: 2^(t/2) terms, each a product of two-qubit stabilizer states and hence a stabilizer state.",
        "At t = 48 that is 2^24 = 16,777,216 terms, compared with 2^40 ≈ 1.1 × 10^12 amplitudes for a state vector of the 40 data qubits alone.",
      ],
      after: [
        "One copy of |A⟩ needs two terms and two copies still need two, so the cost per magic state is √2 ≈ 1.414 rather than 2. Bravyi, Smith and Smolin had found better exact identities for larger blocks, and the 2019 follow-up paper reports that numerical searches give exact ranks of 7 for six copies and 12 for seven copies. Seven terms for six copies is a cost of 7^(1/6) ≈ 1.383 per magic state, which is the exponent (1/6) log₂ 7 ≈ 0.468 that Bravyi and Gosset quote for their probability algorithm.",
        "A detail worth noticing: the two weights 1/√2 and ω/√2 have L1 norm √2, so the squared L1 norm of this decomposition is 2. Compare the one-copy decomposition |H⟩ = (|0⟩ + |+⟩)/(2 cos(π/8)): two terms with squared L1 norm 1/cos²(π/8) ≈ 1.172, the stabilizer extent the 2019 paper gives for one magic state. Taking that decomposition twice gives four terms with squared L1 norm 1.172² ≈ 1.373, smaller than 2. An exact decomposition with few terms is not the same as a decomposition with small coefficients, and the approximate method cares about the second.",
      ],
    },
    {
      heading: "Where cos(π/8) enters",
      body: [
        "For the approximate algorithm the authors switch from |A⟩ to |H⟩ = cos(π/8)|0⟩ + sin(π/8)|1⟩. The two are related by a Clifford gate and a global phase, so either can be used. The point of |H⟩ is that it lies exactly half-way between two stabilizer states, |0⟩ and |+⟩, on the Bloch sphere, and the closest stabilizer states to it are those two.",
      ],
      table: {
        caption: "Squared overlap (fidelity) of the six single-qubit stabilizer states with |H⟩ and with |A⟩, computed for this page with NumPy.",
        headers: ["Stabilizer state", "Fidelity with |H⟩", "Fidelity with |A⟩"],
        rows: [
          ["|0⟩", "0.8536", "0.5000"],
          ["|1⟩", "0.1464", "0.5000"],
          ["|+⟩", "0.8536", "0.8536"],
          ["|−⟩", "0.1464", "0.1464"],
          ["|+i⟩", "0.5000", "0.8536"],
          ["|−i⟩", "0.5000", "0.1464"],
        ],
      },
      after: [
        "The best value, cos²(π/8) ≈ 0.8536, is the same for both states, as it must be for Clifford-equivalent states. For t copies, the best product stabilizer state reaches fidelity 0.8536^t, so the paper’s quantity F_t = cos(π/8)^t is the largest overlap amplitude with any stabilizer state. Roughly, if no single stabilizer state captures more than a fraction 0.8536^t of the target, you need on the order of 0.8536^(−t) of them working together. That is the heuristic content of the exponent γ = log₂(1/0.8536) ≈ 0.228, and the paper’s Lemma 2 turns it into a proof for decompositions whose coefficients are not too large.",
        "The comparison with the standard basis in the paper uses the same numbers. Writing |H⟩^⊗t in the |0⟩, |1⟩ basis spreads the weight over strings with about (1 − 0.8536)t ≈ 0.146t ones, and there are about 2^(t·H₂(0.8536)) such strings, where H₂ is the binary entropy. H₂(0.8536) ≈ 0.601, which is the 2^(0.6t) the authors mention as a much worse alternative.",
      ],
    },
    {
      heading: "Worked example: four magic states from four product terms",
      body: [
        "The approximate decomposition is easiest to understand at a size where everything can be listed. Take t = 4 copies of |H⟩ and a budget of χ = 4 terms, so the subspace dimension is k = 2. The numbers below were computed for this page and cross-checked against direct state vectors; the structure of the argument is the paper’s Eq. (33) to Eq. (35).",
      ],
      bullets: [
        "Step 1. Label |0̃⟩ = |0⟩ and |1̃⟩ = |+⟩. Each has overlap ν = cos(π/8) ≈ 0.92388 with |H⟩, and |0⟩ + |+⟩ = 2ν|H⟩. So |H⟩^⊗4 = (2ν)^(−4) times the sum of all 16 product states |x̃⟩, one for each 4-bit string x. That is an exact decomposition with 16 product stabilizer terms.",
        "Step 2. Keep only the strings in a linear subspace L of dimension 2. Choose L = {0000, 0111, 1001, 1110}; the sum of any two members is again a member. The kept state is |0000⟩ + |0+++⟩ + |+00+⟩ + |+++0⟩, written in |0⟩ and |+⟩ factors.",
        "Step 3. Every kept term has the same overlap with |H⟩^⊗4, namely ν^4 ≈ 0.72855, so the unnormalised overlap of the kept state with the target is 4ν^4 ≈ 2.9142.",
        "Step 4. Two product terms |x̃⟩ and |ỹ⟩ overlap by (1/√2) for each position where x and y differ, that is 2^(−|x⊕y|/2). Because L is closed under addition, the squared norm of the kept state is 4 · Z(L), where Z(L) sums 2^(−|x|/2) over x in L. The weights are 0, 3, 2 and 3, so Z(L) = 1 + 2^(−1.5) + 2^(−1) + 2^(−1.5) ≈ 2.2071.",
        "Step 5. The fidelity is (4ν^4)² / (4 · Z(L)) = 4ν^8 / Z(L) ≈ 8.4926 / 8.8284 ≈ 0.962. This is the paper’s formula 2^k ν^(2t) / Z(L).",
        "Step 6. A poor choice, L = {0000, 1000, 0100, 1100}, has weights 0, 1, 1 and 2, so Z(L) ≈ 2.9142 and the fidelity drops to about 0.729. Low-weight strings make the kept terms overlap strongly with each other, which inflates the norm without adding overlap with the target.",
        "Step 7. Over all 35 two-dimensional subspaces of 4-bit strings the average fidelity is about 0.857, ranging from 0.729 to 0.962. The exact pair decomposition of the previous section also uses 4 terms at t = 4 and reaches fidelity 1, so at this tiny size the random-subspace method loses.",
      ],
      code: {
        caption: "Exhaustive check of all 3-dimensional subspaces for t = 6 copies of |H⟩ (8 terms each). Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3.",
        lines: [
          "nu2 = math.cos(math.pi / 8) ** 2          # overlap of |H> with |0> or |+>",
          "t, k = 6, 3",
          "def span(gens):",
          "    return frozenset(tuple(sum(c * g[j] for c, g in zip(cs, gens)) % 2",
          "                           for j in range(t))",
          "                     for cs in itertools.product([0, 1], repeat=k))",
          "vecs = [v for v in itertools.product([0, 1], repeat=t) if any(v)]",
          "subspaces = {L for g in itertools.combinations(vecs, k)",
          "             if len(L := span(g)) == 2 ** k}",
          "Z = np.array([sum(2 ** (-sum(x) / 2) for x in L) for L in subspaces])",
          "a = 2 ** k * nu2 ** t                      # 2^k * nu^(2t)",
          "fid = a / Z                                # squared overlap, Eq. (35)",
          "# output:",
          "# subspaces: 1395",
          "# mean Z: 3.6388  (Lemma 1 bound 1 + a = 4.0937)",
          "# fidelity mean 0.8588  min 0.6219  max 0.9777",
          "# share of subspaces with fidelity >= 0.9: 0.427",
        ],
      },
      after: [
        "The listing omits the import lines and print statements of the saved script; the output lines are copied from its run. The count 1,395 matches the number of 3-dimensional subspaces of a 6-dimensional binary space, and the average Z(L) of 3.639 sits below the Lemma 1 bound 1 + 2^k ν^(2t) ≈ 4.094, as the lemma promises. Since fidelity is a/Z with a = 2^k ν^(2t), the bound on the average of Z also guarantees an average fidelity of at least a/(1 + a) ≈ 0.756; the true average, 0.859, is higher.",
        "The lesson of the example is that random subspaces are reliably decent but not optimal, and that they only beat exact decompositions when t is large. The paper’s choice of k makes a = 2^k ν^(2t) a constant of order 1/δ, so the number of terms is 2^k ≈ ν^(−2t)/δ, growing by the factor 1.172 per magic state instead of 1.383 or 1.414.",
      ],
    },
    {
      heading: "How many terms each method needs, by T count",
      body: [
        "The asymptotic exponents hide constants, so it is useful to put numbers on them. The table evaluates the leading term of each bound for a range of T counts. The approximate column uses the paper’s explicit bound χ ≤ 4ν^(−2t)/δ with infidelity δ = 0.2, a value chosen here as an illustration; the exact columns ignore any constant prefactors, which the Qassim–Pashayan–Gosset bound in particular leaves unspecified in its O(·) form.",
      ],
      table: {
        caption: "Leading number of stabilizer terms for t magic states under each bound, computed for this page (rounded); δ = 0.2 is an illustrative choice.",
        headers: ["T count t", "Pairs, 2^(t/2)", "Six-copy blocks, 7^(t/6)", "Qassim et al. 2021, 3^(t/4)", "Approximate, 4ν^(−2t)/δ"],
        rows: [
          ["8", "16", "13", "9", "71"],
          ["16", "256", "179", "81", "252"],
          ["24", "4,096", "2,401", "729", "894"],
          ["40", "1.05 × 10⁶", "4.31 × 10⁵", "5.90 × 10⁴", "1.13 × 10⁴"],
          ["48", "1.68 × 10⁷", "5.76 × 10⁶", "5.31 × 10⁵", "4.00 × 10⁴"],
          ["64", "4.29 × 10⁹", "1.03 × 10⁹", "4.30 × 10⁷", "5.04 × 10⁵"],
          ["96", "2.81 × 10¹⁴", "3.32 × 10¹³", "2.82 × 10¹¹", "8.00 × 10⁷"],
        ],
      },
      after: [
        "Three things stand out. First, below about t = 16 the approximate method is no better than simple pairing, because of its 4/δ overhead. Second, by t = 48, the larger of the paper’s two test cases, the approximate decomposition needs about 400 times fewer terms than pairing, which is what made a laptop run possible. Third, the exact bound of 2021 narrows the gap a lot but, at t = 96, still needs over three thousand times more terms than the approximate one. Exact and approximate decompositions are different tools, and the paper’s sampling algorithm is the one that gets the small exponent.",
      ],
    },
    {
      heading: "Norm estimation without all the pairs",
      body: [
        "After the reduction, every quantity the algorithms need has the form ‖ψ‖², where ψ = Σ z_a φ_a is a sum of χ stabilizer states φ_a, possibly projected. Expanding the norm gives χ² cross terms ⟨φ_a|φ_b⟩, each computable in polynomial time. At χ = 4,096 that is about 1.7 × 10⁷ inner products per norm, and the sampler needs many norms.",
        "Bravyi and Gosset estimate the norm instead. Draw a uniformly random stabilizer state θ on the t qubits and compute d · |⟨θ|ψ⟩|², where d = 2^t. Each overlap ⟨θ|ψ⟩ is a sum of χ stabilizer inner products, so one sample costs order χ·t³. The average over random θ equals ‖ψ‖² exactly, because random stabilizer states reproduce the second moments of fully random states. Averaging L samples, and taking a median of a few such averages, controls the error.",
        "The unbiasedness can be checked directly on a small case. For this page, all 60 two-qubit stabilizer states were generated by applying H, S and CNOT to |00⟩, and ψ was taken as 0.7 times the state (|00⟩ + i|11⟩)/√2 plus (0.3 − 0.5i) times the Bell state (|01⟩ + |10⟩)/√2. Its squared norm is 0.83; the average of 4 · |⟨θ|ψ⟩|² over all 60 stabilizer states θ is also 0.83, equal to rounding error.",
      ],
      table: {
        caption: "Norm-estimation timings on 40-qubit hidden shift circuits reported by Bravyi, Browne, Calpin, Campbell, Gosset and Howard (Quantum, 2019, Table 2), comparing their improved method with the 2016 Bravyi–Gosset method; speed-up ratios computed for this page.",
        headers: ["CCZ gates", "Stabilizer terms χ", "2019 method", "2016 method", "Ratio"],
        rows: [
          ["2", "39", "0.30 s", "5.22 s", "about 17×"],
          ["4", "149", "1.02 s", "27.94 s", "about 27×"],
          ["6", "497", "3.82 s", "100.11 s", "about 26×"],
        ],
      },
      after: [
        "The 2019 paper gets its speed-up by sampling θ from a restricted family of equatorial stabilizer states, which can be drawn with O(n²) coin flips, and by evaluating the overlaps with a faster exponential-sum routine. Its text describes the gain as roughly 50 times; the rows above, from its own table, show ratios between about 17 and 27 at these sizes.",
      ],
    },
    {
      heading: "The 40-qubit hidden shift run, number by number",
      body: [
        "A hidden shift problem gives access to a Boolean function f and to a shifted copy f(x ⊕ s), and asks for the shift s. For bent functions, a class with a flat Fourier spectrum, a short quantum circuit outputs s with certainty. That makes the problem a convenient test: the ideal answer is known, so a simulator either reproduces it or does not.",
      ],
      table: {
        caption: "Parameters of the two simulated instances, from Appendix F and the Figure 1 caption of the arXiv full text; the last row is computed for this page.",
        headers: ["Quantity", "Left plot", "Right plot"],
        rows: [
          ["Qubits n", "40", "40"],
          ["CCZ gates in the oracle", "5", "6"],
          ["T gates per CCZ (Toffoli gadget)", "4", "4"],
          ["Total T count t (oracle used twice)", "40", "48"],
          ["Subspace dimension k, terms 2^k", "11, 2,048", "12, 4,096"],
          ["Reported |⟨A^⊗t|ψ⟩|", "≈ 0.81", "≈ 0.69"],
          ["a = 2^k ν^(2t), and a/(1 + a)", "3.64, 0.78", "2.05, 0.67"],
        ],
      },
      after: [
        "The last row uses the same averaging bound as the worked example: a random subspace with these k and t has average squared overlap at least a/(1 + a). The paper writes its reported values as overlap magnitudes in Appendix F, while its main text states conditions on squared overlaps, so the two rows should not be compared too literally; what they show together is that the chosen k left the approximation well short of perfect, and the sampler still recovered the hidden bits.",
        "Two further details matter for a fair reading. For qubits 1 to 20 the projectors in the conditional-probability formula vanished, so those bits came out exactly with no norm estimation; only qubits 21 to 40 exercised the approximate machinery, which is why Figure 1 shows them. The Appendix F methods note says that the number of random stabilizer samples per norm estimate was 100 for the left plot and 50 for the right. The caption’s “several hours on a laptop” covers the whole run.",
      ],
    },
    {
      heading: "What the paper is often taken to say",
      body: [
        "Because the result is quoted mostly through its abstract, a few readings recur that go beyond what the paper shows.",
      ],
      bullets: [
        "“Any Clifford+T circuit can be simulated in 2^(0.23t) time.” Only approximate sampling, with extra factors w³ and ε^(−4). Computing a given probability still costs about 2^(0.47t) with the decompositions the paper uses.",
        "“The stabilizer rank of t magic states is 2^(0.23t).” The paper gives an upper bound on the approximate rank and conjectures it is tight; it does not determine the exact rank, and the best proven lower bounds in 2026 are still only polynomial.",
        "“Forty qubits were simulated, so forty-qubit devices are classically easy.” The method’s cost is set by t, not n. A 40-qubit circuit with hundreds of T gates is out of reach for it, while a state-vector method handles 40 qubits regardless of gate type, given enough memory.",
        "“The approximate decomposition is a single stabilizer state.” Each term |x̃⟩ is a product stabilizer state, but their sum over a subspace is not itself a stabilizer state; for k = t it is |H⟩^⊗t, up to normalisation.",
        "“The method verifies quantum advantage experiments.” It can check outputs of Clifford-dominated circuits; circuits used in advantage experiments are designed to have many non-Clifford gates precisely so that methods like this fail.",
      ],
    },
    {
      heading: "Open questions the paper left, and their status in 2026",
      body: [
        "The paper’s main conjecture is that any approximation of |H⟩^⊗t to constant error needs on the order of cos(π/8)^(−2t) ≈ 2^(0.228t) stabilizer terms. If true, the sampling algorithm’s exponent cannot be improved within the stabilizer-rank approach. Lemma 2 proves it for decompositions with small coefficient norms, and the 2019 follow-up proves a tight bound for decompositions restricted to product states, but its authors state that they have no techniques for unconditional super-polynomial lower bounds.",
        "The general lower bounds remain far below the upper bounds. Peleg, Shpilka and Volk proved that the exact stabilizer rank of n copies grows at least linearly in n, improving the earlier Ω(√n) of Bravyi, Smith and Smolin, and gave the first non-trivial bound for approximate rank, Ω(√n/log n). They point out that an exponential lower bound would follow from the Exponential Time Hypothesis, a standard but unproven assumption in complexity theory. Between a linear lower bound and an upper exponent of about 0.396 for exact rank, there is a wide gap.",
        "The exact exponent has moved several times: 0.5 from pairs in this paper, about 0.468 from the six-copy identity, about 0.463 in Kocia’s 12-qubit decomposition, and at most 0.3963 in Qassim, Pashayan and Gosset’s 2021 paper. The mixed-state extension of Seddon and coauthors in 2021 widened the question to noisy circuits. Whether exact strong simulation of Clifford+T circuits can reach the 0.228 exponent of approximate sampling, or whether the two are fundamentally different, is still open as of this page’s check date.",
      ],
    },
  ],
  refs: [
    {
      title: "Improved classical simulation of quantum circuits dominated by Clifford gates (abstract page)",
      url: "https://arxiv.org/abs/1601.07601",
      publisher: "arXiv:1601.07601 (S. Bravyi, D. Gosset)",
      note: "Opened 30 December 2026. Checked the title, the two authors, the versions (27 January 2016, 27 January 2017, and 9 April 2019 with a corrected description of the hidden shift algorithm), the journal reference Phys. Rev. Lett. 116, 250501 (2016), the DOI 10.1103/PhysRevLett.116.250501, and the abstract’s claims about probability estimation, sampling and the 40-qubit hidden shift simulation.",
    },
    {
      title: "Improved classical simulation of quantum circuits dominated by Clifford gates (full text)",
      url: "https://arxiv.org/pdf/1601.07601",
      publisher: "arXiv:1601.07601, full text, version 3",
      note: "Opened 30 December 2026. Read the full text: affiliations (IBM T.J. Watson; Caltech), Eq. (2) to Eq. (4) with β ≤ 1/2 and γ = −2 log₂ cos(π/8) ≈ 0.228, the gadget and Eq. (9) and (10), the two-copy identity, Eq. (33) to (35), Lemma 1 and Lemma 2, the conjecture, the 2^(0.6t) standard-basis remark, norm estimation, and Appendix F (t = 40 and 48, k = 11 and 12, overlaps 0.81 and 0.69, 100 and 50 samples, laptop run of several hours).",
    },
    {
      title: "Trading classical and quantum computational resources",
      url: "https://www.arxiv.org/abs/1506.01396",
      publisher: "arXiv:1506.01396 (S. Bravyi, G. Smith, J. Smolin); Phys. Rev. X 6, 021043 (2016)",
      note: "Opened 30 December 2026. Checked the authors, the journal reference, and the abstract’s statements that tensor products of magic states have low-rank stabilizer decompositions and that a classical algorithm runs in about 2^(cn) poly(n) time with c ≈ 0.94.",
    },
    {
      title: "Simulation of quantum circuits by low-rank stabilizer decompositions (abstract page)",
      url: "https://arxiv.org/abs/1808.00128v2",
      publisher: "arXiv:1808.00128 (S. Bravyi, D. Browne, P. Calpin, E. Campbell, D. Gosset, M. Howard); Quantum (2019)",
      note: "Opened 30 December 2026. Checked the six authors, the DOI 10.22331/q-2019-09-02-181, and the abstract’s claims: extension to arbitrary diagonal gates, simulations with 40 to 50 qubits and over 60 non-Clifford gates, about 10⁶ stabilizer terms for QAOA, and hidden shift circuits with up to 64 T gates or 16 CCZ gates.",
    },
    {
      title: "Simulation of quantum circuits by low-rank stabilizer decompositions (full text)",
      url: "https://arxiv.org/pdf/1808.00128",
      publisher: "arXiv:1808.00128, full text",
      note: "Opened 30 December 2026. Read the full text for the stabilizer extent definition, ξ(T) ≈ 1.17, the bound of about ξ/δ² terms, the CH-form costs and about 5 × 10⁶ Clifford gates per second at n = 64, Table 2 norm-estimation timings against the 2016 method, the exact ranks 7 and 12 for six and seven copies, the Metropolis sampler described as heuristic, and the authors’ statement on lower bounds.",
    },
    {
      title: "Improved Strong Simulation of Universal Quantum Circuits",
      url: "https://arxiv.org/abs/2012.11739",
      publisher: "arXiv:2012.11739 (L. Kocia)",
      note: "Opened 30 December 2026. Checked the author and the abstract’s claim that a reduced twelve-qubit stabilizer decomposition lowers the bound from about 2^(0.468t) to about 2^(0.463t), built from reductions at 6, 3, 2 and 1 qubits.",
    },
    {
      title: "Improved upper bounds on the stabilizer rank of magic states",
      url: "https://arxiv.org/abs/2106.07740v2",
      publisher: "arXiv:2106.07740 (H. Qassim, H. Pashayan, D. Gosset); Quantum (2021)",
      note: "Opened 30 December 2026. Checked the authors, the DOI 10.22331/q-2021-12-20-606, and the abstract’s bound O(2^(αm)) with α ≤ 0.3963 for |T⟩^⊗m, improving the previous 0.463, and the 2^(m/2) runtime for Clifford circuits with a fixed single-qubit Z rotation.",
    },
    {
      title: "Lower Bounds on Stabilizer Rank",
      url: "https://ar5iv.labs.arxiv.org/html/2106.03214",
      publisher: "arXiv:2106.03214 (S. Peleg, A. Shpilka, B. L. Volk), HTML rendering",
      note: "Opened 30 December 2026. Checked Theorem 1.1 (exact rank Ω(n)), Theorem 1.2 (approximate rank Ω(√n/log n)), the earlier Ω(√n) bound attributed to Bravyi, Smith and Smolin, the upper bound α = (1/4) log₂ 3 attributed to Qassim, Pashayan and Gosset, the 2^(0.468n) bound, and the remark that an exponential lower bound would follow from the Exponential Time Hypothesis.",
    },
    {
      title: "Quantifying quantum speedups: improved classical simulation from tighter magic monotones",
      url: "https://arxiv.org/abs/2002.06181",
      publisher: "arXiv:2002.06181 (J. R. Seddon, B. Regula, H. Pashayan, Y. Ouyang, E. T. Campbell); PRX Quantum (2021)",
      note: "Opened 30 December 2026. Checked the five authors, the DOI 10.1103/PRXQuantum.2.010345, and the abstract’s three simulators, including a stabilizer-rank simulator extended to mixed states, and its claims about multiplicative magic monotones for products of single-qubit states.",
    },
    {
      title: "Improved simulation of stabilizer circuits",
      url: "https://arxiv.org/abs/quant-ph/0406196",
      publisher: "arXiv:quant-ph/0406196 (S. Aaronson, D. Gottesman) (2004)",
      note: "Opened 30 December 2026. Checked the abstract’s description of the CHP program handling thousands of qubits easily, the removal of Gaussian elimination at the cost of twice the bits, and the extension to circuits with a limited number of non-stabilizer gates.",
    },
    {
      title: "The Extended Stabilizer Simulator (Qiskit Aer tutorial)",
      url: "https://qiskit.github.io/qiskit-aer/tutorials/6_extended_stabilizer_tutorial.html",
      publisher: "Qiskit Aer documentation (IBM and contributors)",
      note: "Opened 30 December 2026. Checked that the method implements arXiv:1808.00128, the supported gates (T, T†, CCX, U1), the stated limit of 63 qubits, the default approximation error 0.05, the mixing-time setting, the 40-qubit example, and the warning that results are approximate.",
    },
    {
      title: "A Herculean task: Classical simulation of quantum computers",
      url: "https://arxiv.org/pdf/2302.08880",
      publisher: "arXiv:2302.08880 (X. Xu, S. Benjamin, J. Sun, X. Yuan, P. Zhang), 2023 review",
      note: "Opened 30 December 2026. Read the full text sections on exact methods and stabilizers: Gottesman–Knill, quasiprobability and stabilizer-rank methods for near-stabilizer circuits, sparsification and its later improvements, and Table I listing stabilizer methods with cost exponential in the number of T gates.",
    },
  ],
};
