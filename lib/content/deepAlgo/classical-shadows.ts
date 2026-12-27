import type { DeepProfile } from "../deepTypes";

export const classicalShadows: DeepProfile = {
  checkedOn: "December 27, 2026",
  sections: [
    {
      heading: "The estimator, the shadow norm and the two theorems of Huang, Kueng and Preskill",
      body: [
        "The 2020 paper treats measurement as a channel. Applying a random U from an ensemble and recording the outcome b maps ρ to the average of U†|b⟩⟨b|U weighted by the Born probability ⟨b|UρU†|b⟩. Call that map M. If the ensemble is rich enough, M is invertible, and ρ̂ = M⁻¹(U†|b⟩⟨b|U) has expectation exactly ρ. Nothing about ρ needs to be assumed: unbiasedness holds for every state.",
        "For one qubit measured in a uniformly random Pauli basis, M sends I to I and each of X, Y and Z to one third of itself; this page checked those four images numerically. M is therefore a depolarizing channel that keeps one third of the Bloch vector, and its inverse is A ↦ 3A − tr(A)I. For n qubits measured independently, the inverse is the tensor product, which gives the snapshot ρ̂ = ⊗ⱼ (3Uⱼ†|bⱼ⟩⟨bⱼ|Uⱼ − I). For the n-qubit Clifford group the paper gives M⁻¹(A) = (2ⁿ + 1)A − tr(A)I and ρ̂ = (2ⁿ + 1)U†|b⟩⟨b|U − I.",
        "The variance of tr(Oρ̂) depends on the state, so the paper bounds it by its worst case over all states, which it calls the shadow norm ‖O‖²_shadow; it is computed for the centred observable O − tr(O)I/2ⁿ, since the identity part is known. Lemma 1 states that the single-snapshot variance is at most this norm. The table collects the bounds the paper proves for the two ensembles.",
      ],
      table: {
        caption: "What the 2020 paper proves for its two measurement ensembles (k = number of qubits an observable acts on).",
        headers: ["Ensemble", "Snapshot ρ̂", "Shadow norm bound", "Snapshots for M observables (Theorem 1)", "Lower bound for any single-copy method"],
        rows: [
          ["Random single-qubit Pauli bases", "⊗ⱼ (3Uⱼ†|bⱼ⟩⟨bⱼ|Uⱼ − I)", "≤ 4ᵏ‖O‖²_∞; equal to 3ᵏ for a Pauli string, ≤ 3ᵏ for tensor products", "O(log(M/δ) · 4ᵏ‖O‖²_∞ / ε²)", "Ω(log M · 3ᵏ / ε²) for k-local observables (Theorem 3)"],
          ["Random n-qubit Clifford circuits", "(2ⁿ + 1)U†|b⟩⟨b|U − I", "≤ 3 tr(O²)", "O(log(M/δ) · tr(O²) / ε²)", "Ω(log M · tr(O²) / ε²) (Theorem 2)"],
        ],
      },
      after: [
        "Theorem 1 makes the estimate robust by median of means: split the snapshots into K = 2 log(2M/δ) batches of N = 34‖O‖²_shadow/ε² snapshots, average within each batch and take the median of the K averages. By Chebyshev’s inequality each batch average misses by more than ε with probability at most 1/34; the median misses only if half the batches do, which happens with probability at most 2e^(−K/2); a union bound over the M observables then gives overall failure probability δ. The paper calls its constants conservative.",
        "The lower bounds mean the shape of the result cannot be improved by any procedure that measures one copy at a time: the 3ᵏ cost of local Pauli measurements and the tr(O²) cost of Clifford measurements are properties of the information available, not of this estimator. For general k-local observables under Pauli shadows the proven upper bound is 4ᵏ against a lower bound of 3ᵏ. The paper also treats quadratic functions such as purities with a pairwise estimator, without a lower bound.",
      ],
    },
    {
      heading: "The test state: a weighted four-qubit cat state with 10% white noise",
      body: [
        "The example on this page uses ρ = 0.9|ψ⟩⟨ψ| + 0.1 I/16 with |ψ⟩ = cos(π/8)|0000⟩ + sin(π/8)|1111⟩. The unequal weights make one-body Z values non-zero, the noise keeps the state mixed, and the cat structure puts weight on a four-body X string, so local, global and nonlinear properties all have something to estimate. The dictionary entry uses one qubit in |0⟩ and a Bell pair; this state shares neither.",
        "The table lists the exact values (computed by NumPy from the 16 × 16 density matrix), the exact variance of a single shadow snapshot obtained by enumerating all 81 basis settings and 16 outcomes, and the variance of one shot of a dedicated measurement of the same Pauli string, which is 1 − ⟨P⟩². For a Pauli string the shadow variance is exactly 3ᵏ − ⟨P⟩², since a matching snapshot contributes (±3ᵏ)² with probability 3⁻ᵏ.",
      ],
      table: {
        caption: "Exact targets and per-shot variances for the test state. Computed with NumPy on 27 December 2026.",
        headers: ["Property", "Exact value", "Weight k", "Shadow variance per snapshot", "Dedicated variance per shot", "Ratio"],
        rows: [
          ["⟨Z₁⟩ (same on every qubit)", "0.6364", "1", "2.595", "0.595", "4.4"],
          ["⟨X₁⟩", "0", "1", "3.000", "1.000", "3.0"],
          ["⟨Z₁Z₂⟩ (same for all 6 pairs)", "0.9", "2", "8.19", "0.19", "43"],
          ["⟨X₁X₂⟩", "0", "2", "9.00", "1.00", "9.0"],
          ["⟨X₁X₂X₃X₄⟩", "0.6364", "4", "80.6", "0.595", "135"],
          ["⟨Z₁Z₂Z₃Z₄⟩", "0.9", "4", "80.2", "0.19", "422"],
          ["Fidelity ⟨ψ|ρ|ψ⟩", "0.90625", "4 (global)", "3.418", "not a single Pauli", "–"],
          ["Purity tr(ρ₁₂²)", "0.655", "2 (quadratic)", "pairwise estimator", "needs two copies", "–"],
        ],
      },
      after: [
        "Of the 66 one- and two-body strings, ten are non-zero: the four ⟨Z_j⟩ and the six ⟨Z_iZ_j⟩. The ratio column is the price of not choosing the basis in advance; it is largest for strings near ±1, whose dedicated measurement is almost noiseless.",
        "The fidelity estimator is a global quantity yet has a modest variance of 3.418, because this state lives mostly on two basis states. Its snapshot values are lumpy: they range from −7.12 to 13.80, and the largest value comes from the setting (Z, Z, Z, Z) with outcome 0000, worth 16cos²(π/8) + sin²(π/8) = 13.80.",
      ],
    },
    {
      heading: "One snapshot from bases (Z, Z, X, Y), traced through every estimator",
      body: [
        "Take the shot in which the random draw chose Z for qubits 1 and 2, X for qubit 3 and Y for qubit 4, and the device returned bits 0, 0, 0, 1. Under that setting the outcome 0001 has probability 0.198 for the test state. The per-qubit snapshot matrices 3U†|b⟩⟨b|U − I are diag(2, −1) for Z with bit 0, the matrix with 0.5 on the diagonal and 1.5 off it for X with bit 0, and the matrix with 0.5 on the diagonal and ±1.5i off it for Y with bit 1.",
      ],
      table: {
        caption: "Contributions of the single snapshot (Z, Z, X, Y; bits 0001) to the estimators. Values checked in NumPy on 27 December 2026.",
        headers: ["Estimator", "Bases match?", "Value from this snapshot", "Reason"],
        rows: [
          ["Z₁, Z₂", "yes", "+3 each", "3 × (+1) for bit 0"],
          ["X₃", "yes", "+3", "3 × (+1) for bit 0"],
          ["Y₄", "yes", "−3", "3 × (−1) for bit 1"],
          ["Z₁Z₂, Z₁X₃", "yes", "+9 each", "9 × (+1)(+1)"],
          ["Z₁Y₄, Z₂Y₄, X₃Y₄", "yes", "−9 each", "9 × (+1)(−1)"],
          ["Z₂X₃", "yes", "+9", "9 × (+1)(+1)"],
          ["X₁, Z₃, X₁X₂ and 53 others", "no", "0", "at least one basis differs"],
          ["X₁X₂X₃X₄, Z₁Z₂Z₃Z₄", "no", "0", "four bases must all match"],
          ["Fidelity with |ψ⟩", "always used", "0.890", "cos²(π/8) × (2·2·0.5·0.5) + sin²(π/8) × ((−1)(−1)·0.5·0.5)"],
        ],
      },
      after: [
        "So one shot feeds ten of the 66 local strings, about 15%, plus the fidelity. The fidelity term has no cross contribution because the Z-basis matrices on qubits 1 and 2 are diagonal, so no product of off-diagonal entries can connect |0000⟩ to |1111⟩. The code below generates 3,000 such snapshots and evaluates a few estimators; each snapshot is kept as basis labels and bits, never as a 16 × 16 matrix except for the one fidelity evaluation.",
      ],
      code: {
        caption: "Random-Pauli shadows of the test state and five estimates. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3. Output: Z1 0.658  Z1Z2 0.897  X1X2 -0.081  X1X2X3X4 0.675  F 0.947",
        lines: [
          "import numpy as np",
          "rng = np.random.default_rng(2026)",
          "n, N, th, p = 4, 3000, np.pi/8, 0.1",
          "psi = np.zeros(16, complex); psi[0], psi[15] = np.cos(th), np.sin(th)",
          "rho = (1-p)*np.outer(psi, psi.conj()) + p*np.eye(16)/16",
          "H = np.array([[1, 1], [1, -1]])/np.sqrt(2)",
          "U1 = [H, H @ np.diag([1, -1j]), np.eye(2)]            # rotate to measure X, Y, Z",
          "def kron(ms):",
          "    out = np.ones((1, 1))",
          "    for m in ms: out = np.kron(out, m)",
          "    return out",
          "bases = rng.integers(0, 3, (N, n)); outs = np.empty((N, n), int); fid = np.empty(N)",
          "for t in range(N):",
          "    U = kron([U1[c] for c in bases[t]])",
          "    pr = np.clip(np.real(np.diag(U @ rho @ U.conj().T)), 0, None)",
          "    idx = rng.choice(16, p=pr/pr.sum())",
          "    outs[t] = [(idx >> (n-1-j)) & 1 for j in range(n)]",
          "    vs = [U1[c].conj().T[:, b] for c, b in zip(bases[t], outs[t])]",
          "    fid[t] = np.real(psi.conj() @ kron([3*np.outer(v, v.conj()) - np.eye(2) for v in vs]) @ psi)",
          "sgn = 1 - 2*outs",
          "def pauli(c, qs):                                       # Pauli-string estimate",
          "    hit = np.all(bases[:, qs] == c, axis=1)",
          "    return np.mean(hit * 3**len(qs) * np.prod(sgn[:, qs], axis=1))",
          "print(\"Z1 %.3f  Z1Z2 %.3f  X1X2 %.3f  X1X2X3X4 %.3f  F %.3f\" % (",
          "    pauli(2, [0]), pauli(2, [0, 1]), pauli(0, [0, 1]), pauli(0, [0, 1, 2, 3]), fid.mean()))",
        ],
      },
    },
    {
      heading: "Error against the number of snapshots, with a plain mean and with median of means",
      body: [
        "For each N the simulation drew N snapshots from the exact outcome distributions, estimated every quantity, and repeated this 300 times. Median of means used K = 10 batches. The table reports the median, over the 300 repetitions, of the worst error among the 66 one- and two-body strings, and root-mean-square (RMS) errors for three single quantities. The last row gives the RMS error predicted from the exact variances, √(variance/N), for the plain mean.",
      ],
      table: {
        caption: "Simulated errors for the test state, 300 repetitions per N, K = 10 batches for median of means (MoM). Run on 27 December 2026 with Python 3.13, NumPy 2.5.3.",
        headers: ["Snapshots N", "Worst of 66, mean / MoM", "95th pct of worst, mean / MoM", "RMS Z₁Z₂, mean / MoM", "RMS X₁X₂X₃X₄, mean / MoM", "RMS fidelity, mean / MoM", "Predicted RMS Z₁Z₂ / X₁X₂X₃X₄ / fidelity"],
        rows: [
          ["100", "0.720 / 0.900", "0.990 / 0.900", "0.270 / 0.376", "0.887 / 0.636", "0.189 / 0.197", "0.286 / 0.898 / 0.185"],
          ["300", "0.420 / 0.450", "0.542 / 0.600", "0.154 / 0.194", "0.571 / 0.742", "0.110 / 0.131", "0.165 / 0.518 / 0.107"],
          ["1,000", "0.234 / 0.270", "0.315 / 0.360", "0.096 / 0.112", "0.275 / 0.386", "0.059 / 0.068", "0.091 / 0.284 / 0.059"],
          ["3,000", "0.135 / 0.150", "0.180 / 0.211", "0.051 / 0.060", "0.172 / 0.200", "0.034 / 0.041", "0.052 / 0.164 / 0.034"],
          ["10,000", "0.075 / 0.090", "0.097 / 0.117", "0.029 / 0.035", "0.098 / 0.107", "0.019 / 0.022", "0.029 / 0.090 / 0.019"],
        ],
      },
      after: [
        "The plain-mean errors follow √(variance/N) closely, so exact variances are a reliable planning tool. The four-body string X₁X₂X₃X₄ is about √(80.6/8.19) ≈ 3.1 times noisier than the two-body strings. Median of means was worse in almost every cell, by roughly 10 to 20% at large N.",
        "The small-N row shows why. With N = 100 and K = 10, each batch holds 10 snapshots, and a given two-body string is matched in a batch with probability 1 − (8/9)¹⁰ = 0.69. In the other 31% of batches the batch average is exactly 0, and for at least one of the six Z_iZ_j pairs the median usually lands on such a zero, which is why the worst-of-66 error sits at 0.900, the full value of ⟨Z_iZ_j⟩. Median of means pays off for estimators with rare huge values, where one outlier can wreck a plain mean; the 4-qubit Pauli estimators here are bounded by 81 and behave well enough without it. Its role in the theorem is to turn a variance bound into an exponentially small failure probability with only a log(1/δ) cost.",
      ],
    },
    {
      heading: "The same shot budget spent three ways: random shadows, nine fixed settings, one string at a time",
      body: [
        "If the list of observables is known in advance, randomness is not required. Nine settings built from an orthogonal array, rows (a, b, a + b, a + 2b) mod 3 with 0, 1, 2 read as X, Y, Z, cover every pair of qubits with all nine basis pairs exactly once: XXXX, XYYZ, XZZY, YXYY, YYZX, YZXZ, ZXZZ, ZYXY and ZZYX. Spending N/9 shots on each gives every two-body string exactly N/9 matching shots and every one-body string N/3, the same fractions random shadows achieve on average. The third strategy measures each of the 66 strings on its own with N/66 shots.",
      ],
      table: {
        caption: "Median over 300 repetitions of the worst error among the 66 one- and two-body strings, at equal total shots. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3.",
        headers: ["Total shots", "Random Pauli shadows", "Nine fixed settings (N/9 each)", "One string at a time (shots each)"],
        rows: [
          ["900", "0.250", "0.240", "0.692 (13)"],
          ["3,000", "0.135", "0.135", "0.378 (45)"],
          ["9,000", "0.076", "0.076", "0.221 (136)"],
        ],
      },
      after: [
        "For these 66 strings the fixed design matches random shadows almost exactly: the fluctuation in how many shots happen to match, which the fixed design removes, is a small part of the error. Measuring one string at a time loses by a factor of about 2.8 because each shot serves one observable instead of ten.",
        "The fixed design differs where it was not built to be fair. Its first row happens to be XXXX, so X₁X₂X₃X₄ gets 333 dedicated shots out of 3,000 and an RMS error of 0.043 in simulation (0.042 predicted), against 0.159 for random shadows in the same run (0.164 predicted), which match all four bases in only one shot in 81. But Z₁Z₂Z₃Z₄ never appears among the nine rows, so the fixed design cannot estimate it at all, while the random shadow can. That is the trade the derandomized protocol of Huang, Kueng and Preskill (2021) makes systematically: for a given list it fixes each basis label greedily to minimise a confidence bound, with a guarantee that the result is at least as good as random sampling for that list, and it gives up the ability to answer unanticipated questions.",
      ],
    },
    {
      heading: "A nonlinear target: the purity of qubits 1 and 2 from pairs of snapshots",
      body: [
        "Purities and second Rényi entropies are quadratic in ρ, so a single snapshot cannot estimate them without bias: E[ρ̂ ⊗ ρ̂] for the same snapshot is not ρ ⊗ ρ. Two different snapshots are independent, so tr(ρ̂_i,A ρ̂_j,A) with i ≠ j is unbiased for tr(ρ_A²), and the estimator averages it over all N(N − 1) ordered pairs. For Pauli shadows the trace factorises over qubits, and each qubit contributes one of three numbers, computed here: 5 if the two snapshots used the same basis and saw the same bit, −4 for the same basis and different bits, and 0.5 for different bases.",
        "For qubits 1 and 2 of the test state the reduced state is diagonal with entries 0.9cos²(π/8) + 0.025 = 0.7932, 0.025, 0.025 and 0.9sin²(π/8) + 0.025 = 0.1568, so tr(ρ₁₂²) = 0.655 and the second Rényi entropy is −log₂ 0.655 = 0.610 bits.",
      ],
      table: {
        caption: "Pairwise purity estimator for tr(ρ₁₂²) = 0.655, 3,000 repetitions at N = 100 and 100 repetitions for the other rows. Run on 27 December 2026 with Python 3.13, NumPy 2.5.3.",
        headers: ["Snapshots N", "Ordered pairs used", "RMS error", "Mean error (bias check)"],
        rows: [
          ["100", "9,900", "0.202", "+0.002"],
          ["300", "89,700", "0.086", "−0.001"],
          ["1,000", "999,000", "0.050", "+0.000"],
          ["3,000", "8,997,000", "0.033", "−0.003"],
        ],
      },
      after: [
        "The mean errors are within about one standard error of zero, as unbiasedness requires; a first run of 100 repetitions at N = 100 gave +0.055, and 3,000 repetitions brought it to +0.002 ± 0.004. The RMS error falls faster than 1/√N at first, because the estimator’s variance has a term in 1/N² that dominates for small N, and then settles towards 1/√N. The 2020 paper notes that the number of measurements for such purities grows exponentially with the subsystem size but not with the total number of qubits; the paper’s own test on a 10-site disordered Heisenberg chain with 2,500 measurements reported a largest entropy error of 0.052, against 0.24 for an earlier randomized-measurement protocol.",
        "Seif and coauthors use the same pairwise idea for error mitigation: tr(Oρ²)/tr(ρ²) suppresses the incoherent part of the noise, and shadow distillation estimates numerator and denominator from single-copy shadows instead of a coherent two-copy circuit.",
      ],
    },
    {
      heading: "Fidelity with an n-qubit GHZ state: Pauli shadows grow, Clifford shadows do not",
      body: [
        "Fidelity with a pure state is a global observable O = |ψ⟩⟨ψ| with tr(O²) = 1, so Clifford shadows have a variance bound of 3 independent of n. For Pauli shadows the variance depends on the target. This page computed it exactly for the ideal GHZ state (|0…0⟩ + |1…1⟩)/√2 by enumerating every one of the 3ⁿ settings and their outcomes, for n = 1 to 7. For Clifford shadows of a pure target this page derived the closed form (2d − 2)/(d + 2) with d = 2ⁿ and checked it with random Cliffords drawn by Qiskit 2.6.3: simulated 1.009, 1.436 and 1.644 for n = 2, 3 and 4, against 1.000, 1.400 and 1.667.",
      ],
      table: {
        caption: "Exact single-snapshot variance of the fidelity estimator for the pure GHZ state. Computed with NumPy on 27 December 2026.",
        headers: ["Qubits n", "Pauli shadows", "Clifford shadows, exact", "Clifford bound 3 tr(O²)", "Snapshots for RMS 0.05, Pauli / Clifford"],
        rows: [
          ["1", "0.500", "0.500", "3", "200 / 200"],
          ["2", "1.125", "1.000", "3", "450 / 400"],
          ["3", "1.625", "1.400", "3", "650 / 560"],
          ["4", "2.906", "1.667", "3", "1,163 / 667"],
          ["5", "4.719", "1.824", "3", "1,888 / 729"],
          ["6", "7.570", "1.909", "3", "3,028 / 764"],
          ["7", "11.820", "1.954", "3", "4,728 / 782"],
        ],
      },
      after: [
        "For one qubit the two ensembles coincide, which the table reproduces. From four qubits on the Pauli variance grows by a factor of about 1.6 per added qubit (1.62, 1.60, 1.56 for the last three steps), while the Clifford value approaches 2 from below. At seven qubits, reaching an RMS error of 0.05 takes about 4,700 Pauli snapshots against about 780 Clifford snapshots; the gap keeps widening exponentially.",
        "The catch is hardware. A random n-qubit Clifford circuit is far deeper than one layer of single-qubit rotations, and on a noisy device its errors bias the estimate. Hu and coauthors’ shallow shadows sit in between: a few layers of random two-qubit gates. They report a theoretical bound of about 2.28ᵏ for the Pauli-string variance under their shallow circuits, against 3ᵏ for single-qubit bases, which at k = 8 is 730 against 6,561, and on hardware a reduction in sample complexity of up to five times for fidelity and non-local Pauli strings.",
      ],
    },
    {
      heading: "Sizing an experiment: the theorem’s budget, a Gaussian estimate and what the simulation needed",
      body: [
        "Theorem 1 is a guarantee, not a forecast, and its constants are loose. For the 66 one- and two-body strings with ε = 0.1 and δ = 0.05 it asks for K = ⌈2 ln(2 × 66/0.05)⌉ = 16 batches of 34 × 9/0.01 = 30,600 snapshots, a total of 489,600. A sharper planning estimate treats each average as Gaussian with variance at most 3ᵏ/N and splits the failure probability evenly over the M observables: N ≈ 3ᵏ z²/ε² with z = 3.37, the two-sided normal quantile for δ/M = 0.00076. For k = 2 that gives about 10,200 snapshots, and the simulation’s 95th-percentile worst error at N = 10,000 was 0.097, just inside ε = 0.1.",
      ],
      table: {
        caption: "Snapshots to estimate 66 Pauli strings of weight k to ε = 0.1 with 95% confidence. Computed with Python 3.13 on 27 December 2026; the lower bound and 4ᵏ factor are from the 2020 paper.",
        headers: ["Weight k", "3ᵏ (Pauli-string variance)", "4ᵏ (general k-local bound)", "Gaussian estimate 3ᵏz²/ε²", "Theorem 1 budget 16 × 34 × 3ᵏ/ε²"],
        rows: [
          ["1", "3", "4", "3,403", "163,200"],
          ["2", "9", "16", "10,208", "489,600"],
          ["3", "27", "64", "30,624", "1,468,800"],
          ["4", "81", "256", "91,873", "4,406,400"],
          ["5", "243", "1,024", "275,620", "13,219,200"],
          ["6", "729", "4,096", "826,861", "39,657,600"],
        ],
      },
      after: [
        "Both columns grow by a factor of 3 per unit of weight, and neither depends on the number of qubits n. The ratio between them, about 48, is the price of the theorem’s worst-case constants. The theorem’s value is that the scaling is proven and, by the lower bounds, cannot be beaten by any single-copy strategy.",
      ],
    },
    {
      heading: "Variants and hardware runs: what has been measured and what it showed",
      body: [
        "Derandomized shadows (Physical Review Letters 2021) fix the Pauli bases for a known list; their authors report a measurement budget at least an order of magnitude below random measurements in tests on molecular Hamiltonians from H₂ (8 qubits) to NH₃ (16 qubits). Robust shadow estimation (Chen, Yu, Zeng and Flammia, PRX Quantum 2021) adds a calibration stage that keeps estimates unbiased under noise; the 2023 review describes twirling the noise into a Pauli channel and characterizing it on |0…0⟩. Shallow shadows (Hu and coauthors, 2025) use a few layers of random gates and learn the noise by Bayesian inference.",
      ],
      table: {
        caption: "Selected experiments that used classical-shadow estimators, as reported by their authors.",
        headers: ["Authors and year", "Platform and size", "What was estimated", "Reported result"],
        rows: [
          ["Struchalin and coauthors, PRX Quantum 2021", "Photonic spatial modes, dimension 2 to 32 (one to five qubits)", "Expectation values of 5,000 random projectors and preparation fidelity", "Average fidelity 0.981 at dimension 2 and 0.807 at dimension 32; unbiased where maximum-likelihood estimates were biased for small numbers of measured projectors"],
          ["Zhang and coauthors, arXiv 2021", "Photonic, 4 qubits in polarization and path of two photon pairs", "50 random one- and two-body Paulis, energies, subsystem purities, partial-transpose moments of a GHZ state", "Tomography fidelity of the prepared GHZ state 0.9546; worst observable error about 0.1 at 2,000 samples for every method except l1 sampling; purities certified genuine multipartite entanglement"],
          ["Seif and coauthors, PRX Quantum 2023", "Reanalysis of trapped-ion data: 5-qubit GHZ state in a chain of nine ¹⁷¹Yb⁺ ions", "Stabilizer expectation values with shadow distillation", "Largest improvement for the product of X on all qubits; static coherent errors not corrected"],
          ["Hu and coauthors, Nature Communications 2025", "IBM ibm_kyiv, 18 of 127 superconducting qubits", "Fidelities, Pauli strings and purities of product, cluster and AKLT-type states", "AKLT purity mean relative error 6.4% without and 3.2% with noise correction; up to five times fewer samples than single-qubit bases for fidelity and non-local Paulis"],
        ],
      },
      after: [
        "None of these runs shows or claims a computational advantage; they show that the estimator works on real data and that noise must be modelled. The 2023 review by Elben and coauthors lists further randomized-measurement experiments, among them a 31-qubit superconducting study of topological entanglement entropy in a toric-code state.",
      ],
    },
    {
      heading: "Open questions and how to read a classical-shadows claim",
      body: [
        "Several questions remain open. For general k-local observables under Pauli shadows the upper bound 4ᵏ and the lower bound 3ᵏ do not meet. The best trade between circuit depth and noise for shallow shadows depends on the device, and Hu and coauthors analyse how the optimal depth shifts with noise strength. The 2020 paper derived no lower bound for nonlinear properties. The review by Elben and coauthors notes that randomized measurements are not expected to help for states without a compact few-parameter description, such as the output of random circuits, and that fermionic and bosonic systems generally need random unitaries that respect conservation laws.",
      ],
      bullets: [
        "Ask which ensemble was used. Pauli shadows make local properties cheap and global ones expensive; Clifford or shallow-circuit shadows reverse part of that at the cost of deeper circuits.",
        "Ask for the weight of the observables. A claim of “log M scaling” says nothing about the 3ᵏ prefactor, which dominates for strings on many qubits.",
        "Check whether the comparison is with full tomography or with grouped dedicated measurement. Beating tomography is expected; beating a good grouping or a derandomized design for a fixed list is the harder test.",
        "Look for noise treatment. On hardware, uncorrected readout and gate errors bias shadow estimates; corrections such as calibration or learned noise models raise the variance.",
        "Separate sample savings from computational claims. Shadows save measurements; the state still has to be prepared on quantum hardware and the post-processing is classical.",
      ],
    },
  ],
  refs: [
    { title: "Predicting many properties of a quantum system from very few measurements (H.-Y. Huang, R. Kueng, J. Preskill)", url: "https://arxiv.org/pdf/2002.08953", publisher: "arXiv:2002.08953 (Nature Physics 16, 1050–1057, 2020)", note: "Opened 27 December 2026. Full text: checked the inverse channels for random Pauli (⊗ 3U†|b⟩⟨b|U − I) and random Clifford ((2ⁿ + 1)U†|b⟩⟨b|U − I) measurements, the shadow-norm bounds 3 tr(O²) and 4ᵏ‖O‖²_∞ with the remark that tensor products give 3ᵏ, Theorem 1 with K = 2 log(2M/δ) batches and the constant 34, the lower bounds Ω(log M · 3ᵏ/ε²) and Ω(log M · tr(O²)/ε²), the pairwise estimator for quadratic functions, numerical tests up to 160 qubits, and the 10-site Heisenberg entropy test (2,500 measurements, largest error 0.052 against 0.24)." },
    { title: "Predicting many properties of a quantum system from very few measurements: publication record", url: "https://authors.library.caltech.edu/records/wn33r-r8106", publisher: "CaltechAUTHORS", note: "Opened 27 December 2026. Checked the journal record: Nature Physics volume 16, issue 10, pages 1050–1057, publication date 22 June 2020, DOI 10.1038/s41567-020-0932-7, authors Huang, Kueng and Preskill." },
    { title: "Efficient estimation of Pauli observables by derandomization (H.-Y. Huang, R. Kueng, J. Preskill)", url: "https://arxiv.org/pdf/2103.07510", publisher: "arXiv:2103.07510 (Physical Review Letters 127, 030503, 2021)", note: "Opened 27 December 2026. Full text: checked the randomized scaling log(L) · 3^w/ε², the confidence bound summed over observables, the greedy fixing of one basis label at a time with the guarantee of doing no worse than random, the claim of at least an order of magnitude reduction in measurement budget, and the molecular tests from H₂ (8 qubits) to NH₃ (16 qubits) at a budget of 1,000 measurements against random shadows, locally biased shadows and LDF grouping." },
    { title: "Shadow tomography of quantum states (S. Aaronson)", url: "https://export.arxiv.org/abs/1711.01053?context=cs", publisher: "arXiv:1711.01053", note: "Opened 27 December 2026. Abstract page: checked the problem statement (M known two-outcome measurements on an unknown D-dimensional state), the copy count Õ(ε⁻⁴ log⁴M log D), and the submission date of 3 November 2017." },
    { title: "The randomized measurement toolbox (A. Elben, S. T. Flammia, H.-Y. Huang, R. Kueng, J. Preskill, B. Vermersch, P. Zoller)", url: "https://arxiv.org/pdf/2203.11374", publisher: "arXiv:2203.11374 (Nature Reviews Physics 5, 9–24, 2023)", note: "Opened 27 December 2026. Full text: checked the 10-ion purity experiment with 500 settings of 150 shots, the 31-qubit superconducting toric-code entanglement study, the statement that purity estimation scales exponentially with subsystem size but with a reduced exponent, the noise-robustness discussion (twirling into a Pauli channel, calibration on |0…0⟩), and the stated limits for random-circuit states and for fermionic and bosonic systems. The journal details were checked on the CaltechAUTHORS record of the review." },
    { title: "Experimental estimation of quantum state properties from classical shadows (G. I. Struchalin, Ya. A. Zagorovskii, E. V. Kovlakov, S. S. Straupe, S. P. Kulik)", url: "https://arxiv.org/pdf/2008.05234", publisher: "arXiv:2008.05234 (PRX Quantum 2, 010307, 2021)", note: "Opened 27 December 2026. Full text: checked the photonic spatial-mode platform with dimensions 2 to 32, the 5,000 random projectors, the comparison with maximum-likelihood estimation, and the table of average fidelities (0.981 at dimension 2 to 0.807 at dimension 32). The journal reference was checked on the Moscow State University group’s publication page." },
    { title: "Experimental quantum state measurement with classical shadows (T. Zhang, J. Sun, X.-X. Fang, X.-M. Zhang, X. Yuan, H. Lu)", url: "https://arxiv.org/pdf/2106.10190", publisher: "arXiv:2106.10190", note: "Opened 27 December 2026. Full text: checked the four-qubit photonic GHZ state with tomography fidelity 0.9546, the 50 random one- and two-body Pauli observables, the comparison of uniform, locally biased and derandomized shadows with l1 sampling and LDF grouping, the worst error of about 0.1 at 2,000 samples, and the purity and partial-transpose entanglement tests." },
    { title: "Robust shadow estimation (S. Chen, W. Yu, P. Zeng, S. T. Flammia)", url: "https://arxiv.org/abs/2011.09636", publisher: "arXiv:2011.09636 (PRX Quantum 2, 030348, 2021)", note: "Opened 27 December 2026. Abstract page: checked that the method adds a calibration stage to the Huang–Kueng–Preskill protocol to keep estimates unbiased under noise, claims rigorous sample-complexity bounds, is demonstrated numerically, and lists DOI 10.1103/PRXQuantum.2.030348." },
    { title: "Shadow distillation: quantum error mitigation with classical shadows for near-term quantum processors (A. Seif, Z.-P. Cian, S. Zhou, S. Chen, L. Jiang)", url: "https://arxiv.org/pdf/2203.07309", publisher: "arXiv:2203.07309 (PRX Quantum 4, 010303, 2023)", note: "Opened 27 December 2026. Full text: checked the estimator for tr(Oρ²)/tr(ρ²) from random single-qubit Pauli measurements, the reanalysis of trapped-ion data for a 5-qubit GHZ state in a chain of nine ¹⁷¹Yb⁺ ions, the largest gain for the all-X stabilizer, and the statement that static coherent errors are not corrected. The journal details were checked on the DOAJ record." },
    { title: "Demonstration of robust and efficient quantum property learning with shallow shadows (H.-Y. Hu, A. Gu, S. Majumder, H. Ren, Y. Zhang, D. S. Wang, Y.-Z. You, Z. Minev, S. F. Yelin, A. Seif)", url: "https://arxiv.org/pdf/2402.17911", publisher: "arXiv:2402.17911 (Nature Communications 16, 2943, 2025)", note: "Opened 27 December 2026. Full text and abstract page: checked the device ibm_kyiv (127 qubits) with 18 qubits used, depths 0, 2 and 4 of twirled CNOT layers, 10,000 random unitaries with 100 shots each, Bayesian noise learning, the 2.28ᵏ bound against 3ᵏ, up to five times lower sample complexity, AKLT purity errors of 6.4% and 3.2%, and the journal reference." },
  ],
};
