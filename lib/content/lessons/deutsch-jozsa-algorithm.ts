import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, table, check, circuit, g } from "../lessonBuild";

export const deutschJozsaAlgorithmLesson: Lesson = {
  slug: "deutsch-jozsa-algorithm",
  level: 3,
  levelTitle: "Algorithms",
  title: "The Deutsch-Jozsa Algorithm",
  seoTitle: "The Deutsch–Jozsa Algorithm Explained: Query Model, Phase Oracles, Full Amplitude Derivation, Worked n = 2 and n = 3 Examples, Oracle Construction, Classical Costs and What Happens Without the Promise",
  description:
    "A complete, number-checked lesson on the Deutsch–Jozsa algorithm: what a query is, Deutsch's one-bit problem, the n-bit constant-or-balanced promise, bit-flip versus phase oracles, the derivation that the |0…0⟩ amplitude is (1/2ⁿ)Σ(−1)^f(x), worked examples with XNOR, majority and multiplexer functions, oracles built from X, CNOT and Toffoli gates, the deterministic cost 2ⁿ⁻¹ + 1 against randomised error after k queries, the outcome when the promise fails, and the history from Deutsch 1985 to Cleve et al. Sourced to IBM Quantum Learning and the original papers; every number checked in NumPy.",
  intro: [
    "The Deutsch–Jozsa algorithm answers one yes-or-no question about a Boolean function: is it constant, or is it balanced? It answers with a single call to the function and is never wrong, provided the function really is one of those two kinds. A deterministic classical algorithm that must also never be wrong needs just over half of all possible calls in the worst case.",
    "The problem has no practical use, and the gap it shows shrinks to almost nothing once a classical algorithm is allowed to guess with a small chance of error. The algorithm is still worth studying closely, because every part of it reappears in later algorithms: a black-box function written as a quantum gate, a phase oracle built by phase kickback, Hadamard layers that turn signs into probabilities, and a precise count of how many queries each side spends.",
    "This lesson builds the algorithm from the query model upwards. It derives the output amplitudes in full, works the cases n = 2 and n = 3 with functions that are not linear, shows how to build their oracles from X, CNOT and Toffoli gates, computes the classical costs exactly, and checks what the circuit does when the promise is broken. The companion lesson on Deutsch–Jozsa and Bernstein–Vazirani in Qiskit has the code; this one has the mathematics.",
  ],
  youWillLearn: [
    "What the query model counts, and why a quantum query is a reversible gate U_f rather than a function call that returns a value.",
    "Deutsch's one-bit problem and how it extends to the n-bit constant-or-balanced promise problem.",
    "How a bit-flip oracle becomes a phase oracle through phase kickback, and what goes wrong if the ancilla is prepared incorrectly.",
    "The full derivation that the amplitude on |0…0⟩ is (1/2ⁿ) Σₓ (−1)^f(x), and what the other output amplitudes mean.",
    "Worked n = 2 and n = 3 examples, including balanced functions whose output is spread over several strings.",
    "How to build oracles for balanced functions from X, CNOT and Toffoli gates using the algebraic normal form.",
    "The exact deterministic cost 2ⁿ⁻¹ + 1, the error of randomised classical algorithms after k queries, and why the separation holds only against exact algorithms.",
    "What the circuit outputs when the function is neither constant nor balanced, and how the algorithm grew from Deutsch's 1985 version.",
  ],
  prerequisites: [
    { slug: "phase-kickback", title: "Phase Kickback" },
    { slug: "the-hadamard-gate", title: "The Hadamard Gate" },
    { slug: "interference-in-circuits", title: "Interference in Quantum Circuits" },
  ],
  next: [
    { slug: "bernstein-vazirani-algorithm", title: "The Bernstein–Vazirani Algorithm" },
    { slug: "simons-algorithm-explained", title: "Simon’s Algorithm: The First Exponential Quantum Speed-Up, Worked Step by Step" },
  ],
  checkedOn: "December 15, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every truth table, amplitude, probability, gate identity, function count and classical error probability was checked by direct computation in NumPy 2.5.3. Circuit widgets are QuantumAtlas simulations. Each reference below was opened on 15 December 2026, and the note on each says what was checked there.",
  sections: [
    {
      id: "query-model",
      heading: "The query model: what is being counted",
      blocks: [
        p("Most of the quantum speed-ups that can be proved, rather than conjectured, live in the query model. The input to the problem is a function f that the algorithm cannot read directly. It can only ask the function for values. The cost of an algorithm is the number of times it asks. Everything else, including any amount of computation between questions, is free. This is a strange way to measure cost, but it is the setting in which lower bounds can be proved, because nothing about a black box can be learned except through queries."),
        p("For a classical algorithm a query is simple: choose an input string x, receive the bit f(x). A quantum algorithm needs the function as a gate, and gates must be reversible. A function from n bits to one bit usually is not reversible, since many inputs share an output. The standard fix, which IBM's Fundamentals of Quantum Algorithms course uses throughout its query lessons, is to keep the input and add the answer into an extra qubit with exclusive-OR."),
        math([
          "U_f |x⟩|y⟩ = |x⟩|y ⊕ f(x)⟩       x ∈ {0,1}ⁿ,  y ∈ {0,1}",
          "U_f U_f |x⟩|y⟩ = |x⟩|y ⊕ f(x) ⊕ f(x)⟩ = |x⟩|y⟩,   so U_f is its own inverse",
        ], "The standard query gate. It permutes the 2ⁿ⁺¹ basis states, so it is unitary. NumPy confirms U_f² = I for the n = 2 example used later."),
        p("One application of U_f counts as one query, whatever state it is applied to. That is the whole source of the apparent magic: a single application to a superposition of all 2ⁿ inputs still costs one query, but the resulting state depends on every value of f. Whether that dependence can be turned into a useful measurement outcome is the real question, and for most problems it cannot. Deutsch–Jozsa is one of the problems where it can."),
        h3("What a query does not include"),
        ul(
          "The cost of building U_f. In the query model the oracle is given. On a real machine someone must compile f into gates, and for many functions that circuit is large. If you can see the circuit, you may be able to answer the question without running anything, as the oracle sections below show.",
          "Hadamard gates, X gates and measurements. These are counted separately as gate complexity, which for Deutsch–Jozsa is about 2n + 2 single-qubit gates plus the oracle.",
          "Repetitions. An algorithm that must be run several times to reach a target confidence pays for every run. Deutsch–Jozsa is exact under its promise, so one run is enough.",
        ),
        callout("Write qubit order once and stick to it", "On this page an n-bit input is written x = xₙ₋₁…x₁x₀, with x₀ held by qubit 0. Strings are printed with x₀ on the right, which matches how Qiskit and the circuit widgets print measurement results. With n input qubits the ancilla is qubit n."),
      ],
    },
    {
      id: "deutsch",
      heading: "Deutsch's problem: the one-bit case",
      blocks: [
        p("IBM's lesson on Deutsch's algorithm states the n = 1 problem in its cleanest form. There are four functions from one bit to one bit: constant 0, identity, NOT and constant 1. The task is to say whether f(0) and f(1) are equal, which is the same as computing the parity f(0) ⊕ f(1). The course points out that every classical query algorithm must query both bits, because one bit alone says nothing about the parity. Deutsch's algorithm uses one query."),
        p("The phase kickback lesson traces all four functions amplitude by amplitude, so here is only the skeleton. Start with the input qubit in |0⟩ and the ancilla in |1⟩, apply H to both, apply U_f once, apply H to the input, and measure the input."),
        math([
          "|0⟩|1⟩  →(H⊗H)→  |+⟩|−⟩ = (1/√2)(|0⟩ + |1⟩) ⊗ |−⟩",
          "→(U_f)→  (1/√2)((−1)^f(0)|0⟩ + (−1)^f(1)|1⟩) ⊗ |−⟩",
          "= (−1)^f(0) (1/√2)(|0⟩ + (−1)^(f(0)⊕f(1))|1⟩) ⊗ |−⟩",
          "→(H on input)→  (−1)^f(0) |f(0) ⊕ f(1)⟩ ⊗ |−⟩",
        ], "Deutsch's algorithm in four lines. The measured bit equals f(0) ⊕ f(1) with probability 1, which is what the IBM course derives."),
        p("Notice what the algorithm does not learn. It never finds f(0) or f(1). It learns only their parity, one bit of information, which is exactly what the question asked for. A classical query returns one bit too, but the parity depends on two bits, so a single classical query cannot settle it. The quantum query can, because the two values of f arrive as two signs on the same state and the final Hadamard compares them."),
        callout("The ratio is only 2 to 1", "For n = 1 the saving is one query out of two. The interesting question is how the gap grows with n, and the answer depends heavily on what kind of classical algorithm is allowed. That is the subject of the classical cost section."),
      ],
    },
    {
      id: "promise",
      heading: "The n-bit problem and its promise",
      blocks: [
        p("The Deutsch–Jozsa problem, as IBM's Deutsch–Jozsa lesson states it, takes a function f from n-bit strings to one bit with a promise: f is either constant (the same value on all 2ⁿ inputs) or balanced (0 on exactly half of the inputs and 1 on the other half). The output should be 0 for constant and 1 for balanced. For n = 1 this is Deutsch's problem, because both one-bit functions that are not constant are balanced."),
        p("For n ≥ 2 most functions are neither. The course calls these inputs don't-care cases: the algorithm may output anything for them. That is what makes this a promise problem rather than a question about every function, and the promise is doing a great deal of work. The table shows how small the promised set becomes."),
        table(
          ["n", "All functions 2^(2ⁿ)", "Constant", "Balanced C(2ⁿ, 2ⁿ⁻¹)", "Fraction that satisfy the promise"],
          [
            ["1", "4", "2", "2", "1.000"],
            ["2", "16", "2", "6", "0.500"],
            ["3", "256", "2", "70", "0.281"],
            ["4", "65,536", "2", "12,870", "0.196"],
            ["5", "4,294,967,296", "2", "601,080,390", "0.140"],
          ],
          "Function counts. QuantumAtlas calculation in NumPy.",
        ),
        p("Already at n = 5 only 14% of functions are covered, and the fraction keeps falling. The algorithm is exact on that 14% and makes no claim about the rest. The section on breaking the promise shows what it actually outputs for the other 86%."),
      ],
    },
    {
      id: "oracles",
      heading: "From a bit-flip oracle to a phase oracle",
      blocks: [
        p("The algorithm needs the function's values as signs, not as bits. IBM's description of Grover's algorithm defines the phase query gate Z_f by Z_f|x⟩ = (−1)^f(x)|x⟩ and states that it can be built from one standard query gate U_f and one workspace qubit prepared in |−⟩, which is left in |−⟩ afterwards. That construction is phase kickback, covered in its own lesson. The short version: for fixed x, U_f acts on the ancilla as X when f(x) = 1 and as the identity when f(x) = 0, and X|−⟩ = −|−⟩."),
        math([
          "U_f |x⟩|−⟩ = (−1)^f(x) |x⟩|−⟩",
          "U_f (Σₓ aₓ|x⟩) ⊗ |−⟩ = (Σₓ (−1)^f(x) aₓ|x⟩) ⊗ |−⟩ = (Z_f Σₓ aₓ|x⟩) ⊗ |−⟩",
        ], "One query to U_f with a |−⟩ ancilla equals one application of Z_f. Checked in NumPy for every basis input of the n = 2 XNOR oracle."),
        p("Two features of Z_f matter for Deutsch–Jozsa. First, it is diagonal, so it changes no probabilities on its own: the input register still has probability 1/2ⁿ on each string after the query. Second, if f is the constant 1, Z_f multiplies every term by −1, which is a global phase and cannot be detected. So a phase oracle cannot tell f from 1 ⊕ f. The algorithm never needs to, because both members of each such pair have the same answer: constant stays constant and balanced stays balanced under complementing."),
        h3("Preparing the ancilla wrongly"),
        p("The ancilla must be exactly |−⟩. Two common mistakes give different wrong behaviour, and it is worth knowing both, because the widgets will reproduce them if you edit a circuit."),
        example(
          "Ancilla in |+⟩ (the X gate forgotten)",
          "Since X|+⟩ = +|+⟩, the oracle leaves |x⟩|+⟩ unchanged for every x. No sign is written anywhere.",
          "The input register goes H, nothing, H, and returns to |0…0⟩.",
          "So the circuit outputs all zeros for every function and reports 'constant' every time. For the balanced function f(x) = NOT x₀ on n = 2, NumPy gives P(00) = 1 with this mistake.",
        ),
        example(
          "Ancilla left in |0⟩ (both X and H forgotten)",
          "Now the oracle writes f(x) into the ancilla as a bit: the state after the query is (1/√2ⁿ) Σₓ |x⟩|f(x)⟩, which is entangled whenever f is not constant.",
          "After the final Hadamards, the amplitude of |0…0⟩|b⟩ is the fraction of inputs with f(x) = b. With k inputs giving 1 out of N = 2ⁿ, P(input reads 0…0) = ((N − k)² + k²)/N².",
          "For any balanced function this is (¼ + ¼) = 0.5. NumPy gives P(00) = 0.5 for f = NOT x₀ on two bits and P(000) = 0.5 for the majority function on three bits, the rest spread over other strings.",
          "So a balanced function reads as 'constant' half the time. The algorithm has lost its certainty, which is the price of measuring a register that is entangled with an ancilla holding f(x).",
        ),
      ],
    },
    {
      id: "derivation",
      heading: "The full amplitude calculation",
      blocks: [
        p("The circuit for general n is: n input qubits in |0⟩ and one ancilla in |1⟩; H on all n + 1 qubits; one query U_f; H on each input qubit; measure the inputs. Using the phase-oracle form, the ancilla can be dropped from the bookkeeping because it stays in |−⟩ throughout. Three facts about the n-qubit Hadamard transform, derived in the Hadamard gate lesson, do all the work."),
        math([
          "H^⊗n |0…0⟩ = (1/√2ⁿ) Σₓ |x⟩",
          "H^⊗n |x⟩ = (1/√2ⁿ) Σ_z (−1)^(x·z) |z⟩,     x·z = x₀z₀ ⊕ x₁z₁ ⊕ … ⊕ xₙ₋₁zₙ₋₁",
        ], "The first layer makes a uniform superposition. The second formula is the action of the final layer on each basis state."),
        ol(
          "After the first Hadamard layer: (1/√2ⁿ) Σₓ |x⟩ ⊗ |−⟩.",
          "After the query: (1/√2ⁿ) Σₓ (−1)^f(x) |x⟩ ⊗ |−⟩. Every input now carries its own sign, from a single query.",
          "After the final Hadamard layer, substitute the formula for H^⊗n|x⟩ and collect terms by z: (1/2ⁿ) Σ_z [ Σₓ (−1)^(f(x) ⊕ x·z) ] |z⟩ ⊗ |−⟩.",
          "The amplitude on the output string z is therefore a(z) = (1/2ⁿ) Σₓ (−1)^(f(x) ⊕ x·z).",
        ),
        math([
          "a(z) = (1/2ⁿ) Σₓ (−1)^(f(x) ⊕ x·z)",
          "a(0…0) = (1/2ⁿ) Σₓ (−1)^f(x)",
          "P(0…0) = | (1/2ⁿ) Σₓ (−1)^f(x) |²",
        ], "The middle line is the special case z = 0, where x·z = 0 for every x. The last line is the probability formula given in IBM's Deutsch–Jozsa lesson."),
        p("The quantity (1/2ⁿ) Σₓ (−1)^f(x) is the average of the signs. If f is constant, every sign is the same, the average is +1 or −1, and P(0…0) = 1. If f is balanced, there are exactly 2ⁿ⁻¹ signs of each kind, they cancel completely, and P(0…0) = 0. So the rule 'output constant if every measured bit is 0, otherwise balanced' is correct with probability 1 on every function that satisfies the promise. This matches the statement in IBM's course that the algorithm operates correctly whenever the promise is fulfilled."),
        h3("What the other amplitudes mean"),
        p("For z ≠ 0, the sum Σₓ (−1)^(f(x) ⊕ x·z) compares f with the parity function x·z, the XOR of the bits of x selected by z. Each input where f(x) agrees with x·z adds +1, and each disagreement adds −1. So a(z) is the correlation between f and that parity, a number between −1 and +1. For a balanced function the squared correlations add to 1 over all z (a fact called Parseval's identity, which NumPy confirms for each example below), with nothing on z = 0. The output string is drawn from the parities that f correlates with. If f is itself a parity, all the weight lands on one z; this is the Bernstein–Vazirani case, treated in the next lesson."),
        callout("Constructive and destructive interference, located exactly", "On the all-zeros output every one of the 2ⁿ computational paths arrives with weight 1/2ⁿ and sign (−1)^f(x). For a constant function they all agree: fully constructive. For a balanced function exactly half cancel the other half: fully destructive. The interference lesson draws this as a path sum; the formula a(0…0) is that path sum written in one line."),
      ],
    },
    {
      id: "n2",
      heading: "Worked example, n = 2: every balanced function",
      blocks: [
        p("With two input bits there are four inputs and C(4, 2) = 6 balanced functions. Other lessons on this site work f = x₀, f = x₁ and f = x₀ ⊕ x₁ individually. Here is the whole set at once, followed by one function worked in full. Truth tables list f on the inputs 00, 01, 10, 11, written x₁x₀."),
        table(
          ["Truth table f(00), f(01), f(10), f(11)", "Formula", "Output string z₁z₀", "Amplitude on that string"],
          [
            ["0, 0, 1, 1", "x₁", "10", "+1"],
            ["0, 1, 0, 1", "x₀", "01", "+1"],
            ["0, 1, 1, 0", "x₀ ⊕ x₁", "11", "+1"],
            ["1, 0, 0, 1", "1 ⊕ x₀ ⊕ x₁ (XNOR)", "11", "−1"],
            ["1, 0, 1, 0", "1 ⊕ x₀ (NOT x₀)", "01", "−1"],
            ["1, 1, 0, 0", "1 ⊕ x₁ (NOT x₁)", "10", "−1"],
          ],
          "All six balanced functions on two bits. Each gives one output string with certainty. QuantumAtlas calculation in NumPy.",
        ),
        p("Two patterns stand out. Every balanced function on two bits is a parity or the complement of a parity, so every output is deterministic. And complementary functions give the same string with opposite overall sign, which is the global phase noted in the oracle section. The second pattern holds for every n; the first does not, as the n = 3 examples show."),
        example(
          "XNOR on two bits, amplitude by amplitude",
          "Truth table: f(00) = 1, f(01) = 0, f(10) = 0, f(11) = 1. After the query the signs (−1)^f(x) on 00, 01, 10, 11 are −, +, +, −. The state is (1/2)(−|00⟩ + |01⟩ + |10⟩ − |11⟩).",
          "z = 00: sum of the signs, −1 + 1 + 1 − 1 = 0. Amplitude 0/4 = 0. The function is balanced, so this had to vanish.",
          "z = 01 multiplies each sign by (−1)^x₀, which is +, −, +, − on the four inputs. Products: −, −, +, +. Sum 0, amplitude 0.",
          "z = 10 multiplies by (−1)^x₁, which is +, +, −, −. Products: −, +, −, +. Sum 0, amplitude 0.",
          "z = 11 multiplies by (−1)^(x₀⊕x₁), which is +, −, −, +. Products: −, −, −, −. Sum −4, amplitude −4/4 = −1.",
          "Output: 11 with probability 1, amplitude −1. NumPy gives the amplitude vector (0, 0, 0, −1) on (00, 01, 10, 11). The −1 is a global phase and is invisible in the counts.",
        ),
        circuit({
          title: "Deutsch–Jozsa, n = 2, constant f(x) = 1",
          n: 3,
          cols: [[g.X(2)], [g.H(0), g.H(1), g.H(2)], [g.X(2)], [g.H(0), g.H(1)]],
          measure: [0, 1],
          shots: 1024,
          predict: "q0 and q1 are the inputs and q2 is the ancilla, prepared in |−⟩ by X then H. The oracle for the constant-1 function is a single X on the ancilla. Which string do the inputs show?",
          explain: "00 on every shot. The X on a |−⟩ ancilla only multiplies the whole state by −1, so the inputs see H followed by H and return to |00⟩. The constant-0 oracle (no gates) gives the same 00; the algorithm cannot and need not tell them apart. QuantumAtlas simulation; only q0 and q1 are measured.",
        }),
        circuit({
          title: "Deutsch–Jozsa, n = 2, balanced f(x) = NOT x₀",
          n: 3,
          cols: [[g.X(2)], [g.H(0), g.H(1), g.H(2)], [g.CX(0, 2)], [g.X(2)], [g.H(0), g.H(1)]],
          measure: [0, 1],
          shots: 1024,
          predict: "The oracle is a CNOT from q0 to the ancilla followed by X on the ancilla, which computes y ⊕ 1 ⊕ x₀. From the table above, which string should appear? Remember q0 is the rightmost digit.",
          explain: "01 on every shot: q1 reads 0 and q0 reads 1. The CNOT kicked a Z back onto q0, the X added only a global −1, and the final Hadamards turned q0's |−⟩ into |1⟩. Any result other than 00 means balanced. QuantumAtlas simulation; only q0 and q1 are measured.",
        }),
      ],
    },
    {
      id: "n3",
      heading: "Worked examples, n = 3: balanced but not linear",
      blocks: [
        p("With three bits there are 70 balanced functions, and only 14 of them are parities or complemented parities (seven nonzero z, each with its complement). The other 56 spread their output over several strings. That does not hurt the algorithm, since the all-zeros string still gets amplitude exactly 0, but it does change what the output looks like. Here are three such functions. Inputs are listed in the order 000, 001, …, 111, written x₂x₁x₀."),
        table(
          ["Function", "Truth table on 000 … 111", "Number of 1s", "Output strings (each with probability 0.25)"],
          [
            ["Majority MAJ(x₀, x₁, x₂)", "0, 0, 0, 1, 0, 1, 1, 1", "4", "001, 010, 100, 111"],
            ["x₀ ⊕ (x₁ AND x₂)", "0, 1, 0, 1, 0, 1, 1, 0", "4", "001, 011, 101, 111"],
            ["Multiplexer: x₁ if x₂ = 1, else x₀", "0, 1, 0, 1, 0, 0, 1, 1", "4", "001, 010, 101, 110"],
          ],
          "Three balanced functions on three bits that are not parities. P(000) = 0 for all three. QuantumAtlas calculation in NumPy.",
        ),
        example(
          "Majority on three bits, amplitude by amplitude",
          "Majority outputs 1 when at least two of the three bits are 1: inputs 011, 101, 110, 111. That is four inputs out of eight, so the function is balanced.",
          "Signs (−1)^f(x) on 000 … 111: +, +, +, −, +, −, −, −. Their sum is 4 − 4 = 0, so a(000) = 0 and the string 000 never appears.",
          "z = 001: multiply by (−1)^x₀ = +, −, +, −, +, −, +, −. Products: +, −, +, +, +, +, −, +. Sum 4, so a(001) = 4/8 = 0.5. By the symmetry of majority, a(010) = a(100) = 0.5 too.",
          "z = 011: multiply by (−1)^(x₀⊕x₁) = +, −, −, +, +, −, −, +. Products: +, −, −, −, +, +, +, −. Sum 0. The same happens for 101 and 110.",
          "z = 111: multiply by (−1)^(x₀⊕x₁⊕x₂) = +, −, −, +, −, +, +, −. Products: +, −, −, −, −, −, −, +. Sum −4, so a(111) = −0.5.",
          "Check: 0.25 + 0.25 + 0.25 + 0.25 = 1. Each run prints one of 001, 010, 100, 111 at random, never 000, so each run says 'balanced' correctly even though the string varies.",
        ),
        p("The majority function correlates equally with each single bit and negatively with the three-bit parity, which is what the four amplitudes say. A reader who sees 010 on one run and 111 on the next might think something has gone wrong. Nothing has: the algorithm promises only that the all-zeros string is impossible for a balanced function, not that the output is the same every time."),
        circuit({
          title: "Deutsch–Jozsa, n = 3, balanced majority function",
          n: 4,
          cols: [[g.X(3)], [g.H(0), g.H(1), g.H(2), g.H(3)], [g.CCX(0, 1, 3)], [g.CCX(0, 2, 3)], [g.CCX(1, 2, 3)], [g.H(0), g.H(1), g.H(2)]],
          measure: [0, 1, 2],
          shots: 1024,
          predict: "q3 is the ancilla in |−⟩. The three Toffoli gates compute x₀x₁ ⊕ x₀x₂ ⊕ x₁x₂, which is the majority of the three input bits. Will the output be a single string, and can it be 000?",
          explain: "Four strings, 001, 010, 100 and 111, each near 256 of 1,024 shots, and 000 never. The exact probabilities are 0.25 each. Every shot correctly says 'balanced', but unlike a parity function the string itself varies. QuantumAtlas simulation; only q0, q1 and q2 are measured.",
        }),
        example(
          "A quick check of x₀ ⊕ (x₁ AND x₂)",
          "Any function of the form x₀ ⊕ g(x₁, x₂) is balanced: for each choice of x₁ and x₂, one value of x₀ gives 0 and the other gives 1.",
          "The x₀ part correlates with every parity that includes x₀, so only strings ending in 1 can appear. The AND part splits the weight among the four choices of z₁z₂.",
          "NumPy gives amplitudes +0.5 on 001, 011 and 101, −0.5 on 111, and 0 elsewhere. The rightmost digit is always 1, as predicted.",
        ),
      ],
    },
    {
      id: "building",
      heading: "Building oracles from X, CNOT and Toffoli gates",
      blocks: [
        p("Every Boolean function can be written as an XOR of AND-terms, called its algebraic normal form. Each term maps to one gate on the ancilla, and since XOR is just repeated flipping, the gates can be applied in any order. IBM's Deutsch–Jozsa module builds its small example oracles from exactly these pieces, CNOTs and X gates."),
        table(
          ["Term in f", "Gate on the ancilla", "Example"],
          [
            ["The constant 1", "X on the ancilla", "NOT x₀ = 1 ⊕ x₀ needs one X"],
            ["A single bit xᵢ", "CNOT from qubit i", "x₀ ⊕ x₁ needs two CNOTs"],
            ["A product xᵢxⱼ", "Toffoli (CCX) controlled by qubits i and j", "x₀ ⊕ x₁x₂ needs one CNOT and one Toffoli"],
            ["A product of d bits", "X controlled by d qubits", "x₀x₁x₂ needs a three-control X, which compilers break into smaller gates"],
          ],
          "Algebraic normal form to oracle gates. The examples were checked against the truth tables in NumPy.",
        ),
        ul(
          "NOT x₀ (n = 2): 1 ⊕ x₀. Gates: CNOT(q0 → ancilla), X(ancilla). This is the second widget above.",
          "Majority (n = 3): x₀x₁ ⊕ x₀x₂ ⊕ x₁x₂. Gates: three Toffolis, one per pair. NumPy confirms that the product of the three Toffolis equals U_f built directly from the truth table.",
          "x₀ ⊕ x₁x₂ (n = 3): one CNOT from q0 and one Toffoli from q1, q2.",
          "Multiplexer (n = 3): x₁ if x₂ else x₀ equals x₀ ⊕ x₀x₂ ⊕ x₁x₂. Gates: one CNOT and two Toffolis. The identity holds on all eight inputs in NumPy.",
        ),
        p("There is a second, brute-force method, which IBM's Deutsch–Jozsa module uses to make random balanced oracles: pick half of the 2ⁿ inputs at random, and for each one sandwich a multi-controlled X onto the ancilla between two identical layers of X gates on input qubits, so that the controlled gate fires on exactly one input string. (The module's code places the X gates on the qubits whose bit is 1, so each gate fires on the bitwise complement of the chosen string. Complementing is a one-to-one map on strings, so the result is still balanced.) The method always works but costs 2ⁿ⁻¹ multi-controlled gates, which grows exponentially. For n = 3 it is four three-control X gates, compared with three two-control Toffolis for majority."),
        callout("Reading the oracle gives the answer away", "If you can see the gates, you can usually decide constant versus balanced without running anything. An oracle made only of CNOTs and X gates from at least one input qubit is a nonzero parity, possibly complemented, and therefore balanced. The query model hides the gates on purpose. This is why a query speed-up says nothing by itself about the cost of a problem where f is given as a circuit you can inspect."),
      ],
    },
    {
      id: "classical",
      heading: "Classical cost: deterministic and randomised",
      blocks: [
        h3("Deterministic algorithms need 2ⁿ⁻¹ + 1 queries"),
        p("IBM's Deutsch–Jozsa lesson and the paper by Cleve, Ekert, Macchiavello and Mosca both state that any deterministic classical algorithm needs 2ⁿ⁻¹ + 1 queries in the worst case. The argument is an adversary argument. Whatever inputs the algorithm asks about, an adversary answers 0 to the first 2ⁿ⁻¹ of them. After those answers, a constant-0 function and a balanced function that is 1 on all the unasked inputs are both consistent with everything seen. One more query distinguishes them, because it lands on an input where the two candidates differ."),
        table(
          ["n", "Inputs 2ⁿ", "Deterministic worst case 2ⁿ⁻¹ + 1", "Quantum queries"],
          [
            ["1", "2", "2", "1"],
            ["2", "4", "3", "1"],
            ["3", "8", "5", "1"],
            ["4", "16", "9", "1"],
            ["10", "1,024", "513", "1"],
            ["30", "1,073,741,824", "536,870,913", "1"],
          ],
          "Worst-case query counts for exact algorithms. Formula from IBM's course and Cleve et al.; values computed.",
        ),
        h3("Randomised algorithms need only a handful"),
        p("Now allow the classical algorithm to be wrong with small probability. The obvious strategy: query k random inputs, answer 'constant' if all k values agree and 'balanced' otherwise. A constant function is always answered correctly. A balanced function is answered wrongly only if all k values happen to agree. IBM's course gives this error as 2^(−k+1) for inputs chosen independently and notes that with k = 11 the algorithm is correct with probability above 99.9%."),
        math([
          "with replacement:     P(error | balanced) = 2 × (1/2)ᵏ = 2^(1−k)",
          "without replacement:  P(error | balanced) = 2 × C(2ⁿ⁻¹, k) / C(2ⁿ, k)",
        ], "The factor 2 counts the two ways to agree: all zeros or all ones. The second line is exact when the k inputs are distinct."),
        table(
          ["k queries", "Error with replacement", "Error without replacement, n = 3", "Error without replacement, n = 10"],
          [
            ["2", "0.5", "3/7 ≈ 0.429", "≈ 0.4995"],
            ["3", "0.25", "1/7 ≈ 0.143", "≈ 0.249"],
            ["4", "0.125", "1/35 ≈ 0.029", "≈ 0.124"],
            ["5", "0.0625", "0 (deterministic bound reached)", "≈ 0.062"],
            ["10", "0.00195", "0", "0.00187"],
            ["15", "6.1 × 10⁻⁵", "0", "below 6.1 × 10⁻⁵"],
            ["30", "1.9 × 10⁻⁹", "0", "below 1.9 × 10⁻⁹"],
          ],
          "Randomised classical error on balanced functions. QuantumAtlas calculation in NumPy; the n = 10 entries for k = 2 to 5 were computed with the same formula.",
        ),
        p("The key fact is that the error depends on k and not on n. With independently chosen inputs, error below one in a thousand takes k = 11 queries whatever n is, and below one in a billion takes k = 31. Sampling distinct inputs can only lower these numbers. The quantum algorithm uses one query and has error zero. So against a randomised competitor the quantum advantage is a constant number of queries, not an exponential factor. IBM's course calls this advantage over probabilistic algorithms rather modest, and its Deutsch–Jozsa module says the algorithm offers no significant speed-up over a probabilistic one."),
        example(
          "Comparing n = 3 strategies",
          "Deterministic: 5 queries in the worst case, never wrong.",
          "Random distinct inputs, 3 queries: wrong on a balanced function with probability 1/7. On 7,000 balanced functions you would expect about 1,000 mistakes.",
          "Random distinct inputs, 4 queries: wrong with probability 1/35, about 200 mistakes per 7,000.",
          "Quantum: 1 query, no mistakes on any promised function, on an ideal machine.",
        ),
      ],
    },
    {
      id: "exact",
      heading: "Why the separation is only against exact algorithms",
      blocks: [
        p("The numbers above show that the exponential gap belongs to one specific comparison: an exact quantum algorithm against an exact (zero-error) deterministic classical algorithm. Ye and Li, in a paper characterising exact one-query quantum algorithms for partial functions, describe it in those terms: for promise problems, exponential separations between exact quantum and deterministic classical query complexity have been obtained in several papers, and Deutsch–Jozsa is the typical example. The abstract of Deutsch and Jozsa's 1992 paper makes the same restriction: the quantum computation solves its problem with certainty in exponentially less time than any classical deterministic computation."),
        p("A randomised classical algorithm with small error needs only a constant number of queries, as computed above. So Deutsch–Jozsa does not show that quantum computers beat classical ones when both are allowed a small error, which is the usual standard in complexity theory. That stronger kind of separation needs a different problem. IBM's course presents Simon's problem in that role, and the Simon lesson on this site works through it."),
        table(
          ["Classical model", "Classical queries to be correct", "Quantum queries", "Gap"],
          [
            ["Deterministic, never wrong", "2ⁿ⁻¹ + 1", "1, never wrong", "Exponential in n"],
            ["Randomised, error ≤ 0.001", "11, for any n", "1, never wrong", "Constant"],
            ["Randomised, error ≤ 10⁻⁹", "31, for any n", "1, never wrong", "Constant"],
          ],
          "The same problem, three classical standards. The randomised counts are from the error formula 2^(1−k).",
        ),
        callout("What the exact result is still good for", "Exactness is a real property. The quantum algorithm has one-sided certainty in both directions: on a promised input it never errs at all. The randomised classical algorithm cannot reach zero error without falling back to 2ⁿ⁻¹ + 1 queries. That difference is what Deutsch and Jozsa set out to demonstrate, and it was the first clean example of its kind."),
      ],
    },
    {
      id: "no-promise",
      heading: "Breaking the promise",
      blocks: [
        p("The derivation of a(0…0) never used the promise. It holds for every function, so the circuit's behaviour outside the promise can be computed directly. If f outputs 1 on k of the N = 2ⁿ inputs, there are k minus signs and N − k plus signs."),
        math([
          "a(0…0) = ((N − k) − k)/N = 1 − 2k/N",
          "P(0…0) = (1 − 2k/N)²",
        ], "Checked in NumPy against all 256 functions on three bits."),
        p("P(0…0) is 1 only for k = 0 or N and 0 only for k = N/2. Everywhere else it lies strictly between, so a single run gives a probabilistic hint rather than an answer. The Qiskit companion lesson tabulates the three-bit case. Here are two other examples, one tiny and one at n = 4."),
        example(
          "OR on two bits",
          "f(x) = x₀ OR x₁ is 1 on 01, 10 and 11, so k = 3 of N = 4. It is neither constant nor balanced.",
          "a(00) = 1 − 6/4 = −0.5, so P(00) = 0.25.",
          "The full amplitude vector on (00, 01, 10, 11) is (−0.5, 0.5, 0.5, 0.5): every string has probability 0.25.",
          "So the decision rule would call OR 'constant' a quarter of the time and 'balanced' three quarters of the time. Neither label is correct, and the outcome is no better than a coin weighted 1 to 3.",
          "The oracle in normal form is x₀ ⊕ x₁ ⊕ x₀x₁: two CNOTs and a Toffoli.",
        ),
        circuit({
          title: "Deutsch–Jozsa with the promise broken: f = x₀ OR x₁",
          n: 3,
          cols: [[g.X(2)], [g.H(0), g.H(1), g.H(2)], [g.CX(0, 2)], [g.CX(1, 2)], [g.CCX(0, 1, 2)], [g.H(0), g.H(1)]],
          measure: [0, 1],
          shots: 1024,
          predict: "OR is 1 on three of the four inputs, so it is neither constant nor balanced. Will 00 appear, and how often?",
          explain: "All four strings appear, each near 256 of 1,024 shots. The exact probabilities are 0.25 each, including 00. A single run would label this function 'constant' one time in four, which shows why the algorithm's guarantee depends on the promise. QuantumAtlas simulation; only q0 and q1 are measured.",
        }),
        table(
          ["k (inputs giving 1), n = 4", "Functions with this k: C(16, k)", "P(0000)"],
          [
            ["0 or 16", "1 each", "1"],
            ["1 or 15", "16 each", "0.765625"],
            ["2 or 14", "120 each", "0.5625"],
            ["4 or 12", "1,820 each", "0.25"],
            ["6 or 10", "8,008 each", "0.0625"],
            ["7 or 9", "11,440 each", "0.015625"],
            ["8", "12,870", "0"],
          ],
          "Selected rows for n = 4. P(0000) depends only on k, and k and 16 − k give the same value. QuantumAtlas calculation in NumPy.",
        ),
        example(
          "A nearly balanced function on four bits",
          "Take f(x) = x₀ AND (x₁ OR x₂). It is 1 when x₀ = 1 and at least one of x₁, x₂ is 1, for either value of x₃: k = 2 × 3 = 6 of 16.",
          "P(0000) = (1 − 12/16)² = 0.25² = 0.0625.",
          "The rest of the probability is 0.5625 on 0001 and 0.0625 on each of 0010, 0011, 0100, 0101, 0110 and 0111. The total is 0.0625 + 0.5625 + 6 × 0.0625 = 1, as NumPy confirms.",
          "So the circuit calls this function 'balanced' 15 times in 16. It is not balanced, but it is close: 6 ones instead of 8.",
        ),
        p("That last example suggests a useful reading. Repeating the circuit and counting how often 0…0 appears estimates (1 − 2k/N)², which measures how far f is from balanced. A function far from balanced (k near 0 or N) almost always gives 0…0; one near balanced almost never does. This is a statistical test, not an exact decision, and a classical algorithm can estimate k/N by random sampling to similar accuracy with a similar number of queries."),
      ],
    },
    {
      id: "history",
      heading: "From Deutsch 1985 to Cleve et al. 1998",
      blocks: [
        p("The algorithm on this page is not exactly the one first published. Its history is short and each step is documented in the original papers."),
        ol(
          "1985. David Deutsch's paper 'Quantum theory, the Church–Turing principle and the universal quantum computer' (Proceedings of the Royal Society A, volume 400, pages 97–117, received July 1984) included, in a section on parallel processing, a quantum computation of f(0) ⊕ f(1). In his version the measurement had possible outcomes zero, one, fail and error, and he wrote that whatever f is, there is a probability 1/2 of the outcome 'fail', in which case nothing can be inferred. So the first algorithm succeeded only half the time, though it signalled when it had failed. IBM's Deutsch–Jozsa module describes this paper as also giving the first description of a universal quantum computer.",
          "1992. David Deutsch and Richard Jozsa's 'Rapid solution of problems by quantum computation' (Proceedings of the Royal Society A, volume 439, page 553, December 1992) extended the problem to n bits. Its abstract claims a class of problems solved with certainty in exponentially less time than any classical deterministic computation.",
          "1997–98. Richard Cleve, Artur Ekert, Chiara Macchiavello and Michele Mosca, in 'Quantum algorithms revisited' (arXiv August 1997, Royal Society DOI 10.1098/rspa.1998.0164), recast several algorithms as multi-particle interference. They gave a version of Deutsch's algorithm that always outputs the correct answer, noting that Alain Tapp found a similar algorithm independently, and a version of Deutsch–Jozsa with a single evaluation of f, which they describe as a slight improvement on the original, which used two f-controlled-NOT operations.",
        ),
        p("The one-query, zero-error circuit with a |−⟩ ancilla that textbooks and IBM's course now present is the Cleve et al. form. When a source says the Deutsch–Jozsa algorithm uses one query, it means this improved version."),
        callout("Where the certainty comes from", "In the Cleve et al. version the auxiliary qubit starts in |0⟩ − |1⟩ (normalised, this is |−⟩). That state is an eigenstate of the f-controlled-NOT, so the auxiliary qubit is never changed and the value of f shows up only as a phase on each input term. The paper treats the one-bit case in its Section 2 and the n-bit generalisations, Deutsch–Jozsa and Bernstein–Vazirani, in Section 3."),
      ],
    },
    {
      id: "limits",
      heading: "What the algorithm does not give",
      blocks: [
        ul(
          "No practical speed-up. The problem was designed to separate query counts, and against randomised classical algorithms the gap is a constant number of queries.",
          "No use without the promise. For the great majority of functions, which are neither constant nor balanced, a single run is a weighted coin.",
          "No saving if the oracle is visible. With the circuit in hand, a classical program can usually read off the answer, as the oracle section showed for parity-type oracles.",
          "No help with the oracle's own cost. A general balanced oracle built by the brute-force method needs 2ⁿ⁻¹ multi-controlled gates, far more work than the classical queries it replaces.",
          "No certainty on noisy hardware. Exactness is a statement about ideal gates. IBM's Deutsch–Jozsa module sets its code up to take a single shot on a real processor; with gate and readout errors, a balanced function can still produce the all-zeros string with some small probability, so one shot on a real device is not a proof.",
        ),
        p("What it does give is a clean, fully computable demonstration of the pattern used by many later algorithms: prepare a uniform superposition, query a phase oracle once, apply a transform that makes the property you care about show up as one particular amplitude, and measure. Bernstein–Vazirani uses the identical circuit with a different promise. Simon's algorithm replaces the one-bit output with an n-bit output and repeats. Phase estimation and the quantum Fourier transform generalise the final Hadamard layer."),
      ],
    },
    {
      id: "practice",
      heading: "Practice questions",
      blocks: [
        check(
          [
            "How many balanced functions are there on n = 4 bits, and what fraction of all functions satisfy the Deutsch–Jozsa promise?",
            "A balanced function chooses which 8 of the 16 inputs give 1, so there are C(16, 8) = 12,870. Adding the 2 constant functions gives 12,872 out of 2¹⁶ = 65,536 functions, a fraction of 12,872/65,536 ≈ 0.196.",
          ],
          [
            "Compute the Deutsch–Jozsa output for f with truth table f(00) = 1, f(01) = 1, f(10) = 0, f(11) = 0 on inputs written x₁x₀.",
            "The signs are −, −, +, +, so the sum is 0 and a(00) = 0. Multiplying by (−1)^x₁ = +, +, −, − gives −, −, −, −, sum −4, so a(10) = −1. The other two amplitudes are 0. The output is 10 with certainty. The function is 1 ⊕ x₁, which is NOT x₁.",
          ],
          [
            "Write the oracle gates for f(x) = 1 ⊕ x₁ ⊕ x₂ on three input qubits with the ancilla on qubit 3, and predict the output string.",
            "One CNOT from q1 to q3, one CNOT from q2 to q3 and one X on q3. The function is the complemented parity selected by z = 110 (x₂ and x₁), so the output is 110 with amplitude −1 and probability 1.",
          ],
          [
            "For the multiplexer f = (x₁ if x₂ = 1, else x₀), verify that a(000) = 0 and find a(001).",
            "The truth table on 000 … 111 is 0, 1, 0, 1, 0, 0, 1, 1, with four 1s, so the signs sum to 0 and a(000) = 0. Multiplying the signs +, −, +, −, +, +, −, − by (−1)^x₀ = +, −, +, −, +, −, +, − gives +, +, +, +, +, −, −, +, which sums to 4. So a(001) = 4/8 = 0.5 and P(001) = 0.25.",
          ],
          [
            "A student prepares the ancilla with H only, so it starts in |+⟩. What does the circuit output for the majority function on three bits?",
            "000 with probability 1. X|+⟩ = |+⟩, so the oracle writes no signs, and the input register goes H then H back to |000⟩. The circuit wrongly reports 'constant' for every function.",
          ],
          [
            "A student forgets both the X and the H, so the ancilla stays |0⟩. For a balanced function, what is P(0…0)?",
            "The state after the query is (1/√N) Σ |x⟩|f(x)⟩. After the Hadamards the amplitude on |0…0⟩|b⟩ is the fraction of inputs with f(x) = b, which is ½ for each b. So P(0…0) = ¼ + ¼ = 0.5, and the algorithm is wrong half the time.",
          ],
          [
            "How many queries does a deterministic classical algorithm need for n = 6, and how many does a randomised algorithm need for error below 1%?",
            "Deterministic: 2⁵ + 1 = 33. Randomised with independent queries: the error is 2^(1−k), and 2^(1−k) < 0.01 first holds at k = 8 (2⁻⁷ ≈ 0.0078; k = 7 gives 2⁻⁶ ≈ 0.0156). The quantum algorithm uses 1.",
          ],
          [
            "With n = 3 and k = 3 distinct random inputs, what is the exact probability that a balanced function is misclassified as constant?",
            "All three values must agree. The probability of three zeros is C(4, 3)/C(8, 3) = 4/56, and three ones is the same, so the error is 8/56 = 1/7 ≈ 0.143. With replacement it would be 2^(1−3) = 0.25.",
          ],
          [
            "f on five bits outputs 1 on exactly 20 of the 32 inputs. What is P(00000)?",
            "a(00000) = 1 − 2 × 20/32 = 1 − 1.25 = −0.25, so P(00000) = 0.0625. The function breaks the promise; one run would call it 'balanced' with probability 0.9375.",
          ],
          [
            "Why does the phase oracle give the same output for f and 1 ⊕ f?",
            "Z for 1 ⊕ f multiplies each term by (−1)^(1 ⊕ f(x)) = −(−1)^f(x). The whole state is multiplied by −1, a global phase, so every measurement probability is unchanged. This is why constant 0 and constant 1 both give 0…0, and why XNOR and XOR give the same string.",
          ],
          [
            "According to Deutsch's 1985 paper, what was the probability that his one-bit computation of f(0) ⊕ f(1) failed, and what improved this?",
            "Deutsch wrote that, whatever f is, the outcome 'fail' occurs with probability 1/2. Cleve, Ekert, Macchiavello and Mosca later gave a version that always returns the correct answer with one evaluation of f, and they note Alain Tapp found a similar algorithm independently.",
          ],
          [
            "Is the Deutsch–Jozsa algorithm evidence that quantum computers beat randomised classical computers? Explain with numbers.",
            "No. For error at most 0.001, a randomised classical algorithm needs 11 queries for every n, against the quantum algorithm's 1. The exponential gap, 2ⁿ⁻¹ + 1 against 1, appears only when the classical algorithm must be exact. Ye and Li describe Deutsch–Jozsa as the typical example of a separation between exact quantum and deterministic classical query complexity.",
          ],
        ),
      ],
    },
  ],
  refs: [
    { title: "Fundamentals of quantum algorithms: The Deutsch–Jozsa algorithm", url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm", publisher: "IBM Quantum Learning, John Watrous", note: "Opened 15 December 2026. Checked the problem statement (f from n-bit strings to one bit, promise constant or balanced, output 0 or 1), that other functions are don't-care inputs, the probability formula |(1/2ⁿ) Σ (−1)^f(x)|² for the all-zeros outcome, that the algorithm is correct whenever the promise holds, the deterministic worst case 2ⁿ⁻¹ + 1, the randomised error 2^(−k+1) with the k = 11 example above 99.9%, and the description of the advantage over probabilistic algorithms as rather modest." },
    { title: "Fundamentals of quantum algorithms: Deutsch's algorithm", url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-algorithm", publisher: "IBM Quantum Learning, John Watrous", note: "Opened 15 December 2026. Checked the one-bit problem as the parity f(0) ⊕ f(1), the four functions f₁ to f₄, the statement that every classical query algorithm must query both bits, the single-query solution with probability 1, and the phase kickback explanation using X|−⟩ = −|−⟩." },
    { title: "Fundamentals of quantum algorithms: Grover's algorithm, description", url: "https://quantum.cloud.ibm.com/learning/courses/fundamentals-of-quantum-algorithms/grover-algorithm/grover-algorithm-description", publisher: "IBM Quantum Learning, John Watrous", note: "Opened 15 December 2026. Checked the definition of the phase query gate Z_f|x⟩ = (−1)^f(x)|x⟩, that it is implemented with one query gate U_f by phase kickback using one workspace qubit in |−⟩, and that the workspace qubit remains in |−⟩ afterwards." },
    { title: "The Deutsch–Jozsa Algorithm (Computer Science module)", url: "https://quantum.cloud.ibm.com/learning/modules/computer-science/deutsch-jozsa", publisher: "IBM Quantum Learning", note: "Opened 15 December 2026. Checked the history (Deutsch 1985 with the first universal quantum computer description and the first quantum-advantage example; Deutsch and Jozsa extending it to n qubits in 1992), oracles built from CNOT and X gates, the random balanced oracle made by choosing half the inputs and applying X gates around a multi-controlled X, the statement that the algorithm offers no significant speed-up over a probabilistic one, and that the module's code is set up to run one shot on an IBM processor." },
    { title: "Quantum Algorithms Revisited (full text)", url: "https://arxiv.org/pdf/quant-ph/9708016", publisher: "R. Cleve, A. Ekert, C. Macchiavello, M. Mosca, arXiv:quant-ph/9708016 (Proc. R. Soc. A, DOI 10.1098/rspa.1998.0164)", note: "Opened 15 December 2026 (full text). Checked that the original Deutsch algorithm gave an inconclusive output with probability 1/2 while the authors' version always answers correctly, that Alain Tapp independently found a similar algorithm, that their Deutsch–Jozsa version uses a single evaluation of f and is described as a slight improvement on the original, which used two f-controlled-NOT operations, the deterministic worst case 2ⁿ⁻¹ + 1, and the citations Deutsch 1985 (Proc. R. Soc. A 400, 97) and Deutsch and Jozsa 1992 (Proc. R. Soc. A 439, 553)." },
    { title: "Quantum Algorithms Revisited (abstract page)", url: "https://arxiv.org/abs/quant-ph/9708016", publisher: "arXiv", note: "Opened 15 December 2026. Checked the authors, the submission date of 8 August 1997, the DOI 10.1098/rspa.1998.0164, and the abstract's framing of quantum algorithms as multi-particle interference and its claim to improve some existing algorithms." },
    { title: "Rapid Solution of Problems by Quantum Computation", url: "https://ui.adsabs.harvard.edu/abs/1992RSPSA.439..553D/abstract", publisher: "NASA ADS record for D. Deutsch and R. Jozsa, Proc. R. Soc. Lond. A 439, 553 (1992)", note: "Opened 15 December 2026. Checked the title, journal, the bibcode 1992RSPSA.439..553D giving volume 439 and first page 553, the publication date of December 1992, and the abstract's claim that the problems are solved with certainty in exponentially less time than any classical deterministic computation. The record as fetched did not display the author names; the authors Deutsch and Jozsa for this citation were checked in the reference list of Cleve et al." },
    { title: "Quantum theory, the Church–Turing principle and the universal quantum computer", url: "https://www.daviddeutsch.org.uk/wp-content/deutsch85.pdf", publisher: "D. Deutsch, Proc. R. Soc. Lond. A 400, 97–117 (1985), author's copy", note: "Opened 15 December 2026. Checked the bibliographic details (volume 400, pages 97–117, received 13 July 1984) and the passage in the section on parallel processing computing f(0) ⊕ f(1), with measurement outcomes zero, one, fail and error, where the outcome 'fail' has probability 1/2 whatever f is and then nothing can be inferred." },
    { title: "Characterization of exact one-query quantum algorithms (ii): for partial functions", url: "https://arxiv.org/pdf/2008.11998", publisher: "Z. Ye and L. Li, arXiv:2008.11998", note: "Opened 15 December 2026 (full text). Checked the introduction's statement that for partial functions (promise problems) exponential separations between exact quantum and classical deterministic query complexity were obtained in several papers, with Deutsch–Jozsa named as a typical example, and its statement linking Deutsch–Jozsa to exact one-query algorithms for symmetric partial functions." },
  ],
};
