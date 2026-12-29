import type { Algorithm } from "../algorithmTypes";

export const quantumMatrixProductVerificationAlgorithm: Algorithm = {
  slug: "quantum-matrix-product-verification",
  name: "Quantum Matrix Product Verification (Buhrman–Špalek)",
  year: "2004",
  inventor: "Harry Buhrman and Robert Špalek",
  category: "search",
  speedupType: "polynomial",
  difficulty: 4,
  summary: "Matrix product verification asks whether AB = C for three given n × n matrices. Buhrman and Špalek’s quantum walk algorithm (arXiv 2004, SODA 2006) answers in O(n^(5/3)) time with bounded error, against O(n²) for Freivalds’ classical randomized test, and finishes sooner when C has many wrong entries.",
  problem: "Three n × n matrices A, B and C are given, with entries in an integral domain such as the integers or a finite field, and each entry can be read through a query. The task is to decide whether the product AB equals C exactly. Computing AB and comparing it with C is the obvious method, but schoolbook multiplication costs n³ operations and even the fast algorithms that Buhrman and Špalek quote need about n^2.376, while the input has only 3n² entries. A verifier may err with small probability, and the hard case is a C that differs from AB in a single entry, so that the error is hidden among n² candidates.",
  howItWorks: "The algorithm keeps a superposition over pairs (R, S), where R is a set of k row indices and S a set of k column indices. For each pair it stores three compressed quantities: the row vector a = p·A restricted to the rows in R, the column vector b = B·q restricted to the columns in S, and the scalar c = p·C·q over the k × k block, where p and q are random vectors. The pair is marked when a·b ≠ c, which can only happen if the block R × S contains a wrong entry of C. A quantum walk on the pairs swaps one row and one column at a time, updating the stored vectors with O(n) work per swap, and Szegedy’s walk theorem shows that about n/√k swaps reveal whether any pair is marked. Setting up the first pair costs about kn, so the total is about kn + n·(n/√k), which balances at k = n^(2/3) and gives O(n^(5/3)).",
  realWorldImpact: "This is a theory result with no practical use so far. It improved the earlier, unpublished n^(7/4) quantum verifier, showed how the walk-on-subsets idea from element distinctness transfers to linear algebra, and started a line of work on output-sensitive quantum matrix multiplication. The only implementation found is a 2022 Qiskit simulation of the older Grover-based verifier on binary matrices, whose author concludes that it cannot show an advantage on current hardware. The walk version needs quantum access to all 3n² entries and O(n) stored values in every branch, which no device offers.",
  relatedLearnSlug: "quantum-walks-explained",
  lastUpdated: "December 29, 2026",
  overview: [
    "Checking an answer is often cheaper than producing it. For matrix products, Freivalds’ randomized test makes this precise: multiply both sides by a random vector r and compare A(Br) with Cr. Three matrix–vector products cost 3n² multiplications, and a wrong C is caught with probability at least 1/2 per test. Classically little more is possible: a single wrong entry can sit anywhere among the n² entries of C.",
    "Quantum search changes that floor. Buhrman and Špalek’s paper “Quantum verification of matrix products” (arXiv quant-ph/0409035, posted in September 2004 and revised on 6 July 2005; cited as SODA 2006 by Le Gall) gives a bounded-error quantum algorithm with worst-case time O(n^(5/3)) and space O(n). It also proves that Ω(n^(3/2)) queries are needed, so the true exponent lies between 1.5 and about 1.667; that gap is still listed as open in the sources opened for this page.",
    "Below: the algorithm step by step, a fresh 8 × 8 integer example, and costs; the deep sections add a walk simulation up to n = 10⁶, the Boolean variants and what has been run."
  ],
  history: [
    "Freivalds’ check is the classical baseline. The University of Illinois CS 473 lecture notes (Fall 2019) opened for this page give the standard form: pick r with independent uniform 0/1 entries, answer “equal” if ABr = Cr, and the error is at most 1/2 per test, so k tests take O(kn²) time with error at most 2^(−k).",
    "The first quantum improvement, by Ambainis, Buhrman, Høyer, Karpinski and Kurur, was never published. Buhrman and Špalek sketch it: split B and C into √n blocks of √n columns, test each block with a random vector and a Grover search over the n rows, and use amplitude amplification over the blocks, for n^(1/4) × n^(3/2) = n^(7/4) time.",
    "Ambainis’s 2003 element distinctness walk (quant-ph/0311001) introduced walking over subsets whose data is kept in memory, and Szegedy’s January 2004 preprint (quant-ph/0401053) gave the general √(δε) rule. Buhrman and Špalek used Szegedy’s version because, they write, Ambainis’s analysis is hard to extend to inputs without a promise on the number of marked items.",
    "Later work moved to Boolean matrices and to computing sparse products: Jeffery, Kothari and Magniez, Le Gall, and Childs, Kimmel and Kothari, whose results are in the table below and in the deep sections."
  ],
  intuition: [
    "Grover search over the n² entries of C looks like the natural quantum approach, but each candidate entry (AB)ᵢⱼ costs a dot product of length n to check. About (π/4)·n Grover iterations times 2n reads each gives roughly 1.6n² reads, no better than Freivalds. The saving has to come from checking many entries at once.",
    "Random vectors do that compression. For a block of k rows R and k columns S, the single number p·(AB − C)·q over that block is zero whenever the block is correct, and for 0/1 vectors it is nonzero with probability at least 1/4 when the block holds a wrong entry. So one scalar test covers k² entries.",
    "Preparing that test costs kn reads, and recomputing it for every block a Grover search visits would cost as much as Freivalds. The walk instead changes R and S by one row and one column per step, updating the stored vectors in O(n) operations.",
    "With one wrong entry, a random block contains it with probability (k/n)². The walk on pairs of k-subsets has spectral gap of order 1/k. Szegedy’s rule then needs about √k · n/k = n/√k steps of cost n each, plus kn to start. At k = n^(2/3) both terms are n^(5/3)."
  ],
  steps: [
    "Choose a block size k. In the paper k runs through a geometric sequence (ratio λ between 1 and 8/7, for example 15/14) up to about n^(2/3), because the best k depends on the unknown number of wrong entries.",
    "Pick a random row vector p and column vector q with entries drawn uniformly from a set of g elements of the domain.",
    "Prepare a uniform superposition over pairs (R, S) of k-subsets of rows and columns, and compute into memory a_R = p restricted to R times the rows R of A, b_S = the columns S of B times q restricted to S, and c = p·C·q over the block R × S. The paper counts 2kn + k² operations for this.",
    "Repeat a number of times chosen at random between 1 and k: flip the phase of every pair with a_R·b_S ≠ c (n operations, no queries), then apply one diffusion step that exchanges one row of R and one column of S and updates a_R, b_S and c (the paper counts 4n + 4k operations, with 2n queries to A, 2n to B and 4k to C).",
    "Estimate the overlap between the final state and the uniform starting state with a Hadamard test on a control qubit. A changed overlap means a marked pair exists, so answer “not equal”; otherwise answer “equal”.",
    "Repeat 16 times with fresh p and q for each k. If AB = C the answer is always “equal”; if not, the paper proves “not equal” with probability at least 2/3."
  ],
  workedExample: [
    "Take two 8 × 8 integer matrices A and B with entries from −3 to 3 (drawn with NumPy seed 2912 for this page) and set C = AB except for one entry: (AB)₅₂ = −20 but C₅₂ = −13, so the difference matrix D = AB − C has the single nonzero entry −7 in row 5, column 2 (rows and columns numbered from 0).",
    "Freivalds’ test with r = (1,0,1,1,0,0,1,0) gives A(Br) and Cr equal in seven positions and different in position 5 (−35 against −28), so the error is caught after 3 × 64 = 192 multiplications. With r = (1,0,0,1,0,1,1,0) the two vectors agree everywhere, because r₂ = 0 hides column 2. Enumerating all 256 vectors gives a detection rate of exactly 1/2. The two-sided test p·D·q used by Buhrman and Špalek detects with exactly 1/4 of the 65,536 pairs (p, q), since it needs both p₅ = 1 and q₂ = 1.",
    "With blocks of k = 4 = 8^(2/3) rows and columns there are C(8,4)² = 4,900 block pairs, and 1,225 of them, exactly 1/4, contain the cell (5, 2). For R = {1,3,5,6}, S = {0,2,4,7} and all-ones p and q on those indices, a_R·b_S = 59 but c = 66, a difference of −7, so this pair is marked. Setting it up costs 2kn + k² = 80 operations.",
    "A simulation of Szegedy’s detection walk on these pairs, built for this page, gives a detection chance of 0.219 after one walk step, 0.617 after two and 0.800 after three. At this size the walk costs more than Freivalds (about 368 operations against 192); the deep sections show where it overtakes."
  ],
  complexity: [
    { label: "Quantum time, worst case", value: "O(n^(5/3)) with bounded error and O(n) space (Buhrman–Špalek, Theorem 6), with unit-cost arithmetic in the domain and quantum query access to entries" },
    { label: "Quantum time with w wrong entries", value: "Expected O(n^(5/3)/min(w, √n)^(1/3)) (paper’s abstract); at w = √n this equals n^(3/2)" },
    { label: "Quantum query lower bound", value: "Ω(n^(3/2)) queries, even with at most one wrong row promised (Buhrman–Špalek, Theorem 11, by reduction from an OR of n parities); the gap to n^(5/3) is open" },
    { label: "Classical randomized time", value: "O(n²) per Freivalds test, one-sided error at most 1/2 with 0/1 vectors; k tests give error at most 2^(−k)" },
    { label: "Previous quantum bound", value: "O(n^(7/4)) by Ambainis, Buhrman, Høyer, Karpinski and Kurur (unpublished, as described by Buhrman–Špalek)" },
    { label: "Boolean verification", value: "O(n√m) time for an n × m times m × n product (Buhrman–Špalek, Theorem 13), so O(n^(3/2)) for square matrices; query lower bound Ω̃(n^(19/18)) (Childs, Kimmel, Kothari)" },
    { label: "Boolean multiplication, output-sensitive", value: "O(n√ℓ) queries, tight for ℓ ≤ εn² (Jeffery–Kothari–Magniez); Õ(n√ℓ + ℓ√n) time (Le Gall 2012), where ℓ is the number of nonzero output entries" }
  ],
  hardwareNeeds: [
    "The algorithm assumes a quantum oracle that returns any entry for an index given in superposition: 3n² stored numbers with coherent random access, as for element distinctness.",
    "Working memory is O(n) numbers in every branch of the superposition for a_R and b_S, plus O(k log n) qubits to name R and S.",
    "No resource estimate in logical qubits or T gates for this algorithm was found in the sources opened for this page.",
    "The single implementation found (Elton Pinto, arXiv 2208.09914, 2022) simulated the older Grover-based verifier, not the walk, in Qiskit Aer for binary matrices. The author reports 135 qubits, circuit depth 3,843,672 and 4,684,828 gates for a 64 × 64 case run with the matrix product state simulator; these are simulation figures, not hardware runs."
  ],
  applications: [
    "Checking a fast but unreliable multiplication: the verifier tells whether C is exactly right without redoing the product.",
    "Building block for output-sensitive multiplication. Buhrman and Špalek use the verifier as a subroutine to compute products with few nonzero entries (their Theorem 12), and the Boolean multiplication algorithms of Le Gall and of Jeffery, Kothari and Magniez sharpen that line."
  ],
  limitations: [
    "The speed-up is polynomial and small: n^(1/3) over Freivalds in the leading term. At n = 10⁶ that is a factor of 100 before constants, error-correction overhead and memory access costs are counted.",
    "The model assumes unit-cost arithmetic in the domain and coherent access to every entry. The paper does not discuss word size; with b-bit integers each operation costs more, and a December 2026 preprint by Lihao Xu works instead in a bit-query model with different bounds.",
    "The O(n^(5/3)) bound is not known to be optimal. The best lower bound in the paper is Ω(n^(3/2)) queries, and the paper lists a better lower bound as an open problem.",
    "Lemma 14 of the paper proves the per-pair detection bound (1 − 1/g)² only for finite domains with g elements, although the abstract states the result for any integral domain."
  ],
  misconceptions: [
    "“Quantum computers multiply matrices faster.” This algorithm verifies a product; it does not compute one. The output-sensitive results help only when the product has few nonzero entries, and Le Gall and Nishimura put the straightforward quantum-search approach to products over semirings at Õ(n^(5/2)) time.",
    "“Grover search over entries gives n.” Searching n² entries takes about n iterations, but checking one entry costs n operations, so plain Grover gives about n², not n.",
    "“Freivalds is fast enough, so there is nothing to gain.” Classically Freivalds is optimal up to constants, since a verifier that skips an entry of C cannot rule out an error there; the quantum gain is exactly that a search does not have to read every entry."
  ],
  howItCompares: [
    "Against Freivalds: n^(5/3) against n² time. With the operation counts used in the deep sections, the walk overtakes Freivalds at matched 99% success somewhere between n = 300 and n = 1,000, and does about 16 times less work at n = 10⁶, before any hardware overhead.",
    "Against the Grover-based n^(7/4) verifier: the walk wins by n^(1/12), a factor of about 3.2 at n = 10⁶. The Grover version is the one simulated in Qiskit.",
    "Against element distinctness: both store data for a subset and walk on Johnson graphs, and both balance setup against walk length. Element distinctness reaches its lower bound N^(2/3); matrix verification still has a gap between n^(3/2) and n^(5/3)."
  ],
  whyItMatters: [
    "It is a clean case where a quantum walk gives a provable speed-up for a linear-algebra task without any special input encoding: the input is just the entries.",
    "Its open lower-bound question, n^(3/2) against n^(5/3), is one of the remaining gaps in query complexity for a natural problem."
  ],
  faq: [
    { q: "What is the quantum complexity of verifying a matrix product?", a: "Buhrman and Špalek give O(n^(5/3)) time with bounded error and prove an Ω(n^(3/2)) query lower bound. The exact exponent between 1.5 and about 1.667 is not settled in the sources checked for this page." },
    { q: "How does Freivalds’ algorithm work and how fast is it?", a: "Choose a random 0/1 vector r, compute A(Br) and Cr with three matrix–vector products (3n² multiplications) and compare. If AB = C they always agree; if not, they differ with probability at least 1/2, and repeating k times lowers the error to 2^(−k)." },
    { q: "Why can’t Grover search just look for the wrong entry?", a: "It can, but checking one entry of AB costs a dot product of length n, and there are n² entries, so the search costs about n × n = n² operations. The walk algorithm saves by testing a whole k × k block with one stored scalar." },
    { q: "Where does the exponent 5/3 come from?", a: "Setting up one block pair costs about kn, the walk needs about n/√k steps of cost n each, and the two terms are equal when k = n^(2/3), which makes each of them n^(5/3)." },
    { q: "Is there a faster algorithm for Boolean matrices?", a: "For Boolean (AND–OR) products Buhrman and Špalek give O(n√m) time, which is n^(3/2) for square matrices, and the best query lower bound in the sources opened here is Ω̃(n^(19/18)) by Childs, Kimmel and Kothari." },
    { q: "Has anyone run it on a quantum computer?", a: "No hardware run was found. A 2022 paper by Elton Pinto simulated the older Grover-based verifier for binary matrices in Qiskit Aer and concluded that it cannot show an advantage on current hardware." }
  ],
  related: ["quantum-element-distinctness", "quantum-walk-search", "grovers-algorithm", "quantum-triangle-finding", "quantum-amplitude-amplification", "quantum-fingerprinting"],
  lessonLinks: [
    { slug: "quantum-walks-explained", title: "Quantum Walks: How a Quantum Particle Spreads Faster Than a Random Walker" },
    { slug: "amplitude-amplification", title: "Amplitude Amplification" },
    { slug: "grovers-algorithm", title: "Grover’s Algorithm" },
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" },
    { slug: "big-o-and-complexity-basics", title: "Big-O and Complexity Basics" }
  ],
  termLinks: [
    { slug: "quantum-walk", title: "Quantum Walk" },
    { slug: "query-complexity", title: "Query Complexity" },
    { slug: "amplitude-amplification", title: "Amplitude Amplification" },
    { slug: "bpp", title: "BPP (Bounded-Error Probabilistic Polynomial Time)" },
    { slug: "quantum-oracle", title: "Quantum Oracle" }
  ],
};
