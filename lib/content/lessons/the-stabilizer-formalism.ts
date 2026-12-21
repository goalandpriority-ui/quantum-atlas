import type { Lesson } from "../lessonTypes";
import { p, h3, ul, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

const RY06 = 2 * Math.acos(0.6);

export const theStabilizerFormalismLesson: Lesson = {
  slug: "the-stabilizer-formalism",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "The Stabilizer Formalism",
  seoTitle: "The Stabilizer Formalism: Pauli Group, Symplectic Commutation, Stabilizer States and Codes, [[n,k,d]], Syndromes, Knill–Laflamme, the [[5,1,3]] Code and Gottesman–Knill, Checked in NumPy",
  description:
    "How quantum error-correcting codes are described by the Pauli operators that leave them unchanged: the n-qubit Pauli group and its 4^(n+1) elements, commutation as a binary symplectic product (checked on 3,000 random pairs), stabilizer states such as Bell, GHZ and cluster states, code spaces of dimension 2^(n−r) with projector traces, logical operators and distance from the normaliser, syndromes as anticommutation bits, the Knill–Laflamme condition, the five-qubit [[5,1,3]] code with all 15 single-qubit syndromes, Clifford updates and the tableau, and the Gottesman–Knill theorem with CHP, Qiskit and Stim.",
  intro: [
    "A five-qubit codeword of the smallest code that corrects any single-qubit error is a superposition of 16 basis states, each with amplitude ±1/4. Writing such vectors down is already tedious at five qubits and impossible at a thousand. The stabilizer formalism replaces the vector with a short list of Pauli operators that leave the state unchanged. Four operators of five letters each pin down the whole two-dimensional code space of that five-qubit code.",
    "This change of description is more than a shorthand. Commutation of Pauli operators becomes arithmetic on bit strings. The number of logical qubits a code stores becomes a count of generators. The error syndrome becomes a list of which generators an error anticommutes with. Clifford gates act on the list by simple rewrite rules, which is why circuits made only of them can be simulated on an ordinary computer even when they entangle thousands of qubits.",
    "This lesson builds the formalism from the Pauli group upward and checks every claim numerically. It works through Bell, GHZ and cluster states, the three-qubit bit-flip code and the five-qubit code, finds logical operators and distance by brute force, states the Knill–Laflamme error-correction condition as Knill and Laflamme wrote it, and ends with the tableau method and the simulators built on it. The Clifford Group lesson covered the gates themselves; this one covers the states and codes those gates protect.",
  ],
  youWillLearn: [
    "What the n-qubit Pauli group is, why it has 4^(n+1) elements, and why any two of its elements either commute or anticommute.",
    "How to write a Pauli operator as a binary vector (x|z) and test commutation with a symplectic inner product.",
    "What a stabilizer group is, which conditions it must meet, and how its +1 eigenspace defines a state or a code.",
    "How to count the dimension of a code space as 2^(n−r) and what [[n, k, d]] means.",
    "How logical operators and code distance come from the normaliser N(S) minus S, with brute-force checks on two codes.",
    "How a syndrome is computed from anticommutation, and how an ancilla circuit measures one without reading the data.",
    "What the Knill–Laflamme condition says, and why the five-qubit code meets it for every single-qubit error.",
    "How Clifford gates rewrite stabilizers, what a tableau stores, and what the Gottesman–Knill theorem allows simulators such as CHP and Stim to do.",
  ],
  prerequisites: [
    { slug: "pauli-gates", title: "Pauli Gates" },
    { slug: "the-clifford-group", title: "The Clifford Group" },
    { slug: "quantum-error-correction", title: "Quantum Error Correction" },
  ],
  next: [
    { slug: "repetition-code-and-steane-code", title: "Repetition Code and Steane Code" },
    { slug: "the-surface-code", title: "The Surface Code" },
    { slug: "magic-states-and-decoders", title: "Magic States and Decoders" },
  ],
  checkedOn: "December 21, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site. Group sizes, commutation checks, stabilizer groups, projector traces, normalisers, code distances, syndrome tables, the Knill–Laflamme test for the five-qubit code, the tableau update rules and the stabilizer-state counts were all computed in NumPy 2.5.3 (QuantumAtlas calculation). Circuit widgets are QuantumAtlas simulations. Each reference below was opened on 21 December 2026, and its note says what was checked there. Performance figures for CHP and Stim are the authors’ reported values at the date of their papers.",
  sections: [
    {
      id: "why-operators",
      heading: "Why describe a state by the operators that fix it",
      blocks: [
        p("A state vector on n qubits has 2ⁿ complex amplitudes. At n = 50 that is about 1.1 × 10¹⁵ numbers, or 18 petabytes at 16 bytes each. Yet many of the states that matter most for error correction are highly structured. The Bell state (|00⟩ + |11⟩)/√2 is fully described by two facts: flipping both bits leaves it alone, and a phase flip on both qubits leaves it alone. In operator language, X⊗X and Z⊗Z each have it as an eigenvector with eigenvalue +1."),
        p("Gottesman built the stabilizer formalism around this observation in his Caltech PhD thesis, Stabilizer Codes and Quantum Error Correction, posted to arXiv in 1997 as quant-ph/9705052. The idea is to keep a list of Pauli operators that fix a state or a whole subspace, and to do all reasoning on that list. For the right class of states and codes, the list has only n entries of 2n bits each, so the cost grows like n² rather than 2ⁿ."),
      ],
    },
    {
      id: "pauli-group",
      heading: "The n-qubit Pauli group",
      blocks: [
        p("Take every tensor product of n single-qubit matrices chosen from I, X, Y and Z, and allow an overall factor of +1, −1, +i or −i. The resulting set is closed under multiplication and is called the Pauli group Pₙ. Gottesman’s 2009 introduction to quantum error correction defines it in exactly this way and counts 4^(n+1) elements: 4ⁿ tensor products times 4 phases."),
        p("I checked the count by brute force. Starting from X and Z on each qubit together with the scalar i, repeated multiplication until nothing new appears produces 16 distinct matrices for one qubit and 64 for two, matching 4² and 4³. The phases are needed for closure: X·Z = −iY, so a product of two phase-free Paulis can pick up a factor of ±i."),
        table(
          ["Qubits n", "Pauli strings 4ⁿ (no phase)", "Group elements 4^(n+1)", "Bits to store one string (2n)"],
          [
            ["1", "4", "16", "2"],
            ["2", "16", "64", "4"],
            ["3", "64", "256", "6"],
            ["5", "1,024", "4,096", "10"],
            ["10", "1,048,576", "4,194,304", "20"],
          ],
          "Size of the Pauli group. The first two rows were confirmed by generating the group from matrices in NumPy; the rest are the formula. QuantumAtlas calculation."
        ),
        p("Two properties make this group special. First, every element squares to +I or −I, so its eigenvalues are ±1 or ±i; the Hermitian ones (phase ±1) have eigenvalues exactly +1 and −1. Second, any two elements either commute (PQ = QP) or anticommute (PQ = −QP). There is no third option, because on each qubit two single-qubit Paulis either commute or pick up a factor −1, and the factors multiply. The weight of a Pauli string is the number of qubits on which it is not the identity: X⊗I⊗Z⊗I has weight 2. Weight will measure how many physical qubits an error touches."),
        math([
          "Pₙ = { i^c · P₁ ⊗ P₂ ⊗ … ⊗ Pₙ : c ∈ {0,1,2,3}, Pⱼ ∈ {I, X, Y, Z} }",
          "|Pₙ| = 4 · 4ⁿ = 4^(n+1)",
          "P·Q = ± Q·P for every P, Q in Pₙ",
        ], "Strings are written with qubit 1 on the left in this lesson, for example XZZXI. Qiskit writes qubit 0 on the right; the convention is stated wherever it matters."),
      ],
    },
    {
      id: "symplectic",
      heading: "Commutation as a parity check: the (x|z) vectors",
      blocks: [
        p("Drop the phase and a Pauli string is fixed by two bits per qubit: does it contain an X part, and does it contain a Z part? Write x for the vector of X bits and z for the vector of Z bits. Then I is (0|0), X is (1|0), Z is (0|1) and Y is (1|1), since Y equals iXZ. The five-letter string XZZXI becomes x = 10010 and z = 01100. Gottesman’s thesis uses exactly this binary picture and writes a whole stabilizer as a matrix of such rows."),
        p("Two strings anticommute exactly when they clash on an odd number of qubits, where a clash means one has an X part and the other a Z part on that qubit, but not in a way that cancels. Counting clashes is a dot product. The thesis gives the commutation test as a symplectic inner product, written here as:"),
        math([
          "a = (x_a | z_a), b = (x_b | z_b)",
          "⟨a, b⟩ = x_a · z_b + z_a · x_b (mod 2)",
          "⟨a, b⟩ = 0 ⟺ a and b commute;  ⟨a, b⟩ = 1 ⟺ they anticommute",
        ], "Symplectic inner product, following Gottesman’s thesis (Eq. 3.23 there, with its own variable names)."),
        example(
          "Do XYZI and ZZXX commute?",
          "XYZI: x = (1,1,0,0), z = (0,1,1,0). ZZXX: x = (0,0,1,1), z = (1,1,0,0).",
          "x_a · z_b = 1·1 + 1·1 + 0 + 0 = 2. z_a · x_b = 0 + 0 + 1·1 + 0 = 1.",
          "Sum = 3, which is 1 mod 2, so they anticommute.",
          "Check by qubit: X vs Z anticommute, Y vs Z anticommute, Z vs X anticommute, I vs X commute. Three sign flips give an overall −1. Multiplying the 16 × 16 matrices in NumPy gives the same answer. QuantumAtlas calculation.",
        ),
        p("To make sure the rule is not just right on hand-picked examples, I drew 3,000 random pairs of four-qubit Pauli strings, built each as a 16 × 16 matrix, and compared matrix commutation with the symplectic product. They agreed in all 3,000 cases. In that sample 51.4% of pairs commuted. The exact fraction follows from a count: for a fixed non-identity string, exactly half of all strings commute with it, and the identity commutes with everything, so the commuting fraction is 1/2 + 1/(2·4ⁿ). For n = 4 that is 0.502, and the sample is about 1.3 standard errors from it. For n = 2 an exhaustive count gives 136 commuting ordered pairs out of 256, exactly 1/2 + 1/32."),
        callout("How Qiskit stores the same thing", "The Qiskit documentation for its Pauli class stores an n-qubit Pauli as two boolean arrays z and x plus a phase exponent q, with P = (−i)^(q + z·x) Z^z X^x, and provides commutes and anticommutes methods. Its labels put qubit 0 on the right: in the label XYZ, Z acts on qubit 0. The (−i)^(z·x) factor is what makes (z, x) = (1, 1) mean Y rather than ZX."),
      ],
    },
    {
      id: "stabilizer-states",
      heading: "Stabilizer groups and stabilizer states",
      blocks: [
        p("Say an operator M stabilizes a state |ψ⟩ if M|ψ⟩ = |ψ⟩. If M and N both stabilize |ψ⟩, so does their product, and so does each inverse. The set of all Pauli operators that stabilize a given state is therefore a group, its stabilizer S. Gottesman’s thesis puts two conditions on any group used this way: S must be abelian (all elements commute), and it must not contain −I. Both are forced. If M and N anticommute and both fix |ψ⟩, then |ψ⟩ = MN|ψ⟩ = −NM|ψ⟩ = −|ψ⟩, so |ψ⟩ = 0. And −I fixes nothing but the zero vector."),
        p("A group is listed by its generators: a set of elements from which every member is a product. A group generated by r independent commuting Pauli operators has exactly 2ʳ elements, because each generator is either included in a product or not, and each squares to I. On n qubits, n independent generators fix a single state up to phase. That state is called a stabilizer state."),
        h3("The Bell state and its three siblings"),
        p("The Bell state |Φ+⟩ = (|00⟩ + |11⟩)/√2 is stabilized by XX and ZZ. Their group has four elements: II, XX, ZZ and the product XX·ZZ = (XZ)⊗(XZ) = (−iY)⊗(−iY) = −YY. So a measurement of Y on both qubits must give opposite results every time. The projector onto the joint +1 eigenspace is Π = (I + XX)/2 · (I + ZZ)/2. NumPy gives trace(Π) = 1, and Π equals |Φ+⟩⟨Φ+| entry by entry. Flipping the signs of the generators picks out the other three Bell states:"),
        table(
          ["Generators", "State fixed (up to global phase)", "Meaning"],
          [
            ["+XX, +ZZ", "(|00⟩ + |11⟩)/√2", "bits agree; even X parity"],
            ["+XX, −ZZ", "(|01⟩ + |10⟩)/√2", "bits disagree; even X parity"],
            ["−XX, +ZZ", "(|00⟩ − |11⟩)/√2", "bits agree; odd X parity"],
            ["−XX, −ZZ", "(|01⟩ − |10⟩)/√2", "bits disagree; odd X parity"],
          ],
          "The four sign choices for the generators XX and ZZ, each projector built and diagonalised in NumPy. QuantumAtlas calculation."
        ),
        p("This table is the seed of every syndrome measurement. The same two operators split the four-dimensional space of two qubits into four one-dimensional pieces, and measuring the two signs tells you which piece you are in without telling you anything else."),
        h3("Reading probabilities off the stabilizer"),
        p("Suppose a stabilizer state is measured for some Pauli P. If P or −P is in the stabilizer group, the outcome is certain: +1 or −1 respectively. If P anticommutes with at least one element of the group, the outcome is +1 or −1 with probability ½ each. For the three-qubit GHZ state (|000⟩ + |111⟩)/√2, generated by XXX, ZZI and IZZ, the full group has eight elements: III, XXX, ZZI, IZZ, ZIZ, −YYX, −YXY and −XYY. NumPy confirms that the GHZ state has expectation value exactly equal to each listed sign. Measuring Z on qubit 1 alone gives a fair coin, because ZII anticommutes with XXX; its expectation value is 0."),
        example(
          "A three-qubit cluster state",
          "Start with |+++⟩, stabilized by XII, IXI and IIX. Apply CZ between qubits 1 and 2, then between 2 and 3.",
          "CZ rewrites X on one qubit as X on that qubit times Z on its partner, and leaves Z alone. So XII becomes XZI; IXI picks up a Z from each neighbour and becomes ZXZ; IIX becomes IZX.",
          "The full group generated by XZI, ZXZ and IZX has eight elements, including XIX, YYZ, ZYY and −YXY.",
          "NumPy builds the state vector and finds expectation value +1 for XZI, ZXZ, IZX, XIX, YYZ and ZYY. QuantumAtlas calculation.",
          "This is the graph-state rule: for each qubit, X on it times Z on each neighbour. One-way (measurement-based) quantum computing uses exactly such states.",
        ),
        p("The GHZ state on four qubits is generated by XXXX, ZZII, IZZI and IIZZ, a group of 16 elements. The widget below prepares it and then rotates every qubit into the X basis with H, so that a measurement reads out X on each qubit. The stabilizer XXXX says that the product of the four X outcomes is +1 in every shot, so the number of 1s must be even. The ZZ generators played their role before the H gates; after them, they become XX operators that the measurement does not test."),
        circuit({
          title: "Four-qubit GHZ state read in the X basis",
          n: 4,
          cols: [[g.H(0)], [g.CX(0, 1)], [g.CX(1, 2)], [g.CX(2, 3)], [g.H(0), g.H(1), g.H(2), g.H(3)]],
          shots: 1024,
          predict: "The first four gates prepare (|0000⟩ + |1111⟩)/√2, whose stabilizer group is generated by XXXX, ZZII, IZZI and IIZZ. The last column of H gates turns an X measurement into an ordinary 0/1 readout. XXXX = +1 means the four bits have even parity. How many different bit strings should appear, and with what probabilities?",
          explain: "Exactly the 8 even-parity strings appear (0000, 0011, 0101, 0110, 1001, 1010, 1100, 1111), each with exact probability 1/8 = 0.125; no odd-parity string ever shows up. Which even string appears is random because single X operators anticommute with the ZZ generators. Bit order does not matter here since parity is symmetric. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "codes",
      heading: "Stabilizer codes and the count 2^(n−r)",
      blocks: [
        p("Use fewer generators than qubits and the joint +1 eigenspace is no longer one state but a subspace. That subspace is a stabilizer code. Gottesman’s thesis defines the code as the set of vectors fixed by every element of S, and states that a stabilizer with n − k generators leaves a code of dimension 2ᵏ, that is, k logical qubits."),
        p("The counting argument is short. Each Hermitian Pauli other than ±I has eigenvalues +1 and −1 with equal multiplicity, because its trace is zero. So demanding +1 for one generator halves the space. A second generator that commutes with the first and is independent of it halves what is left, and so on. With r independent generators on n qubits, the code space has dimension 2ⁿ/2ʳ = 2^(n−r). The projector onto it is a product, and its trace is that dimension:"),
        math([
          "Π = ∏ᵢ (I + gᵢ)/2,  i = 1 … r",
          "trace(Π) = 2^(n−r),  so k = n − r logical qubits",
          "bit-flip code: n = 3, r = 2 → trace(Π) = 2",
          "five-qubit code: n = 5, r = 4 → trace(Π) = 2",
        ], "Both traces were computed from the explicit 8 × 8 and 32 × 32 projectors in NumPy. QuantumAtlas calculation."),
        example(
          "The three-qubit bit-flip code, rebuilt from its stabilizer",
          "Generators: Z₁Z₂ = ZZI and Z₂Z₃ = IZZ. Both are diagonal, so the code space is spanned by basis states with ZZI = +1 and IZZ = +1.",
          "ZZI = +1 means bits 1 and 2 agree; IZZ = +1 means bits 2 and 3 agree. Only 000 and 111 survive.",
          "So the code space is spanned by |000⟩ and |111⟩, dimension 2 = 2^(3−2). NumPy’s eigen-decomposition of the projector returns exactly those two basis vectors.",
          "The encoded qubit is α|000⟩ + β|111⟩, as in the Quantum Error Correction lesson, but here it came out of two operators rather than an encoding recipe.",
        ),
        p("A code with n physical qubits, k logical qubits and distance d is written [[n, k, d]]. The double brackets distinguish quantum codes from classical [n, k, d] codes. Gottesman’s 2009 introduction states the stabilizer version as a theorem: an abelian S of order 2ᵃ, not containing −I, defines an [[n, n − a, d]] code. Distance d is defined in the next section."),
        callout("Independence matters", "The generator list must be independent: no generator may be a product of the others. Adding ZIZ to the bit-flip code’s list changes nothing, because ZIZ = ZZI · IZZ. The group still has 4 elements, and the code still has dimension 2. Count independent generators, not list entries. In the binary picture, independence means the (x|z) rows are linearly independent mod 2."),
      ],
    },
    {
      id: "logical-operators",
      heading: "Logical operators, the normaliser and code distance",
      blocks: [
        p("Which Pauli operators map the code space to itself? An operator L that commutes with every stabilizer does: if |ψ⟩ is in the code and g is a stabilizer, then g L|ψ⟩ = L g|ψ⟩ = L|ψ⟩. The set of such operators is the normaliser N(S); for Pauli groups it equals the centraliser, the set of Paulis that commute with all of S, as Gottesman’s thesis notes. Elements of S itself act as the identity on the code. Elements of N(S) that are not in S act on the code non-trivially: they are the logical operators."),
        p("Counting is again simple in the binary picture. Each independent generator imposes one linear condition mod 2 on the 2n bits of a Pauli string, so 4ⁿ/2ʳ strings (ignoring phase) commute with all generators. For the bit-flip code that is 64/4 = 16, and for the five-qubit code 1,024/16 = 64. Brute-force enumeration in NumPy gives exactly 16 and 64. Dividing by the size of S leaves 4 classes in each case, which act like I, X̄, Ȳ and Z̄ on one logical qubit."),
        math([
          "|N(S)| = 4ⁿ / 2ʳ  (Pauli strings up to phase)",
          "|N(S)| / |S| = 4ⁿ / 2ʳ / 2ʳ = 4^(n−r) = 4ᵏ",
          "d = minimum weight of an operator in N(S) − S",
        ], "Counts of logical operator classes. The distance definition is the one stated in Gottesman’s 2009 introduction."),
        p("The distance is the weight of the lightest logical operator. An error with weight below d either lies in S (harmless) or anticommutes with some stabilizer (detectable). An error of weight d can be a logical operator: it changes the encoded information and leaves no trace in the syndrome."),
        example(
          "The bit-flip code has distance 1",
          "Enumerate the 16 strings that commute with ZZI and IZZ. Four are in S: III, ZZI, IZZ, ZIZ. The other twelve are logical.",
          "The lightest of those twelve have weight 1: ZII, IZI and IIZ. Each commutes with both generators because Z commutes with Z.",
          "ZII acting on α|000⟩ + β|111⟩ gives α|000⟩ − β|111⟩: a logical Z̄, produced by a single physical phase flip.",
          "So as a quantum code the bit-flip code is [[3, 1, 1]]. It corrects one X error, but a single Z error is an undetectable logical error. This is why the Shor, Steane and five-qubit codes were needed.",
        ),
        p("The same search on the five-qubit code finds no logical operator of weight 1 or 2. The 48 logical strings split into 30 of weight 3 and 18 of weight 5, so d = 3. Among them are XXXXX and ZZZZZ, which commute with all four generators, are not in S, and anticommute with each other, as a logical X̄ and Z̄ must."),
        table(
          ["Code", "n", "Generators r", "k = n − r", "|N(S)| (no phase)", "Lightest logical", "[[n, k, d]]"],
          [
            ["Bell / two-qubit state", "2", "2", "0", "4 = |S|", "none (k = 0)", "a single state"],
            ["Bit-flip code", "3", "2", "1", "16", "Z on one qubit (weight 1)", "[[3, 1, 1]]"],
            ["Five-qubit code", "5", "4", "1", "64", "weight 3 (30 strings)", "[[5, 1, 3]]"],
          ],
          "Normaliser sizes and distances found by enumerating all Pauli strings in NumPy. QuantumAtlas calculation."
        ),
      ],
    },
    {
      id: "syndromes",
      heading: "Syndromes: which generators does the error anticommute with?",
      blocks: [
        p("Let |ψ⟩ be a code state and E a Pauli error. For each generator gᵢ, either E commutes with it, and then gᵢ E|ψ⟩ = E gᵢ|ψ⟩ = E|ψ⟩, or E anticommutes with it, and then gᵢ E|ψ⟩ = −E|ψ⟩. So the damaged state is still an eigenvector of every generator, with eigenvalue −1 exactly where E anticommutes. The list of these signs, written as bits (1 for anticommute), is the syndrome. Gottesman’s 2009 introduction defines it this way: bit i is 1 if the error anticommutes with generator i. In the binary picture the syndrome is just the symplectic product of the error with each generator row."),
        table(
          ["Error", "with Z₁Z₂", "with Z₂Z₃", "Syndrome", "Diagnosis"],
          [
            ["none", "commute", "commute", "00", "no error"],
            ["X₁ (or Y₁)", "anticommute", "commute", "10", "fix qubit 1"],
            ["X₂ (or Y₂)", "anticommute", "anticommute", "11", "fix qubit 2"],
            ["X₃ (or Y₃)", "commute", "anticommute", "01", "fix qubit 3"],
            ["Z₁, Z₂ or Z₃", "commute", "commute", "00", "invisible (a logical Z̄)"],
            ["X₁X₂X₃", "commute", "commute", "00", "invisible (a logical X̄)"],
          ],
          "Syndromes of the bit-flip code, from symplectic products computed in NumPy. QuantumAtlas calculation."
        ),
        diagram("rep-code", "Two ancillas measure the parities Z₁Z₂ and Z₂Z₃ of the three data qubits through pairs of CNOTs. The pair of ancilla outcomes points to the flipped data qubit, and neither ancilla learns the data values themselves."),
        p("An ancilla measures one generator without measuring the data. For Z₁Z₂, prepare the ancilla in |0⟩ and apply CNOT from data qubit 1 to the ancilla, then CNOT from data qubit 2 to the ancilla. The ancilla ends up holding the XOR of the two data bits in every branch of the superposition. On α|000⟩ + β|111⟩ both branches have XOR 0, so the ancilla reads 0 with certainty and the superposition of the data is left untouched. After an X on data qubit 2, both branches have XOR 1, and again the ancilla is certain, now reading 1."),
        p("The widgets below run exactly this. Data qubits q0, q1, q2 play data qubits 1, 2, 3, and q3 is the ancilla. RY(2·arccos 0.6) on q0 prepares 0.6|0⟩ + 0.8|1⟩, and two CNOTs spread it to 0.6|000⟩ + 0.8|111⟩. The results put q0 on the right, so the ancilla q3 is the leftmost bit. All qubits are read out, so you can see that the data stays in its two code words."),
        circuit({
          title: "Measuring Z₁Z₂ with an ancilla: no error",
          n: 4,
          cols: [[g.RY(0, RY06)], [g.CX(0, 1)], [g.CX(0, 2)], [g.CX(0, 3)], [g.CX(1, 3)]],
          shots: 1024,
          predict: "The data holds 0.6|000⟩ + 0.8|111⟩ on q0–q2. The last two CNOTs copy the parity of q0 and q1 into the ancilla q3 (the leftmost bit). What should the ancilla read, and what are the two outcome probabilities?",
          explain: "Only 0000 (exact probability 0.36) and 0111 (0.64) appear. The ancilla, the leftmost bit, is 0 in every shot because q0 and q1 agree in both code words. The 0.36 and 0.64 are |0.6|² and |0.8|², the encoded amplitudes, untouched by the parity check. QuantumAtlas simulation.",
        }),
        circuit({
          title: "Measuring Z₁Z₂ after an X error on data qubit 2",
          n: 4,
          cols: [[g.RY(0, RY06)], [g.CX(0, 1)], [g.CX(0, 2)], [g.X(1)], [g.CX(0, 3)], [g.CX(1, 3)]],
          shots: 1024,
          predict: "Same encoding, then a deliberate X on q1 (data qubit 2) stands in for a bit-flip error; the simulator itself is noiseless. Now q0 and q1 disagree in both branches. What does the ancilla read?",
          explain: "Only 1010 (0.36) and 1101 (0.64) appear: the ancilla (leftmost) is 1 in every shot, and the data shows the flipped middle bit in both branches, 010 and 101, still with weights 0.36 and 0.64. The check reported that Z₁Z₂ is −1 without revealing α or β. QuantumAtlas simulation.",
        }),
        circuit({
          title: "Both bit-flip syndromes at once, with an X error on data qubit 3",
          n: 5,
          cols: [[g.RY(0, RY06)], [g.CX(0, 1)], [g.CX(0, 2)], [g.X(2)], [g.CX(0, 3)], [g.CX(1, 3)], [g.CX(1, 4)], [g.CX(2, 4)]],
          measure: [3, 4],
          shots: 1024,
          predict: "Ancilla q3 measures Z₁Z₂ and ancilla q4 measures Z₂Z₃. Only the ancillas are read, and the display puts q4 on the left and q3 on the right. An X error was placed on q2 (data qubit 3). Which two-bit result appears?",
          explain: "Only 10 appears, with probability 1: q4 = 1 (Z₂Z₃ flipped) and q3 = 0 (Z₁Z₂ unchanged), the syndrome that points to data qubit 3. Moving the X to q0 gives 01 and to q1 gives 11 in the same simulation. QuantumAtlas simulation.",
        }),
        callout("Errors can spread through the check itself", "The CNOT rules in the Clifford section below show that a Z error on the ancilla, the CNOT’s target, is copied back onto the data qubit, the control, as Z⊗Z. This is why real syndrome circuits are designed and ordered with care, and why a single faulty check can create correlated data errors. The Surface Code lesson takes this up."),
      ],
    },
    {
      id: "knill-laflamme",
      heading: "When can a set of errors be corrected? The Knill–Laflamme condition",
      blocks: [
        p("A code can only correct a set of errors if the errors leave a recoverable trace. Knill and Laflamme’s 1996 paper, A Theory of Quantum Error-Correcting Codes, gives the exact condition as its Theorem 3.2, in two parts for a code with basis states |i_L⟩ and errors A_a, A_b from the set to be corrected: the diagonal values ⟨i_L|A_a† A_b|i_L⟩ must be the same for every basis state, and the off-diagonal values ⟨i_L|A_a† A_b|j_L⟩ must vanish for i ≠ j. Gottesman’s thesis quotes the combined form, credits it to Knill and Laflamme and to Bennett and colleagues, and calls it necessary and sufficient."),
        math([
          "⟨ψᵢ| E_a† E_b |ψⱼ⟩ = C_ab δᵢⱼ  for all code basis states i, j and all errors a, b",
          "C_ab must not depend on i or j",
        ], "The Knill–Laflamme condition, in the combined form given in Gottesman’s thesis (Eq. 2.10) and his 2009 introduction (Theorem 3)."),
        p("Read it in words. The off-diagonal part says two different code words must stay distinguishable after any two errors, so that recovery does not mix them up. The equal-diagonal part says the errors must not reveal which code word you have, because learning that would collapse the superposition. A code that fails the second part can still detect the error, but correcting it would destroy the encoded qubit."),
        p("For stabilizer codes, the condition becomes a statement about Pauli strings. Gottesman’s thesis shows that a set of Pauli errors {E_a} is correctable if every product E_a† E_b either lies in S or anticommutes with some element of S. The forbidden case is E_a† E_b in N(S) − S: then E_a and E_b have the same syndrome but differ by a logical operator, so applying the wrong fix flips the logical qubit. Distance d means every error of weight below d is detectable, and any set of errors of weight at most t is correctable when d ≥ 2t + 1."),
        example(
          "The bit-flip code fails the condition for phase errors",
          "Take E_a = I and E_b = Z₁. Code words |0_L⟩ = |000⟩, |1_L⟩ = |111⟩.",
          "⟨0_L|Z₁|0_L⟩ = +1 but ⟨1_L|Z₁|1_L⟩ = −1. The diagonal values differ, so the condition fails.",
          "Interpretation: Z₁ is in N(S) − S. It has the empty syndrome and acts as a logical Z̄.",
          "For the four errors {I, X₁, X₂, X₃} instead, NumPy finds all 16 matrices ⟨i_L|E_a†E_b|j_L⟩ of the required form, so those four are correctable. QuantumAtlas calculation.",
        ),
        p("There is also a counting limit. A code that corrects any single-qubit error on n qubits must give each of the 3n possible errors, plus no error, a different syndrome if the code is non-degenerate. With n − k generators there are 2^(n−k) syndromes. For k = 1 this needs 2^(n−1) ≥ 1 + 3n. At n = 4 the left side is 8 and the right 13, so four qubits are not enough. At n = 5 both sides equal 16. Laflamme, Miquel, Paz and Zurek’s abstract describes five qubits as the minimal number for protecting one qubit from general one-qubit errors."),
      ],
    },
    {
      id: "five-qubit-code",
      heading: "The five-qubit [[5, 1, 3]] code",
      blocks: [
        p("Laflamme, Miquel, Paz and Zurek presented a five-qubit code in 1996. Their abstract describes an encoding circuit that can be run backwards to decode, and four extra ancillas whose measurement tells which of sixteen cases occurred: no error, or one of fifteen single-qubit errors. Gottesman’s thesis and his 2009 introduction give the stabilizer of the five-qubit code as four cyclic shifts of one string, and that form is used here:"),
        math([
          "g₁ = X Z Z X I",
          "g₂ = I X Z Z X",
          "g₃ = X I X Z Z",
          "g₄ = Z X I X Z",
          "X̄ = X X X X X,   Z̄ = Z Z Z Z Z",
        ], "Generators as listed in Gottesman’s 2009 introduction (Table 4). The fifth cyclic shift, ZZXIX, is the product g₁g₂g₃g₄ and so adds nothing new. The logical pair was checked by enumeration. QuantumAtlas calculation."),
        p("NumPy confirms the basic facts. All six pairs of generators commute, both as matrices and by the symplectic product. The projector has trace 2, so k = 1. Every one of the 15 non-identity elements of S has weight exactly 4. A code word, built as the +1 eigenvector of Z̄ inside the code space, is a superposition of 16 basis states, each with amplitude of magnitude exactly 1/4."),
        table(
          ["Qubit", "X error", "Z error", "Y error"],
          [
            ["1", "0001", "1010", "1011"],
            ["2", "1000", "0101", "1101"],
            ["3", "1100", "0010", "1110"],
            ["4", "0110", "1001", "1111"],
            ["5", "0011", "0100", "0111"],
          ],
          "Syndromes (g₁g₂g₃g₄) of all 15 single-qubit errors in the five-qubit code. All 15 are different and none is 0000. Note that each Y syndrome is the XOR of the X and Z syndromes on the same qubit, since Y = iXZ. QuantumAtlas calculation."
        ),
        p("Fifteen distinct non-zero syndromes plus 0000 for no error use all 2⁴ = 16 syndromes, so the code wastes nothing: it is a perfect code, the equality case of the counting bound in the previous section. I also ran the Knill–Laflamme test directly on the two code words for all 16 errors of weight 0 or 1 (256 pairs). Every 2 × 2 matrix ⟨i_L|E_a†E_b|j_L⟩ came out as a constant times the identity, as the condition requires."),
        example(
          "What a double error does to the five-qubit code",
          "Suppose X₁ and X₂ both occur, the error XXIII. Its syndrome is 1001.",
          "The table assigns 1001 to a single Z on qubit 4, so a decoder applies Z₄.",
          "The net operator is XXIZI. Enumeration shows it commutes with all four generators and is not in S: it is a weight-3 logical operator.",
          "So the decoder turns a weight-2 error into a logical error, and the syndrome after correction is clean. Adding XXIII to the error set makes the Knill–Laflamme test fail in NumPy. A distance-3 code handles one error, not two. QuantumAtlas calculation.",
        ),
      ],
    },
    {
      id: "clifford-updates",
      heading: "How gates rewrite stabilizers, and the tableau",
      blocks: [
        p("If S stabilizes |ψ⟩ and U is any unitary, then U g U† stabilizes U|ψ⟩, because U g U† U|ψ⟩ = U g|ψ⟩ = U|ψ⟩. In general U g U† is not a Pauli operator. For Clifford gates it always is, by definition. So a Clifford circuit acting on a stabilizer state can be followed by rewriting each generator, and n generators need only n rewrites per gate. Gottesman’s 1998 paper, The Heisenberg Representation of Quantum Computers, sets out this operator-tracking view, and its Table 1 lists the basic rules:"),
        table(
          ["Gate", "X becomes", "Z becomes", "Y becomes (derived)"],
          [
            ["H", "Z", "X", "−Y"],
            ["S (phase)", "Y", "Z", "−X"],
            ["CNOT, control 1, target 2", "X⊗I → X⊗X;  I⊗X → I⊗X", "Z⊗I → Z⊗I;  I⊗Z → Z⊗Z", "Y⊗I → Y⊗X;  I⊗Y → Z⊗Y"],
            ["CZ", "X⊗I → X⊗Z;  I⊗X → Z⊗X", "unchanged", "Y⊗I → Y⊗Z"],
          ],
          "Conjugation rules U P U†. The H, S and CNOT rules for X and Z match Table 1 of Gottesman’s 1998 paper; every entry, including the signs, was confirmed by matrix multiplication in NumPy. QuantumAtlas calculation."
        ),
        example(
          "From the bit-flip code to the phase-flip code with three H gates",
          "Start with the stabilizer ZZI, IZZ. Apply H to every qubit.",
          "Since H turns Z into X, the new stabilizer is XXI, IXX.",
          "This is the phase-flip code: it detects Z errors, which anticommute with XXI or IXX, and is blind to X errors. NumPy confirms that H⊗H⊗H times the old projector times its inverse equals the new projector. QuantumAtlas calculation.",
        ),
        p("A computer does this with the (x|z) bits and a sign bit per row. H on qubit a swaps x_a and z_a and flips the sign if both were 1. S adds x_a into z_a, with the same sign rule. CNOT from a to b adds x_a into x_b and z_b into z_a, with a sign flip when x_a·z_b·(x_b ⊕ z_a ⊕ 1) = 1. I coded these three rules, ran 200 random 12-gate circuits on three qubits, and compared each final stabilizer list with the state vector produced by multiplying the actual matrices. All 200 matched, signs included."),
        p("The table of rows is called a tableau. Aaronson and Gottesman’s version keeps 2n rows: the n stabilizers and n partner rows called destabilizers, which make measurement updates fast. Qiskit’s Clifford class stores exactly this, a boolean array with 2N rows and 2N + 1 columns whose first N rows are destabilizers and last N are stabilizers. The Clifford Group lesson works a small tableau by hand; the point here is the cost. Each gate touches one or two columns of every row, so it costs time proportional to n."),
      ],
    },
    {
      id: "gottesman-knill",
      heading: "The Gottesman–Knill theorem and stabilizer simulators",
      blocks: [
        p("Put the pieces together. Stabilizer states have short descriptions, Clifford gates update them cheaply, and Pauli measurements are either certain or fair coins whose updates are also rewrites. So circuits built from these parts can be simulated efficiently on an ordinary computer. Gottesman’s 1998 paper states this as a theorem, credited there to Knill by private communication: a quantum computer using only Clifford gates, Pauli measurements and Clifford gates conditioned on classical bits can be simulated perfectly in polynomial time on a probabilistic classical computer. It is now known as the Gottesman–Knill theorem, the name Aaronson and Gottesman use in their 2004 abstract."),
        p("Aaronson and Gottesman’s paper, Improved Simulation of Stabilizer Circuits, removes the Gaussian elimination earlier methods needed for measurements, at the cost of roughly doubling the bits stored, which is the destabilizer half of the tableau. Their abstract reports that their program CHP handles thousands of qubits, and shows that simulating stabilizer circuits is complete for the class ⊕L, so such circuits are probably not universal even for classical computation."),
        table(
          ["Qubits n", "Tableau bits 2n(2n + 1)", "Tableau size", "State-vector amplitudes 2ⁿ"],
          [
            ["100", "40,200", "about 5 kB", "1.27 × 10³⁰"],
            ["1,000", "4,002,000", "about 0.5 MB", "about 10³⁰¹"],
            ["20,000", "1,600,040,000", "about 200 MB", "about 10⁶⁰²⁰"],
          ],
          "Memory for a full tableau with destabilizers and sign column, against the number of amplitudes in a state vector. QuantumAtlas arithmetic."
        ),
        p("Gidney’s Stim, described in his 2021 paper Stim: a fast stabilizer circuit simulator, is the tool most error-correction studies now use. Its abstract reports analysing a distance-100 surface code circuit with 20 thousand qubits, 8 million gates and 1 million measurements in 15 seconds, then sampling shots at about 1 kHz. The qubit count is consistent with the rotated surface-code layout of d² data plus d² − 1 measurement qubits: 2 × 100² − 1 = 19,999. Gidney lists three changes from CHP: tracking the inverse tableau so that deterministic measurements cost time linear rather than quadratic in n, a cache-friendly layout with 256-bit SIMD instructions, and running the full tableau simulation only once for a reference sample, with further samples made in bulk by propagating Pauli frames relative to it."),
        p("For smaller jobs, Qiskit’s StabilizerState class simulates stabilizer states using the Aaronson–Gottesman convention. Its documentation builds a Bell state from H and CX and prints StabilizerTable: ['+XX', '+ZZ'], probabilities {'00': 0.5, '11': 0.5} and an expectation value of 1 for ZZ. A from_stabilizer_list method builds a state directly from generator strings; options allow redundant generators or an underconstrained list that does not fix a unique state."),
        ul(
          "What the theorem covers: preparation in |0⟩, H, S, CNOT and other Cliffords, Pauli measurements, and Clifford gates conditioned on measured bits.",
          "What it does not cover: T gates or other non-Clifford operations. One T gate can produce outcome probabilities such as 0.854 that no stabilizer state allows; Gottesman’s 1998 paper notes that gates outside the Clifford group are needed for universality.",
          "Why it matters for hardware: syndrome extraction circuits are Clifford circuits, and Pauli noise keeps them Clifford, so the threshold and logical-error studies behind every code proposal can be run with stabilizer simulators at scales of thousands of qubits.",
          "Counting stabilizer states: generating every state reachable from |0…0⟩ with H, S and CNOT gives 6, 60 and 1,080 states for one, two and three qubits, matching the formula 2ⁿ ∏ₖ₌₀^(n−1) (2^(n−k) + 1). A finite set, unlike the continuum of all states.",
        ),
      ],
    },
    {
      id: "practice",
      heading: "Practice problems",
      blocks: [
        check(
          ["How many elements does the three-qubit Pauli group have, and how many phase-free strings?", "4³ = 64 strings, times 4 phases, gives 4⁴ = 256 elements."],
          ["Do XZZXI and YIIIZ commute? Use the (x|z) vectors.", "XZZXI: x = 10010, z = 01100. YIIIZ: x = 10000, z = 10001. x_a·z_b = 1 (qubit 1 only); z_a·x_b = 0. Sum 1, so they anticommute. By qubit: X against Y gives one sign flip, and I against Z on qubit 5 gives none."],
          ["Why can no stabilizer group contain both XX and ZI?", "They anticommute (one clash, on qubit 1). If both fixed |ψ⟩, then |ψ⟩ = XX·ZI|ψ⟩ = −ZI·XX|ψ⟩ = −|ψ⟩, so |ψ⟩ = 0."],
          ["A code on 7 qubits has 6 independent generators. What is k? What if it had only 4?", "k = 7 − 6 = 1, a two-dimensional code space (trace of the projector 2). With 4 generators, k = 3 and the code space has dimension 2³ = 8."],
          ["The three-qubit GHZ state is measured for Y⊗Y⊗X. Predict the result.", "XXX · ZZI = (XZ)⊗(XZ)⊗X = (−iY)⊗(−iY)⊗X = −YYX, so −YYX is in the stabilizer. The measurement gives −1 in every shot."],
          ["In the bit-flip code, a Y error hits qubit 2. What is the syndrome, what does the decoder do, and what is left?", "Y₂ anticommutes with both Z₁Z₂ and Z₂Z₃, so the syndrome is 11 and the decoder applies X₂. Since Y₂ = iX₂Z₂, the leftover is Z₂ up to phase, which is a logical Z̄. The bit is fixed but the phase of the encoded qubit is flipped."],
          ["In the five-qubit code, the syndrome is 1100. Which correction is applied?", "From the table, 1100 belongs to an X error on qubit 3, so the decoder applies X₃. Check: X₃ anticommutes with g₁ = XZZXI (Z on qubit 3) and g₂ = IXZZX (Z on qubit 3), and commutes with g₃ (X there) and g₄ (I there)."],
          ["Apply H to qubit 2 of the Bell state stabilized by XX and ZZ. What is the new stabilizer?", "H swaps X and Z on qubit 2 only: XX becomes XZ and ZZ becomes ZX. The new state, (|0+⟩ + |1−⟩)/√2, is a two-qubit cluster state, which fits the graph-state rule."],
          ["During a Z₁Z₂ check, a Z error hits the ancilla between the two CNOTs. Where does it go?", "A CNOT maps I⊗Z (Z on the target) to Z⊗Z. The second CNOT, from data qubit 2 to the ancilla, therefore copies the ancilla’s Z onto data qubit 2. A fault in the check has become a data error."],
          ["How many bits does a full Aaronson–Gottesman tableau need for 500 qubits?", "2n(2n + 1) = 1,000 × 1,001 = 1,001,000 bits, about 125 kB. The state vector would have 2⁵⁰⁰ ≈ 3.3 × 10¹⁵⁰ amplitudes."],
          ["Why does the Knill–Laflamme condition require equal diagonal values ⟨i_L|E†E|i_L⟩ for all i?", "If an error’s effect depended on the code word, measuring the syndrome would partly reveal which code word is present, which would collapse a superposition such as α|0_L⟩ + β|1_L⟩. Equal values mean the error carries no information about the logical state."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Stabilizer Codes and Quantum Error Correction (PhD thesis)", url: "https://arxiv.org/pdf/quant-ph/9705052", publisher: "D. Gottesman, Caltech, arXiv:quant-ph/9705052 (1997)", note: "Opened 21 December 2026 (full PDF). Checked: the Pauli group as tensor products of I and the Pauli matrices with overall factor ±1 or ±i; the stabilizer as an abelian subgroup not containing −1, with the code the space fixed by all of it; n − k generators and a 2ᵏ-dimensional code; the condition that E_a†E_b lie in S or outside N(S), with N(S) equal to the centraliser; distance as the lowest weight in N(S) − S; the binary (x|z) form and the symplectic commutation test (Eq. 3.23); the five-qubit code in binary form (Eq. 3.22); the Knill–Laflamme condition as Eq. 2.10, credited to Knill and Laflamme and to Bennett et al." },
    { title: "An Introduction to Quantum Error Correction and Fault-Tolerant Quantum Computation", url: "https://www.arxiv.org/pdf/0904.2557", publisher: "D. Gottesman, arXiv:0904.2557 (2009)", note: "Opened 21 December 2026 (full PDF). Checked: the Pauli group definition with 4^(n+1) elements and the weight of a Pauli; Theorem 3, the error-correction condition, with the matrix form C_ab δ_ij; the [[n, k, d]] notation; Theorem 5, an abelian S of order 2ᵃ without −1 gives an [[n, n − a, d]] code with d the minimum weight in N(S) − S; the syndrome as one bit per generator, set when the error anticommutes; Table 4, the five-qubit code generators XZZXI, IXZZX, XIXZZ, ZXIXZ; the Clifford group definition and its generation by H, the phase gate and CNOT." },
    { title: "A Theory of Quantum Error-Correcting Codes", url: "https://arxiv.org/pdf/quant--ph/9604034", publisher: "E. Knill and R. Laflamme, arXiv:quant-ph/9604034 (1996)", note: "Opened 21 December 2026 (full PDF). Checked Theorem 3.2: for code basis states |i_L⟩ and errors A_a, A_b, the diagonal values ⟨i_L|A_a†A_b|i_L⟩ must be equal for all i and the off-diagonal values must vanish for i ≠ j." },
    { title: "Perfect Quantum Error Correction Code", url: "https://www.arxiv.org/abs/quant-ph/9602019", publisher: "R. Laflamme, C. Miquel, J. P. Paz, W. H. Zurek, arXiv:quant-ph/9602019 (1996)", note: "Opened 21 December 2026 (abstract page). Checked: a code protecting one qubit against general one-qubit errors using five qubits, described as the minimal number; the encoding circuit run backwards to decode; four ancillas whose measurement distinguishes sixteen cases, no error or one of fifteen single-qubit errors. The page lists no journal reference." },
    { title: "The Heisenberg Representation of Quantum Computers", url: "https://arxiv.org/pdf/quant-ph/9807006", publisher: "D. Gottesman, arXiv:quant-ph/9807006 (1998)", note: "Opened 21 December 2026 (full PDF). Checked: Table 1 of conjugation rules for the Hadamard (called R there), the phase gate P and CNOT acting on X and Z; the theorem in Section 8, attributed to Knill by private communication, that Clifford gates, Pauli measurements and classically controlled Clifford gates can be simulated in polynomial time on a probabilistic classical computer; that gates outside the Clifford group are needed for universality." },
    { title: "Improved Simulation of Stabilizer Circuits", url: "https://arxiv.org/abs/quant-ph/0406196", publisher: "S. Aaronson and D. Gottesman, Phys. Rev. A 70, 052328 (2004), arXiv:quant-ph/0406196", note: "Opened 21 December 2026 (abstract page). Checked: the Gottesman–Knill theorem stated for circuits of CNOT, Hadamard and phase gates; no Gaussian elimination, at the cost of about twice as many bits; the CHP program handling thousands of qubits; ⊕L-completeness; a canonical form with O(n²/log n) gates." },
    { title: "Stim: a fast stabilizer circuit simulator", url: "https://arxiv.org/abs/2103.02202v3", publisher: "C. Gidney, arXiv:2103.02202 (2021); DOI 10.22331/q-2021-07-06-497", note: "Opened 21 December 2026 (abstract page, version 3). Checked: a distance-100 surface code circuit with 20 thousand qubits, 8 million gates and 1 million measurements analysed in 15 seconds, then sampled at about 1 kHz; the three improvements over CHP (inverse tableau for linear-time deterministic measurement, cache-friendly layout with 256-bit SIMD, bulk sampling by Pauli frames relative to one reference sample)." },
    { title: "StabilizerState", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.StabilizerState.md", publisher: "IBM Quantum, Qiskit API documentation", note: "Opened 21 December 2026. Checked: a stabilizer simulator following Aaronson and Gottesman, built on the Clifford class; the Bell example printing StabilizerTable: ['+XX', '+ZZ'], probabilities {'00': 0.5, '11': 0.5} and expectation value 1 for ZZ; from_stabilizer_list with the allow_redundant and allow_underconstrained options; expectation_value, measure and equiv methods." },
    { title: "Pauli", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.quantum_info.Pauli.md", publisher: "IBM Quantum, Qiskit API documentation", note: "Opened 21 December 2026. Checked: the symplectic storage as boolean arrays z and x with phase exponent q and P = (−i)^(q + z·x) Z^z X^x; qubit 0 as the rightmost label character; the commutes and anticommutes methods." },
    { title: "Clifford", url: "https://quantum.cloud.ibm.com/docs/api/qiskit/qiskit.quantum_info.Clifford", publisher: "IBM Quantum, Qiskit API documentation", note: "Opened 21 December 2026. Checked: the boolean tableau with 2N rows and 2N + 1 columns following Aaronson and Gottesman, destabilizers in the first N rows and stabilizers in the next N; the Bell example with stabilizers +XX, +ZZ and destabilizers +IZ, +XI; the minimal generating set H, S and CX or CZ." },
  ],
};
