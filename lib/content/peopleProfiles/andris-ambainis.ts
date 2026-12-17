import type { Person } from "../people";

export const person: Person = {
  slug: "andris-ambainis",
  name: "Andris Ambainis",
  nationality: "Not stated in the sources we checked",
  field: "Theoretical computer science: quantum algorithms, quantum query complexity, quantum walks, quantum lower bounds",
  affiliations: [
    "University of California, Berkeley (PhD, 2001, supervised by Umesh Vazirani; later a postdoctoral researcher)",
    "Institute for Advanced Study, Princeton, School of Mathematics (member 2001–2002 and spring 2004; von Neumann Fellow, spring 2014)",
    "University of Waterloo, Canada (faculty member)",
    "University of Latvia (professor from 2007; Faculty of Computing; head of the Center for Quantum Computer Science)",
    "Latvian Academy of Sciences (full member)",
  ],
  era: "algorithms",
  shortBio:
    "University of Latvia computer scientist known for the quantum adversary lower-bound method and the quantum walk algorithm for element distinctness.",
  whyTheyMatter:
    "Andris Ambainis works on two sides of one question: how many times must a quantum algorithm look at its input? In 2000 he introduced the quantum adversary method, a way to prove that no quantum algorithm can solve a problem with fewer than a certain number of queries. In 2003 he used a quantum walk to find a repeated value among N items with about N^(2/3) queries, which matched a lower bound already known, and the technique became a standard template for quantum search problems. His other results include early limits on quantum data compression, faster walk search on grids, and some of the sharpest known separations between quantum and classical query complexity. Since 2007 he has built a quantum computing research centre at the University of Latvia.",
  life: [
    { year: "1998", event: "On 18 April, with Ashwin Nayak, Amnon Ta-Shma and Umesh Vazirani, posts “Dense Quantum Coding and a Lower Bound for 1-way Quantum Automata”, on how many classical bits a few qubits can usefully hold." },
    { year: "2000", event: "On 24 February, posts the single-author paper “Quantum lower bounds by quantum arguments”, which introduces the quantum adversary method for proving query lower bounds." },
    { year: "2001", event: "Completes his PhD at the University of California, Berkeley, supervised by Umesh Vazirani, with the dissertation “Quantum Entanglement, Quantum Communication and the Limits of Quantum Computing”." },
    { year: "2001", event: "Becomes a member of the School of Mathematics at the Institute for Advanced Study in Princeton, from September 2001 to June 2002." },
    { year: "2003", event: "On 1 November, posts “Quantum walk algorithm for element distinctness”, giving an O(N^(2/3))-query algorithm for finding a repeated value among N items." },
    { year: "2004", event: "Returns to the Institute for Advanced Study as a member from January to July. On 16 February, with Julia Kempe and Alexander Rivosh, posts “Coins Make Quantum Walks Faster”, on walk search over grids." },
    { year: "2007", event: "Returns to Latvia, after a postdoctoral period at the IAS and Berkeley and a faculty position at the University of Waterloo, and becomes a professor at the University of Latvia." },
    { year: "2012", event: "Wins a European Research Council Advanced Grant in the ERC-2012-ADG call for the project “Methods for Quantum Computing” (MQC), with ERC funding of €1,360,980." },
    { year: "2013", event: "A University of Latvia article of 11 March describes him as a professor in the Faculty of Computing, the youngest academician in the history of the Latvian Academy of Sciences, and the first person from Latvia to receive ERC funding." },
    { year: "2014", event: "Spends January to May as a von Neumann Fellow in the IAS School of Mathematics. On 21 November, with Scott Aaronson, posts the Forrelation paper on optimal quantum versus classical query separations." },
    { year: "2015", event: "On 15 June, with Kaspars Balodis, Aleksandrs Belovs, Troy Lee, Miklos Santha and Juris Smotrovs, posts “Separations in Query Complexity Based on Pointer Functions”, which disproves a 1986 conjecture." },
    { year: "2018", event: "A University of Latvia news report of 23 October says he created the university’s Quantum Computing Centre and leads a research group of about 15 people." },
    { year: "2023", event: "On 1 February, the Latvian Quantum Technologies Initiative begins, with total funding of €6,190,000 and a planned end date of 30 June 2026. He is one of its two project leaders, with Vyacheslavs Kashcheyevs." },
    { year: "2024", event: "An interview published on 8 August describes him as a tenured professor, head of the Center for Quantum Computer Science in the Faculty of Computer Science, and a full member of the Latvian Academy of Sciences." },
  ],
  story: [
    {
      heading: "From mathematics to a Berkeley doctorate",
      paras: [
        "In a 2018 interview reported by the University of Latvia, Ambainis said his interest in mathematics went back to childhood. The same report says that computers came next, during his university years, and that quantum physics entered his work only after he took a course on quantum computing. No source we opened gives his year or place of birth, the schools he attended, or the year of his first degree, so those details are left out of this profile.",
        "His doctorate came from the University of California, Berkeley, in 2001. Berkeley’s list of dissertations supervised by Umesh Vazirani gives the title as “Quantum Entanglement, Quantum Communication and the Limits of Quantum Computing”. The title is a fair map of his early work. One strand asked how much information quantum states can carry and transmit. The other asked what quantum computers cannot do, which in theoretical computer science means proving lower bounds: statements that every possible algorithm for a task must use at least a certain amount of some resource.",
        "Berkeley in the late 1990s was one of the places where quantum computing was turning from a curiosity into a branch of complexity theory. Vazirani had co-written, with Ethan Bernstein, one of the first papers to define quantum complexity classes formally, and his students worked on the limits of quantum algorithms as much as on new algorithms. Ambainis’s papers from this period, several written with Vazirani, Ashwin Nayak and Amnon Ta-Shma, fit that pattern.",
        "The two arXiv papers from these years that this profile covers in detail are the 1998 paper on dense quantum coding, posted in April that year with Nayak, Ta-Shma and Vazirani, and the single-author 2000 paper “Quantum lower bounds by quantum arguments”. Both are about impossibility. The first shows that a small number of qubits cannot hold much more usable classical information than the same number of bits. The second gives a general tool for proving that quantum algorithms need many queries. Neither result says how to build a faster algorithm. Each says where the faster algorithms must stop, and that kind of statement is what lets researchers know when a quantum algorithm is already the best possible.",
      ],
    },
    {
      heading: "Princeton, Waterloo and the return to Riga",
      paras: [
        "After Berkeley, Ambainis spent the academic year from September 2001 to June 2002 as a member of the School of Mathematics at the Institute for Advanced Study in Princeton. The IAS record lists computer science as his field and the National Science Foundation as his funder. He returned to the IAS for a second membership from January to July 2004. The Theory of Computing journal’s author note says he was a postdoctoral researcher at both the IAS and Berkeley, and then a faculty member at the University of Waterloo in Canada. The sources we opened do not give the years of the Waterloo appointment.",
        "The element distinctness paper was posted on 1 November 2003, between the two IAS stays, and the grid search paper with Julia Kempe and Alexander Rivosh on 16 February 2004, during the second. Both are about quantum walks, the subject that would occupy much of his next decade.",
        "In 2007 he moved back to Latvia. The Theory of Computing note says he returned to “his native Latvia” that year to become a professor at the University of Latvia. Speaking to a Latvian television reporter in 2018, he put the decision in personal terms: “Latvia is my home, I like to live in Latvia, human relations, all that made me return to Latvia after nine years.”",
        "The move was unusual for a researcher at his career stage. Most leading groups in quantum algorithms at the time were in North America, Western Europe, Israel and Australia. Building a group in Riga meant training doctoral students locally and keeping international collaborations going from a distance. The pointer-function paper of 2015, written with three Riga colleagues (Kaspars Balodis, Aleksandrs Belovs and Juris Smotrovs) and with Troy Lee and Miklos Santha, is one sign that the approach worked.",
        "He kept a link with Princeton. In spring 2014, from January to May, he was a von Neumann Fellow in the IAS School of Mathematics, and the IAS published a piece from that year titled “What Can We Do with a Quantum Computer?”. The IAS lists his interests as quantum algorithms, quantum complexity theory, quantum cryptography, and randomness and pseudorandomness in the quantum setting.",
      ],
    },
    {
      heading: "Building a quantum computing centre in Latvia",
      paras: [
        "The European Research Council’s project page records an Advanced Grant to Ambainis at the University of Latvia from the ERC-2012-ADG call, in the physical sciences and engineering panel PE6, for a project named “Methods for Quantum Computing” (MQC). The ERC contribution was €1,360,980. The project page describes three aims: new methods for designing quantum algorithms, such as quantum walks, span programs, learning graphs and linear equation solving; a better understanding of the limits of quantum computers; and the use of quantum ideas in other areas, including algorithms for ordinary computers, black hole physics, chemical reaction modelling and conventional cryptography.",
        "A University of Latvia article from 11 March 2013 reported that this was the first time ERC funding had gone to someone from Latvia, and called him the youngest academician in the history of the Latvian Academy of Sciences. The article gives no year for his election, so this profile does not give one. It also names his doctoral student Aleksandrs Belovs as the developer of the learning-graph method, and quotes Ambainis saying that “a number of technical steps in this process are automated by learning graphs”. In the same article he mentions joint work on quantum devices with the physicist Vjačeslavs Kaščejevs.",
        "By October 2018, a university news report said, he had created the Quantum Computing Centre at the University of Latvia and led a research group of about 15 people. The report says the group studies what quantum computers could do rather than trying to build one, and that Ambainis expected ten or twenty years to pass before quantum computers came into wide use. That is a forecast from 2018, not a result.",
        "The centre’s scope grew in 2023. The Latvian Quantum Technologies Initiative, funded under the European Union’s Recovery and Resilience Mechanism, runs from 1 February 2023 to 30 June 2026 with a total budget of €6,190,000. Its partners are the University of Latvia, Riga Technical University and the university’s Institute of Mathematics and Informatics. Its work covers quantum algorithms and software, quantum sensors and devices, and quantum communication and security, along with new study modules in quantum computing theory, quantum programming, the physics of quantum technologies and quantum communication. The project page lists Ambainis and Vyacheslavs Kashcheyevs as its two leaders.",
        "In a radio interview published in August 2024, Ambainis was introduced as a tenured professor, head of the Center for Quantum Computer Science in the Faculty of Computer Science and a full member of the Latvian Academy of Sciences. The headline line of that interview was his remark that Latvia should become “the smallest superpower in quantum technology”.",
      ],
    },
    {
      heading: "Counting queries: the model behind most of his results",
      paras: [
        "Almost every result in this profile is stated in the query model, so it is worth setting it up carefully. The input is a long string of N values, x₁, x₂, …, x_N, hidden inside a black box often called an oracle. An algorithm learns about the input only by asking the box for a value: “what is x₇?”. Each such question is one query. Everything else the algorithm does, all the arithmetic and bookkeeping, is free. The query complexity of a problem is the smallest number of queries any algorithm needs to answer correctly, usually with probability at least 2/3 on every input.",
        "A quantum algorithm may ask in superposition. It prepares a state that is a combination of many indices i at once, and one query returns a state in which each index is tagged with its value x_i. This does not reveal all N values, because a measurement returns only one outcome. What it allows is interference: an algorithm can arrange amplitudes so that wrong answers cancel and right answers add.",
        "Grover’s search algorithm is the basic example. To find a single i with x_i = 1 among N entries, any classical algorithm must look at about N/2 entries on average, while Grover’s algorithm needs about (π/4)√N quantum queries. For N = 1,000,000 that is about 785 queries instead of about 500,000.",
        "The query model is popular in theory for a plain reason: in it, theorists can prove lower bounds. For ordinary time complexity, proving that a problem needs many steps is extremely hard, and the most famous questions, such as whether P equals NP, remain open. In the query model, lower bounds are within reach, and so researchers can sometimes say exactly how much faster quantum computers are, not just that they seem to be faster.",
        "There is a cost to remember. A query count is not a running time. A quantum algorithm that uses few queries may still need many gates, a large memory or a fast way to load data in superposition. The model also assumes the input sits in a box the algorithm can query in superposition, which real data on a disk does not do without extra machinery. Results in this model show what is possible in principle, and the step from a query bound to a practical speedup has to be argued separately.",
      ],
    },
    {
      heading: "Dense quantum coding: how much can a qubit hold?",
      paras: [
        "The 1998 paper with Nayak, Ta-Shma and Vazirani asked a question about storage. Suppose you want to encode m classical bits into n qubits, with n much smaller than m, in such a way that a reader can later recover any single bit of their choice with good probability. The reader does not need all m bits, only one, chosen after the encoding is made. Such schemes are now called quantum random access codes.",
        "Holevo’s theorem already said that n qubits cannot carry more than n bits of information when the reader wants everything. Random access is a weaker demand, so it was not obvious that the same limit should hold. The paper showed two things. First, some quantum encodings of this kind do better than any classical encoding with the same number of bits. Second, the advantage cannot grow very large: quantum random access codes cannot be much more compact than classical ones, and the paper proves a lower bound on the number of qubits needed.",
        "The authors used the bound to study one-way quantum finite automata, simple machines that read an input string once, left to right, with a small quantum memory. They proved an exponential lower bound on the size of such automata for a family of languages that deterministic automata recognise with a number of states that grows only linearly. In plain terms, for some simple tasks, having a quantum memory but no ability to reread the input leaves the machine much worse off than an ordinary finite automaton.",
        "The worked example below is the standard two-into-one encoding: two classical bits stored in one qubit so that either can be read with probability about 85 per cent, a figure no single classical bit can match on every input.",
      ],
      worked: {
        title: "Two bits in one qubit: the success probability",
        steps: [
          "Goal: store bits b₁ and b₂ in one qubit so that a reader can recover either one. Picture qubit states as points on a circle, at angle θ from the |0⟩ direction, state cos(θ/2)|0⟩ + sin(θ/2)|1⟩ (a slice of the Bloch sphere).",
          "Place the four possible inputs at the four diagonal points of that circle: 00 at θ = 45°, 10 at θ = 135°, 11 at θ = 225°, 01 at θ = 315°. Each state sits 45° away from the axis that matters for b₁ and 45° from the axis that matters for b₂.",
          "To read b₁, measure in the standard basis {|0⟩, |1⟩}. The chance of the correct answer is cos²(45°/2) = cos²(22.5°).",
          "cos(22.5°) = 0.92388, so cos²(22.5°) = 0.85355. Exactly, this is (2 + √2)/4.",
          "To read b₂, measure in the diagonal basis {|+⟩, |−⟩}. By symmetry the state is again 45° from the right answer on the circle, so the success probability is also 0.85355.",
          "Classical comparison: one bit cannot store two. Using shared randomness, the best a classical scheme can guarantee for every input and either choice of bit is 0.75, for example by storing b₁ or b₂ at random and guessing the other.",
          "So the quantum code wins, 0.854 against 0.75. The 1998 paper shows that gains of this kind cannot be stretched into storing many more bits than qubits with high reliability.",
        ],
      },
    },
    {
      heading: "The quantum adversary method",
      paras: [
        "Before 2000 there were two main tools for proving that a quantum algorithm needs many queries. One was the hybrid argument of Bennett, Bernstein, Brassard and Vazirani, which showed that search needs Ω(√N) queries. The other was the polynomial method, which relates the number of queries to the degree of a polynomial that approximates the function. Both worked for some problems and struggled with others.",
        "Ambainis’s paper “Quantum lower bounds by quantum arguments”, posted on 24 February 2000, introduced a third. A classical adversary argument imagines an opponent who answers the algorithm’s queries and changes the hidden input whenever possible, so that the algorithm cannot be sure of the answer until it has looked at many places. Ambainis replaced the opponent with a quantum system. Imagine running the algorithm not on one input but on a superposition of many inputs, held in a second register. At the start, the algorithm’s workspace and the input register are not entangled. At the end, if the algorithm is to answer correctly on every input, its workspace must reveal whether the input is a yes-input or a no-input, so the two registers must be strongly entangled.",
        "Each query can increase that entanglement only by a limited amount, and the amount depends on how the yes-inputs and no-inputs are paired up. Counting how much entanglement must be built and how much each query can add gives a lower bound on the number of queries. The arXiv abstract describes the approach in exactly these terms: a quantum adversary runs the algorithm on a superposition of inputs, and the bound comes from how many queries are needed for the algorithm’s state to become entangled with that superposition.",
        "The method gave two new Ω(√N) lower bounds in the original paper, for evaluating an AND of ORs and for inverting a permutation, and simpler, more uniform proofs of several bounds that were already known. Its practical appeal is that it reduces a lower bound to a combinatorial choice: pick a set of yes-inputs, a set of no-inputs, and a relation saying which pairs are hard to tell apart. A good choice gives a good bound, and the arithmetic is often a few lines long, as the worked example shows.",
      ],
      worked: {
        title: "Using the basic adversary bound for search",
        steps: [
          "In its simplest form the theorem says: choose a set X of no-inputs and a set Y of yes-inputs, and a relation R between them. Suppose each x in X is related to at least m inputs in Y, and each y in Y to at least m′ inputs in X. Suppose also that for any x and any position i, at most ℓ of its related y differ from x at position i, and for any y and i, at most ℓ′ of its related x differ from y at i. Then any quantum algorithm needs Ω(√(m·m′/(ℓ·ℓ′))) queries.",
          "Search problem: is there an i with x_i = 1? Let X contain one input, the all-zero string. Let Y contain the N strings that have exactly one 1. Relate the all-zero string to every string in Y.",
          "Then m = N, since the all-zero string is related to all N yes-inputs, and m′ = 1, since each yes-input is related to the one no-input.",
          "For the all-zero string and a fixed position i, exactly one related yes-input differs at i, namely the one with its 1 at position i. So ℓ = 1. For a yes-input and a position i, the single related no-input differs only at the position of the 1, so ℓ′ = 1.",
          "The bound is Ω(√(N × 1/(1 × 1))) = Ω(√N). For N = 1,000,000 this is a constant times 1,000 queries.",
          "Grover’s algorithm uses about (π/4) × 1,000 ≈ 785 queries for that N, so the bound shows that Grover’s algorithm is optimal up to a constant factor. The same few lines, with cleverer choices of X, Y and R, give the paper’s new bounds for AND of ORs and permutation inversion.",
        ],
      },
    },
    {
      heading: "What the adversary method did and did not settle",
      paras: [
        "The adversary method became one of the standard techniques in quantum query complexity because it is easy to apply and often tight. Its basic version, the one in the worked example, has natural extensions in which pairs of inputs carry different weights, and later researchers built a family of related bounds on the same idea of tracking how a query changes the relation between the algorithm’s state on different inputs. A later version that allows negative weights turned out, years afterwards, to characterise quantum query complexity exactly for many problems. That line of work goes beyond the sources opened for this profile and is mentioned here only to show where the idea led.",
        "The original method has clear limits, and it is worth being plain about them. First, it proves lower bounds only in the query model. It says nothing about how many gates or how much memory an algorithm needs, and it cannot show that a problem is hard for quantum computers in the sense of ordinary running time.",
        "Second, the basic version cannot always reach the true answer. Element distinctness is the standard example of a problem where the right bound, about N^(2/3), was first proved by a different technique, and Ambainis’s own 2003 algorithm paper describes its N^(2/3) query count as matching a lower bound that was already known from other work.",
        "Third, a lower bound in the query model is a statement about a black box. For a problem given as an explicit formula or a structured object, an algorithm may exploit the structure and beat the black-box bound. Shor’s factoring algorithm is the classic case in which structure, rather than blind querying, gives the speedup.",
        "Within those limits the method answered a practical question for algorithm designers. When a quantum algorithm with √N queries is found for a search-like problem, the adversary bound is often the quickest way to show that nothing better is possible, so effort can move to other problems.",
      ],
    },
    {
      heading: "Quantum walks: random walks with interference",
      paras: [
        "A classical random walk on a line is simple: at each step, flip a coin and move one place left or right. After t steps the walker is typically about √t places from where it started. Random walks on graphs are a basic tool in classical algorithms, used for searching, sampling and testing connectivity.",
        "A discrete-time quantum walk keeps the same picture but replaces probabilities with amplitudes. The walker has a position and a two-level coin, a qubit that says “move left” or “move right”. Each step has two parts. First a fixed unitary, often the Hadamard gate, acts on the coin. Then a shift moves each position one place left or right according to the coin. No measurement is made between steps, so the different paths to the same position can interfere.",
        "Interference changes the behaviour sharply. On a line, a quantum walk spreads ballistically, with typical distance proportional to t rather than √t. On some graphs, quantum walks hit a target vertex much faster than classical walks. Ambainis’s contribution was to turn this behaviour into algorithms with proven query counts for natural problems, starting with element distinctness in 2003 and spatial search in 2004.",
        "The worked example below runs three steps of the Hadamard walk by hand. After two steps the probabilities are the same as for a classical walk, but by the third step interference has pushed most of the probability to one side.",
      ],
      worked: {
        title: "Three steps of the Hadamard walk, by hand",
        steps: [
          "Rules: coin state |L⟩ moves the walker one place left, |R⟩ one place right. The coin operation is the Hadamard gate: |L⟩ → (|L⟩ + |R⟩)/√2 and |R⟩ → (|L⟩ − |R⟩)/√2. Start at position 0 with coin |L⟩.",
          "Step 1: the coin becomes (|L⟩ + |R⟩)/√2, then the shift gives amplitude 1/√2 at position −1 (coin L) and 1/√2 at +1 (coin R). Probabilities: 1/2 and 1/2, the same as a classical coin flip.",
          "Step 2: at −1, |L⟩ becomes (|L⟩ + |R⟩)/√2; at +1, |R⟩ becomes (|L⟩ − |R⟩)/√2. After the shift: position −2 has 1/2 (coin L); position 0 has 1/2 (coin R, from −1) plus 1/2 (coin L, from +1); position +2 has −1/2 (coin R). Probabilities 1/4, 1/2, 1/4, still classical.",
          "Step 3, coin: at 0 the state is (1/2)|L⟩ + (1/2)|R⟩, and the Hadamard turns this into (1/√2)|L⟩, because the |R⟩ parts cancel: (1/2)(1/√2) − (1/2)(1/√2) = 0. At −2 the coin becomes (1/(2√2))(|L⟩ + |R⟩); at +2 it becomes −(1/(2√2))(|L⟩ − |R⟩).",
          "Step 3, shift: position −3 gets 1/(2√2); position −1 gets 1/√2 (coin L, from 0) and 1/(2√2) (coin R, from −2); position +1 gets −1/(2√2); position +3 gets 1/(2√2).",
          "Probabilities: −3: 1/8 = 0.125. −1: 1/2 + 1/8 = 5/8 = 0.625. +1: 1/8 = 0.125. +3: 1/8 = 0.125. They add to 1.",
          "A classical walk after three steps gives 1/8, 3/8, 3/8, 1/8. The quantum walk has shifted weight from +1 to −1 through the cancellation in step 3. Over many steps, this interference makes the quantum walk spread in proportion to t instead of √t.",
        ],
      },
    },
    {
      heading: "Element distinctness: the problem and the old bounds",
      paras: [
        "Element distinctness asks: given N values x₁, …, x_N, are there two positions i ≠ j with x_i = x_j? It sounds like a toy problem, but many tasks reduce to it or to its close relative, collision finding. Detecting whether a hash function has a collision on a given set of inputs is one; checking whether a list of records has a duplicate key is another.",
        "Classically, in the query model, there is no shortcut. A randomised algorithm must read a constant fraction of the N values in the worst case, because a single duplicated pair can hide anywhere. Sorting is irrelevant here: it saves time, not queries, since it still needs every value.",
        "A quantum algorithm can do better by combining search with memory. Before Ambainis, the best known quantum algorithm used about N^(3/4) queries; the 2003 paper’s abstract names that earlier O(N^(3/4)) bound as the one it improves. The idea is roughly to read a batch of values, sort them in memory for free, and then use Grover search over the remaining values to look for one that matches something in the batch, balancing the size of the batch against the cost of the search.",
        "On the other side, a lower bound of order N^(2/3) was known. So before November 2003 the truth lay somewhere between N^(2/3) and N^(3/4). For N = 1,000,000, that is a range from 10,000 to about 31,600 queries, which is a gap of a factor of about three, and for larger N the gap grows. Closing it needed a new algorithmic idea, and Ambainis found one in quantum walks.",
      ],
      table: {
        caption: "Query counts for element distinctness on N items (constant factors dropped; the N^(3/4) and N^(2/3) columns are the earlier quantum bound and the bound reached by Ambainis in 2003)",
        head: ["N", "Classical, about N", "Earlier quantum, N^(3/4)", "Quantum walk, N^(2/3)"],
        rows: [
          ["1,000", "1,000", "178", "100"],
          ["1,000,000", "1,000,000", "31,623", "10,000"],
          ["1,000,000,000", "1,000,000,000", "5,623,413", "1,000,000"],
          ["1,000,000,000,000", "1,000,000,000,000", "1,000,000,000", "100,000,000"],
        ],
      },
    },
    {
      heading: "The quantum walk algorithm for element distinctness",
      paras: [
        "Ambainis’s algorithm, posted on 1 November 2003, runs a quantum walk on a graph whose vertices are not single positions but whole subsets. Each vertex is a set S of r indices, together with the values x_i for every i in S. Two vertices are neighbours if the sets differ in exactly one index. Moving along an edge means dropping one index from S and adding another, which costs a constant number of queries: the new value must be read in and the old one erased.",
        "A vertex is marked if its set S contains both members of a duplicated pair. Checking whether the current vertex is marked costs no queries at all, because the values in S are already stored; finding a repeat among stored numbers is free in the query model. So the whole problem becomes: walk on this graph of subsets until you reach a marked vertex.",
        "The total cost has three parts. Setting up the first vertex means reading r values, so r queries. The fraction of vertices that are marked, if there is exactly one duplicated pair, is about (r/N)², so a search-style procedure needs about N/r rounds of amplification. Within each round, the walk must mix over the graph well enough to behave like a fresh random set, and on this graph the quantum walk does that in about √r steps, where a classical walk would need about r. Multiplying gives about (N/r) × √r = N/√r queries for the search, on top of the r for set-up.",
        "The sum r + N/√r is smallest when the two terms are about equal, which happens at r = N^(2/3). Both terms are then N^(2/3), giving the O(N^(2/3)) total. That matches the known lower bound, so for the query model the problem was settled. The same paper generalises to k-distinctness, finding k equal values, with O(N^(k/(k+1))) queries, by letting each set be large enough to contain all k copies.",
        "The deeper effect was methodological. The paper showed that a walk on a well-chosen graph, where the vertices carry stored data, turns a search problem with expensive checks into one where checks are free and moves are cheap. Later frameworks for quantum walk search, and later algorithms for triangle finding, subset problems and matrix product verification, used the same template.",
      ],
      worked: {
        title: "Balancing set-up and search for N = 1,000,000",
        steps: [
          "Cost model (constants dropped): set-up r queries, plus about (N/r) × √r = N/√r queries for the walk search.",
          "Try r = 1,000: set-up 1,000, search 1,000,000/31.6 ≈ 31,623. Total about 32,600.",
          "Try r = 100,000: set-up 100,000, search 1,000,000/316 ≈ 3,162. Total about 103,200.",
          "Try r = N^(2/3) = 10,000: set-up 10,000, search 1,000,000/100 = 10,000. Total about 20,000, the minimum.",
          "Where the 100 comes from: with r = 10,000, the chance that a random set contains both members of the duplicate is about (10,000/1,000,000)² = 10⁻⁴. Amplitude amplification needs about √(10⁴) = 100 rounds, and each round needs about √r = 100 walk steps, so 100 × 100 = 10,000 queries.",
          "Comparison for the same N: about 1,000,000 classical queries and about 31,600 for the earlier N^(3/4) quantum method.",
          "Hidden cost: the algorithm keeps r = 10,000 values in quantum memory throughout. The query count falls, but the memory requirement is large, a point that matters for any practical use.",
        ],
      },
    },
    {
      heading: "From k-distinctness to learning graphs",
      paras: [
        "The k-distinctness generalisation in the 2003 paper asked for k positions holding the same value. With the walk method, the set size becomes r = N^(k/(k+1)) and the query count O(N^(k/(k+1))). For k = 2 this is the N^(2/3) bound. For larger k the exponent creeps towards 1: the quantum advantage shrinks as more equal values must be found.",
        "For k = 2 the bound is tight. For k ≥ 3 it is not, and improving it became a test case for new algorithm-design methods. One of these was the learning graph, developed by Ambainis’s doctoral student Aleksandrs Belovs in Riga, according to the University of Latvia’s March 2013 article. In that article Ambainis described learning graphs as a method in which “a number of technical steps in this process are automated”.",
        "The idea behind a learning graph is to describe an algorithm as a process of gradually learning parts of the input, step by step, and to compute its query cost from a simple accounting on a graph. The accounting is backed by span programs and the negative-weight adversary bound, which together show that the cost computed this way can be achieved by an actual quantum algorithm. Designers can then search for good learning graphs instead of building quantum circuits by hand. The ERC project “Methods for Quantum Computing” names learning graphs and span programs among the approaches it set out to develop.",
        "The table shows how quickly the original walk exponent rises with k. Later algorithms improved the exponents for k ≥ 3. The sources opened for this profile do not give those improved exponents, so they are not stated here.",
      ],
      table: {
        caption: "The 2003 quantum walk bound O(N^(k/(k+1))) for k-distinctness, evaluated at N = 1,000,000 (constants dropped)",
        head: ["k (equal values sought)", "Exponent k/(k+1)", "Queries at N = 1,000,000", "Fraction of N"],
        rows: [
          ["2", "0.667", "10,000", "1.0%"],
          ["3", "0.750", "31,623", "3.2%"],
          ["4", "0.800", "63,096", "6.3%"],
          ["5", "0.833", "100,000", "10.0%"],
        ],
      },
    },
    {
      heading: "Searching a grid: why the coin matters",
      paras: [
        "Grover’s algorithm assumes the algorithm can jump from any item to any other in one step. Suppose instead the N items sit on the cells of a √N by √N grid, and the searcher can only move to a neighbouring cell. Classically this changes nothing essential: the searcher must visit about N cells. Quantumly it matters a great deal, because a √N speedup needs fast movement, and on a grid the distance between cells is already about √N.",
        "Aaronson and Ambainis had earlier given a quantum algorithm for this kind of local search on a grid. The paper Ambainis posted with Julia Kempe and Alexander Rivosh on 16 February 2004 describes its own result as an improvement on that earlier bound, obtained with a discrete-time quantum walk that has a coin. In two dimensions their walk finds a marked cell in O(√N log N) steps. In three or more dimensions it achieves O(√N), which is optimal.",
        "The title of the paper, “Coins Make Quantum Walks Faster”, points to a contrast. Earlier work had shown that a continuous-time quantum walk without a coin needs Ω(N) time to search a two-dimensional grid, no better than classical. The coin, an extra small internal space at each vertex, is what lets the discrete walk do better. The paper also found that the choice of coin matters: one natural-looking coin gives a walk that needs Ω(N) steps. In two dimensions, a coin space of dimension two is already enough for O(√N log N).",
        "For a 1,000 by 1,000 grid, N = 1,000,000. Then √N log₂ N ≈ 1,000 × 19.9 ≈ 19,900 walk steps, against about a million cells a classical searcher may have to visit. For a 100 by 100 by 100 grid, again a million cells, the three-dimensional walk needs on the order of √N = 1,000 steps. These are orders of magnitude with constants dropped, not exact counts.",
        "Grid search matters beyond the puzzle. Physical quantum computers often have qubits arranged in two-dimensional layouts where interactions are local, and quantum memories may be spatially spread. Results like this one show how much of Grover’s speedup survives when movement is local.",
      ],
    },
    {
      heading: "Forrelation and pointer functions: how far apart can quantum and classical be?",
      paras: [
        "A recurring question in query complexity is how large a gap separates quantum algorithms from classical ones. For total functions, those defined on every possible input, quantum and classical query complexity are known to be polynomially related, so exponential gaps can only appear for partial functions, where the input is promised to have some structure. Ambainis has worked on both kinds.",
        "With Scott Aaronson he studied a partial problem called Forrelation, in a paper posted on 21 November 2014. Two Boolean functions are given, and the question is whether one is strongly correlated with the Fourier transform of the other. A quantum algorithm needs just one query. Any randomised algorithm needs about √N/log N queries, which improved an earlier lower bound of about N^(1/4). The authors also showed that any quantum algorithm making t queries can be simulated by a randomised algorithm making O(N^(1−1/(2t))) queries. For t = 1 that is O(√N), so one query against about √N is the largest gap possible for one-query algorithms. The paper answered a 2002 question by showing that no partial function has constant quantum query complexity and linear randomised query complexity.",
        "For total functions, a 2015 paper with Kaspars Balodis, Aleksandrs Belovs, Troy Lee, Miklos Santha and Juris Smotrovs, posted on 15 June 2015, built functions from “pointer” structures, a construction that started with Göös, Pitassi and Watson. One function has deterministic query complexity Ω(n/log n), zero-error randomised complexity Õ(√n) and quantum complexity Õ(n^(1/4)). This disproved a 1986 conjecture of Saks and Wigderson that the NAND tree gave the largest gap between deterministic and zero-error randomised complexity, and it gave a super-quadratic gap between quantum and deterministic query complexity for a total function. The same work showed that several known relations between complexity measures are optimal up to logarithmic factors.",
        "Both papers sharpen what quantum speedups can look like, but they are statements about black boxes. They do not identify practical tasks on which a quantum computer beats classical ones by those margins.",
      ],
      table: {
        caption: "Query bounds from the 2014 and 2015 papers, evaluated at sample sizes (logarithms base 2; tilde and big-O constants dropped)",
        head: ["Result", "Measure", "Formula", "Value"],
        rows: [
          ["Forrelation, N = 2^40", "Quantum queries", "1", "1"],
          ["Forrelation, N = 2^40", "Randomised lower bound", "√N/log N", "about 26,200"],
          ["Pointer function, n = 2^32", "Deterministic", "n/log n", "about 134,000,000"],
          ["Pointer function, n = 2^32", "Zero-error randomised", "√n", "65,536"],
          ["Pointer function, n = 2^32", "Quantum", "n^(1/4)", "256"],
        ],
      },
    },
    {
      heading: "Limits, open problems and where the field stands",
      paras: [
        "It helps to list what Ambainis’s best-known results do not show. The element distinctness algorithm uses N^(2/3) queries, but it also stores about N^(2/3) values in quantum memory and needs a way to query the input in superposition. Neither a large, reliable quantum memory nor a fast quantum interface to classical data existed when the algorithm was published, and neither is routine today. The algorithm is a statement about what quantum mechanics allows, not a tool that runs on current hardware.",
        "The adversary method proves lower bounds only on queries. A problem with a large query lower bound may still be easy if its input comes with structure, and a problem with a small query count may still be expensive in gates. Separations such as Forrelation and the pointer functions show how far apart quantum and classical query complexity can be, not that any particular practical task is easier on a quantum computer.",
        "Within query complexity, his results became reference points. The N^(2/3) bound for element distinctness is tight. The O(√N) bound for grid search in three or more dimensions is optimal, while the extra logarithmic factor in two dimensions left room for later improvements. The k-distinctness problem for k ≥ 3 drove the development of learning graphs and related techniques in his own group.",
        "His own 2018 forecast was that wide use of quantum computers was ten to twenty years away. As of December 2026, the Latvian Quantum Technologies Initiative he co-leads is scheduled to end on 30 June 2026 according to its project page, and the outputs it lists are study modules, research in algorithms and software, sensors and devices, and quantum communication. The page we opened does not report final results, so this profile does not describe any.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Quantum adversary method",
      year: "2000",
      description:
        "A general way to prove that quantum algorithms need many queries. The algorithm is imagined running on a superposition of inputs; answering correctly requires its workspace to become entangled with that superposition, and each query can add only a limited amount of entanglement. Choosing sets of yes- and no-inputs and a relation between them turns a lower bound into a short calculation. It gave new Ω(√N) bounds for AND of ORs and for inverting a permutation, and simpler proofs of known bounds.",
    },
    {
      title: "Quantum walk algorithm for element distinctness",
      year: "2003",
      description:
        "Finds whether N values contain a repeat using O(N^(2/3)) queries, improving the earlier O(N^(3/4)) and matching a known lower bound. The walk moves over sets of r indices whose values are stored, so checking for a repeat costs nothing, while each move costs a constant number of queries. Balancing set-up against search gives r = N^(2/3). The method extends to k equal values with O(N^(k/(k+1))) queries and became a template for later walk algorithms.",
    },
    {
      title: "Dense quantum coding and quantum automata",
      year: "1998",
      description:
        "With Nayak, Ta-Shma and Vazirani, studied how many classical bits a small number of qubits can store if a reader wants only one bit of their choice. Some quantum encodings beat every classical one, but the advantage is bounded: quantum codes of this kind cannot be much more compact than classical codes. The bound gave an exponential lower bound on the size of one-way quantum finite automata for languages that small deterministic automata accept.",
    },
    {
      title: "Coined quantum walk search on grids",
      year: "2004",
      description:
        "With Julia Kempe and Alexander Rivosh, showed that a discrete-time quantum walk with a coin searches a √N by √N grid in O(√N log N) steps, and in three or more dimensions in the optimal O(√N). A continuous-time walk without a coin was known to need Ω(N) on the two-dimensional grid. The paper also showed that a poorly chosen coin can make the walk as slow as Ω(N), so the coin is a design choice.",
    },
    {
      title: "Optimal one-query separation: Forrelation",
      year: "2014",
      description:
        "With Scott Aaronson, analysed a problem solvable with one quantum query that needs about √N/log N randomised queries, and proved that any t-query quantum algorithm can be simulated with O(N^(1−1/(2t))) randomised queries. So the one-query gap is essentially the largest possible. The paper also answered a 2002 question about partial functions and showed that a generalised version of Forrelation is BQP-complete.",
    },
    {
      title: "Separations for total functions via pointer functions",
      year: "2015",
      description:
        "With Balodis, Belovs, Lee, Santha and Smotrovs, constructed total Boolean functions that disprove the 1986 Saks–Wigderson conjecture on deterministic versus zero-error randomised query complexity. One function has deterministic complexity Ω(n/log n), zero-error randomised Õ(√n) and quantum Õ(n^(1/4)), a super-quadratic quantum–deterministic gap. The results show that several known relations between query measures are optimal up to logarithmic factors.",
    },
  ],
  honors: [
    { year: "2001", name: "Member, School of Mathematics, Institute for Advanced Study, Princeton (2001–2002; again January to July 2004)" },
    { year: "2012", name: "European Research Council Advanced Grant (call ERC-2012-ADG) for the project Methods for Quantum Computing, €1,360,980" },
    { year: "2013", name: "Described by the University of Latvia in March 2013 as the youngest academician in the history of the Latvian Academy of Sciences (year of election not stated); listed as a full member in 2024" },
    { year: "2014", name: "von Neumann Fellow, School of Mathematics, Institute for Advanced Study (January to May)" },
  ],
  publications: [
    {
      title: "Dense Quantum Coding and a Lower Bound for 1-way Quantum Automata (with A. Nayak, A. Ta-Shma, U. Vazirani)",
      year: "1998",
      venue: "arXiv preprint quant-ph/9804043",
      url: "https://arxiv.org/abs/quant-ph/9804043",
    },
    {
      title: "Quantum lower bounds by quantum arguments",
      year: "2000",
      venue: "arXiv preprint quant-ph/0002066",
      url: "https://arxiv.org/abs/quant-ph/0002066",
    },
    {
      title: "Quantum walk algorithm for element distinctness",
      year: "2003",
      venue: "arXiv preprint quant-ph/0311001",
      url: "https://arxiv.org/abs/quant-ph/0311001",
    },
    {
      title: "Coins Make Quantum Walks Faster (with J. Kempe, A. Rivosh)",
      year: "2004",
      venue: "arXiv preprint quant-ph/0402107",
      url: "https://arxiv.org/abs/quant-ph/0402107",
    },
    {
      title: "Forrelation: A Problem that Optimally Separates Quantum from Classical Computing (with S. Aaronson)",
      year: "2014",
      venue: "arXiv preprint 1411.5729",
      url: "https://arxiv.org/abs/1411.5729",
    },
    {
      title: "Separations in Query Complexity Based on Pointer Functions (with K. Balodis, A. Belovs, T. Lee, M. Santha, J. Smotrovs)",
      year: "2015",
      venue: "arXiv preprint 1506.04719",
      url: "https://arxiv.org/abs/1506.04719",
    },
  ],
  legacy: [
    "The adversary method changed how lower bounds in quantum query complexity are proved. Before 2000, proving that a problem needed many quantum queries usually meant a problem-specific argument or a polynomial-degree calculation. After 2000, many such proofs became a matter of choosing inputs and a relation, followed by a few lines of counting. Generalisations with weights, and later with negative weights, kept the same core idea and extended it far beyond the original paper.",
    "The element distinctness algorithm did two things. It settled the query complexity of a natural problem at N^(2/3), and it showed a way of designing algorithms: walk on a graph whose vertices store data, so that checking is free and moves are cheap. Later quantum walk search frameworks and algorithms for problems such as triangle finding and matrix product verification follow that pattern.",
    "His work with collaborators on grid search and on query separations, including Forrelation and the pointer functions, gave the field some of its sharpest reference results on how large quantum advantages can be in the black-box setting, and where they must stop.",
    "In Latvia, he built a research group and a centre where there had not been one in this field, trained doctoral students such as Aleksandrs Belovs, and co-leads a national initiative that adds teaching modules in quantum computing, quantum programming and quantum communication. Several of his widely cited later papers were written with Riga colleagues.",
  ],
  misconceptions: [
    {
      myth: "The element distinctness algorithm means a quantum computer can find duplicate records in a database far faster than a classical computer today.",
      fact: "The result counts queries to a black box that can be asked in superposition. It also keeps about N^(2/3) values in quantum memory. Neither a large quantum memory nor a fast superposition interface to stored data is routine, so the result shows what is possible in principle, not a working speedup on current machines.",
    },
    {
      myth: "The “adversary” in the adversary method is an attacker, as in cryptography.",
      fact: "The adversary is a proof device. In the classical version it is an imagined opponent that changes the hidden input to confuse an algorithm. In Ambainis’s quantum version it is a register holding a superposition of inputs, and the bound comes from how slowly queries can entangle the algorithm with that register.",
    },
    {
      myth: "A quantum walk is just a classical random walk run on quantum hardware.",
      fact: "A quantum walk uses amplitudes, not probabilities, and no measurement happens between steps, so paths interfere. Three steps of the Hadamard walk already give probabilities 1/8, 5/8, 1/8, 1/8 instead of the classical 1/8, 3/8, 3/8, 1/8, and over long times the walk spreads in proportion to t rather than √t.",
    },
    {
      myth: "Separations such as Forrelation show that quantum computers are exponentially faster for practical problems.",
      fact: "Forrelation separates one quantum query from about √N/log N randomised queries for a specially built black-box problem. It shows how large a gap can be in the query model and that the one-query gap is essentially optimal. It does not identify a practical task with that speedup.",
    },
    {
      myth: "His Riga group is building a quantum computer.",
      fact: "A 2018 University of Latvia report says the group studies what quantum computers could do rather than building one. Work on devices in Latvia involves physicists such as Vjačeslavs Kaščejevs, with whom he has collaborated, and the national initiative he co-leads includes sensors, devices and communication alongside algorithms.",
    },
  ],
  faq: [
    {
      q: "What is Andris Ambainis best known for?",
      a: "Two results from the early 2000s. The first is the quantum adversary method of 2000, a general technique for proving that quantum algorithms need at least a certain number of queries to their input. The second is the 2003 quantum walk algorithm that decides whether N values contain a repeat using O(N^(2/3)) queries, which matched a known lower bound and gave a template for later algorithms. He also co-authored results on dense quantum coding, quantum walk search on grids, and optimal separations between quantum and classical query complexity.",
    },
    {
      q: "What is element distinctness and why does N^(2/3) matter?",
      a: "Element distinctness asks whether any two of N values are equal. Classically, in the query model, about N queries are needed. Before 2003 the best quantum algorithm used about N^(3/4) queries and the best lower bound was about N^(2/3). Ambainis’s quantum walk algorithm reached N^(2/3), so the upper and lower bounds met and the query complexity of the problem was settled. For a million items that is about 10,000 queries, compared with about 31,600 for the earlier quantum method and about a million classically, with constants dropped.",
    },
    {
      q: "How does the quantum adversary method work, in one paragraph?",
      a: "Imagine running a quantum algorithm on a superposition of many inputs, some with answer yes and some with answer no. At the start the algorithm’s memory is independent of which input it faces. To answer correctly at the end, its memory must reveal the answer, so it must become strongly entangled with the input register. Each query can create only a limited amount of that entanglement, depending on how the yes and no inputs are paired. Dividing the entanglement needed by the amount one query can add gives a lower bound on the number of queries.",
    },
    {
      q: "Did the adversary method prove that Grover’s algorithm is optimal?",
      a: "Grover search was already known to be optimal from a 1990s argument by Bennett, Bernstein, Brassard and Vazirani. The adversary method gave a new and very short proof: with the all-zero input related to the N inputs with a single 1, the basic theorem gives Ω(√N) in a few lines. Its value was that the same template gave new bounds for problems where earlier methods had trouble, such as evaluating an AND of ORs and inverting a permutation.",
    },
    {
      q: "What is a quantum random access code?",
      a: "It is a way of encoding m classical bits into n qubits, with n smaller than m, so that any single bit chosen later can be recovered with good probability. The simplest example stores two bits in one qubit and recovers either with probability about 0.854, better than the 0.75 any classical one-bit scheme can guarantee. The 1998 paper by Ambainis, Nayak, Ta-Shma and Vazirani showed that such gains exist but are limited, and used the limit to prove an exponential lower bound for one-way quantum finite automata.",
    },
    {
      q: "Why do coins make quantum walks faster?",
      a: "In the 2004 paper with Kempe and Rivosh, the coin is a small extra quantum space at each grid cell that controls the direction of the next move. With a suitable coin, a discrete-time walk finds a marked cell in a √N by √N grid in O(√N log N) steps, and in three or more dimensions in O(√N). A continuous-time walk without a coin was known to need Ω(N) on the two-dimensional grid. The paper also showed that a badly chosen coin can be as slow as Ω(N).",
    },
    {
      q: "What is Forrelation?",
      a: "Forrelation is a black-box problem studied by Scott Aaronson and Ambainis in a paper posted in November 2014. Given two Boolean functions, it asks whether one is strongly correlated with the Fourier transform of the other. A quantum algorithm needs only one query, while any randomised algorithm needs about √N/log N. The paper also proved that every t-query quantum algorithm can be simulated with O(N^(1−1/(2t))) randomised queries, so for one query the gap cannot be much larger.",
    },
    {
      q: "What are learning graphs and how are they connected to Ambainis?",
      a: "Learning graphs are a method for designing quantum query algorithms by describing how an algorithm gradually learns parts of its input and computing the query cost from a simple accounting on a graph. According to a University of Latvia article from March 2013, the method was developed by his doctoral student Aleksandrs Belovs, and Ambainis described it as automating a number of technical steps in algorithm design. Learning graphs are among the approaches named in his ERC project Methods for Quantum Computing.",
    },
    {
      q: "Where does Ambainis work and what does his group do?",
      a: "He has been a professor at the University of Latvia since 2007, after a PhD at Berkeley, postdoctoral work at the Institute for Advanced Study and Berkeley, and a faculty position at the University of Waterloo. A 2024 interview describes him as head of the Center for Quantum Computer Science in the Faculty of Computer Science. A 2018 report described a group of about 15 people studying what quantum computers can do, rather than building hardware. He co-leads the Latvian Quantum Technologies Initiative, which runs from February 2023 to June 2026.",
    },
    {
      q: "What European funding has his work received?",
      a: "The European Research Council’s project page lists an Advanced Grant from the 2012 call for the project Methods for Quantum Computing, with ERC funding of €1,360,980, aimed at new methods for quantum algorithms, the limits of quantum computing and applications of quantum ideas elsewhere. Separately, the Latvian Quantum Technologies Initiative, which he co-leads, has total funding of €6,190,000 under the EU Recovery and Resilience Mechanism. The University of Latvia reported in 2013 that his ERC grant was the first ERC funding to go to someone from Latvia.",
    },
  ],
  famousQuote: {
    text: "It is interesting to build a quantum computer when you know that something can be done with it.",
    source: "Andris Ambainis, quoted in a University of Latvia news report of 23 October 2018 (reported by Aigars Lazdiņš, TV3 News)",
  },
  related: [
    { label: "Quantum walk (dictionary)", href: "/dictionary/quantum-walk" },
    { label: "Quantum walks explained", href: "/learn/quantum-walks-explained" },
    { label: "Quantum walk search", href: "/algorithms/quantum-walk-search" },
    { label: "Quantum walk lab", href: "/quantum-walk-lab" },
    { label: "Query complexity (dictionary)", href: "/dictionary/query-complexity" },
    { label: "Quantum collision finding", href: "/algorithms/quantum-collision-finding" },
    { label: "Grover’s algorithm", href: "/algorithms/grovers-algorithm" },
    { label: "Quantum random access coding", href: "/algorithms/quantum-random-access-coding" },
    { label: "Oracle separation (dictionary)", href: "/dictionary/oracle-separation" },
    { label: "Kinds of quantum speedup", href: "/learn/kinds-of-quantum-speedup" },
  ],
  relatedPeople: ["umesh-vazirani", "scott-aaronson", "lov-grover", "andrew-childs", "ethan-bernstein"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Ph.D. Dissertations supervised by Umesh Vazirani, UC Berkeley EECS",
      url: "https://www2.eecs.berkeley.edu/Pubs/Dissertations/Faculty/vazirani.html",
      note: "Lists Andris Ambainis’s 2001 dissertation, “Quantum Entanglement, Quantum Communication and the Limits of Quantum Computing”, under Vazirani’s supervision.",
    },
    {
      title: "About the Author, Theory of Computing, volume 6, article 1 (mirror)",
      url: "https://mirror.theoryofcomputing.org/articles/v006a001/about.html",
      note: "Author note: PhD from UC Berkeley in 2001 with Umesh Vazirani, postdoc at the IAS and Berkeley, faculty at the University of Waterloo, return to “his native Latvia” in 2007 as professor at the University of Latvia, research interests.",
    },
    {
      title: "About the Authors, Theory of Computing, volume 10, article 6",
      url: "https://toc.cs.uchicago.edu/articles/v010a006/about.html",
      note: "Confirms the Berkeley PhD and the professorship at the University of Latvia, with an IAS affiliation at the time of the article. No dates of birth or awards given.",
    },
    {
      title: "Andris Ambainis, Institute for Advanced Study people page",
      url: "https://www.ias.edu/people/cos/users/ambainis",
      note: "Membership dates (September 2001 to June 2002, January to July 2004), von Neumann Fellow January to May 2014, School of Mathematics, NSF funding, research interests.",
    },
    {
      title: "Towards the next revolution in computer science, European Research Council science story",
      url: "https://erc.europa.eu/projects-statistics/science-stories/towards-next-revolution-computer-science",
      note: "ERC Advanced Grant from call ERC-2012-ADG, panel PE6, project Methods for Quantum Computing (MQC), €1,360,980, host University of Latvia, and the project’s stated aims.",
    },
    {
      title: "University of Latvia news archive, article of 11 March 2013 (Alma Mater)",
      url: "https://www.lu.lv/par-mums/lu-mediji/zinas/arhivs/arhiva-zina/t/11589/",
      note: "Professor at the Faculty of Computing, youngest academician in the history of the Latvian Academy of Sciences, first ERC funding to Latvia, Belovs and learning graphs, collaboration with Kaščejevs; short quote on learning graphs.",
    },
    {
      title: "“The next breakthrough in quantum physics could come from Latvia”, University of Latvia news, 23 October 2018",
      url: "https://www.lu.lv/par-mums/lu-mediji/zinas/zina/t/45181/",
      note: "TV3 report: created the Quantum Computing Centre, group of about 15, return to Latvia after nine years, interest in mathematics since childhood, ten-to-twenty-year forecast; source of the quoted sentence used as the profile quote.",
    },
    {
      title: "“We need to become the smallest superpower in quantum technology”, Research Latvia, 8 August 2024",
      url: "https://www.researchlatvia.gov.lv/en/we-need-become-smallest-superpower-quantum-technology",
      note: "Interview: tenured professor, head of the Center for Quantum Computer Science, full member of the Latvian Academy of Sciences, the Latvian Quantum Initiative and its partners.",
    },
    {
      title: "Latvian Quantum Technologies Initiative, Institute of Solid State Physics, University of Latvia",
      url: "https://cfi.lu.lv/en/latvian-quantum-technologies-initiative",
      note: "Project dates 1 February 2023 to 30 June 2026, total funding €6,190,000, funding programme, partners, focus areas and study modules; Ambainis and Kashcheyevs named as project leaders.",
    },
    {
      title: "Dense Quantum Coding and a Lower Bound for 1-way Quantum Automata, arXiv quant-ph/9804043",
      url: "https://arxiv.org/abs/quant-ph/9804043",
      note: "Authors, submission date 18 April 1998, and the abstract’s claims on quantum encodings and the exponential lower bound for one-way quantum finite automata.",
    },
    {
      title: "Quantum lower bounds by quantum arguments, arXiv quant-ph/0002066",
      url: "https://arxiv.org/abs/quant-ph/0002066",
      note: "Single-author paper submitted 24 February 2000; abstract describes the quantum adversary idea and the new Ω(√N) bounds for AND of ORs and inverting a permutation.",
    },
    {
      title: "Quantum walk algorithm for element distinctness, arXiv quant-ph/0311001",
      url: "https://arxiv.org/abs/quant-ph/0311001",
      note: "Submitted 1 November 2003; abstract gives O(N^(2/3)) queries, the improvement on the earlier O(N^(3/4)), the matching lower bound, and the O(N^(k/(k+1))) generalisation.",
    },
    {
      title: "Coins Make Quantum Walks Faster, arXiv quant-ph/0402107",
      url: "https://arxiv.org/abs/quant-ph/0402107",
      note: "Submitted 16 February 2004 with Kempe and Rivosh; O(√N log N) grid search in two dimensions, O(√N) in three or more, Ω(N) for the coinless continuous walk and for a poor coin choice.",
    },
    {
      title: "Forrelation: A Problem that Optimally Separates Quantum from Classical Computing, arXiv 1411.5729",
      url: "https://arxiv.org/abs/1411.5729",
      note: "Submitted 21 November 2014 with Scott Aaronson; one quantum query versus about √N/log N randomised queries, the O(N^(1−1/2t)) simulation, the 2002 open question and BQP-completeness.",
    },
    {
      title: "Separations in Query Complexity Based on Pointer Functions, arXiv 1506.04719",
      url: "https://arxiv.org/abs/1506.04719",
      note: "Submitted 15 June 2015; authors, the disproof of the 1986 Saks–Wigderson conjecture, and the stated deterministic, zero-error randomised and quantum bounds.",
    },
  ],
};
