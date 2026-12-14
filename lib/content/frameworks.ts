import { R } from "@/lib/content/frameworkCompare";
import type { Reference } from "@/lib/content/gatesGuide";
export const FRAMEWORKS_REVIEWED = "December 2026";

export type Criterion = "beginner" | "qml" | "ibmHw" | "googleHw" | "multiHw" | "gpuSim" | "compile" | "ft" | "control";
export const CRITERIA: { id: Criterion; label: string; note: string }[] = [
  { id: "beginner", label: "Beginner friendliness", note: "Documentation, tutorials and community size" },
  { id: "qml", label: "Quantum machine learning", note: "Gradients and links to ML libraries" },
  { id: "ibmHw", label: "IBM hardware", note: "Direct or well-supported route to IBM devices" },
  { id: "googleHw", label: "Google hardware", note: "Route to Google Quantum AI devices" },
  { id: "multiHw", label: "Many hardware providers", note: "One codebase, several providers" },
  { id: "gpuSim", label: "GPU simulation", note: "Fast simulation of larger circuits" },
  { id: "compile", label: "Circuit compilation", note: "Optimising and mapping circuits to devices" },
  { id: "ft", label: "Fault-tolerant planning", note: "Resource estimation for error-corrected machines" },
  { id: "control", label: "Low-level control", note: "Fine control of noise, topology and gates" },
];

export type Fw = {
  slug: string;
  name: string;
  short: string;
  maker: string;
  language: string;
  ownLanguage: boolean;
  license: string;
  difficulty: "Beginner-friendly" | "Moderate" | "Steep";
  tagline: string;
  overview: string[];
  philosophy: string[];
  concepts: { term: string; text: string }[];
  strengths: string[];
  weaknesses: string[];
  ecosystem: string[];
  hardware: string;
  bestFor: string[];
  notFor: string[];
  pitfalls: string[];
  path: string[];
  install: string;
  bell: string;
  bellNote: string;
  extraTitle: string;
  extra: string;
  extraNote: string;
  cheat: { create: string; h: string; cx: string; measure: string; run: string };
  scores: Record<Criterion, number>;
  faq: { q: string; a: string }[];
  sources: { label: string; href?: string }[];
  learn: { label: string; href: string }[];
};

export const frameworks: Fw[] = [
  {
    slug: "qiskit",
    name: "Qiskit",
    short: "Qiskit",
    maker: "IBM",
    language: "Python (with a Rust core)",
    ownLanguage: false,
    license: "Open source (Apache-2.0, per its package metadata on PyPI)",
    difficulty: "Beginner-friendly",
    tagline: "IBM’s open-source SDK, with a configurable transpiler, the V2 primitives and the most direct route to IBM hardware.",
    overview: [
      "Qiskit is IBM’s open-source quantum software development kit. You build circuits with a QuantumCircuit object, compile (transpile) them for a target device, and run them on a simulator or on IBM hardware through the Qiskit Runtime service.",
      "Its main strength is how much of the path IBM documents. The official guides cover every step from building a circuit to transpiling, running, error mitigation and reading results, and IBM’s Open Plan lets anyone run circuits on its devices for free, within a limit of up to ten minutes of device time per 28-day rolling window according to IBM’s plans overview.",
    ],
    philosophy: [
      "A circuit is an explicit object you build gate by gate.",
      "Hardware runs go through primitives: Sampler returns measurement counts, Estimator returns expectation values.",
      "A transpiler adapts every circuit to a particular device’s gates and connectivity.",
    ],
    concepts: [
      { term: "QuantumCircuit", text: "The central object. You add gates with methods such as h, cx and measure." },
      { term: "Transpiler", text: "A set of passes that rewrite the circuit for a device’s native gates and qubit layout." },
      { term: "Primitives (Sampler and Estimator)", text: "The standard way to run circuits on IBM hardware. The older V1 primitives were removed in Qiskit 2.0." },
      { term: "Aer", text: "A separate package, qiskit-aer, with fast simulators and noise models." },
    ],
    strengths: [
      "Official guides that cover every step from building circuits to error mitigation",
      "Free device time on IBM hardware through the Open Plan",
      "Direct route to IBM Quantum devices",
      "A mature transpiler with many optimisation passes",
      "Noise models and simulators through Aer",
    ],
    weaknesses: [
      "Strongly oriented to IBM’s hardware and workflow",
      "Major releases have removed features, so older tutorials often break",
      "The split between the core SDK, Aer and Runtime packages confuses newcomers",
      "Qiskit’s bit-order convention, with qubit 0 on the right, surprises people coming from other tools",
    ],
    ecosystem: [
      "qiskit-aer: simulators and noise models",
      "qiskit-ibm-runtime: running on IBM hardware",
      "qiskit-qasm3-import: reading OpenQASM 3 programs into Qiskit",
      "OpenQASM 2 and 3 import and export",
    ],
    hardware: "IBM Quantum devices through Qiskit Runtime are the native target. Any other backend can be wrapped as a primitive with BackendSamplerV2 or BackendEstimatorV2. Check IBM’s documentation for the current device list and plans.",
    bestFor: ["Learning quantum computing for the first time", "Running on IBM devices", "Circuit optimisation and transpilation work", "Following IBM’s own step-by-step guides"],
    notFor: ["Work that must run on Google hardware", "Teams that want a single API across many hardware vendors"],
    pitfalls: [
      "Old code that imports execute, uses c_if, or relies on pulse-level control no longer runs on current releases. Qiskit 2.0 removed, among other things, BackendV1, qiskit.pulse, c_if and the V1 primitives.",
      "Results are printed with qubit 0 as the rightmost bit. The Bit-order tab of this site’s Circuit Converter shows the difference.",
      "Install qiskit-aer separately for local simulation.",
      "A tutorial written for Qiskit 0.x may use a package layout that no longer exists, so check its version first.",
    ],
    path: [
      "Install qiskit and qiskit-aer and build the Bell circuit below.",
      "Learn the gate set and the bit-order convention.",
      "Run a circuit with the local simulator, then transpile it for a device.",
      "Try the Estimator primitive on a small observable.",
    ],
    install: "pip install qiskit qiskit-aer",
    bell: `from qiskit import QuantumCircuit
from qiskit_aer import AerSimulator

qc = QuantumCircuit(2, 2)
qc.h(0)                      # Hadamard on qubit 0
qc.cx(0, 1)                  # CNOT: qubit 0 controls qubit 1
qc.measure([0, 1], [0, 1])

sim = AerSimulator()
counts = sim.run(qc, shots=1000).result().get_counts()
print(counts)                # about half '00' and half '11'`,
    bellNote: "Run on 11 December 2026 with qiskit 2.6.3 and qiskit-aer 0.18.4; it returned 480 results of 00 and 520 of 11 from 1,000 shots. Check it against the version you install.",
    extraTitle: "Expectation value with an Estimator",
    extra: `from qiskit import QuantumCircuit
from qiskit.primitives import StatevectorEstimator
from qiskit.quantum_info import SparsePauliOp

qc = QuantumCircuit(2)
qc.h(0)
qc.cx(0, 1)                  # no measurements for an Estimator

observable = SparsePauliOp("ZZ")
job = StatevectorEstimator().run([(qc, observable)])
print(job.result()[0].data.evs)   # 1.0 for the Bell state`,
    extraNote: "The exact expectation of Z⊗Z on the Bell state is 1. On hardware you would use the Runtime Estimator instead of the local one.",
    cheat: { create: "QuantumCircuit(2, 2)", h: "qc.h(0)", cx: "qc.cx(0, 1)", measure: "qc.measure([0, 1], [0, 1])", run: "AerSimulator().run(qc, shots=1000)" },
    scores: { beginner: 3, qml: 1, ibmHw: 3, googleHw: 0, multiHw: 1, gpuSim: 1, compile: 3, ft: 1, control: 2 },
    faq: [
      { q: "Is Qiskit only for IBM hardware?", a: "No. It runs on local simulators such as Aer, and any backend can be wrapped as a primitive with BackendSamplerV2 or BackendEstimatorV2, but IBM devices are its best-supported target." },
      { q: "Why do old Qiskit tutorials fail?", a: "Qiskit has removed deprecated features across major releases, including in 1.0 and 2.0. Match the tutorial’s version or update the code." },
      { q: "Is Qiskit free?", a: "The software is open source under Apache-2.0. IBM’s Open Plan gives free device time, up to ten minutes per 28-day rolling window when we checked on 13 December 2026, and paid plans give more. Plans change, so check the current terms." },
    ],
    sources: [
      { label: "Qiskit SDK 2.0 release notes", href: "https://quantum.cloud.ibm.com/docs/en/api/qiskit/release-notes/2.0" },
      { label: "IBM Quantum documentation, Plans overview", href: "https://quantum.cloud.ibm.com/docs/guides/plans-overview" },
      { label: "Qiskit package metadata on PyPI (Apache-2.0 licence, Rust classifier)", href: "https://pypi.org/project/qiskit/" },
    ],
    learn: [{ label: "Your first Qiskit circuit", href: "/learn/your-first-qiskit-circuit" }, { label: "Circuit Converter", href: "/quantum-circuit-converter" }, { label: "Circuit Builder", href: "/circuit-builder" }],
  },
  {
    slug: "cirq",
    name: "Cirq",
    short: "Cirq",
    maker: "Google Quantum AI",
    language: "Python",
    ownLanguage: false,
    license: "Open source (Apache-2.0, per its package metadata on PyPI)",
    difficulty: "Moderate",
    tagline: "A hardware-aware library that gives fine control over qubit placement, timing and noise.",
    overview: [
      "Cirq is Google Quantum AI’s open-source Python library. It was designed for noisy, intermediate-scale devices, so it puts physical details such as qubit layout, moments of simultaneous gates and noise channels in front of the programmer.",
      "It suits code that needs to say exactly where gates go and what noise acts on them. Its device objects check circuits against hardware rules, and Google’s cirq_google module includes virtual models of Google processors built from saved calibration data.",
    ],
    philosophy: [
      "Qubits are objects with a position, such as LineQubit and GridQubit, not just numbers.",
      "A circuit is a list of Moments, each holding gates that act at the same time.",
      "Simulation and noise are first-class, with a clean way to attach noise models.",
    ],
    concepts: [
      { term: "Qubit objects", text: "LineQubit, GridQubit and NamedQubit describe where a qubit lives." },
      { term: "Moment", text: "A slice of the circuit where gates run in parallel." },
      { term: "Measurement keys", text: "Each measurement has a key that labels its results." },
      { term: "Simulators", text: "cirq.Simulator for pure states and cirq.DensityMatrixSimulator for noisy ones." },
    ],
    strengths: [
      "Direct control of qubit layout and gate timing",
      "Clear model for noise and density-matrix simulation",
      "Clean, readable circuit objects",
      "Device objects that reject operations on qubit pairs a chip cannot couple",
      "qsim, which Cirq’s own simulation guide recommends for most users",
    ],
    weaknesses: [
      "Qubit order in results is the reverse of Qiskit’s, which trips people moving between the two",
      "More boilerplate for common tasks",
      "Access to Google hardware is restricted to an approved group",
      "The OpenQASM importer is experimental and rejects some common statements, such as barrier",
    ],
    ecosystem: [
      "cirq-google: Google devices and calibration data",
      "qsim and qsimcirq: faster simulators",
      "cirq-ionq, cirq-aqt and cirq-pasqal: vendor modules installed with the cirq package",
      "Import from and export to OpenQASM",
    ],
    hardware: "Google Quantum AI hardware is the native target, through the Quantum Engine service, and Google’s getting-started tutorial says access is restricted to an approved group. The cirq package also installs vendor modules for IonQ, AQT and Pasqal. Check each provider’s documentation for current access.",
    bestFor: ["Research that needs explicit qubit placement and noise", "Learning how circuits map to device layouts", "Working with Google’s published experiments", "Code that reads like the circuit diagram"],
    notFor: ["Learners who want free time on real hardware", "Projects that must run on IBM hardware without extra glue"],
    pitfalls: [
      "A circuit run with simulator.run needs measurements, or there is nothing to return. Use simulate when you want the final state.",
      "Qubits are objects. Using the wrong qubit type can fail when a circuit is validated for a device.",
      "Different libraries print results in different bit orders. Cirq prints the first qubit on the left.",
      "Installing cirq-core alone leaves out cirq_google; the cirq package installs both. OpenQASM import also needs the cirq-core[contrib] extra.",
    ],
    path: [
      "Install cirq and build the Bell circuit below.",
      "Print the circuit and read its moments.",
      "Add a noise channel with the density-matrix simulator.",
      "Place the circuit on GridQubits and explore device constraints.",
    ],
    install: "pip install cirq",
    bell: `import cirq

q0, q1 = cirq.LineQubit.range(2)
circuit = cirq.Circuit(
    cirq.H(q0),
    cirq.CNOT(q0, q1),
    cirq.measure(q0, q1, key="m"),
)

result = cirq.Simulator().run(circuit, repetitions=1000)
print(result.histogram(key="m"))   # counts of 0 and 3 (the bit strings 00 and 11)`,
    bellNote: "The histogram key is the measured bits read as an integer, so 00 appears as 0 and 11 as 3. Run on 11 December 2026 with cirq-core 1.7.0; it returned 494 zeros and 506 threes from 1,000 repetitions.",
    extraTitle: "A noisy simulation",
    extra: `import cirq

q0, q1 = cirq.LineQubit.range(2)
circuit = cirq.Circuit(
    cirq.H(q0),
    cirq.CNOT(q0, q1),
    cirq.measure(q0, q1, key="m"),
)

noisy = cirq.DensityMatrixSimulator(noise=cirq.depolarize(0.05))
print(noisy.run(circuit, repetitions=1000).histogram(key="m"))
# some 01 and 10 results (1 and 2) now appear`,
    extraNote: "The noise channel is applied after each moment, so wrong results appear. Run on 13 December 2026 with cirq-core 1.7.0 and seed 1, it returned 421 zeros, 426 threes, 73 ones and 80 twos. The Noise and Decoherence Lab on this site explains the channel.",
    cheat: { create: "q0, q1 = cirq.LineQubit.range(2)", h: "cirq.H(q0)", cx: "cirq.CNOT(q0, q1)", measure: "cirq.measure(q0, q1, key=\"m\")", run: "cirq.Simulator().run(c, repetitions=1000)" },
    scores: { beginner: 1, qml: 1, ibmHw: 0, googleHw: 3, multiHw: 1, gpuSim: 1, compile: 2, ft: 1, control: 3 },
    faq: [
      { q: "Is Cirq harder than Qiskit?", a: "It asks you to think about qubits and moments explicitly, which some people find clearer and others find heavier. The full guide on this page walks through those ideas with run examples." },
      { q: "Can I run Cirq on IBM hardware?", a: "Not directly. Cirq exports circuits to OpenQASM 2.0 or 3.0, and the exported file can be run with another tool such as Qiskit." },
      { q: "What is qsim?", a: "A separate simulator package, used from Cirq through qsimcirq. Cirq’s simulation guide recommends it for most users and for deep circuits of up to about 30 qubits." },
    ],
    sources: [
      { label: "Cirq documentation, Introduction to Cirq", href: "https://quantumai.google/cirq/start/intro" },
      { label: "Cirq documentation, Simulation", href: "https://quantumai.google/cirq/simulate/simulation" },
      { label: "cirq-core on PyPI (Apache-2.0)", href: "https://pypi.org/project/cirq-core/" },
    ],
    learn: [{ label: "Noise and Decoherence Lab", href: "/quantum-noise-lab" }, { label: "Circuit Converter", href: "/quantum-circuit-converter" }, { label: "Reading a circuit diagram", href: "/learn/reading-a-quantum-circuit-diagram" }],
  },
  {
    slug: "pennylane",
    name: "PennyLane",
    short: "PennyLane",
    maker: "Xanadu",
    language: "Python",
    ownLanguage: false,
    license: "Open source (Apache-2.0, per its package metadata on PyPI)",
    difficulty: "Moderate",
    tagline: "A Python library that makes quantum circuits differentiable, built for variational algorithms, quantum machine learning and general quantum programming.",
    overview: [
      "PennyLane treats a quantum circuit as a function you can differentiate. You write a circuit inside a decorated Python function, called a QNode, and PennyLane can compute gradients of its output, which makes it the natural tool for training circuits.",
      "It reaches other simulators and hardware through plugins, including ones for Qiskit, Cirq and Amazon Braket, and it works with NumPy, PyTorch and JAX. Its documentation says TensorFlow support has not been maintained since version 0.44.",
    ],
    philosophy: [
      "A circuit plus its measurement is a QNode, a function that returns numbers.",
      "Gradients are a core feature, with methods from backpropagation on simulators to the parameter-shift rule on hardware.",
      "The device is a parameter, so changing hardware means changing one line.",
    ],
    concepts: [
      { term: "Device", text: "The simulator or hardware that executes the circuit, such as default.qubit." },
      { term: "QNode", text: "A circuit and a device bound together as a callable function." },
      { term: "Measurement functions", text: "expval, probs, sample and state decide what the QNode returns." },
      { term: "Plugins", text: "Add other devices, for example Qiskit, Cirq and Braket backends." },
    ],
    strengths: [
      "Automatic differentiation of quantum circuits",
      "Works with PyTorch and JAX, plus its own NumPy interface and optimisers",
      "One code base for many devices through plugins",
      "Ready-made templates such as StronglyEntanglingLayers for variational circuits",
      "Fast C++ and GPU simulators in the Lightning family",
    ],
    weaknesses: [
      "Noise channels and mid-circuit measurements need the right device or spare wires",
      "Hardware access depends on plugins and accounts",
      "Gradients taken through samples are wrong without any error, as its own documentation warns",
      "The QNode style needs getting used to",
    ],
    ecosystem: [
      "Lightning: lightning.qubit in C++, plus GPU, Kokkos and tensor-network simulators",
      "Plugins for Qiskit, Cirq and Amazon Braket",
      "Catalyst: experimental just-in-time compilation through qp.qjit",
      "Importers for Qiskit circuits and OpenQASM 2 and 3 programs",
    ],
    hardware: "Hardware is reached through plugins: qiskit.remote wraps any IBM Qiskit backend, and braket.aws.qubit runs on Amazon Braket QPUs and managed simulators. Each needs an account with that provider.",
    bestFor: ["Quantum machine learning", "Variational algorithms such as VQE and QAOA", "Hardware-agnostic research code", "Teaching optimisation of quantum circuits"],
    notFor: ["Low-level circuit compilation work", "Projects that only need one vendor’s toolchain"],
    pitfalls: [
      "Parameters that should be trained need to be created with requires_grad=True through PennyLane’s own NumPy.",
      "The QNode must return measurement results. Printing inside it does not give you output.",
      "Probability vectors put the first wire on the left, the opposite of Qiskit, so reverse bit strings when you compare the two.",
      "Set shots on the QNode with set_shots. Setting them on the device prints a deprecation warning in version 0.45.1.",
    ],
    path: [
      "Install pennylane and run the Bell QNode below.",
      "Compute a gradient of a one-qubit circuit.",
      "Train a small variational circuit with an optimiser.",
      "Connect a PyTorch or JAX model.",
    ],
    install: "pip install pennylane",
    bell: `import pennylane as qp

dev = qp.device("default.qubit", wires=2)

@qp.qnode(dev)
def bell():
    qp.Hadamard(wires=0)
    qp.CNOT(wires=[0, 1])
    return qp.probs(wires=[0, 1])

print(bell())     # [0.5, 0. , 0. , 0.5]`,
    bellNote: "PennyLane returns exact probabilities by default. Run on 13 December 2026 with pennylane 0.45.1; it printed [0.5 0. 0. 0.5].",
    extraTitle: "A gradient of a circuit",
    extra: `import pennylane as qp
from pennylane import numpy as np

dev = qp.device("default.qubit", wires=1)

@qp.qnode(dev)
def circuit(theta):
    qp.RX(theta, wires=0)
    return qp.expval(qp.PauliZ(0))

theta = np.array(0.3, requires_grad=True)
print(circuit(theta))              # cos(0.3)  = 0.9553
print(qp.grad(circuit)(theta))    # -sin(0.3) = -0.2955`,
    extraNote: "The exact answers are cos θ and −sin θ, which you can check by hand. The VQE and QAOA Playground on this site uses the same parameter-shift idea.",
    cheat: { create: "dev = qp.device(\"default.qubit\", wires=2)", h: "qp.Hadamard(wires=0)", cx: "qp.CNOT(wires=[0, 1])", measure: "return qp.probs(wires=[0, 1])", run: "call the @qp.qnode function" },
    scores: { beginner: 2, qml: 3, ibmHw: 2, googleHw: 1, multiHw: 3, gpuSim: 2, compile: 1, ft: 1, control: 2 },
    faq: [
      { q: "Do I need PyTorch to use PennyLane?", a: "No. PennyLane has its own NumPy-based interface and optimisers. The ML integrations are optional." },
      { q: "Can PennyLane run on real hardware?", a: "Yes, through plugins such as the Qiskit plugin for IBM backends and the Amazon Braket plugin, with an account at that provider." },
      { q: "Is PennyLane only for machine learning?", a: "No. In 2026 its team changed the recommended import from qml to qp to stress that it is for general quantum programming. Code that uses qml still works." },
    ],
    sources: [
      { label: "PennyLane documentation, Quantum circuits", href: "https://docs.pennylane.ai/en/stable/introduction/circuits.html" },
      { label: "PennyLane documentation, Gradients and training", href: "https://docs.pennylane.ai/en/stable/introduction/interfaces.html" },
      { label: "PennyLane blog, import pennylane as qp", href: "https://pennylane.ai/blog/2026/03/import-pennylane-as-qp-growing-beyond-just-qml/" },
      { label: "PennyLane on PyPI", href: "https://pypi.org/project/PennyLane/" },
    ],
    learn: [{ label: "VQE and QAOA Playground", href: "/vqe-qaoa-playground" }, { label: "Circuit Converter", href: "/quantum-circuit-converter" }, { label: "Algorithm: VQE", href: "/algorithms/vqe" }],
  },
  {
    slug: "q-sharp",
    name: "Q# and the Quantum Development Kit",
    short: "Q#",
    maker: "Microsoft",
    language: "Q# (its own language) with Python and Jupyter integration",
    ownLanguage: true,
    license: "Open source (MIT, per the qdk package metadata on PyPI)",
    difficulty: "Moderate",
    tagline: "A typed language for quantum programs, with local simulators, target profiles for real hardware and a resource estimator for future machines.",
    overview: [
      "Q# is a high-level, open-source language from Microsoft for writing quantum programs, and the Quantum Development Kit (QDK) is the tooling around it: a VS Code extension, the qdk Python package and the qdk-chemistry package. You write operations in Q#, run them on local simulators, compile them for the hardware profile of a real machine, and estimate the resources they would need on a future error-corrected one.",
      "The QDK is no longer only for Q#. Its Python package also runs OpenQASM programs and Qiskit circuits on its simulators, so a team can use its stabilizer simulator or resource estimator without writing Q#. Microsoft’s current install guide uses the Python package and the VS Code extension. Older tutorials that use .NET commands and Microsoft.Quantum packages describe the previous toolchain.",
    ],
    philosophy: [
      "Quantum programs are written in a language with types for qubits and results, not as Python objects.",
      "An operation declared with is Adj + Ctl supports the Adjoint and Controlled functors, so its inverse and controlled versions can be used without being written by hand in simple cases.",
      "Functions are classical and may not call operations, which the compiler enforces to keep them deterministic.",
      "Resource estimation and target profiles for hardware are part of the toolkit.",
    ],
    concepts: [
      { term: "Operation", text: "A Q# subroutine that can change the state of qubits. Declaring it with is Adj lets you use its adjoint." },
      { term: "Function", text: "A purely classical callable. It can call only other functions, never operations." },
      { term: "use statement", text: "Allocates qubits in the zero state. They are released at the end of the block and must be back in zero by then." },
      { term: "Result", text: "The type of a measurement outcome, Zero or One." },
      { term: "Target profile", text: "The level of classical logic a machine supports, from Base, with no branches on measurement results, to Unrestricted, for local simulators only." },
      { term: "Resource estimator", text: "Estimates the physical qubits and runtime a program needs on given hardware with a given error correction scheme." },
    ],
    strengths: [
      "A language designed for quantum programs",
      "Adjoint and Controlled functors, and within-apply blocks that undo their first step for you",
      "Resource estimation for fault-tolerant planning",
      "Good learning material, including the Quantum Katas exercises",
      "Compile-time checks against the target profile of a real machine",
      "A stabilizer simulator for wide, mostly Clifford circuits",
    ],
    weaknesses: [
      "A new language to learn, apart from Python",
            "Hardware access goes through Azure Quantum, which needs an Azure account, a subscription and a quantum workspace",
      "Older tutorials describe a toolchain that has been replaced",
      "Two resource estimators exist for now, and the older qsharp.estimate prints a deprecation warning",
    ],
    ecosystem: [
      "QDK extension for VS Code, also available in VS Code for the Web without Python, Qiskit or Cirq",
      "qdk Python package with extras for Jupyter, Azure, Qiskit and Cirq",
      "qdk-chemistry for chemistry and materials science",
      "Azure Quantum for running on hardware",
      "Quantum Katas, a self-paced course inside the VS Code extension",
    ],
    hardware: "Hardware is reached through Azure Quantum. Its overview lists IonQ, Pasqal, Quantinuum and Rigetti. IonQ and Rigetti targets accept Base profile programs only, and Quantinuum H2 targets accept Adaptive RI, which allows branching on mid-circuit measurements. Jobs are billed: see Azure Quantum’s pricing page before submitting anything.",
    bestFor: ["Fault-tolerant algorithm design and resource estimates", "Learning with structured exercises", "Developers who like a typed language", "Azure-centred organisations"],
    notFor: ["Quantum machine learning", "People who want only Python"],
    pitfalls: [
      "Searching for old install commands gives the retired .NET workflow. Use the current QDK install page.",
      "Measurement results are Result values, not Booleans, so compare with One or Zero.",
      "Qubits must be back in the zero state when released. Our test of a qubit left in one stopped with: Qubit0 released while not in |0⟩ state.",
      "set_quantum_seed makes every shot identical. For reproducible histograms pass seed to qsharp.run instead.",
      "DumpMachine puts the first qubit on the left, the opposite of Qiskit’s order.",
      "A program that branches on a measurement fails to compile under the Base profile used by IonQ and Rigetti targets.",
    ],
    path: [
      "Install the VS Code extension and create a .qs file.",
      "Run the Bell operation below in the simulator.",
      "Work through some Quantum Katas in the extension.",
      "Try the resource estimator on a small algorithm.",
    ],
    install: "VS Code extension: quantum.qsharp-lang-vscode\nPython: pip install \"qdk[jupyter]\" (extras such as azure and qiskit exist)",
    bell: `operation Main() : Result[] {
    use qs = Qubit[2];
    H(qs[0]);
    CNOT(qs[0], qs[1]);
    return MResetEachZ(qs);    // measure both, then reset
}`,
    bellNote: "Results are pairs of Zero and One, and the two values always match. Run on 13 December 2026 with the qdk 1.35.0 Python package (qsharp.eval, then qsharp.run with 1,000 shots and seed 13), which returned 507 [Zero, Zero] and 493 [One, One]. An earlier version of this example used MeasureEach, which that release does not provide.",
    extraTitle: "An operation with an adjoint you do not write",
    extra: `operation ApplyThenUndo(q : Qubit) : Unit is Adj {
    H(q);
    T(q);
}

operation Main() : Result {
    use q = Qubit();
    ApplyThenUndo(q);
    Adjoint ApplyThenUndo(q);   // undoes it
    return MResetZ(q);          // always Zero
}`,
    extraNote: "Declaring the operation with is Adj makes Adjoint ApplyThenUndo available without a hand-written inverse. The qubit returns to its start, and our run of 1,000 shots on 13 December 2026 returned Zero every time.",
    cheat: { create: "use qs = Qubit[2];", h: "H(qs[0]);", cx: "CNOT(qs[0], qs[1]);", measure: "MResetEachZ(qs)", run: "run in VS Code or the qdk Python package" },
    scores: { beginner: 2, qml: 0, ibmHw: 0, googleHw: 0, multiHw: 2, gpuSim: 0, compile: 1, ft: 3, control: 2 },
    faq: [
      { q: "Is Q# still maintained?", a: "Yes. Version 1.35.0 of the qdk Python package was released on PyPI on 10 December 2026, and Microsoft’s current documentation is written for it." },
      { q: "Can I use Q# from Python?", a: "Yes. With the qdk package, qsharp.eval compiles Q# source and qsharp.run runs an operation for a number of shots. Declared operations can also be called as Python objects through qdk.code." },
      { q: "Does Q# run on real hardware?", a: "Yes, through Azure Quantum, which needs an Azure subscription and a quantum workspace. Compile with the target profile of the machine first, because IonQ and Rigetti targets accept only Base programs." },
      { q: "Do I need an Azure account to learn Q#?", a: "No. Azure Quantum’s overview says you do not need an Azure account to use the QDK, and the simulators and resource estimator run locally." },
    ],
    sources: [
      { label: "Microsoft Learn: Introduction to the quantum programming language Q#", href: "https://learn.microsoft.com/en-us/azure/quantum/qsharp-overview" },
      { label: "Microsoft Learn: Set up the QDK extension", href: "https://learn.microsoft.com/en-us/azure/quantum/install-overview-qdk" },
      { label: "Microsoft Learn: Target profiles in the QDK", href: "https://learn.microsoft.com/en-us/azure/quantum/quantum-computing-target-profiles" },
      { label: "Microsoft Learn: What is Azure Quantum?", href: "https://learn.microsoft.com/en-us/azure/quantum/overview-azure-quantum" },
      { label: "qdk on PyPI", href: "https://pypi.org/project/qdk/1.35.0/" },
    ],
    learn: [{ label: "Algorithm: Shor’s algorithm", href: "/algorithms/shors-algorithm" }, { label: "Path to fault tolerance", href: "/learn/path-to-fault-tolerance" }, { label: "Quantum Error Correction Lab", href: "/quantum-error-correction-lab" }],
  },
  {
    slug: "amazon-braket",
    name: "Amazon Braket SDK",
    short: "Braket",
    maker: "Amazon Web Services",
    language: "Python",
    ownLanguage: false,
    license: "Open source SDK (Apache-2.0, per its package metadata on PyPI)",
    difficulty: "Moderate",
    tagline: "A cloud service and SDK that gives access to several hardware providers from one AWS account.",
    overview: [
      "Amazon Braket is AWS’s managed quantum service, and the Braket SDK is its Python library. You build a circuit locally, then submit it as a task to a simulator or to a quantum device that AWS makes available from a provider.",
      "The SDK and its local simulators are free and run on your own machine without an AWS account. What Braket adds is access: managed simulators for larger circuits, and quantum computers from AQT, IonQ, IQM, QuEra and Rigetti, all billed to one AWS account with its access controls, spending limits and storage. It is less a place to learn quantum computing than a place to run experiments across vendors.",
    ],
    philosophy: [
      "A circuit is a program you submit as a task to a device identified by an ARN.",
      "Results of cloud tasks are written to Amazon S3, so a task can be recovered from its ARN after your session ends.",
      "You pay per task and per shot for hardware, and per minute for managed simulators.",
    ],
    concepts: [
      { term: "Device and ARN", text: "Each simulator or QPU has an Amazon Resource Name used to select it." },
      { term: "Task", text: "A submitted circuit with a shot count. Its result is saved to S3." },
      { term: "Local simulator", text: "Runs in your own Python session with no AWS account: braket_sv without noise, braket_dm with noise. The right place to test first." },
      { term: "Program set", text: "Up to 100 circuits or parameter sets in one task, for one task fee. Its shots are a total shared between the programs." },
      { term: "Hybrid Jobs", text: "Runs a classical-plus-quantum loop on an AWS instance, with priority in the device queue." },
    ],
    strengths: [
      "Several hardware providers behind one SDK",
      "Managed simulators and local simulators",
      "Integrates with AWS security, billing and storage, including per-device spending limits",
      "Supports both gate-based and analog devices",
      "Plugins connect it to PennyLane and Qiskit",
    ],
    weaknesses: [
      "Needs an AWS account, and hardware costs money",
      "More of an access layer than a learning environment",
      "Device availability varies by region and over time",
      "The local simulators take no random seed, so sampled results cannot be reproduced exactly",
    ],
    ecosystem: [
      "Braket SDK for circuits and tasks",
      "PennyLane plugin for Braket devices",
      "Qiskit provider for Braket",
      "Hybrid Jobs for iterative algorithms",
      "Program sets and run_batch for many circuits",
      "A local emulator that checks verbatim circuits against a device’s calibration data",
    ],
    hardware: "AWS’s devices page, read on 13 December 2026, listed gate-based devices from AQT (IBEX-Q1), IonQ (Forte-1 and Forte-Enterprise-1), IQM (Garnet and Emerald) and Rigetti (Ankaa-3 and Cepheus-1-108Q), the analog device QuEra Aquila, and the managed simulators SV1 (up to 34 qubits) and DM1 (up to 17). The pricing page charged 30 cents per task plus a per-shot price from 0.0425 cents on Rigetti Cepheus to 8 cents on IonQ Forte, so one 1,000-shot task costs about 73 cents on the first and 80.30 dollars on the second. Devices and prices change, so check both pages.",
    bestFor: ["Trying several hardware technologies from one place", "Teams already on AWS", "Enterprise pilots needing security and billing controls", "Analog and neutral-atom experiments"],
    notFor: ["Learning the basics without spending money", "Work that is tied to a single vendor’s tools"],
    pitfalls: [
      "Hardware tasks cost money per task and per shot. Test on the local simulator first.",
      "Devices are available only in certain regions and sometimes only in time windows.",
      "A cloud device runs 1,000 shots if you do not say otherwise. Pass shots explicitly.",
      "A program set’s shots are a total divided between its programs, and must divide evenly.",
      "Qubit 0 is the leftmost bit, the opposite of Qiskit, and only qubits the circuit uses are measured.",
      "The local simulator does not compute adjoint gradients. Our request came back as a plain expectation value, with parser warnings and no error.",
      "Inside a verbatim box, use the device’s native gates. IonQ accepts verbatim only for the whole circuit.",
    ],
    path: [
      "Install amazon-braket-sdk and run the Bell circuit on the local simulator.",
      "Add a noise model and run on the braket_dm simulator.",
      "Enable Braket in an AWS account and set a spending limit.",
      "Run on the managed simulator SV1.",
      "Submit a small task to a QPU after reading the pricing.",
    ],
    install: "pip install amazon-braket-sdk",
    bell: `from braket.circuits import Circuit
from braket.devices import LocalSimulator

circuit = Circuit().h(0).cnot(0, 1)
device = LocalSimulator()
result = device.run(circuit, shots=1000).result()
print(result.measurement_counts)   # about half '00' and half '11'`,
    bellNote: "Braket measures every qubit the circuit uses when you request shots. Run on 13 December 2026 with amazon-braket-sdk 1.128.2, it returned 499 results of 00 and 501 of 11. The local simulator has no seed, so your counts will differ.",
    extraTitle: "A noise model on the free density matrix simulator",
    extra: `from braket.circuits import Circuit, Gate, noises
from braket.circuits.noise_model import GateCriteria, NoiseModel
from braket.devices import LocalSimulator

bell = Circuit().h(0).cnot(0, 1)
model = NoiseModel().add_noise(noises.TwoQubitDepolarizing(0.1), GateCriteria(Gate.CNot))
noisy = model.apply(bell).probability()

device = LocalSimulator("braket_dm")       # the density matrix simulator
print(device.run(noisy, shots=0).result().values[0])`,
    extraNote: "The noise model adds two-qubit depolarising noise after every CNOT. Run on 13 December 2026, it printed probabilities of 0.4733 for 00 and 11 and 0.0267 for each mismatch, where the noise-free circuit gives 0.5 and 0. The state vector simulator refuses noisy circuits.",
    cheat: { create: "Circuit()", h: "c.h(0)", cx: "c.cnot(0, 1)", measure: "implicit when shots are set", run: "LocalSimulator().run(c, shots=1000)" },
    scores: { beginner: 2, qml: 1, ibmHw: 0, googleHw: 0, multiHw: 3, gpuSim: 1, compile: 1, ft: 0, control: 1 },
    faq: [
      { q: "Is Braket free?", a: "The SDK and local simulators are free and need no AWS account. Managed simulators are billed per minute and hardware per task and per shot. The pricing page lists one hour of managed simulation a month free for the first twelve months." },
      { q: "Does Braket have IBM or Google devices?", a: "Not on the devices page we read on 13 December 2026. Use Qiskit or Cirq for those." },
      { q: "How do I stop a mistake from costing a lot?", a: "Set a spending limit on the device, which makes Braket reject any task whose estimated cost exceeds what is left, and test every circuit on the local simulator first." },
      { q: "Can I use PennyLane with Braket?", a: "Yes, through the Braket plugin for PennyLane." },
    ],
    sources: [
      { label: "Amazon Braket supported regions and devices", href: "https://docs.aws.amazon.com/braket/latest/developerguide/braket-devices.html" },
      { label: "Amazon Braket pricing", href: "https://aws.amazon.com/braket/pricing/" },
      { label: "Testing a quantum task with the local simulator", href: "https://docs.aws.amazon.com/braket/latest/developerguide/braket-send-to-local-simulator.html" },
      { label: "Cost tracking and saving", href: "https://docs.aws.amazon.com/braket/latest/developerguide/braket-pricing.html" },
      { label: "amazon-braket-sdk on PyPI", href: "https://pypi.org/project/amazon-braket-sdk" },
    ],
    learn: [{ label: "Circuit Converter", href: "/quantum-circuit-converter" }, { label: "Quantum hardware", href: "/hardware" }, { label: "Companies", href: "/companies" }],
  },
  {
    slug: "pytket",
    name: "pytket (TKET)",
    short: "pytket",
    maker: "Quantinuum",
    language: "Python (with a C++ compiler core)",
    ownLanguage: false,
    license: "Open source Python package (Apache 2, per its package metadata on PyPI)",
    difficulty: "Moderate",
    tagline: "A compiler-first toolkit that optimises and routes circuits, converts them between frameworks, and runs them through one backend interface.",
    overview: [
      "TKET is a quantum compiler from Quantinuum, and pytket is its Python interface. Its GitHub repository describes it as the source code for the TKET quantum compiler, Python bindings and utilities. You can build circuits in pytket itself or import them from Qiskit or OpenQASM, compile them with optimisation, placement, routing and rebasing passes, and run them through a backend provided by an extension package.",
      "It is best seen as the optimiser and the glue between tools. Many people use it alongside Qiskit rather than instead of it, and its extension packages reach simulators and quantum computers from several companies, including Quantinuum, IBM, IQM and those on Amazon Braket.",
      "Two habits set it apart from other frameworks. Angles are measured in half-turns, so Rz(0.5) is a rotation by pi/2, and measurement results are listed with the first bit first, which is the reverse of Qiskit's convention. Learn both on day one and most early surprises disappear.",
    ],
    philosophy: [
      "Compilation is the main event, built from small passes that you can combine.",
      "Predicates state what a device requires, and passes state what they need and what they guarantee.",
      "Every backend follows the same compile, process and retrieve workflow.",
      "Circuits move between frameworks through converters and OpenQASM.",
    ],
    concepts: [
      { term: "Circuit", text: "A pytket circuit, built with chained methods such as H, CX, Rz and measure_all. Angles are in half-turns." },
      { term: "Pass", text: "A compilation step, such as FullPeepholeOptimise, DefaultMappingPass or AutoRebase, applied to a circuit in place." },
      { term: "Predicate", text: "A condition a circuit must meet, such as using only certain gates or respecting a device's connectivity." },
      { term: "Backend", text: "An object that compiles for and runs on one simulator or device, returning handles and results." },
      { term: "Box", text: "A block treated as one operation until it is decomposed, such as a sub-circuit, a controlled operation or a Pauli exponential." },
      { term: "Extensions", text: "Separate packages that connect pytket to Qiskit and IBM, Quantinuum, Amazon Braket, IQM, Qulacs and others." },
    ],
    strengths: [
      "Strong circuit optimisation, placement and routing",
      "Converts circuits to and from Qiskit and OpenQASM",
      "One backend interface for many simulators and devices",
      "Fixed seeds make Aer simulator results reproducible",
      "Symbolic circuits can be compiled once and bound many times",
    ],
    weaknesses: [
      "Half-turn angles and the bit order differ from other frameworks",
      "Needs extension packages for simulators and hardware",
      "Several older extensions, including those for Cirq and PennyLane, are listed as unmaintained",
      "Submission to Quantinuum hardware has moved to a separate package, qnexus",
    ],
    ecosystem: [
      "pytket-qiskit for the Aer simulators, IBM devices and Qiskit conversion",
      "pytket-quantinuum for compilation and local emulation of Quantinuum systems",
      "qnexus for submitting jobs through Quantinuum Nexus",
      "pytket-braket, pytket-iqm, pytket-qulacs and other maintained extensions",
      "A user guide, API documentation and notebook examples",
    ],
    hardware: "Backends come from extension packages. The extensions page lists backends for Quantinuum devices and simulators, IBM devices, the Amazon Braket service and IQM devices. Since pytket-quantinuum 0.56.0, jobs for Quantinuum devices are submitted with the qnexus package. Check each extension's documentation for the devices it currently supports.",
    bestFor: ["Optimising and routing circuits for a device", "Moving circuits between Qiskit, OpenQASM and pytket", "Comparing the effect of compilation choices", "Targeting Quantinuum systems"],
    notFor: ["Machine-learning workflows built around automatic differentiation", "New projects that depend on the unmaintained Cirq or PennyLane extensions"],
    pitfalls: [
      "Angles are in half-turns. An angle in radians copied from another framework must be divided by pi, though the Qiskit and OpenQASM converters do this for you.",
      "Results are listed in increasing order of bit names by default, the reverse of Qiskit. Use BasisOrder.dlo when you need Qiskit's order.",
      "Register names are sorted alphabetically, so a register called anc comes before one called q in both the qubit list and the results.",
      "Install the extension for the backend you want, and for the Aer simulators install pytket-qiskit[aer].",
      "Compile with the backend you will run on. A circuit compiled for one backend is not necessarily valid on another.",
      "Symbols must be substituted before running. Compiling a symbolic circuit does not make it valid.",
      "pytket's Aer backend rejects noise models built with Qiskit's all-qubit helpers. Add each error to specific qubits instead.",
      "FullPeepholeOptimise ignores device constraints, so run it before the backend's own compilation, not after.",
    ],
    path: [
      "Install pytket and pytket-qiskit[aer], then run the Bell circuit with a fixed seed.",
      "Check the half-turn convention by printing the unitary of Rz(0.5).",
      "Apply FullPeepholeOptimise and compare gate counts and depth.",
      "Route a circuit onto a small Architecture and count the extra CNOTs.",
      "Convert a Qiskit circuit with qiskit_to_tk and compare results in both bit orders.",
    ],
    install: "pip install pytket\npip install \"pytket-qiskit[aer]\"   # Aer simulators and Qiskit conversion",
    bell: `from pytket import Circuit
from pytket.extensions.qiskit import AerBackend

circ = Circuit(2).H(0).CX(0, 1).measure_all()

backend = AerBackend()
compiled = backend.get_compiled_circuit(circ)
result = backend.run_circuit(compiled, n_shots=1000, seed=7)
print(result.get_counts())   # about half (0, 0) and half (1, 1)`,
    bellNote: "Counts use tuples of bits as keys, with the first bit first. Run on 13 December 2026 with pytket 2.18.5, pytket-qiskit 0.79.0 and qiskit-aer 0.18.4; with seed 7 it returned 514 of (0, 0) and 486 of (1, 1), and the same seed gives the same counts every time.",
    extraTitle: "Optimising a circuit",
    extra: `from pytket import Circuit
from pytket.passes import FullPeepholeOptimise

circ = Circuit(2).H(0).H(0).CX(0, 1).CX(0, 1).H(1)
print(circ.n_gates)               # 5 gates before
FullPeepholeOptimise().apply(circ)
print(circ.n_gates)               # 1 gate after
print(circ.get_commands())`,
    extraNote: "Two Hadamards in a row and two identical CNOTs in a row cancel. In our run on 13 December 2026 the pass reduced five gates to one, a single TK1 gate on qubit 1 equivalent to the remaining Hadamard. TK1 is TKET's general single-qubit gate. Exact counts can change between versions.",
    cheat: { create: "Circuit(2)", h: "c.H(0)", cx: "c.CX(0, 1)", measure: "c.measure_all()", run: "AerBackend().run_circuit(c, n_shots=1000)" },
    scores: { beginner: 1, qml: 0, ibmHw: 2, googleHw: 1, multiHw: 3, gpuSim: 0, compile: 3, ft: 1, control: 2 },
    faq: [
      { q: "Is pytket a replacement for Qiskit?", a: "It can be used on its own, but it is often used alongside Qiskit, with qiskit_to_tk and tk_to_qiskit moving circuits between them." },
      { q: "Why does Rz(0.5) mean pi/2?", a: "pytket measures all angles in half-turns, where one half-turn is pi radians." },
      { q: "Do I need a Quantinuum account?", a: "Only to run on Quantinuum systems, which now goes through the qnexus package. The Aer simulators in pytket-qiskit need no account." },
      { q: "Can I still use pytket with Cirq or PennyLane?", a: "The pytket-cirq and pytket-pennylane packages are still on PyPI, but the pytket documentation lists them as unmaintained. OpenQASM is a maintained route between frameworks." },
      { q: "What is TKET?", a: "The compiler at the core of pytket, first described in a 2020 paper. pytket is its Python interface." },
    ],
    sources: [
      { label: "pytket on PyPI", href: "https://pypi.org/project/pytket/" },
      { label: "pytket API documentation, Extensions", href: "https://docs.quantinuum.com/tket/api-docs/_sources/extensions.md.txt" },
      { label: "pytket user guide, Running on backends", href: "https://tket.quantinuum.com/user-guide/_sources/manual/manual_backend.md.txt" },
      { label: "TKET user manual, Compilation", href: "https://tket.quantinuum.com/user-manual/manual_compiler.html" },
      { label: "pytket-qiskit on PyPI", href: "https://pypi.org/project/pytket-qiskit/" },
      { label: "pytket-quantinuum on PyPI", href: "https://pypi.org/project/pytket-quantinuum/" },
      { label: "Quantinuum/tket on GitHub", href: "https://github.com/Quantinuum/tket" },
    ],
    learn: [{ label: "Circuit Converter", href: "/quantum-circuit-converter" }, { label: "Circuit Builder", href: "/circuit-builder" }, { label: "Reading a circuit diagram", href: "/learn/reading-a-quantum-circuit-diagram" }],
  },
  {
    slug: "cuda-q",
    name: "NVIDIA CUDA-Q",
    short: "CUDA-Q",
    maker: "NVIDIA",
    language: "Python and C++",
    ownLanguage: false,
    license: "Open source under the Apache License 2.0, per its PyPI page and GitHub repository",
    difficulty: "Moderate",
    tagline: "A kernel-based platform for hybrid quantum-classical programs, with simulators that range from a laptop CPU to many GPUs.",
    overview: [
      "CUDA-Q is NVIDIA’s platform for programming quantum computers alongside GPUs and CPUs. You write quantum kernels, functions marked with @cudaq.kernel in Python or written in C++, and run them on one of many targets: CPU simulators, GPU simulators built on NVIDIA libraries, or quantum computers from companies such as IonQ, Quantinuum, IQM, Pasqal and QuEra, as well as cloud services such as Amazon Braket.",
      "Its distinctive strengths are simulation and integration. The same kernel can run on a CPU state vector simulator, a single GPU, many GPUs, a tensor network simulator, a density matrix simulator for noise or a stabilizer simulator that handles hundreds of qubits, chosen with one line of code. That makes it a natural choice for research that needs large or many simulations, and for hybrid programs that mix quantum kernels with GPU computing.",
      "A GPU is optional. The Python package installs with pip on Linux and on macOS with Apple silicon, and without a GPU it falls back to a CPU simulator, which is how every example on this page was run. The platform is changing quickly, and version 0.17.0 warns that its sample and observe functions will change in a future release, so the in-depth guide below explains what already behaves differently from older tutorials.",
    ],
    philosophy: [
      "Quantum programs are compiled kernels written in a subset of Python or C++, not circuit objects built step by step.",
      "Where a kernel runs, its target, is chosen separately, so the same code moves between simulators and hardware.",
      "Different questions need different execution functions: sample for counts, observe for expectation values and run for per-shot results.",
      "GPUs are first-class, both for simulating quantum circuits and for the classical side of hybrid programs.",
    ],
    concepts: [
      { term: "Kernel", text: "A function decorated with @cudaq.kernel whose body holds quantum operations. It is compiled, so it may use only the supported subset of Python." },
      { term: "qubit and qvector", text: "cudaq.qubit() allocates one qubit and cudaq.qvector(n) a register of n qubits inside a kernel." },
      { term: "Target", text: "Where a kernel runs, set with cudaq.set_target. Without a GPU the default is qpp-cpu; with one it is nvidia." },
      { term: "sample", text: "Runs a kernel many times, 1,000 by default, and returns measurement counts." },
      { term: "observe", text: "Returns the expectation value of an operator such as spin.z(0). It is exact by default, and the kernel must have no measurements." },
      { term: "run", text: "Returns one result per shot, 100 by default, from a kernel with a return value. It is the way to use measurement results inside a kernel." },
      { term: "NoiseModel", text: "Attaches noise channels to gates for noisy simulation, for example on the density-matrix-cpu target." },
    ],
    strengths: [
      "A wide range of simulators, from qpp-cpu to multi-GPU state vectors, tensor networks and stabilizer simulators",
      "GPU acceleration that NVIDIA reports as more than 35 times faster than its CPU simulator on a 25-qubit example",
      "The same kernel model in Python and C++",
      "Kernels with loops, conditions, adjoints and controlled versions of other kernels",
      "A long list of hardware and cloud targets selected with one line",
      "Open source under the Apache License 2.0",
    ],
    weaknesses: [
      "The fastest simulators need NVIDIA GPUs on Linux",
      "Kernel code supports only a subset of Python, which surprises newcomers",
      "Behaviour is changing between releases: sample no longer accepts kernels that branch on measurements, and observe rejects kernels with measurements",
      "In 0.17.0, indexing a state vector and converting it to NumPy give amplitudes in different orders",
      "The documentation sometimes lags behind the code",
    ],
    ecosystem: [
      "CPU simulators: qpp-cpu, density-matrix-cpu, stim and orca-photonics",
      "GPU simulators: nvidia with fp32 or fp64 and the mgpu and mqpu options, tensornet, tensornet-mps and custabilizer",
      "Hardware targets for ion trap, superconducting, neutral atom and photonic systems",
      "Cloud targets: Amazon Braket, Scaleway QaaS and qBraid",
      "CUDA-Q Logical, in preview, and a package for error-correction models",
      "The nvq++ compiler for C++ kernels",
    ],
    hardware: "The CUDA-Q backends page lists IonQ and Quantinuum (ion traps), Anyon Technologies, IQM, OQC and TII (superconducting), Infleqtion, Pasqal and QuEra Computing (neutral atoms), ORCA Computing (photonics), Quantum Machines (control systems) and the Amazon Braket, Scaleway and qBraid cloud services. Each needs its own account and credentials, and running on hardware usually costs money.",
    bestFor: ["Large or many circuit simulations on NVIDIA GPUs", "Hybrid quantum-classical research", "Noise and error-correction studies with density matrix and stabilizer simulators", "C++ and high-performance computing teams", "Trying one program on many hardware providers"],
    notFor: ["Learners who want a circuit-object style like Qiskit or Cirq", "Projects that need Windows support", "Code that must stay stable across releases without testing"],
    pitfalls: [
      "Ordinary Python inside a kernel can fail, because kernels support only a subset of the language. Lists, for example, cannot grow with append.",
      "Passing a kernel that contains mz to observe raises an error in 0.17.0. Keep a measurement-free version for observe.",
      "sample rejects kernels that branch on measurement results in 0.17.0. Use run, with a return value, for those.",
      "run defaults to 100 shots and sample to 1,000, so counts from the two are not directly comparable unless you set shots_count.",
      "Indexing a state with state[i] and converting it with numpy.array put the amplitudes in different orders in 0.17.0. Use state.amplitude with explicit bit values.",
      "DepolarizationChannel is a one-qubit channel; attaching it to a two-qubit gate raises a dimension error. Use Depolarization2 for two-qubit noise.",
      "Without a GPU, set_target(\"nvidia\") raises an error, and the default qpp-cpu simulator slows down quickly beyond about 20 qubits.",
      "Environment variables for the GPU simulator must be set before importing cudaq.",
    ],
    path: [
      "Install the cudaq package, run the Bell kernel and print cudaq.get_target().name.",
      "Write a kernel with an argument and a loop, such as a GHZ state of n qubits.",
      "Use observe with a spin operator, then build a small variational loop with SciPy.",
      "Use run for per-shot results and mid-circuit measurement with feedback.",
      "Add a NoiseModel on density-matrix-cpu, then try stim for large Clifford circuits.",
      "Move to a GPU target, choosing fp32 or fp64 explicitly.",
    ],
    install: "pip install cudaq",
    bell: `import cudaq

@cudaq.kernel
def bell():
    q = cudaq.qvector(2)
    h(q[0])
    x.ctrl(q[0], q[1])      # CNOT: control q[0], target q[1]
    mz(q)

cudaq.set_random_seed(13)
print(cudaq.sample(bell))   # 1000 shots by default`,
    bellNote: "Run on 13 December 2026 with cudaq 0.17.0 on Python 3.13, on a Linux machine with no GPU, so the target was qpp-cpu. With seed 13 it printed { 00:479 11:521 }. Import also printed a warning that sample and observe will change in a future release.",
    extraTitle: "200 qubits on the stabilizer simulator",
    extra: `import cudaq

cudaq.set_target("stim")    # stabilizer simulator, runs on a CPU

@cudaq.kernel
def ghz(n: int):
    q = cudaq.qvector(n)
    h(q[0])
    for i in range(n - 1):
        x.ctrl(q[i], q[i + 1])
    mz(q)

cudaq.set_random_seed(13)
counts = cudaq.sample(ghz, 200, shots_count=100)
for bits, n in counts.items():
    print(bits[:8] + "...", len(bits), n)`,
    extraNote: "A state vector for 200 qubits is far beyond any computer, but a GHZ circuit uses only H and CNOT gates, which the stim target simulates efficiently on a CPU. Our run on 13 December 2026 printed 46 strings of all ones and 54 of all zeros, each 200 bits long. Circuits with T gates or arbitrary rotations need a different target.",
    cheat: { create: "q = cudaq.qvector(2)", h: "h(q[0])", cx: "x.ctrl(q[0], q[1])", measure: "mz(q)", run: "cudaq.sample(kernel)" },
    scores: { beginner: 1, qml: 1, ibmHw: 0, googleHw: 0, multiHw: 1, gpuSim: 3, compile: 1, ft: 0, control: 2 },
    faq: [
      { q: "Do I need a GPU?", a: "No. The PyPI page says CUDA-Q does not require a GPU, and without one it uses the qpp-cpu simulator. GPU targets are needed for the fastest and largest state vector simulations." },
      { q: "Does it run on Windows or a Mac?", a: "The PyPI page lists Linux on x86_64 and aarch64, and macOS on Apple silicon with CPU-only simulation. It does not mention Windows." },
      { q: "What is the difference between sample, observe and run?", a: "sample returns counts of measured bit strings, observe returns an expectation value, exact by default, and run returns one result per shot from a kernel that returns a value." },
      { q: "Is CUDA-Q a quantum computer?", a: "No. It is a software platform that simulates quantum circuits and can send them to quantum computers made by other companies." },
      { q: "Why does an older tutorial fail?", a: "Recent versions changed behaviour. In 0.17.0, sample rejects kernels that branch on measurements and observe rejects kernels with measurements, and import warns that more changes are coming." },
      { q: "Can I write C++?", a: "Yes. Kernels can be written in C++ and compiled with nvq++, with the same programming model as Python." },
    ],
    sources: [
      { label: "cudaq on PyPI", href: "https://pypi.org/project/cudaq/" },
      { label: "NVIDIA/cuda-quantum on GitHub", href: "https://github.com/NVIDIA/cuda-quantum" },
      { label: "CUDA-Q documentation, Running your first CUDA-Q program", href: "https://nvidia.github.io/cuda-quantum/latest/using/basics/run_kernel.html" },
      { label: "CUDA-Q documentation, Circuit simulation backends", href: "https://nvidia.github.io/cuda-quantum/latest/using/backends/simulators.html" },
      { label: "CUDA-Q documentation, CUDA-Q backends", href: "https://nvidia.github.io/cuda-quantum/latest/using/backends/backends.html" },
      { label: "CUDA-Q documentation, Noisy simulation example", href: "https://nvidia.github.io/cuda-quantum/latest/examples/python/noisy_simulations.html" },
      { label: "CUDA-Q specification, Quantum kernels", href: "https://nvidia.github.io/cuda-quantum/latest/specification/cudaq/kernels.html" },
    ],
    learn: [{ label: "Quantum simulation deep dive", href: "/learn/quantum-simulation-deep-dive" }, { label: "VQE and QAOA Playground", href: "/vqe-qaoa-playground" }, { label: "Memory cost of simulation", href: "/vqe-qaoa-playground#do-variational-algorithms-beat-classical-computers" }],
  },
];

export function getFramework(slug: string) {
  return frameworks.find((f) => f.slug === slug);
}

export type Pair = {
  slug: string;
  a: string;
  b: string;
  title: string;
  summary: string;
  intro: string[];
  chooseA: string[];
  chooseB: string[];
  together: string;
  verdict: string;
  sources: Reference[];
};

export const pairs: Pair[] = [
  {
    slug: "qiskit-vs-cirq",
    a: "qiskit", b: "cirq",
    title: "Qiskit vs Cirq: which should you learn?",
    summary: "Two Python circuit libraries from IBM and Google. How they differ in style, compilation, hardware and moving circuits between them.",
    intro: [
      "Both libraries build circuits in Python and run them on a local simulator, so for a small circuit like the Bell state the code looks much the same. The difference is in what each one puts in front of you. Qiskit is organised around a pipeline: you build a circuit, its transpiler rewrites the circuit to match a device’s layout and native gates, and IBM’s Sampler and Estimator primitives run it on hardware. Cirq is organised around the Moment, a set of operations that act in the same abstract time slice, so the structure of a circuit in time is something you see and can control directly.",
      "Hardware is the other big difference. Qiskit’s primitives are IBM’s route to its QPUs. Cirq is the interface for Google’s processors, whose qubits sit on a grid with connectivity only between horizontal and vertical neighbours, and Cirq’s device classes describe that layout. Google’s documentation says current device details come through a Google sponsor, so for most outside users Cirq is a research and simulation tool first and a hardware route second.",
      "In practice, that makes Qiskit the more direct path if you want to learn and then run on hardware you can sign up for, and Cirq the better fit if your work is about how circuits are laid out and scheduled on grid hardware.",
    ],
    chooseA: ["You want to run on IBM devices through Qiskit’s primitives", "You want a transpiler that handles layout, routing and gate translation for you", "You are learning circuits and want one tool from first program to hardware run", "You want to export circuits to OpenQASM 3"],
    chooseB: ["You want explicit control of which operations share a moment", "You are studying circuits on grid-connected hardware", "You work with Google Quantum AI’s published devices and layouts", "You want OpenQASM 2.0 or 3.0 export from a compact library"],
    together: "OpenQASM connects them. Qiskit exports with qasm3.dumps, and Cirq exports to OpenQASM 2.0 or 3.0. In the other direction, Cirq’s importer is experimental and supports only part of the specification, and Qiskit’s OpenQASM 3 importer needs an extra package and is described as exploratory, so test any converted circuit before relying on it.",
    verdict: "If you want a route from first circuit to real hardware, start with Qiskit. Choose Cirq when the timing and layout of operations on grid hardware is what you are studying.",
    sources: [R.qiskitTranspiler, R.qiskitPrimitives, R.qiskitQasm3, R.cirqCircuits, R.cirqDevices, R.cirqInterop],
  },
  {
    slug: "qiskit-vs-pennylane",
    a: "qiskit", b: "pennylane",
    title: "Qiskit vs PennyLane: circuits or differentiable programs?",
    summary: "General circuit programming and IBM hardware with Qiskit, versus gradient-based training of quantum circuits with PennyLane.",
    intro: [
      "Qiskit treats a circuit as an object you build, transpile and run. PennyLane treats a circuit as a Python function: a QNode wraps that function and binds it to a device, and PennyLane’s interfaces make it differentiable inside NumPy with Autograd, PyTorch or JAX. Gradients can come from backpropagation on simulators, the adjoint method or the parameter-shift rule, depending on the device.",
      "That difference matters most for variational algorithms and quantum machine learning, where you adjust circuit parameters to minimise a cost. In PennyLane, the circuit is one more function in a training loop. In Qiskit, the circuit is a thing you prepare and send to a primitive, and you write the optimisation around it.",
      "One point has changed recently: PennyLane’s documentation says TensorFlow support is no longer maintained from version 0.44, so new projects that need a machine-learning library should plan on PyTorch or JAX.",
    ],
    chooseA: ["You want to learn gates and circuits as objects first", "You need transpilation and runs on IBM devices", "You want IBM’s Sampler and Estimator primitives", "Your work is not mainly about training parameters"],
    chooseB: ["You are training parameterised circuits with gradients", "You work in PyTorch or JAX", "You want to rerun the same circuit on another device by changing the QNode’s device", "You want built-in simulators and plugin devices behind one interface"],
    together: "They work well together. With the PennyLane-Qiskit plugin installed, PennyLane’s from_qiskit function turns a Qiskit QuantumCircuit into a PennyLane quantum function, and the qiskit.aer, qiskit.basicsim and qiskit.remote devices let a PennyLane QNode run on Qiskit simulators or on any Qiskit backend, including IBM hardware.",
    verdict: "Learn circuits in Qiskit. Add PennyLane when the problem becomes optimising parameters, and use its Qiskit plugin to keep IBM hardware within reach.",
    sources: [R.qiskitTranspiler, R.qiskitPrimitives, R.xanaduPL, R.plCircuits, R.plInterfaces, R.plImport, R.plQiskit],
  },
  {
    slug: "cirq-vs-pennylane",
    a: "cirq", b: "pennylane",
    title: "Cirq vs PennyLane",
    summary: "A circuit library built around moments and grid hardware, compared with a framework built around differentiable circuits.",
    intro: [
      "These two overlap less than their reputations suggest. Cirq is about describing a circuit precisely, moment by moment, with qubits that can follow the grid layout of Google’s processors. PennyLane is about computing gradients of circuits so they can be trained, and it reaches simulators and hardware through devices and plugins.",
      "Because PennyLane has a Cirq plugin, the choice is often not either-or. The plugin provides PennyLane devices backed by Cirq’s simulator, a mixed-state simulator for noisy circuits, the qsim simulators and a simulator for Pasqal’s neutral-atom hardware. That lets you write a trainable model in PennyLane and run it on Cirq’s simulators.",
    ],
    chooseA: ["You need precise control over which operations share a moment", "You want qubits laid out like Google’s grid processors", "You work with Google Quantum AI’s tools and published devices"],
    chooseB: ["You are training circuits with gradients", "You want PyTorch or JAX integration", "You want to swap the device a circuit runs on without rewriting it"],
    together: "The PennyLane-Cirq plugin provides the cirq.simulator, cirq.mixedsimulator, cirq.qsim and cirq.pasqal devices, so a PennyLane QNode can use Cirq’s simulators while keeping PennyLane’s gradients. Moving a circuit written in Cirq into PennyLane can go through OpenQASM, which Cirq exports and PennyLane imports.",
    verdict: "Choose by task: Cirq for describing and simulating circuits in detail, PennyLane for training them. Use the plugin when you need both.",
    sources: [R.cirqCircuits, R.cirqDevices, R.cirqInterop, R.plCircuits, R.plInterfaces, R.plImport, R.plCirq],
  },
  {
    slug: "qiskit-vs-braket",
    a: "qiskit", b: "amazon-braket",
    title: "Qiskit vs Amazon Braket",
    summary: "IBM’s SDK and route to IBM hardware, versus AWS’s service in front of several hardware vendors.",
    intro: [
      "Qiskit is a programming framework with its own transpiler and a direct route to IBM devices through its primitives. Braket is a cloud service from AWS with a Python SDK. At the time of review, AWS listed QPUs from AQT, IonQ, IQM, QuEra and Rigetti, with QuEra’s Aquila as an analog Hamiltonian simulation device and the rest as gate-based machines. Braket also has local simulators in its SDK and the on-demand SV1 and DM1 simulators.",
      "So the two are not really competitors. Qiskit is where many people write and compile circuits; Braket is a way to reach hardware from several companies through one AWS account. It is common to use both.",
    ],
    chooseA: ["You are learning or doing research on circuits", "You want IBM hardware", "You want local control of transpilation", "You do not need hardware from other vendors"],
    chooseB: ["You need devices from several vendors in one place", "You already use AWS", "You want the analog Hamiltonian simulation device QuEra Aquila", "You want managed simulators in the cloud"],
    together: "The Qiskit-Braket provider lets Qiskit programs run on devices through Amazon Braket, so you can write in Qiskit and choose a Braket device to run on. Check the provider’s documentation for supported gates before relying on it for a particular device.",
    verdict: "Use Qiskit to write and learn. Use Braket when you need hardware beyond IBM’s, and connect the two with the provider.",
    sources: [R.qiskitTranspiler, R.qiskitPrimitives, R.braketDevices, R.qiskitBraket],
  },
  {
    slug: "qiskit-vs-pytket",
    a: "qiskit", b: "pytket",
    title: "Qiskit vs pytket: transpiler or compiler?",
    summary: "A general SDK with its own transpiler, and a compiler-first toolkit that works alongside it.",
    intro: [
      "Qiskit is a complete SDK that includes a transpiler with stages for layout, routing, translation and optimisation. pytket is the Python interface to TKET, which describes itself as a high-performance quantum compiler that can optimise circuits for a wide range of architectures, with placement and routing to satisfy device connectivity.",
      "Both compile, so the practical question is which gives better results on your circuits for your target device. Because each uses its own methods, the same circuit can come out with different gate counts and depth. The only reliable answer is to compile your own circuits with both and compare.",
      "One change worth knowing: the pytket-quantinuum extension is now limited to compilation and local emulation, and jobs for Quantinuum devices are submitted with the qnexus package.",
    ],
    chooseA: ["You want one tool for building, compiling and running", "You are targeting IBM hardware", "You are learning and want the shortest path"],
    chooseB: ["You want a second compiler to compare against", "You move circuits between frameworks", "You work with Quantinuum systems"],
    together: "pytket-qiskit converts circuits between the two formats and can run pytket circuits on IBM Quantum backends and simulators through Qiskit, so you can build in Qiskit, optimise in pytket and run through either. The pytket Bell example on this page uses that extension’s AerBackend.",
    verdict: "Start with Qiskit. Bring in pytket when compilation quality or portability becomes the bottleneck, and measure on your own circuits.",
    sources: [R.qiskitTranspiler, R.tketReadme, R.tketDocs, R.pytketQiskit, R.pytketQuantinuum],
  },
  {
    slug: "qiskit-vs-q-sharp",
    a: "qiskit", b: "q-sharp",
    title: "Qiskit vs Q#: Python library or quantum language?",
    summary: "A Python SDK compared with Microsoft’s quantum language, its toolkit and its resource estimator.",
    intro: [
      "Qiskit is a Python library, so quantum code lives inside ordinary Python. Q# is a separate, open-source language from Microsoft with its own types for qubits and measurement results, and the Adjoint and Controlled functors give access to the inverse and controlled versions of an operation. Q# can be used on its own in VS Code or called from Python and Jupyter through the qdk package.",
      "The strongest reason to look at Microsoft’s toolkit is its resource estimator. It works out how many physical qubits and how much time a program would need on a fault-tolerant machine with a given error-correction scheme, and it accepts Q#, Cirq, OpenQASM and QIR as input. Qiskit is not on that input list, but a Qiskit circuit exported to OpenQASM can be estimated.",
    ],
    chooseA: ["You want to stay in Python", "You want IBM hardware", "You want direct control of transpilation"],
    chooseB: ["You are designing algorithms for error-corrected machines", "You want resource estimates of physical qubits and run time", "You like a typed language with Adjoint and Controlled functors", "You use Azure Quantum"],
    together: "Microsoft’s install guide lists a qiskit extra for the qdk package, which adds support for Qiskit versions 1 and 2. You can also export a Qiskit circuit to OpenQASM and pass it to the resource estimator.",
    verdict: "Python users should start with Qiskit. If your goal is estimating the cost of large error-corrected algorithms, use Microsoft’s toolkit and its resource estimator alongside it.",
    sources: [R.qiskitQasm3, R.qiskitPrimitives, R.qsharpOverview, R.qsharpFunctors, R.qdkInstall, R.qre, R.mreset],
  },
  {
    slug: "qiskit-vs-cuda-q",
    a: "qiskit", b: "cuda-q",
    title: "Qiskit vs CUDA-Q: general SDK or GPU platform?",
    summary: "When circuits get large, simulation speed and memory matter. How the two approach that.",
    intro: [
      "Qiskit is a general SDK with a transpiler and a route to IBM hardware. CUDA-Q is NVIDIA’s programming model and toolchain for hybrid systems of CPUs, GPUs and QPUs, in Python and C++. Its nvidia target is a state-vector simulator accelerated by the cuStateVec library, it can use host memory once a state outgrows the GPU, and a multi-GPU option distributes the state vector across GPUs and nodes.",
      "Memory is the hard limit for exact simulation. A state vector holds 2 to the power n complex amplitudes for n qubits, so at double precision 30 qubits need 16 GiB and 40 qubits need 16 TiB. That is why large simulations move to GPUs and clusters, and why a platform built for them matters once circuits grow.",
    ],
    chooseA: ["You want a general-purpose SDK with a transpiler", "You will use IBM devices", "You are learning"],
    chooseB: ["You need fast simulation of larger circuits on NVIDIA GPUs", "You want to scale a simulation across several GPUs", "You work in C++ or high-performance computing", "You are building hybrid CPU, GPU and QPU workflows"],
    together: "They solve different problems and can sit side by side: design and transpile in Qiskit, and run large simulations in CUDA-Q. Check each project’s documentation for current ways to move circuits between them.",
    verdict: "Learners and IBM hardware users should start with Qiskit. Choose CUDA-Q when simulation speed and memory on GPUs is the constraint.",
    sources: [R.qiskitTranspiler, R.qiskitPrimitives, R.cudaq, R.cudaqSim, R.phase2],
  },
];

export function getPair(slug: string) {
  return pairs.find((p) => p.slug === slug);
}

export const rosettaRows: { key: keyof Fw["cheat"]; label: string }[] = [
  { key: "create", label: "Set up two qubits" },
  { key: "h", label: "Hadamard on qubit 0" },
  { key: "cx", label: "CNOT, qubit 0 controls qubit 1" },
  { key: "measure", label: "Measure" },
  { key: "run", label: "Run locally" },
];
