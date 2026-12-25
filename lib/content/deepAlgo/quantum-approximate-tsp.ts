import type { DeepProfile } from "../deepTypes";

export const quantumApproximateTsp: DeepProfile = {
  checkedOn: "December 25, 2026",
  sections: [
    {
      heading: "Lucas’s TSP energy, applied to a four-city instance term by term",
      body: [
        "Lucas’s 2014 version of the paper writes the travelling salesman energy as H = H_A + H_B. H_A is his Hamiltonian-cycle energy: A·Σ_v(1 − Σ_j x_v,j)² forces each city to appear once, A·Σ_j(1 − Σ_v x_v,j)² forces each stop to hold one city, and on an incomplete graph a third term charges A for consecutive stops joined by a missing edge. On a complete graph that third term is empty. H_B = B·Σ W_uv Σ_j x_u,j x_v,j+1 adds the length of every leg used. He fixes the first city to remove the rotational copies of each tour, which brings N² variables down to (N − 1)², and states that 0 < B·max(W_uv) < A keeps any constraint violation from paying.",
        "The instance used on this page has four cities with illustrative distances: AB = 3, AC = 7, AD = 4, BC = 2, BD = 6 and CD = 5, so max(d) = 7. City A is fixed at stop 0. The nine variables are x[B,1], x[B,2], x[B,3], x[C,1], …, x[D,3], read as a 3 × 3 matrix with rows B, C, D and columns stops 1, 2, 3. Each squared penalty expands, using x² = x, into a constant A, a linear term −A·x for each variable it contains and a pair term 2A·x·y for each pair of variables in the same row or column.",
        "Counting the pieces gives a concrete feel for the encoding. Each variable sits in one row and one column, so its linear coefficient is −2A plus any leg to or from A: x[B,1] gets −2A + d(A,B) = −2A + 3, x[C,2] gets −2A, x[D,3] gets −2A + d(D,A) = −2A + 4. Row and column penalties create 3 rows × 3 pairs + 3 columns × 3 pairs = 18 pair terms of weight 2A. Distances create 12 more, one for each ordered pair of different cities at stops (1, 2) and (2, 3). The constant is 6A. These 30 pairs never overlap, because a distance pair always joins different cities at different stops.",
        "Substituting x = (1 − z)/2 turns the QUBO into an Ising energy with nine fields hᵢ, 30 couplings Jᵢⱼ and an offset. With A = 8 and B = 1 the couplings take only four values: 4.0 for every penalty pair (2A/4) and d/4 for distance pairs, that is 0.5 for B–C legs, 1.25 for C–D and 1.5 for B–D. The fields run from −11.5 to −13.5 and the offset is 75. Building the same operator in Qiskit 2.6.3 as a SparsePauliOp gave 40 Pauli terms (one identity, nine Z, thirty ZZ) whose diagonal matched the NumPy energies on all 512 basis states.",
      ],
      table: {
        caption: "The eight lowest of the 512 energies for the four-city QUBO with A = 8, B = 1 (brute force with NumPy 2.5.3 on 25 December 2026; bit order x[B,1] x[B,2] x[B,3] x[C,1] … x[D,3])",
        headers: ["Bit string", "Valid tour?", "Reading", "Penalty paid", "Distance", "Energy"],
        rows: [
          ["100010001", "Yes", "A→B→C→D→A", "0", "14", "14"],
          ["001010100", "Yes", "A→D→C→B→A (same tour reversed)", "0", "14", "14"],
          ["010100001", "Yes", "A→C→B→D→A", "0", "19", "19"],
          ["010001100", "Yes", "A→D→B→C→A (reversed)", "0", "19", "19"],
          ["001010000", "No", "C at stop 2, B at stop 3; D missing, stop 1 empty", "2A = 16", "5", "21"],
          ["100010000", "No", "B at stop 1, C at stop 2; D missing, stop 3 empty", "2A = 16", "5", "21"],
          ["100001010", "Yes", "A→B→D→C→A", "0", "21", "21"],
          ["001100010", "Yes", "A→C→D→B→A (reversed)", "0", "21", "21"],
        ],
      },
      after: [
        "At A = 8 the six valid strings occupy six of the eight lowest levels and the cheapest invalid strings tie with the worst tour. The pattern of those invalid strings matters: they drop a whole city and a whole stop at once, which costs only two units of A, and keep the cheap B–C leg. That is the general weakness of one-hot penalties. The minimum price of leaving a tour is 2A, while the gain can be close to the length of the legs removed.",
      ],
    },
    {
      heading: "How large must the penalty be? A sweep from A = 0.5 to A = 20",
      body: [
        "Lucas’s condition is sufficient, not necessary. For a specific instance the true threshold can be found by brute force: it is the smallest A at which every lowest-energy string is a tour. For the four-city instance the cheapest invalid strings have energy 2A + 5 (penalty count 2, distance 5) and the optimal tour has energy 14, so the threshold is 2A + 5 > 14, that is A > 4.5. A bisection on the full spectrum found the same 4.5, and the table shows the gap between the cheapest invalid string and the optimal tour as A grows.",
      ],
      table: {
        caption: "Penalty sweep for the four-city QUBO, B = 1 (all 512 energies computed with NumPy 2.5.3 on 25 December 2026)",
        headers: ["A", "Ground-state energy", "Ground state all valid?", "Cheapest invalid energy", "Gap (invalid − 14)"],
        rows: [
          ["1", "4", "No", "4", "−10"],
          ["2", "8", "No", "8", "−6"],
          ["3", "11", "No", "11", "−3"],
          ["4", "13", "No", "13", "−1"],
          ["4.5", "14", "No (tie)", "14", "0"],
          ["5", "14", "Yes", "15", "1"],
          ["7", "14", "Yes", "19", "5"],
          ["8", "14", "Yes", "21", "7"],
          ["10", "14", "Yes", "25", "11"],
          ["20", "14", "Yes", "45", "31"],
        ],
      },
      code: {
        caption: "listing.py: build the four-city QUBO and check the penalty threshold by brute force. Run on 25 December 2026 with Python 3.13, NumPy 2.5.3. Output: “A=4: best valid 14, best invalid 13, ground state valid: False”, “A=4.5: best valid 14, best invalid 14, ground state valid: False”, “A=5: best valid 14, best invalid 15, ground state valid: True”, “A=8: best valid 14, best invalid 21, ground state valid: True”.",
        lines: [
          "import itertools, numpy as np",
          "D = np.array([[0,3,7,4],[3,0,2,6],[7,2,0,5],[4,6,5,0]])   # cities A,B,C,D",
          "def energy(x, A):",
          "    X = x.reshape(3, 3)                  # row = city B,C,D; column = stop 1,2,3",
          "    pen = ((1 - X.sum(1))**2).sum() + ((1 - X.sum(0))**2).sum()",
          "    dist = sum(D[0, v]*X[v-1, 0] + D[v, 0]*X[v-1, 2] for v in (1, 2, 3))",
          "    dist += sum(D[u, v]*X[u-1, j]*X[v-1, j+1]",
          "                for j in (0, 1) for u in (1, 2, 3) for v in (1, 2, 3) if u != v)",
          "    return A*pen + dist",
          "S = np.array(list(itertools.product([0, 1], repeat=9)))",
          "ok = np.array([(s.reshape(3,3).sum(0) == 1).all() and (s.reshape(3,3).sum(1) == 1).all() for s in S])",
          "for A in (4, 4.5, 5, 8):",
          "    E = np.array([energy(s, A) for s in S])",
          "    print(f\"A={A}: best valid {E[ok].min():g}, best invalid {E[~ok].min():g}, \"",
          "          f\"ground state valid: {bool(ok[np.isclose(E, E.min())].all())}\")",
        ],
      },
      after: [
        "Two practical points follow. First, Lucas’s bound (A > 7 here) costs little on a four-city instance but grows with the longest edge, so a single long leg in a real map forces a large A on every term. Jain’s 2021 annealer study set its Lagrange multipliers to 8, the largest entry of its distance matrix. Second, a large A squeezes the distance information into a small slice of the energy range: at A = 20 the 512 energies run from 14 to 560, while the three tours differ by only 7. On hardware that sets couplings with limited precision, that slice is what noise eats first.",
      ],
    },
    {
      heading: "QAOA on the same nine qubits, simulated exactly",
      body: [
        "QAOA with p layers prepares the uniform superposition of all 512 strings and then alternates e^(−iγₖH), a phase equal to the QUBO energy, with e^(−iβₖΣX), a rotation of every qubit. This page simulated the nine-qubit state exactly with NumPy (no shot noise, no hardware noise), minimised the expected energy over the 2p angles with SciPy’s Nelder–Mead from 40 random starting points, and kept the best result. The numbers are therefore the best angles found, not a proven global optimum, and they describe an ideal device.",
        "Because the QAOA lesson on this site works through Max-Cut, where every bit string is a valid answer, the interesting quantity here is different: how much probability lands on valid tours at all, and how the penalty weight changes that. A uniform random string is the optimal tour with probability 2/512 ≈ 0.39% and a valid tour with probability 6/512 ≈ 1.17%.",
      ],
      table: {
        caption: "Exact state-vector QAOA (transverse-field mixer) for the four-city QUBO, best of 40 Nelder–Mead starts per row (NumPy 2.5.3 and SciPy 1.18.1, 25 December 2026). R99 = shots needed for a 99% chance of seeing the optimal tour at least once, ln(0.01)/ln(1 − P).",
        headers: ["Penalty A", "Layers p", "⟨E⟩", "P(optimal tour)", "P(any valid tour)", "R99"],
        rows: [
          ["5", "0 (uniform)", "57.0", "0.39%", "1.17%", "about 1,180"],
          ["5", "1", "23.8", "2.1%", "4.8%", "about 220"],
          ["5", "2", "21.6", "3.0%", "7.7%", "about 150"],
          ["5", "3", "20.1", "5.5%", "12.4%", "about 81"],
          ["8", "0 (uniform)", "75.0", "0.39%", "1.17%", "about 1,180"],
          ["8", "1", "32.7", "2.9%", "7.6%", "about 155"],
          ["8", "2", "27.9", "6.6%", "17.9%", "about 68"],
          ["8", "3", "24.6", "13.8%", "36.2%", "about 31"],
        ],
      },
      after: [
        "Three things stand out. Each layer helps, but even at p = 3 on an ideal simulator nearly two thirds of the samples (with A = 8) are not tours. The larger penalty did better, because it separates the valid strings from the invalid ones more widely and the phase step can then sort them; the threshold value A = 5 leaves invalid strings only one unit above the optimum. And the expected energy is a poor guide to tour quality: at A = 5, p = 3, the mean of 20.1 looks like a tour length between 19 and 21, yet 87.6% of the samples are not tours at all; low-penalty invalid strings and the optimal tour average out to a misleading number.",
        "None of this is evidence for or against an advantage: three tours can be compared by hand. The point of the exercise is to see, with exact numbers, why hardware TSP papers report feasibility ratios next to energies, and why they usually need hundreds or thousands of shots for instances that small.",
      ],
    },
    {
      heading: "Held–Karp on the same distances, step by step",
      body: [
        "The Bellman–Held–Karp dynamic program is the classical exact method that the quantum exact algorithms are measured against. Starting from A, it stores best(S, k), the length of the shortest path that leaves A, visits every city in the set S exactly once and ends at city k in S. Sets of size 1 are single legs; a set of size s is filled from sets of size s − 1 by best(S, k) = min over j in S − {k} of best(S − {k}, j) + d(j, k). The tour length is the minimum over k of best(all, k) + d(k, A).",
        "For four cities the table has 12 entries, (n − 1)·2^(n − 2) in general. Moylett, Linden and Montanaro’s paper quotes the method’s cost as O(n²·2ⁿ) time and O(n·2ⁿ) space, which is why the exponent 2 is the number to beat.",
      ],
      table: {
        caption: "Held–Karp table for the four-city instance (computed for this page with Python 3.13 on 25 December 2026)",
        headers: ["Set S visited after A", "Ends at", "best(S, end)", "Built from"],
        rows: [
          ["{B}", "B", "3", "A→B"],
          ["{C}", "C", "7", "A→C"],
          ["{D}", "D", "4", "A→D"],
          ["{B, C}", "B", "9", "best({C}, C) + CB = 7 + 2"],
          ["{B, C}", "C", "5", "best({B}, B) + BC = 3 + 2"],
          ["{B, D}", "B", "10", "best({D}, D) + DB = 4 + 6"],
          ["{B, D}", "D", "9", "best({B}, B) + BD = 3 + 6"],
          ["{C, D}", "C", "9", "best({D}, D) + DC = 4 + 5"],
          ["{C, D}", "D", "12", "best({C}, C) + CD = 7 + 5"],
          ["{B, C, D}", "B", "11", "min(9 + 2, 10 + 6) via {C, D} ending at C"],
          ["{B, C, D}", "C", "12", "min(10 + 2, 9 + 5) via {B, D} ending at B"],
          ["{B, C, D}", "D", "10", "min(5 + 5, 9 + 6) via {B, C} ending at C"],
        ],
      },
      after: [
        "Closing the tour: best(all, B) + d(B, A) = 11 + 3 = 14, best(all, C) + 7 = 19 and best(all, D) + 4 = 14. The minimum, 14, is reached through B and through D, the two directions of A→B→C→D→A, matching the QUBO ground state. Ambainis and co-authors keep exactly this table for small sets and replace the sweep over large sets by quantum minimum finding over how the cities are split between the two halves of the tour.",
      ],
    },
    {
      heading: "Qubits, tours and run-time bounds from 4 to 50 cities",
      body: [
        "The table puts the encoding cost and the exact-algorithm bounds side by side. The bounds are written without the polynomial factors that O* hides, so the 1.728ⁿ and Held–Karp columns are not wall-clock comparisons; they show how the exponential parts grow. The Grover column is the square root of the number of tours, the cost of naive Grover search over tours if each could be checked in one step, which is far worse than either dynamic program.",
      ],
      table: {
        caption: "Resource counts against the number of cities n (all values computed for this page with Python 3.13 on 25 December 2026; one-hot encoding with the first city fixed)",
        headers: ["n", "Qubits (n − 1)²", "QUBO pair terms (penalty + distance)", "Distinct tours (n − 1)!/2", "Valid fraction of 2^((n − 1)²)", "n²·2ⁿ", "1.728ⁿ", "√ of tours"],
        rows: [
          ["4", "9", "18 + 12", "3", "1.2 × 10⁻²", "256", "8.9", "1.7"],
          ["5", "16", "48 + 36", "12", "3.7 × 10⁻⁴", "800", "15", "3.5"],
          ["8", "49", "294 + 252", "2,520", "9.0 × 10⁻¹²", "1.6 × 10⁴", "80", "50"],
          ["10", "81", "648 + 576", "181,440", "1.5 × 10⁻¹⁹", "1.0 × 10⁵", "237", "426"],
          ["20", "361", "6,498 + 6,156", "6.1 × 10¹⁶", "2.6 × 10⁻⁹²", "4.2 × 10⁸", "5.6 × 10⁴", "2.5 × 10⁸"],
          ["30", "841", "23,548 + 22,736", "4.4 × 10³⁰", "6.0 × 10⁻²²³", "9.7 × 10¹¹", "1.3 × 10⁷", "2.1 × 10¹⁵"],
          ["50", "2,401", "115,248 + 112,896", "3.0 × 10⁶²", "about 10⁻⁶⁶⁰", "2.8 × 10¹⁸", "7.5 × 10¹¹", "1.7 × 10³¹"],
        ],
      },
      after: [
        "The pair-term counts follow from the encoding: penalties give 2(n − 1)·C(n − 1, 2) pairs and distances give (n − 2)(n − 1)(n − 2) ordered pairs between consecutive free stops. Both grow as n³, so a QAOA layer for 50 cities would hold about 228,000 two-qubit rotations before routing on a real chip. For a feel of the exponent, the ratio (2/1.728)ⁿ between the Held–Karp and quantum exponential parts is about 19 at n = 20, 80 at n = 30 and 1,494 at n = 50 (computed for this page).",
      ],
    },
    {
      heading: "The provable algorithms: backtracking for sparse graphs and split-in-half dynamic programming",
      body: [
        "Montanaro’s 2015 backtracking paper is the engine of the bounded-degree result. A classical backtracking algorithm explores a tree of partial solutions; if the tree has T nodes and the problem has n variables, Montanaro’s quantum walk decides whether a solution exists with O(√T·n^(3/2)·log n) uses of the algorithm’s test and branching rules, and his Theorem 2 finds one with an extra log(1/δ) factor for failure probability δ. The paper itself treats constraint satisfaction, with DPLL for k-SAT as its main example, and does not discuss TSP.",
        "Moylett, Linden and Montanaro supplied the TSP side. The Xiao–Nagamochi algorithm for graphs of maximum degree 3 branches in a way that produces O*(2^(3n/10)) ≈ O*(1.231ⁿ) leaves; the square root, 2^(3n/20) ≈ 1.1096ⁿ, gives their O*(1.110ⁿ). Backtracking finds some Hamiltonian cycle that meets the constraints, not the shortest, so they add a binary search over a cost bound, O(log L′) runs with L′ ≤ nL, and report the shortest tour with bounded error 1/3. Degrees 5 and 6 are reduced to these cases by splitting vertices.",
      ],
      table: {
        caption: "Bounded-degree TSP running times as tabulated by Moylett, Linden and Montanaro (arXiv 1612.06203, full text; authors’ reported bounds, quantum bounds carry polylog L factors and bounded error)",
        headers: ["Maximum degree", "Quantum (their paper)", "Classical, polynomial space", "Classical, exponential space"],
        rows: [
          ["3", "O*(1.110ⁿ)", "O*(1.232ⁿ) (Xiao–Nagamochi)", "O*(1.219ⁿ) (Bodlaender et al.)"],
          ["4", "O*(1.301ⁿ)", "O*(1.692ⁿ) (Xiao–Nagamochi)", "O*(1.588ⁿ) (Cygan et al.)"],
          ["5 and 6", "O*(1.680ⁿ)", "O*(1.657ⁿ·L) (Björklund), L-dependent", "not listed"],
        ],
      },
      after: [
        "Two checks on the table: √1.692 ≈ 1.3008, which matches the degree-4 quantum entry, and for degrees 5 and 6 the quantum bound is not better than Björklund’s classical one; the classical bound carries a factor L, so the two are not directly comparable when edge weights are large.",
        "Ambainis, Balodis, Iraids, Kokainis, Prūsis and Vihrovs attack general graphs. Their full text first solves a model problem, finding a path from the bottom to the top of the Boolean hypercube, in O*(1.817ⁿ), against O(n·2ⁿ) classically. For TSP, minimum set cover and feedback arc set the problem is split into two halves of about n/2 elements, quantum minimum finding runs over the recursion, and small subproblems are read from a classically precomputed table. The TSP bound is O*(1.728ⁿ·log L); their Section 5.1 gives the exponent more precisely as about 1.727391ⁿ. The model is QRAM, in which any classical random-access algorithm can be called as a subroutine at its own cost, and every algorithm in the paper uses exponential space. The paper proves upper bounds only; it does not show that 1.728 is optimal for quantum algorithms.",
      ],
    },
    {
      heading: "Hardware runs on TSP, and what they did and did not show",
      body: [
        "Two studies give a picture with numbers. Siddharth Jain (Frontiers in Physics, November 2021) ran eight random 8-city instances, with integer distances from 1 to 8, on a D-Wave Advantage 1.1 annealer, 100 samples of 20 μs each per problem, using an edge-based formulation with n(n − 1)/2 = 28 variables for n = 8. The brute-force check covered (n − 1)!/2 = 2,520 tours. Bentellis, Poggel and Lorenz of Fraunhofer IKS (arXiv 2507.16471, July 2025) ran a 4-city instance (9 qubits) and a 5-city instance (16 qubits) with VQE on four gate-based machines, and 5 to 15 cities on a D-Wave Advantage2 annealer.",
      ],
      table: {
        caption: "Selected quantum hardware results on TSP (authors’ reported values; feasibility = share of samples that were valid tours)",
        headers: ["Study", "Device", "Instance", "Reported result"],
        rows: [
          ["Jain 2021", "D-Wave Advantage 1.1", "8 cities, 8 instances", "Optimum found in 0 of 8; tour lengths 61, 68, 53, 55, 54, 58, 63, 59 against optima 54, 54, 41, 49, 40, 52, 51, 47"],
          ["Jain 2021", "Classical 2-opt, laptop", "Same 8 instances", "Optimum in 5 of 8, under 1 ms each"],
          ["Jain 2021", "D-Wave Advantage 1.1", "9 and 10 cities", "No valid solution in 5 of 8 cases at n = 9; valid in only 1 of 8 at n = 10"],
          ["Bentellis et al. 2025", "IBM ibm_fez (Heron r2)", "4 cities, 9 qubits, VQE", "Feasibility 90.5%"],
          ["Bentellis et al. 2025", "IBM ibm_brisbane (Eagle r3)", "4 cities, 9 qubits, VQE", "Feasibility 22.9%"],
          ["Bentellis et al. 2025", "IQM Garnet", "4 cities, 9 qubits, VQE", "Feasibility 72.6%"],
          ["Bentellis et al. 2025", "AQT Marmot (ion trap)", "4 cities, 9 qubits, VQE", "Feasibility 80.5%; 5-city case could not be run"],
          ["Bentellis et al. 2025", "D-Wave Advantage2", "5 to 15 cities", "Optimum always reached for 5 to 9 cities; harder beyond; embeddings judged unworkable above 15"],
        ],
      },
      after: [
        "What these runs show: current gate-based devices can return valid 4-city tours most of the time, with the newer IBM processor (two-qubit error about 2 × 10⁻³ by the authors’ figures) far ahead of the older one (about 8 × 10⁻³); annealers can embed and sample instances of up to about 15 cities. What they do not show: any speed or quality gain over classical code. Jain’s own conclusion is that the experiments did not demonstrate any quantum advantage, and Bentellis and colleagues describe the field as still focused on toy-sized problems. Every instance in the table is smaller than the 49-city instance that Dantzig, Fulkerson and Johnson solved to optimality in 1954, the first entry in the Waterloo milestone list.",
      ],
    },
    {
      heading: "Keeping the search inside valid tours: swap mixers and other encodings",
      body: [
        "The QAOA table above shows the cost of soft penalties. Hadfield and co-authors’ alternating operator ansatz (arXiv 1709.03489, version 2 of February 2019) removes it for TSP. The state starts in one valid tour, prepared from |00…0⟩ with at most n X gates. The phase operator uses only the distance part, a sum of commuting ZZ terms between city-stop qubits at consecutive stops. The mixer is built from partial mixers that swap two cities between two stops, so every state it reaches is still a superposition of permutation matrices.",
        "The price is gate complexity. Each swap acts on four qubits (city u at stop i, city v at stop j and the two exchanged positions), and the authors’ colour-parity ordering gives about n(n − 1)/2 four-qubit gates per mixer in depth at most 2n, each four-qubit gate being a sum of eight Pauli products that must be compiled into two-qubit gates. They also note that one application only mixes nearby stops, so many repetitions are needed before every tour is reachable. In exchange, no shot is wasted on a non-tour and no penalty weight has to be tuned.",
        "Other studies change the variables instead. Jain’s annealer runs used one variable per edge, n(n − 1)/2 in total, which is fewer than (n − 1)² but cannot exclude several small cycles (subtours) by quadratic penalties alone; he reports exactly that failure among the annealer’s answers. Bentellis and colleagues kept the one-hot (n − 1)² encoding for their gate-based runs. Every choice trades qubits, circuit depth and the share of the state space that is valid; none changes the classical comparison.",
      ],
    },
    {
      heading: "The classical bar: exact records, approximation guarantees and local search",
      body: [
        "The University of Waterloo’s TSP milestone page lists the growth of the largest instance solved to proven optimality: 49 cities in 1954 (Dantzig, Fulkerson and Johnson), 2,392 in 1987 (Padberg and Rinaldi), 13,509 in 1998 and 85,900 in 2006 (Applegate, Bixby, Chvátal, Cook, Espinoza, Goycoolea and Helsgaun). The pla85900 page adds that the instance comes from a VLSI application at Bell Laboratories in the late 1980s, that the computation ran in 2005–06 with Concorde, that the optimal length is 142,382,641 units and that this completed the solution of the whole TSPLIB collection.",
        "For guarantees rather than records, Karlin, Klein and Oveis Gharan (arXiv 2007.01409, 2020) gave a randomised algorithm for metric TSP with approximation ratio 3/2 − ε for some ε > 10⁻³⁶. Their introduction describes the Christofides–Serdyukov 3/2-approximation from four decades earlier as the best known until then. No quantum algorithm offers any approximation guarantee for TSP.",
        "For small instances, simple local search is enough. In Jain’s tests 2-opt, which repeatedly reverses a segment of the tour when that shortens it, reached the optimum on five of eight 8-city problems in under a millisecond each on a 2018 laptop, against 2 ms of annealer sampling time that excluded embedding. Any quantum TSP claim should be read against this ladder: hand-checkable for 4 cities, enumeration for 10, dynamic programming for about 20 to 30, and branch-and-cut codes such as Concorde for tens of thousands.",
      ],
    },
    {
      heading: "Questions to ask of a quantum TSP headline",
      body: [
        "Each question below can be checked against the numbers on this page.",
      ],
      bullets: [
        "How many cities did the quantum processor itself handle? Up to about 15 on an annealer and 5 on gate-based machines in the 2025 benchmark; anything larger involves classical decomposition.",
        "Was the optimum reached, and how often? Feasibility ratios, optimality gaps and the number of shots matter more than a single best sample.",
        "What was the classical baseline? Brute force for 10 cities checks 181,440 tours; 2-opt and Concorde are the fair comparisons, not random sampling.",
        "Which algorithm family is meant? A provable O*(1.728ⁿ) bound needs fault tolerance and QRAM; a QAOA or annealing run on today’s hardware has no proven guarantee.",
        "Is the time measured end to end? Embedding, compilation, queueing and repeated sampling are part of the cost; Jain’s 2 ms of sampling excluded embedding.",
        "Does the claim come from a vendor? Company statements about logistics pilots are claims until an instance, a baseline and a measured gap are published.",
      ],
    },
  ],
  refs: [
    { title: "Ising formulations of many NP problems", url: "https://arxiv.org/pdf/1302.5843", publisher: "arXiv PDF (A. Lucas, Harvard University), v3 dated January 2014", note: "Opened 25 December 2026. Full text, Sections 7.1 and 7.2: Hamiltonian-cycle energy H_A with the three penalty terms, TSP term H_B = B·Σ W_uv Σ_j x_u,j x_v,j+1, the condition 0 < B·max(W_uv) < A with W ≥ 0, N² spins reduced to (N − 1)² by fixing the first city, and the remark that the construction works for directed and incomplete graphs." },
    { title: "Quantum Speedups for Exponential-Time Dynamic Programming Algorithms", url: "https://www.arxiv.org/pdf/1807.05209", publisher: "arXiv PDF (A. Ambainis, K. Balodis, J. Iraids, M. Kokainis, K. Prūsis, J. Vihrovs), v1 13 July 2018", note: "Opened 25 December 2026. Full text: TSP in O*(1.728ⁿ·log L) with the sharper 1.727391ⁿ in Section 5.1, Bellman–Held–Karp O(n²·2ⁿ) for comparison, path in the hypercube O*(1.817ⁿ), set cover and feedback arc set at 1.728ⁿ, the QRAM model and exponential space, the split into halves with quantum minimum finding, and that no lower bound is proved. The abstract page (arxiv.org/abs/1807.05209) was also opened for the 13 July 2018 submission date." },
    { title: "Quantum speedup of the Travelling Salesman Problem for bounded-degree graphs", url: "https://arxiv.org/pdf/1612.06203", publisher: "arXiv PDF (A. E. Moylett, N. Linden, A. Montanaro); Phys. Rev. A 95, 032323 (2017)", note: "Opened 25 December 2026. Full text: quantum O*(1.110ⁿ), O*(1.301ⁿ) and O*(1.680ⁿ) for maximum degree 3, 4 and 5–6, the classical comparison table (Xiao–Nagamochi, Bodlaender et al., Cygan et al., Björklund), Xiao–Nagamochi’s O*(2^(3n/10)) tree, the binary search over cost, Held–Karp O(n²·2ⁿ) time and O(n·2ⁿ) space, and the Note Added on Ambainis’s result. The abstract page gave the journal reference and the 19 December 2016 submission date." },
    { title: "Quantum walk speedup of backtracking algorithms", url: "https://arxiv.org/pdf/1509.02374", publisher: "arXiv PDF (A. Montanaro, University of Bristol)", note: "Opened 25 December 2026. Full text dated 5 January 2016: detection with O(√T·n^(3/2)·log n) tests for a backtracking tree of size T, the search version with a log(1/δ) factor (Theorem 2), the improved bound for a unique solution, and the application to constraint satisfaction and DPLL; the paper does not discuss TSP." },
    { title: "From the Quantum Approximate Optimization Algorithm to a Quantum Alternating Operator Ansatz", url: "https://arxiv.org/pdf/1709.03489", publisher: "arXiv PDF (S. Hadfield, Z. Wang, B. O’Gorman, E. G. Rieffel, D. Venturelli, R. Biswas), v2 February 2019", note: "Opened 25 December 2026. Full text, Section 5.1 (travelling salesperson): one-hot n² encoding, phase separator of commuting ZZ terms, ordering-swap partial mixers that preserve feasibility, colour-parity mixer with about n(n − 1)/2 four-qubit gates in depth at most 2n, eight Pauli products per four-qubit gate, initial tour prepared with at most n X gates." },
    { title: "Solving the Traveling Salesman Problem on the D-Wave Quantum Computer", url: "https://www.frontiersin.org/articles/10.3389/fphy.2021.760783", publisher: "Frontiers in Physics 9 (S. Jain), published 12 November 2021", note: "Opened 25 December 2026. Article page: D-Wave Advantage 1.1, 20 μs anneals and 100 samples, n(n − 1)/2 edge variables, Lagrange multipliers 8, Table 1 tour lengths against brute-force optima for eight 8-city instances (0 of 8 optimal), 2-opt optimal in 5 of 8 in under 1 ms, failures at 9 and 10 cities, and the stated absence of quantum advantage." },
    { title: "Application-Driven Benchmarking of the Traveling Salesperson Problem: a Quantum Hardware Deep-Dive", url: "https://arxiv.org/pdf/2507.16471", publisher: "arXiv PDF (A. Bentellis, B. Poggel, J. M. Lorenz, Fraunhofer IKS), v1 22 July 2025", note: "Opened 25 December 2026. Full text: VQE on ibm_fez, ibm_brisbane, IQM Garnet and AQT Marmot for 4 cities (9 qubits) with Table I feasibility ratios 90.5%, 22.9%, 72.6% and 80.5%, the reported two-qubit error rates, 5-city runs with 16 qubits, D-Wave Advantage2 annealing for 5 to 15 cities with the optimum always reached from 5 to 9, and the toy-size conclusion." },
    { title: "Milestones in the Solution of TSP Instances", url: "https://math.uwaterloo.ca/tsp/history/milestone.html", publisher: "University of Waterloo, TSP pages (W. Cook)", note: "Opened 25 December 2026. Milestone table of the largest instances solved to optimality by year and team, from 49 cities in 1954 (Dantzig, Fulkerson, Johnson) through 2,392 (1987), 13,509 (1998) and 24,978 (2004) to 85,900 (pla85900, 2006)." },
    { title: "pla85900 home page", url: "https://math.uwaterloo.ca/tsp/pla85900/index.html", publisher: "University of Waterloo, TSP pages", note: "Opened 25 December 2026. Origin of the 85,900-city instance in a Bell Laboratories VLSI application, the 2005–06 computation with Concorde, the team members, the optimal tour length of 142,382,641 units, and the statement that this completed the TSPLIB collection." },
    { title: "A (Slightly) Improved Approximation Algorithm for Metric TSP", url: "https://arxiv.org/abs/2007.01409v5", publisher: "arXiv (A. R. Karlin, N. Klein, S. Oveis Gharan), submitted 2 July 2020, v5 March 2022", note: "Opened 25 December 2026. Abstract page: randomised 3/2 − ε approximation for metric TSP with ε > 10⁻³⁶. The PDF of the same version was also opened for the introduction’s description of the Christofides–Serdyukov 3/2-approximation as the previous best." },
  ],
};
