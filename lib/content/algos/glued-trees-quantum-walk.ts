import type { Algorithm } from "../algorithmTypes";

export const gluedTreesQuantumWalkAlgorithm: Algorithm = {
  slug: "glued-trees-quantum-walk",
  name: "Glued-Trees Quantum Walk (Welded Trees Traversal)",
  year: "2002 (arXiv, September 2002; STOC 2003)",
  inventor: "Andrew M. Childs, Richard Cleve, Enrico Deotto, Edward Farhi, Sam Gutmann and Daniel A. Spielman",
  category: "foundational",
  speedupType: "exponential",
  difficulty: 4,
  summary:
    "A continuous-time quantum walk that crosses a graph made of two binary trees joined by a random cycle, finding the far root with polynomially many oracle queries, while every classical algorithm needs exponentially many. It was the first exponential quantum speedup built from a walk rather than a Fourier transform.",
  problem:
    "The input is a graph G′ₙ given only through an oracle. It consists of two balanced binary trees of height n whose leaves are joined by a cycle that alternates between the two sides, so every leaf touches two leaves of the other tree. Each of the 2ⁿ⁺² − 2 vertices has a random 2n-bit name. The oracle takes a name and an edge colour and returns the neighbour along that colour, or a fixed “no edge” string. You are told the name of the left root, called ENTRANCE, and must output the name of the right root, called EXIT, while making as few oracle queries as possible.",
  howItWorks:
    "The algorithm prepares the ENTRANCE vertex, lets the state evolve under the Hamiltonian H = γA, where A is the graph’s adjacency matrix, for a chosen time, and then measures the vertex name. Because every vertex in the same column (the same distance from ENTRANCE) is treated alike, the walk never leaves a (2n + 2)-dimensional subspace of uniform column states, and on that subspace it is a particle hopping on a line with one changed bond in the middle. A wave sent down that line reaches the far end in time linear in n with a probability that falls only polynomially. Each unit of walk time is simulated with a polynomial number of oracle calls by splitting H into one piece per edge colour.",
  realWorldImpact:
    "The algorithm solves an artificial black-box problem and has no direct commercial use. Its value is as a proof that quantum walks can give exponential speedups by a mechanism different from Shor’s and Simon’s period finding. It shaped later work: Childs’s 2008 proof that continuous-time walks are a universal model of quantum computation, the 2023 coupled-oscillator algorithm of Babbush and coauthors, which reuses the glued-trees graph for its classical lower bound, and a November 2026 result proving that a quantum computer can reach EXIT quickly but cannot quickly write down a path to it.",
  lastUpdated: "December 26, 2026",
  overview: [
    "The glued-trees problem asks a walker to get from one root of a large, randomly labelled graph to the other, using only local information: at each vertex you can ask the oracle for the names of its neighbours. Childs, Cleve, Deotto, Farhi, Gutmann and Spielman posted the result on arXiv on 24 September 2002 (revised 25 October 2002) under the title “Exponential algorithmic speedup by quantum walk”; the conference version appeared at the 35th ACM Symposium on Theory of Computing in 2003.",
    "Their quantum algorithm makes poly(n) queries and finds EXIT with probability of roughly 1/(2n) or more per run, which repetition boosts close to 1. Their Theorem 9 shows that any classical algorithm making at most 2^(n/6) queries finds EXIT with probability at most 4 · 2^(−n/6). With n = 120 that is about a million queries for a success chance below 0.0004%.",
    "This page computes the walk for itself on graphs with n = 4 to 10 (62 to 4,094 vertices) and compares it with a classical random walk on the same graphs, then covers the proof, the gate-level simulation, the photonic experiments and the 2022–2026 papers on finding a path rather than only the exit.",
  ],
  history: [
    "Childs, Farhi and Gutmann posted “An example of the difference between quantum and classical random walks” in March 2001. Its abstract reports a simple graph on which quantum propagation between a particular pair of nodes is exponentially faster than in the classical case. The 2002 paper describes that graph as two binary trees glued at their leaves.",
    "The 2001 example gave no algorithmic speedup: as the 2002 paper explains, a classical algorithm that checks vertex degrees finds the exit in O(n²) steps because the middle of the simple graph is easy to recognise. The random cycle fixed that, and allowed a lower bound against all classical algorithms, not only random walks.",
    "The same paper showed how to simulate a walk on a graph given only by an edge-colouring oracle. It noted that the algorithm finds the name of EXIT but not a path to it; that question stayed open until Childs, Coudron and Gilani’s partial answer in 2022 and the November 2026 lower bound of Carolan and coauthors.",
  ],
  intuition: [
    "Picture the graph as a sequence of columns: ENTRANCE alone in column 0, its 2 children in column 1, then 4, 8 and so on up to the 2ⁿ left leaves in column n, then the 2ⁿ right leaves in column n + 1, shrinking back to EXIT alone in column 2n + 1. A classical random walker in the left tree has two edges leading deeper and one leading back, so it drifts quickly to the middle. Once in the right tree the odds flip: two edges lead back towards the middle and only one leads towards EXIT. The walker gets stuck in the wide middle and almost never reaches the narrow far end.",
    "The quantum walker does not choose edges. Its amplitude spreads over all of them at once, and because the Hamiltonian treats every vertex of a column the same way, the amplitude stays evenly spread over each column. In that picture the many vertices of a wide column act like a single site, and the branching factor turns into a constant hopping strength. The exponential widening that traps the classical walker disappears from the quantum dynamics.",
    "What remains is a wave on a line of 2n + 2 sites, which has a fixed top speed and so covers 2n + 1 hops in time proportional to n. The one irregular bond, where the two sets of leaves meet, reflects part of the wave: the paper’s transmission formula gives 8/9 at the fastest momentum.",
  ],
  steps: [
    "Start in the computational basis state that holds the ENTRANCE name.",
    "Pick an evolution time t: uniformly from [0, n⁴/(2ε)] for the proven bound (Theorem 3), or near the first arrival at t ≈ n (with γ = 1/√2), which works much better numerically.",
    "Simulate e^(−iHt) with H = γA. Write the adjacency part as a sum over edge colours, Σ_c V_c† T V_c, where V_c uses an oracle call to write the colour-c neighbour into a second register and T swaps the two registers using O(n) one- and two-qubit gates. Combine the colour terms with a product formula.",
    "Measure the vertex register and read a 2n-bit name.",
    "Check whether that name is EXIT (it is the only vertex other than ENTRANCE with exactly two neighbours, which a few oracle queries confirm). If not, repeat. A polynomial number of repetitions gives high confidence.",
  ],
  workedExample: [
    "This page uses G′ₙ for n = 4 to 10 with γ = 1/√2, so the reduced line has hopping 1 everywhere except √2 on the middle bond (illustrative sizes chosen for this page). The quantum walks lesson works the simpler graph without the cycle, reduced to 2n + 1 sites.",
    "Our script built the full graph with a random cycle for n = 4, 5 and 6, computed e^(−iHt) directly and compared it with the (2n + 2)-site line: the EXIT probabilities agreed to ten decimal places (n = 6, t = 6: 0.0491933612 both ways), and a second random cycle gave the same numbers.",
    "For n = 6 (254 vertices, 14 columns) the EXIT probability is below 0.0001 up to t = 4, reaches 0.0023 at t = 5, 0.0492 at t = 6, 0.3194 at t = 7 and peaks at 0.6456 at t = 8.04. It then drops to 0.0091 at t = 10 as the wave reflects off the end, and returns to 0.2825 at t = 15.",
    "The first peak falls slowly with size: 0.7221 at t = 5.90 for n = 4 and 0.5415 at t = 12.24 for n = 10 (4,094 vertices), where six repetitions give 0.9907 success. A classical random walk on the n = 10 graph has hit EXIT within 100 steps with probability only 0.0044; its expected hitting time is 12,271 steps. Full tables follow below.",
  ],
  complexity: [
    { label: "Quantum oracle queries (Childs et al. 2002)", value: "poly(n): the walk time is polynomial in n and each unit of time costs a polynomial number of oracle calls in the colour-by-colour simulation; the paper gives no exact total" },
    { label: "Quantum success per run", value: "More than (1 − ε)/(2n) when t is drawn uniformly from [0, n⁴/(2ε)] (Theorem 3, large n); our computation gives 0.54 at the first peak for n = 10" },
    { label: "Classical lower bound (Theorem 9)", value: "Any classical algorithm making at most 2^(n/6) queries finds EXIT with probability at most 4 · 2^(−n/6); the bound says something only for n > 12" },
    { label: "Classical random walk (this page’s computation)", value: "Expected hitting time 175 steps at n = 4, 12,271 at n = 10 and about 1.26 × 10⁷ at n = 20; it roughly doubles per level" },
    { label: "Qubits for the vertex registers", value: "Two 2n-bit name registers plus one qubit, 4n + 1 in all, per colour term (2002 paper); product-formula ancillas not counted" },
    { label: "Graph size", value: "2ⁿ⁺² − 2 vertices and 3 · 2ⁿ⁺¹ − 4 edges; the walk analysis uses only the 2n + 2 column states" },
    { label: "Path finding (Carolan et al., November 2026)", value: "Θ̃(2^(n/3)) quantum queries to output an ENTRANCE-to-EXIT path with constant probability, for their single-cycle distribution; exponential, unlike exit finding" },
  ],
  hardwareNeeds: [
    "A faithful run needs the oracle as a quantum circuit acting on 2n-bit names, plus a product-formula simulation of e^(−iHt) over all edge colours. The 2002 paper uses nine colours in its lower-bound construction. No oracle-level run of the algorithm appears in the sources this page checked.",
    "What has been run is the reduced line. Shi, Tang and coauthors (arXiv, July 2019) wrote the (2n + 2)-site chain as laser-written waveguides and sent single photons through it, for depths up to 16; for depth 2 they report a measured hitting efficiency of 0.76 against a theoretical 0.82 (our line model gives 0.8245). Tang and coauthors (Nature Photonics, 2018) used polynomial-size hexagonal graphs of up to 160 waveguides and reported a quadratic advantage. Neither queried an oracle or beat a classical computer.",
  ],
  applications: [
    "A building block in lower-bound reductions: Babbush, Berry, Kothari, Somma and Wiebe (2023) put a unit mass on every vertex and a unit spring on every edge of the glued-trees graph to show that their coupled-oscillator problem needs 2^(Ω(n)) classical queries.",
    "A template for scattering-based algorithms such as Childs’s 2008 universality construction and NAND-tree evaluation.",
    "A test case for new frameworks, such as Jeffery and Zur’s multidimensional quantum walks (2022–2023).",
  ],
  limitations: [
    "It is an oracle problem. The speedup is in the number of queries to a black box that hides a randomly labelled graph. No natural, non-oracle problem is known that the glued-trees walk solves exponentially faster, and the 2002 authors listed finding one as an open question.",
    "The success bound proved in the paper is weak: about 1/(2n) per run over a time window of n⁴/(2ε). The real dynamics are far better (0.54 at n = 10 near t = 12), but that is a numerical observation, not the theorem.",
    "It finds the name of EXIT, not a route to it; outputting a path takes about 2^(n/3) quantum queries (Carolan and coauthors, 2026).",
    "The classical lower bound needs the random cycle and random names. On the simpler graph glued leaf to leaf, a classical degree-checking algorithm finds EXIT in O(n²) steps, so the quantum walk gives no algorithmic speedup there.",
  ],
  misconceptions: [
    "“Quantum walks search any graph exponentially faster.” For finding a marked vertex the speedup is at most quadratic; the quantum walk search page covers that. The exponential gap here is for one specially built traversal problem.",
    "“The quantum walker tries all paths and picks the right one.” The walker does spread over all paths, but measuring gives only the endpoint. The 2026 path-finding lower bound shows that recovering a path is exponentially hard even for a quantum computer.",
    "“Classical computers fail because the graph is too big to store.” The lower bound counts queries: even unlimited memory and computing time between queries does not help.",
  ],
  howItCompares: [
    "Against Simon’s algorithm: both give exponential query separations for artificial black-box problems. Simon’s algorithm uses Hadamard transforms and linear algebra over bits; the glued-trees walk uses Hamiltonian evolution and wave transport on a graph. Simon’s problem needs about n quantum queries, while the original glued-trees walk needs a larger polynomial.",
    "Against quantum walk search: that finds a marked vertex in about √N steps, a quadratic gain; the glued-trees walk is not searching for a mark but exploiting column symmetry.",
    "Against classical algorithms: the random walk on G′ₙ needs about 12,271 steps at n = 10 and 1.3 × 10¹⁰ at n = 30 on average (our computation), and Theorem 9 bounds every classical strategy. Carolan and coauthors state that the classical query complexity of both exit finding and path finding is Θ̃(2^(n/2)).",
    "Against Jeffery and Zur’s 2023 algorithm: it learns bits of the EXIT name with a multidimensional quantum walk and assembles them with the Bernstein–Vazirani algorithm, for O(n) queries and O(n²) time, tighter than the original poly(n).",
  ],
  whyItMatters: [
    "Before 2002 the known exponential quantum speedups came from the quantum Fourier transform and hidden periodicity. The glued-trees walk showed a second, independent route: coherent transport through a structure that traps classical diffusion. That widened the search for quantum algorithms.",
    "It also produced lasting tools: the edge-colour method for simulating oracle-given sparse Hamiltonians, the reduction of symmetric walks to a line, and the scattering view behind universality and NAND-tree evaluation.",
  ],
  faq: [
    { q: "What is the difference between glued trees and welded trees?", a: "The 2001 graph of Childs, Farhi and Gutmann glues the leaves of the two trees together directly; a classical degree-checking algorithm crosses it in O(n²) steps. The 2002 graph G′ₙ joins the two sets of leaves by a random alternating cycle, which defeats every classical algorithm. Later papers usually call G′ₙ the welded trees graph." },
    { q: "How many vertices does the graph have?", a: "G′ₙ has 2ⁿ⁺² − 2 vertices: 4,094 at n = 10 and about 4.5 × 10¹⁵ at n = 50. The quantum walk only uses the 2n + 2 column states, while a classical explorer faces a graph that doubles with every level." },
    { q: "How long does the quantum walk take to reach EXIT?", a: "On the reduced line with γ = 1/√2 the fastest wave components move 2 columns per unit time, and our computation finds the first EXIT peak at t = 5.90 for n = 4, 12.24 for n = 10 and 53.09 for n = 50, so about t ≈ n plus a small delay. The 2002 proof uses a much looser window of n⁴/(2ε)." },
    { q: "What does the classical lower bound say exactly?", a: "Theorem 9 of the 2002 paper: any classical algorithm making at most 2^(n/6) queries finds EXIT with probability at most 4 · 2^(−n/6). At n = 60 that is 1,024 queries with success at most 0.0039; at n = 180 about 1.07 × 10⁹ queries with success at most 3.7 × 10⁻⁹." },
    { q: "Can a quantum computer find the path, not just the exit?", a: "Not efficiently. Childs, Coudron and Gilani (2022) showed that a natural class of quantum algorithms cannot, and Carolan, Childs, Coudron, Gilani, Miloschewsky and Podder (November 2026) proved that any quantum algorithm needs Θ̃(2^(n/3)) queries to output a path with constant probability, for their single-cycle distribution." },
    { q: "Has the glued-trees algorithm been run on a quantum computer?", a: "Not as an oracle algorithm in the sources this page checked. Photonic chips have simulated the reduced chain (2019) and hexagonal look-alikes (2018), which shows the transport but no speedup over classical computers." },
    { q: "Is there any practical use?", a: "Not directly. The closest step is Babbush and coauthors’ 2023 algorithm for 2ⁿ coupled classical oscillators, which uses the glued-trees graph to prove its classical lower bound and is BQP-complete when the oracles are efficient circuits; the authors say identifying concrete applications that meet their conditions is still a next step." },
  ],
  related: ["quantum-walk-search", "simons-algorithm", "nand-tree-evaluation", "quantum-walk-graph-isomorphism", "quantum-pagerank"],
  relatedLearnSlug: "quantum-walks-explained",
  lessonLinks: [
    { slug: "quantum-walks-explained", title: "Quantum Walks: How a Quantum Particle Spreads Faster Than a Random Walker" },
    { slug: "kinds-of-quantum-speedup", title: "Kinds of Quantum Speed-up" },
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" },
    { slug: "simons-algorithm-explained", title: "Simon’s Algorithm: The First Exponential Quantum Speed-Up, Worked Step by Step" },
  ],
  termLinks: [
    { slug: "quantum-walk", title: "Quantum Walk" },
    { slug: "hamiltonian", title: "Hamiltonian" },
    { slug: "quantum-speedup", title: "Quantum Speedup" },
    { slug: "bqp", title: "BQP Complexity Class" },
  ],
};
