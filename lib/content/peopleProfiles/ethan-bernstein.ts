import type { Person } from "../people";

export const person: Person = {
  slug: "ethan-bernstein",
  name: "Ethan Bernstein",
  nationality: "Not stated in the sources we checked",
  field: "Theoretical computer science: quantum complexity theory and quantum query complexity",
  affiliations: [
    "University of California, Berkeley, EECS Department (PhD, dissertation “Quantum Complexity Theory”, 1997, advised by Umesh Vazirani)",
    "Microsoft Corporation, Redmond, Washington (affiliation printed on his 1997 journal papers)",
  ],
  era: "algorithms",
  shortBio:
    "Berkeley-trained computer scientist who, with Umesh Vazirani, built complexity theory for quantum Turing machines and gave the Bernstein–Vazirani algorithm.",
  whyTheyMatter:
    "Ethan Bernstein co-wrote the paper that turned quantum computing into a branch of complexity theory. With his doctoral adviser Umesh Vazirani he showed, first at STOC 1993 and fully in 1997, that a quantum Turing machine can simulate any other efficiently, needs only modest precision, and sits between BPP and P^#P in power. The same paper gave the first oracle problem that a quantum computer solves in polynomial time while a bounded-error classical machine needs superpolynomial time, plus the one-query parity algorithm now taught under both names. He was also one of four authors who proved that quantum search needs about √N queries, the limit that Grover’s algorithm meets.",
  life: [
    { year: "1993", event: "Presents “Quantum complexity theory”, written with Umesh Vazirani, at the 25th Annual ACM Symposium on Theory of Computing (STOC); the proceedings version runs to pages 11–20." },
    { year: "1993", event: "The same work introduces recursive Fourier sampling, an oracle problem built to separate quantum from classical probabilistic computation, as Scott Aaronson’s later paper on the problem records." },
    { year: "1996", event: "On 31 May, Lov Grover posts his quantum search algorithm on arXiv; it becomes the matching upper bound for the lower bound Bernstein helps prove." },
    { year: "1996", event: "A manuscript of “Strengths and weaknesses of quantum computing”, with Bennett, Brassard and Vazirani, carries the date 11 December 1996 and lists Bernstein at Microsoft Corporation in Redmond." },
    { year: "1997", event: "On 1 January the Bennett–Bernstein–Brassard–Vazirani paper is posted to arXiv as quant-ph/9701001." },
    { year: "1997", event: "Completes a PhD in the EECS Department at the University of California, Berkeley, with the dissertation “Quantum Complexity Theory”, advised by Umesh Vazirani." },
    { year: "1997", event: "The full journal version of “Quantum complexity theory” appears in SIAM Journal on Computing, volume 26, issue 5, pages 1411–1473, with his affiliation given as Microsoft Corporation." },
    { year: "1997", event: "The same SIAM issue carries Daniel Simon’s “On the power of quantum computation” (pages 1474–1483), another early oracle separation." },
    { year: "1997", event: "“Strengths and weaknesses of quantum computing” is published in the same issue, pages 1510–1523, dated 1 October 1997." },
    { year: "2002", event: "Scott Aaronson posts a quantum lower bound for recursive Fourier sampling on 9 September, showing the Bernstein–Vazirani recursive algorithm is close to optimal." },
    { year: "2016", event: "A five-qubit trapped-ion computer described by Debnath and colleagues runs the Bernstein–Vazirani algorithm with an average success rate of 90%." },
    { year: "2018", event: "On 31 May Ran Raz and Avishay Tal post an oracle relative to which BQP is not contained in the polynomial hierarchy, a question that recursive Fourier sampling had been used to probe." },
  ],
  story: [
    {
      heading: "What the record says, and what it leaves out",
      paras: [
        "Ethan Bernstein is a name that almost every student of quantum computing meets in the first month, because it sits in front of one of the first algorithms they learn. Yet the public record about the man is short. This profile keeps to what the pages we opened actually state. The Berkeley EECS technical reports archive lists a 1997 PhD thesis titled “Quantum Complexity Theory” by Ethan J. Bernstein, with Umesh V. Vazirani as adviser. The journal versions of his two best-known papers, both printed in 1997, give his address as Microsoft Corporation, One Microsoft Way, Redmond, Washington. The main paper with Vazirani credits support from the US National Science Foundation under grant CCR-9310214.",
        "That is close to the whole biography the sources support. None of the pages we opened gives a year or place of birth, an undergraduate degree, a nationality, later job titles, or prizes. We have left all of those out rather than guess. The rest of this profile is about the work, which is better documented and matters more to a reader who wants to understand the field.",
        "The work itself is unusually influential for so short a publication list. Two papers carry most of the weight. The first, “Quantum complexity theory” with Vazirani, appeared at the ACM Symposium on Theory of Computing in 1993 and in full in SIAM Journal on Computing in 1997. It set up the formal machinery that computer scientists still use when they compare quantum and classical computers, and it contained the parity-finding algorithm now called the Bernstein–Vazirani algorithm. The second, “Strengths and weaknesses of quantum computing” with Charles Bennett, Gilles Brassard and Vazirani, proved that no quantum algorithm can search an unstructured list much faster than Grover’s algorithm does. One paper said what quantum computers can do that classical ones cannot; the other said what they cannot do either.",
        "Read together, those two results frame the decade. Before them, quantum computing was a set of physical ideas and a handful of toy problems. After them, it had a complexity class (BQP) with known upper and lower neighbours, an oracle separation, and a proven speed limit for brute-force search. Much of the vocabulary in modern papers, such as query complexity, oracle separation, and the relation between BQP and NP, traces back to these pages.",
      ],
    },
    {
      heading: "The question behind the 1993 paper",
      paras: [
        "Complexity theory sorts problems by how the cost of solving them grows with input size. A problem is called efficient, or tractable, when some algorithm solves it in time bounded by a polynomial in the input length n, for example n² or n³ steps. The class P holds problems a deterministic machine solves in polynomial time; BPP holds problems a randomised machine solves in polynomial time with error probability bounded below one half, say at most one third. Repeating a BPP algorithm and taking a majority vote pushes the error as low as you like.",
        "Behind this classification sits a working belief often called the extended or strong Church–Turing thesis: any reasonable physical computing device can be simulated by a probabilistic Turing machine with at most polynomial slowdown. If the belief holds, the classes P and BPP describe what nature lets anyone compute efficiently, whatever hardware they build. The Bernstein–Vazirani abstract names this the complexity-theoretic Church–Turing thesis, and their paper set out to test it against quantum mechanics.",
        "David Deutsch had already defined a quantum Turing machine in 1985. It is a Turing machine whose configuration is a superposition: instead of being in one state with the head at one cell, it carries complex amplitudes over many configurations at once, and each step applies a fixed local rule that must preserve total probability. Deutsch’s model raised the right question but left the complexity theory open. Is there an efficient universal quantum machine, one that can simulate any other with only polynomial overhead? How precisely must the amplitudes be specified? Can such a machine be programmed with loops and subroutines like a classical one? And how much more powerful could it be?",
        "Bernstein and Vazirani answered each of these in turn. Their abstract lists the results: an efficient universal quantum Turing machine in Deutsch’s model; a set of programming primitives, including looping, branching and composition; a proof that O(log T) bits of precision in the transition amplitudes are enough for a computation of T steps; an oracle problem solvable in quantum polynomial time but requiring superpolynomial time on a bounded-error probabilistic machine; and the containment BPP ⊆ BQP ⊆ P^#P. Each of these turned an open worry into a settled fact, which is why the paper is still cited as a foundation of the subject.",
      ],
    },
    {
      heading: "From a conference abstract to a sixty-page journal paper",
      paras: [
        "The first version appeared in the proceedings of the 25th Annual ACM Symposium on Theory of Computing in 1993, pages 11 to 20, with DOI 10.1145/167088.167097. STOC is one of the two main annual meetings of theoretical computer science, and a ten-page extended abstract there is how most results in the field are first announced. The journal version, which footnotes the STOC paper as its preliminary form, runs from page 1411 to page 1473 of SIAM Journal on Computing volume 26, issue 5, published in 1997.",
        "The gap of four years reflects how much detail the full proofs required. The journal paper has sections on the definition of a quantum Turing machine, on how to see a randomised computation in physics-like terms, on precision, on input and output conventions, on programming with reversible machines, on changing the basis in which a machine computes, and on building an efficient machine that carries out any given unitary transformation. Most of this is careful engineering of the model, the kind of work that makes later results possible because everyone can then argue about the same object.",
        "That same 1997 issue of SIAM Journal on Computing is a landmark collection. Daniel Simon’s “On the power of quantum computation”, pages 1474 to 1483, follows directly; it gives a problem about functions hidden behind an XOR mask that a quantum computer solves exponentially faster than a classical probabilistic one, and its abstract notes that Peter Shor later built his factoring and discrete logarithm algorithms on this work. “Strengths and weaknesses of quantum computing”, the four-author lower-bound paper, appears in the same issue at pages 1510 to 1523. Simon’s paper also lists Microsoft Corporation as the author’s affiliation.",
        "The journal version of Bernstein and Vazirani’s paper also records how quickly the field moved after 1993. Its introduction notes that Simon later strengthened the time bound of their oracle separation, and it mentions Grover’s algorithm, which gives an O(2^(n/2)) quantum procedure for any problem in NP relative to any oracle. Neither result existed when the STOC version was written. The paper that began the complexity theory of quantum computing was, by the time it reached print, already surrounded by its descendants.",
      ],
    },
    {
      heading: "Making the quantum Turing machine a usable model",
      paras: [
        "A classical Turing machine is defined by a table: in state q reading symbol σ, write τ, move left or right, enter state p. A quantum Turing machine replaces each table entry with a list of complex amplitudes over all possible (write, move, new state) outcomes. The machine’s whole configuration, including the tape, evolves as a superposition. The rule that keeps this physical is that the evolution of the entire configuration must be unitary, meaning it preserves the total of squared amplitudes, which equals the total probability of all outcomes.",
        "Checking unitarity of an operator that acts on infinitely many configurations is awkward. One of the paper’s technical contributions is to reduce it to local conditions on the transition table. Their theorem states that a quantum Turing machine is well formed, its time evolution unitary, exactly when three local conditions hold: each configuration maps to a vector of unit length, different configurations map to orthogonal vectors, and a separability condition covering machines whose heads move in different directions. A designer can check these by inspecting the table rather than the whole infinite operator.",
        "Programming was the next hurdle. Quantum evolution is reversible, so a quantum machine cannot simply overwrite memory the way a classical program does. The paper builds on reversible classical Turing machines and proves what it calls a synchronisation theorem: any deterministic polynomial-time function can be computed by a reversible machine whose running time depends only on the length of the input. This matters because in a superposition of different inputs, branches that finish at different times would fail to interfere cleanly. Making every branch take the same number of steps lets later stages act on all branches together.",
        "With these tools the authors could compose machines, run loops, and branch on the contents of the tape, all inside a superposition. That is what makes the universal machine possible. A universal quantum Turing machine takes as input the description of another machine, an input for it, a time bound T and an accuracy ε, and produces a final superposition close to what the described machine would produce after T steps. The paper shows this can be done with only polynomial slowdown, so the class of problems solvable efficiently does not depend on which particular quantum machine you choose. Without that result, “efficient quantum computation” would not be a single well-defined notion.",
      ],
    },
    {
      heading: "Building any unitary from two-level rotations",
      paras: [
        "The most demanding part of the universal simulation is carrying out an arbitrary unitary transformation on a finite block of the machine’s state. A machine confined to k tape cells, with a finite set of states and symbols, lives in a space of dimension d equal to k times the number of states times the number of symbols. Its evolution on that space is a d by d unitary matrix. The universal machine must reproduce the effect of any such matrix to a chosen accuracy.",
        "The paper attacks this by decomposing the matrix into what it calls near-trivial transformations: matrices that act as the identity everywhere except on at most two basis directions, where they either apply a phase shift to one direction or rotate within the plane of two directions. The proof first shows how to move any given vector onto a multiple of the first basis vector using a sequence of these simple steps, then repeats column by column. The result is that any matrix close to unitary can be approximated by a product of polynomially many near-trivial matrices, with the errors bounded by a geometric series.",
        "The same idea appears today in every quantum computing textbook, where a general unitary is broken into two-level unitaries and then into one- and two-qubit gates. In the Turing machine setting there was an extra problem: the machine can apply only a fixed, finite set of rotation angles, because its transition table is finite. The paper solves this with a single fixed angle R equal to 2π multiplied by the sum of 2^(−2i) over i. Because the binary expansion of R/2π has a special pattern, integer multiples of R come arbitrarily close to any angle, and the needed multiple can be found quickly. Rotating by R that many times approximates the desired rotation.",
        "The journal version also cites other routes to universality, noting constructions by Solovay and Yao and by Adleman and coauthors of universal machines whose amplitudes are drawn from a small set of rational numbers. The broad lesson, which later results such as the Solovay–Kitaev theorem sharpened for circuits, is that a small fixed gate set suffices to approximate any quantum computation, and the cost of the approximation grows slowly with the accuracy demanded.",
      ],
    },
    {
      heading: "How much precision does a quantum computer need?",
      paras: [
        "An early objection to quantum computing ran like this: amplitudes are continuous complex numbers, so a quantum computer is really an analogue device, and analogue devices can hide unbounded computational power in infinitely precise parameters. If a quantum machine needed amplitudes specified to exponentially many digits, comparing it with a digital computer would be unfair, and building one would be hopeless.",
        "Bernstein and Vazirani showed the objection does not apply. The key observation, stated in their paper as a theorem, is that errors in a step-by-step simulation add up at worst linearly. Each step of a quantum computation is a unitary map, and unitary maps preserve distances between states: they rotate the state space without stretching it. So if every step is carried out with an error of at most δ, the error after T steps is at most about Tδ. Errors never get amplified by later steps; they simply accumulate. A corollary in the paper concludes that O(log T) bits of precision in the transition amplitudes suffice to simulate T steps to a fixed accuracy ε. In the paper’s words, quantum Turing machines are discrete devices.",
        "This is a statement about specifying amplitudes in the model, not about physical noise in hardware. Real qubits suffer random errors that also accumulate, and fighting them needed quantum error correction and the threshold theorem, which came later in the 1990s. But the linear accumulation argument is the same one that underlies error budgets in practice: if each of T gates contributes an error of size about δ, keeping the total below ε needs δ below roughly ε/T. The worked example below turns the logarithmic bound into numbers. Constants that depend on the machine’s details are ignored, so treat the results as an illustration of the scaling rather than exact counts.",
      ],
      worked: {
        title: "Worked example: bits of precision for a T-step computation",
        steps: [
          "Goal: keep the total error of a T-step computation below ε = 0.01, meaning the final state is within distance 0.01 of the ideal one.",
          "Linear accumulation: if each step has error at most δ, the total is at most Tδ. So we need δ ≤ ε/T.",
          "Rounding an amplitude to b binary digits after the point gives an error of at most about 2^(−b). Setting 2^(−b) ≈ ε/T gives b ≈ log₂(T/ε).",
          "T = 1,000,000 steps: T/ε = 10^8, and log₂(10^8) ≈ 26.6, so about 27 bits per amplitude.",
          "T = 1,000,000,000 steps: T/ε = 10^11, and log₂(10^11) ≈ 36.5, so about 37 bits.",
          "T = 10^12 steps: T/ε = 10^14, and log₂(10^14) ≈ 46.5, so about 47 bits.",
          "A millionfold increase in running time, from 10^6 to 10^12 steps, adds only about 20 bits. That slow, logarithmic growth is what the O(log T) bound means in practice.",
        ],
      },
    },
    {
      heading: "Fourier sampling: the one-query parity algorithm",
      paras: [
        "The algorithm that carries Bernstein’s name solves a problem that is easy to state. A black box, called an oracle, holds a secret string s of n bits. You may give it any n-bit string x, and it answers with one bit: the parity s·x, which is the number of positions where both s and x have a 1, taken modulo 2. Your task is to find s. In the language of Fourier analysis on bit strings, the function x ↦ s·x is one of the 2^n basic parity functions, and finding s means identifying which basic function the box computes, hence the name Fourier sampling in the paper.",
        "A classical algorithm needs n questions. The natural strategy asks x = 1000…0, then 0100…0, and so on, each query revealing one bit of s. No cleverer classical strategy can do better, because each answer is a single bit and s carries n bits of information, so at least n answers are needed even for an algorithm allowed to guess and make errors with small probability.",
        "A quantum algorithm needs one question. Prepare n qubits in |0…0⟩ and apply a Hadamard gate to each, giving an equal superposition of all 2^n strings. Make one oracle call in phase form, which multiplies the amplitude of each string x by (−1)^(s·x). In practice this uses one extra qubit prepared in (|0⟩ − |1⟩)/√2, the phase kickback trick, so that the oracle’s output bit becomes a sign. Apply Hadamards again and measure. The result is s, with certainty.",
        "Why does it work? The Hadamard transform on n qubits is its own inverse, and it maps the basis state |s⟩ to exactly the state that the oracle produced: an equal superposition with signs (−1)^(s·x). Applying it again therefore returns |s⟩. Another way to see it: the final amplitude of any outcome y is the average of (−1)^((s⊕y)·x) over all x. When y equals s every term is +1 and the average is 1. When y differs from s, exactly half the terms are +1 and half −1, and they cancel to zero. The worked example follows this cancellation for a four-bit secret. Students who have met the Deutsch–Jozsa algorithm will recognise the circuit, which is identical; only the promise on the function and the reading of the output change.",
      ],
      worked: {
        title: "Worked example: Bernstein–Vazirani with secret s = 1011",
        steps: [
          "Setup: n = 4 input qubits in |0000⟩ and one helper qubit in (|0⟩ − |1⟩)/√2. The oracle computes f(x) = s·x mod 2 = x₁ ⊕ x₃ ⊕ x₄ for s = 1011.",
          "Step 1, Hadamards: H on each input qubit gives all 16 strings x with amplitude 1/√16 = 1/4.",
          "Step 2, one oracle call: the helper qubit turns the output bit into a sign, so each amplitude becomes (1/4)(−1)^f(x). The 8 strings with f(x) = 1 get a minus sign: 0001, 0010, 0101, 0110, 1000, 1011, 1100, 1111. The other 8 keep a plus sign.",
          "Step 3, Hadamards again: the amplitude of an outcome y is (1/16) times the sum over all 16 strings x of (−1)^(f(x) + y·x).",
          "Outcome y = 1011: y·x equals f(x) for every x, so every exponent is even and every term is +1. The sum is 16, and the amplitude is 16/16 = 1.",
          "Outcome y = 0000: the sum is the plain sum of the signs from step 2, which is 8 − 8 = 0. Amplitude 0.",
          "Outcome y = 1010: f(x) + y·x has the same parity as x₄, which is 0 for 8 strings and 1 for the other 8, so the sum is 8 − 8 = 0. Amplitude 0.",
          "Outcome y = 1111: f(x) + y·x has the parity of x₂, again half and half, so the amplitude is 0. The same cancellation happens for every y other than 1011.",
          "Step 4, measure: the register reads 1011 with probability 1² = 1. One oracle call has revealed all four bits of the secret.",
          "Classical comparison: querying 1000, 0100, 0010 and 0001 returns 1, 0, 1, 1 in turn, which spells 1011, using four calls.",
        ],
      },
    },
    {
      heading: "Counting the saving honestly",
      paras: [
        "The single-level algorithm is a clear demonstration of interference, but it is important to measure the saving correctly. It replaces n queries with one. That is a polynomial improvement, a factor of n, not an exponential one. A classical computer that can make n queries finds s in time proportional to n, which is already efficient. On its own, then, Fourier sampling does not separate quantum from classical polynomial time; it only shows that a quantum algorithm can extract a global property of a function with fewer looks.",
        "Query counting is the right measure here because the oracle is a black box. In query complexity you count only calls to the box and treat all other work as free. This makes lower bounds possible: you can prove, as in the information argument above, that no classical algorithm can succeed with fewer than n calls, whatever else it does. Proving comparable lower bounds on total running time, without an oracle, is far beyond current techniques, as the next sections explain.",
        "The table below compares query counts for a few sizes. It also adds a column on the information carried by each answer. A classical answer is one bit. The quantum algorithm’s single call also returns, in effect, one bit per input string, but as a sign on a superposition rather than a value you can read; interference then collects all those signs into one readable outcome. That is the real content of the algorithm.",
        "The difference matters for hardware too. Because the circuit uses one oracle call and two layers of Hadamards, it is short, and it became a standard test for early devices. In 2016 a five-qubit trapped-ion system reported by Debnath and colleagues, with a mean gate fidelity of 98%, ran the Bernstein–Vazirani algorithm with an average success rate of 90%, alongside the Deutsch–Jozsa algorithm at 95%. Such runs check that gates and interference work, not that quantum computers are faster in any useful sense.",
      ],
      table: {
        caption: "Queries needed to find an n-bit secret parity string s",
        head: ["n (bits in s)", "Classical queries (deterministic or randomised)", "Quantum queries (Bernstein–Vazirani)", "Ratio"],
        rows: [
          ["4", "4", "1", "4"],
          ["8", "8", "1", "8"],
          ["16", "16", "1", "16"],
          ["64", "64", "1", "64"],
          ["1,024", "1,024", "1", "1,024"],
        ],
      },
    },
    {
      heading: "Recursive Fourier sampling: stacking the problem",
      paras: [
        "To get a superpolynomial gap, Bernstein and Vazirani turned Fourier sampling into a recursive problem. Scott Aaronson’s 2002 paper on the problem describes it as a tree-structured oracle problem introduced in 1993 to separate BPP from BQP relative to an oracle. The idea is to make each oracle answer at one level itself the result of solving a Fourier sampling problem one level down.",
        "Picture a tree of height h. Each vertex below the top has 2^n children, one for each n-bit string. Each vertex hides its own secret string. A fixed Boolean function g, which takes an n-bit string and returns one bit, links the levels: for a vertex with secret s and a child labelled x, the child’s secret s′ must satisfy g(s′) = s·x. At the bottom level the oracle answers parity queries directly. The goal is to compute g of the secret at the root.",
        "A classical solver has to work from the bottom up. To learn the root secret it needs n parity values from the root, each of which is g applied to a child’s secret, each of which needs n parity values from that child, and so on. That is n^h queries in total, and Aaronson notes that n^h always suffice. The journal version of Bernstein and Vazirani states the separation as a problem that cannot be solved in n^(o(log n)) time by a probabilistic machine with error bounded below one half, when the height is set to about log n.",
        "A quantum solver can run the one-query algorithm at every level, but with a cost. To use a child’s answer as a phase at the level above, the algorithm must first compute the child’s secret into a work register, then turn g of it into a sign, then run the child computation backwards to erase the work register. Without that erasure, the leftover data would record which branch was taken and destroy the interference above. So every level calls the level below twice, and the query count grows like 2^h. With h = log n, that is n quantum queries against n^(log n) classical ones. Aaronson calls the resulting speed-up quasipolynomial: larger than any polynomial, smaller than exponential.",
      ],
      worked: {
        title: "Worked example: recursive Fourier sampling at depth 2 with n = 2",
        steps: [
          "Choose g(s) = 1 only for s = 11 (an AND of the two bits). Hide the root secret s_root = 10, so the answer we want is g(10) = 0.",
          "Root parities: for each first-level string x₁, the value s_root·x₁ is 0 for 00, 0 for 01, 1 for 10 and 1 for 11.",
          "Children: each child x₁ needs a secret whose g matches. Children 10 and 11 need g = 1, so their secret is 11. Children 00 and 01 need g = 0; pick 00 for child 00 and 01 for child 01.",
          "Leaves: the oracle answers A(x₁, x₂) = (secret of child x₁)·x₂, one bit per query.",
          "Classical route: query A(10, 10) = 1 and A(10, 01) = 1, so child 10 has secret 11 and g = 1, the first root bit. Query A(01, 10) = 0 and A(01, 01) = 1, so child 01 has secret 01 and g = 0, the second root bit. The root secret is 10, and g(10) = 0. Total: 4 = n^h = 2² queries.",
          "Quantum route, inner level: for a superposition over all four x₁, run the one-query algorithm on each child at once. One leaf query writes each child’s secret into a work register.",
          "Phase step: compute g of the work register into a sign. Branch x₁ now carries (−1)^g, which equals (−1)^(s_root·x₁): signs +, +, −, − on 00, 01, 10, 11.",
          "Clean-up: run the inner algorithm in reverse with a second leaf query, returning the work register to 00 so it no longer marks the branches.",
          "Outer level: Hadamards on the x₁ register turn the signs (+, +, −, −)/2 into the single state |10⟩. Measuring gives s_root = 10 and g(10) = 0, using 2 leaf queries.",
          "If this answer must itself be fed upward as a clean phase in a taller tree, the whole procedure is run forward and backward once more, giving 4 = 2² queries. At this tiny size quantum and classical counts tie; the gap opens as n and h grow, as the next table shows.",
        ],
      },
      table: {
        caption: "Query counts for recursive Fourier sampling with height h = log₂ n (classical n^h against quantum 2^h)",
        head: ["n", "Height h", "Classical queries n^h", "Quantum queries 2^h"],
        rows: [
          ["4", "2", "16", "4"],
          ["16", "4", "65,536", "16"],
          ["64", "6", "about 6.87 × 10^10", "64"],
          ["1,024", "10", "about 1.27 × 10^30", "1,024"],
        ],
      },
    },
    {
      heading: "Why BQP sits between BPP and P^#P",
      paras: [
        "BQP is the class of decision problems a quantum computer solves in polynomial time with error probability at most one third. Bernstein and Vazirani placed it between two familiar classes: BPP ⊆ BQP ⊆ P^#P. The lower containment says a quantum computer can do anything a randomised classical computer can, which follows because a quantum machine can simulate coin flips and reversible versions of classical steps. The upper containment says a classical machine with access to a counting oracle can simulate any quantum computation.",
        "The counting class #P contains problems of the form “how many solutions does this have?”, such as counting satisfying assignments of a Boolean formula. P^#P is what a polynomial-time machine can do if it may ask such counting questions for free. The reason quantum computation fits inside is that the final amplitude of an outcome is a sum over exponentially many computational paths, each contributing a product of transition amplitudes. With amplitudes restricted to suitable values, that sum can be rewritten as the difference between two counts of paths, and counts are exactly what #P computes.",
        "The upper bound has a sobering consequence that the abstract states directly. Proving, without oracles, that quantum computers are more powerful than classical probabilistic ones would mean proving BPP ≠ BQP, which in turn would imply BPP ≠ P^#P, and that would be a major breakthrough in complexity theory. Nobody knows today even whether P equals PSPACE, a larger class containing P^#P. So any unconditional proof that quantum computers are faster for some problem is far out of reach. This is why the evidence for quantum advantage takes the form of oracle separations, as in this paper, or of conditional arguments that assume some widely believed classical conjecture.",
        "Later work tightened the upper bound, placing BQP inside PP, a class related to counting. But the shape of the picture that Bernstein and Vazirani drew has not changed: quantum computing lives between randomised computation and counting, and its exact position cannot be pinned down without resolving questions that have been open for half a century.",
      ],
    },
    {
      heading: "Oracle separations: what they prove and what they do not",
      paras: [
        "An oracle separation shows that two classes differ when both are given access to the same black box. Bernstein and Vazirani’s recursive Fourier sampling gives an oracle relative to which some problem is in BQP but needs superpolynomial time on a bounded-error classical machine. The abstract presents this as the first formal evidence against the complexity-theoretic Church–Turing thesis.",
        "Oracle results have a well-known limitation. In 1975 Baker, Gill and Solovay showed there are oracles relative to which P equals NP and others relative to which they differ, so oracle results cannot by themselves settle questions about unrelativised classes. A separation relative to an oracle says that any proof that the classes are equal must use some property of computation that does not survive the addition of a black box. It is evidence, not proof.",
        "In the quantum case, though, the evidence is more concrete than usual. The oracle in these problems corresponds to a subroutine whose internals the algorithm does not exploit. If a quantum algorithm beats every classical algorithm when the subroutine is a black box, the same structure might be found in a concrete problem where the subroutine is something real and efficiently computable. Simon’s problem, published in the same 1997 issue, is a black-box problem of this kind, and his abstract notes that Shor built on it to obtain polynomial-time quantum algorithms for factoring and discrete logarithms, where the black box is replaced by modular arithmetic.",
        "Recursive Fourier sampling went the other way: it remained an abstract benchmark rather than becoming a practical algorithm. Its quantum advantage is quasipolynomial, and the problem has no known natural instance outside the oracle setting. Its lasting role is in complexity theory, where it became a test case for how far BQP reaches beyond classical classes, including the polynomial hierarchy, as later sections describe.",
      ],
    },
    {
      heading: "Strengths and weaknesses: the speed limit on quantum search",
      paras: [
        "After factoring, the next natural hope was that quantum computers might solve NP-complete problems, such as satisfiability, efficiently. The four-author paper by Bennett, Bernstein, Brassard and Vazirani addressed that hope head on. The manuscript on Vazirani’s Berkeley pages is dated 11 December 1996; the arXiv version was posted on 1 January 1997, and the paper was published in SIAM Journal on Computing in October 1997. Its author list joined two physics-minded pioneers of quantum cryptography, Charles Bennett of IBM’s T. J. Watson Research Laboratory and Gilles Brassard of the Université de Montréal, with the Berkeley complexity theorists, Vazirani and Bernstein, now at Microsoft.",
        "The central theorem concerns a uniformly random oracle. For any running time T(n) that grows more slowly than 2^(n/2), the paper proves that with probability 1 over the random oracle, NP is not contained in the class of problems a quantum machine solves in time T(n). In plainer terms, relative to a random black box, no quantum algorithm can solve all NP problems in less than about 2^(n/2) steps. Since there are 2^n possible witnesses of length n, this means quantum search can save at most a square root over brute force.",
        "A second theorem uses a random permutation as the oracle and shows that NP ∩ coNP cannot be solved in time growing more slowly than 2^(n/3). As a corollary, relative to a random permutation oracle there is a quantum one-way permutation: a function that classical machines compute easily but quantum machines need exponential time to invert. The authors remarked that they had no evidence the 1/3 in the exponent was fundamental.",
        "The timing gave the paper an unusual twist. Lov Grover posted his search algorithm on 31 May 1996, finding a marked item among N in O(√N) steps, and his abstract already remarked that the algorithm is within a small constant factor of the fastest possible. The four-author bound showed why: their o(2^(n/2)) limit is exactly matched by Grover’s O(2^(n/2)) algorithm for NP relative to any oracle. The paper states that its bound is tight for this reason. Grover’s algorithm and the BBBV bound are usually taught together, as the upper and lower halves of one result.",
      ],
    },
    {
      heading: "How the lower bound argument works",
      paras: [
        "The proof idea is easiest to follow for the basic search problem. There are N items and a black box that answers whether item x is marked. Suppose a quantum algorithm makes T queries. At each query, the algorithm’s state is a superposition over which item it is asking about. Call the squared amplitude on item x at query t its query weight. Because the amplitudes at each step form a unit vector, the query weights at one step add up to 1, and over all T steps they add up to T.",
        "Now spread that total over N items. Some item x must receive total weight at most T/N, since otherwise the sum would exceed T. Compare two runs of the algorithm: one with no item marked, one with only x marked. The two runs differ only when the algorithm queries x, and each query changes the state by an amount proportional to the amplitude on x at that step. Because every step is unitary, a difference introduced at one step is carried forward without growing. So the final states differ by at most twice the sum of the amplitudes on x across all steps.",
        "By the Cauchy–Schwarz inequality, the sum of T amplitudes whose squares add up to at most T/N is at most √(T × T/N) = T/√N. The final states therefore differ by at most 2T/√N. If T is much smaller than √N, the two runs end in nearly the same state, so no measurement can reliably tell whether x was marked. The four-author paper formalises this as a theorem bounding how far the final state moves when oracle answers change on a set of query steps, together with a result converting a distance ε between states into a difference of at most 4ε in the probability of any measurement outcome. Their proof for random oracles needed more work than this sketch, because it must handle every problem in NP at once.",
        "The argument does not care what the algorithm does between queries. That is its strength: it rules out every possible quantum strategy for unstructured search, clever or not. It is also why it says nothing about structured problems such as factoring, where an algorithm can exploit patterns in the function rather than treating it as a black box. The worked example and table put numbers on the bound.",
      ],
      worked: {
        title: "Worked example: the √N limit for searching N = 2^20 items",
        steps: [
          "Size: n = 20 bits gives N = 2^20 = 1,048,576 items, and √N = 1,024.",
          "Bound from the argument: after T queries, the run with an unmarked list and the run with item x marked differ by at most 2T/√N in distance.",
          "To distinguish them reasonably well, suppose we need a distance of at least 0.5. Then 2T/1,024 ≥ 0.5, so T ≥ 256 queries. Any quantum algorithm must spend at least that many.",
          "Grover’s algorithm uses about (π/4)√N ≈ 0.785 × 1,024 ≈ 804 queries to find the marked item with high probability. That is within a small constant factor of the bound.",
          "A classical algorithm that checks items one at a time needs about N/2 = 524,288 queries to reach a 50% chance of finding the item.",
          "Conclusion: quantum search beats classical search by a factor of roughly √N, here about 650 when comparing 524,288 with 804, but no quantum algorithm can do fundamentally better than order √N. The exact constants (0.5, 2, π/4) shift the numbers but not the square-root scaling.",
        ],
      },
      table: {
        caption: "Unstructured search over N = 2^n items: classical N/2 against the quantum √N scale (lower-bound line uses T ≥ √N/4 from the example)",
        head: ["n", "N = 2^n", "Classical N/2", "Lower bound √N/4", "Grover ≈ (π/4)√N"],
        rows: [
          ["10", "1,024", "512", "8", "25"],
          ["20", "1,048,576", "524,288", "256", "804"],
          ["30", "1,073,741,824", "536,870,912", "8,192", "25,736"],
          ["40", "1,099,511,627,776", "549,755,813,888", "262,144", "823,550"],
        ],
      },
    },
    {
      heading: "Limits, later work and where the questions stand",
      paras: [
        "The four-author paper was careful about its own scope. Its authors wrote that the oracle results do not rule out NP ⊆ BQP; they rule out only an approach that treats the problem as a black box and relies on quantum effects alone. A quantum algorithm for an NP-complete problem would have to use the structure of that problem, which is also what classical algorithms must do to beat brute force. Nearly three decades later, no such algorithm is known, and the square-root limit remains the main reason researchers expect at most polynomial quantum speed-ups for general combinatorial search.",
        "Recursive Fourier sampling had its own afterlife. Aaronson’s 2002 paper, posted on 9 September and revised in 2004, asked whether the 2^h quantum cost, forced by the need to uncompute at every level, could be avoided. Using Ambainis’s adversary method he proved a lower bound of order (1/(1 − μ(g)))^(h/2) queries, where μ(g), which he called the nonparity coefficient, measures how far g is from a parity function. When g is not a parity this gives 2^(Ω(h)) queries, so the recursive algorithm is close to optimal. When g is a parity, one classical query suffices. Aaronson read the result as evidence that the need to erase garbage can be a real limit on quantum computation.",
        "The same paper recorded a conjecture by Vazirani and others that recursive Fourier sampling lies outside the polynomial hierarchy (PH), a tower of classes generalising NP, and called the relationship between BQP and PH one of the central open problems in quantum complexity theory. In 2018 Ran Raz and Avishay Tal settled the oracle version. Their paper, dated 31 May 2018, gives a distribution that a quantum algorithm distinguishes from uniform with one query and O(log N) time, while no constant-depth circuit of quasipolynomial size can do so with advantage better than polylog(N)/√N. This yields an oracle relative to which BQP is not contained in PH. Their construction uses a different problem, but it answers the kind of question that recursive Fourier sampling was introduced to raise.",
        "On the experimental side, the one-level algorithm became a benchmark for small processors because its circuit is shallow and its correct answer is a single known string. The 2016 trapped-ion run reported by Debnath and colleagues is one dated example, with 90% average success on five qubits. Such demonstrations test hardware; they are not evidence of practical advantage, because the classical cost of the same task is only n queries. As of 2026, the unconditional separation of BQP from BPP remains open, exactly as the 1997 paper’s P^#P bound suggested it would be.",
      ],
    },
  ],
  keyContributions: [
    {
      title: "Complexity theory of quantum Turing machines",
      year: "1993–1997",
      description:
        "With Umesh Vazirani, showed that Deutsch’s quantum Turing machine admits an efficient universal machine, gave local conditions for a machine to be well formed, proved a synchronisation theorem for reversible machines, and built programming primitives such as loops and branching. This made “efficient quantum computation” a single well-defined notion and gave the field the class BQP as its central object.",
    },
    {
      title: "The Bernstein–Vazirani algorithm (Fourier sampling)",
      year: "1993",
      description:
        "Gave a quantum algorithm that finds a hidden n-bit string s from an oracle computing the parity s·x using a single query, where any classical algorithm needs n queries. The circuit, Hadamards, one phase oracle call and Hadamards again, is now a standard first example of quantum interference and a common benchmark for small processors.",
    },
    {
      title: "Recursive Fourier sampling and the first quantum oracle separation",
      year: "1993",
      description:
        "Stacked Fourier sampling into a tree of height about log n, producing an oracle problem that a quantum computer solves with about n queries while a bounded-error classical machine needs n^(Ω(log n)) time. This was the first formal evidence against the extended Church–Turing thesis and later became a test case for the relationship between BQP and the polynomial hierarchy.",
    },
    {
      title: "Logarithmic precision suffices",
      year: "1997",
      description:
        "Proved that errors in simulating a quantum computation accumulate at most linearly, because unitary steps do not stretch distances, so O(log T) bits of precision per amplitude are enough for a T-step computation. This answered the worry that quantum computers might be analogue devices needing unbounded precision and established them as discrete models comparable with digital computers.",
    },
    {
      title: "BQP between BPP and P^#P",
      year: "1993–1997",
      description:
        "Showed that quantum polynomial time contains classical randomised polynomial time and is contained in polynomial time with a counting oracle. The upper bound means an unconditional proof that quantum computers beat classical ones would separate BPP from P^#P, a major open problem, which explains why quantum advantage is argued through oracles or conjectures.",
    },
    {
      title: "Optimality of quantum search (BBBV)",
      year: "1997",
      description:
        "With Bennett, Brassard and Vazirani, proved that relative to a random oracle NP cannot be solved by a quantum machine in time o(2^(n/2)), and that NP ∩ coNP cannot be solved in time o(2^(n/3)) relative to a random permutation. The first bound is matched by Grover’s algorithm, showing that square-root speed-ups are the most black-box quantum search can give.",
    },
  ],
  publications: [
    {
      title: "Quantum complexity theory (with Umesh Vazirani), STOC proceedings version",
      year: "1993",
      venue: "Proceedings of the 25th Annual ACM Symposium on Theory of Computing, pages 11–20",
      url: "https://bibtex.github.io/STOC-1993-BernsteinV.html",
    },
    {
      title: "Quantum complexity theory (with Umesh Vazirani), journal version",
      year: "1997",
      venue: "SIAM Journal on Computing 26(5), pages 1411–1473",
      url: "https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf",
    },
    {
      title: "Quantum Complexity Theory (PhD dissertation)",
      year: "1997",
      venue: "EECS Department, University of California, Berkeley",
      url: "https://www2.eecs.berkeley.edu/Pubs/TechRpts/1997/8024.html",
    },
    {
      title: "Strengths and weaknesses of quantum computing (with Bennett, Brassard and Vazirani), arXiv version",
      year: "1997",
      venue: "arXiv quant-ph/9701001",
      url: "https://arxiv.org/abs/quant-ph/9701001",
    },
    {
      title: "Strengths and weaknesses of quantum computing, journal version",
      year: "1997",
      venue: "SIAM Journal on Computing 26(5), pages 1510–1523",
      url: "https://scilit.com/publications/7fca383f4830db8bf4216909b77df9c7",
    },
  ],
  legacy: [
    "The formal setting that Bernstein and Vazirani built is still the starting point of quantum complexity theory. When a paper today states that a problem is in BQP, or that some task gives an oracle separation, it relies on the facts their paper established: that the class does not depend on the choice of machine, that modest precision is enough, and that BQP sits inside P^#P. Most researchers now work with quantum circuits rather than Turing machines, but the circuit model inherits these results through later equivalence proofs.",
    "The Bernstein–Vazirani algorithm became one of the canonical teaching examples, usually presented right after the Deutsch–Jozsa algorithm because the circuit is the same. It shows phase kickback, the Hadamard transform as a Fourier transform over bit strings, and complete destructive interference in a setting small enough to work by hand. Its shallow circuit has also made it a routine check of early quantum processors.",
    "Recursive Fourier sampling opened a line of research on how quantum computation relates to classical classes beyond BPP, especially the polynomial hierarchy. Aaronson’s 2002 lower bound tied its cost to the price of uncomputation, and the 2018 Raz–Tal oracle separation of BQP from PH answered the question the problem had been used to probe, though through a different construction.",
    "The four-author search lower bound set realistic expectations for the field. It explains why researchers expect quadratic, not exponential, speed-ups for unstructured search and brute-force attacks, a point that matters in assessing quantum threats to symmetric cryptography and in judging claims about quantum optimisation. Its proof idea, tracking how much query weight lands on each input, grew into the hybrid and adversary methods that are now standard tools for proving quantum lower bounds.",
  ],
  misconceptions: [
    {
      myth: "The Bernstein–Vazirani algorithm gives an exponential quantum speed-up.",
      fact: "The single-level algorithm uses one query where a classical algorithm uses n, a polynomial saving. The superpolynomial gap in the 1993 paper comes from the recursive version, and even there it is quasipolynomial, roughly n against n^(log n), and holds relative to an oracle.",
    },
    {
      myth: "Bernstein and Vazirani proved that quantum computers are more powerful than classical computers.",
      fact: "They proved it relative to an oracle. Their own upper bound, BQP ⊆ P^#P, shows that an unconditional proof would require a breakthrough in classical complexity theory, and that question remains open.",
    },
    {
      myth: "The BBBV paper proved that quantum computers cannot solve NP-complete problems efficiently.",
      fact: "The authors stated explicitly that their results do not rule out NP ⊆ BQP. They rule out only black-box approaches, which cannot beat a square-root speed-up over brute-force search.",
    },
    {
      myth: "Quantum computers need infinitely precise amplitudes, so they are really analogue machines.",
      fact: "Bernstein and Vazirani proved that errors add up at most linearly over the steps of a computation, so O(log T) bits of precision per amplitude suffice for T steps. Physical noise is a separate problem, handled by error correction.",
    },
  ],
  faq: [
    {
      q: "Who was Ethan Bernstein?",
      a: "He was the first author, with his doctoral adviser Umesh Vazirani, of “Quantum complexity theory”, presented at STOC in 1993 and published in SIAM Journal on Computing in 1997, and a co-author of the 1997 paper “Strengths and weaknesses of quantum computing”. Berkeley’s EECS archive lists his 1997 PhD dissertation, also titled “Quantum Complexity Theory”. His 1997 journal papers give his affiliation as Microsoft Corporation in Redmond. The sources we checked do not give his birth date, birthplace or later career, so this profile leaves those out.",
    },
    {
      q: "What problem does the Bernstein–Vazirani algorithm solve?",
      a: "A black box holds a secret n-bit string s and, given any n-bit string x, returns the parity s·x, the number of shared 1s modulo 2. The task is to find s. Classically this takes n queries, one per bit. The quantum algorithm applies Hadamard gates to n qubits, makes one oracle call that turns the parity into a sign, applies Hadamards again and measures. The result is s with certainty after a single query.",
    },
    {
      q: "How is it different from the Deutsch–Jozsa algorithm?",
      a: "The circuits are the same: Hadamards, one phase oracle call, Hadamards, measure. What differs is the promise on the function and what you read off. In Deutsch–Jozsa the function is constant or balanced, and you only check whether the output is all zeros. In Bernstein–Vazirani the function is a parity s·x, and the full output string is the answer. The Deutsch–Jozsa saving is against deterministic classical algorithms; the Bernstein–Vazirani saving of n queries to one holds even against randomised classical algorithms.",
    },
    {
      q: "What is recursive Fourier sampling?",
      a: "It is a layered version of the parity problem, introduced in the 1993 paper. Secrets sit at every vertex of a tree of height h, and each oracle answer at one level is defined as a fixed function g of a secret one level down. Classically you must solve every subproblem, costing about n^h queries. A quantum algorithm can run the one-query method at each level, uncomputing as it goes, for about 2^h queries. With h about log n this gives a quasipolynomial gap, the first oracle separation of quantum from classical probabilistic computation.",
    },
    {
      q: "What does BQP ⊆ P^#P mean?",
      a: "It means any problem a quantum computer solves efficiently can also be solved by a classical polynomial-time machine that is allowed to ask counting questions, such as how many inputs satisfy a formula. The reason is that a quantum amplitude is a sum over many computational paths, which can be expressed through counts. The consequence is that proving quantum computers are strictly more powerful than classical randomised ones, without oracles, would also separate BPP from P^#P, which nobody knows how to do.",
    },
    {
      q: "What did the Bennett–Bernstein–Brassard–Vazirani paper prove?",
      a: "It proved that, relative to a random oracle, no quantum algorithm can solve all NP problems in time growing more slowly than 2^(n/2), and that NP ∩ coNP needs time 2^(n/3) relative to a random permutation oracle. For searching N items, this means order √N queries are necessary. Grover’s algorithm achieves O(√N), so the bound is tight. The paper also gives, relative to a random permutation, a one-way permutation that is hard for quantum computers to invert.",
    },
    {
      q: "Does the √N lower bound mean quantum computers cannot solve NP-complete problems?",
      a: "No. The bound applies to black-box search, where the algorithm learns about the problem only by asking whether a candidate is a solution. A real NP-complete problem has structure that an algorithm might exploit, and the authors said plainly that their results do not rule out NP ⊆ BQP. What the bound does show is that any such algorithm would need ideas beyond quantum parallelism alone. No efficient quantum algorithm for an NP-complete problem is known.",
    },
    {
      q: "Why did the paper bother with quantum Turing machines instead of circuits?",
      a: "In 1993 the Turing machine was the standard model for defining complexity classes, and Deutsch had defined quantum computation in that form in 1985. To compare quantum and classical power on equal terms, Bernstein and Vazirani needed a universal machine, a precision bound and programming rules within that model. Circuit models became standard later, and their equivalence with quantum Turing machines means the results carry over.",
    },
    {
      q: "Has the Bernstein–Vazirani algorithm been run on real hardware?",
      a: "Yes, it is a common benchmark because its circuit is short. One dated example is the five-qubit trapped-ion computer described by Debnath and colleagues in 2016, which reported a mean gate fidelity of 98% and an average success rate of 90% for the Bernstein–Vazirani algorithm, alongside 95% for Deutsch–Jozsa. These runs test hardware quality rather than show a useful speed-up, since the classical cost is only n queries.",
    },
    {
      q: "Is recursive Fourier sampling still an open problem?",
      a: "Parts of it have been settled. Aaronson proved in 2002 that the recursive quantum algorithm is close to optimal: when g is not a parity function, about 2^(Ω(h)) quantum queries are needed, reflecting the cost of uncomputation. The wider question it was used to probe, whether BQP can lie outside the polynomial hierarchy relative to an oracle, was answered yes by Raz and Tal in 2018 with a different problem. Whether recursive Fourier sampling itself lies outside the hierarchy was described by Aaronson as an open problem.",
    },
  ],
  related: [
    { label: "Bernstein–Vazirani algorithm", href: "/algorithms/bernstein-vazirani" },
    { label: "Deutsch–Jozsa and Bernstein–Vazirani in Qiskit", href: "/learn/qiskit-deutsch-jozsa-bernstein-vazirani" },
    { label: "Quantum complexity theory", href: "/learn/quantum-complexity-theory" },
    { label: "BQP", href: "/dictionary/bqp" },
    { label: "Query complexity", href: "/dictionary/query-complexity" },
    { label: "Oracle separation", href: "/dictionary/oracle-separation" },
    { label: "Phase kickback", href: "/dictionary/phase-kickback" },
    { label: "Grover’s algorithm", href: "/algorithms/grovers-algorithm" },
    { label: "Simon’s algorithm", href: "/algorithms/simons-algorithm" },
    { label: "Hadamard gate", href: "/dictionary/hadamard-gate" },
  ],
  relatedPeople: ["umesh-vazirani", "charles-bennett", "gilles-brassard", "lov-grover", "scott-aaronson", "david-deutsch"],
  reviewed: "December 2026",
  sources: [
    {
      title: "Quantum Complexity Theory, Ethan J. Bernstein, PhD dissertation record, UC Berkeley EECS technical reports",
      url: "https://www2.eecs.berkeley.edu/Pubs/TechRpts/1997/8024.html",
      note: "Dissertation title, author name with middle initial, EECS Department at Berkeley, year 1997, PhD thesis type and adviser Umesh V. Vazirani. The page carries no abstract or page count.",
    },
    {
      title: "Quantum complexity theory, Bernstein and Vazirani, journal version PDF on Umesh Vazirani’s Berkeley pages",
      url: "https://people.eecs.berkeley.edu/~vazirani/pubs/bv.pdf",
      note: "Affiliations (Bernstein at Microsoft Corporation, Redmond), NSF grant CCR-9310214, abstract claims (universal QTM, O(log T) precision, oracle separation, BPP ⊆ BQP ⊆ P^#P), section structure, well-formedness and synchronisation theorems, near-trivial decomposition, fixed-angle rotation lemma, n^(o(log n)) statement, and mentions of Simon, Grover, Solovay and Yao.",
    },
    {
      title: "Quantum complexity theory, STOC 1993 bibliographic record (bibtex.github.io)",
      url: "https://bibtex.github.io/STOC-1993-BernsteinV.html",
      note: "Conference (25th Annual ACM Symposium on Theory of Computing), year 1993, pages 11–20, publisher ACM and DOI 10.1145/167088.167097.",
    },
    {
      title: "Quantum Complexity Theory, SIAM Journal on Computing record (researchr.org)",
      url: "https://researchr.org/publication/BernsteinV97/bibtex",
      note: "Journal details of the full version: SIAM Journal on Computing, volume 26, number 5, pages 1411–1473, 1997.",
    },
    {
      title: "Strengths and Weaknesses of Quantum Computing, arXiv abstract quant-ph/9701001",
      url: "https://arxiv.org/abs/quant-ph/9701001",
      note: "Author list, submission date 1 January 1997, DOI, and the abstract’s random-oracle bounds o(2^(n/2)) for NP and o(2^(n/3)) for NP ∩ coNP, with tightness via Grover.",
    },
    {
      title: "Strengths and Weaknesses of Quantum Computing, Scilit record (SIAM Journal on Computing)",
      url: "https://scilit.com/publications/7fca383f4830db8bf4216909b77df9c7",
      note: "Journal volume 26, issue 5, pages 1510–1523, publication date 1 October 1997 and DOI.",
    },
    {
      title: "Strengths and weaknesses of quantum computing, manuscript PDF on Umesh Vazirani’s Berkeley pages",
      url: "https://people.eecs.berkeley.edu/~vazirani/pubs/bbbv.pdf",
      note: "Manuscript date 11 December 1996, affiliations of all four authors (Bernstein at Microsoft, Redmond), Theorems 3.1, 3.3, 3.5 and 3.6, Corollary 3.7 on quantum one-way permutations, and the statement that the results do not rule out NP ⊆ BQP.",
    },
    {
      title: "On the Power of Quantum Computation, Daniel R. Simon, SIAM Journal on Computing PDF (course copy, University of Miami)",
      url: "https://web.cs.miami.edu/home/burt/learning/csc595.251/s0097539796298637.pdf",
      note: "Same SIAM issue (volume 26, number 5, pages 1474–1483, October 1997), Simon’s Microsoft affiliation, and the abstract’s note that Shor built on this work for factoring and discrete logarithms.",
    },
    {
      title: "A fast quantum mechanical algorithm for database search, Lov Grover, arXiv abstract quant-ph/9605043",
      url: "https://arxiv.org/abs/quant-ph/9605043",
      note: "Submission date 31 May 1996, the O(√N) step count, the classical N/2 comparison and the remark that the algorithm is within a small constant factor of the fastest possible.",
    },
    {
      title: "Quantum Lower Bound for Recursive Fourier Sampling, Scott Aaronson, arXiv abstract quant-ph/0209060",
      url: "https://arxiv.org/abs/quant-ph/0209060",
      note: "Submission date 9 September 2002 and revision in December 2004, attribution of recursive Fourier sampling to Bernstein and Vazirani, the near-optimality claim, the nonparity coefficient, and the point about uncomputation.",
    },
    {
      title: "Quantum Lower Bound for Recursive Fourier Sampling, full text on ar5iv (arXiv Labs)",
      url: "https://ar5iv.labs.arxiv.org/html/quant-ph/0209060",
      note: "Definition of the problem (tree of height h, 2^n children, function g), the 1993 date, classical n^h and quantum 2^h query counts, the uncomputation reason, the Ω((1/(1 − μ(g)))^(h/2)) bound, and the conjecture that the problem is not in PH.",
    },
    {
      title: "Demonstration of a small programmable quantum computer with atomic qubits, Debnath et al., arXiv abstract 1603.04512",
      url: "https://arxiv.org/abs/1603.04512v2",
      note: "Five-qubit trapped-ion processor, 98% mean gate fidelity, 90% average success for Bernstein–Vazirani and 95% for Deutsch–Jozsa, submission 15 March 2016 and DOI 10.1038/nature18648.",
    },
    {
      title: "Oracle Separation of BQP and PH, Raz and Tal, ECCC report TR18-107",
      url: "https://eccc.weizmann.ac.il/report/2018/107/",
      note: "Report date 31 May 2018, the one-query O(log N) quantum distinguisher, the polylog(N)/√N bound for quasipolynomial-size constant-depth circuits, and the resulting oracle with BQP not in PH.",
    },
  ],
};
