import type { Person } from "../people";

export const person: Person = {
  slug: "andrew-childs",
  name: "Andrew Childs",
  nationality: "Not stated in the sources we checked",
  field: "Theoretical computer science and physics: quantum algorithms, quantum walks, Hamiltonian simulation",
  affiliations: [
    "California Institute of Technology (BS in physics)",
    "Massachusetts Institute of Technology (PhD in physics, 2004)",
    "Caltech Institute for Quantum Information (DuBridge Postdoctoral Scholar, 2004–2007)",
    "University of Waterloo, Department of Combinatorics & Optimization and Institute for Quantum Computing (faculty, 2007–2014)",
    "University of Maryland, Department of Computer Science and Institute for Advanced Computer Studies (from 2014; professor from 2017)",
    "Joint Center for Quantum Information and Computer Science, QuICS (co-director 2014–2024, now fellow)",
    "NSF Quantum Leap Challenge Institute for Robust Quantum Simulation, RQS (director from 2021)",
  ],
  era: "modern",
  shortBio:
    "University of Maryland computer scientist who showed a quantum walk can give an exponential speedup and who reshaped how quantum computers simulate physics.",
  whyTheyMatter:
    "Andrew Childs works on a basic question: what can quantum systems compute that ordinary computers cannot? As an MIT graduate student he co-authored the 2002 glued-trees paper, the first proof that a continuous-time quantum walk can solve a problem exponentially faster than any classical algorithm, using an idea unrelated to the quantum Fourier transform behind Shor’s algorithm. He later showed that quantum walks are universal for quantum computation. His second body of work is Hamiltonian simulation, the task Feynman proposed quantum computers for. Linear combinations of unitaries, the truncated Taylor series method and a general theory of Trotter error, all with collaborators, changed how researchers estimate the cost of simulating physics on future quantum machines.",
  life: [
    { year: "1996", event: "Enters Caltech as a freshman and majors in physics. As an undergraduate he does a summer research project with John Preskill and Joe Renes and spends summers at IBM Research working with Isaac Chuang on NMR quantum computing." },
    { year: "2001", event: "On 9 August, with Edward Farhi and John Preskill, posts “Robustness of adiabatic quantum computation”, a study of how adiabatic algorithms cope with control errors and decoherence." },
    { year: "2002", event: "On 24 September, with Richard Cleve, Enrico Deotto, Edward Farhi, Sam Gutmann and Daniel Spielman, posts “Exponential algorithmic speedup by quantum walk”, the glued-trees paper." },
    { year: "2003", event: "On 6 June, with Jeffrey Goldstone, posts “Spatial search by quantum walk”, which finds when a walk can search a d-dimensional lattice in about √N time." },
    { year: "2004", event: "Receives a PhD in physics from MIT, supervised by Edward Farhi, with a thesis titled “Quantum Information Processing in Continuous Time”. Becomes a DuBridge Postdoctoral Scholar at Caltech’s Institute for Quantum Information." },
    { year: "2007", event: "Finishes his Caltech postdoc and joins the University of Waterloo faculty in the Department of Combinatorics & Optimization and the Institute for Quantum Computing." },
    { year: "2008", event: "On 12 June, posts the single-author paper “Universal computation by quantum walk”, showing that any quantum computation can be encoded in a graph and run as a walk." },
    { year: "2012", event: "On 27 February, with Nathan Wiebe, posts “Hamiltonian simulation using linear combinations of unitary operations”, published the same year in Quantum Information and Computation." },
    { year: "2014", event: "Joins the University of Maryland as an associate professor of computer science with a joint appointment in UMIACS, and becomes co-director of QuICS with NIST’s Jacob Taylor. On 15 December, with Berry, Cleve, Kothari and Somma, posts the truncated Taylor series simulation method." },
    { year: "2015", event: "The truncated Taylor series paper appears in Physical Review Letters 114, 090502. He serves on the steering committee of the QIP conference from 2015 to 2018." },
    { year: "2017", event: "Becomes a full professor at Maryland, with a joint appointment in physics. On 29 November, with Maslov, Nam, Ross and Su, posts “Toward the first quantum simulation with quantum speedup”." },
    { year: "2019", event: "On 18 December, with Yuan Su, Minh Tran, Nathan Wiebe and Shuchen Zhu, posts the paper later published in Physical Review X as “Theory of Trotter Error with Commutator Scaling”." },
    { year: "2020", event: "Chairs the programme committee of QIP, the main annual conference on quantum information processing." },
    { year: "2021", event: "Leads the successful bid for the NSF Quantum Leap Challenge Institute for Robust Quantum Simulation, founded with a $25 million grant, and becomes its director." },
    { year: "2024", event: "Receives the University of Maryland’s Kirwan Faculty Research and Scholarship Prize, presented on 18 September, and ends ten years as QuICS co-director." },
    { year: "2026", event: "The Washington Academy of Sciences announces on 14 April that he will receive its Excellence in Research Award in Computer Science, to be presented on 7 May in Arlington, Virginia." },
  ],
  story: [
    {
      heading: "Caltech, Preskill and a first look at real qubits",
      paras: [
        "Childs told the Caltech Heritage Project in a January 2022 interview that he arrived at Caltech as a freshman in about 1996 and majored in physics. After his sophomore year Childs did a summer undergraduate research project with Preskill and Joe Renes. No source we opened gives the year of his Caltech bachelor’s degree, so it is left out here.",
        "He also spent summers at IBM Research working with Isaac Chuang on nuclear magnetic resonance (NMR) quantum computing. In NMR experiments the qubits are nuclear spins inside molecules dissolved in a liquid. A strong magnet splits each spin’s two energy levels, and radio-frequency pulses rotate the spins to perform gates.",
        "Childs said in the interview that it was already clear at the time that NMR was not a scalable path to quantum computers. The reason is easy to state. The molecules start in a thermal mixture, and the part of the signal that behaves like a clean quantum state shrinks quickly as more spins are added, so each extra qubit costs more signal than it is worth. What NMR did offer him was hands-on contact with a device that actually ran quantum logic, and a sense of how such a machine is controlled.",
      ],
    },
    {
      heading: "MIT with Edward Farhi: adiabatic computing and continuous time",
      paras: [
        "Childs began a physics PhD at MIT around 2000 under Edward Farhi, the particle theorist who had moved into quantum algorithms. His thesis committee was Farhi, Jeffrey Goldstone and Leonid Levitov, and the thesis was titled “Quantum Information Processing in Continuous Time”. MIT awarded the doctorate in 2004, according to the Simons Institute biography and the 2014 Maryland announcement.",
        "Farhi and collaborators had proposed adiabatic quantum computation shortly before. The computer starts in the easy-to-prepare lowest-energy state of a simple Hamiltonian, and the Hamiltonian is changed slowly into one whose lowest-energy state encodes the answer. If the change is slow compared with the energy gap between the lowest state and the next one, the system stays in the lowest state throughout.",
        "Childs said in the 2022 interview that Farhi and Preskill suspected this way of computing might be naturally resistant to errors, and that Farhi asked him to join the project, mainly to run numerical simulations. The resulting paper with Farhi and Preskill, posted on 9 August 2001, studied two error types: unitary control errors, where the Hamiltonian is not quite the one intended, and decoherence from contact with an environment. Childs also built a model of the computer coupled to a cold bath. The intuition is that if the bath is cold compared with the energy gap, it rarely has enough energy to kick the system out of its lowest state.",
        "Looking back two decades later, Childs called the robustness the paper demonstrated somewhat limited and said that how robust adiabatic computation really is remains an open question. That frank assessment matters, because adiabatic ideas later fed into quantum annealing hardware, where claims of natural noise protection are common. The 2001 paper shows a mechanism; it does not show that large adiabatic computations can run without error correction.",
      ],
    },
    {
      heading: "Postdoc, Waterloo and the move to Maryland",
      paras: [
        "After MIT, Childs returned to Caltech as a DuBridge Postdoctoral Scholar at the Institute for Quantum Information from 2004 to 2007.",
        "In 2007 he joined the University of Waterloo in Canada, as a faculty member in the Department of Combinatorics & Optimization and the Institute for Quantum Computing. He remarked in the interview that he was in a mathematics department at Waterloo, an unusual home for someone trained as a physicist, but a natural one for a field where results are theorems about algorithms. By 2014 he was an associate professor there and a senior fellow of the Canadian Institute for Advanced Research, as the 2014 Maryland announcement records.",
        "That move came in 2014. A University of Maryland announcement dated 20 November 2014 reported that Childs had joined as an associate professor of computer science with a joint appointment in the Institute for Advanced Computer Studies (UMIACS), and as co-director of the new Joint Center for Quantum Information and Computer Science (QuICS), a partnership between Maryland and the National Institute of Standards and Technology (NIST). The NSA Research Directorate supports and takes part in the centre. His co-director was Jacob Taylor, a NIST scientist and fellow of the Joint Quantum Institute.",
        "Maryland’s 2024 prize announcement says he became a full professor in 2017, with a joint appointment in physics. In the 2022 interview he also listed affiliate appointments in physics and in the applied mathematics graduate programme. His Maryland home page lists his research topics as quantum simulation, quantum query complexity, quantum walk and quantum algorithms for algebraic problems, and in the autumn of 2026 he is teaching the graduate course on quantum information processing, CMSC 657.",
      ],
    },
    {
      heading: "Building research institutions: QuICS and RQS",
      paras: [
        "Childs co-directed QuICS from its founding in 2014 until 2024. A Maryland computer science news story from April 2026 says the centre grew under his leadership to nearly 100 researchers. QuICS brings together computer scientists, physicists and mathematicians from the university and NIST, and its fellows include NIST staff such as Yi-Kai Liu and Carl Miller, the latter now a co-director.",
        "In 2021 he led the successful proposal for an NSF Quantum Leap Challenge Institute, the Robust Quantum Simulation institute (RQS), which was founded with a $25 million grant and is headquartered at Maryland. According to the April 2026 story, RQS is a collaboration of five universities led by Maryland, with 35 principal investigators and about $5 million in annual funding.",
        "Asked in the 2022 interview what “robust” means in the institute’s name, Childs said the goal is quantum simulators that behave well. He described two parts. The first is checking that a simulation’s answer is right, which is hard because a quantum simulator is interesting precisely when no classical computer can reproduce its output. The second is controlling noise and errors in general. Both are practical versions of questions his theoretical work asks: how big an error does a given simulation method make, and how can it be bounded?",
        "He also served as interim director of UMIACS. The April 2026 story lists him in that role; the UMIACS people page, checked in December 2026, describes it as a role he held previously. No source we opened gives the start or end date, so the profile does not give one.",
        "In the 2022 interview he declined to predict when fault-tolerant quantum computers will arrive. He said current devices are good proofs of concept, that progress mostly needs better hardware with low noise and strong control, and that counting qubits alone says little without knowing gate quality and circuit depth. On the theory side he pointed to cheaper fault-tolerant protocols as a way to reduce overhead.",
      ],
    },
    {
      heading: "What a continuous-time quantum walk is",
      paras: [
        "A classical random walk on a graph is a particle that hops along edges at random. In the continuous-time version, the particle leaves each vertex at a fixed rate and jumps to a randomly chosen neighbour. Probability spreads out like heat: smoothly, never overshooting, and settling towards an even spread.",
        "A continuous-time quantum walk, the kind studied in Farhi’s group and in Childs’s thesis, replaces probabilities with complex amplitudes. The graph becomes a Hamiltonian: H = γA, where A is the adjacency matrix (A has a 1 in row u, column v whenever u and v are joined by an edge) and γ sets the hopping strength. The state then evolves by the Schrödinger equation. There is no coin and no randomness until the final measurement.",
        "Two features make the quantum version behave differently. First, amplitudes can cancel. If two paths lead to the same vertex with opposite signs, that vertex receives nothing, while another vertex can receive the sum. Second, the evolution is reversible: a quantum walk does not settle down to equilibrium, it oscillates. These features let a quantum walk cross some graphs far faster than diffusion would, and the smallest example, worked below, already shows the difference.",
      ],
      worked: {
        title: "Two vertices, one edge: classical diffusion against a quantum walk",
        steps: [
          "Take vertices L and R joined by an edge, and set the hopping strength γ = 1. The walker starts on L.",
          "Classical walk: probability flows from L to R at rate 1 and back at rate 1, so dpR/dt = pL − pR. With pL + pR = 1 the solution is pR(t) = (1 − e^(−2t))/2.",
          "At t = π/2 ≈ 1.571, pR = (1 − e^(−3.142))/2 = (1 − 0.043)/2 ≈ 0.478. As t grows, pR approaches 0.5 and never exceeds it.",
          "Quantum walk: H = [[0, 1], [1, 0]]. Applying e^(−iHt) to the state |L⟩ gives cos(t)|L⟩ − i sin(t)|R⟩, so the probability of finding the walker on R is sin²(t).",
          "At t = π/4 ≈ 0.785 the probability is sin²(45°) = 0.5. At t = π/2 it is sin²(90°) = 1: the walker is on R with certainty.",
          "At t = π the probability is back to 0. The quantum walk oscillates for ever instead of settling, which is why quantum walk algorithms must choose their stopping time carefully, often at random from a range.",
        ],
      },
    },
    {
      heading: "The glued trees: an exponential speedup from a walk",
      paras: [
        "In September 2002 Childs, Richard Cleve, Enrico Deotto, Edward Farhi, Sam Gutmann and Daniel Spielman posted “Exponential algorithmic speedup by quantum walk”. They built a black-box problem that a continuous-time quantum walk solves exponentially faster than any classical algorithm, using, in the abstract’s words, a different technique from earlier quantum algorithms based on quantum Fourier transforms.",
        "The graph is made from two perfect binary trees of height n. Each tree has a single root and 2ⁿ leaves. The left root is called ENTRANCE and the right root EXIT. The leaves of the two trees are then joined by a random cycle that alternates sides: a random left leaf is joined to a random right leaf, that to a random remaining left leaf, and so on, until every leaf has two neighbours in the other tree. The task is to start at ENTRANCE and find the name of EXIT.",
        "Vertices are not given as positions on a picture. Each has a random name of 2n bits, far more bits than needed, so a name says nothing about where the vertex sits. The only way to learn about the graph is to ask an oracle: give it a vertex name and it returns the names of the neighbours. (For the quantum algorithm, the paper gives the edges a consistent colouring so that the oracle can be queried by name and colour.)",
        "The key to the quantum algorithm is symmetry. Group the vertices into columns by their distance from ENTRANCE. Within a column, every vertex looks the same to the walk, so if the walk starts at ENTRANCE, its state stays an even superposition over each column. The walk on billions of vertices behaves exactly like a walk on a short line of 2n + 2 sites, one per column. A walk on a line of length about 2n crosses it in time roughly proportional to n, not to the number of vertices.",
        "The paper proves a careful version: running the walk for a time chosen at random up to n⁴/(2ε) and then measuring finds EXIT with probability greater than (1 − ε)/(2n) for large n, and repeating a polynomial number of times makes success very likely. These bounds are loose on purpose; they are what can be proved, not what a simulation would show.",
      ],
      worked: {
        title: "Shrinking the glued trees to a line (n = 3)",
        steps: [
          "With n = 3 the column sizes from ENTRANCE to EXIT are 1, 2, 4, 8, 8, 4, 2, 1. That is 2n + 2 = 8 columns and 30 vertices.",
          "Let |col j⟩ be the even superposition over column j. Inside a tree, each vertex in column 1 has two children in column 2, so there are 4 edges between them. The adjacency matrix connects the two column states with strength 4/√(2 × 4) = 4/√8 = √2.",
          "The same calculation for any tree step j to j + 1 gives 2^(j+1)/√(2^j × 2^(j+1)) = √2.",
          "In the middle, each of the 8 leaves in column 3 has two neighbours among the 8 leaves in column 4, giving 16 edges. The strength is 16/√(8 × 8) = 2.",
          "Multiply by the paper’s hopping strength γ = 1/√2. Tree steps become 1 and the middle step becomes √2. The 30-vertex walk is now a walk on a line of 8 sites with hops 1, 1, 1, √2, 1, 1, 1.",
          "For n = 30 the same reduction turns 4,294,967,294 vertices into a line of only 62 sites. The quantum walk only has to cross 62 sites; the classical walker, as the next section shows, has no such shortcut.",
        ],
      },
    },
    {
      heading: "Why classical algorithms get lost, and what the result did not show",
      paras: [
        "A classical algorithm can also start at ENTRANCE and follow edges, and the left tree causes no trouble: moving away from the root is easy because each vertex has one parent and two children. The trouble starts in the middle. Once the walker reaches the random cycle, every vertex has three neighbours that look alike, the random names give no hint of direction, and the right tree pulls a random walker back towards the middle, since two of every three edges lead there. The walker wanders among exponentially many vertices near the centre.",
        "The paper turns this picture into a theorem: any classical algorithm that makes at most 2^(n/6) queries to the oracle finds EXIT with probability at most 4 × 2^(−n/6). The proof covers clever algorithms as well as random walks, including those that remember every name they have seen. The exponent n/6 is not meant to be tight; what matters is that the bound is exponential in n while the quantum walk needs only a polynomial number of queries.",
        "The result has clear limits. It is an oracle separation: the speedup is proved relative to a black box that hides the graph’s structure behind random names. It does not show that quantum walks speed up a natural problem whose input is written out in full, and it says nothing about NP-complete problems. The glued-trees graph is built so that its symmetry is perfect, and real graphs rarely have that kind of structure. The algorithm also does not find a path from ENTRANCE to EXIT, only the name of EXIT.",
      ],
      table: {
        caption: "Glued trees of height n: size of the graph, the paper’s classical lower bound, and its quantum time bound (with ε = 1/2, so the time cap is n⁴ and each run succeeds with probability above 1/(4n))",
        head: ["Height n", "Columns (2n + 2)", "Vertices (2^(n+2) − 2)", "Classical queries allowed, 2^(n/6)", "Classical success at most 4 × 2^(−n/6)", "Quantum walk time cap n⁴", "Quantum success per run above"],
        rows: [
          ["30", "62", "about 4.3 × 10⁹", "32", "0.125", "810,000", "0.0083"],
          ["60", "122", "about 4.6 × 10¹⁸", "1,024", "0.0039", "1.30 × 10⁷", "0.0042"],
          ["120", "242", "about 5.3 × 10³⁶", "1,048,576", "3.8 × 10⁻⁶", "2.07 × 10⁸", "0.0021"],
        ],
      },
    },
    {
      heading: "Spatial search: when geometry matters",
      paras: [
        "Grover’s algorithm finds one marked item among N in about √N steps, but it assumes the computer can reach any item in a single step. Childs said in the 2022 interview that his work on the alternative came out of a talk by Scott Aaronson in Farhi’s seminar series, about Aaronson’s paper with Andris Ambainis on spatial search. Suppose the items sit at the sites of a grid and the search can only move between neighbouring sites. Then, as Childs put it, the geometry matters.",
        "Childs and Jeffrey Goldstone answered the question for continuous-time quantum walks in a paper posted on 6 June 2003 and later published in Physical Review A. Their algorithm runs a quantum walk on the lattice with an extra energy term that lowers the energy of the marked site. Tuned correctly, the walk’s energy levels make the state rotate from an even spread over all sites into the marked site, much as Grover’s algorithm does.",
        "The abstract states the results by dimension. On a d-dimensional periodic lattice, the walk achieves the full √N speedup when d is greater than 4. In exactly four dimensions it takes time of order √N times a power of log N. Below four dimensions the algorithm does not give a substantial speedup. The work became part of his thesis.",
        "A simple count shows why low dimensions are hard. On a two-dimensional grid of 1,000 by 1,000 sites, N is one million and √N is 1,000, but two sites can be up to 1,000 steps apart on a periodic grid. Merely travelling to the target already costs as much as Grover’s whole budget, so there is no room for the gradual build-up of amplitude that search needs. In five dimensions the same million sites fit in a cube of side 16, where the farthest site is only 40 steps away, leaving plenty of room.",
      ],
      table: {
        caption: "About one million sites on a periodic lattice: side length, farthest distance, Grover’s √N budget and the 2003 result for that dimension",
        head: ["Dimension d", "Side length L", "Sites N = L^d", "√N", "Farthest site d × L/2", "Childs–Goldstone walk"],
        rows: [
          ["2", "1,000", "1,000,000", "1,000", "1,000", "No substantial speedup"],
          ["3", "100", "1,000,000", "1,000", "150", "No substantial speedup"],
          ["4", "32", "1,048,576", "1,024", "64", "√N times a power of log N"],
          ["5", "16", "1,048,576", "1,024", "40", "Full √N speedup"],
        ],
      },
    },
    {
      heading: "Quantum walk as a universal computer",
      paras: [
        "In June 2008 Childs posted a single-author paper, “Universal computation by quantum walk”, later published in Physical Review Letters. It starts from an old result of Richard Feynman: any quantum computation can be carried out by letting a suitable time-independent Hamiltonian act for some time. Feynman’s Hamiltonians, however, have carefully chosen entries. Childs asked whether the same is true if the Hamiltonian is only the adjacency matrix of a graph whose vertices have few neighbours, with every entry 0 or 1. The answer is yes.",
        "The construction works like a set of railway lines. A wave packet moving along a long path of vertices behaves like a particle travelling down a wire, with a definite momentum. Where the wire meets a small attached graph, a gadget, the packet scatters: part of it is reflected, part is transmitted, and its phase changes by an amount that depends on the gadget’s shape and on the momentum. By choosing gadgets and a fixed momentum, scattering can perform specific quantum gates. A qubit is encoded by which of two wires the packet is on, and a circuit becomes a network of wires and gadgets laid out in sequence.",
        "In the abstract’s summary, quantum walk can be regarded as a universal computational primitive, with any quantum computation encoded entirely in the structure of an underlying graph. Two consequences follow. First, a quantum computer built to do nothing but run quantum walks on suitable graphs could in principle run any quantum algorithm. Second, simulating quantum walks in general is as hard as simulating quantum computers, so there is no hope of a fast classical method for all walks.",
        "The limits are those of any universality proof. The graphs for many-qubit computations have a vast number of vertices, though each is described by a short rule, and the scattering only works for wave packets of a chosen momentum, which must be prepared well. The paper shows what is possible in principle; it is not a proposal for a practical architecture.",
      ],
    },
    {
      heading: "Hamiltonian simulation and product formulas",
      paras: [
        "Feynman proposed quantum computers because simulating quantum physics seems to need exponential resources on ordinary computers. Hamiltonian simulation is the precise version of that task. Given a Hamiltonian H, usually a sum of simple terms H = H₁ + H₂ + … + H_L, and a time t, build a circuit that applies e^(−iHt) to any input state, with error at most ε.",
        "Each term alone is usually easy. A term such as Z⊗Z, acting on two neighbouring spins, takes a couple of CNOT gates and one rotation. The difficulty is that the terms do not commute, so e^(−i(A+B)t) is not equal to e^(−iAt)e^(−iBt). The oldest fix, the Lie–Trotter product formula, chops the time into r short steps and alternates: apply e^(−iAt/r), then e^(−iBt/r), and repeat r times. As r grows, the product approaches the true evolution.",
        "How many steps are needed? The error in one short step comes from the commutator [A, B] = AB − BA, which measures how badly the terms fail to commute. To leading order, a first-order formula over total time t with r steps has error about t² × ‖[A, B]‖/(2r), where ‖·‖ is the operator norm, the largest factor by which the operator can stretch a state. Higher-order formulas, due to Suzuki, use cleverer orderings to cancel more of the error, at the cost of more exponentials per step.",
      ],
      worked: {
        title: "How many Trotter steps for a two-spin model?",
        steps: [
          "Take two qubits with H = A + B, where A = Z⊗Z (an Ising coupling) and B = h X⊗I (a transverse field of strength h on the first spin). Target: total time t = 10 and error ε = 0.001.",
          "Commutator: [Z⊗Z, X⊗I] = (ZX − XZ)⊗Z = 2iY⊗Z, since ZX = iY. So [A, B] = 2ih Y⊗Z, whose norm is 2h.",
          "Leading-order first-order error: t² × 2h/(2r) = 100h/r. Setting this equal to 0.001 gives r = 100,000 × h.",
          "With h = 1: r = 100,000 steps. With h = 0.1: r = 10,000. With h = 0.01: r = 1,000.",
          "If h = 0 the two terms commute and one step is exact. The cost scales with the commutator, not with the sizes of A and B, which stay of order 1 throughout.",
          "Each step needs about one ZZ rotation (two CNOTs and one Z rotation) and one X rotation. So the h = 0.1 case needs about 20,000 CNOTs: cheap for two qubits, but this count multiplies quickly in a chain of 50 spins.",
        ],
      },
    },
    {
      heading: "Linear combinations of unitaries and the truncated Taylor series",
      paras: [
        "Product formulas have one stubborn weakness. To make the error ε ten times smaller, the number of steps grows by a fixed power of 10, so very high precision becomes expensive. In February 2012 Childs and Nathan Wiebe proposed a different approach in “Hamiltonian simulation using linear combinations of unitary operations”, published in Quantum Information and Computation. Instead of multiplying unitary operations, the method adds them.",
        "The idea, now called LCU, needs an ancilla register. To apply an operator M = a₀V₀ + a₁V₁ + … with positive weights a_i and unitaries V_i, prepare the ancilla in a state whose squared amplitudes are a_i/s, where s is the sum of the weights. Then apply V_i to the main register controlled on the ancilla being |i⟩, and undo the ancilla preparation. If the ancilla is then found in its starting state, the main register has been acted on by M/s. The method succeeds with amplitude 1/s, and a technique called oblivious amplitude amplification can raise that to certainty without knowing the input state.",
        "In December 2014 Dominic Berry, Childs, Richard Cleve, Robin Kothari and Rolando Somma used this to build a simple method, published in Physical Review Letters in 2015. The time evolution e^(−iHt) is a power series: 1 − iHt + (−iHt)²/2! + … . Split the time into short segments, truncate the series after K terms, and write each term as a weighted sum of products of the simple unitaries that make up H. LCU then applies the truncated series directly. The abstract states that the cost depends only logarithmically on 1/ε, which the authors describe as optimal.",
        "LCU is now a standard building block in quantum algorithms, including later methods for linear systems and the quantum singular value transformation. The April 2026 Washington Academy of Sciences citation named linear combinations of unitaries among his fundamental contributions.",
      ],
      worked: {
        title: "Terms needed in the truncated Taylor series, and why one round of amplification can suffice",
        steps: [
          "Choose segments short enough that ‖H‖ × (segment time) = ln 2 ≈ 0.693. The error from cutting the series after the K-th power is dominated by the first omitted term, (ln 2)^(K+1)/(K+1)!.",
          "For ε = 10⁻³: K = 4 gives 0.693⁵/120 ≈ 1.3 × 10⁻³, just too big; K = 5 gives 0.693⁶/720 ≈ 1.5 × 10⁻⁴. So 5 terms suffice.",
          "Continuing the same check: ε = 10⁻⁶ needs K = 8, ε = 10⁻⁹ needs K = 10, and ε = 10⁻¹² needs K = 13. Each thousand-fold gain in precision costs only two or three extra terms.",
          "Sum of the weights in one segment: 1 + 0.693 + 0.693²/2! + … = e^0.693 = 2 (the full series; the truncated sum is just below 2). So s ≈ 2 and LCU succeeds with amplitude 1/s ≈ 1/2.",
          "Write the success amplitude as sin θ = 1/2, so θ = 30°. One round of amplitude amplification turns sin θ into sin 3θ = sin 90° = 1: success with near certainty.",
          "This is the reason for choosing segments with weight sum 2 in this example: each segment costs one LCU attempt plus one amplification round, and no measurement-and-retry loop is needed.",
        ],
      },
    },
    {
      heading: "Counting gates for the first useful quantum simulation",
      paras: [
        "By 2017 there were several Hamiltonian simulation algorithms with good asymptotic costs, but asymptotic costs hide constants. In November 2017 Childs, Dmitri Maslov, Yunseong Nam, Neil Ross and Yuan Su posted “Toward the first quantum simulation with quantum speedup”, later published in PNAS. They asked a concrete question: what is the smallest practical problem beyond classical computers, and what exactly would a circuit for it cost?",
        "They chose a chain of spins with the Heisenberg interaction between neighbours and a random magnetic field along z on each site, with periodic boundary conditions. Such models are studied in condensed matter physics, for example to understand how disorder stops a system from reaching thermal equilibrium. The benchmark used field strength h = 1, evolution time t equal to the number of spins n, and overall accuracy 10⁻³.",
        "The team wrote explicit circuits for three methods: product formulas (PF), the truncated Taylor series (TS) and quantum signal processing (QSP), a method developed by other researchers, and optimised them. Among methods with rigorous error guarantees, quantum signal processing came out best. If empirical error estimates were accepted, measured on smaller instances and extrapolated, higher-order product formulas did better still.",
        "The comparison with other famous applications is the headline. The simulation circuits were orders of magnitude smaller than the best circuits the authors knew of for breaking 1024-bit RSA or for simulating the FeMoco molecule, the iron-molybdenum cofactor of nitrogenase. The authors concluded that spin-system simulation is a much easier near-term target than chemistry or factoring.",
        "Two cautions apply. The counts are for an error-corrected machine: T gates are expensive in surface-code schemes, and 10⁸ to 10⁹ of them is far beyond any device of 2017. And these were the best figures known to the authors in 2017; resource estimates for factoring and chemistry have kept falling since, so the gaps in the table should be read as dated.",
      ],
      table: {
        caption: "Resource estimates from Childs, Maslov, Nam, Ross and Su (2017) for a 50-spin Heisenberg chain (t = 50, accuracy 10⁻³), and the comparison circuits they cite",
        head: ["Task and method", "Qubits", "CNOT gates (Clifford + Rz)", "T gates (Clifford + T)"],
        rows: [
          ["Spin chain, product formula, empirical error bound", "50", "about 3 × 10⁶", "about 1.8 × 10⁸"],
          ["Spin chain, segmented QSP, rigorous bound", "67", "about 1.8 × 10⁸", "about 2.4 × 10⁹"],
          ["Spin chain, truncated Taylor series", "171", "Shown only in the paper’s figures", "Shown only in the paper’s figures"],
          ["Factoring a 1024-bit number (best implementation known to the authors)", "3,132", "Not given", "about 5.7 × 10⁹"],
          ["FeMoco chemistry (best implementation known to the authors)", "111", "Not given", "about 1.0 × 10¹⁴"],
        ],
      },
    },
    {
      heading: "A theory of Trotter error",
      paras: [
        "The 2017 study left a puzzle. Product formulas, the oldest and simplest method, performed best in practice, but only when their error was estimated empirically. Their rigorous bounds were far too pessimistic. In December 2019 Childs, Yuan Su, Minh Tran, Nathan Wiebe and Shuchen Zhu posted a paper that closed much of that gap. It was published in Physical Review X in 2021 as “Theory of Trotter Error with Commutator Scaling”.",
        "Earlier analyses usually expanded the error with the Baker–Campbell–Hausdorff formula, which writes the product of two exponentials as a single exponential of a series of nested commutators. That route is hard to control at high order. The new paper instead tracks the error directly in terms of nested commutators of the summands, for product formulas of any order, and for both real-time evolution and the imaginary-time evolution used in quantum Monte Carlo. Previous commutator-based bounds had required special structure such as geometric locality.",
        "The abstract lists the systems where this gives better algorithms: electronic structure, k-local Hamiltonians, power-law interactions, clustered Hamiltonians, the transverse-field Ising model and quantum ferromagnets, with results that nearly match or beat the best previous methods. For systems with power-law interactions, local observables can be simulated at a cost independent of the system’s size, and the analysis also yields a Lieb–Robinson bound, a speed limit on how fast information spreads.",
        "The paper is candid about tightness. It reproduces known tight bounds for first- and second-order formulas, but for a higher-order formula applied to a one-dimensional Heisenberg chain with even–odd ordering it still overestimates the cost by a factor of about 5. A Maryland news story from 2024 notes that the Kirwan prize committee cited this paper together with “Nearly Optimal Lattice Simulation by Product Formulas”, published in Physical Review Letters in 2019 with Yuan Su, then his PhD student, and others.",
        "The broader effect was to bring product formulas back to the centre of practical resource estimates. They need no ancilla qubits and are easy to compile, and with commutator bounds their rigorous costs moved much closer to what experiments see. The April 2026 award announcement described the improved Trotter bounds as having challenged prevailing assumptions about simulation costs.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Exponential speedup by quantum walk (glued trees)",
      year: "2002",
      description:
        "With Cleve, Deotto, Farhi, Gutmann and Spielman, gave a black-box problem on two binary trees joined by a random cycle that a continuous-time quantum walk solves in polynomial time, and proved that any classical algorithm making at most 2^(n/6) queries succeeds with probability at most 4 × 2^(−n/6). It was the first exponential quantum speedup from a walk rather than from Fourier sampling.",
    },
    {
      title: "Spatial search by quantum walk",
      year: "2003",
      description:
        "With Jeffrey Goldstone, showed how a quantum walk with a marked site can search a d-dimensional periodic lattice of N sites. The full √N speedup holds for d greater than 4, four dimensions costs an extra power of log N, and in lower dimensions this algorithm gives no substantial speedup, a clear statement of how geometry limits quantum search.",
    },
    {
      title: "Universality of quantum walk",
      year: "2008",
      description:
        "Proved, as sole author, that a continuous-time quantum walk on a sparse graph with 0 or 1 adjacency entries can carry out any quantum computation. Qubits are encoded in which path a wave packet takes and gates are performed by scattering off small graph gadgets, making the walk a universal computational primitive.",
    },
    {
      title: "Linear combinations of unitaries",
      year: "2012",
      description:
        "With Nathan Wiebe, proposed simulating Hamiltonians by implementing weighted sums of unitary operations, using an ancilla register and postselection, rather than products of them. The method scaled better with precision than any earlier simulation technique, and LCU became a standard building block for later quantum algorithms.",
    },
    {
      title: "Truncated Taylor series simulation",
      year: "2014",
      description:
        "With Berry, Cleve, Kothari and Somma, applied a truncated Taylor series of the time evolution directly with LCU and oblivious amplitude amplification. The cost depends only logarithmically on the inverse precision, which the authors describe as optimal. Published in Physical Review Letters in 2015.",
    },
    {
      title: "Theory of Trotter error with commutator scaling",
      year: "2019",
      description:
        "With Su, Tran, Wiebe and Zhu, gave error bounds for product formulas of any order in terms of nested commutators, improving simulation algorithms for electronic structure, local and power-law Hamiltonians and spin models. Published in Physical Review X in 2021 and cited for Maryland’s 2024 Kirwan prize.",
    },
  ],
  honors: [
    { year: "2014", name: "Senior fellow of the Canadian Institute for Advanced Research (listed in Maryland’s November 2014 announcement)" },
    { year: "2024", name: "Kirwan Faculty Research and Scholarship Prize, University of Maryland" },
    { year: "2026", name: "Excellence in Research Award in Computer Science, Washington Academy of Sciences" },
  ],
  publications: [
    {
      title: "Robustness of adiabatic quantum computation (with E. Farhi and J. Preskill)",
      year: "2001",
      venue: "arXiv quant-ph/0108048; Physical Review A 65 (DOI 10.1103/PhysRevA.65.012322)",
      url: "https://arxiv.org/abs/quant-ph/0108048",
    },
    {
      title: "Exponential algorithmic speedup by quantum walk (with R. Cleve, E. Deotto, E. Farhi, S. Gutmann and D. A. Spielman)",
      year: "2002",
      venue: "arXiv quant-ph/0209131; ACM conference proceedings (DOI 10.1145/780542.780552)",
      url: "https://arxiv.org/pdf/quant-ph/0209131",
    },
    {
      title: "Spatial search by quantum walk (with J. Goldstone)",
      year: "2003",
      venue: "arXiv quant-ph/0306054; Physical Review A 70 (DOI 10.1103/PhysRevA.70.022314)",
      url: "https://arxiv.org/abs/quant-ph/0306054",
    },
    {
      title: "Universal computation by quantum walk",
      year: "2008",
      venue: "arXiv 0806.1972; Physical Review Letters 102, 180501 (DOI 10.1103/PhysRevLett.102.180501)",
      url: "https://arxiv.org/abs/0806.1972",
    },
    {
      title: "Hamiltonian simulation using linear combinations of unitary operations (with N. Wiebe)",
      year: "2012",
      venue: "Quantum Information and Computation 12, 901–924",
      url: "https://www.arxiv.org/abs/1202.5822",
    },
    {
      title: "Simulating Hamiltonian dynamics with a truncated Taylor series (with D. W. Berry, R. Cleve, R. Kothari and R. D. Somma)",
      year: "2014",
      venue: "Physical Review Letters 114, 090502 (2015)",
      url: "https://arxiv.org/abs/1412.4687.pdf",
    },
    {
      title: "Toward the first quantum simulation with quantum speedup (with D. Maslov, Y. Nam, N. J. Ross and Y. Su)",
      year: "2017",
      venue: "arXiv 1711.10980; PNAS (DOI 10.1073/pnas.1801723115)",
      url: "https://arxiv.org/pdf/1711.10980",
    },
    {
      title: "Theory of Trotter error with commutator scaling (with Y. Su, M. C. Tran, N. Wiebe and S. Zhu)",
      year: "2019",
      venue: "arXiv 1912.08854; Physical Review X 11, 011020 (2021)",
      url: "https://arxiv.org/abs/1912.08854v2",
    },
  ],
  legacy: [
    "The glued-trees paper changed what researchers looked for in quantum algorithms. Before it, the best-known exponential speedups rested on Fourier sampling of hidden periodic structure; afterwards, quantum walks became a standard design tool, and later walk-based algorithms for search, element distinctness and formula evaluation were built by many groups. Childs’s 2008 universality proof completed the picture by showing that walks are not a niche technique but a full model of quantum computation.",
    "In Hamiltonian simulation, his collaborations moved the field twice. Linear combinations of unitaries and the truncated Taylor series replaced polynomial dependence on precision with logarithmic dependence and gave other researchers a reusable tool. The 2019 theory of Trotter error then showed that the oldest method, product formulas, was much better than its rigorous bounds had suggested. Resource estimates for simulation on future fault-tolerant machines now routinely use both lines of work.",
    "His institutional work is part of the record too. Maryland reports that QuICS grew to nearly 100 researchers during his decade as co-director, and RQS, which he has led since 2021, involves 35 principal investigators at five universities. Maryland’s August 2024 prize announcement counted his other 97 papers as cited more than 15,000 times in total.",
  ],
  misconceptions: [
    {
      myth: "Quantum walks can only give the quadratic, Grover-style speedup.",
      fact: "The 2002 glued-trees paper proved an exponential separation: a quantum walk finds EXIT with polynomially many queries, while any classical algorithm limited to 2^(n/6) queries succeeds with probability at most 4 × 2^(−n/6).",
    },
    {
      myth: "The glued-trees result means quantum computers can search any large graph exponentially faster.",
      fact: "It is an oracle result for one specially built graph with perfect symmetry and random vertex names. It does not cover natural graph problems given in full, and it says nothing about NP-complete problems.",
    },
    {
      myth: "A quantum walk search always finds a target on a grid in about √N steps.",
      fact: "Childs and Goldstone found the full √N speedup only for lattices of more than four dimensions. In four dimensions there is an extra logarithmic factor, and in fewer than four their algorithm gives no substantial speedup.",
    },
    {
      myth: "Newer methods made Trotter product formulas obsolete.",
      fact: "The 2017 gate counts found higher-order product formulas cheapest when empirical error estimates were allowed, and the 2019 theory of Trotter error gave them much tighter rigorous bounds, bringing them back into practical use.",
    },
  ],
  faq: [
    {
      q: "Where does Andrew Childs work?",
      a: "He is a professor in the Department of Computer Science and the Institute for Advanced Computer Studies at the University of Maryland, where he arrived in 2014 and became a full professor in 2017 with a joint appointment in physics. He is a fellow of the Joint Center for Quantum Information and Computer Science (QuICS), which he co-directed from 2014 to 2024, and he has led the NSF Robust Quantum Simulation institute since 2021. Earlier he was on the faculty at the University of Waterloo from 2007 to 2014.",
    },
    {
      q: "What is the glued-trees problem in one paragraph?",
      a: "Take two binary trees of height n, call the left root ENTRANCE and the right root EXIT, and join their leaves by a random cycle. Give every vertex a random name, and let an oracle reveal a vertex’s neighbours. Starting from ENTRANCE, find EXIT’s name. A quantum walk crosses the graph quickly because, by symmetry, it behaves like a walk on a line of 2n + 2 sites. A classical explorer gets lost among exponentially many look-alike vertices in the middle, and the 2002 paper proves no classical algorithm can do much better.",
    },
    {
      q: "What is the difference between a continuous-time quantum walk and a classical random walk?",
      a: "A classical walker hops to random neighbours, and its probabilities spread like heat towards an even distribution. A continuous-time quantum walk instead evolves complex amplitudes under the Hamiltonian γ times the graph’s adjacency matrix. Amplitudes can cancel or reinforce, and the motion is reversible, so the walk oscillates rather than settling. On two connected vertices, a classical walker never has more than a 50 per cent chance of being on the far vertex, while a quantum walker arrives there with certainty at time π/2 when γ = 1.",
    },
    {
      q: "Why does logarithmic dependence on precision matter?",
      a: "With product formulas, making the error ten times smaller multiplies the cost by a fixed power of ten, so very precise simulations become expensive. With the truncated Taylor series method of Berry, Childs, Cleve, Kothari and Somma, the cost grows only with log(1/ε). In the worked example on this page, moving from an error of 10⁻³ to 10⁻¹² raises the number of series terms per segment only from 5 to 13. That matters for algorithms such as phase estimation, which need high precision.",
    },
    {
      q: "What problem did the 2017 resource study pick, and why?",
      a: "It picked a chain of spins with Heisenberg interactions and random fields, simulated for a time equal to the number of spins. Such models matter in condensed matter physics and need few qubits: a 50-spin chain needs 50 qubits with product formulas. The authors found circuits orders of magnitude smaller than the best known circuits for factoring a 1024-bit number or simulating the FeMoco molecule, so they argued that such spin simulations are the most plausible early useful task for a quantum computer.",
    },
    {
      q: "Has Andrew Childs won awards?",
      a: "The sources we checked list three honours. Maryland’s November 2014 announcement describes him as a senior fellow of the Canadian Institute for Advanced Research. In 2024 he received the University of Maryland’s Kirwan Faculty Research and Scholarship Prize, which cited his work on product formulas and Trotter error. In 2026 the Washington Academy of Sciences announced its Excellence in Research Award in Computer Science for him, citing quantum walks, linear combinations of unitaries, Trotter error bounds and his leadership of research collaborations.",
    },
  ],
  related: [
    { label: "Quantum walk (dictionary)", href: "/dictionary/quantum-walk" },
    { label: "Quantum walks explained", href: "/learn/quantum-walks-explained" },
    { label: "Quantum walk search", href: "/algorithms/quantum-walk-search" },
    { label: "Quantum walk lab", href: "/quantum-walk-lab" },
    { label: "Hamiltonian simulation (dictionary)", href: "/dictionary/hamiltonian-simulation" },
    { label: "Linear combination of unitaries", href: "/algorithms/linear-combination-of-unitaries" },
    { label: "Trotter–Suzuki decomposition", href: "/algorithms/trotter-suzuki-decomposition" },
    { label: "Hamiltonian simulation lab", href: "/hamiltonian-simulation-lab" },
    { label: "Quantum signal processing", href: "/algorithms/quantum-signal-processing" },
    { label: "Adiabatic quantum computation", href: "/algorithms/adiabatic-quantum-computation" },
  ],
  relatedPeople: ["edward-farhi", "jeffrey-goldstone", "sam-gutmann", "john-preskill", "isaac-chuang", "richard-feynman"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Andrew Childs, home page, University of Maryland Department of Computer Science",
      url: "https://www.cs.umd.edu/~amchilds",
      note: "Current positions, research topics, autumn 2026 teaching, editorial board of Communications in Mathematical Physics, QIP programme chair in 2020, QIP steering committee 2015–18 and QIP 2027 algorithms co-chair.",
    },
    {
      title: "Andrew Childs, UMIACS people page",
      url: "https://umiacs.umd.edu/people/amchilds",
      note: "Professor of computer science; describes the interim directorship of UMIACS as a previous role. No dates given.",
    },
    {
      title: "Andrew Childs, Simons Institute for the Theory of Computing",
      url: "https://simons.berkeley.edu/people/andrew-childs",
      note: "MIT physics doctorate in 2004, DuBridge postdoc at Caltech 2004–2007, Waterloo faculty in Combinatorics & Optimization and IQC 2007–2014, QuICS co-director 2014–2024.",
    },
    {
      title: "Andrew Childs, interview by David Zierler, Caltech Heritage Project (19 January 2022)",
      url: "https://heritageproject.caltech.edu/interviews/andrew-childs",
      note: "Caltech entry in about 1996, physics major, work with Preskill, Renes and Chuang, PhD advisor, thesis title and committee, the 2001 adiabatic robustness project, origin of the spatial search work, the meaning of robust in RQS, and his views on fault tolerance.",
    },
    {
      title: "Quantum Information Expert Andrew Childs Joins UMD as Co-Director of QuICS (University of Maryland, 20 November 2014)",
      url: "https://cmns.umd.edu/news-events/news/quantum-information-expert-andrew-childs-joins-umd-co-director-quics",
      note: "Appointment as associate professor with UMIACS joint appointment, QuICS as a UMD–NIST partnership with co-director Jacob Taylor, prior Waterloo associate professorship, 2004 MIT doctorate, CIFAR senior fellowship.",
    },
    {
      title: "Andrew Childs Awarded 2024 Kirwan Faculty Research and Scholarship Prize (University of Maryland, 7 August 2024)",
      url: "https://cmns.umd.edu/news-events/news/andrew-childs-kirwan-faculty-research-scholarship-prize",
      note: "Prize and presentation date, the two cited papers, citation count of his other 97 papers, professor from 2017 with physics joint appointment, QuICS 2014–2024, RQS director since 2021 with a $25 million NSF grant.",
    },
    {
      title: "QuICS Fellow Honored for Research That Reshaped Quantum Algorithms (UMD Computer Science, 14 April 2026)",
      url: "https://www.cs.umd.edu/node/28078",
      note: "Washington Academy of Sciences Excellence in Research Award in Computer Science and the work it cites, QuICS growth to nearly 100 researchers, RQS as five universities with 35 PIs and about $5 million a year, Caltech and MIT degrees.",
    },
    {
      title: "Robustness of adiabatic quantum computation, arXiv quant-ph/0108048",
      url: "https://arxiv.org/abs/quant-ph/0108048",
      note: "Authors, 9 August 2001 posting date, DOI, and the abstract’s claims about control errors and decoherence.",
    },
    {
      title: "Exponential algorithmic speedup by quantum walk, arXiv quant-ph/0209131 (full text)",
      url: "https://arxiv.org/pdf/quant-ph/0209131",
      note: "Glued-trees construction, column sizes, 2n-bit random names, edge colouring, γ = 1/√2, the n⁴/(2ε) time and (1 − ε)/(2n) success bound, and the classical 2^(n/6) lower bound. Posting date and DOI from the arXiv abstract page.",
    },
    {
      title: "Spatial search by quantum walk, arXiv quant-ph/0306054",
      url: "https://arxiv.org/abs/quant-ph/0306054",
      note: "Authors, 6 June 2003 posting date, DOI, and the running time in dimensions above, equal to and below four.",
    },
    {
      title: "Universal computation by quantum walk, arXiv 0806.1972",
      url: "https://arxiv.org/abs/0806.1972",
      note: "Single author, 12 June 2008 posting date, DOI, the sparse 0/1 Hamiltonian setting and gates by scattering.",
    },
    {
      title: "Hamiltonian simulation using linear combinations of unitary operations, arXiv 1202.5822",
      url: "https://www.arxiv.org/abs/1202.5822",
      note: "Authors, 27 February 2012 posting date, journal reference Quantum Information and Computation 12, 901–924 (2012), and the abstract’s claims on scaling with error.",
    },
    {
      title: "Simulating Hamiltonian dynamics with a truncated Taylor series, arXiv 1412.4687",
      url: "https://arxiv.org/abs/1412.4687.pdf",
      note: "Authors, 15 December 2014 posting date, journal reference Phys. Rev. Lett. 114, 090502 (2015), and the logarithmic dependence on inverse precision.",
    },
    {
      title: "Toward the first quantum simulation with quantum speedup, arXiv 1711.10980 (full text)",
      url: "https://arxiv.org/pdf/1711.10980",
      note: "Model, benchmark parameters, qubit counts and gate counts at n = 50, and the factoring and FeMoco comparison figures. Authors, 29 November 2017 date and DOI checked on the arXiv abstract page.",
    },
    {
      title: "A Theory of Trotter Error, arXiv 1912.08854",
      url: "https://arxiv.org/abs/1912.08854v2",
      note: "Authors, 18 December 2019 posting date, DOI to Physical Review X, the list of improved applications, the Lieb–Robinson consequence and the factor-of-5 overestimate.",
    },
  ],
};
