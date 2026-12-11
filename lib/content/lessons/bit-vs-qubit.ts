import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const bitVsQubitLesson: Lesson = {
  slug: "bit-vs-qubit",
  level: 1,
  levelTitle: "Foundations",
  title: "Bit vs Qubit",
  seoTitle: "Bit vs Qubit: What Really Differs, the Holevo Bound and Superdense Coding",
  description:
    "A careful comparison of classical bits and qubits: state space, operations, measurement, copying and noise. Includes the Holevo bound, superdense coding, why exponential state space is not exponential speed, a Bernstein–Vazirani query example, and how to read advantage claims.",
  intro: [
    "The usual comparison says a bit is 0 or 1 and a qubit is 0 and 1 at once. This lesson replaces that slogan with a precise account. A bit and a qubit differ in five concrete ways: what states they can be in, which operations are allowed, what measurement does, whether they can be copied, and how they fail. Understanding each difference, and how they combine, is the fastest route to understanding why quantum computers can be faster at some problems and why they are not faster at everything.",
    "We also settle two popular questions. First, does n qubits hold 2ⁿ bits of information? It does not, and a theorem due to Holevo makes that exact. Second, if the state space is exponentially large, why is the speed-up not exponential for every problem? Because you cannot read the state, and because a classical probability distribution over n bits is also exponentially large. What is genuinely new is the amplitude, not the size.",
    "The lesson ends with a concrete case where a quantum algorithm provably needs fewer queries than any classical one, and a guide to the vocabulary of advantage claims.",
  ],
  youWillLearn: [
    "A side-by-side comparison of bits and qubits on five axes.",
    "Why the size of the state space is not the source of quantum power on its own.",
    "The difference between a probabilistic bit and a qubit, using a two-step coin example.",
    "The Holevo bound: n qubits can deliver at most n classical bits.",
    "Superdense coding, which sends two bits using one qubit plus pre-shared entanglement, worked out in full.",
    "A provable query separation (Bernstein–Vazirani) and what it does and does not imply.",
    "What ‘supremacy’, ‘advantage’ and ‘utility’ mean and how to check them.",
  ],
  prerequisites: [
    { slug: "what-is-a-qubit", title: "What is a Qubit?" },
    { slug: "what-is-quantum-computing", title: "What is Quantum Computing?" },
  ],
  next: [
    { slug: "superposition", title: "Superposition" },
    { slug: "entanglement", title: "Entanglement" },
    { slug: "quantum-gates", title: "Quantum Gates" },
  ],
  checkedOn: "December 11, 2026",
  refsNote:
    "The explanations and calculations are written for this site; the numerical examples were checked by direct computation. Every reference below was opened on 11 December 2026, and each note says what was checked there. Holevo's 1973 paper itself was not opened; the bound is cited through the sources listed. Vendor and press claims are reported as claims.",
  sections: [
    {
      id: "side-by-side",
      heading: "Five differences at a glance",
      blocks: [
        p("Before the detail, here is the full comparison in one table. Each row is explained in its own section below."),
        table(
          ["Property", "Classical bit", "Qubit"],
          [
            ["Possible states", "Exactly two: 0 or 1", "A continuum: any normalised α|0⟩ + β|1⟩, a point on the Bloch sphere"],
            ["Description of n of them", "One of 2ⁿ strings at any moment", "2ⁿ complex amplitudes at once, including entanglement"],
            ["Operations", "Any function, including irreversible ones such as AND", "Reversible unitary transformations only, until measurement"],
            ["Reading", "Reveals the state, without disturbing it", "Gives one random bit and changes the state"],
            ["Copying", "Free", "Impossible for unknown states (no-cloning)"],
            ["Errors", "Rare and discrete; restored by thresholding", "Continuous drift and decay; need active quantum error correction"],
            ["Information retrievable from n of them", "n bits", "At most n bits (Holevo bound)"],
          ],
          "A bit and a qubit compared on the properties that matter for computing."
        ),
        p("Look at the rows ‘Description’ and ‘Information retrievable’ together. A register of n qubits needs 2ⁿ numbers to describe, yet delivers n bits to the outside world. Everything interesting about quantum computing lives in the gap between those two statements: the large hidden state, and the narrow channel through which it must be read."),
      ],
    },
    {
      id: "state-space",
      heading: "State space: a point, a sphere, and an exponentially large vector",
      blocks: [
        p("A classical bit is a point in a set of two elements. There is nothing between 0 and 1. A qubit is a point on a sphere, with infinitely many distinct states, parameterised by two angles. Even for one qubit the difference is clear: the state is a continuous object."),
        diagram("bit-qubit-space", "Left: a bit has two possible states. Right: a qubit has a whole sphere of pure states. Measurement can still return only two outcomes."),
        p("The difference grows with size. A register of n classical bits is in exactly one of 2ⁿ strings at any moment, and describing it takes n bits. A register of n qubits is described by a vector of 2ⁿ complex amplitudes, one for every string, with the single constraint that their squared magnitudes sum to 1. Counting the real parameters, an n-qubit pure state has 2·2ⁿ − 2 free real numbers after removing normalisation and global phase."),
        example(
          "Counting parameters",
          "For n = 1: 2·2 − 2 = 2 real parameters (the two Bloch angles). This matches the earlier Level 0 result.",
          "For n = 2: 2·4 − 2 = 6 real parameters. Two independent single-qubit states would need only 2 + 2 = 4, so two parameters are used by correlations (entanglement and joint phases).",
          "For n = 10: 2·1,024 − 2 = 2,046 parameters.",
          "For n = 50: about 2.25 × 10¹⁵ parameters. Classically, storing these at 16 bytes per complex amplitude needs about 16 PiB.",
          "Compare n = 50 classical bits: 50 bits, about 7 bytes."
        ),
        callout("A careful statement", "The size of the state space is a fact about the description of the state, not a statement that all of it can be used or read. The next sections show why."),
      ],
    },
    {
      id: "probabilistic",
      heading: "A fair objection: probabilistic bits are exponentially large too",
      blocks: [
        p("A sharp reader will object. A classical computer that uses random numbers also has an exponentially large description. A distribution over n random bits needs 2ⁿ probabilities. Why is that not a quantum computer? The answer shows exactly what is new."),
        p("A probabilistic classical machine is described by a vector of non-negative real probabilities that sum to 1, and its operations are stochastic matrices that map such vectors to such vectors. A quantum machine is described by a vector of complex amplitudes whose squared magnitudes sum to 1, and its operations are unitary matrices. Two differences follow."),
        ul(
          "Probabilities only add up. Amplitudes can be negative or complex and so can cancel. Cancellation, interference, is a new resource that probabilistic bits cannot produce.",
          "Stochastic matrices never un-mix. Once a coin has randomised a bit, no classical operation can make it deterministic again without using information about it. A unitary can, because it is reversible: apply the Hadamard gate twice and you are back where you started."
        ),
        example(
          "Two coin flips versus two Hadamards",
          "Classical random bit: start at 0. ‘Randomise’ it with a fair coin: it is 0 or 1 with probability ½ each. Randomise it again with a second fair coin: still ½ and ½. More randomness never produces certainty.",
          "Qubit: start at |0⟩. Apply H: amplitudes (1/√2, 1/√2), probabilities ½ and ½. Apply H again: amplitudes (1, 0), so the qubit is |0⟩ with probability 1.",
          "The first Hadamard and the coin look identical to any measurement made in between. They are not the same, because the Hadamard keeps the amplitude signs, and the second Hadamard uses them to cancel the |1⟩ branch.",
          "This is the smallest possible demonstration that a qubit is not just a probabilistic bit."
        ),
        p("The conclusion is that the large state space is necessary but not sufficient. Quantum power comes from combining three ingredients: a large state space, interference between amplitudes, and entanglement, which makes the state space hard to describe with local pieces."),
      ],
    },
    {
      id: "bases",
      heading: "Reading a bit versus reading a qubit",
      blocks: [
        p("Reading a classical bit is passive. The value is already there, you look, and the bit is unchanged. You can look again and get the same answer, and you can ask a friend to look and they will see the same thing."),
        p("Reading a qubit is an action. You must choose what to ask. The usual question is ‘0 or 1?’, which means measuring in the computational basis, but you could equally ask ‘+ or −?’ (the X basis) or ‘+i or −i?’ (the Y basis). Each question corresponds to a different axis of the Bloch sphere, and the qubit answers each one with a definite yes-or-no outcome whose probability depends on where the pointer lies. After the answer, the state is left pointing along the axis you asked about."),
        table(
          ["State", "Ask in Z basis (0/1)", "Ask in X basis (+/−)", "Ask in Y basis (+i/−i)"],
          [
            ["|0⟩", "0 with certainty", "+ or − with ½ each", "+i or −i with ½ each"],
            ["|+⟩", "0 or 1 with ½ each", "+ with certainty", "+i or −i with ½ each"],
            ["|+i⟩", "0 or 1 with ½ each", "+ or − with ½ each", "+i with certainty"],
          ],
          "Each of these states is certain in one basis and completely random in the other two."
        ),
        p("This has a sharp consequence. A classical bit has one fixed value that every question reveals. A qubit has no single hidden value that the three questions reveal: if it is certain in one, it is random in the others. This is the content of the uncertainty relation for the Pauli measurements. It is also exactly what makes quantum key distribution work, because an eavesdropper who guesses the wrong basis disturbs the state."),
        example(
          "Repeated measurement in different bases",
          "Prepare |0⟩. Measure in the X basis: you get + or − with probability ½ each. Say you got +, so the state is now |+⟩.",
          "Measure in the Z basis: now the qubit is no longer |0⟩. You get 0 or 1 with probability ½ each. The earlier certainty about Z has been erased by the X measurement.",
          "Compare a classical bit: measuring ‘how it looks from the side’ would never change the value you later read from the front.",
          "To learn the full state of a qubit by measurements you need many copies of identical preparations and all three bases. That procedure is called quantum state tomography, and it is why characterising a device is expensive."
        ),
      ],
    },
    {
      id: "operations",
      heading: "Operations: any function versus reversible rotations",
      blocks: [
        p("Classical logic gates are arbitrary functions. AND takes two bits and returns one, so two different inputs, 01 and 10, both give 0. Information is thrown away. Quantum gates are unitary, which means they preserve inner products and can always be undone by running them backwards. No information is thrown away until you measure."),
        p("This does not make quantum computers weaker, because classical computation can also be made reversible at the price of extra bits. The Toffoli gate, which flips a target bit if both controls are 1, is reversible and universal for classical logic. Every classical circuit can be simulated by a quantum circuit that uses Toffoli gates and some helper qubits. So a quantum computer can do anything a classical one can, with some overhead. The reverse is the issue: a classical computer that simulates a quantum one pays an apparent exponential cost."),
        example(
          "AND as a reversible gate",
          "The Toffoli gate maps (a, b, c) → (a, b, c ⊕ ab). With c = 0 the third output is exactly ab, which is AND.",
          "Inputs 01 and 10 now leave different traces. They give (0,1,0) and (1,0,0), and the first two bits are preserved. The gate can be reversed by applying itself again.",
          "The price is that the output carries ‘garbage’, here the copies of a and b, which in a quantum computer are kept as part of the state."
        ),
        p("There is one more difference in how gates compose. A classical n-bit circuit acts on one of 2ⁿ strings. A quantum gate acting on one qubit acts, in effect, on every amplitude that has that qubit in the relevant state, at once. This is where the phrase ‘quantum parallelism’ comes from. As explained in the previous lesson, parallelism alone does not give a speed-up. It must be combined with interference."),
      ],
    },
    {
      id: "information",
      heading: "How much information can a qubit hold? The Holevo bound",
      blocks: [
        p("A common claim is that n qubits ‘store 2ⁿ bits’ because of the 2ⁿ amplitudes. The correct statement is almost the opposite. A theorem proved by Alexander Holevo in 1973 limits how much classical information can be retrieved from a quantum system."),
        math(["Holevo bound:  the accessible classical information from a system of n qubits is at most n bits."]),
        p("In plain terms: however cleverly Alice prepares an n-qubit state to encode a message, and however cleverly Bob measures it, Bob learns at most n bits per use of the channel, without any help from entanglement. One qubit cannot carry more than one bit, even though its state needs two real numbers to describe."),
        diagram("holevo", "The Holevo bound. An n-qubit register is described by 2ⁿ amplitudes, but only n bits can be read out."),
        p("Why does this not contradict the continuum of qubit states? Because two non-orthogonal states cannot be perfectly distinguished. If Alice encodes a real number in the angle of a qubit, Bob’s measurement can only tell him which side of a line the pointer is on, and the answer is random when the angle is intermediate. The infinite precision is in the description, not in what can be read."),
        example(
          "Distinguishing |0⟩ from |+⟩",
          "Alice sends either |0⟩ or |+⟩ with equal probability. Bob wants to guess which. They are not orthogonal: ⟨0|+⟩ = 1/√2.",
          "The best possible measurement succeeds with probability ½ + ½·√(1 − |⟨0|+⟩|²) = ½ + ½·√(1 − ½) = ½ + ½·0.7071 ≈ 0.854. This is the Helstrom bound from the previous level.",
          "So even in the best case Bob is wrong about 14.6% of the time, which proves the two states are not perfectly distinguishable.",
          "Orthogonal states, such as |0⟩ and |1⟩, are perfectly distinguishable. Using only orthogonal states, a qubit behaves just like a bit."
        ),
        callout("What this means for ‘quantum memory’", "A quantum computer is not a hard drive with exponential capacity. The large state exists during the computation, but it is not storage you can read back. Quantum algorithms get their benefit by steering the state so that the n bits you do read are the answer you wanted."),
      ],
    },
    {
      id: "superdense",
      heading: "Entanglement helps: superdense coding",
      blocks: [
        p("The Holevo bound holds when only the qubit being sent is considered. If sender and receiver share an entangled pair beforehand, a different statement is possible. In 1992 Charles Bennett and Stephen Wiesner showed that one qubit sent through a channel can carry two classical bits, provided the receiver already holds the other half of an entangled pair. This is called superdense coding."),
        diagram("superdense", "Superdense coding. Alice and Bob share a Bell pair. Alice applies one of four gates to her half and sends it. Bob decodes both bits."),
        p("There is no contradiction with Holevo. Two qubits are used in total, one sent now and one shared earlier, and two bits come out. The entanglement was prepared in advance and has to be counted as a resource. It is a nice illustration of how a pre-shared quantum correlation can be spent to increase the capacity of a channel."),
        h3("The protocol, step by step"),
        ol(
          "Preparation. A source creates the Bell state (|00⟩ + |11⟩)/√2 and gives the first qubit to Alice and the second to Bob.",
          "Encoding. To send the two bits ‘b1 b2’, Alice applies a gate to her qubit: I for 00, X for 01, Z for 10, and ZX for 11. She sends her qubit to Bob.",
          "Decoding. Bob holds both qubits. He applies CNOT (Alice’s qubit as control, his as target) and then a Hadamard on Alice’s qubit, and measures both qubits. The two bits he reads are exactly b1 b2."
        ),
        example(
          "Sending ‘10’",
          "Alice applies Z to her half of (|00⟩ + |11⟩)/√2. Z flips the sign of |1⟩ on her qubit, so the state is (|00⟩ − |11⟩)/√2.",
          "Bob applies CNOT with Alice’s qubit as the control. |00⟩ → |00⟩ and |11⟩ → |10⟩, so the state becomes (|00⟩ − |10⟩)/√2 = ((|0⟩ − |1⟩)/√2) ⊗ |0⟩ = |−⟩|0⟩.",
          "Bob applies H to Alice’s qubit: H|−⟩ = |1⟩. The state is |1⟩|0⟩, so Bob reads 1 and 0, the string ‘10’.",
          "Repeating this for the other three gates gives 00, 01 and 11. All four outcomes are perfectly distinguishable because the four encoded states are the four orthogonal Bell states.",
          "I checked all four cases numerically for this lesson."
        ),
        p("Superdense coding is not a practical way to speed up communication, because it needs a shared entangled pair for every two bits, and distributing entanglement is itself costly. Its value is conceptual. It shows that the information content of a qubit depends on what it is correlated with, and that entanglement is a resource that can be counted."),
      ],
    },
    {
      id: "copying-errors",
      heading: "Copying and errors: where the engineering difference comes from",
      blocks: [
        p("Two more rows in the comparison table explain why quantum machines are hard to build."),
        h3("Copying"),
        p("A classical computer relies on copying everywhere: caches, backups, redundancy, voting. A qubit’s unknown state cannot be copied, as proved in the previous lesson. So the standard classical protection against errors, keep several copies and take a vote, is unavailable and must be replaced by entangled codes."),
        h3("Errors"),
        p("A classical bit is stored by a physical system with two stable states separated by a large barrier, such as a charge level on a capacitor well above the noise. Small disturbances do not change the stored value, and circuits actively restore each signal to a clean 0 or 1 at every step. As a result classical logic is reliable enough that programmers ordinarily ignore hardware errors."),
        p("A qubit has no such barrier. Its state is a continuous point, and a small nudge produces a small error that is not restored automatically. Errors accumulate. Current hardware has gate errors of roughly 10⁻³ to 10⁻² for two-qubit operations on many platforms, with the best reported results considerably lower, such as the 99.99% estimate that IonQ reported as a preprint, and single-qubit errors as low as 1.5 × 10⁻⁷ in an Oxford trapped-ion experiment. Quantum error correction is the quantum counterpart of classical restoration, and it is far more costly."),
        table(
          ["Aspect", "Classical bit", "Qubit", "Consequence"],
          [
            ["Stable states", "Two, separated by a large barrier", "A continuum with no barrier", "Quantum errors accumulate continuously"],
            ["Restoration", "Automatic at every gate", "Needs measured syndromes and corrections", "Large overhead in physical qubits"],
            ["Redundancy", "Copy and vote", "Entangled codes", "Logical qubit may need many physical qubits"],
            ["Cost of an operation", "Negligible error", "Error 10⁻³ to 10⁻⁷, depending on operation and platform", "Circuit depth is limited without correction"],
          ]
        ),
      ],
    },
    {
      id: "teleport-preview",
      heading: "Moving a qubit: what it costs",
      blocks: [
        p("Because a qubit has a continuum of states, you might think that sending one needs infinite precision. It does not, thanks to teleportation, a protocol published by Bennett and colleagues in 1993. It lets Alice transfer an unknown qubit state to Bob using one shared entangled pair and two ordinary classical bits."),
        ol(
          "Alice and Bob share a Bell pair, one half each.",
          "Alice performs a joint measurement on the qubit to be sent and her half of the pair. The result is two classical bits, one of four possibilities.",
          "She sends those two bits to Bob over an ordinary channel.",
          "Bob applies one of four small corrections (I, X, Z or ZX) to his half, depending on the two bits. His qubit is now in the original state."
        ),
        p("Notice the accounting. A continuum of information is transferred, yet only two classical bits cross the channel, because the shared entanglement carried the rest. The original qubit is destroyed by Alice’s measurement, so no cloning has occurred. And because the two classical bits can travel no faster than light, nothing moves faster than light either: until Bob receives the bits, his qubit looks completely random."),
        table(
          ["Task", "Resources used", "Result"],
          [
            ["Superdense coding", "1 shared Bell pair + 1 qubit sent", "2 classical bits delivered"],
            ["Teleportation", "1 shared Bell pair + 2 classical bits sent", "1 unknown qubit delivered"],
          ],
          "The two protocols are mirror images. Both treat entanglement as a consumable resource."
        ),
        p("These two protocols give a precise exchange rate: one Bell pair plus one qubit of communication can be traded for two classical bits, and one Bell pair plus two classical bits can be traded for one qubit. The comparison between bits and qubits is therefore not a competition. It is a currency exchange, with entanglement as the third currency. The lesson on quantum teleportation in Level 7 works through the circuit in full."),
      ],
    },
    {
      id: "classical-simulation",
      heading: "How classical computers cope with the large state",
      blocks: [
        p("To judge claims of quantum advantage you need to know how strong the classical opposition is. Three standard approaches show that the big state space is not always an insurmountable wall."),
        h3("Brute-force state vectors"),
        p("Store all 2ⁿ amplitudes and update them gate by gate. This is exact and works up to roughly 45 to 50 qubits on the largest supercomputers, as the memory calculation earlier showed. Each extra qubit doubles memory and time."),
        h3("Stabiliser simulation"),
        p("Circuits built only from the Clifford gates (H, S and CNOT, together with Pauli measurements) can be simulated in time polynomial in n, a result known as the Gottesman–Knill theorem. These circuits can create highly entangled states such as Bell and GHZ states, so large entanglement alone does not make a circuit hard. Hardness needs at least one non-Clifford resource, such as the T gate, and the simulation cost grows with the number of such gates."),
        h3("Tensor networks"),
        p("For circuits whose entanglement stays low, the state can be stored as a chain of small tensors. The cost grows with the entanglement across each cut. For a one-dimensional chain of n qubits with bond dimension χ, memory is about n·χ² numbers instead of 2ⁿ. A random circuit of sufficient depth builds up entanglement quickly, which is why random circuits are chosen as benchmarks: they push both the stabiliser and the tensor-network methods out of their comfortable range."),
        example(
          "Why entanglement matters for the cost",
          "Take a 50-qubit chain. Cut it into two halves of 25 qubits. The most entanglement the cut can hold is 25 bits, so an exact description needs a bond dimension up to 2²⁵ ≈ 3.4 × 10⁷.",
          "A tensor with a bond dimension of this size on both sides holds χ² ≈ 10¹⁵ numbers at the middle tensor alone, no better than brute force.",
          "If the state has only a little entanglement across that cut, say it is well approximated with χ = 100, the middle tensor needs only 10⁴ numbers, which is trivial.",
          "So the same 50-qubit register can be easy or hard to simulate depending on how much entanglement the circuit creates."
        ),
        callout("A useful consequence", "When a company reports a beyond-classical result, ask which classical methods were tried: state vectors, stabiliser methods, tensor networks, or newer hybrids. Part of the Quantum Echoes announcement is the reported ten person-years of effort spent trying classical simulations, which is the kind of evidence that makes such a claim more credible."),
      ],
    },
    {
      id: "exponential",
      heading: "Exponential state space is not exponential speed",
      blocks: [
        p("It is tempting to reason: n qubits hold 2ⁿ amplitudes, a classical computer would need 2ⁿ steps to touch them all, therefore a quantum computer is exponentially faster. Each link in that chain fails."),
        ol(
          "You cannot read all the amplitudes. Measurement gives n bits (Holevo).",
          "You cannot prepare an arbitrary state of 2ⁿ amplitudes cheaply. Loading a generic classical dataset of 2ⁿ numbers into amplitudes takes about 2ⁿ operations, which removes the advantage.",
          "Most problems have no structure that interference can exploit. For unstructured search, the quantum gain is quadratic, not exponential.",
          "Classical machines are not helpless against large states. Some quantum circuits can be simulated efficiently: circuits built only from Clifford gates (the Gottesman–Knill theorem), and circuits with limited entanglement, using tensor-network methods. A large state space does not guarantee classical hardness."
        ),
        example(
          "Why loading data can cancel the gain",
          "Suppose an algorithm is exponentially faster once its input is a quantum state with 2ⁿ amplitudes, but your input is a list of N = 2ⁿ numbers stored in a classical file.",
          "Reading the file already takes N steps. A classical algorithm that runs in time proportional to N is therefore not much slower than ‘load, then run the fast quantum part’.",
          "This is why serious proposals for quantum speed-ups on data problems either assume the data is generated quantumly, or use special hardware for loading. It is one of the main reasons many early claims for quantum machine learning were later matched by classical methods, as the table in the previous lesson noted."
        ),
        p("The accurate summary is that exponential size gives the potential for an exponential advantage on problems where the structure is right. Whether the advantage exists must be proven for each problem."),
        h3("A proved separation: the Bernstein–Vazirani problem"),
        p("One clean example is a problem in which a quantum computer provably needs fewer queries than any classical computer. A black box (an oracle) secretly encodes an n-bit string s. Given an n-bit input x, it returns f(x) = s·x mod 2, the parity of the bits of s that overlap x. The task is to find s."),
        ul(
          "Classical solution: query the n inputs that each contain a single 1. Each query reveals one bit of s. So n queries are needed, and fewer cannot work.",
          "Quantum solution: one query. Apply Hadamards to |0…0⟩ to make an equal superposition, query the oracle in phase form so each x gets the sign (−1)^(s·x), apply Hadamards again, and measure. The result is s with certainty."
        ),
        example(
          "n = 3, s = 101",
          "Start with |000⟩ and apply H on every qubit: the state is (1/√8) Σₓ |x⟩, with all eight amplitudes equal.",
          "The oracle multiplies each |x⟩ by (−1)^(s·x). For s = 101, s·x = x₁ + x₃ mod 2, so the state is (1/√8) Σₓ (−1)^(x₁+x₃) |x⟩. This factors into |−⟩ ⊗ |+⟩ ⊗ |−⟩.",
          "Applying H on every qubit sends |−⟩ → |1⟩ and |+⟩ → |0⟩. The final state is |101⟩. I confirmed numerically that the amplitude on |101⟩ is 1.",
          "A classical algorithm needs three queries (for example inputs 100, 010, 001). The quantum algorithm needs one."
        ),
        callout("What this proves and what it does not", "It proves a separation in the number of oracle queries, which is a clean mathematical statement. It does not show a practical speed-up, because the oracle itself must be built, and in real life building it can cost more than the saving. It is a model of the kind of structure that interference can exploit: here, a hidden linear pattern."),
      ],
    },
    {
      id: "advantage",
      heading: "‘Supremacy’, ‘advantage’ and ‘utility’: reading the claims",
      blocks: [
        p("Three words recur in news about quantum hardware, and they mean different things. Knowing the difference protects you from most of the confusion."),
        table(
          ["Term", "Usual meaning", "What to check"],
          [
            ["Quantum supremacy / beyond-classical", "A quantum device does a specific task that no known classical method can do in reasonable time", "Is the task useful? How was the classical cost obtained, by measurement or estimate? Have better classical methods appeared since?"],
            ["Quantum advantage", "A quantum device does a task of some practical relevance better than the best classical alternative", "Better in time, cost or accuracy? Compared with a well-tuned classical baseline or a weak one?"],
            ["Utility", "A device produces results at a scale useful to scientists, even if a classical method might eventually match them", "Is the claim about usefulness or about speed?"],
          ],
          "The same three words are used loosely in press coverage. Authors of papers usually define them more carefully."
        ),
        p("Two recent examples show how this works in practice. In December 2024 Google reported that its 105-qubit Willow chip completed a random circuit sampling benchmark in under five minutes, while stating that the best classical supercomputer would need an extraordinarily long time (a figure Google put at 10²⁵ years). Random circuit sampling is a benchmark designed to be easy for the chip and hard to simulate, with no known application. It is useful as a test of the hardware, and not as evidence of practical advantage."),
        p("In October 2025 Google Quantum AI described its Quantum Echoes result. The post says the experiment took about two hours on Willow and that the authors estimate a classical supercomputer would take about 13,000 times longer, and that some individual data points would take about 3.2 years each on the Frontier supercomputer. It also reports roughly ten person-years of classical attempts to simulate the circuits. The same post is careful to say that the beyond-classical result applies to benchmarking circuits rather than a practical problem, and that the 13,000 figure is an estimate from the authors’ classical analysis."),
        example(
          "Is a claim like this plausible and what would update you?",
          "Claim: ‘a task takes 5 minutes on a quantum chip and would take a supercomputer 10²⁵ years’. Convert the classical time: 10²⁵ years ≈ 3 × 10³² seconds, against 300 seconds on the chip, a ratio around 10³⁰.",
          "A ratio that large is not a measurement. Nobody ran the classical machine for 10²⁵ years. It is an extrapolation from a particular classical algorithm’s cost model.",
          "Such extrapolations can be wrong, as the 2019 Sycamore case showed when improved classical methods cut the estimated time sharply. So you would update towards belief if independent groups publish better classical attempts and fail to close the gap.",
          "That is the standard for credible claims: independent scrutiny of the classical side, not only the quantum side."
        ),
        p("Aaronson’s Quanta column makes the broader point that quantum computers will not revolutionise everything and that the interesting question is for which problems the interference can be choreographed. Keep that as the filter when you read the next announcement."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["n qubits store 2ⁿ bits", "They are described by 2ⁿ amplitudes but give at most n classical bits (Holevo bound)."],
            ["A qubit is a bit that can be 0 and 1", "It is a vector with complex amplitudes. The new feature is interference between amplitudes, which probabilistic bits do not have."],
            ["Exponential state space means exponential speed-up", "Only for problems with the right structure. Many problems get at most a quadratic gain, and some get none."],
            ["Superdense coding doubles communication speed", "It needs one pre-shared entangled pair per two bits, so overall resources are not reduced."],
            ["Quantum computers can solve anything classical computers cannot", "They solve some things faster, not things that are uncomputable. Anything a quantum computer computes, a classical one can compute eventually."],
            ["Beyond-classical results prove quantum computers are useful", "They show hardware can do a hard-to-simulate task. Usefulness is a separate question."],
          ]
        ),
        callout("A thought to carry forward", "The central quantity in quantum computing is neither the number of qubits nor the size of the state space. It is how well you can choreograph amplitudes so that a short, readable output carries a useful answer."),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["How many real parameters describe a pure state of 3 qubits, after removing normalisation and global phase?", "2·2³ − 2 = 14."],
          ["Why can a probabilistic bit not reproduce the H-then-H experiment?", "Stochastic matrices keep probabilities non-negative, so randomness never cancels. Hadamard amplitudes carry signs that cancel the |1⟩ branch on the second application."],
          ["State the Holevo bound in one sentence.", "From n qubits, at most n bits of classical information can be extracted."],
          ["In superdense coding, which gate does Alice apply to send ‘01’, and what does Bob’s decoding circuit consist of?", "She applies X. Bob applies CNOT (Alice’s qubit as control) then H on Alice’s qubit, then measures both."],
          ["Why does superdense coding not violate the Holevo bound?", "Two qubits (one pre-shared, one sent) are used in total to carry two bits, so the bound is not exceeded."],
          ["In Bernstein–Vazirani with n = 5, how many classical queries and how many quantum queries are needed?", "Five classical queries, one quantum query."],
          ["Why is a Bernstein–Vazirani speed-up not evidence of a practical advantage?", "It counts oracle queries. Building the oracle may cost as much as the classical work saved."],
          ["A paper says a classical supercomputer would need 10²⁵ years. How was that number most likely obtained?", "By extrapolating a particular classical algorithm’s cost, not by running it. Improved classical algorithms can reduce such estimates."],
          ["Give two reasons why exponential state space does not give an exponential speed-up for every problem.", "Only n bits can be read out, and loading generic data costs about as much as classical processing. Many problems have no exploitable structure, and some large-state circuits are classically simulable."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Holevo's theorem", url: "https://en.wikipedia.org/wiki/Holevo%27s_theorem", publisher: "Wikipedia", note: "Opened 11 December 2026. Checked: published by Alexander Holevo in 1973; the classical information retrievable from n qubits is at most n bits; the original paper appeared in Problems of Information Transmission 9, 177–183." },
    { title: "Quantum Computing: Lecture Notes", url: "https://arxiv.org/abs/1907.09415", publisher: "R. de Wolf, arXiv:1907.09415", note: "Opened 11 December 2026. (PDF). Checked: chapter 1, exercise 9, superdense coding transmits two classical bits by sending one qubit when an EPR pair is shared, and a qubit sent alone gives at most one bit, a special case of Holevo's theorem." },
    { title: "Communication via one- and two-particle operators on Einstein-Podolsky-Rosen states", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.69.2881", publisher: "C. H. Bennett and S. J. Wiesner, Physical Review Letters 69, 2881 (16 November 1992)", note: "Opened 11 December 2026. Abstract checked: two bits can be encoded reliably in one spin-1/2 particle of an EPR pair using one of four unitary operators." },
    { title: "Teleporting an unknown quantum state via dual classical and Einstein-Podolsky-Rosen channels", url: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.70.1895", publisher: "C. H. Bennett, G. Brassard, C. Crépeau, R. Jozsa, A. Peres, W. K. Wootters, Physical Review Letters 70, 1895 (29 March 1993)", note: "Opened 11 December 2026. Abstract checked: an unknown state is reconstructed from classical information plus shared EPR correlations, and the original is destroyed." },
    { title: "Quantum complexity theory", url: "https://epubs.siam.org/doi/10.1137/S0097539796300921", publisher: "E. Bernstein and U. Vazirani, SIAM Journal on Computing 26, 1411–1473 (1997)", note: "Opened 11 December 2026. Abstract checked: an oracle problem solvable in polynomial time by a quantum Turing machine but requiring superpolynomial time on a bounded-error probabilistic machine." },
    { title: "Deutsch-Jozsa algorithm (Fundamentals of quantum algorithms)", url: "https://quantum.cloud.ibm.com/learning/en/courses/fundamentals-of-quantum-algorithms/quantum-query-algorithms/deutsch-jozsa-algorithm", publisher: "IBM Quantum Learning", note: "Opened 11 December 2026. Checked: the Bernstein–Vazirani problem, f(x) = s·x, find s; solved with a single query by the Deutsch–Jozsa circuit; any classical query algorithm needs at least n queries." },
    { title: "What Makes Quantum Computing So Hard to Explain?", url: "https://www.quantamagazine.org/why-is-quantum-computing-so-hard-to-explain-20210608/", publisher: "Quanta Magazine, Scott Aaronson, June 8, 2021", note: "Opened 11 December 2026. Checked: 'amplitudes are not probabilities'; contributions can interfere destructively and cancel; algorithms choreograph constructive and destructive interference; 'quantum computers will not revolutionize everything'." },
    { title: "Meet Willow, our state-of-the-art quantum chip", url: "https://blog.google/technology/research/google-willow-quantum-chip/", publisher: "Google, Hartmut Neven, December 9, 2024", note: "Opened 11 December 2026. Checked: 105 qubits; random circuit sampling in under five minutes against an estimated 10²⁵ years on a leading supercomputer; error rate halved at each step from 3×3 to 5×5 to 7×7, described as below threshold." },
    { title: "A verifiable quantum advantage", url: "https://research.google/blog/a-verifiable-quantum-advantage/", publisher: "Google Research, Xiao Mi and Kostyantyn Kechedzhi, October 22, 2025", note: "Opened 11 December 2026. Checked: experiments on Willow took about 2 hours; estimated 13,000 times longer on a classical supercomputer; beyond-classical for a set of benchmarking circuits; the molecular NMR demonstration is a preprint to be submitted for peer review and is not yet beyond classical." },
    { title: "Quantum Supremacy Using a Programmable Superconducting Processor", url: "https://research.google/blog/quantum-supremacy-using-a-programmable-superconducting-processor/", publisher: "Google Research blog, John Martinis and Sergio Boixo, October 23, 2019", note: "Opened 11 December 2026. Checked: Sycamore with 54 qubits, 53 used; benchmark in 200 seconds; estimate of 10,000 years for the fastest supercomputer." },
    { title: "Leveraging Secondary Storage to Simulate Deep 54-qubit Sycamore Circuits", url: "https://arxiv.org/abs/1910.09534", publisher: "E. Pednault et al. (IBM), arXiv:1910.09534, 21 October 2019", note: "Opened 11 December 2026. Checked: IBM's estimate that the Sycamore task could be simulated in about 2.55 days on the Summit supercomputer using secondary storage." },
    { title: "Solving the sampling problem of the Sycamore quantum circuits", url: "https://arxiv.org/abs/2111.03011", publisher: "F. Pan, K. Chen, P. Zhang, arXiv:2111.03011 (Physical Review Letters)", note: "Opened 11 December 2026. Checked: one million bitstrings for the 53-qubit, 20-cycle circuits in about 15 hours on 512 GPUs, at fidelity about 0.0037." },
    { title: "Oxford physicists set new world record for qubit operation accuracy", url: "https://www.ox.ac.uk/news/2025-06-10-oxford-physicists-set-new-world-record-qubit-operation-accuracy", publisher: "University of Oxford, 10 June 2025", note: "Opened 11 December 2026. Checked: one error in 6.7 million operations (about 1.5 × 10⁻⁷) on a trapped calcium ion with microwave control; two-qubit gates around one error in 2,000 in the best demonstrations to date." },
    { title: "Accelerating towards fault tolerance: unlocking 99.99% two-qubit gate fidelity", url: "https://www.ionq.com/blog/accelerating-towards-fault-tolerance-unlocking-99-99-two-qubit-gate", publisher: "IonQ blog, October 21, 2025", note: "Opened 11 December 2026. Checked: an estimated two-qubit fidelity of 99.99%; technical paper released on arXiv; peer review not mentioned. Reported here as a vendor claim." },
  ],
};
