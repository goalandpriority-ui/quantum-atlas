import type { FrameworkGuide } from "@/lib/content/frameworkGuides/types";

// In-depth Cirq guide for /frameworks/cirq. Every documentation page in the
// references was opened on 13 December 2026. Every code example and every
// number described as "our run" was produced that day with cirq-core,
// cirq-google 1.7.0 and qsimcirq 0.22.1 on Python 3.13, on a machine with
// four CPU cores.

const DOC = "https://quantumai.google/cirq";

export const cirqGuide: FrameworkGuide = {
  testedOn: "13 December 2026",
  tested: "cirq-core 1.7.0, cirq-google 1.7.0 and qsimcirq 0.22.1 on Python 3.13",
  sections: [
    {
      id: "cirq-overview",
      heading: "What Cirq asks you to think about",
      paragraphs: [
        "Cirq, Google Quantum AI's Python library, makes the timing and placement of gates visible in the code you write. Qubits are objects that can carry a position on a chip, a circuit is a sequence of time slices called moments, and a device object can check whether a circuit obeys the hardware's rules before anything runs. The payoff is precise control. The cost is that you meet these ideas on your first day rather than after a year.",
        "This guide follows a Cirq program from start to finish: qubits, gates and operations, how moments are filled, how results are labelled and ordered, parameter sweeps, simulation with and without noise, compiling with transformers, routing onto a chip, classical control, moving circuits to other tools, and running against a model of Google hardware. Every example was run for this page, and the output quoted is the output we got.",
        "Installation is one line. The install guide gives python -m pip install cirq and says Cirq currently supports Python 3.12 and later. The PyPI listing for cirq-core 1.7.0, the latest stable release when we checked, states a minimum of Python 3.11, so the documentation is the stricter of the two. The cirq package itself is a bundle: the metadata of version 1.7.0 lists cirq-core, cirq-google, cirq-ionq, cirq-aqt, cirq-pasqal and cirq-web as its dependencies, all at the same version. If you install only cirq-core, the Google-specific module is missing, as we found when we started with cirq-core alone.",
      ],
    },
    {
      id: "cirq-qubits",
      heading: "Qubits, gates and operations",
      paragraphs: [
        "Cirq's introduction makes a point that surprises newcomers: you do not allocate qubits to a circuit. The qubits of a circuit are implicitly defined by the operations in it. There are three common kinds of qubit identifier. NamedQubit is identified by a name. LineQubit is a qubit on a line, and LineQubit.range(n) gives n of them at once, which the introduction describes as a more succinct syntax. GridQubit has a row and a column and is used for chips laid out on a grid; the introduction uses GridQubit(5, 0) for the left-most position on the Sycamore device. The introduction also stresses that there is nothing magical about these types. They are labels, and a circuit built with one kind can be moved to another.",
        "The guide to gates and operations draws a line that the rest of Cirq depends on. A Gate is an effect that can be applied to a collection of qubits. An Operation is what you get when you apply a gate to specific qubits, so cirq.H is a gate and cirq.H(q0) is an operation. Circuits are built from operations. Keeping the two apart explains many error messages, because functions that expect an operation will reject a bare gate and the other way round.",
        "Many Cirq gates are powers. The gates guide explains that cirq.X**0.5 is a square root of X, and that XPowGate(exponent=t) equals cirq.X**t. We printed the unitary of cirq.X**0.5 and got the matrix with entries (1 + i)/2 on the diagonal and (1 − i)/2 off it, which is the standard square root of X. The guide warns that this family's global phase differs from the usual rotation matrix and can be changed with an optional global_shift parameter. Setting global_shift to −0.5 with exponent 1 gave us the matrix with −i off the diagonal, the same as the rotation Rx(π). Global phase never changes a measurement result, but it matters when you compare unitaries, which is why Cirq has an equal_up_to_global_phase helper.",
        "The gates guide describes the common two-qubit gates in words: CZ phases the 11 state, CNOT swaps 11 and 10, SWAP exchanges 01 and 10, and ISWAP does the same with a relative phase of i. Any gate can be turned into a controlled gate with controlled(); the guide's example is that cirq.X.controlled() gives the CNOT gate, and in our run the comparison cirq.X.controlled() == cirq.CNOT returned True. For a gate that is easiest to describe by its matrix, MatrixGate takes a NumPy array directly.",
      ],
      code: [
        {
          title: "Gates, powers and controls",
          code: `import cirq

print(cirq.unitary(cirq.X**0.5).round(3))
# [[0.5+0.5j 0.5-0.5j]
#  [0.5-0.5j 0.5+0.5j]]

print(cirq.X.controlled() == cirq.CNOT)          # True

shifted = cirq.XPowGate(exponent=1, global_shift=-0.5)
print(cirq.unitary(shifted).round(3))
# [[0.+0.j 0.-1.j]
#  [0.-1.j 0.+0.j]]`,
          note: "Run on 13 December 2026 with cirq-core 1.7.0.",
        },
      ],
    },
    {
      id: "cirq-moments",
      heading: "Moments and insert strategies",
      paragraphs: [
        "A Cirq circuit is a list of moments. The circuits guide defines a Moment as a collection of operations, each acting on a different set of qubits, and describes it as one abstract slice of time. Iterating over a circuit gives you its moments, not its operations. Slicing a circuit gives a new circuit made of the selected moments, so circuit[:-1] drops the last moment and circuit[::-1] reverses the order of the moments.",
        "Because time slices are explicit, Cirq has to decide which moment each new operation joins. That choice is the insert strategy, and the circuits guide describes four. EARLIEST, the default for append, scans backward from the end until it finds a moment that touches one of the operation's qubits and places the operation in the moment just after it, so an operation slides as early as it can. NEW puts every inserted operation in a new moment of its own. INLINE tries to add the operation to the moment just before the insert location and makes a new moment only if one of its qubits is already busy there. NEW_THEN_INLINE starts a new moment for the first operation and then inserts the rest with INLINE.",
        "The example below shows the difference on a small case. We started with a circuit containing a single H on qubit 2, then appended H on qubit 0, a CNOT from qubit 1 to qubit 2, H on qubit 1 and X on qubit 0. With EARLIEST, the H on qubit 0 slid into the first moment beside the existing H, and the X on qubit 0 slid back into the second moment beside the CNOT, giving three moments in all. With INLINE there were also three moments, but the placement was different: the H on qubit 0 shared the second moment with the CNOT and the X on qubit 0 sat in the third moment with the H on qubit 1. With NEW, every appended operation got its own moment, giving five.",
        "These differences matter on hardware, where operations in the same moment run at the same time and idle qubits pick up noise. When you want a precise schedule, build it with NEW or by constructing Moment objects yourself. When you want a compact circuit, the default EARLIEST usually does the job, and the align_left transformer described later can compact a circuit after the fact.",
      ],
      code: [
        {
          title: "The same operations, three strategies",
          code: `import cirq

a, b, c = cirq.LineQubit.range(3)
ops = [cirq.H(a), cirq.CNOT(b, c), cirq.H(b), cirq.X(a)]

for strategy in [cirq.InsertStrategy.EARLIEST,
                 cirq.InsertStrategy.INLINE,
                 cirq.InsertStrategy.NEW]:
    circuit = cirq.Circuit(cirq.H(c))
    circuit.append(ops, strategy=strategy)
    print(strategy, len(circuit))
    print(circuit)`,
          note: "Run on 13 December 2026 with cirq-core 1.7.0. EARLIEST and INLINE each gave 3 moments with different placements, and NEW gave 5.",
        },
      ],
    },
    {
      id: "cirq-order",
      heading: "Measurement keys and bit order",
      paragraphs: [
        "Every measurement in Cirq carries a key, given when you call cirq.measure. The simulation guide shows results printed under their keys and shows result.histogram(key=...) returning a Python Counter of outcomes. When one measurement covers several qubits, the histogram turns each outcome into an integer, so a Bell circuit measured with key m reports 0 for 00 and 3 for 11. In our run with a seeded simulator and 1,000 repetitions, the histogram was 512 results of 0 and 488 of 3.",
        "The bit order is the reverse of Qiskit's. The simulation guide says that in a state vector the first qubit's basis values are looped over in the outermost loop, following numpy.kron, which makes the first qubit the most significant bit. The introduction says the same in other words: the first index is the slowest to vary. We checked with a two-qubit circuit that applies X only to qubit 0. The state vector had its single nonzero amplitude at index 2, printed as |10⟩, and measuring both qubits under one key gave the integer 2 every time, with the raw bits [1 0]. In Qiskit the same circuit reads 01. Anyone translating results between the two libraries has to reverse the strings.",
        "The order of qubits is a choice you can make. When qubit_order is not given, the simulation guide says qubits are sorted in ascending order by name, which is what str(qubit) returns. Passing qubit_order fixes the order explicitly, and the introduction notes that any qubit in that list is included in the simulation even if no operation touches it. Fixing qubit_order is a good habit whenever you will compare state vectors from different runs or different circuits.",
      ],
      code: [
        {
          title: "Which bit is which",
          code: `import cirq

q0, q1 = cirq.LineQubit.range(2)
flip = cirq.Circuit(cirq.X(q0))
sv = cirq.Simulator().simulate(flip, qubit_order=[q0, q1]).final_state_vector
print(cirq.dirac_notation(sv))           # |10⟩  (qubit 0 is the left bit)

measured = cirq.Circuit(cirq.X(q0), cirq.measure(q0, q1, key="m"))
result = cirq.Simulator().run(measured, repetitions=5)
print(result.histogram(key="m"))         # Counter({2: 5})
print(result.measurements["m"][0])       # [1 0]`,
          note: "Run on 13 December 2026 with cirq-core 1.7.0.",
        },
      ],
    },
    {
      id: "cirq-run-simulate",
      heading: "run, simulate and parameter sweeps",
      paragraphs: [
        "Cirq separates two questions. The introduction explains that run methods mimic hardware and return sampled measurement results, without giving access to unphysical objects like the wavefunction. simulate methods return the state itself. The simulation guide repeats the point: a run result contains only measurement data and the state vector is hidden, while simulate returns a trial result that includes the final state vector. A circuit given to run needs measurements, or there is nothing to return.",
        "Randomness can be fixed. The simulation guide says you can make results reproducible by passing an integer or a NumPy RandomState as the seed parameter when you create the simulator, and every sampled result quoted on this page was produced that way. For step-by-step debugging, simulate_moment_steps yields the state after each moment along with any measurements so far, which is a direct way to see what each time slice does.",
        "Parameterized circuits use sympy symbols. The introduction calls them placeholder values that are resolved only at run time. A ParamResolver maps names to values, a Sweep is a collection of resolvers, and Linspace produces evenly spaced values. run_sweep returns one result per parameter set, and sample returns a pandas DataFrame in which, according to the introduction, each column is a parameter or measurement key and each row is a repetition.",
        "We swept a single RY rotation over five angles from 0 to π. With 1,000 repetitions per angle, the fraction of 1 outcomes was 0, 0.159, 0.479, 0.872 and 1, close to the exact values of 0, 0.146, 0.5, 0.854 and 1, with the gaps due to sampling. The same sweep through simulate_expectation_values_sweep gave exact expectation values without sampling: Z went 1, 0.707, 0, −0.707, −1 and X went 0, 0.707, 1, 0.707, 0. That method is the Cirq counterpart of an expectation-value primitive, and it is the cheaper route when you need the number rather than the samples.",
      ],
      code: [
        {
          title: "One circuit, five angles",
          code: `import numpy as np, sympy, cirq

theta = sympy.Symbol("θ")
q = cirq.LineQubit(0)
sweep = cirq.Linspace("θ", 0, np.pi, 5)

sampled = cirq.Circuit(cirq.ry(theta)(q), cirq.measure(q, key="z"))
df = cirq.Simulator(seed=3).sample(sampled, params=sweep, repetitions=1000)
print(df.groupby("θ")["z"].mean().round(3))

exact = cirq.Simulator().simulate_expectation_values_sweep(
    cirq.Circuit(cirq.ry(theta)(q)), [cirq.Z(q), cirq.X(q)], sweep)
print(np.round(np.real(exact), 3))`,
          note: "Run on 13 December 2026 with cirq-core 1.7.0. Sampled means: 0, 0.159, 0.479, 0.872, 1. Exact rows: [1, 0], [0.707, 0.707], [0, 1], [−0.707, 0.707], [−1, 0].",
        },
      ],
    },
    {
      id: "cirq-debugging",
      heading: "Watching a circuit one moment at a time",
      paragraphs: [
        "Because a Cirq circuit is a list of moments, the most natural way to debug one is to step through it a moment at a time. The simulation guide describes simulate_moment_steps as an iterator over the circuit that yields a step result after each moment, holding the state at that point and any measurements made so far. It also notes that for simulators without this method you can split the circuit into pieces and simulate them in turn, at some cost in speed.",
        "We stepped through the Bell circuit with a seeded simulator. After the first moment, which holds only the Hadamard, the state printed as 0.71|00⟩ + 0.71|10⟩: qubit 0, the left bit, is in superposition and qubit 1 is untouched. After the second moment, the CNOT, it printed as 0.71|00⟩ + 0.71|11⟩, the Bell state. After the third moment, the measurement, the state had collapsed to |00⟩ and the step's measurements held the key m with the bits 0 and 0. Each line shows one time slice, which makes it easy to see where a circuit first departs from what you meant.",
        "Two smaller habits help as well. Printing a circuit draws it with one column per moment, so the diagram itself shows the schedule, including which operations share a moment. And because slicing a circuit returns a new circuit, simulate(circuit[:2]) gives the state just before the measurement without editing the original; in our run that printed the same 0.71|00⟩ + 0.71|11⟩ as the stepped simulation.",
      ],
    },
    {
      id: "cirq-protocols",
      heading: "Protocols: how Cirq asks objects questions",
      paragraphs: [
        "Much of Cirq works through protocols. The protocols guide models them on Python's own: just as any object with an __iter__ method can be iterated, any Cirq object that implements the right magic method supports a protocol. Each protocol has a SupportsXYZ class that documents the methods involved and an entry function in the cirq namespace. The guide's table lists dozens, including unitary, has_unitary, decompose, inverse, kraus, mixture, measurement_key, resolve_parameters, approx_eq, qasm and to_json.",
        "The two you will use most are cirq.unitary and cirq.decompose. The guide shows cirq.unitary returning the matrix of a gate, or of a whole circuit, and raising an error for an object such as a bare qubit that has no unitary. cirq.decompose, in the guide's words, recursively decomposes a value into operations meeting a criterion. Applied to a three-qubit CCZ operation in our run, it returned 31 operations beginning with T gates on each qubit, which shows how much a single library gate can expand before it reaches gates that hardware understands.",
        "Protocols are also how you make your own objects behave like Cirq's. The gates guide says a custom gate is made by inheriting from cirq.Gate and defining its behaviour, and the protocols guide's error message for cirq.unitary points to the _decompose_ method: an object counts as unitary if it can be decomposed into a list of unitary operations. Implementing the right methods is what lets the rest of Cirq work with your gate.",
      ],
    },
    {
      id: "cirq-simulators",
      heading: "Simulators and their limits",
      paragraphs: [
        "The simulation guide describes Cirq's built-in Python simulators as meant for testing small circuits. cirq.Simulator handles pure states and cirq.DensityMatrixSimulator handles mixed states. For anything larger, the guide's recommendation is plain: for most users we recommend qsim. It describes qsim as recommended for deep circuits with up to 30 qubits, using 8 GB of RAM, and notes that larger circuits are possible but memory roughly doubles with each added qubit. Of the other external simulators it lists, qsimh is designed to spread work across several computers, quimb works through a translation layer, and qFlex is not recommended.",
        "We timed a GHZ circuit, a Hadamard followed by a chain of CNOTs, on a four-core machine. cirq.Simulator in single precision took 0.03 seconds at 20 qubits, 0.42 at 24 and 1.67 at 26. qsimcirq's QSimSimulator took 0.49 seconds at 24 qubits, 2.18 at 26 and 8.95 at 28. Each step of two qubits cost roughly four times as long, as the memory rule predicts. For this shallow circuit on this machine qsim was not faster than the built-in simulator; the guide's recommendation is about deep circuits, so measure on your own workload before deciding.",
        "Memory sets the ceiling in every case. A state vector of n qubits holds 2 to the power n amplitudes, so each added qubit doubles it, and a density matrix holds the square of that number. That arithmetic is why the noisy simulations in the next section stay small.",
      ],
    },
    {
      id: "cirq-noise",
      heading: "Noise: channels, models and two ways to simulate them",
      paragraphs: [
        "Noise in Cirq is described by channels. The noisy simulation guide lists the predefined ones: bit_flip, phase_flip, phase_damp, amplitude_damp, depolarize, asymmetric_depolarize and reset. There are two common ways to add them. Calling with_noise on a circuit inserts a channel after every moment; in our run a three-moment Bell circuit became six moments after with_noise(cirq.depolarize(0.02)). Alternatively, a NoiseModel, or anything that can be converted into one such as a single channel, can be passed to a simulator so that noise is applied as the circuit runs.",
        "The two simulators handle noise differently. The noisy simulation guide says DensityMatrixSimulator can simulate any noisy circuit because it stores the full density matrix. cirq.Simulator can also run noisy circuits, but it samples one Kraus operator each time a channel is applied, a method the guide calls quantum trajectories. Both give the right statistics; they differ in cost. A density matrix needs the square of the memory of a state vector, while trajectories keep the memory of a state vector and pay instead in repetitions.",
        "We ran the noisy Bell circuit both ways with 10,000 repetitions. The density matrix simulator returned 4,849 results of 11, 4,793 of 00, 203 of 01 and 155 of 10. The trajectory simulator returned 4,819 of 00, 4,750 of 11, 225 of 01 and 206 of 10. The two agree within sampling error, and both put about 4% of shots on outcomes the ideal circuit never produces. Without the measurement, the density matrix simulator gave a state with purity 0.877 and fidelity 0.935 with the ideal Bell state, numbers you can only get directly from the density matrix.",
      ],
      code: [
        {
          title: "Noise, two ways",
          code: `import cirq

q0, q1 = cirq.LineQubit.range(2)
bell = cirq.Circuit(cirq.H(q0), cirq.CNOT(q0, q1), cirq.measure(q0, q1, key="m"))
noisy = bell.with_noise(cirq.depolarize(0.02))   # a channel after every moment

dm = cirq.DensityMatrixSimulator(seed=5).run(noisy, repetitions=10_000)
traj = cirq.Simulator(seed=5).run(noisy, repetitions=10_000)
print(dm.histogram(key="m"))     # Counter({3: 4849, 0: 4793, 1: 203, 2: 155})
print(traj.histogram(key="m"))   # Counter({0: 4819, 3: 4750, 1: 225, 2: 206})`,
          note: "Run on 13 December 2026 with cirq-core 1.7.0.",
        },
      ],
    },
    {
      id: "cirq-transformers",
      heading: "Compiling with transformers",
      paragraphs: [
        "Cirq calls its compiler passes transformers. The transformers guide defines a transformer as any callable that satisfies the cirq.TRANSFORMER interface and turns an input circuit into an output circuit. Each one accepts a TransformerContext, which holds common options. Built-in transformers in the guide's list include align_left and align_right, defer_measurements, drop_empty_moments, drop_negligible_operations, eject_phased_paulis, eject_z, expand_composite, merge_k_qubit_unitaries, optimize_for_target_gateset, stratified_circuit and synchronize_terminal_measurements. Because they are plain functions, you chain them yourself, in the order you choose.",
        "The most important is optimize_for_target_gateset, which, according to the guide, converts a circuit into an equivalent one using only gates from a target gateset. It runs the gateset's preprocessing transformers, decomposes the operations and then runs its postprocessing transformers. The guide names CZTargetGateset and SqrtIswapTargetGateset among the targets Cirq provides. We compiled a five-qubit quantum Fourier transform for both. The CZ version had 43 moments, 71 operations and 24 two-qubit gates; the square-root-of-iSWAP version had 43 moments, 76 operations and 24 two-qubit gates. In both cases cirq.equal_up_to_global_phase confirmed the compiled unitary matched the original.",
        "Two context options deserve to be known. Any tag can be made a no-compile marker by adding it to tags_to_ignore, and transformers then leave tagged operations alone, which is how you protect a hand-tuned section of a circuit. And by default a CircuitOperation, Cirq's way of nesting one circuit inside another, is treated as a single operation; setting deep=True in the context makes a transformer recurse into it.",
      ],
      code: [
        {
          title: "Compile for a gateset and check the result",
          code: `import cirq

qs = cirq.LineQubit.range(5)
qft = cirq.Circuit(cirq.qft(*qs))

compiled = cirq.optimize_for_target_gateset(qft, gateset=cirq.CZTargetGateset())
two_qubit = sum(1 for op in compiled.all_operations() if len(op.qubits) == 2)
print(len(compiled), two_qubit)          # 43 moments, 24 two-qubit gates
print(cirq.equal_up_to_global_phase(cirq.unitary(qft), cirq.unitary(compiled), atol=1e-6))  # True`,
          note: "Run on 13 December 2026 with cirq-core 1.7.0.",
        },
      ],
    },
    {
      id: "cirq-routing",
      heading: "Routing onto a chip",
      paragraphs: [
        "A compiled circuit can still use pairs of qubits that are not neighbours on the chip. The routing guide explains that routing in Cirq is done by a transformer class, RouteCQC, which inserts SWAP gates so that every two-qubit operation acts on physically adjacent qubits. It is created with the device's connectivity as a networkx graph. route_circuit returns the routed circuit together with the initial mapping of logical to physical qubits and the permutation caused by the SWAPs. The guide describes the method as a heuristic: it places the qubits with an initial mapper, LineInitialMapper by default, and then chooses SWAPs with a cost function that looks ahead a number of steps set by lookahead_radius.",
        "The guide states two limits. Every operation in the input must already be decomposed into one- and two-qubit operations, so compile first and route second. And the final permutation is not undone for you; undoing it would take SWAPs between qubits that may not be adjacent. The guide checks a routed circuit against the original with a unitary comparison that accounts for the permutation, and validates it against the device.",
        "We routed the CZ-compiled quantum Fourier transform onto a three-by-three grid of qubits. RouteCQC added 6 SWAP gates, giving 47 moments and 77 operations. Every two-qubit operation in the result acted on an edge of the grid, and cirq.testing.assert_circuits_have_same_unitary_given_final_permutation passed when given the swap map. That check is worth copying into your own tests: routing bugs are silent otherwise.",
      ],
      code: [
        {
          title: "Route a compiled circuit onto a 3×3 grid",
          code: `import cirq, networkx as nx

qs = cirq.LineQubit.range(5)
compiled = cirq.optimize_for_target_gateset(
    cirq.Circuit(cirq.qft(*qs)), gateset=cirq.CZTargetGateset())

grid = nx.grid_2d_graph(3, 3)
grid = nx.relabel_nodes(grid, {n: cirq.GridQubit(*n) for n in grid.nodes})

routed, initial_map, swap_map = cirq.RouteCQC(grid).route_circuit(compiled)
swaps = sum(1 for op in routed.all_operations() if isinstance(op.gate, cirq.SwapPowGate))
print(swaps, len(routed))                # 6 swaps, 47 moments
cirq.testing.assert_circuits_have_same_unitary_given_final_permutation(
    routed, compiled.transform_qubits(initial_map), swap_map)`,
          note: "Run on 13 December 2026 with cirq-core 1.7.0. The assertion passed.",
        },
      ],
    },
    {
      id: "cirq-classical",
      heading: "Classical control and nested circuits",
      paragraphs: [
        "Cirq supports operations that depend on earlier measurements. The classical control guide says any operation can be given a classically controlled version with its with_classical_controls method. A string key makes a condition that fires when that measurement returned 1, a sympy expression gives a more general condition, and several conditions combine with AND. The guide says Cirq's built-in simulators support classical control, and warns that simulators or hardware that do not explicitly support it will not be able to run these operations.",
        "We wrote the same reset-by-measurement circuit used in the Qiskit guide: a Hadamard, a measurement under key first, an X controlled on that key, and a second measurement under key second. With 1,000 repetitions the first key read 494 zeros and 506 ones, and the second read 0 every time. The guide also describes the defer_measurements transformer, which for simple cases converts a classically controlled circuit into a purely quantum one; applied to our circuit it kept both measurement keys, and the second key still read 0 on every repetition.",
        "Repeated structure is written with CircuitOperation. The circuits guide says circuits can be nested with it, which makes large, repetitive circuits easier to define and helps serialization, and that a subcircuit must first be frozen into a FrozenCircuit to show it will not change. A CircuitOperation can be repeated, remapped to other qubits and nested to any depth, and mapped_circuit(deep=True) unrolls it. In our run a two-gate frozen circuit repeated three times was a single operation at the top level and six operations once unrolled. The classical control guide adds that a CircuitOperation with repetitions and use_repetition_ids is the only way to create a non-global variable scope within a circuit.",
      ],
      code: [
        {
          title: "Reset by measurement",
          code: `import cirq

q = cirq.LineQubit(0)
circuit = cirq.Circuit(
    cirq.H(q),
    cirq.measure(q, key="first"),
    cirq.X(q).with_classical_controls("first"),   # flip back if we saw 1
    cirq.measure(q, key="second"),
)
result = cirq.Simulator(seed=11).run(circuit, repetitions=1000)
print(result.histogram(key="first"))     # Counter({1: 506, 0: 494})
print(result.histogram(key="second"))    # Counter({0: 1000})`,
          note: "Run on 13 December 2026 with cirq-core 1.7.0.",
        },
      ],
    },
    {
      id: "cirq-interop",
      heading: "OpenQASM, JSON and other formats",
      paragraphs: [
        "The import and export guide lists JSON and OpenQASM 2.0 and 3.0 for both directions, and Quirk for import only. Export uses circuit.to_qasm(version=...) or cirq.qasm with QasmArgs. The guide notes that export defaults to OpenQASM 2.0 and warns that this default may change in the future, so pass the version you want. JSON uses cirq.to_json and cirq.read_json; in our run a Bell circuit survived the round trip and compared equal to the original.",
        "Exporting our Bell circuit to OpenQASM 2.0 produced a file that starts with a comment naming Cirq v1.7.0, includes qelib1.inc, declares a two-qubit register q and a two-bit register named m_m after the measurement key m, and ends with one measure line per qubit. The OpenQASM 3.0 export used stdgates.inc, qubit and bit declarations and the newer assignment syntax for measurements. Neither export contains a barrier, because the Cirq circuit had none.",
        "Import is more limited. The guide says the QASM importer is experimental and supports only a subset of OpenQASM, with qelib1.inc as the only include. It lists opaque gates, barrier, u0, u1 and rzz as unsupported. We confirmed the barrier case: importing a short program with a barrier raised a QasmException reporting an unknown gate barrier. Importing a plain Bell program worked, with measurements keyed c_0 and c_1 after the classical register. The importer lives in cirq.contrib.qasm_import and needs extra dependencies: with plain cirq-core installed the import failed for lack of the ply package, and installing cirq-core[contrib], the extra the install guide names for cirq.contrib, fixed it.",
      ],
    },
    {
      id: "cirq-google",
      heading: "Google devices, the virtual machine and real hardware",
      paragraphs: [
        "Cirq devices check circuits against hardware rules. The introduction says devices can both check that constraints are satisfied and enforce them, and gives the Sycamore rule that a two-qubit gate can only be performed between adjacent qubits. We tried it with cirq_google.Sycamore, which reported 54 qubits. A Sycamore gate between GridQubit(5, 0) and GridQubit(5, 1) passed validation. The same gate between (5, 0) and (5, 2) was rejected with the message that the qubit pair is not valid on the device. A plain CZ between non-adjacent qubits was rejected for a different reason: the error said the operation contains a gate which is not supported by this device object. Validation therefore catches both wrong gates and wrong pairs.",
        "For realistic testing without hardware access, cirq_google offers the Quantum Virtual Machine. Its example notebook says the QVM mimics a particular Google device and builds a NoiseModel from device calibration data saved in Cirq, and that it runs on qsimcirq's simulator. In cirq-google 1.7.0, list_virtual_processors returned rainbow, weber and willow_pink. We created the willow_pink machine with create_default_noisy_quantum_virtual_machine; its device reported 105 qubits. A three-qubit GHZ circuit on adjacent qubits, compiled to the CZ gateset and validated against the device, returned 1,490 results of 000 and 1,416 of 111 out of 3,000, so 96.9% of shots landed on the two ideal outcomes and the rest were spread over the six others. The notebook explains that hardware error mechanisms produce these extra outcomes and that decay from 1 to 0 makes the all-ones result less common, which is what we saw.",
        "Real Google hardware is not open to everyone. The getting-started tutorial for Google's processors says access is currently restricted to those in an approved group, and that you must be in that group before running it. Access goes through the Quantum Engine service in a Google Cloud project with the Quantum Engine API enabled; the tutorial creates an engine for the project, lists processors, picks one and calls get_sampler on it, then runs circuits with the sampler's run method exactly as on a simulator. Authentication uses Google's application default credentials, which the tutorial notes typically need renewing daily. Because the sampler interface is the same, a program tested on the QVM can move to hardware by swapping the sampler.",
      ],
      code: [
        {
          title: "A GHZ circuit on the Willow-pink virtual machine",
          code: `import cirq, cirq_google, qsimcirq

engine = cirq_google.engine.create_default_noisy_quantum_virtual_machine(
    processor_id="willow_pink", simulator_class=qsimcirq.QSimSimulator)
processor = engine.get_processor("willow_pink")
device = processor.get_device()

a, b, c = cirq.GridQubit(0, 6), cirq.GridQubit(0, 7), cirq.GridQubit(0, 8)
ghz = cirq.Circuit(cirq.H(a), cirq.CNOT(a, b), cirq.CNOT(b, c),
                   cirq.measure(a, b, c, key="m"))
ghz = cirq.optimize_for_target_gateset(ghz, gateset=cirq.CZTargetGateset())
device.validate_circuit(ghz)

counts = processor.get_sampler().run(ghz, repetitions=3000).histogram(key="m")
print(counts[0], counts[7])               # 1490 1416 in our run`,
          note: "Run once on 13 December 2026 with cirq-google 1.7.0 and qsimcirq 0.22.1. The sampler was not seeded, so counts differ from run to run; a second run gave 1,518 and 1,387.",
        },
      ],
    },
    {
      id: "cirq-checklist",
      heading: "A checklist for Cirq work",
      paragraphs: [
        "Install cirq rather than cirq-core alone if you need the Google module, and add cirq-core[contrib] if you will import OpenQASM. Fix the simulator seed whenever you want results someone else can reproduce. Decide on qubit_order before comparing state vectors, and remember that Cirq puts the first qubit on the left, the opposite of Qiskit. Check every multi-qubit measurement's key and read histogram integers as binary with that order.",
        "Before going near a device, compile with optimize_for_target_gateset, route with RouteCQC, verify the result with the permutation-aware unitary check, and validate against the device object. Then run against the Quantum Virtual Machine for the processor you are targeting, and only then ask for hardware time. Each step is cheap and each one catches a class of mistakes that is expensive to discover on a real chip.",
      ],
    },
  ],
  refs: [
    { label: "Cirq documentation, Introduction to Cirq", url: `${DOC}/start/intro`, note: "Qubit types, gates versus operations, run versus simulate, qubit order in state vectors, parameter sweeps and device validation." },
    { label: "Cirq documentation, Install", url: `${DOC}/start/install`, note: "pip install cirq, support for Python 3.12 and later, and the cirq-core[contrib] extra." },
    { label: "Cirq documentation, Gates and operations", url: `${DOC}/build/gates`, note: "Gate and Operation, powers and global_shift, common two-qubit gates, controlled() and MatrixGate." },
    { label: "Cirq documentation, Circuits", url: `${DOC}/build/circuits`, note: "Moments, the four insert strategies with EARLIEST as default, slicing, FrozenCircuit and CircuitOperation." },
    { label: "Cirq documentation, Protocols", url: `${DOC}/build/protocols`, note: "How protocols work, the table of protocols, cirq.unitary examples and cirq.decompose." },
    { label: "Cirq documentation, Simulation", url: `${DOC}/simulate/simulation`, note: "Built-in simulators, run versus simulate, histograms, qubit order and kron convention, seeds, and the recommendation of qsim with its 30-qubit and 8 GB guidance." },
    { label: "Cirq documentation, Noisy simulation", url: `${DOC}/simulate/noisy_simulation`, note: "Predefined channels, with_noise, NoiseModel, and density-matrix versus trajectory simulation." },
    { label: "Cirq documentation, Circuit transformers", url: `${DOC}/transform/transformers`, note: "The transformer interface, TransformerContext, built-in transformers, optimize_for_target_gateset, tags_to_ignore and deep." },
    { label: "Cirq documentation, Qubit routing", url: `${DOC}/transform/routing_transformer`, note: "RouteCQC, its inputs and outputs, lookahead_radius and its limits." },
    { label: "Cirq documentation, Classical control", url: `${DOC}/build/classical_control`, note: "with_classical_controls, simulator support, defer_measurements and scoped repetition with CircuitOperation." },
    { label: "Cirq documentation, Import and export circuits", url: `${DOC}/build/interop`, note: "JSON, OpenQASM 2.0 and 3.0 and Quirk; the experimental QASM importer and its unsupported features." },
    { label: "Cirq documentation, QVM basic example", url: `${DOC}/simulate/qvm_basic_example`, note: "The Quantum Virtual Machine, its processors and its noise model built from calibration data." },
    { label: "Cirq documentation, Getting set up to use Google's quantum processors", url: `${DOC}/tutorials/google/start`, note: "Access restricted to an approved group, the Quantum Engine service and the processor sampler." },
    { label: "cirq-core on PyPI", url: "https://pypi.org/project/cirq-core/", note: "Version 1.7.0, released 29 June 2026, Apache-2.0, requires Python 3.11 or later." },
  ],
};
