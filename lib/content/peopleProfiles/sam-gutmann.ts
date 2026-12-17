import type { Person } from "../people";

export const person: Person = {
  slug: "sam-gutmann",
  name: "Sam Gutmann",
  nationality: "Not stated in the sources we checked; his papers list the mathematics department of Northeastern University in Boston, United States",
  field: "Mathematics: probability theory, foundations of quantum mechanics, quantum algorithms",
  affiliations: [
    "Massachusetts Institute of Technology (PhD in mathematics, 1977)",
    "Department of Mathematics, Northeastern University, Boston (the address on his papers from 1989 and in a Theory of Computing author note)",
    "Long-running collaboration with Edward Farhi and Jeffrey Goldstone at MIT’s Center for Theoretical Physics",
  ],
  era: "algorithms",
  shortBio:
    "Northeastern University mathematician, trained in probability at MIT, who co-wrote the adiabatic algorithm, early quantum walk algorithms and QAOA with Edward Farhi and Jeffrey Goldstone.",
  whyTheyMatter:
    "Sam Gutmann is the mathematician in the trio that physicists call FGG: Farhi, Goldstone and Gutmann. He took a PhD in probability at MIT in 1977 and spent his career in the mathematics department at Northeastern University, a short trip across the Charles River from MIT. With Farhi he wrote a continuous-time version of Grover’s search in 1996 and the first quantum walk algorithm on trees in 1997. With Farhi, Goldstone and Michael Sipser he proved that quantum computers cannot meaningfully speed up parity and proposed adiabatic quantum computation. He co-wrote the 2002 exponential speedup by quantum walk, the 2007 NAND tree algorithm and, in 2014, the Quantum Approximate Optimization Algorithm.",
  life: [
    { year: "1977", event: "Receives a PhD from the Massachusetts Institute of Technology for the dissertation “Non-Stationary Markov Transitions”, supervised by the probabilist Richard M. Dudley." },
    { year: "1989", event: "Annals of Physics volume 192 carries “How probability arises in quantum mechanics”, a paper whose author addresses are MIT’s Center for Theoretical Physics and Northeastern’s mathematics department; later literature credits it to Farhi, Goldstone and Gutmann." },
    { year: "1995", event: "On 12 June posts a single-author paper using classical probability to guarantee properties of infinite sequences of quantum measurements; it appears in Physical Review A volume 52." },
    { year: "1996", event: "On 6 December posts “An Analog Analogue of a Digital Quantum Computation” with Edward Farhi, a Hamiltonian version of Grover’s search with a proof that its running time is optimal." },
    { year: "1997", event: "On 27 June posts “Quantum Computation and Decision Trees” with Farhi, an early quantum walk algorithm, later published in Physical Review A volume 58." },
    { year: "1998", event: "On 16 February posts, with Farhi, Goldstone and Michael Sipser, the proof that any quantum algorithm for parity needs at least N/2 queries; it appears in Physical Review Letters volume 81." },
    { year: "2000", event: "On 28 January posts “Quantum Computation by Adiabatic Evolution” with Farhi, Goldstone and Sipser." },
    { year: "2002", event: "On 24 September posts “Exponential algorithmic speedup by quantum walk” with Andrew Childs, Richard Cleve, Enrico Deotto, Farhi and Daniel Spielman." },
    { year: "2007", event: "On 14 February posts “A Quantum Algorithm for the Hamiltonian NAND Tree” with Farhi and Goldstone; a revision of 22 February sharpens the running time to order √N." },
    { year: "2008", event: "Kenneth Jerold Straus completes a PhD at Northeastern University under his supervision, according to the Mathematics Genealogy Project." },
    { year: "2014", event: "On 14 November posts “A Quantum Approximate Optimization Algorithm” with Farhi and Goldstone (MIT-CTP/4610)." },
    { year: "2019", event: "On 17 October posts the analysis of QAOA on the Sherrington–Kirkpatrick model at infinite size with Farhi, Goldstone and Leo Zhou." },
    { year: "2020", event: "On 20 April posts “The Quantum Approximate Optimization Algorithm Needs to See the Whole Graph” with Farhi and David Gamarnik." },
    { year: "2022", event: "On 7 July the Sherrington–Kirkpatrick paper is published in the journal Quantum." },
    { year: "2026", event: "In MIT News’s obituary of Jeffrey Goldstone, Farhi names the team as Farhi, Goldstone and Samuel Gutmann and recounts the parity, adiabatic, game tree and QAOA results." },
  ],
  story: [
    {
      heading: "A probabilist trained at MIT",
      paras: [
        "Public records of Sam Gutmann’s life are thin, and this profile keeps to what we could check. The Mathematics Genealogy Project lists him under his full name, Samuel Chaim Gutmann, with a PhD from the Massachusetts Institute of Technology in 1977. His dissertation was titled “Non-Stationary Markov Transitions”, and his adviser was Richard Mansfield Dudley. We found no source for his year or place of birth, and we do not state his nationality.",
        "The 1989 Annals of Physics record, his 1995 paper and a Theory of Computing author note all give the same address for him: the Department of Mathematics, Northeastern University, Boston. The Mathematics Genealogy Project records one doctoral student, Kenneth Jerold Straus, who finished at Northeastern in 2008. A short author note in the journal Theory of Computing sums up his working life in one line: he “crosses the river (from the math department at Northeastern University) to work with Eddie and Jeffrey”, meaning Edward Farhi and Jeffrey Goldstone of MIT.",
        "That sentence explains why Gutmann matters to quantum computing. Farhi and Goldstone were theoretical physicists. Gutmann was a mathematician whose training was in probability, the part of mathematics that makes statements like “this happens with probability one” precise. Many of the trio’s results are proofs: a lower bound that no algorithm can beat, a guarantee that holds for every graph of a given kind, a statement about what happens as the size of a problem goes to infinity. Those are the places where a probabilist’s habits are useful.",
        "The partnership is long. The earliest joint paper we could verify appeared in 1989, and the most recent we opened was published in 2022. The group is often referred to simply as FGG, and MIT’s 2026 obituary of Goldstone quotes Farhi using exactly that shorthand.",
      ],
    },
    {
      heading: "Where do quantum probabilities come from? (1989)",
      paras: [
        "Before quantum computing existed as a field, Gutmann worked with Farhi and Goldstone on a question about the foundations of quantum mechanics. Volume 192 of Annals of Physics, copyright 1989, contains a paper titled “How probability arises in quantum mechanics”. The OSTI record of the paper gives two addresses, MIT’s Center for Theoretical Physics and Northeastern’s mathematics department, and a later Annals of Physics paper on the many-worlds interpretation (arXiv quant-ph/0506024) credits the analysis to Farhi, Goldstone and Gutmann.",
        "The textbook rules of quantum mechanics contain a probability rule, usually called the Born rule: if a system is in state ψ and you measure whether it is in state φ, the chance of a yes is |⟨φ|ψ⟩|². The OSTI abstract says the paper sets out the postulates without any mention of probability, using a weaker postulate about eigenvalues and eigenstates: if a system is in an eigenstate of an observable, measuring that observable gives the eigenvalue with certainty.",
        "From that, the paper gets the Born rule by a frequency argument. Take infinitely many copies of the system, each in state ψ, and define an operator that measures the fraction of copies found in φ. The paper shows that the joint state of all copies is an eigenstate of this frequency operator, with eigenvalue |⟨φ|ψ⟩|². By the weaker postulate, measuring the frequency then gives that value with certainty. According to the abstract, the argument rests on the Strong Law of Large Numbers, a theorem of classical probability.",
        "That later paper notes that Cassinello and Sánchez-Gómez, and separately Caves and Schack, criticised it, arguing that it does not succeed in deriving the probability postulate from prior quantum principles; its author disagrees with those critics.",
      ],
      worked: {
        title: "How sharply the measured frequency settles on |⟨φ|ψ⟩|²",
        steps: [
          "Let each copy be in a state with |⟨φ|ψ⟩|² = 0.3, so a single measurement says yes 30% of the time.",
          "With N copies the number of yes answers behaves like a binomial count. The measured fraction has mean 0.3 and standard deviation √(0.3 × 0.7 / N) = √(0.21 / N).",
          "N = 100: √(0.0021) ≈ 0.0458. The fraction is typically within about 0.05 of 0.3.",
          "N = 10,000: √(0.000021) ≈ 0.00458, a spread ten times smaller.",
          "N = 1,000,000: ≈ 0.000458. Each factor of 100 in N cuts the spread by a factor of 10.",
          "As N goes to infinity the spread goes to 0. In operator language the state of all the copies becomes an eigenstate of the frequency operator with eigenvalue exactly 0.3. That limit is the step that needs the infinite product and the Strong Law of Large Numbers.",
        ],
      },
    },
    {
      heading: "Infinite sequences and probability one (1995)",
      paras: [
        "On 12 June 1995 Gutmann posted a paper under his own name: “Using Classical Probability To Guarantee Properties of Infinite Quantum Sequences”. It appeared in Physical Review A, volume 52, article 3560. It carries the programme of the 1989 work further and shows his own interests most clearly.",
        "The setting is an infinite row of spin-½ particles, each of which can be measured along the x direction to give +1 or −1. A complete run of measurements produces an infinite sequence of signs. The Hilbert space for infinitely many spins is enormous; mathematicians call it non-separable, which roughly means it has no countable basis, and naive limits taken in it can behave badly.",
        "Gutmann’s move, as the paper describes, is to attach a projection operator directly to any property a sequence might have, such as “the fraction of +1 signs tends to one half”, using the spectral theorem rather than limits of finite approximations. Each quantum product state then defines an ordinary probability measure on sequences of signs. Whenever classical probability says a property holds with probability 0 or 1, the quantum state is an eigenstate of the corresponding projection, with eigenvalue 0 or 1. The outcome is then certain, not merely likely.",
        "Two of the paper’s examples show the reach of this. The law of large numbers gives one: the property that the running average converges to the right value. The other is randomness in the sense of Kolmogorov and Martin-Löf, a definition from the theory of computation of what it means for a single infinite sequence to look random. Gutmann also notes that for tail events, properties that do not depend on any finite number of terms, Kolmogorov’s zero-one law makes every product state an eigenstate.",
        "The abstract calls the results nonprobabilistic quantum analogues of the almost-sure theorems of classical probability. In plain terms, the quantum statement contains no probability at all, but proving it needs probability theory. That combination, a crisp quantum statement proved with classical probability, is the mark of a mathematician working on physics problems.",
      ],
    },
    {
      heading: "Crossing the river: how the FGG papers fit together",
      paras: [
        "In the mid-1990s quantum computing changed from a curiosity into a field, after Peter Shor’s factoring algorithm and Lov Grover’s search algorithm showed concrete speedups. Gutmann and Farhi began writing about algorithms in 1996, and Goldstone joined them on the 1998 parity paper. Michael Sipser co-wrote the parity and adiabatic papers. Andrew Childs co-wrote the 2002 quantum walk paper with Richard Cleve, Enrico Deotto and Daniel Spielman. Later papers brought in David Gamarnik and Leo Zhou.",
        "A thread runs through the papers. Almost all of them think about computation in continuous time, with a Hamiltonian, rather than as a list of discrete gates. That is a physicist’s natural language, and it led to methods that were new to computer science: algorithms as Hamiltonian evolution, as walks, as slow deformations of a ground state and as wave packets scattering off a tree. The second thread is proof. Several of the papers are lower bounds or guarantees, statements that hold for every input of a kind, not just in tests.",
        "The table lists the papers discussed on this page with the dates of their first arXiv versions, except the 1989 paper, which predates arXiv.",
      ],
      table: {
        caption: "Papers co-written by Sam Gutmann discussed on this page (first arXiv version, or journal year for 1989)",
        head: ["Date", "Paper", "Co-authors"],
        rows: [
          ["1989", "How probability arises in quantum mechanics (Annals of Physics 192)", "Farhi, Goldstone"],
          ["12 Jun 1995", "Using classical probability to guarantee properties of infinite quantum sequences", "None (sole author)"],
          ["6 Dec 1996", "An analog analogue of a digital quantum computation", "Farhi"],
          ["27 Jun 1997", "Quantum computation and decision trees", "Farhi"],
          ["16 Feb 1998", "A limit on the speed of quantum computation in determining parity", "Farhi, Goldstone, Sipser"],
          ["28 Jan 2000", "Quantum computation by adiabatic evolution", "Farhi, Goldstone, Sipser"],
          ["24 Sep 2002", "Exponential algorithmic speedup by quantum walk", "Childs, Cleve, Deotto, Farhi, Spielman"],
          ["14 Feb 2007", "A quantum algorithm for the Hamiltonian NAND tree", "Farhi, Goldstone"],
          ["14 Nov 2014", "A quantum approximate optimization algorithm", "Farhi, Goldstone"],
          ["17 Oct 2019", "QAOA and the Sherrington–Kirkpatrick model at infinite size", "Farhi, Goldstone, Zhou"],
          ["20 Apr 2020", "The QAOA needs to see the whole graph", "Farhi, Gamarnik"],
        ],
      },
    },
    {
      heading: "Search as a Hamiltonian (1996)",
      paras: [
        "Grover’s algorithm finds one marked item among N in about √N steps, where a classical search needs about N/2 checks on average. Grover described it as a circuit: a sequence of discrete operations, each consulting an oracle that recognises the marked item. On 6 December 1996 Farhi and Gutmann posted “An Analog Analogue of a Digital Quantum Computation”, which asks what search looks like when there are no steps at all, only a Hamiltonian acting for a length of time.",
        "In their setting, a quantum system lives in an N-dimensional space, and its Hamiltonian is E|w⟩⟨w|, a projector onto an unknown state w multiplied by an energy E. The unknown state plays the part of the marked item.",
        "Their answer is to add a second, known Hamiltonian that does not depend on w, start in the uniform superposition, and let the system evolve. The two terms together make the state rotate slowly from the uniform superposition towards w. The paper shows that this takes a time proportional to √N/E, and it proves that no method can do it faster. The second claim is the more mathematical one: it is a lower bound on time for every possible added Hamiltonian, not just the one they chose.",
        "The result matters for two reasons. It showed that Grover’s speedup is a property of quantum dynamics in general, not of one circuit design. It also began a line of work that treats algorithms as Hamiltonians, leading to the adiabatic algorithm and QAOA.",
      ],
    },
    {
      heading: "Quantum walks on decision trees (1997)",
      paras: [
        "On 27 June 1997 Farhi and Gutmann posted “Quantum Computation and Decision Trees”, later published in Physical Review A, volume 58. It is one of the first papers to use a quantum walk as an algorithm, and it starts from probability.",
        "Many search problems can be drawn as a decision tree. The root is the starting state, each branch is a choice, and the question is whether some node at depth n exists. A classical strategy is to walk randomly from the root through the tree. The paper replaces the random walk with a quantum one: a state that starts at the root and evolves under a Hamiltonian built from the tree’s connections, spreading as a wave rather than diffusing as a random walker does.",
        "The paper proves a safety result: whenever the classical random walk reaches depth n in polynomial time, the quantum walk does too. It also gives trees on which the classical walk needs exponential time while the quantum walk takes polynomial time. The authors are careful to add that other classical algorithms, not random walks, can solve those example trees in polynomial time. The paper therefore shows a quantum walk beating a classical walk, not beating every classical method. That gap was closed five years later, in the glued trees paper.",
        "The key physical difference is how fast the walker spreads. A classical random walker on a line wanders like a drunkard: after time t it is typically about √t steps from where it started. A quantum walker moves like a wave: its spread grows in proportion to t. On a line this is a polynomial difference. On a tree, where the number of nodes grows exponentially with depth, the way a wave interferes with itself at junctions can matter far more.",
      ],
      worked: {
        title: "Classical versus quantum spreading on a line",
        steps: [
          "Put a walker at site 0 of a long line. Classical continuous-time walk: it hops to each neighbour at rate 1. Quantum walk: the Hamiltonian is the line’s adjacency matrix, with hopping strength 1.",
          "Classical spread: the variance of the position is 2t, so the standard deviation is √(2t). At t = 10 it is √20 ≈ 4.47 sites. At t = 50 it is √100 = 10 sites.",
          "Quantum spread: the variance of the position is 2t², so the standard deviation is √2·t. At t = 10 it is about 14.1 sites. At t = 50 it is about 70.7 sites.",
          "We checked both by direct simulation on a line of 401 sites (matrix exponentials in Python): 4.47 and 14.14 at t = 10, 10.0 and 70.71 at t = 50.",
          "Ratio at t = 50: 70.7 / 10 ≈ 7. Doubling the time doubles the quantum spread but multiplies the classical one by only √2 ≈ 1.41.",
        ],
      },
      table: {
        caption: "Spread (standard deviation, in sites) of a walker started at one site of a line, hopping rate 1, from our simulation",
        head: ["Time t", "Classical walk √(2t)", "Quantum walk √2·t", "Ratio"],
        rows: [
          ["10", "4.47", "14.14", "3.2"],
          ["50", "10.00", "70.71", "7.1"],
          ["200 (formula)", "20.00", "282.84", "14.1"],
        ],
      },
    },
    {
      heading: "Parity: proving a quantum computer cannot help (1998)",
      paras: [
        "Not every problem gets faster on a quantum computer, and in 1998 the group gave one of the first clean proofs of this. The paper, posted on 16 February 1998 by Farhi, Goldstone, Gutmann and Sipser, appeared in Physical Review Letters, volume 81.",
        "The problem: a function f on the numbers 1 to N takes the values +1 and −1, and you want the product of all N values, the parity. Classically you must look at all N values, because changing any one of them flips the answer. The paper proves that any quantum algorithm needs at least N/2 applications of the operator that evaluates f. An easy algorithm reaches N/2 by handling two values per query, so the bound is tight. The abstract’s last sentence states the moral plainly: for this problem quantum computers cannot outperform classical ones.",
        "Halving the work does not change how cost grows. Double N and both the classical and quantum counts double. Complexity theorists treat a constant factor of two as no real speedup, which is why the result reads as a limit.",
        "In the MIT obituary of Goldstone, Farhi recalls this as the first demonstration of a problem a quantum computer cannot speed up in the oracle setting, and adds that another group proved the same result the same week by a different method. Lower bounds like this show that speedups such as Shor’s depend on special structure.",
      ],
    },
    {
      heading: "Adiabatic quantum computation (2000)",
      paras: [
        "On 28 January 2000 Farhi, Goldstone, Gutmann and Sipser posted “Quantum Computation by Adiabatic Evolution”, which became one of the most influential ideas in the field. It extends the 1996 analogue search: instead of a fixed Hamiltonian acting for a time, the Hamiltonian itself changes slowly.",
        "The recipe has three parts. First, write a problem such as satisfiability so that its answer is the lowest energy state, the ground state, of a final Hamiltonian. Second, start the system in the ground state of a simple Hamiltonian that is easy to prepare. Third, change the Hamiltonian slowly from the simple one to the final one. The adiabatic theorem of quantum mechanics says that a system changed slowly enough stays in its ground state, so at the end it holds the answer.",
        "How slow is slow enough? The paper’s abstract is candid. The required time depends on the smallest energy gap between the ground state and the next state along the way, and the authors could not estimate that gap in general. For some symmetric special cases they could, and there the algorithm runs in polynomial time. That honesty about the gap has defined the subject since: a small gap means a long run, and a gap that shrinks exponentially with problem size means exponential time.",
        "MIT’s obituary of Goldstone adds two later developments in Farhi’s words: later work showed that adiabatic computation is universal, as powerful as the circuit model, and the company D-Wave was founded to run the algorithm. Those are his descriptions; this page does not assess D-Wave’s machines. Commercial annealers run a related process at finite temperature with noise, so they are not perfect implementations of the 2000 proposal.",
      ],
    },
    {
      heading: "Glued trees: an exponential speedup by quantum walk (2002)",
      paras: [
        "The 1997 decision tree paper showed a quantum walk beating a classical walk, but not every classical algorithm. On 24 September 2002 Andrew Childs, Richard Cleve, Enrico Deotto, Edward Farhi, Sam Gutmann and Daniel Spielman posted “Exponential algorithmic speedup by quantum walk”, which removed that caveat for a black-box problem.",
        "The problem is to travel across a graph. You start at one named node and want to reach another, but you can only learn the graph through a black box that tells you the neighbours of the node you are at. The graph is made from two binary trees whose leaves are joined to each other through a random pattern, so that the two roots, entrance and exit, sit at opposite ends.",
        "The abstract makes three claims. A continuous-time quantum walk crosses the graph quickly. This walk can be implemented efficiently in the black-box setting. And no classical algorithm can solve the problem with high probability in subexponential time, a proof about every possible classical strategy, not just random walks. It was also notable that the quantum algorithm does not use the quantum Fourier transform, the engine of Shor’s algorithm and of earlier exponential speedups.",
        "Why does the quantum walk win? Because of the graph’s symmetry. Group the nodes into columns by distance from the entrance. Starting from the entrance, the quantum walk stays in a state that is spread evenly over each column, so it behaves like a walk on a line of columns. That line is short, about twice the depth of a tree, and the wave travels along it in time proportional to its length. A classical walker cannot use this symmetry and gets lost in the exponentially large middle of the graph.",
      ],
      worked: {
        title: "Counting the glued trees graph for depth n = 30",
        steps: [
          "A complete binary tree of depth n has 1 + 2 + 4 + … + 2^n = 2^(n+1) − 1 nodes. For n = 30 that is 2,147,483,647.",
          "Two such trees: 2 × 2,147,483,647 = 4,294,967,294 nodes, over four billion.",
          "The middle of the graph, the leaves of either tree, holds 2^30 = 1,073,741,824 nodes per tree.",
          "A classical walker in the left tree sits at nodes with one parent and two children, so at each step it moves deeper with probability 2/3. In the right tree the same rule pushes it back towards the leaves, away from the exit, with probability 2/3. It drifts into the middle and stays lost there.",
          "The quantum walk, restricted to states spread evenly over each column, sees a line of only 2n + 2 = 62 columns. It crosses this line in a time proportional to n, about 30 times a constant, rather than a time that grows like 2^30.",
        ],
      },
    },
    {
      heading: "The NAND tree: who wins a game (2007)",
      paras: [
        "On 14 February 2007 Farhi, Goldstone and Gutmann posted “A Quantum Algorithm for the Hamiltonian NAND Tree”. A revision on 22 February sharpened an estimate and brought the running time to order √N, where N is the number of leaves. The paper also proves a matching √N lower bound, so the algorithm is optimal in its model.",
        "A NAND tree is a binary tree whose leaves hold 0s and 1s and whose internal nodes each compute NAND of their two children: the output is 0 only if both children are 1. Evaluating it at the root answers questions about two-player games. Picture a game where players alternate moves for a fixed number of turns and the leaves record who wins at the end. The root’s value says whether the first player can force a win. MIT’s obituary of Goldstone describes the result in exactly these terms: using scattering theory, the team showed a quantum computer could decide who wins faster than the best classical algorithm.",
        "The method is again a continuous-time quantum walk. The tree is attached to a long line of nodes, a wave packet is sent along the line towards the root, and the leaf values change how the tree reflects or transmits the wave. Whether the packet passes through or bounces back reveals the value at the root. This is scattering, the same mathematics physicists use for particles hitting a target.",
        "The result is in the Hamiltonian oracle model, where the leaves are built into a Hamiltonian rather than read by discrete queries. Turning it into an algorithm with ordinary queries took further work by other researchers, which we do not cover here. The speedup is polynomial, √N against a classical cost that grows faster, not exponential.",
      ],
    },
    {
      heading: "QAOA: an approximate optimiser with guarantees (2014)",
      paras: [
        "On 14 November 2014 Farhi, Goldstone and Gutmann posted “A Quantum Approximate Optimization Algorithm”, report number MIT-CTP/4610. QAOA is aimed at combinatorial optimisation: choosing a string of bits to satisfy as many of a list of constraints as possible.",
        "The algorithm alternates two operations, p times each, on qubits that start in an equal superposition of all bit strings. One operation shifts the phase of each string by an amount proportional to how many constraints it satisfies, with an angle γ. The other rotates every qubit by an angle β, mixing strings together. After 2p angles have been chosen, you measure and read off a bit string. The integer p controls the quality: higher p can only do better.",
        "The abstract lists the properties that made QAOA attractive for early hardware. Each gate acts on no more qubits than a single constraint does. The circuit depth grows linearly with p and, at worst, with the number of constraints. For fixed p, the angles can be chosen with efficient classical preprocessing. The paper tests the algorithm on MaxCut, where you colour the vertices of a graph with two colours and want as many edges as possible to join different colours.",
        "The headline number is a worst-case guarantee: on 3-regular graphs, where every vertex has exactly three edges, QAOA with p = 1 always finds a cut at least 0.6924 times the size of the best cut. It is not a claim to beat classical algorithms; MIT’s obituary quotes Farhi saying that, with one exception, QAOA’s guarantees do not beat the best classical methods. The same source notes that the paper has more than 6,000 citations.",
      ],
      worked: {
        title: "Recovering 0.6924 on the cube graph",
        steps: [
          "The cube has 8 vertices, each joined to 3 others: it is 3-regular with 12 edges and no triangles. It is bipartite, so the best cut uses all 12 edges.",
          "At p = 1, on a regular graph with no triangles and degree d, a standard calculation (which our simulation below confirms) gives the probability that QAOA cuts each edge as 1/2 + (1/2)·sin 4β · sin γ · cos^(d−1) γ. For d = 3 this is 1/2 + (1/2)·sin 4β · sin γ · cos² γ.",
          "Best β: sin 4β = 1 at β = π/8.",
          "Best γ: sin γ · cos² γ is largest where tan γ = 1/√2, so γ ≈ 0.6155 radians. There sin γ = 1/√3 and cos² γ = 2/3, giving (1/√3)(2/3) ≈ 0.3849.",
          "Each edge is cut with probability 1/2 + 0.3849/2 ≈ 0.69245. Over 12 edges the expected cut is 12 × 0.69245 ≈ 8.31.",
          "We simulated the 8-qubit state directly (256 amplitudes) at these angles and got 8.3094 edges, a ratio of 0.69245 to the best cut. This matches the 0.6924 figure in the 2014 abstract.",
        ],
      },
    },
    {
      heading: "Testing QAOA’s limits: SK and the whole graph (2019–2022)",
      paras: [
        "After 2014 the group kept asking what QAOA can and cannot do, with results that hold as the problem size goes to infinity, the regime where probability theory is most at home.",
        "On 17 October 2019 Farhi, Goldstone, Gutmann and Leo Zhou posted an analysis of QAOA on the Sherrington–Kirkpatrick model, a model of n spins with random couplings between every pair. Finding its lowest energy is hard in general, but a classical algorithm by Montanari, relying on a widely believed conjecture, gets within a factor (1 − ε) of the ground-state energy on typical instances. The paper’s main result is a formula for QAOA’s expected energy in the limit of infinite size, as a function of the 2p angles, that can be computed with cost growing like 16^p. They evaluated it up to p = 12 and found that at p = 11 QAOA does better than the standard semidefinite programming algorithm. They also showed that the measured energy concentrates on the computed value as n grows, so the angles can be fixed in advance rather than tuned for each instance. The paper appeared in the journal Quantum on 7 July 2022.",
        "On 20 April 2020 Farhi, David Gamarnik and Gutmann posted a limit. At low depth QAOA only sees a neighbourhood of each vertex, and measurements on distant qubits are uncorrelated. For large independent sets in sparse random graphs, using a property of near-optimal solutions called the overlap gap property, they proved that if p is below a constant (depending on the degree) times log n, QAOA cannot find an independent set larger than 0.854 times the optimum, for large degree. They note that log n grows slowly, so at a million qubits the barrier only bites for p in single digits, and that at higher p, when QAOA sees the whole graph, they have no indication of a limit.",
      ],
      table: {
        caption: "QAOA results co-written by Gutmann, with the numbers each paper’s abstract states",
        head: ["Paper (first posted)", "Problem", "Depth", "Stated result"],
        rows: [
          ["FGG, 14 Nov 2014", "MaxCut on 3-regular graphs", "p = 1", "Cut at least 0.6924 × optimum, every such graph"],
          ["FGG and Zhou, 17 Oct 2019", "Sherrington–Kirkpatrick model, infinite size", "p up to 12", "Energy formula with cost O(16^p); at p = 11 beats the standard SDP algorithm"],
          ["Farhi, Gamarnik, Gutmann, 20 Apr 2020", "Independent sets in random sparse graphs", "p below a constant × log n", "Cannot exceed 0.854 × optimum for large degree"],
        ],
      },
    },
    {
      heading: "What the work did not show, and where things stand",
      paras: [
        "It is easy to overstate this body of work, so it helps to list its limits. The parity paper is a lower bound in the query model; it says nothing about problems with structure. The 1996 analogue search and the adiabatic algorithm do not beat Grover’s √N on unstructured search, and the 2000 paper could not estimate the energy gap for hard instances, so it made no claim of exponential speedup for NP-complete problems. The glued trees speedup is for a black-box problem built for the purpose, not a practical task. The NAND tree speedup is polynomial and was first shown in a Hamiltonian oracle model. QAOA’s proved guarantees, with one exception that Farhi mentions, do not beat the best classical algorithms.",
        "What the work did establish is a toolkit. Hamiltonians, walks, ground states, gaps and scattering are now standard ways to design and analyse quantum algorithms, and many of them entered the field through these papers. Quantum walks became a major family of algorithms, adiabatic computation became a model of computation in its own right, and QAOA became one of the most widely tested algorithms on early quantum hardware.",
        "The SK line of work has a recent twist. In MIT’s obituary of Goldstone, published in November 2026, Farhi describes the 2019 analysis as suggesting that QAOA would reach the Parisi value, the true typical ground-state energy of the SK model, as the depth grows. He also reports that an AI system has since proved that conjecture. We have not reviewed that proof, and we report it as Farhi’s account.",
        "Gutmann’s own contribution cannot be separated from his co-authors’, and the published record does not try. What the record does show is a mathematician from Northeastern’s department who spent more than three decades on joint work with two MIT physicists, much of it consisting of proofs about what quantum computers can and cannot do.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Probability in the foundations of quantum mechanics",
      year: "1989–1995",
      description:
        "With Farhi and Goldstone, an Annals of Physics paper deriving the Born rule from a frequency operator on infinitely many copies, using the Strong Law of Large Numbers. In a 1995 sole-author paper in Physical Review A, he showed that properties holding with probability one in classical probability, such as the law of large numbers and Kolmogorov–Martin-Löf randomness, become certain eigenvalue statements for infinite quantum sequences.",
    },
    {
      title: "Hamiltonian search and early quantum walks",
      year: "1996–1997",
      description:
        "With Farhi, a continuous-time counterpart of Grover’s search in which a fixed Hamiltonian finds an unknown state in time proportional to √N/E, proved optimal. A year later, one of the first quantum walk algorithms: a walk on decision trees that matches the classical random walk whenever the latter is efficient and beats it exponentially on some trees.",
    },
    {
      title: "The parity lower bound",
      year: "1998",
      description:
        "With Farhi, Goldstone and Sipser, a proof that any quantum algorithm for the parity of N values needs at least N/2 oracle calls. Since a simple algorithm achieves N/2, quantum computers save only a factor of two. It was one of the first rigorous examples of a natural problem with no meaningful quantum speedup.",
    },
    {
      title: "Adiabatic quantum computation",
      year: "2000",
      description:
        "With Farhi, Goldstone and Sipser, the proposal to solve problems by slowly changing a Hamiltonian so that the system stays in its ground state, ending in a state that encodes the answer. The run time depends on the minimum energy gap, which the authors could estimate only in symmetric special cases. The model was later shown to be universal.",
    },
    {
      title: "Quantum walk speedups: glued trees and the NAND tree",
      year: "2002–2007",
      description:
        "With Childs, Cleve, Deotto, Farhi and Spielman, a black-box problem that a continuous-time quantum walk solves exponentially faster than any classical algorithm, without using the quantum Fourier transform. With Farhi and Goldstone, a scattering algorithm that evaluates a NAND game tree in time of order √N in the Hamiltonian oracle model, with a matching lower bound.",
    },
    {
      title: "QAOA and its analysis",
      year: "2014–2022",
      description:
        "With Farhi and Goldstone, the Quantum Approximate Optimization Algorithm, with a proved 0.6924 approximation ratio for MaxCut on 3-regular graphs at p = 1. Later papers computed its performance on the Sherrington–Kirkpatrick model at infinite size and, with Gamarnik, proved that low-depth QAOA cannot find near-optimal independent sets in random sparse graphs.",
    },
  ],
  publications: [
    { title: "Using Classical Probability To Guarantee Properties of Infinite Quantum Sequences", year: "1995", venue: "Physical Review A 52, 3560 (arXiv quant-ph/9506016)", url: "https://arxiv.org/abs/quant-ph/9506016" },
    { title: "An Analog Analogue of a Digital Quantum Computation (with E. Farhi)", year: "1996", venue: "arXiv quant-ph/9612026", url: "https://arxiv.org/abs/quant-ph/9612026" },
    { title: "Quantum Computation and Decision Trees (with E. Farhi)", year: "1997", venue: "Physical Review A 58, 915 (arXiv quant-ph/9706062)", url: "https://arxiv.org/abs/quant-ph/9706062" },
    { title: "A Limit on the Speed of Quantum Computation in Determining Parity (with E. Farhi, J. Goldstone, M. Sipser)", year: "1998", venue: "Physical Review Letters 81, 5442 (arXiv quant-ph/9802045)", url: "https://arxiv.org/abs/quant-ph/9802045" },
    { title: "Quantum Computation by Adiabatic Evolution (with E. Farhi, J. Goldstone, M. Sipser)", year: "2000", venue: "arXiv quant-ph/0001106", url: "https://arxiv.org/abs/quant-ph/0001106" },
    { title: "Exponential algorithmic speedup by quantum walk (with A. M. Childs, R. Cleve, E. Deotto, E. Farhi, D. A. Spielman)", year: "2002", venue: "arXiv quant-ph/0209131 (ACM DOI 10.1145/780542.780552)", url: "https://arxiv.org/abs/quant-ph/0209131" },
    { title: "A Quantum Algorithm for the Hamiltonian NAND Tree (with E. Farhi, J. Goldstone)", year: "2007", venue: "arXiv quant-ph/0702144", url: "https://arxiv.org/abs/quant-ph/0702144" },
    { title: "A Quantum Approximate Optimization Algorithm (with E. Farhi, J. Goldstone)", year: "2014", venue: "arXiv 1411.4028 (MIT-CTP/4610)", url: "https://arxiv.org/abs/1411.4028" },
  ],
  legacy: [
    "Gutmann’s name sits on several of the papers that gave quantum computing its continuous-time vocabulary: Hamiltonian search in 1996, quantum walks in 1997 and 2002, adiabatic evolution in 2000, scattering on trees in 2007 and QAOA in 2014. Students who learn quantum walks, adiabatic computation or variational optimisation today meet these ideas early, often through these papers or through later work that builds directly on them.",
    "The group’s lower bounds and guarantees mattered as much as its algorithms. The parity bound showed early that quantum speedups depend on structure. The QAOA guarantee for 3-regular MaxCut, the infinite-size analysis of the Sherrington–Kirkpatrick model and the overlap gap barrier with Gamarnik gave the field precise, provable statements to test claims against, at a time when many claims about quantum optimisation were based on small simulations.",
    "His earlier foundations work is a smaller but distinct legacy. The 1989 frequency-operator argument and the 1995 paper on infinite sequences are still cited in debates about where quantum probabilities come from, including by authors who disagree with them.",
  ],
  misconceptions: [
    {
      myth: "Sam Gutmann was a physicist at MIT.",
      fact: "His PhD (1977) is from MIT, but in mathematics, on Markov chains. The papers and author note we checked list his address as the Department of Mathematics at Northeastern University. Theory of Computing’s author note describes him crossing the river from Northeastern to work with Farhi and Goldstone.",
    },
    {
      myth: "The 2000 adiabatic paper showed quantum computers can solve NP-complete problems quickly.",
      fact: "It did not. The authors said the run time depends on the minimum energy gap and that they could not estimate it in general. Polynomial time was shown only for some symmetric special cases. Whether the gap stays reasonable for hard instances is the open question at the heart of adiabatic optimisation.",
    },
    {
      myth: "QAOA is proven to beat classical optimisation algorithms.",
      fact: "Its proved guarantees, such as 0.6924 for 3-regular MaxCut at p = 1, are mostly weaker than the best classical ones. Farhi has said that, with one exception, QAOA’s guarantees do not beat classical methods. The 2020 paper with Gamarnik proves a limit for low-depth QAOA on independent sets.",
    },
    {
      myth: "Quantum walks give exponential speedups on any search through a tree or graph.",
      fact: "The 1997 trees were also solvable in polynomial time by classical algorithms that are not random walks. The 2002 exponential speedup holds for a specially built black-box graph, and the 2007 NAND tree speedup is polynomial. The gain depends on the graph’s structure.",
    },
  ],
  faq: [
    {
      q: "Who is Sam Gutmann?",
      a: "Sam Gutmann (full name Samuel Chaim Gutmann) is a mathematician in the Department of Mathematics at Northeastern University in Boston. He earned a PhD at MIT in 1977 with a dissertation on non-stationary Markov transitions, supervised by Richard M. Dudley. He is best known in quantum computing as the third member of the Farhi, Goldstone and Gutmann collaboration, which produced adiabatic quantum computation, early quantum walk algorithms, the NAND tree algorithm and the Quantum Approximate Optimization Algorithm.",
    },
    {
      q: "What does FGG stand for?",
      a: "FGG is shorthand for Edward Farhi, Jeffrey Goldstone and Sam Gutmann, the three authors of many quantum algorithms papers from the late 1990s to the 2020s. Farhi and Goldstone were MIT physicists; Gutmann is a Northeastern mathematician. Farhi uses the shorthand himself in MIT’s 2026 obituary of Goldstone. Some of the group’s papers have extra co-authors, such as Michael Sipser on the parity and adiabatic papers, and Leo Zhou on the Sherrington–Kirkpatrick analysis.",
    },
    {
      q: "What was Gutmann’s PhD about?",
      a: "The Mathematics Genealogy Project lists his 1977 MIT dissertation as “Non-Stationary Markov Transitions”, with Richard Mansfield Dudley as adviser. We have not read the thesis, so we cannot describe its results. The title places it in probability theory: Markov chains are random processes without memory, and non-stationary means their transition rules change over time. Questions about processes following a moving target reappear in his later quantum work, especially in adiabatic computation.",
    },
    {
      q: "What is the “analog analogue” of Grover’s search?",
      a: "In a 1996 paper with Farhi, a quantum system has a Hamiltonian that gives an energy E to one unknown state in an N-dimensional space. Adding a fixed, known Hamiltonian and letting the system evolve from the uniform superposition finds that state in time proportional to √N/E, and the paper proves nothing can be faster. It is a continuous-time version of Grover’s algorithm, and it showed that the √N speedup belongs to quantum dynamics in general.",
    },
    {
      q: "Why is the glued trees paper important?",
      a: "Posted in September 2002 by Childs, Cleve, Deotto, Farhi, Gutmann and Spielman, it gave a black-box problem that a continuous-time quantum walk solves exponentially faster than any classical algorithm can, with a proof covering every classical strategy. It was one of the first exponential quantum speedups that did not rely on the quantum Fourier transform, the method behind Shor’s algorithm, and it made quantum walks a recognised route to exponential speedups.",
    },
    {
      q: "How does QAOA work, in one paragraph?",
      a: "QAOA starts with qubits in an equal superposition of all bit strings and alternates two operations p times. One adds a phase to each string according to how many constraints it satisfies; the other rotates every qubit, mixing strings together. The 2p rotation angles are chosen to make good strings likely, and a measurement then returns a bit string. The 2014 paper proved that for p = 1 on 3-regular graphs the expected cut is at least 0.6924 of the best cut.",
    },
    {
      q: "What honours has Sam Gutmann received?",
      a: "We did not find a list of prizes or fellowships for him on any official page we opened, so this profile lists none. That reflects the limits of the sources we checked, not a judgement about his work. Several of the papers he co-wrote, especially the adiabatic and QAOA papers, are among the most cited in quantum algorithms; MIT’s obituary of Goldstone says the QAOA paper alone has more than 6,000 citations.",
    },
  ],
  related: [
    { label: "Adiabatic quantum computation", href: "/algorithms/adiabatic-quantum-computation" },
    { label: "QAOA explained", href: "/learn/qaoa-quantum-approximate-optimization" },
    { label: "Quantum walks explained", href: "/learn/quantum-walks-explained" },
    { label: "Quantum walk search", href: "/algorithms/quantum-walk-search" },
    { label: "Grover’s algorithm", href: "/algorithms/grovers-algorithm" },
    { label: "Query complexity", href: "/dictionary/query-complexity" },
    { label: "Adiabatic theorem", href: "/dictionary/adiabatic-theorem" },
    { label: "Quantum annealing", href: "/algorithms/quantum-annealing" },
    { label: "Quantum walk lab", href: "/quantum-walk-lab" },
    { label: "VQE and QAOA playground", href: "/vqe-qaoa-playground" },
  ],
  relatedPeople: ["edward-farhi", "jeffrey-goldstone", "andrew-childs", "lov-grover", "peter-shor"],
  reviewed: "December 2026",
  sources: [
    { title: "Mathematics Genealogy Project: Samuel Chaim Gutmann", url: "https://mathgenealogy.org/id.php?id=67713", note: "Full name, PhD from MIT in 1977, dissertation title “Non-Stationary Markov Transitions”, adviser Richard Mansfield Dudley, one student (Kenneth Jerold Straus, Northeastern, 2008)." },
    { title: "Theory of Computing: About the Authors (article v004a008)", url: "https://theoryofcomputing.org/articles/v004a008/about.html", note: "Gutmann’s affiliation with the Department of Mathematics, Northeastern University, and the author note quoted on this page about crossing the river to work with Farhi and Goldstone." },
    { title: "OSTI: How probability arises in quantum mechanics (Annals of Physics 192)", url: "https://www.osti.gov/biblio/5397556", note: "Journal and volume, 1989 copyright, the MIT and Northeastern mathematics addresses, and the abstract’s description of probability-free postulates, the frequency operator and the Strong Law of Large Numbers." },
    { title: "ar5iv: arXiv quant-ph/0506024 (Annals of Physics paper on many worlds and probability)", url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0506024", note: "Attribution of the infinite-sequence frequency analysis to Farhi, Goldstone and Gutmann, and the criticisms by Cassinello and Sánchez-Gómez and by Caves and Schack." },
    { title: "arXiv quant-ph/9506016: Using Classical Probability To Guarantee Properties of Infinite Quantum Sequences", url: "https://arxiv.org/abs/quant-ph/9506016", note: "Sole authorship, Northeastern address, posting date 12 June 1995, Physical Review A DOI, and the content on projections, zero-one laws, the law of large numbers and Kolmogorov–Martin-Löf randomness." },
    { title: "arXiv quant-ph/9612026: An Analog Analogue of a Digital Quantum Computation", url: "https://arxiv.org/abs/quant-ph/9612026", note: "Authors Farhi and Gutmann, posting date 6 December 1996, the E|w⟩⟨w| setting, the √N/E time and its optimality." },
    { title: "arXiv quant-ph/9706062: Quantum Computation and Decision Trees", url: "https://arxiv.org/abs/quant-ph/9706062", note: "Authors, posting date 27 June 1997, Physical Review A 58 DOI, the polynomial-time guarantee and the caveat about other classical algorithms." },
    { title: "arXiv quant-ph/9802045: A Limit on the Speed of Quantum Computation in Determining Parity", url: "https://arxiv.org/abs/quant-ph/9802045", note: "Four authors, posting date 16 February 1998, the N/2 lower bound, and the Physical Review Letters DOI." },
    { title: "arXiv quant-ph/0001106: Quantum Computation by Adiabatic Evolution", url: "https://arxiv.org/abs/quant-ph/0001106", note: "Four authors, posting date 28 January 2000, the role of the minimum gap and polynomial time in symmetric cases." },
    { title: "arXiv quant-ph/0209131: Exponential algorithmic speedup by quantum walk", url: "https://arxiv.org/abs/quant-ph/0209131", note: "Six authors, posting date 24 September 2002, the black-box problem, no quantum Fourier transform, classical lower bound, ACM DOI." },
    { title: "arXiv quant-ph/0702144: A Quantum Algorithm for the Hamiltonian NAND Tree", url: "https://arxiv.org/abs/quant-ph/0702144", note: "Authors, versions of 14 and 22 February 2007, the √N run time after revision and the matching lower bound in the Hamiltonian oracle model." },
    { title: "arXiv 1411.4028: A Quantum Approximate Optimization Algorithm", url: "https://arxiv.org/abs/1411.4028", note: "Authors, posting date 14 November 2014, report number MIT-CTP/4610, locality and depth properties, the 0.6924 guarantee for 3-regular MaxCut at p = 1." },
    { title: "arXiv 1910.08187: QAOA and the Sherrington–Kirkpatrick model at infinite size", url: "https://arxiv.org/abs/1910.08187v3", note: "Four authors including Leo Zhou, posting date 17 October 2019, the O(16^p) formula evaluated to p = 12, the p = 11 comparison with SDP, concentration, and the Quantum DOI dated 7 July 2022." },
    { title: "arXiv 2004.09002: The Quantum Approximate Optimization Algorithm Needs to See the Whole Graph", url: "https://arxiv.org/abs/2004.09002", note: "Authors Farhi, Gamarnik and Gutmann, posting date 20 April 2020, the 0.854 bound for p below a constant times log n, and the authors’ caveats about higher p." },
    { title: "MIT News: Physicist Jeffrey Goldstone dies (2026)", url: "https://news.mit.edu/2026/physicist-jeffrey-goldstone-dies-1110", note: "Farhi’s naming of the team with Samuel Gutmann, his account of the parity, adiabatic, D-Wave, game and QAOA results, the 6,000-citation figure and the report of an AI proof of the Parisi conjecture." },
  ],
};
