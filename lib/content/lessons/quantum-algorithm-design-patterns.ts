import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const patternsLesson: Lesson = {
  slug: "quantum-algorithm-design-patterns",
  level: 7,
  levelTitle: "Capstone Topics",
  title: "Quantum Algorithm Design Patterns",
  seoTitle: "Quantum Algorithm Design Patterns: Phase Kickback, Interference, Uncomputation, Amplitude Amplification, Phase Estimation and Variational Methods with Worked Numbers",
  description:
    "The handful of building blocks behind most quantum algorithms, each with a computed example: interference with Deutsch–Jozsa on 3 qubits, phase kickback, compute–copy–uncompute, amplitude amplification and its 1/√a cost, phase estimation with 4 bits, parameter-shift gradients, Trotter error, and a table for choosing a pattern.",
  intro: [
    "Quantum algorithms look like a long list of unrelated tricks: Deutsch–Jozsa, Grover, Shor, VQE. Underneath, they are assembled from a small set of reusable patterns. Once you can recognise the patterns, a new algorithm stops being a surprise and becomes a combination you can read.",
    "This lesson names the main patterns and gives each a small numerical example you can check with a few lines of NumPy. Every number was computed for this page with NumPy 2.5.3, and two listings were run with Qiskit 2.6.3 and Qiskit Aer 0.18.4. It ends with a table that matches problem structure to a pattern.",
    "Each pattern already has its own lesson on this site, and several now have a full Level 7 project. Here the aim is synthesis: what the patterns share, what each one costs, and how to tell which one a problem calls for. Where a project lesson goes deeper, this page gives the short version and points to it.",
  ],
  youWillLearn: [
    "How a Hadamard sandwich turns a hidden property of a function into a measurable probability, with Deutsch–Jozsa as the worked case.",
    "How phase kickback moves a function value into a phase, and why leftover work qubits must be uncomputed.",
    "How amplitude amplification works, why it costs about 1/√a rounds, and why doing too many rounds hurts.",
    "How phase estimation reads out a phase with t bits, how likely each outcome is, and what extra bits buy.",
    "How a variational loop uses parameter-shift gradients, with a one-qubit example.",
    "How fast first- and second-order Trotter errors shrink, measured on a small Hamiltonian.",
    "Which pattern fits which kind of problem, and what each costs in qubits, oracle calls and shots.",
  ],
  prerequisites: [
    { slug: "quantum-algorithms", title: "Quantum Algorithms" },
    { slug: "phase-kickback", title: "Phase Kickback" },
    { slug: "grovers-algorithm", title: "Grover’s Algorithm" },
    { slug: "quantum-phase-estimation", title: "Quantum Phase Estimation" },
  ],
  next: [
    { slug: "project-phase-estimation-from-scratch", title: "Project: Phase Estimation from Scratch" },
    { slug: "project-vqe-for-h2", title: "Project: VQE for H₂" },
    { slug: "judging-quantum-advantage-claims", title: "Judging Quantum Advantage Claims" },
    { slug: "practice-problem-set", title: "Practice Problem Set" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "The explanations, examples and numbers on this page were written and computed for this site (NumPy 2.5.3; the two code listings were run on 22 December 2026 with Qiskit 2.6.3, Qiskit Aer 0.18.4 and NumPy 2.5.3; circuit widgets are QuantumAtlas simulations). Each reference below was opened on 22 December 2026, and its note says what was checked on that page. Where only an arXiv abstract page was opened, only the abstract is relied on. No hardware figures are quoted on this page; any that appear in the linked sources are those authors’ reported values at the date of the source.",
  sections: [
    {
      id: "why",
      heading: "Why patterns",
      blocks: [
        p("A quantum computer cannot read out its whole state. A measurement returns one outcome, so an algorithm must arrange the state so that the outcome you want has a high probability. Nearly every known algorithm does this with the same few moves: prepare a superposition, apply an operation that encodes the problem, and use interference so the useful answer is likely and the others cancel."),
        p("The paper “Quantum Algorithms Revisited” by Cleve, Ekert, Macchiavello and Mosca makes this point directly. Its abstract says quantum computers use interference between computational paths to enhance correct outcomes and suppress wrong ones, that a common pattern appears when computation is viewed as multi-particle interference, and that several existing algorithms are instances of quantum phase estimation. That is the view this lesson follows."),
        table(
          ["Pattern", "What it does", "Where you meet it"],
          [
            ["Superposition + oracle", "Evaluates a function on all inputs at once, in one state", "Deutsch–Jozsa, Grover, Shor"],
            ["Phase kickback", "Moves a function value into a phase on the input register", "Almost every oracle-based algorithm"],
            ["Interference (Hadamard sandwich)", "Makes wanted outcomes add and unwanted ones cancel", "Deutsch–Jozsa, Bernstein–Vazirani"],
            ["Compute–copy–uncompute", "Builds a clean oracle from reversible logic", "Every oracle built from a classical circuit"],
            ["Amplitude amplification", "Boosts the probability of a good outcome", "Grover, quantum counting"],
            ["Phase estimation", "Reads an eigenvalue phase into binary digits", "Shor, energy estimation, counting"],
            ["Fourier sampling", "Reveals hidden periodic structure", "Shor’s period finding"],
            ["Variational loop", "Tunes circuit parameters with a classical optimiser", "VQE, QAOA"],
            ["Hamiltonian simulation", "Implements time evolution of a quantum system", "Chemistry, materials"],
          ],
          "The patterns in this lesson and the algorithms on this site that use them."
        ),
      ],
    },
    {
      id: "oracle",
      heading: "Pattern 1: superposition and an oracle",
      blocks: [
        p("Apply Hadamard gates to n qubits that start in |0…0⟩ and you get an equal superposition of all N = 2ⁿ basis states. A function f(x) is given to the circuit as an oracle, a gate U_f that acts as U_f |x⟩|y⟩ = |x⟩|y ⊕ f(x)⟩. Sending the superposition through it applies f to every input in a single use of the oracle."),
        p("This is where the popular phrase “quantum computers try every answer at once” comes from, and it is misleading. The result is one entangled state holding all the values of f, and a measurement gives only one of them at random. The real work comes in the next patterns, which arrange for the information you want to appear in the measurement statistics."),
        callout("Parallel evaluation is not parallel readout", "After one oracle call the state contains f(x) for all x, but a measurement of the registers returns one x and its f(x). If you stop here and measure, you learn exactly what one random evaluation of f would tell you."),
      ],
    },
    {
      id: "kickback",
      heading: "Pattern 2: phase kickback",
      blocks: [
        p("Phase kickback is the trick that turns an oracle that writes f(x) into a register into one that multiplies the state by (−1)^f(x). Put the output qubit in the state |−⟩ = (|0⟩ − |1⟩)/√2 before the oracle."),
        ol(
          "The oracle maps |x⟩|y⟩ to |x⟩|y ⊕ f(x)⟩.",
          "If f(x) = 0 then |−⟩ is unchanged.",
          "If f(x) = 1 then the oracle swaps the two terms of |−⟩, so it becomes (|1⟩ − |0⟩)/√2 = −|−⟩.",
          "Either way, |x⟩|−⟩ maps to (−1)^f(x) |x⟩|−⟩. The output qubit is left in |−⟩, unentangled, and the information has moved into a phase on the input register."
        ),
        p("The phase-kickback lesson traces this for every one-bit function and for controlled phase gates. A phase is invisible if you measure in the computational basis, which is why this pattern is always followed by interference."),
        math([
          "|x⟩|−⟩  →  (−1)^f(x) |x⟩|−⟩",
          "(1/√N) Σₓ |x⟩|−⟩  →  (1/√N) Σₓ (−1)^f(x) |x⟩|−⟩",
        ], "Phase kickback. The function values now sit in the signs of the amplitudes."),
      ],
    },
    {
      id: "interference",
      heading: "Pattern 3: interference and the Hadamard sandwich",
      blocks: [
        p("After kickback, the input register holds (1/√N) Σ (−1)^f(x) |x⟩. Applying Hadamards to all n qubits again turns this into a state whose amplitude on |0…0⟩ is (1/N) Σ (−1)^f(x), the average of the signs. This H – oracle – H structure is the Hadamard sandwich."),
        p("The amplitude on |0…0⟩ is a plain average, so you can read off what the function does from its probability, which is the square of that average. This is the whole of the Deutsch–Jozsa algorithm."),
        example(
          "Deutsch–Jozsa on 3 qubits (N = 8)",
          "The problem is promised to be one of two kinds: f is constant, or f is balanced (equal to 1 on exactly half of the inputs). The IBM Quantum Learning course page on the algorithm states that a deterministic classical algorithm needs 2ⁿ⁻¹ + 1 queries in the worst case, which is 5 when n = 3: after seeing equal answers on half the inputs it still cannot tell. The quantum circuit uses one query.",
          "Constant f = 0: all eight signs are +1, the average is 1, and P(000) = 1.",
          "Balanced f = parity of the bits of x: four signs +1 and four −1, the average is 0, and P(000) = 0.",
          "So measuring 000 means constant, and any other result means balanced. One oracle call decides.",
          "The promise matters. Take f = 1 on x ∈ {0, 1, 2} and 0 on the other five. This f is neither constant nor balanced. The signs sum to 5 − 3 = 2, the average is 0.25, and P(000) = 0.0625. The circuit returns 000 about 6% of the time, and you cannot read a verdict from it."
        ),
        table(
          ["Function (n = 3)", "Sum of signs", "Amplitude on 000", "P(000)"],
          [
            ["constant 0", "8", "1", "1"],
            ["parity of x", "0", "0", "0"],
            ["f = 1 on x ∈ {0, 1, 2}", "2", "0.25", "0.0625"],
          ],
          "Deutsch–Jozsa outcomes, computed with NumPy."
        ),
        circuit({
          title: "Hadamard sandwich with a parity oracle (2 inputs + helper)",
          n: 3,
          cols: [
            [g.X(2)],
            [g.H(0), g.H(1), g.H(2)],
            [g.CX(0, 2)],
            [g.CX(1, 2)],
            [g.H(0), g.H(1), g.H(2)],
          ],
          shots: 1024,
          predict: "q0 and q1 are the inputs and q2 is the helper, prepared in |−⟩ by X then H. The two CNOTs are the oracle for f(x) = x0 ⊕ x1, a balanced function. The last H on q2 turns |−⟩ back into |1⟩. Results are written q2 q1 q0, with q0 the rightmost bit. What do you expect?",
          explain: "All 1024 shots give 111: the inputs read 11 and the helper reads 1. The inputs are not 00, so Deutsch–Jozsa says balanced, and 11 is also the hidden string of f(x) = 11 · x, which is the Bernstein–Vazirani reading of the same circuit. A NumPy state-vector run of the same gates gives P(111) = 1. QuantumAtlas simulation."
        }),
        callout("Be honest about the speed-up", "The same IBM page notes that a randomised classical algorithm does well here: query k random inputs and answer “constant” if all outputs agree. For a balanced f the chance of being fooled is 2^(1−k), so 11 queries give a correct answer with probability above 99.9%. Deutsch–Jozsa is a clean teaching example of interference, not a practical speed-up."),
        p("You can check the randomised figure in a few seconds. The listing below draws a random balanced function on 10 bits, makes 11 random queries, and counts how often all answers agree."),
        math([
          "import numpy as np",
          "rng = np.random.default_rng(2026)",
          "n, k, trials = 10, 11, 200_000",
          "N = 2**n",
          "wrong = 0",
          "for _ in range(trials):",
          "    table = np.zeros(N, dtype=int)",
          "    table[rng.choice(N, N // 2, replace=False)] = 1   # random balanced f",
          "    picks = table[rng.integers(0, N, size=k)]        # k random queries",
          "    wrong += picks.min() == picks.max()               # all equal: says constant",
          "print('wrong rate:', wrong / trials, ' bound 2^(1-k):', 2.0**(1 - k))",
          "",
          "# output: wrong rate: 0.00089  bound 2^(1-k): 0.0009765625",
        ], "Run on 22 December 2026 with NumPy 2.5.3, seed 2026."),
        p("Queries drawn with replacement are fooled with probability exactly 2 × (1/2)¹¹ = 2^(−10) ≈ 0.000977. The run gave 0.00089, within 1.2 standard errors (about 0.00007 each for 200,000 trials)."),
      ],
    },
    {
      id: "bv",
      heading: "A second sandwich: Bernstein–Vazirani",
      blocks: [
        p("The same circuit solves a slightly different problem. Suppose f(x) = s · x (the parity of the bits of x that are 1 in a hidden string s), and you must find s. The IBM Quantum Learning page shows by an information argument that any classical algorithm needs at least n queries, since each query returns one bit, and that querying the n strings with a single 1 achieves this."),
        p("With the Hadamard sandwich the amplitude on outcome y is (1/N) Σ (−1)^(s·x + y·x). This sum is 1 when y = s and 0 for every other y, because the signs cancel exactly. One query returns s with certainty."),
        example(
          "n = 4, hidden string s = 1011",
          "Computing all 16 amplitudes numerically, the outcome y = 1011 (decimal 11) has amplitude 1.0 and the other 15 outcomes have amplitude 0.",
          "So a single run, measured, returns 1011 every time. A classical algorithm needs four queries, for example f(1000), f(0100), f(0010) and f(0001).",
          "The gap is n queries against 1, a modest advantage in the query-count model. It shows the pattern clearly, because every wrong answer is cancelled and the right one is the only one left."
        ),
        math([
          "from qiskit import QuantumCircuit, transpile",
          "from qiskit_aer import AerSimulator",
          "",
          "s = '1011'                      # hidden string, written q3 q2 q1 q0",
          "n = len(s)",
          "qc = QuantumCircuit(n + 1, n)",
          "qc.x(n); qc.h(range(n + 1))     # inputs in |+>, helper in |->",
          "for i, bit in enumerate(reversed(s)):",
          "    if bit == '1':",
          "        qc.cx(i, n)             # oracle for f(x) = s.x",
          "qc.h(range(n))",
          "qc.measure(range(n), range(n))",
          "",
          "sim = AerSimulator(seed_simulator=7)",
          "counts = sim.run(transpile(qc, sim), shots=1024).result().get_counts()",
          "print(counts)",
          "print('oracle CNOTs:', qc.count_ops()['cx'])",
          "",
          "# output: {'1011': 1024}",
          "# output: oracle CNOTs: 3",
        ], "Run on 22 December 2026 with Qiskit 2.6.3 and Qiskit Aer 0.18.4, simulator seed 7."),
        p("The oracle is one CNOT from each input qubit whose bit of s is 1 into the helper, three CNOTs here. Each CNOT kicks a −1 back onto its control exactly when that input bit is 1, so the oracle multiplies |x⟩ by (−1)^(s·x). Qiskit prints bit strings with qubit 0 on the right, which is why the loop runs over the reversed string. All 1024 shots return 1011; in an ideal simulation no other outcome is possible, so the seed only fixes the run for repeatability."),
        callout("Same sandwich, different question", "Deutsch–Jozsa and Bernstein–Vazirani use the identical circuit. Only the promise about f changes, and with it the way you read the final distribution."),
      ],
    },
    {
      id: "uncompute",
      heading: "Pattern 4: compute, copy, uncompute",
      blocks: [
        p("In a real algorithm the oracle must be built from gates, usually from a classical Boolean circuit. The IBM Quantum Learning page on simulating classical computations gives the recipe: replace each AND, OR and FANOUT by Toffoli, CNOT and NOT gates on fresh work qubits, which then hold a “garbage” function of the input. To clean up, copy the answer onto a fresh qubit with CNOTs and then run the whole circuit backwards, so that every work qubit returns to 0. The same page explains why this matters: leftover garbage can spoil the interference that quantum algorithms rely on. The reversible-computation lesson on this site covers the construction in detail."),
        p("A two-input example shows the damage in numbers. Take f(x) = x0 ⊕ x1, computed into a work qubit q2 by two CNOTs. Copy it into an output qubit q3 prepared in |−⟩, so the copy becomes a phase kickback. Then either undo the two CNOTs on q2 (clean) or leave them (dirty), and finish with Hadamards on the inputs."),
        table(
          ["Version", "Input outcome 11", "Input outcome 00", "Purity of the input register before the final H"],
          [
            ["Clean: CNOTs on q2 undone", "1", "0", "1 (pure)"],
            ["Dirty: q2 still holds x0 ⊕ x1", "0.5", "0.5", "0.5 (mixed)"],
          ],
          "Compute–copy–uncompute against leaving garbage, computed with a NumPy state vector."
        ),
        p("In the dirty version the work qubit keeps a copy of the bit that set the phase, so the input register on its own is mixed and the final Hadamards cannot cancel the wrong outcome. Half the runs now return 00, which would wrongly read as a constant function. Nothing was measured; the garbage alone did it."),
        circuit({
          title: "Compute, copy into |−⟩, uncompute (f = x0 ⊕ x1)",
          n: 4,
          cols: [
            [g.H(0), g.H(1), g.X(3)],
            [g.H(3)],
            [g.CX(0, 2)],
            [g.CX(1, 2)],
            [g.CX(2, 3)],
            [g.CX(1, 2)],
            [g.CX(0, 2)],
            [g.H(0), g.H(1), g.H(3)],
          ],
          shots: 1024,
          predict: "q0 and q1 are inputs, q2 is the work qubit, q3 is the output in |−⟩. The first two CNOTs compute x0 ⊕ x1 into q2, the third copies it into q3 as a phase, and the last two CNOTs uncompute q2. Results are written q3 q2 q1 q0. Which outcome appears?",
          explain: "Every shot gives 1011: q3 = 1 (the helper back from |−⟩), q2 = 0 (the work qubit is clean) and inputs 11. Delete the two uncompute CNOTs and a NumPy run gives 1000, 1011, 1100 and 1111 at 0.25 each, so the inputs read 00 half the time. QuantumAtlas simulation."
        }),
        callout("Uncomputation doubles the oracle", "Running the circuit forwards and then backwards costs about twice the gates of the forward pass, plus the copy. When you estimate an oracle’s cost for Grover or phase estimation, count both halves."),
      ],
    },
    {
      id: "amplify",
      heading: "Pattern 5: amplitude amplification",
      blocks: [
        p("Suppose a circuit produces a “good” outcome with probability a. Repeating it and checking each result takes about 1/a tries on average. The abstract of the paper by Brassard, Høyer, Mosca and Tapp states that amplitude amplification finds a good element with an expected number of applications of the algorithm and its inverse proportional to 1/√a, a quadratic improvement, and presents it as a generalisation of Grover’s search. The abstract assumes the base algorithm makes no measurements, and says the method works whether or not a is known in advance."),
        p("Geometrically, write sin θ = √a. The state is a vector at angle θ from the “bad” direction in a two-dimensional plane. Each round (one reflection about the good states, one about the starting state) turns it by 2θ. After k rounds the good probability is sin²((2k+1)θ). The amplitude-amplification lesson derives this rotation."),
        diagram("amp-curve", "Success probability against the number of rounds k, starting from a = 0.1: it reaches 0.999 at k = 2, falls when k = 4 overshoots, and rises again."),
        example(
          "a = 0.1, so θ = arcsin √0.1 = 0.3218",
          "Probability after k = 0, 1, 2, 3, 4, 5, 6, 7 rounds: 0.100, 0.676, 0.999, 0.603, 0.059, 0.150, 0.745, 0.987.",
          "The best choice is k = 2, giving 0.9986. A classical repeat-and-check needs about 1/a = 10 tries on average.",
          "Each round uses the circuit and its inverse once, so the cost grows in proportion to k, and the total scales as about 1/√a."
        ),
        callout("More rounds is not better", "Amplitude amplification rotates a vector, and keeps rotating. At k = 4 the probability has fallen to 0.059, below where it started. You must stop at the right round. When a is unknown, the paper’s abstract says the method still works; the strategies it uses for that case are in the full paper."),
        table(
          ["a", "Best k", "P at best k", "Classical tries ≈ 1/a", "(π/4)/√a"],
          [
            ["0.1", "2", "0.9986", "10", "2.5"],
            ["0.01", "7", "0.9953", "100", "7.9"],
            ["0.001", "24", "0.9996", "1,000", "24.8"],
            ["0.0001", "78", "1.0000", "10,000", "78.5"],
          ],
          "Best round counts, computed with NumPy. The last column is the approximation (π/4)/√a."
        ),
        p("Each factor of 10 in 1/a costs about √10 ≈ 3.2 times more rounds: a square-root saving, not an exponential one, and each round needs a circuit that can be run and inverted, uncomputation included."),
      ],
    },
    {
      id: "scale",
      heading: "Amplification at search scale",
      blocks: [
        p("Grover search is amplitude amplification with a = 1/N for one marked item among N. Grover’s abstract compares O(√N) quantum steps with the classical requirement of examining at least N/2 entries to find the item with probability one half. The best number of rounds is close to (π/4)√N."),
        table(
          ["N", "(π/4)√N", "Rounds used", "Success probability", "Classical checks for P = ½"],
          [
            ["1,024 (2¹⁰)", "25.1", "25", "0.99946", "512"],
            ["1,048,576 (2²⁰)", "804.2", "804", "0.9999998", "524,288"],
            ["1,073,741,824 (2³⁰)", "25,735.9", "25,735", "0.999999999", "536,870,912"],
          ],
          "Grover scaling for one marked item, computed with NumPy. Rounds used is the floor of (π/4)√N."
        ),
        p("The saving in oracle calls is large, but the machine must stay coherent for all 804 or 25,735 rounds, and whether that beats classical checking depends on the time per round, error-correction overhead included, against the time per classical check. The project-grover-end-to-end lesson shows on a stored device snapshot how quickly success collapses once noise is added to even a three-variable instance."),
      ],
    },
    {
      id: "phase",
      heading: "Pattern 6: phase estimation",
      blocks: [
        p("Many problems reduce to finding the phase φ in U|ψ⟩ = e^(2πiφ)|ψ⟩, where U is a unitary you can apply and |ψ⟩ is an eigenstate. Phase estimation uses t counting qubits, applies controlled-U^(2^j) for j = 0 to t − 1 (each one kicks back a phase onto its control, Pattern 2), then an inverse quantum Fourier transform (Pattern 3 in a richer form). The counting register then holds an integer m with φ ≈ m/2ᵗ. The project-phase-estimation-from-scratch lesson builds and tests it; here we keep to the design numbers."),
        p("The probability of outcome m is the squared size of (1/2ᵗ) Σⱼ e^(2πij(φ − m/2ᵗ)), the sum running over j = 0 to 2ᵗ − 1."),
        example(
          "t = 4 counting qubits (16 outcomes)",
          "If φ = 5/16 exactly, the outcome is 5 with probability 1.",
          "If φ = 1/3, the exact value 16/3 = 5.333 lies between outcomes 5 and 6. Outcome 5 has probability 0.685, outcome 6 has 0.172, and outcome 4 has 0.044. The other 13 outcomes share the remaining 0.099.",
          "Reading m = 5 gives φ ≈ 5/16 = 0.3125, an error of 0.0208."
        ),
        table(
          ["Counting qubits t", "Grid spacing 1/2ᵗ", "Nearest m", "P(nearest m), φ = 1/3", "Error of m/2ᵗ"],
          [
            ["3", "0.125", "3", "0.688", "0.0417"],
            ["4", "0.0625", "5", "0.685", "0.0208"],
            ["6", "0.0156", "21", "0.684", "0.0052"],
            ["8", "0.0039", "85", "0.684", "0.0013"],
          ],
          "Phase estimation of φ = 1/3, computed with NumPy."
        ),
        p("More counting qubits make the estimate finer, but the chance of landing on the nearest grid point stays near 0.68 for this φ, because 1/3 always sits a third of the way between two grid points. The cost of finer precision is steep: the block with the largest power applies U 2ᵗ⁻¹ times, so one extra bit doubles it, and precision ε in φ takes roughly 1/ε applications of U."),
        h3("What extra bits buy"),
        p("A common design choice is to run with more counting qubits than the precision you need and keep only the leading bits. I computed the probability that the estimate lands within 1/16 of φ = 1/3, which is 4-bit precision, as the number of counting qubits grows."),
        table(
          ["Counting qubits t", "P(|m/2ᵗ − φ| < 1/16)"],
          [
            ["4", "0.857"],
            ["5", "0.926"],
            ["6", "0.963"],
            ["7", "0.981"],
            ["8", "0.991"],
          ],
          "Success probability for a fixed 4-bit precision target, φ = 1/3, computed with NumPy."
        ),
        p("Each extra qubit roughly halves the failure probability here: 0.143, 0.074, 0.037, 0.019, 0.009. The price is that each extra qubit doubles the largest controlled block again. The phase-estimation project checks a general rule for how many extra qubits a given failure probability needs."),
        callout("Phase estimation is the common parent", "Shor’s algorithm is phase estimation applied to modular multiplication; the Cleve, Ekert, Macchiavello and Mosca abstract describes existing algorithms as instances of phase estimation; and the abstract of Brassard, Høyer, Mosca and Tapp says amplitude estimation combines ideas from Grover’s and Shor’s algorithms. The quantum-counting lesson works through that combination."),
      ],
    },
    {
      id: "fourier",
      heading: "Pattern 7: Fourier sampling",
      blocks: [
        p("If a function repeats with period r, the quantum Fourier transform turns that periodic structure into peaks at multiples of N/r. Measuring gives a multiple of N/r with high probability, and number theory recovers r. Shor’s abstract describes the result: randomised algorithms for factoring and discrete logarithms whose number of steps is polynomial in the input size, for problems generally believed to be hard on classical computers. The project-factor-15-and-21-with-shor lesson runs the whole pipeline."),
        example(
          "A clean case: N = 16 and period r = 4",
          "A state that is equal on x = 0, 4, 8, 12 and zero elsewhere has Fourier peaks at multiples of N/r = 4.",
          "The outcomes 0, 4, 8, 12 each have probability 1/4, and all other outcomes have probability 0.",
          "From the outcome 4, 16/4 = 4 gives the period. Outcome 8 gives 16/8 = 2, a divisor of r, and outcome 0 gives nothing, which is why the procedure is repeated and the results combined.",
          "When r does not divide N, the peaks spread over neighbouring outcomes, and a continued-fraction step recovers r."
        ),
      ],
    },
    {
      id: "variational",
      heading: "Pattern 8: variational loops",
      blocks: [
        p("Some machines cannot run long coherent circuits, so a different pattern keeps the quantum part short. Peruzzo and colleagues proposed and demonstrated this approach for eigenvalues: their abstract describes a quantum processor preparing trial states from an ansatz while a classical computer optimises the parameters, which greatly reduces the coherence time needed compared with phase estimation. They demonstrated it on a small photonic processor for the ground-state energy of HeH⁺. The same loop underlies VQE and QAOA."),
        p("A one-qubit example shows the whole mechanism. Let the state be RY(θ)|0⟩ = cos(θ/2)|0⟩ + sin(θ/2)|1⟩ and the Hamiltonian H = Z + 0.5 X. The measured energy is E(θ) = cos θ + 0.5 sin θ, and the exact minimum is −√(1 + 0.25) = −1.118."),
        example(
          "Gradient descent with the parameter-shift rule",
          "Schuld and colleagues give the rule as ∂f = r[f(θ + s) − f(θ − s)] with s = π/(4r), for a gate whose generator has eigenvalues ±r (their Eq. 14). RY(θ) = exp(−iθY/2) has r = 1/2, so s = π/2 and dE/dθ = [E(θ + π/2) − E(θ − π/2)]/2. Differentiating E directly gives −sin θ + 0.5 cos θ, and the two agree.",
          "Start at θ = 0, where E = 1. The gradient is [0.5 − (−0.5)]/2 = 0.5. With learning rate 0.4, the new θ is −0.2.",
          "Energy after steps 1 to 10: 0.881, 0.660, 0.299, −0.178, −0.633, −0.922, −1.051, −1.097, −1.111, −1.116.",
          "After ten steps the energy is within 0.002 of the exact minimum −1.118."
        ),
        p("As the Schuld abstract puts it, the gradient comes from the same circuit run twice with one parameter shifted. On a real device each energy is estimated from shots, so each gradient carries statistical noise of order 1/√shots; the shot-budget section below puts numbers on that, and the project-vqe-for-h2 lesson runs a full molecule."),
        callout("What can go wrong", "Optimisers can get stuck in local minima. McClean and colleagues showed that for a broad class of random parameterised circuits the probability that a gradient component is nonzero to fixed precision is exponentially small in the number of qubits, and connected this to the 2-design property of random circuits. Flat regions of this kind are called barren plateaus."),
      ],
    },
    {
      id: "simulate",
      heading: "Pattern 9: Hamiltonian simulation and Trotter error",
      blocks: [
        p("Simulating time evolution e^(−iHt) underlies chemistry and materials applications, and it supplies the unitary that phase estimation reads energies from. The usual approach splits H into pieces you can implement and alternates between them in small steps. Childs, Su, Tran, Wiebe and Zhu describe these product formulas, Lie–Trotter and its higher-order generalisations, as approximating the exponential of a sum by products of simpler exponentials, and their abstract says their theory reproduces the known tight bounds for first- and second-order formulas."),
        h3("First order against second order"),
        p("A small test uses a two-qubit Hamiltonian made of three non-commuting terms, H = 0.7 X⊗X + 0.5 Z⊗I + 0.3 I⊗Z, at t = 1. For each r, I built the first-order product and the second-order symmetric product (half-step, half-step, full step, half-step, half-step) and measured the operator-norm distance to the exact exponential. Because the terms do not commute, neither product is exact; the question is how fast each error falls."),
        table(
          ["Steps r", "First-order error", "Second-order error"],
          [
            ["1", "0.4936", "0.1475"],
            ["2", "0.2344", "0.0349"],
            ["4", "0.1156", "0.00860"],
            ["8", "0.0576", "0.00214"],
            ["16", "0.0288", "0.000535"],
            ["32", "0.0144", "0.000134"],
            ["64", "0.00719", "0.0000334"],
          ],
          "Operator-norm error of product formulas for H = 0.7 X⊗X + 0.5 Z⊗I + 0.3 I⊗Z at t = 1, computed with NumPy."
        ),
        p("Going from 8 to 16 steps takes the first-order error from 0.0576 to 0.0288 (a factor of 2.0) and the second-order error from 0.00214 to 0.000535 (a factor of 4.0): 1/r against 1/r². In both cases r steps cost r times the gates of one step."),
        math([
          "target error 0.001",
          "first order:  r ≈ 0.4936 / 0.001 ≈ 494 steps × 3 exponentials ≈ 1,480 exponentials",
          "second order: r ≈ √(0.1475 / 0.001) ≈ 12.1 → 13 steps",
          "              5 exponentials per step, neighbouring A/2 halves merged: 13 × 4 + 1 = 53",
        ], "Estimated from the fitted scalings in the table. A is the 0.7 X⊗X term, which opens and closes each symmetric step."),
        p("That is about 28 times fewer exponentials for the same accuracy on this tiny example, and the saving grows as the target error shrinks because the exponents differ. The quantum-simulation-deep-dive lesson takes this to an Ising chain and surveys methods beyond Trotter."),
        callout("Why this matters for hardware", "Every exponential becomes several gates, and depth sets how much noise accumulates. A better product formula lets you reach a given accuracy with a shallower circuit, the same “do the least work that gets the answer” lesson as choosing the right number of Grover rounds."),
      ],
    },
    {
      id: "reading",
      heading: "Reading three algorithms with four questions",
      blocks: [
        p("Reading an algorithm means answering four questions: what is in superposition, what the oracle or unitary encodes, where the interference happens, and what is measured."),
        table(
          ["Question", "Grover", "Shor (period finding)", "VQE"],
          [
            ["What is in superposition?", "All N inputs, equally", "All values of x in the counting register", "Nothing special: a parameterised state |ψ(θ)⟩"],
            ["What does the oracle or unitary encode?", "A phase flip on the marked item", "Modular exponentiation a^x mod N", "The ansatz circuit; the Hamiltonian is measured"],
            ["Where does interference happen?", "In each reflection about the average", "In the inverse Fourier transform", "Inside the ansatz; the output is an expectation value"],
            ["What is measured?", "The register, expecting the marked item", "The counting register, giving a multiple of N/r", "Pauli terms of H, many shots each"],
            ["Which pattern?", "Amplitude amplification", "Phase estimation and Fourier sampling", "Variational loop"],
            ["Stated gain", "O(√N) against N/2 checks (Grover’s abstract)", "Polynomial steps for a problem believed classically hard (Shor’s abstract)", "None proven"],
          ],
          "The four questions applied to three algorithms. The gain row cites the opened abstracts."
        ),
        h3("A cost model"),
        p("Counting resources is the other habit. These counts follow from the circuits above."),
        table(
          ["Pattern", "Qubits", "Oracle or unitary uses"],
          [
            ["Deutsch–Jozsa / Bernstein–Vazirani, n-bit input", "n + 1 (one helper in |−⟩), plus any work qubits", "1"],
            ["Oracle from a classical circuit", "Inputs + work qubits + output", "Forward pass, copy, reverse pass"],
            ["Amplitude amplification with a", "Qubits of the base circuit", "About (π/4)/√a rounds"],
            ["Phase estimation with t bits", "t counting qubits plus the qubits of U", "2ᵗ − 1 applications of U in total"],
            ["Variational loop", "Qubits of the ansatz", "Shots × circuits per gradient × iterations"],
          ],
          "Rough resource counts. For phase estimation, 1 + 2 + … + 2ᵗ⁻¹ = 2ᵗ − 1 applications of U."
        ),
        p("The phase estimation count is worth checking: with t = 4, the blocks use U, U², U⁴ and U⁸, which is 1 + 2 + 4 + 8 = 15 = 2⁴ − 1 applications. For 10 bits it is 1,023. This is why precision is the main cost driver for long circuits."),
        example(
          "Variational loop cost",
          "Illustrative numbers, not a device measurement: 20 parameters, two shifted circuits per gradient entry, 1,000 shots per circuit.",
          "One gradient costs 20 × 2 × 1,000 = 40,000 shots; 100 iterations cost 4,000,000. At an assumed 1,000 shots per second that is about 1.1 hours before queueing."
        ),
      ],
    },
    {
      id: "shot-budget",
      heading: "The shot budget behind the variational pattern",
      blocks: [
        p("The variational pattern does not read out a state. It estimates a number, such as an energy, by averaging many measurements. The accuracy of an average of N independent shots is about σ/√N, where σ is the standard deviation of a single shot. To reach accuracy ε you need about (σ/ε)² shots."),
        table(
          ["Target accuracy ε", "Shots needed if σ = 1", "Shots needed if σ = 0.1"],
          [
            ["0.1", "100", "1"],
            ["0.01", "10,000", "100"],
            ["0.003", "about 111,000", "about 1,100"],
            ["0.001", "1,000,000", "10,000"],
          ],
          "Shots needed to reach accuracy ε: N ≈ (σ/ε)², computed with NumPy. σ is the single-shot standard deviation, in the same units as ε."
        ),
        p("A molecular Hamiltonian is a sum of many Pauli terms, and each group of commuting terms needs its own measurements, so the totals multiply by the number of groups, and again by the number of optimiser steps. As an illustration, 100 groups at 111,000 shots each is 11 million shots for one energy, which is why so much effort goes into lowering σ. The project-vqe-for-h2 lesson works out the budget for a real molecule and a chemistry accuracy target."),
      ],
    },
    {
      id: "choose",
      heading: "Choosing a pattern",
      blocks: [
        table(
          ["If your problem looks like…", "Think about…", "What the gain rests on"],
          [
            ["Decide a global property of a function with a promise", "Hadamard sandwich with kickback", "Query counts in a promise problem; randomised classical methods do well"],
            ["Find an item among many with a checkable test", "Amplitude amplification", "1/√a against 1/a, for a reversible checker"],
            ["Hidden period or group structure", "Fourier sampling plus classical post-processing", "Polynomial steps where classical methods are believed slow, as for factoring"],
            ["Find an eigenvalue of a unitary", "Phase estimation", "Precision ε costs about 1/ε uses of U"],
            ["Ground-state energy on a small device", "Variational loop", "No proven advantage; heuristic"],
            ["Dynamics of a quantum system", "Hamiltonian simulation", "Depends on the system and precision; product-formula costs as above"],
            ["Count the solutions", "Amplitude estimation (amplification + phase estimation)", "Quadratic improvement over sampling"],
          ],
          "A pattern selector. The last column says what each claimed gain depends on, not how large it is in practice."
        ),
        p("Most real algorithms combine several rows. Quantum counting stacks amplitude amplification inside phase estimation, phase estimation of a chemistry Hamiltonian stacks Hamiltonian simulation inside phase estimation, and every oracle built from classical logic uses compute–copy–uncompute underneath."),
      ],
    },
    {
      id: "pattern-summary",
      heading: "Where the patterns stand, and anti-patterns to avoid",
      blocks: [
        p("Set the costs above side by side and a divide appears. The short-circuit patterns (kickback with interference, variational loops) can be tried on small devices, but their gains are limited or unproven; the patterns with the clearest proven gains (amplification at large N, phase estimation, product-formula simulation at useful sizes) need long coherent circuits, which in practice means error-corrected machines. The fault-tolerant-resource-estimate-worked lesson shows how such costs are estimated."),
        h3("Anti-patterns to avoid"),
        ul(
          "Choosing a pattern because it sounds quantum, without checking the classical alternative.",
          "Counting qubits and ignoring depth. Every extra layer of gates adds noise, so a narrow but very deep circuit can be harder to run than a wide shallow one.",
          "Ignoring the cost of the oracle, including its uncomputation. In most real problems building the oracle is the hard part.",
          "Quoting a speed-up without the comparison class: deterministic classical, randomised classical or best-known classical. Deutsch–Jozsa is exponential against the first and modest against the second.",
          "Loading data as if it were free. The qram-and-data-loading lesson counts why a general N-entry state costs of order N to prepare.",
        ),
        p("These are the questions a reviewer asks of any claimed quantum advantage; the judging-quantum-advantage-claims lesson turns them into a checklist and applies it to published claims."),
      ],
    },
    {
      id: "pick-pattern-example",
      heading: "Worked example: choosing a pattern for a real question",
      blocks: [
        p("Suppose a colleague asks whether a quantum computer could find the cheapest of about one million schedules. Run the questions in order. Is there promised structure? No, so the Deutsch–Jozsa pattern does not apply. Is there a checkable property? Yes: a reversible version of the cost circuit, built with compute–copy–uncompute, can mark “cost below a threshold”. That points to amplitude amplification."),
        p("The gain: for N = 2²⁰ and one good answer, 804 rounds against 524,288 classical checks for a one-half chance. The catch: each round runs the cost circuit forwards and backwards, so 804 × 2 coherent evaluations, which needs error correction. The real classical alternative is not brute force but the heuristic or solver the colleague already uses, compared on time to a good-enough answer. So the pattern fits and the saving in oracle calls is real in principle, but whether it beats the existing method is open for this problem. Writing that paragraph is the practical skill this lesson builds."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common mistakes",
      blocks: [
        table(
          ["Mistake", "Correction"],
          [
            ["“It evaluates every input, so it reads every output”", "One measurement returns one outcome. Interference must concentrate the answer."],
            ["“More Grover rounds always help”", "The probability oscillates. For a = 0.1 it is 0.999 at k = 2 and 0.059 at k = 4."],
            ["“Quantum search is exponentially faster”", "It is quadratically faster, about 1/√a against 1/a."],
            ["“Work qubits can be left as they are”", "Garbage entangled with the phase spoils interference: 0.5 instead of 1 in the XOR example."],
            ["“Phase estimation is free precision”", "Each extra bit doubles the largest controlled block."],
            ["“Variational circuits are proven faster”", "They are heuristics. No general advantage is established."],
            ["Ignoring the promise in Deutsch–Jozsa", "Outside the promise, P(000) = 0.0625 in the example and means nothing."],
          ],
          "Common mistakes with algorithm patterns."
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["For Deutsch–Jozsa with n = 3 and f(x) = 1 for all x, what is P(000)?", "All eight signs are −1, so the sum is −8 and the amplitude on 000 is −8/8 = −1. The probability is (−1)² = 1, the same as for f = 0: the global sign is not observable, and f is constant."],
          ["For n = 2 (N = 4) with f(x) = 1 only for x = 3, what is P(00)?", "Three signs are +1 and one is −1, so the sum is 2 and the amplitude is 2/4 = 0.5. P(00) = 0.25. This f is neither constant nor balanced, so the result carries no verdict."],
          ["Why does phase kickback need the target qubit in |−⟩?", "XOR with 1 swaps |0⟩ and |1⟩, which maps |−⟩ to −|−⟩, so the target is an eigenstate with eigenvalue (−1)^f(x) and stays unentangled. With a |0⟩ target the oracle writes f(x) into it, the target becomes entangled with x, and the input register is left mixed instead of carrying a phase."],
          ["A randomised classical algorithm for Deutsch–Jozsa makes k = 5 random queries. What is the chance it is fooled by a balanced f?", "It is fooled only if all five outputs agree. Each query of a balanced f gives 0 or 1 with probability 1/2, so P(all 0) + P(all 1) = 2 × (1/2)⁵ = 1/16 = 0.0625, which is the IBM page’s 2^(1−k)."],
          ["Compute θ for a = 0.04, and the best number of rounds.", "θ = arcsin √0.04 = arcsin 0.2 = 0.2014. The best k solves (2k + 1)θ ≈ π/2, giving k ≈ (1.5708/0.2014 − 1)/2 = 3.40, so k = 3. Then P = sin²(7 × 0.2014) = 0.974; for comparison k = 4 gives sin²(9 × 0.2014) = 0.943."],
          ["With a = 0.1, what is the probability after 3 rounds?", "θ = 0.3218, so P = sin²(7 × 0.3218) = sin²(2.2523) = 0.603. One round too many has cut the success from 0.9986 to 0.603."],
          ["In the compute–copy–uncompute circuit for f = x0 ⊕ x1, the two uncompute CNOTs are deleted. What is the probability that the inputs read 11?", "Before the final Hadamards the joint state is (1/2) Σₓ (−1)^(x0 ⊕ x1) |x⟩|x0 ⊕ x1⟩. Split by the work qubit: for q2 = 0 the inputs are (|00⟩ + |11⟩)/√2 with sign +, for q2 = 1 they are (|01⟩ + |10⟩)/√2 with sign −. H⊗H sends the first to (|00⟩ + |11⟩)/√2 and the second to (|00⟩ − |11⟩)/√2. Each branch has probability 1/2 and gives 11 with probability 1/2, so P(11) = 0.5 (and P(00) = 0.5), matching the NumPy run."],
          ["With t = 4 counting qubits and φ = 1/3, what are the most likely outcome, its probability and the estimate of φ?", "16 × 1/3 = 5.333, so the nearest grid point is m = 5. Evaluating |(1/16) Σⱼ e^(2πij(1/3 − 5/16))|² over j = 0 to 15 gives 0.685. The estimate is 5/16 = 0.3125, an error of 0.0208."],
          ["How many applications of U does phase estimation with t = 6 counting qubits use, and how large is the biggest block?", "The blocks are U^(2^j) for j = 0 to 5: 1 + 2 + 4 + 8 + 16 + 32 = 63 = 2⁶ − 1 applications. The largest block is U³² = U^(2⁵)."],
          ["Compute the energy and the parameter-shift gradient for E(θ) = cos θ + 0.5 sin θ at θ = π/2.", "E(π/2) = 0 + 0.5 = 0.5. The gradient is [E(π) − E(0)]/2 = (−1 − 1)/2 = −1, which matches −sin(π/2) + 0.5 cos(π/2) = −1."],
          ["A first-order Trotter product has error 0.0576 at r = 8. Estimate the error at r = 32, and the second-order error at r = 32 if it is 0.00214 at r = 8.", "First order scales as 1/r, so 0.0576 × 8/32 = 0.0144. Second order scales as 1/r², so 0.00214 × (8/32)² = 0.000134. Both match the computed table."],
          ["Name the pattern behind each: Grover, Shor, VQE, and a Grover oracle built from a Boolean formula.", "Amplitude amplification; Fourier sampling with phase estimation; a variational loop; and compute–copy–uncompute to build the oracle, with phase kickback for the copy."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum Amplitude Amplification and Estimation", url: "https://arxiv.org/abs/quant-ph/0005055", publisher: "arXiv quant-ph/0005055, G. Brassard, P. Høyer, M. Mosca and A. Tapp (2000)", note: "Opened 22 December 2026. Abstract page only: checked that it presents amplitude amplification as a generalisation of Grover’s search with expected applications proportional to 1/√a against about 1/a classical repetitions, assumes the algorithm makes no measurements, works whether or not a is known, and that amplitude estimation combines ideas from Grover’s and Shor’s algorithms." },
    { title: "Quantum Algorithms Revisited", url: "https://arxiv.org/abs/quant-ph/9708016", publisher: "arXiv quant-ph/9708016, R. Cleve, A. Ekert, C. Macchiavello and M. Mosca (1997)", note: "Opened 22 December 2026. Abstract page only: checked the statements that interference of computational paths enhances correct outcomes, that a common pattern appears when computation is viewed as multi-particle interference, and that existing algorithms relate to instances of quantum phase estimation." },
    { title: "Deutsch–Jozsa algorithm (Fundamentals of quantum algorithms, Quantum query algorithms)", url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm", publisher: "IBM Quantum Learning", note: "Opened 22 December 2026. Checked the classical difficulty sections: 2ⁿ⁻¹ + 1 worst-case queries for a deterministic Deutsch–Jozsa algorithm, error about 2^(−k+1) for k random queries with k = 11 giving above 99.9%, and for Bernstein–Vazirani a lower bound of n classical queries met by querying the single-1 strings, with one quantum query." },
    { title: "Simulating classical computations (Fundamentals of quantum algorithms, Quantum algorithmic foundations)", url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-algorithmic-foundations/simulating-classical-computations", publisher: "IBM Quantum Learning", note: "Opened 22 December 2026. Checked the description of replacing Boolean gates with Toffoli, CNOT and NOT gates on workspace qubits, the garbage this leaves, the clean-up by copying the output with CNOTs and running the circuit in reverse, and the statement that leftover garbage can disrupt interference." },
    { title: "A fast quantum mechanical algorithm for database search", url: "https://arxiv.org/abs/quant-ph/9605043", publisher: "arXiv quant-ph/9605043, L. K. Grover (1996)", note: "Opened 22 December 2026. Abstract page only: checked the comparison of O(√N) quantum steps with the classical need to examine at least N/2 names to find the item with probability one half." },
    { title: "Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer", url: "https://arxiv.org/abs/quant-ph/9508027", publisher: "arXiv quant-ph/9508027, P. W. Shor (1995, revised 1996)", note: "Opened 22 December 2026. Abstract page only: checked that it gives efficient randomised quantum algorithms for factoring and discrete logarithms with step counts polynomial in the input size, for problems generally thought hard on classical computers." },
    { title: "Evaluating analytic gradients on quantum hardware", url: "https://arxiv.org/pdf/1811.11184", publisher: "arXiv 1811.11184, M. Schuld, V. Bergholm, C. Gogolin, J. Izaac and N. Killoran (2018); Phys. Rev. A 99, 032331", note: "Opened 22 December 2026, abstract page and full PDF. Checked in the abstract that gradients can be estimated with the same circuit architecture by running it twice with one parameter shifted, and in Section III A of the PDF the rule ∂f = r[f(μ + s) − f(μ − s)] with s = π/(4r) (Eq. 14), which gives s = π/2 for generators with eigenvalues ±1/2." },
    { title: "Barren plateaus in quantum neural network training landscapes", url: "https://www.arxiv.org/abs/1803.11173", publisher: "arXiv 1803.11173, J. R. McClean, S. Boixo, V. N. Smelyanskiy, R. Babbush and H. Neven (2018); Nature Communications 9, 4812", note: "Opened 22 December 2026. Abstract page only: checked the result that for a broad class of random parameterised circuits the probability of a nonzero gradient to fixed precision is exponentially small in the number of qubits, and its link to the 2-design property." },
    { title: "A Theory of Trotter Error", url: "https://arxiv.org/abs/1912.08854v2", publisher: "arXiv 1912.08854, A. M. Childs, Y. Su, M. C. Tran, N. Wiebe and S. Zhu (2019)", note: "Opened 22 December 2026. Abstract page only: checked the description of Lie–Trotter and higher-order product formulas as products of simpler exponentials, the commutator-based error theory, the applications to digital quantum simulation, and that the analysis reproduces known tight bounds for first- and second-order formulas." },
    { title: "A variational eigenvalue solver on a quantum processor", url: "https://www.arxiv.org/abs/1304.3061", publisher: "arXiv 1304.3061, A. Peruzzo, J. McClean, P. Shadbolt, M.-H. Yung, X.-Q. Zhou, P. J. Love, A. Aspuru-Guzik and J. L. O’Brien (2013); Nature Communications 5, 4213", note: "Opened 22 December 2026. Abstract page only: checked the hybrid scheme (quantum processor prepares ansatz states, classical computer optimises), the reduced coherence-time requirement compared with phase estimation, the HeH⁺ ground-state energy, and the small photonic processor." },
  ],
};
