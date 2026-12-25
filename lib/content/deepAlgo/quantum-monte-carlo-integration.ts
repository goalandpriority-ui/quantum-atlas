import type { DeepProfile } from "../deepTypes";

export const quantumMonteCarloIntegration: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "What Montanaro’s theorem and Theorem 12 promise, and what they leave out",
      body: [
        "Two results carry the speedup. Theorem 12 of Brassard, Høyer, Mosca and Tapp (2000) is about one unitary A that prepares A|0⟩ = √(1−a)|ψ₀⟩|0⟩ + √a|ψ₁⟩|1⟩. Their amplitude-estimation procedure applies a Grover-type operator Q, built from A, A† and two reflections, M times inside phase estimation, and returns an estimate ã with |ã − a| ≤ 2πk√(a(1−a))/M + k²π²/M². For k = 1 this holds with probability at least 8/π² ≈ 0.81; for k ≥ 2 the probability is above 1 − 1/(2(k−1)).",
        "Ashley Montanaro’s 2015 paper, Quantum speedup of Monte Carlo methods, lifts this from a probability to an average. Its abstract states the setting precisely: any randomised or quantum subroutine whose output has bounded variance can have its expected output estimated with a near-quadratic speedup over the best possible classical algorithm. The word near matters: the result is quadratic up to logarithmic factors, and it assumes that the subroutine can be run as a reversible quantum circuit.",
        "Neither result says anything about how the subroutine is built. The theorems count uses of A. They do not count the gates inside A, the classical work needed to choose those gates, or the gap between the quantity A encodes and the integral the user actually wants. Those three items are where quantum Monte Carlo integration either keeps or loses its advantage, and they are the subject of the rest of this page. The estimation step itself, including the a = 0.12 trace with seven counting qubits, is on the quantum amplitude estimation page; the bounded-variance algorithm and its later refinements are on the quantum mean estimation page.",
      ],
    },
    {
      heading: "Four stages from an integral to one ancilla probability",
      body: [
        "The pipeline used by Rebentrost, Gupt and Bromley (2018) and by Stamatopoulos and co-authors (2020) has the same four stages for any expectation E[f(X)] with f between 0 and 1. Each stage introduces a cost, an error or both, and a fair resource estimate has to list all four.",
      ],
      bullets: [
        "Discretise. Cut the support to an interval and split it into 2ⁿ cells. Error introduced: a truncation bias (the probability outside the interval) and a grid bias (the gap between the cell sum and the integral). Cost: n qubits per dimension.",
        "Load. Build P with P|0⟩ = Σ√pₖ|k⟩. Error introduced: any inaccuracy in the angles. Cost: about 2ⁿ CNOTs for a generic state; less for structured or learned loaders; plus any classical work to compute the angles.",
        "Encode the integrand. Build R with R|k⟩|0⟩ = |k⟩(√(1−f(xₖ))|0⟩ + √f(xₖ)|1⟩). Error introduced: approximation of f, for example the first-order sin² expansion. Cost: from n controlled rotations to a full arithmetic circuit.",
        "Estimate. Run amplitude estimation on A = R·(P ⊗ I). Error introduced: the statistical error bounded by Theorem 12. Cost: M uses of Q per run, each with one A and one A†, and a few runs for confidence.",
      ],
      after: [
        "The Stamatopoulos paper states one stage’s trade-off explicitly. To encode a payoff without arithmetic it writes the ancilla probability as sin²(c·f̃ + π/4) with f̃ rescaled to [−1, 1] and a free scaling parameter c, which equals c·f̃ + 1/2 up to a remainder of order c³f̃³. With c chosen well, the estimate then converges as M to the power −2/3 rather than 1/M; recovering 1/M needs higher-order terms computed with quantum arithmetic. Woerner and Egger’s 2018 risk paper reports the same M^(−2/3) rate for its shortest-depth circuits, approaching 1/M as depth is allowed to grow polynomially.",
      ],
    },
    {
      heading: "Tracing E[sin² X] on an 8-cell Gaussian grid",
      body: [
        "The worked example was chosen for this page because its integrand needs no arithmetic and no approximation. The lessons Quantum Speed-Ups for Monte Carlo and Quantum Amplitude Estimation use an estimate of π, a toy call option and fixed probabilities such as a = 0.5 and a = 0.3; the amplitude-estimation algorithm page uses a = 0.12. Here the task is a smooth expectation under a Gaussian, so that the grid bias and the loading cost can be studied in isolation.",
        "Problem: X is a standard normal variable truncated to [−3, 3], which keeps 0.9973 of the probability and drops a tail of 0.0027. The target is a = E[sin²(X)]. Numerical integration with SciPy gives 0.4333031. For comparison, the untruncated value is (1 − E[cos 2X])/2 = (1 − e⁻²)/2 = 0.4323324. The variance of sin²(X) under the truncated distribution is 0.12038, so σ = 0.34696. A classical check with one million samples drawn from the truncated normal gave 0.4333587 with sample standard deviation 0.3469, within the expected error of about 0.0007.",
        "With n = 3 qubits there are 8 cells of width 0.75 with midpoints xₖ = −2.625 + 0.75k. Each cell probability pₖ is the normal probability of the cell divided by 0.9973. Since sin²(x) is the probability of reading 1 after the rotation Ry(2x) on |0⟩, the ancilla angle for cell k is θₖ = 2xₖ = −5.25 + 1.5k. Writing k = b₀ + 2b₁ + 4b₂ in binary splits that into a fixed Ry(−5.25) followed by Ry(1.5), Ry(3.0) and Ry(6.0) controlled by grid qubits 0, 1 and 2. Rotations about the same axis add, so the circuit is exact.",
      ],
      table: {
        caption: "The 8-cell grid for E[sin² X], X standard normal on [−3, 3] (computed for this page with NumPy 2.5.3 and SciPy 1.18.1).",
        headers: ["Cell k", "Midpoint xₖ", "Probability pₖ", "f(xₖ) = sin²(xₖ)", "Ancilla angle 2xₖ", "pₖ·f(xₖ)"],
        rows: [
          ["0", "−2.625", "0.01090", "0.24396", "−5.25", "0.00266"],
          ["1", "−1.875", "0.05473", "0.91028", "−3.75", "0.04982"],
          ["2", "−1.125", "0.16025", "0.81409", "−2.25", "0.13046"],
          ["3", "−0.375", "0.27411", "0.13416", "−0.75", "0.03677"],
          ["4", "0.375", "0.27411", "0.13416", "0.75", "0.03677"],
          ["5", "1.125", "0.16025", "0.81409", "2.25", "0.13046"],
          ["6", "1.875", "0.05473", "0.91028", "3.75", "0.04982"],
          ["7", "2.625", "0.01090", "0.24396", "5.25", "0.00266"],
        ],
      },
      code: {
        caption: "Building A for the 16-cell grid (n = 4) and reading the ancilla probability from the statevector. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3, SciPy 1.18.1 and Qiskit 2.6.3.",
        lines: [
          "import numpy as np",
          "from scipy import stats",
          "from qiskit import QuantumCircuit",
          "from qiskit.circuit.library import StatePreparation",
          "from qiskit.quantum_info import Statevector",
          "n, L = 4, 3.0                         # 4 grid qubits on [-3, 3]",
          "edges = np.linspace(-L, L, 2**n + 1)",
          "p = np.diff(stats.norm.cdf(edges)); p /= p.sum()",
          "x = (edges[:-1] + edges[1:]) / 2      # cell midpoints",
          "dx = edges[1] - edges[0]",
          "qc = QuantumCircuit(n + 1)            # qubit n is the ancilla",
          "qc.append(StatePreparation(np.sqrt(p)), range(n))",
          "qc.ry(2 * x[0], n)                    # angle 2x is linear in k",
          "for j in range(n):",
          "    qc.cry(2 * dx * 2**j, j, n)       # one controlled Ry per grid qubit",
          "a_circuit = Statevector(qc).probabilities([n])[1]",
          "a_grid = np.sum(p * np.sin(x)**2)",
          "print(f'P(ancilla=1) = {a_circuit:.7f}')",
          "print(f'grid sum     = {a_grid:.7f}')",
          "# output:",
          "# P(ancilla=1) = 0.4348798",
          "# grid sum     = 0.4348798",
        ],
      },
      after: [
        "The cell contributions add to 0.4394272, which is what amplitude estimation on this 3-qubit circuit would converge to, not 0.4333031. The difference, 0.0061, is the grid bias; the next section shows how fast it falls. The same statevector check for n = 3 and n = 5 matched the cell sums to better than 10⁻¹³. After transpiling to CNOT and single-qubit gates, the whole A used 10 CNOTs for n = 3 (4 for loading, 6 for the three controlled rotations) and 36 for n = 5 (26 plus 10).",
      ],
    },
    {
      heading: "Grid bias against the number of grid qubits",
      body: [
        "Every extra grid qubit halves the cell width. For a midpoint rule on a smooth integrand the error scales with the square of the width, so the bias should fall by a factor near 4 per qubit. The computed values below confirm this from n = 4 onwards; the n = 2 and n = 3 grids are too coarse for the asymptotic rate, since sin²(x) changes by most of its range across a cell of width 1.5 or 0.75.",
      ],
      table: {
        caption: "Grid sum and grid bias against the exact truncated value 0.4333031 (computed for this page; bias = grid sum − exact).",
        headers: ["Grid qubits n", "Cells", "Cell width", "Grid sum", "Bias", "Bias ratio to previous n"],
        rows: [
          ["2", "4", "1.5", "0.4831097", "+0.04981", "–"],
          ["3", "8", "0.75", "0.4394272", "+0.006124", "8.13"],
          ["4", "16", "0.375", "0.4348798", "+0.001577", "3.88"],
          ["5", "32", "0.1875", "0.4337002", "+0.0003971", "3.97"],
          ["6", "64", "0.09375", "0.4334025", "+0.00009946", "3.99"],
          ["7", "128", "0.04688", "0.4333279", "+0.00002488", "4.00"],
          ["8", "256", "0.02344", "0.4333093", "+0.000006220", "4.00"],
          ["9", "512", "0.01172", "0.4333046", "+0.000001555", "4.00"],
          ["10", "1,024", "0.00586", "0.4333035", "+0.0000003887", "4.00"],
        ],
      },
      after: [
        "Two practical rules follow. First, the bias is a floor: with n = 4 no amount of amplitude estimation brings the error below 0.0016. Second, the number of grid qubits needed grows only logarithmically with the target: each factor of 10 in precision costs about log₄10 ≈ 1.7 more qubits for this integrand. A less smooth integrand, such as a call-option payoff with a kink, converges more slowly and needs more qubits for the same bias.",
        "The truncation interval is a separate choice. If the quantity wanted were the expectation under the full normal distribution, the cut at ±3 would add a bias of 0.00097 on its own. Widening the interval to ±4 leaves a tail of 0.000063 and a shift of −0.000020; at ±5 the tail is 0.00000057 and the shift −0.0000002. Widening the interval at fixed n also widens each cell, so a wider interval needs about one more grid qubit to keep the same grid bias.",
      ],
    },
    {
      heading: "Loading cost: Grover–Rudolph angles and CNOT counts",
      body: [
        "Grover and Rudolph’s 2002 construction prepares the grid state one qubit at a time. The first qubit is rotated so that the probability of 0 equals the mass of the left half of the interval. Each later qubit is rotated, conditioned on the qubits already set, so that the probability of 0 equals the left-half fraction of the current sub-interval. Herbert’s 2021 paper writes the angle as θ = arccos√f, where f is that left-half fraction. For n qubits this means 1 + 2 + 4 + … + 2ⁿ⁻¹ = 2ⁿ − 1 angles. The abstract of the 2002 paper says the procedure is efficient when the density is efficiently integrable, illustrating this with log-concave densities.",
        "For the 8-cell Gaussian grid the angles are as follows. Level 0: the left half [−3, 0] holds a fraction 0.5, so θ = 0.7854 (π/4). Level 1: inside [−3, 0] the left part [−3, −1.5] holds 0.13127, θ = 1.2000; inside [0, 3] the left part holds 0.86873, θ = 0.3708. Level 2: the four fractions are 0.16613, 0.36894, 0.63106 and 0.83387, with angles 1.1510, 0.9180, 0.6528 and 0.4198. As a check, 0.16613 equals p₀/(p₀ + p₁) = 0.01090/0.06563 from the table above.",
        "To count gates, the Gaussian grid states were built with Qiskit’s StatePreparation and transpiled to CNOT and single-qubit U gates at optimisation level 1. The counts for n = 2 to 7 fit 2ⁿ − n − 1 exactly. The same transpilation failed with a numerical error for n ≥ 8 in this run, so the counts for n = 8 to 10 below use the fitted formula and are marked as extrapolated. The integrand rotation adds 2n CNOTs.",
      ],
      table: {
        caption: "CNOT gates in one use of A for the Gaussian grid (Qiskit 2.6.3 transpilation for n = 2 to 7; n = 8 to 10 extrapolated from 2ⁿ − n − 1).",
        headers: ["Grid qubits n", "Loader CNOTs", "Loader depth", "Integrand CNOTs (2n)", "CNOTs per A", "Source of loader count"],
        rows: [
          ["2", "1", "3", "4", "5", "transpiled"],
          ["3", "4", "9", "6", "10", "transpiled"],
          ["4", "11", "23", "8", "19", "transpiled"],
          ["5", "26", "53", "10", "36", "transpiled"],
          ["6", "57", "115", "12", "69", "transpiled"],
          ["7", "120", "241", "14", "134", "transpiled"],
          ["8", "247", "–", "16", "263", "extrapolated"],
          ["9", "502", "–", "18", "520", "extrapolated"],
          ["10", "1,013", "–", "20", "1,033", "extrapolated"],
        ],
      },
      after: [
        "In one dimension, 2ⁿ grows slowly because n stays near 10. In d dimensions a generic joint distribution on n qubits per axis has 2^(dn) cells, and a generic loader would need a comparable number of gates, which is why every serious proposal relies on structure: independent or Gaussian-correlated variables, a process built step by step, or a trained circuit.",
        "Herbert’s 2021 paper, The Problem with Grover-Rudolph State Preparation for Quantum Monte-Carlo Integration, identifies a second cost. If the left-half fractions are not known in closed form and have to be estimated by classical sampling, an error ε_l in the first fraction alone shifts the mean of the loaded distribution in proportion to ε_l. Holding that shift at the target error needs about 1/ε² classical samples, so the paper proves a lower bound of order 1/ε² operations and concludes that there is no quantum speedup for estimating the mean. Its stated exceptions are integrals that can be computed analytically, where the quadratic advantage is kept, and integrands that are complex enough functions of the random variables that a speedup may remain.",
      ],
    },
    {
      heading: "Classical samples against oracle calls for three error targets",
      body: [
        "The table below puts the pieces together for the worked example. Rules used: the grid size n is the smallest whose bias is at most one tenth of the target ε, so the total error is at most 1.1ε. Classical Monte Carlo samples the truncated normal directly, with no grid, and needs N = (1.96σ/ε)² samples for about 95% confidence. Amplitude estimation uses the smallest power of two M for which Theorem 12’s bound with k = 1 is at most ε, and the median of r independent runs; r = 7 is the smallest odd number for which the median fails with probability under 5% (it is 0.028; with r = 5 it is 0.050). Each run uses Q M times, and each Q uses A once and A† once.",
      ],
      table: {
        caption: "Resource comparison for E[sin² X] on [−3, 3] (all values computed for this page; quantum CNOTs count only the uses of A and A†, not the reflections or the control wiring of Q, so they are a lower bound).",
        headers: ["Target ε", "Grid n (bias)", "Classical samples N", "M per run (bound)", "Uses of A or A† (7 runs)", "CNOTs in those uses", "N ÷ uses"],
        rows: [
          ["0.01", "5 (0.00040)", "4,625", "512 (0.0061)", "7,168", "≈ 258,000", "0.65"],
          ["0.001", "6 (0.000099)", "462,440", "4,096 (0.00076)", "57,344", "≈ 3.96 million", "8.1"],
          ["0.0001", "8 (0.0000062)", "46,243,928", "32,768 (0.000095)", "458,752", "≈ 121 million", "101"],
        ],
      },
      after: [
        "Reading the table: the quantum call count grows by a factor of 8 for each factor of 10 in precision (M doubles three times), while the classical sample count grows by 100. The crossover in calls lies between ε = 0.01 and ε = 0.001. Per call, however, a classical sample costs one Gaussian draw and one sine, while a quantum call costs hundreds of CNOTs on error-corrected hardware; at ε = 0.0001 a single run already chains 65,536 uses of A or A† coherently.",
        "The table also shows how cheap the grid itself is in qubits: going from 0.01 to 0.0001 costs three more grid qubits, and the loader grows from 26 to 247 CNOTs. In this example the integrand rotation is never the bottleneck. In a realistic pricing problem it often is, because the payoff needs comparators and arithmetic, as the circuit sizes reported by Stamatopoulos and co-authors (2,056 CNOTs with 3 sampling qubits, 149,290 with 9) show.",
        "One more comparison makes Herbert’s point concrete. If the very first Grover–Rudolph fraction (0.5 here) had to be estimated by sampling to within ε at 95% confidence, it would need 1.96² × 0.25/ε² samples: 9,604 at ε = 0.01, 960,365 at 0.001 and 96,036,473 at 0.0001. Each of those is about twice the classical Monte Carlo cost of the whole integral in the table, because the variance of a half-interval indicator (0.25) exceeds the variance of sin²(X) (0.120). Here the Gaussian’s fractions come from the error function in closed form, so this cost is avoided.",
      ],
    },
    {
      heading: "Circuits run on IBM processors, 2018 to 2020",
      body: [
        "All published hardware runs of this pipeline that this page could verify are small checks on IBM devices. None estimates an integral that a classical computer finds hard, and none uses enough Grover steps to show the 1/M scaling over a range of M. The numbers below are the authors’ reported values.",
      ],
      table: {
        caption: "Hardware runs of amplitude-estimation integration pipelines, as reported by the authors.",
        headers: ["Year", "Authors", "Device", "Problem", "What the paper reports"],
        rows: [
          ["2018", "Woerner and Egger", "IBM Q Experience", "Treasury-bill risk under an interest-rate rise", "Toy risk model run on hardware; a two-asset portfolio simulated; both said to confirm the improved convergence."],
          ["2019", "Zoufal, Lucchi and Woerner", "IBM Q Experience processors", "Training a qGAN to load a distribution", "Loader trained and tested on a simulator and on real processors; the finance use of the trained loader shown in simulation."],
          ["2020", "Stamatopoulos et al.", "IBM Q Tokyo (20 qubits)", "European call on a 2-qubit log-normal grid", "3 qubits, m = 1, 8,192 shots × 20; A used 4 CNOTs and QA 18; Richardson extrapolation cut the average error from 62% to 21%."],
          ["2020", "Carrera Vazquez and Woerner", "real hardware (not named in the abstract)", "A numerical integration example", "Simplified state preparation run on hardware; Heston-model option pricing shown in simulation."],
        ],
      },
      after: [
        "The Stamatopoulos run is the most detailed. It used qubits 6, 10 and 11 of IBM Q Tokyo, which were mutually connected, so no swaps were needed. Randomised benchmarking gave average fidelities of 99.7% for single-qubit gates and 97.8% for CNOTs. Readout mitigation reduced the error on the measured probability for A|0⟩ from about 6% to about 4%. To cancel gate errors the authors repeated each CNOT 1, 3 and 5 times (18, 54 and 90 CNOTs for QA) and extrapolated to zero noise. What it showed: the circuits are correct and error mitigation helps. What it did not show: any speedup, since with m = 1 the estimate rests on the circuits A and QA alone, and the 4-cell distribution is trivial to integrate classically.",
      ],
    },
    {
      heading: "Loaders and encodings designed to keep the speedup",
      body: [
        "Because loading and integrand encoding decide whether the oracle-call advantage survives, most later work targets them rather than the estimation step.",
      ],
      bullets: [
        "Learned loaders. Zoufal, Lucchi and Woerner (2019) train a variational circuit against a classical discriminator, a quantum generative adversarial network or qGAN, to load a distribution learned from samples. Their abstract contrasts O(2ⁿ) gates for the best known exact methods with O(poly(n)) for the trained circuit. The training cost and the accuracy of the learned distribution then enter the error budget.",
        "Process-based preparation. Carrera Vazquez and Woerner (2020) note in their abstract that existing efficient methods need log-concave distributions, empirical training or heavy quantum arithmetic, and propose a simplification of state preparation with a circuit optimisation that reduces circuit complexity for amplitude estimation, shown on a hardware integration example and on Heston-model pricing in simulation.",
        "Closed-form angles. When the cell probabilities follow from a known cumulative distribution, as for the Gaussian here, the Grover–Rudolph angles can be computed classically to machine precision without sampling, which is the exception Herbert’s analysis leaves open.",
        "Arithmetic-free integrands. The first-order sin² encoding of Stamatopoulos et al. avoids quantum arithmetic at the price of M^(−2/3) convergence. Herbert’s 2022 paper in Quantum, Quantum Monte Carlo Integration: The Full Advantage in Minimal Circuit Depth, instead expands the sum in a Fourier series and estimates each component with amplitude estimation; its abstract claims the full quadratic advantage without quantum arithmetic or phase estimation, and notes that the method is the subject of patent applications.",
        "Shallower estimation. Iterative, maximum-likelihood and low-depth amplitude estimation shorten each circuit; they are compared on the quantum amplitude estimation page.",
      ],
    },
    {
      heading: "Where classical integration still wins, and how to read claims",
      body: [
        "In the worked example the quantum computer estimates a grid sum over 2ⁿ cells. A classical computer can evaluate that same sum exactly with 2ⁿ function evaluations: 256 evaluations give the n = 8 value with bias 0.0000062, beating 46 million Monte Carlo samples and every quantum count in the table. This is not special to sin²: in one, two or three dimensions, deterministic quadrature with a few thousand points is usually far more accurate than any Monte Carlo method, classical or quantum.",
        "The fair competitor is therefore the best classical method for the specific integrand: deterministic quadrature in low dimension, quasi-Monte Carlo for smooth integrands of moderate dimension, and plain or variance-reduced Monte Carlo in high dimension. Variance reduction (control variates, importance sampling) lowers σ and with it the classical sample count by a constant factor, so a quantum estimate should be compared against the variance-reduced classical estimate, not the naive one. The quantum mean estimation page covers the quantum analogue, which also depends on the variance.",
        "The open questions are concrete. Can realistic multi-dimensional distributions be loaded with gate counts polynomial in the dimension and the precision, including all classical set-up? Can payoff and risk integrands be encoded without arithmetic that dwarfs the loader? And once each logical gate is priced on an error-corrected machine, at what precision does the factor-of-ε saving outweigh the per-call slowdown? The amplitude-estimation page discusses one published threshold estimate for derivative pricing.",
      ],
      bullets: [
        "Ask what is being counted. A claim of quadratic speedup usually counts uses of A, not gates, and not classical set-up.",
        "Ask how the distribution was loaded and who paid for the angles: closed form, sampling, training or a process circuit.",
        "Ask for the grid size and the truncation interval, and whether the reported error includes the grid bias.",
        "Ask which classical method was compared, and whether it used variance reduction or quadrature where those apply.",
        "For hardware results, ask how many Grover steps were run. A run with m = 1 or 2 checks circuits; it does not test the 1/M scaling.",
      ],
    },
  ],
  refs: [
    {
      title: "Quantum speedup of Monte Carlo methods",
      url: "https://arxiv.org/abs/1504.06987",
      publisher: "arXiv (Ashley Montanaro, 2015; DOI 10.1098/rspa.2015.0301)",
      note: "Opened 25 December 2026. Abstract page: checked the bounded-variance condition, the claim of a near-quadratic speedup over the best possible classical algorithm, the partition-function application with quantum walks, and the total variation distance application.",
    },
    {
      title: "Quantum Amplitude Amplification and Estimation",
      url: "https://arxiv.org/pdf/quant-ph/0005055",
      publisher: "arXiv (Brassard, Høyer, Mosca and Tapp, 2000)",
      note: "Opened 25 December 2026. Full text: checked Theorem 12’s bound 2πk√(a(1−a))/M + k²π²/M², the success probability of at least 8/π² for k = 1 and above 1 − 1/(2(k−1)) for k ≥ 2, and that each iteration of Q uses A once and its inverse once.",
    },
    {
      title: "Creating superpositions that correspond to efficiently integrable probability distributions",
      url: "https://arxiv.org/abs/quant-ph/0208112",
      publisher: "arXiv (Lov Grover and Terry Rudolph, 2002)",
      note: "Opened 25 December 2026. Abstract page: checked the August 2002 submission and the condition that the density be efficiently integrable, illustrated in the abstract with log-concave distributions.",
    },
    {
      title: "Quantum computational finance: Monte Carlo pricing of financial derivatives",
      url: "https://arxiv.org/abs/1805.00109",
      publisher: "arXiv (Rebentrost, Gupt and Bromley, 2018; DOI 10.1103/PhysRevA.98.022321)",
      note: "Opened 25 December 2026. Abstract page: checked the three-part claim (distributions prepared in superposition, payoffs as circuits, prices from measurement) and the quadratic speedup in steps via amplitude estimation.",
    },
    {
      title: "Quantum Risk Analysis",
      url: "https://arxiv.org/abs/1806.06893",
      publisher: "arXiv (Stefan Woerner and Daniel J. Egger, 2018; DOI 10.1038/s41534-019-0130-6)",
      note: "Opened 25 December 2026. Abstract page: checked the Value at Risk and Conditional Value at Risk setting, the O(M^(−2/3)) rate for the shortest-depth circuits approaching O(M^(−1)), and the Treasury-bill toy model run on IBM Q Experience.",
    },
    {
      title: "Option Pricing using Quantum Computers",
      url: "https://arxiv.org/pdf/1905.02666",
      publisher: "arXiv (Nikitas Stamatopoulos, Daniel J. Egger, Yue Sun, Christa Zoufal, Raban Iten, Ning Shen and Stefan Woerner, 2019; DOI 10.22331/q-2020-07-06-291)",
      note: "Opened 25 December 2026. Abstract page and full text: checked the title, authors and DOI, the truncated log-normal grid on n qubits, the sin²(c·f̃ + π/4) payoff encoding and its M^(−2/3) rate, the IBM Q Tokyo run (3 qubits, 8,192 shots × 20, 4 and 18 CNOTs, fidelities 99.7% and 97.8%, error 62% to 21%) and the Table 2 resource counts of 2,056 and 149,290 CNOTs.",
    },
    {
      title: "Quantum Generative Adversarial Networks for Learning and Loading Random Distributions",
      url: "https://arxiv.org/abs/1904.00043",
      publisher: "arXiv (Christa Zoufal, Aurélien Lucchi and Stefan Woerner, 2019; DOI 10.1038/s41534-019-0223-2)",
      note: "Opened 25 December 2026. Abstract page: checked the O(2ⁿ) against O(poly(n)) gate comparison, the hybrid quantum-classical training, and the tests on a simulator and on IBM Q Experience processors.",
    },
    {
      title: "Efficient State Preparation for Quantum Amplitude Estimation",
      url: "https://arxiv.org/abs/2005.07711",
      publisher: "arXiv (Almudena Carrera Vazquez and Stefan Woerner, 2020; DOI 10.1103/PhysRevApplied.15.034027)",
      note: "Opened 25 December 2026. Abstract page: checked the statement that costly state preparation can diminish the advantage, the listed limits of earlier methods, the hardware integration example and the Heston-model simulation.",
    },
    {
      title: "The Problem with Grover-Rudolph State Preparation for Quantum Monte-Carlo Integration",
      url: "https://arxiv.org/pdf/2101.02240",
      publisher: "arXiv (Steven Herbert, 2021)",
      note: "Opened 25 December 2026. Full text: checked the angle formula θ = arccos√f from left-half fractions, the argument that sampling those fractions costs order 1/ε², the conclusion of no speedup for the mean, and the exceptions for analytic integrals and complex integrands.",
    },
    {
      title: "Quantum Monte Carlo Integration: The Full Advantage in Minimal Circuit Depth",
      url: "https://arxiv.org/abs/2105.09100",
      publisher: "arXiv (Steven Herbert, 2021; Quantum 6, 823, 2022)",
      note: "Opened 25 December 2026. Abstract page: checked the Fourier-series decomposition with amplitude estimation per component, the claim of full quadratic advantage without arithmetic or phase estimation, and the note on patent applications.",
    },
  ],
};
