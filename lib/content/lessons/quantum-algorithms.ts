import type { Lesson } from "../lessonTypes";
import { p, h3, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const algorithmsLesson: Lesson = {
  slug: "quantum-algorithms",
  level: 3,
  levelTitle: "Algorithms",
  title: "Quantum Algorithms",
  seoTitle: "Quantum Algorithms Explained: Deutsch–Jozsa, Simon, QFT, Phase Estimation and Limits",
  description:
    "A guided tour of quantum algorithms with worked examples: what kind of speed-up each gives, Deutsch–Jozsa, Simon, the quantum Fourier transform, phase estimation, simulation with Trotter steps, amplitude estimation, variational methods, the fine print of HHL, and what provably cannot be sped up.",
  intro: [
    "A quantum algorithm is a recipe for choosing a circuit so that interference concentrates probability on a useful answer. Dozens of such recipes exist, and they fall into a small number of families. This lesson maps the landscape, works through the foundational ones in enough detail that you can reproduce the arithmetic, and is explicit about which speed-ups are proven, which are conjectured and which come with fine print that popular articles omit.",
    "The next two lessons treat the two most famous algorithms, Shor’s and Grover’s, in full. Here we build the toolkit they rely on: oracles and query complexity, the quantum Fourier transform, and phase estimation. We also look at simulation of quantum systems, amplitude estimation and variational methods, and at the limits that rule out the most optimistic claims.",
    "You should be comfortable with gates, superposition and entanglement from Level 2. Every numerical example below was checked by computing the circuit with matrices in NumPy, and the two circuit widgets let you run small versions yourself.",
  ],
  youWillLearn: [
    "The difference between oracle (query) speed-ups and end-to-end speed-ups.",
    "The main algorithm families and the size of speed-up each is known to give, as stated in Montanaro’s survey.",
    "Deutsch–Jozsa and Simon’s problem, worked by hand and in a circuit.",
    "The quantum Fourier transform and how phase estimation uses it, including the 4/π² success bound.",
    "How Trotterisation simulates dynamics, with its error scaling computed for a small example.",
    "What amplitude estimation gains over classical sampling, with the error bound of Brassard, Høyer, Mosca and Tapp.",
    "What variational algorithms do and why they are heuristic, and the four caveats attached to HHL.",
    "What the BBBV theorem says quantum computers cannot do for search.",
  ],
  prerequisites: [
    { slug: "quantum-gates", title: "Quantum Gates" },
    { slug: "superposition", title: "Superposition" },
    { slug: "entanglement", title: "Entanglement" },
  ],
  next: [
    { slug: "shors-algorithm", title: "Shor’s Algorithm" },
    { slug: "grovers-algorithm", title: "Grover’s Algorithm" },
    { slug: "deutsch-jozsa-algorithm", title: "The Deutsch-Jozsa Algorithm" },
    { slug: "quantum-fourier-transform", title: "The Quantum Fourier Transform" },
    { slug: "quantum-algorithm-design-patterns", title: "Quantum Algorithm Design Patterns" },
  ],
  checkedOn: "December 18, 2026",
  refsNote:
    "The explanations, worked examples and numbers in this lesson (Deutsch–Jozsa and Simon outcomes, the QFT matrix, phase-estimation distributions, Trotter errors, the variational minimum, the sampling and amplitude-estimation comparisons) were written and computed for this site in NumPy 2.5.3. The circuit widgets are QuantumAtlas simulations. Each reference below was opened on 18 December 2026, and its note says what was checked on that page; where a claim comes from the body of a paper rather than its abstract, the full PDF was opened and the note says so.",
  sections: [
    {
      id: "what",
      heading: "What counts as a quantum algorithm, and what counts as a speed-up",
      blocks: [
        p("A quantum algorithm specifies a family of circuits, one for each input size, together with a classical rule for interpreting the measurement results. Its cost is counted in the number of gates (time) and the number of qubits (space), as a function of the input size. A speed-up means that this cost grows more slowly than the cost of the best classical algorithm for the same task. Montanaro’s survey defines BQP, the class of problems a quantum computer can solve in polynomial time, as the quantum counterpart of the classical class P."),
        p("Speed-ups come in several sizes, and it is essential to say which one is meant."),
        table(
          ["Kind of speed-up", "Meaning", "Example"],
          [
            ["Super-polynomial", "Quantum cost is polynomial, the best known classical cost is not", "Shor’s factoring, O((log N)³) in Montanaro’s survey"],
            ["Polynomial (often quadratic)", "Quantum cost is, say, the square root of the classical cost", "Grover search: about N/2 classical looks versus O(√N) quantum steps"],
            ["Query separation", "Fewer calls to a black-box function, proven for the oracle model", "Deutsch–Jozsa, Simon"],
            ["Heuristic", "Works on some instances, with no proof of a general advantage", "Variational eigensolvers; the adiabatic algorithm, which Montanaro notes lacks rigorous worst-case runtime bounds"],
          ],
          "Kinds of quantum advantage. The kind matters more than the headline."
        ),
        h3("Oracles and query complexity"),
        p("Many foundational results are stated in the query model. A black box, the oracle, computes a function f. The algorithm may call it, but cannot look inside, and the cost is the number of calls. The IBM Quantum Learning course introduces Deutsch–Jozsa and Simon in exactly this model. Its value is that lower bounds can be proved there, as the Simon lesson does for probabilistic classical algorithms. The price is that the results describe the oracle, not the real world: when the oracle is replaced by an actual circuit, a smart classical algorithm may exploit its structure and the separation can vanish. The IBM course itself calls Simon’s problem somewhat artificial and of no practical importance."),
        callout("Why this matters for headlines", "A proven query separation is a mathematical fact about a model. An end-to-end speed-up on a real problem is a separate and harder claim. Shor’s algorithm is notable because it is the rare case where an actual, structured problem, factoring, has a super-polynomial gain over the best known classical method."),
      ],
    },
    {
      id: "landscape",
      heading: "The landscape in one table",
      blocks: [
        p("Ashley Montanaro’s survey ‘Quantum algorithms: an overview’ groups the known algorithms by application area: cryptography, search and optimisation, simulation of quantum systems, and solving large systems of linear equations. The table below summarises the speed-ups its full text states for each family."),
        table(
          ["Family", "Representative algorithms", "Stated speed-up", "Main caveat"],
          [
            ["Factoring and discrete logarithms", "Shor", "Super-polynomial: O((log N)³) for factoring N", "Needs a large fault-tolerant machine"],
            ["Search and optimisation", "Grover, amplitude amplification", "Quadratic: O(√N) evaluations of f", "Quadratic gains are easily eaten by overheads"],
            ["Simulation of quantum systems", "Digital and analogue simulation", "No efficient general classical algorithm is known", "Size of practical advantage is open"],
            ["Quantum walks", "Glued trees, element distinctness, formula evaluation", "Exponential for glued trees; polynomial for the others", "Exponential query speed-ups need a promise on the input"],
            ["Linear algebra", "HHL for linear systems", "poly(log N, κ) in the HHL abstract", "Sparsity, conditioning, state loading and limited output"],
            ["Adiabatic optimisation", "Adiabatic algorithm, annealing", "Unknown in general", "No rigorous worst-case runtime bounds"],
          ],
          "A summary of the families in Montanaro’s survey. The survey notes that exponential speed-ups in query complexity require a promise on the input."
        ),
        diagram("algo-landscape", "Rough sizes of speed-up for the main families. Position reflects what is proven or widely believed, not a forecast of when practical advantage arrives."),
        p("Two observations stand out. First, the number of fundamentally different ideas is small: Fourier transform and phase estimation, amplitude amplification, quantum walks, and simulation. Second, every large speed-up in the table depends on a hidden regularity in the problem (a period, a symmetry, a promise, a Hamiltonian) that interference can pick out. For search with no structure at all, the BBBV theorem discussed at the end of this lesson shows that a quadratic gain is the most a black-box quantum algorithm can get."),
      ],
    },
    {
      id: "deutsch-jozsa",
      heading: "Deutsch–Jozsa: the first exponential query separation",
      blocks: [
        p("The Deutsch problem from the previous level asked whether a one-bit function is constant or balanced. Deutsch and Jozsa generalised it to n bits. A function f maps n-bit strings to one bit, and you are promised that it is either constant (the same output for all 2ⁿ inputs) or balanced (output 0 for exactly half the inputs and 1 for the other half). The task is to decide which."),
        p("The IBM course states that a deterministic classical algorithm needs 2ⁿ⁻¹ + 1 queries in the worst case, because the first 2ⁿ⁻¹ answers could all agree and still not settle the matter. The quantum circuit needs a single query."),
        ol(
          "Prepare n qubits in |0…0⟩ and one extra qubit in |1⟩. Apply H to all n + 1 qubits.",
          "Call the oracle. Because the extra qubit is in |−⟩, phase kickback gives the state (1/√2ⁿ) Σₓ (−1)^f(x) |x⟩.",
          "Apply H to the n input qubits and measure them. If the result is 0…0, f is constant. Any other result means f is balanced."
        ),
        example(
          "Why the all-zero outcome signals ‘constant’ (n = 3)",
          "After the oracle, the amplitude on the string 000 after the final Hadamards is (1/2ⁿ) Σₓ (−1)^f(x), the average of the signs. This is the overlap with the uniform state.",
          "If f is constant, every sign is the same, so the average is ±1 and the probability of 000 is 1.",
          "If f is balanced, half the signs are +1 and half are −1, so the average is exactly 0 and the probability of 000 is 0. Any other string is then observed.",
          "I checked numerically with n = 3: both constant functions give P(000) = 1, and the balanced functions f(x) = lowest bit of x, f(x) = parity of x and f(x) = [x < 4] all give P(000) = 0.",
          "So one query decides, with certainty, a question that needs up to 5 classical queries for n = 3 (2² + 1 = 5) and 2ⁿ⁻¹ + 1 queries in general."
        ),
        circuit({
          title: "Deutsch–Jozsa on three input qubits with f(x) = [x < 4]",
          n: 4,
          cols: [[g.X(3)], [g.H(0), g.H(1), g.H(2), g.H(3)], [g.CX(2, 3)], [g.X(3)], [g.H(0), g.H(1), g.H(2)]],
          measure: [0, 1, 2],
          shots: 1024,
          predict: "q0–q2 are the input, q3 the ancilla in |−⟩. With x = q0 + 2·q1 + 4·q2, f(x) = 1 exactly when q2 = 0, which the oracle builds as a CNOT from q2 followed by X on the ancilla. f is balanced. Which string appears, with q0 on the right?",
          explain: "Every shot shows 100: q2 = 1, q1 = 0, q0 = 0. The probability of 000 is exactly 0, as the averaging argument predicts for a balanced function. Remove the CNOT (leaving only X on the ancilla, a constant function) and every shot shows 000. QuantumAtlas simulation; only q0–q2 are measured.",
        }),
        callout("How impressive is it really?", "The IBM course points out that a randomised classical algorithm does well here: query k random inputs and answer ‘constant’ only if all answers agree. A balanced function fools it with probability about 2^(−k+1), so k = 11 queries give an error near 0.001, and the course quotes a success probability above 99.9%. The large separation is only against deterministic classical algorithms, and the problem was chosen to showcase the quantum method, not to be useful."),
      ],
    },
    {
      id: "simon",
      heading: "Simon’s problem: the idea behind Shor",
      blocks: [
        p("Simon’s problem is the first oracle problem in the IBM course where a quantum computer gets an exponential advantage even over probabilistic classical algorithms. A function f from n bits to m bits has a hidden string s with the property f(x) = f(y) exactly when y = x or y = x ⊕ s. When s is not all zeros, the function is two-to-one and the collisions are determined by s. The goal is to find s."),
        p("Classically you must essentially find a collision. The IBM course proves that any probabilistic classical algorithm making fewer than 2^(n/2 − 1) − 1 queries fails with probability at least ½; for n = 20 that is 511 queries. The quantum algorithm needs a number of queries linear in n, and the course describes the technique as the one that inspired Peter Shor’s factoring algorithm."),
        ol(
          "Prepare (1/√2ⁿ) Σₓ |x⟩|0⟩ with Hadamards.",
          "Query the oracle to get (1/√2ⁿ) Σₓ |x⟩|f(x)⟩.",
          "Measure the second register (or simply ignore it). This leaves the first register in an equal superposition of two strings: (|x₀⟩ + |x₀ ⊕ s⟩)/√2 for a random x₀.",
          "Apply Hadamards to the first register and measure. The outcome y is uniformly random among strings satisfying y · s = 0 (mod 2).",
          "Repeat k = n + r times, stack the outcomes into a matrix and solve for its null space mod 2 by Gaussian elimination. The IBM course shows that the chance of recovering s is then at least 1 − 2^(−r); with r = 10 that is above 0.999."
        ),
        example(
          "Simon with n = 2 and s = 11",
          "Take f(00) = f(11) = 0 and f(01) = f(10) = 1. Then f(x) = f(x ⊕ 11) for every x, so s = 11.",
          "Measure the second register. With outcome 0 the first register is (|00⟩ + |11⟩)/√2. With outcome 1 it is (|01⟩ + |10⟩)/√2.",
          "Apply H ⊗ H. In both cases the amplitude is concentrated on the strings 00 and 11, each with probability ½. I confirmed this numerically.",
          "Those are exactly the strings y with y · 11 = y₁ ⊕ y₂ = 0. The outcome 00 tells you nothing, but the outcome 11 gives the equation y · s = 0 with y = 11, which says s₁ ⊕ s₂ = 0, so s = 11 (since s ≠ 00).",
          "Each run gives a useful equation with probability ½, so a few runs suffice."
        ),
        p("The key move is the same as in Shor’s algorithm: build a superposition that has the hidden regularity (the shift s, or a period) built into its structure, then use a Fourier transform, here a Hadamard transform over bit strings, to make the regularity visible. Shor replaced the group of bit strings under ⊕ with the integers under addition, and the Hadamard transform with the quantum Fourier transform."),
      ],
    },
    {
      id: "qft",
      heading: "The quantum Fourier transform",
      blocks: [
        p("The discrete Fourier transform takes a list of N numbers and re-expresses it in terms of waves of different frequencies. The quantum Fourier transform (QFT) does the same to the amplitudes of an n-qubit state, with N = 2ⁿ. It maps the basis state |j⟩ to a uniform superposition of all basis states with phases that wind around the circle at a speed proportional to j."),
        math(["QFT |j⟩ = (1/√N) Σ_k e^(2πi·jk/N) |k⟩"], "The quantum Fourier transform on N = 2ⁿ basis states."),
        p("It is unitary, so it is a legitimate gate. Its great advantage is cost. The IBM course builds it from Hadamards, controlled phase gates and swaps, calls the result essentially the fast Fourier transform in the form of a quantum circuit, and gives its size as O(n²). Counting directly, the standard circuit uses n Hadamards and n(n − 1)/2 controlled phases, n(n + 1)/2 gates before the swaps: 6 for n = 3 and 465 for n = 30, against 2³⁰ ≈ 1.07 × 10⁹ amplitudes transformed. The usual caveat applies: you cannot read out all N Fourier coefficients. The value of the QFT is that it turns hidden periodicity in the amplitudes into a sharp peak that a measurement can find."),
        diagram("qft-circuit", "The three-qubit QFT circuit. Each qubit gets a Hadamard followed by controlled phase rotations from the later qubits. Final SWAPs reverse the qubit order."),
        example(
          "The two-qubit QFT as a matrix",
          "For N = 4 the entries are (1/2)·i^(jk), since ω = e^(2πi/4) = i.",
          "Row j = 1 is (1/2)(1, i, −1, −i), row j = 2 is (1/2)(1, −1, 1, −1) and row j = 3 is (1/2)(1, −i, −1, i). I confirmed these entries by computing the matrix.",
          "Apply it to |1⟩, which is the second column of the matrix, (1/2)(1, i, −1, −i)ᵀ. The amplitudes all have size ½, so a measurement gives each outcome with probability ¼, but the phases step around by 90° each time.",
          "The input |1⟩ and the input |2⟩ give the same probabilities but different phase patterns. The QFT converts frequency information into phase patterns, and the next stage of an algorithm reads them with interference."
        ),
        callout("What the QFT is for", "It is rarely used on its own. It is the final step in algorithms that arrange a state whose amplitudes are periodic, so that the QFT turns the period into a peak. Shor’s algorithm and phase estimation both work this way. The dedicated QFT lesson works through the circuit gate by gate."),
      ],
    },
    {
      id: "qpe",
      heading: "Phase estimation",
      blocks: [
        p("Many problems reduce to the following. You have a unitary U and an eigenstate |u⟩ with U|u⟩ = e^(2πiφ)|u⟩, and you want the number φ between 0 and 1. Phase estimation finds φ to t binary digits using t extra qubits and one controlled use of U^(2^k) for each k."),
        diagram("qpe-circuit", "Phase estimation. The counting register picks up phases through controlled powers of U (phase kickback), and an inverse QFT turns the phases into the binary digits of φ."),
        ol(
          "Put t counting qubits in the uniform superposition, and the second register in the eigenstate |u⟩.",
          "For counting qubit k, apply controlled-U^(2^k). By phase kickback, counting qubit k acquires the phase e^(2πi·2^k·φ).",
          "The counting register now holds (1/√2ᵗ) Σ_j e^(2πi·φ·j)|j⟩, a Fourier-transform state with frequency φ.",
          "Apply the inverse QFT and measure the counting register. The most likely result is the integer closest to 2ᵗφ."
        ),
        example(
          "An exact case: φ = 3/8 with t = 3",
          "Since 3/8 = 0.011 in binary, 2ᵗφ = 8 × 3/8 = 3 is an integer, so the answer is exactly representable.",
          "After the controlled powers, the counting register holds (1/√8) Σ_j e^(2πi·3j/8)|j⟩, which is exactly the QFT of |3⟩.",
          "The inverse QFT therefore maps it to |3⟩ = |011⟩. The probability of reading 011 is 1, as I confirmed numerically.",
          "Read off the answer: 011 as a binary fraction is 0.011 = 3/8. ✓"
        ),
        circuit({
          title: "Phase estimation of φ = 3/8 with three counting qubits",
          n: 4,
          cols: [[g.X(3), g.H(0), g.H(1), g.H(2)], [g.CP(0, 3, (3 * Math.PI) / 4)], [g.CP(1, 3, (3 * Math.PI) / 2)], [g.CP(2, 3, 3 * Math.PI)], [g.SWAP(0, 2)], [g.H(0)], [g.CP(0, 1, -Math.PI / 2)], [g.H(1)], [g.CP(0, 2, -Math.PI / 4)], [g.CP(1, 2, -Math.PI / 2)], [g.H(2)]],
          measure: [0, 1, 2],
          shots: 1024,
          predict: "q3 holds |1⟩, an eigenstate of the phase gate with angle 2π·3/8 = 3π/4. Counting qubit k controls that gate raised to the power 2^k, so the angles are 3π/4, 3π/2 and 3π. The last six columns are the inverse QFT. With q0 on the right, what do q0–q2 read?",
          explain: "Every shot reads 011, the integer 3, so the estimate is 3/8 exactly. I simulated the same gate sequence in NumPy and the probability of 011 is 1 (the ancilla stays in |1⟩). Change the angles to those for φ = 1/3 and the result spreads over several strings, as in the next example. QuantumAtlas simulation; only q0–q2 are measured.",
        }),
        example(
          "An inexact case: φ = 1/3 with t = 3 and t = 6",
          "Now 2ᵗφ = 8/3 ≈ 2.67 is not an integer. The nearest integers are 3 and 2, and the best estimate is 3/8 = 0.375.",
          "The measured distribution with t = 3 peaks at 011 with probability 0.688, with 0.175 on 010 and the remaining 0.137 spread over the other six strings. So one shot gives the best 3-bit answer about 69% of the time.",
          "With t = 6, 2ᵗφ = 64/3 ≈ 21.3. The result 21 (010101) has probability 0.684 and its neighbour 22 has 0.171, and the estimate 21/64 = 0.328 compares with the true 0.3333.",
          "The IBM course proves the general guarantee these numbers illustrate: when φ is within 2^(−(t+1)) of some y/2ᵗ, that outcome has probability at least 4/π² ≈ 0.405, for every t, while any outcome off by at least 2^(−t) has probability at most ¼. Repeating the procedure and taking the most common answer makes a large error increasingly unlikely. Our 0.688 and 0.684 sit well above the 0.405 floor."
        ),
        p("Phase estimation is the workhorse of the field. The IBM course derives Shor’s algorithm from it, noting that for modular multiplication the powers U^(2^k) can be implemented efficiently by modular exponentiation rather than by repeating U. Applied to a time-evolution operator e^(−iHt), whose eigenvalues are e^(−iEt) for the energies E of H, it reads out energy levels. The cost is dominated by the controlled powers of U: the IBM course counts 2ᵗ − 1 controlled-U operations for t counting qubits when the powers are built by repetition, so each extra bit of precision doubles the work and the running time grows as 1/precision."),
      ],
    },
    {
      id: "simulation",
      heading: "Simulating quantum systems",
      blocks: [
        p("Montanaro’s survey notes that simulating quantum systems is the problem that originally motivated Feynman to ask whether a quantum computer could efficiently simulate quantum mechanics. The task is to approximate the time evolution e^(−iHt) of a Hamiltonian H, which lets you study dynamics, or, with phase estimation, find energy levels. Most Hamiltonians are sums of simple pieces, H = H₁ + H₂ + …, where each e^(−iHₖt) is easy to implement but the pieces do not commute, so e^(−i(H₁+H₂)t) differs from e^(−iH₁t)e^(−iH₂t)."),
        p("The Trotter–Suzuki approach splits the time t into n small steps and applies the pieces one after another in each step. As n grows, the error shrinks."),
        math(["e^(−i(A+B)t) ≈ ( e^(−iAt/n) e^(−iBt/n) )ⁿ", "e^(−i(A+B)t) ≈ ( e^(−iAt/2n) e^(−iBt/n) e^(−iAt/2n) )ⁿ"], "First-order and symmetric (second-order) product formulas. The numbers below show the first falling as 1/n and the second as 1/n² for a two-term example."),
        example(
          "Trotter error in numbers",
          "Take A = X, B = Z (which do not commute) and t = 1. Compare the exact e^(−i(X+Z)) with the product formula, measuring the error as the operator norm of the difference.",
          "First-order formula: n = 1 gives error 0.80, n = 2 gives 0.36, n = 4 gives 0.18, n = 8 gives 0.088, n = 16 gives 0.044 and n = 32 gives 0.022. The error halves each time n doubles, which is the 1/n scaling.",
          "Second-order formula: n = 1 gives 0.31, n = 2 gives 0.071, n = 4 gives 0.017 and n = 8 gives 0.0043. The error falls by about 4 each time n doubles, the 1/n² scaling.",
          "To reach an error of 0.01 the first-order rule needs n = 70 steps for this toy example (I computed 0.0100 at n = 70), whereas the second-order rule needs n = 6 (0.0076, against 0.011 at n = 5). Higher-order formulas and newer methods reduce the cost further."
        ),
        table(
          ["Steps n", "First-order error", "Second-order error", "First-order error × n"],
          [
            ["1", "0.799", "0.314", "0.80"],
            ["4", "0.176", "0.0173", "0.71"],
            ["16", "0.0437", "0.00107", "0.70"],
            ["64", "0.0109", "0.00007", "0.70"],
          ],
          "Computed operator-norm errors for e^(−i(X+Z)) at t = 1. The last column settling near 0.70 is the numerical signature of 1/n scaling."
        ),
        p("Montanaro’s survey states that no efficient general classical algorithm for quantum simulation is known, while the quantum simulation cost grows polynomially with system size, time and inverse accuracy. The honest qualification is about practice. The survey notes that classical molecular simulation is currently limited to molecules with 50 to 70 spin orbitals and quotes an estimate that a quantum computer with 100 logical qubits could perform chemistry calculations beyond classical reach. It also records that early Trotter-based estimates of chemistry run times seemed prohibitively long before later improvements. How large the practical advantage will be remains open."),
      ],
    },
    {
      id: "walks",
      heading: "Quantum walks and amplitude estimation",
      blocks: [
        p("Two more tools appear throughout the literature and are worth knowing by name."),
        h3("Quantum walks"),
        p("A random walk on a graph, where a particle moves to a random neighbour at each step, underlies many classical algorithms. Its quantum analogue lets amplitudes spread along the edges and interfere. Montanaro’s survey gives the clearest example of an exponential gap: on the glued-trees graph with a random cycle joining the two trees, a continuous-time quantum walk finds the exit in time O(log N) with probability at least 1/poly(log N), while any classical algorithm needs time of order N^(1/6). The same survey lists element distinctness among the applications of quantum walks, gives a formula-evaluation algorithm using slightly more than O(N^(1/2)) operations against a classical lower bound of N^0.753… for a wide class of formulas, and notes that for mixing times the quantum–classical separation is roughly quadratic and no more."),
        h3("Amplitude estimation"),
        p("Many practical tasks need a number, not a search: the probability of an event, or the expected value of a random quantity. Brassard, Høyer, Mosca and Tapp introduced amplitude estimation, which combines ideas from Grover’s and Shor’s algorithms. Theorem 12 of their paper says that with exactly M evaluations of the underlying procedure, the estimate ã of a success probability a satisfies |ã − a| ≤ 2π√(a(1 − a))/M + π²/M² with probability at least 8/π² ≈ 0.81. The error therefore falls as 1/M. Classical sampling has standard error √(a(1 − a)/M) after M samples, which falls only as 1/√M."),
        example(
          "What a quadratic gain means for Monte Carlo",
          "Suppose a = 0.5 must be estimated to accuracy ε = 10⁻³. Classical sampling needs a(1 − a)/ε² = 0.25 × 10⁶ = 250,000 samples for a standard error of 10⁻³.",
          "With M = 3,142 evaluations the amplitude-estimation bound is 2π × 0.5/3,142 + π²/3,142² ≈ 0.00100. So about 3,100 coherent evaluations do the job of 250,000 samples, an 80-fold saving at this accuracy, and the saving grows as ε shrinks.",
          "But each coherent evaluation is a quantum circuit that must run fault-tolerantly and in sequence. Suppose, purely as an illustration, that each quantum step were 10⁴ times slower than a classical sample on a GPU. Then a 1,000-fold reduction in steps (the rough 1/ε versus 1/ε² gap at ε = 10⁻³) would give a net factor of 1,000/10⁴ = 0.1, a loss.",
          "The break-even depends on the ratio of speeds and on the cost of the circuit that generates the samples. This is why such claims need a careful end-to-end resource estimate before they mean anything for practice. The 10⁴ ratio is mine, chosen only to show how the comparison works."
        ),
      ],
    },
    {
      id: "reading-claims",
      heading: "How to read an algorithm claim",
      blocks: [
        p("Every speed-up in this lesson comes with fine print, and four questions cover most of it. What is the input model: is it a function given as a black box, or an explicit dataset that must be loaded? What is the comparison: against the best classical algorithm, or against a weak one? What is the size of the gain: exponential, polynomial, or quadratic? And what is the end-to-end cost once error correction, state loading and readout are included? An answer that is clear on all four is worth taking seriously."),
      ],
    },
    {
      id: "variational",
      heading: "Variational algorithms: heuristics for noisy machines",
      blocks: [
        p("Phase estimation needs long, coherent circuits. Variational algorithms were proposed to do something useful with short circuits. An early example is the variational eigenvalue solver of Peruzzo and colleagues, which this lesson calls VQE (variational quantum eigensolver). Their abstract presents it as an alternative to quantum phase estimation, which requires fully coherent evolution, and says the method greatly reduces the requirements for coherent evolution by combining ansatz-based state preparation with classical optimisation. They computed the ground-state energy of the molecule He–H⁺ to within chemical accuracy on a small photonic quantum processor working together with a conventional computer."),
        p("The loop has four parts."),
        ol(
          "Choose a parameterised circuit (the ansatz) that prepares a trial state |ψ(θ)⟩.",
          "On the quantum computer, measure the expectation value E(θ) = ⟨ψ(θ)|H|ψ(θ)⟩, estimated from many shots of a few measurement settings.",
          "On a classical computer, use an optimiser to propose new parameters θ.",
          "Repeat until the energy stops decreasing."
        ),
        p("The variational principle guarantees that E(θ) is never below the true ground-state energy, because any state is a mixture of eigenstates with energies at or above the lowest one. So a lower estimate is a better one, and the quantum computer is used only to evaluate the energy of an entangled trial state."),
        example(
          "A one-parameter variational problem",
          "Let H = Z + 0.5·X on one qubit and the ansatz |ψ(θ)⟩ = Ry(θ)|0⟩ = cos(θ/2)|0⟩ + sin(θ/2)|1⟩.",
          "The expectation values are ⟨Z⟩ = cos θ and ⟨X⟩ = sin θ, so E(θ) = cos θ + 0.5 sin θ.",
          "The minimum is where the derivative vanishes: −sin θ + 0.5 cos θ = 0, giving tan θ = 0.5 on the branch that gives a minimum, θ = π + arctan(0.5) ≈ 3.605 rad. Then E = −√(1 + 0.25) = −1.118. A grid search over 100,001 angles finds the same minimum.",
          "The eigenvalues of H are ±√(1² + 0.5²) = ±1.118, so this one-parameter ansatz reaches the exact ground-state energy here.",
          "For molecules, the ansatz has many parameters and the energy surface can have many local minima, so the optimiser may get stuck. This is the central difficulty."
        ),
        callout("What is and is not known", "Variational algorithms are heuristics. The Peruzzo et al. abstract reports a demonstration on one small molecule; it does not claim a proof of advantage. Noise, optimisation difficulties and the number of measurement shots needed are real obstacles. Montanaro’s survey makes the parallel point for the adiabatic algorithm, which lacks general, rigorous worst-case bounds on its running time. Both are best treated as tools for exploring small systems, not as an established path to quantum advantage."),
      ],
    },
    {
      id: "hhl",
      heading: "Linear systems and the fine print",
      blocks: [
        p("In November 2008 Harrow, Hassidim and Lloyd (HHL) posted a quantum algorithm for linear systems A x = b. Their abstract considers a sparse N × N matrix A with condition number κ and a vector b, and targets not x itself but an approximation of the expectation value of some operator on x, such as x†Mx. For that task it claims a running time of poly(log N, κ), against O(N√κ) for the best classical method they cite for finding x and estimating x†Mx."),
        p("Scott Aaronson’s 2015 essay ‘Read the fine print’, written for Nature Physics, sets out four caveats; Montanaro’s survey cites it on the same question. In the essay’s terms they are as follows."),
        ol(
          "State preparation. The vector b must be loaded quickly as a quantum state |b⟩. If it cannot, the exponential speed-up vanishes in the very first step. Aaronson mentions a uniform b, or a quantum RAM holding data with extra structure, as cases where loading is fast.",
          "Applying e^(−iAt). The algorithm needs this unitary efficiently. For a sparse A with s non-zero entries per row the cost grows nearly linearly with s; if it took time polynomial in n, the speed-up would disappear.",
          "Conditioning. A must be well conditioned. The running time grows nearly linearly with κ, the ratio of the largest to smallest eigenvalue magnitudes, so a κ that grows polynomially with n removes the advantage. The essay summarises the cost as roughly log(n)·κs/ε for error ε.",
          "Limited output. The result is a quantum state |x⟩, not the vector x. Learning one specific entry generally takes roughly n repetitions, which again removes the speed-up."
        ),
        example(
          "Why the output limitation matters",
          "Suppose N = 2³⁰ ≈ 1.07 × 10⁹, the solution state |x⟩ lives on 30 qubits, and you want the whole vector of about 10⁹ numbers.",
          "Each measurement of |x⟩ gives one index, sampled with probability |xᵢ|². Seeing every index even once takes at least N measurements, so estimating all entries costs at least of order 10⁹ runs and the polylogarithmic runtime is lost.",
          "If instead you need one number, such as the expectation value x†Mx that the HHL abstract targets, the number of repetitions depends on the accuracy you need, not on N, and the gain can survive.",
          "So HHL is a subroutine for questions about the solution, not a general-purpose solver."
        ),
        p("The essay also warns that a quantum speed-up is only as good as the classical comparison. For one proposed application Aaronson notes that the authors could not find a fast classical algorithm, which is weaker than showing none exists; for a proposed quantum classifier, he notes that once the conditions needed to prepare the input states are spelled out, a classical random-sampling algorithm exists that is at most quadratically slower. The practical lesson is to always ask what the input is, how it is loaded, what exactly is read out, and what a classical algorithm with the same data access could do."),
      ],
    },
    {
      id: "limits",
      heading: "What quantum computers provably cannot do",
      blocks: [
        p("Knowing the limits is as important as knowing the successes. Bennett, Bernstein, Brassard and Vazirani (BBBV), in a paper posted on 1 January 1997, asked whether quantum computers could solve all of NP efficiently, given Shor’s results. Their abstract states that relative to a uniformly random oracle, with probability 1, NP cannot be solved on a quantum Turing machine in time o(2^(n/2)). It adds that this bound is tight, because Grover’s work shows NP can be accepted relative to any oracle in O(2^(n/2)) time."),
        p("Grover’s own abstract frames the matching upper bound as search: a classical algorithm needs to look at about N/2 items to find a marked one with probability ½, while the quantum algorithm takes O(√N) steps, within a small constant factor of the fastest possible quantum algorithm. Montanaro’s survey adds that Grover’s query count cannot be improved by even one query at the same success probability, a result it attributes to Zalka."),
        example(
          "What the bound means in numbers",
          "Search over n = 40 bits: N = 2⁴⁰ ≈ 1.1 × 10¹² candidates. A classical search expects about N/2 ≈ 5.5 × 10¹¹ looks.",
          "Grover needs about (π/4)√N ≈ 0.785 × 1.05 × 10⁶ ≈ 8.2 × 10⁵ oracle calls. The π/4 constant is what the rotation picture gives; I checked it by simulation for N = 1,024 with one marked item, where 25 iterations (against (π/4)√1024 ≈ 25.1) give success probability 0.9995.",
          "BBBV says no black-box quantum algorithm can do asymptotically better than order 2^(n/2) ≈ 10⁶ here. Adding 10 bits to n multiplies the quantum cost by 2⁵ = 32, so the work still grows exponentially in n, just at half the rate."
        ),
        p("The result is a relativised one. It shows that no algorithm treating the problem as a black box can do better than quadratic. It does not rule out an algorithm that exploits the internal structure of a particular NP-complete problem; it says that such an algorithm would have to use that structure."),
        table(
          ["Common claim", "What is actually known"],
          [
            ["Quantum computers solve NP-hard problems quickly", "Black-box search is limited to a quadratic gain (BBBV, 1997); no structured polynomial-time quantum algorithm for an NP-complete problem appears in Montanaro’s survey"],
            ["Quantum computers try all possibilities at once", "Measurement returns one outcome; algorithms must use interference to make the useful outcome likely"],
            ["Every problem speeds up", "Speed-ups need structure, and exponential query speed-ups need a promise on the input (Montanaro)"],
            ["Quantum computing breaks all cryptography", "Shor’s algorithm targets factoring and discrete logarithms; against symmetric keys, Grover’s quadratic search means a 2ᵏ key space falls in about 2^(k/2) steps, so doubling k restores the margin"],
          ]
        ),
        p("The Level 5 lesson on complexity theory explains BQP and its relation to the classical classes in more depth."),
      ],
    },
    {
      id: "patterns",
      heading: "How to evaluate any quantum algorithm claim",
      blocks: [
        p("The families above give a way to cross-examine a claim. Use these questions."),
        ol(
          "Which family is it, and what size of speed-up does that family offer? A quadratic claim is believable for search. An exponential claim for optimisation should raise questions.",
          "What is the hidden structure? If you cannot name the regularity that interference exploits, be sceptical.",
          "Is it an oracle result or end-to-end? If an oracle is used, what does it cost to build?",
          "How is the input loaded, and what is read out? Count these costs, as Aaronson’s first and fourth caveats ask.",
          "What does the best classical algorithm do, including heuristics? A speed-up over brute force is not a speed-up over the best classical method.",
          "How many logical qubits and operations are needed, and on what error model? An algorithm that needs 10⁹ operations needs error correction."
        ),
        example(
          "A checklist applied to a hypothetical claim",
          "Suppose a vendor announces ‘quantum portfolio optimisation’. Family: optimisation, so the safe expectation is at most a quadratic speed-up from Grover-type amplitude amplification, unless a specific structure is identified.",
          "Structure: ask which hidden regularity the method exploits. If the answer is ‘none, it is a variational heuristic’, the claim falls in the heuristic row of the first table, with no proven advantage.",
          "Input and output: a list of assets and their statistics is a small classical dataset, so loading is not the bottleneck, and the output is a list of weights, a classical object of the same size. The HHL caveats about loading and readout matter less here than the comparison with classical solvers.",
          "Classical baseline: the claim must be compared with the best classical optimiser on the same instances, not with brute-force enumeration.",
          "Verdict: without a named structure and a benchmark against a strong classical solver, the claim tells you very little. Ask for both."
        ),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["All quantum algorithms give exponential speed-ups", "Only a few do. The most general, Grover, gives a quadratic one, which BBBV show is optimal for black-box search."],
            ["A query separation is a real-world speed-up", "It is a statement about an oracle model. Real problems must supply a concrete oracle circuit, and the IBM course calls Simon’s problem artificial."],
            ["The QFT lets you read an exponentially large spectrum", "It converts hidden periodicity into a peak you can sample. It does not output all Fourier coefficients."],
            ["HHL solves Ax = b exponentially faster", "Only under four conditions, and it returns properties of the solution, not the solution vector."],
            ["Variational algorithms are proven to give quantum advantage", "They are heuristics. No general advantage has been proven."],
            ["Phase estimation always gives the exact phase", "Only when 2ᵗφ is an integer. Otherwise the best outcome has probability at least 4/π², and repetition is needed."],
            ["Quantum algorithms need no classical computation", "Every real algorithm has classical pre- and post-processing: Simon needs Gaussian elimination, Shor needs continued fractions, VQE needs an optimiser."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["How many queries does the Deutsch–Jozsa algorithm use for n = 20, and how many does a deterministic classical algorithm need in the worst case?", "One query. A deterministic classical algorithm needs 2¹⁹ + 1 = 524,289 queries in the worst case."],
          ["In Deutsch–Jozsa the final measurement gives 101. Is f constant or balanced?", "Balanced. A constant function would give 000 with certainty."],
          ["A randomised classical tester queries k = 12 random inputs. Roughly how often does a balanced function fool it?", "About 2^(−k+1) = 2⁻¹¹ ≈ 0.00049, so about once in 2,000 runs."],
          ["For Simon’s problem with n = 3, how many runs give at least a 1 − 2⁻⁵ chance of recovering s?", "k = n + r with r = 5, so 8 runs, giving at least 1 − 1/32 ≈ 0.969."],
          ["Write the 2-qubit QFT matrix row for j = 2.", "(1/2)(1, −1, 1, −1), since ω = i and ω^(2k) = (−1)^k."],
          ["In phase estimation with t = 4 counting qubits, φ = 5/16. What is measured?", "2ᵗφ = 5, so the outcome is 0101 with probability 1, and the binary fraction 0.0101 = 5/16."],
          ["In the phase-estimation widget, which controlled-phase angles would estimate φ = 1/4?", "2π·φ·2^k for k = 0, 1, 2: π/2, π and 2π. The last is the identity, and the counting register reads 010, the integer 2, so φ = 2/8 = 1/4."],
          ["With first-order Trotter steps, the error at n = 10 is 0.08. About what n gives 0.01?", "The error scales as 1/n, so n ≈ 80."],
          ["Using Theorem 12 of Brassard et al., what error bound do M = 10,000 evaluations give for a = 0.5?", "2π × 0.5/10,000 + π²/10⁸ ≈ 0.000314 + 0.0000001 ≈ 3.1 × 10⁻⁴, with probability at least 8/π² ≈ 0.81."],
          ["Name the four caveats of HHL.", "Fast preparation of |b⟩, efficient application of e^(−iAt) (for example sparse A), a small condition number κ, and output limited to properties of the state |x⟩."],
          ["What does the BBBV theorem say about searching 2ⁿ items?", "Relative to a random oracle, no quantum algorithm solves NP in time o(2^(n/2)), and Grover’s O(2^(n/2)) shows the bound is tight."],
          ["Why is VQE called a heuristic?", "It has no proof of reaching the true ground state or of beating classical methods. The optimisation can stall in local minima, and its demonstration was on a small molecule."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum algorithms: an overview", url: "https://arxiv.org/abs/1511.04206", publisher: "arXiv:1511.04206, A. Montanaro; npj Quantum Information (DOI 10.1038/npjqi.2015.23)", note: "Opened 18 December 2026. The abstract page lists the application areas only, so I also opened the full text at arxiv.org/pdf/1511.04206 and checked: Shor in O((log N)³), Grover’s O(√N) and the Zalka optimality remark, Feynman as the motivation for simulation, no efficient general classical simulation algorithm, the 50–70 spin-orbital and 100-logical-qubit statements, the glued-trees O(log N) versus N^(1/6) result, formula evaluation, the quadratic limit for mixing, the promise requirement for exponential query speed-ups, the HHL conditions citing Aaronson, the adiabatic algorithm’s lack of rigorous bounds, and the definition of BQP." },
    { title: "The Deutsch–Jozsa algorithm (Fundamentals of quantum algorithms)", url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm", publisher: "IBM Quantum Learning", note: "Opened 18 December 2026. The constant-or-balanced promise, the single query, the 2ⁿ⁻¹ + 1 deterministic worst case, the all-zeros rule, and the randomised algorithm with error about 2^(−k+1) and above 99.9% success for k = 11." },
    { title: "Simon’s algorithm (Fundamentals of quantum algorithms)", url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/simon-algorithm.md", publisher: "IBM Quantum Learning", note: "Opened 18 December 2026. The promise f(x) = f(y) iff y = x or y = x ⊕ s, outcomes uniform on y · s = 0, linear quantum query count, the classical bound of 2^(n/2 − 1) − 1 queries failing with probability at least ½, success at least 1 − 2^(−r) with n + r runs, Gaussian elimination, the remark that the problem is artificial, and that the technique inspired Shor." },
    { title: "The phase-estimation procedure (Fundamentals of quantum algorithms)", url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/phase-estimation-and-factoring/phase-estimation-procedure", publisher: "IBM Quantum Learning", note: "Opened 18 December 2026 (and its notebook version). QFT circuit of size O(m²) described as essentially the FFT in circuit form, the 4/π² ≈ 0.405 lower bound for the best outcome and the ¼ upper bound for outcomes off by 2^(−m) or more, 2^m − 1 controlled-U operations, and modular exponentiation as an efficient way to build powers of U for factoring." },
    { title: "Quantum Amplitude Amplification and Estimation", url: "https://arxiv.org/abs/quant-ph/0005055", publisher: "arXiv quant-ph/0005055, G. Brassard, P. Høyer, M. Mosca and A. Tapp (2000)", note: "Opened 18 December 2026. Abstract: amplitude amplification with about 1/√a applications versus 1/a classically, and amplitude estimation combining ideas from Grover and Shor. Also opened the full text at arxiv.org/pdf/quant-ph/0005055 and checked Theorem 12 in section 4: exactly M evaluations, |ã − a| ≤ 2πk√(a(1 − a))/M + k²π²/M², probability at least 8/π² for k = 1." },
    { title: "A variational eigenvalue solver on a quantum processor", url: "https://arxiv.org/abs/1304.3061", publisher: "arXiv:1304.3061, A. Peruzzo et al.; Nature Communications 5, 4213 (2014)", note: "Opened 18 December 2026. Abstract: an alternative to phase estimation that greatly reduces coherence requirements, ansatz plus classical optimisation, He–H⁺ ground-state energy to chemical accuracy on a small photonic processor." },
    { title: "Quantum algorithm for solving linear systems of equations", url: "https://arxiv.org/abs/0811.3171", publisher: "arXiv:0811.3171, A. W. Harrow, A. Hassidim and S. Lloyd (submitted 19 November 2008); DOI 10.1103/PhysRevLett.103.150502", note: "Opened 18 December 2026. Abstract: sparse N × N matrix with condition number κ, output is an approximate expectation value of an operator on x, running time poly(log N, κ) against O(N√κ) classically." },
    { title: "Read the fine print (essay on quantum machine learning algorithms)", url: "http://www.scottaaronson.com/papers/qml.pdf", publisher: "Scott Aaronson; published in Nature Physics, 2015 (PDF linked from his Shtetl-Optimized post of 2 February 2015)", note: "Opened 18 December 2026. Full essay: the four caveats (loading |b⟩, applying e^(−iAt) with cost nearly linear in sparsity s, running time nearly linear in κ, output as a state needing roughly n repetitions per entry), the cost summary log(n)·κs/ε, and the classical-comparison points including a random-sampling algorithm at most quadratically slower for a proposed classifier." },
    { title: "Strengths and Weaknesses of Quantum Computing", url: "https://arxiv.org/abs/quant-ph/9701001", publisher: "arXiv quant-ph/9701001, C. H. Bennett, E. Bernstein, G. Brassard and U. Vazirani (submitted 1 January 1997)", note: "Opened 18 December 2026. Abstract: relative to a uniformly random oracle, with probability 1, NP cannot be solved on a quantum Turing machine in time o(2^(n/2)), and the bound is tight because of Grover’s O(2^(n/2)) algorithm." },
    { title: "A fast quantum mechanical algorithm for database search", url: "https://arxiv.org/abs/quant-ph/9605043", publisher: "arXiv quant-ph/9605043, L. K. Grover (submitted 31 May 1996)", note: "Opened 18 December 2026. Abstract: a classical algorithm needs about N/2 looks to succeed with probability ½; the quantum algorithm takes O(√N) steps, within a small constant factor of the fastest possible quantum algorithm." },
  ],
};
