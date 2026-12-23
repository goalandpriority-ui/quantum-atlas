import type { DeepProfile } from "../deepTypes";

export const quantumAmplitudeEstimation: DeepProfile = {
  checkedOn: "December 23, 2026",
  sections: [
    {
      heading: "What Theorem 12 of the 2000 paper guarantees",
      body: [
        "Brassard, Høyer, Mosca and Tapp define the procedure Est_Amp(A, χ, M) in five lines: start two registers in |0⟩, apply the Fourier transform F_M to the first, apply the controlled powers of Q = −A S₀ A⁻¹ S_χ (written Λ_M(Q) in the paper), apply F_M⁻¹ to the first register, measure it to get y, and output ã = sin²(πy/M). On the plane spanned by the good and bad parts of A|0⟩, the paper shows that Q has eigenvalues e^(±2iθ) with sin²θ = a and 0 ≤ θ ≤ π/2, and that A|0⟩ splits into the two eigenvectors with equal weight. That is why the counting register sees two phases, θ/π and 1 − θ/π, and why outcomes y and M − y give the same estimate.",
        "Theorem 12 then states that for any positive integer k the output satisfies |ã − a| ≤ 2πk√(a(1 − a))/M + k²π²/M², with probability at least 8/π² for k = 1 and greater than 1 − 1/(2(k − 1)) for k ≥ 2, and that the algorithm uses exactly M evaluations of the marking function f. Two edge cases are exact: if a = 0 the output is 0 with certainty, and if a = 1 and M is even the output is 1 with certainty. Theorem 13 gives the counting version for t marked items out of N, with error 2πk√(t(N − t))/M + π²k²N/M², which is N times the same bound with a = t/N.",
        "Three features of the statement matter in practice. First, the leading term is proportional to √(a(1 − a)), so the absolute error is smaller for probabilities near 0 or 1, while the error relative to a grows when a is small. Second, the guarantee is only 8/π² ≈ 0.81 for the tight k = 1 bound; for 95% confidence from a single run one needs k around 11, which loosens the bound by the same factor. Third, the cost is counted in evaluations of f, the marking oracle; counted in uses of A and A†, one canonical circuit uses 2M − 1, because each of the M − 1 applications of Q contains A once and A† once, plus the initial A.",
      ],
      bullets: [
        "The paper does not discuss repeating runs and taking a median; that standard trick comes from later work and is tested numerically below.",
        "The error bound is additive. Relative-error versions for small a, as in approximate counting, need M chosen in terms of 1/√a.",
      ],
    },
    {
      heading: "Tracing a = 0.12 through seven counting qubits",
      body: [
        "The example on this page is chosen to differ from the Learning Centre lesson, which works through a = 0.5 with three counting qubits and a = 0.3 with four, and from the amplitude estimation lab guides, which work mainly with a = 0.3. Here a = 0.12 (an illustration, such as a 12% chance of a loss beyond a threshold) and m = 7, so M = 128. The work register is a single qubit and A = Ry(2θ).",
        "Step 1, the angle. θ = arcsin(√0.12) = 0.35374 rad, or 20.27°. A applies Ry(0.70748) and leaves the flag reading 1 with probability 0.12.",
        "Step 2, the Grover operator. With one qubit, S_χ = Z and S₀ = −Z, so Q = −A S₀ A† S_χ = A Z A† Z = Ry(4θ) = Ry(1.41497). This page checked the identity numerically; the eigenvalues of Q are e^(±2iθ), angles ±0.2252π.",
        "Step 3, phase kickback. Counting qubit j controls Q^(2ʲ) = Ry(2ʲ · 1.41497), for j = 0 to 6, a total of 1 + 2 + … + 64 = 127 applications of Q. In the eigenbasis of Q each counting qubit picks up a phase 2π · 2ʲ · φ, with φ = θ/π = 0.112599 for one eigenvector and φ = 0.887401 for the other.",
        "Step 4, the inverse Fourier transform. It concentrates each branch near y = Mφ: 128 × 0.112599 = 14.413 and 128 × 0.887401 = 113.587. Neither is an integer, so each branch spreads over neighbouring outcomes with the phase-estimation weights F(δ) = sin²(Mπδ)/(M² sin²(πδ)), where δ is the distance from y/M to φ. For the nearest grid point, δ = 0.413/128 and F = 0.551; for the second nearest, δ = 0.587/128 and F = 0.272.",
        "Step 5, measurement and estimate. Merging each y with M − y gives the distribution below.",
      ],
      table: {
        caption: "Exact output distribution of canonical amplitude estimation for a = 0.12 and m = 7 (M = 128), computed on 23 December 2026 from the phase-estimation formula and matched by a Qiskit Aer statevector run. Each row merges outcomes y and 128 − y.",
        headers: ["Outcomes y", "Estimate sin²(πy/128)", "Error ã − a", "Probability", "Cumulative"],
        rows: [
          ["14 or 114", "0.11349", "−0.00651", "0.5514", "0.5514"],
          ["15 or 113", "0.12952", "+0.00952", "0.2724", "0.8238"],
          ["13 or 115", "0.09840", "−0.02160", "0.0472", "0.8710"],
          ["16 or 112", "0.14645", "+0.02645", "0.0374", "0.9084"],
          ["12 or 116", "0.08427", "−0.03573", "0.0163", "0.9247"],
          ["17 or 111", "0.16422", "+0.04422", "0.0142", "0.9389"],
          ["11 or 117", "0.07114", "−0.04886", "0.0082", "0.9471"],
          ["18 or 110", "0.18280", "+0.06280", "0.0074", "0.9545"],
          ["10 or 118", "0.05904", "−0.06096", "0.0050", "0.9595"],
          ["19 or 109", "0.20215", "+0.08215", "0.0046", "0.9641"],
          ["all other outcomes", "below 0.059 or above 0.202", "beyond ±0.06", "0.0359", "1.0000"],
        ],
      },
      code: {
        caption: "Canonical amplitude estimation for a = 0.12 with seven counting qubits, exact probabilities from a statevector simulation. Run on 23 December 2026 with Python 3.13, NumPy 2.5.3, Qiskit 2.6.3 and Qiskit Aer 0.18.4.",
        lines: [
          "import numpy as np",
          "from qiskit import QuantumCircuit, transpile",
          "from qiskit.circuit.library import QFTGate",
          "from qiskit_aer import AerSimulator",
          "a, m = 0.12, 7                       # target probability, counting qubits",
          "theta = np.arcsin(np.sqrt(a))        # sin²θ = a",
          "qc = QuantumCircuit(m + 1)           # qubits 0..m-1 count, qubit m is the flag",
          "qc.ry(2 * theta, m)                  # A|0⟩ = √(1−a)|0⟩ + √a|1⟩",
          "for j in range(m):",
          "    qc.h(j)",
          "    qc.cry(4 * theta * 2**j, j, m)   # controlled Q^(2^j), with Q = Ry(4θ)",
          "qc.append(QFTGate(m).inverse(), range(m))",
          "qc.save_probabilities(range(m))",
          "sim = AerSimulator(method='statevector')",
          "p = sim.run(transpile(qc, sim)).result().data()['probabilities']",
          "M = 2**m",
          "est = {}",
          "for y, py in enumerate(p):",
          "    k = min(y, M - y)",
          "    est[k] = est.get(k, 0.0) + py",
          "for k, pk in sorted(est.items(), key=lambda t: -t[1])[:4]:",
          "    print(f'y={k:3d} or {M-k:3d}  estimate {np.sin(np.pi*k/M)**2:.5f}  prob {pk:.4f}')",
          "print('total', round(float(sum(p)), 6))",
        ],
      },
      after: [
        "The run printed four lines, y = 14 or 114 with estimate 0.11349 and probability 0.5514, y = 15 or 113 with 0.12952 and 0.2724, y = 13 or 115 with 0.09840 and 0.0472, y = 16 or 112 with 0.14645 and 0.0374, followed by total 1.0. These match the table to four decimals.",
        "Checking against Theorem 12: for k = 1 the bound is 2π√(0.12 × 0.88)/128 + π²/128² = 0.01595 + 0.00060 = 0.01655. Both nearest estimates fall inside it, so the probability of meeting the bound is 0.8238, just above the guaranteed 8/π² = 0.8106. For k = 2 the bound is 0.0343 and the probability of meeting it is 0.9084 (guarantee above 0.5); for k = 3 it is 0.0533 and 0.9471 (guarantee above 0.75). The theorem is conservative for k ≥ 2 here, as expected for a worst-case statement.",
      ],
    },
    {
      heading: "Typical error against tail error at the same budget",
      body: [
        "The distribution above has a sharp centre and a long tail, and the two halves compare with sampling very differently. The table sets single and repeated canonical runs against classical sampling of A|0⟩ with the same number of uses of A. Classical columns use the exact binomial distribution; the median-of-runs rows use 400,000 simulated repetitions drawn from the exact single-run distribution.",
      ],
      table: {
        caption: "Absolute error |ã − 0.12| at chosen percentiles, computed for this page on 23 December 2026. One canonical run with m = 7 uses A and A† 255 times.",
        headers: ["Method", "Uses of A", "Median error", "95th percentile", "99th percentile", "RMS error"],
        rows: [
          ["Canonical, one run, m = 7", "255", "0.0065", "0.0610", "0.2116", "0.0602"],
          ["Classical sampling", "255", "0.0141", "0.0408", "0.0525", "0.0203"],
          ["Canonical, median of 3 runs", "765", "0.0065", "0.0095", "0.0357", "0.0126"],
          ["Classical sampling", "765", "0.0081", "0.0233", "not computed", "0.0117"],
          ["Canonical, median of 5 runs", "1,275", "0.0065", "0.0095", "0.0216", "0.0081"],
          ["Classical sampling", "1,275", "0.0063", "0.0180", "not computed", "0.0091"],
        ],
      },
      after: [
        "Three readings follow. A single canonical run is more than twice as accurate as sampling in the median, but its 95th percentile is 50% worse and its RMS error three times worse, because about 3% of runs land below 0.05 or above 0.25. Reporting only the RMS error would hide the advantage, and reporting only the median would hide the risk. The median of three runs keeps the centre and cuts the 95th-percentile error from 0.061 to 0.0095, which beats sampling with the same 765 uses of A by a factor of 2.4. The centre itself does not improve with more runs at fixed m: the median error stays at 0.0065 because the estimate is stuck on the grid of sin²(πy/128) values, whose spacing near 0.12 is 0.016. To go below that, M must grow.",
        "The classical RMS errors are the standard error √(0.12 × 0.88/n): 0.0203, 0.0117 and 0.0091 for n = 255, 765 and 1,275. The mean of a single canonical run is 0.12418, a bias of +0.0042, which is why the RMS error of quantum runs should not be read as a standard deviation.",
      ],
    },
    {
      heading: "Oracle calls needed for a target error",
      body: [
        "To compare cost rather than error, the next table fixes a target ε and asks how many uses of A each method needs so that 95% of estimates fall within ε. The canonical rows avoid lucky grid alignment by averaging over a uniform between 0.10 and 0.14 (401 values) and give the smallest m that meets the target. The maximum-likelihood rows use the exponentially growing schedule of Suzuki and colleagues, k = 0, 1, 2, 4, …, 2^(K−1), with 100 shots per depth as in their simulations, and count calls with their formula N_q = Σ N_k(2m_k + 1); the 95th percentile comes from 1,500 simulated estimates at a = 0.12 with a grid-and-refine likelihood maximiser. Classical rows use n = 1.96² · a(1 − a)/ε², checked against the exact binomial at ε = 0.01 (coverage 0.9497).",
      ],
      table: {
        caption: "Uses of A needed for 95% of estimates to lie within ε, for a near 0.12. Computed and simulated for this page on 23 December 2026 with NumPy and SciPy; the last column divides the classical count by the smallest quantum count in the row.",
        headers: ["Target ε", "Classical samples", "Canonical, one run (m)", "Canonical, median of 5 (m)", "MLAE, 100 shots (deepest Q power)", "Classical ÷ best quantum"],
        rows: [
          ["0.02", "1,015", "511 (8)", "635 (6)", "900 (Q²)", "2.0"],
          ["0.01", "4,057", "1,023 (9)", "1,275 (7)", "1,800 (Q⁴)", "4.0"],
          ["0.003", "45,074", "4,095 (11)", "5,115 (9)", "6,800 (Q¹⁶)", "11.0"],
          ["0.001", "405,659", "16,383 (13)", "20,475 (11)", "13,300 (Q³²)", "30.5"],
          ["0.0003", "4,507,312", "32,767 (14)", "40,955 (12)", "51,900 (Q¹²⁸)", "137.6"],
          ["0.0001", "40,565,806", "131,071 (16)", "163,835 (14)", "205,700 (Q⁵¹²)", "309.5"],
        ],
      },
      after: [
        "The ratio in the last column grows roughly tenfold for every factor of ten in precision, the signature of 1/ε against 1/ε². At loose targets the quantum methods barely help: at ε = 0.02 the saving is a factor of two before any overhead. Within the quantum columns no method wins everywhere. Single canonical runs pay for their tail at moderate targets; the median of five pays five times the circuit cost but needs two fewer counting qubits, so its deepest circuit is four times shallower; MLAE needs no counting qubits at all and its deepest circuit, at ε = 0.001, applies Q 32 times, against a largest controlled power Q⁴⁰⁹⁶ (8,191 applications of Q in all) in a single m = 13 canonical circuit.",
        "The doubling schedule makes MLAE costs jump in steps, so its count can sit above or below the canonical count depending on where a target falls. The numbers are for one value of a; for probabilities near 0.5 every column grows by the factor a(1 − a), which is 0.25 instead of 0.1056.",
      ],
    },
    {
      heading: "Phase-estimation-free and low-depth variants",
      body: [
        "The canonical algorithm needs m extra qubits, controlled versions of high powers of Q and a Fourier transform. From 2019 onward, several groups showed that the quadratic scaling does not depend on any of them. All the variants below run only Q^k A|0⟩ and measure the flag, so they differ in how they choose k and how they combine the counts.",
      ],
      table: {
        caption: "Main variants, with the guarantee each source states. Entries summarise the papers listed in the references; the IQAE and Aaronson–Rall rows are from their arXiv abstracts.",
        headers: ["Variant", "Authors, year", "What it drops", "Stated guarantee or result"],
        rows: [
          ["Canonical QAE", "Brassard, Høyer, Mosca, Tapp, 2000", "Nothing: uses m counting qubits, controlled powers of Q and an inverse Fourier transform", "Theorem 12 error bound with probability at least 8/π², exactly M oracle evaluations"],
          ["Maximum-likelihood AE (MLAE)", "Suzuki, Uno, Raymond, Tanaka, Onodera, Yamamoto, 2019", "Counting qubits, controlled Q, Fourier transform", "Fisher information Σ N_k(2m_k + 1)²/(a(1 − a)); error about 1/N_q for the exponential schedule, N_q^(−3/4) for the linear one"],
          ["QFT-free approximate counting", "Aaronson, Rall, 2019", "Fourier transform", "Counting to relative error ε with O((1/ε)√(N/K)) queries using only Grover iterations, with a generalisation to amplitude estimation"],
          ["Iterative AE (IQAE)", "Grinko, Gacon, Zoufal, Woerner, 2019", "Phase estimation", "Quadratic speed-up over Monte Carlo proven up to a double-logarithmic factor; fewer samples than other QPE-free variants in the authors’ empirical study"],
          ["Power law AE and QoPrime AE", "Giurgica-Tiron, Kerenidis, Labib, Prakash, Zeng, 2020", "Part of the depth", "About 1/ε^(1+β) calls with sequential depth 1/ε^(1−β); power law relies on Bernstein–von Mises regularity, QoPrime is rigorous for β = q/k"],
        ],
      },
      after: [
        "MLAE is the simplest to explain. Suzuki and colleagues write the likelihood of the flag counts h_k from N_k shots at depth m_k as a product of binomials with success probability sin²((2m_k + 1)θ) and maximise it over θ. Their Fisher information I(a) = Σ N_k(2m_k + 1)²/(a(1 − a)) explains the speed-up in one line: a shot at depth m costs 2m + 1 calls but contributes (2m + 1)² units of information. With the exponential schedule the total calls N_q grow like N_shot · 2^(K+1) while the information grows like the square of that, giving error about 1/N_q, the Heisenberg scaling. The simulated 95th percentiles in the previous table track 1.96/√I(a) closely: 0.00333 against 0.00316 at K = 4, 0.00086 against 0.00084 at K = 6.",
        "The low-depth family makes the trade-off explicit. With β = 0 one recovers the quantum rate, about 1/ε calls in a circuit of depth about 1/ε; with β = 1 the depth is constant and the calls are 1/ε², plain sampling. For ε = 0.001, β = 0.5 means about 31,600 calls (up to log factors) in circuits about 32 calls deep, against 1,000 calls in a circuit 1,000 deep. The product of calls and depth stays about 1/ε², so on hardware with a hard depth limit the trade-off chooses the best point under that limit rather than escaping it.",
      ],
    },
    {
      heading: "How depolarising noise flattens the error curve",
      body: [
        "Tanaka and colleagues model hardware noise on the Grover circuit as a depolarising channel applied once per Grover step, which turns the flag probability at depth m into P(m) = 1/2 − (1/2) e^(−κm) cos(2(2m + 1)θ). The factor e^(−κm) shrinks the oscillation that carries the information. For their two-qubit runs on ibmq_valencia they fitted κ = 0.067, and for three qubits κ = 0.331. Using that model, this page computed the Cramér–Rao lower bound on the standard deviation of an unbiased MLAE estimate at a = 0.12, assuming κ is known and 100 shots per depth with the exponential schedule.",
      ],
      table: {
        caption: "Cramér–Rao standard deviation for MLAE at a = 0.12 under the depolarising model, against the classical standard error with the same total calls. Computed for this page on 23 December 2026; κ = 0.01 is an illustration, κ = 0.067 is the value Tanaka et al. fitted for their two-qubit runs.",
        headers: ["K", "Deepest k", "Total calls N_q", "Classical √(a(1 − a)/N_q)", "Noiseless bound", "Bound, κ = 0.01", "Bound, κ = 0.067"],
        rows: [
          ["0", "0", "100", "0.033", "0.033", "0.033", "0.033"],
          ["1", "1", "400", "0.016", "0.010", "0.010", "0.011"],
          ["2", "2", "900", "0.011", "0.0055", "0.0060", "0.0080"],
          ["3", "4", "1,800", "0.0077", "0.0030", "0.0054", "0.0078"],
          ["4", "8", "3,500", "0.0055", "0.0016", "0.0022", "0.0045"],
          ["5", "16", "6,800", "0.0039", "0.00084", "0.0010", "0.0025"],
          ["6", "32", "13,300", "0.0028", "0.00043", "0.00059", "0.0022"],
          ["7", "64", "26,200", "0.0020", "0.00022", "0.00058", "0.0022"],
          ["8", "128", "51,900", "0.0014", "0.00011", "0.00052", "0.0022"],
          ["10", "512", "205,700", "0.00072", "0.000027", "0.00044", "0.0022"],
        ],
      },
      after: [
        "With κ = 0.067 the bound improves on sampling for small K but freezes at 0.0022 from K = 6, because circuits beyond about 1/κ ≈ 15 Grover steps add almost no information. Sampling keeps improving as 1/√N_q, and overtakes the noisy quantum estimate at about 26,000 calls. With κ = 0.01 the floor is lower, near 0.0004, and arrives later. The bump at K = 3 is specific to a = 0.12: at depth 4, (2 · 4 + 1)θ = 3.184 rad is close to π, so the noiseless flag probability is only 0.0018, and depolarisation, which pushes probabilities toward 1/2, destroys most of the information in that circuit. Tanaka and colleagues describe the same qualitative picture: near-Heisenberg scaling up to about 10⁴ calls for κ = 0.01 and 10⁵ for κ = 0.001 in their theory figure, then saturation.",
        "The practical rule is that the useful depth of any amplitude estimation variant is set by the error per Grover step, not by the algorithm. Error correction changes κ by orders of magnitude, at the price of slow logical gates, which is where the finance resource estimates below come in.",
      ],
    },
    {
      heading: "Hardware runs from 2018 to 2021 and what they showed",
      body: [
        "Every run below used a few qubits and toy probabilities that a classical computer evaluates exactly. The comparisons that report an “advantage” compare amplitude estimation with direct sampling of the same oracle on the same quantum processor, a test of scaling under noise rather than of speed against classical computers. The values are the authors’ reported values.",
      ],
      table: {
        caption: "Reported hardware runs of amplitude estimation, from the papers listed in the references (opened 23 December 2026).",
        headers: ["Year", "Authors", "Device", "Method and size", "Target", "Reported outcome"],
        rows: [
          ["2018", "Woerner, Egger (IBM Research Zurich)", "IBM Q 5 Yorktown, five qubits", "Canonical QAE with m = 1 to 4 counting qubits, 8,192 shots per circuit", "Two-state Treasury-bill model, p = 0.30", "Most frequent estimate approaches 0.30 as m grows; the authors state it outperforms Monte Carlo at M = 16; numbers shown only in figures"],
          ["2021", "Tanaka, Suzuki, Uno, Raymond, Onodera, Yamamoto", "IBM ibmq_valencia, two and three qubits", "MLAE with k = 0, 1, 2, 4, …, 32, 100 shots per depth, 1,064 repetitions", "a = 0.375 (two qubits), 0.381 (three qubits)", "Two qubits: error about 0.0065 at about 3,500 calls, several points below the classical bound, then saturation (κ = 0.067). Three qubits: κ = 0.331, no advantage"],
          ["2021", "Giurgica-Tiron, Johri, Kerenidis, Nguyen, Pisenti, Prakash, Sosnova, Wright, Zeng", "IonQ next-generation trapped-ion QPU and IonQ cloud QPU", "Four-qubit oracles; MLE with depth 0 to 7, CRT, hybrid and power-law methods; 500 shots per circuit, 50 random inputs", "Squared inner products of random four-dimensional unit vectors", "Next-generation QPU: lowest mean error 0.0138 at depth 6 (13 oracle calls) against about 0.053 for direct sampling, gain held to depth 7 (15 calls, 92 two-qubit gates). Cloud QPU: lowest about 0.048 at depth 1 against about 0.073, gain only to depth 2"],
        ],
      },
      after: [
        "The IonQ paper gives a convenient yardstick for circuit size: at depth t its oracle circuits use 2t + 1 oracle calls and 12t + 8 two-qubit gates, so depth 7 means 92 two-qubit gates in sequence. Its authors call the work a proof-of-concept of the scaling advantage, not practical advantage, and note that past a certain depth extra oracle calls stop helping and then hurt. The Tanaka run at about 3,500 calls corresponds to four depths of the exponential schedule (100 × (1 + 3 + 5 + 9 + 17) = 3,500). All three targets are toy values whose exact answers were known in advance.",
      ],
    },
    {
      heading: "The 2020 derivative-pricing threshold",
      body: [
        "Chakrabarti, Krishnakumar, Mazzola, Stamatopoulos, Woerner and Zeng, from Goldman Sachs and IBM Research Zurich, asked what fault-tolerant hardware would need to price real derivatives faster than a classical engine. They studied two contracts: a basket autocallable with three underlyings, five autocall dates and a knock-in put with 20 barrier dates, and a target accrual redemption forward (TARF) with one underlying and 26 payment dates. They load standard Gaussian random variables with pre-trained Ry and CNOT circuits and then transform them (their re-parameterization method), and use iterative amplitude estimation with confidence level 0.68, to match the one-standard-deviation error of classical Monte Carlo. The target error is 2 × 10⁻³ relative to the payoff range.",
      ],
      table: {
        caption: "Resource estimates reported by Chakrabarti et al. for the re-parameterization method (their Table 1 values, as read on the arXiv full text on 23 December 2026).",
        headers: ["Quantity", "Autocallable", "TARF"],
        rows: [
          ["Logical qubits", "8k", "11.5k"],
          ["T-depth", "5.4 × 10⁷", "8.2 × 10⁷"],
          ["T-count", "1.2 × 10¹⁰", "9.8 × 10⁹"],
        ],
      },
      after: [
        "The paper puts the classical baseline at five to ten seconds for an autocallable priced with at least 40,000 Monte Carlo paths, and sets a target of about one second for the quantum price. To reach it, the authors write, the processor would need to execute T-gates at 10 MHz with a code distance supporting about 10¹⁰ logical operations, while current estimates target logical clock rates around 10 kHz: a gap of a factor of 1,000. They also note that any reduction in T-depth lowers the requirement proportionally, and their re-parameterization approach already cuts the T-count from 1.6 × 10¹¹ for the earlier Riemann-sum loading to 1.2 × 10¹⁰ for the autocallable.",
        "The study is useful because it puts amplitude estimation’s quadratic saving into wall-clock terms. Forty thousand classical paths run in parallel on ordinary hardware in seconds; the quantum version needs far fewer model evaluations but runs them in sequence on gates that are, for now, slow. A future improvement in either loading circuits or logical gate speed moves the threshold; a news item that reports one without the other does not.",
      ],
    },
    {
      heading: "Open questions and how to read claims about it",
      body: [
        "The core question since 2000 has not changed: is there a problem of practical value where a quadratic reduction in model evaluations survives the overheads of loading the model and of error correction? Montanaro’s 2015 result extends the quadratic speed-up from probabilities to means of any bounded-variance randomised subroutine, so the scope is wide; the obstacle is constants, not generality.",
      ],
      bullets: [
        "Ask which error metric is reported. The canonical algorithm’s median, 95th percentile and RMS error can tell opposite stories, as the a = 0.12 table shows.",
        "Ask what the baseline is. “Better than sampling” on a quantum device compares with sampling the same noisy circuit, not with a classical computer.",
        "Ask how calls are counted: evaluations of the marking function (the Brassard et al. convention), uses of A and A† (the MLAE convention, 2m + 1 per shot), or circuit runs.",
        "Ask about depth. A claimed precision implies a longest coherent sequence of roughly 1/ε calls for the full speed-up; compare that with the depth the device can sustain, using the noise table above.",
        "Ask about loading. For finance, the circuit A dominates the cost, with T-counts near 10¹⁰ in the 2020 estimate.",
        "Open research directions named in the papers on this page include rigorous guarantees for power-law schedules, noise-aware likelihoods that fit κ and a together, and cheaper state preparation.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Amplitude Amplification and Estimation", url: "https://arxiv.org/pdf/quant-ph/0005055", publisher: "arXiv quant-ph/0005055, G. Brassard, P. Høyer, M. Mosca, A. Tapp (2000)", note: "Opened 23 December 2026. Full-text PDF. Checked the five steps of Est_Amp and the output sin²(πy/M), Q = −A S₀ A⁻¹ S_χ, the eigenvalues e^(±2iθ) with sin²θ = a, Theorem 12 (bound 2πk√(a(1−a))/M + k²π²/M², probability at least 8/π² for k = 1 and above 1 − 1/(2(k−1)) for k ≥ 2, exactly M evaluations of f), the exact cases a = 0 and a = 1 with M even, Theorem 13 for counting, the v1 date of 15 May 2000, and that the paper does not discuss median boosting." },
    { title: "Amplitude estimation without phase estimation", url: "https://arxiv.org/pdf/1904.10246", publisher: "arXiv:1904.10246, Y. Suzuki, S. Uno, R. Raymond, T. Tanaka, T. Onodera, N. Yamamoto (2019)", note: "Opened 23 December 2026. Full-text PDF. Checked the circuits Q^(m_k) A|0⟩, the linear and exponential schedules (m_k = 2^(k−1)), N_q = Σ N_k(2m_k + 1), N_shot = 100 in the main simulations, the Fisher information Σ N_k(2m_k + 1)²/(a(1−a)), the Cramér–Rao inequality, the scalings N_q⁻¹ (exponential) and N_q^(−3/4) (linear), the affiliations and the DOI 10.1007/s11128-019-2565-2." },
    { title: "Iterative Quantum Amplitude Estimation", url: "https://arxiv.org/abs/1912.05559", publisher: "arXiv:1912.05559, D. Grinko, J. Gacon, C. Zoufal, S. Woerner (2019)", note: "Opened 23 December 2026. Abstract page. Checked that IQAE uses only Grover’s algorithm without phase estimation, the proven quadratic speed-up up to a double-logarithmic factor, the empirical comparison showing fewer samples than other QPE-free variants, the submission date of 11 December 2019 and the DOI 10.1038/s41534-021-00379-1." },
    { title: "Quantum Approximate Counting, Simplified", url: "https://arxiv.org/abs/1908.10846", publisher: "arXiv:1908.10846, S. Aaronson, P. Rall (2019)", note: "Opened 23 December 2026. Abstract page. Checked the query count O((1/ε)√(N/K)) for estimating K marked items out of N to relative error ε using only Grover iterations, that it matches the earlier Brassard–Høyer–Mosca–Tapp complexity, and that the abstract states a generalisation to QFT-free amplitude estimation; the abstract gives no scaling for that generalisation." },
    { title: "Low depth algorithms for quantum amplitude estimation", url: "https://arxiv.org/abs/2012.03348", publisher: "arXiv:2012.03348, T. Giurgica-Tiron, I. Kerenidis, F. Labib, A. Prakash, W. Zeng (2020), DOI 10.22331/q-2022-06-27-745", note: "Opened 23 December 2026. Abstract page. Checked the trade-off of about 1/ε^(1+β) oracle calls with sequential depth 1/ε^(1−β) for β in (0, 1], the product 1/ε², the two algorithms (power law AE with Bernstein–von Mises regularity, QoPrime AE using the Chinese remainder theorem for β = q/k) and that β interpolates between classical (β = 1) and standard quantum (β = 0)." },
    { title: "A Threshold for Quantum Advantage in Derivative Pricing", url: "https://arxiv.org/pdf/2012.03819", publisher: "arXiv:2012.03819, S. Chakrabarti, R. Krishnakumar, G. Mazzola, N. Stamatopoulos, S. Woerner, W. J. Zeng (2020), Quantum (accepted 2021)", note: "Opened 23 December 2026. Full-text PDF. Checked Table 1 (8k and 11.5k logical qubits, T-depth 5.4 × 10⁷ and 8.2 × 10⁷, T-count 1.2 × 10¹⁰ and 9.8 × 10⁹), the target error 2 × 10⁻³, the two contracts, the use of IQAE at confidence 0.68, the one-second target with T-gates at 10 MHz, current logical clock estimates around 10 kHz, the classical baseline of five to ten seconds with at least 40,000 paths, and the Riemann-sum T-count of 1.6 × 10¹¹." },
    { title: "Quantum speedup of Monte Carlo methods", url: "https://arxiv.org/abs/1504.06987", publisher: "arXiv:1504.06987, A. Montanaro (2015)", note: "Opened 23 December 2026. Abstract page. Checked that the algorithm estimates the expected output of any randomised or quantum subroutine with bounded variance with a near-quadratic speed-up over the best possible classical algorithm, and the applications to partition functions and total variation distance." },
    { title: "Quantum Risk Analysis", url: "https://arxiv.org/pdf/1806.06893", publisher: "arXiv:1806.06893, S. Woerner, D. J. Egger (2018), IBM Research Zurich", note: "Opened 23 December 2026. Full-text PDF. Checked the device (IBM Q 5 Yorktown, five qubits), the two-state Treasury-bill model with p = 30%, the runs with m = 1 to 4 evaluation qubits and 8,192 shots, that results appear only as bar charts, and the authors’ statement that the algorithm outperforms Monte Carlo at M = 16." },
    { title: "Amplitude estimation via maximum likelihood on noisy quantum computer", url: "https://arxiv.org/pdf/2006.16223", publisher: "arXiv:2006.16223, T. Tanaka, Y. Suzuki, S. Uno, R. Raymond, T. Onodera, N. Yamamoto (2020; accepted 2021)", note: "Opened 23 December 2026. Full-text PDF. Checked the device ibmq_valencia, the targets a = 0.375 and 0.381, the schedule m_k = 0, 1, 2, 4, 8, 16, 32 with N_k = 100 and 1,064 repetitions, the error of about 0.65 × 10⁻² at N_q ≈ 3.5 × 10³, the depolarising model P(m) = 1/2 − (1/2)e^(−κm)cos(2(2m+1)θ), the fitted κ = 0.067 and 0.331, and the conclusions on advantage and saturation." },
    { title: "Low depth amplitude estimation on a trapped ion quantum computer", url: "https://arxiv.org/pdf/2109.09685", publisher: "arXiv:2109.09685, T. Giurgica-Tiron, S. Johri, I. Kerenidis, J. Nguyen, N. Pisenti, A. Prakash, K. Sosnova, K. Wright, W. Zeng (2021)", note: "Opened 23 December 2026. Full-text PDF. Checked the four-qubit inner-product oracles, 50 random inputs and 500 shots, the 2t + 1 oracle calls and 12t + 8 two-qubit gates at depth t, the lowest mean errors (0.0138 at depth 6 on the next-generation QPU against about 0.053 for sampling; about 0.048 against 0.073 on the cloud QPU), the depth limits of 7 and 2, and the authors’ description as a proof-of-concept of scaling, not practical advantage." },
  ],
};
