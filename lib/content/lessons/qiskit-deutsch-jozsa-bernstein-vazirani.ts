import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const qiskitDjBvLesson: Lesson = {
  slug: "qiskit-deutsch-jozsa-bernstein-vazirani",
  level: 6,
  levelTitle: "Practitioner’s Corner",
  title: "Deutsch–Jozsa and Bernstein–Vazirani in Qiskit",
  seoTitle: "Deutsch–Jozsa and Bernstein–Vazirani Algorithms in Qiskit: Phase Kickback, Oracles, Code and Exact Results",
  description:
    "Build the two classic ‘one query’ algorithms in Qiskit: Deutsch–Jozsa (constant or balanced?) and Bernstein–Vazirani (find a hidden bitstring), with oracles made from CNOT gates, the phase-kickback trick explained, exact results for every example, and an honest account of how big the speed-up really is.",
  intro: [
    "Two of the earliest quantum algorithms answer a question with a single call to a black-box function, where a classical computer would need many. Deutsch–Jozsa tells you whether a function is constant or balanced. Bernstein–Vazirani finds a hidden bitstring. Both are tiny enough to build in a few lines of Qiskit, and both teach one idea that returns in nearly every later algorithm: phase kickback.",
    "They are also easy to over-sell. The speed-ups are real but come with strong conditions, and neither solves a problem anyone needs solved. This lesson shows the circuits, gives every result computed exactly, and says plainly what the comparison with classical computing does and does not mean.",
    "As in the other Qiskit lessons here, I could not run Qiskit in my environment. The code is written from the documented behaviour of the library, and every output is from my own NumPy simulation of the same gates, with Qiskit’s bit ordering (qubit 0 is the rightmost character of a result string). Run it yourself and compare.",
  ],
  youWillLearn: [
    "What phase kickback is and why a qubit in the state |−⟩ turns a function call into a sign flip.",
    "How to build oracles for XOR-type functions from CNOT gates.",
    "How Bernstein–Vazirani reads out a hidden bitstring in one query.",
    "How Deutsch–Jozsa separates constant from balanced functions, and what happens if the promise is broken.",
    "How many queries a classical computer needs for the same tasks.",
    "How to read the results from a Sampler in Qiskit’s bit order.",
  ],
  prerequisites: [
    { slug: "your-first-qiskit-circuit", title: "Your First Qiskit Circuit" },
    { slug: "quantum-algorithms", title: "Quantum Algorithms" },
  ],
  next: [
    { slug: "qiskit-grovers-algorithm", title: "Grover’s Algorithm in Qiskit" },
    { slug: "qiskit-quantum-fourier-transform", title: "The Quantum Fourier Transform in Qiskit" },
    { slug: "quantum-algorithm-design-patterns", title: "Quantum Algorithm Design Patterns" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened IBM’s Sampler guide for the pattern of building a circuit, running a Sampler and reading results from a named classical register. The first Qiskit lesson on this site relied on the Qiskit documentation on bit ordering and on primitive outputs. I could not run Qiskit here, so none of the code was executed; every printed result is from my own NumPy simulation of the same gates using Qiskit’s bit ordering. The two algorithms are standard textbook results, which I verified by that simulation rather than by quoting a source. Package versions change, so check your own.",
  sections: [
    {
      id: "kickback",
      heading: "The one trick: phase kickback",
      blocks: [
        p("Both algorithms rely on the same move. A function f takes an n-bit input x and returns one bit. A quantum oracle for f acts on the n input qubits plus one extra ancilla qubit y, and it computes y XOR f(x) in the ancilla. If the ancilla starts in the state |−⟩ = (|0⟩ − |1⟩)/√2, something neat happens: instead of changing the ancilla, the oracle multiplies the input by a sign."),
        math([
          "oracle:  |x⟩|y⟩  →  |x⟩|y ⊕ f(x)⟩",
          "ancilla in |−⟩ = (|0⟩ − |1⟩)/√2:",
          "|x⟩|−⟩  →  (−1)^f(x) |x⟩|−⟩",
        ], "Phase kickback. The answer f(x) ends up as a sign on the input, and the ancilla is unchanged."),
        example(
          "Why the sign appears",
          "Take f(x) = 0. The oracle leaves y alone, so |x⟩|−⟩ is unchanged. The sign is (−1)⁰ = +1.",
          "Take f(x) = 1. The oracle flips y: |0⟩ becomes |1⟩ and |1⟩ becomes |0⟩. So (|0⟩ − |1⟩)/√2 becomes (|1⟩ − |0⟩)/√2, which is −|−⟩.",
          "That minus sign belongs to the whole joint state, so it can be written in front of |x⟩. The ancilla is back in |−⟩ and plays no further part."
        ),
        p("Now put the inputs into an equal superposition of all 2ⁿ values. The oracle gives each term its own sign (−1)^f(x), all in a single call. What remains is to turn that pattern of signs into something we can read out, and that is the job of a second layer of Hadamard gates."),
        callout("In Qiskit terms", "To get the ancilla into |−⟩ you apply X then H to a qubit that starts in |0⟩: X makes it |1⟩, and H makes |1⟩ into |−⟩. After the algorithm you can undo this, or simply not measure the ancilla."),
      ],
    },
    {
      id: "bv",
      heading: "Bernstein–Vazirani: find the hidden bitstring",
      blocks: [
        p("A hidden n-bit string s is built into a function f(x) = s · x (the dot product, taken modulo 2). You may call f on any input and get one bit back. The task is to find s. Classically you need n calls: ask for each unit vector, and the answers are the bits of s. The quantum circuit needs one."),
        h3("The circuit"),
        math([
          "from qiskit import QuantumCircuit",
          "from qiskit.primitives import StatevectorSampler",
          "",
          "def bernstein_vazirani(s):",
          "    n = len(s)",
          "    qc = QuantumCircuit(n + 1, n)       # n input qubits, 1 ancilla, n classical bits",
          "    qc.x(n)                             # ancilla -> |1>",
          "    qc.h(range(n + 1))                  # inputs -> |+>, ancilla -> |->",
          "    # oracle for f(x) = s . x : a CNOT from each qubit where s has a 1",
          "    for i, bit in enumerate(reversed(s)):",
          "        if bit == '1':",
          "            qc.cx(i, n)",
          "    qc.h(range(n))                      # second layer of Hadamards",
          "    qc.measure(range(n), range(n))      # read the n input qubits",
          "    return qc",
          "",
          "qc = bernstein_vazirani('101')",
          "counts = StatevectorSampler().run([(qc, None, 1024)]).result()[0].data.c.get_counts()",
          "print(counts)        # expected: {'101': 1024}",
        ], "Bernstein–Vazirani for a hidden string. Not run in Qiskit here. The register is called c because we created the circuit with an integer number of classical bits; check the name in your version."),
        p("The oracle is just a few CNOT gates. A CNOT from qubit i to the ancilla flips the ancilla when qubit i is 1, so after the CNOTs the ancilla holds the XOR of the input bits where s has a 1. That is s · x modulo 2, exactly the function we want. The reversed(s) in the loop is there because Qiskit’s qubit 0 is the rightmost character of a string."),
        h3("Why it reads out s"),
        p("After the first Hadamards and the oracle, the input register holds an equal superposition with signs (−1)^(s·x) on each term. The second layer of Hadamards turns exactly that sign pattern into the single basis state |s⟩. So the measurement returns s with certainty. I checked this by simulation for many strings."),
        table(
          ["Hidden string s", "Measured result (exact simulation)", "Probability"],
          [
            ["101", "101", "1.0"],
            ["110", "110", "1.0"],
            ["011", "011", "1.0"],
            ["111", "111", "1.0"],
            ["000", "000", "1.0"],
            ["10110", "10110", "1.0"],
          ],
          "My NumPy simulation of the circuit above. In every case the output equals the hidden string with probability 1 and no other string appears."
        ),
        callout("The case s = 000", "If s is all zeros the function is always 0, so no CNOTs are applied and the oracle does nothing. The circuit still returns 000, correctly."),
        p("The classical comparison is exact: to find an n-bit s you need n calls. For n = 3 that is 3 calls against 1, for n = 10 it is 10 against 1, and for n = 20 it is 20 against 1. This is a modest advantage (linear in n), and it holds only when f has exactly the form s · x."),
      ],
    },
    {
      id: "dj",
      heading: "Deutsch–Jozsa: constant or balanced?",
      blocks: [
        p("Now a different question. You are told a function f on n bits is either constant (the same output for all 2ⁿ inputs) or balanced (0 for exactly half of the inputs and 1 for the other half). You are promised it is one or the other. Which?"),
        p("Classically, in the worst case you must check just over half of the inputs: 2ⁿ⁻¹ + 1 calls. If the first 2ⁿ⁻¹ answers are all equal, one more call tells you whether the function is constant. The quantum circuit uses one call."),
        math([
          "from qiskit import QuantumCircuit",
          "from qiskit.primitives import StatevectorSampler",
          "",
          "def deutsch_jozsa(oracle, n=3):",
          "    qc = QuantumCircuit(n + 1, n)",
          "    qc.x(n)",
          "    qc.h(range(n + 1))",
          "    oracle(qc, n)                       # a function that adds the oracle gates",
          "    qc.h(range(n))",
          "    qc.measure(range(n), range(n))",
          "    return qc",
          "",
          "def constant_zero(qc, n):  pass                 # f(x) = 0",
          "def constant_one(qc, n):   qc.x(n)              # f(x) = 1",
          "def balanced_x0(qc, n):    qc.cx(0, n)          # f(x) = x0",
          "def balanced_x0_x2(qc, n): qc.cx(0, n); qc.cx(2, n)   # f(x) = x0 XOR x2",
          "",
          "for oracle in (constant_zero, constant_one, balanced_x0, balanced_x0_x2):",
          "    qc = deutsch_jozsa(oracle)",
          "    counts = StatevectorSampler().run([(qc, None, 1024)]).result()[0].data.c.get_counts()",
          "    print(oracle.__name__, counts)",
        ], "Deutsch–Jozsa on three input qubits with four example oracles. Not run in Qiskit here."),
        p("The rule for reading the result is simple: if every measured bit is 0, the function is constant. If any bit is 1, it is balanced. The reason is that the amplitude on 000 is the average of (−1)^f(x) over all inputs. For a constant function that average is ±1, so the probability of 000 is 1. For a balanced function the plus and minus signs cancel exactly, so the probability of 000 is 0."),
        table(
          ["Function", "Kind", "Circuit gates in the oracle", "P(000)", "Most likely result"],
          [
            ["f(x) = 0", "constant", "none", "1.0", "000"],
            ["f(x) = 1", "constant", "X on the ancilla", "1.0", "000"],
            ["f(x) = x0", "balanced", "CNOT from qubit 0", "0.0", "001"],
            ["f(x) = x0 XOR x2", "balanced", "CNOTs from qubits 0 and 2", "0.0", "101"],
            ["f(x) = 1 when x < 4", "balanced", "CNOT from qubit 2, then X on the ancilla", "0.0", "100"],
          ],
          "My NumPy simulation, exact. The balanced results are not 000, so the algorithm says ‘balanced’ with certainty. Results are written with qubit 0 on the right."),
        callout("Note the balanced example f(x) = 1 when x < 4", "The inputs below 4 are those with qubit 2 equal to 0, so f is the NOT of x2. That is why the oracle is a CNOT from qubit 2 plus an X on the ancilla, and why the result is 100."),
        h3("What if the promise is broken?"),
        p("The algorithm’s guarantee covers only functions that really are constant or balanced. For anything else it gives a probabilistic hint, not a verdict. Two examples from my simulation:"),
        table(
          ["Function (not constant, not balanced)", "How many inputs give 1", "P(000)", "Can you conclude anything?"],
          [
            ["f(x) = 1 only at x = 0", "1 of 8", "0.5625", "No: the result is 000 about 56% of the time, so it could mislead"],
            ["f(x) = 1 at x = 0, 1, 2", "3 of 8", "0.0625", "No: you would probably see a non-zero string and call it ‘balanced’, wrongly"],
          ],
          "From my simulation. The first value is 0.75² = 0.5625 (worked below). The second is ((5 − 3)/8)² = 0.0625."
        ),
        example(
          "Checking the 0.5625 by hand",
          "f = 1 only at x = 0. Of the eight inputs, one has sign −1 and seven have sign +1.",
          "The amplitude on 000 is the average of the signs: (7 − 1)/8 = 6/8 = 0.75.",
          "The probability is 0.75² = 0.5625, matching the simulation. So a ‘000’ result is common but is not proof of a constant function when the promise fails."
        ),
      ],
    },
    {
      id: "all-functions",
      heading: "Every function on three bits",
      blocks: [
        p("There are 2⁸ = 256 functions from three bits to one bit. Two are constant, and C(8,4) = 70 are balanced. The other 184 are neither. I ran the Deutsch–Jozsa circuit on all 256 in my simulation, and the result depends only on how many inputs give 1. If k inputs give 1, the amplitude on 000 is (8 − 2k)/8, so P(000) = ((8 − 2k)/8)²."),
        table(
          ["Inputs giving 1 (k)", "Number of such functions", "P(000)", "What the promise says"],
          [
            ["0", "1", "1.0000", "constant"],
            ["1", "8", "0.5625", "neither: the promise is broken"],
            ["2", "28", "0.2500", "neither"],
            ["3", "56", "0.0625", "neither"],
            ["4", "70", "0.0000", "balanced"],
            ["5", "56", "0.0625", "neither"],
            ["6", "28", "0.2500", "neither"],
            ["7", "8", "0.5625", "neither"],
            ["8", "1", "1.0000", "constant"],
          ],
          "From my simulation of all 256 functions. The counts are the binomial numbers C(8,k), which add up to 256."),
        p("This table shows exactly why the promise matters. Outside the two promised cases, P(000) takes values strictly between 0 and 1 and tells you nothing definite. It also shows that the algorithm is symmetric: a function and its complement (swap 0 and 1 everywhere) give the same probability."),
        h3("How many of the balanced functions are of the Bernstein–Vazirani form?"),
        p("The functions f(x) = s · x, one for each of the 8 possible s, are the ones Bernstein–Vazirani handles. Seven of them (s not zero) are balanced, and s = 000 is the constant zero. So of the 70 balanced functions, only 7 are of this form, and the other 63 are balanced functions with no hidden string. Deutsch–Jozsa works on all 70, but Bernstein–Vazirani’s promise is narrower. I counted these in my simulation script by listing the dot-product functions."),
      ],
    },
    {
      id: "honest",
      heading: "How big is the speed-up, honestly?",
      blocks: [
        p("The comparison is clean mathematically, but it needs care."),
        table(
          ["n (input bits)", "Classical calls, worst case (2ⁿ⁻¹ + 1)", "Quantum calls", "Classical calls for Bernstein–Vazirani", "Quantum calls"],
          [
            ["3", "5", "1", "3", "1"],
            ["10", "513", "1", "10", "1"],
            ["20", "524,289", "1", "20", "1"],
          ],
          "Computed from the formulas. Deutsch–Jozsa’s classical worst case is exponential in n; Bernstein–Vazirani’s is linear."),
        ul(
          "Deutsch–Jozsa’s advantage over a deterministic classical algorithm is exponential, but a classical computer that is allowed a tiny chance of error does far better. By picking a few random inputs it can decide with very high confidence, so the practical advantage is much smaller than the table suggests. I am stating this from the general theory and did not check it against a source in this session.",
          "Both problems are artificial. They were designed to show a separation between quantum and classical query counts, not to solve a useful task.",
          "The comparison counts calls to the oracle, and ignores the cost of building it. In the real world a function has to be implemented as a circuit, and that circuit takes time.",
          "On a noisy device, the guarantee of a perfect result goes away. The more qubits and gates, the more errors."
        ),
        p("So why teach them? Because they are the smallest clear examples of three ideas used by every later algorithm: phase kickback, interference through Hadamard layers, and the idea that a quantum computer can extract a global property of a function from a single call. Shor’s algorithm and the Quantum Fourier Transform lesson that follows this one use the same ingredients."),
      ],
    },
    {
      id: "pitfalls",
      heading: "Common mistakes",
      blocks: [
        ul(
          "Forgetting to prepare the ancilla in |−⟩. Without the X then H on the ancilla, the oracle does not produce a sign, and the output is not what the theory says.",
          "Reading the output in the wrong order. Qubit 0 is the rightmost character. For the oracle f(x) = x0 the answer is 001, not 100.",
          "Measuring the ancilla and including it in the result string. Measure only the input qubits, as the circuit above does.",
          "Using the wrong register name. A circuit built with QuantumCircuit(n + 1, n) has a classical register named c, whereas measure_all() creates one named meas. Check the name if you get an attribute error.",
          "Applying Deutsch–Jozsa to a function that is neither constant nor balanced and trusting the answer.",
          "Expecting exact results on real hardware. Noise can produce wrong strings even when the function is simple."
        ),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Do these algorithms solve any real problem?"),
        p("No. They are teaching examples that show a gap in query counts. Their value is in the ideas they introduce."),
        h3("Why does Bernstein–Vazirani use the same circuit as Deutsch–Jozsa?"),
        p("Both are an equal superposition, an oracle that writes signs, and a second layer of Hadamards that converts the sign pattern into a readable result. Only the function and how you read the output differ."),
        h3("Why is the second Hadamard layer needed?"),
        p("Without it the signs are invisible, because measuring right after the oracle gives every outcome with equal probability. The second layer makes the signs interfere."),
        h3("Is one oracle call really one step?"),
        p("It is one call to the black box, which may itself be a long circuit. The speed-up is in the number of calls."),
        h3("Can I run these on real IBM hardware?"),
        p("Yes in principle, but the circuits must be transpiled to the device’s gate set, and noise will spoil the exactness. The lesson on moving from simulator to hardware covers the steps."),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["What does the ancilla do in phase kickback, and what state must it start in?", "It lets the oracle’s XOR act as a sign (−1)^f(x) on the input. It must be in |−⟩, made with X then H."],
          ["In Bernstein–Vazirani with s = 110, which qubits need a CNOT to the ancilla?", "Qubits 1 and 2. The string 110 has qubit 2 = 1, qubit 1 = 1, qubit 0 = 0."],
          ["How many oracle calls does a classical computer need to find a 20-bit hidden string by this method?", "20, one per bit."],
          ["For Deutsch–Jozsa with n = 4, what is the classical worst-case number of calls?", "2³ + 1 = 9."],
          ["A function is 1 on exactly 2 of 8 inputs. What does the 000 amplitude equal, and what is P(000)?", "The signed average is (6 − 2)/8 = 0.5, so P(000) = 0.25."],
          ["Why does measuring right after the oracle tell you nothing?", "The oracle changes only signs, which do not change probabilities. The second Hadamard layer turns the signs into probabilities."],
          ["For f(x) = x1 on three input qubits, what result do you expect?", "010. The oracle is a CNOT from qubit 1, so the string has a 1 in position 1 (counting from the right, starting at 0)."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Get started with Sampler", url: "https://quantum.cloud.ibm.com/docs/en/guides/get-started-with-sampler.md", publisher: "IBM Quantum documentation", note: "Opened. Pattern of building a circuit, running a Sampler and reading results from a named classical register. Uses SamplerV2 from qiskit_ibm_runtime and get_bitstrings(); this site’s first Qiskit lesson used StatevectorSampler and get_counts() from other documentation pages." },
    { title: "IBM Quantum documentation", url: "https://quantum.cloud.ibm.com/docs", publisher: "IBM", note: "Opened. Overview of Qiskit guides, tutorials and API references." },
  ],
};
