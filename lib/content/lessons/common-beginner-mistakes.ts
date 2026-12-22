import type { Lesson } from "../lessonTypes";
import { p, h3, ul, math, example, callout, diagram, table, check, circuit, g } from "../lessonBuild";

export const mistakesLesson: Lesson = {
  slug: "common-beginner-mistakes",
  level: 6,
  levelTitle: "Practitioner's Corner",
  title: "Common Beginner Mistakes in Quantum Computing",
  seoTitle: "Common Beginner Mistakes in Quantum Computing: Concepts, Qiskit Code and Results, Each With a Check You Can Run",
  description:
    "The mistakes beginners make most often in quantum computing, each shown failing with numbers or with Qiskit 2.6.3 code run for this page: superposition versus mixture, parallelism myths, early measurement, phase and normalisation, no-signalling and no-cloning, Sampler and Estimator mix-ups, removed APIs, readout bias, simulator memory and speed-up arithmetic.",
  intro: [
    "Almost everyone who learns quantum computing makes the same small set of mistakes. Some are about ideas, such as picturing a qubit as secretly 0 or 1. Some are about code, such as handing a circuit without measurements to a Sampler or copying a tutorial that calls a function Qiskit removed. Some are about reading results, such as treating a few percent of scatter as a bug, or expecting a million shots to wash away a readout error.",
    "This lesson collects them and, for each, gives a short check that makes the mistake fail in front of you: a small matrix calculation in NumPy, or a Qiskit listing that was run for this page on 22 December 2026 with Qiskit 2.6.3 and Qiskit Aer 0.18.4, with the output printed exactly as it came back. Where a number rests on an assumption, the assumption is labelled. Where a fact comes from documentation or a paper, the source is named and listed at the end.",
    "Two newer lessons at this level go deeper on topics that used to live here. Bit-order tests and statistical tests for shot counts are now in Testing Quantum Code, and noise and its correction are in Noise Models in Simulation and Error Mitigation in Practice. This page keeps short versions and points there, so the space goes to the mistakes those lessons do not cover.",
  ],
  youWillLearn: [
    "Why a superposition is not the same as not knowing which state you have, and the measurement that tells them apart.",
    "Why a quantum computer does not simply try every answer at once, and what the Holevo bound limits.",
    "How a measurement in the middle of a circuit changes the result, and why a second Hadamard removes randomness.",
    "Why entanglement cannot send messages and why a CNOT cannot copy a qubit, with the overlap computed.",
    "What Qiskit 2.6.3 actually does when you give the Sampler no measurements, give the Estimator measurements, or call removed functions.",
    "Why more shots shrink scatter but not bias, shown with an Aer run up to a million shots.",
    "How to estimate simulator memory, why qubit count alone says little, and how to test a speed-up claim with a break-even calculation.",
  ],
  prerequisites: [
    { slug: "superposition", title: "Superposition" },
    { slug: "entanglement", title: "Entanglement" },
    { slug: "your-first-qiskit-circuit", title: "Your First Qiskit Circuit" },
  ],
  next: [
    { slug: "testing-quantum-code", title: "Testing Quantum Code" },
    { slug: "sampler-and-estimator-primitives", title: "Sampler and Estimator Primitives" },
    { slug: "noise-models-in-simulation", title: "Noise Models in Simulation" },
  ],
  checkedOn: "December 22, 2026",
  refsNote:
    "The explanations, examples and numbers on this page were written and computed for this site: every probability, overlap, density matrix, memory figure and break-even size was checked in NumPy 2.5.3, and the circuit widgets are QuantumAtlas simulations. Code listings were run on 22 December 2026 with Qiskit 2.6.3 and Qiskit Aer 0.18.4, and their output is quoted as printed. Each reference below was opened on 22 December 2026, and its note says what was checked on that page. Hardware and simulation figures from papers are the authors’ reported values at the date of the source.",
  sections: [
    {
      id: "concepts",
      heading: "Concept mistakes: superposition, parallelism and storage",
      blocks: [
        h3("Mistake 1: superposition means “I don’t know which”"),
        p("The most common misunderstanding is to treat a qubit in |+⟩ = (|0⟩ + |1⟩)/√2 as if it were secretly 0 or 1 and we just do not know which. That picture describes a classical mixture, and a mixture behaves differently."),
        example(
          "Superposition against a 50/50 mixture",
          "State A is |+⟩. State B is a mixture: a hidden coin flip prepares |0⟩ or |1⟩ with probability 1/2 each.",
          "Measured in the Z basis, both give 0 or 1 with probability 1/2. On this test they look identical.",
          "Now measure in the X basis, which means applying a Hadamard first. State A gives the ‘+’ outcome with probability |⟨+|+⟩|² = 1. State B gives ‘+’ with probability ½|⟨+|0⟩|² + ½|⟨+|1⟩|² = ½ · ½ + ½ · ½ = 0.5. I computed 1.0 and 0.5 in NumPy.",
          "The superposition carries a definite answer to a different question. That extra information is the relative phase between the two parts, and a hidden-value picture has nowhere to keep it."
        ),
        p("In density-matrix language, |+⟩⟨+| has off-diagonal entries of 0.5 and the mixture has zeros there; the Density Matrices lesson works through this. The quick test to remember: if a description of a qubit still works when you imagine hidden values, it is classical."),
        h3("Mistake 2: a quantum computer tries every answer at once"),
        p("A uniform superposition does put an amplitude on every one of the 2ⁿ bitstrings, and a circuit acts on all of them together. But a measurement returns one bitstring, chosen with the squared amplitudes. Prepare the uniform state and measure it, and each bitstring has probability 1/2ⁿ."),
        example(
          "The odds of just measuring",
          "For n = 10 there are 1,024 bitstrings, so one measurement hits the single right answer with probability 1/1,024 ≈ 0.00098.",
          "For n = 20 it is 2⁻²⁰ ≈ 9.5 × 10⁻⁷. For n = 30 it is 2⁻³⁰ ≈ 9.3 × 10⁻¹⁰.",
          "The advantage comes from arranging interference so that the right answer’s amplitude grows and the others shrink. Grover’s 1996 paper states that the item can be found in O(√N) steps, against the N/2 looks a classical method needs to succeed with probability one half.",
          "For N = 2²⁰ = 1,048,576 the usual iteration count is the nearest integer to (π/4)√N = 804.2, so 804 rounds. I computed the success probability after 804 rounds as sin²(1609θ) with sin θ = 1/√N, which rounds to 1.000000. The classical average is about N/2 = 524,288 checks."
        ),
        callout("A better sentence", "A quantum computer evaluates a function on a superposition, then uses interference to make the wanted answer likely to be measured. Without the interference step there is no advantage at all."),
        h3("Mistake 3: n qubits store 2ⁿ numbers you can read"),
        p("Describing n qubits takes 2ⁿ complex amplitudes; reading them out is another matter. A measurement of n qubits returns n classical bits. Preskill’s chapter on quantum Shannon theory states the Holevo bound in the form that matters here: by sending n qubits, Alice can convey no more than n bits of information to Bob, because the entropy of a system of dimension d = 2ⁿ is at most log d = n."),
        p("So a 50-qubit register does not hold a petabyte you can read; it holds a state with an enormous description that you can only sample. An algorithm must be built so that the answer you want is a small piece of information that survives measurement. The same fact is why loading a large classical dataset into amplitudes is costly, which the QRAM and Data Loading lesson quantifies."),
      ],
    },
    {
      id: "measurement",
      heading: "Measurement mistakes: early, repeated and doubled Hadamards",
      blocks: [
        h3("Mistake 4: measuring in the middle without noticing"),
        p("A measurement is not a harmless look. It changes the state. Beginners add a measurement for debugging and then wonder why the answer changed."),
        example(
          "Hadamard, Hadamard, with and without a measurement",
          "Apply H twice to |0⟩. H is its own inverse, so the qubit returns to |0⟩ and the chance of reading 1 is 0. I computed 0.",
          "Now measure in between: H, measure, H, measure. The first measurement gives 0 or 1 with probability 1/2 each and leaves |0⟩ or |1⟩. The second H turns either into an equal superposition, so the final 1 has probability ½ · ½ + ½ · ½ = 0.5. I computed 0.5.",
          "The interference that made the answer certain is destroyed by the intermediate measurement, the same effect as blocking one arm of an interferometer."
        ),
        p("The listing below runs two measured versions of one qubit in Aer and stores each measurement in its own classical bit. Aer prints keys with classical bit 0 on the right, so in the key ‘10’ the first measurement read 0 and the second read 1."),
        math(
          [
            "from qiskit import QuantumCircuit",
            "from qiskit_aer import AerSimulator",
            "sim = AerSimulator(seed_simulator=5)",
            "qc = QuantumCircuit(1, 2)",
            "qc.h(0); qc.measure(0, 0); qc.measure(0, 1)",
            "print('measure twice:', sim.run(qc, shots=1000).result().get_counts())",
            "qc = QuantumCircuit(1, 2)",
            "qc.h(0); qc.measure(0, 0); qc.h(0); qc.measure(0, 1)",
            "print('H, measure, H, measure:', sim.run(qc, shots=1000).result().get_counts())",
            "# output:",
            "# measure twice: {'11': 500, '00': 500}",
            "# H, measure, H, measure: {'00': 227, '10': 271, '11': 248, '01': 254}",
          ],
          "Run on 22 December 2026 with Qiskit 2.6.3 and Qiskit Aer 0.18.4, seed_simulator=5. Other seeds give different counts around the same probabilities."
        ),
        p("The first circuit never produces 01 or 10: once the first measurement has collapsed |+⟩ to |0⟩ or |1⟩, a second Z measurement reads the same value with certainty. Randomness enters only at the first measurement. In the second circuit all four keys appear, close to 250 each, because the Hadamard between the measurements makes a fresh superposition."),
        h3("Mistake 5: a second Hadamard to make the bit ‘more random’"),
        p("H on |0⟩ then a measurement gives a fair random bit. Applying H again before measuring does not add randomness; it removes it, because H · H = I. The widget below runs H, Z, H, a close cousin: the Z between the Hadamards flips the relative phase, and the second Hadamard turns that phase into a definite bit."),
        circuit({
          title: "H, Z, H on one qubit: a phase becomes a certain outcome",
          n: 1,
          cols: [[g.H(0)], [g.Z(0)], [g.H(0)]],
          shots: 1024,
          predict: "H makes |+⟩, which alone would give 0 or 1 half the time. Z changes |+⟩ into |−⟩ without changing any Z-basis probability. The last H converts the phase into a bit. What fraction of shots read 1?",
          explain: "All of them: HZH = X, so the circuit maps |0⟩ to |1⟩ and P(1) = 1.0, which I checked in NumPy. Remove the Z and the circuit is H·H = I, which gives 0 every time. In neither case is the outcome random, even though each circuit contains Hadamards. QuantumAtlas simulation.",
        }),
      ],
    },
    {
      id: "phase-norm",
      heading: "Amplitude mistakes: phase, normalisation and the Bloch sphere",
      blocks: [
        h3("Mistake 6: expecting a Z gate to change Z-basis counts"),
        ul(
          "Amplitude is not probability. Probabilities are squared magnitudes, so amplitudes (0.6, 0.8) and (−0.6, 0.8) both give 0.36 and 0.64.",
          "Counts cannot show signs. A sampler returns outcomes, so |+⟩ and |−⟩ give the same Z-basis histogram.",
          "Global phase is invisible; relative phase is not. −|+⟩ and |+⟩ cannot be told apart by any measurement, but |+⟩ and |−⟩ differ by a relative phase that an X-basis measurement detects with certainty."
        ),
        p("The common bug: someone adds a Z gate at the end of a circuit to ‘change the answer’, measures in the Z basis and sees nothing change. The listing makes the point with exact probabilities from Statevector."),
        math(
          [
            "from qiskit import QuantumCircuit",
            "from qiskit.quantum_info import Statevector",
            "for name, add_z, add_h in [('H', 0, 0), ('H, Z', 1, 0), ('H, Z, H', 1, 1), ('H, H', 0, 1)]:",
            "    qc = QuantumCircuit(1)",
            "    qc.h(0)",
            "    if add_z: qc.z(0)",
            "    if add_h: qc.h(0)",
            "    probs = Statevector(qc).probabilities_dict(decimals=3)",
            "    print(f'{name:8s}', {str(k): float(v) for k, v in probs.items()})",
            "# output:",
            "# H        {'0': 0.5, '1': 0.5}",
            "# H, Z     {'0': 0.5, '1': 0.5}",
            "# H, Z, H  {'1': 1.0}",
            "# H, H     {'0': 1.0}",
          ],
          "Run on 22 December 2026 with Qiskit 2.6.3 (exact probabilities, no sampling)."
        ),
        p("Rows one and two are identical: the Z did its job, but the measurement cannot see it. Put a basis change between the phase and the measurement, as in rows three and four, and the phase decides the outcome."),
        h3("Mistake 7: writing a state that is not normalised"),
        p("Amplitudes must satisfy |a|² + |b|² = 1. A state written as (0.6, 0.7) breaks this, and Qiskit does not silently fix it unless you ask. Here is what version 2.6.3 does."),
        math(
          [
            "from qiskit import QuantumCircuit",
            "from qiskit.quantum_info import Statevector",
            "print('is_valid:', Statevector([0.6, 0.7]).is_valid())",
            "qc = QuantumCircuit(1)",
            "try:",
            "    qc.initialize([0.6, 0.7], 0)",
            "except Exception as e:",
            "    print(type(e).__name__, ':', e)",
            "qc = QuantumCircuit(1)",
            "qc.initialize([0.6, 0.7], 0, normalize=True)",
            "print({str(k): float(v) for k, v in Statevector(qc).probabilities_dict(decimals=4).items()})",
            "# output:",
            "# is_valid: False",
            "# QiskitError : 'Sum of amplitudes-squared is not 1, but 0.9219544457292888.'",
            "# {'0': 0.4235, '1': 0.5765}",
          ],
          "Run on 22 December 2026 with Qiskit 2.6.3."
        ),
        example(
          "Fixing (0.6, 0.7) by hand",
          "The squared amplitudes add to 0.36 + 0.49 = 0.85. The norm is √0.85 = 0.92195, which is the number in the error message above, even though the message calls it the sum of squares.",
          "Divide both amplitudes by 0.92195 to get (0.6508, 0.7593). Their squares are 0.4235 and 0.5765, which add to 1 and match the listing’s output.",
          "The unnormalised squares, 0.36 and 0.49, are not probabilities: they add to 0.85, not 1.",
          "Statevector built the object without complaint and only is_valid() reported the problem, while initialize refused it. A program that builds states by hand should call is_valid() or pass normalize=True on purpose, not by accident."
        ),
        h3("Mistake 8: reading the Bloch sphere as ordinary 3D space"),
        p("On the Bloch sphere, |0⟩ and |1⟩, which are orthogonal state vectors, sit at opposite poles, 180° apart, not at right angles. The squared overlap of two pure states whose Bloch vectors make an angle θ is cos²(θ/2)."),
        example(
          "From overlap to angle",
          "|0⟩ and |1⟩: squared overlap 0, so cos²(θ/2) = 0 and θ = 180°.",
          "|0⟩ and |+⟩: squared overlap 0.5, so θ = 90°. They are perpendicular on the sphere although the vectors are not orthogonal.",
          "Angles on the sphere are double the angles between state vectors. The same doubling is why RY(2π), a full turn on the sphere, equals −I on the state vector. I computed the matrix [[−1, 0], [0, −1]]."
        ),
      ],
    },
    {
      id: "entanglement",
      heading: "Entanglement mistakes: signalling and copying",
      blocks: [
        h3("Mistake 9: entanglement sends messages instantly"),
        p("Entangled qubits show correlations no classical model matches, so it is tempting to think that measuring one sends something to the other. A short density-matrix calculation shows that the far side sees nothing."),
        example(
          "Bob cannot tell what Alice did",
          "Take (|00⟩ + |11⟩)/√2 and give Bob the second qubit. His reduced density matrix, the partial trace over Alice’s qubit, is [[0.5, 0], [0, 0.5]], the maximally mixed state. I computed it.",
          "If Alice measures in the Z basis, Bob is left with |0⟩ or |1⟩, each with probability 1/2. I summed the two unnormalised post-measurement states and traced out Alice: [[0.5, 0], [0, 0.5]] again.",
          "If Alice measures in the X basis instead, Bob is left with |+⟩ or |−⟩. The average is once more [[0.5, 0], [0, 0.5]].",
          "Bob’s statistics are identical whatever Alice chooses. The correlation appears only when the two lists of results are compared, and that comparison needs an ordinary classical channel."
        ),
        h3("Mistake 10: copying a qubit with a CNOT"),
        p("With the target in |0⟩, a CNOT copies a classical bit. Beginners expect the same for a qubit. It works for |0⟩ and |1⟩ only."),
        circuit({
          title: "A CNOT ‘copy’ of |+⟩",
          n: 2,
          cols: [[g.H(0)], [g.CX(0, 1)]],
          shots: 1024,
          predict: "Qubit 0 is put in |+⟩ and a CNOT with qubit 1 as target tries to copy it. A true copy |+⟩|+⟩ would give all four keys 00, 01, 10 and 11 with probability 0.25 each. What do you see?",
          explain: "Only 00 and 11, each with probability 0.5; 01 and 10 never appear. The output is the Bell state (|00⟩ + |11⟩)/√2, not two copies. Keys are printed with q0 on the right, but for 00 and 11 the order makes no difference. I checked these probabilities in NumPy with the same bit order. QuantumAtlas simulation.",
        }),
        math(
          [
            "from qiskit import QuantumCircuit",
            "from qiskit.quantum_info import Statevector, state_fidelity",
            "qc = QuantumCircuit(2); qc.h(0); qc.cx(0, 1)",
            "print(round(state_fidelity(Statevector(qc), Statevector.from_label('++')), 4))",
            "# output: 0.5",
          ],
          "Run on 22 December 2026 with Qiskit 2.6.3."
        ),
        example(
          "How far from a copy, for any real input",
          "Feed cos a|0⟩ + sin a|1⟩ into the control. The CNOT gives cos a|00⟩ + sin a|11⟩.",
          "A copy would be the product state with amplitudes cos²a, cos a sin a, cos a sin a and sin²a. The overlap is cos³a + sin³a, so the fidelity is (cos³a + sin³a)².",
          "a = 0 or π/2 (the basis states) gives 1. a = π/8 gives 0.7134. a = π/4, which is |+⟩, gives 0.5, matching the listing. I checked the formula against the matrix calculation at a = π/8 and a = 0.3.",
          "The failure is not a defect of the CNOT. Linearity forbids any unitary that copies two non-orthogonal states, which is the No-Cloning Theorem lesson’s subject. The information is spread across the pair as entanglement and neither qubit holds a copy."
        ),
      ],
    },
    {
      id: "gates",
      heading: "Mistake 11: expecting every operation to be a gate",
      blocks: [
        p("A gate must be reversible: its matrix U satisfies U†U = I, so the input can always be recovered from the output. ‘Set this qubit to 0’, called reset, throws information away, and so does measurement."),
        example(
          "Why reset is not a gate",
          "Write ‘send both |0⟩ and |1⟩ to |0⟩’ as a matrix: M = [[1, 1], [0, 0]].",
          "Then M†M = [[1, 1], [1, 1]], which is not the identity. I computed it. The map is not unitary.",
          "Two different inputs reach the same output, so no operation can undo it. Any proposed operation that merges states is not unitary."
        ),
        p("Qiskit agrees. Its Operator class builds the matrix of a circuit, and it refuses a circuit containing reset, while it happily confirms that two Hadamards make the identity."),
        math(
          [
            "from qiskit import QuantumCircuit",
            "from qiskit.quantum_info import Operator",
            "qc = QuantumCircuit(1); qc.h(0); qc.reset(0)",
            "try:",
            "    Operator(qc)",
            "except Exception as e:",
            "    print(type(e).__name__, ':', e)",
            "qc2 = QuantumCircuit(1); qc2.h(0); qc2.h(0)",
            "print('H·H is identity:', Operator(qc2).equiv(Operator.from_label('I')))",
            "# output:",
            "# QiskitError : 'Cannot apply Operation: reset'",
            "# H·H is identity: True",
          ],
          "Run on 22 December 2026 with Qiskit 2.6.3."
        ),
        p("The practical lesson: if you want the unitary of a circuit for a test, build it from the gate part only. Reset and measurement are channels, described by Kraus operators in the Quantum Channels and Kraus Operators lesson, not by single matrices."),
      ],
    },
    {
      id: "api",
      heading: "Code mistakes: primitives and removed APIs in Qiskit 2.x",
      blocks: [
        h3("Mistake 12: a Sampler run with no measurements"),
        p("IBM’s page on primitive inputs and outputs says the circuits given to a Sampler must include measurement instructions for each qubit to be sampled. Forget them and Qiskit 2.6.3 does not raise an error; it warns and hands back an empty result."),
        math(
          [
            "from qiskit import QuantumCircuit",
            "from qiskit.primitives import StatevectorSampler",
            "qc = QuantumCircuit(2); qc.h(0); qc.cx(0, 1)      # no measurement",
            "res = StatevectorSampler(seed=7).run([qc], shots=1000).result()",
            "print('data fields:', list(res[0].data.keys()))",
            "qc.measure_all()",
            "res = StatevectorSampler(seed=7).run([qc], shots=1000).result()",
            "print('after measure_all:', res[0].data.meas.get_counts())",
            "# output:",
            "# UserWarning: One of your circuits has no output classical registers and so",
            "#   the result will be empty. Did you mean to add measurement instructions?",
            "# data fields: []",
            "# after measure_all: {'11': 498, '00': 502}",
          ],
          "Run on 22 December 2026 with Qiskit 2.6.3, seed=7. The warning was printed to standard error; it is shown here split over two lines."
        ),
        p("A warning scrolls past easily in a notebook, and the failure then appears later as an attribute error when you reach for res[0].data.meas. The register name meas exists only because measure_all created it, which the same IBM page notes."),
        h3("Mistake 13: an Estimator circuit with measurements left in"),
        p("The Estimator works from the state and an observable, so its circuit should end before measurement. If you reuse a Sampler circuit, the reference StatevectorEstimator stops with an error."),
        math(
          [
            "from qiskit import QuantumCircuit",
            "from qiskit.primitives import StatevectorEstimator",
            "from qiskit.quantum_info import SparsePauliOp",
            "qc = QuantumCircuit(2); qc.h(0); qc.cx(0, 1); qc.measure_all()",
            "try:",
            "    StatevectorEstimator().run([(qc, SparsePauliOp('ZZ'))]).result()",
            "except Exception as e:",
            "    print(type(e).__name__, ':', e)",
            "qc2 = qc.remove_final_measurements(inplace=False)",
            "r = StatevectorEstimator().run([(qc2, SparsePauliOp('ZZ'))]).result()",
            "print('without measurements, <ZZ> =', r[0].data.evs)",
            "# output:",
            "# QiskitError : 'Cannot apply instruction with classical bits: measure'",
            "# without measurements, <ZZ> = 0.9999999999999998",
          ],
          "Run on 22 December 2026 with Qiskit 2.6.3."
        ),
        p("The value 0.9999999999999998 is 1 up to floating-point rounding, the exact ⟨ZZ⟩ of a Bell state. How PUBs, broadcasting and precision work is the subject of the Sampler and Estimator Primitives lesson; the two mistakes above are the ones that stop a first program."),
        h3("Mistake 14: copying a tutorial written for Qiskit 0.x or 1.x"),
        p("IBM’s Qiskit 1.0 migration guide states that qiskit.execute, qiskit.Aer and qiskit.BasicAer are not available in 1.0. It names the replacements: transpile followed by backend.run() or a Sampler in place of execute, the qiskit_aer package in place of qiskit.Aer, and an explicitly created BasicProvider in place of BasicAer. The Qiskit 2.0 release notes record the removal of the c_if and condition methods on instructions (superseded by IfElseOp), the BackendV1 model, and the V1 primitive implementations Sampler and Estimator, superseded by StatevectorSampler and StatevectorEstimator."),
        math(
          [
            "from qiskit import QuantumCircuit",
            "for code in ['from qiskit import execute', 'from qiskit import Aer',",
            "             'from qiskit import BasicAer', 'from qiskit.primitives import Sampler']:",
            "    try:",
            "        exec(code); print(code, '-> works')",
            "    except Exception as e:",
            "        print(code, '->', type(e).__name__)",
            "qc = QuantumCircuit(1, 1)",
            "try:",
            "    qc.x(0).c_if(0, 1)",
            "except Exception as e:",
            "    print('x(0).c_if(0, 1) ->', type(e).__name__)",
            "# output:",
            "# from qiskit import execute -> ImportError",
            "# from qiskit import Aer -> ImportError",
            "# from qiskit import BasicAer -> ImportError",
            "# from qiskit.primitives import Sampler -> ImportError",
            "# x(0).c_if(0, 1) -> AttributeError",
          ],
          "Run on 22 December 2026 with Qiskit 2.6.3."
        ),
        ul(
          "Look for the Qiskit version and date on any tutorial before following it, and print qiskit.__version__ at the top of your own scripts.",
          "When an import fails, search the migration guide and release notes for the name, not only the error text.",
          "Treat ImportError on execute or Aer, and AttributeError on c_if, as signs of an old tutorial, not of a broken install."
        ),
      ],
    },
    {
      id: "bits-stats",
      heading: "Reading results: bit order, shot noise and seeds",
      blocks: [
        h3("Mistake 15: reading bitstrings backwards"),
        p("IBM’s bit-ordering guide states that Qiskit follows the little-endian convention by default: qubit 0 is the least significant bit, the rightmost character of a key. Its own example puts X on qubit 1 of a two-qubit circuit and gets {'10': 1024}, read as the integer 2. The same guide warns that conventions differ across tools: BitArray defaults to big-endian, and IBM’s cloud Sampler and Estimator return big-endian results. So the order depends on where the bits came from."),
        diagram("bit-order", "Qiskit’s convention for a three-qubit register with X on qubit 1: the printed key is 010, with qubit 0 rightmost and the highest-numbered qubit leftmost, so its integer value is 2."),
        p("The cure is a one-line round-trip test before you trust any decoding code. Testing Quantum Code builds that test properly, with an X on each qubit in turn; it is not repeated here."),
        h3("Mistake 16: over-reading small differences in counts"),
        p("Each shot is random, so counts scatter. A fair outcome in 1,024 shots has a standard deviation of √(1,024 × 0.25) = 16 counts, 1.56 percentage points. Counts of 489 and 535 are not a fault: the chi-square statistic is (23² + 23²)/512 = 2.07, with a one-degree-of-freedom p-value of 0.15. Counts of 560 and 464 are a different matter: χ² = 9.0 and p = 0.0027. I computed both p-values from the complementary error function, erfc(√(χ²/2))."),
        table(
          ["Shots", "Two-sigma half-width for p = 0.5", "Smallest difference worth discussing"],
          [
            ["100", "±10 percentage points", "about 10 points"],
            ["1,000", "±3.2 points", "about 3 points"],
            ["10,000", "±1.0 point", "about 1 point"],
          ],
          "Computed as 2√(0.25/N). Halving the half-width costs four times the shots."
        ),
        p("Turning these numbers into automated tests, including how to pick tolerances so that a test suite does not fail by chance, is the subject of the statistical sections of Testing Quantum Code."),
        h3("Mistake 17: treating simulator randomness as physical randomness"),
        p("A simulator draws shots from a pseudo-random generator. The StatevectorSampler documentation describes its seed argument as the seed or Generator for random number generation, with a randomly seeded generator used when it is None. With a seed, counts repeat exactly."),
        math(
          [
            "from qiskit import QuantumCircuit",
            "from qiskit.primitives import StatevectorSampler",
            "qc = QuantumCircuit(1); qc.h(0); qc.measure_all()",
            "def counts(seed):",
            "    res = StatevectorSampler(seed=seed).run([qc], shots=1024).result()",
            "    return res[0].data.meas.get_counts()",
            "for s in (11, 11, 12, None, None):",
            "    print('seed', s, counts(s))",
            "# output:",
            "# seed 11 {'0': 532, '1': 492}",
            "# seed 11 {'0': 532, '1': 492}",
            "# seed 12 {'0': 515, '1': 509}",
            "# seed None {'0': 526, '1': 498}",
            "# seed None {'1': 507, '0': 517}",
          ],
          "Run on 22 December 2026 with Qiskit 2.6.3. The two unseeded lines will differ on every run."
        ),
        ul(
          "If two simulator runs give identical counts, a seed is set somewhere. That is not evidence that the circuit is deterministic.",
          "Fix the seed for reproducible tests, and write it down with the results.",
          "A seed controls only the simulator’s generator. Counts from a device come from physical measurements, and no sampler seed fixes them."
        ),
      ],
    },
    {
      id: "noise",
      heading: "Noise mistakes: simulator versus device, scatter versus bias",
      blocks: [
        h3("Mistake 18: expecting a device to match the noiseless simulator"),
        p("On a noiseless simulator the Bell circuit gives only 00 and 11. Readout and gate errors on a device move some shots into 01 and 10. That is noise, not a bug, and the skill is to estimate how much to expect before calling something broken."),
        example(
          "Expected wrong keys from readout error alone (assumed rate)",
          "Assume each qubit’s readout is wrong 2% of the time. This is an illustration, not the value for any particular device; Reading Backend Calibration Data shows how to read per-qubit figures from a backend.",
          "A correct 00 or 11 becomes 01 or 10 when exactly one readout flips: 2 × 0.98 × 0.02 = 0.0392.",
          "In 1,024 shots that is about 40 shots in the wrong keys, with a binomial spread of √(1,024 × 0.0392 × 0.9608) = 6.2. Between about 28 and 52 would be ordinary for this assumed noise.",
          "Gate errors add to this. Noise Models in Simulation shows how to combine both kinds in Aer, and the Bell Test on Real Hardware project compares such a prediction with a noisy simulation of a stored device snapshot."
        ),
        h3("Mistake 19: believing more shots remove noise"),
        p("More shots shrink the random scatter of an estimate. They do nothing to a systematic error, which pushes the answer one way at every shot count. The cleanest example is readout error on ⟨ZZ⟩ for a Bell state, whose exact value is 1."),
        math(
          [
            "from qiskit import QuantumCircuit",
            "from qiskit_aer import AerSimulator",
            "from qiskit_aer.noise import NoiseModel, ReadoutError",
            "nm = NoiseModel()",
            "nm.add_all_qubit_readout_error(ReadoutError([[0.98, 0.02], [0.02, 0.98]]))",
            "qc = QuantumCircuit(2); qc.h(0); qc.cx(0, 1); qc.measure_all()",
            "sim = AerSimulator(noise_model=nm, seed_simulator=2026)",
            "for shots in (1_000, 100_000, 1_000_000):",
            "    c = sim.run(qc, shots=shots).result().get_counts()",
            "    zz = (c.get('00', 0) + c.get('11', 0) - c.get('01', 0) - c.get('10', 0)) / shots",
            "    print(f'{shots:>9,} shots  <ZZ> = {zz:.4f}')",
            "# output:",
            "#     1,000 shots  <ZZ> = 0.9280",
            "#   100,000 shots  <ZZ> = 0.9205",
            "# 1,000,000 shots  <ZZ> = 0.9216",
          ],
          "Run on 22 December 2026 with Qiskit 2.6.3 and Qiskit Aer 0.18.4, seed_simulator=2026, with an assumed 2% symmetric readout error on every qubit."
        ),
        example(
          "Where 0.9216 comes from",
          "A ZZ reading is +1 when the two bits agree and −1 when they differ. Each independent flip with probability p multiplies the expected value by (1 − 2p). Two qubits give (1 − 0.04)² = 0.96² = 0.9216.",
          "The standard deviation of the estimate is √(1 − 0.9216²)/√N: 0.0123 at 1,000 shots, 0.0012 at 100,000 and 0.0004 at a million. I computed these.",
          "The three runs sit 0.5, 0.9 and 0.0 standard deviations from 0.9216. They converge on 0.9216, not on 1. The gap of 0.078 is bias, and no number of shots reduces it.",
          "Removing it needs a model of the error. Error Mitigation in Practice measures the readout assignment matrix and inverts it, and the Readout and Measurement Errors lesson explains the theory."
        ),
        callout("Two kinds of error", "Statistical error shrinks as 1/√N with more shots. Systematic error, from noise or from a bug, stays. If a result is off in the same direction at every shot count, look for a systematic cause."),
      ],
    },
    {
      id: "scale",
      heading: "Scale mistakes: simulator memory, qubit counts and logical qubits",
      blocks: [
        h3("Mistake 20: expecting the simulator to scale"),
        p("The Qiskit Aer documentation states that a state vector of n qubits uses 2ⁿ complex values of 16 bytes each, and that max_memory_mb defaults to the system’s memory size. Memory therefore doubles with each qubit."),
        table(
          ["Qubits", "Amplitudes", "Memory at 16 bytes each"],
          [
            ["20", "1,048,576", "16.8 MB"],
            ["29", "5.37 × 10⁸", "8.6 GB"],
            ["30", "1.07 × 10⁹", "17.2 GB"],
            ["40", "1.10 × 10¹²", "17.6 TB"],
            ["45", "3.52 × 10¹³", "0.56 PB (exactly 2⁴⁹ bytes)"],
            ["50", "1.13 × 10¹⁵", "18.0 PB"],
          ],
          "Computed as 2ⁿ × 16 bytes, decimal units."
        ),
        p("I asked Aer for a 40-qubit state-vector run on the 16 GB machine used for this page. It did not raise a Python exception. The result came back with success equal to False and this status message: “Insufficient memory to run circuit … using the statevector simulator. Required memory: 16777216M, max memory: 16087M”. The required figure is 2⁴⁰ × 16 bytes counted in mebibytes. The mistake inside the mistake is code that calls get_counts() without first checking result.success."),
        example(
          "The largest state vector that fits",
          "With 16,087 MiB available, n qubits fit when 2ⁿ × 16 bytes ≤ 16,087 × 2²⁰ bytes.",
          "log₂(16,087 × 2²⁰ / 16) = 29.97, so n = 29 is the most: 8,192 MiB. Thirty qubits need 16,384 MiB, just over the limit.",
          "At the far end, Häner and Steiger report simulating a 45-qubit circuit on the Cori II supercomputer using 8,192 nodes and 0.5 petabytes of memory. That figure matches 2⁴⁵ × 16 bytes = 2⁴⁹ bytes, which is 0.5 when a petabyte is read as 2⁵⁰ bytes.",
          "Each further qubit doubles the requirement, so a program that works on 12 qubits says nothing about 40. Tensor-network methods, covered in their own lesson, can go further only for circuits with limited entanglement."
        ),
        h3("Mistake 21: judging a machine by its qubit count"),
        p("A headline qubit count says little by itself. What a circuit can do also depends on the error per two-qubit gate, coherence times and connectivity."),
        example(
          "Useful depth from gate error (illustrative rates)",
          "If each two-qubit gate fails independently with probability 1%, a circuit with 100 of them runs without a gate fault with probability 0.99¹⁰⁰ = 0.366. At 0.1% the figure is 0.999¹⁰⁰ = 0.905.",
          "With 200 gates, 1% error gives 0.99²⁰⁰ = 0.134, while 0.5% error gives 0.995²⁰⁰ = 0.367, about the same as 100 gates at 1%. Halving the error roughly doubles the usable gate count at fixed success.",
          "Doubling the number of qubits changes none of these numbers. The rates here are illustrations; Reading Backend Calibration Data shows how to read real ones from a backend."
        ),
        p("A physical qubit is also not a logical qubit. Google Quantum AI and collaborators report a distance-7 surface-code memory that used 101 qubits for one logical qubit, with a logical error of 0.143% per cycle of error correction, an error suppression factor Λ = 2.14 each time the distance rises by two, and a logical lifetime 2.4 times that of their best physical qubit. Those are the authors’ reported values for one experiment posted in 2024. The Path to Fault Tolerance lesson covers how such overheads grow."),
      ],
    },
    {
      id: "speedup",
      heading: "Mistake 22: assuming a quantum speed-up is automatic",
      blocks: [
        p("Quantum algorithms speed up particular problems, and the speed-up can be eaten by the cost of each quantum step. A break-even calculation makes this concrete."),
        example(
          "A square-root speed-up against slow quantum steps (assumed ratio)",
          "Search an unordered list of N = 1,000,000 items. A classical scan needs N/2 = 500,000 checks on average. Grover’s algorithm needs about (π/4)√N = 785 queries. The ratio is 637.",
          "Now assume, purely as an illustration, that one quantum query costs as much time as 10,000 classical checks.",
          "The quantum run then costs 785 × 10,000 = 7.85 million check-equivalents against 500,000. The classical scan wins by a factor of 15.7.",
          "At N = 10⁸, Grover needs 7,854 queries, or 7.85 × 10⁷ check-equivalents, against 5 × 10⁷ classical checks: still 1.57 times slower.",
          "Break-even is where (N/2)/((π/4)√N) = 2√N/π equals the slowness factor. With 10,000 that gives √N = 5,000π and N ≈ 2.47 × 10⁸. Above that size the quantum search wins, by a margin that grows as √N."
        ),
        p("The slowness factor here is made up. The method is what matters: compare a claimed speed-up with the best classical algorithm, at realistic per-step costs, at the problem size you care about. Kinds of Quantum Speedup sorts problems by how large their speed-ups are, and What Quantum Computers Are Bad At lists cases where no speed-up is known."),
        table(
          ["Slowness factor s (assumed)", "Break-even N = (πs/2)²", "Grover queries at break-even"],
          [
            ["100", "2.47 × 10⁴", "123"],
            ["10,000", "2.47 × 10⁸", "12,337"],
            ["1,000,000", "2.47 × 10¹²", "1.23 × 10⁶"],
          ],
          "Computed from 2√N/π = s. Each factor of 100 in slowness moves break-even by a factor of 10,000 in N."
        ),
      ],
    },
    {
      id: "diagnose",
      heading: "A debugging flow: bug, noise or concept?",
      blocks: [
        p("When a result looks wrong, sort the problem into a kind before changing anything."),
        table(
          ["Symptom", "Likely kind", "First check"],
          [
            ["Noiseless simulator gives wrong keys", "Circuit bug or bit-order error", "Exact Statevector probabilities; X on one qubit at a time"],
            ["Sampler result has no meas field", "Missing measurements", "Look for the UserWarning; add measure_all()"],
            ["Estimator raises ‘Cannot apply instruction with classical bits’", "Measurements left in", "remove_final_measurements(inplace=False)"],
            ["ImportError on execute or Aer; AttributeError on c_if", "Old tutorial", "Qiskit 1.0 migration guide and 2.0 release notes"],
            ["Counts wobble from run to run", "Shot noise", "Compare with 2√(0.25/N); add shots"],
            ["Same counts every run", "Seed is set", "Search the code for seed arguments"],
            ["Estimate converges, but not to the exact value", "Systematic error", "Model readout and gate error; mitigate"],
            ["result.success is False", "Resource limit", "Read the status message; check 2ⁿ × 16 bytes"],
          ],
          "Sorting problems before fixing them."
        ),
        p("The common thread is to test small. A circuit on two or three qubits can be checked completely by exact simulation and by hand."),
      ],
    },
    {
      id: "summary",
      heading: "The mistakes at a glance",
      blocks: [
        table(
          ["Mistake", "Correction", "Quick test"],
          [
            ["Superposition is hidden ignorance", "It has definite phase relations", "|+⟩ in the X basis: 1.0 against 0.5 for a mixture"],
            ["All answers are tried at once", "Interference must favour the answer", "Uniform state gives 1/2ⁿ"],
            ["n qubits hold 2ⁿ readable numbers", "At most n bits come out", "Holevo bound"],
            ["Measurement is harmless", "It collapses the state", "H, measure, H gives 0.5 instead of 0"],
            ["A second H adds randomness", "It undoes the first", "H·H = I"],
            ["Z changes Z-basis counts", "Z only changes phase", "H, Z gives 0.5/0.5; H, Z, H gives 1"],
            ["Any amplitudes make a state", "They must be normalised", "is_valid() is False for (0.6, 0.7)"],
            ["Orthogonal means perpendicular on the sphere", "Orthogonal means antipodal", "cos²(θ/2) = 0 gives 180°"],
            ["Entanglement signals", "Bob’s marginal never changes", "Reduced state stays [[0.5, 0], [0, 0.5]]"],
            ["CNOT copies a qubit", "No cloning", "Fidelity with |+⟩|+⟩ is 0.5"],
            ["Every operation is a gate", "Reset and measure are not unitary", "Operator() refuses reset"],
            ["Sampler needs no measurements", "It returns nothing without them", "data fields: []"],
            ["Estimator accepts measured circuits", "It needs the state, not counts", "QiskitError on measure"],
            ["Old tutorial code works", "APIs removed in 1.0 and 2.0", "ImportError, AttributeError"],
            ["Keys read left to right from qubit 0", "Qiskit puts qubit 0 on the right", "X on qubit 1 gives '10'"],
            ["Small count differences mean something", "Scatter is 2√(0.25/N)", "Chi-square p-value"],
            ["Simulator randomness is physical", "It is a seeded generator", "Same seed, same counts"],
            ["Device equals simulator", "Readout and gates add errors", "2 × 0.98 × 0.02 = 3.9% wrong keys"],
            ["More shots remove noise", "Only scatter shrinks", "⟨ZZ⟩ stays at 0.9216"],
            ["Simulators scale", "Memory doubles per qubit", "29 qubits fit in 16 GB, 30 do not"],
            ["More qubits is better", "Error rates set usable depth", "0.99¹⁰⁰ = 0.366"],
            ["Speed-up is automatic", "Overheads move break-even", "2√N/π = slowness factor"],
          ],
          "Twenty-two mistakes, each with a correction and a check that can be run."
        ),
      ],
    },
    {
      id: "problems",
      heading: "Practice problems",
      blocks: [
        check(
          ["A qubit is in |+⟩ and another is a 50/50 mixture of |0⟩ and |1⟩. Which measurement tells them apart, and with what probabilities?", "Measure in the X basis (apply H, then measure). |+⟩ gives ‘+’ with probability |⟨+|+⟩|² = 1. The mixture gives ½|⟨+|0⟩|² + ½|⟨+|1⟩|² = ½ · ½ + ½ · ½ = 0.5."],
          ["What is the probability of a specific bitstring when you measure a uniform superposition of 12 qubits, and how does it compare with guessing?", "1/2¹² = 1/4,096 ≈ 2.44 × 10⁻⁴. A uniformly random classical guess has exactly the same chance, which is why an algorithm needs interference to do better."],
          ["A circuit applies X to qubit 3 of a four-qubit register and measures all qubits. What is the Qiskit counts key, and its integer value?", "Qubit 3 is the leftmost character, so the key is '1000'. Its integer value is 2³ = 8. Bits from IBM’s cloud Sampler, or a BitArray read as big-endian, follow the other convention, so check where the bits came from."],
          ["You run H, measure into clbit 0, H, measure into clbit 1 on one qubit with 1,000 shots. Roughly what counts do you expect, and why?", "About 250 in each of 00, 01, 10 and 11. The first measurement is a fair bit. The second H makes a fresh superposition, so the second bit is also fair and independent of the first. The run on this page gave 227, 254, 271 and 248."],
          ["Why does a Z gate just before a Z-basis measurement leave the counts unchanged, and what single gate would reveal it?", "Z multiplies the |1⟩ amplitude by −1, which leaves every squared magnitude unchanged. A Hadamard between Z and the measurement converts the relative phase into a bit: H Z H |0⟩ = X|0⟩ = |1⟩."],
          ["Normalise the amplitudes (1, 2) and give the probabilities.", "The norm is √(1 + 4) = √5 = 2.236. The normalised amplitudes are (0.4472, 0.8944), with probabilities 0.2 and 0.8. Statevector([1, 2]).is_valid() returns False until you divide by √5."],
          ["A CNOT is applied with control cos a|0⟩ + sin a|1⟩ and target |0⟩. For a = π/6, what is the fidelity of the output with a true copy?", "The fidelity is (cos³a + sin³a)². With cos(π/6) = 0.8660 and sin(π/6) = 0.5: 0.6495 + 0.125 = 0.7745, and 0.7745² = 0.5999. So about 0.60, well short of 1."],
          ["Your Sampler result has no meas field, and you see a UserWarning about empty results. What happened and what is the fix?", "The circuit had no classical register, because it was never measured. StatevectorSampler warned and returned empty data. Call measure_all() (which creates the register named meas) or add measure instructions, then run again."],
          ["A fair outcome shows 560 of 1,024 shots. Is that suspicious?", "Expected 512 each. χ² = (48² + 48²)/512 = 9.0, and the one-degree-of-freedom p-value is erfc(√4.5) = 0.0027. A fair process would do this badly about 3 times in 1,000, so it is worth investigating."],
          ["With an assumed 3% readout error on each qubit, what value of ⟨ZZ⟩ would a Bell state give at a very large number of shots?", "Each qubit multiplies the expectation by (1 − 2 × 0.03) = 0.94, so ⟨ZZ⟩ approaches 0.94² = 0.8836. More shots narrow the scatter around 0.8836 but never move it towards 1."],
          ["Your machine has 64 GiB free for Aer. What is the largest state-vector simulation that fits?", "2ⁿ × 16 bytes ≤ 64 × 2³⁰ bytes gives 2ⁿ ≤ 2³², so n = 32 uses exactly 64 GiB and leaves nothing for the program itself. Plan on 31 qubits (32 GiB) as the practical limit."],
          ["If each quantum query costs as much as 100 classical checks (an assumption), at what list size does Grover’s search break even with a classical scan?", "Set 2√N/π = 100, so √N = 50π = 157.08 and N ≈ 24,674. At that size Grover needs about (π/4)√N ≈ 123 queries, costing about 12,337 check-equivalents, the same as the classical N/2 ≈ 12,337."]
        ),
      ],
    },
  ],
  refs: [
    { title: "Bit ordering in the Qiskit SDK", url: "https://quantum.cloud.ibm.com/docs/guides/bit-ordering", publisher: "IBM Quantum documentation (guides)", note: "Opened 22 December 2026. Checked: the statement that Qiskit follows the little-endian bit ordering convention by default; the two-qubit example with X on qubit 1 giving counts {'10': 1024}, read as the integer 2; that BitArray defaults to big-endian; that IBM’s cloud Sampler and Estimator return big-endian results while Executor returns little-endian results." },
    { title: "Primitive inputs and outputs", url: "https://quantum.cloud.ibm.com/docs/guides/primitive-input-output", publisher: "IBM Quantum documentation (guides)", note: "Opened 22 December 2026. Checked: Sampler circuits must include measurement instructions for each qubit to be sampled; the Estimator PUB holds a circuit, observables, optional parameter values and optional precision; meas is the default register name created by measure_all; evs and stds in the Estimator result." },
    { title: "Qiskit SDK v1.0 feature changes", url: "https://quantum.cloud.ibm.com/docs/guides/qiskit-1.0-features", publisher: "IBM Quantum documentation (guides)", note: "Opened 22 December 2026. Checked: qiskit.execute, qiskit.Aer and qiskit.BasicAer are each stated as not available in v1.0; replacements given as transpile plus backend.run() or the Sampler primitive for execute, the qiskit_aer namespace for Aer, and an explicitly instantiated BasicProvider from qiskit.providers.basic_provider for BasicAer." },
    { title: "Qiskit SDK 2.0 release notes", url: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/release-notes/2.0", publisher: "IBM Quantum documentation (API release notes)", note: "Opened 22 December 2026 (the first 100,000 characters of the page were read). Checked: removal of the condition attribute and the c_if and condition_bits methods on Instruction and Gate, with IfElseOp as the replacement; removal of the BackendV1 model; removal of the V1 primitive implementations Estimator and Sampler, superseded by StatevectorEstimator and StatevectorSampler, while BaseEstimatorV1 and BaseSamplerV1 were kept." },
    { title: "StatevectorSampler (Qiskit API documentation)", url: "https://quantum.cloud.ibm.com/docs/api/qiskit/qiskit.primitives.StatevectorSampler", publisher: "IBM Quantum documentation (Qiskit API)", note: "Opened 22 December 2026. Checked: the seed argument described as the seed or Generator for random number generation, with a randomly seeded default generator when None; default_shots; the class described as a full state-vector implementation of BaseSamplerV2; the note that it is incompatible with mid-circuit measurements. The empty-result warning for unmeasured circuits was observed by running the code on this page, not read on this page." },
    { title: "qiskit_aer.AerSimulator", url: "https://qiskit.github.io/qiskit-aer/stubs/qiskit_aer.AerSimulator.html", publisher: "Qiskit Aer API documentation", note: "Opened 22 December 2026. Checked: an n-qubit state vector uses 2ⁿ complex values of 16 bytes; max_memory_mb sets the maximum memory for quantum states, with default 0 meaning the system memory size. The behaviour of a run that exceeds the limit was observed by running the code on this page." },
    { title: "A fast quantum mechanical algorithm for database search", url: "https://arxiv.org/abs/quant-ph/9605043", publisher: "L. K. Grover, arXiv:quant-ph/9605043 (1996)", note: "Opened 22 December 2026 (abstract page). Checked: the abstract’s statements that a classical algorithm needs to look at a minimum of N/2 names to find one with probability one half, and that the quantum algorithm needs only O(√N) steps. The (π/4)√N iteration count on this page was computed, not taken from the abstract." },
    { title: "Quantum Information, Chapter 10: Quantum Shannon Theory", url: "https://arxiv.org/pdf/1604.07450", publisher: "J. Preskill, lecture notes, arXiv:1604.07450", note: "Opened 22 December 2026 (full text, read in two parts). Checked in Section 10.6.2: the Holevo bound Acc(E) ≤ χ(E), and the sentence that by sending n qubits (d = 2ⁿ) Alice can convey no more than n bits of information, because the entropy of a d-dimensional system is at most log d." },
    { title: "0.5 Petabyte Simulation of a 45-Qubit Quantum Circuit", url: "https://arxiv.org/abs/1704.01127", publisher: "T. Häner and D. S. Steiger, arXiv:1704.01127 (2017)", note: "Opened 22 December 2026 (abstract page). Checked: the authors report simulating a 45-qubit circuit on the Cori II supercomputer using 8,192 nodes and 0.5 petabytes of memory." },
    { title: "Quantum error correction below the surface code threshold", url: "https://arxiv.org/abs/2408.13687", publisher: "Google Quantum AI and collaborators (R. Acharya et al.), arXiv:2408.13687 (2024)", note: "Opened 22 December 2026 (abstract page). Checked the reported values: a 101-qubit distance-7 surface code; logical error suppressed by Λ = 2.14 ± 0.02 when the distance increases by two; 0.143% ± 0.003% error per cycle of error correction; logical lifetime exceeding the best physical qubit’s by a factor of 2.4 ± 0.3." },
  ],
};
