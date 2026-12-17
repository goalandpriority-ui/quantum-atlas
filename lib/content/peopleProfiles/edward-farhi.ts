import type { Person } from "../people";

export const person: Person = {
  slug: "edward-farhi",
  name: "Edward Farhi",
  nationality: "Not stated in the sources we checked",
  field: "Theoretical physics: particle physics, then quantum algorithms",
  affiliations: [
    "Harvard University (PhD 1978)",
    "Stanford Linear Accelerator Center (staff)",
    "CERN, Geneva (staff)",
    "Massachusetts Institute of Technology, Department of Physics (faculty 1982–2018, now Cecil and Ida Green Professor of Physics, Emeritus)",
    "MIT Center for Theoretical Physics (director 2004–2016)",
    "Google (full-time quantum computing researcher after retiring from MIT in 2018)",
  ],
  era: "algorithms",
  shortBio:
    "MIT particle theorist turned quantum algorithm designer; co-inventor of adiabatic quantum computation, continuous-time quantum walk algorithms and QAOA.",
  whyTheyMatter:
    "Edward Farhi helped show that a quantum computer can be programmed by shaping its energy landscape over time instead of by listing gates. With Jeffrey Goldstone, Sam Gutmann and Michael Sipser he proposed quantum computation by adiabatic evolution in 2000, the idea behind quantum annealing hardware. With Gutmann and others he turned continuous-time quantum walks into algorithms, including an exponential speedup on a specially built graph and a fast method for evaluating game trees. In 2014 the same trio introduced the Quantum Approximate Optimization Algorithm, one of the most studied algorithms for today’s noisy processors. He also proved limits, such as a parity problem where quantum computers give at most a factor of two.",
  life: [
    { year: "1978", event: "Receives a PhD from Harvard University, after attending the Bronx High School of Science and Brandeis University; as a graduate student he had introduced the jet variable known as Thrust." },
    { year: "1982", event: "Joins the MIT physics faculty after staff positions at the Stanford Linear Accelerator Center and at CERN in Geneva." },
    { year: "1984", event: "Receives a Sloan Research Fellowship and the MIT Graduate Student Council Department Teaching Award." },
    { year: "1987", event: "Receives MIT’s Buechner Teaching Prize." },
    { year: "1996", event: "On 6 December, with Sam Gutmann, posts “An Analog Analogue of a Digital Quantum Computation”, a Hamiltonian version of Grover’s search that runs in time proportional to √N divided by the energy scale." },
    { year: "1997", event: "On 27 June, with Gutmann, posts “Quantum Computation and Decision Trees”, an early continuous-time quantum walk algorithm, later published in Physical Review A." },
    { year: "1998", event: "On 16 February, with Goldstone, Gutmann and Sipser, posts a proof that any quantum algorithm needs at least N/2 queries to learn the parity of N bits." },
    { year: "2000", event: "On 28 January, with Goldstone, Gutmann and Sipser, posts “Quantum Computation by Adiabatic Evolution”. He lectures MIT’s freshman physics course 8.01 in 2000, 2001 and 2002." },
    { year: "2001", event: "The adiabatic algorithm applied to random Exact Cover instances of up to 20 bits appears in the 20 April issue of Science, with Goldstone, Gutmann, Lapan, Lundgren and Preda." },
    { year: "2002", event: "On 24 September, with Childs, Cleve, Deotto, Gutmann and Spielman, posts “Exponential algorithmic speedup by quantum walk”." },
    { year: "2004", event: "Becomes director of the MIT Center for Theoretical Physics, a post he holds until 2016." },
    { year: "2007", event: "On 14 February, with Goldstone and Gutmann, posts a √N-time quantum walk algorithm for the Hamiltonian NAND tree, a way to decide who wins a two-player game." },
    { year: "2010", event: "On 28 April, with Gosset, Hassidim, Lutomirski and Shor, posts “Quantum money from knots”." },
    { year: "2011", event: "Elected a Fellow of the American Physical Society." },
    { year: "2014", event: "On 14 November, with Goldstone and Gutmann, posts “A Quantum Approximate Optimization Algorithm” (MIT-CTP/4610)." },
    { year: "2018", event: "Retires from the MIT faculty and works full time on quantum computing at Google." },
  ],
  story: [
    {
      heading: "Training as a particle theorist",
      paras: [
        "Farhi’s MIT faculty page lists a short educational path: the Bronx High School of Science, then Brandeis University, then a PhD from Harvard in 1978. No page we opened gives a Brandeis degree or his year and place of birth.",
        "His first well-known result came while he was still a graduate student. MIT’s Industrial Liaison Program profile says he invented the jet variable called Thrust. To see why such a variable was needed, picture an electron and a positron annihilating at high energy. The quarks they produce cannot escape on their own; each one turns into a spray of ordinary particles, a jet. Quantum chromodynamics, the theory of quarks and gluons, predicts that most events should look like two back-to-back jets, with a smaller number of three-jet events when a gluon is radiated.",
        "Thrust measures how jet-like an event is by searching for the axis along which the particles’ momenta line up best. For each candidate axis you add up the absolute values of the momentum components along it and divide by the total momentum. A perfect two-jet event, with everything flying along one line, gives a value of 1. Because the definition does not change if one particle splits into two moving the same way, the number can be calculated reliably in perturbation theory, which is what made it a test of the theory and not just a description of data.",
        "After Harvard, the MIT page records staff positions at the Stanford Linear Accelerator Center and at CERN in Geneva, both centres of collider physics. It does not give their dates, so we do not either.",
      ],
    },
    {
      heading: "MIT years in particle physics, cosmology and teaching",
      paras: [
        "Farhi joined the MIT faculty in 1982. The ILP profile lists his earlier research, without dates. In particle physics he worked on grand unified theories with Leonard Susskind and on composite particle models with Larry Abbott, in which particles that look elementary are built from smaller constituents. In astrophysics he studied strange matter and strange stars, the idea that a mix of up, down and strange quarks might be more tightly bound than ordinary nuclear matter, so that dense stars could be made of quark matter. With Alan Guth he worked on inflationary universes and obstacles to time machines.",
        "Teaching is a large part of his MIT record. The physics department page says he taught quantum mechanics and special relativity to undergraduates and quantum mechanics, quantum field theory, particle physics and general relativity to graduate students, and that he lectured the freshman mechanics course 8.01 in 2000, 2001 and 2002. He received three MIT teaching awards: the Graduate Student Council Department Teaching Award in 1984, the Buechner Teaching Prize in 1987 and the School of Science Teaching Prize for Excellence in Graduate Education in 1996. The same page lists a Sloan Research Fellowship in 1984 and an appointment as Class of 1956 Career Development Professor in 1985.",
        "His title on the department page is Cecil and Ida Green Professor of Physics, Emeritus, with the years 1982–2018. The ILP profile words the chair slightly differently, as the Cecil and Ida Green Career Development Professor. We report the department’s wording and note the difference. From 2004 to 2016 he directed the MIT Center for Theoretical Physics, the address on many of his quantum papers, whose report numbers carry the label MIT-CTP.",
      ],
    },
    {
      heading: "The Farhi, Goldstone and Gutmann partnership",
      paras: [
        "Farhi’s quantum computing work is mostly joint work with two collaborators: Jeffrey Goldstone, an MIT theoretical physicist, and Sam Gutmann. In MIT News’s obituary of Goldstone, published on 10 November 2026, Farhi describes the three of them as FGG and calls Goldstone’s contribution to quantum computing from its early days very significant. The article says Farhi collaborated with Goldstone for more than twenty years. The article reports that Goldstone died on 12 October, at the age of 93.",
        "The first quantum papers in our sources are two-author papers by Farhi and Gutmann: a Hamiltonian version of Grover’s search posted in December 1996, and a quantum walk algorithm on decision trees posted in June 1997. Goldstone joins on the parity lower bound of February 1998, which also brought in Michael Sipser, Donner Professor of Mathematics at MIT. Sipser is a co-author again on the 2000 adiabatic paper.",
        "Other co-authors joined for particular projects: Andrew Childs, Richard Cleve, Enrico Deotto and Daniel Spielman on quantum walks in 2002; David Gosset, Avinatan Hassidim, Andrew Lutomirski and Peter Shor on quantum money in 2010; David Gamarnik on the limits of QAOA in 2020; and Leo Zhou and others on high-depth QAOA from 2019 on.",
      ],
    },
    {
      heading: "Grover’s search without gates",
      paras: [
        "Lov Grover’s 1996 algorithm finds one marked item among N unsorted items using about √N queries, where a classical search needs about N/2 on average. Farhi and Gutmann asked what the same task looks like for a quantum system that simply evolves continuously in time, as physical systems do.",
        "Their December 1996 paper, “An Analog Analogue of a Digital Quantum Computation”, sets up an N-dimensional system whose Hamiltonian contains a term E|w⟩⟨w|, where |w⟩ is the unknown marked state and E is an energy. That term is the oracle: it gives the marked state an extra energy E and leaves everything else alone. By adding a second Hamiltonian that does not depend on |w⟩, the system can be driven from a known starting state to |w⟩ in a time proportional to √N/E, and the authors show that no shorter time is possible.",
        "The paper showed that the advantage of Grover’s algorithm is not an artefact of the circuit model; it survives when the computer is a single Hamiltonian switched on for a fixed time. It also set the pattern for his later work, in which an algorithm is a choice of Hamiltonian and its running time is a question about energy levels. The worked example uses one natural choice of the added term, a projector onto the uniform superposition.",
      ],
      worked: {
        title: "Worked example: how long the analogue search takes",
        steps: [
          "Let |s⟩ be the equal superposition of all N basis states, so its overlap with the marked state is x = ⟨s|w⟩ = 1/√N. Take the Hamiltonian H = E|w⟩⟨w| + E|s⟩⟨s|, with ħ = 1.",
          "The state never leaves the two-dimensional plane spanned by |w⟩ and |s⟩. In that plane the two energy eigenvalues are E(1 + x) and E(1 − x), so they are split by 2Ex.",
          "Starting in |s⟩, the probability of finding |w⟩ at time t is sin²(Ext) plus a tiny correction of order 1/N. It first reaches its maximum when Ext = π/2, that is at T = π√N/(2E).",
          "For N = 1,000,000: x = 0.001, so T = π × 1000/2 ≈ 1571 in units of 1/E. For N = 1024 (ten qubits): T ≈ 50.3 in units of 1/E.",
          "A check by direct simulation with N = 64 (T = 4π ≈ 12.57 in units of 1/E) gives a probability of 1.000 for the marked state at time T, matching the formula.",
        ],
      },
    },
    {
      heading: "Quantum walks on trees and graphs",
      paras: [
        "A classical random walk moves from node to node of a graph by chance. Many search problems can be written as walks: start at the root of a tree of choices and wander until you reach a node at the depth you care about. In their June 1997 paper “Quantum Computation and Decision Trees”, Farhi and Gutmann replaced the random walker by a quantum state that starts at the root and evolves under a Hamiltonian built from the tree’s connections. This is what is now called a continuous-time quantum walk.",
        "The paper proves a reassuring fact and then a surprising one. The reassuring fact is that whenever the classical walk reaches depth n in polynomial time, so does the quantum walk, so going quantum never loses this race. The surprising fact is that there are trees where the classical walk needs exponential time while the quantum walk takes polynomial time. The authors add that these fast trees also yield to other classical algorithms, so the gap is between kinds of walk.",
        "Closing that gap took five more years. The 2002 paper by Andrew Childs, Richard Cleve, Enrico Deotto, Farhi, Gutmann and Daniel Spielman builds a black-box problem, a graph that can only be explored by asking an oracle for the neighbours of a node, and shows that a continuous-time quantum walk crosses the graph exponentially faster than any classical algorithm can. The abstract stresses that the algorithm does not use a quantum Fourier transform, the tool behind Shor’s and Simon’s algorithms, and proves that no classical algorithm succeeds with high probability in subexponential time.",
        "The intuition is interference. A classical walker spreads out by diffusion and can get lost where most edges lead away from the goal. A quantum walker’s amplitude travels as a wave, and on graphs with the right symmetry the paths add up towards the exit and cancel elsewhere. The graph has to be built for this; the exponential separation is for an oracle problem, not a practical task.",
      ],
    },
    {
      heading: "Proving what quantum computers cannot do: parity",
      paras: [
        "Not all of FGG’s work is about speedups. In February 1998 Farhi, Goldstone, Gutmann and Sipser posted “A Limit on the Speed of Quantum Computation in Determining Parity”, later published in Physical Review Letters. The problem is simple. A function f takes the values +1 or −1 on the integers 1 to N, and you want the product of all N values, which is the parity. Classically there is no shortcut: you must look at every value, so N queries.",
        "The paper proves that any quantum algorithm must call the oracle that evaluates f at least N/2 times. A factor of two is the most a quantum computer can gain. Farhi, quoted in the 2026 MIT News obituary of Goldstone, describes this as the first demonstration of this kind of limitation, and notes that another group proved the same result by a different method in the same week.",
        "The N/2 bound can actually be reached. Deutsch’s algorithm, one of the first quantum algorithms, finds whether two bits are equal or different, which is the parity of two values, with a single query. Splitting N values into N/2 pairs and running Deutsch’s algorithm on each pair gives the parity of every pair with N/2 queries, and multiplying those pair parities classically gives the answer. So the quantum and classical costs differ by exactly a constant factor. Search has some structure (one item is different from the rest) and gives a square-root gain; parity needs every bit to be treated equally and gives almost nothing.",
      ],
      table: {
        caption: "Oracle queries needed for search and for parity (classical counts are worst case for parity and average for search; Grover’s count is the usual estimate of about (π/4)√N)",
        head: ["N (items or bits)", "Classical search, average", "Grover search", "Classical parity", "Quantum parity, minimum (FGGS 1998)"],
        rows: [
          ["2", "1.5 (one or two looks)", "1", "2", "1"],
          ["16", "8", "about 3", "16", "8"],
          ["1,024", "512", "about 25", "1,024", "512"],
          ["1,000,000", "500,000", "about 785", "1,000,000", "500,000"],
        ],
      },
    },
    {
      heading: "Adiabatic quantum computation: the idea",
      paras: [
        "On 28 January 2000 Farhi, Goldstone, Gutmann and Sipser posted “Quantum Computation by Adiabatic Evolution”. It starts from the adiabatic theorem of quantum mechanics: if a system begins in the lowest-energy state of a Hamiltonian and that Hamiltonian is changed slowly enough, the system stays in the lowest-energy state of the Hamiltonian at every moment, provided the lowest level never touches the next one.",
        "The algorithm uses this to solve a problem. First write the problem as a Hamiltonian H_P whose ground state is the answer. For satisfiability, give each assignment of bits an energy equal to the number of clauses it breaks, so a satisfying assignment has energy zero and is the ground state. Then choose a starting Hamiltonian H_B whose ground state is easy to prepare, such as all qubits pointing along the x axis, which is the equal superposition of all bit strings. Run H(s) = (1 − s)H_B + sH_P, with s going slowly from 0 to 1 over a total time T. If T is long enough, measuring at the end gives the satisfying assignment.",
        "The paper is clear about the catch. How long is long enough depends on the minimum gap g, the smallest separation between the two lowest energy levels at any point along the path; the usual estimate is that T must grow like 1/g². The authors write that they cannot estimate this gap for satisfiability problems in general. They identify special symmetric cases where the symmetry makes the gap calculable, and for those the algorithm runs in polynomial time.",
        "What made the paper influential is its generality: any problem whose answer can be written as the ground state of a sum of simple terms can be handed to the same procedure. Farhi, in the 2026 MIT News article, calls it an all-purpose approach to optimization, notes that it was later shown to be universal (any quantum computation can be encoded as an adiabatic one), and says that the company D-Wave was founded to run this algorithm. That is his account; whether D-Wave’s annealing hardware gives a speedup is a separate question from the theory in the 2000 paper.",
      ],
    },
    {
      heading: "Why everything depends on the gap",
      paras: [
        "The gap rule is the heart of adiabatic computing, so it is worth seeing it in a case where everything can be calculated: adiabatic Grover search. The problem Hamiltonian gives every non-marked string energy 1 and the marked string energy 0. The starting Hamiltonian gives the uniform superposition energy 0 and everything orthogonal to it energy 1. Both are projectors, so the calculation reduces to a two-level problem, just as in the analogue search above.",
        "The result is a gap that is large at the start and the end of the path and tiny in the middle. If the schedule runs at a constant speed, it must be slow enough for the narrowest point everywhere, and the time grows like N, no better than classical search. If the schedule instead slows down only where the gap is small, the time grows like √N, recovering Grover’s speedup. The lesson is that an adiabatic algorithm is a Hamiltonian path and a schedule along it, and both matter.",
        "For hard problems the gap can be far smaller. If it shrinks exponentially with the number of qubits, the running time grows exponentially too, and no schedule can save it. The worked example and table below put numbers on the Grover case.",
      ],
      worked: {
        title: "Worked example: the gap and running time of adiabatic search",
        steps: [
          "Take H(s) = (1 − s)(1 − |s⟩⟨s|) + s(1 − |w⟩⟨w|) on N states, with |s⟩ the uniform superposition and |w⟩ the marked string. All energies are in units of a fixed energy scale, with ħ = 1.",
          "Working in the plane of |s⟩ and |w⟩ gives the gap between the two lowest levels as g(s) = √(1 − 4(1 − 1/N)s(1 − s)).",
          "At s = 0 and s = 1 the gap is 1. At the midpoint s = 1/2 it is g = √(1 − (1 − 1/N)) = 1/√N. For N = 16 that is 0.25, which a direct numerical diagonalisation of the 16 × 16 matrix confirms.",
          "Constant-speed schedule: the time must scale like 1/g_min² = N. For N = 1024 (ten qubits) that is about 1024 time units.",
          "Schedule that adapts its speed: spend time in proportion to 1/g(s)² at each point. The total is the integral of 1/g(s)² from 0 to 1, which numerically is 49.3 for N = 1024 and approaches (π/2)√N ≈ 50.3 as N grows.",
          "So for ten qubits the adaptive schedule is about 1024/49.3 ≈ 21 times faster, and the ratio grows like √N: for N = 1,000,000 it is about 1,000,000/1570 ≈ 640.",
        ],
      },
      table: {
        caption: "Adiabatic Grover search: minimum gap and time scales (computed from g(s) above; units of the problem’s energy scale)",
        head: ["N", "Qubits", "Minimum gap 1/√N", "Constant speed, ~1/g²", "Adaptive, ∫ds/g²", "(π/2)√N"],
        rows: [
          ["16", "4", "0.25", "16", "5.4", "6.3"],
          ["256", "8", "0.0625", "256", "24.2", "25.1"],
          ["1,024", "10", "0.03125", "1,024", "49.3", "50.3"],
          ["1,000,000", "about 20", "0.001", "1,000,000", "1,569.8", "1,570.8"],
        ],
      },
    },
    {
      heading: "Testing the adiabatic algorithm on hard instances",
      paras: [
        "Since the gap could not be calculated in general, FGG tried the next best thing: simulate the algorithm on a classical computer for random hard instances and watch how the running time grows. The results, by Farhi, Goldstone, Gutmann, Joshua Lapan, Andrew Lundgren and Daniel Preda, were posted on 26 April 2001, and a shorter version appeared in the 20 April 2001 issue of Science.",
        "The problem was Exact Cover, which the paper calls a restricted form of satisfiability and which is NP-complete. Each clause involves three bits and is satisfied when exactly one of them is 1. The team generated random instances with exactly one satisfying assignment by adding clauses on random triples of bits one at a time, tracking how many assignments still worked, and stopping when exactly one remained.",
        "For each number of bits n from 10 to 20, the authors took 75 instances and found the evolution time needed to reach a success probability of 1/8; 20 bits was, in the paper’s words, about as large a system as they could handle. The median of those times fitted a quadratic curve in n.",
        "The abstract makes a measured claim: for the small examples they could simulate, the algorithm works well, which they present as evidence that large quantum computers might outperform classical ones on such instances. Quadratic growth up to n = 20 does not rule out exponential growth at larger n, and no proof that the adiabatic algorithm solves NP-complete problems in polynomial time has appeared. The paper is better read as the start of a research programme than as a demonstration of speedup.",
      ],
    },
    {
      heading: "The NAND tree: deciding who wins a game",
      paras: [
        "Many two-player games can be drawn as a tree. The root is the current position, each branch is a move and each leaf is a final position marked win or loss. With perfect play, whether the first player wins is found by combining the leaf values upward with NAND gates: a position is a win for the player to move if at least one move leads to a position that is a loss for the opponent. Evaluating such a balanced binary NAND tree with N leaves is a standard problem in query complexity.",
        "On 14 February 2007 Farhi, Goldstone and Gutmann posted “A Quantum Algorithm for the Hamiltonian NAND Tree”. They attach a long line of nodes, a runway, to the root of the tree and send a wave packet along it, a continuous-time quantum walk. The leaf values are built into the Hamiltonian. Whether the packet passes into the tree or bounces back depends on the value of the tree at the energy chosen, so watching for reflection reads off who wins. Farhi, in the 2026 MIT News article, describes the method as using scattering theory, the physics of particles bouncing off targets.",
        "The abstract states a run time proportional to √N in the Hamiltonian oracle model, after a revised version sharpened the estimates, and a matching lower bound of √N in the same model. Farhi’s description is that a quantum computer could determine who wins a game provably faster than the best classical algorithm. The MIT Industrial Liaison profile dates this result to 2007.",
      ],
    },
    {
      heading: "Quantum money from knots",
      paras: [
        "In 2010 Farhi, David Gosset, Avinatan Hassidim, Andrew Lutomirski and Peter Shor posted “Quantum money from knots”. The goal of quantum money goes back to Stephen Wiesner: a banknote that is a quantum state, which the no-cloning theorem prevents anyone from copying. Wiesner’s scheme needed the bank to check every note. The 2010 paper aims at public-key quantum money: a mint can make a state no one else can copy, and anyone with a quantum computer can verify that a note came from the mint without asking the mint.",
        "The proposal uses knot theory. A link is one or more closed loops tangled in space, and it can be drawn as a diagram on paper in many different ways. The Alexander polynomial is a classical invariant: two diagrams of the same link always give the same polynomial. The mint prepares a superposition of many diagrams that share a given Alexander polynomial, measures that polynomial, and publishes it as the serial number of the note. A verifier checks that the state has the right polynomial and that it is spread over diagrams in the way only a genuine note would be, using moves that change a diagram without changing the link.",
        "The abstract states that the authors expect the scheme to be secure against computationally bounded adversaries. That is a conjecture resting on a new hardness assumption, not a proof. Quantum money appears in his MIT faculty page’s list of notable work, and the ILP profile dates the scheme to 2010.",
      ],
    },
    {
      heading: "QAOA: the algorithm",
      paras: [
        "On 14 November 2014 Farhi, Goldstone and Gutmann posted “A Quantum Approximate Optimization Algorithm”, MIT-CTP/4610. It is a circuit version of adiabatic thinking, built for machines that cannot run long. The adiabatic algorithm might need a very long, very slow evolution; QAOA instead alternates two kinds of evolution a fixed number of times, p, and then picks the timing of each step to make the result as good as possible.",
        "The two ingredients are the cost Hamiltonian C, which scores each bit string (for MaxCut, the number of edges cut), and a mixing Hamiltonian B, the sum of X operators on every qubit. Starting from the equal superposition, the circuit applies e^(−iγ₁C), then e^(−iβ₁B), then e^(−iγ₂C), e^(−iβ₂B), and so on, p times. The 2p angles are chosen to maximise the expected value of C, and the final state is measured to get a candidate answer.",
        "The abstract lists properties that made the algorithm attractive. The gates are no less local than the objective itself, so a problem made of two-bit clauses needs only two-qubit gates. The depth of the circuit grows linearly in p times, at worst, the number of constraints. For fixed p, the best angles can be found with efficient classical preprocessing. And the quality of the answer can only improve as p grows, because a depth-(p+1) circuit can imitate a depth-p one by setting its last angles to zero.",
        "For MaxCut on 3-regular graphs, where every vertex has three neighbours, the abstract states that p = 1 QAOA always finds a cut at least 0.6924 times the size of the best cut. The worked example below shows the same kind of calculation on a simpler graph, a ring, where the numbers can be done by hand.",
      ],
      worked: {
        title: "Worked example: depth-1 QAOA on a ring of 8 vertices",
        steps: [
          "Graph: 8 vertices in a circle, 8 edges. Colouring the vertices alternately cuts all 8 edges, so the maximum cut is 8. A random assignment cuts each edge with probability 1/2, so it averages 4.",
          "For p = 1 on a ring, each edge only sees its two endpoints and their outer neighbours, and a standard calculation gives the expected value of one edge as 1/2 + (1/4) sin(4β) sin(2γ).",
          "The largest value comes from sin(4β) = 1 and sin(2γ) = 1, so β = π/8 and γ = π/4. Each edge is then cut with probability 1/2 + 1/4 = 3/4.",
          "Expected cut = 8 × 3/4 = 6, a ratio of 6/8 = 0.75 to the optimum. A direct simulation of the 256-amplitude state with these angles gives 6.000.",
          "Compare the 3-regular result in the 2014 abstract: at p = 1 the guaranteed ratio there is 0.6924, lower than on the ring because each edge’s neighbourhood is bigger and more tangled.",
          "Neither ratio is a quantum advantage by itself, since classical MaxCut algorithms have their own guarantees; the point is that the number can be computed exactly.",
        ],
      },
    },
    {
      heading: "What QAOA guarantees, and its limits",
      paras: [
        "The best-known property of QAOA is that its performance at low depth can be calculated, not just measured. Because the circuit is local, at depth p the expected value of each clause depends only on the part of the graph within distance p of it. Farhi stated the consequence plainly in the 2026 MIT News article: QAOA was the first general-purpose quantum optimiser with worst-case performance guarantees, but these guarantees, with one exception, do not yet beat the best classical algorithms.",
        "Locality also gives limits. In April 2020 Farhi, David Gamarnik and Gutmann posted “The Quantum Approximate Optimization Algorithm Needs to See the Whole Graph: A Typical Case”. For finding large independent sets in random graphs where every vertex has a fixed average degree d, they used a property of the solution space called the overlap gap property to show that if p is below a constant times log n, QAOA cannot find an independent set larger than about 0.854 times the best possible size, for large d. The bound covers only small p, and the authors see no sign of a limit once the circuit can see the whole graph.",
        "At high depth the picture improved. In 2019 Farhi, Goldstone, Gutmann and Leo Zhou analysed QAOA on the Sherrington–Kirkpatrick model, a spin glass in which every spin interacts with every other through random couplings, and, in Farhi’s words, showed how to analyse its performance in the infinite-size limit at any depth. In 2021 Basso, Farhi, Marwaha, Villalonga and Zhou gave an iteration costing O(p²4^p) operations for MaxCut on large-girth regular graphs, ran it up to p = 20, and reported that at p = 11, as the degree grows, QAOA beats all classical algorithms known to the authors that do not rely on unproven conjectures. The 2021 paper conjectures that QAOA approaches the Parisi value, the exact ground-state energy density of the SK model at infinite size, as depth grows, and Farhi’s 2026 account says their work and others’ pointed the same way. According to Farhi in MIT News, that conjecture has since been proved with the help of an AI system; this profile does not describe the proof, which we did not review.",
      ],
      table: {
        caption: "Selected QAOA results involving Farhi, with the number each paper’s abstract states (n = number of vertices)",
        head: ["Year", "Paper", "Setting", "Stated result"],
        rows: [
          ["2014", "Farhi, Goldstone, Gutmann", "MaxCut, 3-regular graphs, p = 1", "Cut at least 0.6924 of optimum"],
          ["2020", "Farhi, Gamarnik, Gutmann", "Independent set, random sparse graphs, p below c(d) log n", "Cannot exceed about 0.854 of optimum for large d"],
          ["2020", "Harrigan et al. (Google, with Farhi)", "Sycamore processor", "Up to 23 qubits in the largest instances"],
          ["2021", "Basso, Farhi, Marwaha, Villalonga, Zhou", "MaxCut, large-girth D-regular graphs, D to infinity", "p = 11 beats classical algorithms known to the authors that are free of unproven conjectures; iteration run to p = 20"],
        ],
      },
    },
    {
      heading: "Google Quantum AI and QAOA on real hardware",
      paras: [
        "Farhi retired from the MIT faculty in 2018. His department page says that since then he has worked full time on quantum computing at Google. The first large experiment from that period in our sources is “Quantum Approximate Optimization of Non-Planar Graph Problems on a Planar Superconducting Processor”, posted on 8 April 2020 by Matthew Harrigan and 85 co-authors, Farhi among them.",
        "The experiment ran QAOA on Google’s Sycamore processor, using up to 23 qubits in the largest instances. It studied three kinds of problem: problems whose graph matches the chip’s own grid of connections, MaxCut on graphs that do not fit the grid, and the fully connected Sherrington–Kirkpatrick model. The abstract reports that for problems on the hardware graph the results improved as circuit depth increased.",
        "Where the field stands in late 2026: QAOA can be run, its behaviour on hardware can be compared with exact theory, and its low-depth performance on many problems is understood, but no optimisation problem of practical value has been shown where QAOA on real hardware beats the best classical methods. Farhi’s own 2026 summary is that the proven guarantees, with one exception, do not beat the best classical algorithms, while the paper had passed 6,000 citations.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Hamiltonian (analogue) Grover search",
      year: "1996",
      description:
        "With Sam Gutmann, showed that a system whose Hamiltonian contains the oracle term E|w⟩⟨w| can be driven to the unknown marked state |w⟩ in time proportional to √N/E by adding a term that does not depend on |w⟩, and that this time is optimal. It recast Grover’s square-root speedup as continuous physical evolution and introduced the Hamiltonian view of algorithms that runs through his later work.",
    },
    {
      title: "Continuous-time quantum walk algorithms",
      year: "1997–2002",
      description:
        "With Gutmann, introduced a quantum walk on decision trees that never loses to the classical random walk and is exponentially faster on some trees, while noting those trees also yield to other classical methods. With Childs, Cleve, Deotto, Gutmann and Spielman, then built an oracle problem that a continuous-time quantum walk solves exponentially faster than any classical algorithm, without using a quantum Fourier transform.",
    },
    {
      title: "Quantum lower bound for parity",
      year: "1998",
      description:
        "With Goldstone, Gutmann and Sipser, proved that any quantum algorithm must query a ±1-valued function at least N/2 times to learn the product of its N values, against N classically. The bound is reached by running Deutsch’s algorithm on pairs, so quantum computers gain only a factor of two. Farhi describes it as the first demonstration of this kind of limitation.",
    },
    {
      title: "Quantum computation by adiabatic evolution",
      year: "2000",
      description:
        "With Goldstone, Gutmann and Sipser, proposed encoding a problem’s answer as the ground state of a Hamiltonian and reaching it by slowly changing from an easy starting Hamiltonian. Running time is set by the minimum energy gap along the path.",
    },
    {
      title: "Hamiltonian NAND tree algorithm",
      year: "2007",
      description:
        "With Goldstone and Gutmann, gave a continuous-time quantum walk that evaluates a balanced binary NAND tree with N leaves, and so decides who wins a two-player game, in time proportional to √N in the Hamiltonian oracle model, with a matching √N lower bound. The method sends a wave packet along a runway attached to the root and reads the answer from scattering.",
    },
    {
      title: "Quantum Approximate Optimization Algorithm (QAOA)",
      year: "2014",
      description:
        "With Goldstone and Gutmann, introduced a depth-p circuit that alternates evolution under a problem’s cost Hamiltonian and a simple mixing Hamiltonian, with 2p tuned angles. Gates are as local as the problem, depth grows linearly in p, and at p = 1 it guarantees a cut of at least 0.6924 of the optimum for MaxCut on 3-regular graphs.",
    },
  ],
  honors: [
    { year: "1984", name: "Sloan Research Fellowship" },
    { year: "1984", name: "Graduate Student Council Department Teaching Award, MIT" },
    { year: "1985", name: "Class of 1956 Career Development Professor, MIT" },
    { year: "1987", name: "Buechner Teaching Prize, MIT" },
    { year: "1996", name: "Teaching Prize for Excellence in Graduate Education, MIT School of Science" },
    { year: "2011", name: "Fellow of the American Physical Society" },
  ],
  publications: [
    { title: "An Analog Analogue of a Digital Quantum Computation (with S. Gutmann)", year: "1996", venue: "arXiv quant-ph/9612026", url: "https://arxiv.org/abs/quant-ph/9612026" },
    { title: "Quantum Computation and Decision Trees (with S. Gutmann)", year: "1997", venue: "arXiv quant-ph/9706062; Physical Review A 58, 915 (DOI 10.1103/PhysRevA.58.915)", url: "https://arxiv.org/abs/quant-ph/9706062" },
    { title: "A Limit on the Speed of Quantum Computation in Determining Parity (with J. Goldstone, S. Gutmann, M. Sipser)", year: "1998", venue: "arXiv quant-ph/9802045; Physical Review Letters 81 (DOI 10.1103/PhysRevLett.81.5442)", url: "https://arxiv.org/abs/quant-ph/9802045" },
    { title: "Quantum Computation by Adiabatic Evolution (with J. Goldstone, S. Gutmann, M. Sipser)", year: "2000", venue: "arXiv quant-ph/0001106", url: "https://arxiv.org/abs/quant-ph/0001106" },
    { title: "A Quantum Adiabatic Evolution Algorithm Applied to Random Instances of an NP-Complete Problem (with J. Goldstone, S. Gutmann, J. Lapan, A. Lundgren, D. Preda)", year: "2001", venue: "Science, 20 April 2001 (short version); arXiv quant-ph/0104129", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0104129" },
    { title: "Exponential algorithmic speedup by quantum walk (with A. M. Childs, R. Cleve, E. Deotto, S. Gutmann, D. A. Spielman)", year: "2002", venue: "arXiv quant-ph/0209131 (ACM DOI 10.1145/780542.780552)", url: "https://arxiv.org/abs/quant-ph/0209131" },
    { title: "A Quantum Algorithm for the Hamiltonian NAND Tree (with J. Goldstone, S. Gutmann)", year: "2007", venue: "arXiv quant-ph/0702144", url: "https://arxiv.org/abs/quant-ph/0702144" },
    { title: "A Quantum Approximate Optimization Algorithm (with J. Goldstone, S. Gutmann)", year: "2014", venue: "arXiv 1411.4028", url: "https://arxiv.org/abs/1411.4028" },
  ],
  legacy: [
    "The adiabatic model is Farhi’s most widely used idea. It gave a theoretical basis for programming a quantum device by shaping its energy landscape, and it was later proved equivalent in power to the circuit model. Quantum annealing machines and much of the research on analogue optimisation with qubits start from the framework set out in the 2000 paper, even where the hardware differs from the idealised zero-temperature evolution it describes.",
    "QAOA is his most cited algorithm. By his own count in 2026 the 2014 paper had more than 6,000 citations, and it became a standard benchmark for noisy intermediate-scale processors, including Google’s Sycamore experiment of 2020. Its exact analyses at fixed depth, on tree-like graphs and on the Sherrington–Kirkpatrick model, gave the field one of the few settings where a near-term quantum algorithm’s performance can be calculated exactly and compared with classical algorithms.",
    "The continuous-time quantum walk, developed with Gutmann and later with Childs and others, became one of the main tools of quantum algorithm design. The 2002 exponential speedup showed a route to such speedups that does not go through the quantum Fourier transform, and the 2007 NAND tree algorithm showed that scattering theory could be turned into proven query bounds. Both opened research lines that others carried into the standard query model.",
  ],
  misconceptions: [
    {
      myth: "The 2000 adiabatic paper showed that quantum computers can solve NP-complete problems efficiently.",
      fact: "The paper says the authors cannot estimate the minimum gap for satisfiability in general and proves polynomial time only for special symmetric cases. The 2001 simulations reached 20 bits, which is too small to rule out exponential growth at larger sizes.",
    },
    {
      myth: "QAOA has been shown to beat classical optimisation.",
      fact: "Farhi himself said in 2026 that QAOA’s proven guarantees, with one exception, do not beat the best classical algorithms. The 2021 high-depth result compares against classical algorithms known to the authors that avoid unproven conjectures, in a specific limit, and is not a practical speedup on hardware.",
    },
    {
      myth: "Quantum walks are always faster than classical random walks.",
      fact: "The speedups Farhi and colleagues proved are for specially built trees and graphs, or oracle problems. The 1997 paper itself notes that its fast trees can also be handled quickly by other classical algorithms.",
    },
    {
      myth: "Quantum computers can speed up any query problem.",
      fact: "The 1998 parity result by Farhi, Goldstone, Gutmann and Sipser shows that learning the parity of N values needs at least N/2 quantum queries, against N classically: only a factor of two.",
    },
  ],
  faq: [
    {
      q: "What is Edward Farhi best known for?",
      a: "In quantum computing he is best known for three things, all joint with Jeffrey Goldstone and Sam Gutmann: quantum computation by adiabatic evolution (2000, also with Michael Sipser), continuous-time quantum walk algorithms such as the 2007 NAND tree algorithm, and the Quantum Approximate Optimization Algorithm, QAOA (2014). In particle physics he introduced the Thrust jet variable as a graduate student.",
    },
    {
      q: "Where has Farhi worked?",
      a: "According to his MIT physics department page, he was on staff at the Stanford Linear Accelerator Center and at CERN before joining the MIT faculty in 1982. He directed the MIT Center for Theoretical Physics from 2004 to 2016, retired from the faculty in 2018, and has since worked full time on quantum computing at Google. His MIT title is Cecil and Ida Green Professor of Physics, Emeritus.",
    },
    {
      q: "What is adiabatic quantum computation in simple terms?",
      a: "You write the problem so that its answer is the lowest-energy state of some Hamiltonian. You start the qubits in the lowest-energy state of an easy Hamiltonian and slowly morph that Hamiltonian into the problem one. If the change is slow compared with the smallest energy gap met along the way, the system stays in its lowest state and ends at the answer.",
    },
    {
      q: "How is QAOA related to the adiabatic algorithm?",
      a: "QAOA chops evolution into p rounds that alternate the problem Hamiltonian and a simple mixing Hamiltonian, and tunes how long each round lasts. With many rounds it can imitate a slow adiabatic sweep, so in the limit of large p it can find the optimum. At small p it is a short circuit whose performance can often be calculated exactly.",
    },
    {
      q: "What is a continuous-time quantum walk?",
      a: "It is the quantum version of a random walk on a graph. Instead of a walker jumping randomly between connected nodes, a quantum state spreads over the nodes under a Hamiltonian built from the graph’s connections. Farhi and Gutmann used this on decision trees in 1997, and with Childs and others in 2002 they found an oracle problem where such a walk is exponentially faster than any classical algorithm.",
    },
    {
      q: "What did the 2001 Science paper actually show?",
      a: "It simulated the adiabatic algorithm on a classical computer for random Exact Cover instances with a unique solution, for 10 to 20 bits, using 75 instances per size. The median time to reach a success probability of 1/8 fitted a quadratic curve in the number of bits. Twenty bits is too few to rule out exponential growth later.",
    },
    {
      q: "Why is the parity result important if it is a negative result?",
      a: "It shows that quantum speedups need structure. Learning the parity of N values requires at least N/2 quantum queries against N classical ones, so quantum computers gain only a factor of two. Search, where one item differs from the rest, gives a square-root gain; parity, which depends equally on every bit, gives almost nothing. Farhi calls it the first demonstration of this kind of limitation.",
    },
    {
      q: "What is quantum money from knots?",
      a: "It is a 2010 proposal by Farhi, Gosset, Hassidim, Lutomirski and Shor for public-key quantum money: banknotes that are quantum states anyone can verify but no one except the mint can make. The note is a superposition of knot diagrams sharing an Alexander polynomial, which serves as the serial number. The authors expect it to be secure against computationally bounded adversaries, but this is a conjecture, not a proof.",
    },
  ],
  famousQuote: {
    text: "These guarantees as of now (with one exception) do not beat the best classical.",
    source: "Edward Farhi on QAOA’s worst-case guarantees, quoted in MIT News, 10 November 2026",
  },
  related: [
    { label: "Adiabatic quantum computation", href: "/algorithms/adiabatic-quantum-computation" },
    { label: "QAOA", href: "/algorithms/qaoa" },
    { label: "QAOA explained", href: "/learn/qaoa-quantum-approximate-optimization" },
    { label: "Quantum walks explained", href: "/learn/quantum-walks-explained" },
    { label: "Quantum walk search", href: "/algorithms/quantum-walk-search" },
    { label: "Adiabatic theorem", href: "/dictionary/adiabatic-theorem" },
    { label: "Quantum annealing", href: "/algorithms/quantum-annealing" },
    { label: "Grover’s algorithm", href: "/algorithms/grovers-algorithm" },
    { label: "Google Sycamore", href: "/hardware/google-sycamore" },
    { label: "Max-Cut lab", href: "/max-cut-lab" },
  ],
  relatedPeople: ["jeffrey-goldstone", "sam-gutmann", "andrew-childs", "avinatan-hassidim", "peter-shor", "lov-grover"],
  reviewed: "December 2026",
  sources: [
    { title: "MIT Department of Physics: Edward Farhi faculty page", url: "https://physics.mit.edu/faculty/edward-farhi/", note: "Checked his emeritus title and years (1982–2018), schooling (Bronx Science, Brandeis, Harvard PhD 1978), SLAC and CERN staff posts, CTP directorship 2004–2016, retirement and Google role, teaching record, and the list of awards including the 2011 APS fellowship." },
    { title: "MIT Industrial Liaison Program: Edward H. Farhi profile", url: "https://ilp.mit.edu/node/54066", note: "Checked his research history: Thrust as a graduate student, grand unified theories with Susskind, composite models with Abbott, strange matter, work with Guth, the 2007 game result and the 2010 quantum money scheme." },
    { title: "MIT News: Physicist Jeffrey Goldstone dies (10 November 2026)", url: "https://news.mit.edu/2026/physicist-jeffrey-goldstone-dies-1110", note: "Checked Farhi’s quoted account of the FGG collaboration: the parity limit, the adiabatic algorithm and D-Wave, the game result, QAOA guarantees and citation count, the 2019 SK work with Zhou, and the quoted sentence used as the famous quote." },
    { title: "arXiv quant-ph/9612026: An Analog Analogue of a Digital Quantum Computation", url: "https://arxiv.org/abs/quant-ph/9612026", note: "Checked authors (Farhi, Gutmann), submission date 6 December 1996, the E|w⟩⟨w| Hamiltonian and the optimal time proportional to √N/E." },
    { title: "arXiv quant-ph/9706062: Quantum Computation and Decision Trees", url: "https://arxiv.org/abs/quant-ph/9706062", note: "Checked authors, submission date 27 June 1997, the abstract’s claims about classical and quantum walks on trees and its caveat, and the Physical Review A DOI." },
    { title: "arXiv quant-ph/9802045: A Limit on the Speed of Quantum Computation in Determining Parity", url: "https://arxiv.org/abs/quant-ph/9802045", note: "Checked authors (Farhi, Goldstone, Gutmann, Sipser), submission date 16 February 1998, the N/2 lower bound, and the Physical Review Letters DOI." },
    { title: "arXiv quant-ph/0001106: Quantum Computation by Adiabatic Evolution", url: "https://arxiv.org/abs/quant-ph/0001106", note: "Checked authors, submission date 28 January 2000, the description of the algorithm, the dependence of run time on the minimum gap, and the authors’ statement that they cannot estimate the gap in general." },
    { title: "ar5iv (arXiv quant-ph/0104129): A Quantum Adiabatic Evolution Algorithm Applied to Random Instances of an NP-Complete Problem", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0104129", note: "Read the full text: Exact Cover, instances with a unique satisfying assignment, n from 10 to 20 with 75 instances each, the 1/8 success threshold, quadratic fit, and the shorter version in Science of 20 April 2001." },
    { title: "arXiv quant-ph/0209131: Exponential algorithmic speedup by quantum walk", url: "https://arxiv.org/abs/quant-ph/0209131", note: "Checked the six authors, submission date 24 September 2002, the oracle problem, the absence of a quantum Fourier transform, the classical lower bound, and the ACM DOI." },
    { title: "arXiv quant-ph/0702144: A Quantum Algorithm for the Hamiltonian NAND Tree", url: "https://arxiv.org/abs/quant-ph/0702144", note: "Checked authors, submission date 14 February 2007, the √N run time in the Hamiltonian oracle model after the v2 revision, and the matching √N lower bound." },
    { title: "arXiv 1004.5127: Quantum money from knots", url: "https://arxiv.org/abs/1004.5127", note: "Checked the five authors, submission date 28 April 2010, the use of link diagrams sharing an Alexander polynomial, and the expected (not proven) security claim." },
    { title: "arXiv 1411.4028: A Quantum Approximate Optimization Algorithm", url: "https://arxiv.org/abs/1411.4028", note: "Checked authors, submission date 14 November 2014, report number MIT-CTP/4610, locality and depth properties, and the 0.6924 guarantee for 3-regular MaxCut at p = 1." },
    { title: "arXiv 2004.09002: The Quantum Approximate Optimization Algorithm Needs to See the Whole Graph", url: "https://arxiv.org/abs/2004.09002", note: "Checked authors (Farhi, Gamarnik, Gutmann), date 20 April 2020, the 0.854 bound for independent sets at p below a constant times log n, and the authors’ caveats." },
    { title: "arXiv 2004.04197: Quantum Approximate Optimization of Non-Planar Graph Problems on a Planar Superconducting Processor", url: "https://arxiv.org/abs/2004.04197", note: "Checked that Farhi is an author, the date 8 April 2020, use of the Sycamore processor with up to 23 qubits, the three problem classes, and the depth trend for hardware-native problems." },
    { title: "arXiv 2110.14206: The QAOA at High Depth for MaxCut on Large-Girth Regular Graphs and the SK Model", url: "https://arxiv.org/abs/2110.14206", note: "Checked authors, date 27 October 2021, the O(p²4^p) iteration evaluated to p = 20, the p = 11 comparison with classical algorithms, the Parisi conjecture, and the TQC 2022 DOI." },
  ],
};
