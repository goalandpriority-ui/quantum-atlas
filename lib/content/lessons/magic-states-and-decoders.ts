import type { Lesson } from "../lessonTypes";
import { p, h3, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const magicStatesAndDecodersLesson: Lesson = {
  slug: "magic-states-and-decoders",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "Magic States and Decoders",
  seoTitle: "Magic States and Decoders: Eastin–Knill, T-Gate Injection, 15-to-1 Distillation (35p³ Checked in NumPy), Cultivation, Lookup Tables, Minimum-Weight Matching, Union-Find, BP+OSD, Neural Decoders and Real-Time Backlog",
  description:
    "Why no code has a universal set of transversal gates, how a T gate is applied by consuming a magic state, 15-to-1 distillation with its 35p³ output error checked by enumeration, factory costs and cultivation; then decoding as inference, lookup tables, minimum-weight matching worked by hand, union-find, BP+OSD, neural decoders, and why a slightly slow decoder stalls a computation exponentially.",
  intro: [
    "A surface-code patch can store a qubit and can apply the Clifford gates to it with modest effort. That is not enough to compute anything a classical machine could not, and it hides a second requirement: every round of the code produces a page of check results that a classical computer has to turn into a correction, quickly. This lesson is about those two missing pieces, the non-Clifford gate and the decoder.",
    "The first half follows one gate, the T gate. We show why it cannot be applied directly to an encoded qubit, how it is applied instead by teleporting a prepared state into the computation, and how noisy copies of that state are purified. The 35p³ output error of the 15-to-1 protocol is checked here by brute force, and we end with factory costs and magic state cultivation.",
    "The second half treats decoding as a guessing problem: given the flipped checks, which error most likely happened? We work a matching problem by hand, compare it with union-find, belief propagation and neural networks, and calculate what happens when a decoder falls slightly behind the hardware.",
  ],
  youWillLearn: [
    "What the Eastin–Knill theorem rules out, and why it forces fault-tolerant machines to use a second method for at least one gate.",
    "Why T is not a Clifford gate, why Clifford+T is the standard gate set, and how to count T gates in a circuit such as the Toffoli (7).",
    "How magic-state injection applies T by consuming the state T|+⟩, with a CNOT, one measurement and an S correction, checked for both outcomes.",
    "How the 15-to-1 distillation protocol works, where the 35 in 35p³ comes from, and how output error, acceptance rate and threshold depend on the input error.",
    "What a distillation factory costs in qubits and time, how T-count turns into a factory budget, and what magic state cultivation reports.",
    "Why decoding is statistical inference, why lookup tables cannot scale, and how edge weights ln((1 − p)/p) turn decoding into a shortest-path matching problem.",
    "How union-find, BP+OSD and neural decoders trade speed against accuracy, with the published thresholds and benchmarks.",
    "Why a decoder must keep up with the syndrome rate on average, and how a small shortfall makes the wait before each T gate grow exponentially.",
  ],
  prerequisites: [
    { slug: "the-surface-code", title: "The Surface Code" },
    { slug: "the-clifford-group", title: "The Clifford Group" },
  ],
  next: [
    { slug: "path-to-fault-tolerance", title: "The Path to Fault Tolerance" },
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
  ],
  checkedOn: "December 21, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. The injection identities, the Toffoli T-count, the transversal-gate checks on the 7- and 15-qubit codes, the 15-to-1 output error and acceptance probability (by enumerating all 2¹⁵ error patterns), the matching and belief-propagation examples, the lookup-table sizes and the backlog model were all computed in NumPy 2.5.3 (QuantumAtlas calculation). Circuit widgets are QuantumAtlas simulations of ideal, noiseless circuits. Each reference below was opened on 21 December 2026, and its note says what was checked there. Device, decoder and resource figures are the authors’ reported values at the date of each source and will change as the work moves on.",
  sections: [
    {
      id: "why-extra",
      heading: "Why a code needs a second way to apply gates",
      blocks: [
        p("An error-correcting code spreads one logical qubit over many physical qubits. To compute, we must also apply gates to that logical qubit without decoding it, because decoding would expose the information to errors again. The simplest way is a transversal gate: apply a single-qubit gate to every physical qubit of the block, or a two-qubit gate between matching qubits of two blocks. A transversal gate never couples two qubits inside the same block, so a single fault stays a single fault. This is exactly the property a code is designed to handle."),
        p("If every gate in a universal set were transversal in some code, fault tolerance would be easy. Eastin and Knill proved in 2009 that this cannot happen. Their abstract states the result in one sentence: a code that can detect an arbitrary error on any single physical subsystem cannot have a universal set of transversal encoded gates. Every code useful for protection detects single errors, so every useful code is missing at least one gate from its transversal set. The theorem does not say which gate is missing; that depends on the code."),
        p("Two small codes show the pattern, and both can be checked by looking only at the weights of their codewords. A T gate multiplies |1⟩ by ω = e^(iπ/4), so T applied to every qubit of a basis state with w ones multiplies that state by ωʷ. A transversal T is a logical gate only if every codeword of |0_L⟩ gets the same phase and every codeword of |1_L⟩ gets the same phase."),
        example(
          "Transversal T in the 7-qubit Steane code and in the 15-qubit code",
          "Steane code: |0_L⟩ is the equal superposition of the 8 even-weight words of the [7,4] Hamming code, whose weights are 0 and 4. |1_L⟩ uses the 8 odd-weight words, of weights 3 and 7.",
          "Applying T to all 7 qubits gives |0_L⟩ components the phases ω⁰ = 1 and ω⁴ = −1. The components get different phases, so the state leaves the code space. T⊗⁷ is not a logical gate here. (The Steane code does have transversal H, S and CNOT, which is the subject of the Repetition Code and Steane Code lesson.)",
          "15-qubit code: |0_L⟩ is the equal superposition of the 16 words of a [15,4] code whose nonzero words all have weight 8; |1_L⟩ adds 1 to every bit, giving weights 7 and 15.",
          "T on all 15 qubits gives |0_L⟩ the phases ω⁰ = ω⁸ = 1, and gives |1_L⟩ the phases ω⁷ = ω¹⁵ = e^(−iπ/4). Each logical basis state gets one phase, so T⊗¹⁵ acts as the logical gate diag(1, e^(−iπ/4)) = T†, and T†⊗¹⁵ acts as logical T.",
          "I checked both by listing all codewords in NumPy. The price is that the 15-qubit code has no transversal Hadamard. Each code gives up a different gate, as Eastin–Knill requires."
        ),
        p("The surface code, the workhorse of current experiments, does the Clifford gates by measuring and reshaping patches (lattice surgery) rather than transversally, as The Surface Code lesson describes, and it has no cheap T at all. The standard way out is to keep Clifford gates in the code and supply the missing gate as a resource state prepared on the side. That resource is the magic state."),
      ],
    },
    {
      id: "clifford-t",
      heading: "Clifford+T and the T-count",
      blocks: [
        p("The Clifford gates (generated by H, S and CNOT) map Pauli operators to Pauli operators under conjugation. That is why a Clifford circuit acting on stabilizer states can be simulated efficiently on a classical computer, as The Clifford Group lesson explains. To get past classical simulation we need one gate outside the group, and the usual choice is T = diag(1, e^(iπ/4))."),
        math([
          "T = diag(1, e^(iπ/4)),  T² = S,  T⁸ = I",
          "T X T† = (X + Y)/√2",
          "T|+⟩ = (|0⟩ + e^(iπ/4)|1⟩)/√2,  Bloch vector (1/√2, 1/√2, 0)",
        ], "Basic facts about T, each checked numerically. The middle line shows that conjugating X by T gives a sum of two Paulis, so T is not Clifford."),
        p("Clifford gates plus T form a universal set: any unitary can be approximated as closely as we like, with the number of gates growing only like a power of log(1/accuracy), as The Solovay–Kitaev Idea lesson shows. Bravyi and Kitaev’s 2004 paper states the corresponding fact for resources: Clifford operations together with a supply of magic states are enough for universal quantum computation."),
        p("Because the Clifford gates are cheap in the code and T is expensive, algorithm designers count T gates separately. The T-count of a circuit is the number of T and T† gates in it. It is often the single best predictor of the cost of a fault-tolerant run."),
        example(
          "The Toffoli gate costs seven T gates",
          "The Toffoli (CCX) gate is not Clifford, and arithmetic circuits such as the modular multiplications in Shor’s algorithm use very many of them.",
          "The textbook decomposition uses 2 Hadamards, 6 CNOTs and 7 gates from {T, T†}: on the target, H, CNOT from the second control, T†, CNOT from the first control, T, CNOT from the second, T†, CNOT from the first, T on the second control and the target, H on the target, then a CNOT from the first control to the second, T on the first control, T† on the second, and the same CNOT again.",
          "I multiplied the 15 matrices of this sequence in NumPy and compared with the 8 × 8 Toffoli matrix: they agree exactly, with global phase 1.",
          "So a circuit with 1,000 Toffolis written this way has a T-count of 7,000. Resource estimates often count Toffolis directly, since there are more efficient ways to apply a Toffoli from special states, but the T-count of 7 per Toffoli is the simple reference point.",
          "Gidney’s 2025 RSA-2048 estimate reports a more than hundredfold reduction in Toffoli count compared with the 2024 method it builds on, which shows how much algorithm design changes this number."
        ),
      ],
    },
    {
      id: "injection",
      heading: "Applying T by consuming a magic state",
      blocks: [
        p("The trick is to move the hard part of the gate into a state. Prepare an ancilla in |T⟩ = T|+⟩, the state a T gate would make from |+⟩. Then use only Clifford operations and a measurement to transfer the T onto the data qubit. This is a small case of gate teleportation."),
        math([
          "start:  (a|0⟩ + b|1⟩) ⊗ (|0⟩ + ω|1⟩)/√2,   ω = e^(iπ/4)",
          "CNOT (data → ancilla):  [ a|0⟩(|0⟩ + ω|1⟩) + b|1⟩(|1⟩ + ω|0⟩) ] / √2",
          "ancilla reads 0:  a|0⟩ + ωb|1⟩ = T(a|0⟩ + b|1⟩)",
          "ancilla reads 1:  ωa|0⟩ + b|1⟩ ∝ a|0⟩ + ω⁻¹b|1⟩ = T†(a|0⟩ + b|1⟩)  →  apply S",
        ], "Magic-state injection. Each outcome has probability ½ whatever a and b are. After outcome 1 the data holds T†|ψ⟩, and S·T† = T, so one Clifford correction finishes the gate."),
        example(
          "Checking injection numerically",
          "I drew three random data states |ψ⟩, built the two-qubit state |ψ⟩ ⊗ T|+⟩, applied the CNOT, and projected the ancilla onto 0 and onto 1.",
          "In all three cases each outcome had probability 0.5000. The outcome-0 branch had overlap 1.000000 with T|ψ⟩. The outcome-1 branch, after applying S, also had overlap 1.000000 with T|ψ⟩.",
          "Without the S, the outcome-1 branch is exactly T†|ψ⟩ (overlap 1 for |ψ⟩ = 0.6|0⟩ + 0.8|1⟩). Forgetting the correction therefore applies the wrong gate half of the time.",
          "The CNOT, the measurement and S are all Clifford operations the code can do fault-tolerantly; the only non-Clifford ingredient is the state |T⟩."
        ),
        p("Two consequences matter for the rest of the lesson. First, the quality of the gate is the quality of the state: an ancilla that is |T⟩ with error probability ε applies a T gate with error about ε. Second, the correction depends on a measurement result, so the machine must know that result, after decoding, before it can decide whether to apply S. This is where the decoder’s speed enters the story of magic states."),
        p("The first widget below simply prepares |T⟩ and measures it in the X basis. Its statistics are a fingerprint of the state, and they are also what a simple quality check on a prepared magic state would look at."),
        circuit({
          title: "Prepare the magic state T|+⟩ and measure it in the X basis",
          n: 1,
          cols: [[g.H(0)], [g.T(0)], [g.H(0)]],
          shots: 1024,
          predict: "H makes |+⟩ and T rotates it by π/4 about the Z axis, to the Bloch vector (1/√2, 1/√2, 0). The final H turns an X-basis measurement into an ordinary one. Outcome 0 means the qubit was found along +X. Predict the fraction of 0s.",
          explain: "About 85.4% read 0 and 14.6% read 1, since cos²(π/8) = 0.8536 and sin²(π/8) = 0.1464. The Bloch vector of |T⟩ sits halfway between +X and +Y, so it is neither an X eigenstate nor a Y eigenstate. For comparison, replacing T by S gives 50% and 50%, because S|+⟩ lies on the Y axis. An ideal, noiseless simulation of state preparation; a real prepared state would carry an error that distillation has to remove. QuantumAtlas simulation.",
        }),
        p("The simulator has no classically controlled gates, but the deferred-measurement principle gives an exact substitute: a correction controlled by a measured bit equals a quantum-controlled correction applied before the measurement. Controlled-S is CP(π/2), so the whole injection fits in two qubits. To check that the data really received T, the last two gates on q0 apply T† and H. If injection worked, they undo T|+⟩ back to |+⟩ and then to |0⟩, so q0 should always read 0."),
        circuit({
          title: "Magic-state injection with a deferred S correction",
          n: 2,
          cols: [[g.H(0), g.H(1)], [g.T(1)], [g.CX(0, 1)], [g.CP(1, 0, Math.PI / 2)], [g.TDG(0)], [g.H(0)]],
          shots: 1024,
          predict: "q0 is the data qubit, prepared in |+⟩. q1 is the ancilla, prepared in T|+⟩. The CNOT from data to ancilla and the controlled-S from ancilla to data perform injection. Then T† and H on q0 test whether q0 now holds T|+⟩. Results show q0 as the rightmost bit. What do you expect for q0, and for q1?",
          explain: "About half the shots read 00 and half read 10: the ancilla q1 is a fair coin, and q0 is always 0, so the data qubit held exactly T|+⟩ in both branches. Remove the controlled-S column and NumPy gives 00 50%, 10 25%, 11 25%: when the ancilla reads 1 the data holds T†|+⟩, and the test fails half of that time. The controlled-S stands in for the classically controlled S used on real machines. Ideal, noiseless simulation. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "distillation",
      heading: "15-to-1 distillation and where 35p³ comes from",
      blocks: [
        p("A magic state prepared directly on hardware, then injected into a code, carries roughly the physical error rate, say 10⁻³. A long algorithm needs far better. Bravyi and Kitaev showed in 2004 how to purify such states using only Clifford operations and measurements. Their 15-qubit protocol takes 15 noisy copies, checks them against each other, and keeps one cleaner copy when every check passes."),
        callout("A naming clash worth knowing", "In the Bravyi–Kitaev paper the 15-qubit protocol distils what they call H-type states, eigenstates of the Hadamard gate, while their T-type states are a different family handled by a 5-qubit protocol. The state T|+⟩ used for the T gate today is Clifford-equivalent to their H-type state, so modern papers call the same protocol 15-to-1 distillation of T states. The physics is the same; only the label changed."),
        p("The protocol is built on the 15-qubit code from the first section. Because T† acts transversally there, applying noisy T-type rotations to all 15 qubits of an encoded |+_L⟩ creates an encoded magic state. Its X-type checks are the four rows of the [15,4] code, whose words have weight 8. A Z error pattern on the 15 rotations goes undetected only when it passes all four checks, which means it is one of the 2,048 words of the [15,11] Hamming code. Among those, the even-weight words act trivially, and the odd-weight words flip the logical state."),
        example(
          "Counting the undetected errors",
          "I listed all 2¹⁵ = 32,768 patterns of Z errors and kept the ones that pass the four checks. There are 2,048, with weight distribution 1, 35, 105, 168, 280, 435, 435, 280, 168, 105, 35, 1 for weights 0, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15.",
          "No pattern of weight 1 or 2 passes, so any one or two faulty input states are always caught and the batch is discarded.",
          "Exactly 35 patterns of weight 3 pass, and all of them have odd weight, so they corrupt the output. That is the 35.",
          "If each input fails independently with probability p, the chance of one particular weight-3 pattern is p³(1 − p)¹², so to leading order the output error is 35p³.",
          "The exact result divides the total probability of the odd-weight undetected patterns by the probability that all checks pass. My enumeration reproduces Bravyi and Kitaev’s closed form (their Eq. 34) and acceptance probability [1 + 15(1 − 2p)⁸]/16 (their Eq. 35) to all printed digits."
        ),
        table(
          ["Input error p", "Acceptance", "Output, exact", "35p³", "Raw states per output"],
          [
            ["10⁻²", "0.860", "3.61 × 10⁻⁵", "3.50 × 10⁻⁵", "17.4"],
            ["10⁻³", "0.985", "3.51 × 10⁻⁸", "3.50 × 10⁻⁸", "15.2"],
            ["10⁻⁴", "0.9985", "3.50 × 10⁻¹¹", "3.50 × 10⁻¹¹", "15.0"],
            ["0.05", "0.466", "5.14 × 10⁻³", "4.38 × 10⁻³", "32.2"],
            ["0.141", "0.129", "0.1401", "0.098", "117"],
          ],
          "One round of 15-to-1 with independent Z-type input errors. Raw states per output is 15 divided by the acceptance probability. Computed by enumeration in NumPy."
        ),
        p("At small p the approximation 35p³ is excellent and almost every batch passes. Near p = 0.141 the output is no better than the input: this is the distillation threshold, which my bisection puts at 0.1415, matching the 0.141 given by Bravyi and Kitaev. Above it the protocol makes states worse."),
        h3("Two rounds"),
        p("Since the output error is cubic, rounds can be stacked. Feeding 15 outputs of a first round into a second round gives roughly 35(35p³)³."),
        example(
          "Two rounds from p = 10⁻² and from p = 10⁻³",
          "From p = 10⁻²: round one gives 3.61 × 10⁻⁵, round two 1.65 × 10⁻¹² (the approximation gives 1.50 × 10⁻¹²), at about 262 raw states per final state.",
          "From p = 10⁻³: round one gives 3.51 × 10⁻⁸, round two 1.51 × 10⁻²¹, at about 228 raw states per final state.",
          "The second figure is far below anything an algorithm needs, which is why at p = 10⁻³ designers look for a single well-built round rather than two."
        ),
        p("Litinski adds an important caution. The 35p³ count assumes that every faulty input suffers a Z-type error. Under a random Pauli error model, where some faults are harmless or are caught by other checks, his paper estimates the output nearer to 10.37p³. The coefficient depends on the noise model, so quoted factory performance should always come with the model behind it."),
      ],
    },
    {
      id: "factories",
      heading: "What a factory costs, and the T-count budget",
      blocks: [
        p("A distillation factory is a region of the chip that runs the protocol over and over: it receives injected states, performs the encoded checks with lattice surgery, and outputs one good state per cycle of the protocol. Its cost is counted in qubits, cycles, and their product, qubit-cycles."),
        p("Litinski’s paper argues that factories had been built far too conservatively. In 15-to-1, only some of the qubits have to protect against errors that the checks cannot catch, so the rest can use a much smaller code distance. His Table 1 lists the resulting protocols, labelled by three distances."),
        table(
          ["Protocol (Litinski, Table 1)", "Physical error", "Output error", "Qubits", "Cycles", "Qubit-cycles"],
          [
            ["(15-to-1) with distances 7, 3, 3", "10⁻⁴", "4.4 × 10⁻⁸", "810", "18.1", "14,600"],
            ["(15-to-1) with distances 9, 3, 3", "10⁻⁴", "9.3 × 10⁻¹⁰", "1,150", "18.1", "20,700"],
            ["(15-to-1) with distances 11, 5, 5", "10⁻⁴", "1.9 × 10⁻¹¹", "2,070", "30.0", "62,000"],
            ["(15-to-1) with distances 17, 7, 7", "10⁻³", "4.5 × 10⁻⁸", "4,620", "42.6", "197,000"],
          ],
          "Single-level factories as reported by Litinski (2019), circuit-level noise of the stated strength. The last column is the product of the two before it, which I checked: 4,620 × 42.6 = 196,812."
        ),
        p("The table turns T-count into hardware. A program needs one magic state per T gate, and the per-state error must be small compared with one over the T-count, or the run fails. The same arithmetic as in The Path to Fault Tolerance applies: with N_T gates each failing with probability ε, the run succeeds with probability about exp(−N_T ε)."),
        example(
          "Sizing factories for an illustrative program",
          "Illustration: a program with 10⁶ T gates, on hardware with p = 10⁻³ and a 1 µs code cycle.",
          "The (17, 7, 7) factory gives 4.5 × 10⁻⁸ per state. Expected T failures: 10⁶ × 4.5 × 10⁻⁸ = 0.045, so the success chance is exp(−0.045) = 0.956. One level is enough.",
          "One factory makes one state every 42.6 cycles, which at 1 µs per cycle is about 23,500 states per second. It produces the 10⁶ states in about 43 seconds.",
          "Now take 10⁹ T gates. The same factory would give 45 expected failures, so it is no longer good enough; the program needs output errors near 10⁻¹⁰ or below, from a larger factory, two levels, or a better method.",
          "Rate matters too. To finish 10⁹ T gates in one day needs 10⁹ / 86,400 = 11,574 states per second. A week allows 1,653 per second. Fewer factories mean a longer run, which is exactly the trade Gidney’s 2025 estimate reports: its runtime grew compared with 2019 partly because it uses fewer magic state factories."
        ),
      ],
    },
    {
      id: "cultivation",
      heading: "Magic state cultivation",
      blocks: [
        p("Distillation spends many noisy states to make one good one. Gidney, Shutty and Jones proposed in 2024 a different route, which they call cultivation: start from one injected state inside a small code, check it repeatedly while gradually growing the code around it, and throw it away at the first sign of trouble. The state is grown rather than distilled."),
        p("Their abstract reports three things. Cultivation fits inside a single surface-code patch. It uses about as many physical gates as a lattice-surgery CNOT of the same reliability. And under uniform depolarising circuit noise of 10⁻³ it reaches logical error rates as low as 2 × 10⁻⁹ with an order of magnitude fewer qubit-rounds than earlier methods, improving to 4 × 10⁻¹¹ when the noise is halved to 5 × 10⁻⁴. These are the authors’ simulation results, not hardware measurements."),
        example(
          "What those error rates buy",
          "At 2 × 10⁻⁹ per state, a program with 10⁸ T gates expects 0.2 T failures, a success chance of exp(−0.2) = 0.82.",
          "At 4 × 10⁻¹¹ per state, a program with 10⁹ T gates expects 0.04 failures, a success chance of exp(−0.04) = 0.96.",
          "The improvement from 2 × 10⁻⁹ to 4 × 10⁻¹¹ is a factor of 50 for a factor of 2 in physical noise. Distillation’s 35p³ would give a factor of 8 for the same change, so cultivation responds more strongly to better hardware in this regime.",
          "The authors suggest that, given this, further distillation may never be needed in practice. That is their assessment from simulation; it has not been demonstrated on hardware."
        ),
        p("Gidney’s 2025 RSA-2048 estimate names cultivation as one of three main reasons its qubit count fell below one million."),
      ],
    },
    {
      id: "inference",
      heading: "Decoding is a guess about what happened",
      blocks: [
        p("The checks of a code report where errors ended, not which errors occurred. Many error patterns give the same syndrome, so a decoder has to pick one. The principled choice is the most probable explanation, given the error rates. To see this concretely, take a five-bit repetition code with data bits d0 to d4 and four checks cᵢ = dᵢ ⊕ dᵢ₊₁, each bit flipping with probability p = 0.05 (an illustrative value)."),
        example(
          "Two explanations for one syndrome",
          "Suppose checks c0 and c3 fire and c1, c2 do not. Exactly two error patterns produce this: flips on d0 and d4, or flips on d1, d2 and d3. They are complements of each other, and every syndrome of this code has exactly two such explanations.",
          "P(d0, d4 flipped) = p²(1 − p)³ = 2.14 × 10⁻³. P(d1, d2, d3 flipped) = p³(1 − p)² = 1.13 × 10⁻⁴.",
          "Normalising, the decoder is 95.0% sure of the two-flip explanation and 5.0% sure of the three-flip one. The ratio is exactly (1 − p)/p = 19.",
          "Undoing the two-flip explanation leaves a 5% chance that the truth was the other one; correction plus error then flips all five bits, a logical error. That residual is the logical error rate."
        ),
        p("For this tiny code, a decoder can simply store the best answer for every syndrome. That is a lookup table, and for a code with a handful of checks it is the fastest decoder possible. The trouble is its size."),
        table(
          ["Surface code distance d", "Checks per round, d² − 1", "Table entries for one round, 2^(d² − 1)", "One check type over d rounds"],
          [
            ["3", "8", "256", "2¹² = 4,096"],
            ["5", "24", "1.7 × 10⁷", "2⁶⁰ ≈ 1.2 × 10¹⁸"],
            ["7", "48", "2.8 × 10¹⁴", "2¹⁶⁸ ≈ 3.7 × 10⁵⁰"],
            ["11", "120", "1.3 × 10³⁶", "2⁶⁶⁰ ≈ 4.8 × 10¹⁹⁸"],
          ],
          "Lookup-table size. The last column counts the syndromes of one check type, (d² − 1)/2 checks, over d rounds, as needed when measurements can fail. My arithmetic."
        ),
        p("Distance 5 already needs about 17 million entries for one perfect round, and more than 10¹⁸ once measurement errors force the decoder to look across rounds. Practical decoders compute their answer each time from the structure of the code."),
      ],
    },
    {
      id: "matching",
      heading: "Minimum-weight perfect matching, worked by hand",
      blocks: [
        p("In the surface code and the repetition code, a single error flips at most two checks, and a chain of errors flips only the checks at its two ends. So the fired checks, called defects, come in pairs joined by chains, or a defect is joined by a chain to the edge of the code. Decoding becomes: draw a graph whose nodes are checks (plus a boundary node), whose edges are possible single errors, and pair up the defects along the cheapest set of paths. This is a minimum-weight perfect matching problem, which Edmonds’ blossom algorithm solves in polynomial time."),
        p("The weights make cheapest mean most probable. Give an edge whose error has probability p the weight w = ln((1 − p)/p), the choice stated by Higgott and Gidney for their Sparse Blossom decoder. The probability of a set of errors is proportional to the product of p/(1 − p) over its edges, which is exp(−total weight). Minimising the total weight maximises the probability."),
        table(
          ["Error probability p", "Edge weight ln((1 − p)/p)"],
          [
            ["0.5", "0 (a coin toss: no information)"],
            ["0.2", "1.386"],
            ["0.1", "2.197"],
            ["0.05", "2.944"],
            ["0.01", "4.595"],
            ["0.001", "6.907"],
          ],
          "Rarer errors give longer edges. My arithmetic."
        ),
        example(
          "Matching the syndrome c0, c3 on the five-bit chain",
          "Graph: checks c0, c1, c2, c3 in a line; edges d1, d2, d3 join neighbouring checks; edges d0 and d4 join c0 and c3 to the boundary. With p = 0.05 every edge weighs 2.944.",
          "Option A: pair c0 with c3 along d1, d2, d3. Weight 3 × 2.944 = 8.833.",
          "Option B: send c0 to the boundary along d0 and c3 to the boundary along d4. Weight 2 × 2.944 = 5.889.",
          "B is lighter, so matching flips d0 and d4, the same answer as the 95% explanation above. The weight difference, 2.944, equals ln 19, the log of the probability ratio.",
          "Now make d1, d2 and d3 noisier, p = 0.3 (weight 0.847 each), with d0 and d4 at 0.05. Option A weighs 2.542 and option B still 5.889, so matching now picks A. Enumeration agrees: A has posterior probability 0.966. Good weights let the decoder use what calibration knows about each qubit."
        ),
        p("Surface-code decoding works the same way in three dimensions. Checks are compared between consecutive rounds, and a defect is a change from one round to the next. A data error makes two defects in the same round, while a faulty measurement makes two defects on the same check in consecutive rounds. Both are edges in a space-time graph, each weighted by its own probability, and the matching runs on the whole graph."),
        p("The widget below produces such a syndrome on a three-qubit repetition code."),
        diagram("rep-code", "The three-qubit repetition code: two ancillas measure the parities of neighbouring data qubits, and the table maps each syndrome (anc 1, anc 2) to the single flip it points to. In the widget, data 1 to 3 are q0 to q2 and anc 1, anc 2 are q3, q4."),
        circuit({
          title: "Repetition-code syndrome for a flip on the third data qubit",
          n: 5,
          cols: [[g.RY(0, 1.0)], [g.CX(0, 1)], [g.CX(0, 2)], [g.X(2)], [g.CX(0, 3)], [g.CX(1, 3)], [g.CX(1, 4)], [g.CX(2, 4)]],
          measure: [3, 4],
          shots: 1024,
          predict: "RY(1.0) and two CNOTs encode cos(0.5)|000⟩ + sin(0.5)|111⟩ on q0 to q2. X on q2 is the error. Ancilla q3 learns the parity of q0 and q1, and q4 the parity of q1 and q2. Only q3 and q4 are measured, shown as q4 q3 with q3 on the right. What syndrome appears, and does it vary from shot to shot?",
          explain: "Every shot reads 10: q4 = 1 and q3 = 0, which is anc 1 = 0, anc 2 = 1 in the diagram’s order, pointing at the third data qubit. The syndrome is the same for both parts of the superposition, so measuring it reveals nothing about the encoded amplitudes (NumPy gives 77.0% and 23.0% for the two data patterns, cos²(0.5) and sin²(0.5), untouched). A decoder receiving 10 matches the q4 defect to the boundary through q2. Ideal, noiseless simulation with the error put in by hand. QuantumAtlas simulation.",
        }),
        h3("How fast matching has become"),
        p("Matching was long thought too slow for real time. Higgott and Gidney’s Sparse Blossom, released in PyMatching version 2, avoids the all-to-all shortest-path searches of earlier implementations and works directly on the detector graph. They report a mean of 0.62 µs per round for distance-17 surface-code circuits at 0.1% circuit noise on a single core, decoding both bases, and 3.5 µs per round at distance 29, with an almost-linear running time below threshold in practice. Google’s real-time decoder in its 2024 below-threshold experiment was a specialised version of Sparse Blossom."),
      ],
    },
    {
      id: "union-find",
      heading: "Union-find: almost linear time",
      blocks: [
        p("Delfosse and Nickerson proposed a decoder that gives up a little accuracy for guaranteed speed. It grows a cluster around each defect, half an edge at a time. Clusters that touch merge. A cluster stops growing once it contains an even number of defects or touches the boundary, since it can then be explained internally. When no odd cluster is left, a simple peeling step picks a correction inside each cluster."),
        example(
          "Union-find on the c0, c3 syndrome",
          "Step 1: the clusters around c0 and c3 each grow half an edge in every direction: towards the boundary along d0 and d4, and inwards along d1 and d3.",
          "Step 2: they grow another half edge. The c0 cluster now covers d0 completely and reaches the boundary; the c3 cluster covers d4 and reaches the other boundary. Both clusters also cover one inner edge, reaching c1 and c2, but they do not touch each other because d2 is still uncovered.",
          "Both clusters are now neutral, so growth stops. Peeling the c0 cluster finds that flipping d0 explains its one defect; peeling the c3 cluster gives d4.",
          "Matching gave the same correction, d0 and d4. On larger graphs they can differ: clusters grow equally in all directions instead of weighing paths exactly."
        ),
        p("The payoff is in the running time. The authors prove a worst-case complexity of O(n α(n)) for n physical qubits, where α is the inverse Ackermann function, which is at most 3 for any practical n, so the cost is effectively linear. For the toric code they report thresholds of 9.9% with perfect measurements and 2.6% with faulty measurements, and the decoder also handles erased qubits, which suits platforms where losing a qubit can be detected."),
      ],
    },
    {
      id: "bp-osd",
      heading: "Belief propagation and OSD for qLDPC codes",
      blocks: [
        p("Matching relies on each error flipping at most two checks. The qLDPC codes discussed in The Path to Fault Tolerance, such as IBM’s gross code, break this: one error can flip three or more checks. Their standard decoder comes from classical coding theory. Belief propagation (BP) passes messages along the bipartite graph between bits and checks, each message being a log-likelihood that a bit flipped, and after a few rounds every bit has an estimate of its own flip probability."),
        example(
          "BP on the five-bit chain",
          "Syndrome c1 and c3 fire, p = 0.05 on every bit. Exact enumeration of the two consistent patterns gives the flip probabilities (0.05, 0.05, 0.95, 0.95, 0.05) for d0 to d4.",
          "I ran sum-product BP in log-likelihood form, starting each bit at ln(19) = 2.944. After ten rounds it gave exactly the same five numbers.",
          "Flipping every bit with probability above ½, d2 and d3, matches the syndrome, so BP succeeds here.",
          "This works because the chain’s graph has no loops, and on a loop-free graph BP is exact. qLDPC graphs are full of short loops, and quantum codes are degenerate (many different errors are equivalent), so BP often settles on bit estimates whose hard decision does not satisfy the syndrome."
        ),
        p("Ordered statistics decoding (OSD) repairs this. It ranks bits by BP’s confidence, takes the most likely ones as a fixed set, and solves the remaining linear equations over the binary field so that the syndrome is satisfied exactly. Roffe, White, Burton and Campbell showed that BP+OSD works as a general decoder across hypergraph-product qLDPC codes, reporting thresholds for all three families they tested and a toric-code threshold of 9.9 ± 0.2%, close to matching. The linear algebra in OSD is slow compared with matching, which is why real-time decoding of qLDPC codes is still an open engineering problem."),
      ],
    },
    {
      id: "neural",
      heading: "Neural-network decoders",
      blocks: [
        p("Matching assumes independent errors with known rates. Real devices also have correlated errors, leakage and analog readout signals, which a network trained on device data can learn from. Bausch and colleagues at Google DeepMind and Google Quantum AI built a recurrent, transformer-based decoder. Their abstract reports that on real data from the Sycamore processor it beat the best algorithmic decoders at distances 3 and 5, that it kept its advantage on simulated data with cross-talk, leakage and analog readout up to distance 11, and that it stayed accurate far beyond the 25 cycles it was trained on."),
        p("The 2024 below-threshold paper shows the trade-off clearly. Its neural-network decoder gave the best error suppression, Λ = 2.14 ± 0.02, against 2.04 ± 0.02 for an ensemble of matching decoders on the same data, but it ran offline. On the 72-qubit chip at distance 5, the real-time decoder reached a logical error of 0.35% per cycle, while the neural network run afterwards on the same data reached 0.269%. That is 1.3 times fewer logical errors, obtained after the fact. Accuracy and speed are still separate prizes."),
      ],
    },
    {
      id: "real-time",
      heading: "Keeping up: throughput, latency and backlog",
      blocks: [
        p("Two different speeds matter. Throughput is how many rounds of syndrome the decoder can process per second; it must at least match the rate at which the hardware produces them. Latency is the delay between the last needed round arriving and the correction coming back. Google’s paper defines latency this way and reports 63 ± 17 µs on average at distance 5, stable over runs of up to 10⁶ cycles of 1.1 µs, about 1.1 seconds. That latency is 57 cycles long, which is fine because the throughput kept pace."),
        p("Usually the decoder’s answer is not needed at once. Pauli corrections can be tracked in software (the Pauli frame) and folded into later measurement results. The exception is the T gate. Injection needs the S correction exactly when the ancilla reads 1, and whether it really read 1 is known only after the decoder has processed every round up to that measurement. Gidney’s 2025 estimate builds this in as a 10 µs control reaction time. The machine must wait for the decoder at every T gate."),
        p("Google’s supplement warns that a decoder whose throughput falls short lets a syndrome backlog accumulate. The following simple model, my own, shows why a small shortfall is so damaging."),
        example(
          "A decoder 10% too slow",
          "Model: the program does r = 100 rounds of work between T gates. The decoder needs f rounds of time to process one round of data. The machine idles, still producing syndrome rounds, while it waits at each T gate, and those idle rounds must be decoded too.",
          "If gate k−1 finishes at time a(k−1), gate k is measured at a(k−1) + r and is ready at a(k) = f(a(k−1) + r). The wait grows by a factor f per T gate.",
          "The table below runs this for four values of f. With f = 0.9 there is no backlog and 100 T gates take 11 ms. With f = 1.1 the run takes 16.7 s, and the wait keeps multiplying, so a program with millions of T gates is impossible unless f < 1."
        ),
        table(
          ["Decoder speed f", "Wait before T gate 10", "Wait before T gate 100", "Time for 100 T gates"],
          [
            ["0.9", "0", "0", "11 ms"],
            ["1.05", "63 rounds", "1.3 × 10⁴ rounds", "0.30 s"],
            ["1.1", "159 rounds", "1.4 × 10⁶ rounds", "16.7 s"],
            ["1.5", "5,667 rounds", "4.1 × 10¹⁹ rounds", "1.3 × 10¹⁴ s"],
          ],
          "Backlog model with 100 rounds of work between T gates and a 1.1 µs round. My model and arithmetic, for illustration."
        ),
        callout("What to look for in decoder claims", "Ask whether the decoder ran in real time or offline, what its throughput per round was compared with the cycle time, what its latency was, at what distance, and whether its logical error rate was quoted with the same decoder. A decoder that is accurate offline and one that keeps up in real time are, today, often two different programs."),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        check(
          ["Applying T to all qubits of a weight-w basis state multiplies it by ωʷ with ω = e^(iπ/4). Why does this show T⊗⁷ is not a logical gate on the Steane code?", "|0_L⟩ contains codewords of weight 0 and 4, which receive phases 1 and ω⁴ = −1. Different components get different phases, so the state leaves the code space. A logical gate must give one phase per logical basis state."],
          ["Verify that injection works when the ancilla reads 1, for |ψ⟩ = |1⟩.", "Start |1⟩ ⊗ (|0⟩ + ω|1⟩)/√2. The CNOT flips the ancilla: |1⟩(|1⟩ + ω|0⟩)/√2. Outcome 1 leaves |1⟩, then S gives i|1⟩. T|1⟩ = ω|1⟩. The two differ by the global phase i/ω = e^(iπ/4), so the gate is correct."],
          ["How many T gates does a circuit of 250 Toffolis have in the 7-T decomposition?", "250 × 7 = 1,750."],
          ["Estimate the 15-to-1 output error for p = 2 × 10⁻³, and the acceptance probability.", "35p³ = 35 × 8 × 10⁻⁹ = 2.8 × 10⁻⁷. Acceptance [1 + 15(1 − 0.004)⁸]/16 = [1 + 15 × 0.9684]/16 ≈ 0.970."],
          ["Why are 15 inputs with two bad states always rejected rather than producing a bad output?", "No Z-error pattern of weight 1 or 2 passes all four checks (the smallest undetected weight is 3), so one or two faults always trigger a check and the batch is discarded."],
          ["What is the weight of an edge with error probability 0.02, and how does it compare with two edges of probability 0.1?", "ln(0.98/0.02) = ln 49 = 3.892. Two edges at 0.1 weigh 2 × 2.197 = 4.394. The single 0.02 error is more likely than the pair of 0.1 errors (0.02/0.98 = 0.0204 against (0.1/0.9)² = 0.0123)."],
          ["On the five-bit chain with uniform p = 0.05, which correction does matching choose for the syndrome c1, c2?", "Pair c1 with c2 through d2, weight 2.944, against sending both to the boundaries along d1, d0 and d3, d4, weight 11.78. Enumeration gives posterior 0.9999 for the single flip on d2."],
          ["How many lookup-table entries does one round of a distance-9 surface code need?", "d² − 1 = 80 checks, so 2⁸⁰ ≈ 1.2 × 10²⁴ entries."],
          ["Sparse Blossom decodes distance 29 at 3.5 µs per round on one core. Is that enough for a 1.1 µs cycle?", "No: f = 3.5/1.1 = 3.2 on a single core, so the backlog model says the waits explode. Parallel or specialised hardware is needed at that size, which is why decoding at scale is an engineering topic of its own."],
          ["In the backlog model with r = 100 and f = 1.1, what is the wait before the first T gate?", "Gate 1 is measured at round 100 and ready at 1.1 × 100 = 110, so the wait is 10 rounds. It then compounds: 159 rounds by gate 10."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Restrictions on Transversal Encoded Quantum Gate Sets", url: "https://arxiv.org/abs/0811.4262", publisher: "B. Eastin and E. Knill, arXiv:0811.4262; Phys. Rev. Lett. 102, 110502 (2009), DOI 10.1103/PhysRevLett.102.110502", note: "Opened 21 December 2026 (abstract page). Checked: the abstract’s result that a code detecting an arbitrary error on any single subsystem cannot have a universal, transversal encoded gate set, and its point that transversal gates do not spread errors within a block." },
    { title: "Universal Quantum Computation with ideal Clifford gates and noisy ancillas", url: "https://arxiv.org/abs/quant-ph/0403025", publisher: "S. Bravyi and A. Kitaev, arXiv:quant-ph/0403025; Phys. Rev. A 71, 022316 (2005)", note: "Opened 21 December 2026 (abstract page and full text PDF). Checked: the abstract’s claim that Clifford operations plus magic states suffice for universal computation; Definition 1 of T-type and H-type magic states; the 15-qubit protocol of Section VI distilling H-type states, with success probability [1 + 15(1 − 2ε)⁸]/16 (Eq. 35), closed-form output error (Eq. 34) with weight enumerator x¹⁵ + 15x⁷y⁸, small-ε result ε_out ≈ 35ε³ (Eq. 38) and threshold ε₀ ≈ 0.141 (Eq. 37); the separate 5-qubit protocol for T-type states." },
    { title: "Magic State Distillation: Not as Costly as You Think", url: "https://arxiv.org/abs/1905.06903", publisher: "D. Litinski, arXiv:1905.06903; Quantum 3, 205 (2019)", note: "Opened 21 December 2026 (abstract page and full text PDF). Checked: the abstract’s argument that most distillation qubits can use a low code distance; Section 1’s remark that 15-to-1 is often characterised by an output error of 35p³ under Z-type errors, and its estimate of about 10.37p³ under random Pauli errors; Table 1 entries including (15-to-1)₇,₃,₃ at p = 10⁻⁴ (output 4.4 × 10⁻⁸, 810 qubits, 18.1 cycles, 14,600 qubit-cycles) and (15-to-1)₁₇,₇,₇ at p = 10⁻³ (output 4.5 × 10⁻⁸, 4,620 qubits, 42.6 cycles, 197,000 qubit-cycles)." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "C. Gidney, arXiv:2505.15917 (2025)", note: "Opened 21 December 2026 (abstract page). Checked: fewer than one million noisy qubits and less than a week; assumptions of a square grid with nearest-neighbour connections, 0.1% gate error, 1 µs surface code cycle and 10 µs control reaction time; savings attributed to approximate residue arithmetic, yoked surface codes and magic state cultivation; longer runtime than 2019 because of more Toffoli gates and fewer magic state factories; Toffoli count reduced by more than 100 times compared with Chevignard, Fouque and Schrottenloher (2024)." },
    { title: "Magic state cultivation: growing T states as cheap as CNOT gates", url: "https://arxiv.org/abs/2409.17595", publisher: "C. Gidney, N. Shutty and C. Jones, arXiv:2409.17595 (2024)", note: "Opened 21 December 2026 (abstract page). Checked: cultivation fits in one surface code patch and uses about as many physical gates as a lattice-surgery CNOT of the same reliability; infidelity estimated from injection to idling at distance 15; an order of magnitude fewer qubit-rounds than prior work to reach logical error rates as low as 2 × 10⁻⁹ under 10⁻³ uniform depolarising circuit noise; 4 × 10⁻¹¹ when the noise is halved to 5 × 10⁻⁴; the authors’ view that further distillation may never be needed in practice." },
    { title: "Sparse Blossom: correcting a million errors per core second with minimum-weight matching", url: "https://arxiv.org/abs/2303.15933", publisher: "O. Higgott and C. Gidney, arXiv:2303.15933; Quantum (2025), DOI 10.22331/q-2025-01-20-1600", note: "Opened 21 December 2026 (abstract page and full text PDF). Checked: MWPM is the most widely used decoder for surface codes; edge weights w = log((1 − p)/p) (Section 2.2) and the virtual boundary node; Edmonds’ blossom algorithm cited as the polynomial-time matching method; under one microsecond per round for distance-17 surface code circuits at 0.1% circuit noise on one core, mean 0.62 µs (Section 6), and 3.5 µs at distance 29; almost-linear observed running time below threshold; release in PyMatching version 2." },
    { title: "Almost-linear time decoding algorithm for topological codes", url: "https://arxiv.org/abs/1709.06218", publisher: "N. Delfosse and N. H. Nickerson, arXiv:1709.06218; Quantum 5, 595 (2021)", note: "Opened 21 December 2026 (abstract page). Checked: worst-case complexity O(n α(n)) with α the inverse Ackermann function, at most 3 for practical purposes; optimal for Pauli errors up to weight (d − 1)/2 and up to d − 1 lost qubits; toric-code thresholds of 9.9% with perfect syndrome measurements and 2.6% with faulty measurements; handles Pauli errors, erasure and combinations." },
    { title: "Decoding Across the Quantum LDPC Code Landscape", url: "https://arxiv.org/abs/2005.07016", publisher: "J. Roffe, D. R. White, S. Burton and E. T. Campbell, arXiv:2005.07016; Phys. Rev. Research 2, 043423 (2020)", note: "Opened 21 December 2026 (abstract page). Checked: BP+OSD proposed as a general decoder for hypergraph-product qLDPC codes; simulations on topological, fixed-rate random and semi-topological code families; thresholds for all three with evidence of exponential error suppression; toric-code threshold 9.9 ± 0.2%, approaching minimum-weight perfect matching." },
    { title: "Learning to Decode the Surface Code with a Recurrent, Transformer-Based Neural Network", url: "https://arxiv.org/abs/2310.05900", publisher: "J. Bausch, A. W. Senior, F. J. H. Heras et al., arXiv:2310.05900; Nature (2024), DOI 10.1038/s41586-024-08148-8", note: "Opened 21 December 2026 (abstract page). Checked: a recurrent, transformer-based network that outperforms state-of-the-art algorithmic decoders on real Sycamore data at distances 3 and 5; keeps its advantage on simulated data with cross-talk, leakage and analog readout up to distance 11; accuracy holds well beyond the 25 cycles it was trained on." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/pdf/2408.13687", publisher: "Google Quantum AI and collaborators, arXiv:2408.13687 (2024)", note: "Opened 21 December 2026 (full text PDF). Checked: average decoder latency 63 ± 17 µs at distance 5 up to 10⁶ cycles with a 1.1 µs cycle, latency defined from the decoder receiving the final cycle to returning its correction; the supplement’s statement that a decoder whose throughput falls short lets a syndrome backlog accumulate; the real-time decoder built on a specialised Sparse Blossom; Λ = 2.14 ± 0.02 (neural network) and 2.04 ± 0.02 (ensembled matching) on the 105-qubit chip; real-time ε₅ = 0.35% with Λ = 2.0 ± 0.1 against 0.269% for the offline neural network on the same data." },
  ],
};
