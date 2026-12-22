import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const complexityLesson: Lesson = {
  slug: "quantum-complexity-theory",
  level: 5,
  levelTitle: "Advanced Topics",
  title: "Quantum Complexity Theory",
  seoTitle: "Quantum Complexity Theory Explained: BQP, BPP, NP, Oracle Separations and What Is Proven",
  description:
    "A careful guide to what quantum computers can and cannot do in principle: the classes P, NP, BPP and BQP, error reduction with exact numbers, the proven chain up to PSPACE, path sums, query complexity and oracle separations from Deutsch–Jozsa to Raz–Tal, why factoring is not believed NP-complete, sampling arguments, and how to separate proof from evidence from belief.",
  intro: [
    "Complexity theory asks how the resources needed to solve a problem, usually time, grow with the size of the input. Quantum complexity theory asks the same question for quantum computers, and its main question is the one everyone wants answered: which problems become easy on a quantum computer, and which do not?",
    "The honest answer has three layers. A few things are proven. Many are believed on strong evidence. Many headline claims, such as ‘quantum computers solve NP-complete problems instantly’, are false as stated. This lesson keeps the three layers apart, using the proven inclusions between classes, the oracle results that show where speed-ups are real, and the open questions that nobody can answer yet.",
    "You need the Level 3 algorithm lessons, especially Grover’s algorithm, Simon’s algorithm and Shor’s algorithm. No prior complexity theory is assumed; every class used is defined, and the worked examples use small inputs you can check by hand.",
  ],
  youWillLearn: [
    "What a complexity class is, and the definitions of P, NP, BPP and BQP.",
    "How repetition and majority vote shrink the error of a bounded-error algorithm, with exact binomial numbers.",
    "The proven chain BPP ⊆ BQP ⊆ PP ⊆ P^#P ⊆ PSPACE, and why proving BPP ≠ BQP is out of reach.",
    "How a path sum computes an amplitude in polynomial memory, with signed path counts on a two-qubit circuit.",
    "Query complexity: Deutsch–Jozsa, Simon and Grover, and why oracle separations are evidence, not proof.",
    "What the Raz–Tal oracle separation of BQP from the polynomial hierarchy says and does not say.",
    "Why factoring is in BQP but sits in NP ∩ coNP and is not believed NP-complete, and what sampling arguments add.",
    "A five-level scale for how much to trust any claim of quantum advantage.",
  ],
  prerequisites: [
    { slug: "quantum-algorithms", title: "Quantum Algorithms" },
    { slug: "grovers-algorithm", title: "Grover’s Algorithm" },
    { slug: "simons-algorithm-explained", title: "Simon’s Algorithm" },
    { slug: "shors-algorithm", title: "Shor’s Algorithm" },
  ],
  next: [
    { slug: "tensor-networks", title: "Tensor Networks" },
    { slug: "resource-estimation", title: "Resource Estimation" },
    { slug: "annealing-versus-gate-models", title: "Annealing versus Gate Models" },
    { slug: "quantum-algorithm-design-patterns", title: "Quantum Algorithm Design Patterns" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "Explanations, examples and numbers on this page were written and computed for QuantumAtlas (NumPy 2.5.3); the circuit widgets are QuantumAtlas simulations. Each reference below was opened on 22 December 2026, and its note says what was checked on that page. Where a reference is an arXiv abstract page, only the abstract was used; where a full text was opened, the note says so. Statements about papers are the authors’ own results as their pages present them, at the date of each source.",
  sections: [
    {
      id: "what",
      heading: "What a complexity class is",
      blocks: [
        p("A decision problem is a question with a yes or no answer, for example ‘does this formula have a satisfying assignment?’ or ‘does N have a prime factor no larger than k?’. A complexity class is a collection of such problems that can be solved within a given resource budget. Classes are useful because membership does not depend on the details of one machine: a problem that one reasonable model solves in polynomial time, another solves in polynomial time too, up to a polynomial change in the exponent."),
        p("The key divide is between polynomial and exponential growth. If the running time is a polynomial in the input length n, such as n² or n³, doubling the input multiplies the work by a fixed factor (8 for n³). If it is exponential, such as 2ⁿ, every extra bit doubles the work again. ‘Efficient’ in complexity theory means polynomial time."),
        table(
          ["Class", "Informal meaning", "Example"],
          [
            ["P", "Solvable in polynomial time by a deterministic classical computer", "Is a graph connected? Is N prime? (The Cornell course notes record that primality testing was placed in P by the AKS algorithm in 2002.)"],
            ["NP", "A claimed yes-answer can be checked in polynomial time", "Does this formula have a satisfying assignment? Given one, checking it is easy."],
            ["BPP", "Solvable in polynomial time by a classical randomised computer that errs with probability at most 1/3", "Everything in P, since a deterministic algorithm is a randomised one that ignores its coins."],
            ["BQP", "Solvable in polynomial time by a quantum circuit family that errs with probability at most 1/3", "Decision versions of factoring and discrete logarithm (Shor)."],
            ["PSPACE", "Solvable using a polynomial amount of memory, with no limit on time", "Evaluating every amplitude of a polynomial-size quantum circuit, one path at a time (see below)."],
          ]
        ),
        p("The letters stand for bounded-error (B), probabilistic (P) and quantum (Q). Watrous’s survey ‘Quantum Computational Complexity’ defines BQP with ‘polynomial-time generated’ circuit families: an efficient classical procedure prints the circuit for each input length, each circuit outputs one qubit, yes-instances are accepted with probability at least 2/3 and no-instances with probability at most 1/3. Montanaro’s survey gives the same informal reading in its Table 1. Requiring a classical procedure to generate the circuits stops a family from hiding answers in its design."),
        example(
          "Polynomial against exponential, in numbers",
          "Compare a polynomial cost n³ with an exponential cost 2ⁿ. At n = 10: 1,000 against 1,024, almost the same. At n = 50: 125,000 against about 1.13 × 10¹⁵. At n = 100: 1,000,000 against about 1.27 × 10³⁰.",
          "At an illustrative 10⁹ operations per second, 10⁶ operations take a millisecond. But 2¹⁰⁰ operations take about 1.27 × 10²¹ seconds, which is about 4.0 × 10¹³ years.",
          "The curves look alike for small n and then separate completely, which is why the line is drawn at polynomial versus exponential."
        ),
        example(
          "Checking versus finding: the NP idea",
          "Take the formula (x₁ OR x₂) AND (NOT x₁ OR x₃) AND (NOT x₂ OR NOT x₃). Someone claims (x₁, x₂, x₃) = (0, 1, 0) satisfies it.",
          "Checking takes one pass through the three clauses: (0 OR 1) = true, (1 OR 0) = true, (0 OR 1) = true. All three hold, so the claim is verified in a number of steps proportional to the size of the formula.",
          "Finding a satisfying assignment from scratch means searching up to 2³ = 8 assignments here, and 2ⁿ in general. Running all 8 shows exactly two satisfy it: (0, 1, 0) and (1, 0, 1).",
          "NP is the class where checking is fast. Whether finding is also fast, the P versus NP question, is open. Grover-type search attacks the finding step and replaces 2ⁿ by about 2^(n/2), which is still exponential."
        ),
        callout("What BQP is not", "BQP is not the class of problems quantum computers solve ‘instantly’, and it is not known to contain any NP-complete problem. It is the class of decision problems a quantum computer solves in polynomial time with a small, fixed chance of error. Watrous’s survey lists whether NP ⊆ BQP among the open problems, and describes it as unlikely but unresolved."),
      ],
    },
    {
      id: "error",
      heading: "Why ‘2/3’ does not matter: error reduction",
      blocks: [
        p("The constants 1/3 and 2/3 in the definition look arbitrary, and they are. Watrous’s survey proves (its Proposition 3) that the constants can be changed without changing the class, by running the circuit many times and taking the majority. Fortnow and Rogers, citing Bernstein and Vazirani, note in the full text of their paper that, as with BPP, the error of a BQP algorithm can be assumed exponentially small. The calculation behind this is an exact binomial sum, and it is worth doing once."),
        math([
          "P(majority wrong) = Σ_{j = (k+1)/2}^{k} C(k, j) · pʲ · (1 − p)^(k − j),   k odd",
          "p = 1/3:  k = 1 → 0.333,  k = 3 → 0.259,  k = 11 → 0.122,  k = 21 → 0.0557",
          "          k = 51 → 0.00689,  k = 101 → 0.000272,  k = 193 → 9.03 × 10⁻⁷",
        ], "Majority-vote error for k independent runs, each wrong with probability p. Computed exactly in NumPy."),
        example(
          "How many runs to reach one in a million?",
          "Start from an algorithm that is wrong with probability p = 1/3 on each run. Run it k times (k odd) and output the majority answer. The majority is wrong only if more than half of the runs are wrong.",
          "Scanning odd k, the first value with error below 10⁻⁶ is k = 193 (error 9.03 × 10⁻⁷); at k = 191 the error is still 1.02 × 10⁻⁶.",
          "Now weaken the algorithm. With p = 0.40 the first k below 10⁻⁶ is 553. With p = 0.45 it is 2,249. The closer p is to 1/2, the more runs you need, but for any fixed p below 1/2 the count is a constant that does not grow with the input size.",
          "So a bounded-error polynomial-time algorithm stays polynomial-time after amplification: 193 times a polynomial is still a polynomial. That is the formal reason the exact 1/3 is a convention.",
          "The binomial formula assumes the runs fail independently. A fault that repeats the same way on every run, such as a miscalibrated gate that always tilts the answer, is not reduced by voting. Complexity classes assume an ideal machine; real hardware needs error correction for that assumption to hold."
        ),
        p("Fortnow and Rogers also define EQP, exact quantum polynomial time, where the error must be zero. Deutsch–Jozsa is the classic exact algorithm: de Wolf’s lecture notes state that it decides its promise problem with certainty using one quantum query. Zero error is a demanding requirement, and most of this lesson uses the bounded-error class BQP."),
      ],
    },
    {
      id: "inclusions",
      heading: "What is proven: the chain of inclusions",
      blocks: [
        p("A classical computer can simulate a quantum circuit, only slowly, and a quantum computer can run any classical randomised computation. These two facts pin BQP between classical classes. In the full text of their paper, Fortnow and Rogers state the bound BQP ⊆ PP ⊆ P^#P ⊆ PSPACE as a result of Adleman, DeMarrais and Huang (their Corollary 3.5), and improve it by proving BQP ⊆ AWPP (their Theorem 3.1)."),
        diagram("complexity-map", "Nested boxes for P, BPP, BQP, PP, P^#P and PSPACE, with NP drawn as a dashed box overlapping BQP because neither containment is known. The proven chain is printed underneath."),
        ul(
          "P ⊆ BPP: a deterministic algorithm is a randomised one that ignores its random bits.",
          "BPP ⊆ BQP: Watrous’s survey (Section IV.3) builds NAND, FANOUT and random-bit gates from quantum gates, so a BPP circuit family can be simulated gate by gate.",
          "BQP ⊆ PP ⊆ P^#P ⊆ PSPACE: the Adleman–DeMarrais–Huang chain as Fortnow and Rogers state it. The next section shows the idea behind it.",
          "BQP is low for PP, PP^BQP = PP: proven by Fortnow and Rogers (their Corollary 3.4) and restated as Theorem 6 in Watrous’s survey. Giving a PP machine a free BQP subroutine adds no power."
        ),
        p("Two consequences follow. First, everything a quantum computer decides is classically decidable: BQP sits inside PSPACE, so the theory of computability is unchanged, and only the cost changes. Second, an unconditional proof that quantum computers beat classical randomised ones for decision problems would prove BPP ≠ PSPACE, because BPP ⊆ BQP ⊆ PSPACE. Fortnow and Rogers call that separation ‘a presumably difficult task’."),
        math([
          "If BPP ≠ BQP and BQP ⊆ PSPACE, then BPP ≠ PSPACE.",
          "Contrapositive: until someone proves BPP ≠ PSPACE, nobody can prove BPP ≠ BQP.",
        ], "Why every unconditional quantum-advantage theorem for decision problems would also be a classical separation."),
        callout("The consequence for advantage claims", "An unconditional proof that quantum computers beat classical ones for some decision problem would settle a question in classical complexity at the same time. That is why all current evidence for quantum advantage is conditional: it holds relative to an oracle, or assuming a conjecture, or for a specific experiment at a specific size."),
        p("Fortnow and Rogers end their paper with a conjecture in the other direction: that BQP contains no interesting complexity classes outside BPP. That is a conjecture, not a theorem, and it is compatible with BQP containing individual hard problems such as factoring. The paper itself notes that quantum computers ‘can quickly solve some problems not known complete such as factoring’."),
      ],
    },
    {
      id: "paths",
      heading: "Why BQP fits inside PSPACE: summing over paths",
      blocks: [
        p("The inclusion in PSPACE has a short core. The amplitude of any output of a quantum circuit is a sum over computational paths, one term per sequence of intermediate basis states. The sum can be evaluated one path at a time, reusing the same memory. That takes exponential time but only polynomial space."),
        example(
          "A path sum on one qubit",
          "Apply H twice to |0⟩. The Hadamard matrix has entries ±1/√2. The amplitude of ending in |0⟩ is the sum over the intermediate value m ∈ {0, 1} of ⟨0|H|m⟩⟨m|H|0⟩.",
          "m = 0: (1/√2)(1/√2) = 1/2. m = 1: (1/√2)(1/√2) = 1/2. Total: 1.",
          "The amplitude of ending in |1⟩: m = 0 gives (1/√2)(1/√2) = 1/2, and m = 1 gives (−1/√2)(1/√2) = −1/2. Total: 0.",
          "The two paths to |1⟩ cancel; the two paths to |0⟩ add. NumPy gives H·H = identity, as it must. This cancellation is the mechanism every quantum algorithm exploits."
        ),
        example(
          "Signed path counts on two qubits",
          "Take |00⟩, apply H to both qubits, then CZ, then H to both qubits again. There are four Hadamards, so every path has magnitude (1/√2)⁴ = 1/4 and a sign of +1 or −1. A path is fixed by the intermediate state x after the first layer (four choices), and its sign is (−1) for CZ when x = 11, times (−1)^(x·y) for the second layer ending in y.",
          "Counting signs for each output y: y = 00 has 3 positive and 1 negative path, so amplitude (3 − 1)/4 = 1/2. y = 01 and y = 10 also have 3 positive and 1 negative, amplitude 1/2. y = 11 has 1 positive and 3 negative, amplitude −1/2.",
          "Multiplying the 4 × 4 matrices directly in NumPy gives the state (1/2, 1/2, 1/2, −1/2), the same as the path count.",
          "Each amplitude is (number of positive paths − number of negative paths) / 2^(h/2), with h the number of Hadamards. A difference of two counts is exactly what counting classes such as #P and its signed relative GapP compute; Watrous’s survey covers these GapP functions in its Section IV.5. A PP machine only needs to tell whether the accept probability is above or below 1/2, which it can do from such counts."
        ),
        table(
          ["Method", "Memory for n qubits", "Time", "At n = 50"],
          [
            ["Store the full state vector (16 bytes per complex amplitude)", "2ⁿ × 16 bytes", "About (number of gates) × 2ⁿ", "1.80 × 10¹⁶ bytes, about 18 petabytes"],
            ["Path sum, one path at a time", "Polynomial: the current path and a running total", "Up to about 2ʰ for h branching gates", "A few kilobytes of memory; time is the problem"],
          ],
          "Memory figures computed: 2³⁰ × 16 B ≈ 1.72 × 10¹⁰ B, 2⁴⁰ × 16 B ≈ 1.76 × 10¹³ B, 2⁵⁰ × 16 B ≈ 1.80 × 10¹⁶ B."
        ),
        p("That trade, little memory for much time, is the heart of BQP ⊆ PSPACE. It also explains why general classical simulation seems hard: the cancellations between exponentially many paths cannot be skipped without knowing structure. Practical simulators sit between the two rows of the table, for example by contracting a network of small tensors in a clever order. The Tensor Networks lesson covers that middle ground; here the point is only the worst case."),
      ],
    },
    {
      id: "queries",
      heading: "Query complexity: where speed-ups can be proven",
      blocks: [
        p("Because separating the real classes is out of reach, theorists study a simpler model in which lower bounds can be proven. In the query model the input is a black box (an oracle) and the only cost counted is the number of times the box is called. Everything else is free. Lower bounds here are real theorems, because an algorithm cannot shortcut the box by reading its code."),
        table(
          ["Problem", "Classical queries", "Quantum queries", "What kind of gap"],
          [
            ["Deutsch–Jozsa: constant or balanced on n bits (promise)", "N/2 + 1 = 2ⁿ⁻¹ + 1 for a deterministic algorithm (de Wolf)", "1, with certainty (de Wolf)", "Exponential against deterministic algorithms only"],
            ["Simon: find a hidden XOR mask s on n bits (promise)", "Order √(2ⁿ) for a randomised algorithm (de Wolf)", "Expected O(n) (de Wolf)", "Exponential against randomised algorithms"],
            ["Unstructured search: one marked item among N", "Order N", "Order √N; BBBV prove this cannot be beaten", "Quadratic, provably optimal"],
          ],
          "Sources: de Wolf’s lecture notes for the first two rows; the BBBV abstract and Montanaro’s survey for the third."
        ),
        example(
          "How big is the Deutsch–Jozsa gap?",
          "A deterministic classical algorithm needs, in the worst case, 2ⁿ⁻¹ + 1 queries: after seeing half the inputs give the same value it still cannot rule out ‘balanced’. For n = 3 that is 5. For n = 10, 513. For n = 20, 524,289. For n = 50, 562,949,953,421,313.",
          "A quantum computer uses 1 query for any n.",
          "Now allow a small error. Query 12 inputs chosen uniformly at random and answer ‘constant’ if all 12 values agree. If f is constant this is always right. If f is balanced, each query is 0 or 1 with probability 1/2, so all 12 agree with probability 2 × (1/2)¹² = 2⁻¹¹ ≈ 0.00049. With 20 queries the error is 2⁻¹⁹ ≈ 1.9 × 10⁻⁶.",
          "De Wolf’s notes make the same point: against randomised algorithms the Deutsch–Jozsa separation disappears, and it survives only for error-free algorithms. It is a teaching example, not evidence that BQP is larger than BPP."
        ),
        circuit({
          title: "Deutsch–Jozsa with n = 2 and a balanced f(x) = x₀ ⊕ x₁",
          n: 3,
          cols: [[g.X(2)], [g.H(0), g.H(1), g.H(2)], [g.CX(0, 2)], [g.CX(1, 2)], [g.H(0), g.H(1), g.H(2)]],
          shots: 1024,
          predict: "q0 and q1 form the input register; q2 is the answer qubit, prepared in |−⟩ by X then H. The two CNOTs are the single oracle call for f(x) = x₀ ⊕ x₁, which is balanced (two inputs give 0, two give 1). Results show q0 as the rightmost bit. For a balanced f, can the input register come back as 00?",
          explain: "Every shot reads 111: probability 1.000, computed in NumPy for this exact circuit. The input register reads 11, not 00, which certifies ‘balanced’ after one query; q2 reads 1 because the final H turns |−⟩ back into |1⟩. With the two CNOTs removed (a constant f = 0) the same circuit returns 100 every time, so the input register reads 00. QuantumAtlas simulation.",
        }),
        p("Simon’s problem is different. There the classical lower bound holds even for randomised algorithms: de Wolf’s notes state that any classical randomised algorithm that finds s with high probability needs on the order of √(2ⁿ) queries, while the quantum algorithm uses an expected O(n). This is an exponential separation against bounded-error classical algorithms, in the query model, with a promise on the input."),
        example(
          "Where Simon’s classical bound comes from",
          "Simon’s function satisfies f(x) = f(y) exactly when y = x ⊕ s, so the inputs come in 2ⁿ⁻¹ colliding pairs. A classical algorithm learns s only by finding a collision; any two distinct random queries collide with probability 1/(2ⁿ − 1).",
          "For n = 20 there are 2²⁰ − 1 = 1,048,575 possible partners. With q random queries the expected number of colliding pairs is q(q − 1)/2 divided by 1,048,575. At q = 1,024 = 2¹⁰ that is 0.4995; at q = 2,048 it is 1.999.",
          "So about 2^(n/2) queries are needed before a collision is even expected: the birthday bound. At n = 40 that is about 2²⁰ = 1,048,576 queries; at n = 100, about 2⁵⁰ ≈ 1.13 × 10¹⁵. The quantum algorithm needs about 20, 40 and 100 queries respectively.",
          "These are query counts in an idealised model with a promise. They show the shape of an exponential separation, not the running time of a useful computation."
        ),
        h3("Why a promise matters"),
        p("Fortnow and Rogers point out, in their full text, that both the Bernstein–Vazirani superpolynomial gap and Simon’s exponential gap ‘require that there are particular subsets of the inputs’ to which the function is restricted. That is the role of the promise. Simon’s algorithm uses the XOR structure that the promise guarantees; on an arbitrary function with no such structure it has nothing to grip."),
        h3("Why square root is the limit for search"),
        p("Bennett, Bernstein, Brassard and Vazirani state in their abstract that relative to a random oracle, with probability 1, NP cannot be solved on a quantum Turing machine in time o(2^(n/2)), and that relative to a random permutation oracle NP ∩ coNP cannot be solved in time o(2^(n/3)). They note the first bound is tight because Grover’s algorithm achieves O(2^(n/2)). Montanaro’s survey adds the sharper statement, citing Zalka, that Grover’s algorithm cannot be improved by even one query at the same success probability, and applies Grover search to Circuit SAT with m-bit certificates in time O(2^(m/2) poly(m)) against O(2^m poly(m)) classically."),
      ],
    },
    {
      id: "oracles",
      heading: "Oracle separations and what they show",
      blocks: [
        p("An oracle separation constructs a black box O such that, relative to O, two classes provably differ. It proves that no argument which treats the machines as black boxes can show the classes are equal. It does not prove that the classes differ for ordinary problems, because real problems come with structure that an oracle hides."),
        p("The Fortnow–Rogers abstract lists results that cut in the direction of caution: a relativised world where P = BQP and the polynomial-time hierarchy is infinite, a relativised world where BQP has no complete sets, and one where P = BQP while P ≠ UP ∩ coUP and one-way functions exist. The point of the first is that relative to some oracles quantum computers give no advantage at all, while classical complexity remains rich."),
        h3("Raz and Tal: BQP outside the polynomial hierarchy, relative to an oracle"),
        p("The polynomial hierarchy (PH) is a tower of classes above NP, built by allowing alternations of ‘there exists’ and ‘for all’. Raz and Tal’s paper ‘Oracle Separation of BQP and PH’, published at STOC 2019 (full text opened via the NSF public-access repository), proves that there is an oracle O with BQP^O ⊄ PH^O. Their introduction credits Bernstein and Vazirani with proving that BQP is not contained in BPP, and then not in MA, in the black-box model, and with conjecturing that BQP is not contained in PH."),
        ul(
          "The quantum side: an explicit distribution D on inputs in {±1}^(2N), which a quantum algorithm distinguishes from uniform with one query, in time O(log N), with advantage Ω(1/log N).",
          "The classical side: no Boolean circuit of quasipolynomial size and constant depth distinguishes D from uniform with advantage better than polylog(N)/√N.",
          "The step to complexity classes: through standard reductions this separates Promise-BQP from Promise-PH in the black-box model and gives the oracle O.",
          "The construction: the paper describes D as a variant of Aaronson’s Forrelation distribution, with a modification it calls crucial to the analysis."
        ),
        example(
          "When does a 1/log N advantage beat polylog(N)/√N?",
          "The paper’s bounds hide constants and the exponent of the polylog. For illustration only, set every constant to 1 and take polylog(N) = (log₂ N)², and write L = log₂ N.",
          "Quantum advantage: 1/L. Classical bound: L²/2^(L/2). At L = 20 (N ≈ 10⁶): 0.050 against 0.39, so the illustrative classical bound is the larger one and nothing is separated yet. At L = 30: 0.0333 against 0.0275. At L = 40: 0.025 against 0.0015. At L = 60: 0.0167 against 3.4 × 10⁻⁶.",
          "Scanning L from 2 upward shows the crossover at L = 30, where L³ = 27,000 first falls below 2^(L/2) = 32,768, and the inequality holds for every larger L checked up to 400.",
          "The lesson: an asymptotic separation is a statement about large N. A small quantum advantage of order 1/log N wins only because the classical bound shrinks like 1/√N."
        ),
        callout("What Raz–Tal does not show", "Read it as the authors state it: a statement about an oracle and about promise classes, with a modest quantum advantage that can be amplified (the paper’s Theorems 1.2 and 1.3 give amplified variants). It does not show that BQP differs from PH without an oracle, and it does not give a useful algorithm for any natural problem."),
        p("Oracle results come in two flavours. Positive ones (Simon, Raz–Tal) show that quantum computers beat every classical method that does not look inside the box. Negative ones (the Fortnow–Rogers worlds where P = BQP, and the BBBV bound for NP) show that no black-box argument can make the advantage universal. Both are evidence about what to expect, and neither is a proof about the unrelativised classes."),
      ],
    },
    {
      id: "factoring",
      heading: "Factoring, NP-completeness and why the difference matters",
      blocks: [
        p("Shor’s abstract presents polynomial-time quantum algorithms for integer factoring and discrete logarithms, two problems it describes as generally thought hard on classical computers and as the basis of several proposed cryptosystems. Is that the same as solving NP-complete problems on a quantum computer? No, and the reason is a short argument from classical complexity."),
        p("Use the decision version as the Indian Institute of Science course slides on coNP write it: FACT is the set of pairs (N, U) such that some prime no larger than U divides N. A yes-answer has a short certificate, the prime itself, so FACT is in NP. A no-answer also has one: the full prime factorisation of N, which can be multiplied out and whose primes can each be checked; the Cornell course notes do the primality check with the polynomial-time PRIMES algorithm. So FACT is in coNP too. Both sources state FACT ∈ NP ∩ coNP."),
        math([
          "If an NP-complete problem L is in coNP, then every A ∈ NP reduces to L, so A ∈ coNP: NP ⊆ coNP, hence NP = coNP.",
          "FACT ∈ NP ∩ coNP.  So: FACT NP-complete ⇒ NP = coNP.",
        ], "The argument as the IISc slides and the Cornell notes give it. A proof that factoring is NP-complete would therefore also settle NP = coNP, a major open question; the Cornell notes put it as ‘not NP-complete unless NP is equal to coNP’."),
        example(
          "Both certificates for a small number",
          "Take N = 391 and ask: is there a prime factor no larger than U = 20?",
          "Yes-certificate: the prime 17. Check: 391 ÷ 17 = 23 exactly, and 17 ≤ 20.",
          "Now ask with U = 16. No-certificate: the factorisation 391 = 17 × 23 with both factors prime. Check: 17 × 23 = 391, both are prime, and neither is at most 16, so no prime factor at most 16 exists.",
          "Both checks take polynomial time in the number of digits. Neither tells you how to find 17 quickly for a 600-digit N, which is the hard part."
        ),
        table(
          ["Problem type", "Where it sits", "What quantum algorithms offer"],
          [
            ["Factoring, discrete logarithm (decision versions)", "In NP ∩ coNP; in BQP by Shor; de Wolf’s notes say factoring is not known to be in BPP", "Polynomial time. Exponential over the best known classical method, which is not the same as over all classical methods."],
            ["NP-complete problems (SAT, travelling salesman in decision form)", "NP-complete", "Grover-type search gives a square-root speed-up; BBBV rule out better black-box algorithms."],
            ["Simulating quantum dynamics", "Polynomial on a quantum computer", "Montanaro: exponential speed-up over the best general classical algorithms known."],
            ["Ground-state energy of local Hamiltonians", "QMA-complete", "Not expected to be efficient even on a quantum computer in the worst case."],
          ]
        ),
        example(
          "Shor against the number field sieve, as an illustration",
          "Montanaro’s survey gives the heuristic running time of the general number field sieve as exp(O((log N)^(1/3)(log log N)^(2/3))), noting its worst case is not rigorously determined, and Shor’s algorithm as O((log N)³).",
          "Setting the hidden constant to 1 for illustration and using natural logarithms, the sieve’s expression is about 1.0 × 10¹⁰ for a 512-bit N, 3.8 × 10¹³ for 1,024 bits and 2.0 × 10¹⁸ for 2,048 bits. The cube of the bit length is 1.3 × 10⁸, 1.1 × 10⁹ and 8.6 × 10⁹.",
          "Going from 1,024 to 2,048 bits multiplies the illustrative sieve cost by about 52,000 but the cube by only 8. That widening ratio is what ‘superpolynomial versus polynomial’ looks like.",
          "These are not run times: true constants, step costs and error-correction overhead are missing; the Resource Estimation lesson covers those."
        ),
        p("The shape of the whole field follows. Known exponential quantum speed-ups come from structure: periodicity in Shor’s algorithm, the hidden XOR mask in Simon’s, the physics of the simulated system itself. For problems with no structure to exploit, the black-box bound limits the gain to a square root."),
        h3("Quantum analogues of NP"),
        p("QMA (Quantum Merlin–Arthur) is the quantum analogue of NP: a quantum verifier receives a quantum state as its certificate. Watrous’s survey defines QMA this way, attributes the local Hamiltonian problem to Kitaev, and states as its Theorem 8 that already the 2-local Hamiltonian problem is QMA-complete. Montanaro’s survey, citing Kitaev and co-authors, states that approximating the ground-state energy of a local Hamiltonian is QMA-complete and that QMA-complete problems are considered unlikely to have efficient quantum or classical algorithms. This ties complexity to physics: preparing arbitrary ground states is not expected to be easy even with a quantum computer, which is why adiabatic and variational methods make no worst-case promises. The Annealing versus Gate Models lesson follows that thread on real devices."),
      ],
    },
    {
      id: "sampling",
      heading: "Sampling problems and conditional hardness",
      blocks: [
        p("A different kind of evidence asks a quantum device not to decide a yes/no question but to sample from a probability distribution believed hard for classical computers. Aaronson and Arkhipov’s 2010 abstract sets out the template with linear optics: identical photons pass through a network of beam splitters and are counted at the outputs, a model the abstract says is not known or believed to be universal for quantum computation."),
        ul(
          "Exact sampling: their abstract states that if a polynomial-time classical algorithm could sample exactly from the same distribution, then P^#P = BPP^NP and the polynomial hierarchy would collapse to its third level.",
          "Approximate sampling: the extension to noisy or approximate classical simulation rests on two conjectures about permanents of random Gaussian matrices, which the abstract names the Permanent-of-Gaussians and Permanent Anti-Concentration conjectures.",
          "Status: Montanaro’s survey describes boson sampling as conjectured to be hard classically and reports small demonstrations with a few photons."
        ),
        p("The logic is worth noticing. The theorem is conditional on a widely believed statement (the hierarchy does not collapse), and the practically relevant version adds further conjectures. A real experiment is noisy and only approximately samples, so it also needs an argument that the noise does not make the task classically easy. None of this computes a useful answer. Sampling experiments therefore sit on the ‘conditional result’ rung of the scale below, not the ‘theorem’ rung."),
      ],
    },
    {
      id: "evidence",
      heading: "Proof, evidence and belief",
      blocks: [
        p("A useful habit is to attach a level of confidence to every statement about quantum computing. The scale below is used throughout this course."),
        table(
          ["Level", "Meaning", "Examples from this lesson"],
          [
            ["Theorem", "Proven unconditionally", "BQP ⊆ PP ⊆ PSPACE. Search needs order √N quantum queries in the black-box model. Shor’s algorithm factors in polynomial time on an ideal quantum computer."],
            ["Relative theorem", "Proven relative to an oracle", "Simon’s exponential gap. Raz–Tal: BQP^O ⊄ PH^O. Fortnow–Rogers worlds where P = BQP."],
            ["Conditional result", "True if a stated conjecture holds", "Exact boson sampling is classically hard unless PH collapses."],
            ["Strong belief", "Widely held, no proof", "Factoring is not in P. NP ⊄ BQP. BPP ≠ BQP."],
            ["Open", "Unknown", "Is BQP = BPP? Does BQP contain NP? How do BQP and PH relate without an oracle?"],
          ]
        ),
        example(
          "A claim under the microscope",
          "Claim: ‘Because a quantum computer can try all 2ⁿ possibilities at once, it solves NP-complete problems in polynomial time.’",
          "Step 1, the mechanism: a uniform superposition over 2ⁿ inputs is easy to make, but measuring it returns one input at random, each with probability 2⁻ⁿ. Interference is needed to concentrate probability on the answer.",
          "Step 2, the black-box bound: BBBV show that relative to a random oracle, NP needs time Ω(2^(n/2)) on a quantum computer; for n = 100 that is about 1.13 × 10¹⁵ oracle calls.",
          "Step 3, the status: no polynomial-time quantum algorithm for an NP-complete problem is known, and Watrous lists NP ⊆ BQP as open and unlikely. The claim is wrong in its mechanism and unsupported in its conclusion.",
          "A defensible version: ‘A quantum computer can take the square root of the cost of brute-force search for such problems, and no black-box method does better.’"
        ),
      ],
    },
    {
      id: "glossary",
      heading: "Classes you will meet, and common misunderstandings",
      blocks: [
        table(
          ["Class", "Meaning", "Relation used in this lesson"],
          [
            ["coNP", "Problems whose ‘no’ answers have short checkable certificates", "FACT ∈ NP ∩ coNP (IISc slides, Cornell notes)."],
            ["NP-complete", "In NP and NP-hard", "SAT; an NP-complete problem in coNP would give NP = coNP."],
            ["PH", "The polynomial hierarchy: NP, coNP and alternations above them", "BQP^O ⊄ PH^O for some oracle O (Raz–Tal)."],
            ["#P", "Counting problems: how many accepting paths?", "P^#P sits between PP and PSPACE in the chain."],
            ["PP", "Polynomial time, correct with probability above 1/2, possibly only barely", "BQP ⊆ PP, and PP^BQP = PP."],
            ["AWPP", "A counting class inside PP", "BQP ⊆ AWPP (Fortnow–Rogers)."],
            ["QMA", "Quantum analogue of NP, with a quantum certificate", "2-local Hamiltonian is QMA-complete (Watrous, Theorem 8)."],
            ["EQP", "Exact quantum polynomial time, zero error", "Deutsch–Jozsa is exact with one query."],
          ]
        ),
        table(
          ["Misunderstanding", "Correction"],
          [
            ["BQP contains NP", "Not known, and Watrous calls it unlikely. BQP and NP are both inside PSPACE, which says nothing about how they relate to each other."],
            ["Shor’s algorithm shows quantum computers solve NP-complete problems", "Factoring is in NP ∩ coNP and would be NP-complete only if NP = coNP."],
            ["Deutsch–Jozsa shows an exponential speed-up", "Only against deterministic algorithms. Twelve random classical queries give error 2⁻¹¹."],
            ["An oracle separation proves quantum advantage", "It proves a black-box statement. Fortnow and Rogers also build oracles where P = BQP."],
            ["Proving quantum advantage is just a matter of more experiments", "An unconditional proof for decision problems would separate BPP from PSPACE. Experiments give evidence, not proofs."],
            ["Sampling experiments prove classical hardness", "The hardness is conditional on PH not collapsing and, for approximate sampling, on further conjectures."],
          ]
        ),
      ],
    },
    {
      id: "reading-abstract",
      heading: "Reading a theory abstract: a worked example",
      blocks: [
        p("Complexity results are compressed into dense abstracts. Reading them well is a skill, and the Raz–Tal abstract is a good practice case because it is precise about its limits."),
        ol(
          "Find the model. The result is about a black-box (oracle) model, not about ordinary problems or physical machines.",
          "Find the classes. It concerns promise versions of BQP and PH, where the input is guaranteed to have a certain form, and then an oracle version of the language classes.",
          "Find the size of the effect. The quantum advantage is Ω(1/log N), against a classical bound of polylog(N)/√N. That is enough for a separation, but the illustrative crossover above needed N around 2³⁰ before the bounds even ordered correctly.",
          "Find the unstated steps. The abstract passes from a distinguishing problem to a class separation through standard reductions it does not restate. A reader takes those from the references.",
          "State what it does not say. It does not separate BQP from PH without an oracle, and it does not give a useful algorithm."
        ),
        p("The same five questions work for any advantage claim, including the Aaronson–Arkhipov sampling result above: what is the model, what are the classes, how large is the gap, which steps are assumed, and what is not claimed."),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["List the proven inclusions from P up to PSPACE for the classes in this lesson, and say which are known to be strict.", "P ⊆ BPP ⊆ BQP ⊆ PP ⊆ P^#P ⊆ PSPACE, with BQP ⊆ AWPP ⊆ PP as a sharper step. None of these inclusions is known to be strict."],
          ["Why does an unconditional proof of BPP ≠ BQP require a breakthrough in classical complexity?", "Because BQP ⊆ PSPACE. If BPP ≠ BQP then BPP is strictly inside a subset of PSPACE, so BPP ≠ PSPACE, which nobody can currently prove."],
          ["An algorithm is right with probability 2/3. How many repetitions with majority vote bring the error below 10⁻⁶? What if it is right with probability 0.6?", "193 runs for p = 1/3 (error 9.03 × 10⁻⁷; 191 runs still give 1.02 × 10⁻⁶). For p = 0.4 the first odd k is 553. Both are constants independent of input size."],
          ["For n = 20, how many queries does a deterministic classical algorithm need in the worst case for Deutsch–Jozsa? How small is the error of a 20-query randomised test?", "2¹⁹ + 1 = 524,289 queries. The randomised test errs only on balanced functions, with probability 2 × 2⁻²⁰ = 2⁻¹⁹ ≈ 1.9 × 10⁻⁶."],
          ["In Simon’s problem with n = 20, about how many random classical queries give one expected collision, and why?", "Each pair of distinct queries collides with probability 1/(2²⁰ − 1). With q queries the expected number of colliding pairs is q(q − 1)/2 / 1,048,575, which is 0.4995 at q = 1,024 and 1.999 at q = 2,048. So about 2^(n/2) ≈ 1,000 to 1,500 queries: the birthday bound."],
          ["Compute the amplitudes of H ⊗ H, then CZ, then H ⊗ H on |00⟩ by counting signed paths.", "Four Hadamards, so each path has magnitude 1/4. Outputs 00, 01 and 10 each have 3 positive and 1 negative path: amplitude 1/2. Output 11 has 1 positive and 3 negative: amplitude −1/2. Probabilities 1/4 each, summing to 1."],
          ["How much memory does a full state vector of 40 qubits need at 16 bytes per amplitude, and how does the path-sum method avoid it?", "2⁴⁰ × 16 B ≈ 1.76 × 10¹³ bytes, about 17.6 terabytes. The path sum keeps only the current path and a running total, polynomial memory, at the cost of time up to 2ʰ for h branching gates."],
          ["Why is factoring unlikely to be NP-complete? Give both certificates for N = 391 with bounds 20 and 16.", "FACT is in NP ∩ coNP, and an NP-complete problem in coNP would force NP = coNP. For U = 20 the yes-certificate is 17 (391 = 17 × 23). For U = 16 the no-certificate is the prime factorisation 17 × 23: neither prime is at most 16."],
          ["What did Raz and Tal prove, and what did they not prove?", "An explicit distribution that one quantum query distinguishes from uniform with advantage Ω(1/log N), while constant-depth quasipolynomial-size circuits get at most polylog(N)/√N; hence an oracle O with BQP^O ⊄ PH^O. They did not separate BQP from PH without an oracle."],
          ["With every constant set to 1 and polylog(N) = (log₂ N)², for L = log₂ N from 2 upward, where does 1/L first exceed L²/2^(L/2)?", "At L = 30: 1/30 = 0.0333 against 900/32,768 = 0.0275. For every L from 2 to 29 the classical expression is larger; at L = 29, for example, 29³ = 24,389 exceeds 2^14.5 ≈ 23,170."],
          ["What does the BBBV result imply for brute-force search over 100 Boolean variables?", "Relative to a random oracle, time Ω(2^(n/2)): about 2⁵⁰ ≈ 1.13 × 10¹⁵ oracle calls, which Grover’s algorithm matches. Still exponential in n."],
          ["Give two reasons a boson-sampling experiment is weaker evidence than a theorem.", "The exact-sampling hardness holds only if PH does not collapse, and the approximate version needs two further permanent conjectures. A real device is noisy and its output is hard to verify, so a device-specific argument is also needed."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Complexity Limitations on Quantum Computation", url: "https://arxiv.org/pdf/cs/9811023", publisher: "arXiv cs/9811023, L. Fortnow and J. D. Rogers (Computational Complexity 1998 conference paper)", note: "Opened 22 December 2026 (full text and the abstract page). Checked: BQP ⊆ AWPP (Theorem 3.1), BQP low for PP (Corollary 3.4), the Adleman–DeMarrais–Huang chain BQP ⊆ PP ⊆ P^#P ⊆ PSPACE (Corollary 3.5), exponentially small error citing Bernstein–Vazirani, EQP as zero error, the remark that the Bernstein–Vazirani and Simon gaps need restricted input subsets, the phrase ‘a presumably difficult task’, the closing conjecture about BPP, and the relativised worlds in the abstract." },
    { title: "Oracle Separation of BQP and PH", url: "https://par.nsf.gov/servlets/purl/10121211", publisher: "R. Raz and A. Tal, STOC 2019 (NSF Public Access Repository copy)", note: "Opened 22 December 2026 (full text). Checked: the distribution on {±1}^(2N), one query, time O(log N), advantage Ω(1/log N); the polylog(N)/√N bound for quasipolynomial-size constant-depth circuits; Promise-BQP versus Promise-PH and the oracle O; amplified variants in Theorems 1.2 and 1.3; the Forrelation variant; the credit to Bernstein and Vazirani in the introduction." },
    { title: "Strengths and Weaknesses of Quantum Computing", url: "https://arxiv.org/abs/quant-ph/9701001", publisher: "arXiv quant-ph/9701001, C. H. Bennett, E. Bernstein, G. Brassard, U. Vazirani", note: "Opened 22 December 2026 (abstract page). Checked: relative to a random oracle NP is not solvable in time o(2^(n/2)) with probability 1; relative to a random permutation oracle NP ∩ coNP is not solvable in o(2^(n/3)); the first bound is tight because of Grover’s algorithm." },
    { title: "Quantum algorithms: an overview", url: "https://arxiv.org/pdf/1511.04206", publisher: "A. Montanaro, arXiv 1511.04206 (DOI 10.1038/npjqi.2015.23)", note: "Opened 22 December 2026 (full text). Checked: Table 1 of complexity classes; Grover cannot be improved by one query (citing Zalka); Grover on Circuit SAT, O(2^(m/2) poly(m)); number field sieve heuristic time exp(O((log N)^(1/3)(log log N)^(2/3))) against Shor’s O((log N)³); simulation’s exponential speed-up over known classical methods; QMA-completeness of local Hamiltonian ground energies; boson sampling described as conjectured hard." },
    { title: "Quantum Computational Complexity", url: "https://arxiv.org/pdf/0804.3401", publisher: "J. Watrous, arXiv 0804.3401 (2008)", note: "Opened 22 December 2026 (full text). Checked: the definition of BQP with polynomial-time generated circuit families and 2/3, 1/3 bounds; Proposition 3 on changing the constants; BPP ⊆ BQP by gate-by-gate simulation (Section IV.3); PP^BQP = PP (Theorem 6); GapP functions (Section IV.5); QMA definition and Theorem 8, 2-local Hamiltonian is QMA-complete, problem attributed to Kitaev; NP ⊆ BQP listed as open and unlikely." },
    { title: "Quantum Computing: Lecture Notes", url: "https://arxiv.org/pdf/1907.09415", publisher: "R. de Wolf, QuSoft, CWI and University of Amsterdam, arXiv 1907.09415", note: "Opened 22 December 2026 (full text, first part). Checked: Deutsch–Jozsa needs N/2 + 1 deterministic queries and one exact quantum query, and the separation holds only against error-free algorithms; Simon’s problem needs order √(2ⁿ) randomised classical queries against expected O(n) quantum queries; factoring’s decision version is in BQP and not known to be in BPP." },
    { title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer", url: "https://arxiv.org/abs/quant-ph/9508027", publisher: "P. W. Shor, arXiv quant-ph/9508027", note: "Opened 22 December 2026 (abstract page). Checked: polynomial-time quantum algorithms for factoring and discrete logarithms; both problems generally thought hard classically; they underlie several proposed cryptosystems." },
    { title: "The Computational Complexity of Linear Optics", url: "https://arxiv.org/abs/1011.3245", publisher: "S. Aaronson and A. Arkhipov, arXiv 1011.3245 (2010)", note: "Opened 22 December 2026 (abstract page). Checked: the linear-optics model, not believed universal; exact efficient classical sampling would give P^#P = BPP^NP and collapse PH to the third level; the approximate case rests on the Permanent-of-Gaussians and Permanent Anti-Concentration conjectures." },
    { title: "Lecture 7: Nondeterministic TMs; Class co-NP (Computational Complexity Theory)", url: "https://www.csa.iisc.ac.in/~chandan/courses/complexity24/lectures/lec7.pdf", publisher: "Indian Institute of Science, course slides", note: "Opened 22 December 2026 (slides). Checked: the decision problem FACT = {(N, U): a prime at most U divides N}; the statement FACT ∈ NP ∩ co-NP; an NP-complete language in co-NP gives NP = co-NP, so FACT NP-complete would imply NP = co-NP." },
    { title: "Course notes on good characterizations: NP ∩ coNP and factoring", url: "https://courses.cs.cornell.edu/cs4814/2020sp/lectures/goodcharacterization.pdf", publisher: "Cornell University course page (cs4814, spring 2020 in the address)", note: "Opened 22 December 2026 (notes). Checked: FACTORING ∈ NP ∩ coNP for the decision version, with the prime factorisation as the no-certificate and primality checked by the polynomial-time PRIMES algorithm (AKS, 2002); factoring is not NP-complete unless NP = coNP." },
  ],
};
