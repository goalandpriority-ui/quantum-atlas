import type { Algorithm } from "../algorithmTypes";

export const quantumMaxCutAlgorithm: Algorithm = {
  slug: "quantum-max-cut",
  name: "Max-Cut with Quantum Algorithms (QAOA and Quantum Max-Cut)",
  year: "2014 (QAOA on Max-Cut); 2017 to 2020 (quantum Max-Cut Hamiltonians and complexity)",
  inventor: "Edward Farhi, Jeffrey Goldstone, and Sam Gutmann (QAOA); Sevag Gharibian and Ojas Parekh, Anurag Anshu, David Gosset, and Karen Morenz (quantum Max-Cut Hamiltonian)",
  category: "optimization",
  speedupType: "heuristic",
  difficulty: 3,
  summary: "Quantum approaches to the Max-Cut problem — partitioning a network's nodes into two groups to maximize the number of connections between the groups — the original benchmark problem for QAOA.",
  problem: "Dividing a network into two groups such that the number of connections crossing between the groups is as large as possible.",
  howItWorks: "Encodes possible partitions as quantum states, using QAOA's alternating optimization structure to search for partitions with a high cut value.",
  realWorldImpact: "The most commonly used benchmark for testing and comparing QAOA implementations across different quantum hardware platforms, due to its simple, well-understood classical structure.",
  lastUpdated: "September 30, 2026",
  overview: [
    "Max-Cut asks you to split the vertices of a graph into two groups so that as many edges as possible connect vertices in different groups. It is a classic hard optimization problem with uses in circuit layout, network design, and statistical physics, and it has become the standard test problem for quantum optimization because it is simple to state and its structure matches the natural interactions of a quantum computer.",
    "The name appears in two related senses. In the first, quantum devices such as QAOA circuits and annealers are used to find good cuts of an ordinary graph. In the second, quantum Max-Cut is a different problem: finding the lowest-energy state of a quantum Heisenberg antiferromagnet defined on a graph, which is a question in quantum complexity theory. This page covers both, because readers meet both names.",
  ],
  history: [
    "Max-Cut is one of Karp's original 21 NP-complete problems from 1972. In 1995 Goemans and Williamson gave a semidefinite programming algorithm that guarantees a cut of at least 0.878 times the optimum, and under the unique games conjecture that ratio cannot be improved by any efficient classical algorithm. Håstad showed in 2001 that it is NP-hard to approximate Max-Cut better than 16 over 17, about 0.941.",
    "Farhi, Goldstone, and Gutmann used Max-Cut on three-regular graphs as the first test of QAOA in 2014, proving that one layer guarantees an approximation ratio of 0.6924. Later calculations by Wurtz and Love gave 0.7559 for two layers and 0.7924 for three, still below Goemans-Williamson. Experiments followed, including a 40-qubit trapped-ion study by Pagano and coauthors in 2020 and Google's 2021 study of non-planar graphs on up to 23 qubits. In parallel, Gharibian and Parekh published an approximation algorithm for quantum Max-Cut in 2019, and Anshu, Gosset, and Morenz studied beyond-product-state approximations in 2020.",
  ],
  intuition: [
    "Label each vertex with a spin that points up or down. An edge is cut if its two endpoints have opposite spins. Writing the cost as an energy, each edge contributes a term that is lowest when the two spins disagree, so the best cut is the lowest-energy configuration of an antiferromagnetic Ising model on the graph. That is exactly the kind of energy landscape that annealers and QAOA are built to explore.",
    "QAOA alternates a cost layer, which puts a phase on each edge depending on whether it is cut, with a mixing layer that moves amplitude between configurations. For low depth the circuit is local: the result at a vertex depends only on the neighborhood within p steps. That locality makes the performance computable by hand, and also reveals a limit, because a local rule cannot see global structure such as whether a graph is bipartite.",
    "Quantum Max-Cut changes the question. The edge term becomes the sum of the three Pauli interactions, XX plus YY plus ZZ, between the two qubits, which is the projector onto the singlet state. The best state is no longer a bit string but an entangled quantum state, and the problem is QMA-hard. Product states give only a limited approximation ratio, which is why researchers study entangled approximations.",
  ],
  steps: [
    "Take a graph with n vertices and edge set E, and assign one qubit to each vertex.",
    "Write the cost Hamiltonian as the sum over edges of one half times the quantity 1 minus the product of the Pauli Z operators on the two endpoints, so that each cut edge contributes 1.",
    "Prepare all qubits in the equal superposition and apply p alternating layers of the cost unitary and the mixer with parameters gamma and beta.",
    "Measure all qubits to obtain bit strings, compute the cut value of each, and estimate the expected cut size.",
    "Use a classical optimizer to adjust the 2p parameters to maximize the expected cut, repeating the quantum runs for each trial.",
    "Output the best bit string seen, and compare its cut with a classical solver such as Goemans-Williamson or a local search heuristic.",
  ],
  workedExample: [
    "On a triangle, the best cut separates one vertex from the other two and cuts 2 of 3 edges. A uniformly random assignment cuts 1.5 edges on average. QAOA with one layer and well-chosen angles raises the expected cut above 1.5 and makes the optimal bit strings the most likely outcomes, with six equally good solutions in total.",
    "On a three-regular graph with 1,000 vertices, a random cut gives a fraction of 0.5 of the edges. One-layer QAOA guarantees 0.6924 of the optimum on average, while the classical Goemans-Williamson algorithm guarantees 0.878 and simple local search routinely gets above 0.9 of the maximum in practice. That is why current claims focus on scaling and on structured instances rather than raw cut quality.",
  ],
  complexity: [
    { label: "Classical hardness", value: "NP-hard; NP-hard to approximate beyond 16 over 17; Goemans-Williamson ratio 0.878 is optimal under the unique games conjecture" },
    { label: "QAOA p = 1 on three-regular graphs", value: "Approximation ratio at least 0.6924" },
    { label: "QAOA p = 2 and p = 3", value: "About 0.7559 and 0.7924 in analytic calculations" },
    { label: "Quantum Max-Cut Hamiltonian", value: "QMA-hard to solve exactly; known classical approximation algorithms reach roughly 0.5 to 0.6 of the optimal energy, and the best possible ratio is still open" },
    { label: "Circuit cost", value: "Depth proportional to p times the edge-coloring number of the graph" },
  ],
  hardwareNeeds: [
    "One qubit per vertex and two-qubit gates along each edge, which needs connectivity matching the graph or swap gates.",
    "Gate fidelity high enough for p layers, with error mitigation, and many shots per parameter evaluation.",
    "For quantum Max-Cut Hamiltonians, the ability to prepare entangled low-energy states, for example with variational circuits.",
  ],
  applications: [
    "Benchmarking QAOA and annealers on a standard problem across hardware vendors.",
    "Circuit layout, clustering, and community detection, where cuts model separation.",
    "Studying frustrated quantum magnets and antiferromagnets through the quantum Max-Cut Hamiltonian.",
    "Testing proposals for quantum advantage in optimization.",
  ],
  limitations: [
    "No quantum algorithm has beaten the best classical solvers on Max-Cut instances of practical size.",
    "Low-depth QAOA has proven limits on some graph families, including the overlap gap property on random regular graphs.",
    "Noise limits depth, so hardware experiments are far from the asymptotic regime.",
    "Quantum Max-Cut is a different problem from graph Max-Cut, and results on one do not transfer directly to the other.",
  ],
  misconceptions: [
    "A quantum computer does not solve Max-Cut exactly in polynomial time. The problem is NP-hard.",
    "Finding a good cut on a 20-vertex graph is not evidence of advantage, since classical solvers handle millions of vertices.",
    "Quantum Max-Cut is not the same as running Max-Cut on a quantum computer.",
  ],
  howItCompares: [
    "The Goemans-Williamson semidefinite algorithm is a strong, polynomial-time classical baseline with a provable ratio.",
    "Quantum annealing targets the same Ising energy with an analog protocol and similar open questions.",
    "Grover-style search gives a quadratic speedup for exact search but needs deep circuits.",
  ],
  whyItMatters: [
    "Max-Cut is the fruit fly of quantum optimization: simple enough to analyze mathematically and rich enough to expose the real limits of near-term methods. Results on it shape how the community interprets claims about quantum advantage in optimization.",
    "The quantum Max-Cut Hamiltonian also connects optimization to condensed matter physics, since its ground states describe frustrated magnets that are hard for classical computers to simulate.",
  ],
  faq: [
    { q: "What is Max-Cut?", a: "The problem of splitting a graph's vertices into two sets to maximize the number of edges that cross between the sets." },
    { q: "Can QAOA beat classical Max-Cut algorithms?", a: "Not so far. Analytic results show that low-depth QAOA falls short of the Goemans-Williamson ratio on three-regular graphs, and experiments are on small instances." },
    { q: "What is quantum Max-Cut?", a: "A related problem in which each edge contributes a Heisenberg interaction between two qubits, and the goal is the lowest-energy quantum state. It is QMA-hard." },
    { q: "What is the Goemans-Williamson algorithm?", a: "A classical algorithm that solves a semidefinite relaxation and rounds the solution, guaranteeing at least 0.878 of the maximum cut." },
    { q: "Why is Max-Cut used for benchmarking?", a: "It has a simple Ising form, a clear classical baseline, and structure that maps naturally onto qubits and two-qubit gates." },
  ],
  related: [
    "qaoa",
    "quantum-annealing",
    "quantum-approximate-tsp",
    "quantum-semidefinite-programming",
  ],
};
