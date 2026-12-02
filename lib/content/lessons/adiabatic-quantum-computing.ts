import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const adiabaticLesson: Lesson = {
  slug: "adiabatic-quantum-computing",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "Adiabatic Quantum Computing",
  seoTitle: "Adiabatic Quantum Computing Explained: Ground States, the Gap, Grover Speed-Up and Quantum Annealing",
  description:
    "How adiabatic quantum computing works: the adiabatic theorem, encoding a problem as a Hamiltonian, the role of the energy gap, worked simulations on one qubit and on a three-variable SAT instance, the gap in adiabatic Grover search, the equivalence with the circuit model, and the difference between adiabatic computing and quantum annealing.",
  intro: [
    "Most of this course describes quantum computers as circuits: gates applied in sequence. Adiabatic quantum computing takes a different route. You encode the answer to a problem as the lowest-energy state of a physical system, prepare an easy system whose lowest-energy state is simple, and then change the system slowly into the hard one. If you go slowly enough, the system stays in its lowest-energy state throughout and ends up holding the answer.",
    "The idea was proposed by Edward Farhi, Jeffrey Goldstone, Sam Gutmann and Michael Sipser in 2000, and later shown to be as powerful as the circuit model. It also lies behind quantum annealing, the approach used in commercial annealing machines, which differs from the ideal in important ways. This lesson explains the idea, computes what happens in small examples, and then states carefully what is and is not established.",
    "You need the Level 2 material on states and gates, and the Level 3 lesson on Grover’s algorithm. The density-matrix and complexity lessons in this level are useful background.",
  ],
  youWillLearn: [
    "The adiabatic theorem in plain language and why the energy gap is the key quantity.",
    "How a problem becomes a Hamiltonian whose ground state is the answer.",
    "A full worked simulation: one qubit, and a three-variable SAT instance.",
    "Why the running time is set by the minimum gap, and what happens when the gap is tiny.",
    "How adiabatic Grover search gets a square-root speed-up only with the right schedule.",
    "The result that adiabatic computing is equivalent to the circuit model.",
    "How quantum annealing differs, and the status of the advantage claims.",
  ],
  prerequisites: [
    { slug: "grovers-algorithm", title: "Grover’s Algorithm" },
    { slug: "quantum-gates", title: "Quantum Gates" },
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" },
  ],
  next: [
    { slug: "quantum-simulation-deep-dive", title: "Quantum Simulation Deep Dive" },
    { slug: "path-to-fault-tolerance", title: "Path to Fault Tolerance" },
    { slug: "quantum-algorithm-design-patterns", title: "Quantum Algorithm Design Patterns" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened the abstract of Farhi, Goldstone, Gutmann and Sipser (quant-ph/0001106), the abstract of Aharonov et al. on equivalence with the circuit model (quant-ph/0405098), the abstract of the Albash and Lidar review (arXiv 1611.04471), the abstract of the 2025 D-Wave Science paper (arXiv 2403.00910) and the Scientific American report on the response to it. All simulations, gaps, probabilities and scaling numbers in this lesson were computed directly. The adiabatic Grover result with a time-varying schedule is a known result I recomputed numerically but did not trace to its original paper. The statement that stoquastic Hamiltonians are believed less powerful than general ones is standard background that I did not reopen. The precise form of the adiabatic condition is described as of the order stated, and the exact conditions vary between versions of the theorem.",
  sections: [
    {
      id: "idea",
      heading: "The idea: change the system slowly",
      blocks: [
        p("A classical analogy helps. Place a marble in the lowest point of a bowl and slowly tilt and reshape the bowl. If you move slowly enough, the marble stays at the bottom and ends in the lowest point of the final shape. Move too fast and it sloshes and ends up anywhere."),
        p("In quantum mechanics the same holds for the energy states of a system. The adiabatic theorem says that if a system starts in the ground state, the lowest-energy state, of a Hamiltonian H(0), and the Hamiltonian then changes slowly into H(1), the system stays in the instantaneous ground state throughout and finishes in the ground state of H(1). The word ‘slowly’ is made precise by the energy gap between the ground state and the first excited state: the smaller the gap, the slower the change has to be. The Albash and Lidar review, whose abstract I opened, calls the adiabatic theorem the cornerstone of this field and presents several variants of it."),
        p("To compute, we use this as a machine."),
        ol(
          "Choose a starting Hamiltonian H_B with an easy ground state, such as the all-qubits-in-|+⟩ state.",
          "Choose a final Hamiltonian H_P whose ground state encodes the answer to the problem.",
          "Interpolate: H(s) = (1 − s) H_B + s H_P, with s going from 0 to 1 over a total time T.",
          "Measure the qubits at the end. If the evolution was adiabatic, the result is the answer with high probability."
        ),
        diagram("adiabatic-levels", "The two energy levels of a one-qubit example. The gap shrinks to its minimum in the middle of the path."),
        example(
          "One qubit, simulated",
          "Take H(s) = −(1 − s)X − sZ. At s = 0 the ground state is |+⟩, which is easy to prepare. At s = 1 the ground state is |0⟩, the ‘answer’ for this trivial problem.",
          "The two energy levels are ±√((1 − s)² + s²). The gap is twice that, 2√((1 − s)² + s²), which is smallest at s = 1/2, where it equals 2√0.5 = 1.414. I confirmed the minimum numerically.",
          "I simulated the evolution exactly for different total times T and computed the probability of finding |0⟩ at the end: T = 1 gives 0.578, T = 2 gives 0.752, T = 3 gives 0.909, T = 5 gives 1.000 (to three decimals), and T = 10 gives 0.997.",
          "A very fast sweep (T → 0) would leave the state at |+⟩, which gives |0⟩ with probability 0.5, matching the first point on the curve. Slower sweeps do better, and by T ≈ 5 the final state is almost exactly the ground state.",
          "The small dip at T = 10 is not a mistake: finite-time evolutions oscillate around the adiabatic limit, so the success probability can wobble while still being close to 1."
        ),
        diagram("adiabatic-success", "Probability of ending in the ground state against run time for the one-qubit example."),
        p("The time scale here, T ≈ 5 in units of inverse energy, is about a few times 1/gap². This is the general rule: the run time must be long compared with something like the inverse square of the minimum gap, times a factor that depends on how fast the Hamiltonian changes. The exact conditions differ between versions of the theorem, and I describe the scaling only as of this order."),
      ],
    },
    {
      id: "encode",
      heading: "Encoding a problem: a three-variable SAT instance",
      blocks: [
        p("To solve a problem adiabatically, write it as a diagonal Hamiltonian H_P whose entry for each bit string equals the cost of that bit string, with cost 0 for the best solutions. Then the ground states are the solutions. Farhi and collaborators applied this idea to satisfiability (SAT): the abstract I opened describes starting in the ground state of an easy initial Hamiltonian and evolving towards a final Hamiltonian whose ground state encodes the satisfying assignment."),
        example(
          "The formula from the Grover lesson",
          "Take (x₁ OR x₂) AND (NOT x₁ OR x₃) AND (NOT x₂ OR NOT x₃). Define the cost of an assignment as the number of clauses it violates. H_P is the diagonal matrix of these costs.",
          "Computing all eight: 000 → 1 violated, 001 → 1, 010 → 0, 011 → 1, 100 → 1, 101 → 0, 110 → 1, 111 → 1.",
          "So the ground states (cost 0) are 010 and 101, exactly the two solutions found earlier. Every other assignment has cost 1.",
          "The starting Hamiltonian is H_B = −(X₁ + X₂ + X₃), whose ground state is the uniform superposition of all eight assignments, the same state Grover’s algorithm starts from.",
          "I simulated H(s) = (1 − s)H_B + sH_P for different run times T and computed the probability of measuring a solution (010 or 101) at the end. T = 1: 0.306. T = 2: 0.409. T = 5: 0.585. T = 10: 0.784. T = 20: 0.957. T = 50: 0.999.",
          "Guessing at random would give 2/8 = 0.25, so even T = 1 is slightly better. By T = 50 the algorithm is essentially certain.",
          "The relevant gap here is between the (two-fold degenerate) ground level and the next level. Its minimum is about 0.756, at s ≈ 0.86, computed numerically. The two solutions are related by flipping all bits, and the start state is symmetric under that flip, so the evolution stays in the symmetric sector and the relevant gap is the one to the third level."
        ),
        p("This example is tiny, so a classical computer solves it instantly. It shows the whole pipeline, and the way the success probability climbs towards 1 as T grows."),
        callout("Why the cost function is a design choice", "Different ways of counting violations give different Hamiltonians with the same ground states but different gaps. Part of the art of adiabatic algorithms is choosing an encoding and a path whose gap stays large."),
      ],
    },
    {
      id: "gap",
      heading: "The gap decides everything",
      blocks: [
        p("The central question about any adiabatic algorithm is how small the minimum gap gets as the problem grows. If the gap shrinks only polynomially with the number of variables n, the run time is polynomial. If it shrinks exponentially, so does the speed."),
        p("Farhi and his collaborators were direct about this in their abstract: they state that they cannot estimate the gap in general, and so cannot give a general bound on the running time of the algorithm. For special symmetric instances the symmetry makes the gap computable, and they show polynomial running time in those cases. They do not claim a general polynomial-time algorithm for satisfiability."),
        example(
          "What a small gap costs",
          "Using the rule that run time grows like 1/g² for a gap g, compare three gap behaviours at n = 40 variables.",
          "Gap 1/n: run time of order n² = 1,600 time units. Polynomial.",
          "Gap 1/n⁴: run time of order n⁸ = 6.6 × 10¹². Polynomial but very large.",
          "Gap 2^(−n/2): run time of order 2ⁿ = 1.1 × 10¹², and for n = 80 it is 1.2 × 10²⁴. Exponential.",
          "Adding 40 variables multiplies the exponential case by about a trillion, but the polynomial cases barely move. This is why the field cares about gaps, and why exponentially small gaps are the main obstacle in the literature (I state this from the general literature, and have not opened a specific paper on it)."
        ),
        p("There is an unavoidable tension. A problem like SAT is NP-complete, and nobody expects a quantum computer to solve all of NP in polynomial time, as the complexity lesson explained. Unless NP is contained in BQP, which is not believed, some instances must have gaps too small for polynomial running time. Adiabatic computing is not a way around the hardness of NP. It is a different way of looking at the same search."),
      ],
    },
    {
      id: "condition",
      heading: "Checking the adiabatic condition on the one-qubit example",
      blocks: [
        p("The adiabatic theorem is usually stated as a smallness condition. In one common form, the system stays near the ground state if the quantity"),
        math(["ε(s) = |⟨excited| dH/ds |ground⟩| / ( T · g(s)² )"], "T is the total run time and g(s) the gap. Different versions of the theorem use slightly different constants and powers; this is the form of the usual leading estimate."),
        p("is much smaller than 1 all along the path. The numerator measures how strongly the Hamiltonian’s change couples the ground state to the excited state, and the denominator is the gap squared times the time. Let us evaluate it for H(s) = −(1 − s)X − sZ."),
        example(
          "Evaluating the condition",
          "Here dH/ds = X − Z. Write a = 1 − s and b = s, r = √(a² + b²). The gap is g = 2r. The matrix element between ground and excited states is √(2 − (a − b)²/r²). I evaluated these numerically.",
          "At s = 0: matrix element 1, gap 2, so the ratio (matrix element)/g² = 0.25. At s = 0.25: 0.506. At s = 0.5: 0.707, the maximum. By symmetry it falls back to 0.25 at s = 1.",
          "The condition therefore reads ε_max = 0.707/T. We need this to be small.",
          "Compare with the simulation: T = 1 gives ε = 0.71 and success 0.578. T = 2 gives 0.35 and 0.752. T = 3 gives 0.24 and 0.909. T = 4 gives 0.18 and 0.986. T = 5 gives 0.14 and 1.000.",
          "So the estimate is a reasonable guide: success climbs to nearly 1 once ε drops below about 0.2. The actual error is not exactly ε, and the theorem gives only an order of magnitude, but the scaling with T and the gap is right.",
          "For the stricter requirement of 99% success the simulation needs T ≈ 4.15, which corresponds to ε ≈ 0.17."
        ),
        p("The worst point is the middle of the path, where the gap is smallest and the Hamiltonian changes the ground state’s direction fastest. The maximum of the ratio sits at the same place as the minimum gap. Many adiabatic algorithms are designed around exactly this spot: the schedule slows down where the gap is smallest."),
      ],
    },
    {
      id: "frustration",
      heading: "Frustration and degenerate ground states: the triangle",
      blocks: [
        p("Many optimisation problems are written in the Ising form, where the cost is a sum of terms ZᵢZⱼ over the edges of a graph. A term is lowest (−1) when the two spins differ, so minimising the cost corresponds to the Max-Cut problem: split the vertices into two groups so as many edges as possible cross between them."),
        example(
          "Max-Cut on a triangle",
          "Three vertices, all joined. H_P = Z₁Z₂ + Z₂Z₃ + Z₁Z₃. For bit strings where all three spins agree (000 and 111), every term is +1 and the energy is +3.",
          "For the other six strings, two spins agree and one differs. Two of the three edges are cut (−1 each) and one is not (+1), so the energy is −1 − 1 + 1 = −1.",
          "So the ground energy is −1, with six degenerate ground states. A triangle is frustrated: no assignment can make all three pairs differ, because with only two possible values two of the three spins must be equal. The best cut crosses 2 of 3 edges.",
          "I simulated the adiabatic evolution with H_B = −(X₁ + X₂ + X₃). Starting from the uniform state, which already has 6/8 = 0.75 overlap with the ground space, the probability of ending in the ground space is 0.918 for T = 1, 0.999 for T = 2, and about 1.000 for T ≥ 5.",
          "This is an easy case: the ground space is large (six of eight states) and the gap structure is gentle. It shows two features that matter on bigger graphs: degenerate ground states are common, and any of them is an acceptable answer."
        ),
        p("On larger graphs, frustration produces many near-degenerate low-energy states separated by barriers, and the gap to the nearest excited state can become small. That is where the hard instances come from."),
      ],
    },
    {
      id: "thermal",
      heading: "Temperature and the gap",
      blocks: [
        p("A real device is not at zero temperature. If the gap is g and the thermal energy is kT, the Boltzmann factor e^(−g/kT) gives the relative chance of finding the system in the first excited state when it has had time to equilibrate. For the answer to come out right, kT must be small compared with the gap."),
        example(
          "How cold is cold enough?",
          "Use the units of the one-qubit example, with minimum gap g = 1.414. Pick kT = g/4 = 0.35: the factor is e^(−4) = 0.018, about a 2% chance of an excited state.",
          "At kT = g/2 = 0.71, the factor is e^(−2) = 0.135, about 14%. At kT = g/8, it is e^(−8) = 3.4 × 10⁻⁴.",
          "For a large problem whose gap shrinks, the temperature needed shrinks with it. A gap 100 times smaller needs a machine 100 times colder, or the output will contain many excited states.",
          "In practice a device can often reach the ground state by dissipation and not only by following the adiabatic path, so thermal effects are not always harmful, and this is part of why annealers are studied as optimisers. But it takes us away from the clean guarantee of the adiabatic theorem."
        ),
      ],
    },
    {
      id: "tts",
      heading: "Time to solution: the longest run is not the best",
      blocks: [
        p("A probabilistic algorithm can be repeated. If one run takes time T and succeeds with probability p, then the number of runs needed to be 99% sure of seeing the answer at least once is ln(0.01)/ln(1 − p), and the total time is T times that (I use the continuous formula without rounding, and also list the whole number of runs). This total, the time to solution, is how adiabatic and annealing runs are compared in practice."),
        example(
          "The SAT instance from earlier",
          "Using the success probabilities computed above, with the time units of the simulation:",
          "T = 1, p = 0.306: 13 whole runs, formula total 12.6.",
          "T = 2, p = 0.409: 9 whole runs, formula total 17.5.",
          "T = 5, p = 0.585: 6 whole runs, formula total 26.2.",
          "T = 10, p = 0.784: 4 whole runs, formula total 30.0.",
          "T = 20, p = 0.957: 2 whole runs, formula total 29.3.",
          "T = 50, p = 0.999: 1 run, formula total 33.3.",
          "The shortest total time, about 12.6, comes from the shortest run, and the longest run takes more than twice as long overall. For this tiny instance, repeating quick imperfect runs beats one slow perfect run.",
          "This does not mean the adiabatic theorem is irrelevant. It means that on easy instances the guarantee is not what you want. On hard instances, where short runs have an exponentially small chance of success, the balance shifts, and which regime applies is part of what makes performance claims for annealers hard to judge."
        ),
        p("Time to solution also depends on what counts as the answer. If any low-energy state is good enough, as in many optimisation tasks, the success probability is the chance of landing in an acceptable set, and quick runs are even more attractive. If the exact ground state is required, as in proving a result, longer runs matter more."),
      ],
    },
    {
      id: "locality",
      heading: "Locality and what hardware can implement",
      blocks: [
        p("A clause in a SAT formula involving three variables gives a cost term involving three qubits at once, a three-body interaction. Physical hardware mostly provides two-body interactions between pairs of qubits. Reducing three-body terms to two-body terms, by adding extra helper qubits and penalty terms, is a standard technique and costs additional qubits. I mention it as standard background without a source opened here."),
        p("The equivalence result of Aharonov and colleagues is stated in the abstract to extend to particles on a two-dimensional grid with nearest-neighbour interactions. That is the same kind of connectivity the superconducting chips of the hardware lesson provide. It shows that the model does not need unrealistic long-range couplings to be universal, though the abstract states no overhead, and the practical cost could be large."),
        table(
          ["Approach", "Basic operation", "Strength", "Main difficulty"],
          [
            ["Circuit model", "Sequence of gates", "Universal; error correction well developed", "Deep circuits need fault tolerance"],
            ["Ideal adiabatic", "Slow Hamiltonian sweep", "Universal; guarantee from the gap", "Unknown gaps; error handling less developed"],
            ["Quantum annealing", "Hardware-timed sweep, open system", "Large devices exist; natural for optimisation", "No guarantee; advantage claims disputed"],
            ["Variational (VQE, QAOA-style)", "Short circuits with tuned parameters, classical optimiser", "Shallow circuits for near-term hardware", "Optimisation landscape; many measurements"],
          ],
          "A comparison of the main styles. The variational row is general background; see the algorithms lesson."
        ),
      ],
    },
    {
      id: "scaling-up",
      heading: "Scaling the example up",
      blocks: [
        p("The three-variable instance is small enough to solve by looking at it. What would the same ideas give for 20 variables, so N = 2²⁰ = 1,048,576 assignments?"),
        example(
          "Three costs for a 20-variable search",
          "Classical brute force checks up to 1,048,576 assignments, about a million.",
          "Grover’s algorithm needs about (π/4)√N ≈ 804 iterations, each with one oracle call.",
          "Adiabatic search with a gap of 1/√N and a gap-matched schedule needs about 1.57√N ≈ 1,608 time units, using the limit approached by the integral computed earlier. With a constant-speed schedule it needs about N ≈ 1,048,576 time units, no better than brute force.",
          "The adiabatic and circuit versions both have square-root scaling. The constants differ and the units are not comparable: one counts oracle calls, the other counts time in inverse energy units.",
          "None of these is exponentially better. For unstructured search, the square root is the best that quantum computers can do, as the complexity lesson stated, and adiabatic computing obeys the same limit."
        ),
        p("The real hope for adiabatic methods is not unstructured search but problems with structure that the Hamiltonian can exploit, where the gap stays large. Whether practically important problems of that kind exist, and whether adiabatic algorithms find advantages on them, is an open question."),
      ],
    },
    {
      id: "grover",
      heading: "Adiabatic Grover search: why the schedule matters",
      blocks: [
        p("Grover’s search problem can be run adiabatically. Take H_B = I − |s⟩⟨s|, where |s⟩ is the uniform superposition (ground state with energy 0), and H_P = I − |w⟩⟨w| where |w⟩ is the marked item. The interpolation H(s) = (1 − s)H_B + sH_P moves the ground state from |s⟩ to |w⟩. The problem lives in a two-dimensional space, so the gap can be computed exactly."),
        example(
          "The gap for N items",
          "I computed the energy gap numerically along the path for N = 4, 16, 64, 256 and 1024 items. The minimum is always at s = 1/2, and it equals 1/√N: 0.5, 0.25, 0.125, 0.0625 and 0.031.",
          "The gap shrinks as 1/√N. A sweep at a constant speed needs a time of order 1/g² = N. That is no better than classical search, which also takes order N steps.",
          "But the gap is large away from s = 1/2, so the sweep can go fast where the gap is large and slow where it is small. Choose the speed at each point in proportion to the square of the local gap. The total time is then proportional to the integral of 1/g(s)² over the path.",
          "I computed that integral numerically: for N = 4 it is 2.42, for N = 16 it is 5.45, for N = 64 it is 11.7, for N = 256 it is 24.2, and for N = 1024 it is 49.3. Divided by √N these are 1.21, 1.36, 1.46, 1.51 and 1.54, rising slowly towards about 1.57.",
          "So with a schedule matched to the gap, the time grows like √N, matching Grover’s algorithm. With a naive constant-speed schedule it grows like N, and the speed-up is lost. I recomputed this from the gap and did not trace it to its original paper."
        ),
        p("The lesson goes beyond Grover. In adiabatic computing, the Hamiltonian path and the speed profile are part of the algorithm. A bad schedule can throw away a speed-up that the underlying method could provide."),
      ],
    },
    {
      id: "equivalence",
      heading: "Equivalent to the circuit model",
      blocks: [
        p("Is adiabatic computing weaker than circuits, or just different? Aharonov, van Dam, Kempe, Landau, Lloyd and Regev settled this in 2004. The abstract I opened says they give an efficient adiabatic simulation of any given quantum algorithm, which implies that the adiabatic and standard models are polynomially equivalent. It adds that the result can be extended to the physically realistic setting of particles arranged on a two-dimensional grid with nearest-neighbour interactions. The abstract states no specific overhead exponent."),
        p("In the other direction, circuits can simulate adiabatic evolution by the simulation methods of the previous lesson, so each model can do whatever the other can in polynomial time. The Albash and Lidar review describes adiabatic computing as an important universal alternative to the circuit model."),
        callout("What equivalence does and does not mean", "It means adiabatic quantum computing, with a general enough Hamiltonian, can run Shor’s algorithm or any other, with polynomial overhead. It does not mean that the simple optimisation-style Hamiltonians used in practice have that power. Most work to date uses so-called stoquastic Hamiltonians, as the review notes, and these are believed to be less powerful than the general case. The universality proofs use more complicated Hamiltonians."),
        p("Equivalence also does not mean adiabatic hardware is easier to build. It moves the difficulty: errors in the circuit model become, in the adiabatic model, thermal excitations and control errors in a long, slow evolution, and the gap sets a tolerance for them. Error correction for adiabatic computing is possible in principle but is less developed than for circuits."),
      ],
    },
    {
      id: "annealing",
      heading: "Quantum annealing: the practical cousin",
      blocks: [
        p("Quantum annealing follows the same recipe, a transverse field replaced slowly by a problem Hamiltonian, but without the guarantees. Real annealers are not isolated and are not at zero temperature, so the system can be excited out of the ground state by heat and then fall back into some other low-energy state. The run time is fixed by the hardware, and the schedule is not tuned to the gap. The machine returns a low-energy answer that may or may not be the lowest."),
        table(
          ["", "Ideal adiabatic computing", "Quantum annealing in practice"],
          [
            ["Environment", "Isolated, zero temperature", "Open system, finite temperature"],
            ["Guarantee", "Ground state if slow enough (adiabatic theorem)", "None; returns low-energy states, heuristically"],
            ["Universality", "Equivalent to circuits (with general Hamiltonians)", "Special-purpose; limited classes of Hamiltonians"],
            ["Typical use", "Theory, algorithm design", "Optimisation, sampling, simulation of spin models"],
          ],
          "A summary of the standard distinction. The Albash and Lidar abstract frames adiabatic computing in the closed-system setting; the practical annealing row is general background."
        ),
        h3("The advantage claims"),
        p("In 2025 D-Wave published a paper in Science, arXiv 2403.00910, whose abstract I opened. It claims that superconducting annealing processors can quickly generate samples that closely match solutions of the Schrödinger equation for the quench dynamics of transverse-field Ising spin glasses in two, three and infinite dimensions, and that leading approximate classical methods based on tensor networks and neural networks cannot reach the annealer’s accuracy within a reasonable time. The authors conclude that annealers can address practically important questions that may remain out of reach for classical computation."),
        p("A Scientific American report describes the reaction. Miles Stoudenmire and colleagues at the Flatiron Institute posted a preprint about a week later with improved classical algorithms that reproduced some of the same calculations, and said they were working to cover the rest. A separate team challenged some of the claims in the same week. D-Wave responded that the classical work covers only part of their results, and a co-author said the machine still stands well ahead of classical methods. The report also notes that earlier advantage claims by Google in 2019 and IBM in 2023 were later matched by classical researchers."),
        callout("How to hold this", "A claim of advantage is a claim about the best classical method. That method keeps improving, and it is normal for the first classical response to cover only part of a result. The status is unsettled and I do not take a side. What can be said: the claim is for a physics simulation task on a special-purpose machine, not for a general-purpose speed-up, and it is disputed."),
      ],
    },
    {
      id: "limits",
      heading: "Strengths, limits and open questions",
      blocks: [
        ul(
          "Strength: a natural fit for optimisation and for sampling low-energy states, with hardware that is physically different from gate-based machines.",
          "Strength: some noise tolerance in principle, because the final answer is a ground state and small perturbations do not necessarily change it.",
          "Limit: the run time is set by the minimum gap, which is usually unknown and may be exponentially small for hard instances.",
          "Limit: finite temperature and control errors become more important as the gap shrinks.",
          "Limit: the quantum speed-up over the best classical optimisation heuristics, for problems people care about, is not established.",
          "Open: whether practical stoquastic annealers can match the power of the general model, and whether error correction for adiabatic computing can be made efficient."
        ),
        p("The honest summary is that adiabatic computing is a beautiful and complete model of quantum computation, equivalent to circuits in power, and that the practical annealers built on its ideas are a different object whose advantages are debated."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["Adiabatic computing solves NP-hard problems quickly", "The run time is set by the gap, which may be exponentially small. No general speed-up for NP-hard problems is known or expected."],
            ["A quantum annealer is an adiabatic quantum computer", "Annealers are open systems at finite temperature, special-purpose, and without the adiabatic guarantee."],
            ["Slower is always better", "In the ideal model, yes up to the point you reach the ground state. In real hardware, a long run gives noise more time to act."],
            ["The speed-up for Grover is automatic", "A constant-speed sweep needs about N time. The gap-matched schedule gets about √N."],
            ["The adiabatic model is weaker than circuits", "It is polynomially equivalent, by the 2004 result."],
            ["A good result on one instance shows the method scales", "Gaps can behave very differently for larger instances."],
            ["The ground state is the final answer in annealing", "It is the target. Real devices often return nearby low-energy states."],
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
          ["The ground state of −X is |+⟩. What is the probability of |0⟩ in |+⟩?", "|⟨0|+⟩|² = 1/2. This is the value for a sudden jump, T → 0."],
          ["List the cost of each assignment for (x₁ OR x₂) AND (NOT x₁ OR x₃) AND (NOT x₂ OR NOT x₃).", "000: 1, 001: 1, 010: 0, 011: 1, 100: 1, 101: 0, 110: 1, 111: 1."],
          ["Why does the simulation of this instance reach 0.25 at T → 0?", "The start state is uniform over the eight assignments, and two of them are solutions, so 2/8 = 0.25."],
          ["A gap shrinks as 2^(−n/2). Roughly how does run time scale?", "As 1/g² = 2ⁿ, exponential."],
          ["For Grover with N = 10⁶, what is the minimum gap?", "1/√N = 10⁻³."],
          ["With a constant-speed schedule, how long does adiabatic Grover take for N = 10⁶, roughly?", "About 1/g² = N = 10⁶ time units, no better than classical search."],
          ["And with a gap-matched schedule?", "About 1.5 to 1.6 times √N ≈ 1,500 to 1,600 time units, from the integral of 1/g²."],
          ["What does equivalence between adiabatic and circuit models say about a stoquastic annealer?", "Nothing directly. The equivalence uses more general Hamiltonians, and stoquastic ones are believed to be less powerful."],
          ["Why is the claim of annealing advantage disputed?", "The best classical method keeps improving. Classical researchers reproduced part of the results soon after publication, and the dispute over the rest is unresolved."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum Computation by Adiabatic Evolution", url: "https://arxiv.org/abs/quant-ph/0001106", publisher: "arXiv quant-ph/0001106, E. Farhi, J. Goldstone, S. Gutmann, M. Sipser, 2000", note: "Abstract opened. The algorithm for SAT; running time depends on the minimum gap, which the authors cannot bound in general; polynomial time for special symmetric instances." },
    { title: "Adiabatic Quantum Computation is Equivalent to Standard Quantum Computation", url: "https://arxiv.org/abs/quant-ph/0405098", publisher: "arXiv quant-ph/0405098, D. Aharonov, W. van Dam, J. Kempe, Z. Landau, S. Lloyd, O. Regev", note: "Abstract opened. Efficient adiabatic simulation of any quantum algorithm; extension to a two-dimensional grid with nearest-neighbour interactions." },
    { title: "Adiabatic Quantum Computing", url: "https://arxiv.org/abs/1611.04471", publisher: "arXiv 1611.04471, T. Albash and D. A. Lidar; Reviews of Modern Physics 90, 015002 (2018)", note: "Abstract opened. Review of adiabatic theorems, universality, algorithms with speed-ups, and stoquastic AQC." },
    { title: "Beyond-classical computation in quantum simulation", url: "https://arxiv.org/abs/2403.00910", publisher: "arXiv 2403.00910, A. D. King et al. (D-Wave), Science 2025", note: "Abstract opened. The claim of beyond-classical quench dynamics on annealing processors." },
    { title: "Controversial ‘Quantum Advantage’ Claim Made by Computing Firm D-Wave", url: "https://www.scientificamerican.com/article/controversial-quantum-advantage-claim-made-by-computing-firm-d-wave/", publisher: "Scientific American", note: "Opened. The reaction from classical researchers, and D-Wave’s rebuttal." },
  ],
};
