import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

// RX error angle for the digitisation widget: θ = π/3, so the error amplitude is sin(θ/2) = 1/2.
const ERR = Math.PI / 3;

export const qecLesson: Lesson = {
  slug: "quantum-error-correction",
  level: 4,
  levelTitle: "Hardware & Error Correction",
  title: "Quantum Error Correction",
  seoTitle: "Quantum Error Correction Explained: Why It Is Needed, How Syndromes Work, the Threshold, Google’s Below-Threshold Result and the Overhead",
  description:
    "An overview of quantum error correction for the Level 4 block: why uncorrected hardware cannot run long algorithms, how parity checks digitise errors (with a simulated syndrome circuit), the [[n, k, d]] map of codes from Shor and Steane to the surface code and a 288-qubit bivariate bicycle code, the threshold theorem with numbers, what Google’s distance-7 experiment measured, and a checklist for reading error-correction claims.",
  intro: [
    "A qubit that fails once in a thousand operations sounds good until you count the operations a useful algorithm needs. Gidney and Ekerå’s 2019 factoring estimate gives a formula that, for a 2048-bit number, comes to about 2.6 billion Toffoli gates, and at one fault per thousand operations an unprotected machine would fail millions of times over before it finished. Quantum error correction is the plan for closing that gap: store each logical qubit in many physical qubits, measure only parities that reveal errors without revealing data, and correct faster than errors pile up.",
    "This lesson is the overview that opens the error-correction part of Level 4. It explains the main ideas once, at the level needed to read the field, and then hands each topic to the lesson that treats it in depth: the stabilizer formalism, the repetition and Steane codes, the surface code, and magic states with decoders. What stays here is the big picture: why correction is needed, why measuring parities works, how codes compare, what the threshold theorem says, what the best-documented experiment so far measured, and how to read a claim critically.",
    "You should know how gates and measurement work on one and two qubits, and it helps to have read the previous lessons on decoherence, gate fidelity and readout errors, because those are the error rates that correction has to beat. Every number here was either computed for this page in NumPy or taken from a source that is listed at the end and was opened for it.",
  ],
  youWillLearn: [
    "Why a physical error rate of 10⁻³ is far too high for algorithms with billions of gates, with the numbers.",
    "How encoding in entanglement and measuring parities gets around no-cloning and collapse.",
    "Why measuring a syndrome turns a small continuous error into a discrete one, shown in a five-qubit simulation.",
    "How to read [[n, k, d]] and compare the Shor, Steane, five-qubit, surface and bivariate bicycle codes by overhead.",
    "What the threshold theorem says, how threshold estimates rose from about 10⁻⁶ to below 1%, and how concatenation reaches low error.",
    "What Google’s distance-7 surface-code memory measured, and what it did not show.",
    "Why logical gates, magic states and fast decoding are the hard parts of a full machine.",
    "A checklist for reading any error-correction headline.",
  ],
  prerequisites: [
    { slug: "t1-t2-and-decoherence", title: "T1, T2 and Decoherence" },
    { slug: "gate-fidelity-and-benchmarking", title: "Gate Fidelity and Benchmarking" },
    { slug: "readout-and-measurement-errors", title: "Readout and Measurement Errors" },
  ],
  next: [
    { slug: "the-stabilizer-formalism", title: "The Stabilizer Formalism" },
    { slug: "repetition-code-and-steane-code", title: "The Repetition Code and the Steane Code" },
    { slug: "the-surface-code", title: "The Surface Code" },
    { slug: "magic-states-and-decoders", title: "Magic States and Decoders" },
  ],
  checkedOn: "December 21, 2026",
  refsNote:
    "The explanations, worked examples and numbers on this page were written and computed for this site: every formula, probability, code parameter and scaling example was checked in NumPy 2.5.3, and the circuit widget is a QuantumAtlas simulation whose output was checked against a NumPy state-vector calculation with the same bit order. Each reference below was opened on 21 December 2026, and its note says what was checked on that page; where only an arXiv abstract page was opened, only the abstract is relied on. Hardware figures are the authors’ reported values at the date of the source, and extrapolations from them are labelled as illustrations.",
  sections: [
    {
      id: "why",
      heading: "Why a quantum computer needs error correction",
      blocks: [
        p("Start with a plain count. If every operation in a circuit fails independently with probability p, a circuit of G operations runs without any fault with probability (1 − p)^G. For small p this is close to e^(−pG), so the circuit survives only while pG stays below about 1."),
        example(
          "How far does a 10⁻³ error rate go?",
          "Take p = 10⁻³ per operation. This is the physical gate error that both factoring estimates cited on this page assume for their hardware.",
          "G = 1,000: (0.999)^1000 = 0.368. Only about a third of runs are fault-free.",
          "G = 10,000: (0.999)^10000 = 4.5 × 10⁻⁵. Almost every run contains at least one fault.",
          "The number of operations with a 50% chance of no fault is ln 2 / p ≈ 693.",
          "So an unprotected device at this error rate is limited to circuits of a few hundred operations, whatever algorithm is loaded on it."
        ),
        p("Compare that with what useful algorithms need. In the abstract of their 2019 paper on factoring, Gidney and Ekerå give the abstract circuit for an n-bit RSA modulus as 3n + 0.002 n lg n logical qubits and 0.3n³ + 0.0005 n³ lg n Toffoli gates. For n = 2048, so lg n = 11, I computed 6,189 logical qubits and 2.62 × 10⁹ Toffoli gates."),
        example(
          "The error rate a factoring run needs",
          "Suppose we want the whole run of 2.62 × 10⁹ Toffoli gates to succeed half the time, and count only Toffoli faults.",
          "We need G × p_L ≲ ln 2, so p_L ≲ 0.693 / (2.62 × 10⁹) = 2.6 × 10⁻¹⁰ per Toffoli.",
          "With p = 10⁻³ instead, the success probability is (0.999)^(2.62 × 10⁹), whose base-10 logarithm is about −1.14 million. There is no practical difference from zero.",
          "The gap between 10⁻³ and about 2.6 × 10⁻¹⁰ is a factor of roughly 4 million. Error correction is the method for closing it without asking the physical hardware to be millions of times better."
        ),
        p("Error correction closes the gap by spending qubits and time. The rest of this lesson explains how that trade works, when it works, and how expensive it is. The resource estimates built on it, such as Gidney’s 2025 estimate of under a million noisy qubits for RSA-2048, all assume hardware that is already below the threshold described later."),
      ],
    },
    {
      id: "obstacles",
      heading: "Three obstacles and how codes get around them",
      blocks: [
        p("Classical memory can protect a bit by storing copies and taking a majority vote. Three copies with independent flip probability p fail only if two or more flip, with probability 3p² − 2p³: for p = 0.01 that is 2.98 × 10⁻⁴, about 34 times better than one copy. Three things seem to block the same idea for qubits."),
        ol(
          "No cloning: an unknown state α|0⟩ + β|1⟩ cannot be copied into three independent copies.",
          "Continuous errors: a qubit can drift by any angle, not just flip, so there seem to be infinitely many errors to fix.",
          "Measurement collapses superposition: reading the qubits to take a vote would destroy the state being protected."
        ),
        p("Each has a workaround, and the three-qubit bit-flip code shows all three. Instead of copying, two CNOTs spread the state into the entangled form α|000⟩ + β|111⟩, which is one logical qubit stored in three physical ones, not three copies of it. Instead of reading the data, two ancilla qubits measure the parities Z₁Z₂ and Z₂Z₃: whether data qubits 1 and 2 agree, and whether 2 and 3 agree. Both branches of the superposition give the same answers, so the parities reveal where a flip happened without revealing α or β. The continuous-error problem is solved by the parity measurement itself, as the next section shows."),
        diagram("rep-code", "The three-qubit repetition code: two ancillas measure the parities of neighbouring data qubits, and the pair of outcomes, the syndrome, locates a single bit flip."),
        table(
          ["Error", "Z₁Z₂", "Z₂Z₃", "Correction"],
          [
            ["none", "+1", "+1", "none"],
            ["X on qubit 1", "−1", "+1", "X on qubit 1"],
            ["X on qubit 2", "−1", "−1", "X on qubit 2"],
            ["X on qubit 3", "+1", "−1", "X on qubit 3"],
          ],
          "Each single flip has its own syndrome. Two flips are mistaken for the third single flip, so the code fails with probability 3p² − 2p³, the same as the classical vote."
        ),
        p("This code sees only bit flips. A phase flip Z on any one qubit turns α|000⟩ + β|111⟩ into α|000⟩ − β|111⟩ and leaves both parities unchanged. Encoding in the |+⟩, |−⟩ basis instead gives a phase-flip code that has the opposite blind spot. See the repetition code and Steane code lesson, which builds both codes gate by gate, with ancilla circuits and exact failure rates, and shows how Shor nested them to protect against both kinds of error at once."),
      ],
    },
    {
      id: "digitisation",
      heading: "Why measuring a syndrome makes errors discrete",
      blocks: [
        p("Real errors are rarely clean flips. A control pulse that is slightly too long rotates a qubit by a small extra angle. Any single-qubit error, though, is a combination of the four Pauli matrices I, X, Y and Z, because those four span all 2 × 2 matrices. A rotation about the x axis is the simplest case:"),
        math([
          "RX(θ) = e^(−iθX/2) = cos(θ/2) · I − i sin(θ/2) · X",
        ], "A small rotation is mostly ‘nothing happened’ plus a small amplitude of ‘X happened’."),
        p("Apply this to one qubit of the code state. The result is a superposition of the undamaged code state and the code state with an X error. The syndrome measurement then has to choose. With probability cos²(θ/2) it reports no error, and the state left behind is exactly the undamaged code state. With probability sin²(θ/2) it reports an X error on that qubit, the state left behind is exactly the code state with one X error, and the correction removes it. Either way the data end up correct. The continuous error has been turned into a discrete one by the measurement."),
        circuit({
          title: "A small rotation error on the bit-flip code, then both parity checks",
          n: 5,
          cols: [[g.H(0)], [g.CX(0, 1)], [g.CX(0, 2)], [g.RX(1, ERR)], [g.CX(0, 3)], [g.CX(1, 3)], [g.CX(1, 4)], [g.CX(2, 4)]],
          shots: 1024,
          predict: "H and two CNOTs encode (|000⟩ + |111⟩)/√2 on data qubits q0, q1, q2. Then RX(π/3) on q1 stands for a coherent over-rotation error, which is not a clean flip. Ancilla q3 records the parity of q0 and q1, ancilla q4 the parity of q1 and q2. Results show q0 as the rightmost bit, so each key reads q4 q3 q2 q1 q0. Which keys appear, and how often does the syndrome report an error?",
          explain: "Four keys appear. 00000 and 00111 each have probability 0.375: the ancillas read 00, no error is reported, and the data are the undamaged code state in both of its branches. 11010 and 11101 each have probability 0.125: the ancillas read 11, which points at q1, and the data are the code state with q1 flipped in both branches. So the syndrome reports an error with probability sin²(π/6) = 0.25, about 256 of 1,024 shots, checked in NumPy with the same bit order. Within each syndrome the data stay spread over two branches, so the parity check never learned the encoded value. The rotation here is a deliberate gate standing for an error; the simulator itself adds no noise. QuantumAtlas simulation.",
        }),
        example(
          "A realistic over-rotation",
          "Take a much smaller error, ε = θ/2 = 0.1 radian on one data qubit, which means an unwanted rotation of θ = 0.2 radian, about 11.5°.",
          "The syndrome reports an X error with probability sin²(0.1) = 0.00997, about 1%. With probability 0.990 it reports nothing, and the state is exactly the undamaged code state.",
          "The error amplitude was 0.1, but the error probability is about 0.01. Measuring the syndrome converts a coherent amplitude into an incoherent probability that is its square.",
          "That 1% event is a clean bit flip on a known qubit, the kind of error the code was built for. A code that corrects X, Y and Z on any single qubit therefore corrects every single-qubit error, however it arose."
        ),
        callout("What digitisation does not do", "It does not make errors disappear, and it works best when checks are frequent. If the same rotation of ε = 0.01 happens ten times before a check, the amplitudes add to 0.1 and the error probability is sin²(0.1) = 0.0100. Ten independent random errors of the same size give only 10 × sin²(0.01) = 0.0010, ten times less. Coherent errors that line up between checks grow quadratically in their number, which is one reason the cycle of checks has to be fast."),
      ],
    },
    {
      id: "code-map",
      heading: "The language of codes and how they compare",
      blocks: [
        p("Writing out code states by hand stops working after a few qubits. The stabilizer formalism describes a code instead by a list of commuting Pauli operators, the stabilizers, whose shared +1 eigenspace is the code space. The bit-flip code has stabilizers Z₁Z₂ and Z₂Z₃; an error that anticommutes with a stabilizer flips its measured value to −1, and the pattern of flips is the syndrome. Gottesman’s 1997 thesis, whose abstract describes stabilizer codes as a group-theoretic class of quantum codes that has been especially productive for building and understanding codes, is the standard reference. See the stabilizer formalism lesson for the whole language with worked examples: the Pauli group, the count of logical qubits, logical operators and distance, and the Knill–Laflamme condition."),
        h3("Reading [[n, k, d]]"),
        p("A stabilizer code is summarised by three numbers. n is the number of physical data qubits, k the number of logical qubits stored, and d the distance: the smallest number of qubits an error must touch to change the logical state without changing the syndrome. A code of distance d detects any error on up to d − 1 qubits and corrects any error on up to ⌊(d − 1)/2⌋ qubits."),
        math([
          "n − k independent stabilizers on n qubits leave a code space of dimension 2^k",
          "corrects t = ⌊(d − 1)/2⌋ errors:   d = 3 → t = 1,   d = 7 → t = 3,   d = 12 → t = 5",
        ]),
        p("Steane’s 1996 paper, whose full text I opened, makes the general point that correcting an arbitrary error on one qubit needs distance 3 in both the bit-flip and phase-flip senses, and builds a seven-qubit code from the classical Hamming code that does this. The same paper credits Shor (1995) with first showing that nine qubits can protect one qubit against single errors. The repetition code and Steane code lesson works through the Hamming parity-check matrix and its syndromes in detail. For the table below I checked in NumPy that the listed stabilizers of the Shor, Steane and five-qubit codes all commute, and found by brute-force search that the lightest logical operator of the Steane and five-qubit codes has weight 3."),
        table(
          ["Code", "[[n, k, d]]", "Physical qubits per logical qubit", "Weight of each check", "What it is known for"],
          [
            ["Shor", "[[9, 1, 3]]", "9 data", "2 (Z type) and 6 (X type)", "Shor’s 1995 nesting of bit-flip and phase-flip codes"],
            ["Steane", "[[7, 1, 3]]", "7 data", "4", "Built from the classical Hamming code"],
            ["Five-qubit", "[[5, 1, 3]]", "5 data", "4", "Fewest data qubits of the three"],
            ["Surface, d = 7", "[[49, 1, 7]]", "97 with measure qubits", "4 (2 at edges)", "Flat grid of local checks"],
            ["Surface, d = 13", "[[169, 1, 13]]", "337 with measure qubits", "4 (2 at edges)", "Same layout, larger distance"],
            ["Bivariate bicycle", "[[144, 12, 12]]", "24 (288 for 12)", "6", "Many logical qubits per block"],
          ],
          "Shor and Steane codes as described in Steane’s paper, with weights and distances checked in NumPy; surface-code totals from 2d² − 1, computed; the bivariate bicycle code as stated in the full text of Bravyi and colleagues. The five-qubit code is worked through in the stabilizer formalism lesson."
        ),
        example(
          "Comparing overhead for twelve logical qubits",
          "Bravyi and colleagues at IBM report, in the full text of their 2023 paper, a [[144, 12, 12]] bivariate bicycle code that uses 144 data qubits plus 144 check qubits, 288 in all, for 12 logical qubits: 24 physical qubits per logical qubit.",
          "Twelve separate surface-code patches at distance 11 need 12 × (2 × 11² − 1) = 12 × 241 = 2,892 qubits; at distance 13, 12 × 337 = 4,044.",
          "Ratios: 2,892 / 288 = 10.0 and 4,044 / 288 = 14.0. The paper’s abstract states that the surface code would need nearly 3,000 physical qubits for the same error suppression on 12 logical qubits, which is consistent with my distance-11 count, though the pages I opened did not say which distance its figure uses.",
          "The price is connectivity. In the full text each qubit connects to 6 others, two of those links are long-range, and the authors state that the connection graph cannot be laid out locally on a 2D grid; they propose two planar layers of couplers instead. The result is also a simulated memory, not a computation."
        ),
        p("The pattern in the table is the central trade-off of code design. Small codes such as Steane’s have low overhead but stop at distance 3, so they reach low error only by being nested inside themselves. The surface code, which Fowler and colleagues describe as stabilizers acting on a two-dimensional array of physical qubits, grows its distance on a flat grid at a cost of about 2d² qubits per logical qubit. Low-density parity-check (LDPC) codes such as the bivariate bicycle family store many logical qubits per block, at the cost of longer-range wiring. See the surface code lesson, which builds the distance-3 patch check by check and explains why its logical error falls with distance."),
      ],
    },
    {
      id: "threshold",
      heading: "The threshold theorem",
      blocks: [
        p("Error correction is itself built from noisy gates. Every parity check adds its own chance of error, and a faulty check can spread one error to several qubits. So the real question is whether a noisy machine can correct itself faster than it damages itself. The threshold theorem answers yes, under conditions: if the error per operation is below a constant threshold and errors are not too strongly correlated, arbitrarily long computations can be made reliable with an overhead that grows only polylogarithmically with the size of the computation."),
        p("Aharonov and Ben-Or’s 1996 paper, whose abstract I opened, states this for error probabilities below a constant threshold, extending Shor’s earlier fault-tolerant scheme, which tolerated only error rates that shrink logarithmically as the computation grows. Their own estimate of the threshold for their codes was about 10⁻⁶. Later work raised the number a great deal: Fowler, Mariantoni, Martinis and Cleland, in the full text of their 2012 surface-code paper, report a simulated threshold of 0.57% per operation under a model that includes idle, initialisation, measurement, Hadamard and CNOT errors, and Bravyi and colleagues’ abstract gives 0.8% for their bivariate bicycle codes under a circuit noise model. From 10⁻⁶ to 5.7 × 10⁻³ is a factor of 5,700."),
        diagram("error-threshold", "Schematic logical error against code size. Below threshold a bigger code gives fewer logical errors; above threshold a bigger code gives more. The curves are illustrations, not measured data."),
        h3("Concatenation: the simplest proof idea"),
        p("The easiest way to see why a threshold exists is concatenation: encode each qubit in a code, then encode each of those physical qubits in the same code again, and so on. If one level of a distance-3 code turns an error rate p into roughly p_th (p/p_th)², each level squares the ratio p/p_th."),
        math([
          "p_(g+1) = p_th · (p_g / p_th)²     so     p_g = p_th · (p / p_th)^(2^g)",
        ], "g is the number of levels. Below threshold the exponent 2^g makes the error fall doubly exponentially."),
        example(
          "Three levels with a toy threshold",
          "Illustration: take p_th = 1% and p = 0.1%, so p/p_th = 0.1. These are chosen numbers, not the measured threshold of any code.",
          "Level 1: 10⁻² × 0.1² = 10⁻⁴. Level 2: 10⁻² × (10⁻²)² = 10⁻⁶. Level 3: 10⁻² × (10⁻⁴)² = 10⁻¹⁰.",
          "With a seven-qubit code, three levels use 7³ = 343 physical data qubits per logical qubit and lower the error by a factor of 10 million.",
          "Now start above threshold at p = 2%. Level 1 gives 10⁻² × 2² = 4%, level 2 gives 16%, and level 3 gives a formal value of 256%, which simply means the encoded qubit is useless. The same recursion that rescues a good device ruins a bad one."
        ),
        p("The surface code does not concatenate, but it shows the same behaviour in another form. Below threshold, each increase of the distance by two divides the logical error per cycle by a factor called Λ (capital lambda). The Google paper discussed next writes it this way and states the approximation Λ ≈ p_thr/p:"),
        math([
          "Λ = ε_d / ε_(d+2) ≈ p_thr / p,      Λ > 1 below threshold,   Λ < 1 above it",
        ], "ε_d is the logical error per cycle at distance d; p is the physical error rate and p_thr the threshold."),
        callout("Why Λ is the number to watch", "Λ = 1 is break-even for scaling: adding qubits neither helps nor hurts. With Λ = 2, three extra steps of distance buy a factor of 8. With Λ = 10 they buy a factor of 1,000. The cost of reaching a target error, in qubits, depends more on Λ than on any other number, which is why the surface code lesson and the path to fault tolerance lesson work out the qubit bill for several values of it."),
      ],
    },
    {
      id: "google",
      heading: "What Google’s below-threshold experiment measured",
      blocks: [
        p("In 2024 Google Quantum AI and collaborators reported surface-code memories that operate below threshold (arXiv 2408.13687), on a processor the paper describes as a square grid of superconducting transmon qubits. I opened the full text; the numbers in the table are as the paper states them. It is the most direct experimental test so far of the scaling law above among the sources on this page, and the newer lessons refer back to this summary."),
        table(
          ["Quantity", "Reported value"],
          [
            ["Processors", "105 qubits for the distance-7 memory; 72 qubits for distance 5 with real-time decoding"],
            ["Distance-7 code size", "49 data + 48 measure + 4 leakage-removal qubits = 101"],
            ["Surface code cycle time", "1.1 µs"],
            ["Logical error per cycle, d = 3, 5, 7", "6.50, 3.03 and 1.43 × 10⁻³ (neural-network decoder)"],
            ["Same at d = 7, other decoder", "0.171% ± 0.003% (ensembled matching) against 0.143% ± 0.003%"],
            ["Error suppression Λ", "2.14 ± 0.02 (neural network, fit over d = 3, 5, 7); 2.04 ± 0.02 (ensembled matching)"],
            ["Logical lifetime, d = 7", "291 ± 6 µs"],
            ["Physical qubit lifetimes", "best 119 ± 13 µs; median 85 ± 7 µs"],
            ["Real-time decoding, d = 5", "average latency 63 ± 17 µs up to 10⁶ cycles; ε₅ = 0.35% ± 0.01%, Λ = 2.0 ± 0.1"],
            ["Offline neural network on the same d = 5 data", "ε₅ = 0.269% ± 0.008%; about 24 µs per cycle to decode"],
            ["Repetition codes up to distance 29", "Λ = 8.4 ± 0.1; apparent floor near 10⁻¹⁰ per cycle; correlated bursts about once an hour (3 × 10⁹ cycles)"],
          ],
          "Authors’ reported values from the full text of arXiv 2408.13687, opened 21 December 2026."
        ),
        example(
          "Checking the paper’s numbers against each other",
          "Code size: 49 + 48 = 97 = 2 × 7² − 1, plus 4 leakage-removal qubits gives the stated 101.",
          "Suppression step by step: 6.50 / 3.03 = 2.15 from d = 3 to 5, and 3.03 / 1.43 = 2.12 from d = 5 to 7. Both sit close to the fitted Λ = 2.14.",
          "Break-even: 291 / 119 = 2.45, matching the reported factor 2.4 ± 0.3 (propagating the two stated uncertainties gives about ± 0.27).",
          "Decoder gain: 1.71 / 1.43 = 1.20, so the better decoder lowered the logical error by 20% on the same data, with no change to the hardware.",
          "Durations: 10⁶ cycles × 1.1 µs = 1.1 s of continuous decoding, and 3 × 10⁹ cycles × 1.1 µs = 3,300 s, about 55 minutes, consistent with bursts ‘about once an hour’."
        ),
        h3("What the result shows"),
        ul(
          "Logical error fell with code size. From distance 3 to 5 to 7 each step divided the error per cycle by about 2.1, which is the defining sign of operating below threshold.",
          "The encoded qubit outlived the best physical qubit on the chip by a factor of about 2.4, so the code did more good than harm overall.",
          "A decoder kept pace in real time at distance 5 for a million cycles, so syndrome data did not pile up into a growing backlog."
        ),
        h3("What it does not show"),
        ul(
          "It is a memory. The paper keeps one logical qubit alive and states that additional challenges will arise in logical computation; it does not run gates between logical qubits.",
          "Λ ≈ 2 is low. The paper’s own projection for reaching about 10⁻⁶ is a distance-27 code of 1,457 physical qubits, which has not been built, and the factoring example above needs errors far below 10⁻⁶.",
          "The most accurate decoder was offline. Decoding took about 24 µs per cycle against a 1.1 µs cycle, roughly 22 times too slow for real time, and the real-time decoder was less accurate (0.35% against 0.269% at d = 5). The reported latency also did not yet include feeding the decoder’s answer back into the circuit.",
          "The repetition-code floor near 10⁻¹⁰, traced to rare correlated bursts whose cause the authors say is not yet understood, shows that a single rare mechanism can cap how low logical error goes."
        ),
        p("The qubit bill that follows from these numbers, how many physical qubits per logical qubit a target error costs at Λ = 2.14 compared with larger Λ, is worked out in the path to fault tolerance lesson, and the surface code lesson does the same from a physical error rate and threshold. See the repetition code and Steane code lesson for the repetition-code runs from this paper and from Google’s 2021 paper in detail."),
      ],
    },
    {
      id: "computing",
      heading: "From a memory to a computer: gates, magic states and decoding",
      blocks: [
        p("Keeping a logical qubit alive is the first half. A computer must also apply gates to encoded qubits without letting one fault spread into an uncorrectable pattern, and a classical computer must interpret the syndrome stream fast enough to keep up. These are the topics of the magic states and decoders lesson; this section gives the outline."),
        h3("Transversal gates and their limit"),
        p("The cleanest way to apply a logical gate is transversally: apply a physical gate to each qubit of the block separately, so that no physical gate touches two qubits of the same block and one fault stays one fault. Eastin and Knill’s paper, whose abstract I opened, shows that if a code can detect an arbitrary error on any single subsystem, it cannot have a gate set that is both universal and transversal. Every fault-tolerant design therefore needs a second method for at least one gate."),
        h3("Clifford gates by measurement, T gates by magic states"),
        p("In the surface code, Clifford operations between logical qubits are done by lattice surgery: neighbouring patches are temporarily joined by measuring checks across their boundary, then split again. The non-Clifford T gate is applied by consuming a specially prepared resource state, a magic state. Raw magic states are too noisy, so they are purified by distillation or, more recently, by cultivation. Fowler and colleagues’ 2012 paper, in the full text, already counted each Toffoli gate as consuming seven distilled states. Gidney’s 2025 abstract lists magic state cultivation, which uses less space than distillation, among the changes that cut his RSA-2048 estimate to under one million noisy qubits running for less than a week, from the 20 million qubits and 8 hours in the title of the 2019 Gidney–Ekerå paper, under the same assumptions of 0.1% gate error, a nearest-neighbour square grid, a 1 µs cycle and a 10 µs reaction time."),
        example(
          "What the 2025 estimate traded",
          "Qubits: from 20 million to under 1 million is a reduction by a factor of more than 20.",
          "Time: from about 8 hours to less than a week is an increase, because, as the 2025 abstract says, the new construction performs more Toffoli gates and uses fewer magic state factories.",
          "So the saving is not free. It is a different point on a space–time trade-off, bought with cheaper magic states, denser storage of idle logical qubits and different arithmetic. The hardware assumptions, including a physical error of 0.1%, did not change."
        ),
        h3("Decoding is the classical half of the machine"),
        p("Every cycle, a distance-d surface-code patch produces d² − 1 check results. A classical decoder must turn the stream of check results into a best guess of which errors happened, and it must keep up on average or the backlog grows without limit."),
        example(
          "How much syndrome data a factoring machine produces",
          "Illustration: take the 6,189 logical qubits computed above from the Gidney–Ekerå formula, a distance-27 patch for each, and a 1 µs cycle.",
          "Each patch gives 27² − 1 = 728 check bits per cycle, which is 7.28 × 10⁸ bits per second.",
          "For 6,189 patches: 6,189 × 7.28 × 10⁸ = 4.5 × 10¹² bits per second, about 4.5 terabits per second, before counting magic state factories.",
          "For comparison, a distance-5 patch produces 24 check bits every cycle; at Google’s 1.1 µs cycle that is about 2.2 × 10⁷ bits per second, and the paper’s real-time decoder averaged 63 µs latency on it. These are scale illustrations computed from the stated assumptions, not the design of any real machine."
        ),
        p("Decoder quality matters as much as speed: the decoder gain of 1.2 in the Google example above came from software alone. See the magic states and decoders lesson, which works matching, union-find, belief propagation and backlog by hand."),
        callout("Errors the simple picture leaves out", "Leakage, where a qubit leaves its two computational levels, is handled on the Google chip by four dedicated leakage-removal qubits. Correlated bursts break the assumption of independent errors that the threshold theorem relies on. Measurement errors make a check report a fault that is not there, which is why syndromes are compared over many cycles and decoding is done in space and time together; the readout lesson covers where those measurement errors come from."),
      ],
    },
    {
      id: "platforms",
      heading: "Other codes and other platforms",
      blocks: [
        p("Codes whose checks touch only nearby qubits on a grid suit hardware with fixed couplings, like the square grid of the Google chip. Platforms where qubits can be rearranged can run other codes. Two opened sources show how different the programmes look."),
        p("Bluvstein and colleagues, in the abstract of their 2023 paper on a logical processor built from reconfigurable neutral-atom arrays, report using up to 280 physical qubits. They improved a two-qubit logic gate by raising the surface-code distance from 3 to 7, prepared colour-code qubits with break-even fidelity and operated 40 of them, and ran sampling circuits with up to 48 logical qubits in [[8, 3, 2]] code blocks, with 228 logical two-qubit gates and 48 logical CCZ gates. The abstract credits error detection in that encoding with beating physical-qubit fidelities on its benchmarks."),
        callout("Detection is not correction", "An [[8, 3, 2]] code has distance 2. It can detect one error but cannot correct it, since ⌊(2 − 1)/2⌋ = 0, so a detected error means the run is discarded. That makes the 48-logical-qubit result evidence that encoded qubits can be operated at scale with useful gains, not a demonstration of a fault-tolerant computation."),
        p("On the code side, the bivariate bicycle result from IBM shows another route: ask the hardware for richer connections than a grid (degree 6, laid out as two planar subgraphs, per the paper’s abstract) and cut the qubit count per logical qubit by about ten. The abstract reports that 12 logical qubits could be preserved for nearly one million syndrome cycles with 288 physical qubits at a physical error of 0.1%. That is a simulated memory result, not an experiment."),
        table(
          ["Approach", "What it needs from hardware", "What was reported", "Kind of evidence"],
          [
            ["Surface code on a square grid (Google, 2024)", "Local checks of weight 4, fast cycles", "Λ = 2.14 up to distance 7; logical qubit beyond break-even", "Experiment, memory"],
            ["Mixed codes on movable atoms (Bluvstein et al., 2023)", "Reconfigurable atom arrays", "Up to 48 logical qubits, 228 logical two-qubit gates, error detection", "Experiment, operations with detection"],
            ["Bivariate bicycle code (Bravyi et al., 2023)", "Degree-6 connections, some long-range", "12 logical qubits in 288 physical; 0.8% threshold", "Simulation, memory"],
          ],
          "Each row reports what the opened source states. The rows are different kinds of evidence and should not be read as a ranking."
        ),
      ],
    },
    {
      id: "reading-claims",
      heading: "How to read an error-correction claim",
      blocks: [
        p("Announcements in this field compress a lot into one headline number. The same handful of questions sorts most of them, and they follow directly from the ideas above."),
        ol(
          "Memory or computation? Keeping one logical qubit alive is a different achievement from running logical gates between several of them.",
          "Correction or detection? A distance-2 code, or post-selection that throws away flagged runs, removes errors by discarding data. Correction keeps every run.",
          "Did the error fall with distance? One logical qubit at one distance says nothing about scaling. Two or more distances and a stated Λ do.",
          "Break-even against what? Compare a logical lifetime with the best physical qubit on the same chip, not with the median or with an unspecified baseline.",
          "Real-time or offline decoding? A decoder that runs after the experiment can be more accurate than any decoder that could run inside a computation.",
          "Experiment or simulation? Thresholds and overheads for new codes usually come from simulations under a chosen noise model.",
          "What was left out? Leakage, correlated events, preparation and measurement errors and the cost of magic states can each change the picture."
        ),
        example(
          "Applying the checklist to two results",
          "Google, 2024: memory, yes; correction, yes; error falls with distance, yes (Λ = 2.14 across d = 3, 5, 7); break-even against the best physical qubit, yes (2.4 ×); decoding real-time at d = 5 but the best numbers offline; experiment; leakage handled with dedicated qubits; correlated bursts reported and unexplained.",
          "Bluvstein et al., 2023: operations on many logical qubits, yes; the 48-qubit circuits used error detection; a surface-code gate improved from d = 3 to d = 7; experiment. A full fault-tolerant algorithm, no.",
          "Both are real progress, and both stop short of a fault-tolerant computation. Neither headline is false; each answers some questions on the list and not others."
        ),
        callout("A quick numerical test", "When a claim gives logical errors at two distances, divide them. A ratio above 1 for the larger code means suppression; a ratio near 1 means the device is close to threshold. Google’s 3.03 × 10⁻³ at d = 5 and 1.43 × 10⁻³ at d = 7 give 2.12, which you can check with a phone calculator."),
      ],
    },
    {
      id: "mistakes",
      heading: "Common misunderstandings",
      blocks: [
        table(
          ["Misunderstanding", "Correction"],
          [
            ["Error correction copies the qubit several times", "Copying an unknown state is impossible. The state is spread by entanglement, and only parities are measured."],
            ["Measuring the syndrome collapses the encoded state", "The syndrome reveals where an error is, not the logical value, so the encoded superposition survives, as the widget above shows."],
            ["Continuous errors cannot be corrected exactly", "Measuring a syndrome projects a small rotation onto either no error or a discrete Pauli error, which is then undone."],
            ["More qubits always make a better logical qubit", "Only below threshold. Above it, each step up in code size makes the logical error worse."],
            ["The threshold is a single fixed number", "It depends on the code, the decoder and the noise model; estimates in the sources here range from about 10⁻⁶ to 0.8%."],
            ["Google’s 2024 result is a fault-tolerant quantum computer", "It is a below-threshold memory with Λ ≈ 2. It ran no logical gates."],
            ["A logical qubit costs about 1,000 physical qubits", "The cost depends on the code, the physical error rate and the target. The bivariate bicycle code uses 24 per logical qubit for a simulated memory; a distance-27 surface-code patch uses 1,457."],
          ]
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["A device has error 2 × 10⁻³ per operation. Roughly how many operations can a circuit have before its chance of running fault-free drops to 50%?", "ln 2 / p = 0.693 / 0.002 ≈ 347 operations. Halving the error rate only doubles this, which is why better hardware alone cannot reach billions of operations."],
          ["For the three-qubit bit-flip code with p = 0.05 per qubit, what is the logical failure probability, and how much better is it than one qubit?", "3p² − 2p³ = 0.0075 − 0.00025 = 0.00725. That is 0.05 / 0.00725 = 6.9 times better. At p = 0.01 the gain is 34 times, because the failure rate scales as p²."],
          ["In the widget, why do the keys 00111 and 00000 appear in equal numbers?", "Before the error the data are (|000⟩ + |111⟩)/√2. When the syndrome reads 00 the state is projected back to that code state, whose two branches have equal weight, so each is seen with probability 0.75 / 2 = 0.375. The parity check did not pick a branch."],
          ["If the widget used RX(0.2) instead of RX(π/3), how often would the syndrome report an error?", "sin²(0.2/2) = sin²(0.1) = 0.00997, about 1% of shots, roughly 10 of 1,024."],
          ["A code has d = 7. How many errors can it correct, and how many can it detect?", "It corrects ⌊(7 − 1)/2⌋ = 3 and detects up to 6."],
          ["How many physical qubits does a distance-9 surface-code patch use, including measure qubits? And how many check bits does it produce per cycle?", "2 × 81 − 1 = 161 qubits, and 81 − 1 = 80 check bits per cycle."],
          ["Twelve logical qubits are stored either in the [[144, 12, 12]] bivariate bicycle code (288 qubits with checks) or in twelve distance-11 surface-code patches. What is the ratio of qubit counts?", "12 × 241 = 2,892 for the surface code, against 288: a ratio of about 10.0."],
          ["Using the concatenation recursion with p_th = 1% and p = 0.2%, give the first three levels.", "p₁ = 10⁻² × 0.2² = 4 × 10⁻⁴; p₂ = 10⁻² × 0.04² = 1.6 × 10⁻⁵; p₃ = 10⁻² × (1.6 × 10⁻³)² = 2.56 × 10⁻⁸."],
          ["With ε₇ = 0.143% per cycle and Λ = 2.14, estimate the logical error per cycle at d = 11.", "Two steps of distance: divide by 2.14² = 4.58, giving 1.43 × 10⁻³ / 4.58 = 3.1 × 10⁻⁴. This is an extrapolation of an idealised law, not a measurement."],
          ["In the Google paper the offline neural-network decoder needed about 24 µs per cycle. How many times slower than the 1.1 µs cycle is that, and why does it matter?", "24 / 1.1 = 21.8, about 22 times too slow. A decoder that is slower than the cycle builds an ever-growing backlog, so it can only be used after the experiment, not inside a computation that must react to measurement results."],
          ["Why is a result that uses error detection on a distance-2 code weaker evidence for fault tolerance than one that uses correction?", "A distance-2 code can flag one error but cannot locate and fix it, so flagged runs are discarded. The discard rate grows with circuit size, so detection alone cannot run arbitrarily long computations; correction can, below threshold."],
          ["Aharonov and Ben-Or estimated a threshold near 10⁻⁶; Fowler and colleagues report 0.57% for the surface code. By what factor does the later figure relax the hardware requirement?", "0.0057 / 10⁻⁶ = 5,700. A device with 10⁻³ error is far above the first figure and below the second, which is why the higher threshold matters for real hardware."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/pdf/2408.13687", publisher: "Google Quantum AI and collaborators, arXiv:2408.13687 (2024)", note: "Opened 21 December 2026, abstract page and full text. Checked the 105- and 72-qubit processors and the square grid of transmons; 49 data, 48 measure and 4 leakage-removal qubits (101) at d = 7; 1.1 µs cycle; ε₃, ε₅, ε₇ = 6.50, 3.03, 1.43 × 10⁻³ (neural network) and 0.171% at d = 7 (ensembled matching); Λ = 2.14 ± 0.02 fitted over d = 3, 5, 7, and 2.04 ± 0.02; the relation Λ = ε_d/ε_(d+2) ≈ p_thr/p; logical lifetime 291 ± 6 µs against best physical 119 ± 13 µs and median 85 ± 7 µs; break-even 2.4 ± 0.3; real-time latency 63 ± 17 µs to 10⁶ cycles with ε₅ = 0.35% and Λ = 2.0, offline ε₅ = 0.269%; about 24 µs per cycle for the neural-network decoder; repetition-code Λ = 8.4, floor near 10⁻¹⁰, bursts about once an hour (3 × 10⁹ cycles); the statements that logical computation brings further challenges and the distance-27, 1,457-qubit projection." },
    { title: "Surface codes: Towards practical large-scale quantum computation", url: "https://arxiv.org/pdf/1208.0928", publisher: "A. G. Fowler, M. Mariantoni, J. M. Martinis, A. N. Cleland, arXiv:1208.0928; Phys. Rev. A 86, 032324 (2012)", note: "Opened 21 December 2026, abstract page and full text. Checked the abstract’s description of stabilizers on a two-dimensional array of physical qubits; in the full text, the simulated threshold of 0.57% per step under a model with idle, initialisation, measurement, Hadamard and CNOT errors, and that each Toffoli consumes seven distilled |A_L⟩ states." },
    { title: "Fault Tolerant Quantum Computation with Constant Error", url: "https://arxiv.org/abs/quant-ph/9611025", publisher: "D. Aharonov and M. Ben-Or, arXiv:quant-ph/9611025 (1996)", note: "Opened 21 December 2026, abstract page. Checked the claim of fault-tolerant computation for error below a constant threshold, extending Shor’s scheme that needed logarithmically small error, with polylogarithmic overhead, and the authors’ threshold estimate of about 10⁻⁶ for their codes." },
    { title: "Multiple Particle Interference and Quantum Error Correction", url: "https://arxiv.org/pdf/quant-ph/9601029", publisher: "A. Steane, arXiv:quant-ph/9601029; Proc. R. Soc. Lond. A (1996)", note: "Opened 21 December 2026, abstract page and full text. Checked the seven-qubit scheme built on the classical Hamming code (with its dual simplex code), the requirement of distance 3 in both bases to correct a general single error, and the credit to Shor (1995) for showing that nine qubits protect one qubit against single errors." },
    { title: "Stabilizer Codes and Quantum Error Correction", url: "https://arxiv.org/abs/quant-ph/9705052", publisher: "D. Gottesman, PhD thesis, Caltech, arXiv:quant-ph/9705052 (1997)", note: "Opened 21 December 2026, abstract page. Checked the description of stabilizer codes as a group-theoretic class of quantum codes that has been especially productive for constructing and understanding codes, and the topics listed: known codes, bounds and fault-tolerant computation." },
    { title: "Restrictions on Transversal Encoded Quantum Gate Sets", url: "https://arxiv.org/abs/0811.4262", publisher: "B. Eastin and E. Knill, arXiv:0811.4262", note: "Opened 21 December 2026, abstract page. Checked the statement that a code able to detect an arbitrary error on any single subsystem cannot have a universal, transversal encoded gate set." },
    { title: "High-threshold and low-overhead fault-tolerant quantum memory", url: "https://arxiv.org/pdf/2308.07915", publisher: "S. Bravyi, A. W. Cross, J. M. Gambetta, D. Maslov, P. Rall, T. J. Yoder, arXiv:2308.07915; Nature (2024)", note: "Opened 21 December 2026, abstract page and full text. Abstract: 0.8% threshold, degree-6 connectivity from two edge-disjoint planar subgraphs, 12 logical qubits for nearly one million cycles with 288 qubits at 0.1% error, and the surface-code comparison of nearly 3,000 qubits. Full text: the [[144, 12, 12]] parameters, the split into 144 data and 144 check qubits, two long-range edges per vertex, and the statement that the graph is not locally embeddable in a 2D grid." },
    { title: "Logical quantum processor based on reconfigurable atom arrays", url: "https://arxiv.org/abs/2312.03982", publisher: "D. Bluvstein et al., arXiv:2312.03982; Nature (2023)", note: "Opened 21 December 2026, abstract page. Checked up to 280 physical qubits; surface-code distance raised from 3 to 7 for a two-qubit gate; 40 colour-code qubits with break-even preparation; up to 48 logical qubits in [[8, 3, 2]] blocks with 228 logical two-qubit gates and 48 logical CCZ gates; gains attributed to error detection." },
    { title: "How to factor 2048 bit RSA integers in 8 hours using 20 million noisy qubits", url: "https://arxiv.org/abs/1905.09749", publisher: "C. Gidney and M. Ekerå, arXiv:1905.09749 (2019)", note: "Opened 21 December 2026, abstract page. Checked the title figures (8 hours, 20 million qubits), the assumptions (2D nearest-neighbour grid, 10⁻³ gate error, 1 µs cycle, 10 µs reaction time) and the abstract-circuit formulas 3n + 0.002 n lg n logical qubits and 0.3n³ + 0.0005 n³ lg n Toffoli gates, which I evaluated for n = 2048." },
    { title: "How to factor 2048 bit RSA integers with less than a million noisy qubits", url: "https://arxiv.org/abs/2505.15917", publisher: "C. Gidney, arXiv:2505.15917 (2025)", note: "Opened 21 December 2026, abstract page. Checked under one million noisy qubits in less than a week, the same assumptions as 2019 (0.1% gate error, square grid, 1 µs cycle, 10 µs reaction time), magic state cultivation and yoked surface codes among the savings, and the trade of more Toffoli gates and fewer factories for longer runtime." },
  ],
};
