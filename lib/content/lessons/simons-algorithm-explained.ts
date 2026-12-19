import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check, circuit, g } from "../lessonBuild";

export const simonLesson: Lesson = {
  slug: "simons-algorithm-explained",
  level: 3,
  levelTitle: "Algorithms",
  title: "Simon’s Algorithm: The First Exponential Quantum Speed-Up, Worked Step by Step",
  seoTitle: "Simon’s Algorithm Explained: Hidden XOR Mask, Circuit, Worked Example with n = 3, Sample Counts, Linear Algebra over GF(2) and Why It Led to Shor",
  description:
    "A complete lesson on Simon’s algorithm: the hidden-period problem, the circuit, a fully worked three-qubit example, how many samples you need and with what probability, the classical linear algebra that finishes the job, the classical lower bound, and how the idea led to Shor’s algorithm.",
  intro: [
    "Simon’s problem is one of the most important toy problems in quantum computing. It is artificial: nobody needs to solve it for its own sake. But Daniel Simon’s 1994 paper used it to prove an exponential gap, measured in calls to a black box, that holds even against probabilistic classical algorithms allowed a small chance of error. His introduction contrasts this with earlier separations: Deutsch and Jozsa’s problem needed exhaustive search only from an exact classical algorithm, and the problems of Berthiaume and Brassard could be solved by probabilistic machines with exponentially small error. Simon’s abstract also records that Shor drew on this work for his factoring and discrete logarithm algorithms.",
    "In this lesson we build the algorithm from scratch: the problem, the circuit, a complete three-qubit example with every state written out, the number of runs needed and its exact probabilities, the classical linear algebra that finishes the job, the classical lower bound, and the road from Simon’s idea to Shor’s algorithm.",
    "A note on method. Qiskit was not installed in my environment, so the Qiskit listing is labelled as not run. All numbers in this lesson were computed with my own NumPy 2.5.3 simulation or with exact formulas, and I say which. The sample-count table was checked two ways: by an exact formula and by a Monte Carlo simulation of 20,000 trials for every row. Statements about the problem, its lower bound and its history come from Simon’s SIAM paper and IBM’s Quantum Learning course page, both of which I read.",
    "You should have read the lessons on the Deutsch–Jozsa and Bernstein–Vazirani algorithms before this one. Deutsch–Jozsa and Bernstein–Vazirani use the same two-register pattern, and Simon’s algorithm is the next step up in that family.",
  ],
  youWillLearn: [
    "What Simon’s problem asks and what the promise about the black box means.",
    "How the circuit works, with the state written out after every step.",
    "A complete worked example on three qubits, including every measurement outcome.",
    "How to turn the measured bit strings into the hidden string using linear algebra over GF(2).",
    "How many runs you need, with exact probabilities and a table.",
    "Why a classical computer needs exponentially many queries.",
    "How Simon’s idea connects to Shor’s algorithm, and where the comparison stops being fair.",
  ],
  prerequisites: [
    { slug: "deutsch-jozsa-algorithm", title: "The Deutsch–Jozsa Algorithm" },
    { slug: "bernstein-vazirani-algorithm", title: "The Bernstein–Vazirani Algorithm" },
  ],
  next: [
    { slug: "hidden-subgroup-problem", title: "The Hidden Subgroup Problem" },
    { slug: "quantum-fourier-transform", title: "The Quantum Fourier Transform" },
    { slug: "shors-algorithm", title: "Shor’s Algorithm" },
  ],
  checkedOn: "December 19, 2026",
  refsNote:
    "The explanations, examples and numbers in this lesson were written and computed for this site: the oracle tables, the circuit outcomes, the exact sample-count formulas, the Monte Carlo runs and the classical query counts were computed in NumPy 2.5.3 and plain Python, and the circuit widgets are QuantumAtlas simulations. The Qiskit listing was not run, because Qiskit was not installed. Each reference below was opened on 19 December 2026, and its note says what was checked on the page.",
  sections: [
    {
      id: "problem",
      heading: "The problem: a hidden XOR mask",
      blocks: [
        p("Start with a black box, which computer scientists call an oracle. The black box computes a function f that takes an n-bit string as input and returns an n-bit string as output. You cannot look inside it. You can only feed it inputs and read outputs, and each such call is called a query. The goal is to learn something hidden about f using as few queries as possible."),
        p("The promise is this. There is a secret n-bit string s, not equal to all zeros. The function f has the property that two different inputs give the same output exactly when they differ by s. In symbols, f(x) = f(y) if and only if y = x ⊕ s, where ⊕ means bitwise exclusive-or, which is addition of each bit without carrying. Such a function is two-to-one: every output value is produced by exactly two inputs, and those two inputs are partners under the mask s. The task is to find s."),
        h3("A refresher on XOR"),
        p("XOR of two bits is 0 if they are equal and 1 if they differ. For bit strings we apply it position by position. For example, 101 ⊕ 110 = 011, because the first bits are equal (1 and 1 give 0), the second bits differ (0 and 1 give 1), and the third bits differ (1 and 0 give 1). Two facts about XOR are used constantly in this lesson. First, anything XORed with itself is zero: x ⊕ x = 000. Second, XOR is its own inverse: if y = x ⊕ s then x = y ⊕ s. That is why the two inputs that share an output are partners: apply the mask once and you move from one to the other, apply it again and you come back."),
        table(
          ["x", "x ⊕ 110", "Pair"],
          [
            ["000", "110", "{000, 110}"],
            ["001", "111", "{001, 111}"],
            ["010", "100", "{010, 100}"],
            ["011", "101", "{011, 101}"],
          ],
          "With n = 3 and the secret s = 110, the eight inputs split into four partner pairs. A valid f must give the same output within a pair and different outputs between pairs."
        ),
        example(
          "A concrete function that satisfies the promise",
          "Take n = 3 and s = 110. Define f(x) as the smaller of x and x ⊕ s, read as a number.",
          "Then f(000) = f(110) = 0, f(001) = f(111) = 1, f(010) = f(100) = 2, and f(011) = f(101) = 3. I computed this directly: the eight outputs are 0, 1, 2, 3, 2, 3, 0, 1 for the inputs 0 to 7.",
          "Every output appears exactly twice, and each pair of inputs with the same output differs by 110. So the promise holds."
        ),
        p("Two published versions of the promise differ slightly. Simon’s Definition 3.1 lets f map n bits to m ≥ n bits and promises that f is either one-to-one or has a non-zero XOR mask s; the task is to decide which and, in the second case, to find s. IBM’s course page states it as a single promise in which s = 0ⁿ is allowed and simply makes f one-to-one. This lesson assumes s ≠ 0 throughout, except in one question at the end."),
        p("Now the question: how many queries do you need to find s? If you query two inputs and get the same output, you have found a pair, and the XOR of the two inputs is s. But you cannot tell in advance which pairs collide. The function looks random except for that hidden structure. We will see that a classical algorithm must keep querying until it gets lucky, and that Simon’s quantum algorithm needs only about n queries."),
        callout("Why this problem matters", "The speed-up is measured in queries to the black box, not in running time on a real machine. That is a clean way to prove a gap, because the argument does not depend on any clever classical trick. But it also means the problem is an oracle problem: a real-world version needs a real function that someone can compute efficiently, and that is where Shor’s algorithm comes in later."),
      ],
    },
    {
      id: "classical",
      heading: "What a classical computer has to do",
      blocks: [
        p("Suppose you query f on inputs x₁, x₂, x₃, and so on, and write down the outputs. As long as all the outputs are different, you have learned nothing about s, except that none of the queried inputs are partners. The moment two outputs match, you know that the two inputs are partners, and the XOR of those inputs is s."),
        p("In the worst case you have to query more than half of all the inputs. There are 2ⁿ inputs and they form 2ⁿ⁻¹ partner pairs. If you query one member from each of 2ⁿ⁻¹ different pairs, you see 2ⁿ⁻¹ different outputs and still know nothing. The next query must land in an already-seen pair, so the worst case is 2ⁿ⁻¹ + 1 queries for a deterministic algorithm. I computed this value for several sizes:"),
        table(
          ["n (bits)", "Inputs 2ⁿ", "Classical worst-case queries 2ⁿ⁻¹ + 1"],
          [
            ["2", "4", "3"],
            ["3", "8", "5"],
            ["4", "16", "9"],
            ["5", "32", "17"],
            ["8", "256", "129"],
            ["10", "1,024", "513"],
            ["20", "1,048,576", "524,289"],
            ["30", "1,073,741,824", "536,870,913"],
          ],
          "Worst-case number of queries for a deterministic classical algorithm. The count doubles with each extra bit."
        ),
        p("A randomised classical algorithm does better on average, using what is called the birthday effect. If you query about 2^(n/2) random inputs, the chance that two of them are partners becomes substantial, in the same way that among 23 people with birthdays spread evenly over 365 days, two share a birthday with probability 0.507 (one minus the product of (1 − i/365) for i = 0 to 22, which I evaluated). I computed the effect directly. If a randomised algorithm queries distinct random inputs, the k-th query lands on the partner of an earlier one with probability (k − 1)/(2ⁿ − k + 1). Multiplying out the chances of missing, the number of queries needed for a 50% chance of a collision is 38 for n = 10 and 1,206 for n = 20, close to √(2 ln 2 · 2ⁿ) = 37.7 and 1,205.7. That is a strategy, not a proof that nothing better exists. The proofs are in the sources. IBM’s course page states that a probabilistic algorithm making fewer than 2^(n/2 − 1) − 1 queries fails with probability at least 1/2, and adds that its own intuitive explanation is not a formal proof. Simon’s Theorem 3.3 proves a bound of the same exponential kind for a random oracle: a probabilistic machine making at most 2^(n/4) queries cannot do better than probability 1/2 + 2^(−n/2)."),
        table(
          ["n (bits)", "About 2^(n/2) (birthday scale)", "IBM’s bound 2^(n/2 − 1) − 1", "Simon’s bound 2^(n/4)"],
          [
            ["10", "32", "15", "5.7"],
            ["20", "1,024", "511", "32"],
            ["30", "32,768", "16,383", "181"],
            ["40", "1,048,576", "524,287", "1,024"],
            ["60", "1,073,741,824", "536,870,911", "32,768"],
          ],
          "The scale of a randomised classical search beside the two published lower bounds, evaluated by me. Below IBM’s figure a probabilistic algorithm fails at least half the time; Simon’s figure is the query budget in his Theorem 3.3. Both grow exponentially in n."
        ),
        p("Compare these with the quantum count, which we will derive later: about n queries, plus a small constant. For n = 60 the classical scale is around a billion queries, and the quantum count is about sixty."),
      ],
    },
    {
      id: "circuit",
      heading: "The quantum circuit",
      blocks: [
        p("The circuit uses two registers of n qubits each. The first register, the input register, holds the inputs x. The second register, the output register, receives f(x). The oracle is a unitary operation U_f that maps |x⟩|b⟩ to |x⟩|b ⊕ f(x)⟩. That is the standard way to compute a function reversibly: instead of replacing b by f(x), we XOR f(x) into it, so that the operation can be undone."),
        ol(
          "Prepare both registers in |0…0⟩.",
          "Apply a Hadamard gate to every qubit of the input register. This puts the input register into an equal superposition of all 2ⁿ inputs.",
          "Apply the oracle U_f once. Now the two registers are correlated: each input x is paired with its output f(x).",
          "Measure the output register. You get some value v, uniformly at random from the 2ⁿ⁻¹ possible output values. This step collapses the input register.",
          "Apply a Hadamard gate to every qubit of the input register again.",
          "Measure the input register. The result is a bit string y.",
          "Repeat the whole procedure and collect several strings y₁, y₂, …. Solve the resulting equations to find s."
        ),
        p("Let us follow the states. After step 2, the joint state is (1/√2ⁿ) Σₓ |x⟩|0⟩, where the sum runs over all 2ⁿ inputs. After step 3 it becomes (1/√2ⁿ) Σₓ |x⟩|f(x)⟩. Notice that each output value appears twice in this sum, once for each of the two partner inputs."),
        p("Step 4 measures the output register and sees a particular value v. Only the terms with f(x) = v survive. Because f is two-to-one, exactly two inputs give this output: some x₀ and its partner x₀ ⊕ s. The input register collapses to an equal superposition of just these two:"),
        math([
          "|x₀⟩  +  |x₀ ⊕ s⟩",
          "─────────────────────      (input register after measuring the output v)",
          "          √2",
        ], "After measuring the output register, the input register holds an equal superposition of a partner pair. The value x₀ is random, but the pair always differs by the secret s."),
        p("This is the crucial point. We have a quantum state that depends on s, but we cannot read s from it directly: if we measured now, we would see x₀ or x₀ ⊕ s with equal probability, and a single random input tells us nothing. The second layer of Hadamard gates is what converts the hidden structure into something measurable."),
      ],
    },
    {
      id: "hadamard",
      heading: "Why the second Hadamard layer reveals s",
      blocks: [
        p("To see what the second layer of Hadamard gates does, we need the rule for applying Hadamard gates to every qubit at once. On a basis state |x⟩ of n qubits, the result is (1/√2ⁿ) Σ_y (−1)^(x·y) |y⟩. Here x·y is the dot product of the two bit strings modulo 2: multiply bit by bit, add up, and keep only whether the total is even or odd. The factor (−1)^(x·y) is +1 when x·y is even and −1 when it is odd."),
        p("Apply this to our collapsed state (|x₀⟩ + |x₀ ⊕ s⟩)/√2. The amplitude on each output string y is a sum of two terms:"),
        math([
          "amplitude of |y⟩  =  (1/√2ⁿ⁺¹) · [ (−1)^(x₀·y)  +  (−1)^((x₀ ⊕ s)·y) ]",
          "                 =  (1/√2ⁿ⁺¹) · (−1)^(x₀·y) · [ 1  +  (−1)^(s·y) ]",
        ], "The second line uses (x₀ ⊕ s)·y = x₀·y + s·y modulo 2. The factor (−1)^(x₀·y) is a sign that does not change probabilities."),
        p("The bracket [1 + (−1)^(s·y)] equals 2 if s·y is even and 0 if s·y is odd. So the amplitude is zero for every y with s·y = 1, and non-zero for every y with s·y = 0. The unknown starting point x₀ only contributes an overall sign, so it drops out of the probabilities completely. That is the whole trick: whatever random x₀ the measurement happened to pick, the final probabilities depend only on s."),
        p("Counting the surviving strings: exactly half of all 2ⁿ strings satisfy s·y = 0, because s is non-zero. That is 2ⁿ⁻¹ strings, and they get equal probability 1/2ⁿ⁻¹ each, since the squared amplitudes must add to 1. So each run of the circuit returns a uniformly random string y from the set {y : y·s = 0}."),
        callout("The key statement", "Every measured string y satisfies y·s = 0 (mod 2). Each run gives one linear equation about the unknown bits of s. A different random y each time gives a different equation. Collect enough independent equations and s is determined."),
      ],
    },
    {
      id: "example",
      heading: "A complete worked example with n = 3",
      blocks: [
        p("Let us run the whole algorithm for n = 3 and s = 110, so the secret has bits s₂ = 1, s₁ = 1, s₀ = 0. The oracle below computes a different function from the one in the problem section, but with exactly the same partner pairs, because it is easy to build from CNOT gates. I simulated the full six-qubit circuit to check every claim."),
        h3("The oracle"),
        p("One simple way to build an oracle that satisfies the promise is this. Copy the input into the output register with three CNOT gates, so the output register holds x. Then pick any position j where s has a 1, here the lowest one, j = 1. Add a second layer of CNOT gates, controlled by input qubit j, that XOR the string s into the output register. The function computed is f(x) = x ⊕ (x_j · s): when bit j of x is 1, the output gets s XORed in; otherwise it does not."),
        table(
          ["Input x", "f(x) = x ⊕ (x₁ · 110)"],
          [
            ["000", "000"],
            ["001", "001"],
            ["010", "100"],
            ["011", "101"],
            ["100", "100"],
            ["101", "101"],
            ["110", "000"],
            ["111", "001"],
          ],
          "The oracle function used in my simulation. Each output appears exactly twice, and the pairs are {000, 110}, {001, 111}, {010, 100}, {011, 101}: the pairs differ by 110, as required."
        ),
        p("Check one pair by hand. Inputs 010 and 100 differ by 110, since 010 ⊕ 100 = 110. Both give output 100. Inputs 011 and 101 also differ by 110 and both give 101. Good."),
        h3("The measurement outcomes"),
        p("Following the argument above, each run should return a string y with y·s = 0, where s = 110 and the dot product multiplies matching positions. For y = y₂y₁y₀, y·s = y₂·1 + y₁·1 + y₀·0 = y₂ + y₁ modulo 2. So y·s = 0 exactly when y₂ = y₁. The strings satisfying this are 000, 001, 110 and 111. I ran the full circuit on the simulator and got exactly these four, each with probability 0.25, and probability 0 for the other four strings."),
        table(
          ["y", "y·s mod 2", "Probability in one run"],
          [
            ["000", "0", "0.25"],
            ["001", "0", "0.25"],
            ["010", "1", "0"],
            ["011", "1", "0"],
            ["100", "1", "0"],
            ["101", "1", "0"],
            ["110", "0", "0.25"],
            ["111", "0", "0.25"],
          ],
          "Measured distribution from my simulation of the six-qubit circuit. Qiskit’s printed order puts qubit 0 on the right, and the strings above use that same order."
        ),
        h3("Solving for s"),
        p("Suppose two runs return y = 001 and y = 111. Each gives an equation:"),
        ul(
          "y = 001 gives s₀ = 0 (only the last bit of y is 1).",
          "y = 111 gives s₂ + s₁ + s₀ = 0, which with s₀ = 0 becomes s₂ = s₁.",
        ),
        p("The unknown s has three bits. The two equations leave only s = 000 or s = 110 as possibilities (the choice s₂ = s₁ = 0 or s₂ = s₁ = 1, with s₀ = 0). The promise says s is not zero, so s = 110. Two independent samples were enough, which is n − 1 = 2."),
        p("Now suppose the first two runs happened to return 000 and 110. The string 000 gives the equation 0 = 0, which tells us nothing, because the zero string satisfies every equation. So after those two runs we know only s₂ + s₁ = 0 from 110, and s still has several possibilities: 110 and 001 and 111 would all satisfy it, since 001 has s₂ + s₁ = 0. We need another sample. This is why the number of runs is not fixed in advance."),
        h3("Two small circuits to run"),
        p("Six qubits are more than the widget holds, so here is the same construction with n = 2: input qubits q0 and q1, output qubits q2 and q3. For s = 11 the copy layer is CX(q0→q2) and CX(q1→q3); the lowest 1 in s is bit 0, so the mask layer is CX(q0→q2) and CX(q0→q3). The two CX(q0→q2) gates cancel, which is fine: the oracle computes f(00) = 00, f(01) = 10, f(10) = 10, f(11) = 00, and the pairs {00, 11} and {01, 10} differ by 11."),
        circuit({
          title: "Simon’s circuit with n = 2 and s = 11",
          n: 4,
          cols: [[g.H(0), g.H(1)], [g.CX(0, 2)], [g.CX(1, 3)], [g.CX(0, 2)], [g.CX(0, 3)], [g.H(0), g.H(1)]],
          measure: [0, 1],
          shots: 1024,
          predict: "Only the input qubits q0 and q1 are measured, printed with q0 on the right. The allowed outputs satisfy y·11 = y₁ + y₀ = 0 mod 2. Which strings appear, and how often?",
          explain: "Only 00 and 11 appear, each with exact probability 0.5 in my NumPy simulation, so about 512 shots each. The strings 01 and 10 have probability 0 because they have odd overlap with s = 11. A single non-zero sample, 11, already gives the one equation s₁ + s₀ = 0 that n − 1 = 1 requires, and with s ≠ 0 that forces s = 11. QuantumAtlas simulation.",
        }),
        circuit({
          title: "Simon’s circuit with n = 2 and s = 10",
          n: 4,
          cols: [[g.H(0), g.H(1)], [g.CX(0, 2)], [g.CX(1, 3)], [g.CX(1, 3)], [g.H(0), g.H(1)]],
          measure: [0, 1],
          shots: 1024,
          predict: "Now the lowest 1 in s = 10 is bit 1, so the mask layer is a single CX(q1→q3), which cancels the copy into q3. The output register then holds (0, x₀). Which input strings can be measured?",
          explain: "Only 00 and 01 appear, each with exact probability 0.5. Both have y₁ = 0, which is the condition y·10 = y₁ = 0. The sample 01 gives the equation s₀ = 0, and with s ≠ 0 that leaves s = 10. Compare the first widget: changing s changed which half of the strings can appear. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "counting",
      heading: "How many runs do you need?",
      blocks: [
        p("Each run returns a string uniformly at random from the 2ⁿ⁻¹ strings with y·s = 0. These strings form a subspace of dimension n − 1 over the two-element field, the set of bit strings with XOR as addition. To pin down s, we need n − 1 independent strings, meaning a set none of which is the XOR of others. The question is how many random draws it takes to collect n − 1 independent ones."),
        p("There is an exact answer. Suppose you already have k independent strings. They span 2ᵏ strings out of the 2ⁿ⁻¹ available, so a new random draw is useless with probability 2ᵏ/2ⁿ⁻¹. The chance of a useful draw is 1 − 2^(k − (n − 1)). The expected number of draws is the sum of the reciprocals of these probabilities, for k from 0 to n − 2."),
        math([
          "expected draws  =  Σ  for k = 0 … n−2  of   1 / ( 1 − 2^(k − (n−1)) )",
        ], "Expected number of runs needed to collect n − 1 independent strings. The first draw is always useful when it is non-zero; the later ones are slightly less likely to help."),
        table(
          ["n", "Exact expected runs", "Monte Carlo (20,000 trials)"],
          [
            ["2", "2.0", "2.0079"],
            ["3", "3.3333", "3.3332"],
            ["4", "4.4762", "4.4641"],
            ["5", "5.5429", "5.5377"],
            ["8", "8.5989", "8.5986"],
            ["10", "10.6047", "10.6075"],
            ["20", "20.6067", "20.5800"],
            ["30", "30.6067", "30.5928"],
          ],
          "Expected number of runs of the quantum circuit. The exact column is from the formula; the Monte Carlo column is my own simulation, which picks a random non-zero s, draws random strings with y·s = 0, and counts draws until n − 1 are independent. The two agree to within 0.03 everywhere, consistent with sampling error (a 60,000-trial rerun for n = 20 gave 20.598)."),
        p("The pattern is neat. For large n the expected number of runs settles to about n − 1 + 1.6067, that is, about n + 0.6. The constant is the sum of 1/(2ʲ − 1) over j = 1, 2, 3, …, which I evaluated as 1.60670, and it appears because the k-th term of the formula exceeds 1 by 1/(2^(n−1−k) − 1). You need roughly one run per bit of s, plus a little extra for the draws that happen to be dependent. The exponential classical count of 2ⁿ⁻¹ + 1 has been replaced by a count that grows linearly in n."),
        h3("The probability of success after a fixed number of runs"),
        p("In practice you often fix the number of runs in advance. The probability that k random strings span the whole (n − 1)-dimensional space has a similarly neat form. For k = n − 1, the product of (1 − 2^(−j)) for j = 1 to n − 1, which tends to about 0.2888 as n grows. I computed the exact values with a small Markov-chain calculation:"),
        table(
          ["n", "k = n − 1", "k = n", "k = n + 1", "k = n + 2", "k = n + 5", "k = n + 10"],
          [
            ["3", "0.375", "0.6562", "0.8203", "0.9082", "0.9883", "0.9996"],
            ["4", "0.3281", "0.6152", "0.7947", "0.894", "0.9864", "0.9996"],
            ["8", "0.2911", "0.5798", "0.7716", "0.881", "0.9846", "0.9995"],
            ["10", "0.2894", "0.5781", "0.7705", "0.8803", "0.9845", "0.9995"],
            ["20", "0.2888", "0.5776", "0.7701", "0.8801", "0.9845", "0.9995"],
          ],
          "Probability that k runs give enough independent strings to determine s, from my exact calculation. Beyond n + 10 runs the failure probability is below 0.05% for every n shown."),
        p("IBM’s course page takes the practical route: run the circuit n + r times and compute the null space of the resulting matrix mod 2. It states that the chance of success is at least 1 − 2^(−r), so r = 10 gives at least 1 − 1/1,024 = 0.99902. My exact values in the last column, 0.9995 to 0.9996, sit just above that bound. Two practical lessons come out. First, running exactly n − 1 times succeeds less than a third of the time for large n; you should plan on about n + 10 runs to be 99.9% sure. Second, the required number of extra runs does not grow with n. Whether you are finding a 10-bit secret or a 1,000-bit secret, ten extra runs give the same confidence. In total the quantum algorithm uses on the order of n queries to the oracle."),
      ],
    },
    {
      id: "algebra",
      heading: "The classical half: solving equations over GF(2)",
      blocks: [
        p("The quantum computer produces strings. A classical computer finishes the job. After collecting several strings y₁, y₂, … you have a system of equations y_k · s = 0 (mod 2), and you want the non-zero solution s. This is ordinary Gaussian elimination, with one simplification: the only numbers are 0 and 1, and adding means XOR."),
        p("Here is a 4-bit example you can check by hand. Let the secret be s = 1011, so the bits are s₃ = 1, s₂ = 0, s₁ = 1, s₀ = 1. A string y is a possible output exactly when y₃s₃ + y₂s₂ + y₁s₁ + y₀s₀ is even. Since s₂ = 0, this reduces to y₃ + y₁ + y₀ being even, and the bit y₂ is free."),
        example(
          "Solving a 4-bit case",
          "Three runs return y = 0100, y = 1010 and y = 0011. Check that each is valid: for 0100 the sum y₃ + y₁ + y₀ is 0; for 1010 it is 1 + 1 + 0 = 2, which is even; for 0011 it is 0 + 1 + 1 = 2, which is even.",
          "The string 0100 gives the equation s₂ = 0, since only bit 2 of y is 1.",
          "The string 1010 gives s₃ + s₁ = 0, so s₃ = s₁.",
          "The string 0011 gives s₁ + s₀ = 0, so s₁ = s₀.",
          "Together: s₃ = s₁ = s₀ and s₂ = 0. The secret is non-zero, so all three equal bits must be 1, which gives s = 1011."
        ),
        p("The three equations were independent, which is exactly n − 1 = 3 for n = 4. If one of the runs had returned 0000, or a repeat of an earlier string, it would have added nothing, and a further run would have been needed."),
        h3("The cost of the classical part"),
        p("Gaussian elimination on about n equations with n unknowns needs at most about n row operations for each of n pivots, each an XOR of two n-bit strings, so on the order of n³ bit operations, and far fewer word operations when n bits fit in a machine word. That is polynomial in n, trivial compared with the exponential query count. Simon’s Theorem 3.2 states the total the same way: an expected O(n) repetitions, zero error, and expected running time O(n T_f(n) + G(n)), where T_f(n) is the time to compute f and G(n) the time to solve an n × n linear system over Z₂."),
        math([
          "def solve_simon(samples, n):",
          "    # samples: list of ints y with y . s = 0 (mod 2)",
          "    # Gaussian elimination over GF(2): keep a reduced basis",
          "    basis = {}                       # pivot bit -> row",
          "    for y in samples:",
          "        for bit in range(n - 1, -1, -1):",
          "            if not (y >> bit) & 1: continue",
          "            if bit in basis: y ^= basis[bit]",
          "            else: basis[bit] = y; break",
          "    # the free variable gives s; try all strings consistent with the basis",
          "    cands = [s for s in range(1, 2**n)",
          "             if all(bin(r & s).count('1') % 2 == 0 for r in basis.values())]",
          "    return cands  # a single candidate once n-1 independent samples are in",
        ], "A small classical post-processing routine in Python, using the bitwise operators ^, & and >> as the Python documentation defines them. I ran this exact listing: for the samples 001 and 111 with n = 3 it returns [110]; for 000 and 110 it returns 001, 110 and 111; and for 0100, 1010 and 0011 with n = 4 it returns [1011]. The brute-force candidate list suits only small n; for large n you would solve the linear system directly."),
        p("The routine keeps a basis of the strings seen so far, discarding any sample that is a combination of earlier ones. When the basis has n − 1 rows, exactly one non-zero s is orthogonal to all of them."),
      ],
    },
    {
      id: "shor",
      heading: "From Simon to Shor",
      blocks: [
        p("Simon’s problem looks like a curiosity, but it has the same shape as factoring. Simon’s function has a hidden period under XOR: f(x) = f(x ⊕ s). The function in Shor’s algorithm, f(x) = aˣ mod N, has a hidden period under ordinary addition: f(x) = f(x + r), where r is the order of a modulo N. In both cases, the quantum computer puts the input in superposition, evaluates the function, and applies a Fourier-type transform that turns the hidden period into measurable peaks. The Hadamard transform is the Fourier transform over the group of bit strings with XOR; the quantum Fourier transform is the Fourier transform over the integers modulo 2ᵗ."),
        p("In both algorithms a classical post-processing step finishes the job. In Simon’s case it is solving linear equations over GF(2); in Shor’s case it is the continued-fraction expansion plus a greatest-common-divisor calculation. The previous lessons on this site (the Fourier transform, phase estimation and Shor’s algorithm) follow the same pattern. Simon’s own abstract notes that Shor drew on this work, and IBM’s course page says the technique inspired Shor’s factoring algorithm. Cleve, Ekert, Macchiavello and Mosca’s 1997 abstract makes a broader point: quantum algorithms can be viewed as multi-particle interference that reinforces correct outcomes and cancels wrong ones, and the algorithms they review turn out to be instances of phase estimation. The hidden subgroup problem lesson makes the shared structure precise: Simon’s problem and period finding are the same problem on two different groups."),
        table(
          ["Feature", "Simon’s algorithm", "Shor’s algorithm (order finding)"],
          [
            ["Hidden structure", "f(x) = f(x ⊕ s)", "f(x) = f(x + r)"],
            ["Group", "Bit strings under XOR", "Integers modulo 2ᵗ under addition"],
            ["Transform", "Hadamard on every qubit", "Quantum Fourier transform"],
            ["Outcome of one run", "Random y with y·s = 0", "Random multiple of 2ᵗ/r, roughly"],
            ["Classical finish", "Linear algebra over GF(2)", "Continued fractions and gcd"],
            ["Where the black box comes from", "Assumed oracle", "Modular exponentiation, which is computable"],
          ],
          "Side-by-side comparison. Shor’s algorithm is not a literal special case of Simon’s, but it follows the same plan."
        ),
        p("The last row is where the two diverge in an important way. Simon’s function is an oracle: the speed-up is measured in queries, and nobody has a useful, naturally occurring function that satisfies Simon’s promise. In Shor’s algorithm the function is explicit and efficiently computable, so the speed-up is for a real task, factoring, which Shor’s abstract describes as believed to be hard on a classical computer. That is why Shor’s algorithm matters in practice and Simon’s does not, with one exception covered in the misunderstandings below: some cryptographic constructions turn out to contain Simon’s promise."),
        callout("A fair comparison", "A query advantage does not by itself imply a running-time advantage on real data. For Simon’s problem the advantage is exponential in queries. Simon’s Theorem 3.2 turns it into a running-time statement only relative to the cost T_f(n) of computing f: the quantum algorithm is polynomial-time whenever f is."),
      ],
    },
    {
      id: "qiskit",
      heading: "A Qiskit outline",
      blocks: [
        p("The listing below builds the Simon circuit for a chosen secret s, using the CNOT-based oracle described earlier. It was not run, because Qiskit was not installed in my environment, so treat it as a careful draft and test it on your own machine. The calls follow the signatures on Qiskit’s QuantumCircuit API page: QuantumCircuit(4, 3) makes 4 qubits and 3 classical bits, cx takes the control first and the target second, and measure accepts a range of qubits. My simulation with the same gates gave the four outcomes 000, 001, 110 and 111 with probability 0.25 each, for s = 110."),
        math([
          "from qiskit import QuantumCircuit",
          "",
          "def simon_circuit(s: str):",
          "    n = len(s)                       # s like '110'; s[0] is the leftmost bit",
          "    bits = [int(b) for b in reversed(s)]   # bits[i] = bit i, qubit 0 = rightmost",
          "    qc = QuantumCircuit(2 * n, n)",
          "    qc.h(range(n))                   # superposition of all inputs",
          "    for i in range(n):               # copy x into the output register",
          "        qc.cx(i, n + i)",
          "    j = min(i for i in range(n) if bits[i] == 1)",
          "    for i in range(n):               # add s when bit j of x is 1",
          "        if bits[i] == 1:",
          "            qc.cx(j, n + i)",
          "    qc.h(range(n))                   # second Hadamard layer",
          "    qc.measure(range(n), range(n))   # read the input register only",
          "    return qc",
        ], "Simon’s circuit for a secret given as a string. Not run. Qiskit’s bit-ordering guide states that bit 0 is the rightmost bit of a printed string, so the code reverses the secret."),
        p("When you run this with s = '110', you should see only the strings 000, 001, 110 and 111, each about a quarter of the time. If you see others, the most common cause is the bit-order reversal: check which position is j. Then collect the printed strings, ignore any repeats, and solve the equations with the routine above."),
      ],
    },
    {
      id: "pitfalls",
      heading: "Common misunderstandings",
      blocks: [
        ul(
          "“Simon’s algorithm finds s in one run.” It does not. Each run gives one equation, and you need about n of them.",
          "“The quantum computer evaluates f on all inputs and reads out the answer.” The oracle is called once per run, and the individual outputs are never read. What you read is a string that satisfies an equation about s.",
          "“Any random y is useful.” The string y = 00…0 always satisfies y·s = 0 but carries no information, and some random strings repeat or depend on earlier ones.",
          "“The speed-up applies to real functions.” It applies to functions with Simon’s promise. The promise is strong, and a real problem would have to have it.",
          "“Simon’s algorithm breaks encryption.” It does not by itself. Kaplan, Leurent, Leverrier and Naya-Plasencia showed that several widely used authentication modes, among them CBC-MAC, PMAC, GMAC, GCM and OCB, contain Simon’s hidden-period structure and are completely broken by O(n) quantum queries, but only in a model where the attacker can query the cipher on superpositions of inputs. Their abstract contrasts this with the Ω(2^(n/2)) queries of classical collision finding.",
          "Mixing up the bit order. In Qiskit the printed string has qubit 0 on the right. That is a presentation issue, not an error in the algorithm."
        ),
      ],
    },
    {
      id: "faq",
      heading: "Frequently asked questions",
      blocks: [
        h3("Why does the output register need to be measured?"),
        p("Measuring the output collapses the input register to a partner pair. If you skip the measurement the statistics for the input register after the final Hadamards come out the same, because nothing acts on the output register afterwards. My simulation confirms it: the n = 3 circuit without the output measurement gives 000, 001, 110 and 111 with probability 0.25 each. IBM’s course page computes the distribution of y without discussing the output register’s measurement at all."),
        h3("What if s = 000?"),
        p("Then f is one-to-one rather than two-to-one, and the measured strings y are uniform over all 2ⁿ strings. You would see no equation that rules anything out. In the versions of Simon and of IBM’s page, s = 000 is allowed and the task includes deciding which case holds. The null-space method handles it: with n + 10 uniformly random strings the matrix almost always has full rank, its null space contains only 000, and you conclude that f is one-to-one; when s ≠ 0 the null space is {000, s}."),
        h3("How is this different from Deutsch–Jozsa?"),
        p("Deutsch–Jozsa needs one quantum query where a deterministic classical algorithm needs up to 2ⁿ⁻¹ + 1, but a randomised classical algorithm does well with a handful of queries. I computed how often a balanced function fools k distinct random queries into seeing all-equal outputs: 2·C(512, k)/C(1024, k) for n = 10, which is 0.0019 for k = 10 and 1.6 × 10⁻⁶ for k = 20. Simon’s problem, by contrast, defeats randomised classical algorithms too, which is the distinction Simon’s introduction draws. The Deutsch–Jozsa lesson works through the randomised case in detail."),
        h3("Can I run this on real hardware?"),
        p("For tiny n, yes in principle. The circuit needs two registers of n qubits and about 2n CNOT gates plus Hadamards. On noisy devices, errors will produce strings that violate y·s = 0, and the classical solver will then give inconsistent equations, so you need a way to handle noise. Simon’s Section 3.1 describes a bounded-error variant that uses n/ε repetitions. This lesson does not test the circuit on hardware."),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          ["For n = 4 and s = 0110, which of 0010, 0001, 0110, 1001, 1111 can appear as an output y?", "Only bits 2 and 1 of s are 1, so y·s = y₂ + y₁ mod 2. 0010: 0 + 1 = 1, odd, so it cannot appear. 0001: 0, valid. 0110: 1 + 1 = 0, valid. 1001: 0, valid. 1111: 1 + 1 = 0, valid. Four of the five can appear."],
          ["How many different strings can appear as an output y for general n and s ≠ 0?", "2ⁿ⁻¹, since exactly half of all strings have even overlap with s."],
          ["Why do two runs giving the same y not help?", "The second equation is identical to the first, so it adds no new information. You need independent strings."],
          ["For n = 10, about how many runs do you expect to need?", "About 10.6, from the exact formula in the table (10.6047)."],
          ["What is the classical worst-case query count for n = 20?", "2¹⁹ + 1 = 524,289."],
          ["Why does the unknown starting point x₀ not matter in the final measurement?", "It contributes only the overall sign (−1)^(x₀·y) to each amplitude, and signs disappear when you square to get probabilities."],
          ["In the n = 2, s = 10 widget, why can 10 and 11 never be measured?", "Both have y₁ = 1, so y·s = y₁ = 1, odd. Their two amplitudes cancel exactly, leaving probability 0; only 00 and 01 survive, with probability 0.5 each."],
          ["IBM’s page says n + r runs succeed with probability at least 1 − 2^(−r). How many runs guarantee at least 99.99% for n = 30?", "Need 2^(−r) ≤ 0.0001, so 2^r ≥ 10,000 and r = 14 (2¹⁴ = 16,384). That is 44 runs. The extra runs needed do not depend on n."],
          ["A randomised classical algorithm queries distinct random inputs for n = 20. Roughly how many queries give a 50% chance of finding a partner pair, and how does that compare with the quantum expectation?", "1,206 queries by my calculation, against about 20.6 expected quantum runs, roughly 59 times fewer. At n = 40 the classical figure grows about 1,024-fold while the quantum one grows by 20."],
          ["Your samples for n = 3 are 000 and 110. Which candidates remain, and what single extra sample would settle it?", "The routine returns 001, 110 and 111. Either 001 or 111 settles it. Each has odd overlap with the candidates 001 and 111, which eliminates them, and even overlap with 110, which survives."],
        ),
      ],
    },
    {
      id: "summary",
      heading: "Summary",
      blocks: [
        ul(
          "Simon’s problem: find a hidden non-zero mask s such that f(x) = f(y) exactly when y = x ⊕ s.",
          "Classically, the worst case is 2ⁿ⁻¹ + 1 queries, and even randomised algorithms need exponentially many: IBM’s page gives failure probability at least 1/2 below 2^(n/2 − 1) − 1 queries, and Simon’s Theorem 3.3 gives a 2^(n/4) bound.",
          "The quantum circuit uses Hadamards, one oracle call and Hadamards again, and returns a random y with y·s = 0.",
          "About n runs give n − 1 independent equations; the expected count is about n + 0.6 for large n, and n + 10 runs succeed with probability above 99.9% in my tables.",
          "A classical solver over GF(2) finishes the job in polynomial time.",
          "The same plan, with a different group and a different transform, becomes Shor’s algorithm; in a superposition-query model it also breaks some symmetric authentication modes (Kaplan and colleagues)."
        ),
      ],
    },
  ],
  refs: [
    { title: "On the Power of Quantum Computation", url: "https://doi.org/10.1137/S0097539796298637", publisher: "D. R. Simon, SIAM Journal on Computing 26(5), 1474–1483 (1997); preliminary version FOCS 1994", note: "Opened 19 December 2026 (full text of the article, read from a copy on a University of Miami course page; the link goes to the publisher’s DOI record). Checked the abstract (exponential separation for distinguishing two classes of functions; Shor drew on this work), Section 1 (contrast with Deutsch–Jozsa and with Berthiaume–Brassard problems solvable by probabilistic machines with exponentially small error), Definition 3.1 (one-to-one or XOR mask s, decide and find s), Theorem 3.2 (expected O(n) repetitions, zero error, time O(n T_f(n) + G(n))), the bounded-error variant with n/ε repetitions, and Theorem 3.3 (at most 2^(n/4) queries gives success probability at most 1/2 + 2^(−n/2))." },
    { title: "Fundamentals of quantum algorithms: Simon's algorithm", url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm", publisher: "IBM Quantum Learning, John Watrous", note: "Opened 19 December 2026. Checked the promise with s = 0ⁿ allowed (one-to-one case); outcome probabilities 1/2ⁿ⁻¹ on strings with y·s = 0 and 0 otherwise; n + r runs and Gaussian elimination mod 2 succeeding with probability at least 1 − 2^(−r), above 99.9% for r = 10; the lower bound that fewer than 2^(n/2 − 1) − 1 queries fail with probability at least 1/2; the remark that the intuitive argument is not a formal proof; and that the technique inspired Shor’s factoring algorithm." },
    { title: "Quantum Algorithms Revisited", url: "https://arxiv.org/abs/quant-ph/9708016", publisher: "R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, arXiv:quant-ph/9708016 (1997)", note: "Opened 19 December 2026 (abstract page). Checked the view of quantum algorithms as multi-particle interference that reinforces correct outcomes and cancels wrong ones, and that the reviewed algorithms are instances of phase estimation." },
    { title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer", url: "https://arxiv.org/abs/quant-ph/9508027", publisher: "P. W. Shor, arXiv:quant-ph/9508027 (1995)", note: "Opened 19 December 2026 (abstract page). Checked: factoring and discrete logarithms are described as believed hard on a classical computer, and the quantum algorithms run in a number of steps polynomial in the input size." },
    { title: "Breaking Symmetric Cryptosystems using Quantum Period Finding", url: "https://arxiv.org/pdf/1602.05973", publisher: "M. Kaplan, G. Leurent, A. Leverrier, M. Naya-Plasencia, arXiv:1602.05973 (2016)", note: "Opened 19 December 2026 (full-text PDF, abstract). Checked: Simon’s algorithm finds collisions with hidden periodicity in O(n) quantum queries against Ω(2^(n/2)) classically; CBC-MAC, PMAC, GMAC, GCM and OCB are completely broken in the superposition-query model." },
    { title: "QuantumCircuit (Qiskit API reference)", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.circuit.QuantumCircuit", publisher: "IBM Quantum documentation", note: "Opened 19 December 2026. Checked the example QuantumCircuit(4, 3) for 4 qubits and 3 classical bits, h(qubit), cx(control_qubit, target_qubit) and measure(qubit, cbit) accepting ranges or sequences." },
    { title: "Bit ordering in the Qiskit SDK", url: "https://quantum.cloud.ibm.com/docs/en/guides/bit-ordering", publisher: "IBM Quantum documentation", note: "Opened 19 December 2026. Checked that Qiskit uses little-endian ordering by default and that bit 0 is the rightmost bit of a printed string, with the qc.x(1) example giving the count '10'." },
    { title: "Built-in Types: Bitwise operations on integer types", url: "https://docs.python.org/3/library/stdtypes.html#bitwise-operations-on-integer-types", publisher: "Python documentation", note: "Opened 19 December 2026. Checked that x ^ y is bitwise exclusive or, x & y bitwise and, and x >> n a right shift by n bits, the operations used in the post-processing listing." },
  ],
};
