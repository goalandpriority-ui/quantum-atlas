import type { DeepProfile } from "../deepTypes";

export const recursiveQaoa: DeepProfile = {
  checkedOn: "December 29, 2026",
  sections: [
    {
      heading: "The 2019 obstacle theorem and why it led to a recursive algorithm",
      body: [
        "Bravyi, Kliesch, Koenig and Tang (arXiv:1910.08980, version 1 dated 20 October 2019; Physical Review Letters 125, 260505, 2020) study Ising costs H = Σ Jₚ,q ZₚZq and ask how well a level-p QAOA state can maximise ⟨H⟩. For Max-Cut they write Hₙ = ½ Σ over edges (I − ZᵤZᵥ), so the largest eigenvalue is the size of the maximum cut. Both this cost and the QAOA circuit commute with the global bit flip X⊗X⊗…⊗X, a Z₂ symmetry. Combined with the light-cone structure of a depth-p circuit, the symmetry is what their proof exploits.",
        "Their Corollary 1 is the headline. For every degree D ≥ 3 there is an infinite family of bipartite D-regular graphs (Ramanujan graphs, described in the appendix) on which the level-p QAOA ratio is at most 5/6 + √(D − 1)/(3D), provided p < (1/3·log₂ n − 4)/D. For large D the bound approaches 5/6 ≈ 0.833, below the 0.878 that Goemans–Williamson guarantees on every graph. On a bipartite graph every edge can be cut, so the optimum is trivial, which makes the gap stark: a constant-depth circuit cannot find an answer that breadth-first search finds in linear time.",
        "The bound needs very large graphs at small degree. Solving the depth condition for p = 1 gives log₂ n > 3(D + 4): more than 2,097,152 vertices for D = 3 and more than 16,777,216 for D = 4, computed for this page. At D = 3 the bound itself is 0.9905, weaker than what level-1 QAOA reaches anyway; at D = 10 it is 0.9333 and at D = 100 it is 0.8665. The theorem is a statement about asymptotics and large degree, not about the small graphs people simulate.",
        "The same paper proposes RQAOA as a nonlocal variant: run QAOA, compute M_j,k = ⟨ψ*|ZⱼZₖ|ψ*⟩ on the optimised state, take the pair with the largest |M|, impose Zⱼ = sgn(M)·Zᵢ, substitute to get a cost on n − 1 variables, and recurse down to n_c variables before solving classically. Its Figure 1 compares level-1 RQAOA with level-1 QAOA on 16 random 3-regular instances with couplings ±1 at n = 32 (n_c = 8) and 16 at n = 100 (n_c = 30), and the authors report that the recursive version “significantly outperforms” plain QAOA there. The paper gives no comparison of RQAOA with Goemans–Williamson or other classical heuristics.",
        "Two small proofs in the appendix show the mechanism working. On cycle graphs a one-local classical rule is optimal while level-p QAOA is not, and Lemma D.2 shows level-1 RQAOA reaches the optimum for any one-dimensional Ising chain with couplings ±1. The authors state plainly that level-1 RQAOA on Ising costs is classically simulable, with each mean value computable in time O(n) and O(n⁴) in total for constant n_c, and that level p > 1 is not known to be classically simulable.",
      ],
    },
    {
      heading: "The level-1 correlation formula and the light cone it implies",
      body: [
        "For the level-1 state e^(−iβB)e^(−iγH)|+⟩ⁿ with H = Σ Jᵢⱼ ZᵢZⱼ and B = Σ Xᵢ, the two-point correlation of any pair (u, v) has a closed form. The version used on this page, which agrees with Lemma C.1 of the 2019 paper after its rescaling γ = 1, is ⟨ZᵤZᵥ⟩ = ½ sin 4β · sin(2γJᵤᵥ) · [Π cos(2γJᵤₖ) + Π cos(2γJᵥₖ)] − ½ sin² 2β · [Π cos 2γ(Jᵤₖ + Jᵥₖ) − Π cos 2γ(Jᵤₖ − Jᵥₖ)]. The first two products run over the other neighbours k of u and of v; the last two run over every vertex k other than u and v, with a missing coupling counted as zero, so only vertices adjacent to u or v contribute.",
        "We checked the formula against full state-vector simulation on three cases: an 8-vertex 3-regular graph with random ±1 couplings at three angle pairs, a 7-vertex dense graph with weights −2 to 3 at two angle pairs, and this page’s 12-vertex example at its optimal angles. The largest difference over all pairs was 3.5 × 10⁻¹⁶. Getting the relative sign of the two terms wrong changes values by up to 0.55, which is a useful test when implementing it. Every single-qubit ⟨Zᵢ⟩ came out below 1.3 × 10⁻¹⁶ in magnitude, the Z₂ symmetry at work.",
        "Two consequences follow. First, a correlation depends only on the couplings touching u and v, so on a graph of maximum degree d it costs O(d) arithmetic, and a circuit that estimates it on hardware needs only the qubits in that neighbourhood. Second, the expectation ⟨H⟩ is a sum of such terms, so the angle search costs O(m·d) per evaluation. For a 3-regular graph with odd integer couplings the landscape also has the symmetry γ → π/2 − γ: on the example, ⟨H⟩ = 6.0208 at γ = 1.2801 and at γ = π/2 − 1.2801 = 0.2907 with the same β, so reported angles are only defined up to such moves.",
        "These are the reasons the level-1 algorithm is classical in practice. In the 2022 colouring paper the same authors give a simulator for k-colour problems costing O(k⁵(d_u + d_v)) per correlation and use it on up to 300 qutrits, and they conclude that level-1 QAOA and RQAOA offer no expected quantum advantage. A quantum processor would matter only for p ≥ 2, or for costs with terms on three or more variables, where no such formula is known.",
      ],
    },
    {
      heading: "Twelve vertices, eight rounds: the example traced",
      body: [
        "The instance is the 12-vertex random 3-regular graph from the main example (NumPy seed 2026), with Jᵢⱼ = −1 on its 18 edges so that the cut equals (18 + H)/2. Its three triangles each force one uncut edge, so the bound 15 is tight, and brute force finds 2 optimal strings out of 4,096 (one partition and its mirror). Level-1 QAOA alone gives an expected cut of 12.010; its full cut distribution puts 0.162 of the probability on cuts of 14 or 15, against 0.0088 for uniform guessing. Seeing an optimal string with 99% confidence takes 324 shots from the QAOA state and 9,430 uniform guesses.",
        "Each row below is one RQAOA round with exact correlations and angles optimised by a grid search refined with Nelder–Mead. “Couplings” counts the nonzero terms and the sum of their absolute weights; “tied” counts pairs sharing the largest |M| to within 10⁻⁹, broken by taking the first pair in sorted order; the gap is the distance from the chosen |M| to the largest value outside the tie.",
      ],
      table: {
        caption: "RQAOA rounds on the 12-vertex example, level 1, n_c = 4 (exact values computed for this page)",
        headers: ["Round", "Variables", "Couplings (Σ|J|)", "Pair chosen", "M", "Rule imposed", "Tied", "Runner-up |M|", "Gap"],
        rows: [
          ["1", "12", "18 (18)", "0–6", "−0.3800", "z₆ = −z₀", "9", "0.2890", "0.0910"],
          ["2", "11", "17 (17)", "1–5", "−0.3795", "z₅ = −z₁", "8", "0.2894", "0.0901"],
          ["3", "10", "16 (16)", "3–4", "−0.3772", "z₄ = −z₃", "3", "0.3485", "0.0287"],
          ["4", "9", "15 (15)", "1–2", "+0.4259", "z₂ = +z₁", "1", "0.3866", "0.0393"],
          ["5", "8", "13 (14)", "1–3", "−0.5372", "z₃ = −z₁", "1", "0.3585", "0.1787"],
          ["6", "7", "10 (10)", "8–11", "−0.4469", "z₁₁ = −z₈", "1", "0.3724", "0.0745"],
          ["7", "6", "9 (9)", "1–9", "−0.3675", "z₉ = −z₁", "1", "0.3120", "0.0555"],
          ["8", "5", "8 (8)", "0–8", "−0.2884", "z₈ = −z₀", "2", "0.2320", "0.0564"],
        ],
      },
      after: [
        "The merges explain the odd rows. After round 2 the edges 2–5 and 4–5 are moved onto vertex 1 with their signs flipped, becoming couplings J₁₂ = J₁₄ = +1, which reward putting 1 and 2 on the same side; round 4 commits to exactly that. Merging 2 into 1 then sends edge 2–3 onto the existing coupling 1–3, which becomes J₁₃ = −2, the only weight-2 term (hence Σ|J| = 14 with 13 couplings), and round 5 picks it with the largest correlation of the run, −0.5372. Eliminating 3 makes the couplings 1–11 (from 2–11) and 11–3 (moved to 1 with a flip) cancel exactly: the triangle (2, 3, 11) has been resolved.",
        "After round 8 four variables remain, 0, 1, 7 and 10, with five unit couplings and a constant of 9 collected from the eliminated pairs. The best of the 16 assignments scores 3, so H = 12 and the cut is (18 + 12)/2 = 15. Back-substitution gives sides {0, 3, 5, 7, 9, 10, 11} and {1, 2, 4, 6, 8}, leaving uncut only 0–9, 3–11 and 7–10, one edge in each triangle.",
        "The thinnest margin was round 3, where the chosen pair beat the runner-up by 0.029. That number sets how hard the run is on hardware: as a rough guide computed for this page, separating two correlations of about 0.38 and 0.35 at three standard errors each needs about 3.8 × 10⁴ shots, while round 5’s gap of 0.18 needs about 800.",
      ],
    },
    {
      heading: "Re-running the example: a 25-line script, tie-breaking and shot noise",
      body: [
        "The listing is a self-contained version of the loop. It builds each level-1 state exactly, picks angles from a coarse 48 × 24 grid without refinement, and prints the rule imposed in each round. Because the grid angles differ slightly from the refined ones, its ranking among near-tied pairs differs from the table: it imposes z₆ = −z₀, then z₅ = −z₄, z₄ = +z₂, z₃ = −z₂, z₁₁ = −z₈, z₂ = +z₁, z₉ = −z₁ and z₈ = −z₀, and still ends at the optimal cut of 15. Different routes reaching the same answer is typical when the top correlations are close.",
      ],
      code: {
        caption: "Level-1 RQAOA on the 12-vertex example with exact state vectors. Run on 29 December 2026 with Python 3.13, NumPy 2.5.3. Output: eight lines from “n=12: impose z6 = -1*z0  (M = -0.375)” to “n=5: impose z8 = -1*z0  (M = -0.281)”, then “cut = 15 of 18”; run time about 3.5 seconds.",
        lines: [
          "import numpy as np, itertools",
          "E = [(0,6),(0,8),(0,9),(1,5),(1,9),(1,10),(2,3),(2,5),(2,11),(3,4),(3,11),(4,5),(4,7),(6,7),(6,10),(7,10),(8,9),(8,11)]",
          "J, nodes, rules = {e: -1.0 for e in E}, list(range(12)), []   # maximise sum of J*z_i*z_j",
          "def level1(J, nodes, g, b):                  # exact level-1 QAOA state, returns <H> and <Z_i Z_j>",
          "    k, pos = len(nodes), {v: i for i, v in enumerate(nodes)}; Z = 1 - 2*((np.arange(2**k)[:, None] >> np.arange(k)) & 1)",
          "    H = sum(w*Z[:, pos[i]]*Z[:, pos[j]] for (i, j), w in J.items())",
          "    psi = (np.exp(-1j*g*H) / 2**(k/2)).reshape([2]*k)",
          "    U = np.array([[np.cos(b), -1j*np.sin(b)], [-1j*np.sin(b), np.cos(b)]])",
          "    for q in range(k): psi = np.moveaxis(np.tensordot(U, psi, axes=(1, q)), 0, q)",
          "    p = abs(psi.reshape(-1))**2",
          "    return p @ H, {(i, j): p @ (Z[:, pos[i]]*Z[:, pos[j]]) for (i, j) in J}",
          "while len(nodes) > 4:",
          "    grid = [(g, b) for g in np.linspace(0, np.pi, 48, endpoint=False) for b in np.linspace(-np.pi/4, np.pi/4, 24, endpoint=False)]",
          "    g, b = max(grid, key=lambda gb: level1(J, nodes, *gb)[0])",
          "    M, newJ = level1(J, nodes, g, b)[1], {}",
          "    (i, j) = max(sorted(M), key=lambda e: abs(M[e])); s = np.sign(M[(i, j)])",
          "    print(f\"n={len(nodes)}: impose z{j} = {int(s):+d}*z{i}  (M = {M[(i, j)]:+.3f})\")",
          "    for (a, c), w in J.items():",
          "        if (a, c) != (i, j):",
          "            a, c, w = (i if a == j else a), (i if c == j else c), w*(s if j in (a, c) else 1)",
          "            newJ[tuple(sorted((a, c)))] = newJ.get(tuple(sorted((a, c))), 0) + w",
          "    J = {e: w for e, w in newJ.items() if w != 0}; nodes.remove(j); rules.append((j, s, i))",
          "z = max((dict(zip(nodes, bits)) for bits in itertools.product([1, -1], repeat=4)), key=lambda z: sum(w*z[a]*z[c] for (a, c), w in J.items()))",
          "for j, s, i in reversed(rules): z[j] = s*z[i]",
          "print(\"cut =\", sum(z[a] != z[c] for a, c in E), \"of\", len(E))",
        ],
      },
      after: [
        "Tie-breaking was tested separately: choosing uniformly among the tied pairs in every round, 200 runs all ended at 15. To mimic hardware, we then replaced every exact correlation by an estimate from a finite number of shots sampled from the exact state, keeping the optimal angles, and repeated the whole recursion 60 times per shot budget. The table gives the outcomes; a wrong ranking in a close round costs one edge here rather than many, because the triangles force most decisions.",
      ],
      table: {
        caption: "Final cut of level-1 RQAOA on the 12-vertex example when each round’s correlations come from S sampled shots (60 runs per row, simulated for this page; exact angles, no device noise)",
        headers: ["Shots per round S", "Total shots (8 rounds)", "Runs ending at 15", "Runs ending at 14", "Mean cut"],
        rows: [
          ["30", "240", "36", "24", "14.600"],
          ["100", "800", "48", "12", "14.800"],
          ["300", "2,400", "50", "10", "14.833"],
          ["1,000", "8,000", "59", "1", "14.983"],
        ],
      },
    },
    {
      heading: "A small ensemble: RQAOA, plain QAOA and two classical baselines",
      body: [
        "One instance proves little, so we ran level-1 RQAOA on four ensembles of random 3-regular graphs: unweighted Max-Cut and ±1 Ising spin glasses (the 2019 paper’s test family), at 12 vertices (50 graphs each, n_c = 4) and 20 vertices (30 graphs each, n_c = 6). Optima came from brute force over all 2ⁿ strings. For Max-Cut the ratio is cut over best cut; for the spin glasses it is H over the maximum of H, a scale on which random guessing scores 0, so the two kinds of ratio should not be compared with each other. The QAOA column is the expected value of the optimised level-1 state, not its best sample.",
        "The classical baselines are deliberately simple: single-flip local search from a random string (flip any variable that improves H until none does), run once or ten times with the best kept. Ten runs cost a few hundred variable flips at these sizes.",
      ],
      table: {
        caption: "Level-1 RQAOA against level-1 QAOA and local search on random 3-regular graphs (all values computed for this page; mean and minimum ratios over the ensemble; exact = instances where the optimum was found)",
        headers: ["Ensemble", "QAOA-1 mean (min)", "RQAOA-1 mean (min)", "RQAOA-1 exact", "Local search ×1 exact", "Local search ×10 exact"],
        rows: [
          ["Max-Cut, n = 12, 50 graphs", "0.781 (0.751)", "0.994 (0.933)", "45/50", "31/50", "49/50"],
          ["±1 Ising, n = 12, 50 graphs", "0.512 (0.404)", "0.991 (0.833)", "47/50", "26/50", "50/50"],
          ["Max-Cut, n = 20, 30 graphs", "0.778 (0.736)", "0.991 (0.962)", "23/30", "7/30", "27/30"],
          ["±1 Ising, n = 20, 30 graphs", "0.482 (0.444)", "0.973 (0.833)", "21/30", "16/30", "28/30"],
        ],
      },
      after: [
        "The pattern matches the published simulations: the recursive version is far above plain level-1 QAOA, and above a single local search. It also shows the limit that those papers do not test: ten cheap local searches beat level-1 RQAOA on every ensemble here. At these sizes every method is checkable by brute force, so the table describes behaviour, not advantage.",
        "A bipartite graph shows the symmetry obstacle in miniature. On a random bipartite 3-regular graph with 12 vertices (6 + 6, generated for this page), the maximum cut is all 18 edges. Level-1 QAOA reaches an expected 12.464, a ratio of 0.6925, which is exactly the triangle-free formula 1/2 + 1/(3√3) ≈ 0.69245, and samples the optimum with probability 0.057. RQAOA finds the full cut of 18 deterministically. A graph with no frustration is easy for the recursion, which is why the theorem needs the plain algorithm’s symmetry to fail it.",
      ],
    },
    {
      heading: "Variants: colouring, warm starts, fixed angles and constraint-aware rules",
      body: [
        "Most follow-up work keeps the shape of the loop (quantum statistics, one classical reduction, repeat) and changes what is measured or how the reduction is done.",
      ],
      bullets: [
        "Colouring. Bravyi, Kliesch, Koenig and Tang (Quantum, 2022) apply the loop to MAX-k-CUT: with colours xᵢ in Z_k, they compute expectations of colour-shift projectors, choose the pair and shift b with the largest value, impose xᵢ = xⱼ + b mod k, and merge. On random 3-colourable d-regular graphs with n from 30 to 300 and d from 4 to 10 (20 graphs each), level-1 RQAOA was often better than Newman’s SDP rounding, whose worst-case guarantee for k = 3 is 0.836008; in other regimes Newman’s best of 100 samples won. They also prove that QAOA on random bipartite d-regular graphs is at most (1 − 1/k) + o(1) for p below ½ log_d n.",
        "Warm starts. Egger, Mareček and Woerner (arXiv:2009.10095) start each QAOA round from a state built from a relaxed classical solution. On 100 graphs each at 20 and 30 nodes, stopping at n/2 variables, the warm-started RQAOA beat standard RQAOA, and a purely classical recursion driven by Goemans–Williamson sat between the two. The site’s warm-start QAOA page covers the initial-state idea.",
        "Fixed angles. Mooney, Villanueva, Bardhan, Ghosh, Hill and Hollenberg (preprint dated April 2026) skip angle optimisation by reusing published or median angles in every round. On binary paint shop instances with up to 20 car bodies in state-vector simulation, they report results almost always equal to the exhaustive-search optimum and good tolerance to angle errors.",
        "Constraint-aware rules. Finžgar, Kerschbaumer, Schuetz, Mendl and Katzgraber (PRX Quantum, 2024) define quantum-informed recursive optimisation (QIRO): one- and two-point correlations feed problem-specific rules, such as including a vertex in an independent set and deleting its neighbours, so every reduced problem stays valid; optional backtracking revisits decisions. On MAX-2-SAT with up to 160 variables QIRO beat RQAOA at every clause density, while on independent set RQAOA was slightly but consistently better.",
        "Higher level. Using p ≥ 2 in each round is the only route that leaves the classically simulable regime. The large-instance results cited here, with hundreds of variables, all used p = 1 or an analogue state; p = 2 to 4 appear only in small simulations, such as Mooney’s paint shop runs and Finžgar’s small-graph tests.",
      ],
    },
    {
      heading: "What has run on quantum hardware, and what it showed",
      body: [
        "The search for this page looked for plain RQAOA executed round by round on a gate-model processor. None of the papers opened reports one at a scale beyond exact classical solution; the RQAOA papers opened for this page report simulated runs. The table collects the hardware results closest to the idea, with each group’s reported values.",
      ],
      table: {
        caption: "Hardware runs related to correlation-guided recursive optimisation (authors’ reported values; sizes and devices as stated in each paper)",
        headers: ["Study", "Device", "What ran on the device", "Problem and size", "Reported outcome"],
        rows: [
          ["Finžgar et al., PRX Quantum 2024", "QuEra Aquila neutral atoms, via Amazon Braket", "Unoptimised adiabatic-style protocols supplying correlations to QIRO rounds", "Maximum independent set, instances with more than 100 nodes", "Initial results comparable to minimal-degree greedy; on one instance greedy reached about 0.6 of the maximum while QIRO was nearly optimal (median of five runs); authors ask for a larger sample"],
          ["Dupont et al., arXiv:2404.17579", "Rigetti Ankaa-2 (84 qubits; a 7-qubit linear chain used)", "Light-cone sub-circuits estimating ⟨ZᵢZⱼ⟩ at fixed angles, 10⁴ shots each", "Random 3-regular Max-Cut, N = 32 to 4,096, 1,000 instances per size", "Average ratio 99% with eigenvector rounding plus greedy repair; no recursion; simulated annealing and Burer–Monteiro faster at fixed p"],
          ["Mooney et al., preprint 2026", "None (circuits transpiled for a 27-qubit IBM layout to count gates)", "Nothing; state-vector runs with 4,096 shots", "Binary paint shop, up to 20 car bodies", "Gate counts and depths only; estimates N − 1 circuits per full RQAOA run"],
        ],
      },
      after: [
        "Read together, these show that correlations measured on present devices can guide classical decisions, and that noise which rescales correlations uniformly need not change the ranking. They do not show RQAOA beating a classical solver: Finžgar’s hardware sample is small and compared against a greedy rule, and the Rigetti work is a different, non-recursive method whose largest graphs are within reach of classical heuristics that the authors report as faster.",
      ],
    },
    {
      heading: "Classical methods that compete with it",
      body: [
        "Any honest assessment has to separate “better than plain QAOA” from “better than what a classical computer would do instead”. The sources opened for this page give several direct comparisons.",
      ],
      bullets: [
        "Linear-programming shrinking. Wagner, Nüßlein and Liers (arXiv:2302.05493, version dated April 2024) fix variables using an LP relaxation instead of QAOA correlations. On 100-vertex random graphs at density 0.05, LP shrinking kept approximation ratios above 99.7% while RQAOA fell below 96.5% as more vertices were shrunk; RQAOA came out ahead only when more than half the vertices were shrunk. Both beat Goemans–Williamson rounding for almost all settings.",
        "Goemans–Williamson recursion. Egger and co-authors report a classical recursive solver built on Goemans–Williamson outperforming standard RQAOA, though not their warm-started version.",
        "Greedy rules. For maximum independent set, Finžgar and co-authors found that the minimal-degree greedy algorithm outperformed both QIRO and RQAOA informed by level-1 QAOA.",
        "Correlation rounding without recursion. Dupont and Sundar (Rigetti, arXiv:2307.05821) show that rounding the leading eigenvector of the level-1 correlation matrix matches classical relax-and-round on Sherrington–Kirkpatrick instances (ratio about 0.834 against 0.397 for raw QAOA) and ties it on 3-regular graphs up to N = 256.",
        "Local search. On this page’s ensembles, ten single-flip local searches found the optimum on 154 of 160 instances, against 136 for level-1 RQAOA.",
      ],
      after: [
        "Bae and Lee’s theorem points the other way on one family: on complete graphs K₂ₙ, level-1 RQAOA is exact while level-1 QAOA stays below 1 − 1/(8n²), and their proof gives the sharper 1 − 1/(2n(4n − 1)), which is 0.964 for K₄ and 0.995 for K₁₀. But Max-Cut on a complete unweighted graph is solved by splitting the vertices in half, so the result separates two quantum heuristics rather than a quantum and a classical one.",
      ],
    },
    {
      heading: "Open questions and how to read claims about RQAOA",
      body: [
        "The central open question is whether higher-level RQAOA, the part no classical formula covers, does better than level-1 RQAOA by enough to matter, and whether that improvement survives against classical solvers chosen to compete with it. A second is how many shots per round a noisy device needs when the top correlations are close; this page’s example needed 800 shots in total for 80% success at 12 variables, and none of the sources opened for this page reports how that scales at hundreds of variables on hardware. A third is whether problem-specific rules, as in QIRO, or backtracking change the picture on constrained problems, where plain RQAOA can lose feasibility.",
      ],
      bullets: [
        "Check the level. If the run used p = 1 on an Ising cost, the whole algorithm is classically simulable, whatever device produced the correlations.",
        "Check the baseline. Beating plain QAOA is the easy comparison; ask for Goemans–Williamson, LP shrinking, greedy rules and simple local search on the same instances.",
        "Check the size. Instances with a few dozen variables are solved exactly by classical branch and bound in moments, so a perfect ratio there is a correctness check, not an advantage.",
        "Check who did the recursion. A hybrid run can take correlations from a device in some rounds and from a simulator or formula in others; count the rounds that actually used the device.",
        "Check the metric. An expected ratio, a best-of-many-samples ratio and a fraction of instances solved exactly are three different numbers, as this page’s ensemble table shows.",
      ],
    },
  ],
  refs: [
    { title: "Obstacles to State Preparation and Variational Optimization from Symmetry Protection", url: "https://arxiv.org/pdf/1910.08980", publisher: "arXiv PDF (Bravyi, Kliesch, Koenig, Tang), v1 20 October 2019", note: "Opened 29 December 2026. Full text: the cost H = Σ J ZZ and Max-Cut normalisation; Corollary 1 bound 5/6 + √(D − 1)/(3D) for bipartite D-regular (Ramanujan) graphs when p < (1/3·log₂ n − 4)/D; the RQAOA steps (largest |M|, Zⱼ = sgn(M)Zᵢ, recursion to n_c); Lemma C.1 level-1 formula; Figure 1 setup (16 instances, n = 32 with n_c = 8, n = 100 with n_c = 30, couplings ±1); O(n) per mean value and O(n⁴) total; Lemma D.2 on 1D Ising chains; the statement that p > 1 is not known to be classically simulable." },
    { title: "Obstacles to Variational Quantum Optimization from Symmetry Protection", url: "https://authors.library.caltech.edu/records/1r3my-7as65", publisher: "CaltechAUTHORS record of Physical Review Letters 125, 260505 (2020)", note: "Opened 29 December 2026. Journal title, authors, volume 125, article 260505, DOI 10.1103/physrevlett.125.260505, publication in December 2020, and the abstract’s claims that Goemans–Williamson beats QAOA on some Max-Cut instances at any constant depth and that the nonlocal variant performed better in numerics on frustrated Ising models." },
    { title: "Hybrid quantum-classical algorithms for approximate graph coloring", url: "https://arxiv.org/pdf/2011.13420v2", publisher: "arXiv PDF (Bravyi, Kliesch, Koenig, Tang); Quantum 6, 678 (2022)", note: "Opened 29 December 2026. Full text: RQAOA for MAX-k-CUT with the rule xᵢ = xⱼ + b mod k; level-1 simulation cost O(k⁵(d_u + d_v)); ensembles with n in {30, 60, 150, 300}, d in {4, 6, 8, 10}, 20 graphs each, best of 100 samples; Newman rounding guarantee 0.836008 for k = 3; Theorem 3.1 bound (1 − 1/k) + o(1) for p < ½ log_d n. The journal page (Quantum 6, 678, 30 March 2022) was also opened for the publication details and the no-expected-advantage conclusion." },
    { title: "Quantum-Informed Recursive Optimization Algorithms", url: "https://arxiv.org/html/2308.13607v3", publisher: "arXiv HTML (Finžgar, Kerschbaumer, Schuetz, Mendl, Katzgraber), v3 11 March 2024; PRX Quantum 5, 020327", note: "Opened 29 December 2026. Full text: QIRO definition and backtracking; MIS on Erdős–Rényi and unit-disk graphs and MAX-2-SAT up to 160 variables; RQAOA slightly but consistently better than QIRO on MIS, QIRO better on MAX-2-SAT; minimal-degree greedy beating both at p = 1; RQAOA losing feasibility with poor angles; QuEra Aquila runs via Amazon Braket with the median-of-five result and the authors’ call for a larger sample. The DOI page was opened to confirm PRX Quantum volume 5, article 020327, accepted 21 February 2024." },
    { title: "Recursive QAOA outperforms the original QAOA for the MAX-CUT problem on complete graphs", url: "https://arxiv.org/pdf/2211.15832", publisher: "arXiv PDF (Bae, Lee); Quantum Information Processing 23, 78 (2024)", note: "Opened 29 December 2026. Full text: Theorem 1 for K₂ₙ, n ≥ 2: level-1 RQAOA ratio 1, level-1 QAOA ratio below 1 − 1/(8n²), with the sharper 1 − 1/(2n(4n − 1)) in the proof; analytic only, no numerics or hardware. The Springer page was opened for the journal, volume 23 and article number 78." },
    { title: "Warm-starting quantum optimization", url: "https://arxiv.org/pdf/2009.10095", publisher: "arXiv PDF (Egger, Mareček, Woerner)", note: "Opened 29 December 2026. Full text: warm-started RQAOA, level-1 RQAOA computed by efficient classical simulation, 100 graphs each at 20 and 30 nodes, recursion stopped at n/2, warm-started RQAOA beating standard RQAOA and a Goemans–Williamson-based classical recursion falling between them; all results simulated." },
    { title: "Enhancing Quantum Algorithms for Quadratic Unconstrained Binary Optimization via Integer Programming", url: "https://arxiv.org/pdf/2302.05493", publisher: "arXiv PDF (Wagner, Nüßlein, Liers), version dated 29 April 2024", note: "Opened 29 December 2026. Full text, Section 6.3: LP shrinking against RQAOA on 100-vertex Erdős–Rényi graphs at densities 0.05 to 0.2, 20 graphs each; LP above 99.7% and RQAOA below 96.5% at density 0.05; RQAOA ahead only when more than half the vertices are shrunk; the RQAOA correlations were computed classically, and hardware runs in the paper (ibmq_ehningen) did not use RQAOA." },
    { title: "Optimisation-Free Recursive QAOA for the Binary Paint Shop Problem", url: "https://arxiv.org/html/2507.10908", publisher: "arXiv HTML (Mooney, Villanueva, Bardhan, Ghosh, Hill, Hollenberg; University of Melbourne and Ford), document dated 10 April 2026", note: "Opened 29 December 2026. Full text: precomputed angles in every RQAOA round; 4 to 20 car bodies with 20 instances per size on a state-vector simulator with 4,096 shots; results almost always equal to exhaustive search; circuit count about N − 1 for a full run against 1 for fixed-angle QAOA; transpilation to a 27-qubit IBM layout for gate counts only, no device runs." },
    { title: "Benchmarking Quantum Optimization for the Maximum-Cut Problem on a Superconducting Quantum Computer", url: "https://arxiv.org/html/2404.17579v2", publisher: "arXiv HTML (Dupont and co-authors; Rigetti Computing, Purdue, USRA, NASA Ames)", note: "Opened 29 December 2026. Full text: Ankaa-2 with a seven-qubit linear chain and 98.1% average ISWAP fidelity; light-cone sub-circuits of at most 1 + 6(2ᵖ − 1) qubits; 10⁴ shots per correlation; 3-regular graphs from N = 32 to 4,096 with 1,000 instances per size; average ratio 99% for the greedy-enhanced relax-and-round solver; simulated annealing and Burer–Monteiro faster at fixed p. The method is not recursive." },
    { title: "Extending relax-and-round combinatorial optimization solvers with quantum correlations", url: "https://arxiv.org/pdf/2307.05821", publisher: "arXiv PDF (Dupont, Sundar; Rigetti Computing)", note: "Opened 29 December 2026. Full text: quantum relax-and-round from level-1 correlations; on Sherrington–Kirkpatrick instances raw QAOA about 0.397 against about 0.834 for the rounding, matching classical relax-and-round; equal average performance on 3-regular graphs up to N = 256; depolarising noise rescales the correlation matrix without changing its eigenvectors; no hardware runs." },
  ],
};
