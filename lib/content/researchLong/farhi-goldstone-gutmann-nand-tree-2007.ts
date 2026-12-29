import type { ResearchLong } from "../researchTypes";

export const farhiGoldstoneGutmannNandTree2007Long: ResearchLong = {
  background: [
    "A NAND gate outputs 0 only when both of its inputs are 1. Stack such gates into a full binary tree of depth n and feed N = 2ⁿ input bits into the leaves, and the bit that comes out at the top is the value of a NAND tree. The same object describes a two-player game in which every position offers two moves: a node has value 1 exactly when the player to move there can force a win. Evaluating the tree is therefore the simplest model of solving a game by search.",
    "The cost that matters in this problem is how many leaves an algorithm must look at. A deterministic reader can be forced to look at all N. A randomized reader that evaluates a random child first and skips the other child whenever the first one already settles the gate does better, and the 2010 SIAM Journal on Computing paper by Ambainis, Childs, Reichardt, Špalek and Zhang summarises the classical picture: expected time of order N^(log₂((1 + √33)/4)), about N^0.754 in their rounding, from Snir (1985) and Saks and Wigderson (1986), and optimal even for algorithms allowed to err, by Santha (1995).",
    "On the quantum side two facts were known by 2007. Grover search computes the OR of N bits, a tree of depth one, with order √N queries. Barnum and Saks had posted in January 2002 a proof that any read-once formula, which includes every balanced NAND tree, needs at least order √N quantum queries. What was missing was an algorithm reaching that bound for deep trees. Farhi, Goldstone and Gutmann state in their introduction that no quantum algorithm known to them improved on the classical query count for the full binary tree, so the gap between √N and N^0.753 was open.",
    "The three authors came to the problem from quantum walks and physics rather than from circuit design. Farhi and Gutmann’s 1998 decision-tree paper and the 2003 glued-trees paper, both summarised on this site, had already used continuous-time walks on trees. The NAND tree paper applies the same view: treat the input as part of a Hamiltonian, let a particle move on a graph, and read the answer from where the particle ends up.",
  ],
  whatTheyDid: [
    "First they fixed a model. In the Hamiltonian oracle model the input bits b₁…b_N are not returned by a gate. Instead the oracle is a Hamiltonian H_O, a sum of N terms acting on orthogonal subspaces, where term j takes one of two forms chosen by b_j and has norm at most 1. An algorithm may evolve its state under g(t)·H_O + H_A(t), where |g(t)| ≤ 1 and H_A(t) is any Hamiltonian that does not depend on the input. The cost is the total evolution time, the continuous-time counterpart of a query count.",
    "Next they built a graph. The input-independent part, the driver, is minus the adjacency matrix of a full binary tree of depth n whose root is joined to site 0 of a long line, the runway, with sites numbered from −M to M. The oracle part adds one partner site for each leaf and joins leaf j to its partner when b_j = 1, leaving them unjoined when b_j = 0. The whole Hamiltonian is then minus the adjacency matrix of the combined graph, so the algorithm is a continuous-time quantum walk, and each graph site is a computational basis state.",
    "Then they studied scattering. On the runway away from site 0, plane waves have energy E(θ) = −2 cos θ. A wave coming in from the left is partly transmitted and partly reflected at the junction, and the paper writes the transmission amplitude as T(E) = 2i sin θ / (2i sin θ + y(E)), where y(E) is the ratio of the wave’s amplitude at the root to its amplitude at runway site 0. Every tree node has a similar ratio Y, fixed by its two children through Y = −1/(E + Y′ + Y″).",
    "The central observation is what this recursion does as E approaches 0 from above. A leaf with bit 0 has Y → −∞ and a leaf with bit 1 has Y → 0. Reading Y = 0 as logical 1 and Y = −∞ as logical 0, the recursion is exactly a NAND gate, so y(0) carries the tree’s value: T(0) = 1 when the tree evaluates to 1 and T(0) = 0 when it evaluates to 0. Section 3 of the paper then controls how fast T(E) moves away from T(0) for small nonzero E, which is where the √N comes from.",
    "Finally they assembled the algorithm and proved a lower bound. The start state is a flat packet of length L = γ√N on the left half of the runway, ending at site 0; it evolves for time L/2; and the measurement asks whether the particle is to the right of site 0. In Section 5 they show that the parity of about √N bits can be embedded in a Hamiltonian NAND tree and adapt the hybrid argument of Bennett, Bernstein, Brassard and Vazirani to continuous time, giving an Ω(√N) lower bound on the time of any algorithm in the model.",
  ],
  results: [
    "The quantitative statement the whole paper rests on is a table in Section 3, which we read in the full text. For energies with |E| < 1/(16√N): if the tree evaluates to 0, then |y| > 1/(4√N·|E|) and |T| < 8√N·|E|; if it evaluates to 1, then |y| < 4√N·|E| and |T − 1| < 3√N·|E|. In words, inside a window of width of order 1/√N around zero energy, the tree behaves almost exactly like a perfect reflector or a perfect conductor.",
    "The width of that window comes from a coefficient that the authors track level by level up the tree. They show it can barely more than double every two levels, so after n levels it grows like 2^(n/2) = √N, and they bound it by 4·2^(n/2) at the bottom. A gate-by-gate doubling would have given N instead of √N; this halving of the exponent is the technical core of the paper.",
    "Section 4 turns the window into a run time. The packet must be long, L ≫ 1/ε, so that its energy spread fits inside the window of width ε = 1/(16√N), and the error terms the authors list are O(1/√(Lε)), O(D·√(ε/L)) and O((ε/L)^(1/4)) with D = 8√N. With L = γ√N, the first two become 4/√γ and 2/√γ (computed for this page) and the third shrinks as N grows, so the error is O(1/√γ) independent of N. The packet moves at group velocity 2 at θ = π/2, so the run time L/2 lets it travel exactly one packet length, across the junction.",
    "The lower bound in Section 5 bounds how fast the states for neighbouring inputs can separate. Summed over neighbouring pairs, the squared distance grows at rate at most 4·2^K, so after time T it is at most 4·2^K·T, while a successful algorithm needs at least 2^K·K·δ. Hence T ≥ Kδ/4, and with K of order √N the algorithm is optimal up to a constant factor.",
    "The arXiv record shows that version 1 (14 February 2007) had a slightly weaker run time and that version 2 (22 February 2007) reached √N “by slight sharpening of estimates in section 3”, in the authors’ words. Childs, Cleve, Jordan and Yonge-Mallo’s abstract, posted on 16 February, quotes the first version’s O(√(N log N)).",
  ],
  limitations: [
    "The result lives in the Hamiltonian oracle model, not the standard query model, and the authors say so in their conclusion. Being allowed to switch the oracle on with a continuous strength and to add any input-independent Hamiltonian is a different resource from calling a query gate a whole number of times. Converting the algorithm cost a small extra factor, worked out by others in the following weeks.",
    "The paper covers only the balanced binary NAND tree. Unbalanced trees, trees with other fan-in and general AND-OR formulas were handled later by Childs, Reichardt, Špalek and Zhang, by Ambainis, and in their merged paper. The wave picture needs the runway to be long, of order L² sites in the paper’s analysis, though this costs space, not time.",
    "The O(1/√γ) error bound comes with unstated constants, so the paper does not say how large γ must be for, say, a 1/3 error. Our calculation for this page shows why γ must be well above 16: a flat packet of length γ√N still has 69 percent of its energy weight outside the paper’s window at γ = 32 and 14 percent at γ = 128, whatever N is.",
    "The speedup is polynomial, from about N^0.754 to N^0.5, and the paper counts oracle time only. The cost of building the oracle, for example a reversible circuit that scores a game’s final positions, is outside the analysis, and no claim is made about real games such as chess.",
  ],
  legacy: [
    "The conversion to standard queries came fast. Childs, Cleve, Jordan and Yonge-Mallo posted on 16 February 2007 that the algorithm can be simulated with N^(1/2+ε) ordinary queries for any fixed ε > 0. Childs, Reichardt, Špalek and Zhang posted on 2 March a coined-walk algorithm for every NAND formula in time N^(1/2+o(1)), with O(√N) queries for approximately balanced ones, and Ambainis posted on 26 April an O(√N)-query discrete algorithm for balanced binary NAND formulas. The last two were merged for FOCS 2007 and appeared in SIAM Journal on Computing in 2010.",
    "Reichardt and Špalek generalized the method in October 2007 to formulas over all two- and three-bit gates, through a correspondence between span programs and weighted bipartite graphs, and showed it optimal for the balanced ternary majority formula, whose classical complexity they note is still unknown. Reichardt’s 2010 paper “Reflections for quantum query algorithms” then showed that every Boolean function can be evaluated optimally by alternating a fixed reflection with a query reflection, so that the general adversary bound is tight and span programs are equivalent to query algorithms.",
    "The journal version appeared in Theory of Computing on 23 December 2008. Childs’s lecture notes on quantum algorithms, dated 17 April 2025, place formula evaluation and games in their chapter on span programs, which is where the problem now sits in teaching. In 2020 Wang and coauthors reported a photonic chip that runs the pass-or-bounce mechanism for four input bits with laser light; it tested the physics, not a speedup.",
  ],
  keyNumbers: [
    { label: "Run time", value: "Proportional to √N in the Hamiltonian oracle model (authors’ result, version 2 of 22 February 2007)" },
    { label: "Lower bound", value: "Ω(√N) for every algorithm in that model; T ≥ Kδ/4 with K of order √N (paper, Section 5)" },
    { label: "Energy window", value: "|E| < 1/(16√N), for example 1/512 ≈ 0.00195 at N = 1,024 (paper; example computed for this page)" },
    { label: "Transmission bounds in the window", value: "|T| < 8√N·|E| for value 0; |T − 1| < 3√N·|E| for value 1 (paper, Section 3 table)" },
    { label: "Packet and time", value: "Length γ√N with γ ≫ 1, run time γ√N/2, group velocity 2 (paper, Section 4)" },
    { label: "Error", value: "O(1/√γ), independent of N; the two leading terms equal 4/√γ and 2/√γ (computed for this page from the paper’s terms)" },
    { label: "Classical randomized cost", value: "Order N^0.7537, exponent log₂((1 + √33)/4) computed for this page; the paper rounds it to N^.753" },
    { label: "Largest deviation found, N = 16", value: "|T|/(√N·E) = 3.5 against the bound 8; |T − 1|/(√N·E) = 0.881 against 3, over all 65,536 inputs (computed for this page)" },
    { label: "Journal record", value: "Theory of Computing 4, article 8, pp. 169–190; received 6 June 2008, published 23 December 2008" },
  ],
  howToRead: [
    "Read the introduction and Section 4 first. Section 4, “Putting it all together”, is short and gives the algorithm in four lines: the packet, its length γ√N, the run time L/2 and the projection onto the right half of the runway. Then read Section 2 for the runway: the dispersion E = −2 cos θ, the definition of y(E) as a ratio of amplitudes, and the transmission formula. With those in hand, the Section 3 table of bounds is the one place to slow down.",
    "The notation is light. A ket such as |r⟩ is runway site r; |E⟩ is an energy eigenstate; Y, Y′ and Y″ are the amplitude ratios at a node and its two children; ε and D are the window width and slope that Section 4 sets to 1/(16√N) and 8√N. The figures that matter are the early ones that draw the tree, partner sites and runway. Figures 13 to 15 show the small parity trees used in the lower bound.",
    "Appendix A holds the detailed error bounds and can be skipped on a first reading. Section 5 is self-contained and worth reading separately if you know the hybrid argument from the BBBV paper, since it is that argument redone with a time derivative.",
  ],
  faq: [
    {
      q: "What problem does the Farhi–Goldstone–Gutmann NAND tree paper solve?",
      a: "It gives a quantum algorithm that outputs the value of a balanced binary tree of NAND gates with N input leaves in time proportional to √N, in the Hamiltonian oracle model, and proves that order √N is necessary in that model. The best classical randomized algorithm needs order N^0.7537, which papers round to N^0.753 or N^0.754.",
    },
    {
      q: "Is this a quantum query algorithm?",
      a: "Not as published. The authors state in their conclusion that the algorithm is a continuous-time quantum walk and not in the quantum query model. Childs, Cleve, Jordan and Yonge-Mallo showed within days that it converts to N^(1/2+ε) standard queries for any fixed ε > 0.",
    },
    {
      q: "Why is the wave sent in at energy zero?",
      a: "At E = 0 each node’s amplitude ratio is either 0 or minus infinity, and the recursion Y = −1/(E + Y′ + Y″) becomes a NAND gate. Zero is the middle of the runway’s band of energies from −2 to 2, not the ground state.",
    },
    {
      q: "Where does the √N come from?",
      a: "From the width of the energy window, 1/(16√N), inside which the tree acts as a clean reflector or conductor. A packet narrow enough in energy to fit in that window must be of length order √N, and crossing the junction takes time proportional to its length.",
    },
    {
      q: "What changed between the two arXiv versions?",
      a: "The comment on version 2, dated 22 February 2007, says the run time was improved to √N by slightly sharpening the estimates in Section 3. Version 1, of 14 February, had the run time that Childs and coauthors quote as O(√(N log N)).",
    },
    {
      q: "How was the lower bound proved?",
      a: "By showing that the parity of about √N bits can be written as a Hamiltonian NAND tree problem, and by a continuous-time version of the hybrid argument: the states for inputs that differ in one bit separate at a bounded rate, which gives T ≥ Kδ/4 for K bits.",
    },
    {
      q: "Did this paper lead to span programs?",
      a: "Indirectly. The discrete versions by Childs, Reichardt, Špalek, Zhang and by Ambainis led Reichardt and Špalek to their 2007 span-program formula algorithm, and Reichardt’s 2010 work showed span programs match the general adversary bound for every Boolean function.",
    },
    {
      q: "Has the algorithm been run on hardware?",
      a: "Only its mechanism. Wang and coauthors reported in 2020, published in Physical Review Letters, a femtosecond-laser-written photonic chip that solves four-input NAND trees with ordinary laser light. That is far too small for any speedup.",
    },
  ],
  relatedAlgorithms: ["nand-tree-evaluation", "glued-trees-quantum-walk", "quantum-walk-search", "grovers-algorithm"],
  relatedHardware: [],
  relatedTerms: ["quantum-walk", "query-complexity", "quantum-oracle", "hamiltonian"],
  relatedIndustries: [],
  lessonLinks: [
    { slug: "quantum-walks-explained", title: "Quantum Walks: How a Quantum Particle Spreads Faster Than a Random Walker" },
    { slug: "quantum-complexity-theory", title: "Quantum Complexity Theory" },
    { slug: "binary-numbers-and-boolean-logic", title: "Binary Numbers and Boolean Logic" },
  ],
  relatedPapers: ["farhi-gutmann-decision-trees-1998", "childs-exponential-speedup-quantum-walk-2003", "ambainis-quantum-adversary-lower-bounds-2000", "grover-database-search-1996"],
};
