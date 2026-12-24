import type { DeepProfile } from "../deepTypes";

export const quantumSingularValueTransformation: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "What Gilyén, Su, Low and Wiebe proved in 2018",
      body: [
        "The 2018 paper (arXiv:1806.01838, read here in its full arXiv PDF) fixes a precise setting. A unitary U acts on a register with two orthogonal projectors attached: Π picks out the input subspace and Π̃ the output subspace, and the matrix of interest is A = Π̃ U Π. Nothing requires the two subspaces to have the same dimension, which is why A can be rectangular. The singular value decomposition A = Σₖ σₖ |wₖ⟩⟨vₖ| then pairs each right singular vector in the input subspace with a left singular vector in the output subspace.",
        "Definition 15 of the paper writes down the alternating phase modulation sequence. For an odd number n of phases it is e^(iφ₁(2Π̃ − I)) U followed by (n − 1)/2 blocks of the form e^(iφ(2Π − I)) U† e^(iφ(2Π̃ − I)) U; for even n it is n/2 such blocks with no leading term. Lemma 19 states the cost of building it: one ancilla qubit, n uses of U and U† together, n controlled-on-Π NOT gates, n controlled-on-Π̃ NOT gates and n single-qubit gates. Each phase rotation e^(iφ(2Π − I)) is made by flipping the ancilla when the register is inside Π, rotating the ancilla by a z-phase, and flipping it back; the paper’s Figure 1b draws this.",
        "The main theorem says what the sequence produces. For an odd n, Π̃ U_Φ Π equals P^(SV)(A) = Σₖ P(σₖ) |wₖ⟩⟨vₖ|; for even n, Π U_Φ Π equals Σₖ P(σₖ) |vₖ⟩⟨vₖ|, where P is the degree-n polynomial in the top-left entry of the single-qubit quantum signal processing product with the same phases. The admissible P are exactly those the single-qubit sequence can produce: degree at most n, parity n mod 2, |P(x)| ≤ 1 on [−1, 1] together with a complementary polynomial. Corollary 18 relaxes this for real targets: any real P with the right parity and |P| ≤ 1 on [−1, 1] is reachable if one more qubit is used to average the circuits with phases Φ and −Φ.",
      ],
      bullets: [
        "Theorem 31: a singular value threshold projector that keeps σ ≥ t + δ and suppresses σ ≤ t − δ to error ε, with m = O(log(1/ε)/δ) uses of U and U†.",
        "Theorem 41: the Moore–Penrose pseudoinverse, from an odd polynomial close to δ/(2x) on [−1, 1] outside (−δ/2, δ/2) multiplied by a rectangle filter, with m = O((1/δ) log(1/ε)) uses and one ancilla, assuming 0 < ε ≤ δ ≤ 1/2.",
        "Theorem 73, in Section 6 on limitations: implementing the Chebyshev polynomial T_d exactly needs at least d uses of U, so the count in Lemma 19 cannot be beaten in general.",
        "Applications listed in the abstract: a non-commutative measurement problem, singular value estimation, fractional queries to gapped unitaries, principal component regression, and the unified treatment of Hamiltonian simulation, the pseudoinverse and fixed-point amplitude amplification.",
      ],
    },
    {
      heading: "Why every singular pair behaves like a single qubit",
      body: [
        "The proof idea is short enough to check by hand. Take one singular triple (σ, v, w). Because Π̃ U Π v = σ w, the vector U v splits into σ w inside the output subspace plus √(1 − σ²) times a unit vector w⊥ outside it. In the same way U† w splits into σ v plus √(1 − σ²) times a unit vector v⊥ outside the input subspace. On the input side the pair (v, v⊥) spans a plane, on the output side (w, w⊥) spans another, and U maps the first plane to the second by the 2×2 matrix R(σ) = [[σ, √(1 − σ²)], [√(1 − σ²), −σ]].",
        "In the plane (v, v⊥) the reflection 2Π − I is diag(1, −1), so e^(iφ(2Π − I)) is diag(e^(iφ), e^(−iφ)): a z-rotation. The same is true of 2Π̃ − I in the plane (w, w⊥). The full alternating circuit therefore acts on each pair of planes as the single-qubit product e^(iφ₁Z) R(σ) e^(iφ₂Z) R(σ) …, and planes belonging to different singular values never mix. The top-left entry of that product is P(σ), the same function of σ for every pair, because the phases are shared.",
        "Two edge cases matter for rectangular blocks. A left singular direction with σ = 0 is an output vector that A never reaches; for the 4×2 example the output space has dimension 4 but A has rank 2, so two such directions exist, and AA† has eigenvalues 0.65069, 0.06931, 0 and 0. An odd P sends nothing into them, because P(0) = 0 for odd P. An even P lives entirely on the input side and returns V P(Σ) V†. This is also why the parity condition cannot be dropped: an odd circuit always ends on the output side and an even one on the input side.",
      ],
    },
    {
      heading: "Worked example: a 4×2 block encoding on three qubits",
      body: [
        "The example matrix was chosen for this page so that it is rectangular, real, has two well-separated singular values and has norm below 1 so no rescaling is needed. A has rows (0.6, 0.1), (0.3, −0.2), (0.4, 0.1) and (−0.2, 0.1). It differs from the lesson’s 2×2 non-Hermitian matrix, from the 4×4 indefinite matrix with κ = 4 on the HHL page and from the 3-site Ising chain on the linear combination of unitaries page. All values below were computed with NumPy 2.5.3 and SciPy 1.18.1 in check.py on 24 December 2026.",
        "The block encoding is the textbook unitary dilation. With m = 4 output rows and n = 2 input columns, the 6×6 matrix [[A, √(I₄ − AA†)], [√(I₂ − A†A), −A†]] is unitary whenever ‖A‖ ≤ 1. Padding it with a 2×2 identity gives an 8×8 unitary on three qubits. Basis states 0 to 3 (first qubit |0⟩) form the output subspace Π̃, basis states 0 and 1 (first two qubits |00⟩) form the input subspace Π, and the top-left 4×2 block of U is A to machine precision.",
      ],
      table: {
        caption: "Trace of the block encoding for the 4×2 example (computed for this page, rounded to 5 digits)",
        headers: [
          "Step",
          "Quantity",
          "Value",
        ],
        rows: [
          ["1", "Singular values σ₁, σ₂ of A", "0.80665, 0.26327 (so ‖A‖ = 0.80665 and σ₁/σ₂ = 3.064)"],
          ["2", "A†A", "[[0.65, 0.02], [0.02, 0.07]], eigenvalues 0.65069 and 0.06931 = σ₁², σ₂²"],
          ["3", "Right singular vectors v₁, v₂ (columns of V)", "(−0.99941, −0.03442), (−0.03442, 0.99941)"],
          ["4", "Left singular vectors w₁, w₂ (columns of W)", "(−0.74764, −0.36315, −0.49985, 0.24352), (0.30117, −0.79845, 0.32731, 0.40576)"],
          ["5", "Eigenvalues of AA† (4×4)", "0.65069, 0.06931, 0, 0: two output directions A never reaches"],
          ["6", "Unitarity error max|U†U − I| of the 8×8 dilation", "5.5 × 10⁻¹⁶"],
          ["7", "max|Π̃ U Π − A| on the 4×2 block", "0 (exact by construction)"],
          ["8", "Block for A† (U† with Π and Π̃ swapped)", "max deviation from A† equal to 0"],
        ],
      },
      after: [
        "Step 8 is used later for the pseudoinverse. The same unitary, run backwards, block-encodes A† from the 4-dimensional output space back to the 2-dimensional input space, so no second block encoding is needed.",
      ],
    },
    {
      heading: "A degree-5 sequence checked against the singular value decomposition",
      body: [
        "To test the theorem rather than a hand-picked polynomial, the phases were drawn at random (seed 7) and rounded to (0.786, 2.4958, 1.7322, −1.7266, −1.2556). The odd sequence of Definition 15 then calls U three times and U† twice, with phases alternating between the output projector and the input projector. Separately, the single-qubit product e^(iφ₁Z) R(x) … e^(iφ₅Z) R(x) was evaluated at x = σ₁ and x = σ₂.",
        "The single-qubit values are P(σ₁) = −0.27372 − 0.66323i and P(σ₂) = 0.85551 − 0.06948i. Assembling W diag(P(σ₁), P(σ₂)) V† gives a complex 4×2 matrix whose first row is (−0.21341 − 0.49487i, 0.25045 − 0.03798i), and the 4×2 block of the 8×8 circuit agrees with it entry by entry to 7.9 × 10⁻¹⁶. With four random phases the even sequence gives a 2×2 block equal to V P(Σ) V† to 6.9 × 10⁻¹⁶. Averaging the circuits for Φ and −Φ, as in Corollary 18, gives a block equal to W Re P(Σ) V† to 8.9 × 10⁻¹⁶ with exactly zero imaginary part, which is the real-polynomial trick used in the next two sections.",
      ],
      code: {
        caption: "Degree-5 QSVT on the 4×2 example compared with the SVD. Run on 24 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1 (qsvt_listing.py).",
        lines: [
          "import numpy as np",
          "from scipy.linalg import sqrtm",
          "A = np.array([[0.6, 0.1], [0.3, -0.2], [0.4, 0.1], [-0.2, 0.1]])  # 4x2",
          "W, s, Vh = np.linalg.svd(A, full_matrices=False)",
          "top = np.hstack([A, sqrtm(np.eye(4) - A @ A.T).real])",
          "bot = np.hstack([sqrtm(np.eye(2) - A.T @ A).real, -A.T])",
          "U = np.eye(8); U[:6, :6] = np.vstack([top, bot])        # 3-qubit unitary",
          "Pin = np.diag([1, 1, 0, 0, 0, 0, 0, 0.])                # input projector",
          "Pout = np.diag([1, 1, 1, 1, 0, 0, 0, 0.])               # output projector",
          "ph = lambda a, P: np.diag(np.exp(1j * a * (2 * np.diag(P) - 1)))",
          "Phi = [0.786, 2.4958, 1.7322, -1.7266, -1.2556]         # odd degree 5",
          "M = ph(Phi[0], Pout) @ U",
          "for j in (1, 3):",
          "    M = M @ ph(Phi[j], Pin) @ U.T @ ph(Phi[j + 1], Pout) @ U",
          "def P(x):                                               # one-qubit polynomial",
          "    sq = np.sqrt(1 - x * x); R = np.array([[x, sq], [sq, -x]]); out = np.eye(2)",
          "    for a in Phi: out = out @ np.diag([np.exp(1j * a), np.exp(-1j * a)]) @ R",
          "    return out[0, 0]",
          "pred = W @ np.diag([P(x) for x in s]) @ Vh",
          "print(\"unitary:\", np.allclose(U.T @ U, np.eye(8)))",
          "print(\"singular values:\", s.round(5))",
          "print(\"P(sigma):\", np.round([P(x) for x in s], 5))",
          "print(\"max |block - W P(Sigma) V^T|:\", f\"{abs(M[:4, :2] - pred).max():.1e}\")",
        ],
      },
      after: [
        "Output of that run: unitary: True; singular values: [0.80665 0.26327]; P(sigma): [−0.27372−0.66323j 0.85551−0.06948j]; max |block − W P(Sigma) V^T|: 7.9e-16. The listing uses U.T for U† because U is real.",
      ],
    },
    {
      heading: "Keeping only the top singular pair: error against degree",
      body: [
        "A useful odd target for a rectangular matrix is a threshold: map every singular value above 0.5 to a constant and every one below to 0. The output block is then a scaled partial isometry onto the top singular pairs, the quantum analogue of truncating an SVD. For the example the ideal answer is 0.9 w₁v₁†, with first column (0.67248, 0.32664, 0.4496, −0.21904). The factor 0.9 leaves room under the bound |P| ≤ 1, because a truncated step overshoots near the jump.",
        "The polynomial recipe used here is simple and not optimal: take the smooth odd function 0.9 (erf(k(x − 0.5)) + erf(k(x + 0.5)))/2, expand it in Chebyshev polynomials, keep the odd terms up to degree d, and scan k to minimise the error on the allowed region where |x| is at least 0.2 away from 0.5 (a guaranteed gap from 0.3 to 0.7, half-width δ = 0.2), rejecting any choice with max |P| above 0.999. Phases were then fitted by least squares on Chebyshev nodes in the Wx convention and converted to the reflection convention of Definition 15; the fit residual was at most 1.1 × 10⁻¹⁵ at every degree. Each circuit was then built at full size, with the real-part qubit, and compared with the ideal block.",
      ],
      table: {
        caption: "Threshold at 0.5 with half-gap 0.2 on the 4×2 example: polynomial values, polynomial error on the allowed region, and spectral-norm error of the full circuit’s block against 0.9 w₁v₁† (computed for this page)",
        headers: [
          "Degree d",
          "P(σ₁)",
          "P(σ₂)",
          "Max error on allowed region",
          "‖block − 0.9 w₁v₁†‖",
          "Max |P| on [−1, 1]",
        ],
        rows: [
          ["3", "0.71271", "0.244", "0.277", "0.244", "0.8583"],
          ["5", "0.96074", "0.0923", "0.124", "0.0923", "0.9985"],
          ["9", "0.92475", "0.00683", "0.0489", "0.0247", "0.9248"],
          ["15", "0.89351", "−0.00631", "0.0130", "0.00649", "0.9046"],
          ["21", "0.90123", "0.00213", "0.00654", "0.00213", "0.9026"],
          ["31", "0.89948", "0.000416", "0.00229", "0.000522", "0.9010"],
          ["41", "0.90001", "−0.000412", "0.000457", "0.000412", "0.9004"],
        ],
      },
      after: [
        "Two columns need care. The polynomial error is a guarantee for any matrix whose singular values avoid the gap; the block error is for this matrix only, which is why it is smaller. At degree 9 the circuit’s block has first column (0.6909, 0.33581, 0.46188, −0.22516), already close to the ideal, and the nine phases come out symmetric: 1.57262, −1.64688, −1.47785, −1.50846, −2.2304, −2.2304, −1.50846, −1.47785, −1.64688.",
        "At the level of states: an input that is pure v₂ passes the ancilla check with probability 4.7 × 10⁻⁵ at degree 9, 4.5 × 10⁻⁶ at degree 21 and 1.7 × 10⁻⁷ at degree 41, while pure v₁ passes with probability P(σ₁)², about 0.81. The input (1, 1)/√2 has overlaps −0.73103 with v₁ and 0.68235 with v₂; through the degree-21 circuit it succeeds with probability 0.434 and the normalised output (0.7483, 0.36139, 0.50057, −0.24263) has fidelity 0.999995 with w₁, up to the irrelevant sign. A degree-21 circuit calls U eleven times and U† ten times.",
      ],
    },
    {
      heading: "A least-squares solution through the pseudoinverse",
      body: [
        "The second application inverts the singular values. For a rectangular A the pseudoinverse is A⁺ = V Σ⁻¹ W†, a 2×4 matrix, and A⁺y is the least-squares solution of A x = y. QSVT builds it by applying an odd polynomial to the block encoding of A† (step 8 of the trace), so the singular vectors come out in the right order automatically. Following the normalisation in Theorem 41, the target is δ/(2x) on δ ≤ |x| ≤ 1 with δ = 0.2, a lower bound on σ₂ = 0.26327 chosen as if κ were only known to be at most 5. The target values are 0.12397 at σ₁ and 0.37984 at σ₂, and the ideal block is 0.1 A⁺.",
        "The polynomial is the Chebyshev truncation of the odd function 0.1 (1 − e^(−(kx)²))/x, which is smooth through 0 and close to 0.1/x once kx is large; k was scanned as before. The right-hand side y = (1, 0, 0, 0) is deliberately not in the range of A: the least-squares solution is x = (0.88692, 1.17517), normalised (0.60241, 0.79819), and the residual ‖A x − y‖ is 0.59189. A circuit that only inverted eigenvalues could not express this case.",
      ],
      table: {
        caption: "Pseudoinverse with target 0.1/x on |x| ≥ 0.2: polynomial error, circuit error against 0.1 A⁺, success probability for y = (1, 0, 0, 0) and fidelity with the normalised least-squares solution (computed for this page)",
        headers: [
          "Degree d",
          "Max error on |x| ≥ 0.2",
          "Max |P| on [−1, 1]",
          "‖block − 0.1 A⁺‖",
          "Success probability",
          "Fidelity with A⁺y/‖A⁺y‖",
        ],
        rows: [
          ["5", "0.194", "0.4248", "0.0896", "0.0131", "0.8073"],
          ["9", "0.0943", "0.4306", "0.0506", "0.0320", "0.99369"],
          ["15", "0.0283", "0.4752", "0.0242", "0.0248", "0.999949"],
          ["21", "0.0168", "0.5353", "0.0117", "0.0210", "0.99969"],
          ["31", "0.0159", "0.6675", "0.000391", "0.0217", "0.9999983"],
          ["41", "0.00314", "0.7385", "0.00121", "0.0218", "0.9999978"],
          ["61", "0.000634", "0.8684", "0.000403", "0.0217", "0.9999997"],
          ["81", "0.0000370", "0.9509", "0.0000234", "0.0217", "1.0000000 to 7 digits"],
        ],
      },
      after: [
        "The rows are not perfectly monotone because k was chosen to minimise the error over the whole interval |x| ≥ 0.2, not at this matrix’s two singular values; at degree 31 the polynomial happens to be very accurate at σ₁ and σ₂. At degree 5 the best k sat at the edge of the scanned range (k = 40), so that row is the weakest. The success probability settles at the ideal value c²‖A⁺y‖² = 0.0217 with c = 0.1, and it is small for a structural reason: the δ/2 prefactor that keeps |P| ≤ 1 near δ scales every output down.",
        "Amplitude amplification fixes the rate at a price. With success amplitude sin θ and θ = 0.14777, about π/(4θ) − 1/2 = 4.8 rounds are needed; five rounds give success probability 0.997 and four give 0.943. Each round runs the degree-d circuit forwards and backwards, so the total use count is roughly eleven times d. This is the 1/κ factor that the O(κ log(1/ε)) bounds hide when κ is large.",
      ],
    },
    {
      heading: "How the degree grows as the gap closes",
      body: [
        "Theorem 31 predicts that the degree of a threshold polynomial grows like (1/δ) log(1/ε). To see the constants for the recipe used on this page, the smallest odd degree reaching a given worst-case error on the allowed region was searched for three half-gaps (scaling.py, 24 December 2026). Halving δ roughly doubles the degree, and going from ε = 10⁻² to 10⁻³ multiplies it by a bit more than two at each δ, which is the logarithmic factor at these small sizes.",
      ],
      table: {
        caption: "Smallest odd degree for the 0.9-scaled threshold at 0.5 to reach worst-case error ε on the allowed region (erf-smoothed Chebyshev recipe, computed for this page)",
        headers: [
          "Half-gap δ",
          "Degree for ε = 10⁻²",
          "Degree for ε = 10⁻³",
          "Ratio to the row above (ε = 10⁻²)",
          "Ratio to the row above (ε = 10⁻³)",
        ],
        rows: [
          ["0.2", "17", "37", "—", "—"],
          ["0.1", "31", "73", "1.82", "1.97"],
          ["0.05", "61", "145", "1.97", "1.99"],
        ],
      },
      after: [
        "Two cautions. These are degrees for a simple smoothed-step recipe; minimax or optimisation-based polynomials can be lower, so the table is an illustration of the scaling, not a record. And the degree is the number of calls to U, not the circuit depth: on hardware every call costs the full depth of the block encoding. The quantum signal processing page gives the corresponding table for the plain sign function at δ = 0.1.",
      ],
    },
    {
      heading: "Costs of the main applications, as stated by their sources",
      body: [
        "Most of QSVT’s importance comes from these entries. Each row gives the polynomial, the stated cost and the source checked for this page. All counts are calls to a block encoding, with the gate cost of that block encoding left out.",
      ],
      table: {
        caption: "Query costs of QSVT-based and competing routines (each figure as stated by the source in the last column)",
        headers: [
          "Task",
          "Polynomial or method",
          "Stated cost",
          "Source",
        ],
        rows: [
          ["Hamiltonian simulation for time t", "Qubitization, cos and sin of t·x", "O(t + log(1/ε)) queries, at most two extra ancillas", "Low and Chuang, Quantum 2019 (abstract)"],
          ["Singular value threshold projector", "Smoothed step at t with half-gap δ", "O(log(1/ε)/δ) uses of U and U†", "Gilyén et al. 2018, Theorem 31"],
          ["Moore–Penrose pseudoinverse", "δ/(2x) times a rectangle filter", "O((1/δ) log(1/ε)) uses, one ancilla, 0 < ε ≤ δ ≤ 1/2", "Gilyén et al. 2018, Theorem 41"],
          ["Exact Chebyshev polynomial T_d", "T_d with all phases zero", "at least d uses (lower bound)", "Gilyén et al. 2018, Theorem 73"],
          ["Ground-state preparation", "Sign polynomial at δ = Δ/(4α), then amplitude amplification", "O((α/(γΔ)) log(1/γ)) uses of U_H, O(1/γ) uses of the initial-state circuit, m + 3 ancillas", "Lin and Tong 2020, Theorem 6"],
          ["Linear systems", "Discrete adiabatic evolution, not an inverse polynomial", "O(κ log(1/ε)), matching a known lower bound", "Costa et al. 2021 (abstract)"],
          ["Phase finding (classical)", "Optimisation in double precision", "degrees above 10,000 with error below 10⁻¹²", "Dong, Meng, Whaley and Lin 2021 (abstract)"],
        ],
      },
      after: [
        "The linear-systems row is a reminder that the best known asymptotic solver is not a QSVT inverse. Costa and co-authors say their method is strictly linear in κ, while earlier near-linear adiabatic methods were off by a log κ factor. QSVT’s own inverse is O(κ log(1/ε)) per call but needs amplitude amplification on top, which is where the extra factors enter.",
      ],
    },
    {
      heading: "Hardware runs so far and what they did and did not show",
      body: [
        "No experiment located for this page runs the full two-projector QSVT on a rectangular or large block-encoded matrix. The closest published run is Kikuchi, Mc Keever, Coopmans, Lubasch and Benedetti (Quantinuum and RIKEN), Realization of quantum signal processing on a noisy quantum computer, npj Quantum Information 2023, read here in its arXiv PDF. They simulated the time evolution of a one-dimensional Ising chain with transverse and longitudinal fields on Quantinuum’s H1-1 trapped-ion machine, which the paper says had 20 qubits available at the time, and measured entanglement entropies. The figures below are the authors’ reported values.",
      ],
      table: {
        caption: "Kikuchi et al. 2023 on Quantinuum H1-1 (authors’ reported values)",
        headers: [
          "Experiment",
          "Qubits (system + ancilla)",
          "Evolution times Jt",
          "Polynomial degrees",
          "Two-qubit gates",
          "Two-qubit gate error",
          "Block encoding",
        ],
        rows: [
          ["1", "3 + 2 = 5", "0 to 0.7 in steps of 0.1", "0, 4, 4, 6, 8, 10, 10, 14", "0 to 328", "2.577 × 10⁻³", "variational, error 1.8 × 10⁻²"],
          ["2", "4 + 3 = 7", "0.1, 0.4, 0.7", "2, 4, 8", "102, 204, 408", "2.185 × 10⁻³", "multiplexor-compiled LCU, exact"],
        ],
      },
      after: [
        "What it showed: with error mitigation, the first experiment agreed with exact values and noiseless simulation up to Jt = 0.6, and the second agreed with noiseless QSP simulation except at Jt = 0.7, the 408-gate circuit. Unmitigated data diverged from Jt = 0.1. Multiplexor compilation cut the number of R_ZZ gates in the block encoding from 125 to 44.",
        "What it did not show: the matrices are 8×8 and 16×16 Hermitian Hamiltonians, so the run is an eigenvalue transformation, not a singular value one on a rectangular block. The authors note that the variance of their mitigation grows exponentially with the two-qubit gate count, that their noise model is a simplified global depolarising channel, and that von Neumann entropy measurement does not scale. The paper does not compare against Trotter product formulas. Per degree, the circuits used about 23 to 51 two-qubit gates (328 gates at degree 14, 408 at degree 8), which shows how quickly the block encoding’s cost multiplies the degree.",
      ],
    },
    {
      heading: "Classical competition, open problems and how to read QSVT claims",
      body: [
        "The fairest classical competitor depends on the input model. If the matrix is given as an explicit array, a classical SVD of the 4×2 example is instant and returns every number, and QSVT has nothing to offer. If the matrix is given through ℓ²-norm sampling access, the kind of data structure that quantum random access memory proposals assume, Tang’s 2018 algorithm samples from a rank-k approximation in O(poly(k) log(mn)) time, and the 2019 framework of Chia, Gilyén, Li, Lin, Tang and Wang performs singular value transformation of close-to-low-rank matrices in time independent of the dimension. Their abstract lists recommendation systems, principal component analysis, supervised clustering, support vector machines, low-rank regression and semidefinite program solving among the quantum routines dequantised this way. The surviving quantum advantage is therefore in inputs that are sparse or physically structured and not low-rank, where the block encoding is a circuit rather than a memory lookup.",
        "Dalzell and co-authors’ survey of end-to-end complexities (arXiv:2310.03011, version 2 dated August 2025) frames the open question well: judging a speed-up needs every oracle and hidden cost spelled out and compared with the best classical method, and the result depends on technical details of the primitives. For QSVT the hidden costs are the block encoding, the input state, the normalisation α and the read-out.",
      ],
      bullets: [
        "Ask what the block encoding is and what one call costs in gates. A claim stated only in queries says nothing about runtime.",
        "Ask for the normalisation α and the gap or condition number in the rescaled units. In the degree table above each halving of the gap roughly doubled the degree, so extrapolating that recipe to a half-gap of 0.001 gives degrees in the thousands.",
        "Ask whether the matrix is low-rank and how the data arrive. If classical sampling access is available, dequantised algorithms apply.",
        "Ask what is read out. A state proportional to A⁺y is not the vector A⁺y; estimating one entry to precision ε needs of order 1/ε² repetitions without amplitude estimation.",
        "Check whether a hardware result is QSVT on a matrix or quantum signal processing on a scalar or a small Hermitian block. So far all located runs are the latter.",
        "Open problems include cheaper block encodings for chemistry and data, numerically stable phases at very high degree, error-corrected cost estimates for complete applications, and finding problems with cheap block encodings that are not dequantisable.",
      ],
    },
  ],
  refs: [
    { title: "Quantum singular value transformation and beyond: exponential improvements for quantum matrix arithmetics", url: "https://arxiv.org/abs/1806.01838", publisher: "arXiv (Gilyén, Su, Low, Wiebe), DOI 10.1145/3313276.3316366", note: "Opened 24 December 2026. Abstract page: authors, 5 June 2018 submission, DOI 10.1145/3313276.3316366 and the list of recovered algorithms. Full PDF also read: Definition 15 (alternating sequence), Lemma 19 (one ancilla, n uses of U and U†), Corollary 18 (real polynomials), Theorem 31 (threshold, O(log(1/ε)/δ)), Theorem 41 (pseudoinverse, δ/(2x), O((1/δ) log(1/ε))) and Theorem 73 (T_d needs d uses)." },
    { title: "A Grand Unification of Quantum Algorithms", url: "https://arxiv.org/abs/2105.02859", publisher: "arXiv (Martyn, Rossi, Tan, Chuang), PRX Quantum 2, 040203 (2021)", note: "Opened 24 December 2026. Abstract: QSVT presented as one framework for search, phase estimation and Hamiltonian simulation, plus linear systems and the eigenvalue threshold problem. Full PDF read for the O((1/Δ) log(1/ε)) sign-polynomial degree and the remark that block encodings are generally built in ways specific to the physical system." },
    { title: "Hamiltonian Simulation by Qubitization", url: "https://arxiv.org/abs/1610.06546", publisher: "arXiv (Low, Chuang), DOI 10.22331/q-2019-07-12-163", note: "Opened 24 December 2026. Abstract: O(t + log(1/ε)) queries, optimal in all parameters, at most two additional ancilla qubits; posted 20 October 2016, DOI 10.22331/q-2019-07-12-163." },
    { title: "Near-optimal ground state preparation", url: "https://arxiv.org/abs/2002.12508", publisher: "arXiv (Lin, Tong), DOI 10.22331/q-2020-12-14-372", note: "Opened 24 December 2026. Abstract and full PDF: Theorem 6 gives O((α/(γΔ)) log(1/γ)) queries to the Hamiltonian block encoding and O(1/γ) to the initial-state circuit, with a sign polynomial at δ = Δ/(4α) and m + 3 ancillas." },
    { title: "Optimal scaling quantum linear systems solver via discrete adiabatic theorem", url: "https://arxiv.org/abs/2111.08152", publisher: "arXiv (Costa, An, Sanders, Su, Babbush, Berry)", note: "Opened 24 December 2026. Abstract: complexity O(κ log(1/ε)), strictly linear in κ and matching a known lower bound; earlier adiabatic methods off by a log κ factor; submitted 16 November 2021." },
    { title: "Efficient phase-factor evaluation in quantum signal processing", url: "https://arxiv.org/abs/2002.11649", publisher: "arXiv (Dong, Meng, Whaley, Lin), DOI 10.1103/PhysRevA.103.042419", note: "Opened 24 December 2026. Abstract: optimisation-based phase finding in standard double precision, phase factors for polynomials of degree above 10,000 with error below 10⁻¹²." },
    { title: "A quantum-inspired classical algorithm for recommendation systems", url: "https://arxiv.org/abs/1807.04271", publisher: "arXiv (Tang), DOI 10.1145/3313276.3316310", note: "Opened 24 December 2026. Abstract: ℓ²-norm sample from a rank-k approximation of an m×n matrix in O(poly(k) log(mn)) time with sampling data structure access; states that Kerenidis and Prakash’s algorithm gives no exponential speed-up; submitted 10 July 2018." },
    { title: "Sampling-based sublinear low-rank matrix arithmetic framework for dequantizing quantum machine learning", url: "https://arxiv.org/abs/1910.06151", publisher: "arXiv (Chia, Gilyén, Li, Lin, Tang, Wang), DOI 10.1145/3357713.3384314", note: "Opened 24 December 2026. Abstract: classical singular value transformation for close-to-low-rank matrices in time independent of dimension, and the list of dequantised applications; submitted 14 October 2019, DOI 10.1145/3357713.3384314." },
    { title: "Realization of quantum signal processing on a noisy quantum computer", url: "https://arxiv.org/pdf/2303.05533", publisher: "arXiv (Kikuchi, Mc Keever, Coopmans, Lubasch, Benedetti), npj Quantum Information 2023", note: "Opened 24 December 2026. Full PDF: Quantinuum H1-1, Ising chain, five- and seven-qubit experiments, degrees, two-qubit gate counts (up to 328 and 408), gate errors, block-encoding methods, agreement with exact and noiseless results and the stated limitations." },
    { title: "Quantum algorithms: A survey of applications and end-to-end complexities", url: "https://arxiv.org/abs/2310.03011", publisher: "arXiv (Dalzell, McArdle, Berta, Bienias and others)", note: "Opened 24 December 2026. Abstract: end-to-end assessment that spells out all oracles and hidden costs and compares with state-of-the-art classical methods; submitted 4 October 2023, version 2 dated 5 August 2025." },
  ],
};
