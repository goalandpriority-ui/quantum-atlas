import type { DeepProfile } from "../deepTypes";

export const jiMipStarEqualsRe2020Deep: DeepProfile = {
  checkedOn: "December 30, 2026",
  sections: [
    {
      heading: "The statement as a promise problem about two-player games",
      body: [
        "A nonlocal game has a referee and two players, usually called Alice and Bob. The referee picks a pair of questions (x, y) from a known distribution, sends x to Alice and y to Bob, receives answers a and b, and declares a win or a loss by a known rule V(x, y, a, b). The players agree on a strategy beforehand but cannot communicate once the questions arrive. The value of the game is the best winning probability any strategy reaches. Three versions of that value matter here.",
        "The classical value allows shared randomness only. The entangled value, written val*, allows the players to share a quantum state in a tensor product of two finite-dimensional spaces and to measure their own halves; it is defined as a supremum, so it may be approached without being reached. The commuting-operator value, val^co, drops the tensor product: there is one shared Hilbert space, possibly infinite-dimensional, and the only rule is that each of Alice’s measurement operators commutes with each of Bob’s. Every tensor-product strategy is a commuting one, so val* ≤ val^co for every game.",
        "MIP* = RE is then a statement about a promise problem. Given the description of a game, decide whether val* = 1 or val* ≤ 1/2, promised that one holds. The paper shows that the halting problem reduces to this question in polynomial time, so no algorithm can answer it, and that a polynomial-time verifier can sample such games from a short description. The class RE consists of problems whose yes-instances a program will eventually confirm; coRE consists of problems whose no-instances can be confirmed. The halting problem is in RE but not in coRE.",
      ],
      bullets: [
        "Completeness: if the input is a yes-instance, honest provers win with probability 1 in the limit (val* = 1).",
        "Soundness: if the input is a no-instance, every finite-dimensional entangled strategy wins with probability at most 1/2.",
        "Any fixed gap works: the paper states the problem stays undecidable for value 1 versus at most 1 − ε, for every ε between 0 and 1.",
      ],
    },
    {
      heading: "From NEXP to the halting problem: lower bounds on MIP* before 2020",
      body: [
        "MIP* was defined to ask whether entanglement helps or hurts multiprover proofs. For a decade the known lower bound was the classical one, and the debate was whether entangled cheaters could break classical protocols. The table below lists the steps that the paper and the articles we opened credit, with the year each source gives.",
      ],
      table: {
        caption: "Lower bounds on the power of entangled-prover proofs, as reported by the sources named in the last column.",
        headers: ["Year", "Result", "Authors", "Source we opened"],
        rows: [
          ["1991", "MIP = NEXP for classical provers", "Babai, Fortnow, Lund", "Cited in the MIP* = RE introduction"],
          ["2004", "Entanglement can change the soundness of two-prover proofs; MIP* introduced", "Cleve, Høyer, Toner, Watrous", "arXiv quant-ph/0404076 abstract; MIP* = RE introduction"],
          ["2012", "NEXP ⊆ MIP*, so entangled provers do not weaken classical verification", "Ito, Vidick", "Quanta Magazine 2020; MIP* = RE introduction"],
          ["2016", "No general algorithm for the exact value of nonlocal games", "Slofstra", "Quanta Magazine 2020; JAMS 2020 paper"],
          ["2019", "NEEXP ⊆ MIP*, a strict improvement over NEXP", "Natarajan, Wright", "arXiv 1904.05870 abstract"],
          ["2019", "Recursive compression of nonlocal games", "Fitzsimons, Ji, Vidick, Yuen", "Cited as STOC 2019 in MIP* = RE"],
          ["2020", "RE ⊆ MIP*, hence MIP* = RE", "Ji, Natarajan, Vidick, Wright, Yuen", "arXiv 2001.04383"],
        ],
      },
      after: [
        "The Natarajan–Wright step already held the idea that later scaled: provers generate their own exponentially long questions by measuring a shared state, and complementary measurements stop either one from learning the other’s question. MIP* = RE makes this move recursively.",
      ],
    },
    {
      heading: "Why searching gives RE, and why commuting operators give coRE",
      body: [
        "The inclusion MIP* ⊆ RE is easy and was known before the paper. Suppose the game has val* = 1. Then there is some finite dimension d and some strategy in dimension d that wins with probability above 1/2, say 0.6. A program can list all dimensions d = 1, 2, 3, and so on, and within each dimension all strategies described to finer and finer precision, computing each one’s winning probability. On a yes-instance this search eventually finds a strategy above 1/2 and halts with yes. On a no-instance no strategy ever exceeds 1/2, so the search never halts. That is exactly the behaviour that defines RE.",
        "The commuting-operator side runs the other way. The semidefinite hierarchies of Navascués, Pironio and Acín and of Doherty, Liang, Toner and Wehner, which the paper cites, give a sequence of upper bounds that decrease to val^co. On a no-instance, where val^co ≤ 1/2 in the commuting version of the problem, some level of the hierarchy eventually certifies a bound below 1, so a program can confirm no-instances. That puts MIPco inside coRE.",
        "Put the two together. If val* and val^co were always equal, the same game value could be approached from below by searching and from above by the hierarchy, and both yes-instances and no-instances could be confirmed. Every MIP* problem would then be decidable. Since the halting problem is in MIP* and is not decidable, there must be games with val* < val^co. The paper turns this into an explicit separating example; the argument above explains why one has to exist.",
        "The paper does not prove that MIPco equals coRE. It calls that equality plausible. A single-author arXiv preprint by Junqiao Lin (October 2025) claims to prove it by adapting the compression theorem to commuting operators; it has no journal reference, so we report it as the author’s claim.",
      ],
    },
    {
      heading: "Compression in three stages, and how fast the entanglement requirement grows",
      body: [
        "The compression theorem takes a verifier V for games indexed by N = 2ⁿ and returns a verifier V′ indexed by n. The paper’s informal Theorem 2.1 lists three guarantees: if val*(V_N) = 1 then val*(V′_n) = 1; if val*(V_N) ≤ 1/2 then val*(V′_n) ≤ 1/2; and any strategy that wins V′_n with probability above 1/2 needs entanglement at least the larger of what V_N needs and 2^(2^Ω(n)). The running time drops from polynomial in N, which is exponential in n, to polynomial in n.",
        "The proof overview describes the stages in this order. Question reduction replaces the long questions of V_N with short ones: the provers receive a short seed and generate the long question themselves by measuring shared EPR pairs, with the Pauli basis test checking that they do so honestly; the paper calls these introspection games, and in the question distribution it uses a size m′ that is polylogarithmic in m. Oracularization reshapes the game so that answers can be checked consistently. Answer reduction replaces the long answers with short proofs that a fast decider can check, cutting answer length and decider time to poly(n). Anchored parallel repetition then restores the gap between 1 and 1/2 while keeping the complexity at poly(n).",
      ],
      table: {
        caption: "Illustration of the scales in one compression step, with every hidden constant set to 1. The paper states only the asymptotic forms poly(N), poly(n) and 2^(2^Ω(n)); the numbers are computed for this page and are not the paper’s.",
        headers: ["n", "N = 2ⁿ", "n² (a poly(n) cost)", "N² (a poly(N) cost)", "2^(2^n) (entanglement scale)"],
        rows: [
          ["1", "2", "1", "4", "4"],
          ["2", "4", "4", "16", "16"],
          ["3", "8", "9", "64", "256"],
          ["4", "16", "16", "256", "65,536"],
          ["5", "32", "25", "1,024", "4,294,967,296"],
          ["6", "64", "36", "4,096", "about 1.8 × 10¹⁹ (20 digits)"],
        ],
      },
      after: [
        "The last column is the point of the halting argument. At n = 10 the illustrative scale 2^(2^10) already has 309 decimal digits. When the construction applies compression again and again to itself, these requirements stack, and the paper shows that for a machine that never halts no finite dimension is enough to win with probability above 1/2.",
      ],
    },
    {
      heading: "Turning a Turing machine into a game with Kleene’s recursion theorem",
      body: [
        "The reduction needs a single game G_M for each machine M. The paper builds it from a verifier that refers to its own compressed form. On index n, its decider first simulates M for n steps. If M has halted by then, it accepts every answer, so that game is trivially won. If not, it runs Compress applied to this very verifier and returns that verifier’s verdict at the smaller index. Kleene’s recursion theorem, the computability result that any program may be given access to its own source code, makes the self-reference legal. The game G_M is the fixed point of this construction.",
        "A toy trace shows how the two cases separate. This trace is an illustration, not an example from the paper. Take a machine that halts after T = 3 steps.",
      ],
      bullets: [
        "Index n = 3 or more: the simulation of M for n steps sees it halt, the decider accepts every answer, and the value is 1.",
        "Index n = 2: M has not halted after 2 steps, so the decider defers to the compressed verifier, which simulates the game at index 2² = 4 or larger. That game has value 1, and compression keeps value 1, so index 2 also has value 1.",
        "Index n = 1: the same deferral reaches index 2, already shown to have value 1, so index 1 has value 1. The induction covers every n.",
        "A machine that never halts: every index defers to a larger one, and every deferral raises the entanglement needed to beat 1/2 by the 2^(2^Ω(n)) bound. No finite-dimensional strategy meets all the requirements, so val* ≤ 1/2.",
      ],
      after: [
        "Compression must keep value exactly 1, or errors would pile up along the chain, and must keep the gap at 1/2 at every level, which is why parallel repetition is part of every step. The paper’s Section 12 is devoted to this gap-preserving form.",
      ],
    },
    {
      heading: "Worked example: the magic square game played with two Bell pairs",
      body: [
        "The magic square game is the smallest game in which entangled players win with certainty and classical players cannot. The full text of MIP* = RE has a subsection on it within its section on low-degree tests. We use it here because it shows, in nine cells, the property the compression proof needs at scale: perfect quantum strategies that no classical plan can copy. The square and the numbers below were built and checked for this page.",
        "Rules: the referee picks a row r and a column c, each uniformly from 1 to 3. Alice fills row r with three entries ±1 whose product is +1. Bob fills column c with three entries ±1 whose product is −1. They win if they agree on the shared cell (r, c).",
        "Why classical players lose sometimes: a deterministic strategy is a full 3 × 3 grid for Alice and another for Bob. If they always agreed, one grid would satisfy all six rules. The product of its nine entries taken row by row would be (+1)³ = +1, and taken column by column would be (−1)³ = −1, which is impossible. So at least one of the nine question pairs loses, and the best is 8/9. A concrete 8/9 strategy: Alice fills every row from the grid with rows (+1, +1, +1), (+1, +1, +1), (−1, −1, +1); Bob uses the same grid for columns 1 and 2 and answers (+1, +1, −1) for column 3. They disagree only on cell (3, 3).",
        "The quantum strategy uses two Bell pairs |Φ⁺⟩ ⊗ |Φ⁺⟩, Alice holding one qubit of each and Bob the other. The square below uses Pauli operators on two qubits. We chose a version with Y in place of the usual Z entries so that it differs from the form given in other sources; rows multiply to +I and columns to −I, and the three entries in any row or column commute, so each player can measure them together.",
      ],
      table: {
        caption: "A magic square of two-qubit Pauli observables checked for this page: every row multiplies to +I, every column to −I, and entries in a line commute (NumPy check, 30 December 2026).",
        headers: ["", "Column 1", "Column 2", "Column 3", "Row product"],
        rows: [
          ["Row 1", "X ⊗ I", "I ⊗ X", "X ⊗ X", "+I"],
          ["Row 2", "I ⊗ Y", "Y ⊗ I", "Y ⊗ Y", "+I"],
          ["Row 3", "−X ⊗ Y", "−Y ⊗ X", "Z ⊗ Z", "+I"],
          ["Column product", "−I", "−I", "−I", ""],
        ],
      },
      after: [
        "Trace one round, question (row 3, column 3), cell Z ⊗ Z. Alice measures −X ⊗ Y and −Y ⊗ X on her two qubits and gets outcomes a₁ and a₂. Because the row multiplies to +I, the value of Z ⊗ Z on her side is forced to be a₁a₂, which also makes her row product +1. Bob measures the transposes of his column’s first two operators, X ⊗ X and Y ⊗ Y (both equal to their own transposes), gets b₁ and b₂, and the column rule fixes his third entry as −b₁b₂. For the state |Φ⁺⟩, measuring O on Alice’s qubit and the transpose of O on Bob’s gives identical outcomes, so his entry for Z ⊗ Z equals hers. The simulation gives winning probability 1.000000 for all nine question pairs.",
        "The transpose matters. In column 1 the transposes of I ⊗ Y and −X ⊗ Y are their negatives, because the transpose of Y is −Y. A Bob who forgot to transpose would flip signs on those cells and lose them.",
      ],
      code: {
        caption: "Brute-force check of the classical value of the magic square game over all 64 × 64 deterministic strategy pairs. Run on 30 December 2026 with Python 3.13 and NumPy 2.5.3. Output: strategy pairs: 4096; best score out of 9: 8 -> 0.8889; pairs scoring 9: 0; pairs scoring 8: 144.",
        lines: [
          "import itertools",
          "import numpy as np",
          "",
          "def fills(target):",
          "    return [t for t in itertools.product([1, -1], repeat=3)",
          "            if t[0] * t[1] * t[2] == target]",
          "",
          "alice = list(itertools.product(fills(+1), repeat=3))  # rows: product +1",
          "bob = list(itertools.product(fills(-1), repeat=3))    # columns: product -1",
          "",
          "wins = np.array([[sum(a[r][c] == b[c][r] for r in range(3) for c in range(3))",
          "                  for b in bob] for a in alice])",
          "print(\"strategy pairs:\", wins.size)",
          "print(\"best score out of 9:\", wins.max(), \"->\", round(wins.max() / 9, 4))",
          "print(\"pairs scoring 9:\", int((wins == 9).sum()))",
          "print(\"pairs scoring 8:\", int((wins == 8).sum()))",
        ],
      },
    },
    {
      heading: "How much noise the perfect strategy tolerates, and what a 2022 experiment measured",
      body: [
        "Perfect play needs perfect Bell pairs. Replace each pair by a Werner state, v|Φ⁺⟩⟨Φ⁺| + (1 − v)I/4, where v is the visibility. For our square, the cell being compared is a two-qubit Pauli operator acting on one pair (weight 1: X ⊗ I, I ⊗ X, I ⊗ Y, Y ⊗ I) or on both pairs (weight 2: the other five cells). The correlation between Alice’s and Bob’s values for a cell is v raised to its weight, so the winning probability on that cell is (1 + v)/2 or (1 + v²)/2.",
        "Averaging over the nine cells gives [4(1 + v)/2 + 5(1 + v²)/2]/9. Setting this equal to 8/9 gives 5v² + 4v − 7 = 0, whose positive root is v = (−4 + √156)/10 ≈ 0.849. Above that visibility the noisy quantum strategy beats the best classical average. A stricter target, every cell above 8/9, needs (1 + v²)/2 > 8/9, so v > √(7/9) ≈ 0.882. The full simulation of the four-qubit state agrees with these formulas at every value in the table.",
      ],
      table: {
        caption: "Magic square winning probabilities for the square above with two Werner pairs of visibility v. Computed for this page by simulating the four-qubit state (30 December 2026).",
        headers: ["Visibility v", "Weight-1 cell", "Weight-2 cell", "Average over 9 cells", "Beats 8/9 ≈ 0.8889 on average?"],
        rows: [
          ["1.00", "1.0000", "1.0000", "1.0000", "Yes"],
          ["0.95", "0.9750", "0.9512", "0.9618", "Yes"],
          ["0.90", "0.9500", "0.9050", "0.9250", "Yes"],
          ["0.849", "0.9245", "0.8604", "0.8889", "Break-even"],
          ["0.85", "0.9250", "0.8612", "0.8896", "Yes, barely"],
          ["0.80", "0.9000", "0.8200", "0.8556", "No"],
        ],
      },
      after: [
        "Xu and colleagues reported in Physical Review Letters in 2022 a photonic test of the game using photon pairs entangled in both polarization and orbital angular momentum, so that one photon pair carries the two qubits each player needs. They report 1,009,610 wins in 1,075,930 rounds, an average of 0.9384(2), which they describe as more than 247 standard deviations above the classical 8/9, and a state fidelity of 0.928(1). The authors state that every query pair was won with probability above 91%. They also state the assumptions: locality was not enforced by spacelike separation, and fair sampling was assumed because closing the detection loophole would need overall efficiency above 87.5%, which they did not reach. Fidelity is not the same quantity as our Werner visibility, so the two should not be compared directly.",
      ],
    },
    {
      heading: "From an undecidable value to Tsirelson and Connes, step by step",
      body: [
        "Isaac Goldbring’s guided tour of the Connes embedding problem, posted on arXiv in 2021, spells out how a complexity result reaches operator algebras. Connes’ question, from his 1976 paper on the classification of injective factors, asks whether every tracial von Neumann algebra embeds, preserving the trace, into an ultrapower of the hyperfinite II₁ factor; in plainer terms, whether every such algebra can be modelled to any accuracy by large matrices. Kirchberg showed it equivalent to several other conjectures, including his QWEP conjecture about C*-algebras.",
        "The chain, as Goldbring lays it out, has three links. Fritz, and independently Junge and co-authors, showed that a positive answer to Kirchberg’s problem would give a positive answer to Tsirelson’s problem, and Ozawa completed the equivalence. Fritz, Netzer and Thom showed that a positive answer to Tsirelson’s problem would make the relevant game values computable, which would make every MIP* language decidable. MIP* = RE contradicts that, so Tsirelson’s problem fails, then Kirchberg’s, then Connes’. Goldbring also gives a second route through synchronous strategies and Gödel’s completeness theorem, from joint work with Bradd Hart.",
      ],
      table: {
        caption: "Questions connected to MIP* = RE and their status in the sources we opened (December 2026).",
        headers: ["Question", "Answer", "Who and when", "Source we opened"],
        rows: [
          ["Exact Tsirelson question: do perfect commuting strategies imply perfect tensor-product ones?", "No", "Slofstra (posted 2016; JAMS 33, 1–56, 2020)", "AMS journal page"],
          ["Approximate Tsirelson problem: is the closure of tensor-product correlations equal to the commuting set?", "No", "Ji, Natarajan, Vidick, Wright, Yuen (2020)", "arXiv 2001.04383"],
          ["Connes embedding problem (1976)", "No; no specific counterexample algebra named", "Same paper, via the chain above", "arXiv 2001.04383; Goldbring guided tour"],
          ["Is MIPco equal to coRE?", "Left open in the paper; a 2025 preprint claims yes", "Lin (October 2025), unreviewed", "arXiv 2510.07162"],
          ["Aldous–Lyons conjecture on invariant random subgroups", "No", "Bowen, Chapman, Lubotzky, Vidick (July 2024 preprint)", "arXiv 2408.00110"],
          ["Is every group hyperlinear?", "Open", "Listed as open by Goldbring", "Goldbring guided tour"],
        ],
      },
      after: [
        "Slofstra’s abstract also states that deciding whether a linear system game has a perfect commuting-operator strategy is undecidable, and that the weak Tsirelson problem, equivalent to Connes’, was still open when he wrote. That is the gap MIP* = RE closed.",
      ],
    },
    {
      heading: "The gap found in 2020 and how it was closed",
      body: [
        "On 5 October 2020 Lance Fortnow wrote on the Computational Complexity blog that a new version of MIP* = RE had appeared the week before, and explained why. The original proof relied on a 2016 paper by Vidick that was later found to contain a bug. The arXiv listing shows version 2 dated 30 September 2020, consistent with his account.",
        "The repair is a separate paper by the same five authors, Quantum soundness of the classical low individual degree test, posted on 27 September 2020 as arXiv 2009.12982. Its abstract says that a mistake was recently found in an earlier result, arXiv 1302.1242, on the soundness of a low-degree test against entangled provers, and that this invalidated the main result of that paper and its uses in later work, MIP* = RE among them. The new paper proves that the two-player low individual degree test is sound against quantum provers and says this is enough to re-derive the affected results, including MIP* = RE.",
        "The current full text thanks readers for pointing out typos and minor errors in a previous version; it does not describe the 2020 gap itself, so the blog post and the companion paper are the sources for that part of the history.",
      ],
    },
    {
      heading: "What the result is often said to show, and what it does show",
      body: [
        "The paper is often summarised in ways it does not support. The list separates common claims from what the sources say.",
      ],
      bullets: [
        "Claim: quantum computers can solve the halting problem. The paper says nothing of the sort. Its provers are unbounded and may need unbounded entanglement; the verifier only checks.",
        "Claim: the result shows entanglement is real. Bell tests had already done that; the Quanta article notes that such experiments are what establish entanglement in the laboratory. MIP* = RE is about mathematical models of entanglement.",
        "Claim: the commuting-operator model is wrong. The result shows the two models give different correlation sets; it does not say which one nature uses, and finite experiments cannot tell them apart directly.",
        "Claim: a specific counterexample to Connes’ conjecture is known. The refutation shows that a non-embeddable algebra exists; the sources we opened do not name one.",
        "Claim: the result is a protocol for verifying quantum computers. Verification of quantum computation with a classical client is a different line of work, such as Mahadev’s 2018 protocol, which uses cryptography and one efficient quantum prover.",
      ],
      after: [
        "Open questions remain. Whether MIPco = coRE is proved depends on how Lin’s 2025 preprint fares under review. The entanglement needed for near-optimal play in small games, the power of provers limited to efficient quantum computation, and further uses of compression in mathematics, as in the 2024 Aldous–Lyons work, are active topics.",
      ],
    },
  ],
  refs: [
    {
      title: "MIP*=RE (arXiv:2001.04383)",
      url: "https://arxiv.org/abs/2001.04383",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Abstract page: title, the five authors, subjects quant-ph, cs.CC and math.OA, submission on 14 January 2020 and version 4 dated 19 October 2026 (version 2 dated 30 September 2020 on the v2 page), and the abstract on the halting-problem reduction, Tsirelson’s problem and Connes’ conjecture. We also opened the full PDF text: affiliations, the 1 versus 1/2 reduction, the undecidability for any ε, the informal compression Theorem 2.1 with the 2^(2^Ω(n)) entanglement bound, the Kleene fixed-point construction, the MIPco ⊆ coRE remark, the history citations, and the table of contents with Sections 7.2 (magic square game) and 7.3 (Pauli basis test).",
    },
    {
      title: "MIP* = RE (Communications of the ACM 64 (11), 131–138)",
      url: "https://authors.library.caltech.edu/records/1rfm7-r8870",
      publisher: "Caltech Authors repository",
      note: "Opened 30 December 2026. Record of the journal version: Communications of the ACM volume 64, issue 11, pages 131–138, published 25 October 2021, DOI 10.1145/3485628, linked to arXiv 2001.04383; abstract describes verification of every recursively enumerable problem with two entangled provers. We also opened the Crossref entry for the DOI, which gives the same volume, issue and pages.",
    },
    {
      title: "MIP* = RE Redux",
      url: "https://blog.computationalcomplexity.org/2020/10/mip-re-redux.html",
      publisher: "Computational Complexity blog (Lance Fortnow)",
      note: "Opened 30 December 2026. Post dated 5 October 2020: a new version of the paper appeared the week before; the original proof relied on a 2016 Vidick paper later found to have a bug; the authors used a quantum analysis of a classical low-degree test (arXiv 2009.12982) instead.",
    },
    {
      title: "Quantum soundness of the classical low individual degree test",
      url: "https://arxiv.org/abs/2009.12982",
      publisher: "arXiv",
      note: "Opened 30 December 2026. Abstract page: same five authors, submitted 27 September 2020; states that a mistake was found in arXiv 1302.1242, invalidating its main result and later uses including MIP* = RE, and that the new two-player soundness result re-derives them.",
    },
    {
      title: "Landmark Computer Science Proof Cascades Through Physics and Math",
      url: "https://quantamagazine.org/landmark-computer-science-proof-cascades-through-physics-and-math-20200304",
      publisher: "Quanta Magazine (Kevin Hartnett)",
      note: "Opened 30 December 2026. Article of 4 March 2020: the timeline (Connes 1976, Tsirelson’s conjecture, Ito and Vidick 2012, Slofstra 2016, Natarajan and Wright 2019), the classical magic-square limit of about 89 percent, and quotes from Navascués (a complete surprise), Slofstra, Pérez-García, Natarajan and Vidick.",
    },
    {
      title: "Consequences and Limits of Nonlocal Strategies",
      url: "https://arxiv.org/abs/quant-ph/0404076",
      publisher: "arXiv (Cleve, Høyer, Toner, Watrous)",
      note: "Opened 30 December 2026. Abstract page: submitted 12 April 2004 (v2 January 2010); abstract states that entanglement can significantly change the soundness of two-prover interactive proof systems and gives Tsirelson-type upper bounds for restricted classes of games.",
    },
    {
      title: "NEEXP in MIP*",
      url: "https://arxiv.org/abs/1904.05870?context=cs",
      publisher: "arXiv (Natarajan, Wright)",
      note: "Opened 30 December 2026. Abstract page: submitted 11 April 2019 (v3 2 September 2019); NEEXP ⊆ MIP* improving the NEXP lower bound; provers generate exponentially long questions by measuring a shared state, and complementary measurements enforce soundness through the uncertainty principle.",
    },
    {
      title: "Tsirelson’s problem and an embedding theorem for groups arising from non-local games",
      url: "https://www.ams.org/jams/2020-33-01/S0894-0347-2019-00929-X/",
      publisher: "Journal of the American Mathematical Society (William Slofstra)",
      note: "Opened 30 December 2026. Journal page: volume 33 (2020), pages 1–56, DOI 10.1090/jams/929; abstract: negative answer for perfect strategies (commuting versus tensor product), every finitely presented group embeds in a solution group, perfect commuting strategies for linear system games undecidable, weak Tsirelson problem still open.",
    },
    {
      title: "The Connes Embedding Problem: A guided tour",
      url: "https://arxiv.org/pdf/2109.12682",
      publisher: "arXiv (Isaac Goldbring)",
      note: "Opened 30 December 2026. Full text: statement of the problem and its origin in Connes’ 1976 paper on injective factors, Kirchberg’s QWEP equivalence, the chain through Fritz, Junge and co-authors, Ozawa, and Fritz, Netzer and Thom to MIP* = RE, the model-theoretic route with Bradd Hart, and open questions such as whether every group is hyperlinear.",
    },
    {
      title: "Experimental Demonstration of Quantum Pseudotelepathy",
      url: "https://arxiv.org/pdf/2206.12042",
      publisher: "arXiv; published in Physical Review Letters 129, 050402 (2022) (Xu et al.)",
      note: "Opened 30 December 2026. Full text and abstract page: hyperentangled photon pairs, 1,009,610 wins in 1,075,930 rounds, average 0.9384(2), more than 247 standard deviations above 8/9, every query pair above 91 percent, fidelity 0.928(1), locality and fair-sampling assumptions, detection threshold 87.5 percent not met; DOI 10.1103/PhysRevLett.129.050402 on the abstract page.",
    },
    {
      title: "The Aldous–Lyons Conjecture I: Subgroup Tests",
      url: "https://arxiv.org/abs/2408.00110",
      publisher: "arXiv (Bowen, Chapman, Lubotzky, Vidick)",
      note: "Opened 30 December 2026. Abstract page: authors, submitted 31 July 2024; disproves the Aldous–Lyons conjecture by composing a game-to-subgroup-test correspondence with a stronger variant of the MIP* = RE reduction proved in a companion paper.",
    },
    {
      title: "MIPco=coRE",
      url: "https://arxiv.org/abs/2510.07162",
      publisher: "arXiv (Junqiao Lin)",
      note: "Opened 30 December 2026. Abstract page: single author, version 1 dated 8 October 2025 only, no journal reference; claims MIPco = coRE by adapting the MIP* = RE compression theorem with tracially embeddable strategies, the synchronous framework and de la Salle’s Pauli basis test.",
    },
  ],
};
