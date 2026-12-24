import type { DeepProfile } from "../deepTypes";

export const bosonSampling: DeepProfile = {
  checkedOn: "December 24, 2026",
  sections: [
    {
      heading: "What the 2010 paper proved, and what it only conjectured",
      body: [
        "Aaronson and Arkhipov’s paper, posted to arXiv on 14 November 2010, is written for computer scientists and develops the physics of non-interacting bosons from scratch. Its model is minimal: identical photons enter a linear optical network, nothing measures or adapts mid-way, and detectors count photons in each output mode. The authors say plainly that the model is not known to be universal for quantum computation. The question is whether its output distribution is nonetheless hard to sample classically.",
        "The paper separates two levels of claim, and the difference matters every time an experiment is discussed. The first is a theorem; the second rests on conjectures that are still open.",
      ],
      bullets: [
        "Exact sampling (Theorem 1 of the paper): if a classical randomised algorithm could sample exactly from the boson distribution of any given network in polynomial time, then P^#P = BPP^NP and the polynomial hierarchy would collapse to its third level. Complexity theorists consider such a collapse very unlikely, so exact sampling is believed hard. The proof uses networks with at least 2n modes.",
        "Approximate sampling (Theorem 3): the realistic target is a classical sampler whose output is within total variation distance ε of the ideal distribution. The paper shows such a sampler would let one estimate |Per(X)|² for Gaussian random matrices X to within additive error ε·n!, a problem it calls |GPE|²±.",
        "The two conjectures: the Permanent-of-Gaussians Conjecture says that estimating Per(X) to multiplicative accuracy for an n × n matrix of independent complex Gaussians is #P-hard; the Permanent Anti-Concentration Conjecture says that |Per(X)| is rarely much smaller than √(n!). Together they would turn the additive estimate into a #P-hard problem and complete the hardness argument. The authors give evidence for both; neither has been proved.",
        "Random networks: the argument needs the n × n submatrices of a Haar-random m × m unitary to look like independent Gaussians, which the paper shows holds in variation distance provided n ≤ m^(1/6). In the regime m ≫ n², output collisions are unlikely and the paper notes that the birthday-paradox estimate works the same way for identical bosons as for classical particles.",
      ],
      after: [
        "Two consequences follow. A hardware result with noise and loss is never covered by the exact theorem; at best it is covered by the conjectural approximate one, and only if its error stays within ε in total variation distance. And the theory says nothing about a specific n: it is asymptotic, so the size at which classical computers actually lose has to be settled by benchmarks and the best known algorithms.",
      ],
    },
    {
      heading: "Building a six-waveguide array for the worked example",
      body: [
        "The Boson Sampling Lab and its guides use Haar-random networks with three photons in five or nine modes, four photons in eight, and a four-mode Fourier network; the lesson Photonic Qubits uses a three-mode tritter. This page uses a different, physically specific device. Six identical straight waveguides are written side by side in a glass chip, close enough that light leaks between neighbours. Coupled-mode theory gives the evolution U = exp(−iHL), where H is the 6 × 6 matrix with the coupling constant C on the two off-diagonals and zeros elsewhere, and L is the chip length. This is a continuous-time quantum walk on a line of six sites. The value C·L = 1 is an illustration chosen for this page.",
        "Three photons enter waveguides 2, 3 and 4. Only columns 2, 3 and 4 of U matter, and they are listed below, computed with SciPy’s matrix exponential (unitarity error 2.2 × 10⁻¹⁶). Rows are output waveguides. The entries alternate between purely real and purely imaginary in a checkerboard pattern, which follows from H coupling only neighbours; as a result every 3 × 3 permanent of this array comes out either real or purely imaginary.",
      ],
      table: {
        caption: "Columns 2–4 of U = exp(−iHL) for six waveguides with C·L = 1 (computed for this page), and the single-photon probability |U_i3|² for a photon entering waveguide 3",
        headers: ["Output waveguide", "U_i2 (from input 2)", "U_i3 (from input 3)", "U_i4 (from input 4)", "|U_i3|²"],
        rows: [
          ["1", "−0.706i", "−0.387", "0.136i", "0.150"],
          ["2", "0.190", "−0.570i", "−0.352", "0.325"],
          ["3", "−0.570i", "0.225", "−0.577i", "0.051"],
          ["4", "−0.352", "−0.577i", "0.225", "0.333"],
          ["5", "0.129i", "−0.352", "−0.570i", "0.124"],
          ["6", "0.035", "0.136i", "−0.387", "0.018"],
        ],
      },
      after: [
        "A single photon entering waveguide 3 has spread out after this length: it stays in waveguide 3 only 5.1% of the time and is most likely to be found in waveguides 2 or 4. With three photons and photon-counting detectors there are C(6 + 3 − 1, 3) = C(8, 3) = 56 possible output patterns: 20 with the photons in three different waveguides, 30 with two sharing a waveguide and 6 with all three together. The Broome group’s 2012 experiment used the same size, three photons in a six-mode circuit, though with a different unitary.",
      ],
    },
    {
      heading: "Ryser’s formula traced for the output (1, 3, 5)",
      body: [
        "Take the output with one photon in each of waveguides 1, 3 and 5. Its amplitude is the permanent of the 3 × 3 submatrix A made of rows 1, 3, 5 and columns 2, 3, 4 of the table above. The definition sums 3! = 6 products, one per way of assigning the three photons to the three detectors. Ryser’s formula reorganises the sum by inclusion and exclusion: for every non-empty subset S of the columns, add up each row over the columns in S, multiply the three row sums, and attach the sign (−1)^(n − |S|). For n = 3 that is 2³ − 1 = 7 terms. Every number below comes from the script saved for this page; the values are rounded to four places.",
      ],
      table: {
        caption: "Ryser’s formula for Per(A), output waveguides (1, 3, 5), inputs (2, 3, 4)",
        headers: ["Columns in S", "Sign", "Row sums (rows 1, 3, 5)", "Product", "Signed term"],
        rows: [
          ["{2}", "+", "−0.706i, −0.570i, 0.129i", "−0.0517i", "−0.0517i"],
          ["{3}", "+", "−0.387, 0.225, −0.352", "0.0306", "0.0306"],
          ["{4}", "+", "0.136i, −0.577i, −0.570i", "−0.0447i", "−0.0447i"],
          ["{2, 3}", "−", "−0.387 − 0.706i, 0.225 − 0.570i, −0.352 + 0.129i", "0.1641 − 0.0845i", "−0.1641 + 0.0845i"],
          ["{2, 4}", "−", "−0.570i, −1.147i, −0.441i", "0.2882i", "−0.2882i"],
          ["{3, 4}", "−", "−0.387 + 0.136i, 0.225 − 0.577i, −0.352 − 0.570i", "0.1476 − 0.0844i", "−0.1476 + 0.0844i"],
          ["{2, 3, 4}", "+", "−0.387 − 0.570i, 0.225 − 1.147i, −0.352 − 0.441i", "0.3995 + 0.2157i", "0.3995 + 0.2157i"],
          ["Sum", "", "", "", "0.1184 + 0.0000i"],
        ],
      },
      after: [
        "The real parts add to 0.0306 − 0.1641 − 0.1476 + 0.3995 = 0.1184 and the imaginary parts cancel exactly, as the checkerboard structure predicts. The brute-force sum over six permutations gives the same 0.11838. The pattern has no repeated waveguide, so no factorial correction applies and the boson probability is |Per(A)|² = 0.0140.",
        "Distinguishable photons do not interfere, so their probability is the permanent of the matrix of |A_ij|² values, a sum of six positive routing probabilities. With the photon from waveguide 2 sent to detector 1, 3 to 3 and 4 to 5 the routing contributes 0.498 × 0.051 × 0.325 ≈ 0.0082; the other five routings contribute 0.0205, 0.0158, 0.0008, 0.0007 and 0.00002. The total is 0.0460. Identical photons therefore make this pattern 3.3 times rarer than distinguishable ones would.",
        "For comparison, three identical fermions in the same array would have amplitude det(A), and |det(A)|² = 0.169: twelve times the boson value. A second collision-free pattern, (2, 3, 4), shows the same ordering: Per = 0.1324, so bosons give 0.0175, distinguishable photons 0.0369 and fermions 0.122. The three particle types see the same network and produce three different distributions.",
      ],
    },
    {
      heading: "All 56 patterns: bosons against distinguishable photons",
      body: [
        "Repeating the calculation for every pattern gives the full distribution. For a pattern with repeated waveguides the submatrix repeats rows, and the squared permanent is divided by the product of the factorials of the occupation numbers. Both the boson and the distinguishable probabilities sum to 1.000000000000, and the 20 fermion probabilities also sum to 1, which checks the bookkeeping.",
      ],
      table: {
        caption: "Selected patterns and totals for three photons entering waveguides 2, 3, 4 of the six-waveguide array (computed for this page)",
        headers: ["Output pattern (waveguides)", "Bosons", "Distinguishable", "Ratio bosons ÷ distinguishable"],
        rows: [
          ["(2, 3, 3), most likely for bosons", "0.0863", "0.0377", "2.29"],
          ["(3, 3, 4)", "0.0853", "0.0389", "2.19"],
          ["(1, 2, 2)", "0.0662", "0.0209", "3.17"],
          ["(1, 1, 2)", "0.0516", "0.0123", "4.20"],
          ["(1, 4, 5), most likely collision-free for bosons", "0.0511", "0.0635", "0.81"],
          ["(1, 3, 5), traced above", "0.0140", "0.0460", "0.30"],
          ["(1, 2, 4)", "0.0006", "0.0322", "0.018"],
          ["(3, 3, 6), most suppressed", "2.1 × 10⁻⁷", "0.0045", "0.00005"],
          ["All 20 collision-free patterns", "0.3346", "0.6231", "0.54"],
          ["All 30 patterns with two photons together", "0.5991", "0.3658", "1.64"],
          ["All 6 patterns with three photons together", "0.0663", "0.0111", "6.00"],
        ],
      },
      after: [
        "Three features are worth noticing. Bunching: bosons end with at least two photons in one waveguide 66.5% of the time against 37.7% for distinguishable photons. The n! rule: when all three land in one waveguide the boson probability is exactly 3! = 6 times the distinguishable one, because all six routings then interfere with identical phases. Suppression: the pattern (3, 3, 6) is about 21,000 times rarer for bosons, a near-cancellation among the routings that a detector would register as a missing outcome. The total variation distance between the two distributions is 0.391, so an experiment with good indistinguishability can tell them apart with a modest number of samples.",
        "How typical is this structured array? Averaged over 2,000 Haar-random 6 × 6 unitaries in the check script, the collision-free share is 0.357 for bosons, matching C(6, 3)/C(8, 3) = 20/56, and 0.607 for distinguishable photons. The waveguide array’s 0.335 and 0.623 sit close to those averages, even though its individual pattern probabilities are far from random.",
      ],
      code: {
        caption: "Run on 24 December 2026 with Python 3.13, NumPy 2.5.3 and SciPy 1.18.1: the six-waveguide distribution by Ryser’s formula",
        lines: [
          "import numpy as np, itertools",
          "from math import factorial",
          "from scipy.linalg import expm",
          "def ryser(A):                      # permanent by Ryser's inclusion-exclusion formula",
          "    n = A.shape[0]; total = 0",
          "    for r in range(1, n + 1):",
          "        for S in itertools.combinations(range(n), r):",
          "            total += (-1) ** (n - r) * np.prod(A[:, S].sum(axis=1))",
          "    return total",
          "H = np.diag(np.ones(5), 1) + np.diag(np.ones(5), -1)   # 6 waveguides, coupling C",
          "U = expm(-1j * H * 1.0)                                # length with C·L = 1",
          "inp = [1, 2, 3]                                        # photons in waveguides 2, 3, 4",
          "rows = []",
          "for out in itertools.combinations_with_replacement(range(6), 3):",
          "    A = U[np.ix_(out, inp)]",
          "    f = np.prod([factorial(out.count(k)) for k in set(out)])",
          "    rows.append((out, abs(ryser(A)) ** 2 / f, ryser(np.abs(A) ** 2).real / f))",
          "print(\"patterns:\", len(rows), \" totals: %.12f %.12f\" % (sum(r[1] for r in rows), sum(r[2] for r in rows)))",
          "for out, pb, pd in rows:",
          "    if out in [(1, 2, 2), (0, 2, 4), (2, 2, 5)]:",
          "        print([o + 1 for o in out], \"bosons %.3g  distinguishable %.3g\" % (pb, pd))",
          "cf = [r for r in rows if len(set(r[0])) == 3]",
          "print(\"collision-free share: bosons %.4f  distinguishable %.4f\" % (sum(r[1] for r in cf), sum(r[2] for r in cf)))",
          "print(\"total variation distance: %.4f\" % (0.5 * sum(abs(r[1] - r[2]) for r in rows)))",
        ],
      },
    },
    {
      heading: "What an exact permanent costs from 3 photons to 100",
      body: [
        "The definition of the permanent has n! terms of n − 1 multiplications each. Ryser’s formula has 2ⁿ − 1 subset terms; visiting the subsets in Gray-code order, so that consecutive subsets differ by one column, lets each term update the n row sums with n additions and then take their product with n − 1 multiplications, about (2ⁿ − 1)(2n − 1) arithmetic operations in all. The table counts both for this page. The two speeds are illustrations: 10⁹ operations per second is roughly one fast processor core, and 10¹⁸ per second is an idealised exascale machine that ignores memory, communication and the extra cost of complex arithmetic.",
      ],
      table: {
        caption: "Operation counts for one exact n × n permanent (computed for this page; times are illustrations at the stated speeds)",
        headers: ["Photons n", "Definition, n!·(n − 1) multiplications", "Gray-code Ryser, (2ⁿ − 1)(2n − 1) operations", "Time at 10⁹ per second", "Time at 10¹⁸ per second"],
        rows: [
          ["3", "12", "35", "35 ns", "under 1 ns"],
          ["5", "480", "279", "0.28 μs", "under 1 ns"],
          ["10", "3.3 × 10⁷", "1.9 × 10⁴", "19 μs", "under 1 ns"],
          ["20", "4.6 × 10¹⁹", "4.1 × 10⁷", "0.041 s", "under 1 ns"],
          ["30", "7.7 × 10³³", "6.3 × 10¹⁰", "63 s", "63 ns"],
          ["40", "3.2 × 10⁴⁹", "8.7 × 10¹³", "1.0 day", "87 μs"],
          ["50", "1.5 × 10⁶⁶", "1.1 × 10¹⁷", "3.5 years", "0.11 s"],
          ["60", "4.9 × 10⁸³", "1.4 × 10²⁰", "4,300 years", "137 s"],
          ["100", "9.2 × 10¹⁵⁹", "2.5 × 10³²", "8.0 × 10¹⁵ years", "8.0 × 10⁶ years"],
        ],
      },
      after: [
        "The Gray-code Ryser function in the check script was also timed on the machine used for this page, written in plain Python with NumPy row updates: 0.007 s at n = 10, 0.013 s at 12, 0.050 s at 14, 0.207 s at 16 and 0.934 s at 18. Each step of two photons multiplies the time by about four, and the ratio between n = 18 and n = 16 was 4.51 against the 4 × 18/16 = 4.5 the formula predicts. That is about 10⁻⁷ s per operation, a hundred times slower than the 10⁹ per second illustration, and it extrapolates to roughly 6,400 s for a single 30-photon permanent.",
        "One permanent is not one sample. Before 2017 the best exact sampler, in Clifford and Clifford’s account, cost O(C(m + n − 1, n)·n·2ⁿ), because it worked through the output patterns; for three photons in six modes that is 56 × 3 × 8 = 1,344 against n·2ⁿ = 24. Their algorithm samples exactly in O(n·2ⁿ + poly(m, n)) time with O(m) extra space, so drawing one sample costs the same order of time as computing one n × n permanent, and its authors say it handles system sizes well beyond the photonic experiments of the time. The exponential in n remains; what disappeared was the dependence on the number of output patterns.",
      ],
    },
    {
      heading: "Gaussian boson sampling and the hafnian",
      body: [
        "The practical obstacle in the original scheme is the source. Heralded single photons arrive probabilistically, so the chance that all n sources fire together falls exponentially with n. Hamilton and co-workers proposed in 2016 to feed the network with squeezed states instead: states of light whose noise in one quadrature is reduced below the vacuum level, produced deterministically by nonlinear optics. The input is then a Gaussian state, and the output pattern probabilities are no longer permanents.",
        "Their paper, published in Physical Review Letters (volume 119, article 170501), shows that the probability of detecting a given photon pattern from any Gaussian state is given by the hafnian of a matrix built from the state and the network. The hafnian sums over perfect matchings of a graph, much as the permanent sums over permutations, and the permanent is a special case of it. The authors design a Gaussian boson sampling problem with squeezed inputs, show that it is #P-hard, and argue that it gains substantially in generation probability and measurement time over single-photon protocols.",
        "Two details recur in experimental papers. First, detectors: threshold detectors report only click or no click, while photon-number-resolving detectors report counts. The Borealis paper notes that Jiuzhang 2.0 used threshold detectors, which in its authors’ analysis makes the samples quadratically faster to simulate than earlier estimates assumed, while Borealis records photon numbers. Second, the total photon number is not fixed: each run produces a different number of detected photons, and experiments report a mean and a maximum.",
        "Hamilton and co-workers’ abstract establishes #P-hardness for their squeezed-state problem. As with the original proposal, how much of that hardness survives approximation, loss and noise is a separate question, and it is the one that later experiments and classical replies fought over. Gaussian boson sampling is therefore a different claim rather than a weaker or stronger one, chosen because squeezed-light sources made large experiments possible. (The check script confirms one link between the two functions: the hafnian of the 6 × 6 block matrix with A and its transpose off the diagonal equals Per(A) = 0.1184 for the traced pattern.)",
      ],
    },
    {
      heading: "Reported experiments, 2012 to 2023",
      body: [
        "The table lists the experiments this page opened, with the numbers as the authors report them. Classical-time comparisons are the authors’ estimates for the classical methods and machines they name, not measured runs.",
      ],
      table: {
        caption: "Boson sampling experiments and their reported values (authors’ figures; dates are arXiv posting dates)",
        headers: ["Posted", "Experiment", "Input and network", "Photons detected", "Reported comparison (authors’ claim)"],
        rows: [
          ["Dec 2012", "Broome and co-workers, Science", "Three single photons, six-mode integrated circuit, tunable", "3", "Amplitudes match permanents of the implemented unitary; no advantage claimed"],
          ["Dec 2012", "Spring and co-workers, Science", "Three and four single photons, integrated photonic chip", "3 and 4", "Machine built and tested; sources of sampling inaccuracy studied; no advantage claimed"],
          ["Dec 2020", "Jiuzhang (Zhong and co-workers), Science 370, 1460", "50 single-mode squeezed states, 100-mode interferometer, 100 detectors", "Up to 76 clicks", "Sampling rate 10¹⁴ times faster than the leading supercomputer simulation method; output state space 10³⁰"],
          ["2022", "Borealis (Madsen and co-workers), Nature 606, 75–81", "216 squeezed modes, time-multiplexed loops, photon-number-resolving detectors", "Mean 125, up to 219", "36 μs per sample against an estimated 9,000 years per sample on Fugaku"],
          ["Apr 2023", "Jiuzhang 3.0 (Deng and co-workers), Physical Review Letters 131, 150601", "Squeezed states, pseudo-photon-number-resolving detectors", "Up to 255 clicks", "1.27 μs per sample against an estimated 600 years per ideal sample on Frontier with exact methods"],
        ],
      },
      after: [
        "Some details behind the large entries, as reported. Jiuzhang’s authors phase-locked the whole setup and tested their samples against thermal states, distinguishable photons and a uniform distribution. The Borealis paper reports three loop delays (τ, 6τ and 36τ with τ = 1/(6 MHz)), transition-edge-sensor detectors with 95% efficiency, a net transmittance of about 33%, and a total of 9 billion years on Fugaku for its one million samples; it also estimates 1.5 hours per sample on Fugaku for Jiuzhang 2.0. It reports that benchmarking its cross-entropy at N = 26 photons took 22 hours and that N = 30 would take about 20 days. The Jiuzhang 3.0 abstract adds that the hardest sample from its experiment would take Frontier about 3.1 × 10¹⁰ years with an exact algorithm.",
        "All three large experiments are Gaussian boson sampling, none uses single photons at scale, and all compare against exact or near-exact classical methods. That last point is where the classical replies aimed.",
      ],
    },
    {
      heading: "Classical replies: marginals, loss and tensor networks",
      body: [
        "A sampler does not have to compute exact probabilities to compete. It has to produce samples that score as well as the experiment on whatever tests the experiment uses, and a lossy, noisy device is not sampling the ideal distribution either. Three lines of attack have been published against the experiments above.",
      ],
      bullets: [
        "Low-order marginals (Villalonga and co-workers, posted September 2021). For the experiments of that time, with non-programmable interferometers, threshold detectors and up to 144 output modes, they built classical samplers that reproduce the ideal one- and two-mode marginals (and in a kth-order version, correlations up to order k), at a cost quadratic in the number of modes for the second-order version. They report better total variation distance and Kullback–Leibler divergence than the experiments. The uniform and thermal models that experiments tested against are the zeroth and first orders of their hierarchy.",
        "The experimenters’ own adversaries (Borealis, 2022). Madsen and co-workers tested squashed, thermal, coherent and distinguishable-squeezed models and a greedy sampler, and report that their samples beat all of them on cross-entropy, with no sign of the greedy sampler catching up as photon number grows. They state that whether better polynomial-time spoofers exist is open.",
        "Loss-exploiting tensor networks (Oh, Liu, Alexeev, Fefferman and Jiang, posted June 2023). Their algorithm generalises the thermal-state approximation for lossy Gaussian boson sampling, gets cheaper as loss increases and, unlike the thermal method, becomes more accurate the longer it runs. They report simulating the largest Gaussian boson sampling experiment to date with modest resources and outperforming the large experiments on the benchmarks used to support advantage claims, arguing that their samples are closer to the ideal distribution than the experiment’s.",
      ],
      table: {
        caption: "Classical methods discussed on this page and what their authors report",
        headers: ["Posted", "Method", "Cost or scope (authors’ statement)", "Reported outcome"],
        rows: [
          ["Jun 2017", "Exact sampler (Clifford and Clifford)", "O(n·2ⁿ + poly(m, n)) time, O(m) extra space", "Exact sampling for sizes well beyond the experiments of the time"],
          ["Sep 2021", "Marginal-matching samplers (Villalonga and co-workers)", "Quadratic in modes at second order; exponential in the order k", "Better total variation distance and KL divergence than experiments with up to 144 modes"],
          ["2022", "Thermal, squashed, coherent, distinguishable, greedy (Borealis authors)", "Polynomial-time adversaries", "Experiment scores above all of them on cross-entropy"],
          ["Jun 2023", "Tensor network exploiting loss (Oh and co-workers)", "Cost falls with loss; accuracy improves with run time", "Beats the largest experiment on its benchmarks with modest resources"],
        ],
      },
      after: [
        "The pattern is not that classical computers caught up with ideal boson sampling: nobody has an efficient classical algorithm for the noiseless problem. It is that real experiments are noisy enough, mostly through loss, for approximate classical methods to match or beat them on the chosen tests. The lesson Judging Quantum Advantage Claims walks through this back-and-forth as a case study.",
      ],
    },
    {
      heading: "What the experiments show, what they do not, and how to read the next claim",
      body: [
        "What has been shown: photons in large interferometers do follow the bosonic statistics predicted by permanents and hafnians, at sizes from three photons to hundreds of detected photons; the photonic hardware (squeezed sources, low-loss networks, time multiplexing, number-resolving detectors) has improved by orders of magnitude; and exact classical simulation of the experiments’ ideal models is very expensive by every published estimate.",
        "What has not been shown: an unconditional proof that approximate boson sampling is classically hard; a large experiment whose output is verified against the ideal distribution rather than against selected rivals and small-N benchmarks; an advantage claim that has stood against loss-aware classical methods without dispute; or any useful computation performed by a boson sampler. Open research questions include proving the permanent and hafnian conjectures, finding efficient tests that certify large experiments, and pinning down exactly how much loss and distinguishability a device can tolerate before it becomes classically easy.",
      ],
      bullets: [
        "Which version is it: single photons with permanents, or Gaussian with hafnians? Threshold or number-resolving detectors?",
        "How many photons were detected on average, not only at the maximum, and what is the net transmission? Loss is often the decisive number.",
        "What classical method and machine does the time estimate assume, and is it exact simulation or the best approximate sampler?",
        "Which rival hypotheses were tested, and was any loss-aware or marginal-matching sampler among them?",
        "How was the sample checked: full distribution, cross-entropy at small N with extrapolation, or Bayesian tests against alternatives?",
        "Is there a published classical response, and did the authors answer it?",
      ],
      after: [
        "Read this way, each claim becomes a dated statement about one device against one set of classical methods, which is the most any of them can be. The quantum supremacy sampling page applies the same reading to random circuit sampling, the superconducting-qubit counterpart.",
      ],
    },
  ],
  refs: [
    { title: "The Computational Complexity of Linear Optics", url: "https://arxiv.org/pdf/1011.3245", publisher: "S. Aaronson and A. Arkhipov, arXiv:1011.3245 (2010)", note: "Opened 24 December 2026. Opened the abstract page and the full PDF: submission date 14 November 2010; model of identical photons, linear network and photon counting, not known to be universal; Theorem 1 (exact sampling implies P^#P = BPP^NP, hierarchy collapse to third level) with the m ≥ 2n construction; Theorem 3 on approximate sampling in total variation distance and the |GPE|²± problem with additive error ε·n!; Conjectures 5 and 6 (Permanent-of-Gaussians, Permanent Anti-Concentration); Gaussian submatrices for n ≤ m^(1/6); collision-free regime for m ≫ n²; Valiant’s 1979 #P-completeness of the permanent." },
    { title: "Photonic Boson Sampling in a Tunable Circuit", url: "https://arxiv.org/abs/1212.2234", publisher: "M. A. Broome, A. Fedrizzi, S. Rahimi-Keshari, J. Dove, S. Aaronson, T. Ralph and A. G. White, arXiv:1212.2234; Science (2013)", note: "Opened 24 December 2026. Abstract page only: posted 10 December 2012; three-photon scattering amplitudes tested against permanents of submatrices of a unitary in a six-mode integrated circuit; robustness to loss and imperfect sources and detectors; argument about the Extended Church–Turing thesis; Science DOI 10.1126/science.1231440." },
    { title: "Boson Sampling on a Photonic Chip", url: "https://arxiv.org/abs/1212.2622", publisher: "J. B. Spring and co-workers (Walmsley group), arXiv:1212.2622; Science (2013)", note: "Opened 24 December 2026. Abstract page only: posted 11 December 2012; boson sampling machine on an integrated photonic circuit; tested with three and four photons; analysis of sources of sampling inaccuracy; Science DOI 10.1126/science.1231692." },
    { title: "Gaussian Boson Sampling", url: "https://arxiv.org/abs/1612.01199", publisher: "C. S. Hamilton, R. Kruse, L. Sansoni, S. Barkhofen, C. Silberhorn and I. Jex, arXiv:1612.01199; Physical Review Letters 119, 170501 (2017)", note: "Opened 24 December 2026. Abstract page only: posted 4 December 2016; squeezed states as the non-classical resource; pattern probabilities from any Gaussian state given by the hafnian; squeezed-state problem shown #P-hard; claimed gains in generation probability and measurement time; DOI 10.1103/PhysRevLett.119.170501." },
    { title: "The Classical Complexity of Boson Sampling", url: "https://arxiv.org/abs/1706.01260", publisher: "P. Clifford and R. Clifford, arXiv:1706.01260 (2017)", note: "Opened 24 December 2026. Abstract page only: posted 5 June 2017; previous best exact sampler O(C(m + n − 1, n)·n·2ⁿ); new algorithm O(n·2ⁿ + poly(m, n)) time and O(m) additional space; claim that it handles sizes well beyond current photonic experiments." },
    { title: "Quantum computational advantage using photons", url: "https://arxiv.org/abs/2012.01625", publisher: "H.-S. Zhong and co-workers (Pan and Lu groups), arXiv:2012.01625; Science 370, 1460 (2020)", note: "Opened 24 December 2026. Abstract page only: posted 3 December 2020; 50 single-mode squeezed states, 100-mode interferometer, 100 detectors, phase-locked setup; up to 76 output photon clicks; output state space 10³⁰; sampling rate 10¹⁴ times faster than the leading supercomputer method (authors’ claim); tests against thermal, distinguishable and uniform hypotheses." },
    { title: "Efficient approximation of experimental Gaussian boson sampling", url: "https://arxiv.org/abs/2109.11525", publisher: "B. Villalonga, M. Y. Niu, L. Li, H. Neven, J. C. Platt, V. N. Smelyanskiy and S. Boixo, arXiv:2109.11525 (2021)", note: "Opened 24 December 2026. Abstract page only: posted 23 September 2021; experiments with non-programmable interferometers, threshold detectors and up to 144 output modes; classical samplers with better total variation distance and KL divergence at cost quadratic in modes; marginal-matching hierarchy with uniform and thermal models as orders 0 and 1; kth order exponential in k." },
    { title: "Quantum computational advantage with a programmable photonic processor", url: "https://www.nature.com/articles/s41586-022-04725-x", publisher: "L. S. Madsen and co-workers (Xanadu), Nature 606, 75–81 (2022), open access", note: "Opened 24 December 2026. Opened the open-access article: 216 squeezed modes; mean 125 and up to 219 detected photons; 36 μs per sample against an estimated 9,000 years per sample (9 billion years for one million samples) on Fugaku; 1.5 hours per sample on Fugaku estimated for Jiuzhang 2.0, which used threshold detectors; loop delays τ, 6τ, 36τ with τ = 1/(6 MHz); TES detectors with 95% efficiency; net transmittance about 33% and simulability test passed at η = 0.32; N = 26 benchmark took 22 h, N = 30 estimated at about 20 days; adversaries tested and the statement that better spoofers remain an open question." },
    { title: "Gaussian Boson Sampling with Pseudo-Photon-Number Resolving Detectors and Quantum Computational Advantage", url: "https://arxiv.org/abs/2304.12240", publisher: "Y.-H. Deng and co-workers (Pan and Lu groups), arXiv:2304.12240; Physical Review Letters 131, 150601 (2023)", note: "Opened 24 December 2026. Abstract page only: posted 24 April 2023; pseudo-photon-number-resolving detectors; up to 255 photon clicks; partial distinguishability modelled; Bayesian and correlation-function validation; about 600 years per ideal sample on Frontier with exact methods against 1.27 μs on Jiuzhang 3.0; hardest sample about 3.1 × 10¹⁰ years (authors’ estimates)." },
    { title: "Classical algorithm for simulating experimental Gaussian boson sampling", url: "https://arxiv.org/abs/2306.03709", publisher: "C. Oh, M. Liu, Y. Alexeev, B. Fefferman and L. Jiang, arXiv:2306.03709 (2023); DOI 10.1038/s41567-024-02535-8", note: "Opened 24 December 2026. Abstract page only: posted 6 June 2023; tensor-network algorithm whose cost falls with photon loss; generalises the thermal-state approximation and improves in accuracy with run time; simulation of the largest experiment to date with modest resources; reported to outperform the experiments on their advantage benchmarks. The abstract names no specific experiment and gives no numbers." },
  ],
};
