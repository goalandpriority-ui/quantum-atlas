import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check } from "../lessonBuild";

export const bigOLesson: Lesson = {
  slug: "big-o-and-complexity-basics",
  level: 0,
  levelTitle: "Math Foundations",
  title: "Big-O and Complexity Basics",
  seoTitle: "Big-O Notation and Complexity Basics for Quantum Computing: Input Size, Polynomial vs Exponential, Query Counts",
  description:
    "How computer scientists measure the cost of an algorithm and how that language is used to compare quantum and classical computing: input size in bits, the formal definition of Big-O with worked constants, growth tables, counting operations in code, the cost of addition, multiplication, modular exponentiation and factoring, polynomial versus exponential, circuit size and depth, and query complexity with Grover's search. Sourced to IBM's course and the original papers.",
  intro: [
    "Claims about quantum computers are almost always claims about how costs grow. Shor's algorithm is described as polynomial time, Grover's search as a quadratic speed-up, and classical simulation of quantum circuits as exponential. These phrases have exact meanings. Without them, it is impossible to judge whether a headline about a quantum advantage means a lot, a little or nothing at all.",
    "This lesson teaches the vocabulary from the beginning: how the size of an input is measured, what Big-O notation says and does not say, how to count the steps of an algorithm, and how the costs of the arithmetic problems behind cryptography compare. It finishes with the quantum-specific ideas of circuit depth and query complexity.",
    "The definitions and the costs of number-theory problems follow the lesson on measuring computational cost in IBM's Fundamentals of Quantum Algorithms course. The search results come from Grover's paper and the analysis of Boyer, Brassard, Høyer and Tapp. All tables of numbers were computed for this page (QuantumAtlas calculation).",
  ],
  youWillLearn: [
    "Why algorithm cost is measured against the length of the input in bits, not its numerical value.",
    "The formal definition of Big-O, and how to find the constants that prove a Big-O statement.",
    "How common growth rates compare, with tables of actual numbers.",
    "How to count the operations of loops, nested loops and binary search.",
    "The known costs of addition, multiplication, GCD, modular exponentiation and factoring.",
    "What polynomial and exponential cost mean, and why the distinction is a loose but useful guide.",
    "Circuit size, circuit depth and query complexity, and what Grover's quadratic speed-up amounts to in numbers.",
  ],
  prerequisites: [
    { slug: "binary-numbers-and-boolean-logic", title: "Binary Numbers and Boolean Logic" },
  ],
  next: [
    { slug: "modular-arithmetic", title: "Modular Arithmetic" },
    { slug: "reversible-computation", title: "Reversible Computation" },
  ],
  checkedOn: "December 10, 2026",
  refsNote:
    "The explanations, examples and numbers on this page were written and computed for this site (QuantumAtlas calculation in Python 3). Each reference below was opened on 10 December 2026; the note on each says what was checked there.",
  sections: [
    {
      id: "why",
      heading: "Why count steps instead of seconds",
      blocks: [
        p("The time a program takes depends on the machine, the language, the compiler and what else the computer is doing. None of that says anything about the algorithm itself. To compare algorithms, computer scientists count elementary operations: small steps on a fixed number of bits, such as an AND of two bits or the addition of two machine words. IBM's course defines computational cost this way, as the number of elementary operations, and treats it as an abstract proxy for running time."),
        p("Counting is only half the story. What matters most is how the count grows as the input gets bigger. An algorithm that takes 1,000 steps on small inputs and 2,000 on inputs twice as large will eventually beat one that takes 10 steps on small inputs but squares its cost each time the input doubles. Big-O notation is the tool for describing that growth while ignoring details that do not change it."),
        h3("Input size means length in bits"),
        p("The size of an input is the number of bits needed to write it down. For a number N in binary, that is lg(N) = 1 + ⌊log₂ N⌋ for N ≥ 1, the formula given in IBM's course, which is the same as Python's N.bit_length(). The course stresses that the size of an input N is not N itself."),
        example(
          "Size of a number",
          "N = 1,000,000 has size 20 bits, since 2¹⁹ = 524,288 ≤ N < 2²⁰.",
          "An RSA modulus described as 2048-bit has size 2048, although its value is about 10⁶¹⁶.",
          "An algorithm that takes N steps on input N therefore takes about 2ⁿ steps on an n-bit input. It is exponential in the input size, even though it looks 'linear in N'.",
        ),
        callout("The most common confusion", "Trial division up to √N sounds modest because √N is much smaller than N. But measured against the input length n, √N is about 2^(n/2): exponential. Always ask what n is."),
      ],
    },
    {
      id: "definition",
      heading: "The definition of Big-O",
      blocks: [
        p("IBM's course gives the standard definition. For functions g(n) and h(n), we write g(n) = O(h(n)) if there is a positive real number c and a positive integer n₀ such that"),
        math([
          "g(n) ≤ c · h(n)   for all n ≥ n₀",
        ], "g grows no faster than h, up to a constant factor, once n is large enough."),
        p("Two features of the definition do all the work. The constant c means that constant factors are ignored: 5n and 500n are both O(n). The threshold n₀ means that small inputs are ignored: what happens for n = 3 does not matter. What remains is the shape of the growth for large inputs."),
        example(
          "Proving the course's example: 17n³ − 257n² + 65537 = O(n³)",
          "Try c = 17. We need 17n³ − 257n² + 65537 ≤ 17n³, which simplifies to 257n² ≥ 65537, that is n² ≥ 255.01.",
          "That holds for n ≥ 16. Check at n = 16: the left side is 69,377 and 17n³ = 69,632.",
          "So c = 17 and n₀ = 16 satisfy the definition. Any larger c or n₀ also works; the definition only asks that some pair exists.",
        ),
        h3("Related notations"),
        table(
          ["Notation", "Meaning", "Informal reading"],
          [
            ["g = O(h)", "g(n) ≤ c·h(n) for large n", "g grows at most as fast as h"],
            ["g = Ω(h)", "g(n) ≥ c·h(n) for large n, some c > 0", "g grows at least as fast as h"],
            ["g = Θ(h)", "both O(h) and Ω(h)", "g grows exactly as fast as h, up to constants"],
          ],
          "Upper, lower and tight bounds. Big-O is an upper bound, so 3n = O(n²) is true, though not informative.",
        ),
        p("In everyday use people say 'O(n²)' when they mean the tight bound Θ(n²). When a claim matters, such as a lower bound proving no algorithm can do better, the precise notation is used."),
      ],
    },
    {
      id: "rules",
      heading: "Rules for simplifying",
      blocks: [
        p("A few rules, each a direct consequence of the definition, let you simplify expressions without going back to c and n₀ every time."),
        table(
          ["Rule", "Example"],
          [
            ["Drop constant factors", "7n² = O(n²)"],
            ["Keep only the fastest-growing term", "n³ + 1000n² + 10⁶ = O(n³)"],
            ["Sums take the larger", "O(n²) + O(n log n) = O(n²)"],
            ["Products multiply", "O(n) work done O(n) times is O(n²)"],
            ["The base of a logarithm does not matter", "log₂ n and log₁₀ n differ by the constant factor log₂ 10 ≈ 3.32"],
            ["Every polynomial beats every logarithm", "(log n)¹⁰⁰ = O(n)"],
            ["Every exponential beats every polynomial", "n¹⁰⁰ = O(2ⁿ)"],
          ],
        ),
        p("The last two rules hold eventually, not immediately. (log₂ n)¹⁰⁰ exceeds n for a very long stretch of n before n wins, which is a reminder that Big-O describes the limit and says nothing about where it kicks in."),
      ],
    },
    {
      id: "growth",
      heading: "How growth rates compare in numbers",
      blocks: [
        table(
          ["n", "log₂ n", "n log₂ n", "n²", "n³", "2ⁿ", "n!"],
          [
            ["10", "3.32", "33", "100", "1,000", "1,024", "3.63 × 10⁶"],
            ["20", "4.32", "86", "400", "8,000", "1.05 × 10⁶", "2.43 × 10¹⁸"],
            ["50", "5.64", "282", "2,500", "125,000", "1.13 × 10¹⁵", "3.04 × 10⁶⁴"],
            ["100", "6.64", "664", "10,000", "10⁶", "1.27 × 10³⁰", "9.33 × 10¹⁵⁷"],
          ],
          "Growth of common cost functions (QuantumAtlas calculation).",
        ),
        p("Read the table by columns. Going from n = 10 to n = 100 multiplies n³ by 1,000, a large but manageable factor. It multiplies 2ⁿ by about 10²⁷. At a billion operations per second, 2¹⁰⁰ operations would take about 4 × 10¹³ years (QuantumAtlas calculation). That gap between polynomial and exponential columns is the whole reason complexity theory separates them."),
        example(
          "Doubling the input",
          "For an O(n²) algorithm, doubling n multiplies the cost by about 4.",
          "For O(n³), by about 8.",
          "For O(2ⁿ), adding a single bit doubles the cost, and doubling n squares it.",
        ),
      ],
    },
    {
      id: "counting",
      heading: "Counting the operations of an algorithm",
      blocks: [
        p("To find the Big-O cost of an algorithm, count how many times its innermost step runs as a function of the input size."),
        example(
          "A single loop: linear search",
          "Check each of n items for a target. In the worst case, all n are checked: O(n).",
          "If the target is in a uniformly random position, the average is (n + 1)/2 checks, still O(n).",
        ),
        example(
          "Nested loops: comparing all pairs",
          "for i in range(n): for j in range(i + 1, n): compare(i, j).",
          "The inner step runs (n − 1) + (n − 2) + … + 1 = n(n − 1)/2 times. For n = 1,000 that is 499,500 comparisons: O(n²).",
        ),
        example(
          "Halving each time: binary search",
          "Search a sorted list of n items by checking the middle and discarding half.",
          "After k checks, at most n/2ᵏ candidates remain, so about log₂ n checks suffice: O(log n).",
          "For n = 1,000,000, at most 20 checks are needed, because 2²⁰ = 1,048,576 > 10⁶.",
        ),
        example(
          "Matrix-vector product",
          "Multiplying a d × d matrix by a d-vector takes d multiplications per row, d rows: d² multiplications.",
          "For an n-qubit state vector, d = 2ⁿ, so a full gate matrix applied this way costs 4ⁿ multiplications: exponential in the number of qubits. The Kronecker products lesson showed that a single-qubit gate can be applied in about 2·2ⁿ multiplications instead, still exponential but far cheaper.",
        ),
        h3("Worst case, average case and best case"),
        p("The cost of an algorithm can depend on the particular input, not only its size. Worst-case cost takes the most expensive input of each size; average-case cost averages over a stated distribution of inputs; best case takes the cheapest. Unless stated otherwise, complexity statements are worst case. Grover's paper, by contrast, states its classical comparison in terms of the number of look-ups needed to succeed with probability 50%, which is a different but equally precise measure."),
      ],
    },
    {
      id: "measure",
      heading: "Checking growth yourself by counting",
      blocks: [
        p("Timing a program is noisy, but counting its steps is exact and repeatable. Add a counter to the innermost step and run the code on inputs of increasing size. If the count grows by the same factor as n, the algorithm is linear; if it adds a constant each time n is multiplied by 10, it is logarithmic."),
        math([
          "def binary_search(a, t):",
          "    lo, hi, steps = 0, len(a) - 1, 0",
          "    while lo <= hi:",
          "        steps += 1",
          "        m = (lo + hi) // 2",
          "        if a[m] == t: return steps",
          "        if a[m] < t: lo = m + 1",
          "        else: hi = m - 1",
          "    return steps",
        ], "A step-counting binary search, run for this page in Python 3."),
        table(
          ["n", "Linear search, worst case (steps)", "Binary search, worst case found (steps)"],
          [
            ["1,000", "1,000", "10"],
            ["10,000", "10,000", "14"],
            ["100,000", "100,000", "17"],
            ["1,000,000", "1,000,000", "20"],
          ],
          "Exact step counts from instrumented Python code (QuantumAtlas calculation; binary search maximum over a few test targets including absent ones).",
        ),
        p("Each tenfold increase in n multiplies the linear count by 10 but adds only about 3.3 to the binary-search count, since log₂ 10 ≈ 3.32. That is what O(n) and O(log n) look like in practice."),
      ],
    },
    {
      id: "logs",
      heading: "Logarithms and recurrences",
      blocks: [
        p("Logarithms appear whenever a problem is cut into fractions. log₂ n is the number of times n can be halved before reaching 1, and the number of bits needed to write n. Three rules cover most uses: log(ab) = log a + log b, log(aᵏ) = k log a, and log_b x = log x / log b. The last rule is why the base does not matter inside Big-O."),
        table(
          ["n", "log₂ n", "Meaning"],
          [
            ["1,024", "10", "10 halvings, 10 bits"],
            ["10⁶", "about 19.93", "binary search needs 20 steps"],
            ["10⁹", "about 29.90", "30 qubits index a billion items"],
            ["2²⁰⁴⁸", "2,048", "the input size of an RSA-2048 modulus"],
          ],
        ),
        h3("Divide and conquer"),
        p("Many fast algorithms split a problem of size n into two halves, solve each, and combine the results in time proportional to n. The cost then satisfies T(n) = 2T(n/2) + n. Unrolling it: the top level does n work, the two halves do n/2 each, n in total, the four quarters again n, and so on for log₂ n levels. The total is n log₂ n."),
        example(
          "Merge sort, counted",
          "With T(1) = 0 and T(n) = T(⌊n/2⌋) + T(⌈n/2⌉) + n, Python gives T(1,024) = 10,240 = 1,024 × 10 exactly.",
          "For n = 10⁶ it gives 19,951,424, close to n log₂ n ≈ 19,931,569.",
          "So sorting a million items costs about 20 million basic steps, while comparing all pairs would cost about 500 billion.",
        ),
        p("The classical fast Fourier transform, which NumPy's fft function uses, is a divide-and-conquer algorithm of this kind: splitting N = 2ⁿ points in half at each of n levels with O(N) work per level gives O(N log N) = O(n·2ⁿ) operations (QuantumAtlas derivation from the recurrence). IBM's course shows that the quantum Fourier transform on m qubits can be built with O(m²) gates; its exact construction uses m² gates. The Fourier Series lesson in this level introduces the transform itself."),
        h3("Counting repeated squaring"),
        p("Computing N^K mod M by repeated squaring needs one squaring for each bit of K after the first, plus one extra multiplication for each further 1 bit. For K = 65537 = 10000000000000001 in binary, that is 16 squarings and 1 multiplication, 17 operations, instead of 65,536 multiplications by the naive method (QuantumAtlas count). With n-bit numbers each operation costs O(n²), giving the O(n³) total listed earlier."),
      ],
    },
    {
      id: "arithmetic",
      heading: "The cost of arithmetic: an exact example",
      blocks: [
        p("IBM's course works out the cost of adding two n-bit numbers exactly, using Boolean circuits built from AND, OR, NOT and FANOUT gates. A half adder for the lowest bits takes 10 gates. Each higher position needs a full adder of 21 gates: 2 ANDs, 2 XORs at 7 gates each, one OR and 4 FANOUTs. Cascading them gives"),
        math([
          "21(n − 1) + 10 = 21n − 11 gates",
        ], "Exact gate count for n-bit addition in the course's gate set."),
        p("The course then notes that if XOR is allowed as a single gate, the count becomes 9n − 5, and if FANOUT gates are also not counted, 5n − 3. Three different exact answers, all of them O(n). That is precisely the point of Big-O: the conclusion that addition scales linearly does not depend on such accounting choices."),
        table(
          ["n (bits)", "21n − 11", "9n − 5", "5n − 3"],
          [
            ["8", "157", "67", "37"],
            ["64", "1,333", "571", "317"],
            ["1,024", "21,493", "9,211", "5,117"],
            ["2,048", "43,997", "18,427", "10,237"],
          ],
          "Gate counts for addition under the three accounting choices (QuantumAtlas calculation from the course's formulas).",
        ),
      ],
    },
    {
      id: "number-theory",
      heading: "Costs of the problems behind cryptography",
      blocks: [
        p("The same lesson in IBM's course lists the costs of the number-theory problems that Shor's algorithm and public-key cryptography revolve around. For n-bit inputs:"),
        table(
          ["Problem", "Standard algorithm", "Cost for n-bit inputs", "Class"],
          [
            ["Addition", "School method with carries", "O(n)", "linear"],
            ["Multiplication", "School method", "O(n²)", "quadratic"],
            ["Division with remainder", "Long division", "O(n²)", "quadratic"],
            ["Greatest common divisor", "Euclid's algorithm", "O(n²)", "quadratic"],
            ["Modular exponentiation N^K mod M", "Repeated squaring", "O(n³)", "cubic"],
            ["Factoring", "Trial division", "O(n² 2^(n/2))", "exponential"],
            ["Factoring", "Number field sieve", "2^(O(n^(1/3) (lg n)^(2/3))), believed, not proven", "super-polynomial"],
          ],
          "Costs as given in IBM's lesson on measuring computational cost. Faster but more complicated algorithms exist for the polynomial-cost problems.",
        ),
        p("Two points from the course are worth stressing. Modular exponentiation must never be done by computing N^K first and then reducing, because N^K has exponentially many bits; repeated squaring keeps every intermediate number below M. That method is covered in the Modular Arithmetic lesson. And trial division searches 2, …, √N, which takes O(2^(n/2)) iterations in the worst case."),
        table(
          ["Modulus size n", "Trial-division iterations, about 2^(n/2)"],
          [
            ["64 bits", "4.3 × 10⁹"],
            ["128 bits", "1.8 × 10¹⁹"],
            ["1,024 bits", "1.3 × 10¹⁵⁴"],
            ["2,048 bits", "1.8 × 10³⁰⁸"],
          ],
          "Why trial division fails for cryptographic sizes (QuantumAtlas calculation).",
        ),
        p("Shor's paper, by contrast, gives algorithms for factoring and discrete logarithms whose number of steps is polynomial in the input size, the number of digits of the integer, on a quantum computer. That single word, polynomial, against the exponential or super-polynomial costs of the best known classical methods, is the reason Shor's algorithm matters."),
      ],
    },
    {
      id: "poly-vs-exp",
      heading: "Polynomial versus exponential",
      blocks: [
        p("An algorithm has polynomial cost if its cost is O(n^c) for some fixed constant c. IBM's course describes polynomial-cost algorithms as being viewed, as a rough first-order approximation, as efficient, and known classical factoring algorithms as having exponential cost. The course also warns that the association is a loose abstraction: an algorithm with cost n¹⁰⁰⁰ is hardly efficient in practice. Its argument for the abstraction is that even such an algorithm must exploit the structure of the problem, while exponential cost is what one expects from brute force."),
        table(
          ["Term", "Typical form", "Example from this page"],
          [
            ["Polynomial", "O(nᶜ)", "Modular exponentiation, O(n³)"],
            ["Exponential", "2^(Θ(n)) or similar", "Trial division, O(n² 2^(n/2))"],
            ["Super-polynomial", "Grows faster than every polynomial", "Number field sieve"],
            ["Sub-exponential (in complexity theory)", "O(2^(n^ε)) for every ε > 0", "As defined in IBM's course"],
          ],
          "Growth classes. The course notes that the number field sieve is sometimes called sub-exponential informally, but in complexity theory the term is usually reserved for the last row.",
        ),
        h3("Complexity classes in one paragraph"),
        p("Problems, rather than algorithms, are grouped into classes. P is the class of decision problems solvable in polynomial time by a classical deterministic algorithm. NP-complete problems, as the course puts it, are not known to have polynomial-cost algorithms and are widely conjectured not to. The quantum analogue usually discussed is BQP, problems solvable in polynomial time by a quantum computer with bounded error. Shor's result places factoring in BQP, while the best known classical factoring algorithms, as listed above, are not polynomial."),
        callout("Reading advantage claims", "An exponential or super-polynomial advantage changes what is possible as inputs grow. A polynomial advantage, such as a quadratic one, shrinks costs by a power but leaves them in the same class. IBM's course notes that the theoretical advantages most likely to become practical are the exponential or super-polynomial ones, and that only a few examples are currently known."),
      ],
    },
    {
      id: "circuits",
      heading: "Circuit size and circuit depth",
      blocks: [
        p("For circuits, cost has two natural measures. Size is the total number of gates. Depth is, in the course's words, the minimum number of layers of gates needed, where gates in one layer act on different wires; equivalently, the largest number of gates met on any path from an input to an output. Depth models running time when gates on different wires can run at the same time."),
        example(
          "Size and depth of a small circuit",
          "IBM's course gives a Boolean circuit for the XOR of two bits whose two FANOUTs, two NOTs and two ANDs can each run in parallel; its depth is 4, while its size is 7.",
          "A layer of n Hadamard gates on n qubits has size n and depth 1.",
          "A chain of n − 1 CNOTs, each from qubit k to qubit k + 1, has size n − 1 and depth n − 1, because each gate waits for the previous one.",
        ),
        p("On quantum hardware, depth matters for an extra reason: qubits lose their state over time, so a circuit must finish before errors accumulate. Two circuits of the same size can behave very differently if one is shallow and wide and the other deep and narrow."),
        h3("Different gates, different costs"),
        p("The course also notes that different gates can be given different costs, for example counting only queries in the query model or weighting gates by how hard they are to implement on given hardware. Gidney's 2025 factoring estimate, for example, attributes its longer runtime mainly to performing more Toffoli gates, so Toffoli gates are tracked as a resource of their own there. Big-O statements should always say what is being counted."),
      ],
    },
    {
      id: "query",
      heading: "Query complexity and Grover's search",
      blocks: [
        p("Sometimes the function being computed with is a black box: you may evaluate it, but not look inside. Cost is then measured in queries, the number of evaluations. IBM's course describes this as giving unit cost to query gates and zero cost to everything else. Many quantum speed-ups, including Grover's and Simon's, are first proved in this model."),
        p("Grover's paper frames the problem as finding one name among N in an unsorted directory. Its abstract says that a classical algorithm must look at a minimum of N/2 names to succeed with 50% probability, while the quantum algorithm needs only O(√N) steps, and that the algorithm is within a small constant factor of the fastest possible quantum algorithm. Boyer, Brassard, Høyer and Tapp's analysis makes the constant explicit: with one marked item, about ⌊π/(4θ)⌋ iterations with sin²θ = 1/N, which is close to (π/4)√N for large N."),
        table(
          ["Items N", "Classical look-ups for 50% success (N/2)", "Grover iterations, about (π/4)√N", "Ratio"],
          [
            ["10⁴", "5,000", "79", "about 64"],
            ["10⁶", "500,000", "785", "about 637"],
            ["10⁹", "500,000,000", "24,836", "about 20,000"],
            ["10¹²", "5 × 10¹¹", "785,398", "about 637,000"],
          ],
          "Query counts for search (QuantumAtlas calculation from the formulas in the two papers).",
        ),
        p("The ratio grows like √N, so the advantage becomes large for large N. But it is a polynomial, quadratic, advantage: both columns grow, and if each quantum query is far slower or more error-prone than a classical look-up, the crossover point moves to very large N. IBM's course describes Grover's algorithm as offering a quadratic advantage for unstructured searching, with potential for broad applications, and polynomial advantages generally as interesting but less compelling given the present gap in technology."),
        example(
          "When does a slower quantum query still win?",
          "Suppose, for illustration only, that each quantum iteration costs 1,000 times as long as a classical look-up.",
          "Quantum time ∝ 1,000 × (π/4)√N; classical ∝ N/2. Equal when √N ≈ 1,000 × π/2 ≈ 1,571, so N ≈ 2.5 × 10⁶.",
          "Below about 2.5 million items the classical method wins under this assumption; above it the quantum one does. The 1,000 is an illustrative number, not a measurement of any device.",
        ),
      ],
    },
    {
      id: "constants",
      heading: "When Big-O misleads: constants and crossovers",
      blocks: [
        p("Big-O drops constant factors on purpose, but real programs pay them. An algorithm with a better growth rate only wins once the input is large enough, and the crossover point can be far away."),
        table(
          ["Cost A", "Cost B", "When B is cheaper", "Notes"],
          [
            ["n²", "100n", "n > 100", "A tie at n = 100"],
            ["n log₂ n", "50n", "only when log₂ n > 50, that is n > 2⁵⁰ ≈ 1.1 × 10¹⁵", "A is cheaper for every smaller n"],
            ["2ⁿ", "n⁴", "n ≥ 17", "2ⁿ is the smaller one for 2 ≤ n ≤ 15; they tie at n = 16"],
          ],
          "Crossovers between cost functions (QuantumAtlas calculation).",
        ),
        p("The second row is a reminder that n log n is asymptotically worse than 50n, yet for every input that will ever fit in a computer, log₂ n stays below 50, so the n log n algorithm is the cheaper one in practice. The third row shows that an exponential can be smaller than a polynomial over a whole range of small inputs; at n = 16 both 2ⁿ and n⁴ equal 65,536, and only beyond that does the exponential pull away for good."),
        p("For quantum computing, the same caution applies to claims of advantage. A quantum algorithm with better scaling but larger constants, slower gates or error-correction overhead only wins beyond some problem size, and that size can be large. The illustrative Grover crossover earlier on this page, about 2.5 million items for a 1,000-fold slower query, is one example of the calculation to do."),
      ],
    },
    {
      id: "simulation",
      heading: "The cost of simulating quantum circuits",
      blocks: [
        p("Complexity also explains why quantum computers are interesting in the first place. A classical state-vector simulation of n qubits stores 2ⁿ complex amplitudes. At 16 bytes per amplitude, 30 qubits need 16 GiB and every extra qubit doubles that (QuantumAtlas calculation, as in the Kronecker products lesson). Each gate touches every amplitude, so time also grows as 2ⁿ per gate. Simulation by this method is exponential in the number of qubits."),
        table(
          ["Qubits", "Amplitudes", "Memory at 16 bytes each"],
          [
            ["20", "1,048,576", "16 MiB"],
            ["30", "about 1.07 × 10⁹", "16 GiB"],
            ["40", "about 1.10 × 10¹²", "16 TiB"],
            ["50", "about 1.13 × 10¹⁵", "16 PiB"],
          ],
          "State-vector memory (QuantumAtlas calculation).",
        ),
        p("This does not prove that every quantum circuit is hard to simulate. Circuits of only reversible classical gates on basis inputs are easy, as the Reversible Computation lesson showed, and other special families have efficient classical methods. What the table shows is that the obvious simulation method is exponential, so a quantum computer might do some things that no efficient classical method can."),
      ],
    },
    {
      id: "space",
      heading: "Space: the other resource",
      blocks: [
        p("Memory, or space, is measured the same way as time. Linear search needs O(1) extra space; storing all pairs of n items needs O(n²). In quantum algorithms the space resource is the number of qubits, and the workspace qubits used for reversible computation count towards it. Trade-offs between time and space are common: the Reversible Computation lesson mentioned that strategies exist to use fewer workspace qubits at the cost of more gates."),
        example(
          "Space and time in one published estimate",
          "Gidney's 2025 abstract estimates that a 2048-bit RSA integer could be factored in less than a week with less than a million noisy qubits, under stated assumptions including a 0.1% gate error rate and a 1 microsecond surface-code cycle.",
          "The abstract compares this with the 2019 estimate of eight hours with 20 million noisy qubits. Fewer qubits, more time: a time–space trade-off at the scale of a real resource estimate.",
          "Both figures are for one input size. Complexity statements describe how such figures grow with n; resource estimates pin them down for a particular n and set of hardware assumptions.",
        ),
      ],
    },
    {
      id: "worked",
      heading: "Worked problems",
      blocks: [
        example(
          "Problem 1: Find c and n₀",
          "Show that 3n² + 10n + 5 = O(n²).",
          "For n ≥ 1, 10n ≤ 10n² and 5 ≤ 5n², so the expression is at most 18n². c = 18, n₀ = 1.",
        ),
        example(
          "Problem 2: Which is bigger eventually?",
          "Compare n¹⁰ with 1.1ⁿ.",
          "1.1ⁿ is exponential and wins eventually. At n = 1,000, 1.1ⁿ ≈ 2.5 × 10⁴¹ while n¹⁰ = 10³⁰.",
        ),
        example(
          "Problem 3: Input size",
          "An algorithm loops from 1 to N for an input number N. Is it polynomial?",
          "In the input length n ≈ log₂ N, the loop runs about 2ⁿ times. It is exponential.",
        ),
        example(
          "Problem 4: Counting nested loops",
          "for i in range(n): for j in range(n): for k in range(n): step(). How many steps?",
          "n³: cubic.",
        ),
        example(
          "Problem 5: Gate counts for addition",
          "Using 21n − 11, how many gates add two 32-bit numbers?",
          "21 × 32 − 11 = 661.",
        ),
        example(
          "Problem 6: Grover iterations",
          "About how many iterations does Grover's algorithm need for one marked item among 2²⁰ items?",
          "(π/4)√(2²⁰) = (π/4) × 1,024 ≈ 804.",
        ),
        example(
          "Problem 7: Depth",
          "A circuit applies H to each of 5 qubits, then CNOTs (0→1) and (2→3) together, then (1→2). What are its size and depth?",
          "Size 5 + 2 + 1 = 8. Depth 1 + 1 + 1 = 3: the two first CNOTs act on different qubits and share a layer.",
        ),
        example(
          "Problem 8: Crossover",
          "Algorithm A costs 1,000n log₂ n and algorithm B costs n². For which n is A cheaper?",
          "A < B when 1,000 log₂ n < n. At n = 10,000, 1,000 × 13.29 ≈ 13,290 > 10,000, so B is cheaper. At n = 20,000, 1,000 × 14.29 ≈ 14,290 < 20,000, so A is cheaper. The crossover is at n ≈ 13,747 (QuantumAtlas calculation).",
        ),
        example(
          "Problem 9: QFT gate count",
          "Using the exact count m² from IBM's construction, how many gates does a QFT on 20 qubits use, and how does that compare with a classical FFT on 2²⁰ points?",
          "20² = 400 gates. The FFT on N = 2²⁰ points needs on the order of N log₂ N ≈ 2.1 × 10⁷ operations.",
          "The comparison is not like for like: the QFT's output is a quantum state that cannot be read out in full, so it helps only inside algorithms such as phase estimation.",
        ),
        example(
          "Problem 10: Doubling",
          "An O(n³) algorithm takes 2 seconds on n = 1,000. Roughly how long on n = 4,000?",
          "4³ = 64 times longer, about 128 seconds, if the leading term dominates.",
        ),
      ],
    },
    {
      id: "seconds",
      heading: "From operation counts to seconds",
      blocks: [
        p("Operation counts become times once a rate is assumed. Take an illustrative machine that does 10⁹ elementary operations per second. The numbers below are not measurements; they only translate the growth table into units people feel."),
        table(
          ["Cost", "n = 20", "n = 50", "n = 100"],
          [
            ["n³", "8 microseconds", "125 microseconds", "1 millisecond"],
            ["2ⁿ", "about 1 millisecond", "about 13 days", "about 4 × 10¹³ years"],
          ],
          "Times at an assumed 10⁹ operations per second (QuantumAtlas calculation).",
        ),
        p("A cubic algorithm handles n = 100 in a millisecond. An exponential one that is faster at n = 20 needs about 13 days at n = 50 and is hopeless at n = 100. A computer a thousand times faster would buy the exponential algorithm only about 10 more units of n, because 2¹⁰ ≈ 1,000, while the cubic algorithm would gain a factor of 10 in n. Faster hardware helps polynomial algorithms far more than exponential ones."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      blocks: [
        ul(
          "Measuring input size by the value of a number instead of its length in bits.",
          "Treating Big-O as an exact running time. It hides constants and small-input behaviour.",
          "Reading 'O(n²)' as a promise that the algorithm is slow. Big-O is an upper bound.",
          "Calling any speed-up 'exponential'. A quadratic speed-up such as Grover's is polynomial.",
          "Comparing a quantum query count with a classical running time, which counts different things.",
          "Forgetting depth: two circuits with the same gate count can take very different times.",
          "Assuming polynomial means practical. The course itself calls the link a loose abstraction.",
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          ["How many bits does N = 5,000 have?", "13."],
          ["Is 5n log n + 3n = O(n log n)?", "Yes."],
          ["Is n² = O(n)?", "No: no constant c makes n² ≤ cn for all large n."],
          ["What is the cost of binary search on n items?", "O(log n)."],
          ["What does Euclid's algorithm cost for two n-bit numbers?", "O(n²) (O(nm) for n- and m-bit inputs)."],
          ["Why not compute N^K and then reduce mod M?", "N^K has exponentially many bits; repeated squaring keeps numbers below M."],
          ["How many iterations does trial division need for a 128-bit modulus, roughly?", "2⁶⁴ ≈ 1.8 × 10¹⁹."],
          ["What kind of advantage does Grover's algorithm give?", "Quadratic: O(√N) against about N/2."],
          ["What is the depth of n Hadamards on n separate qubits?", "1."],
          ["What does BQP stand for informally?", "Problems solvable in polynomial time by a quantum computer with bounded error."],
          ["How much memory does a 35-qubit state vector need at 16 bytes per amplitude?", "2³⁵ × 16 bytes = 512 GiB."],
          ["Binary search on 10⁹ sorted items needs about how many steps?", "30."],
          ["What does T(n) = 2T(n/2) + n solve to?", "O(n log n)."],
          ["How many squarings does repeated squaring use for K = 2¹⁰?", "10, and no extra multiplications."],
          ["A machine becomes 1,000 times faster. How much larger an input can an O(2ⁿ) algorithm handle in the same time?", "About 10 more bits, since 2¹⁰ ≈ 1,000."],
          ["The same question for an O(n³) algorithm?", "About 10 times larger n, since 10³ = 1,000."],
          ["At 10⁹ operations per second, how long do 2⁴⁰ operations take?", "About 1,100 seconds, roughly 18 minutes."],
          ["Give c and n₀ showing 2n + 7 = O(n).", "c = 9, n₀ = 1 works, since 7 ≤ 7n for n ≥ 1."],
        ),
      ],
    },
    {
      id: "reference",
      heading: "Reference card",
      blocks: [
        table(
          ["Idea", "Statement"],
          [
            ["Input size", "Length in bits; for a number N, lg(N) = 1 + ⌊log₂ N⌋"],
            ["Big-O", "g ≤ c·h for all n ≥ n₀"],
            ["Polynomial", "O(nᶜ) for a fixed c"],
            ["Addition", "21n − 11 gates, O(n)"],
            ["Multiplication, division, GCD", "O(n²)"],
            ["Modular exponentiation", "O(n³) by repeated squaring"],
            ["Trial division", "O(n² 2^(n/2))"],
            ["Grover", "About (π/4)√N iterations against about N/2 look-ups"],
            ["State-vector simulation", "2ⁿ amplitudes"],
            ["Depth", "Number of layers of gates acting on different wires"],
          ],
        ),
        ol(
          "Fix what n is.",
          "Count the innermost step.",
          "Simplify with the Big-O rules.",
          "Say what is being counted: gates, queries, depth or qubits.",
        ),
      ],
    },
  ],
  refs: [
    { title: "Fundamentals of quantum algorithms: Measuring computational cost", url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/measuring-computational-cost", publisher: "IBM Quantum Learning, John Watrous", note: "Opened 10 December 2026. Checked: cost as number of elementary operations; lg(N) formula; Big-O definition and the example 17n³ − 257n² + 65537 = O(n³); addition counts 21n − 11, 9n − 5 and 5n − 3; costs of multiplication, division, GCD, modular exponentiation (repeated squaring), trial division and the number field sieve; polynomial versus exponential and the 'loose abstraction' remark; sub-exponential usage; NP-complete; circuit depth with the XOR example of depth 4; assigning different costs to gates; Grover's quadratic advantage." },
    { title: "Fundamentals of quantum algorithms: Phase estimation procedure", url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure", publisher: "IBM Quantum Learning, John Watrous", note: "Opened 10 December 2026. Checked that the QFT on m qubits is implemented with cost O(m²), with the exact count s_m = m² for the construction given." },
    { title: "numpy.fft.fft", url: "https://numpy.org/doc/stable/reference/generated/numpy.fft.fft.html", publisher: "NumPy documentation", note: "Opened 10 December 2026. Checked that numpy.fft.fft computes the discrete Fourier transform with the Fast Fourier Transform algorithm of Cooley and Tukey." },
    { title: "A fast quantum mechanical algorithm for database search", url: "https://arxiv.org/abs/quant-ph/9605043", publisher: "L. K. Grover, arXiv:quant-ph/9605043", note: "Opened 10 December 2026. Abstract: classical algorithms need at least N/2 look-ups for 50% success; the quantum algorithm needs O(√N) steps and is within a small constant factor of optimal." },
    { title: "Tight bounds on quantum searching", url: "https://arxiv.org/abs/quant-ph/9605034", publisher: "M. Boyer, G. Brassard, P. Høyer, A. Tapp, arXiv:quant-ph/9605034", note: "Opened 10 December 2026. PDF: m = ⌊π/(4θ)⌋ iterations with sin²θ = t/N, close to (π/4)√N for one marked item and large N." },
    { title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer", url: "https://arxiv.org/abs/quant-ph/9508027", publisher: "P. W. Shor, arXiv:quant-ph/9508027", note: "Opened 10 December 2026. Abstract: factoring and discrete logarithms in a number of steps polynomial in the input size, such as the number of digits." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "C. Gidney, arXiv:2505.15917", note: "Opened 10 December 2026. Abstract: less than a week with less than a million noisy qubits, against eight hours with 20 million in the 2019 estimate; assumptions include 0.1% gate error and a 1 microsecond cycle; longer runtime mainly from more Toffoli gates." },
    { title: "Built-in Types: Additional methods on integer types", url: "https://docs.python.org/3/library/stdtypes.html#additional-methods-on-integer-types", publisher: "Python documentation", note: "Opened 10 December 2026. Checked int.bit_length: the k with 2^(k−1) ≤ |x| < 2^k." },
  ],
};
