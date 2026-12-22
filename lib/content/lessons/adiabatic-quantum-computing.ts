import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const adiabaticLesson: Lesson = {
  slug: "adiabatic-quantum-computing",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "Adiabatic Quantum Computing",
  seoTitle: "Adiabatic Quantum Computing Explained: the Adiabatic Theorem, Energy Gaps, Run Times and Universality",
  description:
    "The theory of adiabatic quantum computing: the adiabatic theorem and what its rigorous versions really require, encoding a problem as a Hamiltonian, why the minimum gap sets the run time, an exponentially small gap computed step by step, the √N schedule for adiabatic Grover search, and the history-state construction that makes the model equivalent to circuits.",
  intro: [
    "Most of this course describes quantum computers as circuits: gates applied in sequence. Adiabatic quantum computing takes a different route. You encode the answer to a problem as the lowest-energy state of a physical system, prepare an easy system whose lowest-energy state is simple, and then change the system slowly into the hard one. If you go slowly enough, the system stays in its lowest-energy state throughout and ends up holding the answer.",
    "Farhi, Goldstone, Gutmann and Sipser proposed the method in 2000, and Aharonov and colleagues showed in 2004 that it is as powerful as the circuit model. This lesson stays with the theory: what the adiabatic theorem promises and what it does not, how the energy gap controls the run time, how a schedule can rescue or waste a speed-up, and how a whole circuit can be folded into one Hamiltonian. Hardware annealers, problem conversion to Ising form, embedding and the benchmarking debate have their own lesson, Annealing versus Gate Models, and are only summarised here.",
    "You need the Level 2 material on states and gates, the Level 3 lesson on Grover’s algorithm, and comfort with eigenvalues. The complexity lesson in this level is useful background for the sections on NP and universality.",
  ],
  youWillLearn: [
    "The adiabatic theorem in plain language, the usual 1/g² rule of thumb, and why rigorous versions can demand more.",
    "How a problem becomes a Hamiltonian whose ground state is the answer, including how a three-variable clause is reduced to two-body terms.",
    "Worked simulations on one qubit and on a three-variable SAT instance.",
    "How a single far-away low-cost state produces a gap that shrinks faster than exponentially, computed in NumPy.",
    "Why adiabatic Grover search reaches √N only with a gap-matched schedule, with the exact time formula.",
    "How smooth start and stop speeds change the error of a finite-time sweep.",
    "The history-state construction behind the equivalence with circuits, checked on a three-gate example.",
    "Where stoquastic Hamiltonians, error correction and hardware annealing sit relative to the ideal model.",
  ],
  prerequisites: [
    { slug: "grovers-algorithm", title: "Grover’s Algorithm" },
    { slug: "eigenvalues-and-eigenvectors", title: "Eigenvalues and Eigenvectors" },
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" },
  ],
  next: [
    { slug: "annealing-versus-gate-models", title: "Annealing versus Gate Models" },
    { slug: "qaoa-quantum-approximate-optimization", title: "QAOA: Quantum Approximate Optimization" },
    { slug: "qubitization-and-hamiltonian-simulation", title: "Qubitization and Hamiltonian Simulation" },
    { slug: "path-to-fault-tolerance", title: "Path to Fault Tolerance" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site (NumPy 2.5.3: exact time evolution, eigenvalue scans and enumeration); the circuit widget is a QuantumAtlas simulation. Each reference below was opened on 22 December 2026, and its note says what was checked there. Where only an arXiv abstract page was opened, nothing beyond the abstract is claimed from it; where the full text was opened, the note says so. Hardware figures, where they appear, are the authors’ reported values at the date of the source.",
  sections: [
    {
      id: "idea",
      heading: "The idea: change the system slowly",
      blocks: [
        p("A classical picture helps. Place a marble in the lowest point of a bowl and slowly tilt and reshape the bowl. If you move slowly enough, the marble stays at the bottom and ends in the lowest point of the final shape. Move too fast and it sloshes and ends up anywhere."),
        p("In quantum mechanics the same holds for the energy states of a system. The adiabatic theorem says that if a system starts in the ground state, the lowest-energy state, of a Hamiltonian H(0), and the Hamiltonian then changes slowly into H(1), the system stays close to the instantaneous ground state and finishes near the ground state of H(1). The word ‘slowly’ is made precise by the energy gap between the ground state and the first excited state: the smaller the gap, the slower the change has to be. The review by Albash and Lidar gives an early section to this theorem and its several variants, which differ in their assumptions and in how strongly they depend on the gap."),
        p("To compute, we use this as a machine."),
        ol(
          "Choose a starting Hamiltonian H_B with an easy ground state, such as the all-qubits-in-|+⟩ state.",
          "Choose a final Hamiltonian H_P whose ground state encodes the answer to the problem.",
          "Interpolate: H(s) = (1 − s) H_B + s H_P, with s going from 0 to 1 over a total time T.",
          "Measure the qubits at the end. If the evolution was adiabatic, the result is the answer with high probability."
        ),
        diagram("adiabatic-levels", "The two energy levels of H(s) = −(1 − s)X − sZ against s. The start Hamiltonian −X has ground state |+⟩, the end Hamiltonian −Z has ground state |0⟩, and the gap is smallest, 1.414, at s = 0.5."),
        example(
          "One qubit, simulated",
          "Take H(s) = −(1 − s)X − sZ with s = t/T. At s = 0 the ground state is |+⟩, which is easy to prepare. At s = 1 the ground state is |0⟩, the ‘answer’ for this trivial problem.",
          "The two energy levels are ±√((1 − s)² + s²). The gap is twice that, 2√((1 − s)² + s²), which is smallest at s = 1/2, where it equals 2√0.5 = 1.414. A scan of 10,001 points in NumPy finds the same minimum at the same place.",
          "I integrated the Schrödinger equation with 4,000 exact small steps for each total time T and computed the probability of finding |0⟩ at the end: T = 1 gives 0.578, T = 2 gives 0.752, T = 3 gives 0.909, T = 4 gives 0.986, T = 5 gives 1.000 (to three decimals), and T = 10 gives 0.997.",
          "A very fast sweep (T → 0) would leave the state at |+⟩, which gives |0⟩ with probability 0.5. Slower sweeps do better, and by T ≈ 5 the final state is almost exactly the ground state.",
          "The dip at T = 10 is real: finite-time evolutions oscillate around the adiabatic limit, so the success probability wobbles while staying close to 1. The next section explains where the wobble comes from and how to shrink it."
        ),
        diagram("adiabatic-success", "Probability of ending in the ground state against total run time T for the one-qubit example, rising from 0.5 at T = 0 to nearly 1 by T = 5, with small wiggles after that."),
        p("Albash and Lidar state the widely used criterion as a total time that is large compared with the inverse square of the minimum gap, times the matrix element of dH/ds between the ground and excited states, and point out that this argument gives no strict bound on how close the final state is to the target."),
      ],
    },
    {
      id: "condition",
      heading: "The adiabatic condition, checked and qualified",
      blocks: [
        p("For a linear schedule s = t/T, the usual condition asks that the following quantity be much smaller than 1 all along the path."),
        math(
          ["ε(s) = |⟨e₁(s)| dH/ds |e₀(s)⟩| / ( T · g(s)² )", "g(s) = E₁(s) − E₀(s)"],
          "e₀ and e₁ are the ground and first excited eigenvectors of H(s). This is the heuristic form discussed by Albash and Lidar; it is a guide, not a theorem."
        ),
        p("The numerator measures how strongly the change in the Hamiltonian couples the ground state to the excited state; the denominator is the run time times the gap squared."),
        example(
          "Evaluating the condition for one qubit",
          "Here dH/ds = X − Z. Write a = 1 − s, b = s and r = √(a² + b²). The gap is g = 2r, and the matrix element between ground and excited states works out to √(2 − (a − b)²/r²). I checked both against numerical eigenvectors.",
          "At s = 0: matrix element 1, gap 2, so (matrix element)/g² = 0.25. At s = 0.25: 1.265/1.581² = 0.506. At s = 0.5: 1.414/1.414² = 0.707, the maximum. By symmetry it falls back to 0.25 at s = 1.",
          "The condition therefore reads ε_max = 0.707/T.",
          "Compare with the simulation: T = 1 gives ε = 0.71 and success 0.578. T = 2 gives 0.35 and 0.752. T = 3 gives 0.24 and 0.909. T = 4 gives 0.18 and 0.986. T = 5 gives 0.14 and 1.000.",
          "So the estimate is a reasonable guide here: success climbs to nearly 1 once ε drops below about 0.2. A finer scan puts the first T with 99% success at about 4.14, where ε ≈ 0.17."
        ),
        h3("What the rigorous versions say"),
        p("Jansen, Ruskai and Seiler prove explicit bounds on the error of the adiabatic approximation, and I opened their full paper to see the gap dependence. Their main error bound has two kinds of term. There are boundary terms, evaluated only at the start and the end of the path, that scale like ‖dH/ds‖/(T g²). And there is an integral along the whole path containing terms like ‖d²H/ds²‖/g² and ‖dH/ds‖²/g³. Bounding the integral by its worst point gives a dependence on 1/g³ at the minimum gap, not 1/g². The paper notes that the often-quoted 1/g² criterion comes from the first-order term only, and that higher-order terms can depend more strongly on the gap; for the linear interpolations they study, the 1/g² behaviour can be recovered, but that depends on the shape of the gap function."),
        p("So ‘T much larger than 1/g²’ is a first estimate, not a guarantee. The boundary terms also suggest a test: if the Hamiltonian stops changing at the very start and end, they vanish, and the error should fall faster as T grows."),
        example(
          "Linear versus smooth schedule",
          "Keep the same one-qubit H(s), but instead of s = t/T use the smooth schedule s(t) = sin²(πt/(2T)), which starts and ends with zero speed. I computed the error 1 − P(|0⟩) for both.",
          "The table below gives the results. The smooth schedule is worse for short runs, because it has to go faster in the middle, near the minimum gap. The two are about equal at T = 10, and at T = 20 the smooth one wins by a factor of about 39.",
          "The linear schedule’s error oscillates with T. Its largest value over a window of three time units is 2.7 × 10⁻³ starting at T = 10, 5.5 × 10⁻⁴ at T = 20 and 1.5 × 10⁻⁴ at T = 40, close to 0.25/T² each time. Here 0.25 is the value of (matrix element)/g² at the two ends of the path, which fits the boundary terms: their size is set at s = 0 and s = 1, and a 1/T amplitude gives a 1/T² probability.",
          "The near-zero linear error at exactly T = 5 (3 × 10⁻⁸) is one of those oscillations passing through zero, a coincidence of this example."
        ),
        table(
          ["T", "Error, linear s = t/T", "Error, smooth s = sin²(πt/2T)"],
          [
            ["2", "0.248", "0.342"],
            ["4", "0.0144", "0.108"],
            ["8", "2.8 × 10⁻⁴", "4.2 × 10⁻³"],
            ["10", "2.7 × 10⁻³", "2.4 × 10⁻³"],
            ["15", "2.1 × 10⁻⁴", "1.1 × 10⁻⁵"],
            ["20", "1.3 × 10⁻⁴", "3.3 × 10⁻⁶"],
          ],
          "Error = 1 − probability of |0⟩ for H(s) = −(1 − s)X − sZ, from exact time evolution in NumPy."
        ),
        p("Albash and Lidar also mention that for a two-level system Landau and Zener showed the probability of leaving the ground state can be exponentially small in the run time, and they stress that this result is for two-level systems. The table shows the same idea at work: once the boundary effects are removed, the remaining error falls very quickly."),
      ],
    },
    {
      id: "encode",
      heading: "Encoding a problem: a three-variable SAT instance",
      blocks: [
        p("To solve a problem adiabatically, write it as a diagonal Hamiltonian H_P whose entry for each bit string equals the cost of that bit string, with cost 0 for the best solutions. Then the ground states are the solutions. The abstract of Farhi, Goldstone, Gutmann and Sipser describes exactly this for satisfiability: start in the ground state of an easy initial Hamiltonian and evolve towards a final Hamiltonian whose ground state encodes the satisfying assignment."),
        example(
          "The formula from the Grover lesson",
          "Take (x₁ OR x₂) AND (NOT x₁ OR x₃) AND (NOT x₂ OR NOT x₃). Define the cost of an assignment as the number of clauses it violates. H_P is the diagonal matrix of these costs.",
          "Computing all eight: 000 → 1 violated, 001 → 1, 010 → 0, 011 → 1, 100 → 1, 101 → 0, 110 → 1, 111 → 1.",
          "So the ground states (cost 0) are 010 and 101, the two solutions found in the Grover lesson. Every other assignment has cost 1.",
          "The starting Hamiltonian is H_B = −(X₁ + X₂ + X₃), whose ground state is the uniform superposition of all eight assignments, the same state Grover’s algorithm starts from.",
          "I simulated H(s) = (1 − s)H_B + sH_P for different run times T and computed the probability of measuring a solution (010 or 101) at the end. T = 1: 0.306. T = 2: 0.409. T = 5: 0.585. T = 10: 0.784. T = 20: 0.957. T = 50: 0.999.",
          "Guessing at random gives 2/8 = 0.25, so even T = 1 is slightly better. By T = 50 the algorithm is essentially certain.",
          "The relevant gap is between the ground level and the next level the state can reach. The two solutions are related by flipping all three bits, and the start state and both Hamiltonians are unchanged by that flip, so the evolution stays in the flip-symmetric half of the space. Inside that half the minimum gap is 0.756, at s ≈ 0.857."
        ),
        p("The example is tiny, but it shows the whole pipeline. Every clause here has two variables, so each cost term touches at most two qubits."),
        h3("When a clause has three variables"),
        p("A clause such as (x₁ OR x₂ OR x₃) is violated only by x₁ = x₂ = x₃ = 0, so its cost is (1 − x₁)(1 − x₂)(1 − x₃), a three-body term. Hardware and many theoretical constructions prefer two-body terms. One way to get them is to add a helper bit y and a penalty that is zero exactly when y equals the product of two of the variables."),
        example(
          "Reducing a three-body clause, checked by enumeration",
          "Write zᵢ = 1 − xᵢ, so the clause cost is z₁z₂z₃. Introduce y and the penalty P(z₁, z₂, y) = z₁z₂ − 2z₁y − 2z₂y + 3y.",
          "Enumerating: for (z₁, z₂) = (0, 0) the penalty is 0 for y = 0 and 3 for y = 1. For (0, 1) and (1, 0) it is 0 and 1. For (1, 1) it is 1 and 0. So the penalty is 0 exactly when y = z₁z₂, and at least 1 otherwise.",
          "Now use the two-body cost C = y·z₃ + M·P with M = 2. I enumerated all 16 combinations of (x₁, x₂, x₃, y) and took the minimum over y for each x: it equals z₁z₂z₃ in all 8 cases. M = 1 also works for this clause.",
          "The price is one extra qubit for each such product, and larger coefficients. Turning whole problems into this quadratic form, and fitting them onto a device’s wiring, is the subject of the annealing lesson."
        ),
        callout("Why the cost function is a design choice", "Different ways of counting violations give Hamiltonians with the same ground states but different gaps. Part of designing an adiabatic algorithm is choosing an encoding and a path whose gap stays large."),
      ],
    },
    {
      id: "gap",
      heading: "The gap decides everything",
      blocks: [
        p("The central question about any adiabatic algorithm is how the minimum gap shrinks as the problem grows: polynomially in the number of variables n gives polynomial run time, exponentially gives exponential run time."),
        p("Farhi and his collaborators were direct about this in their abstract: they could not estimate the gap in general, and so gave no general bound on the running time. For special symmetric instances the symmetry makes the gap computable, and there they show polynomial running time. They do not claim a general polynomial-time algorithm for satisfiability."),
        example(
          "What a small gap costs",
          "Using the rule of thumb that run time grows like 1/g² for a minimum gap g, compare three gap behaviours at n = 40 variables.",
          "Gap 1/n: run time of order n² = 1,600 time units. Polynomial.",
          "Gap 1/n⁴: run time of order n⁸ ≈ 6.6 × 10¹². Polynomial but very large.",
          "Gap 2^(−n/2): run time of order 2ⁿ ≈ 1.1 × 10¹², and for n = 80 it is 2⁸⁰ ≈ 1.2 × 10²⁴. Exponential.",
          "Doubling n from 40 to 80 multiplies the exponential case by about a trillion, but the n² case only by 4. This is why the theory is mostly about gaps."
        ),
        p("There is a hard limit behind this. Bennett, Bernstein, Brassard and Vazirani showed that relative to a random oracle, with probability 1, a quantum computer cannot solve NP in time o(2^(n/2)), and that Grover’s algorithm meets this bound. A black-box adiabatic search obeys the same limit. Adiabatic computing is not a way around the hardness of NP. It is a different way of looking at the same search, and for some instances the gap must be small."),
      ],
    },
    {
      id: "exp-gap",
      heading: "An exponentially small gap you can compute",
      blocks: [
        p("Van Dam, Mosca and Vazirani built a family of instances on which the adiabatic algorithm is exponentially slow, and I opened their full paper to see how. The cost is the Hamming weight of the bit string, the number of 1s, which on its own is easy: the minimum is 00…0 and every bit can be settled independently. Then a single string, 11…1, is given an even lower cost. The global optimum sits in a narrow basin far away, while the old minimum keeps a much larger basin. For their version they bound the minimum gap by O(n/√2ⁿ), which gives a run time of Ω(2ⁿ/n²) under the 1/g² rule."),
        p("The same mechanism appears in a version I built for this page. Take H_B = (1/2)Σ(1 − Xᵢ), whose ground state is |+⟩ on every qubit, and a diagonal H_P with entry equal to the Hamming weight, except that the string 11…1 gets cost −1. Both Hamiltonians are unchanged when qubits are permuted, and so is the start state, so the evolution stays among the n + 1 symmetric states, one for each Hamming weight. That makes n = 32 as cheap to compute as n = 4."),
        example(
          "The gap with and without the far-away minimum",
          "Without the perturbation, H(s) is a sum of n independent one-qubit Hamiltonians, and the minimum gap is 0.707 for every n. A run time of a few units works for any size.",
          "With the perturbation, I scanned s on a grid of 20,001 points and then refined the minimum by ternary search. The minimum gaps are: n = 4: 0.164. n = 6: 0.0222. n = 8: 1.6 × 10⁻³. n = 10: 8.4 × 10⁻⁵. n = 12: 3.4 × 10⁻⁶. n = 14: 1.2 × 10⁻⁷. n = 16: 3.3 × 10⁻⁹.",
          "The ratio of successive gaps (n to n + 2) grows: 7.4, 13.8, 19.1, 24.5, 29.8, 35.2. In this version the gap shrinks even faster than a fixed exponential, which is consistent with the paper’s result, an upper bound on the gap.",
          "The 1/g² rule then asks for run times of about 37 at n = 4, 3.9 × 10⁵ at n = 8, 8.4 × 10¹⁰ at n = 12 and 9.3 × 10¹⁶ at n = 16. For n = 16 there are only 65,536 strings to check by brute force.",
          "The minimum moves from s ≈ 0.43 at n = 4 to s ≈ 0.65 at n = 16. At n = 16 and s = 0.65 the energy of 11…1 alone, 2.15, is close to the ground energy of the unperturbed system, 2.09: the trouble sits at the point where the two basins compete, in one narrow avoided crossing. Away from it the gap is large.",
          "Beyond n ≈ 20 the gap falls below what double-precision eigenvalues can resolve (about 10⁻¹⁵ here), so I do not report it."
        ),
        p("The paper describes the adiabatic algorithm as a kind of quantum local search, and this example shows the failure mode of local search: the state follows the broad basin and misses the narrow one. A classical program that simply tries 11…1 solves this instance at once, so the example is about the limits of one path and one schedule, not about the problem being hard."),
        table(
          ["Example on this page", "Minimum gap", "How it scales"],
          [
            ["One qubit, −(1 − s)X − sZ", "1.414", "Fixed"],
            ["Three-variable SAT, symmetric sector", "0.756", "Single instance"],
            ["Hamming weight, unperturbed", "0.707", "Constant in n"],
            ["Hamming weight with 11…1 lowered", "3.3 × 10⁻⁹ at n = 16", "Faster than exponential"],
            ["Adiabatic Grover, N items", "1/√N", "Square root of N"],
            ["History state, L gates (later section)", "0.0123 at L = 9", "About 1/L²"],
          ],
          "Minimum gaps computed in NumPy for the examples in this lesson."
        ),
      ],
    },
    {
      id: "grover",
      heading: "Adiabatic Grover search: why the schedule matters",
      blocks: [
        p("Roland and Cerf ran Grover’s search problem adiabatically, and I opened their full paper to follow the calculation. Take H₀ = I − |ψ₀⟩⟨ψ₀|, where |ψ₀⟩ is the uniform superposition, and H_m = I − |m⟩⟨m|, where |m⟩ is the marked item. Both ground states have energy 0. The interpolation H(s) = (1 − s)H₀ + sH_m moves the ground state from |ψ₀⟩ to |m⟩, and because everything happens in the two-dimensional space spanned by those two states, the gap has a closed form."),
        math(
          [
            "g(s) = √( 1 − 4 ((N − 1)/N) s(1 − s) )",
            "g_min = g(1/2) = 1/√N",
            "local schedule:  ds/dt = ε g(s)²",
            "T = (1/ε) · ( N/√(N − 1) ) · arctan √(N − 1)  →  (π / 2ε) √N",
          ],
          "From Roland and Cerf. ε is a small constant setting how cautious the schedule is; time is in inverse energy units."
        ),
        example(
          "Checking the gap and the time integral",
          "I built H(1/2) as an N × N matrix for N = 4, 16, 64, 256 and 1024 and took its two lowest eigenvalues. The gap is 0.5, 0.25, 0.125, 0.0625 and 0.03125, exactly 1/√N each time.",
          "With the local schedule the time is proportional to the integral of 1/g(s)² from 0 to 1. Numerical integration gives 2.418, 5.445, 11.655, 24.179 and 49.289, matching the closed form N/√(N − 1) · arctan √(N − 1) to every printed digit.",
          "Divided by √N these are 1.209, 1.361, 1.457, 1.511 and 1.540. For N = 10⁶ the ratio is 1.5698, approaching π/2 = 1.5708.",
          "With a constant-speed schedule the whole sweep must be slow enough for the worst point, and Roland and Cerf show this needs T of order N/ε, no better than checking items one by one."
        ),
        p("The square-root speed-up survives only when the sweep goes fast where the gap is large and slow where it is small. Albash and Lidar add a caution: the √N scaling from this local argument is heuristic, the evidence that it suffices is numerical, and the rigorous sufficient condition they quote carries an extra logarithmic factor in N."),
        p("For N = 2²⁰ = 1,048,576, Grover’s circuit needs about (π/4)√N ≈ 804 oracle calls, and the local adiabatic schedule about (π/2)√N ≈ 1,608 time units for ε = 1. Both scale as √N; the units are not comparable."),
        p("The Hamiltonian path and the speed profile are both part of the algorithm. The local schedule needs to know where the gap is small, which for Grover is known exactly and for most problems is not."),
      ],
    },
    {
      id: "time",
      heading: "Repetition, temperature and time to solution",
      blocks: [
        p("A probabilistic algorithm can be repeated. If one run takes time T and succeeds with probability p, then the number of runs needed to be 99% sure of seeing the answer at least once is ln(0.01)/ln(1 − p), rounded up, and the total time is T times that. This total, the time to solution, is the fair way to compare run times."),
        example(
          "The SAT instance from earlier",
          "T = 1, p = 0.306: the formula gives 12.6 runs, so 13 whole runs and a total of 13. T = 2, p = 0.409: 9 runs, total 18. T = 5, p = 0.585: 6 runs, total 30.",
          "T = 10, p = 0.784: 4 runs, total 40. T = 20, p = 0.957: 2 runs, total 40. T = 50, p = 0.999: 1 run, total 50.",
          "The shortest run gives the shortest total; the slowest costs nearly four times as much. On a hard instance, where short runs succeed with exponentially small probability, the balance shifts, which is one reason run-time comparisons need care."
        ),
        p("The ideal model is a closed system at zero temperature. A physical device is not. If the gap is g and the thermal energy is k_BT, the Boltzmann factor e^(−g/k_BT) gives the relative weight of the first excited state once the system has had time to equilibrate, so k_BT must be small compared with the gap."),
        example(
          "How cold is cold enough?",
          "Use the units of the one-qubit example, with minimum gap g = 1.414. At k_BT = g/4 ≈ 0.354 the factor is e^(−4) ≈ 0.018, about 2%.",
          "At k_BT = g/2 it is e^(−2) ≈ 0.135; at k_BT = g/8 it is e^(−8) ≈ 3.4 × 10⁻⁴.",
          "A gap 100 times smaller needs a temperature 100 times lower for the same factor. For the perturbed Hamming-weight example at n = 16, the gap is about 4 × 10⁸ times smaller than in the one-qubit case."
        ),
      ],
    },
    {
      id: "trotter",
      heading: "Running a sweep on a gate computer",
      blocks: [
        p("Because the two models are equivalent, a circuit can imitate an adiabatic sweep. Split the run into K steps; in step k use the value of s at the middle of the step and apply exp(−iΔt(1 − s)(−X)) followed by exp(−iΔt s(−Z)), with Δt = T/K. With the usual definitions RX(θ) = exp(−iθX/2) and RZ(θ) = exp(−iθZ/2), these are RX(−2(1 − s)Δt) and RZ(−2sΔt). The annealing lesson does the same for two spins; here it is the one-qubit example."),
        circuit({
          title: "One-qubit adiabatic sweep in five steps (T = 5)",
          n: 1,
          cols: [
            [g.H(0)],
            [g.RX(0, -1.8)],
            [g.RZ(0, -0.2)],
            [g.RX(0, -1.4)],
            [g.RZ(0, -0.6)],
            [g.RX(0, -1.0)],
            [g.RZ(0, -1.0)],
            [g.RX(0, -0.6)],
            [g.RZ(0, -1.4)],
            [g.RX(0, -0.2)],
            [g.RZ(0, -1.8)],
          ],
          shots: 1024,
          predict: "The H gate prepares |+⟩, the ground state of −X. After five steps that move the weight from X to Z, what fraction of shots should read 0?",
          explain: "The exact probability of 0 for this circuit is 0.981 (and 0.019 for 1), so about 1,005 of 1,024 shots read 0. The continuous sweep with the same T = 5 reaches 1.000; the shortfall comes from using only five steps. With ten steps of the same total time the probability rises to 0.997, and with T = 1 in five steps it drops to 0.553, close to the continuous value 0.578. Each step is a unitary gate, so this is the ideal closed-system sweep. QuantumAtlas simulation.",
        }),
        p("Taking fewer, larger steps and tuning the angles freely turns this digitised sweep into QAOA, which has its own lesson."),
      ],
    },
    {
      id: "equivalence",
      heading: "Equivalent to the circuit model: the history state",
      blocks: [
        p("Is adiabatic computing weaker than circuits, or only different? Aharonov, van Dam, Kempe, Landau, Lloyd and Regev settled this in 2004: any quantum algorithm can be simulated efficiently by an adiabatic computation, so the two models are polynomially equivalent. In the other direction, circuits can simulate adiabatic evolution, as the previous section did in miniature. I opened their full paper to describe the construction."),
        p("Take a circuit of L gates on n qubits, starting from |0…0⟩, and let |α(ℓ)⟩ be the state after ℓ gates. Add a clock register of L qubits in unary: time ℓ is written as ℓ ones followed by L − ℓ zeros. The target ground state is the history state, an equal superposition of every step of the computation, each tagged with its clock value."),
        math(
          [
            "|η⟩ = (1/√(L + 1)) Σ_{ℓ = 0…L} |α(ℓ)⟩ ⊗ |1^ℓ 0^(L − ℓ)⟩",
            "H_init = H_clockinit + H_input + H_clock",
            "H_final = (1/2) Σ_ℓ H_ℓ + H_input + H_clock",
            "H(s) = (1 − s) H_init + s H_final",
          ],
          "The structure of the construction by Aharonov and colleagues. Each term is described in words below."
        ),
        ul(
          "H_clock penalises any clock pattern containing 01, so only legal unary values cost nothing.",
          "H_input penalises a computation qubit in |1⟩ while the clock reads time 0, fixing the input to |0…0⟩.",
          "H_clockinit penalises the first clock qubit being 1, so the start ground state is |0…0⟩ with the clock at 0.",
          "Each H_ℓ links clock value ℓ − 1 to ℓ while applying gate U_ℓ, in a projector-minus-hop form whose zero-energy states are exactly the correctly propagated ones."
        ),
        example(
          "A three-gate circuit as one Hamiltonian",
          "Take one computation qubit and the circuit H, then T, then H, so L = 3 and the full system has 1 + 3 = 4 qubits, a 16 × 16 matrix. The circuit itself ends with probability 0.854 for 0 and 0.146 for 1.",
          "I built H_init and H_final term by term. H_init has a unique ground state of energy 0, the all-zero state, and its next level is at 1.",
          "H_final has ground energy 0 (to 10⁻¹⁶), and its ground state has overlap 1.000 with the history state |η⟩ built directly from the circuit. Its first excited level is at 0.0761.",
          "Measuring the clock of |η⟩ gives each of the L + 1 = 4 time values with probability 1/4. Only clock value 3 carries the circuit’s output, so a single run returns the output with probability 0.25.",
          "Running the adiabatic evolution from the all-zero state, the final overlap with |η⟩ is 0.423 for T = 5, 0.606 for T = 10, 0.778 for T = 20, 0.952 for T = 40 and 0.999 for T = 80."
        ),
        p("The 1/(L + 1) chance of catching the last step is fixed in the paper by appending identity gates: with (2/ε − 1)L extra identities the clock lands, with high probability, in the part of the history where the output is already finished. For the L = 3 circuit and ε = 0.2 that is 27 extra gates, L′ = 30, and the probability of a clock value at or past the last real gate becomes 28/31 ≈ 0.903, against 0.25 without padding."),
        table(
          ["Gates L", "Qubits (1 + L)", "Minimum gap", "L² × gap"],
          [
            ["1", "2", "0.293", "0.29"],
            ["2", "3", "0.134", "0.54"],
            ["3", "4", "0.0761", "0.69"],
            ["5", "6", "0.0341", "0.85"],
            ["7", "8", "0.0192", "0.94"],
            ["9", "10", "0.0123", "1.00"],
          ],
          "Minimum gap of H(s) over the whole space for circuits of alternating H and T gates on one qubit, scanned at 201 values of s. In every case the minimum sits at s = 1, the gap of H_final. NumPy computation."
        ),
        p("The product L² × gap levels off near 1, so in these small cases the gap falls like 1/L². The paper proves lower bounds rather than computing values: a gap of order 1/L² inside the subspace the evolution actually explores, and of order 1/L³ over the full space, which leads to a run time polynomial in L, about L⁵ for its five-local version. The computed gaps sit comfortably above those bounds. The paper also gives a three-local version with a larger polynomial, and a version with nearest-neighbour two-body interactions between six-state particles on a two-dimensional grid."),
        callout("What equivalence does and does not mean", "It means adiabatic computing, with Hamiltonians as general as these, can run Shor’s algorithm or any other with polynomial overhead. It does not mean that the optimisation-style Hamiltonians used in most adiabatic work have that power. The history-state terms H_ℓ carry the gate entries, such as the complex phase of T, which puts them outside the class discussed next."),
      ],
    },
    {
      id: "stoquastic",
      heading: "Stoquastic Hamiltonians and error correction",
      blocks: [
        p("Albash and Lidar describe stoquastic Hamiltonians as those with only non-positive off-diagonal elements in the computational basis, and say that stoquastic adiabatic computing, typically a transverse field moved to a classical Ising cost, is the setting of the vast majority of adiabatic work. Every example in this lesson before the history state is of that kind: the off-diagonal entries of H_B are −1, −1/2 or −1/N, and H_P is diagonal."),
        p("Bravyi, DiVincenzo, Oliveira and Terhal show that any problem solved by adiabatic computation with stoquastic Hamiltonians lies in the class PostBPP, a classical class with post-selection. That class is not believed to contain all of quantum computation, so stoquastic adiabatic computing is not expected to be universal, even though the general model is. The annealing lesson checks the stoquastic sign condition on explicit matrices."),
        p("What about errors? A common hope is that the gap itself offers some protection, because an error must supply energy to lift the system out of the ground state. Jordan, Farhi and Shor note in their abstract that universal adiabatic computing is possible with two-local Hamiltonians but that the gap in those constructions shrinks as an inverse polynomial in problem size, which weakens that protection; the history-state table above shows such a shrinking gap. They give stabilizer codes designed to keep the gap constant against one-local and two-local noise, at the cost of four-local and six-local Hamiltonians respectively. So adiabatic error correction exists in principle, at the price of interactions among more qubits at once."),
        table(
          ["Model", "Hamiltonians", "What is known, from the sources on this page"],
          [
            ["General adiabatic", "Any local Hamiltonian path, complex entries allowed", "Polynomially equivalent to circuits (Aharonov and colleagues)"],
            ["Stoquastic adiabatic", "Non-positive off-diagonal entries, e.g. transverse field plus Ising", "Contained in PostBPP (Bravyi and colleagues); not expected to be universal"],
            ["Error-protected adiabatic", "Stabilizer-encoded, 4-local or 6-local", "Gap kept against 1-local or 2-local noise (Jordan, Farhi and Shor)"],
          ]
        ),
      ],
    },
    {
      id: "annealing",
      heading: "Where quantum annealing fits",
      blocks: [
        p("Quantum annealing follows the same recipe, a transverse field replaced by a problem Hamiltonian, on real hardware. In a footnote Albash and Lidar separate the two terms: stoquastic adiabatic computing refers to closed-system evolution, while quantum annealing refers to open-system evolution, with the device coupled to its surroundings. The guarantees of this lesson are for the closed system; on hardware the temperature argument of the time-to-solution section applies, and the schedule is set by the machine rather than tuned to an unknown gap."),
        p("The annealing lesson covers hardware schedules, Ising and QUBO form, minor embedding and the benchmarking studies. One current claim: King and colleagues report in arXiv 2403.00910 that superconducting quantum annealing processors generate samples closely matching solutions of the Schrödinger equation for quench dynamics of spin glasses in two, three and infinite dimensions, and that leading approximate classical methods based on tensor networks and neural networks could not reach the same accuracy in reasonable time. This is the authors’ claim about a simulation task, not optimisation; the annealing lesson weighs it against later classical work."),
      ],
    },
    {
      id: "limits",
      heading: "Strengths, limits and open questions",
      blocks: [
        ul(
          "Strength: a complete model of computation, polynomially equivalent to circuits, with a clean physical picture of what makes a problem hard: a small gap.",
          "Limit: the minimum gap is usually unknown, and the 1/g² rule is a heuristic; rigorous bounds can need 1/g³.",
          "Limit: a small gap at one narrow crossing, as in the Hamming-weight example, ruins a straight-line path even on an easy problem.",
          "Limit: gap-matched schedules need to know where the gap is small, which is rarely known in advance.",
          "Open: whether stoquastic paths can give large speed-ups on problems people care about, and whether adiabatic error protection can be made practical."
        ),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["Adiabatic computing solves NP-hard problems quickly", "The run time is set by the gap, which can be exponentially small; the oracle bound of Bennett and colleagues applies to black-box search in any quantum model."],
            ["T ≫ 1/g² is a theorem", "It is a rule of thumb. Rigorous bounds have boundary terms and can depend on 1/g³."],
            ["A quantum annealer is an adiabatic quantum computer", "Annealing is open-system and stoquastic; the equivalence with circuits needs more general Hamiltonians."],
            ["Slower is always better", "For a closed system the error oscillates with T, and repeated short runs can win on time to solution."],
            ["A good result on one instance shows the method scales", "The Hamming-weight example has gap 0.164 at n = 4 and 3.3 × 10⁻⁹ at n = 16."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["For H(s) = −(1 − s)X − sZ, what is the minimum gap and where is it?", "The levels are ±√((1 − s)² + s²). The minimum of (1 − s)² + s² is at s = 1/2, value 1/2, so the gap is 2√0.5 = 1.414."],
          ["For the same H(s), the heuristic ε_max is 0.707/T. What T makes ε_max = 0.1, and what does the simulation give near there?", "T = 7.07. The simulation gives 0.9997 at T = 8, so in this example the heuristic is a safe guide."],
          ["List the cost of each assignment for (x₁ OR x₂) AND (NOT x₁ OR x₃) AND (NOT x₂ OR NOT x₃), and explain why a sudden sweep (T → 0) succeeds with probability 0.25.", "000: 1, 001: 1, 010: 0, 011: 1, 100: 1, 101: 0, 110: 1, 111: 1. A sudden sweep leaves the uniform state, and 2 of the 8 strings are solutions, so 2/8 = 0.25."],
          ["Check that C = y·z₃ + 2(z₁z₂ − 2z₁y − 2z₂y + 3y), minimised over y, equals z₁z₂z₃ for z = (1, 1, 1) and z = (1, 1, 0).", "z = (1, 1, 1): y = 0 gives 0 + 2·1 = 2; y = 1 gives 1 + 2(1 − 2 − 2 + 3) = 1. Minimum 1 = z₁z₂z₃. z = (1, 1, 0): y = 0 gives 2; y = 1 gives 0 + 0 = 0. Minimum 0 = z₁z₂z₃."],
          ["In the perturbed Hamming-weight example, the gap at n = 12 is 3.4 × 10⁻⁶. What run time does the 1/g² rule suggest, and how many strings does a brute-force search check?", "1/(3.4 × 10⁻⁶)² ≈ 8.4 × 10¹⁰ time units. Brute force checks 2¹² = 4,096 strings."],
          ["Why can the Hamming-weight example be simulated for n = 32 with matrices of size 33?", "The Hamiltonians and the start state are unchanged by permuting qubits, so the state stays in the span of the n + 1 symmetric states, one per Hamming weight."],
          ["For adiabatic Grover with N = 10⁶, what is the minimum gap, and how long do the constant-speed and local schedules take?", "g_min = 1/√N = 10⁻³. Constant speed: of order N = 10⁶ (Roland and Cerf give T ≥ N/ε). Local schedule: (1/ε) N/√(N − 1) arctan √(N − 1) ≈ 1,570/ε."],
          ["The linear schedule’s error at T = 20 is 1.3 × 10⁻⁴ and the smooth schedule’s is 3.3 × 10⁻⁶. Why is the smooth one better for long runs but worse at T = 2?", "It starts and stops with zero speed, which removes the boundary terms that dominate the linear schedule’s error at large T (an envelope close to 0.25/T²). To cover the same path in the same time it must go faster in the middle, near the minimum gap, which costs more when T is short."],
          ["In the history-state construction with L = 3 gates, what is the chance that measuring the clock gives the output step, and how does padding with 27 identity gates change it?", "Without padding, 1/(L + 1) = 1/4. With 27 identities, L′ = 30, and clock values 3 to 30 all carry the finished output: 28/31 ≈ 0.903."],
          ["Why does the equivalence theorem say nothing directly about a transverse-field Ising annealer?", "The equivalence uses general Hamiltonians such as the history-state H_ℓ with complex gate entries. A transverse field plus Ising cost is stoquastic, and Bravyi and colleagues place stoquastic adiabatic computation inside PostBPP."]
        ),
      ],
    },
  ],
  refs: [
    {
      title: "Quantum Computation by Adiabatic Evolution",
      url: "https://arxiv.org/abs/quant-ph/0001106",
      publisher: "arXiv quant-ph/0001106, E. Farhi, J. Goldstone, S. Gutmann, M. Sipser, submitted 28 January 2000",
      note: "Opened 22 December 2026. Abstract page only: the SAT algorithm by evolution from an easy initial Hamiltonian to one whose ground state encodes the satisfying assignment; the needed time depends on the minimum gap, which the authors could not estimate in general; polynomial time shown for special symmetric instances.",
    },
    {
      title: "Adiabatic Quantum Computation is Equivalent to Standard Quantum Computation",
      url: "https://arxiv.org/pdf/quant-ph/0405098",
      publisher: "arXiv quant-ph/0405098, D. Aharonov, W. van Dam, J. Kempe, Z. Landau, S. Lloyd, O. Regev, submitted 18 May 2004",
      note: "Opened 22 December 2026. Full text: the history state with a unary clock of L qubits, the terms of H_init and H_final, the 1/(L + 1) clock probability and the padding with (2/ε − 1)L identity gates, gap bounds of order 1/L² in the explored subspace and 1/L³ overall, run time about L⁵, the three-local version and the two-dimensional grid of six-state particles.",
    },
    {
      title: "Adiabatic Quantum Computing",
      url: "https://arxiv.org/pdf/1611.04471v2",
      publisher: "arXiv 1611.04471, T. Albash and D. A. Lidar; DOI 10.1103/RevModPhys.90.015002",
      note: "Opened 22 December 2026. Full text, early sections: the heuristic adiabatic condition and its stated lack of rigour, the Landau–Zener remark limited to two-level systems, the definition of stoquastic Hamiltonians and the statement that stoquastic AQC is the setting of most work, the footnote separating closed-system AQC from open-system annealing, and the caution that the Roland–Cerf √N argument is heuristic with a log factor in the rigorous bound.",
    },
    {
      title: "Bounds for the adiabatic approximation with applications to quantum computation",
      url: "https://arxiv.org/pdf/quant-ph/0603175",
      publisher: "arXiv quant-ph/0603175, S. Jansen, M. B. Ruskai, R. Seiler; DOI 10.1063/1.2798382",
      note: "Opened 22 December 2026. Full text: the main error bound with boundary terms in ‖Ḣ‖/g² and integral terms including ‖Ḣ‖²/g³; the remark that the common 1/g² criterion comes from the first-order term and is not sufficient in general, with a worst case of 1/g³ and recovery of 1/g² for the linear interpolation examples.",
    },
    {
      title: "Quantum Search by Local Adiabatic Evolution",
      url: "https://arxiv.org/pdf/quant-ph/0107015",
      publisher: "arXiv quant-ph/0107015, Roland and Cerf",
      note: "Opened 22 December 2026. Full text: H₀ = I − |ψ₀⟩⟨ψ₀| and H_m = I − |m⟩⟨m|, the gap formula with minimum 1/√N at s = 1/2, the local condition ds/dt = εg², the exact time N/(ε√(N − 1)) arctan √(N − 1) tending to (π/2ε)√N, and T ≥ N/ε for the global schedule.",
    },
    {
      title: "How Powerful is Adiabatic Quantum Computation?",
      url: "https://arxiv.org/pdf/quant-ph/0206003",
      publisher: "arXiv quant-ph/0206003, W. van Dam, M. Mosca, U. Vazirani, 2002",
      note: "Opened 22 December 2026. Full text: the perturbed Hamming-weight family with the global minimum moved to 11…1, the bound g_min ∈ O(n/√2ⁿ) and run time Ω(2ⁿ/n²), the description of adiabatic evolution as quantum local search, and the √N result for search with a gap-dependent delay.",
    },
    {
      title: "Strengths and Weaknesses of Quantum Computing",
      url: "https://arxiv.org/abs/quant-ph/9701001",
      publisher: "arXiv quant-ph/9701001, C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani, 1997",
      note: "Opened 22 December 2026. Abstract page only: relative to a random oracle, with probability 1, NP cannot be solved by a quantum Turing machine in time o(2^(n/2)); the bound is tight because of Grover’s algorithm.",
    },
    {
      title: "The Complexity of Stoquastic Local Hamiltonian Problems",
      url: "https://arxiv.org/abs/quant-ph/0606140",
      publisher: "arXiv quant-ph/0606140, S. Bravyi, D. P. DiVincenzo, R. I. Oliveira, B. M. Terhal, 2006",
      note: "Opened 22 December 2026. Abstract page only: definition of stoquastic (real, non-positive off-diagonal entries in the standard basis); the stoquastic local Hamiltonian problem is in AM and its 2-local case MA-hard; any problem solved by adiabatic computation with stoquastic Hamiltonians lies in PostBPP.",
    },
    {
      title: "Error correcting codes for adiabatic quantum computation",
      url: "https://arxiv.org/abs/quant-ph/0512170",
      publisher: "arXiv quant-ph/0512170, S. P. Jordan, E. Farhi, P. W. Shor; DOI 10.1103/PhysRevA.74.052322",
      note: "Opened 22 December 2026. Abstract page only: universal AQC with 2-local Hamiltonians has a gap shrinking as an inverse polynomial; stabilizer codes designed to keep the gap constant against 1-local and 2-local noise give 4-local and 6-local Hamiltonians respectively.",
    },
    {
      title: "Beyond-classical computation in quantum simulation",
      url: "https://arxiv.org/abs/2403.00910",
      publisher: "arXiv 2403.00910, A. D. King, A. Nocera, M. M. Rams, J. Dziarmaga, R. Wiersema et al.; DOI 10.1126/science.ado6285",
      note: "Opened 22 December 2026. Abstract page only: the authors’ claim that superconducting quantum annealing processors generate samples closely matching Schrödinger-equation solutions for quench dynamics of 2D, 3D and infinite-dimensional spin glasses, and that leading tensor-network and neural-network methods could not match the accuracy in reasonable time.",
    },
  ],
};
