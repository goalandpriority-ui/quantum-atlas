import type { Algorithm } from "../algorithmTypes";

export const quantumElementDistinctnessAlgorithm: Algorithm = {
  slug: "quantum-element-distinctness",
  name: "Quantum Element Distinctness (Ambainis’s Quantum Walk Algorithm)",
  year: "2003",
  inventor: "Andris Ambainis",
  category: "search",
  speedupType: "polynomial",
  difficulty: 4,
  summary: "Element distinctness asks whether a list of N items contains two that are equal. Ambainis’s 2003 quantum walk algorithm answers with O(N^(2/3)) queries to the list, against about N for any classical method, and a matching Ω(N^(2/3)) lower bound shows that no quantum algorithm can use fewer.",
  problem: "You are given N values x₁, …, x_N, which you can read only through a query that returns x_i for a chosen index i. The task is to decide whether some pair of different indices i ≠ j has x_i = x_j, and in the search version to output such a pair. Nothing is promised about how many equal pairs there are: the list may be entirely distinct, or it may contain a single equal pair hidden among N items. The cost that counts is the number of queries. A classical algorithm needs a number of queries proportional to N, because a single equal pair is only found once both of its members have been read.",
  howItWorks: "Ambainis’s algorithm keeps a superposition over subsets S of r indices together with the values stored for those indices, plus one extra index y outside S. A walk step moves one index into S and one out, so it changes the stored data with only two queries (one to load a value, one to erase it). Sets that contain both members of an equal pair are “marked”. The algorithm alternates a phase flip on marked sets with about √r walk steps, and repeats this about N/r times, in the manner of Grover’s search but with the walk replacing Grover’s reflection about the starting state. Loading the first set costs r queries, so the total is about r + N/√r, which is smallest at r = N^(2/3) and gives O(N^(2/3)) queries. Measuring the final set reveals the pair with constant probability.",
  realWorldImpact: "Element distinctness is a theory result, not a tool in use: the first problem where a quantum walk gave a provably optimal speed-up beyond plain Grover search, since N^(2/3) meets the Aaronson–Shi lower bound. The same set-plus-data walk was generalised by Szegedy (2004) and by Magniez, Nayak, Roland and Santha (2007). No hardware has run the algorithm at a size where the query saving could be seen, and the walk needs quantum memory for about N^(2/3) stored values with fast random access, which current devices do not offer.",
  relatedLearnSlug: "quantum-walks-explained",
  lastUpdated: "December 26, 2026",
  overview: [
    "Element distinctness is the problem of deciding whether a list has a repeated value. The input may hide exactly one equal pair among about N²/2 possible pairs, which makes it a test case for quantum search on structured problems.",
    "The answer is known exactly in the query model. Ambainis’s 2003 paper (arXiv quant-ph/0311001) gives an algorithm with O(N^(2/3)) queries, and Shi’s 2001 preprint (quant-ph/0112086) shows that Ω(N^(2/3)) queries are needed; Ambainis cites this lower bound as Aaronson and Shi’s Journal of the ACM paper. The quantum query complexity is therefore Θ(N^(2/3)), while classical algorithms need Θ(N).",
    "The related two-to-one collision problem, where many equal pairs are promised and N^(1/3) queries suffice, has its own page; this one covers the walk on subsets, a 64-item worked example simulated for this page, the MNRS cost formula, k-distinctness and the open memory and time questions."
  ],
  history: [
    "Buhrman, Dürr, Heiligman, Høyer, Magniez, Santha and de Wolf posted “Quantum algorithms for element distinctness” in 2000 (quant-ph/0007016). Their method stores a random block of items and Grover-searches the rest for a partner, inside amplitude amplification. In the comparison model they report O(N^(3/4) log N) comparisons and an Ω(√N) quantum lower bound.",
    "Lower bounds followed. Shi’s abstract of 15 December 2001 states Ω(n^(2/3)) queries for deciding whether n numbers are distinct, improving the earlier Ω(√n) queries and Ω(√n log n) comparisons of Høyer, Neerbek and Shi.",
    "Ambainis’s arXiv preprint, first submitted on 1 November 2003 and revised up to version 9 in April 2014, closed the gap with a quantum walk on subsets and O(N^(2/3)) queries. The paper also treats k equal items and a memory trade-off.",
    "Szegedy’s January 2004 preprint (quant-ph/0401053) quantised symmetric Markov chains with a “√(δε) rule” for the cost, and Magniez, Nayak, Roland and Santha (quant-ph/0608026, STOC 2007) turned this into a framework that finds a marked element; the deep sections below work through both.",
  ],
  intuition: [
    "Why Grover’s search alone is not enough: there are N(N − 1)/2 pairs to test, so searching over pairs costs about √(N²) = N queries, no better than reading everything.",
    "The idea is to store a set S of r items whose values are already known. If S happens to contain both members of the equal pair, the answer is sitting in memory and checking it costs no queries. The chance that a random S contains both is r(r − 1)/(N(N − 1)), about (r/N)².",
    "A Grover-style search over sets would need about N/r rounds to raise that chance to a constant. Each round must move to a fresh set, and a set differs from its neighbour by one element, so the walk changes S one item at a time. Each such change costs two queries, and Ambainis shows that about √r changes per round are enough, because the eigenphases of the walk on subsets scale like 1/√r while the gap of the classical random swap scales like 1/r.",
    "Adding up: r queries to load the first set, plus (N/r) rounds × √r steps × 2 queries. Balancing r against N/√r gives r = N^(2/3) and a total of order N^(2/3)."
  ],
  steps: [
    "Choose the set size r (r = N^(2/3) for the best query count) and the walk length t₂ = ⌈(π/(3√2))√r⌉, the value used in Ambainis’s analysis for k = 2.",
    "Prepare the uniform superposition over pairs (S, y): S a set of r indices, y an index outside S.",
    "Query every index in S once and store the values next to S (r queries in total, done in superposition).",
    "Repeat about N/r times: (a) flip the sign of every state whose stored values contain an equal pair; (b) apply t₂ walk steps.",
    "One walk step: apply a Grover diffusion to y over the N − r indices outside S; add y to S and query x_y into the store; apply a Grover diffusion to y over the r + 1 indices now in S; query x_y again to erase it and remove y from S.",
    "Measure S and look for an equal pair among the stored values. If one is found, output it; otherwise answer “all distinct” (or repeat to reduce the error).",
    "If the list may contain many equal pairs, Ambainis runs the routine on random sub-lists of decreasing size so that one has close to a single pair."
  ],
  workedExample: [
    "Take N = 64 items with exactly one equal pair, sets of r = 16 = 64^(2/3) items and t₂ = ⌈(π/(3√2)) × 4⌉ = 3 walk steps per round. These sizes were chosen for this page (the quantum walks lesson describes Ambainis’s result without simulating it). The full state has C(64,16) × 48 ≈ 2.34 × 10¹⁶ basis states, so it was simulated in the five-dimensional subspace that Ambainis’s Lemma 1 identifies, after checking that model against full state-vector runs for N = 10 and N = 12.",
    "Before any round, a random set holds both members of the pair with probability 16 × 15/(64 × 63) = 0.0595, after 16 queries. Each round adds 2 × 3 = 6 queries. The simulation gives 0.2029 after round 1 (22 queries), 0.5321 after round 2 (28), 0.6412 after round 3 (34) and 0.7329 after round 4 (40 queries). Round 5 falls back to 0.2983, so the run stops at four rounds, in line with N/r = 4.",
    "A classical algorithm that reads q distinct items at random finds the pair with probability q(q − 1)/(64 × 63). Reaching 0.7329 needs q = 55 reads (0.7366). At this tiny size the walk saves only 15 queries; at a million items (deep section below) it needs 20,800 against 830,775."
  ],
  complexity: [
    { label: "Quantum queries, element distinctness", value: "O(N^(2/3)) with bounded error (Ambainis 2003, Theorem 3), with no promise on the number of equal pairs" },
    { label: "Quantum lower bound", value: "Ω(N^(2/3)) queries (Shi 2001; cited by Ambainis as Aaronson–Shi), so Ambainis’s algorithm is optimal up to a constant factor" },
    { label: "Classical queries", value: "Θ(N): with one equal pair, q random reads succeed with probability q(q − 1)/(N(N − 1)), which needs q ≈ 0.71N for 50%" },
    { label: "Classical comparisons", value: "Θ(N log N), as hard as sorting (as stated by Buhrman et al. 2000)" },
    { label: "Memory trade-off", value: "With sets of size r ≤ N^(2/3): O(N/√r) queries using O(r(log M + log N)) qubits, where values lie in [M] (Ambainis, Theorem 4)" },
    { label: "Time (gate count)", value: "O(N^(2/3) log^c(N + M)) in a model with fast quantum random access, using a hash table and skip list (Ambainis, Section 6.2)" },
    { label: "k-distinctness", value: "O(N^(k/(k+1))) queries (Ambainis); improved to O(N^(1 − 2^(k−2)/(2^k − 1))) by Belovs 2012; lower bound Ω(N^(3/4 − 1/(2k))) for constant k (Bun–Kothari–Thaler 2017)" }
  ],
  hardwareNeeds: [
    "The algorithm needs a register holding r = N^(2/3) indices and their values, which is about N^(2/3)(log N + log M) qubits. For a million items that is 10,000 stored entries, each needing 20 qubits for the index alone (log₂ 10⁶ ≈ 19.9).",
    "Each walk step inserts or removes one entry from a set held in superposition. Ambainis’s paper builds this from a hash table and a skip list with O(log⁴(N + M)) time per operation, and assumes quantum random access to memory. Buhrman, Loff, Patro and Speelman (2022) showed that a simpler data structure works if the machine has quantum random-access gates, and that Ambainis’s algorithm then runs in Õ(n^(2/3)) time with Õ(n^(2/3)) memory qubits.",
    "The oracle must write x_i for an index i held in superposition; for a list in classical memory that is a quantum random-access memory (see the QRAM page).",
    "No hardware run of the algorithm was found for this page. Small quantum walk search experiments exist and are reviewed on the quantum walk search page; none of them runs a walk on subsets with stored data."
  ],
  applications: [
    "A benchmark for quantum lower-bound methods, from the collision-based bound behind Ω(N^(2/3)) to the dual polynomials used for k-distinctness.",
    "A template for walk-based algorithms: the set-plus-data walk became the Magniez–Nayak–Roland–Santha framework, which its authors apply to triangle finding, matrix product verification and group commutativity.",
    "A test case for time–space trade-offs: Ambainis’s Theorem 4 trades memory against queries, and a 2026 preprint by Magniez and Zur proves a matching trade-off for a broad class of algorithms."
  ],
  limitations: [
    "The speed-up is polynomial, N against N^(2/3). For N = 10⁹ that is a factor of 1,000 in queries before constant factors, error correction and the cost of each query are included.",
    "The optimal walk stores N^(2/3) values in quantum memory; with r stored values the count is N/√r, so a small memory gives back most of the gain.",
    "The query count assumes cheap queries; for a list in classical storage each query is a quantum random-access read over N cells.",
    "Success oscillates with the number of rounds (0.73 after four, 0.30 after five in the worked example), so the round count must be fixed in advance from N and r.",
    "Classical sorting solves the problem with O(N log N) comparisons on ordinary hardware, so no practical advantage follows from the query count alone."
  ],
  misconceptions: [
    "“Grover’s search gives √N for element distinctness.” Grover’s search gives √N for one marked item among N. Searching over all pairs gives about N, and the true quantum complexity is N^(2/3), between the two.",
    "“Element distinctness and collision finding are the same.” The collision problem promises a two-to-one function, with N/2 equal pairs, and needs Θ(N^(1/3)) queries. Element distinctness allows a single equal pair and needs Θ(N^(2/3)).",
    "“The quantum walk is a random walk with quantum noise.” It is a unitary process that moves amplitude between sets; its speed comes from the eigenphases of the walk operator scaling like 1/√r rather than the classical gap of about 1/r.",
    "“The algorithm finds the duplicate in N^(2/3) time on any quantum computer.” The N^(2/3) counts queries; time also depends on the data structure and on quantum random access to memory."
  ],
  howItCompares: [
    "Against classical query algorithms: Θ(N) queries. In the worked example with 64 items, 40 quantum queries reach 73% success while a classical reader needs 55 queries for the same; at a million items the counts are about 20,800 against 830,775 for 69% success (simulation made for this page).",
    "Against Buhrman et al. (2000): about N^(3/4) queries; at N = 10⁶ the bare scalings are 31,623 against 10,000 for N^(2/3).",
    "Against collision finding (BHT): its table-plus-Grover method reaches N^(1/3) only because many collisions are promised; with one equal pair that idea gives the N^(3/4) method above.",
    "Against quantum walk search on a grid or graph: there one vertex is marked; here a vertex is a set of indices, marked by a property of its stored data."
  ],
  whyItMatters: [
    "Element distinctness was the first case where a quantum walk gave an optimal polynomial speed-up beyond what amplitude amplification of a simple search could reach, and it showed that keeping classical data inside the quantum state can pay.",
    "The Magniez–Nayak–Roland–Santha cost formula, setup plus (1/√ε)(update/√δ + check), is a standard design tool, and element distinctness is its teaching example.",
    "Its query complexity is settled, but its general quantum time–space trade-off and the exact complexity of k-distinctness for k ≥ 3 are still open."
  ],
  faq: [
    { q: "What is the quantum query complexity of element distinctness?", a: "Θ(N^(2/3)). Ambainis’s 2003 quantum walk algorithm uses O(N^(2/3)) queries, and Shi’s 2001 lower bound, which Ambainis cites as the Aaronson–Shi result, shows that Ω(N^(2/3)) are needed." },
    { q: "Why does element distinctness need N^(2/3) and not N^(1/3) like collision finding?", a: "Collision finding promises a two-to-one function, so every item has a partner and a random table of N^(1/3) items already gives many partners to search for. Element distinctness may hide a single equal pair, which is much harder to hit, and the lower bound grows to N^(2/3)." },
    { q: "How many queries does a classical algorithm need?", a: "About N. With exactly one equal pair, reading q distinct items at random finds both members with probability q(q − 1)/(N(N − 1)); for N = 64 that needs 46 reads for 50% and 61 reads for 90%, and a deterministic algorithm can be forced to read all 64." },
    { q: "What is the role of the set size r?", a: "r is the number of items held in the quantum memory. Loading costs r queries and the search part costs about N/√r, so r = N^(2/3) balances them. With a smaller memory the cost is N/√r: for N = 10⁶ and r = 100, about 100,000 queries instead of 10,000." },
    { q: "What are S, U and C for element distinctness in the MNRS framework?", a: "S is the setup cost, r queries to load a set; U is the update cost, two queries to swap one item in and one out; C is the checking cost, zero queries because the values are already stored. With ε = r(r − 1)/(N(N − 1)) and spectral gap δ = N/(r(N − r)) of the Johnson graph, S + (1/√ε)(U/√δ + C) is about 3N^(2/3) for r = N^(2/3)." },
    { q: "Has element distinctness been run on a quantum computer?", a: "No hardware run of Ambainis’s algorithm was found for this page. It needs about N^(2/3) stored values in quantum memory with random access, which current devices cannot provide at a useful size." },
    { q: "What is k-distinctness and what is known about it?", a: "k-distinctness asks for k equal items. Ambainis’s walk gives O(N^(k/(k+1))) queries; Belovs’s 2012 learning graphs give O(N^(5/7)) for k = 3 and stay below N^(3/4) for every k; the best lower bound for constant k is Ω(N^(3/4 − 1/(2k))) (Bun, Kothari and Thaler, 2017), so for k ≥ 3 the exact exponent is open." }
  ],
  related: ["quantum-walk-search", "quantum-collision-finding", "grovers-algorithm", "quantum-amplitude-amplification", "quantum-triangle-finding"],
  lessonLinks: [
    { slug: "quantum-walks-explained", title: "Quantum Walks: How a Quantum Particle Spreads Faster Than a Random Walker" },
    { slug: "amplitude-amplification", title: "Amplitude Amplification" },
    { slug: "grovers-algorithm", title: "Grover’s Algorithm" },
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" }
  ],
  termLinks: [
    { slug: "quantum-walk", title: "Quantum walk" },
    { slug: "query-complexity", title: "Query complexity" },
    { slug: "quantum-oracle", title: "Quantum oracle" },
    { slug: "amplitude-amplification", title: "Amplitude amplification" }
  ],
};
