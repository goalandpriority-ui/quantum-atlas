import type { DeepProfile } from "../deepTypes";

export const cerezoCostFunctionBarrenPlateaus2021Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "What Theorems 1 and 2 claim, condition by condition",
      body: [
        "Both theorems are statements about one number: the variance, over uniformly random angles, of a single partial derivative ∂C/∂θ. The mean of that derivative is zero in every case the paper treats, so the variance sets the typical size of the slope an optimiser sees. If the variance is exponentially small in n, Chebyshev’s inequality makes a slope of any fixed size exponentially unlikely, and the number of measurements needed to see the slope grows exponentially. That is the paper’s working definition of a barren plateau.",
        "Theorem 1 is an upper bound for global costs. In the case where the cost is built from a projector, such as 1 − |0…0⟩⟨0…0|, the full text writes the bound as a ratio whose denominator contains 3^(n/m) and 2^((2 − 3/m)n). Corollary 1 reduces this to an exponential: when L is at most polylogarithmic in n and a constant built from the cost’s coefficients is O(2ⁿ), the variance is O(2^(−(1 − (1/m)log₂3)n)). The exponent is positive for every m ≥ 2, so the global cost has a barren plateau even at depth one. For m = 2 the exponent is 1 − 0.5 × 1.585 = 0.2075, a factor of 0.866 per added qubit (computed for this page). That is a guarantee of decay, not its actual rate; the two examples below decay much faster.",
        "Theorem 2 is a lower bound for local costs, sums of terms each acting on m neighbouring qubits. The bound in the full text has a denominator (2^m + 1)^(L + l), where l is the layer of the parameter being differentiated, and a numerator that multiplies two Hilbert–Schmidt distances: how far the measured term is from the identity, and how far the input state on the relevant qubits is from maximally mixed. Corollary 2 turns this into the headline: if L = O(log n) and at least one relevant term stays at least inverse-polynomially far from trivial, the variance is Ω(1/poly(n)).",
      ],
      bullets: [
        "Circuit: alternating layered ansatz, blocks of m qubits, m fixed as n grows, each block a local 2-design.",
        "Global costs: barren plateau for any L up to polylog n, and (by the earlier McClean argument) at polynomial depth too.",
        "Local costs: no barren plateau for L = O(log n); bound decays faster than any polynomial for L = poly(log n); barren plateau expected once L = poly(n).",
        "Escape clause in Theorem 2: if the input state is maximally mixed on the light cone, the lower bound is zero and the guarantee is lost.",
      ],
    },
    {
      heading: "Worked example: the one-rotation-per-qubit circuit, traced exactly",
      body: [
        "The paper’s warm-up is worth doing by hand, because every step can be checked. Each qubit starts in |0⟩ and gets one rotation e^(−iθⱼσₓ/2). Qubit j then reads 0 with probability cⱼ = cos²(θⱼ/2), and the qubits stay independent, so the probability that all read 0 is the product c₁c₂…cₙ.",
        "Step 1, the costs: C_G = 1 − c₁c₂…cₙ and C_L = 1 − (c₁ + … + cₙ)/n. Step 2, the derivative with respect to θ₁: since dc₁/dθ₁ = −(1/2) sin θ₁, the global derivative is (1/2) sin θ₁ × c₂c₃…cₙ and the local one is (1/(2n)) sin θ₁. Step 3, averages over θ uniform in [0, 2π): the average of sin² θ is 1/2, and the average of cos⁴(θ/2) = ((1 + cos θ)/2)² is (1 + 0 + 1/2)/4 = 3/8. Both derivatives average to zero because sin θ₁ does.",
        "Step 4, the variances. Independence lets the averages multiply: Var[∂C_G/∂θ₁] = (1/4)(1/2)(3/8)ⁿ⁻¹ = (1/8)(3/8)ⁿ⁻¹, and Var[∂C_L/∂θ₁] = (1/(4n²))(1/2) = 1/(8n²). These are the paper’s formulas, and this page recomputed the three averages by numerical integration (0.500000, 0.375000 and 0.500000) and checked the derivative against a parameter-shift evaluation at a random point (both −0.0089630). Each extra qubit multiplies the global variance by 3/8, so its log₂ falls by 1.415 per qubit.",
        "The contrast has a crossover. With one qubit the two costs are identical. At n = 2 and 3 the global variance is actually the larger one (0.0469 against 0.0313, and 0.0176 against 0.0139); from n = 4 on the local cost wins (0.00659 against 0.00781) and the gap then explodes. The table carries the numbers forward, with a rough shot count 1/Var, the number of measurements needed for the standard error of an estimate to match the typical gradient size.",
      ],
      table: {
        caption: "Exact gradient variances for the paper’s product warm-up, computed for this page from (1/8)(3/8)ⁿ⁻¹ and 1/(8n²). Shot counts use the rough rule N ≈ 1/Var and are illustrations of scale, not a measurement plan.",
        headers: ["n", "Var ∂C_G/∂θ₁", "Var ∂C_L/∂θ₁", "Local ÷ global", "Shots ≈ 1/Var, global", "Shots ≈ 1/Var, local"],
        rows: [
          ["1", "0.125", "0.125", "1.0", "8", "8"],
          ["4", "6.59 × 10⁻³", "7.81 × 10⁻³", "1.19", "152", "128"],
          ["10", "1.83 × 10⁻⁵", "1.25 × 10⁻³", "68", "5.5 × 10⁴", "800"],
          ["20", "1.01 × 10⁻⁹", "3.13 × 10⁻⁴", "3.1 × 10⁵", "9.9 × 10⁸", "3,200"],
          ["50", "1.68 × 10⁻²²", "5.00 × 10⁻⁵", "3.0 × 10¹⁷", "6.0 × 10²¹", "20,000"],
          ["100", "8.43 × 10⁻⁴⁴", "1.25 × 10⁻⁵", "1.5 × 10³⁸", "1.2 × 10⁴³", "80,000"],
        ],
      },
      code: {
        caption: "Sampling check of the warm-up formulas with the parameter-shift rule. Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3; 200,000 random angle sets per row. Output below.",
        lines: [
          "th = rng.uniform(0, 2*np.pi, (S, n))",
          "up, dn = th.copy(), th.copy(); up[:, 0] += np.pi/2; dn[:, 0] -= np.pi/2",
          "CG = lambda t: 1 - np.prod(np.cos(t/2)**2, axis=1)",
          "CL = lambda t: 1 - np.mean(np.cos(t/2)**2, axis=1)",
          "gG = (CG(up) - CG(dn)) / 2;  gL = (CL(up) - CL(dn)) / 2",
          "",
          " n   Var dC_G (MC)  exact        Var dC_L (MC)  exact",
          " 2   4.676e-02      4.688e-02    3.133e-02      3.125e-02",
          " 4   6.569e-03      6.592e-03    7.810e-03      7.812e-03",
          " 8   1.295e-04      1.304e-04    1.957e-03      1.953e-03",
          "12   2.124e-06      2.578e-06    8.705e-04      8.681e-04",
          "16   7.478e-08      5.098e-08    4.885e-04      4.883e-04",
        ],
      },
      after: [
        "The last two rows teach a second lesson. The local estimates stay within 0.3% of the formula, but the global ones drift by 18% at n = 12 and 47% at n = 16, even with 200,000 samples. The global derivative is almost always near zero and occasionally large, when every cⱼ happens to be close to 1, so its sample variance is dominated by rare draws. On a real device this means that even measuring how flat a global landscape is becomes unreliable at modest size.",
      ],
    },
    {
      heading: "The narrow gorge: how rarely a random start lands near the answer",
      body: [
        "A small average gradient does not mean the global landscape is flat everywhere. In the warm-up the minimum at θ = 0 is perfectly sharp; the problem is that it occupies a vanishing fraction of parameter space. The paper’s Proposition 1 makes this precise: for random angles, Pr(C_G ≤ δ) ≤ (1 − δ)⁻¹ 2⁻ⁿ. The bound follows from Markov’s inequality, since the average of c₁c₂…cₙ is (1/2)ⁿ and C_G ≤ δ requires that product to be at least 1 − δ.",
        "This page sampled the actual probabilities for δ = 0.5 and compared them with the bound. The local cost behaves in the opposite way. Its value is an average of n independent numbers with mean 1/2, so it concentrates around 1/2 with a spread that shrinks only like 1/√n: thresholds above 1/2 become more likely with n, thresholds below become less likely, and both change slowly. That slow, polynomial concentration is the price of locality, and it is much milder than the exponential collapse of the global probability.",
      ],
      table: {
        caption: "Chance that random angles give a cost at or below a threshold, product warm-up. QuantumAtlas sampling, 29 December 2026: 2 million draws per row, 20 million for the n = 8 and 10 global entries. The bound column is the paper’s Proposition 1 at δ = 0.5.",
        headers: ["n", "Pr(C_G ≤ 0.5), sampled", "Bound 2 × 2⁻ⁿ", "Pr(C_L ≤ 0.4)", "Pr(C_L ≤ 0.6)"],
        rows: [
          ["2", "0.202", "0.500", "0.338", "0.662"],
          ["4", "0.0217", "0.125", "0.295", "0.706"],
          ["6", "0.00158", "0.0313", "0.250", "0.750"],
          ["8", "8.6 × 10⁻⁵", "0.00781", "0.216", "0.784"],
          ["10", "3.8 × 10⁻⁶", "0.00195", "0.189", "0.812"],
        ],
      },
      after: [
        "The sampled global probability falls by a factor of roughly 9 to 23 per two added qubits, faster than the bound’s factor of 4. The paper draws the practical conclusion: a gradient method that wants to descend into such a gorge needs a learning rate that shrinks exponentially, or it will step straight over it.",
      ],
    },
    {
      heading: "Same circuit, another observable: Z on every qubit versus Z on one",
      body: [
        "It is tempting to read the warm-up as a story about the target state |0…0⟩. The 2025 review by Larocca and co-authors shows, in its Box 7, that the real variable is the support of the observable. Keep the same circuit of single-qubit rotations and measure ⟨Z⊗Z⊗…⊗Z⟩ instead. Each qubit contributes ⟨Z⟩ = cos θⱼ, so the expectation is cos θ₁ cos θ₂ … cos θₙ and its derivative with respect to θ₁ is −sin θ₁ times the other cosines.",
        "Averaging as before, sin² and cos² each average to 1/2, so the variance is exactly (1/2)ⁿ: 0.25 at n = 2, 0.031 at n = 5 (sampled 0.0313 with 400,000 draws for this page) and 9.8 × 10⁻⁴ at n = 10. Measure Z on qubit 1 alone and the derivative is −sin θ₁, with variance 1/2 at every n. No entangling gate is involved, so the plateau here is caused entirely by the observable touching all n qubits.",
        "This is why the paper frames its result in terms of observables rather than targets. A global observable multiplies n independent factors, each of which averages below 1 in square, and a product of n such numbers is exponentially small. A local observable involves only the few factors inside its light cone. In deeper circuits the light cone grows by about one block per layer, which is how depth enters the local-cost bound.",
      ],
    },
    {
      heading: "A brick-wall circuit from 2 to 12 qubits, simulated for this page",
      body: [
        "To see the theorems outside the product case, this page simulated a circuit close to the paper’s family. Each two-qubit block applies R_y to both qubits, then CZ, then R_y to both again (four angles per block, block size m = 2). Odd layers place blocks on qubit pairs (0,1), (2,3) and so on; even layers on (1,2), (3,4) and so on, with open ends. Both costs target |0…0⟩, the derivative is with respect to the first angle in layer 1 (on qubit 0), and each cell uses 2,000 random angle sets with the parameter-shift rule. These blocks are not exact 2-designs, so this is an illustration of the trend, not a test of the theorem’s constants.",
      ],
      table: {
        caption: "Gradient variance for the global cost 1 − P(0…0) and the local cost 1 − (1/n)Σ P(qubit j reads 0). QuantumAtlas statevector simulation, 29 December 2026, Python 3.13 and NumPy 2.5.3. With 2,000 samples the local entries carry a few per cent of sampling error; the global entries carry more, because of the heavy tails described above.",
        headers: ["n", "Global, L = 1", "Global, L = 2", "Global, L = n", "Local, L = 1", "Local, L = 2", "Local, L = n"],
        rows: [
          ["2", "4.48 × 10⁻²", "4.39 × 10⁻²", "4.39 × 10⁻²", "3.20 × 10⁻²", "3.22 × 10⁻²", "3.22 × 10⁻²"],
          ["4", "5.35 × 10⁻³", "4.57 × 10⁻³", "4.45 × 10⁻³", "7.60 × 10⁻³", "7.55 × 10⁻³", "5.58 × 10⁻³"],
          ["6", "6.15 × 10⁻⁴", "5.52 × 10⁻⁴", "4.34 × 10⁻⁴", "3.43 × 10⁻³", "3.42 × 10⁻³", "2.17 × 10⁻³"],
          ["8", "9.45 × 10⁻⁵", "7.11 × 10⁻⁵", "3.91 × 10⁻⁵", "1.98 × 10⁻³", "1.91 × 10⁻³", "9.84 × 10⁻⁴"],
          ["10", "1.05 × 10⁻⁵", "5.40 × 10⁻⁶", "2.19 × 10⁻⁶", "1.30 × 10⁻³", "1.23 × 10⁻³", "5.18 × 10⁻⁴"],
          ["12", "1.43 × 10⁻⁶", "3.47 × 10⁻⁷", "1.88 × 10⁻⁷", "8.67 × 10⁻⁴", "8.33 × 10⁻⁴", "2.85 × 10⁻⁴"],
        ],
      },
      after: [
        "Global columns: a straight-line fit of log₂(variance) against n gives slopes of −1.49 at L = 1, −1.67 at L = 2 and −1.79 at L = n, a factor of about 2.8 to 3.5 per added qubit. Even one layer of entangling blocks is enough. The L = 1 slope sits close to the warm-up’s −1.415, and all three are far steeper than the −0.21 that Corollary 1 guarantees.",
        "Local columns: multiplying each entry by n² tests for 1/n² behaviour. At L = 1 the products are 0.122 to 0.130 for every n, and at L = 2 they are 0.120 to 0.129, so the variance falls polynomially, with a constant close to the warm-up’s 1/8. At a fixed L = 4 (not shown in the table) the products sit between 0.089 and 0.112. At L = n they fall steadily, from 0.129 at n = 2 to 0.041 at n = 12: once depth grows with width, the light cone of the differentiated gate covers the whole register and the local cost begins to lose its protection, as Theorem 2’s depth factor predicts.",
        "In shot terms, at n = 12 and L = 2 the typical global gradient is √(3.47 × 10⁻⁷) ≈ 5.9 × 10⁻⁴, needing about 2.9 million shots by the 1/Var rule, against about 1,200 shots for the local gradient of size 0.029 (computed for this page). The Variational Circuit Expressivity lesson on this site runs a different ladder circuit up to 8 qubits and reaches the same qualitative picture.",
      ],
    },
    {
      heading: "Why depth enters as a factor 2/5 per layer for two-qubit blocks",
      body: [
        "The Methods section of the paper explains the scaling without the full proof. Averaging a derivative over one random 2-design block on m qubits produces a coefficient of order 1/2^(2m). For a global cost the averages must be taken over every block in the width of the circuit, roughly ξ = n/m of them, so the coefficients multiply to something exponentially small in n regardless of depth. For a local cost only the blocks inside the measured term’s backward light cone matter. Integrating over the L − 1 layers between the parameter and the measurement gives a coefficient that the paper writes as 2^(m(L − 1)/2)/(2^m + 1)^(L − 1).",
        "For m = 2 that coefficient simplifies to 2^(L − 1)/5^(L − 1) = (2/5)^(L − 1). It is exponential in depth, not in width. Choosing L = log₂ n turns it into (2/5)^(log₂ n − 1) = 2.5 × n^(log₂ 0.4) ≈ 2.5 × n^(−1.32), a polynomial (computed for this page). Any depth growing faster than log n, such as (log n)², gives a decay faster than every polynomial but slower than an exponential, which is the transition region the paper marks in its Figure 1.",
      ],
      table: {
        caption: "The light-cone coefficient (2/5)^(L − 1) for two-qubit blocks, from the paper’s Methods formula with m = 2. Computed for this page; the right-hand columns set L = log₂ n.",
        headers: ["Layers L", "(2/5)^(L − 1)", "Register size n with log₂ n = L", "Same value as 2.5 × n^(−1.32)"],
        rows: [
          ["1", "1", "2", "1.0"],
          ["2", "0.40", "4", "0.40"],
          ["4", "0.064", "16", "0.064"],
          ["6", "0.0102", "64", "0.0102"],
          ["8", "0.00164", "256", "0.00164"],
          ["10", "2.6 × 10⁻⁴", "1,024", "2.6 × 10⁻⁴"],
        ],
      },
      after: [
        "This coefficient is a factor inside a lower bound, not a prediction of the measured variance; the simulated local variances at L = 4 (quoted above) are only 20 to 30% below the L = 1 values at n = 8 to 12, nowhere near a factor of 0.064. Its role is to show why logarithmic depth is the natural boundary for the proof technique.",
      ],
    },
    {
      heading: "The autoencoder runs: set-up, optimiser and what failed",
      body: [
        "The full text describes the test in detail. The input is a mixture of two product states on n_A + n_B qubits with n_A = 1: |0⟩ ⊗ |00…0⟩ with probability 2/3, and |1⟩ ⊗ |110…0⟩ with probability 1/3. A good encoder moves all distinguishing information into the single A qubit and leaves the n_B trash qubits in |0…0⟩. The global cost is C′_G = 1 − Tr[|0⟩⟨0| ρ_B^out], the probability that the trash block is not all zeros, which is the cost used in the original autoencoder proposal. The local cost is C′_L = 1 − (1/n_B) Σⱼ P(trash qubit j reads 0). The paper proves C′_L ≤ C′_G ≤ n_B C′_L, so the local cost is zero exactly when the global one is.",
        "The circuit has two layers of R_y rotations and CZ gates, which the authors note is not an exact 2-design. Training starts from random angles. In each iteration the optimiser draws a random isometry A and minimises over a 10-dimensional subspace, C(θ + A s). Shot noise is included: each cost evaluation starts with 10 shots, and when progress stalls the shot count is multiplied by 3/2, up to 10⁵. Reaching the cap from 10 takes about 23 increases, since log(10⁴)/log(1.5) ≈ 22.7 (computed for this page).",
        "With random angles a typical encoder ignores the data, so the trash block reads all zeros with probability near 2^(−n_B). That puts the starting global cost at about 1 − 2⁻¹⁰ = 0.99902 for n_B = 10 and within 10⁻⁶ of 1 for n_B = 20 (computed for this page), which matches the authors’ report that random starts gave C′_G ≈ 1. The authors report that the global cost trained up to n_B = 20 and failed beyond, while the local cost trained for every n_B up to 100. Their depth study at n_B = 10 with L from 2 to 20, averaged over 9 instances, shows the shots needed for the local cost growing rapidly with L.",
      ],
    },
    {
      heading: "Later results that generalised, sharpened or questioned the locality rule",
      body: [
        "The table lists follow-ups whose arXiv pages were opened for this page, with what each one states. Several share authors with the 2021 paper, so they are developments of one research programme as much as independent checks.",
      ],
      table: {
        caption: "Follow-up work, from the abstract pages and DOIs opened on 29 December 2026. Years are journal years where the DOI shows one.",
        headers: ["Year", "Authors", "What it showed", "Identifier"],
        rows: [
          ["2019", "Khatri, LaRose, Poremba, Cincio, Sornborger, Coles", "Compiling cost mixing a global overlap with per-qubit local overlaps; local terms said to help scaling; demos to 9 qubits in simulation", "DOI 10.22331/q-2019-05-13-140"],
          ["2021", "Uvarov, Biamonte", "Gradient-variance lower bound set mainly by the causal-cone width of each Pauli term", "DOI 10.1088/1751-8121/abfac7"],
          ["2021", "Pesah, Cerezo, Wang, Volkoff, Sornborger, Coles", "Quantum convolutional neural networks: gradient variance vanishes no faster than polynomially", "DOI 10.1103/PhysRevX.11.041011"],
          ["2021", "Wang, Fontana, Cerezo, Sharma, Sone, Cincio, Coles", "Local Pauli noise gives barren plateaus when depth grows linearly in n", "DOI 10.1038/s41467-021-27045-6"],
          ["2022", "Holmes, Sharma, Cerezo, Coles", "Variance bounded by distance from a 2-design; more expressive means flatter", "DOI 10.1103/PRXQuantum.3.010313"],
          ["2024", "Ragone, Bakalov, Sauvage, Kemper, Ortiz Marrero, Larocca, Cerezo", "Exact deep-circuit variance from the dynamical Lie algebra; unifies expressiveness, input entanglement, observable locality and noise", "DOI 10.1038/s41467-024-49909-3"],
          ["2025", "Larocca and nine co-authors (review)", "Locality rule is architecture-dependent; Z⊗…⊗Z versus Z₁ example; probabilistic versus deterministic concentration", "DOI 10.1038/s42254-025-00813-9"],
          ["2025", "Cerezo and eleven co-authors (perspective)", "Provably plateau-free models are often classically simulable after data collection; caveats listed", "DOI 10.1038/s41467-025-63099-6"],
        ],
      },
      after: [
        "Two of these change how the 2021 result should be read. Ragone and co-authors show that for deep circuits locality is one ingredient in a single formula rather than a separate cause. The Larocca review separates probabilistic concentration, where the variance is exponentially small but narrow gorges remain, from deterministic concentration, where the landscape is flat at every point. The global warm-up is the probabilistic kind, which is why its sharp minimum survives.",
        "An implementation shows the effect in practice. Xanadu’s PennyLane tutorial by Thomas Storwick (September 2020) trains a 6-qubit rotation circuit: starting from (π, 0) the global cost stays at 1.0000 after 100 steps, while the local cost falls to 0.0720 by step 40. In an 8-qubit test with 10 random starts and 400 steps, the tutorial reports that the global cost trained in 3 runs and stalled in 7, while a cost whose locality is raised step by step trained in all 10. These are tutorial results on small circuits, labelled as such.",
      ],
    },
    {
      heading: "Common misreadings, and what is still open",
      body: [
        "The paper is short to state and easy to over-quote. These are the readings it does not support, followed by the questions it left.",
      ],
      bullets: [
        "“Local costs never have barren plateaus.” The guarantee needs O(log n) depth, the alternating block structure and an input state that is not maximally mixed on the light cone. The L = n column above shows the local protection fading.",
        "“Global costs are useless.” Their minima are sharp and often operationally meaningful. Faithful local costs can be trained first and the global quantity checked at the end, and the PennyLane tutorial’s step-by-step locality schedule is one practical version of this.",
        "“The paper proves that local-cost VQAs converge.” It bounds gradient variance at random starting points. Local minima, convergence time and the quality of the final answer are not covered.",
        "“Shallow circuits are safe.” For global costs the paper shows the opposite: one layer suffices for a barren plateau, as the warm-up shows.",
        "“The result covers noisy hardware.” It is noiseless; noise adds its own plateau, shown by Wang and co-authors.",
        "Open: how to keep trainability beyond logarithmic depth, which the paper’s Discussion names as an open question.",
        "Open: how to build faithful local costs for problems whose natural objective is global, such as state fidelity.",
        "Open: whether models that are provably trainable by locality can beat classical simulation, the question raised by the 2025 perspective.",
      ],
    },
  ],
  refs: [
    {
      title: "Cost Function Dependent Barren Plateaus in Shallow Parametrized Quantum Circuits",
      url: "https://arxiv.org/abs/2001.00550",
      publisher: "arXiv (M. Cerezo, A. Sone, T. Volkoff, L. Cincio, P. J. Coles)",
      note: "Opened 29 December 2026. Abstract page: checked the title, five authors, submission on 2 January 2020, v3 of 20 March 2021, DOI 10.1038/s41467-021-21728-w, and the abstract’s two results and 100-qubit autoencoder simulations. Also opened the full text at arxiv.org/pdf/2001.00550 and read the Los Alamos affiliations, the warm-up formulas (1/8)(3/8)ⁿ⁻¹ and 1/(8n²), Proposition 1, Theorems 1 and 2 with Equations 12 and 18, Corollaries 1 and 2, the Methods intuition coefficient, the autoencoder set-up (states, probabilities, n_B from 10 to 100, shot schedule, subspace optimiser) and the captions of Figures 1, 4, 5 and 6.",
    },
    {
      title: "Cost function dependent barren plateaus in shallow parametrized quantum circuits",
      url: "https://www.nature.com/articles/s41467-021-21728-w",
      publisher: "Nature Communications",
      note: "Opened 29 December 2026. Checked the citation line Nat Commun 12, 1791 (2021) and that Cerezo and Coles are the corresponding authors.",
    },
    {
      title: "Barren plateaus in quantum neural network training landscapes",
      url: "https://arxiv.org/abs/1803.11173",
      publisher: "arXiv (J. R. McClean, S. Boixo, V. N. Smelyanskiy, R. Babbush, H. Neven)",
      note: "Opened 29 December 2026. Checked the authors, the 29 March 2018 submission, the journal reference Nature Communications 9, 4812 (2018) and the abstract’s link between exponentially rare non-zero gradients and the 2-design property.",
    },
    {
      title: "Quantum-assisted quantum compiling",
      url: "https://arxiv.org/abs/1807.00800",
      publisher: "arXiv (S. Khatri, R. LaRose, A. Poremba, L. Cincio, A. T. Sornborger, P. J. Coles)",
      note: "Opened 29 December 2026. Checked the authors, the July 2018 submission, DOI 10.22331/q-2019-05-13-140, the cost built from a global overlap Tr(V†U) and local per-qubit overlaps, and the hardware and 9-qubit simulation demonstrations.",
    },
    {
      title: "Noise-Induced Barren Plateaus in Variational Quantum Algorithms",
      url: "https://arxiv.org/abs/2007.14384",
      publisher: "arXiv (S. Wang, E. Fontana, M. Cerezo, K. Sharma, A. Sone, L. Cincio, P. J. Coles)",
      note: "Opened 29 December 2026. Checked the seven authors, the 28 July 2020 submission, DOI 10.1038/s41467-021-27045-6, and the statement that local Pauli noise makes gradients vanish exponentially in n when depth grows linearly in n.",
    },
    {
      title: "On barren plateaus and cost function locality in variational quantum algorithms",
      url: "https://arxiv.org/abs/2011.10530",
      publisher: "arXiv (A. Uvarov, J. Biamonte)",
      note: "Opened 29 December 2026. Checked the authors, the 20 November 2020 submission, DOI 10.1088/1751-8121/abfac7, and the abstract’s lower bound on gradient variance set mainly by the causal-cone width of each Pauli term.",
    },
    {
      title: "Absence of Barren Plateaus in Quantum Convolutional Neural Networks",
      url: "https://arxiv.org/abs/2011.02966",
      publisher: "arXiv (A. Pesah, M. Cerezo, S. Wang, T. Volkoff, A. T. Sornborger, P. J. Coles)",
      note: "Opened 29 December 2026. Checked the authors, the 5 November 2020 submission, DOI 10.1103/PhysRevX.11.041011, the polynomial lower bound on QCNN gradient variance and the graph-based method for Haar integrals.",
    },
    {
      title: "Connecting ansatz expressibility to gradient magnitudes and barren plateaus",
      url: "https://arxiv.org/abs/2101.02138",
      publisher: "arXiv (Z. Holmes, K. Sharma, M. Cerezo, P. J. Coles)",
      note: "Opened 29 December 2026. Checked the authors, the 6 January 2021 submission, DOI 10.1103/PRXQuantum.3.010313, and the abstract’s bound on gradient variance in terms of distance from a 2-design.",
    },
    {
      title: "A Lie Algebraic Theory of Barren Plateaus for Deep Parameterized Quantum Circuits",
      url: "https://arxiv.org/abs/2309.09342",
      publisher: "arXiv (M. Ragone, B. N. Bakalov, F. Sauvage, A. F. Kemper, C. Ortiz Marrero, M. Larocca, M. Cerezo)",
      note: "Opened 29 December 2026. Checked the seven authors, the 17 September 2023 submission, DOI 10.1038/s41467-024-49909-3, and the abstract’s exact variance expression for deep circuits that unifies expressiveness, input entanglement, observable locality and noise.",
    },
    {
      title: "Barren Plateaus in Variational Quantum Computing",
      url: "https://arxiv.org/abs/2405.00781",
      publisher: "arXiv (M. Larocca, S. Thanasilp, S. Wang, K. Sharma, J. Biamonte, P. J. Coles, L. Cincio, J. R. McClean, Z. Holmes, M. Cerezo)",
      note: "Opened 29 December 2026. Abstract page: checked the ten authors, the May 2024 submission, v2 of May 2025 and DOI 10.1038/s42254-025-00813-9. Also opened the full text at arxiv.org/pdf/2405.00781 for Box 7 (the Z⊗…⊗Z versus Z₁ example), Box 10 (locality rule not generic), Section VI.A on shallow circuits and the definitions of probabilistic and deterministic concentration in Section III.",
    },
    {
      title: "Does provable absence of barren plateaus imply classical simulability?",
      url: "https://arxiv.org/abs/2312.09121",
      publisher: "arXiv (M. Cerezo, M. Larocca, D. García-Martín and nine co-authors)",
      note: "Opened 29 December 2026. Checked the twelve authors, the 14 December 2023 submission, v3 of 25 August 2025, DOI 10.1038/s41467-025-63099-6, the argument that plateau-free models are often classically simulable after data collection, and the listed caveats.",
    },
    {
      title: "Alleviating barren plateaus with local cost functions",
      url: "https://www.pennylane.ai/demos/tutorial_local_cost_functions",
      publisher: "PennyLane demos (Xanadu), by Thomas Storwick",
      note: "Opened 29 December 2026. Checked the author, the 8 September 2020 publication date, the 6-qubit RX and RY circuit, the global and local cost definitions, the training from (π, 0) (global stays at 1.0000 after 100 steps; local reaches 0.0720 at step 40) and the 8-qubit study (global trained in 3 of 10 starts; the rising-locality cost in all 10).",
    },
  ],
};
