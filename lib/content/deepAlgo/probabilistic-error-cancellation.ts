import type { DeepProfile } from "../deepTypes";

export const probabilisticErrorCancellation: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The quasi-probability statement and the sample bound of 2016",
      body: [
        "Temme, Bravyi and Gambetta (arXiv 1612.02058, full text opened for this entry) phrase the method as a statement about a noisy basis Ω of operations O_α that the device can actually perform. The basis simulates an ideal circuit β if the ideal operation can be written as U_β = γ_β Σ_α P_β(α) σ_β(α) O_α, where P_β is an ordinary probability distribution over noisy circuits and σ_β(α) is a sign, +1 or −1. For each gate the coefficients come from a linear program that minimises the one-norm Σ|η_α| subject to U = Σ η_α O_α; then γ = Σ|η_α|, the sampling probability of O_α is |η_α|/γ and its sign is sgn(η_α). The paper notes that γ ≥ 1 because every operation involved is trace-preserving, and that for a product of gates the one-norms multiply.",
        "The estimator is Ê = γ_β × (1/M) Σ σ_β(αᵃ) × (measured value in run a), with the observable bounded by 1. Each term has mean equal to the noiseless value and lies between −γ_β and +γ_β. The paper takes M = (γ_β/δ)² runs and invokes Hoeffding’s inequality for an error of order δ with high probability; noiseless sampling would need about δ⁻², so γ² is the price.",
        "The two common ways of turning this into a shot count differ by an order of magnitude, which is worth knowing when reading cost claims. A Hoeffding bound for a mean of M terms in [−γ, γ] gives a failure probability of at most 2 exp(−Mδ²/(2γ²)), so 95% confidence of an error below δ needs M = 2γ² ln(40)/δ². In practice people quote the standard error √((γ² − E²)/M), which uses the real variance. For this page’s example (γ = 1.271249, E = −0.692963, δ = 0.01) the Hoeffding count is 119,230, the paper’s (γ/δ)² is 16,161 and the variance-based count for a standard error of 0.01 is 11,359 (QuantumAtlas calculation).",
      ],
      bullets: [
        "Assumption 1, known noise: the paper requires that the map of every noisy operation be known, and says that characterising it to about 10⁻³ by gate tomography is challenging in practice, suggesting Pauli or Clifford twirling as a simpler route.",
        "Assumption 2, Markovian and local noise: each O_α acts on at most two qubits and does not depend on what ran before.",
        "Assumption 3, an efficient sampler and a computable γ: both hold for products of per-gate decompositions.",
        "Preparation and measurement errors are either ignored or absorbed into extra operations.",
      ],
      after: [
        "The paper’s own numerical test used 500 random Clifford+T circuits on 6 qubits at depth 20 with depolarising noise ε = 0.01. It reports γ ≈ 4.3 and 4,000 runs, a predicted precision γ/√M ≈ 0.07 and a median observed error of about 0.05, against about 0.15 without mitigation.",
      ],
    },
    {
      heading: "General noise: the Endo–Benjamin–Li basis and gate set tomography",
      body: [
        "A Pauli inverse cannot undo every kind of noise. Amplitude damping, for example, pushes the state toward |0⟩, and undoing that needs operations that are not unitary. Endo, Benjamin and Li (arXiv 1712.09271, Physical Review X 8, 031027, 2018; full text opened) therefore built a basis of sixteen linearly independent single-qubit operations generated from the measurement-and-reset operation [π] together with H and S: identities, Paulis, rotations and projections, where a projection is realised as a destructive measurement followed by re-initialising the qubit. Any single-qubit operation, written as a 4 × 4 real matrix, is a linear combination of the sixteen, and tensor products cover more qubits.",
        "They learn the noisy versions of these operations with gate set tomography, which estimates states, measurements and gates together. Gate set tomography cannot fix the physical error model uniquely, because of preparation and measurement noise: its estimates agree with the truth only up to a similarity transformation T. The authors show that T does not change predicted expectation values, but that it does change the cost, and propose a choice of T suited to low-error state preparation.",
        "Their cost C plays the role of γ and is again a product over operations. For depolarising noise on a two-qubit gate they find C − 1 ≈ aε with a between 2 and 3, close to 2 when other errors are negligible or T is optimised; their rule of thumb is that Nε = 2 errors in a circuit raises the number of repetitions about 3,000 times. That is e⁸ = 2,981, the same value as the e^(4λ) rule at a fault rate λ = 2 (QuantumAtlas check).",
      ],
      bullets: [
        "Exact decompositions of perfect gates are expensive: the paper gives C = 9 for building a CNOT from the basis and C = √2 for a T gate, too costly for routine use.",
        "In their simulated 51-qubit SWAP test with 0.1% two-qubit and 0.01% single-qubit error, the cost was C = 2.956 (C² ≈ 8.74) for inhomogeneous Pauli error and C = 4.338 (C² ≈ 18.8) for leakage error.",
        "In a 19-qubit version of the SWAP test with inhomogeneous Pauli error, the reported means were 0.1961 unmitigated, 0.3415 with linear extrapolation and 0.5011 with quasi-probability cancellation, against an ideal 0.5.",
      ],
    },
    {
      heading: "Sparse Pauli–Lindblad models: the inverse as independent signed insertions",
      body: [
        "Van den Berg, Minev, Kandala and Temme (arXiv 2201.09866, Nature Physics 19, 1116–1121, 2023; full text opened) model the twirled noise of a layer as Λ = exp(L), with generator L(ρ) = Σ_k λ_k (P_k ρ P_k − ρ), rates λ_k ≥ 0 and Paulis P_k restricted to weight one and two on connected qubits. The terms commute, so Λ factorises into one small channel per generator: with probability w_k = (1 + e^(−2λ_k))/2 nothing happens and otherwise P_k is applied.",
        "Inverting is now just negating the rates. The factor with rate −λ_k has weights (1 + e^(2λ_k))/2 on the identity and (1 − e^(2λ_k))/2 on P_k; the second is negative, and the one-norm of the factor is e^(2λ_k). Pulling out the product of one-norms gives Λ⁻¹ = γ Π_k (w_k·id − (1 − w_k)·P_k), with γ = exp(2Σλ_k). Read as a sampler, this says: insert P_k with probability 1 − w_k, the same probability with which the noise itself applies it, and flip the sign once per insertion. A useful identity follows: the average sign is Π_k (1 − 2(1 − w_k)) = Π_k e^(−2λ_k) = 1/γ, so the sign alone shows how much information the cancellation throws away.",
        "The table applies this to the page’s two-qubit CX layer. The rates are illustrative, chosen to be uneven (Z errors four times as likely as X or Y, a strong Z₀Z₁ correlation) so that the example is not depolarising noise in disguise.",
      ],
      table: {
        caption: "Per-generator quantities for the illustrative CX-layer model (Σλ = 0.024). Insertion probability (1 − e^(−2λ))/2; inverse weights (1 ± e^(2λ))/2; γ_k = e^(2λ). QuantumAtlas calculation in NumPy, 29 December 2026.",
        headers: ["Generator", "How many", "Rate λ", "Insertion probability", "Inverse weight on identity", "Inverse weight on P", "γ_k"],
        rows: [
          ["X or Y on one qubit", "4", "0.001", "0.0009990", "1.0010010", "−0.0010010", "1.0020020"],
          ["Z on one qubit", "2", "0.004", "0.0039840", "1.0040160", "−0.0040160", "1.0080321"],
          ["Z₀Z₁", "1", "0.005", "0.0049751", "1.0050251", "−0.0050251", "1.0100502"],
          ["X₀X₁ or Y₀Y₁", "2", "0.002", "0.0019960", "1.0020040", "−0.0020040", "1.0040080"],
          ["Other two-qubit Paulis", "6", "0.0005", "0.0004998", "1.0005003", "−0.0005003", "1.0010005"],
          ["Whole layer", "15", "Σλ = 0.024", "P(no insertion) = 0.97632", "", "", "γ = e^0.048 = 1.049171"],
        ],
      },
      after: [
        "The same layer could be inverted in one step instead of fifteen. Multiplying the factors out and collecting equal Paulis gives a single quasi-probability over the 16 two-qubit Paulis: weight 1.024326 on the identity and negative weights on all 15 others, from −0.000491 to −0.005099. Because Paulis are linearly independent, this is the only decomposition that uses Pauli insertions alone, and its one-norm is 1.048653, slightly below the product form’s 1.049171. Over five layers that saves 0.5% of the samples (γ² of 1.60811 against 1.61607). The product form is used anyway: it needs one random draw per generator, while the collapsed form needs a table with 4ⁿ entries, impossible beyond a handful of qubits.",
      ],
    },
    {
      heading: "Worked example: five noisy CX layers on two qubits, sampled in Qiskit Aer",
      body: [
        "The circuit starts in |00⟩ and repeats five times: RY(0.9) on qubit 0, RY(0.5) on qubit 1, CX from qubit 0 to qubit 1, then the noise channel of the previous section. The observable is ⟨X₀X₁⟩, measured by a Hadamard on each qubit before readout. Single-qubit gates, inserted Paulis and readout are noiseless in this illustration, so all the bias comes from the CX layers. The exact values below come from 4 × 4 density matrices in NumPy; the Pauli fidelities f_b = exp(−2Σ_k M_bk λ_k) computed from the rates agree with those computed directly from the channel’s Pauli probabilities, lowest, 0.970446, for Paulis such as X₀Z₁ and highest, 0.988072, for Z₀Z₁.",
      ],
      table: {
        caption: "Layer-by-layer trace of ⟨X₀X₁⟩ and of the cancellation overhead. Exact density-matrix values; QuantumAtlas simulation, 29 December 2026.",
        headers: ["Layers", "Ideal ⟨X₀X₁⟩", "Noisy ⟨X₀X₁⟩", "Bias", "γ so far", "γ² so far"],
        rows: [
          ["1", "0.783327", "0.764751", "−0.018576", "1.049171", "1.100759"],
          ["2", "0.720368", "0.689446", "−0.030922", "1.100759", "1.211671"],
          ["3", "0.670077", "0.626576", "−0.043501", "1.154884", "1.333757"],
          ["4", "−0.164383", "−0.148844", "+0.015539", "1.211671", "1.468145"],
          ["5", "−0.692963", "−0.613956", "+0.079007", "1.271249", "1.616074"],
        ],
      },
      after: [
        "The bias grows layer by layer while the γ column grows by the same factor 1.049171 each time, regardless of the state. Applying the exact quasi-probability inverse after each of the five noisy layers returns −0.6929628, equal to the ideal value to the seventh decimal, which checks the algebra before any sampling.",
        "For the Monte Carlo run, each sampled circuit draws all 75 generator slots (15 per layer, 5 layers) independently, multiplies the inserted Paulis into one Pauli per layer, and records the parity of the number of insertions. In theory 88.708% of sampled circuits have no insertion, 10.669% carry a minus sign, and the mean sign is 1/γ = 0.786628. Identical sampled circuits with the same sign are grouped and run together in Qiskit Aer, whose noise model applies the layer’s Pauli channel after every CX; each sample contributes one shot, multiplied by its sign and by γ = 1.271249.",
      ],
      code: {
        caption: "The sampler’s statistics checked in NumPy (no circuits). Run on 29 December 2026 with Python 3.13, NumPy 2.5.3. Output: gamma per layer 1.049171 total 1.271249 / share of circuits with no insertion 0.8868 theory 0.8871 / mean sign 0.7861 theory 1/gamma 0.7866.",
        lines: [
          "import numpy as np",
          "rates = {\"X0\": .001, \"Y0\": .001, \"Z0\": .004, \"X1\": .001, \"Y1\": .001, \"Z1\": .004,",
          "         \"Z0Z1\": .005, \"X0X1\": .002, \"Y0Y1\": .002, \"X0Z1\": .0005, \"Z0X1\": .0005,",
          "         \"X0Y1\": .0005, \"Y0X1\": .0005, \"Y0Z1\": .0005, \"Z0Y1\": .0005}",
          "lam = np.array(list(rates.values()))",
          "q = (1 - np.exp(-2 * lam)) / 2          # chance of inserting each generator",
          "gamma_layer = np.exp(2 * lam.sum())      # one-norm of the inverse layer",
          "layers, n = 5, 1_000_000",
          "rng = np.random.default_rng(29122026)",
          "fires = rng.random((n, layers, lam.size)) < q   # which generators fire",
          "m = fires.sum(axis=(1, 2))                       # insertions per sampled circuit",
          "sign = np.where(m % 2, -1, 1)",
          "print(\"gamma per layer\", round(gamma_layer, 6), \"total\", round(gamma_layer**layers, 6))",
          "print(\"share of circuits with no insertion\", round(np.mean(m == 0), 4),",
          "      \"theory\", round(np.prod(1 - q) ** layers, 4))",
          "print(\"mean sign\", round(sign.mean(), 4), \"theory 1/gamma\", round(gamma_layer**-layers, 4))",
        ],
      },
    },
    {
      heading: "Monte Carlo results against shot count",
      body: [
        "The table lists one PEC run and one unmitigated run at each budget, with different random seeds. The predicted standard errors use the single-sample variances γ² − E² = 1.13588 for PEC and 1 − E_noisy² = 0.62306 for the raw estimate. The distinct-circuit column counts the different sampled circuits, sign included, that actually had to be run.",
      ],
      table: {
        caption: "PEC and raw estimates of ⟨X₀X₁⟩ (ideal −0.692963, exact noisy −0.613956). One shot per sampled circuit, Qiskit Aer noise model. Run on 29 December 2026 with Python 3.13, NumPy 2.5.3, Qiskit 2.6.3 and Qiskit Aer 0.18.4; QuantumAtlas simulation.",
        headers: ["Samples", "PEC estimate", "Predicted PEC standard error", "PEC error", "Distinct circuits run", "Raw estimate", "Raw standard error"],
        rows: [
          ["1,000", "−0.6712", "0.0337", "+0.0217", "55", "−0.5520", "0.0250"],
          ["10,000", "−0.6913", "0.0107", "+0.0017", "143", "−0.6104", "0.0079"],
          ["100,000", "−0.6976", "0.0034", "−0.0047", "516", "−0.6158", "0.0025"],
          ["1,000,000", "−0.6929", "0.0011", "+0.0000", "1,781", "−0.6152", "0.0008"],
        ],
      },
      after: [
        "Every PEC error stays within 1.4 predicted standard errors, and the share of sampled circuits with at least one insertion was 0.1129 in the million-sample run, matching the theoretical 0.1129. The raw estimate converges just as fast, but to the wrong value: at a million shots it sits about 98 of its own standard errors away from the ideal. As a further check, 40 independent PEC runs of 10,000 samples each gave a mean of −0.6925 and a spread of 0.0102 between runs, against a predicted 0.0107, with 37 of the 40 within two predicted standard errors of the ideal.",
        "The grouping trick matters on hardware as well as in simulation. A million samples needed only 1,781 distinct circuits because most samples have no insertion; van den Berg and colleagues likewise ran a limited number of random instances, at most 200 per Trotter step, each with 1,024 shots.",
      ],
    },
    {
      heading: "Learning the rates, and the bias a wrong model leaves",
      body: [
        "In the hardware recipe the rates are not known; they are fitted. Van den Berg and colleagues measure Pauli fidelities f_b by repeating the twirled layer to several depths, fit the decays, and solve log f = −2Mλ for nonnegative λ by nonnegative least squares, where M_bk is 1 when P_b and P_k anticommute. For a chain of n qubits their model has 3n + 9(n − 1) rates instead of 4ⁿ − 1. On two qubits the sparse model is complete, 15 rates for 15 fidelities, and the 15 × 15 matrix M has full rank, so exact fidelities return the exact rates, as the check script confirms.",
        "Real fidelity estimates are noisy and, as that paper explains, preparation and measurement errors make some fidelities measurable only as products of pairs, which needs extra assumptions to split. To see what estimation noise alone does here, each of the 15 fidelities was perturbed by a random relative error with standard deviation 0.2%, refitted by nonnegative least squares and used for PEC. Over 500 trials the mitigated value scattered with a standard deviation of 0.0033 around a mean bias of −0.0002: small learning errors add a random bias of a few thousandths, comparable to the statistical error of a 100,000-sample run. The table shows larger, systematic mistakes, each evaluated exactly with the true noise unchanged unless stated.",
      ],
      table: {
        caption: "Bias of PEC on the example when the inverted model is wrong (ideal −0.692963; unmitigated bias +0.079007). Exact density-matrix values; QuantumAtlas simulation, 29 December 2026.",
        headers: ["Model used for the inverse", "PEC value", "Remaining bias", "Share of raw bias left", "γ for 5 layers"],
        rows: [
          ["Exact rates", "−0.692963", "0.000000", "0%", "1.27125"],
          ["All rates 20% too low", "−0.676383", "+0.016579", "21%", "1.21167"],
          ["All rates 20% too high", "−0.709951", "−0.016988", "21.5% (overshoot)", "1.33376"],
          ["Z₀Z₁ rate left out", "−0.677934", "+0.015028", "19%", "1.20925"],
          ["Only single-qubit rates kept", "−0.652028", "+0.040935", "52%", "1.12750"],
          ["Exact model, but device drifts to 1.3 × the rates (raw value −0.592068)", "−0.668244", "+0.024719", "24.5% of the drifted raw bias 0.100895", "1.27125"],
        ],
      },
      after: [
        "Two lessons follow. First, PEC is not more forgiving than the model: an error of 20% in every rate leaves about a fifth of the bias, and leaving out correlated two-qubit terms leaves about half. Second, the missing terms are exactly the ones a cheaper, uncorrelated model would drop, which is why the sparse model keeps all nine two-qubit Paulis on each connected pair. Underestimating the noise also flatters the cost: the too-low model reports γ = 1.21 for a job that really needs 1.27.",
      ],
    },
    {
      heading: "Cancelling part of the noise: the gain knob shared with amplification",
      body: [
        "Nothing forces the inverse to remove all the noise. Inverting rates (1 − G)λ_k instead of λ_k leaves the circuit at a noise gain G between 0 and 1, with γ_layer = exp(2(1 − G)Σλ_k). Cai and colleagues’ review (arXiv 2210.00921, full text opened) writes the cost of such partial cancellation as e^(4(λ − λ_em)), with λ_em the fault rate left behind. Qiskit Runtime’s PEC option noise_gain is this G: 0 removes all learned noise, 1 removes none, values above 1 amplify it, and the default “auto” chooses a value in [0, 1]. With positive rates the same sampler becomes probabilistic error amplification: Kim and colleagues insert each learned Pauli with probability (1 − e^(−2(G − 1)λ))/2 to reach gains such as 1.2 and 1.6, with no signs and so no γ penalty.",
      ],
      table: {
        caption: "Partial cancellation on the example. Bias from exact density matrices; root-mean-square error √(bias² + variance/N) for a budget of N samples, using the single-sample variance γ² − E². QuantumAtlas calculation, 29 December 2026.",
        headers: ["Gain G", "Value", "Bias", "γ²", "Samples for standard error 0.01", "RMS error, N = 1,000", "RMS error, N = 10,000", "RMS error, N = 100,000"],
        rows: [
          ["0 (full PEC)", "−0.692963", "0.000000", "1.616074", "11,359", "0.0337", "0.0107", "0.0034"],
          ["0.25", "−0.672301", "+0.020662", "1.433329", "9,814", "0.0375", "0.0229", "0.0209"],
          ["0.5", "−0.652259", "+0.040704", "1.271249", "8,459", "0.0500", "0.0417", "0.0408"],
          ["0.75", "−0.632816", "+0.060147", "1.127497", "7,271", "0.0659", "0.0607", "0.0602"],
          ["1 (no mitigation)", "−0.613956", "+0.079007", "1", "6,231", "0.0829", "0.0794", "0.0790"],
        ],
      },
      after: [
        "On this shallow circuit full cancellation wins at every budget, because γ² is only 1.6. Partial cancellation pays off only when γ² for full cancellation is so large that the statistical error dominates; then a gain G > 0 trades a known, modest bias for a large saving, which is the regime the Qiskit “auto” setting is designed for. The bias is close to linear in G here (0.0207, 0.0407, 0.0601 and 0.0790 at G = 0.25, 0.5, 0.75 and 1), which suggests the next step taken by Mari, Shammah and Zeng (arXiv 2108.02237): run at reduced gains and extrapolate. A line through G = 0.5 and G = 1 gives −0.690561, and an exponential fit through the same two points gives −0.692951. Extrapolation itself is the subject of the Zero-Noise Extrapolation entry.",
      ],
    },
    {
      heading: "How deep PEC can go: overhead against layer noise, depth and noise shape",
      body: [
        "Because γ² = exp(4Σλ × L) for L identical layers, the whole cost is set by one number per layer, the rate sum Σλ, which for small errors is close to the layer’s total Pauli error probability (0.024 against 0.02368 in the example). The table gives the shot multiplier for four rate sums and the depth at which it reaches 100 or 10,000. The default cap in Qiskit Runtime is a maximum sampling overhead of 100; the documentation opened for this entry does not say whether that number is γ or γ², so both columns are shown.",
      ],
      table: {
        caption: "PEC shot multiplier γ² = exp(4LΣλ) for L layers with rate sum Σλ per layer, and the depth where it reaches 100 or 10⁴. Illustrative rate sums; QuantumAtlas calculation, 29 December 2026.",
        headers: ["Σλ per layer", "γ per layer", "L = 5", "L = 20", "L = 50", "L = 100", "L = 200", "L at γ² = 100", "L at γ² = 10⁴"],
        rows: [
          ["0.005", "1.01005", "1.105", "1.492", "2.718", "7.389", "54.6", "230", "461"],
          ["0.01", "1.02020", "1.221", "2.226", "7.389", "54.6", "2,981", "115", "230"],
          ["0.024 (example)", "1.04917", "1.616", "6.821", "121.5", "1.48 × 10⁴", "2.18 × 10⁸", "48", "96"],
          ["0.05", "1.10517", "2.718", "54.6", "2.20 × 10⁴", "4.85 × 10⁸", "2.35 × 10¹⁷", "23", "46"],
        ],
      },
      after: [
        "Does the shape of the noise matter, or only its size? For two-qubit Pauli channels with the same total error probability p, the Pauli-only inverse costs almost the same: at p = 0.01, γ is 1.020216 for uniform depolarising noise, 1.020227 for this page’s sparse model, 1.020356 for independent Z dephasing on both qubits and 1.020408 for a single Z₀Z₁ error, all within about 0.02% of Cai and colleagues’ per-gate formula (1 + p)/(1 − p) = 1.020202. At p = 0.05 the spread grows to between 1.1056 and 1.1111, and the product-form sampler for the sparse model costs 1.1084 against 1.1059 for its collapsed form (QuantumAtlas calculation). To first order, ln γ ≈ 2p whatever the shape, so the error probability per layer is what to reduce.",
        "The exponential is not an artefact of this particular method. Takagi, Endo, Minagawa and Gu (arXiv 2109.04457, abstract opened) bound how far any protocol in a broad class can reduce error for a given sampling overhead; their abstract states that under local depolarising noise in layered circuits the required overhead grows exponentially with depth for general protocols, and that PEC is optimal among a wide class of strategies for local dephasing noise on any number of qubits. For local dephasing noise, then, no strategy in that class beats PEC’s cost.",
      ],
    },
    {
      heading: "PEC on hardware, 2019 to 2023",
      body: [
        "Four experiments trace PEC from single gates to ten-qubit circuits and show where it stopped. All values are the authors’ reported figures from the papers opened for this entry.",
      ],
      table: {
        caption: "Probabilistic error cancellation in published experiments, and the 2023 experiment that chose not to use it. Authors’ reported values.",
        headers: ["Paper", "Device", "Noise model", "What was mitigated", "Reported result"],
        rows: [
          ["Song and colleagues, Science Advances 5, eaaw5686 (2019)", "Superconducting chip of 10 transmons; 2 information qubits and 2 ancillas for reset", "Gate set tomography plus quasi-probability decomposition (257 operations for the two-qubit case)", "One-qubit Xπ/2 test; two-qubit deterministic quantum computation with pure states, built around a controlled-phase gate", "One qubit: ⟨Z⟩ from 0.027 ± 0.016 to 0.003 ± 0.022 (ideal 0); two qubits at ϕ = π/2: error from 0.1690 to 0.0102"],
          ["Zhang and colleagues, Nature Communications 11, 587 (2020)", "¹⁷¹Yb⁺ trapped ions, one and two ions", "Gate set tomography under a Pauli-error assumption; 10,000 repetitions per setting", "Single-qubit gates in randomised benchmarking; Mølmer–Sørensen gates in random circuits", "Effective error per gate from (1.10 ± 0.12) × 10⁻³ to (1.44 ± 5.28) × 10⁻⁵ (one qubit) and from (0.99 ± 0.06) × 10⁻² to (0.96 ± 0.10) × 10⁻³ (two qubits); the authors stress these are not physical fidelities"],
          ["Van den Berg and colleagues, Nature Physics 19, 1116 (2023; preprint January 2022)", "IBM 27-qubit Falcon ibm_hanoi, average CX error 0.98%", "Sparse Pauli–Lindblad, learned with 100 instances × 256 shots per point, relearned every few hours", "Trotterised Ising chains: 4 qubits up to 15 steps, 10 qubits up to 7 steps", "γ = 1.03 for the first four-qubit layer; up to min(200, 40(γ₁γ₂)^(2s)) instances per step at 1,024 shots; mitigated observables reported as tracking the ideal curves"],
          ["Kim and colleagues, Nature 618, 500 (2023)", "IBM 127-qubit Eagle ibm_kyiv", "Sparse Pauli–Lindblad per CNOT layer", "Trotterised transverse-field Ising dynamics up to 60 CNOT layers and 2,880 CNOTs", "PEC not used: its overhead was judged restrictive; the model drove noise amplification at gains 1, 1.2, 1.6 (and 1, 1.3, 1.6) for extrapolation"],
        ],
      },
      after: [
        "The early experiments fixed one or two gates and measured how close mitigation brought them to ideal; their footnotes already carried the warning. Song and colleagues note that the variance grows roughly as e^(4Nε), about 3,000 for 200 gates at 1% error (e⁸ = 2,981). The IBM experiments moved the characterisation from full tomography to a model that scales, which is what made ten-qubit chains possible, and then stopped at the wall the exponential sets: Kim and colleagues wrote that the samples they used were far fewer than an estimate of what naive PEC would need, and that light-cone tracing or better error rates might narrow that gap.",
      ],
    },
    {
      heading: "Reading a claim that rests on PEC",
      body: [
        "A PEC result is an unbiased estimate under a model, with a variance the authors had to pay for. These checks separate a careful claim from a loose one.",
      ],
      bullets: [
        "What is γ for the whole circuit, and how many samples were taken? If γ²/N is not small compared with the quoted error bar squared, the error bar is wrong.",
        "How was the noise model learned, how sparse was it, and how often was it relearned? Leaving out correlated terms or using a stale model leaves a bias, as the mismatch table on this page shows.",
        "How were the fidelity pairs that preparation and measurement errors hide separated? An assumption is needed; it should be stated.",
        "Was full cancellation used, or a noise gain between 0 and 1? Partial cancellation is legitimate but is no longer unbiased.",
        "Were readout errors handled separately? PEC as described here treats gate layers; readout needs its own mitigation.",
        "Was the method checked on circuits with known answers, such as Clifford versions of the same circuit, before being trusted on the target?",
      ],
    },
  ],
  refs: [
    { title: "Error mitigation for short-depth quantum circuits", url: "https://arxiv.org/pdf/1612.02058", publisher: "arXiv (Kristan Temme, Sergey Bravyi, Jay M. Gambetta; IBM); Physical Review Letters, DOI 10.1103/PhysRevLett.119.180509", note: "Opened 29 December 2026. Full text (v3): the quasi-probability representation U = γ Σ P(α)σ(α)O_α with coefficients from a linear program; γ ≥ 1 and multiplicative; the estimator with sign σ; M = (γ/δ)² with Hoeffding’s inequality; assumptions of known Markovian noise from tomography and the remark that twirling is simpler; the 6-qubit, depth-20, ε = 0.01 test with γ ≈ 4.3, 4,000 runs, precision about 0.05 against 0.15. Submission date 6 December 2016 and DOI read on the v1 abstract page." },
    { title: "Practical Quantum Error Mitigation for Near-Future Applications", url: "https://arxiv.org/pdf/1712.09271", publisher: "arXiv (Suguru Endo, Simon C. Benjamin, Ying Li); Physical Review X 8, 031027 (2018)", note: "Opened 29 December 2026. Full text: sixteen single-qubit basis operations from measurement-and-reset, H and S; gate set tomography and the similarity transformation that leaves expectation values unchanged but changes the cost; C − 1 ≈ aε with a between 2 and 3; Nε = 2 giving about 3,000 times more repetitions; C = 9 for CNOT and √2 for T; SWAP-test costs 2.956 and 4.338 and means 0.1961, 0.3415, 0.5011. Journal, volume and date read on its DOAJ record." },
    { title: "Probabilistic error cancellation with sparse Pauli-Lindblad models on noisy quantum processors", url: "https://arxiv.org/pdf/2201.09866", publisher: "arXiv (Ewout van den Berg, Zlatko K. Minev, Abhinav Kandala, Kristan Temme; IBM Quantum); Nature Physics 19, 1116–1121 (2023)", note: "Opened 29 December 2026. Full text: generator Σλ_k(P_kρP_k − ρ), factor weights w_k = (1 + e^(−2λ_k))/2, inverse with γ = exp(2Σλ_k) and per-insertion signs; log f = −2Mλ fitted by nonnegative least squares; fidelity pairs identifiable only as products; 3n + 9(n − 1) rates for a chain; 100 instances × 256 shots for learning; ibm_hanoi, average CX error 0.98%; γ = 1.03; min(200, 40(γ₁γ₂)^(2s)) instances at 1,024 shots; relearning every few hours. Journal volume and pages read on the nature.com article page." },
    { title: "Quantum computation with universal error mitigation on a superconducting quantum processor", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6731091", publisher: "Science Advances 5, eaaw5686 (2019), Chao Song and colleagues (last author Ying Li); open-access copy on PubMed Central", note: "Opened 29 December 2026. Full article: 10-transmon device with two information qubits and two reset ancillas; gate set tomography with quasi-probability decomposition, 257 operations in the two-qubit case; one-qubit ⟨Z⟩ 0.027 ± 0.016 to 0.003 ± 0.022; two-qubit error 0.1690 to 0.0102 at ϕ = π/2; footnote on variance growing as e^(4Nε), about 3,000 for 200 gates at 1%." },
    { title: "Error-mitigated quantum gates exceeding physical fidelities in a trapped-ion system", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6992797", publisher: "Nature Communications 11, 587 (2020), Shuaining Zhang and colleagues (last author Kihwan Kim); open-access copy on PubMed Central", note: "Opened 29 December 2026. Full article: ¹⁷¹Yb⁺ clock-state qubits; gate set tomography under a Pauli-error assumption with 10,000 repetitions per setting; single-qubit error (1.10 ± 0.12) × 10⁻³ to an effective (1.44 ± 5.28) × 10⁻⁵ and two-qubit (0.99 ± 0.06) × 10⁻² to (0.96 ± 0.10) × 10⁻³; the authors’ note that effective values are not physical fidelities; no numerical cost C reported." },
    { title: "Evidence for the utility of quantum computing before fault tolerance", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10266970", publisher: "Nature 618, 500–505 (2023), Youngseok Kim and colleagues (IBM Quantum and collaborators); open-access copy on PubMed Central", note: "Opened 29 December 2026. Full article: PEC described as giving unbiased estimates but with sampling overhead restrictive for the circuit volumes studied; γ = exp(Σ2λᵢ) and overhead γ² for PEC; insertion probability (1 − e^(−2(G−1)λ))/2 for amplification; gains 1, 1.2, 1.6 and 1, 1.3, 1.6; ibm_kyiv with 127 qubits, up to 60 CNOT layers and 2,880 CNOTs; samples far fewer than naive PEC would need." },
    { title: "Quantum error mitigation (review)", url: "https://arxiv.org/pdf/2210.00921", publisher: "arXiv (Zhenyu Cai, Ryan Babbush, Simon C. Benjamin, Suguru Endo, William J. Huggins, Ying Li, Jarrod R. McClean, Thomas E. O’Brien), submitted to Reviews of Modern Physics", note: "Opened 29 December 2026. Full text, section III.B: decomposition over noisy basis operations with one-norm Q and overhead Q²; per-gate cost ((1 + p)/(1 − p))² for Pauli noise and e^(4λ) for a circuit; partial cancellation e^(4(λ − λ_em)); noise learning by gate set tomography and sparse Pauli–Lindblad models; the hardware demonstrations by Song and colleagues and by Zhang and colleagues." },
    { title: "Fundamental limits of quantum error mitigation", url: "https://arxiv.org/abs/2109.04457v5", publisher: "arXiv (Ryuji Takagi, Suguru Endo, Shintaro Minagawa, Mile Gu); DOI 10.1038/s41534-022-00618-z", note: "Opened 29 December 2026. Abstract page: submitted 9 September 2021, version 5 dated 22 September 2022; bounds on error reduction against sampling overhead for a general class of protocols; overhead exponential in depth under local depolarising noise in layered circuits; PEC optimal among a wide class of strategies for local dephasing noise." },
    { title: "Extending quantum probabilistic error cancellation by noise scaling", url: "https://arxiv.org/pdf/2108.02237", publisher: "arXiv (Andrea Mari, Nathan Shammah, William J. Zeng; Unitary Fund)", note: "Opened 29 December 2026. Full text (v2, November 2021): a framework mixing noisy gates at several noise scale factors with PEC and extrapolation as special cases; probabilistic error reduction to a virtual noise level between 0 and 1 and extrapolation from those levels; statement that partial cancellation lowers variance at the cost of bias; single-qubit randomised-benchmarking simulations with depolarising noise." },
    { title: "PecOptions (qiskit-ibm-runtime API reference)", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit-ibm-runtime/options-pec-options.md", publisher: "IBM Quantum documentation", note: "Opened 29 December 2026. Two fields: max_overhead, the maximum circuit sampling overhead allowed or None for no maximum, default 100; noise_gain, where 0 removes all learned noise, 1 none, values between remove part and values above 1 amplify, default “auto”, which picks a value in [0, 1] per input from the learned noise strength, max_overhead and depth. The page does not say whether the overhead counts γ or γ²." },
  ],
};
