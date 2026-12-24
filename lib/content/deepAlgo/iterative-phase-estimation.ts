import type { DeepProfile } from "../deepTypes";

export const iterativePhaseEstimation: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "What Kitaev and Griffiths–Niu each contributed in November 1995",
      body: [
        "Two arXiv postings thirteen days apart supply the two halves of single-ancilla phase estimation. Robert Griffiths and Chi-Sheng Niu posted Semiclassical Fourier Transform for Quantum Computation on 7 November 1995 (Physical Review Letters 76, 3228, 1996). Their point was about the last step of Shor’s algorithm: the Fourier transform before the final measurement can be performed semiclassically. One qubit is measured, the classical outcome decides how the next qubit is rotated before it is measured, and so on. The controlled two-qubit phase gates of the quantum Fourier transform become fewer one-qubit gates switched by classical signals.",
        "Alexei Kitaev posted Quantum measurements and the Abelian Stabilizer Problem on 20 November 1995. The full text defines a measurement built from one extra bit: a Hadamard-type gate on that bit, the controlled-U, and the Hadamard again. For an eigenvector with phase φ the extra bit reads 0 with probability ½(1 + cos 2πφ) and 1 with probability ½(1 − cos 2πφ). Replacing U by iU turns the cosine into a sine, and the two together fix φ. Kitaev then applies the same measurement to the powers U^(2ʲ). His Lemma 9 counts repetitions: s fresh runs give a frequency within δ of the true probability except with probability at most 2e^(−c(δ)s), so s = O(log(1/ε)) runs per power suffice. Lemma 10 localises each 2ʲφ mod 1 to one of eight overlapping intervals of width ¼ and assembles φ to precision 2^(−l−2) with total error at most ε, using the controlled operation O(l log(l/ε)) times.",
        "Kitaev’s version needs no feedback at all; every run is a fixed circuit and only the classical post-processing is clever. The bit-by-bit version that most textbooks and software packages now call iterative phase estimation takes the single control qubit from Kitaev and the measure-then-rotate structure from Griffiths and Niu. With ideal gates each round becomes almost deterministic once the earlier digits are subtracted, so one run per power is often enough; the price is that a wrong early digit corrupts every later correction, which Kitaev’s non-adaptive scheme avoids.",
      ],
    },
    {
      heading: "Feedback angle and success probability in Dobšíček’s 2007 analysis",
      body: [
        "Dobšíček, Johansson, Shumeiko and Wendin (arXiv quant-ph/0610214, Physical Review A 76, 030306, 2007) wrote the bit-by-bit algorithm in the form used on this page. The eigenphase is e^(i2πφ). The loop runs k = m, m − 1, …, 1, so the least significant digit is found first. Round k applies controlled-U^(2^(k−1)), then a Z rotation by ω_k = −2π(0.0φ_(k+1)φ_(k+2)…φ_m) with ω_m = 0, then the final single-qubit gate and measurement. For an exact m-bit phase the paper states that all m digits come out deterministically.",
        "For other phases they write φ = φ̃ + δ2^(−m) with 0 ≤ δ < 1, where φ̃ is the m-bit truncation. Round k is then correct with probability P_k = cos²(π2^(k−m−1)δ), and the whole pass returns φ̃ with probability P(δ) = sin²(πδ) / [2^(2m) sin²(π2^(−m)δ)], their Eq. 1. This is the same expression as for the textbook circuit. At δ = ½ it tends to 4/π² ≈ 0.405 as m grows, and accepting either neighbour of φ raises the guaranteed success to 8/π² ≈ 0.811, independent of m.",
        "The formula shows where the risk sits. For the first round (k = m) the cosine argument is πδ/2, the largest of all; each later round halves it. So nearly all of the failure probability belongs to the deepest controlled power, which is also the round most exposed to decoherence. The paper uses this to argue that repeating rounds and taking majority votes costs only O(log²(1/ε)) extra measurements, independent of m, because the needed repetitions fall off quickly as k decreases. Their Eq. 4 gives the number of repetitions per digit as N_k = (1/8)[erf⁻¹(1 − 2ε/m) / (P′_k − ½)]².",
        "Their noise model adds normally distributed rotation errors and dephasing at rate Γ_φ. The per-digit probability becomes P′_k = ½[1 + e^(−Δ_x² − |α|2^kΓ_φ/λ) cos(π2^(k−m)δ)], and the authors conclude that the algorithm is rather robust against rotation errors but much more sensitive to dephasing. For 0.01 < Γ_φ/λ < 0.1 and error below 0.05 they report that 5 to 8 binary digits can be extracted with fewer than 10⁴ measurements. These are the authors’ model results for a proposed superconducting benchmark, not measured data.",
      ],
    },
    {
      heading: "φ = 2/7 in six rounds: the feedback trace",
      body: [
        "The phase 2/7 has the repeating binary expansion 0.010 010 010…, so no finite number of rounds represents it exactly. With m = 6 the best estimate is 18/64 = 0.010010₂ = 0.28125, and δ = 64 × 2/7 − 18 = 2/7. The table follows the most likely path. The third column is the phase kicked back by the controlled power, in turns; the fourth is the feedback fraction 0.0b_(k+1)…b_m subtracted by ω_k; the fifth is what remains. Outcome 0 has probability ½(1 + cos 2π × residual).",
      ],
      table: {
        caption: "Iterative phase estimation of φ = 2/7 with six rounds, ideal gates (computed with NumPy 2.5.3 on 24 December 2026)",
        headers: ["Round k", "Controlled power", "2^(k−1)φ mod 1", "Feedback subtracted", "Residual (turns)", "P(outcome 0)", "Digit read", "P(that digit)"],
        rows: [
          ["6", "U³²", "0.142857 (1/7)", "0", "0.142857", "0.8117", "0", "0.8117"],
          ["5", "U¹⁶", "0.571429 (4/7)", "0.0 (b₆ = 0)", "0.571429", "0.0495", "1", "0.9505"],
          ["4", "U⁸", "0.285714 (2/7)", "0.25", "0.035714", "0.9875", "0", "0.9875"],
          ["3", "U⁴", "0.142857 (1/7)", "0.125", "0.017857", "0.9969", "0", "0.9969"],
          ["2", "U²", "0.571429 (4/7)", "0.0625", "0.508929", "0.0008", "1", "0.9992"],
          ["1", "U¹", "0.285714 (2/7)", "0.28125", "0.004464", "0.9998", "0", "0.9998"],
        ],
      },
      after: [
        "Read upwards, the digits give 0.010010₂ = 18/64. The product of the last column is 0.758737, and evaluating Dobšíček and co-authors’ Eq. 1 at m = 6 and δ = 2/7 gives the same 0.758737. Round 6 alone accounts for most of the loss: 1 − 0.8117 = 0.1883 of the 0.2413 total failure probability.",
        "Because the expansion of 2/7 repeats every three digits, 2^m × 2/7 always has fractional part 2/7 when m is a multiple of 3. So twelve rounds give the same success probability, 0.7587, for the 12-bit value 1170/4096, with 4,095 controlled-U applications and a rounding error of 4.4 × 10⁻⁴ rad. The worked example on this page’s parent Quantum Phase Estimation page uses a decimal phase on four counting qubits; this trace instead shows the feedback values round by round, which the full-register circuit never exposes.",
      ],
    },
    {
      heading: "When the first round goes wrong: the 19/64 branch and majority voting",
      body: [
        "With probability 0.1883 round 6 reads 1 instead of 0. Every later feedback angle then carries a wrong last digit. Following the most likely outcome from that point: round 5 subtracts 0.25 and leaves a residual of 0.3214 turns, reading 1 with probability 0.7169; round 4 subtracts 0.375, leaves 0.9107 and reads 0 with probability 0.9234; round 3 subtracts 0.1875, leaves 0.9554, reads 0 (0.9805); round 2 subtracts 0.09375, leaves 0.4777, reads 1 (0.9951); round 1 subtracts 0.296875, leaves 0.9888, reads 0 (0.9988). The output is 0.010011₂ = 19/64 = 0.296875.",
        "So a wrong first digit does not produce garbage. The later rounds correct the higher digits around the wrong last one, and the result lands on the neighbouring value. Enumerating all 64 outcomes gives P(19/64) = 0.1214 and P(17/64) = 0.0375, and the three values 17/64 to 19/64 together hold 0.9177 of the probability. This is the same distribution as the textbook circuit; the largest difference between the two computed distributions is 3.3 × 10⁻¹⁶.",
        "If the next-nearest value is not good enough, the cheapest fix is to repeat the deepest round and take a majority vote before moving on. Each extra repetition of round 6 costs 32 more controlled-U applications. The table assumes ideal gates and independent repetitions with single-run success 0.8117.",
      ],
      table: {
        caption: "Majority vote on round 6 for φ = 2/7 (binomial probabilities computed on 24 December 2026)",
        headers: ["Repetitions of round 6", "P(majority gives b₆ = 0)", "Extra controlled-U uses", "Total uses for six digits"],
        rows: [
          ["1", "0.8117", "0", "63"],
          ["3", "0.9070", "64", "127"],
          ["5", "0.9507", "128", "191"],
          ["9", "0.9849", "256", "319"],
          ["15", "0.9972", "448", "511"],
        ],
      },
      after: [
        "Repeating every round five times would cost 315 uses; repeating only round 6 five times costs 191 and already captures most of the gain, because rounds 5 to 1 each succeed with probability above 0.95. This is the pattern behind the O(log²(1/ε)) count in the 2007 paper: spend repetitions where δ is still undivided.",
      ],
    },
    {
      heading: "Depolarizing noise per controlled-U, round by round",
      body: [
        "To see how noise interacts with the schedule, this page uses a simple model chosen for illustration: after every application of controlled-U, the control qubit is replaced by the maximally mixed state with probability p. The off-diagonal term that carries the phase then shrinks by a factor (1 − p) per use, so round k keeps a contrast c_k = (1 − p)^(2^(k−1)) and reads 0 with probability ½(1 + c_k cos 2π × residual). Measurement and reset are taken as perfect. The probabilities below come from enumerating all branches with feedback for φ = 2/7.",
      ],
      table: {
        caption: "Six-round iterative phase estimation of φ = 2/7 under an illustrative depolarizing rate p per controlled-U (computed with NumPy 2.5.3 on 24 December 2026)",
        headers: ["p per controlled-U", "Round-6 contrast (1 − p)³²", "P(round 6 correct)", "P(output 18/64)", "P(output 17/64 to 19/64)"],
        rows: [
          ["0", "1", "0.8117", "0.7587", "0.9177"],
          ["0.001", "0.9685", "0.8019", "0.7384", "0.9044"],
          ["0.01", "0.7250", "0.7260", "0.5860", "0.8005"],
          ["0.03", "0.3773", "0.6176", "0.3798", "0.6395"],
        ],
      },
      after: [
        "At p = 0.01 the contrasts for rounds 6 down to 1 are 0.725, 0.852, 0.923, 0.961, 0.980 and 0.990, and the per-round chances of the right digit along the true path are 0.726, 0.884, 0.950, 0.977, 0.989 and 0.995. The damage is concentrated where the ideal algorithm was already weakest.",
        "Pushing to more digits makes this worse quickly, because the first round’s power doubles with every extra digit. For twelve rounds at p = 0.001, the first round uses U²⁰⁴⁸ and keeps a contrast of 0.129. The chance of the best 12-bit value falls from 0.7587 to 0.2208, the chance of landing within one step falls from 0.9175 to 0.4669, and 4.2% of outcomes are more than 0.1 rad off. At p = 0.01 the best value has probability 0.0244 and 23% of outcomes are more than 0.1 rad off. In this model, the useful number of digits is set roughly by keeping 2^(m−1)p well below 1, which matches the qualitative conclusion of the 2007 paper that dephasing during the long controlled evolutions is the limit.",
      ],
    },
    {
      heading: "A Bayesian run on φ = 2/7: prior, design rule and posterior widths",
      body: [
        "Bayesian single-ancilla estimation uses the same circuit with two free settings per run: the number M of controlled-U applications and a phase offset θ applied to the control before the final Hadamard. Writing Φ = 2πφ in radians, outcome 0 has probability ½(1 + cos(M(Φ − θ))). Wiebe and Granade’s rejection-filtering paper uses this likelihood (their noiseless formula is written with φ + θ, which is only a sign convention for θ), chooses M = ⌈1.25/σ⌉ where σ is the current posterior standard deviation, and draws θ at random from the current posterior. Under decoherence they cap M at the coherence time and multiply the cosine term by e^(−M/T₂).",
        "This page’s simulation keeps their design rule but computes the posterior exactly on a grid of 2¹⁸ points over [0, 2π) instead of by rejection sampling. Prior: uniform on [0, 2π), so σ starts at π/√3 ≈ 1.81 rad and the first run uses M = 1. True value: Φ = 2π × 2/7 = 1.79520 rad. Each run of 50 rounds was repeated with 40 random seeds; the table reports medians across seeds, plus the 90th percentile of the error and the number of runs that ended more than 0.1 rad from the truth. No restart rule was used.",
      ],
      table: {
        caption: "Exact-grid Bayesian phase estimation of Φ = 2π × 2/7 with M = ⌈1.25/σ⌉, θ drawn from the posterior, ideal gates, 40 seeded runs (computed with NumPy 2.5.3 on 24 December 2026)",
        headers: ["After round", "Median M in that round", "Median total U uses T", "Median posterior σ (rad)", "Median error (rad)", "90th percentile error (rad)", "Runs off by > 0.1 rad"],
        rows: [
          ["10", "4", "24", "0.325", "0.102", "0.359", "20 of 40"],
          ["20", "7", "87", "0.159", "0.0363", "0.200", "9 of 40"],
          ["30", "30", "312", "0.0339", "0.0189", "0.157", "7 of 40"],
          ["40", "96", "1,234", "0.0102", "0.00292", "0.0724", "4 of 40"],
          ["50", "310", "4,283", "0.00318", "0.000708", "0.0709", "3 of 40"],
        ],
      },
      after: [
        "Two things stand out. First, the median product σ × T settles near 11 (11.05 after 50 rounds), so the posterior width falls as about 11 divided by the total number of U applications: Heisenberg scaling with a constant that this simple design achieves. Second, the tail is heavy. Three runs out of 40 had locked onto a wrong value by round 50, with a posterior that was narrow but in the wrong place, which is why the 90th-percentile error stays near 0.07 rad while the median keeps falling. Wiebe and Granade report the same behaviour and a fix: in their Appendix A, a restart test (a short run with M = 0.1/σ, rejecting the posterior if it gives outcome 1) brings the mean error down from 0.0513 rad to 1.08 × 10⁻⁶ rad.",
        "Adding the depolarizing model of the previous section (contrast (1 − p)^M, known to the estimator) changes the picture. At p = 0.001 the median after 50 rounds is σ = 6.2 × 10⁻³ rad with T = 3,286 and a median error of 2.3 × 10⁻³ rad; the cap of M ≤ 1,000 never engaged. At p = 0.01 with M capped at 100, the median is σ = 2.7 × 10⁻² rad with T = 734 and a median error of 7.6 × 10⁻³ rad, and 6 of 40 runs ended more than 0.1 rad off.",
        "Against the bit-by-bit method at a similar budget the comparison is mixed. Without noise, twelve rounds of iterative estimation (4,095 uses, 12 measurements) give a median error of 4.4 × 10⁻⁴ rad and only 0.19% of outcomes beyond 0.1 rad, better than this unrestarted Bayesian run with 50 measurements. At p = 0.01 the twelve-round method has a median error of 2.6 × 10⁻² rad and 23% of outcomes beyond 0.1 rad, while the Bayesian run reaches 7.6 × 10⁻³ rad and 15%. The Bayesian advantage in this model is noise tolerance, not raw speed.",
      ],
    },
    {
      heading: "Kitaev, ITPE, fast, robust and rejection-filtering schedules side by side",
      body: [
        "All of the methods below use one control qubit and the same Hadamard-test circuit. They differ in which powers are run, whether the next setting depends on earlier outcomes, and what guarantee is proved. Svore, Hastings and Freedman (arXiv:1304.0741, 2013) give a useful review of Kitaev’s method: each multiple 2^(j−1) is measured s times in both cosine and sine form, s grows logarithmically in m, so the total is O(m log m) measurements, with post-processing of size O(m) and depth O(log m). In their simulations of Kitaev’s algorithm with word lengths 1,000 and 10,000, s did not need to exceed 64.",
      ],
      table: {
        caption: "Single-ancilla phase estimation schedules and what each source states (statements as reported by the authors)",
        headers: ["Method", "Source", "Adaptive?", "Experiments or cost", "Noise handling as stated"],
        rows: [
          ["Kitaev’s eigenvalue measurement", "Kitaev 1995, Lemma 10", "No", "O(l log(l/ε)) uses for precision 2^(−l−2), error ε", "Statistical: repetitions per power"],
          ["Bit-by-bit with feedback (IPEA)", "Dobšíček et al. 2007", "Yes, one feedback angle per round", "m measurements; O(log²(1/ε)) extra for majority voting", "Robust to rotation errors, sensitive to dephasing"],
          ["Information-theory PE (random multiples)", "Svore, Hastings, Freedman 2013", "No", "O(log t) measurements, optimal up to constants", "Error probability at most t·c^s; classical post-processing exponential in the bits"],
          ["Fast phase estimation (sparse multiples)", "Svore, Hastings, Freedman 2013", "Multi-round bootstrapping", "O(m log* m) measurements; log* m at most 5 in practice", "Not the focus"],
          ["Robust phase estimation (RPE)", "Kimmel, Low, Yoder 2015", "No", "Lengths 1, 2, 4, …, 2^(K−1); M_j = α(K − j) + β runs each", "Heisenberg scaling kept if each error is below 1/√8 ≈ 0.354"],
          ["Rejection-filtering PE (RFPE)", "Wiebe, Granade 2015", "Yes, M = ⌈1.25/σ⌉, θ from prior", "Median error about e^(−0.17N); about 150 experiments for 32 bits (median)", "T₂ cap on M; restarts; λ ≈ 0.17e^(−3.1γ) under unmodelled depolarizing noise"],
        ],
      },
      after: [
        "Robust phase estimation is the one with a non-adaptive guarantee, so it is worth a concrete schedule. Kimmel, Low and Yoder prove, for error-free experiments, σ²(Â) ≤ (π²/4^K)[1 + p_max(β)(3 + 16/(2^α − 4))] with p_max(β) = 1/(√(2πβ) 2^β) and total time T < 2^(K+1)(α + β). With α = 3 and β = 1 this evaluates to σT < 12.38π, matching the 12.4π they state; their refined analysis with α = 5/2 and β = ½ gives 10.7π. For K = 6 generations at α = 3, β = 1, the run counts for lengths 1, 2, 4, 8, 16 and 32 are 16, 13, 10, 7, 4 and 1 (each for both the cosine and the sine experiment), T = 2 × Σ 2^(j−1)M_j = 468 below the bound of 512, and the guaranteed standard deviation is at most 12.38π/468 ≈ 0.083 rad. Unlike the bit-by-bit method, RPE spends most of its runs on the shortest sequences, where noise is smallest.",
        "Wiebe and Granade also compare against Kitaev’s method with s = 10 repetitions: after 150 experiments Kitaev’s median error is about ten million times larger than RFPE’s in their simulation. They also stress memory: samples are processed one at a time, which they say can cut memory by a factor of 1,000 or more, enough for an FPGA controller.",
      ],
    },
    {
      heading: "Single-ancilla runs on hardware, 2016 to 2021",
      body: [
        "The site’s Quantum Phase Estimation page covers the 2007 photonic Heisenberg-limit experiment and the 2010 photonic hydrogen run. The three experiments below are the ones whose single-ancilla schedule is their main point. Every number is the authors’ reported value.",
      ],
      table: {
        caption: "Published single-ancilla phase estimation experiments (authors’ reported values; papers opened 24 December 2026)",
        headers: ["Year and team", "Platform", "Method", "Qubits used", "Reported result", "Caveat stated or visible in the paper"],
        rows: [
          ["2016, O’Malley, Babbush et al. (Google), Physical Review X 6, 031007", "Xmon superconducting transmons", "Modified Kitaev iterative PE; each bit by majority vote over 1,000 repetitions", "1 ancilla + 2 system", "H₂ dissociation-energy error (1 ± 1) × 10⁻² hartree, against VQE’s (8 ± 5) × 10⁻⁴ and the 1.6 × 10⁻³ chemical-accuracy line", "One Trotter step, which the authors say is not enough for chemical accuracy; at least 51 single-qubit and 14 CZ-type gates per sequence"],
          ["2017, Paesani et al. (Bristol, Microsoft), Physical Review Letters 118, 100503", "Reconfigurable silicon photonic chip", "RFPE with 1,000 particles, compared with IPEA", "Two path-encoded qubits with controlled unitaries", "Phase error 2.4 × 10⁻⁴ rad within 50 experiments; H₂ energies with average error 0.72 kcal/mol over a bond-length scan", "Single-shot outcomes made by majority vote over about 2,000 photon counts per setting"],
          ["2021, Córcoles et al. (IBM), Physical Review Letters 127, 100501", "14-qubit transmon processor, 2 qubits used", "IPE as a dynamic circuit versus Kitaev’s non-adaptive QPE", "1 pointer + 1 system", "Up to 10 bits on 600 random phases; IPE gave lower errors below about 100 resources, comparable above", "Advantage depends on noise and latency; measure-and-reset cycle about 1.4 μs"],
        ],
      },
      after: [
        "The Google paper is candid that its phase estimation run lost to the variational method on the same chip, and locates the problem in long coherent sequences and the single Trotter step rather than in the estimator; the measured energies matched a simulation of the same circuit. The Bristol paper adds a noise study: in its study of gate phase noise up to 0.55 rad, iterative estimation became unreliable from a noise level of 0.05 rad, while the Bayesian method was substantially affected only above about 0.3 rad. The authors attribute this to RFPE not making hard decisions about bits, since each experiment informs all of them. The IBM paper gives the cleanest hardware comparison of adaptive and non-adaptive schedules on the same qubits, with an estimated CNOT error of about 1.55 × 10⁻² and reset error near 0.01.",
        "What none of them shows is a computation beyond classical reach. Each system register held one or two qubits, and the eigenvalues were known in advance or computable by hand.",
      ],
    },
    {
      heading: "Checking the six-round trace with a Qiskit dynamic circuit",
      body: [
        "The listing builds the six-round circuit for U = P(2π × 2/7) acting on |1⟩, an eigenvector with phase 2/7. Each feedback rotation is split into one conditional phase gate per previously measured bit, which is how the Griffiths–Niu structure maps onto if-blocks in Qiskit. The simulator samples one million complete runs.",
      ],
      code: {
        caption: "Run on 24 December 2026 with Python 3.13, NumPy 2.5.3, Qiskit 2.6.3 and Qiskit Aer 0.18.4 (simulator only)",
        lines: [
          "import numpy as np",
          "from qiskit import QuantumCircuit, ClassicalRegister, QuantumRegister, transpile",
          "from qiskit_aer import AerSimulator",
          "phi, m = 2/7, 6                      # eigenphase of U = P(2*pi*phi) on |1>",
          "q, c = QuantumRegister(2), ClassicalRegister(m)",
          "qc = QuantumCircuit(q, c)",
          "qc.x(q[1])                           # target in the eigenstate |1>",
          "for k in range(m, 0, -1):            # round k reads bit k, least significant first",
          "    qc.reset(q[0]); qc.h(q[0])",
          "    qc.cp(2*np.pi*phi*2**(k-1), q[0], q[1])      # controlled-U^(2^(k-1))",
          "    for j in range(k+1, m+1):        # feedback: one conditional phase per known bit",
          "        with qc.if_test((c[j-1], 1)):",
          "            qc.p(-2*np.pi/2**(j-k+1), q[0])",
          "    qc.h(q[0]); qc.measure(q[0], c[k-1])",
          "sim = AerSimulator(seed_simulator=12345)",
          "counts = sim.run(transpile(qc, sim), shots=10**6).result().get_counts()",
          "tot = sum(counts.values())",
          "for key in sorted(counts, key=counts.get, reverse=True)[:3]:",
          "    x = int(key[::-1], 2)            # c[0] holds bit 1 (most significant)",
          "    print(key[::-1], x, round(x/64, 6), counts[key]/tot)",
          "# output:",
          "# 010010 18 0.28125 0.759567",
          "# 010011 19 0.296875 0.121087",
          "# 010001 17 0.265625 0.037813",
        ],
      },
      after: [
        "The sampled frequencies 0.7596, 0.1211 and 0.0378 are close to the exact 0.7587, 0.1214 and 0.0375; with a million shots the standard error on the first is about 0.0004. A first try with 20,000 shots gave 0.7632 and 0.1155, further off than its standard error of about 0.003 suggests, so the page shows the larger run. As an independent check, the deferred-measurement version of the same circuit (each conditional phase replaced by a controlled phase from a separate qubit) was evaluated exactly with Qiskit’s Statevector and reproduced 0.758737, 0.121440 and 0.037516. No hardware run was made for this page.",
      ],
    },
    {
      heading: "Open questions and how to read claims about single-ancilla phase estimation",
      body: [
        "Several practical questions are not settled by the papers above. How much feedback latency can a given code distance tolerate before the idle register’s errors outweigh the saved qubits? IBM’s 2021 results already show the crossover depending on latency and coherence. How should restarts, robustness thresholds and Bayesian updates be combined when the noise model is itself uncertain? Wiebe and Granade show unmodelled depolarizing noise slowing the learning rate to roughly 0.17e^(−3.1γ), and Kimmel, Low and Yoder’s guarantee needs every experiment’s error below 1/√8. And when the input is not an eigenvector, how do these estimators behave with several eigenphases present at once? The newer statistical methods on the Quantum Phase Estimation page address that case directly.",
      ],
      bullets: [
        "Ask how many qubits held the system, not how many bits were reported. Ten or sixteen bits from a one-qubit system register is a demonstration of control, not of scale.",
        "Ask whether the powers U^(2^(k−1)) were built by repeating U or written down directly from a known answer. Only the first says anything about the cost of a real problem.",
        "Ask for the total evolution time and the number of measurements, not only the final error. A Bayesian run with 50 experiments and a bit-by-bit run with 12 rounds can have the same total U count.",
        "Ask how failures were counted: median error, mean error, or the fraction of runs more than some distance off. Heavy tails, as in this page’s unrestarted simulation, hide behind a good median.",
        "Ask whether a noise tolerance figure came from injected noise in a model, from hardware, or from a proof. The 0.05 rad and 0.3 rad thresholds in the 2017 photonic paper come from its study at chosen noise levels; the 1/√8 threshold of robust phase estimation is a theorem.",
      ],
    },
  ],
  refs: [
    { title: "Quantum measurements and the Abelian Stabilizer Problem", url: "https://arxiv.org/pdf/quant-ph/9511026", publisher: "arXiv quant-ph/9511026, A. Yu. Kitaev (1995)", note: "Opened 24 December 2026. Full-text PDF and abstract page. Checked the 20 November 1995 submission date, the one-extra-bit measurement with outcome probabilities ½(1 ± cos 2πφ), the iU trick for the sine, Lemma 9 on repetitions and Lemma 10 giving precision 2^(−l−2) with O(l log(l/ε)) uses." },
    { title: "Semiclassical Fourier Transform for Quantum Computation", url: "https://arxiv.org/abs/quant-ph/9511007", publisher: "arXiv quant-ph/9511007, R. B. Griffiths and C.-S. Niu; Physical Review Letters 76, 3228 (1996)", note: "Opened 24 December 2026. Abstract page. Checked the 7 November 1995 submission date, the DOI for Physical Review Letters 76, 3228, and the abstract’s statement that measuring one qubit and using the classical result to set the next measurement replaces two-qubit gates with fewer classically controlled one-qubit gates." },
    { title: "Arbitrary accuracy iterative phase estimation algorithm as a two qubit benchmark", url: "https://arxiv.org/pdf/quant-ph/0610214", publisher: "arXiv quant-ph/0610214, M. Dobšíček, G. Johansson, V. S. Shumeiko, G. Wendin; Physical Review A 76, 030306 (2007)", note: "Opened 24 December 2026. Full-text PDF and abstract page (authors listed by initials, submitted 25 October 2006). Checked least-significant-first order, ω_k = −2π(0.0φ_(k+1)…φ_m), Eq. 1 for the success probability, the 4/π² and 8/π² limits, Eq. 3 for rotation errors and dephasing, Eq. 4 for repetitions, the O(log²(1/ε)) count, the 7-bit abstract claim and the 5 to 8 digits with fewer than 10⁴ measurements." },
    { title: "Faster Phase Estimation", url: "https://arxiv.org/pdf/1304.0741", publisher: "arXiv:1304.0741, K. M. Svore, M. B. Hastings, M. Freedman (2013)", note: "Opened 24 December 2026. Full-text PDF and abstract page. Checked the review of Kitaev’s method (s cosine and sine measurements per multiple, O(m log m) total), the O(log t) random-multiple scheme with exponential post-processing, the O(m log* m) fast scheme with log* m at most 5 in practice, Table I depth and width comparisons, and that s did not exceed 64 in their Kitaev simulations." },
    { title: "Robust Calibration of a Universal Single-Qubit Gate-Set via Robust Phase Estimation", url: "https://arxiv.org/pdf/1502.02677", publisher: "arXiv:1502.02677, S. Kimmel, G. H. Low, T. J. Yoder; Physical Review A 92, 062315 (2015)", note: "Opened 24 December 2026. Full-text PDF and abstract page. Checked generations with lengths 2^(j−1), M_j = α(K − j) + β, the 1/√8 error threshold, the variance bound with p_max(β), T < 2^(K+1)(α + β), the stated constants 12.4π (α = 3, β = 1) and 10.7π (α = 5/2, β = ½), and that RPE is a robust version of the Higgins et al. 2009 procedure." },
    { title: "Efficient Bayesian Phase Estimation", url: "https://arxiv.org/pdf/1508.00869", publisher: "arXiv:1508.00869, N. Wiebe, C. E. Granade; Physical Review Letters 117, 010503 (2016)", note: "Opened 24 December 2026. Full-text PDF and abstract page (submitted 4 August 2015). Checked the likelihood ½(1 ± cos(M[φ + θ])), the decoherence model with e^(−M/T₂), the rule M = ⌈1.25/σ⌉ with θ drawn from the prior, the e^(−λN) scaling with λ ≈ 0.17, about 150 experiments for 32 bits, the comparison with Kitaev at s = 10, sample counts of 50 to 12,000, the restart test and Appendix A’s 0.0513 rad to 1.08 × 10⁻⁶ rad mean errors, and λ ≈ 0.17e^(−3.1γ) under depolarizing noise." },
    { title: "Scalable Quantum Simulation of Molecular Energies", url: "https://arxiv.org/pdf/1512.06860", publisher: "arXiv:1512.06860, P. J. J. O’Malley, R. Babbush et al.; Physical Review X 6, 031007 (2016)", note: "Opened 24 December 2026. Full-text PDF and abstract page. Checked three Xmon qubits (one ancilla, two system), the modified Kitaev iterative scheme with majority votes over 1,000 repetitions per bit, one Trotter step, the gate counts per sequence, and the dissociation-energy errors (1 ± 1) × 10⁻² hartree for phase estimation and (8 ± 5) × 10⁻⁴ for VQE against 1.6 × 10⁻³." },
    { title: "Experimental Bayesian Quantum Phase Estimation on a Silicon Photonic Chip", url: "https://arxiv.org/pdf/1703.05169", publisher: "arXiv:1703.05169, S. Paesani, A. A. Gentile, R. Santagati, J. Wang, N. Wiebe, D. P. Tew, J. L. O’Brien, M. G. Thompson; Physical Review Letters 118, 100503 (2017)", note: "Opened 24 December 2026. Full-text PDF and abstract page. Checked RFPE with 1,000 particles, the 2.4 × 10⁻⁴ rad error within 50 experiments, H₂ energies with 0.72 kcal/mol average error, IPEA unreliable from gate phase noise of 0.05 rad against about 0.3 rad for RFPE, and majority voting over about 2,000 photon counts per measurement." },
    { title: "Exploiting dynamic quantum circuits in a quantum algorithm with superconducting qubits", url: "https://arxiv.org/pdf/2102.01682", publisher: "arXiv:2102.01682, A. D. Córcoles, M. Takita, K. Inoue, S. Lekuch, Z. K. Minev, J. M. Chow, J. M. Gambetta; Physical Review Letters 127, 100501 (2021)", note: "Opened 24 December 2026. Full-text PDF and abstract page. Checked the two transmons used on a 14-qubit device, IPE with mid-circuit measurement, conditional reset and feed-forward against Kitaev’s non-adaptive QPE, up to 10 bits on 600 random phases, lower IPE errors below about 100 resources, the 1.4 μs measure-and-reset cycle, readout error 3 × 10⁻³ at 1 kHz, reset error about 0.01 and CNOT error about 1.55 × 10⁻²." },
  ],
};
