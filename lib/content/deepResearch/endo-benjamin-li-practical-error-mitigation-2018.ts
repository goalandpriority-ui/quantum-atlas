import type { DeepProfile } from "../deepTypes";

export const endoBenjaminLiPracticalErrorMitigation2018Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Three claims, stated without the notation",
      body: [
        "The paper makes three separate claims, and they are easier to judge apart. The first is about completeness: a device that can measure a qubit in the Z basis, apply a Hadamard gate and apply a phase gate S can build sixteen single-qubit operations, and a weighted sum of those sixteen can reproduce any single-qubit operation at all, including the mathematical inverse of a noise process. If the noise on each gate is local and Markovian, cancelling it gate by gate therefore needs nothing more exotic than single-qubit Clifford gates and measurements.",
        "The second is about knowledge: the noise model can be taken from gate set tomography even though tomography can never fully separate preparation errors from measurement errors. The authors show that the leftover ambiguity is a similarity transform that leaves every predicted expectation value unchanged, so the mitigated average stays unbiased.",
        "The third is about extrapolation: when errors are rare and independent, a measured value decays approximately as e^(−Nε), so a two-point exponential fit removes far more bias than a straight line through the same two points. This claim is a model, justified by a Poisson argument in Section XII, and it is the only one of the three that is approximate by design.",
      ],
      bullets: [
        "Claim one is exact linear algebra, valid when the basis operations are close enough to ideal.",
        "Claim two is exact for expectation values, given self-consistent tomography.",
        "Claim three is approximate and depends on the signal really decaying towards zero.",
      ],
    },
    {
      heading: "The sixteen operations and a check of their independence",
      body: [
        "Table I of the paper lists the sixteen operations, each with a short recipe from the primitives [π] (measurement in Z), [H] and [S]. Here [A] means the map ρ → AρA†. For a unitary A this is an ordinary gate; for a projector it is a measurement that keeps only one outcome, which the paper also describes as measuring and then re-initialising. The table below groups them.",
      ],
      table: {
        caption: "The sixteen basis operations of the paper’s Table I, grouped by kind. Operators written as in the paper; the recipe column gives the paper’s construction where it fits in a cell.",
        headers: ["Group", "Operations [A] with A equal to", "How many", "Physical meaning"],
        rows: [
          ["Identity and Paulis", "1, σˣ, σʸ, σᶻ", "4", "Do nothing, or a Pauli gate"],
          ["90-degree rotations", "(1 + iσˣ)/√2, (1 + iσʸ)/√2, (1 + iσᶻ)/√2", "3", "Rₓ = [H][S]³[H], R_z = [S]³, R_y from both"],
          ["Two-axis unitaries", "(σʸ + σᶻ)/√2, (σᶻ + σˣ)/√2, (σˣ + σʸ)/√2", "3", "Products of the rotations above"],
          ["Projections", "(1 + σˣ)/2, (1 + σʸ)/2, (1 + σᶻ)/2", "3", "Keep the + outcome of an X, Y or Z measurement"],
          ["Projections with a flip", "(σʸ + iσᶻ)/2, (σᶻ + iσˣ)/2, (σˣ + iσʸ)/2", "3", "Measure, then map to another basis state; (σˣ + iσʸ)/2 = |0⟩⟨1| sends |1⟩ to |0⟩"],
        ],
      },
      after: [
        "For this page the sixteen were written as 4 × 4 Pauli transfer matrices, R_ij = Tr(σ_i A σ_j A†)/2, flattened into 16-entry vectors and stacked as the columns of a 16 × 16 matrix. Its rank is 16, confirming that they are linearly independent. Its smallest singular value comes out as 0.561553, which is (√17 − 3)/2 exactly. The paper’s Appendix C gives the minimum singular value as (13 − 3√17)/2 ≈ 0.315, which is the square of our number; the difference most likely reflects a different normalisation of the matrices, and we did not establish which convention the paper uses (check.py, run 29 December 2026).",
        "The same appendix states that the basis stays invertible if every operation deviates from its ideal form by less than ε_max, with ε_max < s_min/16. In Section VII this is printed as (13 − 3√17)/32 ≈ 0.0351, but the expression evaluates to 0.0197, and 0.0197 is what s_min/16 gives with s_min = 0.315. The printed decimal appears to be a slip; the formula is consistent with the appendix (arithmetic for this page). Either way, the condition is comfortably met by single-qubit operations with error rates of a few tenths of a percent.",
      ],
    },
    {
      heading: "Worked example: cancelling amplitude damping with four of the sixteen",
      body: [
        "Amplitude damping is the error Pauli corrections cannot reach: |1⟩ relaxes to |0⟩ with probability ε, and the state is pushed towards |0⟩ rather than scrambled. The paper’s Appendix H writes it with two Kraus operators, K₀ = diag(1, √(1 − ε)) and K₁ = √ε |0⟩⟨1|. Its Pauli transfer matrix has 1 in the top-left corner, √(1 − ε) for X and Y, 1 − ε for Z, and one off-diagonal entry ε that moves weight from I to Z. That off-diagonal entry is the non-unital part, the drift towards |0⟩.",
        "Step 1: invert the matrix. The inverse has 1/√(1 − ε) on X and Y, 1/(1 − ε) on Z, and −ε/(1 − ε) in the I-to-Z slot. It is not a physical operation: it would push states away from |0⟩ and lengthen the Bloch vector.",
        "Step 2: solve for the sixteen weights. Because the basis is independent, the solution is unique. With ε = 0.01 only four weights are non-zero: 1.007569 on the identity, 0.002532 on a Z gate, and −0.010101 each on the projection onto |0⟩ and on |0⟩⟨1|. Those last two together form one physical operation, measure Z and reset to |0⟩, so the inverse can be read as: mostly do nothing, sometimes apply Z, and with a negative weight reset the qubit.",
        "Step 3: read off the closed form. Matching entries gives weights (1/(1 − ε) + 1/√(1 − ε))/2 on the identity, (1/(1 − ε) − 1/√(1 − ε))/2 on Z, and −ε/(1 − ε) on each projection. The cost is γ = (1 + 2ε)/(1 − ε), 1.030303 at ε = 0.01. A sampler draws the identity with probability 0.977935, Z with 0.002457 and the reset branch with 0.019608, multiplying each result by γ and by −1 on the reset branch.",
        "Step 4: check. Damping |+⟩ with ε = 0.01 gives ⟨X⟩ = 0.994987 and ⟨Z⟩ = 0.01. Applying the weighted sum of the four operations returns ⟨X⟩ = 1, ⟨Z⟩ = 0 and trace 1 to machine precision.",
      ],
      table: {
        caption: "Quasi-probability decomposition of the inverse of amplitude damping at ε = 0.01 in the paper’s sixteen-operation basis, ideal basis operations assumed. Computed for this page with NumPy (check.py, 29 December 2026); an illustration, not a result in the paper.",
        headers: ["Basis operation", "Weight q", "Sampling probability |q|/γ", "Sign"],
        rows: [
          ["[1], do nothing", "1.007569", "0.977935", "+"],
          ["[σᶻ], a Z gate", "0.002532", "0.002457", "+"],
          ["[(1 + σᶻ)/2], keep |0⟩", "−0.010101", "0.009804", "−"],
          ["[(σˣ + iσʸ)/2], map |1⟩ to |0⟩", "−0.010101", "0.009804", "−"],
          ["Total one-norm γ", "1.030303", "1", "γ² = 1.061524"],
        ],
      },
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Output: rank 16 smallest singular value 0.561553 / nonzero q: {1: 1.007569, 4: 0.002532, 13: −0.010101, 16: −0.010101} / gamma 1.030303 formula (1+2e)/(1-e) 1.030303.",
        lines: [
          "import numpy as np",
          "P = [np.eye(2), np.array([[0, 1], [1, 0]]), np.array([[0, -1j], [1j, 0]]), np.diag([1, -1])]",
          "def ptm(Ks):  # Pauli transfer matrix R_ij = Tr(P_i E(P_j))/2",
          "    return np.array([[0.5 * np.trace(Pi @ sum(K @ Pj @ K.conj().T for K in Ks)).real",
          "                      for Pj in P] for Pi in P])",
          "s = 1 / np.sqrt(2); I, X, Y, Z = P",
          "basis = [I, X, Y, Z, s*(I+1j*X), s*(I+1j*Y), s*(I+1j*Z), s*(Y+Z), s*(Z+X), s*(X+Y),",
          "         (I+X)/2, (I+Y)/2, (I+Z)/2, (Y+1j*Z)/2, (Z+1j*X)/2, (X+1j*Y)/2]",
          "A = np.column_stack([ptm([B]).ravel() for B in basis])",
          "sv = np.linalg.svd(A, compute_uv=False)",
          "print(\"rank\", np.linalg.matrix_rank(A), \"smallest singular value\", round(float(sv.min()), 6))",
          "eps = 0.01",
          "damp = ptm([np.diag([1, np.sqrt(1 - eps)]), np.sqrt(eps) * (X + 1j*Y) / 2])",
          "q = np.linalg.solve(A, np.linalg.inv(damp).ravel())",
          "print(\"nonzero q:\", {i + 1: round(float(v), 6) for i, v in enumerate(q) if abs(v) > 1e-12})",
          "print(\"gamma\", round(float(abs(q).sum()), 6), \"formula (1+2e)/(1-e)\", round((1 + 2*eps) / (1 - eps), 6))",
        ],
      },
    },
    {
      heading: "What twirling does to the same bill",
      body: [
        "The reset branch is the expensive part of the amplitude-damping inverse: it carries two of the three units of γ − 1 ≈ 3ε. The paper’s Section X discusses Pauli twirling as a way to cut cost, there for two-qubit Clifford gates. The same idea can be tried on the damping example. Surrounding the noisy step with a random Pauli and its inverse averages away the off-diagonal I-to-Z entry and leaves a Pauli channel with fidelities √(1 − ε) on X and Y and 1 − ε on Z. Its inverse needs only the identity and Pauli gates, and its cost is 1/(1 − ε).",
        "The table compares three cases at the same parameter ε, including single-qubit depolarising noise in the paper’s own convention, (1 − 4ε/3)[1] + (ε/3)Σ[σ], whose inverse has cost (3/f − 1)/2 with f = 1 − 4ε/3. The same ε does not mean the same physical damage across rows, so the comparison shows how cost depends on the kind of noise, not which noise is worse.",
      ],
      table: {
        caption: "One-norm γ of the inverse for three single-qubit noise models, and γ²ⁿ for n = 100 noisy steps (the factor on the number of runs). Computed for this page (check.py, 29 December 2026); illustration.",
        headers: ["ε", "Amplitude damping, 16-operation basis", "Twirled amplitude damping, Paulis only", "Depolarising, paper’s convention", "Runs factor γ²⁰⁰ for 100 steps: damping / twirled / depolarising"],
        rows: [
          ["0.001", "1.003003", "1.001001", "1.002003", "1.82 / 1.22 / 1.49"],
          ["0.005", "1.015075", "1.005025", "1.010067", "19.9 / 2.73 / 7.41"],
          ["0.01", "1.030303", "1.010101", "1.020270", "391.7 / 7.46 / 55.3"],
          ["0.05", "1.157895", "1.052632", "1.107143", "5.4 × 10¹² / 28,529 / 6.9 × 10⁸"],
        ],
      },
      after: [
        "At ε = 0.01 the twirled version needs about 52 times fewer runs over 100 steps, 7.46 against 391.7. The saving has a price that the arithmetic hides: twirling only helps if the Pauli gates used to twirl are much cleaner than the noise being cancelled, which is the condition the paper states, and the inverse of the twirled channel cancels the twirled noise, so every run must actually be twirled. Without twirling, the measure-and-reset operation must also be good: Song and colleagues later reported measurement-and-reset fidelities around 0.9 on their device, far worse than their single-qubit gates.",
      ],
    },
    {
      heading: "How tomography’s blind spot is made harmless",
      body: [
        "Gate set tomography fits preparations, gates and measurements together. The paper describes the single-qubit version with four input states, |0⟩, |1⟩, |+⟩ and the +1 eigenstate of Y, and four observables, I, X, Y and Z; for a pair of qubits it uses the 16 tensor products of each. The output is only determined up to an invertible matrix T: replacing each gate O by TOT⁻¹, each state |ρ⟩⟩ by T|ρ⟩⟩ and each observable ⟨⟨Q| by ⟨⟨Q|T⁻¹ fits the data equally well, because the T’s cancel in every product ⟨⟨Q|O…O|ρ⟩⟩.",
        "This is why preparation and measurement errors cannot be told apart: a little error moved from the state to the observable is just a different T. The authors’ point is that mitigation does not need to tell them apart. A decomposition built from the transformed operations predicts the same expectation values as one built from the true operations, so the sampled average converges to the same ideal number either way.",
        "What T does affect is the cost. The weights, and so C, depend on which T is chosen, and the paper picks T to keep C small, including an explicit 4 × 4 choice for the case of low-error initialisation. In the depolarising cost estimates, optimising T is one of the conditions under which C − 1 approaches 2ε rather than 3ε for a two-qubit gate.",
      ],
    },
    {
      heading: "Worked example: one exponential, two error rates",
      body: [
        "The paper’s extrapolation runs at a base error rate and at twice that rate, r = 2. Its exponential estimate is E(0) = E(ε)^(r/(r − 1)) × E(rε)^(1/(1 − r)), which at r = 2 is E(ε)²/E(2ε); the linear estimate is 2E(ε) − E(2ε). To see how they differ, take a toy signal that obeys the paper’s model exactly: ideal value 0.5, as in its SWAP test, and E = 0.5e^(−x), where x is the expected number of errors per circuit at the base rate.",
        "Trace x = 1 by hand. The base run gives 0.5e^(−1) = 0.1839 and the doubled run 0.5e^(−2) = 0.0677. The straight line gives 2 × 0.1839 − 0.0677 = 0.3002, still 0.20 short. The exponential gives 0.1839²/0.0677 = 0.0338/0.0677 = 0.5000. A three-point Richardson fit at 1, 2 and 3 times the base rate (weights 3, −3, 1) reaches only 0.3737.",
        "Exactness has a statistical price. For ±1 outcomes with N shots per point, the standard deviation of 2E₁ − E₂ is √((4(1 − E₁²) + (1 − E₂²))/N); for E₁²/E₂, to first order, the two runs enter with sensitivities 2E₁/E₂ and E₁²/E₂². The table lists the factor by which each estimator’s standard deviation exceeds one shot’s, so the spread is that factor divided by √N.",
      ],
      table: {
        caption: "Toy model E = 0.5e^(−x), ideal value 0.5, runs at the base rate and twice it (and three times for Richardson). Exact data, so the errors are pure model error; spread factors are first-order standard deviations per √N for ±1 outcomes. Computed for this page (check.py, 29 December 2026); illustration, not the paper’s data.",
        headers: ["Expected errors x", "Raw E(ε)", "Linear 2E₁ − E₂", "Richardson 1, 2, 3", "Exponential E₁²/E₂", "Spread factor linear / exponential"],
        rows: [
          ["0.25", "0.3894", "0.4755", "0.4946", "0.5000", "2.07 / 2.84"],
          ["0.5", "0.3033", "0.4226", "0.4695", "0.5000", "2.14 / 4.13"],
          ["1.0", "0.1839", "0.3002", "0.3737", "0.5000", "2.21 / 9.11"],
          ["1.5", "0.1116", "0.1982", "0.2656", "0.5000", "2.23 / 21.97"],
          ["2.0", "0.0677", "0.1262", "0.1768", "0.5000", "2.23 / 56.55"],
          ["3.0", "0.0249", "0.0485", "0.0710", "0.5000", "2.24 / 405.4"],
        ],
      },
      after: [
        "At x = 1, a standard error of 0.01 needs about 830,000 shots per point for the exponential estimate against about 49,000 for the linear one, and about 9,700 for the biased raw value. Once x passes about 1 the exponential spread factor grows roughly as e^(2x), the same kind of exponential bill that quasi-probability cancellation pays, just hidden in the division by a small number.",
        "A simulation at x = 0.5 with 10,000 shots per point, 20,000 repetitions, gave a mean of 0.5021, a spread of 0.0411 and a mean absolute error of 0.0327, against a pure bias of 0.0774 for the linear estimate, whose spread is 0.0214. The small upward shift of the mean comes from dividing by a noisy number.",
        "The model can also be wrong. If the signal settles at 0.05 instead of 0 at high noise, E = 0.05 + 0.45e^(−x), the exponential estimate at x = 1 is 0.4189, not 0.5. If two groups of error locations damp the signal at different rates, E = 0.25e^(−0.5x) + 0.25e^(−1.5x), it gives 0.4120 at x = 1 and 0.3165 at x = 2. Both are still better than linear (0.3202 and 0.3104 at x = 1), but they show why the paper’s Pauli-noise simulation, whose noise was deliberately inhomogeneous, left exponential extrapolation with a bias of about 0.01.",
      ],
    },
    {
      heading: "The SWAP-test simulations in the paper’s own numbers",
      body: [
        "The test circuit compares a GHZ state on one register with |00…0⟩ on another through a probe qubit, so the ideal ⟨Z⟩ on the probe is 0.5. The paper gives its gate count as 23N_q − 21; for 19 qubits that is 416 gates, and for 51 qubits 1,152, matching the figure the authors quote. The Pauli noise had p_x = p_y = 0.0001 and p_z = 0.0006 per elementary error, giving totals of 0.08% for preparation and measurement, 0.16% for single-qubit gates and 0.32% for two-qubit gates, about one expected error event per circuit. Leakage, modelled as |1⟩ escaping with probability 0.0008, needed an extra simulated qubit, so that test used 15 qubits.",
        "Each estimate used 10⁴ circuit runs, and each distribution was built from at least 10³ estimates. The paper reports the expected absolute error that pure shot noise would give for 10⁴ runs as 0.006910; with variance 1 − 0.5² = 0.75 per run, √(2/π) × √(0.75/10⁴) reproduces it.",
      ],
      table: {
        caption: "Mean estimates and expected absolute errors as reported by Endo, Benjamin and Li (arXiv:1712.09271, full text). Ideal value 0.5; 10⁴ runs per estimate; shot-noise floor 0.006910. Extrapolation used error rates ε₀ and 2ε₀.",
        headers: ["Method", "Pauli noise, 19 qubits: mean", "Expected absolute error", "Leakage, 15 qubits: mean", "Expected absolute error"],
        rows: [
          ["No mitigation", "0.1961", "0.3039", "0.3819", "0.1181"],
          ["Linear extrapolation", "0.3415", "0.1853", "0.4710", "0.0294"],
          ["Exponential extrapolation", "0.5111", "0.06501", "0.4986", "0.01882"],
          ["Quasi-probability", "0.5011", "0.0491", "0.5007", "0.0434"],
        ],
      },
      after: [
        "Two readings follow from the table. Quasi-probability cancellation has the smallest bias in both models, but its expected absolute error is about seven times the shot-noise floor under Pauli noise (0.0491 against 0.006910), because the same 10⁴ runs are spread over a wider distribution. Exponential extrapolation, under leakage, came within a factor of about 2.7 of the floor (0.01882 against 0.006910, computed), which the authors describe as about three. Which method wins therefore depends on whether bias or spread dominates at a fixed budget, which is how the paper can describe its gains as coming without extra time: the comparison holds the number of runs fixed at 10⁴, and the price appears as spread, not as extra runs.",
        "For 51 qubits at error rates of 0.1% for two-qubit and 0.01% for single-qubit gates, which the authors associate with trapped ions, they estimate C = 2.956 for Pauli noise and 4.338 for leakage, so C² = 8.74 and 18.82 times more runs for the same precision as a noiseless machine.",
      ],
    },
    {
      heading: "From simulation to hardware, and the cost proofs that followed",
      body: [
        "The table collects what later work did with the paper’s plan, each as reported in the source opened for this page. The hardware results are small, one or two qubits for the direct tests, and each group used a simplified tomography rather than full GST. The theory results answer a question the paper leaves open: whether a cleverer decomposition could avoid the exponential cost.",
      ],
      table: {
        caption: "Follow-up work as reported by its authors. Values are the authors’ reported numbers, not a common benchmark; ratios marked computed are this page’s arithmetic.",
        headers: ["Work", "Platform or type", "What was done", "Reported numbers"],
        rows: [
          ["Song, Cui, Wang, Hao, Feng, Li (preprint Dec 2018, Science Advances)", "Superconducting, 4 of 10 transmons used", "GST plus quasi-probability with 16 single-qubit operations including measurement and reset", "Two-qubit error at φ = π/2 from 0.1690 to 0.0102 (16.6× computed); cost 8.71 cut to 1.77 by twirling"],
          ["Zhang, Lu, Zhang, Chen, Li, Zhang, Kim (Nature Communications 2020)", "Trapped ¹⁷¹Yb⁺ ions", "GST and quasi-probability cancellation of single- and two-qubit gates", "Two-qubit error per gate 0.99 × 10⁻² physical, 0.96 × 10⁻³ mitigated (about 10× computed)"],
          ["van den Berg, Minev, Kandala, Temme (preprint 2022, Nature Physics 2023)", "IBM 27-qubit Falcon, ibm_hanoi", "Learned sparse Pauli–Lindblad model, inverted for PEC on Trotter circuits", "4- and 10-qubit Ising chains; γ = 1.03 for one layer; 39 model terms for 4 qubits against 255 for a full model (computed)"],
          ["Kim and colleagues (Nature 2023)", "IBM 127-qubit Eagle, ibm_kyiv", "Same learned model used to amplify noise, then extrapolation", "Up to 2,880 CNOTs; gains 1, 1.2, 1.6; exponential and linear fits"],
          ["Takagi (Physical Review Research 2021)", "Theory", "Optimal cost of PEC over all noisy operations", "Temme–Bravyi–Gambetta cost is optimal for depolarising and dephasing noise"],
          ["Quek, Stilck França, Khatri, Meyer, Eisert (Nature Physics 2024)", "Theory", "Lower bounds for any error mitigation", "Superpolynomial samples needed in the worst case, even at shallow depth"],
        ],
      },
      after: [
        "The Song result shows the sixteen-operation idea surviving contact with poor components: their two-qubit gates had errors of several percent, and the authors estimate that a device would need about 99.3% gate and measurement fidelity to reach the same 0.0102 error without mitigation. The van den Berg result shows where the original plan had to change. Full GST of every qubit pair does not scale, and crosstalk violates the assumption that each gate’s noise is its own, so the learned model keeps exactly the terms a crosstalk model needs: single-qubit terms and two-qubit terms on connected pairs, 3n + 9(n − 1) coefficients for a chain of n qubits, 111 for 10 qubits against more than a million for a full Pauli model.",
      ],
    },
    {
      heading: "Misreadings to avoid, and what is still open",
      body: [
        "Three misreadings come up often. The first is that the paper invented probabilistic error cancellation; it generalised a scheme Temme, Bravyi and Gambetta had proposed for Pauli-type noise. The second is that its methods cost no time; the simulations hold the number of runs fixed, and the paper’s own cost analysis says the runs needed for a fixed precision grow as C², about e^(4Nε). The third is that exponential extrapolation is exact; it is exact only for a single exponential decaying to zero, and Kim and colleagues wrote in 2023 that for non-Clifford circuits its validity is no longer guaranteed, testing it on verifiable circuits before relying on it.",
        "Open questions remain where the paper left them. Noise that drifts or has memory falls outside the per-gate model, and how much bias it leaves after cancellation is still measured case by case. Learning a noise model accurately enough at scale is the practical bottleneck. And the cost bound means that mitigation, however well done, works only while the expected number of errors per circuit stays around a few; Quek and colleagues’ result says no cleverer estimator escapes that in general.",
      ],
      bullets: [
        "Shown: any local Markovian noise can in principle be cancelled with single-qubit Cliffords and measurements, without bias.",
        "Shown: tomography’s ambiguity does not bias the mitigated average.",
        "Shown in simulation: exponential extrapolation beat linear on 15- and 19-qubit SWAP tests.",
        "Not shown: any hardware result, any non-Markovian case, or any escape from exponential sampling cost.",
      ],
    },
  ],
  refs: [
    { title: "Practical Quantum Error Mitigation for Near-Future Applications (abstract page)", url: "https://arxiv.org/abs/1712.09271", publisher: "arXiv:1712.09271 (Endo, Benjamin, Li)", note: "Opened 29 December 2026. Checked the title, the three authors, submission on 26 December 2017, version 2 of 27 May 2018, the DOI 10.1103/PhysRevX.8.031027, and the abstract’s claims: GST-based protocol, complete elimination of localised Markovian errors with single-qubit Cliffords and measurements, exponential extrapolation, and simulations of up to 19 qubits." },
    { title: "Practical Quantum Error Mitigation for Near-Future Applications (full text)", url: "https://arxiv.org/pdf/1712.09271v2", publisher: "arXiv:1712.09271v2, full text", note: "Opened 29 December 2026. Full text read: Oxford and Beijing affiliations; Table I of sixteen operations; inverse and compensation methods; s_min = (13 − 3√17)/2 and the printed threshold 0.0351; C − 1 ≈ aε with a from 2 to 3 and the Nε ≈ 2 rule; CNOT cost 9; Appendix H error models; the SWAP-test gate count 23N_q − 21, error rates, 10⁴ runs, the four means for Pauli and leakage noise, the floor 0.006910, and the 51-qubit costs 2.956 and 4.338." },
    { title: "Error mitigation for short-depth quantum circuits", url: "https://arxiv.org/abs/1612.02058", publisher: "arXiv:1612.02058 (Temme, Bravyi, Gambetta); Physical Review Letters 119, 180509 (2017)", note: "Opened 29 December 2026. Checked the submission date of 6 December 2016, the DOI 10.1103/PhysRevLett.119.180509, and the abstract’s two schemes: Richardson extrapolation to zero noise and quasi-probability resampling of randomised circuits, both without extra qubits." },
    { title: "Efficient variational quantum simulator incorporating active error minimisation", url: "https://arxiv.org/abs/1611.09301", publisher: "arXiv:1611.09301 (Li, Benjamin); Physical Review X 7, 021050 (2017)", note: "Opened 29 December 2026. Checked the authors, the submission date of 28 November 2016, the DOI 10.1103/PhysRevX.7.021050, and the abstract’s idea of boosting errors on purpose and extrapolating to the zero-error case." },
    { title: "Quantum computation with universal error mitigation on superconducting quantum processor", url: "https://arxiv.org/pdf/1812.10903", publisher: "arXiv:1812.10903 (Song, Cui, Wang, Hao, Feng, Li); Science Advances, DOI 10.1126/sciadv.aaw5686", note: "Opened 29 December 2026. Full text read, and the abstract page opened the same day: ten-transmon device with four qubits used; GST with 257 operations; measurement-reset fidelities near 0.9; one-qubit error 0.027 to 0.003; two-qubit error at φ = π/2 from 0.1690 to 0.0102; cost 8.71 reduced to 1.77 with twirling; the 99.3% fidelity comparison." },
    { title: "Error-mitigated quantum gates exceeding physical fidelities in a trapped-ion system", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6992797", publisher: "Nature Communications (2020), open-access copy on PubMed Central, DOI 10.1038/s41467-020-14376-z", note: "Opened 29 December 2026. Checked the seven authors, ¹⁷¹Yb⁺ qubits and Mølmer–Sørensen gate, GST with 10,000 repetitions per setting, and the reported error rates: single-qubit (1.10 ± 0.12) × 10⁻³ to (1.44 ± 5.28) × 10⁻⁵, two-qubit (0.99 ± 0.06) × 10⁻² to (0.96 ± 0.10) × 10⁻³." },
    { title: "Probabilistic error cancellation with sparse Pauli-Lindblad models on noisy quantum processors", url: "https://arxiv.org/pdf/2201.09866", publisher: "arXiv:2201.09866 (van den Berg, Minev, Kandala, Temme); Nature Physics, DOI 10.1038/s41567-023-02042-2", note: "Opened 29 December 2026. Full text read, and the abstract page opened the same day: 27-qubit ibm_hanoi; 4-qubit chain up to 15 Trotter steps and 10-qubit chain up to 7; γ = 1.03 for the first layer; 3n + 9(n − 1) model coefficients; average CX error about 0.98% and readout about 2.5%." },
    { title: "Evidence for the utility of quantum computing before fault tolerance", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10266970", publisher: "Nature 618, 500–505 (2023), open-access copy on PubMed Central (Kim and colleagues)", note: "Opened 29 December 2026. Checked the 127-qubit ibm_kyiv processor, up to 2,880 CNOTs, noise gains 1, 1.2, 1.6 and 1, 1.3, 1.6, probabilistic error amplification with the sparse Pauli–Lindblad model, the finding that exponential fits generally gave less bias than linear ones, and the remark that exponential extrapolation is not guaranteed for non-Clifford circuits." },
    { title: "Optimal resource cost for error mitigation", url: "https://arxiv.org/abs/2006.12509", publisher: "arXiv:2006.12509 (Takagi); Physical Review Research 3, 033178 (2021)", note: "Opened 29 December 2026. Checked the author, the DOI 10.1103/PhysRevResearch.3.033178, and the abstract’s result that the Temme–Bravyi–Gambetta decomposition is optimal for depolarising and dephasing noise even when all noisy operations may be used." },
    { title: "Exponentially tighter bounds on limitations of quantum error mitigation", url: "https://arxiv.org/abs/2210.11505", publisher: "arXiv:2210.11505 (Quek, Stilck França, Khatri, Meyer, Eisert); Nature Physics (2024), DOI 10.1038/s41567-024-02536-7", note: "Opened 29 December 2026. Checked the five authors, first submission on 20 October 2022, the DOI, and the abstract’s claim that worst-case mitigation needs superpolynomially many samples even at shallow depth." },
    { title: "Digital zero noise extrapolation for quantum error mitigation", url: "https://arxiv.org/abs/2005.10921", publisher: "arXiv:2005.10921 (Giurgica-Tiron, Hindy, LaRose, Mari, Zeng); IEEE QCE 2020, DOI 10.1109/QCE49297.2020.00045", note: "Opened 29 December 2026. Checked the authors, the DOI, and the abstract: unitary folding and parameter scaling for noise amplification, an adaptive extrapolation method, and reported error reductions of 18 to 24 times in benchmarks." },
    { title: "Quantum Error Mitigation", url: "https://arxiv.org/abs/2210.00921", publisher: "arXiv:2210.00921 (Cai, Babbush, Benjamin, Endo, Huggins, Li, McClean, O’Brien); Reviews of Modern Physics 95, 045005 (2023)", note: "Opened 29 December 2026. Checked the eight authors, the DOI 10.1103/RevModPhys.95.045005, and the abstract’s scope: a survey of methods, their in-principle performance, hardware demonstrations, shared limitations and open problems." },
  ],
};
