import type { Person } from "../people";

export const person: Person = {
  slug: "julia-kempe",
  name: "Julia Kempe",
  nationality:
    "Not stated in the sources we opened (raised in East Germany according to her NYU page; studied in Austria, France and the United States; career in France, Israel and the United States)",
  field:
    "Quantum computation and quantum complexity theory (quantum walks, local Hamiltonians, adiabatic computation, entangled games); later machine learning and data science",
  affiliations: [
    "New York University, Courant Institute and Center for Data Science (Silver Professor of Computer Science, Mathematics and Data Science from March 2023; Director of the Center for Data Science 2018–2023)",
    "AmiLabs (Director of Research from June 2026, according to her CV)",
    "Meta FAIR Paris (Director and Senior Researcher, June 2024 to June 2026)",
    "CNRS, France (researcher at LRI, Université Paris-Sud, from 2001; Directeur de Recherche at IRIF, Université Paris 7, from 2010, on leave)",
    "Tel Aviv University, School of Computer Science (Senior Lecturer from 2007; Associate Professor with tenure 2009–2014)",
    "University of California, Berkeley (PhD in mathematics; postdoctoral fellow 2002–2003 and 2003–2004)",
    "Mathematical Sciences Research Institute, Berkeley (postdoctoral scientist, autumn 2002)",
    "Quantitative researcher in finance, 2011–2019 (Renaissance Technologies, according to her NYU page)",
  ],
  era: "modern",
  shortBio:
    "Theorist who proved the 2-local Hamiltonian problem QMA-complete, showed quantum walks can hit exponentially faster, and later directed NYU’s Center for Data Science.",
  whyTheyMatter:
    "Julia Kempe’s quantum work answers questions about what quantum computers can and cannot do efficiently. With Alexei Kitaev and Oded Regev she proved that estimating the lowest energy of a Hamiltonian made only of two-qubit interactions is QMA-complete, the quantum counterpart of NP-completeness, which also showed that adiabatic computation with two-qubit interactions is as powerful as the circuit model. She helped define quantum walks on graphs and proved what her paper calls the first exponential quantum-classical gap in hitting time for a discrete walk. With coauthors she showed that entangled games are hard to approximate and that one-way quantum communication can be exponentially cheaper. She later moved into machine learning and led NYU’s Center for Data Science.",
  life: [
    { year: "1990", event: "Takes first place in the East German Mathematics Olympiad; her NYU page says she qualified for the International Mathematical Olympiad but could not compete because her country ceased to exist." },
    { year: "1991", event: "Wins a first prize in the Bundeswettbewerb Mathematik." },
    { year: "1992", event: "Begins undergraduate studies in mathematics and physics at the University of Vienna (1992–1995), with an exchange period at the University of Technology Sydney in 1994–1995." },
    { year: "1995", event: "Starts DEA master’s degrees in Paris: algebra at Université Paris 6 (1995–1996), then theoretical physics at the École Normale Supérieure (1996–1997)." },
    { year: "1997", event: "Begins parallel doctorates in mathematics at UC Berkeley (August) and computer science at ENST Paris (October)." },
    { year: "2000", event: "Posts the exchange-interaction paper (26 May), published in Nature, and “Quantum Walks On Graphs” (18 December)." },
    { year: "2001", event: "Completes the ENST PhD (April) and the Berkeley PhD (December); joins the CNRS at LRI, Université Paris-Sud, in October." },
    { year: "2002", event: "Posts “Quantum Random Walks Hit Exponentially Faster” (14 May); postdoctoral posts at Berkeley and MSRI." },
    { year: "2003", event: "With Oded Regev, shows the 3-local Hamiltonian problem is QMA-complete (arXiv, 10 February); publishes a survey of quantum walks in Contemporary Physics." },
    { year: "2004", event: "Posts the adiabatic equivalence paper (18 May) and the 2-local Hamiltonian result with Kitaev and Regev (24 June)." },
    { year: "2006", event: "Receives the Prix Irène Joliot-Curie and the CNRS Bronze Medal; posts the one-way communication separation (20 November)." },
    { year: "2007", event: "Joins Tel Aviv University as Senior Lecturer in April and posts “Entangled games are hard to approximate” (23 April)." },
    { year: "2009", event: "Receives the Wolf Foundation’s Krill Prize; becomes Associate Professor with tenure at Tel Aviv University in November." },
    { year: "2010", event: "Named Knight of the National Order of Merit (France); completes her habilitation in September and becomes CNRS Directeur de Recherche in October." },
    { year: "2018", event: "Elected to the Academia Europaea; becomes Director of NYU’s Center for Data Science in September, after quantitative finance work from 2011." },
    { year: "2023", event: "Named Silver Professor at NYU in March; her CV then lists Meta FAIR Paris (2024–2026) and AmiLabs (from June 2026)." },
  ],
  story: [
    {
      heading: "From maths olympiads to two doctorates",
      paras: [
        "Julia Kempe’s NYU home page says she grew up in East Germany. Her CV lists first prizes in regional mathematics, physics and chemistry olympiads in Germany and Austria from 1986 to 1992, and first place in the East German Mathematics Olympiad in 1990. The home page adds that she qualified for the International Mathematical Olympiad but could not compete, because her country ceased to exist as the Berlin Wall fell. In 1991 the CV records a first prize in the Bundeswettbewerb Mathematik. None of the pages we opened gives her date or place of birth or states a nationality, so this profile gives neither.",
        "From 1992 to 1995 she studied mathematics and physics at the University of Vienna, winning Chancellor’s Awards there for undergraduate work in mathematics (1994) and physics (1995), with an exchange period in theoretical physics at the University of Technology Sydney from July 1994 to February 1995. In Paris she then took two DEA research master’s degrees: algebra at Université Paris 6 under Marc Giusti (1995–1996) and theoretical physics at the École Normale Supérieure under Bernard Derrida (1996–1997).",
        "In August 1997 she entered the mathematics PhD programme at UC Berkeley, advised by Elwyn Berlekamp and K. Birgitta Whaley, and in October 1997 she began a computer science PhD at ENST Paris under Gérard Cohen. The ENST thesis, “Quantum Computing: Random Walks and Entanglement”, was finished in April 2001 with the highest distinction. The Berkeley thesis, “Universal Noiseless Quantum Computation: Theory and Applications”, followed in December 2001. Berkeley mathematics gave her the Charles B. Morrey, Jr. Prize in 2000 and the Bernard Friedman Memorial Prize in 2002.",
        "The two thesis titles name the two halves of her early work: algorithms and the mathematics of quantum states on one side, and running a quantum computer with restricted, noisy controls on the other.",
      ],
    },
    {
      heading: "Computing with the exchange interaction alone",
      paras: [
        "In 2000 Kempe was one of five authors, with D. P. DiVincenzo, D. Bacon, G. Burkard and K. B. Whaley, of “Universal Quantum Computation with the Exchange Interaction”, published in Nature. The problem it tackled was practical. In solid-state proposals based on quantum dots, donor-atom nuclear spins or electron spins, the natural two-qubit gate is a pulse of the Heisenberg exchange interaction between two spins, written H = J(t) S_i · S_j, where the coupling J(t) is tunable in time. Single-qubit rotations are harder: they need a local magnetic field that can be aimed at one spin without touching its neighbour, which the abstract notes is slower, adds material and device complexity, and may add decoherence.",
        "The paper’s answer was to stop asking for single-spin rotations at all. If each logical qubit is encoded in a small group of physical spins, the exchange interaction acting within and between groups is enough to implement any quantum circuit exactly. The abstract gives the price: roughly three times as many qubits and roughly ten times as many two-qubit operations. This is the idea of encoded universality, where a gate set that is not universal on bare qubits becomes universal on an encoded subspace.",
        "The approach fits the theme of her Berkeley thesis, noiseless computation. Her CV lists a related US patent, “Universal Quantum Computation with the Exchange Interaction” (US 7,184,555, 2007), with Bacon, Lidar and Whaley.",
        "The paper was a theory proposal and resource count, not an experiment; it did not show that exchange pulses could be made accurate enough in a real device.",
      ],
      worked: {
        title: "What one exchange pulse does, and what the overhead costs",
        steps: [
          "For two spin-1/2 particles, S_i · S_j = (S² − S_i² − S_j²)/2, where S is the total spin. Each S_i² equals s(s+1) = (1/2)(3/2) = 3/4 (units with ħ = 1).",
          "If the pair is in the singlet (total spin 0), S² = 0, so S_i · S_j = (0 − 3/4 − 3/4)/2 = −3/4.",
          "If the pair is in a triplet (total spin 1), S² = 1 × 2 = 2, so S_i · S_j = (2 − 3/2)/2 = 1/4.",
          "The gap between the two levels is 1/4 − (−3/4) = 1, so the Hamiltonian J S_i · S_j splits singlet and triplet by exactly J. A pulse that accumulates a phase difference of π between them swaps the two spins; half of that gives a square root of SWAP, which is an entangling gate.",
          "Overhead, using the abstract’s factors: a circuit with 50 logical qubits and 1,000 two-qubit gates would need about 3 × 50 = 150 physical spins and about 10 × 1,000 = 10,000 exchange operations, with no single-spin magnetic-field control at all.",
        ],
      },
    },
    {
      heading: "A test for entanglement from eigenvalues alone",
      paras: [
        "The other half of the ENST thesis title is entanglement. In November 2000 Kempe and M. A. Nielsen posted “Separable states are more disordered globally than locally”, published in Physical Review Letters volume 86, page 5184. It concerns a simple question: given a state of two systems A and B, can you tell from how mixed the parts are whether the whole is entangled?",
        "A known clue was entropy. For an entangled pure state, the joint state of A and B can be perfectly ordered (zero von Neumann entropy) while A on its own looks completely random. So S(A) > S(AB) is a sign of entanglement: a separable state cannot look more disordered in a part than in the whole. Nielsen and Kempe proved a stronger statement. For every separable state, the list of eigenvalues of the joint density matrix is majorized by the list of eigenvalues of each reduced density matrix. (One list majorizes another when its largest entries, summed one by one, always stay ahead.) The result is a new necessary condition for separability that works in any dimension.",
        "The paper also marks its own limits. Its examples show that local and global spectra alone cannot always decide whether a state is separable, so the condition is necessary but not sufficient.",
      ],
      worked: {
        title: "Checking the majorization condition on two simple states",
        steps: [
          "Bell state (|00⟩ + |11⟩)/√2. The joint state is pure, so its eigenvalues are (1, 0, 0, 0). The reduced state of A is (1/2, 1/2).",
          "Pad the shorter list with zeros: global (1, 0, 0, 0), local (1/2, 1/2, 0, 0). For the global list to be majorized by the local one, every partial sum of the global list must be at most the matching partial sum of the local list.",
          "First partial sums: global 1, local 1/2. Since 1 > 1/2, the condition fails, so the Bell state cannot be separable. In entropy terms, S(AB) = 0 bits while S(A) = 1 bit.",
          "Classical mixture: |00⟩ with probability 1/2 and |11⟩ with probability 1/2. Global eigenvalues (1/2, 1/2, 0, 0); local (1/2, 1/2).",
          "Partial sums: 1/2 against 1/2, then 1 against 1, then 1 against 1. Every step passes, as it must for a separable state; S(AB) = S(A) = 1 bit.",
        ],
      },
    },
    {
      heading: "Defining quantum walks on graphs",
      paras: [
        "A classical random walk on a graph moves a token from vertex to neighbouring vertex at random. Run it long enough on a connected graph that is not bipartite and the position settles into a stationary distribution. The time this takes is the mixing time.",
        "In December 2000 Dorit Aharonov, Andris Ambainis, Julia Kempe and Umesh Vazirani posted “Quantum Walks On Graphs”, presented at STOC 2001. A discrete quantum walk keeps an extra “coin” register at each step, applies a unitary coin flip, then moves the token according to the coin. Every step is unitary and therefore reversible. That is the first obstacle the paper faced: a reversible process never converges to a fixed distribution, because it can always be run backwards. A quantum walk keeps oscillating.",
        "The authors relaxed the notion of mixing. Instead of asking when the walk converges, they looked at the time-averaged distribution and at how quickly the walk spreads out or how long it stays confined near its start. They defined three measures, mixing time, filling time and dispersion time. On the cycle, the quantum walk is, in the abstract’s words, “almost quadratically faster” than the classical walk on all three measures.",
        "The paper also proved a limit. On general graphs, the speedup in this sense is at most polynomial: a quantum walk cannot mix exponentially faster than a classical one. An exponential separation would have to come from a different question, such as the time to reach one particular vertex.",
        "In 2003 Kempe also published “Quantum random walks: an introductory overview” in Contemporary Physics, a survey that, according to its arXiv abstract, defines quantum walks, contrasts them with classical walks, covers physical effects and computer science applications, and lists open questions.",
      ],
    },
    {
      heading: "Hitting the far corner of a hypercube",
      paras: [
        "In May 2002 Kempe posted “Quantum Random Walks Hit Exponentially Faster”, later presented at RANDOM 2003 and published in Probability Theory and Related Fields in 2005 under the title “Discrete Quantum Walks Hit Exponentially Faster”. The graph is the n-dimensional hypercube: 2^n vertices, one for each n-bit string, with an edge between strings that differ in one bit. The question is how long a walk that starts at 00…0 takes to reach the opposite corner 11…1.",
        "Classically the answer is exponential. The paper notes that the stationary probability of each vertex is 1/2^n and that the expected classical hitting time to the opposite corner is at least 2^(n−1).",
        "The quantum walk uses the Grover coin, which the paper describes as the coin “farthest away from the identity operator”, with entries 2/n − 1 on the diagonal and 2/n elsewhere. A helpful way to picture it: because the cube and the coin are symmetric, all vertices with the same number of 1s can be grouped into one layer, leaving n + 1 layers from the start corner to the target. A classical walker diffuses and is pulled back to the crowded middle layers; the quantum amplitude interferes like a wave and can travel across.",
        "Kempe gave two definitions of quantum hitting time. In the one-shot version the walk is run for a fixed number of steps T and measured once. In the concurrent version the walk is checked after every step to see whether it has reached the target. Theorem 1 states the one-shot result: after T = (π/2)n steps, with T chosen to have the same parity as n, the walk is at the opposite corner with probability p = 1 − O(log³n / n). The paper treats the concurrent version as well and applies the idea to “quantum-random” routing in a network.",
      ],
      worked: {
        title: "Classical and quantum hitting times on a 20-dimensional hypercube",
        steps: [
          "Take n = 20. Classical lower bound from the paper: expected hitting time at least 2^(n−1) = 2^19 = 524,288 steps.",
          "Quantum one-shot time from Theorem 1: T = (π/2) × 20 ≈ 31.4. T must have the same parity as n, which is even, so take T = 32 steps.",
          "Ratio: 524,288 / 32 = 16,384.",
          "Caveat on the probability: 1 − O(log³n / n) is an asymptotic statement with an unstated constant, so it tells you the success probability tends to 1 as n grows, not its exact value at n = 20.",
          "Caveat on the problem: the walk starts at a known corner and is aimed at the known opposite corner on a highly symmetric graph. That is not the same as searching an unstructured list for an unknown item.",
        ],
      },
      table: {
        caption: "Corner-to-corner hitting on the n-bit hypercube (bounds from Kempe 2002; quantum steps rounded to the parity of n)",
        head: ["n", "Vertices 2^n", "Classical expected steps, at least 2^(n−1)", "Quantum one-shot steps, (π/2)n"],
        rows: [
          ["10", "1,024", "512", "about 16"],
          ["20", "1,048,576", "524,288", "about 32"],
          ["30", "1,073,741,824", "536,870,912", "about 48"],
          ["50", "about 1.13 × 10^15", "about 5.6 × 10^14", "about 78"],
        ],
      },
    },
    {
      heading: "CNRS and Tel Aviv",
      paras: [
        "Kempe’s CV dates her CNRS appointment from October 2001, as a researcher at LRI, Université Paris-Sud, promoted to the CR1 grade in 2005, alongside postdoctoral periods at Berkeley (2002–2003 and 2003–2004) and at MSRI (autumn 2002). In April 2007 she joined the School of Computer Science at Tel Aviv University as Senior Lecturer, becoming Associate Professor with tenure in November 2009. In September 2010 she defended a habilitation, “Quantum Computation”, at Université Paris-Sud, and from October 2010 she held the senior CNRS grade of Directeur de Recherche at IRIF, Université Paris 7, a post the CV lists as continuing on leave.",
        "Her CV lists QIP program committees from 2006 to 2010 and the QIP steering committee from 2012 to 2015. The next sections explain the main results of this period.",
      ],
    },
    {
      heading: "The local Hamiltonian problem: the quantum version of satisfiability",
      paras: [
        "A Hamiltonian is the matrix that gives a quantum system its energies. Physicists usually care most about the ground state, the state of lowest energy, because that is where a cold system ends up. Real Hamiltonians are built from local pieces: each term acts on a few particles at a time. A k-local Hamiltonian on n qubits is a sum H = H_1 + H_2 + … + H_r, where each term touches at most k qubits and r grows only polynomially in n.",
        "In its usual formulation, the k-local Hamiltonian problem gives two thresholds a < b and promises that the smallest eigenvalue of H is either at most a or above b. The task is to decide which. This is the quantum analogue of MAX-k-SAT. In a satisfiability problem, each clause looks at k variables and you ask whether some assignment violates few clauses. In the Hamiltonian problem, each term looks at k qubits and you ask whether some quantum state has low total energy.",
        "The matching complexity class is QMA, often described as the quantum version of NP. A problem is in QMA if, whenever the answer is yes, there is a quantum state (the “proof”) that a polynomial-time quantum verifier accepts with high probability, and whenever the answer is no, every proposed state is rejected with high probability. For the Hamiltonian problem, the proof is simply a low-energy state, and the verifier estimates its energy.",
        "Kitaev showed that the 5-local Hamiltonian problem is QMA-complete: every QMA problem can be turned into it. That made it the quantum counterpart of the Cook-Levin theorem. The question Kempe and her coauthors pursued was how small k can be. The 1-local case is easy, because each qubit can be minimised separately. The worked example shows why two-body terms are already enough to create the conflicts that make such problems hard.",
      ],
      worked: {
        title: "Frustration in a three-qubit, 2-local Hamiltonian",
        steps: [
          "Take H = Z₁Z₂ + Z₂Z₃ + Z₁Z₃ on three qubits. Each term is 2-local. On a basis state, Z gives +1 for bit 0 and −1 for bit 1, so a term is +1 if its two bits agree and −1 if they differ.",
          "Each term on its own would like its two bits to differ. But three bits cannot all differ pairwise, so at most two of the three terms can be satisfied at once. This conflict is called frustration.",
          "Check all 8 basis states: 000 and 111 give 1 + 1 + 1 = +3. Each of the other six (such as 001 or 010) has two disagreeing pairs and one agreeing pair, giving −1 − 1 + 1 = −1.",
          "Ground energy −1, shared by six states. This Hamiltonian is diagonal, so it is really a classical MAX-CUT problem on a triangle: the best cut keeps 2 of 3 edges.",
          "Scale up: 100 qubits allow C(100, 2) = 4,950 pairs for 2-local terms, yet the full matrix has 2^100 ≈ 1.27 × 10^30 rows. Adding non-commuting terms such as X₁X₂ makes the problem genuinely quantum, and then it can be QMA-hard.",
        ],
      },
    },
    {
      heading: "From five-local to two-local",
      paras: [
        "In February 2003 Kempe and Oded Regev posted “3-local Hamiltonian is QMA-complete”, published in Quantum Information and Computation the same year. Starting from Kitaev’s 5-local construction, they reduced the locality needed for QMA-completeness to three.",
        "In June 2004 Kempe, Alexei Kitaev and Regev posted “The Complexity of the Local Hamiltonian Problem”, presented at FSTTCS 2004 and published in the SIAM Journal on Computing in 2006. The abstract describes the 2-local case as a question that had been open for a long time and settles it: the 2-local Hamiltonian problem is QMA-complete. This is the quantum counterpart of the fact that MAX-2-SAT is already NP-complete, and it fits physics, because the interactions found in nature are mostly between pairs of particles.",
        "The paper gives two independent proofs. The first uses only elementary linear algebra. The second introduced a technique, based on perturbation theory, for analysing the sum of two Hamiltonians. The idea of such an analysis is that a strong term fixes a low-energy subspace and a much weaker term acts as a small correction inside it; with the pieces chosen well, a Hamiltonian made only of 2-local terms behaves at low energy like a 3-local one. The abstract suggested the technique might be useful in other settings.",
        "A cost hides in the strong term. For a perturbative picture to be accurate, the strong term must be much larger than the correction, so such Hamiltonians need couplings spread over a wide range of strengths. That is acceptable in a complexity proof but hard to build in a laboratory.",
      ],
      table: {
        caption: "How small can the locality k be for QMA-completeness? (sources: arXiv abstracts of quant-ph/0302079 and quant-ph/0406180)",
        head: ["Locality k", "Status", "Result", "Date on arXiv"],
        rows: [
          ["1", "In P, not believed QMA-complete", "Each qubit can be minimised separately", "Noted in the 2004 abstract"],
          ["5", "QMA-complete", "Kitaev’s original construction", "Starting point of the 2003 paper"],
          ["3", "QMA-complete", "Kempe and Regev", "10 February 2003"],
          ["2", "QMA-complete", "Kempe, Kitaev and Regev", "24 June 2004"],
        ],
      },
    },
    {
      heading: "Adiabatic computation is as powerful as circuits",
      paras: [
        "Adiabatic quantum computation works by slow change rather than gates. A system starts in the easy-to-prepare ground state of one Hamiltonian, which is then morphed gradually into a second Hamiltonian whose ground state encodes the answer. If the change is slow enough the system stays in the ground state; how slow is set by the spectral gap, the energy difference between the ground state and the first excited state along the way.",
        "In May 2004 Dorit Aharonov, Wim van Dam, Julia Kempe, Zeph Landau, Seth Lloyd and Oded Regev posted “Adiabatic Quantum Computation is Equivalent to Standard Quantum Computation”, presented at FOCS 2004 and published in the SIAM Journal on Computing in 2007. The abstract states the result directly: any quantum algorithm can be simulated efficiently by an adiabatic process, so the two models are polynomially equivalent. The new ingredient was a way to build, for any circuit, an adiabatic process that ends in a state from which the circuit’s output can be read.",
        "The abstract also says the result holds in a more physical setting, with particles on a two-dimensional grid that interact only with their nearest neighbours. The 2004 paper by Kempe, Kitaev and Regev then added, using its perturbation method, that adiabatic computation with 2-local interactions on qubits is equivalent to standard quantum computation.",
        "The equivalence does not say that any particular adiabatic device is a universal quantum computer, and it does not give new fast algorithms by itself. What it does is translate questions. As the 2004 abstract puts it, open problems about quantum algorithms can be rephrased as questions about spectral gaps of sparse matrices, a language familiar to mathematical physicists.",
      ],
      worked: {
        title: "Why the spectral gap sets the running time",
        steps: [
          "A common rule of thumb from the adiabatic theorem is that the total time T should be large compared with 1/Δ², where Δ is the smallest gap met during the evolution (units with ħ = 1 and Hamiltonian norms of order 1). The exact condition has more terms; this is the leading scaling.",
          "If the minimum gap is Δ = 0.1, then 1/Δ² = 1/0.01 = 100 time units.",
          "If the minimum gap is Δ = 0.01, then 1/Δ² = 1/0.0001 = 10,000 time units: ten times smaller gap, one hundred times longer run.",
          "So an adiabatic algorithm is efficient when its gap shrinks only polynomially with the problem size, and inefficient when the gap shrinks exponentially.",
          "Since the 2004 simulation is efficient, the Hamiltonian paths it builds for circuits must keep their gap from shrinking faster than polynomially. For a hard optimisation problem encoded directly as a final Hamiltonian, nothing in the theorem promises such a gap.",
        ],
      },
    },
    {
      heading: "Entangled provers and the hardness of games",
      paras: [
        "Interactive proofs with several provers ask what a verifier can check by questioning provers who cannot talk to each other. If the provers share entanglement, they can coordinate their answers in ways classical provers cannot, which may help them cheat. The value of such a game is the best winning probability the provers can reach.",
        "In April 2007 Kempe, Hirotada Kobayashi, Keiji Matsumoto, Ben Toner and Thomas Vidick posted “Entangled games are hard to approximate”, presented at FOCS 2008 and published in the SIAM Journal on Computing in 2011. According to the abstract, it gave the first hardness results for computing the value of one-round games with entangled provers. Approximating the value to within an inverse-polynomial error is NP-hard in two settings: a quantum verifier with two entangled provers, and a classical verifier with three entangled provers. Before this, it was not even known whether computing the exact value was NP-hard.",
        "The method was to take classical multi-prover games and modify them so that they resist entangled strategies, then show that any entangled strategy for the modified game can be turned into an unentangled one, after which known classical hardness results apply. A consequence noted in the abstract is that, unless P = NP, the entangled value of such games cannot be computed by semidefinite programs of polynomial size in the verifier’s system, a method that had worked for more restricted quantum games.",
        "Kempe continued on this topic. Her CV lists “Unique Games with Entangled Provers are Easy” with Regev and Toner (FOCS 2008), which went the other way for one important class of games, and “Parallel Repetition of Entangled Games” with Vidick (STOC 2011).",
      ],
      worked: {
        title: "The CHSH game: how much entanglement helps",
        steps: [
          "The verifier sends random bits x to Alice and y to Bob. They answer bits a and b without communicating. They win if a XOR b equals x AND y.",
          "Classical strategies, including shared randomness, win at most 3 of the 4 question pairs, so the best classical value is 3/4 = 0.75. For example, both always answer 0: they win unless x = y = 1.",
          "With a shared Bell pair and well-chosen measurement angles, the winning probability is cos²(π/8) = (2 + √2)/4 ≈ 0.8536.",
          "In Bell-inequality language the same numbers read S = 2 classically and S = 2√2 ≈ 2.828 quantumly, linked by value = 1/2 + S/8: 1/2 + 2/8 = 0.75 and 1/2 + 2.828/8 ≈ 0.8536.",
          "For CHSH the quantum value is a short calculation. The 2007 paper shows that for general games, even approximating the entangled value to inverse-polynomial accuracy is NP-hard.",
        ],
      },
    },
    {
      heading: "One-way communication and quantum adversaries",
      paras: [
        "In one-way communication complexity, Alice sends a single message to Bob, who must then compute a function of both their inputs. In November 2006 Dmytro Gavinsky, Julia Kempe, Iordanis Kerenidis, Ran Raz and Ronald de Wolf posted “Exponential separations for one-way quantum communication complexity, with applications to cryptography”, presented at STOC 2007 and published in the SIAM Journal on Computing in 2008.",
        "The abstract states the main result: an exponential gap between one-way quantum and classical communication for a partial Boolean function, a variant of the Boolean Hidden Matching Problem of Bar-Yossef and coauthors. Before this, an exponential one-way separation was known only for a relational problem, where many outputs can be correct. The proof uses the Fourier inequality of Kahn, Kalai and Linial.",
        "The cryptographic side is a warning rather than a protocol. The communication problem corresponds to a strong extractor, a tool for turning partly secret randomness into nearly perfect secret randomness, that fails when the adversary holds only a small amount of quantum information about the source. The authors used this to build privacy amplification schemes that are secure against classical adversaries but not against quantum ones, and the first key-expansion scheme in the bounded-storage model that resists adversaries with limited classical memory but not adversaries with limited quantum memory.",
        "Kempe returned to the question from the other side. Her CV lists “Two-source Extractors Secure Against Quantum Adversaries” with Kasher (APPROX-RANDOM 2010; Theory of Computing, 2012), which constructs extractors that do survive quantum side information. Other quantum papers on her CV from these years include approximation algorithms for QMA-complete problems with Gharibian (CCC 2011) and “A Quantum Lovász Local Lemma” with Ambainis and Sattath (STOC 2010).",
      ],
    },
    {
      heading: "From quantum theory to finance and data science",
      paras: [
        "Kempe’s CV dates a move into industry from 2011 to 2019, as a principal quantitative researcher in finance. Her NYU home page names the firm as Renaissance Technologies and describes nearly a decade there. In September 2018 she became Director of the Center for Data Science at New York University and Professor of Computer Science and Mathematics at the Courant Institute; she led the centre until August 2023.",
        "In March 2023 NYU named her Julius Silver, Roslyn S. Silver, and Enid Silver Winslow Professor of Computer Science, Mathematics and Data Science. From June 2024 to June 2026 her CV lists her as Director and Senior Researcher at Meta FAIR in Paris, where her home page says she led the Foundations of Reasoning Team, and from June 2026 as Director of Research at AmiLabs, working on world modelling. Her home page lists her current interests as representation learning, world modelling, latent reasoning, learning theory and machine learning for science, and says she is on leave from NYU.",
        "The entangled-games question moved on too. In January 2020 Zhengfeng Ji, Anand Natarajan, Thomas Vidick, John Wright and Henry Yuen posted “MIP* = RE”. Its abstract states that the class of problems decidable by a classical verifier with entangled quantum provers equals the recursively enumerable languages, that deciding whether a two-player game has entangled value 1 or at most 1/2 is undecidable, and that this gives a negative answer to Tsirelson’s problem and, as the authors state, refutes Connes’ embedding conjecture. (The arXiv page lists a fourth version dated 19 October 2026.) The 2007 paper showed that approximating the entangled value is NP-hard; the 2020 paper showed that no algorithm can even separate value 1 from value at most 1/2 for every game.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "2-local Hamiltonian problem is QMA-complete",
      year: "2004",
      description:
        "With Alexei Kitaev and Oded Regev, proved that deciding whether a Hamiltonian built only from two-qubit terms has low ground energy is QMA-complete, the quantum analogue of MAX-2-SAT being NP-complete. Gave two proofs, one by elementary linear algebra and one by a new perturbation-theory technique for sums of Hamiltonians, and showed that adiabatic computation with 2-local qubit interactions is universal. Published in the SIAM Journal on Computing in 2006.",
    },
    {
      title: "Adiabatic computation equals the circuit model",
      year: "2004",
      description:
        "With Aharonov, van Dam, Landau, Lloyd and Regev, showed that any quantum circuit can be simulated efficiently by an adiabatic process, so adiabatic and standard quantum computation are polynomially equivalent, even with nearest-neighbour interactions on a two-dimensional grid. The result recast questions about quantum algorithms as questions about spectral gaps of sparse matrices. Presented at FOCS 2004; SIAM Journal on Computing 2007.",
    },
    {
      title: "Quantum walks on graphs and exponentially faster hitting",
      year: "2001–2002",
      description:
        "With Aharonov, Ambainis and Vazirani, defined mixing, filling and dispersion times for quantum walks, found an almost quadratic speedup on the cycle and proved that mixing speedups are at most polynomial on general graphs. Alone, she then showed that a discrete walk with the Grover coin crosses the n-bit hypercube in about (π/2)n steps, against at least 2^(n−1) classically.",
    },
    {
      title: "Universal computation with exchange interactions",
      year: "2000",
      description:
        "With DiVincenzo, Bacon, Burkard and Whaley, showed in Nature that the Heisenberg exchange interaction alone can implement any quantum circuit exactly on encoded qubits, removing the need for single-spin magnetic-field control in spin-qubit proposals. The stated cost is about three times as many qubits and about ten times as many two-qubit operations. A related US patent with Bacon, Lidar and Whaley followed in 2007.",
    },
    {
      title: "Hardness of entangled games",
      year: "2007",
      description:
        "With Kobayashi, Matsumoto, Toner and Vidick, gave the first hardness results for computing the value of one-round games with entangled provers: approximating it to inverse-polynomial accuracy is NP-hard for a quantum verifier with two provers or a classical verifier with three. As a consequence, polynomial-size semidefinite programs cannot compute these values unless P = NP. Presented at FOCS 2008.",
    },
    {
      title: "Exponential one-way communication separation",
      year: "2006",
      description:
        "With Gavinsky, Kerenidis, Raz and de Wolf, gave an exponential separation between one-way quantum and classical communication for a partial Boolean function, a variant of Boolean Hidden Matching, where earlier separations needed a relational problem. Applied it to show extractors and bounded-storage key expansion that are secure against classical adversaries yet fail against quantum ones. Presented at STOC 2007.",
    },
  ],
  honors: [
    { year: "2000", name: "Charles B. Morrey, Jr. Prize, Department of Mathematics, UC Berkeley" },
    { year: "2002", name: "Bernard Friedman Memorial Prize, Department of Mathematics, UC Berkeley" },
    { year: "2006", name: "Prix Irène Joliot-Curie (outstanding young woman scientist), France" },
    { year: "2006", name: "Bronze Medal of the CNRS" },
    { year: "2006", name: "Alon Fellowship, Israel" },
    { year: "2007", name: "Ranked first in Europe for an ERC Starting Independent Research Grant" },
    { year: "2009", name: "Krill Prize for Excellence in Scientific Research, Wolf Foundation" },
    { year: "2009", name: "Raymond and Beverly Sackler Career Development Chair, Tel Aviv University" },
    { year: "2010", name: "Knight of the National Order of Merit, France" },
    { year: "2010", name: "Femme en Or de la Recherche, France" },
    { year: "2018", name: "Elected member, Academia Europaea (Informatics section)" },
    { year: "2022", name: "Fellow, Asia-Pacific Artificial Intelligence Association" },
    { year: "2023", name: "Julius Silver, Roslyn S. Silver, and Enid Silver Winslow Professorship, NYU" },
  ],
  publications: [
    {
      title: "Universal Quantum Computation with the Exchange Interaction (with D. P. DiVincenzo, D. Bacon, G. Burkard, K. B. Whaley)",
      year: "2000",
      venue: "Nature (DOI 10.1038/35042541)",
      url: "https://arxiv.org/abs/quant-ph/0005116",
    },
    {
      title: "Quantum Walks On Graphs (with D. Aharonov, A. Ambainis, U. Vazirani)",
      year: "2001",
      venue: "STOC 2001",
      url: "https://arxiv.org/abs/quant-ph/0012090",
    },
    {
      title: "Quantum Random Walks Hit Exponentially Faster (journal title: Discrete Quantum Walks Hit Exponentially Faster)",
      year: "2003",
      venue: "RANDOM 2003; Probability Theory and Related Fields (2005)",
      url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0205083",
    },
    {
      title: "3-Local Hamiltonian is QMA-complete (with O. Regev)",
      year: "2003",
      venue: "Quantum Information and Computation",
      url: "https://arxiv.org/abs/quant-ph/0302079",
    },
    {
      title: "The Complexity of the Local Hamiltonian Problem (with A. Kitaev, O. Regev)",
      year: "2006",
      venue: "SIAM Journal on Computing (conference version FSTTCS 2004)",
      url: "https://arxiv.org/abs/quant-ph/0406180",
    },
    {
      title: "Adiabatic Quantum Computation is Equivalent to Standard Quantum Computation (with D. Aharonov, W. van Dam, Z. Landau, S. Lloyd, O. Regev)",
      year: "2007",
      venue: "SIAM Journal on Computing (conference version FOCS 2004)",
      url: "https://arxiv.org/abs/quant-ph/0405098",
    },
    {
      title: "Exponential separations for one-way quantum communication complexity, with applications to cryptography (with D. Gavinsky, I. Kerenidis, R. Raz, R. de Wolf)",
      year: "2007",
      venue: "STOC 2007; SIAM Journal on Computing (2008)",
      url: "https://arxiv.org/abs/quant-ph/0611209",
    },
    {
      title: "Entangled games are hard to approximate (with H. Kobayashi, K. Matsumoto, B. Toner, T. Vidick)",
      year: "2008",
      venue: "FOCS 2008; SIAM Journal on Computing (2011)",
      url: "https://arxiv.org/abs/0704.2903",
    },
  ],
  legacy: [
    "The 2-local Hamiltonian theorem fixed the quantum analogue of a basic fact of classical complexity, that hardness already appears with two-variable constraints, and it did so for exactly the kind of pairwise interactions that physics supplies. Its second proof also offered a general method, analysing a strong and a weak Hamiltonian together, that the authors expected to be useful beyond this one theorem.",
    "Her quantum walk papers gave quantum walks precise definitions and theorems. The 2001 paper set out what mixing can mean for a reversible process and proved that the speedup there is at most polynomial; the 2002 paper showed an exponential gap for hitting. Taken together they separate what quantum walks cannot speed up exponentially (mixing) from what they can in special cases (hitting a chosen vertex). Her 2003 survey in Contemporary Physics gave the subject an introduction aimed at physicists and computer scientists alike.",
    "The adiabatic equivalence settled the model’s power in principle. After 2004 the open question was no longer whether the model could in principle do what circuits do, but of which Hamiltonians and which gaps make it efficient. With the 2-local result, it tied Hamiltonian complexity and adiabatic computing together.",
    "The 2007 hardness result for entangled games was followed by her own work on unique games and parallel repetition, and the wider question was settled in a far stronger form by the 2020 MIP* = RE paper of Ji, Natarajan, Vidick, Wright and Yuen.",
  ],
  misconceptions: [
    {
      myth: "Kempe’s hypercube result shows that quantum walks are exponentially faster than random walks in general.",
      fact: "Her 2001 paper with Aharonov, Ambainis and Vazirani proved the opposite for mixing: on general graphs the speedup is at most polynomial. The exponential gap in 2002 is for hitting a specific vertex, the opposite corner of the hypercube, from a known start, using the symmetry of the cube and the Grover coin.",
    },
    {
      myth: "Hamiltonians with only two-body interactions are simple enough that their ground energy is easy to estimate.",
      fact: "Kempe, Kitaev and Regev proved in 2004 that the 2-local Hamiltonian problem is QMA-complete, so it is as hard as any problem with efficiently checkable quantum proofs. Only the 1-local case, where each qubit can be optimised separately, is known to be easy.",
    },
    {
      myth: "Proving that adiabatic computation equals the circuit model means adiabatic machines can solve hard optimisation problems quickly.",
      fact: "The 2004 equivalence uses specially built Hamiltonians for which the simulation of circuits is efficient. It says nothing about the gap of a hard optimisation problem encoded directly, which may close exponentially fast and make the adiabatic run exponentially slow.",
    },
  ],
  faq: [
    {
      q: "What is Julia Kempe best known for in quantum computing?",
      a: "Mostly for quantum complexity results. With Alexei Kitaev and Oded Regev she proved in 2004 that the 2-local Hamiltonian problem is QMA-complete, after proving the 3-local case with Regev in 2003. With five coauthors she showed in 2004 that adiabatic quantum computation is equivalent to the circuit model. She is also known for early work on quantum walks, including what her 2002 paper calls the first exponential quantum-classical gap in hitting time for a discrete walk, and for a 2003 survey of quantum random walks.",
    },
    {
      q: "What does QMA-complete mean for the local Hamiltonian problem?",
      a: "QMA is the class of problems where a yes answer can be confirmed by a quantum verifier given a quantum state as proof. A problem is QMA-complete if it is in QMA and every QMA problem can be translated into it efficiently. For the local Hamiltonian problem, the proof is a low-energy state and the verifier measures its energy. Being QMA-complete means that estimating ground energies of such Hamiltonians to the required accuracy is believed to be hard even for quantum computers in the worst case.",
    },
    {
      q: "How much faster is the quantum walk on the hypercube?",
      a: "According to Kempe’s 2002 paper, a classical random walk needs at least 2^(n−1) expected steps to go from one corner of the n-bit hypercube to the opposite one. The discrete quantum walk with the Grover coin, measured once after T = (π/2)n steps, is at the opposite corner with probability 1 − O(log³n / n). For n = 20 that is about 32 steps against at least 524,288. The comparison is for a fixed start and target on a symmetric graph, not for general search.",
    },
    {
      q: "Where has Julia Kempe worked?",
      a: "According to her CV, she held postdoctoral posts at UC Berkeley and MSRI, became a CNRS researcher at Université Paris-Sud in 2001 and Directeur de Recherche at IRIF in 2010, and taught at Tel Aviv University from 2007 to 2014. She was a quantitative researcher in finance from 2011 to 2019. At NYU she directed the Center for Data Science from 2018 to 2023 and became Silver Professor in 2023. She worked at Meta FAIR Paris from 2024 to 2026 and joined AmiLabs in 2026.",
    },
    {
      q: "What did Kempe and Nielsen prove about separable states?",
      a: "In a 2001 Physical Review Letters paper, M. A. Nielsen and Julia Kempe proved that for any separable state of two systems, the eigenvalues of the joint state are majorized by the eigenvalues of each part. Informally, an unentangled state is always at least as disordered as a whole as it is in its parts. This gives a necessary test for entanglement in any dimension, though their examples show that spectra alone cannot always decide separability.",
    },
    {
      q: "What nationality is Julia Kempe?",
      a: "None of the sources we opened states her nationality, so this profile does not give one. Her NYU page says she grew up in East Germany, and her CV lists education in Austria, Australia (an exchange period), France and the United States. Her research career took place in France, Israel and the United States. The Academia Europaea page lists her main country of residence as the United States.",
    },
    {
      q: "What did the entangled games paper prove?",
      a: "Posted in 2007 with Kobayashi, Matsumoto, Toner and Vidick, it showed that approximating the winning probability of a one-round game with entangled provers to inverse-polynomial accuracy is NP-hard, both for a quantum verifier with two provers and a classical verifier with three. Before that, even the exact problem was not known to be NP-hard. It also implies that polynomial-size semidefinite programs cannot compute these values unless P = NP. Later work, MIP* = RE in 2020, showed the general problem is undecidable.",
    },
    {
      q: "Is Julia Kempe still working on quantum computing?",
      a: "Her NYU home page lists her current research interests as representation learning, world modelling, latent reasoning, machine learning theory, deep learning, AI safety and robustness, and machine learning for science. Her CV lists her as Director of Research at AmiLabs from June 2026 and as an area chair for NeurIPS 2026.",
    },
  ],
  related: [
    { label: "QMA (Quantum Merlin-Arthur)", href: "/dictionary/qma" },
    { label: "Quantum complexity theory", href: "/learn/quantum-complexity-theory" },
    { label: "Adiabatic quantum computation", href: "/algorithms/adiabatic-quantum-computation" },
    { label: "Adiabatic quantum computing lesson", href: "/learn/adiabatic-quantum-computing" },
    { label: "Quantum walk", href: "/dictionary/quantum-walk" },
    { label: "Quantum walks explained", href: "/learn/quantum-walks-explained" },
    { label: "Quantum walk search", href: "/algorithms/quantum-walk-search" },
    { label: "Bell states and the CHSH test", href: "/learn/bell-states-and-the-chsh-test" },
    { label: "Spin qubit", href: "/dictionary/spin-qubit" },
    { label: "Hamiltonian", href: "/dictionary/hamiltonian" },
  ],
  relatedPeople: ["oded-regev", "alexei-kitaev", "dorit-aharonov", "andris-ambainis", "umesh-vazirani", "thomas-vidick"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Julia Kempe, personal home page at NYU Courant",
      url: "https://cims.nyu.edu/~kempe/",
      note: "Current titles (Silver Professor, on leave; Director of Research at AmiLabs), past roles at Meta FAIR, Renaissance Technologies, Tel Aviv University and CNRS, upbringing in East Germany and the Mathematical Olympiad story, current research interests and dated awards list.",
    },
    {
      title: "Julia Kempe, curriculum vitae (PDF, NYU)",
      url: "https://cims.nyu.edu/~kempe/pdf/cv.pdf",
      note: "Education with dates, advisors and thesis titles; dated employment history from 2001 to 2026; full honours list from 1990 to 2023; program and steering committee roles; quantum publication list with venues; US patent 7,184,555. No birth date, birthplace or nationality is given.",
    },
    {
      title: "Academia Europaea member page: Julia Kempe",
      url: "https://www.ae-info.org/ae/User/Kempe_Julia",
      note: "Election in 2018 to the Informatics section, career summary including Berkeley teaching and research assistant years, fields of scholarship, prize list, and country of residence (United States); nationality not stated.",
    },
    {
      title: "arXiv quant-ph/0406180: The Complexity of the Local Hamiltonian Problem (Kempe, Kitaev, Regev)",
      url: "https://arxiv.org/abs/quant-ph/0406180",
      note: "Authors, submission date (24 June 2004), and abstract: 2-local Hamiltonian is QMA-complete with two proofs, perturbation-theory technique, 1-local in P, and 2-local adiabatic computation equivalent to standard quantum computation.",
    },
    {
      title: "arXiv quant-ph/0302079: 3-Local Hamiltonian is QMA-complete (Kempe, Regev)",
      url: "https://arxiv.org/abs/quant-ph/0302079",
      note: "Authors, submission date (10 February 2003) and abstract stating that the result builds on Kitaev’s proof that the 5-local Hamiltonian problem is QMA-complete.",
    },
    {
      title: "arXiv quant-ph/0405098: Adiabatic Quantum Computation is Equivalent to Standard Quantum Computation",
      url: "https://arxiv.org/abs/quant-ph/0405098",
      note: "Six authors, submission date (18 May 2004), and abstract: polynomial equivalence of the adiabatic and circuit models, two-dimensional nearest-neighbour setting, and the restatement of algorithm questions as spectral-gap questions.",
    },
    {
      title: "arXiv quant-ph/0205083 (HTML version): Quantum Random Walks Hit Exponentially Faster (Kempe)",
      url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0205083",
      note: "Full text of the 2002 preprint: Grover coin entries, classical hitting time of at least 2^(n−1), definitions of one-shot and concurrent hitting time, and Theorem 1 with T = (π/2)n and success probability 1 − O(log³n / n). Submission date 14 May 2002 checked on the arXiv abstract page.",
    },
    {
      title: "arXiv quant-ph/0012090: Quantum Walks On Graphs (Aharonov, Ambainis, Kempe, Vazirani)",
      url: "https://arxiv.org/abs/quant-ph/0012090",
      note: "Submission date (18 December 2000) and abstract: no stationary distribution for unitary walks, mixing, filling and dispersion times, almost quadratic speedup on the cycle, and at most polynomial speedup on general graphs.",
    },
    {
      title: "arXiv quant-ph/0005116: Universal Quantum Computation with the Exchange Interaction",
      url: "https://arxiv.org/abs/quant-ph/0005116",
      note: "Authors, submission date (26 May 2000), Nature DOI, and abstract: Heisenberg Hamiltonian J(t) S_i·S_j, exchange-only universality, overhead of about three times the qubits and ten times the two-qubit operations.",
    },
    {
      title: "arXiv quant-ph/0011117: Separable states are more disordered globally than locally (Nielsen, Kempe)",
      url: "https://arxiv.org/abs/quant-ph/0011117",
      note: "Submission date (30 November 2000), Physical Review Letters DOI, and abstract: majorization criterion for separable states, its insufficiency, and entangled states near the maximally mixed state.",
    },
    {
      title: "arXiv 0704.2903: Entangled games are hard to approximate",
      url: "https://arxiv.org/abs/0704.2903",
      note: "Five authors, submission date (23 April 2007), and abstract: NP-hardness of approximating entangled game values for two and three provers, proof method, and the consequence for semidefinite programming.",
    },
    {
      title: "arXiv quant-ph/0611209: Exponential separations for one-way quantum communication complexity, with applications to cryptography",
      url: "https://arxiv.org/abs/quant-ph/0611209",
      note: "Five authors, submission date (20 November 2006), and abstract: separation for a partial Boolean function based on Boolean Hidden Matching, KKL inequality, and the extractor, privacy amplification and bounded-storage applications.",
    },
    {
      title: "arXiv 2001.04383: MIP* = RE (Ji, Natarajan, Vidick, Wright, Yuen)",
      url: "https://arxiv.org/abs/2001.04383",
      note: "Submission date (14 January 2020), version 4 date (19 October 2026), and abstract: MIP* equals RE, undecidability of the entangled value of nonlocal games, Tsirelson’s problem and the authors’ statement on Connes’ embedding conjecture.",
    },
  ],
};
