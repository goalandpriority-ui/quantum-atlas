import type { Lesson } from "../lessonTypes";
import { p, ul, ol, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";
import { C } from "../circuits";

export const firstQiskitLesson: Lesson = {
  slug: "your-first-qiskit-circuit",
  level: 6,
  levelTitle: "Practitioner's Corner",
  title: "Your First Qiskit Circuit",
  seoTitle: "Your First Qiskit Circuit: Build, Run and Read a Bell State (Qiskit 2.6, run and checked)",
  description:
    "A first Qiskit program, run line by line with Qiskit 2.6.3: build a Bell circuit, inspect it, sample it with StatevectorSampler, read the counts in Qiskit’s bit order, get exact expectation values with StatevectorEstimator, sweep a parameter, fix seeds, and recognise the old tutorial code that no longer imports. Every output quoted is from a real run.",
  intro: [
    "This lesson takes one small program, a two-qubit circuit that makes an entangled Bell state, and runs it every way a beginner meets in Qiskit: drawn as text, sampled with a primitive, inspected as an exact state, turned into a matrix, measured for expectation values and swept over an angle.",
    "Every listing here was run on 22 December 2026 with Python 3.13.18, Qiskit 2.6.3, Qiskit Aer 0.18.4 and NumPy 2.5.3, on a Linux machine with no cloud account. Where output is random, the seed is fixed and stated, so you can reproduce the exact counts. Where the lesson says what Qiskit is supposed to do, it points to the IBM Quantum documentation page that says so. Every probability, spread and test statistic was also checked separately in NumPy.",
    "You need the quantum gates and entanglement lessons first and enough Python to read a short script. Later Level 6 lessons go deeper on the pieces introduced here: the primitives, the transpiler, testing and real hardware. This lesson is the first working program they all build on.",
  ],
  youWillLearn: [
    "How to install Qiskit in a virtual environment and confirm the version you are running.",
    "How to build a circuit, print it, and read its size, depth and instruction list.",
    "How to run it with StatevectorSampler, what a PUB is, and where the counts live in the result.",
    "How Qiskit orders bits in printed keys and in Pauli labels, and a one-line test that settles it.",
    "How to get exact expectation values with StatevectorEstimator, and what its precision setting does.",
    "How to make sampled results reproducible with seeds, and the trap an integer seed sets in a sweep.",
    "How to judge whether counts agree with theory, using the binomial spread and a chi-square check.",
    "Which older Qiskit imports fail in 2.x, confirmed by running them, and what replaces each.",
  ],
  prerequisites: [
    { slug: "quantum-gates", title: "Quantum Gates" },
    { slug: "entanglement", title: "Entanglement" },
    { slug: "what-is-a-qubit", title: "What Is a Qubit?" },
  ],
  next: [
    { slug: "sampler-and-estimator-primitives", title: "Sampler and Estimator Primitives" },
    { slug: "the-qiskit-transpiler", title: "The Qiskit Transpiler" },
    { slug: "testing-quantum-code", title: "Testing Quantum Code" },
    { slug: "reading-a-quantum-circuit-diagram", title: "Reading a Quantum Circuit Diagram" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "The explanations, worked examples and numbers in this lesson were written and computed for this site: probabilities, spreads, chi-square values and matrices were checked in NumPy 2.5.3, and every code listing was run on 22 December 2026 with Python 3.13.18, Qiskit 2.6.3, Qiskit Aer 0.18.4 and NumPy 2.5.3, with the outputs quoted exactly as printed (except the install commands, which are labelled). The circuit widgets are QuantumAtlas simulations. Each reference below was opened on 22 December 2026, and its note says what was checked on that page. Documentation and figures describe the software as it stood at the date of each source; package behaviour can change in later releases.",
  sections: [
    {
      id: "goal",
      heading: "What we will build",
      blocks: [
        p("The program has four parts: describe a circuit, run it many times, collect how often each result appears, and compare with what theory predicts. The circuit is the Bell-state circuit from the entanglement lesson. A Hadamard gate on qubit 0 puts it into an equal superposition, and a CNOT gate with qubit 0 as control and qubit 1 as target then entangles the pair. The final state is (|00⟩ + |11⟩)/√2."),
        p("Measured in the computational basis, the two qubits always agree. About half the shots give 00 and half give 11, and 01 and 10 never occur on a noiseless simulator. That is a sharp, checkable prediction, which is why it makes a good first program: one wrong gate, one swapped index or one forgotten measurement shows up immediately."),
        diagram("circuit-anatomy", "Anatomy of a circuit diagram: horizontal wires are qubits, boxes are gates, a dot joined to ⊕ is a controlled gate (control • target), the meter symbol is a measurement, and the classical wire c stores results. Time runs left to right."),
        C.bell,
        callout("Why start here", "The 50/50 split tests the superposition made by the Hadamard, and the perfect agreement tests the correlation made by the CNOT."),
      ],
    },
    {
      id: "setup",
      heading: "Setting up a clean environment",
      blocks: [
        p("Qiskit is a Python package. Its developers describe it, in the 2024 paper by Javadi-Abhari and colleagues, as a software development kit for quantum information science; the installation guide and API reference are published on IBM Quantum’s documentation site. The install guide recommends a virtual environment per project, stored in a folder called .venv, so that Qiskit’s dependencies do not collide with other work."),
        math([
          "python3 -m venv .venv",
          "source .venv/bin/activate      # macOS or Linux",
          "pip install qiskit",
          "pip list                       # see what landed in the environment",
          "python -c 'import qiskit; print(qiskit.__version__)'",
        ], "Commands from IBM’s install guide, plus a version print. Not run as written here, because the environment for this lesson was already set up; printing qiskit.__version__ in that environment on 22 December 2026 gave 2.6.3."),
        p("On Windows Command Prompt you run the activate script in the .venv folder’s Scripts subfolder instead, as the install guide shows. The guide sends you to Qiskit’s PyPI page for supported Python versions and suggests updating with pip install -U qiskit after reading the release notes."),
        p("Two more packages appear in almost every tutorial. Qiskit Aer is a separate, faster simulator: IBM’s Qiskit 1.0 migration page installs it with pip install qiskit-aer and imports it from the qiskit_aer namespace, which it calls a drop-in replacement for the old qiskit.Aer. The qiskit-ibm-runtime package is used in the hardware lessons. Neither is needed for the core of this lesson, because qiskit itself contains exact statevector simulators that handle small circuits."),
        table(
          ["Package", "Version in this lesson’s runs", "Used for here"],
          [
            ["Python", "3.13.18", "Everything"],
            ["qiskit", "2.6.3", "Circuits, StatevectorSampler, StatevectorEstimator, Statevector, Operator"],
            ["qiskit-aer", "0.18.4", "One comparison run with AerSimulator"],
            ["qiskit-ibm-runtime", "0.53.0", "Not used here; see the hardware lessons"],
            ["numpy", "2.5.3", "Parameter arrays and seeds"],
          ],
          "The exact versions behind every output in this lesson. Record yours the same way: many surprises in a first program are version surprises."
        ),
        callout("Version warning", "The Qiskit 1.0 migration page lists qiskit.execute, qiskit.Aer, qiskit.BasicAer and the qiskit.tools module as unavailable in 1.0. The 2.0 release notes list the removal of the V1 primitives, the BackendV1 model, the BackendV1-based fake backends, c_if and Qiskit Pulse, and they record that 2.0 dropped support for Linux i686 and 32-bit Windows. A tutorial written before those releases will often fail at its first import; the section on old code below shows exactly which lines fail."),
      ],
    },
    {
      id: "build",
      heading: "Step 1: build the circuit and look at it",
      blocks: [
        p("A circuit is an object of the class QuantumCircuit. You give it a number of qubits, then call one method per gate, in the order the gates should act. IBM’s guide on constructing circuits describes a circuit as a collection of qubits plus a list of instructions acting on them, and that is literally how the object stores it."),
        math([
          "from qiskit import QuantumCircuit",
          "",
          "qc = QuantumCircuit(2)   # two qubits, both start in |0>",
          "qc.h(0)                  # Hadamard on qubit 0",
          "qc.cx(0, 1)              # CNOT: control 0, target 1",
          "qc.measure_all()         # barrier + measure every qubit",
          "print(qc.draw())",
          "print(qc.size(), qc.depth(), dict(qc.count_ops()))",
        ], "Run on 22 December 2026 with Qiskit 2.6.3."),
        math([
          "        ┌───┐      ░ ┌─┐   ",
          "   q_0: ┤ H ├──■───░─┤M├───",
          "        └───┘┌─┴─┐ ░ └╥┘┌─┐",
          "   q_1: ─────┤ X ├─░──╫─┤M├",
          "             └───┘ ░  ║ └╥┘",
          "meas: 2/══════════════╩══╩═",
          "                      0  1 ",
          "4 3 {'measure': 2, 'h': 1, 'cx': 1, 'barrier': 1}",
        ], "The printed output of the listing above, exactly as it appeared."),
        p("Line by line:"),
        ul(
          "QuantumCircuit(2) makes two qubits, numbered 0 and 1, each starting in |0⟩. The construct-circuits guide notes that the qubits attribute lists them from least significant (q₀) to most significant.",
          "qc.h(0) appends a Hadamard on qubit 0. Indices start at zero.",
          "qc.cx(0, 1) appends a CNOT. IBM’s bit-ordering page states that controlled gates usually take (control, target), so qubit 0 controls and qubit 1 is flipped when qubit 0 is 1.",
          "qc.measure_all() adds a classical register, measures every qubit into it in order, and, as the construct-circuits guide says, puts a barrier (the dotted ░ column) before the measurements. The new register is named meas, which is the name we read results from later.",
          "qc.draw() prints the text picture. The double line at the bottom is the two-bit register meas, and the small 0 and 1 under it show which classical bit each measurement writes."
        ),
        p("The last printed line holds three numbers worth knowing. size() counted 4 operations: H, CX and two measurements. The barrier appears in count_ops() but was not counted by size() in this run. depth() was 3: the H, then the CX, then the two measurements side by side in one layer. The construct-circuits guide explains depth as the number of layers of gates that can run in parallel, a rough proxy for running time, which is why it matters once circuits meet real hardware."),
        example(
          "What the circuit does to the state, by hand",
          "Start with |00⟩. Write states as |q1 q0⟩, qubit 0 on the right, because that is how Qiskit prints them.",
          "After H on qubit 0: qubit 0 is (|0⟩ + |1⟩)/√2 and qubit 1 is still |0⟩, so the state is (|00⟩ + |01⟩)/√2.",
          "The CNOT flips qubit 1 only in the term where qubit 0 is 1: |01⟩ becomes |11⟩. The state is (|00⟩ + |11⟩)/√2.",
          "Prediction: '00' and '11' with probability 1/2 each, nothing else. The NumPy check and the Statevector run below both give amplitudes 0.7071 on |00⟩ and |11⟩ and 0 elsewhere."
        ),
        p("Nothing has run yet; the circuit is only a description. qc.data lists its instructions in order. Here it printed h on [0], cx on [0, 1], barrier on [0, 1], then measure on [0] and measure on [1]. Looking at qc.data is the quickest way to confirm that each gate landed on the qubit you meant."),
      ],
    },
    {
      id: "run",
      heading: "Step 2: run it with the Sampler",
      blocks: [
        p("Qiskit runs circuits through primitives. The Sampler returns measured bitstrings; the Estimator returns expectation values. The versions that ship with qiskit itself are StatevectorSampler and StatevectorEstimator, which compute the exact quantum state on your machine and then sample from it or, for the Estimator, read off the exact average."),
        math([
          "from qiskit.primitives import StatevectorSampler",
          "",
          "sampler = StatevectorSampler(seed=2026)",
          "job = sampler.run([(qc, None, 1024)])   # one PUB: (circuit, values, shots)",
          "result = job.result()",
          "counts = result[0].data.meas.get_counts()",
          "print(counts)",
          "# printed: {'00': 474, '11': 550}",
        ], "Run on 22 December 2026 with Qiskit 2.6.3, seed 2026. Running it again with the same seed printed the same counts."),
        p("The argument to run is a list of PUBs. IBM’s primitive input and output page expands the name as primitive unified bloc and calls it the fundamental unit of work. A Sampler PUB holds up to three things: the circuit (which must contain measurements), parameter values (needed only if the circuit has unbound parameters, so None here), and an optional shot count. The result is a PrimitiveResult with one entry per PUB. Each entry has a data attribute holding one BitArray per classical register, so result[0].data.meas is our register, and get_counts() turns it into a dictionary from bitstrings to counts."),
        p("The StatevectorSampler API page gives the constructor as StatevectorSampler(*, default_shots=1024, seed=None). If a PUB gives no shot count, 1,024 is used; in a check run, sampler.run([qc]) with seed 7 returned 1,024 shots, 517 of '00' and 507 of '11'. The same page warns that because the class uses full statevector simulation it is incompatible with mid-circuit measurements, so keep measurements at the end for now. PUB shapes, broadcasting and the precision options are the subject of the Sampler and Estimator Primitives lesson; here we need only the one-PUB form."),
        example(
          "Is 474 against 550 a problem?",
          "Expected count for '00': 512. The spread of a fair binomial count at N = 1,024 is √(1,024 × 0.5 × 0.5) = 16.",
          "474 is 38 below 512, which is 38/16 = 2.4 spreads. That is unusual but not alarming: about 1.8% of correct runs land that far out, as the chi-square section below computes.",
          "The decisive facts are elsewhere: the two keys sum to 1,024, and neither '01' nor '10' appears at all. A missing CNOT or a reversed index would put counts there.",
          "Other seeds gave 518/506 (seed 1), 512/512 (seed 2), 515/509 (seed 3), 486/538 (seed 4) and 535/489 (seed 5) for '00' and '11'. Your own unseeded runs will scatter in the same way."
        ),
        p("The individual shots are there too: get_bitstrings() returned them in order, and the first eight for seed 2026 were 00, 11, 00, 00, 00, 11, 11, 00. A random-looking sequence with perfect agreement inside every shot is what an entangled pair should produce."),
      ],
    },
    {
      id: "shots",
      heading: "Shots, spread and how many you need",
      blocks: [
        p("A shot is one run of the circuit ending in one measurement of every qubit. For an outcome with true probability p, the count in N shots has standard deviation √(N p (1 − p)), and the measured fraction has standard deviation √(p (1 − p)/N). For p = 1/2 these are √N/2 and 0.5/√N. The table gives exact binomial numbers for a fair outcome."),
        table(
          ["Shots N", "Spread of count", "Spread of fraction", "Chance the fraction is within 0.5 ± 0.02"],
          [
            ["100", "5.0", "0.050", "0.38"],
            ["1,024", "16.0", "0.0156", "0.80"],
            ["4,096", "32.0", "0.0078", "0.99"],
            ["10,000", "50.0", "0.0050", "0.9999"],
          ],
          "Exact binomial values for p = 1/2, computed in NumPy. The last column sums the binomial probabilities of every count whose fraction lies within two percentage points of 0.5."
        ),
        p("Two rules follow. The error falls as 1/√N, so halving it costs four times the shots. And a 1,024-shot run of a fair outcome lands within two points of 50% only 80% of the time, so 540 out of 1,024 (52.7%) is no evidence of a bug. To separate a true 50% from a true 55% by three spreads you need 3 × 0.5/√N ≤ 0.05, so N ≥ 900. The Sampler and Estimator Primitives lesson measures this 1/√N law directly over many runs, so it is only summarised here."),
      ],
    },
    {
      id: "seeds",
      heading: "Reproducible runs: seeds, and one trap",
      blocks: [
        p("Sampled counts change every run unless you fix the random number generator. Both StatevectorSampler and StatevectorEstimator take a seed argument; their API pages say that with None a randomly seeded default generator is used. Fixing the seed is what makes the counts in this lesson reproducible, and it is what makes an automated test of a quantum program stable."),
        p("There is one trap, and a parameter sweep is where you meet it. When the seed is a plain integer, each point of a sweep appears to restart the same random stream. I ran a one-qubit RY circuit with the same angle, π/2, three times in a single PUB."),
        math([
          "vals = np.array([np.pi/2, np.pi/2, np.pi/2]).reshape(-1, 1)",
          "StatevectorSampler(seed=5)    -> 535/489, 535/489, 535/489   ('0'/'1')",
          "StatevectorSampler(seed=42)   -> 515/509, 515/509, 515/509",
          "StatevectorSampler(seed=np.random.default_rng(42))",
          "                              -> 515/509, 520/504, 516/508",
        ], "Run on 22 December 2026 with Qiskit 2.6.3 (script condensed to its inputs and printed counts)."),
        p("With an integer seed, three points with the same probability got identical counts, so the sampling noise at different sweep points is not independent. Passing a NumPy Generator gave three different samples, as independent draws should. The Bell test project lesson meets the same trap with four measurement settings; for your own sweeps, the habit is simply to pass np.random.default_rng(seed)."),
        callout("When to fix a seed", "Fix it in tests, in documentation and whenever you want someone else to reproduce your exact numbers. Leave it unset when you want to see natural run-to-run scatter, for instance to judge how many shots you need."),
      ],
    },
    {
      id: "bits",
      heading: "Reading the bitstrings: Qiskit’s bit order",
      blocks: [
        p("For a Bell state the order of characters does not matter, since 00 and 11 read the same either way. As soon as a result such as 01 can occur, it matters a great deal. IBM’s bit-ordering page says that by default Qiskit follows the little-endian convention: qubit 0 is the least significant bit, so in a printed key the rightmost character is qubit 0 and the leftmost is the highest-numbered qubit."),
        diagram("bit-order", "Qiskit’s convention. Applying X to qubit 1 of a three-qubit register gives the key 010: the leftmost character is the highest qubit, the rightmost is qubit 0, and the integer value is q0·1 + q1·2 + q2·4 = 2."),
        circuit({
          title: "The one-line bit-order test: X on qubit 1 of three",
          n: 3,
          cols: [[g.X(1)]],
          shots: 1024,
          predict: "Only qubit 1 is flipped. Which three-character key appears, and where in the key is the 1?",
          explain: "Every shot gives 010: probability 1 for that key and 0 for all others. The 1 sits in the middle because the key is printed q2 q1 q0, with qubit 0 on the right, the same order Qiskit uses. As an integer the key is 2. QuantumAtlas simulation.",
        }),
        p("I ran the same checks in Qiskit with Statevector(qc).probabilities_dict(). The results, as printed:"),
        table(
          ["Circuit", "Keys and probabilities (Qiskit 2.6.3)", "What it shows"],
          [
            ["2 qubits, X on q1", "'10': 1.0", "q1 is the left character; the bit-ordering page gives the same example"],
            ["2 qubits, H on q0", "'00': 0.5, '01': 0.5", "q0 is the right character"],
            ["2 qubits, H on q1", "'00': 0.5, '10': 0.5", "Only the left character varies"],
            ["H on q0, then CX(1, 0)", "'00': 0.5, '01': 0.5", "Control q1 is still 0, so nothing is entangled"],
            ["3 qubits, X on q2", "'100': 1.0", "The highest qubit is leftmost"],
            ["Statevector.from_label('0+')", "'00': 0.5, '01': 0.5", "Labels are read right to left too: q0 is |+⟩"],
          ],
          "Bit-order checks, run on 22 December 2026 with Qiskit 2.6.3."
        ),
        p("The fourth row is the most common real bug. The two CNOTs CX(0, 1) and CX(1, 0) look alike in code, but after a Hadamard on qubit 0 only the first makes a Bell state. With control and target swapped, the control qubit is still |0⟩, the CNOT never fires, and the result is '00' and '01' with no correlation at all."),
        callout("Drawing versus ordering", "draw(reverse_bits=True) puts qubit 0 at the bottom of the picture. The bit-ordering page notes that this only affects the generated diagram and not the circuit; a separate method, reverse_bits(), returns a new circuit with relabelled qubits. Do not use the drawing option expecting gates to move."),
        p("The same page adds a caution about results: it says the BitArray class defaults to big-endian ordering and that IBM’s cloud Sampler and Estimator return big-endian results, while its Executor returns little-endian ones. Those words describe how bits are laid out in result data, and they are easy to misread. What settles it for any tool you use is the X-on-qubit-1 test. With the local StatevectorSampler on 3 qubits and 8 shots, get_counts() printed {'010': 8}, get_int_counts() printed {2: 8}, and slicing out bit 1 alone with slice_bits([1]) gave {'1': 8}. So locally, the printed keys follow the q0-rightmost rule."),
      ],
    },
    {
      id: "exact",
      heading: "Seeing the exact state and the exact matrix",
      blocks: [
        p("A simulator can show what a real device never can: the exact state. The class Statevector in qiskit.quantum_info builds it from a circuit without measurements. The Qiskit 1.0 migration page names Statevector as the replacement for the old statevector simulator in BasicAer, and Operator as the replacement for the old unitary simulator. Both are worth using from the first day."),
        math([
          "from qiskit.quantum_info import Statevector, Operator",
          "import numpy as np",
          "",
          "bell = QuantumCircuit(2); bell.h(0); bell.cx(0, 1)",
          "print(np.round(Statevector(bell).data, 4))",
          "# [0.7071+0.j 0.+0.j 0.+0.j 0.7071+0.j]",
          "print(np.round(np.sqrt(2) * Operator(bell).data.real, 6))",
          "# [[ 1.  1.  0.  0.]",
          "#  [ 0.  0.  1. -1.]",
          "#  [ 0.  0.  1.  1.]",
          "#  [ 1. -1.  0.  0.]]",
        ], "Run on 22 December 2026 with Qiskit 2.6.3; outputs shown as comments (spacing in the first output line condensed). The imaginary parts of the Operator were exactly 0."),
        p("The amplitude list is indexed by the key q1q0: positions 00, 01, 10, 11. The state has 0.7071 = 1/√2 at 00 and 11 and nothing at 01 or 10, which is the Bell state. If sampling ever gives a strange result, this is the first thing to print. If the exact state is already wrong, the circuit is wrong; if the state is right and only the counts look odd, the cause is statistics."),
        example(
          "The Bell circuit as one 4 × 4 matrix, by hand",
          "In the q1q0 ordering, H on qubit 0 is I ⊗ H, with the identity on the left for qubit 1. The CNOT with control 0 and target 1 swaps the amplitudes at positions 01 and 11.",
          "The whole circuit is U = CNOT × (I ⊗ H): the first gate added is the rightmost factor, because it acts on the state first.",
          "Multiplying out, √2 U has rows (1, 1, 0, 0), (0, 0, 1, −1), (0, 0, 1, 1) and (1, −1, 0, 0). The NumPy check reproduced this matrix and confirmed U†U = I, and Operator(bell) printed the same matrix.",
          "Column 1, the image of |00⟩, is (1, 0, 0, 1)/√2. Column 2, the image of |01⟩, is (1, 0, 0, −1)/√2. Columns 3 and 4 are (0, 1, 1, 0)/√2 and (0, −1, 1, 0)/√2. The same circuit turns the four basis states into the four Bell states."
        ),
        p("Order matters, which is why diagrams are read left to right while matrix products are written right to left. H then Z on |0⟩ gave the amplitudes (0.7071, −0.7071), which is |−⟩; Z then H gave (0.7071, 0.7071), which is |+⟩. Same gates, different states. In Qiskit, the order of your method calls is the order of the gates."),
        callout("Why exact simulation runs out", "A Statevector on n qubits stores 2ⁿ complex numbers, and a NumPy complex128 number takes 16 bytes. At 20 qubits that is 16 MiB; at 30 qubits, 2³⁰ amplitudes need 16 GiB; at 34 qubits, 256 GiB. The numbers come from 16 × 2ⁿ bytes, computed in NumPy. That wall is the practical reason to run larger circuits on hardware rather than simulate them exactly."),
      ],
    },
    {
      id: "ghz",
      heading: "Extending the circuit: GHZ chains and a misplaced CNOT",
      blocks: [
        p("Once the Bell circuit works, the natural next step is to chain more CNOTs. H on qubit 0 followed by CX(0, 1) and CX(1, 2) gives the GHZ state (|000⟩ + |111⟩)/√2; Statevector printed '000': 0.5 and '111': 0.5. Adding CX(2, 3) gives the four-qubit version, with '0000' and '1111' at 0.5 each."),
        p("Where a CNOT sits in the sequence matters as much as which qubits it touches. If CX(2, 3) is written first, before qubit 2 has received anything, it acts on a control that is still |0⟩ and does nothing. Try to predict the result before running the widget."),
        circuit({
          title: "A four-qubit chain with CX(2, 3) placed first",
          n: 4,
          cols: [[g.H(0)], [g.CX(2, 3)], [g.CX(0, 1)], [g.CX(1, 2)]],
          shots: 1024,
          predict: "The intended circuit is H(0), CX(0,1), CX(1,2), CX(2,3). Here CX(2,3) comes right after the Hadamard. Which four-character keys appear, and with what probabilities?",
          explain: "Only 0000 and 0111 appear, each with probability 0.5. When CX(2,3) acted, qubit 2 was still 0, so qubit 3 (the leftmost character) never changed. Qubits 0, 1 and 2 form a three-qubit GHZ state and qubit 3 stays in |0⟩. The same circuit in Qiskit 2.6.3, checked with Statevector, printed '0000': 0.5 and '0111': 0.5. QuantumAtlas simulation.",
        }),
        example(
          "Diagnosing it from counts alone",
          "Suppose you expected '0000' and '1111' and saw '0000' and '0111'. Reading right to left, qubits 0, 1 and 2 agree with each other in every shot, so the chain up to qubit 2 works.",
          "The leftmost character, qubit 3, is always 0. Something meant to copy the value onto qubit 3 never fired.",
          "Printing qc.data shows the CX on (2, 3) before the CX on (1, 2). Moving it to the end fixes the circuit. Read left to right by mistake, the same counts would seem to blame qubit 0."
        ),
        p("A third exercise in the same spirit is a uniform superposition: H on each of three qubits. All eight keys 000 to 111 appeared in the Statevector run with probability 0.125 each. With 1,024 shots, each key’s expected count is 128 and its spread is √(1,024 × 1/8 × 7/8) = 10.6, so counts between about 107 and 149 (two spreads) are normal. A key that never appears means a missing Hadamard."),
      ],
    },
    {
      id: "estimator",
      heading: "Step 3: expectation values with the Estimator",
      blocks: [
        p("Counting bitstrings is one way to get information out. Often what you want is the average of an observable, such as the correlation between two qubits. The Estimator computes it directly from a circuit without measurements and an observable written as a Pauli string or a SparsePauliOp. An Estimator PUB, according to IBM’s input and output page, holds up to four things: the circuit, the observables, parameter values, and an optional target precision."),
        math([
          "from qiskit.primitives import StatevectorEstimator",
          "from qiskit.quantum_info import SparsePauliOp",
          "",
          "est = StatevectorEstimator()",
          "obs = [SparsePauliOp(l) for l in ['ZZ', 'XX', 'YY', 'ZI', 'IZ']]",
          "res = est.run([(bell, obs)]).result()[0]",
          "print(res.data.evs, res.data.stds)",
          "# [ 1.  1. -1.  0.  0.] [0. 0. 0. 0. 0.]",
          "print(est.run([(bell, 'ZZ', None)]).result()[0].data.evs)",
          "# 0.9999999999999998",
        ], "Run on 22 December 2026 with Qiskit 2.6.3; outputs shown as comments."),
        p("The Bell state Φ⁺ has ⟨ZZ⟩ = +1, ⟨XX⟩ = +1 and ⟨YY⟩ = −1, and each single-qubit ⟨Z⟩ is 0: each qubit alone looks random while the pair is perfectly correlated. The NumPy check gave the same five numbers. The StatevectorEstimator API page states that the result is exact if the circuit contains only unitary operations, and the standard deviations printed as zero. The second print shows 0.9999999999999998 rather than 1. That is ordinary floating-point rounding: the largest double below 1 is 1 − 2⁻⁵³, and this value is 1 − 2⁻⁵², two steps below 1. Compare such numbers with a tolerance, never with ==."),
        p("Which character of 'ZI' acts on which qubit? The SparsePauliOp API page answers it plainly: Pauli strings are read right to left, the rightmost character is qubit 0, and SparsePauliOp('ZII') applies Z to qubit 2. A run confirms it. On a circuit with only X on qubit 1, the labels 'ZI' and 'IZ' gave −1 and +1: the label with Z on the left measured the flipped qubit 1. Pauli labels and printed keys follow the same right-to-left rule."),
        p("The counts agree with these numbers. ⟨ZZ⟩ is P(bits agree) − P(bits differ); in the seed-1 run every one of the 518 + 506 shots agreed, so the estimate is exactly 1, and ⟨Z⟩ on qubit 0 is (518 − 506)/1,024 = 0.012, inside its spread of about 1/√1,024 = 0.031. ⟨XX⟩ cannot be read from Z-basis counts without extra gates; the Sampler and Estimator Primitives lesson does that conversion by hand."),
        p("Two more behaviours turned up in testing. First, passing a measured circuit to StatevectorEstimator raised QiskitError with the message 'Cannot apply instruction with classical bits: measure', so keep an unmeasured copy for the Estimator. Second, run(..., precision=0.01) with seed 11 returned 1.00034193 for ⟨ZZ⟩ and 0.01359748 for ⟨ZI⟩, while stds still printed 0. In the installed Qiskit 2.6.3 source, a nonzero precision makes this class draw each value from a normal distribution of that width around the exact value, which in effect imitates the finite precision of a sampled estimate. Leave it at the default 0.0 when you want exact answers."),
        example(
          "A sign that counts cannot see",
          "Put X on qubit 0 before the Hadamard. By hand: X gives |01⟩, H gives (|00⟩ − |01⟩)/√2, and the CNOT turns |01⟩ into |11⟩, so the state is (|00⟩ − |11⟩)/√2.",
          "The counts are still only '00' and '11', half each: the minus sign is invisible in the computational basis.",
          "The Estimator sees it. The run printed ⟨ZZ⟩, ⟨XX⟩, ⟨YY⟩ = 1, −1, 1 for this circuit, against 1, 1, −1 for the original Bell circuit.",
          "Counts alone do not show phases. Expectation values in other bases do."
        ),
      ],
    },
    {
      id: "sweep",
      heading: "Step 4: sweep a parameter",
      blocks: [
        p("Circuits can contain angles that are filled in later. Qiskit calls them Parameters, and the construct-circuits guide describes the pattern as building a circuit once and running many variations of it, which is how variational algorithms work. The smallest useful example rotates one qubit about the Y axis by θ."),
        math([
          "import numpy as np",
          "from qiskit.circuit import Parameter",
          "",
          "theta = Parameter('theta')",
          "qc = QuantumCircuit(1)",
          "qc.ry(theta, 0)",
          "qc.measure_all()",
          "angles = np.linspace(0, np.pi, 5).reshape(-1, 1)   # shape (5, 1)",
          "sampler = StatevectorSampler(seed=np.random.default_rng(42))",
          "res = sampler.run([(qc, angles, 1024)]).result()[0]",
          "for i in range(5):",
          "    print(round(float(angles[i, 0]), 4), res.data.meas.get_counts(i))",
        ], "Run on 22 December 2026 with Qiskit 2.6.3, Generator seed 42. The data had shape (5,), one entry per angle."),
        p("The theory: RY(θ) takes |0⟩ to cos(θ/2)|0⟩ + sin(θ/2)|1⟩, so P(1) = sin²(θ/2) and ⟨Z⟩ = cos θ. The table puts the exact values next to the counts the run printed."),
        table(
          ["θ", "P(1) = sin²(θ/2)", "Expected count of 1", "Spread", "Counted in the run"],
          [
            ["0", "0", "0", "0", "0 (all 1,024 were 0)"],
            ["π/4", "0.1464", "150", "11.3", "158"],
            ["π/2", "0.5", "512", "16.0", "508"],
            ["3π/4", "0.8536", "874", "11.3", "867"],
            ["π", "1", "1,024", "0", "1,024"],
          ],
          "Exact values computed in NumPy; the last column is the printed output of the listing above. The three middle counts sit 0.71, −0.25 and −0.62 spreads from expectation."
        ),
        example(
          "Reading a sweep point",
          "At θ = π/4, P(1) = sin²(π/8) = 0.1464, so the expected count is 0.1464 × 1,024 = 150 with spread √(1,024 × 0.1464 × 0.8536) = 11.3.",
          "Two spreads either side gives 127 to 173. The run’s 158 is well inside.",
          "If you saw 200, suspect units first. Qiskit angles are radians: entering 45 instead of np.pi/4 gives a completely different rotation.",
          "Binding one value by hand works too: qc.assign_parameters({theta: np.pi/3}) produced an RY gate with parameter 1.0471975511965976, which is π/3, and sin²(π/6) = 0.25."
        ),
      ],
    },
    {
      id: "phase",
      heading: "Seeing a phase: Hadamard, rotate, Hadamard",
      blocks: [
        p("A relative phase does not change Z-basis probabilities on its own, but interference can turn it into one. Put the phase between two Hadamards: the first makes a superposition, the rotation shifts the relative phase of its two parts, and the second Hadamard makes them interfere."),
        table(
          ["φ in H, RZ(φ), H", "Exact P(1)", "sin²(φ/2)", "Counted in 1,024 shots (seed 5)"],
          [
            ["0", "0", "0", "0"],
            ["π/4", "0.1464", "0.1464", "144"],
            ["π/2", "0.5", "0.5", "489"],
            ["π", "1", "1", "1,024"],
            ["3π/2", "0.5", "0.5", "489"],
          ],
          "Exact P(1) from Statevector in Qiskit 2.6.3 and from NumPy matrices; counts from StatevectorSampler with integer seed 5, run on 22 December 2026. The repeated 489 at π/2 and 3π/2 is the integer-seed trap from the seeds section."
        ),
        C.hth,
        p("The T gate is a fixed phase of π/4. In the circuit H, T, H, Statevector gave P(1) = 0.1464, the same as the π/4 row, because RZ(π/4) equals e^(−iπ/8) times T, and a global phase factor cannot be measured; the NumPy check confirmed that identity. At φ = 0 the two Hadamards cancel and the qubit returns to |0⟩. At φ = π the sign flip sends |+⟩ to |−⟩, which the last Hadamard maps to |1⟩."),
        p("In the Estimator section a sign stayed invisible because nothing followed it before measurement. Here a basis-changing gate follows it, and the phase becomes a probability."),
      ],
    },
    {
      id: "consistency",
      heading: "Is my result consistent with theory?",
      blocks: [
        p("Sooner or later you will see a result like 474 against 550 and want a yes or no. The standard quick check is the chi-square statistic: add (observed − expected)²/expected over all outcomes. For two outcomes there is one degree of freedom, and a value above 3.84 has below a 5% chance if the prediction is right. The chance of a value at least x is erfc(√(x/2)) for one degree of freedom, which the NumPy check used."),
        table(
          ["Observed (00, 11)", "χ² against 512/512", "Chance of a value this large if correct"],
          [
            ["517, 507 (seed 7 run)", "0.10", "0.75"],
            ["474, 550 (seed 2026 run)", "5.64", "0.018"],
            ["540, 484 (illustration)", "3.06", "0.080"],
            ["560, 464 (illustration)", "9.0", "0.0027"],
            ["600, 424 (illustration)", "30.3", "below 0.0001"],
          ],
          "Chi-square check for a fair two-outcome result at 1,024 shots. The first two rows are real counts from this lesson’s runs; the rest are illustrations. Computed in NumPy."
        ),
        p("The second row is the instructive one. A correct circuit on a perfect simulator failed a 5% test. That is not a contradiction: a 5% test is built to fail one correct run in twenty. Run twenty independent checks and the chance that at least one fails falsely is 1 − 0.95²⁰ = 0.64. So a single failure on a simulator means look closer, not panic. On real hardware, small but consistent failures are expected because device noise changes the true probabilities. The Testing Quantum Code lesson treats tolerances, false-failure rates and whole-distribution tests properly; this table is only the first-program version."),
      ],
    },
    {
      id: "old-code",
      heading: "Why older tutorials fail",
      blocks: [
        p("Search results for Qiskit are full of code written for versions that no longer exist. I ran each of the classic old lines against Qiskit 2.6.3 and recorded what happened. The replacement column comes from IBM’s Qiskit 1.0 migration page and the 2.0 release notes."),
        table(
          ["Old code", "Result in Qiskit 2.6.3", "Use instead"],
          [
            ["from qiskit import execute", "ImportError", "A primitive such as StatevectorSampler, or transpile and then backend.run()"],
            ["from qiskit import Aer", "ImportError", "pip install qiskit-aer, then from qiskit_aer import AerSimulator"],
            ["from qiskit import BasicAer", "ImportError", "BasicSimulator from qiskit.providers.basic_provider, or Statevector and Operator"],
            ["import qiskit.tools.jupyter", "ModuleNotFoundError", "Nothing: the 1.0 page says the jupyter tools were removed and no alternative is provided for the job monitor"],
            ["from qiskit.primitives import Sampler (or Estimator)", "ImportError", "StatevectorSampler, StatevectorEstimator"],
            ["from qiskit.providers import BackendV1", "ImportError", "BackendV2"],
            ["from qiskit.providers.fake_provider import FakeManila", "ImportError", "GenericBackendV2, which the 2.0 notes recommend"],
            ["qc.x(0).c_if(0, 1)", "AttributeError", "with qc.if_test((clbit, 1)): ..."],
            ["import qiskit.pulse", "ModuleNotFoundError", "Nothing in Qiskit 2.x: the 2.0 notes say Pulse was completely removed"],
          ],
          "Each old line was run on 22 December 2026 with Qiskit 2.6.3; the middle column is the exception type it raised. if_test and GenericBackendV2(num_qubits=5) both ran without error."
        ),
        p("For readers who learned the execute pattern, the 1.0 migration page gives two routes. One is a Sampler, which it describes as semantically equivalent to the removed execute function. The other is to transpile the circuit for a backend and call run on it. Both worked here:"),
        math([
          "from qiskit import transpile",
          "from qiskit.providers.basic_provider import BasicSimulator",
          "from qiskit_aer import AerSimulator",
          "",
          "for backend in (BasicSimulator(), AerSimulator()):",
          "    job = backend.run(transpile(qc, backend), shots=1024, seed_simulator=7)",
          "    print(job.result().get_counts())",
          "# BasicSimulator: {'11': 507, '00': 517}",
          "# AerSimulator:   {'00': 503, '11': 521}",
        ], "Run on 22 December 2026 with Qiskit 2.6.3 and Qiskit Aer 0.18.4 on the measured Bell circuit; outputs as comments, with the backend names added. The same seed gave different counts on the two simulators."),
        p("transpile prepares a circuit for one particular backend; the Qiskit Transpiler lesson covers what it does and why it matters on hardware. The practical habit for old tutorials: print qiskit.__version__, read the tutorial’s date, and when an import fails, search the migration notes rather than the error text alone."),
      ],
    },
    {
      id: "script",
      heading: "Putting it together: a complete first program",
      blocks: [
        p("Here is the whole program in one place. It keeps an unmeasured circuit for the Estimator and a measured copy for the Sampler, because the two primitives need different things."),
        math([
          "from qiskit import QuantumCircuit",
          "from qiskit.primitives import StatevectorSampler, StatevectorEstimator",
          "from qiskit.quantum_info import SparsePauliOp",
          "import numpy as np",
          "",
          "bell = QuantumCircuit(2)          # 1. unmeasured circuit",
          "bell.h(0)",
          "bell.cx(0, 1)",
          "",
          "measured = bell.copy()            # 2. measured copy for the Sampler",
          "measured.measure_all()",
          "",
          "sampler = StatevectorSampler(seed=np.random.default_rng(1))",
          "counts = sampler.run([(measured, None, 1024)]).result()[0].data.meas.get_counts()",
          "print('counts:', counts)",
          "",
          "obs = [SparsePauliOp(p) for p in ('ZZ', 'XX', 'YY', 'IZ')]",
          "evs = StatevectorEstimator().run([(bell, obs)]).result()[0].data.evs",
          "print('ZZ, XX, YY, IZ:', evs)",
        ], "Run on 22 December 2026 with Qiskit 2.6.3. Printed: counts: {'11': 506, '00': 518} and ZZ, XX, YY, IZ: [ 1.  1. -1.  0.]"),
        p("A short routine before you run any circuit, simulator or hardware:"),
        ol(
          "Predict the result on paper, including the order of characters in each key.",
          "Print the circuit and qc.data, and check each gate’s qubits.",
          "Run on an exact simulator with a fixed seed and compare with the prediction.",
          "If the counts disagree, print the Statevector of the unmeasured circuit.",
          "Only when the simulator agrees, move on to noise models and hardware."
        ),
        p("The Noise Models in Simulation lesson picks up at step 5, and From Simulator to Real Hardware shows what changes when the same circuit runs on a device."),
      ],
    },
    {
      id: "mistakes",
      heading: "Mistakes in a first program",
      blocks: [
        table(
          ["Symptom", "Likely cause", "How to check"],
          [
            ["'01' or '10' on a noiseless Bell run", "CNOT missing, or a wrong gate or index", "Print qc.data and compare with the intended circuit"],
            ["Only '00' and '01' after H on q0", "Control and target swapped: CX(1, 0) instead of CX(0, 1)", "Print qc.data"],
            ["Only '00' appears", "Hadamard missing, or applied after the CNOT", "Print the circuit"],
            ["UserWarning about no output classical registers, and an empty result", "The Sampler was given a circuit with no measurements", "Add measure_all(); the warning appeared in this lesson’s test run"],
            ["QiskitError: Cannot apply instruction with classical bits: measure", "A measured circuit was given to StatevectorEstimator", "Pass the unmeasured copy"],
            ["Key looks reversed", "Qiskit prints qubit 0 on the right", "X on qubit 1 must give '10' on two qubits"],
            ["'ZI' gives the value you expected from 'IZ'", "Pauli labels are read right to left", "Test on X on qubit 1: 'ZI' gives −1"],
            ["Counts change between runs", "Shot noise", "Compare with √N/2, or fix the seed"],
            ["Identical counts at different sweep points", "Integer seed reused per point", "Pass np.random.default_rng(seed)"],
            ["Sweep curve has the wrong shape", "Degrees instead of radians", "Use np.pi"],
            ["ImportError on the first line", "Code written for Qiskit 0.x or 1.x", "Compare with the old-code table above"],
          ],
          "A first-aid table. The two error messages and the warning were produced on 22 December 2026 with Qiskit 2.6.3."
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["After H on qubit 0 and CX(0, 1), which keys appear and with what probabilities?", "'00' and '11', each with probability 1/2. The H gives (|00⟩ + |01⟩)/√2 in q1q0 notation, and the CNOT turns |01⟩ into |11⟩."],
          ["X on qubit 2 of a three-qubit circuit, then measure_all. What is the key?", "'100'. The highest-numbered qubit is the leftmost character; the run printed '100': 1.0."],
          ["H on qubit 0, then CX(1, 0). What keys appear, and is the pair entangled?", "'00' and '01', half each. The control (qubit 1) is |0⟩, so the CNOT never fires; qubit 0 is in |+⟩ and qubit 1 in |0⟩, a product state with no correlation."],
          ["What is the spread of the '00' count in 4,096 Bell-circuit shots?", "√(4,096 × 0.5 × 0.5) = 32. The fraction’s spread is 32/4,096 = 0.0078."],
          ["A seeded run gives 474 and 550 out of 1,024. Compute χ² and say whether the circuit is wrong.", "χ² = (474 − 512)²/512 + (550 − 512)²/512 = 2 × 1,444/512 = 5.64, with a chance of 0.018. It fails a 5% test, but correct runs fail such a test one time in twenty, and no '01' or '10' appeared, so the circuit is not shown to be wrong. Rerun or use more shots before debugging."],
          ["What does StatevectorEstimator return for 'ZI' on a circuit whose only gate is X on qubit 1, and why?", "−1. Pauli labels are read right to left, so 'ZI' puts Z on qubit 1, which is in |1⟩, and ⟨1|Z|1⟩ = −1. The run printed −1 for 'ZI' and +1 for 'IZ'."],
          ["Why does the Estimator need a circuit without measurements?", "It computes ⟨ψ|O|ψ⟩ from the state before measurement and handles any basis change itself. StatevectorEstimator in Qiskit 2.6.3 refuses a measured circuit with QiskitError: Cannot apply instruction with classical bits: measure."],
          ["For RY(θ) on |0⟩, which θ gives P(1) = 0.25? What count of 1 do you expect in 1,024 shots, and with what spread?", "sin²(θ/2) = 0.25, so θ/2 = π/6 and θ = π/3. Expected count 256, spread √(1,024 × 0.25 × 0.75) = 13.9."],
          ["In a sweep with StatevectorSampler(seed=5), the points φ = π/2 and φ = 3π/2 both gave exactly 489 ones. Bug or chance?", "Neither: it is the integer-seed behaviour. Both points have P(1) = 0.5, and with an integer seed each point reuses the same random stream, so equal probabilities give equal counts. Passing np.random.default_rng(5) gives independent samples."],
          ["Why does from qiskit import execute fail, and what are the two replacements?", "execute was removed in Qiskit 1.0; it raised ImportError in 2.6.3. Use a Sampler primitive, which IBM’s migration page calls semantically equivalent, or transpile the circuit and call backend.run()."],
          ["The Bell circuit with X on qubit 0 before the Hadamard gives the same counts as the plain Bell circuit. How can you tell them apart?", "Its state is (|00⟩ − |11⟩)/√2. Z-basis counts are identical, but ⟨XX⟩ is −1 instead of +1 (and ⟨YY⟩ is +1 instead of −1). The Estimator, or H gates on both qubits before measuring, reveals the difference."],
          ["How many qubits can an exact statevector hold in 16 GiB of memory, at 16 bytes per amplitude?", "16 × 2ⁿ bytes ≤ 16 × 2³⁰ bytes gives n ≤ 30, before counting any working memory the simulator needs."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Bit ordering in the Qiskit SDK", url: "https://quantum.cloud.ibm.com/docs/guides/bit-ordering", publisher: "IBM Quantum documentation (guides)", note: "Opened 22 December 2026. Checked: the statement that Qiskit follows the little-endian convention by default; the two-qubit X-on-qubit-1 example with counts {'10': 1024}, read as the integer 2; Statevector.from_label('0+') giving about 0.5 each for '00' and '01'; that draw(reverse_bits=True) only affects the diagram while reverse_bits() returns a relabelled circuit; the (control, target) convention for controlled gates; and the statements that BitArray defaults to big-endian, that IBM’s cloud Sampler and Estimator return big-endian results, and that Executor returns little-endian results." },
    { title: "Primitive inputs and outputs", url: "https://quantum.cloud.ibm.com/docs/guides/primitive-input-output", publisher: "IBM Quantum documentation (guides)", note: "Opened 22 December 2026. Checked: PUB expanded as primitive unified bloc and called the fundamental unit of work; the Sampler PUB (circuit with measurements, optional parameter values, optional shots) and the Estimator PUB (circuit, observables in Pauli, SparsePauliOp, PauliList or str form, parameter values, optional precision); PrimitiveResult holding one PubResult per PUB; the meas register created by measure_all; get_counts() on a BitArray; evs and stds in the Estimator data; NumPy-style broadcasting rules." },
    { title: "Qiskit SDK v1.0 feature changes (migration guide)", url: "https://quantum.cloud.ibm.com/docs/guides/qiskit-1.0-features", publisher: "IBM Quantum documentation (guides)", note: "Opened 22 December 2026. Checked: qiskit.execute not available in 1.0, with transpile plus backend.run() as replacement and the Sampler described as semantically equivalent; qiskit.Aer not available, with the qiskit_aer namespace as a drop-in replacement and pip install qiskit-aer; qiskit.BasicAer not available, with BasicProvider in qiskit.providers.basic_provider, quantum_info.Statevector and quantum_info.Operator as replacements; qiskit.tools removed, including the jupyter tools and the job monitor, for which no alternative is provided." },
    { title: "Qiskit SDK 2.0 release notes", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/release-notes/2.0", publisher: "IBM Quantum documentation (API release notes)", note: "Opened 22 December 2026 (read the first 100,000 of about 120,000 characters, which hold the upgrade and removal notes). Checked: removal of c_if and condition in favour of IfElseOp and if_test; removal of the BackendV1 model, replaced by BackendV2; removal of the V1 primitives Estimator, Sampler, BackendEstimator and BackendSampler, with the V2 equivalents named; complete removal of Qiskit Pulse; removal of BackendV1-based fake backends from fake_provider with GenericBackendV2 recommended; dropped support for Linux i686 and 32-bit Windows." },
    { title: "Install and set up Qiskit", url: "https://quantum.cloud.ibm.com/docs/en/guides/install-qiskit", publisher: "IBM Quantum documentation (guides)", note: "Opened 22 December 2026. Checked: python3 -m venv .venv and the activation commands for macOS or Linux, Git Bash and Command Prompt; pip install qiskit; pip list; pip install -U qiskit for updates; pip install jupyter; the pointer to the PyPI page for supported Python versions." },
    { title: "Construct circuits", url: "https://quantum.cloud.ibm.com/docs/guides/construct-circuits", publisher: "IBM Quantum documentation (guides)", note: "Opened 22 December 2026. Checked: a circuit as a collection of qubits and a list of instructions stored in the data attribute as CircuitInstruction entries; the qubits attribute ordered from q₀ (least significant) upward; measure_all creating classical bits, storing results in order and adding a barrier; depth as the number of parallel gate layers and its link to running time; Parameter, assign_parameters and the parameters attribute." },
    { title: "StatevectorSampler (Qiskit API documentation)", url: "https://quantum.cloud.ibm.com/docs/api/qiskit/qiskit.primitives.StatevectorSampler", publisher: "IBM Quantum documentation (Qiskit API)", note: "Opened 22 December 2026. Checked: the signature StatevectorSampler(*, default_shots=1024, seed=None); that with seed None a randomly seeded default generator is used; run(pubs, *, shots=None); one BitArray per classical register; the statement that the class is incompatible with mid-circuit measurements because it uses full statevector simulation." },
    { title: "StatevectorEstimator (Qiskit API documentation)", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/qiskit.primitives.StatevectorEstimator", publisher: "IBM Quantum documentation (Qiskit API)", note: "Opened 22 December 2026. Checked: the signature StatevectorEstimator(*, default_precision=0.0, seed=None); the statement that the result is exact if the circuit contains only unitary operations and could be stochastic with a non-unitary operation such as reset; run(pubs, *, precision=None); the example whose standard deviations are zero." },
    { title: "SparsePauliOp (Qiskit API documentation)", url: "https://quantum.cloud.ibm.com/docs/api/qiskit/qiskit.quantum_info.SparsePauliOp", publisher: "IBM Quantum documentation (Qiskit API)", note: "Opened 22 December 2026. Checked: Pauli strings are read right to left, the rightmost character is qubit 0, and SparsePauliOp('ZII') applies Z to qubit 2; the from_list and from_sparse_list examples showing the same operator built two ways." },
    { title: "Quantum computing with Qiskit", url: "https://arxiv.org/abs/2405.08810", publisher: "A. Javadi-Abhari, M. Treinish, K. Krsulich, C. J. Wood, J. Lishman, J. Gacon, S. Martiel, P. D. Nation, L. S. Bishop, A. W. Cross, B. R. Johnson, J. M. Gambetta, arXiv:2405.08810", note: "Opened 22 December 2026 (abstract page only). Checked: the abstract describes Qiskit as a software development kit for quantum information science, covering its design choices, architecture and core components, an end-to-end workflow on a condensed-matter problem, and dynamic circuits; submitted 14 May 2024, version 3 dated 19 June 2024." },
  ],
};
