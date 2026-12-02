import type { Lesson } from "../lessonTypes";
import { p, h3, ul, ol, math, example, callout, diagram, table, check } from "../lessonBuild";

export const qiskitQftLesson: Lesson = {
  slug: "qiskit-quantum-fourier-transform",
  level: 6,
  levelTitle: "Practitioner’s Corner",
  title: "The Quantum Fourier Transform in Qiskit",
  seoTitle: "The Quantum Fourier Transform in Qiskit: Build It from Hadamard and Controlled-Phase Gates, Check It Against the DFT, and See Period Finding",
  description:
    "Build the Quantum Fourier Transform in Qiskit from Hadamard, controlled-phase and swap gates, verify that it equals the discrete Fourier transform matrix, count its gates, and watch it turn a repeating pattern into sharp peaks, the idea inside Shor’s algorithm.",
  intro: [
    "The Quantum Fourier Transform, QFT for short, is the engine inside Shor’s factoring algorithm and quantum phase estimation. It does to a quantum state what the ordinary Fourier transform does to a signal: it reveals repeating patterns. Given a state whose amplitudes repeat with some period, the QFT turns it into a state whose probability is concentrated on a few sharp values related to that period.",
    "This lesson builds the QFT in Qiskit from ordinary gates, proves to yourself that the circuit really is the Fourier transform by comparing it with the standard matrix, counts how many gates it needs, and then shows the key behaviour with two small examples where a period of 4 and a period of 2 produce clean peaks.",
    "As in the other Qiskit lessons here, I could not run Qiskit in my environment. The code is written from documented behaviour, and every number comes from my own NumPy simulation of the same gates with Qiskit’s bit ordering (qubit 0 on the right of a result string). Run the code and compare.",
  ],
  youWillLearn: [
    "What the discrete Fourier transform is and why the quantum version is a circuit.",
    "How to build the QFT from Hadamard, controlled-phase and swap gates.",
    "How to check the circuit against the Fourier matrix.",
    "How many gates the circuit needs for n qubits.",
    "How a periodic state is turned into sharp peaks, with exact probabilities.",
    "Why the QFT alone does not speed up Fourier analysis of ordinary data.",
  ],
  prerequisites: [
    { slug: "your-first-qiskit-circuit", title: "Your First Qiskit Circuit" },
    { slug: "shors-algorithm", title: "Shor’s Algorithm" },
  ],
  next: [
    { slug: "qiskit-grovers-algorithm", title: "Grover’s Algorithm in Qiskit" },
    { slug: "qiskit-deutsch-jozsa-bernstein-vazirani", title: "Deutsch–Jozsa and Bernstein–Vazirani in Qiskit" },
    { slug: "quantum-algorithm-design-patterns", title: "Quantum Algorithm Design Patterns" },
  ],
  checkedOn: "December 2, 2026",
  refsNote:
    "I opened IBM’s Sampler guide for the pattern of building a circuit, running a Sampler and reading a named classical register. I could not run Qiskit here, so none of the code was executed. Qiskit also ships a ready-made QFT, but I did not check its current name or whether your version marks it as deprecated, so this lesson builds the circuit from basic gates. Every printed number comes from my own NumPy simulation of the same gates using Qiskit’s bit ordering, including the check that the circuit’s matrix equals the discrete Fourier transform matrix. The QFT’s definition and gate structure are standard textbook material that I verified by that simulation.",
  sections: [
    {
      id: "dft",
      heading: "The Fourier transform, in two minutes",
      blocks: [
        p("The discrete Fourier transform takes a list of N numbers and re-expresses it as a sum of waves. The output entry k says how much of the wave with k cycles over the list is present. A list that repeats every 4 entries, with N = 8, has strong content at the waves that fit a whole number of times into each repeat, and almost none elsewhere."),
        p("The quantum version acts on the amplitudes of a state. With n qubits there are N = 2ⁿ amplitudes, and the QFT maps the basis state |j⟩ to a superposition of all basis states, each with a phase that depends on j and k."),
        math([
          "QFT |j⟩  =  (1/√N) Σₖ  e^(2πi·jk/N) |k⟩        (sum over k = 0 … N−1, N = 2ⁿ)",
          "matrix entry:  F[k, j] = e^(2πi·jk/N) / √N",
        ], "The Quantum Fourier Transform. Every output state has the same size 1/√N; only the phases carry the information."),
        example(
          "The QFT of |5⟩ with three qubits",
          "N = 8 and j = 5. Every amplitude has magnitude 1/√8 = 0.3536.",
          "The phase of output k is e^(2πi·5k/8), which is a fraction 5k/8 of a full turn (taken modulo 1).",
          "k = 0: 0 turns. k = 1: 5/8 = 0.625, which is −0.375 turns. k = 2: 10/8 = 1.25, which is 0.25 turns. k = 3: 15/8 = 1.875, which is −0.125 turns.",
          "My simulation of the circuit below gave exactly these phases for k = 0 to 7: 0, −0.375, 0.25, −0.125, 0.5, 0.125, −0.25, 0.375 turns."
        ),
        p("Notice that a single input basis state gives equal probability 1/8 to every output. The QFT of a basis state looks flat if you only measure it. The information is in the phases, and it becomes visible when several inputs interfere, which is what happens for periodic states below."),
      ],
    },
    {
      id: "build",
      heading: "Building the circuit",
      blocks: [
        p("The QFT circuit has a regular shape. For each qubit, from the top qubit down, apply a Hadamard, then apply controlled-phase gates from every lower qubit with smaller and smaller angles. At the end, swap qubits to reverse their order."),
        math([
          "import math",
          "from qiskit import QuantumCircuit",
          "",
          "def qft(n):",
          "    qc = QuantumCircuit(n)",
          "    for j in reversed(range(n)):",
          "        qc.h(j)",
          "        for k in reversed(range(j)):",
          "            qc.cp(math.pi / 2 ** (j - k), k, j)    # controlled phase, angle pi / 2^(j-k)",
          "    for i in range(n // 2):",
          "        qc.swap(i, n - 1 - i)                       # reverse the qubit order",
          "    return qc",
          "",
          "print(qft(3).draw())",
        ], "A QFT built from basic gates. Not run in Qiskit here."),
        p("The controlled-phase gate cp(angle, control, target) multiplies the state by e^(i·angle) only when both qubits are 1. The angles π/2, π/4, π/8 and so on are the source of the Fourier phases: each qubit’s Hadamard puts the state into a superposition, and the controlled phases rotate it by an amount that depends on the lower qubits."),
        callout("Why the swaps", "Without the swaps the circuit gives the right transform but with the output qubits in reverse order. The swaps put them back. If you plan to measure and are happy to reverse the string yourself, you can skip them, which saves gates."),
        h3("Checking it against the textbook matrix"),
        p("The strongest test is to compute the matrix of the circuit and compare it with the Fourier matrix. In Qiskit you can get a circuit’s matrix from the Operator class in qiskit.quantum_info."),
        math([
          "import numpy as np",
          "from qiskit.quantum_info import Operator",
          "",
          "n = 3",
          "N = 2 ** n",
          "U = Operator(qft(n)).data",
          "F = np.array([[np.exp(2j * np.pi * j * k / N) for k in range(N)] for j in range(N)]) / np.sqrt(N)",
          "print(np.allclose(U, F))       # expected: True",
        ], "Comparing the circuit with the discrete Fourier matrix. Not run in Qiskit here; my own simulation of the same gates gave True for n = 3."),
        p("In my simulation the circuit matrix and the Fourier matrix agreed to numerical precision for n = 3, using Qiskit’s convention that the basis state’s integer index is read with qubit 0 as the least significant bit. If you get False on your machine, the likeliest cause is a bit-order difference, so test with n = 2 first and compare the entries by hand."),
      ],
    },
    {
      id: "count",
      heading: "How many gates does it need?",
      blocks: [
        p("The circuit has n Hadamards, n(n − 1)/2 controlled-phase gates (each qubit j has j of them), and ⌊n/2⌋ swaps. Counting is easy and shows how the cost grows."),
        table(
          ["Qubits n", "Hadamards", "Controlled-phase", "Swaps", "Total gates", "Size of the matrix it applies (2ⁿ × 2ⁿ)"],
          [
            ["3", "3", "3", "1", "7", "8 × 8"],
            ["4", "4", "6", "2", "12", "16 × 16"],
            ["5", "5", "10", "2", "17", "32 × 32"],
            ["8", "8", "28", "4", "40", "256 × 256"],
            ["10", "10", "45", "5", "60", "1,024 × 1,024"],
          ],
          "Counted from the circuit definition above; the totals match my gate count from the simulation code. Rows for n = 4, 5, 8 and 10 use the same formula."),
        p("Sixty gates for a transform on a 1,024-dimensional space looks like a bargain. The classical fast Fourier transform on N = 1,024 numbers takes on the order of N log₂ N ≈ 10,240 operations. That comparison is exactly the point people make, and it is also where the claim becomes misleading, as the next section explains."),
        callout("An important caveat", "The 60 gates act on a quantum state of 1,024 amplitudes. You cannot read those amplitudes out directly, and loading an arbitrary list of 1,024 numbers into a state costs far more than 60 gates. So the QFT does not speed up taking the Fourier transform of an ordinary list of data. It is useful inside an algorithm where the input state is prepared cheaply and only a few measurement results are needed."),
        p("Also, the later controlled-phase gates use very small angles (π/2⁹ for n = 10), which real hardware cannot set precisely. Practical implementations sometimes drop the smallest rotations, giving an approximate QFT. I mention this from the general literature and did not check a source in this session."),
      ],
    },
    {
      id: "period",
      heading: "What the QFT is for: seeing a period",
      blocks: [
        p("Take three qubits and prepare a state that is an equal superposition of positions 0 and 4: (|000⟩ + |100⟩)/√2. That is a pattern that repeats with period 4 in a list of 8. In Qiskit you prepare it with one Hadamard, on qubit 2, because qubit 2 is the one that changes the integer by 4."),
        math([
          "from qiskit import QuantumCircuit",
          "from qiskit.primitives import StatevectorSampler",
          "",
          "qc = QuantumCircuit(3)",
          "qc.h(2)                    # state (|000> + |100>)/sqrt(2): positions 0 and 4",
          "qc.compose(qft(3), inplace=True)",
          "qc.measure_all()",
          "counts = StatevectorSampler().run([(qc, None, 4096)]).result()[0].data.meas.get_counts()",
          "print(counts)",
        ], "A period-4 state through the QFT. Not run in Qiskit here."),
        p("My simulation gave exactly equal probability, 0.25, on the four outcomes 000, 010, 100 and 110 (the values 0, 2, 4 and 6), and zero on the other four. A run of 4,096 shots should therefore show about 1,024 in each of those four, with random spread of about 28 per outcome."),
        table(
          ["Input state (positions)", "Period r", "Outcomes with probability > 0", "Probability of each", "Peaks sit at multiples of N/r"],
          [
            ["0, 4", "4", "0, 2, 4, 6", "0.25", "8/4 = 2"],
            ["0, 2, 4, 6", "2", "0, 4", "0.5", "8/2 = 4"],
            ["1, 5, 9, 13 (four qubits)", "4", "0, 4, 8, 12", "0.25", "16/4 = 4"],
          ],
          "From my simulation. The third row starts at position 1 rather than 0, yet the peaks are at the same places, showing that a shift in the pattern changes only phases, not these probabilities."),
        p("This is the whole use of the QFT in Shor’s algorithm. If a quantum state repeats with an unknown period r in a space of size N, applying the QFT and measuring gives an outcome near a multiple of N/r. A few repeats of the measurement, plus some number theory (continued fractions), recover r. And finding the period of a function related to the number being factored is what lets Shor’s algorithm find factors."),
        example(
          "Reading a period off the output",
          "Suppose you measure the period-4 example and get 6, 2, 4 and 0 on different runs, with N = 8.",
          "The outcomes are multiples of 2, so N/r = 2 and r = 8/2 = 4.",
          "A single measurement of 6 is ambiguous (it fits several r), but the pair of results gives the common spacing, and the spacing gives the period."
        ),
        callout("What the QFT does not do alone", "It does not find the period for you. It converts a hidden period in the amplitudes into a visible pattern of likely measurement results. Preparing the periodic state in the first place is the hard part of Shor’s algorithm, and it needs a modular-exponentiation circuit that costs far more gates than the QFT itself."),
      ],
    },
    {
      id: "phase",
      heading: "The inverse QFT and phase estimation in miniature",
      blocks: [
        p("Running the QFT backwards (the inverse QFT) does the opposite job: it turns a state whose amplitudes carry a hidden phase into a sharp peak at the number that encodes that phase. This is the last step of quantum phase estimation, and it is where a quantum computer learns the value of a phase."),
        p("Here is the smallest version. We build a register of n qubits in the state whose k-th amplitude is e^(2πiφk)/√N, for a chosen phase φ, then apply the inverse QFT and measure. In Qiskit the inverse of a circuit is available as the inverse method."),
        math([
          "import math",
          "from qiskit import QuantumCircuit",
          "",
          "def phase_demo(phi, n):",
          "    qc = QuantumCircuit(n)",
          "    qc.h(range(n))",
          "    for i in range(n):",
          "        qc.p(2 * math.pi * phi * 2 ** i, i)    # qubit i carries weight 2^i",
          "    qc.compose(qft(n).inverse(), inplace=True)",
          "    qc.measure_all()",
          "    return qc",
        ], "Phase estimation in miniature. Not run in Qiskit here. The p method applies a phase gate. In real phase estimation the phases come from controlled operations on an eigenstate; here we write them in directly to see the readout."),
        table(
          ["Phase φ", "Result (3 qubits)", "P(result)", "Reading"],
          [
            ["0.25", "010", "1.0000", "010 is 2, and 2/8 = 0.25: exact"],
            ["0.125", "001", "1.0000", "1/8 = 0.125: exact"],
            ["0.375", "011", "1.0000", "3/8 = 0.375: exact"],
            ["1/3 (0.3333)", "011 (most likely)", "0.6878", "3/8 = 0.375, nearest of the eight values"],
            ["0.3", "010 (most likely)", "0.5775", "2/8 = 0.25 is nearest below; 3/8 comes next with 0.2593"],
          ],
          "From my simulation. When φ is a multiple of 1/8 the answer is exact. Otherwise the probability is spread, with the nearest values most likely."),
        p("When the phase is not a multiple of 1/N, the answer is blurred. For φ = 1/3 the three-qubit probabilities are about 0.016, 0.032, 0.175, 0.688, 0.047, 0.019, 0.013 and 0.012 for the results 0 to 7: a clear peak at 3 (so 3/8 = 0.375) but with a long tail. Adding qubits sharpens the estimate."),
        table(
          ["Qubits n", "Most likely result ÷ 2ⁿ", "P(most likely result)"],
          [
            ["3", "0.3750", "0.6878"],
            ["4", "0.3125", "0.6849"],
            ["5", "0.3438", "0.6842"],
            ["6", "0.3281", "0.6840"],
          ],
          "For φ = 1/3, true value 0.3333. The estimate gets closer as qubits are added, while the probability of landing on the single best value stays near 0.68."),
        callout("Why this matters for Shor’s algorithm", "In Shor’s algorithm the phase being estimated encodes the period of a function. More counting qubits give a finer estimate, and the number theory that follows turns the estimate into the period. The probability of about 0.68 for the best single value is not a flaw: the neighbouring values also point to the right fraction, and the classical post-processing can use them."),
      ],
    },
    {
      id: "approx",
      heading: "The approximate QFT: dropping the tiny rotations",
      blocks: [
        p("The smallest controlled-phase gates are the hardest to apply accurately, and for large n they barely change the result. An approximate QFT keeps only controlled phases between qubits no more than d places apart and drops the rest. I tested this on eight qubits, comparing the approximate circuit with the full one on 20 random states, and report the average overlap (fidelity)."),
        table(
          ["Largest gap kept (d)", "Controlled-phase gates kept (out of 28)", "Average fidelity with the full QFT", "Worst of the 20"],
          [
            ["1", "7", "0.2073", "0.1561"],
            ["2", "13", "0.7241", "0.6839"],
            ["3", "18", "0.9421", "0.9305"],
            ["4", "22", "0.9902", "0.9877"],
            ["5", "25", "0.9987", "0.9983"],
            ["7 (all)", "28", "1.0000", "1.0000"],
          ],
          "From my simulation with a fixed random seed. Fidelity is |⟨full|approx⟩|² for the same input. Random states are a rough test; an algorithm may be more or less sensitive than this average suggests."),
        p("The pattern is clear: dropping the smallest angles costs little. Keeping gaps up to 4 retains 22 of 28 phase gates and an average fidelity near 0.99. Keeping only nearest neighbours loses almost everything. This is the idea behind approximate QFTs used to save gates on real machines, and the trade-off is yours to choose by testing."),
      ],
    },
    {
      id: "pitfalls",
      heading: "Common mistakes",
      blocks: [
        ul(
          "Mixing up the bit order. In Qiskit qubit 0 is the least significant bit and the rightmost character of a result string. To prepare position 4 you set qubit 2, not qubit 0.",
          "Dropping the swaps and then reading the output as if they were there. The probabilities come out in a reversed pattern.",
          "Expecting a speed-up for ordinary data. Loading data and reading all outputs cost more than the circuit.",
          "Using the wrong sign of the angle and building the inverse transform instead. The inverse QFT uses angles with the opposite sign, and it is what phase estimation actually applies.",
          "Using a built-in QFT helper from an old tutorial. Names and classes for these helpers have changed between versions; build from gates if in doubt, or check your version’s documentation.",
          "Expecting exact peaks on hardware. Small-angle gates and noise blur them."
        ),
      ],
    },
    {
      id: "faq",
      heading: "Questions people ask",
      blocks: [
        h3("Is the QFT faster than the classical FFT?"),
        p("The circuit uses about n²/2 gates for n qubits, which is far fewer than the roughly N log N operations of the classical transform on N = 2ⁿ numbers. But the two do different jobs: the QFT transforms a quantum state you cannot read out in full, so it does not give a general speed-up for Fourier analysis of data."),
        h3("Where is the QFT used?"),
        p("In Shor’s algorithm and in quantum phase estimation, among others. It is the step that converts a hidden period or phase into a measurable one."),
        h3("Why are the angles so small for large n?"),
        p("The angle π/2^m halves each time the gap between qubits grows. The tiny angles encode fine detail of the transform and are the hardest for real devices to apply accurately."),
        h3("What is the inverse QFT?"),
        p("It is the circuit run in reverse with the signs of the angles flipped. It undoes the QFT, and it is the version used at the end of phase estimation."),
        h3("Do I need to build this myself, or use Qiskit’s version?"),
        p("Qiskit provides its own QFT component, but I did not check its current name or deprecation status, so I built it from gates. Building it once is a good way to understand it."),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["How many gates (Hadamards, controlled-phase and swaps) does a 6-qubit QFT circuit have?", "6 + 15 + 3 = 24."],
          ["What is the magnitude of each amplitude after the QFT of a basis state on 4 qubits?", "1/√16 = 0.25, so each outcome has probability 1/16 = 0.0625."],
          ["Which qubit do you apply a Hadamard to in order to prepare positions 0 and 2 on three qubits?", "Qubit 1, because position 2 is 010 in binary and qubit 1 is the middle bit."],
          ["After the QFT, a period-2 state on N = 8 gives outcomes 0 and 4. What is the period from N/r?", "N/r = 4, so r = 2."],
          ["Why does shifting a periodic pattern (starting at position 1 instead of 0) not move the peaks?", "A shift multiplies the output amplitudes by phases, which does not change their magnitudes, so probabilities stay put."],
          ["What is the smallest controlled-phase angle in a 10-qubit QFT?", "π/2⁹ = π/512, about 0.00614 radians."],
          ["Why is the QFT alone not a way to speed up analysing an audio file?", "Getting the audio into a quantum state and reading out all the amplitudes costs more than the circuit saves."],
        ),
      ],
    },
  ],
  refs: [
    { title: "Get started with Sampler", url: "https://quantum.cloud.ibm.com/docs/en/guides/get-started-with-sampler.md", publisher: "IBM Quantum documentation", note: "Opened. Pattern of building a circuit, running a Sampler and reading results from a named classical register. It does not cover QFT; the QFT circuit, its gate counts and all printed values come from my own simulation." },
    { title: "IBM Quantum documentation", url: "https://quantum.cloud.ibm.com/docs", publisher: "IBM", note: "Opened. Overview of Qiskit guides, tutorials and API references." },
  ],
};
