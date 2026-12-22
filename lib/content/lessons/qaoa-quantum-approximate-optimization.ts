import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check, circuit, g } from "../lessonBuild";

// Angles for the 4-cycle widget: the exact p = 1 optimum for a ring, γ = π/4, β = π/8.
const GAM = Math.PI / 4;
const BET = Math.PI / 8;

export const qaoaLesson: Lesson = {
  slug: "qaoa-quantum-approximate-optimization",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "QAOA: The Quantum Approximate Optimization Algorithm, Explained with Max-Cut",
  seoTitle: "QAOA Explained: Max-Cut Cost and Mixer Layers, the Exact p = 1 Formula, Rings, Cubic Graphs, Angle Search, Gate Costs and Honest Limits",
  description:
    "A full lesson on the Quantum Approximate Optimization Algorithm (QAOA) using Max-Cut: the cost and mixer layers and the Qiskit sign convention, the exact p = 1 formula and where the 0.6924 guarantee comes from, simulated results for rings, the cube, the Petersen and Heawood graphs at depths 1 to 3, how often a single shot is a best cut, why the angle search needs warm starts, gate counts and noise budgets, and how QAOA compares with the Goemans–Williamson algorithm.",
  intro: [
    "Many practical problems ask for the best choice among an enormous number of possibilities: how to split a network, how to schedule jobs, how to colour a map. Most interesting versions are hard to solve exactly. The Quantum Approximate Optimization Algorithm, QAOA, is a recipe for preparing a quantum state whose measurements are biased toward good answers, using a small number of angles tuned by a classical optimiser.",
    "Edward Farhi, Jeffrey Goldstone and Sam Gutmann introduced it in 2014. Their paper, whose full text I opened on arXiv, defines the algorithm for any integer depth p, states that the approximation improves as p grows, and proves that at p = 1 on graphs where every vertex has three neighbours the algorithm always finds a cut at least 0.6924 times the best one. This lesson rebuilds that number from an exact formula and then goes well past it with simulation.",
    "Everything is worked through on Max-Cut, because it is easy to state and small cases can be simulated completely. I simulated QAOA exactly in NumPy on graphs from 2 to 14 vertices at depths 1 to 3. These tiny instances teach how the method behaves; they say nothing about whether it beats classical algorithms at scale, which remains an open question. The Qiskit snippet is shown for orientation and is labelled not run.",
  ],
  youWillLearn: [
    "How Max-Cut becomes a cost operator on qubits, and how one QAOA layer applies it with an RZZ rotation of the correct sign.",
    "Which angle ranges are enough to search, and why the mixer angle repeats every π/2 for Max-Cut.",
    "The exact p = 1 formula for an edge, and how it produces the 0.6924 guarantee for three-regular graphs.",
    "How the approximation ratio and the chance of sampling a best cut grow with depth on rings, the cube, and the Petersen and Heawood graphs.",
    "Why the angle search is hard, and how warm starts and angle transfer between graphs help.",
    "What the circuits cost in two-qubit gates, what noise does to them, and what a hardware experiment on up to 23 qubits reported.",
    "How QAOA compares with the classical Goemans–Williamson algorithm and what is still unsettled.",
  ],
  prerequisites: [
    { slug: "variational-quantum-eigensolver", title: "The Variational Quantum Eigensolver (VQE)" },
    { slug: "quantum-gates", title: "Quantum Gates" },
    { slug: "annealing-versus-gate-models", title: "Quantum Annealing versus Gate Models" },
  ],
  next: [
    { slug: "variational-circuit-expressivity", title: "Variational Circuit Expressivity" },
    { slug: "error-mitigation-methods", title: "Error Mitigation Methods" },
    { slug: "resource-estimation", title: "Resource Estimation" },
    { slug: "quantum-algorithm-design-patterns", title: "Quantum Algorithm Design Patterns" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every cut value, probability, optimised angle, approximation ratio, gate count, error budget and formula check was computed in NumPy 2.5.3 by exact state-vector simulation; the circuit widget is a QuantumAtlas simulation, and the Qiskit snippet is not run. Each reference below was opened on 22 December 2026, and its note says what was checked there. Hardware results are the authors’ reported values at the date of their paper.",
  sections: [
    {
      id: "maxcut",
      heading: "The problem: Max-Cut",
      blocks: [
        p("A graph is a set of vertices joined by edges. A cut splits the vertices into two groups, and an edge is cut when its two ends land in different groups. Max-Cut asks for the split that cuts as many edges as possible. With n vertices there are 2ⁿ splits; checking an answer is easy, while finding the best one is hard in general."),
        example(
          "A triangle",
          "Three vertices A, B, C with all three edges. Put A and B in group 0 and C in group 1.",
          "A–B is not cut; A–C and B–C are cut. The cut value is 2.",
          "No split cuts all three edges, because going around an odd cycle you must return to the starting group. The best cut is 2.",
          "A uniformly random split cuts each edge with probability 1/2, so the expected cut of any graph with m edges is m/2: 1.5 here."
        ),
        h3("Turning it into qubits"),
        p("Give each vertex a qubit whose value 0 or 1 names its group. The Pauli Z operator has eigenvalue +1 on bit 0 and −1 on bit 1, so the product Z_i Z_j is +1 when the bits agree and −1 when they differ. The quantity ½(1 − Z_i Z_j) is therefore 1 for a cut edge and 0 otherwise."),
        math([
          "C  =  Σ over edges (i, j)  of  ½ · ( 1 − Z_i Z_j )",
          "C |z⟩ = cut(z) · |z⟩   for every bit string z",
        ], "The Max-Cut cost operator. It is diagonal: each bit string is an eigenvector, with eigenvalue equal to its cut value."),
        p("We want a bit string with the largest eigenvalue of C. In VQE one minimises an energy; here one maximises a cut. The machinery is the same with a sign flipped."),
      ],
    },
    {
      id: "circuit",
      heading: "The QAOA circuit and its angles",
      blocks: [
        p("Farhi, Goldstone and Gutmann define two unitaries: U(C, γ) = exp(−iγC) for the objective and U(B, β) = exp(−iβB) for the mixer, with B = Σⱼ Xⱼ, the sum of single-qubit X operators. The starting state |s⟩ is the uniform superposition of all 2ⁿ strings. A depth-p circuit applies the pair p times, each time with its own angles."),
        ol(
          "Apply a Hadamard to every qubit to make |s⟩.",
          "Cost layer: apply exp(−iγₖC). Each string picks up the phase e^(−iγₖ·cut(z)); probabilities do not change yet.",
          "Mixer layer: apply exp(−iβₖB), which is RX(2βₖ) on every qubit. This moves amplitude between strings that differ in one bit, so phase differences become probability differences.",
          "Repeat steps 2 and 3 for k = 1 to p.",
          "Measure every qubit. Each shot is a bit string whose cut value is checked classically."
        ),
        p("A classical optimiser tunes the 2p angles to maximise the average cut ⟨C⟩. The paper states that the best ⟨C⟩ improves as p grows and tends to the true maximum as p goes to infinity. The first half has a one-line reason: setting the last pair of angles to zero gives back the depth p − 1 circuit, so the deeper circuit can never do worse at its best angles."),
        h3("Which angles need searching"),
        p("Because C has whole-number eigenvalues, exp(−iγC) repeats when γ grows by 2π, and the paper searches γ in [0, 2π] and β in [0, π]. For Max-Cut a smaller box is enough. Adding π/2 to β multiplies the mixer by exp(−iπ/2 · ΣX), which is X on every qubit up to a phase. Flipping every bit leaves every cut value unchanged, so ⟨C⟩ is unchanged. Replacing (γ, β) by (−γ, −β) takes the complex conjugate of a state built from a real starting vector, a real diagonal C and real-symmetric X, so ⟨C⟩ is again the same. Together these mean that γ in [0, π] and β in [0, π/2) cover every case. I checked all three symmetries numerically on K3,3, the prism and the Petersen graph at p = 2."),
        h3("Gates for one edge, and the sign trap"),
        p("For one edge, exp(−iγ · ½(1 − Z_iZ_j)) equals a global phase e^(−iγ/2) times exp(+iγ/2 · Z_iZ_j). The Qiskit documentation defines RZZ(θ) = exp(−iθ/2 · Z⊗Z), with diagonal entries e^(−iθ/2), e^(iθ/2), e^(iθ/2), e^(−iθ/2). So the cost layer is RZZ(−γ) on every edge. Calling RZZ(+γ) applies the cost layer with the opposite sign: the optimiser then has to find mirrored angles, and angles copied from a paper with the other convention will push the circuit toward bad cuts. One standard way to build RZZ(θ) is CX, then RZ(θ) on the target, then CX again; I checked in NumPy that this product equals RZZ(θ) exactly."),
        math([
          "from qiskit import QuantumCircuit",
          "",
          "def qaoa_layer(qc, edges, gamma, beta, n):",
          "    for (i, j) in edges:",
          "        qc.rzz(-gamma, i, j)      # cost layer for C = sum of (1 - ZZ)/2",
          "    for q in range(n):",
          "        qc.rx(2 * beta, q)        # mixer exp(-i beta X) on each qubit",
        ], "One QAOA layer in Qiskit, not run. The minus sign follows from the RZZ definition in the Qiskit documentation."),
        p("The paper’s abstract says the circuit depth grows linearly with p times, at worst, the number of constraints. For a ring the authors note the depth can be 3p, because the even-numbered edges commute with one another and can be applied in one step, then the odd-numbered edges, then the mixer."),
      ],
    },
    {
      id: "one-edge",
      heading: "The smallest cases, by hand and in a widget",
      blocks: [
        p("Take two vertices and one edge. The strings 01 and 10 cut the edge (value 1); 00 and 11 do not. After the Hadamards each string has amplitude ½. With γ = π/2 the cost layer multiplies 01 and 10 by e^(−iπ/2) = −i, and every probability is still 0.25. The mixer is what turns this phase pattern into a bias."),
        table(
          ["γ", "β", "Average cut", "P(00), P(01), P(10), P(11)"],
          [
            ["0", "0", "0.5", "0.25 each"],
            ["π/2", "π/8", "1.0", "0, 0.5, 0.5, 0"],
            ["π/2", "π/4", "0.5", "0.25 each"],
          ],
          "One edge at p = 1, exact simulation. The second row makes every shot a best cut. In the third row the mixer turns too far and the bias vanishes."
        ),
        p("Both rows can be checked by hand. Write |Φ⟩ = (|00⟩ + |11⟩)/√2 and |Ψ⟩ = (|01⟩ + |10⟩)/√2. After the cost layer with γ = π/2 the state is (|Φ⟩ − i|Ψ⟩)/√2. The mixer generator X₁ + X₂ sends |Φ⟩ to 2|Ψ⟩ and |Ψ⟩ to 2|Φ⟩, so on these two states it acts like 2σˣ, and exp(−iβ(X₁ + X₂)) acts like cos 2β − i sin 2β · σˣ."),
        math([
          "β = π/8:  (1/√2)(1 − iσˣ) · (|Φ⟩ − i|Ψ⟩)/√2  =  ½(|Φ⟩ − i|Ψ⟩ − i|Ψ⟩ − |Φ⟩)  =  −i|Ψ⟩",
          "β = π/4:  (−iσˣ) · (|Φ⟩ − i|Ψ⟩)/√2  =  (−|Φ⟩ − i|Ψ⟩)/√2",
        ], "With β = π/8 all the weight moves onto |Ψ⟩, the two cut strings. With β = π/4 the state is again an equal mixture of |Φ⟩ and |Ψ⟩, so each string has probability 0.25."),
        h3("A path of three vertices"),
        p("Three vertices in a line (edges 0–1 and 1–2) have a best cut of 2: put the middle vertex alone. At p = 1 my optimiser reached ⟨C⟩ = 1.64952 at γ = π/3 and β = π/8, a ratio of 0.82476, and a single shot was a best cut with probability 0.6685. At p = 2 it reached 2.0 exactly. The triangle, by contrast, reaches its best value of 2 already at p = 1, because every split that is not all-in-one-group cuts exactly two of its edges."),
        h3("Run a four-vertex ring"),
        p("The widget runs one QAOA layer on the 4-cycle (edges 0–1, 1–2, 2–3, 3–0) at γ = π/4 and β = π/8, which the next section shows is the exact p = 1 optimum for any ring. Each RZZ(−γ) is built as CX, RZ(−γ), CX; edges 0–1 and 2–3 run side by side, then 1–2 and 3–0. The two best cuts are 0101 and 1010, which cut all four edges."),
        circuit({
          title: "One QAOA layer on the 4-cycle (γ = π/4, β = π/8)",
          n: 4,
          cols: [
            [g.H(0), g.H(1), g.H(2), g.H(3)],
            [g.CX(0, 1), g.CX(2, 3)],
            [g.RZ(1, -GAM), g.RZ(3, -GAM)],
            [g.CX(0, 1), g.CX(2, 3)],
            [g.CX(1, 2), g.CX(3, 0)],
            [g.RZ(2, -GAM), g.RZ(0, -GAM)],
            [g.CX(1, 2), g.CX(3, 0)],
            [g.RX(0, 2 * BET), g.RX(1, 2 * BET), g.RX(2, 2 * BET), g.RX(3, 2 * BET)],
          ],
          shots: 1024,
          predict: "Results show q0 as the rightmost bit. A random split finds a best cut (0101 or 1010) with probability 2/16 = 0.125 and cuts 2 edges on average. After one layer at the optimal angles, how likely is a best cut, and what is the average cut?",
          explain: "The exact probabilities are 0.265625 each for 0101 and 1010, so a best cut appears with probability 0.53125. The four strings 0011, 0110, 1001 and 1100, which cut two edges, have 0.078125 each, and the other ten strings have 0.015625 each. The average cut is 3.0, a ratio of 0.75. A shot still has a 47% chance of being a worse cut, which is why QAOA is sampled many times and the best string kept. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "p1-formula",
      heading: "The exact p = 1 formula and the 0.6924 guarantee",
      blocks: [
        p("At p = 1 the expected value of each edge term can be written in closed form. Wang, Hadfield, Jiang and Rieffel derived it for any graph, with the same conventions as above. For an edge (u, v) whose ends have D_u and D_v neighbours and which lies in λ triangles, write d_u = D_u − 1 and d_v = D_v − 1."),
        math([
          "⟨C_uv⟩ = ½ + ¼ · sin 4β · sin γ · ( cos^(d_u) γ + cos^(d_v) γ )",
          "         − ¼ · sin² 2β · cos^(d_u + d_v − 2λ) γ · ( 1 − cos^λ 2γ )",
        ], "The p = 1 expectation of one edge. For a graph with no triangles (λ = 0) the second line vanishes."),
        callout("A printing slip worth knowing", "In the version of the paper I opened, the second line of this formula in Theorem 1 is printed with sin²β, while the appendix derivation carries the square of sin 2β. I tested both against exact simulation of the triangle and of K4 at several angles, and only sin²2β matches. At γ = 0.9, β = 0.35 the triangle gives ⟨C⟩ = 1.837777 both by simulation and by the sin²2β version, but 2.111539 with sin²β."),
        h3("Graphs without triangles"),
        p("For a triangle-free graph where every vertex has D neighbours, every edge has the same value, and the total is ⟨C⟩ = (m/2)(1 + sin 4β · sin γ · cos^(D−1) γ). The β part is largest at β = π/8, where sin 4β = 1. For γ, set the derivative of sin γ cos^(D−1) γ to zero: cos^D γ − (D − 1) sin²γ cos^(D−2) γ = 0, so tan²γ = 1/(D − 1). This matches the optimum (arctan(1/√(D − 1)), π/8) stated in the paper. At that point sin γ cos^(D−1) γ = (1/√D) · ((D − 1)/D)^((D−1)/2)."),
        table(
          ["Neighbours D", "Best γ (rad)", "Probability an edge is cut", "Example graphs"],
          [
            ["2", "0.785398 (π/4)", "0.75", "Any ring of 4 or more vertices"],
            ["3", "0.615480", "0.69245", "Cube, K3,3, Petersen, Heawood"],
            ["4", "0.523599 (π/6)", "0.66238", "4-regular triangle-free graphs"],
            ["5", "0.463648", "0.64311", "5-regular triangle-free graphs"],
            ["10", "0.321751", "0.59842", "10-regular triangle-free graphs"],
          ],
          "Optimal p = 1 values for triangle-free regular graphs, from the formula and checked against simulation for D = 2 and 3. The benefit of one layer shrinks as the degree grows."
        ),
        example(
          "Where 0.6924 comes from",
          "For D = 3: tan γ = 1/√2, so sin γ = 1/√3 and cos²γ = 2/3. Then sin γ cos²γ = 2/(3√3) = 0.384900.",
          "Each edge is cut with probability (1 + 0.384900)/2 = 0.692450, so ⟨C⟩ = 0.692450 · m.",
          "The best cut can never exceed m, so ⟨C⟩/best ≥ 0.692450. That is the guarantee Farhi, Goldstone and Gutmann state as 0.6924.",
          "The bound is reached by triangle-free bipartite graphs, whose best cut is all m edges: the cube (m = 12) gets 8.30940 and K3,3 (m = 9) gets 6.23205, both exactly 0.69245 of the optimum."
        ),
        p("The formula also explains the triangle. At the angles my optimiser found (γ = 2.5261, β = 1.2631), the λ = 1 version gives exactly 2/3 per edge, so ⟨C⟩ = 2, the best possible. For K4 at γ = 0.4915, β = 1.8533 the formula and the simulation both give 3.697516."),
      ],
    },
    {
      id: "results",
      heading: "Six small graphs at depths 1 to 3",
      blocks: [
        p("For each graph and depth I maximised ⟨C⟩ with a Nelder–Mead search written in NumPy: 12 random starts for graphs up to 6 vertices and 6 for larger ones, plus, for p = 2 and 3, one start built by repeating or interpolating the best angles of the previous depth. Each start was followed by a short refinement run. The approximation ratio is ⟨C⟩ divided by the best cut."),
        table(
          ["Graph", "n", "m", "Best cut", "Random", "p = 1", "p = 2", "p = 3"],
          [
            ["Triangle", "3", "3", "2", "1.5", "2.0 (1.0)", "2.0 (1.0)", "2.0 (1.0)"],
            ["4-cycle", "4", "4", "4", "2.0", "3.0 (0.75)", "4.0 (1.0)", "4.0 (1.0)"],
            ["K4", "4", "6", "4", "3.0", "3.69752 (0.92438)", "4.0 (1.0)", "4.0 (1.0)"],
            ["5-cycle", "5", "5", "4", "2.5", "3.75 (0.9375)", "4.0 (1.0)", "4.0 (1.0)"],
            ["K3,3", "6", "9", "9", "4.5", "6.23205 (0.69245)", "8.01976 (0.89108)", "8.85786 (0.98421)"],
            ["Prism", "6", "9", "7", "4.5", "5.93922 (0.84846)", "6.60295 (0.94328)", "6.87802 (0.98257)"],
          ],
          "Best ⟨C⟩ found, with the approximation ratio in brackets. Exact simulation. The prism is two triangles joined by three rungs."
        ),
        p("The ratio never falls as p grows, as the argument above requires. The small graphs reach 1.0 at p = 2. The two six-vertex three-regular graphs improve more slowly. The 5-cycle’s 3.75 at p = 1 is the ring formula, 5 edges × 0.75, even though an odd ring’s best cut is only 4."),
        h3("Equivalent angles"),
        p("The optimiser reported (γ, β) = (0.7854, 1.9635) for the 4-cycle at p = 1. Since 1.9635 = π/8 + π/2, this is the same point as (π/4, π/8) by the β symmetry. For K3,3 it reported (2.5261, 1.9635), which is (π − 0.6155, π/8 + π/2). Different runs land on different copies of the same optimum, so comparing raw angles between papers needs care."),
        h3("A coarse grid can mislead"),
        p("I evaluated the 4-cycle at p = 1 on a grid with γ in steps of π/8 over [0, π) and β in steps of π/8 over [0, π/2), 32 points. Twenty of them give exactly 2.0, the random-guess value: every point with β = 0 or β = π/4, and every point with γ = 0 or γ = π/2. The best points, (π/4, π/8) and (3π/4, 3π/8), give 3.0, and the worst, (π/4, 3π/8) and (3π/4, π/8), give 1.0, half the random value. Bad angles do not merely fail to help; they favour bad cuts. On a finer 16 × 8 grid only 34% of the points are within 0.01 of 2.0, so the flat look of the coarse grid comes partly from where its points happen to fall."),
      ],
    },
    {
      id: "rings",
      heading: "Rings: a pattern the original paper conjectured",
      blocks: [
        p("For an even ring every edge can be cut by alternating the groups, so the best cut equals the number of edges, and only two strings achieve it. Farhi, Goldstone and Gutmann call this the ring of disagrees. I optimised rings of 6, 8 and 10 vertices."),
        table(
          ["Ring n", "p", "⟨C⟩", "Ratio", "P(best cut) per shot", "Shots for 99%"],
          [
            ["6", "1", "4.5000", "0.7500", "0.2852", "14"],
            ["6", "2", "5.0000", "0.8333", "0.5364", "6"],
            ["6", "3", "6.0000", "1.0000", "1.0000", "1"],
            ["8", "1", "6.0000", "0.7500", "0.1486", "29"],
            ["8", "2", "6.6667", "0.8333", "0.3608", "11"],
            ["8", "3", "7.0000", "0.8750", "0.5381", "6"],
            ["10", "1", "7.5000", "0.7500", "0.0775", "58"],
            ["10", "2", "8.3333", "0.8333", "0.2344", "18"],
            ["10", "3", "8.7500", "0.8750", "0.4027", "9"],
          ],
          "Exact simulation. Shots for 99% is the smallest k with 1 − (1 − P)^k ≥ 0.99."
        ),
        p("For n = 8 and 10 the ratios are 3/4, 5/6 and 7/8. In the full text of the paper the authors report numerical maxima of 3/4, 5/6, 7/8, 9/10, 11/12 and 13/14 for p = 1 to 6, agreeing to 13 decimal places, and from these they conclude that the best ⟨C⟩ is n(2p + 1)/(2p + 2). That is an extrapolation from numerics rather than a proof, and my values agree with it."),
        p("Why does the 6-ring break the pattern at p = 3? Each layer spreads an edge’s operator by one vertex on each side, so after p layers one edge term depends on 2p + 2 vertices. For p = 3 that is 8 vertices, more than the 6-ring has. The edge then sees the whole ring, the calculation is no longer the same as on a long ring, and here the circuit reaches the exact optimum."),
        h3("Good average, small overlap"),
        p("The paper warns that a good ⟨C⟩ does not mean a large chance of the optimal string, and says that for the ring at p = 1 the overlap with the best strings is exponentially small. My numbers show the start of that: at p = 1 the best-cut probability goes 0.2852, 0.1486, 0.0775 for n = 6, 8, 10, roughly halving with every two vertices, while ⟨C⟩/m stays at exactly 0.75. Compared with random guessing it is still a large gain: for n = 10 only 2 of 1,024 strings are optimal, probability 0.00195, so p = 1 is about 40 times better and p = 3 about 206 times better."),
      ],
    },
    {
      id: "cubic",
      heading: "Three-regular graphs: cube, Petersen and Heawood",
      blocks: [
        p("Three-regular graphs are where the published guarantees live. I used three classic ones. The cube (8 vertices, 12 edges) is bipartite, so its best cut is 12. The Petersen graph (10 vertices, 15 edges) has 5-cycles; brute force over 1,024 strings gives a best cut of 12, reached by 10 strings. The Heawood graph (14 vertices, 21 edges), which I built as a 14-ring with chords from each even vertex i to i + 5, is bipartite and its shortest cycle has length 6, which my code checked; its best cut is 21, reached by only 2 of 16,384 strings."),
        table(
          ["Graph", "p", "⟨C⟩", "Ratio", "⟨C⟩ per edge", "P(best cut)", "Shots for 99%"],
          [
            ["Cube", "1", "8.30940", "0.69245", "0.69245", "0.1863", "23"],
            ["Cube", "2", "9.69534", "0.80794", "0.80794", "0.5207", "7"],
            ["Cube", "3", "11.35257", "0.94605", "0.94605", "0.8716", "3"],
            ["Petersen", "1", "10.38675", "0.86556", "0.69245", "0.16824", "25"],
            ["Petersen", "2", "11.10532", "0.92544", "0.74035", "0.4490", "8"],
            ["Petersen", "3", "11.72364", "0.97697", "0.78158", "0.8438", "3"],
            ["Heawood", "1", "14.54145", "0.69245", "0.69245", "0.03221", "141"],
            ["Heawood", "2", "15.87404", "0.75591", "0.75591", "0.14526", "30"],
          ],
          "Exact simulation; the Heawood graph at p = 3 was not run. Ratio is ⟨C⟩ over the best cut; per edge is ⟨C⟩ over m."
        ),
        p("Look at the per-edge column at p = 1: all three graphs give 0.69245, because all three are triangle-free and three-regular, exactly as the formula says. The Petersen graph’s ratio looks much better only because its best cut is 12 of 15 edges, so the same per-edge value is a larger share of the optimum. A ratio always has to be read against the graph."),
        h3("Checking a published p = 2 bound"),
        p("Wurtz and Love derived worst-case guarantees beyond p = 1. Their abstract gives a lower bound of 0.7559 at p = 2 for three-regular graphs, with the worst cases being graphs with no cycles of length 5 or less, and a bound of 0.7924 at p = 3 that holds if a pattern they conjecture is true. The Heawood graph is such a graph: its shortest cycle has length 6. My optimiser gave 0.75591 per edge at p = 2, matching their 0.7559. The cube (with 4-cycles) and the Petersen graph (with 5-cycles) reach 0.80794 and 0.74035 per edge, on either side of it. Short cycles change the per-edge value in either direction; what the bound protects is the ratio to the best cut, and the Petersen ratio, 0.92544, is well above it."),
        h3("The classical benchmark"),
        p("Princeton’s COS 521 lecture notes on semidefinite programming describe the Goemans–Williamson algorithm: solve a semidefinite relaxation that gives each vertex a unit vector, then split the vertices with a random hyperplane. An edge whose vectors make angle θ is cut with probability θ/π, while the relaxation counts it as (1 − cos θ)/2, and the ratio of the two is at least 0.87856 for every θ. The notes add that if the Unique Games Conjecture is true, no polynomial-time algorithm beats this ratio, and that not all experts believe the conjecture. The QAOA paper itself says its p = 1 guarantee on three-regular graphs is not as good as known classical algorithms."),
        table(
          ["Method", "Worst-case ratio", "Where it comes from"],
          [
            ["Random split", "0.5", "Each edge cut with probability 1/2"],
            ["QAOA p = 1, three-regular", "0.6924", "Farhi, Goldstone and Gutmann (proved)"],
            ["QAOA p = 2, three-regular", "0.7559", "Wurtz and Love (proved)"],
            ["QAOA p = 3, three-regular", "0.7924", "Wurtz and Love (conditional on their conjecture)"],
            ["Goemans–Williamson, any graph", "0.87856", "COS 521 notes"],
          ],
          "Worst-case guarantees, not typical results. On particular small graphs QAOA often does far better than its guarantee."
        ),
        h3("Brute force wins at this size"),
        p("A laptop checks all 1,024 Petersen splits almost instantly. Even blind random sampling finds an optimal Petersen string with 99% confidence after about 470 draws (ln 0.01 / ln(1 − 10/1024) = 469.3), and an optimal cube string (2 of 256) after about 588. QAOA at p = 3 needs about 3 shots, but each shot is a full circuit run on a quantum device, after an angle search costing thousands of circuit evaluations. These experiments show the mechanism, not an advantage. The interesting regime is hundreds or thousands of vertices, where exact simulation is impossible and the classical competition is strong."),
      ],
    },
    {
      id: "sampling",
      heading: "Average cut versus the chance of the best cut",
      blocks: [
        p("The approximation ratio averages over shots. In practice you sample many times and keep the best string, because any string’s cut is cheap to check. So the number that often matters more is the probability that a single shot is optimal."),
        table(
          ["Graph", "Uniform random", "p = 1", "p = 2", "p = 3"],
          [
            ["4-cycle (2 of 16 optimal)", "0.125", "0.5313", "1.0", "1.0"],
            ["K3,3 (2 of 64)", "0.03125", "0.3342", "0.7614", "0.9714"],
            ["Prism (6 of 64)", "0.09375", "0.4008", "0.7209", "0.9233"],
          ],
          "Probability that one measurement gives a maximum cut, at the angles my optimiser found. Exact simulation."
        ),
        example(
          "How many shots for K3,3?",
          "At p = 1 each shot is optimal with probability 0.3342.",
          "Ten shots all miss with probability (1 − 0.3342)¹⁰ = 0.0171, so at least one hit has probability 0.9829.",
          "The 99% target needs k with 0.6658^k ≤ 0.01, so k ≥ ln 0.01 / ln 0.6658 = 11.3, which rounds up to 12 shots.",
          "Random guessing needs ln 0.01 / ln(1 − 1/32) = 145.1, so 146 draws."
        ),
        p("The probability is a property of the particular angles, not only of ⟨C⟩. When you report a QAOA result, give both numbers and say how the angles were chosen."),
      ],
    },
    {
      id: "angles",
      heading: "Finding the angles: random starts, warm starts and transfer",
      blocks: [
        p("Everything above depended on finding good angles, and that search is a hard problem of its own. At p = 1 two angles can be scanned on a grid. At p = 3 there are six, and the landscape has many local maxima."),
        h3("An experiment with random starts"),
        p("For the Petersen graph and the cube at p = 3 I ran 20 single Nelder–Mead searches from random angles and compared them with one search started from the p = 2 optimum stretched to three layers (first angle, midpoint, last angle, for both γ and β)."),
        table(
          ["Graph, p = 3", "Random starts within 0.01 of the best", "Median random result", "Worst random result", "One warm start"],
          [
            ["Petersen", "7 of 20", "11.6489", "11.1148", "11.72364"],
            ["Cube", "1 of 20", "10.2682", "9.0502", "11.35257"],
          ],
          "Exact simulation. The warm start reached the best value found in a single run in both cases."
        ),
        p("The median random run on the Petersen graph stopped at 11.6489, a local maximum, while the best value I found is 11.72364. On the cube only 1 run in 20 found the best value. Zhou, Wang, Choi, Pichler and Lukin report the same picture in general: their abstract says random initialisation needs a number of optimisation runs that grows exponentially with p, written 2^O(p), to match what their heuristic strategies achieve in time polynomial in p, and the heuristics they propose use patterns in the optimal angles. My stretched start is a simple version of that idea."),
        h3("Reusing angles across graphs"),
        p("Brandão, Broughton, Farhi, Gutmann and Neven show that, with the angles held fixed, typical instances drawn from a reasonable distribution have nearly the same objective value; they prove it for low depth on large three-regular Max-Cut instances and report simulations in which angles that work well at 10 bits also work well at 24 bits. The p = 1 formula is the extreme case: every triangle-free three-regular graph has exactly the same landscape per edge. At p = 2 the landscapes differ a little, as my transfer test shows."),
        table(
          ["Graph (p = 2)", "Its own best angles", "Heawood’s angles", "Petersen’s angles", "Cube’s angles"],
          [
            ["Cube", "0.80794", "0.78990", "0.77184", "0.80794"],
            ["Petersen", "0.74035", "0.73270", "0.74035", "0.70767"],
            ["Heawood", "0.75591", "0.75591", "0.75108", "0.74415"],
          ],
          "⟨C⟩ per edge at p = 2 when one graph’s optimal angles are used on another. Exact simulation."
        ),
        p("Borrowed angles lose at most 0.036 per edge here, and the Heawood graph, which has no short cycles, loses less than 0.012 with either borrowed set. In a large three-regular graph with few short cycles, most edges see the same tree-like neighbourhood at low depth, which is why fixed angles behave so similarly across such graphs. Starting the optimiser from borrowed angles and refining them is usually far cheaper than a cold search."),
        h3("The shot bill"),
        p("On hardware each evaluation of ⟨C⟩ is an average over shots. As an illustration, if one estimate uses 1,000 shots and a search needs 500 evaluations, that is 500,000 circuit runs for one angle set, before any final sampling. Warm starts and transfer matter because they cut that bill. When and why such landscapes flatten as circuits grow is treated in the lesson on variational circuit expressivity."),
      ],
    },
    {
      id: "cost",
      heading: "What the circuits cost, and what noise does",
      blocks: [
        p("Count gates before compilation. A depth-p circuit on n vertices and m edges has n Hadamards, p·m RZZ gates and p·n RX gates, so n + p(m + n) in total."),
        table(
          ["Graph", "n", "m", "Gates per layer", "Total at p = 1", "Total at p = 3"],
          [
            ["Triangle", "3", "3", "6", "9", "21"],
            ["4-cycle", "4", "4", "8", "12", "28"],
            ["K4", "4", "6", "10", "14", "34"],
            ["5-cycle", "5", "5", "10", "15", "35"],
            ["K3,3 or prism", "6", "9", "15", "21", "51"],
            ["Petersen", "10", "15", "25", "35", "85"],
          ],
          "Gate counts before compilation, counting each RZZ as one gate."
        ),
        h3("A noise budget for the Petersen graph"),
        p("With the CX–RZ–CX construction, each RZZ costs two CNOTs. As an illustration only, suppose each CNOT fails independently with probability 0.5% and ignore every other error. The chance that a run has no CNOT error is then 0.995 raised to the number of CNOTs."),
        table(
          ["p", "RZZ gates", "CNOTs", "Error-free runs at 0.5%", "Error-free runs at 0.1%", "Ideal P(best cut)"],
          [
            ["1", "15", "30", "0.8604", "0.9704", "0.16824"],
            ["2", "30", "60", "0.7403", "0.9417", "0.4490"],
            ["3", "45", "90", "0.6369", "0.9139", "0.8438"],
          ],
          "Illustrative error rates, my arithmetic. Routing on hardware with limited connectivity adds SWAP gates and makes these counts larger."
        ),
        p("At p = 3 and 0.5% per CNOT, 36% of runs contain at least one two-qubit error. If those runs were useless, the best-cut probability would fall from 0.8438 to about 0.8438 × 0.6369 = 0.537, still above p = 2’s ideal 0.4490 but with a much smaller margin. That crude model ignores readout errors and decoherence, so treat it as a sketch of the trade-off: depth improves the ideal answer and worsens the noisy one. The error mitigation methods lesson covers techniques that spend extra shots to undo part of such errors."),
        h3("What a hardware experiment reported"),
        p("Harrigan and colleagues ran QAOA on Google’s Sycamore superconducting processor. Their abstract reports landscape scans that agree well with theory for instances up to 23 qubits, the largest they studied. On problems matching the chip’s own planar connectivity, the approximation ratio stayed constant as the problems grew, and they report that performance improved with depth, which they describe as a first observation. On Max-Cut and the Sherrington–Kirkpatrick model, which need heavy compilation onto the chip, performance fell as the problems grew, though it stayed above random guessing for circuits with several thousand gates. The authors conclude that problems whose graphs differ from the hardware layout are difficult for near-term devices and suggest using QAOA as a device benchmark. These are the authors’ reported results for their 2020 experiment."),
        h3("Why exact simulation stops"),
        table(
          ["Vertices n", "Bit strings 2ⁿ"],
          [
            ["10", "1,024"],
            ["14", "16,384"],
            ["20", "1,048,576"],
            ["30", "1,073,741,824"],
            ["50", "1,125,899,906,842,624"],
          ],
          "A state vector stores one complex number per string. My largest case, the Heawood graph, needed 16,384."
        ),
      ],
    },
    {
      id: "other-problems",
      heading: "Beyond Max-Cut",
      blocks: [
        p("Max-Cut is the teaching example because its cost operator is a plain sum of ZZ terms. Any problem written as an Ising energy, a sum of Z and ZZ terms, or equivalently as a QUBO (quadratic unconstrained binary optimisation), fits the same circuit. Lucas gave Ising formulations for many NP-complete and NP-hard problems, including all of Karp’s 21, with a number of spins at most cubic in the problem size, written with adiabatic optimisation in mind. The conversion between Ising and QUBO forms is worked through in the annealing versus gate models lesson."),
        h3("Constraints: penalties or a better mixer"),
        p("Many problems have hard constraints, such as every job being assigned exactly once. The usual route adds penalty terms to the cost. Hadfield, Wang, O’Gorman, Rieffel, Venturelli and Biswas argue in their full paper that penalties make the algorithm search a space much larger than the feasible one. Their quantum alternating operator ansatz instead uses mixers that map feasible states only to feasible states and can connect every pair of feasible states, for example XY-type ring mixers that preserve the number of 1s, and they give constructions for graph colouring, maximum independent set, the travelling salesperson problem and single-machine scheduling."),
        example(
          "A penalty in numbers",
          "Two variables x₁ and x₂ must satisfy x₁ + x₂ = 1, and the objective to maximise is 3x₁ + 2x₂.",
          "Add the penalty −A(x₁ + x₂ − 1)². The four assignments 00, 01, 10, 11 score −A, 2, 3 and 5 − A.",
          "With A = 1 the infeasible 11 scores 4 and beats the feasible best, 10, with 3. With A = 3 it scores 2 and 10 wins.",
          "So the weight must exceed 2 here. A very large weight makes the penalty dominate the cost layer’s phases, which is the difficulty a constraint-preserving mixer avoids."
        ),
        h3("Relation to annealing and VQE"),
        p("The QAOA paper treats a Trotterised version of the adiabatic path from the mixer to the cost as one particular choice of angles, which is why the best angles at large p do at least as well as a slow anneal. The annealing versus gate models lesson simulates that limit; here it is enough to know that QAOA keeps the alternating structure but lets an optimiser choose the steps."),
        table(
          ["Feature", "VQE", "QAOA"],
          [
            ["Typical goal", "Lowest energy of a Hamiltonian", "Good solution of an optimisation problem"],
            ["Ansatz", "Chosen freely, often from the physics", "Alternating cost and mixer layers"],
            ["Parameters", "As many as the ansatz has", "2p angles"],
            ["Checking an answer", "Hard for large molecules", "Easy: compute the cut of the string"],
            ["Main difficulty", "Ansatz quality, shot cost, flat landscapes", "Angle search, depth against noise, routing"],
          ],
          "A structural comparison, not a benchmark."
        ),
        h3("Questions to ask of any QAOA result"),
        ol(
          "How many variables and edges, and could the instance be solved exactly by brute force?",
          "What depth p, and how many two-qubit gates after compilation and routing?",
          "Which classical solver was compared, with what time and quality?",
          "Is the reported number the best of many runs, or typical?",
          "If a classical clean-up step follows sampling, does the result get worse when the quantum samples are replaced by random strings?"
        ),
      ],
    },
    {
      id: "limits",
      heading: "Honest limits and common questions",
      blocks: [
        ul(
          "No proven advantage at scale. The proved guarantees on three-regular graphs, 0.6924 at p = 1 and 0.7559 at p = 2, are below the 0.87856 of Goemans–Williamson.",
          "My experiments stop at 14 vertices, because exact simulation doubles in cost with every vertex.",
          "Depth helps the ideal answer and hurts the noisy one, so the useful p on a device depends on its error rates and connectivity.",
          "The angle search can be the bottleneck, and its shot cost multiplies every evaluation.",
          "A good average cut can hide a small chance of the optimal string, as the ring shows."
        ),
        h3("Does QAOA find the exact best answer?"),
        p("Not guaranteed at finite p. It produces a distribution biased toward good strings; you sample it and keep the best, which you can verify classically."),
        h3("What do γ and β do?"),
        p("γ sets how strongly the cost layer writes phases proportional to the cut value. β sets how far the mixer moves amplitude between neighbouring strings. On rings at p = 1 the best values are γ = π/4 and β = π/8; on triangle-free three-regular graphs, γ = 0.6155 and β = π/8."),
        h3("Why did the 4-cycle stop at 0.75 at p = 1?"),
        p("Because any ring at p = 1 is limited to 0.75 per edge by the formula. One more layer lets the 4-cycle reach 1.0, and the best-cut probability rises from 0.5313 to 1.0."),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          ["A graph has 12 edges. What cut does a uniformly random split give on average?", "Each edge is cut with probability 1/2, so the average is 12/2 = 6."],
          ["You want the cost layer exp(−iγC) with C = Σ½(1 − Z_iZ_j). Which Qiskit RZZ angle do you use on each edge?", "RZZ(−γ). Qiskit defines RZZ(θ) = exp(−iθ/2 · ZZ), and exp(−iγ · ½(1 − ZZ)) = e^(−iγ/2) · exp(+iγ/2 · ZZ), so θ = −γ up to a global phase."],
          ["An optimiser reports β = 2.0 for a Max-Cut instance. Which β in [0, π/2) gives the same ⟨C⟩?", "2.0 − π/2 = 0.4292. Adding π/2 to β flips every bit up to a phase, and flipping all bits leaves every cut value unchanged."],
          ["Using the p = 1 formula, what is the best ⟨C⟩ for a 12-vertex ring?", "Rings are triangle-free with D = 2, so each edge is cut with probability 0.75 at γ = π/4, β = π/8. With 12 edges, ⟨C⟩ = 9."],
          ["For triangle-free graphs with D = 4 neighbours, find the best p = 1 angle γ and the per-edge cut probability.", "tan²γ = 1/(D − 1) = 1/3, so γ = π/6 = 0.5236. Then sin γ cos³γ = (1/2)(√3/2)³ = 0.32476, and the probability is (1 + 0.32476)/2 = 0.66238."],
          ["The Petersen graph and the cube both have per-edge value 0.69245 at p = 1. Why are their approximation ratios 0.866 and 0.692?", "Both are triangle-free and three-regular, so ⟨C⟩ = 0.69245·m. The cube’s best cut is all 12 edges, giving 0.69245; the Petersen best cut is 12 of 15 edges, so the ratio is 0.69245 × 15/12 = 0.86556."],
          ["The paper concludes the best ring value is n(2p + 1)/(2p + 2). What does it predict for a 10-ring at p = 4, and why might a 6-ring at p = 3 not follow it?", "10 × 9/10 = 9.0. After p layers an edge term depends on 2p + 2 vertices; for p = 3 that is 8, more than 6, so the edge sees the whole small ring and the long-ring formula need not hold. My simulation gave the full 6.0 there."],
          ["A QAOA run gives the best cut with probability 0.15 per shot. How many shots give 99% confidence of seeing it at least once?", "k ≥ ln 0.01 / ln 0.85 = 28.3, so 29 shots."],
          ["A p = 3 Max-Cut circuit on a graph with 20 edges uses two CNOTs per RZZ. With 0.2% error per CNOT, what fraction of runs is free of CNOT errors?", "3 × 20 × 2 = 120 CNOTs, and 0.998¹²⁰ = 0.786, so about 79% of runs, before routing, readout and other errors."],
          ["Why is the 0.7559 bound of Wurtz and Love matched by the Heawood graph and not by the cube?", "Their worst cases at p = 2 are three-regular graphs with no cycles of length 5 or less. The Heawood graph’s shortest cycle has length 6, so each edge sees the worst-case tree-like neighbourhood, and my simulation gave 0.75591 per edge. The cube has 4-cycles and reached 0.80794 per edge."],
          ["In the penalty example, what is the smallest whole-number weight A that makes the feasible assignment 10 win, and why can a very large A be a bad choice?", "The infeasible 11 scores 5 − A and must be below 3, so A > 2; A = 3 works. A very large A makes the penalty dominate, so the cost layer spends its phases separating feasible from infeasible strings rather than ranking the feasible ones."],
        ),
      ],
    },
  ],
  refs: [
    { title: "A Quantum Approximate Optimization Algorithm", url: "https://arxiv.org/pdf/1411.4028", publisher: "arXiv (Farhi, Goldstone, Gutmann, 2014)", note: "Opened 22 December 2026. Full text: U(C, γ) = exp(−iγC), U(B, β) = exp(−iβB) with B = Σσˣ, uniform start |s⟩, γ in [0, 2π] and β in [0, π]; depth linear in p times at worst the number of constraints, 3p for the ring; p = 1 guarantee 0.6924 on three-regular graphs; ring maxima 3/4 to 13/14 for p = 1 to 6 and the conclusion n(2p + 1)/(2p + 2); the warning about exponentially small overlap on the ring; the Trotterised adiabatic argument and the limit as p grows; the remark that the p = 1 result is not as good as known classical algorithms." },
    { title: "The Quantum Approximation Optimization Algorithm for MaxCut: A Fermionic View", url: "https://arxiv.org/pdf/1706.02998", publisher: "arXiv (Wang, Hadfield, Jiang, Rieffel, 2017)", note: "Opened 22 December 2026. Full text: the p = 1 edge expectation of Theorem 1 (Eq. 14), printed with sin²β while the appendix (Eq. A11) uses the square of sin 2β; Corollary 1 for triangle-free regular graphs with optimum (arctan(1/√d), π/8). The sin 2β form was confirmed against my simulation." },
    { title: "MAXCUT QAOA performance guarantees for p > 1", url: "https://arxiv.org/abs/2010.11209", publisher: "arXiv (Wurtz, Love, 2020)", note: "Opened 22 December 2026. Abstract: p = 2 lower bound 0.7559 for three-regular graphs, worst cases with no cycles of length 5 or less; p = 3 bound 0.7924 conditional on a conjectured hierarchy; earlier p = 1 bound 0.692." },
    { title: "Quantum Approximate Optimization Algorithm: Performance, Mechanism, and Implementation on Near-Term Devices", url: "https://arxiv.org/abs/1812.01041v2", publisher: "arXiv (Zhou, Wang, Choi, Pichler, Lukin, 2018)", note: "Opened 22 December 2026. Abstract: heuristic initialisation strategies based on patterns in optimal parameters find quasi-optimal parameters in poly(p) time, while random initialisation needs 2^O(p) optimisation runs; non-adiabatic mechanisms; resource analysis for near-term hardware." },
    { title: "For Fixed Control Parameters the Quantum Approximate Optimization Algorithm’s Objective Function Value Concentrates for Typical Instances", url: "https://arxiv.org/abs/1812.04170v1", publisher: "arXiv (Brandão, Broughton, Farhi, Gutmann, Neven, 2018)", note: "Opened 22 December 2026. Abstract: with fixed parameters typical instances have nearly the same objective value; proved for low depth on large three-regular Max-Cut instances; parameters good at 10 bits also good at 24 bits in simulation." },
    { title: "Quantum Approximate Optimization of Non-Planar Graph Problems on a Planar Superconducting Processor", url: "https://arxiv.org/abs/2004.04197v2", publisher: "arXiv (Harrigan et al., 2020)", note: "Opened 22 December 2026. Abstract: QAOA on Google’s Sycamore processor; landscape scans agree with theory up to 23 qubits; hardware-native problems keep a size-independent ratio and improve with depth; compiled Max-Cut and Sherrington–Kirkpatrick problems degrade with size but beat random guessing for circuits with several thousand gates; suggestion to use QAOA as a device benchmark." },
    { title: "From the Quantum Approximate Optimization Algorithm to a Quantum Alternating Operator Ansatz", url: "https://arxiv.org/pdf/1709.03489", publisher: "arXiv (Hadfield, Wang, O’Gorman, Rieffel, Venturelli, Biswas; 2017, version of 2019)", note: "Opened 22 December 2026. Full text, first 100,000 characters: penalty terms enlarge the search space; mixers that keep states feasible and connect all feasible states; XY-type ring mixers and partial mixers; constructions for graph colouring, maximum independent set, travelling salesperson and single-machine scheduling." },
    { title: "Ising formulations of many NP problems", url: "https://arxiv.org/abs/1302.5843", publisher: "arXiv (A. Lucas, 2013; published in Frontiers in Physics)", note: "Opened 22 December 2026. Abstract: Ising formulations for many NP-complete and NP-hard problems, including all of Karp’s 21; spin count at most cubic in problem size; aimed at adiabatic quantum optimisation." },
    { title: "Semidefinite Programming and Approximating the Maximum Cut (COS 521 lecture notes)", url: "https://www.cs.princeton.edu/courses/archive/fall24/cos521/Lectures/lec7.pdf", publisher: "Princeton University, COS 521 Advanced Algorithm Design, Fall 2024", note: "Opened 22 December 2026. The Goemans–Williamson algorithm: SDP relaxation, random hyperplane rounding, cut probability θ/π against (1 − cos θ)/2, ratio at least 0.87856; Unique Games Conjecture statement and the note that not all experts believe it." },
    { title: "RZZGate (Qiskit SDK API reference)", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.library.RZZGate", publisher: "IBM Quantum documentation", note: "Opened 22 December 2026. Definition RZZ(θ) = exp(−iθ/2 · Z⊗Z) with diagonal entries e^(−iθ/2), e^(iθ/2), e^(iθ/2), e^(−iθ/2). The page gives no CX–RZ–CX construction; that identity was checked separately in NumPy." },
  ],
};
