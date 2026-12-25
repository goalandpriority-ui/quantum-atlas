import type { DeepProfile } from "../deepTypes";

export const quantumMeanEstimation: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "Three ways to be given a random variable, and what each estimator assumes",
      body: [
        "Every result on this page depends on how the random variable reaches the algorithm. In the classical model one receives independent samples. In the model of Montanaro’s 2015 paper one receives the procedure A that produces the sample, as a circuit that can be run coherently and inverted; Kothari and O’Donnell call this having the source code, and in their Theorem 1.1 the code consists of a synthesizer together with controlled versions of the value map Y and its inverse. A third model gives only copies of the output state Σₓ √p(x)|x⟩|v(x)⟩. Hamoudi’s 2021 paper proves in Theorem 6.6 that in this third model Ω(n) copies are needed, so there is no quadratic speed-up without the circuit.",
        "Within the circuit model the estimators differ in what they must know in advance. The table below collects the guarantees as stated in the papers opened for this page. The symbol Õ hides logarithmic factors, δ is the allowed failure probability, and for Montanaro’s and Kothari–O’Donnell’s results the base guarantee is a constant success probability that a median of O(log(1/δ)) repetitions boosts.",
      ],
      table: {
        caption: "Quantum mean estimators and their stated guarantees. Sources: Brassard et al. (2000) Theorem 12; Montanaro (2015, revised 2017) Theorems 3, 5 and 6; Hamoudi (2021) Theorems 4.2 and 5.3 and its comparison table; Kothari and O’Donnell (2022) Theorem 1.1.",
        headers: ["Estimator", "Must know in advance", "Guarantee as stated"],
        rows: [
          ["Amplitude estimation, output in [0, 1]", "Nothing beyond the range", "Error 2π√(a(1−a))/M + π²/M² with probability ≥ 8/π² from M Grover iterations"],
          ["Montanaro, Theorem 3", "Output in [0, 1]", "Error C(√μ/t + 1/t²) with probability 1 − δ from O(t log(1/δ)) uses; C a universal constant"],
          ["Montanaro, Theorem 5", "A bound σ on the standard deviation, ε < 4σ", "Error ε with probability ≥ 2/3 from O((σ/ε) log^(3/2)(σ/ε) log log(σ/ε)) uses"],
          ["Montanaro, Theorem 6", "A bound B on Var/μ²", "Relative error ε with failure ≤ 1/4 from O((B/ε) log^(3/2)(B/ε) log log(B/ε)) uses"],
          ["Hamoudi, Theorem 4.2", "Nothing", "Error σ·log(1/δ)/n with probability 1 − δ from O(n log^(3/2) n log log n) experiments, n ≥ log(1/δ)"],
          ["Kothari–O’Donnell, Theorem 1.1", "Nothing", "Error σ/n with probability ≥ 2/3 from O(n) uses of the code"],
        ],
      },
      after: [
        "Two features of the table matter for applications. First, only amplitude estimation comes with explicit constants; every later bound is an O(·) statement, so any concrete query count for those algorithms has to choose constants, as the instantiation later on this page does. Second, the progress from 2015 to 2022 is mostly about removing assumptions and logarithmic factors, not about the exponent, which was already optimal in 2015.",
      ],
    },
    {
      heading: "A tamed St Petersburg payout used for every number below",
      body: [
        "The example is a lottery-like payout chosen for this page. A fair coin game that pays 2^k with probability 2^(−k−1), the St Petersburg game, has infinite mean. Making the payout probabilities fall as 8^(−k) instead keeps the mean and variance finite while leaving a long tail. Concretely, X = 2^k for k = 0, …, 20 with probability proportional to (1/8)^k; the normalising constant is (7/8)/(1 − 8^(−21)), which differs from 7/8 by less than one part in 10^18, so P(X = 2^k) is 7/8 × 8^(−k) to every digit shown.",
        "The closed forms are short. The mean is Σ (7/8)(2/8)^k = (7/8)/(3/4) = 7/6 and the second moment is Σ (7/8)(4/8)^k = 7/4, both up to a truncation error below 10^(−12). So σ² = 7/4 − 49/36 = 0.388889 and σ = 0.623609. The tail contributes (7/6)·4^(−k) to the mean from value 2^k upward, which the check script confirmed for k = 1, 2, 3, 5, 6 and 10. The third and fourth central moments are large: the skewness is 63.6 and the kurtosis is about 1.2 × 10^7, which is what makes the distribution heavy-tailed in practice even though its variance is small.",
      ],
      table: {
        caption: "The payout distribution, computed for this page. The last row combines k = 7 to 20.",
        headers: ["k", "Value 2^k", "Probability", "Contribution to mean", "Contribution to E[X²]", "Running mean"],
        rows: [
          ["0", "1", "0.875", "0.875", "0.875", "0.875000"],
          ["1", "2", "0.109375", "0.21875", "0.4375", "1.093750"],
          ["2", "4", "0.0136719", "0.0546875", "0.21875", "1.148438"],
          ["3", "8", "0.00170898", "0.0136719", "0.109375", "1.162109"],
          ["4", "16", "0.000213623", "0.00341797", "0.0546875", "1.165527"],
          ["5", "32", "2.67 × 10⁻⁵", "0.000854492", "0.0273438", "1.166382"],
          ["6", "64", "3.34 × 10⁻⁶", "0.000213623", "0.0136719", "1.166595"],
          ["7–20", "128 to 1,048,576", "4.77 × 10⁻⁷", "7.12 × 10⁻⁵", "0.0136719", "1.166667"],
        ],
      },
      after: [
        "Each value contributes half as much to E[X²] as the value before it, so the second moment converges but slowly, and the 14 largest values together carry as much of it (0.0137) as the single value 64. A sample of 14,939 draws contains at least one value of 64 or more with probability 5.5%, at least one of 256 or more with probability 0.089%, and one of 1,024 or more with probability 1.4 × 10⁻⁵. Those rare draws are what move a sample mean by more than a few thousandths.",
      ],
    },
    {
      heading: "Classical sample counts for the payout: guarantees against simulation",
      body: [
        "Three classical rules give a sample count for error ε at confidence 1 − δ. Chebyshev’s inequality gives n = σ²/(δε²) for the plain sample mean, valid for any distribution with variance σ². The median of means splits the sample into k groups, averages each, and reports the median; with groups of m = 4σ²/ε², Chebyshev makes each group mean fail with probability at most 1/4, and Hoeffding’s inequality makes the median fail with probability at most exp(−k/8), so k = ⌈8 ln(1/δ)⌉ groups suffice. The normal approximation n = (z σ/ε)² is not a guarantee, but it is what practitioners use. Lugosi and Mendelson’s 2019 survey treats the median of means, trimmed means and Catoni’s estimator as the classical sub-Gaussian estimators for heavy-tailed data.",
      ],
      table: {
        caption: "Classical sample counts for the payout (σ = 0.62361), computed for this page with the formulas in the text.",
        headers: ["Target ε", "δ", "Chebyshev σ²/(δε²)", "Median of means k × m", "Normal approximation", "σ/ε"],
        rows: [
          ["0.1", "0.05", "778", "24 × 156 = 3,744", "150", "6.24"],
          ["0.01", "0.05", "77,778", "24 × 15,556 = 373,344", "14,939", "62.4"],
          ["0.001", "0.05", "7,777,762", "24 × 1,555,553 = 37,333,272", "1,493,898", "624"],
          ["0.01", "10⁻⁶", "3,888,880,545", "111 × 15,556 = 1,726,716", "93,054", "62.4"],
          ["0.001", "10⁻⁶", "388,888,054,425", "111 × 1,555,553 = 172,666,383", "9,305,363", "624"],
        ],
      },
      after: [
        "The table shows the classical trade-off that Hamoudi’s quantum estimator mirrors. At δ = 0.05 the median of means is worse than Chebyshev because of its constants, but at δ = 10⁻⁶ it is 2,252 times better, because its cost grows with log(1/δ) instead of 1/δ.",
        "Simulation shows how conservative the guarantees are for this particular distribution. In 200,000 simulated sample means of 14,939 draws each (NumPy, seed fixed), 4.87% missed ±0.01, close to the nominal 5%, but asymmetrically: 2.79% too high and 2.09% too low, the signature of a right-skewed tail. At Chebyshev’s 77,778 draws the miss rate was 0.011%. The median of means can also mislead on a skewed distribution: with 24 groups of 622 (14,928 draws in total), the median of group means sat on average 0.0017 below the true mean and missed ±0.01 in 9.6% of 200,000 runs, because the median of a skewed group-mean distribution is below its mean when the groups are small.",
      ],
    },
    {
      heading: "Why dividing by the register maximum is the wrong quantum baseline",
      body: [
        "The simplest quantum approach treats X as bounded by its largest possible value V = 2^20 and estimates the probability a = μ/V with amplitude estimation, then multiplies by V. Brassard, Høyer, Mosca and Tapp’s Theorem 12 bounds the error on a by 2π√(a(1−a))/M + π²/M² with probability at least 8/π² ≈ 0.8106. Multiplying by V gives an error on μ of about 2π√(μV)/M, and √(μV) = 1,106 while σ = 0.624, a ratio of 1,774. Solving the bound for M gives the counts below.",
        "Confidence is boosted by repetition. A single run fails with probability at most 1 − 8/π² = 0.1894; the median of r runs fails only if at least (r + 1)/2 runs fail, and an exact binomial calculation gives 7 runs for failure below 0.05 (actual 0.0276), 11 runs for 0.01, 13 runs for 0.0083 and 47 runs for 10⁻⁶.",
      ],
      table: {
        caption: "Naive bounded amplitude estimation on X/2^20 at 95% confidence (7-run median), computed for this page from Brassard et al.’s Theorem 12.",
        headers: ["Target ε on μ", "Required error on a", "Grover iterations per run M", "Next power of two", "Total uses (7 runs)", "Chebyshev classical"],
        rows: [
          ["0.1", "9.54 × 10⁻⁸", "70,954", "131,072", "496,678", "778"],
          ["0.01", "9.54 × 10⁻⁹", "696,436", "1,048,576", "4,875,052", "77,778"],
          ["0.001", "9.54 × 10⁻¹⁰", "6,950,980", "8,388,608", "48,656,860", "7,777,762"],
        ],
      },
      after: [
        "This route loses to plain classical sampling at every target in the table, by a factor of about 6 to 640. The loss is not a quantum effect: it is the cost of using a range bound that is 1.7 million times larger than σ. A circuit that writes X into a 21-bit register has exactly this problem, since the register width is the only range bound the algorithm can know without further analysis. Montanaro’s variance-based algorithm exists to make the cost depend on σ instead.",
      ],
    },
    {
      heading: "Splitting the payout into dyadic bands: an explicit instantiation",
      body: [
        "Montanaro’s Algorithm 3 subtracts one sample, splits the shifted value into negative and positive parts, and feeds each to Algorithm 2, which estimates the bands [0, 1), [1, 2), [2, 4), … up to 2^k with k = ⌈log₂(1/ε)⌉, each rescaled by 2^ℓ into [½, 1). His analysis uses Cauchy–Schwarz to show Σ 2^(ℓ/2)√E[vₗ] ≤ √(2k)‖v‖₂, so the total error is controlled by the second moment, and it discards values above 2^k because they contribute at most ‖v‖₂²/2^k. The paper’s constants are unspecified, so this page builds a concrete version with Brassard et al.’s explicit bound and computes its cost.",
        "Choices made for this instantiation: centre at the median 1 instead of a random sample (as Hamoudi’s estimator does; here P(X = 1) = 0.875, so the sample median is 1 with overwhelming probability), which leaves Y₊ = X − 1 ≥ 0 and an empty negative part; band ℓ holds the single value 2^ℓ − 1; drop bands whose total contribution is below ε/4; give each kept band Mₗ iterations proportional to the square root of its first-order error coefficient cₗ = 2^ℓ·2π√(pₗ(1−pₗ)), which minimises Σ Mₗ for a fixed error budget; and take each band’s median over enough runs that the union bound over bands still gives 95% confidence.",
      ],
      table: {
        caption: "Band-by-band trace for ε = 0.01 at 95% confidence, computed for this page. pₗ is the band’s rescaled mean, E[Y₊·1{band}]/2^ℓ; the error column is 2^ℓ(2π√(pₗ(1−pₗ))/Mₗ + π²/Mₗ²).",
        headers: ["Band ℓ", "Range", "Value of Y₊", "Probability", "Contribution to E[Y₊]", "pₗ", "Iterations Mₗ", "Error bound"],
        rows: [
          ["1", "[1, 2)", "1", "0.109375", "0.109375", "0.0546875", "1,164", "0.002469"],
          ["2", "[2, 4)", "3", "0.0136719", "0.0410156", "0.0102539", "1,096", "0.002343"],
          ["3", "[4, 8)", "7", "0.00170898", "0.0119629", "0.00149536", "960", "0.002109"],
          ["4", "[8, 16)", "15", "0.000213623", "0.00320435", "0.000200272", "822", "0.001964"],
          ["Dropped", "≥ 16", "31 and up", "3.05 × 10⁻⁵", "0.00110881", "not estimated", "0", "0.001109 (bias)"],
        ],
      },
      after: [
        "The four error bounds and the truncation bias add to 0.009994, inside the 0.01 target. With 11 runs per band, each band fails with probability at most 0.00887, so all four succeed together with probability at least 0.9645. The cost is 11 × (1,164 + 1,096 + 960 + 822) = 44,462 Grover iterations, each one use of A and one of A†. The per-band iteration counts are similar, which is the Cauchy–Schwarz point in numbers: the factor 2^ℓ grows while √pₗ shrinks, so every band costs about the same, and the total grows with the number of bands, one source of Montanaro’s logarithmic factors.",
        "The same construction at the other targets gives the totals below. The last two columns put the asymptotic formulas beside it with every hidden constant set to 1, which is a scaling illustration, not a run count.",
      ],
    },
    {
      heading: "Quantum against classical counts for the payout at three targets",
      body: [
        "Putting the pieces together shows where the quantum construction starts to pay. The comparison uses 95% confidence throughout; the quantum counts are worst-case guarantees from explicit bounds, as are the Chebyshev and median-of-means columns, while the normal approximation is a typical-case estimate. Hamoudi’s n is the value for which σ·ln(1/δ)/n equals ε, using the natural logarithm for illustration.",
      ],
      table: {
        caption: "Cost to reach error ε with 95% confidence on the payout, computed for this page. Quantum counts are Grover-iteration uses; classical counts are samples.",
        headers: ["Target ε", "Bands kept", "Explicit band construction", "Naive ÷ 2^20", "Chebyshev", "Normal approx.", "Montanaro formula, constants = 1", "Hamoudi n = σ ln 20/ε"],
        rows: [
          ["0.1", "2 (M = 77, 72; 9 runs)", "1,341", "496,678", "778", "150", "37", "18.7"],
          ["0.01", "4 (11 runs)", "44,462", "4,875,052", "77,778", "14,939", "2,339", "187"],
          ["0.001", "6 (13 runs)", "853,775", "48,656,860", "7,777,762", "1,493,898", "56,716", "1,868"],
        ],
      },
      after: [
        "At ε = 0.1 and 0.01 the explicit quantum construction loses to the normal-approximation count by factors of 8.9 and 3.0, though at 0.01 it already beats Chebyshev. At ε = 0.001 it beats every classical column, by 1.75 against the normal approximation and 9.1 against Chebyshev. The leading terms would improve the ratio by a factor of 10 per decade of ε; here it improves by 3.0 and then 5.2, because the number of bands and of median runs grows, so the crossover with typical classical practice for this distribution sits between ε = 0.01 and ε = 0.001.",
        "The gap between σ/ε = 624 and 853,775 at ε = 0.001 is a factor of about 1,370, made of 2π from the bound, six bands, 13 median runs, and the slack from budgeting with worst-case bounds. Better constants exist: maximum-likelihood and iterative amplitude estimation, covered on the amplitude estimation page, have smaller typical errors than Theorem 12, and Kothari and O’Donnell remove the logarithmic factors. None of the cited papers gives explicit constants for the full unbounded estimator, so a definite quantum-versus-classical crossover for a real application has to be computed per application, as resource-estimation papers do.",
      ],
    },
    {
      heading: "One bounded band run exactly: 512-point amplitude estimation on min(X, 16)/16",
      body: [
        "To see the bounded case in full, take W = min(X, 16)/16, which lies in [1/16, 1] with values 1/16, 1/8, 1/4, 1/2 and 1, the last one carrying all of P(X ≥ 16) = 0.000244. Its mean is a = 0.072876, so 16a = 1.166016, which is below μ by the truncation bias 0.000651. The circuit uses 3 data qubits for the five values, 1 ancilla that the rotation sets to |1⟩ with probability equal to the value, and 9 counting qubits, so M = 512 and the counting register drives 1 + 2 + … + 256 = 511 controlled Grover steps. The Grover operator is Q = −A S₀ A† S_χ as defined by Brassard et al.; its eigenphases are ±θ/π with θ = arcsin√a = 0.273347 rad, and Mθ/π = 44.549, between grid points 44 and 45.",
        "The listing computes the outcome distribution directly: it applies Q repeatedly to the 16-dimensional start state, forms the phase-estimation sum for each outcome y, and reads the probabilities. A separate check with the closed-form phase-estimation formula agreed to 4 × 10⁻¹⁴.",
      ],
      code: {
        caption: "Run on 25 December 2026 with Python 3.13, NumPy 2.5.3. Exact outcome distribution of 512-point amplitude estimation for W = min(X, 16)/16.",
        lines: [
          "import numpy as np",
          "q=(1/8.0)**np.arange(21); q/=q.sum()               # P(X = 2^k), k = 0..20",
          "pk=np.append(q[:4], q[4:].sum())                   # W = min(X,16)/16: 5 values",
          "wv=np.array([1,2,4,8,16])/16.0",
          "amp=np.zeros(8); amp[:5]=np.sqrt(pk)               # 3 data qubits, 5 used states",
          "psi=np.zeros(16); psi[0::2]=amp*np.sqrt(1-np.append(wv,[0,0,0]))",
          "psi[1::2]=amp*np.sqrt(np.append(wv,[0,0,0]))      # ancilla is the last bit",
          "a=np.sum(pk*wv)                                    # target: good-state probability",
          "S_chi=np.diag([1,-1]*8)                            # flip sign when ancilla = 1",
          "R=np.eye(16)-2*np.outer(psi,psi)                   # equals A S0 A† up to sign",
          "Q=-R@S_chi                                         # Brassard et al. Q = -A S0 A† S_chi",
          "M=512; vecs=[psi]",
          "for j in range(M-1): vecs.append(Q@vecs[-1])",
          "V=np.array(vecs)                                   # row j is Q^j |psi>",
          "F=np.exp(-2j*np.pi*np.outer(np.arange(M),np.arange(M))/M)/M",
          "P=np.sum(np.abs(F@V)**2,axis=1)                    # outcome probability for each y",
          "est=np.sin(np.pi*np.arange(M)/M)**2",
          "print(\"a =\",round(a,6),\"  total probability =\",round(P.sum(),12))",
          "err=np.abs(est-a); order=np.argsort(err)",
          "for y in order[:6]: print(y, round(est[y],6), round(est[y]-a,6), round(P[y],4))",
          "print(\"P(|err| <= 2.2e-3):\",round(P[err<=2.2e-3].sum(),4))",
        ],
      },
      after: [
        "Output: a = 0.072876, total probability = 1.0; y = 45 and 467 give 0.074322 (error +0.001446) with probability 0.2429 each; y = 468 and 44 give 0.071136 (error −0.00174) with 0.1644 each; y = 46 and 466 give 0.077573 (error +0.004697) with 0.0235 each; P(|err| ≤ 2.2 × 10⁻³) = 0.8147.",
      ],
    },
    {
      heading: "Reading the 512-point run: typical error, tail error and the bit-variance penalty",
      body: [
        "Merging each outcome y with its mirror 512 − y gives the table. The Theorem 12 bound for these numbers is 2π√(a(1−a))/512 + π²/512² = 0.003228, and the two outcomes inside it carry 0.8147, just above the promised 0.8106.",
      ],
      table: {
        caption: "Outcome distribution of the 512-point run on W (a = 0.072876), computed for this page; probabilities include the mirror outcome.",
        headers: ["y", "Estimate sin²(πy/512)", "Error", "Probability"],
        rows: [
          ["42", "0.064957", "−0.007919", "0.0153"],
          ["43", "0.068014", "−0.004862", "0.0413"],
          ["44", "0.071136", "−0.001740", "0.3289"],
          ["45", "0.074322", "+0.001446", "0.4858"],
          ["46", "0.077573", "+0.004697", "0.0470"],
          ["47", "0.080888", "+0.008012", "0.0165"],
          ["48", "0.084265", "+0.011389", "0.0083"],
        ],
      },
      after: [
        "Summary of the single run: median absolute error 0.00174, 95th percentile 0.0114, 99th percentile 0.0566, probability of an error above 0.01 equal to 0.0653 and above 0.05 equal to 0.0115, and a root-mean-square error of 0.0309, inflated by the slowly decaying tail. The exact median of three runs has median error 0.00145, 95th percentile 0.00174 and probability 0.0063 of exceeding 0.01, and lands inside the Theorem 12 bound with probability 0.9515.",
        "Now the comparison that motivates Montanaro’s paper. Sampling W classically 1,023 times, the same number of uses of A as the run (511 Grover steps use A and A† once each, plus the initial A), gave in 400,000 simulated repetitions a median error of 0.00078, a 95th percentile of 0.00225 and an RMS error of 0.001145, matching σ_W/√1023 with σ_W = 0.03663. Classical sampling wins because amplitude estimation sees only the ancilla bit, whose variance a(1−a) = 0.06757 is 50.3 times the variance of W itself, 0.001342. Setting the Theorem 12 leading term equal to the classical 95% half-width 1.96σ_W/√(2M) gives a crossover near M ≈ 1,035. The quantum gain on a bounded variable therefore depends on how concentrated that variable is, and Montanaro’s centring and banding is the fix: after subtracting a typical value, the remaining bands have small means and their bit variances are within a small factor of the variances that matter.",
      ],
    },
    {
      heading: "Hamoudi’s quantile truncation and Kothari–O’Donnell’s complex phases",
      body: [
        "Hamoudi’s Algorithm 2 (SubGaussEst) needs no σ. It centres at the median η of about 30·log(2/δ) classical samples, splits into Y₊ = (X − η)·1{X ≥ η} and Y₋ = −(X − η)·1{X ≤ η}, and for each part estimates the upper quantile of order p = (log(1/δ)/(6n))² with a quantum routine inspired by Dürr–Høyer minimum finding and by Nayak and Wu’s kth-element algorithm, at a cost of O(log(1/δ)/√p) experiments. It then sets band edges aₗ = (2^ℓ/n)·Q̃ for ℓ = 0, …, log n and estimates each band with an amplitude-estimation-based Bernoulli estimator. The paper notes that a classical algorithm would need about 1/p, that is order n², samples to reach the same quantile, which is where the quadratic gain enters.",
        "On the payout with δ = 0.05 and natural logarithms (an illustration; the paper’s constants are not all explicit), n = 100 gives p = 2.49 × 10⁻⁵. Classically one expects to wait about 40,114 draws to see a value that rare; the quantum quantile cost scales as ln(20)/√p = 600. The quantile of Y₊ at that order is Q(p) = 31, so with ⌈log₂ 100⌉ = 7 the band edges are 0.31, 0.62, 1.24, 2.48, 4.96, 9.92, 19.84 and 39.68. Values of Y₊ above 39.68 have probability 3.8 × 10⁻⁶ and contribute 0.000281, far below the target error σ·ln 20/n = 0.0187. With n = 1,000, p = 2.49 × 10⁻⁷, Q(p) = 127, the top edge is 130.05, the dropped contribution is 1.8 × 10⁻⁵ and the target is 0.00187. The truncation level adapts to the tail without anyone supplying σ.",
        "Kothari and O’Donnell take a different route to the same goal. Their core subroutine, for a variable with E[y²] ≤ 1, uses O(1/ε) uses of the code to distinguish |μ| ≤ ε/2 from ε ≤ |μ| ≤ 2. It alternates a phase rotation e^(iα) with α = −2 arctan y, which maps every real value into (−π, π) without truncation, and a reflection through the mean as in Grover’s diffusion step; phase estimation or a Hadamard test on T = Θ(1/ε) steps reads off an eigenphase near 2|μ|. A coarse estimate, a shift and a binary search then give μ to ±ε, and for unknown σ they estimate the second moment within a factor of 2, choose a truncation level with Hamoudi’s quantile finding, and apply Montanaro’s subtract-a-sample trick. They also state a gate count of O(nS) plus O(n log n (log log n)²) for a code of S gates.",
      ],
    },
    {
      heading: "Lower bounds, the multivariate case, and how to read claims",
      body: [
        "The lower bounds pin the exponent. Montanaro’s paper takes Nayak and Wu’s black-box result that estimating the fraction of marked inputs to error ε needs Ω(1/ε) queries when the fraction is 1/2, a case where the output variance is 1/4, and concludes that his algorithms are optimal in ε, and in σ by rescaling, up to polylogarithmic factors. Hamoudi’s Theorem 6.2 proves, by reduction from quantum search, that error σ·log(1/δ)/n needs Ω(n) quantum experiments for n ≥ 2·log(1/δ), and his Proposition 6.4 gives Ω(σ/(εμ) + 1/√(εμ)) for relative error on Bernoulli variables, against the classical Θ((σ²/(ε²μ²) + 1/(εμ)) log(1/δ)) that he cites. Kothari and O’Donnell state that their O(n) dependence is optimal up to constants and make no optimality claim for the log(1/δ) factor.",
        "For vectors, Cornelissen, Hamoudi and Jerbi’s abstract says that classical univariate estimators extend to d dimensions with at most a logarithmic overhead, that no such extension holds quantumly, that Heinrich ruled out a quantum advantage when the number of samples is smaller than the dimension, and that outside that low-precision regime their estimator beats any classical one. They also show that the phase-oracle input model is strictly weaker for mean estimation than coherent access to the binary value.",
        "Hardware has run only the bounded amplitude-estimation layer. Woerner and Egger’s 2018 Quantum risk analysis abstract reports a Treasury-bill toy model on real IBM hardware and a two-asset portfolio in simulation, with an O(M^(−2/3)) convergence rate for its shortest-depth variant against Monte Carlo’s O(M^(−1/2)). Chakrabarti and co-authors (2021) estimated about 8,000 logical qubits and a T-depth of 54 million for their autocallable and TARF benchmarks, and say an advantage would need the program to run in the order of a second. Questions worth asking of a new claim:",
      ],
      bullets: [
        "Is the count in uses of A, in Grover iterations, or in gates? Only the last says anything about runtime.",
        "Which estimator, and which assumption: a range bound, a variance bound, or none? A range bound far above σ wipes out the gain, as the 2^20 example shows.",
        "Is the classical baseline plain sampling, or the best classical method with variance reduction or quasi-Monte Carlo?",
        "Are the quantum counts worst-case bounds with explicit constants, or leading terms with constants set to 1?",
        "Does the experiment run the multi-band estimator, or a single bounded amplitude estimate on a few qubits?",
      ],
    },
  ],
  refs: [
    { title: "Quantum speedup of Monte Carlo methods", url: "https://arxiv.org/pdf/1504.06987", publisher: "arXiv:1504.06987, A. Montanaro (2015, v3 revised 11 July 2017)", note: "Opened 25 December 2026. Full-text PDF. Checked Theorem 2 (amplitude estimation, success ≥ 8/π²), Theorem 3 and Algorithm 1 for outputs in [0, 1], Algorithm 2 and Lemma 4 (k = ⌈log₂(1/ε)⌉ bands A_{2^(ℓ−1),2^ℓ}/2^ℓ, truncation contribution ‖v‖₂²/2^k, the Cauchy–Schwarz step, uses O((1/ε) log^(3/2)(1/ε) log log(1/ε))), Theorem 5 and Algorithm 3 (subtract one sample, accuracy ε/(32σ) per part, success 2/3, requires ε < 4σ), Theorem 6 (relative variance B, failure ≤ 1/4), the classical Ω(σ²/ε²) baseline and the use of Nayak and Wu’s bound at fraction 1/2." },
    { title: "Quantum Sub-Gaussian Mean Estimator", url: "https://arxiv.org/pdf/2108.12172", publisher: "arXiv:2108.12172, Y. Hamoudi (2021); DOI 10.4230/LIPIcs.ESA.2021.50", note: "Opened 25 December 2026. Full-text PDF. Checked Theorem 4.2 (error σ·log(1/δ)/n, O(n log^(3/2) n log log n) experiments, n ≥ log(1/δ), no prior knowledge of σ), Algorithm 2 (median centring with about 30·log(2/δ) samples, quantile order (log(1/δ)/(6n))², band edges 2^ℓQ̃/n), the quantile routine and its inspiration, Theorems 6.2 and 6.6, Proposition 6.4, and the comparison table of earlier estimators." },
    { title: "Mean estimation when you have the source code; or, quantum Monte Carlo methods", url: "https://arxiv.org/pdf/2208.07544", publisher: "arXiv:2208.07544, R. Kothari and R. O’Donnell (August 2022)", note: "Opened 25 December 2026. Full-text PDF. Checked Theorem 1.1 (error σ/n with probability ≥ 2/3 from O(n) uses, σ unknown), the median boost to O(n log(1/δ)), the gate count O(nS) + O(n log n (log log n)²), the core subroutine with phase −2 arctan y and reflection through the mean, the reductions using Montanaro’s subtract-a-sample trick and Hamoudi’s quantile finding, and that optimality is cited to Hamoudi’s thesis for the n dependence only." },
    { title: "Quantum Chebyshev’s Inequality and Applications", url: "https://arxiv.org/abs/1807.06456", publisher: "arXiv:1807.06456, Y. Hamoudi and F. Magniez (2018); DOI 10.4230/LIPIcs.ICALP.2019.69", note: "Opened 25 December 2026. Abstract page. Checked the relative-error estimate with a sample count linear in the ratio of standard deviation to mean (quadratic classically), the applications to frequency moments in streaming and to counting edges and triangles, and the submission date of 17 July 2018." },
    { title: "The quantum query complexity of approximating the median and related statistics", url: "https://arxiv.org/abs/quant-ph/9804066", publisher: "arXiv quant-ph/9804066, A. Nayak and F. Wu (1998)", note: "Opened 25 December 2026. Abstract page. Checked the Ω(min{1/ε, n}) lower bound for the ε-approximate median, the O((1/ε) log(1/ε) log log(1/ε)) upper bound, that the same polynomial method gives lower bounds for the mean, and the dates 29 April and 15 November 1998." },
    { title: "Near-Optimal Quantum Algorithms for Multivariate Mean Estimation", url: "https://arxiv.org/abs/2111.09787", publisher: "arXiv:2111.09787, A. Cornelissen, Y. Hamoudi and S. Jerbi (2021); DOI 10.1145/3519935.3520045", note: "Opened 25 December 2026. Abstract page. Checked the claim of a first near-optimal estimator in Euclidean norm, Heinrich’s no-advantage result when samples are fewer than the dimension, the two input models with the phase model strictly weaker, and the named applications; the abstract gives no explicit bounds in d and ε." },
    { title: "Quantum Amplitude Amplification and Estimation", url: "https://arxiv.org/pdf/quant-ph/0005055", publisher: "arXiv quant-ph/0005055, G. Brassard, P. Høyer, M. Mosca and A. Tapp (2000)", note: "Opened 25 December 2026. Full-text PDF. Checked Theorem 12 (error 2πk√(a(1−a))/M + k²π²/M², probability at least 8/π² for k = 1, exactly M evaluations of f), the definition Q = −A S₀ A⁻¹ S_χ, and Theorem 13 for counting; these give the explicit constants used in this page’s instantiation." },
    { title: "Mean estimation and regression under heavy-tailed distributions — a survey", url: "https://arxiv.org/abs/1906.04280", publisher: "arXiv:1906.04280, G. Lugosi and S. Mendelson (2019)", note: "Opened 25 December 2026. Abstract page. Checked that the survey covers sub-Gaussian mean estimators for heavy-tailed data in one and several dimensions, centred on median of means and also treating trimmed means and Catoni’s estimator, and the submission date of 10 June 2019." },
    { title: "Quantum Risk Analysis", url: "https://arxiv.org/abs/1806.06893", publisher: "arXiv:1806.06893, S. Woerner and D. J. Egger (2018); DOI 10.1038/s41534-019-0130-6", note: "Opened 25 December 2026. Abstract page. Checked that amplitude estimation is used for value at risk and conditional value at risk, the Treasury-bill toy model on real IBM hardware, the two-asset portfolio in simulation, and the O(M^(−2/3)) rate of the shortest-depth variant against O(M^(−1/2)) for Monte Carlo." },
    { title: "A Threshold for Quantum Advantage in Derivative Pricing", url: "https://arxiv.org/abs/2012.03819", publisher: "arXiv:2012.03819, S. Chakrabarti, R. Krishnakumar, G. Mazzola, N. Stamatopoulos, S. Woerner and W. J. Zeng (2020–2021); Quantum 5, 463 (2021)", note: "Opened 25 December 2026. Abstract page. Checked the estimate of about 8,000 logical qubits and T-depth 54 million for the autocallable and TARF benchmarks, the statement that advantage needs the program to run in the order of a second, and the journal reference Quantum 5, 463." },
  ],
};
