import type { DeepProfile } from "../deepTypes";

export const kandalaErrorMitigationExtendsReach2019Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The rescaling claim the experiment had to make true",
      body: [
        "The method rests on one physical equivalence, taken from Temme, Bravyi and Gambetta’s 2017 proposal. Write a gate as the result of a control drive J(t) acting for a time T, while noise of strength λ acts continuously. Replace the drive by J(t/c)/c and run it for cT. The rotation angle, which is the area under the drive, is unchanged, so the ideal gate is the same. The noise, if its rate does not change in time and does not depend on the drive, now acts for c times as long. Measuring after the stretched gate is then the same as measuring the original gate at noise strength cλ.",
        "Kandala and colleagues had to make that statement true on real transmons, where it is only approximately true. Their full text explains the three things they did. They lengthened both the pulses and the buffer times between them by c. They recalibrated the amplitudes and DRAG parameters at every c, because simply dividing the amplitude by c does not give an accurate gate. And they ran the cross-resonance two-qubit gates in a low-power regime, where the ZX interaction grows linearly with drive amplitude, using an echoed sequence to suppress other terms in the drive Hamiltonian. The price of that last choice is speed: the ZX(π/2) gate took 1,103.4 ns at c = 1, against the sub-200 ns cross-resonance gates the paper cites as typical, a factor of about 5.5 (arithmetic for this page).",
        "The second requirement is stability. A stretch factor measured in the morning and another measured in the afternoon see different coherence times, so their difference is no longer caused only by the stretch. The supplementary material shows T₁ and T₂ fluctuating over roughly two hours and compares grouped runs with separately sampled ones, at c = 1 and 2 with 10⁵ samples. The authors’ conclusion is procedural: take the measurements for different stretch factors close together in time.",
      ],
      table: {
        caption: "The paper’s experiments as described in its full text (arXiv:1805.04492). “Not in text” means the full text gives the value only in a figure legend or not at all.",
        headers: ["Experiment", "Qubits", "Stretch factors", "Extrapolation", "Samples", "Bootstrap resamplings"],
        rows: [
          ["Identity-equivalent random Clifford sequences, ⟨Π₀⟩", "1", "1, 2, 3, 4", "Richardson, orders 1 to 3", "10⁵ per point", "100"],
          ["Rotation trajectory, θ = jπ/30 for j = 0 to 29", "1", "1, 2, 3", "First order", "Not in text", "100"],
          ["Bell state plus two-qubit Clifford sequences, ZZ parity", "2", "1, 1.5", "First order", "Not in text", "100"],
          ["Heisenberg VQE optimisation, J/B = 1, depth 5, SPSA", "4", "1, 1.5", "First order, fed to the optimiser", "10⁴ per evaluation", "Not applicable"],
          ["Heisenberg final states, last 25 iterations averaged", "4", "1, 1.1, 1.25, 1.5", "Linear extrapolation", "10⁵", "100"],
          ["H₂ energy curve, depth 2", "2", "In Figure 4 legends", "Not in text", "Not in text", "50"],
          ["LiH energy curve, depth 3", "4", "In Figure 4 legends", "Not in text", "Not in text", "50"],
        ],
      },
      after: [
        "Two pieces of arithmetic from the paper’s numbers show the practical constraints. At the 2 kHz repetition rate the authors report, 10⁵ samples take 50 seconds for one circuit at one stretch factor, so four stretch factors for one final Heisenberg measurement setting take 200 seconds before any repeats. And the 2 kHz rate itself follows from the reset method they describe: waiting 5 to 10 T₁ for the qubits to relax, with T₁ between 40 and 70 µs, is 200 to 700 µs per shot, around the 500 µs that 2 kHz allows.",
      ],
    },
    {
      heading: "Richardson weights for stretch factors 1, 1.5 and 2",
      body: [
        "Expand the measured value in powers of the noise strength: E(cλ) = E* + a₁cλ + a₂c²λ² + … , where E* is the noise-free value. A weighted sum Σγⱼ E(cⱼλ) equals E* plus higher-order terms if the weights satisfy Σγⱼ = 1, which keeps E*, and Σγⱼcⱼᵏ = 0 for k = 1 to n, which cancels the first n error terms. With n + 1 stretch factors the solution is unique and has the Lagrange form γⱼ = Π over m ≠ j of cₘ/(cₘ − cⱼ).",
        "This page uses the factors 1, 1.5 and 2, chosen because 1.5 is the factor the paper used for its two-qubit work and 2 is the next round step; at c = 2 one ZX(π/2) gate would last 2,206.8 ns, about 5.5% of a 40 µs T₁. The site’s Zero-Noise Extrapolation entry works with odd folding factors 1, 3 and 5 instead, so the numbers here are different by design.",
        "First order with c = 1 and 1.5: γ₀ = 1.5/(1.5 − 1) = 3 and γ₁ = 1/(1 − 1.5) = −2. Check: 3 − 2 = 1, and 3 × 1 − 2 × 1.5 = 0. First order with c = 1 and 2 gives 2 and −1. Second order with all three factors gives γ₀ = (1.5/0.5)(2/1) = 6, γ₁ = (1/(−0.5))(2/0.5) = −8 and γ₂ = (1/(−1))(1.5/(−0.5)) = 3. Check: 6 − 8 + 3 = 1; 6 − 12 + 6 = 0; 6 − 18 + 12 = 0. These were verified with exact fractions in this page’s check script.",
        "Two numbers summarise what a set of weights costs. If each factor is measured with the same number of shots and the single-point spreads are similar, the standard error of the estimate is multiplied by √(Σγⱼ²). Temme, Bravyi and Gambetta’s error bound for the remaining bias carries a factor Γ = Σ|γⱼ|cⱼⁿ⁺¹, which grows with both the size of the weights and the reach of the largest factor.",
      ],
      table: {
        caption: "Weights and cost factors computed for this page with exact fractions (check.py). The least-squares line weights are those of a straight-line fit with equal shots per point, evaluated at c = 0.",
        headers: ["Stretch factors", "Weights", "Σ|γ|", "Noise multiplier √Σγ²", "Bias factor Γ", "Where it appears"],
        rows: [
          ["1, 1.5", "3, −2", "5", "3.61", "7.5", "Paper: two-qubit test and Heisenberg optimisation"],
          ["1, 2", "2, −1", "3", "2.24", "6", "Illustration"],
          ["1, 1.5, 2", "6, −8, 3", "17", "10.44", "57", "Illustration"],
          ["1, 2, 3, 4", "4, −6, 4, −1", "15", "8.31", "680", "Paper: third-order single-qubit fit"],
          ["1, 1.1, 1.25, 1.5 (cubic Richardson)", "165, −312.5, 176, −27.5", "681", "395.74", "1,191.4", "Not used; shows why the paper did not"],
          ["1, 1.1, 1.25, 1.5 (least-squares line)", "2.066, 1.212, −0.071, −2.207", "5.56", "3.26", "Not defined", "Paper: final Heisenberg states, linear fit"],
          ["1, 3, 5", "1.875, −1.25, 0.375", "3.5", "2.28", "82.5", "The site’s Zero-Noise Extrapolation entry"],
        ],
      },
      after: [
        "The table explains a choice the paper makes without comment. For the final Heisenberg energies the authors measured four closely spaced factors, 1, 1.1, 1.25 and 1.5, and fitted a line. A cubic Richardson fit through the same four points would cancel more bias terms but would multiply the shot noise by almost 400, so its estimate from 10⁵ samples per point would be noisier than a single raw shot. A line through four points keeps the multiplier near 3.3 while averaging over more data.",
      ],
    },
    {
      heading: "A toy decay traced through each extrapolation",
      body: [
        "To see the bias side, take an observable whose ideal value is 1, for example a parity that a perfect circuit returns as +1, and suppose that noise shrinks it exponentially, E(c) = e^(−xc). This model is an illustration, not the paper’s data; exponential decay is what independent depolarising errors produce, and it is not a polynomial, so no finite Richardson order is exact for it.",
        "Pick x so that the raw value is E(1) = 0.80: x = −ln 0.80 = 0.223144. Then E(1.5) = 0.80^1.5 = 0.71554 and E(2) = 0.80² = 0.64000. First order with 1 and 1.5: 3 × 0.80 − 2 × 0.71554 = 2.40000 − 1.43108 = 0.96892, a bias of −0.03108 against the raw −0.20000. First order with 1 and 2: 2 × 0.80 − 0.64 = 0.96000, bias −0.04000. Second order: 6 × 0.80 − 8 × 0.71554 + 3 × 0.64 = 4.80000 − 5.72433 + 1.92000 = 0.99567, bias −0.00433. The raw error has been cut by factors of about 6, 5 and 46.",
        "A Taylor expansion explains the pattern. For small x the first-order estimate from 1 and 1.5 leaves a bias of about −0.75x², the one from 1 and 2 about −x², and the second-order estimate about −0.5x³. At x = 0.223 these approximations give −0.037, −0.050 and −0.0056, close to the exact values above. The leftover bias falls with one more power of the noise for each order, which is the whole point of Richardson’s method, and it grows fast once x is no longer small.",
      ],
      table: {
        caption: "Toy model E(c) = e^(−xc) with ideal value 1, extrapolated from c = 1, 1.5, 2. Spreads assume a ±1 observable and 100,000 shots per stretch factor, the paper’s per-point count for final states. Computed for this page (check.py); illustration, not the paper’s data.",
        headers: ["Raw E(1)", "x", "Raw bias (sd)", "1st order 1, 1.5: bias ± sd", "1st order 1, 2: bias ± sd", "2nd order 1, 1.5, 2: bias ± sd"],
        rows: [
          ["0.95", "0.0513", "−0.0500 (0.0010)", "−0.0019 ± 0.0038", "−0.0025 ± 0.0024", "−0.00006 ± 0.0120"],
          ["0.90", "0.1054", "−0.1000 (0.0014)", "−0.0076 ± 0.0053", "−0.0100 ± 0.0033", "−0.0005 ± 0.0165"],
          ["0.80", "0.2231", "−0.2000 (0.0019)", "−0.0311 ± 0.0072", "−0.0400 ± 0.0045", "−0.0043 ± 0.0223"],
          ["0.60", "0.5108", "−0.4000 (0.0025)", "−0.1295 ± 0.0094", "−0.1600 ± 0.0059", "−0.0381 ± 0.0285"],
          ["0.40", "0.9163", "−0.6000 (0.0029)", "−0.3060 ± 0.0106", "−0.3600 ± 0.0066", "−0.1439 ± 0.0315"],
        ],
      },
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3. Computes the weights and the E(1) = 0.80 row of the table above.",
        lines: [
          "import numpy as np",
          "",
          "def richardson_weights(c):",
          "    c = np.asarray(c, dtype=float)",
          "    return np.array([np.prod([cm / (cm - cj) for m, cm in enumerate(c) if m != j])",
          "                     for j, cj in enumerate(c)])",
          "",
          "E_ideal, E_raw, shots = 1.0, 0.80, 100_000      # toy observable, illustrative noise",
          "x = -np.log(E_raw)                              # E(c) = exp(-x c)",
          "for c in ([1, 1.5], [1, 2], [1, 1.5, 2]):",
          "    w = richardson_weights(c)",
          "    E = np.exp(-x * np.array(c))",
          "    est = w @ E",
          "    sd = np.sqrt(np.sum(w**2 * (1 - E**2)) / shots)",
          "    print(c, \"weights\", np.round(w, 3), \"estimate %.5f bias %+.5f sd %.5f\"",
          "          % (est, est - E_ideal, sd), \"noise x%.2f\" % np.sqrt(np.sum(w**2)))",
          "",
          "# Output:",
          "# [1, 1.5] weights [ 3. -2.] estimate 0.96892 bias -0.03108 sd 0.00721 noise x3.61",
          "# [1, 2] weights [ 2. -1.] estimate 0.96000 bias -0.04000 sd 0.00451 noise x2.24",
          "# [1, 1.5, 2] weights [ 6. -8.  3.] estimate 0.99567 bias -0.00433 sd 0.02225 noise x10.44",
        ],
      },
      after: [
        "A Monte Carlo check with 20,000 simulated experiments of 100,000 binary shots per factor gave a second-order mean of 0.99584 and a spread of 0.02220, against the predicted 0.99567 and 0.02225, and a first-order (1, 1.5) mean of 0.96899 with spread 0.00719. The formulas hold.",
      ],
    },
    {
      heading: "Bias against spread at the paper’s shot counts",
      body: [
        "The table above shows the trade-off the paper reports for its single-qubit tests: each extra order removes bias and adds spread. Which estimator is better depends on how many shots you can afford. Root-mean-square error, √(bias² + sd²), combines the two into one number. For the E(1) = 0.80 toy model it comes out as follows (computed for this page).",
      ],
      bullets: [
        "1,000 shots per factor: raw 0.2009; first order (1, 1.5) 0.0785; first order (1, 2) 0.0603; second order 0.2225, worse than doing nothing.",
        "10,000 shots per factor, the paper’s count during optimisation: raw 0.2001; first order (1, 1.5) 0.0385; first order (1, 2) 0.0425; second order 0.0705.",
        "100,000 shots per factor, the paper’s count for final states: raw 0.2000; first order (1, 1.5) 0.0319; first order (1, 2) 0.0403; second order 0.0227, now the best.",
      ],
      after: [
        "Another way to state the cost is the number of shots needed to match the raw error bar. In this toy model the first-order (1, 1.5) estimate needs 14.4 times the raw shots at each of its two factors, 28.8 times in total; first order with (1, 2) needs 5.6 per factor and 11.3 in total; the second-order estimate needs 137.5 per factor and 412.6 in total. For comparison, Richardson on the folding factors 1, 3 and 5 needs 7.1 per factor and 21.2 in total, which is why wide factor spacing is popular when the hardware allows it.",
        "This arithmetic matches the shape of the paper’s choices. During the Heisenberg optimisation, with 10⁴ samples per evaluation, the team used only first order with c = 1 and 1.5; second order would have nearly doubled the error at that budget in the toy model. Higher orders appear only in the single-qubit test, at 10⁵ samples, where the authors could show the gain and the growing scatter side by side.",
      ],
    },
    {
      heading: "How extra depth becomes useful: a toy version of the Heisenberg scan",
      body: [
        "The paper’s headline figure plots energy error against ansatz depth. Two forces compete. A deeper hardware-efficient ansatz can represent the ground state better, so the best energy it could reach falls with depth. But every layer adds entangling gates and their noise, which pulls the measured energy towards zero for a traceless Hamiltonian like the Heisenberg model. Raw error is smallest where those curves cross; mitigation weakens the second force and moves the crossing deeper.",
        "A small model makes this concrete. Let the exact energy be −1 in some unit, let the best energy an ideal depth-d ansatz can reach be E_var(d) = −1 + 0.3 × 0.6ᵈ, and let noise shrink it as E(d, c) = E_var(d) × e^(−c(0.02 + 0.05d)), with one noise unit per layer. All parameters are illustrations chosen for this page, not fits to the paper, and the table ignores shot noise to isolate the bias.",
      ],
      table: {
        caption: "Toy depth scan computed for this page (check.py). Energies in units of the exact ground-state energy magnitude. First order uses c = 1, 1.5 (weights 3, −2); second order uses c = 1, 1.5, 2 (weights 6, −8, 3).",
        headers: ["Depth d", "Ideal ansatz E_var", "Raw energy", "Raw error", "1st-order energy", "1st-order error", "2nd-order energy", "2nd-order error"],
        rows: [
          ["0", "−0.7000", "−0.6861", "0.3139", "−0.6998", "0.3002", "−0.7000", "0.3000"],
          ["1", "−0.8200", "−0.7646", "0.2354", "−0.8172", "0.1828", "−0.8199", "0.1801"],
          ["2", "−0.8920", "−0.7911", "0.2089", "−0.8833", "0.1167", "−0.8913", "0.1087"],
          ["3", "−0.9352", "−0.7890", "0.2110", "−0.9176", "0.0824", "−0.9333", "0.0667"],
          ["4", "−0.9611", "−0.7713", "0.2287", "−0.9320", "0.0680", "−0.9571", "0.0429"],
          ["5", "−0.9767", "−0.7456", "0.2544", "−0.9339", "0.0661", "−0.9695", "0.0305"],
          ["6", "−0.9860", "−0.7160", "0.2840", "−0.9277", "0.0723", "−0.9747", "0.0253"],
          ["7", "−0.9916", "−0.6849", "0.3151", "−0.9163", "0.0837", "−0.9749", "0.0251"],
          ["8", "−0.9950", "−0.6537", "0.3463", "−0.9014", "0.0986", "−0.9718", "0.0282"],
        ],
      },
      after: [
        "In this toy the raw error bottoms out at depth 2, first-order mitigation keeps improving to depth 5, and second order to depth 7, a pattern built to resemble the paper’s reported depths 2 and 5. Two cautions apply. The real experiment also fed mitigated energies into the optimiser at every step, so mitigation changed which parameters were found, not only how the final state was scored; this toy cannot show that effect. And the multipliers of the previous section still apply: at depth 5 the first-order estimate carries 3.6 times the raw shot noise, which is why the paper switched to 10⁵ samples for its final states.",
      ],
    },
    {
      heading: "Errors that stretching cannot reach",
      body: [
        "Extrapolation removes only the part of the error that grows with c in the assumed way. The paper’s own text and supplement identify four parts that do not.",
      ],
      bullets: [
        "Readout assignment errors, below 0.05 on this device, are the same at every stretch factor. The team corrected them with calibration measurements at every iteration and still names them as the reason the two-qubit parity results sat off the ideal.",
        "Coherent errors, such as small systematic over-rotations, add up as amplitudes rather than probabilities and do not scale simply with c. The authors suggest twirling gates to turn them into random errors, at the cost of more measurements; they did not use it here.",
        "Drift between runs breaks the comparison between stretch factors. Fluctuating T₁ and T₂ can make the extrapolated values fall outside the physically allowed range.",
        "Non-linear drive response breaks the rescaling itself. A supplementary simulation with stretch factors 1 and 2 shows out-of-bounds mitigated values for fast cross-resonance gates and in-bounds values for slow ones, which is why the experiment used slow gates.",
      ],
      after: [
        "Each of these later became a standard step in mitigation workflows. Majumdar and colleagues’ 2023 best-practice paper recommends correcting readout before extrapolating, twirling to handle coherent errors, and interleaving circuits at different noise factors to cope with drift, which are close to the fixes this paper named five years earlier.",
      ],
    },
    {
      heading: "From recalibrated pulses to folded gates and learned noise",
      body: [
        "The paper proved that extrapolation works on hardware, but its amplification method needed pulse-level control and a recalibration for every factor. Later work kept the extrapolation and changed how the noise is raised. Giurgica-Tiron, Hindy, LaRose, Mari and Zeng write that time-scaling of the Kandala kind needs access to low-level control parameters that not all hardware exposes, breaks the gate-model abstraction and is costly to recalibrate. Kim and colleagues write that pulse stretching and subcircuit repetition relied on simplistic assumptions about device noise, and that a learned noise model reduces the bias of the extrapolated estimates.",
      ],
      table: {
        caption: "Selected follow-ups, each as reported by its authors in the source opened for this page. Error reductions and sizes are the authors’ reported values; no single benchmark compares them.",
        headers: ["Year", "Authors", "How noise is raised", "Factors", "Largest test reported", "Source"],
        rows: [
          ["2018 preprint, 2019 journal", "Kandala, Temme, Córcoles, Mezzacapo, Chow, Gambetta", "Stretched, recalibrated pulses", "1 to 4 (one qubit), 1 to 1.5 (two qubits)", "4-qubit LiH and Heisenberg problems on a 5-qubit chip", "Nature 567, 491"],
          ["2018", "Endo, Benjamin, Li", "Error extrapolation, including an exponential variant", "Not in abstract", "Simulated SWAP-test circuits of up to 19 qubits", "Physical Review X 8, 031027"],
          ["2020", "Giurgica-Tiron, Hindy, LaRose, Mari, Zeng", "Unitary folding U(U†U)ⁿ; parameter noise scaling", "λ = 1 + 2k/d for a d-layer circuit", "5-qubit IBMQ London; 18× to 24× error reduction in simulated two-qubit benchmarks", "IEEE QCE 2020"],
          ["2020 preprint, 2022 journal", "LaRose and 18 others (Mitiq)", "Folding in open-source software", "User-chosen", "Runs on IBM and Rigetti processors and simulators", "Quantum, 2022"],
          ["2023", "Kim and colleagues, corresponding author Kandala", "Probabilistic error amplification from a learned sparse Pauli–Lindblad model", "Gains 1, 1.2, 1.6 (also 1, 1.3, 1.6)", "127 qubits on ibm_kyiv, 60 two-qubit layers, 2,880 CNOTs", "Nature 618, 500"],
          ["2023", "Majumdar, Rivero, Metz, Hasan, Wang", "Local digital folding", "1, 1.1, 1.2 on hardware", "104-qubit chain on ibm_washington, up to 3,605 two-qubit gates", "arXiv:2307.05203"],
        ],
      },
      after: [
        "Two details of the later work echo this paper directly. Kim and colleagues used gains as small as 1.2 and 1.6, the same short-extrapolation strategy that Kandala and colleagues used with 1.1 to 1.5. And they report that exponential extrapolation generally showed less bias than linear when its estimates were well resolved but could be unstable, the same bias-against-spread tension that the 2018 single-qubit histograms displayed.",
      ],
    },
    {
      heading: "Readings the paper does not support",
      body: [
        "Because the title says the method extends computational reach, the paper is sometimes quoted for more than it shows. Four misreadings come up often.",
      ],
      bullets: [
        "“Error mitigation made the chip beat classical computers.” The largest problems had four qubits and were solved exactly by the authors for comparison. Reach here means usable circuit depth on the same device, not an advantage over classical methods.",
        "“The extrapolated energies are exact.” They are estimates with a residual model bias and an enlarged error bar, shown as bootstrapped histograms. The authors say complete error bounds remain a challenge.",
        "“Stretching amplifies all noise.” It amplifies noise that acts at a constant rate during gates. Readout errors, coherent errors and drift are outside it, and the paper treats each separately or names it as a limit.",
        "“Any device can use this method.” It needed pulse-level control, recalibration at every factor and deliberately slow two-qubit gates. That is the gap digital folding was introduced to close.",
      ],
      after: [
        "A fifth point concerns the chemistry. The text describes the H₂ and LiH curves as far more accurate than earlier results on a similar device; it does not, in the text, claim a specific accuracy threshold. Anyone citing a number for those curves should take it from Figure 4 and say so.",
      ],
    },
    {
      heading: "What remains open after this paper",
      body: [
        "The first open question is cost at scale. Quek, Stilck França, Khatri, Meyer and Eisert proved, in a preprint of 2022 published in 2024, that estimating noiseless expectation values with a broad class of mitigation methods needs a superpolynomial number of samples in the worst case, already at shallow depths, because noise scrambles information faster than earlier analyses assumed. Zero-noise extrapolation sits inside that class. The bound is a worst case, so it does not say that a given experiment fails, but it rules out mitigation as a general route to arbitrarily large computations.",
        "The second is trust in a single number. The paper’s bootstrapped histograms capture shot noise and calibration noise, not the bias left by the extrapolation model, and later experiments still report results whose accuracy depends on how well the noise follows the assumed scaling. Methods to certify that bias, other than testing on circuits with known answers, are still being developed; the 2023 review by Cai and colleagues lists the comparison of methods and their combination as active topics.",
        "The third is the relation to error correction. Cai and colleagues frame the present period as one in which the aim is to mitigate errors rather than remove them, and discuss whether mitigation-based devices could reach practical quantum advantage without settling it. This paper supplied the first hardware evidence that the mitigation half of that plan works on small problems; how far it stretches before error correction must take over is still the question that later experiments, including IBM’s own 127-qubit work, keep testing.",
      ],
    },
  ],
  refs: [
    { title: "Extending the computational reach of a noisy superconducting quantum processor (abstract page)", url: "https://arxiv.org/abs/1805.04492", publisher: "arXiv:1805.04492 (Kandala, Temme, Córcoles, Mezzacapo, Chow, Gambetta; IBM)", note: "Opened 29 December 2026. Checked the preprint title, the six authors, the single version submitted 11 May 2018, the DOI 10.1038/s41586-019-1040-7 and the abstract’s claims about extrapolating from deliberately varied noise without hardware changes." },
    { title: "Extending the computational reach of a noisy superconducting quantum processor (full text)", url: "https://arxiv.org/pdf/1805.04492", publisher: "arXiv:1805.04492, full text with supplementary material", note: "Opened 29 December 2026. Full text read: five-qubit fixed-frequency transmon device, T₁ and T₂ of 40–70 µs, readout error below 0.05; 83.3 ns single-qubit pulses with 6.7 ns buffers and a 1,103.4 ns ZX(π/2) gate; stretch factors for each experiment; first-order Richardson fed to SPSA; 10⁴ and 10⁵ samples; 2 kHz rate; depth 2 versus 5 in the Heisenberg study; 68 parameters; supplementary sections on coherence fluctuations and non-linear cross-resonance drives." },
    { title: "Error mitigation extends the computational reach of a noisy quantum processor", url: "https://www.nature.com/articles/s41586-019-1040-7", publisher: "Nature 567, 491–495 (2019)", note: "Opened 29 December 2026. Checked the journal title, which differs from the preprint title, the volume and page range 491–495, the year 2019 and the DOI." },
    { title: "Error mitigation for short-depth quantum circuits", url: "https://arxiv.org/abs/1612.02058", publisher: "arXiv:1612.02058 (Temme, Bravyi, Gambetta); Physical Review Letters 119, 180509 (2017)", note: "Opened 29 December 2026. Checked the submission date of 6 December 2016, the DOI 10.1103/PhysRevLett.119.180509 and the abstract’s two proposals: Richardson extrapolation to the zero-noise limit and quasi-probability resampling." },
    { title: "Practical Quantum Error Mitigation for Near-Future Applications", url: "https://arxiv.org/abs/1712.09271", publisher: "arXiv:1712.09271 (Endo, Benjamin, Li); Physical Review X 8, 031027 (2018)", note: "Opened 29 December 2026. Checked the authors, the journal reference, and the abstract’s exponential variant of extrapolation and its simulations of a SWAP-test circuit of up to 19 qubits." },
    { title: "Hardware-efficient Variational Quantum Eigensolver for Small Molecules and Quantum Magnets", url: "https://arxiv.org/abs/1704.05018", publisher: "arXiv:1704.05018 (Kandala, Mezzacapo, Temme, Takita, Brink, Chow, Gambetta); Nature (2017), DOI 10.1038/nature23879", note: "Opened 29 December 2026. Checked the abstract: ground-state energies for molecules up to BeH₂ with up to six qubits, a magnetism problem, and agreement between experiment and simulations of a noisy device model." },
    { title: "Digital zero noise extrapolation for quantum error mitigation", url: "https://arxiv.org/pdf/2005.10921", publisher: "arXiv:2005.10921 (Giurgica-Tiron, Hindy, LaRose, Mari, Zeng); IEEE QCE 2020, DOI 10.1109/QCE49297.2020.00045", note: "Opened 29 December 2026. Full text read, and the abstract page opened the same day: unitary folding U(U†U)ⁿ and parameter noise scaling; achievable factors 1 + 2k/d; polynomial, Richardson, poly-exponential, exponential and adaptive extrapolation; IBMQ London tests; the 18× to 24× claim from simulated two-qubit benchmarks; the critique of pulse-level time scaling citing Kandala and colleagues." },
    { title: "Mitiq: A software package for error mitigation on noisy quantum computers", url: "https://arxiv.org/abs/2009.04417", publisher: "arXiv:2009.04417 (LaRose and 18 others); Quantum, DOI 10.22331/q-2022-08-11-774", note: "Opened 29 December 2026. Checked the 19 authors, the DOI, and the abstract’s list of techniques (zero-noise extrapolation, probabilistic error cancellation, Clifford data regression) and its demonstrations on IBM and Rigetti processors." },
    { title: "Evidence for the utility of quantum computing before fault tolerance", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10266970", publisher: "Nature 618, 500–505 (2023), open-access copy on PubMed Central (Kim and colleagues, corresponding author Kandala)", note: "Opened 29 December 2026. Checked the 127-qubit ibm_kyiv processor, up to 60 two-qubit layers and 2,880 CNOT gates, noise gains of 1, 1.2, 1.6 and 1, 1.3, 1.6, exponential and linear extrapolation, the classical comparisons, and the remark that pulse stretching relied on simplistic noise assumptions. The nature.com page could not be fetched, so this copy was used." },
    { title: "Best practices for quantum error mitigation with digital zero-noise extrapolation", url: "https://arxiv.org/pdf/2307.05203", publisher: "arXiv:2307.05203 (Majumdar, Rivero, Metz, Hasan, Wang), 2023", note: "Opened 29 December 2026. Full text read, and the v1 abstract page opened the same day: recommendations on transpiling before folding, local versus global folding, interleaving, readout mitigation and twirling; the 104-qubit chain on ibm_washington with up to 3,605 two-qubit gates; factors 1, 1.1, 1.2 on hardware." },
    { title: "Exponentially tighter bounds on limitations of quantum error mitigation", url: "https://arxiv.org/abs/2210.11505", publisher: "arXiv:2210.11505 (Quek, Stilck França, Khatri, Meyer, Eisert); Nature Physics (2024), DOI 10.1038/s41567-024-02536-7", note: "Opened 29 December 2026. Checked the authors, the first submission of 20 October 2022, the DOI, and the abstract’s claim that a superpolynomial number of samples is needed in the worst case, even at shallow depths." },
    { title: "Quantum Error Mitigation", url: "https://arxiv.org/abs/2210.00921", publisher: "arXiv:2210.00921 (Cai, Babbush, Benjamin, Endo, Huggins, Li, McClean, O’Brien); Reviews of Modern Physics 95, 045005 (2023)", note: "Opened 29 December 2026. Checked the eight authors, the DOI 10.1103/RevModPhys.95.045005, and the abstract’s scope: methods, hardware experiments, comparisons, open problems and the aim to mitigate errors rather than remove them." },
  ],
};
