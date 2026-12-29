import type { DeepProfile } from "../deepTypes";

export const mccleanTheoryVariationalHybridAlgorithms2016Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Five claims, separated",
      body: [
        "The paper makes five different kinds of claim, with different strengths.",
      ],
      bullets: [
        "A cost formula (derived): estimating the energy to standard error ε by averaging M separately sampled terms, each held to variance ε²/M, takes M·ΣVar[H_γ]/ε² state preparations. This is exact arithmetic about independent averages and holds for any device.",
        "A grouping rule (derived, with one example): terms that commute can be read from the same preparation; whether that helps depends on their covariance in the prepared state, and it never biases the estimate.",
        "Two ansatz proposals (argued, with one small simulation): a variationally optimised adiabatic schedule, and Trotterised unitary coupled cluster with independent parameters per step, whose two-body form can reach any two-qubit gate with enough steps.",
        "A robustness idea (defined, not measured): some hardware errors are “variationally suppressible” because the optimiser can shift parameters to undo them; errors that break a symmetry of the ansatz are not.",
        "An optimiser comparison (simulated): on noisy H₂ with UCC in the STO-3G basis, three TOMLAB derivative-free solvers needed up to about 1,000 times fewer evaluations than Nelder–Mead and reached lower errors.",
      ],
      after: [
        "Only the first two are general results. The paper does not claim, and does not show, a speed advantage over classical methods.",
      ],
    },
    {
      heading: "Where M·ΣVar/ε² comes from, and the cheaper split it leaves out",
      body: [
        "Write H = Σ_γ H_γ, where each H_γ = h_γ P_γ is a real coefficient times a Pauli string. One preparation of the state and one measurement of P_γ return +1 or −1, so the per-shot value of H_γ is ±h_γ. Its variance is Var[H_γ] = h_γ²(1 − ⟨P_γ⟩²), never more than h_γ², which is the paper’s remark that |⟨H_γ⟩| ≤ |h_γ| in any state.",
        "If term γ gets n_γ independent shots, its average has variance Var[H_γ]/n_γ, and because the terms are sampled independently the variance of the energy is the sum Σ_γ Var[H_γ]/n_γ. The paper asks every term to contribute the same amount, ε²/M. That gives n_γ = M·Var[H_γ]/ε² and a total of M·ΣVar[H_γ]/ε². Giving every term the same number of shots leads to the same total.",
        "The paper does not take the next step: choosing the n_γ to make the total as small as possible for a fixed error. Minimising Σ n_γ subject to Σ Var[H_γ]/n_γ = ε² (one Lagrange multiplier) gives n_γ proportional to the standard deviation σ_γ = √Var[H_γ], and the total becomes (Σ_γ σ_γ)²/ε². By the Cauchy–Schwarz inequality (Σσ_γ)² ≤ M·Σσ_γ², so the optimal split is never worse than the paper’s rule and is equal only when every term has the same variance.",
        "Wecker, Hastings and Troyer, in the concurrent Physical Review A paper, made exactly this choice and then replaced each Pauli variance by its upper bound of 1, so σ_γ ≤ |h_γ| and the total is at most (Σ|h_γ|)²/ε². It needs only the coefficients. It is the formula most often attributed to the McClean paper, but in the full texts opened for this page it appears in the Wecker paper, not in this one.",
      ],
    },
    {
      heading: "Worked example: the two-spin grouping example, redone",
      body: [
        "The paper’s own example is H = −(X₁X₂ + Y₁Y₂) + Z₁Z₂ + Z₁ + Z₂, five terms with coefficients of size 1, measured on |01⟩ (qubit 1 in |0⟩, qubit 2 in |1⟩). We rebuilt it in NumPy. In |01⟩, Z₁ = +1, Z₂ = −1 and Z₁Z₂ = −1 with certainty, so those three terms have zero variance. X₁X₂ and Y₁Y₂ each average 0 and have variance 1.",
        "Step 1, five groups, one term each. The variances are 1, 1, 0, 0, 0, summing to 2, and M = 5, so the paper’s rule gives 5 × 2 = 10/ε². Step 2, three groups {X₁X₂}, {Y₁Y₂, Z₁Z₂}, {Z₁, Z₂}. Z₁Z₂ is certain, so it adds no covariance; the variances are still 1, 1, 0 with M = 3, giving 6/ε². Step 3, two groups {X₁X₂, Y₁Y₂, Z₁Z₂}, {Z₁, Z₂}. Now X₁X₂ and Y₁Y₂ are read from the same shot. Their product is X₁Y₁X₂Y₂ = (iZ₁)(iZ₂) = −Z₁Z₂, which equals +1 in |01⟩, so their covariance is +1 and the group −(X₁X₂ + Y₁Y₂) has variance 1 + 1 + 2 = 4. With M = 2 the rule gives 8/ε². All three match the paper.",
        "Step 4, the optimal split. The standard deviations are 1 and 1 in the first two groupings and 2 in the third, so (Σσ)² = 4 in every case: 4/ε² regardless of grouping. The ranking 6 < 8 < 10 in the paper comes from the equal-share rule spending budget on groups that need none, not from the grouping itself.",
        "Step 5, a different state. |01⟩ is not the ground state; the ground state is (|01⟩ + |10⟩)/√2 with energy −3. There X₁X₂, Y₁Y₂ and Z₁Z₂ are all certain, but Z₁ and Z₂ are each ±1 with equal probability and perfectly anticorrelated. Measured separately they have variance 1 each; measured together their sum Z₁ + Z₂ is always 0. Grouping now wins outright.",
      ],
      table: {
        caption: "State preparations times ε² for the paper’s two-spin example. Columns marked “paper’s rule” use M·ΣVar; “optimal” uses (Σσ)². The |01⟩ values under the paper’s rule are the authors’; the rest computed for this page.",
        headers: ["Grouping", "Groups", "|01⟩, paper’s rule", "|01⟩, optimal", "Ground state, paper’s rule", "Ground state, optimal"],
        rows: [
          ["Each term alone", "5", "10", "4", "10", "4"],
          ["Zero-covariance grouping", "3", "6", "4", "0", "0"],
          ["Fewest groups", "2", "8", "4", "0", "0"],
        ],
      },
      after: [
        "The paper’s qualitative conclusion survives: covariances decide whether grouping helps, and they depend on the state, which is why the authors suggest estimating them from a classical approximation or at low precision on the device and reusing them along the optimisation. The quantitative ranking, though, is a product of the allocation rule. A zero in the table means every shot gives the same value; in practice one shot per group would still be taken.",
      ],
    },
    {
      heading: "Worked example: budgeting a 16-term, four-qubit energy",
      body: [
        "To see the strategies on something closer to a molecule, we built an illustrative four-qubit Hamiltonian with 16 Pauli terms of uneven size, chosen for this page and not taken from any paper: ZZ, XX and YY couplings on the bonds (0,1), (1,2), (2,3) with coefficients 0.5, 0.3, 0.3; 0.4, 0.25, 0.25; and 0.5, 0.3, 0.3; single-qubit Z fields of −0.6, −0.2, −0.2, −0.6; small X fields of 0.05 on qubits 0 and 3; and a weak Z₀Z₃ term of 0.02. Here Σ|h| = 4.82 and Σh² = 1.9504. Exact diagonalisation gives a ground energy of −2.449336 and a gap of 0.2021 to the next level.",
        "Step 1, the two worst-case budgets, which need no knowledge of the state. The paper’s rule with each variance replaced by h_γ² gives M·Σh² = 16 × 1.9504 = 31.21 units of 1/ε². The Wecker bound gives (Σ|h|)² = 4.82² = 23.23. Step 2, the true variances in the ground state. They range from 0.000389 for the weak Z₀Z₃ term to 0.3272 for each end-qubit Z field, and sum to 1.1127. The paper’s rule gives 16 × 1.1127 = 17.80; the optimal split gives (Σσ)² = 11.02, 38% less.",
        "Step 3, grouping. All 16 terms fall into three qubit-wise commuting groups: eight terms made only of Z and I, five made only of X and I, and three of Y and I. Measured separately the eight Z-type terms have variances adding to 0.9146; read together, their per-shot sum has variance 0.1989, because the terms are strongly anticorrelated in the ground state. The three group variances are 0.1989, 0.1053 and 0.1037, so the paper’s rule gives 3 × 0.4078 = 1.223 and the optimal split 1.193. Grouping, not the allocation rule, gives the big saving here: a factor of 9.2.",
        "Step 4, the truncation rule. The paper suggests dropping the smallest terms whose coefficients add to less than Cε, and sharing the remaining (1 − C²)ε² of variance among the rest. With C = 0.5 nothing can be dropped at ε ≤ 0.01 because the smallest coefficient, 0.02, already exceeds Cε, and reserving a quarter of the budget for bias raises the cost by 1/(1 − C²) = 4/3. Even at ε = 0.1, where the 0.02 term can go, the cost rises from 1,780 to 2,225 shots. Truncation pays only when many terms are tiny, which molecular Hamiltonians do have and this toy does not.",
      ],
      table: {
        caption: "Shots for one energy estimate of the illustrative Hamiltonian’s ground state, computed for this page. The truncation row uses C = 0.5, for which no term qualifies at these ε.",
        headers: ["Strategy", "Shots × ε²", "ε = 0.01", "ε = 1.6 × 10⁻³", "ε = 10⁻⁴"],
        rows: [
          ["Paper’s rule, worst case (Var = h²)", "31.21", "3.12 × 10⁵", "1.22 × 10⁷", "3.12 × 10⁹"],
          ["Wecker bound (Σ|h|)²", "23.23", "2.32 × 10⁵", "9.08 × 10⁶", "2.32 × 10⁹"],
          ["Paper’s rule, true variances, 16 terms", "17.80", "1.78 × 10⁵", "6.95 × 10⁶", "1.78 × 10⁹"],
          ["Optimal split, 16 terms", "11.02", "1.10 × 10⁵", "4.31 × 10⁶", "1.10 × 10⁹"],
          ["Truncation rule, C = 0.5", "23.74", "2.37 × 10⁵", "9.27 × 10⁶", "2.37 × 10⁹"],
          ["Paper’s rule, 3 commuting groups", "1.223", "1.22 × 10⁴", "4.78 × 10⁵", "1.22 × 10⁸"],
          ["Optimal split, 3 commuting groups", "1.193", "1.19 × 10⁴", "4.66 × 10⁵", "1.19 × 10⁸"],
        ],
      },
      after: [
        "We checked that the formulas describe real sampling, not just algebra. At ε = 0.01 we drew 2,000 independent energy estimates from the exact outcome probabilities. With 110,222 shots split optimally over the 16 terms the estimates had mean −2.44944 and standard deviation 0.00983. With 11,128 shots on each term (178,048 in all) the standard deviation was 0.01006. With 11,933 shots over the three groups, each group measured in its own rotated basis, it was 0.00985. All three land on the target of 0.01, and the grouped strategy gets there with about a tenth of the shots.",
      ],
    },
    {
      heading: "From two qubits to iron–sulfur: what the budget means for molecules",
      body: [
        "The McClean paper gives no molecular measurement count. Wecker, Hastings and Troyer do. In their resource section, where they set aside the large diagonal terms because their variances are small, they list Σ|h_i| of about 11.3 hartree for HeH⁺, 12.3 for BeH₂ and 36 for water, and about 3 kilohartree for an Fe₂S₂ cluster with 112 spin-orbitals in the STO-3G basis. They conclude that small molecules need 10⁸ to 10⁹ samples per energy at 1 mHa and Fe₂S₂ about 10¹³, which they call impractical in that form.",
        "The table recomputes those counts from their Σ|h| values with (Σ|h|)²/ε², at their 1 mHa and at the 1.6 mHa usually called chemical accuracy. The last column converts one energy evaluation at 1 mHa into wall-clock time at 10,000 shots per second, a rate chosen for this page as an illustration; real rates depend on the device and on how fast circuits can be reloaded.",
      ],
      table: {
        caption: "Worst-case shots for one energy evaluation, from the Σ|h| values reported by Wecker, Hastings and Troyer (2015); shots and times computed for this page. 10⁴ shots per second is an illustrative rate.",
        headers: ["System", "Σ|h| (authors’ value)", "Shots at 1 mHa", "Shots at 1.6 mHa", "Time at 1 mHa, 10⁴ shots/s"],
        rows: [
          ["HeH⁺", "11.3 Ha", "1.28 × 10⁸", "4.99 × 10⁷", "3.6 hours"],
          ["BeH₂", "12.3 Ha", "1.51 × 10⁸", "5.91 × 10⁷", "4.2 hours"],
          ["H₂O", "36 Ha", "1.30 × 10⁹", "5.06 × 10⁸", "1.5 days"],
          ["Fe₂S₂ (112 spin-orbitals)", "about 3,000 Ha", "9.0 × 10¹²", "3.5 × 10¹²", "about 28.5 years"],
        ],
      },
      after: [
        "These are single evaluations. An optimiser needs hundreds or thousands of them, which is how Wecker and coauthors reach their figure of about 10¹⁹ samples in total for Fe₂S₂. True variances and grouping can cut such bounds by an order of magnitude or more, as the four-qubit example shows, but an order of magnitude off 28.5 years is still years.",
      ],
    },
    {
      heading: "Error suppression: what the definition covers and what it does not",
      body: [
        "The paper’s definition is easiest to see with a rotation. Suppose the circuit for parameter θ should apply a rotation by θ, but a miscalibrated pulse applies θ + δ. The device still produces members of the same family, just with relabelled parameters, so the optimiser, which only sees energies, settles on θ* − δ and the error disappears from the answer. In the paper’s terms this error is suppressible, because a parameter shift β = −δ reproduces the intended state, and variationally suppressible, because that shifted point is where the minimum lies.",
        "The paper’s own counterexample is a stray X error on one qubit of a particle-number-conserving UCC circuit under the Jordan–Wigner mapping. Flipping one qubit changes the number of electrons, and no choice of number-conserving excitation amplitudes can flip it back, so the error is not suppressible. The authors give two remedies: enlarge the ansatz with generators that change particle number or flip spins, so that a correcting shift exists, or add a penalty term (a Lagrangian) that pushes the optimiser back towards the correct symmetry sector. The first only gives a variationally suppressible error if the right sector is also where the energy is lowest.",
        "The authors also note that the variational principle holds for mixed states. A noisy device prepares a mixture, and the energy of any mixture is still at least the ground energy, so minimising it pushes in the right direction even when the noise is not understood. That is the precise content of the “VQE is noise-resilient” argument as stated here: an upper-bound guarantee and a mechanism for absorbing some errors, not a claim that noise does not matter. How much error a realistic ansatz can absorb is left open.",
      ],
    },
    {
      heading: "Trotterised unitary coupled cluster as an ansatz in its own right",
      body: [
        "Coupled cluster theory writes a correlated state as e^T acting on a reference, with T a sum of excitation operators weighted by amplitudes. The unitary version replaces T with T − T†, which makes the operator unitary and so implementable on a quantum computer, but makes the classical evaluation expensive. On a quantum device the exponential of a sum of non-commuting terms is still awkward, so it is split into a product of exponentials of the individual terms, a first-order Trotter product with N steps.",
        "The paper’s step is to give every factor in every step its own parameter. The product then no longer approximates any particular exponential; it is simply a different family of states, and the variational principle still applies to it. The authors call the splitting more a redefinition of the ansatz than an approximation, and note that a coarse factorisation may be enough because the goal is a low energy, not faithful time evolution. With independent parameters, enough steps of the two-body (k = 2) form can build any element of SU(4), which makes the family universal for quantum circuits.",
        "On counting, the paper gives O((3N)^k) real parameters for the general k-body spin form, quadratic in system size for k = 2, and O(M^(2k)) for the fermionic form with M orbitals. It does not count gates or Trotter steps for any molecule.",
      ],
    },
    {
      heading: "The optimiser comparison, and a small noisy Nelder–Mead rerun",
      body: [
        "The benchmark in Section V is simple in design. The objective is the simulated UCC energy of H₂ in the STO-3G basis plus Gaussian noise of variance ε² to mimic a finite number of shots. Each of four optimisers is run 20 times at each noise level, with log₁₀(1/ε) from 0.5 to about 4. Figure 5 plots the final error against ε and Figure 6 the number of function evaluations. The TOMLAB solvers GLCLUSTER, LGO and MULTIMIN reach lower errors and need far fewer evaluations than Nelder–Mead; the text says as many as 1,000 times fewer. The number of evaluations is roughly independent of ε, so the total cost, evaluations times 1/ε² shots, is driven by the precision.",
        "TOMLAB is commercial and was not available for this page, so we reran only the Nelder–Mead side, on the paper’s own two-spin Hamiltonian instead of H₂. The ansatz is two RY rotations, a CNOT and two more RY rotations, four parameters in all, which can reach the exact ground energy of −3. Each run starts from random angles and is capped at 2,000 evaluations, with SciPy’s default stopping tolerances of 10⁻⁴; 20 runs were made at each noise level.",
      ],
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (SciPy 1.18.1). Output: the exact ground energy, then for each ε the median number of evaluations, the number of runs that hit the 2,000 cap, and the median and worst final errors.",
        lines: [
          "import numpy as np",
          "from scipy.optimize import minimize",
          "X=np.array([[0,1],[1,0]]);Y=np.array([[0,-1j],[1j,0]]);Z=np.diag([1,-1]);I=np.eye(2)",
          "H=(-(np.kron(X,X)+np.kron(Y,Y))+np.kron(Z,Z)+np.kron(Z,I)+np.kron(I,Z)).real  # paper Eq. 73",
          "def ry(t): c,s=np.cos(t/2),np.sin(t/2); return np.array([[c,-s],[s,c]])",
          "CX=np.array([[1,0,0,0],[0,1,0,0],[0,0,0,1],[0,0,1,0]])",
          "def E(t):",
          "    s=np.kron(ry(t[2]),ry(t[3]))@CX@np.kron(ry(t[0]),ry(t[1]))@np.array([1,0,0,0.])",
          "    return s@H@s",
          "print(np.linalg.eigvalsh(H)[0])",
          "starts=np.random.default_rng(1).uniform(-np.pi,np.pi,(20,4))",
          "for eps in [0.0,0.001,0.01,0.1]:",
          "    nf,err=[],[]",
          "    for j in range(20):",
          "        g=np.random.default_rng(50+j)",
          "        r=minimize(lambda t:E(t)+eps*g.standard_normal(),starts[j],method='Nelder-Mead',options={'maxfev':2000})",
          "        nf.append(r.nfev); err.append(E(r.x)+3)",
          "    print(eps, np.median(nf), sum(n >= 2000 for n in nf), f'{np.median(err):.2e}', f'{max(err):.2e}')",
          "# -3.0",
          "# 0.0 188.0 0 1.12e-09 2.48e-09",
          "# 0.001 2000.0 20 4.25e-04 1.36e+00",
          "# 0.01 2000.0 20 1.61e-02 1.94e+00",
          "# 0.1 2000.0 20 1.49e+00 4.07e+00",
        ],
      },
      table: {
        caption: "Noisy Nelder–Mead on the paper’s two-spin Hamiltonian, 20 runs per noise level (simulation for this page). Errors are exact energies of the final angles minus the ground energy −3. Shot cost uses the worst-case 25/ε² per evaluation, since Σ|h| = 5.",
        headers: ["Noise ε", "Median evaluations", "Runs stopped by the cap", "Median error", "Worst error", "Worst-case shots for 2,000 evaluations"],
        rows: [
          ["0 (exact)", "188", "0 of 20", "1.1 × 10⁻⁹", "2.5 × 10⁻⁹", "none needed"],
          ["0.001", "2,000", "20 of 20", "4.3 × 10⁻⁴", "1.36", "5 × 10¹⁰"],
          ["0.01", "2,000", "20 of 20", "1.6 × 10⁻²", "1.94", "5 × 10⁸"],
          ["0.1", "2,000", "20 of 20", "1.49", "4.07", "5 × 10⁶"],
        ],
      },
      after: [
        "Two things show up that match the paper’s concern. First, Nelder–Mead’s stopping test compares function values within the simplex, and once noise is larger than the tolerance the test never passes, so every noisy run used the full budget of 2,000 evaluations against 188 without noise. Second, the final error tracks the noise level for typical runs but some runs end far from the minimum, with worst errors above 1, in the Hamiltonian’s own units, at every noise level, because the simplex can be misled by one lucky low value and collapse around it. This is one small problem, not a general benchmark of Nelder–Mead.",
      ],
    },
    {
      heading: "What later work built on, measured and changed",
      body: [
        "The table lists follow-ups whose pages were opened for this summary, with each paper’s own claim.",
      ],
      table: {
        caption: "Selected follow-ups, with the authors’ reported findings as stated on the pages opened for this summary",
        headers: ["Year (arXiv)", "Authors", "What they did", "Relation to this paper"],
        rows: [
          ["2015", "Wecker, Hastings, Troyer", "Bound (Σ|h_i|)²/ε² with optimal split; 10⁸ to 10⁹ samples per energy for small molecules at 1 mHa, about 10¹³ for Fe₂S₂", "Concurrent; the worst-case version of the measurement count"],
          ["2015", "O’Malley, Babbush, Kivlichan and 26 others", "H₂ energy curve on superconducting qubits with UCC, VQE within chemical accuracy; VQE more robust than phase estimation to certain errors", "First hardware test of the UCC and error-tolerance ideas"],
          ["2017", "Kandala, Mezzacapo, Temme and others", "Hardware-efficient ansatz up to six qubits, up to BeH₂, with a stochastic optimiser", "Traded UCC’s chemical structure for shallow device-native circuits"],
          ["2018", "McClean, Boixo, Smelyanskiy, Babbush, Neven", "Gradients of random parameterised circuits vanish exponentially with qubit number", "A trainability limit the 2016 optimiser study did not consider"],
          ["2019", "Verteletskyi, Yen, Izmaylov", "Grouping as minimum clique cover; about 3 times fewer measured operators than terms on average", "Systematic version of the grouping idea"],
          ["2020", "Huang, Kueng, Preskill", "Classical shadows: order log M measurements predict M properties", "Randomised measurement as an alternative to term-by-term averaging"],
          ["2020", "Gonthier, Radin, Buda, Doskocil, Abuan, Romero", "Even with low-rank factorisations, measurement counts block practical advantage for small organic molecules", "Confirms that the measurement cost is the bottleneck"],
          ["2021", "Tilly and ten others", "VQE review; open problems include optimal measurement, vanishing gradients and noise", "Status report on the questions this paper opened"],
        ],
      },
    },
    {
      heading: "Common misreadings, and what is still open",
      body: [
        "Several statements are attached to this paper that it does not make, or makes more carefully than the paraphrase suggests.",
      ],
      bullets: [
        "“The paper proves VQE is noise-resilient.” It defines when an error can be undone by re-optimising and shows that symmetry-breaking errors cannot; it does not measure tolerance to any realistic noise.",
        "“The paper derives the (Σ|h|)²/ε² bound.” Its count is M·ΣVar/ε²; the coefficient-only bound with an optimal split is in Wecker, Hastings and Troyer’s concurrent paper.",
        "“Grouping always reduces measurements.” The paper’s own example has two groups costing more than three; covariances can work either way, as the paper says.",
        "“VQE scales polynomially, so it is efficient.” The per-evaluation cost is polynomial in the number of terms but proportional to 1/ε², with prefactors that the molecular table above turns into days or years.",
        "“The paper introduced VQE.” The 2014 Peruzzo experiment did; this paper generalised and analysed it.",
      ],
      after: [
        "The open questions it raised are still open in 2026 in the sense that matters: no one has shown a molecule for which a variational energy, with honest measurement and optimisation costs, beats the best classical method. Choosing an ansatz that is both expressive and trainable, and measuring with fewer shots without bias, remain central topics in the 2022 review by Tilly and coauthors.",
      ],
    },
  ],
  refs: [
    { title: "The theory of variational hybrid quantum-classical algorithms (arXiv:1509.04279)", url: "https://arxiv.org/abs/1509.04279v1", publisher: "arXiv", note: "Opened 29 December 2026. Checked the title, the four authors, the single version dated 14 September 2015, the DOI and the abstract’s list of contributions, including the claim of up to three orders of magnitude saving from derivative-free optimisers." },
    { title: "The theory of variational hybrid quantum-classical algorithms, full text (PDF)", url: "https://pdf.arxiv.org/pdf/1509.04279", publisher: "arXiv", note: "Opened 29 December 2026. Full text read. Checked the affiliations, the measurement count n = M·ΣVar[H_γ]/ε² (Eq. 61), the bound |⟨H_γ⟩| ≤ |h_γ|, the truncation rule (Eqs. 71–72), the two-spin example (Eq. 73) with 10/ε², 6/ε² and 8/ε², the error-suppression definitions and X-error example, the UCC parameter counts and Trotter discussion, the adiabatic example and Figure 3, and the optimiser benchmark (Figures 5 and 6)." },
    { title: "The theory of variational hybrid quantum-classical algorithms, New Journal of Physics 18 023023", url: "https://iopscience.iop.org/article/10.1088/1367-2630/18/2/023023", publisher: "IOP Publishing", note: "Opened 29 December 2026. Checked the journal, volume 18, article 023023, the dates received 2 October 2015, revised 8 December 2015, accepted 7 January 2016 and published 5 February 2016, and the Creative Commons Attribution 3.0 licence." },
    { title: "Towards Practical Quantum Variational Algorithms (arXiv:1507.08969), full text", url: "https://arxiv.org/pdf/1507.08969", publisher: "arXiv (published in Physical Review A 92, 042303)", note: "Opened 29 December 2026. Full text read. Checked Eq. 14 and Eq. 15, M ≈ (Σ|h_i|)²/ε² with measurements split in proportion to |h_i| and Pauli variances bounded by 1, and the Σ|h_i| values of about 11.3, 12.3 and 36 Ha for HeH⁺, BeH₂ and water and about 3 kHa for Fe₂S₂ with 112 spin-orbitals, with 10⁸ to 10⁹ and about 10¹³ samples per energy." },
    { title: "A variational eigenvalue solver on a quantum processor (arXiv:1304.3061)", url: "https://arxiv.org/abs/1304.3061", publisher: "arXiv (published in Nature Communications 5, 4213, 2014)", note: "Opened 29 December 2026. Checked the authors including McClean and Aspuru-Guzik, the photonic processor, the HeH⁺ ground-state energy to chemical accuracy, and the journal reference." },
    { title: "Scalable Quantum Simulation of Molecular Energies (arXiv:1512.06860)", url: "https://arxiv.org/abs/1512.06860", publisher: "arXiv (published in Physical Review X 6, 031007)", note: "Opened 29 December 2026. Checked the author list (29 authors, including all four authors of this paper), the superconducting-qubit H₂ calculation with UCC and VQE to chemical accuracy, and the reported greater robustness of VQE than phase estimation to certain errors." },
    { title: "Hardware-efficient Variational Quantum Eigensolver for Small Molecules and Quantum Magnets (arXiv:1704.05018)", url: "https://arxiv.org/abs/1704.05018", publisher: "arXiv (published version DOI 10.1038/nature23879)", note: "Opened 29 December 2026. Checked the seven authors, molecules up to BeH₂, up to six qubits and the use of a stochastic optimisation routine." },
    { title: "Barren plateaus in quantum neural network training landscapes (arXiv:1803.11173)", url: "https://arxiv.org/abs/1803.11173", publisher: "arXiv (published in Nature Communications 9, 4812, 2018)", note: "Opened 29 December 2026. Checked the five authors and the abstract’s statement that for a wide class of parameterised circuits the probability of a non-negligible gradient is exponentially small in the number of qubits." },
    { title: "Measurement Optimization in the Variational Quantum Eigensolver Using a Minimum Clique Cover (arXiv:1907.03358)", url: "https://arxiv.org/abs/1907.03358", publisher: "arXiv (published version DOI 10.1063/1.5141458)", note: "Opened 29 December 2026. Checked the authors, the graph formulation of qubit-wise commuting grouping as a minimum clique cover, and the reported average reduction of about a factor of three in measured operators." },
    { title: "Predicting Many Properties of a Quantum System from Very Few Measurements (arXiv:2002.08953)", url: "https://arxiv.org/abs/2002.08953", publisher: "arXiv (published version DOI 10.1038/s41567-020-0932-7)", note: "Opened 29 December 2026. Checked the authors and the abstract’s claim that order log M measurements suffice to predict M functions of the state, independent of system size." },
    { title: "Measurements as a roadblock to near-term practical quantum advantage in chemistry: resource analysis (arXiv:2012.04001)", url: "https://arxiv.org/abs/2012.04001", publisher: "arXiv (published version DOI 10.1103/PhysRevResearch.4.033154)", note: "Opened 29 December 2026. Checked the six authors, the dates (December 2020, revised August 2022) and the abstract’s conclusion that current measurement-reduction techniques, including low-rank factorisations, are not enough for practical advantage on small organic molecules." },
    { title: "The Variational Quantum Eigensolver: a review of methods and best practices (arXiv:2111.05176)", url: "https://arxiv.org/abs/2111.05176", publisher: "arXiv (published version DOI 10.1016/j.physrep.2022.08.003)", note: "Opened 29 December 2026. Checked the eleven authors, the dates, and the four open areas the abstract names: optimal measurement schemes, parallelisation across devices, vanishing gradients and iteration scaling, and the effects of noise." },
  ],
};
