import type { ResearchLong } from "../researchTypes";

export const ambainisQuantumAdversaryLowerBounds2000Long: ResearchLong = {
  background: [
    "Most of what is proved about quantum speed-ups is proved in the query model. The input is a string x₁ … x_N that the algorithm cannot read directly; it can only ask a black box for the value at a position i, and the cost is the number of such questions. Gates between queries are free. In this model lower bounds can actually be proved, unlike for running time, where P versus NP stays open.",
    "Before 2000 there were two general ways to show that a quantum algorithm needs many queries. Bennett, Bernstein, Brassard and Vazirani had used a hybrid argument in 1997 to show that search over N items needs on the order of √N queries, so Grover’s algorithm cannot be beaten by more than a constant. Beals, Buhrman, Cleve, Mosca and de Wolf had shown in 1998 that the acceptance probability of a T-query algorithm is a polynomial of degree at most 2T in the input bits, so a function that is hard to approximate by low-degree polynomials needs many queries.",
    "Each method had blind spots. The hybrid argument was tied to search-like problems. The polynomial method needs a degree bound, and for many natural functions nobody knew how to prove one. Ambainis’s introduction names two problems where neither tool gave the expected answer: computing an AND of ORs, which a two-level version of Grover’s algorithm solves with O(√N log N) queries, and inverting a permutation, where the task is to find the position i at which x_i = 1. For both, √N was the natural guess for the lower bound, and no proof was known.",
    "Classical computer science had a third tool, the adversary argument. An imagined opponent answers the algorithm’s queries and keeps changing the hidden input, as long as it stays consistent with the answers already given, so that the algorithm cannot be sure of the answer until it has asked many questions. This does not carry over to quantum algorithms directly, because a quantum algorithm asks about many positions at once in superposition. Ambainis’s paper, posted to arXiv on 24 February 2000 and presented at STOC 2000, made the opponent quantum.",
  ],
  whatTheyDid: [
    "The central move is to add a second register that holds the input. Instead of running the algorithm on one input, Ambainis runs it on an equal-weight superposition of inputs from two sets: X, inputs whose answer is 0, and Y, inputs whose answer is 1, with the superposition split half and half between them. At the start the algorithm’s workspace is not correlated with the input register. At the end, if the algorithm answers correctly with probability at least 1 − ε on every input, the workspace must reveal whether the input came from X or from Y, so the two registers must be entangled.",
    "To measure that entanglement, the paper looks at the reduced density matrix ρ_k of the input register after k queries and adds up the sizes of its off-diagonal entries over a chosen set R of pairs (x, y) with x in X and y in Y. Call the sum S_k. Before any query the entries are as large as they can be. Lemma 1 shows that after the last query each such entry has shrunk to at most 2√(ε(1−ε)) times its starting size, because the final states for x and y must be nearly orthogonal. So the sum must fall by a fixed fraction of its starting value.",
    "The second half bounds how fast the sum can fall. A query changes only the entries for pairs that differ at the position being asked about, and an inequality between arithmetic and geometric means caps the total change per query. The caps depend on four counts: every x is related to at least m inputs in Y, every y to at least m′ inputs in X, and for any input and any position i, at most ℓ (for x) or ℓ′ (for y) of its partners differ from it at i. Dividing the required total drop by the largest drop per query gives Theorem 2: any algorithm with error ε below 1/2 needs Ω(√(mm′/(ℓℓ′))) queries.",
    "Theorem 6 sharpens this. Instead of the product of the two worst cases ℓ and ℓ′, it uses ℓ_max, the largest value of ℓ_{x,i}·ℓ_{y,i} over related pairs and over positions where the pair differ. It also allows the input variables to take values from any finite set, not just 0 and 1. Section 7 then compares the method with Grover’s own optimality argument, which tracks a sum of squared distances between final states, and shows that the two quantities are closely related.",
  ],
  results: [
    "For search (Theorem 1), the method recovers the known Ω(√N) bound in a short proof that uses the N inputs with a single 1. Section 5.2 shows that Theorem 2 implies the earlier block-sensitivity bound Ω(√bs(f)) by relating one input to the inputs obtained by flipping each of its sensitive blocks, so m = bs(f) and m′ = ℓ = ℓ′ = 1.",
    "Theorem 4 gives the first new result: an AND of √N ORs, each over √N bits, needs Ω(√N) queries. Inputs with exactly one 1 in every block are related to inputs that have one block cleared, and the paper computes m = m′ = √N and ℓ = ℓ′ = 1. Since the two-level Grover algorithm uses O(√N log N) queries, the bound is tight up to the logarithm.",
    "Theorem 7 gives the second: finding the position of 1 in a permutation needs Ω(√N) queries. Here Theorem 2 by itself gives nothing useful, because the counts ℓ and ℓ′ are both large, and Theorem 6 is needed. The relation swaps the position of 1 between an even and an odd index, and the paper computes m = m′ = n/2 and ℓ_max = n/2.",
    "The paper also reproves, in a uniform way, Nayak and Wu’s Ω(1/ε) bound for finding an approximate median, and states that Theorem 2 gives Ω(N) for majority and parity. In every case the proof is the same: choose X, Y and R, count, and divide.",
  ],
  limitations: [
    "Everything is in the query model. A bound of Ω(√N) queries says nothing about how many gates, how much memory or how much wall-clock time an algorithm needs, and nothing about problems whose input is given explicitly rather than as a black box. Factoring is the standard reminder: Shor’s algorithm wins by using structure that a black-box argument never sees.",
    "The paper is direct about its own gaps. For the collision problem it states that no quantum lower bound beyond the trivial one was known and that its argument does not carry over. It could not reprove the ordered-search lower bound, and it doubted that the technique helps for search with very small error. Some of these gaps were later closed by other methods: Høyer, Lee and Špalek note in 2007 that the tight Ω(N^(2/3)) bound for element distinctness, due to Aaronson and Shi, came from the polynomial method.",
    "The constant in front is weak at the usual error rate. In the normalised form used later, the bound is multiplied by (1 − 2√(ε(1−ε)))/2, which is about 0.029 at ε = 1/3, computed for this page. The method proves the right order of growth, not a usable count for small inputs.",
    "With positive weights only, the method has ceilings that later papers made precise. Zhang showed in 2003 that for total Boolean functions these bounds cannot exceed √(C₀(f)·C₁(f)), the geometric mean of the certificate complexities, and that the AND-OR tree’s √N bound cannot be improved by them. For element distinctness, where one certificate has size 2, this caps the method near √N while the true answer is N^(2/3).",
  ],
  legacy: [
    "Within a few years the method grew weighted versions. Ambainis himself, in a 2003 paper, used pairs with different weights to exhibit a function whose quantum query complexity is Ω(M^1.321) where M is its polynomial degree, the first superlinear gap between the two lower-bound methods. Barnum, Saks and Szegedy wrote the bound as a ratio of spectral norms, Zhang and Laplante and Magniez gave further variants, and in 2004 Špalek and Szegedy proved that all four are the same quantity.",
    "Høyer, Lee and Špalek showed in 2006 that letting the adversary matrix have negative entries gives a strictly stronger bound, ADV±, which still lower-bounds query complexity, composes well, and escapes both the certificate and property-testing barriers. Reichardt then proved in 2009 that ADV± is tight up to a logarithmic factor for every Boolean function, by turning the dual of its semidefinite program into a span program and a quantum walk algorithm. Lee, Mittal, Reichardt, Špalek and Szegedy extended this in 2011 to Q(f) = Θ(ADV±(f)) for all functions with finite input and output sets.",
    "So a technique introduced to prove impossibility became, in its general form, an exact description of quantum query complexity, and its dual became a way to design algorithms. Belovs’s learning graphs and the optimal formula-evaluation algorithms behind the NAND-tree page on this site come from that dual side. Belovs and Špalek’s 2012 Ω(n^(k/(k+1))) bound for k-sum shows the lower-bound side still producing tight results that the polynomial method had not.",
  ],
  keyNumbers: [
    { label: "arXiv posting", value: "24 February 2000, quant-ph/0002066, single version (arXiv abstract page)" },
    { label: "Main bound (Theorem 2)", value: "Ω(√(mm′/(ℓℓ′))) queries for any error ε < 1/2 (paper)" },
    { label: "AND of √N ORs of √N bits", value: "Ω(√N) lower bound against an O(√N log N) two-level Grover algorithm (paper, Theorem 4 and Section 5.3)" },
    { label: "Inverting a permutation", value: "Ω(√N), using Theorem 6 with m = m′ = n/2 and ℓ_max = n/2 (paper, Theorem 7)" },
    { label: "Error constant (1 − 2√(ε(1−ε)))/2", value: "0.029 at ε = 1/3, 0.200 at ε = 0.1, 0.400 at ε = 0.01 (computed for this page)" },
    { label: "AND of four ORs on 16 bits", value: "256 inputs per side, 1,024 related pairs, bound √(4·4/(1·1)) = 4 (computed for this page)" },
    { label: "Degree versus query gap", value: "Ω(M^1.321) for a function of degree M (Ambainis 2003 abstract); log₂ 2.5 = 1.3219 (computed for this page)" },
    { label: "Negative weights", value: "ADV±(f) = Ω(ADV(f)^1.098) for a monotone function (Høyer, Lee, Špalek 2007 abstract)" },
    { label: "Tightness", value: "Q(f) = Θ(ADV±(f)) for every function with finite input and output sets (Lee et al. 2011, Theorem 1.1)" },
  ],
  howToRead: [
    "Section 3, “The main idea”, is two pages and carries the whole method: read it first, with a pen, and check that you can say why the off-diagonal entries of the input register’s density matrix must shrink. Then read Section 4, where the idea is applied to search with every step written out, before the general Theorem 2 in Section 5.1.",
    "The notation you need is light: a density matrix, the partial trace over the algorithm’s workspace, and the Cauchy–Schwarz and arithmetic–geometric mean inequalities. The paper has no figures that matter; the important objects are the four counts m, m′, ℓ and ℓ′, and it helps to compute them yourself for a small case such as the 16-bit example in the deep profile below.",
    "If you come to the paper from later work, translate as you go: the relation R is the support of a 0-1 adversary matrix Γ, √(mm′) is a lower estimate of its spectral norm, and √(ℓℓ′) is an upper estimate of the norms of its pieces Γ_i. Section 6 on permutations is worth reading last, because it shows why the product ℓℓ′ can be far too pessimistic.",
  ],
  faq: [
    {
      q: "What is the quantum adversary method?",
      a: "It is a way to prove that any quantum algorithm needs at least a certain number of queries to its input. You choose inputs with answer 0, inputs with answer 1, and a relation pairing inputs that are hard to tell apart, then count how many partners each input has and how many of those differ at any one position. Ambainis’s Theorem 2 turns those four counts into a lower bound of order √(mm′/(ℓℓ′)).",
    },
    {
      q: "Why is the adversary called quantum?",
      a: "In the classical argument an opponent changes the input as the algorithm runs. In Ambainis’s version the opponent is a register that holds a superposition of inputs, and the algorithm runs on all of them at once. The bound comes from the fact that the algorithm must become entangled with that register to answer correctly, and each query can add only a limited amount of entanglement.",
    },
    {
      q: "Did this paper prove Grover’s algorithm optimal?",
      a: "No. Bennett, Bernstein, Brassard and Vazirani had already shown in 1997 that search needs on the order of √N queries. Ambainis gave a shorter proof of the same fact as a warm-up in Section 4, and his new results were for the AND of ORs and for inverting a permutation.",
    },
    {
      q: "How is the adversary method different from the polynomial method?",
      a: "The polynomial method bounds queries by the degree of a polynomial that approximates the function; the adversary method bounds them by how fast queries can separate related inputs. Neither contains the other in the positive-weight form: element distinctness is easier with polynomials, and Ambainis showed in 2003 a function with degree M that needs Ω(M^1.321) queries, which only the adversary side sees.",
    },
    {
      q: "Is the adversary bound tight?",
      a: "The 2000 version is not always tight. The negative-weight version introduced by Høyer, Lee and Špalek is: Reichardt proved in 2009 that it matches quantum query complexity up to a logarithmic factor for Boolean functions, and Lee, Mittal, Reichardt, Špalek and Szegedy proved in 2011 that it matches up to a constant factor for all functions with finite input and output sets.",
    },
    {
      q: "What does the bound say for a realistic error rate?",
      a: "In the normalised form used today the bound is multiplied by (1 − 2√(ε(1−ε)))/2. At ε = 1/3 that is about 0.029, so for search over 2³⁰ items the proven lower bound is about 937 queries, while Grover’s algorithm uses 25,735 iterations; both figures were computed for this page. The method fixes the growth rate, not the exact count.",
    },
  ],
  relatedAlgorithms: ["grovers-algorithm", "nand-tree-evaluation", "quantum-element-distinctness"],
  relatedHardware: [],
  relatedTerms: ["query-complexity", "quantum-oracle", "oracle-separation", "bqp"],
  relatedIndustries: [],
  lessonLinks: [
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" },
    { slug: "grovers-algorithm", title: "Grover’s Algorithm" },
    { slug: "kinds-of-quantum-speedup", title: "Kinds of Quantum Speed-up" },
  ],
  relatedPapers: [
    "grover-database-search-1996",
    "bennett-bernstein-brassard-vazirani-strengths-weaknesses-1997",
    "beals-lower-bounds-by-polynomials-1998",
    "ambainis-element-distinctness-2004",
    "farhi-goldstone-gutmann-nand-tree-2007",
  ],
};
