import type { Lesson } from "../lessonTypes";
import { p, h3, ul, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

// RY angle that gives P(0) = 0.75 and P(1) = 0.25 on the input qubit: θ = π/3, since cos²(π/6) = 0.75.
const TH75 = Math.PI / 3;

export const repetitionCodeAndSteaneCodeLesson: Lesson = {
  slug: "repetition-code-and-steane-code",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "The Repetition Code and the Steane Code",
  seoTitle: "The Repetition Code and the Steane Code: Majority-Vote Failure Tables, Ancilla Syndrome Extraction, Phase-Flip Code, Shor’s 9-Qubit Code, Google’s Distance-29 Repetition Code, the [7,4,3] Hamming Code, CSS Construction, Transversal Gates and Concatenation, with Worked Numbers",
  description:
    "Two codes worked through in full. The repetition code: exact majority-vote failure rates for 3, 5, 7 and 9 copies, ancilla-based syndrome extraction, the phase-flip version in the Hadamard basis, a proof that it gives no protection against the other error type, Shor’s nine-qubit fix, and what Google’s repetition-code experiments measured. The Steane code: built from the [7,4,3] Hamming code, its six checks, distance 3 checked by brute force, decoding X and Z separately, exact failure rates, transversal H, S and CNOT checked in NumPy, why T fails, concatenation, and trapped-ion experiments.",
  intro: [
    "The overview lesson on quantum error correction introduced the three-qubit code, its syndrome table and a first look at the Steane code. This lesson stays with those two families and takes them apart properly. The repetition code is the simplest code there is, yet it is still the workhorse of real experiments: Google Quantum AI reported a distance-29 version of it in 2024. The Steane code is the smallest code built by the general CSS recipe, which turns two classical codes into one quantum code, and it is the code behind several trapped-ion demonstrations of logical gates.",
    "We start with exact failure rates for the classical repetition code, build the quantum bit-flip and phase-flip codes as five-qubit circuits with ancillas doing the checking, show that each is blind to the other error type, and see how Shor’s nine-qubit code closes the gap. After Google’s repetition-code results, we build the Steane code from the Hamming code, check its distance by brute force, decode errors by hand, test which gates are transversal, and use concatenation to see where a threshold comes from.",
    "Stabilizer language is used throughout. The lesson on the stabilizer formalism covers it from the ground up, so here it is only recalled where it is needed. Every probability, matrix identity and code property on this page was checked in NumPy; experimental numbers come only from the papers listed at the end and are given as the authors’ reported values.",
  ],
  youWillLearn: [
    "Exact majority-vote failure rates for 3 to 9 copies, and how many copies a target needs.",
    "How ancillas read the parities Z₁Z₂ and Z₂Z₃ without reading the data.",
    "How Hadamards turn the bit-flip code into the phase-flip code, and why each triples the other error type.",
    "How Shor’s nine-qubit code nests the two, and what degeneracy means.",
    "What Google Quantum AI reported for repetition codes in 2021 (Λ ≈ 3) and 2024 (Λ = 8.4, distance 29, an error floor near 10⁻¹⁰).",
    "How the Steane code is built from the [7,4,3] Hamming code and decoded with two Hamming syndromes.",
    "Which gates are transversal on the Steane code (H, S with a twist, CNOT), and why T is not.",
    "How concatenation gives a threshold, and what trapped-ion experiments with the seven-qubit code showed.",
  ],
  prerequisites: [
    { slug: "the-stabilizer-formalism", title: "The Stabilizer Formalism" },
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
  ],
  next: [
    { slug: "the-surface-code", title: "The Surface Code" },
    { slug: "magic-states-and-decoders", title: "Magic States and Decoders" },
  ],
  checkedOn: "December 21, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Every formula and calculated value (majority-vote failure tables, required code lengths, five-qubit circuit outcomes, phase-error rates of the bit-flip code, Shor-code syndromes, the Hamming code’s codewords and weights, Steane code states and stabilizers, the brute-force distance check, exact Steane failure probabilities and pseudo-thresholds, transversal H, S, T and CNOT actions, concatenation recursions, and arithmetic on reported experimental numbers) was checked by direct computation in NumPy 2.5.3. Circuit widgets are QuantumAtlas simulations of a noiseless device; errors in them are inserted by hand as gates. Each reference below was opened on 21 December 2026, and the note on each says what was checked there. Experimental figures are the authors’ reported values at the date of the source.",
  sections: [
    {
      id: "where-this-fits",
      heading: "Where this lesson picks up",
      blocks: [
        p("The lesson on quantum error correction already showed the three-qubit code with a flip on the middle qubit, its syndrome table, and the Steane parity-check matrix with an X error on qubit 5. Those examples are not repeated here. This page asks the next questions: how the repetition code behaves at longer lengths, how ancillas extract the syndrome, what happens to the other error type, and what makes the Steane code work, gate by gate."),
        p("A code’s distance d is the smallest number of qubits an undetectable logical error has to touch, and the code corrects up to t = ⌊(d − 1)/2⌋ errors. For a repetition code d is the number of copies, but only against one error type; against the other, as we will prove, d = 1."),
        table(
          ["Code", "Qubits", "Checks", "Protects against", "Distance"],
          [
            ["Repetition (bit-flip), n copies", "n", "n − 1 checks of type ZᵢZᵢ₊₁", "X errors only", "n against X, 1 against Z"],
            ["Repetition (phase-flip), n copies", "n", "n − 1 checks of type XᵢXᵢ₊₁", "Z errors only", "n against Z, 1 against X"],
            ["Shor", "9", "6 Z-type, 2 X-type", "any single-qubit error", "3"],
            ["Steane", "7", "3 Z-type, 3 X-type", "any single-qubit error", "3"],
          ],
          "The four codes in this lesson. Check counts are numbers of independent stabilizer generators; n qubits with n − 1 generators leave one logical qubit."
        ),
        callout("Notation", "Qubits in code descriptions are numbered 1, 2, 3, … as in most papers. In the circuit widgets the same qubits are q0, q1, q2, …, and results are printed Qiskit-style with q0 as the rightmost bit. Each widget says which convention it uses."),
      ],
    },
    {
      id: "classical-repetition",
      heading: "The classical repetition code at any length",
      blocks: [
        p("Store a bit as n copies, with n odd, and decode by majority vote. If each copy flips independently with probability p, the vote is wrong exactly when more than half of the copies flipped. Counting the ways that can happen gives the logical error probability:"),
        math([
          "p_L(n, p) = Σ from k = (n+1)/2 to n of C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ",
          "leading term for small p:  p_L ≈ C(n, t+1) · pᵗ⁺¹,   t = (n − 1)/2",
        ], "C(n, k) is the binomial coefficient. The leading term counts the cheapest way to fool the vote: exactly t + 1 flips."),
        p("The overview lesson worked out n = 3 by hand. The table extends it. I computed every entry from the full sum, not from the approximation."),
        table(
          ["Copies n", "p = 0.01", "p = 0.1", "p = 0.3", "p = 0.5"],
          [
            ["1 (no code)", "1.00 × 10⁻²", "0.100", "0.300", "0.500"],
            ["3", "2.98 × 10⁻⁴", "2.80 × 10⁻²", "0.216", "0.500"],
            ["5", "9.85 × 10⁻⁶", "8.56 × 10⁻³", "0.163", "0.500"],
            ["7", "3.42 × 10⁻⁷", "2.73 × 10⁻³", "0.126", "0.500"],
            ["9", "1.22 × 10⁻⁸", "8.91 × 10⁻⁴", "0.0988", "0.500"],
          ],
          "Exact majority-vote failure probability p_L(n, p), computed in NumPy. At p = 0.5 every row is exactly 0.5."
        ),
        h3("Three things the table shows"),
        ul(
          "At p = 0.01 every extra pair of copies divides the error by 28 to 30 (ratios 30.3, 28.8, 28.0); at p = 0.1 only by 3.1 to 3.3.",
          "At p = 0.5 repetition cannot help, and above it repetition hurts: at p = 0.6 the vote fails with probability 0.648 for n = 3 and 0.733 for n = 9. p = 0.5 is this code’s threshold.",
          "The leading term is accurate for small p: for n = 9, p = 0.01 it gives C(9, 5) × 10⁻¹⁰ = 1.26 × 10⁻⁸, against the exact 1.22 × 10⁻⁸.",
        ),
        p("The per-step ratio has a clean limit. For long codes, adding two copies divides p_L by about 1/(4p(1 − p)). I checked this numerically: between n = 101 and n = 103 the ratio is 25.5 for p = 0.01, against 1/(4 × 0.01 × 0.99) = 25.3, and 2.80 for p = 0.1, against 2.78. This ratio is the repetition code’s version of the error suppression factor Λ that surface-code experiments quote."),
        example(
          "How many copies does a target need?",
          "Target: a logical error below 10⁻⁶, 10⁻⁹ or 10⁻¹² per use. Search over odd n until p_L(n, p) drops below the target.",
          "With p = 0.01: n = 7 reaches 3.4 × 10⁻⁷ (below 10⁻⁶), n = 11 reaches 4.4 × 10⁻¹⁰ (below 10⁻⁹), n = 15 reaches 6.0 × 10⁻¹³ (below 10⁻¹²).",
          "With p = 0.1: n = 23 reaches 4.7 × 10⁻⁷, n = 35 reaches 8.4 × 10⁻¹⁰, n = 49 reaches 5.6 × 10⁻¹³.",
          "A tenfold worse physical error rate costs a little more than three times as many copies for the same target. Each extra factor of 1,000 in the target costs about 4 more copies at p = 0.01 and about 13 more at p = 0.1. The cost grows only linearly in the number of digits of reliability wanted, which is the basic promise that all error correction inherits.",
        ),
      ],
    },
    {
      id: "bit-flip-ancillas",
      heading: "The quantum bit-flip code with ancilla syndrome extraction",
      blocks: [
        p("The quantum version stores α|0⟩ + β|1⟩ as α|000⟩ + β|111⟩, using two CNOTs from the first qubit. It cannot use majority vote directly, because reading the three qubits would collapse the superposition. Instead it measures the two parities Z₁Z₂ and Z₂Z₃. Each has eigenvalue +1 when the two qubits agree and −1 when they differ, and both code states |000⟩ and |111⟩ agree everywhere, so they share the same eigenvalues."),
        p("A parity is measured with a fresh ancilla in |0⟩. CNOTs from data qubits 1 and 2 onto the ancilla leave it holding their sum mod 2: 0 if they agree, 1 if they differ. The ancilla is entangled only with the parity, and every term of a code state has the same parity, so the ancilla ends in a definite state and the data are not disturbed."),
        diagram("rep-code", "Three data wires and two ancilla wires. Ancilla 1 receives CNOTs from data 1 and data 2; ancilla 2 receives CNOTs from data 2 and data 3; both ancillas are then measured. The table beside the circuit lists syndromes 0 0, 1 0, 1 1 and 0 1 for no error and flips on data 1, 2 and 3."),
        math([
          "|ψ⟩ = α|000⟩ + β|111⟩",
          "after X on data 2:   α|010⟩ + β|101⟩",
          "after the four CNOTs:   (α|010⟩ + β|101⟩) ⊗ |1⟩_anc1 ⊗ |1⟩_anc2",
        ], "The ancillas factor out in the state |11⟩, so measuring them reveals the syndrome with certainty and leaves α and β untouched."),
        p("The widget below runs this exact circuit on five qubits: q0, q1 and q2 are data qubits 1, 2 and 3, and q3 and q4 are ancillas 1 and 2. To make the point about superpositions visible, the input is not |0⟩ or |1⟩ but RY(π/3)|0⟩, which has P(0) = cos²(π/6) = 0.75 and P(1) = 0.25. An X error is inserted by hand on q1, the middle data qubit. All five qubits are measured at the end."),
        circuit({
          title: "Bit-flip code: encode, X error on q1, syndrome into two ancillas",
          n: 5,
          cols: [[g.RY(0, TH75)], [g.CX(0, 1)], [g.CX(0, 2)], [g.X(1)], [g.CX(0, 3)], [g.CX(1, 3)], [g.CX(1, 4)], [g.CX(2, 4)]],
          shots: 1024,
          predict: "The data start as √0.75|000⟩ + √0.25|111⟩ and the error flips q1. Ancilla q3 checks q0 and q1; ancilla q4 checks q1 and q2. Results print as q4 q3 q2 q1 q0. Which bitstrings appear, and in what proportions?",
          explain: "Only 11010 (probability 0.75) and 11101 (probability 0.25) appear, checked in NumPy. The ancillas, the two leftmost bits, read 11 in every shot, pointing at the middle qubit. The data show 010 or 101 in the original 75:25 ratio, so the syndrome did not change α or β. Without the X error the circuit gives 00000 and 00111. The error is a gate placed by hand, not noise. QuantumAtlas simulation.",
        }),
        h3("When the ancilla itself is wrong"),
        p("In hardware the ancilla readout can also fail, and a wrong syndrome bit sends the correction to a healthy qubit. The standard answer is to measure the parities round after round and look at changes between rounds, called detection events. A data error produces a change that persists; a one-off readout error produces a change that appears and then disappears. Google Quantum AI’s 2021 repetition-code paper reports that about 11% of its parity measurements produced detection events, a fraction that stayed stable over 50 rounds."),
        example(
          "Why one round of checking is not enough",
          "Illustration: let each data qubit flip with probability p = 0.01 per round and each ancilla readout be wrong with probability q = 0.01. These are numbers chosen for the example.",
          "Real data errors: the chance that exactly one of the three data qubits flips in a round is 3p(1 − p)² = 0.0294.",
          "Spurious syndromes: with no data error at all, the chance that at least one of the two syndrome bits reads wrong is 1 − (1 − q)² = 0.0199. If the code corrects immediately on every syndrome, each of these flips a healthy data qubit, so readout errors are turned into data errors.",
          "The block then suffers about 0.0294 + 0.0199 = 0.049 single-qubit errors per round instead of 0.0294, roughly 68% more, created by the correction itself.",
          "Acting only on errors that persist across rounds removes most of this damage, which is why the experiments below decode the whole space-time pattern of detection events.",
        ),
      ],
    },
    {
      id: "phase-flip",
      heading: "The phase-flip code: the same code in the Hadamard basis",
      blocks: [
        p("A Z error does nothing to |0⟩ and |1⟩ except change a relative sign, so the bit-flip code cannot see it. The fix is to change basis. The Hadamard gate maps |0⟩ to |+⟩ and |1⟩ to |−⟩, and it turns Z into X: HZH = X. So if we store the logical qubit as α|+++⟩ + β|−−−⟩, a Z error on one qubit swaps |+⟩ and |−⟩ on that qubit, which is a bit flip in the ± basis."),
        math([
          "encode:   α|0⟩ + β|1⟩  →  α|000⟩ + β|111⟩  →  (H⊗H⊗H)  →  α|+++⟩ + β|−−−⟩",
          "checks:   X₁X₂ and X₂X₃   (= H⊗³ · Z₁Z₂, Z₂Z₃ · H⊗³)",
          "logical operators:   X̄ = Z₁Z₂Z₃,   Z̄ = X₁ (equivalently X₂ or X₃, which differ from X₁ by a check)",
        ]),
        p("To measure X₁X₂ with the same ancilla circuit, rotate the data with Hadamards, apply the CNOTs, and rotate back. The widget leaves the data in the computational basis after the second Hadamard layer, which is the same as decoding, so the final bits are easy to read. This time the widget also performs the correction coherently with three Toffoli gates: ancilla q3 alone set points at q0, q4 alone set points at q2, and both set points at q1, and each Toffoli fires only on its pattern. X gates on an ancilla before and after a Toffoli make it fire on a 0 instead of a 1."),
        circuit({
          title: "Phase-flip code: Z error on q1, syndrome, and correction by Toffolis",
          n: 5,
          cols: [
            [g.RY(0, TH75)], [g.CX(0, 1)], [g.CX(0, 2)],
            [g.H(0), g.H(1), g.H(2)],
            [g.Z(1)],
            [g.H(0), g.H(1), g.H(2)],
            [g.CX(0, 3)], [g.CX(1, 3)], [g.CX(1, 4)], [g.CX(2, 4)],
            [g.X(4)], [g.CCX(3, 4, 0)], [g.X(4)],
            [g.X(3)], [g.CCX(3, 4, 2)], [g.X(3)],
            [g.CCX(3, 4, 1)],
          ],
          shots: 1024,
          predict: "After encoding in the ± basis a Z error hits q1. The Hadamards bring the data back so that ancillas q3 and q4 can read the X-type parities, and the Toffolis act on the syndrome. Results print as q4 q3 q2 q1 q0. What do you expect?",
          explain: "11000 with probability 0.75 and 11111 with probability 0.25, checked in NumPy. The ancillas read 11, the pattern for the middle qubit, so the last Toffoli flips q1 back and the data show 000 or 111 in the original 75:25 ratio. I also simulated the Z error on q0 and on q2: the ancillas then read 01 and 10 (as q4 q3) and the data again come out as 000 or 111 in the same ratio. Without the Toffolis the Z-on-q1 run gives 11010 and 11101, the same pattern as the bit-flip widget. QuantumAtlas simulation.",
        }),
        p("Google Quantum AI’s 2021 paper runs the phase-flip code this way on hardware: data prepared in random |+⟩ or |−⟩ states, Hadamards around the stabilizer circuit, repeated XX checks and a final X-basis readout. The authors note that this basis is sensitive to both relaxation and dephasing, which they say makes it a better predictor of surface-code performance."),
      ],
    },
    {
      id: "one-type-only",
      heading: "Why a repetition code protects against only one error type",
      blocks: [
        p("The bit-flip code has distance 3 against X errors but distance 1 against Z errors. The quickest proof is to find a logical operator of weight 1. Logical Z̄ must leave |000⟩ alone and put a minus sign on |111⟩. A single Z₁ does exactly that: Z₁|000⟩ = |000⟩ and Z₁|111⟩ = −|111⟩. Z₁ also commutes with both checks Z₁Z₂ and Z₂Z₃, so it produces the trivial syndrome. An error that is undetectable and changes the logical state is a logical error, and this one touches a single qubit."),
        math([
          "Zᵢ (α|000⟩ + β|111⟩) = α|000⟩ − β|111⟩   for i = 1, 2 or 3",
          "syndrome of Zᵢ:  (0, 0)   because Zᵢ commutes with Z₁Z₂ and Z₂Z₃",
        ]),
        p("Worse, the code makes phase errors more likely. If each of the three qubits independently suffers Z with probability p, the logical state picks up a sign whenever an odd number of them did. That probability is"),
        math([
          "P(logical Z) = [1 − (1 − 2p)³] / 2 = 3p − 6p² + 4p³",
          "p = 0.01:   P = 0.0294,   about 2.94 times the unencoded 0.01",
        ], "Computed exactly in NumPy. The same formula, with X in place of Z, applies to the phase-flip code."),
        p("So the bit-flip code trades X protection for a roughly threefold increase in Z errors, and the phase-flip code does the reverse. The widget below shows the blindness directly. It prepares |+⟩ on q0, encodes it as (|000⟩ + |111⟩)/√2, applies Z to q2, extracts the syndrome as before, then decodes with the two CNOTs in reverse and a final Hadamard on q0. Without the error, the final Hadamard returns q0 to |0⟩."),
        circuit({
          title: "The bit-flip code does not see a Z error",
          n: 5,
          cols: [[g.H(0)], [g.CX(0, 1)], [g.CX(0, 2)], [g.Z(2)], [g.CX(0, 3)], [g.CX(1, 3)], [g.CX(1, 4)], [g.CX(2, 4)], [g.CX(0, 2)], [g.CX(0, 1)], [g.H(0)]],
          shots: 1024,
          predict: "The logical state is |+⟩ in the bit-flip code and a Z error hits q2. Results print as q4 q3 q2 q1 q0. Do the ancillas q3 and q4 notice, and what does q0 read after decoding?",
          explain: "Every shot gives 00001, checked in NumPy. The ancillas read 00, so the syndrome reports no error, but q0 reads 1: the logical |+⟩ became |−⟩ and the final Hadamard turned that into |1⟩. Removing the Z gate gives 00000 in every shot. A single physical Z has become a logical error that the code cannot detect. QuantumAtlas simulation.",
        }),
        example(
          "When a one-type code is still the right choice",
          "Illustration: suppose noise is biased, with X errors at p_X = 0.01 and Z errors at p_Z = 0.001 per qubit. Unprotected, a qubit suffers some error with probability 1 − 0.99 × 0.999 = 0.0110.",
          "With the three-qubit bit-flip code: logical X fails with 3p_X² − 2p_X³ = 2.98 × 10⁻⁴, and logical Z fails with [1 − (1 − 2p_Z)³]/2 = 2.99 × 10⁻³.",
          "The total, about 3.3 × 10⁻³, is roughly three times better than the bare qubit. Most of it now comes from the tripled Z errors.",
          "If both error types are comparable, neither code works: for p_X = p_Z = 0.01 the bit-flip code’s Z failure alone, 0.0294, is worse than the bare qubit. Codes tailored to strongly biased noise build on this trade-off.",
        ),
        callout("What experiments use it for", "A repetition code needs only a chain of qubits and is cheap to run at large distance. Experiments use it to measure error suppression and hunt for rare correlated events, not to store an arbitrary quantum state safely, which needs both types of check."),
      ],
    },
    {
      id: "shor-code",
      heading: "Shor’s nine-qubit code: nesting the two",
      blocks: [
        p("Peter Shor’s answer was to put one code inside the other. Encode the logical qubit in the three-qubit phase-flip code, then encode each of those three qubits in its own three-qubit bit-flip code. Written out, using the form given in the tutorial by Devitt, Munro and Nemoto:"),
        math([
          "|0_L⟩ = (|000⟩ + |111⟩)(|000⟩ + |111⟩)(|000⟩ + |111⟩) / √8",
          "|1_L⟩ = (|000⟩ − |111⟩)(|000⟩ − |111⟩)(|000⟩ − |111⟩) / √8",
        ]),
        p("The code has eight stabilizer generators. Six are bit-flip checks inside the blocks: Z₁Z₂, Z₁Z₃, Z₄Z₅, Z₄Z₆, Z₇Z₈ and Z₇Z₉. Two are phase checks that compare the signs of whole blocks: X₁X₂X₃X₄X₅X₆ and X₁X₂X₃X₇X₈X₉. Nine qubits with eight independent generators leave a 2⁹⁻⁸ = 2-dimensional code space, one logical qubit."),
        p("An X error on any qubit is caught by the checks of its own block. A Z error on any qubit flips the sign of its block, which the two six-qubit X checks detect. A Y = iXZ error triggers both. So any single-qubit error is located, and the code has distance 3."),
        example(
          "A degenerate code: fewer syndromes than errors",
          "There are 9 × 3 = 27 single-qubit Pauli errors. I computed the eight-bit syndrome of each against the generators above.",
          "Only 21 distinct syndromes appear. Z₁, Z₂ and Z₃ all give the same syndrome (0, 0, 0, 0, 0, 0, 1, 1): each flips the sign of block 1, which anticommutes with both X checks.",
          "This is harmless. Z₁Z₂ is itself one of the generators, so Z₁ and Z₂ act identically on every code state, and undoing a Z₂ error with Z₁ leaves Z₁Z₂, which does nothing.",
          "A code in which errors sharing a syndrome are harmless to confuse is called degenerate. The Steane code below is not degenerate for single errors: its 21 single-qubit errors give 21 different syndromes.",
        ),
      ],
    },
    {
      id: "google-repetition",
      heading: "What Google Quantum AI measured with repetition codes",
      blocks: [
        p("Repetition codes are the standard test bed for scaling, because distance can be raised along a line: a distance-d chain uses d data and d − 1 measure qubits, 2d − 1 in all. Two Google Quantum AI papers report large repetition-code experiments on superconducting transmon processors."),
        h3("2021: Sycamore, distances 3 to 11"),
        p("Chen and colleagues (arXiv 2102.06132) used up to 21 of the 54 qubits of a Sycamore processor, giving codes of distance 3 to 11 (5 to 21 qubits), with smaller distances obtained by subsampling the 21-qubit data. They ran both bit-flip and phase-flip versions for 1 to 50 rounds. Their reported error-suppression factors are Λ = 3.18 ± 0.08 for the phase-flip code and Λ = 2.99 ± 0.09 for the bit-flip code. The logical error per round fell from about 8.7 × 10⁻³ with 5 qubits to about 6.7 × 10⁻⁵ with 21 qubits, the more than hundredfold reduction stated in the abstract. They report a median CZ Pauli error of about 0.62% and typical T1 and T2 of 15 µs and 19 µs."),
        example(
          "Reading the 2021 numbers",
          "Ratio of the two quoted error rates: 8.7 × 10⁻³ / 6.7 × 10⁻⁵ = 130.",
          "From 5 qubits (d = 3) to 21 qubits (d = 11) is four steps of 2 in distance. If every step divided the error by the same factor, that factor would be 130^(1/4) = 3.38.",
          "That is a little above the fitted Λ values of 2.99 and 3.18, which use all distances, so the numbers agree as a rough check.",
          "The same paper ran a seven-qubit distance-2 surface code that can detect but not correct errors; about 27% of runs were discarded per round. Discarding at that rate leaves 0.73¹⁰ ≈ 4.3% of runs after ten rounds (my arithmetic), which shows why post-selection cannot replace correction for long computations.",
        ),
        h3("2024: distance 29 and an error floor"),
        p("In the paper reporting a surface-code memory below threshold (arXiv 2408.13687), Google Quantum AI also ran a distance-29 repetition code on a 72-qubit processor; by the 2d − 1 count, that chain uses 57 qubits. The full text reports 2 × 10⁷ shots of 1,000 cycles each, split between bit-flip and phase-flip codes, for 2 × 10¹⁰ cycles in 5.5 hours, decoded with minimum-weight perfect matching."),
        table(
          ["Quantity", "Reported value (arXiv 2408.13687)"],
          [
            ["Largest distance", "29, on a 72-qubit processor"],
            ["Error suppression factor Λ", "8.4 ± 0.1, fitted over d = 5 to 11"],
            ["Error per cycle", "suppressed far below 10⁻⁶"],
            ["Departure from exponential suppression", "from d ≥ 15, an apparent floor near 10⁻¹⁰"],
            ["Cause of the floor", "six large correlated error bursts in 2 × 10¹⁰ cycles, about one per hour (about 3 × 10⁹ cycles)"],
            ["Burst footprint", "localised to neighbourhoods of roughly 30 qubits, decaying over a few hundred microseconds"],
            ["Earlier floor for comparison", "near 10⁻⁶, from high-energy impact events about every 10 seconds"],
          ],
          "As reported in the full text; the authors attribute the improvement over the earlier floor to gap-engineered Josephson junctions."
        ),
        example(
          "Checking the 2024 numbers against each other",
          "Cycle rate: 2 × 10¹⁰ cycles in 5.5 hours (19,800 s) is 1.0 × 10⁶ cycles per second, about one cycle per microsecond.",
          "Burst rate: six bursts in 5.5 hours is one every 55 minutes, matching ‘about once per hour’, and 2 × 10¹⁰ / 6 = 3.3 × 10⁹ cycles per burst, matching ‘about 3 × 10⁹ cycles’.",
          "Per-cycle error from a whole run: the paper converts the logical error probability p_L after 1,000 cycles into a per-cycle rate with ε = ½[1 − (1 − 2p_L)^(1/1000)]. This inverts the chance of an odd number of logical flips in 1,000 independent cycles. For p_L = 0.01 it gives ε = 1.01 × 10⁻⁵; I checked that ε = 10⁻⁵ fed forward gives back p_L = 0.0099.",
          "Why a floor appears: with Λ = 8.4, going from d = 5 to d = 29 is twelve steps, a factor 8.4¹² = 1.2 × 10¹¹ if scaling held. A burst that flips a whole neighbourhood is not suppressed by distance, so its rate sets a floor.",
        ),
        p("Two cautions apply. A Λ of 8.4 for a repetition code is not comparable to the surface code’s Λ of about 2.1 in the same paper, because the repetition code handles only one error type. And a memory floor says nothing yet about errors during logical gates. What the experiment does establish is that rare correlated events, invisible at small distance, become the limit once ordinary errors are well suppressed."),
      ],
    },
    {
      id: "hamming-to-steane",
      heading: "From the Hamming code to the Steane code",
      blocks: [
        p("The classical [7,4,3] Hamming code stores 4 bits in 7 with distance 3. Its parity-check matrix H has as columns the numbers 1 to 7 in binary, so the syndrome of a single flipped bit is the binary address of that bit. We use the same H as the overview lesson:"),
        math([
          "H = [ 0 0 0 1 1 1 1 ]",
          "    [ 0 1 1 0 0 1 1 ]",
          "    [ 1 0 1 0 1 0 1 ]",
          "codewords c satisfy H·c = 0 (mod 2):  16 words;  weights 0 (×1), 3 (×7), 4 (×7), 7 (×1)",
        ], "Weight distribution computed by enumerating all 128 seven-bit strings."),
        p("The seven weight-3 codewords are the qubit triples {1,2,3}, {1,4,5}, {1,6,7}, {2,4,6}, {2,5,7}, {3,4,7} and {3,5,6}; in each, the three binary addresses add to zero mod 2. The eight even-weight codewords form the [7,3,4] simplex code, the set of sums of rows of H. So the Hamming code contains its own dual, which is what the quantum construction needs."),
        h3("The CSS recipe"),
        p("Calderbank and Shor’s paper proving that good quantum codes exist builds a quantum code from two classical codes with C₂ inside C₁, and uses the [7,4,3] Hamming code as its worked example; Steane’s paper reaches the same seven-qubit code. Use C₁’s parity checks as Z-type stabilizers, to catch bit flips, and C₂⊥’s parity checks as X-type stabilizers, to catch phase flips. For the Steane code both roles are played by the Hamming code. Each row of H becomes one X-type and one Z-type generator:"),
        table(
          ["Row of H", "X-type generator", "Z-type generator", "Qubits involved"],
          [
            ["0001111", "IIIXXXX", "IIIZZZZ", "4, 5, 6, 7"],
            ["0110011", "IXXIIXX", "IZZIIZZ", "2, 3, 6, 7"],
            ["1010101", "XIXIXIX", "ZIZIZIZ", "1, 3, 5, 7"],
          ],
          "The six Steane generators. These match the generators listed in the Devitt–Munro–Nemoto tutorial. Every X-type generator commutes with every Z-type one because each pair of rows overlaps in an even number of qubits (H·Hᵀ = 0 mod 2, checked)."
        ),
        p("The code states are uniform superpositions over codewords:"),
        math([
          "|0_L⟩ = (1/√8) Σ over the 8 even-weight Hamming codewords c of |c⟩",
          "|1_L⟩ = X^⊗7 |0_L⟩ = (1/√8) Σ over the 8 odd-weight codewords (weights 3 and 7) of |c⟩",
          "X̄ = X^⊗7,    Z̄ = Z^⊗7",
        ], "Checked in NumPy on the 128-dimensional space: both states are +1 eigenstates of all six generators, X^⊗7 maps |0_L⟩ to |1_L⟩, and Z^⊗7 gives |1_L⟩ a minus sign."),
        p("Steane’s 1996 paper orders the columns differently (011, 101, 110, 111, 100, 010, 001), the same seven non-zero columns rearranged, and describes |0_L⟩ as the superposition over the [7,3,4] code and |1_L⟩ as its complement, matching the states above. Relabelling qubits changes nothing."),
        h3("Distance 3, checked by brute force"),
        p("There are 7 × 3 = 21 Pauli errors of weight 1 and C(7,2) × 9 = 189 of weight 2, 210 in total. I tested each against the six generators. Every one of the 210 anticommutes with at least one generator, so none goes undetected. At weight 3, exactly 21 Paulis commute with all generators: X, Y or Z applied to the qubits of one of the seven weight-3 Hamming codewords. None is a stabilizer (every non-trivial stabilizer has weight at least 4), so all 21 are logical operators and d = 3."),
      ],
    },
    {
      id: "decoding-steane",
      heading: "Decoding the Steane code: two Hamming syndromes",
      blocks: [
        p("Because the X-type and Z-type checks are built separately, decoding splits into two independent classical problems. The Z-type checks see only the X part of an error and return the Hamming syndrome of its bit pattern. The X-type checks see only the Z part. A Y error has both parts on the same qubit, so it shows up in both."),
        example(
          "A Y error on qubit 6",
          "Y₆ = iX₆Z₆. Its X part flips bit 6, so the Z-type checks return column 6 of H: (1, 1, 0), the binary address 6.",
          "Its Z part is caught by the X-type checks, which use the same rows, so they also return (1, 1, 0).",
          "Both syndromes point at qubit 6. Apply X₆ and Z₆ (equivalently Y₆, up to a global phase) and the state is restored. NumPy agrees: Y₆ anticommutes with IIIXXXX, IIIZZZZ, IXXIIXX and IZZIIZZ, and commutes with the two generators on qubits 1, 3, 5, 7.",
        ),
        example(
          "Two errors on different qubits, of different types",
          "Suppose X hits qubit 3 and Z hits qubit 6 in the same round.",
          "The Z-type checks see only the X₃ part and return (0, 1, 1), address 3. The X-type checks see only Z₆ and return (1, 1, 0), address 6.",
          "Both are corrected. The Steane code, like any CSS code of this kind, handles one X error and one Z error at once, even on different qubits. A weight-2 error is fatal only when both errors are of the same type.",
        ),
        example(
          "Two X errors: how the code fails",
          "Suppose X hits qubits 2 and 5. The syndrome is the sum of columns 2 and 5: (0,1,0) + (1,0,1) = (1,1,1), which is address 7.",
          "The decoder, assuming a single error, applies X₇. The net error is X₂X₅X₇.",
          "Qubits {2, 5, 7} form a weight-3 Hamming codeword of odd weight, so X₂X₅X₇ is X̄ times a stabilizer: a logical bit flip. The code has turned a detectable error into an undetectable one, exactly as the three-qubit code does with two flips.",
        ),
        p("Running that logic over all 128 X-error patterns gives the exact failure probability when each qubit suffers X independently with probability p and the syndrome is read perfectly. All 21 weight-2 patterns fail, as do 7 of weight 3, 28 of weight 4, 7 of weight 6 and the single weight-7 pattern. I also enumerated all 4⁷ = 16,384 Pauli patterns under depolarizing noise, where each qubit suffers X, Y or Z with probability p/3 each, counting a failure when either syndrome is decoded wrongly."),
        table(
          ["p", "Bare qubit", "Steane, X errors only", "≈ 21p²", "Steane, depolarizing"],
          [
            ["0.001", "1.0 × 10⁻³", "2.09 × 10⁻⁵", "2.10 × 10⁻⁵", "1.63 × 10⁻⁵"],
            ["0.01", "1.0 × 10⁻²", "2.00 × 10⁻³", "2.10 × 10⁻³", "1.58 × 10⁻³"],
            ["0.1", "0.10", "0.131", "0.21", "0.115"],
          ],
          "Exact logical failure probabilities with perfect syndrome measurement, computed by enumeration. The code helps when its column is below the bare qubit’s."
        ),
        p("Setting the failure probability equal to p gives a break-even point, or pseudo-threshold: about 6.5% for X-only noise and 8.1% for depolarizing noise. These are far too optimistic, because the model assumes perfect checks. With noisy ancillas and CNOTs, one fault inside a check circuit can spread to two data qubits, and the break-even point drops by orders of magnitude. Check circuits that stop one fault becoming two are the subject of fault tolerance; the flag qubits in the experiments below are one answer."),
      ],
    },
    {
      id: "transversal-gates",
      heading: "Transversal gates on the Steane code",
      blocks: [
        p("A gate is transversal if it acts as the same physical gate on each qubit, or between matching qubits of two code blocks. A transversal gate cannot spread one error to two qubits of the same block, which makes it naturally fault tolerant. I tested four candidates by building H^⊗7, S^⊗7, T^⊗7 and seven parallel CNOTs as matrices and projecting them onto the code space."),
        table(
          ["Physical gate on every qubit", "Stays in code space?", "Logical action found", "Why"],
          [
            ["H", "yes (H^⊗7 commutes with the code projector)", "H̄", "H swaps the X and Z generators, which use the same rows of H"],
            ["S", "yes", "S̄† = diag(1, −i)", "S gives i^w on a word of weight w: weights 0 and 4 give 1, weights 3 and 7 give −i"],
            ["S† (= S^3)", "yes", "S̄", "the signs reverse, so S†^⊗7 is the logical S"],
            ["CNOT, qubit i of block A onto qubit i of block B", "yes (both blocks)", "C̄NOT", "sums of codewords are codewords; checked on all four logical basis states"],
            ["T", "no: only 56.25% of the weight of T^⊗7|0_L⟩ stays in the code space", "none", "weight-4 words pick up e^(iπ) = −1 and weight-0 words do not"],
          ],
          "Results of the NumPy check on the 128-dimensional space (and on 2¹⁴ dimensions for the two-block CNOT)."
        ),
        p("The S row is a well-known trap. Applying S to every qubit does not give the logical S; it gives its inverse. Gottesman’s introduction to fault tolerance makes the same point, stating that the logical phase gate is done by applying the inverse phase gate to each of the seven qubits. Since H, S and CNOT generate the Clifford group (see the lesson on the Clifford group), every Clifford gate on the Steane code is transversal."),
        callout("The missing gate", "Clifford gates alone can be simulated efficiently on a classical computer, so a useful machine also needs a non-Clifford gate such as T. Gottesman’s text states that the seven-qubit code has no other transversal logical gates, and cites the general result that no code has a universal transversal gate set. The usual workaround is to prepare a special magic state and consume it to apply T, which is the subject of the lesson on magic states and decoders."),
      ],
    },
    {
      id: "concatenation",
      heading: "Concatenation: from distance 3 to a threshold",
      blocks: [
        p("A distance-3 code corrects one error. To correct more, encode each of the seven physical qubits in another Steane code, and repeat. After g levels the block uses 7^g qubits and has distance 3^g, so it corrects (3^g − 1)/2 errors: 7, 49, 343 and 2,401 qubits for distances 3, 9, 27 and 81. Devitt, Munro and Nemoto write the logical error after g levels as"),
        math([
          "p_g = (c·p)^(2^g) / c",
          "level 1: p₁ = c·p²;   threshold: c·p < 1, so p_th = 1/c",
        ], "c counts the pairs of faults that can cause a logical error at one level."),
        example(
          "Two values of c",
          "Code-capacity illustration: from the table above, X-only failure is about 21p², so take c = 21 and p_th = 1/21 ≈ 4.8%. With p = 0.01: p₁ = 2.1 × 10⁻³, p₂ = 9.3 × 10⁻⁵, p₃ = 1.8 × 10⁻⁷, p₄ = 6.8 × 10⁻¹³.",
          "Rigorous fault-tolerant bound: Aliferis, Gottesman and Preskill proved that concatenated distance-3 codes have a threshold of at least 2.73 × 10⁻⁵ for their noise model, a lower bound rather than an estimate. Taking c = 1/(2.73 × 10⁻⁵) = 36,630 and p = 10⁻⁵, so c·p = 0.37: p₁ = 3.7 × 10⁻⁶, p₂ = 4.9 × 10⁻⁷, p₃ = 8.8 × 10⁻⁹, p₄ = 2.9 × 10⁻¹².",
          "In both cases four levels, 2,401 qubits per logical qubit, reach about 10⁻¹². The exponent doubles at every level, so once c·p is below 1 the error falls doubly exponentially while the qubit count grows only by a factor of 7 per level.",
        ),
        p("The factor of more than 1,700 between the two thresholds is the cost of noisy check circuits and of proving a guarantee rather than estimating a typical case. The path-to-fault-tolerance lesson compares such overheads with the surface code, which needs only nearest-neighbour connections."),
      ],
    },
    {
      id: "steane-experiments",
      heading: "The seven-qubit code in trapped-ion experiments",
      blocks: [
        p("The seven-qubit code fits naturally on trapped ions, where any ion can interact with any other. Drawn on a triangle, its three weight-4 check supports {4,5,6,7}, {2,3,6,7} and {1,3,5,7} are three plaquettes that pairwise share two qubits and all meet at qubit 7; in that picture it is called the seven-qubit colour code, and Postler and colleagues name it as the Steane code."),
        table(
          ["Experiment", "Hardware (as reported)", "What was shown", "Reported numbers"],
          [
            ["Ryan-Anderson et al., Honeywell Quantum Solutions, arXiv 2107.07505", "10 ¹⁷¹Yb⁺ qubits with ¹³⁸Ba⁺ cooling ions, QCCD trap", "Repeated real-time error correction on one [[7,1,3]] logical qubit, 0 to 6 cycles, with 3 ancillas", "Logical SPAM error 1.7 × 10⁻³ against 2.4 × 10⁻³ physical; per-cycle logical error of a few per cent, between 1.75% and 2.7% depending on the estimate"],
            ["Postler et al., Innsbruck, Aachen, Jülich and AQT, arXiv 2111.12654", "16 ⁴⁰Ca⁺ qubits in a Paul trap", "Logical CNOT between two seven-qubit codes, a fault-tolerant magic state and a logical T gate, using flag qubits", "Logical CNOT infidelity 0.110; |0_L⟩ preparation infidelity 0.090 without and 0.012 with fault tolerance, with 78.9% of runs accepted"],
          ],
          "Values as reported in the full texts opened for this lesson."
        ),
        p("These results show the ingredients working on small codes: real-time decoding, a logical CNOT and a non-Clifford gate. They also show the limits. An 11% logical CNOT infidelity is several times the 2.5% two-qubit gate error the authors use in their simulations, the factor of 7.5 gain in |0_L⟩ preparation comes with discarding about one run in five, and the Honeywell logical qubit loses a few per cent per cycle. Neither shows a logical qubit improving as the code grows."),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        check(
          ["A five-copy classical repetition code has p = 0.05 per copy. What is p_L?", "At least 3 of 5 must flip: 10p³(1 − p)² + 5p⁴(1 − p) + p⁵ = 1.16 × 10⁻³, against 7.25 × 10⁻³ for three copies."],
          ["Each qubit of the bit-flip code suffers Z with probability 0.05. How often is the logical qubit phase-flipped?", "An odd number of Z errors flips it: [1 − (1 − 2p)³]/2 = 3p − 6p² + 4p³ = 0.1355, almost three times the bare 0.05."],
          ["In the phase-flip widget, the Z error is moved to q0. What do the ancillas q4 q3 read, and which Toffoli fires?", "q0 differs from q1 but q1 agrees with q2, so q3 = 1 and q4 = 0, printed 01. The Toffoli with X gates around q4 fires and flips q0 back."],
          ["Why does the bit-flip code have distance 1 against Z errors?", "Z₁ commutes with Z₁Z₂ and Z₂Z₃, so it gives syndrome 00, yet it maps α|000⟩ + β|111⟩ to α|000⟩ − β|111⟩. It is a weight-1 logical operator."],
          ["A Z error hits qubit 4 of the Steane code. Which checks fire?", "Only the X-type checks see it. Column 4 of H is (1, 0, 0), so only IIIXXXX fires, pointing to qubit 4."],
          ["X errors hit qubits 1 and 6 of the Steane code. What does the decoder do?", "Syndrome (0,0,1) + (1,1,0) = (1,1,1), address 7, so it applies X₇. The net error X₁X₆X₇ sits on the weight-3 codeword {1, 6, 7}: a logical X̄."],
          ["Why does S on all seven qubits implement S̄† rather than S̄?", "S multiplies a basis word of weight w by iʷ. |1_L⟩ contains words of weight 3 and 7, each giving −i; |0_L⟩ has weights 0 and 4, each giving 1. So the logical action is diag(1, −i) = S̄†."],
          ["Three levels of Steane concatenation: how many qubits, what distance, how many errors corrected?", "7³ = 343 qubits, distance 3³ = 27, correcting (27 − 1)/2 = 13 errors."],
          ["Google’s 2024 repetition code had Λ = 8.4. How many qubits does a distance-21 chain use, and by what factor should error fall from d = 5 to d = 11?", "2 × 21 − 1 = 41 qubits. Three steps of 2 give 8.4³ ≈ 593, if the scaling held over that range."],
          ["A run of 1,000 cycles ends with logical error probability 0.001. What is the per-cycle error?", "ε = ½[1 − (1 − 0.002)^(1/1000)] = 1.0 × 10⁻⁶."],
        ),
      ],
    },
  ],
  refs: [
    {
      title: "Exponential suppression of bit or phase flip errors with repetitive error correction",
      url: "https://arxiv.org/pdf/2102.06132",
      publisher: "arXiv 2102.06132 (Chen, Satzinger and colleagues, Google Quantum AI), full text; abstract at arxiv.org/abs/2102.06132",
      note: "Opened 21 December 2026, abstract page and full text. Checked: 1D repetition codes embedded in a 2D grid; logical error per round reduced by more than 100× from 5 to 21 qubits (about 8.7 × 10⁻³ to 6.7 × 10⁻⁵); stable over 50 rounds; distances 3 to 11 by subsampling 21-qubit data on a 54-qubit Sycamore processor; Λ = 3.18 ± 0.08 (phase flip) and 2.99 ± 0.09 (bit flip); median CZ Pauli error about 0.62%, T1 15 µs, T2 19 µs; detection-event fraction about 11%; phase-flip code with Hadamards around the stabilizer circuit and X-basis readout; the seven-qubit distance-2 surface code with about 27% of runs discarded per round.",
    },
    {
      title: "Quantum error correction below the surface code threshold",
      url: "https://arxiv.org/pdf/2408.13687",
      publisher: "arXiv 2408.13687 (Google Quantum AI and Collaborators), full text; abstract at arxiv.org/abs/2408.13687",
      note: "Opened 21 December 2026, abstract page and full text. Checked the repetition-code section: distance-29 code on the 72-qubit processor; 2 × 10⁷ shots of 1,000 cycles, 2 × 10¹⁰ cycles in 5.5 hours; Λ = 8.4 ± 0.1 fitted over d = 5 to 11; error per cycle far below 10⁻⁶; deviation from exponential suppression at d ≥ 15 and an apparent floor of 10⁻¹⁰; six large correlated bursts, about once an hour (about 3 × 10⁹ cycles), localised to about 30 qubits; earlier floor near 10⁻⁶ from impact events about every 10 s; the per-cycle conversion ε = ½[1 − (1 − 2p_L)^(1/1000)]; minimum-weight perfect matching decoding; surface-code Λ = 2.14 ± 0.02.",
    },
    {
      title: "Multiple Particle Interference and Quantum Error Correction",
      url: "https://arxiv.org/pdf/quant-ph/9601029",
      publisher: "arXiv quant-ph/9601029 (A. M. Steane, 1996), full text; DOI 10.1098/rspa.1996.0136",
      note: "Opened 21 December 2026, abstract page and full text. Checked the seven-qubit code encoding one qubit; its parity-check matrix for the [7,4,3] Hamming code (columns 011, 101, 110, 111, 100, 010, 001); |0_L⟩ as the superposition over the [7,3,4] simplex code C and |1_L⟩ as its complement; the requirement that the dual code has minimum distance 3.",
    },
    {
      title: "Good Quantum Error-Correcting Codes Exist",
      url: "https://arxiv.org/pdf/quant-ph/9512032",
      publisher: "arXiv quant-ph/9512032 (A. R. Calderbank and P. W. Shor, 1996), full text; DOI 10.1103/PhysRevA.54.1098",
      note: "Opened 21 December 2026, abstract page and full text. Checked the construction from linear codes {0} ⊂ C₂ ⊂ C₁ correcting t bit errors and t phase errors; Theorem 1 with t = ⌊(d − 1)/2⌋; the asymptotic rate 1 − 2H(2t/n) in the abstract; the [7,4,3] Hamming code used as the worked example, mapping one qubit into seven.",
    },
    {
      title: "Quantum Error Correction for Beginners",
      url: "https://arxiv.org/pdf/0905.2794",
      publisher: "arXiv 0905.2794 (S. J. Devitt, W. J. Munro and K. Nemoto), full text",
      note: "Opened 21 December 2026. Checked the Shor code’s logical states and its eight stabilizers (Table VI); the six Steane generators (Eq. 50) and X̄ = X^⊗7, Z̄ = Z^⊗7; concatenation giving 7^g qubits and distance 3^g; the failure formula p_L = (cp)^(2^g)/c (Eq. 74) and threshold p_th = 1/c.",
    },
    {
      title: "An Introduction to Quantum Error Correction and Fault-Tolerant Quantum Computation",
      url: "https://arxiv.org/pdf/0904.2557",
      publisher: "arXiv 0904.2557 (D. Gottesman), full text",
      note: "Opened 21 December 2026. Checked that transversal Hadamard gives the logical Hadamard on the seven-qubit code; that the logical phase gate is done by applying the inverse phase gate to each qubit; that transversal CNOT works for any CSS code; that the seven-qubit code has no other transversal logical gates and that no code has a universal transversal gate set.",
    },
    {
      title: "Quantum accuracy threshold for concatenated distance-3 codes",
      url: "https://arxiv.org/abs/quant-ph/0504218",
      publisher: "arXiv quant-ph/0504218 (P. Aliferis, D. Gottesman and J. Preskill), abstract page",
      note: "Opened 21 December 2026. Checked in the abstract the rigorous lower bound on the threshold, 2.73 × 10⁻⁵, for concatenated codes correcting one error, under an adversarial independent stochastic noise model, obtained by computer-assisted combinatorial analysis.",
    },
    {
      title: "Realization of real-time fault-tolerant quantum error correction",
      url: "https://arxiv.org/pdf/2107.07505",
      publisher: "arXiv 2107.07505 (Ryan-Anderson and colleagues, Honeywell Quantum Solutions), full text",
      note: "Opened 21 December 2026, abstract page and full text. Checked: ten ¹⁷¹Yb⁺ qubits with ¹³⁸Ba⁺ cooling ions in a QCCD trap; one logical qubit in the [[7,1,3]] colour code; logical SPAM error 1.7 × 10⁻³ against 2.4 × 10⁻³ physical; 0 to 6 QEC cycles with real-time decoding and three ancillas; per-cycle logical error estimates of 1.75(4) × 10⁻² and 1.80(6) × 10⁻² in the tables and about 2.70(6)% in the text.",
    },
    {
      title: "Demonstration of fault-tolerant universal quantum gate operations",
      url: "https://arxiv.org/pdf/2111.12654",
      publisher: "arXiv 2111.12654 (Postler and colleagues, Innsbruck, RWTH Aachen, Forschungszentrum Jülich and AQT), full text",
      note: "Opened 21 December 2026, abstract page and full text. Checked: 16 ⁴⁰Ca⁺ qubits; two logical qubits in the seven-qubit colour code, named there as the Steane code; flag fault tolerance; logical CNOT infidelity 0.110; |0_L⟩ preparation infidelity 0.090 (non-fault-tolerant) against 0.012 (fault-tolerant) with 78.9% acceptance; two-qubit gate error 2.5 × 10⁻² in the simulation parameters; fault-tolerant magic-state preparation and a logical T gate by teleportation.",
    },
  ],

};
