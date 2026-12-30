import type { DeepProfile } from "../deepTypes";

export const zhouQaoaPerformanceMechanism2020Deep: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "Two claims in one paper: a search rule and a mechanism",
      body: [
        "The paper makes two separate claims and supports both with numerics, not proofs. The first is about the classical outer loop of QAOA. If you optimise depth p first and use its answer to start depth p + 1, the optimiser lands on a quasi-optimal set of angles at a cost the authors describe as polynomial in p, while starting from random angles needs a number of attempts that grows exponentially in p. The word “quasi-optimal” matters: the authors checked their heuristic optima against tens of thousands of random starts on 16-vertex graphs and found that the heuristics usually matched the best value seen, which is evidence, not a guarantee of the global optimum.",
        "The second claim is about what the optimised circuit physically does. Good angles look like a discretised annealing schedule, so in the easy regime QAOA behaves like a fast, tuned adiabatic sweep. On instances where the annealing path has a tiny gap, though, the optimised circuit does not slow down as the adiabatic theorem would require. Instead it moves population out of the ground state before the narrow avoided crossing and brings it back on the far side, a non-adiabatic route that the authors identify by reading the p = 40 angles as an annealing path for a 14-vertex example.",
        "Both claims are tied to a specific setting, which is worth stating precisely before using them:",
      ],
      bullets: [
        "Problem: Max-Cut on random 3-regular graphs, unweighted (u3R) or with weights uniform in [0, 1] (w3R), plus one weighted 4-regular test graph, complete graphs with random weights in Appendix A, and maximum independent set in Appendix H.",
        "Cost and mixer: H_C = Σ (w_ij/2)(1 − Z_iZ_j), H_B = Σ X_j, starting state |+⟩^⊗N, phase e^(−iγH_C) then mixer e^(−iβH_B) in each layer.",
        "Search ranges for unweighted graphs: γ ∈ [−π/2, π/2) and β ∈ [−π/4, π/4), using the time-reversal symmetry F(γ, β) = F(−γ, −β) and the Z₂ symmetry of Max-Cut.",
        "Optimiser: BFGS with finite-difference gradients; Nelder–Mead and Bayesian optimisation were also tried in Appendix E.",
        "Sizes: 8 to 22 vertices for performance, 10 to 18 for the annealing comparison, all simulated exactly.",
      ],
    },
    {
      heading: "INTERP and FOURIER written out, with one step done by hand",
      body: [
        "INTERP, from Appendix B of the paper, treats the depth-p optimum γ*₁…γ*_p as samples of a curve on [0, 1] and evaluates the straight-line interpolation of that curve at p + 1 points. With the convention γ*₀ = γ*_(p+1) = 0, the starting value for layer i at depth p + 1 is γ′_i = ((i − 1)/p)·γ*_(i−1) + ((p − i + 1)/p)·γ*_i, for i = 1 to p + 1, and the same formula is used for β. The two zero boundary values only ever multiply a weight of zero, so the first new angle equals the old first angle and the last new angle equals the old last angle.",
        "Here is one step on the 10-vertex graph used throughout this page (defined in the next section). The optimum at p = 2 is γ* = (0.494, 0.928), β* = (0.486, 0.253). For p + 1 = 3: γ′₁ = 0 × 0 + 1 × 0.494 = 0.494; γ′₂ = ½ × 0.494 + ½ × 0.928 = 0.711; γ′₃ = 1 × 0.928 + 0 × 0 = 0.928. The β values become 0.486, 0.3695 and 0.253. Before any optimisation, this starting point already gives r = 0.8559, higher than the p = 2 optimum of 0.8396. BFGS then moves it to γ = (0.417, 0.872, 1.059), β = (0.554, 0.380, 0.205) with r = 0.8783.",
        "FOURIER stores 2q amplitudes instead of 2p angles: γ_i = Σ_k u_k sin[(k − ½)(i − ½)π/p] and β_i = Σ_k v_k cos[(k − ½)(i − ½)π/p], for k = 1 to q. At p = 1 there is one term, so γ₁ = u₁ sin(π/4) and β₁ = v₁ cos(π/4); on this page’s graph the p = 1 optimum γ = 0.588, β = 0.365 corresponds to u₁ = 0.832 and v₁ = 0.516. To move to p + 1, the depth-p amplitudes are kept and one new zero amplitude is appended; because the sine and cosine arguments depend on p, the same amplitudes describe a smooth curve sampled more finely. FOURIER[q, R] adds R restarts from perturbed copies of the best amplitudes, with perturbations drawn from normal distributions whose widths equal the amplitudes themselves, scaled by α = 0.6.",
        "The paper reports that FOURIER has a slight edge on Max-Cut and that INTERP may do better on other problems. On the small graph below, both reached the same optimum to four decimal places at every depth from 2 to 6, with similar numbers of function calls.",
      ],
    },
    {
      heading: "A 10-vertex test graph: interpolation against random starts",
      body: [
        "To see the first claim at work, this page uses a 3-regular graph on 10 vertices that is not used in the site’s lessons. Its 15 edges are 0–2, 0–5, 0–7, 1–4, 1–5, 1–6, 2–3, 2–9, 3–4, 3–9, 4–8, 5–7, 6–8, 6–9 and 7–8. It contains two triangles, (0, 5, 7) and (2, 3, 9), and one 4-cycle. A cut can separate at most two of a triangle’s three edges, so at least two edges are always uncut and the maximum cut is at most 13. A brute-force search over all 1,024 bit strings confirms that 13 is reached, by exactly two strings: the set {2, 4, 5, 6, 7} against the rest, and its complement. Eight strings cut 12 edges and 40 cut 11.",
        "A uniformly random assignment cuts 7.5 edges on average, a ratio of 0.577, and finds the best cut with probability 2/1,024 ≈ 0.002. The QAOA simulation below uses the paper’s cost, mixer and angle ranges, SciPy’s BFGS with its default finite-difference gradients, and exact state vectors. The p = 1 angles were found by a 121 × 61 grid followed by BFGS; each higher depth started from INTERP. For comparison, 100 random starts per depth were drawn uniformly from the same ranges, and a random run counts as a hit if it ended within 0.001 of the INTERP value of ⟨C⟩.",
      ],
      table: {
        caption: "QAOA on this page’s 10-vertex 3-regular graph (C_max = 13), computed for this page with exact simulation and SciPy BFGS. “Calls” are objective evaluations reported by the optimiser for one run. Random starts use seed 2026.",
        headers: ["Depth p", "INTERP r", "P(best cut)", "INTERP calls", "FOURIER calls", "Random hits of 100", "Random median r", "Random median calls"],
        rows: [
          ["1", "0.7753", "0.038", "21 (after grid)", "–", "89", "0.7753", "33"],
          ["2", "0.8396", "0.123", "80", "60", "31", "0.8311", "115"],
          ["3", "0.8783", "0.274", "133", "119", "17", "0.8736", "301"],
          ["4", "0.9155", "0.507", "180", "198", "4", "0.8888", "576"],
          ["5", "0.9490", "0.666", "253", "253", "1", "0.9148", "951"],
          ["6", "0.9708", "0.787", "312", "325", "1", "0.9340", "1,280"],
        ],
      },
      after: [
        "The hit rate falls from 89% to 1% over six layers. Read as the expected number of random runs needed for one hit, that is 1.1, 3.2, 5.9, 25 and 100 runs for p = 1 to 5; a least-squares fit of the logarithm gives about 0.32 × 3.0^p. That is the same kind of growth as the paper’s fit of 0.42 × 2.63^p for 16-vertex unweighted graphs, but the two numbers are not directly comparable: the paper used 40 instances, 40,000 runs each and a median over instances, while this is one graph with 100 runs and only one hit at the last two depths.",
        "The cost difference adds up. Climbing from p = 1 to p = 5 by interpolation took 667 objective calls in total. Getting one hit at p = 5 from random starts would take, on these rates, about 100 runs of 951 calls, roughly 95,000 calls. Every one of those calls is a full expectation value, which on hardware means thousands of shots, so the gap between the two strategies is the difference between a feasible and an infeasible experiment.",
        "The second column also shows the paper’s depth trend on a small scale: the error 1 − r drops from 0.225 at p = 1 to 0.029 at p = 6, and the chance of reading out the best cut in one shot rises from 4% to 79%. Since a graph this small has only 15 edges, this says nothing about large graphs; it is an illustration of the behaviour the paper measured on graphs up to 22 vertices.",
      ],
    },
    {
      heading: "Reading the optimised angles as an annealing schedule",
      body: [
        "The paper’s Figure 2 shows optimal γ rising and β falling with the layer index, and Equation 14 turns the angles into an annealing path: the fraction of the Hamiltonian that is cost rather than mixer at the middle of layer i is f_i = γ_i/(|γ_i| + |β_i|), and the total evolution time is T_p = Σ (|γ_i| + |β_i|). An annealer moves f from 0 to 1. If QAOA is acting like an annealer, its f_i values should rise steadily from layer to layer.",
        "On this page’s graph at p = 6 they do. The γ values climb from 0.357 to 0.981 and the β values fall from 0.597 to 0.181, so f rises monotonically from 0.374 to 0.845, and T_6 = 7.14. The schedule never starts at f = 0 or ends at f = 1, because a finite-depth circuit spends its first layer already partly on the cost and its last layer still partly mixing, the same behaviour the paper shows for its 16-vertex example.",
      ],
      table: {
        caption: "Optimal p = 6 angles on this page’s graph and the annealing fraction f_i = γ_i/(|γ_i| + |β_i|), computed for this page. Last column: the fixed angles that Wurtz and Lykov (2021) tabulate for 3-regular graphs, used here without any optimisation, and the ratio they give on this graph.",
        headers: ["Layer i", "γ_i", "β_i", "f_i", "Fixed-angle check (Wurtz–Lykov)"],
        rows: [
          ["1", "0.357", "0.597", "0.374", "p = 1 angles (0.616, 0.393): r = 0.7733 vs optimum 0.7753"],
          ["2", "0.701", "0.518", "0.575", "p = 2 angles: r = 0.8341 vs optimum 0.8396"],
          ["3", "0.786", "0.482", "0.620", "p = 3 angles: r = 0.8724 vs optimum 0.8783"],
          ["4", "0.834", "0.433", "0.658", "–"],
          ["5", "0.908", "0.360", "0.716", "–"],
          ["6", "0.981", "0.181", "0.845", "–"],
        ],
      },
      after: [
        "The last column checks the follow-up idea that angles are nearly universal for a graph family. Wurtz and Lykov computed angles that are optimal for the tree-like neighbourhood of an edge in an infinite 3-regular graph. Dropped onto this 10-vertex graph, which has triangles and is therefore not tree-like, they lose less than 0.006 in ratio at each of p = 1, 2 and 3. This is consistent with the concentration result of Brandão and co-authors, and it is the practical reason later work often skips optimisation for 3-regular Max-Cut and starts from published angles.",
      ],
    },
    {
      heading: "The same graph under slow annealing: a large-gap instance",
      body: [
        "The mechanism claim compares QAOA with annealing along H(s) = −[sH_C + (1 − s)H_B], with s = t/T moving linearly from 0 to 1. Both Hamiltonians commute with the parity operator X⊗X⊗…⊗X, and the starting state is even, so only the 512-dimensional even sector matters. Diagonalising there on a grid of 201 values of s gives a minimum gap of Δ_min ≈ 0.58, near s ≈ 0.64. That puts this graph in the large-gap class; the paper reports Δ_min ≳ 0.2 for all its unweighted 3-regular instances. The adiabatic estimate 1/Δ²_min is only about 3, so no gap trouble is expected.",
        "Simulating the sweep with a second-order Trotter step of size 1/40 (halving the step changed the success probability by less than 10⁻⁴) gives the success probabilities below. The time-to-solution uses the paper’s definition, TTS = T · ln(0.01)/ln(1 − P), the time needed to see the best cut with 99% confidence by repeating the run.",
      ],
      table: {
        caption: "Linear quantum annealing against optimised QAOA on this page’s 10-vertex graph, computed for this page. For QAOA, T_p = Σ(|γ_i| + |β_i|) as in the paper. TTS = T ln(0.01)/ln(1 − P), with TTS = T once P ≥ 0.99.",
        headers: ["Method", "Total time T", "P(best cut)", "Time-to-solution"],
        rows: [
          ["Annealing", "4", "0.100", "174.1"],
          ["Annealing", "8", "0.329", "92.5"],
          ["Annealing", "16", "0.800", "45.8 (best of the times tried)"],
          ["Annealing", "24", "0.855", "57.2"],
          ["Annealing", "64", "0.994", "64.0"],
          ["QAOA p = 2", "2.16", "0.123", "76.0"],
          ["QAOA p = 4", "4.81", "0.507", "31.4"],
          ["QAOA p = 6", "7.14", "0.787", "21.3"],
        ],
      },
      after: [
        "QAOA at p = 6 reaches nearly the success probability that annealing reaches at T = 16, in less than half the evolution time, and its time-to-solution is lower by a factor of about 2.2. That is the ordinary large-gap behaviour in the paper: an optimised schedule beats a linear one by a modest factor, and the two methods’ times-to-solution move together, which is what the paper’s correlation of about 0.91 across instances expresses.",
        "The dramatic part of the paper lives elsewhere, in weighted graphs whose gaps fall to 10⁻³ or 10⁻⁸. There 1/Δ²_min is 10⁶ or 10¹⁶, so a sweep slow enough to stay adiabatic is hopeless, while the authors’ optimised QAOA time-to-solution stayed roughly flat. Finding such an instance needed sampling about a thousand weighted graphs per size in the paper; this page’s unweighted graph cannot show it, which is itself a useful reminder that the mechanism result is about a subset of hard instances, not typical ones.",
      ],
    },
    {
      heading: "The interpolation loop as code",
      body: [
        "The listing below is the whole method used for the INTERP column above, reduced to p = 1 to 4. It simulates the state vector directly, applying the phase as a diagonal multiply and the mixer as a single-qubit rotation on each tensor axis, and hands the negative expected cut to SciPy’s BFGS.",
      ],
      code: {
        caption: "Run on 29 December 2026 with Python 3.13 and NumPy 2.5.3 (and SciPy 1.18.1).",
        lines: [
          "import numpy as np",
          "from scipy.optimize import minimize",
          "n = 10",
          "E = [(0,2),(0,5),(0,7),(1,4),(1,5),(1,6),(2,3),(2,9),(3,4),(3,9),(4,8),(5,7),(6,8),(6,9),(7,8)]",
          "bits = (np.arange(2**n)[:, None] >> np.arange(n)) & 1",
          "C = sum((bits[:, i] != bits[:, j]).astype(float) for i, j in E)   # cut size of each string",
          "def F(x):                                       # <C> after p layers, x = (γ1..γp, β1..βp)",
          "    p = len(x) // 2; psi = np.full(2**n, 2**(-n / 2), dtype=complex)",
          "    for g, b in zip(x[:p], x[p:]):",
          "        t = (psi * np.exp(-1j * g * C)).reshape([2] * n)",
          "        for ax in range(n):                     # exp(-iβX) on qubit ax",
          "            t0, t1 = np.take(t, 0, axis=ax), np.take(t, 1, axis=ax)",
          "            t = np.stack([np.cos(b) * t0 - 1j * np.sin(b) * t1, np.cos(b) * t1 - 1j * np.sin(b) * t0], axis=ax)",
          "        psi = t.reshape(-1)",
          "    return np.abs(psi)**2 @ C",
          "def interp(v):                                  # INTERP: p angles -> p + 1 starting angles",
          "    p = len(v); w = np.concatenate([[0], v, [0]])",
          "    return np.array([(i - 1) / p * w[i - 1] + (p - i + 1) / p * w[i] for i in range(1, p + 2)])",
          "x = np.array([0.5, 0.4])                        # p = 1 start",
          "for p in range(1, 5):",
          "    r = minimize(lambda y: -F(y), x, method='BFGS')",
          "    g, b = r.x[:p], r.x[p:]",
          "    print(f'p={p} r={-r.fun / C.max():.4f} calls={r.nfev} γ={np.round(g, 3)} β={np.round(b, 3)}')",
          "    x = np.concatenate([interp(g), interp(b)])",
        ],
      },
      after: [
        "It printed r = 0.7753, 0.8396, 0.8783 and 0.9155 for p = 1 to 4, using 21, 80, 133 and 180 objective calls, with final angles γ = (0.425, 0.778, 0.896, 0.954) and β = (0.589, 0.500, 0.424, 0.246) at p = 4. Starting p = 1 from (0.5, 0.4) instead of a grid reached the same p = 1 optimum, γ = 0.588 and β = 0.365.",
      ],
    },
    {
      heading: "What later papers confirmed, sharpened or qualified",
      body: [
        "The paper’s observations about angles have held up well and have been made more precise. Its mechanism result has mostly been cited rather than extended, and its implementation proposal was followed by experiments that changed the problem from Max-Cut to independent set. The table lists the follow-ups opened for this page, with their own reported numbers.",
      ],
      table: {
        caption: "Selected follow-up work, with each paper’s own reported results.",
        headers: ["Year", "Authors", "What they reported", "Relation to Zhou et al."],
        rows: [
          ["2018 (preprint)", "Brandão, Broughton, Farhi, Gutmann, Neven", "For fixed angles the QAOA objective concentrates over typical instances; angles good at 10 bits stay good at 24 bits", "Explains why optimal angles cluster across instances"],
          ["2021", "Wurtz, Love (Phys. Rev. A)", "Worst-case ratio on 3-regular graphs at least 0.7559 at p = 2; 0.7924 at p = 3 under a conjecture", "Rigorous bounds for low depths the paper simulated"],
          ["2021 (preprint)", "Wurtz, Lykov", "Fixed angles for 3-regular graphs up to p = 11, with guarantees rising from 0.6925 to 0.8828", "Turns the angle pattern into a lookup table"],
          ["2021", "Sack, Serbyn (Quantum 5, 491)", "Trotterised-annealing starts avoid false minima and match the best of exponentially many random starts", "Builds on the annealing reading of the angles"],
          ["2021 (preprint)", "Galda, Liu, Lykov, Alexeev, Safro", "At p = 1, angles from 6-node graphs moved to 64-node graphs lost about 1 to 2% in ratio", "Parameter transfer via local subgraphs"],
          ["2023", "Shaydulin, Lotshaw, Larson, Ostrowski, Humble", "On 34,701 weighted instances up to 20 nodes, one transferred angle set cost a median 2.0 points; one local optimisation from it matched exhaustive search in 96.35% of cases", "Transfer for the weighted graphs where the paper found slower decay"],
          ["2020", "Pagano et al. (PNAS)", "QAOA on up to 40 trapped ions; p = 2 at 20 ions used a bootstrapping rule from lower depth", "Hardware use of depth-to-depth initialisation"],
          ["2022", "Ebadi et al. (Science)", "Variational optimisation of independent set on up to 289 Rydberg atoms; authors claim a superlinear speedup over simulated annealing on the hardest graphs", "Same group’s platform, different problem"],
        ],
      },
      after: [
        "Harrigan and co-authors at Google, in Nature Physics in 2021, ran QAOA on up to 23 superconducting qubits and found that performance on hardware-native graphs held steady with size and improved with depth, while compiled Max-Cut and Sherrington–Kirkpatrick instances degraded with size; that work is summarised on its own page. The 2023 review by Blekos and co-authors surveys QAOA’s performance analysis, its variants and the effects of hardware noise more broadly, and is a good next stop after this paper.",
      ],
    },
    {
      heading: "Ways the paper is misread",
      body: [
        "Because the paper is long and its figures are striking, several shortened versions of its message circulate. Each of the following goes beyond what the text supports:",
      ],
      bullets: [
        "“QAOA beats quantum annealing.” The comparison is with annealing along a fixed linear-in-s path, on simulated instances of 10 to 18 vertices. Annealing with an optimised schedule can also use diabatic transitions, and the paper’s own example shows annealing at T near 40 doing far better than the adiabatic estimate.",
        "“QAOA is exponentially accurate in p.” The roughly exponential decay of 1 − r is an average over unweighted graphs up to 22 vertices. Weighted graphs decayed more slowly, some instances plateaued, and the decay constant depended on size in a way the authors could not pin down.",
        "“INTERP finds the global optimum.” It found the best optimum the authors could find with very many random starts, on small instances. It is a heuristic with no guarantee.",
        "“The paper shows quantum advantage for Max-Cut.” It does not claim this. It quotes classical guarantees of 0.87856 (Goemans–Williamson) and 0.9326 for 3-regular graphs and notes that exact classical solvers handle about 100 vertices.",
        "“The Rydberg proposal was carried out.” The 2022 Rydberg experiment by the same group studied maximum independent set, which suits the blockade interaction natively, not the Max-Cut gate scheme analysed here.",
      ],
    },
    {
      heading: "Questions the paper left open",
      body: [
        "The authors flag the most important one themselves: whether 1 − r keeps falling exponentially with p as the number of vertices grows. Sizes of 22 vertices or fewer cannot separate a constant p₀ from one that grows with N, and if p₀ grows with N, the depth needed for a fixed accuracy grows too. Results proved for large graphs at fixed depth, such as the Wurtz–Love bounds and the fixed-angle tables, describe the opposite limit, so the regime of large p on large N remains mostly unmeasured.",
        "A second open point is how often hard, small-gap instances arise and whether QAOA’s gap-independent time-to-solution survives on them at larger sizes and with noise. The paper found such instances only among weighted graphs and only by sampling a thousand per size; a non-adiabatic route needs well-tuned angles, and on hardware those angles are found from noisy shot averages.",
        "Finally, the cost model is still debated. Counting optimiser runs, as the paper does, ignores the shots per evaluation and the drift of real devices. Measured against that full cost, fixed or transferred angles of the kind later papers tabulated may beat any optimisation at all for well-studied graph families, which would make the paper’s heuristics most useful where no such table exists.",
      ],
    },
  ],
  refs: [
    { title: "Quantum Approximate Optimization Algorithm: Performance, Mechanism, and Implementation on Near-Term Devices (arXiv abstract page)", url: "https://arxiv.org/abs/1812.01041", publisher: "arXiv", note: "Opened 29 December 2026. Confirmed the title, the five authors, submission on 3 December 2018, version 2 of 9 November 2019, the DOI 10.1103/PhysRevX.10.021067, and the abstract’s claims about polynomial-cost initialisation, exponential random starts, non-adiabatic mechanisms and a neutral-atom proposal for a few hundred vertices." },
    { title: "Quantum Approximate Optimization Algorithm: Performance, Mechanism, and Implementation on Near-Term Devices (full text)", url: "https://arxiv.org/pdf/1812.01041", publisher: "arXiv", note: "Opened 29 December 2026. Full text read in two parts. Checked the affiliations, the cost and mixer definitions, the symmetry ranges, the INTERP and FOURIER formulas and FOURIER[q, R] with α = 0.6, BFGS with finite differences, the 40-instance and 40,000-run random-start test and its fits 0.42 × 2.63^p and 0.55 × 4.26^p, the 8 to 22 vertex performance study and decay forms, the 1,000-instance annealing comparison, gaps near 10⁻⁸, ρ ≈ 0.91, the 14-vertex diabatic-bump example, the time-to-solution definitions, the Rydberg estimates and the stated open questions." },
    { title: "For Fixed Control Parameters the Quantum Approximate Optimization Algorithm’s Objective Function Value Concentrates for Typical Instances", url: "https://arxiv.org/abs/1812.04170", publisher: "arXiv", note: "Opened 29 December 2026. Checked the authors (Brandão, Broughton, Farhi, Gutmann, Neven), submission on 11 December 2018, the concentration claim for fixed parameters on large 3-regular graphs, and the statement that angles good at 10 bits remain good at 24 bits." },
    { title: "MAXCUT QAOA performance guarantees for p > 1", url: "https://arxiv.org/abs/2010.11209", publisher: "arXiv (DOI 10.1103/PhysRevA.103.042612)", note: "Opened 29 December 2026. Checked the authors (Wurtz, Love), the dates, the DOI, the p = 2 lower bound 0.7559 with worst cases lacking cycles of length 5 or less, and the conjectured p = 3 bound 0.7924." },
    { title: "The fixed angle conjecture for QAOA on regular MaxCut graphs", url: "https://arxiv.org/pdf/2107.00677", publisher: "arXiv", note: "Opened 29 December 2026. Full text read. Checked the authors (Wurtz, Lykov), the statement of the conjecture, Table I’s guarantees for 3-regular graphs from 0.6925 at p = 1 to 0.8828 at p = 11, and the fixed angles for p = 1 to 3 that this page evaluated on its test graph." },
    { title: "Quantum annealing initialization of the quantum approximate optimization algorithm", url: "https://quantum-journal.org/papers/q-2021-07-01-491/", publisher: "Quantum 5, 491 (2021)", note: "Opened 29 December 2026. Checked the authors (Sack, Serbyn), publication on 1 July 2021, the DOI 10.22331/q-2021-07-01-491, and the abstract’s claims on Trotterised-annealing initialisation, avoiding false minima, matching the best of exponentially many random starts, and the optimal time step." },
    { title: "Transferability of optimal QAOA parameters between random graphs", url: "https://arxiv.org/pdf/2106.07531", publisher: "arXiv", note: "Opened 29 December 2026. Full text read. Checked the authors and affiliations, the restriction to p = 1, the subgraph argument, the parity-of-degree conjectures, the 6-node donor and 64-node acceptor graphs, and the 0.8%, 2.0% and 2.1% reductions in approximation ratio." },
    { title: "Parameter Transfer for Quantum Approximate Optimization of Weighted MaxCut", url: "https://arxiv.org/abs/2201.11785", publisher: "arXiv (DOI 10.1145/3584706)", note: "Opened 29 December 2026. Checked the authors (Shaydulin, Lotshaw, Larson, Ostrowski, Humble), the dates, the DOI, the 34,701-instance dataset up to 20 nodes, the median 2.0 and 1.2 percentage-point gaps and the 96.35% match after one local optimisation." },
    { title: "Quantum approximate optimization of the long-range Ising model with a trapped-ion quantum simulator", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7568299", publisher: "PNAS 117(41), 25396–25401 (2020), via PubMed Central", note: "Opened 29 December 2026. Checked the authors (Pagano and co-authors, with Monroe), up to 40 ion qubits, p = 1 from 20 to 40 qubits and p = 2 at 20, the bootstrapping heuristic from lower depth with its citation of structured parameters, and the η values such as 93.9% at p = 2." },
    { title: "Quantum Approximate Optimization of Non-Planar Graph Problems on a Planar Superconducting Processor", url: "https://arxiv.org/abs/2004.04197", publisher: "arXiv (DOI 10.1038/s41567-020-01105-y)", note: "Opened 29 December 2026. Checked the authors (Harrigan, Sung, Neeley and 83 others), the dates, the DOI, the 23-qubit maximum, and the contrast between hardware-native problems that held up with size and compiled Max-Cut and Sherrington–Kirkpatrick problems that degraded." },
    { title: "Quantum Optimization of Maximum Independent Set using Rydberg Atom Arrays", url: "https://www.arxiv.org/abs/2202.09372", publisher: "arXiv (Science 376, 1209 (2022), DOI 10.1126/science.abo6587)", note: "Opened 29 December 2026. Checked the authors (Ebadi and 23 others, with Lukin last), the journal reference and DOI, up to 289 qubits in two dimensions, the blockade encoding of independent set, closed-loop variational optimisation, and the claimed superlinear speedup over simulated annealing on the hardest graphs." },
    { title: "A Review on Quantum Approximate Optimization Algorithm and its Variants", url: "https://arxiv.org/abs/2306.09198", publisher: "arXiv (DOI 10.1016/j.physrep.2024.03.002)", note: "Opened 29 December 2026. Checked the seven authors (Blekos and co-authors), submission on 15 June 2023 and version 2 of 26 June 2023, the DOI, and the abstract’s scope: performance analysis, variants and extensions, hardware noise and a practical guide." },
  ],
};
