import type { Algorithm } from "../algorithmTypes";

export const nandTreeEvaluationAlgorithm: Algorithm = {
  slug: "nand-tree-evaluation",
  name: "NAND Tree Evaluation (Quantum Game-Tree Evaluation)",
  year: "2007 (Farhi, Goldstone and Gutmann; discrete-query versions the same year)",
  inventor: "Edward Farhi, Jeffrey Goldstone and Sam Gutmann (Hamiltonian NAND tree); discrete-query versions by Andrew M. Childs, Richard Cleve, Stephen P. Jordan and David Yonge-Mallo, and by Andris Ambainis, Andrew M. Childs, Ben W. Reichardt, Robert Špalek and Shengyu Zhang",
  category: "foundational",
  speedupType: "polynomial",
  difficulty: 4,
  summary: "A quantum walk algorithm that finds the value at the root of a balanced binary tree of NAND gates with N leaves using order √N queries to the leaves, against order N^0.753 for the best classical randomized algorithm; the same problem decides who wins a two-player game with perfect play.",
  problem: "A full binary tree of depth n has N = 2ⁿ leaves. Each leaf holds a bit, and each internal node holds the NAND of its two children: 0 if both children are 1, otherwise 1. The leaf bits are hidden behind an oracle that answers “what is leaf i?”, and the cost counted is the number of such questions. The task is to output the root bit with error probability at most a constant such as 1/3, using as few queries as possible.",
  howItWorks: "Turn the tree into a graph. Attach a long line of extra vertices, the runway or tail, to the root, and hang one extra vertex on each leaf whose bit is 1. A quantum particle hopping on this graph, a continuous-time quantum walk, is sent along the runway toward the tree as a long wave packet whose energy is close to zero. At zero energy the tree acts like a gate: if the root value is 1 the packet passes straight through the junction, and if it is 0 the packet bounces back. After a time proportional to √N, check which side of the runway the particle is on. The discrete-query versions run phase estimation on a related walk and ask whether a zero-energy eigenvector touches the tail.",
  realWorldImpact: "The NAND tree algorithm is a result in query complexity, not a tool in use. It settled a question that the standard methods had not: whether quantum computers beat the classical N^0.753 bound for evaluating binary game trees. It also led to span programs and to Reichardt’s proof that the general adversary bound gives quantum query complexity up to a constant. The only hardware run found is a 2020 photonic chip with trees of two and four inputs, which made no speed claim.",
  relatedLearnSlug: "quantum-walks-explained",
  lastUpdated: "December 26, 2026",
  overview: [
    "Evaluating a NAND tree means combining N input bits through a balanced tree of two-input NAND gates and reporting the bit at the top. Because NAND alone can express AND and OR (by flipping bits at alternate levels), the same problem is the evaluation of an alternating AND-OR formula, and it describes who wins a finite two-player game in which each position offers two moves.",
    "Classically, reading all N leaves always works and, for a deterministic reader, is sometimes necessary. A randomized reader that evaluates a random child first and skips the second child whenever the first already settles the gate does better: on its worst input it reads about ((1 + √33)/4)ⁿ ≈ N^0.7537 leaves. Saks and Wigderson (1986) showed that this randomized pruning is optimal for uniform trees, and the later papers cite Santha (1995) for the matching bound when errors are allowed.",
    "In 2007 Farhi, Goldstone and Gutmann gave a quantum algorithm that runs in time proportional to √N in the Hamiltonian oracle model. Discrete-query versions followed the same year, reaching O(√N) queries for balanced trees, and Barnum and Saks had already proved Ω(√N) necessary, so for balanced trees the quantum answer is Θ(√N).",
  ],
  history: [
    "Saks and Wigderson’s 1986 FOCS paper analysed a randomized version of alpha-beta pruning and proved it optimal for uniform trees; the quantum papers cite Snir (1985), Saks and Wigderson (1986) and Santha (1995) for the Θ(N^0.753) classical figure. Barnum and Saks posted an Ω(√N) quantum lower bound for all read-once formulas in January 2002. Nested Grover searches help shallow trees, but for depth log₂ N Farhi, Goldstone and Gutmann wrote that no quantum algorithm known to them beat the classical query count.",
    "Farhi, Goldstone and Gutmann posted their algorithm on 14 February 2007, with a second version on 22 February that improved the run time to √N; the journal version is in Theory of Computing volume 4 (2008). Childs, Cleve, Jordan and Yonge-Mallo’s discrete-query conversion followed in February 2007 (Theory of Computing volume 5, 2009), and Ambainis, Childs, Reichardt, Špalek and Zhang presented the general AND-OR result at FOCS 2007. Reichardt and Špalek recast the method as span programs, and Reichardt then proved that quantum query complexity equals the general adversary bound up to a constant.",
  ],
  intuition: [
    "Picture the tree as a branching building joined to a long hallway, the runway. A wave travelling down the hallway at energy zero, the middle of the band, meets the junction. What happens depends on one number per node: the ratio of the wave’s amplitude at the node to its amplitude at the node’s parent. At zero energy that ratio can only be 0 or infinity, and these two values play the roles of the bits 1 and 0.",
    "The ratio at a node is fixed by the ratios at its two children through Y = −1/(E + Y₁ + Y₂). Put E = 0: if either child has ratio infinity (bit 0), Y becomes 0 (bit 1); if both children have ratio 0 (bit 1), Y becomes infinity (bit 0). That is exactly NAND. So the wave equation itself computes the root value, and the root’s ratio decides whether the hallway sees an open door (transmission) or a wall (reflection).",
    "Why √N? To be sure the wave really is at energy close to zero, it must be long, because a short packet contains a spread of energies. Farhi, Goldstone and Gutmann show that the zero-energy behaviour holds well enough within an energy window of width 1/(16√N), so the packet needs a length of order √N, and passing it over the junction takes time of order √N.",
  ],
  steps: [
    "Build the graph: a full binary tree of depth n = log₂ N, one extra vertex attached to every leaf whose bit is 1 (none for bit 0), and a runway, a long line of vertices, joined to the root at the runway’s middle vertex.",
    "Take the Hamiltonian H to be minus the adjacency matrix of this graph. Only the leaf edges depend on the input; Farhi, Goldstone and Gutmann supply them through a Hamiltonian oracle, a term that the algorithm may switch on with strength at most 1 but cannot inspect.",
    "Prepare a right-moving packet of length L = γ√N on the left half of the runway, built from runway states with energy near E = 0 (momentum π/2 on the line, where E = −2 cos θ), with γ a large constant.",
    "Evolve under H for time L/2, long enough for the packet to reach the junction and either pass or bounce.",
    "Measure whether the particle is on the right half of the runway. Right means root value 1 (transmitted); left means root value 0 (reflected). The paper bounds the error by O(1/√γ), independent of N, so a fixed large γ gives any desired constant success probability.",
    "In the standard query model, simulate each oracle use with two ordinary queries (Childs, Cleve, Jordan and Yonge-Mallo), or use the discrete walk of Ambainis and coauthors with phase estimation on the tail state.",
  ],
  workedExample: [
    "Take depth 4, so N = 16, with leaves 1011 0010 1110 0101 read left to right. Working upward with NAND: the eight level-3 values are 1, 0, 1, 1, 0, 1, 1, 1; level 2 gives 1, 0, 1, 0; level 1 gives 1, 1; and the root is NAND(1, 1) = 0. In game terms, the player to move at the root loses with perfect play.",
    "Flip the eighth leaf from 0 to 1 (leaves 1011 0011 1110 0101). Now level 3 is 1, 0, 1, 0, 0, 1, 1, 1, level 2 is 1, 1, 1, 0, level 1 is 0, 1, and the root becomes 1. Only three of the sixteen leaves (the eighth, thirteenth and fifteenth) change the root when flipped alone; we found them by trying all sixteen in NumPy.",
    "Classical cost: randomized alpha-beta on the first tree reads 8.25 leaves on average, computed exactly by recursion and confirmed by 100,000 simulated runs (mean 8.24; the fewest leaves read in a run was 4 and the most 15). On the second tree it reads 7.4375 on average. Over all 65,536 possible inputs of depth 4, the worst average is 8.75 leaves, close to ((1 + √33)/4)⁴ ≈ 8.08.",
    "Quantum signature: at energy E = 0.01 the transmission probability is 0.0167 through the first tree and 0.9988 through the second. A packet of length 256 stopped after time 128 ends on the far side with probability 0.050 and 0.951 respectively (our simulation, traced in the deep sections).",
  ],
  complexity: [
    { label: "Quantum, Hamiltonian oracle model", value: "Time proportional to √N for the balanced binary NAND tree, with a matching Ω(√N) lower bound in that model (Farhi, Goldstone and Gutmann 2008); error O(1/√γ) for packet length γ√N." },
    { label: "Quantum, standard query model, balanced tree", value: "N^(1/2 + O(1/√log N)) queries by converting the Hamiltonian algorithm (Childs, Cleve, Jordan and Yonge-Mallo 2009); O(√N) queries for approximately balanced formulas (Ambainis et al. 2007), which is optimal." },
    { label: "Quantum, any AND-OR formula of size N", value: "N^(1/2+o(1)) queries (Ambainis et al. 2007); O(√N log N) in Reichardt’s later algorithm, as Ambainis’s 2010 survey reports; time bounds hold after input-independent preprocessing." },
    { label: "Quantum lower bound", value: "Ω(√N) bounded-error queries for any read-once Boolean function, so for every balanced NAND tree (Barnum and Saks 2002)." },
    { label: "Classical randomized", value: "Θ(N^0.7537…) queries, exponent log₂((1 + √33)/4); reached by randomized alpha-beta pruning and optimal even with bounded error (Saks and Wigderson 1986; Santha 1995, as cited by the quantum papers)." },
    { label: "Classical deterministic", value: "N queries on the worst input: every leaf must be read (checked for this page by exhaustive search for N = 2, 4 and 8)." },
    { label: "Space (illustration)", value: "The walk graph has at most about 3N vertices, so about log₂(3N) position qubits: 22 for N = 2²⁰, plus a phase register of about log₂ √N = 10 qubits and a few more in the discrete version." },
  ],
  hardwareNeeds: [
    "The algorithm needs coherent access to the leaves: a quantum oracle that, in superposition, adds or removes the edge at leaf i according to bit i. For a game tree this oracle would be a reversible circuit that scores the game’s final positions; for stored data it would be a quantum random access memory. Neither is cheap, and the query count says nothing about their cost.",
    "The walk acts on about log₂(3N) qubits, and each discrete step costs a circuit whose depth grows with log N, so the total gate count is roughly √N times that per-step cost.",
    "Phase estimation must resolve eigenvalues of order 1/√N, so a controlled walk runs about √N times in sequence, and coherence must last that long.",
  ],
  applications: [
    "Deciding the winner of a finite two-player game with two moves per position when the final positions are given by an oracle. The quantum algorithm counts oracle calls, so it helps only when scoring a final position is the expensive part.",
    "Evaluating read-once Boolean formulas over expensive black-box tests. Ambainis and coauthors also derive that formula size is at least roughly the square of quantum query complexity.",
  ],
  limitations: [
    "The speedup is polynomial, from about N^0.7537 to N^0.5. For N = 2¹⁶ that is about 4,270 against 256 queries, a factor near 17; constant factors and error-correction overheads absorb much of this at realistic sizes.",
    "The bounds count queries. Reichardt and Špalek’s time bound holds only after an input-independent preprocessing step, and the cost of the oracle itself, a reversible scoring circuit or a quantum memory, is outside the count.",
    "Real game trees are not oracles with one bit per leaf: branching varies, and practical programs prune with heuristic evaluation, which changes the classical baseline.",
  ],
  misconceptions: [
    "“It is just Grover’s algorithm applied recursively.” Nested Grover searches handle one OR gate optimally, but for a tree of depth log₂ N the error reduction at each level adds overhead that wipes out the gain. The NAND tree algorithm instead uses the spectrum of one walk on the whole tree.",
    "“The wave packet reads the leaves one by one.” The packet never visits leaves individually in any classical sense. The root value is encoded in whether a zero-energy state of the whole graph reaches the runway.",
    "“√N is only an upper bound; maybe it can be beaten.” Barnum and Saks proved Ω(√N) queries for every read-once formula, so √N is tight for balanced NAND trees.",
  ],
  howItCompares: [
    "Against Grover’s algorithm: Grover computes the OR of N bits, a depth-1 formula, in O(√N) queries. The NAND tree algorithm reaches the same √N for a formula of depth log₂ N, where nested Grover calls do not. The Grover’s algorithm and quantum amplitude amplification pages cover the single-gate case.",
    "Against quantum walk search: walk search looks for a marked vertex and needs the walk to spread over a graph; the NAND tree algorithm reads a global function from the scattering or zero-energy spectrum. Both use the same walk machinery, and the quantum walk search page covers the search side.",
    "Against classical randomized alpha-beta: the classical reader’s cost grows as N^0.7537 and the quantum cost as N^0.5, so the ratio grows as N^0.2537: about 2 at N = 16, 17 at N = 2¹⁶ and 196 at N = 2³⁰ (computed for this page, ignoring constant factors).",
  ],
  whyItMatters: [
    "Before 2007 the balanced binary NAND tree was a well-known case where quantum lower and upper bounds did not meet. Closing it showed that continuous-time physics, here scattering off a graph, could produce algorithms that the circuit toolbox of the time missed.",
    "The span program view that grew out of it turned the general adversary bound, until then only a lower-bound tool, into an algorithm design method. That is now a standard way to show that a query lower bound is tight.",
  ],
  faq: [
    {
      q: "What does the NAND tree algorithm compute?",
      a: "It outputs the value at the root of a balanced binary tree whose internal nodes are NAND gates and whose N leaves are input bits read through an oracle. Equivalently, it says whether the player to move in a game with two moves per position and given final outcomes can force a win.",
    },
    {
      q: "How much faster is it than the best classical algorithm?",
      a: "It uses order √N queries; the best classical randomized algorithm uses order N^0.7537, and no classical algorithm can do better. For N = 4,096 leaves that is 64 against about 528, a factor of about 8 before constant factors, and the factor grows as N^0.2537.",
    },
    {
      q: "What is the Hamiltonian oracle model?",
      a: "Instead of a gate that returns leaf bits, the input is a Hamiltonian made of terms that each take one of two forms depending on an input bit. The algorithm may evolve under that Hamiltonian, with strength at most 1, plus any input-independent Hamiltonian it chooses, and the cost is the total evolution time.",
    },
    {
      q: "Why does the energy have to be close to zero?",
      a: "At zero energy each node’s amplitude ratio is either 0 or infinity, and the recursion Y = −1/(E + Y₁ + Y₂) becomes a NAND gate. Away from zero the ratios take intermediate values and the tree no longer cleanly passes or reflects the wave; in our depth-4 example the reflecting tree still transmits with probability 0.80 at E = 0.125.",
    },
    {
      q: "Has it been run on a quantum computer?",
      a: "Not as a computation with a speedup. A 2020 photonic chip by Wang and coauthors sent laser light through waveguide versions of trees with two and four inputs and observed transmission or reflection matching the NAND output.",
    },
    {
      q: "Does it help with real games like chess or Go?",
      a: "Not directly. Real game programs search irregular trees with heuristic evaluation and pruning, and a quantum version would need a reversible circuit for the game rules. The algorithm shows what is possible in the idealised oracle setting.",
    },
  ],
  related: ["grovers-algorithm", "quantum-walk-search", "quantum-amplitude-amplification", "glued-trees-quantum-walk", "quantum-backtracking", "quantum-phase-estimation"],
  lessonLinks: [
    { slug: "quantum-walks-explained", title: "Quantum Walks: How a Quantum Particle Spreads Faster Than a Random Walker" },
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" },
    { slug: "quantum-phase-estimation", title: "Quantum Phase Estimation: Reading a Hidden Phase Out of a Quantum Circuit" },
    { slug: "binary-numbers-and-boolean-logic", title: "Binary Numbers and Boolean Logic" },
    { slug: "eigenvalues-and-eigenvectors", title: "Eigenvalues and Eigenvectors" },
  ],
  termLinks: [
    { slug: "quantum-walk", title: "Quantum Walk" },
    { slug: "query-complexity", title: "Query Complexity" },
    { slug: "quantum-oracle", title: "Quantum Oracle" },
    { slug: "hamiltonian", title: "Hamiltonian" },
    { slug: "quantum-phase-estimation", title: "Quantum Phase Estimation" },
  ],
};
