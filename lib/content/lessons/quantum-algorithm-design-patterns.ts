import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";
import { C } from "../circuits";

export const patternsLesson: Lesson = {
  slug: "quantum-algorithm-design-patterns",
  level: 7,
  levelTitle: "Capstone Topics",
  title: "Quantum Algorithm Design Patterns",
  seoTitle: "Quantum Algorithm Design Patterns: Phase Kickback, Interference, Amplitude Amplification, Phase Estimation and Variational Methods with Worked Numbers",
  description:
    "The handful of building blocks behind most quantum algorithms, each with a computed example: parallel evaluation and interference with Deutsch–Jozsa on 3 qubits, phase kickback, amplitude amplification and its 1/√a cost, phase estimation with 4 bits, variational optimisation with parameter-shift gradients, and a table for choosing a pattern.",
  intro: [
    "Quantum algorithms look like a long list of unrelated tricks: Deutsch–Jozsa, Grover, Shor, VQE. Underneath, they are assembled from a small set of reusable patterns. Once you can recognise the patterns, a new algorithm stops being a surprise and becomes a combination you can read.",
    "This lesson names the main patterns and gives each a small numerical example that you can check by hand or with a few lines of numpy. All the numbers below were computed by me with numpy. We cover parallel evaluation and interference, phase kickback, amplitude amplification, phase estimation, Fourier sampling, variational loops and Hamiltonian simulation, and end with a table that matches problem structure to a pattern.",
    "You should know the gates and circuits from the earlier levels. The Grover, Shor and simulation lessons show full algorithms; here we look at the parts they share.",
  ],
  youWillLearn: [
    "How a Hadamard sandwich turns a hidden property of a function into a measurable probability, with Deutsch–Jozsa as the worked case.",
    "How phase kickback moves a function value into a phase.",
    "How amplitude amplification works, why it costs about 1/√a rounds, and why doing too many rounds hurts.",
    "How phase estimation reads out a phase with t bits, and how likely each outcome is.",
    "How a variational loop uses parameter-shift gradients, with a one-qubit example.",
    "Which pattern fits which kind of problem.",
  ],
  prerequisites: [
    { slug: "quantum-algorithms", title: "Quantum Algorithms" },
    { slug: "grovers-algorithm", title: "Grover’s Algorithm" },
    { slug: "reading-a-quantum-circuit-diagram", title: "Reading a Quantum Circuit Diagram" },
  ],
  next: [
    { slug: "practice-problem-set", title: "Practice Problem Set" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened the arXiv abstract pages for Brassard, Høyer, Mosca and Tapp’s paper on amplitude amplification and estimation (quant-ph/0005055) and Cleve, Ekert, Macchiavello and Mosca’s “Quantum Algorithms Revisited” (quant-ph/9708016). I read abstracts, not the full papers. Every number in the worked examples was computed by me with numpy. Statements about the Deutsch–Jozsa query counts, parameter-shift rules, barren plateaus and typical usage are standard background that I did not look up, and are marked as such.",
  sections: [
    {
      id: "why",
      heading: "Why patterns",
      blocks: [
        p("A quantum computer cannot read out its whole state. A measurement returns one outcome, so an algorithm must arrange the state so that the outcome you want has a high probability. Nearly every known algorithm does this with the same few moves: prepare a superposition, apply an operation that encodes the problem, and use interference so the useful answer is likely and the others cancel."),
        p("The paper “Quantum Algorithms Revisited” by Cleve, Ekert, Macchiavello and Mosca makes this point directly. Its abstract describes quantum computation as multi-particle interference, says this reveals a common pattern behind many algorithms, and shows how existing algorithms relate to different instances of quantum phase estimation. That is the view this lesson follows."),
        table(
          ["Pattern", "What it does", "Where you meet it"],
          [
            ["Superposition + oracle", "Evaluates a function on all inputs at once, in one state", "Deutsch–Jozsa, Grover, Shor"],
            ["Phase kickback", "Moves a function value into a phase on the input register", "Almost every oracle-based algorithm"],
            ["Interference (Hadamard sandwich)", "Makes wanted outcomes add and unwanted ones cancel", "Deutsch–Jozsa, Bernstein–Vazirani, Simon"],
            ["Amplitude amplification", "Boosts the probability of a good outcome", "Grover, quantum counting"],
            ["Phase estimation", "Reads an eigenvalue phase into binary digits", "Shor, quantum chemistry, counting"],
            ["Fourier sampling", "Reveals hidden periodic structure", "Shor, Simon"],
            ["Variational loop", "Tunes circuit parameters with a classical optimiser", "VQE, QAOA"],
            ["Hamiltonian simulation", "Implements time evolution of a quantum system", "Chemistry, materials"],
          ],
          "The patterns in this lesson. The last column is a summary of standard usage."
        ),
      ],
    },
    {
      id: "oracle",
      heading: "Pattern 1: superposition and an oracle",
      blocks: [
        p("Apply Hadamard gates to n qubits that start in |0…0⟩ and you get an equal superposition of all N = 2ⁿ basis states. A function f(x) is given to the circuit as an oracle, a gate U_f that acts as U_f |x⟩|y⟩ = |x⟩|y ⊕ f(x)⟩. Sending the superposition through it applies f to every input in a single use of the oracle."),
        p("This is where the popular phrase “quantum computers try every answer at once” comes from, and it is misleading. The result is one entangled state holding all the values of f, and a measurement gives only one of them at random. The real work comes in the next patterns, which arrange for the information you want to appear in the measurement statistics."),
        callout("Parallel evaluation is not parallel readout", "After one oracle call the state contains f(x) for all x, but you can read out only about one number’s worth of information. If you stop here you learn nothing more than one random evaluation."),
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
        p("The reading-a-circuit lesson showed a controlled operation acting on a qubit in a superposition and the phase moving to the control side. That is the same effect. Phase is invisible if you measure in the computational basis, which is why this pattern is always followed by interference."),
        math([
          "|x>|->  --U_f-->  (-1)^f(x) |x>|->",
          "sum over x:  (1/sqrt N) sum_x (-1)^f(x) |x>",
        ], "Phase kickback. The function values now sit in the signs of the amplitudes."),
      ],
    },
    {
      id: "interference",
      heading: "Pattern 3: interference and the Hadamard sandwich",
      blocks: [
        p("After kickback, the input register holds (1/√N) Σ (−1)^f(x) |x⟩. Applying Hadamards to all n qubits again turns this into a state whose amplitude on |0…0⟩ is (1/N) Σ (−1)^f(x), the average of the signs. This H – oracle – H structure is the Hadamard sandwich."),
        p("The amplitude on |0…0⟩ is a plain average, so you can read off what the function does by looking at its probability, which is the square of that average. This is the whole of the Deutsch–Jozsa algorithm."),
        example(
          "Deutsch–Jozsa on 3 qubits (N = 8)",
          "The problem is promised to be one of two kinds: f is constant, or f is balanced (equal to 1 on exactly half of the inputs). A classical deterministic algorithm may need 2ⁿ⁻¹ + 1 = 5 queries to be sure when n = 3. This is the standard result and I did not look it up. The quantum circuit uses one.",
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
          "Deutsch–Jozsa outcomes, computed with numpy."
        ),
        callout("Be honest about the speed-up", "Deutsch–Jozsa shows a quantum advantage in query count for a contrived promise problem. A randomised classical algorithm solves it with high probability using very few queries, so it is a teaching example and not a practical speed-up. That randomised point is background knowledge, not something I verified here."),
      ],
    },
    {
      id: "bv",
      heading: "A second sandwich: Bernstein–Vazirani",
      blocks: [
        p("The same circuit solves a slightly different problem. Suppose f(x) = s · x (the parity of the bits of x that are 1 in a hidden string s), and you must find s. Classically each query gives one bit of information, so n queries are needed. This count is standard background that I did not look up."),
        p("With the Hadamard sandwich the amplitude on outcome y is (1/N) Σ (−1)^(s·x + y·x). This sum is 1 when y = s and 0 for every other y, because the signs cancel exactly. One query returns s with certainty."),
        example(
          "n = 4, hidden string s = 1011",
          "Computing all 16 amplitudes numerically, the outcome y = 1011 (decimal 11) has amplitude 1.0 and the other 15 outcomes have amplitude 0.",
          "So a single run, measured, returns 1011 every time. A classical algorithm needs four queries, one for each bit, for example by asking f(1000), f(0100), f(0010) and f(0001).",
          "The gap is n queries against 1, which is a modest advantage and again in the query-count model. It shows the pattern clearly, because every wrong answer is cancelled and the right one is the only one left."
        ),
        callout("Same sandwich, different question", "Deutsch–Jozsa and Bernstein–Vazirani use the identical circuit. Only the promise about f changes, and with it the way you read the final distribution."),
      ],
    },
    {
      id: "amplify",
      heading: "Pattern 4: amplitude amplification",
      blocks: [
        p("Suppose a circuit produces a “good” outcome with probability a. Repeating it and checking each result takes about 1/a tries on average. The paper by Brassard, Høyer, Mosca and Tapp shows that amplitude amplification finds a good element using about 1/√a applications of the algorithm and its inverse, a quadratic improvement, and that it generalises Grover’s search beyond an equal superposition and a single good item. The abstract also notes that this holds when the algorithm makes no intermediate measurements."),
        p("Geometrically, write sin θ = √a. The state is a vector at angle θ from the “bad” direction in a two-dimensional plane. Each round (one reflection about the good states, one about the starting state) turns it by 2θ. After k rounds the good probability is sin²((2k+1)θ)."),
        diagram("amp-curve", "Good-outcome probability after k rounds for a = 0.1. It peaks at k = 2, then falls."),
        example(
          "a = 0.1, so θ = arcsin √0.1 = 0.3218",
          "Probability after k = 0, 1, 2, 3, 4, 5, 6, 7 rounds: 0.100, 0.676, 0.999, 0.603, 0.059, 0.150, 0.745, 0.987.",
          "The best choice is k = 2, giving 0.999. A classical repeat-and-check needs about 1/a = 10 tries for success.",
          "Each round uses the circuit and its inverse once, so the cost grows in proportion to k, and the total scales as about 1/√a."
        ),
        callout("More rounds is not better", "Amplitude amplification rotates a vector, and keeps rotating. At k = 4 the probability has fallen to 0.059, below where it started. You must stop at the right round. If a is unknown, the paper’s abstract says the method still works, using strategies that try different round counts."),
        table(
          ["a", "Best k", "P at best k", "Classical tries ≈ 1/a", "(π/4)/√a"],
          [
            ["0.1", "2", "0.9990", "10", "2.5"],
            ["0.01", "7", "0.9953", "100", "7.9"],
            ["0.001", "24", "0.9996", "1,000", "24.8"],
            ["0.0001", "78", "1.0000", "10,000", "78.5"],
          ],
          "Best round counts, computed with numpy. The last column is the approximation (π/4)/√a."
        ),
        p("The table shows the scaling plainly. Each factor of 10 in 1/a costs about a factor of √10 ≈ 3.2 more rounds. This is the same quadratic speed-up as Grover’s algorithm, which is the case a = 1/N. It is a speed-up of the square root, not an exponential one, and each round also needs a circuit that can be run and inverted."),
      ],
    },
    {
      id: "scale",
      heading: "Amplification at search scale",
      blocks: [
        p("Grover search is amplitude amplification with a = 1/N for one marked item among N. The best number of rounds is about (π/4)√N, against an average of N/2 classical checks."),
        table(
          ["N", "Quantum rounds ≈ (π/4)√N", "Classical average ≈ N/2"],
          [
            ["1,024 (2¹⁰)", "25", "512"],
            ["1,048,576 (2²⁰)", "804", "524,288"],
            ["1,073,741,824 (2³⁰)", "25,736", "536,870,912"],
          ],
          "Grover scaling, computed with numpy."
        ),
        p("For N = 2²⁰ the optimal 804 rounds give a success probability of 0.9999998. The saving is large in the count of oracle calls, but each call is a full circuit that must be run on a fault-tolerant machine, so the comparison with a classical computer that checks items at gigahertz speed depends on the clock rates and error-correction overhead. The path-to-fault-tolerance lesson shows why that overhead is large."),
      ],
    },
    {
      id: "phase",
      heading: "Pattern 5: phase estimation",
      blocks: [
        p("Many problems reduce to finding the phase φ in U|ψ⟩ = e^(2πiφ)|ψ⟩, where U is a unitary you can apply and |ψ⟩ is an eigenstate. Phase estimation uses t counting qubits, applies controlled-U^(2^j) for j = 0 to t − 1, then an inverse quantum Fourier transform. The counting register then holds an integer m with φ ≈ m/2ᵗ."),
        p("The counting register’s amplitudes follow a pattern you can compute directly. The probability of outcome m is the squared size of the Fourier sum of e^(2πiφj) over j, normalised by 2ᵗ."),
        example(
          "t = 4 counting qubits (16 outcomes)",
          "If φ = 5/16 exactly, the outcome is 5 with probability 1.",
          "If φ = 0.3, the exact value 0.3 × 16 = 4.8 lies between outcomes 4 and 5. Outcome 5 has probability 0.876, outcome 4 has 0.055, and outcome 6 has 0.025. The other outcomes share the remaining 0.044.",
          "Reading m = 5 gives φ ≈ 5/16 = 0.3125, an error of 0.0125."
        ),
        table(
          ["Counting qubits t", "Grid spacing 1/2ᵗ", "P(nearest outcome), φ = 0.3"],
          [
            ["3", "0.125", "0.578"],
            ["4", "0.0625", "0.876"],
            ["6", "0.0156", "0.875"],
            ["8", "0.0039", "0.875"],
          ],
          "Phase estimation of φ = 0.3, computed with numpy."
        ),
        p("More counting qubits make the estimate finer, but the chance of landing on the nearest grid point stays near 0.875 for this φ, because the fractional position of 0.3 on the grid stays the same. The cost of finer precision is exponential: the controlled-U^(2^j) with the largest power uses U applied 2ᵗ⁻¹ times, so one extra bit doubles the largest block. Precision of ε in φ takes roughly 1/ε applications of U."),
        p("If you want a guarantee, ask for the two nearest outcomes. For φ = 1/3 the probability of landing on one of the two closest grid points is 0.857 for t = 4, 0.855 for t = 6 and 0.855 for t = 8. Adding extra qubits and discarding them raises the success probability further, which is standard practice and I did not verify it here."),
        callout("Phase estimation is the common parent", "Shor’s algorithm is phase estimation applied to modular multiplication, Cleve et al. describe many algorithms as instances of it, and the quantum counting method in the amplitude-estimation paper combines it with Grover iterations. The abstract of that paper says amplitude estimation combines ideas from Grover’s and Shor’s algorithms."),
      ],
    },
    {
      id: "fourier",
      heading: "Pattern 6: Fourier sampling",
      blocks: [
        p("If a function repeats with period r, the quantum Fourier transform turns that periodic structure into peaks at multiples of N/r. Measuring gives a multiple of N/r with high probability, and number theory recovers r. This is the core of Shor’s algorithm, covered in its own lesson."),
        example(
          "A clean case: N = 16 and period r = 4",
          "A state that is equal on x = 0, 4, 8, 12 and zero elsewhere has Fourier peaks at multiples of N/r = 4.",
          "The outcomes 0, 4, 8, 12 each have probability 1/4, and all other outcomes have probability 0.",
          "From the outcome 4, 16/4 = 4 gives the period. From outcome 0 you learn nothing, which is why the procedure is repeated.",
          "When r does not divide N, the peaks spread slightly. The continued-fraction step in the Shor lesson handles that."
        ),
      ],
    },
    {
      id: "variational",
      heading: "Pattern 7: variational loops",
      blocks: [
        p("Near-term machines are noisy and shallow, so a different pattern keeps the quantum circuit short. A parameterised circuit prepares a state |ψ(θ)⟩, the device measures the energy or cost E(θ), and a classical optimiser adjusts θ. This hybrid loop underlies VQE and QAOA."),
        p("A one-qubit example shows the whole mechanism. Let the energy be E(θ) = cos θ + 0.5 sin θ, which is what you would measure for a Hamiltonian H = Z + 0.5 X with the state cos(θ/2)|0⟩ + sin(θ/2)|1⟩. The exact minimum is −√(1 + 0.25) = −1.118."),
        example(
          "Gradient descent with the parameter-shift rule",
          "For gates of this form, the gradient can be computed from two extra circuit runs: dE/dθ = [E(θ + π/2) − E(θ − π/2)] / 2. This rule is standard background and I did not look it up here, but you can confirm it for this E by differentiating.",
          "Start at θ = 0, where E = 1. The gradient is [0.5 − (−0.5)]/2 = 0.5. With learning rate 0.4, the new θ is −0.2.",
          "Energy after steps 1 to 10: 0.881, 0.660, 0.299, −0.178, −0.633, −0.923, −1.051, −1.097, −1.112, −1.116.",
          "After ten steps the energy is within 0.002 of the exact minimum −1.118."
        ),
        p("On real hardware each energy value is estimated from shots, so each gradient has statistical noise of order 1/√shots, as the measurement lessons computed. The loop works with noisy gradients, but needs many shots and careful step sizes."),
        callout("What can go wrong", "Optimisers can get stuck in local minima, and for large circuits the gradients can become extremely small (often called barren plateaus). These are widely discussed problems that I mention as background, not as results I checked."),
      ],
    },
    {
      id: "simulate",
      heading: "Pattern 8: Hamiltonian simulation",
      blocks: [
        p("Simulating a quantum system’s time evolution e^(−iHt) is the oldest motivation for quantum computers and the basis of chemistry and materials applications. The usual approach splits H into pieces you can implement and alternates between them in small steps, the Trotter method. The simulation lesson works through the errors and costs with numbers. Here the point is the pattern: simulation provides the unitary, and phase estimation reads out energies from it."),
      ],
    },
    {
      id: "trotter",
      heading: "Trotter error in numbers",
      blocks: [
        p("To see the simulation pattern concretely, take one qubit with H = X + Z and evolve |0⟩ for time t = 1. The exact evolution is e^(−iHt). The Trotter approximation replaces it by r repetitions of e^(−iX/r) followed by e^(−iZ/r), because X and Z do not commute and cannot be exponentiated separately without error."),
        table(
          ["Steps r", "Infidelity 1 − |⟨exact|approx⟩|²", "Operator-norm error"],
          [
            ["1", "0.406", "0.799"],
            ["2", "0.0794", "0.362"],
            ["4", "0.0175", "0.176"],
            ["8", "0.00413", "0.0875"],
            ["16", "0.00100", "0.0437"],
            ["32", "0.000247", "0.0218"],
          ],
          "First-order Trotter error for H = X + Z at t = 1, computed with numpy."
        ),
        p("Each doubling of r halves the operator error and cuts the infidelity about fourfold, matching the standard picture that the first-order error shrinks like 1/r. The price is circuit depth: r steps use r times as many gates. For a large system the same trade-off decides how many gates a simulation needs, which is why the simulation lesson spends time on higher-order formulas."),
      ],
    },
    {
      id: "reading",
      heading: "Reading three algorithms with the four questions",
      blocks: [
        p("Here is the four-question method applied to three algorithms from this course. The point is to practise recognising structure, not to repeat the full algorithms."),
        table(
          ["Question", "Grover", "Shor (period finding)", "VQE"],
          [
            ["What is in superposition?", "All N inputs, equally", "All values of x in the counting register", "Nothing special: a parameterised state |ψ(θ)⟩"],
            ["What does the oracle or unitary encode?", "A phase flip on the marked item", "Modular exponentiation a^x mod N", "The ansatz circuit; the Hamiltonian is measured"],
            ["Where does interference happen?", "In each reflection about the average", "In the inverse Fourier transform", "Inside the ansatz; the output is an expectation value"],
            ["What is measured?", "The register, expecting the marked item", "The counting register, giving a multiple of N/r", "Pauli terms of H, many shots each"],
            ["Which pattern?", "Amplitude amplification", "Phase estimation and Fourier sampling", "Variational loop"],
            ["Typical gain", "Quadratic", "Superpolynomial over the best known classical factoring methods", "None proven"],
          ],
          "The same four questions applied to three algorithms. The gain row is a summary of the standard picture from the earlier lessons."
        ),
        h3("A cost model: counting qubits"),
        p("Another useful habit is counting the resources each pattern needs. These counts follow from the circuits described above."),
        table(
          ["Pattern", "Qubits", "Oracle or unitary uses"],
          [
            ["Deutsch–Jozsa / Bernstein–Vazirani, n-bit input", "n + 1 (one helper in |−⟩)", "1"],
            ["Amplitude amplification with a", "Qubits of the base circuit", "About (π/4)/√a rounds"],
            ["Phase estimation with t bits", "t counting qubits plus the qubits of U", "About 2ᵗ − 1 applications of U in total"],
            ["Variational loop", "Qubits of the ansatz", "Many circuit runs: shots × parameters × iterations"],
          ],
          "Rough resource counts. For phase estimation, 1 + 2 + … + 2ᵗ⁻¹ = 2ᵗ − 1 applications of U."
        ),
        p("The phase estimation count is worth checking: with t = 4, the blocks use U, U², U⁴ and U⁸, which is 1 + 2 + 4 + 8 = 15 = 2⁴ − 1 applications. For 10 bits of precision that is 1,023 applications. This is why precision is the main cost driver and why error rates matter so much for the long circuits."),
        example(
          "Variational loop cost",
          "Suppose a circuit has 20 parameters, each gradient entry needs two shifted circuits, and each circuit is run 1,000 times.",
          "One gradient costs 20 × 2 × 1,000 = 40,000 shots. One hundred iterations cost 4,000,000 shots.",
          "At 1,000 shots per second this is about 4,000 seconds, a little over an hour, before counting queueing or error mitigation. The numbers are illustrative, not measured on a real device."
        ),
      ],
    },
    {
      id: "choose",
      heading: "Choosing a pattern",
      blocks: [
        table(
          ["If your problem looks like…", "Think about…", "Typical gain"],
          [
            ["Decide a global property of a function with a promise", "Hadamard sandwich with kickback", "Few queries; mostly educational"],
            ["Find an item among many with a checkable test", "Amplitude amplification", "Quadratic: about √ of the classical tries"],
            ["Hidden period or group structure", "Fourier sampling plus classical post-processing", "Exponential in specific cases such as factoring"],
            ["Find an eigenvalue of a unitary", "Phase estimation", "Precision ε costs about 1/ε uses of U"],
            ["Ground-state energy on a small noisy device", "Variational loop", "No proven advantage; heuristic"],
            ["Dynamics of a quantum system", "Hamiltonian simulation", "Believed large, depends on system and precision"],
            ["Count the solutions", "Amplitude estimation (amplification + phase estimation)", "Quadratic over classical sampling"],
          ],
          "A pattern selector. The gains column is my summary of the standard picture, and the “believed” entries are not proven."
        ),
        p("Reading an algorithm usually means answering four questions. What is in superposition? What does the oracle or unitary encode? Where does the interference happen? And what is measured at the end? Try this on Grover (amplification), Shor (period finding with phase estimation) and VQE (a variational loop), and the structure becomes visible."),
      ],
    },
    {
      id: "trotter-experiment",
      heading: "An experiment: how fast does Trotter error shrink?",
      blocks: [
        p("The simulation pattern replaces the evolution under a sum of non-commuting terms with a product of evolutions under each term. The accuracy depends on how many small steps you take and on the order of the product formula. Rather than quote the textbook scaling, I measured it. I wrote a NumPy experiment on a two-qubit Hamiltonian made of three non-commuting terms: H = 0.7 X⊗X + 0.5 Z⊗I + 0.3 I⊗Z, evolved for total time t = 1. The reference is the exact matrix exponential. For each number of steps r, I built the first-order (Lie–Trotter) product and the second-order symmetric (Strang) product and measured the operator-norm distance to the exact evolution."),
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
          "Operator-norm error of product formulas for H = 0.7 X⊗X + 0.5 Z⊗I + 0.3 I⊗Z at t = 1. My own NumPy experiment."),
        p("The pattern in the columns is the whole story. Doubling the number of steps halves the first-order error, because the error falls like 1/r. It quarters the second-order error, because that falls like 1/r². In the table, going from 8 to 16 steps takes the first-order error from 0.0576 to 0.0288 (a factor of 2.0) and the second-order error from 0.00214 to 0.000535 (a factor of 4.0)."),
        h3("What it costs to reach a target accuracy"),
        p("Suppose you want an error of 0.001. Fitting the table gives first-order error ≈ 0.4936/r and second-order error ≈ 0.1475/r². Solving for r:"),
        math([
          "first order:  r ≈ 0.4936 / 0.001 ≈ 494 steps, each with 3 exponentials: about 1,480 exponentials",
          "second order: r ≈ √(0.1475 / 0.001) ≈ 12.1, so 13 steps, about 4 exponentials per step after merging neighbours: about 52 exponentials",
        ], "My own estimate from the fitted scalings. The merge assumes that the half-steps at the ends of neighbouring steps combine into one, a standard compiler trick."),
        p("That is a saving of roughly thirty times in the number of exponentials for the same accuracy, on this tiny example. The saving grows as the target error shrinks, because the exponents differ. Higher-order formulas exist and have still better scaling, at the price of more complicated step structure, which is why the choice of formula is a real design decision and not a detail."),
        callout("Why this matters for hardware", "Every exponential becomes several gates, and the circuit depth sets how much noise you accumulate. A better product formula is as valuable as a better qubit, because it lets you reach a given accuracy with a shallower circuit. This is the same trade-off that appears in the Grover noise study elsewhere on this site: do the least work that gets the answer."),
      ],
    },
    {
      id: "shot-budget",
      heading: "The shot budget behind the variational pattern",
      blocks: [
        p("The variational pattern does not read out a state. It estimates a number, such as an energy, by averaging many measurements. The accuracy of an average of N independent shots is about σ/√N, where σ is the standard deviation of a single shot. To reach accuracy ε you therefore need about (σ/ε)² shots, and that is expensive when ε is small."),
        table(
          ["Target accuracy ε", "Shots needed if σ = 1", "Shots needed if σ = 0.1"],
          [
            ["0.1", "100", "1"],
            ["0.01", "10,000", "100"],
            ["0.0016", "390,625", "3,906"],
            ["0.001", "1,000,000", "10,000"],
          ],
          "Shots needed to reach accuracy ε: N ≈ (σ/ε)². My own arithmetic; σ is the standard deviation of a single-shot result for the measured quantity, in the same units as ε."),
        p("The value 0.0016 appears because chemistry often quotes chemical accuracy as about 1.6 milliHartree, roughly one kilocalorie per mole. That figure is from my general knowledge of the field and I did not open a source for it here. A molecular Hamiltonian is a sum of many Pauli terms, and each group of terms needs its own measurements, so the totals multiply by the number of groups. A hundred groups at 390,625 shots each is 39 million shots for a single energy evaluation, and an optimiser needs hundreds of evaluations."),
        p("This arithmetic explains two things that surprise newcomers. First, why variational algorithms run for hours or days on cloud hardware even for small molecules. Second, why researchers work on reducing the variance σ, by grouping commuting terms, by choosing better measurement bases, or by classical shadows, which are covered in our dictionary."),
        callout("The quadratic cost of precision", "Ten times more accuracy costs a hundred times more shots. That is the same square-root law as for any polling or sampling, and it is why a quantum method that reads out its answer by sampling carries a built-in cost that phase estimation, which reads digits directly, does not."),
      ],
    },
    {
      id: "pattern-summary",
      heading: "A one-page summary of the patterns",
      blocks: [
        p("Putting the patterns side by side makes their trade-offs clear. The last column is my own qualitative judgement from the lessons on this site."),
        table(
          ["Pattern", "Main resource", "Typical gain", "Needs error correction?"],
          [
            ["Oracle with phase kickback", "One or a few oracle calls", "Query savings in promise problems", "No, for small instances"],
            ["Interference (Hadamard sandwich)", "Shallow circuits", "Turns phases into bits", "No"],
            ["Amplitude amplification", "About √(N/M) oracle iterations", "Quadratic", "Practically yes at large N"],
            ["Phase estimation and QFT", "2^t controlled-U applications for t bits", "Superpolynomial in some uses", "Yes"],
            ["Variational loop", "Millions of shots, shallow circuits", "Unproven", "No, but noise limits accuracy"],
            ["Product-formula simulation", "Steps × terms exponentials", "Exponential memory savings, in principle", "Yes for useful sizes"],
          ],
          "Six algorithm design patterns and what each costs."),
        p("The table shows a divide that organises the whole field. Patterns in the upper rows run on today's noisy devices, but their gains are limited or unproven. Patterns in the lower half promise much larger gains but need the error-corrected machines that are still being built. The roadmaps of hardware companies are, in effect, plans to move from the first group to the second."),
        h3("Anti-patterns to avoid"),
        ul(
          "Choosing a pattern because it sounds quantum, without checking the classical alternative.",
          "Counting qubits and ignoring depth. A circuit that fits in 20 qubits but needs a million gates is out of reach.",
          "Ignoring the cost of the oracle. In most real problems building the oracle is the hard part.",
          "Quoting a speed-up without the comparison class: deterministic classical, randomised classical or best-known classical.",
          "Loading data as if it were free. Preparing a state from classical data can cost as much as the saved computation.",
        ),
        p("These are the same questions a reviewer would ask of any claimed quantum advantage, and asking them of your own design is the quickest way to find its weak point before the hardware does."),
      ],
    },
    {
      id: "pick-pattern-example",
      heading: "Worked example: choosing a pattern for a real question",
      blocks: [
        p("Suppose a colleague asks whether a quantum computer could help find which of one million configurations of a production schedule has the lowest cost. Run the questions from this lesson in order. First, is there structure? A schedule cost has no promise like 'balanced or constant', so the Deutsch–Jozsa pattern does not apply. Second, is there a checkable property? Yes: given a schedule you can compute its cost, so an oracle that marks 'cost below a threshold' can be built. That points to amplitude amplification."),
        p("Third, what is the gain? For N = 1,048,576 configurations and one good answer, about 804 iterations against roughly 524,288 classical checks (see the Grover lesson table). Fourth, what is the catch? Each iteration must evaluate the whole cost function reversibly, and the machine must be error-corrected to run 804 iterations of a deep oracle. Fifth, the classical alternative: a good classical heuristic or an integer-programming solver often finds a near-optimal schedule without checking all configurations at all, so the real comparison is not against brute force."),
        p("The honest conclusion is: the pattern fits, the quadratic gain is real in principle, but today it does not beat strong classical solvers, and it needs hardware that does not yet exist at that scale. Writing that paragraph is the practical skill this lesson is meant to build. It is also the most useful thing a quantum-literate engineer can say in a meeting full of enthusiasm."),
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
          ["For Deutsch–Jozsa with n = 3 and f(x) = 1 for all x, what is P(000)?", "All signs are −1, the average is −1, and P = 1. This f is constant."],
          ["For n = 2 (N = 4) with f(x) = 1 only for x = 3, what is P(00)?", "Signs sum to 3 − 1 = 2, the average is 0.5, so P = 0.25. It is neither constant nor balanced."],
          ["Why does phase kickback need the target qubit in |−⟩?", "Because XOR with 1 swaps the terms of |−⟩, which only multiplies it by −1. A |0⟩ target would become entangled instead."],
          ["Compute θ for a = 0.04, and the best number of rounds.", "θ = arcsin 0.2 = 0.2014. Best k satisfies (2k+1)θ ≈ π/2, so k ≈ 3.4, so k = 3. P = sin²(7 × 0.2014) = 0.974."],
          ["With a = 0.1, what is the probability after 3 rounds?", "sin²(7 × 0.3218) = 0.603."],
          ["With 3 counting qubits, how many outcomes are there and what is the spacing?", "8 outcomes, spacing 1/8 = 0.125."],
          ["Phase estimation returns m = 3 with t = 4. What is the estimate of φ?", "3/16 = 0.1875."],
          ["Compute the energy for E(θ) = cos θ + 0.5 sin θ at θ = π/2.", "0 + 0.5 = 0.5."],
          ["Why is the parameter-shift gradient at θ = 0 equal to 0.5?", "[E(π/2) − E(−π/2)]/2 = [0.5 − (−0.5)]/2 = 0.5. It matches dE/dθ = −sin θ + 0.5 cos θ = 0.5."],
          ["Name the pattern behind each: Grover, Shor, VQE.", "Amplitude amplification, Fourier sampling with phase estimation, a variational loop."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum Amplitude Amplification and Estimation", url: "https://arxiv.org/abs/quant-ph/0005055", publisher: "arXiv quant-ph/0005055, G. Brassard, P. Høyer, M. Mosca and A. Tapp", note: "Abstract opened. About 1/√a rounds against 1/a, generalising Grover search, plus amplitude estimation and approximate counting." },
    { title: "Quantum Algorithms Revisited", url: "https://arxiv.org/abs/quant-ph/9708016", publisher: "arXiv quant-ph/9708016, R. Cleve, A. Ekert, C. Macchiavello and M. Mosca", note: "Abstract opened. Multi-particle interference, a common pattern, and algorithms as instances of quantum phase estimation." },
  ],
};
