import type { FrameworkGuide } from "@/lib/content/frameworkGuides/types";

// In-depth pytket guide for /frameworks/pytket. Every page in the references
// was opened on 13 December 2026. Every code example and every number
// described as "our run" was produced that day with pytket 2.18.5,
// pytket-qiskit 0.79.0 and qiskit-aer 0.18.4 on Python 3.13, on local
// simulators only. No Quantinuum, IBM or other cloud account was used.

const UG = "https://tket.quantinuum.com/user-guide/_sources/manual";

export const pytketGuide: FrameworkGuide = {
  testedOn: "13 December 2026",
  tested: "pytket 2.18.5 with pytket-qiskit 0.79.0 and qiskit-aer 0.18.4 on Python 3.13, local simulators only",
  sections: [
    {
      id: "pt-overview",
      heading: "What TKET and pytket are",
      paragraphs: [
        "TKET is a quantum compiler, and pytket is the Python package you use to drive it. The project's GitHub repository describes itself as the source code for the TKET quantum compiler, Python bindings and utilities, and its README says TKET, pronounced \"ticket\", is a high-performance quantum compiler, with pytket as its Python interface. The compiler itself is written in C++, and pytket wraps it so that you work in ordinary Python. Quantinuum develops it, and the PyPI page for pytket describes it as a module for interfacing with TKET, a quantum computing toolkit and optimising compiler developed by Quantinuum.",
        "The word compiler is the key to understanding pytket. Most frameworks on this site start from a language for writing circuits and add compilation as a step on the way to hardware. pytket starts from the other end. A circuit you build, or import from another framework, is treated as input to a long chain of transformations: rewriting gates into the ones a device supports, moving logical qubits onto physical ones, inserting swaps where two qubits are not connected, and removing or merging gates so that fewer operations reach noisy hardware. The older TKET user manual lists these jobs among its features, together with converting circuits between frameworks, phase gadget synthesis, and term sequencing for Trotterisation.",
        "That design has a practical consequence. You can use pytket on its own, writing circuits in its API and running them through one of its backends, and this guide shows how. But a lot of people use it next to another framework, bringing circuits in from Qiskit, optimising and routing them with TKET, and running them wherever they like. If you already know Qiskit or Cirq, think of pytket as a second compiler you can call on, with its own circuit format in the middle.",
        "This guide covers installation and the extension packages, building circuits and the half-turn convention for angles, running circuits through a backend, the bit order of results, compilation passes and predicates, the optimisation levels, placement and routing on a device's connectivity, rebasing to a gate set, symbolic circuits, boxes and conditional gates, moving circuits to and from OpenQASM and Qiskit, noisy simulation, the hardware you can reach, and where TKET came from. Every code example was run for this page, and the output we quote is the output we got. The simulator examples pass a fixed seed, so you should get the same counts if your versions match ours.",
      ],
    },
    {
      id: "pt-install",
      heading: "Installing pytket and choosing extensions",
      paragraphs: [
        "The core package installs with pip install pytket. Its PyPI page lists version 2.18.5, released on 8 October 2026, under the Apache 2 licence, and requires Python 3.10 or later. The getting-started page of the API documentation says the install brings the TKET compiler binaries as well as the Python package, and that pytket works with 64-bit Python 3.10, 3.11, 3.12 and 3.13 on Linux, macOS 13.0 or later, and Windows. Nothing in the core package needs an account or a network connection.",
        "The core package can build, inspect, compile and convert circuits, but it does not include a simulator you would normally run experiments on. Backends come from separate extension packages, each named pytket- followed by the system it connects to. The getting-started page says that running circuits on platforms from different providers goes through these extension modules, and the extensions page of the API documentation lists eight that are actively maintained: pytket-braket, pytket-iqm, pytket-qir, pytket-qiskit, pytket-quantinuum, pytket-cutensornet, pytket-qulacs and pytket-qujax.",
        "The same page carries a warning that matters if you follow older tutorials. It lists seven extensions as unmaintained, with no active maintenance planned: pytket-cirq, pytket-pennylane, pytket-pyquil, pytket-pysimplex, pytket-pyzx, pytket-stim and pytket-quest. Their source stays archived on Quantinuum's GitHub organisation and the packages stay on PyPI, so pip will still install them, but you should not build anything new on them. The release notes for pytket 2.17.0 include an entry removing links to deprecated extensions from the documentation.",
        "For learning, the extension you want first is pytket-qiskit, which provides simulators based on Qiskit Aer and converters between Qiskit and pytket circuits. Its PyPI page lists version 0.79.0, released on 15 October 2026, requiring Python 3.11 or later. One detail is easy to miss: the page says that to use the Aer simulators you install the extra with pip install pytket-qiskit[aer]. The same page warns that qiskit_aer is no longer actively maintained and will not be compatible with the most recent Python versions. So if you plan to use the Aer simulators, a Python version that is not the very newest is the safer choice.",
        "A sensible first environment is therefore a virtual environment on Python 3.11, 3.12 or 3.13, with pytket and pytket-qiskit[aer] installed. Every example on this page runs in that setup without any account.",
      ],
    },
    {
      id: "pt-circuits",
      heading: "Building circuits, and why angles are in half-turns",
      paragraphs: [
        "A circuit is a Circuit object. The circuit chapter of the user guide explains that Circuit(4, 2) creates a circuit with 4 qubits and 2 classical bits, and gates are added by methods named after them: H, X, CX, Rz and so on. Each method returns the circuit, so calls can be chained, as in Circuit(2).H(0).CX(0, 1). For gates with several qubits the controls come first and the targets after, and for parametrised gates the parameters come before the qubits, so Rz(0.5, 1) is a rotation of 0.5 on qubit 1.",
        "The 0.5 in that example is the first thing that surprises people coming from other frameworks. The user guide states that the unit for all angular parameters is the half-turn, where one half-turn equals pi radians. So Rz(0.5) is a rotation by pi/2, Rx(1) is a rotation by pi, and Rz(0.25) is pi/4, the T gate up to a phase. The example below prints the matrices so you can see it for yourself. If you copy an angle from a Qiskit or Cirq circuit written in radians into pytket without dividing by pi, the circuit will still run, it will just be wrong. The converters described later do this division for you; hand-written code does not.",
        "You can inspect a circuit in several ways. get_commands() returns the operations in order, n_gates counts them, depth() gives the number of layers, and n_2qb_gates() counts two-qubit gates, the number most compilation work tries to reduce. In our run of the example, the four gates had depth 3 and two of them used two qubits. Notice in the output that the commands are listed in an order that respects dependencies rather than exactly the order you typed: the CRz on qubits 0 and 2 is listed before the Rz on qubit 1. The order respects the dependencies between gates, so gates on different qubits can be listed in a different order from the one you wrote.",
        "Qubits and bits do not have to be numbered from zero in one register. The user guide describes UnitIDs and registers: each qubit has a register name and an index, you can add named registers with add_q_register and add_c_register, and indices do not need to be contiguous. One consequence surprised us when we first saw it. The qubits of a circuit are listed in sorted order of their names, so a register called anc comes before one called q, whatever order you created them in. This matters later, because the order of bits in results follows the same rule.",
      ],
      code: [
        {
          title: "Circuits, half-turn angles and named registers",
          code: `import numpy as np
from pytket import Circuit, Qubit

c = Circuit(3, 2)                 # 3 qubits, 2 classical bits
c.H(0).CX(0, 1).Rz(0.5, 1).CRz(0.25, 0, 2)
print(c.get_commands())
print(c.n_gates, c.depth(), c.n_2qb_gates())

# Angles are in half-turns: Rz(0.5) is a quarter turn (pi/2 radians)
print(np.round(Circuit(1).Rz(0.5, 0).get_unitary(), 3))
# Rx(1) is a half turn, which is X up to a global phase
print(np.round(Circuit(1).Rx(1, 0).get_unitary(), 3))

# Named registers are sorted by name, not by the order you added them
d = Circuit()
q = d.add_q_register("q", 2)
anc = d.add_q_register("anc", 1)
m = d.add_c_register("m", 1)
d.H(q[0]).CX(q[0], anc[0]).Measure(anc[0], m[0])
print(d.qubits)`,
          note: "Our run printed the commands as H, CX, CRz(0.25) and Rz(0.5), then 4 3 2 for the gate count, depth and two-qubit gate count. The Rz(0.5) matrix had diagonal entries 0.707-0.707j and 0.707+0.707j, a rotation by pi/2. The Rx(1) matrix had -1j off the diagonal, which is X times a global phase of -i. The qubit list came out as anc[0], q[0], q[1].",
        },
      ],
    },
    {
      id: "pt-backends",
      heading: "Running a circuit: compile, process, retrieve",
      paragraphs: [
        "In pytket you run circuits through a Backend. The backend chapter of the user guide describes a backend as a connection to some co-processor instance, which can be quantum hardware or a simulator, and says the interface supports a workflow of generate, compile, process, retrieve and interpret. Every backend from every extension follows the same pattern, which is the main reason to learn it carefully once.",
        "Compiling comes first, and it is not optional. Each backend has a list of required predicates, conditions a circuit must satisfy before the backend will accept it. For the Aer simulator in our run these were NoSymbolsPredicate, GateSetPredicate and MaxNQubitsPredicate: no unassigned symbols, only gates the simulator supports, and no more qubits than it allows. valid_circuit checks all of them. get_compiled_circuit runs the backend's own recommended compilation pass, which the user guide says will try to solve all of the remaining constraints when possible, though it cannot fix every restriction a device has on measurements or conditional gates. In our run the compiled Bell circuit used a TK1 gate in place of the Hadamard. TK1 is TKET's general single-qubit gate, and its docstring defines TK1(a, b, c) as Rz(a) Rx(b) Rz(c), with angles again in half-turns.",
        "Processing comes next. process_circuit submits one circuit with a number of shots and returns a ResultHandle immediately; process_circuits does the same for a list. The user guide explains that submission is asynchronous: circuit_status reports progress, get_result returns at once if the job has finished and otherwise waits for it, and cancel stops a job you no longer need. run_circuit, which the getting-started example uses, submits a circuit and returns its result in one call. On a local simulator the difference hardly shows, but on a remote device you can submit a batch, close your notebook, and pick the results up later. The user guide notes that some backends have persistent handles, so a handle can be stored and its results fetched from another instance of the same backend in a later session.",
        "Results come back as a BackendResult. get_counts() returns a Counter that maps tuples of bits to the number of shots that gave them, and the user guide notes that only non-zero outcomes appear as keys. get_shots() returns a table with one row per shot in the order they were run, which is what you want for anything that depends on the sequence of shots rather than only their totals. probs_from_counts in pytket.utils turns counts into probabilities.",
        "The Aer backend accepts a seed keyword when you process circuits; its docstring lists seed and postprocess as the supported keyword arguments. With seed=7 our Bell run gave 514 of (0, 0) and 486 of (1, 1), and running it again with the same seed gave exactly the same numbers. Fixing a seed is the easiest way to make a notebook or a test reproducible, and it is something not every framework's local simulator offers.",
      ],
      code: [
        {
          title: "The backend workflow with the Aer simulator",
          code: `from pytket import Circuit
from pytket.circuit import BasisOrder
from pytket.extensions.qiskit import AerBackend

backend = AerBackend()
bell = Circuit(2).H(0).CX(0, 1).measure_all()

compiled = backend.get_compiled_circuit(bell)      # optimisation_level=2 by default
print(compiled.get_commands())

handle = backend.process_circuit(compiled, n_shots=1000, seed=7)
print(backend.circuit_status(handle).status)
print(backend.get_result(handle).get_counts())

# The same seed gives the same counts
again = backend.run_circuit(compiled, n_shots=1000, seed=7)
print(again.get_counts())

# Bit order: X on qubit 0 only
x = backend.get_compiled_circuit(Circuit(2).X(0).measure_all())
r = backend.run_circuit(x, n_shots=10, seed=1)
print("ILO", r.get_counts())
print("DLO", r.get_counts(basis=BasisOrder.dlo))`,
          note: "Our run printed the compiled circuit as TK1(0.5, 0.5, 0.5), CX and two measurements, then a status of COMPLETED in one run and RUNNING in another, because submission is asynchronous and the status check can come before the simulation finishes. Next came Counter({(0, 0): 514, (1, 1): 486}) twice. The bit-order lines are explained in the next section.",
        },
      ],
    },
    {
      id: "pt-bitorder",
      heading: "Reading results: the bit order",
      paragraphs: [
        "Every framework has to decide which bit comes first when it writes down a measurement result, and pytket's default is the opposite of Qiskit's. The backend chapter of the user guide says that by default readouts are given in Increasing Lexicographical Order, ILO, sorted by the UnitID of each bit: register names in alphabetical order, then indices in increasing order. So in a result tuple, c[0] comes first, then c[1], and so on. The opposite convention is Decreasing Lexicographical Order, DLO, which the user guide says is the order Qiskit and pyQuil use natively.",
        "The last lines of the previous example show both. The circuit flips only qubit 0. With the default ILO, the counts are (1, 0): ten shots, with the flipped bit first. Asking for get_counts(basis=BasisOrder.dlo) gives (0, 1), with the flipped bit last, which is how Qiskit would print the same outcome as the string 01. Neither is wrong, but mixing them is the most common source of confusing results when people move between frameworks. If you compare a pytket result with a Qiskit one, convert one of them explicitly rather than reading tuples and strings side by side.",
        "Statevectors and unitaries follow a related rule. The user guide states that every statevector and unitary in pytket uses a big-endian encoding, so the first qubit is the most significant. For two qubits with qubit 0 flipped, the state |10> in pytket's ordering is basis index 2, and that is where pytket puts the amplitude of 1. The guide also notes that reading little-endian, ILO-LE, gives the same result as DLO-BE for statevectors and unitaries, which is just another way of saying that reversing the qubit order and reversing the endianness cancel out.",
        "Because of the register sorting rule from the circuits section, the order of bits in a result is also alphabetical by register name. If you measure into registers called result and anc, the anc bits come first. Naming registers so that their alphabetical order matches the order you want to read them in saves a lot of confusion.",
      ],
    },
    {
      id: "pt-passes",
      heading: "Compilation passes and predicates",
      paragraphs: [
        "Compilation in pytket is built from passes. The compiler chapter of the user manual explains that passes inherit from BasePass, and that the main functionality is the apply() method, which transforms a circuit in place. Applying a pass returns a Boolean, and the circuit object you passed in is modified, so copy it first if you want to compare before and after. Every pass also has pre-conditions and post-conditions expressed as predicates, so pytket can tell which constraints a pass needs and which ones it might break.",
        "Predicates are the other half of the system. The compiler chapter describes a predicate as a test you can construct on its own and impose on a circuit: does it use only certain gates, does it respect a device's connectivity, does it measure in the middle. A CompilationUnit wraps a circuit together with a list of predicates; check_all_predicates() tells you whether they all hold, and passes can be applied to the unit instead of the bare circuit so that the unit also records where each qubit ended up. Backends use exactly this machinery: their required predicates are what valid_circuit checks.",
        "There are many passes, and the docstrings in the installed package describe each one. RemoveRedundancies removes gate-inverse pairs, merges rotations, removes identity rotations and removes redundant gates before measurement, and its docstring says it does not add any new gate types. CliffordSimp applies rewrite rules for simplifying sequences of Clifford gates and produces a circuit of TK1 gates and a chosen two-qubit gate. FullPeepholeOptimise performs peephole optimisation including resynthesis of 2- and 3-qubit gate sequences, and converts to a circuit containing only TK1 and either CX or TK2. The compiler chapter adds an important warning: FullPeepholeOptimise assumes no device constraints by default, so it will not generally preserve the gate set or connectivity of the circuit you give it. It is an optimisation step, not a finishing step.",
        "To see what these do, we built a random four-qubit circuit of 40 gates, six of them CNOTs, with a depth of 15, and applied each pass to a fresh copy. RemoveRedundancies took it down to 35 gates without changing the two-qubit count or depth, because it only removes things that are plainly redundant. CliffordSimp took it to 15 gates, four of them CNOTs, with depth 7. FullPeepholeOptimise did slightly better at 13 gates, four CNOTs and depth 6, and replaced every single-qubit gate with TK1. Two CNOTs out of six removed is a real saving on hardware where each two-qubit gate is a significant source of error.",
        "Passes can be combined. SequencePass runs a list of passes in order, and the user manual says it checks that they are compatible. RepeatPass repeats a pass until it stops changing the circuit; the manual warns that it can loop forever if two passes undo each other's work, and recommends RepeatWithMetricPass, which repeats only while a metric such as the CNOT count keeps going down. CustomPass wraps your own Python function that takes a circuit and returns a new one, and its docstring is honest that it is the caller's responsibility to provide a valid transform. The release notes for pytket 2.18.3 record that RemoveRedundancies was inserted at the beginning of FullPeepholeOptimise, a reminder that exact gate counts can change between versions.",
      ],
      code: [
        {
          title: "Three passes on the same random circuit",
          code: `import random
from pytket import Circuit
from pytket.passes import RemoveRedundancies, CliffordSimp, FullPeepholeOptimise

random.seed(3)
big = Circuit(4)
for _ in range(40):
    kind = random.choice(["h", "cx", "t", "s", "rz"])
    q = random.randrange(4)
    if kind == "h":
        big.H(q)
    elif kind == "t":
        big.T(q)
    elif kind == "s":
        big.S(q)
    elif kind == "rz":
        big.Rz(random.choice([0.25, 0.5, 0.125]), q)
    else:
        p = random.randrange(4)
        while p == q:
            p = random.randrange(4)
        big.CX(q, p)

print("start", big.n_gates, big.n_2qb_gates(), big.depth())
for name, p in [("RemoveRedundancies", RemoveRedundancies()),
                ("CliffordSimp", CliffordSimp()),
                ("FullPeepholeOptimise", FullPeepholeOptimise())]:
    x = big.copy()
    p.apply(x)                      # passes change the circuit in place
    gates = sorted({cmd.op.type.name for cmd in x.get_commands()})
    print(name, x.n_gates, x.n_2qb_gates(), x.depth(), gates)`,
          note: "Our run printed start 40 6 15, then RemoveRedundancies 35 6 15 with the gates CX, H, Rz, S and T, CliffordSimp 15 4 7 with CX and TK1, and FullPeepholeOptimise 13 4 6 with CX and TK1. The numbers are gate count, two-qubit gate count and depth.",
        },
      ],
    },
    {
      id: "pt-levels",
      heading: "Optimisation levels and the default pass",
      paragraphs: [
        "You rarely need to assemble passes yourself to get a good result, because every backend has a default_compilation_pass, and get_compiled_circuit runs it. The user manual describes three levels: level 0 just solves the constraints as simply as possible with no optimisation, level 1 adds basic optimisations, and level 2 extends to more intensive optimisations that can take longer on large circuits. The docstring of the base Backend class in the installed package says the same and adds that level 2 is the default.",
        "Some backends offer a fourth level. The docstring of the IBM backend's default pass in pytket-qiskit 0.79.0, which the Aer backend's docstring points to, describes level 3 as re-synthesising the circuit using GreedyPauliSimp, and warns that it removes any barriers while optimising. The GreedyPauliSimp docstring explains that it converts the circuit into a graph of Pauli gadgets and resynthesises them with a greedy algorithm, and it carries its own warning that it does not preserve the global phase of the circuit. Global phase never changes measurement results, but it matters if the circuit is later used as a controlled sub-circuit.",
        "We compared the levels on a circuit made of Pauli exponentials, the kind you get when you simulate the time evolution of a small spin chain by Trotterisation: three steps of three ZZ terms and four X terms on four qubits, each term added as a PauliExpBox. At level 0 the compiled circuit had 67 gates, 18 of them two-qubit gates, with depth 31. Levels 1 and 2 both gave 34 gates and depth 23, with the same 18 two-qubit gates. Level 3 gave 36 gates and the lowest depth, 21, again with 18 two-qubit gates. The lesson is not that one level always wins, but that the levels are cheap to try. Compile at each one, look at the metric that matters for your hardware, and pick.",
        "Compilation time is the price of higher levels. On circuits this small every level finished in a fraction of a second in our runs, but the user manual's warning about level 2 taking longer on large circuits is worth remembering when you compile hundreds of qubits or thousands of gates.",
      ],
      code: [
        {
          title: "Comparing optimisation levels on a Trotter circuit",
          code: `from pytket import Circuit
from pytket.circuit import PauliExpBox
from pytket.pauli import Pauli
from pytket.extensions.qiskit import AerBackend

I, X, Z = Pauli.I, Pauli.X, Pauli.Z
terms = [([Z, Z, I, I], 0.1), ([I, Z, Z, I], 0.1), ([I, I, Z, Z], 0.1),
         ([X, I, I, I], 0.2), ([I, X, I, I], 0.2), ([I, I, X, I], 0.2), ([I, I, I, X], 0.2)]

trotter = Circuit(4)
for _ in range(3):                      # three Trotter steps
    for paulis, t in terms:
        trotter.add_pauliexpbox(PauliExpBox(paulis, t), [0, 1, 2, 3])
trotter.measure_all()

backend = AerBackend()
for level in (0, 1, 2, 3):
    out = backend.get_compiled_circuit(trotter, optimisation_level=level)
    print(level, out.n_gates, out.n_2qb_gates(), out.depth())`,
          note: "Our run printed 0 67 18 31, 1 34 18 23, 2 34 18 23 and 3 36 18 21: level, gate count, two-qubit gate count and depth.",
        },
      ],
    },
    {
      id: "pt-routing",
      heading: "Placement and routing on a device",
      paragraphs: [
        "Many devices do not connect every qubit to every other one: a two-qubit gate is only allowed between certain pairs. A circuit that asks for a CNOT between two qubits that are not connected has to be changed before it can run, and doing that well is one of the things TKET was designed for.",
        "The compiler chapter of the user manual splits the job in two. Placement is the initial mapping from the circuit's logical qubits to the physical qubits of the device. Routing then inserts gates to reduce non-local operations to sequences of valid local ones. DefaultMappingPass combines both; its docstring says it relabels the circuit's qubits to the nodes of an Architecture, routes the circuit to that architecture's connectivity graph, ignores the direction of edges, and uses GraphPlacement for the initial mapping. An Architecture is simply a list of connected pairs. For a real backend you do not build it yourself: the user manual says connectivity and noise data are exposed through backend.backend_info.",
        "Our example uses four qubits in a line, 0-1-2-3, and a circuit whose CNOTs form a triangle among qubits 0, 1 and 2 plus two more links to qubit 3. No placement can make all of those pairs neighbours on a line, so routing has to add something. After DefaultMappingPass the compilation unit's predicate check flipped from False to True, and the routed circuit contained one SWAP and one BRIDGE. A BRIDGE is a three-qubit operation that acts as a CNOT between its first and third qubits, passing through the middle one without moving anything; we checked that its matrix is identical to that of a CNOT from the first qubit to the third. The final map showed that logical qubits q[0] and q[1] had swapped physical places by the end of the circuit, which is the SWAP at work.",
        "The cost shows up when you rebase to plain CNOTs. The original circuit had five CNOTs. After routing and rebasing to CX and TK1 it had eleven: four of the originals, three for the SWAP and four for the BRIDGE, counts we confirmed by rebasing a lone SWAP and a lone BRIDGE. More than doubling the two-qubit gate count is typical when a circuit's interaction pattern does not fit the hardware, and it is why the order of compilation steps matters. Optimise before routing so that there are fewer gates to route, and choose the qubit layout of your algorithm, where you can, to match the device.",
        "Two details trip people up. First, results come back in terms of the original bits, but intermediate statevectors and unitaries of a routed circuit are in terms of physical nodes, and the circuit may carry an implicit permutation of qubits at the end. The circuit chapter of the user guide warns that the OpenQASM converters ignore implicit qubit permutations, so if you export a routed circuit to QASM, the meaning of the output qubits can differ from what you expect. Second, the 2.18.5 release notes include a fix for a crash in the LexiRoute lookahead on classical vertices, one of several routing fixes that make it worth staying on a recent version.",
      ],
      code: [
        {
          title: "Routing a circuit onto four qubits in a line",
          code: `from pytket import Circuit, OpType
from pytket.architecture import Architecture
from pytket.passes import DefaultMappingPass, AutoRebase
from pytket.predicates import CompilationUnit, ConnectivityPredicate

line = Architecture([(0, 1), (1, 2), (2, 3)])     # four qubits in a line
circ = Circuit(4).H(0).CX(0, 1).CX(1, 2).CX(0, 2).CX(0, 3).CX(1, 3).measure_all()

cu = CompilationUnit(circ, [ConnectivityPredicate(line)])
print(cu.check_all_predicates())                    # not yet valid
DefaultMappingPass(line).apply(cu)
print(cu.check_all_predicates())                    # now valid

routed = cu.circuit
print(routed.n_gates_of_type(OpType.SWAP), routed.n_gates_of_type(OpType.BRIDGE))
print(cu.final_map)

cx_only = routed.copy()
AutoRebase({OpType.CX, OpType.TK1}).apply(cx_only)
print(circ.n_gates_of_type(OpType.CX), "->", cx_only.n_gates_of_type(OpType.CX))`,
          note: "Our run printed False, True, then 1 1 for one SWAP and one BRIDGE, then a final map in which q[0] ends on node[2] and q[1] on node[1], and finally 5 -> 11 for the CNOT count before and after.",
        },
      ],
    },
    {
      id: "pt-rebase",
      heading: "Gate sets and rebasing",
      paragraphs: [
        "Each quantum computer supports a small set of native gates, and every other gate has to be rewritten in terms of them. In pytket this is called a rebase. AutoRebase takes a set of gate types and, in the words of its docstring, attempts to generate a rebase pass automatically for the given target gate set, using known decompositions of the two-qubit gate and of TK1 into that set. The compiler chapter of the user manual notes that for some gate sets you do not even need to specify the decompositions yourself.",
        "In our runs, AutoRebase with the gate set {CZ, Rz, Rx} rewrote the 40-gate random circuit from the passes section entirely into those three gates, and a GateSetPredicate for that set flipped from False on the original to True on the result, with six two-qubit gates, now CZ instead of CX. The docstring adds that measurements and resets are always allowed, that conditional operations may be present, and that Phase gates may be introduced to keep track of global phase.",
        "When no known decomposition exists, AutoRebase raises an error rather than guessing. Asking it to rebase to the single gate Rz, which cannot express anything that is not diagonal, failed in our run with RuntimeError: No known decomposition from TK1 to available gateset. The docstring suggests RebaseCustom in that case, where you provide the decompositions yourself.",
        "TKET has two general-purpose gates that appear throughout compiled circuits. TK1 is the general single-qubit rotation, Rz(a) Rx(b) Rz(c) in half-turns, and TK2 is a general two-qubit interaction. Several passes, including FullPeepholeOptimise and CliffordSimp, take a target_2qb_gate argument that can be CX or TK2. The KAKDecomposition docstring explains the idea behind TK2: any sequence of two-qubit operations can be squashed into a minimal form of at most three CNOTs, or into a single TK2. SynthesiseTK, according to its docstring, optimises and converts all gates to TK2, TK1 and Phase gates.",
      ],
    },
    {
      id: "pt-symbols",
      heading: "Symbolic circuits and parameter binding",
      paragraphs: [
        "Variational algorithms run the same circuit structure many times with different angles. pytket handles this with symbols from the sympy library. The circuit chapter of the user guide explains that you can use sympy symbols as gate parameters, that the unit is still the half-turn, and that every symbol must be instantiated before running. free_symbols() lists the symbols in a circuit, is_symbolic() tells you whether there are any, and symbol_substitution takes a dictionary from symbols to values and replaces them in place.",
        "The rule about instantiating symbols is enforced by the backend's predicates. In our run, passing a circuit containing Rx(a) to the Aer backend raised CircuitNotValidError, and the message said the circuit did not satisfy NoSymbolsPredicate and suggested compiling first. Compiling does not help with a free symbol: we compiled a symbolic circuit with the backend's default pass, and it was still symbolic and still not valid. Substitution is the fix. After substituting a = 0.5, a quarter turn, the circuit ran and gave 511 zeros and 489 ones out of 1,000 shots with seed 11, the even split you expect from a quarter-turn X rotation.",
        "A useful pattern is to compile the symbolic circuit once, then copy and substitute for each set of parameters, so the expensive optimisation and routing happen once. Passes do work with symbols: FullPeepholeOptimise on a small symbolic circuit in our run cancelled two CNOTs and left two TK1 gates with the symbol a still in their angles. Release 2.17.0 includes a change so that symbolic circuits are always squashed by one of the internal single-qubit transforms, an example of how compilation of symbolic circuits continues to improve.",
      ],
      code: [
        {
          title: "A symbolic angle that must be bound before running",
          code: `from sympy import Symbol
from pytket import Circuit
from pytket.extensions.qiskit import AerBackend

a = Symbol("a")
template = Circuit(1).Rx(a, 0).measure_all()       # a is in half-turns
print(template.free_symbols(), template.is_symbolic())

backend = AerBackend()
try:
    backend.run_circuit(template, n_shots=10)
except Exception as e:
    print(type(e).__name__)

bound = template.copy()
bound.symbol_substitution({a: 0.5})                 # a quarter turn
print(bound.get_commands())
r = backend.run_circuit(backend.get_compiled_circuit(bound), n_shots=1000, seed=11)
print(r.get_counts())`,
          note: "Our run printed {a} True, then CircuitNotValidError, then the bound commands Rx(0.5) and Measure, and finally Counter({(0,): 511, (1,): 489}).",
        },
      ],
    },
    {
      id: "pt-boxes",
      heading: "Boxes, controlled operations and conditional gates",
      paragraphs: [
        "A box is a block of a circuit that pytket treats as a single operation until you ask it to expand. The circuit chapter of the user guide describes several kinds. A CircBox wraps a whole circuit, so you can build a sub-routine once and place it many times. A QControlBox adds quantum controls to an operation, and accepts a control_state so that the operation fires on a pattern other than all ones. Other boxes describe operations by a unitary matrix or by a Pauli exponential; the user guide notes that synthesising a circuit from an arbitrary unitary is only supported for up to three qubits.",
        "Boxes keep a circuit readable and let compilation see structure. When it is time to run, DecomposeBoxes recursively replaces boxes with their circuits, and its docstring lists arguments to include or exclude particular box types. The user manual recommends applying it early in a custom compilation sequence, because unexpanded boxes can break almost any predicate. Backend default passes do this for you.",
        "In our example, two Bell boxes placed on qubits 0-1 and 1-2 appeared as two CircBox commands, and after DecomposeBoxes as H, CX, H, CX. A QControlBox around X with two controls and control state [True, False] flipped the target only when the first control was 1 and the second 0: with qubit 0 set and qubit 1 left at 0, all 100 shots gave (1, 0, 1).",
        "Conditional gates are classical control: apply a gate only if an earlier measurement gave a certain result. The user guide shows a condition keyword for this. In our example, a Hadamard and a measurement on qubit 0 decide whether an X is applied to qubit 1, written as X(1, condition=if_bit(Bit(0))). pytket prints it as IF ([c[0]] == 1) THEN X q[1]. Over 1,000 shots the two qubits always agreed, 502 times (1, 1) and 498 times (0, 0). Whether real hardware can run a conditional gate depends on the device; the user guide notes that compilation cannot fix every restriction a device has on conditional operations, so check the backend's predicates before relying on them.",
      ],
      code: [
        {
          title: "A circuit box, a controlled box and a conditional gate",
          code: `from pytket import Circuit, OpType, Bit
from pytket.circuit import CircBox, QControlBox, Op
from pytket.circuit.logic_exp import if_bit
from pytket.passes import DecomposeBoxes
from pytket.extensions.qiskit import AerBackend

backend = AerBackend()

# A reusable sub-circuit
bell = CircBox(Circuit(2, name="bell").H(0).CX(0, 1))
c = Circuit(3)
c.add_circbox(bell, [0, 1])
c.add_circbox(bell, [1, 2])
print(c.get_commands())
DecomposeBoxes().apply(c)
print(c.get_commands())

# X controlled on |10>: fires only when control 0 is 1 and control 1 is 0
ccx = QControlBox(Op.create(OpType.X), 2, [True, False])
d = Circuit(3).X(0)
d.add_gate(ccx, [0, 1, 2])
d.measure_all()
print(backend.run_circuit(backend.get_compiled_circuit(d), n_shots=100, seed=1).get_counts())

# A gate that depends on a measurement made earlier in the circuit
e = Circuit(2, 2)
e.H(0).Measure(0, 0)
e.X(1, condition=if_bit(Bit(0)))
e.Measure(1, 1)
print(e.get_commands())
print(backend.run_circuit(backend.get_compiled_circuit(e), n_shots=1000, seed=5).get_counts())`,
          note: "Our run printed the two CircBox commands, the decomposed H, CX, H, CX, then Counter({(1, 0, 1): 100}), the conditional command, and Counter({(1, 1): 502, (0, 0): 498}).",
        },
      ],
    },
    {
      id: "pt-interop",
      heading: "Moving circuits between OpenQASM, Qiskit and pytket",
      paragraphs: [
        "Converting circuits between frameworks is one of TKET's original purposes. The old user manual describes pytket as acting as an intermediate language for conversion of circuits between a large number of other quantum software frameworks, and the getting-started page says its interface lets you take circuits defined in a number of languages. Today the two routes that matter most are OpenQASM, which nearly every framework reads and writes, and the converters in pytket-qiskit.",
        "The pytket.qasm module reads and writes OpenQASM 2.0. In our run, circuit_to_qasm_str produced a standard OPENQASM 2.0 file with include qelib1.inc, and wrote our Rz(0.25) as rz(0.25*pi), so the half-turn is turned back into radians in the text. Reading the same string back with circuit_from_qasm_str gave the original commands, with Rz(0.25) again. Two details are visible in the output. The commands are written in dependency order, so the measurement on qubit 0 appears before the rotation on qubit 1. And as mentioned in the routing section, the user guide warns that the QASM converters ignore implicit qubit permutations, so export only circuits you have not routed, or account for the permutation yourself.",
        "pytket-qiskit provides qiskit_to_tk and tk_to_qiskit. Converting a Qiskit circuit with rz(pi/4) gave Rz(0.25) in pytket, so the converter does the radian to half-turn conversion. Qiskit's measure_all adds a barrier and a new register called meas, and both came through: the pytket circuit had a Barrier command and measured into meas[0] and meas[1]. Converting the other way, tk_to_qiskit produced a Qiskit circuit that Qiskit drew with an Rz(pi/4) box.",
        "The bit-order difference from the results section survives conversion. A converted circuit measures the same qubits into the same bits, but Qiskit prints counts in DLO and pytket in ILO. When you check a converted circuit by running it in both frameworks, compare outcomes bit by bit, not by eye.",
      ],
      code: [
        {
          title: "OpenQASM and Qiskit conversion",
          code: `import math
from qiskit import QuantumCircuit
from pytket import Circuit
from pytket.qasm import circuit_to_qasm_str, circuit_from_qasm_str
from pytket.extensions.qiskit import qiskit_to_tk, tk_to_qiskit

c = Circuit(2).H(0).CX(0, 1).Rz(0.25, 1).measure_all()
text = circuit_to_qasm_str(c)
print(text)
print(circuit_from_qasm_str(text).get_commands())

qk = QuantumCircuit(2)
qk.h(0)
qk.cx(0, 1)
qk.rz(math.pi / 4, 1)
qk.measure_all()
print(qiskit_to_tk(qk).get_commands())
print(tk_to_qiskit(Circuit(2).H(0).CX(0, 1).Rz(0.25, 1)))`,
          note: "Our run printed the QASM text shown in this section, the same commands read back, the converted Qiskit circuit's commands with a Barrier and meas[0] and meas[1], and a Qiskit drawing with H, CX and Rz(pi/4).",
        },
      ],
    },
    {
      id: "pt-noise",
      heading: "Simulating noise",
      paragraphs: [
        "The Aer backend in pytket-qiskit can run with a noise model from qiskit_aer. Its docstring lists noise_model, simulation_method, crosstalk_params and n_qubits as constructor arguments, with a default limit of 40 qubits. A noisy backend is more than a noisy simulator: pytket reads the noise model to build a description of the device, including which pairs of qubits are connected, and the backend's default pass then compiles for that description.",
        "This led to the most surprising error we met. The usual way to build a quick noise model in Qiskit is add_all_qubit_quantum_error, which applies an error to a gate on every qubit. Passing such a model to pytket's AerBackend failed in our run with RuntimeWarning raised as an error and the message: Please define NoiseModel without using the add_all_qubit_quantum_error() or add_all_qubit_readout_error() method. The fix is to add errors per qubit or per pair with add_quantum_error and add_readout_error. The installed source code shows why: pytket needs to know which qubits each error applies to in order to work out the connectivity.",
        "With errors defined on the pairs (0, 1) and (1, 2), the backend reported exactly those two links as its architecture. We added a two-qubit depolarizing error of 0.05 on each CNOT and a readout error of 2 percent for 0 read as 1 and 3 percent for 1 read as 0, then ran a three-qubit GHZ circuit for 2,000 shots with seed 3. The ideal answer is half 000 and half 111. We got 884 of (1, 1, 1) and 880 of (0, 0, 0), and the remaining 236 shots spread over the six wrong outcomes, so 88.2 percent of shots were correct. The compiled circuit also showed placement at work: the default pass had rearranged qubits and measurements to fit the two links the noise model defined.",
        "Remember the warning on the pytket-qiskit PyPI page that qiskit_aer is no longer actively maintained. For learning and small experiments it works well today, as our runs show. For a long-lived project it is worth knowing that the simulator under this backend may not keep up with future Python versions.",
      ],
      code: [
        {
          title: "A noisy GHZ circuit on the Aer backend",
          code: `from qiskit_aer.noise import NoiseModel, depolarizing_error, ReadoutError
from pytket import Circuit
from pytket.extensions.qiskit import AerBackend

noise = NoiseModel()
for pair in [(0, 1), (1, 2)]:
    noise.add_quantum_error(depolarizing_error(0.05, 2), ["cx"], list(pair))
for q in range(3):
    noise.add_readout_error(ReadoutError([[0.98, 0.02], [0.03, 0.97]]), [q])

backend = AerBackend(noise_model=noise)
print(backend.backend_info.architecture.coupling)

ghz = Circuit(3).H(0).CX(0, 1).CX(1, 2).measure_all()
compiled = backend.get_compiled_circuit(ghz)
counts = backend.run_circuit(compiled, n_shots=2000, seed=3).get_counts()
print(sorted(counts.items(), key=lambda kv: -kv[1]))
print((counts[(0, 0, 0)] + counts[(1, 1, 1)]) / 2000)

try:
    bad = NoiseModel()
    bad.add_all_qubit_quantum_error(depolarizing_error(0.05, 2), ["cx"])
    AerBackend(noise_model=bad)
except Exception as e:
    print(type(e).__name__, e)`,
          note: "Our run printed the coupling [(node[0], node[1]), (node[1], node[2])], the sorted counts beginning ((1, 1, 1), 884) and ((0, 0, 0), 880), and 0.882. The last block printed the RuntimeWarning and its message, quoted in the text.",
        },
      ],
    },
    {
      id: "pt-hardware",
      heading: "Hardware: Quantinuum, IBM, Amazon Braket and others",
      paragraphs: [
        "pytket reaches hardware through the same extension packages it uses for simulators, so the list of devices you can target is the list of maintained extensions. The extensions page of the API documentation describes the QuantinuumBackend in pytket-quantinuum as an interface to a remote Quantinuum device or simulator, the IBMQBackend in pytket-qiskit as a backend for running circuits on remote IBMQ devices, the BraketBackend in pytket-braket as an interface to the Amazon Braket service, and the IQMBackend in pytket-iqm as an interface to an IQM device or simulator. pytket-qulacs provides a backend for simulating variational circuits on the Qulacs simulator.",
        "Quantinuum's own systems have changed route recently, and older tutorials do not reflect it. The PyPI page for pytket-quantinuum lists version 0.59.3, released on 15 September 2026, and says that as of version 0.56.0 the package is limited to compilation and local emulation; jobs for devices should be submitted with the qnexus package. qnexus is the Python client for Quantinuum Nexus. Its PyPI page lists version 0.52.0, released on 30 November 2026, and its example shows qnx.login() opening a browser window to log in with Nexus credentials. If a tutorial tells you to submit straight from QuantinuumBackend, check its date.",
        "Running on IBM or Amazon hardware means following that provider's account and billing rules, which our Qiskit and Amazon Braket guides describe in detail. pytket adds a compilation step in front: you get the backend, call get_compiled_circuit with it so that TKET handles the gate set and the connectivity of that specific device, and submit. Because the default pass is tailored to the backend, the same circuit compiled for two different devices will generally come out different, which is the point.",
        "Nothing on this page was run on real hardware or any paid service. The hardware descriptions above come from the documentation pages we opened, and the behaviour we report comes from local simulators only.",
      ],
    },
    {
      id: "pt-history",
      heading: "Where TKET came from",
      paragraphs: [
        "TKET was first described in a 2020 paper, \"t|ket>: A Retargetable Compiler for NISQ Devices\", by Seyon Sivarajah, Silas Dilkes, Alexander Cowtan, Will Simmons, Alec Edgington and Ross Duncan, posted to arXiv in March 2020. The abstract presents it as a quantum software development platform produced by Cambridge Quantum Computing Ltd, and says the heart of it is a language-agnostic optimising compiler designed to generate code for a variety of NISQ devices, with features designed to minimise the influence of device error. It also states that the compiler had been extensively benchmarked and outperformed most competitors in circuit optimisation and qubit routing, a claim from the authors at the time that you should read as such.",
        "Today the package, the documentation and the GitHub organisation carry the Quantinuum name. The repository on GitHub is published under the Apache 2.0 licence, and its README points to the user manual and notebook examples for getting started, with the source for those kept in a separate documentation repository. The README describes the C++ API documentation as still rather patchy, so if you want to understand a pass in depth, the Python docstrings and the user manual are the better starting points.",
        "The release history shows an active project. The GitHub releases page lists 2.17.0 and 2.18.0 in May and patch releases through 2.18.5, which PyPI dates to 8 October 2026, with fixes ranging from a bug in circuit slicing to a crash in routing and a change to the order of steps inside FullPeepholeOptimise. That pace is good news for users, with one practical consequence: pin your versions when you publish results, because the exact gate counts in this guide may change in the next release.",
      ],
    },
    {
      id: "pt-checklist",
      heading: "A checklist before you rely on a pytket result",
      paragraphs: [
        "Angles: are all hand-written angles in half-turns? Rz(0.5) is pi/2, not half a radian. Converters from Qiskit and OpenQASM handle this for you; your own code does not.",
        "Extensions: are you using a maintained extension? pytket-qiskit, pytket-quantinuum, pytket-braket, pytket-iqm, pytket-qulacs and the others on the maintained list are fine. pytket-cirq and pytket-pennylane are among those the documentation lists as unmaintained.",
        "Compilation: did you compile with the backend you will run on, using get_compiled_circuit, and check valid_circuit? A circuit compiled for one backend is not necessarily valid on another.",
        "Bit order: are you reading results in ILO, pytket's default, and comparing them with frameworks that use DLO, such as Qiskit, correctly? Are your register names sorted in the order you expect to read them?",
        "Symbols: have you substituted every symbol before running? The backend's NoSymbolsPredicate will refuse the circuit otherwise.",
        "Routing: after routing, are you accounting for the final qubit permutation, especially if you export to OpenQASM?",
        "Noise models: did you define errors per qubit and per pair, rather than with the all-qubit helpers that pytket's Aer backend rejects?",
        "Versions: have you recorded your pytket and extension versions? Pass behaviour changes between releases, so gate counts and depths are only reproducible with the same versions.",
      ],
    },
  ],
  refs: [
    { label: "pytket on PyPI", url: "https://pypi.org/project/pytket/", note: "Version 2.18.5, released 8 October 2026, Apache 2, Python 3.10 or later, and the package description." },
    { label: "pytket API documentation, Getting started", url: "https://tket.quantinuum.com/api-docs/_sources/getting_started.rst.txt", note: "Installation, supported Python versions and operating systems, and the first example." },
    { label: "pytket API documentation, Extensions", url: "https://docs.quantinuum.com/tket/api-docs/_sources/extensions.md.txt", note: "The maintained extension modules and the list of unmaintained ones." },
    { label: "pytket user guide, Circuit construction", url: `${UG}/manual_circuit.md.txt`, note: "Circuit(n, m), gate argument order, half-turn angles, registers, boxes, conditional gates, symbols and QASM conversion." },
    { label: "pytket user guide, Running on backends", url: `${UG}/manual_backend.md.txt`, note: "The backend workflow, predicates, handles, counts and shots, and the ILO and DLO bit orders." },
    { label: "TKET user manual, Compilation", url: "https://tket.quantinuum.com/user-manual/manual_compiler.html", note: "Predicates, passes, placement and routing, rebasing, combinators and the optimisation levels." },
    { label: "TKET user manual, Introduction", url: "https://tket.quantinuum.com/user-manual/manual_intro.html", note: "What tket and pytket are, the main features and installation of extensions." },
    { label: "pytket-qiskit on PyPI", url: "https://pypi.org/project/pytket-qiskit/", note: "Version 0.79.0, released 15 October 2026, the [aer] extra and the warning about qiskit_aer." },
    { label: "pytket-quantinuum on PyPI", url: "https://pypi.org/project/pytket-quantinuum/", note: "Version 0.59.3, limited to compilation and local emulation since 0.56.0, with submission through qnexus." },
    { label: "qnexus on PyPI", url: "https://pypi.org/project/qnexus/", note: "The Quantinuum Nexus Python client, version 0.52.0, and its browser login." },
    { label: "Quantinuum/tket on GitHub", url: "https://github.com/Quantinuum/tket", note: "Repository description, README, licence and where the documentation lives." },
    { label: "Quantinuum/tket releases", url: "https://github.com/Quantinuum/tket/releases", note: "Release notes for 2.17.0 to 2.18.5." },
    { label: "Sivarajah et al., t|ket>: A Retargetable Compiler for NISQ Devices (arXiv:2003.10611)", url: "https://arxiv.org/abs/2003.10611", note: "The 2020 paper that introduced TKET." },
  ],
};
