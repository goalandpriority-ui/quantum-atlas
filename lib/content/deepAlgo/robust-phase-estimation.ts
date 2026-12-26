import type { DeepProfile } from "../deepTypes";

export const robustPhaseEstimation: DeepProfile = {
  checkedOn: "December 26, 2026",
  sections: [
    {
      heading: "Kimmel, Low and Yoder’s two-experiment model and the 12.4π guarantee",
      body: [
        "The 2015 paper does not start from a unitary and its eigenvector. It starts from two families of experiments indexed by a repetition count k, each taking time proportional to k. Writing the unknown angle as θ (the paper calls it A), the |0⟩-type experiment returns 0 with probability p₀(θ, k) = ½(1 + cos kθ) + δ₀(k) and the |+⟩-type experiment with probability p₊(θ, k) = ½(1 + sin kθ) + δ₊(k). The δ’s are whatever the real device adds: imperfect preparation, imperfect readout, small gate errors that do not scale with k. Nothing is assumed about them except a bound on their size.",
        "The schedule uses k_j = 2^(j−1) for generations j = 1 to K, with M_j = α(K − j) + β repetitions of each experiment. The paper shows α > 2 is required for Heisenberg scaling. The estimator is kθ̂ = atan2(n₊ − M/2, n₀ − M/2), with ties broken at random, and each new estimate is restricted to the window (θ̂_j − π/2^j, θ̂_j + π/2^j]. The main theorem bounds the standard deviation σ of the final estimate by σT ≤ 2π(α + β)√(1 + p_max(β)(3 + 16/(2^α − 4))), where p_max(β) = 1/(√(2πβ)·2^β) and T is the total time.",
        "Evaluating this expression at α = 3, β = 1 gives 12.38π, which matches the 12.4π stated in the paper. The paper also quotes 10.7π at α = 5/2, β = ½; the closed form above gives 14.76π at those values, so the smaller figure rests on a sharper step in the paper that this page did not re-derive, and 12.4π is the number used below. Appendix B gives a Cramér–Rao-type lower bound of 2.0π for this measurement setting, so the guarantee is within a factor of about 6.2 of what any estimator could do with these experiments.",
      ],
      table: {
        caption: "Constants in published Heisenberg-scaling guarantees for RPE-type schedules, and this page’s simulation (authors’ values unless marked; simulation run on 26 December 2026 with NumPy 2.5.3)",
        headers: ["Source", "Setting", "Constant", "Kind of statement"],
        rows: [
          ["Kimmel, Low, Yoder 2015", "α = 3, β = 1, single qubit, sequential", "σ·T ≤ 12.4π ≈ 38.9 (recomputed: 12.38π)", "Proven upper bound"],
          ["Kimmel, Low, Yoder 2015", "α = 5/2, β = ½", "σ·T < 10.7π", "Authors’ refined figure"],
          ["Kimmel, Low, Yoder 2015, Appendix B", "Same experiments, any estimator", "2.0π", "Lower bound"],
          ["Belliardo, Giovannetti 2020", "GHZ probes of doubling size, N probes in total", "RMSE·N ≤ 24.26π", "Proven upper bound"],
          ["Belliardo, Giovannetti 2020", "Quantum Fisher information of the same states", "3.17π", "Lower bound (ratio 7.65)"],
          ["This page, simulation", "θ = 1.234 rad, α = 3, β = 1, K = 6 to 12, 4,000 runs each", "RMSE·T between 14.0 and 18.4 (4.5π to 5.8π)", "Monte Carlo, illustrative"],
        ],
      },
      after: [
        "Kimmel’s bound is on the standard deviation, while the simulation reports root-mean-square error, which includes bias; Belliardo and Giovannetti count entangled probes, not sequential applications, so only the scaling is directly comparable.",
      ],
    },
    {
      heading: "Where 1/√8 and √(3/32) come from: angle error versus probability error",
      body: [
        "The threshold has a short geometric reading, which this page checked numerically. Subtract ½ from each ideal probability and double it, and the cosine and sine experiments give the point (cos kθ, sin kθ) on the unit circle. Additive errors δ₀ and δ₊ move that point by the vector (2δ₀, 2δ₊), whose length is at most 2√2·δ when both are bounded by δ. A displacement of length r < 1 can rotate a unit vector by at most arcsin(r). So the worst-case angle error is arcsin(2√2·δ).",
        "At δ = 1/√8 ≈ 0.354 the displacement reaches length 1 and the worst-case angle error reaches π/2: the measured point can sit at right angles to the truth but never on the opposite side. That is the boundary in Kimmel, Low and Yoder’s statistical argument. At δ = √(3/32) ≈ 0.306 the worst-case angle error is exactly π/3. Russo and co-authors note the discrepancy between the two numbers and adopt the stricter one, and Rudinger and co-authors’ 2025 entangling-gate study uses √(3/32) for its consistency checks. Belliardo and Giovannetti’s analytic constants use ε = √6/8, which is the same number.",
        "Why π/3? Suppose the estimate after generation j − 1 is within π/(3k′) of θ, with k′ the previous depth, and the new raw angle is within π/3 of kθ with k = 2k′. The correct candidate is then within π/(3k) of θ and therefore within π/(3k) + 2π/(3k) = π/k of the previous estimate, while every wrong candidate is at least π/k away. The window picks the right one, and the new error is below π/(3k). By induction the final error is below π/(3·2^(K−1)) if every generation stays within π/3. A NumPy check with K = 12 and 20,000 runs of uniformly random per-stage errors confirmed this: with errors just under π/3 the worst final error was 5.108 × 10⁻⁴ rad against the bound 5.113 × 10⁻⁴; with errors up to 0.4π, 7,795 runs (39%) ended outside it.",
      ],
      table: {
        caption: "Additive probability error δ (the same on both experiments) against the worst angle error it can cause, and the effect on RPE with shot noise: θ = 1.234 rad, K = 10, α = 3, β = 1, 4,000 simulated runs per row (computed on 26 December 2026)",
        headers: ["δ", "2√2·δ", "Worst angle error per generation", "RMSE after K = 10", "Runs more than 0.1 rad off"],
        rows: [
          ["0", "0", "0", "1.90 × 10⁻³ rad", "0%"],
          ["0.1", "0.283", "0.287 rad (16.4°)", "4.45 × 10⁻³ rad", "0%"],
          ["0.2", "0.566", "0.601 rad (34.4°)", "7.59 × 10⁻² rad", "1.7%"],
          ["0.3", "0.849", "1.013 rad (58.1°)", "0.439 rad", "37%"],
          ["0.4", "1.131", "Unbounded (up to 180°)", "0.780 rad", "93%"],
        ],
      },
      after: [
        "The δ = 0.3 row is the practical lesson. On its own, a bias of 0.3 never rotates the point by more than 58.1°, inside the π/3 margin. But each generation also has shot noise, and with as few as one to ten shots per experiment in the later generations, the combined error crosses π/3 often. The threshold is a bound on everything the experiment gets wrong, not on the systematic part alone.",
      ],
    },
    {
      heading: "θ = 1.234 rad through eight generations, shot by shot",
      body: [
        "This trace is one seeded NumPy simulation (generator seed 2026) of the schedule α = 3, β = 1, K = 8, with exact binomial shot noise and no other error. Unlike the site’s other phase-estimation examples (2/7 and 0.59 of a turn), θ here is a plain angle in radians with no short binary expansion, as a calibration error would be. The total cost is T = 2 × (1·22 + 2·19 + 4·16 + 8·13 + 16·10 + 32·7 + 64·4 + 128·1) = 1,992 applications.",
      ],
      table: {
        caption: "Robust phase estimation of θ = 1.234 rad, one simulated run (NumPy 2.5.3, 26 December 2026). Angles in radians; the window is the allowed range for the new estimate of θ.",
        headers: ["j", "k", "M_j", "n₀", "n₊", "True kθ mod 2π", "Raw atan2 angle", "Window", "Estimate θ̂_j", "Error"],
        rows: [
          ["1", "1", "22", "17", "21", "+1.2340", "+1.0304", "(−π, π]", "1.03038", "2.0 × 10⁻¹"],
          ["2", "2", "19", "2", "16", "+2.4680", "+2.4275", "(−0.5404, 2.6012]", "1.21375", "2.0 × 10⁻²"],
          ["3", "4", "16", "11", "0", "−1.3472", "−1.2120", "(0.4284, 1.9991]", "1.26779", "3.4 × 10⁻²"],
          ["4", "8", "13", "2", "2", "−2.6944", "−2.3562", "(0.8751, 1.6605]", "1.27627", "4.2 × 10⁻²"],
          ["5", "16", "10", "8", "10", "+0.8944", "+1.0304", "(1.0799, 1.4726]", "1.24250", "8.5 × 10⁻³"],
          ["6", "32", "7", "5", "7", "+1.7889", "+1.1659", "(1.1443, 1.3407]", "1.21453", "2.0 × 10⁻²"],
          ["7", "64", "4", "0", "2", "−2.7054", "+3.1416", "(1.1654, 1.2636]", "1.22718", "6.8 × 10⁻³"],
          ["8", "128", "1", "1", "1", "+0.8724", "+0.7854", "(1.2026, 1.2517]", "1.23332", "6.8 × 10⁻⁴"],
        ],
      },
      after: [
        "Read the raw-angle column against the true column. The per-generation angle errors are 0.20, 0.04, 0.14, 0.34, 0.14, 0.62, 0.44 and 0.09 rad. The largest, 0.62 rad at k = 32 from only seven shots, is still below π/3 ≈ 1.05, so every branch choice was right even though the estimate wandered upwards between k = 4 and k = 8 and back down at k = 32. Generation 7 shows the wrap-around: kθ is −2.7054, the counts gave exactly π, and the two differ by 0.44 rad across the ±π seam, which atan2 and the window handle without any special case.",
        "The last generation used one shot of each experiment, so its raw angle could only be ±π/4 or ±3π/4. That is enough, because the window at k = 128 is only 2π/128 ≈ 0.049 rad wide, and dividing the leftover angle error of 0.087 rad by 128 gives the final error of 6.8 × 10⁻⁴ rad. Across 4,000 runs of this schedule the root-mean-square error was 8.99 × 10⁻³ rad (median 6.8 × 10⁻⁴). The listing below is the whole estimator, applied to the counts in the table.",
      ],
      code: {
        caption: "The RPE estimator applied to the counts above. Run on 26 December 2026 with Python 3.13, NumPy 2.5.3; its printed output is reproduced after the listing.",
        lines: [
          "import numpy as np",
          "",
          "def rpe_estimate(counts):",
          "    # counts: list of (k, M, n0, n_plus) in order k = 1, 2, 4, ...",
          "    est = None",
          "    for k, M, n0, npl in counts:",
          "        raw = np.arctan2(npl - M / 2, n0 - M / 2)    # estimate of k*theta mod 2*pi",
          "        if est is None:",
          "            est = raw                                 # k = 1: take it as is",
          "            continue",
          "        lo = est - np.pi / k                          # keep the branch in (lo, lo + 2*pi/k]",
          "        m = np.ceil((lo * k - raw) / (2 * np.pi))",
          "        new = (raw + 2 * np.pi * m) / k",
          "        est = new + 2 * np.pi / k if new <= lo else new",
          "        print(f'k={k:4d}  raw={raw:+.4f}  estimate={est:.5f}')",
          "    return est",
          "",
          "data = [(1, 22, 17, 21), (2, 19, 2, 16), (4, 16, 11, 0), (8, 13, 2, 2),",
          "        (16, 10, 8, 10), (32, 7, 5, 7), (64, 4, 0, 2), (128, 1, 1, 1)]",
          "theta_hat = rpe_estimate(data)",
          "print(f'final {theta_hat:.5f}, error {abs(theta_hat - 1.234):.1e} rad')",
        ],
      },
    },
    {
      heading: "Error against total applications: doubling depths versus repeating depth 1",
      body: [
        "The point of the doubling schedule is the slope. The table compares RPE with the obvious alternative at the same budget: run only the k = 1 cosine and sine experiments, T/2 times each, and take one arctangent. That alternative has error close to √(2(sin⁴θ + cos⁴θ)/T), which for θ = 1.234 is 1.269/√T; it is the standard quantum limit for this experiment. Each row is 4,000 simulated runs with exact binomial shot noise and no other error.",
      ],
      table: {
        caption: "Root-mean-square error for θ = 1.234 rad: RPE with α = 3, β = 1 against depth-1 sampling with the same total number of applications T (NumPy 2.5.3, 26 December 2026; illustrative)",
        headers: ["K", "T", "RPE RMSE (rad)", "RPE RMSE × T", "RPE runs > 0.1 rad off", "Depth-1 RMSE (rad)", "Depth-1 RMSE × √T", "Depth-1 ÷ RPE"],
        rows: [
          ["2", "12", "0.506", "6.07", "27.3%", "0.360", "1.25", "0.71"],
          ["4", "96", "0.131", "12.6", "31.1%", "0.130", "1.28", "0.99"],
          ["6", "468", "3.26 × 10⁻²", "15.3", "1.5%", "5.97 × 10⁻²", "1.29", "1.8"],
          ["8", "1,992", "8.99 × 10⁻³", "17.9", "0%", "2.89 × 10⁻²", "1.29", "3.2"],
          ["10", "8,124", "1.82 × 10⁻³", "14.7", "0%", "1.43 × 10⁻²", "1.29", "7.9"],
          ["12", "32,688", "4.95 × 10⁻⁴", "16.2", "0%", "7.19 × 10⁻³", "1.30", "14.5"],
        ],
      },
      after: [
        "RPE’s error times T stays roughly flat while depth-1 error times √T stays flat: one falls as 1/T, the other as 1/√T, and the ratio between them grows by about a factor of two for every factor of four in budget. Below K = 6 RPE is no better, because M_j = 3(K − j) + 1 gives too few shots on the first generations and about 30% of runs pick a wrong branch early.",
        "Using the average RMSE × T of 16.4 from separate runs at K = 6, 8, 10 and 12 as an illustrative constant, the budgets for a target error ε compare as follows.",
      ],
    },
    {
      heading: "Budgets for a target error, and depolarizing loss per application",
      body: [
        "The bullets use the noiseless constant above and Kimmel, Low and Yoder’s σT ≤ 12.4π as the guarantee. The table adds an illustrative loss model in which every application of the operation multiplies the remaining coherence by (1 − p). Under this model both experiment probabilities become ½(1 + (1 − p)^k cos kθ) and ½(1 + (1 − p)^k sin kθ). The common factor cancels in atan2, so the estimator stays unbiased; the cost is that at large k the counts are almost pure shot noise.",
      ],
      bullets: [
        "ε = 10⁻²: RPE about 1,640 applications (guaranteed at most 3,890); depth-1 sampling about 16,100. Ratio about 10.",
        "ε = 10⁻³: RPE about 16,400 (guarantee 38,900); depth-1 about 1.61 million. Ratio about 98.",
        "ε = 10⁻⁴: RPE about 164,000 (guarantee 389,000); depth-1 about 161 million. Ratio about 985.",
      ],
      table: {
        caption: "RPE root-mean-square error for θ = 1.234 rad under an illustrative loss of contrast (1 − p)^k, α = 3, β = 1, 4,000 runs per cell (NumPy 2.5.3, 26 December 2026)",
        headers: ["Loss per application p", "K = 6 (T = 468)", "K = 8 (T = 1,992)", "K = 10 (T = 8,124)", "K = 12 (T = 32,688)"],
        rows: [
          ["0", "3.20 × 10⁻²", "9.72 × 10⁻³", "2.02 × 10⁻³", "4.92 × 10⁻⁴"],
          ["10⁻³", "3.47 × 10⁻²", "1.17 × 10⁻²", "4.42 × 10⁻³", "2.12 × 10⁻³"],
          ["10⁻²", "5.25 × 10⁻²", "2.76 × 10⁻²", "1.81 × 10⁻²", "1.46 × 10⁻²"],
        ],
      },
      after: [
        "At p = 10⁻³ the contrast is still 0.77 at k = 256 but only 0.36 at k = 1,024 and 0.13 at k = 2,048, and the error stops falling as 1/T after K ≈ 10. At p = 10⁻² the contrast is 0.53 at k = 64, 0.28 at k = 128 and 0.076 at k = 256, and by K = 12 RPE’s error of 1.46 × 10⁻² rad is twice the 7.19 × 10⁻³ rad that depth-1 sampling achieves with the same 32,688 applications. The estimate does not run away, because each useless generation can move it by at most π/k, but most of the budget is spent on circuits that return noise.",
      ],
    },
    {
      heading: "Capping the depth under 1% loss: same budget, about eight times smaller error",
      body: [
        "The remedy is to stop doubling at a depth set by the noise and pool the remaining budget into the deepest useful generation. The table keeps T = 32,688 and p = 10⁻², uses the first K_c shot counts of the K = 12 schedule (34, 31, 28, …) for the early generations so that branch choices stay safe, and adds the leftover applications as extra shots at k_max = 2^(K_c − 1). This is an illustration chosen for this page, not a published schedule; Belliardo and Giovannetti find the analogous optimum for GHZ probes under loss, a probe size of −1/log η for transmission η.",
      ],
      table: {
        caption: "Depth cap under loss p = 10⁻², total budget T ≈ 32,688, θ = 1.234 rad, 4,000 runs per row (NumPy 2.5.3, 26 December 2026; illustrative)",
        headers: ["Schedule", "Deepest k", "Contrast (1 − p)^k at deepest k", "Extra shots at deepest k", "RMSE (rad)"],
        rows: [
          ["Depth-1 sampling only", "1", "0.99", "Not applicable", "7.19 × 10⁻³"],
          ["Plain RPE, K = 12", "2,048", "1.2 × 10⁻⁹", "0", "1.46 × 10⁻²"],
          ["Capped, K_c = 6", "32", "0.725", "468", "1.89 × 10⁻³"],
          ["Capped, K_c = 7", "64", "0.526", "218", "1.89 × 10⁻³"],
          ["Capped, K_c = 8", "128", "0.276", "96", "6.87 × 10⁻³"],
          ["Capped, K_c = 9", "256", "0.076", "38", "1.28 × 10⁻²"],
        ],
      },
      after: [
        "Stopping at k = 32 or 64, roughly 0.3/p to 0.6/p, gives 1.89 × 10⁻³ rad: about 7.7 times better than plain RPE with the same budget and 3.8 times better than depth-1 sampling. Beyond that depth the extra generations cost more than they return. Real devices rarely have one known p, so a practical signal to stop is the error no longer halving per generation.",
      ],
    },
    {
      heading: "From one ion to a CZ gate: what has been run, 2017 to 2025",
      body: [
        "Every number in the table is the authors’ reported value from the paper named. The 2023 Rigetti row is not RPE but a related statistical phase estimation method, included because it is the closest hardware comparison for the energy-estimation use of RPE; the 2024 Google row reports RPE as the baseline that a newer method beat.",
      ],
      table: {
        caption: "Hardware runs of robust phase estimation and the closest related estimators (authors’ reported values; papers opened 26 December 2026)",
        headers: ["Year", "Group and device", "What was estimated", "Depths and shots", "Reported result"],
        rows: [
          ["2017", "Rudinger, Kimmel, Lobser, Maunz; one ¹⁷¹Yb⁺ ion in a Sandia surface trap", "Rotation-angle errors of X_(π/2) and Y_(π/2)", "L = 1 to 1,024; 44 sequences × 370 samples = 16,280", "X angle error 1.0 × 10⁻⁴ rad (GST: (6.4 ± 4.9) × 10⁻⁵); uncertainty below 4 × 10⁻⁴ rad from as few as 176 samples per angle"],
          ["2021", "Russo, Rudinger, Morrison, Baczewski; IBM Vigo, two qubits", "Energy differences of H₂ (STO-6G, Bravyi–Kitaev), no ancilla", "k = 2^g; 1,024 shots per circuit; 2 or 3 CNOTs per circuit", "Mean error falls as 1/2^g; observed errors almost ten times the noise-model prediction"],
          ["2023", "Blunt, Caune, Izsák, Campbell, Holzmann; Rigetti Aspen-11, M-2, M-3", "Ground-state energies by statistical phase estimation (Lin–Tong CDF method)", "Up to 27 CZ per circuit; 57,600 circuits × 50 shots for the largest case", "Errors below 0.1 mHa for H₃⁻ and a 4-electron transition-state model"],
          ["2024", "Dong, Gross, Niu; Google Quantum AI, 17 CZ qubit pairs", "Swap angle by QSPE, with RPE-based periodic calibration as baseline", "QSPE depth below 10", "QSPE standard deviation about 10⁻⁴ rad; RPE-based calibration varied run to run from 10⁻⁴ to 10⁻¹ rad (median about 4 × 10⁻³)"],
          ["2025", "Rudinger, Marceaux, Hashim, Santiago, Siddiqi, Young; 8-qubit transmon processor, Advanced Quantum Testbed", "ZZ, IZ and ZI angles of a CZ gate (three RPE experiments)", "Depth 2^k, about 4(2^k − 1) gates", "ZZ angle error reduced by a factor of over 1,000; GST diamond distance roughly halved; no significant change in infidelity"],
        ],
      },
      after: [
        "What these runs showed: on an ion qubit RPE gave accuracy similar to long-sequence gate set tomography with at least ten times fewer samples, by the authors’ account (the full RPE dataset took 10.8 minutes against 12.1 hours for GST); it works without an ancilla on cloud hardware; and it can steer a two-qubit calibration loop. What they did not show: any problem beyond exact classical solution, robustness to drift, or that fixing one coherent angle lowers infidelity, which the 2025 paper found it did not.",
      ],
    },
    {
      heading: "Variants: entangled probes, control-free energy gaps and imperfect eigenstates",
      body: [
        "Each adaptation changes what the two experiments are while keeping the doubling depths, the arctangent and the window.",
      ],
      bullets: [
        "Gate-set calibration (the original setting). Kimmel, Low and Yoder calibrate Z_(π/2) with angle error α and X_(π/4) with angle error ε and axis tilt θ in the XZ plane, designing sequences in which one parameter appears as the phase. They need a near-perfect Z_π for general X_φ and state conditions such as |θ| ≲ 36° and |ε| < 0.341.",
        "Entangled probes. Belliardo and Giovannetti replace k sequential applications with a GHZ state of k probes, Their bound is RMSE ≤ 24.26π/N; with entanglement limited to size 2^(K−1), the final step becomes shot-noise-like and the error approaches the standard quantum limit.",
        "Control-free energy differences. Russo and co-authors prepare an equal superposition of two eigenstates a and b, apply the evolution k times, undo the preparation with relative phase 0 or π/2, and read P_c = ½(1 + cos kθ_ab) and P_s = ½(1 + sin kθ_ab). No controlled evolution and no ancilla are needed. Their error model shows about 13% of probability can leak outside the two-state subspace, but only about 5% of coherent error inside it, before RPE fails.",
        "Imperfect eigenstates. Ni, Li and Ying apply RPE with a Hadamard test to an input with ground-state overlap p₀. If the weight on all other eigenstates is below 2√3 − 3 ≈ 0.464, so p₀ > 4 − 2√3 ≈ 0.536, the error per generation stays inside the π/3 margin and they prove maximal depth O(1/ε) and total cost O(ε⁻¹(log η⁻¹ + log log ε⁻¹)) for accuracy (π/3)ε with failure probability η.",
        "Multi-qubit gates. For a unitary of dimension d, Rudinger and co-authors use d − 1 RPE experiments, each reading one eigenphase difference, and invert them linearly; a CZ gate needs three.",
      ],
    },
    {
      heading: "RPE beside Lin–Tong, statistical, QCELS-type and Bayesian estimators",
      body: [
        "For energy estimation on early fault-tolerant machines, RPE competes with several single-ancilla methods that also aim at depth of order 1/ε. The table lists what each source states. Total and maximal evolution times are in units where the target precision is ε; η is a known lower bound on the overlap p₀.",
      ],
      table: {
        caption: "Low-depth phase and energy estimators (statements as reported in each source)",
        headers: ["Method", "Source", "Ancillas", "Maximal depth", "Total cost", "Requirement or tolerance"],
        rows: [
          ["Robust phase estimation", "Kimmel, Low, Yoder 2015; Ni, Li, Ying 2023", "0 for a rotation angle, 1 for an eigenphase", "O(1/ε)", "σT ≤ 12.4π; with overlap p₀ > 0.536, O(ε⁻¹ log terms)", "Additive error below 1/√8; overlap above 4 − 2√3"],
          ["Fourier-filter CDF estimation", "Lin, Tong 2022", "1", "Õ(ε⁻¹ polylog η⁻¹)", "Õ(ε⁻¹η⁻²)", "Any overlap above a known η; no spectral gap needed"],
          ["Semiclassical-Fourier QPE", "As compared in Lin, Tong 2022", "1", "Õ(ε⁻¹p₀⁻¹) to keep error controlled", "Õ(ε⁻¹p₀⁻²)", "Projects onto an eigenstate"],
          ["QCELS", "Ding, Lin 2023, as compared by Ni, Li, Ying", "1", "Shrinks as overlap grows", "Õ(1/ε)", "Proven overlap threshold 0.71, according to Ni, Li, Ying"],
          ["Statistical phase estimation", "Blunt et al. 2023 (Lin–Tong method)", "1", "Set by sampled times", "Not studied", "Run on Rigetti hardware with randomized compiling"],
          ["Rejection-filtering Bayesian PE", "Wiebe, Granade 2015", "1", "M = ⌈1.25/σ⌉, capped at T₂", "About 150 experiments for 32 bits (median, simulated)", "Stated robust to uncharacterised noise; needs online updates"],
        ],
      },
      after: [
        "Ni, Li and Ying report that in their transverse-field Ising simulations (8 sites, g = 4, p₀ of 0.6 and 0.8) both RPE and QCELS show error falling linearly in maximal depth with much smaller prefactors than textbook QPE, and that RPE had lower total cost and needs no optimisation step. Russo and co-authors expect ancilla-based methods to outperform RPE on fully fault-tolerant machines, and see RPE’s main value in the intermediate period, for example checking the energy gap during adiabatic state preparation. Lin and Tong’s method wins when the overlap is small, since RPE has no guarantee below p₀ ≈ 0.536.",
      ],
    },
    {
      heading: "Open questions and how to read an RPE result",
      body: [
        "Several things remain open in the sources opened for this page. The gap between the 12.4π guarantee, the 2.0π lower bound and the roughly 5π seen in simulation suggests better constants exist. Drift during a run, which the Google Quantum AI authors identify as RPE’s main failure on superconducting devices, has no general treatment. And for energies, RPE’s behaviour between the 0.536 overlap its proof needs and the small overlaps that filtering methods handle is not characterised.",
      ],
      bullets: [
        "Ask what the angle is. A gate rotation angle, an energy difference between two prepared states, and a ground-state energy from an approximate state are three different problems with different requirements.",
        "Ask for the error as a function of the longest depth. A genuine RPE result shows error halving per doubling until some depth; a flat curve means noise or drift has taken over.",
        "Check what the reported uncertainty is: an analytic bound such as π/(2L_max), an empirical RMSE over resampled data, or a confidence interval from a different method like GST. Rudinger et al. report all three and they differ by more than an order of magnitude.",
        "Treat a large improvement in one calibrated angle as a statement about that angle. Whether gate fidelity improved needs its own measurement, as the 2025 study shows.",
      ],
    },
  ],
  refs: [
    {
      title: "Robust Calibration of a Universal Single-Qubit Gate-Set via Robust Phase Estimation",
      url: "https://arxiv.org/pdf/1502.02677",
      publisher: "arXiv (Kimmel, Low, Yoder); Physical Review A 92, 062315 (2015)",
      note: "Opened 26 December 2026. Full text: the cosine and sine experiment model with additive errors δ₀(k), δ₊(k); the schedule k_j = 2^(j−1), M_j = α(K − j) + β with α > 2; the atan2 estimator and the ±π/2^j window (against Higgins et al.’s π/3^j); the condition sup |δ| < 1/√8; the bound σT ≤ 2π(α + β)√(1 + p_max(β)(3 + 16/(2^α − 4))), with 12.4π at α = 3, β = 1 and 10.7π at α = 5/2, β = ½; the 2.0π lower bound in Appendix B; the gate parameters and feasibility conditions. The arXiv abstract page, also opened, gives first submission 9 February 2015 and DOI 10.1103/PhysRevA.92.062315.",
    },
    {
      title: "Experimental demonstration of cheap and accurate phase estimation",
      url: "https://arxiv.org/pdf/1702.01763",
      publisher: "arXiv (Rudinger, Kimmel, Lobser, Maunz); Physical Review Letters 118, 190502 (2017)",
      note: "Opened 26 December 2026. Full text: single ¹⁷¹Yb⁺ ion at Sandia; X_(π/2) and Y_(π/2) angle errors; L = 1 to 1,024; 370 samples per sequence, 44 sequences, 16,280 samples; uncertainty below 4 × 10⁻⁴ rad with 176 samples per phase; RPE 1.0 × 10⁻⁴ against GST (6.4 ± 4.9) × 10⁻⁵; bound π/(2L_max); 10.8 minutes against 12.1 hours of data; 0.05 s against 20 s of analysis; RPE is biased. Journal details checked on the OSTI record (published 11 May 2017).",
    },
    {
      title: "Achieving Heisenberg scaling with maximally entangled states: an analytic upper bound for the attainable root mean square error",
      url: "https://arxiv.org/pdf/2007.02994",
      publisher: "arXiv (Belliardo, Giovannetti); Physical Review A 102, 042613 (2020)",
      note: "Opened 26 December 2026. Full text: non-adaptive GHZ version of the Higgins and Kimmel–Low–Yoder procedure; MSE bound Δ²θ·N² ≤ (24.26π)²; QFI bound (3.17π)², a ratio of 7.65; linear-ramp allocation with γ = 4.0835; Hoeffding constant with ε = √6/8; stated aim of cleaning up minor errors in earlier analyses; optimal GHZ size −1/log η under loss. The abstract page, also opened, gives 6 July 2020 and the PRA DOI.",
    },
    {
      title: "Evaluating energy differences on a quantum computer with robust phase estimation",
      url: "https://ar5iv.arxiv.org/html/2007.08697",
      publisher: "arXiv via ar5iv (Russo, Rudinger, Morrison, Baczewski); Physical Review Letters 126, 210501 (2021)",
      note: "Opened 26 December 2026. Full text in the ar5iv rendering: control-free, ancilla-free scheme on a superposition of two eigenstates; P_c and P_s formulas; IBM Vigo, two qubits; H₂ in STO-6G with Bravyi–Kitaev mapping; exact exponentials compiled to 2 or 3 CNOTs; 1,024 shots per circuit; error scaling as 1/2^g; noise model under-predicting errors by about ten times; leakage tolerance about 13% and in-subspace tolerance about 5%; the 1/√8 against √(3/32) remark. Journal reference and 17 July 2020 submission checked on the arXiv abstract page.",
    },
    {
      title: "On low-depth algorithms for quantum phase estimation",
      url: "https://arxiv.org/pdf/2302.02454",
      publisher: "arXiv (Ni, Li, Ying); Quantum (2023)",
      note: "Opened 26 December 2026. Full text: RPE adapted from Belliardo and Giovannetti; condition δ < 2√3 − 3 and p₀ > 4 − 2√3 ≈ 0.536; Theorem 2 with T_max = O(1/ε) and T_total = O(ε⁻¹(log η⁻¹ + log log ε⁻¹)); the large-overlap Algorithm 2; the statement that QCELS’s proven threshold was 0.71; Ising-model simulations with L = 8, g = 4, p₀ of 0.6 and 0.8. Header states acceptance in Quantum on 28 October 2023.",
    },
    {
      title: "Heisenberg-limited ground state energy estimation for early fault-tolerant quantum computers",
      url: "https://arxiv.org/pdf/2102.11340",
      publisher: "arXiv (Lin, Tong); PRX Quantum 3, 010318 (2022)",
      note: "Opened 26 December 2026. Full text: single-ancilla Hadamard tests at randomly sampled times; approximate CDF of the spectral measure; Corollary 3 with maximal evolution time Õ(ε⁻¹ polylog) and total Õ(ε⁻¹η⁻²); the comparison table giving Õ(ε⁻¹p₀⁻¹) maximal time for semiclassical QPE; no spectral gap assumed; control-free variant in Appendix E. The paper does not discuss RPE.",
    },
    {
      title: "Statistical phase estimation and error mitigation on a superconducting quantum processor",
      url: "https://arxiv.org/pdf/2304.05126",
      publisher: "arXiv (Blunt, Caune, Izsák, Campbell, Holzmann); PRX Quantum 4, 040341 (2023)",
      note: "Opened 26 December 2026. Full text: Rigetti Aspen-11, Aspen-M-2 and Aspen-M-3; Lin–Tong CDF method; variationally compiled controlled evolutions; Table I energy errors in mHa; 27 CZ gates per circuit and 57,600 circuits with 50 shots for the largest case; randomized compiling helped while zero-noise extrapolation gave no systematic gain; no scaling study. Journal details checked on the White Rose eprint record.",
    },
    {
      title: "Heisenberg-limited calibration of entangling gates with robust phase estimation",
      url: "https://arxiv.org/pdf/2502.06698",
      publisher: "arXiv (Rudinger, Marceaux, Hashim, Santiago, Siddiqi, Young), 2025",
      note: "Opened 26 December 2026. Full text: 8-qubit fixed-frequency transmon processor at the Advanced Quantum Testbed; CZ gate ZZ, IZ and ZI angles from three RPE experiments (d − 1 for dimension d); CMA-ES optimiser; √(3/32) threshold; ZZ error reduced by over 1,000 times; diamond distance roughly halved; no significant infidelity change; about 45 s per RPE run and 3.75 hours in total.",
    },
    {
      title: "Optimal Low-Depth Quantum Signal-Processing Phase Estimation",
      url: "https://arxiv.org/pdf/2407.01583",
      publisher: "arXiv (Dong, Gross, Niu; Google Quantum AI), 2024",
      note: "Opened 26 December 2026. Full text: RPE treated as the prior method; the authors’ statement that RPE precision falls to about 10⁻¹ to 10⁻² rad under time-dependent drift on superconducting qubits; QSPE with depth below 10 on 17 CZ pairs; swap-angle standard deviation about 10⁻⁴ rad; RPE-based periodic calibration varying from 10⁻⁴ to 10⁻¹ rad run to run with median about 4 × 10⁻³.",
    },
    {
      title: "Efficient Bayesian Phase Estimation",
      url: "https://arxiv.org/pdf/1508.00869",
      publisher: "arXiv (Wiebe, Granade), 2015",
      note: "Opened 26 December 2026. Full text: rejection-filtering phase estimation with a Gaussian posterior; experiment choice M = ⌈1.25/σ⌉ with θ from the prior and M capped at T₂ under decoherence; about 150 experiments for 32 bits in the median case; stated robustness to uncharacterised noise. The paper does not compare with RPE.",
    },
  ],
};
