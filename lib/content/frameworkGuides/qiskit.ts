import type { FrameworkGuide } from "@/lib/content/frameworkGuides/types";

// In-depth Qiskit guide for /frameworks/qiskit. Every documentation page in
// QISKIT_REFS was opened on 13 December 2026. Every code example and every
// number described as "our run" was produced that day with qiskit 2.6.3,
// qiskit-aer 0.18.4 and qiskit-ibm-runtime 0.52.1 in a clean Python 3.13
// environment.

const DOC = "https://quantum.cloud.ibm.com/docs/en";

export const qiskitGuide: FrameworkGuide = {
  testedOn: "13 December 2026",
  tested: "qiskit 2.6.3, qiskit-aer 0.18.4 and qiskit-ibm-runtime 0.52.1 on Python 3.13",
  sections: [
    {
      id: "qiskit-workflow",
      heading: "How a Qiskit program is organised",
      paragraphs: [
        "IBM's own first example, the Hello World guide, splits every Qiskit program into the same four steps, which it calls Qiskit patterns: map the problem to a quantum-native format, optimize the circuits and operators, execute using a quantum primitive function, and analyze the results. The names sound abstract, but each step corresponds to a specific piece of code, and once you can point to that code most Qiskit programs become easy to read.",
        "Mapping means writing the problem as a QuantumCircuit, plus, if you want expectation values, one or more observables such as SparsePauliOp(\"ZZ\"). Optimizing means running the circuit through a pass manager made with generate_preset_pass_manager, which rewrites it into the gates and connectivity of a particular device. IBM calls the result an ISA circuit, for instruction set architecture, and the Hello World guide says a circuit's instructions must conform to the device's ISA, its basis gates and qubit connectivity, before it can run. Executing means handing the ISA circuit to a primitive, either a Sampler, which returns measured bitstrings, or an Estimator, which returns expectation values. Post-processing is ordinary Python on the arrays the primitive returns.",
        "Keeping these four steps apart is the most useful habit a newcomer can learn. When something goes wrong, it almost always goes wrong in one of them: a circuit that does not do what you meant, a transpiled circuit that is far deeper than you expected, a primitive that rejects its input, or results read with the wrong bit order. The rest of this guide follows the same order, with code that was run for this page and the documentation each claim rests on.",
      ],
    },
    {
      id: "qiskit-circuits",
      heading: "Building circuits",
      paragraphs: [
        "IBM's circuit-construction guide defines a circuit as a collection of qubits and a list of instructions that act on them. QuantumCircuit(2) creates two qubits named q. You can also create named QuantumRegister and ClassicalRegister objects and combine several of them in one circuit. Each time you add a gate, Qiskit appends a CircuitInstruction to the circuit's data list, and each instruction records an operation, the qubits it acts on and any classical bits. In our run, printing qc.data after a single qc.x(0) showed exactly one CircuitInstruction, with an operation named x acting on qubit 0 of the register q and no classical bits.",
        "There are two ways to combine circuits, and they behave differently. If a circuit is unitary, to_gate turns it into a single Gate that can be appended to other circuits like any library gate. compose glues one circuit onto another and, as the guide stresses, returns a new circuit and does not change either input; to change the calling circuit instead you pass inplace=True. decompose behaves the same way and returns a new circuit. We checked both styles: composing a one-gate circuit onto another one-gate circuit left the original with one instruction and returned a new circuit with two, while the same call with inplace=True grew the original to two instructions. Forgetting this is an easy way to write a program that silently drops gates, because the composed circuit was returned and then thrown away.",
        "The control method adds a quantum control to a gate, and decompose() expands each instruction into its definition. decompose() is a quick way to see what a library gate is made of, but it is not the same as transpiling: it knows nothing about a device's gates or connections, which is the transpiler's job and is covered below.",
        "Measurement has two common forms. measure(qubits, clbits) gives full control over which classical bit stores which result. measure_all() measures every qubit into a new classical register and, according to the guide, adds a barrier before the measurements; the OpenQASM export later on this page shows that barrier and the register, which is named meas. Which form you need depends on the primitive: circuits for the Sampler must include measurements, while the guide is explicit that circuits for the Estimator must not contain measurements, because the Estimator adds its own.",
        "Parameterized circuits are how variational algorithms and parameter sweeps are written. A Parameter object stands in for an angle, qc.parameters lists the parameters that are still unbound, and assign_parameters binds values. The guide's point is that the values do not need to be defined until just before execution, so one circuit can be compiled once and then run with many different angles. In the primitives section below the same idea is used to evaluate a single circuit at five angles in one call.",
      ],
      code: [
        {
          title: "A parameterized circuit, bound two ways",
          code: `from qiskit import QuantumCircuit
from qiskit.circuit import Parameter

theta = Parameter("θ")
qc = QuantumCircuit(1)
qc.ry(theta, 0)

print(qc.parameters)                   # ParameterView([Parameter(θ)])
bound = qc.assign_parameters({theta: 0.5})
print(bound.parameters)                # ParameterView([]) — nothing left to bind`,
          note: "Run on 13 December 2026 with qiskit 2.6.3. assign_parameters returns a new circuit; the original keeps its free parameter.",
        },
      ],
    },
    {
      id: "qiskit-bit-order",
      heading: "Bit order: the convention that trips everyone up",
      paragraphs: [
        "Qiskit numbers qubits from the least significant bit. IBM's bit-ordering guide puts it plainly: in a printed bitstring, bit 0 is the rightmost character and bit n − 1 is the leftmost, and as an integer bit 0 contributes 2 to the power 0. A measured string 10 therefore means bit 1 is 1 and bit 0 is 0, which is the integer 2. The same rule applies to statevectors: the amplitude at index x belongs to the basis state |x⟩, so sv[1] is the amplitude of |01⟩, where qubit 0 is 1.",
        "We checked the rule directly. A two-qubit circuit with a single X gate on qubit 0 gives the probability dictionary {'01': 1.0}, not {'10': 1.0}. Observables follow the same convention. SparsePauliOp(\"ZI\") puts the Z on qubit 1 and the identity on qubit 0, so on that state its expectation value is +1, while SparsePauliOp(\"IZ\") puts the Z on qubit 0 and gives −1. If you build observables by writing Pauli strings in the order you think of the qubits, from left to right starting with qubit 0, you will measure the wrong qubit.",
        "Circuit diagrams use the opposite visual order: qubit 0 is drawn at the top, while in a printed bitstring it is the last character. The guide separates two tools that are easy to confuse. draw(reverse_bits=True) only changes the diagram and does not affect the circuit, while the reverse_bits() method returns a new circuit with the qubits relabelled and leaves the original unchanged. Controlled gates take the control first, so cx(0, 1) uses qubit 0 as control and swaps |01⟩ with |11⟩ in Qiskit's labelling. When you compare results with a textbook, a paper or another framework that writes qubit 0 on the left, reverse the strings before you compare, and say in your notes which convention a table uses.",
      ],
      code: [
        {
          title: "Checking the convention",
          code: `from qiskit import QuantumCircuit
from qiskit.quantum_info import Statevector, SparsePauliOp

qc = QuantumCircuit(2)
qc.x(0)                                   # flip qubit 0 only
sv = Statevector(qc)
print(sv.probabilities_dict())            # {'01': 1.0}
print(sv.expectation_value(SparsePauliOp("ZI")).real)   #  1.0 (Z on qubit 1)
print(sv.expectation_value(SparsePauliOp("IZ")).real)   # -1.0 (Z on qubit 0)`,
          note: "Run on 13 December 2026 with qiskit 2.6.3.",
        },
      ],
    },
    {
      id: "qiskit-transpiler",
      heading: "The transpiler, stage by stage",
      paragraphs: [
        "A circuit as you write it almost never runs on hardware unchanged. Every IBM device has a Target that, in the words of IBM's transpilation guide, defines its instruction set architecture: the basis gates, measurements, resets and control-flow operations it supports, and a CouplingMap saying which pairs of qubits can interact. The transpiler rewrites your circuit to obey that Target. In our environment the snapshot backend FakeSherbrooke, a 127-qubit device, offers ecr as its two-qubit gate with rz, sx and x for single qubits, while FakeTorino, a 133-qubit device, offers cz instead of ecr. The same circuit therefore transpiles to different gates on the two.",
        "The preset pass managers run six stages in order: init, layout, routing, translation, optimization and scheduling. We confirmed the stage names by printing the stages of a pass manager made with generate_preset_pass_manager. The layout stage chooses which physical qubit holds each virtual qubit. IBM's stage guide describes the order. At level 1 the transpiler first tries TrivialLayout, which maps each virtual qubit to the physical qubit with the same number, and keeps it if it is perfect. If not, VF2Layout looks for an ideal layout by treating the stage as a subgraph isomorphism problem. If no perfect layout exists, SabreLayout starts from a random layout and repeatedly runs the SabreSwap routing algorithm to improve it; it is used at levels 1, 2 and 3. DenseLayout, which finds the part of the device with the greatest connectivity, is used at level 1 when the circuit contains control flow.",
        "Routing inserts SWAP gates so that every two-qubit gate acts on neighbouring qubits. The default is SabreSwap, which the guide describes as a stochastic heuristic algorithm. Because it is random, results differ between runs, which is why seed_transpiler exists: it fixes the random seeds of the stochastic passes so that a result can be reproduced. Translation then rewrites everything into the device's basis gates, which usually makes the circuit longer. The guide's examples are a SWAP becoming three CNOTs and a Toffoli becoming up to six CNOTs plus single-qubit gates.",
        "The optimization stage is where the levels differ. IBM's stage guide lists Optimize1qGatesDecomposition, which combines chains of single-qubit gates, and CXCancellation, which cancels back-to-back CNOTs, at level 1, CommutativeCancellation in place of CXCancellation at level 2, which removes redundant gates using commutation relations, and at level 3 a block-based approach that collects two-qubit blocks, consolidates them and resynthesizes them with UnitarySynthesis. Scheduling is off unless you set scheduling_method, after which idle time can be filled with plain delays or with dynamical decoupling sequences. IBM's configuration guide gives the options and defaults for these choices. layout_method can be default, dense, sabre or trivial, with sabre the default. routing_method can be basic, lookahead, default, sabre or none, again defaulting to sabre. translation_method defaults to translator, and approximation_degree defaults to 1.0, which means no approximation; lower values allow approximate synthesis, and None uses the backend's reported error rate.",
        "One default is worth knowing exactly. In Qiskit 2.6.3 both transpile() and generate_preset_pass_manager() use optimization level 2 when you do not choose one; we read this from the installed source, where transpile() falls back to a user configuration setting and then to 2. IBM's hardware examples, such as the Hello World guide, pass optimization_level=1 explicitly, so do not assume two programs are comparable unless both state the level.",
      ],
      code: [
        {
          title: "Transpiling for a snapshot of an IBM device",
          code: `from qiskit import QuantumCircuit
from qiskit.circuit.library import QFTGate
from qiskit.transpiler import generate_preset_pass_manager
from qiskit_ibm_runtime.fake_provider import FakeSherbrooke

qc = QuantumCircuit(5)
qc.append(QFTGate(5), range(5))
qc.measure_all()

backend = FakeSherbrooke()
for level in range(4):
    pm = generate_preset_pass_manager(optimization_level=level,
                                      backend=backend, seed_transpiler=1)
    isa = pm.run(qc)
    print(level, isa.depth(), isa.count_ops().get("ecr", 0))`,
          note: "Run on 13 December 2026. With seed 1 we got depth 234 and 53 ECR gates at level 0, depth 139 and 38 at level 1, and depth 151 and 31 at both levels 2 and 3. Other seeds gave slightly different numbers, which is the stochastic routing at work.",
        },
      ],
    },
    {
      id: "qiskit-reading-transpiler",
      heading: "Reading what the transpiler did",
      paragraphs: [
        "The five-qubit quantum Fourier transform above is a useful test because it has a two-qubit interaction between every pair of qubits, while each physical qubit on the device is connected to only a few neighbours, so routing has real work to do. Three seeds were run at each level. At level 0, which does no real optimization, the depth ranged from 234 to 308 and the two-qubit ECR count from 53 to 59. Level 1 brought the count down to 38 for all three seeds with a depth of 138 or 139. Levels 2 and 3 gave 30 or 31 ECR gates, with depths between 134 and 153.",
        "Two lessons follow. First, depth and two-qubit gate count do not always move together: level 1 produced a slightly shallower circuit than level 2 for one seed even though it used more two-qubit gates. The snapshot itself shows why the two-qubit count matters more. In the FakeSherbrooke data we loaded, the median reported error of an ECR gate was about 7.8 in a thousand, while the median error of an sx gate was about 2.4 in ten thousand, more than thirty times smaller. FakeTorino showed the same pattern, with a median CZ error of about 4.2 in a thousand against 2.7 in ten thousand for sx. Measurement was the noisiest operation on both, at about 2 in a hundred. Second, the spread between seeds at level 0 was as large as the gain from one optimization level, so a single transpilation is a sample, not a verdict. When a result matters, transpile with a few seeds and keep the circuit with the fewest two-qubit gates.",
        "Two other habits help. Print count_ops() on the ISA circuit and check that it only contains the device's basis gates; anything else means the circuit was not transpiled for that backend. And keep the layout: the transpiled circuit carries a layout object recording where each virtual qubit ended up. Observables built for the original circuit must be moved onto the same physical qubits before you hand them to an Estimator, which is done with observable.apply_layout(isa_circuit.layout), exactly as IBM's Hello World guide does. In our run, at optimization level 1 with seed 1, the two-qubit Bell circuit landed on physical qubits 0 and 1 of FakeSherbrooke, and the mapped ZZ observable grew to 127 qubits, one for every qubit on the device.",
      ],
    },
    {
      id: "qiskit-primitives",
      heading: "Primitives: Sampler and Estimator",
      paragraphs: [
        "IBM's guides execute circuits through primitives and describe the V2 versions as the latest and more commonly used. The Sampler samples the output register of a circuit and returns bitstrings. The Estimator computes expectation values of observables on the state a circuit prepares. Qiskit ships reference implementations that compute exact statevector results on your own machine, StatevectorSampler and StatevectorEstimator; BackendSamplerV2 and BackendEstimatorV2 wrap any backend; Qiskit Aer provides its own SamplerV2 and EstimatorV2; and IBM's cloud versions add features such as error mitigation. The same run() interface works across all of them, although each implementation has its own options.",
        "Inputs are given as primitive unified blocs, or PUBs. IBM's input and output guide defines an Estimator PUB as up to four values: a circuit, an array of observables, parameter values if the circuit has parameters, and an optional target precision. A Sampler PUB has up to three: a circuit that must contain measurements, parameter values, and an optional number of shots. One run() call can take a list of PUBs, and the result holds one entry for each. The guide adds a practical warning: commuting observables placed in separate PUBs are measured separately, because each PUB uses its own measurement basis, so observables that can share measurements should be grouped in the same PUB.",
        "Observables and parameter values are combined with NumPy broadcasting rules: two dimensions are compatible if they are equal or if one of them is 1, compared from the right. The guide's examples include parameter values of shape (1, 6) with observables of shape (4, 1), giving a (4, 6) array of results. The example below uses the same idea on a small scale. One RY circuit, five angles from 0 to π and two observables, Z and X, return a two-by-five array of expectation values in a single call: Z goes 1, 0.707, 0, −0.707, −1 and X goes 0, 0.707, 1, 0.707, 0, which are the cosines and sines of the angles.",
        "Results come back as a PrimitiveResult holding one PubResult per PUB. For the Estimator, the guide shows the data containing evs, the expectation values, and stds, their standard deviations, both with the shape of the broadcast; in our sweep both were two by five. For the Sampler, the data holds one BitArray per classical register, reached by the register's name. With measure_all() the register is called meas, so the counts are result[0].data.meas.get_counts(). In our run, StatevectorSampler with seed 7 sampled a Bell circuit 1,000 times and returned a BitArray of 1,000 shots and 2 bits, with 502 results of 00 and 498 of 11. The guide advises doing post-processing directly on BitArray objects, because arrays generally perform better than count dictionaries, and keeping get_counts() for when you actually need a dictionary.",
      ],
      code: [
        {
          title: "One circuit, five angles, two observables",
          code: `import numpy as np
from qiskit import QuantumCircuit
from qiskit.circuit import Parameter
from qiskit.quantum_info import SparsePauliOp
from qiskit.primitives import StatevectorEstimator

theta = Parameter("θ")
qc = QuantumCircuit(1)
qc.ry(theta, 0)

angles = np.linspace(0, np.pi, 5).reshape(1, 5, 1)    # shape (1, 5), one parameter
observables = [[SparsePauliOp("Z")], [SparsePauliOp("X")]]  # shape (2, 1)

result = StatevectorEstimator().run([(qc, observables, angles)]).result()[0]
print(result.data.evs.shape)          # (2, 5)
print(result.data.evs.round(3))`,
          note: "Run on 13 December 2026 with qiskit 2.6.3. Printed [[1, 0.707, 0, −0.707, −1], [0, 0.707, 1, 0.707, 0]].",
        },
      ],
    },
    {
      id: "qiskit-dynamic",
      heading: "Mid-circuit measurement and dynamic circuits",
      paragraphs: [
        "A dynamic circuit measures some qubits partway through and uses the results to decide what happens next. IBM's guide to classical feedforward and control flow describes four constructs, each written as a Python with block on the circuit: if_test, switch, for_loop and while_loop. A condition can test a single classical bit, written as a pair such as (bit, 1), or the value of a classical register made of several bits. The older c_if method no longer exists; the 2.0 release notes say it was removed and superseded by IfElseOp, the operation if_test builds, so code that uses it must be rewritten.",
        "The guide's first example is a reset by measurement. A Hadamard puts the qubit in an equal superposition, a measurement records 0 or 1, and if the result was 1 an X gate flips the qubit back. A second measurement then always reads 0. We ran this with two named classical registers, first and second, on Aer's SamplerV2. Out of 1,000 shots the first register read 500 zeros and 500 ones, and the second read 0 every time, which shows both the conditional gate and the way results are separated by register name.",
        "An if_test block can carry an else branch, which runs whenever the if block does not. A switch block chooses between several cases by the value of a register; the guide notes that only one of the blocks is ever executed, and case.DEFAULT runs when no other case matches. for_loop repeats a body a set number of times, and while_loop repeats while a condition holds; the guide's example measures two qubits again and again while the outcome is 11, so the final measurement should never read 11. The classical expression module lets you compute conditions such as the parity of several bits at run time, and store keeps an expression's value for reuse. IBM labels that expression module as exploratory.",
        "Hardware support is the part to check before relying on these features. The guide warns that there are limitations of classical feedforward and control flow on quantum hardware and points to a separate guide on executing dynamic circuits. The control-flow instructions do appear in the Targets of both snapshot backends we inspected, FakeSherbrooke and FakeTorino, which list if_else, for_loop and switch_case among their operations next to their gates. Simulation is easier: Aer handles them on a laptop, as in the example below.",
      ],
      code: [
        {
          title: "Reset by measurement with if_test",
          code: `from qiskit import QuantumCircuit
from qiskit.circuit import QuantumRegister, ClassicalRegister
from qiskit_aer.primitives import SamplerV2

q = QuantumRegister(1)
first = ClassicalRegister(1, "first")
second = ClassicalRegister(1, "second")
qc = QuantumCircuit(q, first, second)

qc.h(0)
qc.measure(0, first[0])
with qc.if_test((first[0], 1)):   # if the first result was 1 ...
    qc.x(0)                       # ... flip the qubit back to 0
qc.measure(0, second[0])

res = SamplerV2(seed=11).run([qc], shots=1000).result()[0]
print(res.data.first.get_counts())    # {'0': 500, '1': 500}
print(res.data.second.get_counts())   # {'0': 1000}`,
          note: "Run on 13 December 2026 with qiskit 2.6.3 and qiskit-aer 0.18.4, seed 11.",
        },
      ],
    },
    {
      id: "qiskit-aer",
      heading: "Simulating locally with Qiskit Aer",
      paragraphs: [
        "Qiskit's own reference primitives compute exact statevectors, which is fine for small circuits but has no noise and no choice of method. Qiskit Aer, installed separately as qiskit-aer, is the high-performance simulator. Its AerSimulator tutorial lists the methods: statevector, density_matrix, stabilizer for Clifford circuits, extended_stabilizer for Clifford circuits with a few T gates, matrix_product_state, unitary and superop. The default, automatic, picks a method for each circuit from the instructions it contains and the noise model. The tutorial notes limits that matter when you choose by hand: the unitary method can only simulate gates and does not support measurement, reset or noise, and superop supports gates, noise and reset but not measurement. The stabilizer method is efficient for Clifford circuits and handles noise only if all the errors are Clifford too, and the extended_stabilizer method is an approximate simulator for Clifford plus T circuits whose cost grows with the number of T gates.",
        "The statevector method stores 2 to the power n complex amplitudes, so memory doubles with every qubit. On the machine we used, a GHZ circuit took 0.03 seconds at 20 qubits, 0.64 seconds at 24 and 2.66 seconds at 26, a fourfold jump for each pair of qubits added. IBM's local testing guide warns that most laptops cannot simulate beyond about 32 qubits. Aer offers two escapes. Setting precision to single halves the memory, according to the tutorial. And the matrix_product_state method, a tensor-network simulator, handles weakly entangled circuits far beyond that size: a 50-qubit GHZ circuit ran in a moment and returned only the two expected outcomes.",
        "GPU simulation is available for the statevector, density_matrix and unitary methods only. The tutorial says it needs the separate qiskit-aer-gpu package for CUDA 12, or qiskit-aer-gpu-cu11 for CUDA 11, either of which replaces the ordinary qiskit-aer install, and that the package is only available for x86-64 Linux; other platforms must build from source. We did not test the GPU route, because the machine used for this page has no GPU.",
      ],
    },
    {
      id: "qiskit-noise",
      heading: "Noise models and snapshot backends",
      paragraphs: [
        "Real devices make errors, and testing an algorithm only on ideal simulation hides problems you will meet on hardware. Aer's noise-model tutorial describes three building blocks: a NoiseModel that collects errors, QuantumError objects for errors after gates or resets, and ReadoutError objects for measurement mistakes. Helper functions build the common cases: pauli_error, depolarizing_error, reset_error, amplitude_damping_error, phase_damping_error and thermal_relaxation_error, which takes a qubit's T1 and T2 times, the gate time and an excited-state population, with T2 at most twice T1. The tutorial also notes that a NoiseModel cannot express errors that span arbitrary, non-local qubits, and suggests a custom transpiler pass for those. add_all_qubit_quantum_error attaches an error to a gate wherever it appears, and add_quantum_error attaches it to specific qubits.",
        "To see the size of the effect, we attached a 1% depolarizing error to single-qubit gates, a 5% depolarizing error to CNOT and a readout error that misreads 0 as 1 two times in a hundred and 1 as 0 three times in a hundred. A Bell circuit run for 10,000 shots then returned 4,673 results of 00, 4,615 of 11, 360 of 01 and 352 of 10. The ideal simulator with the same seed returned only 00 and 11. About 7% of shots landed on outcomes that should never occur, which is the sort of number error mitigation, described below, tries to correct.",
        "You do not have to invent the numbers. The fake backends in qiskit_ibm_runtime.fake_provider mimic IBM systems using snapshots that include the coupling map, basis gates and qubit properties such as T1, T2 and error rates, and IBM's local testing guide says the noise model from the snapshot is applied automatically when you simulate with them. The snapshot data is real. Qubit 0 of FakeSherbrooke, for example, carried a T1 of about 382 microseconds and a T2 of about 132 microseconds, while qubit 0 of FakeTorino carried about 224 and 315 microseconds. Two caveats apply. The fake provider documentation notes that the snapshots were obtained in the past, sometimes a few years ago, so they may not match the device today, and it offers a refresh() method that fetches newer data with an IBM account. The local testing guide adds that Aer's noise model simulates only some of the noise sources, so real hardware is likely noisier. In our run, Aer's EstimatorV2 built from the FakeSherbrooke snapshot gave about 0.987 for ZZ and 0.989 for XX on the Bell state, where the ideal value of both is 1.",
      ],
      code: [
        {
          title: "A hand-made noise model",
          code: `from qiskit import QuantumCircuit, transpile
from qiskit_aer import AerSimulator
from qiskit_aer.noise import NoiseModel, depolarizing_error, ReadoutError

noise = NoiseModel()
noise.add_all_qubit_quantum_error(depolarizing_error(0.01, 1), ["h", "sx", "x", "rz", "u", "u1", "u2", "u3"])
noise.add_all_qubit_quantum_error(depolarizing_error(0.05, 2), ["cx"])
noise.add_all_qubit_readout_error(ReadoutError([[0.98, 0.02], [0.03, 0.97]]))

qc = QuantumCircuit(2)
qc.h(0)
qc.cx(0, 1)
qc.measure_all()

sim = AerSimulator(noise_model=noise, seed_simulator=5)
print(sim.run(transpile(qc, sim), shots=10_000).result().get_counts())`,
          note: "Run on 13 December 2026 with qiskit-aer 0.18.4. Printed 4,673 for 00, 4,615 for 11, 360 for 01 and 352 for 10.",
        },
      ],
    },
    {
      id: "qiskit-hardware",
      heading: "Running on IBM hardware",
      paragraphs: [
        "Access to IBM devices goes through the qiskit-ibm-runtime package and an IBM Cloud account. IBM's credentials guide describes QiskitRuntimeService.save_account, which takes your API key as token, optionally an instance given by its name or IBM Cloud CRN, a name to tell several saved accounts apart, set_as_default and overwrite. The credentials are written to a file at $HOME/.qiskit/qiskit-ibm.json, which the guide says not to edit by hand. It describes save_account as meant for a trusted environment such as your own laptop, points to a separate procedure for public or untrusted computers, and reminds you that the token is confidential. Never paste the key into a notebook you will publish.",
        "The Hello World guide then shows the whole path. QiskitRuntimeService() loads the saved account, and service.least_busy(simulator=False, operational=True) picks an available device. A preset pass manager for that backend turns the circuit into an ISA circuit, the observables are moved with apply_layout, and an Estimator created with mode=backend runs the job. The guide sets two options worth copying: resilience_level = 1 for basic error mitigation and default_shots = 5000. The versions it lists are qiskit[all]~=2.6.2 and qiskit-ibm-runtime~=0.52.0, so tutorials written for older versions may look different.",
        "Jobs can be sent in three execution modes. IBM's execution-modes guide describes job mode as a single primitive request, batch mode as a way to submit and schedule many independent jobs together, and session mode as a dedicated window for iterative work such as variational algorithms. Batch jobs are not guaranteed to run in the order they were submitted, and they may share the device with other work. During a session, the guide says, the user has exclusive access to the system. Three restrictions are stated: Open Plan users cannot submit session jobs, dry-run jobs do not support sessions, and every batch or session has a maximum time to live that starts when the first job runs and does not pause, after which remaining queued jobs fail. Plans and prices change, so check IBM's current terms before you plan a large run.",
        "Before spending device time, run the same code locally. IBM's local testing guide explains that a fake backend mimics an IBM device using a snapshot and that the snapshot's noise model is applied automatically during simulation, so the same program can be checked on a laptop first. The guide says session syntax is accepted but ignored in local mode. For questions local mode cannot answer, IBM offers dry-run jobs, which run against a mock device on the service, report the resource units a real run would charge and validate the job, but return random data rather than a simulation.",
      ],
    },
    {
      id: "qiskit-mitigation",
      heading: "Error suppression and mitigation",
      paragraphs: [
        "IBM's guide to error mitigation and suppression separates two families. Suppression changes how the circuit runs so that fewer errors happen. Dynamical decoupling inserts pulse sequences on qubits while they sit idle; the guide warns that it might not improve performance and could even make it worse because the pulses themselves are imperfect. Pauli twirling is a noise-tailoring technique that, according to the guide, transforms any quantum channel into a Pauli channel, a simpler form of noise that later mitigation can handle. Dynamical decoupling can also be added by the transpiler's scheduling stage, as noted earlier.",
        "Mitigation corrects the estimate after the fact. TREX, twirled readout error extinction, targets mistakes in measurement: twirling the measurements diagonalizes the readout-error transfer matrix, which is then estimated with a small overhead of extra calibration circuits. Zero-noise extrapolation runs the circuit at several amplified noise levels and extrapolates back to zero; the guide puts its cost at roughly three times the original and notes that the result is not guaranteed to be unbiased. Probabilistic error amplification, or PEA, is a way of amplifying the noise for that extrapolation, and the guide says that for utility-scale experiments it is often the best choice. Probabilistic error cancellation returns an unbiased estimate, but its sampling overhead grows exponentially with circuit depth.",
        "IBM's cloud primitives expose these through options such as resilience_level, according to the primitives guide, so you switch them on rather than build them yourself. The Hello World guide's larger example also enables dynamical decoupling with an XY4 sequence. The practical sequence is to start with resilience_level = 1, as the Hello World guide does, compare against a noisy local simulation from a fake backend, and only then pay for heavier methods. Our noise-model run above, where about 7% of shots fell on impossible outcomes, gives a feel for how large the correction can need to be even for a two-qubit circuit.",
      ],
    },
    {
      id: "qiskit-qasm",
      heading: "OpenQASM and moving circuits to other tools",
      paragraphs: [
        "OpenQASM is the common text format for circuits. Qiskit exports a circuit to OpenQASM 3 text with qasm3.dumps, and reads one back with qasm3.loads once the separate qiskit-qasm3-import package is installed. That is how a circuit built in Qiskit can be handed to another tool, or a circuit written elsewhere brought into Qiskit. For the older OpenQASM 2 format, the 1.0 feature-changes guide says the qiskit.qasm2 module provides a faster and more accurate parser and replaces the legacy qiskit.qasm parser.",
        "Exporting our Bell circuit produced a short, readable program: a header line OPENQASM 3.0, an include of stdgates.inc, a two-bit register named meas, a two-qubit register q, the h and cx gates, the barrier that measure_all inserted, and one measurement line per qubit. Because the register is named meas, any tool that reads the file will see the same register name the Sampler uses. The export also keeps the barrier, so a program that reads the file gets exactly the circuit that ran.",
      ],
      code: [
        {
          title: "Exporting to OpenQASM 3",
          code: `from qiskit import QuantumCircuit, qasm3

qc = QuantumCircuit(2)
qc.h(0)
qc.cx(0, 1)
qc.measure_all()
print(qasm3.dumps(qc))`,
          note: "Run on 13 December 2026. Output: OPENQASM 3.0; include \"stdgates.inc\"; bit[2] meas; qubit[2] q; h q[0]; cx q[0], q[1]; barrier q[0], q[1]; meas[0] = measure q[0]; meas[1] = measure q[1];",
        },
      ],
    },
    {
      id: "qiskit-versions",
      heading: "Versions, removals and reading old tutorials",
      paragraphs: [
        "Qiskit has removed features in both of its recent major releases, so the version a tutorial was written for matters more than in most libraries. IBM's Qiskit 1.0 feature-changes guide lists the removal of the execute function, to be replaced by transpile followed by backend.run or by a Sampler; the removal of qiskit.Aer, whose contents now come from the qiskit_aer package; the removal of BasicAer, whose simulator became BasicSimulator in qiskit.providers.basic_provider; the replacement of bind_parameters by assign_parameters; and the move of most of qiskit.extensions into qiskit.circuit.library. The qiskit.algorithms and qiskit.opflow modules were also removed. ",
        "The Qiskit 2.0 release notes list a second round. Qiskit Pulse was completely removed after its deprecation in 1.3. BackendV1 was removed in favour of BackendV2. The c_if and condition_bits methods were removed in favour of IfElseOp, and the V1 primitive implementations, including Estimator, Sampler, BackendEstimator and BackendSampler, gave way to their V2 versions. On the positive side, 2.0 added Qiskit's first public C interface, an experimental API for building SparseObservable objects; a BoxOp that maps nearly directly to OpenQASM 3's box; a Stretch type for flexible delay durations; and QuantumCircuit.estimate_duration, which estimates a transpiled circuit's duration from its Target but does not work for circuits with control flow. The notes also cite a twofold speedup in circuit construction over 1.3 on IBM's benchpress benchmarks.",
        "When an old example fails, check three things in order. First, its imports: a line such as from qiskit import execute or from qiskit import Aer marks pre-1.0 code. Second, its execution: backend.run with counts in the result, or V1 primitives with a quasi-distribution, mark code from before the V2 primitives. Third, conditionals and pulses: c_if and anything from qiskit.pulse will not run on 2.x at all. Rewriting these parts usually takes minutes once you know which of the four Qiskit pattern steps each line belongs to.",
      ],
    },
    {
      id: "qiskit-checklist",
      heading: "A checklist before you run",
      paragraphs: [
        "Before running anything that matters, check the following, in this order. The circuit does what you meant on the statevector reference primitives. Bitstrings and Pauli strings are written with qubit 0 on the right. The circuit for the Estimator has no measurements, and the circuit for the Sampler has them. The circuit was transpiled with a pass manager for the backend you will use, at an optimization level you chose deliberately, with a fixed seed_transpiler if you need to reproduce it, and its count_ops() contains only that backend's basis gates. Observables were moved onto the transpiled layout with apply_layout.",
        "Then run the same code against a fake backend to see how noise changes the answer, and decide on error mitigation from that comparison. Only then submit to hardware, in the execution mode that fits the workload and your plan, with the versions of qiskit and qiskit-ibm-runtime written down next to your results. That list sounds long, but each item corresponds to a mistake that the examples on this page were run to expose.",
      ],
    },
  ],
  refs: [
    { label: "IBM Quantum documentation, Hello world", url: `${DOC}/guides/hello-world`, note: "The four Qiskit pattern steps; least_busy, a level-1 preset pass manager, apply_layout and an Estimator with resilience_level 1 and 5,000 default shots; tested with qiskit 2.6.2 and qiskit-ibm-runtime 0.52.0." },
    { label: "IBM Quantum documentation, Construct circuits", url: `${DOC}/qiskit/construct-circuits`, note: "Circuits, registers, CircuitInstruction, compose returning a new circuit, measure_all adding a barrier, Estimator circuits without measurements, parameters." },
    { label: "IBM Quantum documentation, Bit ordering in the Qiskit SDK", url: `${DOC}/qiskit/bit-ordering`, note: "Bit 0 is the rightmost character of a bitstring and the least significant bit; statevector indices; reverse_bits." },
    { label: "IBM Quantum documentation, Transpile", url: `${DOC}/qiskit/transpile`, note: "The six transpiler stages and the Target that defines a device's instruction set architecture and coupling map." },
    { label: "IBM Quantum documentation, Transpiler stages", url: `${DOC}/qiskit/transpiler-stages`, note: "VF2Layout, SabreLayout, TrivialLayout, DenseLayout, SabreSwap and the optimization passes at levels 1 to 3; scheduling with delays or dynamical decoupling." },
    { label: "IBM Quantum documentation, Transpiler defaults and configuration options", url: `${DOC}/qiskit/defaults-and-configuration-options`, note: "seed_transpiler, approximation_degree and the layout, routing and translation method options." },
    { label: "IBM Quantum documentation, Introduction to primitives", url: `${DOC}/qiskit/primitives`, note: "Sampler and Estimator V2, the Statevector reference implementations, backend wrappers and the cloud versions with error mitigation." },
    { label: "IBM Quantum documentation, Primitive inputs and outputs", url: `${DOC}/qiskit/primitive-input-output`, note: "PUB structure for both primitives, NumPy broadcasting with shape examples, PrimitiveResult, PubResult, evs, stds and BitArray." },
    { label: "IBM Quantum documentation, Classical feedforward and control flow", url: `${DOC}/qiskit/classical-feedforward-and-control-flow`, note: "if_test with else, switch with case.DEFAULT, for_loop and while_loop; classical expressions and store; a caution about hardware limitations." },
    { label: "Qiskit Aer documentation, Simulators tutorial", url: "https://qiskit.github.io/qiskit-aer/tutorials/1_aersimulator.html", note: "Simulation methods and their limits, GPU support for three methods and the qiskit-aer-gpu packages, single precision halving memory." },
    { label: "Qiskit Aer documentation, Building noise models", url: "https://qiskit.github.io/qiskit-aer/tutorials/3_building_noise_models.html", note: "NoiseModel, QuantumError, ReadoutError and the helper functions for Pauli, depolarizing and thermal relaxation errors." },
    { label: "IBM Quantum documentation, Local testing mode", url: "https://quantum.cloud.ibm.com/docs/guides/local-testing-mode", note: "Fake backends run on Aer with the snapshot noise model; sessions ignored locally; most laptops cannot simulate beyond about 32 qubits." },
    { label: "IBM Quantum documentation, Fake provider", url: `${DOC}/api/qiskit-ibm-runtime/fake-provider`, note: "Fake backends mimic IBM systems using snapshots of coupling map, basis gates and qubit properties, which were obtained in the past, sometimes a few years ago." },
    { label: "IBM Quantum documentation, Save your login credentials", url: `${DOC}/guides/save-credentials`, note: "save_account arguments, the qiskit-ibm.json file and the warning to use it only in a trusted environment." },
    { label: "IBM Quantum documentation, Execution modes", url: `${DOC}/guides/execution-modes`, note: "Job, batch and session modes; Open Plan users cannot submit session jobs; batches and sessions have a maximum time to live." },
    { label: "IBM Quantum documentation, Error mitigation and suppression techniques", url: `${DOC}/guides/error-mitigation-and-suppression-techniques`, note: "Dynamical decoupling, Pauli twirling, TREX, zero-noise extrapolation, PEA and PEC, with their costs." },
    { label: "IBM Quantum documentation, Qiskit 1.0 feature changes", url: `${DOC}/guides/qiskit-1.0-features`, note: "Removal of execute, qiskit.Aer, BasicAer and bind_parameters; qiskit.extensions moved to the circuit library." },
    { label: "IBM Quantum documentation, Qiskit SDK 2.0 release notes", url: `${DOC}/api/qiskit/release-notes/2.0`, note: "Removal of Pulse, BackendV1, c_if and the V1 primitives; the C API, BoxOp, Stretch and estimate_duration." },
  ],
};
