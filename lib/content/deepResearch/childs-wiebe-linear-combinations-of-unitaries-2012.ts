import type { DeepProfile } from "../deepTypes";

export const childsWiebeLinearCombinationsOfUnitaries2012Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The claims, stated without the asymptotics",
      body: [
        "The paper makes three claims of different strength, and it helps to keep them apart. The first is a circuit fact (Lemma 2 and Theorem 3): given controlled versions of unitaries U₁, …, U_{k+1} that are pairwise within distance Δ of each other, and real coefficients C_q of either sign, a quantum computer can apply an operator proportional to Σ C_q U_q, and the probability that it fails is small when Δ is small and the positive coefficients outweigh the negative ones. The second is an optimality fact (Appendix A, Theorem 13): within the family of circuits that prepare an ancilla, apply the controlled unitaries and measure the ancilla in some basis, no choice does better on the subtraction step than failure probability 4κ/(κ + 1)², where κ is the ratio of positive to negative weight.",
        "The third is the algorithmic claim (Theorem 1): using that circuit on multi-product formulas, the time evolution of H = Σ_{j=1}^m H_j with ‖H_j‖ ≤ h for time t can be simulated to error ε, with failure probability at most ε, using Õ(m²ht·e^(1.6√log(mht/ε))) exponentials of the H_j and other elementary operations. It does not claim a speed-up over classical computers, a gate count for any real system, or logarithmic dependence on 1/ε.",
        "One quantity links the first two claims to everything that followed. Because a multi-product formula’s coefficients add up to 1, the positive weight P and the negative weight N satisfy P − N = 1, so (κ − 1)/(κ + 1) = (P − N)/(P + N) = 1/‖C‖₁, where ‖C‖₁ = Σ|C_q|. The optimal subtraction success 1 − 4κ/(κ + 1)² is therefore exactly ((κ − 1)/(κ + 1))² = 1/‖C‖₁². This identity is not written in the paper in this form; it was derived and checked numerically for this page. It explains why later work on multi-product formulas concentrated on making ‖C‖₁ small.",
      ],
    },
    {
      heading: "Step counts, coefficients and the price of high order",
      body: [
        "For distinct step counts ℓ₁, …, ℓ_{k+1}, the coefficients that cancel the error terms of orders t^(2χ+1) up to t^(2(k+χ)−1) are C_q = Π_{j≠q} ℓ_q²/(ℓ_q² − ℓ_j²), the paper’s Eq. 13. Only even powers appear in the denominators because the base formula S_χ is symmetric: S_χ(−t) = S_χ(t)⁻¹, so its error expansion in the exponent contains only odd powers of t, and each cancellation removes two orders at once.",
        "The table puts numbers on the trade-off the paper describes in words. For the classical choice ℓ_q = q with the second-order base S₁, a formula with K terms has order 2K and calls S₁ a total of 1 + 2 + … + K = K(K + 1)/2 times. A Suzuki formula of the same order calls S₁ 5^(K−1) times. The multi-product formula wins on calls by a wide margin, but its coefficients grow, and the last two columns show what that does to a quantum implementation.",
      ],
      table: {
        caption: "Multi-product formulas with step counts 1, 2, …, K and base S₁, against Suzuki formulas of the same order. ‖C‖₁ = Σ|C_q| and κ is the positive-to-negative weight ratio; 1/‖C‖₁² is the success probability of one subtraction at the optimal bound. Computed in NumPy for this page.",
        headers: ["Terms K", "Order", "S₁ calls (multi-product)", "S₁ calls (Suzuki)", "‖C‖₁", "1/‖C‖₁²", "κ"],
        rows: [
          ["2", "4", "3", "5", "1.667", "0.360", "4.00"],
          ["3", "6", "6", "25", "3.133", "0.102", "1.94"],
          ["4", "8", "10", "125", "6.213", "0.0259", "1.38"],
          ["5", "10", "15", "625", "12.69", "0.00621", "1.17"],
          ["6", "12", "21", "3,125", "26.44", "0.00143", "1.08"],
          ["8", "16", "36", "78,125", "119.0", "7.06 × 10⁻⁵", "1.02"],
        ],
      },
      after: [
        "Classically the growth of ‖C‖₁ only amplifies rounding error. On a quantum computer it sets the chance that one segment succeeds, and at K = 6 that chance is about 1 in 700. The three-term coefficients (1/24, −16/15, 81/40) sum to 1 exactly. Childs and Wiebe saw the same effect as κ tending to 1 for ℓ_q = q, and it is the reason their Definition 1 abandons the arithmetic progression for the last term.",
      ],
    },
    {
      heading: "Worked example: Richardson extrapolation on a two-qubit Hamiltonian",
      body: [
        "To see the cancellation happen, take a two-qubit Hamiltonian chosen for this page, H = A + B with A = 0.6 X⊗X and B = 0.4 Z⊗I + 0.3 I⊗Z. The two Z terms commute with each other, so e^(−iBt) is exact, but neither commutes with X⊗X: ‖[A, B]‖ = 0.84. The eigenvalues of H are ±√0.85 = ±0.9220 and ±√0.37 = ±0.6083, all computed in NumPy. The base formula is the paper’s S₁, the symmetric split S₁(t) = e^(−iAt/2) e^(−iBt) e^(−iAt/2), whose error per step falls like t³.",
        "The paper’s own first example is Richardson extrapolation for S₁: M(t) = (4/3)S₁(t/2)² − (1/3)S₁(t), accurate to O(t⁵). The coefficients come from Eq. 13 with ℓ = (1, 2): C₁ = 1/(1 − 4) = −1/3 and C₂ = 4/(4 − 1) = 4/3. The table compares the operator-norm error of S₁(t), of two half steps S₁(t/2)², and of the combination M(t), against the exact e^(−iHt).",
      ],
      table: {
        caption: "Operator-norm errors against e^(−iHt) for H = 0.6 X⊗X + 0.4 Z⊗I + 0.3 I⊗Z, and the distance from M(t) to its nearest unitary (polar decomposition). Computed in NumPy and SciPy for this page.",
        headers: ["t", "S₁(t)", "S₁(t/2)²", "M(t) = (4/3)S₁(t/2)² − (1/3)S₁(t)", "M to nearest unitary"],
        rows: [
          ["0.8", "5.203 × 10⁻²", "1.267 × 10⁻²", "6.945 × 10⁻⁴", "3.444 × 10⁻⁴"],
          ["0.4", "6.743 × 10⁻³", "1.675 × 10⁻³", "2.220 × 10⁻⁵", "5.708 × 10⁻⁶"],
          ["0.2", "8.504 × 10⁻⁴", "2.123 × 10⁻⁴", "6.978 × 10⁻⁷", "9.050 × 10⁻⁸"],
          ["0.1", "1.065 × 10⁻⁴", "2.662 × 10⁻⁵", "2.184 × 10⁻⁸", "1.419 × 10⁻⁹"],
        ],
      },
      after: [
        "Trace the scaling. From t = 0.2 to t = 0.1 the S₁ error falls by a factor of 7.98 (slope 3.00 on a log₂ scale), as a third-order error should. Two half steps are almost exactly four times better, which is the observation behind the 4/3 and −1/3: the t³ error term of S₁(t/2)² is one quarter of that of S₁(t), so (4/3)·(1/4) − 1/3 = 0 removes it. The combination falls by a factor of 31.95 (slope 5.00), confirming Lemma 4’s O(t⁵) for k = 1, χ = 1.",
        "Adding a third term with ℓ = 3 gives slope 7.00, again as Lemma 4 predicts. At t = 0.5 the errors of the formulas with 1, 2, 3 and 4 terms are 1.31 × 10⁻², 6.75 × 10⁻⁵, 2.00 × 10⁻⁷ and 4.01 × 10⁻¹⁰, each extra term costing a few more S₁ calls and buying more than two orders of magnitude here.",
        "The last column is the non-unitarity. M(t) is not unitary, and its distance to the nearest unitary falls by a factor of about 64 per halving of t, that is like t⁶. On the 2-norm scale used here that is smaller than the error itself, which is why the authors can say the formula is very close to a unitary. A later section on this page returns to the exact power.",
      ],
    },
    {
      heading: "The same Richardson step as a one-ancilla circuit",
      body: [
        "Now apply M(t) on a quantum computer with Lemma 2. Put the minus sign into the second unitary: U_a = S₁(t/2)² and U_b = −S₁(t), so that M = (4/3)U_a + (1/3)U_b and κ = (4/3)/(1/3) = 4. The ancilla is rotated by V_κ with first column (√0.8, √0.2), the system gets U_a if the ancilla is |0⟩ and U_b if it is |1⟩, V_κ† is applied and the ancilla is measured. Outcome 0 applies (4U_a + U_b)/5 = (3/5)M(t).",
        "The success probability follows directly. M(t) is within 2.2 × 10⁻⁵ of a unitary at t = 0.5, so ‖(3/5)M(t)|ψ⟩‖² ≈ (3/5)² = 0.36 for every input. That is the paper’s optimal bound in action: 1 − 4κ/(κ + 1)² = 1 − 16/25 = 9/25. Note what Lemma 2’s smaller bound Δ²κ/(κ + 1)² does not cover: here U_a and −U_b are close, Δ = ‖U_a − S₁(t)‖ = 0.0098, but U_a and U_b themselves are almost opposite, so this is a subtraction and the 4κ/(κ + 1)² bound applies. The listing below builds the 8 × 8 circuit unitary and checks both numbers.",
      ],
      code: {
        caption: "One-ancilla LCU for the Richardson combination at t = 0.5, input |00⟩. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1 for expm).",
        lines: [
          "import numpy as np",
          "from scipy.linalg import expm",
          "X = np.array([[0, 1], [1, 0]]); Z = np.diag([1, -1]); I = np.eye(2)",
          "A = 0.6 * np.kron(X, X); B = 0.4 * np.kron(Z, I) + 0.3 * np.kron(I, Z)",
          "S1 = lambda t: expm(-0.5j * A * t) @ expm(-1j * B * t) @ expm(-0.5j * A * t)",
          "t = 0.5; U = expm(-1j * (A + B) * t)",
          "Ua = S1(t / 2) @ S1(t / 2); Ub = -S1(t)          # minus sign goes into the controlled gate",
          "k = 4.0                                          # kappa = (4/3)/(1/3)",
          "V = np.array([[np.sqrt(k / (k + 1)), -1 / np.sqrt(k + 1)],",
          "              [1 / np.sqrt(k + 1), np.sqrt(k / (k + 1))]])",
          "ctrl = np.block([[Ua, np.zeros((4, 4))], [np.zeros((4, 4)), Ub]])",
          "W = np.kron(V.T, np.eye(4)) @ ctrl @ np.kron(V, np.eye(4))",
          "psi = np.array([1, 0, 0, 0], complex)",
          "good = (W @ np.kron([1, 0], psi))[:4]            # ancilla measured as 0",
          "p = np.vdot(good, good).real",
          "print(\"success probability\", round(p, 5))",
          "print(\"infidelity LCU  \", f\"{1 - abs(np.vdot(U @ psi, good) / np.sqrt(p))**2:.2e}\")",
          "print(\"infidelity S1(t)\", f\"{1 - abs(np.vdot(U @ psi, S1(t) @ psi))**2:.2e}\")",
        ],
      },
      after: [
        "The listing printed a success probability of 0.36002, an infidelity of 3.31 × 10⁻⁹ for the post-selected LCU output and 1.55 × 10⁻⁴ for a single S₁(t) step. Over 2,000 random input states the success probability stayed between 0.360000 and 0.360015, and the worst infidelity of the post-selected output against e^(−iHt)|ψ⟩ was 4.0 × 10⁻⁹. For comparison, on |00⟩ a single S₁(t) step has infidelity 1.55 × 10⁻⁴ and two half steps 9.4 × 10⁻⁶. One ancilla and three controlled base steps thus buy about 2,800 times lower infidelity than two half steps, at the price of keeping the result only 36 percent of the time. All of these figures were computed for this page.",
      ],
    },
    {
      heading: "Making the subtraction rarely fail: Definition 1 and the threshold γ_c",
      body: [
        "Two-term formulas show the lever that the paper pulls. Any pair of distinct step counts cancels the t³ error, but the pair decides κ. With ℓ = (1, L), C₁ = −1/(L² − 1) and C₂ = L²/(L² − 1), so κ = L² and the subtraction succeeds with probability ((L² − 1)/(L² + 1))². Making the long term longer makes success likelier and also lowers the remaining error, at the cost of more base calls. The table shows this for the example Hamiltonian at t = 0.5.",
      ],
      table: {
        caption: "Two-term multi-product formulas for the example Hamiltonian at t = 0.5: coefficients, κ, optimal subtraction success ((κ − 1)/(κ + 1))², operator-norm error and S₁ calls. Computed in NumPy for this page.",
        headers: ["Step counts", "Coefficients", "κ", "Success", "Error at t = 0.5", "S₁ calls"],
        rows: [
          ["(1, 2)", "−0.3333, 1.3333", "4", "0.360", "6.75 × 10⁻⁵", "3"],
          ["(1, 3)", "−0.1250, 1.1250", "9", "0.640", "2.99 × 10⁻⁵", "4"],
          ["(1, 4)", "−0.0667, 1.0667", "16", "0.779", "1.68 × 10⁻⁵", "5"],
          ["(1, 8)", "−0.0159, 1.0159", "64", "0.939", "4.21 × 10⁻⁶", "9"],
          ["(2, 3)", "−0.8000, 1.8000", "2.25", "0.148", "7.43 × 10⁻⁶", "5"],
          ["(2, 4)", "−0.3333, 1.3333", "4", "0.360", "4.18 × 10⁻⁶", "6"],
        ],
      },
      after: [
        "The (2, 3) row is the warning. It is the most accurate per call among the short pairs, but its κ of 2.25 leaves only a 15 percent chance of success, because its step counts are close together. Childs and Wiebe’s Definition 1 generalises the (1, L) pattern: keep ℓ_q = q for the first k terms and set ℓ_{k+1} = e^(γ(k+1)), rounded so it is an integer. Their Lemma 6 then bounds κ below by roughly k^(−5/2)·e^(2k(γ − γ_c)), with γ_c = 1 + log(η)/2 and η = max over λ in [0, 1) of λ²/((1 + λ)^(1+λ)(1 − λ)^(1−λ)). A grid search for this page gives η = 0.30812 at λ ≈ 0.834 and γ_c = 0.41137.",
        "Their Fig. 2 plots the resulting behaviour: below γ_c, κ sinks towards 1 as k grows; at γ_c it falls slowly; above it, κ eventually grows exponentially. The next table recomputes it.",
      ],
    },
    {
      heading: "κ against the number of terms for three values of γ",
      body: [
        "The rows take ℓ = (1, 2, …, k, e^(γ(k+1))) with the last count left unrounded, so they illustrate the trend rather than list usable formulas. The long last term needed above the threshold is the hidden cost: at γ = 0.6 and k = 8 that one product formula has about 221 steps, against 36 for all the other terms together.",
      ],
      table: {
        caption: "κ for Definition 1 step counts, with the unrounded last step count ℓ_{k+1} = e^(γ(k+1)) in brackets. γ_c = 0.411. Computed in NumPy for this page.",
        headers: ["k", "γ = 0.3", "γ = γ_c ≈ 0.411", "γ = 0.6"],
        rows: [
          ["1", "3.32 (1.8)", "5.18 (2.3)", "11.02 (3.3)"],
          ["2", "1.38 (2.5)", "2.46 (3.4)", "7.11 (6.0)"],
          ["4", "1.08 (4.5)", "1.85 (7.8)", "8.26 (20.1)"],
          ["6", "1.08 (8.2)", "1.71 (17.8)", "12.00 (66.7)"],
          ["8", "1.06 (14.9)", "1.55 (40.5)", "17.89 (221.4)"],
        ],
      },
      after: [
        "Corollary 7 turns this into a recipe: to make P₋ at most δ, pick γ ≥ γ_c + (1/2k)·log((2k)^(5/2)/δ). In the cost analysis this extra length produces the factor e^((1 + log η/2)k) in Lemma 12. The remaining log(25/3) in the constant c ≈ 2.53 of Eq. 80 matches the product of the 5^(k−1) Suzuki calls in Lemma 12 and the (5/3)^(k−1) in the segment count of Eq. 64, since 5 × 5/3 = 25/3.",
      ],
    },
    {
      heading: "A statement in Section III worth checking numerically",
      body: [
        "Right after the Richardson example the paper says that a unitary operator exists within distance O(t¹⁰) of that formula, and then attributes to Blanes, Casas and Ros the general statement that a multi-product formula accurate to O(t^(2(k+χ)+1)) is unitary to O(t^(4(k+χ)+2)), which for k = χ = 1 is again t¹⁰. The worked example on this page does not reproduce that power. The distance from M(t) to its nearest unitary, and the deviation ‖M(t)†M(t) − I‖, both fall by a factor of about 64 each time t halves, which is t⁶. Three random Hermitian pairs A and B on four-dimensional space gave slopes between 5.986 and 5.989.",
        "A short argument shows why, and it was written for this page, not taken from the paper. Write S₁(t) = e^(X + Y) with X = −itH and Y = −it³E₃, where E₃ is Hermitian. Then S₁(t/2)² = e^(X + Y/4) up to higher orders. Expanding both terms in powers of Y, the first-order pieces cancel by construction, and the second-order pieces enter with weight (4/3)(1/16) − 1/3 = −1/4. Unitarity of each term forces the second-order piece to satisfy e^(X†)D₂ + D₂†e^X = −D†D, where D is the first-order piece, so M†M − I = (1/4)D†D + … , which is of order t⁶ and not zero in general.",
      ],
      bullets: [
        "What this does not change: the paper’s error bounds compare M(t) directly with e^(−iHt) and never assume M(t) is unitary, so Lemma 4, Theorem 3 and Theorem 1 are unaffected.",
        "What it does affect: arguments that treat M(t) as a unitary up to negligible terms, for example when analysing many repeated segments, should budget for a non-unitarity of order t⁶ per segment for this formula.",
        "What remains possible: the t¹⁰ statement may refer to a different notion of closeness than operator norm, or to a property of the classical integrators Blanes et al. studied; this page did not check the Blanes et al. paper itself, so the question is left open here.",
      ],
    },
    {
      heading: "Segments, failures and where the 1.6 comes from",
      body: [
        "A full simulation chains r segments, and per-segment success probabilities multiply if every failure means starting over. With the (1, 2) Richardson step, 0.36 per segment becomes 0.36¹⁰ ≈ 3.7 × 10⁻⁵ after ten segments. With (1, 8), 0.939 per segment still becomes 0.535 after ten and 0.044 after fifty. For the example Hamiltonian at t = 1, reaching operator-norm error 10⁻⁶ takes 306 steps of S₁ alone, 7 segments of the (1, 2) formula (21 controlled S₁ calls, success 0.36⁷ ≈ 7.8 × 10⁻⁴) or 4 segments of the (1, 8) formula (36 calls, success about 0.78). All of these were computed for this page.",
        "Childs and Wiebe avoid restarting. A failed subtraction leaves the state acted on by the normalised all-positive combination Σ|C_q|S(λ/ℓ_q)^(ℓ_q), which is itself close to a unitary. They undo it with the same combination at negative time, relying on a Blanes–Casas–Ros identity that the two multiply to 1 + O(λ^(4k+2)), and that inverse uses only additions, so it almost always succeeds. Lemma 11 allows 3r subtraction attempts and up to 2r inversions in total and uses a Chernoff bound to show the budget runs out with probability below e^(−r/13).",
        "The cost formula then comes from balancing order against segment count. Eq. 80 writes the dominant factor as e^(ck + (1/4k)L), with L = log(mht/ε̃) and c = 1 + log(η)/2 + log(25/3). This page recomputes c = 2.5316, so the minimum over k is at k = √(L/(4c)) = 0.3142√L and the minimum value is e^(√(cL)) = e^(1.591√L). The same minimisation applied to the earlier bounds the paper quotes as Eqs. 78 and 79, e^(3.22k)(·)^(1/2k) and e^(2.13k)(·)^(1/2k), gives √(2 × 3.22) = 2.538 and √(2 × 2.13) = 2.064, which are the 2.54 and 2.06 of the introduction.",
      ],
      table: {
        caption: "The leading factors e^(a√L) with L = ln(mht/ε) for the three coefficients, and the unrounded k_opt = 0.3142√L of Eq. 81. Polynomial factors such as m²ht and k^(9/4) are left out, so the columns compare growth, not absolute costs. Computed for this page.",
        headers: ["mht/ε", "e^(2.54√L)", "e^(2.06√L)", "e^(1.6√L)", "k_opt"],
        rows: [
          ["10³", "7.9 × 10²", "2.2 × 10²", "6.7 × 10¹", "0.83"],
          ["10⁶", "1.3 × 10⁴", "2.1 × 10³", "3.8 × 10²", "1.17"],
          ["10¹²", "6.3 × 10⁵", "5.0 × 10⁴", "4.5 × 10³", "1.65"],
          ["10²⁴", "1.6 × 10⁸", "4.5 × 10⁶", "1.5 × 10⁵", "2.34"],
          ["10⁴⁸", "4.0 × 10¹¹", "2.5 × 10⁹", "2.0 × 10⁷", "3.30"],
        ],
      },
      after: [
        "Two things stand out. The gain from 2.54 to 1.6 is a factor of about 140 at mht/ε = 10¹², a real improvement in the leading term. But the optimal order is very small: Eq. 81 rounds k_opt down, which gives k = 1 until mht/ε passes about 4 × 10¹⁷ and k = 3 only past about 4 × 10³⁹. The asymptotic regime the theorem describes is therefore far from the precisions chemistry or condensed-matter simulations need, and the constant 1000 in Lemma 12 sits in front of all of it.",
      ],
    },
    {
      heading: "What later papers kept, replaced and measured",
      body: [
        "Most of the follow-up kept the LCU circuit and replaced what it was applied to.",
      ],
      table: {
        caption: "Selected follow-up work. Figures are the authors’ reported values or claims from the pages opened for this summary; they are a snapshot, not a ranking.",
        headers: ["Year (preprint)", "Authors", "What changed", "Reported figure", "Source"],
        rows: [
          ["2013", "Berry, Childs, Cleve, Kothari, Somma", "Fractional-query simulation with a new form of oblivious amplitude amplification", "O(τ log(τ/ε)/log log(τ/ε)) queries, τ = d²‖H‖_max t", "arXiv:1312.1414 abstract"],
          ["2014", "Berry, Childs, Cleve, Kothari, Somma", "LCU applied to the truncated Taylor series", "cost logarithmic in 1/ε, described as optimal", "arXiv:1412.4687 abstract"],
          ["2016", "Low, Chuang", "Qubitization of a block encoding", "linear in t, logarithmic in 1/ε, at most two extra ancillas", "arXiv:1610.06546 abstract"],
          ["2018", "Gilyén, Su, Low, Wiebe", "Singular value transformation of a block", "generalises optimal simulation; constant ancillas in most cases", "arXiv:1806.01838 abstract"],
          ["2019", "Low, Kliuchnikov, Wiebe", "Well-conditioned multi-product formulas", "‖a‖₁ = O(log m); e.g. 1.667 at m = 2, 1.340 at m = 15", "arXiv:1907.11679 full text"],
          ["2022", "Carrera Vazquez, Egger, Ochsner, Woerner", "Classical combination of separately run circuits", "error reduced up to an order of magnitude on 5 qubits", "Quantum (2023) page and arXiv full text"],
          ["2022", "Yu, Chi, Zhai, Huang, Gong, Wang", "Photonic LCU multi-product formula with amplification", "≈ 26% success before, 99.79% after amplification", "arXiv:2211.06723 abstract and full text"],
        ],
      },
      after: [
        "The Low–Kliuchnikov–Wiebe row closes the loop with the identity in the first section. Their full text writes the LCU success probability of a multi-product formula as roughly ‖a‖₁⁻², the same quantity as 1/‖C‖₁² here, and shows that choosing step counts from Chebyshev nodes keeps ‖a‖₁ near 1.3 to 2 in their tables instead of growing like the 119 at K = 8 computed above.",
        "The photonic experiment is the closest to the 2012 design. Yu and co-authors use second-order Trotter steps with doubling step counts, two ancilla and two data qubits on a chip they describe as integrating 451 optical components, and a Rabi-type electron–nuclear spin model. They give the 1-norm of their coefficients as about 1.969 and a theoretical success probability of 25.79 percent; this page checks that 1/1.969² = 0.2579, the same rule as above.",
      ],
    },
    {
      heading: "Common misreadings and the questions still open",
      body: [
        "Several claims about this paper circulate in a stronger form than the paper makes. It is often cited as the origin of logarithmic precision; its own bound is e^(1.6√log), and logarithmic scaling came two years later. It is sometimes described as proving LCU optimal; Appendix A proves optimality of the subtraction step within one circuit family and explicitly leaves other families open. And it is read as a practical method; the paper contains no gate count, and the constants in Lemma 12 and the size of k_opt suggest it was never meant as one.",
      ],
      bullets: [
        "Sign problem: the conclusion asks whether formulas with only positive coefficients but backward time steps could avoid subtraction, noting that Sheng’s theorem on negative coefficients applies only to forward steps.",
        "Time dependence: extending the method to time-dependent Hamiltonians was left open.",
        "poly(n, log 1/ε): the conclusion asks whether n-qubit Hamiltonians can be simulated with cost polynomial in n and log(1/ε). For sparse and Pauli-sum Hamiltonians the Taylor series and qubitization papers listed above answer yes, by the authors’ own statements.",
      ],
    },
  ],
  refs: [
    {
      title: "Hamiltonian Simulation Using Linear Combinations of Unitary Operations",
      url: "https://www.arxiv.org/abs/1202.5822",
      publisher: "arXiv, A. M. Childs and N. Wiebe (2012)",
      note: "Opened 29 December 2026. Checked the title, both authors, the single version submitted 27 February 2012, the comment “18 pages, 3 figures”, the journal reference Quantum Information and Computation 12, 901–924 (2012) and the abstract’s claims about nearby unitaries, optimality and error scaling.",
    },
    {
      title: "Hamiltonian Simulation Using Linear Combinations of Unitary Operations (full text)",
      url: "https://arxiv.org/pdf/1202.5822",
      publisher: "arXiv full text, A. M. Childs and N. Wiebe (2012)",
      note: "Opened 29 December 2026. Read the full text: affiliations, Theorem 1, Lemma 2 with V_κ and Eq. 3, Theorem 3 with Eqs. 5, 9 and 10, Eq. 13, Definition 1, Lemmas 4–6, Corollary 7, η ≈ 0.3081, the Richardson example and its O(t¹⁰) sentence, Lemmas 11 and 12, Eqs. 76–82, the introduction’s 2.54 and 2.06, Appendix A (Theorem 13), the conclusion’s open problems and reference list entries [11], [19], [20], [22] and [23].",
    },
    {
      title: "Hamiltonian Simulation Using Linear Combinations of Unitary Operations (publication record)",
      url: "https://www.quics.umd.edu/publications/hamiltonian-simulation-using-linear-combinations-unitary-operations",
      publisher: "Joint Center for Quantum Information and Computer Science (QuICS), University of Maryland",
      note: "Opened 29 December 2026. Checked the journal Quantum Information and Computation, volume 12, issue 11–12, pages 901–924, year 2012 and the listed publication date of 1 November 2012.",
    },
    {
      title: "Multi-product splitting and Runge-Kutta-Nystrom integrators",
      url: "https://arxiv.org/abs/0809.0914",
      publisher: "arXiv, S. A. Chin (2008, revised 2009)",
      note: "Opened 29 December 2026. Checked the submission date of 4 September 2008, the idea of replacing a single product by a sum of products with analytically known extrapolation coefficients, and the statement that the number of operators grows quadratically rather than exponentially.",
    },
    {
      title: "Exponential improvement in precision for simulating sparse Hamiltonians",
      url: "https://arxiv.org/abs/1312.1414",
      publisher: "arXiv, D. W. Berry, A. M. Childs, R. Cleve, R. Kothari, R. D. Somma (2013)",
      note: "Opened 29 December 2026. Checked the submission date of 5 December 2013, the query count O(τ log(τ/ε)/log log(τ/ε)) with τ = d²‖H‖_max t, the gate count, the new form of oblivious amplitude amplification that needs no reflection about the input state, and the optimality claim in the error.",
    },
    {
      title: "Simulating Hamiltonian dynamics with a truncated Taylor series",
      url: "https://arxiv.org/abs/1412.4687",
      publisher: "arXiv, D. W. Berry, A. M. Childs, R. Cleve, R. Kothari, R. D. Somma (2014); Physical Review Letters DOI 10.1103/PhysRevLett.114.090502",
      note: "Opened 29 December 2026. Checked the submission date of 15 December 2014, the five authors, the Physical Review Letters DOI and the abstract’s statement that the cost depends only logarithmically on the inverse precision, which it calls optimal.",
    },
    {
      title: "Hamiltonian Simulation by Qubitization",
      url: "https://arxiv.org/abs/1610.06546",
      publisher: "arXiv, G. H. Low and I. L. Chuang (2016); Quantum DOI 10.22331/q-2019-07-12-163",
      note: "Opened 29 December 2026. Checked the first submission date of 20 October 2016, the claimed query complexity linear in t and logarithmic in 1/ε, the use of at most two additional ancilla qubits and the DOI of the published version.",
    },
    {
      title: "Quantum singular value transformation and beyond: exponential improvements for quantum matrix arithmetics",
      url: "https://arxiv.org/abs/1806.01838",
      publisher: "arXiv, A. Gilyén, Y. Su, G. H. Low, N. Wiebe (2018); STOC DOI 10.1145/3313276.3316366",
      note: "Opened 29 December 2026. Checked the submission date of 5 June 2018, the four authors, that the method transforms singular values of a block of a unitary, generalises Low and Chuang’s optimal simulation and usually needs a constant number of ancilla qubits.",
    },
    {
      title: "Well-conditioned multiproduct Hamiltonian simulation",
      url: "https://arxiv.org/abs/1907.11679",
      publisher: "arXiv, G. H. Low, V. Kliuchnikov, N. Wiebe (2019)",
      note: "Opened 29 December 2026. Abstract page: submission date 26 July 2019 and the statement that earlier multiproduct formulas were ill-conditioned. Also opened the full text at arxiv.org/pdf/1907.11679: success probability about ‖a‖₁⁻², the e^Ω(m) growth for arithmetic progressions, the O(log m) coefficient norm of Theorem 1, the Chebyshev-based coefficients (Eq. 9), the table values 1.667 at m = 2 and 1.340 at m = 15, and the Theorem 2 cost.",
    },
    {
      title: "Well-conditioned multi-product formulas for hardware-friendly Hamiltonian simulation",
      url: "https://quantum-journal.org/papers/q-2023-07-25-1067/",
      publisher: "Quantum (2023), A. Carrera Vazquez, D. J. Egger, D. Ochsner, S. Woerner (IBM Quantum, IBM Research Europe – Zurich, ETH Zurich)",
      note: "Opened 29 December 2026. Checked the authors, affiliations, the hybrid method that combines expectation values classically without extra qubits or controlled operations, and the claimed error reduction of up to an order of magnitude. Also opened arXiv:2207.11268 (submitted 22 July 2022) and its full text: ibmq_montreal qubits 13, 14, 16, 19 and 20, Ising parameters J = 0.5, h = 1, t = 0.5, and the step-count sets (1, 2), (1, 3) and (2, 4) with their weights.",
    },
    {
      title: "Simulating Hamiltonian dynamics in a programmable photonic quantum processor using linear combinations of unitary operations",
      url: "https://arxiv.org/abs/2211.06723",
      publisher: "arXiv, Y. Yu, Y. Chi, C. Zhai, J. Huang, Q. Gong, J. Wang (2022); journal DOI 10.1038/s41467-026-77864-8",
      note: "Opened 29 December 2026. Abstract page: submission date 12 November 2022, the modified multi-product method combined with oblivious amplitude amplification, the silicon photonic chip and the electron–nuclear spin model. Also opened the full text at arxiv.org/pdf/2211.06723: four qubits (two ancillas), 451 optical components, model parameters, coefficient 1-norm about 1.969, theoretical success 25.79 percent, measured 26.33 percent before and 99.79 percent after amplification for t up to 30.",
    },
    {
      title: "A Grand Unification of Quantum Algorithms",
      url: "https://arxiv.org/abs/2105.02859",
      publisher: "arXiv, J. M. Martyn, Z. M. Rossi, A. K. Tan, I. L. Chuang (2021); PRX Quantum 2, 040203",
      note: "Opened 29 December 2026. Checked the journal reference PRX Quantum 2, 040203 (2021), the submission and revision dates (6 May and 10 December 2021) and that the tutorial builds search, phase estimation and Hamiltonian simulation from quantum singular value transformation of a block-encoded operator.",
    },
  ],
};
