import type { DeepProfile } from "../deepTypes";

export const adiabaticQuantumComputation: DeepProfile = {
  checkedOn: "December 23, 2026",
  sections: [
    {
      heading: "What the 2000 and 2001 papers by Farhi and co-authors set up and found",
      body: [
        "The January 2000 paper by Edward Farhi, Jeffrey Goldstone, Sam Gutmann and Michael Sipser states the algorithm for satisfiability. Each clause C acts on a few bits and has an energy h_C(z) that is 0 when the clause is satisfied and 1 when it is violated, so the problem Hamiltonian H_P = Σ_C h_C is diagonal and its zero-energy states are exactly the satisfying assignments. The beginning Hamiltonian is H_B = Σᵢ dᵢ · (1 − σx⁽ⁱ⁾)/2, where dᵢ is the number of clauses that contain bit i. Its ground state is |+⟩ on every bit, the uniform superposition over all 2ⁿ strings, with energy 0. The evolution is H(t) = (1 − t/T)H_B + (t/T)H_P.",
        "The paper’s run-time criterion is T ≫ 𝓔/g_min², where g_min is the smallest gap between the two lowest levels over 0 ≤ s ≤ 1 and 𝓔 is the largest matrix element of dH/ds between the ground and first excited states. The authors note that for their examples 𝓔 is of the order of a typical eigenvalue, so the gap controls T. They state that they could not estimate the gap in general and leave open whether hard problems can be solved this way.",
        "Two of their examples became standard. For 2-SAT clauses on a ring of n bits, a symmetry argument gives g_min ≈ 4π/(3n), so the time grows as a fixed power of n. For an unstructured search version, their H_P has g_min of order 2^(−n/2) with a linear schedule, which gives a time of order 2ⁿ and no speed-up; Roland and Cerf later repaired this with a different schedule.",
        "The 2001 study by Farhi, Goldstone, Gutmann, Lapan, Lundgren and Preda moved to exact cover. Each clause on bits i, j, k requires z_i + z_j + z_k = 1: exactly one of the three bits is 1, so 3 of the 8 local assignments satisfy it. Instances were grown clause by clause, with three distinct bits drawn at random each time, until exactly one satisfying assignment remained; an instance that dropped from several solutions to none was thrown away. These instances have on average about as many clauses as bits.",
        "For 75 such instances at each n from 10 to 20, the authors searched for the run time that gives success probability 1/8 (in practice between 0.12 and 0.13) and plotted the median with 95% confidence limits; a quadratic in n fitted the medians. The 20-bit simulations needed 2,097,152 real variables. Their caveats are part of the result: the data cannot fix the asymptotic growth, quadratic medians would not show that every instance is easy, structured families showed sharp drops in success, and classical GSAT was fast on these sizes.",
      ],
    },
    {
      heading: "A fresh 8-bit exact-cover instance, traced through its spectrum",
      body: [
        "To give a worked case that the Learning Centre lessons do not use, this page generated an 8-bit instance by the 2001 procedure and kept one with no repeated clause. The clauses, with bits numbered 1 to 8 from the left, are (5,6,8), (1,7,8), (4,5,7), (5,7,8), (2,6,8), (1,4,6), (1,2,6) and (1,3,4). Checking all 256 strings leaves one solution, 00100110: bit 3 covers clause (1,3,4), bit 6 covers (5,6,8), (2,6,8), (1,4,6) and (1,2,6), and bit 7 covers the remaining three.",
        "The diagonal of H_P counts violated clauses. Over the 256 strings the counts are: 1 string with 0 violations, 5 with 1, 14 with 2, 27 with 3, 52 with 4, 58 with 5, 49 with 6, 26 with 7 and 24 with 8. The average is 5, which matches 8 clauses each violated by 5 of the 8 local patterns. The clause counts dᵢ are 4, 2, 1, 3, 3, 4, 3 and 4, summing to 24 = 3 × 8. The low levels of H_B are 0, 1, 2, 3, 3, 3: the first excited state flips bit 3, the only bit with field strength 1.",
        "The table follows the three lowest levels of H(s) = (1 − s)H_B + sH_P, from dense diagonalisation, together with the probability that the instantaneous ground state assigns to the solution string. The gap falls almost linearly from 1.0 at s = 0 to about 0.38 at s = 0.6, dips sharply to its minimum and recovers quickly. A ternary search around the dip gives g_min = 0.1895 at s = 0.7078.",
      ],
      table: {
        caption: "Spectrum of H(s) for the 8-bit exact-cover instance (energies in clause units; this page’s computation)",
        headers: ["s", "E₀", "E₁", "E₂", "Gap E₁ − E₀", "Solution weight in ground state"],
        rows: [
          ["0", "0", "1.000", "2.000", "1.000", "1/256 ≈ 0.004"],
          ["0.2", "0.972", "1.773", "2.572", "0.801", "0.006"],
          ["0.4", "1.857", "2.458", "3.048", "0.601", "0.010"],
          ["0.5", "2.239", "2.738", "3.214", "0.498", "0.016"],
          ["0.6", "2.545", "2.927", "3.277", "0.382", "0.037"],
          ["0.7", "2.658", "2.851", "3.153", "0.193", "0.302"],
          ["0.7078 (minimum)", "2.643", "2.833", "3.124", "0.1895", "0.377"],
          ["0.8", "2.088", "2.580", "2.654", "0.493", "0.861"],
          ["0.9", "1.133", "1.918", "1.921", "0.785", "0.975"],
          ["1", "0", "1.000", "1.000", "1.000", "1"],
        ],
      },
      after: [
        "The last column shows where the work happens. Between s = 0.6 and s = 0.8 the ground state’s weight on the solution climbs from 0.037 to 0.861, and the first excited state briefly carries a comparable share (0.244 at s = 0.7, about 0.21 at the minimum). This is a single avoided crossing, which is why a two-level formula fits the dynamics in the next section.",
        "One more property is visible in the matrix. Every off-diagonal element of H(s) equals −dᵢ(1 − s)/2 or 0, never positive, so H(s) is stoquastic, and the computed ground state has all 256 amplitudes positive at s = 0.3, 0.708 and 0.9. That sign structure is the reason path-integral quantum Monte Carlo can sample such ground states, which is the method Young, Knysh and Smelyanskiy used on exact cover up to 256 bits.",
      ],
    },
    {
      heading: "Success probability against total time, and how well Landau–Zener predicts it",
      body: [
        "The run was simulated by integrating the time-dependent Schrödinger equation with a second-order split-operator method: half a step of the diagonal H_P part, a full step of the H_B part applied in the Hadamard basis where it is diagonal, and another half step of H_P, with 40 steps per unit time. Doubling the step count changed no success probability by more than 1 × 10⁻⁴. The success probability is the weight on 00100110 at the end. Time is measured in units of ħ divided by one clause energy.",
        "For a comparison, treat the minimum as a two-level Landau–Zener crossing. Near s* = 0.708 the gap has the form g(s) ≈ √(g_min² + α²(s − s*)²); the second derivative of the computed gap at s*, 130.4, gives α = √(130.4 × 0.1895) ≈ 4.97 per unit s. Sweeping s at speed 1/T, the Landau–Zener probability of jumping to the upper level is exp(−πg_min²T/(2α)), so the predicted success is 1 − exp(−0.01135 T). The times for 90% and 99% success are then 2α ln 10/(πg_min²) ≈ 203 and twice that, 406.",
      ],
      table: {
        caption: "Linear schedule on the 8-bit instance: simulated success against the Landau–Zener estimate (this page’s simulation)",
        headers: ["Total time T", "Simulated success", "Landau–Zener estimate"],
        rows: [
          ["1", "0.015", "0.011"],
          ["5", "0.106", "0.055"],
          ["10", "0.176", "0.107"],
          ["20", "0.298", "0.203"],
          ["50", "0.475", "0.433"],
          ["100", "0.683", "0.679"],
          ["200", "0.891", "0.897"],
          ["T for 90%", "≈ 209", "≈ 203"],
          ["T for 99%", "≈ 420", "≈ 406"],
        ],
      },
      after: [
        "For short runs the simulation beats the two-level estimate, because the other levels also feed weight to the answer. For long runs the estimate is within 3% of the simulated times. The ratio of the 99% and 90% times, 2.02 in the simulation and exactly 2 in the formula, is the fingerprint of a single exponential crossing: each extra factor of 10 in reliability costs the same extra time.",
        "The 2000 paper’s rule of thumb gives a different kind of number. The largest matrix element of dH/ds = H_P − H_B between the two lowest levels is 2.37, reached at the minimum, so 𝓔/g_min² ≈ 66. The rule says T must be much larger than 66; the simulation says T ≈ 209 gives 90% and T ≈ 420 gives 99%. The rule sets the scale correctly, not the constant.",
        "Repetition is often cheaper than a long run. At T = 50, success is 0.475, and five independent runs (total time 250) succeed at least once with probability 1 − 0.525⁵ ≈ 0.96, better than one run of T = 250. With a classical check for each output, this is the usual way such heuristics are used.",
      ],
    },
    {
      heading: "Changing the path or the speed: three ways to run the same instance",
      body: [
        "The linear schedule spends equal time on every interval of s, including the long stretches where the gap is above 0.5. A local schedule in the sense of Roland and Cerf sets ds/dt proportional to g(s)², so it crawls through the dip and hurries elsewhere. For this instance, ∫₀¹ ds/g(s)² = 4.67, compared with 1/g_min² = 27.85 for a sweep that is uniformly as slow as the minimum demands: the local schedule wastes about a sixth as much time. The schedule was built from the computed gap on 2,001 points of s and then simulated in the same way as before.",
        "A second choice is the encoding. Exact cover can also be written with the penalty (x_a + x_b + x_c − 1)² per clause, which is 0 for one set bit, 1 for zero or two, and 4 for three. It has the same unique ground state, but its energies spread up to 32 and it contains only one- and two-bit terms, which is what an Ising machine can program. With the same H_B and a linear schedule, its minimum gap is 0.1988 at s = 0.687 and success reaches 90% at T ≈ 165.",
      ],
      table: {
        caption: "Run time for the 8-bit instance under different choices (this page’s simulations; time in clause-energy units)",
        headers: ["Choice", "Minimum gap", "T for 90%", "T for 99%"],
        rows: [
          ["Clause-count H_P, linear schedule", "0.1895 at s = 0.708", "≈ 209", "≈ 420"],
          ["Clause-count H_P, local schedule ds/dt ∝ g²", "0.1895 at s = 0.708", "≈ 37", "≈ 60"],
          ["Quadratic (Ising) H_P, linear schedule", "0.1988 at s = 0.687", "≈ 165", "not computed"],
        ],
      },
      after: [
        "The local schedule’s gain, a factor of 5.6 at 90% and 7.0 at 99%, is real but bought with information the algorithm would not have: the full gap curve. The 90% run corresponds to ε = 4.67/37.3 ≈ 0.125 in ds/dt = εg². The encoding change shows that two Hamiltonians with the same answer can need different times; here the difference is about 20%, small compared with the effect of the schedule.",
      ],
    },
    {
      heading: "Adiabatic Grover search simulated for N = 4 to 4,096",
      body: [
        "Roland and Cerf take H₀ = I − |ψ₀⟩⟨ψ₀|, with |ψ₀⟩ the uniform superposition over N items, and H_m = I − |m⟩⟨m| for the marked item. The evolution never leaves the plane spanned by |m⟩ and |ψ₀⟩, so it can be simulated exactly as a two-level problem for any N. The gap is g(s) = √(1 − 4(1 − 1/N)s(1 − s)), with minimum 1/√N at s = 1/2. Their local condition ds/dt = εg² integrates to s(u) = 1/2 + tan((2u − 1)·arctan√(N − 1))/(2√(N − 1)) for u = t/T, with total time T = (1/ε)·N/√(N − 1)·arctan√(N − 1), which approaches (π/2ε)√N. With s = t/T they show the adiabatic condition needs T ≥ N/ε, and their appendix shows the local schedule is optimal up to a constant factor.",
        "The Adiabatic Quantum Computing lesson derives these formulas. This page simulates the dynamics instead: for each N it searches for the shortest T at which the final probability of |m⟩ first reaches 90% and 99%, with the linear schedule and with the local schedule above. Each run used at least 20 exact two-by-two steps per unit time; doubling that changed the success probabilities by less than 2 × 10⁻⁶.",
      ],
      table: {
        caption: "Adiabatic search: shortest T for 90% and 99% success (this page’s simulations; time in units of the projector energy)",
        headers: ["N", "g_min", "Linear T for 90%", "Linear T for 99%", "Local T for 90%", "Local T for 99%", "Local T90 / √N"],
        rows: [
          ["4", "0.5", "9.9", "23.9", "7.6", "9.8", "3.78"],
          ["16", "0.25", "46.1", "92.8", "14.2", "18.3", "3.55"],
          ["64", "0.125", "185.5", "372.5", "27.2", "37.3", "3.40"],
          ["256", "0.0625", "749.4", "1,498.4", "54.0", "94.9", "3.37"],
          ["1,024", "0.03125", "3,000.7", "6,001.2", "110.2", "196.9", "3.44"],
          ["4,096", "0.015625", "12,007.5", "24,014.1", "227.1", "382.2", "3.55"],
        ],
      },
      after: [
        "The linear column grows by almost exactly 4 each time N grows by 4: T for 90% divided by N settles at 2.93. That is the Landau–Zener value for this crossing. Near s = 1/2 the gap is √(1/N + 4(s − 1/2)²(1 − 1/N)), so α ≈ 2, and exp(−πT/(4N)) = 0.1 gives T = (4 ln 10/π)N ≈ 2.93N; 99% needs twice that, 5.86N, which the table also shows (24,014/4,096 = 5.86).",
        "The local column grows by about 2 each time N grows by 4, the √N law. At N = 4,096 the local schedule is 53 times faster than the linear one for 90% success. The ratio T/√N wanders between 3.4 and 3.8 because the final probability oscillates with T, so the first crossing of a threshold jumps slightly between sizes; the 99% column shows this more strongly.",
        "For scale, Grover’s circuit with ⌊(π/4)√N⌋ = 50 iterations succeeds with probability 0.9999 at N = 4,096. Time units and oracle calls are different resources, so only the √N scaling compares. Search is also the one case where the gap curve is known in advance.",
      ],
    },
    {
      heading: "What the rigorous adiabatic theorems actually require",
      body: [
        "The rule T ≫ 𝓔/g_min² comes from first-order perturbation theory in 1/T. Albash and Lidar’s review calls such conditions approximate and stresses that they do not give strict inequalities; rigorous theorems instead bound the distance between the evolved state and the instantaneous eigenstate.",
        "Jansen, Ruskai and Seiler proved bounds of that kind with the gap written out, and the full text of their paper shows what appears. Their Theorem 3 bounds the error by boundary terms of the form m‖Ḣ‖/(τg²) at the two ends plus an integral over the path containing m‖Ḧ‖/(τg²) and 7m√m‖Ḣ‖²/(τg³), where τ is the total time, dots are derivatives in s and m is the multiplicity of the level. The paper says the commonly quoted criterion comes only from the first-order term, that the second-order coefficient may depend on the gap, possibly as 1/g⁶, and that in such cases its method needs τ of order 1/g³.",
        "For the search Hamiltonian the same paper works out the linear interpolation, where the error is bounded by C/(τg_min²) with g_min = 2^(−n/2), and a reparametrised schedule f with df/ds = k·g^p(f) for 1 < p < 2, where the bound improves to C/(τg_min). This is the rigorous counterpart of the Roland–Cerf schedule. The authors list conditions on the gap curve (order 1 at the ends, a single minimum, and an integral condition) and say the last one needs to be checked case by case.",
      ],
      bullets: [
        "Heuristic rule: T ≫ max‖⟨1|Ḣ|0⟩‖/g_min². Good for scale (66 against a measured 209 for 90% in the 8-bit example).",
        "Rigorous bounds: extra terms in ‖Ḧ‖/g² and ‖Ḣ‖²/g³, so a fast-changing or sharply curved path costs more than the rule suggests.",
        "Two-level crossings: Landau–Zener gives an error exponentially small in T, which is why the 8-bit success curve approaches 1 so cleanly once T passes about 200.",
      ],
    },
    {
      heading: "Universality, and why stoquastic Hamiltonians are a separate question",
      body: [
        "Aharonov, van Dam, Kempe, Landau, Lloyd and Regev posted the equivalence proof in May 2004. Their abstract states that any quantum algorithm can be simulated efficiently by adiabatic computation, so the two models are polynomially equivalent, and that the result holds for particles on a two-dimensional grid with nearest-neighbour interactions. They also note that the equivalence recasts questions about new quantum algorithms as questions about spectral gaps of sparse matrices. The Albash and Lidar review adds that the original construction used six-state particles in two dimensions and that Kempe, Kitaev and Regev later used perturbative gadgets to show that 2-local Hamiltonians on qubits suffice.",
        "These universal constructions need Hamiltonians that are not stoquastic. A Hamiltonian is stoquastic in a basis when its off-diagonal elements are all zero or negative, as in the transverse-field Ising model and in the exact-cover example above. The review describes stoquastic AQC as probably less powerful than universal quantum computation, and notes that most work to date has been in that setting. Its ground state can be taken with non-negative amplitudes, which is why classical Monte Carlo methods can often sample it.",
        "Barends and co-authors digitised both kinds on hardware: chains with random Z fields and ZZ couplings (stoquastic), and the same chains with XX couplings added, which roughly doubled the entangling gates. A gate-model computer can run either; a transverse-field annealer runs only the first.",
      ],
    },
    {
      heading: "How random instances are expected to fail at scale",
      body: [
        "Two lines of work explain why the 2001 quadratic fit did not settle the question. Young, Knysh and Smelyanskiy used quantum Monte Carlo with parallel tempering on exact cover up to N = 256 bits and found that some large instances show a first-order quantum phase transition during the sweep, with the fraction of such instances growing with N and possibly approaching 1. The Albash and Lidar review notes that exponentially small gaps often correspond to such transitions.",
        "Altshuler, Krovi and Roland studied exact cover, also called 1-in-3 SAT, near the satisfiability threshold, with clause-to-variable ratio 0.62 against a threshold of 0.6263. Writing H = H_P + λH_B with λ = (1 − s)/s, they use perturbation theory from the end of the sweep. Adding a clause can turn a solution of one instance into a local minimum of the next; perturbation theory shifts the energies of competing low-energy states differently, the first splitting appearing at fourth order in λ, so their levels cross at λ_c of order N^(−1/8), moving towards the end of the sweep as N grows. The crossing is avoided only at order equal to the Hamming distance between the competing states, which is of order N, giving a gap of order 2^(−O(N log N)) by their estimate.",
        "Their numbers also show why small simulations cannot see this. They estimate that the full predicted gap needs instances of more than about 86,000 bits, or about 5,400 bits for the splitting alone to exceed 1, while suggesting that a few hundred bits might be enough in practice because other clauses can also create crossings. Their N = 200 example has competing solutions at Hamming distance 60 with a crossing near λ ≈ 0.51.",
        "This page’s own small-size check is consistent with that warning. For 10 random unique-solution instances at each size, generated by the 2001 procedure, the median minimum gap and the median linear-schedule time for 90% success change only slowly, with the spread widening as n grows.",
      ],
      table: {
        caption: "Random unique-solution exact-cover instances, 10 per size (this page’s simulations; small sizes only)",
        headers: ["Bits n", "Median clauses", "Median g_min", "Range of g_min", "Median T for 90%", "Range of T for 90%"],
        rows: [
          ["6", "6", "0.238", "0.160 to 0.500", "108", "43 to 239"],
          ["8", "7", "0.211", "0.157 to 0.270", "149", "104 to 287"],
          ["10", "8", "0.184", "0.136 to 0.209", "214", "176 to 433"],
          ["12", "11", "0.171", "0.095 to 0.278", "304", "181 to 977"],
        ],
      },
      after: [
        "Nothing in this table distinguishes polynomial from exponential growth, for the same reason the 2001 authors gave: the sizes are far too small. What it does show is that the slowest instance at each size pulls away from the median, which is how a hard tail starts.",
      ],
    },
    {
      heading: "What hardware runs have shown, and what they have not",
      body: [
        "No device runs ideal closed-system AQC. Two experiments test the ingredients directly; the values below are the authors’ reported results.",
      ],
      table: {
        caption: "Hardware experiments on adiabatic evolution (authors’ reported values)",
        headers: ["Paper", "Device", "Size", "What was reported", "What it does not show"],
        rows: [
          ["Barends et al., posted 2015", "Superconducting Xmon chain, digitised (gate-model) evolution", "Up to 9 qubits, up to about 1,000 gates", "Random stoquastic chains: success measure 0.296 ± 0.007 at 6 qubits against 0.168 for random guessing, 0.122 ± 0.006 at 9 qubits against 0.074; a non-stoquastic 6-qubit case gave 0.380 against 0.335", "Any speed-up; the gate error limited the runs to 2 to 5 Trotter steps"],
          ["King et al., 2022 (authors mostly at D-Wave Systems)", "Flux-qubit annealer at 10 to 30 mK, one-dimensional transverse-field Ising chain", "Up to 2,000 qubits; anneals of about 5 to 40 ns", "Kink statistics matching the quantum Kibble–Zurek prediction for closed-system dynamics with no fitting parameters; chains of 8 to 32 qubits consistent with a Landau–Zener transition at the minimum gap; slower anneals cross over to open-system behaviour", "Computational advantage; the chain is a solvable model chosen for comparison with theory"],
        ],
      },
      after: [
        "Barends and co-authors describe the digital approach as compatible with future error-corrected computers, where the gate count is in principle unconstrained; on their device, larger systems had to use fewer Trotter steps. King and co-authors show that a large annealer can follow coherent closed-system physics on anneals of tens of nanoseconds, which is a statement about the device, not about solving hard instances faster than classical solvers.",
        "Real annealers add finite temperature, control errors and readout errors to the closed-system model. A minimum gap must be large compared with the thermal energy for the ground state to survive, and a gap that shrinks with problem size works against that at every scale. The Annealing versus Gate Models lesson covers embedding and the benchmarking record.",
      ],
    },
    {
      heading: "Questions to ask of an adiabatic or annealing speed-up claim",
      body: [
        "Each item below is a way an apparent success can mislead.",
      ],
      bullets: [
        "What is the minimum gap, and how does it scale? A single instance tells you a time, not a law. The 2001 study, the 8-bit example and the small-size table all fit gently growing times at small n.",
        "Which schedule was used, and was it tuned with knowledge of the instance? The local schedule on this page needed the full spectrum, which cost more than solving the problem.",
        "Is the reported time to one success or to a target probability? Repeated short runs can beat one long run.",
        "Was the evolution coherent and closed, or open at finite temperature? Only the first is covered by the adiabatic theorem.",
        "Is the Hamiltonian stoquastic? If so, quantum Monte Carlo and other classical methods may be able to sample the same ground states.",
        "What does the best classical solver do on the same instances, run for the same wall-clock time? Farhi’s 2001 paper already reported that GSAT was fast on 20-bit exact cover.",
      ],
      code: {
        caption: "Minimum gap and linear-schedule success for the 8-bit instance. Run on 23 December 2026 with Python 3.13, NumPy 2.5.3",
        lines: [
          "import numpy as np",
          "n, C = 8, [(5,6,8),(1,7,8),(4,5,7),(5,7,8),(2,6,8),(1,4,6),(1,2,6),(1,3,4)]",
          "bits = (np.arange(2**n)[:, None] >> np.arange(n)[::-1]) & 1",
          "hp = sum((bits[:, [a-1, b-1, c-1]].sum(1) != 1) for a, b, c in C).astype(float)",
          "d = np.bincount([i-1 for c in C for i in c], minlength=n).astype(float)",
          "W = np.array([[1.]]); h1 = np.array([[1, 1], [1, -1]])/np.sqrt(2)",
          "for _ in range(n): W = np.kron(W, h1)        # Hadamard on all qubits",
          "hb = bits @ d                                 # H_B is diagonal after W",
          "HB = W @ np.diag(hb) @ W",
          "gap = lambda s: np.diff(np.linalg.eigvalsh((1-s)*HB + s*np.diag(hp))[:2])[0]",
          "ss = np.linspace(0, 1, 1001); g = [gap(s) for s in ss]",
          "print(\"min gap %.4f at s = %.3f\" % (min(g), ss[int(np.argmin(g))]))",
          "def success(T):",
          "    steps = int(40*T); dt = T/steps; psi = np.ones(2**n, complex)/2**(n/2)",
          "    for k in range(steps):",
          "        s = (k+0.5)/steps; psi *= np.exp(-0.5j*dt*s*hp)",
          "        psi = W @ (np.exp(-1j*dt*(1-s)*hb)*(W @ psi)); psi *= np.exp(-0.5j*dt*s*hp)",
          "    return abs(psi[int(np.argmin(hp))])**2",
          "for T in (10, 50, 200): print(\"T = %3d  success = %.3f\" % (T, success(T)))",
          "# output: min gap 0.1895 at s = 0.708",
          "# T =  10  success = 0.176 | T =  50  success = 0.475 | T = 200  success = 0.891",
        ],
      },
    },
  ],
  refs: [
    { title: "Quantum Computation by Adiabatic Evolution", url: "https://arxiv.org/pdf/quant-ph/0001106", publisher: "arXiv quant-ph/0001106, E. Farhi, J. Goldstone, S. Gutmann, M. Sipser (2000)", note: "Opened 23 December 2026. Full text: H_B as a sum of (1 − σx)/2 terms weighted by clause counts, H_P as the number of violated clauses, the criterion T ≫ 𝓔/g_min², g_min ≈ 4π/(3n) for 2-SAT on a ring, g_min of order 2^(−n/2) for the search version, and the statement that the gap cannot be estimated in general." },
    { title: "A Quantum Adiabatic Evolution Algorithm Applied to Random Instances of an NP-Complete Problem", url: "https://arxiv.org/pdf/quant-ph/0104129", publisher: "arXiv quant-ph/0104129, E. Farhi, J. Goldstone, S. Gutmann, J. Lapan, A. Lundgren, D. Preda (2001; shorter version in Science, 20 April 2001)", note: "Opened 23 December 2026. Full text: the exact-cover clause z_i + z_j + z_k = 1, the unique-solution instance generation, 75 instances per size for n = 10 to 20, the success target 1/8, the quadratic fit of median times, 2,097,152 real variables at 20 bits, and the authors’ caveats including fast classical GSAT runs." },
    { title: "Quantum Search by Local Adiabatic Evolution", url: "https://arxiv.org/pdf/quant-ph/0107015", publisher: "arXiv quant-ph/0107015, J. Roland and N. J. Cerf (2001)", note: "Opened 23 December 2026. Full text: H₀ = I − |ψ₀⟩⟨ψ₀|, H_m = I − |m⟩⟨m|, the gap formula with minimum 1/√N, the local condition ds/dt = εg², the closed-form t(s) and T → (π/2ε)√N, T ≥ N/ε for the linear schedule, and the appendix optimality argument." },
    { title: "Bounds for the adiabatic approximation with applications to quantum computation", url: "https://arxiv.org/pdf/quant-ph/0603175", publisher: "arXiv quant-ph/0603175, S. Jansen, M. B. Ruskai, R. Seiler (2006, revised 2007)", note: "Opened 23 December 2026. Full text: Theorem 3’s boundary terms in ‖Ḣ‖/(τg²) and integral terms in ‖Ḧ‖/g² and ‖Ḣ‖²/g³, the remark that the usual criterion is first-order only and that a 1/g⁶ second-order coefficient would need τ of order 1/g³, and the search example with the reparametrised schedule giving C/(τg_min)." },
    { title: "Adiabatic Quantum Computation is Equivalent to Standard Quantum Computation", url: "https://arxiv.org/abs/quant-ph/0405098", publisher: "arXiv quant-ph/0405098, D. Aharonov, W. van Dam, J. Kempe, Z. Landau, S. Lloyd, O. Regev (submitted 18 May 2004)", note: "Opened 23 December 2026. Abstract page only: polynomial equivalence of adiabatic and circuit computation, the extension to nearest-neighbour interactions on a two-dimensional grid, and the remark that algorithm questions become questions about spectral gaps of sparse matrices." },
    { title: "Adiabatic Quantum Computing", url: "https://arxiv.org/pdf/1611.04471", publisher: "arXiv 1611.04471, T. Albash and D. A. Lidar (2016, revised 2018)", note: "Opened 23 December 2026. Full text, first part: the traditional adiabatic condition described as approximate, the definition of stoquastic Hamiltonians and the view that stoquastic AQC is probably less powerful, the separation of closed-system AQC from open-system annealing, six-state particles and the 2-local qubit result of Kempe, Kitaev and Regev, and exact cover listed with undetermined speed-up." },
    { title: "Adiabatic quantum optimization fails for random instances of NP-complete problems", url: "https://arxiv.org/pdf/0908.2782", publisher: "arXiv 0908.2782, B. Altshuler, H. Krovi, J. Roland (2009)", note: "Opened 23 December 2026. Full text: exact cover (1-in-3 SAT) at ratio 0.62, perturbation in λ = (1 − s)/s with fourth-order splitting, crossing at λ_c of order N^(−1/8), gap of order 2^(−O(N log N)), the N = 200 example, and the size estimates of about 86,000 and 5,400 bits." },
    { title: "First order phase transition in the Quantum Adiabatic Algorithm", url: "https://arxiv.org/abs/0910.1378v2", publisher: "arXiv 0910.1378, A. P. Young, S. Knysh, V. N. Smelyanskiy (2009, revised 2010)", note: "Opened 23 December 2026. Abstract page only: quantum Monte Carlo with parallel tempering on exact cover up to N = 256, a first-order transition in some large instances, and a fraction of such instances that grows with N and may approach 1." },
    { title: "Digitized adiabatic quantum computing with a superconducting circuit", url: "https://arxiv.org/pdf/1511.03316", publisher: "arXiv 1511.03316, R. Barends and co-authors, J. M. Martinis last author (posted November 2015)", note: "Opened 23 December 2026. Full text: up to nine qubits and about 10³ gates, stoquastic and non-stoquastic chains, the reported success measures 0.296 ± 0.007 (6 qubits) and 0.122 ± 0.006 (9 qubits) against random 0.168 and 0.074, the non-stoquastic 0.380 against 0.335, and the compatibility with error correction." },
    { title: "Coherent quantum annealing in a programmable 2000-qubit Ising chain", url: "https://arxiv.org/pdf/2202.05847", publisher: "arXiv 2202.05847, A. D. King and co-authors, most at D-Wave Systems, M. H. Amin last author (2022)", note: "Opened 23 December 2026. Full text: chains of up to 2,000 flux qubits (L = 512 and 2,000 for kink statistics, 8 to 32 for the Landau–Zener analysis), anneal times of about 5 to 40 ns in the main figures, operating temperatures of 10 to 30 mK, quantitative agreement with the closed-system model with no fitting parameters, and the anti-Kibble–Zurek crossover for slower anneals." },
  ],
};
